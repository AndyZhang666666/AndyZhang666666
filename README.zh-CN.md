[English](README.md) · [为什么是 4 → 1 → 4？](https://andyzhang666666.github.io/llm-output-eval/runs/) · [个人网站](https://andyzhang666666.github.io/) · [简历](https://andyzhang666666.github.io/#resumes)

<p>
<picture>
  <source media="(max-width: 720px) and (prefers-color-scheme: dark) and (prefers-reduced-motion: no-preference)" srcset="assets/g18/pocket-dark.svg">
  <source media="(max-width: 720px) and (prefers-reduced-motion: no-preference)" srcset="assets/g18/pocket-light.svg">
  <source media="(prefers-color-scheme: dark) and (prefers-reduced-motion: no-preference)" srcset="assets/g18/wide-dark.svg">
  <source media="(prefers-reduced-motion: no-preference)" srcset="assets/g18/wide-light.svg">
  <source media="(max-width: 720px) and (prefers-color-scheme: dark)" srcset="assets/g18/pocket-dark-still.svg">
  <source media="(max-width: 720px)" srcset="assets/g18/pocket-light-still.svg">
  <source media="(prefers-color-scheme: dark)" srcset="assets/g18/wide-dark-still.svg">
  <img alt="张千羽 · 同一篇日记 G18，三次剧情连贯性评分为 4、1、4，满分 5 分。" width="100%" src="assets/g18/wide-light-still.svg">
</picture>
</p>

我是**张千羽**，AI 产品经理。我为编剧做创作工具，也在 Keeta 做过海外增长。[联系我](mailto:andy_zzz@yeah.net)

### <img src="assets/cover-art/eval.svg" width="20" height="20" alt=""> &nbsp;Eval Lab · 这篇日记，你会给 3 分吗？

同一篇日记，模型给连贯性打了 **4、1、4 分**。平均是 3 分，可它一次也没给过 3。[对照评语](https://andyzhang666666.github.io/llm-output-eval/?sample=e06&dimension=structure#diary-judge)

<details>
<summary>我写的那条规则，哪里出了问题？</summary>

为了拦住说明书，我让模型给非叙事材料打最低分。第二次它把日记读成了清单，五项全打了 1 分。另两次，它都按时间线评价了连贯性。现在我想先问作者，这段文字是要当故事交，还是留给自己看的？

[逐次核对原始分数](https://github.com/AndyZhang666666/llm-output-eval/blob/888532b7be546fa363ba8f26158227a369ce5ef8/validation/results/consistency.json#L4074-L4295) · [换成一段开场，再试一次](https://andyzhang666666.github.io/llm-output-eval/?sample=e06&dimension=structure)

</details>

### <img src="assets/cover-art/search.svg" width="20" height="20" alt=""> &nbsp;Agent Bench · 工单超时了，要再写一遍吗？

[对比两次执行](https://andyzhang666666.github.io/agent-bench/)。两次都只写入了一条备注。只有一边查了原操作 ID，又读了一遍工单，才回复“已写入”。[恢复测试](https://github.com/AndyZhang666666/AndyZhang666666.github.io/blob/main/agent-bench/docs/RECOVERY-CHECKS.md)

### <img src="assets/cover-art/margin.svg" width="20" height="20" alt=""> &nbsp;Bundle Lab · 每单多花 1 分，套餐还赚钱吗？

[每个覆盖订单多收 1 分处理费](https://andyzhang666666.github.io/bundle-lab/simulate/?v=1&sample=cola-rice&adoption=0.25&discount=0.12)，每 100 单的净增毛利从 +0.44 元变成 −0.56 元。[查看改动](https://github.com/AndyZhang666666/bundle-lab/pull/12)

> 无需密钥。评分来自历史记录，工单按脚本回放，订单为模拟数据。

[所有作品](PROJECTS.md) · [产品手记](https://github.com/AndyZhang666666/ai-product-teardowns) · [查一条会过期的制度](https://andyzhang666666.github.io/rag-lab/) · [调整下一屏推荐](https://andyzhang666666.github.io/next-screen/) · [工作经历](https://andyzhang666666.github.io/#work)
