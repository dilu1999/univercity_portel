import { APP_CONFIG } from "@/src/shared/lib/constants";
import type { ApiErrorPayload } from "@/src/shared/types";

export class ApiClientError extends Error {
  status: number;
  code: string;
  details?: Record<string, unknown>;

  constructor(payload: ApiErrorPayload) {
    super(payload.message);
    this.name = "ApiClientError";
    this.status = payload.status;
    this.code = payload.code;
    this.details = payload.details;
  }
}

type TokenGetter = () => string | null | undefined;
type TenantGetter = () => string | null | undefined;

let authTokenGetter: TokenGetter = () => null;
let tenantIdGetter: TenantGetter = () => null;

export function configureApiClient(options: {
  getToken?: TokenGetter;
  getTenantId?: TenantGetter;
}) {
  if (options.getToken) authTokenGetter = options.getToken;
  if (options.getTenantId) tenantIdGetter = options.getTenantId;
}

export interface RequestOptions extends Omit<RequestInit, "body"> {
  params?: Record<string, string | number | boolean | undefined | null>;
  body?: unknown;
  tenantId?: string | null;
}

function buildUrl(
  path: string,
  params?: RequestOptions["params"],
): string {
  const normalizedBase = APP_CONFIG.apiUrl.replace(/\/$/, "");
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const url = new URL(`${normalizedBase}${normalizedPath}`);

  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        url.searchParams.set(key, String(value));
      }
    });
  }

  return url.toString();
}

async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { params, body, headers, tenantId, ...init } = options;
  const url = buildUrl(path, params);

  const token = authTokenGetter();
  const activeTenantId = tenantId ?? tenantIdGetter();

  const requestHeaders = new Headers(headers);
  if (!requestHeaders.has("Accept")) {
    requestHeaders.set("Accept", "application/json");
  }
  if (body !== undefined && !(body instanceof FormData) && !requestHeaders.has("Content-Type")) {
    requestHeaders.set("Content-Type", "application/json");
  }
  if (token) {
    requestHeaders.set("Authorization", `Bearer ${token}`);
  }
  if (activeTenantId) {
    requestHeaders.set("X-University-Id", activeTenantId);
  }

  const response = await fetch(url, {
    ...init,
    headers: requestHeaders,
    body:
      body === undefined
        ? undefined
        : body instanceof FormData
          ? body
          : JSON.stringify(body),
  });

  if (!response.ok) {
    let payload: ApiErrorPayload = {
      status: response.status,
      code: `HTTP_${response.status}`,
      message: response.statusText || "Request failed",
    };

    try {
      const errorJson = (await response.json()) as Partial<ApiErrorPayload> & {
        detail?: string;
      };
      payload = {
        status: response.status,
        code: errorJson.code ?? `HTTP_${response.status}`,
        message: errorJson.message ?? errorJson.detail ?? payload.message,
        details: errorJson.details,
      };
    } catch {
      // Keep default error payload when body is not JSON.
    }

    throw new ApiClientError(payload);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}

export const apiClient = {
  get: <T>(path: string, options?: RequestOptions) =>
    request<T>(path, { ...options, method: "GET" }),
  post: <T>(path: string, body?: unknown, options?: RequestOptions) =>
    request<T>(path, { ...options, method: "POST", body }),
  put: <T>(path: string, body?: unknown, options?: RequestOptions) =>
    request<T>(path, { ...options, method: "PUT", body }),
  patch: <T>(path: string, body?: unknown, options?: RequestOptions) =>
    request<T>(path, { ...options, method: "PATCH", body }),
  delete: <T>(path: string, options?: RequestOptions) =>
    request<T>(path, { ...options, method: "DELETE" }),
};
