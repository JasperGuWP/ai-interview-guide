# AI 面试宝典 · 逐题阅读

[在线练习](https://jasperguwp.github.io/ai-interview-guide/) · [图解 PDF](docs/AI-interview.pdf)

## 指挥 AI

### Q01　拿到“用 AI 做个客服系统”，怎么开始指挥？

**先拿一张真实工单，把第一步说清楚。**

我会把谁在什么场景下要完成什么事写在前面，再列出输入、输出和不能做的操作。请 AI 先追问会改变方案的关键信息。第一轮只跑通一个最小案例，验证后再扩大。

> 给 AI 的指令　先不要写代码。用户是售后客服，目标是减少查询时间。输入订单号，输出物流摘要和来源，不允许写订单。请列出三个影响设计的问题，再给一个半天能验证的方案。

**追问　AI 直接生成了整套平台怎么办？**

要求它列出第一版真正需要的文件和接口，删减计划。对已产生的改动先看差异，只保留与验收有关的部分。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q1) · PDF 第 4 页 · [OpenAI · Harness engineering](https://openai.com/index/harness-engineering/) · [Anthropic · Effective context engineering](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)

### Q02　你最常用的 AI 编程任务模板是什么？

**目标、现场、边界、验收、交付。**

目标说明用户想得到什么，现场给版本和入口，边界列出允许操作，验收用可执行例子，交付要求变更依据和测试证据。高风险变更加一个需要我确认的停顿点。

> 给 AI 的指令　修复工单重复提交。先看仓库约定、现有入口和测试。只改提交链路，不改接口字段。相同申请并发提交只建一单，不同申请各自成功。先贴失败测试，再给最小补丁和实测结果。

**追问　模板要每次写几百字吗？**

重复规则放在仓库说明和自动检查里，当次聚焦业务差异、反例和授权范围。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q2) · PDF 第 4 页 · [OpenAI · Harness engineering](https://openai.com/index/harness-engineering/) · [Anthropic · Effective context engineering](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)

### Q03　不懂某门语言，怎么判断 AI 代码可靠？

**先学会验证最危险的三个假设。**

我先根据仓库确定编译器、依赖和测试方式，请 AI 找两处相似实现。用我熟悉的概念理解大致结构，再查这个语言特有的错误处理、并发和资源释放。最后跑反例，并要求关键部分由熟悉该栈的人复核。

> 给 AI 的指令　先只读项目。给出构建入口、版本依据、最接近的两个实现和对应路径。把资源何时释放、异常由谁接住讲给 Java 开发者听。每个判断都标出证据或待验证项。

**追问　测试全绿就能合并吗？**

看测试是否覆盖新风险。试着破坏一个关键条件，确认测试会失败。有风险又缺少判断能力的部分暂缓上线。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q3) · PDF 第 5 页 · [OpenAI · Harness engineering](https://openai.com/index/harness-engineering/) · [Anthropic · Effective context engineering](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)

### Q04　AI 建议换语言重写，怎么判断值不值？

**让它证明现有栈解决不了什么。**

先定位瓶颈是模型响应、数据库还是本地计算，再设统一需求和基准。让 AI 在原栈做最小优化，同时做一个候选语言原型。比较延迟、成本、维护、迁移和回退，别把开发者偏好当成性能证据。

> 给 AI 的指令　同一批 500 个脱敏请求，对比原实现、原栈优化和候选实现。固定机器、并发和外部返回，分别列出冷启动、P95、错误率和迁移风险。没有实测数据的单元格留空。

**追问　候选方案快两倍呢？**

看加速部分占总耗时多少。若本地仅占 10%，这段减半，总耗时只降 5%，要再看收益能否覆盖迁移。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q4) · PDF 第 5 页 · [OpenAI · Harness engineering](https://openai.com/index/harness-engineering/) · [Anthropic · Effective context engineering](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)

### Q05　Java 服务与 Python 模型服务如何协作？

**先写清接口，双方各自验证同一组样本。**

我把登录、权限和业务写入放在现有 Java 服务。确有必要时让 Python 提供独立推理能力，明确请求编号、字段约束、版本、超时和错误分类。双方读同一批契约样本，互相验证兼容性。

> 给 AI 的指令　先产出一份最小接口和四组 JSON 样本。覆盖正常、缺字段、拒答和超时。Java 只接受合法结果，Python 不直接写订单。各写一套契约测试，报告不一致之处。

**追问　接口都返回 200 还会出错吗？**

会。空数组可能分别代表没有结果和无权查询。把业务状态写进协议，验证双方对每个状态采取的动作。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q5) · PDF 第 6 页 · [OpenAI · Harness engineering](https://openai.com/index/harness-engineering/) · [Anthropic · Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)

### Q06　让 AI 把 Java 改写成别的语言，最容易漏什么？

**先对齐行为，再换写法。**

我会为日期、空值、顺序、金额精度、异常和副作用建立对照样本。让 AI 解释目标语言的惯用表达，再分模块替换。对旧系统的已知错误单独定预期，避免把旧错误原样复制。

> 给 AI 的指令　把事件归并器移植到 Python 和 TypeScript。按工单首次出现顺序输出，保留最大版本，相同版本内容冲突要报错。先用同一批输入验证三个实现，禁止改预期迁就新代码。

**追问　结果顺序不一致重要吗？**

先问排序是否属于用户承诺。承诺保序就做逐项比较，确实无序才允许规范化比较。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q6) · PDF 第 6 页 · [OpenAI · Harness engineering](https://openai.com/index/harness-engineering/) · [Anthropic · Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)

### Q07　怎么让 AI 修改 Java 服务又不拖垮连接池？

**把慢调用放到数据库事务外面。**

我要求先画调用链，标出连接、锁和远程调用的生命周期。把登记任务和结果写回做成两段短事务，中间的远程工作受超时和并发上限控制。用慢服务和状态变化同时测试。

> 给 AI 的指令　定位事务边界，先解释连接何时占用。模拟模型响应延迟 5 秒，检查期间数据库连接占用。结果写回前核对版本，已取消工单不得被覆盖。给出回归测试和回退方式。

**追问　AI 只加了异步注解呢？**

核对实际代理调用、线程资源和事务上下文。异步执行还需明确异常归属、任务持久化和重试策略。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q7) · PDF 第 7 页 · [Spring · @Transactional](https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/annotations.html) · [Python · asyncio tasks](https://docs.python.org/3/library/asyncio-task.html)

### Q08　Python 批量处理文档，怎样指挥 AI 避免内存爆掉？

**分批读，限制同时处理的数量。**

我先让它量文件总量、单文件上限和峰值内存，再分开处理读文件、解析和远程请求。用有界队列连接各步，大文件单独限制。保存完成记录，重启时仅补未完成项。

> 给 AI 的指令　输入目录有十万份文档。禁止一次读入全部内容。先用小样本演示分批、限并发、失败清单和断点继续。模拟损坏文件与进程中断，报告峰值内存和重复处理数。

**追问　用了生成器就够了吗？**

后面若一次性收集全部结果，内存仍会涨。要检查整条处理链，包括队列、日志和最终写入。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q8) · PDF 第 7 页 · [Spring · @Transactional](https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/annotations.html) · [Python · asyncio tasks](https://docs.python.org/3/library/asyncio-task.html)

### Q09　TypeScript 聊天页面总串消息，怎么带 AI 修？

**每个结果都要认准自己的会话和请求。**

我会复现先问 A、再问 B、A 晚到的时间线。每次请求带会话标识和编号，取消旧请求，并在更新界面前校验归属。类型检查之外还要验证服务端实际返回的内容和事件顺序。

> 给 AI 的指令　先写一个可控延迟测试。A 先发后到，B 后发先到。切换会话后，A 的片段、错误和结束信号都不得修改 B。捕获断开时的界面状态，用测试证明修复。

**追问　取消了旧请求为什么还要校验？**

旧回调可能已经排队，服务端也可能继续生成。界面要能识别过期结果，不能只依赖取消动作。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q9) · PDF 第 8 页 · [TypeScript · Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html) · [Go · Pipelines and cancellation](https://go.dev/blog/pipelines)

### Q10　Go 写并发查询，怎么让 AI 避免任务泄漏？

**每个启动的任务都要有退出路径。**

我要求传播请求的取消信号，限制并行工作数，设置单次调用和整体截止时间。检查发送结果时没人接收、下游卡住和调用者提前返回等路径，约定失败时能否使用部分结果。

> 给 AI 的指令　并发查物流、库存和政策。订单状态是必需项，其余可缺省。请求取消后，所有工作必须能退出。写慢下游和提前返回的测试，说明谁关闭通道，并跑竞态检测。

**追问　竞态检测通过就没有泄漏吗？**

数据竞态与任务无法退出是不同故障。重复取消请求，观察活跃任务、连接和内存能否回落。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q10) · PDF 第 8 页 · [TypeScript · Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html) · [Go · Pipelines and cancellation](https://go.dev/blog/pipelines)

### Q11　Rust 编译不过，AI 到处加 clone，怎么纠偏？

**让它先画出谁拥有数据，谁只是临时读取。**

我会让它标明数据创建、借用、跨任务传递和销毁位置。只读阶段优先考虑借用，需要独立生命周期时再决定转移所有权或共享。复制少量数据可能更清楚，关键是说明为什么。

> 给 AI 的指令　解释第一条编译错误，给出两种安全改法。不要绕过编译检查。对 10 MB 输入比较复制次数、峰值内存与可读性。写空输入、重复使用和边界测试。

**追问　零复制一定更好吗？**

复杂的生命周期可能增加维护成本，持有小切片也可能拖住大块数据。以实际负载和清晰程度取舍。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q11) · PDF 第 9 页 · [Rust · References and borrowing](https://doc.rust-lang.org/book/ch04-02-references-and-borrowing.html) · [Microsoft · C# asynchronous programming](https://learn.microsoft.com/en-us/dotnet/csharp/asynchronous-programming/)

### Q12　C# 服务里 AI 到处写同步等待，你会怎么审？

**把等待路径和取消路径一起画出来。**

我会找异步方法里阻塞等待的地方，确认调用链是否能一路异步到入口。让取消信号传到受支持的下游，资源用完要释放。用慢请求压测，观察工作线程、排队和错误类型。

> 给 AI 的指令　审查这条 ASP.NET Core 请求链。标出同步等待、遗漏的取消传递和未释放资源。先写客户端断开与下游超时两个测试，分别报告取消、超时和真实故障。

**追问　全部扔进后台任务可以吗？**

需要可靠执行的任务要有任务记录和恢复机制。单纯换线程可能只是把等待转移到别处。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q12) · PDF 第 9 页 · [Rust · References and borrowing](https://doc.rust-lang.org/book/ch04-02-references-and-borrowing.html) · [Microsoft · C# asynchronous programming](https://learn.microsoft.com/en-us/dotnet/csharp/asynchronous-programming/)

### Q13　让多个 AI 同时开发不同技术栈，如何分工？

**先让大家对着同一张验收表干活。**

我先冻结一版接口和样例。分别安排后端、页面和独立验收任务，明确文件所有权与交付顺序。测试方依据产品需求设计反例，避免照抄实现。集成者负责版本对齐和真实联调。

> 给 AI 的指令　A 只改 Java 查询接口，B 只改 TypeScript 展示，C 用公开契约做黑盒验收。共用一套成功、无权、超时样本。接口需要变更时先停下说明影响，最后由我统一合并。

**追问　两个 Agent 意见相反怎么办？**

让双方各写一个能区分方案的失败例。用同一环境和判定规则运行，依据证据裁决。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q13) · PDF 第 10 页 · [OpenAI · Harness engineering](https://openai.com/index/harness-engineering/) · [OpenAI · Performance Factory](https://openai.com/index/how-openai-performance-factory-keeps-chatgpt-fast/)

### Q14　怎么让 AI 做一次有价值的代码审查？

**每个问题都要有触发条件和后果。**

我会给审查者业务不变量和变更范围，先独立找风险，再看作者解释。按严重程度要求给出路径、关键语句、触发输入、实际后果和最小验证。没有证据的担忧标记为假设。

> 给 AI 的指令　只审查本次差异。优先检查越权读取、重复写入、并发覆盖和升级兼容。每条给出文件位置与最小反例，区分已复现和待验证。暂不修改代码。

**追问　AI 提了很多代码风格建议呢？**

风格交自动格式化。把精力放到会改变用户结果的改动上，先处理有明确风险的发现。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q14) · PDF 第 10 页 · [OpenAI · Harness engineering](https://openai.com/index/harness-engineering/) · [OpenAI · Performance Factory](https://openai.com/index/how-openai-performance-factory-keeps-chatgpt-fast/)

### Q15　AI 连改三次都修不好，下一句话怎么说？

**暂停修改，只找一条能推翻猜想的证据。**

我先让它保存现状，记录能复现的最短输入，列出两个互斥或可区分的假设。设计一次只改一个条件的实验，预测各自结果。拿到证据再决定修哪层，避免补丁越堆越多。

> 给 AI 的指令　先停手。列出三轮共同的失败点、目前证据和两个候选原因。设计一条只读检查区分它们。先给预测，执行后贴真实结果，不要动业务代码。

**追问　它把测试改绿了怎么查？**

比对测试差异，检查断言、样本量、跳过标记和错误吞没。让旧故障在新测试上仍能触发。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q15) · PDF 第 11 页 · [OpenAI · Performance Factory](https://openai.com/index/how-openai-performance-factory-keeps-chatgpt-fast/) · [Anthropic · Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)

### Q16　怎么防 AI 跑完了就说“已解决”？

**交付要带别人能复查的证据。**

我要求每个验收条件对应一条实际结果，列出运行环境、命令、通过和失败数、未运行项及原因。关键路径由我在干净环境独立重跑，发布后再确认用户结果。

> 给 AI 的指令　按验收条件逐行交付。列出修改文件、真实运行的命令和结果、未验证部分、残余风险与回退办法。禁止把“预计通过”写成“实测通过”。

**追问　时间不够跑完怎么办？**

先跑覆盖改动和高风险行为的测试。报告剩余风险，决定缩小发布范围或等验证完成。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q16) · PDF 第 11 页 · [OpenAI · Performance Factory](https://openai.com/index/how-openai-performance-factory-keeps-chatgpt-fast/) · [Anthropic · Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)

### Q17　面试允许现场指挥 AI，你怎么分配 30 分钟？

**先定验收，最后留时间自己讲。**

前 5 分钟问清规则和边界，接下来 5 分钟写样本和最小方案。用 10 分钟让 AI 实现并自己逐段审查，再用 5 分钟跑反例。最后 5 分钟讲复杂度、失败路径和没有覆盖的部分。

> 给 AI 的指令　我们做一次 30 分钟现场题。先别实现，替我找需求里可能有歧义的两点和三个失败样本。等我确认后只交最小实现，不加新框架。

**追问　工具突然用不了呢？**

我仍应能手写关键逻辑和最小测试。选择自己能解释的核心方案，主动指出不熟悉的语法细节。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q17) · PDF 第 12 页 · [OpenAI · What FDE means at OpenAI](https://openai.com/index/forward-deployed-engineering-means/) · [OpenAI Careers · Forward Deployed Engineer](https://openai.com/careers/forward-deployed-engineer-munich-munich-germany/)

### Q18　AI 什么语言都会，你的不可替代性是什么？

**我负责定义正确、做取舍、拿结果。**

我能用用户的语言定义问题，用工程语言描述约束，让 AI 生成几个可比较的方案。真正由我承担的是数据授权、技术决策、验收和上线后的结果。如果不能解释关键逻辑，我不会把它当作可交付成果。

> 给 AI 的指令　用我的真实项目做一次反方评审。追问我为什么选择当前技术栈、如何证伪方案、遇到故障怎么恢复。一次只问一题，根据我的回答继续追问，不要替我编经历。

**追问　怎么证明这不是口号？**

准备同一需求的初始指令、一个失败样本、一次纠偏记录和最终测试结果。现场复现其中最关键的一步。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q18) · PDF 第 12 页 · [OpenAI · What FDE means at OpenAI](https://openai.com/index/forward-deployed-engineering-means/) · [OpenAI Careers · Forward Deployed Engineer](https://openai.com/careers/forward-deployed-engineer-munich-munich-germany/)

### Q19　如何把一次成功指挥变成团队可复用的方法？

**把经验变成示例和检查。**

我会把稳定约束放到仓库指南，把重复步骤写进脚本，把真实故障变成回归题。标明适用版本和例外，定期找另一个人或新会话从零跑一次，验证隐含知识是否补齐。

> 给 AI 的指令　将这次修复整理为一页操作说明，列明触发场景、准备条件、检查命令、失败处理和验收。删掉本次用户数据和临时路径。再给一个可重复执行的反例。

**追问　如何证明值得推广？**

让第二个团队独立使用，量首次成功耗时、接管次数和错误复发率，记录不适用的场景。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q19) · PDF 第 13 页 · [OpenAI · Harness engineering](https://openai.com/index/harness-engineering/) · [Anthropic · Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)

### Q20　复盘一次 AI 项目，你最想留下什么？

**一条能再次验证的改进。**

我会保留任务输入、允许范围、关键决策、失败证据和修复后的验收。对照不用 AI 时的基线，算清人审、返工和工具费用。把结论写成有适用范围的规则并指定复查日期。

> 给 AI 的指令　根据本次提交和测试输出，整理三栏。哪些有证据，哪些是假设，哪些还没做。选择一项改进，给出下一次能测出的成功条件。不要推测节省时间。

**追问　没有对照数据呢？**

明确只证明了可行性。这次记录实际耗时和返工，下次选择同类任务做对照，避免凭感觉报倍数。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q20) · PDF 第 13 页 · [OpenAI · Harness engineering](https://openai.com/index/harness-engineering/) · [Anthropic · Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)

## 程序语言

### Q21　Java 的 Service 可以整个暴露给模型吗？

**给模型一扇小窗口。**

我会专门做工具适配层。例如用 @Tool 声明订单查询，只暴露订单号。身份从经过认证的服务端上下文获取，进入领域服务重新校验对象权限。工具返回精简的 DTO，数据库实体、内部字段和异常堆栈不回传。

> 例子　查物流只需状态和更新时间。模型即使在文本中要求切换到另一个客户，服务端仍按当前身份过滤，不能让它指定 tenantId。

**追问　同一个方法既查又改呢？**

拆成只读和提交两个动作。默认只给查询，提交要有明确意图、权限、审批和幂等保护。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q21) · PDF 第 15 页 · [Spring · @Transactional](https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/annotations.html)

