import express from 'express';
import reservationController from '../controllers/reservation.js';

const router = express.Router();

router.post('/', reservationController.create);
router.get('/', reservationController.getAll);
router.get('/:id', reservationController.getOne);
router.post('/:id/cancel', reservationController.cancel);
router.get('/user/:userId', reservationController.getByUser);

export default router;
