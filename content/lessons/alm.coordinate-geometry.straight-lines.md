---
id: alm.coordinate-geometry.straight-lines
title: Straight lines
version: 1
updated: 2026-12-28
minutes: 120
---
# Objectives
- Find the distance between two points, the midpoint of a segment and the point dividing a segment in a given ratio, and prove each formula from Pythagoras or similar triangles.
- Define the gradient of a line, explain why it does not depend on which two points you use, and connect it to the angle the line makes with the $x$-axis.
- Write the equation of a line in the forms $y = mx + c$, $y - y_1 = m(x - x_1)$ and $ax + by + c = 0$, convert between them, and find the line through two given points.
- State and prove the gradient conditions for two lines to be parallel ($m_1 = m_2$) or perpendicular ($m_1 m_2 = -1$), including the vertical and horizontal exceptions.
- Find perpendicular bisectors, points of intersection, feet of perpendiculars, and areas of triangles and quadrilaterals defined by lines.
- Build, use and criticise straight-line models in context, interpreting the gradient as a rate and the intercept as a starting value.

# Prerequisites
- Plotting points, reading coordinates and the GCSE form $y = mx + c$.
- Pythagoras' theorem and its converse, and the idea of similar triangles.
- Solving linear simultaneous equations by elimination and substitution.
- Rearranging formulae and working with fractions and surds, such as $\sqrt{52} = 2\sqrt{13}$.

# Why straight lines matter
Coordinate geometry is the idea, due to René Descartes and Pierre de Fermat in the 1630s, that geometry can be done with algebra. A point becomes a pair of numbers $(x, y)$; a line becomes an equation; "do these two lines meet?" becomes "do these simultaneous equations have a solution?"; "is this angle a right angle?" becomes "is this product of gradients $-1$?". Geometry gives the pictures and the intuition, and algebra gives a method that never needs a clever construction.

The straight line is the simplest curve, and it underpins most of the course.

- **Calculus.** The derivative $f'(a)$ is the gradient of the tangent at $x = a$, and the tangent and normal are straight lines found with $y - y_1 = m(x - x_1)$. Every "find the equation of the tangent" question in differentiation is a straight-lines question in the last two lines.
- **Circles.** The next lesson uses perpendicular gradients constantly: the tangent is perpendicular to the radius, and the perpendicular bisector of a chord passes through the centre.
- **Linear models and logarithms.** Many models are linear, and exponential models $y = ab^x$ become straight lines when you plot $\log y$ against $x$. Reading the gradient and intercept of such a line is a standard examination task in the exponentials topic.
- **Vectors and mechanics.** Gradients are ratios of components, and the perpendicularity test $m_1 m_2 = -1$ is a disguised form of the scalar product being zero, which you meet in Further Mathematics.
- **Statistics.** The regression line is a straight-line model fitted to data, and interpreting its gradient in context is the same skill as in this lesson.

**How it is examined.** Straight lines are AS (first-year) content on all three boards: AQA 7357 statement C1, Edexcel 9MA0 Topic 3.1, and OCR H240 section 1.03. Questions are rarely long on their own, but they appear inside almost every coordinate geometry, circles and calculus question. Typical demands: find the equation of a line in the form $ax + by + c = 0$ with integer coefficients; find a perpendicular bisector; find where two lines meet; show that a triangle is right-angled; find an area; interpret a linear model.

Pause and predict: the line $3x + 4y - 11 = 0$ passes through $(1, 2)$. Without drawing anything, how could you check that? (Substitute: $3 + 8 - 11 = 0$, so yes. A point lies on a line exactly when its coordinates satisfy the equation. That single sentence is the most useful idea in the topic.)

# Distance, midpoint and dividing a segment
**Distance between two points.** Take $A(x_1, y_1)$ and $B(x_2, y_2)$. Draw a horizontal line through $A$ and a vertical line through $B$; they meet at $C(x_2, y_1)$, and $ABC$ is a right-angled triangle with the right angle at $C$. The horizontal side has length $|x_2 - x_1|$ and the vertical side has length $|y_2 - y_1|$. By Pythagoras,
$$AB = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}.$$
The absolute values disappear because squaring removes the sign: $(-8)^2 = 8^2$. So it does not matter which point you call $A$.

**Example.** For $A(-3, 5)$ and $B(5, -1)$: the differences are $8$ and $-6$, so $AB = \sqrt{64 + 36} = \sqrt{100} = 10$. The triangle is a scaled 3, 4, 5 triangle, which is a good habit to look for.

::: viz svg | Why the distance formula is Pythagoras. The segment from $A(x_1, y_1)$ to $B(x_2, y_2)$ is the hypotenuse of a right-angled triangle whose legs are the change in $x$ and the change in $y$. Cover the formula and rebuild it from the picture: horizontal leg squared, plus vertical leg squared, then square root.
<svg viewBox="0 0 340 240" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="14">
  <line x1="50" y1="190" x2="270" y2="50" stroke="currentColor" stroke-width="2.5"/>
  <line x1="50" y1="190" x2="270" y2="190" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6 4"/>
  <line x1="270" y1="190" x2="270" y2="50" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6 4"/>
  <rect x="256" y="176" width="14" height="14" fill="none" stroke="currentColor"/>
  <circle cx="50" cy="190" r="4" fill="currentColor"/>
  <circle cx="270" cy="50" r="4" fill="currentColor"/>
  <text x="8" y="210" fill="currentColor">A(x₁, y₁)</text>
  <text x="240" y="38" fill="currentColor">B(x₂, y₂)</text>
  <text x="120" y="212" fill="currentColor">x₂ − x₁</text>
  <text x="278" y="125" fill="currentColor">y₂ − y₁</text>
  <text x="105" y="105" fill="currentColor">AB</text>
  <text x="250" y="228" fill="currentColor">C(x₂, y₁)</text>
</svg>
:::

**The midpoint.** The midpoint $M$ of $AB$ has coordinates
$$M = \left(\frac{x_1 + x_2}{2}, \frac{y_1 + y_2}{2}\right),$$
the mean of the $x$-coordinates and the mean of the $y$-coordinates. *Why:* moving from $A$ to $B$, the $x$-coordinate changes by $x_2 - x_1$. Halfway along, it has changed by half of that, so it is $x_1 + \tfrac12(x_2 - x_1) = \tfrac12(x_1 + x_2)$. The same happens to $y$. That the $x$-change and $y$-change are both exactly halved at the halfway point is a similar-triangles fact: the small triangle from $A$ to $M$ is an enlargement of the large triangle from $A$ to $B$ with scale factor $\tfrac12$. For $A(-3, 5)$ and $B(5, -1)$ the midpoint is $\left(\tfrac{2}{2}, \tfrac{4}{2}\right) = (1, 2)$.

**Dividing a segment in a ratio.** The same argument gives every point on the segment. If $P$ lies on $AB$ with $AP : PB = p : q$, then $P$ is the fraction $\tfrac{p}{p + q}$ of the way from $A$ to $B$, so
$$P = \left(x_1 + \frac{p}{p+q}(x_2 - x_1),\; y_1 + \frac{p}{p+q}(y_2 - y_1)\right).$$
For $A(2, -1)$, $B(10, 7)$ and $AP : PB = 1 : 3$, the fraction is $\tfrac14$, so $P = (2 + 2, -1 + 2) = (4, 1)$. Check: $AP = \sqrt{4 + 4} = 2\sqrt2$ and $PB = \sqrt{36 + 36} = 6\sqrt2$, ratio $1 : 3$. This is not named in every specification, but it is used constantly (centres of mass in mechanics, the vector section formula later) and examiners expect you to reason it out.

**Using the formulae backwards.** Many questions give the midpoint and one end, and ask for the other end. If $M(1, 2)$ is the midpoint of $AB$ with $A(-3, 5)$, then $\tfrac{-3 + x}{2} = 1$ gives $x = 5$, and $\tfrac{5 + y}{2} = 2$ gives $y = -1$, so $B(5, -1)$. A quicker way: the step from $A$ to $M$ is $(+4, -3)$, and the step from $M$ to $B$ is the same, so $B = (1 + 4, 2 - 3)$.

Pause and predict: the point $(a, 2a)$ is at distance 5 from the origin. Find $a$. (Since $a^2 + 4a^2 = 25$, $a^2 = 5$ and $a = \pm\sqrt5$. Two answers, one on each side of the origin: always ask whether a distance condition has more than one solution.)

# Gradient
**Intuition.** The gradient of a line measures its steepness: how much $y$ goes up for each 1 that $x$ goes across. A road sign saying "1 in 10" means a rise of 1 for every 10 along, a gradient of $0.1$.

**Definition.** The gradient of the line through $A(x_1, y_1)$ and $B(x_2, y_2)$, with $x_1 \ne x_2$, is
$$m = \frac{y_2 - y_1}{x_2 - x_1} = \frac{\text{change in } y}{\text{change in } x}.$$
Swapping the points changes the sign of both the top and the bottom, so the gradient is the same either way. For $A(-3, 5)$ and $B(5, -1)$, $m = \tfrac{-1 - 5}{5 - (-3)} = \tfrac{-6}{8} = -\tfrac34$.

