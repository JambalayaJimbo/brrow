import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Button from './Button';

test('Button renders and responds to clicks', async () => {
  const user = userEvent.setup();
  const handle = vi.fn();
  render(<Button onClick={handle}>Click me</Button>);
  expect(screen.getByRole('button', { name: /click me/i })).toBeInTheDocument();
  await user.click(screen.getByRole('button', { name: /click me/i }));
  expect(handle).toHaveBeenCalled();
});
