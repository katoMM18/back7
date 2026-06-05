const express = require("express");
const Film = require("./filmModel");
const Director = require("../directors/directorModel");

const filmRouter = express.Router();

filmRouter.get("/", async (req, res) => {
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

filmRouter.get("/:id", async (req, res) => {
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

filmRouter.post("/", async (req, res) => {
  try {
    const directorId = req.headers["director-id"];

    if (!directorId) {
      return res.status(400).json({
        success: false,
        message: "Director id is required",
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
      releaseYear,
      rating,
      director: directorId,
    });

    director.films.push(film._id);
    await director.save();

    const populatedFilm = await Film.findById(film._id).populate("director");

    res.status(201).json({ success: true, data: populatedFilm });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

filmRouter.put("/:id", async (req, res) => {
  try {
    const { title, genre, releaseYear, rating, director } = req.body;
    let updateData = { title, genre, releaseYear, rating };

    const film = await Film.findById(req.params.id);
    if (!film) {
      return res.status(404).json({ success: false, message: "Film not found" });
    }

    if (director) {
      const existingDirector = await Director.findById(director);
      if (!existingDirector) {
        return res.status(404).json({
          success: false,
          message: "Director not found with the provided id",
        });
      }

      if (film.director.toString() !== director.toString()) {
        await Director.findByIdAndUpdate(film.director, {
          $pull: { films: film._id },
        });
        await Director.findByIdAndUpdate(director, {
          $push: { films: film._id },
        });
      }

      updateData.director = director;
    }

    if (director === undefined || director === null || director === "") {
      delete updateData.director;
    }

    const updatedFilm = await Film.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    }).populate("director");

    res.status(200).json({ success: true, data: updatedFilm });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

filmRouter.delete("/:id", async (req, res) => {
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

module.exports = filmRouter;
