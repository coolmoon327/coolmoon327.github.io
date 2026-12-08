---
{
  "title": "Zhiguo Ding 教授：面向夹持天线的中断约束 EDMA",
  "locale": "zh",
  "slug": "zhiguo-outage-edma",
  "newsId": "news-20260804-zhiguo-outage-edma",
  "translationKey": "news-20260804-zhiguo-outage-edma",
  "generated": true,
  "date": "2026-08-04",
  "lastmod": "2026-12-08",
  "coverageStart": "2026-07-21",
  "coverageEnd": "2026-07-21",
  "module": "advisors",
  "keywords": [
    "pinching-antennas",
    "noma",
    "wireless-optimization",
    "resilient-wireless"
  ],
  "authors": [
    "Weihao Mao",
    "Yang Lu",
    "Yanqing Xu",
    "Zhiguo Ding"
  ],
  "subjectIds": [
    "zhiguo-ding"
  ],
  "workIds": [
    "arxiv-2607-18738"
  ],
  "focusSubjectId": "zhiguo-ding",
  "coverTone": "amber",
  "coverKicker": "近期导师研究",
  "coverTitle": "考虑遮挡的接入设计",
  "coverPoints": [
    "中断约束",
    "EDMA",
    "仿真"
  ],
  "description": "概述遮挡、散射和衰减条件下的中断约束夹持天线 EDMA，并清楚保留近似方法与仿真证据的边界。",
  "draft": false,
  "hidden": false,
  "archived": false
}
---

夹持天线沿介质波导移动辐射点，确实能在理想视距下显著压低路损，但真实室内传播随时会遭遇遮挡、多径散射与波导内衰减。Zhiguo Ding 教授参与的这项工作 [Outage-Constrained Environment Division Multiple Access for Pinching-Antenna Systems](https://arxiv.org/abs/2607.18738)，将环境不确定性从“事后检验指标”直接前移为多址接入与天线部署的硬约束。

## 从双用户精确中断到多用户 Chernoff-SCA

论文同时建模视距遮挡、非视距散射和介质波导内传输衰减，并以统计速率中断约束联合优化夹持天线部署位置与发射功率分配。其数学推导层次清晰：

- **双用户精确解析**：先推导双用户场景的精确中断概率闭式表达，在不引入额外概率近似的前提下，直观揭示遮挡、散射与波导衰减对可靠性的耦合作用，再通过投影梯度下降（PGD）求解联合部署与功率分配。
- **多用户可扩展近似**：用户数增加后精确中断概率不再易处理，作者改用 **Chernoff 界近似**构造可处理的中断约束，再结合**逐次凸近似（SCA）**迭代更新设计，明确标出了从精确性向可扩展性过渡的近似边界。

## 可靠性导向的设计转向与实测边界

仿真结果表明，所提方案在测试设置下接近选定的数值基准。相较具体曲线，更值得关注的是建模思路的推进：环境遮挡与波导损耗直接塑造天线部署与 EDMA 接入策略。由于当前证据仍属解析与数值仿真，“接近最优”仅适用于测试场景，多用户性能也受 Chernoff 界与凸近似松紧度影响，真实遮挡统计与波导实测仍是下一步验证重点。

## 研究札记

> ### Outage-Constrained Environment Division Multiple Access (EDMA) for Pinching-Antenna Systems
>
> **作者：** Weihao Mao, Yang Lu, Yanqing Xu, Zhiguo Ding
>
> **状态：** 预印本
>
> **主要来源：** [arXiv:2607.18738](https://arxiv.org/abs/2607.18738)
>
> **证据说明：** 论文先推导双用户精确中断表达式并以 PGD 求解，再以 Chernoff 近似和逐次凸近似扩展至多用户场景；结论基于理论分析与仿真，多用户结果依赖概率界与凸近似。
