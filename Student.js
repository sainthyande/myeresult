import mongoose from 'mongoose';

const subjectSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  classWork: {
    type: Number,
    min: 0,
    max: 10,
    default: 0,
  },
  assignment: {
    type: Number,
    min: 0,
    max: 10,
    default: 0,
  },
  project: {
    type: Number,
    min: 0,
    max: 20,
    default: 0,
  },
  exam: {
    type: Number,
    min: 0,
    max: 60,
    default: 0,
  },
  total: {
    type: Number,
    default: 0,
  },
  grade: {
    type: String,
    enum: ['A', 'B', 'C', 'D', 'F'],
    default: null,
  },
  gradePoint: {
    type: Number,
    default: 0,
  },
  remark: {
    type: String,
    default: '',
  },
}, { _id: false });

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide student name'],
    },
    admNo: {
      type: String,
      required: [true, 'Please provide admission number'],
      unique: true,
    },
    className: {
      type: String,
      enum: ['SS1', 'SS2', 'SS3', 'JSS1', 'JSS2', 'JSS3'],
      required: [true, 'Please select a class'],
    },
    term: {
      type: String,
      enum: ['1st Term', '2nd Term', '3rd Term'],
      required: [true, 'Please select a term'],
    },
    session: {
      type: String,
      required: [true, 'Please provide a session'],
    },
    passport: {
      type: String, // URL or base64 encoded image
      default: null,
    },
    subjects: [subjectSchema],
    affective: {
      punctuality: {
        type: Number,
        min: 1,
        max: 5,
        default: 0,
      },
      honesty: {
        type: Number,
        min: 1,
        max: 5,
        default: 0,
      },
      obedience: {
        type: Number,
        min: 1,
        max: 5,
        default: 0,
      },
      cooperation: {
        type: Number,
        min: 1,
        max: 5,
        default: 0,
      },
    },
    psychomotor: {
      sports: {
        type: Number,
        min: 1,
        max: 5,
        default: 0,
      },
      handwriting: {
        type: Number,
        min: 1,
        max: 5,
        default: 0,
      },
      artistic: {
        type: Number,
        min: 1,
        max: 5,
        default: 0,
      },
      musical: {
        type: Number,
        min: 1,
        max: 5,
        default: 0,
      },
    },
    totalScore: {
      type: Number,
      default: 0,
    },
    average: {
      type: Number,
      default: 0,
    },
    computed: {
      type: Boolean,
      default: false,
    },
    autoComment: {
      type: String,
      default: '',
    },
    teacherComment: {
      type: String,
      default: '',
    },
    enteredBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

const Student = mongoose.model('Student', studentSchema);
export default Student;
