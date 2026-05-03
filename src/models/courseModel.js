import pool from '../config/db.js';

const CourseModel = {
  async findAll({ instructor_id, sort = 'price' } = {}) {
    let query = `SELECT c.*, i.name AS instructor_name FROM courses c
                 LEFT JOIN instructors i ON c.instructor_id = i.id`;
    const params = [];
    if (instructor_id) {
      params.push(instructor_id);
      query += ` WHERE c.instructor_id = $${params.length}`;
    }
    query += ` ORDER BY c.${sort === 'price' ? 'price' : 'created_at'} ASC`;
    const result = await pool.query(query, params);
    return result.rows;
  },
  async findById(id) {
    const result = await pool.query(
      `SELECT c.*, i.name AS instructor_name, i.specialty,
       (SELECT COUNT(*) FROM enrollments WHERE course_id = c.id) AS enrollment_count
       FROM courses c LEFT JOIN instructors i ON c.instructor_id = i.id WHERE c.id = $1`,
      [id]
    );
    return result.rows[0];
  },
  async create({ title, description, price, duration_hours, instructor_id }) {
    const result = await pool.query(
      `INSERT INTO courses (title, description, price, duration_hours, instructor_id)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [title, description, price, duration_hours, instructor_id]
    );
    return result.rows[0];
  },
  async update(id, { title, description, price, duration_hours, instructor_id }) {
    const result = await pool.query(
      `UPDATE courses SET title = COALESCE($1, title), description = COALESCE($2, description),
       price = COALESCE($3, price), duration_hours = COALESCE($4, duration_hours),
       instructor_id = COALESCE($5, instructor_id) WHERE id = $6 RETURNING *`,
      [title, description, price, duration_hours, instructor_id, id]
    );
    return result.rows[0];
  },
  async updateDescription(id, description) {
    const result = await pool.query(
      'UPDATE courses SET description = $1 WHERE id = $2 RETURNING *',
      [description, id]
    );
    return result.rows[0];
  },
  async delete(id) {
    const result = await pool.query('DELETE FROM courses WHERE id = $1 RETURNING id', [id]);
    return result.rows[0];
  },
};

export default CourseModel;