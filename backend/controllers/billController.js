
const Bill = require("../models/Bill");

const isValidId = (id) => /^[0-9a-fA-F]{24}$/.test(id);

// Get all bills
const getBills = async (req, res) => {
  try {
    const bills = await Bill.find()
      .populate("patient")
      .populate("appointment")
      .populate("admission")
      .sort({ createdAt: -1 });

    res.status(200).json(bills);
  } catch (error) {
    console.error("Get bills error:", error.message);
    res.status(500).json({ message: "Failed to fetch bills" });
  }
};

// Get bill by ID
const getBillById = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: "Invalid bill ID" });
    }

    const bill = await Bill.findById(req.params.id)
      .populate("patient")
      .populate("appointment")
      .populate("admission");

    if (!bill) {
      return res.status(404).json({ message: "Bill not found" });
    }

    res.status(200).json(bill);
  } catch (error) {
    console.error("Get bill error:", error.message);
    res.status(500).json({ message: "Failed to fetch bill" });
  }
};

// Create bill
const createBill = async (req, res) => {
  try {
    const {
      patient,
      appointment,
      admission,
      totalAmount,
      paymentMethod
    } = req.body;

    if (!patient || totalAmount === undefined || !paymentMethod) {
      return res.status(400).json({
        message: "Please provide patient, totalAmount and paymentMethod"
      });
    }

    if (!isValidId(patient)) {
      return res.status(400).json({ message: "Invalid patient ID" });
    }

    if (appointment && !isValidId(appointment)) {
      return res.status(400).json({ message: "Invalid appointment ID" });
    }

    if (admission && !isValidId(admission)) {
      return res.status(400).json({ message: "Invalid admission ID" });
    }

    const amount = Number(totalAmount);

    if (!Number.isFinite(amount) || amount <= 0) {
      return res.status(400).json({
        message: "Total amount must be a valid number greater than zero"
      });
    }

    const bill = await Bill.create({
      patient,
      appointment,
      admission,
      totalAmount: amount,
      paymentMethod,
      paymentStatus: "pending"
    });

    res.status(201).json({
      message: "Bill created successfully",
      bill
    });
  } catch (error) {
    console.error("Create bill error:", error.message);

    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({ message: error.message });
    }

    res.status(500).json({ message: "Failed to create bill" });
  }
};

// Update bill details
const updateBill = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: "Invalid bill ID" });
    }

    // Only allow these fields to be updated
    const allowedFields = ["totalAmount", "paymentMethod"];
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

    if (updates.totalAmount !== undefined) {
      updates.totalAmount = Number(updates.totalAmount);

      if (!Number.isFinite(updates.totalAmount) || updates.totalAmount <= 0) {
        return res.status(400).json({
          message: "Total amount must be greater than zero"
        });
      }
    }

    const bill = await Bill.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    )
      .populate("patient")
      .populate("appointment")
      .populate("admission");

    if (!bill) {
      return res.status(404).json({ message: "Bill not found" });
    }

    res.status(200).json({
      message: "Bill updated successfully",
      bill
    });
  } catch (error) {
    console.error("Update bill error:", error.message);

    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({ message: error.message });
    }

    res.status(500).json({ message: "Failed to update bill" });
  }
};

// Update payment status
const updatePaymentStatus = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: "Invalid bill ID" });
    }

    const { paymentStatus } = req.body;

    const allowedStatuses = ["pending", "paid", "partially_paid"];

    if (!allowedStatuses.includes(paymentStatus)) {
      return res.status(400).json({
        message: "Invalid payment status"
      });
    }

    const bill = await Bill.findByIdAndUpdate(
      req.params.id,
      { paymentStatus },
      { new: true, runValidators: true }
    );

    if (!bill) {
      return res.status(404).json({ message: "Bill not found" });
    }

    res.status(200).json({
      message: "Payment status updated successfully",
      bill
    });
  } catch (error) {
    console.error("Update payment error:", error.message);
    res.status(500).json({ message: "Failed to update payment status" });
  }
};

// Preserve financial records
const deleteBill = async (req, res) => {
  return res.status(405).json({
    message: "Financial records cannot be permanently deleted"
  });
};

module.exports = {
  getBills,
  getBillById,
  createBill,
  updateBill,
  updatePaymentStatus,
  deleteBill
};
