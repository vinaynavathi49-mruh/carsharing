/**
 * SceneContext — manages the Day/Night environment toggle independently
 * from the UI dark/light theme (ThemeContext).
 *
 * isDaytime = true  → bright daylight environment, lighter hero overlays
 * isDaytime = false → dark night environment, headlights prominent
 *
 * Persisted in localStorage as 'driveshare_scene'.
 */
import React, { createContext, useContext, useState, useEffect } from 'react';

const SceneContext = createContext();

export function SceneProvider({ children }) {
  const [isDaytime, setIsDaytime] = useState(() => {
    const saved = localStorage.getItem('driveshare_scene');
    return saved !== null ? saved === 'day' : true; // default day
  });

  useEffect(() => {
    localStorage.setItem('driveshare_scene', isDaytime ? 'day' : 'night');
  }, [isDaytime]);

  const toggleScene = () => setIsDaytime(prev => !prev);

  return (
    <SceneContext.Provider value={{ isDaytime, setIsDaytime, toggleScene }}>
      {children}
    </SceneContext.Provider>
  );
}

export function useScene() {
  const ctx = useContext(SceneContext);
  if (!ctx) throw new Error('useScene must be used within SceneProvider');
  return ctx;
}
