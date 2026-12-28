---
id: uni.linear-algebra-mit-18-06.vector-spaces-and-the-four-subspaces
title: Vector spaces and the four subspaces
version: 1
updated: 2026-12-28
minutes: 140
---
# Objectives
- State the definition of a vector space and of a subspace, and use the subspace test to decide quickly whether a set is a subspace.
- Define the column space $C(A)$ and nullspace $N(A)$ of a matrix, prove that they are subspaces, and connect them to the existence and uniqueness of solutions of $A\mathbf{x} = \mathbf{b}$.
- Reduce any matrix to reduced row echelon form $R$, identify pivot and free variables, and write down the special solutions that span $N(A)$.
- Find the complete solution $\mathbf{x} = \mathbf{x}_p + \mathbf{x}_n$ of $A\mathbf{x} = \mathbf{b}$ and classify every system by its rank into one of four cases.
- Define linear independence, span, basis and dimension; prove that dimension is well defined.
- Find bases and dimensions of all four fundamental subspaces, prove the rank–nullity theorem and that row rank equals column rank, and prove $N(A) \perp C(A^T)$.
- Apply the four subspaces to the incidence matrix of a graph, deriving Kirchhoff's laws and Euler's formula $m - n + 1$ for independent loops.

# Prerequisites
- *Vectors, matrices and elimination*: linear combinations, the column picture of $A\mathbf{x} = \mathbf{b}$, Gaussian elimination, pivots, singular systems, transposes.
- Proof by contradiction and the structure of uniqueness proofs, as in *Proof methods and well-ordering*.
- Basic graph vocabulary (nodes, edges, connected, cycle) from *Graph theory*; helpful for section 8 but not essential.

# The two questions every linear system asks
The previous lesson solved square systems with one solution. Real systems are rarely so tidy. A data set gives more equations than unknowns. An underdetermined model gives fewer. A network of $m$ wires and $n$ junctions gives an $m \times n$ matrix with no reason to be square. For every such system, two questions come first.

1. **Existence.** For which right-hand sides $\mathbf{b}$ does $A\mathbf{x} = \mathbf{b}$ have a solution?
2. **Uniqueness.** When a solution exists, is it the only one, and if not, what do all the solutions look like?

This lesson answers both questions completely, for every matrix, and the answers are geometric. The set of $\mathbf{b}$ for which a solution exists is a **subspace** called the column space. The freedom in the solution is described by another subspace, the nullspace. Those two, together with the corresponding pair for $A^T$, are Strang's **four fundamental subspaces**, and he calls the theorem relating them the *Fundamental Theorem of Linear Algebra*. MIT 18.06 builds its whole first unit towards it (lectures 5 to 10 of 18.06SC); Axler's *Linear Algebra Done Right* proves its abstract form, the fundamental theorem of linear maps, in Chapter 3; Cambridge's IA Vectors and Matrices and German *Lineare Algebra I* courses prove it as the rank–nullity theorem; and machine learning uses it constantly, because the singular value decomposition is nothing more than the four subspaces with the best possible bases chosen for them.

For a computer scientist the payoff is concrete. Whether a least squares problem has a unique answer, whether a set of features in a model is redundant, whether a network has loops, whether a system of constraints is consistent, how many degrees of freedom a robot arm has: all of these are statements about the dimensions of the four subspaces.

The language of this lesson (span, independence, basis, dimension) is also the language of the rest of mathematics. You will meet it again in coding theory (a linear code is a subspace of a vector space over the field with two elements), in differential equations (the solutions of a linear ODE form a vector space), in quantum computing (states are vectors in a space of dimension $2^n$), and in functional programming (where "linear" ideas appear in type systems and semantics). Learning it precisely now is an investment that pays across the whole degree.

Pause and predict: a $3 \times 5$ matrix has more unknowns than equations. Must $A\mathbf{x} = \mathbf{0}$ have a non-zero solution? Must $A\mathbf{x} = \mathbf{b}$ have a solution for every $\mathbf{b}$?

# Vector spaces and subspaces
**The idea.** $\mathbb{R}^n$ is the model, but many other collections of objects can be added and scaled with the same rules: matrices of a given size, polynomials, functions, solutions of a linear differential equation, sequences. A vector space is any collection where the rules work, and then every theorem proved from the rules applies to all of them at once.

**Definition.** A (real) **vector space** is a set $V$ with an addition $\mathbf{u} + \mathbf{v}$ and a scalar multiplication $c\mathbf{v}$ (for real $c$) such that, for all $\mathbf{u}, \mathbf{v}, \mathbf{w} \in V$ and real $a, b$:
1. $\mathbf{u} + \mathbf{v} \in V$ and $c\mathbf{v} \in V$ (closure);
2. $\mathbf{u} + \mathbf{v} = \mathbf{v} + \mathbf{u}$ and $(\mathbf{u} + \mathbf{v}) + \mathbf{w} = \mathbf{u} + (\mathbf{v} + \mathbf{w})$;
3. there is a zero vector $\mathbf{0}$ with $\mathbf{v} + \mathbf{0} = \mathbf{v}$;
4. each $\mathbf{v}$ has an additive inverse $-\mathbf{v}$ with $\mathbf{v} + (-\mathbf{v}) = \mathbf{0}$;
5. $1\mathbf{v} = \mathbf{v}$ and $a(b\mathbf{v}) = (ab)\mathbf{v}$;
6. $a(\mathbf{u} + \mathbf{v}) = a\mathbf{u} + a\mathbf{v}$ and $(a + b)\mathbf{v} = a\mathbf{v} + b\mathbf{v}$.

**Examples.** $\mathbb{R}^n$. The space $\mathbb{R}^{m \times n}$ of all $m \times n$ matrices. The space $\mathcal{P}_k$ of polynomials of degree at most $k$. The space of all functions $f : \mathbb{R} \to \mathbb{R}$, with $(f + g)(x) = f(x) + g(x)$. The single-element space $\mathbf{Z} = \{\mathbf{0}\}$. In each case the rules hold because they hold for real numbers, entry by entry or point by point.

**Subspaces.** Most spaces we meet sit inside a bigger one. A **subspace** of $V$ is a subset $S$ that is itself a vector space with the same operations. Most of the rules (commutativity, associativity, distributivity) are inherited automatically from $V$, so only closure needs checking.

**The subspace test.** A subset $S$ of a vector space $V$ is a subspace if and only if
1. $\mathbf{0} \in S$, and
2. $S$ is closed under linear combinations: if $\mathbf{u}, \mathbf{v} \in S$ and $c, d$ are real, then $c\mathbf{u} + d\mathbf{v} \in S$.

*Why this is enough.* Rules 2, 5 and 6 hold in $S$ because they hold in $V$. Closure (rule 1) is condition 2 with $d = 0$ or $c = d = 1$. The zero vector (rule 3) is condition 1. For inverses (rule 4), $-\mathbf{v} = (-1)\mathbf{v}$, which lies in $S$ by closure. (That $(-1)\mathbf{v}$ is the additive inverse follows from the rules: $\mathbf{v} + (-1)\mathbf{v} = (1 + (-1))\mathbf{v} = 0\mathbf{v}$, and $0\mathbf{v} = \mathbf{0}$ because $0\mathbf{v} = (0 + 0)\mathbf{v} = 0\mathbf{v} + 0\mathbf{v}$; adding $-0\mathbf{v}$ to both sides gives $\mathbf{0} = 0\mathbf{v}$.) $\blacksquare$

The test has a striking consequence: **every subspace contains the zero vector**. In $\mathbb{R}^3$ the subspaces are exactly: the origin alone; lines through the origin; planes through the origin; and $\mathbb{R}^3$ itself. A plane that misses the origin is not a subspace, however flat it is.

**Non-examples to keep in mind.**
- The line $y = 2x + 1$ in $\mathbb{R}^2$: it does not contain $\mathbf{0}$.
- The quarter-plane $\{(x, y) : x \ge 0, y \ge 0\}$: it contains $\mathbf{0}$ and is closed under addition, but $(-1)(1, 1)$ leaves it.
- The union of the two axes $\{(x, y) : xy = 0\}$: it contains $\mathbf{0}$ and is closed under scaling, but $(1, 0) + (0, 1) = (1, 1)$ leaves it. In general the union of two subspaces is a subspace only when one contains the other, while the **intersection** of two subspaces is always a subspace (check the test: both conditions pass to the intersection).
- The invertible $2 \times 2$ matrices: $I + (-I) = 0$ is not invertible, and the zero matrix is missing anyway.

Pause and predict: is the set of $2 \times 2$ matrices with trace zero ($a_{11} + a_{22} = 0$) a subspace of $\mathbb{R}^{2 \times 2}$? Is the set with determinant zero?

# The column space and the nullspace
Every $m \times n$ matrix $A$ comes with two natural subspaces, one in each of the spaces it connects.

**Definition.** The **column space** $C(A)$ is the set of all linear combinations of the columns of $A$:
$$C(A) = \{A\mathbf{x} : \mathbf{x} \in \mathbb{R}^n\} \subseteq \mathbb{R}^m.$$
The **nullspace** $N(A)$ is the set of all solutions of $A\mathbf{x} = \mathbf{0}$:
$$N(A) = \{\mathbf{x} \in \mathbb{R}^n : A\mathbf{x} = \mathbf{0}\} \subseteq \mathbb{R}^n.$$

Notice which space each lives in. Columns have $m$ entries, so $C(A)$ is in $\mathbb{R}^m$, the space of outputs. Solutions $\mathbf{x}$ have $n$ entries, so $N(A)$ is in $\mathbb{R}^n$, the space of inputs. Mixing these up is the commonest error in this topic.

**Theorem.** $C(A)$ and $N(A)$ are subspaces.

*Proof.* For $C(A)$: $\mathbf{0} = A\mathbf{0} \in C(A)$, and if $\mathbf{b} = A\mathbf{x}$ and $\mathbf{b}' = A\mathbf{x}'$ then $c\mathbf{b} + d\mathbf{b}' = A(c\mathbf{x} + d\mathbf{x}')$, which is in $C(A)$. For $N(A)$: $A\mathbf{0} = \mathbf{0}$, so $\mathbf{0} \in N(A)$; and if $A\mathbf{x} = \mathbf{0}$ and $A\mathbf{y} = \mathbf{0}$ then $A(c\mathbf{x} + d\mathbf{y}) = cA\mathbf{x} + dA\mathbf{y} = \mathbf{0}$. Both proofs use only linearity of $\mathbf{x} \mapsto A\mathbf{x}$. $\blacksquare$

By contrast, the solutions of $A\mathbf{x} = \mathbf{b}$ with $\mathbf{b} \ne \mathbf{0}$ do **not** form a subspace: $\mathbf{0}$ is not a solution. They form a shifted copy of $N(A)$, as section 5 shows.

**The two questions, answered in subspace language.**
- **Existence:** $A\mathbf{x} = \mathbf{b}$ has a solution **if and only if $\mathbf{b} \in C(A)$**. This is the column picture of the previous lesson made into a definition.
- **Uniqueness:** if $\mathbf{x}_0$ is one solution, then the solutions are exactly $\mathbf{x}_0 + \mathbf{n}$ for $\mathbf{n} \in N(A)$. So the solution is unique **if and only if $N(A) = \{\mathbf{0}\}$**.

*Proof of the uniqueness statement.* If $A\mathbf{n} = \mathbf{0}$ then $A(\mathbf{x}_0 + \mathbf{n}) = \mathbf{b} + \mathbf{0} = \mathbf{b}$, so every such vector is a solution. Conversely, if $A\mathbf{x} = \mathbf{b}$ then $A(\mathbf{x} - \mathbf{x}_0) = \mathbf{b} - \mathbf{b} = \mathbf{0}$, so $\mathbf{x} - \mathbf{x}_0 \in N(A)$ and $\mathbf{x} = \mathbf{x}_0 + (\mathbf{x} - \mathbf{x}_0)$ has the stated form. $\blacksquare$

