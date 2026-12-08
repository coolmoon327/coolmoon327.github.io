---
title: "Blockchain Applications, Design, and Systems: A Complete Study Book"
date: "2026-12-08"
lastmod: "2026-12-08"
math: true
mermaid: true
toc: true
description: "A structured, ground-up study book covering blockchain foundations, Bitcoin PoW, digital signatures & PKI, Ethereum EVM & Gas mechanics, oracles & storage, 8 consensus algorithms, scalability & DAGs, Hyperledger Fabric, and smart contract sequence diagrams."
tags: ["blockchain", "ethereum", "hyperledger-fabric", "consensus", "smart-contracts", "study-notes"]
categories: ["Course Notes"]
locale: "en"
slug: "blockchain-systems-study-book"
sourceId: "manual-blockchain-systems-study-book"
translationKey: "manual-blockchain-systems-study-book"
generated: false
draft: false
bookEmbed: "/books/blockchain-study-book/index.html"
---

This long-form study book organizes the core architecture, cryptography, consensus protocols, storage designs, and enterprise patterns of modern blockchain systems from first principles. Every chapter follows a progressive sequence—from Bitcoin's proof-of-work ledger to Ethereum's smart contract state machine, distributed consensus trade-offs, permissioned Hyperledger Fabric networks, and full smart-contract sequence diagrams—ending with collapsible practice questions and model answers.

## Master Acronym & Terminology Glossary

| Acronym / Term | Full Name | Core Role |
| :--- | :--- | :--- |
| `BC / DLT` | Blockchain / Distributed Ledger Technology | DLT is the umbrella category; Blockchain (linear blocks) and DAG are specific DLT structures. |
| `GAO` | U.S. Government Accountability Office | Defines the 5 fit criteria ("To BC or not to BC") and 5 double-spend solution pillars. |
| `PoW / PoS / DPoS` | Proof of Work / Stake / Delegated PoS | Hash-puzzle mining / staked validator attestation (32 ETH) / voted block producers (EOS). |
| `PoB / PoA / PoET` | Proof of Burn / Authority / Elapsed Time | Burn coins to eater addresses / identity + reputation non-consecutive RR / Intel SGX random wait lottery. |
| `pBFT / Raft` | Practical Byzantine Fault Tolerance / Raft | pBFT tolerates `< 1/3` malicious nodes ($O(n^2)$, instant finality); Raft uses term-$T$ leader & `51%` majority (CFT only). |
| `RR` | Round-Robin | Cyclic turn-taking schedule; PoA enforces non-consecutive RR to prevent validator monopolies. |
| `CFT / BFT` | Crash / Byzantine Fault Tolerant | Crash tolerance (offline nodes, e.g., Raft) vs. malicious/lying node tolerance (e.g., pBFT). |
| `UTXO` | Unspent Transaction Output | Bitcoin's World State model; must spend an entire UTXO and return change to prevent double-spending. |
| `EOA / EA` | Externally Owned Account / Ethereum Address | Human/wallet-controlled account with key pair / 20-byte hex address (last 20B of Keccak-256). |
| `EVM / SC` | Ethereum Virtual Machine / Smart Contract | Sandboxed portable runtime / passive on-chain code with an EA but no public/private keys. |
| `MPT` | Merkle Patricia Trie | Ethereum's radix + Merkle hash tree backing `stateRoot`, `storageRoot`, `transactionsRoot`, and `receiptsRoot`. |
| `HD Wallet` | Hierarchical Deterministic Wallet | Derives child keys from a 12-word mnemonic + counter; theoretically brute-forceable via Guess → Hash → Compare. |
| `PKI / CA / CRL` | Public Key Infrastructure / Certificate Authority / CRL | Prevents MITM attacks via CA-signed X.509 certificates; a compromised CA still cannot decrypt conversations. |
| `TEE / SGX` | Trusted Execution Environment / Intel SGX | Hardware-isolated enclave with remote attestation; used by Town Crier oracles and PoET consensus. |
| `IPFS / CID / DHT` | InterPlanetary File System / Content ID / Distributed Hash Table | Content-addressed P2P storage / hash fingerprint / Kademlia routing (unencrypted by default; needs Pinning). |
| `ENS` | Ethereum Naming Service | Maps an Ethereum Address to human-readable org info/URL on-chain (classic small on-chain data example). |
| `DAG` | Directed Acyclic Graph | Blockless, minerless DLT (e.g., IOTA Tangle) where each new Tx approves 1–2 prior Txs. |
| `HLF / MSP` | Hyperledger Fabric / Membership Service Provider | Enterprise permissioned BC gold standard / PKI identity manager (`VerifierMSP` + `SignerMSP`). |

