---
{
  "title": "Intelligent RAN control is becoming a cross-layer systems problem",
  "locale": "en",
  "slug": "intelligent-ran-cross-layer-control",
  "newsId": "news-20260807-intelligent-ran-cross-layer-control",
  "translationKey": "news-20260807-intelligent-ran-cross-layer-control",
  "generated": true,
  "date": "2026-08-07",
  "lastmod": "2026-12-08",
  "coverageStart": "2026-08-03",
  "coverageEnd": "2026-08-03",
  "module": "fields",
  "keywords": [
    "wireless-communications",
    "reinforcement-learning",
    "learning-enabled-wireless",
    "resource-allocation",
    "non-terrestrial-networks",
    "ris"
  ],
  "authors": ["Maria Tsampazi"],
  "subjectIds": [],
  "workIds": ["arxiv-2608-02067"],
  "coverTone": "ocean",
  "coverKicker": "INTELLIGENT RAN CONTROL",
  "coverTitle": "Coordinate decisions across layers",
  "coverPoints": ["Open control loops", "Online adaptation", "System-level validation"],
  "description": "A dissertation-wide systems view connects programmable RAN control, reinforcement learning, RIS-assisted links, and terrestrial–non-terrestrial resource allocation.",
  "draft": false,
  "hidden": false,
  "archived": false
}
---

Open RAN disaggregates monolithic base stations into programmable software interfaces, yet optimizing any single layer in isolation often just pushes bottlenecks elsewhere—higher scheduler throughput can spike energy use, while RIS reconfiguration or terrestrial–satellite spectrum sharing shifts interference across timescales. [Maria Tsampazi’s dissertation](https://arxiv.org/abs/2608.02067) treats programmable RAN control as an end-to-end cross-layer feedback system.

## Coordinating control across timescales

The work spans multiple horizons: deep reinforcement learning for network slicing and scheduling—paired with the **PandORA** framework to automate designing, training, and deploying Open RAN learning apps on a wireless emulator; online reinforcement learning for link adaptation under changing channels; physical-layer RIS channel modeling with cross-band resource allocation; and joint power/beamforming control for cellular–NTN spectrum sharing.

## Multi-tier validation and scope

Equally notable is its progressive validation ladder—moving from simulation and hardware-in-the-loop emulation through digital twins to over-the-air 5G trials—to test whether learning-based loops survive real timing and integration constraints. Because the abstract summarizes a full dissertation rather than one shared quantitative benchmark, it reads best as a systems map for AI-native Open RAN architecture and validation.

## Research notes

> ### Cross-Layer Optimization and System-Level Design of Next-Generation Wireless Networks via Intelligent RAN Control
>
> - **Author:** Maria Tsampazi
> - **Public record:** [arXiv](https://arxiv.org/abs/2608.02067)
> - **Core scope:** Unifies Open RAN DRL slicing/scheduling (PandORA), online link adaptation, RIS-assisted resource allocation, and cellular–NTN spectrum sharing across simulation, HIL, digital-twin, and OTA 5G validation.
> - **Limits:** Dissertation-level portfolio abstract without a single unified quantitative benchmark across all chapters.
