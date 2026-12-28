---
id: alm.algebra-and-functions.graphs-modulus-and-transformations
title: Graphs, modulus and transformations
version: 1
updated: 2026-12-28
minutes: 150
---
# Objectives
- Sketch polynomial graphs (cubics and quartics) from factorised form, showing intercepts, end behaviour and repeated roots.
- Sketch reciprocal graphs $y = \dfrac{a}{x}$, $y = \dfrac{a}{x^2}$ and their translations, stating the equations of vertical and horizontal asymptotes.
- Express and use proportional relationships ($y \propto x^n$, $y \propto \dfrac{1}{x^n}$) and recognise their graphs.
- Use the intersections of graphs to count and find the solutions of equations.
- Define the modulus function, sketch $y = |ax + b|$, $y = |f(x)|$ and $y = f(|x|)$, and solve modulus equations and inequalities algebraically and graphically, rejecting invalid solutions.
- Describe and apply the transformations $y = af(x)$, $y = f(x) + a$, $y = f(x + a)$, $y = f(ax)$, $y = -f(x)$ and $y = f(-x)$, and combinations of them, tracking points, turning points and asymptotes.

# Prerequisites
- Factorising and sketching quadratics and cubics (the quadratics and polynomials lessons).
- Solving linear and quadratic equations and inequalities.
- Algebraic fractions, especially writing $\dfrac{2x + 5}{x + 2}$ as $2 + \dfrac{1}{x + 2}$ (the previous lesson).
- Coordinates, gradients and the equation of a straight line.

# Why graphs, modulus and transformations matter
**Graphs are the language of A-level Mathematics.** Nearly every topic in the course is easier to understand, and often easier to answer, with a sketch. A sketch tells you how many solutions an equation has before you solve it, warns you when an algebraic answer is impossible, and shows the shape of a function at a glance. This lesson collects the tools you need to sketch confidently:

- a **library** of standard graphs: polynomials, reciprocals, the modulus function;
- the **modulus** operation $|\ |$, which turns negative values positive and creates graphs with sharp corners;
- **transformations**, which build new graphs from old ones by sliding, stretching and reflecting, so that one known graph gives you an infinite family.

**Why transformations are such a powerful idea.** Once you know what $y = f(x)$ looks like, you can sketch $y = 3f(2x - 1) + 4$ without plotting a single point, simply by knowing what each change in the formula does to the picture. The same four rules apply to every function you will meet: quadratics, cubics, $\sin x$, $e^x$, $\ln x$, $\dfrac1x$. A small amount of theory, learned properly, covers a huge amount of examination content.

**Where it is examined.** All three boards list these statements:

- graphs of functions and curve sketching, including polynomials, $\dfrac{a}{x}$ and $\dfrac{a}{x^2}$ with their asymptotes (AQA B7, Edexcel 2.7, OCR 1.02m to 1.02o);
- proportional relationships and their graphs (AQA B7, Edexcel 2.7, OCR 1.02r);
- using intersection points to solve equations (AQA B7, Edexcel 2.7, OCR 1.02p, 1.02q);
- the modulus of a linear function and solving modulus equations and inequalities (AQA B7, Edexcel 2.7, OCR 1.02l, 1.02s, 1.02t);
- transformations and their combinations (AQA B9, Edexcel 2.9, OCR 1.02w, 1.02x).

Typical questions: "Sketch the curve, showing the coordinates of any points where it meets the axes and the equations of any asymptotes" (3 to 4 marks); "Hence state the number of real solutions of ..." (1 to 2 marks); "Solve $|2x - 3| = x + 1$" (3 to 4 marks); and "The curve $y = f(x)$ has a maximum at $(2, 5)$. Write down the coordinates of the maximum on $y = 3f(2x)$" (2 marks).

Pause and predict: the graph of $y = x^2$ is moved 3 units to the right. Is its new equation $y = (x + 3)^2$ or $y = (x - 3)^2$? Decide, and keep your reason; the transformations section explains it.

# Sketching polynomial graphs
**What a sketch must show.** A sketch is not an accurate plot. It must show the correct **shape**, the points where the curve meets the **axes** (with coordinates), the behaviour at the **ends**, and anything else the question asks for (turning points, asymptotes). It should be smooth and drawn in one sweep where the curve is continuous.

**From factorised form.** For $y = (x + 1)(x - 2)(x - 4)$:

- **$x$-intercepts**: the roots $x = -1, 2, 4$.
- **$y$-intercept**: put $x = 0$: $y = (1)(-2)(-4) = 8$.
- **End behaviour**: the leading term is $x^3$ (positive coefficient), so $y \to +\infty$ as $x \to +\infty$ and $y \to -\infty$ as $x \to -\infty$. The curve comes up from bottom left and goes off to top right.

**Leading coefficient and degree decide the ends.**

| leading term | as $x \to -\infty$ | as $x \to +\infty$ |
|---|---|---|
| $+x^3$ (odd degree, positive) | down | up |
| $-x^3$ (odd degree, negative) | up | down |
| $+x^4$ (even degree, positive) | up | up |
| $-x^4$ (even degree, negative) | down | down |

For a product of factors, the leading coefficient is the product of the leading coefficients of the factors. In $y = (2 - x)(x + 3)^2$ the leading term is $(-x)(x^2) = -x^3$, so the curve rises to the left and falls to the right. Factors like $(2 - x)$ are a classic trap: write them as $-(x - 2)$ if it helps.

**Repeated roots.** At a single root the curve crosses the axis. At a **double** root, from a factor $(x - a)^2$, the curve **touches** the axis and turns back (the factor is never negative, so the sign of $y$ does not change). At a **triple** root, from $(x - a)^3$, it crosses with a horizontal tangent (a point of inflection). So $y = x^2(2x - 1)^2$, an example from the Edexcel guidance, touches the $x$-axis at $x = 0$ and at $x = \tfrac12$ and is never negative.

**Quartics.** $y = (x + 2)(x + 1)(x - 1)(x - 3)$ has four single roots and positive leading coefficient: it starts high on the left, crosses at $-2$, $-1$, $1$, $3$ (going down, up, down, up), and ends high. Its $y$-intercept is $(2)(1)(-1)(-3) = 6$.

**What a sketch does not need.** You do not need the exact positions of turning points unless asked (that needs differentiation), but turning points must be in sensible places: between consecutive roots, and with the curve not wiggling more than its degree allows. A cubic has at most two turning points, a quartic at most three.

Pause and predict: describe the sketch of $y = -x(x - 3)^2$. (Leading term $-x^3$: high on the left, low on the right. It crosses at $x = 0$ and touches at $x = 3$, staying below the axis just either side of $3$.)

# Reciprocal graphs and asymptotes
**The graph of $y = \dfrac{a}{x}$.** For $a > 0$, take $y = \dfrac{1}{x}$:

- it is undefined at $x = 0$; as $x \to 0^+$, $y \to +\infty$, and as $x \to 0^-$, $y \to -\infty$;
- as $x \to \pm\infty$, $y \to 0$, but $y$ is never 0;
- it has two separate branches, in the first and third quadrants, and is symmetric under a half-turn about the origin (it is an **odd** function: $f(-x) = -f(x)$).

The line $x = 0$ is a **vertical asymptote** and $y = 0$ is a **horizontal asymptote**: lines the curve gets arbitrarily close to without reaching. For $a < 0$ the branches are in the second and fourth quadrants. A larger $|a|$ pushes the branches further from the axes: $y = \dfrac{4}{x}$ passes through $(2, 2)$, while $y = \dfrac{1}{x}$ passes through $(1, 1)$.

**The graph of $y = \dfrac{a}{x^2}$.** For $a > 0$, $y$ is **always positive** (because $x^2 > 0$), so both branches lie **above** the $x$-axis, in the first and second quadrants. The graph is symmetric in the $y$-axis (an **even** function: $f(-x) = f(x)$). The asymptotes are again $x = 0$ and $y = 0$. Near $x = 0$ it shoots up much faster than $\dfrac1x$, and far away it approaches 0 much faster: at $x = 10$, $\dfrac{1}{x} = 0.1$ but $\dfrac{1}{x^2} = 0.01$.

**Translated reciprocals.** The curve
$$y = \frac{a}{x + b} + c$$
is $y = \dfrac{a}{x}$ moved left by $b$ and up by $c$ (this is a transformation; the general rule comes later in this lesson). So its asymptotes are
$$x = -b \quad\text{(where the denominator is zero)} \qquad\text{and}\qquad y = c \quad\text{(what } y \text{ approaches as } x \to \pm\infty\text{)}.$$
For example, $y = \dfrac{2}{x + 3} - 1$ has asymptotes $x = -3$ and $y = -1$. This is the Edexcel example form "$y = \dfrac{2}{x + a} + b$ has asymptotes $y = b$ and $x = -a$".

::: viz plot x=-8:8 y=-8:8 | The curve is $y = \dfrac{a}{x + b} + c$ and the horizontal line is $y = c$, its horizontal asymptote. Drag b and watch the vertical asymptote $x = -b$ move the opposite way to the sign of b. Drag c and the whole curve moves up with its horizontal asymptote. Make a negative and the branches jump into the other pair of quadrants formed by the asymptotes.
y = a/(x + b) + c
y2 = c + 0*x
param a = 2 [-6, 6]
param b = 0 [-5, 5]
param c = 0 [-5, 5]
:::

