---
title: "区块链应用、设计与系统：零基础全书精讲"
date: "2026-12-08"
lastmod: "2026-12-08"
math: true
mermaid: true
toc: true
description: "从零系统梳理区块链底层基石、Bitcoin PoW、数字签名与 PKI、Ethereum EVM 与 Gas 防死循环、预言机与三大存储、8 大共识算法、扩容与 DAG、Hyperledger Fabric 及四大智能合约时序图。"
tags: ["blockchain", "ethereum", "hyperledger-fabric", "consensus", "smart-contracts", "study-notes"]
categories: ["Course Notes"]
locale: "zh"
slug: "blockchain-systems-study-book"
sourceId: "manual-blockchain-systems-study-book"
translationKey: "manual-blockchain-systems-study-book"
generated: false
draft: false
bookEmbed: "/books/blockchain-study-book/index.html"
---

这篇长文以“书”的结构从零系统梳理现代区块链的核心原理与工程架构：从比特币工作量证明、密码学与 PKI 身份体系出发，深入以太坊 EVM、Gas 防死循环与 MPT 状态树，再到 8 大共识算法对比、可扩展性与 DAG、企业级私有链 Hyperledger Fabric，以及完整的智能合约时序图实战。每章末尾均附有可折叠的自测题与参考答案。

## 全书高频英文缩写与术语总字典

| 缩写 / 术语 | 英文全称 | 核心含义与定位 |
| :--- | :--- | :--- |
| `BC / DLT` | Blockchain / Distributed Ledger Technology | DLT 是父概念，Blockchain（线性区块）与 DAG 都是 DLT 的具体实现。 |
| `GAO` | U.S. Government Accountability Office | 提出“是否需要区块链”的 5 条核心判据与解决双花的 5 大技术要素。 |
| `PoW / PoS / DPoS` | Proof of Work / Stake / Delegated PoS | 工作量证明 / 权益证明（ETH 32 ETH）/ 委托权益证明（EOS）。 |
| `PoB / PoA / PoET` | Proof of Burn / Authority / Elapsed Time | 黑洞地址烧币 / 身份与声誉不连续 RR / Intel SGX 随机等待抽奖。 |
| `pBFT / Raft` | Practical Byzantine Fault Tolerance / Raft | pBFT 容忍 `< 1/3` 恶意（$O(n^2)$，即时最终性）；Raft 任期 $T$ 选主、`51%` 同意、仅容崩溃（CFT）。 |
| `RR` | Round-Robin | 轮询机制（轮流坐庄）。PoA 中要求 non-consecutive RR 防垄断。 |
| `CFT / BFT` | Crash / Byzantine Fault Tolerant | 崩溃容错（防宕机，如 Raft）/ 拜占庭容错（防撒谎作恶，如 pBFT）。 |
| `UTXO` | Unspent Transaction Output | Bitcoin 的 World State 模型，花费时必须花掉整张 UTXO 并找零以防双花。 |
| `EOA / EA` | Externally Owned Account / Ethereum Address | 外部账户（有公私钥，可主动发交易）/ 20 字节以太坊地址（Keccak-256 后 20B）。 |
| `EVM / SC` | Ethereum Virtual Machine / Smart Contract | 安全沙箱 + 可移植虚拟机 / 被动代理合约（有 EA 但无公私钥）。 |
| `MPT` | Merkle Patricia Trie | 以太坊状态树（`stateRoot`）、合约存储树（`storageRoot`）、交易树、收据树的底层结构。 |
| `HD Wallet` | Hierarchical Deterministic Wallet | 由 12 词助记词 + 计数器派生子私钥；已知公钥/BTCA 理论上可暴力破解。 |
| `PKI / CA / CRL` | Public Key Infrastructure / Certificate Authority / CRL | 防 MITM 攻击的证书体系；CA 签发 X.509 证书且不掌握用户私钥。 |
| `TEE / SGX` | Trusted Execution Environment / Intel SGX | 硬件安全飞地（Enclave），用于 Town Crier 预言机与 PoET 共识。 |
| `IPFS / CID / DHT` | InterPlanetary File System / Content ID / Distributed Hash Table | 内容寻址 P2P 存储 / 文件内容哈希指纹 / Kademlia 路由表（默认不加密，需 Pinning）。 |
| `ENS` | Ethereum Naming Service | 以太坊域名服务，链上交易存小数据（EA 绑定组织名/物理地址）的经典例子。 |
| `DAG` | Directed Acyclic Graph | 有向无环图（如 IOTA Tangle），无区块、无挖矿，新交易批准 1–2 笔旧交易。 |
| `HLF / MSP` | Hyperledger Fabric / Membership Service Provider | 企业私有链黄金标准 / 基于 PKI 管理注册的实体（`VerifierMSP` + `SignerMSP`）。 |

## 第 1 章：区块链基石、核心性质、选型树与 PoW 挖矿

