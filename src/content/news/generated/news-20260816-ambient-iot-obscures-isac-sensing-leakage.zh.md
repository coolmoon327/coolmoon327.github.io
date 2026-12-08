---
{
  "title": "环境物联网设备可扰动 ISAC 中的感知信息泄漏",
  "locale": "zh",
  "slug": "ambient-iot-obscures-isac-sensing-leakage",
  "newsId": "news-20260816-ambient-iot-obscures-isac-sensing-leakage",
  "translationKey": "news-20260816-ambient-iot-obscures-isac-sensing-leakage",
  "generated": true,
  "date": "2026-08-16",
  "lastmod": "2026-12-08",
  "coverageStart": "2026-08-12",
  "coverageEnd": "2026-08-12",
  "module": "fields",
  "keywords": ["physical-layer-security", "isac", "wireless-communications"],
  "authors": ["Yifan Zhang", "Yu Bai", "Riku Jantti", "Zhu Han", "Christos Masouros"],
  "subjectIds": [],
  "workIds": ["arxiv-2608-11799"],
  "coverTone": "ocean",
  "coverKicker": "ISAC 感知隐私",
  "coverTitle": "重塑窃听者看到的回波",
  "coverPoints": ["无源环境物联网", "协同干扰", "合法服务约束"],
  "description": "AmbSentry 把环境物联网设备的无源反射与基站波束成形联合起来，在保持合法通信和感知约束的同时削弱未授权感知。",
  "draft": false,
  "hidden": false,
  "archived": false
}
---

通感一体化（ISAC）让同一套无线信号同时承担通信与感知，但也打开了一类加密无法堵住的泄漏通道：即便数据载荷全程加密，未授权接收方仍能通过监听目标回波推算出目标的距离与速度。[这项预印本](https://arxiv.org/abs/2608.11799)提出的 **AmbSentry** 方案，尝试调动空间中广泛存在的无源环境物联网（ambient IoT）设备，从物理回波层面削弱未授权感知。

## 基站波束与分布式无源反射的联合调制

AmbSentry 将环境物联网设备配置为协同反射节点，通过可控的反向散射调制产生协同干扰与类目标反射响应，并与基站发射波束成形同步优化。在数学上，基站波束权重与分布式设备反射系数相互耦合，使问题呈现非凸结构；作者通过迭代优化交替更新发射波束与反射调制参数，在严格满足合法通信与合法感知服务质量约束的前提下，最小化未授权接收信道中的有效感知信息。

## 仿真性能差距与现实部署约束

在论文评估的检测场景中，AmbSentry 为合法感知接收机带来了 **14 dB** 的信噪比优势，并使合法方的参数估计误差比未授权接收方低两个数量级（约百倍）。需要看到，这一差距建立在给定的信道与可控反射模型之上；真实部署中环境物联网设备的空间密度、同步精度、信道估计不确定性、未授权接收方位置变化以及自适应估计算法对防护效果的影响，仍有待进一步验证。

## 研究札记

> ### AmbSentry: Mitigating Sensing Eavesdropping in ISAC Systems by Harnessing Ambient IoT Devices
>
> - **作者：** Yifan Zhang、Yu Bai、Riku Jantti、Zhu Han、Christos Masouros
> - **公开记录：** [arXiv](https://arxiv.org/abs/2608.11799)
> - **核心机制：** 联合优化基站发射波束成形与无源环境物联网设备的协同反射调制，在合法通信和感知约束下抑制未授权感知。
> - **适用边界：** 14 dB 信噪比优势与两个数量级的误差差距来自特定仿真模型；摘要未评估设备密度、同步误差及自适应接收机下的稳健性。
