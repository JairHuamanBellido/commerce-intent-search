# Commerce Intent Search

Intent-aware e-commerce search lab for evaluating how lexical OpenSearch satisfies different shopper query types before adding semantic search, hybrid retrieval, reranking, or generative features.

## Purpose

This repository is a practical learning and evidence project. It uses a small product-search application to make search quality visible through query intent, relevance judgments, metrics, and failure analysis.

The goal is not only to build search UI. The goal is to practice Staff Engineer-level search judgment:

- Define user intent before choosing technology.
- Measure current lexical behavior before adding model complexity.
- Separate catalog-data, query-understanding, retrieval, ranking, and presentation failures.
- Produce artifacts that explain tradeoffs, decisions, and next experiments.

## Current Focus

Build a repeatable intent-aware relevance benchmark for e-commerce product search.

The benchmark should answer:

- Which shopper intents does current lexical OpenSearch satisfy well?
- Which intents fail because of missing catalog data?
- Which intents fail because query understanding is weak?
- Which failures are retrieval problems versus ranking problems?
- Which single improvement should be tested next?

## Query Intent Taxonomy

Benchmark queries should cover at least six intent categories:

| Intent                   | Example                           | What Good Results Should Do                                            |
| ------------------------ | --------------------------------- | ---------------------------------------------------------------------- |
| Known item               | `sony wh-1000xm5`                 | Return the exact product or closest matching model near the top.       |
| Category                 | `wireless headphones`             | Return useful products from the requested category.                    |
| Category plus attributes | `blue cotton t-shirt under 30`    | Respect category and hard attributes when catalog data supports them.  |
| Compatibility            | `case for iphone 17`              | Return products compatible with the target device or constraint.       |
| Subjective               | `best mouse pad`                  | Surface strong candidates, but mark where catalog data lacks evidence. |
| Problem or use case      | `reduce wrist pain while working` | Retrieve products that solve the need, not only literal text matches.  |
| Multi-product            | `blue t-shirts and gray jeans`    | Represent each requested product group separately.                     |
| Task or mission          | `remodel my living room`          | Identify product groups needed for the broader task.                   |
| Discovery                | `summer essentials`               | Support browsing when the user need is vague.                          |

Intent categories can overlap. Each query should record one primary intent and optional secondary intents.

## Relevance Judgments

Use graded relevance for each query-product pair:

| Grade | Meaning                                                  |
| ----- | -------------------------------------------------------- |
| `0`   | Irrelevant or violates a hard constraint.                |
| `1`   | Weak match; related but unlikely to satisfy the shopper. |
| `2`   | Good match; satisfies the most important requirements.   |
| `3`   | Ideal match; strongly satisfies intent and constraints.  |

Judgment notes should explain:

- User need.
- Hard constraints.
- Soft preferences.
- Why the result received its grade.
- Whether catalog data is sufficient to judge relevance.

## Evaluation Metrics

Primary metric:

- `nDCG@10`: useful for graded relevance and ranking quality near the top of the result list.

Supporting metrics:

- `Precision@5`: quality of the first visible result group.
- `Recall@50`: whether relevant products enter the candidate set.
- `MRR`: useful for known-item queries.
- `Success@k`: whether at least one satisfactory result appears in top `k`.
- Zero-result rate: useful for lexical coverage failures.

Report metrics overall and per intent category. Per-intent results matter more than one aggregate score.

## Failure Categories

Classify each important failure:

| Category            | Meaning                                                                                       |
| ------------------- | --------------------------------------------------------------------------------------------- |
| Catalog data        | Product data lacks attributes, compatibility, descriptions, or evidence needed for relevance. |
| Query understanding | Search does not parse intent, entities, attributes, constraints, or product groups.           |
| Retrieval           | Relevant products do not appear in candidate results.                                         |
| Ranking             | Relevant products appear but are too low.                                                     |
| Presentation        | Data exists, but UI does not make results explainable or usable.                              |

## Evidence To Produce

Recommended documentation structure:

```text
docs/
  adr/
    0001-product-search-mapping.md
  experiments/
    intent-aware-relevance-benchmark.md
    relevance-baseline.md
  benchmarks/
    intent-query-set.md
    relevance-judgments.md
    lexical-results.md
```

Minimum evidence for this milestone:

- Ten realistic queries across at least six intent categories.
- Expected behavior for each query.
- Relevance judgments using `0-3` grades.
- Current lexical OpenSearch results for each query.
- One metric calculation and brief explanation.
- Failure analysis by intent.
- One evidence-backed next experiment.

## Local Development

Install dependencies:

```sh
pnpm install
```

Create local environment file:

```sh
cp .env.example .env
```

Start OpenSearch and OpenSearch Dashboards:

```sh
docker compose up -d
```

Start SvelteKit:

```sh
pnpm dev
```

Useful local URLs:

- App: `http://localhost:5173`
- OpenSearch: `http://localhost:9200`
- OpenSearch Dashboards: `http://localhost:5601`

Run checks:

```sh
pnpm check
pnpm lint
```

Build:

```sh
pnpm build
```

## Guardrails

- Do not add semantic search before lexical baseline and intent benchmark are recorded.
- Do not tune many variables at once.
- Do not trust aggregate metrics without per-intent breakdown.
- Do not let generative models invent products; catalog remains source of truth.
- Do not treat subjective or mission-oriented queries as solved without evidence.

## Next Milestone

Complete the intent-aware benchmark, identify top failure patterns, then choose one bounded experiment. Likely candidates:

- Query understanding and structured query planning.
- Stronger lexical retrieval with controlled BM25 or query-rule changes.
- Attribute extraction and filter mapping.
- Semantic retrieval comparison after lexical failures are clearly measured.