**A picture for the hardest idea.** Think of $A$ as a machine taking inputs in $\mathbb{R}^n$ to outputs in $\mathbb{R}^m$. The column space is the set of outputs the machine can actually produce: its *range* or *image*. The nullspace is the set of inputs the machine destroys: its *kernel*. A $2 \times 2$ matrix of rank one shows both at once.

::: viz matrix a=1 b=0.5 c=2 d=1 | A singular matrix with columns (1, 2) and (0.5, 1). The whole plane is squashed onto one line: the column space, the multiples of (1, 2). The dashed lines are the two directions the map keeps on themselves; one of them, the multiples of (1, −2), is sent to zero: that is the nullspace. Drag d up to 1.5 and watch the plane open up again (det becomes 0.5) as the nullspace collapses to the origin.
:::

For this matrix, $A(1, -2) = (1 - 1, 2 - 2) = (0, 0)$, so $N(A)$ is the line of multiples of $(1, -2)$. Every output $A(x, y) = (x + \tfrac12 y)(1, 2)$ is a multiple of $(1, 2)$, so $C(A)$ is that line. And $A\mathbf{x} = (1, 0)$ has no solution because $(1, 0)$ is not on it.

Pause and predict: for an invertible $n \times n$ matrix, what are $C(A)$ and $N(A)$?

# Solving Ax = 0: echelon forms and special solutions
To find $N(A)$ for a rectangular matrix, run elimination. Row operations do not change the solutions of $A\mathbf{x} = \mathbf{0}$ (the previous lesson proved this), so $N(A) = N(U) = N(R)$ at every stage.

Take the running example of this lesson,
$$A = \begin{pmatrix} 1 & 2 & 1 & 3 \\ 2 & 4 & 3 & 8 \\ 3 & 6 & 4 & 11 \end{pmatrix}.$$

**Echelon form $U$.** Subtract 2 times row 1 from row 2 and 3 times row 1 from row 3: rows 2 and 3 both become $(0, 0, 1, 2)$. Column 2 has no pivot: there is nothing non-zero in it below row 1. Move on to column 3, where the pivot is the 1 in row 2, and subtract row 2 from row 3, which becomes zero:
$$U = \begin{pmatrix} \boxed{1} & 2 & 1 & 3 \\ 0 & 0 & \boxed{1} & 2 \\ 0 & 0 & 0 & 0 \end{pmatrix}.$$
This is **echelon** (staircase) form: each pivot is to the right of the one above, and zero rows are at the bottom. There are **two pivots**, so the **rank** is $r = 2$.

**Definition.** The **rank** of $A$ is the number of pivots produced by elimination. (Section 6 proves this number does not depend on how elimination is carried out, by identifying it as a dimension.)

**Reduced row echelon form $R$.** Go further, as in Gauss–Jordan: make each pivot 1 and clear the entries *above* each pivot. Subtracting row 2 from row 1 gives
$$R = \operatorname{rref}(A) = \begin{pmatrix} 1 & 2 & 0 & 1 \\ 0 & 0 & 1 & 2 \\ 0 & 0 & 0 & 0 \end{pmatrix}.$$
In $R$, each pivot column is a column of the identity. This is exactly what MATLAB's `rref` and SymPy's `Matrix.rref()` return.

**Pivot and free variables.** The columns with pivots (here columns 1 and 3) give the **pivot variables** $x_1, x_3$. The others (columns 2 and 4) give the **free variables** $x_2, x_4$. The equations $R\mathbf{x} = \mathbf{0}$ read
$$x_1 + 2x_2 + x_4 = 0, \qquad x_3 + 2x_4 = 0,$$
and each one expresses a pivot variable in terms of free variables. The free variables may be chosen freely; the pivot variables are then forced.

**Special solutions.** Set one free variable to 1 and the others to 0, and solve for the pivot variables:
- $x_2 = 1, x_4 = 0$: $x_1 = -2$, $x_3 = 0$, giving $\mathbf{s}_1 = (-2, 1, 0, 0)$.
- $x_2 = 0, x_4 = 1$: $x_1 = -1$, $x_3 = -2$, giving $\mathbf{s}_2 = (-1, 0, -2, 1)$.

Every solution of $A\mathbf{x} = \mathbf{0}$ is a combination of the special solutions:
$$N(A) = \{x_2\mathbf{s}_1 + x_4\mathbf{s}_2 : x_2, x_4 \in \mathbb{R}\},$$
a plane in $\mathbb{R}^4$. *Why:* if $\mathbf{x} \in N(A)$, then $\mathbf{x} - x_2\mathbf{s}_1 - x_4\mathbf{s}_2$ is also in $N(A)$ (a subspace) and has both free variables zero; but with the free variables zero, the equations force the pivot variables to be zero; so this difference is $\mathbf{0}$.

**The counting rule.** An $m \times n$ matrix of rank $r$ has $r$ pivot variables and $n - r$ free variables, hence $n - r$ special solutions. In particular:

**Theorem.** If $n > m$ (more unknowns than equations), then $A\mathbf{x} = \mathbf{0}$ has a non-zero solution.

*Proof.* There are at most $m$ pivots (at most one per row), so $r \le m < n$ and there is at least one free variable. Its special solution is non-zero (it has a 1 in the free position). $\blacksquare$

This small theorem carries a great deal of weight: section 6 uses it to prove that dimension is well defined.

**A shortcut: the nullspace matrix.** If the pivot columns come first, $R$ has the block form $\begin{pmatrix} I & F \\ 0 & 0 \end{pmatrix}$ with $I$ of size $r \times r$ and $F$ of size $r \times (n - r)$. Then the special solutions are the columns of
$$N = \begin{pmatrix} -F \\ I \end{pmatrix},$$
because $RN = \begin{pmatrix} I & F \end{pmatrix}\begin{pmatrix} -F \\ I \end{pmatrix} = -F + F = 0$ (on the non-zero rows). When the pivot columns are interleaved with the free columns, as in our example, the same holds after reordering: read $-F$ into the pivot positions and $I$ into the free positions. For our $R$, $F = \begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}$ (the entries of the free columns 2 and 4 in the pivot rows), and $-F$ supplies the pivot entries $(-2, 0)$ and $(-1, -2)$ of $\mathbf{s}_1$ and $\mathbf{s}_2$, exactly as found.

::: viz steps | From A to R to the special solutions. Before each Next, predict which column gets the next pivot.
$$A = \begin{pmatrix} 1 & 2 & 1 & 3 \\ 2 & 4 & 3 & 8 \\ 3 & 6 & 4 & 11 \end{pmatrix}$$
Pivot in column 1. Subtract $2 \times$ row 1 from row 2 and $3 \times$ row 1 from row 3.
--- step
$$\begin{pmatrix} 1 & 2 & 1 & 3 \\ 0 & 0 & 1 & 2 \\ 0 & 0 & 1 & 2 \end{pmatrix}$$
Column 2 has zeros below row 1: **no pivot** there, so $x_2$ will be free. The next pivot is in column 3, row 2.
--- step
$$U = \begin{pmatrix} 1 & 2 & 1 & 3 \\ 0 & 0 & 1 & 2 \\ 0 & 0 & 0 & 0 \end{pmatrix}$$
Subtract row 2 from row 3. Row 3 was row 1 plus row 2 all along, so it vanishes. Rank $r = 2$.
--- step
$$R = \begin{pmatrix} 1 & 2 & 0 & 1 \\ 0 & 0 & 1 & 2 \\ 0 & 0 & 0 & 0 \end{pmatrix}$$
Subtract row 2 from row 1 to clear above the second pivot. Pivot columns 1 and 3 are now columns of the identity.
--- step
Free variables $x_2, x_4$. Special solutions: $x_2 = 1, x_4 = 0$ gives $\mathbf{s}_1 = (-2, 1, 0, 0)$; $x_2 = 0, x_4 = 1$ gives $\mathbf{s}_2 = (-1, 0, -2, 1)$. Check: $A\mathbf{s}_1 = -2(1, 2, 3) + (2, 4, 6) = \mathbf{0}$. $N(A)$ is the plane they span, of dimension $n - r = 4 - 2 = 2$.
:::

# Solving Ax = b: the complete solution and the four cases of rank
Now include a right-hand side. Eliminate on the augmented matrix $[A \mid \mathbf{b}]$ with $\mathbf{b} = (b_1, b_2, b_3)$:
$$\left(\begin{array}{cccc|c} 1 & 2 & 1 & 3 & b_1 \\ 0 & 0 & 1 & 2 & b_2 - 2b_1 \\ 0 & 0 & 0 & 0 & b_3 - b_1 - b_2 \end{array}\right).$$
The last row says $0 = b_3 - b_1 - b_2$. So:

**Solvability condition.** $A\mathbf{x} = \mathbf{b}$ has a solution exactly when $b_3 = b_1 + b_2$. This describes $C(A)$: a plane in $\mathbb{R}^3$, consistent with the rank being 2. (It is the plane spanned by the pivot columns $(1, 2, 3)$ and $(1, 3, 4)$, both of which satisfy the condition.) Each zero row of $U$ produces one such condition, so there are $m - r$ of them.

**The complete solution.** Take $\mathbf{b} = (1, 5, 6)$, which satisfies $6 = 1 + 5$. To find a **particular solution** $\mathbf{x}_p$, set all free variables to zero and solve for the pivot variables. Continuing to $R$: the augmented system becomes $x_1 + 2x_2 + x_4 = -2$, $x_3 + 2x_4 = 3$. With $x_2 = x_4 = 0$: $x_1 = -2$ and $x_3 = 3$, so $\mathbf{x}_p = (-2, 0, 3, 0)$. Check: $A\mathbf{x}_p = -2(1, 2, 3) + 3(1, 3, 4) = (1, 5, 6)$. Then, by the uniqueness theorem of section 3,
$$\mathbf{x} = \mathbf{x}_p + \mathbf{x}_n = \begin{pmatrix} -2 \\ 0 \\ 3 \\ 0 \end{pmatrix} + x_2\begin{pmatrix} -2 \\ 1 \\ 0 \\ 0 \end{pmatrix} + x_4\begin{pmatrix} -1 \\ 0 \\ -2 \\ 1 \end{pmatrix}.$$
Geometrically: the solution set is the nullspace plane, shifted so that it passes through $\mathbf{x}_p$. It is a flat plane in $\mathbb{R}^4$ that misses the origin, which is why it is not a subspace.

**The four cases.** Everything about $A\mathbf{x} = \mathbf{b}$ is decided by comparing $r$ with $m$ and $n$. Always $r \le m$ and $r \le n$.

| Case | Shape of $R$ | Solutions of $A\mathbf{x} = \mathbf{b}$ |
|---|---|---|
| $r = m = n$ (square, invertible) | $I$ | exactly 1 for every $\mathbf{b}$ |
| $r = m < n$ (full row rank, short and wide) | $\begin{pmatrix} I & F \end{pmatrix}$ | infinitely many for every $\mathbf{b}$ |
| $r = n < m$ (full column rank, tall and thin) | $\begin{pmatrix} I \\ 0 \end{pmatrix}$ | 0 or 1 |
| $r < m$ and $r < n$ | $\begin{pmatrix} I & F \\ 0 & 0 \end{pmatrix}$ | 0 or infinitely many |

The reasoning is the same in each row. **Zero rows** in $R$ (present when $r < m$) give solvability conditions, so some $\mathbf{b}$ have no solution. **Free columns** (present when $r < n$) give a non-trivial nullspace, so solutions, when they exist, are not unique. Full row rank means $C(A) = \mathbb{R}^m$; full column rank means $N(A) = \{\mathbf{0}\}$. Our example has $r = 2 < 3 = m$ and $r < 4 = n$: the last case.

The tall-and-thin case $r = n < m$ is the one data science lives in: many observations ($m$), few parameters ($n$), and typically $\mathbf{b} \notin C(A)$, so there is no exact solution. Least squares, in the later lesson *Orthogonality and least squares*, finds the $\mathbf{x}$ that comes closest.

Pause and predict: a $5 \times 3$ matrix has rank 3. How many solutions can $A\mathbf{x} = \mathbf{b}$ have? Which of the four cases is it?

