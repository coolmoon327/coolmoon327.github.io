---
{
  "title": "用仅相位模拟波束成形扩展零空间",
  "locale": "zh",
  "slug": "analog-null-space-expansion",
  "newsId": "news-20260907-analog-null-space-expansion",
  "translationKey": "news-20260907-analog-null-space-expansion",
  "generated": true,
  "date": "2026-09-07",
  "coverageStart": "2026-09-06",
  "coverageEnd": "2026-09-06",
  "module": "fields",
  "keywords": ["wireless-communications"],
  "authors": ["Yuta Tsunoda", "Mitsuki Muroi", "Yuki Sasaki", "Chun-Hsiang Huang", "Koji Ikuta", "Kazuki Maruta"],
  "subjectIds": [],
  "workIds": ["doi-10-1186-s13638-026-02674-x"],
  "coverTone": "violet",
  "coverKicker": "移动感知波束成形",
  "coverTitle": "信道移动后仍保持有效零陷",
  "coverPoints": ["仅相位模拟控制", "大规模 MIMO 空间自由度", "相位量化评估"],
  "description": "一项开放获取研究把零空间扩展从全数字阵列引入仅相位模拟波束成形，并评估用户移动与相位量化带来的影响。",
  "draft": false,
  "hidden": false,
  "archived": false
}
---

大规模 MIMO 能够在空间上复用多个用户，但用户移动时，预编码器依据的信道估计会逐渐过时。针对某个信道状态形成的狭窄零陷，传播几何稍有变化后便可能无法继续压制同一用户。全数字阵列可以灵活调整每个天线单元，却也需要随阵列规模增加射频硬件和处理资源。

一项新发表的开放获取研究尝试在更严格的实现条件下使用零空间扩展（NSE）。这一方法此前主要面向全数字阵列；新工作把它放入仅调整相位的模拟波束成形框架，让天线权重只能改变相位，而不能任意控制复振幅。

## 用户移动会让精确零陷变得脆弱

下行多用户 MIMO 通过预编码分离同时发送的数据流。用户位置变化后，预编码器所依据的信道方向也会漂移。零空间扩展利用大规模阵列的一部分空间自由度，把干扰抑制从一个精确信道点扩展到更宽的信道区域，从而减轻估计过时带来的影响。

更宽的零陷也会付出代价。用于增强抑制稳健性的空间自由度，不能同时全部用于提高期望信号增益。因此，合适的扩展程度取决于用户移动速度、信道更新间隔、阵列规模，以及系统能够容忍的干扰泄漏。

## 仅相位控制让方法靠近混合阵列

在较高载频下，模拟或混合波束成形可以减少昂贵射频链的数量。论文把零空间扩展接入仅相位自适应置零框架，同时保留数字基带预编码来完成多用户空间复用。

这个约束十分关键。若算法假设每个阵元都能独立进行任意复数控制，它未必能直接迁移到模拟移相网络。新方法改为利用模拟阵列确实能够提供的控制量，也就是大量阵元的相位，来换取更强的移动稳健性。

## 已评估相位量化，硬件实测仍是下一道门槛

商用移相器只能选择离散控制值，而不是连续相位。作者因此在计算机仿真中加入相位量化误差，并报告仅相位零空间扩展在所评估设置下仍然有效。

公开证据证明的是仿真结果，并非空口原型。实际链路还会受到校准、插入损耗、阵元耦合、移相器切换特性、信道估计时延和真实移动轨迹影响。这项工作的意义，在于把一种全数字稳健性方法推进到可实现的模拟控制界面；其物理成本与收益仍需要测量验证。

## 研究札记

> **Phase-controlled null-space expansion for analog beamforming massive MIMO in high-mobility scenarios**
>
> 作者：Yuta Tsunoda、Mitsuki Muroi、Yuki Sasaki、Chun-Hsiang Huang、Koji Ikuta、Kazuki Maruta。
>
> 状态：2026 年 9 月 6 日发表的开放获取研究论文。
>
> 公开证据说明：论文把零空间扩展用于大规模 MIMO 的仅相位自适应模拟波束成形，通过计算机仿真评估方法，并明确考察相位量化误差。
>
> 限制：公开记录没有证明空口实测性能，也没有覆盖完整射频非理想因素、校准误差、阵元耦合和真实移动轨迹下的稳健性。
>
> [一手记录](https://link.springer.com/article/10.1186/s13638-026-02674-x)