## Chapter 1: Foundations, Core Properties, Decision Tree & PoW

### 1.1 Definition, 4 Pillars, 6 Traits & Double-Spend Solution

A **Blockchain** is a **public, permanent, append-only distributed ledger**. It solves the **Double-Spend Problem** without a central intermediary through **4 Pillars** (`Shared Ledger`, `Cryptography`, `Consensus`, `Smart Contracts`) and **5 GAO Technical Elements** (`Public Key Cryptography`, `Distributed Public Ledger`, `Timestamped Append-Only History`, `Network Consensus`, `Programmable Smart Contracts`).

- **6 Core Properties:** `Decentralized`, `Trust`, `Integrity`, `Resiliency`, `Transparency`, and `Auditing`.
- **AI ("Yin") vs. Blockchain ("Yang"):** While AI is probabilistic and changing, Blockchain is **Deterministic**, **Permanent / Immutable**, and provides a **Verifiable Audit Trail**.
- **IEEE 4 Core Technical Benefits:** `Cost savings`, `Security & Immutability`, `Availability & Transparency`, and `Decentralization` (eliminating single points of attack/failure).
- **Supply Chain & Healthcare Keywords:** `Immutability`, `Traceability`, `Provenance`, `Auditability`, `Authenticity`, and `Disintermediation`.

### 1.2 Distributed vs. Decentralized

| Dimension | Distributed | Decentralized |
| :--- | :--- | :--- |
| **Layer** | **Network Architecture** | **Governance Mechanism** (on top of a network) |
| **Control** | Nodes are geographically spread out, yet **typically centrally controlled by a master server** | **No central authority**; governed collectively by a consensus algorithm |

### 1.3 Decision Framework: To BC, or Not to BC?

First evaluate the **GAO 5 Criteria**: (1) `Shared Data`, (2) `Multiple Writers`, (3) `Absence / Low Trust`, (4) `Opportunity for Disintermediation`, and (5) `Transaction Interaction`. Then route via the Peck decision tree:

```mermaid
flowchart LR
    A["GAO 5 Criteria<br/>Multiple writers & low trust?"] -->|No| B["Don't Need BC<br/>Traditional DB (Fast)"]
    A -->|Yes| C["Need Private Data or<br/>Restricted Access?"]
    C -->|Yes| D["Permissioned / Private BC<br/>e.g., Hyperledger Fabric"]
    C -->|No| E["Need to Control<br/>Software Upgrades?"]
    E -->|Yes| D
    E -->|No| F["Public BC<br/>Bitcoin / Ethereum"]
```

### 1.4 Block Structure, Merkle Tree & Preventing Block Theft

Every block consists of a **Block Header** (`Version`, `Previous Block Hash`, `Merkle Root`, `Timestamp`, `Difficulty Target`, `32-bit Nonce`) and a **List of Transactions**. The **first transaction is always the Coinbase Transaction**, which mints newly generated coins to the winning miner's address. Because it has no prior UTXO input, the Coinbase transaction itself is **not digitally signed**—only later when the miner spends that reward is a signature required.

**How does the blockchain prevent a malicious miner from stealing a solved block by replacing the winner's address in the Coinbase transaction?**
1. The Coinbase transaction is hashed into the block's **Merkle Tree**. Changing the reward address alters the Coinbase hash and therefore changes the **Merkle Root** inside the **Block Header**.
2. Due to the avalanche property of cryptographic **Hashing**, hashing the modified Block Header with the original **Nonce** no longer falls below the **Difficulty Target**. The network rejects the stolen block, forcing the attacker to re-mine from scratch.
3. All regular user transactions in the block are protected by senders' **Digital Signatures**, preventing tampering with amounts or recipients.

### 1.5 PoW Difficulty, 256-bit Target, Nonce Exhaustion & Parallel Mining

Bitcoin's average throughput is bounded by its 1 MB block size and 10-minute block time:

$$\text{Tx per Block} = \frac{1{,}048{,}576\text{ bytes}}{380.04\text{ bytes}} \approx 2{,}759.12 \implies \frac{2{,}759.12}{600\text{ s}} \approx 4.6\text{ TPS}$$

Mining requires finding a 32-bit `Nonce` such that $\text{SHA256}(\text{Block Header}) < \text{current\_target}$, where `target` is a **256-bit unsigned integer** (64 hex chars; `max_target = 0x00000000FFFF0000...0000` at difficulty 1). Difficulty is recalculated every **2,016 blocks**:

