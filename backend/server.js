require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const counterRoutes = require("./routes/counterRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/counter", counterRoutes);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected");

    app.listen(process.env.PORT, () => {
      console.log(`Server Running On ${process.env.PORT}`);
    });
  })
  .catch((err) => console.log(err));
