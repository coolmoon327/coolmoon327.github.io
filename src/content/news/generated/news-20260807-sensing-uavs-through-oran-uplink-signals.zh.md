---
{
  "title": "O-RAN 测试平台用常规上行信号感知无人机",
  "locale": "zh",
  "slug": "sensing-uavs-through-oran-uplink-signals",
  "newsId": "news-20260807-sensing-uavs-through-oran-uplink-signals",
  "translationKey": "news-20260807-sensing-uavs-through-oran-uplink-signals",
  "generated": true,
  "date": "2026-08-07",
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
## 感知波形原本就在空中

当感知能够复用网络原本就会发送的信号时，通感一体化（ISAC）更具工程吸引力。[这套 5G ISAC 测试平台](https://arxiv.org/abs/2608.05826)把新空口上行探测参考信号复用为被动雷达波形，用于低空无人机检测和三维跟踪。方案不修改 NR 标准，也不新增专用感知波形，因此研究重点从“设计一个新信号”转向“把完整感知链路集成进 RAN”。

链路从基站内部开始：物理层感知模块产生检测结果，再通过定制 E2 服务模型送到扩展 Kalman 滤波跟踪 xApp。OpenAirInterface 提供无线协议栈，FlexRIC 支撑 RAN 控制器接口，Sionna RT 提供射线追踪环境。这里验证的不是一个孤立估计器，而是波形、检测器、接口、控制应用与跟踪器共同构成的端到端链路。

## 可观测性决定跟踪是否真实

三维跟踪会暴露几何可观测性问题。单个双基地收发组合无法观测高度，因此跟踪器可能只是依赖预设高度而显得稳定。作者用两种彼此独立的方法去掉这一依赖：平面接收阵列提供垂直孔径，第二个发射机则增加距离多样性。公开摘要称，跟踪器从一个故意设置错误的初始高度收敛，均方根误差达到 1.8 米，并与同一估计器的离线射线追踪研究相互印证。

摘要还报告，在并发 10 Mbit/s 上行通信负载下，检测覆盖仍能保持。这项共存测试很关键，因为没有通信业务时的感知成功还不足以证明系统真正一体化。不过，这仍是受控仿真测试平台的结果；摘要没有覆盖更广的环境、硬件非理想因素、密集多用户业务或对抗性目标。

系统层面的启示很明确：复用波形只是 ISAC 的起点。可信实现还必须保证目标状态可观测、检测结果能够穿过控制平面，并证明感知在通信负载下仍然有效。

## 研究札记

> ### 5G ISAC-Based UAV Detection and 3-D Tracking Using Uplink Sounding Reference Signals on an End-to-End O-RAN Simulation Testbed
>
> - **作者：** Arun K. Gurung、Satha K. Sathananthan、Shiva R. Pokhrel
> - **公开记录：** [arXiv](https://arxiv.org/abs/2608.05826)
> - **已确认内容：** 测试平台复用 5G 上行探测信号，把检测结果送至扩展 Kalman 滤波 xApp，并通过垂直孔径或发射机多样性解决高度可观测性。
> - **阅读边界：** 1.8 米误差和 10 Mbit/s 共存结果来自所述仿真测试平台，不能直接外推到所有部署环境。
