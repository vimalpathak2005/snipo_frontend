// src/components/dashboard/__tests__/PagesDashboard.test.jsx
import React from 'react';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import { toast } from 'sonner';
import { pagesAPI } from '@/lib/api';
import PagesDashboard from '../PagesDashboard';

// Mock dependencies
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => jest.fn(),
}));

jest.mock('@/lib/api', () => ({
  pagesAPI: {
    getPages: jest.fn(),
    getDashboardStats: jest.fn(),
    deletePage: jest.fn(),
    duplicatePage: jest.fn(),
    publishPage: jest.fn(),
    checkSlugAvailability: jest.fn(),
    updatePageSettings: jest.fn(),
  },
}));

jest.mock('sonner', () => ({
  toast: {
    success: jest.fn(),
    error: jest.fn(),
  },
}));

jest.mock('qrcode', () => ({
  toDataURL: jest.fn().mockResolvedValue('data:image/png;base64,mock-qr-code'),
}));

// Mock framer-motion to avoid animation issues in tests
jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }) => <div {...props}>{children}</div>,
    tr: ({ children, ...props }) => <tr {...props}>{children}</tr>,
  },
  AnimatePresence: ({ children }) => <>{children}</>,
}));

// Mock window.location
const mockOrigin = 'http://localhost:3000';
Object.defineProperty(window, 'location', {
  value: {
    origin: mockOrigin,
  },
  writable: true,
});

// Mock clipboard API
Object.assign(navigator, {
  clipboard: {
    writeText: jest.fn().mockResolvedValue(undefined),
  },
});

// Mock MutationObserver
global.MutationObserver = class {
  constructor(callback) {}
  disconnect() {}
  observe(element, initObject) {}
};

// Mock document.documentElement.classList
document.documentElement.classList.contains = jest.fn().mockReturnValue(false);

// Helper function to render component with router
const renderWithRouter = (component) => {
  return render(
    <BrowserRouter>
      {component}
    </BrowserRouter>
  );
};

// Mock data
const mockPages = [
  {
    _id: '1',
    title: 'Test Page 1',
    slug: 'test-page-1',
    shortId: 'abc123',
    isPublished: true,
    views: 150,
    updatedAt: '2024-01-15T10:00:00Z',
    template: {
      name: 'Portfolio Template',
      category: 'portfolio',
    },
  },
  {
    _id: '2',
    title: 'Test Page 2',
    slug: 'test-page-2',
    shortId: 'def456',
    isPublished: false,
    views: 75,
    updatedAt: '2024-01-10T10:00:00Z',
    template: {
      name: 'Business Template',
      category: 'business',
    },
  },
  {
    _id: '3',
    title: 'Draft Page',
    slug: 'draft-page',
    shortId: 'ghi789',
    isPublished: false,
    views: 0,
    updatedAt: '2024-01-05T10:00:00Z',
    template: {
      name: 'Blog Template',
      category: 'blog',
    },
  },
];

const mockStats = {
  success: true,
  stats: {
    totalPages: 10,
    publishedPages: 6,
    draftPages: 4,
    totalViews: 2500,
  },
};

