import { createHash, randomBytes } from 'node:crypto';
import express from 'express';
import { body, validationResult } from 'express-validator';
import jwt from 'jsonwebtoken';
import User, { hashPassword } from '../models/User.js';
import auth from '../middleware/auth.js';
import authRateLimit from '../middleware/authRateLimit.js';
import { emailEnabled, sendEmailConfirmation, sendPasswordChanged, sendPasswordReset } from '../services/email.js';

const router = express.Router();
const minute = 60000;
const resetResponse = 'If an account exists for that email address, we’ll send a password reset link.';
const invalidReset = 'This reset link has expired or already been used. Request a new link to continue.';
const invalidConfirmation = 'This confirmation link has expired or already been used. Request a new link from your account.';
const emailAddress = body('email').isString().bail().trim().toLowerCase().isEmail().withMessage('Enter a valid email address.');
const newPassword = body('password')
  .isString().withMessage('Enter a password.').bail()
  .isLength({ min: 8 }).withMessage('Use at least 8 characters for your password.').bail()
  .custom((password) => Buffer.byteLength(password, 'utf8') <= 72).withMessage('Use a password that is at most 72 bytes.');

router.use((_req, res, next) => {
  res.set('Cache-Control', 'no-store');
  next();
});

function validate(req, res, next) {
  const error = validationResult(req).array({ onlyFirstError: true })[0];
  return error ? res.status(400).json({ message: error.msg }) : next();
}

function publicUser(user) {
  return { id: user._id, name: user.name, email: user.email, avatar: user.avatar, emailVerified: Boolean(user.emailVerifiedAt) };
}

function sessionToken(user) {
  return jwt.sign({
    userId: user._id,
    purpose: 'session',
    sessionVersion: user.sessionVersion,
  }, process.env.JWT_SECRET, { expiresIn: '7d', algorithm: 'HS256' });
}

function passwordUpdate(hashedPassword) {
  return {
    $set: { password: hashedPassword },
    $unset: { passwordReset: '' },
    $inc: { sessionVersion: 1 },
  };
}

function resetDigest(token) {
  return createHash('sha256').update(token).digest('hex');
}

function logEmailError(label, error) {
  const status = error.message?.match(/^Resend returned HTTP (\d{3})$/)?.[1];
  console.error(status ? `${label} failed (Resend HTTP ${status})` : `${label} failed`);
}

async function issueEmailLink(filter, field, lifetime, send) {
  const now = Date.now();
  const token = randomBytes(32).toString('base64url');
  const digest = resetDigest(token);
  const user = await User.findOneAndUpdate({
    ...filter,
    $or: [
      { [`${field}.requestedAt`]: { $exists: false } },
      { [`${field}.requestedAt`]: { $lte: new Date(now - minute) } },
    ],
  }, {
    $set: {
      [field]: {
        digest,
        requestedAt: new Date(now),
        expiresAt: new Date(now + lifetime),
      },
    },
  }, { new: true }).select('email');

  if (!user) return;

  try {
    await send(user, token, digest);
  } catch (error) {
    // Clear the cooldown for this attempt without overwriting a newer request.
    await User.updateOne(
      { _id: user._id, [`${field}.digest`]: digest },
      { $unset: { [`${field}.requestedAt`]: '' } },
    ).catch(() => console.error('Could not release email request cooldown'));
    throw error;
  }
}

function requestConfirmation(user, welcome = false) {
  return issueEmailLink(
    { _id: user._id, emailVerifiedAt: null },
    'emailVerification',
    24 * 60 * minute,
    (recipient, token, digest) => sendEmailConfirmation(recipient, token, digest, welcome),
  );
}

router.post('/signup', authRateLimit(10, 15 * minute), [
  body('name').isString().bail().trim().isLength({ min: 2, max: 100 }).withMessage('Enter a name between 2 and 100 characters.'),
  emailAddress,
  newPassword,
], validate, async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (await User.exists({ email })) {
      return res.status(400).json({ message: 'An account already exists with this email.' });
    }

    const user = await User.create({ name, email, password });
    const token = sessionToken(user);
    if (emailEnabled()) {
      void requestConfirmation(user, true).catch((error) => logEmailError('Welcome email', error));
    }
    return res.status(201).json({ message: 'Account created.', token, user: publicUser(user) });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: 'An account already exists with this email.' });
    }
    console.error('Account creation failed');
    return res.status(500).json({ message: 'Account creation failed. Try again later.' });
  }
});

router.post('/login', authRateLimit(30, 15 * minute), [
  emailAddress,
  body('password').isString().bail().notEmpty().withMessage('Enter your password.'),
], validate, async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !await user.comparePassword(password)) {
      return res.status(400).json({ message: 'Invalid email or password.' });
    }

    return res.json({ message: 'Signed in.', token: sessionToken(user), user: publicUser(user) });
  } catch {
    console.error('Sign-in failed');
    return res.status(500).json({ message: 'Sign-in failed. Try again later.' });
  }
});

