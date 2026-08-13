import mongoose from 'mongoose';
import roomTypeSchema from '../schemas/roomType.js';
import hotelsModel from './hotels.js';

class RoomTypeModel {

    async create(roomType) {
        return await roomTypeSchema.create(roomType);
    }

    async getAll() {
        const docs = await roomTypeSchema.find();
        // obtener hotel names en paralelo por id único
        const hotelIds = Array.from(new Set(docs.map(d => d.hotelId && d.hotelId.toString()).filter(Boolean)));
        const hotels = await Promise.all(hotelIds.map(id => hotelsModel.getOne(id)));
        const hotelMap = {};
        hotels.forEach(h => { if (h && h._id) hotelMap[h._id.toString()] = h.name; });
        return docs.map(d => {
            const obj = d && d.toObject ? d.toObject() : d;
            obj.hotelName = hotelMap[obj.hotelId?.toString()] || null;
            return obj;
        });
    }

    async getOne(id) {
        if (!mongoose.isValidObjectId(id)) return null;
        const doc = await roomTypeSchema.findById(id);
        if (!doc) return null;
        const obj = doc && doc.toObject ? doc.toObject() : doc;
        if (obj.hotelId) {
            const hotel = await hotelsModel.getOne(obj.hotelId);
            obj.hotelName = hotel?.name || null;
        } else {
            obj.hotelName = null;
        }
        return obj;
    }

    async getByHotel(hotelId) {
        if (!mongoose.isValidObjectId(hotelId)) return null;
        const docs = await roomTypeSchema.find({ hotelId });
        const hotel = await hotelsModel.getOne(hotelId);
        const hotelName = hotel?.name || null;
        return docs.map(d => {
            const obj = d && d.toObject ? d.toObject() : d;
            obj.hotelName = hotelName;
            return obj;
        });
    }
}

export default new RoomTypeModel();