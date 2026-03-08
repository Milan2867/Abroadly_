const University = require("../models/University");


// Add University
exports.addUniversity = async (req, res) => {
  try {

    const university = new University(req.body);

    await university.save();

    res.status(201).json({
      success: true,
      message: "University added successfully",
      data: university
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};


// Get All Universities
exports.getUniversities = async (req, res) => {

  try {

    const universities = await University.find();

    res.json({
      success: true,
      count: universities.length,
      data: universities
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};


// Get Single University
exports.getUniversityById = async (req, res) => {

  try {

    const university = await University.findById(req.params.id);

    if (!university) {
      return res.status(404).json({
        success: false,
        message: "University not found"
      });
    }

    res.json({
      success: true,
      data: university
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};


// Update University
exports.updateUniversity = async (req, res) => {

  try {

    const university = await University.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json({
      success: true,
      message: "University updated",
      data: university
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};


// Delete University
exports.deleteUniversity = async (req, res) => {

  try {

    await University.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "University deleted successfully"
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};