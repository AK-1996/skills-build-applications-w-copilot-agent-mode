# OctoFit Tracker architecture

OctoFit Tracker is a three-tier application for a school fitness program. The starter code includes API contracts and intentionally incomplete implementation points so you can use GitHub Copilot agent mode in a test-driven loop.

![Three-tier OctoFit architecture](../.github/images/octofit-architecture.svg)

## Tier boundaries

- **Presentation tier**: React 19, Vite, React Router, Bootstrap, and a shared API client in `octofit-tracker/frontend/src`.
- **Logic tier**: Express and TypeScript routes/services in `octofit-tracker/backend/src` expose `/api/*` behavior on port `8000`.
- **Data tier**: Mongoose models and seed data in `octofit-tracker/backend/src/models` and `src/scripts/seed.ts` persist to MongoDB on port `27017`.

## Ports and environment rules

- MongoDB: `27017`
- Express API: `8000`
- Vite frontend: `5173`
- The browser calls relative `/api` paths. Vite proxies them to `http://localhost:8000`, so the unauthenticated API port stays private in Codespaces. `VITE_API_BASE_URL` can override the base URL.

## API contract

| Capability | Method and path | Expected behavior |
| --- | --- | --- |
| Activity tracking | `GET /api/activities`, `POST /api/activities` | List and create valid activity records. POST accepts `userId`, `teamId`, `type`, and `minutes`; `userId` and `teamId` must be well-formed IDs for an existing user and team; otherwise respond with a deliberate 4xx (never a 500 from a cast error). A created activity stores the submitted `user`, `team`, `type`, and `minutes` plus computed `points` and `occurredAt`. |
| Teams | `GET /api/teams`, `POST /api/teams` | List and create teams with members. Created and listed teams keep the submitted `name` and `mascot`. Reject a team without a name with `400`. |
| Leaderboard | `GET /api/leaderboard` | Return teams ordered by the sum of their activity points, highest first. Each entry has `teamName`, `totalPoints`, and a 1-based `rank`. |
| Workout suggestions | `GET /api/workouts/suggestions/:userEmail` | Recommend workouts from recent activity patterns for the matching seeded user's email address. The first suggestion's `focus` matches that user's goal or recent activity, with a `reason` explaining why. An email with no matching user returns a deliberate 4xx (for example, `404`). |

## Implementation decisions

Record your plan here before editing code.

- Presentation tier decision: Use React 19, Vite, React Router, Bootstrap, and the shared API client in `src/api/client.ts`. Keep route components responsible for fetching and rendering their capability, with shared loading, empty, success, and error-state patterns.
- Logic tier decision: Use Express routes for `/api/*` request handling and service functions for validation and business behavior. Return deliberate 4xx responses for invalid input and preserve existing records and response shapes.
- Data tier decision: Express Mongoose schema validation for meaningful identity, relationships, and required fields. Use stable seed keys and upserts so demo records can be reapplied without clearing unrelated application data.
- Activity tracking approach: Validate `userId` and `teamId` as ObjectIds that refer to existing records, require a type and valid minutes, and store the submitted references plus computed positive points and an `occurredAt` timestamp.
- Team management approach: Require a team name and mascot, default members to an empty array, accept existing member ObjectIds, and expose both created and listed teams with their submitted name, mascot, and member IDs.
- Leaderboard approach: Aggregate activity points by team, sort totals from highest to lowest, and return `teamName`, `totalPoints`, and a 1-based `rank`.
- Workout suggestions approach: Find the seeded or existing user by email, infer a matching fitness goal or recent activity pattern, and return workouts ordered by that match with a reason. Return a deliberate 4xx for unknown users.

## Test plan

Record the commands you run and what each failure means.

- Data-tier command: `npm run test:data --prefix octofit-tracker/backend` — Verify Mongoose required fields, relationships, and idempotent representative seed data. Failures identify missing model validation or incorrect seed links.
- API command: `npm run test:api --prefix octofit-tracker/backend` — Verify activities, teams, leaderboard aggregation, workout matching, and deliberate client errors. Failures identify missing service behavior or incorrect route responses.
- Frontend command: `npm test --prefix octofit-tracker/frontend` — Verify API rendering and accessible loading, empty, success, and error states for every route. Failures identify missing UI behavior or incorrect shared API usage.
- Backend build command: `npm run build --prefix octofit-tracker/backend` — Verify Express and TypeScript compile cleanly after data and API changes.
- Frontend build command: `npm run build --prefix octofit-tracker/frontend` — Verify React, Router, and Vite compile and bundle successfully after presentation changes.
