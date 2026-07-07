import Payment from "../models/Payment.js";
import Invoice from "../models/Invoice.js";
import User from "../models/User.js";
import UserSubscription from "../models/UserSubscription.js";

// ======================================
// Admin Reports
// GET /api/reports
// ======================================
export const getReports = async (req, res) => {
  try {
    // Users
    const totalUsers = await User.countDocuments();

    // Active Subscriptions
    const activeSubscriptions = await UserSubscription.countDocuments({
      status: "Active",
    });

    // Invoices
    const totalInvoices = await Invoice.countDocuments();

    const paidInvoices = await Invoice.countDocuments({
      status: "Paid",
    });

    const pendingInvoices = await Invoice.countDocuments({
      status: "Pending",
    });

    // Payments
    const totalPayments = await Payment.countDocuments({
      status: "Success",
    });

    // Revenue
    const revenue = await Payment.aggregate([
      {
        $match: {
          status: "Success",
        },
      },
      {
        $group: {
          _id: null,
          totalRevenue: {
            $sum: "$amount",
          },
        },
      },
    ]);

    const totalRevenue =
      revenue.length > 0 ? revenue[0].totalRevenue : 0;

    res.status(200).json({
      success: true,

      report: {
        totalUsers,
        activeSubscriptions,
        totalInvoices,
        paidInvoices,
        pendingInvoices,
        totalPayments,
        totalRevenue,
      },
    });
  } catch (error) {
    console.error("Report Error :", error);

    res.status(500).json({
      success: false,
      message: "Unable to Generate Report",
      error: error.message,
    });
  }
};