# AI 面试宝典

**[在线刷题](https://jasperguwp.github.io/ai-interview-guide/)　·　[74 页图解 PDF](https://jasperguwp.github.io/ai-interview-guide/AI-interview.pdf)　·　[逐题阅读](QUESTIONS.md)　·　[下载离线版](https://github.com/JasperGuWP/ai-interview-guide/releases/latest)**

面试官让你用一门不熟悉的语言接手一个项目。AI 已经写出了第一版，你怎么知道它做对了？

这套练习从这里开始。112 道主问题，每题配一句速记、一段口述答案、一个例子和一道追问。前 20 题附可复制的 AI 指令。内容按工程实践设计，案例为模拟练习，不代表公司真题。

[![网页答题预览，包含可复制的指令、流程提示与面试追问](assets/preview.png)](https://jasperguwp.github.io/ai-interview-guide/#q1)

## 先练哪几题

| 你想练的能力 | 题号 | 直接开始 |
| --- | --- | --- |
| 让 AI 理解需求、跨语言实现、纠偏与审查 | 01–20 | [陌生语言怎么验收](https://jasperguwp.github.io/ai-interview-guide/#q3) |
| 把 Java 后端经验迁移到 AI | 21–32 | [为什么模型调用要避开长事务](https://jasperguwp.github.io/ai-interview-guide/#q24) |
| AI 编程、上下文与测试 | 33–52 | [如何防止测试也写错](https://jasperguwp.github.io/ai-interview-guide/#q39) |
| Agent 决策、MCP、审批与恢复 | 53–72 | [工具调用背后发生了什么](https://jasperguwp.github.io/ai-interview-guide/#q55) |
| 企业落地、RAG、评测和成本 | 73–92 | [RAG 错题怎么排查](https://jasperguwp.github.io/ai-interview-guide/#q78) |
| FDE 需求发现、客户试点与交接 | 93–112 | [两周怎么做试点](https://jasperguwp.github.io/ai-interview-guide/#q97) |

**只有 15 分钟**　读 PDF 第 3 页，拿一个自己的项目回答第 68 页的五个追问。最后打开网页做一轮五题模拟。

**还有一个晚上**　网页筛选「优先练习」。先口述 30 秒，再看参考答案。把没讲明白的题标为「需要再练」。第二轮只练这些题。

**练跨语言交付**　先看 PDF 第 14 页，遮住代码自己设计测试。再读下方示例，试着让 AI 用 Go、Rust 或 C# 写第四个实现。

## 试一条可以直接发给 AI 的指令

> 请先只读 examples 目录。用自己的话讲清楚乱序、重复和冲突的区别。设计一个能让错误实现失败的例子，先给出你预测的输出。不要改现有预期。等我确认后再用另一门语言实现，并报告实际执行的测试、未覆盖的风险和不同实现的差异。

[Java](examples/Latest.java)、[Python](examples/latest.py)、[TypeScript](examples/latest.mts) 共用 [8 组样本](examples/cases.json)。一行输入由工单编号、版本、状态组成，三段以冒号分隔。假定编号和状态为非空字母数字串，版本为非负 32 位有符号整数。只处理单租户已验证输入。保留每张工单的最大版本，按工单首次出现的顺序输出。同一工单同一版本若状态冲突，整批输出 `CONFLICT`，即便该版本已落后。

用 Node.js 24、JDK 21 和 Python 3 运行 `npm run examples`。Windows 默认使用 py，其他系统使用 python3，可用 PYTHON 环境变量指定解释器。无需调用模型。

## 离线与隐私

下载 [单文件 HTML](https://github.com/JasperGuWP/ai-interview-guide/releases/latest/download/AI-interview-cards.html) 后用浏览器打开。题库和练习功能无需联网。资料链接及离线版内的 PDF 链接会联网，可另存 [PDF 文件](https://github.com/JasperGuWP/ai-interview-guide/releases/latest/download/AI-interview.pdf)。

练习记录只存于当前浏览器。换设备、移动离线文件或清理数据前，在「学习进度」中导出 JSON。导入会替换现有进度。五题模拟由自己评分，不上传语音或答案。

## 维护和验证

题库维护在 [data](data) 中。每组含两道题、四步提示和资料索引。网页、Markdown 和 PDF 共用一份题库。资料整理日期为 2026-12-23，版本相关内容请核对每题附带的官方文档。

```sh
npm ci
npx playwright install chromium
npm run build
npm test
npm run examples
npm run pdf
```

- 网页源码在 [src](src)，构建后由 GitHub Pages 从 main 分支的 docs 目录发布。测试覆盖过滤、模拟、计时、进度以及全部题目与页码。
- PDF 排版基准为 Windows、微软雅黑与 Chrome。安装有 Chrome 时可设置环境变量 `CHROME_CHANNEL=chrome`。脚本发现正文超出页面会停止生成。更换字体或增删章节后请检查分页、目录、练习页与链接映射。
- 如发现错误，请在 Issue 中附题号、原句、反例或官方依据。不要提交真实客户信息、凭据或私有代码。

网页内嵌 Figtree 字体，授权见 [OFL.txt](OFL.txt)。
