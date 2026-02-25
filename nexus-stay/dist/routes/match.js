"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const data_1 = require("../data");
const router = (0, express_1.Router)();
router.get('/', (req, res) => {
    const { requestId } = req.query;
    const request = data_1.db.getRequest(requestId);
    if (!request) {
        return res.status(404).json({ error: 'Request not found' });
    }
    const customer = data_1.db.getCustomer(request.customerId);
    const customerMinPrice = customer?.settings?.minPrice || 0;
    const customerMaxPrice = customer?.settings?.maxPrice || 99999;
    const useCustomerPricing = !request.overrideDefault;
    const matches = data_1.db.suppliers.map(supplier => {
        const suitableRooms = supplier.rooms.filter(room => {
            if (room.available < request.rooms)
                return false;
            if (request.bedType && request.bedType !== 'any') {
                if (room.bedType !== 'any' && room.bedType !== request.bedType)
                    return false;
            }
            const minPrice = useCustomerPricing ? (request.minPrice || customerMinPrice) : 0;
            const maxPrice = useCustomerPricing ? (request.budget || customerMaxPrice) : (request.budget || 99999);
            if (room.pricePerNight < minPrice || room.pricePerNight > maxPrice)
                return false;
            return true;
        });
        let score = 0;
        if (supplier.location.city.toLowerCase() === request.city.toLowerCase())
            score += 50;
        if (supplier.rating >= 4.5)
            score += 20;
        else if (supplier.rating >= 4.0)
            score += 10;
        if (request.amenities && request.amenities.length > 0) {
            const matchedAmenities = request.amenities.filter(a => supplier.amenities.some(sa => sa.toLowerCase().includes(a.toLowerCase())));
            score += matchedAmenities.length * 5;
        }
        return {
            supplier,
            rooms: suitableRooms,
            score,
            matched: suitableRooms.length > 0
        };
    }).filter(m => m.rooms.length > 0)
        .sort((a, b) => b.score - a.score);
    res.json(matches);
});
exports.default = router;
//# sourceMappingURL=match.js.map