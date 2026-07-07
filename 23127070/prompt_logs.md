### [2026-07-06 21:05:00] - ChatGPT
**User Prompt:**
> viết prompt để tôi dùng codex tạo nội dung cho các skills

**AI Response:**
> Mình sẽ viết prompt theo hướng **Codex Agent** chứ không phải prompt một lần. Nghĩa là Codex sẽ tự tạo toàn bộ hệ thống skills theo đúng cấu trúc thư mục của bạn, có thể chạy nhiều lần và mở rộng sau này.
> 
> ````markdown
> # Task
> 
> You are building an AI Agent knowledge base for this repository.
> 
> The repository contains a `skills/` directory. Every leaf folder inside `skills/` represents a reusable Agent Skill.
> 
> Your task is to create high-quality reusable knowledge for every skill.
> 
> ---
> 
> # Goal
> 
> Build a modular skill library that allows AI coding agents (Codex, Claude Code, OpenHands, Gemini CLI, Cursor, etc.) to load only the relevant knowledge instead of reading the entire repository.
> 
> Every skill should be independent, reusable, concise, and optimized for context efficiency.
> 
> ---
> 
> # Requirements
> 
> For every leaf directory under `skills/`:
> 
> - If `SKILL.md` does not exist, create it.
> - Never overwrite existing files unless explicitly requested.
> - Keep every skill self-contained.
> - Use Markdown only.
> - Use relative examples whenever possible.
> - Avoid duplicated knowledge between skills.
> - If two skills share concepts, reference the other skill instead of copying content.
> 
> ---
> 
> # Required structure for every SKILL.md
> 
> ```md
> # <Skill Name>
> 
> ## Purpose
> 
> Explain what this skill is responsible for.
> 
> ---
> 
> ## When to Use
> 
> Describe when an AI agent should load this skill.
> 
> ---
> 
> ## Scope
> 
> Clearly define what is included and excluded.
> 
> ---
> 
> ## Inputs
> 
> List expected inputs.
> 
> ---
> 
> ## Outputs
> 
> Describe expected outputs.
> 
> ---
> 
> ## Workflow
> 
> Provide a recommended step-by-step workflow.
> 
> ---
> 
> ## Best Practices
> 
> List practical recommendations.
> 
> ---
> 
> ## Common Mistakes
> 
> List common pitfalls.
> 
> ---
> 
> ## Checklist
> 
> Provide a concise checklist that an agent can follow.
> 
> ---
> 
> ## Examples
> 
> Include at least two practical examples.
> 
> ---
> 
> ## Related Skills
> 
> Reference other skills in this repository.
> ```
> 
> ---
> 
> # Writing Style
> 
> Use:
> 
> - concise language
> - technical writing
> - imperative style
> - bullet lists whenever appropriate
> - reusable instructions
> - no unnecessary explanations
> 
> Do NOT:
> 
> - write tutorials
> - write long theory sections
> - duplicate content
> - include repository-specific implementation unless the skill belongs to `project/`
> 
> ---
> 
> # Skill-specific expectations
> 
> ## testing/domain-testing
> 
> Include:
> 
> - Domain Identification
> - Domain Partitioning
> - Valid Domains
> - Invalid Domains
> - Boundary Identification
> - Missing Value
> - Invalid Type
> - Business Rules
> - Domain Coverage
> - Test Case Generation Workflow
> 
> ---
> 
> ## testing/boundary-value-analysis
> 
> Include:
> 
> - Boundary Types
> - Robust Boundary
> - Worst Case Boundary
> - Boundary Selection Strategy
> - Common Boundary Mistakes
> 
> ---
> 
> ## documentation/readme
> 
> Describe how to write concise project README files.
> 
> ---
> 
> ## documentation/changelog
> 
> Follow Keep a Changelog principles.
> 
> ---
> 
> ## git/commit
> 
> Follow Conventional Commits.
> 
> Include:
> 
> - feat
> - fix
> - docs
> - style
> - refactor
> - perf
> - test
> - build
> - ci
> - chore
> - revert
> 
> Include commit message examples.
> 
> ---
> 
> ## github/issue
> 
> Describe how to write high-quality GitHub Issues.
> 
> Include:
> 
> - title
> - description
> - reproduction
> - expected result
> - actual result
> - environment
> - labels
> 
> ---
> 
> ## markdown/checklist
> 
> Explain checklist syntax and usage.
> 
> ---
> 
> ## markdown/tables
> 
> Describe readable markdown table conventions.
> 
> ---
> 
> ## markdown/toc
> 
> Describe how to generate maintainable tables of contents.
> 
> ---
> 
> ## markdown/references
> 
> Describe citation and reference formatting.
> 
> ---
> 
> ## project/conventions
> 
> Describe coding and documentation conventions used by this repository.
> 
> Do not invent project-specific rules.
> If no convention exists, define reasonable defaults.
> 
> ---
> 
> ## project/folder-structure
> 
> Describe how repository folders should be organized.
> 
> ---
> 
> ## project/naming
> 
> Define naming conventions for:
> 
> - folders
> - files
> - markdown files
> - images
> - screenshots
> 
> ---
> 
> ## project/report-format
> 
> Describe recommended report structure.
> 
> ---
> 
> ## ai/audit
> 
> Describe how AI-generated content should be audited.
> 
> ---
> 
> ## ai/critique
> 
> Describe how AI outputs should be reviewed critically.
> 
> ---
> 
> ## ai/hallucination
> 
> Describe hallucination detection strategies.
> 
> ---
> 
> ## bug
> 
> Describe bug reporting best practices.
> 
> ---
> 
> ## excel
> 
> Describe conventions for spreadsheet-based testing artifacts.
> 
> ---
> 
> # Templates
> 
> Do not create templates.
> 
> Only create SKILL.md files.
> 
> ---
> 
> # Quality Requirements
> 
> Each skill should be:
> 
> - modular
> - reusable
> - deterministic
> - implementation-independent
> - optimized for retrieval by AI agents
> - approximately 150–400 lines depending on complexity
> 
> The final result should resemble an internal engineering knowledge base rather than documentation for end users.
> ````
> 
> ---
> 
> Đây là phiên bản mình khuyến nghị vì nó phù hợp với cách các AI agent hiện đại hoạt động:
> 
> * **Một `SKILL.md` cho mỗi leaf folder**, giúp agent chỉ nạp đúng phần cần thiết.
> * **Không trùng lặp kiến thức**; nếu hai skill liên quan, chỉ cần tham chiếu nhau.
> * **Nội dung mang tính quy trình (SOP)** thay vì giáo trình, nên ngắn gọn và tối ưu token.
> * Đặt mục tiêu **150–400 dòng mỗi skill** (không phải số từ), đủ chi tiết để agent suy luận nhưng vẫn nhẹ khi nạp vào context.
> 
> Sau khi Codex sinh xong lần đầu, bạn có thể yêu cầu nó tạo thêm `examples.md`, `checklist.md` hoặc `anti-patterns.md` cho từng skill nếu muốn tăng chất lượng mà vẫn giữ `SKILL.md` gọn nhẹ.