$$\text{difficulty} = \frac{\text{max\_target}}{\text{current\_target}}$$

- **32-bit Nonce Exhaustion:** If all $2^{32} \approx 4\text{B}$ tries fail, flip 1 bit in the Block Header—adjust `Timestamp` by a few seconds, drop one transaction, or rearrange transactions (changing `Merkle Root`)—and loop again.
- **3 Ways to Parallelize Mining:** (1) Validate collected transactions (balance + signature), (2) compute the Merkle Tree, (3) slice the 4B Nonce search space. (*Drawback of Mining Pools:* pushes hash power back toward centralization.)
- **Governance & Challenges:** Bitcoin uses conservative `BIPs` (`Bitcoin Core`, off-chain social consensus); Ethereum uses agile `EIPs` (multiple clients, `AllCoreDevs`). Key security challenges include `51% attacks`, `SC bugs`, `Trusted oracles`, and **Quantum Computing** (`RSA / ECDSA / DSA` become insecure; `AES / SHA-2 / SHA-3` need larger key/output sizes).

<details>
<summary><strong>Chapter 1 Practice Q&amp;A (Click to expand)</strong></summary>

1. **Q: How does a blockchain prevent stealing a solved block by modifying the Coinbase address?**  
   **A:** Modifying the Coinbase address changes its hash, changing the **Merkle Root** in the **Block Header**. Because of **Hashing**, the original **Nonce** no longer satisfies the **Difficulty Target**, so the network rejects the block and forces the attacker to re-mine from scratch. Regular transactions are further protected by **Digital Signatures**.
2. **Q: What happens when a Bitcoin miner exhausts all $2^{32}$ nonces?**  
   **A:** The miner modifies 1 bit in the Block Header (adjusts `Timestamp`, drops 1 Tx, or rearranges Txs to change `Merkle Root`) and loops through the 32-bit Nonce space again.

</details>

## Chapter 2: Ecosystem, Sidechains, Digital Signatures & PKI

### 2.1 Ecosystem Applications & Sidechains

- **Slock.it** applies smart contracts to the sharing economy (smart-lock rentals with escrowed deposits). **Ripple** targets cross-border bank remittance (~1,500 TPS), and **ICOs** fundraise via `ERC-20` tokens.
- **Sidechains** are auxiliary chains connected to a Mainchain via a **Two-Way Peg** (lock coins on the Mainchain → mint equivalent tokens on the Sidechain; burn on the Sidechain → unlock on the Mainchain) and **Merged Mining** (reusing Mainchain hash power).

### 2.2 Digital Signatures & Security Services

A **Digital Signature (Signing the Digest)** hashes the **entire transaction/message body** (e.g., `Src_BA + Dest_BA + Value`, never just `Value` alone) into a fixed-length **Message Digest** $H(M)$ and encrypts it with the sender's **Private Key**. The receiver decrypts the signature using the sender's **Public Key** and verifies it matches their independently computed $H(M)$.

- **Provides:** **Authentication** (Data Origin + Data Integrity via collision-free hashing) and **Non-Repudiation**.
- **Does NOT Provide:** **Confidentiality / Privacy** (the message itself travels in plaintext unless separately encrypted).

### 2.3 Key Distribution, CAs & Identity Across BTC, ETH, and HLF

Unauthenticated public keys are vulnerable to **MITM (Man-in-the-Middle)** attacks. A **Certificate Authority (CA)** verifies identity and signs a user's public key into an **X.509 Certificate**. Crucially, **the user's private key stays local**—the CA only signs the public key, so **a compromised CA cannot decrypt encrypted conversations** and CAs do not need to remain online. Revoked certificates are published in **CRLs**.

- **Key Generation Regimes:** In permissionless **BTC / ETH**, no CA exists—users deterministically derive `Passphrase → Private Key → Public Key → BTCA / EA` locally. In permissioned **Hyperledger Fabric**, **Fabric-CA** (or a commercial CA) binds verified organizational identities to public keys via **X.509 Certificates** while private keys stay local in `SignerMSP`.
- **Bitcoin Transaction 5-Field Breakdown (`S | K_U | Value | Dest_BA | Src_BA`):** `S` is the sender's signature over the hash digest of the **entire transaction body** (never just `Value`, preventing destination tampering); `K_U` is the sender's public key so nodes verify `S` and confirm `RIPEMD160(SHA256(K_U)) == Src_BA`; followed by `Value`, `Dest_BA`, and `Src_BA`.

