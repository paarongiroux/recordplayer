import express from "express";
import cors from "cors";
import router from "./routes";
import * as dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

app.use("/api", router);

app.listen(PORT, () => {
    console.log(`server running on http://localhost:${PORT}`);
});