const errorHandler = (err, req, res, next) => {
  console.error(err);

  // Duplicate key error (MongoDB)
  if (err.code === 11000) {
    return res.status(400).json({
      success: false,
      message: "Duplicate card entry not allowed"
    });
  }

  // Invalid ObjectId
  if (err.name === "CastError") {
    return res.status(400).json({
      success: false,
      message: "Invalid Card ID"
    });
  }

  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || "Server Error"
  });
};

module.exports = errorHandler;