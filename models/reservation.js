import mongoose from 'mongoose';
import reservationSchema from '../schemas/reservation.js';

class ReservationModel {
  async create(reservation) {
    return await reservationSchema.create(reservation);
  }

  async getAll() {
    return await reservationSchema.find();
  }

  async getByOne(filter) {
    return await reservationSchema.findOne(filter);
  }

  async getByUser(userId) {
    if (!mongoose.isValidObjectId(userId)) return null;
    return await reservationSchema.find({ userId });
  }

  async getByHotel(hotelId) {
    if (!mongoose.isValidObjectId(hotelId)) return null;
    return await reservationSchema.find({ hotelId });
  }

  async getByRoom(roomId) {
    if (!mongoose.isValidObjectId(roomId)) return null;
    return await reservationSchema.find({ roomId });
  }

  async hasOverlap(roomId, checkIn, checkOut) {
    const ci = new Date(checkIn);
    const co = new Date(checkOut);

    const existing = await reservationSchema.findOne({
      roomId,
      status: 'confirmed',
      checkIn: { $lt: co }, // verifica que la fecha de check-in de la reserva existente sea anterior a la fecha de check-out de la nueva reserva
      checkOut: { $gt: ci },
    });

    return Boolean(existing);
  }

  async updateStatus(id, status) {
    if (!mongoose.isValidObjectId(id)) return null;
    return await reservationSchema.findByIdAndUpdate(id, { status }, { returnDocument: 'after' });
  }
}

export default new ReservationModel();
