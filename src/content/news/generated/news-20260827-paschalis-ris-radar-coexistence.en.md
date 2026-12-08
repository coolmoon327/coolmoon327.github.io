---
{
  "title": "Prof. Paschalis C. Sofotasios on Detection Under Radar and RIS Uncertainty",
  "locale": "en",
  "slug": "paschalis-ris-radar-coexistence",
  "newsId": "news-20260827-paschalis-ris-radar-coexistence",
  "translationKey": "news-20260827-paschalis-ris-radar-coexistence",
  "generated": true,
  "date": "2026-08-27",
  "lastmod": "2026-12-08",
  "coverageStart": "2026-08-24",
  "coverageEnd": "2026-08-24",
  "module": "advisors",
  "keywords": ["wireless-communications", "ris", "isac"],
  "authors": ["Rawan Derbas", "Shimaa Naser", "Hamad Yahya", "Sanjeev Gurugopinath", "Paschalis C. Sofotasios", "Sami Muhaidat"],
  "subjectIds": ["paschalis-sofotasios"],
  "workIds": ["doi-10-48550-arxiv-2608-23422"],
  "focusSubjectId": "paschalis-sofotasios",
  "coverTone": "ocean",
  "coverKicker": "ADVISOR RESEARCH",
  "coverTitle": "Detection when radar and RIS phases are uncertain",
  "coverPoints": ["Uncoordinated radar interference", "Non-coherent and mismatched coherent detectors", "Closed-form low-to-moderate-SINR analysis"],
  "description": "Prof. Paschalis C. Sofotasios and coauthors develop practical detectors for RIS-assisted radar-communication coexistence when interference phase and channel information are uncertain.",
  "draft": false,
  "hidden": false,
  "archived": false
}
---

Sharing spectrum between radar and cellular networks rarely means sharing clocks, phases, or channel estimates. When a communication user operates inside a radar exclusion zone, the receiver faces compounded uncertainty: uncoordinated radar transmissions inject interference with an untrackable phase, while phase-configuration errors across a reconfigurable intelligent surface (RIS) erode the alignment that coherent demodulation depends on. In a recent preprint, Prof. Paschalis C. Sofotasios and coauthors develop practical detection rules built explicitly for this incomplete-information regime.

## Treating radar phase as a nuisance parameter

Detectors that assume clean instantaneous channel state information (CSI) or accurate interference-phase tracking can yield tidy derivations yet fail quickly under uncoordinated coexistence. Rather than forcing the receiver to estimate every inaccessible phase variable before decoding, the authors model the unknown radar interference phase as a statistical nuisance parameter and design decision statistics directly around the information genuinely available at the receiver.

## Two detectors matched to two information budgets

The study spans two distinct receiver operating points:

- **Non-coherent detection (no instantaneous CSI):** Explicitly embeds RIS phase uncertainty into the observation model, deriving an exact likelihood formulation and reducing it to a closed-form detector in the low-to-moderate signal-to-interference-plus-noise ratio (SINR) regime.
- **Mismatched coherent detection (imperfect CSI):** Addresses receivers that possess noisy channel estimates, characterizing error performance through pairwise-error-probability (PEP) analysis evaluated via Gauss–Chebyshev quadrature.

Together, the two architectures map out a concrete information-budget trade-off: eliminating instantaneous CSI overhead altogether versus exploiting imperfect estimates while quantifying the exact penalty of model mismatch.

## Near-ML performance and remaining boundaries

Across the modeled channel and SINR regimes, analytical and numerical results place the proposed closed-form non-coherent detector close to the optimal maximum-likelihood (ML) rule—without tracking the radar interference phase. While this highlights how redefining the estimation target can buy robustness in coexistence links, the current evidence remains analytical and simulation-based; hardware-level impairments and broader field propagation conditions remain to be tested.

## Research notes

> **RIS-Assisted Radar-Communication Coexistence: Detection Analysis with Channel Uncertainties**
>
> Authors: Rawan Derbas, Shimaa Naser, Hamad Yahya, Sanjeev Gurugopinath, Paschalis C. Sofotasios, and Sami Muhaidat.
>
> Status: Public preprint record dated 24 August 2026.
>
> Core contribution: Derives a closed-form non-coherent detector (for low-to-moderate SINR without instantaneous CSI) and a mismatched coherent detector with Gauss–Chebyshev PEP analysis for RIS-assisted links under uncoordinated radar interference and RIS phase uncertainty.
>
> Limits: Results are analytical and numerical within the stated channel, RIS-error, and SINR models, without hardware measurements or out-of-model field validation.
>
> [Primary record](https://doi.org/10.48550/arXiv.2608.23422)
