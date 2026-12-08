---
{
  "title": "夹持天线：公开证据目前能支持什么",
  "locale": "zh",
  "slug": "pinching-antenna-foundations",
  "newsId": "news-20260803-pinching-antenna-foundations",
  "translationKey": "news-20260803-pinching-antenna-foundations",
  "generated": true,
  "date": "2026-08-03",
  "lastmod": "2026-12-08",
  "coverageStart": "2024-12-03",
  "coverageEnd": "2025-07-17",
  "module": "interests",
  "keywords": [
    "pinching-antennas",
    "movable-antennas",
    "noma",
    "wireless-optimization",
    "physical-layer-security"
  ],
  "authors": [
    "Zhiguo Ding",
    "Robert Schober",
    "H. Vincent Poor",
    "Kaidi Wang",
    "Naofal Al-Dhahir"
  ],
  "subjectIds": [
    "zhiguo-ding"
  ],
  "workIds": [
    "doi-10-1109-tcomm-2025-3555866",
    "arxiv-2507-13307",
    "doi-10-1109-lwc-2025-3624885"
  ],
  "coverTone": "amber",
  "coverKicker": "研究兴趣",
  "coverTitle": "先看基础，再谈热度",
  "coverPoints": [
    "波导模型",
    "优化",
    "安全"
  ],
  "description": "从波导建模、位置规则和保密设计建立夹持天线基线，同时说明现有证据主要仍是分析与仿真。",
  "draft": false,
  "hidden": false,
  "archived": false
}
---

夹持天线通过沿介质波导动态放置辐射点，把原本固定的阵列几何变成了可控的通信自由度。在评判各种新原型与性能宣称之前，有必要先回到该方向的三篇奠基文献，看清理论框架已经证实了什么、又把哪些问题留给了硬件实验。

## 波导模型、闭式放置规律与保密激活

在 [波导系统建模论文](https://doi.org/10.1109/TCOMM.2025.3555866) 中，单波导位置直接改变视距几何与路损，同馈源多夹持点共享信号引出 NOMA 分析，多波导阵列则对接 MISO 干扰信道可达条件；随后的 [位置解析优化研究](https://arxiv.org/abs/2507.13307) 针对多类 OMA/NOMA 目标推导了闭式放置规律（公平型 OMA 折中覆盖全员，高信噪比下贪心 OMA 与公平型 NOMA 偏向距波导最近用户），把优化结构彻底透明化；而 [物理层安全快报](https://doi.org/10.1109/LWC.2025.3624885) 则将幅度增强、相位抑窃听与联盟博弈（辅以 Shapley 值和边际贡献）引入离散预安装点选择，展示了几何自由度的保密潜力。

这三项工作搭建了扎实的解析基线，但耦合损耗、信道获取成本、机械控制时延与非理想对手条件仍属于分析与仿真尚未覆盖的硬件实验疆域。

## 研究札记

> ### Flexible-Antenna Systems: A Pinching-Antenna Perspective
>
> - **作者：** Zhiguo Ding, Robert Schober, H. Vincent Poor
> - **状态：** 已发表期刊论文
> - **主要来源：** [IEEE Transactions on Communications](https://doi.org/10.1109/TCOMM.2025.3555866)
> **证据说明：** 分析和仿真尚未验证实际耦合损耗、控制开销、信道获取或硬件原型。
>
> ### Analytical Optimization for Antenna Placement in Pinching-Antenna Systems
>
> - **作者：** Zhiguo Ding, H. Vincent Poor
> - **状态：** 预印本
> - **主要来源：** [arXiv:2507.13307](https://arxiv.org/abs/2507.13307)
> **证据说明：** 放置结论依赖论文给定的目标与信道模型，其中高信噪比结果属于渐近结论。
>
> ### Pinching-Antenna Systems for Physical Layer Security
>
> - **作者：** Kaidi Wang, Zhiguo Ding, Naofal Al-Dhahir
> - **状态：** 已发表期刊论文
> - **主要来源：** [IEEE Wireless Communications Letters](https://doi.org/10.1109/LWC.2025.3624885)
> **证据说明：** 模型假设已知信道并采用离散候选位置，验证来自仿真，没有真实对手或硬件实验。
