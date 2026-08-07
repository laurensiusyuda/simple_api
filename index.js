import dotenv from "dotenv";
dotenv.config(); // Load dotenv di paling atas

import express from "express";
import userRoutes from "../simple_api/routes/userRoutes.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    status: "1",
    message: "Success",
    data: {
      app_name: "Belajar Express.js",
      version: "1.0.0",
    },
  });
});

app.use("/api", userRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Connected to Database: ${process.env.DB_DATABASE}`);
});
