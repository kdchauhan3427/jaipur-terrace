import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { INITIAL_STATE } from '../data/seed';
import type {
  AppRoute,
  AuthSession,
  MenuCategory,
  PersistedAppState,
  ThemeMode,
  WebsiteSettings,
} from '../types';

const STORAGE_KEY = 'jaipur_terrace_state_v1';
const THEME_KEY = 'jaipur_theme';
const SIDEBAR_KEY = 'jaipur_sidebar_collapsed';

function readStoredState(): PersistedAppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedAppState>;
    return {
      ...INITIAL_STATE,
      ...parsed,
      settings: {
        ...INITIAL_STATE.settings,
        ...(parsed.settings || {}),
      },
      cart: parsed.cart || INITIAL_STATE.cart,
    };
  } catch {
    return INITIAL_STATE;
  }
}

function readStoredTheme(): ThemeMode {
  try {
    const value = localStorage.getItem(THEME_KEY);
    if (value === 'light' || value === 'dark' || value === 'auto') return value;
    return 'light';
  } catch {
    return 'light';
  }
}

function readStoredSidebar(): boolean {
  try {
    return localStorage.getItem(SIDEBAR_KEY) === 'true';
  } catch {
    return false;
  }
}

interface AppContextValue {
  route: AppRoute;
  navigate: (next: AppRoute, sectionId?: string) => void;
  theme: ThemeMode;
  setTheme: (mode: ThemeMode) => void;
  sidebarCollapsed: boolean;
  toggleSidebar: () => void;
  state: PersistedAppState;
  // Storefront cart
  addToCart: (dishId: number) => void;
  decrementCart: (dishId: number) => void;
  removeFromCart: (dishId: number) => void;
  placeWhatsAppOrder: () => string;
  // Reservations
  addReservation: (name: string, phone: string, slot: string, zone: string) => void;
  // Staff schedule
  toggleShiftStatus: (id: number) => void;
  // Inventory
  restockItem: (id: number) => void;
  // Menu management
  toggleDishAvailability: (id: number) => void;
  addDish: (name: string, price: number, category: MenuCategory) => void;
  // Table management
  cycleTableStatus: (id: number) => void;
  // Testimonials
  toggleTestimonialFeatured: (id: number) => void;
  // Google reviews
  postReviewReply: (id: number, reply: string) => void;
  // Website settings
  updateSettings: (next: WebsiteSettings) => void;
  // Auth
  completeLogin: (session: AuthSession) => void;
  signOut: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [route, setRoute] = useState<AppRoute>('website');
  const [theme, setThemeState] = useState<ThemeMode>(readStoredTheme);
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(readStoredSidebar);
  const [state, setState] = useState<PersistedAppState>(readStoredState);

  // Persist app data
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  // Apply light/dark/auto theme to <html>
  useEffect(() => {
    const apply = (mode: ThemeMode) => {
      const prefersDark =
        typeof window !== 'undefined' &&
        window.matchMedia &&
        window.matchMedia('(prefers-color-scheme: dark)').matches;
      const shouldBeDark = mode === 'dark' || (mode === 'auto' && prefersDark);
      document.documentElement.classList.toggle('dark', shouldBeDark);
    };

    apply(theme);

    if (theme === 'auto' && window.matchMedia) {
      const mq = window.matchMedia('(prefers-color-scheme: dark)');
      const handler = () => apply('auto');
      mq.addEventListener('change', handler);
      return () => mq.removeEventListener('change', handler);
    }
    return undefined;
  }, [theme]);

