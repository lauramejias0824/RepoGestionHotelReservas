import express from 'express';
import roomController from '../controllers/room.js';

const router = express.Router();

router.post('/', roomController.create);
router.get('/', roomController.getAll);
router.get('/:id', roomController.getOne);
router.get('/hotel/:hotelId', roomController.getByHotel);
router.get('/type/:roomTypeId', roomController.getByRoomType);
router.get('/number/:roomNumber', roomController.getByRoomNumber);

export default router;
