import { useCallback, useEffect, useRef, useState } from 'react';
import { api } from '../../api/client';
import type { CustomerOrder, CustomerUser } from '../../types';

type Session = { customer: CustomerUser | null };

export function useCustomerSession() {
  const [currentUser, setCurrentUser] = useState<CustomerUser | null>(null);
  const [customerSessionLoading, setCustomerSessionLoading] = useState(true);
  const [customerSessionError, setCustomerSessionError] = useState('');
  const requestNumber = useRef(0);

  const refreshCustomerSession = useCallback(async () => {
    const request = ++requestNumber.current;
    setCustomerSessionLoading(true);
    setCustomerSessionError('');

    try {
      const { customer } = await api<Session>('/customer/session');
      if (request === requestNumber.current) {
        setCurrentUser(customer);
      }
    } catch (error) {
      if (request === requestNumber.current) {
        setCustomerSessionError(error instanceof Error ? error.message : 'Could not check your sign-in.');
      }
    } finally {
      if (request === requestNumber.current) {
        setCustomerSessionLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    void refreshCustomerSession();
    return () => { requestNumber.current += 1; };
  }, [refreshCustomerSession]);

  async function signInCustomer(form: FormData, register: boolean) {
    const route = register ? '/customer/register' : '/customer/login';
    const { customer } = await api<{ customer: CustomerUser }>(route, 'POST', Object.fromEntries(form));
    setCurrentUser(customer);
  }

  function expireCustomerSession() {
    setCurrentUser(null);
  }

  async function logoutCustomer() {
    await api('/customer/logout', 'POST', {});
    expireCustomerSession();
  }

  function rememberCustomerDelivery(order: CustomerOrder) {
    setCurrentUser(customer => {
      if (!customer || customer.id !== order.customerId) {
        return customer;
      }

      return {
        ...customer,
        name: order.customerName,
        shopName: order.shopName ?? '',
        deliveryPhone: order.phone,
        alternatePhone: order.alternatePhone ?? '',
        address: order.address,
        landmark: order.landmark ?? '',
        city: order.city,
        state: order.state,
        pincode: order.pincode,
      };
    });
  }

  return {
    currentUser, customerSessionLoading, customerSessionError, refreshCustomerSession,
    signInCustomer, logoutCustomer, expireCustomerSession, rememberCustomerDelivery,
  };
}
