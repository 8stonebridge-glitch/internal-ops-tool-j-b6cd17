import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { UserDashboard } from '../components/UserDashboard';
import { useUser } from '@clerk/nextjs';
import { useQuery } from 'convex/react';

// Mock Clerk's useUser hook
vi.mock('@clerk/nextjs', () => ({
  useUser: vi.fn(),
}));

// Mock Convex's useQuery hook
vi.mock('convex/react', () => ({
  useQuery: vi.fn(),
}));

describe('User dashboard — happy path', () => {
  it('should render user dashboard with user data and be accessible', async () => {
    // Mock user data
    const mockUser = {
      id: 'user_123',
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
    };

    // Mock Convex query result
    const mockDashboardData = {
      recentActivities: ['Logged in', 'Updated profile', 'Checked notifications'],
    };

    // Set up mocks
    (useUser as jest.Mock).mockReturnValue({ user: mockUser });
    (useQuery as jest.Mock).mockReturnValue(mockDashboardData);

    // Render the component
    render(<UserDashboard />);

    // Check if user information is displayed
    expect(screen.getByText(/John Doe/i)).toBeInTheDocument();
    expect(screen.getByText(/john.doe@example.com/i)).toBeInTheDocument();

    // Check if recent activities are displayed
    mockDashboardData.recentActivities.forEach(activity => {
      expect(screen.getByText(activity)).toBeInTheDocument();
    });

    // Check for accessibility features
    const dashboard = screen.getByRole('main');
    expect(dashboard).toHaveAttribute('aria-label', 'User Dashboard');
  });
});