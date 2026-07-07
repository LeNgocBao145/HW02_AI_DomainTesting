# AI Audit Report - HW02-AI Domain Testing on EShop

Faculty of Information Technology (FIT) - Ho Chi Minh City University of Science (HCMUS)  
Course: CS423 / CSC13003 - Software Testing  
Student: Ong Khánh Vinh  
Student ID: 23127522  
Class / Cohort: 23KTPM1  
Assignment: HW02-AI - Domain Testing on EShop  
Assignment date: 2026-07-07 to 2026-07-08  
AI tool used: OpenAI Codex / ChatGPT in IDE  

## 1. Student Information

| Field | Value |
| --- | --- |
| Student name (printed) | Ong Khánh Vinh |
| Student ID | 23127522 |
| Class / Cohort | 23KTPM1 |
| Assignment ID | HW02-AI - Domain Testing on EShop |
| Assignment date | 2026-07-07 to 2026-07-08 |
| AI tool(s) used | OpenAI Codex / ChatGPT in IDE |
| AI assistance used? | Yes |

## 2. Instructions Compliance

This audit summarizes the main prompts and AI-generated artifacts used in the assignment. Prompt wording is summarized here for readability. A detailed chronological prompt log is provided separately in `prompt_logs.md`. All generated outputs were reviewed and corrected by the student before submission.

## 3. Audit Table - One Row Per Artifact

| Artifact | Prompt + Tool | AI Output | Verdict | Reasoning | Student Fix |
| --- | --- | --- | --- | --- | --- |
| Artifact #1 - Homework translation and requirement reading | Tool: OpenAI Codex / ChatGPT in IDE. Time: 2026-07-07. Prompt summary: Translate the HW02 Domain Testing assignment into Vietnamese and read the requirement to identify required deliverables. | Created a Vietnamese assignment reference and extracted the required deliverables: Domain Testing, BVA, AI gap analysis, bug reporting, Agent Skill, AI audit, critique, commit log, README, and final ZIP. | INCOMPLETE | The translation helped understanding, but later review found encoding/mojibake risk in the Vietnamese copy. Human review was required to rely on the English source for final deliverable checks. This follows the HW02 human-review rule and ISTQB emphasis on reviewed test documentation. | Used the English HW file as the authoritative source and documented the final required documents in README. |
| Artifact #2 - FR04 Domain Testing preparation and test cases | Tool: OpenAI Codex / ChatGPT in IDE. Time: 2026-07-07. Prompt summary: Use the domain-testing workflow for FR04 Personal Profile Management and create preparation plus frontend/backend test cases. | Generated FR04 Preparation and FR04 Test Cases with equivalence classes, BVA, frontend cases, backend API cases, expected results, actual results, bug mappings, and AI gap notes. | INCOMPLETE | The first version needed human correction after manual execution showed phone-rule mismatch and missing server-side validation. ISTQB FL black-box techniques require deriving tests from the specification and then reconciling them against observed behavior. | Updated FR04 cases with manual results, backend automation results, and confirmed bug IDs for validation and authorization gaps. |
| Artifact #3 - FR04 backend automation | Tool: OpenAI Codex / ChatGPT in IDE. Time: 2026-07-07. Prompt summary: Create backend automation for FR04 so API behavior can be checked against the Markdown test plan. | Created `fr04-be-automation.mjs` and `fr04-be-automation-report.md`. The report identified server-side acceptance of invalid name, phone, address, role, and data-type inputs. | VALID | The script directly exercised API partitions and boundary values, which aligns with ISTQB FL test implementation/execution activities and BVA. Results were manually checked against FR04 Test Cases. | Kept the automation report as supporting evidence and reflected its findings in the test case document. |
| Artifact #4 - Reusable Agent Skill for Domain Testing and BVA | Tool: OpenAI Codex / ChatGPT in IDE. Time: 2026-07-07. Prompt summary: Build an AgentSkills/domain-testing-bva skill covering all four selected features and later extend it to generate automation from Markdown test cases. | Created `SKILL.md`, workflow references, templates, automation reference, and assets for preparation, test cases, AI gap analysis, bug reporting, and backend automation. | INCOMPLETE | The skill was useful for repeatable structure, but it still required human steering for feature-specific scope, token/auth setup, and correcting generated cases. This matches the HW02 AI-first but human-reviewed requirement. | Used the skill for FR09, FR17, and FR22; documented no demo video and self-deducted 5 points in README. |
| Artifact #5 - FR09 Discount Coupons preparation and test cases | Tool: OpenAI Codex / ChatGPT in IDE. Time: 2026-07-07. Prompt summary: Use `$domain-testing-bva` for FR09 Discount Coupons, read README/API/source, then create preparation and test cases. | Generated FR09 Preparation and Test Cases covering coupon code domain, active/expired state, min order boundaries, percent/fixed discount, usage limit, frontend behavior, backend behavior, bug template, AI gap analysis, and automation plan. | INCOMPLETE | Human execution found additional issues: editable total manipulation, min-order equality behavior, and incorrect backend discount computation. These required test case updates beyond the initial AI output. | Updated FR09 Test Cases with manual and automation results, and corrected FR09-BE-021 after discovering `coupon_id=99999` returned 401. |
| Artifact #6 - FR09 backend automation and issue evidence | Tool: OpenAI Codex / ChatGPT in IDE. Time: 2026-07-07 to 2026-07-08. Prompt summary: Create FR09 backend automation, read the report, decide what needed manual retest, and prepare bug evidence/issues. | Created `fr09-be-automation.mjs` and report, copied automation results into test cases, added screenshots, and prepared GitHub issue evidence for API/UI coupon bugs. | INCOMPLETE | The automation was valuable but one test expectation was later corrected by the student. This demonstrates why AI-generated automation must be audited against actual API responses and authorization rules. | Adjusted the FR09 test result for the invalid coupon_id case and kept evidence screenshots under `bugs_screenshot/FR09`. |
| Artifact #7 - FR17 Coupon Management CRUD preparation, test cases, and automation | Tool: OpenAI Codex / ChatGPT in IDE. Time: 2026-07-07 to 2026-07-08. Prompt summary: Use `$domain-testing-bva` for FR17 Coupon Management CRUD and generate preparation, test cases, and automation. | Generated FR17 Preparation, FR17 Test Cases, `fr17-be-automation.mjs`, and `fr17-be-automation-report.md`. Covered admin coupon create/delete/update expectations, validation boundaries, role authorization, and malformed input. | INCOMPLETE | Manual UI review showed missing edit/update capability and weak validation. Automation also found missing backend validation. AI initially over-assumed full CRUD availability, so the student had to confirm actual implementation behavior. | Recorded failed UI cases, backend bugs, screenshots, and GitHub issues using `[FR17][API/UI]` title format. |
| Artifact #8 - FR22 Mobile feature scope correction and mobile test cases | Tool: OpenAI Codex / ChatGPT in IDE. Time: 2026-07-08. Prompt summary: Use `$domain-testing-bva` for FR22, then correct the scope to mobile-only and remove irrelevant web/backend cases. | Generated and revised FR22 Preparation and Test Cases to focus on mobile-only form requirements: keyboard behavior, required markers, masking, step indicators, inline error placement, profile validation, and quantity boundaries. | INCOMPLETE | The first generated plan included backend/web items even though the task was mobile-only. Human review corrected the scope, showing the importance of aligning AI output with the selected feature boundary. | Rewrote FR22 documents for mobile-only scope and updated manual results from Expo web/source inspection. |
| Artifact #9 - FR22 automation, mobile troubleshooting, and issues | Tool: OpenAI Codex / ChatGPT in IDE. Time: 2026-07-08. Prompt summary: Create FR22 automation, help fix Expo web fail-to-fetch configuration, record manual results, and report FR22 issues with screenshots. | Created `fr22-automation.mjs` and report, helped configure API URL for Expo web testing, updated FR22 Test Cases with pass/fail results, and created GitHub issues with evidence format. | INCOMPLETE | Expo web cannot fully verify native mobile keyboard behavior, so some checks relied on source inspection. This limitation was documented in the automation report and test evidence. | Separated manual UI observations from source-inspection evidence and added FR22 screenshots under `bugs_screenshot/FR22`. |
| Artifact #10 - Final documentation cleanup, README, commit log, and GitHub push | Tool: OpenAI Codex / ChatGPT in IDE. Time: 2026-07-08. Prompt summary: Check HW requirements/source tree, translate remaining Vietnamese to English, create README, generate git log, and push final commits. | Updated FR04/FR09 documents to English, finalized README summary, created `Git Commit Log.txt`, committed the final changes, and pushed branch `23127522` to GitHub. | VALID | This was a documentation and traceability task. It supports HW02 submission rules requiring README, self-assessment, test summary, and commit log. | Committed `db7358e` and `820c815`, then pushed `origin/23127522`. |

