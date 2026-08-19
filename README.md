# Midnight Ecosystem Tracker

A lightweight React dashboard for tracking developer activity across the Midnight Network ecosystem on GitHub.

Built by the [Midnight Foundation](https://midnight.network) DevRel team to monitor ecosystem growth and feed the [Electric Capital Developer Report](https://www.developerreport.com) submission pipeline.

## What it does

Runs six parallel GitHub searches and surfaces repos across three views:

- **All Searches** - every repo found, grouped by search track
- **New Since Mar 6** - repos created since the first EC submission (cumulative pipeline)
- **Active This Week** - repos with commits or updates in the last 7 days (ecosystem health)

### Search tracks

| #   | Label                                  | Query                                     | Purpose                                        |
| --- | -------------------------------------- | ----------------------------------------- | ---------------------------------------------- |
| 1   | `midnightntwrk`                        | `topic:midnightntwrk`                     | Official ecosystem topic tag                   |
| 2   | `compact`                              | `topic:compact midnight`                  | Compact language builders                      |
| 3   | `midnight + zk`                        | `topic:midnight zk`                       | Broader ZK/Midnight builders                   |
| 4   | `midnight network (readme)`            | `"midnight network" in:readme`            | Exact phrase in README                         |
| 5   | `midnightntwrk (readme)`               | `"midnightntwrk" in:readme`               | Org name in README (catches dependency links)  |
| 6   | `compact language + midnight (readme)` | `"compact language" "midnight" in:readme` | Compact language + midnight mentioned together |

All six use the GitHub repository search API.

A seventh track exists in the codebase, currently disabled: an SDK import scan using `@midnight-ntwrk path:package.json` against GitHub code search. Code search sends no CORS headers, so it has to run through a Vite dev-server proxy (`/gh-code`, see `vite.config.js`), and that wiring is unfinished. It is run manually through the GitHub web UI in the meantime, which accepts glob syntax (`path:**/package.json`). Note that `filename:` is deprecated and returns zero results with no error.

## What this tracker does not catch

Search-based discovery has a structural blind spot: teams shipping production code often skip the ecosystem formalities entirely. They don't tag topics and they don't write attribution sentences in their README, so no keyword or topic query finds them.

The highest-quality source sits outside this tool. Projects applying to deploy on Midnight mainnet open a pull request against [midnightntwrk/midnight-improvement-proposals](https://github.com/midnightntwrk/midnight-improvement-proposals) with a `[Deployment Request]` title prefix. Each PR adds a document naming the project's implementation repository. Those are checked manually, ahead of the tracker, every session.

If you are building ecosystem detection for any network with a formal deployment process, this pattern is worth checking. The most serious repos are the least likely to be tagged.

## Getting started

### Prerequisites

- Node.js v18+
- npm v9+

### Install and run

```bash
git clone https://github.com/laurenelee/midnight-ecosystem-tracker.git
cd midnight-ecosystem-tracker
npm install
npm run dev
```

The app runs at `http://localhost:5173` by default.

## Rate limits

The GitHub **search** API is limited separately from the core API, and much more tightly: **10 requests per minute unauthenticated, 30 with a token**. This is not the 5,000/hour figure that applies elsewhere, which is an easy and costly thing to assume.

Six tracks paginating up to ten pages each can exceed 30 requests in seconds, so `fetchRepos` throttles to one request every 2.5 seconds. A full refresh is correspondingly slow. That is deliberate.

Paste a personal access token (classic, `public_repo` scope) into the token field in the app UI. It is held in memory only and never stored, so it needs re-entering after any restart.

## Add your project

If you're building on Midnight Network, add the `midnightntwrk` GitHub topic to your repository so it shows up in this tracker and gets included in future ecosystem reports.

➜ [How to add a GitHub topic](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/classifying-your-repository-with-topics)

## Learn more

- [Midnight Network](https://midnight.network)
- [Developer docs](https://docs.midnight.network)
- [Ecosystem Report](https://www.developerreport.com/ecosystems/midnight)
- [Get your project added to the ecosystem report](https://docs.midnight.network/blog/get-your-project-on-the-map)