### 1.1 定义、四大支柱、六大性质与双花问题

**Blockchain** 是一个**公开（public）、永久（permanent）、只能追加不能删改（append-only）的分布式账本（distributed ledger）**。它在无中心中介的情况下，依靠 **4 大支柱**（`Shared Ledger`、`Cryptography`、`Consensus`、`Smart Contracts`）与 **GAO 5 大要素**（`Public Key Cryptography`、`Distributed Public Ledger`、`Timestamped Append-Only History`、`Network Consensus`、`Programmable`）解决了 **Double-Spend Problem（双花问题）**。

- **6 大核心性质**：`Decentralized`（去中心化）、`Trust`（去中介信任）、`Integrity`（完整性）、`Resiliency`（韧性/抗单点故障）、`Transparency`（透明性）、`Auditing`（可审计性）。
- **AI（“阴”）vs. Blockchain（“阳”）**：与 AI 的概率性、易变性相对，区块链是 **Deterministic（确定性）**、**Permanent / Immutable（永久不可变）** 与 **Verifiable Audit Trail（可验证审计追踪）**。
- **IEEE 4 大技术优势**：`Cost savings`、`Security & Immutability`、`Availability & Transparency`、`Decentralization`。
- **供应链/医疗高频性质词**：`Immutability`、`Traceability`、`Provenance`、`Auditability`、`Authenticity`、`Disintermediation`。

### 1.2 Distributed vs. Decentralized

| 对比维度 | Distributed（分布式） | Decentralized（去中心化） |
| :--- | :--- | :--- |
| **本质层级** | **Network Architecture（网络物理架构）** | **Governance Mechanism（网络之上的治理机制）** |
| **控制权** | 节点地理分散，但**通常仍由单一主服务器中心控制** | **无单一中心控制者**，由全网共识算法共同治理 |

### 1.3 场景选型：To BC, or Not to BC?

先对照 **GAO 5 条准则**：① `Shared Data`；② `Multiple Writers`；③ `Absence / Low Trust`；④ `Opportunity for Disintermediation`；⑤ `Transaction Interaction`。再按 Peck 决策树分流：

```mermaid
flowchart LR
    A["GAO 5 Criteria<br/>多方写入且互不信任?"] -->|No| B["不需要区块链<br/>传统数据库即可 (Fast)"]
    A -->|Yes| C["需要交易数据保密<br/>或严格准入控制?"]
    C -->|Yes| D["Permissioned / Private BC<br/>如 Hyperledger Fabric"]
    C -->|No| E["需要控制<br/>软件升级权限?"]
    E -->|Yes| D
    E -->|No| F["Public BC<br/>Bitcoin / Ethereum"]
```

### 1.4 区块结构、Merkle Tree 与防窃取已挖区块

区块分为 **Block Header（区块头）**（`Version`、`Previous Block Hash`、`Merkle Root`、`Timestamp`、`Difficulty Target`、`32-bit Nonce`）与 **Block Body（交易列表）**。**第 1 笔交易永远是 Coinbase Transaction**（凭空铸造新币给矿工，无前置 UTXO 输入，因此**本身不签名**，直到矿工未来花费该奖励时才需私钥签名）。

**如何防止恶意矿工篡改 Coinbase 地址来窃取已挖出的区块？**
1. Coinbase 交易是 **Merkle Tree** 的第一片叶子；篡改其中的领奖地址 → Coinbase 哈希改变 → 区块头中的 **Merkle Root** 剧变。
2. 由于加密 **Hashing** 的雪崩效应，修改后的 Block Header 搭配原来的 **Nonce** 不再满足 **Difficulty Target**，全网立即拒收，迫使攻击者从头重挖。
3. 区块内所有普通用户交易均由发送方私钥生成的 **Digital Signature** 保护，同样无法篡改金额或收款人。

### 1.5 PoW 难度公式、256 位 Target、Nonce 耗尽与并行挖矿

Bitcoin 受限于 1 MB 区块大小与 10 分钟出块间隔，理论吞吐量约为：

$$\text{Tx per Block} = \frac{1{,}048{,}576\text{ bytes}}{380.04\text{ bytes}} \approx 2{,}759.12 \implies \frac{2{,}759.12}{600\text{ s}} \approx 4.6\text{ TPS}$$

挖矿判据是 $\text{SHA256}(\text{Block Header}) < \text{current\_target}$，其中 `target` 是 **256 位无符号大整数**（64 位十六进制，`max_target = 0x00000000FFFF0000...0000`）。每 **2,016 个区块**重算一次难度：

$$\text{difficulty} = \frac{\text{max\_target}}{\text{current\_target}}$$

