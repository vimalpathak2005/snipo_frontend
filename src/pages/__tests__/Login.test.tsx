// src/pages/__tests__/Login.test.tsx
import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import LoginPage from '../Login';
import { authAPI, setAuthData } from '@/lib/api';

// Mock modules - ORDER MATTERS! All jest.mock calls are hoisted

// Mock react-router-dom
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate,
  Link: ({ children, to }: { children: React.ReactNode; to: string }) => (
    <a href={to}>{children}</a>
  ),
}));

// Mock framer-motion
jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
      <div {...props}>{children}</div>
    ),
  },
}));

// Mock API
jest.mock('@/lib/api', () => ({
  authAPI: {
    login: jest.fn(),
    sendVerification: jest.fn()
  },
  setAuthData: jest.fn()
}));

// Mock toast - define mocks inside the mock to avoid hoisting issues
jest.mock('sonner', () => ({
  toast: {
    error: jest.fn(),
    success: jest.fn(),
    warning: jest.fn()
  }
}));

// Mock navigate function
const mockNavigate = jest.fn();

// Mock sessionStorage
const mockSessionStorage = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn()
};
Object.defineProperty(window, 'sessionStorage', { value: mockSessionStorage });

// Mock environment
global.import = { meta: { env: { VITE_API_URL: 'http://localhost:5000' } } } as any;

// Import the mocked toast to use in assertions
import { toast } from 'sonner';

describe('LoginPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockSessionStorage.getItem.mockReset();
    mockSessionStorage.removeItem.mockReset();
    // Clear toast mocks
    (toast.error as jest.Mock).mockClear();
    (toast.success as jest.Mock).mockClear();
    (toast.warning as jest.Mock).mockClear();
  });

  const renderLoginPage = () => {
    return render(
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <LoginPage />
      </BrowserRouter>
    );
  };

  const fillLoginForm = async (email = 'test@example.com', password = 'password123') => {
    const emailInput = screen.getByLabelText(/email address/i);
    const passwordInput = screen.getByLabelText(/password/i);
    
    await userEvent.type(emailInput, email);
    await userEvent.type(passwordInput, password);
    
    return { emailInput, passwordInput };
  };

  test('renders login page with all elements', () => {
    renderLoginPage();

    expect(screen.getByRole('link', { name: /snipzo/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /create account/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /welcome back to/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /forgot password/i })).toBeInTheDocument();
  });

  test('updates form data when user types', async () => {
    renderLoginPage();
    
    const emailInput = screen.getByLabelText(/email address/i);
    const passwordInput = screen.getByLabelText(/password/i);
    
    await userEvent.type(emailInput, 'test@example.com');
    await userEvent.type(passwordInput, 'password123');
    
    expect(emailInput).toHaveValue('test@example.com');
    expect(passwordInput).toHaveValue('password123');
  });

  test('shows error toast when fields are empty', async () => {
    renderLoginPage();
    
    // Get the form directly and submit it
    const form = document.querySelector('form');
    expect(form).toBeInTheDocument();
    
    // Trigger form submit
    form?.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    
    // Wait for the toast to be called
    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith('Please fill in all fields');
    }, { timeout: 3000 });
    
    expect(authAPI.login).not.toHaveBeenCalled();
  });

  test('handles successful login for regular user', async () => {
    const mockResponse = {
      success: true,
      data: {
        token: 'mock-token',
        user: {
          email: 'test@example.com',
          role: 'user',
          isVerified: true
        }
      }
    };
    
    (authAPI.login as jest.Mock).mockResolvedValueOnce(mockResponse);
    
    renderLoginPage();
    await fillLoginForm();
    
    const submitButton = screen.getByRole('button', { name: /sign in/i });
    await userEvent.click(submitButton);
    
    await waitFor(() => {
      expect(authAPI.login).toHaveBeenCalledWith({
        email: 'test@example.com',
        password: 'password123'
      });
      expect(setAuthData).toHaveBeenCalledWith('mock-token', mockResponse.data.user);
      expect(toast.success).toHaveBeenCalledWith('Welcome back!');
      expect(mockNavigate).toHaveBeenCalledWith('/dashboard', { replace: true });
    });
  });

  test('toggles password visibility when eye icon is clicked', async () => {
    renderLoginPage();
    
    const passwordInput = screen.getByLabelText(/password/i);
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

  test('handles invalid credentials error', async () => {
    const mockErrorResponse = {
      success: false,
      code: 'INVALID_CREDENTIALS'
    };
    
    (authAPI.login as jest.Mock).mockResolvedValueOnce(mockErrorResponse);
    
    renderLoginPage();
    await fillLoginForm();
    
    const submitButton = screen.getByRole('button', { name: /sign in/i });
    await userEvent.click(submitButton);
    
    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith(
        'Invalid Credentials',
        expect.objectContaining({
          description: 'The email or password you entered is incorrect.',
          duration: 5000
        })
      );
    });
  });

  test('handles admin user login', async () => {
    const mockResponse = {
      success: true,
      data: {
        token: 'mock-token',
        user: {
          email: 'admin@example.com',
          role: 'admin',
          isVerified: true
        }
      }
    };
    
    (authAPI.login as jest.Mock).mockResolvedValueOnce(mockResponse);
    
    renderLoginPage();
    await fillLoginForm('admin@example.com', 'admin123');
    
    const submitButton = screen.getByRole('button', { name: /sign in/i });
    await userEvent.click(submitButton);
    
    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith('/admin', { replace: true });
    });
  });

  test('handles unverified user login', async () => {
    const mockResponse = {
      success: true,
      data: {
        token: 'mock-token',
        user: {
          email: 'unverified@example.com',
          role: 'user',
          isVerified: false
        }
      }
    };
    
    (authAPI.login as jest.Mock).mockResolvedValueOnce(mockResponse);
    
    renderLoginPage();
    await fillLoginForm('unverified@example.com', 'password123');
    
    const submitButton = screen.getByRole('button', { name: /sign in/i });
    await userEvent.click(submitButton);
    
    await waitFor(() => {
      expect(toast.warning).toHaveBeenCalledWith(
        'Email Verification Required',
        expect.objectContaining({
          description: 'Please verify your email to access all features.',
          action: expect.any(Object)
        })
      );
    });
  });

  test('handles API error when login fails', async () => {
    (authAPI.login as jest.Mock).mockResolvedValueOnce({});
    
    renderLoginPage();
    await fillLoginForm();
    
    const submitButton = screen.getByRole('button', { name: /sign in/i });
    await userEvent.click(submitButton);
    
    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith('Login failed. Unexpected response.');
    });
  });
});