import express from 'express';
import cors from 'cors';
import solicitudesRouter from './solicitudes.js';


const app = express();
const PORT = 3000;

// Habilitamos CORS para conectar con el frontend y lectura de JSON
app.use(cors());
app.use(express.json());

// Montamos las rutas bajo el prefijo /api/solicitudes
app.use('/api/solicitudes', solicitudesRouter);

app.get('/', (req, res) => {
  res.send('🚀 Servidor de TigreTrack corriendo en el puerto 3000');
});

app.listen(PORT, () => {
  console.log(`====================================================`);
  console.log(`  🐯 Servidor TigreTrack activo en http://localhost:${PORT}`);
  console.log(`====================================================`);
});