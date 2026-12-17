"use client";

import { useEffect, useState } from "react";

type HealthData = {
  status: string;
  service: string;
  checks: Record<string, string>;
};

export default function HealthPage() {
  const [health, setHealth] = useState<HealthData | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadHealth() {
      try {
        const response = await fetch("/api/health", {
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(`Health check failed (${response.status})`);
        }
        const data: HealthData = await response.json();
        setHealth(data);
      } catch (error) {
        if (!controller.signal.aborted) {
          setError(
            error instanceof Error ? error.message : "Unable to load health data",
          );
        }
      }
    }

    void loadHealth();
    return () => controller.abort();
  }, []);

  return (
    <section className="mx-auto w-full max-w-3xl px-6 py-16">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700 dark:text-emerald-400">
        Service status
      </p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight">FretMap Health</h1>

      {error ? (
        <p role="alert" className="mt-6 rounded-xl bg-red-50 p-4 text-red-800">
          {error}
        </p>
      ) : health ? (
        <div className="mt-8 rounded-2xl border border-zinc-200 p-6 dark:border-zinc-800">
          <p>
            <span className="font-semibold">Service:</span> {health.service}
          </p>
          <p className="mt-2">
            <span className="font-semibold">Status:</span>{" "}
            <span className="text-emerald-700 dark:text-emerald-400">
              {health.status}
            </span>
          </p>
          <h2 className="mt-6 font-semibold">Mock service checks</h2>
          <ul className="mt-3 space-y-2">
            {Object.entries(health.checks).map(([name, status]) => (
              <li key={name} className="flex justify-between gap-4">
                <span>{name}</span>
                <span className="text-zinc-600 dark:text-zinc-400">
                  {status}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="mt-6 text-zinc-600 dark:text-zinc-400">
          Loading health data…
        </p>
      )}
    </section>
  );
}
