import express from "express";

const app = express();
const PORT = process.env.PORT || 8000;

// app.use(cors());
// app.use(express.json());

app.get("/api/message", (req, res) => {
    return res.json({ message: "Get Message Successfully from Backend!" });
});

app.get("/", (req, res) => {
    res.send("Hello World!");
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
