# Intent-Aware Relevance Benchmark

## Goal

Measure how well current lexical OpenSearch satisfies different e-commerce search intents.

## Hypothesis

Lexical search should perform well for known-item and category queries, but weaker for subjective, problem/use-case, multi-product, and task-oriented queries without stronger query understanding or richer catalog data.

## Scope

Included:

- Ten intent-diverse queries.
- Expected behavior per query.
- `0-3` relevance judgments.
- Current lexical search results.
- One primary metric.
- Failure analysis by intent.

Excluded:

- Semantic search.
- Hybrid retrieval.
- Reranking.
- Learning to Rank.
- Generative product recommendations.

## Method

1. Confirm seed catalog and index state.
2. Run each query against current lexical search.
3. Record top results.
4. Grade query-product relevance.
5. Calculate `nDCG@10`.
6. Classify failures.
7. Choose one bounded next experiment.

## Results

Pending.

## Failure Analysis

Pending.

## Decision

Pending.
