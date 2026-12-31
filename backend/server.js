require("dotenv").config()
const express = require("express");

const app = express();
app.use(express.json());

const urlRoutes = require("./routes/urlRoutes");

app.use("/", urlRoutes);
app.get("/", (req, res) => {
    res.send("Url shortner api is running");
});

const PORT = 5001;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
});
