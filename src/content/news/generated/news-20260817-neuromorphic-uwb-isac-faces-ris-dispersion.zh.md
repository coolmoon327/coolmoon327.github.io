---
{
  "title": "神经形态 UWB 通感系统开始面对标准波形与 RIS 色散",
  "locale": "zh",
  "slug": "neuromorphic-uwb-isac-faces-ris-dispersion",
  "newsId": "news-20260817-neuromorphic-uwb-isac-faces-ris-dispersion",
  "translationKey": "news-20260817-neuromorphic-uwb-isac-faces-ris-dispersion",
  "generated": true,
  "date": "2026-08-17",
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
## 稀疏无线脉冲适合事件驱动计算

脉冲无线超宽带并不持续发送载波，而是用短促脉冲承载信息。神经形态处理器同样围绕稀疏事件工作，只在脉冲到达时更新计算。两种机制在结构上天然契合，因此脉冲神经接收机很适合资源受限的通感一体化系统。不过，概念上的契合还不够：真正可用的设计必须面对标准波形、多径传播以及实际射频器件的频率响应。

[一篇新预印本](https://arxiv.org/abs/2608.13985)研究了基于 IEEE 802.15.4z 高频脉冲重复 UWB 物理层的接收机。一套脉冲神经网络从同一波形中同时解调数字数据并检测无源雷达目标。共享信号与接收机意味着系统无需为感知单独发射波形，也让计算能耗直接进入通信与感知之间的权衡。

## 宽带 RIS 不是理想相移器

论文的仿真链路包含智能反射面（RIS）和射线追踪得到的多径信道。关键之处在于，模型没有把 RIS 当作理想窄带器件，而是纳入其频率选择性响应。超材料表面的响应随 UWB 频带变化，会让短脉冲发生色散；原本用于塑造传播环境的表面，也可能同时扭曲解调和感知依赖的时间事件。

这一设定把问题推向更接近硬件的一侧。传播辅助器件改变了脉冲形状，接收机就必须在通信可靠性、目标检测和计算能耗之间重新权衡。摘要称，数值实验量化了 RIS 频率选择性对两项任务的影响，并刻画了通感性能与接收机计算能耗之间的关系。

这项工作的意义并不是宣称神经形态通感已经成熟，而是让评估条件变得更严格、更现实。标准兼容性给出了明确的信号接口，射线追踪和宽带 RIS 色散则暴露了理想化模型容易忽略的效应。公开摘要没有给出具体性能差距、训练细节、硬件实测或神经形态芯片上的能耗，因此目前还不能判断部署效率；但这套评估方式为脉冲神经接收机与实际 UWB 系统之间提供了有价值的连接。

## 研究札记

> ### Standard-Compliant Neuromorphic Integrated Sensing and Communications Aided by an Intelligent Reflecting Surface
>
> - **作者：** Jiho Park、Jiechen Chen、Joonhyuk Kang、Osvaldo Simeone
> - **公开记录：** [arXiv](https://arxiv.org/abs/2608.13985)
> - **已确认内容：** 一套脉冲神经网络在射线追踪的 RIS 辅助信道中处理 IEEE 802.15.4z HRP-UWB 波形，同时完成数据解调和无源目标检测。
> - **模型价值：** 研究纳入会造成宽带脉冲色散的 RIS 频率选择性响应，而不是采用理想窄带表面模型。
> - **阅读边界：** 摘要没有给出数值差距、训练方案、实体原型或芯片级能耗测量。
