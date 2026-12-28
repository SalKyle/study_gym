---
id: uni.linear-algebra-mit-18-06.vectors-matrices-and-elimination
title: Vectors, matrices and elimination
version: 1
updated: 2026-12-28
minutes: 130
---
# Objectives
- Compute linear combinations, dot products, lengths and angles of vectors, and prove the Cauchy–Schwarz and triangle inequalities.
- Read a linear system $A\mathbf{x} = \mathbf{b}$ in three ways: the row picture, the column picture and the matrix form, and explain what singularity looks like in each.
- Multiply matrices in four equivalent ways (entries, columns, rows, columns times rows) and use the laws of matrix algebra correctly, including the failure of commutativity.
- Carry out Gaussian elimination with pivots, row exchanges and back substitution, and recognise temporary and permanent breakdowns.
- Express elimination with elimination matrices and factorise $A = LU$ (or $PA = LU$), explaining why the multipliers land in $L$ without any arithmetic.
- Compute inverses by Gauss–Jordan elimination, prove the rules for inverses and transposes, and work with symmetric and permutation matrices.
- Explain the cost of elimination (about $n^3/3$ operations), why partial pivoting is used, and why numerical software solves systems rather than forming inverses.

# Prerequisites
- Vectors in two and three dimensions, and $2 \times 2$ and $3 \times 3$ matrices as met in A-level Further Mathematics (the AFM lessons on matrices are enough).
- Solving simultaneous equations by elimination at GCSE and A level.
- Comfort with proof by direct argument and by contradiction, as in *Proof methods and well-ordering*.
- Some Python, for the section on computation (the code runs with NumPy only).

# Why linear algebra comes first
Linear algebra is the mathematics that computers do best and use most. A 3D game moves every vertex of a scene by multiplying it by a $4 \times 4$ matrix, sixty times a second. A search engine ranks pages by finding a special vector of a matrix with billions of rows. A neural network is, to a first approximation, a sequence of matrix multiplications with a simple nonlinear step between them; training it means solving enormous numbers of linear problems approximately. Circuit simulators, structural engineering software, weather models, recommender systems, image compression and the error-correcting codes in your phone all reduce, at their core, to the question this lesson is about: given a matrix $A$ and a vector $\mathbf{b}$, find $\mathbf{x}$ with $A\mathbf{x} = \mathbf{b}$.

That is why every serious computer science degree teaches linear algebra in the first year or the first half of the second. MIT's 18.06 (Gilbert Strang's course, the most watched linear algebra course in the world) is taken by most MIT computer scientists; Stanford's Math 51 and the linear algebra review in CS229 play the same role; Cambridge Computer Science students meet vectors and matrices in Part IA Mathematics and use them immediately in Graphics, Machine Learning and Real-world Data, and later in Information Theory and Computer Vision; German Informatik degrees open with a full year of *Lineare Algebra* taught in the proof-based style; Tsinghua and the Japanese national universities treat it as a core mathematical foundation alongside calculus. The order in which these courses teach the subject is remarkably consistent: vectors, then linear systems and elimination, then the structure of solution sets (vector spaces and subspaces), then orthogonality, determinants and eigenvalues. This lesson is the first block; the next lesson, *Vector spaces and the four subspaces*, is the second.

Strang's approach, which this lesson follows, is to start from computation and let the theory grow out of it. Elimination is not just a method for homework; it is the algorithm inside every linear solver, and its matrix form $A = LU$ is the first and most important **matrix factorisation**. Understanding it well pays off in every later topic, because almost every theorem in linear algebra can be proved by asking "what does elimination do to this matrix?".

There are three levels at which you should understand everything that follows.

- **Computational.** You can carry out the calculation by hand on a $3 \times 3$ example without errors. Examiners at MIT, Cambridge and elsewhere still set such questions, because a person who cannot eliminate a $3 \times 3$ system reliably does not really understand what a computer is doing for them.
- **Structural.** You can say *why* the method works and what each step means, in matrix language: elimination is multiplication by elimination matrices, the multipliers form $L$, and singularity means a zero pivot that no row exchange can cure.
- **Algorithmic.** You know how many operations the method takes, what can go wrong in floating-point arithmetic, and what real software does about it.

Pause and predict: a $3 \times 3$ system has a unique solution in "most" cases. Before reading on, describe geometrically what three equations in three unknowns represent, and guess the two ways in which the "unique solution" can fail.

# Vectors, linear combinations and the dot product
A **vector** in $\mathbb{R}^n$ is an ordered list of $n$ real numbers, written as a column:
$$\mathbf{v} = \begin{pmatrix} v_1 \\ v_2 \\ \vdots \\ v_n \end{pmatrix}.$$
Two operations make vectors useful: **addition**, done component by component, and **scalar multiplication**, $c\mathbf{v} = (cv_1, \ldots, cv_n)$. Combining them gives the single most important idea in the subject.

**Definition.** A **linear combination** of vectors $\mathbf{v}_1, \ldots, \mathbf{v}_k$ is any vector of the form
$$c_1 \mathbf{v}_1 + c_2 \mathbf{v}_2 + \cdots + c_k \mathbf{v}_k$$
with real scalars $c_1, \ldots, c_k$.

Think about what the set of *all* linear combinations looks like. All combinations $c\mathbf{v}$ of one non-zero vector in $\mathbb{R}^3$ fill a **line** through the origin. All combinations $c\mathbf{v} + d\mathbf{w}$ of two vectors fill a **plane** through the origin, unless $\mathbf{w}$ lies on the line through $\mathbf{v}$, in which case they still fill only a line. All combinations of three vectors in $\mathbb{R}^3$ usually fill the whole space, unless the third lies in the plane of the first two. That word "unless" is the whole of linear algebra in miniature: the interesting cases are exactly the ones where some vectors are combinations of others. Strang opens 18.06 with this question, and you will meet it again as the column picture below, and again as *span* and *independence* in the next lesson.

**The dot product.** For $\mathbf{v}, \mathbf{w} \in \mathbb{R}^n$,
$$\mathbf{v} \cdot \mathbf{w} = v_1 w_1 + v_2 w_2 + \cdots + v_n w_n = \sum_{i=1}^n v_i w_i.$$
It is a number, not a vector. It is symmetric ($\mathbf{v}\cdot\mathbf{w} = \mathbf{w}\cdot\mathbf{v}$) and linear in each argument ($(a\mathbf{u} + b\mathbf{v})\cdot\mathbf{w} = a\,\mathbf{u}\cdot\mathbf{w} + b\,\mathbf{v}\cdot\mathbf{w}$), both of which follow directly from the definition and the rules of real arithmetic.

The **length** (or norm) of $\mathbf{v}$ is $\|\mathbf{v}\| = \sqrt{\mathbf{v}\cdot\mathbf{v}} = \sqrt{v_1^2 + \cdots + v_n^2}$: Pythagoras in $n$ dimensions. A **unit vector** has length 1, and $\mathbf{v}/\|\mathbf{v}\|$ is the unit vector in the direction of any non-zero $\mathbf{v}$ (dividing by the length is called *normalising*).

For example, $\mathbf{u} = (1, 2, 2)$ and $\mathbf{v} = (2, -1, 2)$ have $\mathbf{u}\cdot\mathbf{v} = 2 - 2 + 4 = 4$, and $\|\mathbf{u}\| = \|\mathbf{v}\| = \sqrt{9} = 3$.

**Angles.** In two and three dimensions, the cosine rule gives $\mathbf{v}\cdot\mathbf{w} = \|\mathbf{v}\|\|\mathbf{w}\|\cos\theta$, where $\theta$ is the angle between the vectors. Here is the derivation. The triangle with sides $\mathbf{v}$, $\mathbf{w}$ and $\mathbf{v} - \mathbf{w}$ has, by the cosine rule,
$$\|\mathbf{v} - \mathbf{w}\|^2 = \|\mathbf{v}\|^2 + \|\mathbf{w}\|^2 - 2\|\mathbf{v}\|\|\mathbf{w}\|\cos\theta.$$
Expanding the left side using linearity, $(\mathbf{v} - \mathbf{w})\cdot(\mathbf{v} - \mathbf{w}) = \mathbf{v}\cdot\mathbf{v} - 2\,\mathbf{v}\cdot\mathbf{w} + \mathbf{w}\cdot\mathbf{w}$. Comparing the two expressions gives $\mathbf{v}\cdot\mathbf{w} = \|\mathbf{v}\|\|\mathbf{w}\|\cos\theta$.

In $\mathbb{R}^n$ for $n > 3$ there is no picture to appeal to, so we turn the formula round and **define** the angle by
$$\cos\theta = \frac{\mathbf{v}\cdot\mathbf{w}}{\|\mathbf{v}\|\|\mathbf{w}\|}.$$
For $\mathbf{u}$ and $\mathbf{v}$ above, $\cos\theta = 4/9$ and $\theta \approx 63.6^\circ$. Two vectors are **perpendicular** (orthogonal) exactly when $\mathbf{v}\cdot\mathbf{w} = 0$.

But this definition is only legitimate if the right-hand side always lies between $-1$ and $1$. That is a theorem, and a famous one.

**Theorem (Cauchy–Schwarz inequality).** For all $\mathbf{v}, \mathbf{w} \in \mathbb{R}^n$, $|\mathbf{v}\cdot\mathbf{w}| \le \|\mathbf{v}\|\|\mathbf{w}\|$, with equality if and only if one vector is a scalar multiple of the other.

*Proof.* If $\mathbf{w} = \mathbf{0}$ both sides are 0 and $\mathbf{w} = 0\mathbf{v}$, so assume $\mathbf{w} \ne \mathbf{0}$. For every real $t$, the vector $\mathbf{v} - t\mathbf{w}$ has non-negative squared length:
$$0 \le \|\mathbf{v} - t\mathbf{w}\|^2 = \|\mathbf{v}\|^2 - 2t\,(\mathbf{v}\cdot\mathbf{w}) + t^2\|\mathbf{w}\|^2.$$
This is a quadratic in $t$ with positive leading coefficient that is never negative, so it has at most one real root, and its discriminant is at most zero:
$$4(\mathbf{v}\cdot\mathbf{w})^2 - 4\|\mathbf{v}\|^2\|\mathbf{w}\|^2 \le 0.$$
Rearranging and taking square roots gives the inequality. Equality holds exactly when the discriminant is zero, that is, when the quadratic has a (double) root $t_0$, which means $\|\mathbf{v} - t_0\mathbf{w}\| = 0$, so $\mathbf{v} = t_0\mathbf{w}$. Conversely if $\mathbf{v} = t_0 \mathbf{w}$ then both sides equal $|t_0|\,\|\mathbf{w}\|^2$. $\blacksquare$

A second proof, which explains *why* the inequality is true, chooses the best $t$. The quadratic is smallest at $t = (\mathbf{v}\cdot\mathbf{w})/\|\mathbf{w}\|^2$, which makes $t\mathbf{w}$ the **projection** of $\mathbf{v}$ onto the line through $\mathbf{w}$. Substituting this $t$ gives $\|\mathbf{v} - t\mathbf{w}\|^2 = \|\mathbf{v}\|^2 - (\mathbf{v}\cdot\mathbf{w})^2/\|\mathbf{w}\|^2 \ge 0$, which is the inequality again. So Cauchy–Schwarz says: the projection of $\mathbf{v}$ onto a line is never longer than $\mathbf{v}$ itself. The leftover piece $\mathbf{v} - t\mathbf{w}$ is perpendicular to $\mathbf{w}$, an idea that becomes the whole of the later lesson on least squares.

**Theorem (triangle inequality).** $\|\mathbf{v} + \mathbf{w}\| \le \|\mathbf{v}\| + \|\mathbf{w}\|$.

*Proof.* Both sides are non-negative, so it suffices to compare squares:
$$\|\mathbf{v} + \mathbf{w}\|^2 = \|\mathbf{v}\|^2 + 2\,\mathbf{v}\cdot\mathbf{w} + \|\mathbf{w}\|^2 \le \|\mathbf{v}\|^2 + 2\|\mathbf{v}\|\|\mathbf{w}\| + \|\mathbf{w}\|^2 = (\|\mathbf{v}\| + \|\mathbf{w}\|)^2,$$
using Cauchy–Schwarz in the middle. $\blacksquare$