| Platform | Key & Address Derivation | Identity & PKI |
| :--- | :--- | :--- |
| **Bitcoin** | `BTCA = RIPEMD160(SHA256(PubKey))` + `0x00` prefix + 4B checksum → Base58Check | No CA/registration; pseudonymous |
| **Ethereum** | `32B SK → 64B PK (ECDSA) → Keccak-256 → last 20B (0x + 40 hex)` | Optional on-chain binding via **ENS** (org name/URL/X.509) |
| **Hyperledger Fabric** | Standard PKI + X.509 certificates via **Fabric-CA** or commercial CA | Strict identity via **MSP**: channel `VerifierMSP` (verify) + local `SignerMSP` (hold SK & sign) |

<details>
<summary><strong>Chapter 2 Practice Q&amp;A (Click to expand)</strong></summary>

1. **Q: Does a Digital Signature provide confidentiality? Why or why not?**  
   **A:** No. It provides **Authentication** (Data Origin + Data Integrity) and **Non-Repudiation**, but the message travels in plaintext; separate encryption is required for confidentiality.
2. **Q: If a CA is compromised, can the attacker decrypt users' encrypted messages?**  
   **A:** No. The CA signs public keys into X.509 certificates and never possesses users' private keys.

</details>

## Chapter 3: Ethereum, EVM, Gas Defense, Oracles & Storage

### 3.1 EVM & Why Smart Contracts Have NO Public/Private Keys

The **EVM (Ethereum Virtual Machine)** provides **Security** (sandboxed from host filesystem/network) and **Portability**. Smart Contracts execute deterministically across thousands of nodes and are permanently **immutable** once deployed.

| Account Type | Controls | Contents | Keys | Behavior |
| :--- | :--- | :--- | :--- | :--- |
| **EOA** | Human / Wallet | Address, Balance, Nonce | Has Public & Private Keys | Active (initiates Txs) |
| **Contract Account** | On-chain Code | Address, Balance, Code, Persistent Storage | **EA only — NO Public/Private Keys** | **Passive Agent** |

**Why does a Smart Contract have an EA but NO public/private keys?**
1. It is public code on-chain executed by all miners—it **cannot keep a secret private key** on a transparent public ledger.
2. It is a **passive agent** that cannot initiate transactions on its own (only triggered by signed EOA transactions or contract messages).
3. Under the Account-Balance model, its fixed EA lets it hold escrowed ETH and receive external function calls.

### 3.2 Oracles: Why Smart Contracts Cannot Call External APIs

Smart contracts must be **deterministic** so every mining node reaches the exact same `stateRoot`. Direct API calls (weather, stock prices) return different values at different milliseconds or time out, breaking consensus.

- **Decentralized Oracles (ChainLink):** `USER-SC` → `CHAINLINK-SC` (**Reputation**, **Order-Matching**, and **Aggregating** contracts) → multiple off-chain ChainLink nodes (`Core + External Adapter`) → External API → aggregated single deterministic value written back on-chain. **Timer Oracles** trigger deadline functions (e.g., `endVoting()`).
- **TEE (Intel SGX / Town Crier):** Runs signed oracle code inside a hardware-isolated **Enclave** (`Code Signing → Encapsulation → Attestation → Loading → Execution`) and signs external data with an attested enclave key.

```mermaid
flowchart LR
    U["USER-SC"] --> CL["CHAINLINK-SC<br/>Reputation · Order-Matching · Aggregating"]
    CL --> N1["ChainLink Node 1<br/>(Core + Adapter)"]
    CL --> N2["ChainLink Node 2<br/>(Core + Adapter)"]
    N1 --> API["External API<br/>(Weather / Price)"]
    N2 --> API
    CL -->|Single Deterministic Value| U
```

### 3.3 Full vs. Light Nodes & Eclipse Attacks

A **Full Node** (e.g., Geth) validates the full chain trustlessly at high storage cost. A **Light Node** downloads only **Block Headers** and queries Full Nodes—making it vulnerable to an **Eclipse Attack**, where malicious peers surround the Light Node, isolate it from honest Full Nodes, and feed forged data. **Mitigation:** connect to multiple independent Full Nodes/block explorers and use gossip-based partition detection.

### 3.4 Three Blockchain Storage Mechanisms & IPFS

| Mechanism | Best Fit | Key Trade-offs & Caveats |
| :--- | :--- | :--- |
| **1. IPFS** | Large files (images, PDFs, logs) when no single cloud is trusted | Content addressing (**CID**), **Merkle DAG** (`< 256 KB` blobs), **Kademlia DHT**, **BitSwap**, deduplication. **Unencrypted by default** (encrypt sensitive data first); needs **Pinning** (Filecoin adds incentives; IPNS adds mutable names). |
| **2. Cloud Storage** | Trusted cloud or enterprise private cloud needing fast ACLs | High speed & mature access control; centralized trust (pair with on-chain file hashes). |
| **3. On-chain within Tx** | Very small critical data only (e.g., **ENS** registration, CIDs/hashes) | Maximum immutability, but very expensive Gas & ledger bloat—never store large files on-chain. |

