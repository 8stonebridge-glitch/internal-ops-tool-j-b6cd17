import { mutation } from 'convex/server';
import { Id } from 'convex/schema';
import { Database } from '../convex/schema';

// Helper function to verify organization ownership
async function verifyOrgOwnership(db: Database, userId: Id, orgId: Id): Promise<boolean> {
  const user = await db.get('users', userId);
  return user?.orgId === orgId;
}

// Mutation to create a new dashboard entry
export const createDashboardEntry = mutation(async ({ db }, userId: Id, orgId: Id, data: any) => {
  if (!(await verifyOrgOwnership(db, userId, orgId))) {
    throw new Error('Unauthorized: User does not belong to the specified organization.');
  }
  return await db.insert('user_dashboard', { orgId, ...data });
});

// Mutation to update an existing dashboard entry
export const updateDashboardEntry = mutation(async ({ db }, userId: Id, orgId: Id, entryId: Id, updates: any) => {
  if (!(await verifyOrgOwnership(db, userId, orgId))) {
    throw new Error('Unauthorized: User does not belong to the specified organization.');
  }
  const entry = await db.get('user_dashboard', entryId);
  if (!entry || entry.orgId !== orgId) {
    throw new Error('Entry not found or does not belong to the specified organization.');
  }
  return await db.update('user_dashboard', entryId, updates);
});

// Mutation for a feature-specific workflow: Marking a dashboard entry as complete
export const markDashboardEntryComplete = mutation(async ({ db }, userId: Id, orgId: Id, entryId: Id) => {
  if (!(await verifyOrgOwnership(db, userId, orgId))) {
    throw new Error('Unauthorized: User does not belong to the specified organization.');
  }
  const entry = await db.get('user_dashboard', entryId);
  if (!entry || entry.orgId !== orgId) {
    throw new Error('Entry not found or does not belong to the specified organization.');
  }
  return await db.update('user_dashboard', entryId, { status: 'complete' });
});