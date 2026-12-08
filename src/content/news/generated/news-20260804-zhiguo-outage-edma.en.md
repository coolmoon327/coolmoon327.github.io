---
{
  "title": "Prof. Zhiguo Ding: outage-constrained EDMA for pinching antennas",
  "locale": "en",
  "slug": "zhiguo-outage-edma",
  "newsId": "news-20260804-zhiguo-outage-edma",
  "translationKey": "news-20260804-zhiguo-outage-edma",
  "generated": true,
  "date": "2026-08-04",
  "lastmod": "2026-12-08",
  "coverageStart": "2026-07-21",
  "coverageEnd": "2026-07-21",
  "module": "advisors",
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
  "focusSubjectId": "zhiguo-ding",
  "coverTone": "amber",
  "coverKicker": "RECENT ADVISOR WORK",
  "coverTitle": "Blockage-aware access design",
  "coverPoints": [
    "Outage constraints",
    "EDMA",
    "Simulation"
  ],
  "description": "Summarizes outage-constrained pinching-antenna EDMA under blockage, scattering, and attenuation, with approximation and simulation limits kept visible.",
  "draft": false,
  "hidden": false,
  "archived": false
}
---

Pinching antennas earn much of their gain by shortening free-space links along a dielectric waveguide, yet real indoor channels introduce line-of-sight blockage, multipath scattering, and in-waveguide attenuation. In [Outage-Constrained Environment Division Multiple Access for Pinching-Antenna Systems](https://arxiv.org/abs/2607.18738), Prof. Zhiguo Ding and coauthors pull those propagation uncertainties directly into deployment and access control via statistical rate-outage constraints.

## From exact two-user outage to scalable Chernoff–SCA optimization

The analysis progresses cleanly in two stages:

- **Exact two-user regime:** Exact closed-form outage probabilities under blockage, scattering, and waveguide loss expose the physical trade-offs without approximation layers, solved jointly over antenna placement and transmit power via projected gradient descent (PGD).
- **Multi-user scaling:** When exact outage expressions become intractable for more users, a **Chernoff approximation** paired with **successive convex approximation (SCA)** restores tractability while keeping all three propagation impairments inside the optimization.

## Reliability-first framing and open hardware checks

Simulations track the chosen numerical references closely within the tested settings. More broadly, the work shifts pinching-antenna EDMA from nominal-channel geometry toward reliability-aware operation. Because the evidence remains analytical and simulation-based—and multi-user performance depends on the tightness of the Chernoff and convex approximations—experimental measurements under real blockage and waveguide variation remain the next validation gate.

## Research notes

> ### Outage-Constrained Environment Division Multiple Access (EDMA) for Pinching-Antenna Systems
>
> **Authors:** Weihao Mao, Yang Lu, Yanqing Xu, Zhiguo Ding
>
> **Status:** Preprint
>
> **Primary source:** [arXiv:2607.18738](https://arxiv.org/abs/2607.18738)
>
> **Evidence note:** Exact two-user outage expressions with PGD precede a multi-user Chernoff/SCA formulation; evidence is analytical and simulated, with scenario-specific near-optimality and approximation dependence at scale.
