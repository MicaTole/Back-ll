import { Router } from 'express';
import passport from 'passport';
import { authorize } from '../middlewares/authorization.js';

const router = Router();


router.get(
  '/',
  passport.authenticate('current', { session: false }),
  authorize('admin'),
  (req, res) => {
    res.json({
      message: 'Ruta solo para administradores'
    });
  }
);

export default router;
