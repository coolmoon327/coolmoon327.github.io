---
{
  "title": "Why MIMO Changes the Delay–Doppler Floor in OFDM Sensing",
  "locale": "en",
  "slug": "mimo-ofdm-isac-delay-doppler",
  "newsId": "news-20260902-mimo-ofdm-isac-delay-doppler",
  "translationKey": "news-20260902-mimo-ofdm-isac-delay-doppler",
  "generated": true,
  "date": "2026-09-02",
  "lastmod": "2026-12-08",
  "coverageStart": "2026-09-01",
  "coverageEnd": "2026-09-01",
  "module": "fields",
  "keywords": ["wireless-communications", "isac"],
  "authors": ["Peishi Li", "Rang Liu", "Qian Liu", "Ming Li"],
  "subjectIds": [],
  "workIds": ["arxiv-2609-00559"],
  "coverTone": "ocean",
  "coverKicker": "MIMO-OFDM ISAC",
  "coverTitle": "Multiple streams reshape the sensing floor",
  "coverPoints": ["Range–Doppler second-order analysis", "Matched versus reciprocal filtering", "Geometry-dependent dynamic range"],
  "description": "A public research record analyzes how multiple beamformed OFDM data streams reshape delay–Doppler sensing floors and filter tradeoffs in MIMO ISAC.",
  "draft": false,
  "hidden": false,
  "archived": false
}
---

Conventional radar relies on deterministic waveforms crafted to keep sidelobes low. Communication-centric integrated sensing and communications (ISAC) takes a more frugal route: it reuses live, data-bearing OFDM transmissions to illuminate and detect targets. Saving dedicated probing resources comes with a subtle cost, however. Because communication symbols are random, the resulting range–Doppler map is no longer shaped solely by target delay, Doppler shift, and thermal noise—the payload and spatial beamforming leave a fluctuating background floor of their own.

Moving from a single antenna to multi-stream MIMO is often viewed through the lens of higher array gain and finer angular resolution. In a new analysis, Peishi Li, Rang Liu, Qian Liu, and Ming Li show that when multiple beamformed data streams illuminate a target simultaneously, the deeper shift happens in the background floor against which every target must be detected.

## Why constant-modulus cancellation breaks down under multi-stream MIMO

Whether a weak target stands out or disappears beneath sidelobes comes down to the dynamic range of the range–Doppler map. To pin down that dynamic range analytically, the authors derive second-order moment expressions for the range–Doppler map under both matched filtering and reciprocal filtering, isolating how random data and noise each contribute to the sensing floor.

In single-stream OFDM sensing, a well-known shortcut works cleanly: adopting constant-modulus constellations removes the modulation-induced pedestal in the matched-filter output because every subcarrier carries identical instantaneous amplitude. Multi-stream MIMO breaks that symmetry. When a transmitter sends several independently modulated spatial streams through distinct beamformers, the composite waveform arriving along the target direction is a random linear superposition of those streams. Even if every individual stream is strictly constant-modulus, random constructive and destructive phase alignment across streams causes the composite envelope toward the target to fluctuate across subcarriers and symbols. Under matched filtering, that multi-stream superposition generates an extra data-induced floor that constant-modulus signaling alone cannot cancel.

## Reciprocal filtering trades the data floor for noise amplification

Reciprocal filtering tackles this envelope fluctuation directly by dividing out the known transmitted illumination in the frequency domain. Within the authors' signal model, this operation cleanly removes the matched-angle data-induced floor.

The catch lies in the denominator. Because reciprocal filtering divides by the target illumination power, any direction receiving weak beam energy—or experiencing deep fades from destructive multi-stream interference—triggers severe amplification of receiver thermal noise. The resulting sensing floor is therefore governed not merely by the transmitted symbol distribution, but by the inverse-power statistics of target illumination. In effect, reciprocal filtering exchanges a data-induced sidelobe floor for vulnerability to noise blow-up.

## User–target angular geometry sets the filter crossover

These competing mechanisms split the operating space into two regimes. Under weak target illumination, matched filtering remains more robust because it avoids dividing by small illumination power. When illumination is strong enough that reciprocal noise amplification stays mild, reciprocal filtering eliminates the data floor and unlocks a wider dynamic range.

What pushes a system from one regime to the other is the angular geometry between communication users and the sensing target. Because communication beamformers steer energy toward intended users, the relative angles of users and target dictate both how strongly and how uniformly the concurrent streams illuminate the target angle. Sensing filter choice and communication beam configuration are therefore tightly coupled: evaluating or designing a MIMO-OFDM ISAC receiver without accounting for user–target geometry misses the factor that governs the crossover.

Numerical results in the paper corroborate the derived second-order statistics and dynamic-range tradeoffs within the stated model. How array calibration errors, environmental clutter, practical waveform constraints, hardware impairments, and measured propagation channels shift these floor boundaries in deployed systems remains outside the scope of the current analytical and numerical study.

## Research notes

> **Delay-Doppler Sensing Performance Analysis for MIMO-OFDM ISAC Systems**
>
> Authors: Peishi Li, Rang Liu, Qian Liu, and Ming Li.
>
> Date: 1 September 2026 (arXiv preprint).
>
> Core findings: Derives second-order range–Doppler-map statistics for matched and reciprocal filtering in multi-stream MIMO-OFDM ISAC, shows why multi-stream random superposition introduces an extra matched-filter floor despite constant-modulus signaling, and characterizes the geometry-dependent dynamic-range crossover between the two filters.
>
> Scope limits: Grounded in analytical derivations and numerical simulations under the stated channel and signal model; does not yet capture measured hardware nonidealities, cluttered environments, or propagation regimes outside that model.
>
> [Primary record](https://arxiv.org/abs/2609.00559)
