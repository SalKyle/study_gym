---
id: alm.coordinate-geometry.circles
title: Circles
version: 1
updated: 2026-12-28
minutes: 130
---
# Objectives
- Derive the equation of a circle, $(x - a)^2 + (y - b)^2 = r^2$, from the distance formula, and decide whether a point lies inside, on or outside a circle.
- Complete the square on $x^2 + y^2 + 2gx + 2fy + c = 0$ to find the centre and radius, and recognise when such an equation is not a circle.
- State and prove the three circle properties in the specifications: the angle in a semicircle is a right angle, the perpendicular from the centre to a chord bisects the chord, and the tangent is perpendicular to the radius, together with their converses.
- Find the equations of tangents and normals to a circle, and the length of a tangent from an external point.
- Decide how many times a line meets a circle using the discriminant or the distance from the centre, and find the values of a constant that make a line a tangent.
- Find the circle through three given points, the circle with a given diameter, and the intersections of two circles.

# Prerequisites
- Straight lines: gradient, $y - y_1 = m(x - x_1)$, perpendicular gradients $m_1 m_2 = -1$, midpoints and perpendicular bisectors (previous lesson).
- Completing the square, and the discriminant $b^2 - 4ac$ of a quadratic.
- Solving a linear and a quadratic equation simultaneously by substitution.
- GCSE circle theorems, which this lesson proves and turns into coordinate methods.

# Why circles matter
A circle is the set of all points at a fixed distance, the **radius**, from a fixed point, the **centre**. That one-sentence definition, written in coordinates, gives the equation of the circle, and from it the whole topic follows. Circles are the first curve in the course that is not the graph of a function: a vertical line can cut a circle twice, so a circle is not $y = f(x)$ for any single function $f$. That is why its equation involves both $x^2$ and $y^2$ and why later, in parametric equations, it gets the elegant description $x = a + r\cos t$, $y = b + r\sin t$.

Circles connect a lot of the course.

- **Straight lines.** Almost every circle question needs a perpendicular gradient: tangents are perpendicular to radii, and the perpendicular bisector of any chord passes through the centre.
- **Quadratics.** Whether a line cuts a circle, touches it or misses it is decided by the discriminant of a quadratic; the centre and radius come from completing the square.
- **Calculus.** Implicit differentiation (A level) gives the gradient of a circle at any point, and agrees with the radius-perpendicular method of this lesson.
- **Trigonometry and parametric equations.** The unit circle $x^2 + y^2 = 1$ defines $\sin$ and $\cos$ for all angles, and the identity $\sin^2\theta + \cos^2\theta = 1$ is the equation of the unit circle.
- **Further Mathematics.** Loci in the complex plane such as $|z - (3 - 2i)| = 5$ are circles, with exactly the same centre-and-radius reasoning.

**How it is examined.** Circles are AS content: AQA 7357 statement C2, Edexcel 9MA0 Topic 3.2, OCR H240 section 1.03. They are a favourite source of longer multi-part questions (8 to 12 marks): find the centre and radius; show a point lies on the circle; find a tangent; find where a line meets the circle; find the values of $k$ for which a line is a tangent; find the area of a triangle formed by tangents and radii.

Pause and predict: the circle has centre $(3, -2)$ and radius 5. Does it pass through $(6, 2)$? (The distance from the centre is $\sqrt{3^2 + 4^2} = 5$, equal to the radius, so yes. Every question about "is this point on the circle?" is a distance question.)

# The equation of a circle
**Derivation.** Let the circle have centre $C(a, b)$ and radius $r > 0$. A point $P(x, y)$ is on the circle exactly when $CP = r$. By the distance formula,
$$\sqrt{(x - a)^2 + (y - b)^2} = r.$$
Both sides are non-negative, so squaring is reversible here (no solutions are gained or lost), and the circle is exactly the set of points satisfying
$$(x - a)^2 + (y - b)^2 = r^2.$$
This is the **centre-radius form**. With centre at the origin it is $x^2 + y^2 = r^2$, which is Pythagoras for the right-angled triangle with legs $x$ and $y$ and hypotenuse $r$.

**Reading it.** The signs inside the brackets are the opposite of the centre's coordinates, for the same reason as in graph transformations: $(x - a)^2 + (y - b)^2 = r^2$ is $x^2 + y^2 = r^2$ translated by $\binom{a}{b}$. So $(x + 2)^2 + (y - 5)^2 = 49$ has centre $(-2, 5)$ and radius $7$. Note that the right-hand side is $r^2$, not $r$: the radius here is $\sqrt{49} = 7$, and a right-hand side of 20 means a radius of $\sqrt{20} = 2\sqrt5$.

**Writing one down.** The circle with centre $(-1, 4)$ and radius 3 is $(x + 1)^2 + (y - 4)^2 = 9$. If the centre and a point on the circle are given, the radius is the distance between them: centre $(3, -2)$ through $(6, 2)$ has $r^2 = 9 + 16 = 25$, so the circle is $(x - 3)^2 + (y + 2)^2 = 25$. If the ends of a diameter are given, the centre is their midpoint and the radius is half their distance: the diameter from $(1, 2)$ to $(7, 10)$ gives centre $(4, 6)$, diameter $\sqrt{36 + 64} = 10$, radius 5, so $(x - 4)^2 + (y - 6)^2 = 25$.

**Inside, on or outside.** For a point $(p, q)$, compare its squared distance from the centre, $(p - a)^2 + (q - b)^2$, with $r^2$:

- less than $r^2$: inside the circle;
- equal to $r^2$: on the circle;
- greater than $r^2$: outside the circle.

For $(x - 2)^2 + (y + 3)^2 = 20$ and the point $(5, 1)$: $9 + 16 = 25 > 20$, so the point is outside. Comparing squares avoids surds.

**Why a circle is not a function.** Solving $(x - a)^2 + (y - b)^2 = r^2$ for $y$ gives $y = b \pm \sqrt{r^2 - (x - a)^2}$: two values of $y$ for each $x$ strictly between $a - r$ and $a + r$. The "$+$" gives the top semicircle and the "$-$" the bottom one; each is a function, and together they make the circle. The interactive graph below is drawn exactly this way.

::: viz plot x=-9:9 y=-5.1:5.1 | The circle $(x - a)^2 + (y - b)^2 = r^2$, drawn as its top half $y = b + \sqrt{r^2 - (x - a)^2}$ and its bottom half $y = b - \sqrt{r^2 - (x - a)^2}$, with equal scales on both axes so it looks round. Move a and b and watch the centre follow them; then change r. Notice the two halves meet at $x = a - r$ and $x = a + r$, where the square root is zero, and that nothing is drawn beyond them, because $r^2 - (x - a)^2$ is negative there. The tiny gaps at the left and right ends are where the curve is vertical.
y = b + sqrt(r^2 - (x - a)^2)
y = b - sqrt(r^2 - (x - a)^2)
param a = 3 [-5, 5]
param b = -2 [-3, 3]
param r = 3 [0.5, 5]
:::

Pause and predict: what is the equation of the circle with centre $(4, -1)$ that touches the $y$-axis? (Touching the $y$-axis means the radius is the horizontal distance from the centre to the axis, which is 4. So $(x - 4)^2 + (y + 1)^2 = 16$. "Touches an axis" questions always give the radius as a coordinate of the centre.)

# Completing the square: the expanded form
**The expanded form.** Multiplying out $(x - a)^2 + (y - b)^2 = r^2$ gives
$$x^2 + y^2 - 2ax - 2by + (a^2 + b^2 - r^2) = 0.$$
So every circle can be written as
$$x^2 + y^2 + 2gx + 2fy + c = 0,$$
where $g = -a$, $f = -b$ and $c = a^2 + b^2 - r^2$. Examiners often give circles this way, and you must reverse the process.

**The method.** Group the $x$ terms and the $y$ terms, and complete the square on each separately (halve the coefficient, square, subtract).

Example: $x^2 + y^2 - 6x + 4y - 12 = 0$.
$$(x^2 - 6x) + (y^2 + 4y) = 12$$
$$(x - 3)^2 - 9 + (y + 2)^2 - 4 = 12$$
$$(x - 3)^2 + (y + 2)^2 = 25.$$
Centre $(3, -2)$, radius 5.

**The general result.** Doing the same to $x^2 + y^2 + 2gx + 2fy + c = 0$:
$$(x + g)^2 - g^2 + (y + f)^2 - f^2 + c = 0 \;\Rightarrow\; (x + g)^2 + (y + f)^2 = g^2 + f^2 - c.$$
So the **centre is $(-g, -f)$** and the **radius is $\sqrt{g^2 + f^2 - c}$**. A quick check you can do in your head: the centre is minus half of each linear coefficient. For $x^2 + y^2 + 8x - 2y - 8 = 0$, the centre is $(-4, 1)$ and $r^2 = 16 + 1 + 8 = 25$. You may quote this result on most mark schemes, but completing the square is the method that earns the marks safely and it is the one to show.

