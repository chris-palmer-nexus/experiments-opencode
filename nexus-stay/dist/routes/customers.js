"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const uuid_1 = require("uuid");
const data_1 = require("../data");
const router = (0, express_1.Router)();
router.get('/', (_req, res) => {
    res.json(data_1.db.customers);
});
router.get('/:id', (req, res) => {
    const customer = data_1.db.getCustomer(req.params.id);
    if (!customer) {
        return res.status(404).json({ error: 'Customer not found' });
    }
    res.json(customer);
});
router.post('/', (req, res) => {
    const customer = {
        id: 'cust_' + (0, uuid_1.v4)().slice(0, 8),
        ...req.body,
        settings: req.body.settings || { minPrice: 50, maxPrice: 500, overridePrice: false }
    };
    data_1.db.addCustomer(customer);
    res.status(201).json(customer);
});
router.put('/:id', (req, res) => {
    const existing = data_1.db.getCustomer(req.params.id);
    if (!existing) {
        return res.status(404).json({ error: 'Customer not found' });
    }
    const customer = data_1.db.updateCustomer(req.params.id, {
        ...req.body,
        settings: req.body.settings || existing.settings || { minPrice: 50, maxPrice: 500, overridePrice: false }
    });
    res.json(customer);
});
router.delete('/:id', (req, res) => {
    const deleted = data_1.db.deleteCustomer(req.params.id);
    if (!deleted) {
        return res.status(404).json({ error: 'Customer not found' });
    }
    res.status(204).send();
});
exports.default = router;
//# sourceMappingURL=customers.js.map