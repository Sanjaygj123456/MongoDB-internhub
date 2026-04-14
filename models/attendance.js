const mongoose = require("mongoose");
const status = require("statuses");

const attendanceSchema = new mongoose.Schema({
  internId: mongoose.Schema.Types.ObjectId,
  date: Date,
  status: {
    type: String,
    enum: ["Present", "Absent", "Late", "On Leave"]
  },
  mobile: {
    type: String,
    match: /^(\+?\d{1,3}[-.\s]?)?(\(?\d{1,4}\)?[-.\s]?)?\d{1,4}[-.\s]?\d{1,9}$/
  },
  password: {
    type: String,
    minlength: 6
  },
  checkInTime: String
});
module.exports = mongoose.model("Attendance", attendanceSchema);