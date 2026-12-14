const express = require("express");
const app = express();
const PORT = process.env.PORT || 8081;
require("dotenv").config();

let dbConnect = require("./dbConnect");

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Welcome to MediaWatch." });
});

let userRoutes = require('./routes/userRoutes');
app.use('/api/users', userRoutes);

// set port, listen for requests
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}.`);
});