In computing, the cosine $\mathbf{v}\cdot\mathbf{w}/(\|\mathbf{v}\|\|\mathbf{w}\|)$ is called **cosine similarity**, and it is how search engines compare documents and how language models compare word embeddings: two documents are "similar" when their word-count vectors point in nearly the same direction, regardless of length.

Pause and predict: can the dot product of two non-zero vectors be zero? Can $\|\mathbf{v} + \mathbf{w}\| = \|\mathbf{v}\| + \|\mathbf{w}\|$ when $\mathbf{v}$ and $\mathbf{w}$ point in opposite directions?

# Three pictures of a linear system
Take the system
$$\begin{aligned} x + 2y &= 5 \\ 2x - y &= 0. \end{aligned}$$
Strang insists, from the first lecture of 18.06, that you see it three ways.

**The row picture.** Each equation is a line in the $xy$-plane. The solution is the point where the lines meet. Here $x + 2y = 5$ and $y = 2x$ meet at $(1, 2)$. With three unknowns each equation is a plane in $\mathbb{R}^3$, two planes meet in a line, and a third plane cuts that line at a point. With $n$ unknowns each equation is a "hyperplane" in $\mathbb{R}^n$ and we can no longer draw it.

::: viz plot x=-4:4 y=-3:6 | The row picture. The fixed line is x + 2y = 5; the other is a·x − y = c, starting as 2x − y = 0, and they cross at (1, 2). Drag a to −0.5: the lines become parallel and there is no solution. Then drag c to −2.5: the lines coincide and every point on them is a solution. Those are the only two ways a 2 × 2 system can fail.
y = (5 - x)/2
y = a*x - c
param a = 2 [-3, 2]
param c = 0 [-3, 2]
:::

**The column picture.** Read the same system as a statement about the columns:
$$x \begin{pmatrix} 1 \\ 2 \end{pmatrix} + y \begin{pmatrix} 2 \\ -1 \end{pmatrix} = \begin{pmatrix} 5 \\ 0 \end{pmatrix}.$$
Now the question is: **which linear combination of the column vectors produces the right-hand side?** The answer $x = 1$, $y = 2$ says one copy of the first column plus two copies of the second: $(1, 2) + (4, -2) = (5, 0)$. In this picture we never draw lines at all. We draw two arrows from the origin and ask how much of each to use.

The column picture is the one that generalises. "Can $A\mathbf{x} = \mathbf{b}$ be solved?" becomes "is $\mathbf{b}$ a linear combination of the columns of $A$?", and for a $3 \times 3$ system with independent columns the answer is yes for *every* $\mathbf{b}$, because three independent arrows in $\mathbb{R}^3$ combine to reach everything. When the columns are dependent, say all three lie in one plane, the combinations fill only that plane, and $A\mathbf{x} = \mathbf{b}$ has a solution only for $\mathbf{b}$ in that plane. This is exactly the "column space" of the next lesson.

**The matrix form.** Collect the coefficients into a matrix and write
$$A\mathbf{x} = \mathbf{b}, \qquad A = \begin{pmatrix} 1 & 2 \\ 2 & -1 \end{pmatrix}, \quad \mathbf{x} = \begin{pmatrix} x \\ y \end{pmatrix}, \quad \mathbf{b} = \begin{pmatrix} 5 \\ 0 \end{pmatrix}.$$
This needs a definition of a matrix times a vector, and there are two, which agree.

- **By rows:** the $i$th entry of $A\mathbf{x}$ is the dot product of row $i$ of $A$ with $\mathbf{x}$. This is the row picture: each entry is one equation's left-hand side.
- **By columns:** $A\mathbf{x}$ is the linear combination of the columns of $A$ with coefficients $x_1, \ldots, x_n$: $A\mathbf{x} = x_1 \mathbf{a}_1 + \cdots + x_n \mathbf{a}_n$. This is the column picture.

They agree because both give $\sum_j a_{ij}x_j$ in position $i$: the row view sums along row $i$, the column view collects the $i$th entries of the scaled columns. Strang's advice is to think by columns: it is the view that explains what a matrix *does*.

**A matrix is a map.** The function $\mathbf{x} \mapsto A\mathbf{x}$ is **linear**: $A(c\mathbf{x} + d\mathbf{y}) = cA\mathbf{x} + dA\mathbf{y}$. It sends the first standard basis vector $\mathbf{e}_1 = (1, 0)$ to the first column of $A$, and $\mathbf{e}_2 = (0, 1)$ to the second column. Because every $\mathbf{x}$ is $x\mathbf{e}_1 + y\mathbf{e}_2$, knowing where the two basis vectors go tells you where everything goes: the grid of the plane is carried to a grid of parallelograms spanned by the columns. This is the view developed in 3Blue1Brown's *Essence of Linear Algebra*, chapter 3, and it is the right picture to hold while reading the rest of the lesson.

::: viz matrix a=1 b=2 c=2 d=-1 | The column picture as a map. The arrows are the columns (1, 2) and (2, −1): the images of the two unit vectors. Solving Ax = (5, 0) means finding the grid point of the new grid at (5, 0): one step along the first arrow and two along the second. Now drag b to 1.5 and d to 3, so the second column is 1.5 times the first. The whole plane collapses onto a line, det becomes 0, and Ax = b can be solved only when b lies on that line.
:::

**Singular systems in all three pictures.** A square system is **singular** when it does not have exactly one solution. In the row picture, the lines (or planes) are parallel or meet in more than a point. In the column picture, the columns are dependent, so their combinations do not fill the space. In the matrix picture, as we shall see, elimination produces a zero pivot that no row exchange can fix, and $A$ has no inverse. These are three descriptions of the same event, and seeing them as one is the first structural fact of linear algebra.

For $3 \times 3$ systems there are more ways to fail in the row picture: three planes can be parallel in pairs; two can be parallel; or the three can meet pairwise in three parallel lines, like the faces of a triangular prism, with no common point. In the column picture all of these are the single statement "the three columns lie in a plane".

# Matrix multiplication four ways
To multiply $A$ ($m \times n$) by $B$ ($n \times p$) the inner sizes must agree, and the result $AB$ is $m \times p$. There are four ways to see the product, and each is useful.

1. **Entry by entry.** $(AB)_{ij} = \sum_{k=1}^n a_{ik}b_{kj}$, the dot product of row $i$ of $A$ with column $j$ of $B$.
2. **Column by column.** Column $j$ of $AB$ is $A$ times column $j$ of $B$. So every column of $AB$ is a combination of the columns of $A$.
3. **Row by row.** Row $i$ of $AB$ is row $i$ of $A$ times $B$. So every row of $AB$ is a combination of the rows of $B$.
4. **Columns times rows.** $AB = \sum_{k=1}^n (\text{column } k \text{ of } A)(\text{row } k \text{ of } B)$, a sum of $n$ matrices, each of which is an $m \times p$ "outer product" of rank one.

All four compute the same numbers: each is a different grouping of the same $mnp$ products $a_{ik}b_{kj}$. Way 4 deserves a moment. Column $k$ of $A$ times row $k$ of $B$ is the $m \times p$ matrix whose $(i, j)$ entry is $a_{ik}b_{kj}$. Summing over $k$ gives $\sum_k a_{ik} b_{kj}$, which is way 1. This view is the one behind the singular value decomposition and behind block multiplication in high-performance libraries.

For example, with
$$P = \begin{pmatrix} 1 & 2 & 0 \\ 3 & -1 & 4 \end{pmatrix}, \quad Q = \begin{pmatrix} 2 & 1 & 0 \\ 0 & 3 & 1 \\ 1 & -2 & 5 \end{pmatrix}, \qquad PQ = \begin{pmatrix} 2 & 7 & 2 \\ 10 & -8 & 19 \end{pmatrix}.$$
Check the $(2, 3)$ entry by way 1: row 2 of $P$ is $(3, -1, 4)$, column 3 of $Q$ is $(0, 1, 5)$, and $0 - 1 + 20 = 19$. Check column 1 by way 2: $P(2, 0, 1) = 2(1, 3) + 0(2, -1) + 1(0, 4) = (2, 10)$.

**The laws.** Matrix multiplication is **associative**, $(AB)C = A(BC)$, and **distributive**, $A(B + C) = AB + AC$. Associativity has a one-line conceptual proof: matrices represent linear maps, $AB$ represents "do $B$, then do $A$", and composition of functions is associative. It also has a direct proof by entries: both sides have $(i, j)$ entry $\sum_k\sum_l a_{ik}b_{kl}c_{lj}$, because finite sums may be reordered.

But multiplication is **not commutative**. In general $AB \ne BA$, even when both are defined and the same size:
$$\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 3 & 1 \end{pmatrix} = \begin{pmatrix} 7 & 2 \\ 3 & 1 \end{pmatrix}, \qquad \begin{pmatrix} 1 & 0 \\ 3 & 1 \end{pmatrix}\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 2 \\ 3 & 7 \end{pmatrix}.$$
Geometrically, a shear followed by a different shear is not the same as the reverse order. Most algebraic slips in linear algebra come from silently commuting two matrices, for instance writing $(A + B)^2 = A^2 + 2AB + B^2$, which is true only when $AB = BA$.

**Why associativity matters for computers.** Associativity says the *answer* does not depend on the bracketing, but the *cost* does. Multiplying an $m \times n$ matrix by an $n \times p$ matrix the usual way takes $mnp$ multiplications. For $A$ of size $1000 \times 1000$, $B$ of size $1000 \times 1000$ and a vector $\mathbf{x}$, computing $(AB)\mathbf{x}$ costs $10^9 + 10^6$ multiplications, while $A(B\mathbf{x})$ costs $10^6 + 10^6$. Choosing the cheapest bracketing for a chain of matrices is the classic dynamic programming problem *matrix chain multiplication*, which you will meet in the algorithms unit.

Pause and predict: if $A$ is $3 \times 2$ and $B$ is $2 \times 3$, what sizes are $AB$ and $BA$? Could they possibly be equal?

# Gaussian elimination
Elimination is the systematic version of the method you learnt at school: subtract multiples of one equation from others to remove unknowns, until the system is triangular, then solve from the bottom up. What university courses add is precision about what can go wrong and a matrix description of every step.

Take the system
$$\begin{aligned} 2x + y + z &= 3 \\ 4x + y + 5z &= 13 \\ -2x + 2y + z &= -2. \end{aligned}$$

**Step 1: clear column 1 below the first pivot.** The **pivot** is the first non-zero entry in the row that does the eliminating; here it is the 2 in the top left. To remove $4x$ from equation 2, subtract $\ell_{21} = 4/2 = 2$ times equation 1. To remove $-2x$ from equation 3, subtract $\ell_{31} = -2/2 = -1$ times equation 1 (that is, add equation 1). The numbers $\ell_{ij}$ are the **multipliers**: $\ell_{ij}$ = (entry to eliminate) / (pivot).

**Step 2: clear column 2 below the second pivot.** The system is now
$$\begin{aligned} 2x + y + z &= 3 \\ -y + 3z &= 7 \\ 3y + 2z &= 1. \end{aligned}$$
The second pivot is $-1$. Subtract $\ell_{32} = 3/(-1) = -3$ times the new equation 2 from equation 3, that is, add 3 times it: $11z = 22$.

**Step 3: back substitution.** The triangular system is
$$\begin{aligned} 2x + y + z &= 3 \\ -y + 3z &= 7 \\ 11z &= 22, \end{aligned}$$
with pivots $2, -1, 11$ on the diagonal. From the bottom: $z = 2$; then $-y + 6 = 7$, so $y = -1$; then $2x - 1 + 2 = 3$, so $x = 1$. Check in the original equations: $2 - 1 + 2 = 3$, $4 - 1 + 10 = 13$, $-2 - 2 + 2 = -2$. Always check.

