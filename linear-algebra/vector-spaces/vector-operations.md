# 向量运算详解

在掌握了向量的基本概念后，我们现在要深入学习向量的各种运算。向量运算就像是数学的"工具箱"，每种运算都有其独特的用途和几何意义。让我们从最简单的运算开始，逐步建立完整的向量运算体系。

## 🎯 学习目标

通过本章学习，你将能够：

- **掌握向量的线性运算**：加法、减法、数乘的深入理解
- **理解数量积（点积）**：计算方法和几何意义
- **掌握向量积（叉积）**：三维空间中的重要运算
- **理解线性组合**：向量空间的基础概念
- **应用向量运算解决实际问题**：几何、物理中的应用

---

## 📚 向量运算的分类

向量运算可以分为几个层次，让我们用生活中的例子来理解：

### 基础运算层次

- **加法和减法**：就像走路的位移叠加
- **数乘**：就像把步伐放大或缩小

### 高级运算层次

- **数量积（点积）**：测量两个向量的"相似程度"
- **向量积（叉积）**：产生垂直于两个向量的新向量

---

## ➕ 线性运算的深入理解

### 向量加法的几何直观

向量加法遵循**平行四边形法则**和**三角形法则**：

#### 三角形法则（首尾相接）

想象你在公园里散步：

- 先按向量 $\vec{a}$ 的方向走一段
- 再按向量 $\vec{b}$ 的方向走一段
- 从起点到终点的直线距离就是 $\vec{a} + \vec{b}$

数学表达：
$$\vec{a} + \vec{b} = \begin{pmatrix} a_1 + b_1 \\ a_2 + b_2 \end{pmatrix}$$

**具体计算示例**：
$$\vec{u} = \begin{pmatrix} 3 \\ 4 \end{pmatrix}, \quad \vec{v} = \begin{pmatrix} 1 \\ 2 \end{pmatrix}$$

$$\vec{u} + \vec{v} = \begin{pmatrix} 3 + 1 \\ 4 + 2 \end{pmatrix} = \begin{pmatrix} 4 \\ 6 \end{pmatrix}$$

#### 平行四边形法则

将两个向量的起点重合，以它们为邻边构成平行四边形，对角线就是向量和。

### 向量减法的几何意义

向量减法 $\vec{a} - \vec{b}$ 可以理解为 $\vec{a} + (-\vec{b})$：

$$\vec{a} - \vec{b} = \begin{pmatrix} a_1 - b_1 \\ a_2 - b_2 \end{pmatrix}$$

**几何解释**：从向量 $\vec{b}$ 的终点指向向量 $\vec{a}$ 的终点。

**实际应用**：计算位移差、速度差等。

### 数乘运算的深入分析

数乘运算 $k\vec{v}$ 的效果：

#### 当 $k > 0$ 时

- $k > 1$：向量被拉长 $k$ 倍，方向不变
- $0 < k < 1$：向量被压缩到原来的 $k$ 倍，方向不变

#### 当 $k < 0$ 时

- 向量被拉长 $|k|$ 倍，方向反转 180°

#### 当 $k = 0$ 时

- 得到零向量 $\vec{0}$

**数学表达**：
$$k\vec{v} = k\begin{pmatrix} v_1 \\ v_2 \end{pmatrix} = \begin{pmatrix} kv_1 \\ kv_2 \end{pmatrix}$$

**计算示例**：
$$2\begin{pmatrix} 3 \\ -1 \end{pmatrix} = \begin{pmatrix} 6 \\ -2 \end{pmatrix}$$

$$-0.5\begin{pmatrix} 4 \\ 2 \end{pmatrix} = \begin{pmatrix} -2 \\ -1 \end{pmatrix}$$

---

## 🔍 数量积（点积）

数量积是向量运算中最重要的概念之一，它将两个向量"压缩"成一个数。

### 数量积的定义

#### 代数定义

对于向量 $\vec{a} = \begin{pmatrix} a_1 \\ a_2 \end{pmatrix}$ 和 $\vec{b} = \begin{pmatrix} b_1 \\ b_2 \end{pmatrix}$：

$$\vec{a} \cdot \vec{b} = a_1b_1 + a_2b_2$$

#### 几何定义

$$\vec{a} \cdot \vec{b} = |\vec{a}||\vec{b}|\cos\theta$$

其中 $\theta$ 是两向量之间的夹角（$0 \leq \theta \leq \pi$）。

### 数量积的几何意义

数量积 $\vec{a} \cdot \vec{b}$ 可以理解为：

- **$\vec{a}$ 在 $\vec{b}$ 方向上的投影** × **$\vec{b}$ 的长度**
- 或者 **$\vec{b}$ 在 $\vec{a}$ 方向上的投影** × **$\vec{a}$ 的长度**

