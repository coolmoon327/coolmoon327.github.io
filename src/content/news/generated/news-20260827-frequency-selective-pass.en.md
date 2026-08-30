---
{
  "title": "When a Long Pinching-Antenna Waveguide Stops Looking Frequency-Flat",
  "locale": "en",
  "slug": "frequency-selective-pass",
  "newsId": "news-20260827-frequency-selective-pass",
  "translationKey": "news-20260827-frequency-selective-pass",
  "generated": true,
  "date": "2026-08-27",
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

Pinching-antenna systems are often attractive because a long dielectric waveguide can bring radiating points closer to users. The same large physical aperture, however, creates different guided-wave delays before signals reach those points. A new public preprint asks when those delays become too important for a frequency-flat channel model to ignore.

## Aperture creates a delay-spread problem

The paper studies an uplink with a segmented dielectric waveguide and one active pinching antenna per segment. Signals arriving through different waveguide-assisted paths experience different propagation delays. The authors retain those delays and derive a Toeplitz block representation for the resulting frequency-selective channel.

That modeling choice changes the interpretation of antenna placement. Aligning carrier phases can improve a narrowband approximation while still leaving a wideband waveform exposed to delay spread across the aperture.

## Frequency-flat estimates can be optimistic

For infinite-blocklength transmission, the work characterizes a single-user rate and multiuser sum-rates under joint and parallel decoding. In the carrier-phase-aligned single-user case, the frequency-flat model overestimates the rate computed with the frequency-selective model.

The abstract reports two scaling observations. For small delay spread, the overestimation grows approximately quadratically. In the large-aperture regime, a lower bound grows at least double logarithmically with aperture, or equivalently with delay spread. The paper also extends the analysis to finite blocklength using cyclic-prefix single-carrier frequency-domain equalization.

## Placement should depend on bandwidth as well as geometry

An element-wise optimization method chooses pinching-antenna positions using the frequency-selective model. The reported analytical results indicate that frequency-selective-aware placement improves achievable rate relative to placement based on the frequency-flat approximation, especially for large bandwidths and apertures.

The limitation is equally important: these conclusions follow from the stated channel and transmission models. Measurement campaigns are still needed to determine how much modeled delay spread, waveguide loss, coupling, synchronization error, and hardware response interact in a physical deployment.

## Research notes

> **Frequency-Selective Pinching-Antenna Systems**
>
> Authors: Chongjun Ouyang, Hao Jiang, Zhiguo Ding, and Robert Schober.
>
> Status: Public preprint record dated 21 August 2026.
>
> What the public evidence establishes: The work models waveguide-aperture delay spread, quantifies frequency-flat rate overestimation, and proposes frequency-selective-aware pinching-antenna placement for infinite- and finite-blocklength regimes.
>
> Limits: The available record is analytical; it does not establish the size of these effects in a particular measured hardware deployment.
>
> [Primary record](https://arxiv.org/abs/2608.21020)