# Independence, span, basis and dimension
Rank has been defined by counting pivots. These four definitions make it intrinsic, and they are the vocabulary of the rest of the subject.

**Independence.** Vectors $\mathbf{v}_1, \ldots, \mathbf{v}_k$ are **linearly independent** if the only combination giving zero is the trivial one:
$$c_1\mathbf{v}_1 + \cdots + c_k\mathbf{v}_k = \mathbf{0} \implies c_1 = \cdots = c_k = 0.$$
Otherwise they are **dependent**, and some $\mathbf{v}_i$ is a combination of the others (divide the non-trivial relation by a non-zero $c_i$). In matrix language: the columns of $A$ are independent exactly when $N(A) = \{\mathbf{0}\}$, exactly when the rank is $n$ (no free variables).

**Span.** The **span** of $\mathbf{v}_1, \ldots, \mathbf{v}_k$ is the set of all their linear combinations. It is always a subspace (the column space of the matrix with these columns). The vectors **span** a space $V$ if their span is all of $V$.

**Basis.** A **basis** of $V$ is a list of vectors that is independent **and** spans $V$. Then every $\mathbf{v} \in V$ is a combination of the basis vectors in **exactly one** way. (*Existence* is spanning. *Uniqueness:* if $\mathbf{v} = \sum c_i\mathbf{v}_i = \sum d_i\mathbf{v}_i$, then $\sum (c_i - d_i)\mathbf{v}_i = \mathbf{0}$, so every $c_i = d_i$ by independence.) The standard basis of $\mathbb{R}^n$ is $\mathbf{e}_1, \ldots, \mathbf{e}_n$, but every space has infinitely many bases: the columns of any invertible $n \times n$ matrix form a basis of $\mathbb{R}^n$.

Independence and spanning pull in opposite directions. Too many vectors and they cannot be independent; too few and they cannot span. A basis is the balance point, and the next theorem says the balance always occurs at the same number.

**Theorem (the key lemma).** If $\mathbf{w}_1, \ldots, \mathbf{w}_k$ lie in the span of $\mathbf{v}_1, \ldots, \mathbf{v}_m$ and $k > m$, then $\mathbf{w}_1, \ldots, \mathbf{w}_k$ are dependent.

*Proof.* Each $\mathbf{w}_j$ is a combination of the $\mathbf{v}$'s: $\mathbf{w}_j = \sum_{i=1}^m a_{ij}\mathbf{v}_i$. Collect the coefficients into an $m \times k$ matrix $A = (a_{ij})$, so that, writing $V$ and $W$ for the matrices with these columns, $W = VA$. Since $k > m$, the theorem of section 4 gives a non-zero $\mathbf{c} \in \mathbb{R}^k$ with $A\mathbf{c} = \mathbf{0}$. Then $W\mathbf{c} = VA\mathbf{c} = V\mathbf{0} = \mathbf{0}$, a non-trivial combination of the $\mathbf{w}$'s equal to zero. $\blacksquare$

This is a beautiful example of a structural theorem resting on an algorithm: "more unknowns than equations means a free variable" is a fact about elimination, and it is exactly what makes the abstract theory work. (Axler proves the same result, as the "length of linearly independent list is at most length of spanning list" lemma 2.22, by a replacement argument; the two proofs are worth comparing.)

**Theorem (dimension is well defined).** Any two bases of a vector space have the same number of vectors.

*Proof.* Let $\mathbf{v}_1, \ldots, \mathbf{v}_m$ and $\mathbf{w}_1, \ldots, \mathbf{w}_k$ be bases. The $\mathbf{w}$'s are independent and lie in the span of the $\mathbf{v}$'s, so by the key lemma $k \le m$. Swapping roles, $m \le k$. So $k = m$. $\blacksquare$

**Definition.** The **dimension** of $V$ is the number of vectors in any basis. So $\dim \mathbb{R}^n = n$; $\dim \mathcal{P}_3 = 4$ (basis $1, x, x^2, x^3$); $\dim \mathbb{R}^{2 \times 2} = 4$; the $2 \times 2$ symmetric matrices have dimension 3 (basis: the matrices with a single 1 on the diagonal, and $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$); and $\dim\{\mathbf{0}\} = 0$ (the empty list is its basis).

**Consequences worth memorising,** for a space of dimension $d$:
- any $d + 1$ vectors are dependent (key lemma), so any 4 vectors in $\mathbb{R}^3$ are dependent;
- any independent list can be extended to a basis, and any spanning list can be cut down to one;
- $d$ independent vectors automatically span, and $d$ spanning vectors are automatically independent: for a list of the right length, one of the two conditions gives the other free.

**Rank is a dimension.** The pivot columns of $A$ form a basis of $C(A)$. *Independence:* in $R$ the pivot columns are distinct columns of the identity, hence independent; and row operations preserve every linear relation among columns (a relation $\sum c_j\mathbf{a}_j = \mathbf{0}$ is a nullspace vector, and $N(A) = N(R)$), so the pivot columns of $A$ are independent too. *Spanning:* each free column of $R$ is a combination of the pivot columns of $R$ (read off its entries), and the same relation holds in $A$ for the same reason. So $\dim C(A) = r$, and since dimension is well defined, **the rank does not depend on how elimination is done**.

A warning that catches many students: it is the pivot columns **of $A$**, not of $R$, that form a basis of $C(A)$. Row operations change the column space. In our example the columns of $R$ all have third entry 0, but $C(A)$ is the plane $b_3 = b_1 + b_2$, which contains $(1, 2, 3)$.

Pause and predict: are $(1, 2, 3)$, $(4, 5, 6)$ and $(7, 8, 9)$ a basis of $\mathbb{R}^3$? (Look at the differences between consecutive vectors.)

# The four fundamental subspaces
Every $m \times n$ matrix $A$ of rank $r$ has four subspaces, two in $\mathbb{R}^n$ and two in $\mathbb{R}^m$:

| Subspace | Lives in | Dimension | Basis from elimination |
|---|---|---|---|
| Row space $C(A^T)$ | $\mathbb{R}^n$ | $r$ | the $r$ non-zero rows of $R$ |
| Nullspace $N(A)$ | $\mathbb{R}^n$ | $n - r$ | the $n - r$ special solutions |
| Column space $C(A)$ | $\mathbb{R}^m$ | $r$ | the $r$ pivot columns of $A$ |
| Left nullspace $N(A^T)$ | $\mathbb{R}^m$ | $m - r$ | the last $m - r$ rows of $E$, where $EA = R$ |

The **row space** is the span of the rows of $A$, which is the column space of $A^T$. The **left nullspace** is the set of $\mathbf{y}$ with $A^T\mathbf{y} = \mathbf{0}$, equivalently $\mathbf{y}^TA = \mathbf{0}^T$: combinations of the *rows* that give zero (hence "left").

**Row space.** Row operations replace rows by combinations of rows, and can be undone, so they do not change the row space: $C(A^T) = C(R^T)$. The non-zero rows of $R$ are independent (each has a 1 in a pivot position where the others have 0), so they form a basis, and $\dim C(A^T) = r$. Together with section 6 this proves:

**Theorem (row rank equals column rank).** For every matrix, the dimension of the row space equals the dimension of the column space. Both equal $r$, the number of pivots.

This is far from obvious. For a $3 \times 100$ matrix, it says the 100 columns in $\mathbb{R}^3$ and the 3 rows in $\mathbb{R}^{100}$ span spaces of the same dimension. The proof is elimination doing two jobs at once: the pivots count independent rows and independent columns simultaneously.

**Theorem (rank–nullity).** For an $m \times n$ matrix, $\dim C(A) + \dim N(A) = n$.

