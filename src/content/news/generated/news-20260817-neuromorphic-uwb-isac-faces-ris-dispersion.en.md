---
{
  "title": "Neuromorphic UWB sensing meets a real standard—and RIS dispersion",
  "locale": "en",
  "slug": "neuromorphic-uwb-isac-faces-ris-dispersion",
  "newsId": "news-20260817-neuromorphic-uwb-isac-faces-ris-dispersion",
  "translationKey": "news-20260817-neuromorphic-uwb-isac-faces-ris-dispersion",
  "generated": true,
  "date": "2026-08-17",
  "lastmod": "2026-12-08",
  "coverageStart": "2026-08-14",
  "coverageEnd": "2026-08-14",
  "module": "fields",
  "keywords": ["isac", "wireless-communications", "ris"],
  "authors": ["Jiho Park", "Jiechen Chen", "Joonhyuk Kang", "Osvaldo Simeone"],
  "subjectIds": [],
  "workIds": ["arxiv-2608-13985"],
  "coverTone": "ocean",
  "coverKicker": "EVENT-DRIVEN ISAC",
  "coverTitle": "One spike-based receiver, two radio tasks",
  "coverPoints": ["IEEE 802.15.4z waveform", "Joint data and target inference", "Frequency-selective RIS"],
  "description": "A spiking neural receiver jointly demodulates data and detects a passive target from a standardized UWB waveform while exposing the energy and accuracy costs of wideband RIS dispersion.",
  "draft": false,
  "hidden": false,
  "archived": false
}
---

Impulse-radio ultra-wideband (IR-UWB) encodes data in sparse, nanosecond-scale pulses, while neuromorphic processors compute only when discrete spikes arrive. That event-driven alignment makes spiking neural networks (SNNs) an intuitive match for low-power integrated sensing and communications (ISAC)—yet real deployment demands surviving standardized waveforms, multipath propagation, and wideband hardware dispersion.

[This preprint](https://arxiv.org/abs/2608.13985) anchors neuromorphic ISAC directly to the **IEEE 802.15.4z high-rate-pulse-repetition-frequency (HRP) UWB physical layer**. One spiking neural receiver jointly demodulates digital data and detects a passive radar target from the same standardized signal, avoiding separate sensing transmissions while folding spike-processing energy directly into the communication–sensing trade-off.

## Wideband RIS dispersion breaks the ideal phase-shifter model

Evaluating the link over a ray-traced multipath channel with a reconfigurable intelligent surface (RIS), the authors drop the usual narrowband simplification and model the surface as **frequency-selective**. Because metamaterial phase and amplitude responses vary across UWB bandwidths, the RIS disperses short pulses—meaning a surface added to steer energy can simultaneously smear the temporal events that both demodulation and passive sensing rely on.

## Raising the evaluation bar, with hardware still ahead

Numerical experiments quantify how RIS frequency selectivity degrades both tasks and trace the resulting three-way trade-off across communication reliability, target detection, and receiver computation energy. By combining standard compliance with ray tracing and wideband dispersion, the study makes neuromorphic ISAC evaluation markedly more realistic. Even so, the public abstract omits quantitative margins, training details, and on-chip neuromorphic energy measurements, leaving real-world hardware efficiency an open test.

## Research notes

> ### Standard-Compliant Neuromorphic Integrated Sensing and Communications Aided by an Intelligent Reflecting Surface
>
> - **Authors:** Jiho Park, Jiechen Chen, Joonhyuk Kang, Osvaldo Simeone
> - **Public record:** [arXiv](https://arxiv.org/abs/2608.13985)
> - **Core mechanism:** A single spiking neural network processes an IEEE 802.15.4z HRP-UWB waveform in a ray-traced, RIS-aided channel for joint data demodulation and passive-target detection.
> - **Modeling contribution:** Captures wideband pulse dispersion from frequency-selective RIS responses and maps the three-way reliability–detection–energy trade-off.
> - **Limits:** Abstract omits numerical margins, training protocol, hardware prototypes, and on-chip energy measurements.
