// Check Admin Role
export const isAdmin = (req, res, next) => {
  if (!req.user || req.user.role !== "admin") {
    return res.status(403).json({
      success: false,
      message: "Access Denied. Admins only.",
    });
  }

  next();
};

// Alias (for compatibility)
export const adminOnly = isAdmin;