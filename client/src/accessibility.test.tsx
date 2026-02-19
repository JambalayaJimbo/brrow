import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { MemoryRouter } from 'react-router-dom';

import App from './App';
import Button from './components/ui/Button';
import DialogDemo from './components/ui/DialogDemo';

describe('accessibility (axe)', () => {
  test('App has no detectable accessibility violations', async () => {
    const { container } = render(
      <MemoryRouter initialEntries={["/"]}>
        <App />
      </MemoryRouter>
    );

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('Button has no detectable accessibility violations', async () => {
    const { container } = render(<Button>Click me</Button>);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('DialogDemo has no detectable accessibility violations when opened', async () => {
    const user = userEvent.setup();
    const { container } = render(<DialogDemo />);

    // open the dialog so its content is present in the DOM
    await user.click(screen.getByRole('button', { name: /open dialog/i }));

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});