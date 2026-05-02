const mongoose = require("mongoose");
const { Schema } = mongoose;

const directorSchema = new Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
     nationality: {
      type: String,
      trim: true,
    },
    birthYear: {
      type: Number,
    },
    films: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Film",
      },
    ],
  },
  { timestamps: true }
);

const Director = mongoose.model("Director", directorSchema);