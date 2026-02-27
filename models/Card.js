const mongoose = require("mongoose");

const cardSchema = new mongoose.Schema({
  suit: {
    type: String,
    required: true,
    enum: ["Hearts", "Diamonds", "Clubs", "Spades"]
  },
  rank: {
    type: String,
    required: true,
    enum: [
      "Ace", "2", "3", "4", "5", "6", "7",
      "8", "9", "10", "Jack", "Queen", "King"
    ]
  },
  collectionName: {
    type: String,
    required: true
  },
  condition: {
    type: String,
    enum: ["New", "Good", "Used"],
    default: "New"
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
  
});

cardSchema.index(
  { suit: 1, rank: 1, collectionName: 1 },
  { unique: true }
);

module.exports = mongoose.model("Card", cardSchema);