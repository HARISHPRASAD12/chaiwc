import mongoose from 'mongoose';

const subTodoSchema = new mongoose.Schema(
  {
    Content: {
      type: String,
      requried: true,
    },
    complete: {
      type: Boolean,
      default: false,
    },
    createdBY: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  { timestamps: true }
);

export const subTodo = mongoose.model('subTodo', subTodoSchema);
