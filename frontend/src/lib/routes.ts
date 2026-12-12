export const ROUTES = {
  home: "/",
  dashboard: "/dashboard",

  login: "/login",
  register: "/register",
  forgotPassword: "/forgot-password",
  resetPassword: "/reset-password",

  mock_interview: {
    base_url: "/mock-interviews",
    evaluation: "/mock-interviews/evaluation",
    evaluationId: (evaluationId: string) =>
      `/mock-interviews/evaluation/${evaluationId}`,
  },
  technical_assesment: "/technical-interview",

  profile: "/profile",
  privacy: "/privacy",
  terms: "/terms",
  about: "/about",
  pricing: "/pricing",
  settings: "/settings",
  user_faq: "/user-faq",
} as const;

export const PUBLIC_ROUTES = [
  ROUTES.home,
  ROUTES.login,
  ROUTES.register,
  ROUTES.privacy,
  ROUTES.terms,
  ROUTES.about,
  ROUTES.pricing,
  ROUTES.forgotPassword,
  ROUTES.resetPassword,
] as const;

export const AUTH_ONLY_ROUTES = [
  ROUTES.login,
  ROUTES.register,
] as const;