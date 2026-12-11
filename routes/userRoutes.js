import express from "express";

import { addUser, verifyEmail } from "../controllers/userController.js";
import { validate } from "../middleware/validationMiddleware.js";
import { validateAddUser } from "../validator/userValidator.js";

const router = express.Router();

router.post("/register", validateAddUser, validate, addUser);
router.get("/verify-email", verifyEmail);

export default router;
