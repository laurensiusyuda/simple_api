import express from "express";
import { addUser } from "../controllers/userController.js";
import {
  validateAddUser,
  handleValidationErrors,
} from "../validator/userValidator.js";

const router = express.Router();
router.post("/register", validateAddUser, handleValidationErrors, addUser);
export default router;