**Finding intercepts.** For $y = \dfrac{3}{x - 2} + 1$: at $x = 0$, $y = -\tfrac32 + 1 = -\tfrac12$; at $y = 0$, $\dfrac{3}{x - 2} = -1$, so $x - 2 = -3$ and $x = -1$. Worked example 1 sketches this curve.

**Rational functions in another form.** If you are given $y = \dfrac{2x + 5}{x + 2}$, divide first (the previous lesson): $\dfrac{2x + 5}{x + 2} = 2 + \dfrac{1}{x + 2}$. Now it is clearly $y = \dfrac1x$ translated by $-2$ horizontally and $+2$ vertically, with asymptotes $x = -2$ and $y = 2$. The horizontal asymptote of $\dfrac{px + q}{x + r}$ is $y = p$, the ratio of leading coefficients, because for large $x$ the constants $q$ and $r$ hardly matter.

Pause and predict: what are the asymptotes of $y = \dfrac{5}{(x - 1)^2} + 2$, and is the curve ever below $y = 2$? (Asymptotes $x = 1$ and $y = 2$; no, because $\dfrac{5}{(x - 1)^2} > 0$.)

# Proportional relationships
**Direct proportion.** "$y$ is directly proportional to $x$", written $y \propto x$, means $y = kx$ for some constant $k$ (the constant of proportionality). Its graph is a straight line **through the origin** with gradient $k$. Doubling $x$ doubles $y$.

**Other powers.** "$y$ is proportional to the square of $x$" means $y = kx^2$; "$y$ is proportional to the cube root of $x$" means $y = k\sqrt[3]{x}$. In general $y \propto x^n$ means $y = kx^n$.

**Inverse proportion.** "$y$ is inversely proportional to $x$", written $y \propto \dfrac1x$, means $y = \dfrac{k}{x}$: a reciprocal graph. Doubling $x$ halves $y$, and the product $xy = k$ is constant. "Inversely proportional to the square" means $y = \dfrac{k}{x^2}$, as in the inverse square laws of gravity, light intensity and electrostatics.

**Method for proportion problems.**
1. Write the relationship as an equation with a constant $k$.
2. Use the given pair of values to find $k$.
3. Write the equation with the value of $k$, then answer the question.

For example, if $y$ is inversely proportional to $x^2$ and $y = 36$ when $x = 2$, then $36 = \dfrac{k}{4}$, so $k = 144$ and $y = \dfrac{144}{x^2}$. When $x = 3$, $y = 16$. Worked example 2 continues this.

**Recognising proportion from a graph.** If $y \propto x^n$, then plotting $y$ against $x^n$ (not against $x$) gives a straight line through the origin with gradient $k$. So to test whether intensity is inversely proportional to the square of distance, plot $I$ against $\dfrac{1}{d^2}$: a straight line through the origin confirms it. (Logarithmic graphs, met in the exponentials lesson, find an unknown power $n$.)

**Scaling reasoning.** Proportion makes quick reasoning possible without finding $k$. If $y \propto x^3$ and $x$ is multiplied by 2, then $y$ is multiplied by $2^3 = 8$. If $y \propto \dfrac{1}{x^2}$ and $x$ is multiplied by 3, $y$ is divided by 9. This is how TMUA questions on proportion are usually solved.

Pause and predict: the time $T$ for a pendulum to swing is proportional to the square root of its length $L$. By what factor must you increase $L$ to double $T$? (By 4, since $T = k\sqrt L$ and $\sqrt{4L} = 2\sqrt L$.)

# Solving equations with intersections
**The principle.** The solutions of $f(x) = g(x)$ are the $x$-coordinates of the points where the graphs $y = f(x)$ and $y = g(x)$ meet. So the **number** of solutions is the number of intersection points. This is the key to "show that the equation has exactly $n$ real roots" and "hence state the number of solutions" questions.

**Example.** How many real solutions has $x^3 - 3x = 1$? Sketch $y = x^3 - 3x = x(x^2 - 3)$, which crosses the axis at $0$ and $\pm\sqrt3$, with a local maximum at $(-1, 2)$ and a local minimum at $(1, -2)$. The horizontal line $y = 1$ lies between $-2$ and $2$, so it crosses the cubic **three** times. There are three real solutions, even though none of them is a nice number.

**Choosing the split.** You may rearrange the equation into $f(x) = g(x)$ in any way you like, so choose two graphs you can sketch easily. For $x^3 - 3x - 1 = 0$, the split "$x^3 - 3x = 1$" uses a cubic and a horizontal line. For $\dfrac{1}{x} = x^2 - 4$, sketch the reciprocal and the parabola: the parabola crosses the left branch of $\dfrac1x$ twice and the right branch once, giving three solutions.

**Sketches warn you about algebra.** If a sketch shows two intersections but your algebra gives three, something is wrong. If the algebra produces a square root of a negative number, the sketch should show the graphs missing each other. Using the two together is how strong students catch errors.

**Exam wording.** "Using your sketch, explain why the equation ... has exactly two real roots" needs a sentence like "The graphs of $y = \ldots$ and $y = \ldots$ intersect at exactly two points, so the equation has exactly two real roots." The sketch alone, or the number alone, is not enough.

Pause and predict: how many solutions has $\dfrac{1}{x^2} = x + 2$? Sketch before reading on. (On the right, the curve falls and the line rises, so they meet once. On the left, the line is above the axis for $-2 < x < 0$ and the curve is always above the axis, and at $x = -1$ both equal 1, so they meet there; a careful look shows a second crossing on the left as well. Algebra settles it: $x^3 + 2x^2 - 1 = 0$ factorises as $(x + 1)(x^2 + x - 1) = 0$, giving $x = -1$ and $x = \tfrac{-1 \pm \sqrt5}{2}$, that is about $0.618$ and $-1.618$. So there are **three** solutions. Two crossings close together are easy to miss on a rough sketch, which is exactly why you confirm a count with algebra when you can.)

# The modulus function
**Definition.** The **modulus** (or absolute value) of a real number $x$ is
$$|x| = \begin{cases} x & x \ge 0, \\ -x & x < 0. \end{cases}$$
So $|5| = 5$, $|-5| = 5$ and $|0| = 0$. The second line is not "make it negative": when $x$ is negative, $-x$ is **positive**. Geometrically, $|x|$ is the **distance** of $x$ from 0 on the number line, and $|a - b|$ is the distance between $a$ and $b$. This distance view is often the quickest way to think: $|x - 2| = 3$ says "$x$ is 3 away from 2", so $x = -1$ or $x = 5$.

**Properties.** For all real $a$ and $b$:

- $|a| \ge 0$, and $|a| = 0$ only when $a = 0$;
- $|-a| = |a|$;
- $|ab| = |a|\,|b|$ and $\left|\dfrac ab\right| = \dfrac{|a|}{|b|}$ ($b \ne 0$);
- $|a|^2 = a^2$, and $\sqrt{a^2} = |a|$ (not $a$: $\sqrt{(-3)^2} = 3$);
- the **triangle inequality** $|a + b| \le |a| + |b|$, with equality exactly when $a$ and $b$ have the same sign (or one is zero).

**But not** $|a + b| = |a| + |b|$ in general: $|3 + (-5)| = 2$ while $|3| + |-5| = 8$. Proof of the triangle inequality: both sides are non-negative, so it is enough to compare squares. $(|a| + |b|)^2 = a^2 + 2|a||b| + b^2$ and $|a + b|^2 = a^2 + 2ab + b^2$, and $ab \le |ab| = |a||b|$. $\blacksquare$

**The graph of $y = |ax + b|$.** Start with the straight line $y = ax + b$. Where it is above the $x$-axis, $|ax + b| = ax + b$, so nothing changes. Where it is below, the modulus changes the sign of $y$, which **reflects that part in the $x$-axis**. The result is a V shape with its vertex on the $x$-axis at $x = -\dfrac{b}{a}$. For example, $y = |2x - 3|$ has its vertex at $\left(\tfrac32, 0\right)$, meets the $y$-axis at $(0, 3)$, and has gradient $2$ to the right of the vertex and $-2$ to the left.

**A vertex off the axis.** $y = |2x - 5| + 1$ is $y = |2x - 5|$ moved up 1, so its vertex is $\left(\tfrac52, 1\right)$ and its $y$-intercept is $5 + 1 = 6$. $y = 4 - |x + 1|$ is an upside-down V with vertex $(-1, 4)$.

**Why the corner is sharp.** On the left of the vertex the graph has gradient $-a$, on the right $+a$ (for $a > 0$). The gradient jumps at the vertex, so the graph has a corner and there is no tangent there. This is the first function you meet that is continuous but not differentiable at a point.

Pause and predict: sketch $y = |x + 2|$ and $y = |x| + 2$. How are they different? (The first has vertex $(-2, 0)$, the second vertex $(0, 2)$. One is a horizontal shift of $y = |x|$, the other a vertical shift.)

# The graphs of y = |f(x)| and y = f(|x|)
**$y = |f(x)|$: modulus outside.** For each $x$, take the height $f(x)$ and make it non-negative. So:

- parts of $y = f(x)$ **above or on** the $x$-axis stay as they are;
- parts **below** the $x$-axis are **reflected in the $x$-axis**.

