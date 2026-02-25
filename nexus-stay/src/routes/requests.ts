import { Router, Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { db } from '../data';
import { CreateRequestBody, BookingRequest } from '../types';

const router = Router();

router.get('/', (_req: Request, res: Response) => {
  res.json(db.requests);
});

router.get('/:id', (req: Request, res: Response) => {
  const request = db.getRequest(req.params.id);
  if (!request) {
    return res.status(404).json({ error: 'Request not found' });
  }
  res.json(request);
});

router.post('/', (req: Request<unknown, unknown, CreateRequestBody>, res: Response) => {
  const customer = db.getCustomer(req.body.customerId);
  const overrideDefault = req.body.overrideDefault === true;

  let budget = req.body.budget;
  let minPrice = req.body.minPrice;

  if (!overrideDefault && customer && customer.settings) {
    if (!budget) budget = customer.settings.maxPrice;
    if (!minPrice) minPrice = customer.settings.minPrice;
  }

  const request: BookingRequest = {
    id: 'req_' + uuidv4().slice(0, 8),
    ...req.body,
    budget,
    minPrice: minPrice || 0,
    overrideDefault,
    status: 'open',
    createdAt: new Date().toISOString()
  };
  
  db.addRequest(request);
  res.status(201).json(request);
});

router.put('/:id', (req: Request, res: Response) => {
  const request = db.updateRequest(req.params.id, req.body);
  if (!request) {
    return res.status(404).json({ error: 'Request not found' });
  }
  res.json(request);
});

router.delete('/:id', (req: Request, res: Response) => {
  const deleted = db.deleteRequest(req.params.id);
  if (!deleted) {
    return res.status(404).json({ error: 'Request not found' });
  }
  res.status(204).send();
});

export default router;
