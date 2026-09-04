---
{
  "title": "可移动天线如何分层搜索近场角度与距离",
  "locale": "zh",
  "slug": "movable-near-field-beam-training",
  "newsId": "news-20260904-movable-near-field-beam-training",
  "translationKey": "news-20260904-movable-near-field-beam-training",
  "generated": true,
  "date": "2026-09-04",
  "coverageStart": "2026-09-03",
  "coverageEnd": "2026-09-03",
  "module": "fields",
  "keywords": ["wireless-communications", "movable-antennas", "wireless-optimization"],
  "authors": ["Meihui Liu", "Qian Zhang", "Xuejun Cheng", "Yuhui Jiao", "Yunxiao Li", "Ju Liu"],
  "subjectIds": [],
  "workIds": ["arxiv-2609-03776"],
  "coverTone": "violet",
  "coverKicker": "近场波束训练",
  "coverTitle": "分阶段搜索角度与距离",
  "coverPoints": ["球面波信道获取", "可移动天线位置", "分层聚焦波束码本"],
  "description": "一项公开研究利用可移动天线位置与分层码本，降低近场系统联合搜索角度和距离的波束训练开销。",
  "draft": false,
  "hidden": false,
  "archived": false
}
---

更大的阵列孔径和更高的载频会把更多用户带入辐射近场。在这个区域，波束不仅要对准角度，还要聚焦到特定距离。如果穷举角度与距离的所有组合，信道获取开销很快会失去可行性。

一项新的公开研究把天线位置本身纳入搜索设计。系统将可移动天线与分层波束训练结合，逐级缩小角度-距离区域，而不必直接探测每个候选焦点。

## 近场聚焦让搜索多出一个距离维度

远场波束训练通常主要按方向组织码字。球面波传播改变了这种几何关系：处在相同角度但距离不同的两个用户可能需要不同相位分布，因此搜索空间由方向网格扩展为角度与距离的联合网格。

论文把问题同时视为码本设计和孔径设计。重新配置天线位置可以取得不同的空间信道样本，也会改变能量在目标区域内聚焦的精度。

## 分层码本由宽区域逐步进入窄焦点

所提码本在连续阶段中形成覆盖越来越小角度-距离区域的聚焦波束。每一级在目标区域保持较高增益，同时抑制能量泄漏到其他码字负责的区域；当前层测量结果决定下一层需要继续检查的子集。

可移动天线位置为波束构造增加了自由度。设计不再只在固定孔径上改变复权重，还能选择更有利于区分相邻区域的空间位置。

## 探测次数减少仍需面对物理控制开销

公开摘要报告，仿真结果优于传统固定位置天线系统和远场波束训练方法，但没有给出适用于所有孔径、信道和移动模式的统一开销降幅。

物理部署还会引入理想可重构阵列中没有的约束，包括位置调整时间、校准漂移、阵元耦合、机械分辨率、遮挡，以及分层搜索期间的信道变化。这些因素决定探测次数减少能否真正缩短端到端信道获取时间。

## 研究札记

> **Hierarchical Beam Training and Codebook Design for Movable Antenna-Assisted Near-Field Systems**
>
> 作者：Meihui Liu、Qian Zhang、Xuejun Cheng、Yuhui Jiao、Yunxiao Li、Ju Liu。
>
> 状态：2026 年 9 月 3 日公开的 arXiv 记录。
>
> 公开证据说明：论文面向角度-距离联合信道获取，设计可移动天线辅助的分层波束训练与聚焦波束码本，并在仿真中与固定位置和远场基线比较。
>
> 限制：公开证据没有证明实测硬件表现、机械控制开销，也没有覆盖校准、耦合、遮挡和时变信道下的稳健性。
>
> [一手记录](https://arxiv.org/abs/2609.03776)
