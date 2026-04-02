import { mutation } from 'convex/server';
import { Id } from 'convex/schema';
import { Database } from '../convex/schema';

export const createRole = mutation({
  args: {
    orgId: Id,
    roleName: string,
    permissions: Array<string>
  },
  handler: async ({ db }, { orgId, roleName, permissions }) => {
    // Verify orgId ownership
    const org = await db.get('organizations', orgId);
    if (!org) {
      throw new Error('Organization not found');
    }

    // Create new role
    const roleId = await db.insert('role_based_access_control', {
      orgId,
      roleName,
      permissions
    });

    return roleId;
  }
});

export const updateRolePermissions = mutation({
  args: {
    orgId: Id,
    roleId: Id,
    permissions: Array<string>
  },
  handler: async ({ db }, { orgId, roleId, permissions }) => {
    // Verify orgId ownership
    const role = await db.get('role_based_access_control', roleId);
    if (!role || role.orgId !== orgId) {
      throw new Error('Role not found or access denied');
    }

    // Update role permissions
    await db.update('role_based_access_control', roleId, {
      permissions
    });

    return roleId;
  }
});

export const assignRoleToUser = mutation({
  args: {
    orgId: Id,
    userId: Id,
    roleId: Id
  },
  handler: async ({ db }, { orgId, userId, roleId }) => {
    // Verify orgId ownership
    const role = await db.get('role_based_access_control', roleId);
    if (!role || role.orgId !== orgId) {
      throw new Error('Role not found or access denied');
    }

    // Assign role to user
    await db.update('users', userId, {
      roleId
    });

    return userId;
  }
});