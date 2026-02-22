const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();

app.use(cors());
app.use(bodyParser.json());

// MongoDB connection (local)
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Schema
const LoginSchema = new mongoose.Schema({
    username: String,
    password: String,
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const Login = mongoose.model("Login", LoginSchema);

// POST API
app.post("/api/login", async (req, res) => {
    try {
        const { username, password } = req.body;

        await Login.create({
            username,
            password
        });
        console.log(res)
        res.sendStatus(200); // simple response
    } catch (err) {
        console.log(err)
        res.sendStatus(500);
    }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("Server running on http://localhost:3000");
});