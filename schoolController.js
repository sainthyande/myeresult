import School from '../models/School.js';

// @desc    Get school information
// @route   GET /api/school
// @access  Private
export const getSchool = async (req, res) => {
  try {
    let school = await School.findOne();

    if (!school) {
      // Create default school if doesn't exist
      school = await School.create({
        name: 'Divine Progressive College',
        address: 'KM4 Along Gboko, Aliade Road, Luga, Gboko West',
        email: 'divineprogressivecolluga@gmail.com',
      });
    }

    res.status(200).json({
      success: true,
      school,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Update school information
// @route   PUT /api/school
// @access  Private (Admin only)
export const updateSchool = async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update school information',
      });
    }

    let school = await School.findOne();

    if (!school) {
      school = new School();
    }

    const { name, address, email, phone, principalName, formMasterName } = req.body;

    if (name) school.name = name;
    if (address) school.address = address;
    if (email) school.email = email;
    if (phone) school.phone = phone;
    if (principalName) school.principalName = principalName;
    if (formMasterName) school.formMasterName = formMasterName;

    school = await school.save();

    res.status(200).json({
      success: true,
      school,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Update school logo
// @route   PUT /api/school/logo
// @access  Private (Admin only)
export const updateSchoolLogo = async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update school logo',
      });
    }

    if (!req.body.logo) {
      return res.status(400).json({
        success: false,
        message: 'Please provide logo data',
      });
    }

    let school = await School.findOne();

    if (!school) {
      school = new School();
    }

    school.logo = req.body.logo;
    school = await school.save();

    res.status(200).json({
      success: true,
      school,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Update principal signature
// @route   PUT /api/school/principal-signature
// @access  Private (Admin only)
export const updatePrincipalSignature = async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update principal signature',
      });
    }

    if (!req.body.signature) {
      return res.status(400).json({
        success: false,
        message: 'Please provide signature data',
      });
    }

    let school = await School.findOne();

    if (!school) {
      school = new School();
    }

    school.principalSignature = req.body.signature;
    school = await school.save();

    res.status(200).json({
      success: true,
      school,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Update form master signature
// @route   PUT /api/school/formmaster-signature
// @access  Private (Admin only)
export const updateFormMasterSignature = async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update form master signature',
      });
    }

    if (!req.body.signature) {
      return res.status(400).json({
        success: false,
        message: 'Please provide signature data',
      });
    }

    let school = await School.findOne();

    if (!school) {
      school = new School();
    }

    school.formMasterSignature = req.body.signature;
    school = await school.save();

    res.status(200).json({
      success: true,
      school,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
