const express = require("express");
const path = require("path");

const app = express();

app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.get("/", (req, res) => {
    res.render("index", { message: null });
});

app.post("/submit", (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.render("index", {
            message: "Please fill all fields"
        });
    }

    res.render("success", {
        name,
        email
    });
});

app.get("/user/:name", (req, res) => {
    res.render("user", {
        user: req.params.name
    });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});