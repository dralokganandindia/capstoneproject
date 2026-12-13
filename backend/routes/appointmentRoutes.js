
const express = require("express");
const router = express.Router();

const {
  getAppointments,
  getAppointmentById,
  createAppointment,
  updateAppointment,
  deleteAppointment
} = require("../controllers/appointmentController");

const { protect } = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

// Get all appointments
router.get("/", protect, getAppointments);

// Get appointment by ID
router.get("/:id", protect, getAppointmentById);

// Book appointment
router.post(
  "/",
  protect,
  authorizeRoles("admin", "receptionist"),
  createAppointment
);

// Update appointment
router.put(
  "/:id",
  protect,
  authorizeRoles("admin", "receptionist"),
  updateAppointment
);

// Cancel appointment
router.delete(
  "/:id",
  protect,
  authorizeRoles("admin"),
  deleteAppointment
);

module.exports = router;
