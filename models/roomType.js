import mongoose from 'mongoose';
import roomTypeSchema from '../schemas/roomType.js';

class RoomTypeModel {

    async create(roomType) {
        return await roomTypeSchema.create(roomType);
    }

    async getAll() {
        return await roomTypeSchema.find();
    }

    async getOne(id) {
        if (!mongoose.isValidObjectId(id)) return null;
        return await roomTypeSchema.findById(id);
    }

    async getByHotel(hotelId) {
        if (!mongoose.isValidObjectId(hotelId)) return null;
        return await roomTypeSchema.find({ hotelId });
    }
}

export default new RoomTypeModel();