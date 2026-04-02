import { query } from 'convex-dev/server';
import { Id } from 'convex-dev/schema';

// List all roles for a specific organization
export const listRolesByOrgId = query(async ({ db }, orgId: string) => {
  return await db.query('role_based_access_control')
    .withIndex('by_orgId', q => q.eq('orgId', orgId))
    .collect();
});

// Get a specific role by its ID and organization ID
export const getRoleById = query(async ({ db }, orgId: string, roleId: Id<'role_based_access_control'>) => {
  return await db.query('role_based_access_control')
    .withIndex('by_orgId', q => q.eq('orgId', orgId).eq('id', roleId))
    .first();
});

// List all roles for a specific user within an organization
export const listRolesByUserId = query(async ({ db }, orgId: string, userId: string) => {
  return await db.query('role_based_access_control')
    .withIndex('by_orgId_userId', q => q.eq('orgId', orgId).eq('userId', userId))
    .collect();
});

// Check if a user has a specific role within an organization
export const hasRole = query(async ({ db }, orgId: string, userId: string, roleName: string) => {
  const role = await db.query('role_based_access_control')
    .withIndex('by_orgId_userId_roleName', q => q.eq('orgId', orgId).eq('userId', userId).eq('roleName', roleName))
    .first();
  return !!role;
});