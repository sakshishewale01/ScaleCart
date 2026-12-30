import { StatusCard } from "./components/StatusCard.jsx";
import { useHealthCheck } from "./features/health/useHealthCheck.js";

export default function App() {
  const { phase, health, httpStatus, durationMs, endpointUrl, error, retry } =
    useHealthCheck();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900 px-4 py-12">
      <header className="mb-8 text-center">
        <span className="inline-flex items-center rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-xs font-medium text-sky-300">
          Modular Monolith · Foundation
        </span>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-white">
          ScaleCart
        </h1>
        <p className="mt-2 max-w-md text-sm text-slate-400">
          Live backend connectivity check between the React + Vite client and the
          FastAPI REST service.
        </p>
      </header>

      <StatusCard
        phase={phase}
        health={health}
        httpStatus={httpStatus}
        durationMs={durationMs}
        endpointUrl={endpointUrl}
        error={error}
        onRetry={retry}
      />

      <footer className="mt-8 text-center text-xs text-slate-500">
        PostgreSQL (Supabase) integration is intentionally deferred to the
        database stage.
      </footer>
    </main>
  );
}
