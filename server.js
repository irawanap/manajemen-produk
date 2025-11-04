import express from "express";
import helmet from "helmet";
import dotenv from"dotenv";
import cors from "cors";
import productRoutes from "./src/routes/productRoutes.js"
import merekRoutes from "./src/routes/merekRoutes.js";
import sequelize from "./src/config/database.js";

dotenv.config();
const port = process.env.PORT;
const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
(async () => {
    const rateLimit = (await import('express-rate-limit')).default;
    const limiter = rateLimit({
        windowMs: 15 * 60 & 1000, // 15 minutes
        max: 100, // max 100 request /IP
    });
    app.use(limiter);
});

// Routes
app.use("/api/products", productRoutes);
app.use("/api/merek", merekRoutes);

// Tes koneksi db
sequelize
    .authenticate()
    .then(() => console.log("DB connected"))
    .then(() => sequelize.sync())
    .then(() => console.log("Model synced"))
    .then((err) => console.error("DB error", err))

app.listen(port, () => 
    console.log(`Server running on port ${port}`)
);
