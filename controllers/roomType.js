import roomTypeModel from '../models/roomType.js';

class RoomTypeController {
    
    async create(req, res) {
        try{
            const data = await roomTypeModel.create(req.body);
            res.status(201).json(data);
        }catch(e){
            res.status(500).send(e);
        }
    }

    async getAll(req, res) {
        try{
            const data = await roomTypeModel.getAll();
            res.status(200).json(data);
        }catch(e){
            res.status(500).send(e);
        }
    }

    async getOne(req, res) {
        try{
            const { id } = req.params;
            const data = await roomTypeModel.getOne(id);
            if(!data) return res.status(404).json({ message: 'Room type does not exist' });
            res.status(200).json(data);
        }catch(e){
            res.status(500).send(e);
        }
    }

    async getByHotel(req, res) {
        try{
            const { hotelId } = req.params;
            const data = await roomTypeModel.getByHotel(hotelId);
            if(!data) return res.status(404).json({ message: 'No room types found for this hotel' });
            res.status(200).json(data);
        }catch(e){
            res.status(500).send(e);
        }
    }
}
export default new RoomTypeController();