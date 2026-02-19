import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

describe('App routing', () => {
  test('navigates from Home to About via links', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={["/"]}>
        <App />
      </MemoryRouter>
    );

    // Home content
    expect(screen.getByText(/Welcome to brrow/i)).toBeInTheDocument();

    // navigate to About
    await user.click(screen.getByRole('link', { name: /about/i }));

    // About content appears
    expect(await screen.findByText(/This is a minimal starter/i)).toBeInTheDocument();
  });

  test('renders About when starting at /about', () => {
    render(
      <MemoryRouter initialEntries={["/about"]}>
        <App />
      </MemoryRouter>
    );

    // target the page heading specifically (not the nav link)
    expect(screen.getByRole('heading', { name: /^About$/ })).toBeInTheDocument();
  });
});
