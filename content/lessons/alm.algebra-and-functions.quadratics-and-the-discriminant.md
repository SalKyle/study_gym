---
id: alm.algebra-and-functions.quadratics-and-the-discriminant
title: Quadratics and the discriminant
version: 1
updated: 2026-12-27
minutes: 130
---
# Objectives
- Sketch the graph of any quadratic $y = ax^2 + bx + c$, showing its shape, intercepts, line of symmetry and turning point.
- Solve quadratic equations by factorising, by completing the square and by the quadratic formula, choosing the most efficient method and giving exact answers.
- Complete the square for $ax^2 + bx + c$ with any $a \ne 0$, and use the completed form to find the turning point, the range and the nature of the roots.
- Derive the quadratic formula, and state and prove the conditions on the discriminant $b^2 - 4ac$ for two distinct real roots, one repeated root and no real roots.
- Solve problems with an unknown constant: equal roots, real roots, no real roots, tangency of a line to a curve and the number of intersections.
- Solve quadratic equations in a function of the unknown, such as $x^4 - 5x^2 - 36 = 0$ or $x^{2/3} - 3x^{1/3} - 4 = 0$, rejecting impossible values.
- Prove inequalities such as $x^2 - 6x + 11 > 0$ for all real $x$ by completing the square.

# Prerequisites
- Expanding brackets and factorising simple quadratics with $a = 1$ (GCSE).
- Indices and surds: simplifying $\sqrt{40} = 2\sqrt{10}$, exact answers, and the substitution idea from disguised exponential equations.
- Solving linear inequalities, and the idea that a product of two factors is negative exactly when they have opposite signs.
- Plotting points and reading coordinates from a graph.

# Why quadratics matter
A **quadratic** is an expression of the form $ax^2 + bx + c$ with $a \ne 0$, and a quadratic equation is $ax^2 + bx + c = 0$. The condition $a \ne 0$ is not decoration: if $a = 0$ the expression is linear, and several results in this lesson (the formula, the discriminant) fail.

Quadratics are the first non-linear functions you study in depth, and they are everywhere in the course.

- **Pure mathematics.** Intersections of lines with curves and circles reduce to quadratics. Stationary points of cubics come from quadratic derivatives. Trigonometric equations such as $2\sin^2\theta - \sin\theta - 1 = 0$ and exponential equations such as $4^x - 6 \times 2^x - 16 = 0$ are quadratics in disguise. The circle equation $(x - a)^2 + (y - b)^2 = r^2$ is found by completing the square.
- **Mechanics.** Constant-acceleration motion gives $s = ut + \tfrac12 at^2$, so "when does the ball hit the ground?" is a quadratic equation, and "does it reach a height of 20 m?" is a discriminant question.
- **Modelling and optimisation.** Profit, area and height models are often quadratic, and the maximum or minimum is the turning point you find by completing the square.
- **Proof and inequalities.** The fact that a square is never negative, $(x - p)^2 \ge 0$, is behind the completed-square proofs in this lesson and behind classic inequalities such as $x^2 + y^2 \ge 2xy$.

**How it is examined.** Quadratics are AS (first-year) content on all three boards and appear on every pure paper. Typical questions: complete the square and deduce the turning point (3 to 5 marks); solve in exact form; find the values of $k$ for which an equation has equal, real or no real roots (4 to 6 marks, usually needing a quadratic inequality); show that a line is a tangent; solve a quadratic in a function of the unknown. Questions often say "show that", "give your answer in the form $p \pm q\sqrt r$" or "you must show detailed reasoning", so the calculator's equation solver can check but cannot replace the algebra.

Pause and predict: without solving, how can you tell that $x^2 + 4x + 7 = 0$ has no real solutions? Keep your idea in mind; the discriminant section turns it into a one-line test.

# The graph of a quadratic
**Shape.** The graph of $y = ax^2 + bx + c$ is a **parabola**. If $a > 0$ it opens upwards (a "U", with a minimum point); if $a < 0$ it opens downwards (an "∩", with a maximum point). The reason is that for large $|x|$ the $ax^2$ term dominates: when $x = 100$, $x^2 = 10\,000$ while $x$ is only 100, so the sign of $a$ decides whether $y$ heads to $+\infty$ or $-\infty$ at both ends.

**Key features of a sketch.** A good sketch shows:

1. the shape (U or ∩), from the sign of $a$;
2. the **$y$-intercept** $(0, c)$, found by putting $x = 0$;
3. the **$x$-intercepts** (roots), if any, found by solving $ax^2 + bx + c = 0$;
4. the **line of symmetry** $x = -\dfrac{b}{2a}$, which is halfway between the roots when there are two;
5. the **turning point** (vertex), which lies on the line of symmetry.

**Example.** $y = x^2 - 2x - 8 = (x - 4)(x + 2)$. It is a U shape; it crosses the $y$-axis at $(0, -8)$ and the $x$-axis at $x = 4$ and $x = -2$. The line of symmetry is halfway between the roots, $x = \tfrac{4 + (-2)}{2} = 1$, which agrees with $-\tfrac{b}{2a} = -\tfrac{-2}{2} = 1$. The turning point is at $x = 1$, $y = 1 - 2 - 8 = -9$, so it is the minimum point $(1, -9)$.

**Why the parabola is symmetric.** The completed-square form (in the section after next) shows that $y = a(x - h)^2 + k$. The value of $(x - h)^2$ is the same at $x = h + d$ and $x = h - d$, so the graph is symmetric about the vertical line $x = h$.

**Roots and the graph.** The real roots of $ax^2 + bx + c = 0$ are exactly the $x$-coordinates where the graph meets the $x$-axis. A parabola can meet the $x$-axis twice, touch it once (at its vertex), or miss it completely. These three pictures are the three cases of the discriminant.

::: viz plot x=-6:6 y=-10:10 | The curve is $y = ax^2 + bx + c$. First drag a from positive to negative and watch the U turn into an ∩; notice the graph becomes a straight line at $a = 0$, which is why a quadratic needs $a \ne 0$. Then set $a = 1$, $b = -2$ and move c: the curve slides up and down without changing shape, crossing the x-axis twice, touching it once at $c = 1$, then missing it. Finally move b and watch the vertex travel sideways, while the y-intercept stays at $c$.
y = a*x^2 + b*x + c
param a = 1 [-3, 3]
param b = -2 [-6, 6]
param c = -8 [-10, 10]
:::

**Sketching from the factorised form.** If $y = a(x - p)(x - q)$, the roots are $p$ and $q$ and the shape comes from $a$. For instance $y = -2(x - 1)(x - 5)$ is an ∩ through $(1, 0)$ and $(5, 0)$ with $y$-intercept $-2 \times (-1) \times (-5) = -10$, line of symmetry $x = 3$, and maximum point $(3, -2 \times 2 \times (-2)) = (3, 8)$.

Pause and predict: what is the line of symmetry of $y = 3x^2 + 12x - 1$? (It is $x = -\tfrac{12}{6} = -2$.)

# Solving by factorising
**The zero product property.** If $PQ = 0$ then $P = 0$ or $Q = 0$. This is the reason factorising solves equations: once $ax^2 + bx + c$ is written as a product of two linear factors, each factor gives a root. *Why it is true:* if $P \ne 0$, divide both sides of $PQ = 0$ by $P$ to get $Q = 0$. It works only for **zero**: $(x - 1)(x - 2) = 6$ does not give $x - 1 = 6$ or $x - 2 = 6$. Always rearrange to "$= 0$" first.

**Factorising with $a = 1$.** For $x^2 + bx + c$, find two numbers with product $c$ and sum $b$. For $x^2 - 2x - 8$: product $-8$, sum $-2$, so $-4$ and $2$, giving $(x - 4)(x + 2)$.

**Factorising with $a \ne 1$: the $ac$ method.** For $ax^2 + bx + c$, find two numbers with product $ac$ and sum $b$, split the middle term, and factorise in pairs. For $2x^2 + 7x + 3$: $ac = 6$, and $6 + 1 = 7$, so
$$2x^2 + 6x + x + 3 = 2x(x + 3) + 1(x + 3) = (2x + 1)(x + 3).$$
The roots are $x = -\tfrac12$ and $x = -3$. The method always works when the quadratic factorises over the integers, because if $ax^2 + bx + c = (px + q)(rx + s)$ then the two numbers are $ps$ and $qr$: their product is $pqrs = ac$ and their sum is $b$.

**Special forms.** Recognise these instantly:

- **Difference of two squares**: $4x^2 - 25 = (2x - 5)(2x + 5)$, roots $\pm\tfrac52$.
- **Perfect squares**: $x^2 - 6x + 9 = (x - 3)^2$, a repeated root $x = 3$.
- **No constant term**: $3x^2 - 12x = 3x(x - 4)$, roots $0$ and $4$.

**Never divide by $x$.** From $x^2 = 5x$, dividing by $x$ gives $x = 5$ and **loses** the root $x = 0$, because dividing by $x$ assumes $x \ne 0$. Instead write $x^2 - 5x = 0$, so $x(x - 5) = 0$, and $x = 0$ or $x = 5$. The same rule applies to any common factor that might be zero, such as dividing $\sin\theta\cos\theta = \sin\theta$ by $\sin\theta$ in trigonometry.

