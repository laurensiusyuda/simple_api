import { body, validationResult } from "express-validator";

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

export const validateAddUserRole = [
  body("name").notEmpty().withMessage("Name Wajib Diisi"),
];

export const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      status: 0,
      message: "Validasi Gagal",
      errors: errors.array().map((err) => ({
        field: err.path,
        message: err.msg,
      })),
    });
  }

  next();
};
