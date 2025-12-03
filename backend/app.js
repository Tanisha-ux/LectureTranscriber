import express from "express";
import transcribeRoute from "./routes/transcribeRoute.js";
import cors from "cors";
import bodyParser from "body-parser";

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use("/api/transcribe", transcribeRoute);

app.listen(5000, () => console.log("Backend running on port 5000"));
