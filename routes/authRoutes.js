import express from "express";
import { register } from "../controllers/authController.js";
import { registerAdmin } from "../controllers/authController.js";
import { userValidator } from "../validator/userValidator.js";
import { validate } from "../middleware/validationMiddleware.js";

const router = express.Router();
router.post('/register', userValidator, validate, register);
router.post('/registerAdmin', userValidator, validate, registerAdmin);
export default router;