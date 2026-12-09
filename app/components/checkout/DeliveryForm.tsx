import type { FormEvent } from 'react';
import type { DeliveryDetails } from '../../types';

const input = 'mt-1.5 block w-full rounded-lg border border-outline-variant/55 bg-surface px-3.5 py-2.5 text-sm focus:outline-2 focus:outline-primary';
const label = 'block min-w-0 text-sm font-bold';
const optional = 'ml-1 text-xs font-normal text-on-surface-variant';

type Props = {
  details: DeliveryDetails;
  total: number;
  submit: (details: DeliveryDetails) => void;
  submitting: boolean;
  error: string;
};

export function DeliveryForm({ details, total, submit, submitting, error }: Props) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (name: string) => String(data.get(name) ?? '');

    submit({
      customerName: value('customerName'),
      shopName: value('shopName'),
      phone: value('phone'),
      alternatePhone: value('alternatePhone'),
      address: value('address'),
      landmark: value('landmark'),
      city: value('city'),
      state: value('state'),
      pincode: value('pincode'),
    });
  }

  return (
    <section className="rounded-xl bg-surface-container-lowest p-5 sm:p-8 lg:col-span-7 gold-filigree-card">
      <h1 className="mb-5 font-headline text-2xl font-bold text-primary">Delivery details</h1>
      <form onSubmit={handleSubmit} className="space-y-5">
        <fieldset disabled={submitting} className="grid min-w-0 gap-4 sm:grid-cols-2">
          <label className={label}>
            Full name
            <input className={input} name="customerName" autoComplete="name" maxLength={120} defaultValue={details.customerName} required />
          </label>
          <label className={label}>
            Shop name <span className={optional}>Optional</span>
            <input className={input} name="shopName" autoComplete="organization" maxLength={160} defaultValue={details.shopName} />
          </label>
          <label className={label}>
            Mobile number
            <input className={input} type="tel" name="phone" inputMode="numeric" autoComplete="tel-national"
              pattern="[6-9][0-9]{9}" maxLength={10} defaultValue={details.phone} required />
          </label>
          <label className={label}>
            Alternate mobile number <span className={optional}>Optional</span>
            <input className={input} type="tel" name="alternatePhone" inputMode="numeric"
              pattern="[6-9][0-9]{9}" maxLength={10} defaultValue={details.alternatePhone} />
          </label>
          <label className={label + ' sm:col-span-2'}>
            Delivery address
            <textarea className={input} name="address" rows={2} autoComplete="street-address"
              maxLength={500} defaultValue={details.address} placeholder="House or shop number, street and locality" required />
          </label>
          <label className={label + ' sm:col-span-2'}>
            Landmark <span className={optional}>Optional</span>
            <input className={input} name="landmark" maxLength={160} defaultValue={details.landmark}
              placeholder="For example, near the post office" />
          </label>
          <div className="grid min-w-0 gap-4 sm:col-span-2 sm:grid-cols-3">
            <label className={label}>
              City or district
              <input className={input} name="city" autoComplete="address-level2" maxLength={100} defaultValue={details.city} required />
            </label>
            <label className={label}>
              State
              <input className={input} name="state" autoComplete="address-level1" maxLength={100} defaultValue={details.state} required />
            </label>
            <label className={label}>
              PIN code
              <input className={input} name="pincode" inputMode="numeric" autoComplete="postal-code"
                pattern="[1-9][0-9]{5}" maxLength={6} defaultValue={details.pincode} required />
            </label>
          </div>
        </fieldset>
        <p className="rounded-lg bg-surface-container-low px-3.5 py-3 text-sm text-on-surface-variant">
          Payment by cash on delivery or UPI through WhatsApp confirmation.
        </p>
        {error && <p role="alert" className="rounded-lg bg-error-container/35 p-3 text-sm font-medium text-error">{error}</p>}
        <button type="submit" disabled={submitting}
          className="w-full rounded-full bg-primary px-5 py-3 font-bold text-on-primary hover:bg-primary-dark disabled:opacity-50">
          {submitting ? 'Saving order…' : 'Place order · ₹' + total.toLocaleString('en-IN')}
        </button>
      </form>
    </section>
  );
}
