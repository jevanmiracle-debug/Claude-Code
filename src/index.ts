#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import {
  startActorRun,
  runActorSyncGetDatasetItems,
  getRunStatus,
  getDatasetItems,
} from "./apifyClient.js";

const server = new McpServer({
  name: "apify-connector",
  version: "0.1.0",
});

server.registerTool(
  "apify_run_actor",
  {
    title: "Run Apify Actor",
    description:
      "Starts an Apify Actor run. When waitForFinish is true (default), runs synchronously and returns the resulting dataset items directly. When false, starts the run in the background and returns its run id and dataset id so it can be polled with apify_get_run_status / apify_get_dataset_items.",
    inputSchema: {
      actorId: z
        .string()
        .describe("Apify Actor id, e.g. 'username~actor-name' or the numeric actor id."),
      input: z
        .record(z.unknown())
        .optional()
        .describe("JSON input object passed to the actor, matching its input schema."),
      waitForFinish: z.boolean().optional().default(true),
      timeoutSecs: z.number().optional().describe("Optional run timeout in seconds."),
    },
  },
  async ({ actorId, input, waitForFinish, timeoutSecs }) => {
    const result = waitForFinish
      ? await runActorSyncGetDatasetItems({ actorId, input, timeoutSecs })
      : await startActorRun({ actorId, input, timeoutSecs });
    return {
      content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
    };
  }
);

server.registerTool(
  "apify_get_run_status",
  {
    title: "Get Apify run status",
    description: "Fetches the status and metadata of a previously started Apify Actor run.",
    inputSchema: {
      runId: z.string().describe("The run id returned by apify_run_actor."),
    },
  },
  async ({ runId }) => {
    const result = await getRunStatus(runId);
    return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
  }
);

server.registerTool(
  "apify_get_dataset_items",
  {
    title: "Get Apify dataset items",
    description: "Fetches result items from an Apify dataset (e.g. the defaultDatasetId of a run).",
    inputSchema: {
      datasetId: z.string(),
      limit: z.number().optional(),
      offset: z.number().optional(),
    },
  },
  async ({ datasetId, limit, offset }) => {
    const result = await getDatasetItems(datasetId, { limit, offset });
    return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
  }
);

server.registerTool(
  "linkedin_scrape_profile",
  {
    title: "Scrape a LinkedIn profile via Apify",
    description:
      "Runs a LinkedIn-profile-scraping Apify Actor for a given public profile URL and returns the scraped data. " +
      "Requires APIFY_LINKEDIN_ACTOR_ID env var (or the actorId argument) to be set to an Actor from the Apify Store " +
      "(search 'LinkedIn profile scraper' on apify.com/store) — there is no official LinkedIn API for this. " +
      "Assumes the actor accepts `{ profileUrls: [url] }`; pass inputOverrides if your chosen actor uses a different input shape " +
      "(check the actor's Input tab on its Apify Store page).",
    inputSchema: {
      profileUrl: z.string().url().describe("Public LinkedIn profile URL to scrape."),
      actorId: z
        .string()
        .optional()
        .describe("Overrides the APIFY_LINKEDIN_ACTOR_ID env var for this call."),
      inputOverrides: z
        .record(z.unknown())
        .optional()
        .describe("Extra/overriding fields merged into the actor input."),
      timeoutSecs: z.number().optional(),
    },
  },
  async ({ profileUrl, actorId, inputOverrides, timeoutSecs }) => {
    const resolvedActorId = actorId ?? process.env.APIFY_LINKEDIN_ACTOR_ID;
    if (!resolvedActorId) {
      throw new Error(
        "No Actor configured. Set APIFY_LINKEDIN_ACTOR_ID (or pass actorId) to an Apify Store LinkedIn profile scraper actor id."
      );
    }
    const result = await runActorSyncGetDatasetItems({
      actorId: resolvedActorId,
      input: { profileUrls: [profileUrl], ...inputOverrides },
      timeoutSecs,
    });
    return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
  }
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((error) => {
  console.error("Fatal error starting apify-connector MCP server:", error);
  process.exit(1);
});
