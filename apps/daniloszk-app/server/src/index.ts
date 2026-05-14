import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (_, res) =>
{
    res.json({
        message: "DaniloSZK app is online"
    });
});

const PORT = process.env.PORT || 3010;

app.listen(PORT, () =>
{
    console.log(`Server running on ${PORT}`);
});