  const setTheme = useCallback((mode: ThemeMode) => {
    setThemeState(mode);
    try {
      localStorage.setItem(THEME_KEY, mode);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleSidebar = useCallback(() => {
    setSidebarCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(SIDEBAR_KEY, next ? 'true' : 'false');
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const navigate = useCallback((next: AppRoute, sectionId?: string) => {
    setRoute(next);
    if (sectionId) {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const addToCart = useCallback((dishId: number) => {
    setState((prev) => ({
      ...prev,
      cart: {
        ...prev.cart,
        [dishId]: (prev.cart[dishId] || 0) + 1,
      },
    }));
  }, []);

  const decrementCart = useCallback((dishId: number) => {
    setState((prev) => {
      const current = prev.cart[dishId] || 0;
      const nextCart = { ...prev.cart };
      if (current <= 1) {
        delete nextCart[dishId];
      } else {
        nextCart[dishId] = current - 1;
      }
      return { ...prev, cart: nextCart };
    });
  }, []);

  const removeFromCart = useCallback((dishId: number) => {
    setState((prev) => {
      const nextCart = { ...prev.cart };
      delete nextCart[dishId];
      return { ...prev, cart: nextCart };
    });
  }, []);

  const placeWhatsAppOrder = useCallback(() => {
    const orderNumber = `#JT-${2049 + state.directOrdersCount - 14}`;
    setState((prev) => ({
      ...prev,
      directOrdersCount: prev.directOrdersCount + 1,
    }));
    return orderNumber;
  }, [state.directOrdersCount]);

  const addReservation = useCallback(
    (name: string, phone: string, slot: string, zone: string) => {
      setState((prev) => ({
        ...prev,
        reservations: [
          {
            id: Date.now(),
            name,
            phone,
            slot,
            zone,
            createdAt: new Date().toISOString(),
          },
          ...prev.reservations,
        ],
      }));
    },
    []
  );

  const toggleShiftStatus = useCallback((id: number) => {
    setState((prev) => ({
      ...prev,
      shifts: prev.shifts.map((s) => (s.id === id ? { ...s, active: !s.active } : s)),
    }));
  }, []);

  const restockItem = useCallback((id: number) => {
    setState((prev) => ({
      ...prev,
      inventory: prev.inventory.map((i) =>
        i.id === id ? { ...i, qty: i.qty + i.step } : i
      ),
    }));
  }, []);

  const toggleDishAvailability = useCallback((id: number) => {
    setState((prev) => ({
      ...prev,
      menu: prev.menu.map((m) => (m.id === id ? { ...m, available: !m.available } : m)),
    }));
  }, []);

  const addDish = useCallback((name: string, price: number, category: MenuCategory) => {
    setState((prev) => ({
      ...prev,
      menu: [
        {
          id: Date.now(),
          name,
          category,
          tag: category === 'roastery' ? 'Single-Origin · New' : 'Pure Veg · New',
          badge: category === 'roastery' ? 'Roastery Pick' : 'Chef Special',
          desc:
            category === 'roastery'
              ? 'Small-batch seasonal roast poured fresh from our C-Scheme espresso bar.'
              : 'Prepared fresh to order in our C-Scheme wood-fired courtyard kitchen.',
          price,
          available: true,
          storefrontTags: category === 'roastery' ? ['veg', 'jain', 'coffee'] : ['veg'],
        },
        ...prev.menu,
      ],
    }));
  }, []);

  const cycleTableStatus = useCallback((id: number) => {
    setState((prev) => ({
      ...prev,
      tables: prev.tables.map((t) => {
        if (t.id !== id) return t;
        if (t.status === 'available') {
          return { ...t, status: 'occupied', guest: 'Walk-in Party · Active' };
        }
        if (t.status === 'reserved') {
          return { ...t, status: 'occupied', guest: 'Checked In · Active' };
        }
        return { ...t, status: 'available', guest: 'Ready for walk-in' };
      }),
    }));
  }, []);

  const toggleTestimonialFeatured = useCallback((id: number) => {
    setState((prev) => ({
      ...prev,
      testimonials: prev.testimonials.map((t) =>
        t.id === id ? { ...t, featured: !t.featured } : t
      ),
    }));
  }, []);

  const postReviewReply = useCallback((id: number, reply: string) => {
    setState((prev) => ({
      ...prev,
      reviews: prev.reviews.map((r) => (r.id === id ? { ...r, reply } : r)),
    }));
  }, []);

  const updateSettings = useCallback((next: WebsiteSettings) => {
    setState((prev) => ({
      ...prev,
      settings: next,
    }));
  }, []);

  const completeLogin = useCallback((session: AuthSession) => {
    setState((prev) => ({ ...prev, authSession: session }));
  }, []);

  const signOut = useCallback(() => {
    setState((prev) => ({ ...prev, authSession: null }));
  }, []);

  return (
    <AppContext.Provider
      value={{
        route,
        navigate,
        theme,
        setTheme,
        sidebarCollapsed,
        toggleSidebar,
        state,
        addToCart,
        decrementCart,
        removeFromCart,
        placeWhatsAppOrder,
        addReservation,
        toggleShiftStatus,
        restockItem,
        toggleDishAvailability,
        addDish,
        cycleTableStatus,
        toggleTestimonialFeatured,
        postReviewReply,
        updateSettings,
        completeLogin,
        signOut,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
