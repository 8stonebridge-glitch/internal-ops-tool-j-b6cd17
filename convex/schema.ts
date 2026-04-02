import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  user_dashboard: defineTable({
    userId: v.string(),
    dashboardData: v.string(),
    createdBy: v.string(),
    orgId: v.string(),
    createdAt: v.number(),
    updatedAt: v.number(),
  }).index("by_org", ["orgId"]),

  settings_page: defineTable({
    settingsData: v.string(),
    userId: v.string(),
    createdBy: v.string(),
    orgId: v.string(),
    createdAt: v.number(),
    updatedAt: v.number(),
  }).index("by_org", ["orgId"]),

  role_based_access_control: defineTable({
    roleId: v.string(),
    permissions: v.string(),
    createdBy: v.string(),
    orgId: v.string(),
    createdAt: v.number(),
    updatedAt: v.number(),
  }).index("by_org", ["orgId"]),

  user_authentication: defineTable({
    userId: v.string(),
    authMethod: v.string(),
    createdBy: v.string(),
    orgId: v.string(),
    createdAt: v.number(),
    updatedAt: v.number(),
  }).index("by_org", ["orgId"]),

  task_board: defineTable({
    boardId: v.string(),
    tasks: v.string(),
    createdBy: v.string(),
    orgId: v.string(),
    createdAt: v.number(),
    updatedAt: v.number(),
  }).index("by_org", ["orgId"]),

  manage_app_settings: defineTable({
    settingsId: v.string(),
    settingsValue: v.string(),
    createdBy: v.string(),
    orgId: v.string(),
    createdAt: v.number(),
    updatedAt: v.number(),
  }).index("by_org", ["orgId"]),

  manage_application: defineTable({
    appId: v.string(),
    appData: v.string(),
    createdBy: v.string(),
    orgId: v.string(),
    createdAt: v.number(),
    updatedAt: v.number(),
  }).index("by_org", ["orgId"]),

  system_management: defineTable({
    systemId: v.string(),
    systemStatus: v.string(),
    createdBy: v.string(),
    orgId: v.string(),
    createdAt: v.number(),
    updatedAt: v.number(),
  }).index("by_org", ["orgId"]),

  clerk_authentication: defineTable({
    clerkId: v.string(),
    authDetails: v.string(),
    createdBy: v.string(),
    orgId: v.string(),
    createdAt: v.number(),
    updatedAt: v.number(),
  }).index("by_org", ["orgId"]),

  task_management: defineTable({
    taskId: v.string(),
    taskDetails: v.string(),
    createdBy: v.string(),
    orgId: v.string(),
    createdAt: v.number(),
    updatedAt: v.number(),
  }).index("by_org", ["orgId"]),

  view_tasks: defineTable({
    taskId: v.string(),
    viewData: v.string(),
    createdBy: v.string(),
    orgId: v.string(),
    createdAt: v.number(),
    updatedAt: v.number(),
  }).index("by_org", ["orgId"]),

  create_task: defineTable({
    taskId: v.string(),
    taskContent: v.string(),
    createdBy: v.string(),
    orgId: v.string(),
    createdAt: v.number(),
    updatedAt: v.number(),
  }).index("by_org", ["orgId"]),

  create_edit_task_form: defineTable({
    formId: v.string(),
    formData: v.string(),
    createdBy: v.string(),
    orgId: v.string(),
    createdAt: v.number(),
    updatedAt: v.number(),
  }).index("by_org", ["orgId"]),

  audit_logs: defineTable({
    action: v.string(),
    userId: v.string(),
    orgId: v.string(),
    resourceType: v.string(),
    resourceId: v.string(),
    details: v.optional(v.string()),
    createdAt: v.number(),
  }).index("by_org", ["orgId"]),
});