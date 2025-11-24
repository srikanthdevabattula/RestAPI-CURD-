const express = require("express");
const dotEnv = require("dotenv");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const employeeRoutes = require("./routes/employeeRoutes");
const cors = require("cors");
const ejs=require('ejs')


const app = express();
app.use(cors());

const PORT = process.env.PORT || 3300;

app.set('view engine','ejs')

dotEnv.config();

// mcv

app.use(bodyParser.json());

app.get('/mango',(req,res)=>{
    res.json({fruite:'mango'})
})

app.get('/grapes',(req,res)=>{
    res.render('samplePage')
})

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
