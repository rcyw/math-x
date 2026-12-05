# 向量基础概念

欢迎进入线性代数的世界！向量是线性代数的基础概念，就像建房子的砖块一样重要。让我们从最基础的概念开始，一步步理解向量的本质。

## 🎯 学习目标

通过本章学习，你将能够：

- **理解向量的本质**：掌握向量的定义和几何意义
- **区分标量和向量**：理解量的不同类型
- **掌握向量表示法**：学会用不同方式表示向量
- **理解向量的几何意义**：建立直观的空间感知
- **掌握基本向量运算**：加法、减法和数乘运算

---

## 📖 什么是向量？

### 从生活中理解向量

想象你在一个城市中导航：

- **位移**：从家到学校，你不仅需要知道距离（3 公里），还需要知道方向（东北方向）
- **力**：推箱子时，你施加的力不仅有大小（50 牛顿），还有方向（向前）
- **速度**：汽车行驶时，速度不仅有快慢（60 公里/小时），还有方向（向北）

这些都是**向量**的例子！向量是既有大小又有方向的量。

### 向量的数学定义

**向量**（Vector）是一个有序的数组，表示空间中的一个位移、方向或状态。

#### 二维向量

在平面中，向量可以表示为：

$$\vec{v} = \begin{pmatrix} v_1 \\ v_2 \end{pmatrix}$$

其中：

- $v_1$ 是向量在 x 轴方向的分量
- $v_2$ 是向量在 y 轴方向的分量

**具体例子**：

$$\vec{a} = \begin{pmatrix} 3 \\ 4 \end{pmatrix}$$

这表示一个向右移动 3 个单位，向上移动 4 个单位的向量。

#### 三维向量

在空间中，向量表示为：

$$\vec{v} = \begin{pmatrix} v_1 \\ v_2 \\ v_3 \end{pmatrix}$$

**具体例子**：

$$\vec{b} = \begin{pmatrix} 1 \\ 2 \\ 3 \end{pmatrix}$$

### 向量的不同表示方法

同一个向量可以用多种方式表示：

#### 1. 列向量形式（最常用）

$$\vec{v} = \begin{pmatrix} 3 \\ 4 \end{pmatrix}$$

#### 2. 行向量形式

$$\vec{v} = (3, 4)$$

#### 3. 单位向量形式

$$\vec{v} = 3\vec{i} + 4\vec{j}$$

其中 $\vec{i} = (1, 0)$，$\vec{j} = (0, 1)$ 是标准单位向量。

#### 4. 箭头记号

从原点 $O(0,0)$ 到点 $P(3,4)$ 的向量记作 $\overrightarrow{OP}$。

---

## 📐 向量的几何意义

### 向量的可视化

向量在几何上表示为一个**有向线段**（箭头）：

- **箭头的长度**：表示向量的大小（模长）
- **箭头的方向**：表示向量的方向

#### 重要概念：向量的位置无关性

**关键理解**：向量关心的是"位移"，而不是"位置"。

想象你有一支箭：

- 无论你把这支箭放在房间的哪个位置
- 只要箭的长度和指向不变
- 它就代表同一个向量

这就是为什么下面这些箭头都表示同一个向量 $\begin{pmatrix} 3 \\ 4 \end{pmatrix}$：

- 从 $(0,0)$ 到 $(3,4)$ 的箭头
- 从 $(1,1)$ 到 $(4,5)$ 的箭头
- 从 $(-2,3)$ 到 $(1,7)$ 的箭头

### 向量的模长（大小）

向量的**模长**（magnitude）或**长度**用 $|\vec{v}|$ 或 $\|\vec{v}\|$ 表示。

#### 二维向量的模长

对于向量 $\vec{v} = \begin{pmatrix} v_1 \\ v_2 \end{pmatrix}$：

$$|\vec{v}| = \sqrt{v_1^2 + v_2^2}$$

这就是我们熟悉的**勾股定理**！

**例子**：

对于 $\vec{a} = \begin{pmatrix} 3 \\ 4 \end{pmatrix}$：

$$|\vec{a}| = \sqrt{3^2 + 4^2} = \sqrt{9 + 16} = \sqrt{25} = 5$$

#### 三维向量的模长

对于向量 $\vec{v} = \begin{pmatrix} v_1 \\ v_2 \\ v_3 \end{pmatrix}$：

$$|\vec{v}| = \sqrt{v_1^2 + v_2^2 + v_3^2}$$

**例子**：

对于 $\vec{b} = \begin{pmatrix} 1 \\ 2 \\ 3 \end{pmatrix}$：

$$|\vec{b}| = \sqrt{1^2 + 2^2 + 3^2} = \sqrt{1 + 4 + 9} = \sqrt{14}$$

---

## ➕ 向量的基本运算

### 1. 向量加法

#### 几何意义：首尾相接

向量加法遵循"**首尾相接**"的原则：

想象你先走向量 $\vec{a}$，再走向量 $\vec{b}$，最终的位移就是 $\vec{a} + \vec{b}$。

#### 代数运算

