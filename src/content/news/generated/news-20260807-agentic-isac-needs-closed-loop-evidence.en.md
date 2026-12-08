---
{
  "title": "Agentic ISAC needs evidence for the whole control loop",
  "locale": "en",
  "slug": "agentic-isac-needs-closed-loop-evidence",
  "newsId": "news-20260807-agentic-isac-needs-closed-loop-evidence",
  "translationKey": "news-20260807-agentic-isac-needs-closed-loop-evidence",
  "generated": true,
  "date": "2026-08-07",
  "lastmod": "2026-12-08",
  "coverageStart": "2026-08-06",
  "coverageEnd": "2026-08-06",
  "module": "fields",
  "keywords": ["isac", "ai-native-wireless", "reinforcement-learning", "learning-enabled-wireless", "resilient-wireless"],
  "authors": ["Kai Li", "Conggai Li", "Sarah Ali Siddiqui", "Syed Sohail Ahmed", "Xin Yuan", "Shenghong Li", "Wei Ni"],
  "subjectIds": [],
  "workIds": ["arxiv-2608-05792"],
  "coverTone": "violet",
  "coverKicker": "AGENTIC ISAC",
  "coverTitle": "Evaluate the loop, not the label",
  "coverPoints": ["Six-stage loop", "Five maturity levels", "Nine evidence criteria"],
  "description": "A survey organizes agentic integrated sensing and communication as a six-stage loop and finds a large gap between claimed autonomy and reported evaluation.",
  "draft": false,
  "hidden": false,
  "archived": false
}
---

Adding agentic AI to integrated sensing and communications (ISAC) changes what has to be proven: attaching a learned detector or optimizer does not make a radio system autonomous. [This survey on agentic ISAC (AISAC)](https://arxiv.org/abs/2608.05792) frames autonomy as an end-to-end control loop and audits how much of that loop existing literature actually evaluates.

## A six-stage loop and five maturity levels

The taxonomy organizes AISAC into six sequential stages—**observation, contextualization, reasoning and prediction, planning and orchestration, execution and collaboration, and feedback and resilience**—placing physical sensing, multimodal fusion, RL, LLMs, RIS, edge intelligence, and multi-agent coordination inside one operational cycle, with security, privacy, resilience, and sustainability treated as cross-cutting constraints. A five-level maturity scale separates physical-layer primitives from fully closed-loop autonomy so that stronger claims carry proportionally stricter verification demands.

## What the nine-criterion audit exposes

Auditing representative studies against **nine agent-specific evaluation criteria** (covering tool safety, real-time physical-layer timing, failure recovery, coordination, and distribution-shift behavior), the authors find that no reviewed system reports more than one or two. Component-level accuracy does not prove closed-loop autonomy; until benchmarks expose context provenance, action bounds, real-time physical constraints, and recovery paths, “agentic ISAC” remains an architectural vision rather than a falsifiable systems claim.

## Research notes

> ### When Agentic AI Meets Integrated Sensing and Communication
>
> - **Authors:** Kai Li, Conggai Li, Sarah Ali Siddiqui, Syed Sohail Ahmed, Xin Yuan, Shenghong Li, Wei Ni
> - **Public record:** [arXiv](https://arxiv.org/abs/2608.05792)
> - **Core scope:** Defines a six-stage AISAC closed loop, five maturity levels, and nine agent-specific evaluation criteria, showing that representative studies rarely report more than one or two.
> - **Limits:** Taxonomy-driven evidence audit rather than a deployed autonomous ISAC prototype.
