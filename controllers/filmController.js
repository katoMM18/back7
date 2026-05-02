const Film = require("../models/Film");
const Director = require("../models/Director");


filmController.get("/", async (req, res) => {
  try {
    const films = await Film.find().populate("director");
    res.status(200).json({
      success: true,
      count: films.length,
      data: films,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

filmController.get("/:id", async (req, res) => {
  try {
    const film = await Film.findById(req.params.id).populate("director");
    if (!film) {
      return res
        .status(404)
        .json({ success: false, message: "Film not found" });
    }
    res.status(200).json({ success: true, data: film });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

const createFilm = async (req, res) => {
  try {
    const directorId = req.headers["director-id"];

    if (!directorId) {
      return res.status(400).json({
        success: false,
        message: "Director od is required",
      });
    }

    const director = await Director.findById(directorId);
    if (!director) {
      return res.status(404).json({
        success: false,
        message: "Director not found with the provided id",
      });
    }

    const { title, genre, releaseYear, rating } = req.body;
    const film = await Film.create({
      title,
      genre,
      director: directorId,
    });

    director.films.push(film._id);
    await director.save();

    const populatedFilm = await Film.findById(film._id).populate("director");

    res.status(201).json({ success: true, data: populatedFilm });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

filmController.put("/:id", async (req, res) => {
  try {
    const film = await Film.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).populate("director");

    if (!film) {
      return res
        .status(404)
        .json({ success: false, message: "Film not found" });
    }
    res.status(200).json({ success: true, data: film });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

filmController.delete("/:id", async (req, res) => {
  try {
    const film = await Film.findByIdAndDelete(req.params.id);

    if (!film) {
      return res
        .status(404)
        .json({ success: false, message: "Film not found" });
    }

    await Director.findByIdAndUpdate(film.director, {
      $pull: { films: film._id },
    });

    res.status(200).json({
      success: true,
      message: "Film deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = {
    get: filmController.get,
    getById: filmController.getById,
    create: createFilm,
    update: filmController.update,
    delete: filmController.delete,
};
