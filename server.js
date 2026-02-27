const cardRoutes = require("./routes/cardRoutes");
const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();

// Middleware
app.use(express.json());

app.use("/api/cards", cardRoutes);

// Test Route
app.get("/", (req, res) => {
  res.send("Playing Card API is running");
});


mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

const errorHandler = require("./middleware/errorMiddleware");
app.use(errorHandler);