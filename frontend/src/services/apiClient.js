import { getApiBaseUrl } from "../config/env.js";

const DEFAULT_TIMEOUT_MS = 8000;

/**
 * Custom error carrying normalized HTTP and network details for UI states.
 */
export class ApiError extends Error {
  constructor(message, { status = null, code = "UNKNOWN_ERROR" } = {}) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
  }
}

/**
 * Performs a GET request against the ScaleCart REST API using Fetch.
 * Returns { data, status, durationMs } on 2xx responses.
 */
export async function apiGet(path, { signal, timeoutMs = DEFAULT_TIMEOUT_MS } = {}) {
  let baseUrl;
  try {
    baseUrl = getApiBaseUrl();
  } catch (err) {
    throw new ApiError(err.message, { code: "CONFIG_ERROR" });
  }

  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const url = `${baseUrl}${normalizedPath}`;

  const controller = new AbortController();
  let timedOut = false;

  const timerId = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, timeoutMs);

  const forwardAbort = () => controller.abort();
  if (signal) {
    if (signal.aborted) {
      clearTimeout(timerId);
      throw new DOMException("Request aborted", "AbortError");
    }
    signal.addEventListener("abort", forwardAbort, { once: true });
  }

  const start = performance.now();

  try {
    const response = await fetch(url, {
      method: "GET",
      headers: { Accept: "application/json" },
      signal: controller.signal,
    });

    const durationMs = Math.round(performance.now() - start);
    const contentType = response.headers.get("content-type") || "";
    const isJson = contentType.includes("application/json");
    const body = isJson ? await response.json() : await response.text();

    if (!response.ok) {
      const detail =
        (isJson && body && typeof body.detail === "string" && body.detail) ||
        `Server returned HTTP ${response.status} ${response.statusText}`;
      throw new ApiError(detail, {
        status: response.status,
        code: "HTTP_ERROR",
      });
    }

    if (!isJson) {
      throw new ApiError("Expected a JSON response from the API.", {
        status: response.status,
        code: "INVALID_RESPONSE",
      });
    }

    return { data: body, status: response.status, durationMs, url };
  } catch (err) {
    if (err instanceof ApiError) {
      throw err;
    }
    if (timedOut) {
      throw new ApiError(
        `Request timed out after ${timeoutMs / 1000}s while contacting ${url}.`,
        { code: "TIMEOUT" },
      );
    }
    if (err.name === "AbortError") {
      throw err;
    }
    throw new ApiError(
      `Unable to reach ${url}. Verify that the FastAPI server is running and CORS allows this origin.`,
      { code: "NETWORK_ERROR" },
    );
  } finally {
    clearTimeout(timerId);
    if (signal) {
      signal.removeEventListener("abort", forwardAbort);
    }
  }
}
