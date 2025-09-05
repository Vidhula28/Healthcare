const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const { addDoctor, getDoctors, getDoctor, updateDoctor, deleteDoctor } = require('../controllers/doctorController');

router.post('/', authMiddleware, addDoctor);
router.get('/', authMiddleware, getDoctors);
router.get('/:id', authMiddleware, getDoctor);
router.put('/:id', authMiddleware, updateDoctor);
router.delete('/:id', authMiddleware, deleteDoctor);

module.exports = router;
