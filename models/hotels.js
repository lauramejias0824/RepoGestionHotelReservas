import mongoose from 'mongoose';
import hotelsSchema from '../schemas/hotels.js';

class HotelsModel {
    async create(hotel) {
        return await hotelsSchema.create(hotel);
    }

    async getAll() {
        return await hotelsSchema.find();
    }

    async getOne(filter) {
         if (!mongoose.isValidObjectId(filter)) return null;
        return await hotelsSchema.findById(filter);
    }

     async update(id, hotel){
        return await hotelsSchema.findByIdAndUpdate({_id: new mongoose.Types.ObjectId(id)}, { $set: hotel }, {  returnDocument: 'after', runValidators: true, context: 'query' });
        
    }

 }
 
export default new HotelsModel();