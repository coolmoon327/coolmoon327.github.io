---
{
  "title": "旋转天线方向，也会旋转它的偏振基",
  "locale": "zh",
  "slug": "rotatable-antenna-polarization",
  "newsId": "news-20260904-rotatable-antenna-polarization",
  "translationKey": "news-20260904-rotatable-antenna-polarization",
  "generated": true,
  "date": "2026-09-04",
  "coverageStart": "2026-09-03",
  "coverageEnd": "2026-09-03",
  "module": "fields",
  "keywords": ["wireless-communications", "movable-antennas", "ris", "wireless-optimization"],
  "authors": ["Chao Zhang", "Ruizhe Long", "Boon-Hee Soong", "Ying-Chang Liang"],
  "subjectIds": [],
  "workIds": ["arxiv-2609-03484"],
  "coverTone": "rose",
  "coverKicker": "空间-偏振联合设计",
  "coverTitle": "方向增益可能带来偏振损失",
  "coverPoints": ["可旋转天线朝向", "双偏振 RIS", "联合最小化发射功率"],
  "description": "一项公开预印本面向共生无线电链路，联合优化可旋转天线、偏振状态、波束成形和双偏振 RIS。",
  "draft": false,
  "hidden": false,
  "archived": false
}
---

可旋转天线可以把辐射方向指向更强链路，但物理旋转改变的不只是指向，还会改变天线的局部偏振基。某个朝向即使改善级联增益，也可能引入偏振失配，抵消部分收益。

一项新的公开预印本在双偏振可重构智能表面（RIS）辅助的共生无线电系统中研究这种耦合。论文的核心原则是：空间方向与偏振状态必须联合设计。

## 旋转增强级联链路，也会扰动偏振匹配

RIS 辅助链路需要信号经过表面前后的两段传播，因此可能承受双重衰落。调整天线朝向能够改善对表面的照射方向和接收方向，从而增强级联链路。

但旋转也会变换局部偏振坐标。如果发射机、接收机和双偏振 RIS 仍按固定坐标配置，偏振失配就可能吞掉方向增益。优化过程必须同时跟踪空间与偏振变化。

## 一个问题同时耦合四类控制变量

论文以最小化发射功率为目标，联合选择数字波束成形、天线旋转角度、收发偏振状态和双偏振 RIS 相移。约束条件保证主系统与次系统速率，并限制共生关系之外用户所承受的干扰温度。

这个问题是非凸的。作者采用交替优化，分别结合半定规划、差分凸规划和黎曼共轭梯度更新不同变量块。

## 低复杂度旋转方案把硬件约束摆到台前

作者还提出两种简化控制：一种让同一子阵共享旋转角度，另一种把旋转限制在离散码本中。公开摘要称，在所评估仿真中，两种方案降低旋转复杂度，同时保持与完整设计接近的表现；偏振感知方案所需发射功率也低于固定朝向和忽略偏振的基线。

现有证据没有证明电机精度、旋转时延、校准稳定性、双偏振 RIS 损耗或控制开销。实际系统能否保留数值功率优势，取决于这些硬件因素。

## 研究札记

> **Polarization-Aware Rotatable Antennas for RIS-Empowered Symbiotic Radios**
>
> 作者：Chao Zhang、Ruizhe Long、Boon-Hee Soong、Ying-Chang Liang。
>
> 状态：2026 年 9 月 3 日公开的 arXiv 记录。
>
> 公开证据说明：论文联合优化数字波束成形、天线朝向、偏振状态和双偏振 RIS 相移，并提出共享旋转与离散码本两种低复杂度方案。
>
> 限制：结果来自仿真，不能证明实测硬件中的机械、校准、控制或双偏振表面表现。
>
> [一手记录](https://arxiv.org/abs/2609.03484)
