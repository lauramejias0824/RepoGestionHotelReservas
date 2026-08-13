import mongoose from 'mongoose';
import roomSchema from '../schemas/room.js';
import hotelsModel from './hotels.js';
import roomTypeModel from './roomType.js';

class RoomModel {
  async create(room) {
    return await roomSchema.create(room);
  }

  async getAll() {
    const docs = await roomSchema.find();
    return await this._attachNames(docs);
  }

  async getByHotel(hotelId) {
    if (!mongoose.isValidObjectId(hotelId)) return null;
    const docs = await roomSchema.find({ hotelId });
    return await this._attachNames(docs);
  }

  async getByRoomType(roomTypeId) {
    if (!mongoose.isValidObjectId(roomTypeId)) return null;
    const docs = await roomSchema.find({ roomTypeId });
    return await this._attachNames(docs);
  }

  async getByHotelAndNumber(hotelId, roomNumber) {
    if (!mongoose.isValidObjectId(hotelId)) return null;
    const doc = await roomSchema.findOne({ hotelId, roomNumber });
    return await this._attachName(doc);
  }

  async getByRoomNumber(roomNumber) {
    const doc = await roomSchema.findOne({ roomNumber });
    return await this._attachName(doc);
  }

  async getOne(id) {
    if (!mongoose.isValidObjectId(id)) return null;
    const doc = await roomSchema.findById(id);
    return await this._attachName(doc);
  }

  // agrega hotelName y roomTypeName a un solo documento
  async _attachName(doc) {
    if (!doc) return null;
    const obj = doc.toObject ? doc.toObject() : doc;
    const [hotel, roomType] = await Promise.all([
      obj.hotelId ? hotelsModel.getOne(obj.hotelId) : null,
      obj.roomTypeId ? roomTypeModel.getOne(obj.roomTypeId) : null
    ]);
    obj.hotelName = hotel?.name || null;
    obj.roomTypeName = roomType?.name || null;
    return obj;
  }

  // agrega hotelName y roomTypeName a una lista de documentos, evitando consultas repetidas por id
  async _attachNames(docs) {
    const hotelIds = Array.from(new Set(docs.map(d => d.hotelId && d.hotelId.toString()).filter(Boolean)));
    const roomTypeIds = Array.from(new Set(docs.map(d => d.roomTypeId && d.roomTypeId.toString()).filter(Boolean)));

    const [hotels, roomTypes] = await Promise.all([
      Promise.all(hotelIds.map(id => hotelsModel.getOne(id))),
      Promise.all(roomTypeIds.map(id => roomTypeModel.getOne(id)))
    ]);

    const hotelMap = {};
    hotels.forEach(h => { if (h && h._id) hotelMap[h._id.toString()] = h.name; });

    const roomTypeMap = {};
    roomTypes.forEach(rt => { if (rt && rt._id) roomTypeMap[rt._id.toString()] = rt.name; });

    return docs.map(d => {
      const obj = d && d.toObject ? d.toObject() : d;
      obj.hotelName = hotelMap[obj.hotelId?.toString()] || null;
      obj.roomTypeName = roomTypeMap[obj.roomTypeId?.toString()] || null;
      return obj;
    });
  }
}

export default new RoomModel();
