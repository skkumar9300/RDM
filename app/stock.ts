import type { PackSizeOption } from './types.ts';

export function stockUnits(quantity: number) {
  return Math.round(quantity * 1000);
}

export function packStockUnits(pack: PackSizeOption) {
  const required = stockUnits(pack.stockPerPack ?? 1);
  return Number.isSafeInteger(required) && required > 0 ? required : 0;
}

export function packsInStock(stock: number, pack: PackSizeOption) {
  const required = packStockUnits(pack);
  return required ? Math.max(0, Math.floor(stockUnits(stock) / required)) : 0;
}
