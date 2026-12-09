import { useEffect, useRef, useState } from 'react';
import { api } from '../../api/client';
import type { CartItem, CustomerOrder, DeliveryDetails, SpiceProduct } from '../../types';
import { packStockUnits, stockUnits } from '../../stock';
import { readLocal } from './storage';
import type { useCatalog } from './useCatalog';
import type { ShowToast } from './useToasts';

type CartLine = Pick<CartItem, 'productId' | 'selectedPackSize' | 'quantity'>;

export function usePantry(catalog: Pick<ReturnType<typeof useCatalog>, 'getProductById' | 'refreshCatalog'>, showToast: ShowToast) {
  const { getProductById, refreshCatalog } = catalog;
  const [cartLines, setCartLines] = useState<CartLine[]>(() => readLocal('rdm_cart_v2', []));
  const latestLines = useRef(cartLines);
  const [couponCode, setCouponCode] = useState('');

  useEffect(() => {
    localStorage.setItem('rdm_cart_v2', JSON.stringify(cartLines));
  }, [cartLines]);

  const cart: CartItem[] = cartLines.flatMap(line => {
    const product = getProductById(line.productId);
    const pack = product?.packSizes.find(option => option.size === line.selectedPackSize);
    return product && pack ? [{ ...line, product, pricePerUnit: pack.price }] : [];
  });
  const cartSubtotal = cart.reduce((sum, item) => sum + Math.round(item.pricePerUnit * 100) * item.quantity, 0) / 100;
  const discountRate = couponCode === 'SHUDDHA10' ? 0.1 : couponCode === 'ROYAL20' && cartSubtotal >= 1000 ? 0.2 : 0;
  const appliedCouponDiscount = Math.round(cartSubtotal * discountRate);
  const deliveryFee = cartSubtotal > 0 && cartSubtotal < 499 ? 60 : 0;
  const totalPayable = Math.max(0, Math.round((cartSubtotal - appliedCouponDiscount + deliveryFee) * 100) / 100);
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const saveCart = (lines: CartLine[]) => {
    latestLines.current = lines;
    setCartLines(lines);
  };

  const setCartQuantity = (product: SpiceProduct, size: string, quantity: number, checkStock: boolean) => {
    const pack = product.packSizes.find(option => option.size === size);
    if (!pack) return false;
    const match = (line: CartLine) => line.productId === product.id && line.selectedPackSize === size;
    const previous = latestLines.current;
    const existing = previous.find(match);
    if (checkStock) {
      const otherStock = previous.reduce((total, line) => {
        if (line.productId !== product.id || match(line)) return total;
        const other = product.packSizes.find(option => option.size === line.selectedPackSize);
        return other ? total + line.quantity * packStockUnits(other) : total;
      }, 0);
      const requiredStock = packStockUnits(pack);
      if (!requiredStock || quantity > 99 || otherStock + quantity * requiredStock > stockUnits(product.stockKg)) {
        showToast('Not enough stock for ' + product.name + ' (' + size + ').', 'error');
        return false;
      }
    }

    if (quantity <= 0) saveCart(previous.filter(line => !match(line)));
    else if (existing) saveCart(previous.map(line => match(line) ? { ...line, quantity } : line));
    else saveCart([...previous, { productId: product.id, selectedPackSize: size, quantity }]);

    return true;
  };

  const addToCart = (product: SpiceProduct, size = product.defaultPackSize, quantity = 1) => {
    if (!Number.isSafeInteger(quantity) || quantity < 1) return false;
    const existing = latestLines.current.find(item => item.productId === product.id && item.selectedPackSize === size);
    const added = setCartQuantity(product, size, (existing?.quantity ?? 0) + quantity, true);
    if (added) showToast(`Added ${quantity}× ${product.name} (${size}) to Spice Pantry`);
    return added;
  };
  const removeFromCart = (productId: string, size: string) => {
    saveCart(latestLines.current.filter(line => line.productId !== productId || line.selectedPackSize !== size));
    showToast('Removed item from Spice Pantry', 'info');
  };
  const updateCartQuantity = (productId: string, size: string, delta: number) => {
    const item = cart.find(line => line.productId === productId && line.selectedPackSize === size);
    const line = latestLines.current.find(item => item.productId === productId && item.selectedPackSize === size);
    if (item && line) setCartQuantity(item.product, size, line.quantity + delta, delta > 0);
  };
  const clearCart = () => {
    saveCart([]);
    showToast('Cleared all pantry items', 'info');
  };

  const applyCoupon = (code: string) => {
    const clean = code.trim().toUpperCase();
    if (clean !== 'SHUDDHA10' && !(clean === 'ROYAL20' && cartSubtotal >= 1000)) {
      showToast('Invalid coupon or minimum order amount unmet.', 'error');
      return false;
    }
    setCouponCode(clean);
    showToast(`Coupon ${clean} applied`);
    return true;
  };
  const removeCoupon = () => {
    setCouponCode('');
    showToast('Coupon removed', 'info');
  };

  const placeOrder = async (delivery: DeliveryDetails, checkoutId: string) => {
    const items = cart.map(item => ({ productId: item.productId, packSize: item.selectedPackSize, quantity: item.quantity }));
    const order = await api<CustomerOrder>('/orders', 'POST', {
      ...delivery, checkoutId, couponCode, expectedTotal: totalPayable,
      items,
    });
    const orderedQuantities = new Map(items.map(item => [item.productId + ':' + item.packSize, item.quantity]));
    saveCart(latestLines.current.flatMap(line => {
      const ordered = orderedQuantities.get(line.productId + ':' + line.selectedPackSize) ?? 0;
      const quantity = line.quantity - ordered;
      return quantity > 0 ? [{ ...line, quantity }] : [];
    }));
    void refreshCatalog();
    return order;
  };

  return { cart, addToCart, removeFromCart, updateCartQuantity, clearCart, couponCode, appliedCouponDiscount,
    applyCoupon, removeCoupon, cartSubtotal, deliveryFee, totalPayable, cartItemCount, placeOrder };
}
