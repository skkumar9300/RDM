import 'dotenv/config';
import express from 'express';
import admin from './admin/index.ts';
import auth from './admin/auth/route.ts';
import checkout from './orders/route.ts';
import catalog from './catalog/route.ts';
import customers from './customer/route.ts';
import { handleError, requestPolicy } from './lib/http.ts';

const api = express.Router();

api.use(express.json({ limit: '64kb' }));
api.use(requestPolicy);

api.use('/catalog', catalog);
api.use('/customer', customers);
api.use('/orders', checkout);
api.use('/admin', auth);
api.use('/admin', admin);

api.use((_req, res) => {
  return res.status(404).json({ error: 'API endpoint not found.' });
});

api.use(handleError);

export default api;
