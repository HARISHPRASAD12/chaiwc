import monogoose from 'mongoose';

const userSchema = new monogoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    password: {
      type: string,
      required: [true, 'password is requried'],
    },
  },
  { timestamps: true }
);

export const User = monogoose.model('User', userSchema);
