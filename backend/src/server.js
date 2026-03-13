import dotenv from "dotenv"
dotenv.config();
import express from "express"
import authRoutes from "./routes/authRoutes.js"
import productRoutes from "./routes/productRoutes.js"
import connectDB from "./config/db.js";
import cors from "cors";
import orderRoutes from "./routes/orderRoutes.js"
import cartRoutes from "./routes/cartRoutes.js"
import userRoutes from "./routes/userRoutes.js";

const app = express();

app.use(
    cors({
        origin: "http://localhost:5173"
    })
)

app.use(express.json()) 

app.get("/", (req, res) => {
  res.send("Backend API is running...");
});

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/users", userRoutes);

connectDB().then(() => {
    app.listen(5001, () => {
        console.log("Server started on PORT: 5001");
    });
});