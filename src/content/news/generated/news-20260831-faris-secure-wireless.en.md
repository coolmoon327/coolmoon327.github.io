---
{
  "title": "Jointly Configuring Active Reflection and Fluid Antenna Ports for Secrecy",
  "locale": "en",
  "slug": "faris-secure-wireless",
  "newsId": "news-20260831-faris-secure-wireless",
  "translationKey": "news-20260831-faris-secure-wireless",
  "generated": true,
  "date": "2026-08-31",
  "lastmod": "2026-12-08",
  "coverageStart": "2026-08-28",
  "coverageEnd": "2026-08-28",
  "module": "fields",
  "keywords": ["wireless-communications", "physical-layer-security", "ris", "movable-antennas", "resource-allocation"],
  "authors": ["Hong-Bae Jeon", "Yonghwi Kim", "Hyung-Joo Moon", "Kai-Kit Wong"],
  "subjectIds": [],
  "workIds": ["arxiv-2608-27837"],
  "coverTone": "rose",
  "coverKicker": "PHYSICAL-LAYER SECURITY",
  "coverTitle": "Active surfaces meet selectable antenna ports",
  "coverPoints": ["Joint transmit and surface optimization", "Dynamic fluid-port selection", "Secrecy under power constraints"],
  "description": "A public preprint combines an active intelligent surface with selectable fluid-antenna ports and jointly optimizes them for secure wireless transmission.",
  "draft": false,
  "hidden": false,
  "archived": false
}
---

Because wireless signals radiate into open space, physical-layer security tries to protect information before cryptography even enters the picture—by carving out a reception advantage for the legitimate user over a nearby eavesdropper. That spatial margin can collapse quickly when an eavesdropper sits in an advantageous geometry, such as near the transmitter or along the same angular corridor as the intended link. In a public preprint, Hong-Bae Jeon, Yonghwi Kim, Hyung-Joo Moon, and Kai-Kit Wong examine a FARIS-aided architecture that pairs an active reconfigurable intelligent surface with a fluid antenna, attacking the secrecy problem from both the propagation environment and the receiver aperture.

## Two reconfigurable layers, one coupled channel

Each component brings a distinct physical lever. A passive reflecting surface can steer energy around obstacles, yet double-path attenuation often weakens the reflected link. An **active reconfigurable intelligent surface** (active RIS) embeds reflection-type amplification into its elements, reshaping phase while boosting reflected power within a finite amplification budget. At the receiver, a **fluid antenna** relaxes fixed-aperture geometry by switching dynamically among candidate ports, sampling the local electromagnetic field where constructive fading favors the legitimate channel.

The two levers are tightly intertwined. Changing the transmit beamformer, the active surface's reflection and amplification coefficients, or the active fluid-antenna port perturbs the legitimate and eavesdropping channels at the same time. Tuning the surface and the receiver port separately risks leaving secrecy gains on the table—or worse, inadvertently amplifying signal leakage toward the eavesdropper. The authors therefore cast transmit beamforming, active reflection weights, and dynamic port selection as a single coupled design problem governed by transmitter and active-surface power constraints.

## Navigating mixed continuous and discrete optimization

Formulating the problem jointly immediately creates a mixed-variable bottleneck: transmit beamformers and active reflection coefficients are continuous complex variables, whereas fluid-antenna port selection is inherently discrete. Coupled through non-convex secrecy objectives and power limits, the combined problem resists direct closed-form or global solution.

To make the formulation tractable, the paper relies on **alternating optimization**, holding one subset of variables fixed while iteratively updating the others across continuous and discrete subproblems. According to the public abstract, numerical evaluations outperform the paper's benchmark schemes and preserve secrecy gains even under **unfavorable eavesdropping geometries**, where conventional spatial separation struggles. As with any alternating scheme, tractability comes without a guarantee of global optimality, so these gains reflect performance within the modeled channel and hardware assumptions rather than a universal bound.

## Where hardware physics tests the secrecy margin

Stacking active reflection on top of dynamic port selection expands spatial control, yet it also multiplies the physical impairments and control-plane demands that separate simulations from deployable radios:

- **Amplifier noise and power overhead**: Unlike passive metasurfaces, active elements inject thermal and amplification noise that propagates along the reflected path to the receiver, while active biasing and RF circuitry draw power that must be weighed against the secrecy gain.
- **Port coupling**: Packing candidate ports closely onto a compact fluid antenna introduces mutual electromagnetic coupling and spatial correlation, narrowing the independent diversity available across adjacent ports.
- **Imperfect eavesdropper CSI**: Steering nulls away from an eavesdropper depends on knowing its channel, yet passive eavesdroppers rarely cooperate to supply clean channel state information, leaving joint beamforming vulnerable to estimation error.
- **Switching latency and calibration**: Coordinating transmit weights, active surface amplification, and discrete port switching within a wireless coherence interval requires fast, tightly calibrated control loops across hardware stages.

Taken together, the preprint lays out a clean joint-optimization framework for combining active surfaces with fluid antennas in physical-layer security. Turning that theoretical spatial margin into fieldable wireless security will hinge on robust designs that explicitly absorb amplifier noise, mutual port coupling, imperfect eavesdropper CSI, and real-time switching constraints.

## Research notes

> **Enabling Secure Wireless Communications for FARIS-Aided Systems**
>
> Authors: Hong-Bae Jeon, Yonghwi Kim, Hyung-Joo Moon, and Kai-Kit Wong.
>
> Status: Public preprint record dated 28 August 2026.
>
> Core scope: Jointly optimizes transmit beamforming, active-surface reflection coefficients, and fluid-antenna port selection under power constraints using alternating optimization, with numerical comparisons against stated benchmarks including unfavorable eavesdropping geometries.
>
> Open limits: Available evidence is numerical and does not establish global optimality or hardware-level robustness under active-surface amplifier noise, port coupling, imperfect eavesdropper CSI, and switching latency.
>
> [Primary record](https://arxiv.org/abs/2608.27837)
