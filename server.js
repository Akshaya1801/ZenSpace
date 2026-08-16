const express = require("express");
const app = express();

app.use(express.static("public"));

app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/index.html");
});

app.get("/api/wellness", (req, res) => {
    res.json({
        message: "Welcome to ZenSpace!",
        tip: "Take a deep breath and relax.",
        activity: "5 minutes of meditation"
    });
});

app.listen(3000, () => {
    console.log("ZenSpace running at http://localhost:3000");
});