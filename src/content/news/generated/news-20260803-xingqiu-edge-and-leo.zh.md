---
{
  "title": "Xingqiu He 博士：在线边缘调度与预测式低轨切换",
  "locale": "zh",
  "slug": "xingqiu-edge-and-leo",
  "newsId": "news-20260803-xingqiu-edge-and-leo",
  "translationKey": "news-20260803-xingqiu-edge-and-leo",
  "generated": true,
  "date": "2026-08-03",
  "lastmod": "2026-12-08",
  "coverageStart": "2026-03-09",
  "coverageEnd": "2026-03-09",
  "module": "interests",
  "keywords": [
    "wireless-powered-edge",
    "wireless-optimization",
    "energy-constrained-iot",
    "non-terrestrial-networks",
    "learning-enabled-wireless"
  ],
  "authors": [
    "Xingqiu He",
    "Chaoqun You",
    "Yuzhi Yang",
    "Zihan Chen",
    "Yuhang Shen",
    "Tony Q. S. Quek",
    "Yue Gao",
    "Zijie Ying"
  ],
  "subjectIds": [
    "xingqiu-he",
    "yuzhi-yang-wireless"
  ],
  "workIds": [
    "arxiv-2603-07984",
    "arxiv-2603-07987"
  ],
  "focusSubjectId": "xingqiu-he",
  "coverTone": "mint",
  "coverKicker": "合作研究",
  "coverTitle": "跨边缘与轨道的优化",
  "coverPoints": [
    "无线供能",
    "在线调度",
    "预测切换"
  ],
  "description": "并列呈现队列感知的无线供能边缘调度与预测式低轨切换，突出优化结构，也说明仍缺少运营部署证据。",
  "draft": false,
  "hidden": false,
  "archived": false
}
---

能量受限的地面边缘计算与高速掠过的低轨（LEO）卫星切换，表面上分属两套截然不同的网络，但 Xingqiu He 博士近期的这两项工作共享同一套核心方法论：面对无法预知的未来，先从物理系统中剥离出可利用的确定性规律（队列守恒与轨道几何），再围绕这种结构设计轻量的在线决策器。

## 无线供能边缘：Lyapunov 队列控制与指派分解

在 [Energy-Efficient Online Scheduling for Wireless Powered Mobile Edge Computing Networks](https://arxiv.org/abs/2603.07984) 中，任务到达、信道衰落与无线能量采集逐时隙随机波动。作者利用 Lyapunov 优化把长期时延—能耗权衡转化为逐时隙在线子问题，并依托边际能效构造“先松弛、再调整”的求解流程，将卸载决策化归为经典指派问题，在无需未来信息的前提下给出理论时延—能耗保证与大规模仿真验证。

## 低轨卫星切换：从被动触发转向轨迹预测规划

在 [PreHO: Predictive Handover for LEO Satellite Networks](https://arxiv.org/abs/2603.07987) 中，这一思路被映射到轨道移动性管理：不再等待信号跌破门限后仓促切换，而是利用可预测的卫星轨道与相对平滑的信道演化，通过交替优化与动态规划提前编排候选卫星与切换时机。基于真实轨迹数据的评估降低了信令开销与切换时延，但在突发遮挡、星历偏差与实网部署条件下的鲁棒性仍待现网验证。

## 研究札记

> ### Energy-Efficient Online Scheduling for Wireless Powered Mobile Edge Computing Networks
>
> **作者：** Xingqiu He, Chaoqun You, Yuzhi Yang, Zihan Chen, Yuhang Shen, Tony Q. S. Quek, Yue Gao
>
> **状态：** 预印本
>
> **主要来源：** [arXiv:2603.07984](https://arxiv.org/abs/2603.07984)
>
> **证据说明：** 给出时延与能耗理论保证并完成大量仿真验证，尚未包含真实部署的无线供能边缘平台实测。
>
> ### PreHO: Predictive Handover for LEO Satellite Networks
>
> **作者：** Xingqiu He, Zijie Ying, Chaoqun You, Yue Gao
>
> **状态：** 预印本
>
> **主要来源：** [arXiv:2603.07987](https://arxiv.org/abs/2603.07987)
>
> **证据说明：** 基于真实数据驱动轨迹评估，非运营卫星网络实测；增益依赖轨道与信道可预测性。
