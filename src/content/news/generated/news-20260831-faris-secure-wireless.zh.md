---
{
  "title": "为保密通信联合配置有源反射与流体天线端口",
  "locale": "zh",
  "slug": "faris-secure-wireless",
  "newsId": "news-20260831-faris-secure-wireless",
  "translationKey": "news-20260831-faris-secure-wireless",
  "generated": true,
  "date": "2026-08-31",
  "coverageStart": "2026-08-28",
  "coverageEnd": "2026-08-28",
  "module": "fields",
  "keywords": ["wireless-communications", "physical-layer-security", "ris", "movable-antennas", "resource-allocation"],
  "authors": ["Hong-Bae Jeon", "Yonghwi Kim", "Hyung-Joo Moon", "Kai-Kit Wong"],
  "subjectIds": [],
  "workIds": ["arxiv-2608-27837"],
  "coverTone": "rose",
  "coverKicker": "物理层安全",
  "coverTitle": "有源表面结合可选天线端口",
  "coverPoints": ["联合优化发射与表面", "动态选择流体天线端口", "功率约束下的保密传输"],
  "description": "一项公开预印本把有源智能表面与可选择的流体天线端口结合起来，并联合优化它们以支持安全无线传输。",
  "draft": false,
  "hidden": false,
  "archived": false
}
---

物理层安全可以通过改变空间电磁场来增强保密传输，但当传播表面和接收端几何位置都可重构时，设计空间会迅速增大。一项新的公开预印本研究把有源可重构智能表面与可选择端口的流体天线结合起来。

## 两种重构机制协同工作

有源表面可以调节反射系数并提供放大能力，但受到功率预算约束。流体天线则能在候选端口之间选择，改变接收机采样空间信号的位置。两种机制会同时影响合法链路和窃听链路，因此分别配置可能错过有利组合。

论文把发射波束、有源反射系数和流体端口配置视为一个耦合设计问题，目标是在既定功率约束下改善安全传输。

## 交替优化处理连续与离散变量

这个问题同时包含连续的波束与表面变量，以及离散的端口选择。作者采用交替优化方法，在固定一部分变量时更新其他部分。

公开摘要称，数值评估优于论文所比较的基准方法，并在不利窃听几何条件下保持效果。这些结果说明的是给定模型场景中的表现，不能证明全局最优，也不能证明加入真实表面噪声、信道估计误差、切换延迟和硬件约束后仍有相同保密收益。

## 安全收益依赖可信的控制与校准

联合使用有源反射和端口选择能够增加空间控制自由度，但也带来更多控制面与校准要求。实际系统还需评估放大器噪声、功耗、端口耦合以及窃听信道信息不完整如何影响预期优势。

现有公开记录说明了联合建模、优化方法和数值比较，但硬件可行性以及信道不确定条件下的稳健性仍是部署前需要回答的问题。

## 研究札记

> **Enabling Secure Wireless Communications for FARIS-Aided Systems**
>
> 作者：Hong-Bae Jeon、Yonghwi Kim、Hyung-Joo Moon、Kai-Kit Wong。
>
> 状态：2026 年 8 月 28 日公开的预印本记录。
>
> 公开证据说明：论文在功率约束下联合优化发射波束、有源表面反射系数和流体天线端口配置，并与给定基准方法进行数值比较。
>
> 限制：现有证据来自数值评估，不能证明硬件可行性、全局最优性，也不能覆盖所有实现与信道不确定因素。
>
> [一手记录](https://arxiv.org/abs/2608.27837)
