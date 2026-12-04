import bcrypt from "bcrypt";
import prisma from "../src/prisma.js";
import nodemailer from "nodemailer";
import "dotenv/config";


export const addUser = async(req, res) => {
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

// membuat email get untuk validasi email, dan mengubah kolom isEmailValidate menjadi 1
export const sendEmail = async(req, res) => {
    var transport = nodemailer.createTransport({
        host: process.env.MAIL_HOST,
        port: process.env.MAIL_PORT,
        auth: {
            user: process.env.MAIL_USER,
            pass: process.env.MAIL_PASS
        }
    });

    transport.sendMail({
        from: "Private Person <from@example.com>",
        to: "A Test User <to@example.com>",
        subject: "Hello from Mailtrap",
        text: "This is a test e-mail message."
    }, (error, info) => {
        if (error) {
            return console.log(error);
        }
        console.log("Message sent: %s", info.messageId);
    });
}