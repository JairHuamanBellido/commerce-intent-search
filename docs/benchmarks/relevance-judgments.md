# Relevance Judgments

Use graded relevance for each query-product pair.

| Grade | Meaning                                                  |
| ----- | -------------------------------------------------------- |
| `0`   | Irrelevant or violates a hard constraint.                |
| `1`   | Weak match; related but unlikely to satisfy the shopper. |
| `2`   | Good match; satisfies the most important requirements.   |
| `3`   | Ideal match; strongly satisfies intent and constraints.  |

## Judgment Template

| Query ID | Product ID | Product Title | Grade | Reason | Failure Category If Not Good |
| -------- | ---------- | ------------- | ----- | ------ | ---------------------------- |
| Q01      |            |               |       |        |                              |
| Q02      |            |               |       |        |                              |
| Q03      |            |               |       |        |                              |
| Q04      |            |               |       |        |                              |
| Q05      |            |               |       |        |                              |
| Q06      |            |               |       |        |                              |
| Q07      |            |               |       |        |                              |
| Q08      |            |               |       |        |                              |
| Q09      |            |               |       |        |                              |
| Q10      |            |               |       |        |                              |

## Judgment Notes

For each query, record:

- User need.
- Hard constraints.
- Soft preferences.
- Product evidence used for grade.
- Catalog data missing, if any.

For multi-product and task-oriented queries, judge each requested product group separately.

## Seed Catalog Anchor Judgments

Use these anchors as initial expected labels for the generated seed catalog. Add more rows after running OpenSearch top results.

| Query ID | Product ID | Product Title                                       | Grade | Reason                                                          | Failure Category If Not Good |
| -------- | ---------- | --------------------------------------------------- | ----- | --------------------------------------------------------------- | ---------------------------- |
| Q01      | prod-001   | Sony WH-1000XM5 Wireless Noise Canceling Headphones | 3     | Exact known-item model.                                         |                              |
| Q01      | prod-002   | Sony WH-1000XM4 Wireless Noise Canceling Headphones | 1     | Same brand and product family, wrong model.                     | Ranking                      |
| Q02      | prod-001   | Sony WH-1000XM5 Wireless Noise Canceling Headphones | 3     | Strong wireless headphones result.                              |                              |
| Q02      | prod-003   | Bose QuietComfort Ultra Wireless Headphones         | 3     | Strong wireless headphones result.                              |                              |
| Q03      | prod-005   | Uniqlo Supima Cotton Crew Neck T-Shirt - Blue       | 3     | Blue cotton t-shirt under $30.                                  |                              |
| Q03      | prod-008   | Madewell Garment-Dyed Cotton Tee - Blue Dusk        | 1     | Good color/material/category, violates price constraint.        | Ranking                      |
| Q04      | prod-009   | Spigen Ultra Hybrid MagFit Case for iPhone 17       | 3     | Phone case explicitly compatible with iPhone 17.                |                              |
| Q04      | prod-012   | Belkin ScreenForce Tempered Glass for iPhone 17     | 0     | Compatible accessory but not a case.                            | Query understanding          |
| Q05      | prod-014   | SteelSeries QcK Heavy Gaming Mouse Pad              | 3     | Strong mouse pad candidate with rating signal.                  |                              |
| Q06      | prod-016   | Logitech Lift Vertical Ergonomic Mouse              | 3     | Addresses wrist pain and ergonomic work use case.               |                              |
| Q07      | prod-005   | Uniqlo Supima Cotton Crew Neck T-Shirt - Blue       | 2     | Satisfies blue t-shirt group only.                              | Presentation                 |
| Q07      | prod-018   | Levi's 511 Slim Jeans - Gray Stretch Denim          | 2     | Satisfies gray jeans group only.                                | Presentation                 |
| Q08      | prod-020   | West Elm Andes Sofa - Performance Chenille          | 3     | Strong living room remodel product group.                       |                              |
| Q08      | prod-023   | Philips Hue White and Color Ambiance Floor Lamp     | 2     | Supports living room remodel, but narrower than core furniture. |                              |
| Q09      | prod-024   | Supergoop Unseen Sunscreen SPF 40                   | 3     | Clear summer essentials product.                                |                              |
| Q09      | prod-026   | Coleman Portable Quad Chair with Cooler             | 2     | Useful summer product, but context-dependent.                   |                              |
| Q10      | prod-027   | Herman Miller Aeron Chair Size B - Graphite         | 3     | Premium office chair with strong evidence.                      |                              |
| Q10      | prod-030   | IKEA Markus Office Chair                            | 1     | Office chair match but not premium.                             | Ranking                      |