**When factorising fails.** Most quadratics do not factorise over the integers: $x^2 - 4x + 1$ has no integer pair with product 1 and sum $-4$. You need a method that always works, which is completing the square or the formula. A quick test: a quadratic with integer coefficients factorises over the integers (into factors with rational roots) exactly when $b^2 - 4ac$ is a perfect square. For $2x^2 + 7x + 3$ it is $49 - 24 = 25 = 5^2$; for $x^2 - 4x + 1$ it is $12$, not a square.

Pause and predict: factorise $6x^2 - x - 15$. (Product $-90$, sum $-1$: the numbers are $-10$ and $9$. Worked example 1 completes it.)

# Completing the square
Completing the square rewrites a quadratic so that $x$ appears only once, inside a squared bracket. It is the most important technique in the topic: it gives the turning point, the range, the formula and the discriminant, and later the centre and radius of a circle.

**The idea, algebraically.** Since $(x + p)^2 = x^2 + 2px + p^2$, any expression $x^2 + 2px$ is "a square with a piece missing":
$$x^2 + 2px = (x + p)^2 - p^2.$$
So to complete the square on $x^2 + bx$, **halve the coefficient of $x$**, put it in the bracket, and subtract its square:
$$x^2 + bx = \left(x + \frac{b}{2}\right)^2 - \frac{b^2}{4}.$$
For example $x^2 - 6x + 11 = (x - 3)^2 - 9 + 11 = (x - 3)^2 + 2$.

**The idea, geometrically.** Picture $x^2 + bx$ as an area: an $x$ by $x$ square plus a rectangle $x$ by $b$. Cut the rectangle in half lengthways and put one half along each of two sides of the square. The shape is now almost a square of side $x + \tfrac b2$, but a small corner square of side $\tfrac b2$, area $\tfrac{b^2}{4}$, is missing. "Completing the square" means adding that corner, and so we must subtract it again to keep the value unchanged. This is literally where the name comes from, and it is how mathematicians in Baghdad around 820 CE (al-Khwarizmi) solved quadratics, long before algebraic notation.

::: viz svg | The geometric meaning of $x^2 + bx = \left(x + \tfrac b2\right)^2 - \left(\tfrac b2\right)^2$. The large square has side $x$; the two strips each have area $\tfrac b2 x$, together $bx$. The small dashed corner, of side $\tfrac b2$, is the piece you add to complete the square, and therefore the piece you must subtract again. Trace each area with your finger and say the identity aloud.
<svg viewBox="0 0 320 300" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="14">
  <rect x="40" y="40" width="160" height="160" fill="none" stroke="currentColor" stroke-width="2"/>
  <text x="112" y="125" fill="currentColor">x²</text>
  <rect x="200" y="40" width="60" height="160" fill="none" stroke="currentColor" stroke-width="2"/>
  <text x="212" y="125" fill="currentColor">(b/2)x</text>
  <rect x="40" y="200" width="160" height="60" fill="none" stroke="currentColor" stroke-width="2"/>
  <text x="95" y="235" fill="currentColor">(b/2)x</text>
  <rect x="200" y="200" width="60" height="60" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="6 4"/>
  <text x="208" y="235" fill="currentColor">(b/2)²</text>
  <text x="112" y="30" fill="currentColor">x</text>
  <text x="218" y="30" fill="currentColor">b/2</text>
  <text x="18" y="125" fill="currentColor">x</text>
  <text x="8" y="235" fill="currentColor">b/2</text>
  <text x="70" y="290" fill="currentColor">whole square: (x + b/2)²</text>
</svg>
:::

**When $a \ne 1$.** Take the factor $a$ out of the $x^2$ and $x$ terms only, complete the square inside, then multiply back:
$$2x^2 - 12x + 23 = 2\left(x^2 - 6x\right) + 23 = 2\left[(x - 3)^2 - 9\right] + 23 = 2(x - 3)^2 + 5.$$
The common error is to forget that the $-9$ is inside the bracket and so is multiplied by 2, giving $-18$, not $-9$. For a negative $a$, take out the negative too:
$$5 + 4x - x^2 = -\left(x^2 - 4x\right) + 5 = -\left[(x - 2)^2 - 4\right] + 5 = 9 - (x - 2)^2.$$

**The general completed form.** For any $a \ne 0$,
$$ax^2 + bx + c = a\left(x + \frac{b}{2a}\right)^2 + c - \frac{b^2}{4a}.$$
Check by expanding: $a\left(x^2 + \tfrac{b}{a}x + \tfrac{b^2}{4a^2}\right) + c - \tfrac{b^2}{4a} = ax^2 + bx + c$.

**What the completed form tells you.** Write it as $y = a(x - h)^2 + k$, where $h = -\tfrac{b}{2a}$ and $k = c - \tfrac{b^2}{4a}$.

- The squared term $(x - h)^2$ is never negative and is zero only at $x = h$.
- If $a > 0$, then $y \ge k$, with equality only at $x = h$: the **minimum point** is $(h, k)$.
- If $a < 0$, then $y \le k$: the **maximum point** is $(h, k)$.
- The **line of symmetry** is $x = h$.
- The **range** of the function is $y \ge k$ (for $a > 0$) or $y \le k$ (for $a < 0$).
- The **roots**: if $a > 0$ and $k > 0$ the minimum value is positive, so there are no real roots; if $k = 0$ the vertex sits on the axis, one repeated root; if $k < 0$ there are two roots. (Reverse the inequalities for $a < 0$.)

So $2(x - 3)^2 + 5$ has minimum point $(3, 5)$, line of symmetry $x = 3$, range $y \ge 5$ and no real roots. And $9 - (x - 2)^2$ has maximum point $(2, 9)$, and roots where $(x - 2)^2 = 9$, at $x = -1$ and $x = 5$.

::: viz plot x=-6:6 y=-8:8 | The curve is $y = a(x - h)^2 + k$, the completed-square form. Move h and k and watch the vertex sit exactly at $(h, k)$ every time, so you can read the turning point straight from the form. Then make a negative: the vertex becomes a maximum. Notice that the sign of $(x - h)$ is the opposite of the number you see in the bracket: $(x - 3)^2$ has its vertex at $x = +3$.
y = a*(x - h)^2 + k
param a = 1 [-3, 3]
param h = 3 [-5, 5]
param k = -2 [-6, 6]
:::

**A numerical view.** Tabulate $y = x^2 - 6x + 11$ for $x = 0, 1, \ldots, 6$: the values are $11, 6, 3, 2, 3, 6, 11$. The symmetry about $x = 3$ and the minimum value 2 are visible straight away, and the differences from the minimum, $9, 4, 1, 0, 1, 4, 9$, are the perfect squares $(x - 3)^2$. Completing the square is the algebra that explains this table.

Pause and predict: complete the square for $x^2 + 5x + 1$. (Half of 5 is $\tfrac52$, so it is $\left(x + \tfrac52\right)^2 - \tfrac{25}{4} + 1 = \left(x + \tfrac52\right)^2 - \tfrac{21}{4}$.)

# The quadratic formula
**Derivation.** Completing the square on the general quadratic gives a formula that solves every quadratic equation. Every A-level student should be able to reproduce it, and it is a classic proof question.

::: viz steps | Deriving the quadratic formula by completing the square, for $ax^2 + bx + c = 0$ with $a \ne 0$. At each step, say what was done and why it is allowed before moving on.
**Divide by $a$** (allowed because $a \ne 0$):
$$x^2 + \frac{b}{a}x + \frac{c}{a} = 0.$$
--- step
**Complete the square** on $x^2 + \tfrac{b}{a}x$: half of $\tfrac ba$ is $\tfrac{b}{2a}$, so
$$\left(x + \frac{b}{2a}\right)^2 - \frac{b^2}{4a^2} + \frac{c}{a} = 0.$$
--- step
**Rearrange** with a common denominator $4a^2$:
$$\left(x + \frac{b}{2a}\right)^2 = \frac{b^2}{4a^2} - \frac{4ac}{4a^2} = \frac{b^2 - 4ac}{4a^2}.$$
--- step
**Take square roots** (possible in the real numbers only if $b^2 - 4ac \ge 0$), remembering both signs:
$$x + \frac{b}{2a} = \pm\frac{\sqrt{b^2 - 4ac}}{2a}.$$
(Here $\sqrt{4a^2} = 2|a|$, but the $\pm$ already covers both signs, so $2a$ can be written.)
--- step
**Solve for $x$**:
$$x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}.$$
This is the quadratic formula. The expression under the root, $b^2 - 4ac$, decides everything about the roots: it is the discriminant.
:::

**Using it.** Identify $a$, $b$, $c$ with their **signs**, substitute carefully (brackets around negative values), and simplify the surd. For $x^2 - 4x + 1 = 0$: $a = 1$, $b = -4$, $c = 1$, so
$$x = \frac{4 \pm \sqrt{16 - 4}}{2} = \frac{4 \pm \sqrt{12}}{2} = \frac{4 \pm 2\sqrt 3}{2} = 2 \pm \sqrt 3.$$
Notice the final simplification: $\sqrt{12} = 2\sqrt 3$, then every term is divided by 2. Questions often ask for "the form $p \pm q\sqrt r$", which this is.

**Which method?** Use the quickest that works:

- factorising, when $b^2 - 4ac$ is a perfect square and the factors are easy to see;
- completing the square, when $a = 1$ and $b$ is even, or when the question also wants the vertex;
- the formula, otherwise, and whenever exact surd answers are required.

