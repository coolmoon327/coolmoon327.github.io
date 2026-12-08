---
{
  "title": "Paschalis C. Sofotasios 教授：雷达与 RIS 均不确定时如何检测",
  "locale": "zh",
  "slug": "paschalis-ris-radar-coexistence",
  "newsId": "news-20260827-paschalis-ris-radar-coexistence",
  "translationKey": "news-20260827-paschalis-ris-radar-coexistence",
  "generated": true,
  "date": "2026-08-27",
  "lastmod": "2026-12-08",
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

当雷达与蜂窝通信共享同一段频谱时，两边共享的往往只有电磁空间，而不一定共享时序、相位或信道信息。如果通信用户恰好落在雷达排他区内，接收机面对的是一套双重失明环境：高功率雷达持续发射非协同干扰，其干扰相位难以逐符号追踪；与此同时，用于辅助通信的可重构智能表面（RIS）也会引入相位配置误差，进一步削弱传统相干解调所依赖的相位对齐前提。Paschalis C. Sofotasios 教授及合作者在近期预印本中，正是面向这种高度不完备信息条件构造实用检测器。

## 把雷达相位视为未知干扰量，重划接收机任务边界

传统共存分析常假设接收机具备精确的瞬时信道状态信息（CSI），或者能够先估计出雷达干扰相位再做消除。但当雷达系统并不与通信网协同、且 RIS 相位存在随机残差时，强行估计所有隐变量不仅开销巨大，而且微小的相位偏差就可能让相干检测器性能急剧退化。

作者采取了更务实的统计信号处理思路：不再要求接收机在每次判决前恢复雷达干扰相位，而是将其作为未知干扰参量（nuisance parameter）在似然函数中直接边缘化处理。这样，设计重心从“把不可观测量估得更准”，转向“仅凭当前真正可得的统计与信道信息构造稳健判决统计量”。

## 两类信息预算对应的检测架构

针对接收机掌握信道信息的不同程度，论文给出两条清晰的检测路径：

- **非相干检测器（无瞬时 CSI）**：完全放弃对瞬时信道状态的依赖，并将 RIS 相位不确定性直接写进观测模型。作者先推导出精确似然比表达式，再针对低至中等信干噪比（SINR）区间化简为可实时计算的闭式检测规则。
- **失配相干检测器（非理想 CSI）**：面向已经获取信道估计、但估计存在误差的接收机，通过成对错误概率（PEP）分析结合 Gauss–Chebyshev 数值求积，得到可精确评估失配代价的解析近似框架。

这两种方案对应着系统设计中两档截然不同的信息预算：前者以极低开销换取对雷达相位和瞬时信道的免疫，后者则利用不完美信道估计争取更高检测灵敏度，同时显式承担模型失配带来的性能折损。

## 贴近最大似然的性能表现与适用边界

在论文考察的信道与 SINR 工作区间内，解析与数值评估显示，所提非相干闭式规则在无需追踪雷达干扰相位的前提下，误码性能能够逼近最优最大似然（ML）检测器。这一结论为雷达—通信共存中的低复杂度接收机设计提供了有价值的参考。不过，当前结果仍建立在既定的统计信道、RIS 相位误差分布与工作区间假设之上，真实硬件前端非理想特性及复杂外场干扰下的表现尚待进一步实测验证。

## 研究札记

> **RIS-Assisted Radar-Communication Coexistence: Detection Analysis with Channel Uncertainties**
>
> 作者：Rawan Derbas、Shimaa Naser、Hamad Yahya、Sanjeev Gurugopinath、Paschalis C. Sofotasios、Sami Muhaidat。
>
> 状态：2026 年 8 月 24 日公开的预印本记录。
>
> 核心工作：面向非协同雷达干扰与 RIS 相位不确定性并存的通信链路，推导无瞬时 CSI 下的非相干闭式检测器及非理想 CSI 下的失配相干检测与 Gauss–Chebyshev PEP 近似分析。
>
> 边界说明：现有结果来自既定信道与 RIS 误差模型下的理论分析与数值仿真，尚未涵盖硬件实测及模型外场景验证。
>
> [一手记录](https://doi.org/10.48550/arXiv.2608.23422)
