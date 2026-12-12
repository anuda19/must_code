
import "server-only";

import { cookies } from "next/headers";
import { cache } from "react";
import { api } from "../api";
import { CurrentUser } from "@/types/user-profile-types";

export const getUserProfile = cache(async () => {
  try {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get("accessToken")?.value;

    if (!accessToken) return null;

    const response = await api.get<CurrentUser>("/auth/me");

    return response ?? null;
  } catch (error) {
    console.error("GET CURRENT USER ERROR:", error);
    return null;
  }
});
