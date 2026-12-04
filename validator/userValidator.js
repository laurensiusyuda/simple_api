import { body } from "express-validator";

export const validateAddUser = [
    body("name").notEmpty().withMessage("Name Wajib Diisi"),

    body("email")
    .notEmpty()
    .withMessage("Email Wajib Diisi")
    .isEmail()
    .withMessage("Email Tidak Valid")
    .normalizeEmail(),

    body("password")
    .notEmpty()
    .withMessage("Password Wajib Diisi")
    .isLength({ min: 6 })
    .withMessage("Password Minimal 6 Karakter"),
];