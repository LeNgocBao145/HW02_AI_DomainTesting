# [FR-21]

Source: `features/fr-21/domain_analysis.md`

Scope: mobile product detail view only.

FR-21 contains ordered-looking values such as quantity, product ID, price, text length, and product count. However, the approved specification does not define complete ordered lower and upper boundaries for these variables.

Quantity has an explicit minimum of `1`, but no approved maximum. Because the requested BVA table requires `Min-1`, `Min`, `Min+1`, `Max-1`, `Max`, and `Max+1`, no complete executable BVA set can be generated without inventing a maximum.

| Input | Min-1 | Min | Min+1 | Max-1 | Max | Max+1 | Reason |
|---|---|---|---|---|---|---|---|
| Product detail target / Product ID | N/A | N/A | N/A | N/A | N/A | N/A | BVA is not applicable. Product ID must identify an existing product, but no approved numeric ID range, first ID, last ID, or maximum ID exists. Missing, nonexistent, malformed, and unexpected-type IDs remain Domain Testing classes. |
| Product detail data and display | N/A | N/A | N/A | N/A | N/A | N/A | BVA is not applicable. Required display fields are categorical: image, name, price, description, category, currency format, and language. No length, image dimension, or text boundary is approved. |
| Quantity | N/A | N/A | N/A | N/A | N/A | N/A | BVA is not applicable as a complete BVA set. The spec defines minimum `1`, but no maximum quantity exists. Values such as empty, `0`, `1`, `2`, decimal, negative, and non-numeric are covered as Domain Testing classes. |
| Add-to-cart action and feedback | N/A | N/A | N/A | N/A | N/A | N/A | BVA is not applicable. Add action and feedback are categorical workflow states: visible action, successful add, wrong product, wrong quantity, no feedback, misleading feedback. |
| Cross-input business rules | N/A | N/A | N/A | N/A | N/A | N/A | BVA is not applicable. Business rules combine product target, quantity validity, cart effect, and visual feedback, not ordered ranges. |

## Coverage Notes

- No BVA test cases are generated for FR-21 because no approved ordered variable has both lower and upper boundaries.
- Quantity minimum behavior is covered through Domain Testing, not BVA, because maximum quantity is unspecified.
- If later requirements define maximum quantity, product-name length, description length, image size, product ID range, or request-size limits, generate BVA only from those approved boundaries.
