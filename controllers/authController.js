import db from "../config/db.js";
import bcrypt from 'bcrypt';

export const register = async(req, res) => {
    try {
        const {
            name,
            email,
            password
        } = req.body;

        const [existingUser] = await db.query("SELECT * FROM users WHERE email = ?", [email]);

        if (existingUser.length > 0) {
            return res.status(400).json({
                status: 0,
                message: "Email sudah terdaftar",
                data: null
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const [result] = await db.query("INSERT INTO users (name, email, password) VALUES (?, ?, ?)", [
            name, email, hashedPassword
        ]);

        const [user] = await db.query(
            "INSERT INTO model_has_roles (role_id, model_type, model_id) VALUES (2, 'App\\\\Models\\\\User', ?)", [result.insertId]
        );

        res.status(200).json({
            status: 1,
            message: "Data Users Berhasil Ditambahkan",
            data: {
                id: result.insertId,
                name: result.name,
                email: result.email
            }
        });
    } catch (error) {
        res.status(500).json({
            status: 0,
            message: "Terjadi kesalahan pada server",
            error: error.message
        });
    }
}

export const registerAdmin = async(req, res) => {
    try {
        const {
            name,
            email,
            password
        } = req.body;

        const [existingUser] = await db.query("SELECT * FROM users WHERE email = ?", [email]);

        if (existingUser.length > 0) {
            return res.status(400).json({
                status: 0,
                message: "Email sudah terdaftar",
                data: null
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const [result] = await db.query("INSERT INTO users (name, email, password) VALUES (?, ?, ?)", [
            name, email, hashedPassword
        ]);

        const [admin] = await db.query(
            "INSERT INTO model_has_roles (role_id, model_type, model_id) VALUES (1, 'App\\\\Models\\\\User', ?)", [result.insertId]
        );

        res.status(200).json({
            status: 1,
            message: "Data Admin Berhasil Ditambahkan",
            data: {
                id: result.insertId,
                name: result.name,
                email: result.email
            }
        });
    } catch (error) {
        res.status(500).json({
            status: 0,
            message: "Terjadi kesalahan pada server",
            error: error.message
        });
    }
}

export const login = async(req, res) => {
    try {
        const {
            email,
            password
        } = req.body;
    } catch {
        res.status(500).json({
            status: 0,
            message: "Terjadi kesalahan pada server",
            error: error.message
        });
    }
}




export default { register, registerAdmin, login };