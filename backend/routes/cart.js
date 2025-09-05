import express from 'express';
import auth from '../middleware/auth.js';
import Cart from '../models/Cart.js';
import Product from '../models/Product.js';
const router = express.Router();

router.post('/add', auth, async (req, res, next) => {
  try {
    const { productId, quantity } = req.body;
    if(!productId) return res.status(400).json({ message: 'productId required' });
    const product = await Product.findById(productId);
    if(!product) return res.status(404).json({ message: 'Product not found' });

    let cart = await Cart.findOne({ user: req.user._id });
    if(!cart) cart = new Cart({ user: req.user._id, items: [] });

    const existing = cart.items.find(i => i.product.toString() === productId);
    if(existing) existing.quantity += quantity || 1;
    else cart.items.push({ product: productId, quantity: quantity || 1 });

    await cart.save();
    await cart.populate('items.product');
    res.json(cart);
  } catch(err){ next(err); }
});

router.put('/update/:id', auth, async (req, res, next) => {
  try {
    const { quantity } = req.body;
    const cart = await Cart.findOne({ user: req.user._id });
    if(!cart) return res.status(404).json({ message: 'Cart not found' });
    const item = cart.items.id(req.params.id);
    if(!item) return res.status(404).json({ message: 'Item not found' });
    if(quantity <= 0) item.remove();
    else item.quantity = quantity;
    await cart.save();
    await cart.populate('items.product');
    res.json(cart);
  } catch(err){ next(err); }
});

router.delete('/remove/:id', auth, async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id });
    if(!cart) return res.status(404).json({ message: 'Cart not found' });
    const item = cart.items.id(req.params.id);
    if(!item) return res.status(404).json({ message: 'Item not found' });
    item.remove();
    await cart.save();
    await cart.populate('items.product');
    res.json(cart);
  } catch(err){ next(err); }
});

router.get('/', auth, async (req, res, next) => {
  try {
    let cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
    if(!cart) cart = { items: [] };
    res.json(cart);
  } catch(err){ next(err); }
});

export default router;
