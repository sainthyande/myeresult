import express from 'express';
import {
  getSchool,
  updateSchool,
  updateSchoolLogo,
  updatePrincipalSignature,
  updateFormMasterSignature,
} from '../controllers/schoolController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

// All routes require authentication
router.use(protect);

// Get and update school info
router.route('/')
  .get(getSchool)
  .put(authorize('admin'), updateSchool);

// Update school logo
router.put('/logo', authorize('admin'), updateSchoolLogo);

// Update signatures
router.put('/principal-signature', authorize('admin'), updatePrincipalSignature);
router.put('/formmaster-signature', authorize('admin'), updateFormMasterSignature);

export default router;
