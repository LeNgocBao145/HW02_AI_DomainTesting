# [FR-07]

Source: `features/fr-07/domain_analysis.md`

Scope: shopping cart only.

FR-07 contains ordered-looking values such as quantity, unit price, line total, and cart total. However, the approved specification does not define complete ordered boundaries such as minimum and maximum quantity, maximum stock, price range, cart item count limit, total amount limit, token length, or product-name length.

Because no approved lower and upper boundary pair exists, no executable BVA values are generated. The cases remain Domain Testing and business-rule cases.

| Input | Min-1 | Min | Min+1 | Max-1 | Max | Max+1 | Reason |
|---|---|---|---|---|---|---|---|
| Cart state | N/A | N/A | N/A | N/A | N/A | N/A | BVA is not applicable. Cart state is categorical: empty, non-empty, after add, after remove, and after canceled remove. No ordered minimum/maximum boundary is approved. |
| Product added to cart | N/A | N/A | N/A | N/A | N/A | N/A | BVA is not applicable. Product identity is categorical: existing product, same existing product, different product, missing/invalid product. No ID range or product-count boundary is approved. |
| Product name | N/A | N/A | N/A | N/A | N/A | N/A | BVA is not applicable. No product-name length, character-count, or format boundary is approved for FR-07. Empty, whitespace, null, and invalid type remain Domain Testing classes. |
| Unit price | N/A | N/A | N/A | N/A | N/A | N/A | BVA is not applicable. Unit price participates in calculations, but no approved minimum price, maximum price, decimal precision, or currency range exists. Negative/non-numeric values remain Domain Testing robustness classes. |
| Quantity | N/A | N/A | N/A | N/A | N/A | N/A | BVA is not applicable. Quantity is count-like and ASSUMPTION-positive while an item remains in the cart, but FR-07 defines no approved maximum, stock limit, or exact lower-bound behavior for decrementing from `1`. |
| Remove confirmation choice | N/A | N/A | N/A | N/A | N/A | N/A | BVA is not applicable. Confirmation choice is categorical: confirm, cancel, missing dialog, wrong-row removal. |
| Continue-shopping action | N/A | N/A | N/A | N/A | N/A | N/A | BVA is not applicable. Navigation target and state preservation are categorical behavior domains. |
| Auth token | N/A | N/A | N/A | N/A | N/A | N/A | BVA is not applicable. The API requires a bearer token but defines no token length, expiration time, or ordered validity boundary. |
| Cart item count | N/A | N/A | N/A | N/A | N/A | N/A | BVA is not applicable. The spec shows empty and non-empty states but defines no minimum/maximum number of cart rows beyond categorical empty/non-empty behavior. |

## Coverage Notes

- No BVA test cases are generated for FR-07 because no approved ordered boundary has both a minimum and a maximum.
- Quantity edge cases such as missing quantity, zero, negative, decimal, and unexpected type are already Domain Testing classes in `domain_analysis.md`.
- Same-product behavior is a business-rule/domain case, not a numeric boundary.
- Remove confirmation and continue-shopping behavior are workflow state domains, not ordered variables.
- If later requirements define quantity limits, stock limits, cart item limits, product-name length, token expiration, or price range, generate BVA only from those approved boundaries.
