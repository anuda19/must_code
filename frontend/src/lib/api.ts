// import { cookies } from "next/headers";
// import { ApiError } from "./error";
// import { API_BASE_URL } from "./constants";

// async function apiFetch<T>(
//   endpoint: string,
//   options: RequestInit = {},
// ): Promise<T> {
//   const cookieStore = await cookies();

//   const accessToken = cookieStore.get("accessToken")?.value;
//   const refreshToken = cookieStore.get("refreshToken")?.value;

//   const sendRequest = (token?: string) => {
//     const isFormData = options.body instanceof FormData;

//     const headers = new Headers(options.headers);

//     if (isFormData) {
//       // The runtime must set the multipart boundary.
//       headers.delete("Content-Type");
//     } else if (!headers.has("Content-Type")) {
//       headers.set("Content-Type", "application/json");
//     }

//     if (token) {
//       headers.set("Authorization", `Bearer ${token}`);
//     }

//     return fetch(`${API_BASE_URL}${endpoint}`, {
//       ...options,
//       cache: "no-store",
//       headers,
//     });
//   };

//   let res = await sendRequest(accessToken);
// console.log(res.status,'res.status');

//   if (res.status === 401 && refreshToken) {
//     const refreshRes = await fetch(`${API_BASE_URL}/auth/refresh`, {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({ refreshToken }),
//       cache: "no-store",
//     });

//     const refreshData = await refreshRes.json().catch(() => null);

//     if (!refreshRes.ok || !refreshData?.accessToken) {
//       throw new ApiError(
//         refreshData?.message || "Session expired. Please log in again.",
//         refreshRes.status || 401,
//         null,
//         "UNAUTHORIZED",
//       );
//     }

//     cookieStore.set("accessToken", refreshData.accessToken, {
//       httpOnly: true,
//       secure: process.env.NODE_ENV === "production",
//       sameSite: "lax",
//       path: "/",
//       maxAge: 15 * 60,
//     });

//     if (refreshData.refreshToken) {
//       cookieStore.set("refreshToken", refreshData.refreshToken, {
//         httpOnly: true,
//         secure: process.env.NODE_ENV === "production",
//         sameSite: "lax",
//         path: "/",
//         maxAge: 7 * 24 * 60 * 60,
//       });
//     }

//     // Retry once with the refreshed access token.
//     res = await sendRequest(refreshData.accessToken);
//   }

//   const responseData = await res.json().catch(() => ({}));

//   if (!res.ok) {
//     throw new ApiError(
//       responseData.message ||
//         responseData.error?.message ||
//         `Request failed with status ${res.status}`,
//       res.status,
//       responseData.details || responseData.error?.details || null,
//       responseData.code || responseData.error?.code || `HTTP_${res.status}`,
//     );
//   }

//   return responseData as T;
// }

// export const api = {
//   get: <T>(endpoint: string, options?: RequestInit) =>
//     apiFetch<T>(endpoint, { ...options, method: "GET" }),

//   post: <T>(
//     endpoint: string,
//     body?: unknown,
//     options?: RequestInit,
//   ) =>
//     apiFetch<T>(endpoint, {
//       ...options,
//       method: "POST",
//       body:
//         body === undefined
//           ? undefined
//           : body instanceof FormData
//             ? body
//             : JSON.stringify(body),
//     }),

//   put: <T>(endpoint: string, body?: unknown, options?: RequestInit) =>
//     apiFetch<T>(endpoint, {
//       ...options,
//       method: "PUT",
//       body: body === undefined ? undefined : JSON.stringify(body),
//     }),

//   patch: <T>(endpoint: string, body?: unknown, options?: RequestInit) =>
//     apiFetch<T>(endpoint, {
//       ...options,
//       method: "PATCH",
//       body: body === undefined ? undefined : JSON.stringify(body),
//     }),

//   delete: <T>(endpoint: string, options?: RequestInit) =>
//     apiFetch<T>(endpoint, { ...options, method: "DELETE" }),
// };


import { cookies } from "next/headers";
import { createHash } from "node:crypto";
import { ApiError } from "./error";
import { API_BASE_URL } from "./constants";

