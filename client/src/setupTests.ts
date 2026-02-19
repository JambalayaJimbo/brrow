import '@testing-library/jest-dom';
import { toHaveNoViolations } from 'jest-axe';

// register jest-axe matcher for Vitest
expect.extend(toHaveNoViolations as any);
