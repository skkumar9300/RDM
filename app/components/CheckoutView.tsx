import { useEffect, useRef, useState } from 'react';
import { useApp } from '../context/AppContext';
import type { CustomerOrder, DeliveryDetails } from '../types';
import { ApiError, newCheckoutId } from '../api/client';
import { CustomerAuthForm } from './CustomerAuthForm';
import { CheckoutSteps } from './checkout/CheckoutSteps';
import { DeliveryForm } from './checkout/DeliveryForm';
import { CheckoutSummary } from './checkout/CheckoutSummary';
import { OrderConfirmation } from './checkout/OrderConfirmation';

export function CheckoutView() {
  const {
    cart, couponCode, currentUser, customerSessionLoading, expireCustomerSession,
    placeOrder, refreshCatalog, rememberCustomerDelivery, setActiveView, totalPayable,
  } = useApp();
  const [confirmedOrder, setConfirmedOrder] = useState<CustomerOrder | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const checkout = useRef<{ signature: string; id: string } | null>(null);
  const draft = useRef<{ customerId: string; details: DeliveryDetails } | null>(null);
  const requestPending = useRef(false);

  useEffect(() => { window.scrollTo(0, 0); }, []);

  const handleSubmit = async (delivery: DeliveryDetails) => {
    if (requestPending.current || !cart.length || !currentUser) return;

    draft.current = { customerId: currentUser.id, details: delivery };
    const signature = JSON.stringify([currentUser.id, delivery, couponCode, cart.map(item => [item.productId, item.selectedPackSize, item.quantity])]);
    requestPending.current = true;
    setSubmitting(true);
    setError('');
    try {
      if (checkout.current?.signature !== signature) checkout.current = { signature, id: newCheckoutId() };
      const order = await placeOrder(delivery, checkout.current.id);
      rememberCustomerDelivery(order);
      setConfirmedOrder(order);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Could not place the order. Please try again.');
      if (error instanceof ApiError && error.status === 401) {
        expireCustomerSession();
      } else {
        void refreshCatalog();
      }
    } finally {
      requestPending.current = false;
      setSubmitting(false);
    }
  };

  if (confirmedOrder) {
    return <OrderConfirmation order={confirmedOrder} />;
  }

  if (!cart.length) {
    return (
      <section className="mx-auto max-w-lg px-4 py-14 text-center">
        <h1 className="font-headline text-2xl font-bold text-primary">Your cart is empty</h1>
        <button type="button" className="mt-4 rounded-full bg-primary px-5 py-2.5 font-bold text-on-primary" onClick={() => setActiveView('collection')}>
          Browse products
        </button>
      </section>
    );
  }

  const details = currentUser && (draft.current?.customerId === currentUser.id ? draft.current.details : {
    customerName: currentUser.name,
    shopName: currentUser.shopName,
    phone: currentUser.deliveryPhone || currentUser.phone,
    alternatePhone: currentUser.alternatePhone,
    address: currentUser.address,
    landmark: currentUser.landmark,
    city: currentUser.city,
    state: currentUser.state,
    pincode: currentUser.pincode,
  });

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <CheckoutSteps signedIn={Boolean(currentUser)} />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {currentUser && details ? (
          <DeliveryForm key={currentUser.id} details={details} total={totalPayable} submit={handleSubmit} submitting={submitting} error={error} />
        ) : (
          <section className="rounded-xl bg-surface-container-lowest p-5 sm:p-8 lg:col-span-7 gold-filigree-card">
            <h1 className="mb-2 font-headline text-2xl font-bold text-primary">Sign in to checkout</h1>
            {!customerSessionLoading && <p className="mb-5 text-sm text-on-surface-variant">Your cart stays saved while you sign in or create an account.</p>}
            <CustomerAuthForm onSuccess={() => setError('')} />
          </section>
        )}
        <CheckoutSummary />
      </div>
    </div>
  );
}
