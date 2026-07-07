import Invoice from "../models/Invoice.js";
import Subscription from "../models/Subscription.js";

// ===================================
// Create Invoice
// ===================================
export const createInvoice = async (req, res) => {
  try {
    const { subscriptionId } = req.body;

    const subscription = await Subscription.findById(subscriptionId);

    if (!subscription) {
      return res.status(404).json({
        success: false,
        message: "Subscription Plan Not Found",
      });
    }

    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 30);

    const invoice = await Invoice.create({
      user: req.user.id,
      subscription: subscriptionId,
      amount: subscription.price,
      dueDate,
    });

    res.status(201).json({
      success: true,
      message: "Invoice Generated Successfully",
      invoice,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ===================================
// Get My Invoices
// ===================================
export const getMyInvoices = async (req, res) => {
  try {

    const invoices = await Invoice.find({
      user: req.user.id,
    })
      .populate("subscription")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: invoices.length,
      invoices,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ===================================
// Mark Invoice Paid
// ===================================
export const payInvoice = async (req, res) => {
  try {

    const invoice = await Invoice.findById(req.params.id);

    if (!invoice) {
      return res.status(404).json({
        success: false,
        message: "Invoice Not Found",
      });
    }

    invoice.status = "Paid";

    await invoice.save();

    res.status(200).json({
      success: true,
      message: "Invoice Paid Successfully",
      invoice,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ===================================
// Delete Invoice (Admin)
// ===================================
export const deleteInvoice = async (req, res) => {
  try {

    const invoice = await Invoice.findById(req.params.id);

    if (!invoice) {
      return res.status(404).json({
        success: false,
        message: "Invoice Not Found",
      });
    }

    await invoice.deleteOne();

    res.status(200).json({
      success: true,
      message: "Invoice Deleted Successfully",
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};