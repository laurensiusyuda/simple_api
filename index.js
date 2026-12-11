import "dotenv/config"; // Load .env paling awal

import express from "express";
import routes from "./routes/index.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.json({
    status: 1,
    message: "Success",
    data: {
      environment: process.env.NODE_ENV,
      version: "1.0.0",
    },
  });
});

app.use("/api", routes);

// Fallback 404 dalam format JSON (API-only)
app.use((req, res) => {
  res.status(404).json({
    status: 0,
    message: `Endpoint ${req.method} ${req.originalUrl} tidak ditemukan.`,
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Connected to Database: ${process.env.DB_NAME}`);
});
