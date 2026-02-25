"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.initialSuppliers = void 0;
exports.initialSuppliers = [
    {
        id: 'sup_001',
        name: 'Grand Plaza Hotel',
        type: 'hotel',
        location: { city: 'London', state: '', country: 'UK' },
        rating: 4.5,
        contactEmail: 'bookings@grandplaza.co.uk',
        markupPercent: 8,
        amenities: ['wifi', 'gym', 'restaurant', 'parking', 'room_service'],
        rooms: [
            { id: 'r001', type: 'Standard', pricePerNight: 150, bedType: 'double', available: 10, promoBonus: 0 },
            { id: 'r002', type: 'Deluxe', pricePerNight: 250, bedType: 'king', available: 5, promoBonus: 0 },
            { id: 'r003', type: 'Suite', pricePerNight: 450, bedType: 'king', available: 2, promoBonus: 50 }
        ]
    },
    {
        id: 'sup_001b',
        name: 'Westminster View Hotel',
        type: 'hotel',
        location: { city: 'London', state: '', country: 'UK' },
        rating: 4.2,
        contactEmail: 'reservations@westminsterview.co.uk',
        markupPercent: 5,
        amenities: ['wifi', 'gym', 'restaurant', 'business_centre'],
        rooms: [
            { id: 'r001b1', type: 'City View', pricePerNight: 180, bedType: 'queen', available: 8, promoBonus: 0 },
            { id: 'r001b2', type: 'Thames View', pricePerNight: 280, bedType: 'king', available: 4, promoBonus: 25 }
        ]
    },
    {
        id: 'sup_001c',
        name: 'Covent Garden Inn',
        type: 'inn',
        location: { city: 'London', state: '', country: 'UK' },
        rating: 3.5,
        contactEmail: 'stay@coventgardeninn.co.uk',
        markupPercent: 12,
        amenities: ['wifi', 'breakfast'],
        rooms: [
            { id: 'r001c1', type: 'Standard', pricePerNight: 89, bedType: 'double', available: 15, promoBonus: 0 },
            { id: 'r001c2', type: 'Double', pricePerNight: 110, bedType: 'double', available: 10, promoBonus: 0 }
        ]
    },
    {
        id: 'sup_002',
        name: 'Northern Grand Hotel',
        type: 'hotel',
        location: { city: 'Manchester', state: '', country: 'UK' },
        rating: 4.3,
        contactEmail: 'reservations@northerngrand.co.uk',
        markupPercent: 6,
        amenities: ['wifi', 'pool', 'spa', 'restaurant', 'gym'],
        rooms: [
            { id: 'r004', type: 'Standard', pricePerNight: 120, bedType: 'double', available: 15, promoBonus: 0 },
            { id: 'r005', type: 'Executive', pricePerNight: 220, bedType: 'king', available: 5, promoBonus: 30 }
        ]
    },
    {
        id: 'sup_002b',
        name: 'Canal Side Boutique',
        type: 'boutique',
        location: { city: 'Manchester', state: '', country: 'UK' },
        rating: 4.6,
        contactEmail: 'book@canalsideboutique.co.uk',
        markupPercent: 10,
        amenities: ['wifi', 'restaurant', 'bar', 'parking'],
        rooms: [
            { id: 'r002b1', type: 'Standard', pricePerNight: 100, bedType: 'double', available: 8, promoBonus: 0 },
            { id: 'r002b2', type: 'Canal View', pricePerNight: 160, bedType: 'queen', available: 4, promoBonus: 0 }
        ]
    },
    {
        id: 'sup_003',
        name: 'Birmingham Central Hotel',
        type: 'hotel',
        location: { city: 'Birmingham', state: '', country: 'UK' },
        rating: 4.0,
        contactEmail: 'stay@birminghamcentral.co.uk',
        markupPercent: 7,
        amenities: ['wifi', 'gym', 'restaurant', 'business_centre', 'parking'],
        rooms: [
            { id: 'r006', type: 'Standard', pricePerNight: 95, bedType: 'double', available: 20, promoBonus: 0 },
            { id: 'r007', type: 'Deluxe', pricePerNight: 170, bedType: 'king', available: 6, promoBonus: 20 }
        ]
    },
    {
        id: 'sup_003b',
        name: 'Bullring Business Hotel',
        type: 'hotel',
        location: { city: 'Birmingham', state: '', country: 'UK' },
        rating: 4.4,
        contactEmail: 'info@bullringbusiness.co.uk',
        markupPercent: 9,
        amenities: ['wifi', 'restaurant', 'meeting_rooms', 'gym'],
        rooms: [
            { id: 'r003b1', type: 'Standard', pricePerNight: 85, bedType: 'double', available: 25, promoBonus: 0 },
            { id: 'r003b2', type: 'Superior', pricePerNight: 140, bedType: 'queen', available: 10, promoBonus: 0 }
        ]
    },
    {
        id: 'sup_004',
        name: 'Royal Mile Hotel',
        type: 'hotel',
        location: { city: 'Edinburgh', state: '', country: 'UK' },
        rating: 4.7,
        contactEmail: 'book@royalmilehotel.co.uk',
        markupPercent: 4,
        amenities: ['wifi', 'restaurant', 'bar', 'concierge'],
        rooms: [
            { id: 'r008', type: 'Standard', pricePerNight: 160, bedType: 'double', available: 8, promoBonus: 0 },
            { id: 'r009', type: 'Castle View', pricePerNight: 280, bedType: 'king', available: 3, promoBonus: 40 }
        ]
    },
    {
        id: 'sup_004b',
        name: 'Grassmarket Lodge',
        type: 'inn',
        location: { city: 'Edinburgh', state: '', country: 'UK' },
        rating: 4.1,
        contactEmail: 'stay@grassmarketlodge.co.uk',
        markupPercent: 11,
        amenities: ['wifi', 'breakfast', 'restaurant'],
        rooms: [
            { id: 'r004b1', type: 'Standard', pricePerNight: 90, bedType: 'double', available: 12, promoBonus: 0 },
            { id: 'r004b2', type: 'Family', pricePerNight: 150, bedType: 'double', available: 6, promoBonus: 0 }
        ]
    },
    {
        id: 'sup_004c',
        name: 'Old Town Hostel',
        type: 'hostel',
        location: { city: 'Edinburgh', state: '', country: 'UK' },
        rating: 3.8,
        contactEmail: 'info@oldtownhostel.co.uk',
        markupPercent: 15,
        amenities: ['wifi', 'breakfast', 'shared_kitchen'],
        rooms: [
            { id: 'r004c1', type: 'Dorm', pricePerNight: 25, bedType: 'single', available: 20, promoBonus: 0 },
            { id: 'r004c2', type: 'Private', pricePerNight: 60, bedType: 'double', available: 8, promoBonus: 0 }
        ]
    },
    {
        id: 'sup_005',
        name: 'Waterfront Hotel',
        type: 'hotel',
        location: { city: 'Liverpool', state: '', country: 'UK' },
        rating: 4.3,
        contactEmail: 'info@waterfronthotel.co.uk',
        markupPercent: 6,
        amenities: ['wifi', 'gym', 'restaurant', 'bar', 'parking'],
        rooms: [
            { id: 'r010', type: 'Standard', pricePerNight: 100, bedType: 'double', available: 15, promoBonus: 0 },
            { id: 'r011', type: 'Mersey View', pricePerNight: 180, bedType: 'king', available: 5, promoBonus: 25 }
        ]
    },
    {
        id: 'sup_005b',
        name: 'Cavern Quarter Inn',
        type: 'inn',
        location: { city: 'Liverpool', state: '', country: 'UK' },
        rating: 3.9,
        contactEmail: 'stay@cavernquarterinn.co.uk',
        markupPercent: 10,
        amenities: ['wifi', 'breakfast', 'bar'],
        rooms: [
            { id: 'r005b1', type: 'Standard', pricePerNight: 70, bedType: 'double', available: 20, promoBonus: 0 },
            { id: 'r005b2', type: 'Superior', pricePerNight: 110, bedType: 'queen', available: 8, promoBonus: 0 }
        ]
    },
    {
        id: 'sup_005c',
        name: 'Albert Dock Suites',
        type: 'boutique',
        location: { city: 'Liverpool', state: '', country: 'UK' },
        rating: 4.5,
        contactEmail: 'reservations@albertdocksuites.co.uk',
        markupPercent: 5,
        amenities: ['wifi', 'kitchen', 'city_views', 'parking'],
        rooms: [
            { id: 'r005c1', type: 'Studio', pricePerNight: 130, bedType: 'double', available: 6, promoBonus: 0 },
            { id: 'r005c2', type: 'Apartment', pricePerNight: 220, bedType: 'king', available: 3, promoBonus: 35 }
        ]
    },
    {
        id: 'sup_006',
        name: 'Glasgow Grand Hotel',
        type: 'hotel',
        location: { city: 'Glasgow', state: '', country: 'UK' },
        rating: 4.4,
        contactEmail: 'book@glasgowgrand.co.uk',
        markupPercent: 7,
        amenities: ['wifi', 'pool', 'spa', 'restaurant', 'gym'],
        rooms: [
            { id: 'r0061', type: 'Standard', pricePerNight: 110, bedType: 'double', available: 20, promoBonus: 0 },
            { id: 'r0062', type: 'Suite', pricePerNight: 250, bedType: 'king', available: 4, promoBonus: 30 }
        ]
    },
    {
        id: 'sup_006b',
        name: 'West End Boutique Hotel',
        type: 'boutique',
        location: { city: 'Glasgow', state: '', country: 'UK' },
        rating: 4.6,
        contactEmail: 'stay@westendboutique.co.uk',
        markupPercent: 8,
        amenities: ['wifi', 'restaurant', 'bar', 'concierge'],
        rooms: [
            { id: 'r006b1', type: 'Standard', pricePerNight: 95, bedType: 'double', available: 10, promoBonus: 0 },
            { id: 'r006b2', type: 'Deluxe', pricePerNight: 175, bedType: 'king', available: 5, promoBonus: 0 }
        ]
    }
];
//# sourceMappingURL=suppliers.js.map