It is cleaner to work on the **augmented matrix** $[A \mid \mathbf{b}]$, carrying the right-hand side along as an extra column, so that the unknowns never have to be written.

::: viz steps | Elimination on the augmented matrix [A | b], one step at a time. At each step, say the multiplier before you press Next: it is the entry you are about to remove divided by the pivot above it.
$$\left(\begin{array}{ccc|c} 2 & 1 & 1 & 3 \\ 4 & 1 & 5 & 13 \\ -2 & 2 & 1 & -2 \end{array}\right)$$
The first pivot is $2$. Multipliers: $\ell_{21} = 4/2 = 2$ and $\ell_{31} = -2/2 = -1$.
--- step
$$\left(\begin{array}{ccc|c} 2 & 1 & 1 & 3 \\ 0 & -1 & 3 & 7 \\ -2 & 2 & 1 & -2 \end{array}\right)$$
Row 2 minus $2 \times$ row 1. The entry 4 has become 0, and the right-hand side $13 - 2 \times 3 = 7$.
--- step
$$\left(\begin{array}{ccc|c} 2 & 1 & 1 & 3 \\ 0 & -1 & 3 & 7 \\ 0 & 3 & 2 & 1 \end{array}\right)$$
Row 3 minus $(-1) \times$ row 1, that is, row 3 plus row 1. Column 1 is now clear below the pivot.
--- step
$$\left(\begin{array}{ccc|c} 2 & 1 & 1 & 3 \\ 0 & -1 & 3 & 7 \\ 0 & 0 & 11 & 22 \end{array}\right)$$
The second pivot is $-1$, so $\ell_{32} = 3/(-1) = -3$. Row 3 minus $(-3) \times$ row 2. The pivots are $2, -1, 11$: none is zero, so the system is non-singular.
--- step
Back substitution: $11z = 22$ gives $z = 2$. Then $-y + 3(2) = 7$ gives $y = -1$. Then $2x + (-1) + 2 = 3$ gives $x = 1$. The product of the pivots, $2 \times (-1) \times 11 = -22$, is the determinant of $A$: a fact proved in the determinants lesson.
:::

**When elimination breaks down.** A zero can appear in a pivot position. There are two cases, and telling them apart is a favourite examination question.

- **Temporary breakdown.** There is a zero in the pivot position but a non-zero entry below it in the same column. Exchange the two rows and carry on. For example, after step 1 a system might read $0y + 3z = 7$ in row 2 and $3y + 2z = 1$ in row 3; swapping rows 2 and 3 gives the pivot 3. Nothing is lost: the solution is unchanged because the equations are the same, merely listed in a different order.
- **Permanent breakdown.** The pivot position and every entry below it are zero. No exchange helps. The matrix is **singular**: it has fewer than $n$ pivots. The last equation then reads $0 = d$. If $d \ne 0$ there is **no solution**; if $d = 0$ there are **infinitely many** solutions, because one unknown is free.

These are the only possibilities for a square system: exactly one solution (when there are $n$ pivots), none, or infinitely many. "Exactly two solutions" is impossible, and here is the reason. If $A\mathbf{x} = \mathbf{b}$ and $A\mathbf{y} = \mathbf{b}$ with $\mathbf{x} \ne \mathbf{y}$, then for every real $t$,
$$A(\mathbf{x} + t(\mathbf{y} - \mathbf{x})) = A\mathbf{x} + t(A\mathbf{y} - A\mathbf{x}) = \mathbf{b} + t(\mathbf{b} - \mathbf{b}) = \mathbf{b},$$
so the whole line through $\mathbf{x}$ and $\mathbf{y}$ consists of solutions. Two solutions force infinitely many.

**Why elimination does not change the solutions.** Each step replaces an equation by itself minus a multiple of another. Any solution of the old system satisfies the new one (a combination of true equations is true), and the step can be undone by *adding* the multiple back, so any solution of the new system satisfies the old. The two systems are equivalent. The same is true of exchanging two rows and of multiplying a row by a non-zero number. These are the three **elementary row operations**, and they never change the solution set.

Pause and predict: in the $3 \times 3$ system $x + y + z = 1$, $x + 2y + 3z = 2$, $x + 3y + cz = 3$, which value of $c$ makes the third pivot zero? (The answer is in Worked example 4.)

# Elimination matrices and A = LU
Every elimination step is a matrix multiplication. This is the idea that turns a hand method into a theory.

**Elimination matrices.** To subtract $\ell$ times row $j$ from row $i$, multiply on the left by the **elimination matrix** $E_{ij}$: the identity with $-\ell$ in position $(i, j)$. For the example above,
$$E_{21} = \begin{pmatrix} 1 & 0 & 0 \\ -2 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}, \quad E_{31} = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 1 & 0 & 1 \end{pmatrix}, \quad E_{32} = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 3 & 1 \end{pmatrix}.$$
Why does $E_{21}A$ subtract twice row 1 from row 2? By the row view of multiplication, row 2 of $E_{21}A$ is (row 2 of $E_{21}$) times $A$, which is $-2(\text{row 1 of } A) + 1(\text{row 2 of } A)$. The other rows of $E_{21}$ are rows of the identity, so they copy rows of $A$ unchanged.

The whole of forward elimination is then
$$E_{32}E_{31}E_{21}A = U = \begin{pmatrix} 2 & 1 & 1 \\ 0 & -1 & 3 \\ 0 & 0 & 11 \end{pmatrix},$$
an **upper triangular** matrix with the pivots on its diagonal.

**Inverting the steps.** The inverse of "subtract $\ell$ times row $j$ from row $i$" is "add $\ell$ times row $j$ to row $i$", so $E_{ij}^{-1}$ is the identity with $+\ell$ in position $(i, j)$. Multiplying the elimination equation on the left by the inverses in reverse order gives
$$A = E_{21}^{-1}E_{31}^{-1}E_{32}^{-1}U = LU.$$

**The remarkable fact.** The matrix $L = E_{21}^{-1}E_{31}^{-1}E_{32}^{-1}$ is lower triangular with 1s on the diagonal, and its below-diagonal entries are **exactly the multipliers**, each in its own position, with no arithmetic at all:
$$L = \begin{pmatrix} 1 & 0 & 0 \\ \ell_{21} & 1 & 0 \\ \ell_{31} & \ell_{32} & 1 \end{pmatrix} = \begin{pmatrix} 1 & 0 & 0 \\ 2 & 1 & 0 \\ -1 & -3 & 1 \end{pmatrix}.$$
Compare the forward product $E = E_{32}E_{31}E_{21}$, which is
$$E = \begin{pmatrix} 1 & 0 & 0 \\ -2 & 1 & 0 \\ -5 & 3 & 1 \end{pmatrix}.$$
The entry $-5$ in the corner is not a multiplier. It appears because $E_{32}$ acts on a row 2 that $E_{21}$ has already changed: subtracting $-3$ times the *new* row 2 from row 3 also subtracts $(-3)(-2) = 6$ times the *original* row 1, on top of the $+1$ from $E_{31}$, giving $1 - 6 = -5$. The product in the other order, $L$, has no such interaction.

Here is the proof that $L$ is clean, which is worth understanding because it explains the whole factorisation. Write the rows of $U$ as $\mathbf{u}_1, \mathbf{u}_2, \mathbf{u}_3$. Elimination computes each row of $U$ as the corresponding row of $A$ minus multiples of *earlier rows of $U$*:
$$\mathbf{u}_1 = \mathbf{a}_1, \qquad \mathbf{u}_2 = \mathbf{a}_2 - \ell_{21}\mathbf{u}_1, \qquad \mathbf{u}_3 = \mathbf{a}_3 - \ell_{31}\mathbf{u}_1 - \ell_{32}\mathbf{u}_2.$$
This is true because when row 3 is changed at step 2, it is row 2 *of the partly eliminated matrix*, which is $\mathbf{u}_2$, that is subtracted. Now rearrange each line to express the rows of $A$:
$$\mathbf{a}_1 = \mathbf{u}_1, \qquad \mathbf{a}_2 = \ell_{21}\mathbf{u}_1 + \mathbf{u}_2, \qquad \mathbf{a}_3 = \ell_{31}\mathbf{u}_1 + \ell_{32}\mathbf{u}_2 + \mathbf{u}_3.$$
By the row view of multiplication, these three equations say precisely $A = LU$ with the $L$ above. The argument works for any $n$. $\blacksquare$

**Why the factorisation is worth having.** Solving $A\mathbf{x} = \mathbf{b}$ becomes two triangular solves:
$$L\mathbf{c} = \mathbf{b} \ \text{(forward substitution)}, \qquad U\mathbf{x} = \mathbf{c} \ \text{(back substitution)}.$$
For our example, $L\mathbf{c} = (3, 13, -2)$ gives $c_1 = 3$, $c_2 = 13 - 2(3) = 7$, $c_3 = -2 + 3 + 3(7) = 22$, which is exactly the right-hand side that elimination produced. Factorising costs about $n^3/3$ operations, but each triangular solve costs only about $n^2/2$. So when the same $A$ must be solved against many right-hand sides (a circuit with many input signals, a simulation with many time steps), you factorise once and reuse $L$ and $U$. This is what library functions such as SciPy's `lu_factor` and `lu_solve` do.

**Splitting out the pivots: $A = LDU$.** Dividing each row of $U$ by its pivot writes $U = DU'$ with $D$ the diagonal matrix of pivots and $U'$ upper triangular with 1s on its diagonal. For a **symmetric** matrix ($A^T = A$) something lovely happens: $U' = L^T$, so $A = LDL^T$. For instance
$$\begin{pmatrix} 1 & 2 & 3 \\ 2 & 5 & 8 \\ 3 & 8 & 14 \end{pmatrix} = \begin{pmatrix} 1 & 0 & 0 \\ 2 & 1 & 0 \\ 3 & 2 & 1 \end{pmatrix}\begin{pmatrix} 1 & 2 & 3 \\ 0 & 1 & 2 \\ 0 & 0 & 1 \end{pmatrix},$$
where the pivots are all 1, so $D = I$ and $U = L^T$. Symmetric elimination does half the work, and when the pivots are positive it leads to the Cholesky factorisation used throughout statistics and machine learning.

**Row exchanges: $PA = LU$.** If elimination needs row exchanges, do them all first (in principle): there is a **permutation matrix** $P$ such that $PA$ needs no exchanges, and then $PA = LU$. Every invertible matrix has such a factorisation. Library routines always return $P$ as well as $L$ and $U$.

# Inverse matrices
**Definition.** A square matrix $A$ is **invertible** if there is a matrix $A^{-1}$ with $A^{-1}A = I$ and $AA^{-1} = I$.

**Uniqueness.** If $B$ and $C$ are both inverses of $A$, then $B = BI = B(AC) = (BA)C = IC = C$. So "the" inverse makes sense. The proof uses associativity, a left inverse and a right inverse, and shows more: *any* left inverse equals *any* right inverse. (For square matrices a one-sided inverse is automatically two-sided: that is the stretch problem.)

**When does an inverse exist?** The following are equivalent for an $n \times n$ matrix $A$, and the next lessons will lengthen the list.

1. $A$ is invertible.
2. Elimination (with row exchanges allowed) produces $n$ non-zero pivots.
3. $A\mathbf{x} = \mathbf{0}$ has only the solution $\mathbf{x} = \mathbf{0}$.
4. $A\mathbf{x} = \mathbf{b}$ has exactly one solution for every $\mathbf{b}$.
5. The columns of $A$ are independent (no column is a combination of the others).
6. $\det A \ne 0$.

