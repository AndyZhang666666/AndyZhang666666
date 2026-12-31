# 个人主页更新记录

## 2026-12-31 · G18

- 朱红折线取自同一篇日记的三次连贯性评分。可在[来源记录](docs/decisions/g18.json)区分单项和总分。使用 `python3 scripts/editorial/cover.py --check` 核对八种封面。
- 首页依次展示文稿复核、工单回执、商业化试算。保留 E06 和 6% / 8% 的原始案例，另附 30 份构造材料的回放。补录三项十二月改动。
- [账号展示](docs/profile-display.json)单列修改前后的说明和顺序。保存记录本身不会修改账户。
- `node scripts/check-public-tasks.mjs --static` 核对中英文、图片和作品入口。安装 Playwright 和 Chrome 后可用 `BROWSER_CHANNEL=chrome node scripts/check-public-tasks.mjs` 走查公开示例。本地验证时，用 `EVAL_ARCHIVE_URL` 指向包含 index.html 的文件网址或本地服务地址。

## 2026-12-20 · 本地候选

- 把工单恢复、评分复核和套餐毛利放到中英文首页。手机上先看到体验链接，再看到折页。
- 保留完整的 23 项作品和原发布记录。英文目录标出中文界面，并保留示例、案例编号和定位参数。
- [账号展示草案](docs/profile-display.json)仅记录简介、仓库顺序和官网仓库说明的计划差异。修改此文件不会更改账号设置。
- Run `node scripts/check-public-tasks.mjs --static` to check both languages. With Playwright and Chrome, run `BROWSER_CHANNEL=chrome node scripts/check-public-tasks.mjs` to check the public tasks without submitting data.

## 2026-11-25

Reorganized the bilingual profile around five public tasks. The project index carries the longer case notes and their original release links.

## 2026-11-23 · 候选

- 在草稿 PR #1 合入公开主页的 e06 评分复核和新增项目索引，双语首屏增加三个实际操作。
- 官网简历入口对接三个方向的 PDF，Keeta 跨语言检索案例与套餐定价算例分别呈现。
- [GitHub 前后对照与回归检查](docs/editorial/review-1123/README.md)记录实际页面、公开算例和可重复的检查步骤。


## 2026-11-12

- 中英文四精选同步官网已发布的 Eval、TasteRoom、Bundle、可信 RAG，更新当前任务入口和设计/源码入口。Agent 保留在分类导航。
- 使用11月11日已发布源码内的真实功能截图，固定源提交并记录文件哈希与演示方式；保留旧素材，不改写原捕获日期。
- 增加三条“最近交付”，链接真实合并PR；前置引用复核、偏好授权和冻结验证计划的产品判断。
- 同步中英文分类索引中的四项能力，补齐鱿鱼博弈实验室入口；既有项目与职业经历保留。
- 六个原生置顶保留真实仓库，按评测、官网源码、套餐、增长实验、事实核验、定价重排。

## 2026-10-31

- 更新 GitHub 展示入口与仓库内截图，素材不再依赖官网共享缩略图目录。
- 前置设计、启动与验证入口，保留原有数据、运行方式和限制说明。
- 压低明暗横幅，四个精选作品使用一致画幅，并提供 Agent 程序回放和静态替代帧。

## 2026-10-29

- 重写中文主页，并提供独立英文版，按 Agent、评测、生活产品、增长与商业化组织阅读路线。
- 加入 Agent 执行评测台和可信 RAG 实验台；保留 Eval Lab，标明各作品的源码、体验和运行方式。
- 增加中英文项目索引、明暗主题原创 SVG 页首与真实产品界面。
- 以现行产品简历和官网公开内容整理工作实践，独立作品与工作业绩分开说明。
- 旧版 Creative Eval 归入历史迭代；保留各独立仓库与既有提交历史。

## 2026-10-24

- 合并两轮文本评测的中英文项目行，保留 V1 仓库与迭代链接，各自成绩不混算。
- 财报核验增加独立免 Key Demo 链接，说明复核、争议和未运行留出集的边界。
- 通勤项目同步快速估算与实测记录体验，删除与原预设表格矛盾的打车结论。
- 原结构及其他项目行保持。

## 2026-10-23

- 同步 Bundle Lab、Growth Experiment Lab、Pricing Model Sim 和 llm-output-eval 的中英项目说明。
- 明确历史回放、合成推演与实际业务结论的区别。
- 保留其余项目和主页结构，未修改扑克、通勤、有据或企业交付案例。