- **How IPFS Kademlia DHT Locates Content in $O(\log N)$ Hops:** Both `Peer IDs` and content `CIDs` are hashed into the same 256-bit space, with closeness measured by bitwise **XOR distance** ($\text{distance}(A, B) = A \oplus B$). Records live on the $k$ nodes closest to the key; each node maintains **K-Buckets** (dense nearby, sparse afar), halving XOR distance each round to resolve `CID → Peer ID → IP` in ~20 hops across 1M nodes before **BitSwap** fetches file blocks.

### 3.5 Gas, Infinite Loop Prevention & Gas-Efficient Coding

Unit conversions: $1\text{ ETH} = 10^{18}\text{ Wei} = 10^9\text{ Gwei}$; $1\text{ BTC} = 10^8\text{ Satoshi}$. Every EVM opcode has a fixed Gas price (`ADD/SUB = 3`, `SLOAD = 200`, `SSTORE = 5,000 / 20,000`).

```mermaid
flowchart LR
    E["1. Escrow Upfront<br/>StartGas × GasPrice"] --> L["2. EVM Opcode Loop<br/>Deduct RemainingGas"]
    L -->|Completes| S["State Updated<br/>Refund RemainingGas × GasPrice"]
    L -->|Infinite Loop / Gas=0| O["Out of Gas Exception<br/>Revert State · Miner Keeps ALL Escrowed ETH"]
    O -.-> B["Hard Ceiling: Block Gas Limit (~30M)<br/>Stops even an attacker with infinite ETH"]
```

- **Incentivizing Faster Mining:** Raise `GasPrice` (`Safe Low / Average / Fastest`). **EIP-1559:** `Burnt = Base × GasUsed`, `Txn Savings = (Max - GasPrice) × GasUsed`.
- **On-the-fly Reputation Average ($O(1)$ Gas-Efficient Formula):** Never store an array of past scores; store only the running average $\bar{S}_n$ and count $n$:

$$\bar{S}_{n+1} = \frac{\bar{S}_n \cdot n + S_{n+1}}{n + 1}, \quad n \leftarrow n + 1$$

- **4 More Gas Rules:** Use `public` variables (free auto-generated getters) or `events` instead of custom getters/storage logs; use `bytes32`/`bytes2` over `string`/arrays; avoid cross-contract calls; keep large files on IPFS.
- **Upgradable SC & ERC-20:** Use `Proxy SC → Logic SC + Data SC`. `selfdestruct(owner)` irreversibly destroys old SCs (ETH sent afterward is lost forever). **ERC-20** defines 6 functions (`totalSupply, balanceOf, transfer, approve, allowance, transferFrom`) + 2 events (`Transfer, Approval`).

<details>
<summary><strong>Chapter 3 Practice Q&amp;A (Click to expand)</strong></summary>

1. **Q: Why does a Smart Contract have an EA but no public/private keys?**  
   **A:** It is public on-chain code (cannot keep a secret private key), a passive agent (cannot initiate transactions on its own), and needs a fixed EA under Account-Balance to hold funds and receive calls.
2. **Q: How does Ethereum stop infinite loops even if an attacker has infinite ETH?**  
   **A:** Transaction-level Gas (`StartGas` escrow + Out of Gas revert where miner keeps all escrowed ETH) plus the network-level **Block Gas Limit** (~30,000,000 gas).

</details>

## Chapter 4: World State, Forks, HD Brute-Force, Consensus & DAG

### 4.1 World State, MPT Tries, ETH Nonce & Forks

