import { Router, Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { db } from '../data';
import { CreateSupplierBody } from '../types';

const router = Router();

router.get('/', (_req: Request, res: Response) => {
  res.json(db.suppliers);
});

router.get('/:id', (req: Request, res: Response) => {
  const supplier = db.getSupplier(req.params.id);
  if (!supplier) {
    return res.status(404).json({ error: 'Supplier not found' });
  }
  res.json(supplier);
});

router.post('/', (req: Request<unknown, unknown, CreateSupplierBody>, res: Response) => {
  const supplier = {
    id: 'sup_' + uuidv4().slice(0, 8),
    ...req.body
  };
  db.addSupplier(supplier);
  res.status(201).json(supplier);
});

router.put('/:id', (req: Request, res: Response) => {
  const supplier = db.updateSupplier(req.params.id, req.body);
  if (!supplier) {
    return res.status(404).json({ error: 'Supplier not found' });
  }
  res.json(supplier);
});

router.delete('/:id', (req: Request, res: Response) => {
  const deleted = db.deleteSupplier(req.params.id);
  if (!deleted) {
    return res.status(404).json({ error: 'Supplier not found' });
  }
  res.status(204).send();
});

export default router;
