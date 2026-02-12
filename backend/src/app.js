import express from "express";
import authRoutes from "./routes/authRoutes.js";
import tutorialRoutes from "./routes/tutorialRoutes.js";
import cors from "cors";


const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API Running");
});

app.use("/api/auth", authRoutes);
app.use("/api/tutorials", tutorialRoutes);

export default app;

