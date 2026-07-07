# [FR-07] Test Environment Preparation Report

Scope: FR-07 shopping cart only.

Task type: test environment preparation. No FR-07 test cases were executed. No bug reports were generated.

Prepared on: 2026-07-07.

## Source Evidence

| Source | Evidence Used |
|---|---|
| `features/fr-07/spec.md` | Approved local FR-07 scope, workflow, inputs, outputs, and assumptions. |
| `features/fr-07/test_cases.md` | Existing FR-07 test cases and required test data placeholders. |
| `../../../eshop-sut/README.md` | FR-07 shopping cart functional requirements. |
| `../../../eshop-sut/api_specification.md` | Cart API endpoints and request body shape. |
| `../../../eshop-sut/backend/database.js` | Seed accounts, products, categories, and database initialization. |
| Running backend | `GET /api/products` and `GET /api/categories` reachability and seed data. |
| Running user web frontend | User web root URL reachability. |
| `skills/templates/Test Cases Template.xls` | Existing spreadsheet test case template referenced but not modified. |

## Environment

| Item | Value |
|---|---|
| Operating System | Microsoft Windows 11 Home, version `10.0.26200`, 64-bit. |
| Runtime | Node.js `v22.17.0`, npm `10.9.2`, Git `2.47.0.windows.1`. |
| Framework | Backend: Node.js + Express + SQLite. User web frontend: React + Vite + Tailwind CSS. |
| Browser | Google Chrome `150.0.7871.46` from prior environment verification. |
| Database | SQLite, expected file `backend/database.sqlite`; product/category seed data is reachable through the running backend. |
| Build Command | User web: `npm run build` from `frontend-web`. Backend has no documented build command. |
| Run Command | Backend: `node server.js`; User web: `npm run dev`. |
| Backend URL | `http://localhost:3000`. |
| User Web URL | `http://localhost:5173`. |
| Admin Web URL | `http://localhost:5174` is running but is not required for FR-07 execution. |

## Prerequisites

| Prerequisite | Status | Notes |
|---|---|---|
| SUT source repository available | Verified | Local clone exists at `../../../eshop-sut`. |
| Local SUT working tree clean | Not clean | `../../../eshop-sut/frontend-mobile/App.js` has pre-existing uncommitted changes. This task did not modify it. |
| Node.js installed | Verified | Node.js is `v22.17.0`. |
| npm installed | Verified | npm is `10.9.2`. |
| Browser installed | Verified | Chrome is available for manual web testing. |
| Backend dependencies installed in local clone | Not verified / missing | `../../../eshop-sut/backend/node_modules` is not present. Dependency installation was not run because it would modify the SUT folder outside `23127070`. |
| User frontend dependencies installed in local clone | Not verified / missing | `../../../eshop-sut/frontend-web/node_modules` is not present. |
| Active backend service | Verified | Port `3000` is listening and `GET /api/products` returned HTTP `200`. |
| Active user frontend service | Verified | Port `5173` is listening and root URL returned HTTP `200`. The Vite process points to `C:\Users\LEGION 5\Downloads\ST\eshop-sut\frontend-web`. |
| Database initialized | Partially verified | Product and category seed data are reachable through the running backend. User account rows are documented in `database.js`. |
| Clean UI cart state | Ready with browser reload/new context | The user web cart is frontend state. A fresh page/session should start empty unless prior state is preserved by the browser. |
| Clean API cart state | Not guaranteed | Backend cart state is in-memory per user and no clear-cart endpoint is documented. API tests should use unique product IDs/names where isolation matters. |
| Request editor available | Required | API and invalid payload tests require an API client, browser dev tools, or equivalent request editor. |

## Required Test Data

| Test Data Placeholder | Prepared Value | Status | Notes |
|---|---|---|---|
| `<valid_user_email>` | `test@eshop.com` | Ready | Seeded user account in `database.js`. |
| `<valid_user_password>` | `Test1234!` | Ready | Seeded user password in `database.js`. |
| `<product_a>` | `iPhone 15 Pro Max`, price `30000000` | Verified | Returned by `GET /api/products`. |
| `<product_b>` | `Samsung Galaxy S24 Ultra`, price `28000000` | Verified | Returned by `GET /api/products`. |
| `<product_c>` | `MacBook Pro M3`, price `45000000` | Verified | Returned by `GET /api/products`. |
| `<valid_token>` | Token obtained by logging in as `test@eshop.com` | To create during execution | Token creation is part of execution setup for API cases. |
| `<invalid_token>` | `tampered.invalid.token` | Ready | Used for invalid-token API cases. |
| `<request_editor>` | Direct HTTP request tool or browser developer tools | Ready | Needed for API cases and invalid payload cases. |