One implication is worth proving now, because the proof shows the style. **Claim:** if $A\mathbf{x} = \mathbf{0}$ for some $\mathbf{x} \ne \mathbf{0}$, then $A$ is not invertible. *Proof by contradiction.* Suppose $A^{-1}$ exists. Then $\mathbf{x} = I\mathbf{x} = A^{-1}A\mathbf{x} = A^{-1}\mathbf{0} = \mathbf{0}$, contradicting $\mathbf{x} \ne \mathbf{0}$. $\blacksquare$ In the column picture, $A\mathbf{x} = \mathbf{0}$ with $\mathbf{x} \ne \mathbf{0}$ says some combination of the columns is zero: the columns are dependent, and the map $\mathbf{x} \mapsto A\mathbf{x}$ squashes the non-zero vector $\mathbf{x}$ to $\mathbf{0}$. A map that sends two different inputs ($\mathbf{x}$ and $\mathbf{0}$) to the same output cannot be undone.

**The $2 \times 2$ formula.**
$$\begin{pmatrix} a & b \\ c & d \end{pmatrix}^{-1} = \frac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}, \qquad ad - bc \ne 0.$$
Check by multiplying: the product is $\frac{1}{ad - bc}\begin{pmatrix} ad - bc & 0 \\ 0 & ad - bc\end{pmatrix} = I$. For example $\begin{pmatrix} 3 & 5 \\ 1 & 2 \end{pmatrix}^{-1} = \begin{pmatrix} 2 & -5 \\ -1 & 3 \end{pmatrix}$, since $ad - bc = 1$.

**The product rule.** If $A$ and $B$ are invertible and the same size, then $AB$ is invertible and
$$(AB)^{-1} = B^{-1}A^{-1}.$$
*Proof.* $(AB)(B^{-1}A^{-1}) = A(BB^{-1})A^{-1} = AIA^{-1} = AA^{-1} = I$, and similarly $(B^{-1}A^{-1})(AB) = I$. $\blacksquare$ The order reverses for the same reason that taking off your shoes and socks reverses the order in which you put them on. This rule is why $L = E_{21}^{-1}E_{31}^{-1}E_{32}^{-1}$ has its factors in the opposite order from $E = E_{32}E_{31}E_{21}$.

**Gauss–Jordan elimination.** To find $A^{-1}$, solve $A\mathbf{x}_j = \mathbf{e}_j$ for each column $\mathbf{e}_j$ of the identity, all at once. Form the $n \times 2n$ matrix $[A \mid I]$ and apply row operations until the left half is $I$. The right half is then $A^{-1}$.

*Why it works.* The row operations amount to multiplying on the left by some product of elimination, exchange and scaling matrices, call it $M$. The left half becomes $MA = I$, so $M$ is a left inverse of $A$; the right half becomes $MI = M$. So the right half is the matrix $M$ with $MA = I$, which is $A^{-1}$.

Gauss–Jordan goes further than Gaussian elimination in two ways: it eliminates **above** the pivots as well as below, and it **divides** each row by its pivot to make the pivots 1. Worked example 3 carries it out in full.

**Do not compute inverses to solve systems.** On paper $\mathbf{x} = A^{-1}\mathbf{b}$ is a perfectly good formula. On a computer, forming $A^{-1}$ costs about $n^3$ operations, three times as many as the $n^3/3$ for the factorisation, and it is less accurate. Numerical analysts are blunt about this: if you see `inv(A) @ b` in code, replace it with `solve(A, b)`.

Pause and predict: is the sum of two invertible matrices always invertible? (Try $I$ and $-I$.)

# Transposes, symmetric matrices and permutations
**Transpose.** The transpose $A^T$ has the rows of $A$ as its columns: $(A^T)_{ij} = a_{ji}$. An $m \times n$ matrix has an $n \times m$ transpose. The dot product is a special case of matrix multiplication: $\mathbf{v}\cdot\mathbf{w} = \mathbf{v}^T\mathbf{w}$, a $1 \times n$ times $n \times 1$ product.

**Rules.** $(A + B)^T = A^T + B^T$, and
$$(AB)^T = B^TA^T, \qquad (A^{-1})^T = (A^T)^{-1}.$$
*Proof of the first.* The $(i, j)$ entry of $(AB)^T$ is the $(j, i)$ entry of $AB$, which is $\sum_k a_{jk}b_{ki}$. The $(i, j)$ entry of $B^TA^T$ is $\sum_k (B^T)_{ik}(A^T)_{kj} = \sum_k b_{ki}a_{jk}$. These are equal. $\blacksquare$ *Proof of the second.* Transpose $AA^{-1} = I$ using the first rule: $(A^{-1})^TA^T = I^T = I$. So $(A^{-1})^T$ is a left inverse of $A^T$, and by the same argument applied to $A^{-1}A = I$ it is a right inverse too. $\blacksquare$

A more conceptual description of the transpose, which becomes important later: $A^T$ is the unique matrix with
$$(A\mathbf{x})\cdot\mathbf{y} = \mathbf{x}\cdot(A^T\mathbf{y}) \quad \text{for all } \mathbf{x}, \mathbf{y},$$
because both sides equal $\mathbf{x}^TA^T\mathbf{y}$. The transpose moves a matrix from one side of a dot product to the other.

**Symmetric matrices.** $S$ is symmetric when $S^T = S$. For *any* matrix $R$ (any shape), $R^TR$ is square and symmetric, because $(R^TR)^T = R^T(R^T)^T = R^TR$. The same holds for $RR^T$. These products are everywhere: $R^TR$ is the matrix in the normal equations of least squares, and its entries are the dot products of the columns of $R$ with each other (a "Gram matrix"). Symmetric matrices have the best properties in the subject: real eigenvalues, perpendicular eigenvectors, and the $LDL^T$ factorisation above.

**Permutation matrices.** A permutation matrix $P$ is the identity with its rows reordered. Multiplying $PA$ reorders the rows of $A$ in the same way. For $n \times n$ there are $n!$ permutation matrices (one for each ordering of the rows), so 6 when $n = 3$ and 24 when $n = 4$. They are closed under multiplication and inverses: the product of two reorderings is a reordering, and so is undoing one. Most usefully,
$$P^{-1} = P^T.$$
*Proof.* The $(i, j)$ entry of $PP^T$ is the dot product of rows $i$ and $j$ of $P$. Each row of $P$ is a different standard basis vector, so this dot product is 1 when $i = j$ and 0 otherwise. Hence $PP^T = I$. $\blacksquare$ A matrix with $Q^{-1} = Q^T$ is called **orthogonal**; permutations are the simplest examples, and rotations are the next.

# Elimination on a computer
**Counting the cost.** Count one "operation" as one multiplication followed by one subtraction, the inner step $a_{ij} \leftarrow a_{ij} - \ell_{ik}a_{kj}$. When the remaining unfinished matrix is $k \times k$, clearing its first column changes $k - 1$ rows, and in each row $k$ entries are touched (the eliminated entry and the $k - 1$ to its right; counting the eliminated one as the computation of the multiplier). That is $k(k - 1)$ operations. Summing over $k = 1, \ldots, n$:
$$\sum_{k=1}^n k(k - 1) = \sum_{k=1}^n k^2 - \sum_{k=1}^n k = \frac{n(n+1)(2n+1)}{6} - \frac{n(n+1)}{2} = \frac{n^3 - n}{3}.$$
For $n = 3$ this is 8 and for $n = 1000$ it is $333\,333\,000$, close to $n^3/3$. The right-hand side and back substitution cost about $n^2$ more, which is negligible for large $n$. Two consequences matter in practice. Doubling $n$ multiplies the time by about 8. And a dense system with $n = 10^5$ unknowns, about $3.3 \times 10^{14}$ operations, takes minutes on a modern machine, while $n = 10^7$ would take decades. Real large systems (finite element models, web graphs) are **sparse**, mostly zeros, and specialised methods exploit that.

**Why pivoting is needed.** In exact arithmetic any non-zero pivot will do. In floating-point arithmetic a *small* pivot is a disaster. Consider
$$\begin{pmatrix} 10^{-20} & 1 \\ 1 & 1 \end{pmatrix}\begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} 1 \\ 2 \end{pmatrix},$$
whose exact solution is extremely close to $x = y = 1$. Eliminating with the pivot $10^{-20}$ gives the multiplier $10^{20}$, and the second row becomes $(1 - 10^{20})y = 2 - 10^{20}$. In double precision, which holds about 16 significant figures, both $1 - 10^{20}$ and $2 - 10^{20}$ round to $-10^{20}$, so $y = 1$ exactly. Back substitution then gives $10^{-20}x = 1 - y = 0$, so $x = 0$. The computed answer $(0, 1)$ is completely wrong in its first component. Running this in Python confirms it.

**Partial pivoting** fixes this: at each step, exchange rows so that the pivot is the entry of largest absolute value in its column (on or below the diagonal). Here that swaps the two rows, the pivot becomes 1, the multiplier is $10^{-20}$, and the answer is correct to full precision. With partial pivoting every multiplier satisfies $|\ell_{ij}| \le 1$, which stops errors from being amplified at each step. It is what every standard library (LAPACK, and therefore NumPy and MATLAB) does by default. The floating-point background is in the lesson *Numerical methods and floating point*.

Here is a complete implementation of $PA = LU$ with partial pivoting and the two triangular solves. It is written for clarity, not speed: in practice use `numpy.linalg.solve` or `scipy.linalg.lu_factor`, which call LAPACK.

```python
import numpy as np

def lu_partial_pivot(A):
    """Return P, L, U with P @ A = L @ U, using partial pivoting."""
    U = np.array(A, dtype=float)
    n = U.shape[0]
    L = np.eye(n)
    P = np.eye(n)
    for k in range(n - 1):
        p = k + np.argmax(np.abs(U[k:, k]))      # row of the largest candidate pivot
        if U[p, k] == 0:
            raise ValueError("matrix is singular")
        if p != k:                                # swap rows k and p in U, P and the
            U[[k, p], :] = U[[p, k], :]           # multipliers already stored in L
            P[[k, p], :] = P[[p, k], :]
            L[[k, p], :k] = L[[p, k], :k]
        for i in range(k + 1, n):
            L[i, k] = U[i, k] / U[k, k]           # the multiplier l_ik
            U[i, k:] -= L[i, k] * U[k, k:]        # row_i := row_i - l_ik * row_k
    return P, L, U

def solve(A, b):
    P, L, U = lu_partial_pivot(A)
    c = np.array(P @ b, dtype=float)
    n = len(c)
    for i in range(n):                            # forward substitution: L c = P b
        c[i] -= L[i, :i] @ c[:i]
    x = np.zeros(n)
    for i in reversed(range(n)):                  # back substitution: U x = c
        x[i] = (c[i] - U[i, i+1:] @ x[i+1:]) / U[i, i]
    return x

A = [[2, 1, 1], [4, 1, 5], [-2, 2, 1]]
b = [3, 13, -2]
P, L, U = lu_partial_pivot(A)
print(np.allclose(P @ A, L @ U))   # True
print(solve(A, b))                  # [ 1. -1.  2.]
print(solve([[1e-20, 1], [1, 1]], [1, 2]))  # [1. 1.]
```

Notice three details. When rows are swapped, the multipliers already stored in the first $k$ columns of $L$ are swapped too, so that the final $L$ matches $PA$ rather than $A$. The test `U[p, k] == 0` is the permanent breakdown: if even the largest candidate is zero, there is no pivot. And in floating point "zero" is rarely exactly zero, so real software reports a matrix as singular or *ill-conditioned* using a tolerance or a condition-number estimate rather than an exact test.

Pause and predict: on this $3 \times 3$ example, which row does partial pivoting choose as the first pivot row, and why does that change $P$?

# How elimination is examined
University examinations on this material (18.06 exam 1, Cambridge Part IA vectors and matrices questions, Math 51 midterms) use a small number of question types. Learn a method for each.

