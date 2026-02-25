"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.metricsRouter = exports.matchRouter = exports.bookingsRouter = exports.requestsRouter = exports.customersRouter = exports.suppliersRouter = void 0;
var suppliers_1 = require("./suppliers");
Object.defineProperty(exports, "suppliersRouter", { enumerable: true, get: function () { return __importDefault(suppliers_1).default; } });
var customers_1 = require("./customers");
Object.defineProperty(exports, "customersRouter", { enumerable: true, get: function () { return __importDefault(customers_1).default; } });
var requests_1 = require("./requests");
Object.defineProperty(exports, "requestsRouter", { enumerable: true, get: function () { return __importDefault(requests_1).default; } });
var bookings_1 = require("./bookings");
Object.defineProperty(exports, "bookingsRouter", { enumerable: true, get: function () { return __importDefault(bookings_1).default; } });
var match_1 = require("./match");
Object.defineProperty(exports, "matchRouter", { enumerable: true, get: function () { return __importDefault(match_1).default; } });
var metrics_1 = require("./metrics");
Object.defineProperty(exports, "metricsRouter", { enumerable: true, get: function () { return __importDefault(metrics_1).default; } });
//# sourceMappingURL=index.js.map