All three are the same mathematics: the formula **is** the completed square done once and for all.

**Checking roots.** If the roots are $\alpha$ and $\beta$, then $ax^2 + bx + c = a(x - \alpha)(x - \beta)$, and comparing coefficients gives $\alpha + \beta = -\dfrac{b}{a}$ and $\alpha\beta = \dfrac{c}{a}$. For $x^2 - 4x + 1 = 0$: $(2 + \sqrt 3) + (2 - \sqrt 3) = 4$ and $(2 + \sqrt 3)(2 - \sqrt 3) = 1$. These relations are studied properly in Further Mathematics, but they make a quick check of any answer at A level.

Pause and predict: what does the formula give for $3x^2 + 4x - 2 = 0$? (The discriminant is $16 + 24 = 40$; worked example 3 finishes it.)

# The discriminant
**Definition.** The **discriminant** of $ax^2 + bx + c$ is
$$\Delta = b^2 - 4ac.$$
(Some books and OCR write $D$ or $\Delta$; the symbol does not matter, the expression does.)

**The three cases.** For a quadratic equation $ax^2 + bx + c = 0$ with real coefficients and $a \ne 0$:

| Discriminant | Roots | Graph of $y = ax^2 + bx + c$ |
|---|---|---|
| $b^2 - 4ac > 0$ | two distinct real roots | crosses the $x$-axis twice |
| $b^2 - 4ac = 0$ | one repeated (equal) real root, $x = -\tfrac{b}{2a}$ | touches the $x$-axis at its vertex |
| $b^2 - 4ac < 0$ | no real roots | does not meet the $x$-axis |

The phrase **real roots** means $b^2 - 4ac \ge 0$: it includes the repeated case. Exam questions distinguish "real roots" ($\ge 0$), "two distinct real roots" ($> 0$), "equal roots" or "a repeated root" ($= 0$) and "no real roots" ($< 0$). Reading which one is asked is worth marks.

**Proof of the three cases.** From the derivation, $ax^2 + bx + c = 0$ is equivalent to
$$\left(x + \frac{b}{2a}\right)^2 = \frac{b^2 - 4ac}{4a^2}.$$
The right side has denominator $4a^2 > 0$, so its sign is the sign of $b^2 - 4ac$.

- If $b^2 - 4ac > 0$, the right side is positive and has two different square roots, $\pm\tfrac{\sqrt{b^2 - 4ac}}{2a}$, giving two different values of $x$.
- If $b^2 - 4ac = 0$, the equation is $\left(x + \tfrac{b}{2a}\right)^2 = 0$, true only for $x = -\tfrac{b}{2a}$: one root.
- If $b^2 - 4ac < 0$, the right side is negative, but the left side is a square and so is never negative. No real $x$ works. $\blacksquare$

**A second way: through the vertex.** The vertex has $y$-coordinate $k = c - \tfrac{b^2}{4a} = -\tfrac{b^2 - 4ac}{4a}$. For $a > 0$ (a U shape) there are two roots exactly when the minimum is below the axis, $k < 0$, which is $b^2 - 4ac > 0$. The same argument, with inequalities reversed, works for $a < 0$. So the discriminant measures how far the vertex is from the $x$-axis, scaled by $-4a$.

**A third way: numerically.** For $y = x^2 - 2x + c$, the discriminant is $4 - 4c$. At $c = -3$ it is 16 (two roots, $3$ and $-1$); at $c = 1$ it is 0 (the repeated root $x = 1$); at $c = 2$ it is $-4$ (no real roots, and indeed the minimum value is $1$). The same number tells the same story three ways.

::: viz plot x=-4:6 y=-5:8 | The curve is $y = x^2 - 2x + c$ and the second line, $y = 4 - 4c$, is its discriminant drawn as a horizontal level so you can watch its sign. Slide c. While the discriminant line is above the x-axis, the parabola crosses the axis twice. At exactly $c = 1$ the discriminant is 0 and the parabola touches the axis at $x = 1$. For $c > 1$ the discriminant line drops below the axis and the parabola lifts clear of it.
y = x^2 - 2*x + c
y2 = 4 - 4*c
param c = -3 [-4, 4]
:::

**Examples.** $2x^2 + 3x + 5$: $\Delta = 9 - 40 = -31 < 0$, no real roots. $x^2 - 6x + 9$: $\Delta = 36 - 36 = 0$, repeated root $x = 3$. $3x^2 - 5x - 2$: $\Delta = 25 + 24 = 49 > 0$, two distinct roots, and since 49 is a perfect square they are rational: $(3x + 1)(x - 2)$, roots $-\tfrac13$ and $2$.

**A useful shortcut.** If $a$ and $c$ have opposite signs, then $-4ac > 0$, so $b^2 - 4ac > 0$ automatically: the equation has two distinct real roots without any calculation. Graphically, if $a > 0$ and $c < 0$, the U-shaped graph starts below the axis at $x = 0$ and must cross it on both sides.

Pause and predict: does $5x^2 + 17x - 3 = 0$ have real roots? (Yes, two distinct ones: $a$ and $c$ have opposite signs.)

# Problems with an unknown constant
The most common discriminant questions contain a letter such as $k$ in the coefficients, and ask for the values of $k$ that make the roots behave in a certain way. The method is always the same.

1. Rearrange to the form $ax^2 + bx + c = 0$ and identify $a$, $b$, $c$ as expressions in $k$.
2. Write the condition on $b^2 - 4ac$: $= 0$, $\ge 0$, $> 0$ or $< 0$.
3. Simplify to an equation or inequality in $k$, usually itself a quadratic.
4. Solve it. For an inequality, find the critical values, then use a sketch of the quadratic in $k$ to choose the inside or outside region.
5. Check any special values, especially where the coefficient of $x^2$ is zero.

**Equal roots.** Find $k$ such that $x^2 + kx + 9 = 0$ has equal roots: $k^2 - 36 = 0$, so $k = \pm 6$. Check: $x^2 + 6x + 9 = (x + 3)^2$. 

**No real roots: an inequality in $k$.** For $x^2 + kx + (k + 3) = 0$ to have no real roots, we need $k^2 - 4(k + 3) < 0$, that is $k^2 - 4k - 12 < 0$, or $(k - 6)(k + 2) < 0$. The graph of $y = (k - 6)(k + 2)$ is a U shape crossing the axis at $k = -2$ and $k = 6$; it is negative between them. So $-2 < k < 6$. Quadratic inequalities are covered fully in the lesson on simultaneous equations and inequalities; the key rule is "sketch, then read off", never "solve as if it were an equation and guess the direction".

::: viz numberline from=-6 to=10 int=no x=0 | Here x stands for k. Condition A is "the discriminant of $x^2 + kx + (k + 3)$ is negative", that is $k^2 - 4(k + 3) < 0$, and condition B is the answer $-2 < k < 6$. Drag k across the whole line. A and B switch on and off at exactly the same places, $k = -2$ and $k = 6$, which confirms the solution. Notice the endpoints are excluded: at $k = -2$ or $k = 6$ the roots are equal, not absent.
A: x^2 - 4*(x + 3) < 0
B: x > -2 and x < 6
:::

**When $k$ is in the $x^2$ coefficient.** For $kx^2 + 4x + (k - 3) = 0$, equal roots need $16 - 4k(k - 3) = 0$, which simplifies to $k^2 - 3k - 4 = 0$, so $k = 4$ or $k = -1$. Both are non-zero, so the equation really is quadratic in each case. If the working had produced $k = 0$, that value would have to be rejected: with $k = 0$ the equation is linear and has exactly one root whatever the discriminant says.

**Tangents and intersections.** To find where a line meets a curve, substitute the line into the curve. The resulting quadratic has two, one or no real roots exactly when the line crosses the curve twice, **touches** it (is a tangent), or misses it.

For example, for which values of $m$ is $y = mx - 2$ a tangent to $y = x^2 + 2x + 2$? Substituting, $x^2 + 2x + 2 = mx - 2$, so
$$x^2 + (2 - m)x + 4 = 0.$$
Tangency means one repeated root: $(2 - m)^2 - 16 = 0$, so $2 - m = \pm 4$, giving $m = -2$ or $m = 6$. With $m = 6$ the quadratic is $x^2 - 4x + 4 = (x - 2)^2$, touching at $(2, 10)$; with $m = -2$ it is $(x + 2)^2$, touching at $(-2, 2)$. Two tangents pass through $(0, -2)$, which makes sense: $(0, -2)$ lies below the U-shaped curve, and from such a point you can draw one tangent to each side.

**Counting intersections.** For the line $y = 2x + c$ and the curve $y = x^2 + 4x + 5$: substituting gives $x^2 + 2x + (5 - c) = 0$, with discriminant $4 - 4(5 - c) = 4c - 16$. So there are two intersection points if $c > 4$, one (a tangent) if $c = 4$, and none if $c < 4$.

**"Show that" variants.** Questions often reverse the logic: "Given that the equation has no real roots, show that $k^2 - 4k - 12 < 0$." Here the marks are for writing the discriminant condition and simplifying correctly; you are not asked to solve. Read the command word.

Pause and predict: for which $p$ does $x^2 - 6x + p = 0$ have two distinct real roots? ($36 - 4p > 0$, so $p < 9$.)

