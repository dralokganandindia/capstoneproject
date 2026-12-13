
const Patient = require("../models/Patient");

// Validate MongoDB ObjectId
const isValidId = (id) => {
  return /^[0-9a-fA-F]{24}$/.test(id);
};

// Get all patients
const getPatients = async (req, res) => {
  try {
    const patients = await Patient.find().sort({ createdAt: -1 });

    res.status(200).json(patients);
  } catch (error) {
    console.error("Get patients error:", error.message);
    res.status(500).json({ message: "Failed to fetch patients" });
  }
};

// Get patient by ID
const getPatientById = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid patient ID"
      });
    }

    const patient = await Patient.findById(req.params.id);

    if (!patient) {
      return res.status(404).json({
        message: "Patient not found"
      });
    }

    res.status(200).json(patient);
  } catch (error) {
    console.error("Get patient error:", error.message);
    res.status(500).json({ message: "Failed to fetch patient" });
  }
};

// Create patient
const createPatient = async (req, res) => {
  try {
    const patient = await Patient.create(req.body);

    res.status(201).json({
      message: "Patient registered successfully",
      patient
    });
  } catch (error) {
    console.error("Create patient error:", error.message);

    if (error.code === 11000) {
      return res.status(409).json({
        message: "Patient ID already exists"
      });
    }

    if (error.name === "ValidationError") {
      return res.status(400).json({
        message: error.message
      });
    }

    res.status(500).json({ message: "Failed to register patient" });
  }
};

// Update patient
const updatePatient = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid patient ID"
      });
    }

    const patient = await Patient.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!patient) {
      return res.status(404).json({
        message: "Patient not found"
      });
    }

    res.status(200).json({
      message: "Patient updated successfully",
      patient
    });
  } catch (error) {
    console.error("Update patient error:", error.message);

    if (error.code === 11000) {
      return res.status(409).json({
        message: "Patient ID already exists"
      });
    }

    if (error.name === "ValidationError") {
      return res.status(400).json({
        message: error.message
      });
    }

    res.status(500).json({ message: "Failed to update patient" });
  }
};

// Delete patient
const deletePatient = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid patient ID"
      });
    }

    const patient = await Patient.findByIdAndDelete(req.params.id);

    if (!patient) {
      return res.status(404).json({
        message: "Patient not found"
      });
    }

    res.status(200).json({
      message: "Patient deleted successfully"
    });
  } catch (error) {
    console.error("Delete patient error:", error.message);
    res.status(500).json({ message: "Failed to delete patient" });
  }
};

module.exports = {
  getPatients,
  getPatientById,
  createPatient,
  updatePatient,
  deletePatient
};