**When it is not a circle.** The equation describes a real circle only if $g^2 + f^2 - c > 0$. If it equals zero, the "circle" is a single point (radius zero); if it is negative, no point satisfies the equation, because a sum of two squares cannot be negative. For $x^2 + y^2 - 4x + 6y + 20 = 0$: $(x - 2)^2 + (y + 3)^2 = 4 + 9 - 20 = -7$, which is impossible, so this is not a circle. A typical question: "the equation $x^2 + y^2 - 6x + 2y + k = 0$ represents a circle; find the range of possible values of $k$", answer $9 + 1 - k > 0$, so $k < 10$.

**Which equations can be circles at all?** For an equation of the second degree to be a circle, three things must hold:

1. the coefficients of $x^2$ and $y^2$ are **equal** (and non-zero);
2. there is **no $xy$ term**;
3. after dividing by the common coefficient, $g^2 + f^2 - c > 0$.

If the $x^2$ and $y^2$ coefficients differ, as in $x^2 + 4y^2 = 4$, the curve is an ellipse. If they are equal but not 1, divide first: $2x^2 + 2y^2 - 8x + 12y - 6 = 0$ becomes $x^2 + y^2 - 4x + 6y - 3 = 0$, so the centre is $(2, -3)$ and $r^2 = 4 + 9 + 3 = 16$. Forgetting to divide is one of the most common errors in the topic.

**The same idea, seen geometrically.** Completing the square in $x$ translates the circle horizontally so that its centre lies on the $y$-axis; completing it in $y$ translates it vertically to the origin. What is left is $X^2 + Y^2 = r^2$ in the shifted coordinates $X = x - a$, $Y = y - b$. So completing the square is "finding the translation that puts the centre at the origin".

Pause and predict: what is the radius of $x^2 + y^2 + 10y = 0$? (Completing the square in $y$, $x^2 + (y + 5)^2 = 25$, so the radius is 5 and the centre is $(0, -5)$. The circle passes through the origin, because the constant term is zero: substitute $(0, 0)$ to see it.)

# Circle properties and their proofs
The specifications list three properties of circles that you must be able to use. They come from GCSE circle theorems, but at A level you should know why they are true, and you should be able to turn each into a coordinate calculation.

**Property 1: the angle in a semicircle is a right angle.** If $AB$ is a diameter and $P$ is any other point on the circle, then $\angle APB = 90^\circ$.

*Geometric proof.* Let $O$ be the centre. Then $OA = OP = OB = r$, so triangles $OAP$ and $OBP$ are isosceles. Call their base angles $\alpha$ (at $A$ and $P$) and $\beta$ (at $B$ and $P$). The angles of triangle $APB$ are $\alpha$, $\beta$ and $\alpha + \beta$, which add to $180^\circ$, so $2(\alpha + \beta) = 180^\circ$ and $\angle APB = \alpha + \beta = 90^\circ$.

*Coordinate proof.* This is the hardest idea in the lesson to prove algebraically, and the proof shows the power of coordinates, so it is set out step by step.

::: viz steps | Proving the angle in a semicircle is a right angle using gradients. Before revealing each step, predict what comes next; the key move is using the equation of the circle to replace $y^2$.
**Set up.** Take the circle $x^2 + y^2 = r^2$, the diameter from $A(-r, 0)$ to $B(r, 0)$, and any other point $P(x, y)$ on the circle, so $x \ne \pm r$ and $y \ne 0$.
--- step
**Find the two gradients.**
$$m_{AP} = \frac{y - 0}{x - (-r)} = \frac{y}{x + r}, \qquad m_{BP} = \frac{y}{x - r}.$$
--- step
**Multiply them.**
$$m_{AP} \times m_{BP} = \frac{y^2}{(x + r)(x - r)} = \frac{y^2}{x^2 - r^2}.$$
--- step
**Use the circle.** $P$ lies on the circle, so $y^2 = r^2 - x^2$. Therefore
$$m_{AP} \times m_{BP} = \frac{r^2 - x^2}{x^2 - r^2} = -1,$$
so $AP$ is perpendicular to $BP$ and $\angle APB = 90^\circ$. Placing the centre at the origin loses no generality, because translating and rotating do not change angles.
:::

*The converse.* If $\angle APB = 90^\circ$, then $P$ lies on the circle with diameter $AB$. (Reverse the last step: if the product of gradients is $-1$, then $y^2 = r^2 - x^2$.) This is the property you use most often in coordinate questions: **if a triangle has a right angle at $P$, its hypotenuse is a diameter of the circle through its three vertices**, so the centre is the midpoint of the hypotenuse. For the triangle with vertices $(0, 0)$, $(8, 0)$ and $(0, 6)$, the right angle is at the origin, so the circle through them has centre $(4, 3)$, the midpoint of the hypotenuse, and radius 5.

**Property 2: the perpendicular from the centre to a chord bisects the chord.** If $AB$ is a chord with centre $O$, and $M$ is the foot of the perpendicular from $O$ to $AB$, then $AM = MB$.

*Proof.* Triangles $OMA$ and $OMB$ each have a right angle at $M$, the hypotenuses $OA$ and $OB$ are both radii, and $OM$ is common. So they are congruent (RHS), and $AM = MB$.

*Converses that you will use.*

- The line from the centre to the midpoint of a chord is perpendicular to the chord. (Triangles $OMA$ and $OMB$ are congruent by SSS, so the angles at $M$ are equal, and they add to $180^\circ$.)
- **The perpendicular bisector of any chord passes through the centre.** Every point on it is equidistant from $A$ and $B$ (previous lesson), and the centre is equidistant from $A$ and $B$ because both are on the circle. This is the key to finding a circle through three points.

*Chord lengths.* Property 2 gives a right-angled triangle with hypotenuse $r$, one leg the distance $d$ from the centre to the chord, and the other leg half the chord. So
$$\text{chord length} = 2\sqrt{r^2 - d^2}.$$
For a circle of radius 13 and a chord at distance 5 from the centre, the chord is $2\sqrt{169 - 25} = 2 \times 12 = 24$.

::: viz svg | The perpendicular from the centre $O$ to the chord $AB$ meets it at its midpoint $M$. The two shaded triangles are congruent by RHS: right angles at $M$, equal hypotenuses $OA = OB = r$, and the common side $OM = d$. Use the picture to say why half the chord is $\sqrt{r^2 - d^2}$.
<svg viewBox="0 0 320 260" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="14">
  <circle cx="160" cy="130" r="110" fill="none" stroke="currentColor" stroke-width="2"/>
  <polygon points="160,130 72,196 160,196" fill="currentColor" fill-opacity="0.12" stroke="none"/>
  <polygon points="160,130 248,196 160,196" fill="currentColor" fill-opacity="0.22" stroke="none"/>
  <line x1="72" y1="196" x2="248" y2="196" stroke="currentColor" stroke-width="2.5"/>
  <line x1="160" y1="130" x2="72" y2="196" stroke="currentColor" stroke-width="1.5"/>
  <line x1="160" y1="130" x2="248" y2="196" stroke="currentColor" stroke-width="1.5"/>
  <line x1="160" y1="130" x2="160" y2="196" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/>
  <rect x="160" y="184" width="12" height="12" fill="none" stroke="currentColor"/>
  <circle cx="160" cy="130" r="3.5" fill="currentColor"/>
  <text x="150" y="122" fill="currentColor">O</text>
  <text x="56" y="214" fill="currentColor">A</text>
  <text x="252" y="214" fill="currentColor">B</text>
  <text x="155" y="216" fill="currentColor">M</text>
  <text x="104" y="156" fill="currentColor">r</text>
  <text x="208" y="156" fill="currentColor">r</text>
  <text x="166" y="168" fill="currentColor">d</text>
</svg>
:::

**Property 3: the tangent at a point is perpendicular to the radius at that point.** A **tangent** is a line that meets the circle at exactly one point, the point of contact.

*Proof by contradiction.* Let the tangent touch the circle at $P$, and suppose the radius $OP$ is not perpendicular to the tangent. Drop the perpendicular from $O$ to the tangent, meeting it at $F \ne P$. In the right-angled triangle $OFP$, the hypotenuse is $OP$, so $OF < OP = r$. So $F$ is inside the circle. Then the point $F'$ on the tangent on the other side of $F$ with $FF' = FP$ satisfies $OF' = OP = r$ (the triangles $OFP$ and $OFF'$ are congruent by SAS), so $F'$ is a second point of the circle on the tangent. That contradicts the tangent meeting the circle only once. So $OP$ is perpendicular to the tangent.

*Consequences.*

- The tangent at $P$ has gradient equal to the negative reciprocal of the gradient of the radius $OP$.
- The **normal** at $P$ (the line through $P$ perpendicular to the tangent) is the line through $P$ and the centre.
- A line is a tangent to the circle if and only if its perpendicular distance from the centre equals the radius.

Pause and predict: $AB$ is a diameter of a circle, with $A(-3, 1)$ and $B(5, 7)$. Without finding the circle's equation, how could you check whether $P(4, 0)$ lies on it? (Check whether $\angle APB = 90^\circ$: the gradients of $PA$ and $PB$ are $\tfrac{1}{-7} = -\tfrac17$ and $\tfrac{7}{1} = 7$, with product $-1$. So yes. A second check: the centre is $(1, 4)$, radius 5, and $P$ is at distance $\sqrt{9 + 16} = 5$.)

