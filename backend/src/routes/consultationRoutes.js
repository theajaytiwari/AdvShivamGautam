import express from 'express';
import { submitConsultation, getConsultations } from '../controllers/consultationController.js';

const router = express.Router();

// Public route to book/submit a consultation request
router.post('/', submitConsultation);

// Chambers administrative review endpoint
router.get('/', getConsultations);

export default router;
