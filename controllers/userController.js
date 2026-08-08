import bcrypt from "bcrypt";
import prisma from "../src/prisma.js";

export const addUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const checkExistUser = await prisma.user.findUnique({
      where: { email: email },
    });

    if (checkExistUser) {
      return res.status(400).json({
        status: 0,
        message: "Email sudah terdaftar.",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 8);
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
      },
      select: {
        id: true,
        name: true,
        email: true,
        createdAt: true,
      },
    });

    return res.status(201).json({
      status: 1,
      message: "User berhasil ditambahkan!",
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

export const addRoleUser = async (req, res) => {
  try {
    const { name } = req.body;

    const user = await prisma.userRole.create({
      data: {
        name,
      },
      select: {
        id: true,
        name: true,
      },
    });

    return res.status(201).json({
      status: 1,
      message: "Role User berhasil ditambahkan!",
      data: user,
    });
  } catch (error) {
    console.error("Error Add Role User:", error);
    return res.status(500).json({
      status: 0,
      message: "Terjadi kesalahan internal pada server.",
      error: error.message,
    });
  }
};
