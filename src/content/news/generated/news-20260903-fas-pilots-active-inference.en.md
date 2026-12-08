---
{
  "title": "Choosing Fluid-Antenna Ports Without Measuring Them All",
  "locale": "en",
  "slug": "fas-pilots-active-inference",
  "newsId": "news-20260903-fas-pilots-active-inference",
  "translationKey": "news-20260903-fas-pilots-active-inference",
  "generated": true,
  "date": "2026-09-03",
  "lastmod": "2026-12-08",
  "coverageStart": "2026-09-02",
  "coverageEnd": "2026-09-02",
  "module": "fields",
  "keywords": ["wireless-communications", "movable-antennas", "wireless-optimization", "resource-allocation"],
  "authors": ["Kian Fotovat", "Kamran Fotovat", "Zijun Wang"],
  "subjectIds": [],
  "workIds": ["arxiv-2609-02642"],
  "coverTone": "violet",
  "coverKicker": "FLUID ANTENNA SYSTEMS",
  "coverTitle": "Select ports and pilots from one belief",
  "coverPoints": ["Partial channel observations", "Expected-free-energy selection", "Rate, information, and switching tradeoff"],
  "description": "A public preprint jointly selects fluid-antenna ports and pilot measurements from a spatiotemporal belief over unobserved channels.",
  "draft": false,
  "hidden": false,
  "archived": false
}
---

The appeal of a fluid antenna system (FAS) is simple: instead of being locked to fixed radiating elements, the transceiver can activate a small subset of ports across a dense, sub-wavelength spatial grid to ride constructive fading peaks. Yet that agility immediately runs into a circular dilemma. Picking the strongest ports seems to require knowing the channel across every candidate position, while sounding hundreds of positions with pilots can burn through the very spectral efficiency and latency budget the architecture was built to save.

In a September 2026 preprint, Kian Fotovat, Kamran Fotovat, and Zijun Wang break that loop by refusing to treat channel estimation as a fixed upfront tax. Rather than separating sounding from port activation, their transmitter folds **service-port selection** and **pilot allocation** into a single online Bayesian inference and control loop. The system never pretends to hold a complete channel map; instead, it maintains a probabilistic belief over the entire candidate grid and spends pilots only where resolving uncertainty can actually change a decision.

## A spatiotemporal Gaussian belief over unseen ports

Skipping measurements would be hopeless if every candidate port behaved like an independent draw. Physical channels, however, carry strong structure in both space and time: ports packed within a fraction of a wavelength sample overlapping electromagnetic fields, and channels evolve gradually across consecutive slots rather than resetting from scratch. Measuring one port does not pinpoint its neighbors, but it meaningfully narrows what they can be.

The authors' generative model encodes this structure by pairing **sub-wavelength spatial correlation** with an **autoregressive temporal prior**, maintaining a joint Gaussian belief over all candidate ports—including those left unsounded in the current slot. The distinction matters because it separates unmeasured ports from unknown ones. An unsounded location is not patched with a brittle point estimate; it carries a full posterior distribution whose variance reflects nearby observations and recent history. The transmitter can then tell which unmeasured ports are already tightly constrained and which ones harbor decision-critical uncertainty.

## Expected free energy: balancing rate, information, and switching

Once uncertainty is quantified across the grid, each time slot becomes a three-way trade-off: transmit on the ports most likely to deliver high throughput right now, direct pilots toward locations where a measurement yields the highest epistemic payoff, and avoid hopping ports needlessly.

The paper frames both choices under **active inference**, optimizing a single **expected-free-energy (EFE)** objective that jointly selects the served ports and the piloted subset. Inside that objective, pragmatic utility (achievable sum rate) competes directly against epistemic value (information gain over the channel belief) and a port-switching cost. Because exhaustive search over dense spatial grids is intractable, the authors exploit submodular structure to run a greedy selection rule with $O(N \cdot M)$ per-slot complexity, scaling with the product of the candidate grid size $N$ and the number of selected ports $M$. Because everything runs through online probabilistic updates, the scheme requires **zero offline training**, sidestepping the dataset collection and retraining overhead common to learning-based beam and port selectors.

## What 2.3% sounding achieves—and why pilots can decouple from service

The numerical results illustrate how far structured inference can stretch a tight pilot budget. In simulations on a **441-port** candidate grid with a hybrid front end, the method reaches **91%** of the full-CSI reference sum rate while sounding only **2.3%** of the candidate ports per slot.

Equally telling is the paper's ablation on decoupling pilots from active service ports. Even ports currently carrying data do not strictly require a one-to-one pilot assignment: withdrawing pilots from **one fifth (1/5)** of still-served ports reduces sum rate by just **2%**, and withdrawing them from **two fifths (2/5)** incurs an **8%** drop. When spatiotemporal priors remain accurate, nearby measurements and recent slot history can carry active links through brief blind spots, freeing pilot slots to explore more informative regions of the grid.

## Where the belief model meets physical hardware

Turning channel sounding into an active control variable is conceptually clean, yet the very prior that unlocks 2.3% sounding is also the system's sharpest deployment risk.

In real wireless environments, rapid mobility, sudden blockage, mutual coupling among closely spaced sub-wavelength ports, finite mechanical or RF switching delays, and hardware drift can all push the physical channel away from the assumed spatial-correlation kernel and autoregressive dynamics. If the belief model loses calibration, active inference can misallocate pilots or commit service to degraded ports based on overconfident posteriors. Because the current preprint rests entirely on numerical simulation, over-the-air validation, robustness under severe model mismatch, and real-time control latency on large physical arrays remain open tests.

## Research notes

> **Active Inference for Joint Port Selection and Pilot Allocation in Fluid Antenna Systems Under Partial CSI**
>
> Authors: Kian Fotovat, Kamran Fotovat, and Zijun Wang.
>
> Record date: 2 September 2026 (public arXiv preprint).
>
> Core contribution: Combines sub-wavelength spatial correlation with an autoregressive temporal prior to maintain a full-grid Gaussian belief, using an active-inference expected-free-energy objective to jointly select served and piloted ports via $O(N \cdot M)$ greedy submodular optimization with zero offline training.
>
> Scope and limits: The 441-port hybrid front-end benchmarks and pilot-withdrawal ablations are simulation-based; over-the-air performance, robustness to belief-model mismatch, and physical switching/control latency on large arrays remain unverified.
>
> [Primary record](https://arxiv.org/abs/2609.02642)