**Why the gradient is well defined.** A line contains infinitely many points. Why should every pair give the same gradient? Take any two pairs of points on the same line, and draw the right-angled "step" triangle under each segment, with horizontal and vertical legs. The two triangles have the same angles: each has a right angle, and each has the angle between the line and the horizontal. So they are similar, and the ratio of vertical leg to horizontal leg is the same in both. This similar-triangles fact is the whole reason a straight line has *a* gradient, and it is why a curve does not: on a curve the step triangles have different shapes.

**Sign and size.**

- $m > 0$: the line rises from left to right. $m < 0$: it falls.
- $m = 0$: a horizontal line, $y = k$.
- A vertical line, $x = k$, has no gradient: the change in $x$ is zero and you cannot divide by zero. Say "the gradient is undefined", never "the gradient is infinity" in an answer.
- Large $|m|$ means steep; $|m|$ close to zero means nearly flat.

**Gradient and angle.** If the line makes an angle $\theta$ with the positive $x$-axis, measured anticlockwise, then in any step triangle the vertical leg is the opposite side and the horizontal leg is the adjacent side, so
$$m = \tan\theta.$$
A line at $45^\circ$ has gradient $\tan 45^\circ = 1$; a line at $135^\circ$ has gradient $\tan 135^\circ = -1$. This is the bridge to trigonometry, and it gives a second proof of the perpendicular condition later.

::: viz plot x=-6:6 y=-3.4:3.4 | The line is $y = mx + c$, drawn with equal scales on the two axes so that angles look true. Drag m from 0 upwards and watch the line rotate anticlockwise; at $m = 1$ it is at $45^\circ$. Now make m negative and notice the line falls from left to right. Finally move c: the line slides up and down but keeps its slope, which is why parallel lines share a gradient and differ only in their intercept.
y = m*x + c
param m = 0.5 [-4, 4]
param c = 1 [-3, 3]
:::

**Three points and collinearity.** Three points $A$, $B$, $C$ lie on one straight line exactly when the gradient of $AB$ equals the gradient of $BC$ (or one of the segments is vertical and so is the other). The shared point $B$ matters: two segments with equal gradients could be parallel but separate, but if they share a point they are on the same line. For example $(1, 2)$, $(4, 8)$ and $(7, 14)$ have both gradients equal to 2, so they are collinear.

Pause and predict: a line has gradient $-3$ and passes through $(2, 5)$. What is the $y$-coordinate of the point on it with $x = 4$? (Two steps right means $2 \times (-3) = -6$ in $y$, so $y = -1$. This "step" reasoning is exactly what the point-gradient form writes down.)

# The equation of a straight line
**What an equation of a line means.** An equation in $x$ and $y$ describes a set of points: those whose coordinates make it true. "The equation of the line" is a condition that every point on the line satisfies and no point off the line satisfies. So to find it, take a general point $(x, y)$ on the line and write down the condition that puts it there.

**The point-gradient form.** Suppose the line has gradient $m$ and passes through the fixed point $(x_1, y_1)$. A general point $(x, y)$, other than $(x_1, y_1)$, is on the line exactly when the gradient from $(x_1, y_1)$ to $(x, y)$ is $m$:
$$\frac{y - y_1}{x - x_1} = m \quad\Longleftrightarrow\quad y - y_1 = m(x - x_1).$$
The second form also includes the point $(x_1, y_1)$ itself, and it never divides by zero, so it is the form to use. It is named in the AQA and Edexcel specifications and it is the fastest route in almost every question: you need one point and the gradient, nothing else.

**The gradient-intercept form.** Putting the point $(0, c)$ into the point-gradient form gives $y - c = m(x - 0)$, that is
$$y = mx + c,$$
where $c$ is the $y$-intercept. This is best for reading off the gradient and intercept, and for sketching.

**The general form.** Any line can be written as
$$ax + by + c = 0,$$
with $a$ and $b$ not both zero. This form has one big advantage: it includes vertical lines. $x = 3$ is $1x + 0y - 3 = 0$, which $y = mx + c$ cannot express. Examiners often ask for this form "where $a$, $b$ and $c$ are integers", which you achieve by multiplying through by a common denominator. If $b \ne 0$, rearranging gives $y = -\tfrac{a}{b}x - \tfrac{c}{b}$, so
$$\text{gradient} = -\frac{a}{b}, \qquad y\text{-intercept} = -\frac{c}{b}, \qquad x\text{-intercept} = -\frac{c}{a} \ (a \ne 0).$$
Do not memorise these: rearrange each time, because the sign is easy to get wrong. For $5x - 2y + 8 = 0$: $2y = 5x + 8$, so $y = \tfrac52 x + 4$, gradient $\tfrac52$, intercept $4$.

**The line through two points.** Find the gradient from the two points, then use either point in $y - y_1 = m(x - x_1)$. For $A(-3, 5)$ and $B(5, -1)$: $m = -\tfrac34$, so
$$y - 5 = -\tfrac34(x + 3) \;\Rightarrow\; 4y - 20 = -3x - 9 \;\Rightarrow\; 3x + 4y - 11 = 0.$$
Check with the other point: $15 - 4 - 11 = 0$. Using $B$ instead gives $y + 1 = -\tfrac34(x - 5)$, which simplifies to the same equation, as it must: a line has many equations (any non-zero multiple), but they all describe the same set of points.

**Two lines, two pictures of the same algebra.** Here is the key idea seen numerically. On $y - 5 = -\tfrac34(x + 3)$, step $x$ from $-3$ by $4$ at a time: $x = -3, 1, 5, 9$ gives $y = 5, 2, -1, -4$. Each step of $+4$ in $x$ is a step of $-3$ in $y$, which is the gradient $-\tfrac34$ acting. The equation is just the instruction "start at $(-3, 5)$ and move in steps of slope $-\tfrac34$".

::: viz plot x=-6:6 y=-3.4:3.4 | The line is $y - q = m(x - p)$, the point-gradient form, drawn as $y = m(x - p) + q$. Set p and q to choose a point, then drag m: the line spins about $(p, q)$ and always passes through it. That is the meaning of the form: one fixed point plus a direction. Try $p = 1$, $q = 2$, $m = -0.75$ to see the line $3x + 4y - 11 = 0$ from this section.
y = m*(x - p) + q
param m = -0.75 [-4, 4]
param p = 1 [-4, 4]
param q = 2 [-3, 3]
:::

**Vertical and horizontal lines.** The line through $(3, 1)$ and $(3, -6)$ has both $x$-coordinates equal to 3, so every point on it has $x = 3$: its equation is $x = 3$. Students who try $m = \tfrac{-7}{0}$ get stuck; recognise the equal coordinates first. Horizontal lines are $y = k$, with gradient 0.

**Intercept form (optional).** A line with $x$-intercept $p$ and $y$-intercept $q$ (both non-zero) is $\tfrac{x}{p} + \tfrac{y}{q} = 1$, because both $(p, 0)$ and $(0, q)$ satisfy it. It is not in the specifications but is a quick way to write a line from its intercepts, and it appears in TMUA-style questions.

Pause and predict: does the point $(7, -2)$ lie on $3x + 4y - 11 = 0$? (Substitute: $21 - 8 - 11 = 2 \ne 0$, so no. The value 2 is not just "not zero": its sign tells you which side of the line the point is on, an idea used in linear programming.)

# Parallel and perpendicular lines
**Parallel lines.** Two non-vertical lines are parallel exactly when they have the same gradient: $m_1 = m_2$. Parallel lines never meet, so their equations have no common solution, and that only happens when the $y = mx + c$ forms have the same $m$ and different $c$. (Same $m$ and same $c$ is the same line.) All vertical lines are parallel to each other. In the general form, $ax + by + c = 0$ and $ax + by + d = 0$ are parallel for any $d \ne c$: keep $a$ and $b$, change only the constant. This gives the fastest way to write a parallel line: the line parallel to $2x - 3y + 6 = 0$ through $(4, 1)$ is $2x - 3y + d = 0$ with $8 - 3 + d = 0$, so $2x - 3y - 5 = 0$.

**Perpendicular lines.** Two lines with gradients $m_1$ and $m_2$, neither vertical nor horizontal, are perpendicular exactly when
$$m_1 m_2 = -1, \quad\text{that is}\quad m_2 = -\frac{1}{m_1}.$$
In words: the perpendicular gradient is the **negative reciprocal**. Perpendicular to gradient $\tfrac23$ is $-\tfrac32$; perpendicular to $-4$ is $\tfrac14$; perpendicular to $1$ is $-1$. The exceptions are a horizontal line ($m = 0$) and a vertical line (no gradient): they are perpendicular, but the product rule cannot be applied because $-\tfrac10$ does not exist.

This is the hardest idea in the topic, and the one most often used, so here are three different proofs. Each proves both directions, which matters: you use "perpendicular implies product $-1$" to find a gradient, and "product $-1$ implies perpendicular" to prove a right angle.

