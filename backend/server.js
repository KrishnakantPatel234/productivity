import express from "express";
import connectDB from "./config/index.js";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";

/**
 * - Routes import
 */
import authRoutes from "./routes/auth.routes.js";
import profileRoutes from "./routes/profile.routes.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000
connectDB();

app.use(express.json());
app.use(cookieParser());

app.use("/api/auth" , authRoutes);
app.use("/api/user" , profileRoutes);

app.listen(PORT , () => {
    console.log(`app is running on port ${PORT}`);
})