---

### [2026-07-06 21:11:00] - Codex
**User Prompt:**
> **only work in 23127070 folder, do not change any content in 23127155 and 23127522 folders**
> 
> # Task
> 
> You are building an AI Agent knowledge base for this repository.
> 
> The repository contains a `skills/` directory. Every leaf folder inside `skills/` represents a reusable Agent Skill.
> 
> Your task is to create high-quality reusable knowledge for every skill.
> 
> ---
> 
> # Goal
> 
> Build a modular skill library that allows AI coding agents (Codex, Claude Code, OpenHands, Gemini CLI, Cursor, etc.) to load only the relevant knowledge instead of reading the entire repository.
> 
> Every skill should be independent, reusable, concise, and optimized for context efficiency.
> 
> ---
> 
> # Requirements
> 
> For every leaf directory under `skills/`:
> 
> - If `SKILL.md` does not exist, create it.
> - Never overwrite existing files unless explicitly requested.
> - Keep every skill self-contained.
> - Use Markdown only.
> - Use relative examples whenever possible.
> - Avoid duplicated knowledge between skills.
> - If two skills share concepts, reference the other skill instead of copying content.
> 
> ---
> 
> # Required structure for every SKILL.md
> 
> ```md
> # <Skill Name>
> 
> ## Purpose
> 
> Explain what this skill is responsible for.
> 
> ---
> 
> ## When to Use
> 
> Describe when an AI agent should load this skill.
> 
> ---
> 
> ## Scope
> 
> Clearly define what is included and excluded.
> 
> ---
> 
> ## Inputs
> 
> List expected inputs.
> 
> ---
> 
> ## Outputs
> 
> Describe expected outputs.
> 
> ---
> 
> ## Workflow
> 
> Provide a recommended step-by-step workflow.
> 
> ---
> 
> ## Best Practices
> 
> List practical recommendations.
> 
> ---
> 
> ## Common Mistakes
> 
> List common pitfalls.
> 
> ---
> 
> ## Checklist
> 
> Provide a concise checklist that an agent can follow.
> 
> ---
> 
> ## Examples
> 
> Include at least two practical examples.
> 
> ---
> 
> ## Related Skills
> 
> Reference other skills in this repository.
> ```
> 
> ---
> 
> # Writing Style
> 
> Use:
> 
> - concise language
> - technical writing
> - imperative style
> - bullet lists whenever appropriate
> - reusable instructions
> - no unnecessary explanations
> 
> Do NOT:
> 
> - write tutorials
> - write long theory sections
> - duplicate content
> - include repository-specific implementation unless the skill belongs to `project/`
> 
> ---
> 
> # Skill-specific expectations
> 
> ## testing/domain-testing
> 
> Include:
> 
> - Domain Identification
> - Domain Partitioning
> - Valid Domains
> - Invalid Domains
> - Boundary Identification
> - Missing Value
> - Invalid Type
> - Business Rules
> - Domain Coverage
> - Test Case Generation Workflow
> 
> ---
> 
> ## testing/boundary-value-analysis
> 
> Include:
> 
> - Boundary Types
> - Robust Boundary
> - Worst Case Boundary
> - Boundary Selection Strategy
> - Common Boundary Mistakes
> 
> ---
> 
> ## documentation/readme
> 
> Describe how to write concise project README files.
> 
> ---
> 
> ## documentation/changelog
> 
> Follow Keep a Changelog principles.
> 
> ---
> 
> ## git/commit
> 
> Follow Conventional Commits.
> 
> Include:
> 
> - feat
> - fix
> - docs
> - style
> - refactor
> - perf
> - test
> - build
> - ci
> - chore
> - revert
> 
> Include commit message examples.
> 
> ---
> 
> ## github/issue
> 
> Describe how to write high-quality GitHub Issues.
> 
> Include:
> 
> - title
> - description
> - reproduction
> - expected result
> - actual result
> - environment
> - labels
> 
> ---
> 
> ## markdown/checklist
> 
> Explain checklist syntax and usage.
> 
> ---
> 
> ## markdown/tables
> 
> Describe readable markdown table conventions.
> 
> ---
> 
> ## markdown/toc
> 
> Describe how to generate maintainable tables of contents.
> 
> ---
> 
> ## markdown/references
> 
> Describe citation and reference formatting.
> 
> ---
> 
> ## project/conventions
> 
> Describe coding and documentation conventions used by this repository.
> 
> Do not invent project-specific rules.
> If no convention exists, define reasonable defaults.
> 
> ---
> 
> ## project/folder-structure
> 
> Describe how repository folders should be organized.
> 
> ---
> 
> ## project/naming
> 
> Define naming conventions for:
> 
> - folders
> - files
> - markdown files
> - images
> - screenshots
> 
> ---
> 
> ## project/report-format
> 
> Describe recommended report structure.
> 
> ---
> 
> ## ai/audit
> 
> Describe how AI-generated content should be audited.
> 
> ---
> 
> ## ai/critique
> 
> Describe how AI outputs should be reviewed critically.
> 
> ---
> 
> ## ai/hallucination
> 
> Describe hallucination detection strategies.
> 
> ---
> 
> ## bug
> 
> Describe bug reporting best practices.
> 
> ---
> 
> ## excel
> 
> Describe conventions for spreadsheet-based testing artifacts.
> 
> ---
> 
> # Templates
> 
> Do not create templates.
> 
> Only create SKILL.md files.
> 
> ---
> 
> # Quality Requirements
> 
> Each skill should be:
> 
> - modular
> - reusable
> - deterministic
> - implementation-independent
> - optimized for retrieval by AI agents
> - approximately 150–400 lines depending on complexity
> 
> The final result should resemble an internal engineering knowledge base rather than documentation for end users.

