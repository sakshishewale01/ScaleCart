import { useCallback, useEffect, useRef, useState } from "react";
import { fetchHealthStatus } from "./healthApi.js";

const INITIAL_STATE = {
  phase: "loading", // "loading" | "success" | "error"
  health: null,
  httpStatus: null,
  durationMs: null,
  endpointUrl: null,
  error: null,
};

/**
 * Manages the lifecycle of the backend health check with safe cancellation.
 */
export function useHealthCheck() {
  const [state, setState] = useState(INITIAL_STATE);
  const activeControllerRef = useRef(null);

  const runCheck = useCallback(async () => {
    if (activeControllerRef.current) {
      activeControllerRef.current.abort();
    }
    const controller = new AbortController();
    activeControllerRef.current = controller;

    setState((prev) => ({
      ...prev,
      phase: "loading",
      error: null,
    }));

    try {
      const result = await fetchHealthStatus({ signal: controller.signal });
      setState({
        phase: "success",
        health: result.data,
        httpStatus: result.status,
        durationMs: result.durationMs,
        endpointUrl: result.url,
        error: null,
      });
    } catch (err) {
      if (err.name === "AbortError") {
        return;
      }
      setState({
        phase: "error",
        health: null,
        httpStatus: err.status ?? null,
        durationMs: null,
        endpointUrl: null,
        error: {
          code: err.code || "UNKNOWN_ERROR",
          message: err.message || "Unexpected error while checking API health.",
        },
      });
    }
  }, []);

  useEffect(() => {
    runCheck();
    return () => {
      if (activeControllerRef.current) {
        activeControllerRef.current.abort();
      }
    };
  }, [runCheck]);

  return { ...state, retry: runCheck };
}
