import { fail } from '../lib/http.ts';
import { amount, field, mobileNumber, uuid } from '../lib/validation.ts';

export function checkoutValues(body: Record<string, unknown>) {
  const phone = mobileNumber(body?.phone);
  const alternatePhone = mobileNumber(body.alternatePhone, 'alternate mobile number', false);
  const pin = field(body.pincode, 'a pincode', 6, true);

  if (!/^[1-9]\d{5}$/.test(pin)) {
    fail(400, 'Enter a valid 6-digit pincode.');
  }

  if (!Array.isArray(body.items) || !body.items.length || body.items.length > 50) {
    fail(400, 'Add between 1 and 50 cart lines.');
  }

  const items = body.items.map(item => ({
    productId: uuid(item?.productId),
    packSize: field(item.packSize, 'a pack size', 60, true),
    quantity: amount(item.quantity, 'quantity', 1, 99, 0),
  }));

  const itemKeys = new Set(items.map(item => item.productId + ':' + item.packSize));

  if (itemKeys.size !== items.length) {
    fail(400, 'Duplicate cart lines.');
  }

  const delivery = {
    customerName: field(body.customerName, 'a recipient name', 120, true),
    shopName: field(body.shopName, 'a shop name', 160),
    phone,
    alternatePhone,
    address: field(body.address, 'a delivery address', 500, true),
    landmark: field(body.landmark, 'a landmark', 160),
    city: field(body.city, 'a city', 100, true),
    state: field(body.state, 'a state', 100, true),
    pincode: pin,
  };

  const expectedTotal = body.expectedTotal === undefined
    ? null
    : amount(body.expectedTotal, 'order total', 0, 999999999999.99);

  return {
    id: uuid(body.checkoutId),
    items,
    delivery,
    expectedTotal,
    coupon: field(body.couponCode, 'a coupon code', 30).toUpperCase(),
  };
}
