import express from 'express';
import {
  getAllStudents,
  getStudent,
  createStudent,
  updateStudent,
  deleteStudent,
  computeResults,
  getStudentResults,
} from '../controllers/studentController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

// All routes require authentication
router.use(protect);

// Get all students / Create student
router.route('/')
  .get(getAllStudents)
  .post(authorize('admin', 'teacher'), createStudent);

// Get, update, delete specific student
router.route('/:id')
  .get(getStudent)
  .put(updateStudent)
  .delete(authorize('admin'), deleteStudent);

// Compute results
router.post('/compute/results', authorize('admin', 'teacher'), computeResults);

// Get student results
router.get('/:id/results', getStudentResults);

export default router;
