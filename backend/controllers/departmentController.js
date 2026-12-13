
const Department = require("../models/Department");

// Validate MongoDB ObjectId
const isValidId = (id) => {
  return /^[0-9a-fA-F]{24}$/.test(id);
};

// Get all departments
const getDepartments = async (req, res) => {
  try {
    const departments = await Department.find().sort({ name: 1 });
    res.status(200).json(departments);
  } catch (error) {
    console.error("Get departments error:", error.message);
    res.status(500).json({ message: "Failed to fetch departments" });
  }
};

// Add department
const createDepartment = async (req, res) => {
  try {
    const department = await Department.create(req.body);

    res.status(201).json({
      message: "Department added successfully",
      department
    });
  } catch (error) {
    console.error("Create department error:", error.message);

    if (error.code === 11000) {
      return res.status(409).json({
        message: "Department already exists"
      });
    }

    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({ message: error.message });
    }

    res.status(500).json({ message: "Failed to add department" });
  }
};

// Update department
const updateDepartment = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: "Invalid department ID" });
    }

    const department = await Department.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!department) {
      return res.status(404).json({ message: "Department not found" });
    }

    res.status(200).json({
      message: "Department updated successfully",
      department
    });
  } catch (error) {
    console.error("Update department error:", error.message);

    if (error.code === 11000) {
      return res.status(409).json({
        message: "Department name already exists"
      });
    }

    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({ message: error.message });
    }

    res.status(500).json({ message: "Failed to update department" });
  }
};

// Delete department
const deleteDepartment = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: "Invalid department ID" });
    }

    const department = await Department.findByIdAndDelete(req.params.id);

    if (!department) {
      return res.status(404).json({ message: "Department not found" });
    }

    res.status(200).json({
      message: "Department deleted successfully"
    });
  } catch (error) {
    console.error("Delete department error:", error.message);
    res.status(500).json({ message: "Failed to delete department" });
  }
};

module.exports = {
  getDepartments,
  createDepartment,
  updateDepartment,
  deleteDepartment
};
