
const express = require("express");
const router = express.Router();

const {
  getDepartments,
  createDepartment,
  updateDepartment,
  deleteDepartment
} = require("../controllers/departmentController");

const { protect } = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

// Get all departments
router.get("/", protect, getDepartments);

// Add department
router.post(
  "/",
  protect,
  authorizeRoles("admin"),
  createDepartment
);

// Update department
router.put(
  "/:id",
  protect,
  authorizeRoles("admin"),
  updateDepartment
);

// Delete department
router.delete(
  "/:id",
  protect,
  authorizeRoles("admin"),
  deleteDepartment
);

module.exports = router;
