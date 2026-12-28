---
id: afm.matrices.solving-systems-of-equations
title: Solving systems of equations
version: 1
updated: 2026-12-28
minutes: 110
---
# Objectives
- Write a system of two or three linear equations as a single matrix equation $A\mathbf{x} = \mathbf{b}$, and solve it using $\mathbf{x} = A^{-1}\mathbf{b}$ when $A$ is non-singular.
- Prove that a square system has exactly one solution if and only if $\det A \neq 0$, and explain why a singular system has either no solutions or infinitely many.
- Solve any system by elimination, setting out the working the way mark schemes reward, and use elimination to test a singular system for consistency.
- Interpret the solution, or failure of solution, geometrically: two lines in the plane, and the possible configurations of three planes in space (a single point, a sheaf, a prism, parallel and coincident planes).
- Identify the configuration from the determinant, the normal vectors and a consistency check, and find the line of intersection of a sheaf in vector form.
- Handle systems containing parameters: find the values that make the system singular, and the further condition that makes it consistent.

# Prerequisites
- Determinants and inverses: $3 \times 3$ determinants by cofactor expansion, the adjugate method for a $3 \times 3$ inverse, and "singular means determinant zero".
- Vectors: the Cartesian equation of a plane $\mathbf{n}\cdot\mathbf{r} = d$, with $\mathbf{n}$ normal to the plane, the vector equation of a line $\mathbf{r} = \mathbf{a} + t\mathbf{d}$, and the vector product.
- Ordinary simultaneous equations by substitution and elimination (GCSE and A-level Mathematics).

# Why systems of equations matter
Simultaneous linear equations are the oldest problem in algebra. A Chinese text, *The Nine Chapters on the Mathematical Art*, solved them by what we now call elimination two thousand years ago. They matter because so many problems, once you strip away the context, are "find the unknowns that satisfy all these linear conditions at once": balancing chemical equations, finding currents in an electrical circuit, fitting a quadratic through three points, mixing ingredients to hit nutritional targets, or working out where three planes in a computer graphics scene meet.

**What this lesson adds to what you know.** You can already solve two equations in two unknowns. With matrices, three things become possible.
1. **One method for any size.** The system becomes a single equation $A\mathbf{x} = \mathbf{b}$, solved by $\mathbf{x} = A^{-1}\mathbf{b}$, exactly like $5x = 15$ is solved by $x = \frac15 \times 15$.
2. **A test before you start.** The determinant tells you in advance whether there is exactly one solution.
3. **A picture of failure.** When there is no unique solution, the geometry of planes explains why: the planes are parallel, or meet in a line, or form a triangular tube. This is the heart of the topic and the source of most of the marks.

**Where it is examined.** All three boards require it in their compulsory core.
- **AQA 7367**: C7 "Solve three linear simultaneous equations in three variables by use of the inverse matrix", and C8 "Interpret geometrically the solution and failure of solution of three simultaneous linear equations".
- **Edexcel 9FM0**: Core Pure topic 3, statements 3.7 and 3.8 with the same wording. The guidance says students "should be aware of the different possible geometrical configurations of three planes", including when they "meet in a point", "form a sheaf", or "form a prism or are otherwise inconsistent".
- **OCR H245**: Pure Core 4.03r "solve two or three linear simultaneous equations in two or three variables by the use of an inverse matrix", 4.03s, deciding "whether the equations have an infinite set of solutions (the equations are consistent) or no solutions", and 4.03t, "the different ways in which two or three distinct planes can intersect in 3-D space", "including cases where two or three of the planes are parallel".

Typical questions: solve a system using a given or calculated inverse; find the values of a parameter for which there is no unique solution; for such a value, decide whether the equations are consistent; describe the configuration of the planes; find the line of intersection.

**Beyond the exam.** Solving huge linear systems is one of the main jobs of scientific computing: weather models, structural engineering and machine learning all reduce to systems with millions of unknowns. They are solved by elimination (in a refined form called LU decomposition), not by inverting the matrix, because elimination is faster and loses less accuracy. In the Cambridge course you will meet this in the first-year mathematics and in scientific computing.

**Pause and predict.** Two equations $x + y = 3$ and $2x + 2y = 7$: how many solutions? (Answer: none. The second says $x + y = 3.5$, which contradicts the first. As lines they are parallel and never meet.)

# Three equations as one matrix equation
**Writing the system as a matrix equation.** The system
$$\begin{aligned} 2x + y - z &= -3 \\ x + 3y + 2z &= 1 \\ x - y + z &= 6 \end{aligned}$$
is exactly the matrix equation
$$\begin{pmatrix} 2 & 1 & -1 \\ 1 & 3 & 2 \\ 1 & -1 & 1\end{pmatrix}\begin{pmatrix} x \\ y \\ z\end{pmatrix} = \begin{pmatrix} -3 \\ 1 \\ 6\end{pmatrix}, \qquad\text{that is}\qquad A\mathbf{x} = \mathbf{b}.$$
Check by multiplying out: row 1 of $A$ times $\mathbf{x}$ is $2x + y - z$, which is the left side of the first equation. The matrix $A$ is the **coefficient matrix**: row $i$ holds the coefficients of equation $i$, and column $j$ holds all the coefficients of the $j$th unknown. Missing terms are zeros: $x + 3z = 3$ has row $(1, 0, 3)$.

**Solving with the inverse.** If $\det A \neq 0$, multiply both sides on the **left** by $A^{-1}$:
$$A^{-1}A\mathbf{x} = A^{-1}\mathbf{b} \implies \mathbf{x} = A^{-1}\mathbf{b}.$$
For the system above, $\det A = 2(3 + 2) - 1(1 - 2) + (-1)(-1 - 3) = 10 + 1 + 4 = 15$, and the adjugate method from the previous lesson gives
$$A^{-1} = \frac{1}{15}\begin{pmatrix} 5 & 0 & 5 \\ 1 & 3 & -5 \\ -4 & 3 & 5\end{pmatrix}, \qquad \mathbf{x} = \frac{1}{15}\begin{pmatrix} -15 + 0 + 30 \\ -3 + 3 - 30 \\ 12 + 3 + 30\end{pmatrix} = \begin{pmatrix} 1 \\ -2 \\ 3\end{pmatrix}.$$
Check in the original equations: $2 - 2 - 3 = -3$, $1 - 6 + 6 = 1$, $1 + 2 + 3 = 6$.

**Theorem: a square system has exactly one solution if and only if $\det A \neq 0$.**
- *If $\det A \neq 0$:* $\mathbf{x} = A^{-1}\mathbf{b}$ is a solution, because $A(A^{-1}\mathbf{b}) = \mathbf{b}$. It is the only one: if $A\mathbf{x} = \mathbf{b}$ then multiplying by $A^{-1}$ forces $\mathbf{x} = A^{-1}\mathbf{b}$.
- *If $\det A = 0$:* there is a non-zero vector $\mathbf{v}$ with $A\mathbf{v} = \mathbf{0}$ (the singular transformation squashes some direction to nothing; this is the eigenvalue-zero idea from the eigenvalues lesson). Now if $\mathbf{x}_0$ is any solution, so is $\mathbf{x}_0 + t\mathbf{v}$ for every $t$, since $A(\mathbf{x}_0 + t\mathbf{v}) = \mathbf{b} + t\mathbf{0} = \mathbf{b}$. So either there is no solution at all, or there are infinitely many. **A singular system never has exactly one solution.**

This dichotomy is the organising idea of the whole lesson:
$$\det A \neq 0 \implies \text{exactly one solution}; \qquad \det A = 0 \implies \text{none (inconsistent) or infinitely many (consistent)}.$$
A system with at least one solution is called **consistent**; a system with none is **inconsistent**.

**The second view: columns.** There is another way to read $A\mathbf{x} = \mathbf{b}$ that makes the theorem feel inevitable. Multiplying out,
$$A\mathbf{x} = x\begin{pmatrix} 2 \\ 1 \\ 1\end{pmatrix} + y\begin{pmatrix} 1 \\ 3 \\ -1\end{pmatrix} + z\begin{pmatrix} -1 \\ 2 \\ 1\end{pmatrix}.$$
So solving the system means finding how much of each column to mix to make $\mathbf{b}$. If the three columns point in genuinely different directions (not all in one plane), they can be mixed to reach any vector in space, in exactly one way: that is $\det A \neq 0$, since the determinant is the volume of the box the columns span. If the columns lie in a plane (zero volume, $\det A = 0$), then only vectors $\mathbf{b}$ in that plane can be reached at all, and those that can be reached can be reached in infinitely many ways. Inconsistent means $\mathbf{b}$ is off the plane of the columns; consistent means it is on it.