The graph of $y = |f(x)|$ never goes below the $x$-axis. Minimum points below the axis become maximum points above it, and where $f$ crossed the axis, $|f|$ usually has a sharp corner.

**$y = f(|x|)$: modulus inside.** For $x \ge 0$, $|x| = x$, so $f(|x|) = f(x)$: the right-hand half is unchanged. For $x < 0$, $f(|x|) = f(-x)$, which takes the value that $f$ has at the mirror point $-x > 0$. So:

- **delete** the part of $y = f(x)$ to the left of the $y$-axis;
- **reflect** the right-hand part in the $y$-axis to replace it.

The graph of $y = f(|x|)$ is always symmetric in the $y$-axis. Anything $f$ did for negative $x$ is irrelevant.

**Two ways to remember which is which.** Algebraically: in $|f(x)|$ the modulus acts on the **output** $y$, so it changes heights (vertical reflection of negative $y$); in $f(|x|)$ it acts on the **input** $x$, so it changes where you read the graph (horizontal mirror of positive $x$). Pictorially: $|f(x)|$ "folds up" along the $x$-axis; $f(|x|)$ "copies the right half onto the left" along the $y$-axis.

::: viz plot x=-5:5 y=-6:8 | Three curves: $y = f(x)$ with $f(x) = x^2 - 2x - 3 + p$, then $y = |f(x)|$ and $y = f(|x|)$. Start with $p = 0$. Notice that $|f(x)|$ flips the dip between $x = -1$ and $x = 3$ above the axis, so the minimum $(1, -4)$ becomes a maximum $(1, 4)$, while $f(|x|)$ keeps the right half and mirrors it, so it has two minima, at $(\pm1, -4)$. Drag p upwards: once $p \ge 4$, $f(x)$ is never negative, and $|f(x)|$ is identical to $f(x)$.
y = x^2 - 2*x - 3 + p
y2 = abs(x^2 - 2*x - 3 + p)
y3 = abs(x)^2 - 2*abs(x) - 3 + p
param p = 0 [-3, 6]
:::

**Coordinates to track.** For $f(x) = x^2 - 2x - 3 = (x - 3)(x + 1)$, with minimum $(1, -4)$ and $y$-intercept $(0, -3)$:

| feature | $y = f(x)$ | $y = \lvert f(x)\rvert$ | $y = f(\lvert x\rvert)$ |
|---|---|---|---|
| $x$-intercepts | $-1$, $3$ | $-1$, $3$ | $-3$, $3$ |
| $y$-intercept | $-3$ | $3$ | $-3$ |
| turning points | min $(1, -4)$ | max $(1, 4)$ | min $(1, -4)$ and $(-1, -4)$, and a corner at $(0, -3)$ |

Worked example 4 uses this function to count solutions of $|f(x)| = k$.

Pause and predict: for $f(x) = 2x - 4$, sketch $y = f(|x|) = 2|x| - 4$. Where does it meet the $x$-axis? (A V with vertex $(0, -4)$, meeting the axis at $x = \pm2$.)

# Solving modulus equations and inequalities
**Three methods.** For an equation like $|2x - 3| = x + 1$ there are three reliable approaches, and you should know all of them.

**Method 1: cases from the definition.** $|A| = B$ means $A = B$ or $A = -B$, **with $B \ge 0$**. So
- $2x - 3 = x + 1$ gives $x = 4$; check $x + 1 = 5 \ge 0$. Valid.
- $2x - 3 = -(x + 1)$ gives $3x = 2$, $x = \tfrac23$; check $x + 1 = \tfrac53 \ge 0$. Valid.

Both solutions stand. But you **must** check: the right-hand side of $|A| = B$ cannot be negative. For $|x - 1| = 2x + 4$, the cases give $x = -5$ and $x = -1$; at $x = -5$ the right side is $-6$, so $x = -5$ is rejected. Only $x = -1$ is a solution (check: $|-2| = 2$).

**Method 2: squaring.** When **both** sides are moduli, or both are known to be non-negative, you may square: $|A| = |B| \iff A^2 = B^2$. For $|x + 1| = |2x - 4|$:
$$x^2 + 2x + 1 = 4x^2 - 16x + 16 \implies 3x^2 - 18x + 15 = 0 \implies x^2 - 6x + 5 = 0,$$
so $x = 1$ or $x = 5$. Squaring both sides of $|2x - 3| = x + 1$ would also work, but only because you then check $x + 1 \ge 0$; squaring can introduce solutions of $|A| = -B$ as well, so checking is never optional.

**Method 3: graphs.** Sketch $y = |2x - 3|$ and $y = x + 1$ and find where they cross. The sketch tells you there are two intersections, one on each arm of the V, and which equation each comes from: the right arm is $y = 2x - 3$ and the left arm is $y = -(2x - 3) = 3 - 2x$. This is the method OCR 1.02t asks for ("solve graphically"), and it is the best way to understand the inequalities.

::: viz plot x=-3:7 y=-3:10 | The V is $y = |a x + b|$ and the line is $y = m x + k$. With the starting values this is $|2x - 3| = x + 1$: the line crosses the V at $x = \tfrac23$ (left arm) and $x = 4$ (right arm). Drag k down until the line passes below the vertex $\left(\tfrac32, 0\right)$: at $k = -\tfrac32$ it touches the vertex, and below that there are no solutions. Then read off the inequality $|2x - 3| > x + 1$: it holds where the V is above the line.
y = abs(a*x + b)
y2 = m*x + k
param a = 2 [-3, 3]
param b = -3 [-5, 5]
param m = 1 [-3, 3]
param k = 1 [-4, 6]
:::

**Inequalities: the distance view.** For $c > 0$,
$$|x - a| < c \iff a - c < x < a + c, \qquad |x - a| > c \iff x < a - c \text{ or } x > a + c.$$
"Less than" gives one interval (within distance $c$ of $a$); "greater than" gives two pieces (further than $c$ from $a$). So $|x - 2| < 3 \iff -1 < x < 5$.

::: viz numberline from=-6 to=9 int=no x=0 | Condition A is $|x - 2| < 3$ and condition B is $-1 < x < 5$. Drag x along the line and check that A and B are true together and false together: they are equivalent. Notice the end points $-1$ and $5$ are each exactly 3 away from 2, and are excluded because the inequality is strict.
A: abs(x - 2) < 3
B: -1 < x and x < 5
:::

**Inequalities with a variable on the other side.** For $|3x - 2| < x + 4$, use $|A| < B \iff -B < A < B$, which is valid whatever the sign of $B$ (if $B \le 0$ both parts cannot hold, and correctly there are no solutions there):
$$-(x + 4) < 3x - 2 < x + 4.$$
The right part gives $2x < 6$, so $x < 3$; the left part gives $4x > -2$, so $x > -\tfrac12$. Hence $-\tfrac12 < x < 3$.

For $|2x - 3| > x + 1$ the graph is clearest: the V is above the line outside the two intersection points, so $x < \tfrac23$ or $x > 4$.

**Squaring inequalities.** If both sides are non-negative, $|A| < |B| \iff A^2 < B^2$. For $|x + 1| < |2x - 4|$ this gives $3x^2 - 18x + 15 > 0$, that is $(x - 1)(x - 5) > 0$, so $x < 1$ or $x > 5$.

Pause and predict: how many solutions does $|x - 3| = -2$ have? (None: a modulus is never negative.)

# Transformations of graphs
**The four basic transformations.** Each one changes the formula in one place and the picture in one way. Let $(p, q)$ be a point on $y = f(x)$.

| equation | transformation | point $(p, q)$ moves to |
|---|---|---|
| $y = f(x) + a$ | translation by $\begin{pmatrix}0\\a\end{pmatrix}$ (up $a$) | $(p, q + a)$ |
| $y = f(x + a)$ | translation by $\begin{pmatrix}-a\\0\end{pmatrix}$ (left $a$) | $(p - a, q)$ |
| $y = af(x)$ | stretch parallel to the $y$-axis, scale factor $a$ | $(p, aq)$ |
| $y = f(ax)$ | stretch parallel to the $x$-axis, scale factor $\dfrac1a$ | $\left(\dfrac pa, q\right)$ |

Two special cases: $y = -f(x)$ (that is, $a = -1$ outside) is a **reflection in the $x$-axis**, and $y = f(-x)$ is a **reflection in the $y$-axis**.

**The pattern: outside behaves, inside misbehaves.** Changes **outside** the function ($+a$, $\times a$) act on $y$ exactly as written. Changes **inside** ($x + a$, $ax$) act on $x$ the **opposite** way: $+a$ moves left, and $\times a$ shrinks by $a$. Here is why, in two ways.

**Why inside is opposite: the point argument.** Take $y = f(x + 3)$. Which $x$ gives the same height that $f$ had at $x = p$? We need $x + 3 = p$, so $x = p - 3$. Every height of $f$ now happens 3 units **earlier**, so the graph has moved **left** by 3. Similarly, on $y = f(2x)$, the height $f$ had at $p$ now happens where $2x = p$, at $x = \dfrac p2$: everything is pulled towards the $y$-axis by a factor of 2, a stretch with scale factor $\tfrac12$.

