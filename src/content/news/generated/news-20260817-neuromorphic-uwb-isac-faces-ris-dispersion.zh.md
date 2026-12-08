---
{
  "title": "神经形态 UWB 通感系统开始面对标准波形与 RIS 色散",
  "locale": "zh",
  "slug": "neuromorphic-uwb-isac-faces-ris-dispersion",
  "newsId": "news-20260817-neuromorphic-uwb-isac-faces-ris-dispersion",
  "translationKey": "news-20260817-neuromorphic-uwb-isac-faces-ris-dispersion",
  "generated": true,
  "date": "2026-08-17",
  "lastmod": "2026-12-08",
  "coverageStart": "2026-08-14",
  "coverageEnd": "2026-08-14",
  "module": "fields",
  "keywords": ["isac", "wireless-communications", "ris"],
  "authors": ["Jiho Park", "Jiechen Chen", "Joonhyuk Kang", "Osvaldo Simeone"],
  "subjectIds": [],
  "workIds": ["arxiv-2608-13985"],
  "coverTone": "ocean",
  "coverKicker": "事件驱动通感",
  "coverTitle": "一套脉冲神经接收机承担两类无线任务",
  "coverPoints": ["IEEE 802.15.4z 波形", "联合数据与目标推断", "频率选择性 RIS"],
  "description": "一套脉冲神经网络接收机从标准化 UWB 波形中同时解调数据并检测无源目标，同时揭示宽带 RIS 色散带来的精度与能耗代价。",
  "draft": false,
  "hidden": false,
  "archived": false
}
---

脉冲无线超宽带（IR-UWB）用极短的稀疏脉冲承载信息，而神经形态处理器同样按稀疏事件触发计算，只在脉冲抵达时消耗能量。这种物理波形与事件驱动算力的天然契合，让脉冲神经网络（SNN）成为低功耗通感一体化（ISAC）的有力候选。但概念契合只是第一步，真正贴近工程的接收机必须经受标准波形、射线追踪多径以及宽带射频器件色散的考验。

[这项预印本](https://arxiv.org/abs/2608.13985)将神经形态通感接收机直接对接到 **IEEE 802.15.4z 高频脉冲重复（HRP）UWB 物理层**。同一套脉冲神经网络直接处理标准化波形，并行完成数字数据解调与无源雷达目标检测：既无需额外发射专用感知信号，也把接收机自身的脉冲计算能耗直接纳入“通信—感知—能耗”的三维权衡。

## 当宽带 UWB 遇上频率选择性 RIS 色散

论文在仿真中引入了智能反射面（RIS）与射线追踪多径信道，并做了一项关键的物理修正——不再把 RIS 理想化为与频率无关的窄带相移器，而是显式建模其**频率选择性响应**。在 UWB 的宽频带内，超材料单元的幅相响应随频率剧烈变化，会对纳秒级短脉冲造成明显色散与波形展宽。换言之，原本用来增强覆盖与回波的反射表面，也可能顺带扭曲解调与感知共同依赖的时间事件边界。

## 更严苛的评估基准与未竟的芯片实测

作者通过数值实验量化了 RIS 频率选择性对通信解调和无源检测的双重影响，并刻画了通感精度与脉冲接收机计算能耗之间的折中曲线。这篇工作的价值在于收紧了神经形态通感的评估标准：用 IEEE 802.15.4z 锚定真实协议接口，用射线追踪与宽带 RIS 色散揭开理想窄带模型掩盖的物理代价。不过，公开摘要未披露具体数值指标、训练协议及神经形态芯片上的实测功耗，距离判断实际硬件部署效率仍有一段距离。

## 研究札记

> ### Standard-Compliant Neuromorphic Integrated Sensing and Communications Aided by an Intelligent Reflecting Surface
>
> - **作者：** Jiho Park、Jiechen Chen、Joonhyuk Kang、Osvaldo Simeone
> - **公开记录：** [arXiv](https://arxiv.org/abs/2608.13985)
> - **核心机制：** 以单一脉冲神经网络处理 IEEE 802.15.4z HRP-UWB 标准波形，在射线追踪 RIS 辅助信道中联合执行数据解调与无源目标检测。
> - **物理深度：** 显式纳入宽带频率选择性 RIS 引起的短脉冲色散，并刻画通信可靠性、目标检测与接收机计算能耗的三维权衡。
> - **适用边界：** 摘要未给出具体性能数值、训练细节、硬件原型或神经形态芯片实测能耗。
