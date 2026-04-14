const express = require("express");
const router = express.Router();

const {
  createIntern,
  getInterns,
  getInternById,
  updateIntern,
  deleteIntern
} = require("../controllers/internController");

// CREATE
router.post("/interns", createIntern);

// READ ALL
router.get("/interns", getInterns);

// READ ONE
router.get("/interns/:id", getInternById);

// UPDATE
router.put("/interns/:id", updateIntern);

// DELETE
router.delete("/interns/:id", deleteIntern);

module.exports = router;