*Proof.* $r$ pivot columns and $n - r$ free columns account for all $n$ columns. $\blacksquare$ In the language of linear maps (Axler's *fundamental theorem of linear maps*, 3.21): the dimension of the input space equals the dimension of what is lost (the kernel) plus the dimension of what is produced (the image). Information is never created or destroyed; it is either sent somewhere or squashed to zero.

Applying rank–nullity to $A^T$ (an $n \times m$ matrix, also of rank $r$) gives $\dim N(A^T) = m - r$.

**Left nullspace from elimination.** Record the row operations as a matrix $E$ with $EA = R$ (run Gauss–Jordan on $[A \mid I]$ to get $[R \mid E]$). The last $m - r$ rows of $R$ are zero, so the last $m - r$ rows of $E$, call them $\mathbf{y}^T$, satisfy $\mathbf{y}^TA = \mathbf{0}^T$. They are independent because $E$ is invertible. So they are a basis of $N(A^T)$. For our example, the zero row came from row 3 $-$ row 1 $-$ row 2, so $\mathbf{y} = (-1, -1, 1)$ and
$$A^T\mathbf{y} = -\begin{pmatrix} 1 \\ 2 \\ 1 \\ 3 \end{pmatrix} - \begin{pmatrix} 2 \\ 4 \\ 3 \\ 8 \end{pmatrix} + \begin{pmatrix} 3 \\ 6 \\ 4 \\ 11 \end{pmatrix} = \mathbf{0}.$$
This is the same vector as the solvability condition $-b_1 - b_2 + b_3 = 0$. That is no coincidence: $\mathbf{b} \in C(A)$ exactly when $\mathbf{y}\cdot\mathbf{b} = 0$ for every $\mathbf{y} \in N(A^T)$.

**Orthogonality.** The second half of the Fundamental Theorem (developed fully in the next unit) is that the subspaces meet at right angles.

**Theorem.** Every vector in $N(A)$ is perpendicular to every vector in the row space $C(A^T)$. Likewise $N(A^T) \perp C(A)$.

*Proof.* If $A\mathbf{x} = \mathbf{0}$, then row $i$ of $A$ dotted with $\mathbf{x}$ is the $i$th entry of $A\mathbf{x}$, which is 0. So $\mathbf{x}$ is perpendicular to every row, and hence to every combination of rows (dot products are linear). The second statement is the first applied to $A^T$. $\blacksquare$

Check on the example: $\mathbf{s}_1 = (-2, 1, 0, 0)$ dotted with the row-space basis vectors $(1, 2, 0, 1)$ and $(0, 0, 1, 2)$ gives $-2 + 2 = 0$ and $0$. In $\mathbb{R}^4$, the row space (dimension 2) and nullspace (dimension 2) are perpendicular planes whose dimensions add to 4: they are **orthogonal complements**. In $\mathbb{R}^3$, the column space (a plane) and the left nullspace (the line through $(-1, -1, 1)$, its normal) are orthogonal complements too.

**The big picture.** Strang draws the four subspaces as two pairs of perpendicular blocks.

::: viz svg | Strang's big picture of the four subspaces. On the left, R^n splits into the row space and the nullspace at right angles; on the right, R^m splits into the column space and the left nullspace. A sends the row space onto the column space, one to one, and sends the nullspace to zero. Notice that the dimensions in each space add up: r + (n − r) = n and r + (m − r) = m.
<svg viewBox="0 0 640 330" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="14" fill="none" stroke="currentColor">
<text x="110" y="22" fill="currentColor" stroke="none" font-weight="bold">inside R^n</text>
<text x="450" y="22" fill="currentColor" stroke="none" font-weight="bold">inside R^m</text>
<rect x="60" y="40" width="160" height="120" stroke-width="2"/>
<text x="80" y="90" fill="currentColor" stroke="none">row space C(Aᵀ)</text>
<text x="80" y="112" fill="currentColor" stroke="none">dimension r</text>
<rect x="60" y="160" width="160" height="120" stroke-width="2" stroke-dasharray="6 4"/>
<text x="80" y="212" fill="currentColor" stroke="none">nullspace N(A)</text>
<text x="80" y="234" fill="currentColor" stroke="none">dimension n − r</text>
<rect x="420" y="40" width="160" height="120" stroke-width="2"/>
<text x="436" y="90" fill="currentColor" stroke="none">column space C(A)</text>
<text x="436" y="112" fill="currentColor" stroke="none">dimension r</text>
<rect x="420" y="160" width="160" height="120" stroke-width="2" stroke-dasharray="6 4"/>
<text x="436" y="212" fill="currentColor" stroke="none">left nullspace N(Aᵀ)</text>
<text x="436" y="234" fill="currentColor" stroke="none">dimension m − r</text>
<path d="M60 150 h10 v10" stroke-width="1.5"/>
<path d="M420 150 h10 v10" stroke-width="1.5"/>
<path d="M225 100 L410 100" stroke-width="2"/>
<path d="M400 94 L412 100 L400 106" stroke-width="2"/>
<text x="270" y="90" fill="currentColor" stroke="none">A x_r = b</text>
<path d="M225 220 C320 220 350 165 418 162" stroke-width="2"/>
<path d="M408 157 L419 162 L409 168" stroke-width="2"/>
<text x="262" y="240" fill="currentColor" stroke="none">A x_n = 0 (to the origin)</text>
<circle cx="420" cy="160" r="4" fill="currentColor"/>
<text x="140" y="305" fill="currentColor" stroke="none">⟂ : orthogonal complements</text>
<text x="420" y="305" fill="currentColor" stroke="none">⟂ : orthogonal complements</text>
</svg>
:::

The picture explains the complete solution of section 5 in one glance. Any $\mathbf{x} \in \mathbb{R}^n$ splits uniquely as $\mathbf{x}_r + \mathbf{x}_n$ with $\mathbf{x}_r$ in the row space and $\mathbf{x}_n$ in the nullspace. $A$ kills $\mathbf{x}_n$ and sends $\mathbf{x}_r$ into the column space. Restricted to the row space, $A$ is one to one onto the column space (if $A\mathbf{x}_r = A\mathbf{x}_r'$ with both in the row space, then $\mathbf{x}_r - \mathbf{x}_r'$ is in both the row space and the nullspace, hence perpendicular to itself, hence zero). So among all solutions of $A\mathbf{x} = \mathbf{b}$ there is exactly one in the row space, and it is the shortest solution. Inverting $A$ on that piece is what the pseudoinverse does.

Pause and predict: a $7 \times 5$ matrix has a two-dimensional nullspace. What are the dimensions of the other three subspaces?

# Graphs and incidence matrices
Strang ends 18.06's first unit with an application that every computer scientist should know: the four subspaces of a graph. It turns linear algebra into statements about connectivity and loops, and it is the mathematics of electrical circuits, network flows and the spring models used in graph drawing.

**The incidence matrix.** Take a directed graph with $n$ nodes and $m$ edges. Its **incidence matrix** $A$ is $m \times n$: the row for edge $j$, which goes from node $u$ to node $v$, has $-1$ in column $u$, $+1$ in column $v$, and zeros elsewhere. (The directions are arbitrary choices of sign, like choosing which way to measure a current.)

Our example graph has nodes 1, 2, 3, 4 and edges $e_1 = 1 \to 2$, $e_2 = 1 \to 3$, $e_3 = 2 \to 3$, $e_4 = 2 \to 4$, $e_5 = 3 \to 4$:
$$A = \begin{pmatrix} -1 & 1 & 0 & 0 \\ -1 & 0 & 1 & 0 \\ 0 & -1 & 1 & 0 \\ 0 & -1 & 0 & 1 \\ 0 & 0 & -1 & 1 \end{pmatrix}.$$

::: viz graph algo=bfs start=1 | The graph behind the incidence matrix (edges drawn without their directions). Step through breadth-first search from node 1: it reaches every node, so the graph is connected. That single fact tells you the nullspace of A is one-dimensional (the constant vectors) and the rank is n − 1 = 3.
1-2
1-3
2-3
2-4
3-4
:::

**Nullspace: connectivity.** Think of $\mathbf{x}$ as assigning a *potential* (a voltage, or a height) $x_i$ to each node. Then $(A\mathbf{x})_j = x_v - x_u$ is the potential difference across edge $j$. So $A\mathbf{x} = \mathbf{0}$ says the potential is equal at the two ends of every edge. If the graph is connected, equality spreads along paths to every node, so $\mathbf{x}$ is constant: $N(A)$ is the line through $(1, 1, 1, 1)$, of dimension 1. In general, $\dim N(A)$ equals the number of **connected components** (one free constant per component). Hence the rank of a connected graph's incidence matrix is $r = n - 1 = 3$.

**Column space: which potential differences are possible.** $\mathbf{b} \in C(A)$ when the edge differences come from some node potentials. For example the potentials $(0, 1, 3, 4)$ give $A\mathbf{x} = (1, 3, 2, 3, 1)$. Going round any loop, the differences must add to zero (you come back to where you started). That is **Kirchhoff's voltage law**, and it is exactly the solvability condition: $\mathbf{y}\cdot\mathbf{b} = 0$ for every $\mathbf{y}$ in the left nullspace.

**Left nullspace: loops and currents.** Think of $\mathbf{y} \in \mathbb{R}^m$ as a *current* $y_j$ flowing along each edge. Entry $i$ of $A^T\mathbf{y}$ is (current flowing into node $i$) minus (current flowing out). So $A^T\mathbf{y} = \mathbf{0}$ says current is conserved at every node: **Kirchhoff's current law**. The solutions are currents that flow round loops. For our graph,
- round the triangle $1 \to 2 \to 3 \to 1$: $\mathbf{y}_1 = (1, -1, 1, 0, 0)$ (along $e_1$, along $e_3$, then backwards along $e_2$);
- round the triangle $2 \to 3 \to 4 \to 2$: $\mathbf{y}_2 = (0, 0, 1, -1, 1)$.

Both satisfy $A^T\mathbf{y} = \mathbf{0}$, and they are independent. The outer loop $1 \to 2 \to 4 \to 3 \to 1$ runs forwards along $e_1$ and $e_4$ and backwards along $e_5$ and $e_2$, giving $(1, -1, 0, 1, -1)$. That is exactly $\mathbf{y}_1 - \mathbf{y}_2$: the shared edge $e_3$ cancels. So the big loop is a combination of the two small ones and adds nothing new. The dimension count confirms there are exactly two independent loops: $\dim N(A^T) = m - r = 5 - 3 = 2$.

**Euler's formula.** For a connected graph, $r = n - 1$, so
$$\text{number of independent loops} = m - r = m - n + 1.$$
Rearranged: (nodes) $-$ (edges) $+$ (independent loops) $= 1$. For a connected planar graph the independent loops are the bounded faces, and this becomes Euler's formula $V - E + F = 2$ (counting the outer face too). A theorem of topology has dropped out of rank–nullity.

**Row space: trees.** The rows of $A$ for a set of edges are independent exactly when those edges contain no loop. So a basis of the row space corresponds to a **spanning tree**: $n - 1$ edges reaching every node with no cycle. That is why every spanning tree of a connected graph has exactly $n - 1$ edges, whichever algorithm (BFS, DFS, Kruskal, Prim) finds it.

**Where this goes.** The matrix $A^TA$ is the **graph Laplacian**, with node degrees on the diagonal and $-1$ for each edge. Its nullspace is $N(A)$ (a fact proved in the stretch problem), its eigenvectors drive spectral clustering and graph partitioning, and Google's PageRank and many network algorithms are built on related matrices. You will meet it in the eigenvalues lesson and in machine learning.

# Rank in practice
**Rank one matrices.** A matrix of rank 1 has every column a multiple of one column, so it can be written as a column times a row:
$$A = \mathbf{u}\mathbf{v}^T, \qquad \text{for example} \qquad \begin{pmatrix} 1 & 2 \\ 2 & 4 \\ 3 & 6 \end{pmatrix} = \begin{pmatrix} 1 \\ 2 \\ 3 \end{pmatrix}\begin{pmatrix} 1 & 2 \end{pmatrix}.$$
Its column space is the line through $\mathbf{u}$ and its row space the line through $\mathbf{v}$. Way 4 of matrix multiplication from the previous lesson says every product $CR$ (with $C$ of size $m \times r$ and $R$ of size $r \times n$) is a sum of $r$ rank one matrices, so **every matrix of rank $r$ is a sum of $r$ rank one matrices**. The SVD chooses the best such sum, and truncating it is the basis of image compression and of the "low rank" models in recommender systems.

**The factorisation $A = CR$.** Strang's recent teaching (18.06 since 2020, and his *Linear Algebra for Everyone*) starts from this: $C$ holds the $r$ pivot columns of $A$, and $R$ holds the $r$ non-zero rows of $\operatorname{rref}(A)$. For our example
$$\begin{pmatrix} 1 & 2 & 1 & 3 \\ 2 & 4 & 3 & 8 \\ 3 & 6 & 4 & 11 \end{pmatrix} = \begin{pmatrix} 1 & 1 \\ 2 & 3 \\ 3 & 4 \end{pmatrix}\begin{pmatrix} 1 & 2 & 0 & 1 \\ 0 & 0 & 1 & 2 \end{pmatrix}.$$
Check column 4: $1(1, 2, 3) + 2(1, 3, 4) = (3, 8, 11)$. This one equation displays a basis of the column space (columns of $C$) and a basis of the row space (rows of $R$), and proves row rank equals column rank again: the $r$ rows of $R$ span the row space of $A$, since every row of $A$ is a combination of them, with coefficients from $C$.

**Rank of a product.** $\operatorname{rank}(AB) \le \min(\operatorname{rank} A, \operatorname{rank} B)$. The columns of $AB$ are combinations of the columns of $A$, so $C(AB) \subseteq C(A)$ and $\operatorname{rank}(AB) \le \operatorname{rank} A$. The rows of $AB$ are combinations of the rows of $B$, so $\operatorname{rank}(AB) \le \operatorname{rank} B$. Multiplying can lose rank but never create it.

**Matrix spaces.** The four subspaces idea works in any vector space. The $3 \times 3$ matrices form a space of dimension 9; inside it, the symmetric matrices have dimension 6, the upper triangular ones dimension 6, and their intersection (the diagonal matrices) dimension 3. Sums of subspaces obey $\dim(S + T) = \dim S + \dim T - \dim(S \cap T)$, the linear-algebra version of inclusion–exclusion, so here $\dim(S + T) = 6 + 6 - 3 = 9$: every $3 \times 3$ matrix is a symmetric matrix plus an upper triangular one.

**Rank on a computer.** In floating point, elimination almost never produces an exact zero, so the exact rank of a measured matrix is meaningless: tiny noise makes almost every matrix full rank. Software computes a **numerical rank** instead, by counting the singular values above a tolerance (NumPy's `matrix_rank` does exactly this). And software never forms $\operatorname{rref}$ for large matrices, because it is numerically unstable; it uses the QR or singular value decompositions to find bases of the four subspaces. The theory in this lesson is what tells you what those decompositions mean.

Here is how to check every claim about the running example in a few lines (exact arithmetic with SymPy):

```python
from sympy import Matrix

A = Matrix([[1, 2, 1, 3], [2, 4, 3, 8], [3, 6, 4, 11]])
R, pivots = A.rref()
print(R)                                  # Matrix([[1, 2, 0, 1], [0, 0, 1, 2], [0, 0, 0, 0]])
print(pivots, A.rank())                   # (0, 2) 2
print([list(v) for v in A.nullspace()])   # [[-2, 1, 0, 0], [-1, 0, -2, 1]]
print([list(v) for v in A.T.nullspace()]) # [[-1, -1, 1]]
print((A.T * A).rank())                   # 2
```

Pause and predict: if $A$ is $3 \times 4$ with rank 2, what is the rank of $A^TA$, which is $4 \times 4$? (The last line of the code answers it; the stretch problem proves it.)

# How the four subspaces are examined
The standard question types, with a method for each.

- **"Is this set a subspace?"** Check that $\mathbf{0}$ is in it first; if not, stop. Otherwise test closure under addition and scaling with general elements, or find a specific counterexample. A set defined by **linear equations equal to zero** is always a subspace (it is a nullspace); anything with a non-zero constant, a square, a product, an inequality or an "or" usually is not.
- **"Find bases and dimensions of the four subspaces."** Reduce to $R$, keeping track of $E$ (or of which combination of rows gave each zero row). Then: pivot columns of $A$ for $C(A)$; non-zero rows of $R$ for $C(A^T)$; special solutions for $N(A)$; last rows of $E$ for $N(A^T)$. **Check dimensions**: $r$, $r$, $n - r$, $m - r$. Check one nullspace vector against $A$ and one left-nullspace vector against $A^T$.
- **"Find the complete solution of $A\mathbf{x} = \mathbf{b}$."** Reduce $[A \mid \mathbf{b}]$; state the solvability conditions from zero rows; set free variables to 0 for $\mathbf{x}_p$; add the special solutions with arbitrary coefficients.
- **"Given information about dimensions, deduce the rest."** Use $\dim C(A) = \dim C(A^T) = r$, $\dim N(A) = n - r$, $\dim N(A^T) = m - r$. A typical question: "a $5 \times 7$ matrix has nullspace of dimension 4; can $A\mathbf{x} = \mathbf{b}$ be solved for every $\mathbf{b}$?" ($r = 3 < 5$, so no.)
- **"Prove that ..." statements about independence and dimension.** Use the definitions directly: to show independence, assume a combination is zero and show every coefficient is zero. To show spanning, write a general vector as a combination. For dimension arguments, quote the key lemma.
- **Construction questions.** "Construct a matrix whose nullspace is spanned by ... and whose column space contains ...". Use the dimension counts to decide whether it is possible first: for instance, no $3 \times 3$ matrix has $C(A) = N(A)$, since then $r = 3 - r$ would force $r = 1.5$.

# Worked examples
::: example d1 | Which sets are subspaces?
Decide which of these are subspaces, with a reason: (a) $\{(x, y, z) \in \mathbb{R}^3 : x + 2y - z = 0\}$; (b) $\{(x, y, z) : x + 2y - z = 1\}$; (c) $\{(x, y) : x^2 = y^2\}$; (d) the $2 \times 2$ matrices with trace zero; (e) the polynomials $p \in \mathcal{P}_3$ with $p(2) = 0$.
--- solution
(a) **Subspace.** It is the nullspace of the $1 \times 3$ matrix $\begin{pmatrix} 1 & 2 & -1 \end{pmatrix}$, a plane through the origin. Directly: $\mathbf{0}$ satisfies it, and if $\mathbf{u}$ and $\mathbf{v}$ satisfy it then so does $c\mathbf{u} + d\mathbf{v}$, by linearity of the left side.

(b) **Not a subspace.** $(0, 0, 0)$ gives $0 \ne 1$. (It is a plane parallel to (a), missing the origin.)

(c) **Not a subspace.** It contains $\mathbf{0}$ and is closed under scaling, but it is the union of the lines $y = x$ and $y = -x$, and $(1, 1) + (1, -1) = (2, 0)$ fails $4 = 0$.

(d) **Subspace.** The zero matrix has trace 0, and trace is linear: $\operatorname{tr}(cA + dB) = c\operatorname{tr}A + d\operatorname{tr}B = 0$. Its dimension is 3: a basis is $\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}, \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}, \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}$.

