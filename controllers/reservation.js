import reservationModel from '../models/reservation.js';
import hotelsModel from '../models/hotels.js';
import roomModel from '../models/room.js';
import usersModel from '../models/users.js';

class ReservationController {
  async create(req, res) {
    try {
      const { userId, hotelId, roomId, checkIn, checkOut } = req.body;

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

      const data = await reservationModel.create(req.body);
      res.status(201).json(data);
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

  async getByHotel(req, res) {
    try {
      const { hotelId } = req.params;
      const data = await reservationModel.getByHotel(hotelId);
      if (!data) return res.status(404).json({ message: 'No reservations found for this hotel' });
      res.status(200).json(data);
    } catch (e) {
      res.status(500).json({ error: e.message });
    }
  }

  async getByRoom(req, res) {
    try {
      const { roomId } = req.params;
      const data = await reservationModel.getByRoom(roomId);
      if (!data) return res.status(404).json({ message: 'No reservations found for this room' });
      res.status(200).json(data);
    } catch (e) {
      res.status(500).json({ error: e.message });
    }
  }
}

export default new ReservationController();
