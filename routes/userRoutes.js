import express from "express";

import { addUser } from "../controllers/userController.js";
import { validate } from "../middleware/validationMiddleware.js";

import {
    validateAddUser,
} from "../validator/userValidator.js";

const router = express.Router();
router.post("/register", validateAddUser, validate, addUser);

export default router;