- **32 位 Nonce 耗尽**：$2^{32} \approx 40$ 亿次试完仍无解时，改区块头中任意 1 bit（微调 `Timestamp` 几秒、丢弃 1 笔交易或重排交易改变 `Merkle Root`），再归零重试。
- **并行挖矿 3 方式**：① 并行校验交易（余额+签名）；② 并行算 Merkle Tree；③ 切片 40 亿 Nonce 搜索空间（副作用：**Mining Pools** 带来算力重新中心化）。
- **治理与挑战**：Bitcoin 走保守 `BIPs`（`Bitcoin Core`）；Ethereum 走敏捷 `EIPs`（多客户端、`AllCoreDevs`）。安全挑战包括 `51% attacks`、`SC bugs`、`Trusted oracles` 与 **Quantum Computing**（`RSA/ECDSA/DSA` 失效，`AES/SHA-2/SHA-3` 需加大密钥/输出长度）。

<details>
<summary><strong>第 1 章自测题与满分参考答案（点击展开）</strong></summary>

1. **Q：如何防止他人篡改 Coinbase 地址窃取已挖出的区块？**  
   **A：** 修改 Coinbase 地址会改变其哈希与区块头中的 **Merkle Root**；受 **Hashing** 雪崩效应影响，原 **Nonce** 立即失效（不再小于 Target），网络直接拒收，攻击者被迫重挖；普通交易则由发送方 **Digital Signatures** 保护。
2. **Q：32 位 Nonce 全部试完还没找到解怎么办？**  
   **A：** 改变区块头中任意 1 bit（微调 `Timestamp`、丢弃 1 笔交易或重排交易改变 `Merkle Root`），然后重新枚举 Nonce。

</details>

## 第 2 章：生态应用、侧链与数字签名 / PKI 身份管理

### 2.1 生态应用与 Sidechains

- **Slock.it** 将智能合约引入共享经济智能锁租赁；**Ripple** 用于跨境银行清算（~1,500 TPS）；**ICOs** 基于 `ERC-20` 众筹。
- **Sidechains（侧链）** 通过 **Two-Way Peg（双向锚定：主链锁币→侧链铸币，反向销毁解锁）** 与 **Merged Mining（合并挖矿）** 与主链相连。

### 2.2 数字签名（签摘要）与安全目标

发送方对**整个交易主体（除签名外所有核心字段，如 `Src_BA + Dest_BA + Value`，绝非只签 `Value`）**做哈希得摘要 $H(M)$，再用**发送方私钥**加密摘要生成签名；接收方用**发送方公钥**解密签名并与自算 $H(M)$ 比对。

- **提供**：**Authentication**（Data Origin + Data Integrity）与 **Non-Repudiation**。
- **不提供**：**Confidentiality / Privacy（机密性）**——原文是明文发送的，保密需额外加密。

### 2.3 CA/PKI 与 BTC / ETH / HLF 密钥与身份管理对比

未认证公钥易受 **MITM（中间人攻击）**。**CA** 核实身份后用 CA 私钥给用户公钥签发 **X.509 证书**（**私钥始终留在用户本地**，因此 **CA 不必时刻在线，且被攻破也无法解密用户通信**；吊销证书写入 **CRL**）。

- **密钥体制差异**：**BTC / ETH** 属无许可公有链，无中心 CA，用户完全在本地由 12 词助记词（Passphrase）确定性派生 `Private Key → Public Key → BTCA / EA`；**HLF** 属许可私有链，由 **Fabric-CA** 核验组织身份签发 X.509 证书绑定公钥（私钥仍留本地 `SignerMSP`）。
- **Bitcoin 标准交易包 5 字段（`S | K_U | Value | Dest_BA | Src_BA`）**：`S` 是私钥对**整笔交易主体摘要**（绝非仅 `Value`）的签名；`K_U` 是发送方公钥，供全网验签并核对 `RIPEMD160(SHA256(K_U)) == Src_BA`；后三项依次为金额、收款地址与付款地址。

| 平台 | 密钥与地址生成 | 身份与 PKI 管理 |
| :--- | :--- | :--- |
| **Bitcoin** | `BTCA = RIPEMD160(SHA256(PubKey))` + `0x00` + 4B 校验和 → Base58Check | 无 CA/无实名注册，伪匿名 |
| **Ethereum** | `32B SK → 64B PK (ECDSA) → Keccak-256 → 取后 20B (0x + 40 hex)` | 可选通过 **ENS** 在链上绑定组织名/URL/X.509 |
| **Hyperledger Fabric** | 标准 PKI + X.509 证书（**Fabric-CA** 或商用 CA） | 强实名无匿名，靠 **MSP**：通道级 `VerifierMSP`（验签）+ 本地 `SignerMSP`（存私钥 SK 签名） |

<details>
<summary><strong>第 2 章自测题与满分参考答案（点击展开）</strong></summary>

1. **Q：数字签名提供机密性吗？为什么？**  
   **A：** 不提供。数字签名仅提供 **Authentication**（来源+完整性）与 **Non-Repudiation**，原文仍以明文传输；保密需要单独加密。
