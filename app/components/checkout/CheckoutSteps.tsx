import { useApp } from '../../context/AppContext';

export function CheckoutSteps({ signedIn }: { signedIn: boolean }) {
  const { setActiveView } = useApp();
  const current = signedIn ? 2 : 1;
  const steps = ['Cart', 'Sign in', 'Delivery', 'Confirmation'];

  return (
    <nav aria-label="Checkout progress" className="mx-auto mb-7 max-w-2xl">
      <ol className="grid grid-cols-4 gap-1 text-center text-xs font-semibold sm:text-sm">
        {steps.map((step, index) => (
          <li key={step} aria-current={index === current ? 'step' : undefined} className="flex min-w-0 flex-col items-center gap-1.5">
            <span aria-hidden="true" className={'grid size-8 place-items-center rounded-full ' +
              (index === current ? 'bg-primary text-on-primary' : 'bg-surface-container text-on-surface-variant')}>
              {index < current ? '✓' : index + 1}
            </span>
            {index === 0 ? (
              <button type="button" className="text-primary hover:underline" onClick={() => setActiveView('cart')}>{step}</button>
            ) : <span className={index === current ? 'font-bold text-primary' : 'text-on-surface-variant'}>{step}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
