import roomModel from '../models/room.js';
import hotelsModel from '../models/hotels.js';
import roomTypeModel from '../models/roomType.js';

class RoomController {
  async create(req, res) {
    try {
      const { hotelId, roomTypeId } = req.body;

      const hotel = await hotelsModel.getOne(hotelId);
      if (!hotel) {
        return res.status(400).json({ message: 'Hotel not found' });
      }

      const roomType = await roomTypeModel.getOne(roomTypeId);
      if (!roomType) {
        return res.status(400).json({ message: 'Room type not found' });
      }

      if (roomType.hotelId?.toString() !== hotelId.toString()) {
        return res.status(400).json({ message: 'Room type does not belong to the hotel' });
      }
      // validamos si el roomNumber ya existe en la base de datos para el mismo hotel
      const { roomNumber } = req.body;
      if (!roomNumber) return res.status(400).json({ message: 'roomNumber is required' });
      const existing = await roomModel.getByHotelAndNumber(hotelId, roomNumber);
      if (existing) return res.status(400).json({ message: 'Room number already exists in this hotel' });

      const data = await roomModel.create(req.body);
      res.status(201).json(data);
    } catch (e) {
      res.status(500).json({ error: e.message });
    }
  }

  async getAll(req, res) {
    try {
      const data = await roomModel.getAll();
      res.status(200).json(data);
    } catch (e) {
      res.status(500).json({ error: e.message });
    }
  }

  async getOne(req, res) {
    try {
      const { id } = req.params;
        const data = await roomModel.getOne(id);
      if (!data) return res.status(404).json({ message: 'Room does not exist' });
      res.status(200).json(data);
    } catch (e) {
      res.status(500).json({ error: e.message });
    }
  }

  async getByHotel(req, res) {
    try {
      const { hotelId } = req.params;
      const data = await roomModel.getByHotel(hotelId);
      if (!data) return res.status(404).json({ message: 'No rooms found for this hotel' });
      res.status(200).json(data);
    } catch (e) {
      res.status(500).json({ error: e.message });
    }
  }

  async getByRoomType(req, res) {
    try {
      const { roomTypeId } = req.params;
      const data = await roomModel.getByRoomType(roomTypeId);
      if (!data) return res.status(404).json({ message: 'No rooms found for this type' });
      res.status(200).json(data);
    } catch (e) {
      res.status(500).json({ error: e.message });
    }
  }

  async getByRoomNumber(req, res) {
    try {
      const { roomNumber } = req.params;
      const data = await roomModel.getByRoomNumber(roomNumber);
      if (!data) return res.status(404).json({ message: 'Room not found' });
      res.status(200).json(data);
    } catch (e) {
      res.status(500).json({ error: e.message });
    }
  }
}

export default new RoomController();
