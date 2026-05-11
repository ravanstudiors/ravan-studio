"use client";

import { useEffect, useState } from "react";
import type { PublicPortfolioListItem } from "@/lib/projectsApi";

function hint(): string {
    return " Ensure the Express backend runs (e.g. npm start in backend, port 3002). On the Next server set BACKEND_INTERNAL_URL=http://127.0.0.1:3002 if needed.";
}

/**
 * Loads projects via Next same-origin `/api/projects` proxy (hits Express upstream from the Next server).
 * Avoids configuring the browser against the wrong origin (seeing a 404 from Next itself).
 */
export function usePublicProjects() {
    const [projects, setProjects] = useState<PublicPortfolioListItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let cancelled = false;

        async function load() {
            setLoading(true);
            setError(null);
            try {
                const res = await fetch("/api/projects", {
                    method: "GET",
                    credentials: "same-origin",
                });

                let data: unknown;
                const ct = res.headers.get("content-type") || "";
                if (ct.includes("application/json")) {
                    data = await res.json();
                } else {
                    if (!cancelled) {
                        setProjects([]);
                        setError(
                            `Portfolio API returned ${res.status} (not JSON).${hint()} If curl ${typeof window !== "undefined" ? window.location.origin : ""}/api/projects from this origin fails with 502, Next cannot reach the backend.`
                        );
                    }
                    return;
                }

                if (cancelled) return;

                const body = data as { success?: boolean; projects?: PublicPortfolioListItem[]; error?: string };
                if (!res.ok) {
                    setProjects([]);
                    setError(
                        res.status === 502
                            ? `${body?.error || "Portfolio proxy could not reach the backend."}.${hint()}`
                            : `Portfolio API error (${res.status}).${hint()}`
                    );
                    return;
                }
                if (!body.success || !Array.isArray(body.projects)) {
                    setProjects([]);
                    setError(body.error || "Could not load projects.");
                    return;
                }
                setProjects(body.projects);
            } catch (e) {
                if (!cancelled) {
                    setProjects([]);
                    const reason = e instanceof Error ? e.message : String(e);
                    setError(`Could not fetch /api/projects (${reason}).${hint()}`);
                }
            } finally {
                if (!cancelled) setLoading(false);
            }
        }

        void load();

        return () => {
            cancelled = true;
        };
    }, []);

    return { projects, loading, error };
}
