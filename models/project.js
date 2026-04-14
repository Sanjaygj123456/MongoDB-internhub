const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({
  title: String,
  budget: Number,
  team: String,
  status: String,
  members: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Employee"
    },
    {
      type: String,
      enum: ["Active", "Pending", "Completed"]
    }
  ]
});


module.exports = mongoose.model("Project", projectSchema);