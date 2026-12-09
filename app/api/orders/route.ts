import { Router } from 'express';
import type { NextFunction, Request, Response } from 'express';
import { requireCustomer } from '../customer/session.ts';
import { throttle } from '../lib/http.ts';
import { placeOrder } from './checkout.ts';
import { checkoutValues } from './checkoutValues.ts';

const checkout = Router();
const checkoutLimit = throttle(30, 15 * 60 * 1000);

export async function POST(req: Request, res: Response, next: NextFunction) {
  try {
    const customer = await requireCustomer(req);
    const details = checkoutValues(req.body);
    const { order, created } = await placeOrder(customer.id, details);
    const status = created ? 201 : 200;

    return res.status(status).json(order);
  } catch (error) {
    next(error);
  }
}

checkout.post('/', checkoutLimit, POST);

export default checkout;
