import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import Health from './Health';
import { afterEach, describe, expect, test, vi } from 'vitest';

describe('Health', () => {
  afterEach(() => vi.restoreAllMocks());

  test('shows backend status when API returns ok', async () => {
    vi.stubGlobal('fetch', vi.fn(() =>
      Promise.resolve({ ok: true, json: () => Promise.resolve({ status: 'ok' }) })
    ) as any);

    render(<Health />);

    expect(screen.getByText(/checking/i)).toBeInTheDocument();

    await waitFor(() => expect(screen.getByText('ok')).toBeInTheDocument());
  });

  test('shows error when fetch fails', async () => {
    vi.stubGlobal('fetch', vi.fn(() => Promise.reject(new Error('network'))) as any);

    render(<Health />);

    await waitFor(() => expect(screen.getByText(/network/i)).toBeInTheDocument());
  });
});
