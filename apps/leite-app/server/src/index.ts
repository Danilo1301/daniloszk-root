import express from "express";
import cors from "cors";
import path from "path";
import ordersRoutes from "./routes/orders";
import cookieParser from "cookie-parser";
import { loadOrders, saveOrders } from "./data/orders";
import dotenv from "dotenv";

dotenv.config({path: "../../../.env"});

export const getAuthKey = () => {
    if(typeof process.env.AUTH_KEY != "string")
    {
        throw ".env was possibly not loaded correctly";
    }

    return process.env.AUTH_KEY;
}

const app = express();

app.use(cors(
{
    origin:
    [
        "http://localhost:5173",
        "https://daniloszk.com"
    ],
    credentials: true
}));
app.use(cookieParser());
app.use(express.json());

app.get("/api", (_, res) =>
{
    res.json({
        message: "API online"
    });
});

app.use(
    "/api/orders",
    ordersRoutes
);

// =========================

const clientPath = path.join(__dirname, "../../client/dist");

app.use(express.static(clientPath));

app.get("/{*splat}", (_, res) =>
{
    res.sendFile(
        path.join(clientPath, "index.html")
    );
});

// =========================

loadOrders();

// =========================


const PORT = process.env.PORT || 3011;

app.listen(PORT, () =>
{
    console.log(`Server running on ${PORT}`);
});