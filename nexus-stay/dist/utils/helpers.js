"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calculateNights = calculateNights;
exports.calculateTotalPrice = calculateTotalPrice;
exports.calculateCommission = calculateCommission;
exports.calculateBonus = calculateBonus;
exports.calculateProfit = calculateProfit;
exports.generateId = generateId;
function calculateNights(checkIn, checkOut) {
    return Math.ceil((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24));
}
function calculateTotalPrice(pricePerNight, numberOfRooms, nights) {
    return pricePerNight * numberOfRooms * nights;
}
function calculateCommission(supplierPrice, markupPercent) {
    return supplierPrice * (markupPercent / 100);
}
function calculateBonus(promoBonus, numberOfRooms, nights) {
    return promoBonus * numberOfRooms * nights;
}
function calculateProfit(pricePerNight, numberOfRooms, nights, markupPercent, promoBonus) {
    const supplierPrice = pricePerNight * numberOfRooms * nights;
    const commission = calculateCommission(supplierPrice, markupPercent);
    const bonus = calculateBonus(promoBonus, numberOfRooms, nights);
    return commission + bonus;
}
function generateId(prefix) {
    return `${prefix}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}
//# sourceMappingURL=helpers.js.map