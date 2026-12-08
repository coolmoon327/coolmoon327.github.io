---
{
  "title": "Pinching antennas: what the public evidence establishes so far",
  "locale": "en",
  "slug": "pinching-antenna-foundations",
  "newsId": "news-20260803-pinching-antenna-foundations",
  "translationKey": "news-20260803-pinching-antenna-foundations",
  "generated": true,
  "date": "2026-08-03",
  "lastmod": "2026-12-08",
  "coverageStart": "2024-12-03",
  "coverageEnd": "2025-07-17",
  "module": "interests",
  "keywords": [
    "pinching-antennas",
    "movable-antennas",
    "noma",
    "wireless-optimization",
    "physical-layer-security"
  ],
  "authors": [
    "Zhiguo Ding",
    "Robert Schober",
    "H. Vincent Poor",
    "Kaidi Wang",
    "Naofal Al-Dhahir"
  ],
  "subjectIds": [
    "zhiguo-ding"
  ],
  "workIds": [
    "doi-10-1109-tcomm-2025-3555866",
    "arxiv-2507-13307",
    "doi-10-1109-lwc-2025-3624885"
  ],
  "coverTone": "amber",
  "coverKicker": "RESEARCH INTEREST",
  "coverTitle": "Foundation before hype",
  "coverPoints": [
    "Waveguide model",
    "Optimization",
    "Security"
  ],
  "description": "Builds a careful pinching-antenna baseline from waveguide modeling, placement rules, and secrecy design, all bounded by analytical or simulated evidence.",
  "draft": false,
  "hidden": false,
  "archived": false
}
---

Pinching-antenna systems turn radiating-point geometry along a dielectric waveguide into a controllable radio degree of freedom. Before judging newer prototypes or performance claims, three foundational papers establish what theory has already pinned down—and what remains for hardware experiments to settle.

## Waveguide modeling, closed-form placement, and secrecy activation

The [foundational waveguide paper](https://doi.org/10.1109/TCOMM.2025.3555866) maps single-waveguide placement to line-of-sight path loss, shared-feed multi-pinch excitation to NOMA, and multi-waveguide setups to MISO interference channels. [Analytical Optimization for Antenna Placement](https://arxiv.org/abs/2507.13307) then exposes interpretable closed-form rules across OMA and NOMA objectives—fairness-oriented OMA balancing across users, while high-SNR greedy OMA and fairness-oriented NOMA favor the user nearest the waveguide. Finally, the [physical-layer security letter](https://doi.org/10.1109/LWC.2025.3624885) pairs amplitude reinforcement, eavesdropper phase suppression, and coalition-game activation with Shapley-value attribution over discrete pre-installed points. Together they build a rigorous analytical baseline while leaving coupling loss, channel acquisition, control overhead, and over-the-air experiments open.

## Research notes

> ### Flexible-Antenna Systems: A Pinching-Antenna Perspective
>
> - **Authors:** Zhiguo Ding, Robert Schober, H. Vincent Poor
> - **Status:** Published journal article
> - **Primary source:** [IEEE Transactions on Communications](https://doi.org/10.1109/TCOMM.2025.3555866)
> **Evidence note:** The analysis and simulations do not validate practical coupling loss, control overhead, channel acquisition, or a hardware prototype.
>
> ### Analytical Optimization for Antenna Placement in Pinching-Antenna Systems
>
> - **Authors:** Zhiguo Ding, H. Vincent Poor
> - **Status:** Preprint
> - **Primary source:** [arXiv:2507.13307](https://arxiv.org/abs/2507.13307)
> **Evidence note:** The placement conclusions depend on the stated objectives and channel model; the high-SNR results are asymptotic.
>
> ### Pinching-Antenna Systems for Physical Layer Security
>
> - **Authors:** Kaidi Wang, Zhiguo Ding, Naofal Al-Dhahir
> - **Status:** Published journal article
> - **Primary source:** [IEEE Wireless Communications Letters](https://doi.org/10.1109/LWC.2025.3624885)
> **Evidence note:** The model assumes channel knowledge and discrete candidate positions, and validation is simulation-based without a real adversary or hardware experiment.
