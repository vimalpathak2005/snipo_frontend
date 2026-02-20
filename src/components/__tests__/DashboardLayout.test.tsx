// src/components/__tests__/DashboardLayout.test.tsx
import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';

// First, verify the import works
import { DashboardLayout } from '../DashboardLayout';

// If the above line fails, the test won't even run
// So if you're getting to the test execution, the import is working

// Mock all dependencies
jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
    aside: ({ children, ...props }: any) => <aside {...props}>{children}</aside>,
  },
  AnimatePresence: ({ children }: any) => <>{children}</>
}));

jest.mock('@/components/ui/button', () => ({
  Button: ({ children, ...props }: any) => <button {...props}>{children}</button>
}));

jest.mock('@/components/ui/avatar', () => ({
  Avatar: ({ children }: any) => <div data-testid="avatar">{children}</div>,
  AvatarImage: (props: any) => <img {...props} />,
  AvatarFallback: ({ children }: any) => <span>{children}</span>
}));

jest.mock('@/components/ui/badge', () => ({
  Badge: ({ children }: any) => <span data-testid="badge">{children}</span>
}));

jest.mock('@/components/ui/separator', () => ({
  Separator: () => <hr data-testid="separator" />
}));

jest.mock('@/components/ui/tooltip', () => ({
  TooltipProvider: ({ children }: any) => <>{children}</>,
  Tooltip: ({ children }: any) => <>{children}</>,
  TooltipTrigger: ({ children }: any) => <>{children}</>,
  TooltipContent: ({ children }: any) => <>{children}</>
}));

jest.mock('lucide-react', () => {
  const createIconMock = (name: string) => {
    return () => <span data-testid={`icon-${name}`}>{name}</span>;
  };
  return {
    Link2: createIconMock('Link2'),
    BarChart3: createIconMock('BarChart3'),
    Settings: createIconMock('Settings'),
    LogOut: createIconMock('LogOut'),
    Menu: createIconMock('Menu'),
    X: createIconMock('X'),
    QrCode: createIconMock('QrCode'),
    Home: createIconMock('Home'),
    Zap: createIconMock('Zap'),
    HelpCircle: createIconMock('HelpCircle'),
    FileText: createIconMock('FileText'),
    Plus: createIconMock('Plus'),
    ChevronLeft: createIconMock('ChevronLeft'),
    ChevronRight: createIconMock('ChevronRight'),
    Layout: createIconMock('Layout')
  };
});

// Mock localStorage
const mockLocalStorage = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn()
};

Object.defineProperty(window, 'localStorage', { 
  value: mockLocalStorage,
  writable: true 
});

// Mock API with factory function
jest.mock('@/lib/api', () => {
  const mockGetProfile = jest.fn();
  const mockGetUserUrls = jest.fn();
  const mockGetPages = jest.fn();
  const mockLogout = jest.fn();
  
  return {
    authAPI: { logout: mockLogout },
    urlAPI: { getUserUrls: mockGetUserUrls },
    pagesAPI: { getPages: mockGetPages },
    userAPI: { getProfile: mockGetProfile },
    getAuthToken: () => 'mock-token',
    getUserData: () => ({ 
      name: 'Test User', 
      email: 'test@example.com',
      tier: 'Free'
    }),
    isAuthenticated: () => true,
    apiRequest: jest.fn(),
    default: {
      authAPI: { logout: mockLogout },
      urlAPI: { getUserUrls: mockGetUserUrls },
      pagesAPI: { getPages: mockGetPages },
      userAPI: { getProfile: mockGetProfile }
    }
  };
});

// Mock router hooks
const mockNavigate = jest.fn();
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate,
  useLocation: () => ({ pathname: '/dashboard' })
}));

// Mock toast
jest.mock('sonner', () => ({
  toast: {
    success: jest.fn(),
    error: jest.fn(),
    info: jest.fn()
  }
}));

// Get the mocked API
const api = require('@/lib/api');

describe('DashboardLayout', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    
    mockLocalStorage.getItem.mockImplementation((key) => {
      if (key === 'token') return 'mock-token';
      if (key === 'user') return JSON.stringify({ 
        name: 'Test User', 
        email: 'test@example.com',
        tier: 'Free'
      });
      return null;
    });
  });

  // Simple test to verify component renders
  test('component renders without crashing', () => {
    expect(() => {
      render(
        <MemoryRouter>
          <DashboardLayout />
        </MemoryRouter>
      );
    }).not.toThrow();
  });

  // Test with waitFor for async behavior
  test('renders user info', async () => {
    render(
      <MemoryRouter>
        <DashboardLayout />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText(/Test User/i)).toBeInTheDocument();
    });
  });
});