2. **Q：如果 CA 被攻破，黑客能解密双方过去的加密通信吗？**  
   **A：** 不能。CA 只给公钥签发 X.509 证书，从不掌握用户的私钥。

</details>

## 第 3 章：以太坊、EVM、Gas 防死循环、预言机与三大存储

### 3.1 EVM 与智能合约为何没有 Public/Private Keys

**EVM** 两大目标：**Security（安全沙箱）** 与 **Portability（可移植性）**。智能合约在全网节点确定性执行，部署后永久 **Immutable**。

- **为什么智能合约有 Ethereum Address，却没有公私钥？**
  1. 合约是公开存储在链上由全网矿工执行的代码，**无法在公共账本上保密私钥**；
  2. 合约是 **Passive Agent（被动代理）**，不能主动发起交易（只能被 EOA 签名交易或合约消息触发）；
  3. Account-Balance 模型赋予它固定 EA，用于直接托管资金（Escrow）和被外部调用。

### 3.2 Oracle Problem：为什么 SC 不能直接调外部 API

不同矿工节点在不同毫秒调用外部 API（天气、股价）会拿到不同结果，**破坏确定性（Determinism）导致全网无法达成共识**。

- **去中心化预言机（ChainLink）**：`USER-SC` → `CHAINLINK-SC`（`Reputation`、`Order-Matching`、`Aggregating` 三大子合约）→ 多个链下 ChainLink 节点（`Core + External Adapter`）→ 外部 API → 聚合为单一确定值写回链上；另有 **Timer Oracle** 负责定时触发截止事件。
- **TEE（Intel SGX / Town Crier）**：在硬件隔离飞地（Enclave）内运行签名代码并做远程证明（`Code Signing → Encapsulation → Attestation → Loading → Execution`）。

```mermaid
flowchart LR
    U["USER-SC"] --> CL["CHAINLINK-SC<br/>Reputation · Order-Matching · Aggregating"]
    CL --> N1["ChainLink Node 1<br/>(Core + Adapter)"]
    CL --> N2["ChainLink Node 2<br/>(Core + Adapter)"]
    N1 --> API["External API<br/>(天气 / 股价)"]
    N2 --> API
    CL -->|单一确定值| U
```

### 3.3 Full Node vs. Light Node 与 Eclipse Attack

**Full Node**（如 Geth）校验全链、Trustless 但存储开销大；**Light Node** 仅下载 **Block Headers**，依赖全节点查询，易遭 **Eclipse Attack（日蚀攻击）**（恶意节点包围轻节点隔离诚实网络并喂假数据）。**缓解**：同时连接多个独立全节点/区块浏览器，并配合 Gossip 分区检测。

### 3.4 三大存储机制与 IPFS

| 存储机制 | 适用场景 | 优缺点与避坑点 |
| :--- | :--- | :--- |
| **1. IPFS** | 大文件（图/PDF/日志），不信任单一云厂商 | 内容寻址（**CID**）、**Merkle DAG**（`< 256 KB` Blobs）、**Kademlia DHT**、**BitSwap**、自动去重；**默认不加密**（隐私文件先加密），需 **Pinning** 防清理（Filecoin 加激励，IPNS 提供可变指针）。 |
| **2. Cloud Storage** | 信任云厂商或联盟私有云，需精细权限与高吞吐 | 读写快、权限成熟、中心化信任；通常把文件哈希存链上防篡改。 |
| **3. On-chain within Tx** | 极小体量关键数据（如 **ENS** 注册信息、哈希/CID） | 最高不可篡改性，但 Gas 极贵且账本膨胀，严禁存大文件。 |

- **IPFS 底层 Kademlia DHT 如何 $O(\log N)$ 找文件？** 把所有 `Peer ID` 与文件 `CID` 哈希映射到同一 256 位空间，用**异或距离** $\text{distance}(A, B) = A \oplus B$ 定义远近（共同前缀越长越近），记录存在离它最近的 $k$ 个节点上；每个节点维护“近密远疏”的 **K-Buckets 路由表**，迭代查询每轮距离减半，百万节点网络最多约 20 跳即可定位 `CID → Peer ID → IP`，再由 **BitSwap** 下载文件块。

### 3.5 Gas 防死循环与省 Gas 编程（Reputation Average 公式）

换算：$1\text{ ETH} = 10^{18}\text{ Wei} = 10^9\text{ Gwei}$；$1\text{ BTC} = 10^8\text{ Satoshi}$。每条 EVM 指令固定计费（`ADD/SUB=3`、`SLOAD=200`、`SSTORE=5000/20000`）。

