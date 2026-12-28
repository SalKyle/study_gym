---
id: afm.matrices.invariant-points-and-lines
title: Invariant points and lines
version: 1
updated: 2026-12-28
minutes: 110
---
# Objectives
- Define an invariant point, find all invariant points of a linear transformation by solving $(M - I)\mathbf{x} = \mathbf{0}$, and prove that there is a line of invariant points exactly when $\det(M - I) = 0$ (and $M \neq I$).
- Explain the difference between a **line of invariant points** and an **invariant line**, with examples of each.
- Find every invariant line through the origin by substituting $y = mx$, including the vertical case, and solve the resulting quadratic $bm^2 + (a - d)m - c = 0$.
- Find every invariant line of the form $y = mx + c$, by substituting the image coordinates and equating coefficients, and prove that when $\det(M - I) \neq 0$ every invariant line passes through the origin.
- Write down the invariant points and lines of reflections, rotations, enlargements, stretches and shears, and justify them.
- Find invariant points of $3 \times 3$ transformations (the axis of a rotation, the plane of a reflection), and connect invariant lines through the origin with eigenvectors.

# Prerequisites
- Linear transformations (the previous lesson): matrices of reflections, rotations, enlargements, stretches and shears, and the columns as images of $\mathbf{i}$ and $\mathbf{j}$.
- Determinants and inverses, especially the fact that $A\mathbf{x} = \mathbf{0}$ has a non-zero solution exactly when $\det A = 0$.
- Equations of straight lines, $y = mx + c$, and of lines in vector form, $\mathbf{r} = \mathbf{a} + t\mathbf{d}$.
- Equating coefficients of a polynomial identity: if $px + q = 0$ for every $x$, then $p = q = 0$.

# Why invariant points and lines matter
When you describe a transformation, you often describe what it **does not move**. A reflection is pinned down by its mirror, the line that stays exactly where it is. A rotation in three dimensions is pinned down by its axis. A shear is described by the line it leaves fixed. These are invariant points and lines, and finding them is how you understand a transformation that you do not recognise from its matrix.

**The central idea.** There are two quite different ways for a line to "stay put".
- A **line of invariant points**: every single point on the line is mapped to itself. The mirror of a reflection is like this.
- An **invariant line**: the line as a whole is mapped onto itself, but its points may slide along it. Under a reflection in the $y$-axis, the $x$-axis is like this: $(3, 0)$ goes to $(-3, 0)$, which is a different point but still on the $x$-axis.

Every line of invariant points is an invariant line, but not the other way round. Keeping these two ideas apart is the heart of the topic, and the source of most lost marks.

**Where it is examined.** AQA 7367 statement C4 says "Find invariant points and lines for a linear transformation". Edexcel 9FM0 Core Pure statement 3.4 asks you to find the coordinates of invariant points and the equations of invariant lines for a given transformation. OCR H245 statement 4.03g says "Be able to find invariant points and lines for a linear transformation", and its guidance asks you to distinguish "between invariant lines and lines of invariant points"; OCR excludes the 3-D transformations from this statement. Typical questions: show that a given line is a line of invariant points; find all invariant lines through the origin; find all invariant lines, including those not through the origin; find a parameter given that a line is invariant.

**Beyond the exam.** Invariant lines through the origin are the **eigenvector** directions of a matrix, which the next lesson but one turns into a powerful tool: diagonalisation, which computes $M^{100}$ in a few lines. Eigenvectors are behind Google's original PageRank algorithm, the principal components in data science, the vibration modes of bridges, and the stable states of Markov chains. The axis of a 3-D rotation, found here as a line of invariant points, is how robotics and game engines describe orientation.

**Pause and predict.** Under the enlargement with scale factor 2 centred on the origin, which points are invariant? Which lines are invariant? (Answer: only the origin is invariant, since $2\mathbf{x} = \mathbf{x}$ forces $\mathbf{x} = \mathbf{0}$. But every line through the origin is invariant: each point slides outwards along its own line, doubling its distance.)

# Invariant points
**Definition.** A point with position vector $\mathbf{x}$ is an **invariant point** of the transformation with matrix $M$ if $M\mathbf{x} = \mathbf{x}$: it is mapped to itself.

**Finding them.** Write the condition as equations. For $M = \begin{pmatrix} a & b \\ c & d\end{pmatrix}$, $M\begin{pmatrix} x \\ y\end{pmatrix} = \begin{pmatrix} x \\ y\end{pmatrix}$ means
$$ax + by = x, \qquad cx + dy = y,$$
that is, $(a - 1)x + by = 0$ and $cx + (d - 1)y = 0$. In matrix form, $(M - I)\mathbf{x} = \mathbf{0}$.

**Three possible answers.** This is a pair of simultaneous equations whose right-hand sides are zero, so $\mathbf{x} = \mathbf{0}$ is always a solution (the origin is always invariant, as every linear transformation fixes it). What else?
- If $\det(M - I) \neq 0$, the matrix $M - I$ has an inverse, and $\mathbf{x} = (M - I)^{-1}\mathbf{0} = \mathbf{0}$. **The origin is the only invariant point.**
- If $\det(M - I) = 0$ but $M \neq I$, the two equations are multiples of each other (or one is $0 = 0$), so they describe a single line through the origin. **Every point on that line is invariant**: a line of invariant points.
- If $M = I$, every point is invariant.

To see the middle case clearly: if $\det(M - I) = 0$ the rows of $M - I$ are proportional, so the two equations say the same thing. Solving either one gives a line through the origin. If the first row is all zeros, use the second.

**An example of each.**
- $M = \begin{pmatrix} 4 & -1 \\ 2 & 1\end{pmatrix}$: $M - I = \begin{pmatrix} 3 & -1 \\ 2 & 0\end{pmatrix}$ has determinant $0 - (-2) = 2 \neq 0$, so the origin is the only invariant point.
- $M = \begin{pmatrix} 3 & -2 \\ 1 & 0\end{pmatrix}$: the equations are $2x - 2y = 0$ and $x - y = 0$, both saying $y = x$. So $y = x$ is a line of invariant points. Check: $M\begin{pmatrix} t \\ t\end{pmatrix} = \begin{pmatrix} 3t - 2t \\ t\end{pmatrix} = \begin{pmatrix} t \\ t\end{pmatrix}$.

**Always check.** Having found a candidate line, multiply $M$ by a general point $\begin{pmatrix} t \\ mt\end{pmatrix}$ on it and confirm you get the same point back. It takes a line and catches sign errors in $M - I$.

**Finding a parameter.** "Find the value of $k$ for which $M = \begin{pmatrix} k & 2 \\ 3 & 4\end{pmatrix}$ has a line of invariant points." Solve $\det(M - I) = 0$: $(k - 1)(3) - 2 \times 3 = 0$, so $k = 3$. Then $M - I = \begin{pmatrix} 2 & 2 \\ 3 & 3\end{pmatrix}$, giving the line $x + y = 0$.

**Pause and predict.** Does the rotation through $90°$ about the origin have any invariant points other than $O$? (Answer: no. $R_{90°} - I = \begin{pmatrix} -1 & -1 \\ 1 & -1\end{pmatrix}$ has determinant $1 + 1 = 2 \neq 0$. More generally $\det(R_\theta - I) = (\cos\theta - 1)^2 + \sin^2\theta = 2 - 2\cos\theta$, which is zero only when $\theta$ is a multiple of $360°$: only the identity rotation fixes anything but the centre.)

# Invariant lines and lines of invariant points
**Definitions.**
- A **line of invariant points** is a line every point of which is an invariant point: $M\mathbf{x} = \mathbf{x}$ for every $\mathbf{x}$ on the line.
- An **invariant line** is a line $\ell$ such that the image of every point on $\ell$ is also on $\ell$. Points may move, but only along the line.

(Some textbooks say the image of $\ell$ is $\ell$ itself. For a non-singular matrix the two definitions agree, and all the examination questions use non-singular matrices or make the meaning clear. The method below tests "every image point lies on $\ell$".)

**The standard example: a reflection.** Let $M = \begin{pmatrix} 0 & 1 \\ 1 & 0\end{pmatrix}$, the reflection in $y = x$, so $(x, y) \to (y, x)$.
- The mirror $y = x$ is a **line of invariant points**: $(t, t) \to (t, t)$.
- The line $y = -x + 3$ is an **invariant line** but not a line of invariant points. A point on it is $(t, 3 - t)$, with image $(3 - t, t)$. Is the image on the line? Its coordinates add to $3$, so yes. But the point itself moves (unless $t = \frac32$): for example $(0, 3) \to (3, 0)$. Every line perpendicular to the mirror is invariant in this way: reflection flips each such line end to end about the point where it crosses the mirror.
- The line $y = x + 1$, parallel to the mirror, is **not** invariant: $(0, 1) \to (1, 0)$, and $(1, 0)$ is not on $y = x + 1$. It is mapped to the parallel line $y = x - 1$ on the other side of the mirror.

