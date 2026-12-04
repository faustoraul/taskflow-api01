import React from 'react';
import ReactDOM from 'react-dom/client';
import { useState } from 'react';
import './styles.css'; // Asegúrate de que esta ruta sea correcta

function App() {
  // 1. Estado inicial con las tareas de ejemplo de tu diseño
  const [tareas, setTareas] = useState([
    { id: 1, texto: 'Realiza el inventario', prioridad: 'media', completada: false },
    { id: 2, texto: 'Realizar la compra de la casa', prioridad: 'alta', completada: false },
    { id: 3, texto: 'Limpiar la casa', prioridad: 'media', completada: false },
    { id: 4, texto: 'llamar a pedro', prioridad: 'media', completada: false },
    { id: 5, texto: 'fausto', prioridad: 'media', completada: false },
  ]);

  // Estados para el formulario
  const [nuevaTarea, setNuevaTarea] = useState('');
  const [prioridad, setPrioridad] = useState('media');

  // 2. Funciones matemáticas para el Dashboard
  const totalTareas = tareas.length;
  const completadas = tareas.filter(t => t.completada).length;
  const pendientes = totalTareas - completadas;
  const altaPrioridad = tareas.filter(t => t.prioridad === 'alta').length;

  // 3. Agregar Tarea
  const agregarTarea = (e) => {
    e.preventDefault(); // Evita que la página se recargue
    if (nuevaTarea.trim() === '') return;

    const nueva = {
      id: Date.now(),
      texto: nuevaTarea,
      prioridad: prioridad,
      completada: false
    };

    setTareas([...tareas, nueva]); // Agregar al estado
    setNuevaTarea(''); // Limpiar input
  };

  // 4. Marcar como completada (Checkbox)
  const toggleTarea = (id) => {
    setTareas(tareas.map(t => 
      t.id === id ? { ...t, completada: !t.completada } : t
    ));
  };

  // 5. Eliminar Tarea
  const eliminarTarea = (id) => {
    setTareas(tareas.filter(t => t.id !== id));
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

        {/* DASHBOARD CONECTADO */}
        <div className="dashboard">
          <div className="dash-card">
            <div className="dash-icon">📋</div>
            <div className="dash-info">
              <h3>Total</h3>
              <p>{totalTareas}</p>
            </div>
          </div>
          <div className="dash-card">
            <div className="dash-icon">✅</div>
            <div className="dash-info">
              <h3>Completadas</h3>
              <p>{completadas}</p>
            </div>
          </div>
          <div className="dash-card">
            <div className="dash-icon">⏳</div>
            <div className="dash-info">
              <h3>Pendientes</h3>
              <p>{pendientes}</p>
            </div>
          </div>
          <div className="dash-card">
            <div className="dash-icon">🔥</div>
            <div className="dash-info">
              <h3>Prioridad Alta</h3>
              <p>{altaPrioridad}</p>
            </div>
          </div>
        </div>

        {/* FORMULARIO CONECTADO */}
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

        {/* LISTA CONECTADA */}
        <ul className="lista-tareas">
          {tareas.map(tarea => (
            <li key={tarea.id} className="task-item">
              <div className="task-left">
                <input 
                  type="checkbox" 
                  checked={tarea.completada} 
                  onChange={() => toggleTarea(tarea.id)} 
                />
                <span style={{ textDecoration: tarea.completada ? 'line-through' : 'none' }}>
                  {tarea.texto}
                </span>
              </div>
              <div className="task-right">
                <span className={`badge-${tarea.prioridad}`}>{tarea.prioridad}</span>
                <button className="icon-btn btn-editar" title="Editar">✏️</button>
                <button className="icon-btn btn-eliminar" onClick={() => eliminarTarea(tarea.id)} title="Eliminar">✖️</button>
              </div>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}

// ESTA ES LA PARTE QUE FALTABA PARA QUE NO SALGA EN BLANCO
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);