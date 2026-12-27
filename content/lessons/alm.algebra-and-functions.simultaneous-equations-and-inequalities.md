---
id: alm.algebra-and-functions.simultaneous-equations-and-inequalities
title: Simultaneous equations and inequalities
version: 2
updated: 2026-12-27
minutes: 130
---
# Objectives
- Solve a pair of linear simultaneous equations in two unknowns by elimination and by substitution, and explain graphically why there can be one solution, no solution or infinitely many.
- Solve simultaneous equations where one equation is linear and the other is quadratic (including circles and products such as $xy$), pairing the solutions correctly.
- Interpret the solutions of simultaneous equations as the points where two graphs meet, and use the discriminant to count intersections and to find tangents.
- Solve linear inequalities, including those with brackets and fractions, and justify every step, especially reversing the sign.
- Solve quadratic inequalities by finding critical values and sketching, and state the solution with correct use of "and", "or" and set notation.
- Solve inequalities with the unknown in a denominator by multiplying through by a square.
- Represent linear and quadratic inequalities such as $y > x + 1$ and $y \le ax^2 + bx + c$ as regions of the plane, with dashed or solid boundaries, and describe a given region by inequalities.

# Prerequisites
- Solving linear equations, rearranging formulae, and plotting straight lines $y = mx + c$ (GCSE).
- Factorising quadratics, the quadratic formula and the discriminant $b^2 - 4ac$ (the lesson on quadratics and the discriminant).
- Completing the square, and sketching a parabola from its roots and the sign of the $x^2$ coefficient.
- The equation of a circle centred at the origin, $x^2 + y^2 = r^2$ (met at GCSE; the full circle lesson comes later).

# Why simultaneous equations and inequalities matter
Two quite different-looking skills share this lesson because they rest on the same picture: **two graphs on one set of axes**. Simultaneous equations ask where two graphs **meet**. Inequalities ask where one graph is **above or below** another, or above or below the $x$-axis. Once you see both questions in the graph, the algebra stops being a list of tricks and becomes a description of what you can see.

Here is where they turn up in the course.

- **Coordinate geometry.** Where does a line cross a circle? Is a line a tangent? Where do two lines meet? Every one of these is a pair of simultaneous equations.
- **The discriminant problems from the quadratics lesson.** "Find the set of values of $k$ for which the line meets the curve at two points" ends with a quadratic inequality in $k$. Without this lesson you cannot finish those questions.
- **Calculus.** Finding where a curve is increasing means solving $f'(x) > 0$, which for a cubic is a quadratic inequality. Finding the area between a line and a curve starts by solving them simultaneously to find the limits.
- **Mechanics and statistics.** Two forces resolved in two directions give two linear simultaneous equations. A probability distribution with two unknown parameters and two conditions does the same. "For what times is the particle above 10 m?" is a quadratic inequality.
- **Proof.** Many proofs of inequalities, such as the AM-GM inequality, reduce to "a square is non-negative", and the rules for manipulating inequalities are exactly what you use to move from one line to the next.

**How it is examined.** All of this is AS content on AQA, Edexcel and OCR, so it can appear on any paper of the full A level as part of a longer question. Typical items: solve one linear and one quadratic simultaneously (5 to 7 marks); find the set of values of $x$ satisfying an inequality, often two at once (3 to 5 marks); find the range of $k$ for which a line meets a curve (5 to 6 marks); shade or describe a region defined by inequalities (3 to 4 marks). The words "Use algebra", "solutions relying on calculator technology are not acceptable" (Edexcel) and "In this question you must show detailed reasoning" (OCR) mean your calculator's equation solver can check, but cannot replace, the working.

Pause and predict: a straight line and a circle are drawn on the same axes. How many points can they have in common? Think about the pictures before reading on; the answer (0, 1 or 2) is the discriminant in disguise.

# Linear simultaneous equations
**What a solution is.** A pair of equations such as
$$3x + 2y = 16, \qquad 5x - 3y = 14$$
is called **simultaneous** because we want values of $x$ and $y$ that make **both** true at the same time. Each equation on its own has infinitely many solutions: every point on its straight-line graph. The simultaneous solution is the point that lies on **both** lines, their intersection.

**Method 1: elimination.** Multiply the equations by constants so that one unknown has the same coefficient (up to sign) in both, then add or subtract to remove it.

To eliminate $y$, multiply the first equation by 3 and the second by 2:
$$9x + 6y = 48, \qquad 10x - 6y = 28.$$
The $y$ terms now have opposite signs, so **add**:
$$19x = 76 \;\Rightarrow\; x = 4.$$
Substitute into the first equation: $12 + 2y = 16$, so $y = 2$. **Check in the other equation**: $5(4) - 3(2) = 20 - 6 = 14$. Correct. The solution is $x = 4$, $y = 2$, the point $(4, 2)$.

The rule for adding or subtracting: if the matched terms have the **same sign**, subtract; if they have **opposite signs**, add. A good habit that avoids the decision altogether is to make the coefficients exact opposites and always add.

**Why elimination is allowed.** If two equations are both true, then adding them gives another true equation (equals added to equals are equal), and multiplying one by a non-zero constant gives an equivalent equation. So every solution of the original pair is a solution of $19x = 76$. Conversely, $x = 4$ together with either original equation recovers the pair, so no solutions are gained or lost. The multiplier must be **non-zero**: multiplying an equation by 0 destroys its information.

**Method 2: substitution.** Make one unknown the subject of one equation and substitute it into the other. This is the better method when one equation already has a variable on its own, for example
$$y = 2x - 1, \qquad 3x + 4y = 18.$$
Substituting, $3x + 4(2x - 1) = 18$, so $11x - 4 = 18$, $x = 2$, and $y = 2(2) - 1 = 3$.

Substitution is the method that generalises: it is the **only** standard method when one of the equations is quadratic, as the next section shows. So practise it even on linear pairs.

::: viz steps | Elimination for $4x - 3y = 1$ and $2x + 5y = 33$, one step at a time. Before each click, predict the next line. Notice that the check at the end uses the equation you did not substitute into.
**Match a coefficient.** Multiply the second equation by 2 so that both $x$ coefficients are 4:
$$4x - 3y = 1, \qquad 4x + 10y = 66.$$
--- step
**Subtract** (the $x$ terms have the same sign). Second minus first:
$$13y = 65.$$
Take care with $10y - (-3y) = 13y$.
--- step
**Solve**: $y = 5$.
--- step
**Back-substitute** into $4x - 3y = 1$: $4x - 15 = 1$, so $x = 4$.
--- step
**Check** in $2x + 5y = 33$: $8 + 25 = 33$. Correct. The lines meet at $(4, 5)$.
:::

**One, none or infinitely many: the geometry.** Two straight lines in the plane do one of three things.

1. They **cross** at exactly one point: one solution. This happens whenever their gradients differ.
2. They are **parallel and distinct**: no solution. The equations are called **inconsistent**. Example: $2x + y = 5$ and $4x + 2y = 7$. Doubling the first gives $4x + 2y = 10$, which contradicts $4x + 2y = 7$. Elimination produces the impossible statement $0 = 3$.
3. They are **the same line**: infinitely many solutions. Example: $2x + y = 5$ and $4x + 2y = 10$. Elimination produces $0 = 0$, which is true but tells you nothing new, because the second equation is just the first doubled.

**The same idea algebraically.** For $a_1x + b_1y = c_1$ and $a_2x + b_2y = c_2$, eliminating $y$ (multiply by $b_2$ and $b_1$ and subtract) gives
$$(a_1b_2 - a_2b_1)\,x = c_1b_2 - c_2b_1.$$
If $a_1b_2 - a_2b_1 \ne 0$ you can divide and there is exactly one solution. If $a_1b_2 - a_2b_1 = 0$ the lines have the same gradient, and there is either no solution or infinitely many, depending on whether the right-hand side is also zero. The number $a_1b_2 - a_2b_1$ is the **determinant** of the coefficients, which you will meet again with matrices in Further Mathematics.

::: viz plot x=-6:6 y=-6:8 | Two lines $y = m_1x + c_1$ and $y = m_2x + c_2$. Start with the default values and find the intersection: it is the solution of the pair. Now drag m2 until it equals m1: the lines become parallel and the solution disappears (inconsistent equations). Finally make c2 equal to c1 as well: the lines lie on top of each other and every point is a solution.
y = m1*x + c1
y2 = m2*x + c2
param m1 = 1 [-3, 3]
param c1 = 1 [-5, 5]
param m2 = -0.5 [-3, 3]
param c2 = 4 [-5, 5]
:::

**A worked numerical view.** Tabulate both lines from the substitution example for $x = 0, 1, 2, 3$. The line $y = 2x - 1$ gives $-1, 1, 3, 5$. The line $3x + 4y = 18$, that is $y = \tfrac{18 - 3x}{4}$, gives $4.5, 3.75, 3, 2.25$. The two rows agree at $x = 2$, where both are 3. A table is a slow method, but it shows exactly what "simultaneous" means: the same $x$ giving the same $y$ in both.

Pause and predict: for which value of $k$ do $kx + 2y = 5$ and $3x + y = 1$ have no solution? (The lines are parallel when $k \times 1 - 3 \times 2 = 0$, that is $k = 6$; then $6x + 2y = 5$ and $6x + 2y = 2$ contradict each other.)

# One linear and one quadratic equation
**The method.** When one equation is linear and the other contains squares or a product of the unknowns, elimination by adding multiples rarely works. Use **substitution**, always from the **linear** equation into the quadratic one:

1. Rearrange the linear equation to make $x$ or $y$ the subject, choosing the one that avoids fractions if you can.
2. Substitute into the quadratic equation and simplify to the form $ax^2 + bx + c = 0$ (or the same in $y$).
3. Solve the quadratic.
4. Substitute **each** value back into the **linear** equation to find the partner value.
5. Write the solutions as pairs, and check one pair in the quadratic equation.

**Example: a line and a circle.** Solve $x + y = 5$ and $x^2 + y^2 = 13$.

