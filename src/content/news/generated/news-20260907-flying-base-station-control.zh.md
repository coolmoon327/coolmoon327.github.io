---
{
  "title": "空中基站的连接率与能效指向不同控制策略",
  "locale": "zh",
  "slug": "flying-base-station-control",
  "newsId": "news-20260907-flying-base-station-control",
  "translationKey": "news-20260907-flying-base-station-control",
  "generated": true,
  "date": "2026-09-07",
  "lastmod": "2026-12-08",
  "coverageStart": "2026-09-07",
  "coverageEnd": "2026-09-07",
  "module": "fields",
  "keywords": ["wireless-communications", "reinforcement-learning", "resource-allocation", "non-terrestrial-networks"],
  "authors": ["Fady A. Abouelghit", "Karim G. Seddik"],
  "subjectIds": [],
  "workIds": ["doi-10-21203-rs-3-rs-10635241-v1"],
  "coverTone": "amber",
  "coverKicker": "空中网络控制",
  "coverTitle": "位置、功率与启停联合决策",
  "coverPoints": ["三维部署位置", "功率与启停选择", "遗传搜索对比 PPO"],
  "description": "一项公开预印本在同一仿真网络模型下，对比遗传搜索与近端策略优化联合控制空中基站位置、功率和启停。",
  "draft": false,
  "hidden": false,
  "archived": false
}
---

地面蜂窝网络遭遇突发拥塞、链路中断或临时盲区时，把基站部署到空中平台可以迅速补充覆盖。但基站离开固定铁塔后，原本分层的无线资源管理问题紧密耦合：平台悬停位置、发射功率以及是否开启该基站，共同决定全网信号覆盖与同频干扰格局。

2026 年 9 月公开的这项预印本把三维位置、发射功率和启停状态纳入同一个混合整数非线性规划（MINLP）问题：三维坐标和发射功率是连续变量，启停状态是离散变量，用户接入由信干噪比（SINR）非线性决定。研究在统一传播与成本模型下，对比遗传算法（GA）与近端策略优化（PPO）两条求解路线。

## 位置、功率和启停的混合整数耦合

把空中基站挪向未覆盖用户或提高发射功率，都能增强期望信号，但也可能抬高邻近区域的同频干扰；多开启一座平台会带来更多空间自由度与容量，同时引入新干扰源与额外能耗。论文因此把用户连接率与空中基站总发射功率共同放入目标权衡，让控制器自主决定开启数量、悬停坐标和功率档位。

## QuaDRiGa 信道下的帕累托前沿分流

作者利用基于几何的随机信道模型 QuaDRiGa 搭建大规模仿真环境，覆盖符合 3GPP 标准的空地链路与地面链路。遗传算法以种群搜索联合演化连续位置、功率与离散启停；PPO 基线则在同一决策空间内学习序贯控制策略。

在论文报告的部署规模与代价设置下，两种方法在多目标前沿上自然分流：遗传算法取得更高用户连接率，且优势在干扰受限场景中更显著；PPO 基线行为更保守，发射功率更低、干扰更少，偏向能效一侧。这一对照并未宣称某种算法普遍占优，而是揭示了不同搜索机制在连接率—能效前沿上的内在偏置。

## 可复现基准与真实飞行边界

共享系统模型与代价配置只是公平基准的起点。遗传搜索按实例在线演化，PPO 把算力前置到离线训练，完整基准还需统一披露计算预算、遗传种群与停止规则、PPO 网络与训练数据规模、随机种子、约束处理方式及在线推理时延。此外，公开摘要给出的是无线层仿真，真实升空部署还面临推进与悬停能耗、回传容量、空域轨迹约束、定位误差、天气、切换与测量时延。

## 研究札记

> **Genetic Algorithms and Reinforcement Learning Approaches for Joint Placement, Power Control, and Activation of Flying Base Stations**
>
> 作者：Fady A. Abouelghit、Karim G. Seddik。
>
> 状态：2026 年 9 月 7 日公开的 Research Square 预印本。
>
> 公开证据说明：工作联合建模空中基站的三维位置、发射功率与启停状态，并在同一套基于 QuaDRiGa 的仿真网络及成本设置下，对比遗传算法和 PPO 基线。
>
> 限制：论文报告的连接率、功率和干扰取舍取决于仿真设置。公开证据没有证明飞行测试表现、运行能耗、回传集成，也没有覆盖真实测量时延和环境约束下的稳健性。
>
> [一手记录](https://www.researchsquare.com/article/rs-10635241/v1)
