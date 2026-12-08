---
{
  "title": "方向性夹持天线：审慎解读 60 GHz 原型",
  "locale": "zh",
  "slug": "pinching-directional-prototype",
  "newsId": "news-20260804-pinching-directional-prototype",
  "translationKey": "news-20260804-pinching-directional-prototype",
  "generated": true,
  "date": "2026-08-04",
  "lastmod": "2026-12-08",
  "coverageStart": "2026-07-27",
  "coverageEnd": "2026-07-27",
  "module": "interests",
  "keywords": [
    "pinching-antennas",
    "wireless-optimization"
  ],
  "authors": [
    "Haoyang Li",
    "Weidong Liu",
    "Zhongliang Li",
    "Gaojie Chen",
    "Zheng Yang",
    "Zhiguo Ding"
  ],
  "subjectIds": [
    "zhiguo-ding"
  ],
  "workIds": [
    "arxiv-2607-24011"
  ],
  "coverTone": "ocean",
  "coverKicker": "夹持天线",
  "coverTitle": "链路级硬件证据，结论仍有边界",
  "coverPoints": [
    "几何形状",
    "60 GHz 视频",
    "仅链路级"
  ],
  "description": "审视几何感知方向性辐射与一个 60 GHz 视频原型，同时避免把单链路演示夸大为外场成熟证据。",
  "draft": false,
  "hidden": false,
  "archived": false
}
---

在夹持天线中，把波导里的能量耦合出来并不自动带来可用的方向性增益——夹持结构的几何形状与朝向直接决定感应极化电流，进而左右电磁波的辐射方向。[Unlocking Directional Radiation in Pinching-Antenna Systems](https://arxiv.org/abs/2607.24011) 将夹持结构本身的几何形态提升为与波导位置同等重要的物理设计变量。

## 全波电磁建模与 60 GHz 单链路原型

作者先通过全波电磁仿真系统比较不同夹持形状与朝向，在电磁场层面建立起机械构型到方向性增益的物理映射；随后搭建了 **60 GHz 视频传输原型链路**，实测表明调整夹持状态能够对真实毫米波连接产生可观的链路级变化。

## 区分物理可行性与外场网络成熟度

该原型验证了几何感知方向性辐射的物理可行性，但单条视频链路尚不足以证明跨房间复现性、制造公差容忍度、频繁机械切换可靠性以及多用户并发接入性能。它的意义在于提醒后续夹持天线优化：辐射点不再是抽象的各向同性点源，形状、极化与执行机构需要与位置和资源分配协同设计。

## 研究札记

> ### Unlocking Directional Radiation in Pinching-Antenna Systems: Geometry-Aware Design and Experimental Verification
>
> **作者：** Haoyang Li, Weidong Liu, Zhongliang Li, Gaojie Chen, Zheng Yang, Zhiguo Ding
>
> **状态：** 预印本
>
> **主要来源：** [arXiv:2607.24011](https://arxiv.org/abs/2607.24011)
>
> **证据说明：** 全波仿真分析几何形状与朝向，60 GHz 单链路视频原型展示可测链路级效果；尚未覆盖跨环境复现、多用户网络或外场部署。
