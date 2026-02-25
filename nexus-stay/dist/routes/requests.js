"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const uuid_1 = require("uuid");
const data_1 = require("../data");
const router = (0, express_1.Router)();
router.get('/', (_req, res) => {
    res.json(data_1.db.requests);
});
router.get('/:id', (req, res) => {
    const request = data_1.db.getRequest(req.params.id);
    if (!request) {
        return res.status(404).json({ error: 'Request not found' });
    }
    res.json(request);
});
router.post('/', (req, res) => {
    const customer = data_1.db.getCustomer(req.body.customerId);
    const overrideDefault = req.body.overrideDefault === true;
    let budget = req.body.budget;
    let minPrice = req.body.minPrice;
    if (!overrideDefault && customer && customer.settings) {
        if (!budget)
            budget = customer.settings.maxPrice;
        if (!minPrice)
            minPrice = customer.settings.minPrice;
    }
    const request = {
        id: 'req_' + (0, uuid_1.v4)().slice(0, 8),
        ...req.body,
        budget,
        minPrice: minPrice || 0,
        overrideDefault,
        status: 'open',
        createdAt: new Date().toISOString()
    };
    data_1.db.addRequest(request);
    res.status(201).json(request);
});
router.put('/:id', (req, res) => {
    const request = data_1.db.updateRequest(req.params.id, req.body);
    if (!request) {
        return res.status(404).json({ error: 'Request not found' });
    }
    res.json(request);
});
router.delete('/:id', (req, res) => {
    const deleted = data_1.db.deleteRequest(req.params.id);
    if (!deleted) {
        return res.status(404).json({ error: 'Request not found' });
    }
    res.status(204).send();
});
exports.default = router;
//# sourceMappingURL=requests.js.map