# Tangents and normals
**The tangent at a given point.** To find the tangent to a circle at a point $P$ on it:

1. find the centre $C$ (complete the square if necessary);
2. find the gradient of the radius $CP$;
3. take the negative reciprocal for the tangent's gradient;
4. use $y - y_1 = m(x - x_1)$ with the point $P$.

For the circle $(x - 3)^2 + (y + 2)^2 = 25$ and $P(6, 2)$: the radius has gradient $\tfrac{2 - (-2)}{6 - 3} = \tfrac43$, so the tangent has gradient $-\tfrac34$, and its equation is $y - 2 = -\tfrac34(x - 6)$, that is $3x + 4y - 26 = 0$. Always check first that $P$ really is on the circle ($9 + 16 = 25$).

If the radius is horizontal, the tangent is vertical, and conversely; handle these by inspection, as the gradient rule cannot be used.

**The normal at a point** is the line through $P$ and the centre, so its gradient is the gradient of the radius. At $P(6, 2)$ the normal is $y - 2 = \tfrac43(x - 6)$, that is $4x - 3y - 18 = 0$, and you can check it passes through the centre: $12 + 6 - 18 = 0$.

**A neat formula for circles centred at the origin.** For $x^2 + y^2 = r^2$, the tangent at $(x_1, y_1)$ is $x_1 x + y_1 y = r^2$. *Proof:* its gradient is $-\tfrac{x_1}{y_1}$, which is the negative reciprocal of the radius gradient $\tfrac{y_1}{x_1}$, and it passes through $(x_1, y_1)$ because $x_1^2 + y_1^2 = r^2$. It is not required, but it is a fast check: the tangent to $x^2 + y^2 = 25$ at $(3, 4)$ is $3x + 4y = 25$.

**Tangents from an external point.** From a point $T$ outside a circle there are exactly two tangents. If they touch the circle at $P$ and $Q$, then:

- $TP = TQ$, the **tangent length**, by symmetry (triangles $CPT$ and $CQT$ are congruent by RHS);
- the angle $CPT$ is $90^\circ$, so by Pythagoras
$$TP = \sqrt{CT^2 - r^2}.$$

For the circle $(x - 1)^2 + (y - 2)^2 = 10$ and $T(10, 5)$: $CT^2 = 81 + 9 = 90$, so $TP = \sqrt{90 - 10} = \sqrt{80} = 4\sqrt5$. The quadrilateral $CPTQ$ is a kite with two right angles, a configuration examiners love: its area is $2 \times \tfrac12 \times r \times TP = r \times TP$.

**Finding the tangents themselves** from an external point needs an unknown gradient and the tangency condition, which is the next section.

Pause and predict: the tangent to a circle at $P$ passes through the centre. True or false? (False: the *normal* passes through the centre. The tangent is at right angles to it, and touches the circle at $P$ only.)

# Where lines and circles meet
**Three possibilities.** A line can cross a circle at two points (a **secant**, cutting off a chord), touch it at one point (a **tangent**), or miss it. There are two ways to decide which, an algebraic one and a geometric one, and you should know both.

**Method 1: substitute and use the discriminant.** Substitute the line into the circle to get a quadratic in one variable. Its discriminant decides the number of intersections:

- $b^2 - 4ac > 0$: two distinct points, the line is a secant;
- $b^2 - 4ac = 0$: one repeated point, the line is a tangent;
- $b^2 - 4ac < 0$: no real points, the line misses the circle.

Example: does $y = x + 4$ meet $x^2 + y^2 = 8$? Substituting, $x^2 + (x + 4)^2 = 8$, so $2x^2 + 8x + 8 = 0$, that is $x^2 + 4x + 4 = 0$, with discriminant $16 - 16 = 0$. So the line is a tangent, touching at $x = -2$, $y = 2$. A repeated root is the algebraic signature of tangency: the two intersection points have merged into one.

**Method 2: compare the distance from the centre with the radius.** Let $d$ be the perpendicular distance from the centre to the line. Then the line is a secant if $d < r$, a tangent if $d = r$, and misses if $d > r$. At A level you find $d$ by the foot-of-perpendicular method (or quote $\tfrac{|ax_0 + by_0 + c|}{\sqrt{a^2 + b^2}}$ as a check). In the example above, the line $y = x + 4$, written as $x - y + 4 = 0$, is at distance $\tfrac{|0 - 0 + 4|}{\sqrt2} = 2\sqrt2$ from the origin, which equals the radius $\sqrt8$. Same conclusion.

The two methods are the same idea seen two ways: algebraically, the number of real roots; geometrically, how far the line is from the centre compared with the radius.

**Finding the points and the chord.** For the circle $(x - 2)^2 + (y - 3)^2 = 25$ and the line $y = 2x - 6$: substituting, $(x - 2)^2 + (2x - 9)^2 = 25$, so $5x^2 - 40x + 60 = 0$, that is $x^2 - 8x + 12 = 0$, giving $x = 2$ or $x = 6$. The points are $(2, -2)$ and $(6, 6)$, and the chord has length $\sqrt{16 + 64} = 4\sqrt5$. As a check with the chord formula: the distance from $(2, 3)$ to $2x - y - 6 = 0$ is $\tfrac{|4 - 3 - 6|}{\sqrt5} = \sqrt5$, and $2\sqrt{25 - 5} = 2\sqrt{20} = 4\sqrt5$.

**Lines with an unknown constant.** The most common exam question of all: "find the values of $k$ for which the line is a tangent", or "for which the line meets the circle at two distinct points". Substitute, collect into $Ax^2 + Bx + C = 0$ where $A$, $B$, $C$ involve $k$, and set up the discriminant condition. The tangency condition gives an equation in $k$; the secant and miss conditions give quadratic inequalities in $k$, solved with a sketch.

::: viz plot x=-2.1:12 y=-4:4 | The circle $(x - 5)^2 + y^2 = 9$ and the line $y = kx$ through the origin, drawn with equal scales. Drag k slowly from 0 upwards. The line cuts the circle twice until $k = 0.75$, where it just touches, and then misses. The same happens at $k = -0.75$ on the other side. Worked example 4 proves these values with the discriminant; notice that the two tangents are mirror images in the $x$-axis.
y = sqrt(9 - (x - 5)^2)
y = -sqrt(9 - (x - 5)^2)
y = k*x
param k = 0.3 [-1.5, 1.5]
:::

::: viz numberline from=-2 to=2 int=no x=0 | Here x stands for the gradient k of the line $y = kx$ in the previous picture. Condition A is "the discriminant $100 - 64(1 + k^2)$ is positive", which means the line cuts the circle twice; condition B is the answer $-0.75 < k < 0.75$. Drag k across the line and check that A and B switch on and off at exactly the same places. At the endpoints the discriminant is zero: the line is a tangent, so they are excluded from "two distinct points".
A: 100 - 64*(1 + x^2) > 0
B: -0.75 < x and x < 0.75
:::

**Two circles.** Two circles with centres $C_1$, $C_2$, radii $r_1$, $r_2$, and centre distance $d = C_1C_2$:

- **separate**, outside each other: $d > r_1 + r_2$;
- **touch externally**: $d = r_1 + r_2$;
- **intersect at two points**: $|r_1 - r_2| < d < r_1 + r_2$;
- **touch internally**: $d = |r_1 - r_2|$ (with $r_1 \ne r_2$);
- **one inside the other**, not touching: $d < |r_1 - r_2|$.

To find the intersection points, subtract one equation from the other: the $x^2$ and $y^2$ terms cancel, leaving the equation of a straight line, the **common chord** (the line through both intersection points). For $x^2 + y^2 = 25$ and $(x - 6)^2 + y^2 = 13$, subtracting gives $x^2 - (x - 6)^2 = 12$, that is $12x - 36 = 12$, so $x = 4$, and then $y^2 = 9$, giving the points $(4, 3)$ and $(4, -3)$. Here $d = 6$, $r_1 = 5$, $r_2 = \sqrt{13} \approx 3.61$, and $5 - 3.61 < 6 < 5 + 3.61$, consistent with two intersections.

::: viz plot x=-9:9 y=-5.1:5.1 | The circles $x^2 + y^2 = 9$ (radius 3) and $(x - d)^2 + y^2 = 4$ (radius 2), with equal scales. Drag d from 0 to 7. Watch the small circle sit inside the large one, touch it internally at $d = 1$, cross it for $1 < d < 5$, touch it externally at $d = 5$, then separate. Check each change against the conditions $d = |r_1 - r_2|$ and $d = r_1 + r_2$.
y = sqrt(9 - x^2)
y = -sqrt(9 - x^2)
y = sqrt(4 - (x - d)^2)
y = -sqrt(4 - (x - d)^2)
param d = 3 [0, 7]
:::

