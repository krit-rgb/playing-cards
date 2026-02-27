const express = require("express");
const router = express.Router();
const cardController = require("../controllers/cardController");
const validateCard = require("../middleware/validateCard");

router.post("/", validateCard, cardController.createCard);
router.get("/", cardController.getAllCards);
router.get("/:id", cardController.getCardById);
router.put("/:id", validateCard, cardController.updateCard);
router.delete("/:id", cardController.deleteCard);

module.exports = router;