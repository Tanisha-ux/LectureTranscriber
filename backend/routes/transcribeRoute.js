import express from "express";
import { handleTranscription } from "../controllers/transcribeController.js";

const router = express.Router();

// POST request to save transcript text
router.post("/", handleTranscription);

export default router;
