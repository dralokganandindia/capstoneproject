
const express = require("express");
const router = express.Router();

const {
  getAdmissions,
  getAdmissionById,
  createAdmission,
  updateAdmission,
  dischargePatient,
  deleteAdmission
} = require("../controllers/admissionController");

const { protect } = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

// Get all admissions
router.get("/", protect, getAdmissions);

// Get admission by ID
router.get("/:id", protect, getAdmissionById);

// Admit a patient
router.post("/", protect, authorizeRoles("admin", "receptionist"), createAdmission);

// Update admission
router.put("/:id", protect, authorizeRoles("admin", "receptionist"), updateAdmission);

// Discharge patient
router.put("/:id/discharge", protect, authorizeRoles("admin", "receptionist"), dischargePatient);

// Delete admission (admin only)
router.delete("/:id", protect, authorizeRoles("admin"), deleteAdmission);

module.exports = router;

