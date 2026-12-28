---
id: uni.linear-algebra-mit-18-06.orthogonality-and-least-squares
title: Orthogonality and least squares
version: 1
updated: 2026-12-28
minutes: 130
---
# Objectives
- Use the dot product to measure lengths and angles, and prove the Pythagoras, Cauchy–Schwarz and triangle inequalities from scratch.
- Prove that the row space and nullspace of a matrix are orthogonal complements in $\mathbb{R}^n$ (and the column space and left nullspace in $\mathbb{R}^m$), and use this to decide when $A\mathbf{x} = \mathbf{b}$ is solvable.
- Derive the projection of a vector onto a line and onto the column space of a matrix, write down projection matrices, and prove their properties $P^2 = P$ and $P^T = P$.
- Solve least squares problems with the normal equations $A^TA\hat{\mathbf{x}} = A^T\mathbf{b}$, explain the solution geometrically, by calculus and by algebra, and fit lines and polynomials to data.
- Work with orthonormal bases and orthogonal matrices, run the Gram–Schmidt process by hand, and factorise $A = QR$.
- Explain why software solves least squares with QR or the SVD rather than the normal equations, using the condition number.

# Prerequisites
- *Vectors, matrices and elimination*: matrix multiplication, transposes, inverses and elimination.
- *Vector spaces and the four subspaces*: column space, nullspace, row space, left nullspace, rank, and the dimension counts $r + (n - r) = n$ and $r + (m - r) = m$.
- A-level calculus: setting a derivative to zero to find a minimum; partial derivatives are introduced here where needed (and covered fully in *Multivariable calculus*).

# Why orthogonality is the heart of applied linear algebra
The previous lesson answered the question "when does $A\mathbf{x} = \mathbf{b}$ have a solution?": exactly when $\mathbf{b}$ lies in the column space $C(A)$. In real computing that answer is usually **no**. Take a sensor that reports a temperature every second, and suppose you believe the temperature is rising linearly, $y = C + Dt$. With 1,000 readings you have 1,000 equations in 2 unknowns, and measurement noise guarantees that no single line passes through all the points. The system is **overdetermined** and **inconsistent**. Throwing away 998 equations would waste the data. What you want is the line that is wrong by the least possible amount.

That is the **least squares** problem, and orthogonality is what solves it. The idea fits in one sentence: if $\mathbf{b}$ is not in the column space, replace it by the closest vector $\mathbf{p}$ that is, and the closest point is the one where the error $\mathbf{e} = \mathbf{b} - \mathbf{p}$ is **perpendicular** to the column space. Everything in this lesson is a consequence of that sentence.

Where this appears in computer science:

- **Machine learning.** Linear regression is least squares. So is the final layer of many models, the "ridge" and "kernel" variants, and the inner step of many optimisation algorithms. Stanford's CS229 opens with it.
- **Graphics and robotics.** Camera frames, rotations and rigid motions are orthogonal matrices. Keeping a rotation matrix orthogonal while it accumulates rounding errors is a daily problem in game engines.
- **Signal processing and compression.** The discrete Fourier transform and the discrete cosine transform (inside JPEG and MP3) express a signal in an orthogonal basis, so that each coefficient is computed by a single dot product.
- **Numerical computing.** The QR factorisation built in this lesson is one of the most used algorithms in scientific software, and Householder reflections (an orthogonal matrix you will meet below) are how it is computed.
- **Navigation.** A GPS receiver hears more satellites than it strictly needs and solves for its position by (nonlinear) least squares.

In MIT 18.06 this material is the start of Unit II (sessions on orthogonal vectors and subspaces, projections onto subspaces, projection matrices and least squares, and orthogonal matrices and Gram–Schmidt), and it fills chapter 4 of Strang's *Introduction to Linear Algebra*. Cambridge, Oxford and the German *Lineare Algebra* courses reach the same results through inner product spaces, as in chapter 6 of Axler's *Linear Algebra Done Right*. Exams test it in three ways: compute a projection or a least squares fit, prove a structural fact (such as $N(A^TA) = N(A)$), and run Gram–Schmidt.

Pause and predict: the three points $(0, 1)$, $(1, 3)$, $(2, 2)$ do not lie on a line. Without calculating, will the best fitting line pass above or below the middle point $(1, 3)$? Hold your guess until the least squares section.

# Inner products, lengths and angles
**The dot product.** For $\mathbf{x}, \mathbf{y} \in \mathbb{R}^n$,
$$\mathbf{x} \cdot \mathbf{y} = \mathbf{x}^T\mathbf{y} = x_1y_1 + x_2y_2 + \cdots + x_ny_n.$$
Writing it as $\mathbf{x}^T\mathbf{y}$, a $1 \times n$ matrix times an $n \times 1$ matrix, is the habit that makes every later formula fall out of matrix algebra. The dot product is symmetric ($\mathbf{x}^T\mathbf{y} = \mathbf{y}^T\mathbf{x}$), linear in each argument, and **positive definite**: $\mathbf{x}^T\mathbf{x} = x_1^2 + \cdots + x_n^2 \ge 0$, with equality only for $\mathbf{x} = \mathbf{0}$.

**Length.** The length (or norm) is $\|\mathbf{x}\| = \sqrt{\mathbf{x}^T\mathbf{x}}$. In $\mathbb{R}^2$ this is Pythagoras; in $\mathbb{R}^n$ it is the definition. A **unit vector** has length 1, and $\mathbf{x}/\|\mathbf{x}\|$ is the unit vector in the direction of $\mathbf{x} \ne \mathbf{0}$.

**Orthogonality.** Vectors $\mathbf{x}$ and $\mathbf{y}$ are **orthogonal** (perpendicular), written $\mathbf{x} \perp \mathbf{y}$, when $\mathbf{x}^T\mathbf{y} = 0$. The zero vector is orthogonal to everything, including itself, and it is the only vector orthogonal to itself.

Why is "dot product zero" the right definition of perpendicular? Because it is exactly the condition for Pythagoras to hold.

**Theorem (Pythagoras).** $\|\mathbf{x} + \mathbf{y}\|^2 = \|\mathbf{x}\|^2 + \|\mathbf{y}\|^2$ if and only if $\mathbf{x}^T\mathbf{y} = 0$.

*Proof.* Expand using linearity and symmetry:
$$\|\mathbf{x} + \mathbf{y}\|^2 = (\mathbf{x} + \mathbf{y})^T(\mathbf{x} + \mathbf{y}) = \mathbf{x}^T\mathbf{x} + 2\mathbf{x}^T\mathbf{y} + \mathbf{y}^T\mathbf{y}.$$
This equals $\|\mathbf{x}\|^2 + \|\mathbf{y}\|^2$ exactly when $2\mathbf{x}^T\mathbf{y} = 0$. $\blacksquare$

The expansion $\|\mathbf{x} + \mathbf{y}\|^2 = \|\mathbf{x}\|^2 + 2\mathbf{x}^T\mathbf{y} + \|\mathbf{y}\|^2$ is the single most useful identity in this lesson. Memorise its shape: it is $(a + b)^2 = a^2 + 2ab + b^2$ with the dot product playing the part of multiplication.

**Theorem (Cauchy–Schwarz).** For all $\mathbf{x}, \mathbf{y} \in \mathbb{R}^n$, $|\mathbf{x}^T\mathbf{y}| \le \|\mathbf{x}\|\,\|\mathbf{y}\|$, with equality if and only if one vector is a scalar multiple of the other.

*Proof.* If $\mathbf{y} = \mathbf{0}$ both sides are 0 and $\mathbf{x} = 1\mathbf{x}$, $\mathbf{y} = 0\mathbf{x}$, so the claim holds. Otherwise, for every real $t$,
$$0 \le \|\mathbf{x} - t\mathbf{y}\|^2 = \|\mathbf{x}\|^2 - 2t\,\mathbf{x}^T\mathbf{y} + t^2\|\mathbf{y}\|^2.$$
Choose $t = \mathbf{x}^T\mathbf{y}/\|\mathbf{y}\|^2$, the value that minimises the right-hand side. Then
$$0 \le \|\mathbf{x}\|^2 - 2\frac{(\mathbf{x}^T\mathbf{y})^2}{\|\mathbf{y}\|^2} + \frac{(\mathbf{x}^T\mathbf{y})^2}{\|\mathbf{y}\|^2} = \|\mathbf{x}\|^2 - \frac{(\mathbf{x}^T\mathbf{y})^2}{\|\mathbf{y}\|^2}.$$
Multiply by $\|\mathbf{y}\|^2 > 0$ and take square roots: $|\mathbf{x}^T\mathbf{y}| \le \|\mathbf{x}\|\,\|\mathbf{y}\|$. Equality holds exactly when $\|\mathbf{x} - t\mathbf{y}\| = 0$, that is $\mathbf{x} = t\mathbf{y}$. $\blacksquare$

Keep the choice of $t$ in mind. It is not a trick: $t\mathbf{y}$ is the **projection** of $\mathbf{x}$ onto the line through $\mathbf{y}$, which we derive properly in the projection section. Cauchy–Schwarz says that the error left after projecting has non-negative length squared, which is hardly surprising once you see it that way.

**Angles.** Cauchy–Schwarz guarantees that $\mathbf{x}^T\mathbf{y}/(\|\mathbf{x}\|\,\|\mathbf{y}\|)$ lies in $[-1, 1]$, so in any $\mathbb{R}^n$ we may **define** the angle $\theta$ between non-zero vectors by
$$\cos\theta = \frac{\mathbf{x}^T\mathbf{y}}{\|\mathbf{x}\|\,\|\mathbf{y}\|}.$$
In $\mathbb{R}^2$ and $\mathbb{R}^3$ this agrees with the cosine rule; in $\mathbb{R}^{1000}$ it is how a search engine measures how similar two documents are (**cosine similarity** of their word-count vectors). For example, with $\mathbf{u} = (1, 2, 3)$ and $\mathbf{w} = (4, -1, 2)$: $\mathbf{u}^T\mathbf{w} = 4 - 2 + 6 = 8$, $\|\mathbf{u}\|^2 = 14$, $\|\mathbf{w}\|^2 = 21$, so $\cos\theta = 8/\sqrt{294}$ and $\theta \approx 62.19^\circ$.

**Theorem (triangle inequality).** $\|\mathbf{x} + \mathbf{y}\| \le \|\mathbf{x}\| + \|\mathbf{y}\|$.

*Proof.* $\|\mathbf{x} + \mathbf{y}\|^2 = \|\mathbf{x}\|^2 + 2\mathbf{x}^T\mathbf{y} + \|\mathbf{y}\|^2 \le \|\mathbf{x}\|^2 + 2\|\mathbf{x}\|\,\|\mathbf{y}\| + \|\mathbf{y}\|^2 = (\|\mathbf{x}\| + \|\mathbf{y}\|)^2$, using Cauchy–Schwarz in the middle. Both sides are non-negative, so take square roots. $\blacksquare$

**Beyond $\mathbb{R}^n$.** Any operation $\langle \mathbf{x}, \mathbf{y}\rangle$ that is symmetric, linear in each argument and positive definite is called an **inner product**, and every proof above used only those three properties. So everything in this lesson also works for, say, functions on $[0, 1]$ with $\langle f, g\rangle = \int_0^1 f(x)g(x)\,dx$. That is how Fourier series arise: $\sin x$ and $\cos x$ are orthogonal on $[0, 2\pi]$, and the Fourier coefficients are projections. Axler's chapter 6 develops the theory in that generality.

# Orthogonal subspaces and complements
Two subspaces $V$ and $W$ of $\mathbb{R}^n$ are **orthogonal** if every vector in $V$ is orthogonal to every vector in $W$. The floor and a wall of a room are **not** orthogonal subspaces in this sense: the line where they meet lies in both, and a non-zero vector is not orthogonal to itself. Orthogonal subspaces meet only at $\mathbf{0}$. The floor and the vertical line through a corner are orthogonal.

The **orthogonal complement** of a subspace $V$ is
$$V^\perp = \{\mathbf{w} \in \mathbb{R}^n : \mathbf{w}^T\mathbf{v} = 0 \text{ for every } \mathbf{v} \in V\},$$
the set of **all** vectors orthogonal to $V$. It is a subspace (if $\mathbf{w}_1, \mathbf{w}_2$ are orthogonal to every $\mathbf{v}$, so is $c\mathbf{w}_1 + d\mathbf{w}_2$, by linearity). To check that $\mathbf{w} \in V^\perp$ it is enough to check $\mathbf{w}$ against a basis of $V$, because every $\mathbf{v}$ is a combination of basis vectors.

**Theorem (the second half of the Fundamental Theorem of Linear Algebra).** For an $m \times n$ matrix $A$:
1. $N(A) = C(A^T)^\perp$: the nullspace is the orthogonal complement of the row space, in $\mathbb{R}^n$.
2. $N(A^T) = C(A)^\perp$: the left nullspace is the orthogonal complement of the column space, in $\mathbb{R}^m$.

*Proof of 1.* Write the rows of $A$ as $\mathbf{r}_1^T, \ldots, \mathbf{r}_m^T$. Then
$$A\mathbf{x} = \begin{pmatrix} \mathbf{r}_1^T\mathbf{x} \\ \vdots \\ \mathbf{r}_m^T\mathbf{x} \end{pmatrix},$$
so $A\mathbf{x} = \mathbf{0}$ if and only if $\mathbf{x}$ is orthogonal to every row. The rows span the row space, so $\mathbf{x}$ is orthogonal to every row if and only if $\mathbf{x}$ is orthogonal to the whole row space. Hence $N(A) = C(A^T)^\perp$. Part 2 is part 1 applied to $A^T$. $\blacksquare$

