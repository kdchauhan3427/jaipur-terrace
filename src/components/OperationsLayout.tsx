import React, { useState } from 'react';
import {
  Coffee,
  CalendarDays,
  Package,
  UtensilsCrossed,
  Armchair,
  Quote,
  MessageSquareHeart,
  SlidersHorizontal,
  Store,
  ShieldCheck,
  PanelLeftClose,
  PanelLeftOpen,
  Menu,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { AppRoute } from '../types';
import { ThemeSwitcher } from './ThemeSwitcher';

interface NavItem {
  route: AppRoute;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const OPS_MODULES: NavItem[] = [
  { route: 'staff-schedule', label: 'Staff Schedule', icon: CalendarDays },
  { route: 'inventory', label: 'Inventory', icon: Package },
  { route: 'menu-management', label: 'Menu Management', icon: UtensilsCrossed },
  { route: 'table-management', label: 'Table Management', icon: Armchair },
  { route: 'testimonials', label: 'Testimonials', icon: Quote },
  { route: 'google-reviews', label: 'Google Reviews', icon: MessageSquareHeart },
  { route: 'website-settings', label: 'Website Settings', icon: SlidersHorizontal },
];

export const OperationsLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { route, navigate, sidebarCollapsed, toggleSidebar } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (next: AppRoute) => {
    setMobileOpen(false);
    navigate(next);
  };

  return (
    <div className="min-h-screen flex bg-surface dark:bg-dark-surface text-on-surface dark:text-dark-on-surface">
      {/* Mobile Sidebar Backdrop */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-on-surface/40 lg:hidden"
          aria-hidden="true"
        />
      )}

      {/* Collapsible Operations Sidebar */}
      <aside
        data-collapsed={sidebarCollapsed ? 'true' : 'false'}
        className={`fixed inset-y-0 left-0 z-50 lg:static lg:z-auto min-h-screen shrink-0 bg-surface-container-low dark:bg-dark-surface-container-low border-r border-outline-variant dark:border-dark-outline-variant flex-col justify-between transition-[width] duration-200 ease-out ${
          sidebarCollapsed ? 'w-[76px]' : 'w-[260px]'
        } ${mobileOpen ? 'flex w-[260px]' : 'hidden lg:flex'}`}
      >
        <div className="flex flex-col gap-4 p-4">
          {/* Brand & Collapse Toggle */}
          <div className="flex items-center justify-between gap-2 pb-4 border-b border-outline-variant dark:border-dark-outline-variant">
            <button
              type="button"
              onClick={() => handleNav('website')}
              className="flex items-center gap-2.5 text-on-surface dark:text-dark-on-surface text-left min-w-0 cursor-pointer"
            >
              <span className="w-10 h-10 shrink-0 rounded-full bg-primary text-on-primary inline-flex items-center justify-center">
                <Coffee className="w-5 h-5" aria-hidden="true" />
              </span>
              {(!sidebarCollapsed || mobileOpen) && (
                <div className="flex flex-col min-w-0">
                  <span className="font-title text-[16px] font-semibold text-on-surface dark:text-dark-on-surface leading-tight truncate">
                    Jaipur Terrace
                  </span>
                  <span className="font-label text-[11px] font-bold uppercase tracking-[0.1em] text-on-surface-variant dark:text-dark-on-surface-variant truncate">
                    Demo Admin
                  </span>
                </div>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                if (mobileOpen) setMobileOpen(false);
                else toggleSidebar();
              }}
              aria-label={
                mobileOpen
                  ? 'Close sidebar'
                  : sidebarCollapsed
                    ? 'Expand sidebar'
                    : 'Collapse sidebar'
              }
              className="w-9 h-9 shrink-0 rounded-full bg-surface dark:bg-dark-surface border border-outline-variant dark:border-dark-outline-variant text-on-surface-variant dark:text-dark-on-surface-variant hover:text-on-surface dark:hover:text-dark-on-surface inline-flex items-center justify-center cursor-pointer transition-colors duration-150"
            >
              {mobileOpen ? (
                <X className="w-4 h-4" aria-hidden="true" />
              ) : sidebarCollapsed ? (
                <PanelLeftOpen className="w-4 h-4" aria-hidden="true" />
              ) : (
                <PanelLeftClose className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>

          {/* Primary Sidebar Modules */}
          <nav aria-label="Operations modules" className="flex flex-col gap-1">
            {OPS_MODULES.map(({ route: itemRoute, label, icon: Icon }) => {
              const active = route === itemRoute;
              return (
                <button
                  key={itemRoute}
                  type="button"
                  title={label}
                  onClick={() => handleNav(itemRoute)}
                  aria-current={active ? 'page' : undefined}
                  className={`min-h-[44px] px-3 py-2 rounded-md text-[14px] font-semibold flex items-center gap-3 cursor-pointer transition-colors duration-150 whitespace-nowrap text-left ${
                    sidebarCollapsed && !mobileOpen ? 'justify-center px-2' : ''
                  } ${
                    active
                      ? 'bg-primary-container dark:bg-dark-primary-container text-on-primary-container dark:text-dark-on-primary-container'
                      : 'text-on-surface-variant dark:text-dark-on-surface-variant hover:bg-surface-container dark:hover:bg-dark-surface-container hover:text-on-surface dark:hover:text-dark-on-surface'
                  }`}
                >
                  <Icon className="w-5 h-5 shrink-0" aria-hidden="true" />
                  {(!sidebarCollapsed || mobileOpen) && (
                    <span className="truncate">{label}</span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer Links */}
        <div className="flex flex-col gap-1 p-4 border-t border-outline-variant dark:border-dark-outline-variant">
          <button
            type="button"
            title="Demo App Site"
            onClick={() => handleNav('website')}
            className={`min-h-[44px] px-3 py-2 rounded-md text-[14px] font-semibold text-on-surface-variant dark:text-dark-on-surface-variant hover:bg-surface-container dark:hover:bg-dark-surface-container hover:text-on-surface dark:hover:text-dark-on-surface flex items-center gap-3 cursor-pointer transition-colors duration-150 whitespace-nowrap ${
              sidebarCollapsed && !mobileOpen ? 'justify-center px-2' : ''
            }`}
          >
            <Store className="w-5 h-5 shrink-0" aria-hidden="true" />
            {(!sidebarCollapsed || mobileOpen) && <span>Demo App Site</span>}
          </button>
          <button
            type="button"
            title="2FA Login"
            onClick={() => handleNav('login')}
            className={`min-h-[44px] px-3 py-2 rounded-md text-[14px] font-semibold text-on-surface-variant dark:text-dark-on-surface-variant hover:bg-surface-container dark:hover:bg-dark-surface-container hover:text-on-surface dark:hover:text-dark-on-surface flex items-center gap-3 cursor-pointer transition-colors duration-150 whitespace-nowrap ${
              sidebarCollapsed && !mobileOpen ? 'justify-center px-2' : ''
            }`}
          >
            <ShieldCheck className="w-5 h-5 shrink-0" aria-hidden="true" />
            {(!sidebarCollapsed || mobileOpen) && <span>2FA Login</span>}
          </button>
        </div>
      </aside>

      {/* Main Content Column */}
      <div className="flex-1 min-w-0 flex flex-col justify-between min-h-screen">
        <header className="sticky top-0 z-30 bg-surface dark:bg-dark-surface border-b border-outline-variant dark:border-dark-outline-variant">
          <div className="max-w-[1080px] mx-auto px-4 lg:px-8 py-3.5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
                className="lg:hidden w-10 h-10 rounded-full bg-surface-container-low dark:bg-dark-surface-container-low border border-outline-variant dark:border-dark-outline-variant text-on-surface dark:text-dark-on-surface inline-flex items-center justify-center cursor-pointer shrink-0"
              >
                <Menu className="w-5 h-5" aria-hidden="true" />
              </button>
              <span className="font-label text-[12px] font-bold uppercase tracking-[0.1em] text-on-surface-variant dark:text-dark-on-surface-variant truncate">
                C-Scheme Outlet · Operations Demo
              </span>
            </div>

            <ThemeSwitcher />
          </div>
        </header>

        <main className="max-w-[1080px] w-full mx-auto px-4 lg:px-8 py-8 flex flex-col gap-8 flex-1">
          {children}
        </main>

        <footer className="border-t border-outline-variant dark:border-dark-outline-variant bg-surface-container-low dark:bg-dark-surface-container-low">
          <div className="max-w-[1080px] mx-auto px-4 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[14px] text-on-surface-variant dark:text-dark-on-surface-variant">
              Jaipur Terrace Operations · C-Scheme Outlet
            </span>
            <span className="font-mono text-[13px] font-medium text-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
              C-SCHEME-POS-02
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
};
