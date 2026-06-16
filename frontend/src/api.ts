import axios from 'axios';

const API_URL = 'http://localhost:3000/api/solicitudes';

export const api = {
  // Jalar todas las solicitudes del backend (Para Helacio)
  getSolicitudes: async () => {
    const response = await axios.get(API_URL);
    return response.data;
  },

  // Mandar la nueva solicitud del formulario al backend
  crearSolicitud: async (datos: Record<string, unknown>) => {
    const response = await axios.post(API_URL, datos);
    return response.data;
  },

  // Actualizar el estado de una solicitud (Aprobar/Rechazar/Cancelar)
  actualizarEstado: async (id: number, estado: 'APROBADO' | 'RECHAZADO' | 'CANCELADO') => {
    const response = await axios.put(`${API_URL}/${id}`, { estado });
    return response.data;
  }
};