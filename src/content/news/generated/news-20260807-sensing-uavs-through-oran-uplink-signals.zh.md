---
{
  "title": "O-RAN 测试平台用常规上行信号感知无人机",
  "locale": "zh",
  "slug": "sensing-uavs-through-oran-uplink-signals",
  "newsId": "news-20260807-sensing-uavs-through-oran-uplink-signals",
  "translationKey": "news-20260807-sensing-uavs-through-oran-uplink-signals",
  "generated": true,
  "date": "2026-08-07",
  "lastmod": "2026-12-08",
  "coverageStart": "2026-08-06",
  "coverageEnd": "2026-08-06",
  "module": "fields",
  "keywords": ["isac", "wireless-communications", "ai-native-wireless"],
  "authors": ["Arun K. Gurung", "Satha K. Sathananthan", "Shiva R. Pokhrel"],
  "subjectIds": [],
  "workIds": ["arxiv-2608-05826"],
  "coverTone": "amber",
  "coverKicker": "5G 通感测试平台",
  "coverTitle": "把上行信号复用为雷达",
  "coverPoints": ["标准波形", "高度可观测", "通信并发"],
  "description": "一套端到端 O-RAN 仿真测试平台复用 5G 上行参考信号，实现低空无人机检测与三维跟踪。",
  "draft": false,
  "hidden": false,
  "archived": false
}
---

对通感一体化（ISAC）而言，最省力的落地路径往往不是发明新波形，而是直接复用现网已经在空口发射的标准信号。[这套端到端 5G O-RAN 仿真测试平台](https://arxiv.org/abs/2608.05826)把 5G NR 上行探测参考信号（SRS）复用为被动雷达波形，实现低空无人机检测与三维跟踪，且全程不修改 NR 协议标准。

## 从物理层检测到 E2 控制面的端到端集成

测试平台把 OpenAirInterface 无线协议栈、FlexRIC 控制器接口与 Sionna RT 射线追踪信道串联成完整链路：基站物理层感知模块提取回波检测结果，通过定制 E2 服务模型上报至扩展 Kalman 滤波（EKF）跟踪 xApp。这种系统级集成检验的不只是单个估计算法，而是波形、检测器、O-RAN 控制面接口与跟踪器协同运行的可行性。

## 解决高度不可观测性与并发业务验证

低空三维跟踪有一个容易被掩盖的几何陷阱：单个双基地收发对无法观测目标高度，很多跟踪器看似稳定，其实暗中依赖了准确的初始高度先验。作者给出两种独立解法——用平面接收阵列提供垂直孔径，或引入第二个发射机提供距离多样性——使 EKF 跟踪器即便从故意设错的初始高度出发，仍能收敛至 **1.8 米**均方根误差，并与离线射线追踪结果相互印证。

同时，平台在并发 **10 Mbit/s** 上行通信负载下保持了检测覆盖，证明感知并非只在空载信道中成立。不过，结果仍来自受控仿真测试平台，真实硬件非理想性、密集多用户干扰与复杂杂波环境尚未涵盖。

## 研究札记

> ### 5G ISAC-Based UAV Detection and 3-D Tracking Using Uplink Sounding Reference Signals on an End-to-End O-RAN Simulation Testbed
>
> - **作者：** Arun K. Gurung、Satha K. Sathananthan、Shiva R. Pokhrel
> - **公开记录：** [arXiv](https://arxiv.org/abs/2608.05826)
> - **核心机制：** 结合 OAI、FlexRIC 与 Sionna RT，复用标准 5G NR 上行 SRS 经定制 E2 服务模型送入 EKF xApp，并通过垂直孔径或发射机多样性解决高度可观测性。
> - **报告结果与边界：** 从错误初始高度收敛至 1.8 米 RMSE，并在 10 Mbit/s 并发上行负载下维持检测覆盖；结果局限于仿真测试平台，未含硬件实测与密集多用户场景。
