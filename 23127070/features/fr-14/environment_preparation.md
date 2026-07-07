# Environment

Feature under preparation: FR-14 Category Management CRUD.

Preparation date: 2026-07-07.

Task type: test environment preparation only. FR-14 category test cases were not executed in this document.

| Item | Value |
|---|---|
| Operating System | Microsoft Windows 11 Home 10.0.26200, 64-bit |
| Runtime | Node.js `v22.17.0`; npm `10.9.2` |
| Framework | Backend: Express with SQLite. Admin frontend: React + Vite + Tailwind CSS. |
| Browser | Google Chrome `150.0.7871.46` |
| Database | SQLite. Expected local file: `../../../eshop-sut/backend/database.sqlite`. |
| Backend URL | `http://localhost:3000` |
| Admin frontend URL | `http://localhost:5174` |
| Build Command | Backend: N/A. Admin frontend: `npm run build` from `frontend-admin` when dependencies are installed. Build was not run during preparation because it would create build output outside `23127070`. |
| Run Command | Backend: `node server.js`; Admin frontend: `npm run dev`. |

## Sources Reviewed

| Source | Purpose |
|---|---|
| `../../../eshop-sut/README.md` | FR-12 admin access requirements and FR-14 category requirements. |
| `../../../eshop-sut/api_specification.md` | Category endpoint list. |
| `../../../eshop-sut/setup_guide.md` | SUT setup and default account instructions. |
| `../../../eshop-sut/backend/database.js` | Seed users and seed categories. |
| `../../../eshop-sut/frontend-admin/src/App.jsx` | Admin category UI behavior and API calls. |
| Running backend | API reachability and seed category verification. |
| Running admin frontend | Admin web reachability. |

# Prerequisites

Required:

- Node.js `>= 18.x`.
- npm.
- Backend service running on `http://localhost:3000`.
- Admin frontend service running on `http://localhost:5174`.
- SQLite database initialized with seed users and seed categories.
- Admin account with `role = 'admin'`.
- Non-admin account with `role = 'user'` for authorization-negative tests.
- Browser that can access the Admin web app.
- Request editor or API client for API-domain tests.

Verified:

- Backend `GET /api/categories` returned HTTP `200`.
- Admin frontend root returned HTTP `200`.
- Seed categories were returned by backend:
  - `Điện thoại`
  - `Laptop`
  - `Phụ kiện`
- Seed admin credentials were verified through login response:
  - `admin@eshop.com` / `Admin123!`
  - returned role: `admin`
- Seed non-admin credentials were verified through login response:
  - `test@eshop.com` / `Test1234!`
  - returned role: `user`

Partially verified:

- The cloned SUT under `../../../eshop-sut` contains package manifests and lock files, but `node_modules` folders are not present in that local clone.
- Active Node services are already running from a sibling SUT checkout path observed in process command lines.
- Build success was not verified to avoid writing generated build output outside `23127070`.

# Required Test Data

| Data | Status | Notes |
|---|---|---|
| Admin user | Verified | `admin@eshop.com` with role `admin`. |
| Non-admin user | Verified | `test@eshop.com` with role `user`. |
| Seed categories | Verified | `Điện thoại`, `Laptop`, `Phụ kiện` returned by API. |
| Disposable category names | Required during execution | Use unique names prefixed with `TC-FR14-`. |
| Disposable category IDs | Created during execution | Capture IDs returned by API/UI and delete them during cleanup. |
| Invalid token | Available during execution | Use malformed bearer value such as `Bearer invalid.token.value`. |
| Long category name | Required during execution | Generate unique non-empty name of at least 256 characters. |

Test data cleanup rule:

- Do not delete seeded categories.
- Create only disposable test categories.
- Delete disposable test categories after each mutating test when possible.
- If cleanup fails, record remaining category names in execution notes.

# Environment Variables

| Variable | Status | Notes |
|---|---|---|
| Backend env vars | Not required by visible setup | Backend uses hard-coded defaults in `server.js`. |
| Admin frontend env vars | Not required by visible setup | Admin frontend uses hard-coded `API_URL = "http://localhost:3000/api"`. |
| JWT secret | Internal hard-coded config | `SECRET_KEY` is defined in backend source. No external `.env` file was required. |

# Services Started

No new service was started during this preparation step.

Observed running services:

| Service | URL / Port | Status | Notes |
|---|---|---|---|
| Backend API | `http://localhost:3000` | Running | Port `3000` is listening. `GET /api/categories` returned HTTP `200`. |
| Admin frontend | `http://localhost:5174` | Running | Port `5174` is listening. Root page returned HTTP `200`. |
| User frontend | `http://localhost:5173` | Running, not required | Not required for FR-14 execution. |

# Verification Checklist

| Item | Status | Notes |
|---|---|---|
| Project documentation reviewed | Verified | README, API specification, setup guide, backend seed code, and admin UI code reviewed. |
| Dependencies installed | Partially verified | Local clone lacks `node_modules`; running sibling SUT services have installed dependencies. |
| Build succeeds | Not verified | Build was not run because it would create output outside `23127070`. |
| Application starts correctly | Verified for running services | Backend and admin frontend are reachable. |
| Database initialized | Verified | Seed categories returned by API; seed users verified through login responses. |
| Required seed/test data exists | Verified | Admin user, non-admin user, and seed categories exist. Disposable test categories will be created during execution. |
| Required configuration files exist | Verified | Package manifests and source configuration files are present. No `.env` file is required by visible code. |
| Environment variables configured | Not applicable | Visible code uses hard-coded API URL and backend settings. |
| Required services are running | Verified | Backend and admin frontend are listening. |
| API endpoints are reachable | Verified | `GET /api/categories` returned HTTP `200`; login endpoint returned expected roles. |
| FR-14 feature is accessible | Partially verified | Admin frontend is reachable and category API is reachable. Full UI category-page access is reserved for execution. |
| Clean state before testing | Partially verified | Seed data is present. No database reset was performed to avoid changing SUT files outside `23127070`. |

# Blocking Issues

| Issue | Impact | Handling |
|---|---|---|
| Local cloned SUT under `../../../eshop-sut` has no `node_modules`. | Cannot independently build or start that clone without installing dependencies. | Use already-running SUT services for execution; document dependency gap. |
| Running services appear to come from a sibling checkout path, not the cloned SUT under the homework folder. | Execution environment may not exactly match the local cloned files. | Record exact URLs and observed behavior during execution. |
| `setup_guide.md` lists admin password as `admin123`, while seed code and verified login use `Admin123!`. | Setup documentation can mislead manual testers. | Use verified seed credentials from `database.js` and login response. |
| Build was not run. | Build status remains unknown. | Avoid writing generated output outside `23127070`; rely on reachable running services for manual execution. |

# Assumptions

- ASSUMPTION: The already-running backend and admin frontend are the intended SUT for manual execution.
- ASSUMPTION: It is acceptable to create and delete disposable category records during execution because CRUD tests require runtime data mutation.
- ASSUMPTION: No database reset should be performed unless explicitly requested, because reset would modify SUT data outside `23127070`.
- ASSUMPTION: API login verification is environment preparation and not FR-14 test execution because it does not execute a category test case or mutate category data.
