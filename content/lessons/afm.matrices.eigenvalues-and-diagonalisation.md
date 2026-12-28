---
id: afm.matrices.eigenvalues-and-diagonalisation
title: Eigenvalues and diagonalisation
version: 1
updated: 2026-12-28
minutes: 120
---
# Objectives
- Define an eigenvector and an eigenvalue of a square matrix, explain the definition geometrically as a direction the transformation does not turn, and test whether a given vector is an eigenvector.
- Derive the characteristic equation $\det(A - \lambda I) = 0$, write it down quickly for a $2 \times 2$ matrix as $\lambda^2 - (\operatorname{tr}A)\lambda + \det A = 0$, and solve it for $2 \times 2$ and $3 \times 3$ matrices, including repeated and complex eigenvalues.
- Find the eigenvectors belonging to each eigenvalue by solving $(A - \lambda I)\mathbf{x} = \mathbf{0}$, including the vector product shortcut for $3 \times 3$ matrices, and normalise them when asked.
- Interpret eigenvalues and eigenvectors geometrically: invariant lines through the origin, lines of invariant points, reflections, stretches, shears and rotations.
- Diagonalise a matrix as $M = UDU^{-1}$, prove why this works, know when it is possible, and use $M^n = UD^nU^{-1}$ to find powers and solve recurrences.
- Orthogonally diagonalise a symmetric matrix as $P^{\mathrm T}AP = D$ (Edexcel Further Pure 2), and state, prove for $2 \times 2$ matrices and use the Cayley-Hamilton theorem.

# Prerequisites
- Determinants and inverses: $2 \times 2$ and $3 \times 3$ determinants by cofactor expansion, and the fact that $A$ is singular exactly when $\det A = 0$.
- Linear transformations: the columns of a matrix are the images of the basis vectors, and the standard matrices for reflections, rotations, enlargements, stretches and shears.
- Invariant points and lines: an invariant line through the origin is sent onto itself, and a line of invariant points has every point fixed.
- Solving quadratics and cubics (factor theorem), and the vector product $\mathbf{a} \times \mathbf{b}$ for the $3 \times 3$ shortcut.
- Complex numbers are needed only for the remark on rotations.