Pause and predict: the line $y = x + c$ is a tangent to $x^2 + y^2 = 18$. Find the possible values of $c$ by either method. (Distance from the origin to $x - y + c = 0$ is $\tfrac{|c|}{\sqrt2}$; setting it equal to $\sqrt{18} = 3\sqrt2$ gives $|c| = 6$, so $c = \pm 6$.)

# Circles through given points
Three non-collinear points determine exactly one circle, the **circumcircle** of the triangle they form. There are three methods, and choosing well saves a lot of algebra.

**Method 1: perpendicular bisectors.** The centre is equidistant from all three points, so it lies on the perpendicular bisector of each side (property 2). Find two perpendicular bisectors and intersect them; the radius is the distance from the centre to any of the points. This is the method most mark schemes expect.

For $A(7, 5)$, $B(-1, 5)$, $C(6, -2)$: $AB$ is horizontal, so its perpendicular bisector is the vertical line through its midpoint, $x = 3$. For $BC$: midpoint $\left(\tfrac52, \tfrac32\right)$, gradient $\tfrac{-7}{7} = -1$, so the perpendicular bisector has gradient 1: $y - \tfrac32 = x - \tfrac52$, that is $y = x - 1$. Intersecting with $x = 3$ gives the centre $(3, 2)$. The radius squared is $(7 - 3)^2 + (5 - 2)^2 = 25$, so the circle is $(x - 3)^2 + (y - 2)^2 = 25$. Check $C$: $9 + 16 = 25$.

**Method 2: look for a right angle first.** If two sides of the triangle are perpendicular, the third side is a diameter (property 1) and the centre is its midpoint: no simultaneous equations needed. Always compute the three side gradients before starting Method 1.

**Method 3: substitute into the general form.** Put each point into $x^2 + y^2 + 2gx + 2fy + c = 0$ to get three linear equations in $g$, $f$ and $c$, and solve them. This always works and suits a calculator's simultaneous equation solver, but it gives less insight and more room for arithmetic slips.

**Other constraints.** Circles are often fixed by other conditions. Translate each into an equation:

- "the centre lies on the line $y = 2x$": the centre is $(a, 2a)$;
- "the circle touches the $x$-axis": the radius is $|b|$;
- "the circle passes through $P$": substitute $P$;
- "the line $l$ is a tangent at $P$": the centre lies on the normal at $P$.

Pause and predict: the triangle $P(5, 5)$, $Q(-2, 4)$, $R(-1, -3)$. Which method would you choose, and why? (Check gradients: $PQ$ has gradient $\tfrac{1}{7}$ and $QR$ has gradient $-7$, product $-1$. So there is a right angle at $Q$, $PR$ is a diameter, and the centre is its midpoint $(2, 1)$. Method 2 wins. Question ci-27 uses this triangle.)

# How circles are examined
Circle questions are usually multi-part and build on each other, so an early error costs marks later. Here is a method for each common demand.

**"Find the centre and radius."** (3 marks.) Group the terms, complete the square on $x$ and on $y$, and write the centre-radius form. Divide first if the $x^2$ and $y^2$ coefficients are not 1. Give the radius exactly ($\sqrt{10}$, not $3.16$).

**"Show that the point $P$ lies on the circle."** (1 or 2 marks.) Substitute and show the equation holds, then write "so $P$ lies on the circle".

**"Find the equation of the tangent at $P$."** (4 marks.) Gradient of radius (M1), negative reciprocal (M1), equation through $P$ (M1), answer in the form required (A1).

**"Find the coordinates of the points where the line meets the circle."** (5 marks.) Substitute the line into the circle (M1), simplify to a three-term quadratic (A1), solve (M1), find both $x$ and both $y$ values (A1 A1).

**"Find the values of $k$ for which the line is a tangent / meets the circle at two distinct points / does not meet the circle."** (5 to 7 marks.) Substitute (M1), form the quadratic in $x$ with coefficients in $k$ (A1), use the right discriminant condition, $= 0$, $> 0$ or $< 0$ (M1), solve the resulting equation or inequality, with a sketch of the quadratic in $k$ for inequalities (M1 A1). State the final answer clearly as a set of values.

**"Show that the line is a tangent."** Substitute and show the discriminant is zero (or that the quadratic is a perfect square), then state: "the discriminant is zero, so there is exactly one point of intersection, so the line is a tangent". Alternatively show the distance from the centre equals the radius, but only if you find that distance by a valid method.

**"Find the equation of the circle through $A$, $B$ and $C$."** Look for a right angle (diameter) first; otherwise intersect two perpendicular bisectors.

**Areas and lengths in circle diagrams.** Expect right angles between tangents and radii, isosceles triangles from two radii, and kites from two tangents. Use $\text{chord} = 2\sqrt{r^2 - d^2}$ and $\text{tangent length} = \sqrt{CT^2 - r^2}$.

**Use of technology.** A graphing calculator or graphing software can show the picture and check intersection points, but "show that" and "detailed reasoning" questions require the algebra written out.

Pause and predict: in a "find the values of $k$ for which the line meets the circle" question, which discriminant condition should you use? ("Meets" includes touching, so $b^2 - 4ac \ge 0$; "meets at two distinct points" is $> 0$; "is a tangent" is $= 0$; "does not meet" is $< 0$. Read the wording precisely.)

# Worked examples
::: example d1 | Centre, radius and a point on the circle
The circle $C$ has equation $x^2 + y^2 - 6x + 4y - 12 = 0$.
(a) Find the centre and radius of $C$.
(b) Show that the point $P(6, 2)$ lies on $C$.
--- solution
(a) Group and complete the square:
$$(x^2 - 6x) + (y^2 + 4y) = 12$$
$$(x - 3)^2 - 9 + (y + 2)^2 - 4 = 12$$
$$(x - 3)^2 + (y + 2)^2 = 25.$$
The centre is $(3, -2)$ and the radius is $\sqrt{25} = 5$.

(b) Substitute $x = 6$, $y = 2$ into the original equation:
$$36 + 4 - 36 + 8 - 12 = 0,$$
so $P$ lies on $C$. (Equivalently, $(6 - 3)^2 + (2 + 2)^2 = 9 + 16 = 25$.)

**Check.** The general result gives centre $(-g, -f) = (3, -2)$ and $r^2 = g^2 + f^2 - c = 9 + 4 + 12 = 25$.
:::

::: example d2 | Tangent and normal at a point
For the circle $(x - 3)^2 + (y + 2)^2 = 25$ and the point $P(6, 2)$ on it, find the equation of the tangent at $P$ in the form $ax + by + c = 0$, and the coordinates of the points where the tangent crosses the axes.
--- solution
The centre is $(3, -2)$. The gradient of the radius from the centre to $P$ is
$$\frac{2 - (-2)}{6 - 3} = \frac43.$$
The tangent is perpendicular to the radius, so its gradient is $-\tfrac34$. Through $P(6, 2)$:
$$y - 2 = -\tfrac34(x - 6) \;\Rightarrow\; 4y - 8 = -3x + 18 \;\Rightarrow\; 3x + 4y - 26 = 0.$$
On the $x$-axis, $3x = 26$, so the tangent crosses at $\left(\tfrac{26}{3}, 0\right)$. On the $y$-axis, $4y = 26$, so it crosses at $\left(0, \tfrac{13}{2}\right)$.

**Check.** The distance from the centre $(3, -2)$ to the tangent should be the radius: $\tfrac{|9 - 8 - 26|}{\sqrt{9 + 16}} = \tfrac{25}{5} = 5$. It is.
:::

::: example d2 | Where a line meets a circle, and the chord
The circle $x^2 + y^2 - 4x - 6y - 12 = 0$ and the line $y = 2x - 6$ meet at $A$ and $B$.
(a) Find the coordinates of $A$ and $B$.
(b) Find the exact length of the chord $AB$ and the distance from the centre to the chord.
--- solution
(a) Completing the square, the circle is $(x - 2)^2 + (y - 3)^2 = 25$: centre $(2, 3)$, radius 5. Substitute $y = 2x - 6$:
$$(x - 2)^2 + (2x - 9)^2 = 25$$
$$x^2 - 4x + 4 + 4x^2 - 36x + 81 = 25$$
$$5x^2 - 40x + 60 = 0 \;\Rightarrow\; x^2 - 8x + 12 = 0 \;\Rightarrow\; (x - 2)(x - 6) = 0.$$
So $x = 2$ or $x = 6$, giving $A(2, -2)$ and $B(6, 6)$.

(b) $AB = \sqrt{(6 - 2)^2 + (6 + 2)^2} = \sqrt{80} = 4\sqrt5$.

The perpendicular from the centre bisects the chord, so with $d$ the distance from the centre to the chord,
$$d^2 + \left(2\sqrt5\right)^2 = 5^2 \;\Rightarrow\; d^2 = 25 - 20 = 5 \;\Rightarrow\; d = \sqrt5.$$
**Check.** The midpoint of $AB$ is $(4, 2)$, and its distance from the centre is $\sqrt{4 + 1} = \sqrt5$. Also the gradient from the centre to the midpoint is $-\tfrac12$, perpendicular to the chord's gradient 2, as property 2 says.
:::

