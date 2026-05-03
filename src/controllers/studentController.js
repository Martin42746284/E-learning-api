import StudentModel from '../models/studentModel.js';

const studentController = {
  async getAll(req, res) {
    try {
      const { page = 1, limit = 10, name = '' } = req.query;
      const { students, total } = await StudentModel.findAll({ page: +page, limit: +limit, name });
      return res.json({ success: true, data: { students, total, page: +page, limit: +limit }, message: 'OK' });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  },
  async getOne(req, res) {
    try {
      const student = await StudentModel.findWithEnrollments(req.params.id);
      if (!student) return res.status(404).json({ success: false, message: 'Étudiant non trouvé' });
      return res.json({ success: true, data: student, message: 'OK' });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  },
  async create(req, res) {
    try {
      const { name, email, phone } = req.body;
      if (!name || !email) return res.status(400).json({ success: false, message: 'name et email requis' });
      const student = await StudentModel.create({ name, email, phone });
      return res.status(201).json({ success: true, data: student, message: 'Étudiant créé' });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  },
  async update(req, res) {
    try {
      const student = await StudentModel.update(req.params.id, req.body);
      if (!student) return res.status(404).json({ success: false, message: 'Étudiant non trouvé' });
      return res.json({ success: true, data: student, message: 'Étudiant mis à jour' });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  },
  async remove(req, res) {
    try {
      const student = await StudentModel.delete(req.params.id);
      if (!student) return res.status(404).json({ success: false, message: 'Étudiant non trouvé' });
      return res.status(204).send();
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  },
};

export default studentController;