```mermaid
flowchart LR
    E["1. 预托管 ETH<br/>StartGas × GasPrice"] --> L["2. EVM 逐条执行<br/>扣减 RemainingGas"]
    L -->|正常结束| S["更新状态<br/>退还 RemainingGas × GasPrice"]
    L -->|死循环耗尽| O["Out of Gas 异常<br/>全部状态回滚 · 矿工拿走全部托管 ETH"]
    O -.-> B["终极上限：Block Gas Limit (~3000万)<br/>即使攻击者有无限 ETH 也无法卡死矿工"]
```

- **激励矿工提速**：提高 `GasPrice`。**EIP-1559**：`Burnt = Base × GasUsed`，`Txn Savings = (Max - GasPrice) × GasUsed`。
- **声誉均值增量计算（$O(1)$ 省 Gas 公式）**：链上绝不存历史数组，只存旧均值 $\bar{S}_n$ 与计数 $n$：

$$\bar{S}_{n+1} = \frac{\bar{S}_n \cdot n + S_{n+1}}{n + 1}, \quad n \leftarrow n + 1$$

- **其余 4 条省 Gas 铁律**：用 `public` 变量或 `events` 代替自定义 getter/storage 日志；用 `bytes32/bytes2` 代替 `string`/数组；避免跨合约调用；大文件放 IPFS。
- **可升级合约与 ERC-20**：`Proxy SC → Logic SC + Data SC`；`selfdestruct(owner)` 不可逆且之后转入的 ETH 永久丢失。**ERC-20**：6 函数 + 2 事件。

<details>
<summary><strong>第 3 章自测题与满分参考答案（点击展开）</strong></summary>

1. **Q：以太坊如何防止死循环拖垮矿工，哪怕攻击者有无限 ETH？**  
   **A：** 交易级 Gas（预托管 `StartGas × GasPrice`，耗尽触发 **Out of Gas** 回滚状态且矿工保留全部托管 ETH）+ 区块级 **Block Gas Limit**（~30,000,000）双重兜底。
2. **Q：如何在智能合约中省 Gas 地更新声誉平均分？**  
   **A：** 只存当前均值 $\bar{S}_n$ 与总数 $n$，收到新评分 $S_{n+1}$ 时用 $\bar{S}_{n+1} = (\bar{S}_n \cdot n + S_{n+1}) / (n + 1)$ 做 $O(1)$ 更新，避免数组存储与循环。

</details>

## 第 4 章：World State、分叉、HD 爆破、8 大共识与 DAG

### 4.1 World State、以太坊 MPT 三树、Nonce 与分叉

- **Bitcoin（UTXO DB）** vs. **Ethereum（Account-Balance）**：**ETH 的 World State 更大**（Sep 2025：1.4 TB vs. 687 GB），因为除地址余额外还存所有合约字节码和持久化存储。
- **以太坊区块头 3 棵 MPT 树（Keccak-256，物理存于 LevelDB/PebbleDB）**：`stateRoot` 按 `Keccak256(Address)` 索引全网账户（合约内嵌 `storageRoot`，跨块结构共享）；`transactionsRoot` 与 `receiptsRoot` 均按**块内交易序号 `RLP(txIndex)`** 索引。**拆开两棵树的动机**是将“原始输入”与“执行输出（状态 `1/0`、累计 Gas、`Events` 日志）”解耦，使轻节点查回执/日志时不必重跑 EVM。
- **ETH 账户 6 字段与 Nonce 机制**：`Address`、`Balance`、`Nonce`、`Storage Root`、`Code Hash`、`Account State`。**ETH Transaction Nonce** 是账户发件计数器（从 `0` 起严格递增；EOA 记发出的交易数，SC 记创建的子合约数，区别于 BTC 32 位 PoW Nonce）：`tx.nonce == state.nonce` 立刻执行并 `+1`（即使 revert/Out of Gas 上链也 `+1`）；`<` 直接拒绝防**重放攻击**；`>` 暂存 Mempool 排队；重发**同 `nonce` 更高 `GasPrice`** 即可加速或取消卡住的交易。
- **Mempool & Invalid Tx**：无效交易 *"never break the surface of the network"*（首个节点即拒收）；Mempool 满时丢低费交易，超 ~2 周过期。
- **分叉与 Confirmations**：临时分叉靠 **Longest Chain Rule** 解决；BTC 落选块叫 **Orphan**（无奖励，交易退回 Mempool），ETH 叫 **Uncle/Ommer**（7 块内引用给递减奖励）。**Soft Fork** 收紧规则（如 1 MB → 0.5 MB），新块仍满足旧规则，旧节点照常接受（SegWit/Taproot）；**Hard Fork** 放宽或改规则（如 1 MB → 2 MB），旧节点将 1.5 MB 新块判为违规拒收，导致永久分叉（ETH/ETC、BTC/BCH）。**Confirmations** 防双花与重组（Reorg）：算力 `< 50%` 的攻击者每多追赶 1 个确认，追平并反超诚实全网的概率就呈指数级下降（BTC 惯例 6 确认）。

### 4.2 HD Wallet 完整派生流程与助记词暴力破解