::: example d3 | Tangents through the origin
The line $y = kx$ meets the circle $(x - 5)^2 + y^2 = 9$.
(a) Show that the $x$-coordinates of the points of intersection satisfy $(1 + k^2)x^2 - 10x + 16 = 0$.
(b) Find the values of $k$ for which $y = kx$ is a tangent to the circle.
(c) Find the set of values of $k$ for which the line meets the circle at two distinct points.
(d) Find the length of each tangent from the origin to its point of contact.
--- solution
(a) Substitute $y = kx$:
$$(x - 5)^2 + k^2x^2 = 9 \;\Rightarrow\; x^2 - 10x + 25 + k^2x^2 - 9 = 0 \;\Rightarrow\; (1 + k^2)x^2 - 10x + 16 = 0.$$

(b) For a tangent the quadratic has a repeated root, so the discriminant is zero:
$$(-10)^2 - 4(1 + k^2)(16) = 0 \;\Rightarrow\; 100 - 64 - 64k^2 = 0 \;\Rightarrow\; k^2 = \tfrac{36}{64}.$$
So $k = \tfrac34$ or $k = -\tfrac34$.

(c) Two distinct points need a positive discriminant: $36 - 64k^2 > 0$, so $k^2 < \tfrac{9}{16}$, giving
$$-\tfrac34 < k < \tfrac34.$$

(d) The centre is $C(5, 0)$, so $OC = 5$, and the radius is 3. The tangent is perpendicular to the radius at the point of contact $P$, so triangle $OPC$ is right-angled at $P$:
$$OP = \sqrt{OC^2 - r^2} = \sqrt{25 - 9} = 4.$$
**Check.** With $k = \tfrac34$ the quadratic is $\tfrac{25}{16}x^2 - 10x + 16 = 0$, that is $25x^2 - 160x + 256 = (5x - 16)^2 = 0$, so $x = \tfrac{16}{5}$ and $y = \tfrac{12}{5}$. Then $OP = \sqrt{\tfrac{256 + 144}{25}} = \sqrt{16} = 4$. Both methods agree.
:::

::: example d3 | The circle through three points
Find the equation of the circle through $A(7, 5)$, $B(-1, 5)$ and $C(6, -2)$, and show that the line $y = 7$ is a tangent to it.
--- solution
First look for a right angle. The gradients are $AB$: $0$; $BC$: $\tfrac{-7}{7} = -1$; $AC$: $\tfrac{-7}{-1} = 7$. No product is $-1$ (and $AB$ is horizontal but no side is vertical), so there is no right angle; use perpendicular bisectors.

$AB$ is horizontal with midpoint $(3, 5)$, so its perpendicular bisector is $x = 3$.

$BC$ has midpoint $\left(\tfrac52, \tfrac32\right)$ and gradient $-1$, so its perpendicular bisector has gradient $1$:
$$y - \tfrac32 = x - \tfrac52 \;\Rightarrow\; y = x - 1.$$
These meet where $x = 3$, $y = 2$: the centre is $(3, 2)$. The radius squared is $(7 - 3)^2 + (5 - 2)^2 = 25$. So the circle is
$$(x - 3)^2 + (y - 2)^2 = 25.$$
**Check.** $B$: $16 + 9 = 25$. $C$: $9 + 16 = 25$.

**Tangent.** Substitute $y = 7$: $(x - 3)^2 + 25 = 25$, so $(x - 3)^2 = 0$, a repeated root $x = 3$. The line meets the circle at exactly one point, $(3, 7)$, so it is a tangent. (Geometrically: the top of the circle is at $y = 2 + 5 = 7$.)
:::

::: stretch | Apollonius' circle
The points $A(0, 0)$ and $B(3, 0)$ are fixed. The point $P(x, y)$ moves so that $PA = 2PB$.
(a) Show that $P$ lies on a circle, and find its centre and radius.
(b) Find the two points of the circle on the $x$-axis and explain how they divide $AB$.
(c) More generally, with $A(0, 0)$, $B(d, 0)$ and $PA = \lambda PB$ for a constant $\lambda > 0$, $\lambda \ne 1$, find the centre and radius. What happens when $\lambda = 1$?
--- solution
(a) Square both sides of $PA = 2PB$ (both are non-negative, so nothing is gained or lost):
$$x^2 + y^2 = 4\left[(x - 3)^2 + y^2\right] = 4x^2 - 24x + 36 + 4y^2.$$
So $3x^2 + 3y^2 - 24x + 36 = 0$, that is $x^2 + y^2 - 8x + 12 = 0$, and completing the square gives
$$(x - 4)^2 + y^2 = 4.$$
This is a circle with centre $(4, 0)$ and radius 2.

(b) On the $x$-axis, $(x - 4)^2 = 4$, so $x = 2$ or $x = 6$. At $(2, 0)$: $PA = 2$ and $PB = 1$. At $(6, 0)$: $PA = 6$ and $PB = 3$. So $(2, 0)$ divides $AB$ internally in the ratio $2 : 1$ and $(6, 0)$ divides it externally in the ratio $2 : 1$; these two points are the ends of a diameter.

(c) Squaring $PA = \lambda PB$: $x^2 + y^2 = \lambda^2\left[(x - d)^2 + y^2\right]$, so
$$(\lambda^2 - 1)(x^2 + y^2) - 2\lambda^2 d x + \lambda^2 d^2 = 0.$$
Since $\lambda \ne 1$ we may divide by $\lambda^2 - 1$:
$$x^2 + y^2 - \frac{2\lambda^2 d}{\lambda^2 - 1}x + \frac{\lambda^2 d^2}{\lambda^2 - 1} = 0.$$
The centre is $\left(\dfrac{\lambda^2 d}{\lambda^2 - 1}, 0\right)$, and
$$r^2 = \frac{\lambda^4 d^2}{(\lambda^2 - 1)^2} - \frac{\lambda^2 d^2}{\lambda^2 - 1} = \frac{\lambda^4 d^2 - \lambda^2 d^2(\lambda^2 - 1)}{(\lambda^2 - 1)^2} = \frac{\lambda^2 d^2}{(\lambda^2 - 1)^2},$$
so $r = \dfrac{\lambda d}{|\lambda^2 - 1|}$. With $\lambda = 2$, $d = 3$ this gives centre $(4, 0)$ and radius 2, agreeing with (a).

When $\lambda = 1$ the $x^2$ and $y^2$ terms cancel and the equation becomes linear: $-2dx + d^2 = 0$, that is $x = \tfrac d2$, the perpendicular bisector of $AB$. So the perpendicular bisector is the "circle" you get in the limit as $\lambda \to 1$, whose radius has grown without bound. In Further Mathematics the same locus appears as $|z| = \lambda|z - d|$ in the complex plane.
:::

# Common mistakes
- **Wrong signs for the centre.** $(x + 2)^2 + (y - 5)^2 = 49$ has centre $(-2, 5)$, not $(2, -5)$.
- **Forgetting to square-root for the radius.** The right-hand side is $r^2$; a right-hand side of 20 means $r = 2\sqrt5$, not 20 and not 10.
- **Completing the square with the constant on the wrong side.** Keep track: $(x - 3)^2 - 9 + (y + 2)^2 - 4 - 12 = 0$ gives $r^2 = 25$, not $-1$ or $1$.
- **Not dividing by the common coefficient** when the $x^2$ and $y^2$ terms have coefficient 2 or 3.
- **Using the gradient of the radius as the tangent's gradient.** The tangent is perpendicular to the radius; the normal is along it.
- **Not checking the point is on the circle** before finding a tangent at it.
- **Mis-expanding after substitution**, such as $(2x - 9)^2 = 4x^2 - 81$. Expand every square in full.
- **Using $> 0$ when the question says "meets"**, or $\ge 0$ when it says "two distinct points". Read the condition exactly.
- **Losing the factor 4 or a sign in the discriminant** when the coefficients contain $k$. Write $a$, $b$ and $c$ out separately before substituting.
- **Assuming a line through the centre is a tangent.** A line through the centre is a diameter line, cutting the circle twice.

# Exam technique
- **Sketch the circle** with its centre and radius marked before answering anything else; it shows which tangent, chord or point is meant and catches sign errors.
- **Write the centre-radius form clearly** as a separate line, because later parts depend on it and the examiner awards marks for it.
- **For tangents, write the three ingredients**: gradient of the radius, perpendicular gradient, equation through the point.
- **For intersections, show the substitution, the simplified quadratic and its factorisation or formula**, then pair each $x$ with its $y$ from the line.
- **For "find $k$" questions, state the discriminant condition in words**, for example "for a tangent, $b^2 - 4ac = 0$", before substituting.
- **For "show that the line is a tangent"**, end with the conclusion: "repeated root, so exactly one point of contact, so the line is a tangent".
- **Look for right angles in triangles** before finding a circumcircle the long way.
- **Keep answers exact**: radii such as $\sqrt{10}$ and lengths such as $4\sqrt5$ should not be rounded unless asked.

