import bcrypt from "bcrypt";
import prisma from "../src/prisma.js";

export const addUser = async (req, res) => {
  try {
    console.time("Total Response Time");

    const { name, email, password } = req.body;

    console.time("1. Check Exist User");
    const checkExistUser = await prisma.user.findUnique({
      where: { email: email },
    });
    console.timeEnd("1. Check Exist User");

    if (checkExistUser) {
      return res.status(400).json({
        status: 0,
        message: "Email sudah terdaftar.",
      });
    }

    console.time("2. Bcrypt Hash");
    const hashedPassword = await bcrypt.hash(password, 8);
    console.timeEnd("2. Bcrypt Hash");

    console.time("3. Prisma Create User");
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
    console.timeEnd("3. Prisma Create User");

    console.timeEnd("Total Response Time");

    return res.status(201).json({
      status: 1,
      message: "User berhasil ditambahkan!",
      data: user,
    });
  } catch (error) {
    console.error("Error Add User:", error);
    return res.status(500).json({
      status: 0,
      message: "Terjadi kesalahan internal pada server.",
      error: error.message,
    });
  }
};
