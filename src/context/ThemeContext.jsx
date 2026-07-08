import React, { createContext, useContext, useState, useMemo } from 'react';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [colorTheme, setColorTheme] = useState('indigo');

  const themeClasses = useMemo(() => {
    return {
      indigo: {
        primary: 'text-indigo-400',
        border: 'border-indigo-500/30',
        activeBorder: 'border-indigo-500',
        bg: 'bg-indigo-500/10',
        accent: 'indigo',
        gradient: 'from-indigo-600 to-blue-500',
        glow: 'shadow-indigo-500/20'
      },
      emerald: {
        primary: 'text-emerald-400',
        border: 'border-emerald-500/30',
        activeBorder: 'border-emerald-500',
        bg: 'bg-emerald-500/10',
        accent: 'emerald',
        gradient: 'from-emerald-600 to-teal-500',
        glow: 'shadow-emerald-500/20'
      },
      cyan: {
        primary: 'text-cyan-400',
        border: 'border-cyan-500/30',
        activeBorder: 'border-cyan-500',
        bg: 'bg-cyan-500/10',
        accent: 'cyan',
        gradient: 'from-cyan-600 to-blue-400',
        glow: 'shadow-cyan-500/20'
      }
    }[colorTheme];
  }, [colorTheme]);

  return (
    <ThemeContext.Provider value={{ colorTheme, setColorTheme, themeClasses }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
