import mongoose from 'mongoose';

const schoolSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide school name'],
      default: 'Divine Progressive College',
    },
    address: {
      type: String,
      required: [true, 'Please provide school address'],
      default: 'KM4 Along Gboko, Aliade Road, Luga, Gboko West',
    },
    email: {
      type: String,
      required: [true, 'Please provide school email'],
      default: 'divineprogressivecolluga@gmail.com',
    },
    phone: {
      type: String,
      default: '',
    },
    logo: {
      type: String, // URL or base64 encoded image
      default: null,
    },
    principalName: {
      type: String,
      default: '',
    },
    principalSignature: {
      type: String, // URL or base64 encoded image
      default: null,
    },
    formMasterName: {
      type: String,
      default: '',
    },
    formMasterSignature: {
      type: String, // URL or base64 encoded image
      default: null,
    },
    schoolId: {
      type: String,
      unique: true,
      sparse: true,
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

const School = mongoose.model('School', schoolSchema);
export default School;
