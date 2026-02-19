import React, { JSX, useEffect, useState } from 'react';

type Health = { status: string } | { error: string } | null;

export default function Health(): JSX.Element {
  const [health, setHealth] = useState<Health>(null);
  const [loading, setLoading] = useState(false);

  const fetchHealth = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/health');
      if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
      const json: { status: string } = await res.json();
      setHealth(json);
    } catch (err: any) {
      setHealth({ error: err?.message ?? 'Unknown error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHealth();
  }, []);

  return (
    <section className="mt-3">
      <strong>Backend status:</strong>{' '}
      {loading ? (
        <em>checking…</em>
      ) : health === null ? (
        <em>n/a</em>
      ) : 'status' in health ? (
        <code className="text-green-500">{health.status}</code>
      ) : (
        <code className="text-red-400">{health.error}</code>
      )}
      <div className="mt-2">
        <button
          onClick={fetchHealth}
          className="inline-flex items-center gap-2 px-3 py-2 rounded-md border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
        >
          Refresh
        </button>
      </div>
    </section>
  );
}
