import express, { Request, Response } from 'express';
import path from 'path';
import {
  suppliersRouter,
  customersRouter,
  requestsRouter,
  bookingsRouter,
  matchRouter,
  metricsRouter
} from './routes';

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

app.get('/', (_req: Request, res: Response) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

const PORT = process.env.PORT || 3000;

app.use('/api/suppliers', suppliersRouter);
app.use('/api/customers', customersRouter);
app.use('/api/requests', requestsRouter);
app.use('/api/bookings', bookingsRouter);
app.use('/api/match-request', matchRouter);
app.use('/api/metrics', metricsRouter);

app.listen(PORT, () => {
  console.log(`Nexus Stay running on http://localhost:${PORT}`);
});
