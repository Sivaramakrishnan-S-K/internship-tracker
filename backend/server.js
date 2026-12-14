require("dns").setServers(["8.8.8.8", "1.1.1.1"]);
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Internship Tracker backend is working");
});

app.use("/api/applications", require("./routes/applications"));

app.use((error, req, res, next) => {
  const badInput = ["ValidationError", "CastError"].includes(error.name);
  res.status(badInput ? 400 : error.status || 500).json({ message: error.message });
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.log("Database connection failed:", error.message);
  });