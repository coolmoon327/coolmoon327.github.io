---
{
  "title": "遮挡环境下的夹持天线：中断约束 EDMA",
  "locale": "zh",
  "slug": "pinching-outage-edma",
  "newsId": "news-20260804-pinching-outage-edma",
  "translationKey": "news-20260804-pinching-outage-edma",
  "generated": true,
  "date": "2026-08-04",
  "lastmod": "2026-12-08",
  "coverageStart": "2026-07-21",
  "coverageEnd": "2026-07-21",
  "module": "interests",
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
  "coverTone": "amber",
  "coverKicker": "夹持天线",
  "coverTitle": "近期接入控制预印本",
  "coverPoints": [
    "遮挡",
    "功率分配",
    "明确局限"
  ],
  "description": "研究带中断约束的遮挡感知 EDMA、PGD 与 SCA，并将“接近最优”严格限定在预印本测试的数值设置中。",
  "draft": false,
  "hidden": false,
  "archived": false
}
---

夹持天线系统常凭借短距离视距路径展现高容量优势，但在真实室内空间里，直达路径随时可能被人体或障碍物阻断，非视距散射带来随机起伏，信号沿波导传输也会持续衰减。[Outage-Constrained Environment Division Multiple Access for Pinching-Antenna Systems](https://arxiv.org/abs/2607.18738) 将这三类非理想因素纳入统计速率中断约束，联合决定辐射点部署与发射功率分配。

## 先精确刻画双用户，再显式权衡多用户近似

论文从双用户场景切入，推导出同时包含视距遮挡、非视距散射与波导内衰减的**精确中断概率表达式**，并利用投影梯度下降（PGD）联合优化天线部署与功率，使中断概率成为设计时的硬约束而非事后检验项。

当用户规模扩大、精确中断表达式难以直接求解时，作者转用 **Chernoff 界近似**并结合**逐次凸近似（SCA）**迭代求解——用明确可控的近似代价换取多用户可扩展性。仿真中该方法在测试设置下接近选定数值基准，但“接近最优”仍受限于具体仿真参数以及 Chernoff 与凸化近似的松紧度，真实遮挡统计与波导硬件实测仍是后续必经考验。

## 研究札记

> ### Outage-Constrained Environment Division Multiple Access (EDMA) for Pinching-Antenna Systems
>
> **作者：** Weihao Mao, Yang Lu, Yanqing Xu, Zhiguo Ding
>
> **状态：** 预印本
>
> **主要来源：** [arXiv:2607.18738](https://arxiv.org/abs/2607.18738)
>
> **证据说明：** 推导双用户精确中断表达式并应用 PGD，多用户扩展采用 Chernoff 近似与逐次凸近似；结果基于仿真模型，多用户求解以精确性换取可扩展性。
