import mongoose from 'mongoose';

const roomTypeSchema = new mongoose.Schema(
    {
    hotelId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Hotel',
        required: true
    },
    name: {
        type: String,
        required: true
    },
    capacity: {
        type: Number,
        required: true 
    },
    basePrice: {
        type: Number,
        required: true
    }
    },{timestamps: true}  
);

export default mongoose.model('RoomType', roomTypeSchema);