# Why eigenvalues and diagonalisation matter
Most of what a matrix does is hard to see from its entries. Look at $A = \begin{pmatrix} 4 & 1 \\ 2 & 3\end{pmatrix}$. It sends $\mathbf{i}$ to $(4, 2)$ and $\mathbf{j}$ to $(1, 3)$, so it mixes the two coordinates together, and most vectors come out pointing in a new direction. But there are two special directions. The vector $(1, 1)$ goes to $(5, 5)$: same direction, five times as long. The vector $(1, -2)$ goes to $(2, -4)$: same direction, twice as long. Along these two lines the matrix is nothing more than a stretch, by 5 along one and by 2 along the other. Every other vector is a combination of these two, so once you know the two special directions and the two stretch factors, you know everything $A$ does. The special directions are called **eigenvectors** and the stretch factors **eigenvalues** (from the German *eigen*, "own" or "characteristic": the matrix's own directions).

**What this buys you.** Suppose you need $A^{20}$. Multiplying twenty times by hand is hopeless. But along the eigenvector $(1, 1)$, applying $A$ twenty times just stretches by $5^{20}$, and along $(1, -2)$ by $2^{20}$. Writing $A$ in terms of its eigenvectors, a process called **diagonalisation**, turns the matrix into the diagonal matrix $\begin{pmatrix} 5 & 0 \\ 0 & 2\end{pmatrix}$, whose powers are trivial. That is the second half of this lesson: $A = UDU^{-1}$ and so $A^n = UD^nU^{-1}$.

**Where it is examined.** This is where the boards differ most in the whole matrices topic, so read the Board notes carefully.
- **AQA 7367** puts it in compulsory content: statement C10 "Find eigenvalues and eigenvectors of $2 \times 2$ and $3 \times 3$ matrices", "Find and use the characteristic equation" and "Understand the geometrical significance of eigenvalues and eigenvectors", and statement C11 "Diagonalisation of matrices; $M = UDU^{-1}$; $M^n = UD^nU^{-1}$; when eigenvalues are real".
- **Edexcel 9FM0** puts it in the optional Further Pure Mathematics 2 paper, topic 3 "Further matrix algebra": eigenvalues and eigenvectors of $2 \times 2$ and $3 \times 3$ matrices, including "repeated eigenvalues and complex eigenvalues"; "reduction of matrices to diagonal form", where you must "find a matrix $P$ such that $P^{-1}AP$ is diagonal"; "symmetric matrices and orthogonal diagonalisation"; and "the use of the Cayley-Hamilton theorem".
- **OCR H245** (Further Mathematics A) does not include eigenvalues in Pure Core; the nearest content is invariant points and lines (4.03g). If you sit OCR, this lesson is enrichment, and very good preparation for university.

Typical questions: show that a given number is an eigenvalue; find all eigenvalues and corresponding eigenvectors; interpret an eigenvector as an invariant line; find $U$ and $D$ with $M = UDU^{-1}$; hence find $M^n$; use the Cayley-Hamilton theorem to find an inverse or a high power.

**Beyond the exam.** Eigenvalues are among the most useful ideas in all of mathematics. Google's original PageRank was the eigenvector, with eigenvalue 1, of a huge matrix describing links between web pages. Principal component analysis, the workhorse of data science, finds the eigenvectors of a covariance matrix. Stability of bridges and aircraft, vibration modes of molecules, energy levels in quantum mechanics and the long-run behaviour of Markov chains are all eigenvalue problems. In the Cambridge Computer Science course, eigenvalues appear in the first-year mathematics and again in machine learning and graphics.

**Pause and predict.** The matrix $\begin{pmatrix} 3 & 0 \\ 0 & -2\end{pmatrix}$ is a stretch. Which two directions does it not turn, and by what factors does it scale them? (Answer: $\mathbf{i}$ is scaled by 3 and $\mathbf{j}$ by $-2$, which reverses its direction but keeps it on the same line. For a diagonal matrix the eigenvectors are the axes and the eigenvalues are the diagonal entries.)

# Eigenvectors: the directions a matrix does not turn
**Definition.** Let $A$ be an $n \times n$ matrix. A **non-zero** vector $\mathbf{x}$ is an **eigenvector** of $A$ if
$$A\mathbf{x} = \lambda\mathbf{x}$$
for some scalar $\lambda$. The scalar $\lambda$ is the **eigenvalue** corresponding to $\mathbf{x}$.

Read the equation geometrically: the image $A\mathbf{x}$ is a multiple of $\mathbf{x}$, so it lies on the line through the origin in the direction of $\mathbf{x}$. The transformation may stretch $\mathbf{x}$ ($\lambda > 1$), shrink it ($0 < \lambda < 1$), reverse it ($\lambda < 0$) or crush it to the origin ($\lambda = 0$), but it does not turn it off its line.

**Why "non-zero"?** Because $A\mathbf{0} = \lambda\mathbf{0}$ for every $\lambda$ and every matrix. If the zero vector counted, every number would be an eigenvalue of every matrix and the idea would be useless. Mark schemes check this: an "eigenvector" of $\begin{pmatrix} 0 \\ 0\end{pmatrix}$ earns nothing. On the other hand, the eigen**value** is allowed to be zero.

**Eigenvectors come in whole lines.** If $A\mathbf{x} = \lambda\mathbf{x}$, then for any non-zero scalar $k$,
$$A(k\mathbf{x}) = kA\mathbf{x} = k\lambda\mathbf{x} = \lambda(k\mathbf{x}),$$
so $k\mathbf{x}$ is also an eigenvector with the same eigenvalue. That is why answers are given as "any non-zero multiple of $(1, 1)$", and why $(1, 1)$, $(3, 3)$ and $(-2, -2)$ are all equally correct. Similarly, if $\mathbf{x}$ and $\mathbf{y}$ are eigenvectors with the same eigenvalue $\lambda$, then any non-zero $\mathbf{x} + \mathbf{y}$ is too. The set of all eigenvectors for $\lambda$, together with $\mathbf{0}$, is called the **eigenspace** of $\lambda$: a line through the origin, or occasionally a plane.

**Testing a vector.** To check whether $\mathbf{x}$ is an eigenvector, multiply and see whether the answer is a multiple of $\mathbf{x}$. With $A = \begin{pmatrix} 4 & 1 \\ 2 & 3\end{pmatrix}$:
$$A\begin{pmatrix} 1 \\ 1\end{pmatrix} = \begin{pmatrix} 5 \\ 5\end{pmatrix} = 5\begin{pmatrix} 1 \\ 1\end{pmatrix}, \qquad A\begin{pmatrix} 1 \\ 0\end{pmatrix} = \begin{pmatrix} 4 \\ 2\end{pmatrix}.$$
So $(1, 1)$ is an eigenvector with eigenvalue 5, and $(1, 0)$ is not an eigenvector, since $(4, 2)$ is not a multiple of $(1, 0)$.

**Link to invariant lines.** In the previous lesson, a line through the origin was invariant if every point on it was mapped to a point on it. That is exactly the statement that its direction vector is an eigenvector. So the eigenvectors of a $2 \times 2$ matrix give its invariant lines through the origin, and eigenvalues tell you what happens along them. In particular, an eigenvector with eigenvalue 1 satisfies $A\mathbf{x} = \mathbf{x}$, so every point on its line is fixed: **eigenvalue 1 gives a line of invariant points**.

Explore this on the grid. The dashed lines are the eigenvector directions; the readout gives the eigenvalues.

::: viz matrix a=2 b=1 c=1 d=2 | The matrix starts as $\begin{pmatrix} 2 & 1 \\ 1 & 2\end{pmatrix}$, with eigenvalues 3 and 1 and eigenvectors along $y = x$ and $y = -x$. Notice that the dashed lines stay on themselves: points on $y = x$ move three times as far out, and points on $y = -x$ do not move at all (eigenvalue 1, a line of invariant points). Now drag $b$ down to $-1$, keeping $a = d = 2$, $c = 1$: the readout reports no real eigenvalues, because the transformation now has a rotation in it and no direction survives unturned. Finally set $b = 0$, $c = 0$ and watch the eigenvectors snap onto the axes.
:::

**Pause and predict.** Without calculating, give an eigenvector and its eigenvalue for the enlargement $3I$. (Answer: every non-zero vector is an eigenvector of $3I$, with eigenvalue 3, because $3I\mathbf{x} = 3\mathbf{x}$. A matrix can have eigenvectors in every direction.)

# The characteristic equation
Guessing eigenvectors only works for easy matrices. We need a method, and it comes from rewriting the definition.

**Derivation.** $A\mathbf{x} = \lambda\mathbf{x}$ is the same as $A\mathbf{x} - \lambda I\mathbf{x} = \mathbf{0}$, that is
$$(A - \lambda I)\mathbf{x} = \mathbf{0}.$$
(We must write $\lambda I\mathbf{x}$ rather than $\lambda\mathbf{x}$ before factorising, because $A - \lambda$ makes no sense: you cannot subtract a number from a matrix.) Now think about the matrix $B = A - \lambda I$. We want a **non-zero** solution of $B\mathbf{x} = \mathbf{0}$.
- If $B$ were non-singular, we could multiply by $B^{-1}$ and get $\mathbf{x} = B^{-1}\mathbf{0} = \mathbf{0}$, the only solution. No eigenvector.
- So we need $B$ to be singular: $\det B = 0$. Conversely, if $\det B = 0$, the transformation $B$ squashes space onto a line, plane or point, so some non-zero vector is sent to $\mathbf{0}$.

Therefore
$$\boxed{\;\lambda \text{ is an eigenvalue of } A \iff \det(A - \lambda I) = 0.\;}$$
This is the **characteristic equation** of $A$, and $\det(A - \lambda I)$, a polynomial in $\lambda$, is the **characteristic polynomial**. For an $n \times n$ matrix it has degree $n$, so a $2 \times 2$ matrix has at most 2 eigenvalues and a $3 \times 3$ matrix at most 3. (Some books use $\det(\lambda I - A)$; for $3 \times 3$ matrices this differs by a factor of $-1$, which changes nothing about the roots.)

**The $2 \times 2$ case.** With $A = \begin{pmatrix} a & b \\ c & d\end{pmatrix}$,
$$\det(A - \lambda I) = \begin{vmatrix} a - \lambda & b \\ c & d - \lambda\end{vmatrix} = (a - \lambda)(d - \lambda) - bc = \lambda^2 - (a + d)\lambda + (ad - bc).$$
So the characteristic equation is
$$\lambda^2 - (\operatorname{tr}A)\lambda + \det A = 0,$$
where the **trace** $\operatorname{tr}A = a + d$ is the sum of the leading diagonal. This is worth knowing by heart: for $A = \begin{pmatrix} 4 & 1 \\ 2 & 3\end{pmatrix}$ you can write down $\lambda^2 - 7\lambda + 10 = 0$ at once, giving $(\lambda - 2)(\lambda - 5) = 0$, so the eigenvalues are 2 and 5. In an exam, show the determinant line $(4 - \lambda)(3 - \lambda) - 2 = 0$ first, because that is where the method mark sits.

**Sum and product of the eigenvalues.** If the eigenvalues are $\lambda_1$ and $\lambda_2$, the characteristic polynomial is $(\lambda - \lambda_1)(\lambda - \lambda_2) = \lambda^2 - (\lambda_1 + \lambda_2)\lambda + \lambda_1\lambda_2$. Comparing coefficients with the boxed form,
$$\lambda_1 + \lambda_2 = \operatorname{tr}A, \qquad \lambda_1\lambda_2 = \det A.$$
The same holds for $3 \times 3$ matrices: the three eigenvalues (counted with repetition, complex ones included) add up to the trace and multiply to the determinant. You will use this for checking: for $A$ above, $2 + 5 = 7$ and $2 \times 5 = 10$. It also explains a fact from the determinants lesson: if $0$ is an eigenvalue, the product of the eigenvalues is 0, so $\det A = 0$ and $A$ is singular. Indeed $A\mathbf{x} = 0\mathbf{x} = \mathbf{0}$ with $\mathbf{x} \neq \mathbf{0}$ is precisely what a singular matrix does.

**The $3 \times 3$ case.** Expand $\det(A - \lambda I)$ along a row or column as in the determinants lesson, then solve the cubic. Look for factors as you go: it is often possible to take out a factor such as $(1 - \lambda)$ before multiplying everything out, which saves the factor theorem later. If you do expand fully, the result for a $3 \times 3$ matrix is
$$\det(A - \lambda I) = -\lambda^3 + (\operatorname{tr}A)\lambda^2 - c\lambda + \det A,$$
where $c$ is the sum of the three $2 \times 2$ minors on the leading diagonal (you do not need to learn this, but the first, second and last coefficients make excellent checks). Worked example 3 does a full $3 \times 3$ case.

**Repeated and complex roots.** The characteristic equation may have a repeated root, as for the shear $\begin{pmatrix} 1 & 2 \\ 0 & 1\end{pmatrix}$: $(1 - \lambda)^2 = 0$, so $\lambda = 1$ twice. It may have complex roots, as for the rotation through $90°$, $\begin{pmatrix} 0 & -1 \\ 1 & 0\end{pmatrix}$: $\lambda^2 + 1 = 0$, so $\lambda = \pm i$. A real $3 \times 3$ matrix always has at least one real eigenvalue, because a real cubic always crosses the axis; a real $2 \times 2$ matrix may have none. For a $2 \times 2$ matrix the discriminant decides:
$$(\operatorname{tr}A)^2 - 4\det A \; \begin{cases} > 0 & \text{two distinct real eigenvalues,} \\ = 0 & \text{one repeated real eigenvalue,} \\ < 0 & \text{a pair of complex conjugate eigenvalues.}\end{cases}$$

::: viz plot x=-3:8 y=-8:12 | The characteristic polynomial $\lambda^2 - t\lambda + d$ of a $2 \times 2$ matrix with trace $t$ and determinant $d$, drawn with $x$ for $\lambda$. At the start, $t = 7$ and $d = 10$ (the matrix $\begin{pmatrix} 4 & 1 \\ 2 & 3\end{pmatrix}$), and the curve crosses the axis at the eigenvalues 2 and 5. Drag $d$ up to 12.25: the roots merge at 3.5 (a repeated eigenvalue, since $7^2 = 4 \times 12.25$). Drag it higher and the curve lifts clear of the axis: complex eigenvalues. Drag $d$ below 0 and notice one root is always negative: the eigenvalues have product $d < 0$, so they have opposite signs.
y = x^2 - t*x + d
param t = 7 [-6, 10]
param d = 10 [-8, 16]
:::

**Pause and predict.** A $2 \times 2$ matrix has trace 6 and determinant 9. What can you say about its eigenvalues? (Answer: $\lambda^2 - 6\lambda + 9 = (\lambda - 3)^2$, so 3 is a repeated eigenvalue. The discriminant is $36 - 36 = 0$.)

# Finding eigenvectors
Once you have an eigenvalue $\lambda$, its eigenvectors are the non-zero solutions of $(A - \lambda I)\mathbf{x} = \mathbf{0}$. Because $A - \lambda I$ is singular, its equations are **not independent**: in the $2 \times 2$ case the two equations are multiples of each other, so there is a whole line of solutions. That is not a mistake; it is the method working. If you find only $\mathbf{x} = \mathbf{0}$, your eigenvalue is wrong.

**$2 \times 2$ method.** For $A = \begin{pmatrix} 4 & 1 \\ 2 & 3\end{pmatrix}$:
- $\lambda = 5$: $A - 5I = \begin{pmatrix} -1 & 1 \\ 2 & -2\end{pmatrix}$. The equations are $-x + y = 0$ and $2x - 2y = 0$, the same equation twice. So $y = x$, and an eigenvector is $\begin{pmatrix} 1 \\ 1\end{pmatrix}$.
- $\lambda = 2$: $A - 2I = \begin{pmatrix} 2 & 1 \\ 2 & 1\end{pmatrix}$. Both rows give $2x + y = 0$, so $y = -2x$, and an eigenvector is $\begin{pmatrix} 1 \\ -2\end{pmatrix}$.

A quick way to write down a solution of $px + qy = 0$ is $\begin{pmatrix} q \\ -p\end{pmatrix}$ (swap and negate one). Always check by multiplying: $A\begin{pmatrix} 1 \\ -2\end{pmatrix} = \begin{pmatrix} 4 - 2 \\ 2 - 6\end{pmatrix} = \begin{pmatrix} 2 \\ -4\end{pmatrix} = 2\begin{pmatrix} 1 \\ -2\end{pmatrix}$.

**$3 \times 3$ method.** Now $(A - \lambda I)\mathbf{x} = \mathbf{0}$ is three equations in $x, y, z$, of which (for a single, unrepeated eigenvalue) only two are independent. Two methods:
1. **Elimination.** Set one variable as a parameter, say $z = t$, and solve two of the equations for $x$ and $y$ in terms of $t$. Check the answer in the third equation.
2. **Vector product.** The equations say that $\mathbf{x}$ has zero scalar product with each row of $A - \lambda I$, so $\mathbf{x}$ is perpendicular to every row. If two rows $\mathbf{r}_1, \mathbf{r}_2$ are not parallel, the vector perpendicular to both is $\mathbf{r}_1 \times \mathbf{r}_2$. So an eigenvector is the vector product of any two non-parallel rows of $A - \lambda I$. This is quick and reliable, and it is an accepted method on all boards (AQA mark schemes regularly show it).

For example, with $M = \begin{pmatrix} 2 & 1 & -1 \\ -1 & 2 & 1 \\ -1 & 1 & 2\end{pmatrix}$ and $\lambda = 2$, the rows of $M - 2I = \begin{pmatrix} 0 & 1 & -1 \\ -1 & 0 & 1 \\ -1 & 1 & 0\end{pmatrix}$ give
$$\begin{pmatrix} 0 \\ 1 \\ -1\end{pmatrix} \times \begin{pmatrix} -1 \\ 0 \\ 1\end{pmatrix} = \begin{pmatrix} 1 \cdot 1 - (-1) \cdot 0 \\ (-1)(-1) - 0 \cdot 1 \\ 0 \cdot 0 - 1 \cdot (-1)\end{pmatrix} = \begin{pmatrix} 1 \\ 1 \\ 1\end{pmatrix}.$$
Check: $M\begin{pmatrix} 1 \\ 1 \\ 1\end{pmatrix} = \begin{pmatrix} 2 \\ 2 \\ 2\end{pmatrix}$. Good. If the vector product comes out as $\mathbf{0}$, the two rows you chose were parallel; pick a different pair.

**Repeated eigenvalues in $3 \times 3$.** If an eigenvalue is a repeated root, $A - \lambda I$ may have only **one** independent row (all three rows multiples of each other). Then the solutions form a **plane** of eigenvectors, and you can pick two independent ones. For the symmetric matrix $S = \begin{pmatrix} 2 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 1 & 2\end{pmatrix}$, the eigenvalue $\lambda = 1$ is repeated and $S - I$ has every row equal to $(1, 1, 1)$. The single equation $x + y + z = 0$ has a plane of solutions, for example $(1, -1, 0)$ and $(1, 0, -1)$. Sometimes, though, a repeated eigenvalue gives only a line of eigenvectors (the shear in the next section): you find out by looking at how many independent rows $A - \lambda I$ has.

**Normalised eigenvectors.** A **normalised** (unit) eigenvector has magnitude 1: divide by the magnitude. The eigenvector $(1, -2)$ normalises to $\frac{1}{\sqrt5}(1, -2)$. Edexcel guidance says "normalised vectors may be required", mainly for orthogonal diagonalisation.

**Pause and predict.** $\lambda = 3$ is an eigenvalue of $\begin{pmatrix} 1 & 4 \\ 1 & 1\end{pmatrix}$. Find an eigenvector. (Answer: $A - 3I = \begin{pmatrix} -2 & 4 \\ 1 & -2\end{pmatrix}$, giving $x = 2y$, so $\begin{pmatrix} 2 \\ 1\end{pmatrix}$. Check: $\begin{pmatrix} 1 & 4 \\ 1 & 1\end{pmatrix}\begin{pmatrix} 2 \\ 1\end{pmatrix} = \begin{pmatrix} 6 \\ 3\end{pmatrix}$.)

# What eigenvalues mean geometrically
AQA asks you to "understand the geometrical significance of eigenvalues and eigenvectors". The rule is short: **each real eigenvector spans an invariant line through the origin, and along that line the transformation multiplies distances from the origin by the eigenvalue.** Here is what that says about each standard transformation.

| Transformation | Matrix | Eigenvalues | Eigenvectors |
|---|---|---|---|
| Stretch, factor $k$ parallel to the $x$-axis | $\begin{pmatrix} k & 0 \\ 0 & 1\end{pmatrix}$ | $k, 1$ | $\mathbf{i}$ (stretched), $\mathbf{j}$ (line of invariant points) |
| Enlargement, factor $k$ | $kI$ | $k$ (repeated) | every non-zero vector |
| Reflection in a line through $O$ | e.g. $\begin{pmatrix} 0 & 1 \\ 1 & 0\end{pmatrix}$ | $1, -1$ | along the mirror ($\lambda = 1$), perpendicular to it ($\lambda = -1$) |
| Shear with the $x$-axis fixed | $\begin{pmatrix} 1 & k \\ 0 & 1\end{pmatrix}$, $k \neq 0$ | $1$ (repeated) | only $\mathbf{i}$: one line |
| Rotation by $\theta$, not a multiple of $180°$ | $\begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta\end{pmatrix}$ | $\cos\theta \pm i\sin\theta$ | no real eigenvectors |

**Reading the signs.**
- $\lambda > 1$: points on the line move away from the origin.
- $0 < \lambda < 1$: points move towards the origin.
- $\lambda = 1$: every point on the line is invariant.
- $\lambda < 0$: points are sent through the origin to the other side, so the line is still invariant but its direction is reversed; $\lambda = -1$ is a reflection-like flip along that line.
- $\lambda = 0$: the whole line is crushed to the origin, so the matrix is singular.

**Reflections, in detail.** A reflection in a line $\ell$ through the origin fixes every point on $\ell$ (eigenvalue 1) and sends every vector perpendicular to $\ell$ to its negative (eigenvalue $-1$). So to identify the mirror line of a reflection matrix, find the eigenvector for $\lambda = 1$. For instance $R = \begin{pmatrix} 0.6 & 0.8 \\ 0.8 & -0.6\end{pmatrix}$ has trace 0 and determinant $-0.36 - 0.64 = -1$, so $\lambda^2 - 1 = 0$, $\lambda = \pm1$. For $\lambda = 1$: $-0.4x + 0.8y = 0$, so $x = 2y$ and the mirror line is $y = \frac12x$. For $\lambda = -1$: $1.6x + 0.8y = 0$, so $y = -2x$, perpendicular to the mirror, as it must be.

**Why shears and rotations are different.** A rotation through $90°$ turns every direction, so there can be no real eigenvector, and the characteristic equation $\lambda^2 + 1 = 0$ agrees. (The complex eigenvalues $\cos\theta \pm i\sin\theta = e^{\pm i\theta}$ are not useless: they record the angle of rotation. At university this is how rotations hidden inside larger matrices are detected.) A shear slides every line parallel to the $x$-axis along itself, so the $x$-axis is invariant, and no other direction is: the eigenvalue 1 is repeated but gives only one line of eigenvectors. That shortage matters in the next section.

**In three dimensions.** For a $3 \times 3$ matrix, an eigenvector with eigenvalue 1 is a line of invariant points. A rotation about an axis in 3D fixes its axis, so the **axis of rotation** is the eigenvector with eigenvalue 1, and the other two eigenvalues are complex. A reflection in a plane has eigenvalue 1 repeated (a whole plane of fixed points, the mirror) and eigenvalue $-1$ along the normal. So "find the axis of this rotation" is an eigenvector question in disguise.

**Pause and predict.** A $3 \times 3$ matrix represents a reflection in the plane $x + y + z = 0$. Give one eigenvector with eigenvalue $-1$. (Answer: the normal $\begin{pmatrix} 1 \\ 1 \\ 1\end{pmatrix}$, which is sent to its negative.)

# Diagonalisation
**The idea.** Suppose a $2 \times 2$ matrix $A$ has eigenvectors $\mathbf{u}_1, \mathbf{u}_2$ with eigenvalues $\lambda_1, \lambda_2$, and the eigenvectors are not parallel. Put them side by side as the columns of a matrix $U$, and put the eigenvalues on the diagonal of $D$, **in the same order**:
$$U = \begin{pmatrix} | & | \\ \mathbf{u}_1 & \mathbf{u}_2 \\ | & | \end{pmatrix}, \qquad D = \begin{pmatrix} \lambda_1 & 0 \\ 0 & \lambda_2\end{pmatrix}.$$
Then
$$\boxed{\;A = UDU^{-1}, \quad\text{equivalently}\quad U^{-1}AU = D.\;}$$
This is **diagonalisation**. AQA writes $M = UDU^{-1}$; Edexcel asks for $P$ with $P^{-1}AP$ diagonal. They are the same statement with $U = P$.

**Proof (the algebraic view).** Matrix multiplication works column by column: the $k$th column of $AU$ is $A$ times the $k$th column of $U$. So
$$AU = \begin{pmatrix} A\mathbf{u}_1 & A\mathbf{u}_2\end{pmatrix} = \begin{pmatrix} \lambda_1\mathbf{u}_1 & \lambda_2\mathbf{u}_2\end{pmatrix}.$$
Also, multiplying $U$ on the right by a diagonal matrix scales its columns: $UD = \begin{pmatrix} \lambda_1\mathbf{u}_1 & \lambda_2\mathbf{u}_2\end{pmatrix}$. So
$$AU = UD.$$
Because the columns of $U$ are not parallel, $\det U \neq 0$ and $U^{-1}$ exists. Multiplying $AU = UD$ on the right by $U^{-1}$ gives $A = UDU^{-1}$; multiplying on the left instead gives $U^{-1}AU = D$. Exactly the same proof works for $3 \times 3$ matrices with three eigenvectors that are linearly independent (not all in one plane), which is the condition for $\det U \neq 0$.

::: viz steps | Diagonalising $A = \begin{pmatrix} 4 & 1 \\ 2 & 3\end{pmatrix}$ one stage at a time. Press Next, and before each reveal predict the next line. Notice at the last step that $UDU^{-1}$ really does multiply back to $A$: that check is worth doing in the exam if time allows.
**Step 1: eigenvalues.** $\det(A - \lambda I) = (4 - \lambda)(3 - \lambda) - 2 = \lambda^2 - 7\lambda + 10 = (\lambda - 5)(\lambda - 2)$, so $\lambda = 5$ or $\lambda = 2$.
--- step
**Step 2: eigenvectors.** $\lambda = 5$: $-x + y = 0$, so $\mathbf{u}_1 = \begin{pmatrix} 1 \\ 1\end{pmatrix}$. $\lambda = 2$: $2x + y = 0$, so $\mathbf{u}_2 = \begin{pmatrix} 1 \\ -2\end{pmatrix}$.
--- step
**Step 3: build $U$ and $D$ in matching order.** $U = \begin{pmatrix} 1 & 1 \\ 1 & -2\end{pmatrix}$, $D = \begin{pmatrix} 5 & 0 \\ 0 & 2\end{pmatrix}$. The eigenvector for 5 is the first column because 5 is the first diagonal entry.
--- step
**Step 4: invert $U$.** $\det U = -2 - 1 = -3$, so $U^{-1} = -\frac13\begin{pmatrix} -2 & -1 \\ -1 & 1\end{pmatrix} = \frac13\begin{pmatrix} 2 & 1 \\ 1 & -1\end{pmatrix}$.
--- step
**Step 5: check.** $UD = \begin{pmatrix} 5 & 2 \\ 5 & -4\end{pmatrix}$, and $UDU^{-1} = \frac13\begin{pmatrix} 5 & 2 \\ 5 & -4\end{pmatrix}\begin{pmatrix} 2 & 1 \\ 1 & -1\end{pmatrix} = \frac13\begin{pmatrix} 12 & 3 \\ 6 & 9\end{pmatrix} = \begin{pmatrix} 4 & 1 \\ 2 & 3\end{pmatrix} = A$.
:::

**The same idea, a second way: change of coordinates.** Read $A = UDU^{-1}$ from right to left, as three transformations applied in turn to a vector $\mathbf{x}$.
1. $U^{-1}$ takes $\mathbf{x}$ and rewrites it in "eigenvector coordinates": if $\mathbf{x} = p\mathbf{u}_1 + q\mathbf{u}_2$, then $U^{-1}\mathbf{x} = \begin{pmatrix} p \\ q\end{pmatrix}$ (because $U\begin{pmatrix} p \\ q\end{pmatrix} = p\mathbf{u}_1 + q\mathbf{u}_2$).
2. $D$ stretches those coordinates separately: $\begin{pmatrix} \lambda_1p \\ \lambda_2q\end{pmatrix}$.
3. $U$ converts back to ordinary coordinates: $\lambda_1p\mathbf{u}_1 + \lambda_2q\mathbf{u}_2$.
And that is exactly $A\mathbf{x}$, since $A(p\mathbf{u}_1 + q\mathbf{u}_2) = pA\mathbf{u}_1 + qA\mathbf{u}_2 = \lambda_1p\mathbf{u}_1 + \lambda_2q\mathbf{u}_2$. So diagonalisation says: **in the right coordinate system, every diagonalisable matrix is just a stretch along the axes.** The awkward mixing of coordinates in $A$ is an illusion caused by using the wrong axes.

**A third way: numerically.** Take $\mathbf{x} = \begin{pmatrix} 3 \\ 0\end{pmatrix} = 2\begin{pmatrix} 1 \\ 1\end{pmatrix} + 1\begin{pmatrix} 1 \\ -2\end{pmatrix}$. Then $A\mathbf{x}$ should be $2 \times 5\begin{pmatrix} 1 \\ 1\end{pmatrix} + 1 \times 2\begin{pmatrix} 1 \\ -2\end{pmatrix} = \begin{pmatrix} 12 \\ 6\end{pmatrix}$. Directly: $\begin{pmatrix} 4 & 1 \\ 2 & 3\end{pmatrix}\begin{pmatrix} 3 \\ 0\end{pmatrix} = \begin{pmatrix} 12 \\ 6\end{pmatrix}$. It agrees.

**The order matters, the scaling does not.** If you swap the columns of $U$ you must swap the diagonal entries of $D$. If you replace an eigenvector by a multiple, say $(2, 2)$ instead of $(1, 1)$, $U$ changes but the product $UDU^{-1}$ does not. So $U$ and $D$ are not unique, and mark schemes accept any consistent choice. A common exam phrase is "find a matrix $U$ and a diagonal matrix $D$": the word "a" is telling you there are many correct answers.

**When is a matrix diagonalisable?** We need enough independent eigenvectors: 2 for a $2 \times 2$ matrix, 3 for a $3 \times 3$.
- **Distinct eigenvalues always work.** Claim: eigenvectors with different eigenvalues are never parallel. Proof for two: suppose $\mathbf{u}_2 = k\mathbf{u}_1$ with $\lambda_1 \neq \lambda_2$. Then $A\mathbf{u}_2 = kA\mathbf{u}_1 = k\lambda_1\mathbf{u}_1 = \lambda_1\mathbf{u}_2$, but also $A\mathbf{u}_2 = \lambda_2\mathbf{u}_2$. Subtracting, $(\lambda_1 - \lambda_2)\mathbf{u}_2 = \mathbf{0}$, and since $\mathbf{u}_2 \neq \mathbf{0}$, $\lambda_1 = \lambda_2$, a contradiction. The $3 \times 3$ version (three eigenvectors with distinct eigenvalues are not coplanar) follows by a similar argument.
- **Repeated eigenvalues may or may not work.** $S$ above has eigenvalue 1 repeated with a whole plane of eigenvectors, so it is diagonalisable. The shear $\begin{pmatrix} 1 & 2 \\ 0 & 1\end{pmatrix}$ has eigenvalue 1 repeated with only one line of eigenvectors, so it is **not** diagonalisable: there is no second column for $U$.
- **Complex eigenvalues.** A rotation can be diagonalised using complex numbers, but not with real matrices. AQA's C11 says "when eigenvalues are real"; questions will give you a matrix that works.

**Pause and predict.** A student diagonalises a matrix with eigenvalues 5 and 2, writing $U = \begin{pmatrix} 1 & 1 \\ -2 & 1\end{pmatrix}$ (columns: the eigenvector for 2, then for 5) and $D = \begin{pmatrix} 5 & 0 \\ 0 & 2\end{pmatrix}$. What is wrong? (Answer: the orders do not match. The first column of $U$ belongs to eigenvalue 2, so $D$ must be $\begin{pmatrix} 2 & 0 \\ 0 & 5\end{pmatrix}$.)

# Powers of a matrix
**The key result.** If $A = UDU^{-1}$ then, for every positive integer $n$,
$$\boxed{\;A^n = UD^nU^{-1}, \qquad D^n = \begin{pmatrix} \lambda_1^n & 0 \\ 0 & \lambda_2^n\end{pmatrix}.\;}$$
**Why, informally.** $A^2 = (UDU^{-1})(UDU^{-1}) = UD(U^{-1}U)DU^{-1} = UD^2U^{-1}$: the inner $U^{-1}U$ cancels to $I$. For $A^3$, two such cancellations, and so on.

**Proof by induction.** The result is true for $n = 1$. Suppose $A^k = UD^kU^{-1}$ for some $k \geq 1$. Then
$$A^{k + 1} = A^kA = (UD^kU^{-1})(UDU^{-1}) = UD^k(U^{-1}U)DU^{-1} = UD^{k+1}U^{-1}.$$
So if it is true for $n = k$ it is true for $n = k + 1$; it is true for $n = 1$, so by induction it is true for all positive integers $n$. (Powers of a diagonal matrix are found entry by entry, because the product of diagonal matrices is diagonal with the products of the entries; that is a one-line induction too.)

**Example.** For $A = \begin{pmatrix} 4 & 1 \\ 2 & 3\end{pmatrix}$,
$$A^n = \begin{pmatrix} 1 & 1 \\ 1 & -2\end{pmatrix}\begin{pmatrix} 5^n & 0 \\ 0 & 2^n\end{pmatrix}\frac13\begin{pmatrix} 2 & 1 \\ 1 & -1\end{pmatrix} = \frac13\begin{pmatrix} 2 \cdot 5^n + 2^n & 5^n - 2^n \\ 2 \cdot 5^n - 2 \cdot 2^n & 5^n + 2 \cdot 2^n\end{pmatrix}.$$
Check $n = 1$: $\frac13\begin{pmatrix} 12 & 3 \\ 6 & 9\end{pmatrix} = A$. Check $n = 4$: the top-left entry is $\frac13(2 \times 625 + 16) = 422$, and multiplying out $A^4$ directly also gives 422 in the top left. Always check $n = 1$; it catches most slips in the order of $U$ and $D$.

**What powers reveal: the dominant eigenvalue.** For large $n$, $5^n$ swamps $2^n$, so $A^n \approx \frac{5^n}{3}\begin{pmatrix} 2 & 1 \\ 2 & 1\end{pmatrix}$. Every column of this limit is a multiple of $(1, 1)$, the eigenvector for the largest eigenvalue. That is why repeatedly applying a matrix to almost any starting vector swings it round towards the **dominant eigenvector**: the component along $(1, 1)$ grows like $5^n$ while the other grows only like $2^n$. Computers find dominant eigenvectors this way (the "power method"), and it is the idea behind PageRank.

::: viz plot x=0:12 y=0:1.2 | The top-left entry of $A^n$ divided by $5^n$, which equals $\frac13\left(2 + r^n\right)$ with $r = \frac25$, the ratio of the eigenvalues. Notice how quickly it settles at $\frac23$: by $n = 5$ the gap is only $\frac13(0.4)^5 \approx 0.003$. Drag $r$ towards 1 and the convergence slows dramatically: when the two eigenvalues are close in size, neither dominates for a long time. Drag $r$ to 0 and the curve is flat from the start.
y = (2 + r^x)/3
y = 2/3
param r = 0.4 [0, 0.95]
:::

**Recurrence relations.** A recurrence such as $u_{n+1} = u_n + 2u_{n-1}$ can be written as
$$\begin{pmatrix} u_{n+1} \\ u_n\end{pmatrix} = \begin{pmatrix} 1 & 2 \\ 1 & 0\end{pmatrix}\begin{pmatrix} u_n \\ u_{n-1}\end{pmatrix}, \qquad\text{so}\qquad \begin{pmatrix} u_{n+1} \\ u_n\end{pmatrix} = \begin{pmatrix} 1 & 2 \\ 1 & 0\end{pmatrix}^n\begin{pmatrix} u_1 \\ u_0\end{pmatrix}.$$
The matrix has characteristic equation $\lambda^2 - \lambda - 2 = 0$, eigenvalues 2 and $-1$, and diagonalising it gives a closed form. With $u_0 = 0$, $u_1 = 1$ the sequence is $0, 1, 1, 3, 5, 11, 21, 43, \dots$ and the closed form is $u_n = \frac13\left(2^n - (-1)^n\right)$; for instance $u_7 = \frac13(128 + 1) = 43$. The same method on $\begin{pmatrix} 1 & 1 \\ 1 & 0\end{pmatrix}$ proves Binet's formula for the Fibonacci numbers, with eigenvalues $\frac{1 \pm \sqrt5}{2}$. Notice the eigenvalues of the matrix are exactly the roots of the auxiliary equation you would meet in the recurrence relations or differential equations topics: it is the same mathematics.

**Pause and predict.** If $D = \begin{pmatrix} 1 & 0 \\ 0 & 0.5\end{pmatrix}$ and $A = UDU^{-1}$, what does $A^n$ tend to as $n \to \infty$? (Answer: $D^n \to \begin{pmatrix} 1 & 0 \\ 0 & 0\end{pmatrix}$, so $A^n \to U\begin{pmatrix} 1 & 0 \\ 0 & 0\end{pmatrix}U^{-1}$, a finite limit. This is how the long-run state of a Markov chain is found: see the stretch problem.)

# Symmetric matrices and orthogonal diagonalisation
This section is for Edexcel Further Pure 2. AQA students should still read the first result, because questions sometimes use it.

A matrix is **symmetric** if $A^{\mathrm T} = A$: it is unchanged by reflecting in the leading diagonal. Symmetric matrices are the best-behaved matrices of all.

**Result 1: the eigenvalues of a real symmetric matrix are real.** For a $2 \times 2$ symmetric matrix $\begin{pmatrix} a & b \\ b & d\end{pmatrix}$ the discriminant of the characteristic equation is
$$(a + d)^2 - 4(ad - b^2) = (a - d)^2 + 4b^2 \geq 0,$$
so the roots are real. (The $3 \times 3$ proof uses complex conjugates and is beyond the course, but the result holds.)

**Result 2: eigenvectors of a symmetric matrix with different eigenvalues are perpendicular.** Proof: let $A\mathbf{u} = \lambda\mathbf{u}$ and $A\mathbf{v} = \mu\mathbf{v}$ with $\lambda \neq \mu$. Write the scalar product as $\mathbf{u}\cdot\mathbf{v} = \mathbf{u}^{\mathrm T}\mathbf{v}$. Then
$$\lambda\,\mathbf{u}^{\mathrm T}\mathbf{v} = (A\mathbf{u})^{\mathrm T}\mathbf{v} = \mathbf{u}^{\mathrm T}A^{\mathrm T}\mathbf{v} = \mathbf{u}^{\mathrm T}A\mathbf{v} = \mu\,\mathbf{u}^{\mathrm T}\mathbf{v},$$
using $(A\mathbf{u})^{\mathrm T} = \mathbf{u}^{\mathrm T}A^{\mathrm T}$ and $A^{\mathrm T} = A$. So $(\lambda - \mu)\mathbf{u}\cdot\mathbf{v} = 0$, and since $\lambda \neq \mu$, $\mathbf{u}\cdot\mathbf{v} = 0$.

**Orthogonal matrices.** If you **normalise** perpendicular eigenvectors and use them as the columns of $P$, the columns are unit vectors at right angles to each other. Then $P^{\mathrm T}P = I$, because the $(i, j)$ entry of $P^{\mathrm T}P$ is the scalar product of column $i$ with column $j$: 1 when $i = j$ and 0 otherwise. A matrix with $P^{\mathrm T}P = I$ is called **orthogonal**, and its inverse is simply its transpose: $P^{-1} = P^{\mathrm T}$. So for a symmetric matrix,
$$\boxed{\;P^{\mathrm T}AP = D, \qquad A = PDP^{\mathrm T}.\;}$$
This is **orthogonal diagonalisation**. It saves you inverting $P$, and geometrically it says a symmetric matrix is a stretch along perpendicular axes (no shearing at all). Orthogonal matrices are exactly the rotations and reflections: they preserve lengths and angles.

**Example.** $A = \begin{pmatrix} 3 & 2 \\ 2 & 0\end{pmatrix}$: $\lambda^2 - 3\lambda - 4 = (\lambda - 4)(\lambda + 1) = 0$. For $\lambda = 4$: $-x + 2y = 0$, eigenvector $(2, 1)$. For $\lambda = -1$: $4x + 2y = 0$, eigenvector $(1, -2)$. Check perpendicular: $2 - 2 = 0$. Both have magnitude $\sqrt5$, so
$$P = \frac{1}{\sqrt5}\begin{pmatrix} 2 & 1 \\ 1 & -2\end{pmatrix}, \qquad D = \begin{pmatrix} 4 & 0 \\ 0 & -1\end{pmatrix}, \qquad P^{\mathrm T}AP = D.$$

**Repeated eigenvalues of a symmetric $3 \times 3$ matrix.** For $S = \begin{pmatrix} 2 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 1 & 2\end{pmatrix}$, the eigenvalues are 4 (eigenvector $(1, 1, 1)$) and 1 repeated (the plane $x + y + z = 0$). Any vector in that plane is automatically perpendicular to $(1, 1, 1)$, but two vectors chosen in the plane need not be perpendicular to each other: $(1, -1, 0)$ and $(1, 0, -1)$ have scalar product 1. Choose them perpendicular instead: $(1, -1, 0)$ and $(1, 1, -2)$, whose scalar product is $1 - 1 + 0 = 0$. Normalising, the columns of $P$ are $\frac{1}{\sqrt3}(1, 1, 1)$, $\frac{1}{\sqrt2}(1, -1, 0)$ and $\frac{1}{\sqrt6}(1, 1, -2)$. A quick way to get the third perpendicular vector is the vector product of the other two.

**Pause and predict.** Is $\begin{pmatrix} 1 & 2 \\ 3 & 1\end{pmatrix}$ orthogonally diagonalisable? (Answer: no. Only symmetric matrices are orthogonally diagonalisable, since $A = PDP^{\mathrm T}$ gives $A^{\mathrm T} = PD^{\mathrm T}P^{\mathrm T} = PDP^{\mathrm T} = A$. It is still diagonalisable, as its eigenvalues $1 \pm \sqrt6$ are distinct.)

# The Cayley-Hamilton theorem
This section is for Edexcel Further Pure 2, but it is short, beautiful, and useful to everyone.

**Statement.** Every square matrix satisfies its own characteristic equation. If the characteristic equation of $A$ is $\lambda^2 - (\operatorname{tr}A)\lambda + \det A = 0$, then
$$A^2 - (\operatorname{tr}A)A + (\det A)I = 0.$$
For a $3 \times 3$ matrix with characteristic equation $\lambda^3 + p\lambda^2 + q\lambda + r = 0$, it says $A^3 + pA^2 + qA + rI = 0$. Note the constant term becomes $rI$: you cannot add a number to a matrix.

**Proof for $2 \times 2$ matrices (direct).** With $A = \begin{pmatrix} a & b \\ c & d\end{pmatrix}$,
$$A^2 = \begin{pmatrix} a^2 + bc & ab + bd \\ ac + cd & bc + d^2\end{pmatrix}, \quad (a + d)A = \begin{pmatrix} a^2 + ad & ab + bd \\ ac + cd & ad + d^2\end{pmatrix}.$$
Subtracting, $A^2 - (a + d)A = \begin{pmatrix} bc - ad & 0 \\ 0 & bc - ad\end{pmatrix} = -(ad - bc)I$, which is the theorem. (You met this identity in the matrix arithmetic lesson.)

**A second proof, for diagonalisable matrices.** If $A = UDU^{-1}$ and $f(\lambda)$ is the characteristic polynomial, then $f(A) = Uf(D)U^{-1}$ (powers pass through, as in the last section). And $f(D)$ is diagonal with entries $f(\lambda_1), f(\lambda_2), \dots$, all zero because each $\lambda_i$ is a root. So $f(A) = U\,0\,U^{-1} = 0$. This explains *why* the theorem is true: the matrix is built from its eigenvalues, and each one satisfies the equation. (The theorem holds for non-diagonalisable matrices too; the general proof is beyond the course.)

**A tempting false proof.** "Substitute $\lambda = A$ into $\det(A - \lambda I)$ to get $\det(A - A) = \det 0 = 0$." This is wrong: it produces the **number** 0, but the theorem claims a **matrix** equation. Substituting a matrix for $\lambda$ inside a determinant whose entries are numbers is not a legitimate operation.

**Use 1: inverses.** For $A = \begin{pmatrix} 4 & 1 \\ 2 & 3\end{pmatrix}$, Cayley-Hamilton gives $A^2 - 7A + 10I = 0$. Rearrange: $A(7I - A) = 10I$, so
$$A^{-1} = \tfrac{1}{10}(7I - A) = \tfrac{1}{10}\begin{pmatrix} 3 & -1 \\ -2 & 4\end{pmatrix},$$
which agrees with the usual formula. For a $3 \times 3$ matrix this is much quicker than cofactors: from $A^3 + pA^2 + qA + rI = 0$ with $r \neq 0$, $A(A^2 + pA + qI) = -rI$, so $A^{-1} = -\frac1r(A^2 + pA + qI)$. Since $r = -\det A$ for a $3 \times 3$ matrix written this way, $r \neq 0$ is exactly the condition that $A$ is non-singular.

**Use 2: powers.** From $A^2 = 7A - 10I$, multiply by $A$: $A^3 = 7A^2 - 10A = 7(7A - 10I) - 10A = 39A - 70I$. Every power of a $2 \times 2$ matrix can be reduced in this way to the form $pA + qI$. Check: the top-left entry of $A^3$ is $39 \times 4 - 70 = 86$, matching direct multiplication.

**Pause and predict.** A $3 \times 3$ matrix $B$ has characteristic equation $\lambda^3 - 2\lambda^2 - \lambda + 2 = 0$. Write $B^{-1}$ in terms of $B$. (Answer: $B^3 - 2B^2 - B + 2I = 0$, so $B(B^2 - 2B - I) = -2I$ and $B^{-1} = -\frac12(B^2 - 2B - I)$.)

# How eigenvalues and diagonalisation are examined
**"Show that $\lambda = k$ is an eigenvalue".** Either substitute into the characteristic equation and show $\det(A - kI) = 0$, or find a non-zero vector with $A\mathbf{x} = k\mathbf{x}$. The determinant route is usually quickest. If the question then asks for the other eigenvalues of a $3 \times 3$ matrix, use the fact that $(\lambda - k)$ is a factor of the cubic.

**"Find the eigenvalues and corresponding eigenvectors".** Method: write $\det(A - \lambda I) = 0$ with the matrix shown (M1), expand correctly (M1 or A1), solve (A1). Then for **each** eigenvalue, write $(A - \lambda I)\mathbf{x} = \mathbf{0}$ (M1), and give a non-zero eigenvector (A1 each). Pair each eigenvector clearly with its eigenvalue. Check every eigenvector by multiplying; it costs seconds.

**"Find $U$ and $D$ such that $M = UDU^{-1}$".** State $U$ and $D$ explicitly, with columns and diagonal in matching order. You usually do not need $U^{-1}$ unless the question then asks for $M^n$.

**"Hence find $M^n$".** Write $M^n = UD^nU^{-1}$ (B1 or M1), find $U^{-1}$, multiply in the right order, and simplify. Check $n = 1$.

**"Interpret geometrically".** Say what the eigenvector is (an invariant line through the origin, with its equation) and what the eigenvalue does along it (stretch, line of invariant points, reversal). For $3 \times 3$ rotation matrices, eigenvalue 1 gives the axis.

**Calculator use.** Many calculators find eigenvalues and some find eigenvectors. Use them to check, but "show that" and "find, showing your working" questions require the algebra: an answer with no working may score nothing. With a parameter in the matrix, the algebra is unavoidable.

**Pause and predict.** A question says "Given that 3 is an eigenvalue of $N$, find the other eigenvalues." The characteristic polynomial is a cubic. What is the efficient method? (Answer: divide the cubic by $(\lambda - 3)$, or compare coefficients, to get a quadratic factor, then solve that. Do not try to solve the cubic from scratch.)

**Neighbouring topics.** The eigenvector with eigenvalue 1 is the line of invariant points from the invariant points lesson. The condition $\det(A - \lambda I) = 0$ is the singular-matrix condition from the determinants lesson, and in the next lesson on systems of equations you will see the same idea from the other side: a singular system has either no solutions or infinitely many, and the eigenvector equations always fall into the "infinitely many" case. Recurrence relations and second order differential equations share the auxiliary-equation structure seen in the powers section.

# Worked examples
::: example d1 | Eigenvalues and eigenvectors of a 2 by 2 matrix
Let $A = \begin{pmatrix} 1 & 4 \\ 1 & 1\end{pmatrix}$.
(a) Find the eigenvalues of $A$.
(b) Find an eigenvector corresponding to each eigenvalue.
(c) Write down the equations of the invariant lines through the origin.
--- solution
**(a)** The characteristic equation is $\det(A - \lambda I) = 0$:
$$\begin{vmatrix} 1 - \lambda & 4 \\ 1 & 1 - \lambda\end{vmatrix} = (1 - \lambda)^2 - 4 = 0. \quad \text{M1}$$
So $1 - \lambda = \pm2$, giving $\lambda = -1$ or $\lambda = 3$. A1 (Check: sum $2 = \operatorname{tr}A$, product $-3 = \det A$.)

**(b)** $\lambda = 3$: $(A - 3I)\mathbf{x} = \begin{pmatrix} -2 & 4 \\ 1 & -2\end{pmatrix}\begin{pmatrix} x \\ y\end{pmatrix} = \mathbf{0}$ gives $x = 2y$, so an eigenvector is $\begin{pmatrix} 2 \\ 1\end{pmatrix}$. M1 A1

$\lambda = -1$: $\begin{pmatrix} 2 & 4 \\ 1 & 2\end{pmatrix}\begin{pmatrix} x \\ y\end{pmatrix} = \mathbf{0}$ gives $x = -2y$, so an eigenvector is $\begin{pmatrix} 2 \\ -1\end{pmatrix}$. A1

Check: $A\begin{pmatrix} 2 \\ -1\end{pmatrix} = \begin{pmatrix} 2 - 4 \\ 2 - 1\end{pmatrix} = \begin{pmatrix} -2 \\ 1\end{pmatrix} = -1\begin{pmatrix} 2 \\ -1\end{pmatrix}$.

**(c)** The eigenvectors give the invariant lines through the origin: $y = \frac12x$ and $y = -\frac12x$. B1 Along $y = \frac12x$ points are stretched away from the origin by factor 3; along $y = -\frac12x$ each point is sent to its reflection in the origin.
:::

::: example d2 | Identifying a reflection by its eigenvectors
The matrix $R = \begin{pmatrix} 0.8 & 0.6 \\ 0.6 & -0.8\end{pmatrix}$ represents a reflection in a line through the origin.
(a) Show that the eigenvalues of $R$ are $1$ and $-1$.
(b) Find the equation of the mirror line.
(c) Explain why the eigenvectors of $R$ are perpendicular.
--- solution
**(a)** $\det(R - \lambda I) = (0.8 - \lambda)(-0.8 - \lambda) - 0.36 = \lambda^2 - 0.64 - 0.36 = \lambda^2 - 1$. M1 So $\lambda^2 = 1$ and $\lambda = \pm1$. A1

**(b)** Points on the mirror are invariant, so the mirror is the eigenvector line for $\lambda = 1$. M1
$$(R - I)\mathbf{x} = \begin{pmatrix} -0.2 & 0.6 \\ 0.6 & -1.8\end{pmatrix}\begin{pmatrix} x \\ y\end{pmatrix} = \mathbf{0} \implies -0.2x + 0.6y = 0 \implies x = 3y.$$
The mirror line is $y = \frac13x$. A1 Check: $R\begin{pmatrix} 3 \\ 1\end{pmatrix} = \begin{pmatrix} 2.4 + 0.6 \\ 1.8 - 0.8\end{pmatrix} = \begin{pmatrix} 3 \\ 1\end{pmatrix}$.

**(c)** For $\lambda = -1$: $1.8x + 0.6y = 0$, so $y = -3x$, eigenvector $\begin{pmatrix} 1 \\ -3\end{pmatrix}$, and $\begin{pmatrix} 3 \\ 1\end{pmatrix}\cdot\begin{pmatrix} 1 \\ -3\end{pmatrix} = 0$. B1 This had to happen for two reasons: geometrically, a reflection reverses exactly the direction perpendicular to the mirror; algebraically, $R$ is symmetric and its eigenvalues are different, and eigenvectors of a symmetric matrix with different eigenvalues are perpendicular. B1
:::

::: example d2 | Eigenvalues and eigenvectors of a 3 by 3 matrix
Let $M = \begin{pmatrix} 2 & 1 & -1 \\ -1 & 2 & 1 \\ -1 & 1 & 2\end{pmatrix}$.
(a) Show that the characteristic equation of $M$ is $(1 - \lambda)(2 - \lambda)(3 - \lambda) = 0$.
(b) Find an eigenvector for each eigenvalue.
--- solution
**(a)** Expand $\det(M - \lambda I)$ along the first row: M1
$$\begin{vmatrix} 2 - \lambda & 1 & -1 \\ -1 & 2 - \lambda & 1 \\ -1 & 1 & 2 - \lambda\end{vmatrix} = (2 - \lambda)\begin{vmatrix} 2 - \lambda & 1 \\ 1 & 2 - \lambda\end{vmatrix} - 1\begin{vmatrix} -1 & 1 \\ -1 & 2 - \lambda\end{vmatrix} + (-1)\begin{vmatrix} -1 & 2 - \lambda \\ -1 & 1\end{vmatrix}.$$
The three minors are $(2 - \lambda)^2 - 1 = (1 - \lambda)(3 - \lambda)$, then $-(2 - \lambda) + 1 = \lambda - 1$, then $-1 + (2 - \lambda) = 1 - \lambda$. So
$$\det(M - \lambda I) = (2 - \lambda)(1 - \lambda)(3 - \lambda) - (\lambda - 1) - (1 - \lambda) = (1 - \lambda)(2 - \lambda)(3 - \lambda),$$
since the last two terms cancel. A1 The eigenvalues are 1, 2 and 3. (Check: $1 + 2 + 3 = 6 = \operatorname{tr}M$, and $1 \times 2 \times 3 = 6 = \det M$.)

**(b)** Use the vector product of two rows of $M - \lambda I$. M1
- $\lambda = 1$: rows $(1, 1, -1)$ and $(-1, 1, 1)$; $(1, 1, -1) \times (-1, 1, 1) = (1 + 1, 1 - 1, 1 + 1) = (2, 0, 2)$, so take $\begin{pmatrix} 1 \\ 0 \\ 1\end{pmatrix}$. A1
- $\lambda = 2$: rows $(0, 1, -1)$ and $(-1, 0, 1)$ give $(1, 1, 1)$. A1
- $\lambda = 3$: rows $(-1, 1, -1)$ and $(-1, -1, 1)$; the product is $(1 - 1, 1 + 1, 1 + 1) = (0, 2, 2)$, so take $\begin{pmatrix} 0 \\ 1 \\ 1\end{pmatrix}$. A1

Check one: $M\begin{pmatrix} 0 \\ 1 \\ 1\end{pmatrix} = \begin{pmatrix} 0 \\ 3 \\ 3\end{pmatrix} = 3\begin{pmatrix} 0 \\ 1 \\ 1\end{pmatrix}$.
:::

::: example d3 | Diagonalising and finding a general power
For the matrix $M$ of the previous example:
(a) Write down a matrix $U$ and a diagonal matrix $D$ such that $M = UDU^{-1}$.
(b) Hence find $M^n$, and verify your answer when $n = 1$.
--- solution
**(a)** Columns of $U$ are the eigenvectors, in the same order as the eigenvalues in $D$: B1 B1
$$U = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 1 & 1 & 1\end{pmatrix}, \qquad D = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 3\end{pmatrix}.$$

**(b)** $M^n = UD^nU^{-1}$. M1 First invert $U$. Expanding along the first row, $\det U = 1(1 - 1) - 1(0 - 1) + 0 = 1$. The cofactor matrix is $\begin{pmatrix} 0 & 1 & -1 \\ -1 & 1 & 0 \\ 1 & -1 & 1\end{pmatrix}$, so
$$U^{-1} = \begin{pmatrix} 0 & -1 & 1 \\ 1 & 1 & -1 \\ -1 & 0 & 1\end{pmatrix}. \quad \text{M1 A1}$$
Then $UD^n = \begin{pmatrix} 1 & 2^n & 0 \\ 0 & 2^n & 3^n \\ 1 & 2^n & 3^n\end{pmatrix}$ and
$$M^n = UD^nU^{-1} = \begin{pmatrix} 2^n & 2^n - 1 & 1 - 2^n \\ 2^n - 3^n & 2^n & 3^n - 2^n \\ 2^n - 3^n & 2^n - 1 & 3^n - 2^n + 1\end{pmatrix}. \quad \text{M1 A1}$$
(For example, the $(1, 2)$ entry is row 1 of $UD^n$ times column 2 of $U^{-1}$: $1(-1) + 2^n(1) + 0 = 2^n - 1$.)

Verify $n = 1$: $\begin{pmatrix} 2 & 1 & -1 \\ -1 & 2 & 1 \\ -1 & 1 & 2\end{pmatrix} = M$. B1 As a further check, $n = 3$ gives top row $(8, 7, -7)$, which matches multiplying $M$ out three times.
:::

::: example d3 | Cayley-Hamilton for a 3 by 3 inverse
Let $T = \begin{pmatrix} 2 & 0 & 1 \\ 0 & 1 & 0 \\ 1 & 0 & 2\end{pmatrix}$.
(a) Show that the characteristic equation of $T$ is $\lambda^3 - 5\lambda^2 + 7\lambda - 3 = 0$.
(b) Use the Cayley-Hamilton theorem to find $T^{-1}$.
--- solution
**(a)** Expanding $\det(T - \lambda I)$ along the middle row, which has only one non-zero entry: M1
$$\det(T - \lambda I) = (1 - \lambda)\begin{vmatrix} 2 - \lambda & 1 \\ 1 & 2 - \lambda\end{vmatrix} = (1 - \lambda)\left[(2 - \lambda)^2 - 1\right] = (1 - \lambda)(1 - \lambda)(3 - \lambda).$$
Expanding, $(1 - \lambda)^2(3 - \lambda) = (1 - 2\lambda + \lambda^2)(3 - \lambda) = -\lambda^3 + 5\lambda^2 - 7\lambda + 3$. Setting this to zero and multiplying by $-1$ gives $\lambda^3 - 5\lambda^2 + 7\lambda - 3 = 0$. A1

**(b)** By Cayley-Hamilton, $T^3 - 5T^2 + 7T - 3I = 0$. M1 Rearranging, $T(T^2 - 5T + 7I) = 3I$, so $T^{-1} = \frac13(T^2 - 5T + 7I)$. M1 Now
$$T^2 = \begin{pmatrix} 5 & 0 & 4 \\ 0 & 1 & 0 \\ 4 & 0 & 5\end{pmatrix}, \quad T^2 - 5T + 7I = \begin{pmatrix} 5 - 10 + 7 & 0 & 4 - 5 \\ 0 & 1 - 5 + 7 & 0 \\ 4 - 5 & 0 & 5 - 10 + 7\end{pmatrix} = \begin{pmatrix} 2 & 0 & -1 \\ 0 & 3 & 0 \\ -1 & 0 & 2\end{pmatrix}.$$
So
$$T^{-1} = \frac13\begin{pmatrix} 2 & 0 & -1 \\ 0 & 3 & 0 \\ -1 & 0 & 2\end{pmatrix}. \quad \text{A1}$$
Check: row 1 of $T$ times column 1 of the answer is $\frac13(4 + 0 - 1) = 1$, and row 1 times column 3 is $\frac13(-2 + 0 + 2) = 0$.
:::

::: stretch | The long run of a two-state Markov chain
Each day a commuter either cycles (state 1) or takes the bus (state 2). If they cycle today, they take the bus tomorrow with probability $p$; if they take the bus today, they cycle tomorrow with probability $q$, where $0 < p, q < 1$. The probabilities for tomorrow are found from today's by multiplying by
$$K = \begin{pmatrix} 1 - p & q \\ p & 1 - q\end{pmatrix}.$$
(a) Show that the eigenvalues of $K$ are $1$ and $r = 1 - p - q$, and find corresponding eigenvectors.
(b) Find $K^n$, and hence show that, whatever the starting state, the probability of cycling tends to $\dfrac{q}{p + q}$.
(c) Explain, using the eigenvalues, why the convergence is fast when $p + q$ is close to 1 and slow when $p + q$ is close to 0 or 2.
--- solution
**(a)** $\operatorname{tr}K = 2 - p - q$ and $\det K = (1 - p)(1 - q) - pq = 1 - p - q$. So the characteristic equation is
$$\lambda^2 - (2 - p - q)\lambda + (1 - p - q) = 0 \iff (\lambda - 1)(\lambda - (1 - p - q)) = 0,$$
as you can check by expanding: the roots have sum $2 - p - q$ and product $1 - p - q$. So $\lambda = 1$ or $\lambda = r = 1 - p - q$. Since $0 < p + q < 2$, $r \neq 1$, so the eigenvalues are distinct.

For $\lambda = 1$: $-px + qy = 0$, so an eigenvector is $\begin{pmatrix} q \\ p\end{pmatrix}$. For $\lambda = r$: $(K - rI) = \begin{pmatrix} q & q \\ p & p\end{pmatrix}$, so $x + y = 0$ and an eigenvector is $\begin{pmatrix} 1 \\ -1\end{pmatrix}$.

**(b)** $U = \begin{pmatrix} q & 1 \\ p & -1\end{pmatrix}$, $\det U = -(p + q)$, $U^{-1} = \frac{1}{p + q}\begin{pmatrix} 1 & 1 \\ p & -q\end{pmatrix}$. Then
$$K^n = U\begin{pmatrix} 1 & 0 \\ 0 & r^n\end{pmatrix}U^{-1} = \frac{1}{p + q}\begin{pmatrix} q + pr^n & q - qr^n \\ p - pr^n & p + qr^n\end{pmatrix}.$$
Check $n = 0$: $\frac{1}{p + q}\begin{pmatrix} p + q & 0 \\ 0 & p + q\end{pmatrix} = I$. Since $|r| < 1$, $r^n \to 0$, so
$$K^n \to \frac{1}{p + q}\begin{pmatrix} q & q \\ p & p\end{pmatrix}.$$
Starting from $\begin{pmatrix} 1 \\ 0\end{pmatrix}$ (cycling) or $\begin{pmatrix} 0 \\ 1\end{pmatrix}$ (bus), or any probability vector $\begin{pmatrix} s \\ 1 - s\end{pmatrix}$, the limit is $\frac{1}{p + q}\begin{pmatrix} q \\ p\end{pmatrix}$: the probability of cycling tends to $\frac{q}{p + q}$. The limit is the eigenvector for eigenvalue 1, scaled so its entries add to 1. With $p = 0.2$ and $q = 0.3$, for example, the long-run probability of cycling is $0.6$.

**(c)** The distance from the limit is proportional to $r^n$, so the speed of convergence is governed by $|r| = |1 - p - q|$. When $p + q$ is near 1, $r$ is near 0 and the chain forgets its start almost at once. When $p + q$ is near 0 (the commuter rarely changes) $r$ is near 1, and when $p + q$ is near 2 (they nearly always switch) $r$ is near $-1$ and the probabilities oscillate; either way $|r|^n$ decays slowly. The second-largest eigenvalue controls how fast a Markov chain mixes, an idea used throughout probability and computer science.
:::

# Common mistakes
- **Accepting the zero vector** as an eigenvector. Eigenvectors must be non-zero; if your working gives only $\mathbf{x} = \mathbf{0}$, the eigenvalue is wrong.
- **Writing $A - \lambda$** instead of $A - \lambda I$: subtract $\lambda$ from the diagonal entries only.
- **Sign slips in $\det(A - \lambda I)$**, especially the middle term of a $3 \times 3$ expansion. Check the sum of the roots against the trace and the product against the determinant.
- **Mismatched order** of eigenvectors in $U$ and eigenvalues in $D$.
- **Multiplying in the wrong order**: $A^n = UD^nU^{-1}$, not $U^{-1}D^nU$ (unless you defined things with $D = UAU^{-1}$, which is not the convention).
- **Assuming every matrix is diagonalisable.** A repeated eigenvalue with only one line of eigenvectors (a shear) cannot be diagonalised.
- **Forgetting to normalise** for orthogonal diagonalisation, so that $P^{\mathrm T} \neq P^{-1}$.
- **Writing a number instead of a multiple of $I$** in Cayley-Hamilton: $A^2 - 7A + 10 = 0$ is meaningless; it must be $10I$.
- **Saying an eigenvalue $-1$ line is "a line of invariant points".** It is an invariant line, but its points are reflected in the origin. Only eigenvalue 1 gives invariant points.

# Exam technique
- Write the characteristic equation with the matrix $A - \lambda I$ or its determinant shown in full before expanding: that is the method mark.
- In a $3 \times 3$ expansion, choose a row or column with zeros, and look for a common factor such as $(1 - \lambda)$ before multiplying out.
- For each eigenvalue, write the matrix $A - \lambda I$ and the equation you solve. State the eigenvector next to its eigenvalue ("$\lambda = 2$: $\mathbf{x} = (1, 1, 1)$").
- Use the vector product of two rows of $A - \lambda I$ for $3 \times 3$ eigenvectors, and check by multiplying by $A$.
- For $M^n$: state $M^n = UD^nU^{-1}$, then check your final matrix at $n = 1$ (and $n = 0$ gives $I$).
- When a question says "hence", use the result just found. A Cayley-Hamilton "hence find $A^{-1}$" wants the rearrangement, not cofactors.
- If a parameter appears, keep it factorised as long as possible; the eigenvalues often come out as neat expressions in it.

# Board notes
- **AQA 7367**: compulsory statements C10 (eigenvalues and eigenvectors of $2 \times 2$ and $3 \times 3$ matrices, the characteristic equation, "the geometrical significance of eigenvalues and eigenvectors") and C11 (diagonalisation, $M = UDU^{-1}$, $M^n = UD^nU^{-1}$, "when eigenvalues are real"). AQA uses the letters $U$ and $D$. Orthogonal diagonalisation and the Cayley-Hamilton theorem are not named in the specification, but the $2 \times 2$ identity $A^2 - (\operatorname{tr}A)A + (\det A)I = 0$ can appear as an algebra question.
- **Edexcel 9FM0**: not in Core Pure. It is in the optional Further Pure Mathematics 2 paper, topic 3 "Further matrix algebra": eigenvalues and eigenvectors of $2 \times 2$ and $3 \times 3$ matrices (guidance: "repeated eigenvalues and complex eigenvalues" and "normalised vectors may be required"), reduction to diagonal form with $P^{-1}AP$ diagonal, "symmetric matrices and orthogonal diagonalisation", and the Cayley-Hamilton theorem ("every $2 \times 2$ or $3 \times 3$ matrix satisfies its own characteristic equation"). Edexcel writes $P$ where AQA writes $U$.
- **OCR H245** (Further Mathematics A): eigenvalues do not appear in Pure Core, which stops at invariant points and lines (4.03g). OCR students meet the ideas only as enrichment. (OCR MEI's separate qualification, H645, covers eigenvalues in an optional pure paper; check its specification if you sit MEI.)
- **All boards**: the formula booklets do not give the characteristic equation or the diagonalisation formula, so learn them.

# Connections
- **Determinants and inverses**: $\det(A - \lambda I) = 0$ is the singular-matrix condition; $\det A$ is the product of the eigenvalues.
- **Invariant points and lines**: eigenvectors are invariant lines through the origin, and eigenvalue 1 gives lines of invariant points.
- **Linear transformations**: the eigen-description of stretches, reflections, shears and rotations; the axis of a 3D rotation is its eigenvalue-1 eigenvector.
- **Complex numbers**: rotation matrices have eigenvalues $e^{\pm i\theta}$.
- **Proof by induction**: $A^n = UD^nU^{-1}$ is proved by induction, and so are the closed forms it produces.
- **Recurrence relations and differential equations**: the auxiliary equation of $u_{n+1} = au_n + bu_{n-1}$ is the characteristic equation of its matrix.
- **Further statistics and probability**: Markov chains, whose long-run behaviour is the eigenvector for eigenvalue 1.
- **University**: MIT 18.06 and Cambridge Part IA Vectors and Matrices treat eigenvalues, diagonalisation and the spectral theorem for symmetric matrices in full; in data science, principal component analysis diagonalises a covariance matrix.

# Summary
- $\mathbf{x} \neq \mathbf{0}$ is an eigenvector with eigenvalue $\lambda$ if $A\mathbf{x} = \lambda\mathbf{x}$: a direction the transformation does not turn.
- Eigenvalues solve $\det(A - \lambda I) = 0$; for $2 \times 2$, $\lambda^2 - (\operatorname{tr}A)\lambda + \det A = 0$. Sum of eigenvalues $= \operatorname{tr}A$, product $= \det A$.
- Eigenvectors solve $(A - \lambda I)\mathbf{x} = \mathbf{0}$; for $3 \times 3$, take the vector product of two rows.
- Geometry: eigenvectors span invariant lines through $O$; eigenvalue 1 means a line of invariant points; rotations have no real eigenvectors; a shear has only one.
- With eigenvectors as columns of $U$ and eigenvalues in matching order in $D$, $A = UDU^{-1}$ and $A^n = UD^nU^{-1}$. Distinct eigenvalues guarantee this works.
- Symmetric matrices have real eigenvalues and perpendicular eigenvectors: $A = PDP^{\mathrm T}$ with $P$ orthogonal (normalised columns).
- Cayley-Hamilton: every square matrix satisfies its characteristic equation, giving inverses and powers as combinations of $I, A, A^2$.

# Sources
- AQA, *A-level Further Mathematics 7367 specification*, compulsory content section C "Matrices", statements C10 and C11: https://www.aqa.org.uk/subjects/mathematics/a-level/further-mathematics-7367/specification/subject-content/compulsory-content
- Pearson Edexcel, *A level Further Mathematics 9FM0 specification*, Further Pure Mathematics 2, topic 3 "Further matrix algebra", statements 3.1 to 3.3 with guidance: https://qualifications.pearson.com/content/dam/pdf/A%20Level/Mathematics/2017/specification-and-sample-assesment/a-level-l3-further-mathematics-specification.pdf
- OCR, *A Level Further Mathematics A H245 specification* (version 1.3), Pure Core section 4.03 (checked for the absence of eigenvalue content).
- 3Blue1Brown, *Essence of linear algebra*, chapter 14 "Eigenvectors and eigenvalues" (and chapter 13 "Change of basis" for the coordinate view of $UDU^{-1}$): https://3blue1brown.com/topics/linear-algebra
- MIT OpenCourseWare 18.06SC Linear Algebra (Fall 2011), Unit II sessions "Eigenvalues and eigenvectors", "Diagonalization and powers of A" and "Symmetric matrices and positive definiteness": https://ocw.mit.edu/18-06SCF11
- AMSP Further Mathematics videos, matrices (eigenvalues and diagonalisation): https://amsp.org.uk/teachers/a-level-further-mathematics/resources/fm-videos/
- MEI Further Maths videos (AQA), matrices: https://mei.org.uk/resource/FM-Videos-AQA/

# Retrieval
Q: Define an eigenvector and eigenvalue of a square matrix $A$.
A: A non-zero vector $\mathbf{x}$ with $A\mathbf{x} = \lambda\mathbf{x}$ for some scalar $\lambda$; $\lambda$ is the eigenvalue.

Q: Why must an eigenvector be non-zero?
A: Because $A\mathbf{0} = \lambda\mathbf{0}$ for every $\lambda$, so allowing $\mathbf{0}$ would make every number an eigenvalue.

Q: Write the characteristic equation of a $2 \times 2$ matrix in terms of its trace and determinant.
A: $\lambda^2 - (\operatorname{tr}A)\lambda + \det A = 0$.

Q: What are the sum and the product of the eigenvalues of a matrix?
A: The sum is the trace; the product is the determinant.

Q: How do you find an eigenvector of a $3 \times 3$ matrix quickly?
A: Take the vector product of two non-parallel rows of $A - \lambda I$.

Q: What is the geometrical meaning of an eigenvector with eigenvalue 1?
A: A line of invariant points through the origin.

Q: State the diagonalisation formula and the formula for powers.
A: $A = UDU^{-1}$ with eigenvectors as columns of $U$ and eigenvalues in matching order in $D$; $A^n = UD^nU^{-1}$.

Q: Which $2 \times 2$ transformation has a repeated eigenvalue but cannot be diagonalised?
A: A shear, such as $\begin{pmatrix} 1 & 2 \\ 0 & 1\end{pmatrix}$: eigenvalue 1 twice, but only one line of eigenvectors.

Q: For a symmetric matrix, what replaces $U^{-1}$, and what must you do to the eigenvectors?
A: $P^{\mathrm T}$, after normalising the (perpendicular) eigenvectors, so $P^{\mathrm T}AP = D$.

Q: State the Cayley-Hamilton theorem.
A: Every square matrix satisfies its own characteristic equation, e.g. $A^2 - (\operatorname{tr}A)A + (\det A)I = 0$.

# Questions
::: q mcq d1 id=ev-01 sec=1 kind=detail
In which specification are eigenvalues and diagonalisation part of the compulsory content?
- [x] AQA 7367, statements C10 and C11.
- [ ] Edexcel 9FM0 Core Pure, topic 3.
- [ ] OCR H245 Pure Core, section 4.03.
- [ ] None of them: it is optional on every board.
--- explanation
AQA puts eigenvalues, eigenvectors and $M = UDU^{-1}$ in compulsory content (C10, C11). Edexcel has them only in the optional Further Pure 2 paper, not Core Pure. OCR H245 Pure Core does not include them at all, stopping at invariant points and lines. So "optional on every board" is wrong because of AQA.
:::

::: q mcq d1 id=ev-02 sec=2 kind=detail
Which statement about eigenvectors and eigenvalues is correct?
- [ ] An eigenvalue must be non-zero, but an eigenvector may be zero.
- [x] An eigenvector must be non-zero, but an eigenvalue may be zero.
- [ ] Both must be non-zero.
- [ ] Both may be zero.
--- explanation
The zero vector is excluded because $A\mathbf{0} = \lambda\mathbf{0}$ for every $\lambda$. An eigenvalue of 0 is allowed: it means a non-zero vector is sent to $\mathbf{0}$, which happens exactly when the matrix is singular. So the options requiring a non-zero eigenvalue, or allowing a zero eigenvector, are wrong.
:::

::: q numeric d1 id=ev-03 sec=2 answer=2 tol=0
Given that $\begin{pmatrix} 1 \\ -1\end{pmatrix}$ is an eigenvector of $\begin{pmatrix} 3 & 1 \\ 0 & 2\end{pmatrix}$, find the corresponding eigenvalue.
--- explanation
$\begin{pmatrix} 3 & 1 \\ 0 & 2\end{pmatrix}\begin{pmatrix} 1 \\ -1\end{pmatrix} = \begin{pmatrix} 2 \\ -2\end{pmatrix} = 2\begin{pmatrix} 1 \\ -1\end{pmatrix}$, so $\lambda = 2$.
:::

::: q numeric d1 id=ev-04 sec=3 answer=6 tol=0
Find the larger eigenvalue of $\begin{pmatrix} 5 & 2 \\ 2 & 2\end{pmatrix}$.
--- explanation
Trace 7, determinant $10 - 4 = 6$, so $\lambda^2 - 7\lambda + 6 = (\lambda - 1)(\lambda - 6) = 0$. The eigenvalues are 1 and 6.
:::

::: q mcq d2 id=ev-05 sec=3 kind=detail
A $3 \times 3$ matrix has eigenvalues $1$, $2$ and $3$. Which of the following must be true?
- [ ] $\det A = 6$ and $\operatorname{tr}A = 1$
- [x] $\det A = 6$ and $\operatorname{tr}A = 6$
- [ ] $\det A = 1$ and $\operatorname{tr}A = 6$
- [ ] Nothing can be said about $\det A$ without the matrix.
--- explanation
The product of the eigenvalues is the determinant ($1 \times 2 \times 3 = 6$) and their sum is the trace ($1 + 2 + 3 = 6$). Both hold for every matrix with these eigenvalues, so the last option is wrong, and the others use wrong values for one of them.
:::

::: q numeric d2 id=ev-06 sec=3 answer=-8 tol=0
A $3 \times 3$ matrix has trace 5. Two of its eigenvalues are $2$ and $-1$. Find its determinant.
--- explanation
The third eigenvalue is $5 - 2 - (-1) = 4$, from the sum of the eigenvalues. The determinant is the product: $2 \times (-1) \times 4 = -8$.
:::

::: q mcq d2 id=ev-07 sec=4
Which vector is an eigenvector of $\begin{pmatrix} 4 & 1 \\ 2 & 3\end{pmatrix}$ with eigenvalue 2?
- [ ] $\begin{pmatrix} 1 \\ 1\end{pmatrix}$
- [x] $\begin{pmatrix} -1 \\ 2\end{pmatrix}$
- [ ] $\begin{pmatrix} 2 \\ 1\end{pmatrix}$
- [ ] $\begin{pmatrix} 1 \\ 2\end{pmatrix}$
--- explanation
$A - 2I = \begin{pmatrix} 2 & 1 \\ 2 & 1\end{pmatrix}$ gives $2x + y = 0$, satisfied by $(-1, 2)$, a multiple of $(1, -2)$. $(1, 1)$ is an eigenvector, but for eigenvalue 5. $(2, 1)$ goes to $(9, 7)$ and $(1, 2)$ to $(6, 8)$, neither a multiple of the original.
:::

::: q numeric d2 id=ev-08 sec=4 answer=-1 tol=0
The matrix $N = \begin{pmatrix} 1 & 2 & 0 \\ 2 & 1 & 0 \\ 0 & 0 & 3\end{pmatrix}$ has an eigenvalue $-1$ with eigenvector $\begin{pmatrix} 1 \\ k \\ 0\end{pmatrix}$. Find $k$.
--- explanation
$N + I = \begin{pmatrix} 2 & 2 & 0 \\ 2 & 2 & 0 \\ 0 & 0 & 4\end{pmatrix}$, giving $2x + 2y = 0$ and $4z = 0$. With $x = 1$, $y = -1$, so $k = -1$. Check: $N(1, -1, 0)^{\mathrm T} = (-1, 1, 0)^{\mathrm T}$.
:::

::: q mcq d1 id=ev-09 sec=5 kind=detail
Which transformation of the plane has no real eigenvalues?
- [ ] Reflection in the line $y = x$
- [ ] Enlargement with scale factor $-2$
- [x] Rotation through $90°$ about the origin
- [ ] Shear with the $x$-axis invariant
--- explanation
A $90°$ rotation turns every direction, and its characteristic equation is $\lambda^2 + 1 = 0$. The reflection has eigenvalues $\pm1$, the enlargement $-2$ (repeated, every direction an eigenvector), and the shear $1$ (repeated, one line).
:::

::: q mcq d2 id=ev-10 sec=5 kind=detail
An eigenvector $\mathbf{x}$ of a $2 \times 2$ matrix has eigenvalue $-1$. What can you say about the line through the origin in the direction of $\mathbf{x}$?
- [ ] It is a line of invariant points.
- [x] It is an invariant line, but each point on it, other than $O$, moves to the other side of the origin.
- [ ] It is not invariant, because the direction is reversed.
- [ ] It is crushed onto the origin.
--- explanation
$A\mathbf{x} = -\mathbf{x}$, so each point is sent to its reflection in the origin, which is still on the line: the line is invariant but its points are not (only eigenvalue 1 gives invariant points). Reversal keeps a point on its line, so "not invariant" is wrong; crushing to the origin would be eigenvalue 0.
:::

::: q numeric d2 id=ev-11 sec=5 answer=0.3333 tol=0.001
The matrix $\begin{pmatrix} 0.8 & 0.6 \\ 0.6 & -0.8\end{pmatrix}$ represents reflection in the line $y = mx$. Find $m$, correct to 4 decimal places.
--- explanation
The mirror is the eigenvector line for $\lambda = 1$: $(0.8 - 1)x + 0.6y = 0$, so $y = \frac{0.2}{0.6}x = \frac13x$. So $m = 0.3333$.
:::

::: q mcq d2 id=ev-12 sec=6 kind=detail
A matrix has eigenvalue 4 with eigenvector $\mathbf{p}$ and eigenvalue $-1$ with eigenvector $\mathbf{q}$. Which pair satisfies $A = UDU^{-1}$?
- [ ] $U = (\mathbf{p}\;\mathbf{q})$, $D = \begin{pmatrix} -1 & 0 \\ 0 & 4\end{pmatrix}$
- [x] $U = (\mathbf{q}\;\mathbf{p})$, $D = \begin{pmatrix} -1 & 0 \\ 0 & 4\end{pmatrix}$
- [ ] $U = (\mathbf{q}\;\mathbf{p})$, $D = \begin{pmatrix} 4 & 0 \\ 0 & -1\end{pmatrix}$
- [ ] Any of these, since $U$ and $D$ are not unique.
--- explanation
The $k$th column of $U$ must be the eigenvector for the $k$th diagonal entry of $D$. Only the second option matches: $\mathbf{q}$ with $-1$, then $\mathbf{p}$ with $4$. $U$ and $D$ are not unique, but the orders must still match, so "any of these" is wrong.
:::

::: q mcq d2 id=ev-13 sec=6 kind=detail
Why is $\begin{pmatrix} 1 & 2 \\ 0 & 1\end{pmatrix}$ not diagonalisable?
- [ ] Its determinant is zero.
- [ ] Its eigenvalues are complex.
- [x] Its only eigenvalue, 1, has just one line of eigenvectors, so there are not two independent eigenvectors to form $U$.
- [ ] Every matrix with a repeated eigenvalue fails to be diagonalisable.
--- explanation
The determinant is 1 and the eigenvalue 1 is real. $A - I = \begin{pmatrix} 0 & 2 \\ 0 & 0\end{pmatrix}$ forces $y = 0$, so only multiples of $(1, 0)$ are eigenvectors. Repeated eigenvalues do not always prevent diagonalisation: $3I$ and the matrix $S$ in the lesson are diagonalisable.
:::

::: q numeric d2 id=ev-14 sec=7 answer=86 tol=0
Using $A^n = \frac13\begin{pmatrix} 2 \cdot 5^n + 2^n & 5^n - 2^n \\ 2 \cdot 5^n - 2 \cdot 2^n & 5^n + 2 \cdot 2^n\end{pmatrix}$ for $A = \begin{pmatrix} 4 & 1 \\ 2 & 3\end{pmatrix}$, find the top-left entry of $A^3$.
--- explanation
$\frac13(2 \times 125 + 8) = \frac{258}{3} = 86$. Direct multiplication confirms $A^3 = \begin{pmatrix} 86 & 39 \\ 78 & 47\end{pmatrix}$.
:::

::: q numeric d3 id=ev-15 sec=7 answer=11605 tol=0
A sequence has $u_0 = 0$, $u_1 = 1$ and $u_{n+1} = u_n + 6u_{n-1}$. By diagonalising $\begin{pmatrix} 1 & 6 \\ 1 & 0\end{pmatrix}$, or otherwise, find $u_{10}$.
--- explanation
The characteristic equation is $\lambda^2 - \lambda - 6 = 0$, so $\lambda = 3$ or $-2$, and $u_n = A\cdot3^n + B(-2)^n$. From $u_0 = 0$ and $u_1 = 1$, $A = \frac15$, $B = -\frac15$, so $u_n = \frac15\left(3^n - (-2)^n\right)$. Then $u_{10} = \frac15(59049 - 1024) = 11605$.
:::

::: q mcq d2 id=ev-16 sec=8 kind=detail
$A$ is a real symmetric matrix with distinct eigenvalues, and $P$ has its normalised eigenvectors as columns. Which is true?
- [ ] $P^{-1}AP$ is diagonal, but $P^{-1}$ must be found by cofactors.
- [x] $P^{\mathrm T}AP$ is diagonal, because $P^{\mathrm T} = P^{-1}$.
- [ ] $PAP^{\mathrm T}$ is diagonal.
- [ ] The eigenvalues may be complex, so $P$ may not exist.
--- explanation
Eigenvectors of a symmetric matrix with distinct eigenvalues are perpendicular; normalised, they make $P$ orthogonal, so $P^{-1} = P^{\mathrm T}$ and no cofactors are needed. The order must be $P^{\mathrm T}AP$, not $PAP^{\mathrm T}$. A real symmetric matrix always has real eigenvalues.
:::

::: q numeric d2 id=ev-17 sec=8 answer=-2 tol=0
The symmetric matrix $\begin{pmatrix} 3 & 2 \\ 2 & 0\end{pmatrix}$ has an eigenvector $\begin{pmatrix} 2 \\ 1\end{pmatrix}$ for the eigenvalue 4. Without solving the characteristic equation, its other eigenvector is $\begin{pmatrix} 1 \\ k\end{pmatrix}$. Find $k$.
--- explanation
Eigenvectors of a symmetric matrix with different eigenvalues are perpendicular, so $2 + k = 0$ and $k = -2$. Check: $\begin{pmatrix} 3 & 2 \\ 2 & 0\end{pmatrix}\begin{pmatrix} 1 \\ -2\end{pmatrix} = \begin{pmatrix} -1 \\ 2\end{pmatrix}$, eigenvalue $-1$.
:::

::: q mcq d2 id=ev-18 sec=9
$A$ is a $2 \times 2$ matrix with trace 7 and determinant 10. Which expression equals $A^{-1}$?
- [ ] $\frac{1}{10}(A - 7I)$
- [x] $\frac{1}{10}(7I - A)$
- [ ] $\frac{1}{7}(10I - A)$
- [ ] $7I - 10A$
--- explanation
Cayley-Hamilton: $A^2 - 7A + 10I = 0$, so $A(7I - A) = 10I$ and $A^{-1} = \frac{1}{10}(7I - A)$. The first option has the wrong sign; the third swaps the roles of trace and determinant; the last is not an inverse at all.
:::

::: q numeric d3 id=ev-19 sec=9 answer=39 tol=0
For $A = \begin{pmatrix} 4 & 1 \\ 2 & 3\end{pmatrix}$, the Cayley-Hamilton theorem gives $A^3 = pA + qI$. Find $p$.
--- explanation
$A^2 = 7A - 10I$, so $A^3 = 7A^2 - 10A = 7(7A - 10I) - 10A = 39A - 70I$. So $p = 39$ (and $q = -70$). Check: top-left entry $39 \times 4 - 70 = 86$.
:::

::: q mcq d1 id=ev-20 sec=10
A question says "Show that $\lambda = 3$ is an eigenvalue of $N$." Which answer earns full marks most efficiently?
- [ ] Use a calculator to list the eigenvalues of $N$ and point to the 3.
- [x] Show that $\det(N - 3I) = 0$, with the determinant worked out.
- [ ] Show that $\det N = 3$.
- [ ] Find the trace of $N$ and show it equals 3.
--- explanation
$\lambda$ is an eigenvalue exactly when $\det(N - \lambda I) = 0$, so evaluating $\det(N - 3I)$ is a complete proof. A calculator listing gives no working for a "show that". The determinant and trace are the product and sum of all the eigenvalues, so neither shows that 3 is one of them.
:::

::: q mcq d3 id=ev-25 sec=5 kind=detail
A $2 \times 2$ matrix $A$ has eigenvalues 0 and 3. Which statement is false?
- [ ] $A$ is singular.
- [ ] Some line through the origin is mapped entirely to the origin.
- [x] $A$ cannot be diagonalised, because one eigenvalue is zero.
- [ ] $\operatorname{tr}A = 3$.
--- explanation
An eigenvalue of 0 is allowed, and the eigenvalues are distinct, so $A$ is diagonalisable with $D = \begin{pmatrix} 0 & 0 \\ 0 & 3\end{pmatrix}$ (it is $U$ that must be invertible, not $D$). The other statements are true: $\det A = 0 \times 3 = 0$, the eigenvector for 0 spans a line sent to $O$, and the trace is $0 + 3$.
:::

::: q numeric d2 id=ev-24 sec=6 kind=detail answer=-6 tol=0
$A = UDU^{-1}$ where $D = \begin{pmatrix} 2 & 0 & 0 \\ 0 & -1 & 0 \\ 0 & 0 & 3\end{pmatrix}$. Find $\det A$.
--- explanation
$\det A = \det U \det D \det(U^{-1}) = \det D = 2 \times (-1) \times 3 = -6$, since $\det U\det(U^{-1}) = 1$.
:::

::: q written d2 id=ev-21 sec=4 marks=7
Let $B = \begin{pmatrix} 1 & 4 \\ 1 & 1\end{pmatrix}$.
(a) Find the eigenvalues of $B$.
(b) Find an eigenvector for each eigenvalue.
(c) Write down matrices $U$ and $D$ such that $B = UDU^{-1}$.
--- markscheme
- M1: $\det(B - \lambda I) = (1 - \lambda)^2 - 4 = 0$ or $\lambda^2 - 2\lambda - 3 = 0$.
- A1: $\lambda = 3$ and $\lambda = -1$.
- M1: solves $(B - \lambda I)\mathbf{x} = \mathbf{0}$ for one eigenvalue.
- A1: $\lambda = 3$: any non-zero multiple of $\begin{pmatrix} 2 \\ 1\end{pmatrix}$.
- A1: $\lambda = -1$: any non-zero multiple of $\begin{pmatrix} 2 \\ -1\end{pmatrix}$.
- B1: $U$ with the eigenvectors as columns.
- B1: $D$ with the eigenvalues in matching order.
--- model
(a) $(1 - \lambda)^2 - 4 = 0$, so $1 - \lambda = \pm2$ and $\lambda = -1$ or $3$.

(b) $\lambda = 3$: $-2x + 4y = 0$, so $x = 2y$: $\begin{pmatrix} 2 \\ 1\end{pmatrix}$. $\lambda = -1$: $2x + 4y = 0$, so $x = -2y$: $\begin{pmatrix} 2 \\ -1\end{pmatrix}$.

(c) $U = \begin{pmatrix} 2 & 2 \\ 1 & -1\end{pmatrix}$, $D = \begin{pmatrix} 3 & 0 \\ 0 & -1\end{pmatrix}$.
--- explanation
Check with trace and determinant: $3 + (-1) = 2$ and $3 \times (-1) = -3 = 1 - 4$. Swapping the columns of $U$ is fine if the diagonal of $D$ is swapped too.
:::

::: q written d3 id=ev-22 sec=7 marks=8
Let $C = \begin{pmatrix} 5 & -2 \\ 1 & 2\end{pmatrix}$.
(a) Find the eigenvalues of $C$ and a corresponding eigenvector for each.
(b) Hence find $C^n$ in the form $\begin{pmatrix} f(n) & g(n) \\ h(n) & k(n)\end{pmatrix}$, and verify your answer for $n = 2$.
--- markscheme
- M1: $\lambda^2 - 7\lambda + 12 = 0$.
- A1: $\lambda = 3, 4$.
- A1: eigenvectors $\begin{pmatrix} 2 \\ 1\end{pmatrix}$ for 4 and $\begin{pmatrix} 1 \\ 1\end{pmatrix}$ for 3 (or multiples).
- M1: $C^n = UD^nU^{-1}$ with consistent $U$ and $D$.
- B1: correct $U^{-1}$.
- M1: multiplies out in the correct order.
- A1: $C^n = \begin{pmatrix} 2 \cdot 4^n - 3^n & 2 \cdot 3^n - 2 \cdot 4^n \\ 4^n - 3^n & 2 \cdot 3^n - 4^n\end{pmatrix}$.
- B1: verifies $C^2 = \begin{pmatrix} 23 & -14 \\ 7 & 2\end{pmatrix}$.
--- model
(a) Trace 7, determinant $10 + 2 = 12$: $\lambda^2 - 7\lambda + 12 = (\lambda - 3)(\lambda - 4) = 0$. $\lambda = 4$: $x - 2y = 0$, so $\begin{pmatrix} 2 \\ 1\end{pmatrix}$. $\lambda = 3$: $2x - 2y = 0$, so $\begin{pmatrix} 1 \\ 1\end{pmatrix}$.

(b) $U = \begin{pmatrix} 2 & 1 \\ 1 & 1\end{pmatrix}$, $D = \begin{pmatrix} 4 & 0 \\ 0 & 3\end{pmatrix}$, $\det U = 1$, $U^{-1} = \begin{pmatrix} 1 & -1 \\ -1 & 2\end{pmatrix}$.
$$C^n = \begin{pmatrix} 2 \cdot 4^n & 3^n \\ 4^n & 3^n\end{pmatrix}\begin{pmatrix} 1 & -1 \\ -1 & 2\end{pmatrix} = \begin{pmatrix} 2 \cdot 4^n - 3^n & 2 \cdot 3^n - 2 \cdot 4^n \\ 4^n - 3^n & 2 \cdot 3^n - 4^n\end{pmatrix}.$$
At $n = 2$: $\begin{pmatrix} 32 - 9 & 18 - 32 \\ 16 - 9 & 18 - 16\end{pmatrix} = \begin{pmatrix} 23 & -14 \\ 7 & 2\end{pmatrix}$, and directly $C^2 = \begin{pmatrix} 25 - 2 & -10 - 4 \\ 5 + 2 & -2 + 4\end{pmatrix} = \begin{pmatrix} 23 & -14 \\ 7 & 2\end{pmatrix}$.
--- explanation
Choosing $U$ with determinant 1 keeps the arithmetic clean; any consistent choice gives the same $C^n$. Check $n = 1$ too: $\begin{pmatrix} 5 & -2 \\ 1 & 2\end{pmatrix}$.
:::

::: q written d3 id=ev-23 sec=9 marks=6
A $3 \times 3$ matrix $A$ satisfies $\det(A - \lambda I) = -(\lambda^3 - 4\lambda^2 + \lambda + 6)$.
(a) State the Cayley-Hamilton theorem and use it to express $A^{-1}$ in terms of $A^2$, $A$ and $I$.
(b) Find constants $p$, $q$ and $r$ such that $A^4 = pA^2 + qA + rI$.
--- markscheme
- B1: every square matrix satisfies its own characteristic equation, so $A^3 - 4A^2 + A + 6I = 0$.
- M1: rearranges to $A(A^2 - 4A + I) = -6I$.
- A1: $A^{-1} = -\frac16(A^2 - 4A + I)$.
- M1: multiplies by $A$: $A^4 = 4A^3 - A^2 - 6A$.
- M1: substitutes $A^3 = 4A^2 - A - 6I$.
- A1: $A^4 = 15A^2 - 10A - 24I$, so $p = 15$, $q = -10$, $r = -24$.
--- model
(a) Cayley-Hamilton: every square matrix satisfies its own characteristic equation, so $A^3 - 4A^2 + A + 6I = 0$. Then $A(A^2 - 4A + I) = -6I$, so $A^{-1} = -\frac16(A^2 - 4A + I)$, which exists because the constant term is non-zero.

(b) Multiply the theorem by $A$: $A^4 = 4A^3 - A^2 - 6A$. Substitute $A^3 = 4A^2 - A - 6I$:
$$A^4 = 16A^2 - 4A - 24I - A^2 - 6A = 15A^2 - 10A - 24I.$$
So $p = 15$, $q = -10$, $r = -24$.
--- explanation
Check with the eigenvalues, which are the roots $-1$, $2$ and $3$ of $\lambda^3 - 4\lambda^2 + \lambda + 6$: each must satisfy $\lambda^4 = 15\lambda^2 - 10\lambda - 24$. For $\lambda = 3$: $81 = 135 - 30 - 24$. For $\lambda = 2$: $16 = 60 - 20 - 24$. For $\lambda = -1$: $1 = 15 + 10 - 24$.
:::
