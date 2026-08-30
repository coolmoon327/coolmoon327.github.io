---
{
  "title": "Paschalis C. Sofotasios 教授：雷达与 RIS 均不确定时如何检测",
  "locale": "zh",
  "slug": "paschalis-ris-radar-coexistence",
  "newsId": "news-20260827-paschalis-ris-radar-coexistence",
  "translationKey": "news-20260827-paschalis-ris-radar-coexistence",
  "generated": true,
  "date": "2026-08-27",
  "coverageStart": "2026-08-24",
  "coverageEnd": "2026-08-24",
  "module": "advisors",
  "keywords": ["wireless-communications", "ris", "isac"],
  "authors": ["Rawan Derbas", "Shimaa Naser", "Hamad Yahya", "Sanjeev Gurugopinath", "Paschalis C. Sofotasios", "Sami Muhaidat"],
  "subjectIds": ["paschalis-sofotasios"],
  "workIds": ["doi-10-48550-arxiv-2608-23422"],
  "focusSubjectId": "paschalis-sofotasios",
  "coverTone": "ocean",
  "coverKicker": "导师研究",
  "coverTitle": "雷达相位与 RIS 相位都不可靠时的检测",
  "coverPoints": ["非协同雷达干扰", "非相干与失配相干检测", "低至中等 SINR 闭式分析"],
  "description": "Paschalis C. Sofotasios 教授及合作者研究 RIS 辅助雷达通信共存：当干扰相位和信道信息不确定时，接收机仍可采用怎样的实用检测器。",
  "draft": false,
  "hidden": false,
  "archived": false
}
---

雷达与通信系统可以共享频谱，却未必共享时序、相位或信道信息。若通信用户位于雷达排他区内，问题会更棘手：雷达持续工作，干扰相位难以追踪，可重构智能表面（RIS）的相位误差还会削弱相干处理。Paschalis C. Sofotasios 教授及合作者研究的正是这种信息不完整条件下的检测方法。

## 接收机不能假定系统已经协同

公开记录考虑一条受到非协同雷达干扰的 RIS 辅助通信链路。系统同时存在两类不确定性：接收机可能拿不到瞬时信道状态信息，RIS 的实际相位也可能偏离设定值。如果检测器默认其中任一信息是完美的，即便推导简洁，也很难对应论文所描述的真实场景。

因此，这项工作没有要求接收机逐次恢复雷达干扰相位，而是把它作为未知干扰量处理。设计重点由“估计所有隐变量”转向“利用当前确实可用的信息构造可靠判决统计量”。

## 两类信息条件对应两种检测器

第一种方案采用非相干检测，不依赖瞬时信道状态信息，并直接纳入 RIS 相位不确定性。作者先给出精确似然表达式，再针对低至中等信干噪比推导闭式检测器。第二种方案面向拥有信道信息但估计不准确的接收机，采用失配相干检测，并通过成对错误概率分析和 Gauss-Chebyshev 求积得到可计算的近似式。

两种方案并非只是在相同条件下比较算法优劣，而是对应不同的信息预算：前者减少对信道知识的依赖，后者利用不完美的信道估计，同时承担模型失配带来的代价。

## 公开证据说明了什么

公开摘要称，在所评估的工作区间内，所提非相干规则的表现接近最优最大似然检测器。这个结果具有实际意义，因为检测器不必追踪雷达干扰相位。不过，现有公开证据仍局限于给定信道、RIS 误差和信干噪比模型，尚不能据此判断硬件实现或更广泛部署条件下的表现。

这项工作的启示不只是一条检测公式：面对共存系统中的不可观测量，稳健性有时来自重新定义接收机需要估计什么，而不仅是把一个难以获得的量估得更准。

## 研究札记

> **RIS-Assisted Radar-Communication Coexistence: Detection Analysis with Channel Uncertainties**
>
> 作者：Rawan Derbas、Shimaa Naser、Hamad Yahya、Sanjeev Gurugopinath、Paschalis C. Sofotasios、Sami Muhaidat。
>
> 状态：2026 年 8 月 24 日公开的预印本记录。
>
> 公开证据说明：论文针对非协同雷达干扰、RIS 相位不确定以及瞬时信道信息缺失或不准确的场景，推导了非相干和失配相干检测器。
>
> 限制：公开摘要给出分析与数值评估，但没有证明硬件实现效果，也不能覆盖既定模型和工作区间之外的条件。
>
> [一手记录](https://doi.org/10.48550/arXiv.2608.23422)
