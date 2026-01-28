import Student from '../models/Student.js';

// Grade scale configuration
const gradeScale = {
  A: { min: 80, max: 100, point: 5, remark: 'Excellent' },
  B: { min: 70, max: 79, point: 4, remark: 'Very Good' },
  C: { min: 60, max: 69, point: 3, remark: 'Good' },
  D: { min: 50, max: 59, point: 2, remark: 'Fair' },
  F: { min: 0, max: 49, point: 0, remark: 'Fail' },
};

// @desc    Get all students
// @route   GET /api/students
// @access  Private
export const getAllStudents = async (req, res) => {
  try {
    let query = {};

    // Filter by class if teacher
    if (req.user.role === 'teacher') {
      query.className = req.user.assignedClass;
    }

    const students = await Student.find(query).sort('-createdAt');

    res.status(200).json({
      success: true,
      count: students.length,
      students,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get single student
// @route   GET /api/students/:id
// @access  Private
export const getStudent = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id).populate('enteredBy', 'name email');

    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found',
      });
    }

    res.status(200).json({
      success: true,
      student,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Create student record
// @route   POST /api/students
// @access  Private
export const createStudent = async (req, res) => {
  try {
    const { name, admNo, className, term, session, subjects, affective, psychomotor, passport } = req.body;

    // Validation
    if (!name || !admNo || !className || !term || !session || !subjects || subjects.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields',
      });
    }

    // Check if student already exists
    const studentExists = await Student.findOne({ admNo });
    if (studentExists) {
      return res.status(400).json({
        success: false,
        message: 'Student with this admission number already exists',
      });
    }

    // Check teacher assignment
    if (req.user.role === 'teacher' && className !== req.user.assignedClass) {
      return res.status(403).json({
        success: false,
        message: `You can only enter data for ${req.user.assignedClass}`,
      });
    }

    const student = await Student.create({
      name,
      admNo,
      className,
      term,
      session,
      subjects,
      affective,
      psychomotor,
      passport,
      enteredBy: req.user.id,
    });

    res.status(201).json({
      success: true,
      student,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Update student record
// @route   PUT /api/students/:id
// @access  Private
export const updateStudent = async (req, res) => {
  try {
    let student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found',
      });
    }

    // Check authorization (only admin and the user who entered data can update)
    if (req.user.role !== 'admin' && student.enteredBy.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this student',
      });
    }

    // Update fields
    const updates = {
      name: req.body.name || student.name,
      className: req.body.className || student.className,
      term: req.body.term || student.term,
      session: req.body.session || student.session,
      subjects: req.body.subjects || student.subjects,
      affective: req.body.affective || student.affective,
      psychomotor: req.body.psychomotor || student.psychomotor,
      passport: req.body.passport || student.passport,
    };

    student = await Student.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      student,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Delete student record
// @route   DELETE /api/students/:id
// @access  Private (Admin only)
export const deleteStudent = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found',
      });
    }

    if (req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete student records',
      });
    }

    await Student.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Student deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Helper function to calculate grade
const getGrade = (score) => {
  for (const [grade, range] of Object.entries(gradeScale)) {
    if (score >= range.min && score <= range.max) {
      return { grade, ...range };
    }
  }
  return { grade: 'F', ...gradeScale.F };
};

// @desc    Compute results for students
// @route   POST /api/students/compute/results
// @access  Private
export const computeResults = async (req, res) => {
  try {
    let query = { computed: false };

    // Filter by class if teacher
    if (req.user.role === 'teacher') {
      query.className = req.user.assignedClass;
    }

    const studentsToCompute = await Student.find(query);

    let computed = 0;

    for (const student of studentsToCompute) {
      // Calculate subject totals and grades
      student.subjects.forEach((subject) => {
        subject.total = subject.classWork + subject.assignment + subject.project + subject.exam;
        const gradeInfo = getGrade(subject.total);
        subject.grade = gradeInfo.grade;
        subject.gradePoint = gradeInfo.point;
        subject.remark = gradeInfo.remark;
      });

      // Calculate average
      const totalScore = student.subjects.reduce((sum, s) => sum + s.total, 0);
      student.totalScore = totalScore;
      student.average = parseFloat((totalScore / student.subjects.length).toFixed(2));

      // Generate comment
      const affectiveValues = Object.values(student.affective);
      const affectiveAvg = affectiveValues.reduce((a, b) => a + b, 0) / affectiveValues.length;

      student.autoComment = generateAutoComment(student.average, affectiveAvg);
      student.computed = true;

      await student.save();
      computed++;
    }

    res.status(200).json({
      success: true,
      message: `Successfully computed results for ${computed} student(s)`,
      computed,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Helper function to generate auto comment
const generateAutoComment = (avgScore, affectiveAvg) => {
  let comment = '';

  if (avgScore >= 80) {
    comment = 'Excellent performance. The student demonstrates outstanding academic excellence and should continue this commendable effort.';
  } else if (avgScore >= 70) {
    comment = 'Very good performance. The student shows good understanding of concepts and should maintain this standard.';
  } else if (avgScore >= 60) {
    comment = 'Good performance. The student demonstrates satisfactory understanding but should endeavor to improve in weak areas.';
  } else if (avgScore >= 50) {
    comment = 'Fair performance. The student should focus more on studies and seek academic support in challenging subjects.';
  } else {
    comment = 'Poor performance. The student needs urgent attention and consistent effort to improve academic standing.';
  }

  if (affectiveAvg >= 4) {
    comment += ' Character and conduct are exemplary.';
  } else if (affectiveAvg >= 3) {
    comment += ' Conduct is satisfactory.';
  } else {
    comment += ' Character and conduct need improvement.';
  }

  return comment;
};

// @desc    Get student results
// @route   GET /api/students/:id/results
// @access  Private
export const getStudentResults = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found',
      });
    }

    if (!student.computed) {
      return res.status(400).json({
        success: false,
        message: 'Results not yet computed for this student',
      });
    }

    res.status(200).json({
      success: true,
      student,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
