import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';

import App from './App';
import { renderWithProviders } from './test/test-utils';

describe('App', () => {
  it('renders the task management interface', () => {
    renderWithProviders(<App />);

    expect(
      screen.getByRole('button', {
        name: /add new task/i,
      }),
    ).toBeInTheDocument();
  });
});
