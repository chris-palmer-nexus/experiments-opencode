"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.db = void 0;
const suppliers_1 = require("./suppliers");
const customers_1 = require("./customers");
const bookings_1 = require("./bookings");
class DataStore {
    constructor() {
        this.suppliers = [...suppliers_1.initialSuppliers];
        this.customers = [...customers_1.initialCustomers];
        this.requests = [];
        this.bookings = [...bookings_1.initialBookings];
    }
    getSupplier(id) {
        return this.suppliers.find(s => s.id === id);
    }
    getSupplierByName(name) {
        return this.suppliers.find(s => s.name === name);
    }
    addSupplier(supplier) {
        this.suppliers.push(supplier);
    }
    updateSupplier(id, data) {
        const idx = this.suppliers.findIndex(s => s.id === id);
        if (idx === -1)
            return undefined;
        this.suppliers[idx] = { ...this.suppliers[idx], ...data };
        return this.suppliers[idx];
    }
    deleteSupplier(id) {
        const len = this.suppliers.length;
        this.suppliers = this.suppliers.filter(s => s.id !== id);
        return this.suppliers.length < len;
    }
    getCustomer(id) {
        return this.customers.find(c => c.id === id);
    }
    addCustomer(customer) {
        this.customers.push(customer);
    }
    updateCustomer(id, data) {
        const idx = this.customers.findIndex(c => c.id === id);
        if (idx === -1)
            return undefined;
        this.customers[idx] = { ...this.customers[idx], ...data };
        return this.customers[idx];
    }
    deleteCustomer(id) {
        const len = this.customers.length;
        this.customers = this.customers.filter(c => c.id !== id);
        return this.customers.length < len;
    }
    getRequest(id) {
        return this.requests.find(r => r.id === id);
    }
    addRequest(request) {
        this.requests.push(request);
    }
    updateRequest(id, data) {
        const idx = this.requests.findIndex(r => r.id === id);
        if (idx === -1)
            return undefined;
        this.requests[idx] = { ...this.requests[idx], ...data };
        return this.requests[idx];
    }
    deleteRequest(id) {
        const len = this.requests.length;
        this.requests = this.requests.filter(r => r.id !== id);
        return this.requests.length < len;
    }
    getBooking(id) {
        return this.bookings.find(b => b.id === id);
    }
    addBooking(booking) {
        this.bookings.push(booking);
    }
    getBookingsByCustomer(customerId) {
        return this.bookings.filter(b => b.customerId === customerId);
    }
    getBookingsBySupplier(supplierId) {
        return this.bookings.filter(b => b.supplierId === supplierId);
    }
}
exports.db = new DataStore();
//# sourceMappingURL=store.js.map