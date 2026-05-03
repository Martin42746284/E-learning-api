import crypto from 'crypto';
import EnrollmentModel from '../models/enrollmentModel.js';

const enrollmentController = {
  async getAll(req, res) {
    try {
      const { status, payment_status } = req.query;
      const enrollments = await EnrollmentModel.findAll({ status, payment_status });
      return res.json({ success: true, data: enrollments, message: 'OK' });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  },
  async create(req, res) {
    try {
      const { student_id, course_id } = req.body;
      if (!student_id || !course_id)
        return res.status(400).json({ success: false, message: 'student_id et course_id requis' });
      const enrollment = await EnrollmentModel.create({ student_id, course_id });
      return res.status(201).json({ success: true, data: enrollment, message: 'Inscription créée' });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  },
  async complete(req, res) {
    try {
      const enrollment = await EnrollmentModel.markCompleted(req.params.id);
      if (!enrollment) return res.status(404).json({ success: false, message: 'Enrollment non trouvé' });
      return res.json({ success: true, data: enrollment, message: 'Statut mis à completed' });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  },
  async paymentWebhook(req, res) {
    try {
      const signature = req.headers['x-webhook-signature'];
      const rawBody = JSON.stringify(req.body);
      const expected = 'sha256=' + crypto
        .createHmac('sha256', process.env.WEBHOOK_SECRET)
        .update(rawBody)
        .digest('hex');
      if (signature !== expected) {
        return res.status(401).json({ success: false, message: 'Signature invalide' });
      }
      const { event, data } = req.body;
      if (event === 'payment.succeeded') {
        const enrollment = await EnrollmentModel.findById(data.enrollment_id);
        if (!enrollment) return res.status(404).json({ success: false, message: 'Enrollment non trouvé' });
        await EnrollmentModel.markPaid(data.enrollment_id);
      }
      return res.json({ success: true, received: true });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  },
};

export default enrollmentController;