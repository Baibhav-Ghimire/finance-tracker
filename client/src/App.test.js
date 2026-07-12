import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders App and redirects to Login screen', () => {
  render(<App />);
  expect(screen.getByText('Welcome Back')).toBeInTheDocument();
  expect(screen.getByText('Sign in to your account to continue')).toBeInTheDocument();
});

