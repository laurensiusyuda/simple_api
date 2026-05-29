import express from "express";
import dotenv from 'dotenv';
import authRouter from "./routes/authRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use('/', (req, res) => {
    res.json({
        status: "1",
        message: "Success",
        data: {
            app_name: "Belajar Express.js",
            version: "1.0.0"
        }
    });
});

app.use('/api/users', authRouter);

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`Connected to Database: ${process.env.DB_DATABASE}`);
});