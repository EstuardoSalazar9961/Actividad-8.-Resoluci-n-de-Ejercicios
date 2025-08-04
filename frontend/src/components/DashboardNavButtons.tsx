import React, { useEffect, useState } from 'react';
import { Button, CircularProgress, Box, Typography } from '@mui/material';
import axios from 'axios';

type Stats = {
  productos: { total: number; bajoStock: number };
  movimientos: { hoy: number; pendientes: number };
  proveedores: { total: number; activos: number };
  clientes: { total: number; pendientes: number };
};

const initialStats: Stats = {
  productos: { total: 0, bajoStock: 0 },
  movimientos: { hoy: 0, pendientes: 0 },
  proveedores: { total: 0, activos: 0 },
  clientes: { total: 0, pendientes: 0 },
};

const DashboardNavButtons: React.FC = () => {
  const [stats, setStats] = useState<Stats>(initialStats);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStats = async () => {
    setLoading(true);
    setError(null);
    try {
      const [
        productosRes,
        movimientosRes,
        proveedoresRes,
        clientesRes,
      ] = await Promise.all([
        axios.get('/api/productos/stats'),
        axios.get('/api/movimientos/summary'),
        axios.get('/api/proveedores/summary'),
        axios.get('/api/clientes/summary'),
      ]);
      setStats({
        productos: productosRes.data,
        movimientos: movimientosRes.data,
        proveedores: proveedoresRes.data,
        clientes: clientesRes.data,
      });
    } catch (err: any) {
      setError('No se pudo cargar la información. Intente más tarde.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
    const interval = setInterval(fetchStats, 30000); // Actualiza cada 30s
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight={100}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box color="error.main" textAlign="center">
        <Typography variant="body2">{error}</Typography>
      </Box>
    );
  }

  return (
    <Box display="flex" gap={2} flexWrap="wrap" justifyContent="center">
      <Button variant="contained" color="primary" href="/productos">
        Productos (Total: {stats.productos.total}, Bajo Stock: {stats.productos.bajoStock})
      </Button>
      <Button variant="contained" color="secondary" href="/movimientos">
        Movimientos (Hoy: {stats.movimientos.hoy}{stats.movimientos.pendientes > 0 ? `, Pendientes: ${stats.movimientos.pendientes}` : ''})
      </Button>
      <Button variant="contained" color="success" href="/proveedores">
        Proveedores (Total: {stats.proveedores.total}, Activos: {stats.proveedores.activos})
      </Button>
      <Button variant="contained" color="info" href="/clientes">
        Clientes (Total: {stats.clientes.total}, Pendientes: {stats.clientes.pendientes})
      </Button>
    </Box>
  );
};

export default DashboardNavButtons;
