import { useState } from 'react';
import type { FormEvent } from 'react';
import { useApp } from '../../context/AppContext';

export function DeliveryCheck() {
  const { showToast } = useApp();
  const [pincodeInput, setPincodeInput] = useState('');
  const [pincodeResult, setPincodeResult] = useState<string | null>(null);

  const handleCheckPincode = (e: FormEvent) => {
    e.preventDefault();
    const cleanPin = pincodeInput.trim();
    if (!/^\d{6}$/.test(cleanPin)) {
      showToast('Please enter a valid 6-digit Indian PIN code', 'error');
      return;
    }

    if (cleanPin.startsWith('30') || cleanPin.startsWith('31') || cleanPin.startsWith('32') || cleanPin.startsWith('33') || cleanPin.startsWith('34')) {
      setPincodeResult(`SpeedPost Delivery to ${cleanPin}: Next-Day Express Dispatch from Jaipur Mill (Expected in 24-36 hrs)`);
    } else if (cleanPin.startsWith('11') || cleanPin.startsWith('20') || cleanPin.startsWith('12')) {
      setPincodeResult(`SpeedPost Delivery to ${cleanPin} (Delhi-NCR): 2 Business Days via Air Express`);
    } else if (cleanPin.startsWith('56') || cleanPin.startsWith('60') || cleanPin.startsWith('40') || cleanPin.startsWith('50')) {
      setPincodeResult(`SpeedPost Delivery to ${cleanPin}: 2-3 Business Days temperature-controlled dispatch`);
    } else {
      setPincodeResult(`SpeedPost Delivery to ${cleanPin}: Available across all Indian post offices in 3-4 days`);
    }
  };

  return (
    <div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant/30 space-y-2">
      <span className="text-xs font-bold text-on-surface flex items-center gap-1.5">
        <span className="material-symbols-outlined text-secondary text-base">local_shipping</span>
        Estimate Indian Delivery Time
      </span>
      <form onSubmit={handleCheckPincode} className="flex gap-2">
        <input
          type="text"
          maxLength={6}
          value={pincodeInput}
          onChange={(e) => setPincodeInput(e.target.value)}
          placeholder="Enter 6-digit PIN Code (e.g. 302001, 110001)"
          className="flex-1 bg-surface-container-lowest border border-outline-variant/50 rounded-lg px-3 py-2 text-xs text-on-surface placeholder:text-outline focus:outline-primary"
        />
        <button
          type="submit"
          className="bg-secondary text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-secondary/90 transition-colors"
        >
          Check
        </button>
      </form>
      {pincodeResult ? (
        <p className="text-xs font-bold text-secondary bg-secondary-container/40 p-2 rounded border border-secondary/20">
          {pincodeResult}
        </p>
      ) : (
        <p className="text-[11px] text-on-surface-variant">
          🚚 Free express dispatch on orders above ₹499 across all Indian states.
        </p>
      )}
    </div>
  );
}
