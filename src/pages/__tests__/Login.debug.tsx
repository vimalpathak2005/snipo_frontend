// src/pages/__tests__/Login.debug.tsx
import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';

// Mock import.meta.env BEFORE importing the component
jest.mock('@/lib/api', () => ({
  authAPI: {
    login: jest.fn(),
    sendVerification: jest.fn()
  },
  setAuthData: jest.fn()
}));

// Mock environment variables
global.import = {
  meta: {
    env: {
      VITE_API_URL: 'http://localhost:5000'
    }
  }
} as any;

// Now import the component
import LoginPage from '../Login';

// Mock toast to track calls
jest.mock('sonner', () => ({
  toast: {
    error: (...args: any[]) => {
      console.log('🔴 toast.error called with:', JSON.stringify(args, null, 2));
      // Store the call for assertions
      (global as any).lastToastError = args;
    },
    success: (...args: any[]) => {
      console.log('✅ toast.success called with:', JSON.stringify(args, null, 2));
      (global as any).lastToastSuccess = args;
    },
    warning: (...args: any[]) => {
      console.log('⚠️ toast.warning called with:', JSON.stringify(args, null, 2));
      (global as any).lastToastWarning = args;
    }
  }
}));

describe('Debug Login Form', () => {
  beforeEach(() => {
    // Clear global toast storage
    (global as any).lastToastError = null;
    (global as any).lastToastSuccess = null;
    (global as any).lastToastWarning = null;
  });

  test('check form submission with empty fields', async () => {
    console.log('='.repeat(50));
    console.log('Starting test...');
    
    render(
      <BrowserRouter>
        <LoginPage />
      </BrowserRouter>
    );
    
    console.log('✓ Component rendered');
    
    const submitButton = screen.getByRole('button', { name: /sign in/i });
    console.log('✓ Submit button found');
    console.log('Button disabled:', submitButton.hasAttribute('disabled'));
    
    console.log('Clicking submit button...');
    await userEvent.click(submitButton);
    console.log('✓ Button clicked');
    
    // Wait for async operations
    console.log('Waiting for async operations...');
    await new Promise(resolve => setTimeout(resolve, 500));
    
    console.log('\n📋 Results:');
    console.log('Toast error was called:', !!(global as any).lastToastError);
    if ((global as any).lastToastError) {
      console.log('Toast error args:', (global as any).lastToastError);
    }
    console.log('Toast success was called:', !!(global as any).lastToastSuccess);
    console.log('Toast warning was called:', !!(global as any).lastToastWarning);
    
    console.log('='.repeat(50));
    
    expect(true).toBe(true);
  });

  test('check form submission with filled fields', async () => {
    console.log('='.repeat(50));
    console.log('Starting filled form test...');
    
    render(
      <BrowserRouter>
        <LoginPage />
      </BrowserRouter>
    );
    
    // Fill the form
    const emailInput = screen.getByLabelText(/email address/i);
    const passwordInput = screen.getByLabelText(/password/i);
    
    await userEvent.type(emailInput, 'test@example.com');
    await userEvent.type(passwordInput, 'password123');
    
    console.log('✓ Form filled with test data');
    
    const submitButton = screen.getByRole('button', { name: /sign in/i });
    console.log('Clicking submit button...');
    await userEvent.click(submitButton);
    console.log('✓ Button clicked');
    
    // Wait for async operations
    await new Promise(resolve => setTimeout(resolve, 500));
    
    console.log('\n📋 Results:');
    console.log('Toast error was called:', !!(global as any).lastToastError);
    if ((global as any).lastToastError) {
      console.log('Toast error args:', (global as any).lastToastError);
    }
    console.log('Toast success was called:', !!(global as any).lastToastSuccess);
    if ((global as any).lastToastSuccess) {
      console.log('Toast success args:', (global as any).lastToastSuccess);
    }
    console.log('Toast warning was called:', !!(global as any).lastToastWarning);
    
    console.log('='.repeat(50));
    
    expect(true).toBe(true);
  });
});