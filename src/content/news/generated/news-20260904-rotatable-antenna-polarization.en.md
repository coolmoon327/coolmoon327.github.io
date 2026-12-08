---
{
  "title": "Rotating an Antenna Also Rotates Its Polarization Basis",
  "locale": "en",
  "slug": "rotatable-antenna-polarization",
  "newsId": "news-20260904-rotatable-antenna-polarization",
  "translationKey": "news-20260904-rotatable-antenna-polarization",
  "generated": true,
  "date": "2026-09-04",
  "lastmod": "2026-12-08",
  "coverageStart": "2026-09-03",
  "coverageEnd": "2026-09-03",
  "module": "fields",
  "keywords": ["wireless-communications", "movable-antennas", "ris", "wireless-optimization"],
  "authors": ["Chao Zhang", "Ruizhe Long", "Boon-Hee Soong", "Ying-Chang Liang"],
  "subjectIds": [],
  "workIds": ["arxiv-2609-03484"],
  "coverTone": "rose",
  "coverKicker": "SPATIAL–POLARIZATION DESIGN",
  "coverTitle": "Direction gain can create polarization loss",
  "coverPoints": ["Rotatable antenna orientation", "Dual-polarized RIS", "Joint power-minimizing optimization"],
  "description": "A public preprint jointly optimizes rotatable antennas, polarization states, beamforming, and a dual-polarized RIS for symbiotic radio links.",
  "draft": false,
  "hidden": false,
  "archived": false
}
---

Turning an antenna toward a stronger path sounds straightforward—much like tilting a spotlight toward a mirror. In electromagnetics, however, physical rotation alters more than where the main lobe points: it rotates the antenna's local polarization basis along with it. Chasing directional gain without tracking that coordinate twist can quietly introduce polarization mismatch, giving back a sizable fraction of the link improvement just earned.

In a new preprint, Chao Zhang, Ruizhe Long, Boon-Hee Soong, and Ying-Chang Liang examine this spatial–polarization coupling in a symbiotic radio system assisted by a dual-polarized reconfigurable intelligent surface (RIS). Their central argument is clean: once antennas can physically rotate in front of a dual-polarized surface, spatial orientation and polarization states can no longer be designed in separate silos.

## Fighting double fading without breaking polarization alignment

In an RIS-empowered symbiotic radio network, the reflected signal traverses two propagation hops—from transmitter to surface and from surface to receiver—exposing the cascade to severe double fading. Physically reorienting the antennas helps counter that loss by focusing directional illumination onto the RIS and sharpening reception along the cascaded path.

Yet a dual-polarized RIS manipulates waves across two orthogonal polarization channels. Because rotating an antenna transforms its local polarization coordinates, configuring the transmitter, receiver, and RIS as if those axes stayed fixed invites polarization mismatch across the cascade. The optimization therefore has to track both the directional pattern and the shifting polarization basis simultaneously so that spatial gain and polarization alignment reinforce rather than undercut each other.

## Coupling four control domains in one non-convex problem

The authors cast the system design as a transmit-power minimization problem over four tightly coupled variable blocks: digital beamforming, physical antenna rotation angles, transmitter and receiver polarization states, and dual-polarized RIS phase shifts. The solution must simultaneously satisfy rate targets for both the primary and secondary transmissions while capping the interference temperature experienced by outside users beyond the symbiotic-radio partnership.

Because these control variables enter multiplicatively through the cascaded spatial–polarization channel—and carry non-convex geometric constraints on phases, polarizations, and orientations—the joint formulation is highly non-convex. To make it tractable, the authors decompose the problem within an alternating optimization (AO) loop, matching each block to a tailored solver: semidefinite programming (SDP) for convexified matrix subproblems, difference-of-convex (DC) programming for non-convex difference structures, and Riemannian conjugate gradient (RCG) descent to update variables directly on smooth constraint manifolds.

## Bringing hardware constraints into focus

Continuous, independent mechanical rotation at every antenna element offers maximum mathematical flexibility, but it is costly and slow to actuate in practice. To narrow that gap, the paper introduces two lower-complexity control schemes: a shared-subarray design, where elements within a subarray share a single rotation angle, and a discrete-codebook design that restricts orientations to a finite set of preset angles.

In the reported simulations, both simplified schemes trim rotation control complexity while keeping transmit power close to the full continuous-rotation benchmark. Across the evaluated scenarios, the polarization-aware designs also require less transmit power than fixed-orientation and polarization-unaware baselines.

Translating those numerical power savings into a physical RF front end still hinges on practical hardware realities. Actuator precision, mechanical rotation latency under time-varying channels, polarization calibration stability across angles, insertion and cross-polarization losses in a dual-polarized RIS, and cross-domain signaling overhead all remain outside the current simulation study—and together they will determine how much of the theoretical gain survives real-world deployment.

## Research notes

> **Polarization-Aware Rotatable Antennas for RIS-Empowered Symbiotic Radios**
>
> Authors: Chao Zhang, Ruizhe Long, Boon-Hee Soong, and Ying-Chang Liang
>
> Date: 3 September 2026 (arXiv preprint)
>
> Core contribution: Models how physical antenna rotation shifts the local polarization basis in a dual-polarized RIS-assisted symbiotic radio system; jointly minimizes transmit power across digital beamforming, antenna orientations, TX/RX polarization states, and dual-polarized RIS phases via alternating optimization (combining SDP, DC programming, and Riemannian conjugate gradient); and introduces shared-subarray and discrete-codebook low-complexity variants.
>
> Scope and limits: Findings are simulation-based and do not yet capture measured hardware effects such as actuator accuracy, rotation latency, polarization calibration drift, dual-polarized RIS losses, or control overhead.
>
> [Primary record](https://arxiv.org/abs/2609.03484)
