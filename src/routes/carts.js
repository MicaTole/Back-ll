import { Router } from 'express';
import passport from 'passport';
import { authorize } from '../middlewares/authorization.js';
import cartRepository from '../repositories/cart.repository.js';

const router = Router();

router.get('/', passport.authenticate('current', { session: false }), authorize('user'), async (req, res) => {
  try {
    const cart = await cartRepository.findByUserId(req.user.id);
    res.json(cart || { items: [], total: 0 });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/add', passport.authenticate('current', { session: false }), authorize('user'), async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    const cart = await cartRepository.addItem(req.user.id, productId, quantity);
    res.json(cart);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/purchase', passport.authenticate('current', { session: false }), authorize('user'), async (req, res) => {
  try {
    const cart = await cartRepository.findByUserId(req.user.id);
    if (!cart || cart.items.length === 0) return res.status(400).json({ error: 'Carrito vacío' });

   
    cart.items = [];
    cart.total = 0;
    await cart.save();

    res.json({ message: 'Compra realizada', total: cart.total });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;