import { apiGet } from "../../services/apiClient.js";

/**
 * Fetches backend liveness and metadata from GET /api/v1/health.
 */
export function fetchHealthStatus(options = {}) {
  return apiGet("/api/v1/health", options);
}
