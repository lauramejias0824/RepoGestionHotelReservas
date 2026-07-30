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
      required: true,
      unique: true
    },
    status: {
      type: String,
      enum: ['available','maintenance'],
      default: 'available'
    }
  },
  { timestamps: true }
);

export default mongoose.model('Room', roomSchema);
