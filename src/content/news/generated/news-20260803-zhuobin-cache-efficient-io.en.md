---
{
  "title": "Zhuobin Huang: making NIC-to-CPU paths cache-efficient",
  "locale": "en",
  "slug": "zhuobin-cache-efficient-io",
  "newsId": "news-20260803-zhuobin-cache-efficient-io",
  "translationKey": "news-20260803-zhuobin-cache-efficient-io",
  "generated": true,
  "date": "2026-08-03",
  "lastmod": "2026-12-08",
  "coverageStart": "2025-08-06",
  "coverageEnd": "2025-08-06",
  "module": "interests",
  "keywords": [
    "distributed-and-gpu-systems",
    "edge-and-fog-systems"
  ],
  "authors": [
    "Bowen Liu",
    "Xinyang Huang",
    "Qijing Li",
    "Zhuobin Huang",
    "Yijun Sun",
    "Wenxue Li",
    "Junxue Zhang",
    "Ping Yin",
    "Kai Chen"
  ],
  "subjectIds": [
    "zhuobin-huang-zobin"
  ],
  "workIds": [
    "doi-10-1145-3718958-3750488"
  ],
  "focusSubjectId": "zhuobin-huang-zobin",
  "coverTone": "slate",
  "coverKicker": "COLLABORATOR RESEARCH",
  "coverTitle": "Systems evidence from SIGCOMM",
  "coverPoints": [
    "NIC flow control",
    "Elastic buffering",
    "200 Gb/s testbed"
  ],
  "description": "Explains CEIO’s NIC-side credits and elastic buffering, including reported throughput and tail-latency gains from a bounded two-server 200 Gb/s testbed.",
  "draft": false,
  "hidden": false,
  "archived": false
}
---

At 200 Gb/s line rates, network I/O bottlenecks migrate inside the host CPU: unconstrained packet bursts from the NIC flood the last-level cache (LLC), evicting active application state and triggering memory-bandwidth stalls. In [CEIO: A Cache-Efficient Network I/O Architecture for NIC-CPU Data Paths](https://doi.org/10.1145/3718958.3750488), Zhuobin Huang and coauthors treat LLC capacity as a resource that the NIC itself must actively protect.

## NIC-side credit flow control and elastic buffering

CEIO pairs **NIC-driven credit flow control** with an **elastic on-NIC buffer**: credits pace how much ingress traffic advances into the CPU path, while elastic buffering absorbs transient mismatches between wire arrivals and host processing. Enforcing cache discipline at the NIC shields the memory hierarchy across heterogeneous stacks—DPDK, RDMA, eRPC, and LineFS—without rewriting every upper-layer application.

## Testbed gains and hardware boundaries

On a controlled two-server 200 Gb/s testbed spanning DPDK, RDMA, eRPC, and LineFS workloads, CEIO delivers up to **2.9× higher throughput** and trims P99.9 tail latency to as low as **53%** of prior baselines (up to a 1.9× baseline-to-CEIO ratio). Exact margins will vary with NIC silicon, CPU cache hierarchies, and production-cluster contention, yet the architectural lesson is durable: high-speed I/O must manage both bytes on the wire and their cache footprint inside the host.

## Research notes

> ### CEIO: A Cache-Efficient Network I/O Architecture for NIC-CPU Data Paths
>
> **Authors:** Bowen Liu, Xinyang Huang, Qijing Li, Zhuobin Huang, Yijun Sun, Wenxue Li, Junxue Zhang, Ping Yin, Kai Chen
>
> **Status:** Published conference paper
>
> **Primary source:** [ACM DOI record](https://doi.org/10.1145/3718958.3750488)
>
> **Evidence note:** Up to 2.9× throughput and P99.9 tail latency as low as ~53% of baselines (up to 1.9× baseline/CEIO ratio) come from a controlled two-server 200 Gb/s testbed across selected DPDK, RDMA, eRPC, and LineFS workloads and do not generalize identically to arbitrary hardware or production clusters.