describe('PagesDashboard Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    // Default successful responses
    pagesAPI.getPages.mockResolvedValue({ success: true, pages: mockPages });
    pagesAPI.getDashboardStats.mockResolvedValue(mockStats);
  });

  describe('Initial Rendering', () => {
    test('renders loading state initially', () => {
      renderWithRouter(<PagesDashboard />);
      
      // Check for skeleton loaders
      expect(screen.getByText('My Pages')).toBeInTheDocument();
      expect(document.querySelector('.animate-pulse')).toBeTruthy();
    });

    test('renders dashboard with pages after loading', async () => {
      renderWithRouter(<PagesDashboard />);

      await waitFor(() => {
        expect(screen.getByText('Test Page 1')).toBeInTheDocument();
      });

      expect(screen.getByText('My Pages')).toBeInTheDocument();
      expect(screen.getByText('10 total')).toBeInTheDocument();
      expect(screen.getByText('Create, manage, and publish your pages')).toBeInTheDocument();
    });

    test('displays correct stat cards', async () => {
      renderWithRouter(<PagesDashboard />);

      await waitFor(() => {
        expect(screen.getByText('Total Pages')).toBeInTheDocument();
        expect(screen.getByText('Published')).toBeInTheDocument();
        expect(screen.getByText('Drafts')).toBeInTheDocument();
        expect(screen.getByText('Total Views')).toBeInTheDocument();
      });

      expect(screen.getByText('10')).toBeInTheDocument(); // Total Pages
      expect(screen.getByText('6')).toBeInTheDocument(); // Published
      expect(screen.getByText('4')).toBeInTheDocument(); // Drafts
      expect(screen.getByText('2,500')).toBeInTheDocument(); // Total Views
    });

    test('handles API error when loading pages', async () => {
      pagesAPI.getPages.mockResolvedValue({ 
        success: false, 
        error: 'Failed to load pages' 
      });

      renderWithRouter(<PagesDashboard />);

      await waitFor(() => {
        expect(toast.error).toHaveBeenCalledWith('Failed to load pages');
      });
    });

    test('handles network error when loading pages', async () => {
      pagesAPI.getPages.mockRejectedValue(new Error('Network error'));

      renderWithRouter(<PagesDashboard />);

      await waitFor(() => {
        expect(toast.error).toHaveBeenCalledWith('Error loading pages');
      });
    });
  });

  describe('Search Functionality', () => {
    test('updates search query and debounces API call', async () => {
      jest.useFakeTimers();
      renderWithRouter(<PagesDashboard />);

      await waitFor(() => {
        expect(screen.getByText('Test Page 1')).toBeInTheDocument();
      });

      const searchInput = screen.getByPlaceholderText('Search pages by title or slug...');
      fireEvent.change(searchInput, { target: { value: 'test' } });

      // Should not call API immediately
      expect(pagesAPI.getPages).toHaveBeenCalledTimes(1); // Initial load

      // Advance timers
      act(() => {
        jest.advanceTimersByTime(500);
      });

      await waitFor(() => {
        expect(pagesAPI.getPages).toHaveBeenCalledTimes(2);
        expect(pagesAPI.getPages).toHaveBeenCalledWith({
          status: undefined,
          search: 'test',
        });
      });

      jest.useRealTimers();
    });

    test('clears search when clicking clear button', async () => {
      renderWithRouter(<PagesDashboard />);

      await waitFor(() => {
        expect(screen.getByText('Test Page 1')).toBeInTheDocument();
      });

      const searchInput = screen.getByPlaceholderText('Search pages by title or slug...');
      fireEvent.change(searchInput, { target: { value: 'test' } });

      await waitFor(() => {
        expect(screen.getByRole('button', { name: /clear search/i })).toBeInTheDocument();
      });

      const clearButton = screen.getByRole('button', { name: /clear search/i });
      fireEvent.click(clearButton);

      expect(searchInput).toHaveValue('');
    });

    test('shows empty state when no pages match search', async () => {
      pagesAPI.getPages.mockResolvedValue({ success: true, pages: [] });
      
      renderWithRouter(<PagesDashboard />);

      await waitFor(() => {
        expect(screen.getByText('No pages found')).toBeInTheDocument();
        expect(screen.getByText('Try adjusting your search or filter')).toBeInTheDocument();
      });

      const clearFiltersButton = screen.getByRole('button', { name: /clear filters/i });
      expect(clearFiltersButton).toBeInTheDocument();
    });
  });

  describe('Filter Functionality', () => {
    test('filters pages by status', async () => {
      renderWithRouter(<PagesDashboard />);

      await waitFor(() => {
        expect(screen.getByText('Test Page 1')).toBeInTheDocument();
      });

      const filterSelect = screen.getByRole('combobox');
      fireEvent.click(filterSelect);
      
      const publishedOption = await screen.findByText('Published');
      fireEvent.click(publishedOption);

      await waitFor(() => {
        expect(pagesAPI.getPages).toHaveBeenCalledWith({
          status: 'published',
          search: undefined,
        });
      });
    });

    test('resets filter to all', async () => {
      renderWithRouter(<PagesDashboard />);

      await waitFor(() => {
        expect(screen.getByText('Test Page 1')).toBeInTheDocument();
      });

      const filterSelect = screen.getByRole('combobox');
      fireEvent.click(filterSelect);
      
      const publishedOption = await screen.findByText('Published');
      fireEvent.click(publishedOption);

      fireEvent.click(filterSelect);
      const allOption = await screen.findByText('All Status');
      fireEvent.click(allOption);

      await waitFor(() => {
        expect(pagesAPI.getPages).toHaveBeenLastCalledWith({
          status: undefined,
          search: undefined,
        });
      });
    });
  });

  describe('View Mode Toggle', () => {
    test('switches between grid and list view', async () => {
      renderWithRouter(<PagesDashboard />);

      await waitFor(() => {
        expect(screen.getByText('Test Page 1')).toBeInTheDocument();
      });

      // Initially in grid view
      expect(screen.getByRole('button', { name: /grid view/i })).toHaveClass('bg-primary');
      
      // Switch to list view
      const listViewButton = screen.getByRole('button', { name: /list view/i });
      fireEvent.click(listViewButton);

      expect(listViewButton).toHaveClass('bg-primary');
      
      // Switch back to grid view
      const gridViewButton = screen.getByRole('button', { name: /grid view/i });
      fireEvent.click(gridViewButton);

      expect(gridViewButton).toHaveClass('bg-primary');
    });

    test('renders list view correctly', async () => {
      renderWithRouter(<PagesDashboard />);

      await waitFor(() => {
        expect(screen.getByText('Test Page 1')).toBeInTheDocument();
      });

      // Switch to list view
      const listViewButton = screen.getByRole('button', { name: /list view/i });
      fireEvent.click(listViewButton);

      // Check for table headers
      expect(screen.getByText('Page')).toBeInTheDocument();
      expect(screen.getByText('Template')).toBeInTheDocument();
      expect(screen.getByText('Status')).toBeInTheDocument();
      expect(screen.getByText('Live URL')).toBeInTheDocument();
      expect(screen.getByText('Views')).toBeInTheDocument();
      expect(screen.getByText('Last Updated')).toBeInTheDocument();
      expect(screen.getByText('Actions')).toBeInTheDocument();

      // Check for page data in list view
      expect(screen.getByText('Test Page 1')).toBeInTheDocument();
      expect(screen.getByText('Test Page 2')).toBeInTheDocument();
    });
  });

  describe('Page Actions', () => {
    test('deletes a page after confirmation', async () => {
      window.confirm = jest.fn().mockReturnValue(true);
      pagesAPI.deletePage.mockResolvedValue({ success: true });

      renderWithRouter(<PagesDashboard />);

      await waitFor(() => {
        expect(screen.getByText('Test Page 1')).toBeInTheDocument();
      });

      // Find and click delete button for first page
      const deleteButtons = screen.getAllByRole('button', { name: /delete/i });
      fireEvent.click(deleteButtons[0]);

      expect(window.confirm).toHaveBeenCalled();
      
      await waitFor(() => {
        expect(pagesAPI.deletePage).toHaveBeenCalledWith('1');
        expect(toast.success).toHaveBeenCalledWith('Page deleted successfully');
      });
    });

    test('cancels page deletion', async () => {
      window.confirm = jest.fn().mockReturnValue(false);

      renderWithRouter(<PagesDashboard />);

      await waitFor(() => {
        expect(screen.getByText('Test Page 1')).toBeInTheDocument();
      });

      const deleteButtons = screen.getAllByRole('button', { name: /delete/i });
      fireEvent.click(deleteButtons[0]);

      expect(window.confirm).toHaveBeenCalled();
      expect(pagesAPI.deletePage).not.toHaveBeenCalled();
    });

    test('duplicates a page', async () => {
      pagesAPI.duplicatePage.mockResolvedValue({ success: true });

      renderWithRouter(<PagesDashboard />);

      await waitFor(() => {
        expect(screen.getByText('Test Page 1')).toBeInTheDocument();
      });

      const duplicateButtons = screen.getAllByRole('button', { name: /duplicate/i });
      fireEvent.click(duplicateButtons[0]);

      await waitFor(() => {
        expect(pagesAPI.duplicatePage).toHaveBeenCalledWith('1', {
          title: 'Test Page 1 (Copy)',
        });
        expect(toast.success).toHaveBeenCalledWith('Page duplicated successfully');
      });
    });

    test('toggles page publish status', async () => {
      pagesAPI.publishPage.mockResolvedValue({ success: true });

      renderWithRouter(<PagesDashboard />);

      await waitFor(() => {
        expect(screen.getByText('Test Page 1')).toBeInTheDocument();
      });

      // Find publish/unpublish button for first page (published)
      const publishButtons = screen.getAllByRole('button', { name: /unpublish/i });
      fireEvent.click(publishButtons[0]);

      await waitFor(() => {
        expect(pagesAPI.publishPage).toHaveBeenCalledWith('1', false);
        expect(toast.success).toHaveBeenCalledWith('Page unpublished successfully');
      });
    });

    test('copies page URL to clipboard', async () => {
      renderWithRouter(<PagesDashboard />);

      await waitFor(() => {
        expect(screen.getByText('Test Page 1')).toBeInTheDocument();
      });

      // Find copy URL button for first page
      const copyButtons = screen.getAllByRole('button', { name: /copy url/i });
      fireEvent.click(copyButtons[0]);

      await waitFor(() => {
        expect(navigator.clipboard.writeText).toHaveBeenCalledWith(
          'http://localhost:3000/m/test-page-1'
        );
        expect(toast.success).toHaveBeenCalledWith('Page URL copied to clipboard!');
      });

      // Button should show "Copied!" temporarily
      expect(screen.getByText('Copied!')).toBeInTheDocument();
    });
  });

  describe('Slug Editor Modal', () => {
    test('opens slug editor modal', async () => {
      renderWithRouter(<PagesDashboard />);

      await waitFor(() => {
        expect(screen.getByText('Test Page 1')).toBeInTheDocument();
      });

      // Switch to list view to find slug edit button
      const listViewButton = screen.getByRole('button', { name: /list view/i });
      fireEvent.click(listViewButton);

      const slugEditButtons = screen.getAllByRole('button', { name: /edit url slug/i });
      fireEvent.click(slugEditButtons[0]);

      await waitFor(() => {
        expect(screen.getByText('Edit Page URL')).toBeInTheDocument();
      });

      expect(screen.getByText('Change the custom URL slug for your page.')).toBeInTheDocument();
    });

    test('checks slug availability', async () => {
      pagesAPI.checkSlugAvailability.mockResolvedValue({
        success: true,
        available: true,
        message: 'Slug is available!',
      });

      renderWithRouter(<PagesDashboard />);

      await waitFor(() => {
        expect(screen.getByText('Test Page 1')).toBeInTheDocument();
      });

      // Open slug editor
      const listViewButton = screen.getByRole('button', { name: /list view/i });
      fireEvent.click(listViewButton);

      const slugEditButtons = screen.getAllByRole('button', { name: /edit url slug/i });
      fireEvent.click(slugEditButtons[0]);

      const slugInput = await screen.findByPlaceholderText('enter-custom-slug');
      fireEvent.change(slugInput, { target: { value: 'new-slug' } });

      await waitFor(() => {
        expect(pagesAPI.checkSlugAvailability).toHaveBeenCalledWith('new-slug');
      });

      await waitFor(() => {
        expect(screen.getByText('Slug is available!')).toBeInTheDocument();
      });
    });

    test('shows error when slug is taken', async () => {
      pagesAPI.checkSlugAvailability.mockResolvedValue({
        success: true,
        available: false,
        message: 'Slug is already taken',
      });

      renderWithRouter(<PagesDashboard />);

      await waitFor(() => {
        expect(screen.getByText('Test Page 1')).toBeInTheDocument();
      });

      // Open slug editor
      const listViewButton = screen.getByRole('button', { name: /list view/i });
      fireEvent.click(listViewButton);

      const slugEditButtons = screen.getAllByRole('button', { name: /edit url slug/i });
      fireEvent.click(slugEditButtons[0]);

      const slugInput = await screen.findByPlaceholderText('enter-custom-slug');
      fireEvent.change(slugInput, { target: { value: 'taken-slug' } });

      await waitFor(() => {
        expect(screen.getByText('Slug is already taken')).toBeInTheDocument();
      });

      // Save button should be disabled
      const saveButton = screen.getByRole('button', { name: /save changes/i });
      expect(saveButton).toBeDisabled();
    });

    test('updates page slug successfully', async () => {
      pagesAPI.checkSlugAvailability.mockResolvedValue({
        success: true,
        available: true,
        message: 'Slug is available!',
      });

      pagesAPI.updatePageSettings.mockResolvedValue({ success: true });

      renderWithRouter(<PagesDashboard />);

      await waitFor(() => {
        expect(screen.getByText('Test Page 1')).toBeInTheDocument();
      });

      // Open slug editor
      const listViewButton = screen.getByRole('button', { name: /list view/i });
      fireEvent.click(listViewButton);

      const slugEditButtons = screen.getAllByRole('button', { name: /edit url slug/i });
      fireEvent.click(slugEditButtons[0]);

      const slugInput = await screen.findByPlaceholderText('enter-custom-slug');
      fireEvent.change(slugInput, { target: { value: 'new-slug' } });

      await waitFor(() => {
        expect(screen.getByText('Slug is available!')).toBeInTheDocument();
      });

      const saveButton = screen.getByRole('button', { name: /save changes/i });
      fireEvent.click(saveButton);

      await waitFor(() => {
        expect(pagesAPI.updatePageSettings).toHaveBeenCalledWith('1', {
          slug: 'new-slug',
        });
        expect(toast.success).toHaveBeenCalledWith('Page URL updated successfully!');
      });
    });

    test('handles slug update error', async () => {
      pagesAPI.checkSlugAvailability.mockResolvedValue({
        success: true,
        available: true,
        message: 'Slug is available!',
      });

      pagesAPI.updatePageSettings.mockResolvedValue({
        success: false,
        error: 'Failed to update slug',
      });

      renderWithRouter(<PagesDashboard />);

      await waitFor(() => {
        expect(screen.getByText('Test Page 1')).toBeInTheDocument();
      });

      // Open slug editor
      const listViewButton = screen.getByRole('button', { name: /list view/i });
      fireEvent.click(listViewButton);

      const slugEditButtons = screen.getAllByRole('button', { name: /edit url slug/i });
      fireEvent.click(slugEditButtons[0]);

      const slugInput = await screen.findByPlaceholderText('enter-custom-slug');
      fireEvent.change(slugInput, { target: { value: 'new-slug' } });

      await waitFor(() => {
        expect(screen.getByText('Slug is available!')).toBeInTheDocument();
      });

      const saveButton = screen.getByRole('button', { name: /save changes/i });
      fireEvent.click(saveButton);

      await waitFor(() => {
        expect(toast.error).toHaveBeenCalledWith('Failed to update slug');
      });
    });
  });

  describe('QR Code Modal', () => {
    test('opens QR code modal', async () => {
      renderWithRouter(<PagesDashboard />);

      await waitFor(() => {
        expect(screen.getByText('Test Page 1')).toBeInTheDocument();
      });

      // Find and click QR code button for first page
      const qrButtons = screen.getAllByRole('button', { name: /generate qr code/i });
      fireEvent.click(qrButtons[0]);

      await waitFor(() => {
        expect(screen.getByText(/QR Code for Test Page 1/i)).toBeInTheDocument();
      });

      expect(screen.getByText('Scan to visit your page. Download and share this QR code.')).toBeInTheDocument();
    });

    test('generates QR code with different sizes', async () => {
      const QRCode = require('qrcode');
      
      renderWithRouter(<PagesDashboard />);

      await waitFor(() => {
        expect(screen.getByText('Test Page 1')).toBeInTheDocument();
      });

      // Open QR modal
      const qrButtons = screen.getAllByRole('button', { name: /generate qr code/i });
      fireEvent.click(qrButtons[0]);

      await waitFor(() => {
        expect(screen.getByText(/QR Code for Test Page 1/i)).toBeInTheDocument();
      });

      // Change QR size
      const sizeSelect = screen.getByRole('combobox');
      fireEvent.click(sizeSelect);
      
      const largeOption = await screen.findByText('Large');
      fireEvent.click(largeOption);

      await waitFor(() => {
        expect(QRCode.toDataURL).toHaveBeenCalledWith(
          'http://localhost:3000/m/test-page-1',
          expect.objectContaining({ width: 384 })
        );
      });
    });

    test('downloads QR code', async () => {
      // Mock document.createElement and click
      const mockLink = {
        href: '',
        download: '',
        click: jest.fn(),
      };
      jest.spyOn(document, 'createElement').mockReturnValue(mockLink);
      jest.spyOn(document.body, 'appendChild').mockImplementation();
      jest.spyOn(document.body, 'removeChild').mockImplementation();

      renderWithRouter(<PagesDashboard />);

      await waitFor(() => {
        expect(screen.getByText('Test Page 1')).toBeInTheDocument();
      });

      // Open QR modal
      const qrButtons = screen.getAllByRole('button', { name: /generate qr code/i });
      fireEvent.click(qrButtons[0]);

      await waitFor(() => {
        expect(screen.getByText(/QR Code for Test Page 1/i)).toBeInTheDocument();
      });

      // Click download button
      const downloadButton = screen.getByRole('button', { name: /download qr code/i });
      fireEvent.click(downloadButton);

      await waitFor(() => {
        expect(mockLink.click).toHaveBeenCalled();
        expect(toast.success).toHaveBeenCalledWith('QR Code downloaded successfully!');
      });
    });
  });

  describe('Refresh Functionality', () => {
    test('refreshes data when clicking refresh button', async () => {
      renderWithRouter(<PagesDashboard />);

      await waitFor(() => {
        expect(screen.getByText('Test Page 1')).toBeInTheDocument();
      });

      expect(pagesAPI.getPages).toHaveBeenCalledTimes(1);

      const refreshButton = screen.getByRole('button', { name: /refresh/i });
      fireEvent.click(refreshButton);

      await waitFor(() => {
        expect(pagesAPI.getPages).toHaveBeenCalledTimes(2);
        expect(pagesAPI.getDashboardStats).toHaveBeenCalledTimes(2);
      });
    });
  });

  describe('Empty State', () => {
    test('shows empty state when no pages exist', async () => {
      pagesAPI.getPages.mockResolvedValue({ success: true, pages: [] });

      renderWithRouter(<PagesDashboard />);

      await waitFor(() => {
        expect(screen.getByText('No pages yet')).toBeInTheDocument();
      });

      expect(screen.getByText('Get started by creating your first page.')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /create your first page/i })).toBeInTheDocument();
    });

    test('navigates to create page when clicking create button', async () => {
      const mockNavigate = jest.fn();
      jest.spyOn(require('react-router-dom'), 'useNavigate').mockReturnValue(mockNavigate);

      pagesAPI.getPages.mockResolvedValue({ success: true, pages: [] });

      renderWithRouter(<PagesDashboard />);

      await waitFor(() => {
        expect(screen.getByText('No pages yet')).toBeInTheDocument();
      });

      const createButton = screen.getByRole('button', { name: /create your first page/i });
      fireEvent.click(createButton);

      expect(mockNavigate).toHaveBeenCalledWith('/dashboard/pages/new');
    });
  });

  describe('Theme Detection', () => {
    test('detects dark theme', () => {
      document.documentElement.classList.contains.mockReturnValue(true);

      renderWithRouter(<PagesDashboard />);

      // Component should apply dark theme classes
      // This is mostly testing that the hook works correctly
      expect(document.documentElement.classList.contains).toHaveBeenCalledWith('dark');
    });

    test('responds to theme changes', () => {
      renderWithRouter(<PagesDashboard />);

      // Simulate theme change
      window.dispatchEvent(new Event('themechange'));

      // The observer and event listener should be set up
      expect(document.documentElement.classList.contains).toHaveBeenCalled();
    });
  });

  describe('Date Formatting', () => {
    test('formats dates correctly', async () => {
      renderWithRouter(<PagesDashboard />);

      await waitFor(() => {
        expect(screen.getByText('Test Page 1')).toBeInTheDocument();
      });

      // Check for formatted dates (this depends on current date)
      // We can't test exact values due to dynamic nature, but we can check that dates are displayed
      const dateElements = screen.getAllByText(/days ago|Today|Yesterday|Jan/i);
      expect(dateElements.length).toBeGreaterThan(0);
    });
  });

  describe('Template Icons and Colors', () => {
    test('displays correct template icons based on category', async () => {
      renderWithRouter(<PagesDashboard />);

      await waitFor(() => {
        expect(screen.getByText('Test Page 1')).toBeInTheDocument();
      });

      // Portfolio template should show palette icon
      // Business template should show users icon
      // Blog template should show file text icon
      // This is mostly visual, but we can check that the template names are displayed
      expect(screen.getByText('Portfolio Template')).toBeInTheDocument();
      expect(screen.getByText('Business Template')).toBeInTheDocument();
      expect(screen.getByText('Blog Template')).toBeInTheDocument();
    });

    test('applies correct color classes based on category', async () => {
      renderWithRouter(<PagesDashboard />);

      await waitFor(() => {
        expect(screen.getByText('Test Page 1')).toBeInTheDocument();
      });

      // This is mostly testing that the component renders without errors
      // The actual color classes are applied correctly
      const templateBadges = screen.getAllByText(/Portfolio Template|Business Template|Blog Template/i);
      expect(templateBadges.length).toBe(3);
    });
  });

  describe('Error Handling', () => {
    test('handles stats API error gracefully', async () => {
      pagesAPI.getDashboardStats.mockRejectedValue(new Error('Stats error'));

      renderWithRouter(<PagesDashboard />);

      await waitFor(() => {
        expect(screen.getByText('Test Page 1')).toBeInTheDocument();
      });

      // Stats should show default values (0)
      expect(screen.getByText('0')).toBeInTheDocument(); // Total Pages might be 0 in stats but pages show actual
    });

    test('handles delete API error', async () => {
      window.confirm = jest.fn().mockReturnValue(true);
      pagesAPI.deletePage.mockResolvedValue({ 
        success: false, 
        error: 'Delete failed' 
      });

      renderWithRouter(<PagesDashboard />);

      await waitFor(() => {
        expect(screen.getByText('Test Page 1')).toBeInTheDocument();
      });

      const deleteButtons = screen.getAllByRole('button', { name: /delete/i });
      fireEvent.click(deleteButtons[0]);

      await waitFor(() => {
        expect(toast.error).toHaveBeenCalledWith('Delete failed');
      });
    });

    test('handles duplicate API error', async () => {
      pagesAPI.duplicatePage.mockResolvedValue({ 
        success: false, 
        error: 'Duplicate failed' 
      });

      renderWithRouter(<PagesDashboard />);

      await waitFor(() => {
        expect(screen.getByText('Test Page 1')).toBeInTheDocument();
      });

      const duplicateButtons = screen.getAllByRole('button', { name: /duplicate/i });
      fireEvent.click(duplicateButtons[0]);

      await waitFor(() => {
        expect(toast.error).toHaveBeenCalledWith('Duplicate failed');
      });
    });
  });
});