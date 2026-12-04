import "dotenv/config";
import nodemailer from "nodemailer";

const transport = nodemailer.createTransport({
  host: process.env.MAIL_HOST,
  port: Number(process.env.MAIL_PORT),
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
  },
});

export const sendVerificationEmail = async (to, token) => {
  const link = `${process.env.APP_URL}/api/user/verify-email?token=${token}`;

  await transport.sendMail({
    from: process.env.MAIL_FROM,
    to,
    subject: "Verifikasi Email",
    text: `Klik link berikut untuk verifikasi email: ${link}`,
    html: `<p>Klik untuk verifikasi email:</p><p><a href="${link}">Verifikasi Email</a></p>`,
  });
};
