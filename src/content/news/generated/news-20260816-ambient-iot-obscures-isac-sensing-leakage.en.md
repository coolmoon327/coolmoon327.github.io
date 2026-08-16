---
{
  "title": "Ambient IoT devices can obscure sensing leakage in ISAC",
  "locale": "en",
  "slug": "ambient-iot-obscures-isac-sensing-leakage",
  "newsId": "news-20260816-ambient-iot-obscures-isac-sensing-leakage",
  "translationKey": "news-20260816-ambient-iot-obscures-isac-sensing-leakage",
  "generated": true,
  "date": "2026-08-16",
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
## Sensing echoes can reveal more than message content

Integrated sensing and communications (ISAC) reuses radio signals and hardware for both data transfer and environmental sensing. That efficiency also creates a security problem: an unauthorized receiver may estimate target range or velocity from sensing echoes even when message payloads remain protected. [A new preprint](https://arxiv.org/abs/2608.11799) proposes AmbSentry, a design that uses passive ambient IoT devices to reshape what such a receiver observes.

The devices are configured as cooperative interferers and sources of misleading target-like responses. Their reflections are coordinated with the base station's transmit beamforming so that the unauthorized sensing channel becomes less informative, while quality-of-service constraints preserve the intended communication and sensing functions. Security is therefore pursued through the physical sensing scene, not only through data encryption.

## Protection and legitimate service are optimized together

The resulting design problem is non-convex because the transmitter and distributed reflections interact. The authors use an iterative procedure to update base-station beamforming and device reflection modulation. The abstract reports a 14 dB signal-to-noise-ratio advantage for the legitimate sensing receiver in the evaluated detection setting and an estimation error one hundred times lower than the eavesdropper's.

Those numbers describe the paper's simulations, not a universal privacy guarantee. The public abstract does not specify how the result changes with device density, synchronization error, channel uncertainty, adversary placement, or an eavesdropper that adapts its estimator. It also does not establish that every ambient device can support the assumed controllable reflection behavior.

The notable idea is to treat nearby passive devices as part of a security surface. In an ISAC system, protecting data alone is insufficient when geometry can leak through echoes. Coordinated environmental modulation offers another control plane, provided its effect on legitimate sensing and communication remains explicitly constrained.

## Research notes

> ### AmbSentry: Mitigating Sensing Eavesdropping in ISAC Systems by Harnessing Ambient IoT Devices
>
> - **Authors:** Yifan Zhang, Yu Bai, Riku Jantti, Zhu Han, Christos Masouros
> - **Public record:** [arXiv](https://arxiv.org/abs/2608.11799)
> - **What is established:** The preprint coordinates base-station beamforming and passive-device reflection modulation to degrade unauthorized sensing under legitimate communication and sensing constraints.
> - **Read with care:** The reported 14 dB and hundred-fold simulation differences depend on the evaluated model; the abstract does not characterize robustness to deployment uncertainty or adaptive eavesdroppers.