## 4. Summary of AI Accuracy

| Metric | Count | Percentage |
| --- | ---: | ---: |
| Total AI-generated artifacts audited | 10 | 100% |
| VALID, correct and accepted after review | 2 | 20% |
| INVALID, wrong and rejected | 0 | 0% |
| INCOMPLETE, acceptable after edits | 8 | 80% |

## 5. Conclusion - When should AI be used or not?

AI was most useful for creating structure: feature preparation, equivalence partitions, boundary values, test case tables, automation skeletons, and bug report templates. It also helped keep the four selected features consistent. However, AI was incomplete whenever the implementation behavior differed from the assumed specification. It over-assumed CRUD completeness for FR17, initially included non-mobile scope for FR22, and needed correction after manual/API execution for FR04 and FR09. My recommendation is to use AI as a disciplined testing assistant for drafting and coverage expansion, but not as the final authority. The tester must read the source, execute the cases, compare actual results, and revise the artifacts. In this homework, the strongest results came from combining AI-generated Domain Testing/BVA plans with manual observation, backend automation, screenshots, and GitHub issue reporting.

## 6. Mandatory Disclosure

Test cases, automation scripts, Agent Skill files, README summaries, and report drafts were initially generated or assisted by OpenAI Codex / ChatGPT in IDE. I reviewed and modified the FR04, FR09, FR17, and FR22 preparation documents, test cases, automation scripts, bug mappings, and summary sections. I added manual execution results, edge cases for invalid profile/coupon/quantity inputs, GitHub issue evidence, and final corrections. The detailed AI Audit Report is attached as Appendix A. I confirm I did not use AI to generate any artifact listed in the prohibited category.

## 7. Signature

| Field | Value |
| --- | --- |
| Student name (printed) | Ong Khánh Vinh |
| Student ID | 23127522 |
| Class / Cohort | 23KTPM1 |
| Course | CS423 / CSC13003 - Software Testing |
| Instructor | Dr. Lam Quang Vu / Course teaching team |
| Date | 2026-07-08 |
| Signature | Ong Khánh Vinh |

## 8. References

- HW02-AI Domain Testing on EShop assignment specification.
- ISTQB Foundation Level Syllabus, latest version.
- Hardman, P. (2025). A Post-AI Learning Taxonomy.
- Fuster Rabella, M. (2025). OECD Education Working Paper No. 338.
- Perkins, M., Roe, J., & Furze, L. (2025). AI Assessment Scale.
- Anthropic (2025). Building reliable AI test agents.
- DeepEval and Promptfoo documentation.