# Quadratics in a function of the unknown
Every board's specification names "solving quadratic equations in a function of the unknown". The idea is that an equation can be quadratic in some expression $u$ built from $x$, even though it is not quadratic in $x$ itself. Spot $u$, solve for $u$, then solve $u = \ldots$ for $x$, checking which values of $u$ are possible.

**Example 1: powers of $x^2$.** Solve $x^4 - 5x^2 - 36 = 0$. Since $x^4 = (x^2)^2$, let $u = x^2$:
$$u^2 - 5u - 36 = 0 \;\Rightarrow\; (u - 9)(u + 4) = 0 \;\Rightarrow\; u = 9 \text{ or } u = -4.$$
Now $x^2 = 9$ gives $x = \pm 3$. But $x^2 = -4$ has no real solutions, since a square is never negative. So the real solutions are $x = 3$ and $x = -3$. A quartic can have up to four real roots; this one has two, because one value of $u$ is impossible.

**Example 2: fractional powers.** Solve $x^{2/3} - 3x^{1/3} - 4 = 0$. Let $u = x^{1/3}$, so $u^2 = x^{2/3}$:
$$u^2 - 3u - 4 = 0 \;\Rightarrow\; (u - 4)(u + 1) = 0 \;\Rightarrow\; u = 4 \text{ or } u = -1.$$
Cubing, $x = 64$ or $x = -1$. Here a negative $u$ is fine, because a cube root can be negative: $\sqrt[3]{-1} = -1$. Compare $x - 5\sqrt x + 6 = 0$ from the indices lesson, where $u = \sqrt x$ must be non-negative.

**Example 3: exponentials.** $4^x - 6 \times 2^x - 16 = 0$ with $u = 2^x$ gives $u^2 - 6u - 16 = 0$, so $u = 8$ or $u = -2$. Only $u = 8$ is possible, since $2^x > 0$, so $x = 3$.

**Example 4: a repeated expression.** Solve $(x^2 + x)^2 - 8(x^2 + x) + 12 = 0$. Let $u = x^2 + x$: $u^2 - 8u + 12 = 0$, so $u = 2$ or $u = 6$. Then $x^2 + x - 2 = 0$ gives $x = 1$ or $x = -2$, and $x^2 + x - 6 = 0$ gives $x = 2$ or $x = -3$. Four solutions. Expanding the original would give a quartic, which is much harder to factorise directly.

**Example 5: reciprocals.** Solve $\dfrac{6}{x^2} - \dfrac{1}{x} - 1 = 0$. Let $u = \dfrac1x$: $6u^2 - u - 1 = 0$, so $(3u + 1)(2u - 1) = 0$, giving $u = -\tfrac13$ or $u = \tfrac12$, so $x = -3$ or $x = 2$. (Note $x \ne 0$ was required for the equation to make sense, and $u = 0$ never occurs here.)

**The restrictions to check.** After solving for $u$, ask what values $u$ can take: $x^2 \ge 0$; $\sqrt x \ge 0$; $b^x > 0$; $\sin x$ and $\cos x$ lie in $[-1, 1]$ (in trigonometry later); $\tfrac1x \ne 0$. Write a sentence rejecting any impossible value. Examiners give a mark for that sentence.

**The hidden quadratic.** Sometimes the substitution is not given, and the hard part is noticing it. Signs to look for: one power is exactly double another ($x^4$ and $x^2$; $x^{2/3}$ and $x^{1/3}$; $9^x = (3^x)^2$ and $3^x$; $x$ and $\sqrt x$), or the same bracket appears squared and unsquared.

Pause and predict: what substitution turns $2x - 7\sqrt x + 3 = 0$ into a quadratic, and which values of $x$ result? ($u = \sqrt x$ gives $2u^2 - 7u + 3 = 0$, so $u = 3$ or $\tfrac12$ and $x = 9$ or $\tfrac14$.)

# Ranges, maxima and positivity proofs
Completing the square proves facts about all real $x$ at once, because it rests on a single unbreakable fact: **a real square is never negative**.

**Proving an expression is always positive.** To prove $x^2 - 6x + 11 > 0$ for all real $x$:
$$x^2 - 6x + 11 = (x - 3)^2 + 2.$$
Since $(x - 3)^2 \ge 0$ for all real $x$, $(x - 3)^2 + 2 \ge 2 > 0$. $\blacksquare$ This is a complete proof. The discriminant gives an alternative: $\Delta = 36 - 44 = -8 < 0$ and $a = 1 > 0$, so the U-shaped graph lies entirely above the axis. Either argument is accepted; the completed square is better when the question also wants the minimum value.

**Maximum and minimum values.** The function $f(x) = 5 + 4x - x^2 = 9 - (x - 2)^2$ has maximum value 9, at $x = 2$, because $(x - 2)^2 \ge 0$ means $9 - (x - 2)^2 \le 9$. Its range is $f(x) \le 9$.

**Reciprocals of quadratics.** Because $x^2 - 6x + 11 \ge 2$, its reciprocal satisfies $0 < \dfrac{1}{x^2 - 6x + 11} \le \dfrac12$, with the maximum $\tfrac12$ at $x = 3$. Knowing the minimum of the denominator gives the maximum of the fraction.

**An optimisation example.** A rectangle has perimeter 20 cm. If one side is $x$ cm, the other is $10 - x$ cm, and the area is
$$A = x(10 - x) = 10x - x^2 = 25 - (x - 5)^2.$$
So the area is at most 25 cm², achieved when $x = 5$: the square. Calculus gives the same answer later, but completing the square needs no derivative.

**A classic inequality.** For all real $x$ and $y$, $(x - y)^2 \ge 0$, so $x^2 - 2xy + y^2 \ge 0$, so $x^2 + y^2 \ge 2xy$, with equality exactly when $x = y$. Putting $x = \sqrt a$ and $y = \sqrt b$ for positive $a$ and $b$ gives $\dfrac{a + b}{2} \ge \sqrt{ab}$: the arithmetic mean is at least the geometric mean. This short argument appears in proof questions and in TMUA and STEP papers.

**Using the discriminant as an inequality tool.** If a quadratic in $x$ is non-negative for **every** real $x$ and opens upwards, its discriminant must be $\le 0$ (otherwise it would dip below the axis between two roots). This turns "for all $x$" conditions into conditions on coefficients. For example, $x^2 + kx + 4 \ge 0$ for all real $x$ exactly when $k^2 - 16 \le 0$, that is $-4 \le k \le 4$.

Pause and predict: what is the minimum value of $2x^2 - 12x + 23$, and where does it occur? (It is $2(x - 3)^2 + 5$, so the minimum is 5 at $x = 3$.)

# How quadratics are examined
The question types, and the method for each:

- **Type 1: complete the square, then interpret.** "Write $2x^2 - 12x + 23$ in the form $a(x + b)^2 + c$. Hence state the coordinates of the turning point." Method: factor out $a$ from the $x$ terms, complete the square, multiply back carefully, then read the vertex as $(-b, c)$ in this notation (note the sign change). "Hence" means use the form you just found.
- **Type 2: solve in exact form.** Method: factorise if the discriminant is a perfect square, otherwise use the formula and simplify the surd fully, dividing every term by any common factor. Give answers in the requested form, such as $p \pm q\sqrt r$.
- **Type 3: roots condition with an unknown.** "Find the range of values of $k$ for which the equation has no real roots." Method: rearrange to $= 0$, write $b^2 - 4ac$ with the correct inequality, simplify, solve the resulting quadratic inequality with a sketch, and give the answer as an inequality or in set notation. Check any value making the $x^2$ coefficient zero.
- **Type 4: tangent or intersection.** Method: substitute to get one quadratic, use the discriminant ($= 0$ for a tangent), then find the point of contact by solving the repeated-root equation, $x = -\tfrac{b}{2a}$.
- **Type 5: quadratic in a function of the unknown.** Method: identify $u$, solve for $u$, reject impossible values with a reason, solve for $x$.
- **Type 6: sketch.** Method: shape from $a$, $y$-intercept, roots (or the statement that there are none), turning point from the completed square. Label all intercepts and the vertex with coordinates.
- **Type 7: prove for all $x$.** Method: complete the square and use "a square is never negative", or show the discriminant is negative and the leading coefficient positive.
- **Type 8: modelling.** A quadratic model of height, profit or area. Method: interpret the vertex as the maximum or minimum, the roots as times or break-even points, and comment on the model's validity (for instance, negative times are not meaningful).

**Notation and form.** Edexcel and AQA often write the target as $a(x + b)^2 + c$, OCR as $a(x + p)^2 + q$; the content is identical. When answers are ranges of $k$, both "$-2 < k < 6$" and "$\{k : -2 < k < 6\}$" are accepted; two separate regions should be written with "or" or with a union, such as $k < -2$ or $k > 6$, never as "$6 < k < -2$".

**Links to neighbouring topics.** **Indices and surds** supply exact answers and the disguised-quadratic substitution. **Simultaneous equations and inequalities** extend the discriminant method to line-curve intersections and develop quadratic inequalities fully. **Polynomials and the factor theorem** generalise factorising to cubics, often reducing them to a linear factor times a quadratic, whose discriminant then counts the remaining roots. **Graphs and transformations** explain $a(x - h)^2 + k$ as a stretch and a translation of $y = x^2$. **Coordinate geometry of circles** uses completing the square to find the centre and radius, and the discriminant to test whether a line is a tangent to a circle. **Differentiation** finds the same turning points as completing the square, and checking that the two methods agree is excellent practice.

