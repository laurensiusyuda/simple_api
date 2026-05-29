import { body } from "express-validator";

export const userValidator = [
    body("name").notEmpty().withMessage("Nama Wajib di isi"),
    body("email").notEmpty().withMessage("Email Wajib di isi").isEmail().withMessage("Email tidak valid"),
    body("password").notEmpty().withMessage("Password Wajib di isi").isLength({ min: 6 }).withMessage("Password minimal 6 karakter"),
]