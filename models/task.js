const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema({
  name: String,
  email: {
    type: String,
    required: true,
    unique: true,
    match: /.+\@.+\..+/
  },
  salary: {
    type: Number,
    max: 100000   // test rule
  },
  department: String,
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Employee"
  }
}, { timestamps: true });

module.exports = mongoose.model("Employee", employeeSchema);