#### 物理意义

在物理学中，力 $\vec{F}$ 和位移 $\vec{s}$ 的数量积 $\vec{F} \cdot \vec{s}$ 表示做功。

### 数量积的性质

1. **交换律**：$\vec{a} \cdot \vec{b} = \vec{b} \cdot \vec{a}$

2. **分配律**：$\vec{a} \cdot (\vec{b} + \vec{c}) = \vec{a} \cdot \vec{b} + \vec{a} \cdot \vec{c}$

3. **数乘结合律**：$(k\vec{a}) \cdot \vec{b} = k(\vec{a} \cdot \vec{b})$

4. **自身数量积**：$\vec{a} \cdot \vec{a} = |\vec{a}|^2$

### 数量积的特殊情况

#### 垂直向量的判定

**重要结论**：两个非零向量垂直 ⟺ 它们的数量积为零

$$\vec{a} \perp \vec{b} \Leftrightarrow \vec{a} \cdot \vec{b} = 0$$

**证明**：当 $\theta = 90°$ 时，$\cos 90° = 0$，所以 $\vec{a} \cdot \vec{b} = |\vec{a}||\vec{b}| \cdot 0 = 0$。

#### 平行向量的情况

- 当 $\vec{a}$ 与 $\vec{b}$ 同向时：$\vec{a} \cdot \vec{b} = |\vec{a}||\vec{b}|$（最大值）
- 当 $\vec{a}$ 与 $\vec{b}$ 反向时：$\vec{a} \cdot \vec{b} = -|\vec{a}||\vec{b}|$（最小值）

### 计算示例

**例子 1：基本计算**
$$\vec{a} = \begin{pmatrix} 3 \\ 4 \end{pmatrix}, \quad \vec{b} = \begin{pmatrix} 1 \\ 2 \end{pmatrix}$$

$$\vec{a} \cdot \vec{b} = 3 \times 1 + 4 \times 2 = 3 + 8 = 11$$

**例子 2：垂直验证**
$$\vec{u} = \begin{pmatrix} 2 \\ 3 \end{pmatrix}, \quad \vec{v} = \begin{pmatrix} 3 \\ -2 \end{pmatrix}$$

$$\vec{u} \cdot \vec{v} = 2 \times 3 + 3 \times (-2) = 6 - 6 = 0$$

因此 $\vec{u} \perp \vec{v}$。

### 夹角计算

利用数量积计算两向量夹角：

$$\cos\theta = \frac{\vec{a} \cdot \vec{b}}{|\vec{a}||\vec{b}|}$$

**计算步骤**：

1. 计算数量积 $\vec{a} \cdot \vec{b}$
2. 计算模长 $|\vec{a}|$ 和 $|\vec{b}|$
3. 应用公式求 $\cos\theta$
4. 用反余弦函数求 $\theta$

**例子**：
$$\vec{a} = \begin{pmatrix} 1 \\ 1 \end{pmatrix}, \quad \vec{b} = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$$

计算过程：

- $\vec{a} \cdot \vec{b} = 1 \times 1 + 1 \times 0 = 1$
- $|\vec{a}| = \sqrt{1^2 + 1^2} = \sqrt{2}$
- $|\vec{b}| = \sqrt{1^2 + 0^2} = 1$
- $\cos\theta = \frac{1}{\sqrt{2} \times 1} = \frac{1}{\sqrt{2}} = \frac{\sqrt{2}}{2}$
- $\theta = 45°$

---

## ⚡ 向量积（叉积）

向量积是三维空间中的重要运算，它产生一个垂直于原来两个向量的新向量。

### 向量积的定义

#### 代数定义

对于三维向量 $\vec{a} = \begin{pmatrix} a_1 \\ a_2 \\ a_3 \end{pmatrix}$ 和 $\vec{b} = \begin{pmatrix} b_1 \\ b_2 \\ b_3 \end{pmatrix}$：

$$\vec{a} \times \vec{b} = \begin{pmatrix} a_2b_3 - a_3b_2 \\ a_3b_1 - a_1b_3 \\ a_1b_2 - a_2b_1 \end{pmatrix}$$

#### 行列式记号

$$\vec{a} \times \vec{b} = \begin{vmatrix} \vec{i} & \vec{j} & \vec{k} \\ a_1 & a_2 & a_3 \\ b_1 & b_2 & b_3 \end{vmatrix}$$

其中 $\vec{i}, \vec{j}, \vec{k}$ 是标准单位向量。

#### 几何定义

$$|\vec{a} \times \vec{b}| = |\vec{a}||\vec{b}|\sin\theta$$

