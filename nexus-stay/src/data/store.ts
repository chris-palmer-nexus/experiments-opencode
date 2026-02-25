import { Supplier, Customer, BookingRequest, Booking } from '../types';
import { initialSuppliers } from './suppliers';
import { initialCustomers } from './customers';
import { initialBookings } from './bookings';

class DataStore {
  suppliers: Supplier[] = [...initialSuppliers];
  customers: Customer[] = [...initialCustomers];
  requests: BookingRequest[] = [];
  bookings: Booking[] = [...initialBookings];

  getSupplier(id: string): Supplier | undefined {
    return this.suppliers.find(s => s.id === id);
  }

  getSupplierByName(name: string): Supplier | undefined {
    return this.suppliers.find(s => s.name === name);
  }

  addSupplier(supplier: Supplier): void {
    this.suppliers.push(supplier);
  }

  updateSupplier(id: string, data: Partial<Supplier>): Supplier | undefined {
    const idx = this.suppliers.findIndex(s => s.id === id);
    if (idx === -1) return undefined;
    this.suppliers[idx] = { ...this.suppliers[idx], ...data };
    return this.suppliers[idx];
  }

  deleteSupplier(id: string): boolean {
    const len = this.suppliers.length;
    this.suppliers = this.suppliers.filter(s => s.id !== id);
    return this.suppliers.length < len;
  }

  getCustomer(id: string): Customer | undefined {
    return this.customers.find(c => c.id === id);
  }

  addCustomer(customer: Customer): void {
    this.customers.push(customer);
  }

  updateCustomer(id: string, data: Partial<Customer>): Customer | undefined {
    const idx = this.customers.findIndex(c => c.id === id);
    if (idx === -1) return undefined;
    this.customers[idx] = { ...this.customers[idx], ...data };
    return this.customers[idx];
  }

  deleteCustomer(id: string): boolean {
    const len = this.customers.length;
    this.customers = this.customers.filter(c => c.id !== id);
    return this.customers.length < len;
  }

  getRequest(id: string): BookingRequest | undefined {
    return this.requests.find(r => r.id === id);
  }

  addRequest(request: BookingRequest): void {
    this.requests.push(request);
  }

  updateRequest(id: string, data: Partial<BookingRequest>): BookingRequest | undefined {
    const idx = this.requests.findIndex(r => r.id === id);
    if (idx === -1) return undefined;
    this.requests[idx] = { ...this.requests[idx], ...data };
    return this.requests[idx];
  }

  deleteRequest(id: string): boolean {
    const len = this.requests.length;
    this.requests = this.requests.filter(r => r.id !== id);
    return this.requests.length < len;
  }

  getBooking(id: string): Booking | undefined {
    return this.bookings.find(b => b.id === id);
  }

  addBooking(booking: Booking): void {
    this.bookings.push(booking);
  }

  getBookingsByCustomer(customerId: string): Booking[] {
    return this.bookings.filter(b => b.customerId === customerId);
  }

  getBookingsBySupplier(supplierId: string): Booking[] {
    return this.bookings.filter(b => b.supplierId === supplierId);
  }
}

export const db = new DataStore();
