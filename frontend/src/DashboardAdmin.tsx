import React, { useState, useEffect } from 'react';
import { api } from './api';

interface Solicitud {
  id: number;
  nombreEvento: string;
  responsable: string;
  correoResponsable: string;
  areaDepartamento: string;
  plantel: string;
  fechaEvento: string;
  lugar: string;
  estado: string;
  materiales?: {
    fotografia: boolean;
    notaWeb: boolean;
    banners: boolean;
    otros: boolean;
  };
}

export default function DashboardAdmin() {
  const [solicitudes, setSolicitudes] = useState<Solicitud[]>([]);
  const [loading, setLoading] = useState(true);
  const [notificacionApi, setNotificacionApi] = useState<string | null>(null);

  // 1️⃣ FUNCIÓN DE FLECHA ANCLA (Declarada arriba para evitar errores de orden)
  const cargarSolicitudes = async () => {
    try {
      const datos = await api.getSolicitudes();
      setSolicitudes(datos);
    } catch (error) {
      console.error("Error al jalar datos del backend:", error);
    } finally {
      setLoading(false);
    }
  };

  // 2️⃣ CONTROL DE INTERVALO EN SEGUNDO PLANO (Corregido para evitar renders en cascada)
  useEffect(() => {
    const inicializarPanel = async () => {
      await cargarSolicitudes();
    };
    
    inicializarPanel();

    const intervalo = setInterval(() => {
      cargarSolicitudes();
    }, 5000);

    return () => clearInterval(intervalo);
  }, []);

  // Función para cambiar el estado de los eventos
  async function cambiarEstado(id: number, nuevoEstado: 'APROBADO' | 'RECHAZADO' | 'CANCELADO', nombreEv: string, correo: string) {
    try {
      await api.actualizarEstado(id, nuevoEstado);
      await cargarSolicitudes();

      if (nuevoEstado === 'APROBADO') {
        setNotificacionApi(`📅 Google Calendar: Evento "${nombreEv}" agendado. Invitación enviada a Helacio y a ${correo} con recordatorios automáticos (24h antes).`);
      } else if (nuevoEstado === 'CANCELADO') {
        setNotificacionApi(`🔴 Google Calendar: Evento "${nombreEv}" eliminado del calendario. Notificación de cancelación enviada a ${correo}.`);
      }

      setTimeout(() => setNotificacionApi(null), 7000);
    } catch (error) {
      console.error("Error al actualizar el estado en el backend:", error);
      alert("❌ No se pudo conectar con el servidor para actualizar el estado.");
    }
  }

  // Métricas rápidas para las tarjetas principales
  const totales = solicitudes.length;
  const pendientes = solicitudes.filter(s => s.estado === 'PENDIENTE').length;
  const aprobadas = solicitudes.filter(s => s.estado === 'APROBADO').length;

  if (loading) {
    return (
      <div className="text-center py-20">
        <p className="text-umad-blue font-bold animate-pulse text-lg">🐯 Cargando panel de TigreTrack...</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto my-8 px-4">
      {/* Encabezado */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b pb-6 mb-6 border-gray-200">
        <div>
          <h1 className="text-3xl font-extrabold text-umad-blue">Panel de Administración</h1>
          <p className="text-gray-500 font-medium mt-1">Control de coberturas e integración con Google Calendar — Helacio</p>
        </div>
        <div className="mt-4 md:mt-0 px-4 py-2 bg-gray-100 rounded-lg text-sm font-semibold text-gray-700 border border-gray-200">
          Rol: <span className="text-umad-blue">Administrador</span>
        </div>
      </div>

      {/* Alerta de Simulación de Google Calendar */}
      {notificacionApi && (
        <div className="p-4 mb-6 rounded-lg text-sm font-semibold bg-blue-50 text-blue-800 border border-blue-200 shadow-sm animate-pulse">
          {notificacionApi}
        </div>
      )}

      {/* Tarjetas de Métricas Principales */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-gray-400">
          <p className="text-sm font-bold text-gray-500 uppercase tracking-wider">Total Solicitudes</p>
          <p className="text-3xl font-black text-gray-800 mt-1">{totales}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-amber-500">
          <p className="text-sm font-bold text-amber-600 uppercase tracking-wider">Por Revisar</p>
          <p className="text-3xl font-black text-amber-700 mt-1">{pendientes}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-emerald-500">
          <p className="text-sm font-bold text-emerald-600 uppercase tracking-wider">Aprobadas</p>
          <p className="text-3xl font-black text-emerald-700 mt-1">{aprobadas}</p>
        </div>
      </div>

      {/* 📊 SECCIÓN DE ESTADÍSTICAS AVANZADAS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        
        {/* Tarjeta: Desglose de Materiales Solicitados */}
        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
          <h3 className="font-bold text-gray-700 text-base mb-4 flex items-center gap-2">
            📢 Coberturas Requeridas por el Personal
          </h3>
          <div className="space-y-3.5">
            {[
              { 
                nombre: 'Fotografía', 
                amount: solicitudes.filter(s => s.materiales?.fotografia).length 
              },
              { 
                nombre: 'Nota para Sitio Web', 
                amount: solicitudes.filter(s => s.materiales?.notaWeb).length 
              },
              { 
                nombre: 'Banners Publicitarios', 
                amount: solicitudes.filter(s => s.materiales?.banners).length 
              },
              { 
                nombre: 'Otros Materiales', 
                amount: solicitudes.filter(s => s.materiales?.otros).length 
              },
            ].map((material) => {
              const porcentaje = totales > 0 ? Math.round((material.amount / totales) * 100) : 0;
              return (
                <div key={material.nombre}>
                  <div className="flex justify-between text-xs font-semibold text-gray-600 mb-1">
                    <span>{material.nombre}</span>
                    <span className="text-umad-blue">{material.amount} sol. ({porcentaje}%)</span>
                  </div>
                  <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                    <div 
                      className="bg-umad-blue h-full transition-all duration-500" 
                      style={{ width: `${porcentaje}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Tarjeta: Distribución por Plantel y Eficiencia */}
        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-gray-700 text-base mb-4 flex items-center gap-2">
              🏫 Solicitudes por Campus / Plantel
            </h3>
            <div className="space-y-3">
              {[
                { label: 'UMAD Zavaleta', llave: 'UMAD_ZAVALETA' },
                { label: 'IMM Zavaleta', llave: 'IMM_ZAVALETA' },
                { label: 'IMM Centro', llave: 'IMM_CENTRO' }
              ].map((plantel) => {
                const totalPlantel = solicitudes.filter(s => s.plantel === plantel.llave).length;
                const porcentajePlantel = totales > 0 ? Math.round((totalPlantel / totales) * 100) : 0;
                return (
                  <div key={plantel.llave} className="flex items-center justify-between text-sm border-b border-gray-50 pb-2">
                    <span className="text-gray-600 font-medium">{plantel.label}</span>
                    <span className="font-bold text-gray-800 bg-gray-100 px-2.5 py-0.5 rounded-full text-xs">
                      {totalPlantel} ({porcentajePlantel}%)
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Tasa de Eficiencia de Helacio */}
          <div className="mt-4 pt-4 border-t border-gray-100 bg-slate-50 p-3 rounded-lg flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-gray-500 uppercase">Tasa de Eficiencia de Helacio</p>
              <p className="text-xs text-gray-400 mt-0.5">Porcentaje de eventos procesados y resueltos</p>
            </div>
            <p className="text-2xl font-black text-emerald-600">
              {totales > 0 ? Math.round(((totales - pendientes) / totales) * 100) : 0}%
            </p>
          </div>

        </div>
      </div>

      {/* Tabla Principal */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 bg-gray-50 border-b border-gray-100">
          <h2 className="font-bold text-gray-700 text-lg">Solicitudes de Eventos Recientes (Desde Servidor Express)</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-100 text-gray-600 uppercase text-xs font-bold tracking-wider border-b border-gray-200">
                <th className="px-6 py-3">Evento / Organizador</th>
                <th className="px-6 py-3">Área y Plantel</th>
                <th className="px-6 py-3">Fecha y Lugar</th>
                <th className="px-6 py-3 text-center">Estado</th>
                <th className="px-6 py-3 text-right">Acciones de Helacio</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm">
              {solicitudes.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-10 text-center text-gray-400 font-medium italic">
                    No hay solicitudes registradas en el servidor de TigreTrack.
                  </td>
                </tr>
              ) : (
                solicitudes.map((sol) => (
                  <tr key={sol.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="px-6 py-4">
                      <p className="font-bold text-gray-900">{sol.nombreEvento}</p>
                      <p className="text-gray-500 text-xs mt-0.5">Resp: {sol.responsable}</p>
                      <p className="text-umad-blue text-xs font-medium">{sol.correoResponsable || 'angel.fong@umad.edu.mx'}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-gray-800 font-medium">{sol.areaDepartamento}</p>
                      <p className="text-gray-400 text-xs font-semibold">{sol.plantel ? sol.plantel.replace('_', ' ') : ''}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-gray-800 font-medium">{sol.fechaEvento}</p>
                      <p className="text-gray-400 text-xs">{sol.lugar}</p>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`px-3 py-1.5 rounded-full text-xs font-bold tracking-wide ${
                        sol.estado === 'PENDIENTE' ? 'bg-amber-50 text-amber-700 border border-amber-200' :
                        sol.estado === 'APROBADO' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                        'bg-rose-50 text-rose-700 border border-rose-200'
                      }`}>
                        {sol.estado}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right space-x-2 whitespace-nowrap">
                      {sol.estado === 'PENDIENTE' ? (
                        <>
                          <button
                            onClick={() => cambiarEstado(sol.id, 'APROBADO', sol.nombreEvento, sol.correoResponsable || 'angel.fong@umad.edu.mx')}
                            className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-md shadow-sm transition text-xs cursor-pointer"
                          >
                            Aceptar
                          </button>
                          <button
                            onClick={() => cambiarEstado(sol.id, 'RECHAZADO', sol.nombreEvento, sol.correoResponsable || 'angel.fong@umad.edu.mx')}
                            className="px-3 py-1.5 bg-umad-red hover:bg-red-700 text-white font-bold rounded-md shadow-sm transition text-xs cursor-pointer"
                          >
                            Rechazar
                          </button>
                        </>
                      ) : sol.estado === 'APROBADO' ? (
                        <button
                          onClick={() => cambiarEstado(sol.id, 'CANCELADO', sol.nombreEvento, sol.correoResponsable || 'angel.fong@umad.edu.mx')}
                          className="px-3 py-1.5 bg-gray-600 hover:bg-gray-700 text-white font-semibold rounded-md shadow-sm transition text-xs cursor-pointer"
                        >
                          🚫 Cancelar Evento
                        </button>
                      ) : (
                        <span className="text-gray-400 text-xs italic font-medium pr-2">Rechazado definitivamente</span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}