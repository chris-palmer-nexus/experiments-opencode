"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const uuid_1 = require("uuid");
const data_1 = require("../data");
const helpers_1 = require("../utils/helpers");
const router = (0, express_1.Router)();
router.get('/', (_req, res) => {
    res.json(data_1.db.bookings);
});
router.post('/', (req, res) => {
    const { requestId, supplierId, customerId, roomId, checkIn, checkOut, numberOfRooms } = req.body;
    const supplier = data_1.db.getSupplier(supplierId);
    const customer = data_1.db.getCustomer(customerId);
    const room = supplier?.rooms.find(r => r.id === roomId);
    if (!supplier || !customer || !room) {
        return res.status(404).json({ error: 'Invalid data: supplier, customer, or room not found' });
    }
    const nights = (0, helpers_1.calculateNights)(checkIn, checkOut);
    const totalPrice = (0, helpers_1.calculateTotalPrice)(room.pricePerNight, numberOfRooms, nights);
    const booking = {
        id: 'book_' + (0, uuid_1.v4)().slice(0, 8),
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
    data_1.db.addBooking(booking);
    const roomIdx = supplier.rooms.findIndex(r => r.id === roomId);
    supplier.rooms[roomIdx].available -= numberOfRooms;
    res.status(201).json(booking);
});
exports.default = router;
//# sourceMappingURL=bookings.js.map