**Why inside is opposite: the equation argument.** Moving the graph of $y = f(x)$ right by $h$ means a point $(X, Y)$ is on the new graph exactly when $(X - h, Y)$ was on the old one, that is when $Y = f(X - h)$. So the new equation is $y = f(x - h)$: a move **right** by $h$ replaces $x$ with $x - h$. This answers the Pause and predict at the start of the lesson: $y = x^2$ moved right 3 is $y = (x - 3)^2$, whose vertex $(3, 0)$ is indeed to the right.

::: viz plot x=-5:5 y=-8:8 | The thin curve is $y = f(x) = x^3 - 3x$, with a maximum at $(-1, 2)$ and a minimum at $(1, -2)$. The second curve is $y = a\,f(b(x + c)) + d$. Change one slider at a time from the start values $a = 1$, $b = 1$, $c = 0$, $d = 0$. Set $c = 1$: the curve moves left, so the maximum goes to $(-2, 2)$. Reset c and set $b = 2$: the curve is squashed towards the y-axis, and the maximum goes to $(-0.5, 2)$. Set $a = -1$: the maximum and minimum swap roles. Predict each move before you drag.
y = x^3 - 3*x
y2 = a*((b*(x + c))^3 - 3*(b*(x + c))) + d
param a = 1 [-3, 3]
param b = 1 [-3, 3]
param c = 0 [-3, 3]
param d = 0 [-4, 4]
:::

**What happens to special features.**

- **Roots.** $y = af(x)$ keeps the roots ($0 \times a = 0$); $y = f(x) + a$ usually changes them.
- **Asymptotes.** They move like any other feature: under $y = f(x - 2) + 3$, the vertical asymptote $x = 0$ of $\dfrac1x$ becomes $x = 2$ and the horizontal asymptote $y = 0$ becomes $y = 3$. A vertical stretch $y = af(x)$ multiplies a horizontal asymptote $y = c$ to $y = ac$ but leaves vertical asymptotes alone.
- **Turning points.** Their coordinates follow the point rule. A negative $a$ outside turns maxima into minima.
- **Intercepts.** The $y$-intercept of $y = af(x)$ is $a f(0)$; the $y$-intercept of $y = f(ax)$ is still $f(0)$.

**Describing a transformation fully.** Mark schemes want both the type and the details:

- "Translation by the vector $\begin{pmatrix}-3\\0\end{pmatrix}$" (not "move left 3", which may be accepted but is weaker; never "shift").
- "Stretch parallel to the $x$-axis (horizontally) with scale factor $\tfrac12$". Saying "in the $x$-direction" is also accepted; "parallel to" means the direction points move in.
- "Reflection in the $y$-axis".

**Trigonometric and exponential examples.** The same rules give $y = 3 + \sin 2x$ (stretch parallel to the $x$-axis scale factor $\tfrac12$, then up 3) and $y = e^{x - 1}$ (right 1). Edexcel 2.9 lists $\sqrt x$, $\sin x$, $\cos x$, $\tan x$, $e^x$ and $a^x$ among the functions to transform.

Pause and predict: the point $(4, -6)$ is on $y = f(x)$. Where does it go on $y = -f\left(\tfrac x2\right)$? (Inside $\times\tfrac12$ stretches by 2 horizontally, outside minus reflects: $(8, 6)$.)

# Combining transformations
**Order can matter.** When two transformations act in the **same direction**, the order matters. When they act in different directions (one on $x$, one on $y$) the order does not matter.

**Vertical: $y = af(x) + b$.** Read it as "multiply by $a$, then add $b$": stretch by $a$ first, then translate up $b$. A point $(p, q)$ goes to $(p, aq + b)$. If you translated first, you would get $a(q + b) = aq + ab$, which is different: that is the graph of $y = a(f(x) + b)$.

**Horizontal: $y = f(bx + c)$.** This is the subtle one. Write it as $y = f\left(b\left(x + \tfrac cb\right)\right)$, or solve for the new $x$: the point $(p, q)$ goes to where $bx + c = p$, that is to
$$\left(\frac{p - c}{b},\ q\right).$$
Two equally valid descriptions:

- **translate first, then stretch**: translate by $\begin{pmatrix}-c\\0\end{pmatrix}$ (giving $f(x + c)$), then stretch parallel to the $x$-axis by $\tfrac1b$ (replacing $x$ by $bx$ gives $f(bx + c)$);
- **stretch first, then translate**: stretch by $\tfrac1b$ (giving $f(bx)$), then translate by $\begin{pmatrix}-\frac cb\\0\end{pmatrix}$ (replacing $x$ by $x + \tfrac cb$ gives $f(bx + c)$).

The translation distance depends on the order: $c$ if you translate first, $\dfrac cb$ if you stretch first. Students who say "stretch by $\tfrac12$ then translate left 3" for $f(2x + 3)$ lose the mark; the correct second step is "translate left $\tfrac32$".

::: viz steps | Mapping the maximum $(2, 5)$ of $y = f(x)$ to the curve $y = 3f(2x - 4) + 1$, one transformation at a time. Predict each new point before revealing it.
**Inside first: solve for the new $x$.** On the new curve the height $f(2)$ occurs where $2x - 4 = 2$, so $x = 3$. The horizontal part of the transformation sends $x = 2$ to $x = 3$.
--- step
**As a sequence, horizontally.** $f(2x - 4) = f(2(x - 2))$. Stretch parallel to the $x$-axis with scale factor $\tfrac12$: $(2, 5) \to (1, 5)$. Then translate by $\begin{pmatrix}2\\0\end{pmatrix}$: $(1, 5) \to (3, 5)$. (Or translate by $\begin{pmatrix}4\\0\end{pmatrix}$ first, to $(6, 5)$, then stretch by $\tfrac12$, to $(3, 5)$.)
--- step
**Outside: multiply, then add.** Stretch parallel to the $y$-axis with scale factor 3: $(3, 5) \to (3, 15)$. Then translate by $\begin{pmatrix}0\\1\end{pmatrix}$: $(3, 15) \to (3, 16)$.
--- step
**Result.** The maximum of $y = 3f(2x - 4) + 1$ is at $(3, 16)$. It is still a maximum because the vertical scale factor 3 is positive. A one-line check: the new curve at $x = 3$ is $3f(2) + 1 = 3(5) + 1 = 16$.
:::

**The safest general method.** For $y = a f(bx + c) + d$, map each point $(p, q)$ by
$$x_{\text{new}} = \frac{p - c}{b}, \qquad y_{\text{new}} = aq + d.$$
Then check by substituting $x_{\text{new}}$ into the new equation. This avoids all arguments about order.

**Recognising a transformation from two equations.** To see how $y = \dfrac{2x + 5}{x + 2}$ is related to $y = \dfrac1x$, rewrite it as $2 + \dfrac{1}{x + 2}$: it is $y = \dfrac1x$ translated by $\begin{pmatrix}-2\\2\end{pmatrix}$. For quadratics, completing the square does the same job: $y = x^2 - 6x + 11 = (x - 3)^2 + 2$ is $y = x^2$ translated by $\begin{pmatrix}3\\2\end{pmatrix}$.

**Reflections combined with translations.** $y = f(-x)$ followed by "left 2" gives $f(-(x + 2)) = f(-x - 2)$, but "left 2" followed by $f(-x)$ gives $f(-x + 2)$. Use the point rule: for $y = f(2 - x)$, the point $(p, q)$ goes to $x = 2 - p$, a reflection in the line $x = 1$.

Pause and predict: the curve $y = f(x)$ has a minimum at $(-1, 4)$. Where is the stationary point of $y = -2f(x + 3) + 1$, and what type is it? ($x = -1 - 3 = -4$, $y = -2(4) + 1 = -7$; the negative factor makes it a maximum: $(-4, -7)$.)

# How graphs, modulus and transformations are examined
**Question type 1: sketch a curve.** Method: find and label every intercept with coordinates; give asymptote equations; get end behaviour and repeated roots right; draw smoothly. Typical marks: B1 shape, B1 each correct feature.

**Question type 2: sketch a transformed graph from a given sketch.** You are given $y = f(x)$ with labelled points, and asked for $y = f(x + 2)$, $y = 2f(x)$, $y = |f(x)|$, $y = f(|x|)$ and so on. Method: map every labelled point and asymptote with the point rule, then join them in the right shape. Label new coordinates on your sketch.

**Question type 3: count or find solutions.** "Hence state the number of roots" means draw the two graphs and count intersections, with a sentence of explanation. "Hence solve" means find the intersections exactly, using algebra.

**Question type 4: modulus equations and inequalities.** Method: sketch first, so you know how many solutions to expect and which arm each comes from; solve each case algebraically; check that each solution satisfies the original equation (right-hand side non-negative); for an inequality, read the regions off the sketch.

**Question type 5: describe a transformation.** Give the type (translation, stretch, reflection) and its details (vector, direction and scale factor, mirror line). For combinations, give the transformations in an order that works.

**Question type 6: proportion.** Set up the equation with $k$, find $k$, answer. Or reason with scale factors.

**Common partner topics.** Transformations appear with trigonometric graphs ($y = 2\sin(x + 30^\circ)$), exponentials ($y = e^{2x} - 3$, asymptote $y = -3$), and in "the curve is transformed so that the maximum is at ..." questions. Modulus graphs appear with functions and their inverses in the next lesson, and in TMUA questions counting solutions.

