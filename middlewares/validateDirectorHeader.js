const validateDirectorHeader = (req, res, next) => {
  const directorId = req.headers["director-id"];

  if (!directorId || directorId.trim() === "") {
    return res.status(400).json({
      success: false,
      message: "Director id is required in headers",
    });
  }

  next();
};

module.exports = validateDirectorHeader;
