// import the express library
const express = require("express");

//creating the express application
// This is the main entry point for the server application
const app = express();

// defining the port number.It sets up the server to listen on a specified port and defines a simple route
const port = 3000;
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});

// Define a simple route
// This route responds with "Hello World!" when the root URL is accessed
app.get("/", (req, res) => {
  res.send("Hello World!");
});

// mongodb connection
const mongoose = require("mongoose");
require("dotenv").config(); // Load environment variables from .env file
const connectDB = require("./src/config/db"); // Import the connectDB function
connectDB(); // Call the connectDB function to establish a connection to MongoDB

// displaying station names
const station_names = [
  "whitefield",
  "Hopefarm",
  "central",
  "tiruvallur",
  "chennai",
  "bangalore",
  "coimbatore",
];

app.get("/name", (req, res) => {
  res.send(station_names);
});

// filtering station names
app.get("/filter", (req, res) => {
  try {
    const searchquery = req.query.search || "";

    const filterstation = station_names.filter(function (station) {
      return station
        .toLocaleLowerCase()
        .includes(searchquery.toLocaleLowerCase());
    });
    res.send(filterstation);
  } catch (error) {
    res.status(500).send("no stations found");
  }
});