Read the proof again: **the equation $A\mathbf{x} = \mathbf{0}$ literally says "$\mathbf{x}$ is perpendicular to every row"**. That one observation is the whole theorem.

**Consequences.**

- **Dimensions add up.** $\dim C(A^T) + \dim N(A) = r + (n - r) = n$, and the two subspaces meet only in $\mathbf{0}$. So a basis of the row space together with a basis of the nullspace is a basis of all of $\mathbb{R}^n$ (they are $n$ vectors, and independent because the two spaces meet only at $\mathbf{0}$). Every $\mathbf{x} \in \mathbb{R}^n$ splits uniquely as
$$\mathbf{x} = \mathbf{x}_r + \mathbf{x}_n, \qquad \mathbf{x}_r \in C(A^T),\ \mathbf{x}_n \in N(A).$$
Then $A\mathbf{x} = A\mathbf{x}_r$: the nullspace part is invisible to $A$. This is why $A$ maps the row space one to one onto the column space, as in Strang's big picture.
- **Complements of complements.** $(V^\perp)^\perp = V$ for every subspace $V$ of $\mathbb{R}^n$. (Write $V$ as the row space of a matrix whose rows are a basis; then $V^\perp$ is the nullspace, of dimension $n - \dim V$, and $V \subseteq (V^\perp)^\perp$ with equal dimensions.)
- **Solvability (the Fredholm alternative).** $A\mathbf{x} = \mathbf{b}$ has a solution if and only if $\mathbf{b} \in C(A) = N(A^T)^\perp$, that is, if and only if $\mathbf{y}^T\mathbf{b} = 0$ for every $\mathbf{y}$ with $A^T\mathbf{y} = \mathbf{0}$. Each left nullspace vector gives one **compatibility condition** on $\mathbf{b}$. In the previous lesson these conditions appeared as the zero rows at the end of elimination; now you can see them as orthogonality conditions.

Example: $A = \begin{pmatrix} 1 & 2 \\ 2 & 4 \\ 3 & 6\end{pmatrix}$ has rank 1, so $N(A^T)$ has dimension $3 - 1 = 2$. A basis is $(-2, 1, 0)$ and $(-3, 0, 1)$ (check: each is orthogonal to the column $(1, 2, 3)$). So $A\mathbf{x} = \mathbf{b}$ is solvable if and only if $b_2 = 2b_1$ and $b_3 = 3b_1$, which is the obvious statement that $\mathbf{b}$ is a multiple of $(1, 2, 3)$.

Pause and predict: in $\mathbb{R}^4$, can two planes (two-dimensional subspaces) be orthogonal? (Yes: the $x_1x_2$-plane and the $x_3x_4$-plane are orthogonal complements. In $\mathbb{R}^3$ two planes never can, since $2 + 2 > 3$.)

# Projection onto a line
We now solve the smallest least squares problem: given a non-zero vector $\mathbf{a}$ and any vector $\mathbf{b}$ in $\mathbb{R}^m$, find the point $\mathbf{p}$ on the line through $\mathbf{a}$ closest to $\mathbf{b}$.

**Geometric derivation.** Every point on the line is $\hat{x}\mathbf{a}$ for some scalar $\hat{x}$. Draw a picture: the closest point is the foot of the perpendicular from $\mathbf{b}$, so the error $\mathbf{e} = \mathbf{b} - \hat{x}\mathbf{a}$ is perpendicular to $\mathbf{a}$:
$$\mathbf{a}^T(\mathbf{b} - \hat{x}\mathbf{a}) = 0 \quad\Longrightarrow\quad \hat{x} = \frac{\mathbf{a}^T\mathbf{b}}{\mathbf{a}^T\mathbf{a}}, \qquad \mathbf{p} = \hat{x}\mathbf{a} = \frac{\mathbf{a}^T\mathbf{b}}{\mathbf{a}^T\mathbf{a}}\,\mathbf{a}.$$

**Calculus derivation.** Minimise $E(x) = \|\mathbf{b} - x\mathbf{a}\|^2 = \mathbf{b}^T\mathbf{b} - 2x\,\mathbf{a}^T\mathbf{b} + x^2\mathbf{a}^T\mathbf{a}$, a quadratic in $x$ with positive leading coefficient. $E'(x) = -2\mathbf{a}^T\mathbf{b} + 2x\,\mathbf{a}^T\mathbf{a} = 0$ gives the same $\hat{x}$. The two derivations agree because "derivative zero" and "error perpendicular" are the same equation.

**Proof that the perpendicular foot really is closest.** For any other point $x\mathbf{a}$ on the line, $\mathbf{b} - x\mathbf{a} = \mathbf{e} + (\hat{x} - x)\mathbf{a}$, and $\mathbf{e} \perp \mathbf{a}$, so by Pythagoras
$$\|\mathbf{b} - x\mathbf{a}\|^2 = \|\mathbf{e}\|^2 + (\hat{x} - x)^2\|\mathbf{a}\|^2 \ge \|\mathbf{e}\|^2,$$
with equality only when $x = \hat{x}$. This argument, rather than calculus, is the one that generalises.

**A worked case.** Project $\mathbf{b} = (1, 1, 1)$ onto $\mathbf{a} = (1, 2, 2)$. $\mathbf{a}^T\mathbf{b} = 5$, $\mathbf{a}^T\mathbf{a} = 9$, so $\hat{x} = 5/9$, $\mathbf{p} = \tfrac59(1, 2, 2)$ and $\mathbf{e} = (1, 1, 1) - (\tfrac59, \tfrac{10}9, \tfrac{10}9) = (\tfrac49, -\tfrac19, -\tfrac19)$. Check: $\mathbf{a}^T\mathbf{e} = \tfrac49 - \tfrac29 - \tfrac29 = 0$. The squared error is $\|\mathbf{e}\|^2 = \tfrac{16 + 1 + 1}{81} = \tfrac29$.

Here $E(x) = (1 - x)^2 + (1 - 2x)^2 + (1 - 2x)^2 = 9x^2 - 10x + 3$. The graph below lets you find its minimum by feel.

::: viz plot x=-0.5:1.5 y=-0.5:4 | The squared error E(x) = ‖b − xa‖² for b = (1, 1, 1) and a = (1, 2, 2), with the tangent line at x = c. Drag c until the tangent is flat. It happens at c = 5/9 ≈ 0.56, where E = 2/9 ≈ 0.22: the derivative is zero exactly where the error vector is perpendicular to a.
y = 9*x^2 - 10*x + 3
y = 2*(9*c - 5)*(x - c) + 9*c^2 - 10*c + 3
param c = 0.1 [-0.5, 1.5]
:::

**The projection matrix.** Rewrite $\mathbf{p}$ with the scalar moved to the right: $\mathbf{p} = \mathbf{a}\hat{x} = \mathbf{a}\dfrac{\mathbf{a}^T\mathbf{b}}{\mathbf{a}^T\mathbf{a}} = \dfrac{\mathbf{a}\mathbf{a}^T}{\mathbf{a}^T\mathbf{a}}\,\mathbf{b}$. So $\mathbf{p} = P\mathbf{b}$ with
$$P = \frac{\mathbf{a}\mathbf{a}^T}{\mathbf{a}^T\mathbf{a}}.$$
Notice the order: $\mathbf{a}\mathbf{a}^T$ (column times row) is an $m \times m$ matrix; $\mathbf{a}^T\mathbf{a}$ (row times column) is a number. For $\mathbf{a} = (1, 2, 2)$,
$$P = \frac19\begin{pmatrix} 1 & 2 & 2 \\ 2 & 4 & 4 \\ 2 & 4 & 4 \end{pmatrix}.$$
Its properties:

- **Rank 1.** Every column is a multiple of $\mathbf{a}$, so $C(P)$ is the line through $\mathbf{a}$.
- **Symmetric.** $P^T = (\mathbf{a}\mathbf{a}^T)^T/\mathbf{a}^T\mathbf{a} = \mathbf{a}\mathbf{a}^T/\mathbf{a}^T\mathbf{a} = P$.
- **Idempotent.** $P^2 = \dfrac{\mathbf{a}(\mathbf{a}^T\mathbf{a})\mathbf{a}^T}{(\mathbf{a}^T\mathbf{a})^2} = P$. Projecting twice is the same as projecting once: the second projection finds $\mathbf{p}$ already on the line.
- **Trace 1.** Here $\tfrac{1 + 4 + 4}{9} = 1$. In general the trace of a projection equals its rank (a fact proved in the eigenvalue lesson).
- **Not invertible** (unless $m = 1$). Many different $\mathbf{b}$ have the same shadow, so you cannot recover $\mathbf{b}$ from $\mathbf{p}$.
- **Unchanged by scaling $\mathbf{a}$.** Replacing $\mathbf{a}$ by $2\mathbf{a}$ multiplies numerator and denominator by 4. The projection depends only on the line.

In two dimensions you can watch a projection act. The matrix that projects onto the line through $(1, 2)$ is $\tfrac15\begin{pmatrix} 1 & 2 \\ 2 & 4\end{pmatrix}$.

::: viz matrix a=0.2 b=0.4 c=0.4 d=0.8 | The projection onto the line through (1, 2). The unit square collapses onto that line, so det = 0, and the eigenvalues are 1 (the line itself is kept) and 0 (the perpendicular direction (−2, 1) is sent to zero). Now set a = 0.8, b = −0.6, c = 0.6, d = 0.8: an orthogonal matrix. The square stays a unit square that has only turned, det = 1, and there are no real eigenvalues because it is a rotation.
:::

# Projection onto a subspace
Now the general problem. Let $A$ be $m \times n$ with **independent columns** $\mathbf{a}_1, \ldots, \mathbf{a}_n$, and let $\mathbf{b} \in \mathbb{R}^m$. Find the point $\mathbf{p}$ of the column space closest to $\mathbf{b}$. Every point of $C(A)$ is $A\mathbf{x}$ for some $\mathbf{x} \in \mathbb{R}^n$, so we seek $\hat{\mathbf{x}}$ with $\mathbf{p} = A\hat{\mathbf{x}}$.

**Derivation.** The error $\mathbf{e} = \mathbf{b} - A\hat{\mathbf{x}}$ must be perpendicular to the whole column space, which means perpendicular to each column:
$$\mathbf{a}_1^T(\mathbf{b} - A\hat{\mathbf{x}}) = 0,\ \ldots,\ \mathbf{a}_n^T(\mathbf{b} - A\hat{\mathbf{x}}) = 0 \quad\Longleftrightarrow\quad A^T(\mathbf{b} - A\hat{\mathbf{x}}) = \mathbf{0}.$$
Rearranged, these are the **normal equations**:
$$\boxed{A^TA\,\hat{\mathbf{x}} = A^T\mathbf{b}.}$$
In the language of the previous section, $\mathbf{e} \perp C(A)$ means $\mathbf{e} \in C(A)^\perp = N(A^T)$, which is exactly $A^T\mathbf{e} = \mathbf{0}$. The name "normal" means perpendicular: the equations say the error is normal to the column space.

**When can we solve them?** $A^TA$ is an $n \times n$ symmetric matrix. It is invertible precisely when the columns of $A$ are independent, by the following lemma, which is examined constantly.

**Lemma.** $N(A^TA) = N(A)$. Consequently $\operatorname{rank}(A^TA) = \operatorname{rank}(A)$, and $A^TA$ is invertible if and only if $A$ has independent columns.

*Proof.* If $A\mathbf{x} = \mathbf{0}$ then $A^TA\mathbf{x} = A^T\mathbf{0} = \mathbf{0}$, so $N(A) \subseteq N(A^TA)$. Conversely, suppose $A^TA\mathbf{x} = \mathbf{0}$. Multiply on the left by $\mathbf{x}^T$:
$$0 = \mathbf{x}^TA^TA\mathbf{x} = (A\mathbf{x})^T(A\mathbf{x}) = \|A\mathbf{x}\|^2,$$
so $A\mathbf{x} = \mathbf{0}$. Hence $N(A^TA) \subseteq N(A)$, and the two are equal. Both matrices have $n$ columns, so by rank–nullity they have the same rank. Finally, the square matrix $A^TA$ is invertible if and only if its nullspace is $\{\mathbf{0}\}$, if and only if $N(A) = \{\mathbf{0}\}$, if and only if the columns of $A$ are independent. $\blacksquare$

The trick of multiplying by $\mathbf{x}^T$ to turn a vector equation into a squared length is worth remembering; it will reappear with positive definite matrices.

**The formulas.** With independent columns,
$$\hat{\mathbf{x}} = (A^TA)^{-1}A^T\mathbf{b}, \qquad \mathbf{p} = A(A^TA)^{-1}A^T\mathbf{b}, \qquad P = A(A^TA)^{-1}A^T.$$
When $n = 1$ these reduce to the line formulas, since $A^TA = \mathbf{a}^T\mathbf{a}$ is a number. Do **not** "simplify" $P$ to $AA^{-1}(A^T)^{-1}A^T = I$: $A$ is rectangular and has no inverse. If $A$ happens to be square and invertible, then $P = I$, which is correct, since then $C(A)$ is all of $\mathbb{R}^m$ and every $\mathbf{b}$ is its own projection.

