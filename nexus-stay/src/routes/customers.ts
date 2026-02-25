import { Router, Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { db } from '../data';
import { CreateCustomerBody } from '../types';

const router = Router();

router.get('/', (_req: Request, res: Response) => {
  res.json(db.customers);
});

router.get('/:id', (req: Request, res: Response) => {
  const customer = db.getCustomer(req.params.id);
  if (!customer) {
    return res.status(404).json({ error: 'Customer not found' });
  }
  res.json(customer);
});

router.post('/', (req: Request<unknown, unknown, CreateCustomerBody>, res: Response) => {
  const customer = {
    id: 'cust_' + uuidv4().slice(0, 8),
    ...req.body,
    settings: req.body.settings || { minPrice: 50, maxPrice: 500, overridePrice: false }
  };
  db.addCustomer(customer);
  res.status(201).json(customer);
});

router.put('/:id', (req: Request, res: Response) => {
  const existing = db.getCustomer(req.params.id);
  if (!existing) {
    return res.status(404).json({ error: 'Customer not found' });
  }
  
  const customer = db.updateCustomer(req.params.id, {
    ...req.body,
    settings: req.body.settings || existing.settings || { minPrice: 50, maxPrice: 500, overridePrice: false }
  });
  res.json(customer);
});

router.delete('/:id', (req: Request, res: Response) => {
  const deleted = db.deleteCustomer(req.params.id);
  if (!deleted) {
    return res.status(404).json({ error: 'Customer not found' });
  }
  res.status(204).send();
});

export default router;