## Environment Variables

| Variable | Status | Notes |
|---|---|---|
| `.env` file | Not found in local clone | No `.env` file is documented as required for FR-07. |
| Backend port | Documented / verified | Backend listens on `3000`. |
| Frontend port | Documented / verified | User web frontend listens on `5173`. |
| JWT secret | Hard-coded in backend source | No environment-variable-based JWT secret is documented. |
| API base URL | Not modified | User web frontend reached successfully. |

## Services Started

| Service | Expected URL | Status | Evidence | Notes |
|---|---|---|---|---|
| Backend API | `http://localhost:3000` | Running | Port `3000` is listening; `GET /api/products` returned HTTP `200`. | Service was already running before this task. It was not started or restarted here. |
| User Web Frontend | `http://localhost:5173` | Running | Port `5173` is listening; root URL returned HTTP `200`. | Needed for cart UI execution. |
| Admin Web Frontend | `http://localhost:5174` | Running | Port `5174` is listening; root URL returned HTTP `200`. | Not required for FR-07. |
| SQLite database | Embedded in backend | Partially verified | Products and categories were returned by API. | No database reset was performed. |

## Verification Checklist

| Item | Status | Notes |
|---|---|---|
| Reviewed FR-07 feature spec | Verified | `features/fr-07/spec.md` created from SUT README, API spec, and UI screenshots. |
| Reviewed FR-07 domain analysis | Verified | `features/fr-07/domain_analysis.md` exists and covers cart/UI/API domains. |
| Reviewed FR-07 BVA analysis | Verified | `features/fr-07/bva_analysis.md` exists and marks BVA as N/A due to no approved boundaries. |
| Reviewed FR-07 test cases | Verified | `features/fr-07/test_cases.md` contains 40 designed test cases with `Not Run` execution fields. |
| Dependencies are installed | Partial | Active services imply dependencies exist for the running instance, but local clone `node_modules` folders are missing. |
| Build succeeds | Not verified | Build was not run to avoid modifying the SUT folder outside `23127070`. |
| Application starts correctly | Verified for running instance | Backend and user frontend are reachable. |
| Database is initialized | Partially verified | Product/category seed data returned through backend API. |
| Required seed/test data exists | Verified | Products and seed user are available from source/API evidence. |
| Required configuration exists | Verified / minimal | SUT has setup docs and package files. No `.env` is documented for FR-07. |
| Environment variables are configured | Not applicable / not verified | No FR-07 environment variables are documented. |
| Required services are running | Verified | Backend `3000` and user web `5173` are listening. |
| API endpoints are reachable | Verified for public seed endpoints | Public product/category endpoints returned HTTP `200`. Cart API will be exercised during test execution. |
| FR-07 UI is accessible | Partially verified | User web root is reachable; cart page will be opened during execution. |
| Known clean state before testing | Partial | UI cart can be reset with a fresh browser context/reload. API cart has no documented reset endpoint. |
| No FR-07 test cases executed | Verified | Only setup/reachability checks were performed. |
| No bug reports generated | Verified | `features/fr-07/bugs.md` remains empty at environment-prep stage. |

## Blocking Issues

| ID | Issue | Impact | Mitigation |
|---|---|---|---|
| ENV-FR07-001 | Local SUT clone has no `node_modules`. | Cannot verify local build without installing dependencies outside `23127070`. | Use already running SUT services for execution. |
| ENV-FR07-002 | Backend API cart state is in-memory and has no documented reset endpoint. | API test cases may be affected by prior API cart contents for the same user. | Use unique product identifiers/names per API case and compare before/after state when needed. |
| ENV-FR07-003 | Build was not executed. | Build success remains unverified. | Document limitation; do not modify SUT folder. |
| ENV-FR07-004 | `frontend-mobile/App.js` has pre-existing uncommitted changes. | Not relevant to FR-07 web testing but affects SUT working tree cleanliness. | Do not modify or revert it. |

## Assumptions

- ASSUMPTION: The running SUT on ports `3000` and `5173` is the intended FR-07 test target.
- ASSUMPTION: User web cart state can be made clean by using a fresh browser page/context.
- ASSUMPTION: API cart tests can remain deterministic by using unique product data and observing before/after API responses.
- ASSUMPTION: Build verification is not required before execution because running services are already available and user instructed not to change folders outside `23127070`.
