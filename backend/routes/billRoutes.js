
const express = require("express");
const router = express.Router();

const {
  getBills,
  getBillById,
  createBill,
  updateBill,
  updatePaymentStatus,
  deleteBill
} = require("../controllers/billController");

const { protect } = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

// Get all bills
router.get("/", protect, getBills);

// Get bill by ID
router.get("/:id", protect, getBillById);

// Create bill
router.post("/", protect, authorizeRoles("admin", "receptionist"), createBill);

// Update bill
router.put("/:id", protect, authorizeRoles("admin", "receptionist"), updateBill);

// Update payment status
router.put("/:id/payment", protect, authorizeRoles("admin", "receptionist"), updatePaymentStatus);

// Delete bill (admin only)
router.delete("/:id", protect, authorizeRoles("admin"), deleteBill);

module.exports = router;
