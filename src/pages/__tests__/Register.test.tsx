// src/pages/__tests__/Register.test.tsx
import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import RegisterPage from '../Register';
import { authAPI, setAuthData } from '@/lib/api';

// Mock modules
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate,
  Link: ({ children, to }: { children: React.ReactNode; to: string }) => (
    <a href={to}>{children}</a>
  ),
}));

jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
      <div {...props}>{children}</div>
    ),
  },
}));

jest.mock('@/lib/api', () => ({
  authAPI: {
    register: jest.fn(),
    sendVerification: jest.fn()
  },
  setAuthData: jest.fn()
}));

// Mock toast
jest.mock('sonner', () => ({
  toast: {
    error: jest.fn(),
    success: jest.fn(),
    warning: jest.fn()
  }
}));

const mockNavigate = jest.fn();

// Mock environment
global.import = { meta: { env: { VITE_API_URL: 'http://localhost:5000' } } } as any;

// Import toast after mock
import { toast } from 'sonner';

// Suppress console.error for expected errors
const originalError = console.error;
beforeAll(() => {
  console.error = jest.fn();
});

afterAll(() => {
  console.error = originalError;
});

describe('RegisterPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (toast.error as jest.Mock).mockClear();
    (toast.success as jest.Mock).mockClear();
    (toast.warning as jest.Mock).mockClear();
  });

  const renderRegisterPage = () => {
    return render(
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <RegisterPage />
      </BrowserRouter>
    );
  };

  const fillRegistrationForm = async (data = {
    username: 'testuser',
    email: 'test@example.com',
    password: 'Test123!',
    confirmPassword: 'Test123!'
  }) => {
    const usernameInput = screen.getByLabelText(/username/i);
    const emailInput = screen.getByLabelText(/email address/i);
    const passwordInput = screen.getByLabelText(/^password$/i);
    const confirmPasswordInput = screen.getByLabelText(/confirm password/i);
    
    await userEvent.type(usernameInput, data.username);
    await userEvent.type(emailInput, data.email);
    await userEvent.type(passwordInput, data.password);
    await userEvent.type(confirmPasswordInput, data.confirmPassword);
    
    return { usernameInput, emailInput, passwordInput, confirmPasswordInput };
  };

  // Test 1: Rendering - FIXED
  test('renders register page with all elements', () => {
    renderRegisterPage();

    // Header
    expect(screen.getByRole('link', { name: /snipzo/i })).toBeInTheDocument();
    
    // Sign in links - there are two
    const signInLinks = screen.getAllByRole('link', { name: /sign in/i });
    expect(signInLinks).toHaveLength(2);
    expect(signInLinks[0]).toHaveAttribute('href', '/login');
    expect(signInLinks[1]).toHaveAttribute('href', '/login');
    
    // Main heading
    expect(screen.getByRole('heading', { name: /create your snipzo account/i })).toBeInTheDocument();
    
    // Form elements
    expect(screen.getByLabelText(/username/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^password$/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/confirm password/i)).toBeInTheDocument();
    expect(screen.getByRole('checkbox', { name: /i agree to the/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /create account/i })).toBeInTheDocument();
    
    // Links - multiple instances
    const termsLinks = screen.getAllByRole('link', { name: /terms of service/i });
    expect(termsLinks.length).toBeGreaterThan(0);
    expect(termsLinks[0]).toHaveAttribute('href', '/terms');
    
    const privacyLinks = screen.getAllByRole('link', { name: /privacy policy/i });
    expect(privacyLinks.length).toBeGreaterThan(0);
    expect(privacyLinks[0]).toHaveAttribute('href', '/privacy');
    
    // Benefits section
    expect(screen.getByText(/what you'll get:/i)).toBeInTheDocument();
    expect(screen.getByText(/1,000 free links per month/i)).toBeInTheDocument();
  });

  // Test 2: Input fields update
  test('updates form data when user types', async () => {
    renderRegisterPage();
    
    const usernameInput = screen.getByLabelText(/username/i);
    const emailInput = screen.getByLabelText(/email address/i);
    const passwordInput = screen.getByLabelText(/^password$/i);
    const confirmPasswordInput = screen.getByLabelText(/confirm password/i);
    
    await userEvent.type(usernameInput, 'john_doe');
    await userEvent.type(emailInput, 'john@example.com');
    await userEvent.type(passwordInput, 'password123');
    await userEvent.type(confirmPasswordInput, 'password123');
    
    expect(usernameInput).toHaveValue('john_doe');
    expect(emailInput).toHaveValue('john@example.com');
    expect(passwordInput).toHaveValue('password123');
    expect(confirmPasswordInput).toHaveValue('password123');
  });

  // Test 3: Empty fields validation
  test('shows error toast when fields are empty', async () => {
    renderRegisterPage();
    
    const form = document.querySelector('form');
    expect(form).toBeInTheDocument();
    
    form?.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    
    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith('Please fill in all fields');
    });
    
    expect(authAPI.register).not.toHaveBeenCalled();
  });

  // Test 4: Password mismatch validation
  test('shows error when passwords do not match', async () => {
    renderRegisterPage();
    
    await fillRegistrationForm({
      username: 'testuser',
      email: 'test@example.com',
      password: 'password123',
      confirmPassword: 'different123'
    });
    
    expect(screen.getByText(/passwords do not match/i)).toBeInTheDocument();
    
    const form = document.querySelector('form');
    form?.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    
    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith('Passwords do not match');
    });
    
    expect(authAPI.register).not.toHaveBeenCalled();
  });

  // Test 5: Password length validation
  test('shows error when password is too short', async () => {
    renderRegisterPage();
    
    await fillRegistrationForm({
      username: 'testuser',
      email: 'test@example.com',
      password: 'short',
      confirmPassword: 'short'
    });
    
    const form = document.querySelector('form');
    form?.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    
    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith('Password must be at least 6 characters long');
    });
  });

  // Test 6: Email format validation
  test('shows error for invalid email format', async () => {
    renderRegisterPage();
    
    await fillRegistrationForm({
      username: 'testuser',
      email: 'invalid-email',
      password: 'Test123!',
      confirmPassword: 'Test123!'
    });
    
    const form = document.querySelector('form');
    form?.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    
    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith('Please enter a valid email address');
    });
  });

  // Test 7: Username format validation
  test('shows error for invalid username format', async () => {
    renderRegisterPage();
    
    await fillRegistrationForm({
      username: 'us',
      email: 'test@example.com',
      password: 'Test123!',
      confirmPassword: 'Test123!'
    });
    
    const form = document.querySelector('form');
    form?.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    
    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith(
        'Username must be 3-20 characters (letters, numbers, dashes, underscores)'
      );
    });
  });

  // Test 8: Successful registration (verified user)
  test('handles successful registration for auto-verified user', async () => {
    const mockResponse = {
      success: true,
      data: {
        token: 'mock-token',
        user: {
          username: 'testuser',
          email: 'test@example.com',
          isVerified: true
        }
      }
    };
    
    (authAPI.register as jest.Mock).mockResolvedValueOnce(mockResponse);
    
    renderRegisterPage();
    
    const termsCheckbox = screen.getByRole('checkbox', { name: /i agree to the/i });
    await userEvent.click(termsCheckbox);
    
    await fillRegistrationForm();
    
    const submitButton = screen.getByRole('button', { name: /create account/i });
    await userEvent.click(submitButton);
    
    await waitFor(() => {
      expect(authAPI.register).toHaveBeenCalledWith({
        username: 'testuser',
        email: 'test@example.com',
        password: 'Test123!'
      });
      expect(setAuthData).toHaveBeenCalledWith('mock-token', mockResponse.data.user);
      expect(toast.success).toHaveBeenCalledWith('Account created successfully! Welcome to Snipzo!');
      expect(mockNavigate).toHaveBeenCalledWith('/dashboard');
    });
  });

  // Test 9: Successful registration (requires verification)
  test('handles successful registration when verification required', async () => {
    const mockResponse = {
      success: true,
      requiresVerification: true,
      data: {
        token: 'mock-token',
        user: {
          username: 'testuser',
          email: 'test@example.com',
          isVerified: false
        }
      }
    };
    
    (authAPI.register as jest.Mock).mockResolvedValueOnce(mockResponse);
    
    renderRegisterPage();
    
    const termsCheckbox = screen.getByRole('checkbox', { name: /i agree to the/i });
    await userEvent.click(termsCheckbox);
    
    await fillRegistrationForm();
    
    const submitButton = screen.getByRole('button', { name: /create account/i });
    await userEvent.click(submitButton);
    
    await waitFor(() => {
      expect(toast.success).toHaveBeenCalledWith(
        'Account Created!',
        expect.objectContaining({
          description: 'Please check your email to verify your account.',
          action: expect.any(Object)
        })
      );
      expect(mockNavigate).toHaveBeenCalledWith('/dashboard');
    });
  });

  // Test 10: Password strength indicator
  test('shows password strength indicator', async () => {
    renderRegisterPage();
    
    const passwordInput = screen.getByLabelText(/^password$/i);
    
    await userEvent.type(passwordInput, 'weak');
    
    await waitFor(() => {
      expect(screen.getByText(/very weak/i)).toBeInTheDocument();
    });
    
    await userEvent.clear(passwordInput);
    await userEvent.type(passwordInput, 'StrongP@ss1');
    
    await waitFor(() => {
      expect(screen.getByText(/strong/i)).toBeInTheDocument();
    }, { timeout: 3000 });
  });

  // Test 11: Password requirements list
  test('shows password requirements with checkmarks', async () => {
    renderRegisterPage();
    
    const passwordInput = screen.getByLabelText(/^password$/i);
    
    await userEvent.type(passwordInput, 'S');
    
    await waitFor(() => {
      expect(screen.getByText(/at least 6 characters/i)).toBeInTheDocument();
    });
    
    await userEvent.clear(passwordInput);
    await userEvent.type(passwordInput, 'StrongP@ss1');
    
    await waitFor(() => {
      const requirement = screen.getByText(/at least 6 characters/i);
      expect(requirement).toBeInTheDocument();
      
      const greenText = document.querySelector('.text-green-600');
      expect(greenText).toBeInTheDocument();
    });
  });

  // Test 12: Password visibility toggle
  test('toggles password visibility when eye icon is clicked', async () => {
    renderRegisterPage();
    
    const passwordInput = screen.getByLabelText(/^password$/i);
    const passwordContainer = passwordInput.closest('.relative');
    const toggleButton = passwordContainer?.querySelector('button');
    
    expect(toggleButton).toBeDefined();
    if (!toggleButton) return;
    
    expect(passwordInput).toHaveAttribute('type', 'password');
    
    await userEvent.click(toggleButton);
    expect(passwordInput).toHaveAttribute('type', 'text');
    
    await userEvent.click(toggleButton);
    expect(passwordInput).toHaveAttribute('type', 'password');
  });

  // Test 13: Registration API error
  test('handles registration API error', async () => {
    const errorMessage = 'Email already exists';
    (authAPI.register as jest.Mock).mockRejectedValueOnce(new Error(errorMessage));
    
    renderRegisterPage();
    
    const termsCheckbox = screen.getByRole('checkbox', { name: /i agree to the/i });
    await userEvent.click(termsCheckbox);
    
    await fillRegistrationForm();
    
    const submitButton = screen.getByRole('button', { name: /create account/i });
    await userEvent.click(submitButton);
    
    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith(errorMessage);
    });
  });

  // Test 14: Resend verification email
  test('handles resend verification action', async () => {
    const mockResponse = {
      success: true,
      requiresVerification: true,
      data: {
        token: 'mock-token',
        user: {
          username: 'testuser',
          email: 'test@example.com',
          isVerified: false
        }
      }
    };
    
    (authAPI.register as jest.Mock).mockResolvedValueOnce(mockResponse);
    (authAPI.sendVerification as jest.Mock).mockResolvedValueOnce({ success: true });
    
    renderRegisterPage();
    
    const termsCheckbox = screen.getByRole('checkbox', { name: /i agree to the/i });
    await userEvent.click(termsCheckbox);
    
    await fillRegistrationForm();
    
    const submitButton = screen.getByRole('button', { name: /create account/i });
    await userEvent.click(submitButton);
    
    await waitFor(() => {
      expect(toast.success).toHaveBeenCalledWith(
        'Account Created!',
        expect.objectContaining({
          action: expect.any(Object)
        })
      );
    });
    
    const successCall = (toast.success as jest.Mock).mock.calls.find(
      (call: any[]) => call[0] === 'Account Created!'
    );
    const action = successCall?.[1]?.action;
    
    if (action && action.onClick) {
      await action.onClick();
    }
    
    await waitFor(() => {
      expect(authAPI.sendVerification).toHaveBeenCalledWith('test@example.com');
      expect(toast.success).toHaveBeenCalledWith(
        'Verification email sent!',
        expect.any(Object)
      );
    });
  });

  // Test 15: Terms checkbox validation
  test('requires terms checkbox to be checked', async () => {
    renderRegisterPage();
    
    await fillRegistrationForm();
    
    const submitButton = screen.getByRole('button', { name: /create account/i });
    await userEvent.click(submitButton);
    
    const form = document.querySelector('form');
    expect(form?.checkValidity()).toBe(false);
    expect(authAPI.register).not.toHaveBeenCalled();
  });

  // Test 16: Navigation to login
  test('navigates to login page when clicking sign in link', () => {
    renderRegisterPage();
    
    const signInLinks = screen.getAllByRole('link', { name: /sign in instead/i });
    expect(signInLinks[0]).toHaveAttribute('href', '/login');
  });

  // Test 17: Header navigation
  test('header sign in link works', () => {
    renderRegisterPage();
    
    const signInLinks = screen.getAllByRole('link', { name: /sign in/i });
    
    const headerSignIn = signInLinks.find(link => 
      link.closest('header') !== null
    );
    
    expect(headerSignIn).toBeDefined();
    expect(headerSignIn).toHaveAttribute('href', '/login');
  });

  // Test 18: Loading state during submission
  test('shows loading state during form submission', async () => {
    let resolvePromise: (value: any) => void;
    const promise = new Promise(resolve => {
      resolvePromise = resolve;
    });
    
    (authAPI.register as jest.Mock).mockImplementationOnce(() => promise);
    
    renderRegisterPage();
    
    const termsCheckbox = screen.getByRole('checkbox', { name: /i agree to the/i });
    await userEvent.click(termsCheckbox);
    
    await fillRegistrationForm();
    
    const submitButton = screen.getByRole('button', { name: /create account/i });
    await userEvent.click(submitButton);
    
    expect(screen.getByText(/creating account/i)).toBeInTheDocument();
    expect(submitButton).toBeDisabled();
    
    resolvePromise!({
      success: true,
      data: {
        token: 'mock-token',
        user: { username: 'testuser', email: 'test@example.com', isVerified: true }
      }
    });
    
    await waitFor(() => {
      expect(screen.queryByText(/creating account/i)).not.toBeInTheDocument();
    });
  });
});