Pause and predict: in "$a(x + b)^2 + c$" form, $2(x - 3)^2 + 5$ has $b = -3$. What are the coordinates of the turning point? ($(3, 5)$: the $x$-coordinate is $-b$.)

# Worked examples
::: example d1 | Factorising with a ≠ 1
Solve $6x^2 - x - 15 = 0$.
--- solution
Use the $ac$ method: $ac = 6 \times (-15) = -90$, and we need two numbers with product $-90$ and sum $-1$. These are $-10$ and $9$.

Split the middle term and factorise in pairs:
$$6x^2 - 10x + 9x - 15 = 2x(3x - 5) + 3(3x - 5) = (2x + 3)(3x - 5).$$
So $(2x + 3)(3x - 5) = 0$, and by the zero product property
$$x = -\frac32 \quad \text{or} \quad x = \frac53.$$

**Check.** The discriminant is $1 + 360 = 361 = 19^2$, a perfect square, which is why it factorised. Sum of roots $-\tfrac32 + \tfrac53 = \tfrac16 = -\tfrac{b}{a}$ and product $-\tfrac52 = \tfrac{c}{a}$. Both agree.
:::

::: example d2 | Completing the square and interpreting it
(a) Write $2x^2 - 12x + 23$ in the form $a(x + b)^2 + c$.
(b) Hence state the coordinates of the turning point of $y = 2x^2 - 12x + 23$, its line of symmetry, and the number of real roots of $2x^2 - 12x + 23 = 0$.
--- solution
(a) Factor 2 out of the $x$ terms only:
$$2x^2 - 12x + 23 = 2\left(x^2 - 6x\right) + 23.$$
Complete the square inside: $x^2 - 6x = (x - 3)^2 - 9$. So
$$2\left[(x - 3)^2 - 9\right] + 23 = 2(x - 3)^2 - 18 + 23 = 2(x - 3)^2 + 5.$$
So $a = 2$, $b = -3$, $c = 5$.

(b) Since $2(x - 3)^2 \ge 0$, with equality only at $x = 3$, the minimum value of $y$ is 5, at $x = 3$. The turning point is the minimum point $(3, 5)$, and the line of symmetry is $x = 3$.

The minimum value is positive, so the graph never reaches the $x$-axis: there are **no real roots**. (Check: $\Delta = 144 - 184 = -40 < 0$.)
:::

::: example d2 | Exact roots from the formula
Solve $3x^2 + 4x - 2 = 0$, giving your answers in the form $\dfrac{p \pm \sqrt q}{r}$, where $p$, $q$ and $r$ are integers.
--- solution
Here $a = 3$, $b = 4$, $c = -2$. The discriminant is $b^2 - 4ac = 16 - 4(3)(-2) = 16 + 24 = 40$.
$$x = \frac{-4 \pm \sqrt{40}}{6} = \frac{-4 \pm 2\sqrt{10}}{6} = \frac{-2 \pm \sqrt{10}}{3}.$$
So $p = -2$, $q = 10$, $r = 3$.

**Check.** $\dfrac{-2 + 3.1623}{3} \approx 0.3874$, and $3(0.3874)^2 + 4(0.3874) - 2 \approx 0.4503 + 1.5497 - 2 = 0.0000$. Sum of roots $-\tfrac43 = -\tfrac ba$. Note how $\sqrt{40} = 2\sqrt{10}$ allowed a common factor of 2 to cancel; leaving $\tfrac{-4 \pm \sqrt{40}}{6}$ would lose the final accuracy mark.
:::

::: example d2 | Equal roots with k in the leading coefficient
Find the values of $k$ for which $kx^2 + 4x + (k - 3) = 0$ has equal roots.
--- solution
Here $a = k$, $b = 4$, $c = k - 3$. Equal roots require $b^2 - 4ac = 0$:
$$16 - 4k(k - 3) = 0 \;\Rightarrow\; 16 - 4k^2 + 12k = 0 \;\Rightarrow\; k^2 - 3k - 4 = 0.$$
Factorising, $(k - 4)(k + 1) = 0$, so $k = 4$ or $k = -1$.

Both values are non-zero, so in each case the equation is genuinely quadratic.

**Check.** $k = 4$: $4x^2 + 4x + 1 = (2x + 1)^2$, repeated root $x = -\tfrac12$. $k = -1$: $-x^2 + 4x - 4 = -(x - 2)^2$, repeated root $x = 2$.
:::

::: example d3 | A range of k for no real roots
Find the set of values of $k$ for which the equation $x^2 + kx + k + 3 = 0$ has no real roots.
--- solution
Here $a = 1$, $b = k$, $c = k + 3$. No real roots requires $b^2 - 4ac < 0$:
$$k^2 - 4(k + 3) < 0 \;\Rightarrow\; k^2 - 4k - 12 < 0.$$
Critical values: $k^2 - 4k - 12 = (k - 6)(k + 2) = 0$, so $k = -2$ or $k = 6$.

The graph of $y = k^2 - 4k - 12$ is a U shape crossing the $k$-axis at $-2$ and $6$, so it is negative between them:
$$-2 < k < 6, \quad \text{that is} \quad \{k : -2 < k < 6\}.$$

**Check.** $k = 0$ (inside): $x^2 + 3 = 0$, no real roots. Correct. $k = 7$ (outside): $x^2 + 7x + 10 = (x + 2)(x + 5)$, real roots. Correct. At $k = 6$: $x^2 + 6x + 9 = (x + 3)^2$, equal roots, which is why the endpoints are excluded.
:::

::: example d3 | Real roots for every value of k
Prove that the equation $x^2 + (k - 3)x + (1 - k) = 0$ has two distinct real roots for every real value of $k$.
--- solution
Here $a = 1$, $b = k - 3$, $c = 1 - k$. The discriminant is
$$\Delta = (k - 3)^2 - 4(1 - k) = k^2 - 6k + 9 - 4 + 4k = k^2 - 2k + 5.$$
Complete the square:
$$k^2 - 2k + 5 = (k - 1)^2 + 4.$$
Since $(k - 1)^2 \ge 0$ for all real $k$, $\Delta \ge 4 > 0$ for all real $k$.

So the discriminant is always positive, and the equation has two distinct real roots for every real value of $k$. $\blacksquare$

**Comment.** This combines the two big ideas of the lesson: the discriminant turns "the equation has two roots" into "$\Delta > 0$", and completing the square proves "$\Delta > 0$ for all $k$". It is a very common final part of an AS question.
:::

::: stretch | A discriminant that is a sum of squares
Let $a$, $b$ and $c$ be real numbers. Prove that the equation
$$(x - a)(x - b) + (x - b)(x - c) + (x - c)(x - a) = 0$$
always has real roots, and that its roots are equal if and only if $a = b = c$.
--- solution
Expanding each product and collecting terms,
$$3x^2 - 2(a + b + c)x + (ab + bc + ca) = 0.$$
The coefficient of $x^2$ is 3, which is non-zero, so this is a genuine quadratic. Its discriminant is
$$\Delta = 4(a + b + c)^2 - 12(ab + bc + ca).$$
Expand $(a + b + c)^2 = a^2 + b^2 + c^2 + 2ab + 2bc + 2ca$:
$$\Delta = 4a^2 + 4b^2 + 4c^2 + 8(ab + bc + ca) - 12(ab + bc + ca) = 4\left(a^2 + b^2 + c^2 - ab - bc - ca\right).$$
Now use the identity
$$a^2 + b^2 + c^2 - ab - bc - ca = \tfrac12\left[(a - b)^2 + (b - c)^2 + (c - a)^2\right],$$
which you can check by expanding the right-hand side. So
$$\Delta = 2\left[(a - b)^2 + (b - c)^2 + (c - a)^2\right] \ge 0,$$
since each square is non-negative. Hence the equation always has real roots.

The roots are equal exactly when $\Delta = 0$. A sum of three non-negative squares is zero if and only if each square is zero, that is $a = b$, $b = c$ and $c = a$. So the roots are equal if and only if $a = b = c$ (and then the equation is $3(x - a)^2 = 0$). $\blacksquare$

**Comment.** Writing a discriminant as a sum of squares is a standard Olympiad and STEP technique. The same identity proves $a^2 + b^2 + c^2 \ge ab + bc + ca$ for all real $a$, $b$, $c$.
:::

# Common mistakes
- Forgetting that $a \ne 0$ is needed: a value of $k$ that makes the $x^2$ coefficient zero turns the equation into a linear one.
- Taking the wrong sign for $b$ or $c$ in the formula, such as using $b = 4$ for $x^2 - 4x + 1$. Write $a$, $b$, $c$ with their signs before substituting.
- Not dividing every term by the denominator: $\tfrac{4 \pm 2\sqrt 3}{2} = 2 \pm \sqrt 3$, not $4 \pm \sqrt 3$.
- In completing the square with $a \ne 1$, forgetting to multiply the subtracted square by $a$: $2[(x - 3)^2 - 9] = 2(x - 3)^2 - 18$.
- Reading the vertex of $(x - 3)^2 + 2$ as $(-3, 2)$. The $x$-coordinate is the value that makes the bracket zero, $x = 3$.
- Confusing "real roots" ($\ge 0$) with "two distinct real roots" ($> 0$).
- Solving $k^2 - 4k - 12 < 0$ as "$k < 6$ and $k < -2$", or writing two separate regions as $6 < k < -2$. Sketch the quadratic in $k$ first.
- Dividing both sides by $x$ (or by an expression that might be zero) and losing a root.
- Forgetting to reject impossible values in disguised quadratics, such as $x^2 = -4$ or $2^x = -2$.
- Using the zero product property on a non-zero right-hand side: $(x - 1)(x - 2) = 6$ needs expanding first.

