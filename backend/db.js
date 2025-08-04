const { Pool } = require('pg');

// Configura los datos de conexión a tu base de datos PostgreSQL
const pool = new Pool({
  user: 'postgres', // Cambia por tu usuario de PostgreSQL
  host: 'localhost',
  database: 'inventario', // Cambia por el nombre de tu base de datos
  password: 'Mauro3003.', // Cambia por tu contraseña
  port: 5432,
});

module.exports = pool;