**Proof 1: Pythagoras.** Translating a line does not change its gradient or the angle it makes, so it is enough to consider two lines through the origin, $y = m_1 x$ and $y = m_2 x$. They pass through $P(1, m_1)$ and $Q(1, m_2)$. The angle $POQ$ is a right angle exactly when $OP^2 + OQ^2 = PQ^2$ (Pythagoras and its converse).

::: viz steps | Proving $m_1 m_2 = -1$ with Pythagoras. Before each reveal, predict the next line yourself; the whole proof is four lines of algebra once the right triangle is chosen.
**Choose the triangle.** Lines $y = m_1 x$ and $y = m_2 x$ through the origin $O$ pass through $P(1, m_1)$ and $Q(1, m_2)$. Angle $POQ$ is $90^\circ$ if and only if $OP^2 + OQ^2 = PQ^2$.
--- step
**Compute the three squared lengths** with the distance formula:
$$OP^2 = 1 + m_1^2, \qquad OQ^2 = 1 + m_2^2, \qquad PQ^2 = (m_1 - m_2)^2.$$
--- step
**Substitute** into the Pythagoras condition:
$$2 + m_1^2 + m_2^2 = m_1^2 - 2m_1 m_2 + m_2^2.$$
--- step
**Simplify.** The squares cancel, leaving $2 = -2m_1 m_2$, that is
$$m_1 m_2 = -1.$$
Every step was an equivalence, so the lines are perpendicular **if and only if** $m_1 m_2 = -1$.
:::

**Proof 2: rotation.** A line with gradient $m$ has "direction step" $(1, m)$: across 1, up $m$. Rotating a step $(u, v)$ through $90^\circ$ anticlockwise gives $(-v, u)$ (try it with $(1, 0) \to (0, 1)$ and $(0, 1) \to (-1, 0)$). So $(1, m)$ becomes $(-m, 1)$, whose gradient is $\tfrac{1}{-m} = -\tfrac1m$. Visually: turn the step triangle on its side, so the "across" and "up" swap places and one of them changes sign. That swap is the reciprocal, and the sign change is the negative.

**Proof 3: trigonometry.** If the first line makes angle $\theta$ with the $x$-axis, the perpendicular makes $\theta + 90^\circ$. Then $m_2 = \tan(\theta + 90^\circ) = -\dfrac{\cos\theta}{\sin\theta} = -\dfrac{1}{\tan\theta} = -\dfrac{1}{m_1}$, using $\sin(\theta + 90^\circ) = \cos\theta$ and $\cos(\theta + 90^\circ) = -\sin\theta$.

**A numerical check.** Gradients $2$ and $-\tfrac12$: the step $(1, 2)$ and the step $(2, -1)$. The triangle with vertices $O(0, 0)$, $(1, 2)$, $(2, -1)$ has sides $\sqrt5$, $\sqrt5$ and $\sqrt{1 + 9} = \sqrt{10}$, and $5 + 5 = 10$. Pythagoras holds, so the angle at $O$ is right.

::: viz plot x=-6:6 y=-3.4:3.4 | The two lines are $y = mx + 1$ and $y = -\tfrac{1}{m}x + 1$, drawn with equal scales so right angles look right. Drag m anywhere: the lines stay at $90^\circ$ to each other, whatever m is. Watch what happens as m approaches 0: the first line flattens, the second becomes almost vertical, and at $m = 0$ the second line cannot be drawn, which is the horizontal and vertical exception to $m_1 m_2 = -1$.
y = m*x + 1
y = -1/m*x + 1
param m = 2 [-4, 4]
:::

**The general form trick.** The line $ax + by + c = 0$ has gradient $-\tfrac ab$, and the line $bx - ay + d = 0$ has gradient $\tfrac ba$. Their product is $-1$. So to write a perpendicular line, **swap $a$ and $b$ and change one sign**, then fix the constant with the given point. The perpendicular to $2x - 3y + 6 = 0$ through $(7, -2)$ is $3x + 2y + d = 0$, with $21 - 4 + d = 0$, so $3x + 2y - 17 = 0$.

**The perpendicular bisector.** The perpendicular bisector of a segment $AB$ is the line through its midpoint at right angles to it. It is also the set of points **equidistant from $A$ and $B$**, which is why it is so useful: the centre of any circle through $A$ and $B$ lies on it. *Proof of the equidistance property:* $(x - x_1)^2 + (y - y_1)^2 = (x - x_2)^2 + (y - y_2)^2$ expands, after the $x^2$ and $y^2$ cancel, to a linear equation, so the set is a line; the midpoint satisfies it, and its gradient is the negative reciprocal of $AB$'s. For $P(2, 7)$ and $Q(8, -1)$: midpoint $(5, 3)$, gradient of $PQ$ is $-\tfrac86 = -\tfrac43$, so the perpendicular gradient is $\tfrac34$ and the bisector is $y - 3 = \tfrac34(x - 5)$, that is $3x - 4y - 3 = 0$.

Pause and predict: what gradient is perpendicular to the line $2x + 5y = 7$? (Rearranging, $y = -\tfrac25 x + \tfrac75$, so the perpendicular gradient is $\tfrac52$. Most errors here come from reading the gradient as 2 or $-2$ without rearranging.)

# Intersections and geometric problems
**Where two lines meet.** A point lies on both lines exactly when its coordinates satisfy both equations, so the intersection is the solution of the simultaneous equations. For $2x - 3y + 6 = 0$ and $3x + 2y - 17 = 0$: multiply the first by 2 and the second by 3 to get $4x - 6y = -12$ and $9x + 6y = 51$; adding gives $13x = 39$, so $x = 3$ and $y = 4$. Always substitute back into the equation you did not use last, as a check: $9 + 8 - 17 = 0$.

The three cases mirror the geometry. Different gradients: exactly one intersection. Same gradient, different intercepts: parallel, no solution (the elimination gives a false statement such as $0 = 5$). Same line: infinitely many solutions (it gives $0 = 0$).

**The foot of a perpendicular and the distance to a line.** The shortest distance from a point $C$ to a line $l$ is along the perpendicular from $C$ to $l$. Method: (1) find the gradient of $l$; (2) write the line through $C$ with the negative reciprocal gradient; (3) intersect it with $l$ to get the foot $D$; (4) the distance is $CD$. You must be able to do this in steps; the one-line formula $\tfrac{|ax_0 + by_0 + c|}{\sqrt{a^2 + b^2}}$ is not on the A-level specifications, and the stretch problem derives it.

**Areas.** Three standard approaches:

1. **Right-angled triangles.** If you have shown two sides are perpendicular, the area is half the product of those two sides.
2. **Base and height.** If one side lies on an axis, or is horizontal or vertical, use it as the base and read the height from a coordinate.
3. **Base and perpendicular height in general.** Use the foot of the perpendicular from the third vertex.

For the triangle bounded by $2x - 3y + 6 = 0$, $3x + 2y - 17 = 0$ and the $x$-axis: the lines meet the axis at $x = -3$ and $x = \tfrac{17}{3}$, and meet each other at $(3, 4)$. The base along the axis is $\tfrac{17}{3} + 3 = \tfrac{26}{3}$, the height is 4, and the area is $\tfrac12 \times \tfrac{26}{3} \times 4 = \tfrac{52}{3}$. As a check by method 1, the lines are perpendicular (gradients $\tfrac23$ and $-\tfrac32$), and the legs are $2\sqrt{13}$ and $\tfrac{4\sqrt{13}}{3}$, giving $\tfrac12 \times 2\sqrt{13} \times \tfrac{4\sqrt{13}}{3} = \tfrac{52}{3}$. Two methods, one answer: this is what checking looks like.

**The shoelace formula (optional).** For a triangle with vertices $(x_1, y_1)$, $(x_2, y_2)$, $(x_3, y_3)$, the area is $\tfrac12\left|x_1 y_2 - x_2 y_1 + x_2 y_3 - x_3 y_2 + x_3 y_1 - x_1 y_3\right|$. It is not required, so in an exam use it only as a check and show a standard method for the marks.

**Classifying shapes.** Translate each property into a calculation.

| Property | Test |
|---|---|
| Right angle at $B$ | gradients of $BA$ and $BC$ multiply to $-1$ (or Pythagoras on the three lengths) |
| Isosceles | two equal lengths (compare squared lengths to avoid surds) |
| Parallelogram | both pairs of opposite sides parallel, or diagonals with the same midpoint |
| Rhombus | parallelogram with all sides equal, or diagonals bisecting each other at right angles |
| Rectangle | parallelogram with one right angle, or diagonals equal and bisecting each other |
| Square | rhombus with a right angle |
| Kite | two pairs of adjacent equal sides; one diagonal is the perpendicular bisector of the other |

For $A(1, 1)$, $B(4, 5)$, $C(8, 2)$: $AB = 5$, $BC = 5$, and the gradients $\tfrac43$ and $-\tfrac34$ multiply to $-1$. So $ABC$ is a right-angled isosceles triangle with the right angle at $B$.