# Exam technique
- Always rearrange to $ax^2 + bx + c = 0$ before factorising, using the formula or the discriminant.
- Write "$a = \ldots$, $b = \ldots$, $c = \ldots$" explicitly when there is a parameter; it earns method marks and prevents sign slips.
- For "hence" after completing the square, use the completed form: the vertex, the range or the sign of the minimum.
- For $k$ problems, state the condition in words and symbols ("no real roots, so $b^2 - 4ac < 0$"), then solve the inequality with a sketch and state the final set clearly.
- For a tangent, after setting $\Delta = 0$, find the point of contact from the repeated root $x = -\tfrac{b}{2a}$ and substitute back to get $y$.
- Give exact answers in the form asked, simplifying surds and cancelling common factors.
- In sketches, label every intercept and the turning point with coordinates, and make sure the curve is symmetric.
- Check answers quickly: substitute back, or use the sum and product of the roots.

# Board notes
- **AQA 7357**: Section B (Algebra and functions), B3: work with quadratic functions and their graphs; the discriminant of a quadratic function, including the conditions for real and repeated roots; completing the square; solution of quadratic equations, including solving quadratic equations in a function of the unknown. AS content assumed throughout the A level. AQA usually writes completed-square targets as $p(x + q)^2 + r$ or $a(x + b)^2 + c$.
- **Pearson Edexcel 9MA0**: Topic 2 (Algebra and functions), 2.3: the same content, with the discriminant written $b^2 - 4ac$. Questions often say "solutions relying entirely on calculator technology are not acceptable", and $k$-range questions frequently end with "giving your answer in set notation".
- **OCR H240**: Section 1.02: 1.02d (the discriminant, written $D$ or $\Delta$, and the conditions for real distinct, repeated and no real roots, related to the graph), 1.02e (completing the square to find the line of symmetry, turning point and nature of the roots) and 1.02f (solving quadratics, including in a function of the unknown, for example $x^4 - 5x^2 + 6 = 0$). OCR uses "In this question you must show detailed reasoning".
- Quadratic inequalities (needed to finish $k$-range questions) are AQA B5, Edexcel 2.5 and OCR 1.02g, taught in the simultaneous equations and inequalities lesson.
- The sum and product of roots ($\alpha + \beta = -\tfrac ba$, $\alpha\beta = \tfrac ca$) are Further Mathematics content; at A-level Mathematics use them only as a check.
- **TMUA** asks quick no-calculator discriminant questions in multiple-choice form, often combined with transformations or inequalities; **STEP** and **MAT** use sum-of-squares discriminant arguments like the stretch problem.

# Connections
- **Indices and surds**: exact roots, and the substitution method for equations such as $3^{2x+1} - 28 \times 3^x + 9 = 0$.
- **Simultaneous equations and inequalities**: line-curve intersections lead to a quadratic whose discriminant counts the intersection points; quadratic inequalities finish $k$-range problems.
- **Polynomials and the factor theorem**: a cubic with one known root factorises as a linear factor times a quadratic.
- **Graphs and transformations**: $y = a(x - h)^2 + k$ is $y = x^2$ stretched by factor $a$ and translated by $\binom{h}{k}$.
- **Circles**: completing the square in $x$ and $y$ finds the centre and radius; the discriminant tests tangency of a line to a circle.
- **Differentiation**: turning points found by $\tfrac{dy}{dx} = 0$ agree with the completed square.
- **Proof**: positivity and inequality proofs rely on "a square is never negative".

# Summary
- $y = ax^2 + bx + c$ ($a \ne 0$) is a parabola, U-shaped if $a > 0$ and ∩-shaped if $a < 0$, with $y$-intercept $c$ and line of symmetry $x = -\tfrac{b}{2a}$.
- Factorising uses the zero product property; the $ac$ method handles $a \ne 1$; never divide by $x$.
- $ax^2 + bx + c = a\left(x + \tfrac{b}{2a}\right)^2 + c - \tfrac{b^2}{4a}$. In $a(x - h)^2 + k$, the vertex is $(h, k)$, a minimum if $a > 0$.
- Completing the square on the general quadratic gives $x = \dfrac{-b \pm \sqrt{b^2 - 4ac}}{2a}$.
- Discriminant $b^2 - 4ac$: $> 0$ two distinct real roots, $= 0$ one repeated root, $< 0$ no real roots; "real roots" means $\ge 0$.
- With an unknown $k$: form the discriminant condition, solve it (often a quadratic inequality, by sketch), and check that the $x^2$ coefficient is non-zero.
- A line is a tangent to a curve when substitution gives a quadratic with discriminant 0.
- In disguised quadratics, solve for $u$ first and reject impossible values ($x^2 < 0$, $2^x \le 0$, $\sqrt x < 0$).
- "A square is never negative" proves positivity, maxima, minima and ranges.

# Sources
- AQA, A-level Mathematics specification 7357, Section 3.3 B: Algebra and functions, B3 (quadratic functions, discriminant, completing the square, quadratics in a function of the unknown). https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7357/specification/subject-content/b-algebra-and-functions
- Pearson Edexcel, A-level Mathematics specification 9MA0, Topic 2: Algebra and functions, 2.3.
- OCR, A-level Mathematics A specification H240, Section 1.02, references 1.02d, 1.02e and 1.02f; OCR Pure Mathematics Algebra delivery guide.
- TLMaths, A-level Maths, Year 1 Pure section B (Algebra and functions): quadratics, completing the square and discriminant videos.
- Maths Genie, A Level Maths (Edexcel 9MA0) videos: completing the square, the discriminant, quadratics in disguise.
- Underground Mathematics, quadratics resources (for example the "Quadratic solving sorter" and discriminant problems), for deeper problem-solving practice.
- STEP Support Programme, Foundation modules on quadratics and inequalities, for stretch problems in the style of the sum-of-squares question.

# Retrieval
Q: What are the three cases of the discriminant $b^2 - 4ac$?
A: $> 0$: two distinct real roots; $= 0$: one repeated root; $< 0$: no real roots.
Q: What does "the equation has real roots" mean in terms of the discriminant?
A: $b^2 - 4ac \ge 0$, which includes the equal-roots case.
Q: Complete the square for $x^2 - 6x + 11$.
A: $(x - 3)^2 + 2$, so the minimum is 2 at $x = 3$.
Q: What is the turning point of $y = a(x - h)^2 + k$?
A: $(h, k)$: a minimum if $a > 0$, a maximum if $a < 0$.
Q: Write $2x^2 - 12x + 23$ in completed-square form.
A: $2(x - 3)^2 + 5$.
Q: What is the line of symmetry of $y = ax^2 + bx + c$?
A: $x = -\dfrac{b}{2a}$.
Q: How do you find when a line is a tangent to a parabola?
A: Substitute the line into the curve to get one quadratic and set its discriminant equal to zero.
Q: Why must you check $k \ne 0$ when $k$ is the coefficient of $x^2$?
A: If $k = 0$ the equation is linear, not quadratic, and the discriminant conditions do not apply.
Q: What are the values of $k$ for which $x^2 + kx + k + 3 = 0$ has no real roots?
A: $-2 < k < 6$, from $k^2 - 4k - 12 < 0$.
Q: What are the real solutions of $x^4 - 5x^2 - 36 = 0$?
A: $x = \pm 3$; the other factor gives $x^2 = -4$, which has no real solutions.
Q: If $a$ and $c$ have opposite signs, what can you say about the roots of $ax^2 + bx + c = 0$?
A: There are two distinct real roots, because $-4ac > 0$ makes $b^2 - 4ac > 0$.
Q: How do you prove an expression like $x^2 - 6x + 11$ is positive for all real $x$?
A: Complete the square, $(x - 3)^2 + 2$, and use that a square is never negative, so it is at least 2.

# Questions
::: q mcq d1 id=qd-01 sec=1 kind=detail
Why does the definition of a quadratic $ax^2 + bx + c$ require $a \ne 0$?
- [ ] Because otherwise the constant term would vanish.
- [x] Because with $a = 0$ the expression is linear, and results such as the formula and the discriminant no longer apply.
- [ ] Because the quadratic formula would give complex roots.
- [ ] Because a parabola must pass through the origin.
- [ ] It is a convention with no mathematical effect.
--- explanation
With $a = 0$, $bx + c$ is linear, the formula divides by $2a = 0$, and the discriminant tells you nothing. The constant term is $c$, unrelated to $a$; parabolas need not pass through the origin.
:::

::: q mcq d1 id=qd-02 sec=2
What is the line of symmetry of $y = 3x^2 + 12x - 1$?
- [ ] $x = 2$
- [x] $x = -2$
- [ ] $x = -4$
- [ ] $x = 4$
- [ ] $x = -\tfrac{1}{6}$
--- explanation
$x = -\tfrac{b}{2a} = -\tfrac{12}{6} = -2$. $x = 2$ drops the minus sign; $x = -4$ divides by $a$ instead of $2a$.
:::

