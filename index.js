const express = require("express");
const app = expres();
const PORT = 3000;

app.get("/", (req, res) => {
    res.send("hello, palembang!");
});

app.listen(PORT, () => {
    console.log(`server jalan di http://localhost:${PORT}`);
});