# Worked examples
::: example d1 | Sketching a translated reciprocal
Sketch $y = \dfrac{3}{x - 2} + 1$, showing its asymptotes and the coordinates of the points where it meets the axes.
--- solution
This is $y = \dfrac3x$ translated by $\begin{pmatrix}2\\1\end{pmatrix}$, so the asymptotes are $x = 2$ and $y = 1$.

- $x = 0$: $y = \dfrac{3}{-2} + 1 = -\dfrac12$, so the curve meets the $y$-axis at $\left(0, -\tfrac12\right)$.
- $y = 0$: $\dfrac{3}{x - 2} = -1$, so $x - 2 = -3$ and $x = -1$: the point $(-1, 0)$.

Since $a = 3 > 0$, the branches lie top right and bottom left of the point $(2, 1)$ where the asymptotes cross. Both intercepts are on the bottom-left branch (they have $x < 2$), which approaches $y = 1$ from below as $x \to -\infty$ and plunges down towards $x = 2$. The top-right branch comes down from $+\infty$ near $x = 2$ and approaches $y = 1$ from above.

Check: at $x = 5$, $y = 1 + 1 = 2 > 1$, confirming the top-right branch.
:::

::: example d2 | Inverse square proportion
The intensity $I$ of light from a lamp is inversely proportional to the square of the distance $d$ metres from the lamp. When $d = 2$, $I = 36$.
(a) Find $I$ when $d = 3$.
(b) Find $d$ when $I = 9$.
(c) Describe the straight-line graph that confirms the model.
--- solution
(a) $I = \dfrac{k}{d^2}$. With $d = 2$, $I = 36$: $36 = \dfrac k4$, so $k = 144$ and $I = \dfrac{144}{d^2}$. When $d = 3$, $I = \dfrac{144}{9} = 16$.

(b) $9 = \dfrac{144}{d^2}$, so $d^2 = 16$ and $d = 4$ (distance is positive).

Scale check: from $d = 2$ to $d = 4$ the distance doubles, so the intensity divides by $2^2 = 4$: $36 \div 4 = 9$. Correct.

(c) Plot $I$ against $\dfrac{1}{d^2}$: the model predicts a straight line through the origin with gradient $k = 144$.
:::

::: example d2 | A modulus equation and inequality
(a) Solve $|2x - 3| = x + 1$.
(b) Hence solve $|2x - 3| > x + 1$.
--- solution
(a) Sketch: $y = |2x - 3|$ is a V with vertex $\left(\tfrac32, 0\right)$ and $y$-intercept 3; the line $y = x + 1$ has gradient 1 and $y$-intercept 1, so it crosses both arms.

Right arm: $2x - 3 = x + 1$, so $x = 4$ (and $x + 1 = 5 \ge 0$).
Left arm: $-(2x - 3) = x + 1$, so $3 - 2x = x + 1$, $3x = 2$, $x = \tfrac23$ (and $x + 1 = \tfrac53 \ge 0$).

So $x = \tfrac23$ or $x = 4$.

(b) The V is above the line outside the intersections (check $x = 0$: $3 > 1$, true; $x = 2$: $1 > 3$, false). So
$$x < \tfrac23 \quad\text{or}\quad x > 4.$$
:::

::: example d2 | Counting solutions with a modulus graph
Let $f(x) = x^2 - 2x - 3$.
(a) Sketch $y = |f(x)|$, showing the coordinates of its intercepts and turning point.
(b) Find the number of solutions of $|f(x)| = k$ for each value of $k$.
--- solution
(a) $f(x) = (x - 3)(x + 1)$, a U-shaped parabola with roots $-1$ and $3$ and minimum $(1, -4)$. The part between $x = -1$ and $x = 3$ is below the axis, so it is reflected: $y = |f(x)|$ has $x$-intercepts $(-1, 0)$ and $(3, 0)$ (sharp corners), $y$-intercept $(0, 3)$ and a maximum at $(1, 4)$.

(b) Draw horizontal lines $y = k$ across the sketch.

- $k < 0$: no solutions (a modulus is never negative).
- $k = 0$: 2 solutions ($x = -1, 3$).
- $0 < k < 4$: 4 solutions (two on the outer arms, two on the reflected hump).
- $k = 4$: 3 solutions (the line touches the top of the hump at $x = 1$ and crosses the outer arms twice).
- $k > 4$: 2 solutions.

Check $k = 4$ algebraically: $f(x) = 4$ gives $x^2 - 2x - 7 = 0$, $x = 1 \pm 2\sqrt2$ (two solutions), and $f(x) = -4$ gives $(x - 1)^2 = 0$, $x = 1$ (one). Total 3.
:::

::: example d3 | Combined transformations with an asymptote
The curve $y = f(x)$ has a maximum point at $(2, 5)$, a vertical asymptote $x = 1$ and a horizontal asymptote $y = 2$. For the curve $y = 3f(2x - 4) + 1$, find
(a) the coordinates of the maximum point;
(b) the equations of the asymptotes;
(c) a sequence of transformations that maps $y = f(x)$ onto this curve.
--- solution
Use the point rule with $b = 2$, $c = -4$, $a = 3$, $d = 1$: $x_{\text{new}} = \dfrac{p + 4}{2}$ and $y_{\text{new}} = 3q + 1$.

(a) $(2, 5) \to \left(\dfrac{6}{2}, 16\right) = (3, 16)$, still a maximum since $3 > 0$.

(b) A vertical asymptote is a value of $x$: $x = 1 \to x = \dfrac{1 + 4}{2} = \dfrac52$. A horizontal asymptote is a value of $y$: $y = 2 \to y = 3(2) + 1 = 7$. So the asymptotes are $x = \tfrac52$ and $y = 7$.

(c) One valid sequence: translation by $\begin{pmatrix}4\\0\end{pmatrix}$; stretch parallel to the $x$-axis with scale factor $\tfrac12$; stretch parallel to the $y$-axis with scale factor 3; translation by $\begin{pmatrix}0\\1\end{pmatrix}$. (Equally: stretch by $\tfrac12$ horizontally, then translate by $\begin{pmatrix}2\\0\end{pmatrix}$, then the two vertical steps.) The vertical stretch must come before the vertical translation.
:::

::: stretch | Solutions of a nested modulus equation
Let $g(x) = x^2 - 4|x| + 3$.
(a) Show that $g(x) = (|x| - 1)(|x| - 3)$ and sketch $y = |g(x)|$.
(b) Find the set of values of $k$ for which $|g(x)| = k$ has exactly 4 real solutions, and the value of $k$ for which it has exactly 3.
--- solution
(a) Since $x^2 = |x|^2$, $g(x) = |x|^2 - 4|x| + 3 = (|x| - 1)(|x| - 3)$. For $x \ge 0$, $g(x) = x^2 - 4x + 3 = (x - 2)^2 - 1$, a parabola with roots 1 and 3 and minimum $(2, -1)$, and $g(0) = 3$. Because $g$ depends only on $|x|$, the graph $y = g(x) = h(|x|)$ with $h(x) = x^2 - 4x + 3$ is the right half reflected in the $y$-axis: a W shape with minima $(\pm2, -1)$ and a corner at $(0, 3)$. Then $|g|$ reflects the two dips: $y = |g(x)|$ touches zero at $x = \pm1, \pm3$, has small humps with maxima $(\pm2, 1)$, a peak (corner) at $(0, 3)$, and rises on the outside.

(b) Count the intersections of $y = k$ with the right half ($x \ge 0$), then double, remembering that $x = 0$ is counted once.

For $x \ge 0$: $|h(x)| = k$ means $h(x) = k$ or $h(x) = -k$. $h(x) = k$ gives $x = 2 \pm \sqrt{1 + k}$, and the minus root is non-negative exactly when $\sqrt{1 + k} \le 2$, that is $k \le 3$. $h(x) = -k$ gives $x = 2 \pm \sqrt{1 - k}$, real only for $k \le 1$ (both roots then lie in $[1, 3]$).

- $k = 0$: $x = 1, 3$ on the right; total **4**.
- $0 < k < 1$: four on the right; total 8.
- $k = 1$: $x = 2 \pm \sqrt2$ and $x = 2$; total 6.
- $1 < k < 3$: two on the right ($2 \pm \sqrt{1 + k}$, both positive); total **4**.
- $k = 3$: $x = 0$ and $x = 4$ on the right, and $x = 0$ is its own mirror image; total **3** ($x = 0, \pm4$).
- $k > 3$: one on the right; total 2.

So exactly 4 solutions when $k = 0$ or $1 < k < 3$, and exactly 3 when $k = 3$.

The lesson of the problem: build complicated graphs in layers ($h$, then $h(|x|)$, then $|h(|x|)|$), and count carefully at the boundary values of $k$, where a line touches a turning point or passes through a point on the axis of symmetry.
:::

