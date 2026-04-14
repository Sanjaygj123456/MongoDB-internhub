const Task = require("../models/Task");

exports.createTask = async (req, res) => {
  const data = await Task.create(req.body);
  res.status(201).json(data);
};

exports.getTasks = async (req, res) => {
  const data = await Task.find().populate("assignedTo", "name");
  res.json(data);
};