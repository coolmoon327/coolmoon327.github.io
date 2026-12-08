---
{
  "title": "Searching Angle and Distance Hierarchically with Movable Antennas",
  "locale": "en",
  "slug": "movable-near-field-beam-training",
  "newsId": "news-20260904-movable-near-field-beam-training",
  "translationKey": "news-20260904-movable-near-field-beam-training",
  "generated": true,
  "date": "2026-09-04",
  "lastmod": "2026-12-08",
  "coverageStart": "2026-09-03",
  "coverageEnd": "2026-09-03",
  "module": "fields",
  "keywords": ["wireless-communications", "movable-antennas", "wireless-optimization"],
  "authors": ["Meihui Liu", "Qian Zhang", "Xuejun Cheng", "Yuhui Jiao", "Yunxiao Li", "Ju Liu"],
  "subjectIds": [],
  "workIds": ["arxiv-2609-03776"],
  "coverTone": "violet",
  "coverKicker": "NEAR-FIELD BEAM TRAINING",
  "coverTitle": "Search angle and range in stages",
  "coverPoints": ["Spherical-wave channel acquisition", "Movable antenna positions", "Hierarchical focused-beam codebook"],
  "description": "A public research record uses movable antenna positions and a hierarchical codebook to reduce joint angle–distance beam-training overhead in near-field systems.",
  "draft": false,
  "hidden": false,
  "archived": false
}
---

As antenna arrays grow electrically larger and carrier frequencies push deeper into millimeter-wave and sub-terahertz bands, wireless beams stop behaving like distant flashlights and start behaving like camera lenses. In the radiative near field, aiming in the right direction is no longer enough: energy must also converge at the right focal depth. Sweeping exhaustively across every angle–distance pair quickly consumes the training budget before useful data transmission can even begin.

In this work, Meihui Liu and colleagues turn antenna geometry itself into part of the search algorithm. By pairing movable antenna elements with hierarchical beam training, the transmitter narrows down the target angle–distance region stage by stage—much like framing a wide shot before zooming in—rather than probing every candidate focus on a dense two-dimensional grid.

## Spherical wavefronts couple angle and range

Classical far-field beam training rests on the plane-wave approximation: wavefronts arrive flat across the array, phase progresses linearly from element to element, and a one-dimensional angular codebook suffices. Inside the radiative near field, spherical wavefront curvature introduces a non-negligible nonlinear phase variation across the aperture that tightly couples bearing and propagation distance.

That geometric shift breaks one-dimensional search. Two users standing along the exact same azimuth but at different ranges present distinct phase signatures across the array; a beam aimed accurately in angle still loses gain if it focuses at the wrong depth. Channel acquisition therefore expands from a directional sweep to a joint angle–distance grid. Rather than treating the physical aperture as fixed and fighting this expansion purely through complex beamforming weights, the authors formulate a joint codebook and aperture-reconfiguration problem—using element placement to reshape both spatial channel sampling and focal sharpness.

## Hierarchical focusing with movable-aperture degrees of freedom

A hierarchical codebook prunes the two-dimensional search tree from coarse to fine. Each tier partitions the angle–distance plane into progressively smaller patches: upper layers illuminate broad regions, and their received power measurements select which child subset warrants closer inspection at the next stage.

The main design tension in any hierarchical scheme is beam shaping. Every codeword must sustain high, reasonably uniform gain across its assigned patch while suppressing sidelobe leakage into neighboring patches; otherwise, a noisy decision at an upper tier steers the search down the wrong branch. Fixed-position arrays can only adjust complex excitation weights over a static geometry, which limits how cleanly they can balance wide coarse-layer coverage against tight fine-layer focusing. Movable antennas introduce an extra spatial degree of freedom: co-optimizing element coordinates alongside beamforming weights lets the array adjust its effective aperture distribution and phase baselines, sharpening discrimination between adjacent angle–distance regions.

## Fewer RF probes meet physical actuation limits

In simulation, the movable-antenna hierarchical framework outperforms both conventional fixed-position arrays and far-field beam-training baselines. As with most near-field schemes, however, the exact training-overhead savings depend on aperture size, operating frequency, channel sparsity, and mobility rather than collapsing into a single universal reduction factor.

Just as importantly, cutting the number of RF pilot probes does not automatically guarantee faster end-to-end channel acquisition. Repositioning physical elements between hierarchical stages introduces electromechanical actuation latency, finite step resolution, and potential phase-calibration drift. Changing inter-element spacing also alters mutual coupling across the array, while blockage or user motion can cause the channel to evolve before the multi-stage search finishes. Whether fewer probes translate into shorter wall-clock acquisition time ultimately depends on how fast and how accurately the physical array can settle relative to the channel coherence time.

## Research notes

> **Hierarchical Beam Training and Codebook Design for Movable Antenna-Assisted Near-Field Systems**
>
> Authors: Meihui Liu, Qian Zhang, Xuejun Cheng, Yuhui Jiao, Yunxiao Li, and Ju Liu.
>
> Status: Public arXiv preprint record dated 3 September 2026.
>
> Scope of public evidence: The paper formulates movable-antenna-assisted hierarchical beam training and focused-beam codebook design for joint angle–distance channel acquisition, benchmarked in simulation against fixed-position and far-field baselines.
>
> Boundaries and limits: The public record does not include over-the-air hardware measurements or actuation-overhead modeling, nor does it establish robustness under calibration drift, mutual coupling, blockage, or fast time-varying channels.
>
> [Primary record](https://arxiv.org/abs/2609.03776)
