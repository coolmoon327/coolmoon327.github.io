---
{
  "title": "无线供能边缘计算：在线调度如何兼顾时延与能耗",
  "locale": "zh",
  "slug": "wireless-powered-edge",
  "newsId": "news-20260803-wireless-powered-edge",
  "translationKey": "news-20260803-wireless-powered-edge",
  "generated": true,
  "date": "2026-08-03",
  "lastmod": "2026-12-08",
  "coverageStart": "2026-03-09",
  "coverageEnd": "2026-03-09",
  "module": "fields",
  "keywords": [
    "wireless-powered-edge",
    "wireless-optimization",
    "energy-constrained-iot"
  ],
  "authors": [
    "Xingqiu He",
    "Chaoqun You",
    "Yuzhi Yang",
    "Zihan Chen",
    "Yuhang Shen",
    "Tony Q. S. Quek",
    "Yue Gao"
  ],
  "subjectIds": [
    "xingqiu-he",
    "yuzhi-yang-wireless"
  ],
  "workIds": [
    "arxiv-2603-07984"
  ],
  "coverTone": "mint",
  "coverKicker": "领域动态",
  "coverTitle": "在同一队列模型中权衡能量与时延",
  "coverPoints": [
    "无线供能",
    "Lyapunov 控制",
    "仿真"
  ],
  "description": "解释无线供能边缘计算中的 Lyapunov 在线调度器，并区分其时延—能耗保证与仅由仿真提供的实践验证。",
  "draft": false,
  "hidden": false,
  "archived": false
}
---

在无线供能移动边缘计算（WP-MEC）中，设备既面临随机到达的计算任务，又受制于时变的无线能量采集：把采集到的能量挥霍在糟糕信道上会导致电量枯竭，可一味等待好信道又会让任务队列积压超时。预印本 [Energy-Efficient Online Scheduling for Wireless Powered Mobile Edge Computing Networks](https://arxiv.org/abs/2603.07984) 面向无未来信息的随机环境，用 Lyapunov 优化把长期队列稳定与能耗控制拆解为可实时执行的逐时隙决策。

## 从跨时隙耦合到“先松弛、再调整”与指派分解

为避免每个时隙在混合离散—连续空间里穷举搜索，作者引入**边际能效**指标，构造“先松弛、再调整（relax-then-adjust）”框架处理本地计算与任务卸载的联合决策，并将卸载子问题归约成结构清晰的经典指派问题。论文在所建队列与信道模型下推导了显式的时延—能耗理论性能界，并通过大量仿真验证了调度器表现。

这一理论与仿真框架清晰打通了随机网络控制到可执行在线调度的路径；至于实际射频能量传输效率、电路开销及真实业务流量下的模型失配，则有待后续硬件平台测试进一步检验。

## 研究札记

> ### Energy-Efficient Online Scheduling for Wireless Powered Mobile Edge Computing Networks
>
> **作者：** Xingqiu He, Chaoqun You, Yuzhi Yang, Zihan Chen, Yuhang Shen, Tony Q. S. Quek, Yue Gao
>
> **状态：** 预印本
>
> **主要来源：** [arXiv:2603.07984](https://arxiv.org/abs/2603.07984)
>
> **证据说明：** 论文给出时延与能耗的分析性能界并通过大量仿真验证，尚未包含实际部署的无线供能边缘硬件测试。
