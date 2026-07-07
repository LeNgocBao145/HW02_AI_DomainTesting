# [FR-21] Test Environment Preparation Report

Feature under preparation: FR-21 Product Detail View - Mobile.

Preparation date: 2026-07-07.

Task type: test environment preparation only. FR-21 test cases were not executed in this document.

Evidence policy: no separate screenshot or evidence artifact is created for FR-21.

# Environment

| Item | Value |
|---|---|
| Operating System | Microsoft Windows 11 Home 10.0.26200, 64-bit |
| Runtime | Node.js `v22.17.0`; npm `10.9.2` |
| Framework | Mobile: React Native + Expo SDK `54`; Backend: Express + SQLite |
| Browser | Not primary for mobile execution. Chrome available but FR-21 target is mobile runtime. |
| Database | SQLite. Expected local file: `../../../eshop-sut/backend/database.sqlite`. |
| Backend URL | `http://localhost:3000` |
| Expo/Metro URL | `http://localhost:8081` |
| Mobile API URL in app | `http://10.0.2.2:3000/api` from `frontend-mobile/App.js` |
| Build Command | Mobile build not required for manual Expo execution. Web/native production build was not run. |
| Run Command | Backend: `node server.js`; Mobile: `npx expo start` or `npm run start` from `frontend-mobile`. |

## Sources Reviewed

| Source | Purpose |
|---|---|
| `../../../eshop-sut/README.md` | FR-06 product detail, mobile app baseline, FR-21 GUI, FR-24 feedback requirements. |
| `../../../eshop-sut/api_specification.md` | Product detail endpoint `GET /api/products/:id`. |
| `../../../eshop-sut/setup_guide.md` | Expo startup prerequisites. |
| `../../../eshop-sut/backend/database.js` | Seed products. |
| `../../../eshop-sut/backend/server.js` | Product detail API behavior. |
| `../../../eshop-sut/frontend-mobile/App.js` | Mobile product detail implementation and API URL. |
| `feature-ui/ui-mobile-product-details.png` | Approved product detail UI screenshot. |

# Prerequisites

Required:

- Backend API running on `http://localhost:3000`.
- Expo Metro running for the mobile app.
- Expo Go device, Android emulator, iOS simulator, or equivalent mobile runtime.
- Backend reachable from the mobile runtime.
- Seed products available.
- Request editor/API client for API-domain cases.
- Optional React Native debugger or controlled test build for invalid state cases that cannot be typed through the mobile keyboard.

Verified:

- Backend port `3000` is listening.
- Expo/Metro port `8081` is listening.
- `http://localhost:8081` returned Expo manifest JSON.
- `GET /api/products` returned 5 seed products.
- `GET /api/products/1` returned `iPhone 15 Pro Max` with price `30000000`.
- `GET /api/products/4` returned `Tai nghe AirPods Pro 2` with price `"6000000"`.

Partially verified:

- Running Node services appear to use a sibling SUT checkout path, not the homework-local cloned SUT.
- Homework-local `../../../eshop-sut` has package manifests but no `node_modules` folders.
- Actual mobile UI interaction was not performed during environment preparation.

# Required Test Data

| Data | Status | Notes |
|---|---|---|
| Product ID `1` | Verified | `iPhone 15 Pro Max`; numeric price. |
| Product ID `2` | Available | `Samsung Galaxy S24 Ultra`; API may return price as string because even IDs are converted in backend. |
| Product ID `4` | Verified | `Tai nghe AirPods Pro 2`; matches supplied screenshot subject. |
| Missing product ID | Available | Use `99999999`. |
| Malformed product ID | Available | Use `abc`. |
| Quantity values | Prepared | Valid: `1`, `2`, `999999`; invalid: empty, spaces, `0`, `-1`, `1.5`, `abc`, null/missing, unexpected type. |

No seed data was modified during environment preparation.

# Environment Variables

| Variable | Status | Notes |
|---|---|---|
| Mobile API URL | Hard-coded | `API_URL = "http://10.0.2.2:3000/api"` in `frontend-mobile/App.js`. This is suitable for Android emulator host access. |
| Backend env vars | Not required by visible setup | Backend uses hard-coded defaults in `server.js`. |
| Expo env vars | Not required by visible setup | No `.env` requirement found in reviewed files. |

# Services Started

No new service was started during this preparation step.

Observed running services:

| Service | URL / Port | Status | Notes |
|---|---|---|---|
| Backend API | `http://localhost:3000` | Running | Product endpoints reachable. |
| Expo Metro | `http://localhost:8081` | Running | Manifest JSON returned. |
| Admin/User web frontends | `5174`, `5173` | Running, not required | Not part of FR-21 mobile execution. |

# Verification Checklist

| Item | Status | Notes |
|---|---|---|
| Project documentation reviewed | Verified | README, API spec, setup guide, backend, and mobile app source reviewed. |
| Dependencies installed | Partially verified | Running sibling SUT has dependencies; homework-local SUT clone lacks `node_modules`. |
| Build succeeds | Not verified | No mobile build was run; Expo manual execution does not require production build. |
| Application starts correctly | Partially verified | Backend and Metro are running; mobile UI was not opened on emulator/device during preparation. |
| Database initialized | Verified | Seed products returned from backend API. |
| Required seed/test data exists | Verified | Product IDs `1`, `2`, and `4` are available. |
| Required configuration files exist | Verified | `package.json`, `app.json`, and source files are present. |
| Environment variables configured | Not applicable | Visible code uses hard-coded API URL. |
| Required services are running | Partially verified | Backend and Metro are running; emulator/device runtime is not verified. |
| API endpoints are reachable | Verified | Product list and product detail endpoints returned data. |
| FR-21 feature is accessible | Partially verified | Screenshot and source confirm product detail screen; runtime UI access still requires emulator/device. |
| Clean state before testing | Verified for product seed data | No product/cart state was modified during preparation. |

# Blocking Issues

| Issue | Impact | Handling |
|---|---|---|
| No confirmed emulator/Expo Go interactive session from this environment. | Mobile UI test execution may be blocked or require assessment instead of live UI execution. | Record UI execution as Blocked if no runtime is available during execution. |
| Homework-local SUT clone has no `node_modules`. | Cannot independently start local clone without installing dependencies. | Use already-running SUT services or document dependency gap. |
| Running services appear to come from sibling SUT checkout path. | Runtime may not exactly match homework-local clone files. | Record observed URLs and source path mismatch. |
| `frontend-mobile/App.js` has pre-existing uncommitted changes in nested SUT status. | SUT working tree is not clean. | Do not modify or revert it. |
| Mobile API URL uses `10.0.2.2`. | Works for Android emulator but may not work for physical device or browser without network adjustment. | Use Android emulator or update runtime networking outside this artifact only if explicitly approved. |
| No separate FR-21 evidence artifact retained. | Screenshots/log files should not be stored as separate FR-21 artifacts. | Use textual actual results and mark evidence as `N/A - no evidence retained`. |

# Assumptions

- ASSUMPTION: Existing running backend and Expo Metro are the intended SUT runtime.
- ASSUMPTION: Product detail execution can be done on an Android emulator because the app uses `10.0.2.2` for backend access.
- ASSUMPTION: API-domain cases can be executed without a mobile emulator because they verify the documented product detail endpoint directly.
- ASSUMPTION: UI-domain cases must be marked Blocked if no interactive mobile runtime is available.
