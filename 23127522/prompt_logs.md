# Prompt Logs - HW02-AI Domain Testing

Student name: Ong Khánh Vinh  
Student ID: 23127522  
Class: 23KTPM1  
Assignment: HW02-AI - Domain Testing on EShop  
AI tool used: OpenAI Codex / ChatGPT in IDE  
Timezone: Asia/Saigon, UTC+07:00  

## Timestamp Note

The exact chat timestamp for each user message is not exposed inside this Codex workspace. The log below preserves the chronological order of the interaction and uses the available session dates, file timestamps, and Git commit timestamps as anchors. Times marked as "session order" are reconstructed from the conversation order rather than from a raw chat export.

## Chronological Prompt Log

| No. | Date and time | Prompt summary | AI/Codex output summary | Evidence / files |
| ---: | --- | --- | --- | --- |
| 1 | 2026-07-07, session order | Translate `2026.HW02.Domain Testing_En.md` into Vietnamese and save as `_vi.md`. | Created a Vietnamese assignment reference for understanding HW02 requirements. | `2026.HW02.Domain Testing_vi.md` |
| 2 | 2026-07-07, session order | Ask what should be done next for selected tasks: FR04, FR09, FR17, FR22. | Explained the homework workflow: preparation, Domain Testing, BVA, test cases, manual/API execution, bug reporting, and final documentation. | Conversation guidance |
| 3 | 2026-07-07, session order | Read `setup_guide.md` and create FR04 Domain Testing preparation according to HW section 6. | Read setup/source context and created FR04 preparation content. | `FR04/FR04 Preparation.md` |
| 4 | 2026-07-07, session order | Create an FR04 folder containing FR04 Preparation and FR04 Test Cases for testing. | Created FR04 deliverables with frontend/backend/manual test plan structure. | `FR04/FR04 Preparation.md`, `FR04/FR04 Test Cases.md` |
| 5 | 2026-07-07, session order | Ask whether manual testing should now be performed using the test case list. | Explained how to execute test cases, record Passed/Failed, actual result, evidence, and bug ID. | Conversation guidance |
| 6 | 2026-07-07, session order | Ask what `TBD` means. | Explained that `TBD` means "To Be Determined" and should be filled after execution or environment confirmation. | Conversation guidance |
| 7 | 2026-07-07, session order | Report FR04-DT-001 behavior: valid-looking data rejected by phone validation alert. | Interpreted the result as a failed test / possible spec mismatch and advised recording actual UI behavior. | `FR04/FR04 Test Cases.md` |
| 8 | 2026-07-07, session order | Record FR04-DT-001 result into FR04 Test Cases. | Updated FR04 Test Cases with the observed phone-validation failure. | `FR04/FR04 Test Cases.md` |
| 9 | 2026-07-07, session order | Report FR04-DT-002 returned Unauthorized in backend. | Recorded FR04-DT-002 as passed because missing/invalid authentication was rejected. | `FR04/FR04 Test Cases.md` |
| 10 | 2026-07-07, session order | Report FR04-DT-003 returned Forbidden in backend. | Recorded authorization behavior as expected for forbidden access. | `FR04/FR04 Test Cases.md` |
| 11 | 2026-07-07, session order | Clarify that FR04 does not have Bearer in UI testing. | Clarified frontend vs backend testing: UI tests use logged-in session/localStorage; API tests use Bearer token. | Conversation guidance |
| 12 | 2026-07-07, session order | Ask how to test FR04-DT-004 if phone `0912345678` already fails in DT-001. | Suggested testing valid backend data through API or using UI-accepted current phone values to isolate other fields. | Conversation guidance |
| 13 | 2026-07-07, session order | Rewrite FR04-DT-004 with full API URL and example payload. | Updated the FR04 test case with explicit backend request steps and example body. | `FR04/FR04 Test Cases.md` |
| 14 | 2026-07-07, session order | Rewrite FR04 test cases for both frontend and backend to detect bugs better. | Expanded FR04 test cases into FE and BE coverage, including validation, authorization, and data-type checks. | `FR04/FR04 Test Cases.md` |
| 15 | 2026-07-07, session order | Ask for URL to open the profile page in FR04-FE-001. | Provided the frontend profile URL and login prerequisite. | Conversation guidance |
| 16 | 2026-07-07, session order | Provide FR04 frontend manual results for 11 cases. | Updated FR04 frontend results, including passed UI access/email cases and failed whitespace/name/address issues. | `FR04/FR04 Test Cases.md` |
| 17 | 2026-07-07, session order | Provide FR04 backend manual results for multiple BE cases. | Updated FR04 backend results, including validation bugs and role escalation issue. | `FR04/FR04 Test Cases.md` |
| 18 | 2026-07-07, session order | Ask whether enough information exists to write an Agent Skill for Domain Testing. | Confirmed enough information existed and proposed a reusable Domain Testing/BVA skill. | Conversation guidance |
| 19 | 2026-07-07, session order | Specify Agent Skill should be under `AgentSkills` and combine all four features. | Created the reusable `domain-testing-bva` skill with templates and references. | `AgentSkills/domain-testing-bva/` |
| 20 | 2026-07-07, session order | Ask how to use the Agent Skill. | Explained how to invoke `$domain-testing-bva` and what files it generates. | Conversation guidance |
| 21 | 2026-07-07, session order | Use `$domain-testing-bva` for FR09 and create preparation/test cases. | Read README/API/source context and generated FR09 Preparation and Test Cases. | `FR09/FR09 Preparation.md`, `FR09/FR09 Test Cases.md` |
| 22 | 2026-07-07, session order | Ask whether automation can test backend/frontend based on FR09 plan. | Explained backend automation is feasible first and frontend automation is possible later with browser tooling. | Conversation guidance |
| 23 | 2026-07-07, session order | Create FR09 automation script and save it in FR09. | Created FR09 backend automation script. | `FR09/fr09-be-automation.mjs` |
| 24 | 2026-07-07, session order | Ask what `.mjs` means. | Explained `.mjs` is an ES Module JavaScript file for Node.js. | Conversation guidance |
| 25 | 2026-07-07, session order | Ask whether a Bearer token should be provided for running automation. | Explained how to provide token/environment variables for API automation. | Conversation guidance |
| 26 | 2026-07-07, session order | Read `fr09-be-automation-report.md` and identify what should be reviewed. | Reviewed FR09 automation results and highlighted cases needing manual verification. | `FR09/fr09-be-automation-report.md` |
| 27 | 2026-07-07, session order | Provide FR09 frontend manual results and ask to record pass/fail, explain remaining cases, and continue testing. | Updated FR09 FE results and explained how to handle threshold/product setup cases. | `FR09/FR09 Test Cases.md` |
| 28 | 2026-07-07, session order | Provide remaining FR09 manual results for cases 08, 09, 11, 12. | Recorded pass/fail outcomes, including min-order equality failure and editable total manipulation. | `FR09/FR09 Test Cases.md` |
| 29 | 2026-07-07, session order | Ask if FR09 backend requires Bearer token. | Explained which endpoints require token and which coupon application behavior may rely on user identity. | Conversation guidance |
| 30 | 2026-07-07, session order | Ask whether any FR09 backend points need manual retesting. | Identified cases worth manually retesting despite automation, especially surprising failures and auth-dependent behavior. | Conversation guidance |
| 31 | 2026-07-07, session order | Update Agent Skill so it can generate automation scripts from existing Markdown test cases. | Added automation-from-test-cases workflow and template references to the skill. | `AgentSkills/domain-testing-bva/` |
| 32 | 2026-07-07, session order | Create FR04 automation and provide a test command. | Created FR04 backend automation script and report flow. | `FR04/fr04-be-automation.mjs`, `FR04/fr04-be-automation-report.md` |
| 33 | 2026-07-07, session order | Compare FR04 Test Cases with FR04 backend automation report. | Checked alignment between manual/Markdown results and automation report. | `FR04/FR04 Test Cases.md`, `FR04/fr04-be-automation-report.md` |
| 34 | 2026-07-07 20:33:04 | Commit completed Agent Skill, FR04, and FR09 work. | Committed major Agent Skill and FR04/FR09 deliverables. | Git commit `05e1864 Complete domain testing skill FR04 FR09` |
| 35 | 2026-07-07 20:38:04 | Create GitHub issues for screenshots under `bugs_screenshot`. | Uploaded/linked bug evidence and committed screenshots. | Git commit `7857ce3 Add bug screenshots for issue evidence` |
| 36 | 2026-07-07, session order | Ask how to use AgentSkills again. | Re-explained invocation and expected generated files. | Conversation guidance |
| 37 | 2026-07-07, session order | Use `$domain-testing-bva` for FR17 Coupon Management CRUD. | Generated FR17 Preparation and Test Cases with Domain Testing, BVA, FE/BE cases, bug template, AI gap analysis, and automation plan. | `FR17/FR17 Preparation.md`, `FR17/FR17 Test Cases.md` |
| 38 | 2026-07-07, session order | Ask why images in GitHub issues are 404. | Explained GitHub issue image/evidence hosting problem and how repository-hosted image paths avoid broken links. | Conversation guidance |
| 39 | 2026-07-07, session order | Use `$domain-testing-bva` for FR22. | Generated FR22 Preparation and Test Cases before later scope correction. | `FR22/FR22 Preparation.md`, `FR22/FR22 Test Cases.md` |
| 40 | 2026-07-07, session order | Record FR09 backend automation results into FR09 Test Cases. | Copied FR09 automation outcomes into the test case table. | `FR09/FR09 Test Cases.md` |
| 41 | 2026-07-07, session order | Correct FR09-BE-021 because `coupon_id: 99999` returns 401. | Adjusted the expected/actual interpretation for FR09-BE-021. | `FR09/FR09 Test Cases.md` |
| 42 | 2026-07-07 23:47:30 | Deploy latest FR09 bug screenshots and cleanup folder structure. | Updated FR09 evidence and committed automation/evidence changes. | Git commit `e3fc3a0 Update FR09 automation evidence` |
| 43 | 2026-07-07 23:56:31 | Commit FR17 and FR22 preparation/test cases. | Added FR17 and FR22 domain testing documents to the branch. | Git commit `1c1e4d9 Add FR17 and FR22 domain testing docs` |
| 44 | 2026-07-08, session order | Provide FR17 frontend manual results and ask to work inside `23127522`. | Updated FR17 FE results and bug mappings. | `FR17/FR17 Test Cases.md` |
| 45 | 2026-07-08, session order | Use Agent Skill to create FR17 automation script. | Created FR17 backend automation and report. | `FR17/fr17-be-automation.mjs`, `FR17/fr17-be-automation-report.md` |
| 46 | 2026-07-08, session order | Check whether FR09 API bugs were created as GitHub issues and recreate if missing. | Checked and created or corrected issue records for FR09 API bugs. | GitHub Issues, `bugs_screenshot/FR09/` |
| 47 | 2026-07-08, session order | Report GitHub issue title format should be `[FRXX][API] ...`. | Updated issue title/body format to match required convention. | GitHub Issues |
| 48 | 2026-07-08, session order | Ask how to manually test FR17 when token is missing. | Explained how to obtain a valid token from login/localStorage/API response. | Conversation guidance |
| 49 | 2026-07-08, session order | Ask how to obtain a valid token. | Provided token retrieval options: browser localStorage and API login response. | Conversation guidance |
| 50 | 2026-07-08, session order | Use Agent Skill with FR22 to create automation.mjs. | Created FR22 automation script/report. | `FR22/fr22-automation.mjs`, `FR22/fr22-automation-report.md` |
| 51 | 2026-07-08, session order | Create new FR17 GitHub issues with screenshots using `[FRXX][API/UI] ...` format. | Created FR17 bug issues with screenshot evidence. | GitHub Issues, `bugs_screenshot/FR17/` |
| 52 | 2026-07-08, session order | Ask why FR22 generated backend cases if the task only needs UI/mobile testing. | Explained that the initial scope was too broad and should be corrected to mobile-only. | Conversation guidance |
| 53 | 2026-07-08, session order | Revise FR22 Preparation and Test Cases to mobile-only, not web/backend. | Rewrote FR22 documents for mobile-only scope. | `FR22/FR22 Preparation.md`, `FR22/FR22 Test Cases.md` |
| 54 | 2026-07-08, session order | Read HW and identify what final documents are still needed. | Listed missing final documents: README, Main Report, Bug Report, AI Audit Report, AI Critique, Git Commit Log, PDFs. | Conversation guidance |
| 55 | 2026-07-08, session order | Create README and account for missing Agent Skill demo video with -5 points. | Created README with self-assessment, summary, folder structure, and final packaging notes. | `README.md` |
| 56 | 2026-07-08, session order | Troubleshoot Expo web fail-to-fetch / connection timeout while testing mobile UI. | Diagnosed API URL/network mismatch and adjusted guidance/config for Expo web UI testing. | Conversation guidance, source edits if applicable |
| 57 | 2026-07-08, session order | Provide FR22 mobile manual results and ask to update pass/fail plus explain unknown cases. | Updated FR22 Test Cases with manual results and explained remaining cases. | `FR22/FR22 Test Cases.md` |
| 58 | 2026-07-08 01:52:44 | Add FR17 automation evidence. | Committed FR17 automation/report and evidence updates. | Git commit `bf3647d Add FR17 automation evidence` |
| 59 | 2026-07-08 02:59:59 | Update FR22 evidence, commit, and report issues. | Committed FR22 mobile testing evidence and issue formatting updates. | Git commit `b8a4567 Add FR22 mobile testing evidence` |
| 60 | 2026-07-08, session order | Check FR04, FR09, FR17, FR22 and translate any remaining Vietnamese into English. | Rewrote FR04 and FR09 preparation/test case documents in English and identified remaining raw Vietnamese backend messages in report output. | `FR04/`, `FR09/` |
| 61 | 2026-07-08, session order | Read HW and source tree to identify what should be done next. | Reviewed HW requirements and folder tree, then recommended final documents and packaging steps. | Conversation guidance |
| 62 | 2026-07-08 03:16:35 | Commit final English homework documents to GitHub. | Committed final English document cleanup. | Git commit `db7358e Finalize English homework documents` |
| 63 | 2026-07-08 03:16:52 | Create git log and commit it. | Generated `Git Commit Log.txt`, committed it, and pushed branch `23127522`. | Git commit `820c815 Add final git commit log`, `Git Commit Log.txt` |
| 64 | 2026-07-08 03:20:37 | Read AI Audit Report, fill missing fields, summarize prompts, and create detailed `prompt_logs.md`. | Filled a new AI Audit Report docx version and created this prompt log. | `[AI-02] - FIT@HCMUS - AI Audit Report_En_filled.docx`, `prompt_logs.md` |

