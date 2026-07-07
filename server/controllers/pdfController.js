import PDFDocument from "pdfkit";
import Invoice from "../models/Invoice.js";

// ==========================================
// Download Invoice PDF
// GET /api/pdf/invoice/:id
// ==========================================
export const downloadInvoicePDF = async (req, res) => {
  try {

    const invoice = await Invoice.findById(req.params.id)
      .populate("user", "name email")
      .populate("subscription", "name price duration");

    if (!invoice) {
      return res.status(404).json({
        success: false,
        message: "Invoice Not Found",
      });
    }

    // User can download only their invoice
    if (
      invoice.user._id.toString() !== req.user.id &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({
        success: false,
        message: "Access Denied",
      });
    }

    const doc = new PDFDocument({
      margin: 50,
    });

    res.setHeader("Content-Type", "application/pdf");

    res.setHeader(
      "Content-Disposition",
      `attachment; filename=Invoice-${invoice._id}.pdf`
    );

    doc.pipe(res);

    // ======================================
    // Company Header
    // ======================================

    doc
      .fontSize(24)
      .fillColor("#2563eb")
      .text("SaaS Billing Portal", {
        align: "center",
      });

    doc
      .fontSize(12)
      .fillColor("black")
      .text("Professional Billing System", {
        align: "center",
      });

    doc.moveDown(2);

    // ======================================
    // Invoice Title
    // ======================================

    doc
      .fontSize(20)
      .fillColor("black")
      .text("INVOICE");

    doc.moveDown();

    // ======================================
    // Invoice Information
    // ======================================

    doc.fontSize(12);

    doc.text(`Invoice ID : ${invoice._id}`);

    doc.text(
      `Invoice Date : ${invoice.createdAt.toLocaleDateString()}`
    );

    doc.text(`Status : ${invoice.status}`);

    doc.moveDown();

    // ======================================
    // Customer Details
    // ======================================

    doc
      .fontSize(16)
      .fillColor("#2563eb")
      .text("Customer Details");

    doc.moveDown(0.5);

    doc
      .fontSize(12)
      .fillColor("black")
      .text(`Name : ${invoice.user.name}`);

    doc.text(`Email : ${invoice.user.email}`);

    doc.moveDown();

    // ======================================
    // Subscription Details
    // ======================================

    doc
      .fontSize(16)
      .fillColor("#2563eb")
      .text("Subscription Details");

    doc.moveDown(0.5);

    doc
      .fontSize(12)
      .fillColor("black")
      .text(`Plan : ${invoice.subscription.name}`);

    doc.text(`Duration : ${invoice.subscription.duration} Days`);

    doc.text(`Price : ₹${invoice.subscription.price}`);

    doc.moveDown();

    // ======================================
    // Payment Summary
    // ======================================

    doc
      .fontSize(16)
      .fillColor("#2563eb")
      .text("Payment Summary");

    doc.moveDown(0.5);

    doc
      .fontSize(14)
      .fillColor("black")
      .text(`Total Amount : ₹${invoice.amount}`);

    doc.text(`Payment Status : ${invoice.status}`);

    doc.moveDown(2);

    // ======================================
    // Footer
    // ======================================

    doc
      .fontSize(11)
      .fillColor("gray")
      .text(
        "Thank you for choosing SaaS Billing Portal.",
        {
          align: "center",
        }
      );

    doc.text(
      "This is a computer-generated invoice.",
      {
        align: "center",
      }
    );

    doc.end();

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Unable to Generate Invoice PDF",
    });

  }
};