::: q mcq d2 id=qd-03 sec=2
Which describes the graph of $y = -2(x - 1)(x - 5)$?
- [ ] A U shape with minimum point $(3, -8)$ and $y$-intercept $10$.
- [x] An ∩ shape with maximum point $(3, 8)$ and $y$-intercept $-10$.
- [ ] An ∩ shape with maximum point $(3, 8)$ and $y$-intercept $10$.
- [ ] An ∩ shape with roots at $x = -1$ and $x = -5$.
- [ ] A U shape with roots at $x = 1$ and $x = 5$ and $y$-intercept $-10$.
--- explanation
$a = -2 < 0$ gives an ∩. Roots are $1$ and $5$, the symmetry line is $x = 3$, and $y(3) = -2(2)(-2) = 8$. At $x = 0$: $-2(-1)(-5) = -10$. Roots $-1$ and $-5$ come from misreading the factors.
:::

::: q mcq d1 id=qd-04 sec=3
A student solves $x^2 = 5x$ by dividing both sides by $x$ to get $x = 5$. What is wrong?
- [ ] Nothing; $x = 5$ is the only solution.
- [x] Dividing by $x$ assumes $x \ne 0$ and loses the solution $x = 0$.
- [ ] The equation has no real solutions.
- [ ] The solutions are $x = \pm\sqrt 5$.
- [ ] The student should have square rooted both sides to get $x = \sqrt{5x}$.
--- explanation
$x^2 - 5x = 0$ gives $x(x - 5) = 0$, so $x = 0$ or $x = 5$. Dividing by an expression that could be zero loses roots.
:::

::: q mcq d2 id=qd-05 sec=3 kind=detail
In the $ac$ method for factorising $2x^2 + 7x + 3$, which two numbers do you look for?
- [ ] Product 3 and sum 7
- [x] Product 6 and sum 7
- [ ] Product 7 and sum 6
- [ ] Product 2 and sum 3
- [ ] Product 21 and sum 2
--- explanation
The method seeks two numbers with product $ac = 2 \times 3 = 6$ and sum $b = 7$: they are 6 and 1, giving $(2x + 1)(x + 3)$. Product 3 is the $a = 1$ rule wrongly applied.
:::

::: q numeric d2 id=qd-06 sec=3 answer=2 tol=0
For how many of the following does $b^2 - 4ac$ come out as a perfect square, so that the quadratic factorises with rational roots: $2x^2 + 7x + 3$, $x^2 - 4x + 1$, $6x^2 - x - 15$, $x^2 + x + 1$?
--- explanation
The discriminants are $25$, $12$, $361$ and $-3$. Only $25 = 5^2$ and $361 = 19^2$ are perfect squares, so the answer is 2.
:::

::: q mcq d2 id=qd-07 sec=4
Which is $5 + 4x - x^2$ in completed-square form?
- [ ] $(x - 2)^2 + 1$
- [ ] $1 - (x - 2)^2$
- [x] $9 - (x - 2)^2$
- [ ] $9 - (x + 2)^2$
- [ ] $-(x - 2)^2 + 5$
--- explanation
$-(x^2 - 4x) + 5 = -[(x - 2)^2 - 4] + 5 = 9 - (x - 2)^2$. The option $1 - (x - 2)^2$ subtracts the 4 instead of adding it (the minus sign in front of the bracket flips it); $(x + 2)$ has the wrong sign inside.
:::

::: q mcq d2 id=qd-08 sec=4 kind=detail
A student writes $2x^2 - 12x + 23 = 2(x - 3)^2 - 9 + 23 = 2(x - 3)^2 + 14$. What is the error?
- [ ] The bracket should be $(x - 6)^2$.
- [x] The $-9$ is inside the factor of 2 and should be $-18$, giving $2(x - 3)^2 + 5$.
- [ ] The factor 2 should not be taken out.
- [ ] The bracket should be $(x + 3)^2$.
- [ ] There is no error.
--- explanation
$2(x^2 - 6x) = 2[(x - 3)^2 - 9] = 2(x - 3)^2 - 18$. This is the most common completing-the-square slip when $a \ne 1$.
:::

::: q numeric d2 id=qd-09 sec=4 kind=detail answer=5 tol=0
What is the minimum value of $2x^2 - 12x + 23$?
--- explanation
$2x^2 - 12x + 23 = 2(x - 3)^2 + 5$, and $2(x - 3)^2 \ge 0$, so the minimum is 5, at $x = 3$.
:::

::: q mcq d2 id=qd-10 sec=5
Solve $x^2 - 4x + 1 = 0$.
- [ ] $x = -2 \pm \sqrt 3$
- [x] $x = 2 \pm \sqrt 3$
- [ ] $x = 4 \pm \sqrt 3$
- [ ] $x = 2 \pm 2\sqrt 3$
- [ ] $x = 2 \pm \sqrt{12}$
--- explanation
$x = \tfrac{4 \pm \sqrt{12}}{2} = \tfrac{4 \pm 2\sqrt 3}{2} = 2 \pm \sqrt 3$. The option $4 \pm \sqrt 3$ divides only part of the numerator; $2 \pm 2\sqrt 3$ forgets to halve the surd; $-2 \pm \sqrt 3$ uses $b = 4$ instead of $-4$.
:::

::: q mcq d2 id=qd-11 sec=5 kind=detail
In the derivation of the quadratic formula, what is the first step and why is it allowed?
- [ ] Take square roots of both sides, allowed because both sides are positive.
- [x] Divide through by $a$, allowed because $a \ne 0$.
- [ ] Factorise, allowed because every quadratic factorises.
- [ ] Subtract $c$, allowed because $c \ne 0$.
- [ ] Multiply by $4a$, allowed because $a > 0$.
--- explanation
Dividing by $a$ gives a monic quadratic ready for completing the square; it needs only $a \ne 0$. (A variant multiplies by $4a$ first, which also only needs $a \ne 0$, not $a > 0$.)
:::

::: q mcq d1 id=qd-12 sec=6
How many real roots does $2x^2 + 3x + 5 = 0$ have?
- [x] None
- [ ] One
- [ ] Two
- [ ] Three
- [ ] It depends on $x$.
--- explanation
$b^2 - 4ac = 9 - 40 = -31 < 0$, so there are no real roots.
:::

::: q mcq d2 id=qd-13 sec=6 kind=detail
Which condition is "the equation has real roots"?
- [ ] $b^2 - 4ac > 0$
- [x] $b^2 - 4ac \ge 0$
- [ ] $b^2 - 4ac = 0$
- [ ] $b^2 - 4ac < 0$
- [ ] $b^2 - 4ac \ne 0$
--- explanation
"Real roots" includes the case of equal roots, so it is $\ge 0$. "Two distinct real roots" is $> 0$; "equal roots" is $= 0$.
:::

::: q mcq d2 id=qd-14 sec=6
Without any calculation of the discriminant, which equation must have two distinct real roots?
- [ ] $x^2 + 4x + 7 = 0$
- [ ] $3x^2 - 2x + 1 = 0$
- [x] $5x^2 + 17x - 3 = 0$
- [ ] $x^2 + 2x + 1 = 0$
- [ ] $-x^2 + x - 4 = 0$
--- explanation
In $5x^2 + 17x - 3$, $a$ and $c$ have opposite signs, so $-4ac > 0$ and $b^2 - 4ac > 0$. In the others $a$ and $c$ have the same sign, so the discriminant must be calculated ($x^2 + 2x + 1$ has equal roots; the rest have none).
:::

::: q numeric d2 id=qd-15 sec=7 answer=9 tol=0
The equation $x^2 - 6x + p = 0$ has two distinct real roots exactly when $p < N$. Find $N$.
--- explanation
$36 - 4p > 0$ gives $p < 9$, so $N = 9$.
:::

::: q mcq d2 id=qd-16 sec=7
For which values of $k$ does $x^2 + kx + 9 = 0$ have equal roots?
- [ ] $k = 3$ only
- [ ] $k = \pm 3$
- [x] $k = \pm 6$
- [ ] $k = 6$ only
- [ ] $k = \pm 36$
--- explanation
$k^2 - 36 = 0$, so $k = \pm 6$, giving $(x \pm 3)^2$. Taking only the positive root of $k^2 = 36$ loses $k = -6$.
:::

::: q mcq d3 id=qd-17 sec=7
For which values of $m$ is $y = mx - 2$ a tangent to $y = x^2 + 2x + 2$?
- [ ] $m = 2$ only
- [x] $m = -2$ or $m = 6$
- [ ] $m = 2$ or $m = -6$
- [ ] $m = \pm 4$
- [ ] No value of $m$
--- explanation
$x^2 + (2 - m)x + 4 = 0$ needs $(2 - m)^2 = 16$, so $2 - m = \pm 4$, giving $m = -2$ or $6$. The option $\pm 4$ stops at $2 - m = \pm 4$; $2$ or $-6$ makes a sign error in solving for $m$.
:::

::: q numeric d3 id=qd-18 sec=7 kind=detail answer=4 tol=0
The line $y = 2x + c$ is a tangent to the curve $y = x^2 + 4x + 5$. Find $c$.
--- explanation
$x^2 + 2x + (5 - c) = 0$ has discriminant $4 - 4(5 - c) = 4c - 16$, which is zero when $c = 4$. Then $(x + 1)^2 = 0$ and the point of contact is $(-1, 2)$.
:::

