function DetailRow({ label, value }) {
  return (
    <div className="flex flex-col gap-1 rounded-lg border border-slate-800 bg-slate-900/70 px-4 py-3">
      <dt className="text-xs font-medium uppercase tracking-wider text-slate-400">
        {label}
      </dt>
      <dd className="break-all font-mono text-sm text-slate-100">{value}</dd>
    </div>
  );
}

export function StatusCard({
  phase,
  health,
  httpStatus,
  durationMs,
  endpointUrl,
  error,
  onRetry,
}) {
  return (
    <section
      aria-live="polite"
      className="w-full max-w-2xl rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-2xl shadow-black/40 backdrop-blur"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div className="flex items-center gap-3">
          {phase === "loading" && (
            <span
              className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-sky-400 border-t-transparent"
              aria-hidden="true"
            />
          )}
          {phase === "success" && (
            <span className="h-3.5 w-3.5 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.7)]" />
          )}
          {phase === "error" && (
            <span className="h-3.5 w-3.5 rounded-full bg-rose-500 shadow-[0_0_12px_rgba(244,63,94,0.7)]" />
          )}

          <div>
            <h2 className="text-lg font-semibold text-white">
              {phase === "loading" && "Checking API health…"}
              {phase === "success" && "Backend API Operational"}
              {phase === "error" && "Backend API Unreachable"}
            </h2>
            <p className="text-xs text-slate-400">
              {phase === "loading" && "Sending GET /api/v1/health via Fetch API"}
              {phase === "success" &&
                `HTTP ${httpStatus} OK · Round-trip ${durationMs} ms`}
              {phase === "error" && `Error code: ${error?.code ?? "ERROR"}`}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onRetry}
          disabled={phase === "loading"}
          className="cursor-pointer rounded-lg border border-slate-700 bg-slate-800 px-4 py-2 text-sm font-medium text-slate-100 transition hover:border-slate-500 hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {phase === "loading" ? "Checking…" : "Retry Check"}
        </button>
      </div>

      {phase === "loading" && (
        <div className="mt-6 space-y-3" aria-busy="true">
          <div className="h-12 animate-pulse rounded-lg bg-slate-800/70" />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="h-16 animate-pulse rounded-lg bg-slate-800/50" />
            <div className="h-16 animate-pulse rounded-lg bg-slate-800/50" />
          </div>
        </div>
      )}

      {phase === "success" && health && (
        <dl className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <DetailRow label="Service" value={health.service} />
          <DetailRow label="Status" value={health.status} />
          <DetailRow label="Version" value={health.version} />
          <DetailRow label="Environment" value={health.environment} />
          <DetailRow label="Database" value={health.database} />
          <DetailRow
            label="Server Timestamp"
            value={new Date(health.timestamp).toLocaleString()}
          />
          {endpointUrl && (
            <div className="sm:col-span-2">
              <DetailRow label="Endpoint" value={`GET ${endpointUrl}`} />
            </div>
          )}
        </dl>
      )}

      {phase === "error" && error && (
        <div className="mt-6 rounded-xl border border-rose-500/30 bg-rose-950/30 p-4 text-sm text-rose-100">
          <p className="font-medium text-rose-200">{error.message}</p>
          <p className="mt-2 text-xs text-rose-200/80">
            Check that FastAPI is running on port 8000, that{" "}
            <code className="rounded bg-rose-900/50 px-1 py-0.5 font-mono">
              frontend/.env
            </code>{" "}
            defines{" "}
            <code className="rounded bg-rose-900/50 px-1 py-0.5 font-mono">
              VITE_API_BASE_URL
            </code>
            , and that backend{" "}
            <code className="rounded bg-rose-900/50 px-1 py-0.5 font-mono">
              CORS_ORIGINS
            </code>{" "}
            includes <code className="font-mono">{window.location.origin}</code>.
          </p>
        </div>
      )}
    </section>
  );
}
