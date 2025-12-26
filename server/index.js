import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import sequelize from "./config/db.js";

import entryRoutes from "./routes/entries.js";
import authRoutes from "./routes/auth.js";
import protectedRoutes from "./routes/protectedRoutes.js"; // ✅ ADD THIS

import Entry from "../server/models/Entry.js";
import "./models/mood.js";
import "./models/User.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

app.use("/api/entries", entryRoutes);
app.use("/api/auth", authRoutes);
app.use("/api", protectedRoutes); // ✅ ADD THIS

const PORT = process.env.PORT || 5000;

sequelize
  .authenticate()
  .then(() => {
    console.log("✅ Connected to MySQL Database");
    return sequelize.sync();
  })
  .then(() => {
    app.listen(PORT, () =>
      console.log(`🚀 Server running on http://localhost:${PORT}`)
    );
  })
  .catch((err) => console.error("❌ Database connection error:", err));