$$\vec{a} + \vec{b} = \begin{pmatrix} a_1 \\ a_2 \end{pmatrix} + \begin{pmatrix} b_1 \\ b_2 \end{pmatrix} = \begin{pmatrix} a_1 + b_1 \\ a_2 + b_2 \end{pmatrix}$$

**具体例子**：

$$\begin{pmatrix} 3 \\ 4 \end{pmatrix} + \begin{pmatrix} 1 \\ 2 \end{pmatrix} = \begin{pmatrix} 3+1 \\ 4+2 \end{pmatrix} = \begin{pmatrix} 4 \\ 6 \end{pmatrix}$$

#### 向量加法的性质

1. **交换律**：$\vec{a} + \vec{b} = \vec{b} + \vec{a}$
2. **结合律**：$(\vec{a} + \vec{b}) + \vec{c} = \vec{a} + (\vec{b} + \vec{c})$
3. **零向量**：$\vec{a} + \vec{0} = \vec{a}$

### 2. 向量减法

#### 几何意义：从终点指向起点

$\vec{a} - \vec{b}$ 可以理解为：从 $\vec{b}$ 的终点指向 $\vec{a}$ 的终点的向量。

#### 代数运算

$$\vec{a} - \vec{b} = \begin{pmatrix} a_1 \\ a_2 \end{pmatrix} - \begin{pmatrix} b_1 \\ b_2 \end{pmatrix} = \begin{pmatrix} a_1 - b_1 \\ a_2 - b_2 \end{pmatrix}$$

**具体例子**：

$$\begin{pmatrix} 5 \\ 7 \end{pmatrix} - \begin{pmatrix} 2 \\ 3 \end{pmatrix} = \begin{pmatrix} 5-2 \\ 7-3 \end{pmatrix} = \begin{pmatrix} 3 \\ 4 \end{pmatrix}$$

### 3. 数乘运算（标量乘法）

#### 几何意义：伸缩和反向

用实数 $k$ 乘以向量 $\vec{v}$：

- 当 $k > 1$：向量变长，方向不变
- 当 $0 < k < 1$：向量变短，方向不变
- 当 $k < 0$：向量反向，长度变为 $|k|$ 倍
- 当 $k = 0$：得到零向量

#### 代数运算

$$k\vec{v} = k\begin{pmatrix} v_1 \\ v_2 \end{pmatrix} = \begin{pmatrix} kv_1 \\ kv_2 \end{pmatrix}$$

**具体例子**：

$$3\begin{pmatrix} 2 \\ 1 \end{pmatrix} = \begin{pmatrix} 3 \times 2 \\ 3 \times 1 \end{pmatrix} = \begin{pmatrix} 6 \\ 3 \end{pmatrix}$$

$$-2\begin{pmatrix} 1 \\ 3 \end{pmatrix} = \begin{pmatrix} -2 \times 1 \\ -2 \times 3 \end{pmatrix} = \begin{pmatrix} -2 \\ -6 \end{pmatrix}$$

#### 数乘运算的性质

1. **结合律**：$(k_1k_2)\vec{v} = k_1(k_2\vec{v})$
2. **分配律**：$k(\vec{a} + \vec{b}) = k\vec{a} + k\vec{b}$
3. **分配律**：$(k_1 + k_2)\vec{v} = k_1\vec{v} + k_2\vec{v}$

---

## 🔍 特殊向量

### 1. 零向量

**零向量** $\vec{0}$ 是所有分量都为零的向量：

$$\vec{0} = \begin{pmatrix} 0 \\ 0 \end{pmatrix} \text{（二维）} \quad \vec{0} = \begin{pmatrix} 0 \\ 0 \\ 0 \end{pmatrix} \text{（三维）}$$

**性质**：

- 零向量没有确定的方向
- 零向量的模长为 0
- 任何向量加上零向量等于自身

### 2. 单位向量

**单位向量**是模长为 1 的向量。

#### 标准单位向量

在二维空间中：

- $\vec{i} = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$：x 轴方向的单位向量
- $\vec{j} = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$：y 轴方向的单位向量

在三维空间中：

- $\vec{i} = \begin{pmatrix} 1 \\ 0 \\ 0 \end{pmatrix}$：x 轴方向的单位向量
- $\vec{j} = \begin{pmatrix} 0 \\ 1 \\ 0 \end{pmatrix}$：y 轴方向的单位向量
- $\vec{k} = \begin{pmatrix} 0 \\ 0 \\ 1 \end{pmatrix}$：z 轴方向的单位向量

#### 向量的单位化

任何非零向量 $\vec{v}$ 都可以单位化：

$$\hat{v} = \frac{\vec{v}}{|\vec{v}|}$$

其中 $\hat{v}$ 表示 $\vec{v}$ 方向的单位向量。

**例子**：

对于 $\vec{a} = \begin{pmatrix} 3 \\ 4 \end{pmatrix}$，$|\vec{a}| = 5$：

$$\hat{a} = \frac{1}{5}\begin{pmatrix} 3 \\ 4 \end{pmatrix} = \begin{pmatrix} 0.6 \\ 0.8 \end{pmatrix}$$

验证：$|\hat{a}| = \sqrt{0.6^2 + 0.8^2} = \sqrt{0.36 + 0.64} = 1$ ✓