(e) **Subspace.** The zero polynomial vanishes at 2, and $(cp + dq)(2) = cp(2) + dq(2) = 0$. Its dimension is 3: it is the nullspace of the linear map $p \mapsto p(2)$ from the 4-dimensional $\mathcal{P}_3$ onto $\mathbb{R}$, so rank–nullity gives $4 - 1 = 3$. A basis is $x - 2$, $x(x - 2)$, $x^2(x - 2)$.

**Pattern:** conditions that are linear and equal to zero give subspaces.
:::

::: example d2 | The nullspace by special solutions
Find a basis for the nullspace of $B = \begin{pmatrix} 1 & 3 & 0 & 2 \\ 0 & 0 & 1 & 4 \\ 1 & 3 & 1 & 6 \end{pmatrix}$, and state the rank.
--- solution
**Reduce.** Row 3 minus row 1 gives $(0, 0, 1, 4)$, equal to row 2; subtracting row 2 makes row 3 zero:
$$R = \begin{pmatrix} 1 & 3 & 0 & 2 \\ 0 & 0 & 1 & 4 \\ 0 & 0 & 0 & 0 \end{pmatrix}.$$
This is already reduced (the pivots are 1 and have zeros above). **Pivots** in columns 1 and 3, so the rank is $r = 2$. **Free** variables $x_2, x_4$.

**Equations:** $x_1 = -3x_2 - 2x_4$ and $x_3 = -4x_4$.

**Special solutions:** $x_2 = 1, x_4 = 0$ gives $\mathbf{s}_1 = (-3, 1, 0, 0)$; $x_2 = 0, x_4 = 1$ gives $\mathbf{s}_2 = (-2, 0, -4, 1)$.

**Check:** $B\mathbf{s}_2 = -2(1, 0, 1) + 0 - 4(0, 1, 1) + 1(2, 4, 6) = (-2 + 2, -4 + 4, -2 - 4 + 6) = (0, 0, 0)$.

**Answer:** $N(B)$ has basis $\{(-3, 1, 0, 0), (-2, 0, -4, 1)\}$ and dimension $n - r = 4 - 2 = 2$.
:::

::: example d2 | Complete solution and solvability
For the matrix $B$ of the previous example, find the condition on $\mathbf{b}$ for $B\mathbf{x} = \mathbf{b}$ to be solvable, and the complete solution when $\mathbf{b} = (1, 2, 3)$.
--- solution
**Eliminate the augmented matrix** with the same steps: row 3 becomes $b_3 - b_1$, then $b_3 - b_1 - b_2$. So the condition is $b_3 = b_1 + b_2$, and the left nullspace is spanned by $\mathbf{y} = (-1, -1, 1)$. (Check: $B^T\mathbf{y} = -(1, 3, 0, 2) - (0, 0, 1, 4) + (1, 3, 1, 6) = \mathbf{0}$.)

**For $\mathbf{b} = (1, 2, 3)$:** $3 = 1 + 2$, so it is solvable. The reduced system is $x_1 + 3x_2 + 2x_4 = 1$, $x_3 + 4x_4 = 2$. With free variables zero, $\mathbf{x}_p = (1, 0, 2, 0)$. Check: $B\mathbf{x}_p = (1, 0, 1) + 2(0, 1, 1) = (1, 2, 3)$.

**Complete solution:**
$$\mathbf{x} = \begin{pmatrix} 1 \\ 0 \\ 2 \\ 0 \end{pmatrix} + c_1\begin{pmatrix} -3 \\ 1 \\ 0 \\ 0 \end{pmatrix} + c_2\begin{pmatrix} -2 \\ 0 \\ -4 \\ 1 \end{pmatrix}, \qquad c_1, c_2 \in \mathbb{R}.$$
This is case 4 of the table ($r = 2$, less than both $m = 3$ and $n = 4$): no solution for $\mathbf{b}$ off the plane $b_3 = b_1 + b_2$, infinitely many on it.
:::

::: example d3 | All four subspaces, with checks
For $A = \begin{pmatrix} 1 & 2 & 1 & 3 \\ 2 & 4 & 3 & 8 \\ 3 & 6 & 4 & 11 \end{pmatrix}$, give a basis and the dimension of each of the four fundamental subspaces, and verify both orthogonality relations on your bases.
--- solution
From the lesson, $R = \begin{pmatrix} 1 & 2 & 0 & 1 \\ 0 & 0 & 1 & 2 \\ 0 & 0 & 0 & 0 \end{pmatrix}$, $r = 2$, $m = 3$, $n = 4$.

- **Column space** $C(A) \subseteq \mathbb{R}^3$: pivot columns 1 and 3 **of $A$**: $(1, 2, 3)$, $(1, 3, 4)$. Dimension $r = 2$.
- **Row space** $C(A^T) \subseteq \mathbb{R}^4$: non-zero rows of $R$: $(1, 2, 0, 1)$, $(0, 0, 1, 2)$. Dimension $r = 2$.
- **Nullspace** $N(A) \subseteq \mathbb{R}^4$: special solutions $(-2, 1, 0, 0)$, $(-1, 0, -2, 1)$. Dimension $n - r = 2$.
- **Left nullspace** $N(A^T) \subseteq \mathbb{R}^3$: row 3 $-$ row 1 $-$ row 2 $= \mathbf{0}$ gives $(-1, -1, 1)$. Dimension $m - r = 1$.

**Orthogonality in $\mathbb{R}^4$.** Each nullspace vector against each row space vector:
$(-2, 1, 0, 0)\cdot(1, 2, 0, 1) = 0$; $(-2, 1, 0, 0)\cdot(0, 0, 1, 2) = 0$; $(-1, 0, -2, 1)\cdot(1, 2, 0, 1) = -1 + 1 = 0$; $(-1, 0, -2, 1)\cdot(0, 0, 1, 2) = -2 + 2 = 0$.

**Orthogonality in $\mathbb{R}^3$.** $(-1, -1, 1)\cdot(1, 2, 3) = 0$ and $(-1, -1, 1)\cdot(1, 3, 4) = 0$.

**Dimension check.** $2 + 2 = 4 = n$ and $2 + 1 = 3 = m$. Each pair is a pair of orthogonal complements.
:::

::: example d3 | A graph's four subspaces
A connected directed graph has 6 nodes and 9 edges. (a) What is the rank of its incidence matrix? (b) Give the dimensions of the four subspaces. (c) Interpret each dimension. (d) If one edge is deleted and the graph stays connected, which dimensions change?
--- solution
(a) Connected, so $N(A)$ is the line of constant potentials, $\dim N(A) = 1$, and by rank–nullity $r = n - 1 = 5$.

(b) $A$ is $m \times n = 9 \times 6$. $\dim C(A^T) = 5$, $\dim N(A) = 1$, $\dim C(A) = 5$, $\dim N(A^T) = m - r = 9 - 5 = 4$.

(c) $N(A)$: potentials can be shifted by a constant without changing any edge difference (one component). $C(A^T)$: any spanning tree has $5 = n - 1$ edges. $C(A)$: the possible edge potential differences form a 5-dimensional space in $\mathbb{R}^9$, cut out by 4 loop conditions (Kirchhoff's voltage law). $N(A^T)$: there are $m - n + 1 = 4$ independent loops of current (Kirchhoff's current law).

(d) Now $m = 8$, still connected, so $r = 5$ still. Only $\dim N(A^T)$ changes, from 4 to 3: deleting an edge that keeps the graph connected destroys exactly one independent loop. (If the deleted edge were a bridge, the graph would split, $\dim N(A)$ would become 2, $r$ would drop to 4, and $\dim N(A^T) = 8 - 4 = 4$ would not change.)
:::

::: stretch | The nullspace of AᵀA, and the rank of a product
(a) Prove that for every real $m \times n$ matrix $A$, $N(A^TA) = N(A)$, and deduce that $\operatorname{rank}(A^TA) = \operatorname{rank}(A)$. (b) Deduce that if the columns of $A$ are independent then $A^TA$ is invertible. (c) Show by example that (a) fails if real numbers are replaced by the field with two elements, $\{0, 1\}$ with arithmetic modulo 2, and explain exactly which step of the proof breaks.
--- solution
(a) **$N(A) \subseteq N(A^TA)$:** if $A\mathbf{x} = \mathbf{0}$ then $A^TA\mathbf{x} = A^T\mathbf{0} = \mathbf{0}$.

**$N(A^TA) \subseteq N(A)$:** if $A^TA\mathbf{x} = \mathbf{0}$, multiply on the left by $\mathbf{x}^T$:
$$0 = \mathbf{x}^TA^TA\mathbf{x} = (A\mathbf{x})^T(A\mathbf{x}) = \|A\mathbf{x}\|^2.$$
A real vector of length 0 is the zero vector, so $A\mathbf{x} = \mathbf{0}$.

So the nullspaces are equal. Both $A$ and $A^TA$ have $n$ columns, so by rank–nullity $\operatorname{rank}(A^TA) = n - \dim N(A^TA) = n - \dim N(A) = \operatorname{rank}(A)$. $\blacksquare$

