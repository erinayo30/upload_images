const User = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const router = require("express").Router();

router.post("/signup", async (req, res) => {
  const { firstName, lastName, middleName, email, posts, password } = req.body;
  try {
    //   check if user already registered
    const existingUser = await User.findOne({ email: req.body.email });
    if (existingUser) {
      return res.status(400).send({
        message: "User already exist",
        success: false,
      });
    }
    const hashPassword = await bcrypt.hash(req.body.password, 10);
    const newUser = new User({
      firstName,
      lastName,
      middleName,
      email,
      password: hashPassword,
    });
    //   Create new User
    await newUser.save();
    const token = jwt.sign(
      {
        userId: newUser._id,
      },
      process.env.SECRET_KEY,
      { expiresIn: "1d" }
    );
    res
      .status(201)
      .send({ message: "User created successfully", success: true, token });
  } catch (error) {
    res.status(500).send({
      message: error.message,
      success: false,
    });
  }
});

// Login
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    // check if user exist
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).send({
        message: "Invalid username ",
        success: false,
      });
    }
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(400).send({
        message: "Invalid password",
        success: false,
      });
    }
    const token = jwt.sign({ userId: user._id }, process.env.SECRET_KEY, {
      expiresIn: "1d",
    });
    res.status(200).send({
      message: "Login Sucessfully",
      success: true,
      token,
    });
  } catch (error) {
    res.status(500).send({
      message: error.message,
      success: false,
    });
  }
});

module.exports = router;