From the linear equation, $y = 5 - x$. Substituting,
$$x^2 + (5 - x)^2 = 13 \;\Rightarrow\; x^2 + 25 - 10x + x^2 = 13 \;\Rightarrow\; 2x^2 - 10x + 12 = 0 \;\Rightarrow\; x^2 - 5x + 6 = 0.$$
So $(x - 2)(x - 3) = 0$, giving $x = 2$ or $x = 3$. The linear equation gives the partners: $x = 2$, $y = 3$ and $x = 3$, $y = 2$. The line crosses the circle at $(2, 3)$ and $(3, 2)$. Check: $4 + 9 = 13$.

**Why back-substitute into the linear equation?** Because the quadratic equation does not pair the values uniquely. From $x^2 + y^2 = 13$ alone, $x = 2$ allows $y = 3$ **or** $y = -3$, but $(2, -3)$ is not on the line $x + y = 5$. Substituting into the linear equation gives exactly one $y$ for each $x$, and so exactly the right pairs. Students who substitute into the quadratic often list four "solutions", two of which are wrong, and lose the final accuracy mark.

**Example: fractions appear.** Solve $y = x + 1$ and $x^2 + 3xy = 10$. Substituting,
$$x^2 + 3x(x + 1) = 10 \;\Rightarrow\; 4x^2 + 3x - 10 = 0 \;\Rightarrow\; (4x - 5)(x + 2) = 0.$$
So $x = \tfrac54$ or $x = -2$, and then $y = \tfrac94$ or $y = -1$. The solutions are $\left(\tfrac54, \tfrac94\right)$ and $(-2, -1)$. The discriminant was $9 + 160 = 169 = 13^2$, a perfect square, which is why it factorised.

**Choosing which variable to substitute.** For $x - 2y = 1$ and $x^2 + 4y^2 = 25$, making $x$ the subject gives $x = 1 + 2y$ with no fractions, whereas $y = \tfrac{x - 1}{2}$ would introduce quarters when squared. Both are correct; one is kinder. Worked example 2 finishes this pair.

**Why there are at most two solutions.** After substitution you have a quadratic in one unknown, which has at most two real roots, and each root gives exactly one partner from the linear equation. So a line meets a parabola, a circle, an ellipse or the curve $xy = c$ in at most two points. This is a genuine theorem, and its proof is the five steps above.

**Products of the unknowns.** Equations such as $xy = 6$ are quadratic too (the term $xy$ has degree 2). Solve $x + y = 5$, $xy = 6$: substituting $y = 5 - x$ gives $x(5 - x) = 6$, so $x^2 - 5x + 6 = 0$ and $x = 2$ or $3$, with partners $3$ and $2$. Notice the answer is symmetric, as it must be, because swapping $x$ and $y$ does not change either equation.

**When the quadratic has no real roots.** Then the line and curve do not meet, and the system has no real solutions. Example: $2x + y = 1$ and $x^2 - y^2 = 3$. Substituting $y = 1 - 2x$:
$$x^2 - (1 - 4x + 4x^2) = 3 \;\Rightarrow\; -3x^2 + 4x - 4 = 0 \;\Rightarrow\; 3x^2 - 4x + 4 = 0,$$
with discriminant $16 - 48 = -32 < 0$. No real solutions: the line misses the curve.

::: viz plot x=-6:6 y=-6:6 | The circle $x^2 + y^2 = 13$ is drawn as two halves, $y = \pm\sqrt{13 - x^2}$, with the line $y = mx + c$. Start at $m = -1$, $c = 5$ and confirm the two crossing points $(2, 3)$ and $(3, 2)$. Now increase c slowly: the two points slide together and merge when the line just touches the circle, at about $c = 5.10$ (exactly $\sqrt{26}$), then vanish. Try other gradients: a line can never cross a circle more than twice.
y = sqrt(13 - x^2)
y2 = -sqrt(13 - x^2)
y3 = m*x + c
param m = -1 [-3, 3]
param c = 5 [-8, 8]
:::

Pause and predict: solve $y = x + 1$ and $x^2 + y^2 = 25$. (Substituting gives $2x^2 + 2x - 24 = 0$, so $x^2 + x - 12 = 0$, $x = 3$ or $-4$, and the points are $(3, 4)$ and $(-4, -3)$.)

# Intersections, tangents and the discriminant
**The big idea.** Solving $f(x) = g(x)$ is the same as finding the $x$-coordinates where the graphs $y = f(x)$ and $y = g(x)$ meet. So:

- the **number of real solutions** of an equation equals the **number of intersection points** of the two graphs;
- after you substitute a line into a curve and reach a quadratic, the **discriminant** of that quadratic counts the intersections: positive means two, zero means one (the line is a **tangent**), negative means none.

This links the previous section to the quadratics lesson, and it is behind the most common 5 to 6 mark question in the topic.

**Example: tangent to a circle.** For which values of $k$ is $y = x + k$ a tangent to $x^2 + y^2 = 8$? Substituting,
$$x^2 + (x + k)^2 = 8 \;\Rightarrow\; 2x^2 + 2kx + (k^2 - 8) = 0.$$
Tangency means a repeated root, so the discriminant is zero:
$$(2k)^2 - 4(2)(k^2 - 8) = 0 \;\Rightarrow\; 4k^2 - 8k^2 + 64 = 0 \;\Rightarrow\; k^2 = 16 \;\Rightarrow\; k = \pm 4.$$
Geometrically, there are two tangents with gradient 1, one on each side of the circle. With $k = 4$ the quadratic is $2x^2 + 8x + 8 = 2(x + 2)^2$, so the point of contact is $(-2, 2)$, and $4 + 4 = 8$ confirms it is on the circle.

**Example: counting intersections with a parameter.** For which values of $k$ does the line $y = kx + 1$ meet the curve $y = x^2 + 3x + 5$ at two distinct points? Substituting,
$$x^2 + 3x + 5 = kx + 1 \;\Rightarrow\; x^2 + (3 - k)x + 4 = 0.$$
Two distinct points need a positive discriminant: $(3 - k)^2 - 16 > 0$. This is a **quadratic inequality in $k$**, and the sections below show how to solve it. (The answer is $k < -1$ or $k > 7$; worked example 5 sets it out in full.)

**Example: a single point of contact.** The line $y = 3x - 2$ and the curve $y = x^2 + x - 1$: substituting gives $x^2 - 2x + 1 = 0$, that is $(x - 1)^2 = 0$. One repeated root, so the line touches the curve at exactly one point, $(1, 1)$, and it is a tangent there.

**A warning about "one point".** For a line and a parabola, one point of intersection does not always mean tangency. A **vertical** line $x = c$ meets $y = x^2$ exactly once, but crosses it. This case never arises from the substitution method, because a vertical line cannot be written as $y = mx + c$. For a line and a circle, one common point always means tangency.

::: viz plot x=-6:4 y=-4:12 | The curve $y = x^2 + 3x + 5$ and the line $y = kx + 1$, which always passes through $(0, 1)$. Drag k from 7 downwards. Just above $k = 7$ the line crosses the curve twice; at exactly $k = 7$ it touches; between $k = -1$ and $k = 7$ it misses the curve entirely; at $k = -1$ it touches again on the left; below $-1$ it crosses twice. This is the picture behind the answer $k < -1$ or $k > 7$.
y = x^2 + 3*x + 5
y2 = k*x + 1
param k = 8 [-4, 10]
:::

**Solving equations graphically.** The same principle lets you count solutions of an equation you cannot solve exactly. How many real solutions does $x^2 - 4 = \tfrac{1}{x}$ have? Sketch $y = x^2 - 4$ and $y = \tfrac1x$: the reciprocal curve meets the parabola once for $x > 0$ (near $x \approx 2.1$) and twice for $x < 0$, so there are three solutions. You will use this "two-graph" method again with exponentials and trigonometry.

Pause and predict: how many points do $y = 2x + 1$ and $y = x^2 + 4x + 3$ have in common? (Substituting gives $x^2 + 2x + 2 = 0$, with discriminant $4 - 8 = -4 < 0$: none.)

# Linear inequalities
**What an inequality is.** An inequality such as $3x - 7 < 5$ is a condition, and its **solution set** is the set of all real $x$ that satisfy it, usually an interval. The four symbols are $<$ (less than), $\le$ (less than or equal to), $>$ and $\ge$. The difference between strict ($<$, $>$) and inclusive ($\le$, $\ge$) matters: it decides whether the endpoint is in the set.

**The rules, and why they hold.** You solve a linear inequality like an equation, with one crucial exception. For real numbers $a$, $b$, $c$:

1. **Adding or subtracting** the same number keeps the inequality: if $a < b$ then $a + c < b + c$. *Reason:* $(b + c) - (a + c) = b - a > 0$.
2. **Multiplying or dividing by a positive** number keeps it: if $a < b$ and $c > 0$ then $ac < bc$. *Reason:* $bc - ac = (b - a)c$, a product of two positives, so positive.
3. **Multiplying or dividing by a negative** number **reverses** it: if $a < b$ and $c < 0$ then $ac > bc$. *Reason:* $bc - ac = (b - a)c$ is now positive times negative, so negative, which means $bc < ac$.

The third rule is the one that costs marks. A numerical check makes it obvious: $2 < 5$, but multiplying by $-1$ gives $-2$ and $-5$, and $-2 > -5$. Multiplying by a negative reflects the number line about 0, which reverses the order of every pair of points.

**Example.** Solve $5 - 3x > 11$. Subtract 5: $-3x > 6$. Divide by $-3$ and reverse: $x < -2$. Many teachers prefer to avoid dividing by a negative altogether by moving the $x$ term to the side where it is positive: $5 - 11 > 3x$, so $-6 > 3x$, so $-2 > x$, which is the same statement, $x < -2$.

**Brackets.** Solve $3(x - 2) < x + 7$. Expand: $3x - 6 < x + 7$. Subtract $x$ and add 6: $2x < 13$. So $x < \tfrac{13}{2}$.

**Fractions.** Multiply through by the lowest common denominator, which is **positive**, so the sign is kept. Solve
$$\frac{x + 1}{3} - \frac{2x - 1}{4} > 1.$$
Multiply every term by 12: $4(x + 1) - 3(2x - 1) > 12$. Expand carefully, especially the minus sign in front of the second bracket: $4x + 4 - 6x + 3 > 12$, so $-2x + 7 > 12$, $-2x > 5$, and dividing by $-2$ (reverse!) gives $x < -\tfrac52$.

