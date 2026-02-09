import mongoose from 'mongoose';

const ProductSchema = new mongoose.Schema(
  {
    description: {
      required: true,
      type: String,
    },
    name: {
      type: string,
      required: true,
    },
    productImage: {
      type: String,
    },
    price: {
      price: Number,
      default: 0,
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      required: true,
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'user',
    },
  },
  { timestamps: true }
);

export const Product = mongoose.model('product', ProductSchema);
