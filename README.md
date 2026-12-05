# Math-X · 数学笔记与代码实践

**[打开在线课程](https://rcyw.github.io/math-x/)** · [浏览 Notebook 目录](https://rcyw.github.io/math-x/notebooks/index.html)

Math-X 用中文笔记讲解数学概念、公式推导和例题。配套的 Jupyter Notebook 用 Python 做符号运算、绘制函数图像、模拟随机试验。

可以从二次方程读起。当 $c$ 分别取 $-1$、$0$ 和 $1$ 时，方程 $x^2+c=0$ 各有几个不同的实数根？先用判别式预测，再用 Notebook 画图，数一数每条抛物线与横轴的交点。[二次方程笔记](algebra/equations/quadratic-equations.md) · [配套 Notebook](algebra/equations/quadratic-equations.ipynb)

## 学科指南

各学科指南列出推荐的学习顺序、笔记和代码练习。课程站会把已规划的空白条目标为「待补充」。

| 学科 | 学习内容 |
| --- | --- |
| [代数](algebra/README.md) | 从四则运算和表达式开始，学习方程、不等式、函数与多项式。 |
| [线性代数](linear-algebra/README.md) | 用向量和矩阵表示线性方程组，再用高斯消元法求解。 |
| [高等代数专题](advanced-algebra/README.md) | 群、环、域与多项式环的学习路线，以及通往伽罗瓦理论的先修知识。 |
| [微积分](calculus/README.md) | 从极限理解导数与积分，再用泰勒级数近似函数。 |
| [几何](geometry/README.md) | 研究平面与立体图形，用坐标描述几何变换，用单位圆理解三角函数。 |
| [概率论](probability/README.md) | 用随机变量和分布描述试验结果，通过模拟理解大数定律和中心极限定理。 |
| [统计学](statistics/README.md) | 用图表和统计量描述样本，再用抽样分布和点估计推断总体参数。 |

## 本地预览课程站

准备 Python 3、Node.js 24.16 或更高版本，以及仓库指定版本的 pnpm。在仓库根目录运行以下命令。[版本配置](package.json)

```sh
pnpm install --frozen-lockfile
pnpm dev
```

从 **Courses** 选一篇笔记，点击 **Notebooks** 查看配套代码。宽屏可以并排阅读，关闭 Notebook 窗口会回到原来的阅读位置。[本地课程站（127.0.0.1:4322）](http://127.0.0.1:4322/)

## 运行 Notebook

同一主题的 `.md` 笔记和 `.ipynb` 练习放在同一目录，文件名只差扩展名。课程站的 **Download .ipynb** 按钮可以下载 Notebook 原文件。

在 macOS 或 Linux 上，可从仓库根目录创建 Python 虚拟环境，安装依赖后直接打开二次方程的练习。[Python 依赖](requirements.txt)

```sh
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
jupyter notebook algebra/equations/quadratic-equations.ipynb
```

在 Windows PowerShell 中，前两行分别使用 `py -m venv .venv` 和 `.\.venv\Scripts\Activate.ps1`。

## 许可

Math-X 的原创笔记、Notebook 和代码采用 [MIT 许可](LICENSE)。课程站沿用 D2L-x 和 Desk 的桌面阅读界面，第三方组件和字体保留各自的许可。[组件来源与字体许可](site/vendor/desk/README.md)
