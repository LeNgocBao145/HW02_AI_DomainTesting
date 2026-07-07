# <FEATURE_ID> - AI Gap Analysis

| Gap ID | Missed item | Found by | Why AI missed it | Impact | Added test/bug |
| --- | --- | --- | --- | --- | --- |
| GAP-001 | TBD | Manual review / execution | TBD | TBD | TBD |

## Critique Paragraph Draft

The AI helped structure the initial Domain Testing and Boundary Value Analysis by identifying visible inputs, valid and invalid domains, and common boundary values. However, the execution showed that AI output was incomplete until it was checked against the implementation and the live system. In particular, AI can miss bugs that require separating frontend validation from backend validation, testing direct API bypasses, or inspecting hidden/protected fields. The main lesson is that AI should be used as a disciplined assistant for generating hypotheses and test designs, while the tester must verify those hypotheses through implementation review, API-level checks, and actual execution evidence.
