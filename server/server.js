const express = require("express");
const app = express();
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });
const PORT = process.env.PORT || 8080;

let dbConnect = require("./dbConnect");

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Welcome to MediaWatch." });
});

let userRoutes = require('./routes/userRoutes');
app.use('/api/users', userRoutes);

let itemRoutes = require('./routes/itemRoutes');
app.use('/api/items', itemRoutes);

let watchlistRoutes = require('./routes/watchlistRoutes');
app.use('/api/watchlists', watchlistRoutes);

let tmdbRoutes = require('./routes/tmdbRoutes');
app.use('/api/tmdb', tmdbRoutes);

// set port, listen for requests
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}.`);
});