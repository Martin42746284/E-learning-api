import bcrypt from 'bcrypt';
import db from '../config/db.js';

const registerUser = async (name, email, password) => {
    const hashedPassword = await bcrypt.hash(password, 10);
    const res = await db.query(
        'INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING *',
        [name, email, hashedPassword]
    );
    return res.rows[0];
};

const loginUser = async (email, password) => {
    const res = await db.query(
        'SELECT * FROM users WHERE email = $1',
        [email]
    );
    const user = res.rows[0];
    if (user && await bcrypt.compare(password, user.password)) {
        return user;
    }
    return null;
};

const getUserById = async (id) => {
    const res = await db.query('SELECT * FROM users WHERE id = $1', [id]);
    return res.rows[0];
}

export { registerUser, loginUser, getUserById};
