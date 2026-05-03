import pool from '../config/db.js';

const InstructorModel = {
  async findAll() {
    const result = await pool.query('SELECT * FROM instructors ORDER BY created_at DESC');
    return result.rows;
  },
  async findById(id) {
    const result = await pool.query('SELECT * FROM instructors WHERE id = $1', [id]);
    return result.rows[0];
  },
  async create({ name, email, specialty }) {
    const result = await pool.query(
      'INSERT INTO instructors (name, email, specialty) VALUES ($1, $2, $3) RETURNING *',
      [name, email, specialty]
    );
    return result.rows[0];
  },
};

export default InstructorModel;