# Math-X 仓库规则

在本仓库执行任务时，按下表读取并遵循适用的规则。一个任务可以同时适用多项规则。

| 适用时机 | 应读取的规则 |
| --- | --- |
| 开始任何任务 | [全局语言与代码规范](.agents/rules/global.md)、[项目结构、命名与内容规范](.agents/rules/general-rules.md) |
| 动手修改前，确认已理解任务目标 | [需求确认规则](.agents/rules/confidence-check.md) |
| 整理或改写已有教学内容，包括讲解、公式推导和代码示例 | [内容重构规范](.agents/rules/content-refactor.md) |
| 创建、修改或审查 Jupyter Notebook（`.ipynb`） | [Notebook 单元格、公式与输出规范](.agents/rules/jupyter-rules.md) |

重写 Notebook 中的教学讲解时，同时遵循内容重构和 Notebook 规范。项目或专项规则对通用要求有明确例外时，按该例外执行。

规则正文维护在 `.agents/rules/`。新增、移除或更名规则文件时，同步更新上表。
