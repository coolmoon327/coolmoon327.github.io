---
{
  "title": "Zhiguo Ding 教授：有限速度夹持天线下的联邦学习",
  "locale": "zh",
  "slug": "zhiguo-finite-speed-fl",
  "newsId": "news-20260804-zhiguo-finite-speed-fl",
  "translationKey": "news-20260804-zhiguo-finite-speed-fl",
  "generated": true,
  "date": "2026-08-04",
  "lastmod": "2026-12-08",
  "coverageStart": "2026-07-26",
  "coverageEnd": "2026-07-26",
  "module": "advisors",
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
  "focusSubjectId": "zhiguo-ding",
  "coverTone": "mint",
  "coverKicker": "近期导师研究",
  "coverTitle": "把理想移动改成实际约束",
  "coverPoints": [
    "有限速度",
    "联邦学习",
    "信息年龄"
  ],
  "description": "概述有限速度夹持天线联邦学习，其中联盟选择与分支定界位置优化目前只通过仿真评估。",
  "draft": false,
  "hidden": false,
  "archived": false
}
---

夹持天线通过沿波导调整辐射点位置来重塑信道，但早期研究常把移动理想化为瞬时完成。Zhiguo Ding 教授参与的 [Age-of-Information Aware Federated Learning with Finite Speed Pinching Antenna](https://arxiv.org/abs/2607.23595) 去掉了这一便利假设：一旦移动受限于有限机械速度，每轮联邦学习的重定位时间就会直接挤占本地计算与上行传输窗口，进而改变全局模型更新的新鲜度（AoI）。

## 联盟博弈选设备 + 分支定界定位置

面对“离散设备参与”与“连续可达位置”之间的强耦合，论文将求解拆成结构匹配的两层：用**联盟博弈（coalition game）**决定本轮参与聚合的设备集合，再用**分支定界法（branch-and-bound）**在有限速度划定的本轮可达波导区间内优化辐射点位置。两层决策通过每轮时间预算与信息年龄紧密联动——即便远方某个位置信道更好，如果跑过去花掉太多时间导致更新陈旧，系统也会主动舍弃。

## 仿真收敛收益与待测执行代价

仿真结果显示，所提联合设计在收敛速度与总信息年龄上均优于对比方案，说明纳入真实物理移动约束会重排整个学习—通信调度优先级。不过，当前评估尚未计入执行器功耗、定位误差、机械磨损、校准与重定位后的信道测量时延，这些硬件成本仍待实测平台检验。

## 研究札记

> ### Age-of-Information Aware Federated Learning with Finite Speed Pinching Antenna
>
> **作者：** Kaidi Wang, Daniel K C So, Zhiguo Ding
>
> **状态：** 预印本
>
> **主要来源：** [arXiv:2607.23595](https://arxiv.org/abs/2607.23595)
>
> **证据说明：** 联盟博弈负责设备选择，分支定界法在有限速度可行域内优化天线位置；更快收敛与更低总 AoI 均为仿真结果，未含实测执行器开销或硬件验证。
