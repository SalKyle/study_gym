---
id: afm.matrices.matrix-arithmetic
title: Matrix arithmetic
version: 1
updated: 2026-12-28
minutes: 110
---
# Objectives
- Use the language of matrices precisely: order, entry $a_{ij}$, row and column vectors, square, zero and identity matrices, and equality of matrices.
- Add, subtract and scale matrices, state when these are possible, and prove the rules they obey.
- Multiply conformable matrices by the row-by-column rule, predict the order of a product before computing it, and read a product in three ways: entry by entry, column by column, and as one transformation followed by another.
- Prove that matrix multiplication is associative and distributive, show by counterexample that it is not commutative, and know the facts from ordinary algebra that fail for matrices: $AB = 0$ does not force $A = 0$ or $B = 0$, and $AB = AC$ does not force $B = C$.
- Expand expressions such as $(A + B)^2$ correctly, and find all matrices that commute with a given matrix.
- Compute powers of a square matrix, spot patterns, and prove a formula for $A^n$ by induction.
- Set out matrix working the way mark schemes reward, and know when a calculator is and is not acceptable.

# Prerequisites
- Confident algebra with several unknowns: expanding brackets, comparing coefficients, solving simultaneous equations.
- Vectors in two and three dimensions written as columns, such as $\begin{pmatrix} 3 \\ -1 \end{pmatrix}$, and the scalar product $\mathbf{a}\cdot\mathbf{b} = a_1b_1 + a_2b_2 + a_3b_3$.
- Sigma notation, $\sum_{k=1}^{n} a_k$, and swapping the order of a double sum.
- Proof by induction (the lesson in the Proof unit), used here for formulae for $A^n$.

# Why matrices matter
A **matrix** is a rectangular array of numbers. That sounds like a filing system rather than mathematics, and if addition were the only thing you could do with matrices it would be. What makes matrices one of the most important objects in all of mathematics is their **multiplication**, a rule that at first looks strange and arbitrary. This lesson shows you that the rule is forced on us by one simple job: describing what happens when you do one linear operation after another.

**A first glimpse.** Suppose a shop sells two bundles. Bundle P contains 2 pens and 1 notebook; bundle Q contains 1 pen and 3 notebooks. If a customer buys $x$ of bundle P and $y$ of bundle Q, the numbers of pens and notebooks they take home are
$$\text{pens} = 2x + y, \qquad \text{notebooks} = x + 3y.$$
All the information is in the four numbers $2, 1, 1, 3$, arranged as
$$\begin{pmatrix} 2 & 1 \\ 1 & 3 \end{pmatrix}\begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} 2x + y \\ x + 3y \end{pmatrix}.$$
That is exactly matrix multiplication of a $2 \times 2$ matrix by a column vector: each row of the matrix is combined with the column. Now suppose a wholesaler packs crates, each crate holding some P bundles and some Q bundles. Working out the pens and notebooks in a crate means doing one of these "combine" operations after another, and the matrix that does both at once is the **product** of the two matrices. The row-by-column rule is simply the bookkeeping for "do this, then that".

**Transformations.** The same thing happens in geometry. A matrix $\begin{pmatrix} a & b \\ c & d \end{pmatrix}$ sends the point $(x, y)$ to $(ax + by, cx + dy)$. Rotations, reflections, enlargements, stretches and shears about the origin can all be written this way. Doing transformation $B$ and then transformation $A$ is the same as doing the single transformation $AB$. Notice the order: the matrix written on the right acts first, because it is the one next to the vector, $AB\mathbf{x} = A(B\mathbf{x})$. That order matters because, as you will prove, $AB$ and $BA$ are usually different, just as "rotate then reflect" is usually different from "reflect then rotate". Linear transformations have their own lesson next; this lesson builds the arithmetic they depend on.

**Where it is examined.** Matrices are compulsory pure content for every board. The Department for Education subject content, which AQA 7367 reproduces as statements C1 and C2, requires you to "add, subtract and multiply conformable matrices; multiply a matrix by a scalar" and to "understand and use zero and identity matrices". OCR H245 (statements 4.03a to 4.03c) adds, explicitly, that you must "understand that matrix multiplication is associative but not commutative", and Edexcel 9FM0 covers the same content in Core Pure topic 3. Typical questions: find a product and state why another product does not exist; find unknown entries from a matrix equation; show that two given matrices do not commute; find constants with $A^2 = pA + qI$; prove a formula for $A^n$ by induction. These are almost always the first few marks of a matrices question, and they are the marks a strong candidate should never drop.

**Beyond the exam.** Every image on your phone is a matrix of pixel values. Every 3D game moves its scenery by multiplying millions of vectors by $4 \times 4$ matrices every frame. A neural network is, at heart, a long chain of matrix products with simple functions in between, and graphics cards are fast precisely because they are machines for multiplying matrices. Google's original PageRank was a statement about powers of a huge matrix. In the Cambridge Computer Science Tripos, matrices return in Part IA Mathematics, in Graphics, and in Machine Learning. The arithmetic here is the vocabulary of all of it.

**Pause and predict.** Before reading on: if $A$ is a $2 \times 3$ matrix and $B$ is a $3 \times 2$ matrix, how big do you think $AB$ is, and how big is $BA$? (Answer, justified in the section on multiplication: $AB$ is $2 \times 2$ and $BA$ is $3 \times 3$. Two products of the same matrices need not even be the same size.)

# The language of matrices
Precise words save marks, because mark schemes and question setters use them without explanation.

**Order.** A matrix with $m$ rows and $n$ columns has **order** $m \times n$, read "$m$ by $n$". Rows always come first. So
$$A = \begin{pmatrix} 5 & -2 & 7 \\ 0 & 3 & -1 \end{pmatrix}$$
has order $2 \times 3$: two rows, three columns, six entries. A handy memory aid is "RC", as in Roman Catholic or remote control: Rows then Columns, always.

**Entries.** The number in row $i$ and column $j$ is the $(i, j)$ **entry**, written $a_{ij}$ for a matrix called $A$. Again the row comes first. For the matrix above, $a_{11} = 5$, $a_{13} = 7$, $a_{21} = 0$ and $a_{23} = -1$. There is no $a_{32}$, because there is no third row. Writing $A = (a_{ij})$ means "the matrix whose $(i, j)$ entry is $a_{ij}$", and this notation is what makes general proofs possible: you can say what every entry is at once.

**Special shapes.**
- A **square matrix** has as many rows as columns. Only square matrices can be raised to powers, have determinants or have inverses.
- A **row vector** is a $1 \times n$ matrix such as $(3 \;\; -1 \;\; 4)$. A **column vector** is an $n \times 1$ matrix such as $\begin{pmatrix} 3 \\ -1 \\ 4\end{pmatrix}$. In Further Mathematics vectors are written as columns almost always, so that a matrix can act on them from the left.
- The **leading diagonal** (or main diagonal) of a square matrix is the line of entries $a_{11}, a_{22}, \ldots, a_{nn}$ from top left to bottom right. A **diagonal matrix** has zeros everywhere off it, for example $\begin{pmatrix} 3 & 0 \\ 0 & -2\end{pmatrix}$. An **upper triangular** matrix has zeros everywhere below it.

**The zero matrix.** The $m \times n$ **zero matrix**, written $0$ or $0_{m\times n}$ (some books use $\mathbf{O}$), has every entry 0. It plays the part of the number 0 in addition: $A + 0 = A$.

**The identity matrix.** The $n \times n$ **identity matrix** $I_n$ (or just $I$) has 1s on the leading diagonal and 0s elsewhere:
$$I_2 = \begin{pmatrix} 1 & 0 \\ 0 & 1\end{pmatrix}, \qquad I_3 = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1\end{pmatrix}.$$
It plays the part of the number 1 in multiplication: $AI = IA = A$ whenever the products are defined. As a transformation, $I$ is "do nothing": it sends every vector to itself. In entry notation the identity is $(\delta_{ij})$, where the **Kronecker delta** $\delta_{ij}$ is 1 when $i = j$ and 0 otherwise. That symbol is not on the specifications, but it makes the proof that $AI = A$ a single line, as you will see.

**Equality.** Two matrices are **equal** when they have the same order and every pair of corresponding entries is equal. So a single matrix equation between $2 \times 2$ matrices is really **four** ordinary equations, one per entry. This is the most useful fact in this section, because it is how almost every "find the unknowns" question is solved. For example,
$$\begin{pmatrix} x + y & 3 \\ 2 & x - y\end{pmatrix} = \begin{pmatrix} 7 & 3 \\ 2 & 1\end{pmatrix}$$
gives $x + y = 7$ and $x - y = 1$ (the other two entries agree already), so $x = 4$ and $y = 3$. Matrices of different orders are never equal, even if one looks like the other padded with zeros.

**Why the fuss about order?** Because almost every operation on matrices comes with a condition on the orders involved, and checking orders first catches most errors before any arithmetic is done. You will see in the next two sections that addition needs the orders to be **equal**, while multiplication needs the **inner** numbers to match.

**Pause and predict.** How many entries does a $4 \times 3$ matrix have, and which of $a_{43}$ and $a_{34}$ exists? (Answer: 12 entries; $a_{43}$ exists, in row 4 and column 3, but $a_{34}$ does not, because there is no column 4.)

# Adding, subtracting and scaling
**Addition and subtraction.** Two matrices can be added or subtracted only if they have the **same order**. Then you add or subtract entry by entry:
$$\begin{pmatrix} 3 & -1 \\ 2 & 5\end{pmatrix} + \begin{pmatrix} 1 & 4 \\ -2 & 0\end{pmatrix} = \begin{pmatrix} 4 & 3 \\ 0 & 5\end{pmatrix}.$$
In entry notation, $(A + B)_{ij} = a_{ij} + b_{ij}$. A $2 \times 2$ matrix and a $2 \times 3$ matrix cannot be added: the expression has no meaning, and the correct response in an exam is to say so, not to invent a convention.

**Scalar multiplication.** To multiply a matrix by a number $k$ (a **scalar**), multiply every entry by $k$: $(kA)_{ij} = ka_{ij}$. So
$$2\begin{pmatrix} 3 & -1 \\ 2 & 5\end{pmatrix} - 3\begin{pmatrix} 1 & 4 \\ -2 & 0\end{pmatrix} = \begin{pmatrix} 6 & -2 \\ 4 & 10\end{pmatrix} - \begin{pmatrix} 3 & 12 \\ -6 & 0\end{pmatrix} = \begin{pmatrix} 3 & -14 \\ 10 & 10\end{pmatrix}.$$
The commonest slip is to forget to scale every entry, or to forget that subtracting a negative entry adds: $4 - (-6) = 10$.

**The rules, with proofs.** Because addition and scalar multiplication work entry by entry, every rule of ordinary arithmetic about adding numbers carries straight over. For matrices $A$, $B$, $C$ of the same order and scalars $k$, $l$:
1. $A + B = B + A$ (addition is commutative).
2. $(A + B) + C = A + (B + C)$ (addition is associative).
3. $A + 0 = A$, and $A + (-A) = 0$ where $-A = (-1)A$.
4. $k(A + B) = kA + kB$ and $(k + l)A = kA + lA$.
5. $k(lA) = (kl)A$.

