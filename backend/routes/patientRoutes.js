
const express = require("express");
const router = express.Router();

const {
  getPatients,
  getPatientById,
  createPatient,
  updatePatient,
  deletePatient
} = require("../controllers/patientController");

const { protect } = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

// Get all patients
router.get("/", protect, getPatients);

// Get patient by ID
router.get("/:id", protect, getPatientById);

// Register patient
router.post(
  "/",
  protect,
  authorizeRoles("admin", "receptionist"),
  createPatient
);

// Update patient
router.put(
  "/:id",
  protect,
  authorizeRoles("admin", "receptionist"),
  updatePatient
);

// Delete patient
router.delete(
  "/:id",
  protect,
  authorizeRoles("admin"),
  deletePatient
);

module.exports = router;
