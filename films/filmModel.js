const mongoose = require("mongoose");

const filmSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Film title is required"],
      trim: true,
    },
    genre: {
      type: String,
      trim: true,
    },
    releaseYear: {
      type: Number,
    },
    director: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Director",
      required: [true, "A film must have a director"],
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Film", filmSchema);
