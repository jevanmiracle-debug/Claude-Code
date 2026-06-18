# Claude-Code

## Apify MCP connector

An MCP server that wraps the [Apify](https://apify.com) REST API, so Apify Actors can be run as tools.

### Setup

```bash
npm install
npm run build
```

Copy `.env.example` to `.env` and fill in:

- `APIFY_API_TOKEN` — your Apify API token (Settings → Integrations on apify.com). Never commit this file or paste the token in chat/code; rotate it if it's ever been exposed.
- `APIFY_LINKEDIN_ACTOR_ID` — (optional) id of a LinkedIn-profile-scraper Actor from the [Apify Store](https://apify.com/store), used as the default for the `linkedin_scrape_profile` tool. There's no official LinkedIn scraping API, so pick a third-party Actor and check its input schema.

Register the server with your MCP client (e.g. Claude Code) pointing at `node dist/index.js`, with `APIFY_API_TOKEN` (and optionally `APIFY_LINKEDIN_ACTOR_ID`) set in its env.

### Tools

- `apify_run_actor` — run any Actor by id, sync (returns dataset items) or async (returns run id to poll).
- `apify_get_run_status` — check status of an async run.
- `apify_get_dataset_items` — fetch items from a dataset.
- `linkedin_scrape_profile` — convenience wrapper around a configured LinkedIn-scraper Actor for a given profile URL.