- **"Solve by elimination and give $L$ and $U$."** Write the augmented matrix. At each step, state the multiplier as entry over pivot. Record the multipliers as you go; they are $L$. Finish with back substitution and **substitute the answer back** into the original equations. Marks are given for the multipliers, the pivots and $U$, not just $\mathbf{x}$.
- **"For which values of the parameter is the system singular / does it have no solution / infinitely many?"** Eliminate symbolically. The pivot that depends on the parameter is the one to watch: it is zero exactly at the singular values. Then, at each singular value, look at the last row of the augmented matrix: $0 = 0$ means infinitely many solutions (describe them), $0 = d \ne 0$ means none.
- **"Find $A^{-1}$ by Gauss–Jordan."** Write $[A \mid I]$, eliminate down, then up, then divide by pivots. Check one column of $AA^{-1}$.
- **"Prove a rule."** For $(AB)^{-1}$, $(AB)^T$, $P^{-1} = P^T$ and similar: multiply out and use associativity or compare $(i, j)$ entries. State which definition you are using.
- **"True or false, with a reason."** For a false claim, give a $2 \times 2$ counterexample (non-commuting matrices, $I + (-I)$, a matrix with a zero pivot that is still invertible). For a true claim, give the one-line proof.
- **Interpretive questions.** "Describe the row and column pictures of this system" or "explain why there cannot be exactly two solutions". Answer in full sentences with the geometric picture and the algebraic reason.

Common traps are listed under Common mistakes below. The most expensive is arithmetic: one wrong multiplier ruins everything after it. The defence is to check $LU = A$ (or substitute $\mathbf{x}$ back) before moving on.

# Worked examples
::: example d1 | Lengths, angles and Cauchy–Schwarz
Let $\mathbf{u} = (1, 2, 3)$ and $\mathbf{w} = (4, -5, 6)$. (a) Find $\mathbf{u}\cdot\mathbf{w}$, $\|\mathbf{u}\|$ and $\|\mathbf{w}\|$. (b) Find the angle between them to the nearest degree. (c) Verify the Cauchy–Schwarz inequality for this pair, and find a non-zero vector perpendicular to both $\mathbf{u}$ and $(1, 0, 0)$.
--- solution
(a) $\mathbf{u}\cdot\mathbf{w} = 4 - 10 + 18 = 12$. $\|\mathbf{u}\| = \sqrt{1 + 4 + 9} = \sqrt{14}$ and $\|\mathbf{w}\| = \sqrt{16 + 25 + 36} = \sqrt{77}$.

(b) $\cos\theta = \dfrac{12}{\sqrt{14}\sqrt{77}} = \dfrac{12}{\sqrt{1078}} \approx \dfrac{12}{32.833} \approx 0.3655$, so $\theta \approx 68.6^\circ$, which is $69^\circ$ to the nearest degree.

(c) $|\mathbf{u}\cdot\mathbf{w}| = 12 \le \sqrt{1078} \approx 32.83 = \|\mathbf{u}\|\|\mathbf{w}\|$, as the inequality requires, and it is strict because $\mathbf{w}$ is not a multiple of $\mathbf{u}$ (the ratios $4/1$ and $-5/2$ differ).

For a vector $\mathbf{n} = (a, b, c)$ perpendicular to $(1, 0, 0)$ we need $a = 0$; perpendicular to $\mathbf{u}$ we need $a + 2b + 3c = 0$, so $2b + 3c = 0$. Take $b = 3$, $c = -2$: $\mathbf{n} = (0, 3, -2)$. Check: $\mathbf{n}\cdot\mathbf{u} = 0 + 6 - 6 = 0$ and $\mathbf{n}\cdot(1, 0, 0) = 0$.
:::

::: example d2 | Elimination, multipliers and A = LU
Factorise $A = \begin{pmatrix} 2 & 1 & 1 \\ 4 & 1 & 5 \\ -2 & 2 & 1 \end{pmatrix}$ as $LU$, write down $E = E_{32}E_{31}E_{21}$, and use the factorisation to solve $A\mathbf{x} = (5, 15, 3)$.
--- solution
**Elimination.** Pivot 1 is $2$. $\ell_{21} = 4/2 = 2$: row 2 becomes $(0, -1, 3)$. $\ell_{31} = -2/2 = -1$: row 3 becomes $(-2, 2, 1) + (2, 1, 1) = (0, 3, 2)$. Pivot 2 is $-1$. $\ell_{32} = 3/(-1) = -3$: row 3 becomes $(0, 3, 2) + 3(0, -1, 3) = (0, 0, 11)$.
$$U = \begin{pmatrix} 2 & 1 & 1 \\ 0 & -1 & 3 \\ 0 & 0 & 11 \end{pmatrix}, \qquad L = \begin{pmatrix} 1 & 0 & 0 \\ 2 & 1 & 0 \\ -1 & -3 & 1 \end{pmatrix}.$$
**Check $LU = A$.** Row 3 of $LU$ is $-1(2, 1, 1) - 3(0, -1, 3) + 1(0, 0, 11) = (-2, 2, 1)$. Rows 1 and 2 check the same way.

**The forward product.** $E = L^{-1}$. Computing $E_{32}E_{31}E_{21}$: the $(3, 1)$ entry is $-\ell_{31} + \ell_{32}\ell_{21}$, which is $1 + (-3)(2) = -5$, so
$$E = \begin{pmatrix} 1 & 0 & 0 \\ -2 & 1 & 0 \\ -5 & 3 & 1 \end{pmatrix}.$$
**Solve.** Forward substitution $L\mathbf{c} = (5, 15, 3)$, reading the rows of $L$: $c_1 = 5$; $2c_1 + c_2 = 15$ gives $c_2 = 5$; $-c_1 - 3c_2 + c_3 = 3$ gives $c_3 = 3 + c_1 + 3c_2 = 3 + 5 + 15 = 23$. (Watch the signs here: the multipliers in $L$ are negative, so they are *added* back.)

Back substitution $U\mathbf{x} = (5, 5, 23)$: $11z = 23$ gives $z = 23/11$. $-y + 3z = 5$ gives $y = 3z - 5 = 69/11 - 55/11 = 14/11$. $2x + y + z = 5$ gives $2x = 5 - 37/11 = 18/11$, so $x = 9/11$.

**Check** in the original second equation: $4(9/11) + 14/11 + 5(23/11) = (36 + 14 + 115)/11 = 165/11 = 15$. Correct.
:::

::: example d2 | An inverse by Gauss–Jordan
Find the inverse of $K = \begin{pmatrix} 2 & -1 & 0 \\ -1 & 2 & -1 \\ 0 & -1 & 2 \end{pmatrix}$ by Gauss–Jordan elimination. (This matrix, with 2 on the diagonal and $-1$ beside it, is the second-difference matrix that appears in every numerical method for differential equations.)
--- solution
Start with $[K \mid I]$:
$$\left(\begin{array}{ccc|ccc} 2 & -1 & 0 & 1 & 0 & 0 \\ -1 & 2 & -1 & 0 & 1 & 0 \\ 0 & -1 & 2 & 0 & 0 & 1 \end{array}\right).$$
**Down.** Row 2 plus $\tfrac12$ row 1 ($\ell_{21} = -\tfrac12$): $(0, \tfrac32, -1 \mid \tfrac12, 1, 0)$. Row 3 plus $\tfrac23$ row 2 ($\ell_{32} = -\tfrac23$): $(0, 0, \tfrac43 \mid \tfrac13, \tfrac23, 1)$. The pivots are $2, \tfrac32, \tfrac43$, whose product is $4 = \det K$.

**Up.** Clear above pivot 3: row 2 plus $\tfrac34$ row 3 gives $(0, \tfrac32, 0 \mid \tfrac34, \tfrac32, \tfrac34)$. Clear above pivot 2: row 1 plus $\tfrac23$ row 2 gives $(2, 0, 0 \mid \tfrac32, 1, \tfrac12)$.

**Divide by pivots.** Row 1 by 2, row 2 by $\tfrac32$, row 3 by $\tfrac43$:
$$K^{-1} = \begin{pmatrix} \tfrac34 & \tfrac12 & \tfrac14 \\ \tfrac12 & 1 & \tfrac12 \\ \tfrac14 & \tfrac12 & \tfrac34 \end{pmatrix} = \frac14\begin{pmatrix} 3 & 2 & 1 \\ 2 & 4 & 2 \\ 1 & 2 & 3 \end{pmatrix}.$$
**Check one column.** $K$ times the first column $(\tfrac34, \tfrac12, \tfrac14)$ is $(\tfrac32 - \tfrac12, -\tfrac34 + 1 - \tfrac14, -\tfrac12 + \tfrac12) = (1, 0, 0)$. Correct.

**Notice.** $K$ is symmetric and so is $K^{-1}$ (as it must be: $(K^{-1})^T = (K^T)^{-1} = K^{-1}$). $K$ is sparse (tridiagonal), but $K^{-1}$ is full: inverting destroys sparsity, one more reason to solve rather than invert.
:::

::: example d3 | A parameter, a singular matrix and the solution set
For which value of $c$ is $A = \begin{pmatrix} 1 & 1 & 1 \\ 1 & 2 & 3 \\ 1 & 3 & c \end{pmatrix}$ singular? For that value, decide whether $A\mathbf{x} = (1, 2, 3)$ and $A\mathbf{x} = (1, 2, 4)$ have solutions, and describe all solutions where they exist.
--- solution
**Eliminate symbolically.** $\ell_{21} = 1$, $\ell_{31} = 1$: rows 2 and 3 become $(0, 1, 2)$ and $(0, 2, c - 1)$. $\ell_{32} = 2$: row 3 becomes $(0, 0, c - 1 - 4) = (0, 0, c - 5)$. The pivots are $1, 1, c - 5$. No row exchange can help a zero in the last position (there is nothing below it), so **$A$ is singular exactly when $c = 5$**.

**Right-hand side $(1, 2, 3)$ with $c = 5$.** Apply the same steps to the right-hand side: $(1, 2, 3) \to (1, 1, 2) \to (1, 1, 0)$. The last equation is $0 = 0$: consistent. The system is $x + y + z = 1$, $y + 2z = 1$. The variable $z$ is free. Setting $z = t$: $y = 1 - 2t$ and $x = 1 - y - z = t$. So the solutions are
$$\mathbf{x} = \begin{pmatrix} 0 \\ 1 \\ 0 \end{pmatrix} + t\begin{pmatrix} 1 \\ -2 \\ 1 \end{pmatrix}, \quad t \in \mathbb{R},$$
a line in $\mathbb{R}^3$. Check with $t = 1$: $\mathbf{x} = (1, -1, 1)$ gives $1 - 1 + 1 = 1$, $1 - 2 + 3 = 2$, $1 - 3 + 5 = 3$.

**Right-hand side $(1, 2, 4)$ with $c = 5$.** $(1, 2, 4) \to (1, 1, 3) \to (1, 1, 1)$. The last equation reads $0 = 1$: **no solution**.

**Interpretation.** In the column picture, when $c = 5$ the third column $(1, 3, 5)$ equals $-1$ times column 1 plus 2 times column 2: $-(1, 1, 1) + 2(1, 2, 3) = (1, 3, 5)$. The vector $(1, -2, 1)$ in the solution set encodes exactly this dependency: $1\cdot\mathbf{a}_1 - 2\mathbf{a}_2 + 1\cdot\mathbf{a}_3 = \mathbf{0}$. The columns span only a plane, which contains $(1, 2, 3)$ (it is column 2) but not $(1, 2, 4)$.
:::

::: example d3 | Pivoting in floating point
In double-precision arithmetic (about 16 significant decimal digits), solve $\begin{pmatrix} 10^{-20} & 1 \\ 1 & 1 \end{pmatrix}\mathbf{x} = \begin{pmatrix} 1 \\ 2 \end{pmatrix}$ (a) without row exchanges and (b) with partial pivoting. Compare with the exact solution and explain the difference.
--- solution
**Exact solution.** From the equations $10^{-20}x + y = 1$ and $x + y = 2$, subtracting gives $(1 - 10^{-20})x = 1$, so $x = 1/(1 - 10^{-20}) \approx 1 + 10^{-20}$ and $y = 2 - x \approx 1 - 10^{-20}$. To 16 digits, $x = y = 1$.

