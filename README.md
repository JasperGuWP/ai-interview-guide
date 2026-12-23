# AI 面试宝典

**[在线刷题](https://jasperguwp.github.io/ai-interview-guide/)　·　[93 页图解 PDF](https://jasperguwp.github.io/ai-interview-guide/AI-interview.pdf)　·　[逐题阅读](QUESTIONS.md)　·　[下载离线版](https://github.com/JasperGuWP/ai-interview-guide/releases/latest)**

面试官让你用一门不熟悉的语言接手一个项目。AI 已经写出了第一版，你怎么知道它做对了？

这套练习从这里开始。126 道主问题，每题配一句速记、一段口述答案、一个例子和一道追问。前 20 题附可复制的 AI 指令。另有 8 个开源实战练习和一位能接着你的回答追问的面试官。内容按工程实践设计，案例为模拟练习，不代表公司真题。

[![网页答题预览，包含可复制的指令、流程提示与面试追问](assets/preview.png)](https://jasperguwp.github.io/ai-interview-guide/#q1)

## 14 天，做一套售后工单助手

**[在线学习计划](https://jasperguwp.github.io/ai-interview-guide/#plan) · [B 站课程选集 · 20 节](https://jasperguwp.github.io/ai-interview-guide/#bili) · [每日任务和原课链接](STUDY.md)**

| 讲师 | B 站选集 | 建议从这里开始 |
| --- | --- | --- |
| [李沐 · 7 节](https://jasperguwp.github.io/ai-interview-guide/#bili-li) | 动手学深度学习 v2、论文精读 | [注意力分数](https://www.bilibili.com/video/BV1Tb4y167rb/?p=1) · [Codex 论文精读](https://www.bilibili.com/video/BV1iY41137Zi/) |
| [Karpathy · 4 节](https://jasperguwp.github.io/ai-interview-guide/#bili-karpathy) | Zero to Hero、How I use LLMs | [我如何使用大模型](https://www.bilibili.com/video/BV1L2XSYgEoH/) · [从零写 GPT](https://www.bilibili.com/video/BV1mqrTBvEaf/?p=7) |
| [吴恩达 · 9 节](https://jasperguwp.github.io/ai-interview-guide/#bili-ng) | 提示词工程、机器学习、Agentic AI | [任务分解](https://www.bilibili.com/video/BV1LK47z4EHU/?p=6) · [错误分析](https://www.bilibili.com/video/BV1LK47z4EHU/?p=20) |

李沐的视频来自「跟李沐学AI」。Karpathy 和吴恩达的选集采用社区字幕版，页面标注了上传者和原课。每天挑一段看，点击视频旁的练习按钮即可口述答题。

先拿两笔同样超时的订单做实验。普通商品可以申请核查，定制商品必须转人工。AI 写出了“已经补发”，怎么让它找出哪句话缺证据？

- 第一周用吴恩达和 Isa Fulford 的提示词课写任务书，读 Karpathy 的分词器和模型代码，跟李沐看 Transformer 和泛化。最后把工作交给一个新会话，看它能否复现。
- 第二周结合吴恩达的 Agentic AI 和 Datawhale 的 Hello Agents、LLM Cookbook，设计只读工具，查出第一个错误，做一轮对照评测，最后用 90 秒讲清试点方案。
- 每天选读 10 分钟、动手 20 分钟、口述 10 分钟。点「标记完成」保存当天进度，换设备前从「学习进度」导出。自测、轻量面试和计划可离线使用，课程、代码和视频链接需联网。

## 先练哪几题

| 你想练的能力 | 题号 | 直接开始 |
| --- | --- | --- |
| 让 AI 理解需求、跨语言实现、纠偏与审查 | 01–20 | [陌生语言怎么验收](https://jasperguwp.github.io/ai-interview-guide/#q3) |
| 程序语言 | 21–32 | [Java](https://jasperguwp.github.io/ai-interview-guide/#q21) · [Python](https://jasperguwp.github.io/ai-interview-guide/#q23) · [TypeScript](https://jasperguwp.github.io/ai-interview-guide/#q25) · [Go](https://jasperguwp.github.io/ai-interview-guide/#q27) · [Rust](https://jasperguwp.github.io/ai-interview-guide/#q29) · [C#](https://jasperguwp.github.io/ai-interview-guide/#q31) |
| AI 编程、上下文与测试 | 33–52 | [如何防止测试也写错](https://jasperguwp.github.io/ai-interview-guide/#q39) |
| Agent 决策、MCP、审批与恢复 | 53–72 | [工具调用背后发生了什么](https://jasperguwp.github.io/ai-interview-guide/#q55) |
| 企业落地、RAG、评测和成本 | 73–92 | [RAG 错题怎么排查](https://jasperguwp.github.io/ai-interview-guide/#q78) |
| FDE 需求发现、客户试点与交接 | 93–112 | [两周怎么做试点](https://jasperguwp.github.io/ai-interview-guide/#q97) |
| 两周特训 · 从指挥 AI 到项目答辩 | 113–126 | [给 Agent 划自主范围](https://jasperguwp.github.io/ai-interview-guide/#day8) |

**只有 15 分钟**　读 PDF 第 3 页，拿一个自己的项目回答第 68 页的五个追问。最后打开网页做一轮五题自测。

**还有一个晚上**　网页筛选「优先练习」。先口述 30 秒，再看参考答案。把没讲明白的题标为「需要再练」。第二轮只练这些题。

**练跨语言交付**　先看 PDF 第 14 页，遮住代码自己设计测试。再读下方示例，试着让 AI 用 Go、Rust 或 C# 写第四个实现。

另有 [Java 后端进阶 12 题](JAVA.md)，保留 Spring AI、事务、消息队列等专项练习。新版替换了 Q21–32，旧版这一段的收藏和评分不会套用到新题上。

## 试一轮 AI 面试

打开 [Q64 接口超时与重复执行](https://jasperguwp.github.io/ai-interview-guide/#q64)，点击橙色「AI 面试官」。先回答“我用 Redis 加锁，过期时间设为十秒”，看看面试官如何追问。每轮围绕同一题，支持 2、3 或 5 次问答，也可以提前结束。

- **轻量练习** 默认启用。根据回答中的技术词和遗漏点选择追问，无需下载模型。
- **AI 深问** 使用 [WebLLM](https://github.com/mlc-ai/web-llm) 在浏览器里运行 [Qwen3 0.6B](https://huggingface.co/mlc-ai/Qwen3-0.6B-q4f16_1-MLC)，生成追问，并从题库参考材料中挑选复习重点。需要支持 WebGPU 的浏览器，首次联网下载约 350–550 MB，不需要 API 密钥。加载失败可切回轻量练习。遇到重复或偏题的生成结果，可能回退到本地追问。
- **复盘** 两种模式都用同一份启发式量表。切题程度 30 分、具体行动 25 分、风险取舍 20 分、验证证据 25 分。分数取决于回答和题库的词语重合及表达线索，可能误判同义词、否定句或技术错误。模型选出的重点也需要核实。支持下载文字复盘、标记再练和重新作答。
- 面试只接收文字。答案留在页面内存中，关闭后清除显示内容。模型仅使用每轮回答前 300 字做复盘，追问参考最近回答的前 470 字。请勿输入真实客户数据或密钥。

## GitHub 开源实战

点击网页「开源实战」，或读 [题库附录](QUESTIONS.md#github-开源实战) 和 PDF 第 75–78 页。下方链接直达学习材料。问题、实验与追问为本项目设计。

| 参考项目 | 要练的问题 | 关联题 |
| --- | --- | --- |
| [Spec Kit](https://github.com/github/spec-kit/blob/main/README.md) | 我让 AI 做搜索，它多做了登录和推荐。哪里出了问题？ | [Q01](https://jasperguwp.github.io/ai-interview-guide/#q1) |
| [Agent Skills](https://github.com/anthropics/skills/blob/main/skills/skill-creator/SKILL.md) | 怎么证明写了 Skill 以后真的更好？ | [Q19](https://jasperguwp.github.io/ai-interview-guide/#q19) |
| [Hello Agents](https://github.com/datawhalechina/hello-agents/blob/main/docs/chapter4/%E7%AC%AC%E5%9B%9B%E7%AB%A0%20%E6%99%BA%E8%83%BD%E4%BD%93%E7%BB%8F%E5%85%B8%E8%8C%83%E5%BC%8F%E6%9E%84%E5%BB%BA.md) | 什么时候应该让 Agent 改计划？ | [Q53](https://jasperguwp.github.io/ai-interview-guide/#q53) |
| [OpenAI Agents SDK](https://github.com/openai/openai-agents-python/blob/main/examples/agent_patterns/agents_as_tools.py) | 把另一个 Agent 当工具用，最后谁对用户负责？ | [Q13](https://jasperguwp.github.io/ai-interview-guide/#q13) |
| [LangGraph](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/types.py) | 人工审批后恢复，为什么同一封邮件可能发两次？ | [Q44](https://jasperguwp.github.io/ai-interview-guide/#q44) |
| [AI Agents for Beginners](https://github.com/microsoft/ai-agents-for-beginners/blob/main/05-agentic-rag/README.md) | 普通 RAG 什么时候值得多查一次？ | [Q73](https://jasperguwp.github.io/ai-interview-guide/#q73) |
| [Promptfoo](https://github.com/promptfoo/promptfoo/blob/main/examples/simple-test/promptfooconfig.yaml) | 提示改了几句话，怎么知道改好还是改坏？ | [Q16](https://jasperguwp.github.io/ai-interview-guide/#q16) |
| [Generative AI for Beginners](https://github.com/microsoft/generative-ai-for-beginners/blob/main/14-the-generative-ai-application-lifecycle/README.md) | 演示当天好用，怎样证明一个月后还值得用？ | [Q50](https://jasperguwp.github.io/ai-interview-guide/#q50) |

## 试一条可以直接发给 AI 的指令

> 请先只读 examples 目录。用自己的话讲清楚乱序、重复和冲突的区别。设计一个能让错误实现失败的例子，先给出你预测的输出。不要改现有预期。等我确认后再用另一门语言实现，并报告实际执行的测试、未覆盖的风险和不同实现的差异。

[Java](examples/Latest.java)、[Python](examples/latest.py)、[TypeScript](examples/latest.mts) 共用 [8 组样本](examples/cases.json)。一行输入由工单编号、版本、状态组成，三段以冒号分隔。假定编号和状态为非空字母数字串，版本为非负 32 位有符号整数。只处理单租户已验证输入。保留每张工单的最大版本，按工单首次出现的顺序输出。同一工单同一版本若状态冲突，整批输出 `CONFLICT`，即便该版本已落后。

用 Node.js 24、JDK 21 和 Python 3 运行 `npm run examples`。Windows 默认使用 py，其他系统使用 python3，可用 PYTHON 环境变量指定解释器。无需调用模型。

## 离线与隐私

下载 [单文件 HTML](https://github.com/JasperGuWP/ai-interview-guide/releases/latest/download/AI-interview-cards.html) 后用浏览器打开。普通刷题和轻量面试无需联网。资料链接及离线版内的 PDF 链接会联网，可另存 [PDF 文件](https://github.com/JasperGuWP/ai-interview-guide/releases/latest/download/AI-interview.pdf)。

练习记录只存于当前浏览器。换设备、移动离线文件或清理数据前，在「学习进度」中导出 JSON。导入会替换现有进度。五题自测由自己评分，与 AI 面试官的复盘分开。

## 维护和验证

题库维护在 [data](data) 中。前 112 题每组含两道题、四步提示和资料索引。[学习计划](data/plan.json) 每天单独维护一道题、四步提示、资料和验收标准。讲师、上传者和原课链接维护在 [课程目录](data/courses.json)。网页、Markdown 和 PDF 共用一份题库。资料整理日期为 2026-12-23，版本相关内容请核对每题附带的官方文档。

```sh
npm ci
npx playwright install chromium
npm run build
npm test
npm run examples
npm run pdf
```

- 网页源码在 [src](src)，构建后由 GitHub Pages 从 main 分支的 docs 目录发布。测试覆盖筛选、计时、进度、轻量追问、复盘以及全部题目和页码。另设可选的 GPU 测试，在设置 GPU=1 后运行 node tests/coach.cjs，首次运行会下载模型。
- PDF 排版基准为 Windows、微软雅黑与 Chrome。安装有 Chrome 时可设置环境变量 `CHROME_CHANNEL=chrome`。脚本发现正文超出页面会停止生成。更换字体或增删章节后请检查分页、目录、练习页与链接映射。
- 如发现错误，请在 Issue 中附题号、原句、反例或官方依据。不要提交真实客户信息、凭据或私有代码。

网页内嵌 Figtree 字体，授权见 [OFL.txt](OFL.txt)。
