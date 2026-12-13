
const express = require("express");
const router = express.Router();

const {
  getDoctors,
  getDoctorById,
  createDoctor,
  updateDoctor,
  deleteDoctor
} = require("../controllers/doctorController");

const { protect } = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

// Get all doctors
router.get("/", protect, getDoctors);

// Get doctor by ID
router.get("/:id", protect, getDoctorById);

// Add doctor
router.post(
  "/",
  protect,
  authorizeRoles("admin"),
  createDoctor
);

// Update doctor
router.put(
  "/:id",
  protect,
  authorizeRoles("admin"),
  updateDoctor
);

// Delete doctor
router.delete(
  "/:id",
  protect,
  authorizeRoles("admin"),
  deleteDoctor
);

module.exports = router;
