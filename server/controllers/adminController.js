import User from "../models/User.js";
import UserSubscription from "../models/UserSubscription.js";
import Invoice from "../models/Invoice.js";
import Payment from "../models/Payment.js";

// ===============================
// Dashboard Statistics
// ===============================
export const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();

    const activeSubscriptions = await UserSubscription.countDocuments({
      status: "Active",
    });

    const totalInvoices = await Invoice.countDocuments();

    const paidInvoices = await Invoice.countDocuments({
      status: "Paid",
    });

    const pendingInvoices = await Invoice.countDocuments({
      status: "Pending",
    });

    const totalPayments = await Payment.countDocuments({
      status: "Success",
    });

    const revenue = await Payment.aggregate([
      {
        $match: {
          status: "Success",
        },
      },
      {
        $group: {
          _id: null,
          total: {
            $sum: "$amount",
          },
        },
      },
    ]);

    res.status(200).json({
      success: true,
      dashboard: {
        totalUsers,
        activeSubscriptions,
        totalInvoices,
        paidInvoices,
        pendingInvoices,
        totalPayments,
        totalRevenue: revenue.length ? revenue[0].total : 0,
      },
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ===============================
// Get All Users
// ===============================
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");

    res.json({
      success: true,
      count: users.length,
      users,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ===============================
// Delete User
// ===============================
export const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    await user.deleteOne();

    res.json({
      success: true,
      message: "User deleted successfully",
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};