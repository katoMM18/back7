const Director = require("../models/Director");

directorController.get("/", async (req, res) => {
  try {
    const directors = await Director.find().populate("films");
    res.status(200).json({
      success: true,
      count: directors.length,
      data: directors,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

directorController.get("/:id", async (req, res) => {
  try {
    const director = await Director.findById(req.params.id).populate("films");
    if (!director) {
      return res
        .status(404)
        .json({ success: false, message: "Director not found" });
    }
    res.status(200).json({ success: true, data: director });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

directorController.post("/", async (req, res) => {
  try {
    const { name, nationality, birthYear } = req.body;
    const director = await Director.create({ name, nationality, birthYear });
    res.status(201).json({ success: true, data: director });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

directorController.put("/:id", async (req, res) => {
  try {
    const director = await Director.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).populate("films");

    if (!director) {
      return res
        .status(404)
        .json({ success: false, message: "Director not found" });
    }
    res.status(200).json({ success: true, data: director });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

directorController.delete("/:id", async (req, res) => {
  try {
    const director = await Director.findByIdAndDelete(req.params.id);
    if (!director) {
      return res
        .status(404)
        .json({ success: false, message: "Director not found" });
    }
    res.status(200).json({
      success: true,
      message: "Director deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = {
    get: directorController.get,
    getById: directorController.getById,
    create: directorController.create,
    update: directorController.update,
    delete: directorController.delete,
};
