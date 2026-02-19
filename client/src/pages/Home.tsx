import React from 'react';
import Health from '../components/Health';

export default function Home(): JSX.Element {
  return (
    <div>
      <h1>Welcome to brrow</h1>
      <p>TypeScript + React + Vite — simple SPA template</p>
      <Health />
    </div>
  );
}
