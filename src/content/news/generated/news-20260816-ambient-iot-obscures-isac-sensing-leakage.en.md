---
{
  "title": "Ambient IoT devices can obscure sensing leakage in ISAC",
  "locale": "en",
  "slug": "ambient-iot-obscures-isac-sensing-leakage",
  "newsId": "news-20260816-ambient-iot-obscures-isac-sensing-leakage",
  "translationKey": "news-20260816-ambient-iot-obscures-isac-sensing-leakage",
  "generated": true,
  "date": "2026-08-16",
  "lastmod": "2026-12-08",
  "coverageStart": "2026-08-12",
  "coverageEnd": "2026-08-12",
  "module": "fields",
  "keywords": ["physical-layer-security", "isac", "wireless-communications"],
  "authors": ["Yifan Zhang", "Yu Bai", "Riku Jantti", "Zhu Han", "Christos Masouros"],
  "subjectIds": [],
  "workIds": ["arxiv-2608-11799"],
  "coverTone": "ocean",
  "coverKicker": "ISAC SENSING PRIVACY",
  "coverTitle": "Shape the echoes an eavesdropper sees",
  "coverPoints": ["Passive ambient IoT", "Cooperative interference", "Legitimate-service constraints"],
  "description": "AmbSentry coordinates passive ambient IoT reflections with base-station beamforming to degrade unauthorized sensing while preserving legitimate communication and sensing constraints.",
  "draft": false,
  "hidden": false,
  "archived": false
}
---

Integrated sensing and communications (ISAC) shares waveforms across data delivery and target sensing, creating a privacy gap that encryption alone cannot close: even when message payloads are encrypted, an unauthorized receiver can infer target range or velocity from ambient sensing echoes. [This preprint](https://arxiv.org/abs/2608.11799) introduces **AmbSentry**, which coordinates passive ambient IoT reflections with base-station beamforming to reshape the physical echoes seen by unauthorized observers.

## Joint non-convex optimization across beamforming and passive reflections

AmbSentry configures passive ambient IoT devices to act as cooperative reflection nodes generating controlled interference and target-like reflection responses. Because base-station transmit beamforming and distributed reflection modulation couple multiplicatively, the joint design is non-convex; the authors apply an iterative optimization scheme to update both blocks while enforcing explicit quality-of-service constraints for legitimate communication and legitimate sensing.

## Simulation margins and deployment boundaries

In the reported detection scenario, AmbSentry delivers a **14 dB** sensing SNR advantage for the legitimate receiver and keeps its estimation error two orders of magnitude (100×) below that of the unauthorized observer. Because these margins come from a specific simulation model, practical deployment still requires testing sensitivity to device density, synchronization error, channel uncertainty, receiver geometry, and adaptive estimation strategies.

## Research notes

> ### AmbSentry: Mitigating Sensing Eavesdropping in ISAC Systems by Harnessing Ambient IoT Devices
>
> - **Authors:** Yifan Zhang, Yu Bai, Riku Jantti, Zhu Han, Christos Masouros
> - **Public record:** [arXiv](https://arxiv.org/abs/2608.11799)
> - **Core mechanism:** Jointly optimizes base-station beamforming and passive ambient IoT reflection modulation to degrade unauthorized sensing under legitimate communication and sensing constraints.
> - **Limits:** The 14 dB and 100× simulation gains depend on the evaluated model; robustness to synchronization, device density, channel uncertainty, and adaptive receivers remains open.
