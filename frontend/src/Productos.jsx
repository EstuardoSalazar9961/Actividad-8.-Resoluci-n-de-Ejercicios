import React, { useEffect, useState } from 'react';

const API_URL = 'http://localhost:3001/productos';

export default function Productos() {
  const [productos, setProductos] = useState([]);
  const [form, setForm] = useState({ nombre: '', descripcion: '', cantidad: '', precio: '', categoria: '' });
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Cargar productos al montar
  useEffect(() => {
    fetchProductos();
  }, []);

  const fetchProductos = async () => {
    setLoading(true);
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setProductos(data);
    } catch (err) {
      setError('Error al cargar productos');
    }
    setLoading(false);
  };

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch(editId ? `${API_URL}/${editId}` : API_URL, {
        method: editId ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          cantidad: Number(form.cantidad),
          precio: Number(form.precio)
        })
      });
      if (!res.ok) throw new Error('Error al guardar');
      setForm({ nombre: '', descripcion: '', cantidad: '', precio: '', categoria: '' });
      setEditId(null);
      fetchProductos();
    } catch (err) {
      setError('Error al guardar producto');
    }
    setLoading(false);
  };

  const handleEdit = prod => {
    setForm({
      nombre: prod.nombre,
      descripcion: prod.descripcion || '',
      cantidad: prod.cantidad,
      precio: prod.precio,
      categoria: prod.categoria || ''
    });
    setEditId(prod.id);
  };

  const handleDelete = async id => {
    if (!window.confirm('¿Eliminar producto?')) return;
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Error al eliminar');
      fetchProductos();
    } catch (err) {
      setError('Error al eliminar producto');
    }
    setLoading(false);
  };

  return (
    <div className="container my-4">
      <h2 className="mb-3">Gestión de Productos</h2>
      <form className="row g-3 mb-4" onSubmit={handleSubmit}>
        <div className="col-md-3">
          <input name="nombre" value={form.nombre} onChange={handleChange} className="form-control" placeholder="Nombre" required />
        </div>
        <div className="col-md-3">
          <input name="descripcion" value={form.descripcion} onChange={handleChange} className="form-control" placeholder="Descripción" />
        </div>
        <div className="col-md-2">
          <input name="cantidad" value={form.cantidad} onChange={handleChange} className="form-control" placeholder="Cantidad" type="number" required min="0" />
        </div>
        <div className="col-md-2">
          <input name="precio" value={form.precio} onChange={handleChange} className="form-control" placeholder="Precio" type="number" step="0.01" required min="0" />
        </div>
        <div className="col-md-2">
          <input name="categoria" value={form.categoria} onChange={handleChange} className="form-control" placeholder="Categoría" />
        </div>
        <div className="col-12 d-flex gap-2">
          <button className="btn btn-success" type="submit" disabled={loading}>{editId ? 'Actualizar' : 'Agregar'}</button>
          {editId && <button className="btn btn-secondary" type="button" onClick={() => { setEditId(null); setForm({ nombre: '', descripcion: '', cantidad: '', precio: '', categoria: '' }); }}>Cancelar</button>}
        </div>
      </form>
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="table-responsive">
        <table className="table table-bordered align-middle">
          <thead className="table-light">
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Descripción</th>
              <th>Cantidad</th>
              <th>Precio</th>
              <th>Categoría</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {productos.map(prod => (
              <tr key={prod.id}>
                <td>{prod.id}</td>
                <td>{prod.nombre}</td>
                <td>{prod.descripcion}</td>
                <td>{prod.cantidad}</td>
                <td>{prod.precio}</td>
                <td>{prod.categoria}</td>
                <td>
                  <button className="btn btn-sm btn-primary me-2" onClick={() => handleEdit(prod)}>Editar</button>
                  <button className="btn btn-sm btn-danger" onClick={() => handleDelete(prod.id)}>Eliminar</button>
                </td>
              </tr>
            ))}
            {productos.length === 0 && <tr><td colSpan="7" className="text-center">No hay productos</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
