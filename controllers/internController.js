const Intern = require("../models/intern");

// CREATE
exports.createIntern = async (req, res) => {
  const data = await Intern.create(req.body);
  res.status(201).json(data);
};

// GET ALL
exports.getInterns = async (req, res) => {
  const data = await Intern.find();
  res.json(data);
};

// GET ONE
exports.getInterns = async (req, res) => {
  const data = await Intern.find().populate("departmentId");
  res.json(data);
};
// UPDATE
exports.updateIntern = async (req, res) => {
  const data = await Intern.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(data);
};

// DELETE
exports.deleteIntern = async (req, res) => {
  await Intern.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};