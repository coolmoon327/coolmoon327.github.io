---
{
  "title": "智能体通感一体化需要整条控制闭环的证据",
  "locale": "zh",
  "slug": "agentic-isac-needs-closed-loop-evidence",
  "newsId": "news-20260807-agentic-isac-needs-closed-loop-evidence",
  "translationKey": "news-20260807-agentic-isac-needs-closed-loop-evidence",
  "generated": true,
  "date": "2026-08-07",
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
## 自主性是一条闭环，而不是一种模型选择

通感一体化（ISAC）已经把无线观测与通信决策连接起来。[这篇关于智能体 ISAC 的新综述](https://arxiv.org/abs/2608.05792)认为，引入智能体后，评估对象也必须改变：系统需要从观测、推理和行动一路评估到反馈与韧性。作者把这一更广的范式称为 AISAC。

该框架把闭环分为六个阶段：观测、情境化、推理与预测、规划与编排、执行与协作、反馈与韧性。物理感知、多模态理解、强化学习、大语言模型、可重构智能表面、边缘智能和多智能体协调因此被放进同一个运行周期。安全、隐私、韧性与可持续性也不再是控制器完成后再添加的功能，而是贯穿整条闭环的要求。

## 证据要求必须随自主性主张提高

综述还提出五级智能体成熟度，从物理层基础模块一直到完全闭环的智能体 ISAC。成熟度分级的价值在于：学习型检测器、优化器和自主多智能体系统不应获得同一个标签。主张越强，证据要求也越高。单个模块可以只测任务精度，而闭环智能体还必须测工具使用安全性、时延、恢复能力、协作机制和分布变化下的行为。

公开摘要中最尖锐的结果，是作者用九项智能体专用评估标准审计代表性研究，没有一个系统报告超过其中一到两项。这并不意味着相关感知或通信方法无效，而是说明针对单个组件的常规证据，还不足以证明整条闭环已经达到成熟自主性。

因此，这篇综述最实际的贡献是建立评估纪律。智能体无线系统的基准需要说明上下文从哪里来、允许执行哪些动作、物理层实时约束如何进入规划，以及动作失败后系统怎样恢复。没有这些测量，“智能体”仍只是架构愿景；有了它们，自主性才成为可检验的系统主张。

## 研究札记

> ### When Agentic AI Meets Integrated Sensing and Communication
>
> - **作者：** Kai Li、Conggai Li、Sarah Ali Siddiqui、Syed Sohail Ahmed、Xin Yuan、Shenghong Li、Wei Ni
> - **公开记录：** [arXiv](https://arxiv.org/abs/2608.05792)
> - **已确认内容：** 综述定义了六阶段闭环、五级成熟度和九项智能体专用评估标准，覆盖感知、推理、行动、协作与韧性。
> - **阅读边界：** 这是一项基于分类框架的证据审计，本身并没有展示一个已经部署的完全自主 ISAC 系统。
