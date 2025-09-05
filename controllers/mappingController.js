const Mapping = require('../models/Mapping');
const Doctor = require('../models/Doctor');
const Patient = require('../models/Patient');

exports.assignDoctor = async (req, res) => {
  try {
    const mapping = await Mapping.create(req.body);
    res.json(mapping);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getMappings = async (req, res) => {
  try {
    const mappings = await Mapping.findAll();
    res.json(mappings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getPatientDoctors = async (req, res) => {
  try {
    const mappings = await Mapping.findAll({ where: { patientId: req.params.patientId }, include: [Doctor] });
    res.json(mappings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.removeMapping = async (req, res) => {
  try {
    await Mapping.destroy({ where: { id: req.params.id } });
    res.json({ message: 'Mapping removed' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
