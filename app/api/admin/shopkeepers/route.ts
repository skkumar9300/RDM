import { Router } from 'express';
import type { NextFunction, Request, Response } from 'express';
import { select, execute } from '../../lib/db.ts';
import { fail } from '../../lib/http.ts';
import { email, field, positiveId } from '../../lib/validation.ts';

const shopkeepers = Router();

function shopkeeperValues(body: Request['body']) {
  const phone = field(body?.phone, 'a phone number', 20, true);
  const pin = field(body.pincode, 'a pincode', 6);
  const gstin = field(body.gstin, 'a GSTIN', 15).toUpperCase();

  if (!/^\+?[\d -]{8,19}$/.test(phone)) {
    fail(400, 'Enter a valid phone number.');
  }

  if (pin && !/^[1-9]\d{5}$/.test(pin)) {
    fail(400, 'Enter a valid 6-digit pincode.');
  }

  if (gstin && !/^\d{2}[A-Z]{5}\d{4}[A-Z][A-Z\d]Z[A-Z\d]$/.test(gstin)) {
    fail(400, 'Enter a valid GSTIN.');
  }

  return [
    field(body.shopName, 'a shop name', 160, true),
    field(body.ownerName, 'an owner name', 120, true),
    phone,
    email(body.email),
    field(body.address, 'an address', 500),
    field(body.city, 'a city', 100),
    field(body.state, 'a state', 100),
    pin,
    gstin,
  ];
}

export async function GET(_req: Request, res: Response, next: NextFunction) {
  try {
    const records = await select(`
      SELECT id, shop_name AS shopName, owner_name AS ownerName, phone, email,
        address, city, state, pincode, gstin
      FROM shopkeepers
      ORDER BY id DESC
    `);

    return res.json(records);
  } catch (error) {
    next(error);
  }
}

export async function POST(req: Request, res: Response, next: NextFunction) {
  try {
    const values = shopkeeperValues(req.body);
    const result = await execute(
      `INSERT INTO shopkeepers (shop_name, owner_name, phone, email, address, city, state, pincode, gstin)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      values,
    );

    return res.status(201).json({ id: result.insertId });
  } catch (error) {
    next(error);
  }
}

export async function PUT(req: Request, res: Response, next: NextFunction) {
  try {
    const id = positiveId(req.params.id, 'record ID');
    const values = shopkeeperValues(req.body);
    const result = await execute(
      `UPDATE shopkeepers
       SET shop_name = ?, owner_name = ?, phone = ?, email = ?,
         address = ?, city = ?, state = ?, pincode = ?, gstin = ?
       WHERE id = ?`,
      [...values, id],
    );

    if (!result.affectedRows) {
      fail(404, 'Record not found.');
    }

    return res.status(204).end();
  } catch (error) {
    next(error);
  }
}

export async function DELETE(req: Request, res: Response, next: NextFunction) {
  try {
    const id = positiveId(req.params.id, 'record ID');
    const result = await execute('DELETE FROM shopkeepers WHERE id = ?', [id]);

    if (!result.affectedRows) {
      fail(404, 'Record not found.');
    }

    return res.status(204).end();
  } catch (error) {
    next(error);
  }
}

shopkeepers.get('/', GET);
shopkeepers.post('/', POST);
shopkeepers.put('/:id', PUT);
shopkeepers.delete('/:id', DELETE);

export default shopkeepers;