**AI Response:**
> Done. I created `SKILL.md` files for all 20 leaf skill folders under:
> 
> `C:\Users\LEGION 5\Downloads\ST\Homeworks\HW02_AI_DomainTesting\23127070\skills`
> 
> Verification completed:
> 
> - Every leaf skill directory now has `SKILL.md`.
> - All required sections are present.
> - Content is Markdown-only and ASCII-clean.
> - Existing template spreadsheets were preserved.
> - No changes were made in `23127155` or `23127522`.

---

### [2026-07-06 21:22:00] - Codex
**User Prompt:**
> **only work in 23127070 folder, do not change any content in 23127155 and 23127522 folders**
> 
> adjust skills if there are any mismatch with the defined requirement in 2026.HW02.Domain Testing_En.md
> (I found that the readme skills is mismatched)

**AI Response:**
> Done. I adjusted the skills under `23127070` to match `2026.HW02.Domain Testing_En.md`, especially the mismatched README skill.
> 
> Key fixes:
> - Reworked `documentation/readme` for HW02 submission requirements: self-assessment table, test summary counts, bug count, demo videos, artifact index.
> - Aligned `testing/domain-testing` with the course process: input/output variables, equivalence classes, valid EC packing, one invalid EC per test case.
> - Aligned `testing/boundary-value-analysis` with the course BVA point model, including UI min/max.
> - Updated `project/report-format`, `ai/audit`, `ai/critique`, `git/commit`, `bug`, `github/issue`, `excel`, and project convention/naming/folder skills for the actual HW02 deliverables.
> 
> Verified:
> - All leaf skill folders still contain `SKILL.md`.
> - All required sections are still present.
> - No non-ASCII content in skill files.
> - No changes in `23127155` or `23127522`.

