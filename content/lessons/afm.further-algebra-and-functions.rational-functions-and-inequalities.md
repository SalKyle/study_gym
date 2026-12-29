---
id: afm.further-algebra-and-functions.rational-functions-and-inequalities
title: Rational functions and inequalities
version: 1
updated: 2026-12-29
minutes: 120
---
# Objectives
- Solve cubic and quartic inequalities with a sign diagram, including repeated roots.
- Solve inequalities involving rational expressions, such as $\frac{2x}{x-1} \le x + 1$, without ever multiplying by an expression whose sign is unknown.
- Solve inequalities involving the modulus, by cases, by squaring when that is legitimate, and by graphs.
- Sketch $y = |f(x)|$ and $y = \frac{1}{f(x)}$ from the graph of $y = f(x)$.
- Sketch graphs of $y = \frac{ax+b}{cx+d}$ and of quadratic over quadratic or quadratic over linear functions, with all asymptotes (vertical, horizontal and oblique), intercepts and points where the curve crosses an asymptote, including degenerate cases with a common factor.
- Find the range and the stationary points of such functions using quadratic theory (the discriminant), without calculus.
- Set out solutions in the way mark schemes reward, especially when a question says "use algebra" or "hence".

# Prerequisites
- Factorising quadratics and cubics, the factor theorem and the quadratic formula (A-level Mathematics).
- The discriminant $b^2 - 4ac$ and what its sign says about the roots of a quadratic.
- Sketching polynomials from their roots, and graph transformations $y = f(x) + a$, $y = af(x)$, $y = f(x + a)$.
- Algebraic division and partial fractions.
- The modulus function $|x|$ and its graph.

