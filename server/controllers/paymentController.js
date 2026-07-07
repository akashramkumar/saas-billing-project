import Payment from "../models/Payment.js";
import Invoice from "../models/Invoice.js";

// ======================================
// Make Payment
// POST /api/payments
// ======================================
export const makePayment = async (req, res) => {
  try {
    const { invoiceId, paymentMethod } = req.body;

    const invoice = await Invoice.findById(invoiceId);

    if (!invoice) {
      return res.status(404).json({
        success: false,
        message: "Invoice Not Found",
      });
    }

    // Already Paid
    if (invoice.status === "Paid") {
      return res.status(400).json({
        success: false,
        message: "Invoice Already Paid",
      });
    }

    // Transaction ID
    const transactionId =
      "TXN" + Date.now() + Math.floor(Math.random() * 100000);

    // Save Payment
    const payment = await Payment.create({
      user: req.user.id,
      invoice: invoice._id,
      amount: invoice.amount,
      paymentMethod,
      transactionId,
      status: "Success",
    });

    // Update Invoice
    invoice.status = "Paid";

    await invoice.save();

    res.status(201).json({
      success: true,
      message: "Payment Successful",
      payment,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================================
// Get Logged-in User Payments
// GET /api/payments
// ======================================
export const getMyPayments = async (req, res) => {
  try {

    const payments = await Payment.find({
      user: req.user.id,
    })
      .populate({
        path: "invoice",
        populate: {
          path: "subscription",
          select: "name price",
        },
      })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: payments.length,
      payments,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================================
// Get Payment By ID
// GET /api/payments/:id
// ======================================
export const getPaymentById = async (req, res) => {
  try {

    const payment = await Payment.findById(req.params.id)
      .populate({
        path: "invoice",
        populate: {
          path: "subscription",
          select: "name price",
        },
      })
      .populate("user", "name email role");

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: "Payment Not Found",
      });
    }

    // User can only view own payment
    if (
      payment.user._id.toString() !== req.user.id &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({
        success: false,
        message: "Access Denied",
      });
    }

    res.status(200).json({
      success: true,
      payment,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================================
// Admin - Get All Payments
// GET /api/payments/all/payments
// ======================================
export const getAllPayments = async (req, res) => {
  try {

    const payments = await Payment.find()
      .populate("user", "name email")
      .populate({
        path: "invoice",
        populate: {
          path: "subscription",
          select: "name",
        },
      })
      .sort({ createdAt: -1 });

    const totalRevenue = payments.reduce(
      (sum, payment) => sum + payment.amount,
      0
    );

    res.status(200).json({
      success: true,
      count: payments.length,
      totalRevenue,
      payments,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};