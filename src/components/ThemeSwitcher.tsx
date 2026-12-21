import React from 'react';
import { Sun, Moon, SunMoon } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { ThemeMode } from '../types';

interface ThemeSwitcherProps {
  compact?: boolean;
}

const OPTIONS: { mode: ThemeMode; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { mode: 'light', label: 'Light', icon: Sun },
  { mode: 'dark', label: 'Dark', icon: Moon },
  { mode: 'auto', label: 'Auto', icon: SunMoon },
];

export const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({ compact = false }) => {
  const { theme, setTheme } = useApp();

  return (
    <div
      role="group"
      aria-label="Theme mode"
      className={`${compact ? 'hidden sm:inline-flex' : 'inline-flex'} items-center p-1 rounded-full bg-surface-container-low dark:bg-dark-surface-container-low border border-outline-variant dark:border-dark-outline-variant shrink-0`}
    >
      {OPTIONS.map(({ mode, label, icon: Icon }) => {
        const active = theme === mode;
        return (
          <button
            key={mode}
            type="button"
            onClick={() => setTheme(mode)}
            aria-label={`${label} theme`}
            aria-pressed={active}
            className={`min-h-[32px] px-2.5 rounded-full text-xs font-label font-bold uppercase tracking-[0.08em] inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors duration-150 whitespace-nowrap shrink-0 ${
              active
                ? 'bg-primary text-on-primary'
                : 'text-on-surface-variant dark:text-dark-on-surface-variant hover:text-on-surface dark:hover:text-dark-on-surface'
            }`}
          >
            <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            {!compact && <span className="hidden sm:inline">{label}</span>}
          </button>
        );
      })}
    </div>
  );
};
