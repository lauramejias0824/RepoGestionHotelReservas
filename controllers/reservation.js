import reservationModel from '../models/reservation.js';
import hotelsModel from '../models/hotels.js';
import roomModel from '../models/room.js';
import roomTypeModel from '../models/roomType.js';
import usersModel from '../models/users.js';

class ReservationController {
  async create(req, res) {
    try {
      const { userId, hotelId, roomId, checkIn, checkOut, guestCount } = req.body;

      if (!guestCount || guestCount < 1) {
        return res.status(400).json({ message: 'guestCount is required and must be at least 1' });
      }

      const user = await usersModel.getById(userId);
      if (!user) {
        return res.status(400).json({ message: 'User not found' });
      }

      const hotel = await hotelsModel.getOne(hotelId);
      if (!hotel) {
        return res.status(400).json({ message: 'Hotel not found' });
      }

      const room = await roomModel.getOne(roomId);
      if (!room) {
        return res.status(400).json({ message: 'Room not found' });
      }

      if (room.hotelId?.toString() !== hotelId.toString()) {
        return res.status(400).json({ message: 'Room does not belong to the hotel' });
      }

      const roomType = await roomTypeModel.getOne(room.roomTypeId);
      if (!roomType) {
        return res.status(400).json({ message: 'Room type not found' });
      }

      const ci = new Date(checkIn);
      const co = new Date(checkOut);
      if (isNaN(ci.getTime()) || isNaN(co.getTime()) || ci >= co) {
        return res.status(400).json({ message: 'checkIn and checkOut must be valid dates and checkIn must be before checkOut' });
      }

      const nights = Math.ceil((co - ci) / (1000 * 60 * 60 * 24));
      const total_price = Number((roomType.basePrice * nights).toFixed(2)); // Redondea a dos decimales

      const overlap = await reservationModel.hasOverlap(roomId, ci, co);
      if (overlap) {
        return res.status(400).json({ message: 'Room is not available for the selected dates' });
      }

      const reservation = {
        userId,
        hotelId,
        roomId,
        checkIn: ci,
        checkOut: co,
        guestCount,
      };

      const data = await reservationModel.create(reservation);
      return res.status(201).json({
        id: data._id,
        status: 'confirmed',
        nights,
        total_price,
      });
    } catch (e) {
      res.status(500).json({ error: e.message });
    }
  }

  async getAll(req, res) {
    try {
      const data = await reservationModel.getAll();
      res.status(200).json(data);
    } catch (e) {
      res.status(500).json({ error: e.message });
    }
  }
  
  async getOne(req, res) {    
    try {
      const { id } = req.params;
      const data = await reservationModel.getByOne({ _id: id });
      if (!data) return res.status(404).json({ message: 'Reservation not found' });
      res.status(200).json(data);
    } catch (e) {
      res.status(500).json({ error: e.message });
    }
  }

  async getByUser(req, res) {
    try {
      const { userId } = req.params;
      const data = await reservationModel.getByUser(userId);
      if (!data) return res.status(404).json({ message: 'No reservations found for this user' });
      res.status(200).json(data);
    } catch (e) {
      res.status(500).json({ error: e.message });
    }
  }

  async cancel(req, res) {
    try {
      const { id } = req.params;
      const reservation = await reservationModel.getByOne({ _id: id });
      if (!reservation) return res.status(404).json({ message: 'Reservation not found' });
      if (reservation.status === 'cancelled') {
        return res.status(400).json({ message: 'Reservation is already cancelled' });
      }

      const updated = await reservationModel.updateStatus(id, 'cancelled');
      return res.status(200).json({ id: updated._id, status: updated.status });
    } catch (e) {
      res.status(500).json({ error: e.message });
    }
  }

}

export default new ReservationController();
