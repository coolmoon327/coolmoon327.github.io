---
{
  "title": "Pinching antennas under blockage: outage-constrained EDMA",
  "locale": "en",
  "slug": "pinching-outage-edma",
  "newsId": "news-20260804-pinching-outage-edma",
  "translationKey": "news-20260804-pinching-outage-edma",
  "generated": true,
  "date": "2026-08-04",
  "lastmod": "2026-12-08",
  "coverageStart": "2026-07-21",
  "coverageEnd": "2026-07-21",
  "module": "interests",
  "keywords": [
    "pinching-antennas",
    "noma",
    "wireless-optimization",
    "resilient-wireless"
  ],
  "authors": [
    "Weihao Mao",
    "Yang Lu",
    "Yanqing Xu",
    "Zhiguo Ding"
  ],
  "subjectIds": [
    "zhiguo-ding"
  ],
  "workIds": [
    "arxiv-2607-18738"
  ],
  "coverTone": "amber",
  "coverKicker": "PINCHING ANTENNAS",
  "coverTitle": "A recent access-control preprint",
  "coverPoints": [
    "Blockage",
    "Power allocation",
    "Explicit caveats"
  ],
  "description": "Studies blockage-aware EDMA with outage constraints, PGD, and SCA, clearly limiting near-optimality to the preprint’s tested numerical settings.",
  "draft": false,
  "hidden": false,
  "archived": false
}
---

Pinching-antenna links often shine under clean line-of-sight geometry, yet real indoor deployments face sudden blockage, random non-line-of-sight scattering, and in-waveguide attenuation. [Outage-Constrained Environment Division Multiple Access for Pinching-Antenna Systems](https://arxiv.org/abs/2607.18738) embeds all three impairments into statistical rate-outage constraints and optimizes antenna placement and transmit power jointly.

## Exact two-user analysis before multi-user approximation

In the two-user case, the authors derive **exact outage probabilities** under blockage, scattering, and waveguide loss, applying projected gradient descent (PGD) to enforce outage reliability directly during optimization. To scale to more users, the paper introduces a **Chernoff approximation** updated via **successive convex approximation (SCA)**—trading analytical exactness for tractability. Simulations approach the selected numerical benchmarks within the tested settings, while hardware measurements and empirical blockage statistics remain needed to verify the outage model in operation.

## Research notes

> ### Outage-Constrained Environment Division Multiple Access (EDMA) for Pinching-Antenna Systems
>
> **Authors:** Weihao Mao, Yang Lu, Yanqing Xu, Zhiguo Ding
>
> **Status:** Preprint
>
> **Primary source:** [arXiv:2607.18738](https://arxiv.org/abs/2607.18738)
>
> **Evidence note:** Exact two-user outage expressions with PGD plus multi-user Chernoff/SCA optimization; results are model- and simulation-based, with scenario-specific near-optimality and explicit approximation trade-offs.
