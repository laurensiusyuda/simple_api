import express from "express";
import userRoutes from "./userRoutes.js";

/**
 * Master Routes
 * -------------
 * Semua routes modul didaftarkan di sini, lalu di-mount sekali di index.js
 * dengan prefix "/api".
 *
 * Cara menambah modul baru:
 *   1. Buat file routes/<modul>Routes.js
 *   2. Import di bawah ini
 *   3. Daftarkan: router.use("/<prefix>", <modul>Routes);
 */
const router = express.Router();

// User & role  ->  /api/register, /api/add-role
router.use("/user", userRoutes);

// Contoh modul berikutnya:
// import kamarRoutes from "./kamarRoutes.js";
// router.use("/kamar", kamarRoutes);   ->  /api/kamar/...

export default router;