**Constructing a missing vertex.** Questions often give two or three vertices of a special quadrilateral and ask for the rest. Use the property that pins the point down: for a parallelogram $ABCD$, $D = A + C - B$ (diagonals share a midpoint); for a square with a given diagonal $AC$, the other two vertices lie on the perpendicular bisector of $AC$ at distance $\tfrac12 AC$ from its midpoint. Worked example 4 does exactly this.

Pause and predict: the lines $y = 2x - 1$ and $3x + y = 14$ meet at one point. Find it before reading on. (Substituting, $3x + 2x - 1 = 14$, so $x = 3$ and $y = 5$.)

# Straight-line models
**When a model is linear.** A quantity $y$ is modelled as a linear function of $x$, $y = a + bx$, when $y$ changes by the same amount for every unit change in $x$: a constant **rate of change**. Examples: the cost of a taxi ride with a fixed charge plus a price per kilometre; the length of a spring under a load (Hooke's law, within the elastic limit); converting Celsius to Fahrenheit, $F = 32 + 1.8C$; a candle burning at a steady rate.

**Interpreting the two parameters.** This is where the marks are, and the language must be in context.

- The **gradient** $b$ is the change in $y$ for each one-unit increase in $x$, with units "units of $y$ per unit of $x$". In $F = 32 + 1.8C$, each rise of $1^\circ$C is a rise of $1.8^\circ$F.
- The **intercept** $a$ is the value of $y$ when $x = 0$, which is often a starting or fixed value, but only if $x = 0$ makes sense in the context. In $F = 32 + 1.8C$, water freezes at $32^\circ$F.

**Building a model from two data points.** Two points determine a line. If the height of a candle is 19 cm after 2 hours and 11.5 cm after 5 hours, the rate is $\tfrac{11.5 - 19}{5 - 2} = -2.5$ cm per hour, and the point-gradient form gives $h - 19 = -2.5(t - 2)$, so $h = 24 - 2.5t$. Worked example 5 continues this.

**Limitations and validity.** A model is a simplification, and examiners always ask about its limits. Ask:

- **Domain.** Over what values of $x$ is it sensible? The candle model gives negative heights for $t > 9.6$, which is impossible: the model is valid only for $0 \le t \le 9.6$.
- **Extrapolation.** Predictions far outside the data range rely on the trend continuing, which may be false. Interpolation (within the data) is more reliable.
- **Whether the rate is really constant.** Car values fall faster in the first year; springs stop obeying Hooke's law past the elastic limit; taxi fares may have waiting charges.
- **Discrete versus continuous.** A model for the number of people should give whole numbers.

**Linear models from data.** With real data the points do not lie exactly on a line, and the best line is chosen by least squares, which you meet in statistics. The skill here is the same: interpret the gradient as a rate in context, interpret the intercept only if $x = 0$ is meaningful, and be wary of extrapolating.

::: viz regression points="1,3.1 2,4.4 3,5.2 4,6.9 5,7.6 6,9.2" | A straight-line model fitted to six data points. Read the gradient of the fitted line and say what it means in a context of your choice, for example "each extra hour adds about 1.2 units". Then tap to add a point far to the right of the data, well below the trend, and watch how much one extreme value changes the line: this is why extrapolating a model beyond its data is risky.
:::

**Reducing a curve to a line (a preview).** If $y = ab^x$, then $\log y = \log a + x\log b$, so plotting $\log y$ against $x$ gives a straight line with gradient $\log b$ and intercept $\log a$. Recognising the gradient and intercept of a transformed graph is a straight-lines skill used in the exponentials and logarithms lesson.

Pause and predict: the cost of hiring a van is modelled by $C = 45 + 0.3d$, where $d$ is the distance in miles. What does the 45 represent, and what does the 0.3 represent? (A fixed charge of £45, and 30p for each additional mile.)

# How straight lines are examined
Straight-line questions are short and precise, and almost all the marks lost are lost through method and presentation rather than difficulty. Here is a method for each common type.

**"Find the equation of the line through $A$ and $B$, in the form $ax + by + c = 0$ where $a$, $b$, $c$ are integers."** (3 marks.) Gradient (M1), substitute a point into $y - y_1 = m(x - x_1)$ (M1), rearrange and clear fractions to integer form (A1). Check the other point satisfies your answer before moving on.

**"Find the perpendicular bisector of $AB$."** (4 marks.) Midpoint (B1), gradient of $AB$ (M1), negative reciprocal (M1), equation (A1). Write the midpoint and both gradients explicitly; a wrong final answer with all three visible still scores most marks.

**"Find the point of intersection."** (3 marks.) Solve simultaneously, showing the elimination or substitution (M1), one coordinate (A1), the other (A1). Check in the other equation.

**"Show that triangle $ABC$ is right-angled."** (3 marks.) Compute the two relevant gradients and show their product is $-1$, then state the conclusion in words: "so $AB$ is perpendicular to $BC$ and the angle at $B$ is $90^\circ$". Alternatively compute all three squared lengths and verify Pythagoras. A "show that" needs the conclusion written, not left implicit.

**"Find the area of the triangle."** Identify a convenient base and perpendicular height, often by first showing a right angle or by using a side on an axis. Keep surds exact; areas such as $\tfrac{52}{3}$ should not be rounded.

**"Interpret the gradient / the intercept / criticise the model."** One mark each, and the answer must be in the context, with units. "The gradient is $-2.5$" scores nothing; "the candle burns down by 2.5 cm every hour" scores the mark.

**Use of technology.** A calculator may solve the simultaneous equations, but if the question says "show" or "you must show detailed reasoning", the elimination must be written out. Always sketch: a rough diagram catches sign errors in gradients and confirms whether an answer is sensible.

Pause and predict: if a question asks for "the equation of the line", but does not say which form, which form should you give? (Any correct form scores, but a simplified form such as $y = 2x - 3$ or $2x - y - 3 = 0$ is safest, and you should never leave it as an unsimplified $y - 5 = 2(x - 4)$ if a later part uses it.)

# Worked examples
::: example d1 | Gradient, midpoint, length and equation
The points $A(-3, 5)$ and $B(5, -1)$ are given.
(a) Find the length of $AB$ and the coordinates of its midpoint $M$.
(b) Find the equation of the line $AB$ in the form $ax + by + c = 0$, where $a$, $b$ and $c$ are integers.
--- solution
(a) The changes are $\Delta x = 5 - (-3) = 8$ and $\Delta y = -1 - 5 = -6$, so
$$AB = \sqrt{8^2 + (-6)^2} = \sqrt{100} = 10.$$
The midpoint is $M = \left(\dfrac{-3 + 5}{2}, \dfrac{5 + (-1)}{2}\right) = (1, 2)$.

(b) The gradient is $m = \dfrac{-6}{8} = -\dfrac34$. Using the point $A$:
$$y - 5 = -\tfrac34(x + 3).$$
Multiply by 4: $4y - 20 = -3x - 9$, so
$$3x + 4y - 11 = 0.$$
**Check.** $B$: $15 - 4 - 11 = 0$. $M$: $3 + 8 - 11 = 0$. Both lie on the line, as they must.
:::

::: example d2 | A perpendicular bisector
The points $P(2, 7)$ and $Q(8, -1)$ are given. Find the equation of the perpendicular bisector of $PQ$, giving your answer in the form $ax + by + c = 0$ with integer coefficients. Find also the point where it crosses the $y$-axis.
--- solution
Midpoint of $PQ$: $\left(\dfrac{2 + 8}{2}, \dfrac{7 + (-1)}{2}\right) = (5, 3)$.

Gradient of $PQ$: $\dfrac{-1 - 7}{8 - 2} = -\dfrac86 = -\dfrac43$.

Perpendicular gradient: $-1 \div \left(-\tfrac43\right) = \dfrac34$.

Equation through $(5, 3)$:
$$y - 3 = \tfrac34(x - 5) \;\Rightarrow\; 4y - 12 = 3x - 15 \;\Rightarrow\; 3x - 4y - 3 = 0.$$
On the $y$-axis $x = 0$, so $-4y - 3 = 0$ and $y = -\tfrac34$: the point is $\left(0, -\tfrac34\right)$.

**Check.** Every point of the bisector should be equidistant from $P$ and $Q$. Test $\left(0, -\tfrac34\right)$: the squared distance to $P$ is $4 + \left(\tfrac{31}{4}\right)^2 = \tfrac{1025}{16}$ and to $Q$ is $64 + \left(\tfrac14\right)^2 = \tfrac{1025}{16}$. Equal.
:::

::: example d2 | A perpendicular line, an intersection and an area
The line $l_1$ has equation $2x - 3y + 6 = 0$. The line $l_2$ is perpendicular to $l_1$ and passes through $(7, -2)$.
(a) Find the equation of $l_2$ in the form $ax + by + c = 0$.
(b) Find the coordinates of the point $R$ where $l_1$ and $l_2$ meet.
(c) The lines $l_1$ and $l_2$ cross the $x$-axis at $S$ and $T$. Find the exact area of triangle $RST$.
--- solution
(a) Rearranging $l_1$: $3y = 2x + 6$, so $y = \tfrac23 x + 2$ and the gradient is $\tfrac23$. The gradient of $l_2$ is $-\tfrac32$:
$$y + 2 = -\tfrac32(x - 7) \;\Rightarrow\; 2y + 4 = -3x + 21 \;\Rightarrow\; 3x + 2y - 17 = 0.$$

(b) Solve $2x - 3y = -6$ and $3x + 2y = 17$. Doubling the first and tripling the second gives $4x - 6y = -12$ and $9x + 6y = 51$. Adding: $13x = 39$, so $x = 3$, and then $2y = 17 - 9 = 8$, so $y = 4$. Hence $R(3, 4)$. Check in $l_1$: $6 - 12 + 6 = 0$.

(c) On the $x$-axis $y = 0$. For $l_1$: $2x + 6 = 0$, so $S(-3, 0)$. For $l_2$: $3x = 17$, so $T\left(\tfrac{17}{3}, 0\right)$.

The base $ST = \tfrac{17}{3} - (-3) = \tfrac{26}{3}$, and the perpendicular height is the $y$-coordinate of $R$, which is 4. So
$$\text{area} = \tfrac12 \times \tfrac{26}{3} \times 4 = \tfrac{52}{3}.$$
**Check by a second method.** The angle at $R$ is a right angle, with $RS = \sqrt{36 + 16} = 2\sqrt{13}$ and $RT = \sqrt{\tfrac{64}{9} + 16} = \tfrac{4\sqrt{13}}{3}$, so the area is $\tfrac12 \times 2\sqrt{13} \times \tfrac{4\sqrt{13}}{3} = \tfrac{52}{3}$.
:::

::: example d3 | Completing a square from its diagonal
The points $A(1, 2)$ and $C(7, 6)$ are opposite vertices of a square $ABCD$. Find the coordinates of $B$ and $D$, and the area of the square.
--- solution
The diagonals of a square bisect each other at right angles and are equal in length. So $B$ and $D$ lie on the perpendicular bisector of $AC$, each at distance $\tfrac12 AC$ from the midpoint.

Midpoint of $AC$: $M(4, 4)$. Gradient of $AC$: $\tfrac{4}{6} = \tfrac23$, so the other diagonal has gradient $-\tfrac32$.

The step from $M$ to $C$ is $(3, 2)$. A step perpendicular to it and of the same length is obtained by rotating it through $90^\circ$: $(-2, 3)$ or $(2, -3)$. Its gradient is $-\tfrac32$, as required, and its length is $\sqrt{13} = \tfrac12 AC$, since $AC = \sqrt{36 + 16} = 2\sqrt{13}$.

So the other two vertices are $M + (-2, 3) = (2, 7)$ and $M + (2, -3) = (6, 1)$. Taking the vertices in order round the square, $B(2, 7)$ and $D(6, 1)$ (the labels may be swapped, depending on orientation).

**Verify the square.** $AB$: step $(1, 5)$, length $\sqrt{26}$. $BC$: step $(5, -1)$, length $\sqrt{26}$. The gradients are $5$ and $-\tfrac15$, product $-1$, so the angle at $B$ is right. A rhombus with a right angle is a square.

Area $= AB^2 = 26$. (Alternatively, area $= \tfrac12 \times AC \times BD = \tfrac12 \times 2\sqrt{13} \times 2\sqrt{13} = 26$.)
:::

::: example d3 | A linear model in context
A candle is lit and burns at a constant rate. After 2 hours its height is 19 cm, and after 5 hours its height is 11.5 cm.
(a) Find a model for the height $h$ cm after $t$ hours, in the form $h = a + bt$.
(b) Interpret the values of $a$ and $b$ in context.
(c) Use the model to find when the candle will be 6 cm tall, and state the range of $t$ for which the model is valid.
(d) Give one reason why the model might not be accurate near the end.
--- solution
(a) The gradient is $b = \dfrac{11.5 - 19}{5 - 2} = \dfrac{-7.5}{3} = -2.5$. Using the point $(2, 19)$:
$$h - 19 = -2.5(t - 2) \;\Rightarrow\; h = 24 - 2.5t.$$
So $a = 24$ and $b = -2.5$.

(b) $a = 24$: the height of the candle when it was lit was 24 cm. $b = -2.5$: the candle burns down by 2.5 cm every hour.

(c) $6 = 24 - 2.5t$ gives $2.5t = 18$, so $t = 7.2$ hours (7 hours 12 minutes). The height is zero when $t = \tfrac{24}{2.5} = 9.6$, so the model is valid for $0 \le t \le 9.6$; beyond that it predicts a negative height.

(d) Any sensible reason in context, for example: the wick may go out before the candle is completely used, leaving a stub; or the candle may be wider at the base, so it burns more slowly there; or a holder may stop the last part burning.
:::

::: stretch | The distance from a point to a line
Let $l$ be the line $ax + by + c = 0$, with $a$ and $b$ not both zero, and let $P(x_0, y_0)$ be a point.
(a) Show that the foot of the perpendicular from $P$ to $l$ is $\left(x_0 - ak,\; y_0 - bk\right)$, where $k = \dfrac{ax_0 + by_0 + c}{a^2 + b^2}$.
(b) Deduce that the perpendicular distance from $P$ to $l$ is $\dfrac{|ax_0 + by_0 + c|}{\sqrt{a^2 + b^2}}$.
(c) Find the distance from $(5, 6)$ to $3x + 4y - 4 = 0$, and the reflection of $(5, 6)$ in this line.
(d) Find the equations of the two lines parallel to $3x + 4y - 4 = 0$ at a distance 2 from it.
--- solution
(a) A step perpendicular to $l$ is $(a, b)$: the line $l$ has gradient $-\tfrac ab$, and the step $(a, b)$ has gradient $\tfrac ba$, product $-1$ (and if $b = 0$, $l$ is vertical and $(a, 0)$ is horizontal, so the claim still holds). So every point on the perpendicular through $P$ has the form $(x_0 - ak, y_0 - bk)$ for some number $k$. This point lies on $l$ exactly when
$$a(x_0 - ak) + b(y_0 - bk) + c = 0 \;\Longleftrightarrow\; ax_0 + by_0 + c = k(a^2 + b^2),$$
so $k = \dfrac{ax_0 + by_0 + c}{a^2 + b^2}$, as required.

(b) The distance from $P$ to the foot is the length of the step $(ak, bk)$:
$$\sqrt{a^2k^2 + b^2k^2} = |k|\sqrt{a^2 + b^2} = \frac{|ax_0 + by_0 + c|}{a^2 + b^2}\sqrt{a^2 + b^2} = \frac{|ax_0 + by_0 + c|}{\sqrt{a^2 + b^2}}.$$

(c) Here $a = 3$, $b = 4$, $c = -4$ and $ax_0 + by_0 + c = 15 + 24 - 4 = 35$, so the distance is $\tfrac{35}{5} = 7$. Also $k = \tfrac{35}{25} = \tfrac75$, so the foot is $\left(5 - \tfrac{21}{5}, 6 - \tfrac{28}{5}\right) = \left(\tfrac45, \tfrac25\right)$. Check: $\tfrac{12}{5} + \tfrac85 - 4 = 0$. The reflection is twice as far along the same step: $\left(5 - \tfrac{42}{5}, 6 - \tfrac{56}{5}\right) = \left(-\tfrac{17}{5}, -\tfrac{26}{5}\right)$.

(d) A parallel line is $3x + 4y + d = 0$. The point $\left(\tfrac45, \tfrac25\right)$ lies on the original line, so its distance to the new line is $\tfrac{|4 + d|}{5}$, using $\tfrac{12}{5} + \tfrac85 = 4$. Setting this equal to 2 gives $|4 + d| = 10$, so $d = 6$ or $d = -14$. The lines are $3x + 4y + 6 = 0$ and $3x + 4y - 14 = 0$.

**Why this matters.** In the circles lesson, "is the line a tangent?" is the question "is the distance from the centre to the line equal to the radius?". This formula answers it in one line; the A-level method (solve simultaneously, use the discriminant) answers it in five.
:::

# Common mistakes
- **Reading the gradient from the general form without rearranging.** The gradient of $2x + 5y = 7$ is $-\tfrac25$, not 2 or 5. Rearrange to $y = \ldots$ every time, or use the swap-and-negate trick carefully.
- **Taking the reciprocal but forgetting the negative** (or the reverse). Perpendicular to $\tfrac23$ is $-\tfrac32$, not $\tfrac32$ and not $-\tfrac23$. Check: the product must be $-1$.
- **Mixing up the order of subtraction.** $\tfrac{y_2 - y_1}{x_1 - x_2}$ gives the wrong sign. Subtract in the same order on top and bottom.
- **Sign errors with negative coordinates.** For a point $(-3, 5)$, the point-gradient form is $y - 5 = m(x + 3)$, not $m(x - 3)$. Use brackets when substituting.
- **Dividing by zero for vertical lines.** If the two $x$-coordinates are equal, the line is $x = k$. Do not write "gradient $= \infty$".
- **Applying $m_1 m_2 = -1$ to horizontal and vertical lines.** It does not apply; they are perpendicular by inspection.
- **Leaving fractions in "integer form".** $\tfrac12 x - y + 3 = 0$ is not in the form asked for; multiply by 2.
- **Midpoint formula with subtraction.** The midpoint is the mean, $\tfrac{x_1 + x_2}{2}$, not $\tfrac{x_2 - x_1}{2}$ (that is half the change).
- **Rounding surds in lengths or areas** when the question wants exact values.
- **Interpreting the intercept when $x = 0$ is meaningless**, or interpreting the gradient without units and context.

# Exam technique
- **Sketch first.** A rough sketch tells you the sign of every gradient and roughly where intersections are; if your answer disagrees with the sketch, find the error before moving on.
- **Write the three ingredients separately**: the point, the gradient, the equation. Method marks are given for each, and a wrong final answer with correct ingredients scores most of the marks.
- **Check by substitution.** After finding a line, substitute a second known point. After finding an intersection, substitute into both equations. This takes ten seconds and catches most errors.
- **Use squared lengths to compare distances**, and only take square roots at the end.
- **For "show that" questions, finish with a sentence** that states what has been shown: "so the gradients multiply to $-1$ and $AB$ is perpendicular to $BC$".
- **Answer in the form asked.** "$ax + by + c = 0$ where $a$, $b$, $c$ are integers" requires integers and everything on one side.
- **Keep exact values** (fractions and surds) unless the question asks for decimals, and use them in later parts.
- **Contextual answers need context and units**: "the cost increases by £1.60 for each extra kilometre".

# Board notes
- **AQA 7357 (C1).** "Understand and use the equation of a straight line, including the forms $y - y_1 = m(x - x_1)$ and $ax + by + c = 0$; gradient conditions for two straight lines to be parallel or perpendicular. Be able to use straight line models in a variety of contexts." AS content, examined on Papers 1 and 2 of the A level and frequently embedded in calculus and circle questions.
- **Edexcel 9MA0 (Topic 3.1).** The same content: the forms $y = mx + c$, $y - y_1 = m(x - x_1)$ and $ax + by + c = 0$, the line through two points, parallel and perpendicular conditions, and straight-line models. Edexcel questions very often ask for "the form $ax + by + c = 0$, where $a$, $b$ and $c$ are integers" and use straight lines as the first part of a longer circle or calculus question on Papers 1 and 2.
- **OCR H240 (section 1.03).** The same equations and gradient conditions, plus straight-line models. OCR papers like to combine lines with geometric reasoning (shapes, right angles, areas) and use straight-line models in context in Pure and in the modelling-heavy questions.
- **All boards.** Distance and midpoint are assumed GCSE knowledge, not separately listed, but are used everywhere. The perpendicular distance formula is not required at A level (it appears in some Further Mathematics courses), so an exam answer must use a perpendicular line and an intersection unless the formula is given. TMUA questions on lines are multiple choice and reward the fast methods: the swap-and-negate trick, the intercept form, and the distance formula.

# Connections
- **Circles** (next lesson): tangents are perpendicular to radii, and perpendicular bisectors of chords pass through the centre.
- **Quadratics and the discriminant**: whether a line meets a curve twice, once or never is a discriminant question.
- **Simultaneous equations and inequalities**: intersections of lines, and regions on one side of a line, use the ideas here.
- **Differentiation**: tangents and normals are lines with gradient $f'(a)$ and $-\tfrac{1}{f'(a)}$.
- **Exponentials and logarithms**: reduction of $y = ab^x$ and $y = ax^n$ to straight lines.
- **Vectors**: a direction step $(1, m)$ is a direction vector, and the perpendicular test becomes the scalar product.
- **Statistics**: regression lines and interpreting a gradient in context.

