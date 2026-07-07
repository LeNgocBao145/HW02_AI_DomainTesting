# [FR-02] Test Environment Preparation Report

Scope: FR-02 login and logout only.

Task type: test environment preparation. No FR-02 test cases were executed. No bug reports were generated.

Prepared on: 2026-07-07.

## Source Evidence

| Source | Evidence Used |
|---|---|
| `features/fr-02/spec.md` | Approved local FR-02 scope, workflow, inputs, outputs, and assumptions. |
| `features/fr-02/test_cases.md` | Existing FR-02 test cases and required test data placeholders. |
| `report.md` | SUT repository reference: `https://github.com/ttbhanh/eshop-sut`. |
| `../../../eshop-sut` | Local cloned SUT source tree under the homework root. |
| `../../../eshop-sut/setup_guide.md` | Local setup commands and service URLs. |
| `../../../eshop-sut/backend/database.js` | Local SQLite schema and seed data. |
| `../../../eshop-sut/backend/package.json` | Local backend dependencies. |
| `../../../eshop-sut/frontend-web/package.json` | Local user web frontend scripts and dependencies. |
| `../../../eshop-sut/frontend-admin/package.json` | Local admin frontend scripts and dependencies. |
| `https://github.com/ttbhanh/eshop-sut` | Remote SUT structure and default technology stack. |
| `https://raw.githubusercontent.com/ttbhanh/eshop-sut/main/setup_guide.md` | Setup commands and service URLs. |
| `https://raw.githubusercontent.com/ttbhanh/eshop-sut/main/backend/database.js` | SQLite schema and seed data. |
| `https://raw.githubusercontent.com/ttbhanh/eshop-sut/main/backend/package.json` | Backend dependencies. |
| `https://raw.githubusercontent.com/ttbhanh/eshop-sut/main/frontend-web/package.json` | User web frontend scripts and dependencies. |
| `https://raw.githubusercontent.com/ttbhanh/eshop-sut/main/frontend-admin/package.json` | Admin frontend scripts and dependencies. |

## Environment

| Item | Value |
|---|---|
| Operating System | Microsoft Windows 11 Home, version `10.0.26200`, 64-bit. |
| Runtime | Node.js `v22.17.0`, npm `10.9.2`, Git `2.47.0.windows.1`. |
| Framework | Backend: Node.js + Express + SQLite. Frontend Web/Admin: React + Vite + Tailwind CSS. |
| Browser | Google Chrome `150.0.7871.46`. |
| Database | SQLite, expected file `backend/database.sqlite` after running `node database.js`. |
| Build Command | User web/admin: `npm run build` from `frontend-web` and `frontend-admin`. Backend has no documented build command. |
| Run Command | Backend: `node server.js`; User web: `npm run dev`; Admin web: `npm run dev`. |
| Expected Backend URL | `http://localhost:3000`. |
| Expected User Web URL | `http://localhost:5173`. |
| Expected Admin Web URL | `http://localhost:5174`. |

## Prerequisites

| Prerequisite | Status | Notes |
|---|---|---|
| SUT source repository available | Verified | Local SUT clone exists at `../../../eshop-sut` and is at commit `85af3ba875c88283615e22cb108f13e2fccaf0e9`. |
| Local SUT working tree clean | Not clean | `../../../eshop-sut/frontend-mobile/App.js` has existing uncommitted changes. This was not modified during this task. |
| Node.js >= 18 | Verified | Local Node.js is `v22.17.0`. |
| npm installed | Verified | Local npm is `10.9.2`. |
| Git installed | Verified | Local Git is `2.47.0.windows.1`. |
| Browser installed | Verified | Chrome is installed and usable for manual web testing. |
| Backend dependencies installed in local clone | Not verified / missing | `../../../eshop-sut/backend/node_modules` is not present. Dependency installation was not run because it would modify the SUT folder outside `23127070`. |
| User frontend dependencies installed in local clone | Not verified / missing | `../../../eshop-sut/frontend-web/node_modules` is not present. |
| Admin frontend dependencies installed in local clone | Not verified / missing | `../../../eshop-sut/frontend-admin/node_modules` is not present. |
| Active backend dependencies installed | Partially verified | Backend process is running on port `3000`, which implies required runtime dependencies are available for the active instance. |
| Active user frontend dependencies installed | Partially verified | Vite user frontend is running on port `5173`, but its command line points to `C:\Users\LEGION 5\Downloads\ST\eshop-sut`, not `../../../eshop-sut`. |
| Active admin frontend dependencies installed | Partially verified | Vite admin frontend is running on port `5174`, but its command line points to `C:\Users\LEGION 5\Downloads\ST\eshop-sut`, not `../../../eshop-sut`. |
| Database initialized | Partially verified | `../../../eshop-sut/backend/database.sqlite` exists. Public backend endpoints returned seeded products and categories from the active service. User/admin account rows were not directly verified to avoid executing login test cases. |
| Request editor available | Assumption | Several FR-02 test cases require browser developer tools, a proxy, or equivalent request editor for null, omitted, unexpected type, and session-tampering checks. |
| Clean test state | Not verified | Database reset was not performed because reset would modify the SUT database outside `23127070`. Run `node database.js` in the backend before manual execution if reset is allowed. |

