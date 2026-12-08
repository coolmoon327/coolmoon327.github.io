---
{
  "title": "Zhiguo Ding 教授：夹持天线的基础、放置与安全",
  "locale": "zh",
  "slug": "zhiguo-pinching-foundations",
  "newsId": "news-20260803-zhiguo-pinching-foundations",
  "translationKey": "news-20260803-zhiguo-pinching-foundations",
  "generated": true,
  "date": "2026-08-03",
  "lastmod": "2026-12-08",
  "coverageStart": "2024-12-03",
  "coverageEnd": "2025-07-17",
  "module": "advisors",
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
  "focusSubjectId": "zhiguo-ding",
  "coverTone": "amber",
  "coverKicker": "导师研究",
  "coverTitle": "夹持天线早期研究脉络",
  "coverPoints": [
    "系统模型",
    "放置规则",
    "保密通信"
  ],
  "description": "从波导系统模型追踪到闭式位置优化与保密控制，为理解该领域最新原型结论提供可核查的基础。",
  "draft": false,
  "hidden": false,
  "archived": false
}
---

一个新兴射频硬件概念要成长为扎实的研究方向，必须依次跨过三道门槛：建立可分析的通信系统模型、提炼可解释的优化结构，以及验证它在具体网络任务中的独特自由度。Zhiguo Ding 教授领衔的这三篇早期夹持天线（pinching-antenna）论文，正好构成了这条“系统抽象—解析规则—物理层安全”的完整起跑线。

## 从波导抽象到解析放置规则与物理层安全

在奠基工作 [Flexible-Antenna Systems: A Pinching-Antenna Perspective](https://doi.org/10.1109/TCOMM.2025.3555866) 中，沿介质波导布置的介质夹持单元被抽象为可重构辐射点：单波导下位置直接改写视距路损，同馈源多夹持点共享信号天然引出 NOMA 结构，而多波导系统则与 MISO 干扰信道建立对应关系，奠定了后续文献通用的建模语言。

随后的 [Analytical Optimization for Antenna Placement](https://arxiv.org/abs/2507.13307) 没有停留在黑箱数值搜索，而是针对多类 OMA 与 NOMA 目标推导了闭式放置规则：公平型 OMA 倾向兼顾用户群体的折中位置，而高信噪比下贪心 OMA 与公平型 NOMA 则向最靠近波导的用户收敛，为后续复杂算法提供了可解释的解析基准。

第三篇 [Pinching-Antenna Systems for Physical Layer Security](https://doi.org/10.1109/LWC.2025.3624885) 将几何自由度引入保密通信：以幅度控制增强合法链路、相位对齐压制窃听链路，并借联盟博弈结合 Shapley 值与边际贡献从离散预安装点中筛选激活集合，在仿真中展示了位置作为安全资源的潜力。

三篇基础工作清晰界定了理论边界，也直接标出了后续硬件原型必须回答的问题：实际耦合损耗、信道获取开销、机械控制时延以及真实非合作窃听条件下的稳健性。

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