**Other operations that can reverse an inequality.** It is not only multiplication by a negative.

- **Taking reciprocals** of two numbers with the **same sign** reverses the order: $2 < 5$ but $\tfrac12 > \tfrac15$. If the numbers have opposite signs, there is no simple rule, so avoid taking reciprocals of inequalities.
- **Squaring** is safe only when both sides are non-negative: $-3 < 2$ but $9 > 4$.
- **Multiplying by an expression** whose sign you do not know, such as $x$, is not allowed, because you do not know whether to reverse. This is the root of the method in the section on fractions with unknown denominators.

**Double inequalities.** $-1 \le 2x + 3 < 9$ means both $-1 \le 2x + 3$ and $2x + 3 < 9$. Apply the same operation to all three parts: subtract 3 to get $-4 \le 2x < 6$, then divide by 2 to get $-2 \le x < 3$. If you divide all three parts by a negative, reverse both signs.

::: viz numberline from=-6 to=6 int=no x=0 | Condition A is $5 - 3x > 11$ and condition B is the claimed answer $x < -2$. Drag x along the whole line and watch A and B switch on and off together, which confirms they describe the same set. Now stop exactly at $x = -2$: both are false, because the inequality is strict, so the endpoint is drawn as an open circle.
A: 5 - 3*x > 11
B: x < -2
:::

**Representing solutions.** On a number line, a filled circle marks an included endpoint ($\le$, $\ge$) and an open circle an excluded one ($<$, $>$). In interval notation, $[-2, 3)$ means $-2 \le x < 3$. In set notation, $\{x : -2 \le x < 3\}$, read "the set of $x$ such that $-2 \le x < 3$". All three boards accept set notation and Edexcel often asks for it explicitly.

Pause and predict: what is the largest integer satisfying $\tfrac{x + 1}{3} - \tfrac{2x - 1}{4} > 1$? (The solution is $x < -2.5$, so the largest integer is $-3$, not $-2$.)

# Quadratic inequalities
**The method that always works.** To solve a quadratic inequality such as $x^2 - 3x - 10 > 0$:

1. Rearrange so that one side is **zero**.
2. Find the **critical values** by solving the equation $x^2 - 3x - 10 = 0$: here $(x - 5)(x + 2) = 0$, so $x = -2$ and $x = 5$.
3. **Sketch** $y = x^2 - 3x - 10$: a U shape crossing the $x$-axis at $-2$ and $5$.
4. **Read off** the part of the graph that satisfies the inequality. "$> 0$" means **above** the axis, which for a U shape is **outside** the roots.
5. **Write the answer** with the right connective: $x < -2$ **or** $x > 5$.

The sketch is not decoration. It is the reason the answer is right, and examiners give a mark for it or for an equivalent sign argument.

**Why the sign changes only at the roots.** Write the quadratic as $(x - 5)(x + 2)$. For $x > 5$ both factors are positive, so the product is positive. For $-2 < x < 5$ the first factor is negative and the second positive, so the product is negative. For $x < -2$ both are negative, and the product is positive. So the sign is $+, -, +$ across the three intervals. This **sign table** is a second, fully algebraic proof of what the sketch shows, and it works for any product of linear factors, including cubics in the next lesson.

| Interval | $x - 5$ | $x + 2$ | $(x - 5)(x + 2)$ |
|---|---|---|---|
| $x < -2$ | $-$ | $-$ | $+$ |
| $-2 < x < 5$ | $-$ | $+$ | $-$ |
| $x > 5$ | $+$ | $+$ | $+$ |

**Inside or outside: the rule of thumb.** For a quadratic with a **positive** $x^2$ coefficient and two distinct roots $\alpha < \beta$:

- $\text{quadratic} < 0$ (or $\le 0$) gives the **inside** region, $\alpha < x < \beta$, a single interval, written with "and" or as a double inequality;
- $\text{quadratic} > 0$ (or $\ge 0$) gives the **outside** region, $x < \alpha$ or $x > \beta$, two separate pieces, written with "or".

If the $x^2$ coefficient is **negative**, either multiply the whole inequality by $-1$ (reversing it) to make it positive first, or sketch an ∩ shape and read off directly. Example: $12 + x - x^2 > 0$. Multiply by $-1$: $x^2 - x - 12 < 0$, so $(x - 4)(x + 3) < 0$, and the answer is the inside region $-3 < x < 4$.

::: viz plot x=-5:7 y=-14:10 | The curve $y = (x - p)(x - q)$ with roots $p$ and $q$. Set $p = -2$ and $q = 5$ to get $x^2 - 3x - 10$. The part of the curve below the x-axis lies between the roots, which is the solution of "$< 0$"; the two arms above the axis are the solution of "$> 0$". Move p and q and check that the rule "less than zero means inside, greater than zero means outside" survives every change. Then make p equal q and notice what "$< 0$" becomes: no solutions at all.
y = (x - p)*(x - q)
param p = -2 [-4, 6]
param q = 5 [-4, 6]
:::

**The classic error: square roots.** Solve $x^2 < 9$. Writing "$x < \pm 3$" is meaningless and loses the mark. Rearranged, $x^2 - 9 < 0$, so $(x - 3)(x + 3) < 0$, and the inside region gives $-3 < x < 3$. Similarly $x^2 \ge 9$ gives $x \le -3$ or $x \ge 3$. A neat way to remember it: $x^2 < 9$ means $|x| < 3$, "within 3 of zero".

**Never divide by $x$.** Solve $x^2 > 4x$. Dividing by $x$ would give $x > 4$, losing the negative solutions and dividing by something that might be negative or zero. Instead $x^2 - 4x > 0$, so $x(x - 4) > 0$, and the outside region is $x < 0$ or $x > 4$. Check $x = -1$: $1 > -4$, true, confirming that negative $x$ belong to the set.

**Special cases.** If the quadratic has a repeated root or no real roots, the sketch still decides.

- $(x - 3)^2 > 0$ is true for every real $x$ **except** $x = 3$.
- $(x - 3)^2 \le 0$ is true **only** at $x = 3$.
- $x^2 + 2x + 5 > 0$: the discriminant is $4 - 20 < 0$ and the graph is a U shape, so it is entirely above the axis and the inequality holds for **all** real $x$. Completing the square, $(x + 1)^2 + 4 > 0$, proves it.
- $x^2 + 2x + 5 < 0$ has **no** solutions.

**A numerical cross-check.** Before writing a final answer, test one value in each region. For $2x^2 - 5x - 12 \le 0$, the critical values are $-\tfrac32$ and $4$ (from $(2x + 3)(x - 4)$). Test $x = 0$: $-12 \le 0$, true, so the inside region is right: $-\tfrac32 \le x \le 4$. Test $x = 5$: $50 - 25 - 12 = 13$, not $\le 0$, confirming that outside is excluded. The integers in the solution are $-1, 0, 1, 2, 3, 4$: six of them.

::: viz numberline from=-6 to=8 int=no x=0 | Condition A is $x^2 - 3x - 10 > 0$ and B is the answer "$x < -2$ or $x > 5$". Drag x through every region. A and B agree everywhere, including at the critical values $-2$ and $5$ where both are false because the inequality is strict. Change your mind about the answer: if you believed it were $-2 < x < 5$, where would the two conditions disagree?
A: x^2 - 3*x - 10 > 0
B: x < -2 or x > 5
:::

Pause and predict: solve $x^2 + 6x \le 0$. (Factorise: $x(x + 6) \le 0$; critical values $-6$ and $0$; inside region $-6 \le x \le 0$.)

# Combining inequalities and set notation
**Two conditions at once.** Questions often ask for the values of $x$ that satisfy **both** of two inequalities, for example both $3(x - 2) < x + 7$ and $x^2 - 3x - 10 > 0$. Solve each separately, draw both solution sets on one number line, and take the **overlap**.

- The linear inequality gives $x < 6.5$.
- The quadratic inequality gives $x < -2$ or $x > 5$.
- Overlap: everything below $-2$ is also below $6.5$, so $x < -2$ survives; the part above 5 survives only up to 6.5. The answer is $x < -2$ **or** $5 < x < 6.5$.

**"And" versus "or".** These words have precise meanings in mathematics (the TMUA logic lessons study them in depth).

- "$x > 5$ **and** $x < 6.5$" means both are true: the single interval $5 < x < 6.5$.
- "$x < -2$ **or** $x > 5$" means at least one is true: two separate pieces.
- Writing "$x < -2$ and $x > 5$" describes no numbers at all, because nothing is both below $-2$ and above 5. This is a common slip and it loses the final mark.
- Writing "$5 < x < -2$" is also wrong: it claims $5 < -2$.

**Set notation.** Edexcel in particular asks for answers "in set notation". The pieces you need:

- $\{x : x < -2\}$ is the set of all real $x$ less than $-2$;
- $\cup$ (**union**) means "or": $\{x : x < -2\} \cup \{x : x > 5\}$ is the solution of $x^2 - 3x - 10 > 0$;
- $\cap$ (**intersection**) means "and": $\{x : x > 5\} \cap \{x : x < 6.5\} = \{x : 5 < x < 6.5\}$;
- $\mathbb{R}$ is the set of all real numbers, and $\varnothing$ the empty set. The solution of $x^2 + 2x + 5 > 0$ is $\mathbb{R}$, and of $x^2 + 2x + 5 < 0$ is $\varnothing$.

So the answer to the "both" example above, in set notation, is
$$\{x : x < -2\} \cup \left\{x : 5 < x < \tfrac{13}{2}\right\}.$$
A common error is writing $\{x : x < -2\} \cap \{x : x > 5\}$ for the outside region, which is the empty set. Remember: two separate pieces are joined by $\cup$.

**Interval notation** is also accepted: $(-\infty, -2) \cup \left(5, \tfrac{13}{2}\right)$. Round brackets exclude an endpoint, square brackets include it, and infinity always gets a round bracket.

**Inequalities in $k$ from the discriminant.** This is where the quadratics lesson meets this one. From the previous section, $y = kx + 1$ meets $y = x^2 + 3x + 5$ twice when $(3 - k)^2 - 16 > 0$. Expand: $k^2 - 6k + 9 - 16 > 0$, so $k^2 - 6k - 7 > 0$, and $(k - 7)(k + 1) > 0$. Critical values $-1$ and $7$; "greater than zero" is the outside region: $k < -1$ or $k > 7$, or in set notation $\{k : k < -1\} \cup \{k : k > 7\}$.