## Required Test Data

| Test Data Placeholder | Prepared Value | Status | Notes |
|---|---|---|---|
| `<valid_user_username>` | `test@eshop.com` | Assumption | Local approved FR-02 uses `Username`; SUT requirements and seed data use email. Use this value as the login identifier unless the UI requires another username. |
| `<valid_user_password>` | `Test1234!` | Assumption | Seeded in local `../../../eshop-sut/backend/database.js`. Not verified by login during this task. |
| `<unknown_username>` | `unknown-fr02@example.com` | Ready | Must not exist in the seeded database. |
| `<wrong_user_password>` | `Wrong123!` | Ready | Non-empty wrong password for `<valid_user_username>`. |
| `<valid_admin_email>` | `admin@eshop.com` | Assumption | Seeded in local `../../../eshop-sut/backend/database.js`. |
| `<valid_admin_password>` | `Admin123!` | Assumption | Seeded in local `../../../eshop-sut/backend/database.js`. The local setup guide also mentions `admin123`, creating a documentation conflict. Prefer `Admin123!` because it is the seed value. |
| `<unknown_admin_email>` | `unknown-admin-fr02@example.com` | Ready | Must not exist in the seeded database. |
| `<wrong_admin_password>` | `WrongAdmin123!` | Ready | Non-empty wrong password for `<valid_admin_email>`. |
| `<valid_non_admin_email>` | `test@eshop.com` | Assumption | Seeded user account with role `user` in local `../../../eshop-sut/backend/database.js`. |
| `<valid_non_admin_password>` | `Test1234!` | Assumption | Seeded user password in local `../../../eshop-sut/backend/database.js`. |
| `<request_editor>` | Chrome DevTools or equivalent proxy | Required | Needed for non-UI domains. Tool choice must be confirmed before executing those cases. |

## Environment Variables

| Variable | Status | Notes |
|---|---|---|
| `.env` file | Not found in local clone | No `.env` file was found or required for FR-02 setup in `../../../eshop-sut`. |
| Backend port | Documented | Local `backend/server.js` uses port `3000`. |
| JWT secret | Hard-coded in local source | Local `backend/server.js` defines a hard-coded secret. No environment variable is documented. |
| Frontend API base URL | Not verified | Running frontend reachability was verified by HTTP response only. API base URL was not modified. |

## Services Started

| Service | Expected URL | Status | Evidence | Notes |
|---|---|---|---|---|
| Backend API | `http://localhost:3000` | Running | Port `3000` is listening; `GET /api/products` returned HTTP `200`; seeded products detected. | Service was already running before this task. It was not started or restarted here. |
| User Web Frontend | `http://localhost:5173` | Running | Port `5173` is listening; root URL returned HTTP `200`. | Vite process command line points to `C:\Users\LEGION 5\Downloads\ST\eshop-sut\frontend-web`, not the local clone at `../../../eshop-sut/frontend-web`. |
| Admin Web Frontend | `http://localhost:5174` | Running | Port `5174` is listening; root URL returned HTTP `200`. | Vite process command line points to `C:\Users\LEGION 5\Downloads\ST\eshop-sut\frontend-admin`, not the local clone at `../../../eshop-sut/frontend-admin`. |
| SQLite database | Embedded in backend | Partially verified | `GET /api/products` returned 5 seeded products; `GET /api/categories` returned 3 seeded categories. | User/admin credential rows were not verified by login to avoid executing FR-02 test cases. |

## Verification Checklist

