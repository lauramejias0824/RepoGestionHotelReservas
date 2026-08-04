import express from 'express';
import reservationController from '../controllers/reservation.js';

const router = express.Router();

router.post('/', reservationController.create);
router.get('/', reservationController.getAll);
router.get('/:id', reservationController.getOne);
router.get('/user/:userId', reservationController.getByUser);
router.get('/hotel/:hotelId', reservationController.getByHotel);
router.get('/room/:roomId', reservationController.getByRoom);

export default router;
