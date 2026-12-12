export const PERMISSIONS = {
  DASHBOARD_READ: 'dashboard.read',

  USERS_READ: 'users.read',
  USERS_CREATE: 'users.create',
  USERS_UPDATE: 'users.update',
  USERS_DELETE: 'users.delete',
  USERS_ASSIGN_ROLES: 'users.assign_roles',

  ROLES_READ: 'roles.read',
  ROLES_CREATE: 'roles.create',
  ROLES_UPDATE: 'roles.update',
  ROLES_DELETE: 'roles.delete',
  ROLES_ASSIGN_PERMISSIONS: 'roles.assign_permissions',

  QUESTIONS_READ: 'questions.read',
  QUESTIONS_CREATE: 'questions.create',
  QUESTIONS_UPDATE: 'questions.update',
  QUESTIONS_DELETE: 'questions.delete',
  QUESTIONS_PUBLISH: 'questions.publish',

  ASSESSMENTS_READ: 'assessments.read',
  ASSESSMENTS_CREATE: 'assessments.create',
  ASSESSMENTS_UPDATE: 'assessments.update',
  ASSESSMENTS_DELETE: 'assessments.delete',

  SUBMISSIONS_READ: 'submissions.read',
  SUBMISSIONS_REVIEW: 'submissions.review',
  SUBMISSIONS_EVALUATE: 'submissions.evaluate',
} as const;

export type PermissionKey =
  (typeof PERMISSIONS)[keyof typeof PERMISSIONS];

export const ALL_PERMISSIONS = Object.values(PERMISSIONS);