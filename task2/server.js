const express = require("express");
const path = require("path");

const app = express();
const PORT = 5000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "Finalviews"));

app.use(express.static(path.join(__dirname, "public")));

app.use((req, res, next) => {
    console.log("Request:", req.url);
    next();
});

app.get("/", (req, res) => {
    res.render("index", { message: "welcome to task2" });
});

app.post("/submit", (req, res) => {
    const { name, email } = req.body;

    if (!name || name.trim() === "") {
        return res.render("index", { message: "name required" });
    }

    if (!email || !email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
        return res.render("index", { message: "valid email required" });
    }

    return res.render("result", { name, email });
});

app.get("/user/:name", (req, res) => {
    res.render("user", { name: req.params.name });
});

app.listen(PORT, () => {
    console.log(`server running at http://localhost:${PORT}`);
});