router.post('/forgot-password', authRateLimit(12, 15 * minute), emailAddress, validate, (req, res) => {
  if (!emailEnabled()) {
    return res.status(503).json({ message: 'Password recovery by email is temporarily unavailable.' });
  }
  if (User.db.readyState !== 1) {
    return res.status(503).json({ message: 'Account lookup is temporarily unavailable. Try again in a moment.' });
  }

  // Return the same response before checking the account or waiting on the email provider.
  res.status(202).json({ message: resetResponse });
  void issueEmailLink({ email: req.body.email }, 'passwordReset', 30 * minute, sendPasswordReset)
    .catch((error) => logEmailError('Password reset email', error));
});

router.post('/resend-verification', authRateLimit(10, 15 * minute), auth, (req, res) => {
  if (req.user.emailVerifiedAt) return res.json({ message: 'Your email address is already confirmed.' });
  if (!emailEnabled()) return res.status(503).json({ message: 'Email confirmation is temporarily unavailable.' });

  res.status(202).json({ message: 'Check your inbox for a confirmation link.' });
  void requestConfirmation(req.user).catch((error) => logEmailError('Email confirmation', error));
});

router.post('/verify-email', authRateLimit(15, 15 * minute), [
  body('token').isString().bail().matches(/^[A-Za-z0-9_-]{43}$/).withMessage(invalidConfirmation),
], validate, async (req, res) => {
  try {
    const result = await User.updateOne({
      'emailVerification.digest': resetDigest(req.body.token),
      'emailVerification.expiresAt': { $gt: new Date() },
      emailVerifiedAt: null,
    }, {
      $set: { emailVerifiedAt: new Date() },
      $unset: { emailVerification: '' },
    });
    if (!result.modifiedCount) return res.status(400).json({ message: invalidConfirmation });
    return res.json({ message: 'Your email address is confirmed.' });
  } catch {
    return res.status(500).json({ message: 'Could not confirm your email. Try again later.' });
  }
});

router.post('/reset-password', authRateLimit(15, 15 * minute), [
  body('token').isString().bail().matches(/^[A-Za-z0-9_-]{43}$/).withMessage(invalidReset),
  newPassword,
], validate, async (req, res) => {
  try {
    const digest = resetDigest(req.body.token);
    const validLink = () => ({ 'passwordReset.digest': digest, 'passwordReset.expiresAt': { $gt: new Date() } });
    if (!await User.exists(validLink())) return res.status(400).json({ message: invalidReset });

    const hash = await hashPassword(req.body.password);
    const user = await User.findOneAndUpdate(validLink(), passwordUpdate(hash), { new: true });

    if (!user) return res.status(400).json({ message: invalidReset });
    if (emailEnabled()) {
      void Promise.resolve().then(() => sendPasswordChanged(user)).catch((error) => logEmailError('Password change email', error));
    }
    return res.json({ message: 'Password updated. Sign in with your new password.' });
  } catch {
    console.error('Password reset failed');
    return res.status(500).json({ message: 'Password reset failed. Try again later.' });
  }
});

router.post('/change-password', authRateLimit(15, 15 * minute), auth, [
  body('currentPassword').isString().bail().notEmpty().withMessage('Enter your current password.'),
  newPassword,
], validate, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user || user.sessionVersion !== req.user.sessionVersion) {
      return res.status(401).json({ message: 'Your session has expired. Sign in again.' });
    }
    if (!await user.comparePassword(req.body.currentPassword)) {
      return res.status(400).json({ message: 'Your current password is incorrect.' });
    }
    if (await user.comparePassword(req.body.password)) {
      return res.status(400).json({ message: 'Choose a password different from your current one.' });
    }

    const hash = await hashPassword(req.body.password);
    const updatedUser = await User.findOneAndUpdate(
      { _id: user._id, password: user.password },
      passwordUpdate(hash),
      { new: true },
    );

    if (!updatedUser) {
      return res.status(401).json({ message: 'Your session has expired. Sign in again.' });
    }
    if (emailEnabled()) {
      void Promise.resolve().then(() => sendPasswordChanged(updatedUser)).catch((error) => logEmailError('Password change email', error));
    }
    return res.json({ message: 'Password updated.', token: sessionToken(updatedUser) });
  } catch {
    console.error('Password change failed');
    return res.status(500).json({ message: 'Password change failed. Try again later.' });
  }
});

router.get('/me', auth, (req, res) => res.json({ user: publicUser(req.user) }));

export default router;
