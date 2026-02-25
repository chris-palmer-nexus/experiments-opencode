"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const data_1 = require("../data");
const helpers_1 = require("../utils/helpers");
const router = (0, express_1.Router)();
router.get('/', (_req, res) => {
    const bookings = data_1.db.bookings;
    const suppliers = data_1.db.suppliers;
    const totalBookings = bookings.length;
    const totalRevenue = bookings.reduce((sum, b) => sum + b.totalPrice, 0);
    const bookingsByCity = {};
    bookings.forEach(b => {
        const supplier = suppliers.find(s => s.id === b.supplierId);
        const city = supplier ? supplier.location.city : 'Unknown';
        if (!bookingsByCity[city]) {
            bookingsByCity[city] = { count: 0, revenue: 0 };
        }
        bookingsByCity[city].count++;
        bookingsByCity[city].revenue += b.totalPrice;
    });
    const hotelPerformance = {};
    bookings.forEach(b => {
        if (!hotelPerformance[b.supplierName]) {
            hotelPerformance[b.supplierName] = { bookings: 0, revenue: 0, supplierId: b.supplierId };
        }
        hotelPerformance[b.supplierName].bookings++;
        hotelPerformance[b.supplierName].revenue += b.totalPrice;
    });
    const bestHotelEntry = Object.entries(hotelPerformance)
        .sort((a, b) => b[1].revenue - a[1].revenue)[0];
    const roomPerformance = {};
    bookings.forEach(b => {
        if (!roomPerformance[b.roomType]) {
            roomPerformance[b.roomType] = { count: 0, revenue: 0 };
        }
        roomPerformance[b.roomType].count++;
        roomPerformance[b.roomType].revenue += b.totalPrice;
    });
    const bestRoomTypeEntry = Object.entries(roomPerformance)
        .sort((a, b) => b[1].revenue - a[1].revenue)[0];
    const bookingTypes = {};
    bookings.forEach(b => {
        const nights = (0, helpers_1.calculateNights)(b.checkIn, b.checkOut);
        const key = `${b.numberOfRooms} room(s), ${nights} night(s)`;
        if (!bookingTypes[key]) {
            bookingTypes[key] = 0;
        }
        bookingTypes[key]++;
    });
    const mostCommonBookingTypeEntry = Object.entries(bookingTypes)
        .sort((a, b) => b[1] - a[1])[0];
    const customerBookings = {};
    bookings.forEach(b => {
        if (!customerBookings[b.customerName]) {
            customerBookings[b.customerName] = 0;
        }
        customerBookings[b.customerName]++;
    });
    const topCustomers = Object.entries(customerBookings)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5);
    const avgBookingValue = totalBookings > 0 ? totalRevenue / totalBookings : 0;
    let totalProfit = 0;
    let totalBonus = 0;
    bookings.forEach(b => {
        const supplier = suppliers.find(s => s.id === b.supplierId);
        if (supplier) {
            const room = supplier.rooms.find(r => r.id === b.roomId);
            if (room) {
                const nights = (0, helpers_1.calculateNights)(b.checkIn, b.checkOut);
                const profit = (0, helpers_1.calculateProfit)(room.pricePerNight, b.numberOfRooms, nights, supplier.markupPercent || 10, room.promoBonus || 0);
                totalProfit += profit - (room.pricePerNight * b.numberOfRooms * nights * (supplier.markupPercent || 10) / 100);
                totalBonus += (room.promoBonus || 0) * b.numberOfRooms * nights;
            }
        }
    });
    const metrics = {
        totalBookings,
        totalRevenue,
        avgBookingValue,
        totalProfit: Math.round(totalProfit + totalBonus),
        totalBonus: Math.round(totalBonus),
        bookingsByCity,
        bestHotel: bestHotelEntry ? (() => {
            const supplier = suppliers.find(s => s.name === bestHotelEntry[0]);
            const markup = supplier?.markupPercent || 0;
            const profit = Math.round(bestHotelEntry[1].revenue * (markup / 100));
            return { name: bestHotelEntry[0], ...bestHotelEntry[1], markupPercent: markup, profit };
        })() : null,
        bestRoomType: bestRoomTypeEntry ? { type: bestRoomTypeEntry[0], ...bestRoomTypeEntry[1] } : null,
        mostCommonBookingType: mostCommonBookingTypeEntry ? { type: mostCommonBookingTypeEntry[0], count: mostCommonBookingTypeEntry[1] } : null,
        topCustomers,
        hotelPerformance: Object.entries(hotelPerformance)
            .sort((a, b) => b[1].revenue - a[1].revenue)
            .slice(0, 10)
            .map(([name, data]) => {
            const supplier = suppliers.find(s => s.name === name);
            const markup = supplier?.markupPercent || 0;
            const profit = Math.round(data.revenue * (markup / 100));
            return { name, ...data, markupPercent: markup, profit };
        }),
        roomPerformance: Object.entries(roomPerformance)
            .sort((a, b) => b[1].revenue - a[1].revenue)
            .map(([type, data]) => ({ type, ...data }))
    };
    res.json(metrics);
});
exports.default = router;
//# sourceMappingURL=metrics.js.map