import hotelsModel from '../models/hotels.js';
import roomTypeModel from '../models/roomType.js';

class HotelController {

    async create(req, res) {
        try {
            const data = await hotelsModel.create(req.body);
            res.status(201).json(data);
        } catch (e) {
            res.status(500).send(e);
        }    
    }
    
    async getAll(req, res) {
        try {
            const data = await hotelsModel.getAll();
            res.status(200).json(data);
        } catch (e) {
            res.status(500).send(e);
        }
    }

    async getOne(req, res) {
        try {
            const { id } = req.params;
            const data = await hotelsModel.getOne(id);
            if (!data) return res.status(404).json({ message: 'Hotel no existe' });
            res.status(200).json(data);
        } catch (e) {
            res.status(500).send(e);
        }
    }

    async getHotelWithRoomTypes(req, res) {
        try {
            const { id } = req.params;
            const hotel = await hotelsModel.getOne(id);
            if (!hotel) return res.status(404).json({ message: 'Hotel no existe' });

            const roomTypes = await roomTypeModel.getByHotel(id);
            res.status(200).json({ hotel, roomTypes });
        } catch (e) {
            res.status(500).send(e);
        }
    }

    async update(req, res) {
        try{
            const { id } = req.params;
            const updated = await hotelsModel.update(id, req.body);
            if (!updated) return res.status(404).json({ message: 'Hotel no existe' });
            res.status(200).json({ message: 'Hotel actualizado exitosamente', body: updated });
        } catch (e) {
            res.status(500).send(e);
        }
    }

}
export default new HotelController();