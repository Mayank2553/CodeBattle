const express = require("express");
const cors = require("cors");
require('dotenv').config();
const app = express();

app.use(cors());
const port = process.env.PORT;

app.get("/", (req, res) => {
    res.send("Welcome to CodeBattle!");
})

app.listen(port, () => console.log(`Server Running on http://localhost:${port}`));