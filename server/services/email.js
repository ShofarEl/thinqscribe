import https from 'node:https';
import { setTimeout as delay } from 'node:timers/promises';

const brand = 'The Scribe Research';
const defaultSender = 'The Scribe Research <accounts@thescriberesearch.com>';

function apiKey() {
  return process.env.RESEND_API_KEY?.trim() || process.env.RESEND_APIKEY?.trim();
}

export function emailConfigurationIssue() {
  if (!apiKey()) return 'Set RESEND_API_KEY or RESEND_APIKEY in the backend environment.';
  try {
    appOrigin();
    return null;
  } catch {
    return 'Set APP_URL to the frontend origin. Use HTTPS outside local development.';
  }
}

export function emailEnabled() {
  return !emailConfigurationIssue();
}

function appOrigin() {
  const production = process.env.NODE_ENV === 'production';
  const defaultUrl = production ? 'https://www.thescriberesearch.com' : 'http://localhost:3000';
  const url = new URL(process.env.APP_URL?.trim() || defaultUrl);
  const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);

  if (url.username || url.password || (production && loopback)
    || (url.protocol !== 'https:' && !(loopback && url.protocol === 'http:'))) {
    throw new Error('Invalid APP_URL');
  }

  return url.origin;
}

function escapeHtml(value) {
  const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return value.replace(/[&<>"']/g, (character) => entities[character]);
}

function buildEmail({ subject, title, summary, note, action }) {
  const actionHtml = action
    ? `<p style="margin:26px 0;"><a href="${escapeHtml(action.url)}" style="display:inline-block;padding:13px 22px;border-radius:8px;background:#244bff;color:#ffffff;font-size:15px;font-weight:bold;text-decoration:none;">${escapeHtml(action.label)}</a></p>`
    : '';

  return {
    subject,
    text: [brand, title, summary, action && `${action.label}: ${action.url}`, note].filter(Boolean).join('\n\n'),
    html: `<!doctype html><html lang="en"><meta charset="utf-8"><body style="margin:0;padding:24px 12px;background:#eef2ff;color:#141827;font-family:Arial,sans-serif;">
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;margin:auto;border:1px solid #dce4f8;border-top:4px solid #244bff;border-radius:14px;background:#ffffff;">
        <tr><td style="padding:30px 26px;">
          <p style="margin:0 0 22px;font-size:15px;font-weight:bold;color:#244bff;">${brand}</p>
          <h1 style="margin:0 0 14px;font-size:28px;line-height:1.2;">${escapeHtml(title)}</h1>
          <p style="margin:0;color:#424b60;font-size:16px;line-height:1.6;">${escapeHtml(summary)}</p>
          ${actionHtml}
          <p style="margin:24px 0 0;padding-top:16px;border-top:1px solid #e2e7f3;color:#515b71;font-size:13px;line-height:1.6;">${escapeHtml(note)}</p>
        </td></tr>
      </table>
    </body></html>`,
  };
}

async function sendEmail(to, template, idempotencyKey) {
  const key = apiKey();
  if (!key) throw new Error('Resend API key is unavailable');

  const payload = JSON.stringify({
    from: process.env.RESEND_FROM_EMAIL?.trim() || defaultSender,
    to: [to],
    ...buildEmail(template),
  });

  try {
    await sendRequest(payload, key, idempotencyKey);
  } catch (error) {
    if (error.retryAfterMs === undefined) throw error;
    await delay(error.retryAfterMs);
    await sendRequest(payload, key, idempotencyKey);
  }
}

function sendRequest(payload, key, idempotencyKey) {
  return new Promise((resolve, reject) => {
    function fail() {
      reject(Object.assign(new Error('Could not reach Resend'), { retryAfterMs: 1000 }));
    }

    const request = https.request('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(payload),
        'Idempotency-Key': idempotencyKey,
      },
    }, (response) => {
      response.on('error', fail);
      response.on('end', () => {
        if (response.statusCode >= 200 && response.statusCode < 300) {
          resolve();
        } else {
          const error = new Error(`Resend returned HTTP ${response.statusCode}`);
          if (response.statusCode === 408 || response.statusCode === 429 || response.statusCode >= 500) {
            const retryAfter = response.headers['retry-after'];
            const wait = retryAfter === undefined ? 1000 : Number(retryAfter) * 1000;
            if (Number.isFinite(wait) && wait >= 0 && wait <= 5000) error.retryAfterMs = wait;
          }
          reject(error);
        }
      });
      response.resume();
    });
    const deadline = setTimeout(() => request.destroy(), 10000);
    request.once('close', () => clearTimeout(deadline));
    request.on('error', fail);
    request.end(payload);
  });
}

export function sendPasswordReset(user, token, digest) {
  const url = new URL('/reset-password', appOrigin());
  url.hash = new URLSearchParams({ token }).toString();

  return sendEmail(user.email, {
    subject: 'Reset your The Scribe Research password',
    title: 'Reset your password',
    summary: 'We received a request to reset the password for your The Scribe Research account. Use the link below to choose a new password.',
    action: { label: 'Reset password', url: url.href },
    note: 'This link can be used once and expires in 30 minutes. If you didn’t request a reset, you can ignore this email.',
  }, `password-reset/${digest}`);
}

export function sendPasswordChanged(user) {
  return sendEmail(user.email, {
    subject: 'Your The Scribe Research password changed',
    title: 'Your password has changed',
    summary: 'Your account password was updated. Other sessions have been signed out.',
    action: { label: 'Recover your account', url: new URL('/forgot-password', appOrigin()).href },
    note: 'If you didn’t make this change, use the account recovery link to secure your account.',
  }, `password-changed/${user._id}/${user.sessionVersion}`);
}

export function sendEmailConfirmation(user, token, digest, welcome = false) {
  const url = new URL('/verify-email', appOrigin());
  url.hash = new URLSearchParams({ token }).toString();

  return sendEmail(user.email, {
    subject: welcome ? 'Welcome to The Scribe Research' : 'Confirm your email address',
    title: welcome ? 'Welcome to The Scribe Research' : 'Confirm your email address',
    summary: welcome
      ? 'Your account is ready. Confirm this email address to finish setting up your account.'
      : 'Confirm that this email address belongs to you.',
    action: { label: 'Confirm email address', url: url.href },
    note: 'The confirmation link expires in 24 hours and can only be used once. If you didn’t ask for it, you can ignore this email.',
  }, `email-confirmation/${digest}`);
}
