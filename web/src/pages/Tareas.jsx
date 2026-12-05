import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { listarTareas, crearTarea, actualizarTarea, eliminarTarea } from '../api.js';
import { contarPendientes } from '../utils/tareas.js';

export default function Tareas() {
  const [tareas, setTareas] = useState([]);
  const [titulo, setTitulo] = useState('');
  const [prioridad, setPrioridad] = useState('media');
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(true);

  // Estados para la edición en línea
  const [editandoId, setEditandoId] = useState(null);
  const [editTitulo, setEditTitulo] = useState('');
  const [editPrioridad, setEditPrioridad] = useState('media');

  const cargar = () =>
    listarTareas()
      .then((datos) => { setTareas(datos); setError(''); })
      .catch((e) => setError(`No se pudo conectar con la API: ${e.message}`))
      .finally(() => setCargando(false));

  useEffect(() => { cargar(); }, []);

  const agregar = async (e) => {
    e.preventDefault();
    if (!titulo.trim()) return;
    try {
      await crearTarea({ titulo, prioridad });
      setTitulo('');
      cargar();
    } catch (e) { setError(e.message); }
  };

  const alternar = (t) => actualizarTarea(t._id, { completada: !t.completada }).then(cargar).catch((e) => setError(e.message));
  
  const borrar = (t) => {
    // Confirmación antes de borrar
    if (window.confirm(`¿Seguro que quieres eliminar "${t.titulo}"?`)) {
      eliminarTarea(t._id).then(cargar).catch((e) => setError(e.message));
    }
  };

  // --- Funciones para editar ---
  const empezarEdicion = (t) => {
    setEditandoId(t._id);
    setEditTitulo(t.titulo);
    setEditPrioridad(t.prioridad);
  };

  const cancelarEdicion = () => {
    setEditandoId(null);
    setEditTitulo('');
  };

  const guardarEdicion = async (id) => {
    if (!editTitulo.trim()) return;
    try {
      await actualizarTarea(id, { titulo: editTitulo, prioridad: editPrioridad });
      setEditandoId(null);
      cargar();
    } catch (e) { setError(e.message); }
  };

  const pendientes = contarPendientes(tareas);

  return (
    <section>
      <h1>*-----%Tareas en la nube de Fausto% ----- *</h1>
      <p className="resumen">{tareas.length} tareas · {pendientes} pendientes</p>

      <form onSubmit={agregar} className="formulario">
        <input value={titulo} onChange={(e) => setTitulo(e.target.value)} placeholder="Nueva tarea..." />
        <select value={prioridad} onChange={(e) => setPrioridad(e.target.value)}>
          <option value="baja">Baja</option>
          <option value="media">Media</option>
          <option value="alta">Alta</option>
        </select>
        <button type="submit">Agregar</button>
      </form>

      {error && <p className="error">{error}</p>}
      {cargando && <p>Cargando...</p>}

      <ul className="lista">
        {tareas.map((t) => (
          <li key={t._id} className={t.completada ? 'hecha' : ''}>
            {editandoId === t._id ? (
              // MODO EDICIÓN
              <div className="edicion-inline">
                <input 
                  value={editTitulo} 
                  onChange={(e) => setEditTitulo(e.target.value)} 
                  autoFocus
                />
                <select value={editPrioridad} onChange={(e) => setEditPrioridad(e.target.value)}>
                  <option value="baja">Baja</option>
                  <option value="media">Media</option>
                  <option value="alta">Alta</option>
                </select>
                <button className="btn-guardar" onClick={() => guardarEdicion(t._id)}>Guardar</button>
                <button className="btn-cancelar" onClick={cancelarEdicion}>Cancelar</button>
              </div>
            ) : (
              // MODO NORMAL
              <>
                <input type="checkbox" checked={t.completada} onChange={() => alternar(t)} />
                <Link to={`/tareas/${t._id}`} className="titulo">{t.titulo}</Link>
                <span className={`chip ${t.prioridad}`}>{t.prioridad}</span>
                <button className="editar" onClick={() => empezarEdicion(t)} title="Editar">✎</button>
                <button className="borrar" onClick={() => borrar(t)} title="Eliminar">✕</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}