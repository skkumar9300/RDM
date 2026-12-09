import { Router } from 'express';
import { requireAdmin } from './auth/route.ts';
import catalogOverview from './catalog-overview/route.ts';
import categories from './categories/route.ts';
import dashboard from './dashboard/route.ts';
import orders from './orders/route.ts';
import products from './products/route.ts';
import shopkeepers from './shopkeepers/route.ts';

const admin = Router();

// All routes mounted below require a valid admin session.
admin.use(requireAdmin);

admin.use('/dashboard', dashboard);
admin.use('/catalog-overview', catalogOverview);
admin.use('/categories', categories);
admin.use('/products', products);
admin.use('/shopkeepers', shopkeepers);
admin.use('/orders', orders);

export default admin;
