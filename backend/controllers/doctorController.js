
const Doctor = require("../models/Doctor");

// Validate MongoDB ObjectId
const isValidId = (id) => {
  return /^[0-9a-fA-F]{24}$/.test(id);
};

// Get all doctors
const getDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find()
      .populate("department")
      .sort({ createdAt: -1 });

    res.status(200).json(doctors);
  } catch (error) {
    console.error("Get doctors error:", error.message);
    res.status(500).json({ message: "Failed to fetch doctors" });
  }
};

// Get doctor by ID
const getDoctorById = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: "Invalid doctor ID" });
    }

    const doctor = await Doctor.findById(req.params.id)
      .populate("department");

    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    res.status(200).json(doctor);
  } catch (error) {
    console.error("Get doctor error:", error.message);
    res.status(500).json({ message: "Failed to fetch doctor" });
  }
};

// Add doctor
const createDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.create(req.body);

    res.status(201).json({
      message: "Doctor added successfully",
      doctor
    });
  } catch (error) {
    console.error("Create doctor error:", error.message);

    if (error.code === 11000) {
      return res.status(409).json({
        message: "Doctor email already exists"
      });
    }

    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({ message: error.message });
    }

    res.status(500).json({ message: "Failed to add doctor" });
  }
};

// Update doctor
const updateDoctor = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: "Invalid doctor ID" });
    }

    const doctor = await Doctor.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate("department");

    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    res.status(200).json({
      message: "Doctor updated successfully",
      doctor
    });
  } catch (error) {
    console.error("Update doctor error:", error.message);

    if (error.code === 11000) {
      return res.status(409).json({
        message: "Doctor email already exists"
      });
    }

    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({ message: error.message });
    }

    res.status(500).json({ message: "Failed to update doctor" });
  }
};

// Delete doctor
const deleteDoctor = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: "Invalid doctor ID" });
    }

    const doctor = await Doctor.findByIdAndDelete(req.params.id);

    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    res.status(200).json({
      message: "Doctor deleted successfully"
    });
  } catch (error) {
    console.error("Delete doctor error:", error.message);
    res.status(500).json({ message: "Failed to delete doctor" });
  }
};

module.exports = {
  getDoctors,
  getDoctorById,
  createDoctor,
  updateDoctor,
  deleteDoctor
};
