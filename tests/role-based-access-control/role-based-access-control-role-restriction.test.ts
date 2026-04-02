import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { useUser } from '@clerk/nextjs';
import { useQuery } from 'convex/react';
import RoleBasedComponent from '../components/RoleBasedComponent';

// Mock Clerk's useUser hook
vi.mock('@clerk/nextjs', () => ({
  useUser: vi.fn(),
}));

// Mock Convex's useQuery hook
vi.mock('convex/react', () => ({
  useQuery: vi.fn(),
}));

describe('Role-based access control — role restriction', () => {
  it('should show access denied for unauthorized users', () => {
    // Mock the user as unauthorized
    (useUser as jest.Mock).mockReturnValue({
      user: { id: 'user123', roles: ['guest'] },
    });

    // Mock the query to return some data
    (useQuery as jest.Mock).mockReturnValue({
      data: { featureEnabled: true },
    });

    render(<RoleBasedComponent />);

    // Check that the access denied message is displayed
    expect(screen.getByText(/access denied/i)).toBeInTheDocument();

    // Ensure the feature content is not displayed
    expect(screen.queryByText(/feature content/i)).not.toBeInTheDocument();
  });

  it('should show the feature for authorized users', () => {
    // Mock the user as authorized
    (useUser as jest.Mock).mockReturnValue({
      user: { id: 'user123', roles: ['admin'] },
    });

    // Mock the query to return some data
    (useQuery as jest.Mock).mockReturnValue({
      data: { featureEnabled: true },
    });

    render(<RoleBasedComponent />);

    // Check that the feature content is displayed
    expect(screen.getByText(/feature content/i)).toBeInTheDocument();

    // Ensure the access denied message is not displayed
    expect(screen.queryByText(/access denied/i)).not.toBeInTheDocument();
  });
});