
const Admission = require("../models/Admission");

const isValidId = (id) => /^[0-9a-fA-F]{24}$/.test(id);

// Get all admissions
const getAdmissions = async (req, res) => {
  try {
    const admissions = await Admission.find()
      .populate("patient")
      .populate("doctor")
      .sort({ createdAt: -1 });

    res.status(200).json(admissions);
  } catch (error) {
    console.error("Get admissions error:", error.message);
    res.status(500).json({ message: "Failed to fetch admissions" });
  }
};

// Get admission by ID
const getAdmissionById = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: "Invalid admission ID" });
    }

    const admission = await Admission.findById(req.params.id)
      .populate("patient")
      .populate("doctor");

    if (!admission) {
      return res.status(404).json({ message: "Admission not found" });
    }

    res.status(200).json(admission);
  } catch (error) {
    console.error("Get admission error:", error.message);
    res.status(500).json({ message: "Failed to fetch admission" });
  }
};

// Admit a patient
const createAdmission = async (req, res) => {
  try {
    const { patient, doctor, admissionDate, bedNumber } = req.body;

    if (!patient || !doctor || !admissionDate || !bedNumber?.trim()) {
      return res.status(400).json({
        message: "Please provide all required admission details"
      });
    }

    if (!isValidId(patient) || !isValidId(doctor)) {
      return res.status(400).json({
        message: "Invalid patient or doctor ID"
      });
    }

    const parsedDate = new Date(admissionDate);

    if (Number.isNaN(parsedDate.getTime())) {
      return res.status(400).json({
        message: "Invalid admission date"
      });
    }

    // Check whether bed is already occupied
    const existingAdmission = await Admission.findOne({
      bedNumber: bedNumber.trim(),
      status: "admitted"
    });

    if (existingAdmission) {
      return res.status(409).json({
        message: "This bed is already occupied"
      });
    }

    const admission = await Admission.create({
      patient,
      doctor,
      admissionDate: parsedDate,
      bedNumber: bedNumber.trim(),
      status: "admitted"
    });

    res.status(201).json({
      message: "Patient admitted successfully",
      admission
    });
  } catch (error) {
    console.error("Create admission error:", error.message);

    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({ message: error.message });
    }

    res.status(500).json({ message: "Failed to admit patient" });
  }
};

// Update admission
const updateAdmission = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: "Invalid admission ID" });
    }

    const allowedFields = ["bedNumber", "doctor", "admissionDate"];
    const updates = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        message: "No valid fields provided for update"
      });
    }

    const currentAdmission = await Admission.findById(req.params.id);

    if (!currentAdmission) {
      return res.status(404).json({ message: "Admission not found" });
    }

    if (updates.doctor && !isValidId(updates.doctor)) {
      return res.status(400).json({ message: "Invalid doctor ID" });
    }

    if (updates.admissionDate !== undefined) {
      updates.admissionDate = new Date(updates.admissionDate);

      if (Number.isNaN(updates.admissionDate.getTime())) {
        return res.status(400).json({ message: "Invalid admission date" });
      }
    }

    if (updates.bedNumber !== undefined) {
      if (!updates.bedNumber.trim()) {
        return res.status(400).json({ message: "Bed number is required" });
      }

      updates.bedNumber = updates.bedNumber.trim();

      if (currentAdmission.status === "admitted") {
        const occupiedBed = await Admission.findOne({
          bedNumber: updates.bedNumber,
          status: "admitted",
          _id: { $ne: req.params.id }
        });

        if (occupiedBed) {
          return res.status(409).json({
            message: "This bed is already occupied"
          });
        }
      }
    }

    if (updates.admissionDate &&
        currentAdmission.dischargeDate &&
        currentAdmission.dischargeDate < updates.admissionDate) {
      return res.status(400).json({
        message: "Admission date cannot be after discharge date"
      });
    }

    const admission = await Admission.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    ).populate("patient").populate("doctor");

    res.status(200).json({
      message: "Admission updated successfully",
      admission
    });
  } catch (error) {
    console.error("Update admission error:", error.message);

    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({ message: error.message });
    }

    res.status(500).json({ message: "Failed to update admission" });
  }
};

// Discharge patient
const dischargePatient = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: "Invalid admission ID" });
    }

    const admission = await Admission.findById(req.params.id);

    if (!admission) {
      return res.status(404).json({ message: "Admission not found" });
    }

    if (admission.status === "discharged") {
      return res.status(400).json({
        message: "Patient is already discharged"
      });
    }

    const dischargeDate = new Date();

    if (dischargeDate < admission.admissionDate) {
      return res.status(400).json({
        message: "Discharge date cannot be before admission date"
      });
    }

    admission.status = "discharged";
    admission.dischargeDate = dischargeDate;

    await admission.save();

    await admission.populate("patient doctor");

    res.status(200).json({
      message: "Patient discharged successfully",
      admission
    });
  } catch (error) {
    console.error("Discharge patient error:", error.message);
    res.status(500).json({ message: "Failed to discharge patient" });
  }
};

// Preserve admission history; do not permanently delete
const deleteAdmission = async (req, res) => {
  return res.status(405).json({
    message: "Admission records cannot be permanently deleted. Discharge the patient instead."
  });
};

module.exports = {
  getAdmissions,
  getAdmissionById,
  createAdmission,
  updateAdmission,
  dischargePatient,
  deleteAdmission
};
