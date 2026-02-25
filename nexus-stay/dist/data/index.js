"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.initialBookings = exports.initialCustomers = exports.initialSuppliers = exports.db = void 0;
var store_1 = require("./store");
Object.defineProperty(exports, "db", { enumerable: true, get: function () { return store_1.db; } });
var suppliers_1 = require("./suppliers");
Object.defineProperty(exports, "initialSuppliers", { enumerable: true, get: function () { return suppliers_1.initialSuppliers; } });
var customers_1 = require("./customers");
Object.defineProperty(exports, "initialCustomers", { enumerable: true, get: function () { return customers_1.initialCustomers; } });
var bookings_1 = require("./bookings");
Object.defineProperty(exports, "initialBookings", { enumerable: true, get: function () { return bookings_1.initialBookings; } });
//# sourceMappingURL=index.js.map