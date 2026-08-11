import mongoose from 'mongoose';
import roomSchema from '../schemas/room.js';

class RoomModel {
  async create(room) {
    return await roomSchema.create(room);
  }

  async getAll() {
    return await roomSchema.find();
  }

  async getByHotel(hotelId) {
    if (!mongoose.isValidObjectId(hotelId)) return null;
    return await roomSchema.find({ hotelId });
  }

  async getByRoomType(roomTypeId) {
    if (!mongoose.isValidObjectId(roomTypeId)) return null;
    return await roomSchema.find({ roomTypeId });
  }

  async getByHotelAndNumber(hotelId, roomNumber) {
    if (!mongoose.isValidObjectId(hotelId)) return null;
    return await roomSchema.findOne({ hotelId, roomNumber });
  }

  async getByRoomNumber(roomNumber) {
    return await roomSchema.findOne({ roomNumber });
  }

  async getOne(id) {
    if (!mongoose.isValidObjectId(id)) return null;
    return await roomSchema.findById(id);
  }
}

export default new RoomModel();