**(a) No exchange.** Multiplier $\ell_{21} = 1/10^{-20} = 10^{20}$. Row 2 becomes $(1 - 10^{20})y = 2 - 10^{20}$. In floating point, $1 - 10^{20}$ rounds to $-10^{20}$ (the 1 is below the 16-digit precision of $10^{20}$), and so does $2 - 10^{20}$. So $y = 1$. Back substitution: $10^{-20}x = 1 - 1 = 0$, so $x = 0$. The computed solution $(0, 1)$ has a 100% error in $x$.

**(b) Partial pivoting.** The largest entry in column 1 is the 1 in row 2, so swap the rows: $x + y = 2$, $10^{-20}x + y = 1$. Multiplier $10^{-20}$. Row 2 becomes $(1 - 10^{-20})y = 1 - 2 \times 10^{-20}$, which rounds to $y = 1$. Then $x = 2 - 1 = 1$. Correct to full precision.

**Why.** The huge multiplier in (a) made the first row's entries swamp the second row's: the information in row 2 (the 1 and the 2) was rounded away. Bounding every multiplier by 1 in size prevents this. The matrix itself is perfectly well-behaved (its condition number is about 2.6); the failure was the algorithm's, not the problem's.
:::

::: stretch | A one-sided inverse of a square matrix is two-sided
Let $A$ and $B$ be $n \times n$ matrices with $AB = I$. Prove that $BA = I$. You may use the facts in this lesson about elimination, but not determinants. Then explain why the result fails for non-square matrices by giving a $2 \times 3$ matrix $A$ and a $3 \times 2$ matrix $B$ with $AB = I_2$ but $BA \ne I_3$.
--- solution
**Step 1: $B\mathbf{x} = \mathbf{0}$ forces $\mathbf{x} = \mathbf{0}$.** If $B\mathbf{x} = \mathbf{0}$ then $\mathbf{x} = I\mathbf{x} = AB\mathbf{x} = A\mathbf{0} = \mathbf{0}$.

**Step 2: so $B$ has $n$ pivots.** Run elimination (with row exchanges) on $B$. If some column had no pivot, the corresponding variable in $B\mathbf{x} = \mathbf{0}$ would be free: setting it to 1 and solving for the pivot variables by back substitution gives a non-zero solution, contradicting step 1. So every column has a pivot, there are $n$ of them, and Gauss–Jordan elimination on $[B \mid I]$ succeeds, producing a matrix $C$ with $CB = I$.

**Step 3: $B$ has a two-sided inverse.** Because $B$ has $n$ pivots and is square, every row has a pivot too, so $B\mathbf{x} = \mathbf{e}_j$ can be solved for each $j$; Gauss–Jordan on $[B \mid I]$ produces the matrix $C$ whose columns are these solutions, so $BC = I$, and (as shown in the lesson) the row operations themselves give $CB = I$.

**Step 4: left inverse equals right inverse.** The equation $AB = I$ says $A$ is a left inverse of $B$, and $C$ is a right inverse of $B$. So
$$A = AI = A(BC) = (AB)C = IC = C,$$
and therefore $BA = BC = I$. $\blacksquare$

The structure of the proof is the important lesson: injectivity of $B$ (step 1) gives $n$ pivots by elimination (step 2), $n$ pivots gives a genuine inverse (step 3), and the "left inverse equals right inverse" argument finishes. Steps 2 and 3 are where squareness is used: $n$ pivots in an $n \times n$ matrix means every row also has a pivot, so every $B\mathbf{x} = \mathbf{e}_j$ can be solved.

**Non-square counterexample.** Take
$$A = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \end{pmatrix}, \qquad B = \begin{pmatrix} 1 & 0 \\ 0 & 1 \\ 0 & 0 \end{pmatrix}.$$
Then $AB = I_2$, but $BA = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 0 \end{pmatrix} \ne I_3$. Here $B$ embeds $\mathbb{R}^2$ into $\mathbb{R}^3$ and $A$ projects back, which recovers the input; but projecting first loses the third coordinate, which cannot be recovered. Step 2 fails because $B$, being $3 \times 2$, has only 2 pivots for 3 rows, so $B\mathbf{x} = \mathbf{e}_3$ has no solution.
:::

# Common mistakes
- **Commuting matrices.** Writing $AB = BA$, $(A + B)^2 = A^2 + 2AB + B^2$ or $(AB)^{-1} = A^{-1}B^{-1}$. None holds in general.
- **Getting the multiplier's sign backwards.** The multiplier is $\ell_{ij} = $ (entry to remove) / (pivot), and the step is "row $i$ *minus* $\ell_{ij}$ times row $j$". If you add instead, record $\ell_{ij}$ as negative. $L$ contains $+\ell_{ij}$; $E_{ij}$ contains $-\ell_{ij}$.
- **Forgetting that the right-hand side changes.** Every row operation must also be applied to $\mathbf{b}$. Using the augmented matrix prevents this.
- **Using the original row instead of the updated one.** At step 2, the row you subtract is row 2 *after* step 1. This is also why $E$ has an "interaction" entry and $L$ does not.
- **Calling a matrix singular because of a zero in the pivot position.** A zero pivot with a non-zero entry below it is a temporary breakdown: exchange rows. Singular means no exchange can produce a pivot.
- **Claiming a system has exactly two solutions,** or describing a singular system as having "no solution" without checking the last row: it may be $0 = 0$.
- **Writing $\mathbf{x} = A^{-1}\mathbf{b}$ when $A$ is not square.** Inverses are only defined for square matrices.
- **Assuming the sum of invertible matrices is invertible.** $I + (-I) = 0$.
- **Inverting to solve a system in code.** Use a solver; it is faster and more accurate.

# Exam technique
- **Lay out elimination in a fixed format.** One augmented matrix per step, the operation written beside the arrow ("$R_2 - 2R_1$"), the multiplier recorded. Examiners award method marks for visible multipliers and pivots even when later arithmetic slips.
- **Check before moving on.** Multiply out $LU$, or substitute $\mathbf{x}$ into the *original* equations. Thirty seconds of checking is cheaper than a lost question.
- **For parameter questions, find the pivot that depends on the parameter first,** then treat each critical value separately. Always give the solution set in parametric form ($\mathbf{x}_p + t\mathbf{v}$) when there are infinitely many solutions.
- **For proofs of rules, multiply out and cite associativity.** For a uniqueness claim, assume two and show they are equal.
- **For "true or false" items, test $2 \times 2$ matrices with lots of zeros first:** $\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$, $\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$, $I$ and $-I$ produce most counterexamples.
- **Use fractions, not decimals,** in hand elimination. Decimals introduce rounding that hides whether a pivot is truly zero.
- **When asked for $E$ and $L$, compute $L$ first from the multipliers,** then $E$ either by multiplying out or as $L^{-1}$.

# Board notes
- **MIT 18.06 (Strang)** teaches this material in Unit I: the geometry of linear equations, elimination with matrices, multiplication and inverses, $A = LU$, and transposes and permutations (sessions 1 to 6 of 18.06SC). Its first exam asks for elimination with $L$ and $U$, singular cases with parameters, and inverses, all by hand.
- **Cambridge** Computer Science students meet this in Part IA Mathematics (vectors, matrices, linear systems); proofs of rules such as $(AB)^T = B^TA^T$ are expected in full, and the geometric interpretation of linear maps is emphasised. Graphics in Part IA and IB uses the transformation view directly.
- **Stanford Math 51** emphasises the column picture and linear combinations early and is lighter on $LU$; CS229's linear algebra review assumes all of this lesson.
- **German universities** (for example TUM and KIT *Lineare Algebra I*) start from axioms (fields, groups, vector spaces) and treat Gaussian elimination as a theorem about row-echelon form over any field, including the field with two elements used in coding theory. The computations are the same; the language is more abstract.
- **A-level Further Mathematics versus university.** A level inverts $3 \times 3$ matrices by cofactors and solves systems mainly by calculator. University courses expect elimination, factorisations, proofs of the rules, and the cost of algorithms.

