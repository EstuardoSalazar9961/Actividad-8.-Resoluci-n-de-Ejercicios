// Modelo de Usuario adaptado a PostgreSQL
const pool = require('../../db');

// Obtener todos los usuarios
async function getAllUsers() {
  const result = await pool.query('SELECT * FROM users');
  return result.rows;
}

// Crear un nuevo usuario
async function createUser({ nombre, email, password, rol = 'usuario' }) {
  const result = await pool.query(
    'INSERT INTO users (nombre, email, password, rol) VALUES ($1, $2, $3, $4) RETURNING *',
    [nombre, email, password, rol]
  );
  return result.rows[0];
}

// Actualizar un usuario por ID
async function updateUser(id, { nombre, email, password, rol }) {
  const result = await pool.query(
    'UPDATE users SET nombre = $1, email = $2, password = $3, rol = $4 WHERE id = $5 RETURNING *',
    [nombre, email, password, rol, id]
  );
  return result.rows[0];
}

// Eliminar un usuario por ID
async function deleteUser(id) {
  const result = await pool.query('DELETE FROM users WHERE id = $1 RETURNING *', [id]);
  return result.rows[0];
}

module.exports = {
  getAllUsers,
  createUser,
  updateUser,
  deleteUser,
};
