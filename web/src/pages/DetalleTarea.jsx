import { useEffect, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { obtenerTarea, eliminarTarea } from '../api.js';

export default function DetalleTarea() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [tarea, setTarea] = useState(null);
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    obtenerTarea(id)
      .then(setTarea)
      .catch((e) => setError(e.message))
      .finally(() => setCargando(false));
  }, [id]);

  const borrar = () => {
    if (window.confirm('¿Seguro que quieres eliminar esta tarea?')) {
      eliminarTarea(id)
        .then(() => navigate('/tareas'))
        .catch((e) => setError(e.message));
    }
  };

  if (cargando) return <p>Cargando detalle...</p>;
  if (error) return <p className="error">Error: {error}</p>;
  if (!tarea) return <p>No se encontró la tarea.</p>;

  return (
    <section className="detalle">
      <Link to="/tareas" className="btn-volver">← Volver a la lista</Link>
      
      <div className="tarjeta-detalle">
        <h1>{tarea.titulo}</h1>
        
        <div className="meta">
          <span className={`chip ${tarea.prioridad}`}>{tarea.prioridad}</span>
          <span className={tarea.completada ? 'estado-hecho' : 'estado-pendiente'}>
            {tarea.completada ? '✓ Completada' : '⏳ Pendiente'}
          </span>
        </div>

        <div className="info-extra">
          <p><strong>ID:</strong> {tarea._id}</p>
          <p><strong>Creada el:</strong> {new Date(tarea.creadaEn).toLocaleString()}</p>
        </div>

        <div className="acciones">
          <button onClick={borrar} className="btn-peligro">Eliminar Tarea</button>
        </div>
      </div>
    </section>
  );
}