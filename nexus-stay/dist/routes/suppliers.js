"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const uuid_1 = require("uuid");
const data_1 = require("../data");
const router = (0, express_1.Router)();
router.get('/', (_req, res) => {
    res.json(data_1.db.suppliers);
});
router.get('/:id', (req, res) => {
    const supplier = data_1.db.getSupplier(req.params.id);
    if (!supplier) {
        return res.status(404).json({ error: 'Supplier not found' });
    }
    res.json(supplier);
});
router.post('/', (req, res) => {
    const supplier = {
        id: 'sup_' + (0, uuid_1.v4)().slice(0, 8),
        ...req.body
    };
    data_1.db.addSupplier(supplier);
    res.status(201).json(supplier);
});
router.put('/:id', (req, res) => {
    const supplier = data_1.db.updateSupplier(req.params.id, req.body);
    if (!supplier) {
        return res.status(404).json({ error: 'Supplier not found' });
    }
    res.json(supplier);
});
router.delete('/:id', (req, res) => {
    const deleted = data_1.db.deleteSupplier(req.params.id);
    if (!deleted) {
        return res.status(404).json({ error: 'Supplier not found' });
    }
    res.status(204).send();
});
exports.default = router;
//# sourceMappingURL=suppliers.js.map