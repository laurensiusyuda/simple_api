import express from "express";
import { addUser, addRoleUser } from "../controllers/userController.js";
import {
  validateAddUser,
  validateAddUserRole,
  handleValidationErrors,
} from "../validator/userValidator.js";

const router = express.Router();
router.post("/register", validateAddUser, handleValidationErrors, addUser);
router.post(
  "/add-role",
  validateAddUserRole,
  handleValidationErrors,
  addRoleUser,
);
export default router;
