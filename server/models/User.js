import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

export function hashPassword(password) {
  return bcrypt.hash(password, 12);
}

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  sessionVersion: {
    type: Number,
    default: 0
  },
  passwordReset: {
    digest: { type: String, select: false },
    expiresAt: { type: Date, select: false },
    requestedAt: { type: Date, select: false }
  },
  emailVerifiedAt: Date,
  emailVerification: {
    digest: { type: String, select: false },
    expiresAt: { type: Date, select: false },
    requestedAt: { type: Date, select: false }
  },
  avatar: {
    type: String,
    default: ''
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user'
  }
}, {
  timestamps: true
});

userSchema.index({ 'passwordReset.digest': 1 }, { sparse: true });
userSchema.index({ 'emailVerification.digest': 1 }, { sparse: true });

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) {
    return next();
  }
  
  try {
    this.password = await hashPassword(this.password);
    next();
  } catch (error) {
    next(error);
  }
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

export default mongoose.model('User', userSchema);
