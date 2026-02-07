const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  pass: String,
  email: {
    type: String,
    unique: [true, "this is email is already exists"],
  },
});

const userModel = mongoose.model("users", userSchema);

module.exports = userModel;