**Calculator use.** All three boards allow calculators that invert $3 \times 3$ matrices, and many calculators solve systems directly. For a numerical system with no instruction to show working, that is fine and fast. But a question that says "use algebra", "show that", or contains a parameter needs the working, and a calculator cannot tell you *why* there is no solution.

**Pause and predict.** If $A^{-1} = \begin{pmatrix} 1 & 2 & 0 \\ 0 & 1 & 1 \\ 1 & 0 & 1\end{pmatrix}$ and $A\mathbf{x} = \begin{pmatrix} 1 \\ 2 \\ 3\end{pmatrix}$, what is $\mathbf{x}$? (Answer: $A^{-1}\mathbf{b} = \begin{pmatrix} 1 + 4 + 0 \\ 0 + 2 + 3 \\ 1 + 0 + 3\end{pmatrix} = \begin{pmatrix} 5 \\ 5 \\ 4\end{pmatrix}$. You never needed $A$ itself.)

# Elimination: the method that always works
The inverse method only works when $\det A \neq 0$. Elimination works every time, and when the system is singular it is the method that tells you whether there are no solutions or infinitely many. It also uses far less arithmetic than finding a $3 \times 3$ inverse by hand.

**The allowed operations.** The solutions of a system do not change if you
1. swap two equations;
2. multiply an equation by a **non-zero** constant;
3. add a multiple of one equation to another.

Each operation can be undone by another of the same kind (swap back; divide by the constant; subtract the multiple again), so no solutions are gained or lost. Multiplying by zero is forbidden because it cannot be undone: it throws an equation away.

**The method.** Use the first equation to eliminate $x$ from the other two. Then use one of the new equations to eliminate $y$ from the other. You are left with one equation in $z$; solve it and substitute back. This is **Gaussian elimination**, and the back-substitution at the end is why it is set out from the top down.

::: viz steps | Elimination on the system $x + y + z = 2$, $2x - y + 3z = 0$, $x + 2y - z = 5$. Press Next and, before each step is revealed, decide which multiple of which equation you would use. Notice that each stage has one fewer unknown, and that you check the answer in all three original equations at the end.
**Label the equations.** (1) $x + y + z = 2$, (2) $2x - y + 3z = 0$, (3) $x + 2y - z = 5$. The determinant of the coefficient matrix is $5 \neq 0$, so we expect exactly one solution.
--- step
**Eliminate $x$.** (2) $-$ 2(1): $-3y + z = -4$. Call this (4). (3) $-$ (1): $y - 2z = 3$. Call this (5).
--- step
**Eliminate $y$.** From (5), $y = 3 + 2z$. Substitute into (4): $-3(3 + 2z) + z = -4$, so $-9 - 5z = -4$ and $z = -1$.
--- step
**Back-substitute.** $y = 3 + 2(-1) = 1$, and from (1), $x = 2 - y - z = 2 - 1 + 1 = 2$.
--- step
**Check in all three.** (1) $2 + 1 - 1 = 2$. (2) $4 - 1 - 3 = 0$. (3) $2 + 2 + 1 = 5$. The solution is $(x, y, z) = (2, 1, -1)$, the single point where the three planes meet.
:::

**What elimination looks like when the system is singular.** Suppose that after eliminating $x$ you get two equations whose left sides are multiples of each other, say $-5y + 5z = -5$ and $y - z = 1$. Then one of two things happens when you eliminate $y$:
- the right sides match too ($-5y + 5z = -5$ is $-5$ times $y - z = 1$), and the step gives $0 = 0$. The system is **consistent** with infinitely many solutions: one equation has effectively disappeared, so one unknown is free.
- the right sides do not match (say $y - z = 1$ and $y - z = 2$), and the step gives something like $0 = 1$. The system is **inconsistent**: no solutions.

So singular systems announce themselves during elimination: a whole equation collapses to $0 = 0$ or to $0 = c$ with $c \neq 0$. Sections 6 and 7 use this.

**Matrix language (optional, but used at university).** The same steps can be done on the **augmented matrix** $(A \mid \mathbf{b})$, writing only the numbers, with row operations instead of equation operations. Row operations of type 3 do not change the determinant, which is why elimination and the determinant always agree about whether the system is singular: if elimination produces a zero row on the left, the determinant was 0.

**Pause and predict.** Is "replace equation (2) by (2) $-$ (2)" an allowed operation? (Answer: no. It is adding $-1$ times an equation to *itself*, which turns (2) into $0 = 0$ and loses the information in it. Operation 3 adds a multiple of a *different* equation.)

# Two equations in two unknowns: the picture in the plane
OCR asks explicitly for systems of two equations too, and the $2 \times 2$ picture is the best way to understand the $3 \times 3$ one.

Each equation $ax + by = c$ (with $a$, $b$ not both zero) is a straight line. Solving two such equations means finding the points on both lines. There are exactly three possibilities.
1. **The lines cross**: exactly one solution. This happens when the lines have different gradients, which is exactly when $\det\begin{pmatrix} a_1 & b_1 \\ a_2 & b_2\end{pmatrix} = a_1b_2 - a_2b_1 \neq 0$.
2. **The lines are parallel and distinct**: no solution (inconsistent).
3. **The lines are the same line**: infinitely many solutions (consistent).

In cases 2 and 3 the determinant is zero: $a_1b_2 = a_2b_1$ says the normal vectors $(a_1, b_1)$ and $(a_2, b_2)$ are parallel, so the lines are parallel. The right-hand sides decide between "distinct" and "the same".

For example, with $kx + 2y = 3$ and $8x + ky = 5$, the determinant is $k^2 - 16$, so there is a unique solution unless $k = \pm4$. At $k = 4$ the equations are $4x + 2y = 3$ and $8x + 4y = 5$; doubling the first gives $8x + 4y = 6 \neq 5$, so the lines are parallel and distinct. At $k = -4$: $-4x + 2y = 3$ doubled is $-8x + 4y = 6$, which is $8x - 4y = -6$, but the second equation says $8x - 4y = 5$: parallel again. So for this system "no unique solution" always means "no solution at all".

::: viz plot x=-5:5 y=-5:5 | Two lines: $y = mx + 1$ and $y = 2x + c$. Start with $m = -1$ and $c = -2$: the lines cross at exactly one point, $(1, 0)$. Drag $m$ to exactly 2: the lines become parallel (the determinant is zero), and they never meet, so the equations are inconsistent. Now, keeping $m = 2$, drag $c$ to 1: the lines lie on top of each other and every point of the line is a solution. Notice that the determinant (gradients) decides "unique or not", and only then do the constants decide "none or infinitely many".
y = m*x + 1
y = 2*x + c
param m = -1 [-4, 4]
param c = -2 [-4, 4]
:::

**Pause and predict.** Solve $3x + 2y = 7$, $x - y = -1$, and describe the lines. (Answer: from the second, $x = y - 1$; then $3y - 3 + 2y = 7$, so $y = 2$, $x = 1$. The lines cross at $(1, 2)$; the determinant is $-3 - 2 = -5 \neq 0$.)

# How three planes can meet
In three dimensions, each equation $a x + b y + c z = d$ is a **plane** with normal vector $\mathbf{n} = (a, b, c)$. Solving three equations means finding the points on all three planes. Because planes can be arranged in more ways than lines, there are more cases, and you must know them all by name.

**Case A: $\det A \neq 0$. The planes meet at a single point.** This is the "general" case, like three walls of a room meeting at a corner. No two normals are parallel, and the three normals are not coplanar.

**When $\det A = 0$**, the three normal vectors are coplanar (the rows of $A$ are the normals, and $\det A$ is the volume they span, so zero volume means they lie in a plane). Then the planes cannot meet at a single point. What happens depends on whether any planes are parallel and whether the system is consistent.

**No two planes parallel (no two normals are multiples):**
- **Case B: a sheaf.** All three planes contain a common line, like pages of a book meeting at the spine. Consistent, with infinitely many solutions forming that line.
- **Case C: a prism.** Each pair of planes meets in a line, but the three lines are parallel and distinct, so the planes form a triangular tube, like the faces of a Toblerone box. Inconsistent: no point lies on all three planes.

**Some planes parallel:**
- **Case D: two parallel planes cut by a third.** The third plane crosses the two parallel planes in two parallel lines. Inconsistent.
- **Case E: three parallel planes**, all distinct. Inconsistent.
- **Case F: two coincident planes** (the same plane written twice) **and a third crossing them**, meeting in a line. Consistent, infinitely many solutions: a line.
- **Case G: two coincident planes and a third plane parallel to them but distinct.** Inconsistent.
- **Case H: all three planes coincident.** Consistent, and every point of the plane is a solution.