type RefreshResponse = {
  accessToken: string;
  refreshToken: string;
};

const refreshPromises = new Map<string, Promise<RefreshResponse>>();

async function refreshSingleFlight(
  refreshToken: string,
): Promise<RefreshResponse> {
  const key = createHash("sha256")
    .update(refreshToken)
    .digest("hex");

  const existingPromise = refreshPromises.get(key);

  if (existingPromise) {
    return existingPromise;
  }

  const promise = (async (): Promise<RefreshResponse> => {
    const response = await fetch(`${API_BASE_URL}/auth/refresh`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ refreshToken }),
      cache: "no-store",
    });

    const data = await response.json().catch(() => null);

    if (
      !response.ok ||
      !data?.accessToken ||
      !data?.refreshToken
    ) {
      throw new ApiError(
        data?.message || "Session expired. Please log in again.",
        response.status || 401,
        null,
        "UNAUTHORIZED",
      );
    }

    return {
      accessToken: data.accessToken,
      refreshToken: data.refreshToken,
    };
  })();

  refreshPromises.set(key, promise);

  try {
    return await promise;
  } finally {
    refreshPromises.delete(key);
  }
}

async function apiFetch<T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  const cookieStore = await cookies();

  const accessToken = cookieStore.get("accessToken")?.value;
  const refreshToken = cookieStore.get("refreshToken")?.value;

  const setAuthCookies = (tokens: RefreshResponse) => {
    cookieStore.set("accessToken", tokens.accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 15 * 60,
    });

    cookieStore.set("refreshToken", tokens.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 7 * 24 * 60 * 60,
    });
  };

  const sendRequest = (token?: string) => {
    const isFormData = options.body instanceof FormData;
    const headers = new Headers(options.headers);

    if (isFormData) {
      headers.delete("Content-Type");
    } else if (!headers.has("Content-Type")) {
      headers.set("Content-Type", "application/json");
    }

    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    } else {
      headers.delete("Authorization");
    }

    return fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      cache: "no-store",
      headers,
    });
  };

  let res = await sendRequest(accessToken);

  if (res.status === 401 && refreshToken) {
    let refreshedTokens: RefreshResponse;

    try {
      refreshedTokens = await refreshSingleFlight(refreshToken);
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }

      throw new ApiError(
        "Unable to refresh session. Please log in again.",
        401,
        null,
        "UNAUTHORIZED",
      );
    }

    setAuthCookies(refreshedTokens);

    res = await sendRequest(refreshedTokens.accessToken);
  }

  const responseData = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new ApiError(
      responseData.message ||
        responseData.error?.message ||
        `Request failed with status ${res.status}`,
      res.status,
      responseData.details ||
        responseData.error?.details ||
        null,
      responseData.code ||
        responseData.error?.code ||
        `HTTP_${res.status}`,
    );
  }

  return responseData as T;
}

export const api = {
  get: <T>(endpoint: string, options?: RequestInit) =>
    apiFetch<T>(endpoint, {
      ...options,
      method: "GET",
    }),

  post: <T>(
    endpoint: string,
    body?: unknown,
    options?: RequestInit,
  ) =>
    apiFetch<T>(endpoint, {
      ...options,
      method: "POST",
      body:
        body === undefined
          ? undefined
          : body instanceof FormData
            ? body
            : JSON.stringify(body),
    }),

  put: <T>(
    endpoint: string,
    body?: unknown,
    options?: RequestInit,
  ) =>
    apiFetch<T>(endpoint, {
      ...options,
      method: "PUT",
      body:
        body === undefined
          ? undefined
          : body instanceof FormData
            ? body
            : JSON.stringify(body),
    }),

  patch: <T>(
    endpoint: string,
    body?: unknown,
    options?: RequestInit,
  ) =>
    apiFetch<T>(endpoint, {
      ...options,
      method: "PATCH",
      body:
        body === undefined
          ? undefined
          : body instanceof FormData
            ? body
            : JSON.stringify(body),
    }),

  delete: <T>(endpoint: string, options?: RequestInit) =>
    apiFetch<T>(endpoint, {
      ...options,
      method: "DELETE",
    }),
};