# Board notes
- **AQA 7357 (C2).** "Understand and use the coordinate geometry of the circle including using the equation of a circle in the form $(x - a)^2 + (y - b)^2 = r^2$; completing the square to find the centre and radius of a circle; use of the following properties: the angle in a semicircle is a right angle; the perpendicular from the centre to a chord bisects the chord; the radius of a circle at a given point on its circumference is perpendicular to the tangent to the circle at that point." AS content; circle questions are usually multi-part on Papers 1 and 2.
- **Edexcel 9MA0 (Topic 3.2).** The same equation, completing the square, and the same three circle properties. Edexcel commonly sets the circle in the form $x^2 + y^2 + 2fx + 2gy + c = 0$, asks for the circumcircle of a triangle, and sets "find the range of values of $k$" tangency questions.
- **OCR H240 (section 1.03).** The same content: the centre-radius equation, completing the square, and the same circle properties used in coordinate problems. OCR questions often combine a circle with a triangle or with tangents from an external point, and reward clear geometric reasoning.
- **All boards.** The perpendicular distance formula is not required, so tangency is shown with the discriminant or with a perpendicular and an intersection; quote the formula only as a check. Implicit differentiation of a circle is A-level (second year) calculus, not part of this topic. The TMUA tests the same content in multiple choice, where the distance-from-centre method and the angle-in-a-semicircle shortcut save time.

# Connections
- **Straight lines** (previous lesson): perpendicular gradients, midpoints and perpendicular bisectors are used in every circle question.
- **Quadratics and the discriminant**: line and circle intersections reduce to a quadratic, and tangency is a repeated root.
- **Parametric equations** (next lesson): the circle $(x - a)^2 + (y - b)^2 = r^2$ is $x = a + r\cos t$, $y = b + r\sin t$.
- **Trigonometry**: the unit circle defines $\sin$ and $\cos$, and $\sin^2\theta + \cos^2\theta = 1$ is its equation.
- **Implicit differentiation**: differentiating $x^2 + y^2 = r^2$ gives $\tfrac{dy}{dx} = -\tfrac xy$, the negative reciprocal of the radius gradient, confirming property 3.
- **Complex numbers (Further Mathematics)**: $|z - z_0| = r$ is a circle in the Argand diagram, and $|z - a| = \lambda|z - b|$ is Apollonius' circle.