OCR's wording "two or three distinct planes" refers to Cases A to E; Cases F to H arise when equations are multiples of one another. Edexcel's list "meet in a point", "form a sheaf", "form a prism or are otherwise inconsistent" groups C, D, E and G as "inconsistent".

::: viz svg | The four main configurations with $\det A = 0$, each drawn **end-on**: you are looking along the common direction of the lines of intersection, so every plane appears as a straight line. Notice that only the sheaf has a point common to all three lines (the common line of intersection, seen end-on); the prism's three lines meet in pairs at three different points, so there is no common solution.
<svg viewBox="0 0 400 130" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="11">
<g stroke="currentColor" stroke-width="2" fill="none">
<line x1="15" y1="20" x2="85" y2="90"/><line x1="15" y1="90" x2="85" y2="20"/><line x1="50" y1="15" x2="50" y2="95"/>
<line x1="110" y1="85" x2="190" y2="85"/><line x1="115" y1="95" x2="160" y2="15"/><line x1="185" y1="95" x2="140" y2="15"/>
<line x1="210" y1="35" x2="290" y2="35"/><line x1="210" y1="75" x2="290" y2="75"/><line x1="225" y1="100" x2="275" y2="10"/>
<line x1="310" y1="25" x2="390" y2="25"/><line x1="310" y1="55" x2="390" y2="55"/><line x1="310" y1="85" x2="390" y2="85"/>
</g>
<circle cx="50" cy="55" r="4" fill="currentColor"/>
<g fill="currentColor" text-anchor="middle">
<text x="50" y="118">sheaf: consistent</text><text x="150" y="118">prism: inconsistent</text>
<text x="250" y="118">2 parallel + 1</text><text x="350" y="118">3 parallel</text>
</g>
</svg>
:::

**Why a prism has no solution, seen algebraically.** Take the planes $x + 2y - z = 3$, $2x - y + 3z = 1$ and $3x + y + 2z = 5$. The left side of the third equation is the sum of the first two left sides, but $3 + 1 = 4 \neq 5$. Any point on the first two planes satisfies $3x + y + 2z = 4$, so it cannot also satisfy $3x + y + 2z = 5$: the line where planes 1 and 2 meet is parallel to plane 3 and lies off it. The same happens for each pair. That is a prism. If the third equation were $3x + y + 2z = 4$ instead, the line of planes 1 and 2 would lie *in* plane 3: a sheaf.

**Pause and predict.** Three planes have normals $(1, 2, 3)$, $(2, 4, 6)$ and $(1, 0, 1)$. Can they meet at a single point? (Answer: no. The first two normals are parallel, so $\det A = 0$ (two rows are proportional). The first two planes are parallel or coincident: Case D, F or G depending on the constants.)

# Deciding the configuration when the determinant is zero
Here is the procedure examiners expect, as a flow of three questions.

**Step 1: is $\det A = 0$?** If not, the planes meet at a single point (Case A). Stop.

**Step 2: are any two normals parallel?** Compare the rows of $A$ in pairs. If row 2 is a multiple of row 1, planes 1 and 2 are parallel or coincident: compare the right-hand sides to see which (coincident if the whole equation, constant included, is the same multiple). Then look at the third plane. This sorts out Cases D to H directly.

**Step 3: if no two normals are parallel, test consistency.** It is a sheaf (Case B) if consistent and a prism (Case C) if not. Two equivalent ways to test:
- **Find the linear relation.** Because $\det A = 0$ and no two rows are parallel, row 3 is a combination of rows 1 and 2: $\mathbf{r}_3 = \alpha\mathbf{r}_1 + \beta\mathbf{r}_2$. Find $\alpha$ and $\beta$ from two of the coefficients, check the third, then compare constants: consistent exactly when $d_3 = \alpha d_1 + \beta d_2$.
- **Eliminate.** Eliminate one variable from two different pairs of equations. You get two equations in the remaining two unknowns whose left sides are multiples of each other. If the right sides are in the same ratio, consistent (sheaf); otherwise inconsistent (prism).

