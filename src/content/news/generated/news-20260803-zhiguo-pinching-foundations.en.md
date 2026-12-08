---
{
  "title": "Prof. Zhiguo Ding: foundations, placement, and security for pinching antennas",
  "locale": "en",
  "slug": "zhiguo-pinching-foundations",
  "newsId": "news-20260803-zhiguo-pinching-foundations",
  "translationKey": "news-20260803-zhiguo-pinching-foundations",
  "generated": true,
  "date": "2026-08-03",
  "lastmod": "2026-12-08",
  "coverageStart": "2024-12-03",
  "coverageEnd": "2025-07-17",
  "module": "advisors",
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
  "focusSubjectId": "zhiguo-ding",
  "coverTone": "amber",
  "coverKicker": "ADVISOR RESEARCH",
  "coverTitle": "An early pinching-antenna research arc",
  "coverPoints": [
    "System model",
    "Placement rules",
    "Secrecy"
  ],
  "description": "Traces pinching antennas from a waveguide system model through closed-form placement and secrecy control, before the field’s latest prototype claims.",
  "draft": false,
  "hidden": false,
  "archived": false
}
---

Turning a novel RF concept into a rigorous research program requires three sequential building blocks: an analytical system model, interpretable optimization structure, and proof that its degrees of freedom serve concrete network objectives. Prof. Zhiguo Ding’s three foundational pinching-antenna papers trace that arc from first principles.

## System abstraction, closed-form placement, and secrecy control

In [Flexible-Antenna Systems: A Pinching-Antenna Perspective](https://doi.org/10.1109/TCOMM.2025.3555866), dielectric pinches along a waveguide are modeled as reconfigurable radiating points: single-waveguide placement governs line-of-sight path loss, multiple pinches on a shared feed naturally motivate NOMA, and multi-waveguide setups map onto MISO interference channels—giving the field its shared analytical vocabulary.

[Analytical Optimization for Antenna Placement](https://arxiv.org/abs/2507.13307) then derives closed-form placement rules across OMA and NOMA objectives rather than leaving location choice to black-box search: fairness-oriented OMA balances across users, while at high SNR greedy OMA and fairness-oriented NOMA converge toward the user nearest the waveguide. Finally, [Pinching-Antenna Systems for Physical Layer Security](https://doi.org/10.1109/LWC.2025.3624885) turns geometry into a secrecy lever—pairing amplitude reinforcement, eavesdropper phase nulling, and coalition-game activation with Shapley-value attribution over discrete pre-installed points. Together, these papers build the analytical baseline while leaving coupling loss, channel acquisition, actuation latency, and physical hardware tests as the decisive next gates.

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
