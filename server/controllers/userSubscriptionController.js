import UserSubscription from "../models/UserSubscription.js";
import Subscription from "../models/Subscription.js";
import Invoice from "../models/Invoice.js";

// =======================================
// Subscribe Plan
// =======================================
export const subscribePlan = async (req, res) => {
  try {
    const { subscriptionId } = req.body;

    const subscription = await Subscription.findById(subscriptionId);

    if (!subscription) {
      return res.status(404).json({
        success: false,
        message: "Subscription Plan Not Found",
      });
    }

    // Check active subscription
    const existing = await UserSubscription.findOne({
      user: req.user.id,
      subscription: subscriptionId,
      status: "Active",
    });

    if (existing) {
      return res.status(400).json({
        success: false,
        message: "You already subscribed to this plan",
      });
    }

    const startDate = new Date();

    const endDate = new Date();
    endDate.setDate(endDate.getDate() + subscription.duration);

    const userSubscription = await UserSubscription.create({
      user: req.user.id,
      subscription: subscription._id,
      startDate,
      endDate,
    });

    await Invoice.create({
      user: req.user.id,
      subscription: subscription._id,
      amount: subscription.price,
      status: "Pending",
    });

    res.status(201).json({
      success: true,
      message: "Subscription Activated Successfully",
      userSubscription,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =======================================
// Get My Subscriptions
// =======================================
export const getMySubscription = async (req, res) => {
  try {

    const subscriptions = await UserSubscription.find({
      user: req.user.id,
    })
      .populate("subscription")
      .sort({ createdAt: -1 });

    // Auto Expire
    const today = new Date();

    for (let sub of subscriptions) {
      if (
        sub.status === "Active" &&
        sub.endDate < today
      ) {
        sub.status = "Expired";
        await sub.save();
      }
    }

    res.status(200).json({
      success: true,
      count: subscriptions.length,
      subscriptions,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =======================================
// Cancel Subscription
// =======================================
export const cancelSubscription = async (req, res) => {
  try {

    const subscription = await UserSubscription.findById(
      req.params.id
    );

    if (!subscription) {
      return res.status(404).json({
        success: false,
        message: "Subscription Not Found",
      });
    }

    if (
      subscription.user.toString() !== req.user.id &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({
        success: false,
        message: "Access Denied",
      });
    }

    subscription.status = "Cancelled";
    subscription.endDate = new Date();

    await subscription.save();

    res.status(200).json({
      success: true,
      message: "Subscription Cancelled Successfully",
      subscription,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};