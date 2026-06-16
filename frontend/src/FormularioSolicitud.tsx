import React, { useState } from 'react';
import { api } from './api'; // 👈 IMPORTAMOS EL CONECTOR REMOTO

export default function FormularioSolicitud() {
  const [formData, setFormData] = useState({
    nombreEvento: '',
    responsable: '', // Nombre del responsable del evento
    areaDepartamento: '',
    contacto: '',
    plantel: 'UMAD_ZAVALETA',
    fechaEvento: '',
    lugar: '',
    horaInicio: '',
    horaTermino: '',
    publicoObjetivo: '', 
    autoridadesAsisten: '', 
    descripcionEvento: '', 
    objetivoComunicar: '', 
    materiales: {
      fotografia: false,
      notaWeb: false,
      banners: false,
      otros: false
    }
  });

  const [alerta, setAlerta] = useState<{ tipo: 'success' | 'error', mensaje: string } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      materiales: {
        ...formData.materiales,
        [e.target.name]: e.target.checked
      }
    });
  };

  // 🔄 CONEXIÓN AXIOS CON EL SERVIDOR EXPRESS
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const fechaEnvio = new Date().toISOString().split('T')[0];
    const datosCompletos = {
      ...formData,
      fechaEnvio
    };

    try {
      // 🚀 Mandamos el evento de verdad hacia el Backend en el puerto 3000
      await api.crearSolicitud(datosCompletos);

      setAlerta({
        tipo: 'success',
        mensaje: `🎉 ¡Solicitud enviada exitosamente el ${fechaEnvio} bajo la identidad de Eventos Tigre!`
      });

      // Opcional: Limpiar el formulario para un nuevo envío
      // setFormData({ ...valoresIniciales });
    } catch (error) {
      console.error("Error fatal al conectar con Express:", error);
      setAlerta({
        tipo: 'error',
        mensaje: "❌ Error de conexión: No se pudo enlazar el evento con el servidor de TigreTrack."
      });
    }
  };

  return (
    <div className="max-w-3xl mx-auto my-10 bg-white p-8 rounded-xl shadow-lg border-t-4 border-umad-blue">
      {/* Encabezado Institucional */}
      <div className="flex items-center justify-between border-b pb-6 mb-6 border-gray-100">
        <div>
          <h1 className="text-2xl font-bold text-umad-blue">Sistema de Cobertura de Eventos</h1>
          <p className="text-gray-500 text-sm font-medium">Universidad Madero</p>
        </div>
        <div className="w-12 h-12 bg-umad-blue rounded-full flex items-center justify-center text-white text-xl font-black italic border-b-4 border-umad-red select-none">
          M
        </div>
      </div>

      {alerta && (
        <div className={`p-4 mb-6 rounded-lg text-sm font-medium border ${
          alerta.tipo === 'success' 
            ? 'bg-green-50 text-green-700 border-green-200' 
            : 'bg-red-50 text-red-700 border-red-200'
        }`}>
          {alerta.mensaje}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Nombre del Evento */}
          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-gray-700 mb-1">Nombre del Evento</label>
            <input
              type="text"
              name="nombreEvento"
              required
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-umad-blue focus:border-transparent transition"
              placeholder="Ej. Conferencias de Ingeniería de Software"
            />
          </div>

          {/* Nombre del Responsable del Evento */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Nombre del Responsable del Evento</label>
            <input
              type="text"
              name="responsable"
              required
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-umad-blue focus:border-transparent transition"
              placeholder="Nombre completo del encargado"
            />
          </div>

          {/* Área o Departamento */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Área o Departamento</label>
            <input
              type="text"
              name="areaDepartamento"
              required
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-umad-blue focus:border-transparent transition"
              placeholder="Ej. Admisiones, Ingeniería, Deporte"
            />
          </div>

          {/* Contacto */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Contacto (Teléfono o Ext.)</label>
            <input
              type="text"
              name="contacto"
              required
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-umad-blue focus:border-transparent transition"
              placeholder="Ej. Ext. 241 o Celular"
            />
          </div>

          {/* Plantel */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Plantel</label>
            <select
              name="plantel"
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-umad-blue focus:border-transparent transition"
            >
              <option value="UMAD_ZAVALETA">UMAD Zavaleta</option>
              <option value="IMM_ZAVALETA">IMM Zavaleta</option>
              <option value="IMM_CENTRO">IMM Centro</option>
            </select>
          </div>

          {/* Fecha del Evento */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Fecha del Evento</label>
            <input
              type="date"
              name="fechaEvento"
              required
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-umad-blue focus:border-transparent transition"
            />
          </div>

          {/* Lugar del Evento */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Lugar del Evento</label>
            <input
              type="text"
              name="lugar"
              required
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-umad-blue focus:border-transparent transition"
              placeholder="Ej. Auditorio, Sala de Juicios Orales"
            />
          </div>

          {/* Hora de Inicio */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Hora de Inicio</label>
            <input
              type="time"
              name="horaInicio"
              required
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-umad-blue focus:border-transparent transition"
            />
          </div>

          {/* Hora de Término */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Hora de Término</label>
            <input
              type="time"
              name="horaTermino"
              required
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-umad-blue focus:border-transparent transition"
            />
          </div>

          {/* Público Objetivo */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Público Objetivo</label>
            <input
              type="text"
              name="publicoObjetivo"
              required
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-umad-blue focus:border-transparent transition"
              placeholder="Ej. Alumnos de ingenierías, Padres de familia"
            />
          </div>

          {/* Autoridades que asisten */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Autoridades que Asisten</label>
            <input
              type="text"
              name="autoridadesAsisten"
              required
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-umad-blue focus:border-transparent transition"
              placeholder="Ej. Rector, Directores de Facultad"
            />
          </div>

          {/* Descripción del Evento */}
          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-gray-700 mb-1">Descripción del Evento</label>
            <textarea
              name="descripcionEvento"
              required
              rows={3}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-umad-blue focus:border-transparent transition resize-none"
              placeholder="Detalla brevemente de qué trata el evento..."
            />
          </div>

          {/* Objetivo (Lo que desea comunicar) */}
          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-gray-700 mb-1">Objetivo (Lo que desea comunicar)</label>
            <textarea
              name="objetivoComunicar"
              required
              rows={2}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-umad-blue focus:border-transparent transition resize-none"
              placeholder="Ej. Posicionar la carrera, Difundir los logros del área..."
            />
          </div>

          {/* Opciones para Marcar: Material Requerido */}
          <div className="md:col-span-2 bg-slate-50 p-4 rounded-lg border border-gray-200">
            <label className="block text-sm font-bold text-gray-800 mb-3">Material Requerido (Marque las opciones necesarias)</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              
              <label className="flex items-center space-x-2.5 text-sm font-medium text-gray-700 cursor-pointer select-none">
                <input
                  type="checkbox"
                  name="fotografia"
                  checked={formData.materiales.fotografia}
                  onChange={handleCheckboxChange}
                  className="w-4 h-4 text-umad-blue border-gray-300 rounded focus:ring-umad-blue"
                />
                <span>Fotografía</span>
              </label>

              <label className="flex items-center space-x-2.5 text-sm font-medium text-gray-700 cursor-pointer select-none">
                <input
                  type="checkbox"
                  name="notaWeb"
                  checked={formData.materiales.notaWeb}
                  onChange={handleCheckboxChange}
                  className="w-4 h-4 text-umad-blue border-gray-300 rounded focus:ring-umad-blue"
                />
                <span>Nota para Sitio Web</span>
              </label>

              <label className="flex items-center space-x-2.5 text-sm font-medium text-gray-700 cursor-pointer select-none">
                <input
                  type="checkbox"
                  name="banners"
                  checked={formData.materiales.banners}
                  onChange={handleCheckboxChange}
                  className="w-4 h-4 text-umad-blue border-gray-300 rounded focus:ring-umad-blue"
                />
                <span>Banners</span>
              </label>

              <label className="flex items-center space-x-2.5 text-sm font-medium text-gray-700 cursor-pointer select-none">
                <input
                  type="checkbox"
                  name="otros"
                  checked={formData.materiales.otros}
                  onChange={handleCheckboxChange}
                  className="w-4 h-4 text-umad-blue border-gray-300 rounded focus:ring-umad-blue"
                />
                <span>Otros</span>
              </label>

            </div>
          </div>

        </div>

        {/* Botón de Envío */}
        <div className="pt-4 border-t border-gray-100 flex justify-end">
          <button
            type="submit"
            className="px-6 py-2.5 bg-umad-blue text-white font-semibold rounded-lg hover:bg-umad-lightblue shadow-md transition-all duration-200 border-b-4 border-umad-red active:border-b-0 cursor-pointer"
          >
            Enviar Solicitud
          </button>
        </div>
      </form>
    </div>
  );
}