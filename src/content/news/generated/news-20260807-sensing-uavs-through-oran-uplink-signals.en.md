---
{
  "title": "An O-RAN testbed senses UAVs through ordinary uplink signals",
  "locale": "en",
  "slug": "sensing-uavs-through-oran-uplink-signals",
  "newsId": "news-20260807-sensing-uavs-through-oran-uplink-signals",
  "translationKey": "news-20260807-sensing-uavs-through-oran-uplink-signals",
  "generated": true,
  "date": "2026-08-07",
  "lastmod": "2026-12-08",
  "coverageStart": "2026-08-06",
  "coverageEnd": "2026-08-06",
  "module": "fields",
  "keywords": ["isac", "wireless-communications", "ai-native-wireless"],
  "authors": ["Arun K. Gurung", "Satha K. Sathananthan", "Shiva R. Pokhrel"],
  "subjectIds": [],
  "workIds": ["arxiv-2608-05826"],
  "coverTone": "amber",
  "coverKicker": "5G ISAC TESTBED",
  "coverTitle": "Reuse the uplink as a radar",
  "coverPoints": ["Standard waveform", "Observable altitude", "Concurrent traffic"],
  "description": "An end-to-end O-RAN simulation testbed repurposes 5G uplink reference signals for low-altitude UAV detection and three-dimensional tracking.",
  "draft": false,
  "hidden": false,
  "archived": false
}
---

The most deployable path to integrated sensing and communications (ISAC) avoids inventing custom radar waveforms altogether. [This end-to-end 5G O-RAN simulation testbed](https://arxiv.org/abs/2608.05826) repurposes standard 5G NR uplink sounding reference signals (SRS) for passive low-altitude UAV detection and 3-D tracking—without altering the NR specification.

## End-to-end RAN integration from PHY detection to E2 xApp

Connecting OpenAirInterface, FlexRIC, and Sionna RT ray tracing, the pipeline extracts physical-layer detections inside the base station and streams them over a custom E2 service model to an Extended Kalman Filter (EKF) tracking xApp. Testing the entire chain verifies not only estimator accuracy, but also control-plane transport and RAN integration.

## Making altitude observable under live uplink load

Single-pair bistatic geometry leaves elevation unobservable, meaning a 3-D tracker can appear accurate merely by leaning on a known height prior. The authors resolve elevation independently through either a planar receive array (vertical aperture) or a second transmitter (range diversity), enabling the EKF to converge from a deliberately wrong initial altitude to **1.8 m** RMSE—matching offline ray-traced analysis—while preserving detection coverage alongside a concurrent **10 Mbit/s** uplink data load. Because the evaluation remains inside a controlled simulation testbed, RF hardware impairments, dense multi-user load, and cluttered field scenes remain open tests.

## Research notes

> ### 5G ISAC-Based UAV Detection and 3-D Tracking Using Uplink Sounding Reference Signals on an End-to-End O-RAN Simulation Testbed
>
> - **Authors:** Arun K. Gurung, Satha K. Sathananthan, Shiva R. Pokhrel
> - **Public record:** [arXiv](https://arxiv.org/abs/2608.05826)
> - **Core mechanism:** Reuses standard 5G NR uplink SRS across OAI, FlexRIC, and Sionna RT, routing detections via a custom E2 service model to an EKF xApp with vertical-aperture or multi-transmitter elevation observability.
> - **Reported results & limits:** Achieves 1.8 m RMSE from a wrong initial altitude under a concurrent 10 Mbit/s uplink load inside a simulation testbed; hardware impairments and dense multi-user deployments remain untested.