# Summary
- Distance $\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$ (Pythagoras); midpoint $\left(\tfrac{x_1 + x_2}{2}, \tfrac{y_1 + y_2}{2}\right)$; a ratio $p : q$ is the fraction $\tfrac{p}{p + q}$ of the way along.
- Gradient $m = \tfrac{y_2 - y_1}{x_2 - x_1} = \tan\theta$; it is the same for any two points on a line because the step triangles are similar. Vertical lines have no gradient.
- Equations: $y - y_1 = m(x - x_1)$ (one point and a gradient), $y = mx + c$, and $ax + by + c = 0$ (includes vertical lines, gradient $-\tfrac ab$).
- Parallel: $m_1 = m_2$. Perpendicular: $m_1 m_2 = -1$, proved by Pythagoras, by rotating the step $(1, m)$ to $(-m, 1)$, or by trigonometry. Horizontal and vertical lines are the exception.
- A point is on a line exactly when it satisfies the equation; intersections are simultaneous equations.
- The perpendicular bisector of $AB$ is the set of points equidistant from $A$ and $B$.
- In models, the gradient is a rate of change in context and the intercept is the value at $x = 0$; always state the range of validity.

# Sources
- AQA, A-level Mathematics specification 7357 (and AS 7356), Section 3.4 C: Coordinate geometry in the $(x, y)$ plane, statement C1. https://www.aqa.org.uk/subjects/mathematics/as-level/mathematics-7356/specification/subject-content/c-coordinate-geometry-in-the-x-y-plane
- Pearson Edexcel, A-level Mathematics specification 9MA0, Topic 3: Coordinate geometry in the $(x, y)$ plane, 3.1.
- OCR, A-level Mathematics A specification H240, section 1.03: Coordinate geometry in the $(x, y)$ plane.
- STEP Support Programme, "A Level Support: Coordinate Geometry" (straight lines section and the perpendicular bisector and circumcentre example). https://maths.org/step/sites/maths.org.step/files/Alevel_support_CoordGeo.pdf
- TLMaths, A-level Maths, Year 1 Pure section C (Coordinate geometry): straight lines videos.
- Maths Genie, A Level Maths (Edexcel 9MA0) videos: straight line graphs, parallel and perpendicular lines.
- Underground Mathematics, coordinate geometry resources, for problems that join lines to geometric reasoning.

