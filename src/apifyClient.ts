const APIFY_API_BASE = "https://api.apify.com/v2";

function getToken(): string {
  const token = process.env.APIFY_API_TOKEN;
  if (!token) {
    throw new Error(
      "APIFY_API_TOKEN environment variable is not set. Configure it in the MCP client config or a local .env file (never commit it)."
    );
  }
  return token;
}

async function apifyFetch(path: string, init: RequestInit = {}): Promise<unknown> {
  const url = new URL(`${APIFY_API_BASE}${path}`);
  url.searchParams.set("token", getToken());

  const res = await fetch(url, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...init.headers,
    },
  });

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`Apify API request failed (${res.status} ${res.statusText}): ${body}`);
  }

  if (res.status === 204) return null;
  return res.json();
}

export interface RunActorOptions {
  actorId: string;
  input?: Record<string, unknown>;
  timeoutSecs?: number;
}

/** Starts an actor run asynchronously and returns the run metadata (id, status, defaultDatasetId). */
export async function startActorRun({ actorId, input, timeoutSecs }: RunActorOptions) {
  const params = new URLSearchParams();
  if (timeoutSecs) params.set("timeout", String(timeoutSecs));
  const query = params.toString() ? `?${params.toString()}` : "";
  const result = (await apifyFetch(`/acts/${encodeURIComponent(actorId)}/runs${query}`, {
    method: "POST",
    body: JSON.stringify(input ?? {}),
  })) as { data: Record<string, unknown> };
  return result.data;
}

/** Runs an actor synchronously and returns the resulting dataset items directly. */
export async function runActorSyncGetDatasetItems({ actorId, input, timeoutSecs }: RunActorOptions) {
  const params = new URLSearchParams();
  if (timeoutSecs) params.set("timeout", String(timeoutSecs));
  const query = params.toString() ? `?${params.toString()}` : "";
  return apifyFetch(`/acts/${encodeURIComponent(actorId)}/run-sync-get-dataset-items${query}`, {
    method: "POST",
    body: JSON.stringify(input ?? {}),
  });
}

export async function getRunStatus(runId: string) {
  const result = (await apifyFetch(`/actor-runs/${encodeURIComponent(runId)}`)) as {
    data: Record<string, unknown>;
  };
  return result.data;
}

export async function getDatasetItems(
  datasetId: string,
  options: { limit?: number; offset?: number } = {}
) {
  const params = new URLSearchParams();
  if (options.limit !== undefined) params.set("limit", String(options.limit));
  if (options.offset !== undefined) params.set("offset", String(options.offset));
  const query = params.toString() ? `?${params.toString()}` : "";
  return apifyFetch(`/datasets/${encodeURIComponent(datasetId)}/items${query}`);
}