Notice that the same method answers all three versions of the question: two points needs $\Delta > 0$ (outside here), a tangent needs $\Delta = 0$ (the critical values themselves, $k = -1$ or $k = 7$), and no intersection needs $\Delta < 0$ (inside, $-1 < k < 7$).

Pause and predict: write "$x \le -1$ or $x > 3$" in set notation. ($\{x : x \le -1\} \cup \{x : x > 3\}$.)

# Inequalities with the unknown in a denominator
**The problem.** Solve $\dfrac{3}{x} > 1$. The tempting step "multiply by $x$" gives $3 > x$, which claims that $x = -1$ is a solution. But $\tfrac{3}{-1} = -3$, which is not greater than 1. The error: multiplying by $x$ keeps the inequality only if $x > 0$, and we do not know the sign of $x$.

**The fix: multiply by a square.** For $x \ne 0$, $x^2 > 0$, so multiplying by $x^2$ is always safe and keeps the inequality:
$$\frac{3}{x} \times x^2 > 1 \times x^2 \;\Rightarrow\; 3x > x^2 \;\Rightarrow\; x^2 - 3x < 0 \;\Rightarrow\; x(x - 3) < 0.$$
Critical values 0 and 3, inside region: $0 < x < 3$. Notice that $x = 0$ is excluded anyway, because the original expression is undefined there.

**The general version.** To solve $\dfrac{f(x)}{g(x)} > c$, multiply by $g(x)^2$ (positive wherever the fraction is defined) and **do not expand everything**: collect onto one side and take out the common factor $g(x)$.

**Example.** Solve $\dfrac{2x - 1}{x + 2} > 1$, $x \ne -2$. Multiply by $(x + 2)^2$:
$$(2x - 1)(x + 2) > (x + 2)^2.$$
Move everything to the left and factor out $(x + 2)$:
$$(x + 2)\big[(2x - 1) - (x + 2)\big] > 0 \;\Rightarrow\; (x + 2)(x - 3) > 0.$$
Outside region: $x < -2$ or $x > 3$. Check $x = 0$ (not in the set): $\tfrac{-1}{2} > 1$ is false. Check $x = 4$: $\tfrac{7}{6} > 1$ is true. Check $x = -3$: $\tfrac{-7}{-1} = 7 > 1$ is true. All consistent.

**A second way: rearrange to "fraction compared with zero".** Subtract 1 and combine:
$$\frac{2x - 1}{x + 2} - 1 = \frac{2x - 1 - (x + 2)}{x + 2} = \frac{x - 3}{x + 2} > 0.$$
A fraction is positive exactly when its numerator and denominator have the **same sign**, which is the same sign-table reasoning as for $(x - 3)(x + 2) > 0$. Both methods give $x < -2$ or $x > 3$; the critical values are where the numerator is zero ($x = 3$) and where the denominator is zero ($x = -2$, always excluded, even for $\ge$).

**How often is this examined?** All three specifications say "inequalities with brackets and fractions". At AS the fractions are usually numerical coefficients, as in the linear section. Unknown denominators appear in harder A-level questions and regularly in TMUA, MAT and STEP, and in Further Mathematics they are a named topic. Learning the "multiply by the square" method now means you will never make the sign error.

Pause and predict: why is multiplying $\tfrac{5}{x - 1} < 2$ by $(x - 1)$ wrong, but multiplying by $(x - 1)^2$ fine? (The sign of $x - 1$ is unknown, so you would not know whether to reverse; $(x - 1)^2$ is positive for every allowed $x$.)

# Regions on a graph
**From a number line to the plane.** An inequality in two variables, such as $y > x + 1$, is satisfied by a **region** of the plane rather than an interval. The boundary is the graph of the corresponding equation, $y = x + 1$, and the inequality picks one side of it.

