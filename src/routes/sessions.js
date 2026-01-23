import { Router } from 'express';
import passport from 'passport';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import { userDTO } from '../dto/dto/user.dto.js';
import userRepository from '../repositories/user.repository.js';
import { sendRecoveryMail } from '../services/mail.service.js';

const router = Router();
const JWT_SECRET = process.env.JWT_SECRET || 'secretjwt';

router.post(
  '/register',
  async (req, res) => {
    try {
      const { email, password } = req.body;
      const existingUser = await userRepository.findByEmail(email);
      if (existingUser) return res.status(400).json({ error: 'Usuario ya existe' });
      const user = await userRepository.create({ email, password, role: 'user' });
      res.status(201).json({ message: 'Usuario registrado' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
);

router.post(
  '/login',
  passport.authenticate('local', { session: false }),
  (req, res) => {
    const token = jwt.sign(
      { user: req.user },
      JWT_SECRET,
      { expiresIn: '1h' }
    );

    res.json({
      message: 'Login correcto',
      token
    });
  }
);

router.post('/forgot-password', async (req, res) => {
  try {
    const { email } = req.body;
    const user = await userRepository.findByEmail(email);
    if (!user) return res.status(404).json({ error: 'Usuario no encontrado' });

    const resetToken = crypto.randomBytes(32).toString('hex');
    user.resetToken = resetToken;
    user.resetTokenExpiry = Date.now() + 3600000; // 1 hora
    await user.save();

    await sendRecoveryMail(email, resetToken);
    res.json({ message: 'Correo enviado' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/reset-password', async (req, res) => {
  try {
    const { token, newPassword } = req.body;
    const user = await userRepository.findByResetToken(token);
    if (!user) return res.status(400).json({ error: 'Token inválido o expirado' });

    if (await user.comparePassword(newPassword)) {
      return res.status(400).json({ error: 'No puedes usar la misma contraseña' });
    }

    user.password = newPassword;
    user.resetToken = undefined;
    user.resetTokenExpiry = undefined;
    await user.save();

    res.json({ message: 'Contraseña restablecida' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get(
  '/current',
  passport.authenticate('current', { session: false }),
  (req, res) => {
    res.json(userDTO(req.user));
  }
);

export default router;
