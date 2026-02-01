const express = require("express");
require("dotenv").config();
const createTable = require("./config/createTable");
const studentRoutes = require("./routes/studentRoutes.js");
const errorHandler = require("./middleware/error.middleware");


const app =  express();

app.use(express.json());
app.use("/api", studentRoutes);
createTable();
app.all("", (req, res, next) => {
  next(new Error(`Route ${req.originalUrl} not found`));
});

// Central error handler
app.use(errorHandler);
//const PORT = process.env.PORT || 5000;

app.listen(3000, () => {
  console.log(`Server running on port `);
});