::: viz svg | Reflection in $y = x$. The thick line $y = x$ is a line of invariant points: every dot on it stays where it is. The dashed lines perpendicular to it, such as $y = -x + 3$, are invariant lines: the arrows show $(0, 3)$ and $(3, 0)$ swapping places, still on the same line. Notice that the line $y = x + 1$ (dotted) is not invariant: its image is the parallel line on the other side of the mirror.
<svg viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="11">
<g stroke="currentColor" fill="none">
<line x1="20" y1="180" x2="210" y2="180" stroke-width="1"/>
<line x1="40" y1="200" x2="40" y2="10" stroke-width="1"/>
<line x1="20" y1="200" x2="200" y2="20" stroke-width="3"/>
<line x1="40" y1="60" x2="160" y2="180" stroke-width="1.5" stroke-dasharray="6 3"/>
<line x1="40" y1="100" x2="120" y2="180" stroke-width="1.5" stroke-dasharray="6 3"/>
<line x1="20" y1="160" x2="170" y2="10" stroke-width="1.2" stroke-dasharray="1 3"/>
<path d="M 48 66 Q 110 90 152 172" stroke-width="1.2"/>
<path d="M 146 170 L 152 172 L 153 165" stroke-width="1.2"/>
</g>
<g fill="currentColor">
<circle cx="40" cy="60" r="3.5"/><circle cx="160" cy="180" r="3.5"/><circle cx="100" cy="120" r="3.5"/>
<circle cx="70" cy="150" r="2.5"/><circle cx="130" cy="90" r="2.5"/>
<text x="44" y="56">(0, 3)</text><text x="150" y="196">(3, 0)</text>
<text x="168" y="40">y = x</text><text x="92" y="24">y = x + 1</text>
<text x="104" y="114" font-size="10">(1.5, 1.5) fixed</text>
<text x="44" y="174" font-size="10">O</text>
<text x="56" y="104" font-size="10">y = −x + 3</text>
</g>
</svg>
:::

**Why the distinction matters.** An examiner who asks for "a line of invariant points" wants a line on which $M\mathbf{x} = \mathbf{x}$; one who asks for "invariant lines" wants all lines that map into themselves, and that usually includes far more lines. Answering one question with the other's answer loses most of the marks. When you find invariant lines, say for each one whether it is also a line of invariant points.

**A one-line test for each.**
- Line of invariant points: substitute a general point of the line into $M\mathbf{x}$ and get the **same** point.
- Invariant line: substitute a general point and check that the image satisfies **the line's equation**.

**Pause and predict.** Under the stretch $\begin{pmatrix} 3 & 0 \\ 0 & 1\end{pmatrix}$ (parallel to the $x$-axis, factor 3), is the line $y = 2$ invariant? Is it a line of invariant points? (Answer: $(t, 2) \to (3t, 2)$, still on $y = 2$, so it is invariant. But $(1, 2)$ moves to $(3, 2)$, so it is not a line of invariant points. The only line of invariant points is the $y$-axis, where $t = 0$.)

# Invariant lines through the origin
**The method.** Any non-vertical line through $O$ is $y = mx$, with general point $(x, mx)$. Its image under $M = \begin{pmatrix} a & b \\ c & d\end{pmatrix}$ is
$$\begin{pmatrix} x' \\ y'\end{pmatrix} = \begin{pmatrix} a & b \\ c & d\end{pmatrix}\begin{pmatrix} x \\ mx\end{pmatrix} = \begin{pmatrix} (a + bm)x \\ (c + dm)x\end{pmatrix}.$$
The line is invariant if the image is on $y = mx$, that is, $y' = mx'$, for every $x$:
$$(c + dm)x = m(a + bm)x \quad\text{for all } x \iff bm^2 + (a - d)m - c = 0.$$
Solve this quadratic for $m$. Each real root gives an invariant line through the origin.

**Do not forget vertical lines.** The substitution $y = mx$ cannot describe the line $x = 0$, so check it separately. A point $(0, t)$ goes to $(bt, dt)$, which is on $x = 0$ for all $t$ exactly when $b = 0$. Notice that $b = 0$ is also exactly when the quadratic loses its $m^2$ term: a "missing root" of the quadratic corresponds to the vertical line. This is a classic exam trap.

**Example.** $M = \begin{pmatrix} 4 & -1 \\ 2 & 1\end{pmatrix}$. With $a = 4$, $b = -1$, $c = 2$, $d = 1$:
$$-m^2 + 3m - 2 = 0 \iff m^2 - 3m + 2 = 0 \iff (m - 1)(m - 2) = 0.$$
So $y = x$ and $y = 2x$ are invariant lines through the origin; $b \neq 0$, so the $y$-axis is not. Check: $M\begin{pmatrix} 1 \\ 1\end{pmatrix} = \begin{pmatrix} 3 \\ 3\end{pmatrix}$, on $y = x$; $M\begin{pmatrix} 1 \\ 2\end{pmatrix} = \begin{pmatrix} 2 \\ 4\end{pmatrix}$, on $y = 2x$. Neither is a line of invariant points (points on $y = x$ are multiplied by 3, points on $y = 2x$ by 2), consistent with $\det(M - I) \neq 0$ in the previous section.

**The same idea, a second way: directions.** A line through the origin in direction $\mathbf{v}$ is invariant exactly when $M\mathbf{v}$ is parallel to $\mathbf{v}$ (or zero): $M\mathbf{v} = \lambda\mathbf{v}$ for some number $\lambda$. The transformation does not turn the direction at all; it only stretches along it, by the factor $\lambda$. In the example, $M\begin{pmatrix} 1 \\ 1\end{pmatrix} = 3\begin{pmatrix} 1 \\ 1\end{pmatrix}$ and $M\begin{pmatrix} 1 \\ 2\end{pmatrix} = 2\begin{pmatrix} 1 \\ 2\end{pmatrix}$: factors $\lambda = 3$ and $\lambda = 2$. A line through $O$ is a line of invariant points exactly when $\lambda = 1$. These vectors are the **eigenvectors** of $M$ and the factors are its **eigenvalues**; the eigenvalues lesson makes this precise.

**The same idea, a third way: watch it.** On the grid below, the dashed lines are the invariant lines through the origin. They exist only when the quadratic has real roots.

::: viz matrix a=3 b=-2 c=1 d=0 | This is $\begin{pmatrix} 3 & -2 \\ 1 & 0\end{pmatrix}$ from the invariant points section. The readout gives eigenvalues 2 and 1, and the two dashed lines are its invariant lines through the origin, $y = \frac12x$ (stretched by 2) and $y = x$ (factor 1, so a line of invariant points). Now set $a = 0$, $b = -1$, $c = 1$, $d = 0$, a quarter turn: the dashed lines vanish, because no direction survives a rotation. Then try $a = 1$, $b = 1$, $c = 0$, $d = 1$, a shear: a single dashed line, the $x$-axis. Finally set $a = 2$, $b = 0$, $c = 0$, $d = 2$: every line through $O$ is now invariant (an enlargement), but the readout shows a repeated eigenvalue 2 and the grid draws just one dashed line, so do not trust a picture for this special case.
:::

**When are there 0, 1, 2 or infinitely many?** The quadratic $bm^2 + (a - d)m - c = 0$ (for $b \neq 0$) has discriminant $(a - d)^2 + 4bc$, which equals $(a + d)^2 - 4(ad - bc) = (\operatorname{tr}M)^2 - 4\det M$. So:
- $(\operatorname{tr}M)^2 > 4\det M$: two invariant lines through $O$;
- $(\operatorname{tr}M)^2 = 4\det M$: one (as for a shear), or every line if $M = kI$;
- $(\operatorname{tr}M)^2 < 4\det M$: none (as for a rotation through an angle that is not a multiple of $180°$).

For a rotation, $(2\cos\theta)^2 - 4 = -4\sin^2\theta < 0$ unless $\sin\theta = 0$: confirmed.

**Pause and predict.** How many invariant lines through the origin does $\begin{pmatrix} 2 & 0 \\ 0 & 3\end{pmatrix}$ have, and what are they? (Answer: the quadratic is $0m^2 + (2 - 3)m - 0 = 0$, so $m = 0$, the $x$-axis; and $b = 0$, so the $y$-axis is invariant too. Two lines, the axes, with stretch factors 2 and 3.)

# Invariant lines not through the origin
**The method.** For a line $y = mx + c$, take a general point $(x, mx + c)$, find its image $(x', y')$ in terms of $x$, and require $y' = mx' + c$ **for every $x$**. This is an identity in $x$, so equate the coefficient of $x$ and the constant term. You get two equations in $m$ and $c$. Check vertical lines $x = k$ separately.

**Example.** $M = \begin{pmatrix} 3 & -2 \\ 1 & 0\end{pmatrix}$, which has the line of invariant points $y = x$ (found earlier). The point $(x, mx + c)$ goes to
$$x' = 3x - 2(mx + c) = (3 - 2m)x - 2c, \qquad y' = x.$$
Require $y' = mx' + c$:
$$x = m(3 - 2m)x - 2mc + c \quad\text{for all } x.$$
- Coefficient of $x$: $1 = 3m - 2m^2$, so $2m^2 - 3m + 1 = 0$, giving $(2m - 1)(m - 1) = 0$, $m = \frac12$ or $m = 1$.
- Constant: $0 = c - 2mc = c(1 - 2m)$.

If $m = \frac12$, the constant equation is $0 = 0$: **every** line $y = \frac12x + c$ is invariant. If $m = 1$, it forces $c = 0$: only $y = x$ itself. Vertical lines: $(k, t) \to (3k - 2t, k)$, whose $x$-coordinate varies with $t$, so no vertical line is invariant. Conclusion: the invariant lines are $y = x$ (a line of invariant points) and the whole family $y = \frac12x + c$ for every real $c$ (invariant lines, not of invariant points).

Check one: on $y = \frac12x + 1$, the point $(0, 1)$ maps to $(-2, 0)$, and $0 = \frac12(-2) + 1$. It has moved along the line.

Explore it: the plot shows a line $y = mx + c$ and its image under this $M$.

::: viz plot x=-6:6 y=-6:6 | The first line is $y = mx + c$; the second is its image under $\begin{pmatrix} 3 & -2 \\ 1 & 0\end{pmatrix}$, which works out to $y = \frac{x + 2c}{3 - 2m}$. The line is invariant when the two coincide. Set $m = 0.5$ and drag $c$: the lines stay together for every $c$. Now set $m = 1$: they coincide only when $c = 0$. For any other $m$ (try $m = 0$) they never coincide. (Avoid $m = 1.5$, where the image is vertical and cannot be drawn as $y = \dots$.)
y = m*x + c
y = (x + 2*c)/(3 - 2*m)
param m = 0 [-1, 2]
param c = 1 [-3, 3]
:::

