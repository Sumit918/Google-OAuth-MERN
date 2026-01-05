// models/User.js
import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    googleId: { type: String, required: true, unique: true, index: true },
    name: String,
    email: { type: String, lowercase: true, trim: true },
    picture: String,
  },
  { timestamps: true }
);

const User = mongoose.model('User', userSchema);
export default User;