- **Bitcoin (UTXO DB)** vs. **Ethereum (Account-Balance):** **Ethereum's World State is much larger** (Sep 2025: 1.4 TB vs. 687 GB) because beyond addresses and balances it also stores all Smart Contract **bytecode** and **persistent storage**.
- **Ethereum's 3 Header MPT Roots (Keccak-256, LevelDB/PebbleDB):** `stateRoot` indexes global accounts by `Keccak256(Address)` (each contract nests its own `storageRoot`, with structural sharing across blocks); both `transactionsRoot` and `receiptsRoot` are indexed by **block transaction position `RLP(txIndex)`**. **Why decouple them?** Separating raw inputs (`transactionsRoot`) from execution outputs (`receiptsRoot`: status `1/0`, cumulative Gas, `Events`, Bloom Filter) keeps transaction commitments clean like Bitcoin and lets light clients verify Tx outcomes or emitted events **without re-running the EVM**.
- **ETH Account 6 Fields & Transaction Nonce:** `Address`, `Balance`, `Nonce`, `Storage Root`, `Code Hash`, `Account State`. Ethereum's **Transaction Nonce** is a strictly sequential per-account counter starting at `0` (EOA: outbound Tx count; SC: deployed child-contract count—distinct from BTC's 32-bit PoW Nonce). If `state.nonce = 5`: `tx.nonce == 5` executes and increments to `6` (even on revert/Out of Gas); `< 5` is **rejected** to stop **Replay Attacks**; `> 5` **queues in the Mempool** until prior nonces confirm; re-submitting with the **same `nonce` and higher `GasPrice`** speeds up or cancels a stuck transaction.
- **Mempool & Invalid Txs:** Invalid/malformed Txs *"never break the surface of the network"* (rejected at the first node). Mempool drops low-fee Txs when full and expires unconfirmed Txs after ~2 weeks.
- **Forks & Confirmations:** Temporary forks resolve via the **Longest Chain Rule** (BTC **Orphans** earn no reward and return valid Txs to Mempool; ETH **Uncles/Ommers** earn diminishing rewards within 7 blocks). A **Soft Fork** tightens rules (e.g., 1 MB → 0.5 MB), so new blocks stay valid under old rules and old nodes accept them (SegWit/Taproot). A **Hard Fork** relaxes/changes rules (e.g., 1 MB → 2 MB), causing old nodes to **reject** 1.5 MB new blocks as invalid and permanently split the chain (ETH/ETC, BTC/BCH). **Confirmations** prevent double-spending and chain reorgs because an attacker with `< 50%` hashpower faces an exponentially shrinking probability of outpacing the honest network across each additional block (~6 confirmations in BTC).

### 4.2 HD Wallet Derivation Pipeline & Passphrase Brute-Force

Because Bitcoin's UTXO model encourages a fresh address per payment for privacy, an **HD Wallet** lets users back up a single **12-word Mnemonic (Passphrase)** once and deterministically derive unlimited child keys: `12-word Mnemonic` → `Master Private Key (xprv)` → append `Counter (+1, +2, +3...)` & hash → `Child Private Keys` → `ECDSA Public Keys` → `BTCA / EA`.

Can you brute-force an HD Wallet passphrase knowing someone's Public Key / BTCA? **Yes, theoretically (though computationally infeasible due to ~$2^{128}$ entropy)**, via the exact same forward **Guess → Add Counter & Hash → Derive → Compare** loop as hashed password cracking:

```mermaid
flowchart LR
    G["1. Guess Candidate<br/>Passphrase (Seed)"] --> H["2. Add Counter (+1,+2...)<br/>& Hash → Private Key"]
    H --> D["3. Derive Public Key<br/>& BTCA / EA"]
    D --> C{"4. Match Known<br/>PubKey / Addr?"}
    C -->|Yes| F["Passphrase Recovered!"]
    C -->|No| G
```

*(Hard Wallets like Ledger/Trezor keep private keys offline inside dedicated hardware; Soft Wallets store keys on internet-connected devices.)*

### 4.3 All 8 Consensus Algorithms Compared (with pBFT & Raft Deep Dive)

| Algorithm | Core Mechanism | Key Pros & Cons |
| :--- | :--- | :--- |
| **PoW** | 32-bit Nonce cryptographic puzzle; longest chain + 51% | High decentralization/security (BTC); huge energy, mining pool centralization |
| **PoS** | Lock stake (ETH: **32 ETH**, 12s slot, `≥ 128` committee, `2/3` attest); `Slashing` via `whistleblower` | Energy-efficient & faster; full decentralization not possible |
| **DPoS** | Token holders vote/delegate a small set of block producers (EOS) | Very high TPS (~3,000); more centralized |
| **PoB** | Burn coins to unspendable **eater addresses** (no private key) to earn mining chance. **4 ways on a new BC:** External Tokens (BTC/ETH), Pre-Minted Airdrops, Scheduled Mint-and-Burn, Hybrid PoB + PoS | Avoids PoW energy waste & increases scarcity; destroys asset value |
| **PoA** | Stake = real **identity + reputation**; **Non-consecutive Round-Robin (RR)**; voting adds/removes validators | Fast, low energy; centralized identity governance |
| **PoET** | **Intel SGX / TEE** random wait-time lottery; first to wake commits | Low energy, fair; requires special SGX hardware |
| **pBFT** | Pre-agreed **membership list**; RR leader + 3-phase voting (`Pre-Prepare → Prepare → Commit`); tolerates `< 1/3` malicious (**BFT**) | Low latency, **instant finality (no forks)**; **$O(n^2)$ poor scaling** & **Sybil attacks** |
| **Raft** | Leader elected for **period $T$** mining many blocks; $O(n)$ log replication with `51%` majority; `Follower → Candidate → Leader` | Much lower communication than pBFT (HLF default); **CFT only** (not BFT) |

