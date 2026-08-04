import hotelsModel from '../models/hotels.js';
import roomTypeModel from '../models/roomType.js';
import roomModel from '../models/room.js';
import reservationModel from '../models/reservation.js';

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

    async getAvailability(req, res) {
        try {
            const { id } = req.params;
            const { checkIn, checkOut, guestsCount } = req.availability;
            const hotel = await hotelsModel.getOne(id);
            if (!hotel) return res.status(404).json({ message: 'Hotel no existe' });

            const rooms = await roomModel.getByHotel(id) || [];
            const roomTypes = await roomTypeModel.getByHotel(id) || [];
            const roomTypeMap = roomTypes.reduce((map, rt) => {
                map[rt._id.toString()] = rt;
                return map;
            }, {});

            const ci = new Date(checkIn);
            const co = new Date(checkOut);
            if (ci >= co) return res.status(400).json({ message: 'checkIn must be before checkOut' });

            const nights = Math.ceil((co - ci) / (1000 * 60 * 60 * 24)); // Calcula la cantidad de noches entre checkIn y (1000 * 60 * 60 * 24) convierte la resta en medida de días
            const available = [];

            for (const room of rooms) {
                if (room.status === 'maintenance') continue;
                const rt = roomTypeMap[room.roomTypeId?.toString()];
                if (!rt || rt.capacity < guestsCount) continue;
                const overlap = await reservationModel.hasOverlap(room._id, ci, co);
                if (overlap) continue;

                available.push({
                    room_id: room._id,
                    room_number: room.roomNumber,
                    room_type: rt.name,
                    capacity: rt.capacity,
                    price_per_night: rt.basePrice,
                    total_price: rt.basePrice * nights,
                });
            }

            res.status(200).json(available);
        } catch (e) {
            res.status(500).send(e.message || e);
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