Each proof is one line in entry notation. For rule 1: the $(i, j)$ entry of $A + B$ is $a_{ij} + b_{ij}$, the $(i, j)$ entry of $B + A$ is $b_{ij} + a_{ij}$, and these are equal because addition of **numbers** is commutative. Since every entry agrees, the matrices are equal. Rule 4 is the same: $(k(A + B))_{ij} = k(a_{ij} + b_{ij}) = ka_{ij} + kb_{ij} = (kA + kB)_{ij}$. The pattern of argument, "compare the $(i, j)$ entries of both sides", is the standard way to prove any matrix identity, and you will use it again for multiplication, where it is less obvious.

**Solving linear matrix equations.** Because these rules hold, you can rearrange equations involving sums and scalar multiples just as in ordinary algebra. To solve $3X - A = 2B$ for the unknown matrix $X$, add $A$ to both sides and divide by 3: $X = \frac13(A + 2B)$. With $A = \begin{pmatrix} 1 & 6 \\ 0 & -3\end{pmatrix}$ and $B = \begin{pmatrix} 4 & 0 \\ 3 & 3\end{pmatrix}$,
$$X = \tfrac13\begin{pmatrix} 1 + 8 & 6 + 0 \\ 0 + 6 & -3 + 6\end{pmatrix} = \tfrac13\begin{pmatrix} 9 & 6 \\ 6 & 3\end{pmatrix} = \begin{pmatrix} 3 & 2 \\ 2 & 1\end{pmatrix}.$$
Check by substituting back: $3X - A = \begin{pmatrix} 9 - 1 & 6 - 6 \\ 6 - 0 & 3 + 3\end{pmatrix} = \begin{pmatrix} 8 & 0 \\ 6 & 6\end{pmatrix} = 2B$. Dividing by a **number** is fine. Dividing by a **matrix** is not defined at all: there is no such thing as $\frac{A}{B}$. The next lesson replaces division by multiplication by an inverse, and you will see that the side you multiply on matters.

**Pause and predict.** Can you add $\begin{pmatrix} 1 & 2\end{pmatrix}$ and $\begin{pmatrix} 1 \\ 2\end{pmatrix}$? (Answer: no. One is $1 \times 2$ and the other $2 \times 1$; the orders differ, so the sum is undefined, even though the entries are the same numbers.)

# Multiplying matrices
**The rule.** Let $A$ be $m \times n$ and $B$ be $n \times p$. The product $AB$ is the $m \times p$ matrix whose $(i, j)$ entry is the scalar product of **row $i$ of $A$** with **column $j$ of $B$**:
$$(AB)_{ij} = a_{i1}b_{1j} + a_{i2}b_{2j} + \cdots + a_{in}b_{nj} = \sum_{k=1}^{n} a_{ik}b_{kj}.$$
For this to make sense, each row of $A$ must have as many entries as each column of $B$. A row of $A$ has $n$ entries (one per column of $A$), and a column of $B$ has as many entries as $B$ has rows. So the product $AB$ exists exactly when

> the number of **columns of $A$** equals the number of **rows of $B$**.

Matrices satisfying this are called **conformable** for the product $AB$. The order rule is easy to remember if you write the orders side by side:
$$(m \times \underbrace{n) \; (n}_{\text{must match}} \times p) \;\longrightarrow\; m \times p.$$
The inner numbers must match and they disappear; the outer numbers give the order of the answer. So $(2 \times 3)(3 \times 4)$ gives $2 \times 4$, $(2 \times 3)(3 \times 2)$ gives $2 \times 2$, and $(3 \times 2)(2 \times 3)$ gives $3 \times 3$, which answers the earlier "pause and predict". The product $(2 \times 3)(2 \times 3)$ does not exist.

The figure shows which row and which column make one entry.

::: viz svg | One entry of a product. The $(2, 1)$ entry of $AB$ uses row 2 of $A$ (shaded) and column 1 of $B$ (shaded): multiply them pair by pair, $3 \times 5 + 4 \times 1 = 19$, and add. Notice that row 2 and column 1 of the answer are exactly the row number of $A$ and the column number of $B$ you used.
<svg viewBox="0 0 340 120" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="15">
<g fill="currentColor" fill-opacity="0.15" stroke="none">
<rect x="18" y="58" width="64" height="26" rx="4"/>
<rect x="110" y="26" width="28" height="60" rx="4"/>
<rect x="208" y="58" width="30" height="26" rx="4"/>
</g>
<g fill="none" stroke="currentColor" stroke-width="1.5">
<path d="M 20 24 q -8 32 0 64"/><path d="M 80 24 q 8 32 0 64"/>
<path d="M 108 24 q -8 32 0 64"/><path d="M 172 24 q 8 32 0 64"/>
<path d="M 206 24 q -8 32 0 64"/><path d="M 270 24 q 8 32 0 64"/>
</g>
<g fill="currentColor">
<text x="30" y="48">2</text><text x="58" y="48">−1</text>
<text x="30" y="78">3</text><text x="62" y="78">4</text>
<text x="118" y="48">5</text><text x="148" y="48">0</text>
<text x="118" y="78">1</text><text x="146" y="78">−2</text>
<text x="186" y="64">=</text>
<text x="216" y="48">9</text><text x="248" y="48">2</text>
<text x="212" y="78">19</text><text x="244" y="78">−8</text>
<text x="40" y="112" font-size="12">A, row 2</text><text x="104" y="112" font-size="12">B, column 1</text><text x="206" y="112" font-size="12">entry (2, 1)</text>
</g>
</svg>
:::

**Working one product in full.** The next visual builds the product in the figure one entry at a time. Use it as a drill: predict each entry before you reveal it.

::: viz steps | Building $\begin{pmatrix} 2 & -1 \\ 3 & 4\end{pmatrix}\begin{pmatrix} 5 & 0 \\ 1 & -2\end{pmatrix}$ entry by entry. Before each Next, say which row and which column you need and predict the number. Notice that every entry is a row of the first matrix times a column of the second, never the other way round.
**Orders first.** $(2 \times 2)(2 \times 2)$: the inner numbers match, so the product exists and is $2 \times 2$.
--- step
**Entry (1, 1):** row 1 of the first, $(2, -1)$, with column 1 of the second, $(5, 1)$: $2 \times 5 + (-1) \times 1 = 10 - 1 = 9$.
--- step
**Entry (1, 2):** row 1, $(2, -1)$, with column 2, $(0, -2)$: $2 \times 0 + (-1)(-2) = 0 + 2 = 2$.
--- step
**Entry (2, 1):** row 2, $(3, 4)$, with column 1, $(5, 1)$: $3 \times 5 + 4 \times 1 = 15 + 4 = 19$.
--- step
**Entry (2, 2):** row 2, $(3, 4)$, with column 2, $(0, -2)$: $3 \times 0 + 4 \times (-2) = -8$.
--- step
**Result.** $$\begin{pmatrix} 2 & -1 \\ 3 & 4\end{pmatrix}\begin{pmatrix} 5 & 0 \\ 1 & -2\end{pmatrix} = \begin{pmatrix} 9 & 2 \\ 19 & -8\end{pmatrix}.$$ Four entries, each needing two multiplications: eight multiplications in all.
:::

