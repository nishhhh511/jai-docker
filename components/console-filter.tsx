"use client"

if (typeof window !== 'undefined') {
  const originalWarn = console.warn;
  const originalError = console.error;

  // Suppress known deprecation and animation warnings
  const suppressedPatterns = [
    'THREE.Clock: This module has been deprecated',
    'THREE.Timer',
    'You are trying to animate opacity from "undefined"',
  ];

  const shouldSuppress = (args: unknown[]) => {
    const msg = args[0];
    if (msg && typeof msg === 'string') {
      return suppressedPatterns.some(pattern => msg.includes(pattern));
    }
    return false;
  };

  console.warn = function(...args) {
    if (shouldSuppress(args)) return;
    originalWarn.apply(console, args);
  };

  console.error = function(...args) {
    if (shouldSuppress(args)) return;
    originalError.apply(console, args);
  };
}

export function ConsoleFilter() {
  return null;
}
