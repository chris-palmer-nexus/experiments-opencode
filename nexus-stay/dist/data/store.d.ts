import { Supplier, Customer, BookingRequest, Booking } from '../types';
declare class DataStore {
    suppliers: Supplier[];
    customers: Customer[];
    requests: BookingRequest[];
    bookings: Booking[];
    getSupplier(id: string): Supplier | undefined;
    getSupplierByName(name: string): Supplier | undefined;
    addSupplier(supplier: Supplier): void;
    updateSupplier(id: string, data: Partial<Supplier>): Supplier | undefined;
    deleteSupplier(id: string): boolean;
    getCustomer(id: string): Customer | undefined;
    addCustomer(customer: Customer): void;
    updateCustomer(id: string, data: Partial<Customer>): Customer | undefined;
    deleteCustomer(id: string): boolean;
    getRequest(id: string): BookingRequest | undefined;
    addRequest(request: BookingRequest): void;
    updateRequest(id: string, data: Partial<BookingRequest>): BookingRequest | undefined;
    deleteRequest(id: string): boolean;
    getBooking(id: string): Booking | undefined;
    addBooking(booking: Booking): void;
    getBookingsByCustomer(customerId: string): Booking[];
    getBookingsBySupplier(supplierId: string): Booking[];
}
export declare const db: DataStore;
export {};
//# sourceMappingURL=store.d.ts.map