# Retrieval
Q: What is the distance between $(x_1, y_1)$ and $(x_2, y_2)$, and where does the formula come from?
A: $\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$, from Pythagoras on the right-angled triangle with horizontal and vertical legs.
Q: Why does a straight line have a single gradient?
A: The step triangles under any two segments of the line are similar, so the ratio rise over run is always the same.
Q: Which form of a line's equation includes vertical lines?
A: The general form $ax + by + c = 0$ (with $b = 0$ for a vertical line).
Q: What is the gradient of $ax + by + c = 0$?
A: $-\tfrac{a}{b}$, provided $b \ne 0$ (rearrange to check the sign).
Q: State the condition for two lines to be perpendicular, and its exception.
A: $m_1 m_2 = -1$; it cannot be used when one line is horizontal and the other vertical, though they are perpendicular.
Q: What is the point dividing $AB$ in the ratio $1 : 3$?
A: The point a quarter of the way from $A$ to $B$: $A + \tfrac14(B - A)$.
Q: What property of the perpendicular bisector of $AB$ makes it useful for circles?
A: Every point on it is equidistant from $A$ and $B$, so it contains the centre of every circle through $A$ and $B$.
Q: How do you find the shortest distance from a point to a line at A level?
A: Find the perpendicular through the point, intersect it with the line to get the foot, then use the distance formula.
Q: In the model $h = 24 - 2.5t$ for a candle, what do 24 and $-2.5$ mean?
A: 24 cm is the starting height; the candle burns down 2.5 cm per hour.
Q: How do you write the line perpendicular to $ax + by + c = 0$ quickly?
A: Swap $a$ and $b$ and change one sign: $bx - ay + d = 0$, then find $d$ from a point.

# Questions
::: q mcq d1 id=sl-01 sec=1 kind=detail
The AQA specification (C1) names two forms of the equation of a straight line explicitly. Which two?
- [x] $y - y_1 = m(x - x_1)$ and $ax + by + c = 0$
- [ ] $y = mx + c$ and $\dfrac{x}{a} + \dfrac{y}{b} = 1$
- [ ] Vector form and polar form
- [ ] $y = mx + c$ and $y = ax^2 + bx + c$
--- explanation
C1 says "including the forms $y - y_1 = m(x - x_1)$ and $ax + by + c = 0$". $y = mx + c$ is GCSE and assumed. The intercept form is not named, vector and polar forms are not in this topic, and $y = ax^2 + bx + c$ is a quadratic, not a line.
:::

::: q numeric d1 id=sl-02 sec=2 answer=10 tol=0
Find the distance between the points $(-2, 3)$ and $(4, -5)$.
--- explanation
$\Delta x = 6$, $\Delta y = -8$, so the distance is $\sqrt{36 + 64} = \sqrt{100} = 10$.
:::

::: q mcq d1 id=sl-03 sec=2
What is the midpoint of the segment joining $(-3, 7)$ and $(5, -1)$?
- [x] $(1, 3)$
- [ ] $(4, -4)$
- [ ] $(2, 6)$
- [ ] $(8, -8)$
--- explanation
Take the mean of each coordinate: $\left(\tfrac{-3 + 5}{2}, \tfrac{7 - 1}{2}\right) = (1, 3)$. $(4, -4)$ is half the change, $\tfrac{x_2 - x_1}{2}$, not the midpoint. $(2, 6)$ is the sums without halving. $(8, -8)$ is the change itself.
:::

