const express = require("express");
const dotEnv = require("dotenv");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const employeeRoutes = require("./routes/employeeRoutes");

const app = express();

const PORT = process.env.PORT || 3300;

dotEnv.config();

app.use(bodyParser.json());

mongoose
  .connect(process.env.MONGO_URL)
  .then(() => {
    console.log("Successfully DB connected");
  })
  .catch((err) => {
    console.log("error", err);
  });

app.use("/employees", employeeRoutes);

app.listen(PORT, () => {
  console.log(`Server Started at ${PORT}`);
});
