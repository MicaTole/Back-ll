import nodemailer from 'nodemailer';

export const sendRecoveryMail = async (email, token) => {
  const transporter = nodemailer.createTransporter({
    service: 'gmail',
    auth: {
      user: process.env.MAIL_USER,
      pass: process.env.MAIL_PASS
    }
  });

  const link = `http://localhost:3000/api/sessions/reset-password?token=${token}`;

  await transporter.sendMail({
    from: process.env.MAIL_USER,
    to: email,
    subject: 'Recuperar contraseña',
    html: `
      <h3>Recuperar contraseña</h3>
      <p>Este enlace expira en 1 hora</p>
      <a href="${link}">Restablecer contraseña</a>
    `
  });
};
