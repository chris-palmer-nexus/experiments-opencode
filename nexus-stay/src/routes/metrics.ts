import { Router, Request, Response } from 'express';
import { db } from '../data';
import { Metrics, HotelPerformance, RoomPerformance } from '../types';
import { calculateNights, calculateProfit } from '../utils/helpers';

const router = Router();

router.get('/', (_req: Request, res: Response) => {
  const bookings = db.bookings;
  const suppliers = db.suppliers;

  const totalBookings = bookings.length;
  const totalRevenue = bookings.reduce((sum, b) => sum + b.totalPrice, 0);

  const bookingsByCity: Record<string, { count: number; revenue: number }> = {};
  bookings.forEach(b => {
    const supplier = suppliers.find(s => s.id === b.supplierId);
    const city = supplier ? supplier.location.city : 'Unknown';
    if (!bookingsByCity[city]) {
      bookingsByCity[city] = { count: 0, revenue: 0 };
    }
    bookingsByCity[city].count++;
    bookingsByCity[city].revenue += b.totalPrice;
  });

  const hotelPerformance: Record<string, { bookings: number; revenue: number; supplierId: string }> = {};
  bookings.forEach(b => {
    if (!hotelPerformance[b.supplierName]) {
      hotelPerformance[b.supplierName] = { bookings: 0, revenue: 0, supplierId: b.supplierId };
    }
    hotelPerformance[b.supplierName].bookings++;
    hotelPerformance[b.supplierName].revenue += b.totalPrice;
  });
  
  const bestHotelEntry = Object.entries(hotelPerformance)
    .sort((a, b) => b[1].revenue - a[1].revenue)[0];

  const roomPerformance: Record<string, { count: number; revenue: number }> = {};
  bookings.forEach(b => {
    if (!roomPerformance[b.roomType]) {
      roomPerformance[b.roomType] = { count: 0, revenue: 0 };
    }
    roomPerformance[b.roomType].count++;
    roomPerformance[b.roomType].revenue += b.totalPrice;
  });
  
  const bestRoomTypeEntry = Object.entries(roomPerformance)
    .sort((a, b) => b[1].revenue - a[1].revenue)[0];

  const bookingTypes: Record<string, number> = {};
  bookings.forEach(b => {
    const nights = calculateNights(b.checkIn, b.checkOut);
    const key = `${b.numberOfRooms} room(s), ${nights} night(s)`;
    if (!bookingTypes[key]) {
      bookingTypes[key] = 0;
    }
    bookingTypes[key]++;
  });
  
  const mostCommonBookingTypeEntry = Object.entries(bookingTypes)
    .sort((a, b) => b[1] - a[1])[0];

  const customerBookings: Record<string, number> = {};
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
        const nights = calculateNights(b.checkIn, b.checkOut);
        const profit = calculateProfit(
          room.pricePerNight,
          b.numberOfRooms,
          nights,
          supplier.markupPercent || 10,
          room.promoBonus || 0
        );
        totalProfit += profit - (room.pricePerNight * b.numberOfRooms * nights * (supplier.markupPercent || 10) / 100);
        totalBonus += (room.promoBonus || 0) * b.numberOfRooms * nights;
      }
    }
  });

  const metrics: Metrics = {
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

export default router;