UTXO 模型鼓励每次收款换新地址以保护隐私；**HD Wallet** 让用户**只需备份一次 12 词助记词（Mnemonic）**，即可按确定性树状规则无限派生子私钥与地址：`12-word Mnemonic` → `Master Private Key (xprv)` → 依次加计数器 `+1, +2, +3...` 哈希派生 `Child Private Keys` → `ECDSA Public Keys` → `BTCA / EA`。

已知某人公钥与 BTCA/EA，能否暴力破解其助记词？**理论上可以（现实中因 $2^{128}$ 级搜索空间算力不可行）**，只能正向 **Guess → Add Counter & Hash → Derive → Compare**：

```mermaid
flowchart LR
    G["1. Guess 猜测候选<br/>Passphrase (Seed)"] --> H["2. 加计数器 (+1,+2...)<br/>哈希生成 Private Key"]
    H --> D["3. 推导 Public Key<br/>与 BTCA / EA"]
    D --> C{"4. 与已知目标<br/>完全匹配?"}
    C -->|是| F["成功反推出 Passphrase!"]
    C -->|否| G
```

*(Hard Wallet 如 Ledger/Trezor 将私钥离线存在专用硬件中；Soft Wallet 存在联网设备中易泄密。)*

### 4.3 八大共识算法对比（含 pBFT 与 Raft 底层机制）

| 算法 | 核心机制 | 核心优缺点 |
| :--- | :--- | :--- |
| **PoW** | 32 位 Nonce 哈希解谜；最长链 + 51% | BTC 黄金标准；极高能耗、矿池中心化 |
| **PoS** | 质押代币（ETH **32 ETH**、12s slot、`≥ 128` 委员会、`2/3` attest）；`whistleblower` 举报触发 `Slashing` | 节能提速；无法完全去中心化 |
| **DPoS** | 持币投票委托小批固定出块代表（EOS） | 极高吞吐 (~3,000 TPS)；较中心化 |
| **PoB** | 向无私钥 **Eater Address** 烧币换挖矿概率。**新链 4 种实现**：销毁外部币（BTC/ETH）、预挖空投、计划铸造销毁、混合 PoB+PoS | 免 PoW 电耗、增稀缺性；销毁成本高 |
| **PoA** | 质押**真实身份 + 声誉**；**不连续轮询（Non-consecutive RR）**；投票增删节点 | 高效节能；中心化身份监管 |
| **PoET** | **Intel SGX / TEE** 随机等待抽奖，先醒来者出块 | 节能公平；强依赖专用硬件 (SGX) |
| **pBFT** | 预商定 **Membership list**；RR 选主 + 三阶段投票（`Pre-Prepare → Prepare → Commit`）；容忍 `< 1/3` 恶意（**BFT**） | 低延迟、**即时最终性（无分叉）**；**$O(n^2)$ 通信差扩展**、怕 **Sybil 攻击** |
| **Raft** | 选 Leader 任期**周期 $T$** 连续出多块；$O(n)$ 单向日志复制、仅需 `51%` 同意；`Follower → Candidate → Leader` | 通信远小于 pBFT（HLF 默认）；**仅容崩溃 CFT**，不防拜占庭作恶 |

- **pBFT 为何需要两轮 $O(n^2)$ 全员互发？** `Prepare` 阶段全员两两转发提案，确认 `> 2/3` 节点看到一致内容以防 Leader 玩两面派；`Commit` 阶段再广播一轮确认落盘实现 **Instant Finality**（Leader 作恶或宕机触发 **View Change**）。
- **Raft 为何极轻？** 假设成员不撒谎（仅 CFT）。Follower 用随机超时定时器监听 **Heartbeat**，超时转 `Candidate` 拉票，获 **51% 多数**即任 `Leader` 连续出满周期 $T$，仅 Leader → Followers 单向同步日志。

### 4.4 Scalability 扩容、Sharding 为何仍需大量状态与 DLT 四大架构

- **TPS 基准**：BTC `4.5–7`、ETH `14–20`、BCH `61`、Cardano `257`、Ripple/IOTA `1,500`、EOS `3,000`、HLF `1,000–3,500` vs. Visa `4,000–24,000+` TPS。
- **6 种扩容方法**：① 缩短出块时间；② 增大区块大小；③ 更换共识（`PoS/DPoS/pBFT/Raft`）；④ 链下/Layer 2 与 Sidechains（`Plasma, Arbitrum, zkSync, Polygon`）；⑤ **Sharding**；⑥ **DAG** 并行交易。
- **Sharding 实现与为何仍需大量 States**：节点随机划入 $K$ 个分片 → **Modulo Function（取模函数）**路由交易 → 各分片并行处理 → **Beacon Chain** 汇总状态根并随机轮换验证者。节点仍被迫保存大量全局状态的原因：① 早期设计多为交易分片而非完整状态分片；② 为防单分片攻陷必须频繁**随机轮换验证者（Validator Reshuffling）**，节点需缓存全局状态以随时验证新分片；③ 跨分片合约调用依赖跨分片证明；④ 保障数据可用性。**3 大缺陷**：跨分片合约通信开销极大、节点存储负担重、小分片易遭 DDoS/Sybil 攻击。
- **DLT 四大架构全景（DLT 是父概念）**：

