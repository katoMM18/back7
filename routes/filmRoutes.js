const mongoose = require("mongoose");
const { Schema } = mongoose;

const filmSchema = new Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    releaseYear: {
        type: Number,
    },
    genre: {
        type: String,
        trim: true,
    },
    director: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Director",
    },
    },
    { timestamps: true }
);

const Film = mongoose.model("Film", filmSchema);