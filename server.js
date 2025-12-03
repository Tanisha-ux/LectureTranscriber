import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import transcribeRoute from "./backend/routes/transcribeRoute.js";

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static("frontend"));

app.use("/api/transcribe", transcribeRoute);

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
