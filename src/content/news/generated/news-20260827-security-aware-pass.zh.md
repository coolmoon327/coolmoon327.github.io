---
{
  "title": "一套夹持天线平台，三种保密权限角色",
  "locale": "zh",
  "slug": "security-aware-pass",
  "newsId": "news-20260827-security-aware-pass",
  "translationKey": "news-20260827-security-aware-pass",
  "generated": true,
  "date": "2026-08-27",
  "coverageStart": "2026-08-26",
  "coverageEnd": "2026-08-26",
  "module": "fields",
  "keywords": ["pinching-antennas", "physical-layer-security", "reinforcement-learning"],
  "authors": ["Zhaoming Hu", "Xiaochen Nie", "Ruikang Zhong", "Haochen Li", "Dengao Li", "Xidong Mu"],
  "subjectIds": [],
  "workIds": ["arxiv-2608-25301"],
  "coverTone": "violet",
  "coverKicker": "安全无线通信",
  "coverTitle": "权限角色改变 PASS 控制逻辑",
  "coverPoints": ["按信息流定义接收权限", "联合控制波束、人工噪声与天线位置", "两类学习控制器对应不同取舍"],
  "description": "一项公开预印本从接收权限角色出发设计夹持天线安全传输，并联合控制波束、人工噪声与天线位置。",
  "draft": false,
  "hidden": false,
  "archived": false
}
---

安全无线系统并不总能把接收端固定地分成“合法用户”和“窃听者”。权限可能随信息流改变：同一接收端可以读取一条消息，却无权读取另一条消息。一项新的公开预印本把这种按信息流变化的权限逻辑放到夹持天线系统（PASS）控制的中心位置。

## 安全要求会改变接收端角色

论文提出低、中、高三种安全模式。低安全模式关注合法用户的最低速率；中安全模式保护机密信息流不被外部窃听者获取；高安全模式进一步阻止非目标合法用户读取其无权访问的信息流。

这种区分很重要，因为单纯调整目标函数权重或门限，无法完整表达“谁有权解码什么”已经改变。服务模式变化时，可行的传输逻辑本身也随之变化。

## 传播控制与信号控制合并为一个问题

PASS 可以沿介质波导调整夹持天线位置，从而同时改变导波与自由空间传播路径。论文把这种物理位置控制与信息波束成形、人工噪声联合起来，因此优化变量既包含发射信号，也包含决定信道几何关系的天线位置。

作者把任务建模为长时域连续控制。HSPPO 将各安全模式下的速率与保密约束违反量转换为归一化反馈，并嵌入 PPO 目标；MRHA-DPO 则加入面向 PASS 的多关系图编码器和分层策略结构，更明确地表示系统拓扑。

## 这是统一框架，而不是普适结论

公开摘要可以支持权限角色建模和两类控制器的结构描述，也指出二者在复杂度与性能之间具有不同取舍。但现有公开信息不足以说明某一种控制器在所有信道与部署条件下都更优。代码可复现性、信道模型失配敏感性以及硬件迁移效果仍需进一步检验。

这项工作的关键概念，是把数值安全指标与授权角色分开：在多业务无线系统中，改变一个门限和改变一个接收端的权限，并不是同一件事。

## 研究札记

> **Security-Aware Pinching-Antenna Systems (PASS): Physical-Layer Security Transmission**
>
> 作者：Zhaoming Hu、Xiaochen Nie、Ruikang Zhong、Haochen Li、Dengao Li、Xidong Mu。
>
> 状态：2026 年 8 月 26 日公开的预印本记录。
>
> 公开证据说明：论文定义三种按接收权限划分的安全模式，并通过两类学习方法联合控制波束成形、人工噪声和夹持天线位置。
>
> 限制：公开摘要不能证明这些方法在不同信道模型、部署方式或硬件实现中具有普适优势。
>
> [一手记录](https://arxiv.org/abs/2608.25301)