# Why rational functions and inequalities matter
A **rational function** is a quotient of two polynomials, such as
$$y = \frac{2x+1}{x-3}, \qquad y = \frac{x}{(x-1)(x-4)}, \qquad y = \frac{x^2 - 2x + 5}{x - 1}.$$
They are the simplest functions that can "blow up": wherever the denominator is zero the function is undefined, and near such a point its values can become arbitrarily large. They appear whenever one quantity is divided by another. The average cost of producing $x$ items, $\frac{\text{fixed cost} + \text{cost per item} \times x}{x}$, is rational; so is the speed-up of a program when $x$ processors share a task with a serial part (Amdahl's law, $\frac{1}{s + \frac{1-s}{x}}$); so are lens equations, resistances in parallel and the transfer functions engineers use for filters.

Inequalities are the other half of this lesson. Solving $f(x) > 0$ is the same as asking where a graph lies above the axis, and the central difficulty with rational inequalities is one rule that every student breaks at least once: **you may multiply an inequality only by a quantity whose sign you know**. Multiplying by $x - 1$ when $x - 1$ might be negative silently reverses the inequality for half the values of $x$, and the resulting answer is wrong. This lesson gives three safe methods and shows when each is quickest.

**Where it is examined.** The content is spread differently across the boards.
- **AQA 7367** has the most, all compulsory: D8 (inequalities involving cubic and quartic polynomials), D9 (inequalities of the form $\frac{ax+b}{cx+d} < ex + f$), D10 (modulus of functions and associated inequalities), D11 (graphs of $y = |f(x)|$ and $y = \frac{1}{f(x)}$), D12 (graphs of $\frac{ax+b}{cx+d}$ with asymptotes, intercepts and associated inequalities), D13 (graphs of quadratic over quadratic functions, including degenerate cases and oblique asymptotes) and D14 (range and stationary points by quadratic theory, not calculus).
- **Edexcel 9FM0** puts inequalities in the optional **Further Pure 1** paper, item 7.1: "the manipulation and solution of algebraic inequalities and inequations, including those involving the modulus sign", with examples such as $\frac{1}{x-a} > \frac{x}{x-b}$.
- **OCR H245** has no separate Pure Core content statement for these graphs or inequalities; they are assumed tools from A-level Mathematics, and "asymptotes" appear in OCR's definition of what a sketch should show.

Typical questions: solve an inequality "using algebra" (5 to 7 marks); sketch a rational function and state its asymptotes (3 to 5 marks); show that a curve takes no values in some interval and find its stationary points (5 to 7 marks); use a sketch to solve an inequality.

Pause and predict: where is $\frac{x+3}{x-2}$ positive? Think about the signs of the top and bottom separately before reading on.

# Polynomial inequalities
**The sign diagram.** A polynomial can only change sign where it is zero, because it is continuous. So to solve $p(x) > 0$:
1. Rearrange so that one side is $0$. Never divide by a variable.
2. Factorise $p(x)$ completely, finding all its real roots (the **critical values**).
3. Mark the critical values on a number line. In each interval between them, $p(x)$ has one sign; find it from a single test value or by counting negative factors.
4. Read off the intervals with the required sign. Use strict or non-strict end points to match the inequality.

**Example.** Solve $x^3 - 2x^2 - 5x + 6 > 0$. By the factor theorem, $p(1) = 1 - 2 - 5 + 6 = 0$, so $(x - 1)$ is a factor, and division gives
$$x^3 - 2x^2 - 5x + 6 = (x - 1)(x^2 - x - 6) = (x - 1)(x + 2)(x - 3).$$
The critical values are $-2$, $1$ and $3$. For large positive $x$ all three factors are positive, so $p > 0$ on $x > 3$. Moving left past each simple root, exactly one factor changes sign, so the sign of $p$ alternates: negative on $(1, 3)$, positive on $(-2, 1)$, negative on $x < -2$. Hence $p(x) > 0$ for $-2 < x < 1$ or $x > 3$.

**The graph view.** This is just the curve: a positive cubic rises from bottom left to top right, crossing the axis at each simple root. The solution is where the curve is above the axis. Sketching the graph is a quick check of any sign diagram.

**Repeated roots do not change the sign.** A squared factor $(x - a)^2$ is never negative, so the polynomial does **not** change sign at a root of even multiplicity: the graph touches the axis and turns back. For example $(x - 2)^2(x + 1) > 0$ holds for $x > -1$ **except** $x = 2$, where the expression is zero. The answer is "$-1 < x < 2$ or $x > 2$", and leaving out $x \ne 2$ loses the accuracy mark. A root of odd multiplicity (simple, cubed, ...) does change the sign.

::: viz numberline from=-4 to=5 int=no | Two inequalities. A is $(x+2)(x-1)(x-3) > 0$ and B is $(x-2)^2(x+1) > 0$. Drag the marker through each critical value. A switches between true and false at $-2$, $1$ and $3$; B switches only at $-1$, and is false at the single point $x = 2$, where the repeated root makes the expression zero without changing its sign.
A: (x + 2)*(x - 1)*(x - 3) > 0
B: (x - 2)^2*(x + 1) > 0
:::

**Quartics in disguise.** Many quartics are quadratics in $x^2$. To solve $x^4 - 5x^2 + 4 < 0$, factorise as $(x^2 - 1)(x^2 - 4) = (x - 1)(x + 1)(x - 2)(x + 2)$, giving four simple critical values $-2, -1, 1, 2$; the quartic is positive outside $[-2, 2]$ and alternates sign between, so the solution is $-2 < x < -1$ or $1 < x < 2$. Alternatively, put $u = x^2$: $(u - 1)(u - 4) < 0$ gives $1 < u < 4$, that is $1 < x^2 < 4$, which gives the same two intervals. The second route is neat, but be careful to take both the positive and negative square roots.

**Factors that are always positive.** If a quadratic factor has a negative discriminant, such as $x^2 + x + 1$, it has no real roots and never changes sign; since its leading coefficient is positive it is always positive, and it can be ignored when deciding signs (but not cancelled from an equation without comment). For example, $(x - 3)(x^2 + x + 1) \ge 0$ holds exactly when $x \ge 3$.

Pause and predict: how many integers $x$ with $-5 \le x \le 5$ satisfy $(x + 3)(x - 1)(x - 4) \le 0$?

# Rational inequalities
**The rule.** If $c > 0$ then $a < b \iff ac < bc$; if $c < 0$ then $a < b \iff ac > bc$. So multiplying by an expression like $x - 2$, which is positive for some $x$ and negative for others, cannot be done in one step. Three safe methods follow. All give the same answer; choose the one that fits the question.

**Method 1: collect on one side and use a sign diagram.** Take the example from the prediction, extended: solve $\frac{x+3}{x-2} > 2$. Subtract $2$ and combine over a common denominator:
$$\frac{x+3}{x-2} - 2 > 0 \iff \frac{x + 3 - 2(x - 2)}{x - 2} > 0 \iff \frac{7 - x}{x - 2} > 0.$$
The critical values are where the **numerator** is zero ($x = 7$) and where the **denominator** is zero ($x = 2$). The quotient can only change sign at these. Test the intervals: for $x > 7$ the top is negative and the bottom positive, so the quotient is negative; for $2 < x < 7$ both are positive; for $x < 2$ the top is positive and the bottom negative. So the solution is $2 < x < 7$. The end point $x = 2$ is always excluded, because the expression is undefined there, even for a $\ge$ inequality.

**Method 2: multiply by the square of the denominator.** $(x - 2)^2$ is positive for every $x \ne 2$, so multiplying by it is safe:
$$\frac{x+3}{x-2} > 2 \iff (x + 3)(x - 2) > 2(x - 2)^2 \quad (x \ne 2).$$
Rearrange so that one side is zero and **factorise; do not expand**:
$$(x - 2)\left[(x + 3) - 2(x - 2)\right] > 0 \iff (x - 2)(7 - x) > 0 \iff 2 < x < 7.$$
This is the method mark schemes describe most often for "use algebra", because it turns a rational inequality into a polynomial one. The key move is taking out the common factor $(x - 2)$ rather than multiplying everything out into a quartic.

**Method 3: graphs.** Sketch $y = \frac{x+3}{x-2}$ (a rectangular hyperbola with asymptotes $x = 2$ and $y = 1$, see later) and the line $y = 2$, find where they meet by solving the equation, and read off where the curve is above the line. Graphs give insight and a check, but when the question says "use algebra" the graph alone does not earn the marks.

**The hardest idea, step by step.** A full example where the right-hand side is not a constant, the type in AQA's D9 and Edexcel's 7.1.

::: viz steps | Solve $\dfrac{2x}{x-1} \le x + 1$. Predict each step before revealing it.
**Why not just multiply by $x - 1$?** For $x > 1$ that would keep the inequality the right way round, but for $x < 1$ it would reverse it. One step cannot handle both, so collect terms on one side instead.
--- step
**One side zero.** $\dfrac{2x}{x-1} - (x+1) \le 0 \iff \dfrac{2x - (x+1)(x-1)}{x - 1} \le 0 \iff \dfrac{-x^2 + 2x + 1}{x - 1} \le 0$.
--- step
**Tidy the sign.** Multiply by $-1$ (a known negative number, so reverse the inequality): $\dfrac{x^2 - 2x - 1}{x - 1} \ge 0$.
--- step
**Critical values.** Numerator zero: $x = 1 \pm \sqrt2$, about $-0.414$ and $2.414$. Denominator zero: $x = 1$. Order: $1 - \sqrt2 < 1 < 1 + \sqrt2$.
--- step
**Signs.** For $x > 1 + \sqrt2$: top $+$, bottom $+$, quotient $+$. For $1 < x < 1 + \sqrt2$: top $-$, bottom $+$, quotient $-$. For $1 - \sqrt2 < x < 1$: top $-$, bottom $-$, quotient $+$. For $x < 1 - \sqrt2$: top $+$, bottom $-$, quotient $-$.
--- step
**Answer.** $1 - \sqrt2 \le x < 1$ or $x \ge 1 + \sqrt2$. The roots of the numerator are included (the quotient is $0$ there, and $\ge 0$ allows that); $x = 1$ is excluded because the original expression is undefined.
:::

**Check with a test value.** Take $x = 0$, which the answer includes: $\frac{0}{-1} = 0 \le 1$. True. Take $x = 2$, which it excludes: $\frac{4}{1} = 4 \le 3$? False. One or two test values in different intervals catch almost every sign slip.

**Fractions on both sides.** For an inequality such as $\frac{x}{x+2} > \frac{1}{x-1}$, subtract to get a single fraction, $\frac{x(x-1) - (x+2)}{(x+2)(x-1)} > 0$, that is $\frac{x^2 - 2x - 2}{(x+2)(x-1)} > 0$, with four critical values $-2$, $1 - \sqrt3$, $1$, $1 + \sqrt3$; or multiply both sides by $(x + 2)^2(x - 1)^2$ and take out the common factor $(x + 2)(x - 1)$. Either way you get four intervals to check, and the signs alternate because every critical value is a simple root of the numerator or denominator.

**Inequations.** Edexcel's phrase "inequations" includes statements with $\ne$; and the solution to $\frac{1}{x - 3} \ne 0$ is all $x \ne 3$, since the quotient is never zero. A strict inequality never includes a critical value; a non-strict one includes the zeros of the numerator but never the zeros of the denominator.

Pause and predict: how many integers satisfy $\frac{3}{x - 1} \ge 1$?

# Modulus inequalities
Recall $|a| = a$ if $a \ge 0$ and $|a| = -a$ if $a < 0$. Geometrically $|a - b|$ is the distance between $a$ and $b$ on the number line. Three methods handle modulus inequalities.

**Method 1: the standard equivalences.** For $k > 0$:
$$|u| < k \iff -k < u < k, \qquad |u| > k \iff u < -k \text{ or } u > k.$$
These remain true when $k$ is replaced by an expression $g(x)$: $|u| < g(x) \iff -g(x) < u < g(x)$ (if $g(x) \le 0$ both sides of the equivalence are false, so it still holds). For example $|x^2 - 2x| < 3 \iff -3 < x^2 - 2x < 3$. The left part, $x^2 - 2x + 3 > 0$, is always true (discriminant $4 - 12 < 0$); the right part, $x^2 - 2x - 3 < 0$, gives $(x - 3)(x + 1) < 0$, that is $-1 < x < 3$. So the solution is $-1 < x < 3$.

**Example with a variable right-hand side.** Solve $|x^2 - 4| < 3x$. This means $-3x < x^2 - 4 < 3x$, two quadratic inequalities that must both hold:
- $x^2 - 4 < 3x \iff x^2 - 3x - 4 < 0 \iff (x - 4)(x + 1) < 0 \iff -1 < x < 4$;
- $x^2 - 4 > -3x \iff x^2 + 3x - 4 > 0 \iff (x + 4)(x - 1) > 0 \iff x < -4 \text{ or } x > 1$.

Both: $1 < x < 4$. Notice that every solution has $3x > 0$, as it must, since a modulus cannot be less than a negative number.

**Method 2: squaring, when both sides are non-negative.** If $A \ge 0$ and $B \ge 0$, then $A < B \iff A^2 < B^2$, because squaring is increasing on non-negative numbers. Moduli are always non-negative, so for two moduli squaring is always safe:
$$|x + 1| > |2x - 1| \iff (x+1)^2 > (2x-1)^2 \iff 0 > 3x^2 - 6x \iff 3x(x - 2) < 0 \iff 0 < x < 2.$$
A neat shortcut: $A^2 - B^2 = (A - B)(A + B)$, so $(x + 1)^2 - (2x - 1)^2 = (2 - x)(3x)$ directly. **Never** square when one side might be negative: $|x - 3| < 2x$ cannot be squared without first insisting that $2x \ge 0$, because a negative right-hand side would make the squared inequality true when the original is false.

**Method 3: cases.** Split at the point where the expression inside the modulus changes sign. For $|x - 3| < 2x$: if $x \ge 3$ the inequality is $x - 3 < 2x$, so $x > -3$, which is true for all $x \ge 3$; if $x < 3$ it is $3 - x < 2x$, so $x > 1$, giving $1 < x < 3$. Together: $x > 1$. Cases are the most reliable method when there are several moduli, but take longer.

**Graphs for modulus inequalities.** Sketch $y = |x - 3|$ (a V with vertex at $(3, 0)$) and $y = 2x$. They meet once, where $3 - x = 2x$, at $x = 1$; to the right of that, the line is above the V. A sketch tells you how many intersection points there are and which branch of the V each lies on, so you solve only the equations that matter. This is the approach mark schemes expect when a question says "hence" after a sketch.

Pause and predict: the solution set of $|x^2 - 2x| < 3$ is an interval $a < x < b$. What is $b - a$?

# Graphs of y = |f(x)| and y = 1/f(x)
**$y = |f(x)|$.** Wherever $f(x) \ge 0$ the graph is unchanged; wherever $f(x) < 0$ it is reflected in the $x$-axis. So the graph never goes below the axis, and it has sharp corners (cusps) where $f$ crosses the axis at a simple root. Do not confuse this with $y = f(|x|)$, which keeps the part of the graph with $x \ge 0$ and reflects it in the $y$-axis; it is less common at A level, but it is a favourite trap in multiple-choice tests.

**$y = \frac{1}{f(x)}$, point by point.** The reciprocal graph is built from five facts about $f$:
1. **Roots of $f$ become vertical asymptotes.** Where $f(x) = 0$, $\frac{1}{f(x)}$ is undefined, and as $f(x) \to 0$ the reciprocal becomes large, with the same sign as $f$.
2. **Vertical asymptotes of $f$ become roots** (where $f \to \pm\infty$, $\frac1f \to 0$).
3. **Sign is preserved.** $\frac1f$ is positive exactly where $f$ is positive.
4. **Big becomes small and small becomes big.** Where $|f|$ increases, $\left|\frac1f\right|$ decreases. So a maximum of $f$ (with $f \ne 0$) becomes a minimum of $\frac1f$ and vice versa, at the same $x$. This is because $\frac{d}{dx}\frac{1}{f} = -\frac{f'}{f^2}$, which is zero exactly where $f' = 0$ (and $f \ne 0$), with the opposite sign to $f'$.
5. **Points where $f = 1$ or $f = -1$ are fixed**, since $\frac11 = 1$ and $\frac{1}{-1} = -1$.

**Example.** $f(x) = x^2 - 4x + 3 = (x - 1)(x - 3)$ has roots $1$ and $3$ and a minimum at $(2, -1)$. So $y = \frac{1}{f(x)}$ has vertical asymptotes $x = 1$ and $x = 3$, tends to $0$ as $x \to \pm\infty$ (since $f \to \infty$), is positive outside $[1, 3]$ and negative between, and has a **maximum** at $(2, -1)$, because $\frac{1}{-1} = -1$. The point $(2, -1)$ is on both curves.

::: viz plot x=-1:5 y=-4:5 | The curve $f = x^2 - 4x + 3 + s$, its modulus $g = |f|$ and its reciprocal $r = \frac{1}{f}$. At $s = 0$, check the five facts: asymptotes of $r$ at $x = 1$ and $x = 3$, and the minimum $(2, -1)$ of $f$ is a maximum of $r$. Now drag $s$ up to $1$: the two roots merge into one double root, and the two asymptotes merge into one. Push $s$ past $1$: $f$ has no roots, so $r$ has no asymptotes at all and its maximum is $\frac{1}{s - 1}$ at $x = 2$.
f = x^2 - 4*x + 3 + s
g = abs(x^2 - 4*x + 3 + s)
r = 1/(x^2 - 4*x + 3 + s)
param s = 0 [-1, 3]
:::

**Sketching checklist for $y = \frac{1}{f(x)}$.** Draw the asymptotes first (dashed, labelled with their equations), then plot the turning points and fixed points, then draw each branch in the correct quadrant relative to the asymptotes, approaching them without touching. State the coordinates of turning points and intercepts: the $y$-intercept of $\frac1f$ is $\frac{1}{f(0)}$, here $\frac13$.

Pause and predict: what is the $y$-coordinate of the stationary point of $y = \frac{1}{x^2 - 4x + 3}$, and is it a maximum or a minimum?

# Graphs of y = (ax + b)/(cx + d)
**The shape is a hyperbola.** Divide (with $c \ne 0$):
$$\frac{ax + b}{cx + d} = \frac{a}{c} + \frac{b - \frac{ad}{c}}{cx + d} = \frac{a}{c} + \frac{bc - ad}{c(cx + d)}.$$
For example
$$\frac{2x + 1}{x - 3} = 2 + \frac{7}{x - 3}.$$
So the graph is $y = \frac{1}{x}$ stretched by a factor of $7$ parallel to the $y$-axis, then translated $3$ right and $2$ up. Every such graph is a **rectangular hyperbola** with two asymptotes at right angles (unless $bc - ad = 0$, when the numerator is a multiple of the denominator and the "curve" is a horizontal line with a hole).

**Reading off the features.**
- **Vertical asymptote**: where the denominator is zero, $x = -\frac{d}{c}$.
- **Horizontal asymptote**: as $x \to \pm\infty$, divide top and bottom by $x$: $\frac{a + \frac{b}{x}}{c + \frac{d}{x}} \to \frac{a}{c}$. So $y = \frac{a}{c}$, the ratio of the coefficients of $x$.
- **Intercepts**: $x$-intercept where the numerator is zero, $x = -\frac{b}{a}$; $y$-intercept at $x = 0$, $y = \frac{b}{d}$.
- **Which quadrants**: the sign of $bc - ad$ decides. Positive (as for $\frac{7}{x - 3}$) puts the branches top right and bottom left of the asymptotes' crossing point, like $\frac1x$; negative puts them top left and bottom right.

For $\frac{2x+1}{x-3}$: asymptotes $x = 3$ and $y = 2$; intercepts $\left(-\frac12, 0\right)$ and $\left(0, -\frac13\right)$; branches top right and bottom left. A curve of this type never crosses its horizontal asymptote, because $\frac{7}{x-3}$ is never zero, and has no stationary points, because it is always decreasing on each branch.

::: viz plot x=-6:10 y=-8:10 | The curve $y = \frac{ax + b}{x + d}$ and its horizontal asymptote $h = a$. Start at $a = 2$, $b = 1$, $d = -3$, which is $\frac{2x+1}{x-3}$: the vertical asymptote is $x = 3$ and the horizontal one is $y = 2$. Change $d$ and watch the vertical asymptote move to $x = -d$. Now change $b$ until $b = ad$ (for example $a = 2$, $d = -3$, $b = -6$): the curve collapses onto the line $y = 2$, the degenerate case.
y = (a*x + b)/(x + d)
h = a + 0*x
param a = 2 [-3, 3]
param b = 1 [-8, 8]
param d = -3 [-4, 4]
:::

**Associated inequalities, graphically.** To solve $\frac{2x+1}{x-3} > x$, sketch the hyperbola and the line $y = x$, find the intersections from $2x + 1 = x(x - 3)$, that is $x^2 - 5x - 1 = 0$, $x = \frac{5 \pm \sqrt{29}}{2}$ (about $-0.193$ and $5.193$), and read off where the curve is above the line. On the right branch ($x > 3$) the curve starts very high and decreases while the line increases, so the curve is above for $3 < x < \frac{5 + \sqrt{29}}{2}$. On the left branch ($x < 3$) the curve is above the line for $x < \frac{5 - \sqrt{29}}{2}$, since far to the left the curve is near $2$ while the line is very negative. So the solution is $x < \frac{5 - \sqrt{29}}{2}$ or $3 < x < \frac{5 + \sqrt{29}}{2}$. The algebra by Method 2 gives the same answer, and the sketch shows why there are exactly three critical values.

Pause and predict: what are the asymptotes of $y = \frac{3x - 2}{2x + 5}$?

# Quadratic over quadratic, and oblique asymptotes
Now let $y = \frac{P(x)}{Q(x)}$ with $P$ of degree at most $2$ and $Q$ of degree $1$ or $2$. The asymptotes depend on the degrees.

**Vertical asymptotes** are at the real roots of $Q(x) = 0$, **provided** they are not also roots of $P$ (see degenerate cases). $Q$ may have two roots (two vertical asymptotes), a repeated root (one asymptote, with both sides of the curve going the same way, because $(x - a)^2$ does not change sign) or no real roots (no vertical asymptotes at all, and the curve is continuous everywhere).

**The behaviour as $x \to \pm\infty$** compares degrees:
- $\deg P < \deg Q$: $y \to 0$, so the horizontal asymptote is $y = 0$.
- $\deg P = \deg Q$: $y \to$ the ratio of leading coefficients. For $\frac{3x^2 + 1}{x^2 - 4}$ it is $y = 3$.
- $\deg P = \deg Q + 1$: divide to get $y = mx + c + \frac{R}{Q(x)}$, where the remainder fraction tends to $0$. The line $y = mx + c$ is an **oblique** (slant) asymptote.

**Oblique asymptote example.** By division,
$$\frac{x^2 - 2x + 5}{x - 1} = x - 1 + \frac{4}{x - 1}.$$
As $x \to \pm\infty$, $\frac{4}{x-1} \to 0$, so the curve approaches the line $y = x - 1$: from above for large positive $x$ (where $\frac{4}{x-1} > 0$) and from below for large negative $x$. The vertical asymptote is $x = 1$. The curve has no $x$-intercepts, since the numerator has discriminant $4 - 20 < 0$, and its $y$-intercept is $(0, -5)$.

::: viz plot x=-6:8 y=-12:12 | The curve $y = \frac{x^2 - 2x + 5}{x - 1}$ with its oblique asymptote $L = x - 1$, plus a horizontal line $K = k$. Drag $k$ and look for the values the curve never reaches: lines with $-4 < k < 4$ miss it entirely. The two lines that just touch, $k = 4$ and $k = -4$, touch at the stationary points $(3, 4)$ and $(-1, -4)$.
y = (x^2 - 2*x + 5)/(x - 1)
L = x - 1
K = k + 0*x
param k = 0 [-10, 10]
:::

**Crossing a horizontal asymptote.** Unlike the hyperbolas of the previous section, quadratic over quadratic curves may cross their horizontal asymptote, once at most (or infinitely often only in the degenerate constant case). Asymptotes describe behaviour far away, not a barrier. To find the crossing, solve $y = $ (asymptote value). For $y = \frac{(x+1)^2}{x^2 + 3}$, the asymptote is $y = 1$, and $\frac{(x+1)^2}{x^2+3} = 1$ gives $x^2 + 2x + 1 = x^2 + 3$, so $x = 1$: the curve crosses at $(1, 1)$. Showing this point on a sketch is often worth a mark.

**Degenerate cases.** If $P$ and $Q$ share a factor, cancel it, but remember the point is still missing. For example
$$\frac{x^2 - 1}{x^2 + x - 2} = \frac{(x - 1)(x + 1)}{(x - 1)(x + 2)} = \frac{x + 1}{x + 2}, \qquad x \ne 1.$$
The graph is the hyperbola $y = \frac{x+1}{x+2}$ (asymptotes $x = -2$ and $y = 1$) with a **hole** at $\left(1, \frac23\right)$, drawn as an open circle. There is no asymptote at $x = 1$, even though the original denominator is zero there. AQA's D13 explicitly includes "cases where some of the coefficients are zero" and degenerate cases; other degenerate forms are those with no $x^2$ term in one of the quadratics, such as $\frac{x}{x^2 - 1}$, which tends to $0$.

**A complete sketching routine.**
1. Factorise numerator and denominator; cancel any common factor and note the hole.
2. Vertical asymptotes: roots of the (cancelled) denominator.
3. Horizontal or oblique asymptote: compare degrees; divide if necessary.
4. Intercepts with both axes.
5. Where the curve crosses a horizontal asymptote.
6. Range and stationary points (next section) if asked.
7. Sign of $y$ in each interval between critical values (zeros of top and bottom), to place each branch.
8. Draw asymptotes dashed and labelled, then the branches.

Pause and predict: what is the oblique asymptote of $y = \frac{2x^2 + 3x - 1}{x + 2}$?

# Range and stationary points without calculus
AQA's D14 asks for something surprising: find where a rational function has its turning points **without differentiating**. The idea is one of the most elegant in the course.

**The key observation.** A value $k$ is in the range of $y = f(x)$ exactly when the horizontal line $y = k$ meets the curve, that is, when the equation $f(x) = k$ has a real solution $x$ (in the domain). For a quadratic over quadratic or linear function, $f(x) = k$ rearranges to a **quadratic in $x$** whose coefficients involve $k$. It has real roots exactly when its discriminant is non-negative. So the range is the set of $k$ with discriminant $\ge 0$.

**Example.** Find the range of $y = \frac{x}{(x-1)(x-4)}$.

Set $y = k$: $k(x^2 - 5x + 4) = x$, so
$$kx^2 - (5k + 1)x + 4k = 0.$$
If $k \ne 0$ this is a quadratic in $x$, with real roots when
$$(5k + 1)^2 - 16k^2 \ge 0 \iff 9k^2 + 10k + 1 \ge 0 \iff (9k + 1)(k + 1) \ge 0 \iff k \le -1 \text{ or } k \ge -\tfrac19.$$
(When $k = 0$ the equation is $-x = 0$, so $x = 0$ and $0$ is in the range, consistent with $0 \ge -\frac19$.) So the curve takes every value except those in $-1 < y < -\frac19$.

**Why the boundary values give stationary points.** At $k = -1$ and $k = -\frac19$ the discriminant is exactly zero, so the line $y = k$ meets the curve at a **repeated** root: the line touches the curve. A horizontal tangent is a stationary point. To find its $x$-coordinate, put the value of $k$ back into the quadratic, which is then a perfect square:
- $k = -1$: $-x^2 + 4x - 4 = 0$, that is $(x - 2)^2 = 0$, so $x = 2$. Stationary point $(2, -1)$.
- $k = -\frac19$: $-\frac19x^2 - \frac49x - \frac49 = 0$, that is $(x + 2)^2 = 0$, so $x = -2$. Stationary point $\left(-2, -\frac19\right)$.

The repeated root is $x = \frac{5k + 1}{2k}$, the formula $-\frac{b}{2a}$, which is a quick alternative. Check: $y(2) = \frac{2}{(1)(-2)} = -1$ and $y(-2) = \frac{-2}{(-3)(-6)} = -\frac19$.

**Which is a maximum?** Use signs rather than derivatives. For $1 < x < 4$ the denominator $(x - 1)(x - 4)$ is negative and $x$ is positive, so $y < 0$, and $y \to -\infty$ at both ends of this interval (the asymptotes $x = 1$ and $x = 4$). So the middle branch is a "cap" with highest value $-1$ at $x = 2$: a **local maximum**. The point $\left(-2, -\frac19\right)$ lies on the left branch ($x < 1$), where $y$ is slightly negative for large negative $x$ (tending to $0$ from below), returns to $0$ at the origin, and then rises to $+\infty$ as $x \to 1^-$; so the left branch dips to $-\frac19$ before rising: a **local minimum**. Notice the local maximum value $-1$ is below the local minimum value $-\frac19$, which is only possible because they are on different branches.

::: viz plot x=-6:8 y=-4:3 | The curve $y = \frac{x}{(x-1)(x-4)}$ and a horizontal line $K = k$. Drag $k$ from $1$ down to $-3$. The line always meets the curve except when $-1 < k < -\frac19$. At $k = -\frac19 \approx -0.111$ it touches the left branch at $x = -2$, and at $k = -1$ it touches the middle branch at $x = 2$: the discriminant is zero at exactly the stationary values.
y = x/((x - 1)*(x - 4))
K = k + 0*x
param k = 0.5 [-3, 1]
:::

**The same method, the other two ways round.** For $y = \frac{x^2 - 2x + 5}{x - 1}$: $x^2 - 2x + 5 = k(x - 1)$ gives $x^2 - (2 + k)x + (5 + k) = 0$, discriminant $(2 + k)^2 - 4(5 + k) = k^2 - 16$, which is $\ge 0$ when $k \le -4$ or $k \ge 4$. The stationary points have $k = \pm 4$, at $x = \frac{2 + k}{2}$, that is $(3, 4)$ and $(-1, -4)$, exactly the points the oblique-asymptote visual showed. And by calculus: $y = x - 1 + \frac{4}{x-1}$ gives $y' = 1 - \frac{4}{(x-1)^2} = 0$ when $(x - 1)^2 = 4$, so $x = 3$ or $x = -1$. Both methods agree, and the discriminant method gives the range in the same stroke, which calculus alone does not.

**A trap: the excluded point.** The discriminant method finds values of $k$ for which $f(x) = k$ has a real root of the **cleared** equation. If that root is a point excluded from the domain (a hole), the value is not actually attained. This matters only in degenerate cases, and the stretch problem explores it.

Pause and predict: the curve $y = \frac{x^2 + 3x}{x - 1}$ takes no values strictly between two numbers $p < q$. Set up $f(x) = k$ and find $q$.

# How rational functions and inequalities are examined
**Type 1: "Use algebra to find the set of values of $x$ for which ..."** Use Method 2 (multiply by the square of the denominator, then factorise) or Method 1 (one side zero, single fraction, sign diagram). Show the critical values clearly. Give the answer in inequality or set notation, and check that end points are correctly included or excluded. A purely graphical or calculator-table answer earns little.

**Type 2: modulus inequalities.** If both sides are moduli, square. Otherwise use a sketch to see which branches intersect, solve those equations, then read off. With "hence" after a sketch, the sketch is the intended method.

**Type 3: "Sketch the curve, stating the equations of the asymptotes and the coordinates of the points where the curve meets the axes."** Follow the routine in the previous section. Dashed asymptotes with equations written on them; intercepts labelled with coordinates; branches approaching asymptotes without crossing vertical ones and without "turning back" wrongly.

**Type 4: "Show that the curve has no points with $p < y < q$" or "find the range".** Set $y = k$, form the quadratic in $x$, apply the discriminant condition and factorise the inequality in $k$. If the answer is given, show every line.

**Type 5: "Hence find the coordinates of the stationary points".** Substitute the boundary values of $k$ back, solve the perfect-square quadratic, and state both coordinates. AQA's D14 wording means calculus is not the expected method, though a correct calculus solution usually still earns credit unless the question forbids it. Read the question: "without using calculus" means exactly that.

**Type 6: graphs of $|f(x)|$ and $\frac{1}{f(x)}$.** Usually given a sketch of $y = f(x)$ with labelled points; transform the labelled points and asymptotes as well as the shape.

# Worked examples
::: example d1 | A cubic inequality
Solve $x^3 - 2x^2 - 5x + 6 > 0$.
--- solution
Let $p(x) = x^3 - 2x^2 - 5x + 6$. Then $p(1) = 1 - 2 - 5 + 6 = 0$, so $(x - 1)$ is a factor. Dividing,
$$p(x) = (x - 1)(x^2 - x - 6) = (x - 1)(x + 2)(x - 3).$$
Critical values: $x = -2, 1, 3$.

| interval | $x + 2$ | $x - 1$ | $x - 3$ | $p(x)$ |
|---|---|---|---|---|
| $x < -2$ | $-$ | $-$ | $-$ | $-$ |
| $-2 < x < 1$ | $+$ | $-$ | $-$ | $+$ |
| $1 < x < 3$ | $+$ | $+$ | $-$ | $-$ |
| $x > 3$ | $+$ | $+$ | $+$ | $+$ |

So $p(x) > 0$ for $-2 < x < 1$ or $x > 3$, that is $\{x : -2 < x < 1\} \cup \{x : x > 3\}$.
:::

::: example d2 | A rational inequality with a linear right-hand side
Use algebra to solve $\dfrac{2x}{x - 1} \le x + 1$.
--- solution
Multiply both sides by $(x - 1)^2$, which is positive for $x \ne 1$:
$$2x(x - 1) \le (x + 1)(x - 1)^2.$$
Collect on one side and take out the common factor $(x - 1)$:
$$(x - 1)\left[(x + 1)(x - 1) - 2x\right] \ge 0 \iff (x - 1)(x^2 - 2x - 1) \ge 0.$$
The roots of $x^2 - 2x - 1 = 0$ are $x = \frac{2 \pm \sqrt{8}}{2} = 1 \pm \sqrt2$. So the critical values are $1 - \sqrt2$, $1$ and $1 + \sqrt2$, and the cubic $(x - 1)(x - 1 + \sqrt2)(x - 1 - \sqrt2)$ is positive for $x > 1 + \sqrt2$ and alternates sign to the left.

It is $\ge 0$ for $1 - \sqrt2 \le x \le 1$ or $x \ge 1 + \sqrt2$. But $x = 1$ makes the original expression undefined, so it is excluded:
$$1 - \sqrt2 \le x < 1 \quad \text{or} \quad x \ge 1 + \sqrt2.$$
Check: $x = 0$ gives $0 \le 1$, true; $x = 2$ gives $4 \le 3$, false; $x = 3$ gives $3 \le 4$, true. All consistent.
:::

::: example d2 | A modulus inequality
Solve $|x^2 - 4| < 3x$.
--- solution
$|u| < v$ is equivalent to $-v < u < v$, so the inequality is equivalent to
$$-3x < x^2 - 4 < 3x.$$
Right-hand part: $x^2 - 3x - 4 < 0$, so $(x - 4)(x + 1) < 0$, giving $-1 < x < 4$.

Left-hand part: $x^2 + 3x - 4 > 0$, so $(x + 4)(x - 1) > 0$, giving $x < -4$ or $x > 1$.

Both must hold: $1 < x < 4$.

Graphical check: $y = |x^2 - 4|$ is the parabola with the part between $x = -2$ and $x = 2$ reflected upwards; the line $y = 3x$ crosses the reflected arch where $4 - x^2 = 3x$, at $x = 1$, and crosses the outer parabola where $x^2 - 4 = 3x$, at $x = 4$. Between these the line is above the curve.
:::

::: example d3 | Range, stationary points and a sketch
The curve $C$ has equation $y = \dfrac{(x + 1)^2}{x^2 + 3}$.

(a) Show that $0 \le y \le \frac43$ for all real $x$.

(b) Hence find the coordinates of the stationary points of $C$.

(c) Sketch $C$, showing its asymptote and the point where $C$ crosses it.
--- solution
(a) Let $y = k$: $k(x^2 + 3) = x^2 + 2x + 1$, so
$$(k - 1)x^2 - 2x + (3k - 1) = 0.$$
For $k \ne 1$ this quadratic in $x$ has real roots if and only if the discriminant is non-negative:
$$4 - 4(k - 1)(3k - 1) \ge 0 \iff 1 - (3k^2 - 4k + 1) \ge 0 \iff 4k - 3k^2 \ge 0 \iff k(4 - 3k) \ge 0 \iff 0 \le k \le \tfrac43.$$
(When $k = 1$ the equation is $-2x + 2 = 0$, so $x = 1$: the value $1$ is attained and lies in the interval.) So $0 \le y \le \frac43$ for all real $x$. The denominator $x^2 + 3$ is never zero, so every root of the quadratic is a genuine point of $C$.

(b) At $k = 0$: $-x^2 - 2x - 1 = 0$, so $(x + 1)^2 = 0$, $x = -1$. Stationary point $(-1, 0)$, a minimum since $y \ge 0$ everywhere.

At $k = \frac43$: $\frac13x^2 - 2x + 3 = 0$, so $x^2 - 6x + 9 = 0$, $(x - 3)^2 = 0$, $x = 3$. Stationary point $\left(3, \frac43\right)$, a maximum since $y \le \frac43$ everywhere.

(c) There are no vertical asymptotes, since $x^2 + 3 > 0$. Numerator and denominator have the same degree with leading coefficients $1$, so the horizontal asymptote is $y = 1$. The curve crosses it where $(x+1)^2 = x^2 + 3$, that is $x = 1$, at $(1, 1)$. The $y$-intercept is $\left(0, \frac13\right)$ and the curve touches the $x$-axis at $(-1, 0)$. Sketch: from $y = 1$ (approached from below) on the far left, the curve falls to touch the axis at $(-1, 0)$, rises through $\left(0, \frac13\right)$ and $(1, 1)$ to the maximum $\left(3, \frac43\right)$, then falls back towards $y = 1$ from above as $x \to \infty$.
:::

::: example d3 | An oblique asymptote and an associated inequality
The curve $C$ has equation $y = \dfrac{x^2 - 2x + 5}{x - 1}$.

(a) Find the equations of the asymptotes of $C$.

(b) Show that $C$ has no points with $-4 < y < 4$, and find its stationary points.

(c) Solve $\dfrac{x^2 - 2x + 5}{x - 1} > 5$.
--- solution
(a) Dividing, $\frac{x^2 - 2x + 5}{x - 1} = x - 1 + \frac{4}{x - 1}$. Vertical asymptote $x = 1$; oblique asymptote $y = x - 1$, since $\frac{4}{x-1} \to 0$ as $x \to \pm\infty$.

(b) Let $y = k$: $x^2 - 2x + 5 = kx - k$, so $x^2 - (k + 2)x + (k + 5) = 0$. Real roots require
$$(k + 2)^2 - 4(k + 5) \ge 0 \iff k^2 - 16 \ge 0 \iff k \le -4 \text{ or } k \ge 4.$$
So no point of $C$ has $-4 < y < 4$. (Neither root can be the excluded value $x = 1$, since $x = 1$ gives $1 - (k + 2) + k + 5 = 4 \ne 0$.)

At $k = 4$: $x^2 - 6x + 9 = 0$, $x = 3$, point $(3, 4)$, a local minimum (on the right branch, which rises to $+\infty$ at both ends). At $k = -4$: $x^2 + 2x + 1 = 0$, $x = -1$, point $(-1, -4)$, a local maximum on the left branch.

(c) $\frac{x^2 - 2x + 5}{x - 1} - 5 > 0 \iff \frac{x^2 - 7x + 10}{x - 1} > 0 \iff \frac{(x - 2)(x - 5)}{x - 1} > 0$.

Critical values $1, 2, 5$. For $x > 5$ all three factors are positive, so the quotient is positive; the signs alternate to the left: negative on $(2, 5)$, positive on $(1, 2)$, negative for $x < 1$. Solution: $1 < x < 2$ or $x > 5$.

This agrees with (b): the left branch has $y \le -4 < 5$ throughout, so no solutions with $x < 1$, and on the right branch $y = 5$ is reached twice, either side of the minimum $(3, 4)$.
:::

::: stretch | When does a rational function take every value?
Find the set of values of the constant $k$ for which the curve $y = \dfrac{x^2 + k}{x - 2}$ takes every real value. Explain carefully what happens at the boundary value of $k$.
--- solution
Let $y = m$. Then $x^2 + k = m(x - 2)$, that is
$$x^2 - mx + (2m + k) = 0. \qquad (\ast)$$
The value $m$ is attained if and only if $(\ast)$ has a real root $x \ne 2$.

**Real roots.** The discriminant is $m^2 - 4(2m + k) = m^2 - 8m - 4k = (m - 4)^2 - (16 + 4k)$. For this to be $\ge 0$ for **every** real $m$, including $m = 4$ where it is smallest, we need $-(16 + 4k) \ge 0$, that is $k \le -4$.

**The excluded point.** $x = 2$ is a root of $(\ast)$ exactly when $4 - 2m + 2m + k = 0$, that is $k = -4$, for every $m$. So:
- If $k < -4$: the discriminant is strictly positive for all $m$, so $(\ast)$ always has two distinct real roots, neither equal to $2$. Every real value is taken.
- If $k = -4$: the function is $\frac{x^2 - 4}{x - 2} = x + 2$ with $x \ne 2$, a straight line with a hole at $(2, 4)$. Every value **except** $4$ is taken. The discriminant method alone would wrongly include $m = 4$: the repeated root of $(\ast)$ at $m = 4$ is $x = 2$, the excluded point.
- If $k > -4$: values of $m$ near $4$ give a negative discriminant, so some values are missed.

**Answer:** $k < -4$.

The lesson: the discriminant tells you when the cleared equation has real roots, but you must check that those roots are in the domain. Degenerate cases are exactly where this check bites, which is why AQA's D13 mentions them.
:::

# Common mistakes
- Multiplying both sides of an inequality by an expression such as $x - 1$ whose sign is unknown. Multiply by its square, or collect everything on one side.
- Expanding $(x + 1)(x - 1)^2 - 2x(x - 1)$ into a cubic and then struggling to factorise it, instead of taking out the common factor $(x - 1)$ at once.
- Including a zero of the denominator in the answer to a $\ge$ or $\le$ inequality. The expression is undefined there.
- Forgetting that a squared factor does not change sign: $(x - 2)^2(x + 1) > 0$ needs $x \ne 2$ as well as $x > -1$.
- Squaring an inequality when one side may be negative, such as $|x - 3| < 2x$.
- Solving $|u| < g(x)$ as only $u < g(x)$, forgetting $u > -g(x)$.
- Drawing vertical asymptotes at zeros of the denominator that cancel with the numerator. A common factor gives a hole, not an asymptote.
- Thinking a curve can never cross a horizontal asymptote. Quadratic over quadratic curves often do, once.
- Stating the range from the discriminant without checking excluded points, or forgetting the separate case where the coefficient of $x^2$ in the quadratic in $x$ is zero.
- Getting the turning-point type wrong because the local maximum value is less than the local minimum value: on different branches this is normal.

# Exam technique
- Always begin an inequality by making one side zero or by multiplying by a squared denominator, and say which you are doing.
- Write the critical values in order on a sign diagram or table; examiners award a mark for the correct critical values even if the final intervals are wrong.
- Give final answers in clean inequality or set notation, for example $\{x : x < -2\} \cup \{x : 1 - \sqrt3 < x < 1\}$, and keep surds exact.
- Test one value in an interval you included and one in an interval you excluded, in the original inequality. It takes thirty seconds.
- For sketches, label asymptotes with their equations, give intercepts as coordinates, and mark stationary points and crossings of the horizontal asymptote with coordinates. Make the behaviour near each asymptote unambiguous.
- For range questions, write "$y = k$ has real solutions $\iff$ discriminant $\ge 0$", then factorise the inequality in $k$. Mention the excluded point check where relevant.
- If a question says "hence", use the previous part: a range found by the discriminant gives the stationary points; a sketch gives the number of intersection points.

# Board notes
- **AQA 7367**: all of this is compulsory core content: D8 (cubic and quartic inequalities), D9 (inequalities $\frac{ax+b}{cx+d} < ex + f$), D10 (modulus inequalities), D11 ($|f(x)|$ and $\frac{1}{f(x)}$), D12 (graphs of $\frac{ax+b}{cx+d}$), D13 (quadratic over quadratic, degenerate cases, oblique asymptotes) and D14 (range and stationary points by quadratic theory, **not** calculus). AQA's D15, the sketching of the parabola $y^2 = 4ax$, the ellipse, the hyperbola and $xy = c^2$, belongs with this group; its asymptote ideas are the same.
- **Edexcel 9FM0**: inequalities are in **Further Pure 1** (item 7.1), which is optional. The specification's examples are of the type $\frac{1}{x - a} > \frac{x}{x - b}$ and $x^2 - 1 > 2(x + 1)$, including the modulus sign. Graphs of rational functions are not a separate Edexcel content item; sketches are used as a tool.
- **OCR H245**: no separate Pure Core statement for rational function graphs or these inequalities; the skills appear as tools (for example, inequalities in loci for complex numbers, and sketches with asymptotes).
- **TMUA and STEP**: rational and modulus inequalities, sign arguments and "how many solutions" questions are staple material, and the discriminant method for ranges is a frequent shortcut.

# Connections
- **Roots of polynomials**: factorising cubics and quartics, and recognising always-positive quadratic factors, drive every sign diagram.
- **Complex numbers, Argand diagrams and loci**: inequalities such as $|z - 2| < |z + 1|$ are modulus inequalities in two dimensions, solved by the same squaring idea.
- **Integration with partial fractions**: the division $\frac{x^2 - 2x + 5}{x - 1} = x - 1 + \frac{4}{x - 1}$ is also the first step of integrating an improper rational function.
- **Improper integrals**: vertical asymptotes of a rational function are exactly where an integral becomes improper.
- **Polar coordinates and hyperbolic functions**: further curve sketching, where asymptote reasoning recurs.
- **Computer Science**: Amdahl's law, average-cost curves and the analysis of algorithms ("for which $n$ is $\frac{n^2}{n + 100} > 50$?") are rational inequalities; sign analysis is also how static analysers reason about the ranges of variables.

# Summary
- Polynomial inequalities: one side zero, factorise, sign diagram; signs alternate at simple roots and do not change at roots of even multiplicity.
- Rational inequalities: never multiply by an expression of unknown sign. Either form a single fraction and use a sign diagram (critical values from top and bottom), or multiply by the square of the denominator and factorise. Zeros of the denominator are always excluded.
- Modulus: $|u| < v \iff -v < u < v$; square only when both sides are non-negative; sketches show which branches meet.
- $y = |f(x)|$ reflects the negative parts; $y = \frac1f$ turns roots into vertical asymptotes, keeps signs, swaps maxima and minima and fixes $y = \pm 1$.
- $\frac{ax+b}{cx+d}$ is a rectangular hyperbola with asymptotes $x = -\frac dc$ and $y = \frac ac$.
- Quadratic over quadratic: horizontal asymptote from leading coefficients (or $y = 0$); quadratic over linear: oblique asymptote by division. Common factors give holes. Curves may cross horizontal asymptotes.
- Range and stationary points: set $y = k$, require discriminant $\ge 0$; boundary values of $k$ are the stationary values, at the repeated root $x = -\frac{b}{2a}$. Check excluded points.

# Sources
- AQA A-level Further Mathematics (7367) specification, subject content, compulsory content, items D8 to D15: https://www.aqa.org.uk/subjects/mathematics/a-level/further-mathematics-7367/specification/subject-content/compulsory-content
- Pearson Edexcel Level 3 Advanced GCE in Further Mathematics (9FM0) specification, Further Pure 1 topic 7 (Inequalities), item 7.1 and its guidance: https://qualifications.pearson.com/content/dam/pdf/A%20Level/Mathematics/2017/specification-and-sample-assesment/a-level-l3-further-mathematics-specification.pdf
- OCR A Level Further Mathematics A (H245) specification, Pure Core content and the definition of "sketch".
- MEI Further Maths videos for AQA (catalogue entry `mei-fm`), "Graphs of rational functions" and "Inequalities": https://mei.org.uk/resource/FM-Videos-AQA/
- AMSP Further Maths videos (catalogue entry `amsp-fm`): https://amsp.org.uk/teachers/a-level-further-mathematics/resources/fm-videos/
- Underground Mathematics (catalogue entry `underground`), rational functions and inequalities resources: https://undergroundmathematics.org/
- Every critical value, solution set, asymptote, range and stationary point in this lesson was checked with sympy (reduce_inequalities, solve, apart and limit).

# Retrieval
Q: Why must you not multiply both sides of $\frac{x+3}{x-2} > 2$ by $x - 2$?
A: $x - 2$ can be negative, which would reverse the inequality for those $x$. Multiply by $(x - 2)^2$ instead, or collect terms on one side.
Q: Where can a rational expression change sign?
A: Only at zeros of its numerator or its denominator (the critical values), and only at those of odd multiplicity.
Q: In a $\ge$ rational inequality, which critical values are included?
A: Zeros of the numerator are included; zeros of the denominator never are.
Q: When is it safe to square both sides of an inequality?
A: When both sides are known to be non-negative, for example two moduli.
Q: State the asymptotes of $y = \frac{ax+b}{cx+d}$.
A: $x = -\frac{d}{c}$ and $y = \frac{a}{c}$.
Q: How do you find an oblique asymptote?
A: Divide: $\frac{P(x)}{Q(x)} = mx + c + \frac{R}{Q(x)}$ when $\deg P = \deg Q + 1$; the asymptote is $y = mx + c$.
Q: What does a common factor of numerator and denominator produce on the graph?
A: A hole (a missing point), not a vertical asymptote.
Q: How do you find the range of $y = \frac{P(x)}{Q(x)}$ (quadratic over quadratic) without calculus?
A: Set $y = k$, rearrange into a quadratic in $x$, require discriminant $\ge 0$, and check any excluded points.
Q: How do the stationary points come out of the discriminant method?
A: The boundary values of $k$ (discriminant $= 0$) are the stationary values; the repeated root $x = -\frac{b}{2a}$ gives the $x$-coordinate.
Q: Name three features of $y = \frac{1}{f(x)}$ that come from $f$.
A: Roots of $f$ give vertical asymptotes; maxima and minima swap; points with $f = \pm 1$ are fixed (and signs are preserved).

# Questions
::: q mcq d1 id=rfi-01 sec=1 kind=detail
AQA 7367 item D14 asks students to find the range and stationary points of a quadratic over quadratic function. What method does it specify?
- [ ] Differentiation and the second derivative test
- [x] Quadratic theory (the discriminant), not calculus
- [ ] Completing the square in $x$
- [ ] Partial fractions
--- explanation
D14 says "using quadratic theory (not using calculus)". The discriminant of the quadratic in $x$ obtained from $y = k$ gives the range, and its boundary values give the stationary points.
:::

::: q numeric d1 id=rfi-02 sec=2 answer=7 tol=0
How many integers $x$ with $-5 \le x \le 5$ satisfy $(x + 3)(x - 1)(x - 4) \le 0$?
--- explanation
The cubic is $\le 0$ for $x \le -3$ or $1 \le x \le 4$. Integers: $-5, -4, -3, 1, 2, 3, 4$, which is $7$.
:::

::: q mcq d2 id=rfi-03 sec=2 kind=detail
What is the solution of $(x - 2)^2(x + 1) > 0$?
- [ ] $x > -1$
- [x] $-1 < x < 2$ or $x > 2$
- [ ] $-1 < x < 2$
- [ ] $x < -1$ or $x > 2$
--- explanation
$(x - 2)^2 \ge 0$, with equality only at $x = 2$, so the sign is that of $x + 1$, except that the expression is $0$ at $x = 2$. "$x > -1$" forgets to exclude $2$; the last option treats the repeated root as a sign change.
:::

::: q written d2 id=rfi-04 sec=2 marks=4
Solve the inequality $x^4 - 5x^2 + 4 < 0$.
--- markscheme
- M1 Factorises as a quadratic in $x^2$: $(x^2 - 1)(x^2 - 4)$.
- A1 Critical values $\pm 1$ and $\pm 2$.
- M1 Correct method to select intervals (sign diagram, sketch or $1 < x^2 < 4$).
- A1 $-2 < x < -1$ or $1 < x < 2$.
--- model
$x^4 - 5x^2 + 4 = (x^2 - 1)(x^2 - 4) = (x - 1)(x + 1)(x - 2)(x + 2)$. With $u = x^2$, $(u - 1)(u - 4) < 0$ gives $1 < u < 4$, so $1 < x^2 < 4$, that is $-2 < x < -1$ or $1 < x < 2$.
--- explanation
Check with $x = 1.5$: $5.0625 - 11.25 + 4 = -2.1875 < 0$. True. With $x = 0$: $4 < 0$? False, and $0$ is not in the answer. Good.
:::

::: q mcq d1 id=rfi-05 sec=3 kind=detail
To solve $\frac{x+3}{x-2} > 2$ algebraically, which first step is always valid?
- [ ] Multiply both sides by $x - 2$
- [x] Multiply both sides by $(x - 2)^2$
- [ ] Divide both sides by $x + 3$
- [ ] Cross-multiply to get $x + 3 > 2x - 4$
--- explanation
$(x - 2)^2 > 0$ for all $x \ne 2$, so multiplying by it preserves the inequality. Multiplying by $x - 2$ (or cross-multiplying, which is the same thing) is wrong when $x < 2$; dividing by $x + 3$ has the same problem.
:::

::: q written d3 id=rfi-06 sec=3 marks=6
Use algebra to find the set of values of $x$ for which $\dfrac{x}{x + 2} > \dfrac{1}{x - 1}$.
--- markscheme
- M1 Multiplies by $(x + 2)^2(x - 1)^2$, or forms a single fraction on one side.
- M1 Takes out the factor $(x + 2)(x - 1)$ or combines to $\frac{x^2 - 2x - 2}{(x + 2)(x - 1)} > 0$.
- A1 Critical values $-2$ and $1$.
- M1 Solves $x^2 - 2x - 2 = 0$.
- A1 Critical values $1 \pm \sqrt3$.
- A1 $x < -2$ or $1 - \sqrt3 < x < 1$ or $x > 1 + \sqrt3$.
--- model
$\frac{x}{x+2} - \frac{1}{x-1} > 0 \iff \frac{x(x - 1) - (x + 2)}{(x + 2)(x - 1)} > 0 \iff \frac{x^2 - 2x - 2}{(x + 2)(x - 1)} > 0$. The numerator is zero at $x = 1 \pm \sqrt3$ (about $-0.732$ and $2.732$); the denominator at $x = -2$ and $1$. In order: $-2 < 1 - \sqrt3 < 1 < 1 + \sqrt3$. For large $x$ the quotient is positive, and each critical value is a simple zero, so the signs alternate: $+$ for $x > 1 + \sqrt3$, $-$ on $(1, 1 + \sqrt3)$, $+$ on $(1 - \sqrt3, 1)$, $-$ on $(-2, 1 - \sqrt3)$, $+$ for $x < -2$. Solution: $x < -2$ or $1 - \sqrt3 < x < 1$ or $x > 1 + \sqrt3$.
--- explanation
Test $x = 0$: $0 > -1$, true, and $0$ is in $(1 - \sqrt3, 1)$. Test $x = 2$: $\frac12 > 1$, false. Test $x = -3$: $3 > -\frac14$, true. All consistent.
:::

::: q numeric d1 id=rfi-07 sec=3 answer=3 tol=0
How many integers satisfy $\dfrac{3}{x - 1} \ge 1$?
--- explanation
$\frac{3}{x-1} - 1 \ge 0 \iff \frac{4 - x}{x - 1} \ge 0 \iff 1 < x \le 4$. The integers are $2, 3, 4$. Note $x = 1$ is excluded and $x = 4$ included.
:::

::: q mcq d2 id=rfi-08 sec=4
What is the solution of $|x - 3| < 2x$?
- [ ] $x > -3$
- [ ] $1 < x < 3$
- [x] $x > 1$
- [ ] $x < -3$ or $x > 1$
--- explanation
The inequality means $-2x < x - 3 < 2x$: the right part gives $x > -3$ and the left part gives $x > 1$; both give $x > 1$. "$1 < x < 3$" is only the case $x < 3$; for $x \ge 3$ every value works. A modulus cannot be less than a negative number, so no solution has $x < 0$.
:::

::: q mcq d2 id=rfi-09 sec=4 kind=detail
Why is it valid to square both sides of $|x + 1| > |2x - 1|$, and what is the solution?
- [ ] Squaring is always valid; $x < 0$ or $x > 2$
- [x] Both sides are non-negative; $0 < x < 2$
- [ ] Both sides are positive for all $x$; $0 < x < 2$
- [ ] Both sides are non-negative; $x < 0$ or $x > 2$
--- explanation
Squaring preserves inequalities between non-negative numbers. $(x+1)^2 > (2x-1)^2 \iff 3x^2 - 6x < 0 \iff 0 < x < 2$. Squaring is not always valid (it fails when one side may be negative), and the moduli are not always positive: each is zero at one point.
:::

::: q numeric d2 id=rfi-10 sec=4 answer=4 tol=0
The solution set of $|x^2 - 2x| < 3$ is $a < x < b$. Find $b - a$.
--- explanation
$-3 < x^2 - 2x < 3$. The left part, $x^2 - 2x + 3 > 0$, always holds (discriminant $-8$). The right part, $(x - 3)(x + 1) < 0$, gives $-1 < x < 3$. So $b - a = 3 - (-1) = 4$.
:::

::: q mcq d1 id=rfi-11 sec=5 kind=detail
The graph of $y = f(x)$ has a local maximum at $(4, 2)$ and a root at $x = 1$. Which statement about $y = \frac{1}{f(x)}$ is correct?
- [ ] It has a local maximum at $\left(4, \frac12\right)$ and a root at $x = 1$
- [x] It has a local minimum at $\left(4, \frac12\right)$ and a vertical asymptote $x = 1$
- [ ] It has a local minimum at $\left(\frac14, 2\right)$ and a vertical asymptote $x = 1$
- [ ] It has a local maximum at $(4, 2)$ and a horizontal asymptote $y = 1$
--- explanation
Maxima of $f$ (with $f \ne 0$) become minima of $\frac1f$ at the same $x$, with $y$-value $\frac12$; roots of $f$ become vertical asymptotes. The $x$-coordinate does not change, so $\left(\frac14, 2\right)$ is wrong.
:::

::: q mcq d1 id=rfi-12 sec=5 kind=detail
How is the graph of $y = |f(x)|$ obtained from the graph of $y = f(x)$?
- [ ] Reflect the part with $x < 0$ in the $y$-axis
- [x] Reflect the parts below the $x$-axis in the $x$-axis
- [ ] Keep the part with $x \ge 0$ and reflect it in the $y$-axis
- [ ] Reflect the whole graph in the $x$-axis
--- explanation
$|f(x)| = -f(x)$ exactly where $f(x) < 0$, so only those parts are reflected. Keeping $x \ge 0$ and reflecting in the $y$-axis gives $y = f(|x|)$, a different graph.
:::

::: q numeric d1 id=rfi-13 sec=5 answer=-1 tol=0
Find the $y$-coordinate of the stationary point of $y = \dfrac{1}{x^2 - 4x + 3}$.
--- explanation
$x^2 - 4x + 3 = (x - 2)^2 - 1$ has its minimum $-1$ at $x = 2$, so the reciprocal has a stationary point (a local maximum) at $x = 2$ with $y = \frac{1}{-1} = -1$.
:::

::: q mcq d1 id=rfi-14 sec=6 kind=detail
What are the asymptotes of $y = \dfrac{3x - 2}{2x + 5}$?
- [ ] $x = \frac52$ and $y = \frac32$
- [x] $x = -\frac52$ and $y = \frac32$
- [ ] $x = -\frac52$ and $y = -\frac25$
- [ ] $x = \frac23$ and $y = \frac32$
--- explanation
The denominator is zero at $x = -\frac52$; as $x \to \pm\infty$, $y \to \frac32$, the ratio of the coefficients of $x$. $-\frac25$ is the $y$-intercept, and $x = \frac23$ is the $x$-intercept.
:::

::: q numeric d2 id=rfi-15 sec=6 answer=5.1926 tol=0.001
The curve $y = \dfrac{2x+1}{x-3}$ meets the line $y = x$ at two points. Find the larger $x$-coordinate, to 4 decimal places.
--- explanation
$2x + 1 = x(x - 3)$ gives $x^2 - 5x - 1 = 0$, so $x = \frac{5 \pm \sqrt{29}}{2}$. The larger is $\frac{5 + \sqrt{29}}{2} \approx 5.1926$.
:::

::: q mcq d2 id=rfi-16 sec=6
Which description of $y = \dfrac{2x+1}{x-3}$ as a transformation of $y = \frac1x$ is correct?
- [x] Stretch by factor $7$ parallel to the $y$-axis, then translate by $3$ right and $2$ up
- [ ] Stretch by factor $2$ parallel to the $y$-axis, then translate by $3$ right and $1$ up
- [ ] Translate by $3$ left and $2$ up, then stretch by factor $7$
- [ ] Stretch by factor $\frac{1}{7}$ parallel to the $x$-axis, then translate by $3$ right
--- explanation
$\frac{2x+1}{x-3} = 2 + \frac{7}{x - 3}$, which is $\frac{7}{x}$ moved $3$ right and $2$ up. The second option uses the coefficients without dividing; the third has the horizontal translation the wrong way; the last misses the vertical translation.
:::

::: q numeric d2 id=rfi-17 sec=7 answer=-1 tol=0
The curve $y = \dfrac{2x^2 + 3x - 1}{x + 2}$ has an oblique asymptote $y = mx + c$. Find $c$.
--- explanation
Division gives $\frac{2x^2 + 3x - 1}{x + 2} = 2x - 1 + \frac{1}{x + 2}$, so the asymptote is $y = 2x - 1$ and $c = -1$.
:::

::: q mcq d2 id=rfi-18 sec=7 kind=detail
Which statement about the graph of $y = \dfrac{x^2 - 1}{x^2 + x - 2}$ is correct?
- [ ] It has vertical asymptotes $x = 1$ and $x = -2$
- [x] It has one vertical asymptote $x = -2$ and a hole at $\left(1, \frac23\right)$
- [ ] It has one vertical asymptote $x = -2$ and passes through $\left(1, \frac23\right)$
- [ ] It has no vertical asymptotes because the numerator and denominator have the same degree
--- explanation
$\frac{(x-1)(x+1)}{(x-1)(x+2)} = \frac{x + 1}{x + 2}$ for $x \ne 1$, so $x = 1$ gives a hole at $\left(1, \frac23\right)$, not an asymptote, and the point is not on the graph. Equal degrees decide the horizontal asymptote ($y = 1$), not whether vertical ones exist.
:::

::: q mcq d1 id=rfi-19 sec=7
What is the horizontal asymptote of $y = \dfrac{3x^2 + 1}{x^2 - 4}$, and does the curve cross it?
- [ ] $y = 0$; no
- [ ] $y = 3$; yes, at $x = 0$
- [x] $y = 3$; no
- [ ] $y = -\frac14$; no
--- explanation
Equal degrees, so $y \to \frac31 = 3$. Crossing would need $3x^2 + 1 = 3x^2 - 12$, which is impossible, so it never crosses. $-\frac14$ is the $y$-intercept.
:::

::: q written d3 id=rfi-20 sec=8 marks=6
The curve $C$ has equation $y = \dfrac{x - 1}{x^2 + 3}$.

(a) Without using calculus, show that $-\frac12 \le y \le \frac16$ for all real $x$.

(b) Hence find the coordinates of the stationary points of $C$.
--- markscheme
- M1 Sets $y = k$ and forms $kx^2 - x + (3k + 1) = 0$.
- M1 Uses discriminant $\ge 0$: $1 - 4k(3k + 1) \ge 0$.
- M1 Rearranges to $12k^2 + 4k - 1 \le 0$ and factorises: $(6k - 1)(2k + 1) \le 0$.
- A1 $-\frac12 \le k \le \frac16$ (given answer, with the case $k = 0$ or the domain noted).
- M1 Substitutes a boundary value back and solves the repeated-root quadratic.
- A1 $\left(3, \frac16\right)$ and $\left(-1, -\frac12\right)$.
--- model
(a) $k(x^2 + 3) = x - 1 \iff kx^2 - x + (3k + 1) = 0$. If $k = 0$ then $x = 1$, which is fine. Otherwise real roots require $1 - 4k(3k + 1) \ge 0$, that is $12k^2 + 4k - 1 \le 0$, $(6k - 1)(2k + 1) \le 0$, so $-\frac12 \le k \le \frac16$. Since $x^2 + 3 > 0$ there are no excluded points, so $-\frac12 \le y \le \frac16$.

(b) $k = \frac16$: $\frac16x^2 - x + \frac32 = 0 \Rightarrow x^2 - 6x + 9 = 0 \Rightarrow x = 3$, giving $\left(3, \frac16\right)$, the maximum. $k = -\frac12$: $-\frac12x^2 - x - \frac12 = 0 \Rightarrow (x + 1)^2 = 0 \Rightarrow x = -1$, giving $\left(-1, -\frac12\right)$, the minimum.
--- explanation
Check: $y(3) = \frac{2}{12} = \frac16$ and $y(-1) = \frac{-2}{4} = -\frac12$. Calculus agrees: $y' = \frac{(x^2 + 3) - 2x(x - 1)}{(x^2+3)^2} = \frac{-x^2 + 2x + 3}{(x^2+3)^2} = 0$ at $x = 3$ and $x = -1$.
:::

::: q numeric d2 id=rfi-21 sec=8 answer=9 tol=0
The curve $y = \dfrac{x^2 + 3x}{x - 1}$ takes no values strictly between $p$ and $q$, where $p < q$. Find $q$.
--- explanation
$x^2 + 3x = k(x - 1) \iff x^2 + (3 - k)x + k = 0$. Discriminant $(3 - k)^2 - 4k = k^2 - 10k + 9 = (k - 1)(k - 9) \ge 0 \iff k \le 1$ or $k \ge 9$. So $p = 1$, $q = 9$. The stationary points are $(-1, 1)$ and $(3, 9)$.
:::

::: q mcq d2 id=rfi-22 sec=8 kind=detail
In the discriminant method for the range of $y = f(x)$, what does "discriminant $= 0$" correspond to on the graph?
- [ ] The line $y = k$ is an asymptote
- [ ] The line $y = k$ misses the curve
- [x] The line $y = k$ touches the curve, at a stationary point
- [ ] The curve crosses its horizontal asymptote
--- explanation
A repeated root means the line meets the curve at one point with multiplicity two: it is a horizontal tangent, so the point is stationary. A negative discriminant means the line misses the curve; asymptotes and crossings are found differently.
:::

::: q numeric d2 id=rfi-23 sec=3 kind=detail answer=2.4142 tol=0.001
In Worked example 2, the solution of $\frac{2x}{x-1} \le x + 1$ is $1 - \sqrt2 \le x < 1$ or $x \ge c$. Give $c$ to 4 decimal places.
--- explanation
$c = 1 + \sqrt2 \approx 2.4142$, the larger root of $x^2 - 2x - 1 = 0$.
:::

::: q mcq d2 id=rfi-24 sec=2 kind=detail
At which kind of critical value does a polynomial **not** change sign?
- [ ] A simple root
- [x] A root of even multiplicity, such as a double root
- [ ] A root of odd multiplicity, such as a triple root
- [ ] Any root of a cubic
--- explanation
$(x - a)^{2m}$ is non-negative on both sides of $a$, so it does not change the sign. Simple and triple roots (odd multiplicity) do change the sign; a cubic may have a double root, where it does not.
:::

::: q mcq d2 id=rfi-25 sec=9 kind=detail
A question says: "Use algebra to find the set of values of $x$ for which $\frac{x^2}{x - 2} > x + 3$." Which response earns full marks?
- [ ] A sketch of both graphs with the intervals read off by eye
- [ ] A table of values from a calculator
- [x] Multiplying by $(x - 2)^2$, factorising, finding critical values and stating the intervals
- [ ] Multiplying by $x - 2$ and solving $x^2 > (x + 3)(x - 2)$
--- explanation
"Use algebra" requires an algebraic method. Sketches and tables are not algebra. Multiplying by $x - 2$ ignores the case $x < 2$ and gives a wrong answer. (The correct answer is $2 < x < 6$: the inequality becomes $\frac{6 - x}{x - 2} > 0$.)
:::

::: q mcq d2 id=rfi-26 sec=9
A student's answer to a rational inequality is "$x < -1$ or $2 \le x < 5$", where the original denominator is $(x + 1)(x - 5)$ and the numerator is zero at $x = 2$. Which quick check is most useful?
- [ ] Differentiate the expression
- [x] Substitute one value from an included interval and one from an excluded interval into the original inequality
- [ ] Square both sides
- [ ] Check the answer has three critical values
--- explanation
Testing a value in each kind of interval catches sign errors immediately. Differentiation and squaring are irrelevant, and the number of critical values can be right while the selected intervals are wrong.
:::