### 3. 相反向量

向量 $\vec{v}$ 的**相反向量**是 $-\vec{v}$：

$$-\vec{v} = -\begin{pmatrix} v_1 \\ v_2 \end{pmatrix} = \begin{pmatrix} -v_1 \\ -v_2 \end{pmatrix}$$

**性质**：

- $\vec{v} + (-\vec{v}) = \vec{0}$
- $|-\vec{v}| = |\vec{v}|$
- 方向与原向量相反

---

## 🧭 向量的方向

### 方向角

在二维平面中，向量 $\vec{v} = \begin{pmatrix} v_1 \\ v_2 \end{pmatrix}$ 与 x 轴正方向的夹角 $\theta$ 称为**方向角**：

$$\theta = \arctan\left(\frac{v_2}{v_1}\right)$$

**注意**：需要根据向量所在的象限确定正确的角度。

### 方向余弦

在三维空间中，向量 $\vec{v}$ 与坐标轴的夹角余弦称为**方向余弦**：

$$\cos\alpha = \frac{v_1}{|\vec{v}|}, \quad \cos\beta = \frac{v_2}{|\vec{v}|}, \quad \cos\gamma = \frac{v_3}{|\vec{v}|}$$

其中 $\alpha, \beta, \gamma$ 分别是向量与 x、y、z 轴的夹角。

**重要性质**：$\cos^2\alpha + \cos^2\beta + \cos^2\gamma = 1$

---

## 📝 练习题

### 基础练习

**练习 1**：计算下列向量的模长

1. $\vec{a} = \begin{pmatrix} 5 \\ 12 \end{pmatrix}$
2. $\vec{b} = \begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix}$
3. $\vec{c} = \begin{pmatrix} -3 \\ 4 \end{pmatrix}$

**练习 2**：进行向量运算

1. $\begin{pmatrix} 2 \\ 3 \end{pmatrix} + \begin{pmatrix} 4 \\ 1 \end{pmatrix}$
2. $\begin{pmatrix} 5 \\ 7 \end{pmatrix} - \begin{pmatrix} 2 \\ 3 \end{pmatrix}$
3. $4\begin{pmatrix} 1 \\ 2 \end{pmatrix}$

**练习 3**：将下列向量单位化

1. $\vec{u} = \begin{pmatrix} 6 \\ 8 \end{pmatrix}$
2. $\vec{v} = \begin{pmatrix} 1 \\ 2 \\ 2 \end{pmatrix}$

### 应用练习

**练习 4**：物理应用
一个物体受到两个力的作用：

- 力 $\vec{F_1} = \begin{pmatrix} 3 \\ 4 \end{pmatrix}$ 牛顿
- 力 $\vec{F_2} = \begin{pmatrix} 5 \\ -2 \end{pmatrix}$ 牛顿

求合力的大小和方向。

**练习 5**：几何应用
在坐标平面上，从点 $A(1, 2)$ 到点 $B(4, 6)$ 的位移向量是什么？这个向量的模长是多少？

### 详细解答

**练习 1 解答**：

1. $|\vec{a}| = \sqrt{5^2 + 12^2} = \sqrt{25 + 144} = \sqrt{169} = 13$
2. $|\vec{b}| = \sqrt{1^2 + 1^2 + 1^2} = \sqrt{3}$
3. $|\vec{c}| = \sqrt{(-3)^2 + 4^2} = \sqrt{9 + 16} = 5$

**练习 2 解答**：

1. $\begin{pmatrix} 2+4 \\ 3+1 \end{pmatrix} = \begin{pmatrix} 6 \\ 4 \end{pmatrix}$
2. $\begin{pmatrix} 5-2 \\ 7-3 \end{pmatrix} = \begin{pmatrix} 3 \\ 4 \end{pmatrix}$
3. $\begin{pmatrix} 4 \\ 8 \end{pmatrix}$

**练习 3 解答**：

1. $|\vec{u}| = 10$，所以 $\hat{u} = \begin{pmatrix} 0.6 \\ 0.8 \end{pmatrix}$
2. $|\vec{v}| = 3$，所以 $\hat{v} = \begin{pmatrix} 1/3 \\ 2/3 \\ 2/3 \end{pmatrix}$

---

## 🔗 下一步学习

掌握了向量的基础概念后，你可以继续学习：

1. **[向量运算](./vector-operations.md)**：深入学习数量积、向量积等高级运算
2. **[矩阵基础](../matrices/matrix-basics.md)**：学习矩阵的概念和运算
3. **[线性组合](./vector-operations.md#线性组合的定义)与[线性相关性](../matrices/determinants.md#应用-1判断向量的线性相关性)**：理解向量空间的结构

## 💡 学习小贴士

1. **多画图**：向量的几何直观非常重要，多画图帮助理解
2. **动手计算**：通过大量练习熟练掌握向量运算
3. **联系实际**：思考向量在物理、工程中的应用
4. **建立联系**：理解向量运算与实数运算的相似性和差异

向量是线性代数的基石，掌握好向量概念将为后续学习打下坚实基础！ 🚀