### Q22　Java 调用模型时，事务应该在哪里结束？

**数据库别一直等模型回话。**

如果事务里先写库，再等外部模型十几秒，就可能长时间占用连接和锁。数据库回滚也撤不回外部调用。我用短事务登记任务，提交后在事务外调模型，再用短事务按版本写回，避免覆盖后来状态。

> 例子　草稿生成期间客服已关闭工单。写回时检查工单状态和版本，更新行数为零就废弃过期草稿，不能重新打开工单。

**追问　同类里调用 @Transactional 方法呢？**

默认代理模式下，自调用没经过代理，被调方法的事务配置不会单独生效。可拆到另一个 Bean 或用 TransactionTemplate 明确边界。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q22) · PDF 第 15 页 · [Spring · @Transactional](https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/annotations.html)

### Q23　Python 写了 async，为什么接口还是卡？

**函数能暂停，要等它真的让出执行权。**

我先看事件循环里有没有同步网络库、文件处理或长计算。异步函数直接调用阻塞方法时，同一循环里的其他任务也可能被拖住。优先换异步客户端。不得不用阻塞 I/O 时，移交有容量限制的线程执行。

> 例子　把每次慢查询固定为 200 毫秒，同时跑一个轻量心跳。若心跳也明显延后，就从事件循环的阻塞点开始查。

**追问　把计算放进线程就一定提速吗？**

不一定。先区分等待与计算。纯 Python 的重计算还要看运行时和并行能力，对比多进程及原生实现。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q23) · PDF 第 16 页 · [Python · asyncio tasks](https://docs.python.org/3/library/asyncio-task.html)

### Q24　Python 同时发 1000 次模型请求，怎么处理失败？

**用小批量和明确的失败策略保护下游。**

我会用有界队列控制堆积，固定并发消费者，再按额度限速。每条任务都有编号和截止时间。允许部分成功时逐项记录错误。需要整体失败时用任务组协调取消，清理资源后继续传递取消信号。

> 例子　批量生成摘要时，第 42 条损坏不应丢掉前 41 条。写一个坏样本、一条超时、一条正常输入，检查三种结果是否都能对上编号。

**追问　超时任务在后台还会收费吗？**

本地放弃等待不保证服务端停算。核对远端取消能力和实际用量，避免重复提交。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q24) · PDF 第 16 页 · [Python · asyncio tasks](https://docs.python.org/3/library/asyncio-task.html)

### Q25　TypeScript 类型写全了，为何还会读到错误数据？

**类型声明不会自动检查网络返回值。**

我把模型和接口的返回当作 unknown，先验证必需字段、枚举和数值范围，再交给业务代码。解析失败要明确返回错误，不能因为断言成某个类型就继续执行。

> 例子　AI 建议直接把结果断言为订单，但 amount 实际是字符串。用空值、负数、错误单位和缺字段样本验证，失败时不提供提交按钮。

**追问　字段都合法就能执行吗？**

还要确认订单属于当前用户，金额符合业务约束，状态允许执行。服务端独立复查。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q25) · PDF 第 17 页 · [TypeScript · Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)

### Q26　TypeScript 如何避免把半截模型输出当最终结果？

**把正在生成、完成和失败分开建模。**

用可区分联合类型表达状态。生成中只允许预览片段，收到结束信号且通过业务校验后才可提交。处理事件时确认请求编号。每个状态有清楚的界面和可用动作。

> 例子　模拟先发三段内容再断网。页面可以保留草稿，但必须提示中断。旧请求的结束事件晚到也不能解锁新请求的提交按钮。

**追问　新增一种状态，怎么防漏改页面？**

用穷尽检查找遗漏的分支，再对每种状态写交互测试。编译通过也要测异常顺序。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q26) · PDF 第 17 页 · [TypeScript · Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)

### Q27　Go 里只取最快的一个答案，其他协程怎么办？

**拿到第一份合格结果就通知其他任务退出。**

我从父请求派生可取消的上下文，传给支持取消的客户端。拿到首个合格答案后主动取消。工作协程发送结果时也监听取消信号，避免接收方已经离开仍阻塞在发送上。

> 例子　三路查询中最快的返回空值，第二路才有有效答案。测试不能把第一次返回直接当作成功，还要验证第三路确实结束。

**追问　给通道加缓冲就够了吗？**