# Connections
- **Next lesson:** *Vector spaces and the four subspaces* turns "how many solutions?" into the structure of the column space and nullspace, using the reduced row echelon form, which is Gauss–Jordan applied to a rectangular matrix.
- **Determinants:** the determinant is the product of the pivots (with a sign for row exchanges), a fact you saw in the elimination trace.
- **Orthogonality and least squares:** the projection in the second proof of Cauchy–Schwarz becomes the projection onto a subspace, and the symmetric matrix $A^TA$ becomes the normal equations.
- **Numerical methods and floating point:** pivoting, rounding and condition numbers.
- **Algorithms:** the $n^3/3$ count, matrix chain multiplication by dynamic programming, and fast matrix multiplication (Strassen's $O(n^{2.81})$ algorithm).
- **Graphics and machine learning:** transformations as matrices; neural network layers as matrix multiplications.
- **AFM Matrices:** the A-level treatment of $2 \times 2$ and $3 \times 3$ matrices, determinants and transformations, which this lesson generalises.

# Summary
- A linear combination $c_1\mathbf{v}_1 + \cdots + c_k\mathbf{v}_k$ is the basic object. The dot product gives lengths and angles; Cauchy–Schwarz $|\mathbf{v}\cdot\mathbf{w}| \le \|\mathbf{v}\|\|\mathbf{w}\|$ makes the angle well defined, with equality only for parallel vectors.
- $A\mathbf{x} = \mathbf{b}$ has a row picture (intersecting hyperplanes), a column picture (combine the columns to make $\mathbf{b}$) and a matrix form. $A\mathbf{x}$ is a combination of the columns of $A$.
- Matrix multiplication can be seen by entries, columns, rows, or columns times rows. It is associative but not commutative.
- Elimination reduces $A$ to upper triangular $U$ with the pivots on the diagonal. A zero pivot with a non-zero below is cured by a row exchange; otherwise $A$ is singular, and the system has no solution or infinitely many, never exactly two.
- $A = LU$: $L$ is lower triangular with 1s on the diagonal and the multipliers below it, untouched. With exchanges, $PA = LU$. Symmetric matrices give $A = LDL^T$.
- $A^{-1}$ exists exactly when there are $n$ pivots. $(AB)^{-1} = B^{-1}A^{-1}$, $(AB)^T = B^TA^T$, $P^{-1} = P^T$, and $R^TR$ is always symmetric. Gauss–Jordan on $[A \mid I]$ gives $[I \mid A^{-1}]$.
- Elimination costs $(n^3 - n)/3 \approx n^3/3$ multiply-subtract operations. Partial pivoting keeps multipliers at most 1 in size and is essential in floating point. Solve, do not invert.

# Sources
- MIT 18.06SC Linear Algebra, Fall 2011 (Gilbert Strang), Unit I, sessions 1 to 6: *The geometry of linear equations*, *An overview of key ideas*, *Elimination with matrices*, *Multiplication and inverse matrices*, *Factorization into A = LU*, and *Transposes, permutations, vector spaces*; lecture videos, summary notes and problem-solving videos. https://ocw.mit.edu/18-06SCF11
- MIT 18.06 course page, current problem sets and exams. https://web.mit.edu/18.06/www/
- Gilbert Strang, *Introduction to Linear Algebra* (5th edition), Chapter 1 (vectors, lengths and dot products, matrices) and Chapter 2 (sections 2.1 to 2.7: elimination, elimination using matrices, rules for matrix operations, inverses, $A = LU$, transposes and permutations). Used as the course text of 18.06.
- 3Blue1Brown, *Essence of Linear Algebra*, chapters 1 to 4 (vectors, linear combinations and span, linear transformations and matrices, matrix multiplication as composition). https://3blue1brown.com/topics/linear-algebra
- Deisenroth, Faisal and Ong, *Mathematics for Machine Learning*, Chapter 2, sections 2.1 to 2.3 (systems of linear equations, matrices, solving systems and Gaussian elimination). https://mml-book.com
- Sheldon Axler, *Linear Algebra Done Right* (4th edition), Chapter 3, sections 3A, 3C and 3D (linear maps, matrices, invertibility), for the proof-based view. https://linear.axler.net/
- All numbers in this lesson (the elimination example, $L$, $U$ and $E$, the inverse of $K$, the parameter example, the operation counts and the floating-point example) were checked in Python with SymPy and NumPy; the code in the lesson was run and prints the outputs shown.

# Retrieval
Q: What is the column picture of Ax = b?
A: b must be written as a linear combination of the columns of A, with the entries of x as the coefficients.
Q: State the Cauchy–Schwarz inequality and its equality case.
A: |v·w| ≤ ‖v‖‖w‖, with equality exactly when one vector is a scalar multiple of the other.
Q: How is the multiplier ℓᵢⱼ defined in elimination?
A: Entry to be eliminated divided by the pivot; then row i minus ℓᵢⱼ times row j.
Q: What is the difference between a temporary and a permanent breakdown?
A: Temporary: zero pivot but a non-zero entry below it, fixed by a row exchange. Permanent: zero pivot and zeros below it, so the matrix is singular.
Q: What does L contain in A = LU?
A: 1s on the diagonal and the multipliers ℓᵢⱼ in their own positions below it, with no extra arithmetic.
Q: Why does E = E₃₂E₃₁E₂₁ have a messier entry than L?
A: E₃₂ acts on row 2 after E₂₁ has changed it, so the multipliers interact (−5 in the lesson's example); in L the inverse steps do not interact.
Q: What is (AB)⁻¹, and why the order?
A: B⁻¹A⁻¹: undo the last operation first, like taking off shoes before socks.
Q: Why is RᵀR symmetric for any R?
A: (RᵀR)ᵀ = Rᵀ(Rᵀ)ᵀ = RᵀR.
Q: What is the inverse of a permutation matrix?
A: Its transpose: PPᵀ = I because the rows of P are distinct standard basis vectors.
Q: About how many operations does elimination on an n × n matrix take?
A: (n³ − n)/3, about n³/3 multiply-subtract steps; doubling n multiplies the time by about 8.
Q: What is partial pivoting and why is it used?
A: Choosing the largest available entry in the column as pivot, so every multiplier has size at most 1 and rounding errors are not amplified.
Q: Why can a linear system not have exactly two solutions?
A: If x and y are solutions, so is x + t(y − x) for every t, giving infinitely many.

# Questions
::: q mcq d1 id=vme-01 sec=1
Which statement best explains why university computer science courses teach linear algebra early?
- [ ] Because matrices are needed only for computer graphics.
- [x] Because a huge range of computations (graphics, machine learning, search ranking, simulation) reduce to linear systems and matrix operations, and elimination is the algorithm inside linear solvers.
- [ ] Because linear algebra replaces calculus in a computer science degree.
- [ ] Because it is the only branch of mathematics that computers can carry out exactly.
- [ ] Because linear systems always have unique solutions, which makes them easy to program.
--- explanation
Linear algebra underlies graphics, machine learning, ranking, simulation and coding theory. It is not confined to graphics, does not replace calculus, is usually computed in floating point (not exactly), and singular systems are a central part of the subject.
:::

::: q numeric d1 id=vme-02 sec=2 answer=3 tol=0
Compute the dot product of $(3, -1, 2)$ and $(1, 4, 2)$.
--- explanation
$3 \times 1 + (-1) \times 4 + 2 \times 2 = 3 - 4 + 4 = 3$.
:::

::: q numeric d1 id=vme-03 sec=2 answer=7 tol=0
Find the length of the vector $(2, 3, 6)$.
--- explanation
$\sqrt{4 + 9 + 36} = \sqrt{49} = 7$.
:::

::: q mcq d2 id=vme-04 sec=2 kind=detail
For non-zero vectors $\mathbf{v}$ and $\mathbf{w}$, when does $|\mathbf{v}\cdot\mathbf{w}| = \|\mathbf{v}\|\|\mathbf{w}\|$?
- [ ] When $\mathbf{v}$ and $\mathbf{w}$ are perpendicular.
- [ ] When $\mathbf{v}$ and $\mathbf{w}$ have the same length.
- [x] When one is a scalar multiple of the other (they are parallel, in the same or opposite directions).
- [ ] Only when $\mathbf{v} = \mathbf{w}$.
- [ ] Never; the inequality is always strict.
--- explanation
Equality in Cauchy–Schwarz holds exactly when the quadratic $\|\mathbf{v} - t\mathbf{w}\|^2$ has a root, so $\mathbf{v} = t\mathbf{w}$. Perpendicular vectors give $\mathbf{v}\cdot\mathbf{w} = 0$, the opposite extreme. Equal lengths are irrelevant. $\mathbf{v} = -\mathbf{w}$ also gives equality, so "only when equal" is wrong.
:::

::: q mcq d2 id=vme-05 sec=3
In the column picture of the system $x\,(1, 2) + y\,(2, -1) = (5, 0)$, what does the solution $x = 1$, $y = 2$ mean?
- [ ] The two lines $x + 2y = 5$ and $2x - y = 0$ cross at $(1, 2)$.
- [x] One copy of the column $(1, 2)$ plus two copies of the column $(2, -1)$ make $(5, 0)$.
- [ ] The columns $(1, 2)$ and $(2, -1)$ are perpendicular.
- [ ] The vector $(5, 0)$ is perpendicular to $(1, 2)$.
- [ ] The matrix has determinant 2.
--- explanation
The column picture reads the system as a linear combination of the columns. The crossing lines are the row picture (true, but not the column picture). The columns are indeed perpendicular, since $2 - 2 = 0$, but that is not what the solution means. $(5, 0)\cdot(1, 2) = 5 \ne 0$. The determinant is $-1 - 4 = -5$.
:::

::: q mcq d2 id=vme-06 sec=3 kind=detail
A $3 \times 3$ system has three planes that meet in pairs in three parallel lines, with no point common to all three. What is true in the column picture?
- [ ] The three columns are independent and $\mathbf{b}$ is outside their span.
- [x] The three columns lie in a plane, and $\mathbf{b}$ is not in that plane.
- [ ] Two of the columns are equal.
- [ ] One column is zero.
- [ ] The columns are perpendicular.
--- explanation
No solution for a square system means the matrix is singular (dependent columns, which then span at most a plane) and $\mathbf{b}$ lies outside that span. Independent columns would span all of $\mathbb{R}^3$, so a solution would exist. Equal or zero columns are special cases of dependence, not what the configuration forces.
:::

::: q numeric d2 id=vme-07 sec=4 answer=19 tol=0
With $P = \begin{pmatrix} 1 & 2 & 0 \\ 3 & -1 & 4 \end{pmatrix}$ and $Q = \begin{pmatrix} 2 & 1 & 0 \\ 0 & 3 & 1 \\ 1 & -2 & 5 \end{pmatrix}$, find the entry in row 2, column 3 of $PQ$.
--- explanation
Row 2 of $P$ dotted with column 3 of $Q$: $3(0) + (-1)(1) + 4(5) = 19$.
:::

::: q mcq d2 id=vme-08 sec=4 kind=detail
Which statement about the product $AB$ of an $m \times n$ matrix $A$ and an $n \times p$ matrix $B$ is correct?
- [ ] Each column of $AB$ is a combination of the columns of $B$.
- [x] Each column of $AB$ is a combination of the columns of $A$, and each row of $AB$ is a combination of the rows of $B$.
- [ ] Each row of $AB$ is a combination of the rows of $A$.
- [ ] $AB$ is $n \times n$.
- [ ] $AB = BA$ whenever both products are defined.
--- explanation
Column $j$ of $AB$ is $A$ times column $j$ of $B$, a combination of $A$'s columns; row $i$ of $AB$ is row $i$ of $A$ times $B$, a combination of $B$'s rows. The size is $m \times p$. Commutativity fails in general even for square matrices.
:::

::: q numeric d2 id=vme-09 sec=4 answer=1001000000 tol=0
$A$ and $B$ are $1000 \times 1000$ and $\mathbf{x}$ is a vector with 1000 entries. How many scalar multiplications does computing $(AB)\mathbf{x}$ take, multiplying in the usual way?
--- explanation
$AB$ costs $1000^3 = 10^9$; then $(AB)\mathbf{x}$ costs $10^6$. Total $1\,001\,000\,000$. Bracketing as $A(B\mathbf{x})$ costs only $2 \times 10^6$: associativity fixes the answer but not the cost.
:::

::: q numeric d2 id=vme-10 sec=5 answer=-1 tol=0
Eliminate $A = \begin{pmatrix} 1 & 2 & 1 \\ 2 & 2 & 3 \\ 1 & 4 & -1 \end{pmatrix}$ without row exchanges. What is the third pivot?
--- explanation
$\ell_{21} = 2$: row 2 becomes $(0, -2, 1)$. $\ell_{31} = 1$: row 3 becomes $(0, 2, -2)$. $\ell_{32} = 2/(-2) = -1$: row 3 minus $(-1)$ times row 2 is $(0, 2, -2) + (0, -2, 1) = (0, 0, -1)$. The pivots are $1, -2, -1$, so the third pivot is $-1$ (and $\det A = 2$).
:::

::: q mcq d2 id=vme-11 sec=5 kind=detail
During elimination on a $3 \times 3$ matrix, after step 1 the matrix is $\begin{pmatrix} 1 & 2 & 3 \\ 0 & 0 & 4 \\ 0 & 5 & 6 \end{pmatrix}$. What should happen next?
- [ ] Stop: the matrix is singular because a pivot is zero.
- [x] Exchange rows 2 and 3, a temporary breakdown; the pivots will then be 1, 5 and 4.
- [ ] Divide row 2 by zero.
- [ ] Exchange columns 2 and 3 of the right-hand side.
- [ ] Subtract row 3 from row 2.
--- explanation
The zero in position $(2, 2)$ has the non-zero 5 below it, so a row exchange fixes it (a temporary breakdown). After swapping, the matrix is already upper triangular with pivots $1, 5, 4$, so it is invertible. Declaring it singular confuses a zero pivot with a permanent breakdown.
:::

::: q mcq d1 id=vme-12 sec=5
A square system $A\mathbf{x} = \mathbf{b}$ is known to have two different solutions. What can you conclude?
- [ ] It has exactly two solutions.
- [x] It has infinitely many solutions, and $A$ is singular.
- [ ] $A$ is invertible.
- [ ] $\mathbf{b} = \mathbf{0}$.
- [ ] It has no other solutions unless $\mathbf{b} = \mathbf{0}$.
--- explanation
If $\mathbf{x}$ and $\mathbf{y}$ are solutions, every point $\mathbf{x} + t(\mathbf{y} - \mathbf{x})$ is too. And $A(\mathbf{y} - \mathbf{x}) = \mathbf{0}$ with $\mathbf{y} - \mathbf{x} \ne \mathbf{0}$, so $A$ is singular. Nothing forces $\mathbf{b} = \mathbf{0}$.
:::

::: q mcq d2 id=vme-13 sec=6 kind=detail
Elimination on a $3 \times 3$ matrix uses multipliers $\ell_{21} = 3$, $\ell_{31} = -2$ and $\ell_{32} = 4$, with no row exchanges. What is the $(3, 1)$ entry of $L$ in $A = LU$?
- [ ] $-10$
- [ ] $14$
- [x] $-2$
- [ ] $2$
- [ ] $12$
--- explanation
$L$ holds each multiplier in its own position, untouched: $L_{31} = \ell_{31} = -2$. The interaction entry belongs to $E = L^{-1}$: $E_{31} = -\ell_{31} + \ell_{32}\ell_{21} = 2 + 12 = 14$. The other options mix up signs or products.
:::

::: q mcq d2 id=vme-14 sec=6
Why is it useful to store $A = LU$ rather than just the solution of one system?
- [ ] Because $L$ and $U$ are always smaller than $A$.
- [ ] Because it makes $A$ symmetric.
- [x] Because each new right-hand side then costs only two triangular solves, about $n^2$ operations, instead of a fresh $n^3/3$ elimination.
- [ ] Because it avoids all rounding error.
- [ ] Because $L$ and $U$ commute.
--- explanation
Factorise once, solve many times. $L$ and $U$ together hold as many numbers as $A$, factorising does not make $A$ symmetric, rounding still happens (pivoting controls it), and $LU \ne UL$ in general.
:::

::: q mcq d2 id=vme-15 sec=7 kind=detail
If $A$ and $B$ are invertible $n \times n$ matrices, which is always true?
- [ ] $(AB)^{-1} = A^{-1}B^{-1}$
- [x] $(AB)^{-1} = B^{-1}A^{-1}$
- [ ] $A + B$ is invertible.
- [ ] $(A + B)^{-1} = A^{-1} + B^{-1}$
- [ ] $AB = BA$
--- explanation
$(AB)(B^{-1}A^{-1}) = AA^{-1} = I$. The first option has the order wrong (it would need commuting). $I + (-I) = 0$ shows sums need not be invertible, and the sum formula fails even for numbers ($\tfrac12 \ne 1 + 1$). Invertible matrices need not commute.
:::

::: q numeric d1 id=vme-16 sec=7 answer=-5 tol=0
Find the entry in row 1, column 2 of the inverse of $\begin{pmatrix} 3 & 5 \\ 1 & 2 \end{pmatrix}$.
--- explanation
$ad - bc = 6 - 5 = 1$, so the inverse is $\begin{pmatrix} 2 & -5 \\ -1 & 3 \end{pmatrix}$. The $(1, 2)$ entry is $-5$.
:::

::: q numeric d1 id=vme-17 sec=8 answer=24 tol=0 kind=detail
How many $4 \times 4$ permutation matrices are there?
--- explanation
One for each ordering of the four rows of the identity: $4! = 24$.
:::

::: q mcq d2 id=vme-18 sec=8
$R$ is any $5 \times 3$ matrix. Which statement is correct?
- [ ] $R^TR$ is $5 \times 5$ and symmetric.
- [x] $R^TR$ is $3 \times 3$ and symmetric, and its $(i, j)$ entry is the dot product of columns $i$ and $j$ of $R$.
- [ ] $R^TR = RR^T$.
- [ ] $R^TR$ is symmetric only if $R$ is square.
- [ ] $(R^TR)^T = RR^T$.
--- explanation
$R^T$ is $3 \times 5$, so $R^TR$ is $3 \times 3$; $(R^TR)^T = R^TR$ for any shape, and entry $(i, j)$ is (column $i$)$\cdot$(column $j$). $RR^T$ is $5 \times 5$, so the two cannot be equal.
:::

::: q mcq d2 id=vme-19 sec=9 kind=detail
Roughly how does the cost of dense Gaussian elimination change when $n$ is multiplied by 10?
- [ ] It is multiplied by 10.
- [ ] It is multiplied by 100.
- [x] It is multiplied by about 1000.
- [ ] It is multiplied by about 3.
- [ ] It does not change.
--- explanation
The cost is about $n^3/3$, so scaling $n$ by 10 scales it by $10^3$. The $n^2$ cost of the triangular solves is what scales by 100.
:::

::: q mcq d2 id=vme-20 sec=9
What does partial pivoting guarantee?
- [ ] That the matrix becomes symmetric.
- [ ] That no row exchanges are needed.
- [x] That every multiplier has absolute value at most 1, which stops rounding errors from being magnified at each step.
- [ ] That the answer is exact.
- [ ] That $L = U^T$.
--- explanation
Choosing the largest entry in the column as the pivot makes every $|\ell_{ij}| \le 1$. Pivoting *uses* row exchanges, does not make arithmetic exact, and has nothing to do with symmetry.
:::

::: q mcq d2 id=vme-21 sec=10
An examination asks: "For which values of $k$ does the system have no solution?" What is the best first move?
- [ ] Compute $A^{-1}$ in terms of $k$ by the cofactor formula.
- [x] Eliminate symbolically, find the pivot that depends on $k$, and then examine the last row of the augmented matrix at each value that makes that pivot zero.
- [ ] Substitute $k = 0, 1, 2$ and see what happens.
- [ ] Guess that the answer is $k = 0$.
- [ ] Show that the columns are perpendicular.
--- explanation
The parameter pivot is zero exactly at the singular values; at each, the last row is $0 = 0$ (infinitely many) or $0 = d \ne 0$ (none). Trying a few values cannot prove the answer, and the inverse does not exist at precisely the values that matter.
:::

::: q numeric d2 id=vme-22 sec=6 answer=23 tol=0 kind=detail
In Worked example 2, forward substitution $L\mathbf{c} = (5, 15, 3)$ was used. What is $c_3$?
--- explanation
$c_1 = 5$, $c_2 = 15 - 2(5) = 5$, and $-c_1 - 3c_2 + c_3 = 3$ gives $c_3 = 3 + 5 + 15 = 23$.
:::

::: q written d2 id=vme-23 sec=6 marks=6
Factorise $A = \begin{pmatrix} 1 & 1 & 0 \\ 2 & 3 & 1 \\ 0 & 2 & 4 \end{pmatrix}$ as $A = LU$, stating each multiplier. Hence solve $A\mathbf{x} = (2, 7, 10)$.
--- markscheme
- M1 Correct first step: $\ell_{21} = 2$, $\ell_{31} = 0$, giving row 2 $= (0, 1, 1)$.
- A1 $\ell_{32} = 2$, giving row 3 $= (0, 0, 2)$, so $U = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 0 & 0 & 2 \end{pmatrix}$.
- B1 $L = \begin{pmatrix} 1 & 0 & 0 \\ 2 & 1 & 0 \\ 0 & 2 & 1 \end{pmatrix}$ with the multipliers in place.
- M1 Forward substitution $L\mathbf{c} = \mathbf{b}$: $\mathbf{c} = (2, 3, 4)$.
- M1 Back substitution $U\mathbf{x} = \mathbf{c}$.
- A1 $\mathbf{x} = (1, 1, 2)$, checked in the original equations.
--- model
Pivot 1 is 1. $\ell_{21} = 2/1 = 2$: row 2 becomes $(2, 3, 1) - 2(1, 1, 0) = (0, 1, 1)$. $\ell_{31} = 0$: row 3 is unchanged, $(0, 2, 4)$. Pivot 2 is 1. $\ell_{32} = 2$: row 3 becomes $(0, 2, 4) - 2(0, 1, 1) = (0, 0, 2)$. So
$$U = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 0 & 0 & 2 \end{pmatrix}, \quad L = \begin{pmatrix} 1 & 0 & 0 \\ 2 & 1 & 0 \\ 0 & 2 & 1 \end{pmatrix}.$$
Forward: $c_1 = 2$, $c_2 = 7 - 2(2) = 3$, $c_3 = 10 - 2(3) = 4$. Back: $2z = 4$ so $z = 2$; $y + z = 3$ so $y = 1$; $x + y = 2$ so $x = 1$. Check: $1 + 1 = 2$, $2 + 3 + 2 = 7$, $0 + 2 + 8 = 10$. So $\mathbf{x} = (1, 1, 2)$.
--- explanation
Recording the multipliers as you go gives $L$ for free. The final check catches any arithmetic slip.
:::

::: q written d2 id=vme-24 sec=7 marks=5
(a) Prove that if a square matrix $A$ has inverses $B$ and $C$, then $B = C$. (b) Prove that if $A$ and $B$ are invertible $n \times n$ matrices then $AB$ is invertible with $(AB)^{-1} = B^{-1}A^{-1}$.
--- markscheme
- M1 (a) Writes $B = BI = B(AC)$.
- A1 (a) Uses associativity: $B(AC) = (BA)C = IC = C$.
- M1 (b) Multiplies $(AB)(B^{-1}A^{-1})$ and regroups by associativity.
- A1 (b) Obtains $A(BB^{-1})A^{-1} = AA^{-1} = I$.
- B1 (b) Also checks $(B^{-1}A^{-1})(AB) = I$ (or cites the result for square matrices) and concludes.
--- model
(a) Since $AC = I$ and $BA = I$, $B = BI = B(AC) = (BA)C = IC = C$, using associativity.

(b) $(AB)(B^{-1}A^{-1}) = A(BB^{-1})A^{-1} = AIA^{-1} = AA^{-1} = I$, and $(B^{-1}A^{-1})(AB) = B^{-1}(A^{-1}A)B = B^{-1}IB = B^{-1}B = I$. So $B^{-1}A^{-1}$ is a two-sided inverse of $AB$; by (a) it is *the* inverse. $\blacksquare$
--- explanation
Both proofs are pure associativity. Part (a) is the template for every uniqueness proof: take two, show they are equal.
:::

::: q written d3 id=vme-25 sec=5 marks=7
Consider the system $x + 2y + z = 1$, $2x + 5y + 3z = 3$, $x + 3y + kz = m$. (a) Find the value of $k$ for which the coefficient matrix is singular. (b) For that $k$, find the value of $m$ for which the system has infinitely many solutions, and give all of them. (c) State what happens for other values of $m$.
--- markscheme
- M1 Eliminates column 1: rows become $(0, 1, 1 \mid 1)$ and $(0, 1, k - 1 \mid m - 1)$.
- M1 Eliminates column 2: last row $(0, 0, k - 2 \mid m - 2)$.
- A1 Singular exactly when $k = 2$.
- A1 Infinitely many solutions when $m = 2$ (last row $0 = 0$).
- M1 Takes $z = t$ free and back-substitutes.
- A1 $\mathbf{x} = (-1, 1, 0) + t(1, -1, 1)$.
- B1 For $k = 2$ and $m \ne 2$: last row $0 = m - 2 \ne 0$, no solution.
--- model
Subtract $2\times$ row 1 from row 2: $(0, 1, 1 \mid 1)$. Subtract row 1 from row 3: $(0, 1, k - 1 \mid m - 1)$. Subtract the new row 2 from row 3: $(0, 0, k - 2 \mid m - 2)$. The third pivot is $k - 2$, so the matrix is singular exactly when $k = 2$.

With $k = 2$ the last row reads $0 = m - 2$. If $m = 2$ it is $0 = 0$, and the system is $x + 2y + z = 1$, $y + z = 1$. Let $z = t$. Then $y = 1 - t$ and $x = 1 - 2(1 - t) - t = -1 + t$. So $\mathbf{x} = (-1, 1, 0) + t(1, -1, 1)$, $t \in \mathbb{R}$. Check $t = 0$: $-1 + 2 = 1$, $-2 + 5 = 3$, $-1 + 3 = 2$. If $m \ne 2$ the last row is $0 = m - 2 \ne 0$, which is impossible: no solution.
--- explanation
The parameter pivot locates the singular case; the right-hand side then decides between none and infinitely many.
:::

::: q written d3 id=vme-26 sec=8 marks=4
Prove that for any matrices $A$ ($m \times n$) and $B$ ($n \times p$), $(AB)^T = B^TA^T$, and deduce that $(A^TA)^T = A^TA$.
--- markscheme
- M1 Writes the $(i, j)$ entry of $(AB)^T$ as $(AB)_{ji} = \sum_k a_{jk}b_{ki}$.
- M1 Writes the $(i, j)$ entry of $B^TA^T$ as $\sum_k (B^T)_{ik}(A^T)_{kj} = \sum_k b_{ki}a_{jk}$.
- A1 Concludes equality of all entries (and notes both are $p \times m$).
- B1 Deduction: $(A^TA)^T = A^T(A^T)^T = A^TA$.
--- model
Both $(AB)^T$ and $B^TA^T$ are $p \times m$. For each $i, j$: $[(AB)^T]_{ij} = (AB)_{ji} = \sum_{k=1}^n a_{jk}b_{ki}$, and $[B^TA^T]_{ij} = \sum_{k=1}^n (B^T)_{ik}(A^T)_{kj} = \sum_{k=1}^n b_{ki}a_{jk}$. These sums are equal term by term, so $(AB)^T = B^TA^T$. Applying this with $A^T$ in place of $A$ and $A$ in place of $B$: $(A^TA)^T = A^T(A^T)^T = A^TA$, since transposing twice returns the original. $\blacksquare$
--- explanation
Entry-by-entry comparison is the standard way to prove a matrix identity; remember to say that the sizes agree.
:::
