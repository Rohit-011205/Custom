import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: 6,
      select: false,
    },
    role: {
      type: String,
      enum: ['admin', 'exhibitor', 'visitor'],
      default: 'visitor',
    },

    companyName: { type: String, trim: true },
    companyDescription: { type: String, trim: true },
    phone: { type: String, trim: true },
    logo: { type: String },

    isActive: { type: Boolean, default: true },
    isVerified: { type: Boolean, default: false },

    refreshToken: { type: String, select: false },
  },
  { timestamps: true }
);

// ✅ Fixed
userSchema.pre('save', async function () {
  if (!this.isModified('password')) return;
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

export default mongoose.model('User', userSchema);