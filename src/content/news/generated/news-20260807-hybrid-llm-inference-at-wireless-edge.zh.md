---
{
  "title": "无线边缘大模型推理可以按用户切换解码模式",
  "locale": "zh",
  "slug": "hybrid-llm-inference-at-wireless-edge",
  "newsId": "news-20260807-hybrid-llm-inference-at-wireless-edge",
  "translationKey": "news-20260807-hybrid-llm-inference-at-wireless-edge",
  "generated": true,
  "date": "2026-08-07",
  "lastmod": "2026-12-08",
  "coverageStart": "2026-08-06",
  "coverageEnd": "2026-08-06",
  "module": "fields",
  "keywords": ["edge-and-fog-systems", "resource-allocation", "ai-native-wireless", "wireless-communications"],
  "authors": ["Guanqiao Qu", "Shuo Chen", "Qian Chen", "Kin K. Leung", "Xianhao Chen"],
  "subjectIds": [],
  "workIds": ["arxiv-2608-05926"],
  "coverTone": "rose",
  "coverKicker": "无线边缘推理",
  "coverTitle": "为每个用户选择解码模式",
  "coverPoints": ["时延—内存权衡", "联合调度", "近似保证"],
  "description": "BALANCE 在时延和内存约束下联合调度用户与边缘算力，并为每个用户选择自回归或推测解码。",
  "draft": false,
  "hidden": false,
  "archived": false
}
---

在算力与显存双双受限的无线边缘服务器上部署大语言模型，解码策略本身就是一道资源分配题：传统自回归解码逐个词元串行生成，内存占用规整但时延偏高；推测解码（speculative decoding）引入小模型并行起草、大模型批量验证，能够压低串行等待，却要为草稿模型与额外状态支付显存代价。[BALANCE](https://arxiv.org/abs/2608.05926) 不再一刀切地固定全站解码方式，而是按用户动态选择解码模式。

## 显存与时延耦合下的常数近似调度

在 BALANCE 架构中，边缘服务器同时托管大、小两套语言模型，并发运行自回归与推测两种解码路径。调度器需要在满足每位用户时延红线与服务器总显存上限的前提下，联合决定接入哪些用户、为每位用户指派哪种解码模式，以及如何在两种模式间切分算力——一旦把过多请求推向推测解码，显存耗尽反而会压缩总体可服务并发度。

该任务吞吐量最大化问题是 NP-hard。作者将其分解为两个结构清晰的子问题，设计出具有**常数近似比保证的多项式时间算法**，从而在理论解质量上与纯启发式调度拉开差距。

## 实验表现与待补充的部署参数

公开摘要显示，BALANCE 在可服务任务数上持续优于全自回归与全推测两种单一模式基线。不过，摘要未披露具体吞吐增益幅度、模型参数规模、无线信道假设、输出长度波动敏感性及推理能耗，这些参数将决定该混合调度策略在特定边缘硬件上的实际收益。

## 研究札记

> ### BALANCE: Hybrid Autoregressive-Speculative LLM Inference in Wireless Edge Networks
>
> - **作者：** Guanqiao Qu、Shuo Chen、Qian Chen、Kin K. Leung、Xianhao Chen
> - **公开记录：** [arXiv](https://arxiv.org/abs/2608.05926)
> - **核心机制：** 在时延与显存约束下联合执行用户准入、自回归/推测解码模式分配与算力切分，给出具备常数近似保证的多项式时间分解算法。
> - **适用边界：** 摘要仅报告定性吞吐优势，未公开具体增益、模型规模、能耗与无线链路假设。
