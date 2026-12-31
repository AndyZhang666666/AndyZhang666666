[中文](README.zh-CN.md) · [Why 4 → 1 → 4?](https://andyzhang666666.github.io/llm-output-eval/runs/?lang=en) · [Portfolio](https://andyzhang666666.github.io/?lang=en) · [CVs (ZH)](https://andyzhang666666.github.io/?lang=en#resumes)

<p>
<picture>
  <source media="(max-width: 720px) and (prefers-color-scheme: dark) and (prefers-reduced-motion: no-preference)" srcset="assets/g18/pocket-dark.svg">
  <source media="(max-width: 720px) and (prefers-reduced-motion: no-preference)" srcset="assets/g18/pocket-light.svg">
  <source media="(prefers-color-scheme: dark) and (prefers-reduced-motion: no-preference)" srcset="assets/g18/wide-dark.svg">
  <source media="(prefers-reduced-motion: no-preference)" srcset="assets/g18/wide-light.svg">
  <source media="(max-width: 720px) and (prefers-color-scheme: dark)" srcset="assets/g18/pocket-dark-still.svg">
  <source media="(max-width: 720px)" srcset="assets/g18/pocket-light-still.svg">
  <source media="(prefers-color-scheme: dark)" srcset="assets/g18/wide-dark-still.svg">
  <img alt="Andy Zhang · G18, one diary. Coherence across three runs: 4, 1, 4 out of 5." width="100%" src="assets/g18/wide-light-still.svg">
</picture>
</p>

I’m **Qianyu (Andy) Zhang**, an AI PM. I’ve built tools for screenwriters and worked on growth at Keeta. [Email](mailto:andy_zzz@yeah.net)

### <img src="assets/cover-art/eval.svg" width="20" height="20" alt=""> &nbsp;Eval Lab · Is 3/5 a fair score?

The judge gave one diary **4, 1, 4** for coherence. It never gave it a 3. [Replay the reviews](https://andyzhang666666.github.io/llm-output-eval/?sample=e06&dimension=structure&lang=en#diary-judge) (Chinese text).

<details>
<summary>What went wrong with the rule I wrote?</summary>

I added a rule that gives non-stories, like product manuals, the minimum score. On the second run, the judge read the diary as a list and gave it 1 across all five dimensions. The other runs followed the timeline. I’d ask the writer what kind of piece they meant to submit.

[See the raw scores](https://github.com/AndyZhang666666/llm-output-eval/blob/888532b7be546fa363ba8f26158227a369ce5ef8/validation/results/consistency.json#L4074-L4295) · [Try the same question on an opening scene](https://andyzhang666666.github.io/llm-output-eval/?sample=e06&dimension=structure&lang=en)

</details>

### <img src="assets/cover-art/search.svg" width="20" height="20" alt=""> &nbsp;Agent Bench · The ticket update timed out. Would you retry?

[Replay two runs](https://andyzhang666666.github.io/agent-bench/?lang=en). Both left one note. One checked the original operation ID and reread the ticket before reporting success. [Tests](https://github.com/AndyZhang666666/AndyZhang666666.github.io/blob/main/agent-bench/docs/RECOVERY-CHECKS.md)

### <img src="assets/cover-art/margin.svg" width="20" height="20" alt=""> &nbsp;Bundle Lab · What if each order costs ¥0.01 more?

[Add ¥0.01 per covered order](https://andyzhang666666.github.io/bundle-lab/simulate/?v=1&sample=cola-rice&adoption=0.25&discount=0.12&lang=en) and incremental gross profit falls from +¥0.44 to −¥0.56 per 100 covered orders. [What changed](https://github.com/AndyZhang666666/bundle-lab/pull/12)

> No key needed. Saved reviews, a scripted ticket and simulated orders.

[All projects](PROJECTS.en.md) · [Product notes](https://github.com/AndyZhang666666/ai-product-teardowns/blob/main/README.en.md) · [Policy search](https://andyzhang666666.github.io/rag-lab/?lang=en) · [Recommendation controls](https://andyzhang666666.github.io/next-screen/?lang=en) · [Work](https://andyzhang666666.github.io/?lang=en#work)