| DLT 类型 | 核心结构与运作机制 | 优缺点与代表 |
| :--- | :--- | :--- |
| **Blockchain** | 单条线性区块链表；全网共识全局排序 | 高安全、Deterministic；低吞吐（BTC, ETH, HLF） |
| **DAG** | **无区块无挖矿**；新交易通过 MCMC 选 2 个未确认 **Tips** → 校验合法性 → 轻量 PoW 防垃圾 → 写两个父哈希广播；靠**累积批准数（Cumulative Approvals）**概率确认 | 并行高吞吐 (~1,500 TPS)、低/零费；中等安全（低流量脆弱）、Non-deterministic（IOTA / Tangle） |
| **Block Lattice** | **每人一条专属 Account-Chain**；转账拆为异步 `Send` 与 `Receive` 块，仅双花冲突时投票仲裁 | 秒级异步确认、零手续费；难支持全局状态合约（Nano） |
| **DHT** | 无全局总账；本地维护签名链，共享数据按哈希存进 **DHT**（XOR 距离 $O(\log N)$ 路由），由最近 $k$ 个邻居局部校验 | 近乎无限横向扩展、极低能耗；无全局强一致排序（Holochain；IPFS 路由层） |

<details>
<summary><strong>第 4 章自测题与满分参考答案（点击展开）</strong></summary>

1. **Q：对比 pBFT 与 Raft 的核心区别。**  
   **A：** pBFT 逐块 RR 轮换 Leader、需 `> 2/3` 同意、容忍 `< 1/3` 拜占庭恶意节点、即时最终性，但通信 $O(n^2)$ 扩展差且怕 Sybil 攻击；Raft 选主任期 $T$ 连续出多块、仅需 `51%` 同意、通信极轻，但仅容崩溃（CFT）不防恶意作恶。
2. **Q：Bitcoin 和 Ethereum 的 World State 哪个更大？为什么？**  
   **A：** Ethereum 更大，因为除地址和余额外还必须存储所有智能合约字节码与持久化状态变量。

</details>

## 第 5 章：企业私有链——Quorum、Besu 与 Hyperledger Fabric

### 5.1 Quorum 与 Hyperledger Besu

- **Quorum**（Geth 分支：Permissioning、`privateFor`、QuorumChain/Raft/IBFT、~300 TPS、`gasPrice = 0`）采用 **Split State Patricia Trie**（`Public State` + `Private State`）与 **Constellation / Tessera**（`Transaction Manager` + `Crypto Enclave`）实现混合加密：
  $$\text{Private For: } P_A, P_B \;\big|\; E_K(Tx) \;\big|\; H(E_K(Tx)) \;\big|\; E_{P_A}(K) \;\big|\; E_{P_B}(K)$$
  公共账本只存 $H(E_K(Tx))$；只有 A 和 B 能用各自私钥解出对称密钥 $K$ 并在本地 Private State 执行。
- **Quorum 的 4 大缺陷（为何企业选 HLF）**：① 全员仍收广播（无通道隔离）；② 缺乏完善组织身份注册；③ 缺乏专门时间排序服务；④ 缺乏背书/排序/提交策略强制执行。
- **Hyperledger Besu**：Java 客户端（`RocksDB`），用 **Orion**（`Privacy Groups`）与 **EthSigner** 管理隐私交易和外部密钥。

### 5.2 Hyperledger Fabric (HLF) 5 大核心实体与 Channel 隔离

1. **Private Channel**：私有网络内部的逻辑隔离子网，靠 **5 层隔离**实现彻底保密——① 每通道独立账本与 World State；② 通道配置创世块写死成员组织与背书策略；③ 通道级 `VerifierMSP` 门禁拦截非成员；④ Orderer 按 `Channel ID` 定向打包与通道内 Gossip 隔离传播；⑤ Chaincode 按通道独立部署。
2. **MSP (Membership Service Provider)**：基于 PKI/X.509（`Fabric-CA`）管理组织注册与认证，分通道级 `VerifierMSP`（验签/CRL）与本地级 `SignerMSP`（存私钥 `SK` 签名）。
3. **Endorser (Endorsing Peer)**：模拟执行 **Chaincode**，校验合法性并按背书策略（如 `2/3`）签名背书。
4. **Orderer (Ordering Peer)**：由多台 Orderer 组成排序集群，**集群内部运行 Raft 共识**（选出 1 台 Raft Leader 排序打包，其余 Orderer 为 Raft Followers 同步备份）并定期轮换。
5. **Committer (Committing Peer)**：各组织的 Peer 节点（**不是 Raft 的 Follower，不参与 Raft 选举**），收到成品区块后独立核对背书策略与读写集无冲突，最终将区块正式链入本地账本。

