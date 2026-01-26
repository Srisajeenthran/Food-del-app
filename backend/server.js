import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import foodRouter from "./routes/foodRoute.js";
import userRouter from "./routes/userRoute.js";
import cartRouter from "./routes/cartRoute.js";
import orderRouter from "./routes/orderRoute.js";
import "dotenv/config";

const app = express();
const port = process.env.PORT || 4000;

app.use(express.json());

const allowedOrigins = [
  "https://food-del-app-azure.vercel.app",
  "https://food-del-app-wvo6.vercel.app",
  "http://localhost:5173",
  "http://localhost:3000",
  "http://localhost:5176",
];

const corsOptions = {
  origin: (origin, callback) => {
    if (!origin) return callback(null, true); // Postman / server requests
    if (allowedOrigins.includes(origin)) return callback(null, true);
    return callback(null, false); // ✅ IMPORTANT: don't throw error
  },
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "token"],
  credentials: true,
};

app.use(cors(corsOptions));
app.options("*", cors(corsOptions)); // ✅ preflight with same config

connectDB();

app.use("/api/food", foodRouter);
app.use("/images", express.static("uploads"));
app.use("/api/user", userRouter);
app.use("/api/cart", cartRouter);
app.use("/api/order", orderRouter);

app.get("/", (req, res) => res.send("API Working"));

app.listen(port, () => console.log(`Server Started on port ${port}`));
