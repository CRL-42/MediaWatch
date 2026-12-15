const express = require("express");
const app = express();
require("dotenv").config();
const PORT = process.env.PORT || 8080;

let dbConnect = require("./dbConnect");

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Welcome to MediaWatch." });
});

let userRoutes = require('./routes/userRoutes');
app.use('/api/users', userRoutes);

let TMDBRoutes = require('./routes/TMDBRoutes');
app.use('/api/tmdb', TMDBRoutes);

// set port, listen for requests
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}.`);
});