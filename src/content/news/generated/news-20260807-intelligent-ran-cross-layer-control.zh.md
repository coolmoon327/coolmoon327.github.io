---
{
  "title": "智能 RAN 控制正在成为跨层系统问题",
  "locale": "zh",
  "slug": "intelligent-ran-cross-layer-control",
  "newsId": "news-20260807-intelligent-ran-cross-layer-control",
  "translationKey": "news-20260807-intelligent-ran-cross-layer-control",
  "generated": true,
  "date": "2026-08-07",
  "lastmod": "2026-12-08",
  "coverageStart": "2026-08-03",
  "coverageEnd": "2026-08-03",
  "module": "fields",
  "keywords": [
    "wireless-communications",
    "reinforcement-learning",
    "learning-enabled-wireless",
    "resource-allocation",
    "non-terrestrial-networks",
    "ris"
  ],
  "authors": ["Maria Tsampazi"],
  "subjectIds": [],
  "workIds": ["arxiv-2608-02067"],
  "coverTone": "ocean",
  "coverKicker": "智能 RAN 控制",
  "coverTitle": "协调跨层决策",
  "coverPoints": ["开放控制闭环", "在线自适应", "系统级验证"],
  "description": "一项博士论文级系统研究把可编程 RAN 控制、强化学习、RIS 辅助链路以及地面—非地面资源分配连接起来。",
  "draft": false,
  "hidden": false,
  "archived": false
}
---

开放式无线接入网（Open RAN）把原本封闭的基站拆解为可编程接口与软件模块，但随之浮现的真正难题是跨层耦合：当网络切片、调度、链路自适应、智能反射面（RIS）传播控制以及地面—非地面网络（NTN）频谱共享同时运转在同一张网里，单层局部最优往往只是把瓶颈转移到了相邻层。[Maria Tsampazi 的博士论文](https://arxiv.org/abs/2608.02067)以系统级视角贯穿多个时间尺度，探讨如何让解耦后的 RAN 控制闭环真正协同起来。

## 跨时间尺度的闭环协同

论文覆盖了从毫秒级链路控制到宏观频谱共享的完整谱系：在网络切片与调度层引入深度强化学习（DRL），并通过 **PandORA** 框架自动化完成 Open RAN 学习应用在无线仿真器上的设计、训练与部署；在快变链路自适应环节采用在线强化学习，避免离线策略面对信道漂移时失效；在物理层与网络共存层，则把 RIS 信道建模、跨频段资源分配以及蜂窝—NTN 功率与波束频谱共享纳入统一系统视野。

## 多层级实验验证路径与阅读边界

更具参考价值的是其递增式验证路径——从软件仿真、硬件在环（HIL）仿真、数字孪生一直推进到空口 5G 实验，逐步检验控制算法在真实时序与系统集成约束下的存活能力。作为博士论文级研究总览，公开摘要并未给出横跨全部章节的单一量化基准，更适合作为 AI 原生 Open RAN 跨层系统架构与验证方法论的路线图来阅读。

## 研究札记

> ### Cross-Layer Optimization and System-Level Design of Next-Generation Wireless Networks via Intelligent RAN Control
>
> - **作者：** Maria Tsampazi
> - **公开记录：** [arXiv](https://arxiv.org/abs/2608.02067)
> - **核心内容：** 围绕 Open RAN 跨层闭环，串联 DRL 切片与调度（PandORA）、在线链路自适应、RIS 辅助跨频段资源分配及蜂窝—NTN 频谱共享，并覆盖仿真、HIL、数字孪生与空口 5G 多级验证。
> - **适用边界：** 摘要为博士论文组合概述，未给出统一跨章量化基准。
