---
{
  "title": "Trading Spectrum and RF Chains for Real-Time Full-Duplex ISAC",
  "locale": "en",
  "slug": "fr3-full-duplex-isac",
  "newsId": "news-20260905-fr3-full-duplex-isac",
  "translationKey": "news-20260905-fr3-full-duplex-isac",
  "generated": true,
  "date": "2026-09-05",
  "lastmod": "2026-12-08",
  "coverageStart": "2026-09-04",
  "coverageEnd": "2026-09-04",
  "module": "fields",
  "keywords": ["wireless-communications", "isac"],
  "authors": ["Bixing Yan", "Yang Miao"],
  "subjectIds": [],
  "workIds": ["doi-10-1038-s44459-026-00083-6"],
  "coverTone": "ocean",
  "coverKicker": "FULL-DUPLEX ISAC",
  "coverTitle": "Move isolation into the spectrum plan",
  "coverPoints": ["Two upper-FR3 channels", "Real-time 360 MHz processing", "Measured spectrum–hardware trade-off"],
  "description": "An open-access FR3 prototype separates sensing and communications by frequency, replacing active digital self-interference cancellation with more spectrum and RF hardware.",
  "draft": false,
  "hidden": false,
  "archived": false
}
---

Building a full-duplex integrated sensing and communications (ISAC) transceiver is akin to listening for a faint echo while shouting in the same room. A transmitter's own leakage can easily bury the weak radar reflection or incoming data stream arriving at the receiver. The standard remedy is to estimate and suppress that leakage across radio-frequency, analog, and digital cancellation stages. An open-access prototype published in *npj Wireless Technology*—FR3-DUALIS—tests a sharper architectural alternative: move cross-function isolation out of the digital cancellation loop and into the frequency plan.

Operating in the upper third frequency range (FR3), FR3-DUALIS assigns bistatic communications to 24.25 GHz and monostatic sensing to 25.175 GHz. Each channel spans 360 MHz, leaving 925 MHz between carrier frequencies. Dedicated transmit and receive RF chains handle the two functions independently, while a unified OFDM baseband preserves a shared signal-processing backbone.

## Shifting isolation from cancellation loops to spectrum planning

The core engineering decision here lives in system architecture rather than adaptive filtering. Separating sensing and communications by 925 MHz hands cross-function isolation to spectrum allocation and RF selectivity, relieving the baseband of active digital self-interference cancellation.

In the reported QPSK-OFDM experiments, that decoupling showed up immediately in link quality: frequency-separated operation recorded zero observed bit errors across the tested communication frames, matching the communications-only baseline, whereas co-frequency dual-function operation degraded to a bit-error rate of roughly 0.05. While those figures reflect the specific prototype hardware and frame setup rather than an unconstrained field guarantee, they quantify how cleanly frequency separation sidesteps self-interference at the receiver.

## Unified baseband, specialized waveforms, and real-time limits

Sharing an OFDM baseband does not force sensing and communications onto the same modulation. Random QPSK data symbols serve communications well, but their autocorrelation sidelobes can obscure weaker targets in range processing. FR3-DUALIS therefore pairs QPSK communications with Zadoff–Chu sensing sequences. Relative to QPSK-based sensing in the same testbed, Zadoff–Chu improved the peak-to-sidelobe ratio (PSLR) by 2.49 dB and the integrated-sidelobe-level ratio (ISLR) by 4.43 dB, tightening range-profile contrast.

The hardware implementation also pins down concrete real-time processing boundaries. Because common phase error (CPE) degrades ranging stability at smaller configurations, reliable ranging required at least 8,192 subcarriers; meanwhile, 360 MHz marked the upper bandwidth limit sustained by the real-time processing pipeline. Running 1,000 OFDM symbols per frame, the prototype maintained continuous real-time velocity tracking at a 10 Hz update rate with a reported velocity resolution of 0.21 m/s.

## Mapping the three-way trade-off: DSP, spectrum, and RF hardware

Eliminating computational digital cancellation is bought, not free. FR3-DUALIS trades away two 360 MHz bands separated by 925 MHz alongside duplicated RF chains to lighten baseband DSP load. Viewed structurally, the prototype anchors a measured operating point in a three-way design space balancing signal-processing complexity, spectrum occupancy, and RF hardware count.

In tightly packed commercial bands, dedicating dual wideband channels and extra RF front ends may be hard to justify; in spectrum-abundant testbeds, private industrial links, or specialized sensing deployments, the architecture offers a straightforward path to real-time wideband operation. Extending this operating point to field deployments will still require testing adjacent-channel leakage, oscillator stability and calibration, high mobility, rich multipath, regulatory allocations, and multi-user coexistence.

## Research notes

> **FR3-DUALIS: from signal processing to spectrum allocation for real-time wideband full-duplex ISAC—a prototype validation at FR3**
>
> Authors: Bixing Yan and Yang Miao.
>
> Status: Open-access article published in *npj Wireless Technology* on 4 September 2026.
>
> What the public evidence establishes: The prototype separates 360 MHz bistatic communications (24.25 GHz) and monostatic sensing (25.175 GHz) channels by 925 MHz in upper FR3, reports zero observed communication bit errors in the tested frequency-separated frames versus about 0.05 for co-frequency dual-function operation, improves sensing PSLR by 2.49 dB and ISLR by 4.43 dB with Zadoff–Chu sequences over QPSK, and demonstrates real-time velocity tracking at 10 Hz with 0.21 m/s resolution using at least 8,192 subcarriers and 1,000 OFDM symbols per frame.
>
> Limits: Results are tied to the tested prototype and experimental configuration and do not establish performance across arbitrary propagation, interference, regulatory, or multi-user coexistence conditions. Frequency separation also requires extra spectrum and duplicated RF chains.
>
> [Primary record](https://www.nature.com/articles/s44459-026-00083-6)
