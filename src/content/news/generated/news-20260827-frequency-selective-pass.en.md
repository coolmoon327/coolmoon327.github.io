---
{
  "title": "When a Long Pinching-Antenna Waveguide Stops Looking Frequency-Flat",
  "locale": "en",
  "slug": "frequency-selective-pass",
  "newsId": "news-20260827-frequency-selective-pass",
  "translationKey": "news-20260827-frequency-selective-pass",
  "generated": true,
  "date": "2026-08-27",
  "lastmod": "2026-12-08",
  "coverageStart": "2026-08-21",
  "coverageEnd": "2026-08-21",
  "module": "interests",
  "keywords": ["pinching-antennas", "wireless-communications"],
  "authors": ["Chongjun Ouyang", "Hao Jiang", "Zhiguo Ding", "Robert Schober"],
  "subjectIds": [],
  "workIds": ["arxiv-2608-21020"],
  "coverTone": "amber",
  "coverKicker": "CHANNEL MODELING",
  "coverTitle": "Large apertures create delay spread",
  "coverPoints": ["Toeplitz frequency-selective channel model", "Limits of frequency-flat rate estimates", "Placement aware of bandwidth and aperture"],
  "description": "A public preprint shows how differential waveguide delays can make large pinching-antenna systems frequency-selective and distort frequency-flat rate estimates.",
  "draft": false,
  "hidden": false,
  "archived": false
}
---

A major appeal of pinching-antenna systems (PASS) is using a long dielectric waveguide to bring radiating elements right next to users, slashing free-space path loss. Yet that same physical aperture introduces differential guided-wave propagation delays across segments. Once both the waveguide aperture and signal bandwidth grow large, those delay differences break the standard narrowband, frequency-flat channel assumption. In this preprint, Chongjun Ouyang, Hao Jiang, Zhiguo Ding, and Robert Schober model the resulting frequency selectivity and quantify how badly flat-channel approximations can mislead system design.

## A Toeplitz frequency-selective channel for segmented waveguides

Studying an uplink with a segmented dielectric waveguide and one active pinching antenna per segment, the authors retain the differential propagation delays across waveguide-assisted paths and cast the wideband channel into a **Toeplitz block representation**. This changes what antenna placement optimizes: aligning carrier phases suffices in a narrowband approximation, but over wideband channels, delay spread across the aperture shapes the frequency response and must be accounted for directly.

## Scaling laws for frequency-flat rate overestimation

Under infinite-blocklength transmission, the paper derives single-user achievable rates and multiuser sum-rates under both joint and parallel decoding. For carrier-phase-aligned single-user transmission, the frequency-flat model strictly overestimates the true frequency-selective rate, following two distinct scaling regimes:

- **Small delay spread:** The rate overestimation grows approximately **quadratically** with delay spread.
- **Large-aperture regime:** A lower bound on overestimation grows at least **double logarithmically** with aperture (or equivalently with delay spread).

The authors further extend the framework to finite-blocklength transmission via cyclic-prefix single-carrier frequency-domain equalization (CP-SC-FDE), linking the channel model to practical short-packet links.

## Bandwidth- and aperture-aware placement

Using the frequency-selective model, the paper introduces an element-wise pinching-antenna placement algorithm. Analytical evaluations show consistent rate gains over placement optimized under a frequency-flat approximation, with the largest margins emerging at wide bandwidths and large apertures. Because the work is analytical, experimental measurements are still needed to see how waveguide attenuation, pinching coupling efficiency, synchronization error, and RF hardware frequency response interact with modeled delay spread in physical deployments.

## Research notes

> **Frequency-Selective Pinching-Antenna Systems**
>
> Authors: Chongjun Ouyang, Hao Jiang, Zhiguo Ding, and Robert Schober.
>
> Status: Public preprint record dated 21 August 2026.
>
> Core contribution: Derives a Toeplitz block frequency-selective channel model capturing differential waveguide delays in large PASS apertures, establishes quadratic and double-logarithmic scaling bounds on frequency-flat rate overestimation across infinite- and finite-blocklength (CP-SC-FDE) regimes, and proposes frequency-selective-aware element-wise placement.
>
> Limits: Results are analytical under the stated channel and transmission models and do not yet quantify hardware-level waveguide loss, coupling, synchronization error, or measured RF response.
>
> [Primary record](https://arxiv.org/abs/2608.21020)