**Why only some matrices have them: a theorem.** In the first example of the previous section, $M = \begin{pmatrix} 4 & -1 \\ 2 & 1\end{pmatrix}$, try the same method and you find that the constant equation forces $c = 0$ for both gradients. That is no accident.

**Theorem.** If $\det(M - I) \neq 0$ (so the origin is the only invariant point), then every invariant line passes through the origin.

*Proof.* Let the line be $\mathbf{r} = \mathbf{p} + t\mathbf{v}$, with $\mathbf{v} \neq \mathbf{0}$, and suppose it is invariant. The images of the points with $t = 0$ and $t = 1$ are $M\mathbf{p}$ and $M\mathbf{p} + M\mathbf{v}$, both on the line, so their difference $M\mathbf{v}$ is parallel to the line: $M\mathbf{v} = \lambda\mathbf{v}$ for some $\lambda$. Also $M\mathbf{p}$ is on the line, so $M\mathbf{p} = \mathbf{p} + s\mathbf{v}$ for some $s$, that is, $(M - I)\mathbf{p} = s\mathbf{v}$.

Now $(M - I)\mathbf{v} = (\lambda - 1)\mathbf{v}$. If $\lambda = 1$ this would say $(M - I)\mathbf{v} = \mathbf{0}$ with $\mathbf{v} \neq \mathbf{0}$, impossible as $M - I$ is invertible. So $\lambda \neq 1$, and
$$(M - I)\left(\mathbf{p} - \frac{s}{\lambda - 1}\mathbf{v}\right) = s\mathbf{v} - s\mathbf{v} = \mathbf{0}.$$
Since $M - I$ is invertible, $\mathbf{p} = \frac{s}{\lambda - 1}\mathbf{v}$. So $\mathbf{p}$ is a multiple of $\mathbf{v}$, and the line $\mathbf{p} + t\mathbf{v}$ passes through the origin (take $t = -\frac{s}{\lambda - 1}$). $\blacksquare$

**The picture behind it.** An invariant line must contain an invariant point when it is not stretched by factor 1 along itself, because squeezing or stretching a line onto itself always has a centre: the point that does not move. When the only invariant point is $O$, that centre has to be $O$. Invariant lines **not** through $O$ can only appear when there is a line of invariant points. Then, for a matrix with eigenvalues $1$ and $\mu \neq 1$, every line parallel to the $\mu$-direction is invariant: each such line crosses the line of invariant points, and the transformation stretches it by factor $\mu$ about that crossing point. That is exactly the family $y = \frac12x + c$ in the example: each line crosses $y = x$, and points on it are stretched away from the crossing by factor 2.

Step through the general method once more, on a new matrix.

::: viz steps | The general method on $M = \begin{pmatrix} 2 & 1 \\ 0 & 1\end{pmatrix}$. Predict each step before pressing Next.
**Step 1: invariant points.** $(M - I)\mathbf{x} = \mathbf{0}$ gives $x + y = 0$ (the second row is all zeros). So $y = -x$ is a line of invariant points. Expect invariant lines not through $O$.
--- step
**Step 2: image of a general point.** $(x, mx + c) \to (2x + mx + c,\; mx + c)$.
--- step
**Step 3: impose $y' = mx' + c$.** $mx + c = m(2 + m)x + mc + c$ for all $x$.
--- step
**Step 4: equate coefficients.** $x$: $m = 2m + m^2$, so $m^2 + m = 0$, $m = 0$ or $m = -1$. Constant: $c = mc + c$, so $mc = 0$.
--- step
**Step 5: interpret.** $m = 0$: any $c$, so every horizontal line $y = c$ is invariant. $m = -1$: $c = 0$, the line $y = -x$, the line of invariant points.
--- step
**Step 6: vertical lines.** $(k, t) \to (2k + t, t)$: the $x$-coordinate varies with $t$, so none is invariant. **Answer:** $y = -x$ (line of invariant points) and $y = c$ for all $c$ (invariant lines).
:::

**Pause and predict.** For the shear $\begin{pmatrix} 1 & 2 \\ 0 & 1\end{pmatrix}$, which lines are invariant? (Answer: $(x, c) \to (x + 2c, c)$, so every horizontal line $y = c$ is invariant, and $y = 0$ is a line of invariant points. For $y = mx + c$ with $m \neq 0$, the coefficient equation gives $m = m + 2m^2$, so $m = 0$, a contradiction; vertical lines fail too since $b = 2 \neq 0$. So the invariant lines are exactly the horizontal ones.)

# Invariants of the standard transformations
You should be able to write these down and justify each in a sentence.

| Transformation | Invariant points | Invariant lines |
|---|---|---|
| Reflection in a line $\ell$ through $O$ | the line $\ell$ (a line of invariant points) | $\ell$, and every line perpendicular to $\ell$ |
| Rotation about $O$ through $\theta$, $0° < \theta < 360°$, $\theta \neq 180°$ | only $O$ | none |
| Rotation through $180°$ about $O$ | only $O$ | every line through $O$ |
| Enlargement $kI$, $k \neq 1$, centre $O$ | only $O$ | every line through $O$ |
| Stretch $\begin{pmatrix} k & 0 \\ 0 & 1\end{pmatrix}$, $k \neq 1$ | the $y$-axis | the $y$-axis, and every horizontal line $y = c$ |
| Stretch $\begin{pmatrix} 1 & 0 \\ 0 & k\end{pmatrix}$, $k \neq 1$ | the $x$-axis | the $x$-axis, and every vertical line $x = c$ |
| Two-way stretch $\begin{pmatrix} p & 0 \\ 0 & q\end{pmatrix}$, $p \neq q$, neither 1 | only $O$ | the two axes |
| Shear $\begin{pmatrix} 1 & k \\ 0 & 1\end{pmatrix}$, $k \neq 0$ | the $x$-axis | every horizontal line $y = c$ |
| Shear $\begin{pmatrix} 1 & 0 \\ k & 1\end{pmatrix}$, $k \neq 0$ | the $y$-axis | every vertical line $x = c$ |

**Justifications.**
- *Reflection.* A point on the mirror is its own image. A line perpendicular to the mirror is flipped about the point where it crosses the mirror, so it maps onto itself. In matrix terms, with the mirror in direction $\mathbf{u} = (\cos\theta, \sin\theta)$ and the perpendicular direction $\mathbf{n} = (-\sin\theta, \cos\theta)$, $S_\theta\mathbf{u} = \mathbf{u}$ and $S_\theta\mathbf{n} = -\mathbf{n}$: eigenvalues $1$ and $-1$. Lines parallel to the mirror but not on it go to the parallel line on the other side, so they are not invariant.
- *Rotation.* No direction survives a turn unless the turn is a half turn, which reverses every direction, so every line through $O$ is invariant under $R_{180°}$ but no line elsewhere is (it goes to the parallel line on the other side of $O$).
- *Enlargement.* Every point slides along its own line through $O$.
- *Stretch.* Points move horizontally (for $\operatorname{diag}(k, 1)$), so horizontal lines stay put as sets, and points with $x = 0$ do not move at all.
- *Shear.* Points move parallel to the invariant axis, by an amount that depends only on their distance from it, so each line parallel to the axis slides along itself.

**Pause and predict.** The reflection in $y = 2x$ has matrix $\frac15\begin{pmatrix} -3 & 4 \\ 4 & 3\end{pmatrix}$. What are the gradients of its invariant lines? (Answer: the mirror, gradient 2, is a line of invariant points; all lines perpendicular to it, gradient $-\frac12$, are invariant lines. The coefficient method gives $4m^2 - 6m - 4 = 0$, that is $2m^2 - 3m - 2 = (2m + 1)(m - 2) = 0$, confirming $m = 2$ and $m = -\frac12$.)

