---
{
  "title": "Muhammad Shahzad Arif: how learned anti-jamming systems can be misled",
  "locale": "en",
  "slug": "shahzad-anti-jamming-retrospective",
  "newsId": "news-20260803-shahzad-anti-jamming-retrospective",
  "translationKey": "news-20260803-shahzad-anti-jamming-retrospective",
  "generated": true,
  "date": "2026-08-03",
  "lastmod": "2026-12-08",
  "coverageStart": "2024-11-17",
  "coverageEnd": "2026-06-04",
  "module": "interests",
  "keywords": [
    "anti-jamming",
    "adversarial-wireless-learning",
    "reinforcement-learning",
    "physical-layer-security",
    "secure-6g",
    "learning-enabled-wireless",
    "resilient-wireless"
  ],
  "authors": [
    "Muhammad Shahzad Arif",
    "Yuhang Shen",
    "Sami Muhaidat",
    "Paschalis C. Sofotasios",
    "Antonios Argyriou"
  ],
  "subjectIds": [
    "muhammad-shahzad-arif",
    "sami-muhaidat",
    "paschalis-sofotasios"
  ],
  "workIds": [
    "doi-10-1109-jsac-2026-3700139",
    "doi-10-1109-pimrc62392-2025-11275524",
    "doi-10-1109-mecom61498-2024-10881377"
  ],
  "focusSubjectId": "muhammad-shahzad-arif",
  "coverTone": "rose",
  "coverKicker": "COLLABORATOR RESEARCH",
  "coverTitle": "Stress-testing learned defenses",
  "coverPoints": [
    "Black-box jamming",
    "Bait tactics",
    "Sensing errors"
  ],
  "description": "Shows how black-box jammers, baited rewards, and sensing errors can undermine learned defenses across three public simulation studies.",
  "draft": false,
  "hidden": false,
  "archived": false
}
---

Reinforcement-learning anti-jamming radios adapt channels and modes from experience, yet those observable reactions expose a new attack surface to an adaptive adversary. Across three studies, Muhammad Shahzad Arif and coauthors stress-test learned wireless defenses along three distinct fronts: black-box behavioral exploitation, reward manipulation, and imperfect attacker sensing.

## Black-box probing, baited rewards, and accidental randomization

- **Black-box exploitation (JSAC):** [Outsmarting the Smart](https://doi.org/10.1109/JSAC.2026.3700139) shows that interaction- and optimization-driven reactive jammers need no access to victim weights—repeated observable behavior alone suffices to steer learned links into suboptimal regimes at lower power than conventional reactive jamming.
- **Corrupting learned experience (PIMRC):** [Bait Tactics](https://doi.org/10.1109/PIMRC62392.2025.11275524) targets a deep-RL cognitive radio equipped with backscatter and energy harvesting by manipulating state transitions and reward variance, cutting simulated victim throughput by up to **72%** while saving up to **67%** jammer power relative to standard reactive jamming.
- **Imperfect sensing as unintended diversity (MECOM):** The [hardware-impairments study](https://doi.org/10.1109/MECOM61498.2024.10881377) surfaces a counterintuitive twist—false alarms and missed detections randomize an attacker’s pattern, making an imperfect jammer harder for an RL defender to track and potentially more disruptive at equal power than an idealized jammer.

Together, these numerical benchmarks shift anti-jamming evaluation beyond static baselines toward adaptive, feedback-corrupting, and stochastic adversaries, setting a stricter agenda ahead of over-the-air validation.

## Research notes

> ### Outsmarting the Smart: Intelligent Jamming Strategies Against AI-Empowered Anti-Jamming Frameworks
>
> - **Authors:** Muhammad Shahzad Arif, Yuhang Shen, Sami Muhaidat, Paschalis C. Sofotasios
> - **Status:** Published journal article
> - **Primary source:** [IEEE Journal on Selected Areas in Communications](https://doi.org/10.1109/JSAC.2026.3700139)
> **Evidence note:** Public abstract does not quantify every claim; validation is numerical benchmarking rather than over-the-air deployment.
>
> ### Bait Tactics: Misleading DRL-Based Cognitive Anti-Jamming Communications via Adversarial Learning
>
> - **Authors:** Muhammad Shahzad Arif, Sami Muhaidat, Paschalis C. Sofotasios
> - **Status:** Published conference paper
> - **Primary source:** [IEEE PIMRC](https://doi.org/10.1109/PIMRC62392.2025.11275524)
> **Evidence note:** The 72% throughput loss and 67% jammer-power saving apply to the paper’s reported simulation scenario.
>
> ### Performance of AI-Empowered Anti-Jamming Communications under Hardware Impairments
>
> - **Authors:** Muhammad Shahzad Arif, Sami Muhaidat, Antonios Argyriou, Paschalis C. Sofotasios
> - **Status:** Published conference paper
> - **Primary source:** [IEEE MECOM](https://doi.org/10.1109/MECOM61498.2024.10881377)
> **Evidence note:** Findings follow from the evaluated sensing-error and learning model and do not span every radio impairment or waveform.
