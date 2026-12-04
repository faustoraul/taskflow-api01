import React from 'react';
import ReactDOM from 'react-dom/client';
import { useState } from 'react';
import './styles.css';

function App() {
  // 1. Estado inicial de las tareas
  const [tareas, setTareas] = useState([
    { id: 1, texto: 'Realiza el inventario', prioridad: 'media', completada: false },
    { id: 2, texto: 'Realizar la compra de la casa', prioridad: 'alta', completada: false },
    { id: 3, texto: 'Limpiar la casa', prioridad: 'media', completada: false },
    { id: 4, texto: 'llamar a pedro', prioridad: 'media', completada: false },
    { id: 5, texto: 'fausto', prioridad: 'media', completada: false },
  ]);

  // Estados para el formulario de agregar
  const [nuevaTarea, setNuevaTarea] = useState('');
  const [prioridad, setPrioridad] = useState('media');

  // NUEVOS ESTADOS PARA LA EDICIÓN
  const [editandoId, setEditandoId] = useState(null); // Guarda el ID de la tarea que se edita
  const [textoEditado, setTextoEditado] = useState(''); // Guarda el nuevo texto temporal

  // Funciones del Dashboard
  const totalTareas = tareas.length;
  const completadas = tareas.filter(t => t.completada).length;
  const pendientes = totalTareas - completadas;
  const altaPrioridad = tareas.filter(t => t.prioridad === 'alta').length;

  // Agregar Tarea
  const agregarTarea = (e) => {
    e.preventDefault();
    if (nuevaTarea.trim() === '') return;

    const nueva = {
      id: Date.now(),
      texto: nuevaTarea,
      prioridad: prioridad,
      completada: false
    };

    setTareas([...tareas, nueva]);
    setNuevaTarea('');
  };

  // Marcar como completada
  const toggleTarea = (id) => {
    setTareas(tareas.map(t => 
      t.id === id ? { ...t, completada: !t.completada } : t
    ));
  };

  // Eliminar Tarea
  const eliminarTarea = (id) => {
    setTareas(tareas.filter(t => t.id !== id));
  };

  // --- NUEVAS FUNCIONES PARA EDITAR ---
  
  // 1. Activar el modo edición
  const iniciarEdicion = (tarea) => {
    setEditandoId(tarea.id);
    setTextoEditado(tarea.texto);
  };

  // 2. Guardar los cambios
  const guardarEdicion = (id) => {
    if (textoEditado.trim() === '') return; // No guardar si está vacío
    
    setTareas(tareas.map(t => 
      t.id === id ? { ...t, texto: textoEditado } : t
    ));
    setEditandoId(null); // Salir del modo edición
  };

  // 3. Cancelar la edición (si presiona Escape)
  const manejarTecla = (e, id) => {
    if (e.key === 'Enter') {
      guardarEdicion(id);
    } else if (e.key === 'Escape') {
      setEditandoId(null);
    }
  };

  return (
    <>
      <header>
        <div className="logo">TaskFlow</div>
        <div style={{ fontSize: '0.85rem', color: '#94a3b8' }}>
          API: https://taskflow-api-sha-7218e88.onrender.com
        </div>
      </header>

      <main>
        <h2>*Tareas en la nube *</h2>
        <p className="subtitulo">{totalTareas} tareas · {pendientes} pendientes</p>

        {/* DASHBOARD */}
        <div className="dashboard">
          <div className="dash-card">
            <div className="dash-icon">📋</div>
            <div className="dash-info"><h3>Total</h3><p>{totalTareas}</p></div>
          </div>
          <div className="dash-card">
            <div className="dash-icon">✅</div>
            <div className="dash-info"><h3>Completadas</h3><p>{completadas}</p></div>
          </div>
          <div className="dash-card">
            <div className="dash-icon">⏳</div>
            <div className="dash-info"><h3>Pendientes</h3><p>{pendientes}</p></div>
          </div>
          <div className="dash-card">
            <div className="dash-icon">🔥</div>
            <div className="dash-info"><h3>Prioridad Alta</h3><p>{altaPrioridad}</p></div>
          </div>
        </div>

        {/* FORMULARIO */}
        <form className="form-tarea" onSubmit={agregarTarea}>
          <input 
            type="text" 
            placeholder="Nueva tarea..." 
            value={nuevaTarea}
            onChange={(e) => setNuevaTarea(e.target.value)}
          />
          <select value={prioridad} onChange={(e) => setPrioridad(e.target.value)}>
            <option value="media">Media</option>
            <option value="alta">Alta</option>
            <option value="baja">Baja</option>
          </select>
          <button type="submit">Agregar</button>
        </form>

        {/* LISTA DE TAREAS */}
        <ul className="lista-tareas">
          {tareas.map(tarea => (
            <li key={tarea.id} className="task-item">
              <div className="task-left">
                <input 
                  type="checkbox" 
                  checked={tarea.completada} 
                  onChange={() => toggleTarea(tarea.id)} 
                />
                
                {/* AQUÍ ESTÁ LA MAGIA DE LA EDICIÓN */}
                {editandoId === tarea.id ? (
                  <input 
                    type="text" 
                    value={textoEditado}
                    onChange={(e) => setTextoEditado(e.target.value)}
                    onKeyDown={(e) => manejarTecla(e, tarea.id)}
                    onBlur={() => guardarEdicion(tarea.id)} // Guarda si haces clic afuera
                    autoFocus // Hace que el cursor aparezca automáticamente
                    className="input-edicion"
                  />
                ) : (
                  <span 
                    style={{ textDecoration: tarea.completada ? 'line-through' : 'none' }}
                    onDoubleClick={() => iniciarEdicion(tarea)} // Doble clic también edita
                  >
                    {tarea.texto}
                  </span>
                )}
              </div>
              
              <div className="task-right">
                <span className={`badge-${tarea.prioridad}`}>{tarea.prioridad}</span>
                <button 
                  className="icon-btn btn-editar" 
                  title="Editar"
                  onClick={() => iniciarEdicion(tarea)} // <-- ¡AQUÍ CONECTAMOS EL LÁPIZ!
                >
                  ✏️
                </button>
                <button 
                  className="icon-btn btn-eliminar" 
                  onClick={() => eliminarTarea(tarea.id)} 
                  title="Eliminar"
                >
                  ✖️
                </button>
              </div>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);