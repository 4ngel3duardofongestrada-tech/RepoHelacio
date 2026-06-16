import { Request, Response, Router } from 'express';

const router = Router();

// Interfaz para que TypeScript entienda perfectamente la estructura de los datos
interface Solicitud {
  id: number;
  nombreEvento: string;
  responsable: string;
  correoResponsable: string;
  areaDepartamento: string;
  contacto: string;
  plantel: string;
  fechaEvento: string;
  lugar: string;
  horaInicio: string;
  horaTermino: string;
  publicoObjetivo: string;
  autoridadesAsisten: string;
  descripcionEvento: string;
  objetivoComunicar: string;
  materiales: {
    fotografia: boolean;
    notaWeb: boolean;
    banners: boolean;
    otros: boolean;
  };
  estado: string;
  fechaEnvio: string;
}

// Base de datos temporal en memoria tipada correctamente
let solicitudesDB: Solicitud[] = [
  {
    id: 1,
    nombreEvento: 'Conferencias de Ingeniería de Software',
    responsable: 'Angel Eduardo Fong Estrada',
    correoResponsable: 'angel.fong@umad.edu.mx',
    areaDepartamento: 'Ingeniería',
    contacto: 'Ext. 450',
    plantel: 'UMAD_ZAVALETA',
    fechaEvento: '2026-06-25',
    lugar: 'Auditorio Principal',
    horaInicio: '10:00',
    horaTermino: '12:00',
    publicoObjetivo: 'Alumnos de Ingeniería',
    autoridadesAsisten: 'Director de Facultad',
    descripcionEvento: 'Conferencias magistrales sobre arquitectura de software y desarrollo web.',
    objetivoComunicar: 'Impulsar el desarrollo tecnológico y las buenas prácticas de programación.',
    materiales: { fotografia: true, notaWeb: true, banners: false, otros: false },
    estado: 'PENDIENTE',
    fechaEnvio: '2026-06-15'
  }
];

// 1. GET: Obtener todas las solicitudes para el panel de Helacio
router.get('/', (req: Request, res: Response) => {
  res.json(solicitudesDB);
});

// 2. POST: Recibir una nueva solicitud desde el formulario del alumno
router.post('/', (req: Request, res: Response) => {
  try {
    const nuevaSolicitud: Solicitud = {
      id: solicitudesDB.length + 1,
      nombreEvento: req.body.nombreEvento || '',
      responsable: req.body.responsable || '',
      correoResponsable: req.body.correoResponsable || '',
      areaDepartamento: req.body.areaDepartamento || '',
      contacto: req.body.contacto || '',
      plantel: req.body.plantel || 'UMAD_ZAVALETA',
      fechaEvento: req.body.fechaEvento || '',
      lugar: req.body.lugar || '',
      horaInicio: req.body.horaInicio || '',
      horaTermino: req.body.horaTermino || '',
      publicoObjetivo: req.body.publicoObjetivo || '',
      autoridadesAsisten: req.body.autoridadesAsisten || '',
      descripcionEvento: req.body.descripcionEvento || '',
      objetivoComunicar: req.body.objetivoComunicar || '',
      materiales: req.body.materiales || { fotografia: false, notaWeb: false, banners: false, otros: false },
      estado: 'PENDIENTE',
      fechaEnvio: new Date().toISOString().split('T')[0]
    };

    solicitudesDB.push(nuevaSolicitud);

    console.log("=== 📥 Nueva Solicitud Recibida en TigreTrack ===");
    console.log(`Evento: ${nuevaSolicitud.nombreEvento} | Creado por: ${nuevaSolicitud.responsable}`);
    
    res.status(201).json({ success: true, datos: nuevaSolicitud });
  } catch (error) {
    res.status(500).json({ success: false, mensaje: 'Error al registrar el evento' });
  }
});

// 3. PUT: Cambiar estado (Aceptar/Rechazar/Cancelar) y simular Google Calendar
router.put('/:id', (req: Request, res: Response) => {
  const idParam = req.params.id;
  const { estado } = req.body;

  // Convertimos de forma totalmente segura para que TypeScript no tire líneas rojas
  const idBuscar = idParam ? parseInt(idParam.toString(), 10) : 0;
  const solicitud = solicitudesDB.find(s => s.id === idBuscar);

  if (!solicitud) {
    return res.status(404).json({ success: false, mensaje: 'Solicitud no encontrada' });
  }

  solicitud.estado = estado;

  console.log(`=== 🔄 Estado Actualizado por Helacio ===`);
  console.log(`ID: ${idBuscar} | Nuevo Estado: ${estado}`);
  
  if (estado === 'APROBADO') {
    console.log(`📅 Google Calendar API: Agendando evento automático. Invitaciones de recordatorio enviadas a Helacio y a ${solicitud.correoResponsable}`);
  } else if (estado === 'CANCELADO') {
    console.log(`🔴 Google Calendar API: Evento eliminado. Notificación de cancelación enviada a ${solicitud.correoResponsable}`);
  }

  res.json({ success: true, datos: solicitud });
});

export default router;