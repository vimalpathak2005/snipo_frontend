// src/components/__tests__/DashboardLayout.final.test.tsx
import React from 'react';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

// Import the component
import { DashboardLayout } from '../DashboardLayout';

// Mock framer-motion with proper components
jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
    aside: ({ children, ...props }: any) => <aside {...props}>{children}</aside>,
  },
  AnimatePresence: ({ children }: any) => <>{children}</>
}));

// Mock UI components as proper components, not strings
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

// Mock icons as proper components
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

// Mock API
jest.mock('@/lib/api', () => ({
  authAPI: { logout: jest.fn() },
  urlAPI: { getUserUrls: jest.fn() },
  pagesAPI: { getPages: jest.fn() },
  userAPI: { getProfile: jest.fn() }
}));

// Mock localStorage
const mockLocalStorage = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn()
};
Object.defineProperty(window, 'localStorage', { value: mockLocalStorage });

mockLocalStorage.getItem.mockImplementation((key) => {
  if (key === 'token') return 'mock-token';
  if (key === 'user') return JSON.stringify({ 
    name: 'Test User',
    email: 'test@example.com',
    tier: 'Free' 
  });
  return null;
});

describe('DashboardLayout', () => {
  test('component exists', () => {
    expect(DashboardLayout).toBeDefined();
  });

  test('renders without crashing', () => {
    expect(() => {
      render(
        <MemoryRouter>
          <DashboardLayout />
        </MemoryRouter>
      );
    }).not.toThrow();
  });

  test('renders basic structure', () => {
    const { container } = render(
      <MemoryRouter>
        <DashboardLayout />
      </MemoryRouter>
    );
    
    // Check if the component rendered something
    expect(container.innerHTML).not.toBe('');
    expect(container.querySelector('aside')).toBeTruthy();
  });
});