---
{
  "title": "Muhammad Shahzad Arif：学习型抗干扰系统如何被误导",
  "locale": "zh",
  "slug": "shahzad-anti-jamming-retrospective",
  "newsId": "news-20260803-shahzad-anti-jamming-retrospective",
  "translationKey": "news-20260803-shahzad-anti-jamming-retrospective",
  "generated": true,
  "date": "2026-08-03",
  "lastmod": "2026-12-08",
  "coverageStart": "2024-11-17",
  "coverageEnd": "2026-06-04",
  "module": "interests",
  "keywords": [
    "anti-jamming",
    "adversarial-wireless-learning",
    "reinforcement-learning",
    "physical-layer-security",
    "secure-6g",
    "learning-enabled-wireless",
    "resilient-wireless"
  ],
  "authors": [
    "Muhammad Shahzad Arif",
    "Yuhang Shen",
    "Sami Muhaidat",
    "Paschalis C. Sofotasios",
    "Antonios Argyriou"
  ],
  "subjectIds": [
    "muhammad-shahzad-arif",
    "sami-muhaidat",
    "paschalis-sofotasios"
  ],
  "workIds": [
    "doi-10-1109-jsac-2026-3700139",
    "doi-10-1109-pimrc62392-2025-11275524",
    "doi-10-1109-mecom61498-2024-10881377"
  ],
  "focusSubjectId": "muhammad-shahzad-arif",
  "coverTone": "rose",
  "coverKicker": "合作研究",
  "coverTitle": "对学习型防御做压力测试",
  "coverPoints": [
    "黑盒干扰",
    "诱饵策略",
    "感知误差"
  ],
  "description": "通过三项公开仿真研究，说明黑盒干扰、奖励诱饵和感知误差如何削弱学习型无线防御。",
  "draft": false,
  "hidden": false,
  "archived": false
}
---

用强化学习（RL）做抗干扰时，无线电会根据历史经验动态跳频或切换模式——但也正因为策略在交互中留下了可观测的行为轨迹，防御者本身成为自适应对手的研究对象。Muhammad Shahzad Arif 等人的三项研究，沿“黑盒行为利用—奖励信号误导—感知误差反常效应”三条切面，系统压力测试了学习型抗干扰系统的脆弱性。

## 从黑盒探测、奖励诱饵到反直觉的感知误差

- **黑盒行为利用（JSAC）**：在 [Outsmarting the Smart](https://doi.org/10.1109/JSAC.2026.3700139) 中，干扰方无需获知受害模型参数，仅凭黑盒交互即可用交互驱动与优化驱动的反应式策略把学习型链路逼入次优状态，同时消耗低于传统反应式干扰的功率。
- **操纵学习经验（PIMRC）**：[Bait Tactics](https://doi.org/10.1109/PIMRC62392.2025.11275524) 瞄准结合反向散射与能量采集的深度强化学习认知无线电，通过扰动状态转移与奖励方差误导其经验积累；在论文仿真中，受害链路吞吐量最高下降 **72%**，干扰器较标准反应式干扰最高节省 **67%** 功率。
- **不完美感知的意外增益（MECOM）**：[硬件非理想因素研究](https://doi.org/10.1109/MECOM61498.2024.10881377) 揭示了一个反直觉现象——干扰器的虚警与漏检虽然降低了自身观测精度，却无意间随机化了干扰模式，反而让依赖规律收敛的 RL 防御者更难适应，使不完美干扰器在同等资源下可能比理想干扰器更具破坏力。

三项数值研究将抗干扰评估从“对抗固定基线”推向更严苛的自适应对抗维度，提示未来学习型防御必须同时接受黑盒探测、反馈污染与随机化干扰的压力测试，并逐步向空口实测推进。

## 研究札记

> ### Outsmarting the Smart: Intelligent Jamming Strategies Against AI-Empowered Anti-Jamming Frameworks
>
> - **作者：** Muhammad Shahzad Arif, Yuhang Shen, Sami Muhaidat, Paschalis C. Sofotasios
> - **状态：** 已发表期刊论文
> - **主要来源：** [IEEE Journal on Selected Areas in Communications](https://doi.org/10.1109/JSAC.2026.3700139)
> **证据说明：** 公开摘要未量化全部指标；验证为数值基准测试，非空口部署。
>
> ### Bait Tactics: Misleading DRL-Based Cognitive Anti-Jamming Communications via Adversarial Learning
>
> - **作者：** Muhammad Shahzad Arif, Sami Muhaidat, Paschalis C. Sofotasios
> - **状态：** 已发表会议论文
> - **主要来源：** [IEEE PIMRC](https://doi.org/10.1109/PIMRC62392.2025.11275524)
> **证据说明：** 72% 吞吐量下降与 67% 干扰功率节省对应论文特定仿真场景。
>
> ### Performance of AI-Empowered Anti-Jamming Communications under Hardware Impairments
>
> - **作者：** Muhammad Shahzad Arif, Sami Muhaidat, Antonios Argyriou, Paschalis C. Sofotasios
> - **状态：** 已发表会议论文
> - **主要来源：** [IEEE MECOM](https://doi.org/10.1109/MECOM61498.2024.10881377)
> **证据说明：** 结论基于所建感知误差与学习模型，未覆盖全部射频缺陷或波形。