::: q mcq d2 id=sl-04 sec=2 kind=detail
The point $P$ lies on the segment from $A(2, -1)$ to $B(10, 7)$ with $AP : PB = 1 : 3$. What are the coordinates of $P$?
- [x] $(4, 1)$
- [ ] $(\tfrac{14}{3}, \tfrac{5}{3})$
- [ ] $(8, 5)$
- [ ] $(6, 3)$
--- explanation
$AP : PB = 1 : 3$ means $P$ is $\tfrac{1}{1 + 3} = \tfrac14$ of the way from $A$, so $P = (2 + \tfrac14 \times 8, -1 + \tfrac14 \times 8) = (4, 1)$. Using $\tfrac13$ instead of $\tfrac14$ gives $\left(\tfrac{14}{3}, \tfrac53\right)$, the common error. $(8, 5)$ is three quarters of the way, the ratio $3 : 1$. $(6, 3)$ is the midpoint.
:::

::: q numeric d1 id=sl-05 sec=3 answer=-3 tol=0
Find the gradient of the line through $(-1, 4)$ and $(3, -8)$.
--- explanation
$m = \dfrac{-8 - 4}{3 - (-1)} = \dfrac{-12}{4} = -3$.
:::

::: q mcq d2 id=sl-06 sec=3 kind=detail
A line makes an angle of $135^\circ$ with the positive $x$-axis, measured anticlockwise. What is its gradient?
- [x] $-1$
- [ ] $1$
- [ ] $\tfrac{135}{90}$
- [ ] $-\tfrac{1}{\sqrt2}$
--- explanation
The gradient is $\tan 135^\circ = -1$. The line falls from left to right, so the gradient must be negative, which rules out $1$. $\tfrac{135}{90}$ treats the angle as if it were the gradient. $-\tfrac{1}{\sqrt2}$ is $\cos 135^\circ$, not $\tan 135^\circ$.
:::

::: q mcq d1 id=sl-07 sec=3 kind=detail
Which statement about the line through $(3, 1)$ and $(3, -6)$ is correct?
- [x] Its gradient is undefined and its equation is $x = 3$.
- [ ] Its gradient is 0 and its equation is $y = 3$.
- [ ] Its gradient is infinity and its equation is $y = 3x$.
- [ ] Its gradient is $-7$ and its equation is $y = -7x + 22$.
--- explanation
Both points have $x = 3$, so the line is vertical: $x = 3$, and the change in $x$ is zero, so the gradient is undefined. A gradient of 0 describes a horizontal line. "Infinity" is not an acceptable gradient, and $y = 3x$ passes through the origin. $-7$ is the change in $y$, not a gradient.
:::

::: q mcq d1 id=sl-08 sec=4
Which is the equation of the line with gradient 4 through $(2, -3)$?
- [x] $y = 4x - 11$
- [ ] $y = 4x - 5$
- [ ] $y = 4x + 11$
- [ ] $y = -3x + 4$
--- explanation
$y + 3 = 4(x - 2)$ gives $y = 4x - 11$. Check: $8 - 11 = -3$. $y = 4x - 5$ comes from $y - 3 = 4(x - 2)$, a sign error with $-3$. $y = 4x + 11$ has the wrong sign of the intercept. $y = -3x + 4$ swaps the roles of the numbers.
:::

::: q numeric d1 id=sl-09 sec=4 answer=2.5 tol=0.001
Find the gradient of the line $5x - 2y + 8 = 0$.
--- explanation
$2y = 5x + 8$, so $y = \tfrac52 x + 4$, gradient $2.5$. The formula $-\tfrac ab = -\tfrac{5}{-2} = 2.5$ agrees.
:::

::: q numeric d1 id=sl-10 sec=4 answer=4 tol=0
Find the $y$-coordinate of the point where $5x - 2y + 8 = 0$ crosses the $y$-axis.
--- explanation
Put $x = 0$: $-2y + 8 = 0$, so $y = 4$.
:::

::: q mcq d2 id=sl-11 sec=4
The line $l$ passes through $(-2, 1)$ and $(4, 4)$. Which is its equation in the form $ax + by + c = 0$ with integer coefficients?
- [x] $x - 2y + 4 = 0$
- [ ] $x + 2y - 4 = 0$
- [ ] $2x - y + 5 = 0$
- [ ] $x - 2y - 4 = 0$
--- explanation
Gradient $\tfrac{3}{6} = \tfrac12$; $y - 1 = \tfrac12(x + 2)$ gives $2y - 2 = x + 2$, so $x - 2y + 4 = 0$. Check $(4, 4)$: $4 - 8 + 4 = 0$. $x + 2y - 4 = 0$ has gradient $-\tfrac12$. $2x - y + 5 = 0$ has gradient 2, the reciprocal. $x - 2y - 4 = 0$ has the right gradient but fails at $(-2, 1)$: $-2 - 2 - 4 \ne 0$.
:::

::: q mcq d1 id=sl-12 sec=5
What is the gradient of a line perpendicular to $2x + 5y = 7$?
- [x] $\tfrac52$
- [ ] $-\tfrac52$
- [ ] $-\tfrac25$
- [ ] $-\tfrac12$
--- explanation
The line is $y = -\tfrac25 x + \tfrac75$, gradient $-\tfrac25$, so the perpendicular gradient is $-1 \div \left(-\tfrac25\right) = \tfrac52$. $-\tfrac52$ forgets the negative. $-\tfrac25$ is the original gradient (that would be parallel). $-\tfrac12$ treats the coefficient 2 as the gradient.
:::

::: q mcq d2 id=sl-13 sec=5 kind=detail
Which pair of lines is perpendicular?
- [x] $y = 3x + 1$ and $x + 3y = 4$
- [ ] $y = 3x + 1$ and $y = -3x + 1$
- [ ] $y = 3x + 1$ and $3y = x + 4$
- [ ] $y = 3x + 1$ and $y = 3x - 4$
--- explanation
$x + 3y = 4$ has gradient $-\tfrac13$, and $3 \times \left(-\tfrac13\right) = -1$. $y = -3x + 1$ negates but does not take the reciprocal (product $-9$). $3y = x + 4$ has gradient $\tfrac13$, the reciprocal without the negative (product $1$). $y = 3x - 4$ is parallel.
:::

::: q numeric d2 id=sl-14 sec=5 answer=2 tol=0
The line $kx + 4y = 1$ is perpendicular to the line $y = 2x - 5$. Find $k$.
--- explanation
The gradient of $kx + 4y = 1$ is $-\tfrac k4$. Perpendicular means $-\tfrac k4 \times 2 = -1$, so $\tfrac{k}{2} = 1$ and $k = 2$. Check: $2x + 4y = 1$ has gradient $-\tfrac12$.
:::

::: q mcq d2 id=sl-15 sec=5 kind=detail
For which pair of perpendicular lines can the condition $m_1 m_2 = -1$ NOT be used?
- [x] $y = 4$ and $x = -1$
- [ ] $y = x$ and $y = -x$
- [ ] $y = 2x$ and $x + 2y = 0$
- [ ] $2x - 3y = 1$ and $3x + 2y = 5$
--- explanation
$y = 4$ is horizontal (gradient 0) and $x = -1$ is vertical (no gradient), so the product cannot be formed, although the lines are perpendicular. In each other pair both gradients exist and their product is $-1$: $1 \times (-1)$, $2 \times \left(-\tfrac12\right)$ and $\tfrac23 \times \left(-\tfrac32\right)$.
:::

::: q numeric d1 id=sl-16 sec=6 answer=5 tol=0
The lines $y = 2x - 1$ and $3x + y = 14$ meet at the point $P$. Find the $y$-coordinate of $P$.
--- explanation
Substitute: $3x + 2x - 1 = 14$, so $x = 3$ and $y = 5$. Check: $9 + 5 = 14$.
:::

::: q numeric d2 id=sl-17 sec=6 answer=7 tol=0
The points $(1, 2)$, $(4, 8)$ and $(k, 14)$ are collinear. Find $k$.
--- explanation
The gradient of the first two is $\tfrac63 = 2$. For the third point to lie on the same line, $\tfrac{14 - 2}{k - 1} = 2$, so $k - 1 = 6$ and $k = 7$.
:::

::: q mcq d2 id=sl-18 sec=6
The triangle has vertices $A(1, 1)$, $B(4, 5)$ and $C(8, 2)$. Which description is correct?
- [x] Right-angled at $B$ and isosceles
- [ ] Right-angled at $A$ and scalene
- [ ] Equilateral
- [ ] Isosceles but not right-angled
--- explanation
$AB = \sqrt{9 + 16} = 5$ and $BC = \sqrt{16 + 9} = 5$, so it is isosceles. The gradients of $AB$ and $BC$ are $\tfrac43$ and $-\tfrac34$, product $-1$, so the angle at $B$ is $90^\circ$. (Also $AC = \sqrt{50}$ and $25 + 25 = 50$.) The angle at $A$ is $45^\circ$, and $AC \ne 5$ rules out equilateral.
:::

