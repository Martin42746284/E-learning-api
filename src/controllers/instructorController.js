import InstructorModel from '../models/instructorModel.js';

const instructorController = {
  async getAll(req, res) {
    try {
      const instructors = await InstructorModel.findAll();
      return res.json({ success: true, data: instructors, message: 'OK' });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  },
  async create(req, res) {
    try {
      const { name, email, specialty } = req.body;
      if (!name || !email) return res.status(400).json({ success: false, message: 'name et email requis' });
      const instructor = await InstructorModel.create({ name, email, specialty });
      return res.status(201).json({ success: true, data: instructor, message: 'Formateur créé' });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  },
};

export default instructorController;