import express from "express";
import dotenv from "dotenv";
import morgan from "morgan";
import ProductRouter from "./Routes/Products.Routes.js";
import { errorHandler } from "./middlewares/ErrorHandler.js";
import dbConnect from "./config/dbConnect.js";
import CategoryRouter from "./Routes/Category.Routes.js";
import cors from "cors";
import AuthRouter from "./Routes/auth.routes.js";
import cookieParser from "cookie-parser";
import mongoose, { mongo } from "mongoose";

dotenv.config({ path: "./config/.env" });

const app = express();
const port = process.env.PORT || 4000;

dbConnect();

app.use(
  cors({
    origin: "https://zora-yg75.vercel.app",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type"],
  })
);
app.use(morgan("dev"));
app.use(cookieParser());

app.use(express.json());

app.use((req, res, next) => {
  if (!isConnected) {
    connectDB();
  }
  next();
});

app.get("/", (req, res) => {
  res.send("Hello World");
});
app.get("/He", (req, res) => {
  res.send("Hello World");
});

app.use("/api/product", ProductRouter);
app.use("/api/category", CategoryRouter);
app.use("/api/auth", AuthRouter);

app.use(errorHandler);

app.listen(port, "0.0.0.0", () => {
  console.log(`Server is running on ${port}`);
});
