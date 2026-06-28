# Midnight Ecosystem Tracker

A lightweight React dashboard for tracking developer activity across the Midnight Network ecosystem on GitHub.

Built by the [Midnight Foundation](https://midnight.network) DevRel team to monitor ecosystem growth and feed the [Electric Capital Developer Report](https://www.developerreport.com) submission pipeline.

## What it does

Runs seven parallel GitHub searches and surfaces repos across three views:

- **All Searches** - every repo found, grouped by search track
- **New Since Mar 6** - repos created since the first EC submission (cumulative pipeline)
- **Active This Week** - repos with commits or updates in the last 7 days (ecosystem health)

### Search tracks

| #   | Label                                  | Query                                     | Purpose                                                                               |
| --- | -------------------------------------- | ----------------------------------------- | ------------------------------------------------------------------------------------- |
| 1   | `midnightntwrk`                        | `topic:midnightntwrk`                     | Official ecosystem topic tag                                                          |
| 2   | `compact`                              | `topic:compact midnight`                  | Compact language builders                                                             |
| 3   | `midnight + zk`                        | `topic:midnight zk`                       | Broader ZK/Midnight builders                                                          |
| 4   | `midnight network (readme)`            | `"midnight network" in:readme`            | Exact phrase in README                                                                |
| 5   | `midnightntwrk (readme)`               | `"midnightntwrk" in:readme`               | Org name in README (catches dependency links)                                         |
| 6   | `compact language + midnight (readme)` | `"compact language" "midnight" in:readme` | Compact language + midnight mentioned together                                        |
| 7   | `@midnight-ntwrk (package.json)`       | `@midnight-ntwrk filename:package.json`   | Repos importing the SDK directly — catches builders who skip topic/readme formalities |

Track 7 uses the GitHub **code search API** (not repository search) and requires a token to run.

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

The GitHub Search API allows **60 requests per hour** unauthenticated. Tracks 1–6 use the repository search API; track 7 (package.json code search) requires authentication and cannot run without a token.

To increase limits to 5,000 requests per hour and enable all 7 tracks, paste a GitHub personal access token into the token field in the app UI. The token is held in memory only and never stored.

## Add your project

If you're building on Midnight Network, add the `midnightntwrk` GitHub topic to your repository so it shows up in this tracker and gets included in future ecosystem reports.

➜ [How to add a GitHub topic](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/classifying-your-repository-with-topics)

## Learn more

- [Midnight Network](https://midnight.network)
- [Developer docs](https://docs.midnight.network)
- [Ecosystem Report](https://www.developerreport.com/ecosystems/midnight)
- [Get your project added to the ecosystem report](https://docs.midnight.network/blog/get-your-project-on-the-map)