方向遵循**右手法则**：

1. 四指从 $\vec{a}$ 转向 $\vec{b}$
2. 拇指指向即为 $\vec{a} \times \vec{b}$ 的方向

### 向量积的几何意义

1. **模长**：$|\vec{a} \times \vec{b}|$ 等于以 $\vec{a}$ 和 $\vec{b}$ 为边的平行四边形的面积

2. **方向**：垂直于 $\vec{a}$ 和 $\vec{b}$ 构成的平面

3. **物理意义**：力矩、角动量等都用向量积表示

### 向量积的性质

1. **反交换律**：$\vec{a} \times \vec{b} = -\vec{b} \times \vec{a}$

2. **分配律**：$\vec{a} \times (\vec{b} + \vec{c}) = \vec{a} \times \vec{b} + \vec{a} \times \vec{c}$

3. **数乘结合律**：$(k\vec{a}) \times \vec{b} = k(\vec{a} \times \vec{b})$

4. **平行向量**：$\vec{a} \parallel \vec{b} \Leftrightarrow \vec{a} \times \vec{b} = \vec{0}$

### 计算示例

**例子 1：标准单位向量**
$$\vec{i} \times \vec{j} = \vec{k}, \quad \vec{j} \times \vec{k} = \vec{i}, \quad \vec{k} \times \vec{i} = \vec{j}$$

**例子 2：一般向量**
$$\vec{a} = \begin{pmatrix} 1 \\ 2 \\ 3 \end{pmatrix}, \quad \vec{b} = \begin{pmatrix} 4 \\ 5 \\ 6 \end{pmatrix}$$

计算 $\vec{a} \times \vec{b}$：

$$\vec{a} \times \vec{b} = \begin{pmatrix} 2 \times 6 - 3 \times 5 \\ 3 \times 4 - 1 \times 6 \\ 1 \times 5 - 2 \times 4 \end{pmatrix} = \begin{pmatrix} 12 - 15 \\ 12 - 6 \\ 5 - 8 \end{pmatrix} = \begin{pmatrix} -3 \\ 6 \\ -3 \end{pmatrix}$$

**验证垂直性**：

- $\vec{a} \cdot (\vec{a} \times \vec{b}) = (1, 2, 3) \cdot (-3, 6, -3) = -3 + 12 - 9 = 0$ ✓
- $\vec{b} \cdot (\vec{a} \times \vec{b}) = (4, 5, 6) \cdot (-3, 6, -3) = -12 + 30 - 18 = 0$ ✓

---

## 🔗 线性组合

线性组合是向量空间理论的基础概念，它描述了如何用已知向量构造新向量。

### 线性组合的定义

给定向量 $\vec{v_1}, \vec{v_2}, \ldots, \vec{v_n}$ 和标量 $c_1, c_2, \ldots, c_n$，称：

$$\vec{v} = c_1\vec{v_1} + c_2\vec{v_2} + \cdots + c_n\vec{v_n}$$

为向量 $\vec{v_1}, \vec{v_2}, \ldots, \vec{v_n}$ 的**线性组合**。

### 生活中的线性组合

想象你在调配颜料：

- 红色向量 $\vec{r}$，蓝色向量 $\vec{b}$，黄色向量 $\vec{y}$
- 混合颜色 = $0.3\vec{r} + 0.5\vec{b} + 0.2\vec{y}$
- 这就是一个线性组合！

### 线性组合的性质

1. **封闭性**：向量空间中任意向量的线性组合仍在该空间中

2. **唯一性**：在线性无关向量组下，线性组合的系数是唯一的

3. **可加性**：$(c_1\vec{v_1} + c_2\vec{v_2}) + (d_1\vec{v_1} + d_2\vec{v_2}) = (c_1+d_1)\vec{v_1} + (c_2+d_2)\vec{v_2}$

### 计算示例

**例子**：用向量 $\vec{v_1} = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$ 和 $\vec{v_2} = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$ 表示 $\vec{w} = \begin{pmatrix} 3 \\ 4 \end{pmatrix}$

解：设 $\vec{w} = c_1\vec{v_1} + c_2\vec{v_2}$

$$\begin{pmatrix} 3 \\ 4 \end{pmatrix} = c_1\begin{pmatrix} 1 \\ 0 \end{pmatrix} + c_2\begin{pmatrix} 0 \\ 1 \end{pmatrix} = \begin{pmatrix} c_1 \\ c_2 \end{pmatrix}$$

因此 $c_1 = 3, c_2 = 4$，即：
$$\vec{w} = 3\vec{v_1} + 4\vec{v_2}$$

---

## 🎯 综合应用示例