## Prompt Categories Summary

| Category | Main prompts covered | Resulting artifacts |
| --- | --- | --- |
| Requirement understanding | Translation, HW reading, setup guide reading, final source tree check | Vietnamese/English requirement understanding, README planning |
| Domain Testing and BVA | FR04, FR09, FR17, FR22 preparation and test generation | `FR04/`, `FR09/`, `FR17/`, `FR22/` preparation and test case Markdown |
| Manual execution recording | User-provided pass/fail results for FR04, FR09, FR17, FR22 | Updated test case tables and bug mappings |
| Automation | FR04, FR09, FR17 backend scripts; FR22 mobile/source-inspection script | `.mjs` automation scripts and automation reports |
| Agent Skill | Create and extend `domain-testing-bva` skill | `AgentSkills/domain-testing-bva/` |
| Bug reporting | GitHub issue creation, issue format correction, screenshot evidence | GitHub Issues and `bugs_screenshot/` |
| Final submission | README, English cleanup, git log, final commits/push | `README.md`, `Git Commit Log.txt`, pushed branch `23127522` |
| AI audit | Fill AI Audit Report and produce prompt logs | Filled `.docx` audit report and this Markdown log |

## Human Review Notes

- AI output was not accepted blindly. The student manually executed UI/API cases and reported observed behavior.
- Several AI-generated assumptions were corrected: FR22 was narrowed to mobile-only, FR17 update/edit support was verified against actual implementation, and FR09-BE-021 was corrected after real backend response differed from the automation assumption.
- GitHub issue evidence and screenshot paths were iterated after broken-image and formatting problems were found.
- The Agent Skill was useful for repeatable structure, but final correctness depended on source reading, manual testing, automation reports, and student review.
