import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { saveTranscription } from "../models/transcriptionModel.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const handleTranscription = (req, res) => {
  const { text } = req.body;
  if (!text || text.trim() === "") {
    return res.status(400).json({ message: "No text provided" });
  }

  const filename = `transcript_${Date.now()}.txt`;
  const filePath = path.join(__dirname, "../../output/transcripts", filename);

  fs.writeFileSync(filePath, text);
  saveTranscription(filename, text);

  res.json({ message: "Transcription saved successfully!", file: filename });
};
