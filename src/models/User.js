const mongoose = require("mongoose");

module.exports = mongoose.model("User", new mongoose.Schema({
  usuario: String,
  password: String,
  rol: String
}));