import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import Login from './Login';

const mockNavigate = jest.fn();

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate,
}));

describe('Login Component', () => {
  const mockLogin = jest.fn();
  const defaultAuthContext = {
    login: mockLogin,
    error: null,
    loading: false,
    user: null,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  const renderLogin = (authContextValue = defaultAuthContext) => {
    return render(
      <AuthContext.Provider value={authContextValue}>
        <MemoryRouter>
          <Login />
        </MemoryRouter>
      </AuthContext.Provider>
    );
  };

  test('renders all form elements and texts correctly', () => {
    renderLogin();

    expect(screen.getByText('💰')).toBeInTheDocument();
    expect(screen.getByText('FinTrack')).toBeInTheDocument();
    expect(screen.getByText('Take control of your finances. Track expenses, set budgets, and achieve financial freedom.')).toBeInTheDocument();
    
    expect(screen.getByText('Welcome Back')).toBeInTheDocument();
    expect(screen.getByText('Sign in to your account to continue')).toBeInTheDocument();
    
    expect(screen.getByText('Email Address')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Enter your email')).toBeInTheDocument();
    
    expect(screen.getByText('Password')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Enter your password')).toBeInTheDocument();
    
    expect(screen.getByRole('button', { name: /Sign In/i })).toBeInTheDocument();
    expect(screen.getByText("Don't have an account?")).toBeInTheDocument();
    expect(screen.getByText('Create one')).toBeInTheDocument();
  });

  test('updates inputs on user type', () => {
    renderLogin();

    const emailInput = screen.getByPlaceholderText('Enter your email');
    const passwordInput = screen.getByPlaceholderText('Enter your password');

    fireEvent.change(emailInput, { target: { value: 'user@test.com' } });
    fireEvent.change(passwordInput, { target: { value: 'password123' } });

    expect(emailInput.value).toBe('user@test.com');
    expect(passwordInput.value).toBe('password123');
  });

  test('displays error message if login failed', () => {
    const errorAuthContext = {
      ...defaultAuthContext,
      error: 'Invalid credentials',
    };
    renderLogin(errorAuthContext);

    expect(screen.getByText('Invalid credentials')).toBeInTheDocument();
  });

  test('submits form and calls authContext login', async () => {
    renderLogin();

    const emailInput = screen.getByPlaceholderText('Enter your email');
    const passwordInput = screen.getByPlaceholderText('Enter your password');
    const submitButton = screen.getByRole('button', { name: /Sign In/i });

    fireEvent.change(emailInput, { target: { value: 'user@test.com' } });
    fireEvent.change(passwordInput, { target: { value: 'password123' } });
    fireEvent.click(submitButton);

    expect(mockLogin).toHaveBeenCalledTimes(1);
    expect(mockLogin).toHaveBeenCalledWith({
      email: 'user@test.com',
      password: 'password123',
    });
  });

  test('shows loading state when submitting', async () => {
    let resolveLogin;
    const pendingPromise = new Promise((resolve) => {
      resolveLogin = resolve;
    });
    const loadingAuthContext = {
      ...defaultAuthContext,
      login: () => pendingPromise,
    };
    renderLogin(loadingAuthContext);

    const emailInput = screen.getByPlaceholderText('Enter your email');
    const passwordInput = screen.getByPlaceholderText('Enter your password');
    const submitButton = screen.getByRole('button', { name: /Sign In/i });

    fireEvent.change(emailInput, { target: { value: 'user@test.com' } });
    fireEvent.change(passwordInput, { target: { value: 'password123' } });
    fireEvent.click(submitButton);

    expect(submitButton).toBeDisabled();
    expect(screen.getByText('Signing in...')).toBeInTheDocument();

    resolveLogin();
  });
});
