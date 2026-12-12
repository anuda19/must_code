export const CACHE_KEYS = {
  USER_PROFILE: (userId: string) =>
    `xcode:user:profile:${userId}`,

  DASHBOARD_OVERVIEW: (userId: string) =>
    `xcode:dashboard:overview:${userId}`,
} as const;

export const CACHE_TTL = {
  USER_PROFILE: 600,       // 10 minutes
  DASHBOARD_OVERVIEW: 120, // 2 minutes
} as const;