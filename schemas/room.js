import mongoose from 'mongoose';

const roomSchema = new mongoose.Schema(
  {
    hotelId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Hotel',
      required: true
    },
    roomTypeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'RoomType',
      required: true
    },
    roomNumber: {
      type: String,
      required: true
    },
    status: {
      type: String,
      enum: ['available','maintenance'],
      default: 'available'
    }
  },
  { timestamps: true }
);

roomSchema.index({ hotelId: 1, roomNumber: 1 }, { unique: true }); // Asegura que no haya duplicados de roomNumber dentro del mismo hotel

export default mongoose.model('Room', roomSchema);
