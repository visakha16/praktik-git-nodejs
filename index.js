const express = require("express");
const app = expres();
const PORT = 3000;

app.get("/", (req, res) => {
    res.send("hello, palembang!");
});

app.listen(PORT, () => {
    console.log(`server jalan di http://localhost:${PORT}`);
});

app.get("/tentang", (req, res) =>{
    res.send("INi project latihan Git dengan Express.");
});

app.get("/api/status", (req, res) => {
    res.json({ status: "ok", kota: "Palembang"});
});

app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

app.get("/ping", (req, res) => {
    res.send("pong");
});
