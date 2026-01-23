import { Router } from 'express';
import passport from 'passport';
import { authorize } from '../middlewares/authorization.js';
import productRepository from '../repositories/product.repository.js';

const router = Router();

router.get('/', async (req, res) => {
  try {
    const products = await productRepository.findAll();
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', passport.authenticate('current', { session: false }), authorize('admin'), async (req, res) => {
  try {
    const product = await productRepository.create(req.body);
    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/:id', passport.authenticate('current', { session: false }), authorize('admin'), async (req, res) => {
  try {
    const product = await productRepository.updateById(req.params.id, req.body);
    if (!product) return res.status(404).json({ error: 'Producto no encontrado' });
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete('/:id', passport.authenticate('current', { session: false }), authorize('admin'), async (req, res) => {
  try {
    const product = await productRepository.deleteById(req.params.id);
    if (!product) return res.status(404).json({ error: 'Producto no encontrado' });
    res.json({ message: 'Producto eliminado' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;