# Summary
- A circle with centre $(a, b)$ and radius $r$ is $(x - a)^2 + (y - b)^2 = r^2$, from the distance formula.
- The expanded form $x^2 + y^2 + 2gx + 2fy + c = 0$ has centre $(-g, -f)$ and radius $\sqrt{g^2 + f^2 - c}$, and is a real circle only if $g^2 + f^2 - c > 0$. Complete the square to find them; divide first if the squared terms have a coefficient other than 1.
- A point is inside, on or outside according as its squared distance from the centre is less than, equal to or greater than $r^2$.
- Angle in a semicircle is $90^\circ$ (so a right-angled triangle's hypotenuse is a diameter); the perpendicular from the centre bisects a chord (so perpendicular bisectors of chords pass through the centre, and chord $= 2\sqrt{r^2 - d^2}$); the tangent is perpendicular to the radius.
- Tangent at $P$: negative reciprocal of the radius gradient, through $P$. Tangent length from $T$: $\sqrt{CT^2 - r^2}$.
- A line meets a circle twice, once or never according as the discriminant of the substituted quadratic is positive, zero or negative, or equivalently as the distance from the centre is less than, equal to or greater than $r$.
- Two circles: compare the centre distance with $r_1 + r_2$ and $|r_1 - r_2|$; subtract equations to get the common chord.
- The circle through three points: look for a right angle; otherwise intersect two perpendicular bisectors.

# Sources
- AQA, A-level Mathematics specification 7357 (and AS 7356), Section 3.4 C: Coordinate geometry in the $(x, y)$ plane, statement C2. https://www.aqa.org.uk/subjects/mathematics/as-level/mathematics-7356/specification/subject-content/c-coordinate-geometry-in-the-x-y-plane
- Pearson Edexcel, A-level Mathematics specification 9MA0, Topic 3: Coordinate geometry in the $(x, y)$ plane, 3.2.
- OCR, A-level Mathematics A specification H240, section 1.03: Coordinate geometry in the $(x, y)$ plane.
- STEP Support Programme, "A Level Support: Coordinate Geometry", section on the equation of a circle and the tangent example. https://maths.org/step/sites/maths.org.step/files/Alevel_support_CoordGeo.pdf
- TLMaths, A-level Maths, Year 1 Pure section C (Coordinate geometry): circles videos, including circle properties and tangents.
- Maths Genie, A Level Maths (Edexcel 9MA0) videos: equation of a circle, tangents, and circle and line intersections.
- Underground Mathematics, circle and coordinate geometry resources, for problems on circles through points and tangency.

# Retrieval
Q: What are the centre and radius of $(x - a)^2 + (y - b)^2 = r^2$?
A: Centre $(a, b)$, radius $r$ (the right-hand side is $r^2$).
Q: What are the centre and radius of $x^2 + y^2 + 2gx + 2fy + c = 0$?
A: Centre $(-g, -f)$, radius $\sqrt{g^2 + f^2 - c}$, provided $g^2 + f^2 - c > 0$.
Q: What three conditions must a second-degree equation satisfy to be a circle?
A: Equal non-zero coefficients of $x^2$ and $y^2$, no $xy$ term, and a positive value of $g^2 + f^2 - c$ after dividing through.
Q: State the three circle properties in the A-level specifications.
A: The angle in a semicircle is a right angle; the perpendicular from the centre to a chord bisects the chord; the tangent is perpendicular to the radius at the point of contact.
Q: How do you find the centre of the circle through three points?
A: Intersect the perpendicular bisectors of two of the chords; if the triangle has a right angle, the centre is the midpoint of the hypotenuse.
Q: What is the length of a chord at distance $d$ from the centre of a circle of radius $r$?
A: $2\sqrt{r^2 - d^2}$.
Q: What is the length of a tangent from an external point $T$?
A: $\sqrt{CT^2 - r^2}$, where $C$ is the centre, by Pythagoras with the right angle at the point of contact.
Q: Which discriminant condition means "the line is a tangent to the circle"?
A: $b^2 - 4ac = 0$ for the quadratic obtained by substituting the line into the circle (a repeated root).
Q: When do two circles touch externally, and when internally?
A: Externally when the distance between centres is $r_1 + r_2$; internally when it is $|r_1 - r_2|$.
Q: What do you get when you subtract the equations of two intersecting circles?
A: The equation of the straight line through both intersection points (the common chord).

# Questions
::: q mcq d1 id=ci-01 sec=1 kind=detail
Which of these circle properties is NOT one of the three listed in the AQA, Edexcel and OCR A-level Mathematics specifications for this topic?
- [x] Angles in the same segment are equal.
- [ ] The angle in a semicircle is a right angle.
- [ ] The perpendicular from the centre to a chord bisects the chord.
- [ ] The radius at a point is perpendicular to the tangent at that point.
--- explanation
The specifications list exactly the semicircle, chord-bisector and tangent-radius properties. "Angles in the same segment are equal" is a true GCSE circle theorem, but it is not one of the three properties named for coordinate geometry at A level.
:::

::: q numeric d1 id=ci-02 sec=2 answer=7 tol=0
Find the radius of the circle $(x + 2)^2 + (y - 5)^2 = 49$.
--- explanation
The right-hand side is $r^2 = 49$, so $r = 7$. (The centre is $(-2, 5)$.)
:::

::: q mcq d1 id=ci-03 sec=2
Which is the equation of the circle with centre $(-1, 4)$ and radius 3?
- [x] $(x + 1)^2 + (y - 4)^2 = 9$
- [ ] $(x - 1)^2 + (y + 4)^2 = 9$
- [ ] $(x + 1)^2 + (y - 4)^2 = 3$
- [ ] $(x + 1)^2 - (y - 4)^2 = 9$
--- explanation
Centre $(a, b) = (-1, 4)$ gives $(x + 1)^2 + (y - 4)^2$, and $r^2 = 9$. The second option has centre $(1, -4)$, the sign error. The third uses $r$ instead of $r^2$. The fourth has a minus sign, which is not a circle at all.
:::

::: q mcq d1 id=ci-04 sec=2 kind=detail
Where is the point $(5, 1)$ relative to the circle $(x - 2)^2 + (y + 3)^2 = 20$?
- [x] Outside the circle
- [ ] Inside the circle
- [ ] On the circle
- [ ] At the centre
--- explanation
The squared distance from the centre $(2, -3)$ is $3^2 + 4^2 = 25$, which is greater than $r^2 = 20$, so the point is outside. A distance of 5 against a radius of $2\sqrt5 \approx 4.47$ confirms it.
:::

::: q mcq d1 id=ci-05 sec=3
What is the centre of the circle $x^2 + y^2 + 8x - 2y - 8 = 0$?
- [x] $(-4, 1)$
- [ ] $(4, -1)$
- [ ] $(8, -2)$
- [ ] $(-8, 2)$
--- explanation
Completing the square: $(x + 4)^2 - 16 + (y - 1)^2 - 1 - 8 = 0$, so the centre is $(-4, 1)$, minus half of each linear coefficient. $(4, -1)$ forgets the minus sign; $(8, -2)$ and $(-8, 2)$ forget to halve.
:::

::: q numeric d1 id=ci-06 sec=3 answer=5 tol=0
Find the radius of the circle $x^2 + y^2 + 8x - 2y - 8 = 0$.
--- explanation
$(x + 4)^2 + (y - 1)^2 = 16 + 1 + 8 = 25$, so the radius is 5.
:::

::: q mcq d2 id=ci-07 sec=3 kind=detail
What does the equation $x^2 + y^2 - 4x + 6y + 20 = 0$ represent?
- [x] No points at all, because completing the square gives a negative value for $r^2$
- [ ] A circle with centre $(2, -3)$ and radius $\sqrt{7}$
- [ ] A circle with centre $(-2, 3)$ and radius $\sqrt{33}$
- [ ] A single point, $(2, -3)$
--- explanation
$(x - 2)^2 + (y + 3)^2 = 4 + 9 - 20 = -7$. A sum of squares cannot be negative, so no point satisfies the equation. The second option takes the size of $-7$ as $r^2$. The third has the wrong signs and adds 20. A single point needs $g^2 + f^2 - c = 0$.
:::

::: q numeric d2 id=ci-08 sec=3 answer=-6 tol=0
The circle $x^2 + y^2 - 6x + 2y + k = 0$ has radius 4. Find $k$.
--- explanation
$(x - 3)^2 + (y + 1)^2 = 9 + 1 - k$. Setting this equal to $16$ gives $k = -6$.
:::

::: q mcq d2 id=ci-09 sec=3 kind=detail
Find the centre and radius of $2x^2 + 2y^2 - 8x + 12y - 6 = 0$.
- [x] Centre $(2, -3)$, radius 4
- [ ] Centre $(4, -6)$, radius $\sqrt{58}$
- [ ] Centre $(2, -3)$, radius $\sqrt{19}$
- [ ] Centre $(-2, 3)$, radius 4
--- explanation
Divide by 2 first: $x^2 + y^2 - 4x + 6y - 3 = 0$, so $(x - 2)^2 + (y + 3)^2 = 4 + 9 + 3 = 16$. Not dividing gives centre $(4, -6)$ and $r^2 = 16 + 36 + 6 = 58$. Using the undivided constant $-6$ with the divided centre gives $\sqrt{19}$. $(-2, 3)$ is a sign error.
:::

::: q mcq d2 id=ci-10 sec=4
The points $(1, 2)$ and $(7, 10)$ are the ends of a diameter of a circle. What is its equation?
- [x] $(x - 4)^2 + (y - 6)^2 = 25$
- [ ] $(x - 4)^2 + (y - 6)^2 = 100$
- [ ] $(x - 3)^2 + (y - 4)^2 = 25$
- [ ] $(x + 4)^2 + (y + 6)^2 = 25$
--- explanation
The centre is the midpoint $(4, 6)$ and the diameter is $\sqrt{36 + 64} = 10$, so $r = 5$ and $r^2 = 25$. Using the diameter as $r$ gives 100. $(3, 4)$ is half the change, not the midpoint. $(-4, -6)$ has the wrong signs.
:::

::: q mcq d2 id=ci-11 sec=4 kind=detail
A triangle $PQR$ has a right angle at $Q$. Which circle property tells you the centre of the circle through $P$, $Q$ and $R$ is the midpoint of $PR$?
- [x] The angle in a semicircle is a right angle (and its converse).
- [ ] The perpendicular from the centre to a chord bisects the chord.
- [ ] The tangent is perpendicular to the radius.
- [ ] Opposite angles of a cyclic quadrilateral add to $180^\circ$.
--- explanation
A right angle at $Q$ means $Q$ lies on the circle with diameter $PR$, the converse of the angle in a semicircle, so the centre is the midpoint of $PR$. The chord property locates the centre on a perpendicular bisector, but does not by itself pick out $PR$. The tangent property and cyclic quadrilaterals are not relevant here.
:::

::: q numeric d2 id=ci-12 sec=4 answer=24 tol=0
A circle has radius 13. A chord is at a perpendicular distance 5 from the centre. Find the length of the chord.
--- explanation
The perpendicular from the centre bisects the chord, so half the chord is $\sqrt{13^2 - 5^2} = 12$ and the chord is 24.
:::

::: q mcq d2 id=ci-13 sec=4 kind=detail
In the proof that the perpendicular from the centre $O$ to a chord $AB$ bisects the chord, which congruence condition is used for triangles $OMA$ and $OMB$?
- [x] RHS: right angle, equal hypotenuses $OA = OB$, common side $OM$
- [ ] SSS: all three sides known to be equal
- [ ] ASA: two angles and the included side
- [ ] AAA: all three angles equal
--- explanation
We know the right angles at $M$, the hypotenuses are radii and $OM$ is shared: that is RHS. SSS would need $AM = MB$, which is what we are proving. ASA is not available because only the right angle is known. AAA proves similarity, not congruence.
:::

::: q mcq d2 id=ci-14 sec=5
The point $(4, 2)$ lies on the circle $(x - 1)^2 + (y + 2)^2 = 25$. What is the equation of the tangent at $(4, 2)$?
- [x] $3x + 4y - 20 = 0$
- [ ] $4x - 3y - 10 = 0$
- [ ] $3x + 4y + 20 = 0$
- [ ] $4x + 3y - 22 = 0$
--- explanation
The radius from $(1, -2)$ to $(4, 2)$ has gradient $\tfrac43$, so the tangent has gradient $-\tfrac34$: $y - 2 = -\tfrac34(x - 4)$, so $3x + 4y - 20 = 0$. Check: $12 + 8 - 20 = 0$. $4x - 3y - 10 = 0$ is the normal (gradient $\tfrac43$). $3x + 4y + 20 = 0$ has the right gradient but misses the point. $4x + 3y - 22 = 0$ has gradient $-\tfrac43$, a negative but not a reciprocal.
:::

::: q numeric d2 id=ci-15 sec=5 answer=8.944 tol=0.01
Find the length of a tangent from the point $(10, 5)$ to the circle $(x - 1)^2 + (y - 2)^2 = 10$. Give your answer to 3 decimal places.
--- explanation
The squared distance from the centre $(1, 2)$ is $81 + 9 = 90$, so the tangent length is $\sqrt{90 - 10} = \sqrt{80} = 4\sqrt5 \approx 8.944$.
:::

::: q mcq d1 id=ci-16 sec=5 kind=detail
Which line always passes through the centre of a circle?
- [x] The normal to the circle at any point on it
- [ ] The tangent to the circle at any point on it
- [ ] Any chord of the circle
- [ ] The line joining the points of contact of two tangents from an external point
--- explanation
The normal at $P$ is perpendicular to the tangent, so it lies along the radius and passes through the centre. A tangent never passes through the centre. Only chords that are diameters do. The chord joining the points of contact passes through the centre only in the degenerate case, never for a point outside the circle.
:::

::: q mcq d2 id=ci-17 sec=6
How many points does the line $y = x + 4$ have in common with the circle $x^2 + y^2 = 8$?
- [x] Exactly one: the line is a tangent at $(-2, 2)$
- [ ] Two
- [ ] None
- [ ] Exactly one, at $(2, 6)$
--- explanation
Substituting, $2x^2 + 8x + 8 = 0$, so $x^2 + 4x + 4 = (x + 2)^2 = 0$. The discriminant is zero, so there is one point, $x = -2$, $y = 2$. $(2, 6)$ is on the line but not the circle ($4 + 36 \ne 8$).
:::

::: q numeric d2 id=ci-18 sec=6 answer=6 tol=0
The line $y = x + c$, where $c > 0$, is a tangent to the circle $x^2 + y^2 = 18$. Find $c$.
--- explanation
Substituting: $2x^2 + 2cx + c^2 - 18 = 0$. For a tangent, $4c^2 - 8(c^2 - 18) = 0$, so $144 - 4c^2 = 0$ and $c = \pm 6$. With $c > 0$, $c = 6$. Check by distance: $\tfrac{6}{\sqrt2} = 3\sqrt2 = \sqrt{18}$.
:::

::: q mcq d1 id=ci-19 sec=6 kind=detail
After substituting a line into the equation of a circle, you obtain a quadratic. Which condition means the line does not meet the circle?
- [x] The discriminant is negative.
- [ ] The discriminant is zero.
- [ ] The discriminant is positive.
- [ ] The constant term of the quadratic is negative.
--- explanation
A negative discriminant means no real roots, so no intersection. Zero means a tangent, and positive means two intersection points. The sign of the constant term alone does not decide it.
:::

::: q numeric d2 id=ci-20 sec=6 answer=8 tol=0
The line $y = 4$ cuts the circle $x^2 + y^2 - 4x - 2y - 20 = 0$ at two points. Find the distance between them.
--- explanation
The circle is $(x - 2)^2 + (y - 1)^2 = 25$. With $y = 4$: $(x - 2)^2 = 16$, so $x = -2$ or $x = 6$, and the distance is 8. Check: the line is at distance 3 from the centre, and $2\sqrt{25 - 9} = 8$.
:::

::: q mcq d2 id=ci-21 sec=7
Which is the equation of the circle through $(0, 0)$, $(8, 0)$ and $(0, 6)$?
- [x] $x^2 + y^2 - 8x - 6y = 0$
- [ ] $x^2 + y^2 + 8x + 6y = 0$
- [ ] $x^2 + y^2 - 8x - 6y = 25$
- [ ] $x^2 + y^2 - 4x - 3y = 0$
--- explanation
The right angle at the origin makes the hypotenuse from $(8, 0)$ to $(0, 6)$ a diameter, so the centre is $(4, 3)$ and $r = 5$: $(x - 4)^2 + (y - 3)^2 = 25$, which expands to $x^2 + y^2 - 8x - 6y = 0$. The second has centre $(-4, -3)$. The third does not pass through the origin. The fourth has centre $(2, 1.5)$, halving twice.
:::

::: q mcq d2 id=ci-22 sec=6 kind=detail
Two circles have radii 3 and 5. For which distance $d$ between their centres do they touch externally?
- [x] $d = 8$
- [ ] $d = 2$
- [ ] $d = 4$
- [ ] $d = 15$
--- explanation
External touching means $d = r_1 + r_2 = 8$. $d = 2 = |r_1 - r_2|$ is internal touching. $d = 4$ lies between 2 and 8, so the circles cross at two points. 15 is the product, which has no meaning here.
:::

::: q numeric d2 id=ci-23 sec=6 answer=4 tol=0
The circles $x^2 + y^2 = 25$ and $(x - 6)^2 + y^2 = 13$ meet at two points. Find their common $x$-coordinate.
--- explanation
Subtracting the equations: $x^2 - (x - 6)^2 = 12$, so $12x - 36 = 12$ and $x = 4$. The points are $(4, \pm 3)$.
:::

::: q mcq d1 id=ci-24 sec=8 kind=detail
A question says "Show that the line $l$ is a tangent to the circle $C$." Which ending to the solution earns the final mark?
- [x] "The discriminant is 0, so there is a repeated root, so $l$ meets $C$ at exactly one point and is a tangent."
- [ ] "The discriminant is 0."
- [ ] "Solving gives $x = 3$."
- [ ] "The line and circle intersect, so $l$ is a tangent."
--- explanation
A "show that" needs the reason and the conclusion stated. "The discriminant is 0" omits the conclusion. "$x = 3$" alone does not show it is the only intersection. Intersecting is not enough: a secant also intersects.
:::

::: q written d2 id=ci-25 sec=5 marks=6
The circle $C$ has equation $x^2 + y^2 + 4x - 10y + 19 = 0$.
(a) Find the centre and the exact radius of $C$.
(b) Show that $P(1, 6)$ lies on $C$.
(c) Find the equation of the tangent to $C$ at $P$, in the form $ax + by + c = 0$, and the point where it meets the $x$-axis.
--- markscheme
- M1 Completes the square on both $x$ and $y$: $(x + 2)^2 + (y - 5)^2 = 4 + 25 - 19$.
- A1 Centre $(-2, 5)$, radius $\sqrt{10}$.
- B1 Substitutes $P$ and shows the equation holds, with a conclusion.
- M1 Gradient of the radius $\tfrac{6 - 5}{1 + 2} = \tfrac13$ and uses the negative reciprocal $-3$.
- A1 $3x + y - 9 = 0$.
- B1 $(3, 0)$ (follow through from their tangent).
--- model
(a) $(x^2 + 4x) + (y^2 - 10y) = -19$, so $(x + 2)^2 - 4 + (y - 5)^2 - 25 = -19$, giving $(x + 2)^2 + (y - 5)^2 = 10$. The centre is $(-2, 5)$ and the radius is $\sqrt{10}$.

(b) $(1 + 2)^2 + (6 - 5)^2 = 9 + 1 = 10$, so $P$ lies on $C$.

(c) The radius to $P$ has gradient $\tfrac{6 - 5}{1 - (-2)} = \tfrac13$, so the tangent has gradient $-3$:
$$y - 6 = -3(x - 1) \;\Rightarrow\; 3x + y - 9 = 0.$$
On the $x$-axis $y = 0$, so $x = 3$: the point is $(3, 0)$.
--- explanation
Check the tangent by distance: from $(-2, 5)$ to $3x + y - 9 = 0$ is $\tfrac{|{-6} + 5 - 9|}{\sqrt{10}} = \tfrac{10}{\sqrt{10}} = \sqrt{10}$, the radius.
:::

::: q written d3 id=ci-26 sec=6 marks=7
The line $y = kx + 1$, where $k$ is a constant, and the circle $(x - 3)^2 + y^2 = 5$ are given.
(a) Show that the $x$-coordinates of any points of intersection satisfy $(1 + k^2)x^2 + (2k - 6)x + 5 = 0$.
(b) Find the set of values of $k$ for which the line meets the circle at two distinct points.
--- markscheme
- M1 Substitutes $y = kx + 1$ into the circle.
- A1 Expands and simplifies to the given quadratic, with no errors seen.
- M1 Uses $b^2 - 4ac > 0$ with $a = 1 + k^2$, $b = 2k - 6$, $c = 5$.
- A1 Simplifies to $-16k^2 - 24k + 16 > 0$, or $2k^2 + 3k - 2 < 0$.
- M1 Factorises: $(2k - 1)(k + 2) < 0$, and finds critical values $k = \tfrac12$ and $k = -2$.
- M1 Chooses the inside region for a positive-$k^2$ quadratic that is negative.
- A1 $-2 < k < \tfrac12$.
--- model
(a) $(x - 3)^2 + (kx + 1)^2 = 5$ gives $x^2 - 6x + 9 + k^2x^2 + 2kx + 1 - 5 = 0$, so
$$(1 + k^2)x^2 + (2k - 6)x + 5 = 0.$$
(b) Two distinct points need $b^2 - 4ac > 0$:
$$(2k - 6)^2 - 20(1 + k^2) > 0 \;\Rightarrow\; 4k^2 - 24k + 36 - 20 - 20k^2 > 0 \;\Rightarrow\; -16k^2 - 24k + 16 > 0.$$
Divide by $-8$, reversing the inequality: $2k^2 + 3k - 2 < 0$, that is $(2k - 1)(k + 2) < 0$. The critical values are $k = -2$ and $k = \tfrac12$, and the quadratic in $k$ is negative between them, so
$$-2 < k < \tfrac12.$$
--- explanation
Check with $k = 0$ (inside the range): the line $y = 1$ is at distance 1 from the centre $(3, 0)$, less than $\sqrt5$, so it cuts twice. With $k = 1$ (outside): the line $x - y + 1 = 0$ is at distance $\tfrac{4}{\sqrt2} = 2\sqrt2 > \sqrt5$, so it misses.
:::

::: q written d3 id=ci-27 sec=7 marks=6
The points $P(5, 5)$, $Q(-2, 4)$ and $R(-1, -3)$ are given.
(a) Show that angle $PQR$ is a right angle.
(b) Hence find the equation of the circle through $P$, $Q$ and $R$.
(c) Show that the point $(6, -2)$ also lies on this circle.
--- markscheme
- M1 Finds the gradients of $PQ$ and $QR$: $\tfrac17$ and $-7$.
- A1 Shows the product is $-1$ and concludes that angle $PQR = 90^\circ$.
- M1 Uses the angle in a semicircle: $PR$ is a diameter, so the centre is its midpoint.
- A1 Centre $(2, 1)$ and radius 5 (from $PR = 10$).
- A1 $(x - 2)^2 + (y - 1)^2 = 25$.
- B1 Substitutes $(6, -2)$: $16 + 9 = 25$, so it lies on the circle.
--- model
(a) The gradient of $PQ$ is $\tfrac{4 - 5}{-2 - 5} = \tfrac{-1}{-7} = \tfrac17$ and the gradient of $QR$ is $\tfrac{-3 - 4}{-1 + 2} = -7$. Their product is $-1$, so $PQ$ is perpendicular to $QR$ and angle $PQR = 90^\circ$.

(b) By the converse of the angle in a semicircle, $PR$ is a diameter. Its midpoint, the centre, is $\left(\tfrac{5 - 1}{2}, \tfrac{5 - 3}{2}\right) = (2, 1)$, and $PR = \sqrt{36 + 64} = 10$, so the radius is 5. The circle is
$$(x - 2)^2 + (y - 1)^2 = 25.$$
(c) $(6 - 2)^2 + (-2 - 1)^2 = 16 + 9 = 25$, so $(6, -2)$ lies on the circle.
--- explanation
The perpendicular bisector method gives the same centre: the bisectors of $PQ$ and $QR$ are $y = -7x + 15$ and $x - 7y + 5 = 0$, which meet at $(2, 1)$.
:::