**Proof that $\mathbf{p}$ is the closest point.** Let $\mathbf{y} = A\mathbf{x}$ be any point of $C(A)$. Then $\mathbf{b} - \mathbf{y} = \mathbf{e} + (\mathbf{p} - \mathbf{y})$ with $\mathbf{e} \in N(A^T)$ and $\mathbf{p} - \mathbf{y} \in C(A)$, which are orthogonal. By Pythagoras,
$$\|\mathbf{b} - \mathbf{y}\|^2 = \|\mathbf{e}\|^2 + \|\mathbf{p} - \mathbf{y}\|^2 \ge \|\mathbf{e}\|^2,$$
with equality only when $\mathbf{y} = \mathbf{p}$. $\blacksquare$

**Properties of $P$.** $P^T = P$ (use $(A^TA)^{-1}$ symmetric, as the inverse of a symmetric matrix), and
$$P^2 = A(A^TA)^{-1}(A^TA)(A^TA)^{-1}A^T = A(A^TA)^{-1}A^T = P.$$
Conversely, **any** matrix with $P^2 = P$ and $P^T = P$ is the orthogonal projection onto its own column space (for $\mathbf{b}$, the error $\mathbf{b} - P\mathbf{b}$ satisfies $P^T(\mathbf{b} - P\mathbf{b}) = P\mathbf{b} - P^2\mathbf{b} = \mathbf{0}$, so it is perpendicular to $C(P)$). A matrix with $P^2 = P$ but $P^T \ne P$ is an **oblique** projection: it does flatten onto a subspace, but along a slanted direction, so it does not give the closest point.

**The complementary projection.** $I - P$ is also symmetric and idempotent ($(I - P)^2 = I - 2P + P^2 = I - P$), and it sends $\mathbf{b}$ to $\mathbf{e}$. It is the projection onto $C(A)^\perp = N(A^T)$. So every $\mathbf{b}$ splits as
$$\mathbf{b} = P\mathbf{b} + (I - P)\mathbf{b} = \mathbf{p} + \mathbf{e}, \qquad \mathbf{p} \in C(A),\ \mathbf{e} \in N(A^T).$$

**A worked case.** Project $\mathbf{b} = (2, 3, 4)$ onto the plane spanned by $\mathbf{a}_1 = (1, 1, 0)$ and $\mathbf{a}_2 = (1, 0, 1)$. With these as the columns of $A$,
$$A^TA = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}, \qquad A^T\mathbf{b} = \begin{pmatrix} 5 \\ 6 \end{pmatrix}, \qquad \hat{\mathbf{x}} = \frac13\begin{pmatrix} 2 & -1 \\ -1 & 2 \end{pmatrix}\begin{pmatrix} 5 \\ 6 \end{pmatrix} = \begin{pmatrix} 4/3 \\ 7/3 \end{pmatrix}.$$
So $\mathbf{p} = \tfrac43(1, 1, 0) + \tfrac73(1, 0, 1) = (\tfrac{11}3, \tfrac43, \tfrac73)$ and $\mathbf{e} = (-\tfrac53, \tfrac53, \tfrac53)$. Check: $\mathbf{e}$ is a multiple of $(-1, 1, 1)$, which is orthogonal to both $(1, 1, 0)$ and $(1, 0, 1)$. The projection matrix is
$$P = \frac13\begin{pmatrix} 2 & 1 & 1 \\ 1 & 2 & -1 \\ 1 & -1 & 2 \end{pmatrix},$$
with trace 2 (the dimension of the plane) and determinant 0. A quicker route here is $P = I - \mathbf{n}\mathbf{n}^T/\mathbf{n}^T\mathbf{n}$ with normal $\mathbf{n} = (1, -1, -1)$: projecting onto a plane in $\mathbb{R}^3$ is the identity minus projecting onto its normal line.

::: viz svg | The geometry of every least squares problem. The plane is the column space C(A). The vector b sticks out of it; its projection p = Ax̂ lies in the plane, and the error e = b − p drops straight down, perpendicular to the plane, so e lies in the left nullspace N(Aᵀ). Notice the right angle: it is the whole content of the normal equations Aᵀ(b − Ax̂) = 0.
<svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" font-family="sans-serif" font-size="14">
<polygon points="40,200 260,230 360,150 140,120" stroke-opacity="0.6" fill="currentColor" fill-opacity="0.08"/>
<text x="55" y="190" fill="currentColor" stroke="none">C(A)</text>
<line x1="120" y1="185" x2="250" y2="70" stroke-width="2.5"/>
<polygon points="250,70 236,76 244,86" fill="currentColor"/>
<text x="255" y="65" fill="currentColor" stroke="none">b</text>
<line x1="120" y1="185" x2="250" y2="170" stroke-width="2.5"/>
<polygon points="250,170 238,164 238,176" fill="currentColor"/>
<text x="255" y="185" fill="currentColor" stroke="none">p = Ax̂</text>
<line x1="250" y1="170" x2="250" y2="75" stroke-dasharray="6 4" stroke-width="2"/>
<text x="258" y="125" fill="currentColor" stroke="none">e = b − p</text>
<polyline points="250,158 238,159 238,171" stroke-width="1.5"/>
<text x="70" y="40" fill="currentColor" stroke="none">e is in N(Aᵀ): Aᵀe = 0</text>
</svg>
:::

# Least squares fitting
Now the application that motivated the lesson. Given data $(t_1, b_1), \ldots, (t_m, b_m)$, find the line $b = C + Dt$ that best fits them. Each data point gives an equation $C + Dt_i = b_i$, so the (unsolvable) system is
$$A\mathbf{x} = \mathbf{b}, \qquad A = \begin{pmatrix} 1 & t_1 \\ 1 & t_2 \\ \vdots & \vdots \\ 1 & t_m \end{pmatrix}, \quad \mathbf{x} = \begin{pmatrix} C \\ D \end{pmatrix}.$$
"Best" means minimising the **sum of squared errors**
$$E = \|A\mathbf{x} - \mathbf{b}\|^2 = \sum_{i=1}^m (C + Dt_i - b_i)^2.$$
The errors $e_i = b_i - (C + Dt_i)$ are **vertical** distances from the points to the line (not perpendicular distances, which would be a different problem called total least squares). As long as the $t_i$ are not all equal, the two columns are independent and the normal equations have a unique solution.

**The same answer three ways.** The hardest idea in the lesson is why one equation, $A^TA\hat{\mathbf{x}} = A^T\mathbf{b}$, deserves to be called "best". Here are three independent views.

1. **Geometry ($\mathbb{R}^m$, the space of all data vectors).** $A\mathbf{x}$ ranges over a plane in $\mathbb{R}^m$ as $C$ and $D$ vary. $\mathbf{b}$ is not on that plane. The closest point $\mathbf{p}$ is the projection, characterised by $\mathbf{e} \perp$ both columns. That is the normal equations.
2. **Calculus ($\mathbb{R}^2$, the space of parameters).** $E(C, D)$ is a quadratic bowl. At its minimum both partial derivatives vanish:
$$\frac{\partial E}{\partial C} = \sum 2(C + Dt_i - b_i) = 0, \qquad \frac{\partial E}{\partial D} = \sum 2t_i(C + Dt_i - b_i) = 0.$$
Rearranged, these say $mC + (\sum t_i)D = \sum b_i$ and $(\sum t_i)C + (\sum t_i^2)D = \sum t_ib_i$, which is exactly $A^TA\hat{\mathbf{x}} = A^T\mathbf{b}$. In matrix form, $\nabla E = 2A^TA\mathbf{x} - 2A^T\mathbf{b}$.
3. **Algebra (splitting $\mathbf{b}$).** Write $\mathbf{b} = \mathbf{p} + \mathbf{e}$ with $\mathbf{p} \in C(A)$, $\mathbf{e} \perp C(A)$. Then $\|A\mathbf{x} - \mathbf{b}\|^2 = \|A\mathbf{x} - \mathbf{p}\|^2 + \|\mathbf{e}\|^2$ by Pythagoras. The second term cannot be touched; the first is zero exactly when $A\mathbf{x} = \mathbf{p}$. So least squares means "solve $A\mathbf{x} = \mathbf{p}$ exactly, and accept the error $\mathbf{e}$ you cannot remove".

**A worked fit.** Data $(0, 1), (1, 3), (2, 2), (3, 5)$. Then
$$A^TA = \begin{pmatrix} 4 & 6 \\ 6 & 14 \end{pmatrix}, \qquad A^T\mathbf{b} = \begin{pmatrix} 1 + 3 + 2 + 5 \\ 0 + 3 + 4 + 15 \end{pmatrix} = \begin{pmatrix} 11 \\ 22 \end{pmatrix}.$$
The determinant of $A^TA$ is $56 - 36 = 20$, so
$$\begin{pmatrix} C \\ D \end{pmatrix} = \frac{1}{20}\begin{pmatrix} 14 & -6 \\ -6 & 4 \end{pmatrix}\begin{pmatrix} 11 \\ 22 \end{pmatrix} = \frac{1}{20}\begin{pmatrix} 22 \\ 22 \end{pmatrix} = \begin{pmatrix} 1.1 \\ 1.1 \end{pmatrix}.$$
The best line is $b = 1.1 + 1.1t$. The fitted values are $\mathbf{p} = (1.1, 2.2, 3.3, 4.4)$ and the errors are $\mathbf{e} = (-0.1, 0.8, -1.3, 0.6)$. Two checks, which you should always do: $\sum e_i = 0$ (orthogonal to the column of ones) and $\sum t_ie_i = 0 + 0.8 - 2.6 + 1.8 = 0$ (orthogonal to the column of $t$s). The minimum sum of squared errors is $0.01 + 0.64 + 1.69 + 0.36 = 2.7$.

Back to the prediction at the start: for $(0, 1), (1, 3), (2, 2)$ the residuals must sum to zero, so the line passes **below** the high middle point and above at least one of the others. (In fact the line is $b = \tfrac32 + \tfrac12 t$, with value $2$ at $t = 1$, one unit below the point.)

::: viz regression points="0,1 1,3 2,2 3,5" x=-1:6 y=-1:8 | The four points of the worked fit, with their least squares line ŷ = 1.1x + 1.1 and the vertical residuals. Tap to add a fifth point far above the line at x = 5 and watch the whole line tilt: squaring the errors means one large error counts for a lot, so least squares is sensitive to outliers. Undo it, then add a point exactly on the line (say (5, 6.6)) and notice the line does not move.
:::

**Why the residuals sum to zero.** Whenever the model includes a constant term, $A$ has a column of ones, and $A^T\mathbf{e} = \mathbf{0}$ includes the equation $\mathbf{1}^T\mathbf{e} = \sum e_i = 0$. Equivalently, the best line passes through the centroid $(\bar t, \bar b)$. Here $\bar t = 1.5$, $\bar b = 2.75$, and $1.1 + 1.1 \times 1.5 = 2.75$. Without a constant term (a line forced through the origin) the residuals need not sum to zero.

**Connection with statistics.** Solving the two normal equations by elimination gives the formulas from A-level Statistics,
$$\hat D = \frac{S_{tb}}{S_{tt}} = \frac{\sum (t_i - \bar t)(b_i - \bar b)}{\sum (t_i - \bar t)^2}, \qquad \hat C = \bar b - \hat D\bar t.$$
For the worked fit, $S_{tt} = 2.25 + 0.25 + 0.25 + 2.25 = 5$ and $S_{tb} = (-1.5)(-1.75) + (-0.5)(0.25) + (0.5)(-0.75) + (1.5)(2.25) = 5.5$, so $\hat D = 1.1$ again. The statistics formula is linear algebra with the centring done first: subtracting $\bar t$ makes the two columns of $A$ orthogonal, which is the idea of the next section.

**Beyond lines.** Nothing required the model to be a line; it needs only to be **linear in the unknown coefficients**. To fit a parabola $b = C + Dt + Et^2$, use three columns $1, t_i, t_i^2$. For the same four points the normal equations are
$$\begin{pmatrix} 4 & 6 & 14 \\ 6 & 14 & 36 \\ 14 & 36 & 98 \end{pmatrix}\begin{pmatrix} C \\ D \\ E \end{pmatrix} = \begin{pmatrix} 11 \\ 22 \\ 56 \end{pmatrix},$$
with solution $C = \tfrac{27}{20}$, $D = \tfrac{7}{20}$, $E = \tfrac14$ and minimum squared error $\tfrac{49}{20} = 2.45$. The error went down from 2.7 because the line's column space is contained in the parabola's: more columns can never make the fit worse on the data, which is precisely why adding columns without limit leads to **overfitting**. Models like $b = Ce^{t} + D\sin t$ are also linear least squares problems; models like $b = Ce^{Dt}$ are not, though taking logarithms turns that one into a line fit for $\ln b$ (with a different notion of "best").

Pause and predict: if you fit a degree-3 polynomial to these four points, what will the minimum squared error be? (Zero: four coefficients, four points, and a square Vandermonde matrix with distinct $t_i$ is invertible, so the cubic passes through every point.)

# Orthonormal bases and orthogonal matrices
Least squares became messy because the columns of $A$ were not perpendicular, so we had to invert $A^TA$. If the columns were perpendicular unit vectors, $A^TA$ would be the identity and everything would become dot products.

