# AI Critique - HW02-AI Domain Testing on EShop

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
| AI tool(s) used | OpenAI Codex / ChatGPT in IDE |

## 2. Critique

AI was helpful in this assignment because it quickly transformed feature descriptions, API specifications, and source-code observations into structured Domain Testing and Boundary Value Analysis artifacts. It was especially useful for creating preparation tables, equivalence partitions, boundary values, frontend/backend test cases, automation scripts, bug report templates, and a reusable Agent Skill. This made the testing process more systematic and easier to repeat across FR04, FR09, FR17, and FR22.

However, the AI was often incomplete when the actual application behavior did not match the assumed specification. For FR17, it initially treated coupon management as full CRUD and generated update/edit expectations before the implementation was manually checked. For FR22, it first included backend and web-oriented cases even though the selected feature was mobile-only. For FR09, automation helped expose bugs, but one result still needed correction after the real backend returned a different authorization response. For FR04, AI-generated validation expectations had to be revised after manual UI and API testing showed inconsistent phone validation and weak backend validation.

The main reason AI missed these issues is that it did not have perfect runtime knowledge. It can infer likely behavior from source code and requirements, but it cannot replace executing the system, checking UI details, inspecting actual API responses, and validating evidence screenshots. It also tends to fill unclear requirements with reasonable assumptions, which may be wrong.

The most important lesson I learned is that AI should be used as a disciplined testing assistant, not as an authority. Good collaboration means giving the AI specific testing techniques, reviewing every generated artifact, running the tests manually or automatically, and correcting the results based on observed evidence.

## 3. Final Reflection

AI improved speed and coverage, but human review determined correctness. The final submission is stronger because AI-generated plans were combined with source reading, manual execution, backend automation, screenshot evidence, and GitHub issue reporting.

