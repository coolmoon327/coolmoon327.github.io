---
{
  "title": "Wireless edge LLM inference can switch decoding modes per user",
  "locale": "en",
  "slug": "hybrid-llm-inference-at-wireless-edge",
  "newsId": "news-20260807-hybrid-llm-inference-at-wireless-edge",
  "translationKey": "news-20260807-hybrid-llm-inference-at-wireless-edge",
  "generated": true,
  "date": "2026-08-07",
  "lastmod": "2026-12-08",
  "coverageStart": "2026-08-06",
  "coverageEnd": "2026-08-06",
  "module": "fields",
  "keywords": ["edge-and-fog-systems", "resource-allocation", "ai-native-wireless", "wireless-communications"],
  "authors": ["Guanqiao Qu", "Shuo Chen", "Qian Chen", "Kin K. Leung", "Xianhao Chen"],
  "subjectIds": [],
  "workIds": ["arxiv-2608-05926"],
  "coverTone": "rose",
  "coverKicker": "WIRELESS EDGE INFERENCE",
  "coverTitle": "Choose a decoding mode per user",
  "coverPoints": ["Latency–memory tradeoff", "Joint scheduling", "Approximation guarantee"],
  "description": "BALANCE jointly schedules users and edge compute while assigning autoregressive or speculative decoding under latency and memory constraints.",
  "draft": false,
  "hidden": false,
  "archived": false
}
---

Serving large language models on memory- and compute-constrained wireless edge servers turns decoding strategy itself into a resource-allocation lever. Autoregressive decoding keeps memory footprints predictable at the expense of sequential latency, whereas speculative decoding drafts tokens with a smaller model for parallel verification—cutting latency while consuming extra memory. Rather than locking every request into one mode, [BALANCE](https://arxiv.org/abs/2608.05926) assigns decoding modes per user.

## Joint scheduling with a constant approximation guarantee

Hosting both a small and a large language model concurrently, the edge server jointly decides user admission, per-user decoding mode (autoregressive vs. speculative), and compute partitioning subject to per-user latency deadlines and a global memory cap. Assigning too many users to speculative decoding can exhaust memory and shrink total capacity. Because task-throughput maximization is NP-hard, the authors decompose the problem into two subproblems and derive a **polynomial-time algorithm with a constant approximation guarantee**.

## Empirical gains and missing deployment numbers

Experiments summarized in the abstract consistently outperform all-autoregressive and all-speculative baselines in served task throughput. Because the abstract omits numerical margins, model scales, radio conditions, token-length sensitivity, and energy consumption, translating the gain to specific edge hardware still requires fuller profiling.

## Research notes

> ### BALANCE: Hybrid Autoregressive-Speculative LLM Inference in Wireless Edge Networks
>
> - **Authors:** Guanqiao Qu, Shuo Chen, Qian Chen, Kin K. Leung, Xianhao Chen
> - **Public record:** [arXiv](https://arxiv.org/abs/2608.05926)
> - **Core mechanism:** Jointly optimizes user selection, autoregressive/speculative mode assignment, and edge compute allocation under latency and memory caps via a polynomial-time constant-approximation algorithm.
> - **Limits:** Abstract omits quantitative margins, model sizes, energy overhead, and radio-link assumptions.
