import { query } from 'convex-dev/server';
import { Id } from 'convex-dev/schema';

// List all user dashboards for a specific organization
export const listUserDashboards = query(async ({ db }, orgId: string) => {
  return await db.query('user_dashboard')
    .withIndex('by_orgId', q => q.eq('orgId', orgId))
    .collect();
});

// Get a specific user dashboard by its ID and organization ID
export const getUserDashboardById = query(async ({ db }, orgId: string, dashboardId: Id<'user_dashboard'>) => {
  return await db.query('user_dashboard')
    .withIndex('by_orgId', q => q.eq('orgId', orgId).eq('_id', dashboardId))
    .first();
});

// List user dashboards with a specific status for a given organization
export const listUserDashboardsByStatus = query(async ({ db }, orgId: string, status: string) => {
  return await db.query('user_dashboard')
    .withIndex('by_orgId', q => q.eq('orgId', orgId).eq('status', status))
    .collect();
});

// Count the number of user dashboards for a specific organization
export const countUserDashboards = query(async ({ db }, orgId: string) => {
  return await db.query('user_dashboard')
    .withIndex('by_orgId', q => q.eq('orgId', orgId))
    .count();
});