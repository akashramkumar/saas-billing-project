import User from "../models/User.js";
import Subscription from "../models/Subscription.js";
import UserSubscription from "../models/UserSubscription.js";
import Invoice from "../models/Invoice.js";
import Payment from "../models/Payment.js";

// ======================================
// GET /api/dashboard
// ======================================
export const getDashboard = async (req, res) => {
  try {
    // ==============================
    // Admin Dashboard
    // ==============================
    if (req.user.role === "admin") {
      const [
        totalUsers,
        totalPlans,
        activeSubscriptions,
        expiredSubscriptions,
        cancelledSubscriptions,
        totalInvoices,
        paidInvoices,
        pendingInvoices,
        totalPayments,
      ] = await Promise.all([
        User.countDocuments({ role: "user" }),
        Subscription.countDocuments(),
        UserSubscription.countDocuments({ status: "Active" }),
        UserSubscription.countDocuments({ status: "Expired" }),
        UserSubscription.countDocuments({ status: "Cancelled" }),
        Invoice.countDocuments(),
        Invoice.countDocuments({ status: "Paid" }),
        Invoice.countDocuments({ status: "Pending" }),
        Payment.countDocuments({ status: "Success" }),
      ]);

      const revenueResult = await Payment.aggregate([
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
        revenueResult.length > 0
          ? revenueResult[0].totalRevenue
          : 0;

      const recentSubscriptions = await UserSubscription.find()
        .populate("user", "name email")
        .populate("subscription", "name price duration")
        .sort({ createdAt: -1 })
        .limit(5);

      return res.status(200).json({
        success: true,
        dashboard: {
          totalUsers,
          totalPlans,
          activeSubscriptions,
          expiredSubscriptions,
          cancelledSubscriptions,
          totalInvoices,
          paidInvoices,
          pendingInvoices,
          totalPayments,
          totalRevenue,
          recentSubscriptions,
        },
      });
    }

    // ==============================
    // User Dashboard
    // ==============================

    const activeSubscription = await UserSubscription.findOne({
      user: req.user.id,
      status: "Active",
    }).populate("subscription");

    const subscriptionHistory = await UserSubscription.find({
      user: req.user.id,
    })
      .populate("subscription")
      .sort({ createdAt: -1 });

    const availablePlans = await Subscription.find().sort({
      price: 1,
    });

    return res.status(200).json({
      success: true,
      dashboard: {
        activeSubscription,
        subscriptionHistory,
        availablePlans,
      },
    });
  } catch (error) {
    console.error("Dashboard Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};