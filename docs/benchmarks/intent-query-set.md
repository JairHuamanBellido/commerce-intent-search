# Intent Query Set

Use this file to define benchmark queries before running search.

| ID  | Query                             | Primary Intent           | Secondary Intent         | Expected Behavior                                                                                | Hard Constraints                                   | Notes                                         |
| --- | --------------------------------- | ------------------------ | ------------------------ | ------------------------------------------------------------------------------------------------ | -------------------------------------------------- | --------------------------------------------- |
| Q01 | `sony wh-1000xm5`                 | Known item               | Brand/model              | Exact or closest matching Sony headphones rank near top.                                         | Brand/model must match if product exists.          | Replace with catalog-valid product if needed. |
| Q02 | `wireless headphones`             | Category                 | Discovery                | Useful wireless headphones appear in top results.                                                | Category should be headphones/audio.               | Broad category query.                         |
| Q03 | `blue cotton t-shirt under 30`    | Category plus attributes | Price                    | Blue cotton t-shirts under target price rank highest if catalog supports those fields.           | Category, color, material, price.                  | Tests structured attributes.                  |
| Q04 | `case for iphone 17`              | Compatibility            | Category                 | Compatible phone cases rank highest.                                                             | Must be phone case and compatible device if known. | Tests compatibility data.                     |
| Q05 | `best mouse pad`                  | Subjective               | Category                 | Strong mouse pad candidates appear; evidence gap is documented if catalog lacks reviews/ratings. | Category should be mouse pad.                      | Tests subjective wording.                     |
| Q06 | `reduce wrist pain while working` | Problem or use case      | Ergonomics               | Ergonomic products such as wrist rests, vertical mice, or ergonomic keyboards rank well.         | Must address wrist pain or ergonomics.             | Tests non-literal need.                       |
| Q07 | `blue t-shirts and gray jeans`    | Multi-product            | Category plus attributes | Results should cover both requested product groups.                                              | Blue t-shirts and gray jeans are separate needs.   | Judge product groups separately.              |
| Q08 | `remodel my living room`          | Task or mission          | Multi-product            | Living room furniture/decor groups appear, not one narrow literal match.                         | Products should support living room remodel.       | Tests mission search.                         |
| Q09 | `summer essentials`               | Discovery                | Seasonal                 | Useful warm-weather or seasonal products appear.                                                 | No hard product constraint.                        | Tests vague browsing.                         |
| Q10 | `premium office chair`            | Subjective               | Category plus attributes | Higher-quality office chairs rank above generic chairs if catalog has evidence.                  | Category should be office chair.                   | Tests quality signal.                         |

## Intent Coverage

- Known item
- Category
- Category plus attributes
- Compatibility
- Subjective
- Problem or use case
- Multi-product
- Task or mission
- Discovery

## Notes

Adjust query text to match actual seed catalog. Keep intent mix stable when comparing search configurations.
