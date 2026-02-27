const validateCard = (req, res, next) => {
  const { suit, rank, collectionName, condition } = req.body;

  const validSuits = ["Hearts", "Diamonds", "Clubs", "Spades"];
  const validRanks = [
    "Ace","2","3","4","5","6","7",
    "8","9","10","Jack","Queen","King"
  ];
  const validConditions = ["New", "Good", "Used"];

  if (!suit || !validSuits.includes(suit)) {
    return res.status(400).json({ message: "Invalid or missing suit" });
  }

  if (!rank || !validRanks.includes(rank)) {
    return res.status(400).json({ message: "Invalid or missing rank" });
  }

  if (!collectionName) {
    return res.status(400).json({ message: "Collection name is required" });
  }

  if (condition && !validConditions.includes(condition)) {
    return res.status(400).json({ message: "Invalid condition value" });
  }

  next();
};

module.exports = validateCard;