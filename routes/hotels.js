import express from 'express';
import hotelsController from '../controllers/hotels.js';
import { verifyToken } from '../helpers/authentication.js';
import { validateAvailability } from '../validators/availability.js';

const router = express.Router();

router.post('/register', verifyToken, hotelsController.create);
router.get('/', hotelsController.getAll);
router.get('/with-room-types/:id', hotelsController.getHotelWithRoomTypes);
router.get('/:id/availability', validateAvailability, hotelsController.getAvailability);
router.get('/:id', hotelsController.getOne);
router.put('/:id', verifyToken, hotelsController.update);

export default router;