### 应用 1：投影计算

计算向量 $\vec{a}$ 在向量 $\vec{b}$ 上的投影：

**投影公式**：
$$\text{proj}_{\vec{b}}\vec{a} = \frac{\vec{a} \cdot \vec{b}}{|\vec{b}|^2}\vec{b}$$

**投影长度**：
$$|\text{proj}_{\vec{b}}\vec{a}| = \frac{|\vec{a} \cdot \vec{b}|}{|\vec{b}|}$$

### 应用 2：距离计算

点到直线的距离可以用向量运算计算：

设直线通过点 $P_0$，方向向量为 $\vec{d}$，求点 $P$ 到直线的距离。

**公式**：
$$\text{距离} = \frac{|\overrightarrow{P_0P} \times \vec{d}|}{|\vec{d}|}$$

### 应用 3：面积计算

用向量积计算三角形面积：

设三角形的两边向量为 $\vec{a}$ 和 $\vec{b}$，则：

**三角形面积** = $\frac{1}{2}|\vec{a} \times \vec{b}|$

**平行四边形面积** = $|\vec{a} \times \vec{b}|$

---

## 📝 练习题

### 基础练习

**练习 1**：计算下列向量运算

1. $\begin{pmatrix} 2 \\ 3 \end{pmatrix} + \begin{pmatrix} 1 \\ 4 \end{pmatrix}$
2. $3\begin{pmatrix} 1 \\ -2 \end{pmatrix} - 2\begin{pmatrix} 3 \\ 1 \end{pmatrix}$

**练习 2**：计算数量积

1. $\begin{pmatrix} 3 \\ 4 \end{pmatrix} \cdot \begin{pmatrix} 1 \\ 2 \end{pmatrix}$
2. $\begin{pmatrix} 1 \\ 2 \\ 3 \end{pmatrix} \cdot \begin{pmatrix} 2 \\ -1 \\ 0 \end{pmatrix}$

**练习 3**：计算向量积
$$\begin{pmatrix} 1 \\ 0 \\ 1 \end{pmatrix} \times \begin{pmatrix} 0 \\ 1 \\ 1 \end{pmatrix}$$

### 应用练习

**练习 4**：判断下列向量是否垂直

1. $\vec{a} = \begin{pmatrix} 2 \\ -3 \end{pmatrix}$，$\vec{b} = \begin{pmatrix} 3 \\ 2 \end{pmatrix}$
2. $\vec{u} = \begin{pmatrix} 1 \\ 2 \\ -1 \end{pmatrix}$，$\vec{v} = \begin{pmatrix} 2 \\ 0 \\ 2 \end{pmatrix}$

**练习 5**：计算向量夹角
求向量 $\begin{pmatrix} 1 \\ \sqrt{3} \end{pmatrix}$ 和 $\begin{pmatrix} \sqrt{3} \\ 1 \end{pmatrix}$ 的夹角。

**练习 6**：线性组合
用向量 $\vec{e_1} = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$ 和 $\vec{e_2} = \begin{pmatrix} 1 \\ -1 \end{pmatrix}$ 的线性组合表示 $\begin{pmatrix} 5 \\ 3 \end{pmatrix}$。

---

## 💡 学习小结

通过本章学习，我们掌握了：

### 核心概念

- **线性运算**：向量的加减法和数乘运算
- **数量积**：将两个向量映射为一个数，体现向量的"相似程度"
- **向量积**：产生垂直向量，在三维几何中极其重要
- **线性组合**：向量空间理论的基础

### 重要公式汇总

<!-- prettier-ignore -->
| 运算类型 | 公式 | 几何意义 |
|---------|------|---------|
| 向量加法 | $\vec{a} + \vec{b} = \begin{pmatrix} a_1+b_1 \\ a_2+b_2 \end{pmatrix}$ | 首尾相接 |
| 数量积 | $\vec{a} \cdot \vec{b} = a_1b_1 + a_2b_2$ | 投影×长度 |
| 向量积 | $\vec{a} \times \vec{b} = \begin{pmatrix} a_2b_3-a_3b_2 \\ a_3b_1-a_1b_3 \\ a_1b_2-a_2b_1 \end{pmatrix}$ | 垂直向量 |
| 夹角公式 | $\cos\theta = \frac{\vec{a} \cdot \vec{b}}{\lvert\vec{a}\rvert\lvert\vec{b}\rvert}$ | 向量夹角 |

### 下一步学习

掌握了向量运算后，我们将学习：

- 矩阵理论：向量运算的推广
- 线性变换：向量空间之间的映射
- 特征值理论：矩阵的本质特征

**继续探索线性代数的精彩世界吧！** 🚀
