---
{
  "title": "Prof. Zhiguo Ding: federated learning with finite-speed pinching antennas",
  "locale": "en",
  "slug": "zhiguo-finite-speed-fl",
  "newsId": "news-20260804-zhiguo-finite-speed-fl",
  "translationKey": "news-20260804-zhiguo-finite-speed-fl",
  "generated": true,
  "date": "2026-08-04",
  "lastmod": "2026-12-08",
  "coverageStart": "2026-07-26",
  "coverageEnd": "2026-07-26",
  "module": "advisors",
  "keywords": [
    "pinching-antennas",
    "learning-enabled-wireless",
    "wireless-optimization"
  ],
  "authors": [
    "Kaidi Wang",
    "Daniel K C So",
    "Zhiguo Ding"
  ],
  "subjectIds": [
    "zhiguo-ding"
  ],
  "workIds": [
    "arxiv-2607-23595"
  ],
  "focusSubjectId": "zhiguo-ding",
  "coverTone": "mint",
  "coverKicker": "RECENT ADVISOR WORK",
  "coverTitle": "Replacing ideal motion with a constraint",
  "coverPoints": [
    "Finite speed",
    "Federated learning",
    "AoI"
  ],
  "description": "Summarizes finite-speed pinching-antenna federated learning, where coalition selection and branch-and-bound placement are evaluated only through simulation.",
  "draft": false,
  "hidden": false,
  "archived": false
}
---

Early pinching-antenna models often treat waveguide repositioning as instantaneous, capturing geometric gain without paying actuation time. In [Age-of-Information Aware Federated Learning with Finite Speed Pinching Antenna](https://arxiv.org/abs/2607.23595), Prof. Zhiguo Ding and coauthors impose a finite antenna speed: travel time now eats directly into each federated-learning round, coupling device selection, antenna placement, local computation, upload duration, and update freshness (Age of Information).

## Coalition-game participation paired with branch-and-bound placement

To respect the mixed discrete–continuous structure, the method selects participating devices via a **coalition game** and optimizes antenna placement inside the round's speed-bounded reachable segment via **branch-and-bound**. Coupling both through AoI makes the physical trade-off explicit: chasing a stronger distant channel is counterproductive if travel delay ages the update too far.

## Simulation gains and unmeasured actuation costs

Simulations report faster convergence and lower total AoI than selected baselines, illustrating how one realistic physical constraint reorders learning-and-communication priorities. Because actuator power, positioning error, wear, calibration, and post-motion channel re-estimation are not yet measured in hardware, physical prototyping remains the next step.

## Research notes

> ### Age-of-Information Aware Federated Learning with Finite Speed Pinching Antenna
>
> **Authors:** Kaidi Wang, Daniel K C So, Zhiguo Ding
>
> **Status:** Preprint
>
> **Primary source:** [arXiv:2607.23595](https://arxiv.org/abs/2607.23595)
>
> **Evidence note:** Coalition-game device selection paired with branch-and-bound placement over a speed-feasible region; faster convergence and lower total AoI are simulation results without measured actuator overhead or hardware validation.
