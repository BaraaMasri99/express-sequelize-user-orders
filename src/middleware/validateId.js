const validateId = (paramName = "id") => {
  return (req, res, next) => {
    const value = req.params[paramName];
    const id = Number(value);

    if (!Number.isInteger(id) || id <= 0 || String(id) !== value) {
      return res.status(400).json({
        success: false,
        message: `${paramName} must be a positive integer`,
      });
    }

    next();
  };
};

module.exports = validateId;
