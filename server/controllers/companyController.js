import Company from "../models/Company.js";

// Create Company
export const createCompany = async (req, res) => {
  try {
    const company = await Company.create({
      ...req.body,
      owner: req.user.id,
    });

    res.status(201).json({
      success: true,
      company,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Companies
export const getCompanies = async (req, res) => {
  try {
    const companies = await Company.find().populate("owner", "name email");

    res.json({
      success: true,
      count: companies.length,
      companies,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Company
export const deleteCompany = async (req, res) => {
  try {
    await Company.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Company Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};