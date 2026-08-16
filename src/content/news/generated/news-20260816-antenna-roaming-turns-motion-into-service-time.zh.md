---
{
  "title": "夹持天线在移动中服务，把定位时延纳入传输预算",
  "locale": "zh",
  "slug": "antenna-roaming-turns-motion-into-service-time",
  "newsId": "news-20260816-antenna-roaming-turns-motion-into-service-time",
  "translationKey": "news-20260816-antenna-roaming-turns-motion-into-service-time",
  "generated": true,
  "date": "2026-08-16",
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
## 重新定位会占用传输预算

夹持天线可以沿介质波导改变辐射单元的位置，但机械移动并非瞬时完成。若系统必须先停下、重新定位再传输，为获得更好信道几何所消耗的时间，可能抵消位置优化带来的收益。[这篇新预印本](https://arxiv.org/abs/2608.10136)把这项时延显式纳入统一的通信周期，并比较两种工作方式。

定点方式先把天线移动到选定位置，再为用户提供服务。论文提出的移动服务方式则让天线持续运动，同时完成传输。两者的差别由此变得清晰：定点方式可以利用某个位置上的较强信道；移动服务不需要单独预留定位阶段，但会在不断变化的信道条件下平均获得服务效果。

## 移动过程成为调度变量

作者分别建立两种方式的和速率最大化问题，再把连续移动优化转换为有限状态的序贯决策，并用动态规划求解。对于不受额外约束的移动服务，摘要给出一条解析式区间分配规则：天线经过每个位置时，为该位置瞬时速率最高的用户服务。移动速度、用户分配和传输时间因此进入同一套调度框架。

摘要称，定位开销较大时，仿真更支持移动服务，也显示动态规划方案能够改善和速率。不过，公开摘要没有给出具体收益幅度，也没有说明硬件切换成本、波导损耗模型，以及位置或信道知识不准确时的敏感性。在把结果视作部署方案之前，这些条件仍需进一步核验。

更重要的变化在于系统观念：可移动天线不一定只能在“机械调整”和“无线服务”之间轮流工作。把运动本身纳入通信周期后，控制器不仅要决定在哪里辐射，也要判断停下来是否值得付出相应时间。

## 研究札记

> ### Pinching-Antenna Systems: From Antenna Placement to Antenna Roaming
>
> - **作者：** Kaidi Wang、Daniel K. C. So、Zhiguo Ding
> - **公开记录：** [arXiv](https://arxiv.org/abs/2608.10136)
> - **已确认内容：** 预印本在有限移动速度下定义定点与移动服务两种方式，推导其和速率差异，并把相应优化转换为动态规划求解的序贯决策。
> - **阅读边界：** 摘要只报告定位开销显著时的仿真优势，没有给出具体幅度，也未展开运动、损耗与估计误差等实现条件。
