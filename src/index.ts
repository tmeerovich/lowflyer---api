import dotenv from "dotenv";
dotenv.config();

import cors from "cors";
import express from "express";
import path from "path";
import apiRoutes from "./routes/index";
import { env } from "./config/env";

const app = express();
const PORT = env.port;

app.use(cors());
app.use(express.json());
app.use("/api/v1", apiRoutes);
app.use(express.static(path.join(__dirname, "../public")));

app.listen(PORT, () => {
  console.log(`LowFlyer API running on http://localhost:${PORT}`);
});
