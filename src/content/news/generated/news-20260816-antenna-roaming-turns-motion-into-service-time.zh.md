---
{
  "title": "夹持天线在移动中服务，把定位时延纳入传输预算",
  "locale": "zh",
  "slug": "antenna-roaming-turns-motion-into-service-time",
  "newsId": "news-20260816-antenna-roaming-turns-motion-into-service-time",
  "translationKey": "news-20260816-antenna-roaming-turns-motion-into-service-time",
  "generated": true,
  "date": "2026-08-16",
  "lastmod": "2026-12-08",
  "coverageStart": "2026-08-10",
  "coverageEnd": "2026-08-10",
  "module": "fields",
  "keywords": ["pinching-antennas", "wireless-communications", "resource-allocation"],
  "authors": ["Kaidi Wang", "Daniel K. C. So", "Zhiguo Ding"],
  "subjectIds": [],
  "workIds": ["arxiv-2608-10136"],
  "coverTone": "amber",
  "coverKicker": "夹持天线控制",
  "coverTitle": "天线移动时也能服务用户",
  "coverPoints": ["有限移动速度", "定点与移动服务", "序贯调度"],
  "description": "一项新的夹持天线模型比较定点传输与沿波导持续移动时的用户服务，并把机械定位时延直接计入通信周期。",
  "draft": false,
  "hidden": false,
  "archived": false
}
---

夹持天线可以沿介质波导调整辐射位置以贴近用户，但机械移动受限于有限速度，不可能瞬时到位。如果系统每次都要先停下来重新定位、到位后再发数据，花在路上的机械时延很可能吃掉更好信道几何带来的吞吐收益。[这项预印本](https://arxiv.org/abs/2608.10136)把有限移动速度直接写进统一的通信周期预算，正面对比两种工作模式：**定点服务（placement）**与**漫游服务（roaming）**。

## 定点等待还是边走边传：机械时间进入调度决策

在定点模式下，天线先滑行到选定位置再开始传输，能够充分吃满某几个几何优势点的高瞬时信道增益，但必须单独支付定位等待时间；而在论文提出的漫游模式下，天线沿波导持续移动的同时不断向用户发射信号，省去了专门的定位静默期，代价是服务效果会在不断变化的信道增益上被平均。

作者为两种模式分别建立和速率最大化问题，将原本连续的波导运动轨迹离散为有限状态序贯决策，并借助动态规划（DP）求解。对于无额外约束的漫游模式，论文给出了直观的解析区间分配规则：天线经过波导上任意位置时，直接将该瞬时区间分配给此时瞬时速率最高的用户。移动速度、用户调度与传输时长由此被整合进同一套调度模型。

## 定位开销主导时的漫游优势与未竟实现细节

仿真结果显示，当机械重定位开销不可忽略时，漫游服务相对定点模式具备明显优势，动态规划调度也带来了更高的系统和速率。不过，公开摘要尚未披露具体增益幅度、硬件切换代价、介质波导衰减模型以及位置或信道估计误差的敏感度，实际系统在决定“停还是不停”之前仍需把这些物理参数量化清楚。

## 研究札记

> ### Pinching-Antenna Systems: From Antenna Placement to Antenna Roaming
>
> - **作者：** Kaidi Wang、Daniel K. C. So、Zhiguo Ding
> - **公开记录：** [arXiv](https://arxiv.org/abs/2608.10136)
> - **核心机制：** 在有限移动速度与统一周期预算下对比定点传输与持续移动漫游服务，推导和速率差异并以动态规划求解序贯调度，给出无约束漫游的解析区间分配规则。
> - **适用边界：** 摘要未披露具体数值增益、切换开销、波导损耗模型及位置/CSI 误差敏感性。
