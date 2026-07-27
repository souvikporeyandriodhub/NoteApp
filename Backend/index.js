import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import noterouter from "./routes/note.route.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());
app.use("/api/v1/noteapp", noterouter);

const startServer = async () => {
    if (!process.env.MONGO_URI) {
        console.error("Missing MONGO_URI in .env");
        process.exit(1);
    }
 console.log("MONGO_URI:", process.env.MONGO_URI);
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("Connected to MongoDB");

        app.listen(port, () => {
            console.log(`Server is running on http://localhost:${port}`);
        });
    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
        process.exit(1);
    }
};

startServer();