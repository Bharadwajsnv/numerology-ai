import express from "express";
import cors from "cors";
import { calculateLifePathNumber } from "./numerology/numerologyEngine.js";

const app = express();
const PORT = 5001;

app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "numerology-api"
  });
});

app.post("/api/numerology", (req, res) => {
  try {
    const { dateOfBirth } = req.body;

    if (!dateOfBirth) {
      return res.status(400).json({
        error: "Date of birth is required"
      });
    }

    const lifePathNumber = calculateLifePathNumber(dateOfBirth);

    return res.json({
      dateOfBirth,
      numerology: {
        lifePathNumber
      }
    });
  } catch (error) {
    return res.status(400).json({
      error: error instanceof Error
        ? error.message
        : "Unable to calculate numerology"
    });
  }
});

app.listen(PORT, () => {
  console.log(`Numerology API running on http://localhost:${PORT}`);
});