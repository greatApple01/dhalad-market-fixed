import mongoose from 'mongoose';

const ProductSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  price: { type: Number, required: true },
  brand: String,
  category: String,
  images: [String],
  stock: { type: Number, default: 100 },
}, { timestamps: true });

export default mongoose.model('Product', ProductSchema);
