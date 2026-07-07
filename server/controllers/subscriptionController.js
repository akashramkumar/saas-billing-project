import Subscription from "../models/Subscription.js";

// ==========================================
// Create Subscription
// ==========================================
export const createSubscription = async (req, res) => {
  try {
    const { name, price, duration, features } = req.body;

    const subscription = await Subscription.create({
      name,
      price,
      duration,
      features,
      createdBy: req.user.id,
    });

    res.status(201).json({
      success: true,
      message: "Subscription Created Successfully",
      subscription,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================================
// Get All Subscriptions
// ==========================================
export const getSubscriptions = async (req, res) => {
  try {
    const subscriptions = await Subscription.find().populate(
      "createdBy",
      "name email role"
    );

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

// ==========================================
// Update Subscription
// ==========================================
export const updateSubscription = async (req, res) => {
  try {
    const { name, price, duration, features } = req.body;

    const subscription = await Subscription.findById(req.params.id);

    if (!subscription) {
      return res.status(404).json({
        success: false,
        message: "Subscription Plan Not Found",
      });
    }

    subscription.name = name || subscription.name;
    subscription.price = price || subscription.price;
    subscription.duration = duration || subscription.duration;
    subscription.features = features || subscription.features;

    await subscription.save();

    res.status(200).json({
      success: true,
      message: "Subscription Updated Successfully",
      subscription,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================================
// Delete Subscription
// ==========================================
export const deleteSubscription = async (req, res) => {
  try {
    const subscription = await Subscription.findById(req.params.id);

    if (!subscription) {
      return res.status(404).json({
        success: false,
        message: "Subscription Plan Not Found",
      });
    }

    await subscription.deleteOne();

    res.status(200).json({
      success: true,
      message: "Subscription Deleted Successfully",
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};