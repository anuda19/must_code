
export type UserProfileData = {
  jobRole: string;
  experienceLevel: string;
  skills: string[];
  targetCompany: string | null;
  jobDescription?: string;
  cvUrl?: string | null;
  cvText?: string | null;
  avatarUrl?: string | null;
  bio?: string | null;
  location?: string | null;
};

export type CurrentUser = {
  id: string;
  name: string;
  email: string;
  profile: UserProfileData | null;
};

export type UpdateProfileInput = {
  jobRole?: string;
  experienceLevel?: string;
  targetCompany?: string;
  skills?: string[];
  bio?: string;
  location?: string;
  avatar?: File | null;
  cv?: File | null;
};
