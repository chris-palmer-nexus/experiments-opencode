import { Router, Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { db } from '../data';
import { CreateBookingBody, Booking } from '../types';
import { calculateNights, calculateTotalPrice } from '../utils/helpers';

const router = Router();

router.get('/', (_req: Request, res: Response) => {
  res.json(db.bookings);
});

router.post('/', (req: Request<unknown, unknown, CreateBookingBody>, res: Response) => {
  const { requestId, supplierId, customerId, roomId, checkIn, checkOut, numberOfRooms } = req.body;

  const supplier = db.getSupplier(supplierId);
  const customer = db.getCustomer(customerId);
  const room = supplier?.rooms.find(r => r.id === roomId);

  if (!supplier || !customer || !room) {
    return res.status(404).json({ error: 'Invalid data: supplier, customer, or room not found' });
  }

  const nights = calculateNights(checkIn, checkOut);
  const totalPrice = calculateTotalPrice(room.pricePerNight, numberOfRooms, nights);

  const booking: Booking = {
    id: 'book_' + uuidv4().slice(0, 8),
    requestId,
    supplierId,
    customerId,
    supplierName: supplier.name,
    customerName: customer.name,
    roomId,
    roomType: room.type,
    bedType: room.bedType,
    checkIn,
    checkOut,
    numberOfRooms,
    totalPrice,
    status: 'confirmed',
    createdAt: new Date().toISOString()
  };

  db.addBooking(booking);

  const roomIdx = supplier.rooms.findIndex(r => r.id === roomId);
  supplier.rooms[roomIdx].available -= numberOfRooms;

  res.status(201).json(booking);
});

export default router;
