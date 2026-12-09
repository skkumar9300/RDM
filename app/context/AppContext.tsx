import { createContext, useContext, type ReactNode } from 'react';
import { useCatalog } from './store/useCatalog';
import { useCustomerSession } from './store/useCustomerSession';
import { useNavigation } from './store/useNavigation';
import { usePantry } from './store/usePantry';
import { useStorePreferences } from './store/useStorePreferences';
import { useToasts } from './store/useToasts';

function useAppState() {
  const navigation = useNavigation();
  const catalog = useCatalog();
  const notifications = useToasts();
  const pantry = usePantry(catalog, notifications.showToast);
  const preferences = useStorePreferences(notifications.showToast);
  const customer = useCustomerSession();
  return { ...navigation, ...catalog, ...pantry, ...preferences, ...customer, ...notifications };
}

const AppContext = createContext<ReturnType<typeof useAppState> | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const state = useAppState();
  return <AppContext.Provider value={state}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}