::: q mcq d2 id=qd-19 sec=8
What are the real solutions of $x^4 - 5x^2 - 36 = 0$?
- [ ] $x = \pm 3$ and $x = \pm 2$
- [x] $x = \pm 3$ only
- [ ] $x = 9$ and $x = -4$
- [ ] $x = 3$ only
- [ ] There are no real solutions.
--- explanation
With $u = x^2$: $(u - 9)(u + 4) = 0$. $x^2 = 9$ gives $\pm 3$; $x^2 = -4$ is impossible. $9$ and $-4$ are values of $u$, not $x$; $\pm 2$ wrongly takes square roots of $4$ instead of rejecting $-4$.
:::

::: q mcq d2 id=qd-20 sec=8
Solve $x^{2/3} - 3x^{1/3} - 4 = 0$.
- [ ] $x = 64$ only, because $x^{1/3}$ cannot be negative.
- [x] $x = 64$ or $x = -1$
- [ ] $x = 4$ or $x = -1$
- [ ] $x = 16$ or $x = 1$
- [ ] $x = 64$ or $x = 1$
--- explanation
$u = x^{1/3}$ gives $u = 4$ or $u = -1$, and cubing gives $x = 64$ or $x = -1$. A real cube root can be negative, unlike a square root. $4$ and $-1$ are values of $u$.
:::

::: q numeric d3 id=qd-21 sec=8 answer=5 tol=0
How many real values of $x$ satisfy $\left(x^2 - 5x + 5\right)^{x^2 - 9x + 20} = 1$? (Consider: the index is zero; the base is 1; the base is $-1$ with an even integer index.)
--- explanation
Index zero: $x^2 - 9x + 20 = 0$ gives $x = 4, 5$ (the base is $1$ and $5$, both non-zero). Base 1: $x^2 - 5x + 4 = 0$ gives $x = 1, 4$. Base $-1$: $x^2 - 5x + 6 = 0$ gives $x = 2, 3$, with indices $6$ and $2$, both even. The distinct solutions are $1, 2, 3, 4, 5$: five values.
:::

::: q mcq d2 id=qd-22 sec=9
What is the largest value of $\dfrac{1}{x^2 - 6x + 11}$ for real $x$?
- [ ] $\tfrac{1}{11}$
- [x] $\tfrac12$
- [ ] $2$
- [ ] $1$
- [ ] It has no largest value.
--- explanation
$x^2 - 6x + 11 = (x - 3)^2 + 2 \ge 2$, so the fraction is at most $\tfrac12$, at $x = 3$. $\tfrac1{11}$ is the value at $x = 0$, not the maximum.
:::

::: q mcq d3 id=qd-23 sec=9
For which values of $k$ is $x^2 + kx + 4 \ge 0$ for every real $x$?
- [ ] $k > 4$ or $k < -4$
- [ ] $-4 < k < 4$ only
- [x] $-4 \le k \le 4$
- [ ] $k \ge 0$
- [ ] All real $k$
--- explanation
An upward parabola is never negative exactly when it has at most one root: $k^2 - 16 \le 0$, so $-4 \le k \le 4$. The endpoints are included because at $k = \pm 4$ the expression is $(x \pm 2)^2 \ge 0$.
:::

::: q mcq d2 id=qd-24 sec=10
A question says: "Write $x^2 + 8x + 3$ in the form $(x + p)^2 + q$. Hence state the coordinates of the turning point of $y = x^2 + 8x + 3$." What is the turning point?
- [ ] $(4, -13)$
- [x] $(-4, -13)$
- [ ] $(-4, 19)$
- [ ] $(-8, 3)$
- [ ] $(4, 13)$
--- explanation
$(x + 4)^2 - 16 + 3 = (x + 4)^2 - 13$, so $p = 4$, $q = -13$ and the turning point is $(-p, q) = (-4, -13)$. $(4, -13)$ forgets that the bracket $(x + 4)$ is zero at $x = -4$; $19$ adds the 16.
:::

::: q written d2 id=qd-25 sec=4 marks=5
(a) Write $3x^2 + 12x + 7$ in the form $a(x + b)^2 + c$, where $a$, $b$ and $c$ are integers.
(b) Hence state the coordinates of the turning point of $y = 3x^2 + 12x + 7$ and the range of the function.
--- markscheme
- M1 Takes out the factor 3 from the $x$ terms: $3(x^2 + 4x) + 7$.
- M1 Completes the square inside: $3[(x + 2)^2 - 4] + 7$.
- A1 $3(x + 2)^2 - 5$, so $a = 3$, $b = 2$, $c = -5$.
- B1 Turning point $(-2, -5)$, a minimum.
- B1 Range $y \ge -5$ (follow through from their $c$).
--- model
(a) $3x^2 + 12x + 7 = 3(x^2 + 4x) + 7 = 3[(x + 2)^2 - 4] + 7 = 3(x + 2)^2 - 12 + 7 = 3(x + 2)^2 - 5$. So $a = 3$, $b = 2$, $c = -5$.

(b) Since $3(x + 2)^2 \ge 0$, with equality at $x = -2$, the minimum point is $(-2, -5)$, and the range is $y \ge -5$.
--- explanation
Check by the formula for the vertex: $x = -\tfrac{12}{6} = -2$ and $y = 12 - 24 + 7 = -5$.
:::

::: q written d3 id=qd-26 sec=7 marks=6
The equation $(k + 1)x^2 + 4kx + 9 = 0$, where $k$ is a constant and $k \ne -1$, has no real roots. Find the set of possible values of $k$.
--- markscheme
- B1 Identifies $a = k + 1$, $b = 4k$, $c = 9$.
- M1 Uses $b^2 - 4ac < 0$: $16k^2 - 36(k + 1) < 0$.
- A1 Simplifies to $4k^2 - 9k - 9 < 0$.
- M1 Finds critical values by solving $4k^2 - 9k - 9 = 0$: $(4k + 3)(k - 3) = 0$.
- A1 Critical values $k = -\tfrac34$ and $k = 3$.
- A1 $-\tfrac34 < k < 3$ (the "inside" region), noting $k = -1$ is not in this interval.
--- model
Here $a = k + 1$, $b = 4k$, $c = 9$. No real roots requires $b^2 - 4ac < 0$:
$$16k^2 - 36(k + 1) < 0 \;\Rightarrow\; 16k^2 - 36k - 36 < 0 \;\Rightarrow\; 4k^2 - 9k - 9 < 0.$$
Critical values: $(4k + 3)(k - 3) = 0$, so $k = -\tfrac34$ or $k = 3$. The quadratic in $k$ is U-shaped, so it is negative between its roots: $-\tfrac34 < k < 3$. This interval does not contain $k = -1$, so the equation is quadratic throughout. The set is $\{k : -\tfrac34 < k < 3\}$.
--- explanation
Check $k = 0$: $x^2 + 9 = 0$, no real roots. Check $k = 4$: $5x^2 + 16x + 9$ has discriminant $256 - 180 = 76 > 0$, real roots. Correct on both sides.
:::

::: q written d2 id=qd-27 sec=9 marks=3
Prove that $x^2 + 10x + 27 > 0$ for all real values of $x$.
--- markscheme
- M1 Completes the square: $(x + 5)^2 + 2$ (or finds $\Delta = 100 - 108 = -8$).
- A1 States $(x + 5)^2 \ge 0$ for all real $x$ (or $\Delta < 0$ and the coefficient of $x^2$ is positive).
- A1 Concludes $(x + 5)^2 + 2 \ge 2 > 0$ for all real $x$.
--- model
$x^2 + 10x + 27 = (x + 5)^2 - 25 + 27 = (x + 5)^2 + 2$. Since $(x + 5)^2 \ge 0$ for all real $x$, $(x + 5)^2 + 2 \ge 2 > 0$. Hence $x^2 + 10x + 27 > 0$ for all real $x$. $\blacksquare$
--- explanation
The discriminant route needs both facts: $\Delta < 0$ (no roots) and $a > 0$ (U shape above the axis). $\Delta < 0$ alone would also fit an ∩ shape lying entirely below the axis.
:::

::: q written d3 id=qd-28 sec=8 marks=5
Solve $(x^2 + x)^2 - 8(x^2 + x) + 12 = 0$.
--- markscheme
- M1 Substitutes $u = x^2 + x$ to obtain $u^2 - 8u + 12 = 0$.
- A1 $u = 2$ or $u = 6$.
- M1 Forms and solves $x^2 + x - 2 = 0$ and $x^2 + x - 6 = 0$.
- A1 $x = 1$ or $x = -2$ from the first.
- A1 $x = 2$ or $x = -3$ from the second.
--- model
Let $u = x^2 + x$. Then $u^2 - 8u + 12 = 0$, so $(u - 2)(u - 6) = 0$ and $u = 2$ or $u = 6$.

If $x^2 + x = 2$: $x^2 + x - 2 = (x + 2)(x - 1) = 0$, so $x = 1$ or $x = -2$.

If $x^2 + x = 6$: $x^2 + x - 6 = (x + 3)(x - 2) = 0$, so $x = 2$ or $x = -3$.

The solutions are $x = -3, -2, 1, 2$.
--- explanation
Both values of $u$ are possible here, because $x^2 + x = (x + \tfrac12)^2 - \tfrac14$ can take any value $\ge -\tfrac14$, and both 2 and 6 exceed $-\tfrac14$.
:::
