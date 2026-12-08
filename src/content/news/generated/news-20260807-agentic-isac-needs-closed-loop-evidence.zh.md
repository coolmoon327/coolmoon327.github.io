---
{
  "title": "智能体通感一体化需要整条控制闭环的证据",
  "locale": "zh",
  "slug": "agentic-isac-needs-closed-loop-evidence",
  "newsId": "news-20260807-agentic-isac-needs-closed-loop-evidence",
  "translationKey": "news-20260807-agentic-isac-needs-closed-loop-evidence",
  "generated": true,
  "date": "2026-08-07",
  "lastmod": "2026-12-08",
  "coverageStart": "2026-08-06",
  "coverageEnd": "2026-08-06",
  "module": "fields",
  "keywords": ["isac", "ai-native-wireless", "reinforcement-learning", "learning-enabled-wireless", "resilient-wireless"],
  "authors": ["Kai Li", "Conggai Li", "Sarah Ali Siddiqui", "Syed Sohail Ahmed", "Xin Yuan", "Shenghong Li", "Wei Ni"],
  "subjectIds": [],
  "workIds": ["arxiv-2608-05792"],
  "coverTone": "violet",
  "coverKicker": "智能体通感一体化",
  "coverTitle": "评估闭环，而不是标签",
  "coverPoints": ["六阶段闭环", "五级成熟度", "九项证据标准"],
  "description": "一篇综述把智能体通感一体化组织为六阶段闭环，并指出自主性主张与公开评估证据之间仍有明显差距。",
  "draft": false,
  "hidden": false,
  "archived": false
}
---

当大语言模型与智能体（agentic AI）被引入通感一体化（ISAC），评估的对象必须随之改变：单纯把一个学习型检测器或优化器贴上“智能体”标签并不足以说明系统具备自主性。[这篇关于智能体通感一体化（AISAC）的综述](https://arxiv.org/abs/2608.05792)将自主性定义为覆盖感知、推理、决策与恢复的完整闭环，并据此对现有文献做了一次证据审计。

## 六阶段闭环与五级成熟度分级

综述将 AISAC 的运行周期拆解为六个连续阶段：**观测、情境化、推理与预测、规划与编排、执行与协作、反馈与韧性**，把物理感知、多模态理解、强化学习、大语言模型、RIS、边缘智能与多智能体协同纳入同一框架，并将安全、隐私、韧性与可持续性设为贯穿全程的硬约束。在此基础上，作者提出从物理层基础模块到全闭环自主 AISAC 的五级成熟度标尺，强调“自主性主张越强，所需的系统级验证门槛越高”。

## 九项审计标准揭示的证据缺口

整篇综述最尖锐的发现来自其文献审计：按照论文定义的**九项智能体专用评估标准**（涵盖工具安全、实时约束、故障恢复、协作机制与分布偏移行为等）核查代表性研究时，没有任何一篇工作报告超过其中一到两项。这并非否定底层感知或通信算法的价值，而是提醒研究者：单点组件精度无法替代端到端闭环的可检验自主性，只有补齐上下文来源、动作边界、物理层时延约束与失败回退基准，“智能体 ISAC”才算从架构愿景落到可证伪的系统工程。

## 研究札记

> ### When Agentic AI Meets Integrated Sensing and Communication
>
> - **作者：** Kai Li、Conggai Li、Sarah Ali Siddiqui、Syed Sohail Ahmed、Xin Yuan、Shenghong Li、Wei Ni
> - **公开记录：** [arXiv](https://arxiv.org/abs/2608.05792)
> - **核心内容：** 提出 AISAC 六阶段闭环、五级成熟度模型与九项智能体专用评估标准，并审计指出代表性研究普遍仅覆盖其中一到两项。
> - **适用边界：** 属于分类框架与证据审计综述，本身未展示已部署的全自主 ISAC 原型系统。