- $y > x + 1$ is the region **above** the line (at each $x$, the $y$-values greater than the line's height).
- $y < x^2 - 2x$ is the region **below** the parabola.
- Several inequalities together mean the **overlap** of their regions.

**Boundaries.** By the standard convention, a **dashed** (broken) line shows a strict inequality, where points on the boundary are **not** included, and a **solid** line shows an inclusive one ($\le$ or $\ge$), where boundary points are included. Always read the question for its shading instruction: some questions ask you to shade the **required** region and label it $R$, others to shade the region **not** required. Follow the wording exactly.

**Testing a point.** To decide which side of a boundary is wanted, substitute a point not on the boundary, usually $(0, 0)$ if it is not on the curve. For $y > x + 1$: at $(0, 0)$, $0 > 1$ is false, so the origin is on the wrong side and the region is the other side, above the line. This test removes all doubt when the inequality is written in a different form, such as $2x - 3y + 6 < 0$.

**Finding a region bounded by two graphs.** To describe the region enclosed between $y = x^2 - 4x + 3$ and $y = x - 1$:

1. Find where the graphs meet: $x^2 - 4x + 3 = x - 1$, so $x^2 - 5x + 4 = 0$, $x = 1$ or $x = 4$, at the points $(1, 0)$ and $(4, 3)$.
2. Decide which is on top between these points. At $x = 2$ the line has height 1 and the parabola height $-1$, so the line is above.
3. The enclosed region is **above** the parabola and **below** the line: $y \ge x^2 - 4x + 3$ and $y \le x - 1$ (with solid boundaries if the region includes its edges).

::: viz plot x=-1:6 y=-2:6 | The parabola $y = x^2 - 4x + 3$ and the line $y = x - 1$ meet at $(1, 0)$ and $(4, 3)$. The region between them satisfies $y \ge x^2 - 4x + 3$ and $y \le x - 1$. Move the test point's height t (the horizontal line $y = t$) and the position a (the vertical line $x = a$): the point $(a, t)$ is in the region exactly when the horizontal line meets the vertical line between the parabola and the line. Try $(2, 0)$, inside, then $(0, 0)$, outside because $0 < 3$.
y = x^2 - 4*x + 3
y2 = x - 1
y3 = t + 0*x
y4 = (x - a)*1000 + t
param t = 0 [-2, 6]
param a = 2 [-1, 6]
:::

::: viz svg | The region $R$ defined by $y \ge x^2 - 4x + 3$ and $y \le x - 1$, shaded. Both boundaries are solid because both inequalities include equality. If either were strict, that boundary would be drawn dashed. Notice that the region is bounded only between the intersection points, $x = 1$ and $x = 4$.
<svg viewBox="0 0 320 280" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="13">
  <line x1="20" y1="200" x2="310" y2="200" stroke="currentColor" stroke-width="1"/>
  <line x1="60" y1="10" x2="60" y2="270" stroke="currentColor" stroke-width="1"/>
  <text x="300" y="215" fill="currentColor">x</text>
  <text x="66" y="20" fill="currentColor">y</text>
  <text x="46" y="214" fill="currentColor">O</text>
  <polygon points="100.0,200.0 104.0,207.6 108.0,214.4 112.0,220.4 116.0,225.6 120.0,230.0 124.0,233.6 128.0,236.4 132.0,238.4 136.0,239.6 140.0,240.0 144.0,239.6 148.0,238.4 152.0,236.4 156.0,233.6 160.0,230.0 164.0,225.6 168.0,220.4 172.0,214.4 176.0,207.6 180.0,200.0 184.0,191.6 188.0,182.4 192.0,172.4 196.0,161.6 200.0,150.0 204.0,137.6 208.0,124.4 212.0,110.4 216.0,95.6 220.0,80.0" fill="currentColor" fill-opacity="0.2" stroke="none"/>
  <polyline points="56.0,63.6 60.0,80.0 64.0,95.6 68.0,110.4 72.0,124.4 76.0,137.6 80.0,150.0 84.0,161.6 88.0,172.4 92.0,182.4 96.0,191.6 100.0,200.0 104.0,207.6 108.0,214.4 112.0,220.4 116.0,225.6 120.0,230.0 124.0,233.6 128.0,236.4 132.0,238.4 136.0,239.6 140.0,240.0 144.0,239.6 148.0,238.4 152.0,236.4 156.0,233.6 160.0,230.0 164.0,225.6 168.0,220.4 172.0,214.4 176.0,207.6 180.0,200.0 184.0,191.6 188.0,182.4 192.0,172.4 196.0,161.6 200.0,150.0 204.0,137.6 208.0,124.4 212.0,110.4 216.0,95.6 220.0,80.0 224.0,63.6 228.0,46.4 232.0,28.4" fill="none" stroke="currentColor" stroke-width="2"/>
  <line x1="40" y1="260" x2="280" y2="20" stroke="currentColor" stroke-width="2"/>
  <circle cx="100" cy="200" r="3.5" fill="currentColor"/>
  <circle cx="220" cy="80" r="3.5" fill="currentColor"/>
  <text x="104" y="192" fill="currentColor">(1, 0)</text>
  <text x="228" y="92" fill="currentColor">(4, 3)</text>
  <text x="166" y="178" fill="currentColor" font-weight="bold">R</text>
  <text x="96" y="40" fill="currentColor">y = x² − 4x + 3</text>
  <text x="100" y="132" fill="currentColor">y = x − 1</text>
</svg>
:::

**Why "above" means "greater than".** At a fixed $x$, moving up the vertical line through $x$ increases $y$. A point is above the curve $y = f(x)$ exactly when its $y$-coordinate is greater than $f(x)$, the curve's height at the same $x$. This only works when the boundary is written as $y = \ldots$; for a circle $x^2 + y^2 = 13$, the region $x^2 + y^2 < 13$ is the **inside** of the circle (points closer than $\sqrt{13}$ to the origin), and you test a point to decide.

**Link to quadratic inequalities in one variable.** The inequality $x^2 - 4x + 3 \le x - 1$ in $x$ alone asks: for which $x$ is the parabola at or below the line? From the picture, $1 \le x \le 4$. Algebraically, $x^2 - 5x + 4 \le 0$, $(x - 1)(x - 4) \le 0$, the same interval. One-variable inequalities are the shadows of two-variable regions on the $x$-axis.

Pause and predict: does the point $(3, 1)$ lie in the region $y \ge x^2 - 4x + 3$, $y \le x - 1$? (At $x = 3$ the parabola has height 0 and the line height 2, and $0 \le 1 \le 2$, so yes.)

# How this topic is examined
The question types, and the method for each:

- **Type 1: linear simultaneous equations**, often inside a mechanics or statistics problem. Method: eliminate by matching coefficients, or substitute; always check in the equation you did not use.
- **Type 2: one linear, one quadratic.** "Solve the simultaneous equations..." or "Find the coordinates of the points where the line meets the curve". Method: substitute from the linear equation, solve the quadratic, back-substitute into the linear equation, present the answers as **pairs**. Typically M1 (substitution), M1 (three-term quadratic solved), A1 (both $x$), M1 (finding $y$), A1 (both pairs).
- **Type 3: a single quadratic inequality.** Method: rearrange to zero, find critical values (showing the factorisation or formula), sketch or sign table, choose inside or outside, write with the right connective or in set notation. Typically M1 (critical values), M1 (choosing the correct region), A1.
- **Type 4: two inequalities together.** Method: solve each, draw both on one number line, give the overlap. The last mark is usually for the correct combined set.
- **Type 5: discriminant with a parameter.** "Find the range of values of $k$ for which the line meets the curve at two distinct points", or "...does not meet". Method: substitute, rearrange to $ax^2 + bx + c = 0$ with $a$, $b$, $c$ in terms of $k$, state the condition on $b^2 - 4ac$, solve the inequality in $k$.
- **Type 6: regions.** "Sketch... and shade the region satisfying..." or "Write down inequalities that define the region $R$". Method: find intersections, draw boundaries (solid or dashed as appropriate), test a point, follow the shading instruction. When describing a given region, give **every** boundary, including straight lines such as $x \ge 0$ or $y \ge 0$ if the region is cut off by an axis.
- **Type 7: modelling.** "For what times is the ball higher than 8 m?" Method: form the quadratic inequality, solve it, then interpret in context (reject negative times, use the units of the question).

**Command words.** "Show that the $x$-coordinates satisfy..." gives you the target quadratic, so derive it exactly. "Hence" means use the result just found. "Find the set of values" expects an inequality, interval or set, not a list of critical values.

**Notation preferences.** Edexcel frequently says "giving your answer in set notation". AQA and OCR accept inequalities, intervals or set notation unless one is requested. All boards penalise "$5 < x < -2$" and "$x < \pm 3$".

**Links to neighbouring topics.** **Quadratics and the discriminant** provide the counting tool for intersections. **Polynomials and the factor theorem** extend sign tables to cubic inequalities such as $(x + 2)(x - 1)(x - 3) > 0$. **Coordinate geometry** (straight lines and circles) is built on Type 2 questions. **Graphs and transformations** develop the two-graph method for counting solutions. **Differentiation** uses quadratic inequalities to find where functions increase or decrease, and **integration** uses simultaneous solutions as limits of area.

Pause and predict: in a Type 2 question, after solving the quadratic for $x$, into which equation do you substitute to find $y$, and why? (The linear one, because it gives exactly one partner for each $x$.)

# Worked examples
::: example d1 | Linear simultaneous equations by elimination
Solve the simultaneous equations
$$3x + 2y = 16, \qquad 5x - 3y = 14.$$
--- solution
Multiply the first equation by 3 and the second by 2, so that the $y$ coefficients are $6$ and $-6$:
$$9x + 6y = 48, \qquad 10x - 6y = 28.$$
The $y$ terms have opposite signs, so add:
$$19x = 76 \;\Rightarrow\; x = 4.$$
Substitute into $3x + 2y = 16$: $12 + 2y = 16$, so $y = 2$.

**Check** in the second equation: $5(4) - 3(2) = 14$. Correct.

**Answer:** $x = 4$, $y = 2$.
:::

::: example d2 | A line and an ellipse
Solve the simultaneous equations
$$x - 2y = 1, \qquad x^2 + 4y^2 = 25.$$
--- solution
From the linear equation, $x = 1 + 2y$ (chosen to avoid fractions). Substitute into the quadratic equation:
$$(1 + 2y)^2 + 4y^2 = 25 \;\Rightarrow\; 1 + 4y + 4y^2 + 4y^2 = 25 \;\Rightarrow\; 8y^2 + 4y - 24 = 0.$$
Divide by 4: $2y^2 + y - 6 = 0$, which factorises as $(2y - 3)(y + 2) = 0$. So
$$y = \frac32 \quad \text{or} \quad y = -2.$$
Back-substitute into $x = 1 + 2y$:

- $y = \tfrac32$ gives $x = 4$;
- $y = -2$ gives $x = -3$.

**Answer:** $x = 4,\ y = \tfrac32$ or $x = -3,\ y = -2$.

**Check** in the quadratic: $16 + 4 \times \tfrac94 = 16 + 9 = 25$, and $9 + 16 = 25$. Both correct.
:::

::: example d2 | Two inequalities at once, in set notation
Find the set of values of $x$ for which both
$$3(x - 2) < x + 7 \quad \text{and} \quad x^2 - 3x - 10 > 0.$$
Give your answer in set notation.
--- solution
**Linear inequality.** $3x - 6 < x + 7 \Rightarrow 2x < 13 \Rightarrow x < \tfrac{13}{2}$.

**Quadratic inequality.** Critical values: $x^2 - 3x - 10 = (x - 5)(x + 2) = 0$, so $x = -2$ or $x = 5$. The graph of $y = x^2 - 3x - 10$ is a U shape, positive outside its roots, so $x < -2$ or $x > 5$.

**Combine.** On a number line, the overlap of $x < \tfrac{13}{2}$ with ($x < -2$ or $x > 5$) is $x < -2$ together with $5 < x < \tfrac{13}{2}$.

**Answer:**
$$\{x : x < -2\} \cup \left\{x : 5 < x < \tfrac{13}{2}\right\}.$$

**Check** one value from each region: $x = -3$ satisfies both ($-15 < 4$ and $14 > 0$); $x = 6$ satisfies both ($12 < 13$ and $8 > 0$); $x = 0$ fails the quadratic; $x = 7$ fails the linear.
:::

::: example d2 | A region bounded by a line and a parabola
The region $R$ is bounded by the curve $y = x^2 - 4x + 3$ and the line $y = x - 1$, including its boundaries.
(a) Find the coordinates of the points where the line meets the curve.
(b) Write down two inequalities that define $R$.
(c) Determine whether the point $(2, 0)$ lies in $R$.
--- solution
(a) Solve simultaneously: $x^2 - 4x + 3 = x - 1$, so $x^2 - 5x + 4 = 0$, giving $(x - 1)(x - 4) = 0$ and $x = 1$ or $x = 4$. From $y = x - 1$: the points are $(1, 0)$ and $(4, 3)$.

(b) Between $x = 1$ and $x = 4$ the line is above the curve (at $x = 2$: line height 1, curve height $-1$). So $R$ is above the curve and below the line:
$$y \ge x^2 - 4x + 3 \quad \text{and} \quad y \le x - 1.$$

(c) At $(2, 0)$: $0 \ge 4 - 8 + 3 = -1$, true; and $0 \le 2 - 1 = 1$, true. So $(2, 0)$ lies in $R$.
:::

::: example d3 | A range of k from the discriminant
Find the set of values of $k$ for which the line $y = kx + 1$ meets the curve $y = x^2 + 3x + 5$ at two distinct points.
--- solution
At an intersection, $x^2 + 3x + 5 = kx + 1$, so
$$x^2 + (3 - k)x + 4 = 0.$$
Here $a = 1$, $b = 3 - k$, $c = 4$. Two distinct points require two distinct real roots, so $b^2 - 4ac > 0$:
$$(3 - k)^2 - 16 > 0 \;\Rightarrow\; k^2 - 6k + 9 - 16 > 0 \;\Rightarrow\; k^2 - 6k - 7 > 0.$$
Critical values: $(k - 7)(k + 1) = 0$, so $k = -1$ or $k = 7$.

The graph of $y = k^2 - 6k - 7$ (against $k$) is a U shape, positive outside its roots:
$$k < -1 \quad \text{or} \quad k > 7, \qquad \text{that is} \quad \{k : k < -1\} \cup \{k : k > 7\}.$$

**Check.** $k = 0$ (should fail): $x^2 + 3x + 4 = 0$ has discriminant $9 - 16 = -7 < 0$, no intersection. $k = 8$ (should work): $x^2 - 5x + 4 = (x - 1)(x - 4)$, two points. At $k = 7$: $x^2 - 4x + 4 = (x - 2)^2$, a tangent, which is why the endpoints are excluded.
:::

::: stretch | The range of a rational function by the discriminant
Find the range of the function $f(x) = \dfrac{x + 1}{x^2 + 3}$, $x \in \mathbb{R}$, that is, the set of all values $y$ that $f(x)$ can take.
--- solution
**Idea.** A number $y$ is in the range exactly when the equation $\dfrac{x + 1}{x^2 + 3} = y$ has at least one real solution $x$. Treat this as an equation in $x$ with $y$ as a parameter, and use the discriminant.

Since $x^2 + 3 > 0$ for all real $x$, multiplying through is safe:
$$x + 1 = y(x^2 + 3) \;\Rightarrow\; yx^2 - x + (3y - 1) = 0.$$
**Case $y = 0$.** The equation is $-x - 1 = 0$, so $x = -1$ works, and $0$ is in the range.

**Case $y \ne 0$.** The equation is a genuine quadratic in $x$, with real solutions if and only if its discriminant is non-negative:
$$(-1)^2 - 4y(3y - 1) \ge 0 \;\Rightarrow\; 1 - 12y^2 + 4y \ge 0 \;\Rightarrow\; 12y^2 - 4y - 1 \le 0.$$
Factorise: $(6y + 1)(2y - 1) \le 0$, so the critical values are $y = -\tfrac16$ and $y = \tfrac12$, and the U-shaped graph is non-positive between them:
$$-\tfrac16 \le y \le \tfrac12.$$
This interval contains $y = 0$, so the two cases together give the range
$$-\frac16 \le f(x) \le \frac12.$$
**Both ends are attained.** At $y = \tfrac12$ the quadratic is $\tfrac12x^2 - x + \tfrac12 = \tfrac12(x - 1)^2 = 0$, so $x = 1$, and indeed $f(1) = \tfrac{2}{4} = \tfrac12$. At $y = -\tfrac16$ it is $-\tfrac16(x^2 + 6x + 9) = -\tfrac16(x + 3)^2 = 0$, so $x = -3$, and $f(-3) = \tfrac{-2}{12} = -\tfrac16$.

**Comment.** This one problem uses every idea in the lesson: multiplying an inequality or equation by something known to be positive, the discriminant as a test for real solutions, solving a quadratic inequality by critical values, and checking a special case where the leading coefficient vanishes. The method finds the maximum and minimum of $f$ without calculus, and it is a favourite of STEP and MAT.
:::

# Common mistakes
- Substituting $x$-values back into the **quadratic** equation and listing extra, wrongly paired solutions. Use the linear equation.
- Not presenting solutions as pairs: "$x = 2, 3$ and $y = 3, 2$" is ambiguous; write $(2, 3)$ and $(3, 2)$.
- Forgetting to reverse the inequality when multiplying or dividing by a negative number.
- Multiplying an inequality by an expression such as $x$ or $x - 1$ whose sign is unknown. Multiply by its square instead.
- Writing $x < \pm 3$ for $x^2 < 9$. The answer is $-3 < x < 3$.
- Dividing $x^2 > 4x$ by $x$ and losing the negative solutions.
- Choosing inside when it should be outside. Sketch the quadratic every time, and note whether its $x^2$ coefficient is negative.
- Writing an outside region as "$5 < x < -2$" or "$x < -2$ and $x > 5$", or using $\cap$ instead of $\cup$ in set notation.
- Including a critical value in a strict inequality, or excluding it from an inclusive one. A value that makes a denominator zero is always excluded.
- Drawing a solid boundary for a strict inequality in a region question, or shading the wrong region because the instruction (shade the required or the unwanted region) was not read.
- In elimination, subtracting when the matched terms have opposite signs, or slipping with a double negative such as $10y - (-3y)$.

# Exam technique
- In simultaneous equations, number the equations (1) and (2) and say what you did: "(1) $\times$ 3", "substitute into (2)". It earns method marks even if an arithmetic slip follows.
- Substitute from the linear equation; choose the variable that avoids fractions.
- Write the quadratic in the form $ax^2 + bx + c = 0$ before solving, and show its factorisation or the formula with numbers substituted.
- For any quadratic inequality, write the critical values, draw a quick sketch, and then the answer. The sketch can be tiny; it is the method mark.
- Test one value in each region before committing to the final set.
- State answers in the form asked: set notation if requested, otherwise a clear inequality with "or" or a double inequality.
- In $k$ questions, write the discriminant condition in words first ("two distinct points, so $b^2 - 4ac > 0$"), then simplify.
- For regions, label intersection points with coordinates, use solid and dashed lines correctly, and label the region $R$ if asked.
- In context questions, interpret the answer: give times or lengths with units and reject values outside the domain of the model.

# Board notes
- **AQA 7357**: Section B (Algebra and functions). B4: solve simultaneous equations in two variables by elimination and by substitution, including one linear and one quadratic equation. B5: solve linear and quadratic inequalities in a single variable and interpret such inequalities graphically, including inequalities with brackets and fractions; express solutions through correct use of "and" and "or", or through set notation; represent linear and quadratic inequalities such as $y > x + 1$ and $y > ax^2 + bx + c$ graphically. All AS content.
- **Pearson Edexcel 9MA0**: Topic 2 (Algebra and functions), 2.4 (simultaneous equations, including one linear and one quadratic, by elimination and substitution) and 2.5 (linear and quadratic inequalities with the same wording as AQA, including graphical representation of regions). Edexcel questions often ask for "set notation" and include "solutions relying entirely on calculator technology are not acceptable". Region questions specify whether to shade the required region; read the instruction.
- **OCR H240**: Section 1.02: 1.02h (simultaneous equations in two variables by elimination and substitution, including one linear and one quadratic), 1.02i (linear and quadratic inequalities, graphical interpretation, "and", "or" and set notation, and regions in the plane). OCR uses "In this question you must show detailed reasoning" on questions where a calculator could give the answer.
- Inequalities with an **unknown in the denominator** go beyond the typical AS question on all three boards but are fair game in harder A-level questions; in Further Mathematics (AQA 7367, Edexcel 9FM0, OCR H245) rational inequalities are named content. Three-variable linear systems are Further Mathematics (matrices) content.
- **TMUA** tests the logic of "and" and "or" and quick inequality manipulation without a calculator, and often hides a discriminant inside; **STEP** and **MAT** love the range-by-discriminant technique in the stretch problem.

# Connections
- **Quadratics and the discriminant**: the discriminant counts line-curve intersections, and $k$-range questions end with a quadratic inequality.
- **Polynomials and the factor theorem**: sign tables extend to cubic and quartic inequalities once a polynomial is factorised.
- **Coordinate geometry and circles**: intersection of lines with lines and circles, and tangency conditions.
- **Graphs and transformations**: solving $f(x) = g(x)$ by counting intersections of two graphs.
- **Differentiation**: increasing and decreasing functions need inequalities such as $3x^2 - 12 > 0$.
- **Integration**: the limits of the area between a line and a curve are their simultaneous solutions.
- **Mechanics**: resolving forces and constant-acceleration problems lead to simultaneous equations and quadratic inequalities in time.
- **Proof and logic**: the meanings of "and", "or" and set notation, and the rules for manipulating inequalities.

# Summary
- Simultaneous equations ask where graphs meet. Two lines meet once, never (parallel, inconsistent) or everywhere (the same line).
- Elimination: match a coefficient and add or subtract. Substitution: make one variable the subject and substitute.
- One linear and one quadratic: substitute from the linear equation, solve the quadratic, back-substitute into the linear equation, and give pairs.
- After substitution, the discriminant counts intersections: $> 0$ two, $= 0$ tangent, $< 0$ none.
- Inequalities follow equation rules except that multiplying or dividing by a negative reverses the sign; never multiply by an expression of unknown sign.
- Quadratic inequalities: rearrange to zero, find critical values, sketch, read off. With a positive $x^2$ coefficient, "$< 0$" is inside and "$> 0$" is outside.
- "Or" joins separate pieces ($\cup$); "and" means overlap ($\cap$). Never write $5 < x < -2$ or $x < \pm 3$.
- For an unknown denominator, multiply by its square, then factorise.
- Regions: dashed boundary for strict, solid for inclusive; "above" a curve $y = f(x)$ means $y > f(x)$; test a point.

# Sources
- AQA, A-level Mathematics specification 7357, Section B: Algebra and functions, B4 (simultaneous equations) and B5 (inequalities, set notation and regions). https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7357/specification/subject-content/b-algebra-and-functions
- Pearson Edexcel, A-level Mathematics specification 9MA0, Topic 2: Algebra and functions, 2.4 and 2.5.
- OCR, A-level Mathematics A specification H240, Section 1.02, references 1.02h and 1.02i; OCR Pure Mathematics Algebra delivery guide (simultaneous equations by elimination and substitution, quadratic inequalities and set notation). https://ocr-live-prd95.cambridgeassessment.org.uk/Images/407032-pure-mathematics-algebra-delivery-guide.docx
- TLMaths, A-level Maths, Year 1 Pure section B (Algebra and functions): simultaneous equations, linear and quadratic inequalities, and regions videos. https://sites.google.com/view/tlmaths/home/a-level-maths
- Maths Genie, A Level Maths (Edexcel 9MA0) videos: simultaneous equations, quadratic inequalities, inequalities on graphs. https://mathsgenie.co.uk/a-level/maths/edexcel/videos
- Underground Mathematics, inequalities and simultaneous equations resources, for problem-solving practice beyond routine questions. https://undergroundmathematics.org/
- STEP Support Programme, Foundation assignments on inequalities and the discriminant, for problems in the style of the stretch question. https://step.maths.org/

# Retrieval
Q: When you solve one linear and one quadratic equation simultaneously, into which equation do you substitute the $x$-values to find $y$?
A: The linear equation, because it gives exactly one partner $y$ for each $x$, so the pairs come out right.
Q: What are the three possibilities for two linear equations in two unknowns?
A: Exactly one solution (lines cross), no solution (parallel, inconsistent), or infinitely many (the same line).
Q: Which operations reverse an inequality?
A: Multiplying or dividing by a negative number, and taking reciprocals of two numbers with the same sign.
Q: Solve $x^2 - 3x - 10 > 0$.
A: $x < -2$ or $x > 5$, the outside region of the U-shaped graph.
Q: What is the solution of $x^2 < 9$?
A: $-3 < x < 3$ (never "$x < \pm 3$").
Q: How do you solve $\dfrac{3}{x} > 1$ safely?
A: Multiply by $x^2$, which is positive: $3x > x^2$, so $x(x - 3) < 0$ and $0 < x < 3$.
Q: Write "$x < -2$ or $x > 5$" in set notation.
A: $\{x : x < -2\} \cup \{x : x > 5\}$.
Q: What does a dashed boundary mean in a region question?
A: The inequality is strict, so points on the boundary are not included.
Q: After substituting a line into a curve, what does a zero discriminant tell you?
A: The line is a tangent: it touches the curve at exactly one point.
Q: For which $k$ does $y = kx + 1$ meet $y = x^2 + 3x + 5$ at two distinct points?
A: $k < -1$ or $k > 7$, from $(k - 7)(k + 1) > 0$.
Q: What is the range of $f(x) = \dfrac{x + 1}{x^2 + 3}$?
A: $-\tfrac16 \le f(x) \le \tfrac12$, found with the discriminant.

# Questions
::: q mcq d1 id=sei-01 sec=1
What does the solution of a pair of simultaneous equations in $x$ and $y$ represent on a graph?
- [ ] The $y$-intercept of each graph.
- [x] A point that lies on both graphs, where they intersect.
- [ ] The gradient of each line.
- [ ] The region between the two graphs.
- [ ] The point where each graph crosses the $x$-axis.
--- explanation
A simultaneous solution satisfies both equations, so the point lies on both graphs: an intersection. Intercepts and gradients describe one graph at a time; the region between graphs is the subject of inequalities.
:::

::: q numeric d1 id=sei-02 sec=2 answer=5 tol=0
Solve the simultaneous equations $4x - 3y = 1$ and $2x + 5y = 33$. Enter the value of $y$.
--- explanation
Doubling the second: $4x + 10y = 66$. Subtracting the first: $13y = 65$, so $y = 5$, and then $4x = 16$, $x = 4$. Check: $8 + 25 = 33$.
:::

::: q mcq d2 id=sei-03 sec=2 kind=detail
For which value of $k$ do the equations $kx + 2y = 5$ and $3x + y = 1$ have no solution?
- [ ] $k = 3$
- [ ] $k = \tfrac32$
- [x] $k = 6$
- [ ] $k = -6$
- [ ] There is no such value.
--- explanation
No solution means parallel distinct lines: $k \times 1 - 3 \times 2 = 0$, so $k = 6$. Then $6x + 2y = 5$ and $6x + 2y = 2$ contradict each other. $k = 3$ matches the $x$ coefficients but not the ratio; $k = \tfrac32$ inverts the ratio.
:::

::: q mcq d2 id=sei-04 sec=2 kind=detail
Elimination applied to a pair of linear equations produces the statement $0 = 0$. What does this tell you?
- [ ] There is no solution.
- [ ] The solution is $x = 0$, $y = 0$.
- [x] The two equations describe the same line, so there are infinitely many solutions.
- [ ] There is exactly one solution, which must be found by substitution.
- [ ] An arithmetic error has certainly been made.
--- explanation
$0 = 0$ is always true and carries no information: one equation is a multiple of the other, so every point on the line is a solution. A false statement such as $0 = 3$ would mean no solution.
:::

::: q mcq d2 id=sei-05 sec=3
Solve $y = x + 1$ and $x^2 + y^2 = 25$.
- [ ] $(3, 4)$ and $(-4, 3)$
- [x] $(3, 4)$ and $(-4, -3)$
- [ ] $(3, 4)$, $(3, -4)$, $(-4, 3)$ and $(-4, -3)$
- [ ] $(4, 3)$ and $(-3, -4)$
- [ ] $(3, 4)$ only
--- explanation
Substituting: $2x^2 + 2x - 24 = 0$, so $x^2 + x - 12 = 0$ and $x = 3$ or $-4$. The linear equation pairs them with $y = 4$ and $y = -3$. The four-point option comes from substituting into the circle, which does not pair values uniquely; $(-4, 3)$ is not on the line.
:::

::: q mcq d2 id=sei-06 sec=3 kind=detail
Why should you substitute the $x$-values into the linear equation, not the quadratic one, to find the $y$-values?
- [ ] The quadratic equation gives the wrong $x$-values.
- [x] The quadratic equation can give more than one $y$ for each $x$, producing wrongly paired points that are not on the line.
- [ ] The linear equation is the only one that contains $y$.
- [ ] Examiners require it, but either gives the same answers.
- [ ] The quadratic equation has no real solutions.
--- explanation
For example $x^2 + y^2 = 13$ with $x = 2$ allows $y = \pm 3$, but only $(2, 3)$ lies on $x + y = 5$. The linear equation gives exactly one partner, so the pairs are correct.
:::

::: q numeric d2 id=sei-07 sec=3 answer=0 tol=0
How many real solutions do the simultaneous equations $2x + y = 1$ and $x^2 - y^2 = 3$ have?
--- explanation
Substituting $y = 1 - 2x$ gives $x^2 - (1 - 2x)^2 = 3$, which simplifies to $3x^2 - 4x + 4 = 0$. Its discriminant is $16 - 48 = -32 < 0$, so there are no real solutions.
:::

::: q mcq d2 id=sei-08 sec=4
For which values of $k$ is the line $y = x + k$ a tangent to the circle $x^2 + y^2 = 8$?
- [ ] $k = \pm 2\sqrt 2$
- [x] $k = \pm 4$
- [ ] $k = 4$ only
- [ ] $k = \pm 8$
- [ ] $k = \pm 16$
--- explanation
Substituting gives $2x^2 + 2kx + k^2 - 8 = 0$, and tangency needs $4k^2 - 8(k^2 - 8) = 0$, so $64 - 4k^2 = 0$ and $k = \pm 4$. $\pm 2\sqrt 2$ is the radius, not $k$; $\pm 16$ forgets the final square root.
:::

::: q numeric d1 id=sei-09 sec=4 answer=1 tol=0
How many points do the line $y = 3x - 2$ and the curve $y = x^2 + x - 1$ have in common?
--- explanation
$x^2 + x - 1 = 3x - 2$ gives $x^2 - 2x + 1 = (x - 1)^2 = 0$: one repeated root, so the line is a tangent at $(1, 1)$. One point.
:::

::: q mcq d1 id=sei-10 sec=5
Solve $5 - 3x > 11$.
- [ ] $x > -2$
- [x] $x < -2$
- [ ] $x > 2$
- [ ] $x < 2$
- [ ] $x < -\tfrac{16}{3}$
--- explanation
$-3x > 6$; dividing by $-3$ reverses the inequality: $x < -2$. The option $x > -2$ forgets the reversal; $x < -\tfrac{16}{3}$ adds 5 instead of subtracting it.
:::

::: q mcq d2 id=sei-11 sec=5 kind=detail
Given that $0 < a < b$, which statement is always true?
- [ ] $\dfrac1a < \dfrac1b$
- [x] $\dfrac1a > \dfrac1b$
- [ ] $-a < -b$
- [ ] $a^2 > b^2$
- [ ] $\dfrac{a}{b} > 1$
--- explanation
Taking reciprocals of two positive numbers reverses the order, so $\tfrac1a > \tfrac1b$ (for example $2 < 5$ but $\tfrac12 > \tfrac15$). Multiplying by $-1$ also reverses, so $-a > -b$, not $<$. Squaring positives keeps the order, so $a^2 < b^2$; and $\tfrac ab < 1$.
:::

::: q numeric d2 id=sei-12 sec=5 answer=-3 tol=0
Find the largest integer $x$ satisfying $\dfrac{x + 1}{3} - \dfrac{2x - 1}{4} > 1$.
--- explanation
Multiplying by 12: $4x + 4 - 6x + 3 > 12$, so $-2x > 5$ and $x < -2.5$. The largest integer below $-2.5$ is $-3$. Answering $-2$ forgets that $-2 > -2.5$.
:::

::: q mcq d1 id=sei-13 sec=6
Solve $x^2 - 3x - 10 > 0$.
- [ ] $-2 < x < 5$
- [x] $x < -2$ or $x > 5$
- [ ] $x > 5$
- [ ] $x < -5$ or $x > 2$
- [ ] $x < -2$ and $x > 5$
--- explanation
Critical values from $(x - 5)(x + 2) = 0$ are $-2$ and $5$; the U shape is positive outside. $-2 < x < 5$ is the "$< 0$" region; "$x < -2$ and $x > 5$" describes no numbers; $-5$ and $2$ come from sign errors in the factors.
:::

::: q mcq d1 id=sei-14 sec=6 kind=detail
Which is the correct solution of $x^2 < 9$?
- [ ] $x < \pm 3$
- [ ] $x < 3$
- [x] $-3 < x < 3$
- [ ] $x < -3$ or $x > 3$
- [ ] $x > -3$
--- explanation
$(x - 3)(x + 3) < 0$ is the inside region, $-3 < x < 3$. "$x < \pm 3$" has no meaning; $x < 3$ wrongly includes $x = -5$, where $x^2 = 25$.
:::

::: q numeric d2 id=sei-15 sec=6 answer=6 tol=0
How many integers satisfy $2x^2 - 5x - 12 \le 0$?
--- explanation
$(2x + 3)(x - 4) \le 0$ gives $-\tfrac32 \le x \le 4$. The integers are $-1, 0, 1, 2, 3, 4$: six.
:::

::: q mcq d2 id=sei-16 sec=6
Solve $12 + x - x^2 > 0$.
- [ ] $x < -3$ or $x > 4$
- [x] $-3 < x < 4$
- [ ] $-4 < x < 3$
- [ ] $x < -4$ or $x > 3$
- [ ] $x > 4$
--- explanation
Multiplying by $-1$ reverses the sign: $x^2 - x - 12 < 0$, $(x - 4)(x + 3) < 0$, inside: $-3 < x < 4$. The "outside" option forgets that the $x^2$ coefficient was negative; $-4 < x < 3$ is a factor sign slip.
:::

::: q mcq d2 id=sei-17 sec=7
Find the set of values of $x$ satisfying both $2x - 1 < 9$ and $x^2 > 4x$.
- [ ] $4 < x < 5$
- [x] $x < 0$ or $4 < x < 5$
- [ ] $0 < x < 4$
- [ ] $x < 5$
- [ ] $x < 0$ or $x > 4$
--- explanation
The first gives $x < 5$. The second, $x(x - 4) > 0$, gives $x < 0$ or $x > 4$. The overlap is $x < 0$ or $4 < x < 5$. $4 < x < 5$ loses the negative part (typically by dividing $x^2 > 4x$ by $x$); $x < 0$ or $x > 4$ ignores the first inequality.
:::

::: q mcq d1 id=sei-18 sec=7 kind=detail
Which is "$x \le -1$ or $x > 3$" in set notation?
- [ ] $\{x : x \le -1\} \cap \{x : x > 3\}$
- [x] $\{x : x \le -1\} \cup \{x : x > 3\}$
- [ ] $\{x : 3 < x \le -1\}$
- [ ] $\{x : -1 \le x < 3\}$
- [ ] $\{x : x < -1\} \cup \{x : x \ge 3\}$
--- explanation
"Or" is union, $\cup$. The intersection is empty; $3 < x \le -1$ is impossible; $-1 \le x < 3$ is the complement; the last option has the inclusive and strict ends swapped.
:::

::: q mcq d2 id=sei-19 sec=8
Solve $\dfrac{3}{x} > 1$.
- [ ] $x < 3$
- [x] $0 < x < 3$
- [ ] $x > 3$
- [ ] $x < 0$ or $x > 3$
- [ ] $x \ne 0$
--- explanation
Multiply by $x^2 > 0$: $3x > x^2$, so $x(x - 3) < 0$ and $0 < x < 3$. "$x < 3$" comes from multiplying by $x$, which wrongly includes negative $x$: $\tfrac{3}{-1} = -3$ is not greater than 1.
:::

::: q mcq d2 id=sei-20 sec=8 kind=detail
When solving $\dfrac{5}{x - 1} < 2$, why do we multiply both sides by $(x - 1)^2$ rather than by $(x - 1)$?
- [ ] $(x - 1)^2$ gives a simpler expression.
- [x] $(x - 1)^2$ is positive for every allowed $x$, so the inequality sign is kept; the sign of $x - 1$ is unknown.
- [ ] Multiplying by $x - 1$ is not allowed because it is linear.
- [ ] $(x - 1)^2$ removes the critical value $x = 1$.
- [ ] It makes the inequality an equation.
--- explanation
Multiplying by a quantity of unknown sign leaves you unable to decide whether to reverse the inequality. A square of a non-zero quantity is always positive. The critical value $x = 1$ is still excluded, because the original fraction is undefined there.
:::

::: q mcq d2 id=sei-21 sec=9
Which point lies in the region defined by $y > x^2 - 2x$ and $y < x + 4$?
- [ ] $(0, 0)$
- [x] $(1, 2)$
- [ ] $(-2, 1)$
- [ ] $(3, 8)$
- [ ] $(5, 10)$
--- explanation
$(1, 2)$: $2 > -1$ and $2 < 5$, both true. $(0, 0)$ is on the parabola, so the strict inequality fails; $(-2, 1)$: $1 > 8$ fails; $(3, 8)$: $8 < 7$ fails; $(5, 10)$: $10 > 15$ fails.
:::

::: q mcq d1 id=sei-22 sec=9 kind=detail
In a region diagram, the boundary $y = 2x + 3$ is drawn as a dashed line. What does that tell you?
- [ ] The region lies below the line.
- [x] The inequality is strict, so points on the line are not included.
- [ ] The inequality is $\le$ or $\ge$.
- [ ] The line is not part of the question.
- [ ] The region is the line itself.
--- explanation
By convention, dashed boundaries mark strict inequalities ($<$ or $>$) and solid boundaries mark inclusive ones. The side of the line is decided separately, by the inequality or a test point.
:::

::: q mcq d2 id=sei-23 sec=10
In a $k$-range question you reach $(k - 7)(k + 1) > 0$. Which final answer earns the mark?
- [ ] $-1 < k < 7$
- [ ] $7 < k < -1$
- [x] $k < -1$ or $k > 7$
- [ ] $k > 7$
- [ ] $k = -1$ or $k = 7$
--- explanation
A U-shaped quadratic in $k$ is positive outside its roots. $7 < k < -1$ is impossible; $-1 < k < 7$ is the "$< 0$" region; $k = -1$ or $7$ are the tangency values, which are excluded for a strict inequality.
:::

::: q mcq d2 id=sei-24 sec=10
A ball's height in metres $t$ seconds after it is thrown is modelled by $h = 2 + 11t - 5t^2$. For how long is the ball higher than 4 m?
- [ ] 2 seconds
- [ ] 0.2 seconds
- [x] 1.8 seconds
- [ ] 1.4 seconds
- [ ] 1.1 seconds
--- explanation
$2 + 11t - 5t^2 > 4$ gives $5t^2 - 11t + 2 < 0$, so $(5t - 1)(t - 2) < 0$ and $0.2 < t < 2$. The ball is above 4 m for $2 - 0.2 = 1.8$ seconds. "2 seconds" reads off only the upper critical value; "0.2 seconds" the lower one; 1.1 s is the time of the maximum height, not a duration.
:::

::: q written d2 id=sei-25 sec=3 marks=6
Solve the simultaneous equations
$$x + 2y = 3, \qquad x^2 + xy = 2.$$
--- markscheme
- M1 Rearranges the linear equation and substitutes into the quadratic, e.g. $x = 3 - 2y$ into $x^2 + xy = 2$.
- A1 Correct three-term quadratic: $2y^2 - 9y + 7 = 0$ (or $x^2 + 3x - 4 = 0$).
- M1 Solves the quadratic by a valid method.
- A1 $y = 1$ and $y = \tfrac72$ (or $x = 1$ and $x = -4$).
- M1 Substitutes into the linear equation to find the other variable.
- A1 $x = 1,\ y = 1$ and $x = -4,\ y = \tfrac72$, correctly paired.
--- model
From the linear equation, $x = 3 - 2y$. Substituting,
$$(3 - 2y)^2 + (3 - 2y)y = 2 \;\Rightarrow\; 9 - 12y + 4y^2 + 3y - 2y^2 = 2 \;\Rightarrow\; 2y^2 - 9y + 7 = 0.$$
So $(2y - 7)(y - 1) = 0$, giving $y = 1$ or $y = \tfrac72$.

Then $x = 3 - 2y$ gives $x = 1$ or $x = -4$.

The solutions are $x = 1, y = 1$ and $x = -4, y = \tfrac72$.
--- explanation
Check: $1 + 1 = 2$, and $16 + (-4)(3.5) = 16 - 14 = 2$. Substituting $y = \tfrac{3 - x}{2}$ instead gives $x^2 + 3x - 4 = 0$ after multiplying by 2, which is equally good.
:::

::: q written d3 id=sei-26 sec=7 marks=6
The line $y = kx + 1$ and the curve $y = 2x^2 + x + 3$ meet at two distinct points. Find the set of possible values of $k$, giving your answer in set notation.
--- markscheme
- M1 Equates and rearranges to a three-term quadratic: $2x^2 + (1 - k)x + 2 = 0$.
- M1 Uses $b^2 - 4ac > 0$ with their $a$, $b$, $c$: $(1 - k)^2 - 16 > 0$.
- A1 Correct quadratic inequality in $k$, e.g. $k^2 - 2k - 15 > 0$.
- M1 Finds critical values: $(k - 5)(k + 3) = 0$.
- A1 Critical values $k = -3$ and $k = 5$.
- A1 $\{k : k < -3\} \cup \{k : k > 5\}$.
--- model
At an intersection, $2x^2 + x + 3 = kx + 1$, so $2x^2 + (1 - k)x + 2 = 0$.

Two distinct points require $b^2 - 4ac > 0$:
$$(1 - k)^2 - 4(2)(2) > 0 \;\Rightarrow\; k^2 - 2k + 1 - 16 > 0 \;\Rightarrow\; k^2 - 2k - 15 > 0.$$
Critical values: $(k - 5)(k + 3) = 0$, so $k = -3$ or $k = 5$. The quadratic in $k$ is U-shaped, so it is positive outside its roots: $k < -3$ or $k > 5$.

In set notation: $\{k : k < -3\} \cup \{k : k > 5\}$.
--- explanation
Check $k = 0$: $2x^2 + x + 2 = 0$ has discriminant $1 - 16 < 0$, no intersection, consistent with $0$ being excluded. Check $k = 6$: $2x^2 - 5x + 2 = (2x - 1)(x - 2)$, two points.
:::

::: q written d3 id=sei-27 sec=8 marks=5
Solve the inequality $\dfrac{x + 4}{x - 2} < 3$, $x \ne 2$.
--- markscheme
- M1 Multiplies both sides by $(x - 2)^2$ (or rearranges to a single fraction compared with 0).
- A1 $(x + 4)(x - 2) < 3(x - 2)^2$ (or $\dfrac{10 - 2x}{x - 2} < 0$).
- M1 Collects and factorises: $(x - 2)(x - 5) > 0$ or equivalent.
- A1 Critical values $x = 2$ and $x = 5$.
- A1 $x < 2$ or $x > 5$.
--- model
Multiply both sides by $(x - 2)^2$, which is positive for $x \ne 2$:
$$(x + 4)(x - 2) < 3(x - 2)^2.$$
Collect on one side and factor out $(x - 2)$:
$$(x - 2)\big[(x + 4) - 3(x - 2)\big] < 0 \;\Rightarrow\; (x - 2)(10 - 2x) < 0 \;\Rightarrow\; -2(x - 2)(x - 5) < 0.$$
Dividing by $-2$ reverses the inequality: $(x - 2)(x - 5) > 0$. Critical values 2 and 5; outside region: $x < 2$ or $x > 5$.
--- explanation
Checks: $x = 0$ gives $\tfrac{4}{-2} = -2 < 3$, true; $x = 3$ gives $7 < 3$, false; $x = 6$ gives $\tfrac{10}{4} = 2.5 < 3$, true. Multiplying by $(x - 2)$ instead would give $x + 4 < 3x - 6$, so $x > 5$, losing every solution below 2.
:::

::: q written d2 id=sei-28 sec=9 marks=4
The region $R$ is bounded by the curve $y = 4 - x^2$ and the line $y = x + 2$, including its boundaries.
(a) Find the coordinates of the points where the line meets the curve.
(b) Write down two inequalities that define $R$, and determine whether the point $(0, 3)$ lies in $R$.
--- markscheme
- M1 Solves $4 - x^2 = x + 2$, reaching $x^2 + x - 2 = 0$.
- A1 Points $(1, 3)$ and $(-2, 0)$.
- B1 $y \le 4 - x^2$ and $y \ge x + 2$.
- B1 Tests $(0, 3)$: $3 \le 4$ and $3 \ge 2$, so it lies in $R$.
--- model
(a) $4 - x^2 = x + 2$ gives $x^2 + x - 2 = 0$, so $(x + 2)(x - 1) = 0$ and $x = -2$ or $x = 1$. The points are $(-2, 0)$ and $(1, 3)$.

(b) Between $x = -2$ and $x = 1$ the curve is above the line (at $x = 0$: curve 4, line 2). So $R$ is defined by $y \le 4 - x^2$ and $y \ge x + 2$.

At $(0, 3)$: $3 \le 4$ and $3 \ge 2$, both true, so $(0, 3)$ lies in $R$.
--- explanation
A common slip is to reverse the roles of curve and line. Always check which graph is on top at a value between the intersection points.
:::
