<center>

# Faculty of Information Technology - Ho Chi Minh City University of Science

# CS423 / CSC15003 - Software Testing (AI-augmented, 2026)

</center>

# AI Critique

The most important AI weakness in this assignment was over-eagerness. When a feature name looked familiar, the AI sometimes inferred requirements that were not actually present in the approved specification. The clearest example was FR-02: because login systems often include account lockout, the AI initially treated lockout/reset behavior as relevant. Human review corrected this. The final artifacts exclude lockout because the approved requirement does not define retry thresholds, reset rules, or boundary values for failed attempts.

Another issue was traceability drift. For the mobile product detail work, the deliverable folder is FR-21, but the SUT functional requirement for product detail is FR-06. The AI needed explicit correction so the documents would keep FR-21 as the deliverable ID while still explaining why SUT FR-06 is the requirement source. Without that mapping note, the report could look like the wrong feature was selected.

The AI also produced documentation artifacts faster than it validated their consistency. Some generated files still had placeholders, stale evidence links, or pending GitHub issue references until a final audit pass found them. This shows that AI is useful for breadth, templates, and repetitive traceability, but it is not a substitute for requirement reading and review discipline. The practical lesson is to use AI output as a draft, then verify every claim against the source requirement, execution result, and repository state before submission.

## Signature

| Student name (printed): | Nguyen Minh Khoi |
| --- | --- |
| Student ID: | 23127070 |
| Class / Cohort: | Not provided |
| Course: | CS423 / CSC15003 - Software Testing |
| Instructor: | Not provided |
| Date: | 2026-07-07 |
| Signature: | Nguyen Minh Khoi |
