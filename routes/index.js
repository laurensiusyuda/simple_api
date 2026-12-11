import express from "express";
import userRoutes from "./userRoutes.js";

/**
 * Master Routes
 * -------------
 * Semua routes modul didaftarkan di sini, lalu di-mount sekali di index.js
 * dengan prefix "/api".
 *
 * Cara menambah modul baru (pola Model-Controller):
 *   1. Buat model query database di models/<modul>Model.js
 *   2. Buat handler request/response di controllers/<modul>Controller.js
 *   3. (Opsional) Buat aturan validasi di validator/<modul>Validator.js
 *   4. Buat file routes/<modul>Routes.js
 *   5. Import dan daftarkan di bawah ini: router.use("/<prefix>", <modul>Routes);
 */
const router = express.Router();

// User  ->  POST /api/user/register, GET /api/user/verify-email
router.use("/user", userRoutes);

// Contoh modul berikutnya:
// import kamarRoutes from "./kamarRoutes.js";
// router.use("/kamar", kamarRoutes);   ->  /api/kamar/...

export default router;
