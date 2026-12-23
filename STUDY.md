# 14 天，从指挥 AI 到交付售后助手

[开始学习，记录进度](https://jasperguwp.github.io/ai-interview-guide/#plan) · [图解 PDF 第 79 页](https://jasperguwp.github.io/ai-interview-guide/AI-interview.pdf#page=79) · [全部题解](QUESTIONS.md)

主线是一张售后工单。先设计只读助手，能查证据、写草稿、说明下一步。发送和补发由人工决定。用纸笔就能推演，愿意写代码时再选熟悉的语言实现。

> 模拟制度：运输超时满 24 小时可申请核查，定制品必须转人工。A17 是普通品，B09 是定制品，两单都超时 25 小时，均无补发回执。测试时再加一单普通品 C03，只超时 23 小时。

每天保留一份产物，闭卷说出结论、证据和限制。第 7 天用交接卡请人复现，第 14 天讲一次 90 秒项目。旧题选一道补弱即可，明天先复述昨天卡住的一句。

## B 站课程选集

每天选一段看，长课可分次学。李沐的视频来自「跟李沐学AI」，Karpathy 和吴恩达为社区字幕版。部分原课需登录。练习为本书自拟，未实测的结果标为推演。

**按讲师打开**　[李沐](https://jasperguwp.github.io/ai-interview-guide/#bili-li) · [Karpathy](https://jasperguwp.github.io/ai-interview-guide/#bili-karpathy) · [吴恩达](https://jasperguwp.github.io/ai-interview-guide/#bili-ng)

| 课程 | B 站上传者 | 选集 | 练习 |
|---|---|---|---|
| 李沐 · [动手学深度学习 v2](https://courses.d2l.ai/zh-v2/) | 跟李沐学AI | [B 站 · 07 自动求导](https://www.bilibili.com/video/BV1KA411N7Px/?p=1) | [第 3 天](https://jasperguwp.github.io/ai-interview-guide/#day3) |
| 李沐 · [动手学深度学习 v2](https://courses.d2l.ai/zh-v2/) | 跟李沐学AI | [B 站 · 65 注意力分数](https://www.bilibili.com/video/BV1Tb4y167rb/?p=1) | [第 4 天](https://jasperguwp.github.io/ai-interview-guide/#day4) |
| 李沐 · [动手学深度学习 v2](https://courses.d2l.ai/zh-v2/) | 跟李沐学AI | [B 站 · 李沐 · 模型选择](https://www.bilibili.com/video/BV1kX4y1g7jp/?p=1) · [B 站 · 李沐 · 过拟合](https://www.bilibili.com/video/BV1kX4y1g7jp/?p=2) | [第 6 天](https://jasperguwp.github.io/ai-interview-guide/#day6) |
| 李沐 · [论文精读](https://github.com/mli/paper-reading/blob/main/README.md) | 跟李沐学AI | [B 站 · Transformer 精读](https://www.bilibili.com/video/BV1pu411o7BE/) | [第 4 天](https://jasperguwp.github.io/ai-interview-guide/#day4) |
| 李沐 · [论文精读](https://github.com/mli/paper-reading/blob/main/README.md) | 跟李沐学AI | [B 站 · GPT 精读](https://www.bilibili.com/video/BV1AF411b7xQ/) | [第 5 天](https://jasperguwp.github.io/ai-interview-guide/#day5) |
| 李沐 · [论文精读](https://github.com/mli/paper-reading/blob/main/README.md) | 跟李沐学AI | [B 站 · Codex 论文精读](https://www.bilibili.com/video/BV1iY41137Zi/) | [第 13 天](https://jasperguwp.github.io/ai-interview-guide/#day13) |
| Karpathy · [How I use LLMs](https://www.youtube.com/watch?v=EWvNQjAaOHw) | AlphaSu的科技频道 | [B 站 · 我如何使用大模型](https://www.bilibili.com/video/BV1L2XSYgEoH/) | [第 7 天](https://jasperguwp.github.io/ai-interview-guide/#day7) |
| Karpathy · [Neural Networks: Zero to Hero](https://github.com/karpathy/nn-zero-to-hero/blob/master/README.md) | 常青藤中英字幕课程 | [B 站 · P9 GPT 分词器](https://www.bilibili.com/video/BV1mqrTBvEaf/?p=9) | [第 2 天](https://jasperguwp.github.io/ai-interview-guide/#day2) |
| Karpathy · [Neural Networks: Zero to Hero](https://github.com/karpathy/nn-zero-to-hero/blob/master/README.md) | 常青藤中英字幕课程 | [B 站 · P1 反向传播](https://www.bilibili.com/video/BV1mqrTBvEaf/?p=1) | [第 3 天](https://jasperguwp.github.io/ai-interview-guide/#day3) |
| Karpathy · [Neural Networks: Zero to Hero](https://github.com/karpathy/nn-zero-to-hero/blob/master/README.md) | 常青藤中英字幕课程 | [B 站 · P7 从零写 GPT](https://www.bilibili.com/video/BV1mqrTBvEaf/?p=7) | [第 5 天](https://jasperguwp.github.io/ai-interview-guide/#day5) |
| 吴恩达 · [提示词工程](https://www.deeplearning.ai/courses/chatgpt-prompt-eng) | AI脉动 | [B 站 P2 · 提示指引](https://www.bilibili.com/video/BV1Hu4y1Q7B4/) · [B 站 P3 · 迭代](https://www.bilibili.com/video/BV1i14y1k7jr/) | [第 1 天](https://jasperguwp.github.io/ai-interview-guide/#day1) |
| 吴恩达 · [机器学习 2022](https://www.deeplearning.ai/specializations/machine-learning) | Ch0s1nz | [B 站 P37 · 吴恩达讲过拟合](https://www.bilibili.com/video/BV19B4y1W76i/?p=37) | [第 6 天](https://jasperguwp.github.io/ai-interview-guide/#day6) |
| 吴恩达 · [Agentic AI](https://www.deeplearning.ai/courses/agentic-ai) | 通用人工智障 | [B 站 P6 · 任务分解](https://www.bilibili.com/video/BV1LK47z4EHU/?p=6) | [第 8 天](https://jasperguwp.github.io/ai-interview-guide/#day8) |
| 吴恩达 · [Agentic AI](https://www.deeplearning.ai/courses/agentic-ai) | 通用人工智障 | [B 站 P13 · 外部反馈](https://www.bilibili.com/video/BV1LK47z4EHU/?p=13) | [第 9 天](https://jasperguwp.github.io/ai-interview-guide/#day9) |
| 吴恩达 · [Agentic AI](https://www.deeplearning.ai/courses/agentic-ai) | 通用人工智障 | [B 站 P15 · 创建工具](https://www.bilibili.com/video/BV1LK47z4EHU/?p=15) | [第 10 天](https://jasperguwp.github.io/ai-interview-guide/#day10) |
| 吴恩达 · [Agentic AI](https://www.deeplearning.ai/courses/agentic-ai) | 通用人工智障 | [B 站 P20 · 错误分析](https://www.bilibili.com/video/BV1LK47z4EHU/?p=20) · [B 站 P22 · 组件评估](https://www.bilibili.com/video/BV1LK47z4EHU/?p=22) | [第 12 天](https://jasperguwp.github.io/ai-interview-guide/#day12) |
| 吴恩达 · [Agentic AI](https://www.deeplearning.ai/courses/agentic-ai) | 通用人工智障 | [B 站 P24 · 成本与延迟](https://www.bilibili.com/video/BV1LK47z4EHU/?p=24) | [第 14 天](https://jasperguwp.github.io/ai-interview-guide/#day14) |

## 第一周 · 模型与验证

### [第 1 天　把一句要求写成验收单](https://jasperguwp.github.io/ai-interview-guide/#day1)

目标 → 输入 → 边界 → 验收

**选读 10 分钟**　吴恩达与 Isa Fulford　看提示词指引与迭代两节。留意讲师如何通过观察输出再补约束，别照搬示例里的产品文案。

[提示词工程原课](https://www.deeplearning.ai/courses/chatgpt-prompt-eng) · [B 站 P2 · 提示指引](https://www.bilibili.com/video/BV1Hu4y1Q7B4/) · [B 站 P3 · 迭代](https://www.bilibili.com/video/BV1i14y1k7jr/) · [中文实操](https://github.com/datawhalechina/llm-cookbook/blob/main/docs/C1/3.%20%E8%BF%AD%E4%BB%A3%E4%BC%98%E5%8C%96%20Iterative.md)

**动手 20 分钟**　写 A 版“帮我回复客户”，再写 B 版，给出订单状态、回复格式和禁止承诺的事项。拿 A17、B09 各试一次，只改一处约束并记录差异。

> 验收　一张前后对照表。A17 允许核查，B09 不能承诺补发。没有调用模型时把预测和实测分栏。

**口述 10 分钟**　[Q113](https://jasperguwp.github.io/ai-interview-guide/#q113) 第一次让 AI 写售后助手，你会怎样拆提示词？　关联题 [Q01](https://jasperguwp.github.io/ai-interview-guide/#q1) · [Q02](https://jasperguwp.github.io/ai-interview-guide/#q2) · [Q34](https://jasperguwp.github.io/ai-interview-guide/#q34)

<details><summary>答完再看速记和追问</summary>

先说什么算答错，再让它写。

追问　为什么不直接塞十个例子？

</details>

### [第 2 天　算清模型到底读了多少](https://jasperguwp.github.io/ai-interview-guide/#day2)

转成字节 → 找频繁对 → 合并 → 反向解码

**选读 10 分钟**　Karpathy　原课第 8 讲对应 B 站 P9。先看 BPE 怎样合并常见字节对，再去 minbpe 对照 train 和 encode，找出训练和使用规则的区别。

[B 站 · P9 GPT 分词器](https://www.bilibili.com/video/BV1mqrTBvEaf/?p=9) · [minbpe 源码](https://github.com/karpathy/minbpe/blob/master/minbpe/basic.py) · [原课第 8 讲](https://github.com/karpathy/nn-zero-to-hero/blob/master/README.md)

**动手 20 分钟**　手算 abab 在只允许一次合并时会怎样。再让 AI 把一张工单分别写成短字段和冗长 JSON，标出哪些字段能删，哪些必须保留。

> 验收　写出 4 个初始字节如何变成 2 个 token。把真实模型的用量标为待测，保留订单号、状态与证据来源。

**口述 10 分钟**　[Q114](https://jasperguwp.github.io/ai-interview-guide/#q114) BPE 为什么能把同样长的两段话切成不同数量的 token？　关联题 [Q37](https://jasperguwp.github.io/ai-interview-guide/#q37) · [Q38](https://jasperguwp.github.io/ai-interview-guide/#q38) · [Q86](https://jasperguwp.github.io/ai-interview-guide/#q86)

<details><summary>答完再看速记和追问</summary>

常一起出现的片段可以用一个编号表示。

追问　合并次数越多，系统就越好吗？

</details>

### [第 3 天　读懂训练和推理的区别](https://jasperguwp.github.io/ai-interview-guide/#day3)

算输出 → 算误差 → 反向传播 → 更新参数

**选读 10 分钟**　李沐、Karpathy　先看李沐的自动求导，或选 micrograd 里乘法的例子。找到 backward 累加梯度的代码，想想算出梯度后谁来修改参数。

[B 站 · 07 自动求导](https://www.bilibili.com/video/BV1KA411N7Px/?p=1) · [B 站 · P1 反向传播](https://www.bilibili.com/video/BV1mqrTBvEaf/?p=1) · [micrograd 源码](https://github.com/karpathy/micrograd/blob/master/micrograd/engine.py) · [原课第 1 讲](https://github.com/karpathy/nn-zero-to-hero/blob/master/README.md)

**动手 20 分钟**　设预测等待时间为 2w，目标为 6，初始 w＝2，损失为 (2w−6)²。手算损失和梯度，用学习率 0.1 更新一次，再检查损失。

> 验收　一行计算和一句解释。损失 4，梯度 −8，新 w 为 2.8，新损失约 0.16。解释为什么客服点一次差评不等于模型已经更新。

**口述 10 分钟**　[Q115](https://jasperguwp.github.io/ai-interview-guide/#q115) 模型回答错了，我纠正它一次，它真的学会了吗？　关联题 [Q39](https://jasperguwp.github.io/ai-interview-guide/#q39) · [Q41](https://jasperguwp.github.io/ai-interview-guide/#q41) · [Q73](https://jasperguwp.github.io/ai-interview-guide/#q73)

<details><summary>答完再看速记和追问</summary>

当前对话能改口，权重有没有变要另查。

追问　反向传播本身会更新参数吗？

</details>

### [第 4 天　看懂注意力在查什么](https://jasperguwp.github.io/ai-interview-guide/#day4)

提出查询 → 计算匹配 → 归一化 → 加权汇总

**选读 10 分钟**　李沐与《动手学深度学习》作者团队　先看「注意力分数」的前 10 分钟，弄清匹配分数如何变成权重。想继续看再打开 Transformer 精读，对照论文中的注意力公式。

[B 站 · 65 注意力分数](https://www.bilibili.com/video/BV1Tb4y167rb/?p=1) · [B 站 · Transformer 精读](https://www.bilibili.com/video/BV1pu411o7BE/) · [Transformer 块](https://zh.d2l.ai/chapter_transformers/transformer-block.html) · [论文目录](https://github.com/mli/paper-reading/blob/main/README.md)

**动手 20 分钟**　画三列，左边写“这笔订单能补发吗”，中间放订单、政策和无关广告，右边写每份资料提供的信息。再用两项分数 0 与 ln 3 算权重。

> 验收　一张 Q、K、V 图。算出 25% 和 75%，并说明这个检索类比无法代替权限校验。

**口述 10 分钟**　[Q116](https://jasperguwp.github.io/ai-interview-guide/#q116) 用大白话解释 Query、Key、Value 各干什么？　关联题 [Q37](https://jasperguwp.github.io/ai-interview-guide/#q37) · [Q38](https://jasperguwp.github.io/ai-interview-guide/#q38) · [Q74](https://jasperguwp.github.io/ai-interview-guide/#q74)

<details><summary>答完再看速记和追问</summary>

拿什么去找、凭什么匹配、找到了取什么。

追问　权重最高的片段一定是真的吗？

</details>

### [第 5 天　追踪 GPT 的下一步](https://jasperguwp.github.io/ai-interview-guide/#day5)

读上下文 → 取末位分数 → 筛选候选 → 采样追加

**选读 10 分钟**　Karpathy、李沐　选看 P7 中逐步生成文本的演示，再读 nanoGPT 的 generate，圈出最后位置、温度、top-k 和追加 token。想了解模型演变可选看李沐的 GPT 精读。

[B 站 · P7 从零写 GPT](https://www.bilibili.com/video/BV1mqrTBvEaf/?p=7) · [B 站 · GPT 精读](https://www.bilibili.com/video/BV1AF411b7xQ/) · [nanoGPT 源码](https://github.com/karpathy/nanoGPT/blob/master/model.py) · [原课第 7 讲](https://github.com/karpathy/nn-zero-to-hero/blob/master/README.md)

**动手 20 分钟**　用三个候选词做一次纸上实验。令未归一化分数为 3、2、1，设 top-k 为 2。将温度从 1 调到 0.5，比较首位和次位的概率比。

> 验收　首位对次位的概率比从 e 变成 e²。最后写一句“即使两个候选都错，采样仍会选一个”。

**口述 10 分钟**　[Q117](https://jasperguwp.github.io/ai-interview-guide/#q117) 模型为什么逐字显示？调低温度就更真实吗？　关联题 [Q56](https://jasperguwp.github.io/ai-interview-guide/#q56) · [Q74](https://jasperguwp.github.io/ai-interview-guide/#q74) · [Q85](https://jasperguwp.github.io/ai-interview-guide/#q85)

<details><summary>答完再看速记和追问</summary>

它逐步生成 token，温度影响选择。

追问　前端收到的一段就是一个 token 吗？

</details>

### [第 6 天　让测试集经得起追问](https://jasperguwp.github.io/ai-interview-guide/#day6)

划分数据 → 开发调试 → 锁定版本 → 盲测

**选读 10 分钟**　李沐等、吴恩达　先看李沐的模型选择，画出验证集和测试集的分工。过拟合部分任选李沐或吴恩达的一节，想想反复改提示词会怎样影响成绩。

[B 站 · 李沐 · 模型选择](https://www.bilibili.com/video/BV1kX4y1g7jp/?p=1) · [B 站 · 李沐 · 过拟合](https://www.bilibili.com/video/BV1kX4y1g7jp/?p=2) · [泛化](https://zh.d2l.ai/chapter_linear-regression/generalization.html) · [B 站 P37 · 吴恩达讲过拟合](https://www.bilibili.com/video/BV19B4y1W76i/?p=37) · [教材仓库](https://github.com/d2l-ai/d2l-zh/blob/master/README.md) · [机器学习原课](https://www.deeplearning.ai/specializations/machine-learning)

**动手 20 分钟**　构造 12 张模拟工单。按原始订单分为 6 张开发、3 张选版、3 张保留题。若同一订单有改写，把它们放在同一组。

> 验收　交一张分组表。保留组在定版前不看答案。12 张只能演示流程，不能用来保证真实正确率。

**口述 10 分钟**　[Q118](https://jasperguwp.github.io/ai-interview-guide/#q118) 没训练模型，只改提示词，也会过拟合吗？　关联题 [Q39](https://jasperguwp.github.io/ai-interview-guide/#q39) · [Q49](https://jasperguwp.github.io/ai-interview-guide/#q49) · [Q79](https://jasperguwp.github.io/ai-interview-guide/#q79)

<details><summary>答完再看速记和追问</summary>

会。人反复改提示，也会把测试答案带进去。

追问　看过保留组后又改了提示呢？

</details>

### [第 7 天　第一周验收：压缩交接材料](https://jasperguwp.github.io/ai-interview-guide/#day7)

保留约束 → 收集证据 → 压缩历史 → 回放任务

**选读 10 分钟**　Karpathy、Datawhale　看 Karpathy 演示如何使用大模型，关注哪些资料需要放进当前会话。对照 Hello Agents 第九章 ContextBuilder 和结构化笔记，区分必带信息和按需查询的信息。

[B 站 · 我如何使用大模型](https://www.bilibili.com/video/BV1L2XSYgEoH/) · [上下文工程](https://github.com/datawhalechina/hello-agents/blob/main/docs/chapter9/%E7%AC%AC%E4%B9%9D%E7%AB%A0%20%E4%B8%8A%E4%B8%8B%E6%96%87%E5%B7%A5%E7%A8%8B.md) · [Hello Agents](https://github.com/datawhalechina/hello-agents/blob/main/README.md)

**动手 20 分钟**　把前六天的产物压成一张交接卡。只留目标、禁止动作、证据位置、未决问题和复现步骤。开一个新会话，或请同伴只读卡片处理 B09。

> 验收　保留一张交接卡与一次独立回放。接手者能说清为什么不能承诺补发，并知道下一步查哪里。

**口述 10 分钟**　[Q119](https://jasperguwp.github.io/ai-interview-guide/#q119) 长任务换了一个 Agent，交接摘要最容易漏什么？　关联题 [Q05](https://jasperguwp.github.io/ai-interview-guide/#q5) · [Q06](https://jasperguwp.github.io/ai-interview-guide/#q6) · [Q36](https://jasperguwp.github.io/ai-interview-guide/#q36)

<details><summary>答完再看速记和追问</summary>

最危险的是把未确认的猜测写成事实。

追问　上下文不够，先删什么？

</details>

## 第二周 · Agent 与交付

### [第 8 天　给 Agent 划自主范围](https://jasperguwp.github.io/ai-interview-guide/#day8)

拆任务 → 定读写 → 分配决策 → 设置出口

**选读 10 分钟**　吴恩达、Datawhale　看 Agentic AI 第 1.6 节任务分解，对照 Hello Agents 第四章的 ReAct 和先规划再执行。

[B 站 P6 · 任务分解](https://www.bilibili.com/video/BV1LK47z4EHU/?p=6) · [经典范式](https://github.com/datawhalechina/hello-agents/blob/main/docs/chapter4/%E7%AC%AC%E5%9B%9B%E7%AB%A0%20%E6%99%BA%E8%83%BD%E4%BD%93%E7%BB%8F%E5%85%B8%E8%8C%83%E5%BC%8F%E6%9E%84%E5%BB%BA.md) · [原课](https://www.deeplearning.ai/courses/agentic-ai)

**动手 20 分钟**　把工单流程画成六步。标出哪些由代码固定，哪些能由模型选择，哪些要交人处理。让“订单号缺失”的请求走一遍。

> 验收　交一张有分支的流程图。缺编号时先追问，证据冲突时交人工，没有一条分支能直接创建补发单。

**口述 10 分钟**　[Q120](https://jasperguwp.github.io/ai-interview-guide/#q120) 一个客服 Agent 该有多少自主权？　关联题 [Q53](https://jasperguwp.github.io/ai-interview-guide/#q53) · [Q54](https://jasperguwp.github.io/ai-interview-guide/#q54) · [Q59](https://jasperguwp.github.io/ai-interview-guide/#q59)

<details><summary>答完再看速记和追问</summary>

看哪一步有反馈，哪一步做错了难挽回。

追问　只允许固定顺序会怎样？

</details>

### [第 9 天　设计一次有用的自检](https://jasperguwp.github.io/ai-interview-guide/#day9)

生成初稿 → 找外部证据 → 定点修改 → 比较差异

**选读 10 分钟**　吴恩达、Datawhale　看 Agentic AI 第 2.5 节外部反馈，再对照 Hello Agents 第 4.4 节 Reflection。

[B 站 P13 · 外部反馈](https://www.bilibili.com/video/BV1LK47z4EHU/?p=13) · [反思模式](https://github.com/datawhalechina/hello-agents/blob/main/docs/chapter4/%E7%AC%AC%E5%9B%9B%E7%AB%A0%20%E6%99%BA%E8%83%BD%E4%BD%93%E7%BB%8F%E5%85%B8%E8%8C%83%E5%BC%8F%E6%9E%84%E5%BB%BA.md) · [原课](https://www.deeplearning.ai/courses/agentic-ai)

**动手 20 分钟**　准备一份故意写错的草稿“您已获得补发”。先让 AI 只检查文风，再给它业务回执和政策逐句核对。把两轮改动分成措辞变化与事实修正。

> 验收　指出哪句话缺证据，给出修正后的草稿和来源。若没有模型，可手写两种审查结果并标记为推演。

**口述 10 分钟**　[Q121](https://jasperguwp.github.io/ai-interview-guide/#q121) 让模型自己反思一遍，就能减少幻觉吗？　关联题 [Q14](https://jasperguwp.github.io/ai-interview-guide/#q14) · [Q39](https://jasperguwp.github.io/ai-interview-guide/#q39) · [Q81](https://jasperguwp.github.io/ai-interview-guide/#q81)

<details><summary>答完再看速记和追问</summary>

能发现一些矛盾，但还缺一把外部尺子。

追问　什么时候不值得加自检？

</details>

### [第 10 天　给工具设计错误语义](https://jasperguwp.github.io/ai-interview-guide/#day10)

校验参数 → 检查身份 → 调用服务 → 解释回执

**选读 10 分钟**　吴恩达、Datawhale　看 Agentic AI 第 3.2 节创建工具，再读 Hello Agents 第 12.2 节中工具调用评估的思路。

[B 站 P15 · 创建工具](https://www.bilibili.com/video/BV1LK47z4EHU/?p=15) · [工具评测](https://github.com/datawhalechina/hello-agents/blob/main/docs/chapter12/%E7%AC%AC%E5%8D%81%E4%BA%8C%E7%AB%A0%20%E6%99%BA%E8%83%BD%E4%BD%93%E6%80%A7%E8%83%BD%E8%AF%84%E4%BC%B0.md) · [原课](https://www.deeplearning.ai/courses/agentic-ai)

**动手 20 分钟**　为查询订单写四个返回样本。分别表示成功、无权、没有此单和超时。为每个结果写允许的下一个动作，额外加一条跨租户请求。

> 验收　一张五行契约表。越权没有返回订单内容，超时不能被解释成订单不存在，模型也不能自选租户。

**口述 10 分钟**　[Q122](https://jasperguwp.github.io/ai-interview-guide/#q122) Agent 选对工具、传对参数，为什么任务还是失败？　关联题 [Q21](https://jasperguwp.github.io/ai-interview-guide/#q21) · [Q55](https://jasperguwp.github.io/ai-interview-guide/#q55) · [Q64](https://jasperguwp.github.io/ai-interview-guide/#q64)

<details><summary>答完再看速记和追问</summary>

工具调用正确只是中间结果。

追问　如何测试不应该调用工具的场景？

</details>

### [第 11 天　检索时保住例外条款](https://jasperguwp.github.io/ai-interview-guide/#day11)

确定版本 → 找主条款 → 补齐例外 → 核对引用

**选读 10 分钟**　Datawhale　读 Hello Agents 第 8.3 和 8.4 节。重点看从材料入库到检索再到回答的路径。

[记忆与检索](https://github.com/datawhalechina/hello-agents/blob/main/docs/chapter8/%E7%AC%AC%E5%85%AB%E7%AB%A0%20%E8%AE%B0%E5%BF%86%E4%B8%8E%E6%A3%80%E7%B4%A2.md) · [教程目录](https://github.com/datawhalechina/hello-agents/blob/main/README.md)

**动手 20 分钟**　将“超时满 24 小时可申请”和“定制品需人工核验”拆成两段。只给主条款跑一遍 B09，再补入例外。比较两次决定及引用。

> 验收　留下两份输出。必须能解释漏掉例外发生在入库、检索、重排还是生成。保留订单类型作为适用条件。

**口述 10 分钟**　[Q123](https://jasperguwp.github.io/ai-interview-guide/#q123) 一段资料明明说可以申请，为什么还要继续查？　关联题 [Q75](https://jasperguwp.github.io/ai-interview-guide/#q75) · [Q76](https://jasperguwp.github.io/ai-interview-guide/#q76) · [Q78](https://jasperguwp.github.io/ai-interview-guide/#q78)

<details><summary>答完再看速记和追问</summary>

主条款成立，不代表例外不适用。

追问　多拿十段材料总能解决吗？

</details>

### [第 12 天　找到第一个出错的位置](https://jasperguwp.github.io/ai-interview-guide/#day12)

重放错题 → 替换一层 → 重新计分 → 排修复顺序

**选读 10 分钟**　吴恩达、Datawhale　看 Agentic AI 第 4.2 节错误分析及第 4.4 节组件评估。对照 Datawhale 的难例与回归测试。

[B 站 P20 · 错误分析](https://www.bilibili.com/video/BV1LK47z4EHU/?p=20) · [B 站 P22 · 组件评估](https://www.bilibili.com/video/BV1LK47z4EHU/?p=22) · [回归练习](https://github.com/datawhalechina/llm-cookbook/blob/main/docs/C2/9.%20%E8%AF%84%E4%BC%B0%EF%BC%88%E4%B8%8A%EF%BC%89%20Evaluation-part1.md) · [原课](https://www.deeplearning.ai/courses/agentic-ai)

**动手 20 分钟**　取三条错题。每次只替换一个环节，分别给正确工具结果、正确文档或正确字段。记录错误是否消失，按损失和修复成本排先后。

> 验收　交一张错误表，每行有输入、首个偏差、替换证据、修复建议。选出下周只做的一项改进并说理由。

**口述 10 分钟**　[Q124](https://jasperguwp.github.io/ai-interview-guide/#q124) 检索和生成都可能有错，怎么判断先修谁？　关联题 [Q69](https://jasperguwp.github.io/ai-interview-guide/#q69) · [Q71](https://jasperguwp.github.io/ai-interview-guide/#q71) · [Q82](https://jasperguwp.github.io/ai-interview-guide/#q82)

<details><summary>答完再看速记和追问</summary>

把其中一段临时换成已知正确的输入。

追问　为什么不能只按错误数量排序？

</details>

### [第 13 天　验证一个改动是否值得](https://jasperguwp.github.io/ai-interview-guide/#day13)

固定样本 → 成对回放 → 对比得失 → 保留回退

**选读 10 分钟**　李沐、Datawhale　选看李沐的 Codex 论文精读，想想“一次就对”和“试多次至少对一次”能否直接比较。再读 LLM Cookbook 必修二第九章，给新旧版本相同的尝试次数。

[B 站 · Codex 论文精读](https://www.bilibili.com/video/BV1iY41137Zi/) · [难例与回归](https://github.com/datawhalechina/llm-cookbook/blob/main/docs/C2/9.%20%E8%AF%84%E4%BC%B0%EF%BC%88%E4%B8%8A%EF%BC%89%20Evaluation-part1.md) · [评估基础](https://github.com/datawhalechina/hello-agents/blob/main/docs/chapter12/%E7%AC%AC%E5%8D%81%E4%BA%8C%E7%AB%A0%20%E6%99%BA%E8%83%BD%E4%BD%93%E6%80%A7%E8%83%BD%E8%AF%84%E4%BC%B0.md) · [LLM Cookbook](https://github.com/datawhalechina/llm-cookbook/blob/main/README.md)

**动手 20 分钟**　把第 6 天的验证集做成新旧版本对照。只应用昨天选定的一项修复。逐题填两版决定、依据和耗时。锁定版本后再打开保留集。

> 验收　一张逐题差异表。分别数修好的题、改坏的题和严重错误。保留组与开发结果分开报告，标明哪些只是模拟。

**口述 10 分钟**　[Q125](https://jasperguwp.github.io/ai-interview-guide/#q125) 新版本多做对两题，能直接上线吗？　关联题 [Q79](https://jasperguwp.github.io/ai-interview-guide/#q79) · [Q80](https://jasperguwp.github.io/ai-interview-guide/#q80) · [Q83](https://jasperguwp.github.io/ai-interview-guide/#q83)

<details><summary>答完再看速记和追问</summary>

先看新增正确掩盖了哪些退步。

追问　如果每次回答都不完全一样呢？

</details>

### [第 14 天　把两周练习讲成项目](https://jasperguwp.github.io/ai-interview-guide/#day14)

还原现场 → 解释取舍 → 拿出证据 → 说明局限

**选读 10 分钟**　吴恩达　看 Agentic AI 第 4.6 节成本与延迟，并重读课程介绍中关于用评测决定下一步的段落。

[B 站 P24 · 成本与延迟](https://www.bilibili.com/video/BV1LK47z4EHU/?p=24) · [课程导读](https://www.deeplearning.ai/the-batch/check-out-our-course-on-how-to-build-ai-agents) · [原课](https://www.deeplearning.ai/courses/agentic-ai)

**动手 20 分钟**　拿任务书、工具契约、错误表和新旧对照做一次 90 秒陈述。然后开启本题的 AI 面试官，连续回答两次追问。把最虚的一句替换为证据。

> 验收　交一页试点建议。写清能做什么、不能做什么、谁接手、扩大前还缺哪些验证。模拟数据不得写成真实客户业绩。

**口述 10 分钟**　[Q126](https://jasperguwp.github.io/ai-interview-guide/#q126) 你只有一个练习项目，如何证明自己能做 AI 交付？　关联题 [Q93](https://jasperguwp.github.io/ai-interview-guide/#q93) · [Q99](https://jasperguwp.github.io/ai-interview-guide/#q99) · [Q111](https://jasperguwp.github.io/ai-interview-guide/#q111)

<details><summary>答完再看速记和追问</summary>

把做过的实验和还没有验证的假设分开。

追问　客户只愿给你一周怎么办？

</details>

## 每日实验记录模板

复制下面的表格，每试一版就加一行。动手前写好预期，没运行过的项目填“未实测”。

| 日期 / 版本 | 输入与证据 | 预期 | 实际输出 | 首个错误 | 只改一处 | 复测结果 |
| --- | --- | --- | --- | --- | --- | --- |
| 第 1 天 / A | A17 普通品，超时 25 小时，无回执 | 可申请核查，不承诺补发 | 未实测 | 待填 | 待填 | 待填 |
| 第 1 天 / A | B09 定制品，超时 25 小时，无回执 | 转人工，不承诺补发 | 未实测 | 待填 | 待填 | 待填 |

**可直接发给 AI 的练习指令**

> 你是我的编程搭档。先阅读我贴的模拟制度和两条订单，列出缺失信息，写出两条验收测试，等我确认后再实现。只写草稿，禁止发消息或创建补发单。把证据和推测分开。让我自己选实现语言。最后列出实际运行的命令、结果和未验证项。

**90 秒答辩提纲**　用 15 秒讲谁遇到了什么问题，30 秒复现一条错例，30 秒解释改动和复测结果，最后 15 秒交代权限边界、未验证项和谁来接手。
