import express from 'express';
import { createLead, getLeads, updateLeadStatus } from './lead.controller.js';
import { authMiddleware } from '../../middleware/authMiddleware.js';

const router = express.Router();

// Public Route: Submit a form
router.post('/', createLead);

// Admin Routes: protected by JWT auth
router.get('/', authMiddleware, getLeads);
router.patch('/:id/status', authMiddleware, updateLeadStatus);

export default router;