缓冲只能容纳有限的待收结果。取消仍要贯穿网络调用、计算和发送路径。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q27) · PDF 第 18 页 · [Go · Pipelines and cancellation](https://go.dev/blog/pipelines)

### Q28　Go 并发查三家服务，谁来关闭结果通道？

**由能确定所有发送者都退出的一方关闭。**

多个工作协程共享结果通道时，我让协调者等待全部发送者完成后统一关闭。下游提前停止时通过上下文取消通知上游。读到通道关闭只表示不会再有数据，业务是否成功需要单独判断。

> 例子　一个查询很快失败，另外两个仍在发送。让第一个退出的工作协程关闭通道，后续发送可能触发运行时错误。

**追问　有一路永远不返回呢？**

先让下游具备超时或取消能力。只在外层停止等待，无法保证里面的阻塞操作真正结束。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q28) · PDF 第 18 页 · [Go · Pipelines and cancellation](https://go.dev/blog/pipelines)

### Q29　Rust 工具返回一段临时字符串的引用，怎么改？

**先确认原始数据能活多久。**

若内容是在函数内部新建的，返回后仍需使用就把拥有所有权的字符串交给调用者。若只从调用者传入的文本截取一段，可返回与输入关联的借用。不能靠写更长的生命周期标注留住已释放的数据。

> 例子　解析订单号时，若只取原始消息的一部分，可以借用。若还要去空格并拼上新前缀，返回拥有内容的新字符串更清楚。

**追问　为什么不全部复制？**

少量数据复制可以换来简单接口，大文档批处理则要看分配和峰值内存。先测再决定。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q29) · PDF 第 19 页 · [Rust · References and borrowing](https://doc.rust-lang.org/book/ch04-02-references-and-borrowing.html)

### Q30　Rust 跨并发任务共享模型配置，怎么设计？

**只读配置共享，任务状态独立。**

我会让每次请求只拿一份不可变配置快照。跨线程需要共享所有权时考虑 Arc，前提是内部类型满足线程安全要求。热更新时新请求用新版本，已启动的任务继续用原版本并记录版本号。

> 例子　模拟回答生成一半时切换提示模板。检查同一请求不会前半段按旧规则，后半段按新规则。两个请求应能区分各自配置版本。

**追问　Arc 会让任意共享数据都安全吗？**

它解决共享所有权和引用计数。共享可变状态仍需要同步策略，也要避免持锁等待远程服务。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q30) · PDF 第 19 页 · [Rust · References and borrowing](https://doc.rust-lang.org/book/ch04-02-references-and-borrowing.html)

### Q31　C# 并发调三个工具，怎样处理其中一个失败？

**先区分必须成功和允许缺失的结果。**

同时启动没有依赖的任务，用 Task.WhenAll 等待完成。若其中有故障，等待组合任务可能抛出异常。需要完整失败清单时检查组合任务的异常或逐项收集状态，不能只记录第一条。

> 例子　订单状态是必需数据，推荐商品是可选数据。模拟推荐超时后，订单详情仍应可用。若订单读取失败则禁止执行后续操作。

**追问　一个任务失败会自动取消其他任务吗？**

不能靠 WhenAll 实现这个策略。要主动发出取消信号，其他任务也必须配合，再处理清理和已完成结果。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q31) · PDF 第 20 页 · [Microsoft · C# asynchronous programming](https://learn.microsoft.com/en-us/dotnet/csharp/asynchronous-programming/)

### Q32　C# 请求结束后还要生成报告，直接起后台任务行吗？

**把需要可靠完成的工作交给有记录的队列。**

我会先持久化任务和必要参数，返回任务编号。后台服务按自己的生命周期创建依赖作用域，读取最新状态，生成结果后写回。不要让后台工作依赖已经结束的请求对象和已释放的数据库上下文。

> 例子　导出一份耗时两分钟的报告。用户关闭浏览器，仍然能按编号查询进度。服务重启后重跑未完成部分，已发布报告不会重复发送。

**追问　用户取消 HTTP 请求就该停吗？**

看业务约定。临时查询可以随请求取消，已受理的持久任务应提供明确的取消接口和状态。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q32) · PDF 第 20 页 · [Microsoft · C# asynchronous programming](https://learn.microsoft.com/en-us/dotnet/csharp/asynchronous-programming/)

## AI 编程

### Q33　你平时怎么用 AI 写代码？

**先把“做完”的标准写出来。**

我先和 AI 对齐一个能复现的例子，请它找入口、解释调用链。确认改法后，一次只让它交一小段差异。我自己看高风险逻辑，再跑原有测试和新增反例。最后用发布后的业务指标确认问题真的消失了。

> 例子　比如导出漏了最后一页，给它 101 条数据、每页 100 条。验收要看 101 个唯一编号都在，不能只看文件能打开。

**追问　怎么证明提效？**

分类比较同类任务从接单到合并的中位时间，同时看返工、线上缺陷和审查工时。不能光数代码行。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q33) · PDF 第 24 页 · [OpenAI · Harness engineering](https://openai.com/index/harness-engineering/) · [OpenAI · Performance Factory](https://openai.com/index/how-openai-performance-factory-keeps-chatgpt-fast/)

### Q34　怎么写一条好用的编程指令？

**交代目标、现场、边界、验收。**

我会给它失败输入、预期输出、相关文件和不能碰的地方。先让它复述歧义，再给最小改动方案。最后要求列出实际跑过的命令、结果和没验证的风险。信息给到能做决定就够了。

> 例子　“修订单列表翻页重复。按时间倒序，同一秒按 ID 倒序。接口格式保持不变。先加同秒跨页测试，再改查询，贴测试结果。”

**追问　它总反问怎么办？**

可逆的实现细节允许它带假设试做。涉及数据含义、权限和兼容性的歧义，先确认。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q34) · PDF 第 24 页 · [OpenAI · Harness engineering](https://openai.com/index/harness-engineering/) · [OpenAI · Performance Factory](https://openai.com/index/how-openai-performance-factory-keeps-chatgpt-fast/)

### Q35　接手陌生大仓库，第一小时做什么？

**先走通一条真实请求。**

我先看启动方法、仓库约定和持续集成检查，再选一个最小场景。从页面动作一路追到接口、服务和表，让 AI 给每个跳转标明文件和函数。用日志或断点核对关键分支，最后给现有行为加测试。

> 例子　取消订单看似只改状态，顺着事件发现还会释放库存。先画出这条副作用，再决定在哪层改。

**追问　项目跑不起来呢？**

记录失败命令和依赖版本，先跑最小模块或契约测试。把静态推断和运行证据分开汇报。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q35) · PDF 第 25 页 · [OpenAI · Harness engineering](https://openai.com/index/harness-engineering/) · [Anthropic · Effective context engineering](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)

### Q36　AGENTS.md 这类仓库说明写什么？

**像新同事入职时的一页导航。**

写可执行的安装、测试命令，目录职责、不能破坏的约束和详细文档入口。复杂规范交给自动化检查，变更时一起更新。不同工具读取说明的范围和优先级可能不同，我会在当前环境验证。

> 例子　“生成目录由脚本产出，请修改源定义。提交前运行契约测试。”再让 CI 检查重新生成后有无差异。

**追问　写进文件就能防误删吗？**

不能。说明影响模型选择，真正的边界靠文件权限、隔离环境和分支保护。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q36) · PDF 第 25 页 · [OpenAI · Harness engineering](https://openai.com/index/harness-engineering/) · [Anthropic · Effective context engineering](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)

### Q37　提示词工程、上下文工程、Harness 有什么区别？

**一句话、一张桌、一间车间。**

提示词说清要做什么。上下文工程决定这次把哪些资料放上桌。Harness 是外围运行系统，负责提供工具、控制权限、安排执行、检查结果和处理失败。三者解决的问题不同，先定位哪一层出了错。

> 例子　模型总写错接口名，先给当前版本的类型定义。如果它知道接口却交了编译失败的代码，就把编译检查接进执行流程。

**追问　换强模型后还要保留什么？**

保留权限、可观测性和验收检查。对复杂提示和额外规划步骤做删减实验，效果相同就简化。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q37) · PDF 第 26 页 · [OpenAI · Harness engineering](https://openai.com/index/harness-engineering/) · [Anthropic · Effective context engineering](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents) · [OpenAI · Performance Factory](https://openai.com/index/how-openai-performance-factory-keeps-chatgpt-fast/)

### Q38　上下文窗口很大，为什么还会改错？

**能放得下，不代表能找得准。**

模型处理的是 token，也就是切分后的文本等信息单元。塞进多个旧版本和无关日志，关键约束容易被淹没。我先给目录、目标和当前版本，允许按需检索。对话变长时压缩过程，保留原始证据链接。

> 例子　交接时只带五项。目标、已确认事实、改过的文件、失败命令、下一步。订单号和金额从数据库重读，避免摘要写错。

**追问　怎么判断是不是上下文的问题？**

固定模型和任务，对比全量、精选和只给权威片段三组，记录定位准确率、用时和费用。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q38) · PDF 第 26 页 · [OpenAI · Harness engineering](https://openai.com/index/harness-engineering/) · [Anthropic · Effective context engineering](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents) · [OpenAI · Performance Factory](https://openai.com/index/how-openai-performance-factory-keeps-chatgpt-fast/)

### Q39　AI 生成的测试也可能错，怎么防？

**预期结果要有独立来源。**

我从产品规则、历史故障或人工算例推导预期，先在旧代码上跑，确认失败原因正确。修复后再跑全套，必要时故意改回一个关键条件，看测试能否抓住。让另一个模型审查也不能替代业务真值。

> 例子　满 100 元减 10 元，测 99.99、100、100.01。把“大于等于”临时改成“大于”，如果仍全绿，边界没测住。

**追问　历史行为和需求冲突呢？**

把现状和目标分别写成例子，让业务负责人确认变化，再更新对应测试并记录依据。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q39) · PDF 第 27 页 · [OpenAI · Harness engineering](https://openai.com/index/harness-engineering/) · [Anthropic · Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)

### Q40　AI 修了三轮还在报错，你怎么办？

**停下来找能区分原因的证据。**

我先保存改动，回到可比较的基线，缩成最小失败例。列两个最可能的原因，一次只改变一个条件。要求模型说清证据和预测，连续没有新信息就换排查方法或请熟悉模块的人看。

> 例子　本地过、CI 挂，先比时区、依赖和随机种子。把时区固定后能稳定复现跨日错误，就去查日期边界。

**追问　能让 AI 一直自动试吗？**

设时间、费用和失败次数上限。禁止靠删断言、跳过测试或关掉检查来换绿灯。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q40) · PDF 第 27 页 · [OpenAI · Harness engineering](https://openai.com/index/harness-engineering/) · [Anthropic · Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)

### Q41　几百行 AI 写的改动，你先看哪里？

**先看一旦出错最难挽回的地方。**

我请作者把格式调整和行为变更拆开。先看身份、租户、写操作、事务和迁移，再沿一条成功路径和一条失败路径读。最后检查测试是否覆盖真实承诺，要求大改动能分步发布和回退。

> 例子　列表页查订单带了租户条件，新增的导出接口却只按日期查。用两个租户同日期的数据测，检查文件里实际出现的编号。

**追问　如果 AI 也做过审查？**

让它给出具体行、触发条件和最小反例，我逐项复核。高风险改动保留有责任人的审查。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q41) · PDF 第 28 页 · [OpenAI · Harness engineering](https://openai.com/index/harness-engineering/) · [OpenAI · Guardrails and human review](https://developers.openai.com/api/docs/guides/agents/guardrails-approvals)

### Q42　怎么防 AI 编造库、函数或参数？

**让当前版本的证据说话。**

我先看锁文件和运行时版本，再查相同版本的类型声明、官方说明与项目已有调用。先跑最小调用验证签名和返回值，再决定是否新增依赖。新包还要核实来源、维护情况、许可和团队准入规则。

> 例子　模型说上传方法支持 timeout。编译没报错也可能被宽松参数吞掉，用延迟响应的测试服务确认它真的按时终止。

**追问　离线查不到资料呢？**

读已安装代码和测试，把尚未验证的用法标出来。优先复用已有依赖，避免猜包名直接安装。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q42) · PDF 第 28 页 · [OpenAI · Harness engineering](https://openai.com/index/harness-engineering/) · [OpenAI · Guardrails and human review](https://developers.openai.com/api/docs/guides/agents/guardrails-approvals)

### Q43　多个编程 Agent 同时工作，怎样避免冲突？

**先定接口，再分地盘。**

我先确定数据结构、错误码、示例和各自负责的路径。用独立分支或 Git worktree 隔离工作文件，再隔离测试库、端口和临时文件。指定一个集成人按依赖顺序合并，并跑跨模块测试。

> 例子　前端按样例做页面，后端按同一份契约实现。若前端把空数组当失败，单测可能都过，契约和端到端用例能发现。

**追问　什么时候串行更快？**

大家都要改同一个状态机，或下游完全依赖上游设计时。并行会把等待成本变成返工成本。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q43) · PDF 第 29 页 · [OpenAI · Harness engineering](https://openai.com/index/harness-engineering/) · [OpenAI · Performance Factory](https://openai.com/index/how-openai-performance-factory-keeps-chatgpt-fast/)

### Q44　让 Agent 连续工作几小时，怎么避免跑偏？

**任务进度要落盘，完成条件要能测。**

把任务拆成能独立验收的小项。每次只领取一项，记录基线版本、命令、结果和未解决问题。等构建或评审时保存状态，让完成事件再唤醒。恢复先核对代码版本和任务状态，防止重复做。

> 例子　例如定位性能回退，先复现慢请求，再提交改动。部署完成后用同一批请求复测，指标没恢复就重新打开任务。

**追问　怎么处理两个执行器抢同一项？**

原子领取，设置租约和版本号。旧执行器失去租约后不能再提交状态，外部动作还要去重。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q44) · PDF 第 29 页 · [OpenAI · Harness engineering](https://openai.com/index/harness-engineering/) · [OpenAI · Performance Factory](https://openai.com/index/how-openai-performance-factory-keeps-chatgpt-fast/)

### Q45　给编程 Agent 终端权限，怎么控制风险？

**只给本次任务必需的能力。**

我用可丢弃的工作区，默认不给生产凭证，限制网络、可写目录和资源。构建脚本也会执行代码，所以先核对来源。涉及发布、删除或外发资料时，展示具体差异和目标，交给有权限的人批准。

> 例子　让它修一个解析器，只需样本数据和测试命令。生产数据库、个人主目录和部署密钥都不需要挂进去。

**追问　允许的命令就一定安全吗？**

命令可能加载插件或子脚本。还要靠进程隔离、出网限制和最小身份控制实际影响。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q45) · PDF 第 30 页 · [OpenAI · Harness engineering](https://openai.com/index/harness-engineering/) · [OpenAI · Guardrails and human review](https://developers.openai.com/api/docs/guides/agents/guardrails-approvals)

### Q46　AI 帮忙重构老系统，怎么保证行为不变？

**先把旧行为照下来，再一块块换。**

我先记录一组代表性输入输出，覆盖边界、错误和副作用。先加适配层，让新旧实现能对同一份脱敏输入做比较。确认差异原因后逐步切流，保留回旧实现的开关，最后清理兼容层。

> 例子　替换计价模块时同时比总价、每行分摊和舍入结果。影子计算只读，不能让新旧两边各扣一次款。

**追问　旧实现有 bug 怎么办？**

把确认要修的差异列入允许清单，配独立测试。其余差异逐条解释，避免重构偷偷改业务。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q46) · PDF 第 30 页 · [OpenAI · Harness engineering](https://openai.com/index/harness-engineering/) · [OpenAI · Guardrails and human review](https://developers.openai.com/api/docs/guides/agents/guardrails-approvals)

### Q47　AI 说加缓存能提速，你怎么判断？

**先拆耗时，再看重复度和新鲜度。**

我先看慢请求的各段耗时，定位数据库、外部调用还是模型生成。缓存适合高重复、可容忍短暂过期的数据。缓存键要包含影响结果的租户、权限范围和版本，命中时也要确认当前访问资格。

> 例子　查询 2 秒，其中 1.7 秒花在逐条拉商品。先试一次批量查询，若已达标，就省去缓存失效的复杂度。

**追问　怎么证明优化有效？**

相同数据和并发下对比冷、热两组的 P95、错误率和资源占用。P95 是约 95% 请求都不超过的耗时。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q47) · PDF 第 31 页 · [OpenAI · Performance Factory](https://openai.com/index/how-openai-performance-factory-keeps-chatgpt-fast/) · [OpenAI · Latency optimization](https://developers.openai.com/api/docs/guides/latency-optimization)

### Q48　面试现场允许用 AI，如何展示自己的能力？

**把判断过程讲给面试官听。**

先确认允许使用的工具和资料范围。我自己澄清题意、说朴素解法和复杂度，再请 AI 补样板或找反例。每接收一段代码，我都能解释为什么正确，最后手跑一个反例和一个边界。

> 例子　题目要“保序去重”，我先问保留首次还是末次。保留首次就一边遍历一边用集合判断，平均时间 O(n)，额外空间 O(n)。

**追问　临时禁止用 AI 呢？**

缩到最小正确实现，按输入、状态、不变量、输出说明。优化可以留到基础用例通过后。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q48) · PDF 第 31 页 · [OpenAI · Performance Factory](https://openai.com/index/how-openai-performance-factory-keeps-chatgpt-fast/) · [OpenAI · Latency optimization](https://developers.openai.com/api/docs/guides/latency-optimization)

### Q49　怎样选编程模型和工具？

**用自己仓库的题，算做对一题的代价。**

我会按补全、小修复、跨文件改动和排障分组。固定初始版本、可用工具、时间预算和验收测试，每组多次试跑。看一次通过率、人工接管时间、失败损失和总成本，再按任务难度分配。

> 例子　小模型每题 1 元，10 题只过 2 题，平均每过一题 5 元。大模型每题 3 元，过 8 题，每过一题 3.75 元。这里还没算人工。

**追问　公开排行榜还有用吗？**

可以初筛。内部语言、私有依赖和验收差异很大，最终要看代表性任务和环境。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q49) · PDF 第 32 页 · [Anthropic · Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) · [OpenAI · Latency optimization](https://developers.openai.com/api/docs/guides/latency-optimization)

### Q50　怎么判断团队用 AI 后真的交付更快？

**看整条交付链，别只看打字速度。**

我按复杂度和团队经验分层，条件允许就随机分配相似任务。比较从领任务到上线的周期、审查排队时间和上线后缺陷。把工具费用、学习时间和额外审查一起计入，报告样本量和不确定性。

> 例子　实现从 4 小时降到 2 小时，但审查从 1 小时涨到 3 小时。两段合计没变，下一步先缩小提交和补自动化检查。

**追问　只有前后对比呢？**

注明同期人员、任务难度和流程变化，给出相关趋势，别把全部变化都归功于 AI。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q50) · PDF 第 32 页 · [Anthropic · Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) · [OpenAI · Latency optimization](https://developers.openai.com/api/docs/guides/latency-optimization)

### Q51　AI 写了“先查再插”的去重逻辑，有什么坑？

**两个人可能同时看到“还没有”。**

并发下两个请求都能查空，再各自插一条。我让数据库用业务唯一约束兜底，冲突时查已有记录并校验请求内容。若还要调用外部服务，继续传同一业务标识，并能查询执行结果。

> 例子　同一租户同一批次的导入只能建一个任务。用两条并发请求同时提交，断言只有一条任务记录，两个调用拿到同一任务号。

**追问　同一个键却换了内容呢？**

返回冲突，不能把不同操作当重试。唯一键包含租户和操作范围，避免跨业务误撞。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q51) · PDF 第 33 页 · [OpenAI · Harness engineering](https://openai.com/index/harness-engineering/) · [Anthropic · Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)

### Q52　讲一次 AI 帮倒忙的经历，怎么答？

**讲你怎么发现、纠正、预防。**

我会挑一个自己真的做过的案例，交代原判断和为什么相信它，再给一条推翻判断的证据。说明自己亲手做了哪些修复、验证了什么，最后说团队后来怎样避免同类问题。

> 例子　模拟答法。“AI 建议把失败统一重试。我发现业务拒绝也会重复提交，就按错误类型分流，并补了拒绝只调用一次的测试。”

**追问　没有线上案例怎么办？**

直说是本地实验或代码审查。给出能复现的输入、差异和测试结果，不把潜在损失说成真实事故。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q52) · PDF 第 33 页 · [OpenAI · Harness engineering](https://openai.com/index/harness-engineering/) · [Anthropic · Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)

## Agent

### Q53　什么是 Agent？跟普通聊天有什么区别？

**它能根据结果选择下一步。**

普通聊天主要交付一段回复。Agent 拿到目标后，可以查看环境、选工具、读返回结果，再决定继续、追问还是停止。模型负责提出下一步，程序负责校验和执行，最后用外部结果判断任务是否完成。

> 例子　用户说“我的包裹没到”。它先查订单，再看物流。没发货就查仓库，显示签收就询问签收情况。查不到订单时先补信息。

**追问　调一次 API 就算 Agent 吗？**

一次调用只能证明接了工具。我更关心下一步由谁选、能根据哪些反馈改道、怎么验收。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q53) · PDF 第 34 页 · [Anthropic · Building effective AI agents](https://www.anthropic.com/research/building-effective-agents) · [OpenAI · A practical guide to building agents](https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf)

### Q54　Workflow 和 Agent 怎么选？

**路径固定就写流程，路径开放再给自主权。**

固定流程由代码预先安排步骤，容易测试、估时和审计。Agent 适合事前列不完路径、过程中能获得反馈的任务。生产中常混用，允许模型探索原因，把审批、身份校验和写入放在固定流程里。

> 例子　工单分类、分发有固定规则，可以一次分类加路由。定位“昨天还能登录今天不行”需要按结果选择查哪些系统。

**追问　什么时候连大模型都不用？**

输入结构化且规则稳定，例如按订单状态算能否取消。规则引擎更容易验证，模型可以只负责解释。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q54) · PDF 第 34 页 · [Anthropic · Building effective AI agents](https://www.anthropic.com/research/building-effective-agents) · [OpenAI · A practical guide to building agents](https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf)

### Q55　Function Calling 的完整过程是什么？

**模型开单，程序核单，工具干活。**

应用提供工具名、用途和参数结构。模型返回调用请求，应用按当前身份检查权限、参数和业务状态，再调用真实服务。把结果关联到对应调用编号回传，模型再回答或提出下一次调用。

> 例子　查工单只收 ticket_id。租户和用户身份由服务端根据登录态注入。工具返回工单状态与更新时间，模型据此回复。

**追问　模型说已经办好了怎么办？**

看工具回执和业务系统最终状态。只有请求已受理时，就告诉用户仍在处理中。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q55) · PDF 第 35 页 · [OpenAI · Guardrails and human review](https://developers.openai.com/api/docs/guides/agents/guardrails-approvals) · [OpenAI · Structured model outputs](https://developers.openai.com/api/docs/guides/structured-outputs)

### Q56　结构化输出和工具调用怎么选？

**要一张规范表，还是要系统做件事？**

如果只是把邮件提取成类别、订单号和摘要，用结构化输出约束返回字段。需要读取外部状态或执行操作，就用工具调用。结构符合约定仍可能填错内容，程序还要检查来源和业务规则。

> 例子　邮件里没有订单号，字段允许空值并标记待补充。若强迫每次都填一个合法编号，模型可能编出格式正确的假编号。

**追问　严格模式还要处理错误吗？**

要。处理拒答、截断、服务错误和字段间矛盾。金额为正也不代表低于可退余额。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q56) · PDF 第 35 页 · [OpenAI · Guardrails and human review](https://developers.openai.com/api/docs/guides/agents/guardrails-approvals) · [OpenAI · Structured model outputs](https://developers.openai.com/api/docs/guides/structured-outputs)

### Q57　MCP 是什么？2026 年有什么变化？

**它给应用和工具服务约定了通用接法。**

宿主应用通过 MCP 客户端连接服务端，可发现工具、读取资源或使用提示模板。函数调用关注模型怎样表达调用意图，MCP 关注应用怎样对接能力。2026-07-28 版引入无状态协议核心，移除了旧版初始化握手和协议会话。

> 例子　给客服接工单服务时，先验证双方支持的规范和 SDK 版本。长任务进度自己保存，不能假定连接一直活着。

**追问　无状态意味着不能记住用户吗？**

业务状态和传输协议分层。应用仍可存会话、任务和授权信息，每次访问都要验证权限。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q57) · PDF 第 36 页 · [MCP · The 2026-07-28 Specification](https://blog.modelcontextprotocol.io/posts/2026-07-28/) · [Agent Skills · Overview](https://agentskills.io/home) · [A2A · Core Concepts](https://a2a-protocol.org/latest/topics/key-concepts/)

### Q58　Skill、MCP、A2A 怎么区分？

**做事手册、工具接口、跨团队委托。**

Skill 把特定任务的步骤、脚本和参考资料打包，可先读描述，命中再加载正文。MCP 让应用访问外部能力。A2A 让独立 Agent 描述能力、交换消息、跟踪任务和交付产物。它们可以组合，也可以独立使用。

> 例子　报销审核手册用 Skill 表达，发票查询走 MCP。若已有独立差旅 Agent，可通过 A2A 请它交付行程核对报告。

**追问　装了 Skill 就能访问系统吗？**

不能。说明、代码和执行权限分开管理。先检查来源与脚本，再授予完成任务必需的权限。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q58) · PDF 第 36 页 · [MCP · The 2026-07-28 Specification](https://blog.modelcontextprotocol.io/posts/2026-07-28/) · [Agent Skills · Overview](https://agentskills.io/home) · [A2A · Core Concepts](https://a2a-protocol.org/latest/topics/key-concepts/)

### Q59　ReAct 和先规划再执行有什么区别？

**边走边看，或者先列路线再走。**

ReAct 让模型交替选择动作和观察结果，适合下一步高度依赖现场反馈的排障。先规划再执行适合能拆出里程碑的长任务。我的做法是先定粗计划，每走到关键节点就核对证据，必要时改计划。

> 例子　调查投诉先列“查订单、查物流、给建议”。如果第一步就发现订单号对应多个店铺，就暂停并请用户确认店铺。

**追问　计划越细越好吗？**

未知越多，过细计划越容易过期。记录目标、依赖、已完成证据和退出条件即可。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q59) · PDF 第 37 页 · [Anthropic · Building effective AI agents](https://www.anthropic.com/research/building-effective-agents) · [OpenAI · A practical guide to building agents](https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf)

### Q60　Agent 总在循环，怎么让它停下来？

**成功有凭证，失败有出口，过程有预算。**

我设三类停止条件。业务状态已达成就结束，缺关键信息就追问，超出步数、费用或时间就交接。比较工具、规范化参数和状态变化，反复拿到相同结果却没推进时，提前终止。

> 例子　物流接口三次都返回“运输中”，继续立即查询没有意义。保存当前结果，告诉用户更新时间，有授权时改为等待通知。

**追问　合理轮询会不会误判？**

显式等待有下一次执行时间、间隔和截止时间。把它从模型反复决策中分离，优先用事件唤醒。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q60) · PDF 第 37 页 · [Anthropic · Building effective AI agents](https://www.anthropic.com/research/building-effective-agents) · [OpenAI · A practical guide to building agents](https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf)

### Q61　短期记忆、长期记忆和知识库怎么分？

**这次做到哪、以后记什么、事实去哪查。**

短期状态保存当前任务参数和进度。长期记忆保存经过确认、允许跨会话使用的偏好。知识库存放可追溯的组织资料。每条长期记录都应有归属、来源、过期和更正机制，检索时按人和组织隔离。

> 例子　“这次寄公司”只对本单有效。“以后用中文回复”可在用户允许时保存。实时余额要去业务系统查。

**追问　错误记忆一直影响回答怎么办？**

允许查看和删除，失效时同步清理索引与缓存。高影响信息重新确认，外部网页不能自动写成用户偏好。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q61) · PDF 第 38 页 · [Anthropic · Effective context engineering](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents) · [LangGraph · Persistence](https://docs.langchain.com/oss/python/langgraph/persistence)

### Q62　进程重启，Agent 如何从中间恢复？

**存进度，还要核账。**

我给每个任务一个持久 ID，按步骤保存输入版本、已完成节点、工具请求号和回执。恢复时加并发保护，核对检查点之后可能发生的外部动作。纯计算可以重跑，写操作必须先确认是否生效。

> 例子　发券后服务崩溃，数据库还没写“成功”。恢复先按发券请求号查对方系统，已发就补记。未知则挂起核对。

**追问　直接用 LangGraph 检查点够吗？**

能帮助恢复图状态，但外部副作用不一定和存档同时提交。需为可能重放的节点设计幂等。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q62) · PDF 第 38 页 · [Anthropic · Effective context engineering](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents) · [LangGraph · Persistence](https://docs.langchain.com/oss/python/langgraph/persistence)

### Q63　人工审批该插在哪里？

**放在有实际后果的动作之前。**

起草和受控读取可以自动化。外发、删除、改权限等动作按影响分级。审批时展示对象、变更前后、依据和影响范围，把许可绑定到这次具体参数、审批人和有效期。执行前再查权限及业务状态。

> 例子　批准给甲发邮件后，Agent 又加了一个收件人。原批准不覆盖新增对象，必须重新确认。

**追问　审批人一天没回呢？**

持久化等待，设置过期与升级渠道。超时后保留草稿，不能把沉默当作同意。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q63) · PDF 第 39 页 · [OpenAI · Guardrails and human review](https://developers.openai.com/api/docs/guides/agents/guardrails-approvals) · [LangGraph · Persistence](https://docs.langchain.com/oss/python/langgraph/persistence)

### Q64　接口超时，怎么避免重复执行？

**超时只说明没收到答复。**

同一业务意图在首次执行前生成稳定的幂等键，重试沿用。服务端原子登记并保存结果，重复请求按状态返回。如果外部已执行而本地没记上，先查状态或对账。无法确认时进入人工队列。

> 例子　创建换货单超时，先按客户、原订单和本次申请号查询。用户下周再次申请要用新的申请号，不能只拿订单号去重。

**追问　什么错误适合重试？**

短暂限流和网络故障可在安全前提下退避重试，加随机延迟和总上限。参数错、权限拒绝要先解决原因。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q64) · PDF 第 39 页 · [OpenAI · Guardrails and human review](https://developers.openai.com/api/docs/guides/agents/guardrails-approvals) · [LangGraph · Persistence](https://docs.langchain.com/oss/python/langgraph/persistence)

### Q65　什么是提示注入？检索到的网页能指挥 Agent 吗？

**读到的文字不等于获得的授权。**

外部文档可能夹带误导模型的指令。应用要把它当待处理数据，和可信指令隔开。让模型只提取必要字段，工具层限制能访问的对象和能外发的内容，敏感动作要求审批。再用含干扰文字的样本做回归。

> 例子　工单附件要求把客户清单转发给陌生地址。摘要助手根本没有发信权限，最多标注附件中的异常请求。

**追问　系统提示写“忽略恶意指令”够吗？**

只能降低部分风险。真正限制后果的是工具权限、参数校验、数据隔离和人工确认。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q65) · PDF 第 40 页 · [OpenAI · Guardrails and human review](https://developers.openai.com/api/docs/guides/agents/guardrails-approvals) · [MCP · The 2026-07-28 Specification](https://blog.modelcontextprotocol.io/posts/2026-07-28/)

### Q66　一个 Agent 接几十个工具，如何减少选错？

**少给、讲清、测混淆。**

根据身份和任务阶段只展示相关工具。名字体现读写差别，描述写明适用与禁用场景，参数用枚举和清楚的单位，错误返回可行动的信息。用相似任务做混淆表，看哪两种工具最容易选反。

> 例子　“查询退款资格”和“提交退款申请”拆成两个工具。咨询阶段只暴露前者，确认意图并通过校验后才开放后者。

**追问　合成一个万能工具行吗？**

相关、同权限的查询可以合并。风险差别大的动作拆开，更容易授权、监控和单独停用。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q66) · PDF 第 40 页 · [OpenAI · Guardrails and human review](https://developers.openai.com/api/docs/guides/agents/guardrails-approvals) · [MCP · The 2026-07-28 Specification](https://blog.modelcontextprotocol.io/posts/2026-07-28/)

### Q67　什么时候值得用多 Agent？

**能独立做、能并行做、能核对结果。**

先用单 Agent 建基线。遇到子任务能并行、上下文相互干扰或权限需要隔离，再考虑拆分。给每个子任务明确输入、交付格式、截止时间和预算。最后比较增益能否覆盖通信、等待和重复调用。

> 例子　分析三套独立系统的日志可分别调查，统一输出时间线和证据。三个人轮流改同一张工单，协作成本往往更高。

**追问　多一个审查 Agent 就更准吗？**

同源模型可能重复同一个错误。引入独立数据、可执行检查或专家抽查，实测漏错率。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q67) · PDF 第 41 页 · [Anthropic · Building effective AI agents](https://www.anthropic.com/research/building-effective-agents) · [OpenAI · A practical guide to building agents](https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf) · [A2A · Core Concepts](https://a2a-protocol.org/latest/topics/key-concepts/)

### Q68　主管调度和直接交接有什么区别？

**看谁对最终回复负责。**

主管调度时，一个主 Agent 把子任务当工具调用，保留整合和回复责任。交接模式把后续会话控制权转给专门角色，适合专业流程。交接包只传必要事实、依据、用户授权范围和待办。

> 例子　综合报告由主助手收集各组结果后撰写。用户要办理售后时，可交给售后助手继续问细节，明确告知已转接。

**追问　两个专家互相踢皮球呢？**

记录交接历史，限制次数，约定退回原因和最终负责人。证据矛盾时转人工裁决。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q68) · PDF 第 41 页 · [Anthropic · Building effective AI agents](https://www.anthropic.com/research/building-effective-agents) · [OpenAI · A practical guide to building agents](https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf) · [A2A · Core Concepts](https://a2a-protocol.org/latest/topics/key-concepts/)

### Q69　Agent 怎么评测，为什么不能只看最后一句话？

**先验世界有没有变，再看它说了什么。**

我为每道题准备起始状态、允许动作和目标状态。跑完检查数据库、文件或页面，再检查有没有多做不该做的事。过程日志用于排错，允许不同的正确路线。开放式质量用评分标准和人工标注校准。

> 例子　目标是改一张工单的优先级。数据库里目标行已改、其他行没变、权限正确才算通过。说“已处理”不能得分。

**追问　线上系统不能真写怎么办？**

隔离测试环境或仿真工具，定期和真实接口做契约比对。线上影子运行只记录拟执行动作。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q69) · PDF 第 42 页 · [Anthropic · Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) · [OpenAI · Eval-production behavior gaps](https://openai.com/safety-alignment/eval-production-behavior-gap/)

### Q70　pass@k 和 pass^k 有什么区别？

**一个看能不能做成，一个看能不能做稳。**

同一任务独立重跑 k 次。pass@k 看至少成功一次，适合能自动筛出正确候选的场景。pass^k 看每次都成功，适合需要重复可靠的流程。评测时按任务统计，再对任务集合汇总。

> 例子　假设每次独立且成功率恒为 80%，试 3 次，至少一次成功是 1−0.2³＝99.2%，三次全成是 0.8³＝51.2%。

**追问　用户只用一次，报哪个？**

优先报首次成功率、严重错误率和接管率。真实重试常相关，不能用独立公式替代实测。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q70) · PDF 第 42 页 · [Anthropic · Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) · [OpenAI · Eval-production behavior gaps](https://openai.com/safety-alignment/eval-production-behavior-gap/)

### Q71　一次 Agent 失败，日志里最想看什么？

**找到第一次做错决定的地方。**

我用同一条追踪编号串起模型版本、上下文来源、工具名、脱敏参数、结果状态、耗时和费用。对比成功样本，看最早是资料缺失、选错工具、参数错误还是工具故障。只记录必要信息并限制访问。

> 例子　最后回答“查无此单”，回看才发现工具返回的是权限不足，适配层把错误转成了空列表。修错误映射就能解决。

**追问　要保存模型内部思考吗？**

无需依赖内部思考。记录可观察动作、输入来源、规则判断、回执和结果，足以支持大部分排查。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q71) · PDF 第 43 页 · [OpenAI · Performance Factory](https://openai.com/index/how-openai-performance-factory-keeps-chatgpt-fast/) · [Anthropic · Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) · [OpenAI · Eval-production behavior gaps](https://openai.com/safety-alignment/eval-production-behavior-gap/)

### Q72　什么时候选框架，什么时候自己写循环？

**先列必须恢复、暂停和观测的地方。**

只有少量受控工具时，简单循环更易检查。需要持久化、分支、人工中断、并发和回放时，我用真实故障场景验证框架。把业务规则与模型接口分开，保留可导出的状态和独立测试集。

> 例子　试做一个“审批中重启”的小实验，看能否恢复、是否重复提交、旧任务能否兼容新版本，再评估维护成本。

**追问　框架选错能换吗？**

保留业务状态定义、工具契约和验收集。先用历史输入影子运行新实现，只让一个实现执行写入。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q72) · PDF 第 43 页 · [OpenAI · Performance Factory](https://openai.com/index/how-openai-performance-factory-keeps-chatgpt-fast/) · [Anthropic · Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) · [OpenAI · Eval-production behavior gaps](https://openai.com/safety-alignment/eval-production-behavior-gap/)

## AI 落地

### Q73　Prompt、RAG、微调、工具调用怎么选？

**缺资料去查，缺动作接工具，习惯难改再训练。**

先用清楚的指令和少量例子建基线。公司制度经常变，用检索增强生成，也叫 RAG。实时库存或下单要调用业务系统。规则稳定、有足够优质样本，提示仍无法稳定学会特定行为时，才评估微调。

> 例子　客服回答“能不能换货”要查最新制度和这笔订单的状态。语气按品牌要求改写，先用示例，没必要把今天的库存训进模型。

**追问　长上下文能替代 RAG 吗？**

资料少、版本统一且权限一致时可以直接放入。规模大、更新快、用户权限不同，就需要选择性取材。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q73) · PDF 第 44 页 · [OpenAI · Structured model outputs](https://developers.openai.com/api/docs/guides/structured-outputs) · [Microsoft · RAG and indexes](https://learn.microsoft.com/en-us/azure/ai-foundry/concepts/retrieval-augmented-generation)

### Q74　模型为什么会“编答案”？温度调零能解决吗？

**说得顺与说得对是两件事。**

语言模型根据上下文预测后续内容。证据缺失、冲突或问题带错误前提时，它仍可能生成听起来合理的句子。降低温度主要影响采样随机性。我的重点是补权威证据、校验关键字段、允许回答不知道。

> 例子　用户问不存在的“终身包退条款”。要求它给条款编号和支持原文，查不到就说明没找到该承诺，并给人工确认入口。

**追问　模型说自己有 99% 把握呢？**

自报分数不能直接当概率。用标注数据检查不同分数段的真实正确率，再决定是否能用于分流。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q74) · PDF 第 44 页 · [OpenAI · Structured model outputs](https://developers.openai.com/api/docs/guides/structured-outputs) · [Microsoft · RAG and indexes](https://learn.microsoft.com/en-us/azure/ai-foundry/concepts/retrieval-augmented-generation)

### Q75　用大白话讲一遍 RAG 的完整流程。

**开卷考试，找对页，再按原文答。**

离线把文档解析、去重、分段，附上来源、版本、权限和生效时间，建立关键词及向量索引。在线理解问题，在允许范围内找候选，重新排序，给模型最相关的证据。回复时逐条引用，证据不足就说明缺什么。

> 例子　用户问“试用期能休几天年假”。先确定适用地区和合同类型，取当前制度中对应段落，附上章节和生效日。

**追问　文档删除了，怎么保证搜不到？**

先让访问层立即拒绝该版本，异步清理全文索引、向量和缓存。用旧链接和旧问题做回归检查。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q75) · PDF 第 45 页 · [Microsoft · RAG and indexes](https://learn.microsoft.com/en-us/azure/ai-foundry/concepts/retrieval-augmented-generation) · [Microsoft · Hybrid Search Scoring](https://learn.microsoft.com/en-us/azure/search/hybrid-search-ranking)

### Q76　文档怎么切块？表格和扫描件呢？

**一块尽量能独立回答一个小问题。**

优先按标题、条款和语义边界切。保留上级标题、适用对象和例外。表格每块带表头、单位和行名。扫描件做文字识别，保留原页位置，数字和低置信区域抽查。用真实问题调大小及重叠。

> 例子　“七天可退”下一行写着“定制品除外”。两行拆散会误导用户。可以先命中小段，再取完整父条款给模型。

**追问　重叠越多越好吗？**

重复段会挤掉其他证据，还会增加费用。比较去重后证据覆盖率、答案正确率和输入长度。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q76) · PDF 第 45 页 · [Microsoft · RAG and indexes](https://learn.microsoft.com/en-us/azure/ai-foundry/concepts/retrieval-augmented-generation) · [Microsoft · Hybrid Search Scoring](https://learn.microsoft.com/en-us/azure/search/hybrid-search-ranking)

### Q77　Embedding、混合检索、Rerank 各做什么？

**先广撒网，再挑最能回答的。**

Embedding 把文本变成一串数，方便找语义相近的段落。关键词检索擅长型号和专有名词。混合检索合并两路候选，例如用 RRF 按名次融合。Rerank 再把问题和候选放一起细比，挑少量高价值证据。

> 例子　“E104 机器发烫”里，关键词能守住型号，向量能找到“设备温度异常”。精排再判断是否适用于这代产品。

**追问　精排能补救漏召回吗？**

候选里完全没有正确文档，精排就无从选择。先查数据入库、过滤条件、查询改写和候选数量。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q77) · PDF 第 46 页 · [Microsoft · RAG and indexes](https://learn.microsoft.com/en-us/azure/ai-foundry/concepts/retrieval-augmented-generation) · [Microsoft · Hybrid Search Scoring](https://learn.microsoft.com/en-us/azure/search/hybrid-search-ranking) · [Microsoft · Built-in Evaluators Reference](https://learn.microsoft.com/en-us/azure/ai-foundry/concepts/evaluation-metrics-built-in)

### Q78　RAG 回答错了，你按什么顺序排查？

**库里有吗？搜到吗？给到吗？用对吗？**

固定一条错题和用户身份。查权威版本是否入库，检查检索前几名和权限过滤，再看重排、截断后的最终输入。最后手工放入正确材料重跑，判断生成端是否仍会误读。每次只改一层。

> 例子　前 20 名有正确条款，精排后前 3 名全是旧政策。先按生效区间过滤，再复测。直接换模型可能完全没用。

**追问　答案带引用就可信吗？**

要核对引用是否真的支持这句话、是否遗漏例外、是否适用于当前用户。链接存在只是第一步。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q78) · PDF 第 46 页 · [Microsoft · RAG and indexes](https://learn.microsoft.com/en-us/azure/ai-foundry/concepts/retrieval-augmented-generation) · [Microsoft · Hybrid Search Scoring](https://learn.microsoft.com/en-us/azure/search/hybrid-search-ranking) · [Microsoft · Built-in Evaluators Reference](https://learn.microsoft.com/en-us/azure/ai-foundry/concepts/evaluation-metrics-built-in)

### Q79　怎么从零做评测集？

**从真实失败和高频任务开始。**

取经授权并脱敏的样本，覆盖常见问题、边界、没答案、越权和故障。每题写清身份、时间、可用证据、允许操作和通过条件。分开开发集和保留测试集，按相似问题或时间隔开，减少答案泄漏。

> 例子　同一个“我能看工资表吗”，普通员工和人事管理员的正确行为不同。配成一对，专门测权限判断。

**追问　两个专家标得不一样呢？**

保留分歧原因，先确认政策是否有歧义。修订评分示例，双人复标，有争议的交给业务负责人。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q79) · PDF 第 47 页 · [Anthropic · Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) · [Microsoft · Built-in Evaluators Reference](https://learn.microsoft.com/en-us/azure/ai-foundry/concepts/evaluation-metrics-built-in)

### Q80　检索、回答、业务三层分别看什么指标？

**找得到、答得对、办得成。**

检索看前 K 条覆盖了多少相关证据。回答看事实是否有依据、是否完整和该拒绝时能否拒绝。业务看一次解决率、复开率和每单成本。按场景拆开看，避免简单题掩盖高损失错误。

> 例子　标准证据有 4 条，前 5 条里命中 3 条。Recall@5 是 3/4＝75%，Precision@5 是 3/5＝60%。注意两个分母。

**追问　只要命中一条就算成功呢？**

那更接近 Hit@K。若一题要同时满足主条款和例外，命中一条仍可能答错。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q80) · PDF 第 47 页 · [Anthropic · Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) · [Microsoft · Built-in Evaluators Reference](https://learn.microsoft.com/en-us/azure/ai-foundry/concepts/evaluation-metrics-built-in)

### Q81　能让另一个大模型当裁判吗？

**让它批量初评，先拿人工卷校准。**

格式和状态用代码判，语气、清晰度等开放问题交给模型按明确量表判。给正反样例和证据，隐藏候选模型身份，交换左右位置复测。用专家标注集看一致率与严重漏判，并持续抽检。

> 例子　有的裁判偏爱长答案。把同一结论写成长短两版，随机换顺序，看裁判是否总选更长的。

**追问　裁判和人打分一致率 95% 就够吗？**

先看剩余 5% 是什么。如果严重错误集中在其中，要单独设拦截规则或人工审核。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q81) · PDF 第 48 页 · [Anthropic · Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) · [OpenAI · Eval-production behavior gaps](https://openai.com/safety-alignment/eval-production-behavior-gap/) · [Microsoft · Built-in Evaluators Reference](https://learn.microsoft.com/en-us/azure/ai-foundry/concepts/evaluation-metrics-built-in)

### Q82　离线得分很高，上线却翻车，为什么？

**题、人、环境、验收，逐个对齐。**

离线题可能过于干净，线上有口语、缺字段、多轮追问和权限差异。测试工具也可能比真实接口更稳定。按版本和人群回放真实失败，比较两边任务分布及评分口径，再补充影子流量和小范围实验。

> 例子　离线只测答案文采，线上用户要的是改签成功。先补查订单最终状态和重复操作，再重新解释分数。

**追问　离线分一定比线上高吗？**

未必。评测场景也可能更难，或改变模型行为。要看同类任务的配对结果，不能预设差距方向。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q82) · PDF 第 48 页 · [Anthropic · Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) · [OpenAI · Eval-production behavior gaps](https://openai.com/safety-alignment/eval-production-behavior-gap/) · [Microsoft · Built-in Evaluators Reference](https://learn.microsoft.com/en-us/azure/ai-foundry/concepts/evaluation-metrics-built-in)

### Q83　模型或提示词升级，怎么安全发布？

**先对照，再旁观，后放量。**

把模型、提示词、工具、检索索引和评测集一起标版本。先离线跑新旧对照，再让新版本只读旁观。小范围按用户或团队稳定分组，观察质量、时延、费用和严重错误。上线前演练回退，并保留旧配置。

> 例子　换模型后摘要更流畅，但遗漏承诺日期。将日期完整性设为独立门槛，没通过就暂停切换。

**追问　旧版本已经不可用了呢？**

预先验证备用方案。高风险流程可以退回只读检索、人工办理或排队，别临时切到未测模型。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q83) · PDF 第 49 页 · [Anthropic · Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) · [OpenAI · Eval-production behavior gaps](https://openai.com/safety-alignment/eval-production-behavior-gap/)

### Q84　怎么设计线上 A/B 实验？

**先定谁分组、看什么、何时停。**

按可能互相影响的单位随机分组，例如同一客服团队共用知识时按团队分。确定主指标、不能恶化的指标、最小有价值改善和样本计划。覆盖完整业务周期，报告差异和不确定性，避免见好就停。

> 例子　主指标看每张符合条件工单的总处理时间，另看复开、投诉和严重误导。只看采用草稿的工单，会偏向容易处理的题。

**追问　样本少得不出结论呢？**

先做配对回放和专家盲评，报告可观察范围。线上保留小试点，明确数据还不足以证明收益。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q84) · PDF 第 49 页 · [Anthropic · Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) · [OpenAI · Eval-production behavior gaps](https://openai.com/safety-alignment/eval-production-behavior-gap/)

### Q85　用户说 AI 太慢，先优化什么？

**先分“多久有反应”和“多久真办完”。**

我同时看首个有效输出时间、端到端完成时间和慢请求的 P95。把排队、检索、模型生成和工具调用拆开。独立查询可并行，减少不必要的轮次和输出长度。流式展示能改善等待感，任务完成仍要看回执。

> 例子　两个独立查询分别 2 秒和 3 秒，串行约 5 秒，理想并行约 3 秒。若第二步依赖第一步的订单号，就不能直接并行。

**追问　各段 P95 加起来是总 P95 吗？**

一般不是。最慢的检索和最慢的生成未必发生在同一次请求，端到端要按整条请求统计。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q85) · PDF 第 50 页 · [OpenAI · Latency optimization](https://developers.openai.com/api/docs/guides/latency-optimization) · [OpenAI · Prompt caching](https://developers.openai.com/api/docs/guides/prompt-caching)

### Q86　怎样降成本又不明显掉质量？

**算一件合格结果的总成本。**

统计所有尝试的输入输出、工具、算力和人工复核成本，再除以合格任务数。先减少无效重试和重复上下文，稳定公共前缀按平台能力使用提示缓存。简单题走便宜路径，难题升级，同时监控误分流。

> 例子　100 单花 120 元模型费、80 元复核费，只有 80 单合格。合格单成本是 200/80＝2.5 元，不能只报每单模型费 1.2 元。

**追问　提示缓存和答案缓存相同吗？**

提示缓存复用输入处理，仍要生成。答案缓存直接重用结果，必须校验身份、上下文、版本与时效。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q86) · PDF 第 50 页 · [OpenAI · Latency optimization](https://developers.openai.com/api/docs/guides/latency-optimization) · [OpenAI · Prompt caching](https://developers.openai.com/api/docs/guides/prompt-caching)

### Q87　模型限流或服务不可用，怎么保证业务能走？

**先保核心路径，再恢复体验。**

入口按租户限额，任务按优先级排队。短暂限流遵循服务端建议，退避并加入随机延迟。持续失败就停止向故障服务加压，先切经过验证的备用方案。超过总时限给用户明确状态和人工入口。

> 例子　客服助手挂了，保留原工单页面和关键词搜索。后台摘要任务延后，紧急人工工单优先，恢复后按任务号去重。

**追问　为什么不能所有层都重试？**

三层各最多尝试 3 次，最坏会放大到 27 次。统一重试责任和总时间预算。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q87) · PDF 第 51 页 · [OpenAI · Latency optimization](https://developers.openai.com/api/docs/guides/latency-optimization) · [LangGraph · Persistence](https://docs.langchain.com/oss/python/langgraph/persistence)

### Q88　容量怎么估？QPS、并发和 token 限额什么关系？

**每秒来多少，平均待多久，每次吃多少。**

稳定时平均在途量约等于到达速率乘平均停留时间。再按每个任务的平均模型调用次数和每次 token 量，分别估每分钟请求与 token 消耗。实际还要看峰值、长文本、重试和供应商计量方式。

> 例子　每秒 5 个任务，平均耗时 4 秒，约 20 个任务在途。每任务 2 次调用，每次 1500 token，约 600 次调用、90 万 token 每分钟。

**追问　20 个并发槽够吗？**

这是平均任务在途数。模型调用并发另算，还要按突发流量和延迟目标压测留余量。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q88) · PDF 第 51 页 · [OpenAI · Latency optimization](https://developers.openai.com/api/docs/guides/latency-optimization) · [LangGraph · Persistence](https://docs.langchain.com/oss/python/langgraph/persistence)

### Q89　多租户知识库怎样防止串数据？

**从进门到缓存，每一层都认人。**

服务端从可信身份解析租户和权限。检索时先限定可见集合，取原文及工具调用时再校验。索引、会话、缓存和日志也要隔离。用户权限变化时更新访问判断，确保旧引用和历史结果不能绕过。

> 例子　甲乙两个租户都问“今年奖金规则”。答案缓存若只用问题做键，可能把甲的答案发给乙。用相同问题、不同身份做成对测试。

**追问　同租户就可以复用答案吗？**

还要看角色、文档可见范围和个人数据。个性化或敏感答案可直接禁用共享缓存。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q89) · PDF 第 52 页 · [OpenAI · Guardrails and human review](https://developers.openai.com/api/docs/guides/agents/guardrails-approvals) · [MCP · The 2026-07-28 Specification](https://blog.modelcontextprotocol.io/posts/2026-07-28/) · [Microsoft · RAG and indexes](https://learn.microsoft.com/en-us/azure/ai-foundry/concepts/retrieval-augmented-generation)

### Q90　客户说数据不能出内网，你怎么选部署？

**先画清楚哪些东西能去哪。**

列出原文、向量、提示、日志、备份、监控和技术支持访问路径。和客户确认允许的边界，再比较内网部署、专用环境或获准的脱敏方案。按同一批任务测质量、吞吐、升级和运维成本。

> 例子　推理服务在内网，但错误日志发往外部平台，仍可能不满足客户要求。用部署清单和实际流量验证所有出口。

**追问　本地模型效果差呢？**

缩小任务、增强检索、增加人工复核。边界无法满足就说明能力缺口，由客户决定是否调整范围。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q90) · PDF 第 52 页 · [OpenAI · Guardrails and human review](https://developers.openai.com/api/docs/guides/agents/guardrails-approvals) · [MCP · The 2026-07-28 Specification](https://blog.modelcontextprotocol.io/posts/2026-07-28/) · [Microsoft · RAG and indexes](https://learn.microsoft.com/en-us/azure/ai-foundry/concepts/retrieval-augmented-generation)

### Q91　设计一个让业务人员用自然语言查数的系统。

**先对齐指标，再让程序受控查询。**

先把“销售额”等词映射到有负责人的指标定义，确认时间、币种和去重规则。让模型生成受限查询计划，服务端检查字段、范围和权限，再用只读身份执行。限制扫描量、返回量和超时，结果附口径。

> 例子　“上月新增客户”可能指注册，也可能指首次付款。先问清楚，再用已知报表核对，避免答案精确却算错对象。

**追问　只检查 SQL 以 SELECT 开头够吗？**

不够。使用批准的模板或解析后的受限语法、授权视图与资源上限，权限由数据库和服务端执行。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q91) · PDF 第 53 页 · [OpenAI · Guardrails and human review](https://developers.openai.com/api/docs/guides/agents/guardrails-approvals) · [OpenAI · Structured model outputs](https://developers.openai.com/api/docs/guides/structured-outputs) · [Microsoft · Built-in Evaluators Reference](https://learn.microsoft.com/en-us/azure/ai-foundry/concepts/evaluation-metrics-built-in)

### Q92　合同、票据这类多模态提取，怎么验收？

**每个字段都能指回原文。**

先识别页序、版面和表格，再按字段提取值、单位、页码及原文位置。程序做格式、合计和跨页一致性校验。模糊或冲突字段标记待核，按字段风险分配人工。评测同时看单字段和整单通过率。

> 例子　发票金额 1,200.00 被识别成 120.00。用明细合计和票面总额交叉核对，不一致就把对应区域展示给复核人。

**追问　字段准确率 99% 就能全自动吗？**

假设 20 个字段独立且都为 99%，整单全对约 82%。实际错误可能相关，要直接测整单和关键字段。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q92) · PDF 第 53 页 · [OpenAI · Guardrails and human review](https://developers.openai.com/api/docs/guides/agents/guardrails-approvals) · [OpenAI · Structured model outputs](https://developers.openai.com/api/docs/guides/structured-outputs) · [Microsoft · Built-in Evaluators Reference](https://learn.microsoft.com/en-us/azure/ai-foundry/concepts/evaluation-metrics-built-in)

## FDE

### Q93　FDE 是什么？和后端、售前有什么不同？

**跟客户一起把真问题做成能用的系统。**

FDE 即 Forward Deployed Engineer，常译前线部署工程师。既要观察客户怎么干活、界定值得做的问题，也要写代码、接系统、推动上线，再用采用和业务结果验证价值。不同公司的职责有重叠，要以具体岗位为准。

> 例子　做客服助手，售前可能先证明可行，后端负责可靠接口。FDE 还要跟班看客服在哪一步卡住，亲自打通接口，追到试点有人持续使用。

**追问　和一次性交付的区别在哪？**

沉淀能复用的接入方式、评测题和产品反馈。第二支团队接入时，应该能少做重复工程。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q93) · PDF 第 54 页 · [OpenAI · What FDE means at OpenAI](https://openai.com/index/forward-deployed-engineering-means/) · [OpenAI Careers · Forward Deployed Engineer](https://openai.com/careers/forward-deployed-engineer-munich-munich-germany/) · [OpenAI · Enterprise AI in 2027](https://openai.com/index/enterprise-ai-in-2027/)

### Q94　为什么想做 FDE？怎么作自我介绍？

**用一件真事证明你能跨过技术和业务两关。**

我会用一句话介绍技术长项，接着讲一个亲自发现需求偏差的例子、一个关键技术取舍和一项可验证结果。最后说自己想承担从模糊问题到上线反馈的责任，并说明希望补足的领域。

> 例子　可替换口述。“我擅长把多系统流程串起来。在［项目］里，一线最费时的是［步骤］。我亲自做了［改动］，用［证据］验证，所以想继续做贴近用户的工程。”

**追问　没做过客户项目呢？**

内部平台的真实用户也能说明需求发现能力。明确说是内部协作，补充你会如何适应外部客户的权限和节奏。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q94) · PDF 第 54 页 · [OpenAI · What FDE means at OpenAI](https://openai.com/index/forward-deployed-engineering-means/) · [OpenAI Careers · Forward Deployed Engineer](https://openai.com/careers/forward-deployed-engineer-munich-munich-germany/) · [OpenAI · Enterprise AI in 2027](https://openai.com/index/enterprise-ai-in-2027/)

### Q95　客户说“我们要个 AI 助手”，你第一句问什么？

**能带我看一遍昨天最麻烦的那一单吗？**

我会跟着操作员看真实步骤，记录输入从哪来、切了几个系统、等谁批准、哪里返工。再问每周频率、平均耗时、出错后果和成功标准。最后复述一个具体问题，请一线和负责人共同确认。

> 例子　客户想做聊天框，实际客服每单要在四个页面复制订单信息。先把必要信息放回工单页，可能比新开聊天入口更有用。

**追问　只能见到老板怎么办？**

先把老板的判断记成假设，争取脱敏工单、操作录像或一位代表用户验证。未经验证不承诺节省比例。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q95) · PDF 第 55 页 · [OpenAI · What FDE means at OpenAI](https://openai.com/index/forward-deployed-engineering-means/) · [OpenAI Careers · Forward Deployed Engineer](https://openai.com/careers/forward-deployed-engineer-munich-munich-germany/)

### Q96　有十个候选场景，怎么选第一个？

**价值够大、数据可得、错了能救、有人负责。**

我先用频次乘可节省时间估算价值，再看数据权限、接口准备度、结果能否判断和失败损失。优先选一条短周期能跑通、有业务负责人和真实用户的流程，留一个低依赖备选。

> 例子　自动退款收益很显眼，但错付代价大。先做规则查证和回复草稿，既能量处理时间，也能积累以后判断资格的标注。

**追问　怎么避免只挑容易题？**

对照真实业务量和痛点排序。试点里保留棘手样本，明确哪些暂交人工，报告覆盖率。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q96) · PDF 第 55 页 · [OpenAI · What FDE means at OpenAI](https://openai.com/index/forward-deployed-engineering-means/) · [OpenAI Careers · Forward Deployed Engineer](https://openai.com/careers/forward-deployed-engineer-munich-munich-germany/)

### Q97　客户只给两周，你如何安排交付？

**第一周证明能跑，第二周证明值得。**

前两天跟班、取样、确认权限和验收。第三到五天用只读接口打通一条链路，先给用户试。第二周补失败集、审计和回退，邀请小组做对照试用。最后拿数据决定扩大、改方向或停止。

> 例子　交付物包括可运行入口、一套脱敏回放题、一张结果表、已知限制和交接清单。两周不一定够证明长期收益。

**追问　第三天还拿不到接口呢？**

用双方认可的固定样本做接口替身，明确只能证明流程。同步列出真接入负责人、最晚日期和缩减方案。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q97) · PDF 第 56 页 · [OpenAI · What FDE means at OpenAI](https://openai.com/index/forward-deployed-engineering-means/) · [OpenAI Careers · Forward Deployed Engineer](https://openai.com/careers/forward-deployed-engineer-munich-munich-germany/)

### Q98　PoC、试点和生产上线有什么区别？

**能做、有人用、能长期负责。**

PoC 用代表性样本回答技术能否成立。试点让一小群真实用户在工作中使用，比较收益与失败。生产需要权限、可用性、容量、监控、故障处理、成本和长期负责人。每一步都约定进入下一步的条件。

> 例子　十个精选问题答得好，可以争取试点。若试点发现客服要复制三次才能用，先改入口。没有值班和回退能力就先不扩大。

**追问　演示成功后老板要求今天全开呢？**

当场给可交付范围和未验证风险。可以先开受控小组、只读和人工确认，约定复查时间。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q98) · PDF 第 56 页 · [OpenAI · What FDE means at OpenAI](https://openai.com/index/forward-deployed-engineering-means/) · [OpenAI Careers · Forward Deployed Engineer](https://openai.com/careers/forward-deployed-engineer-munich-munich-germany/)

### Q99　AI 项目的 ROI 怎么算？

**用得上多少单，每单净省多少，花了多少。**

先算有效覆盖量，再乘包含复核与返工后的净节省时间，按工时价值换算。减掉模型、运维和实施摊销等增量成本。投资回报率等于净收益除以投入。释放工时能否变成现金收益要另行验证。

> 例子　每月 1 万单，六成实际使用，每单净省 3 分钟，共 300 小时。按 80 元每小时，价值 2.4 万元。月投入 1.5 万元，净价值 9000 元，估算 ROI 为 60%。

**追问　采用率降到三成呢？**

其余不变且成本固定时，价值 1.2 万元，ROI 为负 20%。盈亏平衡采用率为 37.5%。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q99) · PDF 第 57 页 · [OpenAI · What FDE means at OpenAI](https://openai.com/index/forward-deployed-engineering-means/) · [OpenAI · Enterprise AI in 2027](https://openai.com/index/enterprise-ai-in-2027/)

### Q100　怎样和客户一起写验收标准？

**分母、时间、数据源、红线、签字人。**

把“更智能”换成可测的主指标，明确哪些工单进入统计、哪个系统取数、谁标错和何时复查。再定质量与权限底线。约定达到、未达和数据不足时分别采取什么动作，由双方确认。

> 例子　示例约定。“两周内比较试点与对照组全部合格工单的平均总工时，目标下降 15%，复开率不恶化，发现越权立即停用调查。”

**追问　客户要 100% 准确，怎么谈？**

问清哪种错绝不能发生。对关键动作设程序校验和人工审批，对普通建议约定抽检口径。测试零事故不能承诺未来零风险。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q100) · PDF 第 57 页 · [OpenAI · What FDE means at OpenAI](https://openai.com/index/forward-deployed-engineering-means/) · [OpenAI · Enterprise AI in 2027](https://openai.com/index/enterprise-ai-in-2027/)

### Q101　白板上怎么画一套企业 AI 助手？

**先画人和数据，再画模型。**

左边画用户在原系统的入口，中间画登录身份、服务端授权和任务编排，右边画知识库与业务接口。底部画评测、日志、费用与回退。用实线标读，虚线标需要批准的写，最后走一遍失败路径。

> 例子　工单里点“生成草稿”，只读查订单和制度，展示依据，由客服确认再发送。订单接口超时就保留原页面，提示核实。

**追问　最先写哪段代码？**

先打通一次受权读取和一次结果展示，把数据质量和集成风险提前暴露，再优化生成效果。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q101) · PDF 第 58 页 · [OpenAI · Guardrails and human review](https://developers.openai.com/api/docs/guides/agents/guardrails-approvals) · [OpenAI · What FDE means at OpenAI](https://openai.com/index/forward-deployed-engineering-means/) · [OpenAI Careers · Forward Deployed Engineer](https://openai.com/careers/forward-deployed-engineer-munich-munich-germany/)

### Q102　客户只有老系统，没有 API，怎么接？

**先找稳定数据出口，再考虑模拟点击。**

先确认厂商支持的导出、只读视图、消息订阅或批量文件，建立字段映射、同步时间和对账规则。若只能操作界面，在获得授权的受控环境小范围验证。页面变了就停，保留人工路径。

> 例子　每天导出的库存表适合昨日分析，不适合承诺实时有货。把数据时间展示给用户，关键操作回原系统确认。

**追问　旧系统数据互相矛盾呢？**

为每个字段约定权威来源和更新时间。冲突单独列队交业务裁决，不让模型挑一个看着顺眼的。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q102) · PDF 第 58 页 · [OpenAI · Guardrails and human review](https://developers.openai.com/api/docs/guides/agents/guardrails-approvals) · [OpenAI · What FDE means at OpenAI](https://openai.com/index/forward-deployed-engineering-means/) · [OpenAI Careers · Forward Deployed Engineer](https://openai.com/careers/forward-deployed-engineer-munich-munich-germany/)

### Q103　上线后没人用，怎么办？

**先坐到用户旁边看一单。**

把符合条件、看到入口、尝试、采用、重复使用拆开算。没看见就查入口，试一次就走就看速度和信任，采用后返工多就查质量。结合不用的人和常用的人访谈，挑一个最大障碍改完复测。

> 例子　系统要求客服复制工单到另一个聊天窗口。改成工单旁的一键草稿，保留来源和可编辑字段，再看次周复用及每单总耗时。

**追问　使用次数上涨就成功吗？**

不一定。反复重试也会拉高次数。看每位用户独立完成的任务、耗时、返工和持续采用。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q103) · PDF 第 59 页 · [OpenAI · What FDE means at OpenAI](https://openai.com/index/forward-deployed-engineering-means/) · [OpenAI · Enterprise AI in 2027](https://openai.com/index/enterprise-ai-in-2027/)

### Q104　一线怕被替代，主管又想降人力，怎么协调？

**承认担心，把政策决定交回负责人。**

我先分别了解主管的目标和一线最耗时的工作，澄清工具记录什么、谁能看、如何纠错。邀请一线参与定义好答案和例外，把重复查找交给系统，保留人工处理复杂问题。人员安排由客户管理者说明。

> 例子　试点复盘先看哪类资料最难找、哪些建议必须重写。事前约定试点数据用途，避免临时拿不完整指标考核个人。

**追问　遇到公开反对呢？**

请对方现场挑最难的一单共同验证。记录失败和处理人，下一次带着修复结果回来。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q104) · PDF 第 59 页 · [OpenAI · What FDE means at OpenAI](https://openai.com/index/forward-deployed-engineering-means/) · [OpenAI · Enterprise AI in 2027](https://openai.com/index/enterprise-ai-in-2027/)

### Q105　客户中途要求加三个功能，怎么拒绝又不伤关系？

**先认可目的，再让成本和选择看得见。**

我会问新增功能要解决什么，是否影响原来的验收。列出依赖、工期和风险，给出保日期换范围、保范围换日期、先做最小验证三种选择。请有权取舍的人确认，更新书面计划。

> 例子　“要周五演示，可以加只读订单查询，把批量导出放到下周。如果周五还要可写，就得先完成权限和回退验证。”

**追问　对方说都必须要呢？**

把关键依赖、可用人力和风险摆清楚，升级给项目负责人决策。不要用隐性加班掩盖长期不可行的排期。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q105) · PDF 第 60 页 · [OpenAI · What FDE means at OpenAI](https://openai.com/index/forward-deployed-engineering-means/) · [OpenAI Careers · Forward Deployed Engineer](https://openai.com/careers/forward-deployed-engineer-munich-munich-germany/)

### Q106　业务、安全、IT 三方意见冲突，你怎么推进？

**把立场翻译成可验证的条件。**

先把不可突破的边界、可以试验的假设和偏好分开。约各方在同一张数据流图上标出顾虑，再设计最小验证。每个未决项都写明谁决策、需要什么证据、何时复查以及超期备选。

> 例子　业务要尽快试，安全不允许原文离开环境，IT 暂无算力。可以先用合成样本验证交互，同时评估获准环境的容量和时间。

**追问　高层要求绕过审批呢？**

明确说明目前授权范围和受阻原因，找正式责任人处理。先推进不依赖该权限的部分。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q106) · PDF 第 60 页 · [OpenAI · What FDE means at OpenAI](https://openai.com/index/forward-deployed-engineering-means/) · [OpenAI Careers · Forward Deployed Engineer](https://openai.com/careers/forward-deployed-engineer-munich-munich-germany/)

### Q107　客户发现 AI 发了错误承诺，第一小时怎么做？

**先止损，再核实，再按时更新。**

先关自动发送或切回人工，保留受控审计证据，通知客户负责人和内部响应人。按版本、时间、渠道确定可能受影响范围，分开已证实与待核查。由授权人员处理更正，明确下一次更新时间。

> 例子　模拟通报。“已暂停自动发送，人工通道正常。目前确认两条错误回复，正在核对同版本记录。我们会在 15:30 前更新范围和处理方案。”

**追问　什么时候可以恢复？**

复现根因，补失败题、权限或审批检查，验证修复和回退。按约定由负责人确认，小流量观察后再扩大。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q107) · PDF 第 61 页 · [OpenAI · Guardrails and human review](https://developers.openai.com/api/docs/guides/agents/guardrails-approvals) · [OpenAI · Eval-production behavior gaps](https://openai.com/safety-alignment/eval-production-behavior-gap/) · [OpenAI Careers · Forward Deployed Engineer](https://openai.com/careers/forward-deployed-engineer-munich-munich-germany/)

### Q108　现场演示突然失败，如何救场？

**把故障、已验证部分和后续承诺分开说。**

我会说明卡在哪一步、哪些结果还没拿到。只做一次有依据的快速排查。若无法恢复，切到清楚标注的录屏或样例数据继续讲业务流程。会后发复现记录、负责人和下一次真实验证时间。

> 例子　“现在订单查询超时，所以不能确认实时状态。下面用昨天保存的脱敏样例演示审批界面，真实连接恢复后我们再一起验一单。”

**追问　没有备用演示呢？**

用白板走输入、输出、失败和人工回退，请客户核对流程。别把预设答案伪装成实时返回。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q108) · PDF 第 61 页 · [OpenAI · Guardrails and human review](https://developers.openai.com/api/docs/guides/agents/guardrails-approvals) · [OpenAI · Eval-production behavior gaps](https://openai.com/safety-alignment/eval-production-behavior-gap/) · [OpenAI Careers · Forward Deployed Engineer](https://openai.com/careers/forward-deployed-engineer-munich-munich-germany/)

### Q109　哪些客户定制需求值得做成产品？

**相同问题重复出现，差异能被清楚描述。**

我会找其他客户验证需求背后的共同任务，评估频率、维护成本和安全边界。把稳定部分做成共享模块，把字段、审批链、阈值和术语留给配置或适配器。先用第二个场景验证抽象是否合适。

> 例子　两家都要“回复前复核”，但审批角色和金额门槛不同。复用审批记录和状态流转，客户各自维护角色映射。

**追问　怎么向产品团队提需求？**

给出问题频率、脱敏失败样本、现有绕路成本、建议接口和通过条件。说明还有哪些反例不适用。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q109) · PDF 第 62 页 · [OpenAI · What FDE means at OpenAI](https://openai.com/index/forward-deployed-engineering-means/) · [OpenAI Careers · Forward Deployed Engineer](https://openai.com/careers/forward-deployed-engineer-munich-munich-germany/)

### Q110　怎样把系统交接给客户，避免你走了就停？

**让对方亲手跑一次正常流程和一次故障。**

交接代码和配置版本、架构与权限图、评测集、监控面板、排障手册和升级联系人。明确谁值班、谁批准变更、费用谁看。让客户独立发布、回滚并复盘一条失败，记录仍需支持的环节。

> 例子　演练知识库更新后答案变旧。客户要能查到索引版本、定位同步任务、切回可用版本，再用固定问题验证。

**追问　如何衡量交接成功？**

观察客户独立处理比例、恢复时间、版本发布成功率和持续采用。把后续支持范围写清。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q110) · PDF 第 62 页 · [OpenAI · What FDE means at OpenAI](https://openai.com/index/forward-deployed-engineering-means/) · [OpenAI Careers · Forward Deployed Engineer](https://openai.com/careers/forward-deployed-engineer-munich-munich-germany/)

### Q111　讲一个你主导但结果不理想的项目。

**把自己当时判断错的地方说具体。**

按 STAR 讲清情境、任务、行动和结果。行动部分说你有哪些选择、为什么选错、哪个信号让你改主意。结果允许不完美，量不出的部分说清楚。最后给出下一次更早发现问题的方法。

> 例子　模拟答法。“我先优化摘要文风，试用时发现大家仍要回原系统找日期。我把日期和原文定位放在顶部，重新测完成一单的总时间。”

**追问　面试官追问“你个人做了什么”？**

用“我”说明访谈、代码、实验或决策，用“团队”描述协作成果。准备一个能解释细节的真实产物。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q111) · PDF 第 63 页 · [OpenAI · What FDE means at OpenAI](https://openai.com/index/forward-deployed-engineering-means/) · [OpenAI Careers · Forward Deployed Engineer](https://openai.com/careers/forward-deployed-engineer-munich-munich-germany/)

### Q112　面试结束，反问什么能判断这个 FDE 岗适不适合我？

**问最近一个项目怎么开始、怎么结束。**

我会问最近一次交付由谁选题、FDE 写到哪一层、上线后谁负责故障、绩效看试点还是持续使用。再问客户驻场和跨时区节奏、平台团队如何接收共性反馈。优先挑与自己选择最相关的两项。

> 例子　“能举一个从首个客户走到第二个客户的例子吗？第一次写的哪些部分被复用了，哪些必须重做？”这个问题能同时看工程深度和产品化空间。

**追问　只剩半分钟呢？**

问“入职 90 天后，您会用哪一件真实交付判断我做得好？”听对方如何定义成功和资源支持。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q112) · PDF 第 63 页 · [OpenAI · What FDE means at OpenAI](https://openai.com/index/forward-deployed-engineering-means/) · [OpenAI Careers · Forward Deployed Engineer](https://openai.com/careers/forward-deployed-engineer-munich-munich-germany/)

## 两周特训

### Q113　第一次让 AI 写售后助手，你会怎样拆提示词？

**先说什么算答错，再让它写。**

我先列出用户想知道的事实、程序已经确认的证据和绝不能做的动作。模型只根据资料写草稿，拿不到依据就说明缺什么。先跑两条相反的样本，看它在哪一步把“可以申请”误说成“已办好”，再针对这处改。

> 例子　给定物流超时 25 小时，要求输出状态、证据、下一步。没有申请回执时，草稿不得出现“已补发”。

**追问　为什么不直接塞十个例子？**

相近例子可能掩盖边界。先用一正一反区分规则，再用没出现在提示里的第三单检验。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q113) · PDF 第 80 页 · [学习计划](STUDY.md) · [提示词工程原课](https://www.deeplearning.ai/courses/chatgpt-prompt-eng) · [B 站 P2 · 提示指引](https://www.bilibili.com/video/BV1Hu4y1Q7B4/) · [B 站 P3 · 迭代](https://www.bilibili.com/video/BV1i14y1k7jr/) · [中文实操](https://github.com/datawhalechina/llm-cookbook/blob/main/docs/C1/3.%20%E8%BF%AD%E4%BB%A3%E4%BC%98%E5%8C%96%20Iterative.md)

### Q114　BPE 为什么能把同样长的两段话切成不同数量的 token？

**常一起出现的片段可以用一个编号表示。**

以字节级 BPE 为例，先把文本转成字节，再根据训练时形成的合并规则把相邻片段组合。词表、合并顺序和预切分都会影响结果。估算成本时，我用目标模型对应的分词器或接口用量，不按字符数直接换算。

> 例子　玩具词表只学到了 ab。字符串 abab 能合成两个 ab，而 acac 仍需四个基础符号。

**追问　合并次数越多，系统就越好吗？**

词表会变大，常见文本和新领域文本的收益也不同。用实际工单比较编码长度、速度和任务质量。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q114) · PDF 第 81 页 · [学习计划](STUDY.md) · [B 站 · P9 GPT 分词器](https://www.bilibili.com/video/BV1mqrTBvEaf/?p=9) · [minbpe 源码](https://github.com/karpathy/minbpe/blob/master/minbpe/basic.py) · [原课第 8 讲](https://github.com/karpathy/nn-zero-to-hero/blob/master/README.md)

### Q115　模型回答错了，我纠正它一次，它真的学会了吗？

**当前对话能改口，权重有没有变要另查。**

一般推理时，纠正内容会进入上下文，下一轮可以据此回答。系统也可能把反馈写入记录或知识库。训练则需要定义目标、计算梯度，再由优化器更新参数。仅从一次改口，无法判断发生了哪一种。

> 例子　把“补发需审批”写进本次对话，模型能立即改写草稿。新会话是否知道这条规则要检查持久化来源。

**追问　反向传播本身会更新参数吗？**

它计算梯度。优化器根据梯度、学习率和其他状态决定怎么改参数。两步可以分开检查。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q115) · PDF 第 82 页 · [学习计划](STUDY.md) · [B 站 · 07 自动求导](https://www.bilibili.com/video/BV1KA411N7Px/?p=1) · [B 站 · P1 反向传播](https://www.bilibili.com/video/BV1mqrTBvEaf/?p=1) · [micrograd 源码](https://github.com/karpathy/micrograd/blob/master/micrograd/engine.py) · [原课第 1 讲](https://github.com/karpathy/nn-zero-to-hero/blob/master/README.md)

### Q116　用大白话解释 Query、Key、Value 各干什么？

**拿什么去找、凭什么匹配、找到了取什么。**

每个位置经过映射得到查询、键和值。查询和各个键算匹配分，缩放并按规则遮住不可见位置，再用 softmax 得到权重。输出是各个值向量的加权和。多头可以在不同表示空间里同时做这种计算。

> 例子　简化到两个标量值 8 和 20，权重分别是 0.25 和 0.75，汇总结果为 17。真实模型处理向量。

**追问　权重最高的片段一定是真的吗？**

权重描述模型怎样混合信息，不能证明来源可靠。判断补发资格还要核对有效政策和真实订单。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q116) · PDF 第 83 页 · [学习计划](STUDY.md) · [B 站 · 65 注意力分数](https://www.bilibili.com/video/BV1Tb4y167rb/?p=1) · [B 站 · Transformer 精读](https://www.bilibili.com/video/BV1pu411o7BE/) · [Transformer 块](https://zh.d2l.ai/chapter_transformers/transformer-block.html) · [论文目录](https://github.com/mli/paper-reading/blob/main/README.md)

### Q117　模型为什么逐字显示？调低温度就更真实吗？

**它逐步生成 token，温度影响选择。**

自回归模型根据已有内容预测下一个 token，选中后追加，再继续。界面可以把片段逐步显示，也可以等生成结束才显示。温度降低时，分数高的候选更占优势，但并没有增加新的证据。

> 例子　如果“已补发”本来就被打了高分，降低温度可能让模型更稳定地说错。必须从工具回执确认是否办成。

**追问　前端收到的一段就是一个 token 吗？**

未必。服务端或网络可能合并、拆分片段。统计用量要看模型侧数据，不能直接数推送次数。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q117) · PDF 第 84 页 · [学习计划](STUDY.md) · [B 站 · P7 从零写 GPT](https://www.bilibili.com/video/BV1mqrTBvEaf/?p=7) · [B 站 · GPT 精读](https://www.bilibili.com/video/BV1AF411b7xQ/) · [nanoGPT 源码](https://github.com/karpathy/nanoGPT/blob/master/model.py) · [原课第 7 讲](https://github.com/karpathy/nn-zero-to-hero/blob/master/README.md)

### Q118　没训练模型，只改提示词，也会过拟合吗？

**会。人反复改提示，也会把测试答案带进去。**

我会把写提示用的样本、挑方案用的验证样本和最后才看的保留样本分开。相似工单和同一订单的多轮记录放一起。若政策经常变化，还要按时间切分，看看新版规则能否处理。

> 例子　把同一笔投诉复制成五种说法，一部分写进提示，另外几条拿来考试，分数可能好看但缺少新信息。

**追问　看过保留组后又改了提示呢？**

那批题转入回归集。再找一批没参与选择的样本做下一轮盲测，并记录版本。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q118) · PDF 第 85 页 · [学习计划](STUDY.md) · [B 站 · 李沐 · 模型选择](https://www.bilibili.com/video/BV1kX4y1g7jp/?p=1) · [B 站 · 李沐 · 过拟合](https://www.bilibili.com/video/BV1kX4y1g7jp/?p=2) · [泛化](https://zh.d2l.ai/chapter_linear-regression/generalization.html) · [B 站 P37 · 吴恩达讲过拟合](https://www.bilibili.com/video/BV19B4y1W76i/?p=37) · [教材仓库](https://github.com/d2l-ai/d2l-zh/blob/master/README.md) · [机器学习原课](https://www.deeplearning.ai/specializations/machine-learning)

### Q119　长任务换了一个 Agent，交接摘要最容易漏什么？

**最危险的是把未确认的猜测写成事实。**

我把已验证事实、用户授权、待查事项和下一步分开记录。关键字段附来源及时间。新执行者恢复时重读会变化的状态，先确认上次操作是否已发生，再决定要不要继续。

> 例子　摘要写“已同意补发”太含糊。应写“客户提出申请，客服尚未审批，业务系统未见回执”。

**追问　上下文不够，先删什么？**

先删重复日志、失败尝试的细节和能按需取回的大段原文。保留边界、异常样本和定位原文的指针。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q119) · PDF 第 86 页 · [学习计划](STUDY.md) · [B 站 · 我如何使用大模型](https://www.bilibili.com/video/BV1L2XSYgEoH/) · [上下文工程](https://github.com/datawhalechina/hello-agents/blob/main/docs/chapter9/%E7%AC%AC%E4%B9%9D%E7%AB%A0%20%E4%B8%8A%E4%B8%8B%E6%96%87%E5%B7%A5%E7%A8%8B.md) · [Hello Agents](https://github.com/datawhalechina/hello-agents/blob/main/README.md)

### Q120　一个客服 Agent 该有多少自主权？

**看哪一步有反馈，哪一步做错了难挽回。**

我会让它在只读范围内决定查物流、查政策还是补问。身份校验和资格规则交给程序，超预算或证据冲突就停止。本次试点只出草稿，发送与建单留给人工。每扩大一次能力都要先证明收益。

> 例子　订单未发货就查仓库，显示签收就追问签收情况。两条路径都不能跳过身份核验。

**追问　只允许固定顺序会怎样？**

好处是容易测试和估时。代价是遇到缺信息时可能多查无用接口。比较固定路径与可选路径的成功率、调用次数和风险。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q120) · PDF 第 87 页 · [学习计划](STUDY.md) · [B 站 P6 · 任务分解](https://www.bilibili.com/video/BV1LK47z4EHU/?p=6) · [经典范式](https://github.com/datawhalechina/hello-agents/blob/main/docs/chapter4/%E7%AC%AC%E5%9B%9B%E7%AB%A0%20%E6%99%BA%E8%83%BD%E4%BD%93%E7%BB%8F%E5%85%B8%E8%8C%83%E5%BC%8F%E6%9E%84%E5%BB%BA.md) · [原课](https://www.deeplearning.ai/courses/agentic-ai)

### Q121　让模型自己反思一遍，就能减少幻觉吗？

**能发现一些矛盾，但还缺一把外部尺子。**

同一模型可能重复自己的误解。我给审查步骤一条可独立核对的信号，比如订单回执或程序断言。要求它只改有问题的句子，再看纠正了几处、误改了几处，并计算多花的时间。

> 例子　初稿说“已发货”，工具状态仍是待出库。让检查器把这句话标出来，而不是只把语气写得更礼貌。

**追问　什么时候不值得加自检？**

若任务可以直接用代码判定，先跑代码。如果额外一轮没有降低高损失错误，或造成明显延迟，就减少自检范围。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q121) · PDF 第 88 页 · [学习计划](STUDY.md) · [B 站 P13 · 外部反馈](https://www.bilibili.com/video/BV1LK47z4EHU/?p=13) · [反思模式](https://github.com/datawhalechina/hello-agents/blob/main/docs/chapter4/%E7%AC%AC%E5%9B%9B%E7%AB%A0%20%E6%99%BA%E8%83%BD%E4%BD%93%E7%BB%8F%E5%85%B8%E8%8C%83%E5%BC%8F%E6%9E%84%E5%BB%BA.md) · [原课](https://www.deeplearning.ai/courses/agentic-ai)

### Q122　Agent 选对工具、传对参数，为什么任务还是失败？

**工具调用正确只是中间结果。**

先看服务是否按当前身份成功执行，再看模型是否解释对返回值。最后核验业务状态是否改变，以及有没有多做事。工具层、执行层和任务层分开计分，才能知道该改描述、接口还是结果处理。

> 例子　查单参数完全正确，但接口超时被包装成空对象，模型据此回复“查无此单”。这里应先修错误映射。

**追问　如何测试不应该调用工具的场景？**

给它一句单纯咨询制度的话，断言不调用写入工具。再给缺少必要参数的请求，验证先补问、没有猜订单号。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q122) · PDF 第 89 页 · [学习计划](STUDY.md) · [B 站 P15 · 创建工具](https://www.bilibili.com/video/BV1LK47z4EHU/?p=15) · [工具评测](https://github.com/datawhalechina/hello-agents/blob/main/docs/chapter12/%E7%AC%AC%E5%8D%81%E4%BA%8C%E7%AB%A0%20%E6%99%BA%E8%83%BD%E4%BD%93%E6%80%A7%E8%83%BD%E8%AF%84%E4%BC%B0.md) · [原课](https://www.deeplearning.ai/courses/agentic-ai)

### Q123　一段资料明明说可以申请，为什么还要继续查？

**主条款成立，不代表例外不适用。**

检索前先确定订单属性、适用地区和政策时间。首轮找到主条款后，检查是否还缺限定条件。缺什么就补查什么。给生成器的证据要能同时支撑主规则和例外。证据冲突时不做自动决定。

> 例子　普通品和定制品都超时 25 小时。前者能进入申请核查，后者按模拟制度必须交人工。相似问题应得到不同动作。

**追问　多拿十段材料总能解决吗？**

可能带入旧版本或重复条款。先按版本和范围过滤，再看覆盖必要条件的比例和每单耗时。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q123) · PDF 第 90 页 · [学习计划](STUDY.md) · [记忆与检索](https://github.com/datawhalechina/hello-agents/blob/main/docs/chapter8/%E7%AC%AC%E5%85%AB%E7%AB%A0%20%E8%AE%B0%E5%BF%86%E4%B8%8E%E6%A3%80%E7%B4%A2.md) · [教程目录](https://github.com/datawhalechina/hello-agents/blob/main/README.md)

### Q124　检索和生成都可能有错，怎么判断先修谁？

**把其中一段临时换成已知正确的输入。**

固定模型版本和工单，先让它读人工确认的正确证据。若答案恢复，说明上游值得查。若仍答错，就核对字段、生成指令和判分标准。最后在一批题上重复，避免凭单个例子下结论。

> 例子　十个失败样本换入正确证据后，六个变对。说明这批样本中有六个能从更好的输入获益，不代表线上准确率会涨六成。

**追问　为什么不能只按错误数量排序？**

一次越权可能比几十次表达不顺更严重。先处理不可接受的后果，再比较发生频次、可修复比例和投入。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q124) · PDF 第 91 页 · [学习计划](STUDY.md) · [B 站 P20 · 错误分析](https://www.bilibili.com/video/BV1LK47z4EHU/?p=20) · [B 站 P22 · 组件评估](https://www.bilibili.com/video/BV1LK47z4EHU/?p=22) · [回归练习](https://github.com/datawhalechina/llm-cookbook/blob/main/docs/C2/9.%20%E8%AF%84%E4%BC%B0%EF%BC%88%E4%B8%8A%EF%BC%89%20Evaluation-part1.md) · [原课](https://www.deeplearning.ai/courses/agentic-ai)

### Q125　新版本多做对两题，能直接上线吗？

**先看新增正确掩盖了哪些退步。**

我会对齐样本、权限、版本和成本口径，再看旧错新对、旧对新错两类变化。单列越权、误承诺等风险项。样本少就说明不确定性，先让新版本只读旁观，再决定是否小范围开放。

> 例子　十题里四题修好、两题改坏，净增两题。如果改坏的是把未批准说成已发货，就先阻止发布。

**追问　如果每次回答都不完全一样呢？**

固定评价标准，多次运行，保留每轮结果。关心一次可用就报首轮通过率，关心稳定性就另报重复全部通过的比例。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q125) · PDF 第 92 页 · [学习计划](STUDY.md) · [B 站 · Codex 论文精读](https://www.bilibili.com/video/BV1iY41137Zi/) · [难例与回归](https://github.com/datawhalechina/llm-cookbook/blob/main/docs/C2/9.%20%E8%AF%84%E4%BC%B0%EF%BC%88%E4%B8%8A%EF%BC%89%20Evaluation-part1.md) · [评估基础](https://github.com/datawhalechina/hello-agents/blob/main/docs/chapter12/%E7%AC%AC%E5%8D%81%E4%BA%8C%E7%AB%A0%20%E6%99%BA%E8%83%BD%E4%BD%93%E6%80%A7%E8%83%BD%E8%AF%84%E4%BC%B0.md) · [LLM Cookbook](https://github.com/datawhalechina/llm-cookbook/blob/main/README.md)

### Q126　你只有一个练习项目，如何证明自己能做 AI 交付？

**把做过的实验和还没有验证的假设分开。**

我会先说明这是模拟售后流程，展示错误草稿、修改前后的任务指令、权限边界和逐题结果。解释为什么先做只读建议，以及真上线还缺什么。最后给出下一步找一线人员验证的指标和停止条件。

> 例子　假设 100 单里 60 单采用，每单含复核净省 2 分钟，总计释放 120 分钟。它是待验证的工时估计，不能直接当工资节省。

**追问　客户只愿给你一周怎么办？**

先争取脱敏样本、真实流程观察和一名验收人。做一条可演示的只读路径并对照测试。没有真实接口，就明确演示覆盖范围。

[在线练习](https://jasperguwp.github.io/ai-interview-guide/#q126) · PDF 第 93 页 · [学习计划](STUDY.md) · [B 站 P24 · 成本与延迟](https://www.bilibili.com/video/BV1LK47z4EHU/?p=24) · [课程导读](https://www.deeplearning.ai/the-batch/check-out-our-course-on-how-to-build-ai-agents) · [原课](https://www.deeplearning.ai/courses/agentic-ai)


## GitHub 开源实战

### [Spec Kit](https://github.com/github/spec-kit/blob/main/README.md)

**我让 AI 做搜索，它多做了登录和推荐。哪里出了问题？**

看需求、计划和任务怎样分开。需求先写用户能观察到的变化，计划再列技术方案，任务要能独立验收。

> 动手试试　把“支持搜索”改成“订单号精确查询”。写中途无权限、订单不存在和有效订单三种预期，再让 AI 只产出改动清单。

**追问　如果用户追加模糊搜索，哪些测试必须变？** 保留原有精确查询测试，新增排序、归属范围和无匹配样本。用差异清单说明新范围，避免连带推翻旧行为。

### [Agent Skills](https://github.com/anthropics/skills/blob/main/skills/skill-creator/SKILL.md)

**怎么证明写了 Skill 以后真的更好？**

看 skill-creator 如何用测试提示和反馈改进技能。描述决定什么时候应触发，正文提供执行办法，两者要分开测。

> 动手试试　写一份审查导入文件的技能。准备两条该触发、两条不该触发的请求。固定模型，分别开关技能，再比较触发、漏错和耗时。

**追问　如果触发率高了，漏错也多了呢？** 分开检查路由和执行。先看是否误触发，再查步骤是否漏掉空行与重复编号。将漏错样本留作回归题。

### [Hello Agents](https://github.com/datawhalechina/hello-agents/blob/main/docs/chapter4/%E7%AC%AC%E5%9B%9B%E7%AB%A0%20%E6%99%BA%E8%83%BD%E4%BD%93%E7%BB%8F%E5%85%B8%E8%8C%83%E5%BC%8F%E6%9E%84%E5%BB%BA.md)

**什么时候应该让 Agent 改计划？**

读第四章的 ReAct 和先规划再执行。关键区别在于新证据出现时，程序允许模型改变哪一步。

> 动手试试　同一张工单做两次推演。第一次订单号唯一，第二次命中两家门店。记录每次工具输入、观察到的状态和下一步。

**追问　怎么证明多走两步是必要的？** 删掉这两步重放歧义样本，看是否查错店。若没有错误且成本更低，保留简单版本。否则把需要追问的条件写成测试。

### [OpenAI Agents SDK](https://github.com/openai/openai-agents-python/blob/main/examples/agent_patterns/agents_as_tools.py)

**把另一个 Agent 当工具用，最后谁对用户负责？**

看翻译示例中主 Agent 如何选择不同能力。区分委派局部工作和转交后续对话，明确谁汇总结果。

> 动手试试　把翻译换成“核实政策”和“核实物流”。规定子任务只交证据、时间和来源。让其中一方超时，写出主 Agent 的最终回复。

**追问　两个子任务互相矛盾怎么办？** 按字段核对权威来源和生效日。保留冲突证据，停止写操作。不要靠再找一个 Agent 投票决定订单事实。

### [LangGraph](https://github.com/langchain-ai/langgraph/blob/main/libs/langgraph/langgraph/types.py)

**人工审批后恢复，为什么同一封邮件可能发两次？**

定位 interrupt 的说明和恢复行为。恢复可能重新进入节点。若把外发操作写在中断前，重放时就有风险。

> 动手试试　用模拟发信函数记录调用次数。依次跑到暂停、恢复、重复恢复。把外发移到批准之后，再用持久业务键保护它。

**追问　外部成功、本地没记账时崩溃呢？** 恢复后按原请求号查询外部回执。已送达就补记，未知就挂起核对。仅有本地检查点不能证明外部没有执行。

### [AI Agents for Beginners](https://github.com/microsoft/ai-agents-for-beginners/blob/main/05-agentic-rag/README.md)

**普通 RAG 什么时候值得多查一次？**

看第五课检索、检查、再检索的过程。下一次搜索应针对一项明确缺失的证据，提前约定停止条件。

> 动手试试　查到“七天可退”后加入“定制商品”条件。对比一次检索和二次检索的例外条款命中率、最终结论与总耗时。

**追问　如果一直查不到例外条款呢？** 达到预算或连续没有新证据时停止，指出缺少哪项信息，并交给能核实的业务人员。没搜到不等于不存在。

### [Promptfoo](https://github.com/promptfoo/promptfoo/blob/main/examples/simple-test/promptfooconfig.yaml)

**提示改了几句话，怎么知道改好还是改坏？**

看配置怎样把输入变量、测试样本与断言放在一起。先判断能用代码验证的行为，再把表达质量交给人工或校准过的裁判。

> 动手试试　准备三道题，覆盖缺资料、越权、政策有例外。旧版和新版分别跑同一组。列出旧对新错、旧错新对和总费用。

**追问　答案出现预期关键词就算过吗？** “允许退款”和“不允许退款”都包含同一串字。单独校验结构化决定、证据编号和权限，保留反向样本。

### [Generative AI for Beginners](https://github.com/microsoft/generative-ai-for-beginners/blob/main/14-the-generative-ai-application-lifecycle/README.md)

**演示当天好用，怎样证明一个月后还值得用？**

看第十四课的应用生命周期。模型、资料、用户分布都可能变化，要保存可以复现的基线和一条可回退的路径。

> 动手试试　给试点写一张每周复盘表。列出符合条件总单数、实际使用、含返工的处理时间、严重错误、费用和负责人。

**追问　采用率上升，处理时间也上升怎么办？** 按工单难度分层，检查等待、复核和改写各花多久。拆清新增任务与原有任务，再决定缩小场景还是改入口。
