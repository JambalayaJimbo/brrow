import React, { JSX } from 'react';
import Health from '../components/Health';
import DialogDemo from '../components/ui/DialogDemo';
import DropdownDemo from '../components/ui/DropdownDemo';
import ToastDemo from '../components/ui/ToastDemo';

export default function Home(): JSX.Element {
  return (
    <div>
      <h1 className="text-2xl font-semibold">Welcome to brrow</h1>
      <p className="mt-2 text-slate-600 dark:text-slate-400">TypeScript + React + Vite — simple SPA template</p>

      <div className="mt-6">
        <Health />
      </div>

      <section className="mt-8">
        <h2 className="text-lg font-medium">Color tokens (Tailwind) — examples</h2>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Use these tokens via Tailwind classes like <code className="font-mono px-1 rounded bg-slate-100 dark:bg-slate-800">bg-brand-500</code> or <code className="font-mono px-1 rounded bg-slate-100 dark:bg-slate-800">text-accent-600</code>.</p>

        <div className="mt-4 grid grid-cols-3 gap-4 sm:grid-cols-6">
          <div className="flex flex-col items-center gap-2">
            <div className="w-16 h-12 rounded-md bg-brand-500 shadow-md" />
            <div className="text-xs text-slate-500">brand-500</div>
          </div>

          <div className="flex flex-col items-center gap-2">
            <div className="w-16 h-12 rounded-md bg-brand-700 shadow-md" />
            <div className="text-xs text-slate-500">brand-700</div>
          </div>

          <div className="flex flex-col items-center gap-2">
            <div className="w-16 h-12 rounded-md bg-accent-500 shadow-md" />
            <div className="text-xs text-slate-500">accent-500</div>
          </div>

          <div className="flex flex-col items-center gap-2">
            <div className="w-16 h-12 rounded-md bg-accent-700 shadow-md" />
            <div className="text-xs text-slate-500">accent-700</div>
          </div>

          <div className="flex flex-col items-center gap-2">
            <div className="w-16 h-12 rounded-md bg-muted-100 shadow-md border border-slate-100 dark:border-slate-800" />
            <div className="text-xs text-slate-500">muted-100</div>
          </div>

          <div className="flex flex-col items-center gap-2">
            <div className="w-16 h-12 rounded-md bg-muted-700 shadow-md" />
            <div className="text-xs text-slate-500">muted-700</div>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-3 items-center">
          <button className="px-4 py-2 rounded-md bg-brand-600 text-white hover:bg-brand-700 transition">Primary (brand)</button>
          <button className="px-4 py-2 rounded-md bg-accent-600 text-white hover:bg-accent-700 transition">Accent</button>
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-muted-100 text-sm text-muted-700">Badge</span>

          <div className="ml-4 flex items-center gap-3">
            <DialogDemo />
            <DropdownDemo />
            <ToastDemo />
          </div>
        </div>
      </section>
    </div>
  );
}