(b) Independent columns mean $\operatorname{rank} A = n$. Then $A^TA$ is $n \times n$ of rank $n$, hence invertible. This is exactly the condition under which the least squares normal equations $A^TA\hat{\mathbf{x}} = A^T\mathbf{b}$ have a unique solution.

(c) Over $\{0, 1\}$ take the single column $A = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$. (The row $\begin{pmatrix} 1 & 1 \end{pmatrix}$ would not do: its $A^TA = \begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}$ still has rank 1.) Then $\operatorname{rank} A = 1$ but $A^TA = (1 + 1) = (0)$ modulo 2, of rank 0. The proof breaks at "a vector of length 0 is zero": here $\mathbf{v} = (1, 1) \ne \mathbf{0}$ but $\mathbf{v}^T\mathbf{v} = 1 + 1 = 0$. Over the reals a sum of squares is zero only when every term is zero; modulo 2 it is not. This matters in coding theory, where a binary code can contain non-zero codewords orthogonal to themselves, and $N(A)$ and $C(A^T)$ can overlap.
:::

# Common mistakes
- **Putting $N(A)$ and $C(A)$ in the same space.** For $m \times n$ $A$, $N(A) \subseteq \mathbb{R}^n$ and $C(A) \subseteq \mathbb{R}^m$. If the vectors you write have the wrong number of entries, stop.
- **Using the pivot columns of $R$ as a basis of $C(A)$.** Row operations change the column space. Use the pivot columns of the original $A$.
- **Forgetting to check for the zero vector** in subspace questions, or "proving" closure with specific numbers instead of general elements.
- **Calling the solution set of $A\mathbf{x} = \mathbf{b}$ a subspace** when $\mathbf{b} \ne \mathbf{0}$. It is a shifted subspace.
- **Setting free variables to 1 when finding $\mathbf{x}_p$.** Any choice works, but setting them to 0 is the standard choice and the one mark schemes expect; set exactly one free variable to 1 only for special solutions of $A\mathbf{x} = \mathbf{0}$.
- **Confusing "spans" and "independent".** Three vectors in $\mathbb{R}^2$ may span but cannot be independent; two vectors in $\mathbb{R}^3$ may be independent but cannot span.
- **Assuming the union of subspaces is a subspace.** Intersections are; unions usually are not.
- **Reading rank from the original matrix by eye.** Two rows that look different may be dependent (row 3 = row 1 + row 2 in this lesson's example). Eliminate.

# Exam technique
- **Write the sizes first.** Before any computation, write "$A$ is $m \times n$, so $N(A) \subseteq \mathbb{R}^n$ and $C(A) \subseteq \mathbb{R}^m$". It prevents the commonest error and earns credit.
- **Track the zero rows.** When eliminating, note which combination of original rows produced each zero row. That combination is a left nullspace vector and a solvability condition, for free.
- **Check every basis vector.** Multiply one special solution by $A$; dot the left nullspace vector with a column. Each check takes seconds.
- **Use dimension counting to shortcut.** If you know three of $m$, $n$, $r$ and one dimension, you know all four dimensions. Many true-or-false items are settled by this alone.
- **In proofs, say which definition you are using.** "To show independence, suppose $c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + c_3\mathbf{v}_3 = \mathbf{0}$", then conclude "$c_1 = c_2 = c_3 = 0$, so the vectors are independent."
- **For complete solutions, present the answer in the form $\mathbf{x}_p + c_1\mathbf{s}_1 + \cdots$** with the parameters' domain stated, and state the case (from the four-case table) you are in.

# Board notes
- **MIT 18.06 (Strang):** this material is Unit I, sessions 6 to 13 of 18.06SC: vector spaces, column space and nullspace, solving $A\mathbf{x} = \mathbf{0}$ and $A\mathbf{x} = \mathbf{b}$, independence, basis and dimension, the four fundamental subspaces, matrix spaces and rank one, and graphs and incidence matrices. The first exam tests four-subspace computations heavily. Strang's newer teaching starts with $A = CR$.
- **Axler, *Linear Algebra Done Right*:** works abstractly with linear maps rather than matrices; the same results appear as the fundamental theorem of linear maps ($\dim V = \dim \operatorname{null} T + \dim \operatorname{range} T$) and, in section 3F on duality, as "row rank equals column rank". This is the style of Cambridge Part IA Vectors and Matrices and of German *Lineare Algebra I*, where vector spaces are defined over an arbitrary field from the start.
- **Cambridge Computer Science:** students use this material in Part IA Mathematics and rely on it in Machine Learning and Real-world Data, Information Theory (linear codes over $\mathbb{F}_2$, where the stretch problem's warning matters) and Part IB Computer Graphics.
- **Stanford Math 51 and CS229:** emphasise column space, nullspace and rank as the setting for least squares and gradient methods.
- **A-level comparison:** A-level Further Mathematics treats consistency of $3 \times 3$ systems geometrically (sheaves, prisms, planes meeting in a point) but never defines a subspace or a basis. University courses expect the general $m \times n$ theory and proofs.

# Connections
- **Previous lesson:** *Vectors, matrices and elimination* supplies elimination, pivots and the column picture. This lesson extends elimination to rectangular matrices and to the reduced form $R$.
- **Next lesson:** *Orthogonality and least squares* completes the Fundamental Theorem: $N(A)$ and $C(A^T)$ are orthogonal complements, and projection onto $C(A)$ solves $A\mathbf{x} = \mathbf{b}$ approximately when $\mathbf{b} \notin C(A)$, using $A^TA$ from the stretch problem.
- **Determinants and eigenvalues:** $\det A = 0$ exactly when $N(A) \ne \{\mathbf{0}\}$; eigenvectors for $\lambda$ form the nullspace of $A - \lambda I$.
- **Singular value decomposition:** chooses orthonormal bases of all four subspaces at once, with $A\mathbf{v}_i = \sigma_i\mathbf{u}_i$.
- **Graph theory:** incidence matrices, spanning trees with $n - 1$ edges, independent cycles $m - n + 1$, and the graph Laplacian $A^TA$.
- **Information theory and coding:** linear codes are subspaces over $\mathbb{F}_2$; the parity-check matrix's nullspace is the code.
- **Machine learning:** rank, redundant features, low-rank approximation and PCA.

# Summary
- A subspace contains $\mathbf{0}$ and is closed under linear combinations. Subspaces of $\mathbb{R}^3$: the origin, lines and planes through it, and $\mathbb{R}^3$.
- $C(A)$ (in $\mathbb{R}^m$) is all $A\mathbf{x}$; $A\mathbf{x} = \mathbf{b}$ is solvable exactly when $\mathbf{b} \in C(A)$. $N(A)$ (in $\mathbb{R}^n$) is all solutions of $A\mathbf{x} = \mathbf{0}$; solutions of $A\mathbf{x} = \mathbf{b}$ are $\mathbf{x}_p + N(A)$.
- Reduce to $R = \operatorname{rref}(A)$. Rank $r$ = number of pivots. $n - r$ free variables give $n - r$ special solutions, a basis of $N(A)$. More unknowns than equations forces a non-zero nullspace vector.
- Four cases: $r = m = n$ (one solution), $r = m < n$ (infinitely many, always), $r = n < m$ (0 or 1), $r < m, n$ (0 or infinitely many).
- A basis is independent and spanning; all bases have the same size, the dimension (via the key lemma). Pivot columns of $A$ are a basis of $C(A)$, so rank is a dimension.
- Four subspaces: $C(A^T)$ and $N(A)$ in $\mathbb{R}^n$ with dimensions $r$ and $n - r$; $C(A)$ and $N(A^T)$ in $\mathbb{R}^m$ with dimensions $r$ and $m - r$. Row rank equals column rank. $N(A) \perp C(A^T)$ and $N(A^T) \perp C(A)$.
- For a connected graph's incidence matrix, $r = n - 1$, $N(A)$ is the constants, $N(A^T)$ is the $m - n + 1$ independent loops (Kirchhoff's current law), and spanning trees have $n - 1$ edges.
- $N(A^TA) = N(A)$, so $\operatorname{rank}(A^TA) = \operatorname{rank}(A)$ over the reals; $\operatorname{rank}(AB) \le \min(\operatorname{rank} A, \operatorname{rank} B)$; rank $r$ matrices are sums of $r$ rank one matrices.

# Sources
- MIT 18.06SC Linear Algebra, Fall 2011 (Gilbert Strang), Unit I, sessions 6 to 13: *Transposes, permutations, vector spaces*; *Column space and nullspace*; *Solving Ax = 0: pivot variables, special solutions*; *Solving Ax = b: row reduced form R*; *Independence, basis and dimension*; *The four fundamental subspaces*; *Matrix spaces, rank 1, small world graphs*; *Graphs, networks, incidence matrices*. Lecture videos, summary notes and problem-solving sessions. https://ocw.mit.edu/18-06SCF11
- MIT 18.06 course page (current materials and exams, including the $A = CR$ starting point). https://web.mit.edu/18.06/www/
- Gilbert Strang, *Introduction to Linear Algebra* (5th edition), Chapter 3 (sections 3.1 to 3.5: spaces of vectors, the nullspace of $A$, the complete solution to $A\mathbf{x} = \mathbf{b}$, independence, basis and dimension, dimensions of the four subspaces) and section 10.1 (graphs and networks).
- Sheldon Axler, *Linear Algebra Done Right* (4th edition), Chapter 1 section 1C (subspaces), Chapter 2 (span and linear independence, bases, dimension; lemma 2.22 on lengths of independent and spanning lists), Chapter 3 sections 3B (null spaces and ranges, the fundamental theorem of linear maps 3.21) and 3F (row rank equals column rank). https://linear.axler.net/
- 3Blue1Brown, *Essence of Linear Algebra*, chapter 2 (linear combinations, span and basis vectors) and chapter 7 (inverse matrices, column space and null space). https://3blue1brown.com/topics/linear-algebra
- Deisenroth, Faisal and Ong, *Mathematics for Machine Learning*, Chapter 2, sections 2.4 to 2.7 (vector spaces, linear independence, basis and rank, linear mappings). https://mml-book.com
- MIT 18.065 *Matrix Methods in Data Analysis, Signal Processing and Machine Learning* (Strang, 2018), opening lectures on $A = CR$ and the column space. https://ocw.mit.edu/courses/18-065-matrix-methods-in-data-analysis-signal-processing-and-machine-learning-spring-2018/
- Every computation in this lesson (the reduced forms, special solutions, left nullspace vectors, orthogonality checks, the incidence matrix's rank and loops, $\operatorname{rank}(A^TA)$, and the questions' answers) was checked in Python with SymPy; the code block was run and prints the outputs shown.

# Retrieval
Q: What two conditions make a subset S a subspace?
A: The zero vector is in S, and S is closed under linear combinations cu + dv.
Q: For an m × n matrix A, where do N(A) and C(A) live?
A: N(A) is in Rⁿ (inputs); C(A) is in Rᵐ (outputs).
Q: When does Ax = b have a solution?
A: Exactly when b is in the column space C(A).
Q: What does the complete solution of Ax = b look like?
A: x = x_p + x_n: one particular solution plus any vector in the nullspace.
Q: How do you find the special solutions?
A: Reduce to R; set one free variable to 1 and the others to 0; solve for the pivot variables. There are n − r of them.
Q: Why does a matrix with more columns than rows have a non-zero nullspace vector?
A: At most m pivots, so r ≤ m < n and there is at least one free variable.
Q: What are the dimensions of the four fundamental subspaces?
A: Row space r, nullspace n − r (both in Rⁿ); column space r, left nullspace m − r (both in Rᵐ).
Q: Which vectors form a basis of C(A): pivot columns of A or of R?
A: Of A. Row operations change the column space (but not the row space or nullspace).
Q: Why is N(A) perpendicular to the row space?
A: Ax = 0 says each row of A has dot product 0 with x, so x is perpendicular to every row and every combination of rows.
Q: For a connected graph with n nodes and m edges, what is the rank of its incidence matrix, and how many independent loops are there?
A: Rank n − 1; independent loops m − n + 1 (the dimension of the left nullspace).
Q: Why is dimension well defined?
A: If k vectors lie in the span of m vectors with k > m they are dependent; so two bases must each be no longer than the other.
Q: Why is rank(AᵀA) = rank(A) for real matrices?
A: AᵀAx = 0 implies ‖Ax‖² = xᵀAᵀAx = 0, so N(AᵀA) = N(A); then use rank–nullity.

# Questions
::: q mcq d1 id=vsf-01 sec=1
In subspace language, what are the existence and uniqueness questions for $A\mathbf{x} = \mathbf{b}$?
- [x] Existence: is $\mathbf{b}$ in $C(A)$? Uniqueness: is $N(A) = \{\mathbf{0}\}$?
- [ ] Existence: is $\mathbf{b}$ in $N(A)$? Uniqueness: is $C(A) = \{\mathbf{0}\}$?
- [ ] Existence: is $A$ square? Uniqueness: is $\mathbf{b} = \mathbf{0}$?
- [ ] Existence: is $\mathbf{b}$ in the row space? Uniqueness: is the left nullspace zero?
- [ ] Both are answered by whether $\det A \ne 0$, for every matrix.
--- explanation
A solution exists exactly when $\mathbf{b}$ is a combination of the columns, and is unique exactly when nothing non-zero is sent to $\mathbf{0}$. The second option swaps the roles. Determinants only exist for square matrices. The row space and left nullspace answer other questions (the shortest solution; solvability conditions).
:::

::: q mcq d1 id=vsf-02 sec=2
Which of these is a subspace of $\mathbb{R}^3$?
- [ ] $\{(x, y, z) : x + y + z = 1\}$
- [ ] $\{(x, y, z) : x \ge 0\}$
- [x] $\{(x, y, z) : x = 2y \text{ and } z = 0\}$
- [ ] $\{(x, y, z) : xy = 0\}$
- [ ] $\{(x, y, z) : x^2 + y^2 = z^2\}$
--- explanation
Two linear equations equal to zero define a nullspace (here a line through the origin). The first misses $\mathbf{0}$; the half-space fails scaling by $-1$; $xy = 0$ is a union of two planes and fails addition; the cone fails addition, for instance $(1, 0, 1) + (0, 1, 1) = (1, 1, 2)$ gives $2 \ne 4$.
:::

::: q mcq d2 id=vsf-03 sec=2 kind=detail
$S$ and $T$ are subspaces of $V$. Which is always a subspace?
- [ ] $S \cup T$
- [x] $S \cap T$
- [ ] $S \setminus T$
- [ ] the set of $\mathbf{v}$ that lie in exactly one of $S$ and $T$
- [ ] the complement of $S$
--- explanation
The intersection contains $\mathbf{0}$ and inherits closure from both. The union is a subspace only if one contains the other (two lines through the origin fail). Set difference and symmetric difference and the complement all exclude $\mathbf{0}$.
:::

::: q mcq d1 id=vsf-04 sec=3 kind=detail
$A$ is a $4 \times 6$ matrix. Which statement is correct?
- [ ] $N(A)$ and $C(A)$ are both subspaces of $\mathbb{R}^4$.
- [x] $N(A)$ is a subspace of $\mathbb{R}^6$ and $C(A)$ is a subspace of $\mathbb{R}^4$.
- [ ] $N(A)$ is a subspace of $\mathbb{R}^4$ and $C(A)$ is a subspace of $\mathbb{R}^6$.
- [ ] Both are subspaces of $\mathbb{R}^6$.
- [ ] Neither need be a subspace.
--- explanation
Inputs $\mathbf{x}$ have 6 entries, so $N(A) \subseteq \mathbb{R}^6$; columns have 4 entries, so $C(A) \subseteq \mathbb{R}^4$. Both are always subspaces.
:::

::: q mcq d2 id=vsf-05 sec=3
$\mathbf{x}_0$ is a solution of $A\mathbf{x} = \mathbf{b}$ with $\mathbf{b} \ne \mathbf{0}$. Which describes all solutions?
- [ ] They form a subspace containing $\mathbf{x}_0$.
- [x] They are exactly the vectors $\mathbf{x}_0 + \mathbf{n}$ with $\mathbf{n} \in N(A)$.
- [ ] They are the multiples of $\mathbf{x}_0$.
- [ ] They are the vectors $\mathbf{x}_0 + \mathbf{c}$ with $\mathbf{c} \in C(A)$.
- [ ] $\mathbf{x}_0$ is the only solution.
--- explanation
Differences of solutions lie in $N(A)$. The set is not a subspace ($\mathbf{0}$ is not a solution as $\mathbf{b} \ne \mathbf{0}$); $2\mathbf{x}_0$ solves $A\mathbf{x} = 2\mathbf{b}$, not $\mathbf{b}$; $C(A)$ lives in the wrong space in general; uniqueness needs $N(A) = \{\mathbf{0}\}$.
:::

::: q numeric d2 id=vsf-06 sec=4 answer=-3 tol=0
For $B = \begin{pmatrix} 1 & 3 & 0 & 2 \\ 0 & 0 & 1 & 4 \\ 1 & 3 & 1 & 6 \end{pmatrix}$, the special solution with $x_2 = 1$ and $x_4 = 0$ has what value of $x_1$?
--- explanation
From $R$, $x_1 + 3x_2 + 2x_4 = 0$, so with $x_2 = 1$, $x_4 = 0$: $x_1 = -3$. The special solution is $(-3, 1, 0, 0)$.
:::

::: q mcq d2 id=vsf-07 sec=4 kind=detail
An $m \times n$ matrix has rank $r$. How many special solutions does $A\mathbf{x} = \mathbf{0}$ have?
- [ ] $r$
- [ ] $m - r$
- [x] $n - r$, one for each free column
- [ ] $m$
- [ ] $n$
--- explanation
Free variables correspond to columns without pivots, of which there are $n - r$. $m - r$ is the number of zero rows (solvability conditions), the dimension of the left nullspace.
:::

::: q numeric d1 id=vsf-08 sec=5 answer=3 tol=0
For $A = \begin{pmatrix} 1 & 2 & 1 & 3 \\ 2 & 4 & 3 & 8 \\ 3 & 6 & 4 & 11 \end{pmatrix}$, what value of $b_3$ makes $A\mathbf{x} = (2, 1, b_3)$ solvable?
--- explanation
The solvability condition is $b_3 = b_1 + b_2 = 2 + 1 = 3$.
:::

::: q mcq d2 id=vsf-09 sec=5 kind=detail
A matrix has full column rank, $r = n < m$. How many solutions can $A\mathbf{x} = \mathbf{b}$ have?
- [ ] Exactly one for every $\mathbf{b}$.
- [ ] Infinitely many for every $\mathbf{b}$.
- [x] Zero or one, depending on $\mathbf{b}$.
- [ ] Zero or infinitely many.
- [ ] Always zero.
--- explanation
No free variables, so $N(A) = \{\mathbf{0}\}$ and any solution is unique; but there are $m - r > 0$ zero rows, so some $\mathbf{b}$ have no solution. "Exactly one always" is the square invertible case; "infinitely many always" is full row rank with $r < n$.
:::

::: q mcq d2 id=vsf-10 sec=5
A $3 \times 5$ matrix has rank 3. Which is true of $A\mathbf{x} = \mathbf{b}$?
- [ ] It has a unique solution for every $\mathbf{b}$.
- [x] It has infinitely many solutions for every $\mathbf{b}$.
- [ ] It has no solution for some $\mathbf{b}$.
- [ ] It has zero or one solutions.
- [ ] It has exactly two free variables and no solution for some $\mathbf{b}$.
--- explanation
$r = m = 3$: no zero rows, so $C(A) = \mathbb{R}^3$ and every $\mathbf{b}$ is reachable; $n - r = 2$ free variables, so infinitely many solutions. It does have two free variables, but the last option's second half is false.
:::

::: q mcq d2 id=vsf-11 sec=6
Are $(1, 2, 3)$, $(4, 5, 6)$ and $(7, 8, 9)$ a basis of $\mathbb{R}^3$?
- [ ] Yes, because there are three of them in $\mathbb{R}^3$.
- [ ] Yes, because no two of them are parallel.
- [x] No: $(7, 8, 9) - (4, 5, 6) = (4, 5, 6) - (1, 2, 3)$, so the first minus twice the second plus the third is zero, and they are dependent.
- [ ] No, because they are not perpendicular.
- [ ] No, because a basis of $\mathbb{R}^3$ must be the standard basis.
--- explanation
$\mathbf{v}_1 - 2\mathbf{v}_2 + \mathbf{v}_3 = (1 - 8 + 7, 2 - 10 + 8, 3 - 12 + 9) = \mathbf{0}$, so the rank is 2. Three vectors is the right number but not sufficient; pairwise non-parallel vectors can still be dependent; bases need not be orthogonal or standard.
:::

::: q numeric d1 id=vsf-12 sec=6 answer=3 tol=0 kind=detail
What is the dimension of the space of $2 \times 2$ symmetric matrices?
--- explanation
A symmetric $2 \times 2$ matrix is $\begin{pmatrix} a & b \\ b & c \end{pmatrix}$: three free parameters, basis of three matrices.
:::

::: q mcq d2 id=vsf-13 sec=6 kind=detail
In the proof that dimension is well defined, which fact about linear systems is used?
- [ ] Every square matrix has an inverse.
- [x] A homogeneous system with more unknowns than equations has a non-zero solution.
- [ ] Every system $A\mathbf{x} = \mathbf{b}$ has a solution.
- [ ] Elimination never needs row exchanges.
- [ ] The determinant of a product is the product of determinants.
--- explanation
The key lemma writes $k > m$ vectors in terms of $m$ spanning vectors, giving an $m \times k$ coefficient matrix whose non-zero nullspace vector is a dependency. The other facts are false or irrelevant.
:::

::: q numeric d2 id=vsf-14 sec=7 answer=2 tol=0
A $5 \times 7$ matrix has rank 3. What is the dimension of its left nullspace $N(A^T)$?
--- explanation
$\dim N(A^T) = m - r = 5 - 3 = 2$. (The nullspace has dimension $n - r = 4$.)
:::

::: q mcq d2 id=vsf-15 sec=7 kind=detail
Row operations take $A$ to $R$. Which of the four subspaces can change?
- [ ] The row space.
- [ ] The nullspace.
- [x] The column space (and with it the left nullspace).
- [ ] None of them.
- [ ] All of them.
--- explanation
Row operations replace rows by combinations of rows (row space unchanged) and preserve solutions of $A\mathbf{x} = \mathbf{0}$ (nullspace unchanged). The column space can change: in the lesson's example, every column of $R$ has third entry 0, but $C(A)$ contains $(1, 2, 3)$. The dimensions never change.
:::

::: q mcq d3 id=vsf-16 sec=7
A $7 \times 5$ matrix has a nullspace of dimension 2. Which list gives the dimensions of $C(A^T)$, $C(A)$ and $N(A^T)$?
- [ ] 2, 2, 5
- [x] 3, 3, 4
- [ ] 3, 5, 2
- [ ] 5, 3, 4
- [ ] 3, 4, 3
--- explanation
$n = 5$, so $r = 5 - 2 = 3$. Row space and column space both have dimension 3; $\dim N(A^T) = m - r = 7 - 3 = 4$.
:::

::: q numeric d2 id=vsf-17 sec=8 answer=4 tol=0
A connected graph has 6 nodes and 9 edges. How many independent loops does it have (the dimension of the left nullspace of its incidence matrix)?
--- explanation
$r = n - 1 = 5$, so $\dim N(A^T) = m - r = 9 - 5 = 4$, which is $m - n + 1$.
:::

::: q mcq d2 id=vsf-18 sec=8 kind=detail
For the incidence matrix $A$ of a graph, which equation expresses Kirchhoff's current law?
- [ ] $A\mathbf{x} = \mathbf{0}$
- [x] $A^T\mathbf{y} = \mathbf{0}$
- [ ] $A\mathbf{x} = \mathbf{b}$
- [ ] $AA^T = I$
- [ ] $\det A = 0$
--- explanation
Entry $i$ of $A^T\mathbf{y}$ is net current into node $i$, so $A^T\mathbf{y} = \mathbf{0}$ is conservation of current at every node. $A\mathbf{x} = \mathbf{0}$ says potentials are equal across edges (constant on a connected graph). $A$ is rectangular, so it has no determinant.
:::

::: q mcq d2 id=vsf-19 sec=8
For a connected graph with $n$ nodes, why does every spanning tree have $n - 1$ edges?
- [ ] Because trees are drawn with one fewer edge than node by convention.
- [x] Because the rows of the incidence matrix for a set of edges are independent exactly when the edges contain no loop, so a spanning tree is a basis of the row space, whose dimension is $r = n - 1$.
- [ ] Because breadth-first search always visits $n - 1$ edges.
- [ ] Because the nullspace has dimension $n - 1$.
- [ ] Because the left nullspace has dimension $n - 1$.
--- explanation
A spanning tree is independent (no loops) and spans (reaches every node), so it is a row-space basis, of size $r = n - 1$. The nullspace has dimension 1 for a connected graph, and the left nullspace $m - n + 1$. BFS finds one spanning tree but does not explain why all have the same size.
:::

::: q numeric d2 id=vsf-20 sec=9 answer=2 tol=0
For the lesson's $3 \times 4$ example $A$ of rank 2, what is the rank of the $4 \times 4$ matrix $A^TA$?
--- explanation
$N(A^TA) = N(A)$, which has dimension 2, so $\operatorname{rank}(A^TA) = 4 - 2 = 2$. Being $4 \times 4$ does not make it invertible.
:::

::: q mcq d2 id=vsf-21 sec=9 kind=detail
$A$ has rank 4 and $B$ has rank 2, and $AB$ is defined. What can you say about $\operatorname{rank}(AB)$?
- [ ] It equals 6.
- [ ] It equals 8.
- [ ] It is at least 4.
- [x] It is at most 2.
- [ ] It equals 2 exactly.
--- explanation
$\operatorname{rank}(AB) \le \min(\operatorname{rank} A, \operatorname{rank} B) = 2$. It can be less than 2 (for instance if the columns of $B$ lie in $N(A)$), so "exactly 2" is not guaranteed.
:::

::: q mcq d2 id=vsf-22 sec=10
An examination asks for a basis of each of the four fundamental subspaces of a $3 \times 4$ matrix. What is the most reliable final check?
- [ ] Check that all four bases have the same number of vectors.
- [x] Check the dimensions are $r$, $r$, $n - r$, $m - r$, then verify $A\mathbf{s} = \mathbf{0}$ for a special solution and $A^T\mathbf{y} = \mathbf{0}$ for the left nullspace vector.
- [ ] Check that the column space basis vectors are perpendicular to each other.
- [ ] Check that $R$ is the identity.
- [ ] Check that the determinant is zero.
--- explanation
Dimension counts plus two quick multiplications catch nearly every error. The four bases generally have different sizes; basis vectors need not be perpendicular; a $3 \times 4$ matrix cannot reduce to $I$ and has no determinant.
:::

::: q written d2 id=vsf-23 sec=3 marks=4
Prove that for any $m \times n$ matrix $A$, the nullspace $N(A)$ is a subspace of $\mathbb{R}^n$, and show that the solution set of $A\mathbf{x} = \mathbf{b}$ is not a subspace when $\mathbf{b} \ne \mathbf{0}$.
--- markscheme
- B1 $\mathbf{0} \in N(A)$ since $A\mathbf{0} = \mathbf{0}$.
- M1 Takes general $\mathbf{x}, \mathbf{y} \in N(A)$ and scalars $c, d$, and considers $A(c\mathbf{x} + d\mathbf{y})$.
- A1 Uses linearity: $cA\mathbf{x} + dA\mathbf{y} = \mathbf{0}$, so closed; concludes subspace.
- B1 For $\mathbf{b} \ne \mathbf{0}$: $A\mathbf{0} = \mathbf{0} \ne \mathbf{b}$, so $\mathbf{0}$ is not a solution and the set is not a subspace.
--- model
$N(A) \subseteq \mathbb{R}^n$ by definition. Since $A\mathbf{0} = \mathbf{0}$, $\mathbf{0} \in N(A)$. Let $\mathbf{x}, \mathbf{y} \in N(A)$ and $c, d \in \mathbb{R}$. Then $A(c\mathbf{x} + d\mathbf{y}) = cA\mathbf{x} + dA\mathbf{y} = c\mathbf{0} + d\mathbf{0} = \mathbf{0}$, so $c\mathbf{x} + d\mathbf{y} \in N(A)$. By the subspace test, $N(A)$ is a subspace. If $\mathbf{b} \ne \mathbf{0}$, then $A\mathbf{0} = \mathbf{0} \ne \mathbf{b}$, so the solution set does not contain $\mathbf{0}$ and cannot be a subspace. $\blacksquare$
--- explanation
Always use general elements and scalars; a numerical example does not prove closure.
:::

::: q written d3 id=vsf-24 sec=5 marks=6
Let $M = \begin{pmatrix} 1 & 2 & 3 \\ 2 & 4 & 7 \\ 1 & 2 & 4 \end{pmatrix}$. (a) Find the rank of $M$ and the condition on $\mathbf{b}$ for $M\mathbf{x} = \mathbf{b}$ to be solvable. (b) Find the complete solution when $\mathbf{b} = (1, 3, 2)$.
--- markscheme
- M1 Eliminates: rows 2 and 3 become $(0, 0, 1)$ and $(0, 0, 1)$; row 3 then becomes zero.
- A1 Rank 2, pivots in columns 1 and 3.
- A1 Condition from the zero row: $b_3 - b_1 - (b_2 - 2b_1) = 0$, that is $b_3 = b_2 - b_1$.
- M1 Checks $(1, 3, 2)$ satisfies it and finds $\mathbf{x}_p$ with free $x_2 = 0$.
- A1 $\mathbf{x}_p = (-2, 0, 1)$.
- A1 Complete solution $(-2, 0, 1) + c(-2, 1, 0)$.
--- model
(a) Row 2 $- 2\times$ row 1 gives $(0, 0, 1 \mid b_2 - 2b_1)$; row 3 $-$ row 1 gives $(0, 0, 1 \mid b_3 - b_1)$; then row 3 $-$ row 2 gives $(0, 0, 0 \mid b_3 - b_1 - b_2 + 2b_1) = (0, 0, 0 \mid b_3 + b_1 - b_2)$. Pivots are in columns 1 and 3, so the rank is 2, and the system is solvable exactly when $b_3 = b_2 - b_1$.

(b) For $(1, 3, 2)$: $3 - 1 = 2$, so it is solvable. The equations are $x_1 + 2x_2 + 3x_3 = 1$ and $x_3 = 3 - 2 = 1$. With the free variable $x_2 = 0$: $x_1 = 1 - 3 = -2$. So $\mathbf{x}_p = (-2, 0, 1)$. The special solution ($x_2 = 1$, $x_3 = 0$) is $(-2, 1, 0)$. Complete solution: $\mathbf{x} = (-2, 0, 1) + c(-2, 1, 0)$, $c \in \mathbb{R}$. Check: $M\mathbf{x}_p = (-2 + 3, -4 + 7, -2 + 4) = (1, 3, 2)$.
--- explanation
Carry $\mathbf{b}$ symbolically to get the solvability condition, then specialise.
:::

::: q written d3 id=vsf-25 sec=6 marks=5
Prove that if $\mathbf{v}_1, \ldots, \mathbf{v}_k$ are linearly independent vectors in $\mathbb{R}^n$, then $k \le n$. Deduce that any basis of $\mathbb{R}^n$ has exactly $n$ vectors.
--- markscheme
- M1 Forms the $n \times k$ matrix $V$ with columns $\mathbf{v}_i$ and relates independence to $N(V) = \{\mathbf{0}\}$.
- M1 Supposes $k > n$ and uses the theorem that more unknowns than equations gives a non-zero solution of $V\mathbf{c} = \mathbf{0}$.
- A1 Concludes a non-trivial dependency, contradiction, so $k \le n$.
- M1 For the deduction: a basis is independent, so has at most $n$ vectors; the standard basis is independent and spans, and spanning lists are at least as long as independent ones (key lemma), so any basis has at least $n$.
- A1 Concludes exactly $n$.
--- model
Let $V$ be the $n \times k$ matrix with columns $\mathbf{v}_1, \ldots, \mathbf{v}_k$. A combination $c_1\mathbf{v}_1 + \cdots + c_k\mathbf{v}_k$ equals $V\mathbf{c}$, so independence says $N(V) = \{\mathbf{0}\}$. Suppose $k > n$. Then $V$ has more columns than rows, so it has at most $n < k$ pivots and at least one free variable, giving a non-zero $\mathbf{c}$ with $V\mathbf{c} = \mathbf{0}$: a non-trivial dependency, contradicting independence. Hence $k \le n$.

Any basis of $\mathbb{R}^n$ is independent, so has at most $n$ vectors. The standard basis $\mathbf{e}_1, \ldots, \mathbf{e}_n$ is independent and lies in the span of any basis $\mathbf{w}_1, \ldots, \mathbf{w}_k$, so by the key lemma $n \le k$. Hence $k = n$. $\blacksquare$
--- explanation
The structural fact rests on the algorithmic one: a free variable in elimination is a dependency among columns.
:::

::: q written d3 id=vsf-26 sec=7 marks=6
For $C = \begin{pmatrix} 1 & 1 & 2 \\ 2 & 2 & 4 \end{pmatrix}$, give a basis and the dimension of each of the four fundamental subspaces, and verify that $N(C)$ is perpendicular to the row space.
--- markscheme
- M1 Reduces: $R = \begin{pmatrix} 1 & 1 & 2 \\ 0 & 0 & 0 \end{pmatrix}$, rank 1.
- A1 $C(C)$: basis $(1, 2)$, dimension 1; $C(C^T)$: basis $(1, 1, 2)$, dimension 1.
- A1 $N(C)$: basis $(-1, 1, 0)$, $(-2, 0, 1)$, dimension 2.
- A1 $N(C^T)$: basis $(-2, 1)$, dimension 1.
- B1 Dimension check $1 + 2 = 3$ and $1 + 1 = 2$.
- B1 Orthogonality: $(-1, 1, 0)\cdot(1, 1, 2) = 0$ and $(-2, 0, 1)\cdot(1, 1, 2) = 0$.
--- model
Row 2 $- 2\times$ row 1 gives $R = \begin{pmatrix} 1 & 1 & 2 \\ 0 & 0 & 0 \end{pmatrix}$: one pivot, $r = 1$, $m = 2$, $n = 3$.

Column space: pivot column 1 of $C$, $(1, 2)$; dimension 1. Row space: $(1, 1, 2)$; dimension 1. Nullspace: free $x_2, x_3$; $x_1 = -x_2 - 2x_3$; special solutions $(-1, 1, 0)$ and $(-2, 0, 1)$; dimension $3 - 1 = 2$. Left nullspace: row 2 $- 2\times$ row 1 $= \mathbf{0}$ gives $(-2, 1)$; dimension $2 - 1 = 1$; check $C^T(-2, 1) = (-2 + 2, -2 + 2, -4 + 4) = \mathbf{0}$.

Orthogonality: $(-1, 1, 0)\cdot(1, 1, 2) = 0$ and $(-2, 0, 1)\cdot(1, 1, 2) = -2 + 2 = 0$. Dimensions: $1 + 2 = 3 = n$ and $1 + 1 = 2 = m$.
--- explanation
A rank one matrix is $\mathbf{u}\mathbf{v}^T$ with $\mathbf{u} = (1, 2)$ and $\mathbf{v} = (1, 1, 2)$: its column space is the line through $\mathbf{u}$, its row space the line through $\mathbf{v}$.
:::
