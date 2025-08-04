const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const { Pool } = require('pg');
const bcrypt = require('bcrypt');

const app = express();
const PORT = 3001;

// Configuración de middlewares
app.use(cors());
app.use(bodyParser.json());

// Configuración de conexión a PostgreSQL
const pool = new Pool({
  user: 'postgres', 
  host: 'localhost',
  database: 'inventario', 
  password: 'Mauro3003.', 
  port: 5432,
});

// CREATE - Crear un nuevo usuario
app.post('/users', async (req, res) => {
  const { nombre, email, clave } = req.body;
  if (!nombre || !email || !clave) {
    return res.status(400).json({ error: 'Faltan campos requeridos' });
  }
  try {
    const hashedPassword = await bcrypt.hash(clave, 10);
    const result = await pool.query(
      'INSERT INTO users (nombre, email, password) VALUES ($1, $2, $3) RETURNING id, nombre, email',
      [nombre, email, hashedPassword]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Error al crear usuario', details: err.message });
  }
});

// READ ALL - Obtener todos los usuarios
app.get('/users', async (req, res) => {
  try {
    const result = await pool.query('SELECT id, nombre, email FROM users');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener usuarios', details: err.message });
  }
});

// READ ONE - Obtener un usuario por id
app.get('/users/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query('SELECT id, nombre, email FROM users WHERE id = $1', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener usuario', details: err.message });
  }
});

// UPDATE - Actualizar un usuario por id
app.put('/users/:id', async (req, res) => {
  const { id } = req.params;
  const { nombre, email, clave } = req.body;
  try {
    let updateQuery, values;
    if (clave) {
      const hashedPassword = await bcrypt.hash(clave, 10);
      updateQuery = 'UPDATE users SET nombre = $1, email = $2, password = $3 WHERE id = $4 RETURNING id, nombre, email';
      values = [nombre, email, hashedPassword, id];
    } else {
      updateQuery = 'UPDATE users SET nombre = $1, email = $2 WHERE id = $3 RETURNING id, nombre, email';
      values = [nombre, email, id];
    }
    const result = await pool.query(updateQuery, values);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Error al actualizar usuario', details: err.message });
  }
});

// DELETE - Eliminar un usuario por id
app.delete('/users/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query('DELETE FROM users WHERE id = $1 RETURNING id', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }
    res.json({ message: 'Usuario eliminado correctamente' });
  } catch (err) {
    res.status(500).json({ error: 'Error al eliminar usuario', details: err.message });
  }
});

// LOGIN - Endpoint de autenticación
app.post('/login', async (req, res) => {
  const { email, clave } = req.body;
  if (!email || !clave) {
    return res.status(400).json({ error: 'Faltan campos requeridos' });
  }
  try {
    const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }
    const user = result.rows[0];
    const passwordMatch = await bcrypt.compare(clave, user.password);
    if (!passwordMatch) {
      return res.status(401).json({ error: 'Clave incorrecta' });
    }
    // No enviar la contraseña en la respuesta
    const { password, ...userWithoutPassword } = user;
    res.json({ message: 'Login exitoso', user: userWithoutPassword });
  } catch (err) {
    res.status(500).json({ error: 'Error en el login', details: err.message });
  }
});

// CRUD de productos
// Obtener todos los productos
app.get('/productos', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM productos ORDER BY id');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener productos', details: err.message });
  }
});

// Crear un producto
app.post('/productos', async (req, res) => {
  const { nombre, descripcion, cantidad, precio, categoria } = req.body;
  if (!nombre || cantidad == null || precio == null) {
    return res.status(400).json({ error: 'Faltan campos requeridos' });
  }
  try {
    const result = await pool.query(
      'INSERT INTO productos (nombre, descripcion, cantidad, precio, categoria) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [nombre, descripcion, cantidad, precio, categoria]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Error al crear producto', details: err.message });
  }
});

// Actualizar un producto
app.put('/productos/:id', async (req, res) => {
  const { id } = req.params;
  const { nombre, descripcion, cantidad, precio, categoria } = req.body;
  try {
    const result = await pool.query(
      'UPDATE productos SET nombre = $1, descripcion = $2, cantidad = $3, precio = $4, categoria = $5 WHERE id = $6 RETURNING *',
      [nombre, descripcion, cantidad, precio, categoria, id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Error al actualizar producto', details: err.message });
  }
});

// Eliminar un producto
app.delete('/productos/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query('DELETE FROM productos WHERE id = $1 RETURNING id', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }
    res.json({ message: 'Producto eliminado correctamente' });
  } catch (err) {
    res.status(500).json({ error: 'Error al eliminar producto', details: err.message });
  }
});

// Endpoint de prueba de conexión a la base de datos
app.get('/api/test-db', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW()');
    res.json({ success: true, time: result.rows[0].now });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor backend escuchando en http://localhost:${PORT}`);
});
