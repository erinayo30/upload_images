const express = require("express");
const mongoose = require("mongoose");
const userController = require("./controllers/userController");
const postController = require("./controllers/postController");
const kycControlller = require("./controllers/kycController");
const PORT = process.env.PORT || 3000;

require("dotenv").config();
const app = express();
app.use(express.json());
app.use("/api/v1/users", userController);
app.use("/api/v1/post", postController);
app.use("./api/v1/kyc", kycControlller);

mongoose
  .connect(process.env.MONGO_URL)
  .then(() => {
    app.listen(PORT, () => {
      console.log(`App Running on ${PORT}`);
    });
  })
  .catch((err) => {
    console.log("DB connection failed!", err.message);
  });
