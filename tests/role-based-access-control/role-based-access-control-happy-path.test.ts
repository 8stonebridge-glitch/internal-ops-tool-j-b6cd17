import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { useSession } from '@clerk/nextjs';
import { useQuery } from 'convex/react';
import RoleBasedComponent from '../components/RoleBasedComponent';

// Mock Clerk's useSession
vi.mock('@clerk/nextjs', () => ({
  useSession: vi.fn(),
}));

// Mock Convex's useQuery
vi.mock('convex/react', () => ({
  useQuery: vi.fn(),
}));

describe('Role-based access control — happy path', () => {
  it('renders the component for users with the correct role', () => {
    // Mock session with a user having the 'admin' role
    (useSession as jest.Mock).mockReturnValue({
      user: {
        id: 'user123',
        roles: ['admin'],
      },
    });

    // Mock Convex query to return user roles
    (useQuery as jest.Mock).mockReturnValue({
      data: {
        roles: ['admin'],
      },
    });

    render(<RoleBasedComponent />);

    // Check if the component renders the admin-specific content
    expect(screen.getByText('Admin Dashboard')).toBeInTheDocument();
  });

  it('does not render the component for users without the correct role', () => {
    // Mock session with a user having the 'user' role
    (useSession as jest.Mock).mockReturnValue({
      user: {
        id: 'user456',
        roles: ['user'],
      },
    });

    // Mock Convex query to return user roles
    (useQuery as jest.Mock).mockReturnValue({
      data: {
        roles: ['user'],
      },
    });

    render(<RoleBasedComponent />);

    // Check if the component does not render the admin-specific content
    expect(screen.queryByText('Admin Dashboard')).not.toBeInTheDocument();
  });

  it('renders accessible elements for role-based content', () => {
    // Mock session with a user having the 'admin' role
    (useSession as jest.Mock).mockReturnValue({
      user: {
        id: 'user123',
        roles: ['admin'],
      },
    });

    // Mock Convex query to return user roles
    (useQuery as jest.Mock).mockReturnValue({
      data: {
        roles: ['admin'],
      },
    });

    render(<RoleBasedComponent />);

    // Check if the component has accessible elements
    const adminHeading = screen.getByRole('heading', { name: /admin dashboard/i });
    expect(adminHeading).toBeInTheDocument();
    expect(adminHeading).toHaveAccessibleName('Admin Dashboard');
  });
});