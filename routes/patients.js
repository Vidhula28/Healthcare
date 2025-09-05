const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const { addPatient, getPatients, getPatient, updatePatient, deletePatient } = require('../controllers/patientController');

router.post('/', authMiddleware, addPatient);
router.get('/', authMiddleware, getPatients);
router.get('/:id', authMiddleware, getPatient);
router.put('/:id', authMiddleware, updatePatient);
router.delete('/:id', authMiddleware, deletePatient);

module.exports = router;
