const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const { assignDoctor, getMappings, getPatientDoctors, removeMapping } = require('../controllers/mappingController');

router.post('/', authMiddleware, assignDoctor);
router.get('/', authMiddleware, getMappings);
router.get('/:patientId', authMiddleware, getPatientDoctors);
router.delete('/:id', authMiddleware, removeMapping);

module.exports = router;