**Why Step 3 is correct.** If no two planes are parallel, each pair meets in a line. When $\det A = 0$ these lines are all parallel to the same direction (the vector $\mathbf{v}$ with $A\mathbf{v} = \mathbf{0}$, which lies in all three planes' directions). Parallel lines either coincide, giving a sheaf, or do not, giving a prism. Consistency decides which.

**A worked classification.** Consider
$$\begin{aligned} x + 2y + z &= 3 \\ 2x + y + z &= 4 \\ 4x + 5y + 3z &= m. \end{aligned}$$
The determinant is $1(3 - 5) - 2(6 - 4) + 1(10 - 4) = -2 - 4 + 6 = 0$. No two rows are multiples. Look for $\mathbf{r}_3 = \alpha\mathbf{r}_1 + \beta\mathbf{r}_2$: the $x$ and $y$ coefficients give $\alpha + 2\beta = 4$ and $2\alpha + \beta = 5$, so $\alpha = 2$, $\beta = 1$, and the $z$ coefficient checks: $2 + 1 = 3$. So the system is consistent exactly when $m = 2 \times 3 + 1 \times 4 = 10$. For $m = 10$ the planes form a sheaf; for any other $m$ they form a prism.

**The same in elimination form.** Using the same equations, (2) $-$ 2(1) gives $-3y - z = -2$, and (3) $-$ 4(1) gives $-3y - z = m - 12$. The left sides are identical, so consistent exactly when $-2 = m - 12$, that is $m = 10$. Same answer, as it must be.

**Pause and predict.** Three planes have $\det A = 0$, no two are parallel, and elimination ends with $0 = 0$. What is the configuration, and how many solutions are there? (Answer: a sheaf; infinitely many solutions, forming a line.)

# Finding the line of solutions
When the system is consistent and singular with no coincident planes, the solutions form a line, and a question will often ask for it in the form $\mathbf{r} = \mathbf{a} + t\mathbf{d}$.

**Method 1: parameter.** Let one variable be $t$ and solve for the other two. Take the sheaf
$$x + 2y - z = 3, \qquad 2x - y + 3z = 1, \qquad 3x + y + 2z = 4.$$
Put $z = t$. The first two equations become $x + 2y = 3 + t$ and $2x - y = 1 - 3t$. Doubling the second and adding: $5x = 5 - 5t$, so $x = 1 - t$; then $y = 2x - 1 + 3t = 1 + t$. So
$$\mathbf{r} = \begin{pmatrix} 1 \\ 1 \\ 0\end{pmatrix} + t\begin{pmatrix} -1 \\ 1 \\ 1\end{pmatrix}.$$
Check the third equation with the general point: $3(1 - t) + (1 + t) + 2t = 4$. It holds for every $t$, which confirms the sheaf.

**Method 2: vector product for the direction.** The line lies in planes 1 and 2, so its direction is perpendicular to both normals:
$$\mathbf{n}_1 \times \mathbf{n}_2 = \begin{pmatrix} 1 \\ 2 \\ -1\end{pmatrix} \times \begin{pmatrix} 2 \\ -1 \\ 3\end{pmatrix} = \begin{pmatrix} 6 - 1 \\ -2 - 3 \\ -1 - 4\end{pmatrix} = \begin{pmatrix} 5 \\ -5 \\ -5\end{pmatrix} = -5\begin{pmatrix} -1 \\ 1 \\ 1\end{pmatrix},$$
agreeing with Method 1. Then find any single point on the line, for example by setting $z = 0$ and solving the first two equations: $x + 2y = 3$, $2x - y = 1$ gives $(1, 1, 0)$.

**The answer is not unique.** A different choice of parameter gives a different but equally correct equation. If you set $x = s$ instead, you get $y = 2 - s$, $z = 1 - s$, that is $\mathbf{r} = (0, 2, 1) + s(1, -1, -1)$: the same line, since $(0, 2, 1)$ is the point $t = 1$ on the first form, and the directions are parallel. Mark schemes accept any correct line; check yours by substituting the general point into all three equations.

**Link back to the theorem.** The direction $(-1, 1, 1)$ is the vector $\mathbf{v}$ with $A\mathbf{v} = \mathbf{0}$: check $(-1 + 2 - 1, -2 - 1 + 3, -3 + 1 + 2) = (0, 0, 0)$. The point $(1, 1, 0)$ is one particular solution $\mathbf{x}_0$. The whole solution set is $\mathbf{x}_0 + t\mathbf{v}$, exactly as the proof in section 2 predicted.

**Pause and predict.** The planes $x + y + z = 6$, $x - y + 2z = 5$ and $2x + 3z = 11$ form a sheaf. Find the point of the common line with $z = 0$. (Answer: $x + y = 6$ and $x - y = 5$ give $x = 5.5$, $y = 0.5$; the third equation checks: $11 + 0 = 11$.)

# Systems with a parameter
The most common exam question puts a letter in the coefficient matrix or on the right-hand side. The two letters play different roles.
- A parameter **in $A$** decides whether the system is singular. Find $\det A$ as a polynomial in the parameter and solve $\det A = 0$. For every other value there is a unique solution, which you may be asked to give in terms of the parameter (using $A^{-1}$, elimination, or Cramer-style formulas).
- A parameter **in $\mathbf{b}$** never affects the determinant. It decides, when $A$ is singular, whether the system is consistent.

**Example.** For the system $x + y + z = 1$, $x + ky + 3z = 3$, $2x + 3y + kz = m$,
$$\det A = \begin{vmatrix} 1 & 1 & 1 \\ 1 & k & 3 \\ 2 & 3 & k\end{vmatrix} = (k^2 - 9) - (k - 6) + (3 - 2k) = k^2 - 3k = k(k - 3).$$
So there is a unique solution unless $k = 0$ or $k = 3$. When $k = 3$, subtracting (1) from (2) gives $2y + 2z = 2$, so $y + z = 1$ and $x = 0$; then (3) says $0 + 3(y + z) = m$, so $m = 3$. The system is consistent (a sheaf) when $m = 3$ and a prism otherwise. Worked example 4 finishes this off, including the case $k = 0$.

::: viz plot x=-2:5 y=-4:8 | The determinant $k^2 - 3k + 3 - a$ of $\begin{pmatrix} 1 & 1 & 1 \\ 1 & k & a \\ 2 & 3 & k\end{pmatrix}$, plotted against $k$ (drawn as $x$). At $a = 3$ this is the system above, with determinant $k(k - 3)$: the curve crosses the axis at $k = 0$ and $k = 3$, the only values with no unique solution. Drag $a$ down slowly: the two bad values of $k$ move together and merge at $k = 1.5$ when $a = 0.75$. Below that, the curve never touches the axis, so the system has a unique solution for **every** $k$. Changing one entry can remove the singular cases entirely.
y = x^2 - 3*x + 3 - a
param a = 3 [-1, 6]
:::

**A useful check.** When you have the unique solution in terms of $k$, it should break down (a zero denominator) exactly at the singular values. For the system above, elimination gives $x = \frac{k - m}{k}$ and $y = \frac{2(k - m)}{k(k - 3)}$, and indeed the denominators vanish at $k = 0$ and $k = 3$. At $k = 1$, $m = 0$ this gives $x = 1$, $y = -1$ and then $z = 1$.

**Pause and predict.** For which $k$ does $\begin{pmatrix} k & 1 & 1 \\ 1 & k & 1 \\ 1 & 1 & k\end{pmatrix}\mathbf{x} = \mathbf{b}$ fail to have a unique solution? (Answer: the determinant is $(k - 1)^2(k + 2)$, so $k = 1$ or $k = -2$. At $k = 1$ all three planes are $x + y + z = b_i$, parallel or coincident.)

# How systems of equations are examined
**"Use the inverse matrix to solve".** Write the system as $A\mathbf{x} = \mathbf{b}$, state $\mathbf{x} = A^{-1}\mathbf{b}$ (M1), multiply correctly (A1s). If $A^{-1}$ was found in an earlier part, use it: "hence" questions expect that. Check your answer in the original equations.

**"Find the values of $k$ for which the equations do not have a unique solution".** Find $\det A$ in terms of $k$ (M1 for a correct expansion), set it to zero and solve (A1). State the values clearly.

**"Show that the equations are consistent / inconsistent".** For the given value, either find the linear relation between the rows and compare constants, or eliminate to reach $0 = 0$ (consistent) or $0 = c$ with $c \neq 0$ (inconsistent). Conclude in words.

**"Interpret geometrically".** Name the configuration **and** justify it. A sheaf needs: determinant zero, no two planes parallel, consistent. A prism needs: determinant zero, no two planes parallel, inconsistent. Parallel cases need the normals compared. A one-word answer with no justification usually scores only the first mark.

**"Find the line of intersection".** Give it in the form $\mathbf{r} = \mathbf{a} + t\mathbf{d}$ (or Cartesian form if asked). Verify by substitution.

**Pause and predict.** A student writes: "$\det A = 0$, so the planes form a sheaf." What has been missed? (Answer: $\det A = 0$ only shows the planes do not meet at a single point. The student must also check no two planes are parallel and that the system is consistent; it could just as well be a prism.)

**Neighbouring topics.** The determinant test is from the determinants and inverses lesson. The direction of a sheaf, $\mathbf{v}$ with $A\mathbf{v} = \mathbf{0}$, is an eigenvector with eigenvalue 0, from the eigenvalues lesson. The planes and lines themselves belong to the vectors unit, where you also find intersections of lines with planes and angles between planes. Linear programming and least-squares fitting, in statistics and data science, are what happens when there are more equations than unknowns.

# Worked examples
::: example d1 | Solving a system with the inverse matrix
(a) Find the inverse of $A = \begin{pmatrix} 2 & 1 & -1 \\ 1 & 3 & 2 \\ 1 & -1 & 1\end{pmatrix}$.
(b) Hence solve $2x + y - z = -3$, $x + 3y + 2z = 1$, $x - y + z = 6$.
--- solution
**(a)** Expand along row 1: $\det A = 2(3 \cdot 1 - 2 \cdot (-1)) - 1(1 \cdot 1 - 2 \cdot 1) + (-1)(1 \cdot (-1) - 3 \cdot 1) = 10 + 1 + 4 = 15$. B1

Matrix of minors, then cofactors (chessboard signs): M1
$$\text{minors} = \begin{pmatrix} 5 & -1 & -4 \\ 0 & 3 & -3 \\ 5 & 5 & 5\end{pmatrix}, \quad \text{cofactors} = \begin{pmatrix} 5 & 1 & -4 \\ 0 & 3 & 3 \\ 5 & -5 & 5\end{pmatrix}.$$
Transpose to get the adjugate and divide by the determinant: M1
$$A^{-1} = \frac{1}{15}\begin{pmatrix} 5 & 0 & 5 \\ 1 & 3 & -5 \\ -4 & 3 & 5\end{pmatrix}. \quad \text{A1}$$

**(b)** The system is $A\mathbf{x} = \mathbf{b}$ with $\mathbf{b} = (-3, 1, 6)^{\mathrm T}$, so $\mathbf{x} = A^{-1}\mathbf{b}$: M1
$$\mathbf{x} = \frac{1}{15}\begin{pmatrix} -15 + 0 + 30 \\ -3 + 3 - 30 \\ 12 + 3 + 30\end{pmatrix} = \frac{1}{15}\begin{pmatrix} 15 \\ -30 \\ 45\end{pmatrix} = \begin{pmatrix} 1 \\ -2 \\ 3\end{pmatrix}.$$
So $x = 1$, $y = -2$, $z = 3$. A1 Check: $2 - 2 - 3 = -3$, $1 - 6 + 6 = 1$, $1 + 2 + 3 = 6$. Geometrically, the three planes meet at the single point $(1, -2, 3)$.
:::

::: example d2 | A sheaf, and how a change of constant makes a prism
The planes $\Pi_1$, $\Pi_2$, $\Pi_3$ have equations
$$x + 2y - z = 3, \qquad 2x - y + 3z = 1, \qquad 3x + y + 2z = c.$$
(a) Show that the coefficient matrix is singular.
(b) Show that when $c = 4$ the planes form a sheaf, and find the equation of the common line.
(c) Describe the configuration when $c = 5$.
--- solution
**(a)** $\det\begin{pmatrix} 1 & 2 & -1 \\ 2 & -1 & 3 \\ 3 & 1 & 2\end{pmatrix} = 1(-2 - 3) - 2(4 - 9) + (-1)(2 + 3) = -5 + 10 - 5 = 0$, so it is singular. M1 A1

**(b)** No two normals $(1, 2, -1)$, $(2, -1, 3)$, $(3, 1, 2)$ are multiples of one another, so no two planes are parallel. B1 The rows satisfy $\mathbf{r}_3 = \mathbf{r}_1 + \mathbf{r}_2$, and the constants satisfy $3 + 1 = 4 = c$, so the system is consistent. M1 A1 Consistent, singular, no parallel planes: the planes form a sheaf.

Let $z = t$: $x + 2y = 3 + t$ and $2x - y = 1 - 3t$, giving $x = 1 - t$, $y = 1 + t$. M1 The common line is
$$\mathbf{r} = \begin{pmatrix} 1 \\ 1 \\ 0\end{pmatrix} + t\begin{pmatrix} -1 \\ 1 \\ 1\end{pmatrix}. \quad \text{A1}$$
Check in $\Pi_3$: $3(1 - t) + (1 + t) + 2t = 4$ for all $t$.

**(c)** With $c = 5$, the relation between the left sides still holds but $3 + 1 = 4 \neq 5$: inconsistent. M1 No two planes are parallel, so the planes form a **prism**: each pair meets in a line, and the three lines are parallel to $(-1, 1, 1)$ but distinct. A1
:::

::: example d2 | Parallel planes
Describe the geometrical configuration of each system, justifying your answer.
(a) $x + 2y - z = 1$, $2x + 4y - 2z = 5$, $x - y + z = 2$.
(b) $x + 2y - z = 1$, $2x + 4y - 2z = 2$, $x - y + z = 2$.
--- solution
**(a)** The normals of the first two planes are $(1, 2, -1)$ and $(2, 4, -2) = 2(1, 2, -1)$, so these planes are parallel. B1 Doubling the first equation gives $2x + 4y - 2z = 2 \neq 5$, so they are distinct parallel planes. M1 The third normal $(1, -1, 1)$ is not parallel to them. So the configuration is **two parallel planes cut by a third plane** in two parallel lines, and there are no solutions. A1

**(b)** Now the second equation is exactly twice the first, so the first two planes are **the same plane**. B1 The third plane is not parallel to it, so it crosses it in a line: infinitely many solutions. A1 To find the line, let $z = t$: $x + 2y = 1 + t$ and $x - y = 2 - t$. Subtracting, $3y = -1 + 2t$, so $y = \frac{2t - 1}{3}$ and $x = 2 - t + y = \frac{5 - t}{3}$. So
$$\mathbf{r} = \begin{pmatrix} \frac53 \\ -\frac13 \\ 0\end{pmatrix} + t\begin{pmatrix} -\frac13 \\ \frac23 \\ 1\end{pmatrix}, \text{ or equivalently } \mathbf{r} = \begin{pmatrix} \frac53 \\ -\frac13 \\ 0\end{pmatrix} + s\begin{pmatrix} -1 \\ 2 \\ 3\end{pmatrix}.$$
Check the direction: $(1, 2, -1)\cdot(-1, 2, 3) = -1 + 4 - 3 = 0$ and $(1, -1, 1)\cdot(-1, 2, 3) = -1 - 2 + 3 = 0$, so it lies in both planes. A1
:::

::: example d3 | A system with two parameters
Consider the system
$$x + y + z = 1, \qquad x + ky + 3z = 3, \qquad 2x + 3y + kz = m.$$
(a) Find the values of $k$ for which the system does not have a unique solution.
(b) For each such value of $k$, find the value of $m$ for which the system is consistent, and describe the configuration of the planes for that $m$ and for other values of $m$.
(c) Find the unique solution when $k = 1$ and $m = 0$.
--- solution
**(a)** Expanding along the first row: M1
$$\det A = 1(k \cdot k - 3 \cdot 3) - 1(1 \cdot k - 3 \cdot 2) + 1(1 \cdot 3 - k \cdot 2) = k^2 - 9 - k + 6 + 3 - 2k = k^2 - 3k.$$
So $\det A = k(k - 3) = 0$ when $k = 0$ or $k = 3$. A1

**(b)** *$k = 3$.* (2) $-$ (1): $2y + 2z = 2$, so $y + z = 1$, and then (1) gives $x = 0$. M1 Equation (3) becomes $2(0) + 3(y + z) = m$, that is $3 = m$. So consistent exactly when $m = 3$. A1 The normals $(1, 1, 1)$, $(1, 3, 3)$, $(2, 3, 3)$ are not parallel in any pair, so for $m = 3$ the planes form a **sheaf**, with common line $x = 0$, $y = 1 - t$, $z = t$; for $m \neq 3$ they form a **prism**. A1

*$k = 0$.* The equations are $x + y + z = 1$, $x + 3z = 3$, $2x + 3y = m$. Look for $\mathbf{r}_3 = \alpha\mathbf{r}_1 + \beta\mathbf{r}_2$: the $z$ coefficients give $\alpha + 3\beta = 0$, the $y$ coefficients $\alpha = 3$, so $\beta = -1$, and the $x$ coefficients check: $3 - 1 = 2$. M1 So consistent exactly when $m = 3(1) - 1(3) = 0$. A1 Again no two normals ($(1, 1, 1)$, $(1, 0, 3)$, $(2, 3, 0)$) are parallel, so: **sheaf** for $m = 0$, **prism** otherwise. A1 (For $m = 0$ the common line is $x = 3 - 3t$, $y = 2t - 2$, $z = t$.)

**(c)** With $k = 1$, $m = 0$: $x + y + z = 1$, $x + y + 3z = 3$, $2x + 3y + z = 0$. (2) $-$ (1): $2z = 2$, so $z = 1$. M1 Then $x + y = 0$ and $2x + 3y = -1$, giving $y = -1$, $x = 1$. The solution is $(1, -1, 1)$. A1 Check: $1 - 1 + 1 = 1$, $1 - 1 + 3 = 3$, $2 - 3 + 1 = 0$.
:::

::: stretch | A Vandermonde system
Let $a$, $b$, $c$ be real numbers and consider
$$x + y + z = 1, \qquad ax + by + cz = t, \qquad a^2x + b^2y + c^2z = t^2.$$
(a) Show that the determinant of the coefficient matrix is $(b - a)(c - a)(c - b)$.
(b) Hence show that if $a$, $b$, $c$ are distinct the system has a unique solution, and find $x$.
(c) Suppose $a = b \neq c$. For which values of $t$ is the system consistent? Interpret your answer.
--- solution
**(a)** Subtract column 1 from columns 2 and 3 (column operations of this type do not change a determinant):
$$\begin{vmatrix} 1 & 1 & 1 \\ a & b & c \\ a^2 & b^2 & c^2\end{vmatrix} = \begin{vmatrix} 1 & 0 & 0 \\ a & b - a & c - a \\ a^2 & b^2 - a^2 & c^2 - a^2\end{vmatrix} = (b - a)(c^2 - a^2) - (c - a)(b^2 - a^2).$$
Take out $(b - a)(c - a)$: the result is $(b - a)(c - a)\left[(c + a) - (b + a)\right] = (b - a)(c - a)(c - b)$.

**(b)** If $a$, $b$, $c$ are distinct, every factor is non-zero, so $\det A \neq 0$ and there is a unique solution. To find $x$ without inverting, notice the polynomial
$$p(s) = \frac{(s - b)(s - c)}{(a - b)(a - c)}$$
equals 1 at $s = a$ and 0 at $s = b$ and $s = c$. Write $p(s) = \alpha + \beta s + \gamma s^2$. Multiply the three equations by $\alpha$, $\beta$, $\gamma$ and add: the left side becomes $p(a)x + p(b)y + p(c)z = x$, and the right side becomes $\alpha + \beta t + \gamma t^2 = p(t)$. So
$$x = \frac{(t - b)(t - c)}{(a - b)(a - c)},$$
and by symmetry $y = \frac{(t - a)(t - c)}{(b - a)(b - c)}$, $z = \frac{(t - a)(t - b)}{(c - a)(c - b)}$. These are the Lagrange interpolation polynomials, and the whole system says: "$x + y + z$ copies of the constant, linear and quadratic functions agree at $t$". Check with $t = a$: $x = 1$, $y = z = 0$, which clearly satisfies all three equations.

**(c)** With $a = b$, the equations are $(x + y) + z = 1$, $a(x + y) + cz = t$, $a^2(x + y) + c^2z = t^2$. Put $u = x + y$. The first two equations give $z = \frac{t - a}{c - a}$ and $u = \frac{c - t}{c - a}$. The third requires $a^2(c - t) + c^2(t - a) = t^2(c - a)$, which rearranges to $(c - a)(t^2 - (a + c)t + ac) = 0$, that is $(c - a)(t - a)(t - c) = 0$. Since $c \neq a$: consistent exactly when $t = a$ or $t = c$. In those cases $u$ and $z$ are fixed but $x$ and $y$ can be split freely, so there are infinitely many solutions, forming a line. For most values of $a$ and $c$ no two of the normals $(1, 1, 1)$, $(a, a, c)$, $(a^2, a^2, c^2)$ are parallel and the planes form a sheaf; in the special cases $c = -a$, $a = 0$ or $c = 0$, two of the planes coincide instead. For any other $t$ the system is inconsistent (for most $a$ and $c$, a prism). The interpretation: with only two distinct nodes you can match a quadratic's value at $t$ only if $t$ is one of the nodes.
:::

# Common mistakes
- **Multiplying on the wrong side.** From $A\mathbf{x} = \mathbf{b}$, $\mathbf{x} = A^{-1}\mathbf{b}$, not $\mathbf{b}A^{-1}$ (which does not even exist for a column vector).
- **Concluding "no solutions" from $\det A = 0$.** A zero determinant means "not exactly one": it might be infinitely many.
- **Calling every singular configuration a sheaf**, or every inconsistent one a prism. Check for parallel planes first, then consistency.
- **Missing parallel planes** because the equations are not obviously multiples: $3x - 6y + 9z = 2$ and $x - 2y + 3z = 5$ are parallel.
- **Ignoring the constants** when testing consistency: the linear relation between the rows must be tested on the right-hand sides too.
- **Forgetting to check the third equation** after finding a line from the first two.
- **Arithmetic slips in the minors** of a $3 \times 3$ inverse. Use the calculator to check a numerical inverse, and check solutions in the original equations.
- **Writing "the planes meet in a line" for a prism.** In a prism each pair meets in a line, but no line is common to all three.

# Exam technique
- Always write the system as $A\mathbf{x} = \mathbf{b}$ and state $\det A$ first: it decides which branch of the question you are in.
- With a parameter, keep $\det A$ factorised; the singular values should drop out as roots.
- For a singular system, write the linear relation between the rows explicitly ("row 3 = 2 row 1 + row 2"), then test the constants. This is the clearest justification and is quick to mark.
- In "interpret geometrically" questions, use the official names (meet at a point, sheaf, prism, parallel planes, coincident planes) and give the reason in one sentence.
- To find a line of intersection, set one variable equal to a parameter, solve, and check in the third equation. State the answer as $\mathbf{r} = \mathbf{a} + t\mathbf{d}$.
- If allowed, use your calculator to check numerical inverses and solutions, but write the method.

# Board notes
- **AQA 7367**: C7 (solve three equations using the inverse matrix) and C8 ("interpret geometrically the solution and failure of solution of three simultaneous linear equations"). Planes and their normals are in the vectors section (F2, F3); AQA questions often combine the two sections.
- **Edexcel 9FM0**: Core Pure topic 3, statements 3.7 and 3.8. The guidance names the configurations "meet in a point", "form a sheaf", and "form a prism or are otherwise inconsistent": learn these words.
- **OCR H245**: Pure Core 4.03r (two or three equations in two or three variables, by the inverse matrix), 4.03s (consistent with infinitely many solutions, or no solutions) and 4.03t ("the different ways in which two or three distinct planes can intersect", "including cases where two or three of the planes are parallel"). OCR is the board most likely to ask about two-variable systems and pairs of planes.
- **All boards**: calculators that solve systems and invert matrices are allowed in the relevant papers, but working is needed when the question says so or contains a parameter. The formula booklets do not list the configurations.

# Connections
- **Determinants and inverses**: the inverse matrix solves the system; $\det A = 0$ is the singular case.
- **Eigenvalues and diagonalisation**: the direction of a sheaf is a non-zero $\mathbf{v}$ with $A\mathbf{v} = \mathbf{0}$, an eigenvector for eigenvalue 0. Finding eigenvectors is always a consistent singular system.
- **Vectors**: planes $\mathbf{n}\cdot\mathbf{r} = d$, lines $\mathbf{r} = \mathbf{a} + t\mathbf{d}$, the vector product for the direction of a line of intersection, and angles between planes.
- **Linear transformations**: the column view, $A\mathbf{x}$ as a mix of the columns, explains consistency.
- **University**: Gaussian elimination, rank and the rank-nullity theorem (MIT 18.06 Unit I), and numerical linear algebra in scientific computing.

# Summary
- A system of linear equations is $A\mathbf{x} = \mathbf{b}$; if $\det A \neq 0$ it has exactly one solution, $\mathbf{x} = A^{-1}\mathbf{b}$.
- If $\det A = 0$ the system has no solutions (inconsistent) or infinitely many (consistent), never exactly one.
- Elimination always works: a singular system collapses to $0 = 0$ (consistent) or $0 = c \neq 0$ (inconsistent).
- Two lines: cross, parallel or coincident. Three planes: a point ($\det A \neq 0$); otherwise a sheaf, a prism, parallel or coincident planes.
- To classify when $\det A = 0$: compare normals for parallel planes; otherwise find the relation between the rows and test it on the constants: consistent means sheaf, inconsistent means prism.
- A sheaf's common line: set a variable to $t$ and solve, or take $\mathbf{n}_1 \times \mathbf{n}_2$ for the direction.
- A parameter in $A$ decides singularity; a parameter in $\mathbf{b}$ decides consistency.

# Sources
- AQA, *A-level Further Mathematics 7367 specification*, compulsory content section C "Matrices", statements C7 and C8, and section F "Vectors": https://www.aqa.org.uk/subjects/mathematics/a-level/further-mathematics-7367/specification/subject-content/compulsory-content
- Pearson Edexcel, *A level Further Mathematics 9FM0 specification*, Core Pure Mathematics topic 3, statements 3.7 and 3.8 with guidance on the configurations of three planes: https://qualifications.pearson.com/content/dam/pdf/A%20Level/Mathematics/2017/specification-and-sample-assesment/a-level-l3-further-mathematics-specification.pdf
- OCR, *A Level Further Mathematics A H245 specification* (version 1.3), Pure Core statements 4.03r, 4.03s and 4.03t.
- MIT OpenCourseWare 18.06SC Linear Algebra (Fall 2011), Unit I sessions "The geometry of linear equations", "An overview of key ideas" and "Elimination with matrices": https://ocw.mit.edu/18-06SCF11
- 3Blue1Brown, *Essence of linear algebra*, chapter 7 "Inverse matrices, column space and null space": https://3blue1brown.com/topics/linear-algebra
- AMSP Further Mathematics videos, Core Pure matrices (systems of equations and planes): https://amsp.org.uk/teachers/a-level-further-mathematics/resources/fm-videos/

# Retrieval
Q: How do you solve $A\mathbf{x} = \mathbf{b}$ when $A$ is non-singular?
A: $\mathbf{x} = A^{-1}\mathbf{b}$: multiply on the left by $A^{-1}$.

Q: What does $\det A = 0$ tell you about the number of solutions?
A: Not exactly one: either none (inconsistent) or infinitely many (consistent).

Q: What is a sheaf?
A: Three planes, no two parallel, sharing a common line: singular and consistent, infinitely many solutions.

Q: What is a prism?
A: Three planes, no two parallel, meeting in pairs in three parallel lines with no common point: singular and inconsistent.

Q: How do you test a singular system with no parallel planes for consistency?
A: Find the relation $\mathbf{r}_3 = \alpha\mathbf{r}_1 + \beta\mathbf{r}_2$ between the rows and check whether $d_3 = \alpha d_1 + \beta d_2$ (or eliminate to $0 = 0$ versus $0 = c$).

Q: How do you find the direction of the common line of a sheaf?
A: The vector product of two of the normals, $\mathbf{n}_1 \times \mathbf{n}_2$.

Q: Name the three operations allowed in elimination.
A: Swap two equations; multiply one by a non-zero constant; add a multiple of one equation to another.

Q: Which parameter decides singularity and which decides consistency?
A: A parameter in the coefficient matrix decides singularity; one only in the constants decides consistency.

Q: When are two planes parallel?
A: When their normal vectors are multiples of each other; they are coincident if the whole equations are multiples.

Q: If $\mathbf{x}_0$ solves $A\mathbf{x} = \mathbf{b}$ and $A\mathbf{v} = \mathbf{0}$, what else is a solution?
A: $\mathbf{x}_0 + t\mathbf{v}$ for every $t$.

# Questions
::: q mcq d1 id=ss-01 sec=1 kind=detail
Which specification's guidance names the configurations of three planes as "meet in a point", "form a sheaf" and "form a prism or are otherwise inconsistent"?
- [ ] AQA 7367, statement C8
- [x] Edexcel 9FM0, Core Pure statement 3.8
- [ ] OCR H245, statement 4.03r
- [ ] None: the words sheaf and prism are not used by any board.
--- explanation
Edexcel's guidance for 3.8 uses exactly these phrases. AQA's C8 says only "interpret geometrically the solution and failure of solution". OCR 4.03r is about solving by the inverse matrix; its geometry statement 4.03t speaks of "the different ways" planes can intersect without naming them.
:::

::: q numeric d1 id=ss-02 sec=2 answer=5 tol=0
Given $A^{-1} = \begin{pmatrix} 1 & 2 & 0 \\ 0 & 1 & 1 \\ 1 & 0 & 1\end{pmatrix}$ and $A\begin{pmatrix} x \\ y \\ z\end{pmatrix} = \begin{pmatrix} 1 \\ 2 \\ 3\end{pmatrix}$, find $x$.
--- explanation
$\mathbf{x} = A^{-1}\mathbf{b} = (1 + 4 + 0, 0 + 2 + 3, 1 + 0 + 3) = (5, 5, 4)$, so $x = 5$.
:::

::: q mcq d1 id=ss-03 sec=2 kind=detail
A system of three linear equations in three unknowns has a singular coefficient matrix. Which statement is correct?
- [ ] It has no solutions.
- [ ] It has infinitely many solutions.
- [x] It has either no solutions or infinitely many, but never exactly one.
- [ ] It has exactly one solution, but the inverse method cannot find it.
--- explanation
If $\det A = 0$ there is $\mathbf{v} \neq \mathbf{0}$ with $A\mathbf{v} = \mathbf{0}$, so any solution $\mathbf{x}_0$ gives infinitely many, $\mathbf{x}_0 + t\mathbf{v}$. Whether there is any solution at all depends on the constants. So "no solutions" and "infinitely many" are each only sometimes true, and exactly one is impossible.
:::

::: q numeric d1 id=ss-04 sec=3 answer=3 tol=0
Solve $x + y + z = 6$, $2x + y - z = 1$, $x - y + 2z = 5$ and give the value of $z$.
--- explanation
(2) $-$ 2(1): $-y - 3z = -11$. (3) $-$ (1): $-2y + z = -1$. From the second, $y = \frac{1 + z}{2}$; then $-\frac{1 + z}{2} - 3z = -11$, so $1 + z + 6z = 22$ and $z = 3$. Then $y = 2$, $x = 1$. Check: $1 + 2 + 3 = 6$, $2 + 2 - 3 = 1$, $1 - 2 + 6 = 5$.
:::

::: q mcq d1 id=ss-05 sec=3 kind=detail
Which of these is **not** an allowed step in elimination, because it can change the set of solutions?
- [ ] Swap equations (1) and (3).
- [ ] Replace (2) by (2) $- 3 \times$ (1).
- [x] Replace (2) by $0 \times$ (2).
- [ ] Replace (3) by $-\frac12 \times$ (3).
--- explanation
Multiplying by zero turns an equation into $0 = 0$ and loses its information, and it cannot be undone. Swapping, adding a multiple of a different equation, and multiplying by a non-zero constant (even a negative fraction) are all reversible, so they keep the solutions the same.
:::

::: q numeric d2 id=ss-06 sec=4 answer=4 tol=0
The equations $kx + 2y = 3$ and $8x + ky = 5$ fail to have a unique solution for two values of $k$. Find the positive one.
--- explanation
$\det\begin{pmatrix} k & 2 \\ 8 & k\end{pmatrix} = k^2 - 16 = 0$, so $k = \pm4$. The positive value is 4.
:::

::: q mcq d2 id=ss-07 sec=4
For $k = 4$ the equations of the previous question are $4x + 2y = 3$ and $8x + 4y = 5$. What do they represent?
- [ ] Two lines crossing at one point.
- [x] Two distinct parallel lines: no solutions.
- [ ] The same line twice: infinitely many solutions.
- [ ] Two perpendicular lines.
--- explanation
Doubling the first gives $8x + 4y = 6$, which has the same left side as the second but a different constant, so the lines are parallel and distinct. They would be the same line only if the constant were 6. They cannot cross because the determinant is zero.
:::

::: q numeric d1 id=ss-19 sec=4 answer=2 tol=0
Solve $3x + 2y = 7$ and $x - y = -1$, and give $y$.
--- explanation
$x = y - 1$, so $3(y - 1) + 2y = 7$, $5y = 10$, $y = 2$ (and $x = 1$). The lines cross at $(1, 2)$.
:::

::: q mcq d1 id=ss-08 sec=5 kind=detail
Three distinct planes, no two of them parallel, all contain the same line. What is this configuration called?
- [x] A sheaf
- [ ] A prism
- [ ] A pencil of parallel planes
- [ ] Coincident planes
--- explanation
That is a sheaf: consistent, with the common line as the solution set. In a prism the three lines of intersection are parallel but different. Parallel or coincident planes need parallel normals, which is excluded here.
:::

::: q mcq d2 id=ss-09 sec=5 kind=detail
Which description fits three planes forming a prism?
- [ ] All three meet at a single point.
- [ ] Two are parallel and the third crosses both.
- [x] Each pair meets in a line, the three lines are parallel, and no point lies on all three planes.
- [ ] All three share a common line.
--- explanation
A prism is a triangular tube: three lines of intersection, parallel but distinct. A single point is the non-singular case; two parallel planes plus a third is a different inconsistent case; a common line is a sheaf.
:::

::: q mcq d2 id=ss-10 sec=5
Two of three planes are $3x - 6y + 9z = 2$ and $x - 2y + 3z = 5$, and the third is $x + y + z = 0$. How many points lie on all three planes?
- [x] None
- [ ] Exactly one
- [ ] Infinitely many, forming a line
- [ ] Infinitely many, forming a plane
--- explanation
$(3, -6, 9) = 3(1, -2, 3)$, so the first two planes are parallel; tripling the second gives $3x - 6y + 9z = 15 \neq 2$, so they are distinct and share no point. Hence no point is on all three, whatever the third plane. One point needs $\det A \neq 0$, impossible with two proportional rows.
:::

::: q mcq d2 id=ss-11 sec=6
A system has $\det A = 0$, no two of its planes are parallel, and elimination ends with $0 = 7$. What is the configuration?
- [ ] A sheaf
- [x] A prism
- [ ] Three parallel planes
- [ ] Two coincident planes and a third
--- explanation
$0 = 7$ means inconsistent, and with no parallel planes an inconsistent singular system is a prism. A sheaf would give $0 = 0$. Parallel or coincident planes are excluded by the information given.
:::

::: q numeric d2 id=ss-12 sec=6 answer=10 tol=0
Find the value of $m$ for which the system $x + 2y + z = 3$, $2x + y + z = 4$, $4x + 5y + 3z = m$ is consistent.
--- explanation
Row 3 $= 2 \times$ row 1 $+$ row 2, since $(2 + 2, 4 + 1, 2 + 1) = (4, 5, 3)$. So consistent exactly when $m = 2 \times 3 + 4 = 10$.
:::

::: q numeric d2 id=ss-13 sec=7 answer=5.5 tol=0.001
The planes $x + y + z = 6$, $x - y + 2z = 5$ and $2x + 3z = 11$ form a sheaf. Find the $x$-coordinate of the point on the common line with $z = 0$.
--- explanation
With $z = 0$: $x + y = 6$ and $x - y = 5$, so $x = 5.5$ and $y = 0.5$. Check the third plane: $2(5.5) + 0 = 11$. (The third equation is the sum of the first two, which is why it is a sheaf.)
:::

::: q mcq d2 id=ss-14 sec=7 kind=detail
The planes $\mathbf{n}_1\cdot\mathbf{r} = d_1$ and $\mathbf{n}_2\cdot\mathbf{r} = d_2$ are two planes of a sheaf. Which vector is the direction of the common line?
- [ ] $\mathbf{n}_1 + \mathbf{n}_2$
- [ ] $\mathbf{n}_1 \cdot \mathbf{n}_2$
- [x] $\mathbf{n}_1 \times \mathbf{n}_2$
- [ ] $\mathbf{n}_1 - \mathbf{n}_2$
--- explanation
The line lies in both planes, so its direction is perpendicular to both normals, which is what the vector product gives. The scalar product is a number, not a vector, and the sum and difference are not in general perpendicular to both normals.
:::

::: q numeric d2 id=ss-15 sec=8 answer=-2 tol=0
For which negative value of $k$ is $\begin{pmatrix} k & 1 & 1 \\ 1 & k & 1 \\ 1 & 1 & k\end{pmatrix}$ singular?
--- explanation
$\det = k(k^2 - 1) - (k - 1) + (1 - k) = k^3 - 3k + 2 = (k - 1)^2(k + 2)$. The negative root is $k = -2$.
:::

::: q mcq d2 id=ss-16 sec=8 kind=detail
For the matrix of the previous question with $k = 1$, the system $A\mathbf{x} = (b_1, b_2, b_3)^{\mathrm T}$ is three equations $x + y + z = b_i$. Which is true?
- [ ] The planes form a sheaf whatever the $b_i$.
- [x] The planes are all parallel: coincident if $b_1 = b_2 = b_3$, and otherwise there are no solutions.
- [ ] The planes form a prism whatever the $b_i$.
- [ ] The planes meet at a single point.
--- explanation
All three normals are $(1, 1, 1)$, so the planes are parallel. If all $b_i$ are equal they are one plane (a plane of solutions); otherwise at least two are distinct parallel planes and nothing lies on all three. Sheaves and prisms need non-parallel normals.
:::

::: q numeric d2 id=ss-20 sec=8 answer=1 tol=0
For the system $x + y + z = 1$, $x + ky + 3z = 3$, $2x + 3y + kz = m$, with $k = 1$ and $m = 0$, find $z$.
--- explanation
With $k = 1$, (2) $-$ (1) gives $2z = 2$, so $z = 1$. The full solution is $(1, -1, 1)$; $\det A = k(k - 3) = -2 \neq 0$, so it is unique.
:::

::: q mcq d2 id=ss-17 sec=9
To justify "the three planes form a sheaf", which set of facts is required?
- [ ] $\det A = 0$ only.
- [ ] $\det A = 0$ and the system is consistent.
- [x] $\det A = 0$, no two planes are parallel, and the system is consistent.
- [ ] The system is consistent only.
--- explanation
$\det A = 0$ rules out a single point; consistency rules out prisms and parallel cases; "no two parallel" rules out the consistent cases with coincident planes. Consistency alone allows a unique point; $\det A = 0$ alone allows a prism.
:::

::: q mcq d3 id=ss-18 sec=6
The system $x + 2y - z = 1$, $2x + 4y - 2z = 2$, $x - y + z = 2$ is singular. What is its configuration?
- [ ] A sheaf of three distinct planes
- [ ] A prism
- [x] Two coincident planes crossed by a third plane in a line
- [ ] Three parallel planes
--- explanation
The second equation is exactly twice the first, constant included, so those planes coincide. The third normal $(1, -1, 1)$ is not parallel to $(1, 2, -1)$, so it crosses that plane in a line of solutions. It is not a sheaf of three *distinct* planes, and it is consistent, so not a prism.
:::

::: q written d2 id=ss-21 sec=2 marks=6
Let $A = \begin{pmatrix} 1 & 0 & 2 \\ 2 & 1 & 0 \\ 0 & 1 & 1\end{pmatrix}$.
(a) Find $\det A$ and $A^{-1}$.
(b) Hence solve $x + 2z = 7$, $2x + y = 5$, $y + z = 1$.
--- markscheme
- B1: $\det A = 1(1 - 0) - 0 + 2(2 - 0) = 5$.
- M1: correct method for cofactors with signs.
- M1: transposes and divides by the determinant.
- A1: $A^{-1} = \frac15\begin{pmatrix} 1 & 2 & -2 \\ -2 & 1 & 4 \\ 2 & -1 & 1\end{pmatrix}$.
- M1: $\mathbf{x} = A^{-1}(7, 5, 1)^{\mathrm T}$.
- A1: $x = 3$, $y = -1$, $z = 2$.
--- model
(a) $\det A = 1 \times (1 \cdot 1 - 0 \cdot 1) - 0 + 2 \times (2 \cdot 1 - 1 \cdot 0) = 1 + 4 = 5$. The cofactor matrix is $\begin{pmatrix} 1 & -2 & 2 \\ 2 & 1 & -1 \\ -2 & 4 & 1\end{pmatrix}$, so $A^{-1} = \frac15\begin{pmatrix} 1 & 2 & -2 \\ -2 & 1 & 4 \\ 2 & -1 & 1\end{pmatrix}$.

(b) $\mathbf{x} = \frac15\begin{pmatrix} 7 + 10 - 2 \\ -14 + 5 + 4 \\ 14 - 5 + 1\end{pmatrix} = \frac15\begin{pmatrix} 15 \\ -5 \\ 10\end{pmatrix} = \begin{pmatrix} 3 \\ -1 \\ 2\end{pmatrix}$. Check: $3 + 4 = 7$, $6 - 1 = 5$, $-1 + 2 = 1$.
--- explanation
The coefficient matrix has zeros where terms are missing: $x + 2z$ has no $y$, so row 1 is $(1, 0, 2)$. Expanding along row 1 uses that zero.
:::

::: q written d3 id=ss-22 sec=6 marks=8
Consider the system $2x + y + z = 1$, $x + ky + 2z = m$, $3x + 2y + kz = 4$.
(a) Show that the coefficient matrix is singular when $k = 0$ or $k = 2$.
(b) When $k = 2$, find the value of $m$ for which the system is consistent.
(c) For $k = 2$ and this value of $m$, describe the configuration of the planes and find the solution set.
--- markscheme
- M1: expands the determinant correctly.
- A1: $\det = 2k^2 - 4k = 2k(k - 2)$, zero at $k = 0, 2$.
- M1: with $k = 2$, uses elimination or a row relation.
- A1: $m = 8$.
- B1: no two normals parallel.
- A1: sheaf.
- M1: parameter method for the line.
- A1: $x = -2$, $y = 5 - t$, $z = t$ (or equivalent).
--- model
(a) $\det = 2(k^2 - 4) - 1(k - 6) + 1(2 - 3k) = 2k^2 - 8 - k + 6 + 2 - 3k = 2k^2 - 4k = 2k(k - 2)$, which is zero when $k = 0$ or $k = 2$.

(b) With $k = 2$ the equations are $2x + y + z = 1$, $x + 2y + 2z = m$, $3x + 2y + 2z = 4$. Here $y$ and $z$ appear only as $y + z = s$: $2x + s = 1$, $x + 2s = m$, $3x + 2s = 4$. The last two give $x = \frac{4 - m}{2}$ and $s = \frac{3m - 4}{4}$. Substituting in the first: $(4 - m) + \frac{3m - 4}{4} = 1$, so $16 - 4m + 3m - 4 = 4$ and $m = 8$.

(c) The normals $(2, 1, 1)$, $(1, 2, 2)$, $(3, 2, 2)$ are not parallel in any pair, and the system is consistent, so the planes form a sheaf. With $m = 8$: $x = -2$ and $s = 5$, so $y + z = 5$. Letting $z = t$: $\mathbf{r} = \begin{pmatrix} -2 \\ 5 \\ 0\end{pmatrix} + t\begin{pmatrix} 0 \\ -1 \\ 1\end{pmatrix}$. Check: $-4 + 5 = 1$, $-2 + 10 = 8$, $-6 + 10 = 4$.
--- explanation
Spotting that $y$ and $z$ always appear together as $y + z$ (equivalently, that the direction $(0, -1, 1)$ is sent to zero) shortens the work. Any other value of $m$ gives a prism.
:::

::: q written d3 id=ss-23 sec=5 marks=5
The planes $\Pi_1$, $\Pi_2$, $\Pi_3$ have equations $x - 2y + z = 4$, $-2x + 4y - 2z = 3$ and $x + y - z = 0$.
(a) Show that the system of equations has no solution.
(b) Describe the geometrical configuration of the three planes, justifying your answer.
--- markscheme
- M1: compares normals of $\Pi_1$ and $\Pi_2$: $(-2, 4, -2) = -2(1, -2, 1)$.
- A1: $-2 \times 4 = -8 \neq 3$, so $\Pi_1$ and $\Pi_2$ are distinct parallel planes, and no point lies on both: no solution.
- B1: the normal of $\Pi_3$, $(1, 1, -1)$, is not parallel to $(1, -2, 1)$.
- M1: so $\Pi_3$ meets each of $\Pi_1$ and $\Pi_2$ in a line.
- A1: two parallel planes cut by a third in two parallel lines.
--- model
(a) $\Pi_2$ has normal $(-2, 4, -2) = -2(1, -2, 1)$, parallel to the normal of $\Pi_1$. Multiplying $\Pi_1$ by $-2$ gives $-2x + 4y - 2z = -8$, but $\Pi_2$ has constant 3, so $\Pi_1$ and $\Pi_2$ are distinct parallel planes. No point lies on both, so the system has no solution.

(b) $\Pi_3$ has normal $(1, 1, -1)$, not a multiple of $(1, -2, 1)$, so it is not parallel to the others and cuts each of them in a line. The two lines are parallel (both perpendicular to $(1, -2, 1)$ and to $(1, 1, -1)$). The configuration is two parallel planes crossed by a third.
--- explanation
This is not a prism: in a prism no two planes are parallel. Always compare the normals in pairs before looking for a sheaf or a prism.
:::
