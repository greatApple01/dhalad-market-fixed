/**
 * Seed demo products into the DB. Usage: `npm run seed` after setting MONGO_URI
 */
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/Product.js';

dotenv.config();

const products = [
  {
    title: 'Classic Leather Shoes',
    description: 'Comfortable leather shoes for daily wear.',
    price: 49.99,
    brand: 'DHalad',
    category: 'shoes',
    images: ['/images/shoe1.jpg']
  },
  {
    title: 'Slim Fit Jeans',
    description: 'Modern slim fit denim jeans.',
    price: 39.99,
    brand: 'DHalad',
    category: 'clothes',
    images: ['/images/jeans1.jpg']
  },
  {
    title: 'Aviator Sunglasses',
    description: 'Stylish aviator sunglasses with UV protection.',
    price: 19.99,
    brand: 'SunLens',
    category: 'glasses',
    images: ['/images/sunglasses1.jpg']
  },
  {
    title: 'Minimalist Watch',
    description: 'Elegant watch for everyday use.',
    price: 69.99,
    brand: 'TimeCore',
    category: 'watches',
    images: ['/images/watch1.jpg']
  }
];

mongoose.connect(process.env.MONGO_URI).then(async ()=> {
  await Product.deleteMany({});
  await Product.insertMany(products);
  console.log('Seeded products');
  process.exit(0);
}).catch(err => { console.error(err); process.exit(1); });