# Common mistakes
- **Translating the wrong way.** $y = f(x + 3)$ moves the graph **left** 3, not right.
- **Stretching by the wrong factor.** $y = f(2x)$ is a stretch parallel to the $x$-axis with scale factor $\tfrac12$, not 2.
- **Wrong order in $f(bx + c)$.** Stretch by $\tfrac1b$ then translate by $-\tfrac cb$, or translate by $-c$ then stretch; mixing the two descriptions gives the wrong distance.
- **Wrong order in $af(x) + b$.** Stretch first, then translate. $(p, q) \to (p, aq + b)$.
- **Confusing $|f(x)|$ with $f(|x|)$.** Modulus outside reflects negative $y$ values up; modulus inside copies the right half onto the left.
- **Not rejecting invalid modulus solutions.** In $|A| = B$, any solution with $B < 0$ must go.
- **Writing $|a + b| = |a| + |b|$** or $\sqrt{a^2} = a$; the correct statements are the triangle inequality and $\sqrt{a^2} = |a|$.
- **Sketches without labels.** Unlabelled intercepts and asymptotes lose marks even if the shape is right.
- **Treating $y = \dfrac{a}{x^2}$ like $\dfrac{a}{x}$.** For $a > 0$, $\dfrac{a}{x^2}$ is never negative: both branches are above the $x$-axis.
- **Leading coefficient sign errors** with factors like $(2 - x)$, which flip the end behaviour.
- **Answering a "number of solutions" question with a number only**, without referring to the intersections on the sketch.

# Exam technique
- Draw sketches large, with axes labelled $x$ and $y$, the origin marked, and every intercept and asymptote written on the diagram.
- Draw asymptotes as dashed lines and write their equations beside them.
- For a transformed graph, list the old and new coordinates of each key point in a small table first, then draw.
- For modulus equations, sketch before solving; the sketch tells you how many solutions to find and which algebraic case gives each.
- Always check modulus solutions in the original equation.
- When describing transformations, use the words translation (with a column vector), stretch (parallel to which axis, with scale factor) and reflection (in which line). Avoid "shift", "move" and "enlarge".
- Where a question says "Hence", use the sketch you have just drawn.

# Board notes
- **AQA 7357**: B7: graphs of functions, sketching curves including polynomials, the modulus of a linear function, $\dfrac{a}{x}$ and $\dfrac{a}{x^2}$ with their vertical and horizontal asymptotes, interpreting algebraic solutions graphically, using intersection points, and proportional relationships with their graphs. B9: the effect of $y = af(x)$, $y = f(x) + a$, $y = f(x + a)$, $y = f(ax)$ and combinations of these. B8 (composite and inverse functions) is the next lesson.
- **Pearson Edexcel 9MA0**: 2.7 includes simple cubic and quartic graphs (example $y = x^2(2x - 1)^2$), the modulus of a linear function, $\dfrac ax$ and $\dfrac{a}{x^2}$, asymptotes parallel to the axes (example $y = \dfrac{2}{x + a} + b$), and proportion using $\propto$ or an equation with a constant. 2.9 lists $y = af(x)$, $y = f(x) + a$, $y = f(x + a)$, $y = f(ax)$ and combinations, including $y = f(-x)$, applied to many function types (quadratics, cubics, quartics, reciprocals, $\sqrt x$, trigonometric, $e^x$, $a^x$), with examples such as $y = 2f(3x)$ and $y = f(-x) + 1$.
- **OCR H240**: 1.02l (the modulus function, including in solving equations and inequalities), 1.02m to 1.02r (graphs, asymptotes, intersections, proportion), 1.02s (the graph of the modulus of a linear function with a single modulus sign), 1.02t (solving simple modulus equations and inequalities graphically), 1.02w (single transformations) and 1.02x (combinations of transformations).
- **$|f(x)|$ and $f(|x|)$**: the specifications name the modulus of a linear function explicitly; graphs of $y = |f(x)|$ and $y = f(|x|)$ for other functions are standard in the endorsed textbooks and appear in questions combined with transformations, so learn both.
- **TMUA** often asks how many real solutions an equation has, combining modulus and polynomial graphs exactly as in the stretch problem, and tests transformation rules in multiple choice.

# Connections
- **Quadratics and polynomials**: roots, completing the square (vertex form is a translation) and sketching from factors.
- **Algebraic fractions** (previous lesson): rewriting $\dfrac{px + q}{x + r}$ as a constant plus a reciprocal reveals its asymptotes and transformation.
- **Composite and inverse functions** (next lesson): $|f(x)|$ is the composite of $f$ followed by the modulus, and the graph of $f^{-1}$ is a reflection of $f$ in $y = x$.
- **Trigonometry**: graphs of $y = a\sin(bx + c) + d$ are transformed sine curves; period and amplitude come from the stretch factors.
- **Exponentials and logarithms**: $y = e^{x}$ transformed, asymptotes such as $y = -3$ for $y = e^{2x} - 3$, and logarithmic graphs for testing proportion.
- **Differentiation**: turning points located exactly, and the corner of $|x|$ as an example of a function that is not differentiable.
- **Numerical methods**: intersections of graphs give starting values and show how many roots there are.

# Summary
- A sketch shows shape, intercepts with coordinates, end behaviour, repeated roots and asymptotes.
- $y = \dfrac ax$ lies in two opposite quadrants; $y = \dfrac{a}{x^2}$ lies on one side of the $x$-axis; $y = \dfrac{a}{x + b} + c$ has asymptotes $x = -b$ and $y = c$.
- $y \propto x^n$ means $y = kx^n$; find $k$ from one pair of values; plotting $y$ against $x^n$ gives a line through the origin.
- Solutions of $f(x) = g(x)$ are the $x$-coordinates of intersections of the two graphs.
- $|x|$ is the distance from 0; $|x - a| < c \iff a - c < x < a + c$.
- $y = |f(x)|$ reflects the negative parts up; $y = f(|x|)$ replaces the left half with a mirror of the right half.
- Modulus equations: use cases or squaring, and always check validity.
- Outside changes act on $y$ as written; inside changes act on $x$ the opposite way. For $y = af(bx + c) + d$, $(p, q) \to \left(\dfrac{p - c}{b}, aq + d\right)$.

# Sources
- AQA, A-level Mathematics specification 7357, Section 3.3 B: Algebra and functions, statements B7 (graphs, modulus, asymptotes, proportion) and B9 (transformations). https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7357/specification/subject-content/b-algebra-and-functions
- Pearson Edexcel, A level Mathematics specification 9MA0, Issue 4, Topic 2: 2.7 (graphs of functions) and 2.9 (transformations), with guidance and examples. https://qualifications.pearson.com/content/dam/pdf/A%20Level/Mathematics/2017/specification-and-sample-assesment/a-level-l3-mathematics-specification-issue4.pdf
- OCR, A Level Mathematics A specification H240, section 1.02, references 1.02l to 1.02t, 1.02w and 1.02x.
- TLMaths, A-level Maths, Year 1 Pure section B (graphs, reciprocal graphs, proportion, transformations) and Year 2 Pure (modulus). https://sites.google.com/view/tlmaths/home/a-level-maths
- Underground Mathematics, resources on graph transformations and the modulus function, for rich problems like the stretch question. https://undergroundmathematics.org/
- ExamSolutions, A-level Maths: modulus equations and inequalities, and transformations of graphs. https://examsolutions.net/a-level-maths
- Physics and Maths Tutor, A-level Maths past papers by board, for sketching and transformation questions. https://www.physicsandmathstutor.com/past-papers/a-level-maths-papers

# Retrieval
Q: What transformation maps $y = f(x)$ to $y = f(x + a)$?
A: A translation by the vector $\begin{pmatrix}-a\\0\end{pmatrix}$, that is $a$ units to the left.
Q: What transformation maps $y = f(x)$ to $y = f(ax)$?
A: A stretch parallel to the $x$-axis with scale factor $\dfrac1a$.
Q: Where does the point $(p, q)$ on $y = f(x)$ go on $y = af(bx + c) + d$?
A: To $\left(\dfrac{p - c}{b},\ aq + d\right)$.
Q: What are the asymptotes of $y = \dfrac{a}{x + b} + c$?
A: $x = -b$ and $y = c$.
Q: How does $y = \dfrac{a}{x^2}$ ($a > 0$) differ from $y = \dfrac ax$?
A: It is always positive, so both branches lie above the $x$-axis, and it is symmetric in the $y$-axis.
Q: How is $y = |f(x)|$ obtained from $y = f(x)$?
A: Keep the parts on or above the $x$-axis and reflect the parts below it in the $x$-axis.
Q: How is $y = f(|x|)$ obtained from $y = f(x)$?
A: Keep the part for $x \ge 0$ and reflect it in the $y$-axis to replace the part for $x < 0$.
Q: Solve $|x - a| < c$ for $c > 0$.
A: $a - c < x < a + c$.
Q: When solving $|A| = B$ by cases, what must you check?
A: That $B \ge 0$ for each solution; reject any with $B < 0$.
Q: What does $y \propto \dfrac{1}{x^2}$ mean, and which graph is straight?
A: $y = \dfrac{k}{x^2}$; plotting $y$ against $\dfrac{1}{x^2}$ gives a straight line through the origin.

# Questions
::: q mcq d1 id=gmt-01 sec=1
Which of these is the best reason to sketch graphs before solving $f(x) = g(x)$?
- [ ] A sketch gives the exact solutions without algebra.
- [x] The number of intersections shows how many real solutions there are, and warns of impossible algebraic answers.
- [ ] Mark schemes never award marks for algebra.
- [ ] Sketches are only needed for quadratics.
- [ ] A sketch proves that the solutions are rational.
--- explanation
Intersections correspond to solutions, so a sketch counts them and checks algebra. A sketch rarely gives exact values, algebra is still needed for "solve", and sketches help with every kind of function. Nothing about a sketch shows that solutions are rational.
:::

