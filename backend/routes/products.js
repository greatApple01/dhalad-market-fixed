import express from 'express';
import Product from '../models/Product.js';
const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const { category, brand, minPrice, maxPrice, q } = req.query;
    const filter = {};
    if(category) filter.category = category;
    if(brand) filter.brand = brand;
    if(minPrice || maxPrice) filter.price = {};
    if(minPrice) filter.price.$gte = Number(minPrice);
    if(maxPrice) filter.price.$lte = Number(maxPrice);
    if(q) filter.title = { $regex: q, $options: 'i' };
    const products = await Product.find(filter).limit(200);
    res.json(products);
  } catch(err){ next(err); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const p = await Product.findById(req.params.id);
    if(!p) return res.status(404).json({ message: 'Product not found' });
    res.json(p);
  } catch(err){ next(err); }
});

export default router;
