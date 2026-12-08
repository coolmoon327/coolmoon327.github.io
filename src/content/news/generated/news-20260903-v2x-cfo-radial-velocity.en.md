---
{
  "title": "Separating Vehicle Doppler from Oscillator Drift with Two-Way CFO",
  "locale": "en",
  "slug": "v2x-cfo-radial-velocity",
  "newsId": "news-20260903-v2x-cfo-radial-velocity",
  "translationKey": "news-20260903-v2x-cfo-radial-velocity",
  "generated": true,
  "date": "2026-09-03",
  "lastmod": "2026-12-08",
  "coverageStart": "2026-09-02",
  "coverageEnd": "2026-09-02",
  "module": "fields",
  "keywords": ["wireless-communications", "isac"],
  "authors": ["Mohamed Elamine Benattia", "Huseyin Arslan"],
  "subjectIds": [],
  "workIds": ["arxiv-2609-02258"],
  "coverTone": "ocean",
  "coverKicker": "5G NR V2X SENSING",
  "coverTitle": "Add for velocity, subtract for clock drift",
  "coverPoints": ["Downlink and uplink PT-RS", "Closed-form radial velocity", "Compact scalar feedback"],
  "description": "A public preprint combines downlink and uplink carrier-frequency-offset estimates to separate radial Doppler from oscillator mismatch in a 5G NR V2X link.",
  "draft": false,
  "hidden": false,
  "archived": false
}
---

For pure data reception, an OFDM receiver does not care why a carrier drifts—it estimates the composite carrier frequency offset (CFO), corrects it, and moves on. Turn that same link into a velocity sensor, however, and the shortcut breaks down. A single one-way CFO measurement conflates two distinct physical effects: motion-induced Doppler shift from a moving vehicle and hardware frequency drift between the transmitter and receiver local oscillators (LOs). From one direction alone, the receiver cannot tell how much of the shift reflects speed and how much is simply clock mismatch.

In a recent preprint, Mohamed Elamine Benattia and Huseyin Arslan sidestep that ambiguity by exploiting the two-way structure of a 5G NR time-division-duplex (TDD) V2X link. Rather than designing a bespoke sensing waveform, they repurpose standard synchronization pilots across both directions to turn routine link maintenance into network-assisted radial-velocity estimation.

## Bidirectional sign symmetry: add for speed, subtract for drift

The scheme draws on phase-tracking reference signals (PT-RS) already transmitted on the 5G NR downlink (PDSCH) and uplink (PUSCH) shared channels. Both the roadside base station and the vehicle extract a CFO estimate on their respective receive links, creating a paired bidirectional observation.

The separation hinges on the opposite sign symmetry of the two impairments when transmission reverses. Under the paper's signal model, radial Doppler and relative LO offset enter the downlink and uplink CFO observations with complementary signs. Adding the two directional estimates cancels the oscillator mismatch and isolates radial Doppler—directly yielding radial velocity—while subtracting them removes the motion term to recover the relative LO offset. Instead of forcing a single measurement to disentangle two physically superposed phenomena, the two-way link geometry resolves the confounding algebraically.

## Closed-form estimation, scalar feedback, and theoretical limits

Because the separation reduces to a direct algebraic combination, the resulting estimator is non-iterative and closed form. On the air interface, the vehicle only needs to return a compact scalar CFO report on the uplink, keeping signaling overhead light. The authors also note that the procedure can be co-scheduled with 5G NR round-trip-time (RTT) positioning events, allowing range and radial velocity to ride on a shared link-level exchange—a natural fit for integrated sensing and communication (ISAC) in vehicular networks.

To benchmark accuracy, the paper derives an idealized Cramér–Rao lower bound (CRLB) and reports that a linear phase-slope estimator reaches this bound in the high-SNR regime. Beyond the clean theoretical baseline, the authors probe where practical degradations enter, evaluating sensitivity to angle-of-arrival (AoA) uncertainty, multipath propagation, and mismatch between downlink and uplink RF chains.

## Standards alignment meets roadside reality

Aligning directly with 5G NR PDSCH and PUSCH PT-RS procedures gives the method a realistic path into existing cellular V2X stacks without inventing new reference signals. Yet the leap from link-level symmetry to live roadways is nontrivial. TDD scheduling gaps between downlink and uplink slots, vehicle acceleration, line-of-sight blockage, independent RF-chain impairments, and rapidly evolving multipath can all chip away at the reciprocity the two-way cancellation depends on. Because current results come from analytical modeling and numerical evaluation, confirming how tightly that symmetry holds on real roads remains the decisive test.

## Research notes

> **Bidirectional CFO Separation for Radial Velocity Estimation In 5G NR TDD V2X Links**
>
> Authors: Mohamed Elamine Benattia and Huseyin Arslan (arXiv preprint posted 2 September 2026).
>
> Core contribution: Combines 5G NR TDD downlink and uplink PT-RS carrier-frequency-offset estimates in a non-iterative, closed-form estimator to separate radial Doppler from relative local-oscillator offset, with discussion of NR RTT co-scheduling and idealized CRLB performance.
>
> Scope and limits: Current findings rely on link-level analysis and numerical simulation rather than roadside field trials, and do not exhaustively cover all scheduling-gap, acceleration, multipath, and RF-chain-mismatch regimes.
>
> [Primary record](https://arxiv.org/abs/2609.02258)