::: q mcq d2 id=gmt-02 sec=2 kind=detail
Which describes the graph of $y = -x(x - 2)^2$?
- [ ] Rises to the right; crosses the axis at $x = 0$ and $x = 2$.
- [x] Falls to the right; crosses at $x = 0$ and touches the axis at $x = 2$.
- [ ] Falls to the right; touches at $x = 0$ and crosses at $x = 2$.
- [ ] Rises to the left and to the right; touches at $x = 2$.
- [ ] Never goes above the $x$-axis.
--- explanation
The leading term is $-x \cdot x^2 = -x^3$: high on the left, low on the right. The single root $x = 0$ is a crossing and the double root $x = 2$ is a touching point. The curve is above the axis for $x < 0$ (e.g. $x = -1$ gives $9$), so it does go above.
:::

::: q numeric d1 id=gmt-03 sec=2 answer=-6 tol=0
Find the $y$-coordinate of the point where $y = (x + 1)(x - 3)(2 - x)$ meets the $y$-axis.
--- explanation
At $x = 0$: $(1)(-3)(2) = -6$.
:::

::: q mcq d1 id=gmt-04 sec=3
What are the asymptotes of $y = \dfrac{2}{x + 3} - 1$?
- [ ] $x = 3$ and $y = -1$
- [x] $x = -3$ and $y = -1$
- [ ] $x = -3$ and $y = 1$
- [ ] $x = 2$ and $y = -1$
- [ ] $x = 0$ and $y = 0$
--- explanation
The denominator is zero at $x = -3$, and as $x \to \pm\infty$ the fraction tends to 0, so $y \to -1$. Choosing $x = 3$ is the classic sign error; the numerator 2 has nothing to do with the asymptotes.
:::

::: q mcq d2 id=gmt-05 sec=3 kind=detail
For $a > 0$, in which quadrants does the graph of $y = \dfrac{a}{x^2}$ lie?
- [ ] First and third
- [x] First and second
- [ ] Second and fourth
- [ ] First only
- [ ] All four
--- explanation
$x^2 > 0$ for $x \ne 0$, so $y > 0$ always: the graph is above the $x$-axis, on both sides of the $y$-axis. First and third quadrants is $y = \dfrac ax$ with $a > 0$; second and fourth is $y = \dfrac ax$ with $a < 0$.
:::

::: q numeric d1 id=gmt-06 sec=3 answer=-1 tol=0
Find the $x$-coordinate of the point where $y = \dfrac{4}{x - 1} + 2$ meets the $x$-axis.
--- explanation
$\dfrac{4}{x - 1} = -2$, so $x - 1 = -2$ and $x = -1$.
:::

::: q numeric d1 id=gmt-07 sec=4 answer=75 tol=0
$y$ is directly proportional to $x^2$, and $y = 12$ when $x = 2$. Find $y$ when $x = 5$.
--- explanation
$y = kx^2$ with $12 = 4k$, so $k = 3$ and $y = 3 \times 25 = 75$. Scale check: $x$ multiplied by $2.5$, so $y$ multiplied by $6.25$: $12 \times 6.25 = 75$.
:::

::: q mcq d2 id=gmt-08 sec=4 kind=detail
A student suspects that $y$ is inversely proportional to the square of $x$. Which graph should be a straight line through the origin if she is right?
- [ ] $y$ against $x$
- [ ] $y$ against $x^2$
- [x] $y$ against $\dfrac{1}{x^2}$
- [ ] $\dfrac1y$ against $x$
- [ ] $y^2$ against $x$
--- explanation
$y = \dfrac{k}{x^2} = k \cdot \dfrac{1}{x^2}$, so with $X = \dfrac{1}{x^2}$ it is $y = kX$, a line through the origin with gradient $k$. $y$ against $x$ is a reciprocal-type curve. ($\dfrac1y$ against $x^2$ would also be a line, but that option is not offered.)
:::

::: q numeric d2 id=gmt-09 sec=5 answer=3 tol=0
How many real solutions does $x^3 - 3x = 1$ have?
--- explanation
$y = x^3 - 3x$ has a local maximum $(-1, 2)$ and a local minimum $(1, -2)$. The line $y = 1$ lies strictly between $-2$ and $2$, so it crosses the cubic three times.
:::

::: q mcq d1 id=gmt-10 sec=6 kind=detail
Which statement is **false** for some real numbers $a$ and $b$?
- [ ] $|ab| = |a|\,|b|$
- [ ] $\sqrt{a^2} = |a|$
- [x] $|a + b| = |a| + |b|$
- [ ] $|a + b| \le |a| + |b|$
- [ ] $|-a| = |a|$
--- explanation
$|3 + (-5)| = 2$ but $|3| + |-5| = 8$. The correct general statement is the triangle inequality $|a + b| \le |a| + |b|$, with equality when $a$ and $b$ have the same sign. The others always hold.
:::

::: q numeric d1 id=gmt-11 sec=6 answer=6 tol=0
Find the $y$-intercept of $y = |2x - 5| + 1$.
--- explanation
At $x = 0$: $|-5| + 1 = 6$. The vertex is at $\left(\tfrac52, 1\right)$.
:::

::: q mcq d2 id=gmt-12 sec=7
The curve $y = f(x)$ passes through $(-2, 7)$ and $(2, -3)$. Which points lie on $y = f(|x|)$?
- [ ] $(-2, 7)$ and $(2, 7)$
- [x] $(-2, -3)$ and $(2, -3)$
- [ ] $(-2, 7)$ and $(2, 3)$
- [ ] $(2, 7)$ and $(2, -3)$
- [ ] $(-2, -7)$ and $(2, -3)$
--- explanation
$f(|x|)$ at $x = \pm2$ is $f(2) = -3$, so both $(2, -3)$ and $(-2, -3)$ are on it. The value $f(-2) = 7$ plays no part: $f(|x|)$ only uses $f$ on non-negative inputs. $(2, 3)$ would be on $y = |f(x)|$.
:::

::: q mcq d2 id=gmt-13 sec=7 kind=detail
How is the graph of $y = |f(x)|$ obtained from the graph of $y = f(x)$?
- [x] Parts below the $x$-axis are reflected in the $x$-axis; the rest is unchanged.
- [ ] The part to the left of the $y$-axis is replaced by the reflection of the right part.
- [ ] The whole graph is reflected in the $x$-axis.
- [ ] Parts below the $x$-axis are deleted.
- [ ] Parts to the left of the $y$-axis are reflected in the $x$-axis.
--- explanation
The modulus acts on the output $y$, making negative heights positive. The second option describes $f(|x|)$; reflecting everything is $-f(x)$; deleting parts loses points where $|f(x)| > 0$.
:::

::: q numeric d2 id=gmt-14 sec=7 answer=4 tol=0
How many real solutions does $|x^2 - 2x - 3| = 2$ have?
--- explanation
$x^2 - 2x - 3 = 2$ gives $x^2 - 2x - 5 = 0$, two roots ($1 \pm \sqrt6$). $x^2 - 2x - 3 = -2$ gives $x^2 - 2x - 1 = 0$, two roots ($1 \pm \sqrt2$). Four in total, matching the picture: the line $y = 2$ is below the hump's maximum 4.
:::

::: q numeric d1 id=gmt-15 sec=8 answer=5 tol=0
How many integers $x$ satisfy $|x - 2| < 3$?
--- explanation
$-1 < x < 5$, so the integers are $0, 1, 2, 3, 4$: five. The end points $-1$ and $5$ are excluded by the strict inequality.
:::

::: q mcq d2 id=gmt-16 sec=8
Solve $|x + 1| = |2x - 4|$.
- [ ] $x = 1$ only
- [ ] $x = 5$ only
- [x] $x = 1$ or $x = 5$
- [ ] $x = -1$ or $x = 2$
- [ ] no solutions
--- explanation
Squaring is valid because both sides are moduli: $x^2 + 2x + 1 = 4x^2 - 16x + 16$, so $x^2 - 6x + 5 = 0$ and $x = 1$ or $5$. Checks: $|2| = |-2|$ and $|6| = |6|$. The values $-1$ and $2$ are the vertices of the two V shapes, not solutions.
:::

::: q mcq d2 id=gmt-17 sec=8 kind=detail
A student solves $|x - 1| = 2x + 4$ by cases and obtains $x = -5$ and $x = -1$. What is the correct solution set?
- [ ] $\{-5, -1\}$
- [x] $\{-1\}$
- [ ] $\{-5\}$
- [ ] no solutions
- [ ] $\{1, 5\}$
--- explanation
At $x = -5$ the right side is $2(-5) + 4 = -6 < 0$, but a modulus cannot equal a negative number, so $x = -5$ is rejected. At $x = -1$: $|-2| = 2$ and $2(-1) + 4 = 2$. Valid.
:::