- **Why pBFT requires two $O(n^2)$ all-to-all rounds:** After `Pre-Prepare`, the `Prepare` round lets every node cross-check with every other node (`> 2/3` match) to catch an equivocating leader; the `Commit` round confirms `> 2/3` are ready to persist, delivering **Instant Finality** (faulty leaders are swapped via **View Change**).
- **Why Raft is far lighter:** Assumes honest nodes (CFT only). Followers monitor leader **Heartbeats** using randomized election timeouts, become `Candidate` on timeout, win with **51% majority** to serve for period $T$, and replicate logs one-way (`Leader → Followers`, $O(n)$).

### 4.4 Scalability, Why Sharding Needs Heavy State & 4 DLT Architectures

- **TPS Benchmarks:** BTC `4.5–7`, ETH `14–20`, BCH `61`, Cardano `257`, Ripple/IOTA `1,500`, EOS `3,000`, HLF `1,000–3,500` vs. Visa `4,000–24,000+` TPS.
- **6 Class Scaling Methods:** (1) Decrease block time, (2) Increase block size, (3) Change consensus (`PoS/DPoS/pBFT/Raft`), (4) Off-chain / Layer 2 & Sidechains (`Plasma, Arbitrum, zkSync, Polygon`), (5) **Sharding**, (6) Parallel Tx / **DAG**.
- **Sharding & Why Nodes Still Need Massive State:** Nodes are partitioned into $K$ shards, Txs are routed via a **Modulo Function**, shards execute in parallel, and a **Beacon Chain** aggregates state roots and rotates validators. Nodes still require heavy/full state in current designs because: (1) many designs shard transaction execution without full state sharding; (2) frequent **Validator Reshuffling** (preventing single-shard takeover) requires nodes to cache broad state to validate newly assigned shards immediately; (3) cross-shard SCs depend on cross-shard state/receipt proofs; (4) data availability protection. **3 Drawbacks:** heavy cross-shard SC communication overhead, heavy storage per node, and smaller shards being more vulnerable to DDoS/Sybil attacks.
- **DLT 4-Architecture Panorama (DLT is the umbrella):**

| DLT Type | Structure & Mechanism | Trade-offs & Example |
| :--- | :--- | :--- |
| **Blockchain** | Single linear chain of blocks; global consensus ordering | High security, deterministic; low TPS (BTC, ETH, HLF) |
| **DAG** | **No blocks, no mining**; each new Tx picks 2 unconfirmed **Tips** (MCMC), validates them, runs lightweight anti-spam PoW, attaches dual parent hashes; confirmed via **Cumulative Approvals** | Parallel high TPS (~1,500), low/zero fees; moderate security (weak under low traffic), non-deterministic (IOTA / Tangle) |
| **Block Lattice** | **One Account-Chain per user**; transfers split into async `Send` and `Receive` blocks; voting only on conflicts | Instant async confirmation, zero fees; hard for global SCs (Nano) |
| **DHT** | No global ledger; local signed Source Chains publish shared data to a **DHT** ($O(\log N)$ XOR routing) validated by $k$ nearest neighbors | Near-infinite horizontal scaling, low energy; no global total ordering (Holochain; IPFS routing) |

<details>
<summary><strong>Chapter 4 Practice Q&amp;A (Click to expand)</strong></summary>

1. **Q: Compare pBFT and Raft.**  
   **A:** pBFT rotates leaders per block (RR), needs `> 2/3` agreement, tolerates `< 1/3` malicious Byzantine nodes, and achieves instant finality, but suffers $O(n^2)$ communication and Sybil vulnerability. Raft elects one leader for period $T$ to mine many blocks, requires only `51%` majority (low communication), but is only Crash Fault Tolerant (CFT).
2. **Q: Which has a larger World State, Bitcoin or Ethereum, and why?**  
   **A:** Ethereum, because beyond addresses and balances it must store all Smart Contract bytecode and persistent storage states.

</details>

## Chapter 5: Private Blockchains — Quorum, Besu & Hyperledger Fabric