```mermaid
flowchart LR
    MSP["MSP + Fabric-CA<br/>(VerifierMSP & SignerMSP)"] -.-> CH
    subgraph CH["Private Channel (如 Ch1)"]
        C["Client App<br/>(SignerMSP 签名)"] --> E["1. Endorsers<br/>模拟执行 Chaincode · 2/3 背书"]
        E --> O["2. Orderer (Raft)<br/>排序交易并打包出块"]
        O --> CM["3. Committers<br/>终审校验并写入本地账本"]
    end
```

<details>
<summary><strong>第 5 章自测题与满分参考答案（点击展开）</strong></summary>

1. **Q：简述 Hyperledger Fabric 的 5 大核心实体及其职责。**  
   **A：** **Private Channel**（隔离私密子网）、**MSP**（PKI/X.509 组织注册与认证）、**Endorser**（模拟执行 Chaincode 并背书）、**Orderer**（按 Raft 周期轮换排序出块）、**Committer**（终审并将区块写入本地账本）。

</details>

## 第 6 章：四大智能合约时序图实战

### 6.1 Voting 投票合约

```mermaid
sequenceDiagram
    actor Admin
    participant SC as Voting SC
    actor EA1 as Voter 1 (EA1)
    actor EA5 as Voter 5 (EA5)
    participant Timer as Timer Oracle

    Admin->>SC: Deploy SC (Allow EA1..EA5)
    SC-->>EA1: Broadcast: Voting Started
    SC-->>EA5: Broadcast: Voting Started
    EA1->>SC: vote("A")
    EA5->>SC: vote("B")
    Timer->>SC: End Voting (12:00 PM)
    SC-->>Admin: emit Winner("A")
    SC-->>EA1: emit Winner("A")
    SC-->>EA5: emit Winner("A")
```

### 6.2 Auctioning 拍卖合约

```mermaid
sequenceDiagram
    actor Seller
    participant IPFS
    participant SC as Auction SC
    actor B1 as Bidder 1 (EA1)
    actor B2 as Bidder 2 (EA2)
    participant Timer as Timer Oracle

    Seller->>IPFS: Upload item details/photos
    IPFS-->>Seller: Return CID
    Seller->>SC: Deploy SC (CID, minBid, endTime) + Deposit
    SC-->>B1: Event: AuctionStarted
    SC-->>B2: Event: AuctionStarted
    B1->>SC: placeBid() + 10 ETH
    B2->>SC: placeBid() + 15 ETH
    SC->>B1: Refund 10 ETH
    Timer->>SC: endAuction()
    SC->>Seller: Transfer 15 ETH + Deposit
    SC-->>B2: Event: AuctionEnded(Winner: EA2)
```

### 6.3 Escrow 二手商品托管（卖椅子）

```mermaid
sequenceDiagram
    actor Seller
    participant IPFS
    participant SC as Escrow SC
    actor Buyer
    participant DHL as Delivery (DHL)
    actor Arb as Arbitrator

    Seller->>IPFS: Upload photos
    IPFS-->>Seller: Return IPFS Hash
    Seller->>SC: Deploy SC (Info + Hash) + Deposit ($)
    Buyer->>SC: Buy Request
    Seller->>SC: Approve
    Buyer->>SC: Pay Price + Deposit ($$)
    Seller->>DHL: Ship item
    DHL-->>Buyer: Deliver item
    Buyer->>SC: Confirm "Received"
    SC->>Buyer: Refund Deposit ($)
    SC->>Seller: Release Price + Deposit ($$)
    Note over SC,Arb: 发生纠纷时由 Arbitrator 仲裁分配押金
```

### 6.4 Smart Lock Rental 智能锁租赁（PIN 加密 + 哈希完整性）

```mermaid
sequenceDiagram
    actor Owner
    participant SC as Rental SC
    actor Guest
    participant Lock as Smart Lock
    actor Judge as Judge / Timer

    Owner->>SC: Register Lock + Deposit ($)
    Guest->>SC: Pay Rent + Deposit ($$) + Guest PubKey
    SC-->>Lock: Broadcast: Guest EA w/ PubKey won Rent
    Note over Lock: Generate PIN<br/>C = E_pubKey(PIN) (机密性)<br/>MD = H(PIN) (完整性)
    Lock->>SC: Submit (C, MD)
    SC-->>Guest: Broadcast: PIN w/ C + MD
    Note over Guest: PIN = D_privKey(C)<br/>Verify H(PIN) == MD
    Guest->>SC: Confirm "PIN OK"
    Note over SC,Judge: 争议由 Judge / Timer Oracle 兜底处理
```
