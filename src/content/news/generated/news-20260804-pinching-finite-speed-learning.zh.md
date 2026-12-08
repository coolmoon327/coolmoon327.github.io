---
{
  "title": "有限速度夹持天线遇上联邦学习",
  "locale": "zh",
  "slug": "pinching-finite-speed-learning",
  "newsId": "news-20260804-pinching-finite-speed-learning",
  "translationKey": "news-20260804-pinching-finite-speed-learning",
  "generated": true,
  "date": "2026-08-04",
  "lastmod": "2026-12-08",
  "coverageStart": "2026-07-26",
  "coverageEnd": "2026-07-26",
  "module": "interests",
  "keywords": [
    "pinching-antennas",
    "learning-enabled-wireless",
    "wireless-optimization"
  ],
  "authors": [
    "Kaidi Wang",
    "Daniel K C So",
    "Zhiguo Ding"
  ],
  "subjectIds": [
    "zhiguo-ding"
  ],
  "workIds": [
    "arxiv-2607-23595"
  ],
  "coverTone": "mint",
  "coverKicker": "夹持天线",
  "coverTitle": "移动约束进入学习过程",
  "coverPoints": [
    "执行约束",
    "设备选择",
    "仿真"
  ],
  "description": "把有限天线速度引入联邦学习的设备选择与位置优化，并明确收敛和信息年龄增益都来自仿真。",
  "draft": false,
  "hidden": false,
  "archived": false
}
---

如果把夹持天线的移动理想化为瞬时到位，优化器就能白嫖空间几何增益而无需支付机械时间成本。但在每一轮都包含本地训练与无线上传的联邦学习中，哪怕短暂的重定位延迟也会拖慢整轮同步并拉高信息年龄（AoI）。[Age-of-Information Aware Federated Learning with Finite Speed Pinching Antenna](https://arxiv.org/abs/2607.23595) 将有限机械速度直接写进联邦学习循环，把参与设备、可达位置、本地计算与上传时长耦合为一个统一调度问题。

## 联盟博弈与分支定界协同权衡“路程与新鲜度”

作者采用两阶段结构匹配问题形态：离散侧用**联盟博弈**决定本轮纳入哪些设备更新；连续侧用**分支定界法**在有限速度划定的可达波导区间内优化辐射点位置。以信息年龄为目标后，天线不再盲目追逐远处的高信道峰值，而是权衡“更短上传时间”与“更长移动耗时”之间的净收益。

仿真报告了更快的收敛速度与更低的总信息年龄。需要说明的是，分支定界仅保证既定位置可行域内的子问题最优，而非端到端学习系统全局最优；执行器功耗、定位误差、机械磨损与重定位后的感知开销尚未进入硬件实测。

## 研究札记

> ### Age-of-Information Aware Federated Learning with Finite Speed Pinching Antenna
>
> **作者：** Kaidi Wang, Daniel K C So, Zhiguo Ding
>
> **状态：** 预印本
>
> **主要来源：** [arXiv:2607.23595](https://arxiv.org/abs/2607.23595)
>
> **证据说明：** 联盟博弈用于设备选择，分支定界法在有限速度可行域内优化天线位置；收敛与总 AoI 增益均来自仿真，未计入执行器能耗、定位误差与硬件实测。
