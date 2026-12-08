---
{
  "title": "Online scheduling for wireless-powered edge computing: balancing latency and energy",
  "locale": "en",
  "slug": "wireless-powered-edge",
  "newsId": "news-20260803-wireless-powered-edge",
  "translationKey": "news-20260803-wireless-powered-edge",
  "generated": true,
  "date": "2026-08-03",
  "lastmod": "2026-12-08",
  "coverageStart": "2026-03-09",
  "coverageEnd": "2026-03-09",
  "module": "fields",
  "keywords": [
    "wireless-powered-edge",
    "wireless-optimization",
    "energy-constrained-iot"
  ],
  "authors": [
    "Xingqiu He",
    "Chaoqun You",
    "Yuzhi Yang",
    "Zihan Chen",
    "Yuhang Shen",
    "Tony Q. S. Quek",
    "Yue Gao"
  ],
  "subjectIds": [
    "xingqiu-he",
    "yuzhi-yang-wireless"
  ],
  "workIds": [
    "arxiv-2603-07984"
  ],
  "coverTone": "mint",
  "coverKicker": "FIELD UPDATE",
  "coverTitle": "Energy and latency in one queueing model",
  "coverPoints": [
    "Wireless power",
    "Lyapunov control",
    "Simulation"
  ],
  "description": "Explains a Lyapunov-based online scheduler for wireless-powered edge computing and separates its stated latency-energy guarantees from simulation-only validation.",
  "draft": false,
  "hidden": false,
  "archived": false
}
---

Wireless-powered mobile edge computing (WP-MEC) forces an online trade-off every slot: spending harvested energy on poor channels drains scarce batteries, yet waiting indefinitely for ideal conditions builds queue backlogs. Without assuming knowledge of future arrivals or channels, [Energy-Efficient Online Scheduling for Wireless Powered Mobile Edge Computing Networks](https://arxiv.org/abs/2603.07984) uses Lyapunov optimization to translate long-term stability and energy objectives into tractable per-slot control.

## Marginal energy efficiency and assignment decomposition

To avoid combinatorial search in each slot, a marginal-energy-efficiency metric anchors a relax-then-adjust decomposition across local computing and offloading, reducing the offloading step to an assignment problem. The paper derives analytical latency–energy guarantees and validates them across extensive simulations, while real-world RF power-transfer losses, hardware overhead, and live traffic mismatch remain outside the simulation-only study.

## Research notes

> ### Energy-Efficient Online Scheduling for Wireless Powered Mobile Edge Computing Networks
>
> **Authors:** Xingqiu He, Chaoqun You, Yuzhi Yang, Zihan Chen, Yuhang Shen, Tony Q. S. Quek, Yue Gao
>
> **Status:** Preprint
>
> **Primary source:** [arXiv:2603.07984](https://arxiv.org/abs/2603.07984)
>
> **Evidence note:** Provides analytical latency–energy bounds validated through extensive simulation; no physical wireless-power or edge-computing hardware deployment is reported.
