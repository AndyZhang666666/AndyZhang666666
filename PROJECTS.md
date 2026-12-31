# 项目索引

[返回主页](README.zh-CN.md) · [English](PROJECTS.en.md) · [官网作品库](https://andyzhang666666.github.io/works/#catalog)

这里收录了 25 项作品与案例。点名称直接体验或阅读，旁边标明代码在独立仓库还是官网子目录。案例和外站条目单独标出。

[查超时工单](https://andyzhang666666.github.io/agent-bench/) · [复核评分](https://andyzhang666666.github.io/llm-output-eval/?sample=e06&dimension=structure) · [改一场戏](https://andyzhang666666.github.io/studio/script/) · [算套餐毛利](https://andyzhang666666.github.io/bundle-lab/simulate/) · [按任务找作品](https://andyzhang666666.github.io/#jd)

## AI 评测与执行

**[Agent 执行评测台](https://andyzhang666666.github.io/agent-bench/)** · [Python 与 SQLite](https://github.com/AndyZhang666666/AndyZhang666666.github.io/tree/main/agent-bench/backend) · [恢复测试](https://github.com/AndyZhang666666/AndyZhang666666.github.io/blob/main/agent-bench/tests/test_recovery_grading.py) · [官网子目录](https://github.com/AndyZhang666666/AndyZhang666666.github.io/tree/main/agent-bench)\
程序回放 · 两张工单都多了一条跟进。哪次执行查过原操作，能确定这条跟进确实写入了？

**[Eval Lab](https://andyzhang666666.github.io/llm-output-eval/?sample=e06&dimension=structure)** · [人工复核逻辑](https://github.com/AndyZhang666666/llm-output-eval/blob/main/src/lib/review.ts) · [独立仓库](https://github.com/AndyZhang666666/llm-output-eval) · [用自己的文稿](https://andyzhang666666.github.io/llm-output-eval/workspace/)\
历史回放 · 复核开场的 2/5，保留模型原分与人工意见。工作台收录 6 篇文本、18 次输出。另有[30 份材料的评分档案](https://andyzhang666666.github.io/llm-output-eval/runs/)，可以逐次查看日记分歧。

**[可信 RAG 实验台](https://andyzhang666666.github.io/rag-lab/)** · [官网子目录](https://github.com/AndyZhang666666/AndyZhang666666.github.io/tree/main/rag-lab)\
虚构制度 · 依次点「06 / 30」和「07 / 01」，核对哪份条款让显示器借期从 30 天变为 14 天。

**[Filing Eval](https://andyzhang666666.github.io/demos/filing-eval/#f05)** · [独立仓库](https://github.com/AndyZhang666666/filing-eval)\
历史回放 · 在 28 条模拟公告上，分别标记错误断言、重大遗漏和争议。

## 搜索与创作

**[一道菜，三种拼法](https://andyzhang666666.github.io/studio/menu/?example=compare)** · [官网子目录](https://github.com/AndyZhang666666/AndyZhang666666.github.io/tree/main/studio/menu)\
模拟菜单 · 加上拼写别名后，鸡肉卷排在首位。放宽匹配并按销量排序，第一名变成了鹰嘴豆饼卷。[对照排序规则](https://github.com/AndyZhang666666/AndyZhang666666.github.io/blob/main/studio/menu/search.mjs)

**[下一屏](https://andyzhang666666.github.io/next-screen/)** · [官网子目录](https://github.com/AndyZhang666666/AndyZhang666666.github.io/tree/main/next-screen)\
模拟推荐 · 替朋友看完露营攻略，忽略这一次观看，为什么还留下一条露营？换成平时常看的人，再试一次。

**[改一场戏](https://andyzhang666666.github.io/studio/script/)** · [官网子目录](https://github.com/AndyZhang666666/AndyZhang666666.github.io/tree/main/studio/script)\
虚构剧本 · 把揭晓从第 3 场推到第 5 场，两句标记过的台词提前泄密。保留哪句由作者决定。[为什么把改写权留给编剧](https://github.com/AndyZhang666666/AndyZhang666666.github.io/blob/main/studio/README.md#writer-control)

**[开拍前，这批生成要花多少？](https://andyzhang666666.github.io/studio/credits/)** · [官网子目录](https://github.com/AndyZhang666666/AndyZhang666666.github.io/tree/main/studio/credits)\
本地模拟 · 查一次重试的预留、实扣、退回和到期积分。

**[偏爱实验室](https://andyzhang666666.github.io/tasteroom/)** · [官网子目录](https://github.com/AndyZhang666666/AndyZhang666666.github.io/tree/main/tasteroom)\
本地试排 · 同文同图换构图。试用和授权记住偏好分别操作。

## 增长与商业化

**[Bundle Lab](https://andyzhang666666.github.io/bundle-lab/simulate/)** · [独立仓库](https://github.com/AndyZhang666666/bundle-lab)\
本地模拟 · 新增购买的贡献能否覆盖老客让利？用合成订单或自有输入做条件推演。

**[首投之前](https://andyzhang666666.github.io/first-flight/)** · [官网子目录](https://github.com/AndyZhang666666/AndyZhang666666.github.io/tree/main/first-flight)\
独立模拟 · 写着人人八折，老客却要付 ¥59。改掉错误承诺，找回被挡住的条件。看过对照组，再决定要不要加预算。

**[Growth Experiment Lab](https://andyzhang666666.github.io/growth-experiment-lab/#read)** · [独立仓库](https://github.com/AndyZhang666666/growth-experiment-lab)\
合成实验 · p = 0.0492，检查分流、停止规则和业务护栏再决定是否全量。

**[Pricing Model Sim](https://andyzhang666666.github.io/pricing-model-sim/)** · [独立仓库](https://github.com/AndyZhang666666/pricing-model-sim)\
本地模拟 · 同一批用户，比较三套收费机制的 12 个月现金流与回本条件。

## 日常决策

**[决策演练室](https://andyzhang666666.github.io/decision-lab/)** · [官网子目录](https://github.com/AndyZhang666666/AndyZhang666666.github.io/tree/main/_decision-studio) · [设计过程](https://andyzhang666666.github.io/decision-lab/method.html)\
模拟选择 · 两份工作年薪相差 2.4 万元。先选一份，再看主管对产品决策权的答复会不会让你改主意。

**[有据](https://andyzhang666666.github.io/grounded-choice/)** · [独立仓库](https://github.com/AndyZhang666666/grounded-choice) · [使用许可](https://github.com/AndyZhang666666/grounded-choice/blob/main/LICENSE)\
模拟资料 · 剔除几份扫地机体验，看哪些结论需要撤回。不联网比价，使用受许可限制。

**[通勤方案比较器](https://andyzhang666666.github.io/commute-compare/)** · [独立仓库](https://github.com/AndyZhang666666/commute-compare)\
本地计算 · 用个人记录核对路线估算，区分平均用时和迟到风险。无实时路况。

**[安心装修 · 家具选购手记](https://andyzhang666666.github.io/renovation/)** · [官网子目录](https://github.com/AndyZhang666666/AndyZhang666666.github.io/tree/main/renovation) · [迭代记录](https://github.com/AndyZhang666666/AndyZhang666666.github.io/blob/main/renovation/CHANGELOG.md)\
本地模拟 · 家具能否放下？用虚构报价算送装总价，导出交接单。

**[随便局](https://andyzhang666666.github.io/suibianju/)** · [官网子目录](https://github.com/AndyZhang666666/AndyZhang666666.github.io/tree/main/suibianju)\
本地模拟 · 3–5 位虚构成员没有预算交集时，预演改动，再分别确认。

## 工作案例与研究

**[企业 AI 与轻量业务工具](https://andyzhang666666.github.io/works/#project-fde)** · [看流程](https://andyzhang666666.github.io/cases/agent-workflow/)\
案例阅读 · 选品、客服检索与人工复核的分工。

**[个人投研 Agent 与量化研究](https://andyzhang666666.github.io/works/#project-research-agent)**\
案例阅读 · 从信息采集、研究简报到信号复盘。

**[留学咨询内容矩阵](https://andyzhang666666.github.io/works/#project-content)**\
案例阅读 · 从选题和内容分发追到有效咨询。

## 兴趣与概率

**[鱿鱼博弈实验室](https://andyzhang666666.github.io/poker-squid-lab/#sandbox)** · [独立仓库](https://github.com/AndyZhang666666/poker-squid-lab)\
本地模拟 · 重放同一手牌，换规则看额外结算怎么变。

**[Poker Lab · 手牌与训练](https://andyzhang666666.github.io/poker-ev-calculator/)** · [独立仓库](https://github.com/AndyZhang666666/poker-ev-calculator)\
本地练习 · 用公共牌同花顺核对平局、胜率和权益。

**[扑克筹码管理模拟器](https://andyzhang666666.github.io/poker-bankroll-sim/)** · [独立仓库](https://github.com/AndyZhang666666/poker-bankroll-sim)\
本地模拟 · 在同一批固定种子路径上区分曾经达标和最终达标。

**[扑克玩家类型测试](https://andyzhang666666.github.io/works/#project-poker-quiz)**\
外链介绍 · 站外测验，入口与可用性由外站维护。

## 延伸阅读

[AI 产品拆解](https://github.com/AndyZhang666666/ai-product-teardowns) · 保留可灵、豆包和百度文库的九月原文。新笔记从改镜头、审稿、工单、推荐和毛利说起。

[Creative Eval](https://github.com/AndyZhang666666/creative-eval) · 早期量表实验。40 条构造样本中有 32 条作者标注。后来的裁判校验另取 30 条，由一人标注。两批都与六篇文本的公开回放分开，不能合并推算进步幅度。

各项目以自身许可为准。工作案例只说明决策过程，不提供客户系统或内部代码。

[跨语言搜索](https://andyzhang666666.github.io/#evidence-search) · [同款、近似款与待核实款](https://andyzhang666666.github.io/#evidence-matching) · [7 秒改稿回放](docs/editorial/replay/eval-task-7s.gif) · [主页记录](CHANGELOG.md)

## 工作与其他作品

在山海星辰做创作 Agent 与可复用 Skill，在百度参与文库 AI 产品，在 Keeta 做海外用户增长。在 Keeta 做跨语言搜菜时，一个具体问题是：阿语音译多找回一道菜，要怎么判断有没有错配？

<details>
<summary>更多经历与研究背景</summary>

在 Keeta 做分层补贴实验，在理想汽车参与智能座舱交互，在 Revolut 参与订阅权益与升级流程。UCL 硕士期间研究标普 500 订单流与日内交易；Bristol 本科毕设把运动姿态监测与手机端反馈结合起来。

</details>

[工作经历](https://andyzhang666666.github.io/#work) · [Keeta 跨语言搜索案例](https://andyzhang666666.github.io/#evidence-search) · [企业工具交付](https://andyzhang666666.github.io/cases/agent-workflow/) · [Agent 执行评测](https://andyzhang666666.github.io/agent-bench/)

产品设计图和操作记录 · [Eval](docs/editorial/projects/eval.md) · [TasteRoom](docs/editorial/projects/taste.md) · [Bundle](docs/editorial/projects/bundle.md) · [RAG](docs/editorial/projects/rag.md)

## 三次产品取舍 · 2026 年 12 月

三项改动均于 12 月 26 日（UTC）合并。点进链接能看到改了什么、怎么验证。

- **Eval Lab** · 作者只交了开场，戛然而止可能正合适。[先问交付用途](https://github.com/AndyZhang666666/llm-output-eval/pull/13)，换用途时逐条确认要不要沿用旧意见，保留模型原分。
- **下一屏** · 如果不知道哪套规则是自己调的，我还会选它吗？[先隐藏规则名称](https://github.com/AndyZhang666666/AndyZhang666666.github.io/pull/39)，选完再看哪几条被挤走。两屏内容相同时不计票。
- **Bundle Lab** · 同事收到导出的表，能看出这笔钱扣在哪儿吗？[把每个覆盖订单的处理费带进导出](https://github.com/AndyZhang666666/bundle-lab/pull/12)，也能从目标毛利反推采纳率。

## 发布选记 · 2026 年 11 月

- **11.15**　安心装修。旧缓存让新作品卡片出现后又消失，修复后从官网重新走通入口。 [发布记录](https://github.com/AndyZhang666666/AndyZhang666666.github.io/pull/13)
- **11.13**　Eval。手机用户核对引文后，可以回到同一条评语继续复核。 [发布记录](https://github.com/AndyZhang666666/llm-output-eval/pull/6)
- **11.13**　Bundle。可以在折扣矩阵里预演一个方案，再决定是否采用。 [发布记录](https://github.com/AndyZhang666666/bundle-lab/pull/5)
