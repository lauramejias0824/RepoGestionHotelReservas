import express from 'express';
import roomTypeController from '../controllers/roomType.js';

const route = express.Router();

route.post('/', roomTypeController.create);
route.get('/', roomTypeController.getAll);
route.get('/hotel/:hotelId', roomTypeController.getByHotel);
route.get('/:id', roomTypeController.getOne);

export default route;