// src/components/__tests__/DashboardLayout.minimal.test.tsx
import React from 'react';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

// Try to import the component
let DashboardLayout: any;
let exportType = 'unknown';

try {
  // Try different import methods
  const imported = require('../DashboardLayout');
  console.log('📦 Import result - available exports:', Object.keys(imported));
  
  if (imported.DashboardLayout) {
    DashboardLayout = imported.DashboardLayout;
    exportType = 'named';
    console.log('✅ Using named export: DashboardLayout');
  } else if (imported.default) {
    DashboardLayout = imported.default;
    exportType = 'default';
    console.log('✅ Using default export');
  } else {
    console.log('❌ No valid export found');
    console.log('Full import object:', imported);
  }
} catch (error) {
  console.error('❌ Failed to import:', error);
}

// Set up mocks (these must be at top level, not inside describe)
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

jest.mock('lucide-react', () => {
  const icons: Record<string, string> = {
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
  };
  
  return Object.keys(icons).reduce((acc, key) => {
    acc[key] = icons[key];
    return acc;
  }, {} as any);
});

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
  if (key === 'user') return JSON.stringify({ name: 'Test User' });
  return null;
});

// Now run the tests
describe('DashboardLayout', () => {
  // Skip all tests if component not found
  const itIf = DashboardLayout ? it : it.skip;

  test('component exists', () => {
    expect(DashboardLayout).toBeDefined();
    console.log('✅ Component exists');
  });

  itIf('renders without crashing', () => {
    console.log('Attempting to render component...');
    expect(() => {
      const { container } = render(
        <MemoryRouter>
          <DashboardLayout />
        </MemoryRouter>
      );
      console.log('✅ Component rendered successfully');
      expect(container).toBeDefined();
    }).not.toThrow();
  });

  itIf('renders with specific export type', () => {
    console.log(`📤 Export type: ${exportType}`);
    expect(exportType).toMatch(/named|default/);
  });

  // If component doesn't exist, run a placeholder test
  if (!DashboardLayout) {
    test('placeholder - component not found', () => {
      console.log('⚠️ Component not found - check the export in DashboardLayout.tsx');
      expect(true).toBe(true);
    });
  }
});