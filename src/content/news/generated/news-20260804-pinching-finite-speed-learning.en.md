---
{
  "title": "Finite-speed pinching antennas meet federated learning",
  "locale": "en",
  "slug": "pinching-finite-speed-learning",
  "newsId": "news-20260804-pinching-finite-speed-learning",
  "translationKey": "news-20260804-pinching-finite-speed-learning",
  "generated": true,
  "date": "2026-08-04",
  "lastmod": "2026-12-08",
  "coverageStart": "2026-07-26",
  "coverageEnd": "2026-07-26",
  "module": "interests",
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
  "coverTone": "mint",
  "coverKicker": "PINCHING ANTENNAS",
  "coverTitle": "Mobility becomes part of learning",
  "coverPoints": [
    "Actuation limit",
    "Device selection",
    "Simulation"
  ],
  "description": "Introduces finite antenna speed into federated-learning device selection and placement, while keeping convergence and age gains labeled as simulation results.",
  "draft": false,
  "hidden": false,
  "archived": false
}
---

Modeling pinching-antenna motion as instantaneous lets an optimizer harvest spatial gain at zero travel cost. In federated learning—where every round packs local training and wireless upload into a tight window—even modest repositioning delay alters which devices are worth scheduling and how stale their gradients become. [Age-of-Information Aware Federated Learning with Finite Speed Pinching Antenna](https://arxiv.org/abs/2607.23595) brings finite antenna speed directly inside the learning loop.

## Balancing travel delay and update freshness

A **coalition game** selects participating devices while **branch-and-bound** optimizes antenna placement inside the round's speed-limited feasible segment. Framing the objective around Age of Information (AoI) captures the core tension: sliding toward a stronger channel can shorten upload time, but traveling too far eats into the round and ages updates.

Simulations report faster convergence and lower total AoI than comparison baselines. Branch-and-bound certifies placement optimality within the modeled feasible region rather than global end-to-end learning optimality, and hardware costs—actuator energy, positioning error, wear, and post-motion sounding—remain outside the current simulation study.

## Research notes

> ### Age-of-Information Aware Federated Learning with Finite Speed Pinching Antenna
>
> **Authors:** Kaidi Wang, Daniel K C So, Zhiguo Ding
>
> **Status:** Preprint
>
> **Primary source:** [arXiv:2607.23595](https://arxiv.org/abs/2607.23595)
>
> **Evidence note:** Coalition-game device selection and branch-and-bound placement over a speed-feasible interval; convergence and AoI gains are simulated and omit measured actuator energy, positioning error, and hardware trials.
