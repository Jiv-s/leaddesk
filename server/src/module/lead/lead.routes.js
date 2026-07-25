import express from 'express';
import { createLead, getLeads, updateLeadStatus } from './lead.controller.js';

const router = express.Router();

// Public Route: Submit a form
router.post('/', createLead);

// Admin Routes: View and update leads (We will add auth protection to these next!)
router.get('/', getLeads);
router.patch('/:id/status', updateLeadStatus);

export default router;