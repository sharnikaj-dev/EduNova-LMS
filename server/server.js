const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Serve all static files from the client folder
app.use(express.static(path.join(__dirname, "../client")));

// Home Page
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "../client/index.html"));
});

// Auth Page
app.get("/auth", (req, res) => {
    res.sendFile(path.join(__dirname, "../client/auth.html"));
});

// Dashboard
app.get("/dashboard", (req, res) => {
    res.sendFile(path.join(__dirname, "../client/dashboard.html"));
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`🚀 EduNova Server Running on http://localhost:${PORT}`);
});