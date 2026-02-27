const Card = require("../models/Card");

// Create Card
exports.createCard = async (req, res, next) => {
  try {
    const card = new Card(req.body);
    const savedCard = await card.save();
    res.status(201).json(savedCard);
  } catch (error) {
    next(error);
  }
};

// Get All Cards
exports.getAllCards = async (req, res, next) => {
  try {
    const filter = {};

    if (req.query.suit) filter.suit = req.query.suit;
    if (req.query.collectionName) filter.collectionName = req.query.collectionName;
    if (req.query.condition) filter.condition = req.query.condition;

    // Pagination
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;
    const skip = (page - 1) * limit;

    // Sorting
    const sortBy = req.query.sort || "createdAt";

    const cards = await Card.find(filter)
      .sort(sortBy)
      .skip(skip)
      .limit(limit);

    const total = await Card.countDocuments(filter);

    res.status(200).json({
      total,
      page,
      pages: Math.ceil(total / limit),
      data: cards
    });

  } catch (error) {
    next(error);
  }
};
// Get Card by ID
exports.getCardById = async (req, res, next) => {
  try {
    const card = await Card.findById(req.params.id);
    if (!card) {
      return res.status(404).json({ message: "Card not found" });
    }
    res.status(200).json(card);
  } catch (error) {
    next(error);
  }
};

// Update Card
exports.updateCard = async (req, res, next) => {
  try {
    const updatedCard = await Card.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedCard) {
      return res.status(404).json({ message: "Card not found" });
    }

    res.status(200).json(updatedCard);
  } catch (error) {
    next(error);
  }
};

// Delete Card
exports.deleteCard = async (req, res, next) => {
  try {
    const deletedCard = await Card.findByIdAndDelete(req.params.id);

    if (!deletedCard) {
      return res.status(404).json({ message: "Card not found" });
    }

    res.status(200).json({ message: "Card deleted successfully" });
  } catch (error) {
    next(error);
  }
};