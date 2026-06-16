import { useState } from 'react';
import FormularioSolicitud from './FormularioSolicitud';
import DashboardAdmin from './DashboardAdmin';

function App() {
  // Estado para controlar qué pantalla estamos viendo
  const [vistaActual, setVistaActual] = useState<'alumno' | 'admin'>('alumno');

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Barra de Navegación Superior Institucional */}
      <nav className="bg-umad-blue text-white shadow-md border-b-4 border-umad-red">
        <div className="max-w-6xl mx-auto px-4 flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <span className="font-black italic bg-white text-umad-blue w-8 h-8 rounded-full flex items-center justify-center border border-umad-red select-none">
              M
            </span>
            <span className="font-bold tracking-wide hidden sm:inline">TigreTrack — UMAD</span>
          </div>
          
          {/* Botones de Pestañas */}
          <div className="flex space-x-2">
            <button
              type="button"
              onClick={() => setVistaActual('alumno')}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-all duration-150 cursor-pointer ${
                vistaActual === 'alumno'
                  ? 'bg-white text-umad-blue shadow-inner'
                  : 'hover:bg-umad-lightblue text-slate-100'
              }`}
            >
              📝 Vista Alumno
            </button>
            <button
              type="button"
              onClick={() => setVistaActual('admin')}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-all duration-150 cursor-pointer ${
                vistaActual === 'admin'
                  ? 'bg-white text-umad-blue shadow-inner'
                  : 'hover:bg-umad-lightblue text-slate-100'
              }`}
            >
              👑 Vista Admin (Helacio)
            </button>
          </div>
        </div>
      </nav>

      {/* Cuerpo principal dinámico */}
      <main className="py-6">
        {vistaActual === 'alumno' ? (
          <FormularioSolicitud />
        ) : (
          <DashboardAdmin />
        )}
      </main>
    </div>
  );
}

export default App;