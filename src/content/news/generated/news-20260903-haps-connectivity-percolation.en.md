---
{
  "title": "When Does a HAPS Network Become Continuously Connected?",
  "locale": "en",
  "slug": "haps-connectivity-percolation",
  "newsId": "news-20260903-haps-connectivity-percolation",
  "translationKey": "news-20260903-haps-connectivity-percolation",
  "generated": true,
  "date": "2026-09-03",
  "lastmod": "2026-12-08",
  "coverageStart": "2026-09-02",
  "coverageEnd": "2026-09-02",
  "module": "fields",
  "keywords": ["wireless-communications", "non-terrestrial-networks"],
  "authors": ["Hao Lin", "Mustafa A Kishk", "Mohamed-Slim Alouini"],
  "subjectIds": [],
  "workIds": ["arxiv-2609-02536"],
  "coverTone": "amber",
  "coverKicker": "LARGE-SCALE CONNECTIVITY",
  "coverTitle": "Density creates a connectivity phase transition",
  "coverPoints": ["Direct, gateway, and hybrid HAPS", "Percolation probability", "Bounds on critical deployment density"],
  "description": "A public preprint uses percolation theory to analyze when direct, gateway-assisted, and hybrid HAPS deployments form large-scale continuous coverage.",
  "draft": false,
  "hidden": false,
  "archived": false
}
---

High-altitude platform stations (HAPSs) offer a way to extend wireless coverage across vast regions where laying fiber or building dense cellular grids is impractical. Even when each stratospheric platform illuminates a wide footprint on the ground, scattering platforms randomly across a territory can easily produce a patchwork of isolated coverage islands—leaving users locally served while long-range paths fracture at the gaps between footprints.

A new arXiv preprint applies percolation theory to pin down when this fragmented geometry merges into a continuous, network-wide fabric. The analysis shifts the question from single-user link availability to the system-level threshold at which an unbounded random network forms a spanning connected component.

## How three architectures reshape random network topology

The authors evaluate three distinct deployment paradigms: direct HAPS-to-device access, gateway-assisted relaying (HAPS-to-gateway-to-device), and a hybrid architecture that supports both paths simultaneously.

Under direct access, global connectivity hinges on aerial platform density and the reach of air-to-ground links. Introducing terrestrial gateways adds a second spatial layer, making the distribution of ground stations a co-determinant of end-to-end reach. The hybrid design allows traffic to traverse either link type, enriching the edge structure of the random connectivity graph and widening the set of viable paths. Because each architecture induces a different underlying random topology, each obeys its own critical density threshold for large-scale continuity.

## Percolation probability and the density-driven phase transition

To capture this structural shift, the study centers on percolation probability—the metric separating the subcritical regime, where links coalesce only into finite, disconnected clusters, from the supercritical regime, where a network-spanning giant component emerges with strictly nonzero probability.

Increasing either HAPS density or terrestrial gateway density drives a sharp phase transition in which percolation probability jumps from zero to a positive value. For the coverage models examined, the authors derive analytical lower and upper bounds on the critical density curve; numerical evaluations confirm that the empirical transition curve lies within these theoretical envelopes.

## From analytical bounds to real-world deployment limits

Well-bracketed critical regions give network planners a practical filter before committing to granular site engineering. The lower bound flags under-provisioned densities that remain trapped in fragmented subcritical clusters, while the upper bound guards against costly over-provisioning—helping operators weigh upfront capital trade-offs across direct, gateway-assisted, and hybrid designs.

As an asymptotic abstraction grounded in infinite stochastic geometry, percolation analysis stops short of a field-ready site plan. In operational deployments, finite geographic boundaries, terrain obstruction, atmospheric attenuation, backhaul bottlenecks, onboard energy budgets, hardware failures, regulatory constraints, and spatially correlated node placement can all shift the true connectivity threshold away from idealized bounds.

## Research notes

> **Connectivity of HAPS-Based Solutions for Large-Scale Wireless Networks: A Percolation Theory Analysis**
>
> Authors: Hao Lin, Mustafa A Kishk, and Mohamed-Slim Alouini.
>
> Status: Public arXiv preprint posted on 2 September 2026.
>
> Scope: Applies percolation theory to direct, gateway-assisted, and hybrid HAPS networks, characterizing density-driven connectivity phase transitions and deriving analytical lower and upper bounds on critical density curves.
>
> Limits: Asymptotic results from infinite random-geometry models do not substitute for finite-site design, nor do they capture realistic propagation, correlated infrastructure placement, reliability, or full deployment economics.
>
> [Primary record](https://arxiv.org/abs/2609.02536)
