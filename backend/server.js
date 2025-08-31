const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://mongo:27017/mern", { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error(err));

app.get("/", (req, res) => {
  res.send("🚀 Hello from Node.js Backend with MongoDB!");
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

