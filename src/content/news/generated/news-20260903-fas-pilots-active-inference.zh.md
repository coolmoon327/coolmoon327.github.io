---
{
  "title": "无需测量全部端口，如何选择流体天线位置",
  "locale": "zh",
  "slug": "fas-pilots-active-inference",
  "newsId": "news-20260903-fas-pilots-active-inference",
  "translationKey": "news-20260903-fas-pilots-active-inference",
  "generated": true,
  "date": "2026-09-03",
  "coverageStart": "2026-09-02",
  "coverageEnd": "2026-09-02",
  "module": "fields",
  "keywords": ["wireless-communications", "movable-antennas", "wireless-optimization", "resource-allocation"],
  "authors": ["Kian Fotovat", "Kamran Fotovat", "Zijun Wang"],
  "subjectIds": [],
  "workIds": ["arxiv-2609-02642"],
  "coverTone": "violet",
  "coverKicker": "流体天线系统",
  "coverTitle": "用同一个信念选择端口与导频",
  "coverPoints": ["部分信道观测", "期望自由能选择", "平衡速率、信息与切换开销"],
  "description": "一项公开预印本利用未观测信道的时空概率信念，联合选择流体天线端口与导频测量。",
  "draft": false,
  "hidden": false,
  "archived": false
}
---

流体天线系统可以从密集空间网格中激活少量辐射端口，但这种自由度带来一个循环难题：选择最佳端口似乎需要知道所有候选位置的信道状态；如果逐个测量，又会消耗掉原本希望节省的导频资源。

一项新的公开预印本把端口选择与导频分配合并为一个推断问题。系统不假设已经拥有完整信道图，而是维护所有候选端口的概率信念，再判断哪一部分不确定性值得用测量消除。

## 用时空结构补全未观测网格

论文中的生成模型结合亚波长空间相关性与自回归时间先验，为全部候选端口维护高斯信念，其中也包括当前时隙没有探测的位置。

这样可以区分“不确定”和“不存在数据”。未测端口不会被赋予一个虚构的精确信道，而是得到一项概率分布；其置信度取决于邻近测量与近期历史。系统随后可以把下一次导频投向真正会影响决策的位置。

## 同一个目标决定服务端口和测量端口

发射端采用主动推断，同时选择提供服务的端口与接收导频的端口子集。期望自由能目标在可达速率、信息增益和端口切换开销之间权衡。公开摘要描述了一种贪心次模选择方法，每时隙复杂度与候选端口数和选中端口数的乘积成正比。

在 441 个候选端口和混合前端的仿真中，方法只测量 2.3% 的候选端口，和速率达到完整 CSI 参考方案的 91%。摘要还报告：仍在服务的端口中，撤去五分之一端口的导频会带来 2% 和速率下降；撤去五分之二时下降 8%。该方法不需要离线训练阶段。

## 概率信念也是落地时的主要风险

这项结果说明，信道探测可以成为天线控制决策的一部分，而不只是固定前置成本。实际价值取决于空间相关与时间动态模型在移动、遮挡、端口耦合、切换延迟和硬件漂移下是否仍然校准。

现有公开证据来自数值仿真，没有证明空口表现、信念模型失配时的稳健性或大规模物理阵列的控制时延。

## 研究札记

> **Active Inference for Joint Port Selection and Pilot Allocation in Fluid Antenna Systems Under Partial CSI**
>
> 作者：Kian Fotovat、Kamran Fotovat、Zijun Wang。
>
> 状态：2026 年 9 月 2 日公开的 arXiv 记录。
>
> 公开证据说明：论文为流体天线端口信道维护时空高斯信念，并在速率、信息增益与切换开销之间权衡，联合选择服务端口和导频端口。
>
> 限制：报告结果来自仿真，不能证明实测硬件表现、模型失配稳健性或物理端口切换时延。
>
> [一手记录](https://arxiv.org/abs/2609.02642)
