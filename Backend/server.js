const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("Node.js server is running 🚀");
});

// Prediction route
app.post("/predict", async (req, res) => {
  try {
    const userText = req.body.text;

    // Send to Flask API
    const response = await axios.post("http://127.0.0.1:5000/predict", {
      text: userText,
    });

    res.json(response.data);

  } catch (error) {
    console.error(error.message);
    res.status(500).send("Error connecting to AI model");
  }
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});