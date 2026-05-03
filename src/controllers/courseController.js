import axios from 'axios';
import CourseModel from '../models/courseModel.js';
import InstructorModel from '../models/instructorModel.js';

const courseController = {
  async getAll(req, res) {
    try {
      const { instructor_id, sort } = req.query;
      const courses = await CourseModel.findAll({ instructor_id, sort });
      return res.json({ success: true, data: courses, message: 'OK' });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  },
  async getOne(req, res) {
    try {
      const course = await CourseModel.findById(req.params.id);
      if (!course) return res.status(404).json({ success: false, message: 'Cours non trouvé' });
      return res.json({ success: true, data: course, message: 'OK' });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  },
  async create(req, res) {
    try {
      const { title, description, price, duration_hours, instructor_id } = req.body;
      if (!title) return res.status(400).json({ success: false, message: 'title requis' });
      const course = await CourseModel.create({ title, description, price, duration_hours, instructor_id });
      return res.status(201).json({ success: true, data: course, message: 'Cours créé' });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  },
  async update(req, res) {
    try {
      const course = await CourseModel.update(req.params.id, req.body);
      if (!course) return res.status(404).json({ success: false, message: 'Cours non trouvé' });
      return res.json({ success: true, data: course, message: 'Cours mis à jour' });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  },
  async remove(req, res) {
    try {
      const course = await CourseModel.delete(req.params.id);
      if (!course) return res.status(404).json({ success: false, message: 'Cours non trouvé' });
      return res.json({ success: true, data: null, message: 'Cours supprimé' });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  },
  async generateDescription(req, res) {
    try {
      const course = await CourseModel.findById(req.params.id);
      if (!course) return res.status(404).json({ success: false, message: 'Cours non trouvé' });
      if (course.description) {
        return res.json({ success: true, data: { description: course.description }, message: 'Description existante' });
      }
      const instructor = await InstructorModel.findById(course.instructor_id);
      const response = await axios.post(
        'https://api.openai.com/v1/chat/completions',
        {
          model: 'gpt-3.5-turbo',
          messages: [
            { role: 'system', content: "Tu es un expert en marketing de formation. Tu rédiges des descriptions courtes et percutantes pour des pages de cours en ligne. Réponds uniquement en français. Maximum 4 phrases." },
            { role: 'user', content: `Génère une description marketing pour ce cours :\nTitre : ${course.title}\nDurée : ${course.duration_hours} heures\nFormateur spécialisé en : ${instructor?.specialty || 'N/A'}` },
          ],
        },
        { headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}` } }
      );
      const description = response.data.choices[0].message.content;
      await CourseModel.updateDescription(course.id, description);
      return res.json({ success: true, data: { description }, message: 'Description générée' });
    } catch (err) {
      if (err.response?.status === 503 || err.code === 'ECONNREFUSED') {
        return res.status(503).json({ success: false, message: 'Service OpenAI indisponible' });
      }
      return res.status(500).json({ success: false, message: err.message });
    }
  },
  async getDescription(req, res) {
    try {
      const course = await CourseModel.findById(req.params.id);
      if (!course) return res.status(404).json({ success: false, message: 'Cours non trouvé' });
      if (!course.description) return res.status(404).json({ success: false, message: 'Aucune description générée' });
      return res.json({ success: true, data: { description: course.description }, message: 'OK' });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  },
};

export default courseController;