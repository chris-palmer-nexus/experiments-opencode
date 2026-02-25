"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const path_1 = __importDefault(require("path"));
const routes_1 = require("./routes");
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.use(express_1.default.static(path_1.default.join(__dirname, '../public')));
app.get('/', (_req, res) => {
    res.sendFile(path_1.default.join(__dirname, '../public/index.html'));
});
const PORT = process.env.PORT || 3000;
app.use('/api/suppliers', routes_1.suppliersRouter);
app.use('/api/customers', routes_1.customersRouter);
app.use('/api/requests', routes_1.requestsRouter);
app.use('/api/bookings', routes_1.bookingsRouter);
app.use('/api/match-request', routes_1.matchRouter);
app.use('/api/metrics', routes_1.metricsRouter);
app.listen(PORT, () => {
    console.log(`Nexus Stay running on http://localhost:${PORT}`);
});
//# sourceMappingURL=index.js.map