
const Appointment = require("../models/Appointment");

const isValidId = (id) => /^[0-9a-fA-F]{24}$/.test(id);

// Get all appointments
const getAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate("patient")
      .populate("doctor")
      .populate("department")
      .sort({ createdAt: -1 });

    res.status(200).json(appointments);
  } catch (error) {
    console.error("Get appointments error:", error.message);
    res.status(500).json({ message: "Failed to fetch appointments" });
  }
};

// Get appointment by ID
const getAppointmentById = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: "Invalid appointment ID" });
    }

    const appointment = await Appointment.findById(req.params.id)
      .populate("patient")
      .populate("doctor")
      .populate("department");

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    res.status(200).json(appointment);
  } catch (error) {
    console.error("Get appointment error:", error.message);
    res.status(500).json({ message: "Failed to fetch appointment" });
  }
};

// Book appointment
const createAppointment = async (req, res) => {
  try {
    const { patient, doctor, department, appointmentDate } = req.body;

    if (!patient || !doctor || !department || !appointmentDate) {
      return res.status(400).json({
        message: "Please provide patient, doctor, department and appointment date"
      });
    }

    if (
      !isValidId(patient) ||
      !isValidId(doctor) ||
      !isValidId(department)
    ) {
      return res.status(400).json({
        message: "Invalid patient, doctor or department ID"
      });
    }

    const parsedDate = new Date(appointmentDate);

    if (Number.isNaN(parsedDate.getTime())) {
      return res.status(400).json({
        message: "Invalid appointment date"
      });
    }

    if (parsedDate <= new Date()) {
      return res.status(400).json({
        message: "Appointment date must be in the future"
      });
    }

    const appointment = await Appointment.create({
      patient,
      doctor,
      department,
      appointmentDate: parsedDate
    });

    res.status(201).json({
      message: "Appointment booked successfully",
      appointment
    });
  } catch (error) {
    console.error("Create appointment error:", error.message);

    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({ message: error.message });
    }

    res.status(500).json({ message: "Failed to book appointment" });
  }
};

// Update appointment
const updateAppointment = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: "Invalid appointment ID" });
    }

    // Only allow these fields to be updated
    const allowedFields = [
      "appointmentDate",
      "status"
    ];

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

    if (updates.appointmentDate !== undefined) {
      const parsedDate = new Date(updates.appointmentDate);

      if (Number.isNaN(parsedDate.getTime())) {
        return res.status(400).json({
          message: "Invalid appointment date"
        });
      }

      if (parsedDate <= new Date()) {
        return res.status(400).json({
          message: "Appointment date must be in the future"
        });
      }

      updates.appointmentDate = parsedDate;
    }

    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    )
      .populate("patient")
      .populate("doctor")
      .populate("department");

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    res.status(200).json({
      message: "Appointment updated successfully",
      appointment
    });
  } catch (error) {
    console.error("Update appointment error:", error.message);

    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({ message: error.message });
    }

    res.status(500).json({ message: "Failed to update appointment" });
  }
};

// Cancel appointment (preserve history)
const deleteAppointment = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: "Invalid appointment ID" });
    }

    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status: "cancelled" },
      { new: true, runValidators: true }
    );

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    res.status(200).json({
      message: "Appointment cancelled successfully",
      appointment
    });
  } catch (error) {
    console.error("Cancel appointment error:", error.message);
    res.status(500).json({ message: "Failed to cancel appointment" });
  }
};

module.exports = {
  getAppointments,
  getAppointmentById,
  createAppointment,
  updateAppointment,
  deleteAppointment
};