::: q mcq d1 id=gmt-18 sec=9
Which transformation maps $y = f(x)$ onto $y = f(x + 3)$?
- [ ] Translation by $\begin{pmatrix}3\\0\end{pmatrix}$
- [x] Translation by $\begin{pmatrix}-3\\0\end{pmatrix}$
- [ ] Translation by $\begin{pmatrix}0\\3\end{pmatrix}$
- [ ] Stretch parallel to the $x$-axis, scale factor 3
- [ ] Translation by $\begin{pmatrix}0\\-3\end{pmatrix}$
--- explanation
The height $f(p)$ now occurs where $x + 3 = p$, at $x = p - 3$: everything moves 3 to the left. Adding inside the function acts on $x$ in the opposite direction to the sign.
:::

::: q mcq d2 id=gmt-19 sec=9 kind=detail
Describe fully the transformation that maps $y = f(x)$ onto $y = f(4x)$.
- [ ] Stretch parallel to the $x$-axis, scale factor 4
- [x] Stretch parallel to the $x$-axis, scale factor $\tfrac14$
- [ ] Stretch parallel to the $y$-axis, scale factor 4
- [ ] Stretch parallel to the $y$-axis, scale factor $\tfrac14$
- [ ] Enlargement, scale factor 4
--- explanation
A point $(p, q)$ moves to $\left(\tfrac p4, q\right)$, so horizontal distances from the $y$-axis are multiplied by $\tfrac14$. Scale factor 4 parallel to the $y$-axis is $4f(x)$. An enlargement stretches in both directions, which is not what happens.
:::

::: q numeric d1 id=gmt-20 sec=9 answer=-15 tol=0
The point $(4, -6)$ lies on $y = f(x)$. Find the $y$-coordinate of its image on $y = 2f(x) - 3$.
--- explanation
Outside changes act on $y$ as written: multiply by 2, then subtract 3: $2(-6) - 3 = -15$. The image is $(4, -15)$.
:::

::: q mcq d2 id=gmt-21 sec=10
Which sequence maps $y = f(x)$ onto $y = f(2x + 6)$?
- [ ] Stretch parallel to the $x$-axis, scale factor $\tfrac12$, then translate by $\begin{pmatrix}-6\\0\end{pmatrix}$
- [x] Translate by $\begin{pmatrix}-6\\0\end{pmatrix}$, then stretch parallel to the $x$-axis, scale factor $\tfrac12$
- [ ] Translate by $\begin{pmatrix}-3\\0\end{pmatrix}$, then stretch parallel to the $x$-axis, scale factor $\tfrac12$
- [ ] Translate by $\begin{pmatrix}6\\0\end{pmatrix}$, then stretch parallel to the $x$-axis, scale factor 2
- [ ] Stretch parallel to the $x$-axis, scale factor 2, then translate by $\begin{pmatrix}-3\\0\end{pmatrix}$
--- explanation
Translating left 6 gives $f(x + 6)$; then replacing $x$ by $2x$ gives $f(2x + 6)$. Stretching first gives $f(2x)$, and the translation must then be by $-3$ (since $f(2(x + 3)) = f(2x + 6)$), so the first option is wrong by a factor of 2, and the third option has the right distance in the wrong order. Check with the point rule: $(p, q) \to \left(\tfrac{p - 6}{2}, q\right)$.
:::

::: q numeric d2 id=gmt-22 sec=10 answer=-7 tol=0
The curve $y = f(x)$ has a minimum at $(-1, 4)$. Find the $y$-coordinate of the corresponding stationary point on $y = -2f(x + 3) + 1$.
--- explanation
$y_{\text{new}} = -2(4) + 1 = -7$ and $x_{\text{new}} = -1 - 3 = -4$. The point is $(-4, -7)$.
:::

::: q mcq d2 id=gmt-23 sec=10 kind=detail
In the previous question, what type of stationary point is $(-4, -7)$ on the new curve?
- [ ] A minimum, because translations do not change the type
- [x] A maximum, because the factor $-2$ includes a reflection in the $x$-axis
- [ ] A point of inflection
- [ ] A minimum, because $-2f$ is a stretch only
- [ ] It cannot be decided without knowing $f$
--- explanation
Multiplying by a negative number reflects the curve in the $x$-axis, which turns a minimum into a maximum. The translation and the stretch factor 2 do not change the type; the sign does.
:::

::: q mcq d1 id=gmt-24 sec=11
A question says: "Sketch the curve $y = \dfrac{1}{x + 2} + 3$." Which set of features must the sketch show to earn full marks?
- [ ] The shape only
- [ ] The asymptotes only
- [x] The correct shape, the asymptotes $x = -2$ and $y = 3$ with their equations, and the coordinates of the intercepts with the axes
- [ ] A table of values from $x = -5$ to $5$
- [ ] The turning points
--- explanation
"Sketch" means a correct shape with the key features labelled: asymptote equations and axis intercepts (here $\left(0, \tfrac72\right)$ and $\left(-\tfrac73, 0\right)$). A table of values is not needed, and this curve has no turning points.
:::

::: q written d2 id=gmt-25 sec=8 marks=4
Solve the inequality $|3x - 2| < x + 4$.
--- markscheme
- M1 Uses $-(x + 4) < 3x - 2 < x + 4$, or finds the critical values by solving $3x - 2 = x + 4$ and $3x - 2 = -(x + 4)$, or squares both sides with justification.
- A1 Critical value $x = 3$.
- A1 Critical value $x = -\tfrac12$.
- A1 $-\tfrac12 < x < 3$.
--- model
Since $|A| < B \iff -B < A < B$,
$$-(x + 4) < 3x - 2 < x + 4.$$
Right part: $3x - 2 < x + 4 \implies 2x < 6 \implies x < 3$.
Left part: $-x - 4 < 3x - 2 \implies -2 < 4x \implies x > -\tfrac12$.
Hence $-\tfrac12 < x < 3$.
--- explanation
Check $x = 0$: $|-2| = 2 < 4$, true; $x = 4$: $10 < 8$, false; $x = -1$: $5 < 3$, false. A sketch of the V and the line shows the V below the line between the intersections.
:::

::: q written d2 id=gmt-26 sec=5 marks=6
(a) Sketch $y = \dfrac{2}{x - 1} + 3$, showing its asymptotes and the coordinates of the points where it meets the axes.
(b) Find the exact coordinates of the points where the curve meets the line $y = x + 2$.
--- markscheme
- B1 Correct reciprocal shape with branches top right and bottom left of $(1, 3)$.
- B1 Asymptotes $x = 1$ and $y = 3$ stated.
- B1 Intercepts $(0, 1)$ and $\left(\tfrac13, 0\right)$.
- M1 Sets $\dfrac{2}{x - 1} + 3 = x + 2$ and obtains $(x - 1)^2 = 2$ or $x^2 - 2x - 1 = 0$.
- A1 $x = 1 \pm \sqrt2$.
- A1 Points $\left(1 + \sqrt2, 3 + \sqrt2\right)$ and $\left(1 - \sqrt2, 3 - \sqrt2\right)$.
--- model
(a) Asymptotes $x = 1$, $y = 3$. At $x = 0$: $y = -2 + 3 = 1$. At $y = 0$: $\dfrac{2}{x - 1} = -3$, so $x - 1 = -\tfrac23$ and $x = \tfrac13$. Both intercepts lie on the bottom-left branch.

(b) $\dfrac{2}{x - 1} = x - 1$, so $(x - 1)^2 = 2$ and $x = 1 \pm \sqrt2$. Then $y = x + 2 = 3 \pm \sqrt2$. The points are $\left(1 + \sqrt2, 3 + \sqrt2\right)$ and $\left(1 - \sqrt2, 3 - \sqrt2\right)$.
--- explanation
The line passes through $(1, 3)$, where the asymptotes cross, so by the half-turn symmetry of the curve about that point the two intersections are symmetric about it too, one on each branch.
:::

::: q written d3 id=gmt-27 sec=10 marks=4
(a) Show that $\dfrac{2x + 5}{x + 2}$ can be written as $p + \dfrac{1}{x + q}$, stating the constants $p$ and $q$.
(b) Hence describe fully a single transformation that maps the curve $y = \dfrac1x$ onto $y = \dfrac{2x + 5}{x + 2}$, and state the equations of the asymptotes of $y = \dfrac{2x + 5}{x + 2}$.
--- markscheme
- M1 Divides or rewrites: $2x + 5 = 2(x + 2) + 1$.
- A1 $2 + \dfrac{1}{x + 2}$, so $p = 2$, $q = 2$.
- B1 Translation by the vector $\begin{pmatrix}-2\\2\end{pmatrix}$.
- B1 Asymptotes $x = -2$ and $y = 2$.
--- model
(a) $2x + 5 = 2(x + 2) + 1$, so $\dfrac{2x + 5}{x + 2} = 2 + \dfrac{1}{x + 2}$: $p = 2$, $q = 2$.

(b) $y = \dfrac{1}{x + 2} + 2$ is $y = \dfrac1x$ with $x$ replaced by $x + 2$ (left 2) and 2 added (up 2): a translation by $\begin{pmatrix}-2\\2\end{pmatrix}$. The asymptotes $x = 0$, $y = 0$ move to $x = -2$, $y = 2$.
--- explanation
This links the previous lesson (writing an improper fraction as a polynomial plus a proper fraction) with transformations: the quotient gives the horizontal asymptote and the zero of the denominator gives the vertical one.
:::