**Definitions.** Vectors $\mathbf{q}_1, \ldots, \mathbf{q}_n$ are **orthonormal** if
$$\mathbf{q}_i^T\mathbf{q}_j = \begin{cases} 0 & i \ne j \\ 1 & i = j. \end{cases}$$
Put them as the columns of a matrix $Q$ ($m \times n$). The definition says exactly $Q^TQ = I_n$, because the $(i, j)$ entry of $Q^TQ$ is $\mathbf{q}_i^T\mathbf{q}_j$.

**Orthonormal vectors are independent.** If $c_1\mathbf{q}_1 + \cdots + c_n\mathbf{q}_n = \mathbf{0}$, dot with $\mathbf{q}_j$: every term vanishes except $c_j\mathbf{q}_j^T\mathbf{q}_j = c_j$, so $c_j = 0$.

**Orthogonal matrices.** When $Q$ is **square** with orthonormal columns it is called an **orthogonal matrix** (the name is traditional: "orthonormal matrix" would be more accurate). Then $Q^TQ = I$ means $Q^T = Q^{-1}$, so also $QQ^T = I$, and the **rows** are orthonormal too. Examples:

- **Rotations** $\begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}$, determinant $+1$.
- **Permutation matrices**, whose columns are the standard basis vectors in a different order.
- **Reflections**. For a unit vector $\mathbf{u}$, the **Householder reflection** $H = I - 2\mathbf{u}\mathbf{u}^T$ reflects in the hyperplane perpendicular to $\mathbf{u}$. It is symmetric and orthogonal ($H^TH = H^2 = I - 4\mathbf{u}\mathbf{u}^T + 4\mathbf{u}(\mathbf{u}^T\mathbf{u})\mathbf{u}^T = I$), sends $\mathbf{u}$ to $-\mathbf{u}$, fixes every vector perpendicular to $\mathbf{u}$, and has determinant $-1$. With $\mathbf{u} = \tfrac13(1, 2, 2)$, $H = \tfrac19\begin{pmatrix} 7 & -4 & -4 \\ -4 & 1 & -8 \\ -4 & -8 & 1 \end{pmatrix}$.

**Orthogonal matrices preserve lengths and angles.** $\|Q\mathbf{x}\|^2 = \mathbf{x}^TQ^TQ\mathbf{x} = \mathbf{x}^T\mathbf{x} = \|\mathbf{x}\|^2$, and likewise $(Q\mathbf{x})^T(Q\mathbf{y}) = \mathbf{x}^T\mathbf{y}$. This holds for rectangular $Q$ with $Q^TQ = I$ as well. It is why orthogonal matrices are so loved in numerical work: multiplying by them never magnifies rounding errors. In the matrix visual above, the setting $a = 0.8, b = -0.6, c = 0.6, d = 0.8$ is the rotation with $\cos\theta = 0.8$; the square stays a unit square.

**Projections become easy.** If $A = Q$ has orthonormal columns, the normal equations $Q^TQ\hat{\mathbf{x}} = Q^T\mathbf{b}$ collapse to
$$\hat{\mathbf{x}} = Q^T\mathbf{b}, \qquad \mathbf{p} = QQ^T\mathbf{b} = \sum_{j=1}^n (\mathbf{q}_j^T\mathbf{b})\,\mathbf{q}_j, \qquad P = QQ^T.$$
No matrix to invert: each coordinate is one dot product, and the projection is the sum of the projections onto the separate lines. (This is false for non-orthogonal columns, where the separate projections overlap.) If $Q$ is square, $\mathbf{p} = \mathbf{b}$, and the formula $\mathbf{b} = \sum (\mathbf{q}_j^T\mathbf{b})\mathbf{q}_j$ expands any vector in an orthonormal basis. That is the Fourier series idea in finite dimensions.

Note the distinction, examined often: for rectangular $Q$, $Q^TQ = I_n$ but $QQ^T = P \ne I_m$. Order matters.

Example: $\mathbf{q}_1 = \tfrac12(1, 1, 1, 1)$, $\mathbf{q}_2 = \tfrac12(1, -1, 1, -1)$ are orthonormal in $\mathbb{R}^4$. For $\mathbf{b} = (4, 0, 2, 2)$, $\hat{\mathbf{x}} = (\mathbf{q}_1^T\mathbf{b}, \mathbf{q}_2^T\mathbf{b}) = (4, 2)$, so $\mathbf{p} = 4\mathbf{q}_1 + 2\mathbf{q}_2 = (3, 1, 3, 1)$ and $\|\mathbf{p}\|^2 = 4^2 + 2^2 = 20$, computed from the coordinates alone because the basis is orthonormal.

# Gram–Schmidt and A = QR
Given independent vectors, how do we manufacture orthonormal ones spanning the same space? **Gram–Schmidt** subtracts from each new vector its projections onto the directions already built.

**The algorithm.** Given independent $\mathbf{a}_1, \ldots, \mathbf{a}_n$:
1. $\mathbf{A}_1 = \mathbf{a}_1$.
2. $\mathbf{A}_2 = \mathbf{a}_2 - \dfrac{\mathbf{A}_1^T\mathbf{a}_2}{\mathbf{A}_1^T\mathbf{A}_1}\mathbf{A}_1$.
3. $\mathbf{A}_j = \mathbf{a}_j - \displaystyle\sum_{i < j} \frac{\mathbf{A}_i^T\mathbf{a}_j}{\mathbf{A}_i^T\mathbf{A}_i}\mathbf{A}_i$.
4. Finally $\mathbf{q}_j = \mathbf{A}_j/\|\mathbf{A}_j\|$.

(Many texts normalise as they go and subtract $(\mathbf{q}_i^T\mathbf{a}_j)\mathbf{q}_i$; the result is the same. Normalising at the end avoids square roots in hand calculations.)

**Why it works (proof by induction).** Claim: after step $j$, the vectors $\mathbf{A}_1, \ldots, \mathbf{A}_j$ are non-zero, mutually orthogonal, and span the same space as $\mathbf{a}_1, \ldots, \mathbf{a}_j$. For $j = 1$ this holds since $\mathbf{a}_1 \ne \mathbf{0}$. Suppose it holds for $j - 1$. For each $k < j$,
$$\mathbf{A}_k^T\mathbf{A}_j = \mathbf{A}_k^T\mathbf{a}_j - \sum_{i < j}\frac{\mathbf{A}_i^T\mathbf{a}_j}{\mathbf{A}_i^T\mathbf{A}_i}\mathbf{A}_k^T\mathbf{A}_i = \mathbf{A}_k^T\mathbf{a}_j - \frac{\mathbf{A}_k^T\mathbf{a}_j}{\mathbf{A}_k^T\mathbf{A}_k}\mathbf{A}_k^T\mathbf{A}_k = 0,$$
because the earlier $\mathbf{A}_i$ are mutually orthogonal, so only the $i = k$ term survives. $\mathbf{A}_j$ is $\mathbf{a}_j$ minus a combination of $\mathbf{a}_1, \ldots, \mathbf{a}_{j-1}$, so the spans agree; and $\mathbf{A}_j \ne \mathbf{0}$, since otherwise $\mathbf{a}_j$ would be a combination of earlier $\mathbf{a}$s, contradicting independence. $\blacksquare$

In words: $\mathbf{A}_j = (I - P_{j-1})\mathbf{a}_j$, where $P_{j-1}$ projects onto the span of the first $j - 1$ vectors. Each step keeps only the part of $\mathbf{a}_j$ that is genuinely new.

::: viz steps | Gram–Schmidt on a = (1, 1, 0), b = (1, 0, 1), c = (0, 1, 1). Before each Next, predict the vector that comes out, then check it is orthogonal to everything built so far.
**Step 1.** Keep the first vector: $\mathbf{A} = \mathbf{a} = (1, 1, 0)$, with $\mathbf{A}^T\mathbf{A} = 2$.
--- step
**Step 2.** Remove from $\mathbf{b}$ its projection onto $\mathbf{A}$: $\mathbf{A}^T\mathbf{b} = 1$, so
$$\mathbf{B} = \mathbf{b} - \tfrac12\mathbf{A} = (1, 0, 1) - (\tfrac12, \tfrac12, 0) = (\tfrac12, -\tfrac12, 1).$$
Check: $\mathbf{A}^T\mathbf{B} = \tfrac12 - \tfrac12 + 0 = 0$. Also $\mathbf{B}^T\mathbf{B} = \tfrac14 + \tfrac14 + 1 = \tfrac32$.
--- step
**Step 3.** Remove from $\mathbf{c}$ its projections onto $\mathbf{A}$ and $\mathbf{B}$: $\mathbf{A}^T\mathbf{c} = 1$ and $\mathbf{B}^T\mathbf{c} = -\tfrac12 + 1 = \tfrac12$, so
$$\mathbf{C} = \mathbf{c} - \tfrac12\mathbf{A} - \frac{1/2}{3/2}\mathbf{B} = (0, 1, 1) - (\tfrac12, \tfrac12, 0) - (\tfrac16, -\tfrac16, \tfrac13) = (-\tfrac23, \tfrac23, \tfrac23).$$
Check: $\mathbf{A}^T\mathbf{C} = 0$ and $\mathbf{B}^T\mathbf{C} = -\tfrac13 - \tfrac13 + \tfrac23 = 0$.
--- step
**Step 4.** Normalise: $\|\mathbf{A}\| = \sqrt2$, $\|\mathbf{B}\| = \sqrt{3/2}$, $\|\mathbf{C}\| = \sqrt{4/3} = 2/\sqrt3$, giving
$$\mathbf{q}_1 = \tfrac{1}{\sqrt2}(1, 1, 0), \quad \mathbf{q}_2 = \tfrac{1}{\sqrt6}(1, -1, 2), \quad \mathbf{q}_3 = \tfrac{1}{\sqrt3}(-1, 1, 1).$$
These are the columns of an orthogonal matrix $Q$: check $Q^TQ = I$.
:::

**From Gram–Schmidt to $A = QR$.** Read the algorithm backwards: each $\mathbf{a}_j$ is a combination of $\mathbf{q}_1, \ldots, \mathbf{q}_j$ only, with coefficient $\mathbf{q}_i^T\mathbf{a}_j$ on $\mathbf{q}_i$:
$$\mathbf{a}_j = \sum_{i \le j} (\mathbf{q}_i^T\mathbf{a}_j)\,\mathbf{q}_i.$$
In matrix form, $A = QR$ where $R$ is **upper triangular** with entries $r_{ij} = \mathbf{q}_i^T\mathbf{a}_j$ for $i \le j$ and zeros below the diagonal (because $\mathbf{a}_j$ uses no later $\mathbf{q}$). The diagonal entries $r_{jj} = \|\mathbf{A}_j\|$ are positive, so $R$ is invertible. For the example,
$$R = \begin{pmatrix} \sqrt2 & \tfrac{1}{\sqrt2} & \tfrac{1}{\sqrt2} \\ 0 & \sqrt{3/2} & \tfrac{1}{\sqrt6} \\ 0 & 0 & \tfrac{2}{\sqrt3} \end{pmatrix}.$$
Just as elimination is $A = LU$, Gram–Schmidt is $A = QR$. Also, $R = Q^TA$, which is the quickest way to compute $R$ once $Q$ is known.

**Least squares with QR.** Substitute $A = QR$ into the normal equations: $R^TQ^TQR\hat{\mathbf{x}} = R^TQ^T\mathbf{b}$, that is $R^TR\hat{\mathbf{x}} = R^TQ^T\mathbf{b}$. Since $R^T$ is invertible, cancel it:
$$R\hat{\mathbf{x}} = Q^T\mathbf{b},$$
an upper triangular system solved by back substitution. For the worked line fit, $A = QR$ with $R = \begin{pmatrix} 2 & 3 \\ 0 & \sqrt5\end{pmatrix}$, and back substitution returns $C = D = 1.1$ again. No $A^TA$ is ever formed, which matters on a computer, as the next section shows.

# Least squares on a computer
In exact arithmetic the normal equations, QR and the SVD all give the same $\hat{\mathbf{x}}$. In floating point they do not, and the difference is a classic examination point in numerical analysis courses.

**The condition number squares.** The sensitivity of a least squares problem is measured by the condition number $\kappa(A) = \sigma_{\max}/\sigma_{\min}$, the ratio of the largest to smallest singular value (defined in the SVD lesson; for now, "how close the columns are to being dependent"). The singular values of $A^TA$ are the squares of those of $A$, so
$$\kappa(A^TA) = \kappa(A)^2.$$
With double precision (about 16 significant digits) and $\kappa(A) = 10^8$, solving with QR loses about 8 digits, but forming $A^TA$ can lose all 16. A simple matrix shows it happening (the Läuchli example, $\varepsilon = 10^{-8}$):

```python
import numpy as np
eps = 1e-8
A = np.array([[1.0, 1.0], [eps, 0.0], [0.0, eps]])
b = np.array([2.0, eps, eps])           # exact least-squares solution is x = (1, 1)
AtA = A.T @ A
print(AtA)                              # the eps**2 terms are lost: [[1. 1.] [1. 1.]]
print(np.linalg.matrix_rank(AtA))       # 1: the normal equations are singular
Q, R = np.linalg.qr(A)
print(np.linalg.solve(R, Q.T @ b))      # QR still recovers [1. 1.]
print(np.linalg.lstsq(A, b, rcond=None)[0])
print(np.linalg.cond(A), np.linalg.cond(A)**2)
```