---

### [2026-07-06 21:41:00] - Codex
**User Prompt:**
> **only work in 23127070 folder, do not change any content in 23127155 and 23127522 folders**
> 
> initialize skeleton structure for deliverable files in 23127070 folder using predefined skills and templates

**AI Response:**
> Initialized the deliverable skeletons inside `23127070` only.
> 
> Updated:
> - `README.md`
> - `report.md`
> - `bug_report.md`
> - `bug_report.xlsx`
> - `commit_logs.txt`
> - `prompt_logs.md`
> - `appendix/AI_audit_report.md`
> - `appendix/AI_critique.md`
> 
> The spreadsheet now has structured sheets for summary counts, test cases, bug report rows, GitHub issue evidence, and coverage. I left PDFs as pending exports because they should be generated after the Markdown content is finalized.
> 
> Verified: no changes in `23127155` or `23127522`.
> 
> [bug_report.xlsx](C:/Users/LEGION%205/Downloads/ST/Homeworks/HW02_AI_DomainTesting/23127070/bug_report.xlsx)

---

### [2026-07-06 21:53:00] - Codex
**User Prompt:**
> **only work in 23127070 folder, do not change any content in 23127155 and 23127522 folders**
> 
> base on existed files in 23127155 folder, check again recently modified deliverable files in 23127070 folder if there are mismatch content

**AI Response:**
> Checked against `23127155` and fixed the mismatched skeleton structure in `23127070`.
> 
> Adjusted:
> - `README.md` now follows the reference style: self-assessment table, test summary, feature counts, bug counts, demo video.
> - `report.md` now follows the reference pool/feature structure.
> - `bug_report.md` now follows the reference per-pool bug reporting structure.
> - `prompt_logs.md` now uses timestamped prompt/response entries like the reference.
> - `commit_logs.txt` now tracks required commits by selected feature.
> - `appendix/AI_audit_report.md` and `appendix/AI_critique.md` now follow the reference-style header/signature structure.
> - `bug_report.xlsx` now matches the selected features.
> - Issue evidence is tracked by GitHub Issue URL/status; no issue screenshot folder is required.
> 
> Verified no changes in `23127155` or `23127522`.
