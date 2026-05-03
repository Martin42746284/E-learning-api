import pool from '../config/db.js';

const EnrollmentModel = {
  async findAll({ status, payment_status } = {}) {
    let query = `SELECT e.*, s.name AS student_name, c.title AS course_title
                 FROM enrollments e
                 JOIN students s ON e.student_id = s.id
                 JOIN courses c ON e.course_id = c.id WHERE 1=1`;
    const params = [];
    if (status) { params.push(status); query += ` AND e.status = $${params.length}`; }
    if (payment_status) { params.push(payment_status); query += ` AND e.payment_status = $${params.length}`; }
    const result = await pool.query(query, params);
    return result.rows;
  },
  async findById(id) {
    const result = await pool.query('SELECT * FROM enrollments WHERE id = $1', [id]);
    return result.rows[0];
  },
  async create({ student_id, course_id }) {
    const result = await pool.query(
      `INSERT INTO enrollments (student_id, course_id) VALUES ($1, $2) RETURNING *`,
      [student_id, course_id]
    );
    return result.rows[0];
  },
  async markCompleted(id) {
    const result = await pool.query(
      `UPDATE enrollments SET status = 'completed' WHERE id = $1 RETURNING *`, [id]
    );
    return result.rows[0];
  },
  async markPaid(id) {
    const result = await pool.query(
      `UPDATE enrollments SET payment_status = 'paid', status = 'active' WHERE id = $1 RETURNING *`, [id]
    );
    return result.rows[0];
  },
};

export default EnrollmentModel;