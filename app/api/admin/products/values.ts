import { fail } from '../../lib/http.ts';
import { amount, field, imageUrl, positiveId } from '../../lib/validation.ts';

export function productValues(body: Record<string, unknown>) {
  const name = field(body?.name, 'a product name', 160, true);
  const sku = field(body.sku, 'an SKU', 80, true);
  const unitType = body.unitType;

  if (unitType !== 'weight' && unitType !== 'pieces' && unitType !== 'packets') {
    fail(400, 'Choose a stock unit.');
  }

  const places = unitType === 'weight' ? 3 : 0;
  const stock = amount(body.stockKg, 'stock quantity', 0, 999999999, places);

  if (!Array.isArray(body.packSizes) || !body.packSizes.length || body.packSizes.length > 20) {
    fail(400, 'Add between 1 and 20 pack sizes.');
  }

  const packSizes = body.packSizes.map(pack => {
    const size = field(pack?.size, 'a pack size', 60, true);
    const price = amount(pack.price, `price for ${size}`, 0.01, 99999999);
    const stockPerPack = amount(pack.stockPerPack, `stock per pack for ${size}`, places ? 0.001 : 1, 999999, places);
    const originalPrice = pack.originalPrice == null
      ? undefined
      : amount(pack.originalPrice, 'original price', price, 99999999);

    return { size, price, stockPerPack, originalPrice, popular: pack.popular === true };
  });

  const packNames = new Set(packSizes.map(pack => pack.size.toLowerCase()));

  if (packNames.size !== packSizes.length) {
    fail(400, 'Pack sizes must have distinct names.');
  }

  if (!packSizes.some(pack => pack.size === body.defaultPackSize)) {
    fail(400, 'Choose a default pack size.');
  }

  const details: Record<string, unknown> = {
    packSizes,
    defaultPackSize: body.defaultPackSize,
    unitType,
    image: imageUrl(body.image, true),
    altText: name,
    badges: Array.isArray(body.badges)
      ? body.badges.slice(0, 4).map(badge => field(badge, 'a badge', 60, true))
      : [],
  };

  const detailFields = [
    'subtitle', 'origin', 'description', 'agmarkBatch', 'curcuminOrVolatile',
    'millingTemp', 'fssaiLic', 'ingredients', 'storage', 'shelfLife',
  ];

  for (const key of detailFields) {
    details[key] = field(body[key], key, key === 'description' ? 5000 : 500);
  }

  const pungencyOptions = ['Mild Aromatic', 'Medium Spicy', 'Extra Fiery Kashmiri Hot'];

  if (typeof body.pungency === 'string' && pungencyOptions.includes(body.pungency)) {
    details.pungency = body.pungency;
  }

  const sensoryProfile: Record<string, string> = {};
  const profile = body.sensoryProfile as Record<string, unknown> | undefined;

  for (const key of ['aroma', 'flavor', 'culinaryUse']) {
    sensoryProfile[key] = field(profile?.[key], key, 500);
  }

  details.sensoryProfile = sensoryProfile;

  return [
    positiveId(body.categoryId, 'category'),
    name,
    sku,
    stock,
    body.featured === true,
    JSON.stringify(details),
  ];
}
