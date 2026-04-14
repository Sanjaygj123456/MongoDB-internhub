const asyncHandler = require("../utils/asyncHandler");

exports.getInterns = asyncHandler(async (req, res) => {
  const data = await Intern.find();
  res.json(data);
});
res.status(500).json({
  success: false,
  message: "Server Error"
});