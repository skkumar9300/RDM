import { Router } from 'express';
import type { NextFunction, Request, Response } from 'express';
import { execute } from '../../lib/db.ts';
import { fail } from '../../lib/http.ts';
import { field, imageUrl, positiveId } from '../../lib/validation.ts';
import { listCategories } from './queries.ts';

const categories = Router();
const reservedNames = ['all spices', 'all masalas', 'all grocery'];

export async function GET(_req: Request, res: Response, next: NextFunction) {
  try {
    const records = await listCategories();

    return res.json(records);
  } catch (error) {
    next(error);
  }
}

export async function POST(req: Request, res: Response, next: NextFunction) {
  try {
    const name = field(req.body?.name, 'a category name', 120, true);
    const productType = req.body?.productType;

    if (reservedNames.includes(name.toLowerCase())) {
      fail(400, 'Choose another category name.');
    }

    if (productType !== 'masala' && productType !== 'grocery') {
      fail(400, 'Choose a category type.');
    }

    const description = field(req.body.description, 'a description', 500);
    const image = imageUrl(req.body.image);

    const result = await execute(
      `INSERT INTO categories (name, product_type, description, image)
       VALUES (?, ?, ?, ?)`,
      [name, productType, description, image],
    );

    return res.status(201).json({ id: result.insertId });
  } catch (error) {
    next(error);
  }
}

export async function PUT(req: Request, res: Response, next: NextFunction) {
  try {
    const id = positiveId(req.params.id, 'record ID');
    const name = field(req.body?.name, 'a category name', 120, true);
    const productType = req.body?.productType;

    if (reservedNames.includes(name.toLowerCase())) {
      fail(400, 'Choose another category name.');
    }

    if (productType !== 'masala' && productType !== 'grocery') {
      fail(400, 'Choose a category type.');
    }

    const description = field(req.body.description, 'a description', 500);
    const image = imageUrl(req.body.image);

    const result = await execute(
      `UPDATE categories
       SET name = ?, product_type = ?, description = ?, image = ?
       WHERE id = ?`,
      [name, productType, description, image, id],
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
    const result = await execute('DELETE FROM categories WHERE id = ?', [id]);

    if (!result.affectedRows) {
      fail(404, 'Record not found.');
    }

    return res.status(204).end();
  } catch (error) {
    next(error);
  }
}

categories.get('/', GET);
categories.post('/', POST);
categories.put('/:id', PUT);
categories.delete('/:id', DELETE);

export default categories;