The exact $A^TA$ is $\begin{pmatrix} 1 + \varepsilon^2 & 1 \\ 1 & 1 + \varepsilon^2 \end{pmatrix}$, invertible. But $\varepsilon^2 = 10^{-16}$ is below the rounding unit of $1$, so the computed $A^TA$ is exactly $\begin{pmatrix} 1 & 1 \\ 1 & 1\end{pmatrix}$, which is singular. The columns of $A$ itself are perfectly distinguishable, and QR recovers $(1, 1)$. Running the code prints $\kappa(A) \approx 1.414 \times 10^8$ and $\kappa(A)^2 \approx 2 \times 10^{16}$.

**What software does.**

- `numpy.linalg.lstsq` and MATLAB's backslash on a rectangular matrix do not form $A^TA$. NumPy's `lstsq` uses the SVD (LAPACK's `gelsd`), which also copes with rank-deficient $A$ by returning the minimum-norm least squares solution.
- QR is computed with **Householder reflections**, not classical Gram–Schmidt: each reflection zeros a column below the diagonal, and products of orthogonal matrices stay orthogonal to working precision. Classical Gram–Schmidt can produce a computed $Q$ that is far from orthogonal when columns are nearly dependent. **Modified Gram–Schmidt** (subtract each projection from the current partially reduced vector rather than from the original $\mathbf{a}_j$) is mathematically identical and numerically much better.
- **Cost.** For an $m \times n$ matrix with $m \gg n$, forming $A^TA$ costs about $mn^2$ flops and Householder QR about $2mn^2$; so normal equations are about twice as fast, and are acceptable when $A$ is well conditioned. Data scientists often centre and scale features first, which lowers $\kappa(A)$.
- **Huge sparse problems** (millions of unknowns) use iterative methods such as conjugate gradients on the normal equations or LSQR, which never form $A^TA$ explicitly.

**Regularisation.** When $A$ is badly conditioned or has more columns than rows, **ridge regression** minimises $\|A\mathbf{x} - \mathbf{b}\|^2 + \lambda\|\mathbf{x}\|^2$, whose normal equations $(A^TA + \lambda I)\hat{\mathbf{x}} = A^T\mathbf{b}$ always have a unique solution for $\lambda > 0$ (because $\mathbf{x}^T(A^TA + \lambda I)\mathbf{x} = \|A\mathbf{x}\|^2 + \lambda\|\mathbf{x}\|^2 > 0$ for $\mathbf{x} \ne \mathbf{0}$, the same trick as the lemma). This is where linear algebra meets machine learning.

And the exact checks for the hand calculations in this lesson, in SymPy:

```python
from sympy import Matrix, ones
t = Matrix([0, 1, 2, 3]); b = Matrix([1, 3, 2, 5])
A = Matrix.hstack(ones(4, 1), t)
xhat = (A.T * A).solve(A.T * b)
e = b - A * xhat
print(xhat.T, e.T, (A.T * e).T, (e.T * e)[0])
# Matrix([[11/10, 11/10]]) Matrix([[-1/10, 4/5, -13/10, 3/5]]) Matrix([[0, 0]]) 27/10
Q, R = Matrix.hstack(Matrix([1, 1, 0]), Matrix([1, 0, 1]), Matrix([0, 1, 1])).QRdecomposition()
print(Q.T * Q)   # Matrix([[1, 0, 0], [0, 1, 0], [0, 0, 1]])
```

# How orthogonality and least squares are examined
University examinations (MIT 18.06 exam 2, Cambridge and Oxford first-year linear algebra, Stanford Math 51) use a small number of question types. A method for each:

- **"Find the projection of $\mathbf{b}$ onto $V$."** If $V$ is a line, use $\hat{x} = \mathbf{a}^T\mathbf{b}/\mathbf{a}^T\mathbf{a}$. If $V$ is a hyperplane with a known normal $\mathbf{n}$, use $\mathbf{p} = \mathbf{b} - \frac{\mathbf{n}^T\mathbf{b}}{\mathbf{n}^T\mathbf{n}}\mathbf{n}$ (much faster). Otherwise choose a basis, form $A$, solve $A^TA\hat{\mathbf{x}} = A^T\mathbf{b}$. **Always check** $A^T\mathbf{e} = \mathbf{0}$.
- **"Find the projection matrix."** $P = A(A^TA)^{-1}A^T$, or $I$ minus a rank-one projection when the complement is a line. Check $P^2 = P$, $P^T = P$, and trace equal to the dimension.
- **"Find the best line / parabola."** Write the system $A\mathbf{x} = \mathbf{b}$ explicitly, one row per data point, then the normal equations; state $\hat{\mathbf{x}}$, $\mathbf{p}$, $\mathbf{e}$ and $\|\mathbf{e}\|^2$; check $\sum e_i = 0$ when there is a constant term.
- **"Show that $P$ is a projection" or "prove a property".** Use $P^2 = P$ and $P^T = P$ algebraically; for nullspace facts, the $\mathbf{x}^TA^TA\mathbf{x} = \|A\mathbf{x}\|^2$ trick; for orthogonality of subspaces, the "rows dotted with $\mathbf{x}$" observation.
- **"Apply Gram–Schmidt / find $QR$."** Work with unnormalised $\mathbf{A}, \mathbf{B}, \mathbf{C}$, check each new vector against all earlier ones, normalise at the end, and get $R = Q^TA$. Expect fractions; exams choose vectors so the arithmetic is clean.
- **True or false items** (very common at MIT): "if $Q$ has orthonormal columns then $QQ^T = I$" (false unless square), "every projection matrix is invertible" (false), "if $A^TA$ is invertible then $A$ is" (false: $A$ may be rectangular). Test each claim on a small rectangular example.

# Worked examples
::: example d1 | Projection onto a line
Project $\mathbf{b} = (2, 1, 3)$ onto the line through $\mathbf{a} = (1, 1, 1)$. Give $\mathbf{p}$, $\mathbf{e}$, the projection matrix, and the distance from $\mathbf{b}$ to the line.
--- solution
$\mathbf{a}^T\mathbf{b} = 2 + 1 + 3 = 6$ and $\mathbf{a}^T\mathbf{a} = 3$, so $\hat{x} = 6/3 = 2$ and $\mathbf{p} = 2(1, 1, 1) = (2, 2, 2)$.

$\mathbf{e} = \mathbf{b} - \mathbf{p} = (0, -1, 1)$. Check: $\mathbf{a}^T\mathbf{e} = 0 - 1 + 1 = 0$. ✓

$P = \dfrac{\mathbf{a}\mathbf{a}^T}{\mathbf{a}^T\mathbf{a}} = \dfrac13\begin{pmatrix} 1 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 1 & 1 \end{pmatrix}$. (It replaces every entry of $\mathbf{b}$ by the mean of the entries: averaging is a projection.)

Distance $= \|\mathbf{e}\| = \sqrt{0 + 1 + 1} = \sqrt2$.
:::

::: example d2 | Fitting a line, with the checks
Find the least squares line $b = C + Dt$ through $(-1, 1)$, $(0, 1)$, $(1, 3)$, $(2, 3)$. State the errors and the minimum squared error, and verify the error is orthogonal to the column space.
--- solution
The system is $A\mathbf{x} = \mathbf{b}$ with
$$A = \begin{pmatrix} 1 & -1 \\ 1 & 0 \\ 1 & 1 \\ 1 & 2 \end{pmatrix}, \quad \mathbf{b} = \begin{pmatrix} 1 \\ 1 \\ 3 \\ 3 \end{pmatrix}.$$
Normal equations: $A^TA = \begin{pmatrix} 4 & 2 \\ 2 & 6 \end{pmatrix}$ and $A^T\mathbf{b} = \begin{pmatrix} 8 \\ -1 + 0 + 3 + 6 \end{pmatrix} = \begin{pmatrix} 8 \\ 8 \end{pmatrix}$.

$\det(A^TA) = 24 - 4 = 20$, so $\begin{pmatrix} C \\ D \end{pmatrix} = \frac{1}{20}\begin{pmatrix} 6 & -2 \\ -2 & 4 \end{pmatrix}\begin{pmatrix} 8 \\ 8 \end{pmatrix} = \frac{1}{20}\begin{pmatrix} 32 \\ 16 \end{pmatrix} = \begin{pmatrix} 1.6 \\ 0.8 \end{pmatrix}$.

Best line: $b = 1.6 + 0.8t$. Fitted values $\mathbf{p} = (0.8, 1.6, 2.4, 3.2)$; errors $\mathbf{e} = (0.2, -0.6, 0.6, -0.2)$.

Checks: $\sum e_i = 0.2 - 0.6 + 0.6 - 0.2 = 0$ ✓; $\sum t_ie_i = -0.2 + 0 + 0.6 - 0.4 = 0$ ✓. So $A^T\mathbf{e} = \mathbf{0}$.

Minimum squared error $\|\mathbf{e}\|^2 = 0.04 + 0.36 + 0.36 + 0.04 = 0.8$.
:::

::: example d2 | Projection onto a plane, two ways
Find the projection matrix onto the plane $x - y - z = 0$ in $\mathbb{R}^3$, and the projection of $\mathbf{b} = (2, 3, 4)$.
--- solution
**Way 1 (via the normal).** The plane has normal $\mathbf{n} = (1, -1, -1)$ with $\mathbf{n}^T\mathbf{n} = 3$. Projecting onto the plane is the identity minus projecting onto the normal line:
$$P = I - \frac{\mathbf{n}\mathbf{n}^T}{3} = I - \frac13\begin{pmatrix} 1 & -1 & -1 \\ -1 & 1 & 1 \\ -1 & 1 & 1 \end{pmatrix} = \frac13\begin{pmatrix} 2 & 1 & 1 \\ 1 & 2 & -1 \\ 1 & -1 & 2 \end{pmatrix}.$$
**Way 2 (via a basis).** $(1, 1, 0)$ and $(1, 0, 1)$ satisfy $x - y - z = 0$ and are independent, so they span the plane. With them as columns, $A^TA = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$, $(A^TA)^{-1} = \frac13\begin{pmatrix} 2 & -1 \\ -1 & 2 \end{pmatrix}$, and $A(A^TA)^{-1}A^T$ gives the same $P$.

Projection: $P\mathbf{b} = \frac13(4 + 3 + 4,\ 2 + 6 - 4,\ 2 - 3 + 8) = (\tfrac{11}{3}, \tfrac43, \tfrac73)$. Check it lies in the plane: $\tfrac{11}3 - \tfrac43 - \tfrac73 = 0$ ✓. Error $(-\tfrac53, \tfrac53, \tfrac53) = -\tfrac53\mathbf{n}$, parallel to the normal ✓.

Checks on $P$: symmetric ✓; trace $= \tfrac{6}{3} = 2$, the dimension of the plane ✓.
:::

::: example d3 | Gram–Schmidt, QR and least squares
Let $\mathbf{a}_1 = (1, 1, 1)$ and $\mathbf{a}_2 = (0, 1, 1)$. Find $A = QR$, and use it to find the least squares solution of $A\mathbf{x} = \mathbf{b}$ for $\mathbf{b} = (1, 0, 2)$.
--- solution
**Gram–Schmidt.** $\mathbf{A}_1 = (1, 1, 1)$, $\mathbf{A}_1^T\mathbf{A}_1 = 3$, $\mathbf{A}_1^T\mathbf{a}_2 = 2$. So
$$\mathbf{A}_2 = (0, 1, 1) - \tfrac23(1, 1, 1) = (-\tfrac23, \tfrac13, \tfrac13), \qquad \mathbf{A}_2^T\mathbf{A}_2 = \tfrac49 + \tfrac19 + \tfrac19 = \tfrac23.$$
Check $\mathbf{A}_1^T\mathbf{A}_2 = 0$ ✓. Normalise: $\mathbf{q}_1 = \tfrac{1}{\sqrt3}(1, 1, 1)$, $\mathbf{q}_2 = \mathbf{A}_2/\sqrt{2/3} = \tfrac{1}{\sqrt6}(-2, 1, 1)$.

**$R = Q^TA$.** $r_{11} = \mathbf{q}_1^T\mathbf{a}_1 = \sqrt3$, $r_{12} = \mathbf{q}_1^T\mathbf{a}_2 = 2/\sqrt3$, $r_{22} = \mathbf{q}_2^T\mathbf{a}_2 = 2/\sqrt6$, and $r_{21} = \mathbf{q}_2^T\mathbf{a}_1 = 0$. So
$$A = \begin{pmatrix} \tfrac{1}{\sqrt3} & -\tfrac{2}{\sqrt6} \\ \tfrac{1}{\sqrt3} & \tfrac{1}{\sqrt6} \\ \tfrac{1}{\sqrt3} & \tfrac{1}{\sqrt6} \end{pmatrix}\begin{pmatrix} \sqrt3 & \tfrac{2}{\sqrt3} \\ 0 & \tfrac{2}{\sqrt6} \end{pmatrix}.$$
**Least squares.** $Q^T\mathbf{b} = \big(\tfrac{3}{\sqrt3},\ \tfrac{-2 + 0 + 2}{\sqrt6}\big) = (\sqrt3, 0)$. Back substitution in $R\hat{\mathbf{x}} = Q^T\mathbf{b}$: $\tfrac{2}{\sqrt6}\hat{x}_2 = 0$ gives $\hat{x}_2 = 0$; then $\sqrt3\,\hat{x}_1 = \sqrt3$ gives $\hat{x}_1 = 1$.

**Check by normal equations.** $A^TA = \begin{pmatrix} 3 & 2 \\ 2 & 2 \end{pmatrix}$, $A^T\mathbf{b} = (3, 2)$; $\hat{\mathbf{x}} = (1, 0)$ satisfies $3 + 0 = 3$ and $2 + 0 = 2$ ✓. The projection is $\mathbf{p} = (1, 1, 1)$ and $\mathbf{e} = (0, -1, 1)$, orthogonal to both columns ✓.
:::

::: example d3 | The projection that minimises over a subspace of polynomials
Find the constant $c$ that minimises $\int_0^1 (x^2 - c)^2\,dx$, and then the best straight line $c + dx$ approximating $x^2$ on $[0, 1]$ in the same sense, using the inner product $\langle f, g\rangle = \int_0^1 f g\,dx$.
--- solution
This is projection in a function space. Every proof in this lesson used only the inner product axioms, so the normal equations hold with dot products replaced by integrals.

**Constant.** Project $f = x^2$ onto the line spanned by $1$: $c = \dfrac{\langle 1, x^2\rangle}{\langle 1, 1\rangle} = \dfrac{1/3}{1} = \tfrac13$. (The mean value of $x^2$ on $[0, 1]$.)

**Line.** The basis is $1, x$. The "Gram matrix" (the analogue of $A^TA$) has entries $\langle 1, 1\rangle = 1$, $\langle 1, x\rangle = \tfrac12$, $\langle x, x\rangle = \tfrac13$, and the right-hand side is $\langle 1, x^2\rangle = \tfrac13$, $\langle x, x^2\rangle = \tfrac14$:
$$\begin{pmatrix} 1 & \tfrac12 \\ \tfrac12 & \tfrac13 \end{pmatrix}\begin{pmatrix} c \\ d \end{pmatrix} = \begin{pmatrix} \tfrac13 \\ \tfrac14 \end{pmatrix}.$$
The determinant is $\tfrac13 - \tfrac14 = \tfrac1{12}$, so $c = 12(\tfrac13 \cdot \tfrac13 - \tfrac12 \cdot \tfrac14) = 12 \cdot \tfrac{1}{72} = -\tfrac16$ and $d = 12(1 \cdot \tfrac14 - \tfrac12 \cdot \tfrac13) = 12 \cdot \tfrac1{12} = 1$.

Best line: $x - \tfrac16$. Check the error $e(x) = x^2 - x + \tfrac16$ is orthogonal to both basis functions: $\int_0^1 e\,dx = \tfrac13 - \tfrac12 + \tfrac16 = 0$ ✓ and $\int_0^1 xe\,dx = \tfrac14 - \tfrac13 + \tfrac1{12} = 0$ ✓.

(The Gram matrix here is the $2 \times 2$ Hilbert matrix, famous for being badly conditioned as its size grows: the continuous version of the warning in the computing section, and the reason orthogonal polynomials such as Legendre polynomials are used instead.)
:::

::: stretch | Minimum-norm solutions live in the row space
Let $A$ be $m \times n$ with rank $m$ (independent rows, so $m \le n$ and $A\mathbf{x} = \mathbf{b}$ has infinitely many solutions when $m < n$).

(a) Show that $AA^T$ is invertible.

(b) Show that $\mathbf{x}^+ = A^T(AA^T)^{-1}\mathbf{b}$ is a solution, and that it lies in the row space $C(A^T)$.

(c) Prove that $\mathbf{x}^+$ is the **unique** solution of smallest length: every other solution $\mathbf{x}$ has $\|\mathbf{x}\| > \|\mathbf{x}^+\|$.

(d) Find the minimum-norm solution of $x_1 + x_2 + 2x_3 = 6$.
--- solution
(a) Apply the lemma $N(M^TM) = N(M)$ with $M = A^T$, so that $M^TM = AA^T$: $N(AA^T) = N(A^T)$. The columns of $A^T$ are the rows of $A$, which are independent, so $N(A^T) = \{\mathbf{0}\}$ and the square matrix $AA^T$ is invertible.

(b) $A\mathbf{x}^+ = AA^T(AA^T)^{-1}\mathbf{b} = \mathbf{b}$. And $\mathbf{x}^+ = A^T\mathbf{y}$ with $\mathbf{y} = (AA^T)^{-1}\mathbf{b}$, a combination of the columns of $A^T$, so $\mathbf{x}^+ \in C(A^T)$.

(c) Let $\mathbf{x}$ be any solution. Then $A(\mathbf{x} - \mathbf{x}^+) = \mathbf{b} - \mathbf{b} = \mathbf{0}$, so $\mathbf{x} - \mathbf{x}^+ \in N(A)$. The nullspace is orthogonal to the row space, which contains $\mathbf{x}^+$. By Pythagoras,
$$\|\mathbf{x}\|^2 = \|\mathbf{x}^+ + (\mathbf{x} - \mathbf{x}^+)\|^2 = \|\mathbf{x}^+\|^2 + \|\mathbf{x} - \mathbf{x}^+\|^2,$$
which is strictly greater than $\|\mathbf{x}^+\|^2$ unless $\mathbf{x} = \mathbf{x}^+$. $\blacksquare$

(d) $A = (1\ 1\ 2)$, $AA^T = 6$, so $\mathbf{x}^+ = A^T \cdot \tfrac66 = (1, 1, 2)$, with $\|\mathbf{x}^+\|^2 = 6$. Check: $1 + 1 + 4 = 6$ ✓. Any other solution, such as $(6, 0, 0)$ with squared length 36, is longer.

This is the dual of least squares: least squares picks the best $\mathbf{p}$ in the column space when there are too many equations; the minimum-norm solution picks the shortest $\mathbf{x}$ (the one in the row space) when there are too few. The **pseudoinverse** $A^+$ of the SVD lesson does both at once, and it is what `numpy.linalg.lstsq` computes for rank-deficient problems.
:::

# Common mistakes
- **Writing $\mathbf{a}^T\mathbf{a}\,\mathbf{a}$ in the wrong order**, or confusing $\mathbf{a}\mathbf{a}^T$ (a matrix) with $\mathbf{a}^T\mathbf{a}$ (a number). Check sizes: $P$ must be $m \times m$.
- **"Simplifying" $A(A^TA)^{-1}A^T$ to $I$.** $(A^TA)^{-1} = A^{-1}(A^T)^{-1}$ only when $A$ is square and invertible.
- **Thinking $QQ^T = I$ for rectangular $Q$.** It is $Q^TQ = I$; $QQ^T$ is the projection onto $C(Q)$.
- **Measuring perpendicular distances** in a line fit. Least squares uses vertical errors, $b_i - (C + Dt_i)$.
- **Forgetting the column of ones**, which fits a line through the origin instead of the best line.
- **Skipping the orthogonality check** $A^T\mathbf{e} = \mathbf{0}$, which catches almost every arithmetic slip in thirty seconds.
- **In Gram–Schmidt, projecting onto the original $\mathbf{a}_i$** instead of the new orthogonal $\mathbf{A}_i$. The subtraction must use the vectors already made orthogonal.
- **Claiming two planes in $\mathbb{R}^3$ are orthogonal subspaces.** They share a line, so they cannot be.
- **Assuming $P^2 = P$ alone makes an orthogonal projection.** It also needs $P^T = P$.

# Exam technique
- Write the system $A\mathbf{x} = \mathbf{b}$ out in full before forming $A^TA$; examiners award a method mark for it and it prevents sign errors.
- For $2 \times 2$ normal equations, use the inverse formula $\frac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a\end{pmatrix}$; for $3 \times 3$, use elimination.
- Prefer the normal vector when projecting onto a hyperplane, and orthonormal bases whenever you have them: $\hat{\mathbf{x}} = Q^T\mathbf{b}$ needs no inversion.
- In proofs about nullspaces of $A^TA$, $AA^T$ or $A^TA + \lambda I$, reach for $\mathbf{x}^T(\cdot)\mathbf{x}$ and squared lengths.
- In true or false questions, test with a $2 \times 1$ or $3 \times 2$ matrix: rectangular counterexamples kill most false claims.
- State what you have shown at the end ("so $\mathbf{p} = \ldots$ is the closest point of $C(A)$ to $\mathbf{b}$"): proofs are marked for clarity.

# Board notes
- **MIT 18.06 (Strang):** Unit II of 18.06SC opens with four sessions: *Orthogonal vectors and subspaces*, *Projections onto subspaces*, *Projection matrices and least squares*, and *Orthogonal matrices and Gram–Schmidt*. The approach is matrix-first: $P = A(A^TA)^{-1}A^T$, fitting lines, and $A = QR$. Exam 2 covers this together with determinants.
- **Axler, *Linear Algebra Done Right*:** chapter 6 develops inner product spaces abstractly (6A inner products and norms, 6B orthonormal bases and Gram–Schmidt, 6C orthogonal complements and minimisation problems). This is the style of Cambridge Part IA Vectors and Matrices and of German *Lineare Algebra II*, where Euclidean and unitary spaces come after determinants and eigenvalues.
- **Stanford (Math 51, CS229) and machine learning courses:** least squares is introduced as linear regression, with the calculus derivation and the gradient $2A^TA\mathbf{x} - 2A^T\mathbf{b}$ leading on to gradient descent.
- **Numerical analysis courses** (Cambridge Part IB Numerical Analysis, MIT 18.335) take up the computing section: Householder QR, modified Gram–Schmidt and the squared condition number.
- **A-level comparison:** A-level Further Mathematics uses the scalar product for angles and perpendicular distances in $\mathbb{R}^3$ and A-level Statistics gives the regression line formulas, but neither connects them. University courses expect the general $\mathbb{R}^m$ picture and proofs.

# Connections
- **Previous lesson:** *Vector spaces and the four subspaces* gave the dimensions of the four subspaces; this lesson adds the right angles between them, completing the Fundamental Theorem.
- **Next lesson:** *Determinants*. Orthogonal matrices have determinant $\pm 1$, and $\det(A^TA)$ is the squared volume of the parallelepiped spanned by the columns of $A$.
- **Eigenvalues:** symmetric matrices (like $P$ and $A^TA$) have orthonormal eigenvector bases, the spectral theorem; projections have eigenvalues 0 and 1 only.
- **Singular value decomposition:** orthonormal bases for all four subspaces at once, the pseudoinverse, the condition number, and the best low-rank approximation.
- **Probability and statistics:** least squares is the maximum likelihood estimate under independent Gaussian errors; the residual orthogonality is why the regression sum of squares splits as explained plus residual.
- **Multivariable calculus:** the gradient derivation of the normal equations; the Hessian $2A^TA$ explains why the bowl has a single minimum.
- **Numerical methods and floating point:** condition numbers and backward stability.

# Summary
- $\mathbf{x} \perp \mathbf{y}$ means $\mathbf{x}^T\mathbf{y} = 0$, the exact condition for Pythagoras. Cauchy–Schwarz $|\mathbf{x}^T\mathbf{y}| \le \|\mathbf{x}\|\|\mathbf{y}\|$ (equality iff parallel) defines angles in any dimension.
- $N(A) = C(A^T)^\perp$ in $\mathbb{R}^n$ and $N(A^T) = C(A)^\perp$ in $\mathbb{R}^m$, because $A\mathbf{x} = \mathbf{0}$ says $\mathbf{x}$ is perpendicular to every row.
- Projection onto a line: $\hat{x} = \mathbf{a}^T\mathbf{b}/\mathbf{a}^T\mathbf{a}$, $P = \mathbf{a}\mathbf{a}^T/\mathbf{a}^T\mathbf{a}$.
- Projection onto $C(A)$: normal equations $A^TA\hat{\mathbf{x}} = A^T\mathbf{b}$, $P = A(A^TA)^{-1}A^T$, $P^2 = P = P^T$, and $I - P$ projects onto $N(A^T)$. $A^TA$ is invertible iff the columns of $A$ are independent, since $N(A^TA) = N(A)$.
- Least squares minimises $\|A\mathbf{x} - \mathbf{b}\|^2$; geometry, calculus and splitting $\mathbf{b} = \mathbf{p} + \mathbf{e}$ all give the normal equations. With a constant term, residuals sum to zero.
- Orthonormal columns: $Q^TQ = I$, $\hat{\mathbf{x}} = Q^T\mathbf{b}$, $P = QQ^T$; square $Q$ has $Q^{-1} = Q^T$ and preserves lengths.
- Gram–Schmidt subtracts projections onto earlier orthogonal vectors and gives $A = QR$ with $R$ upper triangular; least squares becomes $R\hat{\mathbf{x}} = Q^T\mathbf{b}$.
- On a computer, $\kappa(A^TA) = \kappa(A)^2$, so use QR (Householder) or the SVD, not the normal equations, for ill-conditioned problems.

# Sources
- MIT 18.06SC Linear Algebra, Fall 2011 (Gilbert Strang), Unit II, sessions *Orthogonal vectors and subspaces*, *Projections onto subspaces*, *Projection matrices and least squares*, and *Orthogonal matrices and Gram–Schmidt*: lecture videos, summary notes, problem-solving videos and exercises with solutions. https://ocw.mit.edu/18-06SCF11
- MIT 18.06 course page (current notes and past exams). https://web.mit.edu/18.06/www/
- Gilbert Strang, *Introduction to Linear Algebra* (5th edition), Chapter 4: sections 4.1 (orthogonality of the four subspaces), 4.2 (projections), 4.3 (least squares approximations) and 4.4 (orthonormal bases and Gram–Schmidt).
- Sheldon Axler, *Linear Algebra Done Right* (4th edition), Chapter 6: 6A (inner products and norms, including the Cauchy–Schwarz and triangle inequalities), 6B (orthonormal bases, the Gram–Schmidt procedure), 6C (orthogonal complements, orthogonal projection and minimisation problems). https://linear.axler.net/
- 3Blue1Brown, *Essence of Linear Algebra*, chapter 9 (dot products and duality). https://3blue1brown.com/topics/linear-algebra
- Deisenroth, Faisal and Ong, *Mathematics for Machine Learning*, Chapter 3 (analytic geometry: norms, inner products, angles and orthogonality, orthonormal bases, orthogonal projections, section 3.8) and Chapter 9 (linear regression, the least squares estimator). https://mml-book.com
- MIT 18.065 *Matrix Methods in Data Analysis, Signal Processing and Machine Learning* (Strang, 2018), lectures on least squares and its four solution methods (normal equations, Gram–Schmidt, the pseudoinverse and the SVD). https://ocw.mit.edu/courses/18-065-matrix-methods-in-data-analysis-signal-processing-and-machine-learning-spring-2018/
- Every computation in this lesson (the projections, projection matrices, line and parabola fits, Gram–Schmidt vectors, $QR$ factorisations, the function-space projection, the stretch problem and every question's answer) was checked in Python with SymPy, and both code blocks were run and print the outputs shown.

# Retrieval
Q: What is the condition for $\|\mathbf{x} + \mathbf{y}\|^2 = \|\mathbf{x}\|^2 + \|\mathbf{y}\|^2$?
A: $\mathbf{x}^T\mathbf{y} = 0$, that is, $\mathbf{x}$ and $\mathbf{y}$ are orthogonal.

Q: State the Cauchy–Schwarz inequality and its equality case.
A: $|\mathbf{x}^T\mathbf{y}| \le \|\mathbf{x}\|\,\|\mathbf{y}\|$, with equality exactly when one vector is a multiple of the other.

Q: Which subspace is the orthogonal complement of the row space of $A$?
A: The nullspace $N(A)$, in $\mathbb{R}^n$. (And $N(A^T)$ is the orthogonal complement of $C(A)$ in $\mathbb{R}^m$.)

Q: Projection of $\mathbf{b}$ onto the line through $\mathbf{a}$?
A: $\mathbf{p} = \dfrac{\mathbf{a}^T\mathbf{b}}{\mathbf{a}^T\mathbf{a}}\mathbf{a}$, with matrix $P = \mathbf{a}\mathbf{a}^T/\mathbf{a}^T\mathbf{a}$.

Q: What are the normal equations?
A: $A^TA\hat{\mathbf{x}} = A^T\mathbf{b}$, which say the error $\mathbf{b} - A\hat{\mathbf{x}}$ is orthogonal to every column of $A$.

Q: When is $A^TA$ invertible, and why?
A: Exactly when $A$ has independent columns, because $N(A^TA) = N(A)$ (from $\mathbf{x}^TA^TA\mathbf{x} = \|A\mathbf{x}\|^2$).

Q: Which two algebraic properties characterise an orthogonal projection matrix?
A: $P^2 = P$ and $P^T = P$.

Q: What does $I - P$ project onto?
A: The orthogonal complement of $C(A)$, which is the left nullspace $N(A^T)$.

Q: For $Q$ with orthonormal columns, what are $Q^TQ$ and $QQ^T$?
A: $Q^TQ = I$; $QQ^T$ is the projection onto $C(Q)$ (equal to $I$ only if $Q$ is square).

Q: Why is $R$ upper triangular in $A = QR$?
A: Gram–Schmidt builds $\mathbf{q}_j$ from $\mathbf{a}_1, \ldots, \mathbf{a}_j$ only, so $\mathbf{a}_j$ is a combination of $\mathbf{q}_1, \ldots, \mathbf{q}_j$, and $r_{ij} = \mathbf{q}_i^T\mathbf{a}_j = 0$ for $i > j$.

Q: Why do residuals of a least squares line sum to zero?
A: The column of ones is in $A$, so $A^T\mathbf{e} = \mathbf{0}$ includes $\mathbf{1}^T\mathbf{e} = 0$.

Q: Why avoid the normal equations for ill-conditioned problems?
A: $\kappa(A^TA) = \kappa(A)^2$, so forming $A^TA$ doubles the digits lost; use QR or the SVD.

# Questions
::: q mcq d1 id=ols-01 sec=1
A scientist records 500 measurements and wants to fit $b = C + Dt$. Why does the system $A\mathbf{x} = \mathbf{b}$ (500 equations, 2 unknowns) almost never have an exact solution?
- [ ] Because $A$ is not square, so it has no inverse
- [x] Because $\mathbf{b}$ almost never lies in the two-dimensional column space of $A$ inside $\mathbb{R}^{500}$
- [ ] Because the columns of $A$ are dependent
- [ ] Because $A^TA$ is singular
--- explanation
Solvability means $\mathbf{b} \in C(A)$, and with noise $\mathbf{b}$ is almost never on that plane. Being non-square does not by itself prevent solutions (a consistent system can be rectangular). The columns $\mathbf{1}$ and $\mathbf{t}$ are independent when the times differ, so $A^TA$ is invertible.
:::

::: q numeric d1 id=ols-02 sec=2 answer=8 tol=0
Compute $\mathbf{u}^T\mathbf{w}$ for $\mathbf{u} = (1, 2, 3)$ and $\mathbf{w} = (4, -1, 2)$.
--- explanation
$4 - 2 + 6 = 8$.
:::

::: q numeric d2 id=ols-03 sec=2 answer=62.19 tol=0.1
Find the angle in degrees between $(1, 2, 3)$ and $(4, -1, 2)$, to 2 decimal places.
--- explanation
$\cos\theta = 8/(\sqrt{14}\sqrt{21}) = 8/\sqrt{294} \approx 0.4666$, so $\theta \approx 62.19^\circ$.
:::

::: q mcq d2 id=ols-04 sec=2 kind=detail
In the Cauchy–Schwarz inequality $|\mathbf{x}^T\mathbf{y}| \le \|\mathbf{x}\|\,\|\mathbf{y}\|$, when does equality hold?
- [ ] Only when $\mathbf{x} = \mathbf{y}$
- [ ] Only when $\mathbf{x} \perp \mathbf{y}$
- [x] Exactly when one vector is a scalar multiple of the other
- [ ] Only when both vectors are unit vectors
--- explanation
In the proof, equality means $\|\mathbf{x} - t\mathbf{y}\| = 0$, so $\mathbf{x} = t\mathbf{y}$ (or $\mathbf{y} = \mathbf{0}$). Orthogonal non-zero vectors give $0 < \|\mathbf{x}\|\|\mathbf{y}\|$, strict inequality. Equal vectors are a special case of parallel, not the whole condition; unit length is irrelevant.
:::

::: q mcq d2 id=ols-05 sec=3 kind=detail
For an $m \times n$ matrix $A$, which pair consists of orthogonal complements in $\mathbb{R}^m$?
- [ ] The row space and the nullspace
- [x] The column space and the left nullspace
- [ ] The column space and the nullspace
- [ ] The row space and the left nullspace
--- explanation
$C(A)$ and $N(A^T)$ both live in $\mathbb{R}^m$ and are complements. The row space and nullspace are complements too, but in $\mathbb{R}^n$. The other pairs live in different spaces when $m \ne n$, so they cannot even be compared.
:::

::: q numeric d1 id=ols-06 sec=3 answer=5 tol=0
A $5 \times 8$ matrix has rank 3. What is the dimension of the orthogonal complement of its row space?
--- explanation
The complement of the row space in $\mathbb{R}^8$ is the nullspace, of dimension $n - r = 8 - 3 = 5$.
:::

::: q mcq d3 id=ols-07 sec=3
Which condition on $\mathbf{b}$ is necessary and sufficient for $A\mathbf{x} = \mathbf{b}$ to have a solution?
- [ ] $\mathbf{b}$ is orthogonal to every vector in $N(A)$
- [x] $\mathbf{y}^T\mathbf{b} = 0$ for every $\mathbf{y}$ with $A^T\mathbf{y} = \mathbf{0}$
- [ ] $A^T\mathbf{b} = \mathbf{0}$
- [ ] $\mathbf{b}$ is in the row space of $A$
--- explanation
$C(A) = N(A^T)^\perp$, so $\mathbf{b} \in C(A)$ exactly when $\mathbf{b}$ is orthogonal to the left nullspace. $N(A)$ is in $\mathbb{R}^n$, not where $\mathbf{b}$ lives. $A^T\mathbf{b} = \mathbf{0}$ says $\mathbf{b}$ is in the left nullspace, the opposite. The row space is the wrong space.
:::

::: q numeric d1 id=ols-08 sec=4 answer=2 tol=0
Project $\mathbf{b} = (2, 1, 3)$ onto the line through $\mathbf{a} = (1, 1, 1)$. What is the scalar $\hat{x}$ with $\mathbf{p} = \hat{x}\mathbf{a}$?
--- explanation
$\hat{x} = \mathbf{a}^T\mathbf{b}/\mathbf{a}^T\mathbf{a} = 6/3 = 2$ (worked example 1).
:::

::: q mcq d2 id=ols-09 sec=4 kind=detail
Let $P = \mathbf{a}\mathbf{a}^T/\mathbf{a}^T\mathbf{a}$ for a non-zero $\mathbf{a} \in \mathbb{R}^3$. Which statement is **false**?
- [ ] $P$ has rank 1
- [ ] $P^2 = P$
- [ ] $P$ is unchanged if $\mathbf{a}$ is replaced by $5\mathbf{a}$
- [x] $P$ is invertible
--- explanation
A rank-one $3 \times 3$ matrix is singular: many vectors project to the same point. The other three are proved in the lesson (scaling $\mathbf{a}$ by 5 multiplies numerator and denominator by 25).
:::

::: q numeric d2 id=ols-10 sec=4 answer=0.2222 tol=0.001
For $\mathbf{b} = (1, 1, 1)$ and $\mathbf{a} = (1, 2, 2)$, what is the minimum of $\|\mathbf{b} - x\mathbf{a}\|^2$ over real $x$? Give a decimal to 4 places.
--- explanation
$E(x) = 9x^2 - 10x + 3$ is minimised at $x = 5/9$ with value $3 - 25/9 = 2/9 \approx 0.2222$. Equivalently $\|\mathbf{e}\|^2 = (16 + 1 + 1)/81$.
:::

::: q mcq d1 id=ols-11 sec=5
Which equation determines the least squares solution $\hat{\mathbf{x}}$ of $A\mathbf{x} = \mathbf{b}$?
- [ ] $AA^T\hat{\mathbf{x}} = \mathbf{b}$
- [x] $A^TA\hat{\mathbf{x}} = A^T\mathbf{b}$
- [ ] $A\hat{\mathbf{x}} = A^T\mathbf{b}$
- [ ] $A^T\hat{\mathbf{x}} = \mathbf{b}$
--- explanation
The error must be orthogonal to the columns: $A^T(\mathbf{b} - A\hat{\mathbf{x}}) = \mathbf{0}$. The other options have mismatched sizes for a general $m \times n$ matrix ($AA^T$ is $m \times m$, while $\hat{\mathbf{x}}$ is in $\mathbb{R}^n$).
:::

::: q mcq d2 id=ols-12 sec=5 kind=detail
Which condition is equivalent to $A^TA$ being invertible?
- [ ] $A$ is square
- [ ] $A$ has independent rows
- [x] $A$ has independent columns
- [ ] $A^TA$ is symmetric
--- explanation
$N(A^TA) = N(A)$, so $A^TA$ is invertible exactly when $N(A) = \{\mathbf{0}\}$. A $3 \times 2$ matrix with independent columns is not square but works. Independent rows give $AA^T$ invertible instead. $A^TA$ is always symmetric.
:::

::: q numeric d2 id=ols-13 sec=5 answer=2 tol=0 kind=detail
$P$ is the projection matrix onto a two-dimensional subspace of $\mathbb{R}^5$. What is the trace of $P$?
--- explanation
The trace of a projection equals its rank, the dimension of the subspace: 2. (In worked example 3 the plane in $\mathbb{R}^3$ gave trace 2 too.)
:::

::: q mcq d3 id=ols-14 sec=5
$P$ projects onto $C(A)$. Onto which subspace does $I - P$ project?
- [ ] $N(A)$
- [ ] $C(A^T)$
- [x] $N(A^T)$
- [ ] $C(A)$ again
--- explanation
$(I - P)\mathbf{b} = \mathbf{e}$, which is orthogonal to $C(A)$, so it lies in $C(A)^\perp = N(A^T)$. $N(A)$ and $C(A^T)$ live in $\mathbb{R}^n$, not $\mathbb{R}^m$.
:::

::: q numeric d2 id=ols-15 sec=6 answer=1.5 tol=0.001
Find the slope $D$ of the least squares line $b = C + Dt$ through $(0, 2)$, $(1, 2)$, $(2, 5)$.
--- explanation
$A^TA = \begin{pmatrix} 3 & 3 \\ 3 & 5\end{pmatrix}$, $A^T\mathbf{b} = (9, 12)$, determinant 6, so $D = (3 \cdot 12 - 3 \cdot 9)/6 = 1.5$ (and $C = 1.5$). Residuals $(0.5, -1, 0.5)$ sum to zero.
:::

::: q mcq d2 id=ols-16 sec=6 kind=detail
In which situation are the least squares residuals guaranteed to sum to zero?
- [ ] Always
- [x] When the model includes a constant term, so $A$ has a column of ones
- [ ] Only when the data lie exactly on a line
- [ ] When the line is forced through the origin
--- explanation
$A^T\mathbf{e} = \mathbf{0}$ includes $\mathbf{1}^T\mathbf{e} = 0$ only if $\mathbf{1}$ is a column. A line through the origin has no such column and its residuals need not sum to zero.
:::

::: q numeric d2 id=ols-17 sec=6 answer=2.7 tol=0.001 kind=detail
In the lesson's worked fit to $(0, 1), (1, 3), (2, 2), (3, 5)$, what is the minimum sum of squared errors?
--- explanation
The line $1.1 + 1.1t$ leaves errors $(-0.1, 0.8, -1.3, 0.6)$, with squares summing to $0.01 + 0.64 + 1.69 + 0.36 = 2.7$. (The parabola fit reduced it to 2.45.)
:::

::: q mcq d1 id=ols-18 sec=7
$Q$ is a square matrix with orthonormal columns. Which is true?
- [ ] $Q$ is symmetric
- [x] $Q^{-1} = Q^T$
- [ ] $\det Q = 1$
- [ ] $Q^2 = I$
--- explanation
$Q^TQ = I$ with $Q$ square gives $Q^{-1} = Q^T$. A rotation by $30^\circ$ is not symmetric and does not square to $I$; a reflection has determinant $-1$.
:::

::: q mcq d2 id=ols-19 sec=7 kind=detail
For a unit vector $\mathbf{u}$, which property does the Householder matrix $H = I - 2\mathbf{u}\mathbf{u}^T$ **not** have?
- [ ] $H^T = H$
- [ ] $H^2 = I$
- [ ] $H\mathbf{u} = -\mathbf{u}$
- [x] $\det H = 1$
--- explanation
$H$ is a reflection, so $\det H = -1$ (the eigenvalue $-1$ along $\mathbf{u}$ and $+1$ on the perpendicular hyperplane). It is symmetric, orthogonal and its own inverse.
:::

::: q numeric d2 id=ols-20 sec=7 answer=20 tol=0
$\mathbf{q}_1 = \tfrac12(1, 1, 1, 1)$ and $\mathbf{q}_2 = \tfrac12(1, -1, 1, -1)$. Let $\mathbf{p}$ be the projection of $\mathbf{b} = (4, 0, 2, 2)$ onto their span. Find $\|\mathbf{p}\|^2$.
--- explanation
$\hat{\mathbf{x}} = Q^T\mathbf{b} = (4, 2)$, and with an orthonormal basis $\|\mathbf{p}\|^2 = 4^2 + 2^2 = 20$. Indeed $\mathbf{p} = (3, 1, 3, 1)$.
:::

::: q numeric d2 id=ols-21 sec=8 answer=1.5 tol=0.001
Apply Gram–Schmidt to $\mathbf{a} = (1, 0, 1)$, $\mathbf{b} = (1, 1, 0)$ without normalising. What is $\mathbf{B}^T\mathbf{B}$ for the second vector $\mathbf{B}$?
--- explanation
$\mathbf{B} = \mathbf{b} - \tfrac{1}{2}\mathbf{a} = (\tfrac12, 1, -\tfrac12)$, so $\mathbf{B}^T\mathbf{B} = \tfrac14 + 1 + \tfrac14 = 1.5$.
:::

::: q mcq d2 id=ols-22 sec=8 kind=detail
In Gram–Schmidt, what must be subtracted from $\mathbf{a}_3$ to form $\mathbf{A}_3$?
- [ ] Its projections onto the original $\mathbf{a}_1$ and $\mathbf{a}_2$
- [x] Its projections onto the already orthogonalised $\mathbf{A}_1$ and $\mathbf{A}_2$
- [ ] Its projection onto $\mathbf{a}_1 + \mathbf{a}_2$
- [ ] Only its projection onto $\mathbf{A}_2$
--- explanation
Separate projections add up to the projection onto the span only when the directions are orthogonal, so the subtraction must use $\mathbf{A}_1, \mathbf{A}_2$. Using the original $\mathbf{a}_i$ (when they are not orthogonal) leaves a vector that is not orthogonal to them.
:::

::: q mcq d2 id=ols-23 sec=9 kind=detail
Why do numerical libraries avoid solving least squares problems through $A^TA$ when $A$ is ill-conditioned?
- [ ] $A^TA$ is not symmetric in floating point
- [x] $\kappa(A^TA) = \kappa(A)^2$, so about twice as many digits are lost
- [ ] Forming $A^TA$ costs more than a QR factorisation
- [ ] The normal equations give a different answer in exact arithmetic
--- explanation
Squaring the condition number is the problem (the Läuchli example loses $\varepsilon^2$ entirely). Forming $A^TA$ is in fact cheaper than Householder QR, and in exact arithmetic all methods agree.
:::

::: q mcq d2 id=ols-24 sec=9
Which method does `numpy.linalg.lstsq` use, which also handles rank-deficient $A$?
- [ ] Classical Gram–Schmidt
- [ ] Cramer's rule on the normal equations
- [x] The singular value decomposition
- [ ] Gaussian elimination on $A$ directly
--- explanation
NumPy calls LAPACK's SVD-based `gelsd`, returning the minimum-norm least squares solution when $A$ lacks full column rank. Classical Gram–Schmidt is unstable, and Cramer's rule is never used numerically.
:::

::: q mcq d2 id=ols-25 sec=10
In a true or false section you see: "If $Q$ is $4 \times 2$ with orthonormal columns, then $QQ^T = I$." What is the best response?
- [ ] True, because $Q^TQ = I$ implies $QQ^T = I$
- [x] False: $QQ^T$ is the $4 \times 4$ projection onto $C(Q)$, which has rank 2
- [ ] True, because orthogonal matrices satisfy both
- [ ] False, because $Q^TQ$ is not the identity either
--- explanation
$Q^TQ = I_2$ holds, but $QQ^T$ has rank at most 2, so it cannot be $I_4$. "Orthogonal matrix" refers to square $Q$ only.
:::

::: q written d3 id=ols-26 sec=2 marks=4
Prove the Cauchy–Schwarz inequality $|\mathbf{x}^T\mathbf{y}| \le \|\mathbf{x}\|\,\|\mathbf{y}\|$ for vectors in $\mathbb{R}^n$.
--- markscheme
- B1 Deals with $\mathbf{y} = \mathbf{0}$ separately.
- M1 Considers $\|\mathbf{x} - t\mathbf{y}\|^2 \ge 0$ and expands as $\|\mathbf{x}\|^2 - 2t\mathbf{x}^T\mathbf{y} + t^2\|\mathbf{y}\|^2$.
- M1 Chooses $t = \mathbf{x}^T\mathbf{y}/\|\mathbf{y}\|^2$ (or uses the discriminant of the quadratic in $t$).
- A1 Simplifies to $(\mathbf{x}^T\mathbf{y})^2 \le \|\mathbf{x}\|^2\|\mathbf{y}\|^2$ and concludes.
--- model
If $\mathbf{y} = \mathbf{0}$ both sides are 0. Otherwise, for all real $t$, $0 \le \|\mathbf{x} - t\mathbf{y}\|^2 = \|\mathbf{x}\|^2 - 2t\,\mathbf{x}^T\mathbf{y} + t^2\|\mathbf{y}\|^2$. Put $t = \mathbf{x}^T\mathbf{y}/\|\mathbf{y}\|^2$: $0 \le \|\mathbf{x}\|^2 - (\mathbf{x}^T\mathbf{y})^2/\|\mathbf{y}\|^2$. Multiplying by $\|\mathbf{y}\|^2 > 0$ gives $(\mathbf{x}^T\mathbf{y})^2 \le \|\mathbf{x}\|^2\|\mathbf{y}\|^2$, and taking non-negative square roots gives the result. $\blacksquare$
--- explanation
The discriminant route: a quadratic in $t$ that is never negative has discriminant $4(\mathbf{x}^T\mathbf{y})^2 - 4\|\mathbf{x}\|^2\|\mathbf{y}\|^2 \le 0$. Either earns full marks.
:::

::: q written d2 id=ols-27 sec=5 marks=5
Prove that $N(A^TA) = N(A)$ for any real matrix $A$, and deduce that $A^TA$ is invertible when the columns of $A$ are independent.
--- markscheme
- B1 $N(A) \subseteq N(A^TA)$: $A\mathbf{x} = \mathbf{0} \Rightarrow A^TA\mathbf{x} = \mathbf{0}$.
- M1 For $A^TA\mathbf{x} = \mathbf{0}$, multiplies by $\mathbf{x}^T$.
- A1 Obtains $\|A\mathbf{x}\|^2 = 0$ and hence $A\mathbf{x} = \mathbf{0}$.
- M1 Independent columns means $N(A) = \{\mathbf{0}\}$, so $N(A^TA) = \{\mathbf{0}\}$.
- A1 Concludes the square matrix $A^TA$ is invertible.
--- model
If $A\mathbf{x} = \mathbf{0}$ then $A^TA\mathbf{x} = \mathbf{0}$. Conversely if $A^TA\mathbf{x} = \mathbf{0}$ then $0 = \mathbf{x}^TA^TA\mathbf{x} = (A\mathbf{x})^T(A\mathbf{x}) = \|A\mathbf{x}\|^2$, so $A\mathbf{x} = \mathbf{0}$. Hence $N(A^TA) = N(A)$. If the columns of $A$ are independent, $N(A) = \{\mathbf{0}\}$, so the $n \times n$ matrix $A^TA$ has trivial nullspace and is therefore invertible. $\blacksquare$
--- explanation
The key move is turning a vector equation into a squared length. Over the complex numbers the same proof works with the conjugate transpose.
:::

::: q written d3 id=ols-28 sec=8 marks=6
Apply Gram–Schmidt to $\mathbf{a}_1 = (1, 1, 1)$, $\mathbf{a}_2 = (0, 1, 1)$ to find orthonormal $\mathbf{q}_1, \mathbf{q}_2$, and write $A = QR$. Hence find the projection of $\mathbf{b} = (3, 0, 0)$ onto the plane spanned by $\mathbf{a}_1, \mathbf{a}_2$.
--- markscheme
- M1 $\mathbf{A}_2 = \mathbf{a}_2 - \frac{\mathbf{a}_1^T\mathbf{a}_2}{\mathbf{a}_1^T\mathbf{a}_1}\mathbf{a}_1$ with ratio $\tfrac23$.
- A1 $\mathbf{A}_2 = (-\tfrac23, \tfrac13, \tfrac13)$, so $\mathbf{q}_1 = \tfrac{1}{\sqrt3}(1, 1, 1)$, $\mathbf{q}_2 = \tfrac{1}{\sqrt6}(-2, 1, 1)$.
- M1 $R = Q^TA$ (or reading coefficients from the algorithm).
- A1 $R = \begin{pmatrix} \sqrt3 & 2/\sqrt3 \\ 0 & 2/\sqrt6\end{pmatrix}$.
- M1 Uses $\mathbf{p} = (\mathbf{q}_1^T\mathbf{b})\mathbf{q}_1 + (\mathbf{q}_2^T\mathbf{b})\mathbf{q}_2$.
- A1 $\mathbf{p} = (1, 1, 1) + (2, -1, -1) = (3, 0, 0)$, with the observation that $\mathbf{b}$ already lies in the plane.
--- model
$\mathbf{A}_1 = (1, 1, 1)$; $\mathbf{a}_1^T\mathbf{a}_2 = 2$, $\mathbf{a}_1^T\mathbf{a}_1 = 3$, so $\mathbf{A}_2 = (0, 1, 1) - \tfrac23(1, 1, 1) = (-\tfrac23, \tfrac13, \tfrac13)$, with $\|\mathbf{A}_2\| = \sqrt{2/3}$. So $\mathbf{q}_1 = \tfrac{1}{\sqrt3}(1, 1, 1)$, $\mathbf{q}_2 = \tfrac{1}{\sqrt6}(-2, 1, 1)$. Then $R = Q^TA = \begin{pmatrix} \sqrt3 & 2/\sqrt3 \\ 0 & 2/\sqrt6 \end{pmatrix}$. For $\mathbf{b} = (3, 0, 0)$: $\mathbf{q}_1^T\mathbf{b} = \sqrt3$ and $\mathbf{q}_2^T\mathbf{b} = -6/\sqrt6 = -\sqrt6$, so $\mathbf{p} = \sqrt3\,\mathbf{q}_1 - \sqrt6\,\mathbf{q}_2 = (1, 1, 1) + (2, -1, -1) = (3, 0, 0) = \mathbf{b}$. Indeed $\mathbf{b} = 3\mathbf{a}_1 - 3\mathbf{a}_2$ lies in the plane, so its projection is itself and the error is zero.
--- explanation
A projection that returns $\mathbf{b}$ unchanged is a signal to check whether $\mathbf{b}$ was already in the subspace; here it was. Always verify with $Q^TQ = I$ and $QR = A$.
:::
