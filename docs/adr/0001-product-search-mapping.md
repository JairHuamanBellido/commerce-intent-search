# ADR 0001: Product Search Mapping

## Status

Draft

## Context

Commerce Intent Search needs a product index that supports both basic lexical search and later intent-aware evaluation. Search must cover product title, brand, category, description, and structured attributes where available.

The project should measure lexical OpenSearch behavior before adding semantic search, hybrid retrieval, reranking, or generative query planning.

## Decision

Start with explicit searchable product fields and separate exact/filter fields where useful:

- `title`: primary searched text field.
- `brand`: searched and filterable.
- `category`: searched and filterable.
- `description`: supporting searched text field.
- `attributes`: structured product facts when available.
- `price`: numeric filter/sort field when available.
- `compatibility`: structured field for device or product compatibility when available.

Use field boosts conservatively. Keep mapping choices documented before tuning ranking.

## Consequences

- Known-item and category queries should work with lexical search.
- Attribute, compatibility, subjective, and task-oriented queries may expose catalog-data and query-understanding gaps.
- Later experiments can compare mapping, query, and ranking changes against the same intent benchmark.

## Open Questions

- Which attributes exist in the seed catalog?
- Which fields should be hard filters versus soft ranking signals?
- Which analyzer choices help product names without hurting exact model searches?