::: q mcq d1 id=sl-19 sec=7
A taxi fare is modelled by $C = 2.8 + 1.6d$, where $C$ is the cost in pounds and $d$ the distance in kilometres. What does 1.6 represent?
- [x] The cost, in pounds, of each additional kilometre
- [ ] The fixed charge for any journey
- [ ] The total cost of a 1 km journey
- [ ] The distance travelled per pound
--- explanation
The gradient is the rate of change: each extra kilometre adds £1.60. The fixed charge is the intercept, £2.80. A 1 km journey costs $2.8 + 1.6 = £4.40$. "Distance per pound" is the reciprocal of the rate.
:::

::: q numeric d1 id=sl-20 sec=7 answer=20 tol=0
The length $L$ cm of a spring carrying a mass of $m$ kg is modelled by $L = 12 + 0.4m$. Find the mass for which the model predicts a length of 20 cm.
--- explanation
$20 = 12 + 0.4m$ gives $0.4m = 8$, so $m = 20$ kg.
:::

::: q mcq d2 id=sl-21 sec=7 kind=detail
A linear model was fitted to the value of a car between ages 1 and 4 years. It predicts that the car is worth nothing at 12 years. What is the best criticism of this prediction?
- [x] It extrapolates far beyond the data, and car values do not fall by the same amount every year.
- [ ] The gradient should be positive because the car is getting older.
- [ ] The intercept should be zero because a new car has no value.
- [ ] Linear models cannot be used for money.
--- explanation
12 years is far outside the data range of 1 to 4 years, and depreciation usually slows as a car ages, so a constant rate is unrealistic. The gradient should be negative (the value falls). A new car has a large value, so a zero intercept is wrong. Linear models are often used for money over short ranges.
:::

::: q mcq d1 id=sl-22 sec=8 kind=detail
A question asks for a line "in the form $ax + by + c = 0$, where $a$, $b$ and $c$ are integers". Which answer is in the required form?
- [x] $x - 3y + 2 = 0$
- [ ] $y = \tfrac13 x + \tfrac23$
- [ ] $\tfrac12 x - \tfrac32 y + 1 = 0$
- [ ] $3y = x + 2$
--- explanation
Only $x - 3y + 2 = 0$ has integer coefficients with everything on one side and zero on the other. $y = \tfrac13 x + \tfrac23$ is the same line but in the wrong form. $\tfrac12 x - \tfrac32 y + 1 = 0$ has the right shape but fractional coefficients. $3y = x + 2$ is not rearranged to "$= 0$".
:::

::: q written d2 id=sl-23 sec=5 marks=5
The points $A(-1, 6)$ and $B(5, 2)$ are given.
(a) Find the equation of the perpendicular bisector of $AB$, giving your answer in the form $ax + by + c = 0$, where $a$, $b$ and $c$ are integers.
(b) Find the coordinates of the point where the perpendicular bisector crosses the $x$-axis.
--- markscheme
- B1 Midpoint $(2, 4)$.
- M1 Gradient of $AB$: $\tfrac{2 - 6}{5 + 1} = -\tfrac23$.
- M1 Uses the negative reciprocal $\tfrac32$ with their midpoint in $y - y_1 = m(x - x_1)$.
- A1 $3x - 2y + 2 = 0$ (or any integer multiple).
- B1 $\left(-\tfrac23, 0\right)$ (follow through from their line).
--- model
(a) The midpoint of $AB$ is $\left(\tfrac{-1 + 5}{2}, \tfrac{6 + 2}{2}\right) = (2, 4)$. The gradient of $AB$ is $\tfrac{2 - 6}{5 - (-1)} = -\tfrac46 = -\tfrac23$, so the perpendicular gradient is $\tfrac32$. The bisector is
$$y - 4 = \tfrac32(x - 2) \;\Rightarrow\; 2y - 8 = 3x - 6 \;\Rightarrow\; 3x - 2y + 2 = 0.$$
(b) On the $x$-axis $y = 0$, so $3x + 2 = 0$ and $x = -\tfrac23$. The point is $\left(-\tfrac23, 0\right)$.
--- explanation
Check (a) by equidistance: $\left(-\tfrac23, 0\right)$ has squared distance $\left(\tfrac13\right)^2 + 36 = \tfrac{325}{9}$ to $A$ and $\left(\tfrac{17}{3}\right)^2 + 4 = \tfrac{325}{9}$ to $B$.
:::

::: q written d3 id=sl-24 sec=6 marks=7
The line $l_1$ passes through $A(-2, 1)$ and $B(4, 4)$. The line $l_2$ is perpendicular to $l_1$ and passes through $C(5, -3)$.
(a) Find an equation for $l_1$ and an equation for $l_2$.
(b) Find the coordinates of the point $D$ where $l_1$ and $l_2$ meet.
(c) Find the exact area of triangle $ABC$.
--- markscheme
- M1 Gradient of $l_1$: $\tfrac{4 - 1}{4 + 2} = \tfrac12$.
- A1 $l_1$: $x - 2y + 4 = 0$ (or equivalent).
- B1 $l_2$: gradient $-2$, $y = -2x + 7$ (or equivalent).
- M1 Solves simultaneously.
- A1 $D(2, 3)$.
- M1 Uses area $= \tfrac12 \times AB \times CD$ with $AB = 3\sqrt5$ and $CD = 3\sqrt5$ (or another valid method).
- A1 Area $= \tfrac{45}{2}$.
--- model
(a) The gradient of $l_1$ is $\tfrac{3}{6} = \tfrac12$, so $y - 1 = \tfrac12(x + 2)$, that is $x - 2y + 4 = 0$. The gradient of $l_2$ is $-2$, so $y + 3 = -2(x - 5)$, that is $y = -2x + 7$.

(b) Substitute $y = -2x + 7$ into $x - 2y + 4 = 0$: $x + 4x - 14 + 4 = 0$, so $5x = 10$, $x = 2$ and $y = 3$. So $D(2, 3)$.

(c) $D$ is the foot of the perpendicular from $C$ to $AB$, so $CD$ is the perpendicular height of triangle $ABC$ on the base $AB$.
$AB = \sqrt{6^2 + 3^2} = \sqrt{45} = 3\sqrt5$ and $CD = \sqrt{3^2 + 6^2} = 3\sqrt5$. So
$$\text{area} = \tfrac12 \times 3\sqrt5 \times 3\sqrt5 = \tfrac{45}{2}.$$
--- explanation
Check with the shoelace formula: $\tfrac12\left|(-2)(4) - 4(1) + 4(-3) - 5(4) + 5(1) - (-2)(-3)\right| = \tfrac12|{-8} - 4 - 12 - 20 + 5 - 6| = \tfrac{45}{2}$.
:::

::: q written d2 id=sl-25 sec=7 marks=5
A car is worth £18 000 one year after it is bought and £13 200 four years after it is bought. A student models its value $V$ pounds, $t$ years after it was bought, by a linear model.
(a) Find the model in the form $V = a + bt$.
(b) Interpret $a$ and $b$ in context.
(c) Find the age at which the model predicts the car is worthless, and comment on this prediction.
--- markscheme
- M1 Gradient $\tfrac{13\,200 - 18\,000}{4 - 1} = -1600$.
- A1 $V = 19\,600 - 1600t$.
- B1 $a$: the value when new is £19 600; $b$: the value falls by £1600 each year (both in context).
- B1 $t = 12.25$ years.
- B1 A valid comment, for example: this extrapolates far beyond the data, and cars usually lose value faster at first and slower later, so the car is unlikely to be worthless at about 12 years.
--- model
(a) $b = \dfrac{13\,200 - 18\,000}{4 - 1} = -1600$. Then $V - 18\,000 = -1600(t - 1)$, so $V = 19\,600 - 1600t$.

(b) $a = 19\,600$: the model says the car was worth £19 600 when new. $b = -1600$: the car loses £1600 of value every year.

(c) $V = 0$ when $t = \tfrac{19\,600}{1600} = 12.25$ years. This is a long way outside the data (1 to 4 years), so it is unreliable; in practice cars depreciate fastest in the first years and rarely reach zero value at a fixed time.
--- explanation
The intercept is a prediction at $t = 0$, which is just outside the data, so it is also an extrapolation, though a short one.
:::

::: q mcq d2 id=sl-26 sec=4
The line through $(4, 1)$ parallel to $2x - 3y + 6 = 0$ has which equation?
- [x] $2x - 3y - 5 = 0$
- [ ] $2x - 3y + 5 = 0$
- [ ] $3x + 2y - 14 = 0$
- [ ] $2x - 3y + 6 = 0$
--- explanation
A parallel line keeps $2x - 3y$ and changes the constant: $2(4) - 3(1) + d = 0$ gives $d = -5$. $2x - 3y + 5 = 0$ has a sign error in $d$ (it fails at $(4, 1)$: $8 - 3 + 5 \ne 0$). $3x + 2y - 14 = 0$ is the perpendicular through $(4, 1)$. $2x - 3y + 6 = 0$ is the original line, which does not pass through $(4, 1)$.
:::
