const express = require("express");
const router = express.Router();

// middleware
const verifyToken = require("../middleware/authMiddleware");

const {
  isAdmin,
  isStudent,
  isAdminOrUniversity
} = require("../middleware/roleMiddleware");

// controller import
const universityController = require("../controllers/universityController");


// Add university (Admin only)
router.post(
  "/add",
  verifyToken,
  isAdmin,
  universityController.addUniversity
);


// Get all universities
router.get(
  "/list",
  universityController.getUniversities
);


// Get single university
router.get(
  "/:id",
  universityController.getUniversityById
);


// Update university
router.put(
  "/:id",
  verifyToken,
  isAdminOrUniversity,
  universityController.updateUniversity
);


// Delete university
router.delete(
  "/:id",
  verifyToken,
  isAdmin,
  universityController.deleteUniversity
);

module.exports = router;