import pool from '../config/db.js';

const StudentModel = {
  async findAll({ page = 1, limit = 10, name = '' }) {
    const offset = (page - 1) * limit;
    const result = await pool.query(
      `SELECT * FROM students WHERE name ILIKE $1 ORDER BY created_at DESC LIMIT $2 OFFSET $3`,
      [`%${name}%`, limit, offset]
    );
    const count = await pool.query(
      `SELECT COUNT(*) FROM students WHERE name ILIKE $1`,
      [`%${name}%`]
    );
    return { students: result.rows, total: parseInt(count.rows[0].count) };
  },
  async findById(id) {
    const result = await pool.query('SELECT * FROM students WHERE id = $1', [id]);
    return result.rows[0];
  },
  async findWithEnrollments(id) {
    const student = await pool.query('SELECT * FROM students WHERE id = $1', [id]);
    if (!student.rows[0]) return null;
    const enrollments = await pool.query(
      `SELECT e.*, c.title, c.price FROM enrollments e
       JOIN courses c ON e.course_id = c.id WHERE e.student_id = $1`,
      [id]
    );
    return { ...student.rows[0], enrollments: enrollments.rows };
  },
  async create({ name, email, phone }) {
    const result = await pool.query(
      'INSERT INTO students (name, email, phone) VALUES ($1, $2, $3) RETURNING *',
      [name, email, phone]
    );
    return result.rows[0];
  },
  async update(id, { name, email, phone }) {
    const result = await pool.query(
      `UPDATE students SET name = COALESCE($1, name), email = COALESCE($2, email),
       phone = COALESCE($3, phone) WHERE id = $4 RETURNING *`,
      [name, email, phone, id]
    );
    return result.rows[0];
  },
  async delete(id) {
    const result = await pool.query('DELETE FROM students WHERE id = $1 RETURNING id', [id]);
    return result.rows[0];
  },
};

export default StudentModel;