# Invariant points in three dimensions
The definition and method are the same: solve $(M - I)\mathbf{x} = \mathbf{0}$, now three equations in three unknowns. (OCR's statement 4.03g excludes the 3-D transformations, but AQA and Edexcel questions occasionally ask for the invariant points of a $3 \times 3$ matrix, and the ideas prepare you for eigenvectors.)

**The standard 3-D transformations.**
- **Reflection in a coordinate plane**, such as $z = 0$ with matrix $\operatorname{diag}(1, 1, -1)$: $(x, y, -z) = (x, y, z)$ forces $z = 0$, so the mirror plane is a **plane of invariant points**. Every line perpendicular to the plane is an invariant line.
- **Rotation about a coordinate axis**, through an angle that is not a multiple of $360°$: the axis is a **line of invariant points**. For $R_z(\theta)$, the equations $x\cos\theta - y\sin\theta = x$ and $x\sin\theta + y\cos\theta = y$ have only the solution $x = y = 0$ (the $2 \times 2$ block is a rotation in the $xy$-plane, with only the origin fixed), and $z$ is free: the $z$-axis.

**A general example.** $M = \begin{pmatrix} 2 & 1 & 0 \\ 1 & 2 & 0 \\ 0 & 0 & 3\end{pmatrix}$. Then $(M - I)\mathbf{x} = \mathbf{0}$ reads
$$x + y = 0, \qquad x + y = 0, \qquad 2z = 0.$$
So $z = 0$ and $y = -x$: the line of invariant points is $\mathbf{r} = t\begin{pmatrix} 1 \\ -1 \\ 0\end{pmatrix}$, or in Cartesian form $x = -y$, $z = 0$. Check: $M\begin{pmatrix} 1 \\ -1 \\ 0\end{pmatrix} = \begin{pmatrix} 2 - 1 \\ 1 - 2 \\ 0\end{pmatrix} = \begin{pmatrix} 1 \\ -1 \\ 0\end{pmatrix}$.

**What can happen in 3-D.** The solutions of $(M - I)\mathbf{x} = \mathbf{0}$ form either just the origin (when $\det(M - I) \neq 0$), a line through the origin, a plane through the origin, or all of space (when $M = I$). The systems-of-equations lesson explains this geometry of three planes through the origin.

**Pause and predict.** What are the invariant points of the rotation through $180°$ about the $x$-axis, $\operatorname{diag}(1, -1, -1)$? (Answer: $(x, -y, -z) = (x, y, z)$ forces $y = z = 0$: the $x$-axis is a line of invariant points. Every line through a point of the $x$-axis and perpendicular to it is an invariant line, flipped end to end.)

# Invariant lines and eigenvectors
The quadratic for invariant lines through the origin is secretly the **characteristic equation** of the eigenvalues lesson. Here is the link, so the two topics reinforce each other.

A non-zero vector $\mathbf{v}$ with $M\mathbf{v} = \lambda\mathbf{v}$ is an **eigenvector** with **eigenvalue** $\lambda$. Rearranged, $(M - \lambda I)\mathbf{v} = \mathbf{0}$ with $\mathbf{v} \neq \mathbf{0}$, which needs $\det(M - \lambda I) = 0$:
$$\lambda^2 - (a + d)\lambda + (ad - bc) = 0.$$
Each real eigenvalue gives an eigenvector direction, and the line through $O$ in that direction is an invariant line. Invariant points are the special case $\lambda = 1$: the condition $\det(M - I) = 0$ from the invariant points section says exactly that 1 is an eigenvalue.

**Two routes to the same lines.** For $M = \begin{pmatrix} 4 & -1 \\ 2 & 1\end{pmatrix}$: the characteristic equation is $\lambda^2 - 5\lambda + 6 = 0$, so $\lambda = 2$ or $3$. For $\lambda = 2$, $(M - 2I)\mathbf{v} = \mathbf{0}$ gives $2x - y = 0$: the line $y = 2x$. For $\lambda = 3$, $x - y = 0$: the line $y = x$. These match the gradients from $m^2 - 3m + 2 = 0$. Each route has its use: the gradient quadratic gives the lines directly; the eigenvalue route also tells you the stretch factor along each line, which tells you whether the line is a line of invariant points ($\lambda = 1$) and is the route to diagonalisation.

**Reading the factor.** The eigenvalue says what happens on the invariant line through $O$:
- $\lambda = 1$: every point fixed (a line of invariant points);
- $\lambda > 1$ or $0 < \lambda < 1$: points slide away from or towards $O$;
- $\lambda = -1$: points flip through $O$, as on the line perpendicular to a mirror;
- $\lambda = 0$: the whole line collapses to $O$ (possible only for a singular matrix).

**Pause and predict.** A matrix has eigenvalues 1 and $-1$, with eigenvectors $\begin{pmatrix} 2 \\ 1\end{pmatrix}$ and $\begin{pmatrix} -1 \\ 2\end{pmatrix}$. What transformation is it? (Answer: the line $y = \frac12x$ is a line of invariant points, and the perpendicular direction is reversed: it is the reflection in $y = \frac12x$, the matrix $\frac15\begin{pmatrix} 3 & 4 \\ 4 & -3\end{pmatrix}$ from the previous lesson.)

# How invariant points and lines are examined
**"Show that $\ell$ is a line of invariant points."** Take a general point on $\ell$, for example $\begin{pmatrix} t \\ 2t\end{pmatrix}$, multiply by $M$ and show that the result is $\begin{pmatrix} t \\ 2t\end{pmatrix}$. Conclude in words: "every point on $\ell$ is mapped to itself, so $\ell$ is a line of invariant points".

**"Find the invariant points" or "find the line of invariant points".** Solve $M\begin{pmatrix} x \\ y\end{pmatrix} = \begin{pmatrix} x \\ y\end{pmatrix}$ as two equations. Simplify each; if they are the same line, that is the answer. If they force $x = y = 0$, only the origin is invariant. State the equation of the line.

**"Find the invariant lines through the origin."** Substitute $(x, mx)$, require $y' = mx'$, solve the quadratic in $m$, then check $x = 0$ separately. List the lines.

**"Find all the invariant lines" (or "of the form $y = mx + c$").** Substitute $(x, mx + c)$, require $y' = mx' + c$ for all $x$, equate coefficients of $x$ and constants, solve, and interpret each case: "for $m = \dots$, $c$ can take any value, so every line $y = \dots + c$ is invariant". Check vertical lines. Finally say which, if any, are lines of invariant points.

**"Given that $\ell$ is invariant, find $k$."** Substitute the known gradient into the condition and solve for $k$. Then the question usually asks for the other invariant line: substitute $k$ back and solve again, remembering the vertical case if $b$ turns out to be 0.

**Setting out.** Use $x'$ and $y'$ (or $X$ and $Y$) for image coordinates, and write "for all $x$" before equating coefficients: this is what earns the method mark for the identity.

# Worked examples
::: example d1 | Finding a line of invariant points
Show that the transformation with matrix $M = \begin{pmatrix} 3 & 4 \\ 1 & 3\end{pmatrix}$ has a line of invariant points, and find its equation.
--- solution
Invariant points satisfy $M\begin{pmatrix} x \\ y\end{pmatrix} = \begin{pmatrix} x \\ y\end{pmatrix}$: M1
$$3x + 4y = x, \qquad x + 3y = y.$$
These simplify to $2x + 4y = 0$ and $x + 2y = 0$, both the same line $x + 2y = 0$. M1 A1

(Equivalently, $\det(M - I) = \det\begin{pmatrix} 2 & 4 \\ 1 & 2\end{pmatrix} = 4 - 4 = 0$, so there is a line of invariant points.)

The line of invariant points is $x + 2y = 0$, that is $y = -\frac12x$. A1

*Check:* $M\begin{pmatrix} 2 \\ -1\end{pmatrix} = \begin{pmatrix} 6 - 4 \\ 2 - 3\end{pmatrix} = \begin{pmatrix} 2 \\ -1\end{pmatrix}$. Fixed.
:::

::: example d2 | Invariant lines through the origin
Find the invariant lines through the origin of the transformation with matrix $M = \begin{pmatrix} 1 & 4 \\ 2 & 3\end{pmatrix}$, and state, with a reason, whether either is a line of invariant points.
--- solution
A point on $y = mx$ is $(x, mx)$, with image
$$\begin{pmatrix} x' \\ y'\end{pmatrix} = \begin{pmatrix} 1 & 4 \\ 2 & 3\end{pmatrix}\begin{pmatrix} x \\ mx\end{pmatrix} = \begin{pmatrix} (1 + 4m)x \\ (2 + 3m)x\end{pmatrix}. \quad \text{M1}$$
For invariance, $y' = mx'$ for all $x$: $2 + 3m = m(1 + 4m)$, M1 so $4m^2 - 2m - 2 = 0$, that is $2m^2 - m - 1 = 0$, $(2m + 1)(m - 1) = 0$. A1

So $m = 1$ or $m = -\frac12$: the invariant lines through $O$ are $y = x$ and $y = -\frac12x$. A1 The line $x = 0$ is not invariant, since $(0, 1) \to (4, 3)$.

**Lines of invariant points?** $M\begin{pmatrix} 1 \\ 1\end{pmatrix} = \begin{pmatrix} 5 \\ 5\end{pmatrix}$, so points on $y = x$ are multiplied by 5; $M\begin{pmatrix} 2 \\ -1\end{pmatrix} = \begin{pmatrix} -2 \\ 1\end{pmatrix}$, so points on $y = -\frac12x$ are reversed. Neither is a line of invariant points. B1 (Indeed $\det(M - I) = 0 \times 2 - 4 \times 2 = -8 \neq 0$, so the origin is the only invariant point, and by the theorem there are no invariant lines away from the origin either.)
:::

::: example d2 | All invariant lines of a stretch-like matrix
Find all the invariant lines of the transformation with matrix $M = \begin{pmatrix} 2 & 1 \\ 0 & 1\end{pmatrix}$, and identify any line of invariant points.
--- solution
**Invariant points first.** $(M - I)\mathbf{x} = \mathbf{0}$ gives $x + y = 0$ (and $0 = 0$). So $y = -x$ is a line of invariant points. B1

**General line.** The point $(x, mx + c)$ maps to
$$x' = 2x + mx + c, \qquad y' = mx + c. \quad \text{M1}$$
Require $y' = mx' + c$ for all $x$:
$$mx + c = m(2 + m)x + mc + c. \quad \text{M1}$$
Coefficients of $x$: $m = 2m + m^2$, so $m(m + 1) = 0$, $m = 0$ or $m = -1$. A1 Constants: $c = mc + c$, so $mc = 0$. A1

- $m = 0$: $c$ arbitrary, so **every line $y = c$** is invariant. A1
- $m = -1$: $c = 0$, so **$y = -x$**, the line of invariant points. A1

**Vertical lines.** $(k, t) \to (2k + t, t)$: the $x$-coordinate changes with $t$, so no vertical line is invariant. B1

*Interpretation:* points move horizontally, $(x, y) \to (2x + y, y)$; on each horizontal line they are stretched by factor 2 away from the point where that line meets $y = -x$.
:::

::: example d3 | A parameter, and a trap with vertical lines
The matrix $M = \begin{pmatrix} 2 & k \\ 3 & 1\end{pmatrix}$ has the line $y = 3x$ as an invariant line.
(a) Find $k$.
(b) Find the other invariant line through the origin.
(c) Find all invariant lines of $M$, and identify any line of invariant points.
--- solution
**(a)** The point $(x, 3x)$ maps to $\left((2 + 3k)x,\; 3x + 3x\right) = \left((2 + 3k)x,\; 6x\right)$. M1 For invariance, $6x = 3(2 + 3k)x$ for all $x$, so $6 = 6 + 9k$ and $k = 0$. A1

**(b)** Now $M = \begin{pmatrix} 2 & 0 \\ 3 & 1\end{pmatrix}$. The gradient condition $bm^2 + (a - d)m - c = 0$ becomes $0m^2 + m - 3 = 0$: it has **only one** root, $m = 3$. M1 Because $b = 0$, the vertical line must be checked: $(0, t) \to (0, t)$. So the other invariant line through $O$ is $x = 0$, the $y$-axis. A1 In fact every point of it is fixed, so it is a **line of invariant points**. A1

**(c)** Since there is a line of invariant points, look for lines away from $O$. $(x, mx + c) \to (2x,\; 3x + mx + c)$. Require $3x + mx + c = 2mx + c$ for all $x$: M1 coefficient $3 + m = 2m$, so $m = 3$; constants $c = c$, always true. A1 So **every line $y = 3x + c$** is invariant. Vertical lines: $(k, t) \to (2k, 3k + t)$, on $x = k$ only if $2k = k$, so $k = 0$: only the $y$-axis. A1

**Answer:** the invariant lines are $x = 0$ (a line of invariant points) and $y = 3x + c$ for every real $c$. *Check:* $(1, 5)$ is on $y = 3x + 2$ and maps to $(2, 8)$, and $8 = 3(2) + 2$.
:::

::: example d3 | A line of invariant points in three dimensions
Let $M = \begin{pmatrix} 0 & 0 & 1 \\ 1 & 0 & 0 \\ 0 & 1 & 0\end{pmatrix}$.
(a) Find the invariant points of $M$.
(b) Show that $M^3 = I$ and $\det M = 1$, and explain why this suggests that $M$ is a rotation.
(c) Show that the plane $x + y + z = 0$ is mapped into itself.
--- solution
**(a)** $M\begin{pmatrix} x \\ y \\ z\end{pmatrix} = \begin{pmatrix} z \\ x \\ y\end{pmatrix}$. M1 Setting this equal to $\begin{pmatrix} x \\ y \\ z\end{pmatrix}$ gives $z = x$, $x = y$, $y = z$, so $x = y = z$. A1 The invariant points form the line $\mathbf{r} = t\begin{pmatrix} 1 \\ 1 \\ 1\end{pmatrix}$, a line of invariant points. A1

**(b)** Applying $M$ three times cycles the coordinates $(x, y, z) \to (z, x, y) \to (y, z, x) \to (x, y, z)$, so $M^3 = I$. B1 Expanding along the first row, $\det M = 0 - 0 + 1 \times \det\begin{pmatrix} 1 & 0 \\ 0 & 1\end{pmatrix} = 1$. B1 A transformation that preserves volume and orientation, has a line of fixed points, and returns to the start after three applications behaves like a rotation through $120°$ about that line. (It also preserves length, since it only permutes coordinates. It is not on the specification's list, because its axis is not a coordinate axis, but you can recognise it this way.) B1

**(c)** A point with $x + y + z = 0$ maps to $(z, x, y)$, whose coordinates have the same sum $z + x + y = 0$. So the image is in the plane. B1 This plane is perpendicular to the axis $(1, 1, 1)$, as the plane of turning of a rotation should be.
:::

::: stretch | When does a matrix have invariant lines, and when are they perpendicular?
Let $M = \begin{pmatrix} a & b \\ c & d\end{pmatrix}$ be a real matrix that is not a multiple of $I$.
(a) Show that $M$ has at least one invariant line through the origin if and only if $(a + d)^2 \geq 4(ad - bc)$.
(b) Show that if $M$ is symmetric ($b = c$), it always has two invariant lines through the origin, and that they are perpendicular.
(c) Give an example of a non-symmetric matrix with two perpendicular invariant lines through the origin, or prove that none exists.
--- solution
**(a)** If $b \neq 0$, the invariant lines through $O$ are $y = mx$ with $bm^2 + (a - d)m - c = 0$, a genuine quadratic, which has a real root if and only if $(a - d)^2 + 4bc \geq 0$. Expand: $(a - d)^2 + 4bc = a^2 - 2ad + d^2 + 4bc = (a + d)^2 - 4(ad - bc)$. So the condition is $(\operatorname{tr}M)^2 \geq 4\det M$.

If $b = 0$, the $y$-axis is invariant (since $(0, t) \to (0, dt)$), so there is always at least one line; and the condition becomes $(a + d)^2 \geq 4ad$, that is $(a - d)^2 \geq 0$, always true. So the equivalence holds in every case.

**(b)** With $b = c$, the discriminant is $(a - d)^2 + 4b^2 \geq 0$, with equality only if $a = d$ and $b = 0$, that is $M = aI$, which is excluded. So it is positive. If $b \neq 0$ there are two distinct real roots $m_1$, $m_2$, and by the product of roots $m_1m_2 = \frac{-c}{b} = -1$: the lines are perpendicular. If $b = c = 0$, $M = \operatorname{diag}(a, d)$ with $a \neq d$, and the invariant lines through $O$ are the two axes, which are perpendicular.

**(c)** None exists. Suppose $M$ has invariant lines through $O$ in perpendicular directions $\mathbf{u}$ and $\mathbf{w}$, unit vectors, with $M\mathbf{u} = \lambda\mathbf{u}$ and $M\mathbf{w} = \mu\mathbf{w}$. Let $P$ be the matrix with columns $\mathbf{u}$ and $\mathbf{w}$. Then $P^{\mathrm{T}}P = I$ (the columns are perpendicular unit vectors), so $P^{-1} = P^{\mathrm{T}}$, and $MP = P\operatorname{diag}(\lambda, \mu)$ gives $M = P\operatorname{diag}(\lambda, \mu)P^{\mathrm{T}}$. Its transpose is $(P^{\mathrm{T}})^{\mathrm{T}}\operatorname{diag}(\lambda, \mu)^{\mathrm{T}}P^{\mathrm{T}} = P\operatorname{diag}(\lambda, \mu)P^{\mathrm{T}} = M$, so $M$ is symmetric. Hence a $2 \times 2$ matrix (other than a multiple of $I$) has two perpendicular invariant lines through the origin **exactly** when it is symmetric. This is the $2 \times 2$ case of the spectral theorem, which you will meet at university.

*Numerical check:* $\begin{pmatrix} 1 & 2 \\ 2 & -2\end{pmatrix}$ has invariant lines $y = \frac12x$ and $y = -2x$; $\frac12 \times (-2) = -1$.
:::

# Common mistakes
- **Confusing the two ideas**: giving a line of invariant points when invariant lines were asked for, or claiming a line is "invariant" in the sense that its points are fixed when they only slide along it.
- **Forgetting the vertical line** $x = 0$ (or $x = k$). When $b = 0$ the gradient equation loses its quadratic term and a solution seems to vanish; it is the vertical line.
- **Forgetting the lines not through the origin** when the question says "find all invariant lines". If there is a line of invariant points, there is very often a whole family of parallel invariant lines.
- **Dividing by $x$ or $c$ carelessly**. In $c(1 - 2m) = 0$, the cases are $c = 0$ or $m = \frac12$; dividing by $c$ throws away the lines through the origin.
- **Not equating coefficients**: an identity "for all $x$" must give two equations, one for the coefficient of $x$ and one for the constant.
- **Saying a rotation has invariant lines.** Apart from the half turn (and the identity), rotations of the plane have none.
- **Claiming a reflection's parallel lines are invariant.** Lines parallel to the mirror are swapped with their partners on the other side; only perpendicular lines are invariant.
- **Sign slips in $M - I$**: subtract 1 from the diagonal entries only.

# Exam technique
- Always find invariant points first (solve $(M - I)\mathbf{x} = \mathbf{0}$). It tells you what to expect: if the origin is the only invariant point, every invariant line goes through $O$.
- Use $x'$, $y'$ for images and write "for all $x$" before equating coefficients.
- For each line found, state which type it is: "invariant line" or "line of invariant points".
- Check one point on each line by direct multiplication.
- Present families clearly: "the lines $y = \frac12x + c$, for all real $c$".
- For parameter questions, substitute the given line first and solve for the parameter, then find the rest with the parameter known.

# Board notes
- **AQA 7367**: statement C4, "Find invariant points and lines for a linear transformation". No restriction to 2-D is stated, but questions are almost always $2 \times 2$. Eigenvectors (C10) are examined separately, but recognising the link earns time.
- **Edexcel 9FM0**: Core Pure statement 3.4: find the coordinates of invariant points and the equations of invariant lines for a given transformation. Questions often ask for lines of the form $y = mx + c$.
- **OCR H245**: Pure Core 4.03g. The guidance asks you to distinguish "between invariant lines and lines of invariant points", and the 3-D transformations of 4.03f are excluded from this statement.
- **All boards**: no formula is given for invariant lines; the method of substitution and equating coefficients must be shown.

# Connections
- **Linear transformations** (previous lesson): the standard transformations, and the dashed lines on the interactive grid.
- **Determinants and inverses**: $\det(M - I) = 0$ decides whether there is a line of invariant points; the theorem about invariant lines through the origin uses the invertibility of $M - I$.
- **Eigenvalues and diagonalisation**: invariant lines through $O$ are eigenvector directions, and invariant points are eigenvectors with eigenvalue 1.
- **Solving systems of equations**: the invariant points of a $3 \times 3$ matrix are the solutions of a homogeneous system, which form a point, line, plane or all of space.
- **Complex numbers**: multiplication by a non-real complex number is a rotation-enlargement, which has no invariant lines; this is why its eigenvalues are complex.
- **University mathematics**: eigenvectors, the spectral theorem for symmetric matrices (the stretch problem), and fixed points of maps in dynamics.

# Summary
- Invariant point: $M\mathbf{x} = \mathbf{x}$, that is $(M - I)\mathbf{x} = \mathbf{0}$. Only the origin if $\det(M - I) \neq 0$; a line of invariant points if $\det(M - I) = 0$ and $M \neq I$.
- Line of invariant points: every point fixed. Invariant line: every image lies on the same line. The first implies the second, not conversely.
- Invariant lines through $O$: substitute $(x, mx)$, require $y' = mx'$, solve $bm^2 + (a - d)m - c = 0$; check $x = 0$ (invariant exactly when $b = 0$).
- All invariant lines: substitute $(x, mx + c)$, require $y' = mx' + c$ for all $x$, equate coefficients. Check vertical lines.
- If $\det(M - I) \neq 0$, every invariant line passes through the origin. Families of parallel invariant lines appear only when there is a line of invariant points.
- Reflection: mirror (points) and perpendicular lines. Rotation: none (half turn: all lines through $O$). Enlargement: all lines through $O$. Stretch $\operatorname{diag}(k, 1)$: $y$-axis (points) and lines $y = c$. Shear: axis (points) and all lines parallel to it.

# Sources
- Department for Education, *Further mathematics AS and A level subject content* (2016), matrices content, as reproduced in the board specifications below.
- AQA, *A-level Further Mathematics 7367 specification*, subject content "Compulsory content", section C (Matrices), statement C4: https://www.aqa.org.uk/subjects/mathematics/a-level/further-mathematics-7367/specification/subject-content/compulsory-content
- Pearson Edexcel, *A level Further Mathematics 9FM0 specification*, Core Pure Mathematics topic 3, statement 3.4: https://qualifications.pearson.com/content/dam/pdf/A%20Level/Mathematics/2017/specification-and-sample-assesment/a-level-l3-further-mathematics-specification.pdf
- OCR, *AS and A Level Further Mathematics A specification* (H235/H245), Pure Core 4.03g with guidance: https://ocr-live-prd95.cambridgeassessment.org.uk/Images/308750-specification-accredited-as-level-gce-further-mathematics-a-h235.pdf
- 3Blue1Brown, *Essence of linear algebra*, chapter 14 ("Eigenvectors and eigenvalues"), for the picture of directions that only stretch: https://3blue1brown.com/topics/linear-algebra
- MIT OpenCourseWare 18.06SC Linear Algebra (Fall 2011), Unit II session "Eigenvalues and eigenvectors": https://ocw.mit.edu/18-06SCF11
- AMSP Further Mathematics videos, Core Pure matrices (invariant points and lines): https://amsp.org.uk/teachers/a-level-further-mathematics/resources/fm-videos/

# Retrieval
Q: What equation do the invariant points of the matrix $M$ satisfy?
A: $M\mathbf{x} = \mathbf{x}$, that is $(M - I)\mathbf{x} = \mathbf{0}$.

Q: When does a $2 \times 2$ matrix $M \neq I$ have a line of invariant points?
A: Exactly when $\det(M - I) = 0$.

Q: What is the difference between an invariant line and a line of invariant points?
A: On a line of invariant points every point maps to itself; on an invariant line every point maps to a point of the same line, possibly a different one.

Q: What condition on $m$ makes $y = mx$ an invariant line of $\begin{pmatrix} a & b \\ c & d\end{pmatrix}$?
A: $bm^2 + (a - d)m - c = 0$.

Q: When is the line $x = 0$ invariant under $\begin{pmatrix} a & b \\ c & d\end{pmatrix}$?
A: Exactly when $b = 0$.

Q: If $\det(M - I) \neq 0$, what can you say about every invariant line?
A: It passes through the origin.

Q: What are the invariant lines of a reflection in a line $\ell$ through $O$?
A: $\ell$ itself (a line of invariant points) and every line perpendicular to $\ell$.

Q: What are the invariant lines of the shear $\begin{pmatrix} 1 & k \\ 0 & 1\end{pmatrix}$, $k \neq 0$?
A: Every horizontal line $y = c$; the $x$-axis is a line of invariant points.

Q: What is the line of invariant points of a rotation about a coordinate axis in 3-D?
A: The axis of rotation.

Q: How is an invariant line through the origin related to eigenvectors?
A: Its direction $\mathbf{v}$ is an eigenvector: $M\mathbf{v} = \lambda\mathbf{v}$. It is a line of invariant points when $\lambda = 1$.

# Questions
::: q mcq d1 id=ip-01 sec=1
$T$ is the enlargement with scale factor 2 centred on the origin. Which statement is true?
- [ ] Every point is invariant
- [ ] Every line through the origin is a line of invariant points
- [x] The origin is the only invariant point, but every line through the origin is an invariant line
- [ ] There are no invariant lines
--- explanation
$2\mathbf{x} = \mathbf{x}$ forces $\mathbf{x} = \mathbf{0}$, so only $O$ is fixed. A point on a line through $O$ moves to twice its distance along the same line, so each such line is invariant, but its points (other than $O$) move, so it is not a line of invariant points.
:::

::: q numeric d1 id=ip-02 sec=2 answer=-1 tol=0
The matrix $\begin{pmatrix} 4 & 3 \\ -2 & -1\end{pmatrix}$ has a line of invariant points through the origin. Find its gradient.
--- explanation
$4x + 3y = x$ gives $3x + 3y = 0$; $-2x - y = y$ gives $-2x - 2y = 0$. Both say $y = -x$, so the gradient is $-1$. Check: $(1, -1) \to (4 - 3, -2 + 1) = (1, -1)$.
:::

::: q mcq d1 id=ip-03 sec=2 kind=detail
A $2 \times 2$ matrix $M$ is not the identity. Which condition is equivalent to $M$ having a line of invariant points?
- [ ] $\det M = 0$
- [ ] $\det M = 1$
- [x] $\det(M - I) = 0$
- [ ] $\operatorname{tr}M = 0$
--- explanation
Invariant points solve $(M - I)\mathbf{x} = \mathbf{0}$, which has non-zero solutions exactly when $M - I$ is singular. $\det M = 0$ is about $M$ squashing the plane, not fixing points (for example $\begin{pmatrix} 0 & 0 \\ 0 & 0\end{pmatrix}$ fixes only $O$). Rotations have $\det M = 1$ and fix only $O$. Trace 0 holds for every reflection but also for $R_{90°}$, which fixes only $O$.
:::

::: q numeric d2 id=ip-04 sec=2 answer=3 tol=0
Find the value of $k$ for which $\begin{pmatrix} k & 2 \\ 3 & 4\end{pmatrix}$ has a line of invariant points.
--- explanation
$\det(M - I) = (k - 1)(4 - 1) - 2 \times 3 = 3k - 3 - 6 = 3k - 9 = 0$, so $k = 3$. The line is then $2x + 2y = 0$, that is $y = -x$.
:::

::: q mcq d1 id=ip-05 sec=3 kind=detail
Which statement correctly describes an **invariant line** that is **not** a line of invariant points?
- [ ] Every point on the line is mapped to itself
- [x] Every point on the line is mapped to a point on the same line, but some points move
- [ ] The line is mapped to a parallel line
- [ ] The line passes through the origin and is perpendicular to its image
--- explanation
An invariant line maps into itself; its points may slide along it. If every point stays put it is a line of invariant points, the stronger property. Being mapped to a parallel line (as lines parallel to a mirror are) is not invariance, and an invariant line need not pass through the origin.
:::

::: q mcq d2 id=ip-06 sec=3
Under the reflection in $y = x$, which line is an invariant line but **not** a line of invariant points?
- [ ] $y = x$
- [ ] $y = x + 2$
- [x] $y = -x + 3$
- [ ] $y = 2x$
--- explanation
$(t, 3 - t) \to (3 - t, t)$, whose coordinates still add to 3, so $y = -x + 3$ is invariant, but $(0, 3)$ moves to $(3, 0)$. $y = x$ is the mirror, a line of invariant points (so it fails the "not"). $y = x + 2$ is parallel to the mirror and goes to $y = x - 2$. $y = 2x$ goes to $y = \frac12x$.
:::

::: q numeric d2 id=ip-07 sec=4 answer=-2 tol=0
The transformation with matrix $\begin{pmatrix} 3 & 1 \\ 2 & 2\end{pmatrix}$ has two invariant lines through the origin. One has positive gradient. Find the gradient of the other.
--- explanation
$bm^2 + (a - d)m - c = 0$ gives $m^2 + m - 2 = 0$, so $(m + 2)(m - 1) = 0$ and $m = 1$ or $m = -2$. The other gradient is $-2$. (Here $\det(M - I) = 2 - 2 = 0$, and $y = -2x$ is in fact a line of invariant points: $(1, -2) \to (1, -2)$.)
:::

::: q mcq d1 id=ip-08 sec=4 kind=detail
When is the $y$-axis an invariant line of $\begin{pmatrix} a & b \\ c & d\end{pmatrix}$?
- [ ] When $c = 0$
- [x] When $b = 0$
- [ ] When $a = d$
- [ ] Never, because $x = 0$ cannot be written as $y = mx$
--- explanation
$(0, t) \to (bt, dt)$, which lies on $x = 0$ for all $t$ exactly when $b = 0$. $c = 0$ is the condition for the $x$-axis: $(t, 0) \to (at, ct)$. The vertical line is missed by $y = mx$, which is exactly why it must be checked separately.
:::

::: q mcq d2 id=ip-09 sec=4
Why does the rotation through $90°$ about the origin have no invariant lines through the origin?
- [ ] Because its determinant is 1
- [x] Because the gradient condition becomes $m^2 + 1 = 0$, which has no real roots, and the $y$-axis is not invariant since $b = -1 \neq 0$
- [ ] Because its trace is 0
- [ ] Because it has no invariant points at all
--- explanation
With $a = 0$, $b = -1$, $c = 1$, $d = 0$: $-m^2 + 0m - 1 = 0$, so $m^2 = -1$. Determinant 1 also holds for shears, which do have invariant lines; reflections have trace 0 and invariant lines. The origin is an invariant point of every linear transformation.
:::

::: q numeric d2 id=ip-10 sec=5 answer=0.5 tol=0.001
The transformation with matrix $\begin{pmatrix} 3 & 4 \\ 1 & 3\end{pmatrix}$ has the line of invariant points $x + 2y = 0$. It also has a family of parallel invariant lines $y = mx + c$, one for every real $c$. Find $m$.
--- explanation
$(x, mx + c) \to (3x + 4mx + 4c,\; x + 3mx + 3c)$. Require $y' = mx' + c$: coefficient of $x$, $1 + 3m = 3m + 4m^2$, so $m^2 = \frac14$, $m = \pm\frac12$; constant, $3c = 4mc + c$, so $c(2 - 4m) = 0$. For $m = \frac12$ every $c$ works; for $m = -\frac12$ only $c = 0$ (the line of invariant points). So $m = 0.5$.
:::

::: q mcq d2 id=ip-11 sec=5 kind=detail
The only invariant point of the transformation $M$ is the origin. What can you conclude about its invariant lines?
- [ ] It has none
- [x] Every invariant line passes through the origin
- [ ] Every invariant line is parallel to one of the axes
- [ ] It has infinitely many parallel invariant lines
--- explanation
This is the theorem in the lesson: if $\det(M - I) \neq 0$, an invariant line $\mathbf{p} + t\mathbf{v}$ must have $\mathbf{p}$ a multiple of $\mathbf{v}$, so it passes through $O$. It may still have invariant lines (for example $\begin{pmatrix} 4 & -1 \\ 2 & 1\end{pmatrix}$ has $y = x$ and $y = 2x$), they need not be parallel to axes, and families of parallel invariant lines need a line of invariant points.
:::

::: q numeric d1 id=ip-12 sec=4 kind=detail answer=2 tol=0
How many invariant lines through the origin does $\begin{pmatrix} 2 & 0 \\ 0 & 3\end{pmatrix}$ have?
--- explanation
The gradient condition is $0m^2 + (2 - 3)m - 0 = 0$, so $m = 0$ (the $x$-axis), and since $b = 0$ the $y$-axis is invariant too. Two lines. Forgetting the vertical line gives the wrong answer 1.
:::

::: q mcq d1 id=ip-13 sec=6 kind=detail
For the stretch $\begin{pmatrix} 4 & 0 \\ 0 & 1\end{pmatrix}$, which describes the invariant lines?
- [ ] The $x$-axis is a line of invariant points, and every vertical line is invariant
- [x] The $y$-axis is a line of invariant points, and every horizontal line is invariant
- [ ] Only the two axes are invariant
- [ ] Every line through the origin is invariant
--- explanation
$(x, y) \to (4x, y)$: points with $x = 0$ do not move, and every point moves horizontally, so each line $y = c$ maps onto itself. The first option describes $\begin{pmatrix} 1 & 0 \\ 0 & 4\end{pmatrix}$. "Only the axes" is the two-way stretch with neither factor 1. Lines through $O$ such as $y = x$ go to $y = \frac14x$.
:::

::: q mcq d2 id=ip-14 sec=6
Which transformation has the origin as its only invariant point but **every** line through the origin as an invariant line?
- [ ] Rotation through $90°$ about the origin
- [x] Rotation through $180°$ about the origin
- [ ] Reflection in the $x$-axis
- [ ] The shear $\begin{pmatrix} 1 & 2 \\ 0 & 1\end{pmatrix}$
--- explanation
The half turn sends $\mathbf{x}$ to $-\mathbf{x}$: only $O$ is fixed, and each line through $O$ is flipped onto itself. The quarter turn has no invariant lines. The reflection fixes a whole line (the $x$-axis). The shear fixes the $x$-axis and its only invariant lines are horizontal.
:::

::: q mcq d2 id=ip-15 sec=6 kind=detail
What are the invariant lines of the shear $\begin{pmatrix} 1 & 0 \\ -1 & 1\end{pmatrix}$?
- [ ] Every horizontal line $y = c$
- [x] Every vertical line $x = c$, with the $y$-axis a line of invariant points
- [ ] Only the $y$-axis
- [ ] The lines $y = x$ and $y = -x$
--- explanation
$(x, y) \to (x, y - x)$: every point moves vertically, so each line $x = c$ slides along itself, and points with $x = 0$ do not move. This shear has the $y$-axis invariant, so its invariant lines are parallel to the $y$-axis, not horizontal. The gradient method finds no line $y = mx + c$, which is why the vertical check matters here.
:::

::: q numeric d2 id=ip-16 sec=6 answer=-0.5 tol=0.001
$T$ is the reflection in the line $y = 2x$. Apart from the mirror itself, all invariant lines of $T$ are parallel. Find their gradient.
--- explanation
The invariant lines of a reflection other than the mirror are the lines perpendicular to it. The perpendicular gradient is $-\frac12$. With the matrix $\frac15\begin{pmatrix} -3 & 4 \\ 4 & 3\end{pmatrix}$, the gradient condition $4m^2 - 6m - 4 = 0$ gives $m = 2$ or $m = -\frac12$, confirming it.
:::

::: q mcq d1 id=ip-17 sec=7 kind=detail
In three dimensions, what are the invariant points of the rotation through $60°$ about the $z$-axis?
- [ ] Only the origin
- [ ] The plane $z = 0$
- [x] The $z$-axis
- [ ] Every point
--- explanation
Points on the axis of rotation do not move, and any point off the axis turns through $60°$ about it. The plane $z = 0$ is turned within itself (it is an invariant plane, not a plane of invariant points). Only the origin would be the answer for a 2-D rotation.
:::

::: q numeric d2 id=ip-18 sec=7 answer=-2 tol=0
The transformation with matrix $\begin{pmatrix} 2 & 1 & 0 \\ 1 & 2 & 0 \\ 0 & 0 & 3\end{pmatrix}$ has a line of invariant points through the origin. The point $(2, y, z)$ lies on it. Find $y$.
--- explanation
$(M - I)\mathbf{x} = \mathbf{0}$ gives $x + y = 0$ and $2z = 0$, so the line is $t(1, -1, 0)$. With $x = 2$: $y = -2$, $z = 0$. Check: $M(2, -2, 0) = (4 - 2, 2 - 4, 0) = (2, -2, 0)$.
:::

::: q mcq d2 id=ip-19 sec=8
The line through the origin in direction $\mathbf{v}$ is an invariant line of $M$, with $M\mathbf{v} = \lambda\mathbf{v}$. What does $\lambda = -1$ tell you?
- [ ] The line is a line of invariant points
- [x] Each point on the line is mapped to the point the same distance from $O$ on the opposite side
- [ ] The line is collapsed to the origin
- [ ] The transformation must be a rotation
--- explanation
$M(t\mathbf{v}) = -t\mathbf{v}$: points flip through $O$ along the line, as on the line perpendicular to a mirror. $\lambda = 1$ would give a line of invariant points and $\lambda = 0$ a collapse to $O$. A reflection has such a line, so $M$ need not be a rotation (and a rotation other than the half turn has no invariant lines at all).
:::

::: q numeric d2 id=ip-20 sec=8 answer=2 tol=0
For $M = \begin{pmatrix} 4 & -1 \\ 2 & 1\end{pmatrix}$, the line $y = 2x$ is invariant. Every point on it is multiplied by a factor $\lambda$. Find $\lambda$.
--- explanation
$M\begin{pmatrix} 1 \\ 2\end{pmatrix} = \begin{pmatrix} 4 - 2 \\ 2 + 2\end{pmatrix} = \begin{pmatrix} 2 \\ 4\end{pmatrix} = 2\begin{pmatrix} 1 \\ 2\end{pmatrix}$, so $\lambda = 2$: an eigenvalue of $M$, a root of $\lambda^2 - 5\lambda + 6 = 0$.
:::

::: q mcq d2 id=ip-21 sec=9 kind=detail
You have found that a point $(x, mx + c)$ has image satisfying $y' - mx' - c = (2m^2 - 3m + 1)x + c(2m - 1)$. What is the correct next step to find the invariant lines?
- [ ] Set $x = 0$ and solve $c(2m - 1) = 0$ only
- [ ] Divide by $c$ to get $2m - 1 = 0$
- [x] Since this must be zero for all $x$, set both $2m^2 - 3m + 1 = 0$ and $c(2m - 1) = 0$
- [ ] Set $x = 1$ and solve the single equation that results
--- explanation
An identity in $x$ needs both the coefficient and the constant to vanish. Using only $x = 0$ or $x = 1$ gives one equation in two unknowns. Dividing by $c$ loses the solution $c = 0$, the line $y = x$ through the origin. Solving: $m = \frac12$ (any $c$) or $m = 1$ with $c = 0$.
:::

::: q written d2 id=ip-22 sec=5 marks=6
The transformation $T$ has matrix $M = \begin{pmatrix} 5 & -4 \\ 3 & -2\end{pmatrix}$.
(a) Show that $y = x$ is a line of invariant points of $T$.
(b) Find all the invariant lines of $T$.
--- markscheme
- M1: $M\begin{pmatrix} t \\ t\end{pmatrix} = \begin{pmatrix} 5t - 4t \\ 3t - 2t\end{pmatrix}$.
- A1: $= \begin{pmatrix} t \\ t\end{pmatrix}$, so every point on $y = x$ is fixed; conclusion stated.
- M1: image of $(x, mx + c)$ is $\left((5 - 4m)x - 4c,\; (3 - 2m)x - 2c\right)$ and sets $y' = mx' + c$ for all $x$.
- M1: equates coefficients: $3 - 2m = m(5 - 4m)$ and $-2c = -4mc + c$.
- A1: $4m^2 - 7m + 3 = 0$, so $m = 1$ or $m = \frac34$; and $c(4m - 3) = 0$.
- A1: invariant lines are $y = x$ and $y = \frac34x + c$ for all $c$; no vertical lines since $b \neq 0$.
--- model
(a) A general point of $y = x$ is $(t, t)$, and $M\begin{pmatrix} t \\ t\end{pmatrix} = \begin{pmatrix} t \\ t\end{pmatrix}$. Every point on $y = x$ is mapped to itself, so $y = x$ is a line of invariant points.

(b) The point $(x, mx + c)$ maps to $x' = 5x - 4mx - 4c$, $y' = 3x - 2mx - 2c$. For the line to be invariant, $y' = mx' + c$ for all $x$:
$$(3 - 2m)x - 2c = m(5 - 4m)x - 4mc + c.$$
Coefficients of $x$: $3 - 2m = 5m - 4m^2$, so $4m^2 - 7m + 3 = 0$, $(4m - 3)(m - 1) = 0$, $m = \frac34$ or $1$. Constants: $-2c = -4mc + c$, so $c(4m - 3) = 0$.

If $m = \frac34$, any $c$ works: every line $y = \frac34x + c$ is invariant. If $m = 1$, $c = 0$: the line $y = x$. Vertical lines: $(k, t) \to (5k - 4t, 3k - 2t)$, whose $x$-coordinate varies with $t$, so none is invariant. The invariant lines are $y = x$ (a line of invariant points) and $y = \frac34x + c$ for all real $c$.
--- explanation
Check: $(0, 1)$ is on $y = \frac34x + 1$ and maps to $(-4, -2)$; $\frac34(-4) + 1 = -2$.
:::

::: q written d3 id=ip-23 sec=5 marks=6
Let $M = \begin{pmatrix} 1 & 2 \\ 2 & -2\end{pmatrix}$.
(a) Show that the origin is the only invariant point of $M$.
(b) Find all the invariant lines of $M$, showing that none of them misses the origin.
(c) Show that the invariant lines are perpendicular.
--- markscheme
- B1: $\det(M - I) = 0 \times (-3) - 4 = -4 \neq 0$, so only $\mathbf{x} = \mathbf{0}$ solves $(M - I)\mathbf{x} = \mathbf{0}$.
- M1: image of $(x, mx + c)$ is $\left((1 + 2m)x + 2c,\; (2 - 2m)x - 2c\right)$, with $y' = mx' + c$ for all $x$.
- A1: coefficients give $2m^2 + 3m - 2 = 0$, so $m = \frac12$ or $m = -2$.
- A1: constants give $c(2m + 3) = 0$, and since $m \neq -\frac32$, $c = 0$.
- A1: invariant lines $y = \frac12x$ and $y = -2x$; $x = 0$ not invariant since $b \neq 0$.
- B1: product of gradients $\frac12 \times (-2) = -1$, so perpendicular.
--- model
(a) $M - I = \begin{pmatrix} 0 & 2 \\ 2 & -3\end{pmatrix}$ has determinant $-4 \neq 0$, so $(M - I)\mathbf{x} = \mathbf{0}$ has only the solution $\mathbf{x} = \mathbf{0}$.

(b) $(x, mx + c) \to \left((1 + 2m)x + 2c,\; (2 - 2m)x - 2c\right)$. Require, for all $x$, $(2 - 2m)x - 2c = m(1 + 2m)x + 2mc + c$. Coefficients: $2 - 2m = m + 2m^2$, so $2m^2 + 3m - 2 = 0$, $(2m - 1)(m + 2) = 0$, $m = \frac12$ or $m = -2$. Constants: $-2c = 2mc + c$, so $c(2m + 3) = 0$; neither root is $-\frac32$, so $c = 0$. The vertical line $x = k$: $(k, t) \to (k + 2t, 2k - 2t)$ varies in $x$, so it is not invariant. The invariant lines are $y = \frac12x$ and $y = -2x$, both through the origin, as the theorem predicts.

(c) $\frac12 \times (-2) = -1$, so the lines are perpendicular. (This happens because $M$ is symmetric.)
--- explanation
Points on $y = \frac12x$ are doubled ($M(2, 1) = (4, 2)$) and points on $y = -2x$ are multiplied by $-3$ ($M(1, -2) = (-3, 6)$), so neither is a line of invariant points.
:::

::: q written d3 id=ip-24 sec=4 marks=7
The matrix $M = \begin{pmatrix} 2 & 3 \\ 1 & k\end{pmatrix}$ has $y = x$ as an invariant line.
(a) Find $k$.
(b) Find the other invariant line through the origin, and show that it is a line of invariant points.
(c) Find all invariant lines of $M$.
--- markscheme
- M1: image of $(x, x)$ is $(5x, (1 + k)x)$ and requires $(1 + k)x = 5x$.
- A1: $k = 4$.
- M1: gradient condition $3m^2 + (2 - 4)m - 1 = 0$.
- A1: $m = -\frac13$ (other root), line $y = -\frac13x$.
- B1: $M\begin{pmatrix} 3 \\ -1\end{pmatrix} = \begin{pmatrix} 3 \\ -1\end{pmatrix}$, so it is a line of invariant points.
- M1: substitutes $(x, mx + c)$, requires $y' = mx' + c$ for all $x$ and equates coefficients, with the constants giving $c(1 - m) = 0$.
- A1: all lines $y = x + c$ are invariant, plus $y = -\frac13x$; no vertical lines.
--- model
(a) $M\begin{pmatrix} x \\ x\end{pmatrix} = \begin{pmatrix} 5x \\ (1 + k)x\end{pmatrix}$, which lies on $y = x$ for all $x$ only if $1 + k = 5$, so $k = 4$.

(b) With $M = \begin{pmatrix} 2 & 3 \\ 1 & 4\end{pmatrix}$, the gradient condition $bm^2 + (a - d)m - c = 0$ is $3m^2 - 2m - 1 = 0$, $(3m + 1)(m - 1) = 0$, so the other line is $y = -\frac13x$. A general point is $(3t, -t)$, and $M\begin{pmatrix} 3t \\ -t\end{pmatrix} = \begin{pmatrix} 6t - 3t \\ 3t - 4t\end{pmatrix} = \begin{pmatrix} 3t \\ -t\end{pmatrix}$: every point is fixed, so $y = -\frac13x$ is a line of invariant points.

(c) $(x, mx + c) \to \left((2 + 3m)x + 3c,\; (1 + 4m)x + 4c\right)$. For all $x$: $(1 + 4m)x + 4c = m(2 + 3m)x + 3mc + c$. Coefficients: $3m^2 - 2m - 1 = 0$, so $m = 1$ or $m = -\frac13$. Constants: $3c = 3mc$, so $c(1 - m) = 0$. For $m = 1$, any $c$: every line $y = x + c$ is invariant. For $m = -\frac13$, $c = 0$. Vertical lines fail since $b = 3 \neq 0$. The invariant lines are $y = x + c$ for all real $c$, and $y = -\frac13x$ (a line of invariant points).
--- explanation
Points on each line $y = x + c$ are stretched by factor 5 away from the point where that line meets $y = -\frac13x$. Check: $(0, 1) \to (3, 4)$, and $4 = 3 + 1$.
:::

::: q written d2 id=ip-25 sec=6 marks=4
$S$ is the reflection in the line $\ell$: $y = x\tan\theta$, with matrix $\begin{pmatrix} \cos2\theta & \sin2\theta \\ \sin2\theta & -\cos2\theta\end{pmatrix}$, and $\mathbf{n} = \begin{pmatrix} -\sin\theta \\ \cos\theta\end{pmatrix}$ is perpendicular to $\ell$.
(a) Show that $S\mathbf{n} = -\mathbf{n}$.
(b) Hence show that every line perpendicular to $\ell$ is an invariant line of $S$.
--- markscheme
- M1: first entry $-\cos2\theta\sin\theta + \sin2\theta\cos\theta$ simplified using double angle or compound angle formulae.
- A1: $S\mathbf{n} = \begin{pmatrix} \sin\theta \\ -\cos\theta\end{pmatrix} = -\mathbf{n}$.
- M1: writes a line perpendicular to $\ell$ as $\mathbf{p} + t\mathbf{n}$ with $\mathbf{p}$ on $\ell$, and uses $S\mathbf{p} = \mathbf{p}$.
- A1: $S(\mathbf{p} + t\mathbf{n}) = \mathbf{p} - t\mathbf{n}$, which is on the same line; conclusion stated.
--- model
(a) First entry: $-\cos2\theta\sin\theta + \sin2\theta\cos\theta = \sin(2\theta - \theta) = \sin\theta$. Second entry: $-\sin2\theta\sin\theta - \cos2\theta\cos\theta = -\cos(2\theta - \theta) = -\cos\theta$. So $S\mathbf{n} = \begin{pmatrix} \sin\theta \\ -\cos\theta\end{pmatrix} = -\mathbf{n}$.

(b) Any line perpendicular to $\ell$ meets $\ell$ at some point $\mathbf{p}$, and can be written $\mathbf{r} = \mathbf{p} + t\mathbf{n}$. Since $\mathbf{p}$ is on the mirror, $S\mathbf{p} = \mathbf{p}$. By linearity, $S(\mathbf{p} + t\mathbf{n}) = S\mathbf{p} + tS\mathbf{n} = \mathbf{p} - t\mathbf{n}$, the point of the same line with parameter $-t$. So every image lies on the line, and the line is invariant (but not a line of invariant points, since only $t = 0$ is fixed).
--- explanation
This is the algebraic version of "a reflection flips each perpendicular line end to end about the point where it crosses the mirror".
:::
