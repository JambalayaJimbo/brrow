import React, { JSX } from 'react';

export default function About(): JSX.Element {
  return (
    <div>
      <h1>About</h1>
      <p>This is a minimal starter for a TypeScript + React + Vite SPA backed by Express.</p>
      <p>Use the <code className="font-mono bg-slate-100 dark:bg-slate-800 px-1 rounded text-sm">/api/</code> endpoints for backend functionality.</p>
    </div>
  );
}
