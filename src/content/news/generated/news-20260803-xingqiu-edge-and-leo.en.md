---
{
  "title": "Dr. Xingqiu He: online edge scheduling and predictive LEO handover",
  "locale": "en",
  "slug": "xingqiu-edge-and-leo",
  "newsId": "news-20260803-xingqiu-edge-and-leo",
  "translationKey": "news-20260803-xingqiu-edge-and-leo",
  "generated": true,
  "date": "2026-08-03",
  "lastmod": "2026-12-08",
  "coverageStart": "2026-03-09",
  "coverageEnd": "2026-03-09",
  "module": "interests",
  "keywords": [
    "wireless-powered-edge",
    "wireless-optimization",
    "energy-constrained-iot",
    "non-terrestrial-networks",
    "learning-enabled-wireless"
  ],
  "authors": [
    "Xingqiu He",
    "Chaoqun You",
    "Yuzhi Yang",
    "Zihan Chen",
    "Yuhang Shen",
    "Tony Q. S. Quek",
    "Yue Gao",
    "Zijie Ying"
  ],
  "subjectIds": [
    "xingqiu-he",
    "yuzhi-yang-wireless"
  ],
  "workIds": [
    "arxiv-2603-07984",
    "arxiv-2603-07987"
  ],
  "focusSubjectId": "xingqiu-he",
  "coverTone": "mint",
  "coverKicker": "COLLABORATOR RESEARCH",
  "coverTitle": "Optimization across edge and orbit",
  "coverPoints": [
    "Wireless power",
    "Online scheduling",
    "Predictive handover"
  ],
  "description": "Pairs queue-aware wireless-powered edge scheduling with predictive LEO handover, highlighting optimization structure and the absence of operational deployment evidence.",
  "draft": false,
  "hidden": false,
  "archived": false
}
---

Wireless-powered edge computing and fast-moving low-Earth-orbit (LEO) satellite handovers sit in very different parts of the network, yet Dr. Xingqiu He’s two recent preprints share one disciplined design strategy: separate the enduring structure a system reveals—queue conservation at the edge, orbital mechanics in space—from slot-by-slot randomness, and build tractable online controllers around that split.

## Wireless-powered edge: Lyapunov control and assignment decomposition

In [Energy-Efficient Online Scheduling for Wireless Powered Mobile Edge Computing Networks](https://arxiv.org/abs/2603.07984), harvested energy, task arrivals, and wireless channels fluctuate every slot. Lyapunov optimization converts long-term latency–energy coupling into per-slot decisions without future knowledge, while marginal energy efficiency drives a relax-then-adjust procedure that reduces offloading to an assignment problem with stated analytical guarantees and extensive simulation support.

## Predictive LEO handover: planning ahead of reactive triggers

[PreHO: Predictive Handover for LEO Satellite Networks](https://arxiv.org/abs/2603.07987) applies the same philosophy to orbital mobility: rather than waiting for link degradation to trigger reactive handovers, it exploits predictable satellite trajectories and slowly varying channels via alternating optimization and dynamic programming. Real-data trace evaluations cut signaling overhead and handover latency relative to reactive baselines, while operational satellite deployment and abrupt unmodeled dynamics remain open tests.

## Research notes

> ### Energy-Efficient Online Scheduling for Wireless Powered Mobile Edge Computing Networks
>
> **Authors:** Xingqiu He, Chaoqun You, Yuzhi Yang, Zihan Chen, Yuhang Shen, Tony Q. S. Quek, Yue Gao
>
> **Status:** Preprint
>
> **Primary source:** [arXiv:2603.07984](https://arxiv.org/abs/2603.07984)
>
> **Evidence note:** Analytical latency–energy guarantees paired with extensive simulations; no deployed wireless-power or edge platform is reported.
>
> ### PreHO: Predictive Handover for LEO Satellite Networks
>
> **Authors:** Xingqiu He, Zijie Ying, Chaoqun You, Yue Gao
>
> **Status:** Preprint
>
> **Primary source:** [arXiv:2603.07987](https://arxiv.org/abs/2603.07987)
>
> **Evidence note:** Evaluated on real-world-data-driven traces rather than an operational satellite network; gains depend on motion and channel predictability.
