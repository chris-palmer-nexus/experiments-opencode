export interface Location {
    city: string;
    state: string;
    country: string;
}
export interface Room {
    id: string;
    type: string;
    pricePerNight: number;
    bedType: string;
    available: number;
    promoBonus: number;
}
export interface Supplier {
    id: string;
    name: string;
    type: 'hotel' | 'inn' | 'boutique' | 'hostel';
    location: Location;
    rating: number;
    contactEmail: string;
    markupPercent: number;
    amenities: string[];
    rooms: Room[];
}
export interface CustomerSettings {
    minPrice: number;
    maxPrice: number;
    overridePrice: boolean;
}
export interface Customer {
    id: string;
    name: string;
    industry: string;
    contactName: string;
    contactEmail: string;
    phone: string;
    settings: CustomerSettings;
}
export interface BookingRequest {
    id: string;
    customerId: string;
    city: string;
    checkIn: string;
    checkOut: string;
    rooms: number;
    budget?: number;
    minPrice?: number;
    bedType?: string;
    amenities?: string[];
    status: string;
    createdAt: string;
    overrideDefault?: boolean;
}
export interface Booking {
    id: string;
    requestId?: string;
    supplierId: string;
    supplierName: string;
    customerId: string;
    customerName: string;
    roomId: string;
    roomType: string;
    bedType: string;
    checkIn: string;
    checkOut: string;
    numberOfRooms: number;
    totalPrice: number;
    status: string;
    createdAt: string;
}
export interface SupplierMatch {
    supplier: Supplier;
    rooms: Room[];
    score: number;
    matched: boolean;
}
export interface CityMetrics {
    count: number;
    revenue: number;
}
export interface HotelPerformance {
    name: string;
    bookings: number;
    revenue: number;
    supplierId: string;
    markupPercent: number;
    profit: number;
}
export interface RoomPerformance {
    type: string;
    count: number;
    revenue: number;
}
export interface Metrics {
    totalBookings: number;
    totalRevenue: number;
    avgBookingValue: number;
    totalProfit: number;
    totalBonus: number;
    bookingsByCity: Record<string, CityMetrics>;
    bestHotel: HotelPerformance | null;
    bestRoomType: RoomPerformance | null;
    mostCommonBookingType: {
        type: string;
        count: number;
    } | null;
    topCustomers: [string, number][];
    hotelPerformance: HotelPerformance[];
    roomPerformance: RoomPerformance[];
}
export interface CreateSupplierBody {
    name: string;
    type: 'hotel' | 'inn' | 'boutique' | 'hostel';
    location: Location;
    rating: number;
    contactEmail: string;
    markupPercent: number;
    amenities: string[];
    rooms: Room[];
}
export interface CreateCustomerBody {
    name: string;
    industry: string;
    contactName: string;
    contactEmail: string;
    phone: string;
    settings?: CustomerSettings;
}
export interface CreateRequestBody {
    customerId: string;
    city: string;
    checkIn: string;
    checkOut: string;
    rooms: number;
    budget?: number;
    minPrice?: number;
    bedType?: string;
    amenities?: string[];
    overrideDefault?: boolean;
}
export interface CreateBookingBody {
    requestId?: string;
    supplierId: string;
    customerId: string;
    roomId: string;
    checkIn: string;
    checkOut: string;
    numberOfRooms: number;
}
//# sourceMappingURL=types.d.ts.map