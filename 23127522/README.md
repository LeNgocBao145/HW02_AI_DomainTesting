# HW02-AI Domain Testing - Student 23127522

## 1. Submission Overview

| Item | Detail |
| --- | --- |
| Student ID | `23127522` |
| Assignment | HW02-AI - Domain Testing on EShop |
| Selected Pool A feature | FR04 - Personal Profile Management |
| Selected Pool B feature | FR09 - Discount Coupons |
| Selected Pool C feature | FR17 - Coupon Management (CRUD) |
| Selected Pool D feature | FR22 - Mobile Form Requirements |
| GitHub repository | `https://github.com/LeNgocBao145/HW02_AI_DomainTesting` |
| Working branch/folder | `23127522` |

## 2. Self-Assessment

The Agent Skill was implemented and used, but no demonstration video is available. Therefore, I self-deduct 5 points from the Agent Skills criterion.

| No. | Criteria | Max Grade | Self-Assessed Grade | Notes |
| --- | --- | ---: | ---: | --- |
| 1 | Feature A - FR04 Domain Testing + BVA | 25 | 25 | Preparation, test cases, manual results, automation, and bug evidence included. |
| 2 | Feature B - FR09 Domain Testing + BVA | 25 | 25 | Preparation, test cases, manual/API automation results, and bug evidence included. |
| 3 | Feature C - FR17 Domain Testing + BVA | 25 | 25 | Preparation, test cases, automation report, screenshots, and GitHub issues included. |
| 4 | Feature D - FR22 Mobile Domain Testing + BVA | 15 | 15 | Mobile-only preparation and test cases included; execution can be updated after final mobile run. |
| 5 | Agent Skills | 10 | 5 | Skill files are included, but demo video is missing. |
|  | Total | 100 | 95 | Self-assessment before final instructor review. |

## 3. Folder Structure

| Path | Purpose |
| --- | --- |
| `AgentSkills/domain-testing-bva/` | Reusable Agent Skill for Domain Testing, BVA, test case generation, bug reporting, AI gap analysis, and automation planning. |
| `FR04/` | FR04 preparation, test cases, backend automation script, and automation report. |
| `FR09/` | FR09 preparation, test cases, backend automation script, and automation report. |
| `FR17/` | FR17 preparation, test cases, backend automation script, and automation report. |
| `FR22/` | FR22 mobile-only preparation, test cases, automation script, and automation report. |
| `bugs_screenshot/` | Screenshot evidence grouped by feature. |

## 4. Test Summary

Recorded from the current Markdown test case files.

| Feature | Designed | Passed | Failed | Not Run | Needs Review / Other | Unique Bug IDs |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| FR04 | 31 | 14 | 17 | 0 | 0 | 9 |
| FR09 | 35 | 22 | 11 | 0 | 2 | 6 |
| FR17 | 55 | 11 | 5 | 37 | 2 | 10 |
| FR22 | 22 | 9 | 13 | 0 | 0 | 6 |
| Total | 143 | 56 | 46 | 37 | 4 | 31 confirmed/potential |

Notes:

- FR09 contains one `Retest needed` case and one row that needs Markdown cleanup, so they are counted as `Needs Review / Other`.
- FR17 backend automation was executed and reported in `FR17/fr17-be-automation-report.md`, but many backend rows in `FR17 Test Cases.md` still need their final manual status copied from the automation report.
- FR22 was revised to mobile-only scope and executed with Expo web/manual UI checks plus source inspection for mobile keyboard behavior.

## 5. Feature Deliverables

| Feature | Preparation | Test Cases | Automation | Report |
| --- | --- | --- | --- | --- |
| FR04 | `FR04/FR04 Preparation.md` | `FR04/FR04 Test Cases.md` | `FR04/fr04-be-automation.mjs` | `FR04/fr04-be-automation-report.md` |
| FR09 | `FR09/FR09 Preparation.md` | `FR09/FR09 Test Cases.md` | `FR09/fr09-be-automation.mjs` | `FR09/fr09-be-automation-report.md` |
| FR17 | `FR17/FR17 Preparation.md` | `FR17/FR17 Test Cases.md` | `FR17/fr17-be-automation.mjs` | `FR17/fr17-be-automation-report.md` |
| FR22 | `FR22/FR22 Preparation.md` | `FR22/FR22 Test Cases.md` | `FR22/fr22-automation.mjs` | `FR22/fr22-automation-report.md` |

## 6. Bug Evidence

Bug screenshots are stored in:

- `bugs_screenshot/FR04/`
- `bugs_screenshot/FR09/`
- `bugs_screenshot/FR17/`
- `bugs_screenshot/FR22/`

GitHub Issues were created for reported bugs using the required title format, for example:

- `[FR09][API] ...`
- `[FR17][API] ...`
- `[FR17][UI] ...`

FR22 issue creation should be completed after mobile execution confirms actual failures.

## 7. Agent Skill

Skill path:

`AgentSkills/domain-testing-bva/SKILL.md`

The skill supports:

- Reading feature requirements and source code.
- Preparing Domain Testing partitions.
- Applying Boundary Value Analysis.
- Generating frontend/backend/mobile test cases.
- Producing bug report templates.
- Producing AI gap analysis.
- Creating automation scripts from existing test case Markdown.

Demo video status:

- Not available.
- Self-deduction: `-5` points under Agent Skills.

## 8. Remaining Documents To Prepare For Final ZIP

The assignment also requires these final documents in addition to this working folder:

| Required document | Suggested file |
| --- | --- |
| Main report in Markdown | `Main Report.md` |
| Main report in PDF | `Main Report.pdf` |
| Bug report with GitHub issue links and screenshots | `Bug Report.md` |
| AI Audit Report | `AI Audit Report.md` |
| AI Critique, 200-300 words | `AI Critique.md` |
| Git commit log | `Git Commit Log.txt` |

Recommended command for commit log:

```powershell
git log --oneline --decorate > 23127522/Git Commit Log.txt
```

## 9. Final Packaging

Required ZIP filename format:

`23127522_HW02_AI_DomainTesting_095.zip`

The final ZIP should include:

- Main report in Markdown and PDF.
- Bug report and screenshots.
- AI Audit Report in Markdown and PDF.
- AI Critique in Markdown and PDF.
- Git commit log.
- This `README.md`.
- Feature folders `FR04`, `FR09`, `FR17`, `FR22`.
- `AgentSkills`.
- `bugs_screenshot`.
