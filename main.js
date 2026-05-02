require("dotnv").config();
const express = require('express')
const connectDB = require("./config/db")
const directorRoutes = require("./routes/directorRoutes");
const filmRoutes = require("./routes/filmRoutes");
const error = require("./middleware/errorHandler");

const app = express()

connectDB()

app.use(express.json())

app.use("/directors", directorRoutes);
app.use("/films", filmRoutes);

app.get("/", (req, res) => {
    res.send("running!")

})

app.use(error)

app.listen(3000, () => {
    console.log("Server is running on http://localhost:3000")
})