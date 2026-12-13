
const mongoose = require("mongoose");

const billSchema = new mongoose.Schema(
  {
    patient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Patient",
      required: true
    },
    appointment: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Appointment"
    },
    admission: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Admission"
    },
    totalAmount: {
      type: Number,
      required: true,
      min: 0
    },
    paymentStatus: {
      type: String,
      enum: ["pending", "paid", "partially_paid"],
      default: "pending"
    },
    paymentMethod: {
      type: String,
      enum: ["cash", "card", "upi", "insurance"],
      default: "cash"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Bill", billSchema);
