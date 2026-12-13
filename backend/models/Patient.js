
const mongoose = require("mongoose");

const patientSchema = new mongoose.Schema(
  {
    patientId: {
      type: String,
      required: true,
      unique: true
    },
    name: {
      type: String,
      required: true,
      trim: true
    },
    dateOfBirth: {
      type: Date,
      required: true
    },
    gender: {
      type: String,
      enum: ["Male", "Female", "Other"],
      required: true
    },
    phone: {
      type: String,
      required: true
    },
    address: {
      type: String
    },
    bloodGroup: {
      type: String
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Patient", patientSchema);
