import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import DialogDemo from './DialogDemo';
import { expect, test } from 'vitest';

test('Dialog opens and shows content', async () => {
  const user = userEvent.setup();
  render(<DialogDemo />);
  expect(screen.getByRole('button', { name: /open dialog/i })).toBeInTheDocument();
  await user.click(screen.getByRole('button', { name: /open dialog/i }));
  expect(await screen.findByText(/demo dialog/i)).toBeInTheDocument();
});
