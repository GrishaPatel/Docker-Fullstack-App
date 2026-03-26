// ================= IMPORTS =================
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// ================= APP SETUP =================
const app = express();

app.use(cors());
app.use(express.json()); // Required for POST/PUT

// ================= DATABASE =================
mongoose.connect("mongodb://mongo:27017/mydb")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// ================= SCHEMA =================
const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  }
});

const User = mongoose.model("User", UserSchema);

// ================= ROUTES =================

// Test route
app.get("/", (req, res) => {
  res.send("Backend Running");
});

// ================= CRUD APIs =================

// 🔹 GET all users
app.get("/users", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: "Error fetching users" });
  }
});

// 🔹 POST add new user
app.post("/users", async (req, res) => {
  try {
    const user = new User({ name: req.body.name });
    await user.save();
    res.status(201).json({ message: "User Added" });
  } catch (error) {
    res.status(500).json({ error: "Error adding user" });
  }
});

// 🔹 DELETE user
app.delete("/users/:id", async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "User Deleted" });
  } catch (error) {
    res.status(500).json({ error: "Error deleting user" });
  }
});

// 🔹 UPDATE user
app.put("/users/:id", async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.params.id, {
      name: req.body.name
    });
    res.json({ message: "User Updated" });
  } catch (error) {
    res.status(500).json({ error: "Error updating user" });
  }
});

// ================= SERVER =================
app.listen(5000, () => {
  console.log("Server running on port 5000");
});