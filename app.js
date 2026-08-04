import 'dotenv/config';
import express from 'express';
import usersRoutes from './routes/users.js';
import hotelsRoutes from './routes/hotels.js';
import roomTypeRoutes from './routes/roomType.js';
import roomsRoutes from './routes/room.js';
import reservationsRoutes from './routes/reservation.js';
import dbClient from './config/dbClient.js';

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Hotel API is running' });
});

app.use('/users', usersRoutes); // Usa las rutas de usuarios
app.use('/hotels', hotelsRoutes); // Usa las rutas de hoteles
app.use('/room-types', roomTypeRoutes); // Usa las rutas de tipos de habitación
app.use('/rooms', roomsRoutes); // Usa las rutas de habitaciones
app.use('/reservations', reservationsRoutes); // Usa las rutas de reservas

// Conexión a la base de datos


const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server active on port ${PORT}`);
});

process.on('SIGINT', async () => {
  console.log('Closing application...');
  await dbClient.disconnectDatabase();
  process.exit(0);
});