| Item | Status | Notes |
|---|---|---|
| Reviewed local project documentation | Verified | Reviewed `README.md`, `report.md`, `features/fr-02/spec.md`, and `features/fr-02/test_cases.md`. |
| Reviewed local repository structure | Verified | `23127070` contains homework artifacts. `../../../eshop-sut` contains the cloned SUT source tree. |
| Reviewed referenced SUT documentation | Verified | Local and remote setup guide/package files/database seed were inspected. |
| Dependencies are installed | Partial | Active services imply dependencies exist for the running instance, but the local clone under `../../../eshop-sut` has no `node_modules` folders for backend, user web, or admin web. |
| Build succeeds | Not verified | Build commands were not run because dependency installation/build output would modify the SUT folder outside `23127070`. |
| Application starts correctly | Verified for running instance | Backend, user web, and admin web are already running and reachable on expected ports. |
| Database is initialized | Partially verified | Products and categories seed data are present via read-only API checks. User/admin credentials are assumed from seed code. |
| Required seed/test data exists | Partially verified | Product/category seed data verified. Login credentials are documented in seed code but not verified by login. |
| Required configuration files exist | Verified / minimal | Local SUT has `package.json`, `server.js`, `database.js`, and `setup_guide.md`. No `.env` file is documented for FR-02. |
| Environment variables are configured | Not applicable / not verified | No environment-variable-based config is documented for FR-02. |
| Required services are running | Verified | Backend `3000`, user web `5173`, and admin web `5174` are listening and reachable. |
| API endpoints are reachable | Verified | `GET /api/products` and `GET /api/categories` returned HTTP `200`. FR-02 login/logout endpoints were not called. |
| User login UI is accessible | Partially verified | User web root returned HTTP `200`. The login page itself was not navigated or tested. |
| Admin login UI is accessible | Partially verified | Admin web root returned HTTP `200`. The login page itself was not navigated or tested. |
| Known clean state before testing | Not verified | Database reset was not performed. Existing login attempt counters, lockout fields, or session state may exist. |
| FR-02 test cases are ready for manual execution | Partially verified | `features/fr-02/test_cases.md` contains 38 test cases with `Actual Result = Not Run`, `Status = Not Run`, and `Bug ID = N/A`. |
| No FR-02 test cases executed | Verified | Only read-only public endpoint checks were performed. No login/logout action was executed. |
| No bug reports generated | Verified | `features/fr-02/bugs.md` was not modified. |

## Blocking Issues

| ID | Issue | Impact | Required Resolution |
|---|---|---|---|
| ENV-FR02-001 | Local SUT clone exists outside `23127070` at `../../../eshop-sut`. | Preparing it with `npm install`, `npm run build`, or `node database.js` would modify files outside the allowed deliverable folder. | Confirm whether modifying `../../../eshop-sut` is allowed for environment preparation. |
| ENV-FR02-002 | Active frontend services appear to use `C:\Users\LEGION 5\Downloads\ST\eshop-sut`, not `../../../eshop-sut`. | Manual testing may run against a different clone than the one inspected under the homework root. | Stop/restart services from the intended clone, or explicitly accept the currently running clone as the SUT. |
| ENV-FR02-003 | Local clone dependencies are not installed. | The local clone cannot be built or started deterministically until `npm install` is run in backend, user web, and admin web folders. | Run `npm install` in required local SUT folders if modifying `../../../eshop-sut` is approved. |
| ENV-FR02-004 | Clean database state is not verified. | Login attempt counters, lockout values, sessions, carts, or prior manual data may affect FR-02 execution. | Run `node database.js` from the intended backend before testing if reset is approved. |
| ENV-FR02-005 | Admin password documentation conflict exists. | Manual testers may use the wrong admin password. | Use `Admin123!` as the primary value because it is seeded in `backend/database.js`; verify during test execution. |
| ENV-FR02-006 | Local approved FR-02 scope differs from remote SUT requirements. | Local approved spec excludes account lockout and names the user input `Username`; remote SUT requirement says user enters Email and Password and includes lockout. | Execute only against the approved local FR-02 test cases unless the spec is updated. Treat login identifier mapping as an assumption. |
| ENV-FR02-007 | Non-UI/session manipulation tooling is not selected. | Null/omitted/unexpected-type/session-tampering test cases cannot be executed reliably. | Select Chrome DevTools, a proxy, or another request editor before executing those cases. |

## Assumptions

| ID | Assumption |
|---|---|
| ENV-FR02-ASM-001 | The running services on ports `3000`, `5173`, and `5174` are acceptable for FR-02 manual testing even though the active frontend processes currently point to a different clone path than `../../../eshop-sut`. |
| ENV-FR02-ASM-002 | The seeded user account `test@eshop.com` / `Test1234!` can be used for `<valid_user_username>` / `<valid_user_password>` even though the approved local spec labels the field `Username`. |
| ENV-FR02-ASM-003 | The seeded admin account `admin@eshop.com` / `Admin123!` can be used for `<valid_admin_email>` / `<valid_admin_password>`. |
| ENV-FR02-ASM-004 | Unknown credentials listed in this report do not exist in the seeded database. |
| ENV-FR02-ASM-005 | Public endpoint checks do not count as executing FR-02 login/logout test cases. |
| ENV-FR02-ASM-006 | Manual testers will reset the database or confirm clean state before executing FR-02 if deterministic lockout/session behavior is required. |
| ENV-FR02-ASM-007 | Existing uncommitted changes in `../../../eshop-sut/frontend-mobile/App.js` are unrelated to FR-02 web login/logout preparation. |

## Readiness Decision

| Area | Decision | Rationale |
|---|---|---|
| Basic service availability | Ready | Backend, user web, and admin web are running and reachable. |
| Deterministic FR-02 execution | Not fully ready | Local clone dependencies are missing, active services point partly to another clone, and clean DB state was not reset. |
| Manual test execution start | Conditional | Start manual execution only after resolving or accepting `ENV-FR02-001` through `ENV-FR02-007`. |
