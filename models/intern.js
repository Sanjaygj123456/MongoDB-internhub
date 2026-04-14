const mongoose = require("mongoose");

const internSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    minlength: 3
  },
  age: {
    type: Number,
    min: 18
  },
  email: {
    type: String,
    required: true,
    match: /.+\@.+\..+/
  },
  department: String,

  isActive: {
    type: Boolean,
    default: true
  },

  skills: [String],

  departmentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Department"
  }
});

module.exports = mongoose.model("Intern", internSchema);