**How much work is a product?** Each entry of an $m \times p$ product is a sum of $n$ products, so computing $AB$ takes $mnp$ multiplications of numbers. Multiplying two $3 \times 3$ matrices takes $27$; two $1000 \times 1000$ matrices take a billion. That count is why computer scientists care so much about clever multiplication algorithms (Strassen's method beats $n^3$), and it is a fact examiners occasionally ask about.

**Three ways to read a product.** The hardest idea in this lesson is that matrix multiplication is not just a rule to apply but a meaningful operation. Here are three views of the same product; a strong student can switch between them.

*View 1: entry by entry.* $(AB)_{ij}$ is row $i$ of $A$ dotted with column $j$ of $B$. This is how you compute.

*View 2: column by column.* Column $j$ of $AB$ is $A$ times column $j$ of $B$. In symbols, if $B = (\mathbf{b}_1 \mid \mathbf{b}_2 \mid \cdots \mid \mathbf{b}_p)$ then
$$AB = (A\mathbf{b}_1 \mid A\mathbf{b}_2 \mid \cdots \mid A\mathbf{b}_p).$$
This follows from the rule: the entries of column $j$ of $AB$ are row 1 of $A$ dotted with $\mathbf{b}_j$, row 2 of $A$ dotted with $\mathbf{b}_j$, and so on, which is exactly $A\mathbf{b}_j$. One immediate consequence is very useful: since $\begin{pmatrix} 1 \\ 0\end{pmatrix}$ and $\begin{pmatrix} 0 \\ 1\end{pmatrix}$ pick out the first and second columns,
$$\begin{pmatrix} a & b \\ c & d\end{pmatrix}\begin{pmatrix} 1 \\ 0\end{pmatrix} = \begin{pmatrix} a \\ c\end{pmatrix}, \qquad \begin{pmatrix} a & b \\ c & d\end{pmatrix}\begin{pmatrix} 0 \\ 1\end{pmatrix} = \begin{pmatrix} b \\ d\end{pmatrix}.$$
**The columns of a matrix are where it sends the basis vectors.** If you know where $\mathbf{i}$ and $\mathbf{j}$ go, you know the matrix. That single fact is the key to writing down transformation matrices in the next lesson.

*View 3: one transformation after another.* Think of $B$ as a machine that turns a vector $\mathbf{x}$ into $B\mathbf{x}$, and $A$ as a second machine. Feeding the output of $B$ into $A$ gives $A(B\mathbf{x})$. The matrix product is defined precisely so that
$$A(B\mathbf{x}) = (AB)\mathbf{x} \quad\text{for every vector } \mathbf{x}.$$
Here is why the row-by-column rule is forced. Take $2 \times 2$ matrices and $\mathbf{x} = \begin{pmatrix} x \\ y\end{pmatrix}$. With $B = \begin{pmatrix} p & q \\ r & s\end{pmatrix}$, $B\mathbf{x} = \begin{pmatrix} px + qy \\ rx + sy\end{pmatrix}$. Applying $A = \begin{pmatrix} a & b \\ c & d\end{pmatrix}$:
$$A(B\mathbf{x}) = \begin{pmatrix} a(px + qy) + b(rx + sy) \\ c(px + qy) + d(rx + sy)\end{pmatrix} = \begin{pmatrix} (ap + br)x + (aq + bs)y \\ (cp + dr)x + (cq + ds)y\end{pmatrix} = \begin{pmatrix} ap + br & aq + bs \\ cp + dr & cq + ds\end{pmatrix}\begin{pmatrix} x \\ y\end{pmatrix}.$$
The matrix that appears, $\begin{pmatrix} ap + br & aq + bs \\ cp + dr & cq + ds\end{pmatrix}$, is exactly $AB$ by the row-by-column rule. So the rule is not arbitrary: it is the only rule that makes "multiply the matrices" mean "do one transformation after the other", with the right-hand matrix acting first.

The interactive grid shows View 2 and View 3 together. The two arrows are the columns of the matrix, that is, the images of $\mathbf{i}$ and $\mathbf{j}$; the shaded shape is the image of the unit square.

::: viz matrix a=2 b=1 c=0 d=1 | The matrix $\begin{pmatrix} a & b \\ c & d\end{pmatrix}$ acting on the plane. The first arrow is column 1, $(a, c)$, the image of $\mathbf{i}$; the second is column 2, $(b, d)$, the image of $\mathbf{j}$. Drag $b$ from 1 down to 0 and watch only the second arrow move: changing one column changes only where one basis vector goes. Then set $a = 0$, $b = -1$, $c = 1$, $d = 0$ and check that the square has been rotated a quarter turn anticlockwise. Ignore the determinant and eigenvalue readouts for now; they belong to later lessons.
:::

**Multiplying by a column vector.** A matrix times a column vector is a special case: $(m \times n)(n \times 1)$ gives $m \times 1$, a column. For instance
$$\begin{pmatrix} 1 & 0 & 2 \\ -1 & 3 & 1\end{pmatrix}\begin{pmatrix} 4 \\ 1 \\ -2\end{pmatrix} = \begin{pmatrix} 4 + 0 - 4 \\ -4 + 3 - 2\end{pmatrix} = \begin{pmatrix} 0 \\ -3\end{pmatrix}.$$
A $2 \times 3$ matrix takes vectors in three dimensions to vectors in two: it is a projection-like map from space onto a plane. Matrices need not be square, and non-square ones change dimension.

**Pause and predict.** If $A$ is $3 \times 2$ and $C$ is $3 \times 3$, which of $AC$ and $CA$ exists? (Answer: $CA$ is $(3 \times 3)(3 \times 2)$, inner numbers 3 and 3, so it exists and is $3 \times 2$. $AC$ is $(3 \times 2)(3 \times 3)$, inner numbers 2 and 3, so it does not exist.)

# The algebra of matrix multiplication
Now the important question: which rules of ordinary algebra survive? Some do, some fail, and exam questions are built around the ones that fail.

**Multiplication is not commutative.** Even when $AB$ and $BA$ both exist and have the same order, they are usually different. Take the shear $A = \begin{pmatrix} 1 & 1 \\ 0 & 1\end{pmatrix}$ and the quarter turn $B = \begin{pmatrix} 0 & -1 \\ 1 & 0\end{pmatrix}$:
$$AB = \begin{pmatrix} 1 & 1 \\ 0 & 1\end{pmatrix}\begin{pmatrix} 0 & -1 \\ 1 & 0\end{pmatrix} = \begin{pmatrix} 1 & -1 \\ 1 & 0\end{pmatrix}, \qquad BA = \begin{pmatrix} 0 & -1 \\ 1 & 0\end{pmatrix}\begin{pmatrix} 1 & 1 \\ 0 & 1\end{pmatrix} = \begin{pmatrix} 0 & -1 \\ 1 & 1\end{pmatrix}.$$
A single counterexample like this is a complete proof that "$AB = BA$ for all square matrices" is false. Geometrically, $AB$ means "rotate, then shear" and $BA$ means "shear, then rotate", and turning a page and then sliding the top along is not the same as sliding and then turning. Try it on the grid.

::: viz matrix a=1 b=-1 c=1 d=0 | This is $AB = \begin{pmatrix} 1 & -1 \\ 1 & 0\end{pmatrix}$: rotate a quarter turn, then shear. Note where the two arrows point. Now change the sliders to $a = 0$, $b = -1$, $c = 1$, $d = 1$, which is $BA$: shear first, then rotate. The unit square lands in a different place, so $AB \neq BA$. Notice that the area of the shaded shape is the same in both: that is a hint about determinants, in the next lesson.
:::

Because order matters, matrix algebra has two kinds of multiplication by a matrix: **pre-multiplying** $B$ by $A$ gives $AB$ (A on the left), and **post-multiplying** $B$ by $A$ gives $BA$. Whatever you do to one side of an equation you must do on the same side of the other: from $X = Y$ you may deduce $AX = AY$ or $XA = YA$, but never $AX = YA$.

**Some matrices do commute.** Every square matrix commutes with $I$ and with $0$, with its own powers ($A \cdot A^2 = A^2 \cdot A = A^3$), and with any scalar multiple of $I$. Two diagonal matrices of the same order always commute, because their product is just the diagonal matrix of products of corresponding entries. Questions of the form "find all matrices that commute with $A$" are solved by writing $X = \begin{pmatrix} a & b \\ c & d\end{pmatrix}$, computing $AX$ and $XA$, and equating entries: worked example 5 does this.

**Multiplication is associative.** For any matrices with $A$ of order $m \times n$, $B$ of order $n \times p$ and $C$ of order $p \times q$,
$$(AB)C = A(BC).$$
*Proof 1 (transformations).* Both sides do $C$, then $B$, then $A$: $(AB)C\mathbf{x} = (AB)(C\mathbf{x}) = A(B(C\mathbf{x}))$ and $A(BC)\mathbf{x} = A((BC)\mathbf{x}) = A(B(C\mathbf{x}))$. Two matrices that do the same thing to every vector are equal (apply them to the basis vectors: their columns agree). 

*Proof 2 (entries).* The $(i, j)$ entry of $(AB)C$ is
$$\sum_{l=1}^{p}(AB)_{il}c_{lj} = \sum_{l=1}^{p}\left(\sum_{k=1}^{n}a_{ik}b_{kl}\right)c_{lj} = \sum_{k=1}^{n}\sum_{l=1}^{p}a_{ik}b_{kl}c_{lj}.$$
The $(i, j)$ entry of $A(BC)$ is
$$\sum_{k=1}^{n}a_{ik}(BC)_{kj} = \sum_{k=1}^{n}a_{ik}\left(\sum_{l=1}^{p}b_{kl}c_{lj}\right) = \sum_{k=1}^{n}\sum_{l=1}^{p}a_{ik}b_{kl}c_{lj}.$$
They are the same finite double sum, added in a different order, so they are equal. The two proofs say the same thing: the first explains **why** it is true, the second checks it with no appeal to pictures. Associativity is why we can write $ABC$ without brackets, and why powers $A^n$ make sense.

**Multiplication distributes over addition.** $A(B + C) = AB + AC$ and $(A + B)C = AC + BC$, whenever the orders allow. Proof: $(A(B + C))_{ij} = \sum_k a_{ik}(b_{kj} + c_{kj}) = \sum_k a_{ik}b_{kj} + \sum_k a_{ik}c_{kj} = (AB + AC)_{ij}$. Note that both forms are needed, because you cannot swap the order to turn one into the other. Scalars, however, move freely: $A(kB) = k(AB) = (kA)B$.

**The identity and zero.** If $A$ is $m \times n$ then $I_mA = A$ and $AI_n = A$. Proof: $(AI_n)_{ij} = \sum_k a_{ik}\delta_{kj} = a_{ij}$, because the only surviving term is $k = j$. Notice that a non-square matrix needs **different-sized** identities on the two sides. Similarly $A0 = 0$ and $0A = 0$, with zero matrices of suitable orders.

**What fails: zero products.** For numbers, $ab = 0$ forces $a = 0$ or $b = 0$. For matrices it does not:
$$\begin{pmatrix} 1 & 2 \\ 2 & 4\end{pmatrix}\begin{pmatrix} 2 & -4 \\ -1 & 2\end{pmatrix} = \begin{pmatrix} 2 - 2 & -4 + 4 \\ 4 - 4 & -8 + 8\end{pmatrix} = \begin{pmatrix} 0 & 0 \\ 0 & 0\end{pmatrix}.$$
Neither factor is zero. Non-zero matrices whose product is zero are called **zero divisors**. Even more strikingly, a non-zero matrix can square to zero: $N = \begin{pmatrix} 0 & 1 \\ 0 & 0\end{pmatrix}$ has $N^2 = 0$. Such matrices are called **nilpotent**. (You will see in the next lesson that zero divisors are always singular: they squash the plane onto a line or a point, so information is lost and the second matrix can finish the job of sending everything to zero.)

**What fails: cancellation.** For numbers, $ab = ac$ with $a \neq 0$ gives $b = c$. For matrices, $AB = AC$ with $A \neq 0$ does not give $B = C$. The reason is the same: $AB = AC$ means $A(B - C) = 0$, and that can happen with $B - C \neq 0$. With $A = \begin{pmatrix} 1 & 2 \\ 2 & 4\end{pmatrix}$, $B = I$ and $C = I + \begin{pmatrix} 2 & -4 \\ -1 & 2\end{pmatrix}$, we get $AB = AC$ but $B \neq C$. Cancellation is allowed only when $A$ has an inverse, which is the next lesson's subject.

**What fails: the binomial expansion.** For numbers, $(a + b)^2 = a^2 + 2ab + b^2$. For matrices,
$$(A + B)^2 = (A + B)(A + B) = A^2 + AB + BA + B^2,$$
by distributing twice, carefully keeping order. This equals $A^2 + 2AB + B^2$ **only if** $AB = BA$. Similarly $(A + B)(A - B) = A^2 - AB + BA - B^2$, which is $A^2 - B^2$ only when $A$ and $B$ commute. With $A = \begin{pmatrix} 1 & 1 \\ 0 & 1\end{pmatrix}$ and $B = \begin{pmatrix} 1 & 0 \\ 1 & 1\end{pmatrix}$: $(A + B)^2 = \begin{pmatrix} 5 & 4 \\ 4 & 5\end{pmatrix}$ but $A^2 + 2AB + B^2 = \begin{pmatrix} 6 & 4 \\ 4 & 4\end{pmatrix}$. The error of writing $2AB$ is one of the most frequently penalised in this topic.

The picture to keep: matrices obey every rule of algebra **except** those that need commutativity (so $AB$ and $BA$ must be kept apart) or division (so no cancelling and no "one factor must be zero"). Every surprise in this section is one of those two.

**Pause and predict.** Is $(AB)^2 = A^2B^2$ for all square matrices? (Answer: no. $(AB)^2 = ABAB$, and turning that into $AABB$ needs $BA = AB$ in the middle. It is true when $A$ and $B$ commute.)

# Powers of a matrix
**Definition.** For a square matrix $A$ and a positive integer $n$, $A^n = AA\cdots A$ ($n$ factors). Only square matrices have powers: $A^2 = AA$ needs the columns of $A$ to match its rows. By associativity the brackets do not matter, and by convention $A^0 = I$. Since all the factors are the same matrix, they commute with each other, so the index laws you know survive:
$$A^mA^n = A^{m + n}, \qquad (A^m)^n = A^{mn}.$$
What does **not** survive is $(AB)^n = A^nB^n$, for the reason in the last pause and predict.

**Powers you can write down at once.**
- *Diagonal matrices.* $\begin{pmatrix} p & 0 \\ 0 & q\end{pmatrix}^n = \begin{pmatrix} p^n & 0 \\ 0 & q^n\end{pmatrix}$. Each diagonal entry is simply raised to the power, because multiplying diagonal matrices multiplies corresponding diagonal entries. This is the reason diagonalisation (a later lesson) is so powerful: it turns any power into a power of a diagonal matrix.
- *Shears.* $\begin{pmatrix} 1 & k \\ 0 & 1\end{pmatrix}^n = \begin{pmatrix} 1 & nk \\ 0 & 1\end{pmatrix}$. Each application slides points a further $k$ times their height, so the slides add up. So $\begin{pmatrix} 1 & 2 \\ 0 & 1\end{pmatrix}^5 = \begin{pmatrix} 1 & 10 \\ 0 & 1\end{pmatrix}$.
- *Rotations.* With $R_\theta = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta\end{pmatrix}$, $R_\theta^n = R_{n\theta}$: turning through $\theta$ a total of $n$ times is turning through $n\theta$. Multiplying out $R_\theta^2$ and comparing entries gives $\cos 2\theta = \cos^2\theta - \sin^2\theta$ and $\sin 2\theta = 2\sin\theta\cos\theta$, the double-angle formulae, for free. This is De Moivre's theorem in matrix clothing.
- *Involutions.* A matrix with $A^2 = I$ is "its own undo", like a reflection. Then even powers are $I$ and odd powers are $A$: for $A = \begin{pmatrix} 0 & 1 \\ 1 & 0\end{pmatrix}$ (reflection in $y = x$), $A^{2027} = A^{2026}A = (A^2)^{1013}A = A$.
- *Nilpotent matrices.* If $N^2 = 0$ then every higher power is 0 too. And since $I$ commutes with everything, the binomial theorem **does** apply to $I + N$:
$$(I + N)^n = I + nN + \binom{n}{2}N^2 + \cdots = I + nN.$$
For example $N = \begin{pmatrix} 2 & -4 \\ 1 & -2\end{pmatrix}$ has $N^2 = \begin{pmatrix} 4 - 4 & -8 + 8 \\ 2 - 2 & -4 + 4\end{pmatrix} = 0$, so $(I + N)^5 = I + 5N = \begin{pmatrix} 11 & -20 \\ 5 & -9\end{pmatrix}$. The binomial theorem is valid for any two matrices that commute; the danger is only when they do not.

**Spot, then prove.** For less friendly matrices, compute $A^2$ and $A^3$, look for a pattern in the entries, conjecture a formula for $A^n$, and prove it by induction. The induction always has the same skeleton:
1. **Basis.** Check the formula for $n = 1$ by substituting.
2. **Assumption.** Assume it holds for $n = k$.
3. **Step.** Write $A^{k + 1} = A^kA$ (or $AA^k$; both are fine because powers of $A$ commute with $A$), substitute the assumed formula, multiply out, and rearrange each entry into the formula with $n = k + 1$.
4. **Conclusion.** State that the formula is true for $n = 1$, and that if it is true for $n = k$ then it is true for $n = k + 1$, so it is true for all positive integers $n$ by induction.

The commonest loss of marks is in step 3: candidates multiply correctly but never show that each entry has the required form. Write the target matrix with $k + 1$ substituted, and show the entries match. Worked example 4 sets this out in full.

**The Cayley–Hamilton shortcut for $2 \times 2$ matrices.** Every $2 \times 2$ matrix satisfies a quadratic equation of its own. For $A = \begin{pmatrix} a & b \\ c & d\end{pmatrix}$,
$$A^2 - (a + d)A + (ad - bc)I = 0.$$
*Proof.* $A^2 = \begin{pmatrix} a^2 + bc & ab + bd \\ ac + cd & bc + d^2\end{pmatrix}$, and $(a + d)A = \begin{pmatrix} a^2 + ad & ab + bd \\ ac + cd & ad + d^2\end{pmatrix}$. Subtracting, $A^2 - (a + d)A = \begin{pmatrix} bc - ad & 0 \\ 0 & bc - ad\end{pmatrix} = -(ad - bc)I$. 

The number $a + d$ is the **trace** of $A$ (the sum of the leading diagonal) and $ad - bc$ is its **determinant**, the subject of the next lesson. The theorem's name is not on the A-level specifications and you need not quote it, but questions of the form "show that $A^2 = pA + qI$" are exactly this fact in disguise, and it lets you reduce any power of $A$ to the form $pA + qI$. For $A = \begin{pmatrix} 2 & 3 \\ 1 & 4\end{pmatrix}$, the trace is 6 and the determinant is $8 - 3 = 5$, so $A^2 = 6A - 5I$, and then $A^3 = 6A^2 - 5A = 6(6A - 5I) - 5A = 31A - 30I$.

A warning about using it in an exam: if a question says "show that" or "find, by direct multiplication", compute $A^2$ entry by entry and compare; the theorem then serves as a check on your answer. If the matrix is not a multiple of $I$, the numbers $p$ and $q$ with $A^2 = pA + qI$ are unique, so the trace and determinant are the only possible answers.

**Pause and predict.** If $A^2 = 6A - 5I$, what is $A^4$ in the form $pA + qI$? (Answer: $A^4 = (A^2)^2 = 36A^2 - 60A + 25I = 36(6A - 5I) - 60A + 25I = 156A - 155I$. Here $A$ and $I$ commute, so the binomial expansion of $(6A - 5I)^2$ is safe.)

# How matrix arithmetic is examined
**Calculators.** All three boards allow a calculator in every Further Mathematics paper, and the permitted calculators handle matrix arithmetic. OCR states that "learners may perform any operations involving entirely numerical matrices by calculator". There are two catches. First, many questions contain an unknown, such as a matrix with an entry $k$, and then the calculator cannot help: you must multiply by hand. Second, a question that says "show that" or "use algebra" wants every line of working, and a bare calculator answer earns little or nothing. The safe habit: use the calculator to **check** numerical products, and write out any product that contains letters, or that you are asked to show.

**Question types and a method for each.**
- *"Find $AB$" or "explain why $BA$ does not exist".* Write the orders, check the inner numbers, state the order of the answer, then compute. For a non-existent product, the answer is a sentence: "$B$ is $3 \times 2$ and $A$ is $3 \times 3$; $B$ has 2 columns but $A$ has 3 rows, so $BA$ is not defined."
- *"Find the unknowns".* Multiply out with the letters in place, then equate corresponding entries to get simultaneous equations. Use **every** entry: some equations will be repeats, but one may contradict, and the question may be designed so that only one value works in all four.
- *"Show that $A$ and $B$ do not commute".* Compute both $AB$ and $BA$ and point to one entry that differs. To show they **do** commute you must show all entries agree.
- *"Find all matrices commuting with $A$".* Write a general matrix with four unknowns, equate $AX$ and $XA$ entry by entry, and describe the solution set with free parameters.
- *"Show that $A^2 = pA + qI$, and hence find $A^3$ or $A^{-1}$".* Multiply out $A^2$, compare entries to find $p$ and $q$, then multiply the identity through by $A$ to climb the powers. You will see in the next lesson that the same identity gives an inverse: if $A^2 = pA + qI$ with $q \neq 0$ then $A\left(\frac{A - pI}{q}\right) = I$.
- *"Prove by induction that $A^n = \ldots$".* Use the four-step skeleton from the previous section, with a full concluding sentence.

**Notation in written answers.** Name matrices with capital letters and use the same names the question uses. Write $I$ for the identity and $0$ (or $\mathbf{O}$) for the zero matrix, not the number 0, when you mean a matrix: "$A^2 - 5A - 2I = 0$" is a matrix equation and the $2I$ cannot be replaced by 2, because you cannot subtract a number from a matrix.

**Pause and predict.** A question gives $M = \begin{pmatrix} 2 & k \\ 1 & 3\end{pmatrix}$ and asks you to find $M^2$ in terms of $k$. Calculator or hand? (Answer: by hand, because of the unknown $k$. The result is $\begin{pmatrix} 4 + k & 5k \\ 5 & k + 9\end{pmatrix}$, and you could check it on the calculator afterwards by substituting a value such as $k = 1$.)

# Links to neighbouring topics
Matrix arithmetic is the floor every later matrices lesson stands on. **Determinants and inverses** (the next lesson) answer the question this lesson left open: when can you "divide", that is, undo a matrix and cancel it from an equation? **Linear transformations** use View 3 of multiplication constantly: columns are images of basis vectors, and products are successive transformations with the right-hand one first. **Invariant points and lines** and **eigenvalues** are about vectors that a matrix leaves alone or only stretches, $A\mathbf{x} = \lambda\mathbf{x}$, and diagonalisation, $A^n = UD^nU^{-1}$, is the industrial-strength version of the "powers of a diagonal matrix" fact in this lesson. **Solving systems of equations** writes three simultaneous equations as one matrix equation $A\mathbf{x} = \mathbf{b}$. Outside the matrices unit, the rotation matrix links to **complex numbers** (multiplying by $e^{i\theta}$ is the matrix $R_\theta$, so $R_\theta^n = R_{n\theta}$ is De Moivre's theorem), and induction on $A^n$ is one of the four standard types in **proof by induction**.

# Worked examples
::: example d1 | Which products exist?
Let
$$A = \begin{pmatrix} 2 & -1 & 3 \\ 0 & 4 & 1\end{pmatrix}, \quad B = \begin{pmatrix} 1 & 2 \\ -3 & 0 \\ 2 & 5\end{pmatrix}, \quad C = \begin{pmatrix} 1 & -2 \\ 3 & 4\end{pmatrix}.$$
(a) Of the products $AB$, $BA$, $AC$, $CA$, $BC$ and $CB$, state which exist, giving the order of each one that does.
(b) Find $AB$.
(c) Find $CA$.
--- solution
**(a)** The orders are $A$: $2 \times 3$, $B$: $3 \times 2$, $C$: $2 \times 2$. A product exists when the inner numbers match.
- $AB$: $(2 \times 3)(3 \times 2)$, exists, order $2 \times 2$.
- $BA$: $(3 \times 2)(2 \times 3)$, exists, order $3 \times 3$.
- $AC$: $(2 \times 3)(2 \times 2)$, inner numbers 3 and 2, **does not exist**.
- $CA$: $(2 \times 2)(2 \times 3)$, exists, order $2 \times 3$.
- $BC$: $(3 \times 2)(2 \times 2)$, exists, order $3 \times 2$.
- $CB$: $(2 \times 2)(3 \times 2)$, inner numbers 2 and 3, **does not exist**. B1 for each correct verdict with a reason.

**(b)** Each entry is a row of $A$ with a column of $B$:
$$AB = \begin{pmatrix} 2(1) + (-1)(-3) + 3(2) & 2(2) + (-1)(0) + 3(5) \\ 0(1) + 4(-3) + 1(2) & 0(2) + 4(0) + 1(5)\end{pmatrix} = \begin{pmatrix} 2 + 3 + 6 & 4 + 0 + 15 \\ 0 - 12 + 2 & 0 + 0 + 5\end{pmatrix} = \begin{pmatrix} 11 & 19 \\ -10 & 5\end{pmatrix}.$$
M1 for row-by-column method, A1 for all four entries.

**(c)** $CA$ is $2 \times 3$:
$$CA = \begin{pmatrix} 1(2) + (-2)(0) & 1(-1) + (-2)(4) & 1(3) + (-2)(1) \\ 3(2) + 4(0) & 3(-1) + 4(4) & 3(3) + 4(1)\end{pmatrix} = \begin{pmatrix} 2 & -9 & 1 \\ 6 & 13 & 13\end{pmatrix}.$$
Notice that $AB$ is $2 \times 2$ while $BA$ would be $3 \times 3$ (it is $\begin{pmatrix} 2 & 7 & 5 \\ -6 & 3 & -9 \\ 4 & 18 & 11\end{pmatrix}$): products of the same two matrices in different orders need not even be the same size.
:::

::: example d2 | A matrix that satisfies a quadratic
The matrix $A = \begin{pmatrix} 1 & 2 \\ 3 & k\end{pmatrix}$, where $k$ is a constant, satisfies $A^2 = 5A + qI$ for some constant $q$.
(a) Find $k$ and $q$.
(b) Hence express $A^3$ in the form $rA + sI$, and verify your answer by direct multiplication.
--- solution
**(a)** By hand, because of the unknown:
$$A^2 = \begin{pmatrix} 1 & 2 \\ 3 & k\end{pmatrix}\begin{pmatrix} 1 & 2 \\ 3 & k\end{pmatrix} = \begin{pmatrix} 1 + 6 & 2 + 2k \\ 3 + 3k & 6 + k^2\end{pmatrix}. \quad \text{M1}$$
$$5A + qI = \begin{pmatrix} 5 + q & 10 \\ 15 & 5k + q\end{pmatrix}.$$
Equate entries:
- $(1, 2)$: $2 + 2k = 10$, so $k = 4$. M1 A1
- $(2, 1)$: $3 + 3k = 15$, so $k = 4$, consistent.
- $(1, 1)$: $7 = 5 + q$, so $q = 2$. A1
- $(2, 2)$: $6 + k^2 = 5k + q$ becomes $6 + 16 = 20 + 2$, so $22 = 22$, consistent. B1 for checking the remaining entry.

So $k = 4$ and $q = 2$. (Check with the trace and determinant: $\operatorname{tr}A = 5$ and $\det A = 4 - 6 = -2$, so $A^2 = 5A + 2I$, as found.)

**(b)** Multiply $A^2 = 5A + 2I$ by $A$:
$$A^3 = 5A^2 + 2A = 5(5A + 2I) + 2A = 27A + 10I. \quad \text{M1 A1}$$
Verification: $27A + 10I = \begin{pmatrix} 37 & 54 \\ 81 & 118\end{pmatrix}$, and $A^3 = A^2A = \begin{pmatrix} 7 & 10 \\ 15 & 22\end{pmatrix}\begin{pmatrix} 1 & 2 \\ 3 & 4\end{pmatrix} = \begin{pmatrix} 7 + 30 & 14 + 40 \\ 15 + 66 & 30 + 88\end{pmatrix} = \begin{pmatrix} 37 & 54 \\ 81 & 118\end{pmatrix}$. They agree.

A preview of the next lesson: $A^2 - 5A = 2I$ factorises as $A(A - 5I) = 2I$, so $A \cdot \frac12(A - 5I) = I$, and $\frac12(A - 5I) = \begin{pmatrix} -2 & 1 \\ 1.5 & -0.5\end{pmatrix}$ undoes $A$.
:::

::: example d2 | A product of non-zero matrices that is zero
Let $A = \begin{pmatrix} 1 & 2 \\ 2 & 4\end{pmatrix}$.
(a) Find all $2 \times 2$ matrices $B$ such that $AB = 0$.
(b) Give a particular non-zero $B$ from your answer, and show that for this $B$, $BA \neq 0$.
(c) Explain what this shows about solving the matrix equation $AX = AY$.
--- solution
**(a)** Let $B = \begin{pmatrix} a & b \\ c & d\end{pmatrix}$. Then
$$AB = \begin{pmatrix} a + 2c & b + 2d \\ 2a + 4c & 2b + 4d\end{pmatrix}. \quad \text{M1}$$
Setting this equal to $0$: the top row gives $a + 2c = 0$ and $b + 2d = 0$; the bottom row gives twice the same equations. So $a = -2c$ and $b = -2d$, with $c$ and $d$ free:
$$B = \begin{pmatrix} -2c & -2d \\ c & d\end{pmatrix}, \quad c, d \in \mathbb{R}. \quad \text{A1}$$

**(b)** Taking $c = -1$, $d = 2$ gives $B = \begin{pmatrix} 2 & -4 \\ -1 & 2\end{pmatrix} \neq 0$, and indeed $AB = \begin{pmatrix} 2 - 2 & -4 + 4 \\ 4 - 4 & -8 + 8\end{pmatrix} = 0$. But
$$BA = \begin{pmatrix} 2 - 8 & 4 - 16 \\ -1 + 4 & -2 + 8\end{pmatrix} = \begin{pmatrix} -6 & -12 \\ 3 & 6\end{pmatrix} \neq 0. \quad \text{B1}$$
So $AB = 0$ while $BA \neq 0$: the order matters even for whether a product is zero.

**(c)** If $AX = AY$ then $A(X - Y) = 0$, so by part (a) $X - Y$ can be any matrix of the form $\begin{pmatrix} -2c & -2d \\ c & d\end{pmatrix}$, not just $0$. So we **cannot** cancel $A$ to conclude $X = Y$. E1. (The deeper reason, from the next lesson: $\det A = 4 - 4 = 0$, so $A$ has no inverse. Every column of $A$ is a multiple of $\begin{pmatrix} 1 \\ 2\end{pmatrix}$, so $A$ squashes the plane onto a line and loses information.)
:::

::: example d3 | A formula for the nth power
Let $A = \begin{pmatrix} 3 & -4 \\ 1 & -1\end{pmatrix}$.
(a) Find $A^2$ and $A^3$.
(b) Prove by induction that, for all positive integers $n$,
$$A^n = \begin{pmatrix} 1 + 2n & -4n \\ n & 1 - 2n\end{pmatrix}.$$
(c) Hence find $A^{10}$.
--- solution
**(a)** $A^2 = \begin{pmatrix} 9 - 4 & -12 + 4 \\ 3 - 1 & -4 + 1\end{pmatrix} = \begin{pmatrix} 5 & -8 \\ 2 & -3\end{pmatrix}$, and $A^3 = A^2A = \begin{pmatrix} 15 - 8 & -20 + 8 \\ 6 - 3 & -8 + 3\end{pmatrix} = \begin{pmatrix} 7 & -12 \\ 3 & -5\end{pmatrix}$. These fit the formula with $n = 2$ and $n = 3$, which is how one would conjecture it.

**(b)** *Basis.* When $n = 1$ the formula gives $\begin{pmatrix} 1 + 2 & -4 \\ 1 & 1 - 2\end{pmatrix} = \begin{pmatrix} 3 & -4 \\ 1 & -1\end{pmatrix} = A$, so it is true for $n = 1$. B1

*Assumption.* Assume the formula is true for $n = k$, that is, $A^k = \begin{pmatrix} 1 + 2k & -4k \\ k & 1 - 2k\end{pmatrix}$. M1 (for a clear statement of the assumption)

*Step.*
$$A^{k+1} = A^kA = \begin{pmatrix} 1 + 2k & -4k \\ k & 1 - 2k\end{pmatrix}\begin{pmatrix} 3 & -4 \\ 1 & -1\end{pmatrix} = \begin{pmatrix} 3 + 6k - 4k & -4 - 8k + 4k \\ 3k + 1 - 2k & -4k - 1 + 2k\end{pmatrix}. \quad \text{M1}$$
$$= \begin{pmatrix} 3 + 2k & -4 - 4k \\ k + 1 & -1 - 2k\end{pmatrix} = \begin{pmatrix} 1 + 2(k + 1) & -4(k + 1) \\ k + 1 & 1 - 2(k + 1)\end{pmatrix}. \quad \text{A1}$$
This is the formula with $n = k + 1$.

*Conclusion.* The formula is true for $n = 1$, and if it is true for $n = k$ then it is true for $n = k + 1$. Hence, by mathematical induction, it is true for all positive integers $n$. A1 (needs all previous marks and a full conclusion)

**(c)** $A^{10} = \begin{pmatrix} 21 & -40 \\ 10 & -19\end{pmatrix}$. A calculator confirms this, which is a good check on part (b).
:::

::: example d3 | Every matrix that commutes with a shear
Let $S = \begin{pmatrix} 1 & 1 \\ 0 & 1\end{pmatrix}$.
(a) Find all $2 \times 2$ matrices $X$ such that $SX = XS$.
(b) Show that every such $X$ can be written as $X = pI + q(S - I)$ for constants $p$ and $q$.
(c) Hence explain why $(S + X)^2 = S^2 + 2SX + X^2$ for every such $X$, and show with $T = \begin{pmatrix} 1 & 0 \\ 1 & 1\end{pmatrix}$ that this expansion fails for a matrix that does not commute with $S$.
--- solution
**(a)** Let $X = \begin{pmatrix} a & b \\ c & d\end{pmatrix}$. Then
$$SX = \begin{pmatrix} a + c & b + d \\ c & d\end{pmatrix}, \qquad XS = \begin{pmatrix} a & a + b \\ c & c + d\end{pmatrix}. \quad \text{M1}$$
Equating entries:
- $(1, 1)$: $a + c = a$, so $c = 0$.
- $(1, 2)$: $b + d = a + b$, so $d = a$.
- $(2, 1)$: $c = c$, no information.
- $(2, 2)$: $d = c + d$, so $c = 0$ again.

So $X = \begin{pmatrix} a & b \\ 0 & a\end{pmatrix}$ with $a$ and $b$ any real numbers. A1

**(b)** $S - I = \begin{pmatrix} 0 & 1 \\ 0 & 0\end{pmatrix}$, so $aI + b(S - I) = \begin{pmatrix} a & b \\ 0 & a\end{pmatrix}$. Take $p = a$ and $q = b$. B1

**(c)** In general $(S + X)^2 = S^2 + SX + XS + X^2$, and when $SX = XS$ the middle terms combine to $2SX$. E1. For $T$, which is not of the form in (a) because its $(2, 1)$ entry is not zero:
$$(S + T)^2 = \begin{pmatrix} 2 & 1 \\ 1 & 2\end{pmatrix}^2 = \begin{pmatrix} 5 & 4 \\ 4 & 5\end{pmatrix},$$
while $S^2 = \begin{pmatrix} 1 & 2 \\ 0 & 1\end{pmatrix}$, $T^2 = \begin{pmatrix} 1 & 0 \\ 2 & 1\end{pmatrix}$ and $ST = \begin{pmatrix} 2 & 1 \\ 1 & 1\end{pmatrix}$, so
$$S^2 + 2ST + T^2 = \begin{pmatrix} 1 + 4 + 1 & 2 + 2 + 0 \\ 0 + 2 + 2 & 1 + 2 + 1\end{pmatrix} = \begin{pmatrix} 6 & 4 \\ 4 & 4\end{pmatrix} \neq (S + T)^2. \quad \text{A1}$$
The difference is $ST - TS$, which is not zero.
:::

::: stretch | Why AB − BA can never be the identity
The **trace** of a square matrix is the sum of its leading diagonal: $\operatorname{tr}\begin{pmatrix} a & b \\ c & d\end{pmatrix} = a + d$.
(a) Prove that $\operatorname{tr}(A + B) = \operatorname{tr}A + \operatorname{tr}B$ and $\operatorname{tr}(AB) = \operatorname{tr}(BA)$ for all $2 \times 2$ matrices $A$ and $B$, even though $AB \neq BA$ in general.
(b) Deduce that there are no $2 \times 2$ matrices with $AB - BA = I$.
(c) Find $2 \times 2$ matrices $E$ and $F$ with $EF - FE = \begin{pmatrix} 1 & 0 \\ 0 & -1\end{pmatrix}$.
(d) Extend part (a) to $n \times n$ matrices using sigma notation, and conclude that $AB - BA = I_n$ is impossible for every $n$.
--- solution
**(a)** Let $A = \begin{pmatrix} a & b \\ c & d\end{pmatrix}$ and $B = \begin{pmatrix} p & q \\ r & s\end{pmatrix}$. The first claim is immediate: $\operatorname{tr}(A + B) = (a + p) + (d + s)$. For the second,
$$AB = \begin{pmatrix} ap + br & \cdot \\ \cdot & cq + ds\end{pmatrix}, \qquad BA = \begin{pmatrix} pa + qc & \cdot \\ \cdot & rb + sd\end{pmatrix},$$
where the dots are entries we do not need. So $\operatorname{tr}(AB) = ap + br + cq + ds$ and $\operatorname{tr}(BA) = pa + qc + rb + sd$. These are the same four products, so the traces are equal.

**(b)** Using (a), $\operatorname{tr}(AB - BA) = \operatorname{tr}(AB) - \operatorname{tr}(BA) = 0$ for every $A$ and $B$. But $\operatorname{tr}I = 2$. So $AB - BA = I$ is impossible.

**(c)** Part (b) says the target must have trace 0, and $\begin{pmatrix} 1 & 0 \\ 0 & -1\end{pmatrix}$ does. Try $E = \begin{pmatrix} 0 & 1 \\ 0 & 0\end{pmatrix}$ and $F = \begin{pmatrix} 0 & 0 \\ 1 & 0\end{pmatrix}$: $EF = \begin{pmatrix} 1 & 0 \\ 0 & 0\end{pmatrix}$ and $FE = \begin{pmatrix} 0 & 0 \\ 0 & 1\end{pmatrix}$, so $EF - FE = \begin{pmatrix} 1 & 0 \\ 0 & -1\end{pmatrix}$, as required.

**(d)** $\operatorname{tr}(AB) = \sum_{i=1}^{n}(AB)_{ii} = \sum_{i=1}^{n}\sum_{k=1}^{n}a_{ik}b_{ki}$, and $\operatorname{tr}(BA) = \sum_{k=1}^{n}\sum_{i=1}^{n}b_{ki}a_{ik}$. These are the same double sum with the order of summation swapped and each product of numbers reversed, so they are equal. Then $\operatorname{tr}(AB - BA) = 0 \neq n = \operatorname{tr}I_n$.

*Why it matters.* In quantum mechanics the position and momentum operators satisfy (up to a constant) $XP - PX = I$, and this proof shows that they cannot be finite matrices. On functions, with $D$ meaning "differentiate" and $X$ meaning "multiply by $x$", $D(xf) - xD(f) = f$, so $DX - XD = I$ works perfectly: the operators act on an infinite-dimensional space, where the trace is not defined.
:::

# Common mistakes
- **Reversing the order rule.** Rows first, columns second: a $2 \times 3$ matrix has 2 rows. And $a_{ij}$ is row $i$, column $j$.
- **Multiplying entry by entry.** $\begin{pmatrix} a & b \\ c & d\end{pmatrix}\begin{pmatrix} p & q \\ r & s\end{pmatrix}$ is not $\begin{pmatrix} ap & bq \\ cr & ds\end{pmatrix}$. Each entry is a row times a column.
- **Column times row.** Using a column of the first matrix with a row of the second. Always "row of the left, column of the right".
- **Assuming commutativity.** Writing $AB$ when the question has $BA$, or expanding $(A + B)^2$ as $A^2 + 2AB + B^2$. Keep $AB$ and $BA$ separate until you have proved they are equal.
- **Cancelling.** Deducing $B = C$ from $AB = AC$, or $A = 0$ or $B = 0$ from $AB = 0$. Neither is valid without an inverse.
- **Mixing numbers and matrices.** Writing $A^2 - 5A - 2$ instead of $A^2 - 5A - 2I$. You cannot subtract a number from a matrix.
- **Calculator-only answers.** Giving a product with no working when the question says "show that", or trying to use the calculator when the matrix has a letter in it.
- **Weak induction conclusions.** Multiplying correctly in the inductive step but never rewriting the entries in terms of $k + 1$, or omitting the final sentence.

# Exam technique
- Write the orders before every product, for example "$(2 \times 3)(3 \times 2) \to 2 \times 2$". It takes two seconds and prevents the worst errors.
- When a matrix equation has unknowns, list the equations entry by entry, labelled $(1, 1)$, $(1, 2)$ and so on, and use all of them. Mark schemes often award a mark for checking the remaining entry is consistent.
- For non-existence, write a sentence naming the mismatched numbers.
- For "show that $AB \neq BA$", compute both products fully and highlight one entry that differs.
- Check a numerical product on the calculator after doing it by hand. For a product with letters, substitute a number (say $k = 1$) and check that case on the calculator.
- In induction, write out the target matrix with $n = k + 1$ before you multiply, so you know what to aim for.
- Use the trace and determinant ($A^2 = (\operatorname{tr}A)A - (\det A)I$) as a silent check whenever a question involves $A^2 = pA + qI$.

# Board notes
- **AQA 7367**: matrices are statements C1 to C11 of the compulsory content; this lesson covers C1 ("add, subtract and multiply conformable matrices; multiply a matrix by a scalar") and C2 ("understand and use zero and identity matrices"). On AQA, induction for matrix powers appears under the proof statements.
- **Edexcel 9FM0**: Core Pure topic 3 (Matrices), statement 3.1, with the guidance "multiply a matrix by a scalar". Matrices appear in both Core Pure papers. Proof by induction for matrix powers is one of the named types in Core Pure topic 1.
- **OCR H245**: Pure Core, section 4.03. OCR states explicitly in 4.03c that learners must "understand that matrix multiplication is associative but not commutative", and notes that entirely numerical matrix operations may be done by calculator. OCR also uses the words "conformable" and "identity" in its specification, so expect them in questions.
- **All boards**: the AS and A level Further Mathematics courses both include this content, and the Further Mathematics formula booklets do not give matrix multiplication rules: you must know them. The words trace, Kronecker delta, nilpotent and zero divisor used in this lesson are not on any specification; they are here because they make the ideas easier to talk about and you will meet them at university.
- **Transpose**: the transpose $A^{\mathrm{T}}$ (rows and columns swapped) is not required by AQA, Edexcel or OCR A for these statements, but it appears in some textbooks' method for the $3 \times 3$ inverse, which is in the next lesson.

# Connections
- **Determinants and inverses** (next lesson): when can a matrix be undone, and how the determinant measures area or volume scaling.
- **Linear transformations**: columns as images of $\mathbf{i}$ and $\mathbf{j}$, and products as successive transformations, right-hand one first.
- **Eigenvalues and diagonalisation**: powers of a matrix via $A^n = UD^nU^{-1}$, a generalisation of the diagonal-power fact here.
- **Solving systems of equations**: three equations in three unknowns as the single equation $A\mathbf{x} = \mathbf{b}$.
- **Complex numbers**: the rotation matrix $R_\theta$ behaves exactly like $e^{i\theta}$, and $R_\theta^n = R_{n\theta}$ is De Moivre's theorem.
- **Proof by induction**: formulae for $A^n$ are one of the standard types.
- **Computer science**: matrix multiplication costs $mnp$ operations, the cost model behind graphics hardware, neural networks and fast algorithms such as Strassen's.

# Summary
- An $m \times n$ matrix has $m$ rows and $n$ columns; $a_{ij}$ is in row $i$, column $j$. Matrices are equal when they have the same order and the same entries, so one $2 \times 2$ matrix equation is four ordinary equations.
- Addition and subtraction need the same order and work entry by entry; scalar multiplication multiplies every entry. These obey all the usual rules.
- $AB$ exists when columns of $A$ equal rows of $B$; $(m \times n)(n \times p) \to m \times p$, and $(AB)_{ij} = \sum_k a_{ik}b_{kj}$.
- Column $j$ of $AB$ is $A$ times column $j$ of $B$; the columns of a matrix are the images of the basis vectors; $AB$ means "do $B$, then $A$".
- Multiplication is associative and distributive, and $I$ is the identity, but it is **not commutative**: $(A + B)^2 = A^2 + AB + BA + B^2$.
- $AB = 0$ does not imply $A = 0$ or $B = 0$, and $AB = AC$ does not imply $B = C$.
- Powers: diagonal, shear and rotation powers can be written down; others are conjectured from $A^2, A^3$ and proved by induction. Every $2 \times 2$ matrix satisfies $A^2 = (\operatorname{tr}A)A - (\det A)I$.

# Sources
- Department for Education, *Further mathematics AS and A level subject content* (2016), matrices content, as reproduced in the board specifications below.
- AQA, *A-level Further Mathematics 7367 specification*, section 3.2.3 "C: Matrices", statements C1 and C2: https://www.aqa.org.uk/subjects/mathematics/a-level/further-mathematics-7367/specification/subject-content/compulsory-content
- Pearson Edexcel, *A level Further Mathematics 9FM0 specification*, Core Pure Mathematics topic 3 (Matrices), statement 3.1.
- OCR, *A Level Further Mathematics A H245 specification*, Pure Core section 4.03 (statements 4.03a to 4.03c) and the calculator note in section 2b.
- 3Blue1Brown, *Essence of linear algebra*, chapters 3 ("Linear transformations and matrices") and 4 ("Matrix multiplication as composition"): https://3blue1brown.com/topics/linear-algebra
- MIT OpenCourseWare 18.06SC Linear Algebra (Fall 2011), Unit I, session "Multiplication and inverse matrices", summary and exercises: https://ocw.mit.edu/18-06SCF11
- AMSP Further Mathematics videos, Core Pure matrices: https://amsp.org.uk/teachers/a-level-further-mathematics/resources/fm-videos/

# Retrieval
Q: What is the order of a matrix with 3 rows and 5 columns, and how many entries does it have?
A: $3 \times 5$ (rows first); 15 entries.

Q: When does the product $AB$ exist, and what is its order?
A: When the number of columns of $A$ equals the number of rows of $B$. If $A$ is $m \times n$ and $B$ is $n \times p$, then $AB$ is $m \times p$.

Q: Give the formula for the $(i, j)$ entry of $AB$.
A: $(AB)_{ij} = \sum_k a_{ik}b_{kj}$: row $i$ of $A$ dotted with column $j$ of $B$.

Q: What are the columns of a $2 \times 2$ matrix, geometrically?
A: The images of $\mathbf{i} = \begin{pmatrix} 1 \\ 0\end{pmatrix}$ and $\mathbf{j} = \begin{pmatrix} 0 \\ 1\end{pmatrix}$.

Q: In the product $AB\mathbf{x}$, which transformation acts first?
A: $B$, the one next to the vector. $AB$ means "do $B$, then $A$".

Q: Which two familiar rules of algebra fail for matrices?
A: Commutativity ($AB \neq BA$ in general) and cancellation or zero products ($AB = 0$ does not force $A = 0$ or $B = 0$; $AB = AC$ does not force $B = C$).

Q: Expand $(A + B)^2$ for matrices.
A: $A^2 + AB + BA + B^2$, which is $A^2 + 2AB + B^2$ only if $AB = BA$.

Q: What is $\begin{pmatrix} 1 & k \\ 0 & 1\end{pmatrix}^n$?
A: $\begin{pmatrix} 1 & nk \\ 0 & 1\end{pmatrix}$.

Q: What quadratic does every $2 \times 2$ matrix $A = \begin{pmatrix} a & b \\ c & d\end{pmatrix}$ satisfy?
A: $A^2 - (a + d)A + (ad - bc)I = 0$, that is, $A^2 = (\operatorname{tr}A)A - (\det A)I$.

Q: How many multiplications of numbers does it take to compute the product of an $m \times n$ and an $n \times p$ matrix?
A: $mnp$.

# Questions
::: q mcq d1 id=ma-01 sec=1
A point is transformed first by the matrix $B$ and then by the matrix $A$. Which single matrix represents the combined transformation?
- [x] $AB$
- [ ] $BA$
- [ ] $A + B$
- [ ] $\frac12(AB + BA)$
--- explanation
$A(B\mathbf{x}) = (AB)\mathbf{x}$: the matrix next to the vector acts first, so "B then A" is $AB$. $BA$ would mean "A then B", which is usually different because matrix multiplication is not commutative. Adding matrices does not represent doing one transformation after another, and averaging the two products has no meaning here.
:::

::: q numeric d1 id=ma-02 sec=2 kind=detail answer=12 tol=0
How many entries does a $3 \times 4$ matrix have?
--- explanation
3 rows of 4 entries each: $3 \times 4 = 12$.
:::

::: q mcq d1 id=ma-03 sec=2 kind=detail
For $A = \begin{pmatrix} 5 & -2 & 7 \\ 0 & 3 & -1\end{pmatrix}$, what is $a_{23}$?
- [ ] $7$
- [ ] $3$
- [x] $-1$
- [ ] It does not exist.
--- explanation
$a_{23}$ is in row 2, column 3, which is $-1$. The entry 7 is $a_{13}$ (row 1). The entry 3 is $a_{22}$. It would be $a_{32}$ that does not exist, because $A$ has only two rows; reading the subscript as column then row is the error behind that option.
:::

::: q numeric d1 id=ma-04 sec=2 answer=4 tol=0
Given that $\begin{pmatrix} x + y & 3 \\ 2 & x - y\end{pmatrix} = \begin{pmatrix} 7 & 3 \\ 2 & 1\end{pmatrix}$, find $x$.
--- explanation
Equal matrices have equal corresponding entries: $x + y = 7$ and $x - y = 1$. Adding, $2x = 8$, so $x = 4$ (and $y = 3$).
:::

::: q mcq d1 id=ma-05 sec=3 kind=detail
When can two matrices $A$ and $B$ be added?
- [ ] When the number of columns of $A$ equals the number of rows of $B$.
- [x] When $A$ and $B$ have the same order.
- [ ] Only when both are square.
- [ ] Always: missing entries are treated as zero.
--- explanation
Addition is entry by entry, so every entry of $A$ needs a partner in $B$: the orders must be equal. The columns-equal-rows condition is for the product $AB$. Non-square matrices of the same order can be added, and there is no convention of padding with zeros: a sum of matrices of different orders is undefined.
:::

::: q numeric d1 id=ma-06 sec=3 answer=-14 tol=0
Let $A = \begin{pmatrix} 3 & -1 \\ 2 & 5\end{pmatrix}$ and $B = \begin{pmatrix} 1 & 4 \\ -2 & 0\end{pmatrix}$. Find the top-right entry of $2A - 3B$.
--- explanation
$2(-1) - 3(4) = -2 - 12 = -14$. The whole matrix is $\begin{pmatrix} 3 & -14 \\ 10 & 10\end{pmatrix}$.
:::

::: q numeric d2 id=ma-07 sec=3 answer=8 tol=0
Let $A = \begin{pmatrix} 1 & 6 \\ 0 & -3\end{pmatrix}$ and $B = \begin{pmatrix} 4 & 0 \\ 3 & 3\end{pmatrix}$. The matrix $X$ satisfies $3X - A = 2B$. Find the sum of the four entries of $X$.
--- explanation
$X = \frac13(A + 2B) = \frac13\begin{pmatrix} 9 & 6 \\ 6 & 3\end{pmatrix} = \begin{pmatrix} 3 & 2 \\ 2 & 1\end{pmatrix}$, whose entries add to $8$.
:::

::: q mcq d1 id=ma-08 sec=4 kind=detail
$A$ is $2 \times 3$ and $B$ is $3 \times 4$. What is the order of $AB$?
- [ ] $3 \times 3$
- [x] $2 \times 4$
- [ ] $4 \times 2$
- [ ] $AB$ does not exist.
--- explanation
$(2 \times 3)(3 \times 4)$: the inner numbers match and disappear, leaving $2 \times 4$. $3 \times 3$ uses the inner numbers instead of the outer ones. $4 \times 2$ reverses the outer numbers, as if the product were taken in the other order. The product does exist because the inner numbers agree.
:::

::: q numeric d1 id=ma-09 sec=4 answer=-8 tol=0
Find the bottom-right entry of $\begin{pmatrix} 2 & -1 \\ 3 & 4\end{pmatrix}\begin{pmatrix} 5 & 0 \\ 1 & -2\end{pmatrix}$.
--- explanation
Row 2 of the first, $(3, 4)$, with column 2 of the second, $(0, -2)$: $3(0) + 4(-2) = -8$.
:::

::: q mcq d2 id=ma-10 sec=4
$A$ is $3 \times 2$, $B$ is $2 \times 3$ and $C$ is $3 \times 3$. Which product does **not** exist?
- [ ] $AB$
- [ ] $BA$
- [ ] $CA$
- [x] $AC$
- [ ] $BC$
--- explanation
$AC$ is $(3 \times 2)(3 \times 3)$; the inner numbers 2 and 3 differ. The others exist: $AB$ is $(3 \times 2)(2 \times 3) \to 3 \times 3$, $BA$ is $(2 \times 3)(3 \times 2) \to 2 \times 2$, $CA$ is $(3 \times 3)(3 \times 2) \to 3 \times 2$, and $BC$ is $(2 \times 3)(3 \times 3) \to 2 \times 3$.
:::

::: q numeric d2 id=ma-11 sec=4 kind=detail answer=24 tol=0
How many multiplications of individual numbers are needed to compute the product of a $2 \times 3$ matrix and a $3 \times 4$ matrix by the row-by-column rule?
--- explanation
The product is $2 \times 4$, so it has 8 entries, and each entry is a sum of 3 products: $mnp = 2 \times 3 \times 4 = 24$.
:::

::: q mcq d2 id=ma-12 sec=5 kind=detail
Which statement is true for **all** $2 \times 2$ matrices $A$, $B$ and $C$?
- [x] $A(BC) = (AB)C$
- [ ] $AB = BA$
- [ ] If $AB = 0$ then $A = 0$ or $B = 0$.
- [ ] If $AB = AC$ and $A \neq 0$ then $B = C$.
--- explanation
Matrix multiplication is associative, proved by comparing the $(i, j)$ entries of both sides as the same double sum. It is not commutative (the shear and quarter turn in the lesson give $AB \neq BA$). $\begin{pmatrix} 1 & 2 \\ 2 & 4\end{pmatrix}\begin{pmatrix} 2 & -4 \\ -1 & 2\end{pmatrix} = 0$ with neither factor zero, and the same $A$ shows that cancellation fails.
:::

::: q mcq d2 id=ma-13 sec=5
For square matrices $A$ and $B$ of the same order, $(A + B)^2$ always equals:
- [ ] $A^2 + 2AB + B^2$
- [x] $A^2 + AB + BA + B^2$
- [ ] $A^2 + B^2$
- [ ] $A^2 + 2BA + B^2$
--- explanation
$(A + B)(A + B) = A(A + B) + B(A + B) = A^2 + AB + BA + B^2$, keeping each product in order. The forms with $2AB$ or $2BA$ are correct only when $AB = BA$. $A^2 + B^2$ would need $AB + BA = 0$.
:::

::: q numeric d2 id=ma-14 sec=5 answer=3 tol=0
Let $A = \begin{pmatrix} 1 & 2 \\ 0 & 3\end{pmatrix}$ and $B = \begin{pmatrix} 1 & k \\ 0 & 4\end{pmatrix}$. Find the value of $k$ for which $AB = BA$.
--- explanation
$AB = \begin{pmatrix} 1 & k + 8 \\ 0 & 12\end{pmatrix}$ and $BA = \begin{pmatrix} 1 & 2 + 3k \\ 0 & 12\end{pmatrix}$. Equating the top-right entries, $k + 8 = 2 + 3k$, so $k = 3$. The other entries agree for every $k$.
:::

::: q mcq d2 id=ma-15 sec=5 kind=detail
$A$ is a $2 \times 3$ matrix. Which of these is true?
- [ ] $I_2A = A$ and $AI_2 = A$
- [ ] $I_3A = A$ and $AI_3 = A$
- [x] $I_2A = A$ and $AI_3 = A$
- [ ] $I_3A = A$ and $AI_2 = A$
--- explanation
On the left, the identity must have as many columns as $A$ has rows, so it is $I_2$: $(2 \times 2)(2 \times 3)$. On the right it must have as many rows as $A$ has columns, so it is $I_3$: $(2 \times 3)(3 \times 3)$. A non-square matrix needs different identities on its two sides; the other options each contain a product that does not exist.
:::

::: q numeric d1 id=ma-16 sec=6 answer=10 tol=0
Let $A = \begin{pmatrix} 1 & 2 \\ 0 & 1\end{pmatrix}$. Find the top-right entry of $A^5$.
--- explanation
For a shear, $\begin{pmatrix} 1 & k \\ 0 & 1\end{pmatrix}^n = \begin{pmatrix} 1 & nk \\ 0 & 1\end{pmatrix}$, so the entry is $5 \times 2 = 10$.
:::

::: q numeric d2 id=ma-17 sec=6 kind=detail answer=21 tol=0
In worked example 4, $A = \begin{pmatrix} 3 & -4 \\ 1 & -1\end{pmatrix}$ and $A^n = \begin{pmatrix} 1 + 2n & -4n \\ n & 1 - 2n\end{pmatrix}$. What is the top-left entry of $A^{10}$?
--- explanation
$1 + 2(10) = 21$. The full matrix is $\begin{pmatrix} 21 & -40 \\ 10 & -19\end{pmatrix}$.
:::

::: q mcq d2 id=ma-18 sec=6
Let $A = \begin{pmatrix} 0 & 1 \\ 1 & 0\end{pmatrix}$. What is $A^{2027}$?
- [ ] $I$
- [x] $A$
- [ ] $-A$
- [ ] $2027A$
--- explanation
$A^2 = I$ (reflecting twice in $y = x$ does nothing), so $A^{2027} = (A^2)^{1013}A = A$. $I$ would be the answer for an even power. $-A$ and $2027A$ come from treating the power like a multiple.
:::

::: q numeric d2 id=ma-19 sec=6 answer=-13 tol=0
Let $N = \begin{pmatrix} 2 & -4 \\ 1 & -2\end{pmatrix}$, which satisfies $N^2 = 0$. Find the sum of the four entries of $(I + N)^5$.
--- explanation
$I$ and $N$ commute, so the binomial theorem applies, and every term with $N^2$ or higher vanishes: $(I + N)^5 = I + 5N = \begin{pmatrix} 11 & -20 \\ 5 & -9\end{pmatrix}$. The entries add to $11 - 20 + 5 - 9 = -13$.
:::

::: q mcq d1 id=ma-20 sec=7 kind=detail
A question asks: "Show that $M^2 = 3M - 2I$", where $M$ is a given numerical $2 \times 2$ matrix. What does a full-mark answer contain?
- [ ] Just the matrix $M^2$ read from a calculator, with the words "as required".
- [x] $M^2$ multiplied out entry by entry, and $3M - 2I$ worked out, with the two shown equal.
- [ ] The statement that every $2 \times 2$ matrix satisfies a quadratic, with no calculation.
- [ ] $M^2$ worked out, and the equation rearranged to $M^2 - 3M = -2$.
--- explanation
"Show that" requires visible working of both sides. A calculator answer alone shows nothing, and quoting a general theorem does not establish the particular constants. The last option writes $-2$ where the matrix $-2I$ is needed; you cannot subtract a number from a matrix.
:::

::: q numeric d3 id=ma-21 sec=6 answer=1 tol=0
For $A = \begin{pmatrix} 2 & 3 \\ 1 & 4\end{pmatrix}$, there are constants $p$ and $q$ with $A^2 = pA + qI$. Find $p + q$.
--- explanation
$A^2 = \begin{pmatrix} 7 & 18 \\ 6 & 19\end{pmatrix}$. Comparing with $pA + qI = \begin{pmatrix} 2p + q & 3p \\ p & 4p + q\end{pmatrix}$: $3p = 18$ gives $p = 6$, and $2p + q = 7$ gives $q = -5$ (check: $4p + q = 19$). So $p + q = 1$. This agrees with $p = \operatorname{tr}A = 6$ and $q = -\det A = -5$.
:::

::: q mcq d3 id=ma-25 sec=4
A $2 \times 2$ matrix $A$ satisfies $A\begin{pmatrix} 1 \\ 0\end{pmatrix} = \begin{pmatrix} 3 \\ 5\end{pmatrix}$ and $A\begin{pmatrix} 0 \\ 1\end{pmatrix} = \begin{pmatrix} -1 \\ 2\end{pmatrix}$. What is $A$?
- [x] $\begin{pmatrix} 3 & -1 \\ 5 & 2\end{pmatrix}$
- [ ] $\begin{pmatrix} 3 & 5 \\ -1 & 2\end{pmatrix}$
- [ ] $\begin{pmatrix} -1 & 3 \\ 2 & 5\end{pmatrix}$
- [ ] It cannot be determined from this information.
--- explanation
The columns of a matrix are the images of $\mathbf{i}$ and $\mathbf{j}$, so column 1 is $\begin{pmatrix} 3 \\ 5\end{pmatrix}$ and column 2 is $\begin{pmatrix} -1 \\ 2\end{pmatrix}$. Writing the images as rows gives the second option (the transpose). Swapping the columns gives the third. The information does determine $A$, because every vector is a combination of $\mathbf{i}$ and $\mathbf{j}$.
:::

::: q written d2 id=ma-22 sec=6 marks=5
The matrix $A = \begin{pmatrix} k & 2 \\ 1 & 3\end{pmatrix}$, where $k$ is a constant, satisfies $A^2 = 7A + mI$ for some constant $m$.
(a) Find $k$ and $m$.
(b) Express $A^3$ in the form $pA + qI$.
--- markscheme
- M1: $A^2 = \begin{pmatrix} k^2 + 2 & 2k + 6 \\ k + 3 & 11\end{pmatrix}$ multiplied out correctly.
- M1: equates corresponding entries with $7A + mI = \begin{pmatrix} 7k + m & 14 \\ 7 & 21 + m\end{pmatrix}$.
- A1: $k = 4$ (from $2k + 6 = 14$ or $k + 3 = 7$) and $m = -10$ (from $11 = 21 + m$), with a check that $k^2 + 2 = 7k + m$ ($18 = 18$).
- M1: multiplies $A^2 = 7A - 10I$ by $A$ and substitutes for $A^2$.
- A1: $A^3 = 39A - 70I$.
--- model
(a) $A^2 = \begin{pmatrix} k^2 + 2 & 2k + 6 \\ k + 3 & 2 + 9\end{pmatrix}$ and $7A + mI = \begin{pmatrix} 7k + m & 14 \\ 7 & 21 + m\end{pmatrix}$. From the $(2, 1)$ entries, $k + 3 = 7$, so $k = 4$; the $(1, 2)$ entries give $2k + 6 = 14$, consistent. From the $(2, 2)$ entries, $11 = 21 + m$, so $m = -10$. Check $(1, 1)$: $16 + 2 = 18$ and $28 - 10 = 18$.

(b) $A^3 = A \cdot A^2 = A(7A - 10I) = 7A^2 - 10A = 7(7A - 10I) - 10A = 39A - 70I$.
--- explanation
The check with trace and determinant: $\operatorname{tr}A = k + 3 = 7$ forces $k = 4$, and then $-\det A = -(12 - 2) = -10 = m$.
:::

::: q written d3 id=ma-23 sec=6 marks=6
Let $M = \begin{pmatrix} 2 & 1 \\ 0 & 1\end{pmatrix}$. Prove by induction that for all positive integers $n$,
$$M^n = \begin{pmatrix} 2^n & 2^n - 1 \\ 0 & 1\end{pmatrix}.$$
--- markscheme
- B1: basis, $n = 1$ gives $\begin{pmatrix} 2 & 1 \\ 0 & 1\end{pmatrix} = M$.
- M1: assumes true for $n = k$, stated clearly.
- M1: forms $M^{k+1} = M^kM$ (or $MM^k$) and multiplies out.
- A1: obtains $\begin{pmatrix} 2^{k+1} & 2^k + 2^k - 1 \\ 0 & 1\end{pmatrix}$.
- A1: rewrites as $\begin{pmatrix} 2^{k+1} & 2^{k+1} - 1 \\ 0 & 1\end{pmatrix}$, the formula with $n = k + 1$.
- A1: full conclusion referring to $n = 1$, the step from $k$ to $k + 1$, and all positive integers $n$.
--- model
When $n = 1$: $\begin{pmatrix} 2^1 & 2^1 - 1 \\ 0 & 1\end{pmatrix} = \begin{pmatrix} 2 & 1 \\ 0 & 1\end{pmatrix} = M$, so the result holds.

Assume $M^k = \begin{pmatrix} 2^k & 2^k - 1 \\ 0 & 1\end{pmatrix}$ for some positive integer $k$. Then
$$M^{k+1} = M^kM = \begin{pmatrix} 2^k & 2^k - 1 \\ 0 & 1\end{pmatrix}\begin{pmatrix} 2 & 1 \\ 0 & 1\end{pmatrix} = \begin{pmatrix} 2 \cdot 2^k & 2^k + 2^k - 1 \\ 0 & 1\end{pmatrix} = \begin{pmatrix} 2^{k+1} & 2^{k+1} - 1 \\ 0 & 1\end{pmatrix},$$
which is the result with $n = k + 1$.

The result is true for $n = 1$, and if it is true for $n = k$ it is true for $n = k + 1$. Therefore, by mathematical induction, it is true for all positive integers $n$.
--- explanation
The key step is $2^k + 2^k = 2 \cdot 2^k = 2^{k+1}$. Write the target with $n = k + 1$ before multiplying so you can see what to aim for.
:::

::: q written d3 id=ma-24 sec=5 marks=6
Let $A = \begin{pmatrix} 3 & -6 \\ -1 & 2\end{pmatrix}$.
(a) Find all $2 \times 2$ matrices $B$ such that $AB = 0$.
(b) Write down a non-zero matrix $B$ with $AB = 0$, and show that for your $B$, $BA \neq 0$.
(c) State, with a reason, whether $AX = AY$ implies $X = Y$ for $2 \times 2$ matrices $X$ and $Y$.
--- markscheme
- M1: $B = \begin{pmatrix} a & b \\ c & d\end{pmatrix}$ and $AB = \begin{pmatrix} 3a - 6c & 3b - 6d \\ -a + 2c & -b + 2d\end{pmatrix}$.
- A1: $a = 2c$, $b = 2d$, so $B = \begin{pmatrix} 2c & 2d \\ c & d\end{pmatrix}$ for any real $c$, $d$.
- B1: a correct non-zero example, such as $B = \begin{pmatrix} 2 & 2 \\ 1 & 1\end{pmatrix}$.
- M1: computes $BA$ for their $B$.
- A1: $BA = \begin{pmatrix} 4 & -8 \\ 2 & -4\end{pmatrix} \neq 0$ (or correct for their $B$).
- E1: no; for example $X = I$ and $Y = I + B$ give $AX = AY$ (since $AB = 0$) but $X \neq Y$.
--- model
(a) With $B = \begin{pmatrix} a & b \\ c & d\end{pmatrix}$, $AB = \begin{pmatrix} 3a - 6c & 3b - 6d \\ -a + 2c & -b + 2d\end{pmatrix}$. Setting this to $0$ gives $a = 2c$ and $b = 2d$ (the top row is $-3$ times the bottom row). So $B = \begin{pmatrix} 2c & 2d \\ c & d\end{pmatrix}$, $c, d \in \mathbb{R}$.

(b) $c = d = 1$: $B = \begin{pmatrix} 2 & 2 \\ 1 & 1\end{pmatrix}$, and $BA = \begin{pmatrix} 6 - 2 & -12 + 4 \\ 3 - 1 & -6 + 2\end{pmatrix} = \begin{pmatrix} 4 & -8 \\ 2 & -4\end{pmatrix} \neq 0$.

(c) No. Take $X = I$ and $Y = I + B$ with $B$ from (b). Then $AY = A + AB = A = AX$, but $X \neq Y$. Cancellation fails because $A(X - Y) = 0$ can hold with $X - Y \neq 0$.
--- explanation
$A$ has determinant $6 - 6 = 0$: its columns are both multiples of $\begin{pmatrix} 3 \\ -1\end{pmatrix}$, so it squashes the plane onto a line. Singular matrices are exactly the ones that can be zero divisors, as the next lesson explains.
:::

::: q mcq d2 id=ma-26 sec=8
The rotation matrix $R_\theta = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta\end{pmatrix}$ satisfies $R_\theta^n = R_{n\theta}$. Which result about complex numbers is this the matrix version of?
- [x] De Moivre's theorem, $(\cos\theta + i\sin\theta)^n = \cos n\theta + i\sin n\theta$.
- [ ] The conjugate of a product is the product of the conjugates.
- [ ] The $n$th roots of unity add to zero.
- [ ] The modulus of a sum is at most the sum of the moduli.
--- explanation
Multiplying by $e^{i\theta}$ rotates the Argand diagram through $\theta$, exactly as $R_\theta$ rotates the plane, so $n$ rotations through $\theta$ make one through $n\theta$. The other statements are true facts about complex numbers but are not about powers of a rotation.
:::