### 5.1 Quorum & Hyperledger Besu

- **Quorum** forks Geth with permissioning, `privateFor` privacy, voting consensus (`QuorumChain / Raft / IBFT`), ~300 TPS, and `gasPrice = 0`. It uses a **Split State Patricia Trie** (`Public State` + `Private State`) and **Constellation / Tessera** (`Transaction Manager` + `Crypto Enclave`) for hybrid encryption:
  $$\text{Private For: } P_A, P_B \;\big|\; E_K(Tx) \;\big|\; H(E_K(Tx)) \;\big|\; E_{P_A}(K) \;\big|\; E_{P_B}(K)$$
  Only $H(E_K(Tx))$ is stored on the public ledger; only A and B hold the private keys to decrypt symmetric key $K$ and execute $Tx$ in their local Private State.
- **Quorum's 4 Shortcomings (motivating HLF):** (1) All nodes still receive Tx broadcasts (no channel isolation), (2) no built-in organization identity/registration, (3) no dedicated time-ordering service, (4) no endorsement/ordering/commitment policy enforcement.
- **Hyperledger Besu:** Java Apache 2.0 client (`RocksDB`, `PoA/PoW/IBFT`) using **Orion** (`Privacy Groups`) and **EthSigner** (external key enclave).

### 5.2 Hyperledger Fabric (HLF) — 5 Core Entities & Channel Isolation

1. **Private Channel:** Logical private subnet isolating transactions and ledgers across **5 layers**—(1) separate ledger & World State per Channel, (2) Channel Configuration Genesis Block defining authorized orgs & endorsement policies, (3) channel-scoped `VerifierMSP` access gate, (4) per-Channel Orderer block cutting & scoped Gossip (non-members never even receive broadcasts), and (5) per-Channel Chaincode deployment.
2. **MSP (Membership Service Provider):** PKI/X.509 identity registration and access control (`Fabric-CA` or commercial CA), split into channel-level `VerifierMSP` (signature verification, CRLs) and local `SignerMSP` (holds private key `SK` to sign).
3. **Endorser (Endorsing Peer):** Simulates **Chaincode** (HLF smart contract), validates proposals, and signs endorsements (e.g., `2/3` policy).
4. **Orderer (Ordering Peer):** Multiple Orderer nodes form the Ordering Service and **run Raft internally among themselves** (1 elected **Raft Leader** orders Txs and cuts blocks; remaining Orderers act as **Raft Followers** replicating logs for CFT), rotating periodically.
5. **Committer (Committing Peer):** Organizational Peer nodes (**not Raft Followers—they do not participate in Raft elections**) that independently verify endorsement policies and read/write-set conflicts (MVCC) before chaining approved blocks into their local ledger.

```mermaid
flowchart LR
    MSP["MSP + Fabric-CA<br/>(VerifierMSP & SignerMSP)"] -.-> CH
    subgraph CH["Private Channel (e.g., Ch1)"]
        C["Client App<br/>(Signs Proposal)"] --> E["1. Endorsers<br/>Simulate Chaincode · 2/3 Policy"]
        E --> O["2. Orderer (Raft)<br/>Order Txs & Build Block"]
        O --> CM["3. Committers<br/>Validate & Chain into Ledger"]
    end
```

<details>
<summary><strong>Chapter 5 Practice Q&amp;A (Click to expand)</strong></summary>

1. **Q: Name the 5 core entities of Hyperledger Fabric and their roles.**  
   **A:** **Private Channel** (isolated private subnet), **MSP** (PKI/X.509 org registration & auth), **Endorser** (simulates Chaincode & endorses per policy), **Orderer** (Raft-rotated block builder/orderer), **Committer** (validates & chains approved blocks into the ledger).

</details>

## Chapter 6: Smart Contract Sequence Diagrams

### 6.1 Voting Smart Contract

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

### 6.2 Auctioning Smart Contract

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

### 6.3 Escrow Trading (Selling a Chair)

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
    Note over SC,Arb: Dispute fallback handled by Arbitrator
```

### 6.4 Smart Lock Rental (Confidential & Verifiable PIN)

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
    Note over Lock: Generate PIN<br/>C = E_pubKey(PIN) (Confidentiality)<br/>MD = H(PIN) (Integrity)
    Lock->>SC: Submit (C, MD)
    SC-->>Guest: Broadcast: PIN w/ C + MD
    Note over Guest: PIN = D_privKey(C)<br/>Verify H(PIN) == MD
    Guest->>SC: Confirm "PIN OK"
    Note over SC,Judge: Disputes resolved via Judge / Timer Oracle
```
