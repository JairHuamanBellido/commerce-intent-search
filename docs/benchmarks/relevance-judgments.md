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
