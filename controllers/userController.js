import crypto from "crypto";
import bcrypt from "bcrypt";
import {
  createUser,
  findUserByEmail,
  findUserByVerifyToken,
  markEmailVerified,
} from "../models/userModel.js";
import { sendVerificationEmail } from "../services/emailService.js";

export const addUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await findUserByEmail(email);
    if (existingUser) {
      return res.status(400).json({
        status: 0,
        message: "Email sudah terdaftar.",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 8);
    const token = crypto.randomBytes(32).toString("hex");
    const emailVerifyExpiresAt = new Date(Date.now() + 60 * 60 * 1000);

    const user = await createUser({
      name,
      email,
      password: hashedPassword,
      emailVerifyToken: token,
      emailVerifyExpiresAt,
    });

    let emailSent = true;
    try {
      await sendVerificationEmail(user.email, token);
    } catch (mailError) {
      emailSent = false;
      console.error("Gagal kirim email:", mailError);
    }

    return res.status(201).json({
      status: 1,
      message: emailSent
        ? "User berhasil ditambahkan! Cek email untuk verifikasi."
        : "User berhasil ditambahkan, tetapi email verifikasi gagal dikirim.",
      data: user,
    });
  } catch (error) {
    return res.status(500).json({
      status: 0,
      message: "Terjadi kesalahan internal pada server.",
      error: error.message,
    });
  }
};

export const verifyEmail = async (req, res) => {
  try {
    const { token } = req.query;

    if (!token) {
      return res.status(400).json({
        status: 0,
        message: "Token verifikasi wajib disertakan.",
      });
    }

    const user = await findUserByVerifyToken(token);
    if (!user) {
      return res.status(400).json({
        status: 0,
        message: "Token verifikasi tidak valid.",
      });
    }

    if (user.emailVerifyExpiresAt && user.emailVerifyExpiresAt < new Date()) {
      return res.status(400).json({
        status: 0,
        message: "Token verifikasi sudah kedaluwarsa.",
      });
    }

    const verifiedUser = await markEmailVerified(user.id);

    return res.status(200).json({
      status: 1,
      message: "Email berhasil diverifikasi.",
      data: verifiedUser,
    });
  } catch (error) {
    console.error("Error Verify Email:", error);
    return res.status(500).json({
      status: 0,
      message: "Terjadi kesalahan internal pada server.",
    });
  }
};
