// src/components/__tests__/DashboardLayout.isolate.test.tsx
import React from 'react';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

// Import the component
import { DashboardLayout } from '../DashboardLayout';

// Mock everything minimally
jest.mock('framer-motion', () => ({
  motion: {
    div: 'div',
    aside: 'aside',
  },
  AnimatePresence: ({ children }: any) => <>{children}</>
}));

jest.mock('@/components/ui/button', () => ({
  Button: 'button'
}));

jest.mock('@/components/ui/avatar', () => ({
  Avatar: 'div',
  AvatarImage: 'img',
  AvatarFallback: 'span'
}));

jest.mock('@/components/ui/badge', () => ({
  Badge: 'span'
}));

jest.mock('@/components/ui/separator', () => ({
  Separator: 'hr'
}));

jest.mock('@/components/ui/tooltip', () => ({
  TooltipProvider: ({ children }: any) => <>{children}</>,
  Tooltip: ({ children }: any) => <>{children}</>,
  TooltipTrigger: ({ children }: any) => <>{children}</>,
  TooltipContent: ({ children }: any) => <>{children}</>
}));

jest.mock('lucide-react', () => ({
  Link2: 'span',
  BarChart3: 'span',
  Settings: 'span',
  LogOut: 'span',
  Menu: 'span',
  X: 'span',
  QrCode: 'span',
  Home: 'span',
  Zap: 'span',
  HelpCircle: 'span',
  FileText: 'span',
  Plus: 'span',
  ChevronLeft: 'span',
  ChevronRight: 'span',
  Layout: 'span'
}));

jest.mock('@/lib/api', () => ({
  authAPI: { logout: jest.fn() },
  urlAPI: { getUserUrls: jest.fn() },
  pagesAPI: { getPages: jest.fn() },
  userAPI: { getProfile: jest.fn() }
}));

const mockLocalStorage = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn()
};
Object.defineProperty(window, 'localStorage', { value: mockLocalStorage });

mockLocalStorage.getItem.mockImplementation((key) => {
  if (key === 'token') return 'mock-token';
  if (key === 'user') return JSON.stringify({ name: 'Test User' });
  return null;
});

describe('DashboardLayout Isolation', () => {
  test('component exists', () => {
    expect(DashboardLayout).toBeDefined();
  });

  test('renders with minimal mocks', () => {
    expect(() => {
      render(
        <MemoryRouter>
          <DashboardLayout />
        </MemoryRouter>
      );
    }).not.toThrow();
  });
});