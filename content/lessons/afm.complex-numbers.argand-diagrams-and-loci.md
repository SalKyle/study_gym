---
id: afm.complex-numbers.argand-diagrams-and-loci
title: Argand diagrams and loci
version: 1
updated: 2026-12-27
minutes: 120
---
# Objectives
- Represent complex numbers as points and as vectors in the Argand diagram, and interpret addition, subtraction, the conjugate, $-z$ and multiplication by $i$ geometrically.
- Find the modulus and the principal argument of a complex number in any quadrant, and use $|z_1 - z_2|$ as the distance between two points.
- Prove and use $|zw| = |z||w|$ and $\left|\frac{z}{w}\right| = \frac{|z|}{|w|}$.
- Recognise, sketch and find the Cartesian equation of the three standard loci: the circle $|z - a| = r$, the perpendicular bisector $|z - a| = |z - b|$ and the half-line $\arg(z - a) = \theta$.
- Sketch and describe regions defined by inequalities, and find their intersections.
- Find the greatest and least values of $|z|$ and $\arg z$ for $z$ on a circle or in a disc.
- Handle the further loci $|z - a| = k|z - b|$ (a circle of Apollonius) and $\arg\left(\frac{z - a}{z - b}\right) = \theta$ (an arc), as set in Edexcel Further Pure 2.

# Prerequisites
- Arithmetic and conjugates (the previous lesson): $z = x + iy$, $z^*$, and $zz^* = x^2 + y^2$.
- Coordinate geometry of straight lines and circles: gradients, perpendicular lines, midpoints, $(x - a)^2 + (y - b)^2 = r^2$ and completing the square (A-level Mathematics).
- Radians, and the exact values of $\sin$, $\cos$ and $\tan$ at $\frac{\pi}{6}$, $\frac{\pi}{4}$, $\frac{\pi}{3}$.
- The angle in a semicircle and the "angles in the same segment" circle theorems (GCSE), for the further loci.

# Why draw complex numbers
In the previous lesson a complex number $x + iy$ was a pair of real numbers with rules for combining them. That is enough for algebra, but it hides most of what makes complex numbers useful. The breakthrough, made independently by the Norwegian surveyor Caspar Wessel (published 1799) and the Swiss bookkeeper Jean-Robert Argand (1806), and popularised by Gauss, was to draw $x + iy$ as the point $(x, y)$ in a plane. Suddenly every operation had a picture. Addition was adding vectors. Taking the conjugate was reflecting. Multiplying by $i$ was rotating through a right angle. Questions about complex numbers became questions about geometry, and questions about geometry could be solved with complex algebra.

This lesson builds that picture and then uses it for **loci**. A locus (plural loci) is the set of all points satisfying a condition. You met loci at GCSE: the points a fixed distance from a point form a circle; the points equidistant from two points form the perpendicular bisector. In the complex plane these same loci have short, exact descriptions, such as $|z - 2 - i| = 3$ and $|z| = |z - 4|$. Being able to move fluently between the condition, the picture and the Cartesian equation is the skill being tested.

**Where it is examined.** Argand diagrams and simple loci are compulsory in every A-level Further Mathematics specification (statements B4 and B7 of the Department for Education's subject content), so they appear in AQA 7367, Pearson Edexcel 9FM0 Core Pure and OCR H245 pure core. Typical questions ask you to sketch a locus or shade a region, find where two loci meet, or find the greatest or least value of $|z|$ or $\arg z$ on a locus. Edexcel's Further Pure 2 option adds harder loci and transformations of the plane. Beyond the exam, the complex plane is the natural home of signal processing, control engineering (stability is about where roots lie in the plane), and computer graphics, where multiplying by a complex number of modulus 1 is a rotation.

# The Argand diagram
**Definition.** The **Argand diagram** (or complex plane) represents $z = x + iy$ by the point with coordinates $(x, y)$. The horizontal axis is the **real axis** and the vertical axis is the **imaginary axis**. You may also think of $z$ as the position vector $\begin{pmatrix} x \\ y \end{pmatrix}$ from the origin.

Real numbers lie on the real axis, purely imaginary numbers on the imaginary axis. Label the axes "Re" and "Im" in a sketch, and mark points with their complex values (for example "$3 + 2i$") rather than coordinates.

**Addition is vector addition.** If $z_1 = a + ib$ and $z_2 = c + id$, then $z_1 + z_2 = (a + c) + i(b + d)$: you add the components, exactly as for vectors. So $z_1 + z_2$ is the fourth vertex of the parallelogram with vertices $0$, $z_1$ and $z_2$.

**Subtraction gives the vector between two points.** $z_1 - z_2$ is the vector that takes you **from $z_2$ to $z_1$**, because $z_2 + (z_1 - z_2) = z_1$. This one fact is the key to every locus in this lesson: $|z_1 - z_2|$ will be the **distance** between the points $z_1$ and $z_2$, and $\arg(z_1 - z_2)$ will be the **direction** from $z_2$ to $z_1$.

**The conjugate is a reflection.** $z^* = x - iy$ is the point $(x, -y)$: the reflection of $z$ in the real axis.

**The negative is a half-turn.** $-z = -x - iy$ is the point $(-x, -y)$: the rotation of $z$ by $\pi$ about the origin, or equivalently the reflection through the origin.

**Multiplying by $i$ is a quarter-turn.** $iz = i(x + iy) = -y + ix$, the point $(-y, x)$. That is the rotation of $(x, y)$ by $\frac{\pi}{2}$ anticlockwise about the origin. Multiplying by $i$ twice rotates by $\pi$, which gives $-z$: the geometric meaning of $i^2 = -1$.

::: viz svg | The point $z = 3 + 2i$ and three relatives. Notice that $z^*$ is the mirror image in the real axis, $-z$ is the half-turn about $0$, and $iz = -2 + 3i$ is $z$ turned a quarter-turn anticlockwise: the dashed segments from $0$ to $z$ and from $0$ to $iz$ are perpendicular and of equal length.
<svg viewBox="0 0 320 300" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="13">
<g stroke="currentColor" fill="none" opacity="0.35">
<line x1="40" y1="150" x2="300" y2="150"/><line x1="160" y1="20" x2="160" y2="290"/>
</g>
<g stroke="currentColor" stroke-width="1.5">
<line x1="20" y1="150" x2="305" y2="150"/><line x1="160" y1="290" x2="160" y2="12"/>
</g>
<text x="292" y="168" fill="currentColor">Re</text><text x="166" y="22" fill="currentColor">Im</text>
<g stroke="currentColor" stroke-dasharray="5 4" stroke-width="1.5">
<line x1="160" y1="150" x2="280" y2="70"/><line x1="160" y1="150" x2="80" y2="30"/>
<line x1="160" y1="150" x2="40" y2="230"/><line x1="280" y1="70" x2="280" y2="230"/>
</g>
<g fill="currentColor">
<circle cx="280" cy="70" r="5"/><circle cx="280" cy="230" r="5"/><circle cx="40" cy="230" r="5"/><circle cx="80" cy="30" r="5"/>
<text x="250" y="60">z = 3 + 2i</text><text x="236" y="252">z* = 3 − 2i</text><text x="30" y="255">−z</text><text x="90" y="34">iz = −2 + 3i</text>
<text x="164" y="166">0</text>
</g>
</svg>
:::

**Pause and predict.** Where is $-iz$ for $z = 3 + 2i$, and what single transformation takes $z$ to $-iz$? (Answer: $-iz = -i(3 + 2i) = 2 - 3i$. Multiplying by $-i$ is a rotation by $\frac{\pi}{2}$ clockwise, the same as three quarter-turns anticlockwise, since $-i = i^3$.)

# Modulus and argument
Every non-zero point in the plane has a distance from the origin and a direction. These are the modulus and the argument. The next lesson builds the modulus-argument form $z = r(\cos\theta + i\sin\theta)$ on them; here we need them to describe loci.

**Definition.** The **modulus** of $z = x + iy$ is its distance from the origin:
$$|z| = \sqrt{x^2 + y^2}.$$
By the previous lesson, $|z|^2 = x^2 + y^2 = zz^*$. The modulus is always real and non-negative, and $|z| = 0$ only for $z = 0$. For a real number, $|z|$ is the usual absolute value, so the notation is consistent. For example, $|3 - 4i| = \sqrt{9 + 16} = 5$ and $|-12i| = 12$.

**Distance between two points.** If $z_1 = a + ib$ and $z_2 = c + id$, then $z_1 - z_2 = (a - c) + i(b - d)$ and
$$|z_1 - z_2| = \sqrt{(a - c)^2 + (b - d)^2},$$
which is exactly the distance between the points $(a, b)$ and $(c, d)$. **$|z_1 - z_2|$ is the distance between $z_1$ and $z_2$.** Read every modulus of a difference this way.

**The modulus is multiplicative.** For any complex $z$ and $w$:
$$|zw| = |z||w| \qquad\text{and}\qquad \left|\frac{z}{w}\right| = \frac{|z|}{|w|} \quad (w \neq 0).$$
*Proof.* Using $|u|^2 = uu^*$ and $(zw)^* = z^*w^*$:
$$|zw|^2 = (zw)(zw)^* = zw\,z^*w^* = (zz^*)(ww^*) = |z|^2|w|^2.$$
Both sides are non-negative, so taking square roots gives $|zw| = |z||w|$. For the quotient, write $z = \frac{z}{w} \cdot w$, so $|z| = \left|\frac{z}{w}\right||w|$, and divide by $|w| \neq 0$. $\blacksquare$

So $|(3 + 4i)(5 - 12i)| = 5 \times 13 = 65$ without multiplying out, and $\left|\frac{1 + i}{1 - i}\right| = \frac{\sqrt2}{\sqrt2} = 1$. A useful special case: $|kz| = |k||z|$ for real $k$, and $|iz| = |z|$, since $|i| = 1$. That last fact will let us simplify loci such as $|2z - 4i| = 6$ to $|z - 2i| = 3$.

The modulus is **not** additive. Instead, the **triangle inequality** holds: $|z + w| \leq |z| + |w|$, because the sides of the triangle with vertices $0$, $z$ and $z + w$ have lengths $|z|$, $|w|$ and $|z + w|$, and one side of a triangle is never longer than the other two together. Equality holds only when $z$ and $w$ point in the same direction.

**Definition.** The **argument** of a non-zero complex number $z$, written $\arg z$, is the angle the vector $z$ makes with the positive real axis, measured anticlockwise in radians. Angles measured clockwise are negative. Because adding $2\pi$ gives the same direction, we fix one value: the **principal argument**, with
$$-\pi < \arg z \leq \pi.$$
All three boards use this range for the principal argument. The argument of $0$ is undefined.

**Finding the argument: always draw the point first.** The formula $\tan\theta = \frac{y}{x}$ is true, but $\tan^{-1}\frac{y}{x}$ only gives angles between $-\frac{\pi}{2}$ and $\frac{\pi}{2}$, so it is wrong in the second and third quadrants. The safe method:
1. Sketch the point, so you know the quadrant.
2. Find the acute angle $\alpha = \tan^{-1}\left|\frac{y}{x}\right|$ that the vector makes with the real axis.
3. Adjust for the quadrant: first $\alpha$; second $\pi - \alpha$; third $-(\pi - \alpha)$; fourth $-\alpha$.

**Examples.**
- $z = 1 + \sqrt3 i$: first quadrant, $\alpha = \tan^{-1}\sqrt3 = \frac{\pi}{3}$, so $\arg z = \frac{\pi}{3}$.
- $z = -1 + i$: second quadrant, $\alpha = \frac{\pi}{4}$, so $\arg z = \frac{3\pi}{4}$.
- $z = -1 - \sqrt3 i$: third quadrant, $\alpha = \frac{\pi}{3}$, so $\arg z = -\frac{2\pi}{3}$. (A calculator's $\tan^{-1}\frac{-\sqrt3}{-1} = \tan^{-1}\sqrt3$ gives $\frac{\pi}{3}$, which points the opposite way.)
- $z = 2 - 2i$: fourth quadrant, $\alpha = \frac{\pi}{4}$, so $\arg z = -\frac{\pi}{4}$.
- On the axes: $\arg 5 = 0$, $\arg(3i) = \frac{\pi}{2}$, $\arg(-3) = \pi$ (not $-\pi$, by the range), $\arg(-2i) = -\frac{\pi}{2}$.

**Two facts about arguments** that you will prove properly in the next lesson, but which are easy to see now: $\arg(z^*) = -\arg z$ (reflection reverses the angle, for $z$ not on the negative real axis), and $\arg(iz) = \arg z + \frac{\pi}{2}$, adjusted by $2\pi$ if needed (a quarter-turn adds a right angle).

**Direction between two points.** Just as $|z_1 - z_2|$ is the distance from $z_2$ to $z_1$, $\arg(z_1 - z_2)$ is the angle that the line **from $z_2$ to $z_1$** makes with the positive real direction. Picture standing at $z_2$, facing along the positive real axis, and turning to face $z_1$.

**Pause and predict.** What are $|{-5 + 12i}|$ and $\arg(-5 + 12i)$, to 3 significant figures? (Answer: the modulus is $\sqrt{25 + 144} = 13$. The point is in the second quadrant with $\alpha = \tan^{-1}\frac{12}{5} \approx 1.176$, so $\arg = \pi - 1.176 \approx 1.97$.)

# Circles: |z - a| = r
**The idea.** Fix a complex number $a$ and a positive real number $r$. Since $|z - a|$ is the distance from $a$ to $z$, the equation
$$|z - a| = r$$
says "$z$ is at distance $r$ from $a$". The locus is the **circle with centre $a$ and radius $r$**.

**The Cartesian equation.** Let $z = x + iy$ and $a = p + iq$. Then $z - a = (x - p) + i(y - q)$, and
$$|z - a| = r \iff \sqrt{(x - p)^2 + (y - q)^2} = r \iff (x - p)^2 + (y - q)^2 = r^2,$$
the familiar equation of a circle with centre $(p, q)$ and radius $r$. The geometric description and the algebra agree.

**The sign trap.** To read off the centre, the equation must be in the form $|z - a|$, with a **minus** sign. For example:
- $|z - 2 - i| = 3$ is $|z - (2 + i)| = 3$: centre $2 + i$, radius 3.
- $|z + 1 - 4i| = 2$ is $|z - (-1 + 4i)| = 2$: centre $-1 + 4i$, radius 2.
- $|z - 3 + 4i| = 5$ is $|z - (3 - 4i)| = 5$: centre $3 - 4i$, radius 5. Note that this circle passes through the origin, since $|0 - (3 - 4i)| = 5$.

**Coefficients of $z$.** If $z$ has a coefficient, use $|kw| = |k||w|$ to remove it. For example
$$|2z - 4i| = 6 \iff |2(z - 2i)| = 6 \iff 2|z - 2i| = 6 \iff |z - 2i| = 3,$$
a circle with centre $2i$ and radius 3. With an imaginary coefficient, $|iz - 2| = 1$ becomes $|i(z + 2i)| = 1$ (because $i \times 2i = -2$), so $|z + 2i| = 1$: centre $-2i$, radius 1. Always check the factorisation by expanding.

**Regions.** Replacing $=$ by an inequality gives a region:
- $|z - a| < r$ is the **inside** of the circle (an open disc; draw the circle dashed, since the boundary is not included);
- $|z - a| \leq r$ is the inside with the boundary (a closed disc; draw the circle solid);
- $|z - a| > r$ is the outside.

Exam conventions vary on shading, so follow the question: it usually says "shade the region" (shade what you want) or "shade the region **not** required". Always state or label which.

::: viz plot x=-7:7 y=-4:4 | The locus $|z - (a + bi)| = r$, drawn as the two halves $y = b \pm \sqrt{r^2 - (x - a)^2}$. Move $a$ and $b$ to move the centre and $r$ to change the radius. Set $a = 2$, $b = 1$, $r = 3$ for $|z - 2 - i| = 3$, and notice that the circle crosses the imaginary axis at $1 \pm \sqrt5$, about $3.24$ and $-1.24$. Then find values of $a$, $b$ and $r$ for which the circle passes through the origin: that happens exactly when $r^2 = a^2 + b^2$.
y = b + sqrt(r^2 - (x - a)^2)
y = b - sqrt(r^2 - (x - a)^2)
param a = 2 [-4, 4]
param b = 1 [-3, 3]
param r = 3 [0.5, 4]
:::

**A second way to see it: with conjugates.** You can also derive the circle without $x$ and $y$. Squaring, $|z - a|^2 = r^2$ means $(z - a)(z - a)^* = r^2$, that is
$$zz^* - a^*z - az^* + aa^* = r^2.$$
This form is useful in proofs (it appears in the stretch problem) and shows why every equation of the shape $zz^* + \beta z + \beta^* z^* + \gamma = 0$, with $\gamma$ real, is a circle (or a point, or empty).

**Pause and predict.** Describe the locus $|3z + 6| = 9$. (Answer: $3|z + 2| = 9$, so $|z - (-2)| = 3$: the circle with centre $-2$ and radius 3.)

# The perpendicular bisector: |z - a| = |z - b|
**The idea.** The equation $|z - a| = |z - b|$ says "the distance from $z$ to $a$ equals the distance from $z$ to $b$". The points equidistant from two fixed points form the **perpendicular bisector** of the segment joining them. It passes through the midpoint $\frac{a + b}{2}$ and is perpendicular to the segment from $a$ to $b$.

**Why it is the perpendicular bisector: a geometric proof.** Let $M$ be the midpoint of $AB$. If $Z$ is equidistant from $A$ and $B$, then triangles $ZAM$ and $ZBM$ have $ZA = ZB$, $AM = BM$ and the common side $ZM$, so they are congruent (SSS). Hence the angles at $M$ are equal, and as they add to $\pi$ each is $\frac{\pi}{2}$: $Z$ lies on the line through $M$ perpendicular to $AB$. Conversely, every point on that line gives two congruent right-angled triangles (SAS), so it is equidistant from $A$ and $B$.

**The algebraic route: the Cartesian equation.** Square both sides (both are non-negative, so nothing is lost) and use $z = x + iy$. For example, for $|z - 2i| = |z + 4|$:
$$x^2 + (y - 2)^2 = (x + 4)^2 + y^2.$$
The $x^2$ and $y^2$ terms cancel, which always happens for a perpendicular bisector:
$$-4y + 4 = 8x + 16 \quad\Longrightarrow\quad y = -2x - 3.$$
**Check geometrically.** The points are $2i$, that is $(0, 2)$, and $-4$, that is $(-4, 0)$. The midpoint is $(-2, 1)$, and $-2(-2) - 3 = 1$, so the line passes through it. The segment has gradient $\frac{2 - 0}{0 - (-4)} = \frac12$, and the line has gradient $-2$; the product is $-1$, so they are perpendicular.

**The fast route.** Since you know the line is the perpendicular bisector, you can write it down from the midpoint and the perpendicular gradient, without squaring anything. Use whichever method the question invites; "find the Cartesian equation" is safest done by squaring, and checked by the geometry.

::: viz plot x=-7:7 y=-4:4 | The perpendicular bisector of $0$ and $a = p + qi$, which is the locus $|z| = |z - a|$, with the segment from $0$ to $a$. Change $p$ and $q$ to move $a$. Notice that the line always crosses the segment at its midpoint $\frac{p}{2} + \frac{q}{2}i$ and at right angles. Set $p = 4$, $q = 2$: the bisector is $y = 5 - 2x$, through the midpoint $2 + i$. (When $q = 0$ the bisector is the vertical line $x = \frac{p}{2}$, which this plot cannot draw as a function of $x$.)
y = (p^2 + q^2 - 2*p*x)/(2*q)
y = q/p*x + 0*sqrt(x*(p - x))
param p = 4 [0.5, 6]
param q = 2 [-3.5, 3.5]
:::

**Regions.** $|z - a| < |z - b|$ means "$z$ is closer to $a$ than to $b$": the half-plane on **$a$'s side** of the bisector. A quick check: $z = a$ itself satisfies $0 < |a - b|$, so the region contains $a$. For instance $|z| \leq |z - 4|$ is the half-plane $x \leq 2$, containing $0$.

**Pause and predict.** What is the locus $|z - 1| = |z - 5|$? And $|z - i| = |z + i|$? (Answer: the vertical line $\operatorname{Re}(z) = 3$, through the midpoint of $1$ and $5$; and the real axis $\operatorname{Im}(z) = 0$, the perpendicular bisector of $i$ and $-i$.)

# Half-lines: arg(z - a) = θ
**The idea.** Since $\arg(z - a)$ is the direction from $a$ to $z$, the equation
$$\arg(z - a) = \theta$$
says "from $a$, the point $z$ is in direction $\theta$". The locus is the **half-line** (ray) that starts at $a$ and goes off at angle $\theta$ to the positive real direction. Two details matter:
- It is a **half**-line, not a whole line. Points on the other side of $a$ have argument $\theta \pm \pi$, not $\theta$.
- The starting point $a$ is **not** on the locus, because $\arg 0$ is undefined. Draw it as an open circle.

**The Cartesian description.** Let $a = p + iq$. Points on the half-line are $z = a + t(\cos\theta + i\sin\theta)$ for $t > 0$. If $\theta \neq \pm\frac{\pi}{2}$, they satisfy
$$y - q = \tan\theta\,(x - p),$$
together with a restriction saying which side of $a$: $x > p$ if $-\frac{\pi}{2} < \theta < \frac{\pi}{2}$, and $x < p$ if $\theta$ is in the second or third quadrant. For example:
- $\arg(z - 1 - i) = \frac{\pi}{4}$: from $1 + i$ in direction $\frac{\pi}{4}$, so $y = x$ with $x > 1$.
- $\arg(z + 2) = \frac{3\pi}{4}$: from $-2$, up and to the left at $\frac{\pi}{4}$ above the negative direction. Gradient $\tan\frac{3\pi}{4} = -1$, so $y = -(x + 2)$ with $x < -2$.
- $\arg(z - 3i) = -\frac{\pi}{2}$: from $3i$ straight down: $x = 0$, $y < 3$.
- $\arg z = \pi$: the negative real axis, not including $0$.

**Visual view.** Picture standing at $a$ and turning from the positive real direction through angle $\theta$, anticlockwise for positive $\theta$; then walk forwards for ever. Every point you pass is on the locus.

::: viz plot x=-7:7 y=-4:4 | The half-line $\arg(z - (a + bi)) = t$, drawn as $y = b + \tan t\,(x - a)$ only on the side where $\cos t\,(x - a) \geq 0$. Drag $t$ through $\frac{\pi}{4} \approx 0.785$, $\frac{3\pi}{4} \approx 2.356$ and $-\frac{\pi}{4} \approx -0.785$ and watch the ray swing round its fixed start $a + bi$, which is not itself on the locus. Notice that $t$ and $t \pm \pi$ give the two opposite halves of the same straight line.
y = b + tan(t)*(x - a) + 0*sqrt(cos(t)*(x - a))
param a = 1 [-4, 4]
param b = 1 [-3, 3]
param t = 0.785 [-3.1, 3.1]
:::

**Regions of argument.** An inequality such as $0 \leq \arg(z - a) \leq \frac{\pi}{3}$ describes a **sector**, a wedge-shaped region between two half-lines from $a$, with $a$ excluded. To shade it, draw both bounding half-lines and shade the angle between them that runs anticlockwise from the smaller angle to the larger.

**Pause and predict.** Is $z = -1 + 3i$ on the locus $\arg(z - 1 - i) = \frac{3\pi}{4}$? (Answer: $z - (1 + i) = -2 + 2i$, which is in the second quadrant with $\alpha = \frac{\pi}{4}$, so its argument is $\frac{3\pi}{4}$. Yes.)

# Regions and intersections
Most exam questions combine two or three conditions. The method is always the same.
1. Sketch each boundary carefully, with labelled centres, intercepts and angles. Draw a boundary solid if it is included ($\leq$, $\geq$, $=$) and dashed if not ($<$, $>$).
2. For each inequality, decide which side is wanted. A test point is quickest: pick a point that is easy to evaluate and see whether it satisfies the inequality.
3. The required region is where **all** the conditions hold (for "and"), so shade the overlap.
4. If you need where two boundaries meet, solve their Cartesian equations simultaneously and check that each point satisfies any side conditions (such as $x > p$ for a half-line).

**Example.** Shade the region where $|z - 2 - 2i| \leq 2$ and $|z| \leq |z - 4|$. The first is the closed disc with centre $2 + 2i$ and radius 2. The second is the half-plane $x \leq 2$ (the perpendicular bisector of $0$ and $4$ is $x = 2$, and the region contains $0$). The overlap is the left half of the disc, a semicircular region including its boundary.

::: viz svg | The region $|z - 2 - 2i| \leq 2$ and $|z| \leq |z - 4|$: the left half of the disc centred at $2 + 2i$. Notice that the straight edge is the line $\operatorname{Re}(z) = 2$, the perpendicular bisector of $0$ and $4$, and that it passes through the centre of the circle, so it cuts the disc exactly in half. Both boundaries are included, so both are drawn solid.
<svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="13">
<g stroke="currentColor" stroke-width="1.5">
<line x1="20" y1="260" x2="290" y2="260"/><line x1="60" y1="290" x2="60" y2="12"/>
</g>
<text x="276" y="278" fill="currentColor">Re</text><text x="66" y="22" fill="currentColor">Im</text>
<path d="M140,100 A80,80 0 0,0 140,260 Z" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="2"/>
<path d="M140,100 A80,80 0 0,1 140,260" fill="none" stroke="currentColor" stroke-dasharray="5 4" opacity="0.6"/>
<line x1="140" y1="20" x2="140" y2="290" stroke="currentColor" stroke-dasharray="2 3" opacity="0.6"/>
<g fill="currentColor">
<circle cx="140" cy="180" r="4"/><text x="146" y="176">2 + 2i</text>
<circle cx="140" cy="260" r="3"/><text x="132" y="278">2</text>
<circle cx="220" cy="260" r="3"/><text x="214" y="278">4</text>
<text x="48" y="278">0</text>
<text x="146" y="36">Re z = 2</text>
</g>
</svg>
:::

**Finding intersection points.** Where does the circle $|z - 2 - i| = 3$ meet the half-line $\arg(z - 2 - i) = \frac{\pi}{2}$? No algebra is needed: the half-line starts at the centre and goes straight up, so it meets the circle once, at $2 + 4i$. Whenever a half-line starts at the centre of a circle, the intersection is the centre plus $r$ in that direction. In general, substitute the line into the circle and solve the quadratic, then reject any solution on the wrong side of the half-line's start.

**Pause and predict.** Is the point $3 + 3i$ in the region of the example above? (Answer: $|3 + 3i - 2 - 2i| = |1 + i| = \sqrt2 \leq 2$, so it is in the disc; but $\operatorname{Re}(z) = 3 > 2$, so it fails the second condition. It is not in the region.)

# Greatest and least values on a circle
A very common exam question: "$z$ satisfies $|z - (3 + 4i)| = 2$. Find the greatest and least values of $|z|$ and of $\arg z$." The geometry makes it short.

**Greatest and least $|z|$.** $|z|$ is the distance from the origin to a point on the circle. Let the centre be $c = 3 + 4i$, at distance $d = |c| = 5$ from the origin, and the radius $r = 2$. The line from the origin through the centre meets the circle at its nearest and farthest points, so (for an origin outside the circle, $d > r$)
$$|z|_{\min} = d - r = 3, \qquad |z|_{\max} = d + r = 7.$$
*Why:* by the triangle inequality, $|z| = |c + (z - c)| \leq |c| + |z - c| = d + r$, and $|z| \geq |c| - |z - c| = d - r$; both are achieved at the ends of the diameter through $0$. The farthest point is $\frac{7}{5}(3 + 4i) = \frac{21}{5} + \frac{28}{5}i$ and the nearest is $\frac{3}{5}(3 + 4i) = \frac95 + \frac{12}{5}i$.

**Greatest and least $\arg z$.** The argument is largest and smallest where the half-line from the origin just touches the circle: at the two **tangents** from $0$. A tangent is perpendicular to the radius, so the triangle formed by $0$, the centre and the point of contact is right-angled at the point of contact, with hypotenuse $d = 5$ and opposite side $r = 2$. The angle between the tangent and the line to the centre is $\beta = \sin^{-1}\frac{r}{d} = \sin^{-1}\frac25$. The centre has argument $\arg c = \tan^{-1}\frac43$. So
$$\arg z \text{ ranges from } \tan^{-1}\tfrac43 - \sin^{-1}\tfrac25 \approx 0.516 \text{ to } \tan^{-1}\tfrac43 + \sin^{-1}\tfrac25 \approx 1.339.$$

**Common slips.** Using $\tan^{-1}\frac{r}{d}$ instead of $\sin^{-1}\frac{r}{d}$: the right angle is at the point of contact, so $d$ is the hypotenuse. And forgetting that if the origin is inside the circle ($d < r$), then $|z|_{\min} = r - d$ and every argument occurs.

**Pause and predict.** For $|z - 6i| = 3$, what are the greatest and least values of $|z|$, and the greatest value of $\arg z$? (Answer: $d = 6$, so $|z|$ goes from 3 to 9. The tangent angle is $\sin^{-1}\frac36 = \frac{\pi}{6}$ either side of $\frac{\pi}{2}$, so $\arg z$ goes from $\frac{\pi}{3}$ to $\frac{2\pi}{3}$; the greatest value is $\frac{2\pi}{3}$.)

# Further loci: Apollonius circles and arcs
This section is required for the Edexcel Further Pure 2 option and is excellent preparation for STEP. If you sit AQA or OCR, read it for understanding: it uses only the ideas above.

**Loci of the form $|z - a| = k|z - b|$.** For $k = 1$ this is the perpendicular bisector. For any other positive $k$, it says "the distance to $a$ is $k$ times the distance to $b$". This locus is a **circle**, called a circle of Apollonius. The fastest way to see this is algebraic: square and use Cartesian form. For $|z| = 2|z - 3|$:
$$x^2 + y^2 = 4\big((x - 3)^2 + y^2\big) \quad\Longrightarrow\quad 3x^2 + 3y^2 - 24x + 36 = 0 \quad\Longrightarrow\quad x^2 + y^2 - 8x + 12 = 0.$$
Completing the square: $(x - 4)^2 + y^2 = 4$, a circle with centre $4$ and radius $2$. Unlike the bisector, the $x^2$ and $y^2$ terms do **not** cancel when $k \neq 1$; they survive with equal coefficients $1 - k^2$, which is what makes the curve a circle.

**Check with special points.** The circle meets the real axis at $2$ and $6$. At $z = 2$: $|2| = 2$ and $2|2 - 3| = 2$. At $z = 6$: $|6| = 6$ and $2|6 - 3| = 6$. Both satisfy the condition. These two points divide the segment from $0$ to $3$ in the ratio $2 : 1$, internally (at 2) and externally (at 6). That gives a second way to find an Apollonius circle on the real axis: find the internal and external division points, and they are the ends of a diameter.

**Which point does it surround?** If $k > 1$, points on the locus are farther from $a$ than from $b$, so the circle surrounds $b$. If $k < 1$, it surrounds $a$. In the example, $k = 2$ and the circle (centre 4, radius 2) surrounds $3$ but not $0$.

::: viz plot x=-7:7 y=-4:4 | The circle of Apollonius $|z| = k|z - 3|$, which has centre $\frac{3k^2}{k^2 - 1}$ and radius $\frac{3k}{|1 - k^2|}$. Start at $k = 2$ (centre 4, radius 2). Slide $k$ down towards 1 and watch the circle grow without limit: at $k = 1$ it becomes the perpendicular bisector $\operatorname{Re}(z) = 1.5$. For $k < 1$ it reappears on the other side, surrounding $0$ instead of $3$.
y = sqrt((3*k/(1 - k^2))^2 - (x - 3*k^2/(k^2 - 1))^2)
y = -sqrt((3*k/(1 - k^2))^2 - (x - 3*k^2/(k^2 - 1))^2)
param k = 2 [0.2, 4]
:::

**Loci of the form $\arg\left(\frac{z - a}{z - b}\right) = \theta$.** In the next lesson you will prove that $\arg\frac{u}{v} = \arg u - \arg v$ (up to a multiple of $2\pi$). So this condition says that the angle **from the direction of $z - b$ to the direction of $z - a$** is $\theta$. In other words, the segment from $b$ to $a$ subtends the angle $\theta$ at $z$. By the circle theorem "angles in the same segment are equal", the points where a fixed chord subtends a fixed angle form an **arc of a circle** through $a$ and $b$, with the endpoints $a$ and $b$ excluded.
- If $\theta = \frac{\pi}{2}$, the arc is a semicircle on $ab$ as diameter (the angle in a semicircle).
- If $0 < \theta < \frac{\pi}{2}$, it is a major arc; if $\frac{\pi}{2} < \theta < \pi$, a minor arc.
- The sign of $\theta$ decides which side of the chord the arc lies on. Settle it with a test point.

**Example.** $\arg\left(\frac{z - 2}{z + 2}\right) = \frac{\pi}{2}$. The chord from $-2$ to $2$ subtends a right angle, so $z$ is on the circle $|z| = 2$. Test $z = 2i$: $\frac{2i - 2}{2i + 2} = \frac{(-2 + 2i)(2 - 2i)}{8} = \frac{8i}{8} = i$, with argument $\frac{\pi}{2}$. Test $z = -2i$: the same working gives $-i$, with argument $-\frac{\pi}{2}$. So the locus is the **upper** semicircle of $|z| = 2$, without the points $\pm 2$.

**Pause and predict.** What is the locus $|z - 1| = 3|z + 1|$ on the real axis: where does it cross? (Answer: solving $|x - 1| = 3|x + 1|$ gives $x - 1 = \pm 3(x + 1)$, so $x = -2$ or $x = -\frac12$. These are the ends of a diameter, so the circle has centre $-\frac54$ and radius $\frac34$, and it surrounds $-1$ because $k = 3 > 1$.)

# How this topic is examined
**Type 1: sketch a locus.** Rewrite in standard form first ($|z - a|$ with a minus sign; remove coefficients of $z$). Label the centre and radius of a circle, the two points of a perpendicular bisector (with the bisector clearly perpendicular), and the start point and angle of a half-line, with an open circle at the start. A sketch need not be to scale but must show the key features in the right places.

**Type 2: find a Cartesian equation.** Substitute $z = x + iy$, square both sides of a modulus equation, and simplify. For a half-line, give $y - q = \tan\theta\,(x - p)$ **and** the side condition.

**Type 3: shade a region.** Draw each boundary (solid if included, dashed if not), use test points to choose sides, and shade the overlap. Read carefully whether you are asked to shade the region required or the region not required.

**Type 4: intersections.** Solve the Cartesian equations simultaneously. For a half-line, reject points on the wrong side of its start. Give answers as complex numbers if the question is about $z$.

**Type 5: greatest and least values.** For $|z|$ on a circle: $d \pm r$ along the line through the centre. For $\arg z$: tangents from the origin, with $\sin^{-1}\frac{r}{d}$ either side of the centre's argument. For $|z - w|$ with $z$ on a line: the perpendicular distance from $w$ to the line.

**Type 6 (Edexcel FP2): further loci.** For $|z - a| = k|z - b|$: square, simplify and complete the square to find the centre and radius. For $\arg\frac{z - a}{z - b} = \theta$: identify the arc using circle theorems, and use a test point to choose the side.

**Marks advice.** Label everything on a sketch: unlabelled circles and lines usually earn nothing for the detail. When a question says "hence", use the earlier sketch or equation. Show the step from modulus to Cartesian form (the squared line) since that is usually the method mark.

# Worked examples
::: example d1 | A circle through the origin
(a) Sketch the locus $|z - 3 + 4i| = 5$ in an Argand diagram.
(b) Find its Cartesian equation.
(c) Find the points where it meets the real and imaginary axes.
--- solution
**(a)** Write it as $|z - (3 - 4i)| = 5$: the circle with centre $3 - 4i$ and radius 5. Since $|3 - 4i| = 5$, the origin is on the circle. Sketch: centre at $(3, -4)$ labelled $3 - 4i$, radius 5, passing through $0$.

**(b)** With $z = x + iy$: $|(x - 3) + i(y + 4)| = 5$, so
$$(x - 3)^2 + (y + 4)^2 = 25.$$

**(c)** Real axis, $y = 0$: $(x - 3)^2 + 16 = 25$, so $(x - 3)^2 = 9$ and $x = 0$ or $x = 6$. The points are $0$ and $6$.

Imaginary axis, $x = 0$: $9 + (y + 4)^2 = 25$, so $(y + 4)^2 = 16$ and $y = 0$ or $y = -8$. The points are $0$ and $-8i$.

**Check:** $|6 - (3 - 4i)| = |3 + 4i| = 5$ and $|-8i - (3 - 4i)| = |-3 - 4i| = 5$. Correct.
:::

::: example d2 | A perpendicular bisector and the nearest point
The locus $L$ is $|z - 2i| = |z + 4|$.
(a) Find a Cartesian equation for $L$.
(b) Find the complex number $z$ on $L$ for which $|z|$ is least, and that least value.
--- solution
**(a)** With $z = x + iy$, square both sides:
$$x^2 + (y - 2)^2 = (x + 4)^2 + y^2.$$
Expand: $x^2 + y^2 - 4y + 4 = x^2 + 8x + 16 + y^2$, so $-4y = 8x + 12$, that is
$$y = -2x - 3 \quad (\text{or } 2x + y + 3 = 0).$$

**(b)** $|z|$ is the distance from the origin to a point on $L$, which is least at the foot of the perpendicular from $0$ to $L$. The line through $0$ perpendicular to $L$ has gradient $\frac12$: $y = \frac12 x$. Solve with $y = -2x - 3$: $\frac12 x = -2x - 3$, so $\frac52 x = -3$, $x = -\frac65$, $y = -\frac35$.

So $z = -\frac65 - \frac35 i$, and the least value is
$$|z| = \sqrt{\tfrac{36}{25} + \tfrac{9}{25}} = \sqrt{\tfrac{45}{25}} = \frac{3}{\sqrt5} = \frac{3\sqrt5}{5}.$$

**Check** with the distance from a point to a line: $\frac{|2(0) + 0 + 3|}{\sqrt{2^2 + 1^2}} = \frac{3}{\sqrt5}$. Correct.
:::

::: example d2 | A half-line meets a bisector
Find the complex number $z$ that satisfies both $\arg(z - 2) = \frac{3\pi}{4}$ and $|z - 2| = |z - 2i|$.
--- solution
The half-line starts at $2$ (excluded) and goes up and to the left at $\frac{\pi}{4}$ above the negative real direction. Its gradient is $\tan\frac{3\pi}{4} = -1$, so it is $y = -(x - 2) = 2 - x$ with $x < 2$.

The second locus is the perpendicular bisector of $2$ and $2i$. Squaring with $z = x + iy$: $(x - 2)^2 + y^2 = x^2 + (y - 2)^2$, so $-4x + 4 = -4y + 4$, that is $y = x$.

Solve: $x = 2 - x$, so $x = 1$ and $y = 1$. Since $1 < 2$, the point is on the half-line (not on the other half of the line).

So $z = 1 + i$.

**Check:** $\arg\big((1 + i) - 2\big) = \arg(-1 + i) = \frac{3\pi}{4}$, and $|1 + i - 2| = |-1 + i| = \sqrt2 = |1 + i - 2i| = |1 - i|$. Correct.
:::

::: example d3 | Greatest and least modulus and argument in a disc
The complex number $z$ satisfies $|z - 3 - 4i| \leq 2$.
(a) Find the greatest and least values of $|z|$, and the $z$ at which the greatest occurs.
(b) Find the greatest and least values of $\arg z$, to 3 significant figures.
--- solution
The region is the closed disc with centre $c = 3 + 4i$ and radius 2. The centre is at distance $d = |3 + 4i| = 5$ from the origin, so the origin is outside the disc.

**(a)** The nearest and farthest points of the disc from $0$ lie on the line through $0$ and $c$:
$$|z|_{\min} = 5 - 2 = 3, \qquad |z|_{\max} = 5 + 2 = 7.$$
The greatest occurs at $\frac{7}{5}c = \frac{21}{5} + \frac{28}{5}i$.

**(b)** The extreme arguments occur on the two tangents from $0$ to the circle. In the right-angled triangle with vertices $0$, $c$ and a point of contact $T$, the right angle is at $T$ (tangent perpendicular to radius), the hypotenuse is $d = 5$ and $CT = 2$. So the angle between $OT$ and $OC$ is $\sin^{-1}\frac25 \approx 0.4115$.

$\arg c = \tan^{-1}\frac43 \approx 0.9273$. Hence
$$\arg z_{\min} \approx 0.9273 - 0.4115 = 0.516, \qquad \arg z_{\max} \approx 0.9273 + 0.4115 = 1.34.$$

**Note.** Using $\tan^{-1}\frac25$ instead of $\sin^{-1}\frac25$ is the usual error: the side of length 5 is the hypotenuse, not an adjacent side.
:::

::: example d3 | A circle of Apollonius (Edexcel FP2 style)
Show that the locus $|z + 1| = 2|z - 2i|$ is a circle, and find its centre and radius.
--- solution
Let $z = x + iy$. Squaring both sides:
$$(x + 1)^2 + y^2 = 4\big(x^2 + (y - 2)^2\big).$$
Expand: $x^2 + 2x + 1 + y^2 = 4x^2 + 4y^2 - 16y + 16$, so
$$3x^2 + 3y^2 - 2x - 16y + 15 = 0 \quad\Longrightarrow\quad x^2 + y^2 - \tfrac23 x - \tfrac{16}{3}y + 5 = 0.$$
Complete the square:
$$\left(x - \tfrac13\right)^2 + \left(y - \tfrac83\right)^2 = \tfrac19 + \tfrac{64}{9} - 5 = \tfrac{65 - 45}{9} = \tfrac{20}{9}.$$
This is a circle with centre $\frac13 + \frac83 i$ and radius $\sqrt{\frac{20}{9}} = \frac{2\sqrt5}{3}$.

**Sense check.** Here $k = 2 > 1$, so the circle should surround $2i$, the point the distance is measured from with the factor 2. The distance from the centre to $2i$ is $\left|\frac13 + \frac23 i\right| = \frac{\sqrt5}{3} \approx 0.745$, less than the radius $\approx 1.49$, so it does.
:::

::: stretch | Inversion and an arc
(a) Let $z \neq 0$ satisfy $|z - 1| = 1$, and let $w = \frac{1}{z}$. Prove that $\operatorname{Re}(w) = \frac12$.
(b) Find the centre and radius of the circle on which the locus $\arg\left(\frac{z - 2}{z + 2}\right) = \frac{\pi}{4}$ lies, and say which part of the circle is the locus.
--- solution
**(a)** Square the condition and use $|u|^2 = uu^*$:
$$(z - 1)(z^* - 1) = 1 \quad\Longrightarrow\quad zz^* - z - z^* + 1 = 1 \quad\Longrightarrow\quad zz^* = z + z^*.$$
Divide by $zz^* \neq 0$:
$$1 = \frac{1}{z^*} + \frac{1}{z} = w^* + w = 2\operatorname{Re}(w).$$
So $\operatorname{Re}(w) = \frac12$. $\blacksquare$

The map $z \mapsto \frac1z$ sends the circle through the origin with centre 1 to the straight line $\operatorname{Re}(w) = \frac12$. (Edexcel FP2 studies such transformations; this is the first example of a circle mapping to a line.)

**(b)** The chord from $-2$ to $2$ has length 4 and subtends the angle $\frac{\pi}{4}$ at every point of the locus. By the sine rule in the triangle formed by $z$, $-2$ and $2$ (or the extended sine rule), the circumradius is
$$R = \frac{\text{chord}}{2\sin\theta} = \frac{4}{2\sin\frac{\pi}{4}} = \frac{4}{\sqrt2} = 2\sqrt2.$$
The centre is on the perpendicular bisector of the chord, the imaginary axis, at distance $\sqrt{R^2 - 2^2} = \sqrt{8 - 4} = 2$ from $0$: at $2i$ or $-2i$.

Which one? Test points on the imaginary axis $z = iy$, $y > 0$: $\arg(iy - 2) - \arg(iy + 2) = \left(\pi - \tan^{-1}\tfrac{y}{2}\right) - \tan^{-1}\tfrac{y}{2} = \pi - 2\tan^{-1}\tfrac{y}{2}$. Setting this equal to $\frac{\pi}{4}$ gives $\tan^{-1}\frac{y}{2} = \frac{3\pi}{8}$, so $y = 2\tan\frac{3\pi}{8} = 2 + 2\sqrt2$. That is the top of the circle with centre $2i$ and radius $2\sqrt2$ (since $2 + 2\sqrt2$ is the centre plus the radius).

So the locus is the arc of the circle $|z - 2i| = 2\sqrt2$ lying **above** the real axis (the major arc, as $\frac{\pi}{4} < \frac{\pi}{2}$), excluding the points $\pm 2$. Points of the same circle below the real axis see the chord at the angle $\pi - \frac{\pi}{4}$ with the opposite orientation, so they do not satisfy the condition.
:::

# Common mistakes
- **Wrong centre from the sign.** $|z - 3 + 4i| = 5$ has centre $3 - 4i$, not $3 + 4i$ or $-3 + 4i$. Rewrite as $|z - (\ldots)|$ first.
- **Not removing a coefficient.** $|2z - 4i| = 6$ has radius 3 and centre $2i$, not radius 6 and centre $4i$.
- **Drawing a whole line for $\arg(z - a) = \theta$.** It is a half-line starting at $a$, and $a$ itself is excluded.
- **Using $\tan^{-1}\frac{y}{x}$ blindly for the argument.** It gives the wrong quadrant for points with $x < 0$. Draw the point first.
- **Writing $\arg(-3) = -\pi$.** The principal argument lies in $-\pi < \theta \leq \pi$, so it is $\pi$.
- **Solid versus dashed boundaries.** Strict inequalities exclude the boundary: draw it dashed.
- **Shading the wrong side.** Use a test point for every inequality, and read whether the question wants the required region shaded or unshaded.
- **Forgetting the side condition on a half-line** when finding intersections, and so keeping a point on the wrong half of the line.
- **Using $\tan^{-1}\frac{r}{d}$ for the tangent angle.** It is $\sin^{-1}\frac{r}{d}$, because the right angle is at the point of contact.
- **Thinking $|z - a| = k|z - b|$ is a line** for $k \neq 1$. Only $k = 1$ gives a line; otherwise it is a circle.

# Exam technique
- Start every locus question by rewriting each condition in standard form and saying in words what it is: "circle centre $2 - i$, radius 3".
- Make sketches large, with axes labelled Re and Im, and mark every key point with its complex value.
- For Cartesian equations, write the squared line explicitly; it carries the method mark.
- Check perpendicular bisectors with the midpoint and gradient product $-1$; check circles by substituting an obvious point.
- For greatest and least values, draw the line through the origin and the centre, and the tangents. The diagram tells you which formula to use.
- Use exact values where the question allows ($\frac{3\sqrt5}{5}$, $2\sqrt2$); give decimals to 3 significant figures otherwise, and arguments in radians.
- A calculator in complex mode will give modulus and argument instantly: use it to check, not to replace working.

# Board notes
- **Common content.** The Department for Education's subject content (statements B4 and B7) requires every board to cover the Argand diagram and simple loci in the complex plane, including circles $|z - a| = r$, half-lines $\arg(z - a) = \theta$ and the corresponding regions.
- **AQA 7367:** compulsory content includes sketching loci of the forms $|z - a| = r$, $\arg(z - a) = \theta$ and $|z - a| = |z - b|$, and regions defined by them. Modulus and argument are in the same compulsory section.
- **Pearson Edexcel 9FM0:** Core Pure covers the Argand diagram, modulus and argument, and loci and regions using $|z - a| = r$, $|z - a| = |z - b|$ and $\arg(z - a) = \theta$. The **Further Pure 2** option adds $|z - a| = k|z - b|$, $\arg\left(\frac{z - a}{z - b}\right) = \theta$ and transformations of the complex plane such as $w = \frac{1}{z}$ (the stretch problem's part (a)).
- **OCR A H245:** the pure core covers the Argand diagram, modulus and argument, and loci $|z - a| = r$, $|z - a| = |z - b|$ and $\arg(z - a) = \theta$ with regions.
- **Principal argument:** all three boards use $-\pi < \arg z \leq \pi$. Some older textbooks use $0 \leq \arg z < 2\pi$; follow your board's convention, and say which you are using if in doubt.
- **AS level:** the Argand diagram and the three basic loci are in AS Further Mathematics for every board.
- **STEP:** loci, including Apollonius circles and arcs, appear regularly in STEP 2 and 3, often combined with transformations.

# Connections
- **Arithmetic and conjugates (previous lesson):** $|z|^2 = zz^*$ is the bridge between algebra and distance, and it powered the proof that $|zw| = |z||w|$.
- **Modulus-argument and exponential form (next lesson):** writing $z = r(\cos\theta + i\sin\theta)$ shows that multiplying multiplies the moduli and adds the arguments, which explains why multiplying by $i$ rotates by $\frac{\pi}{2}$.
- **Roots of unity:** the $n$th roots of 1 lie on the circle $|z| = 1$ at the vertices of a regular $n$-gon.
- **Coordinate geometry:** every locus here is a line or circle from A-level Mathematics, written in complex notation; the perpendicular distance from a point to a line reappears in Further Vectors.
- **Matrices and transformations:** reflection in the real axis, rotation by $\frac{\pi}{2}$ and enlargement are the linear maps $z \mapsto z^*$, $z \mapsto iz$ and $z \mapsto kz$.
- **Computer science:** in graphics, a point stored as a complex number is rotated by multiplying by $\cos\theta + i\sin\theta$; and the Mandelbrot set is defined by asking whether points of the Argand diagram escape the circle $|z| = 2$ under iteration.

# Summary
- The Argand diagram plots $x + iy$ at $(x, y)$. Addition is vector addition; $z_1 - z_2$ is the vector from $z_2$ to $z_1$.
- $z^*$ reflects in the real axis, $-z$ is a half-turn, and $iz$ is a quarter-turn anticlockwise.
- $|z| = \sqrt{x^2 + y^2}$; $|z_1 - z_2|$ is the distance between the points; $|zw| = |z||w|$.
- The principal argument satisfies $-\pi < \arg z \leq \pi$; find it from a sketch, not from $\tan^{-1}\frac{y}{x}$ alone.
- $|z - a| = r$: circle, centre $a$, radius $r$. Remove coefficients of $z$ first and watch the sign.
- $|z - a| = |z - b|$: perpendicular bisector of $a$ and $b$.
- $\arg(z - a) = \theta$: half-line from $a$ (excluded) at angle $\theta$.
- Regions: solid boundaries for $\leq$, dashed for $<$; test points choose sides.
- On a circle with centre at distance $d$ from $0$ and radius $r < d$: $|z|$ runs from $d - r$ to $d + r$, and $\arg z$ runs over $\arg c \pm \sin^{-1}\frac{r}{d}$.
- $|z - a| = k|z - b|$ with $k \neq 1$ is a circle; $\arg\frac{z - a}{z - b} = \theta$ is an arc through $a$ and $b$.

# Sources
- Department for Education, *Further mathematics: GCE AS and A level subject content* (2016), complex numbers statements B4 and B7.
- AQA, A-level Further Mathematics specification 7367, compulsory content: complex numbers (Argand diagrams, modulus and argument, loci and regions).
- Pearson Edexcel, A-level Further Mathematics specification 9FM0: Core Pure Mathematics (Argand diagrams, loci and regions) and Further Pure Mathematics 2 (further loci and transformations of the complex plane).
- OCR, A-level Further Mathematics A specification H245, pure core: complex numbers.
- STEP Support Programme, *Complex numbers topic notes* (University of Cambridge, maths.org/step), sections on the Argand diagram and loci.
- AMSP Further Maths videos and MEI Further Maths videos (AQA series), complex numbers: Argand diagrams and loci.
- Tristan Needham, *Visual Complex Analysis*, Chapter 1 (geometry of complex arithmetic) and Chapter 3 (the map $z \mapsto \frac1z$), for background reading.

# Retrieval
Q: What does |z₁ − z₂| represent in the Argand diagram?
A: The distance between the points z₁ and z₂.
Q: What does arg(z₁ − z₂) represent?
A: The direction (angle from the positive real axis) of the line from z₂ to z₁.
Q: Which transformation is z ↦ iz?
A: Rotation by π/2 anticlockwise about the origin.
Q: What is the range of the principal argument?
A: −π < arg z ≤ π.
Q: What is arg(−1 − √3 i)?
A: −2π/3.
Q: Describe |z − 3 + 4i| = 5.
A: Circle with centre 3 − 4i and radius 5 (it passes through the origin).
Q: Describe |z − a| = |z − b|.
A: The perpendicular bisector of the segment joining a and b.
Q: Describe arg(z − a) = θ, and what about the point a?
A: The half-line from a at angle θ; a itself is excluded.
Q: How is the boundary of |z − a| < r drawn?
A: Dashed, because the boundary is not included.
Q: On |z − c| = r with |c| = d > r, what are the least and greatest |z|?
A: d − r and d + r.
Q: What angle is added to and subtracted from arg c to find the extreme arguments on that circle?
A: sin⁻¹(r/d).
Q: What kind of locus is |z − a| = k|z − b| for k ≠ 1?
A: A circle (a circle of Apollonius).
Q: What is the locus arg((z − 2)/(z + 2)) = π/2?
A: The upper semicircle of |z| = 2, without the points ±2.

# Questions
::: q mcq d1 id=arg-01 sec=1 kind=detail
Who published the idea of representing complex numbers as points in a plane in 1799, before Argand's 1806 account?
- [ ] Rafael Bombelli
- [x] Caspar Wessel
- [ ] Leonhard Euler
- [ ] Gerolamo Cardano
- [ ] Isaac Newton
--- explanation
The Norwegian surveyor Caspar Wessel published the geometric representation in 1799; Argand's independent account appeared in 1806, and Gauss popularised it. Bombelli and Cardano worked on the algebra of cubic equations in the sixteenth century.
:::

::: q mcq d1 id=arg-02 sec=2
Points $A$ and $B$ represent $z_1$ and $z_2$. Which complex number represents the vector $\overrightarrow{AB}$, from $A$ to $B$?
- [ ] $z_1 + z_2$
- [ ] $z_1 - z_2$
- [x] $z_2 - z_1$
- [ ] $z_1 z_2$
- [ ] $\frac12(z_1 + z_2)$
--- explanation
$z_1 + (z_2 - z_1) = z_2$, so $z_2 - z_1$ takes you from $A$ to $B$. $z_1 - z_2$ goes the other way, and $\frac12(z_1 + z_2)$ is the midpoint.
:::

::: q mcq d2 id=arg-03 sec=2
For $z = 3 + 2i$, which point is the image of $z$ under a rotation of $\frac{\pi}{2}$ anticlockwise about the origin?
- [ ] $3 - 2i$
- [ ] $-3 - 2i$
- [x] $-2 + 3i$
- [ ] $2 - 3i$
- [ ] $2 + 3i$
--- explanation
The rotation is multiplication by $i$: $i(3 + 2i) = 3i + 2i^2 = -2 + 3i$. $3 - 2i$ is the reflection $z^*$, $-3 - 2i$ is the half-turn $-z$, $2 - 3i$ is the clockwise rotation $-iz$, and $2 + 3i$ is the reflection in the line $y = x$.
:::

::: q numeric d1 id=arg-04 sec=3 answer=65 tol=0
Find $|(3 + 4i)(5 - 12i)|$.
--- explanation
$|zw| = |z||w| = 5 \times 13 = 65$. (Multiplying out gives $63 - 16i$, and $\sqrt{63^2 + 16^2} = 65$ too.)
:::

::: q numeric d2 id=arg-05 sec=3 answer=-2.094 tol=0.005
Find the principal argument of $-1 - \sqrt3 i$, in radians to 3 decimal places.
--- explanation
The point is in the third quadrant, with acute angle $\tan^{-1}\sqrt3 = \frac{\pi}{3}$ to the real axis. So $\arg = -\left(\pi - \frac{\pi}{3}\right) = -\frac{2\pi}{3} \approx -2.094$. A calculator's $\tan^{-1}\frac{-\sqrt3}{-1}$ gives $\frac{\pi}{3}$, the wrong direction.
:::

::: q mcq d1 id=arg-06 sec=3 kind=detail
What is the principal argument of $-3$?
- [ ] $0$
- [ ] $-\pi$
- [x] $\pi$
- [ ] $\frac{\pi}{2}$
- [ ] Undefined
--- explanation
The principal argument satisfies $-\pi < \arg z \leq \pi$, so the negative real axis has argument $\pi$, not $-\pi$. Only $\arg 0$ is undefined.
:::

::: q mcq d1 id=arg-07 sec=4
Which describes the locus $|z - 3 + 4i| = 5$?
- [ ] Circle, centre $3 + 4i$, radius 5
- [ ] Circle, centre $-3 + 4i$, radius 5
- [x] Circle, centre $3 - 4i$, radius 5
- [ ] Circle, centre $3 - 4i$, radius 25
- [ ] The perpendicular bisector of $3$ and $4i$
--- explanation
Rewrite as $|z - (3 - 4i)| = 5$. The other centres come from reading the signs without rewriting; 25 is $r^2$, not $r$.
:::

::: q numeric d2 id=arg-08 sec=4 answer=3 tol=0
The locus $|2z - 4i| = 6$ is a circle. What is its radius?
--- explanation
$|2z - 4i| = 2|z - 2i|$, so $|z - 2i| = 3$: radius 3, centre $2i$.
:::

::: q mcq d2 id=arg-09 sec=4 kind=detail
The locus $|z - a| < r$ is sketched. How should the circle $|z - a| = r$ be drawn?
- [ ] Solid, because the circle is the boundary
- [x] Dashed, because points on the circle are not included
- [ ] It should not be drawn at all
- [ ] Solid, with the outside shaded
- [ ] Dashed, with the outside shaded
--- explanation
A strict inequality excludes the boundary, shown by a dashed curve. The region itself is the inside of the circle.
:::

::: q mcq d2 id=arg-10 sec=5
What is a Cartesian equation of the locus $|z - 2i| = |z + 4|$?
- [ ] $y = 2x + 3$
- [x] $y = -2x - 3$
- [ ] $y = \frac12 x + 2$
- [ ] $x^2 + y^2 = 20$
- [ ] $y = -2x + 1$
--- explanation
Squaring with $z = x + iy$: $x^2 + (y - 2)^2 = (x + 4)^2 + y^2$, so $-4y + 4 = 8x + 16$ and $y = -2x - 3$. Check: it passes through the midpoint $-2 + i$ with gradient $-2$, perpendicular to the segment's gradient $\frac12$. The option $y = \frac12 x + 2$ is the line through the two points, not the bisector.
:::

::: q mcq d2 id=arg-11 sec=5
Which region is described by $|z| \leq |z - 4|$?
- [x] $\operatorname{Re}(z) \leq 2$
- [ ] $\operatorname{Re}(z) \geq 2$
- [ ] $\operatorname{Im}(z) \leq 2$
- [ ] $|z| \leq 2$
- [ ] $\operatorname{Re}(z) \leq 4$
--- explanation
The boundary is the perpendicular bisector of $0$ and $4$, the line $\operatorname{Re}(z) = 2$. The region is the side closer to $0$, which contains $z = 0$ (since $0 \leq 4$), so it is $\operatorname{Re}(z) \leq 2$.
:::

::: q mcq d2 id=arg-12 sec=6
Which is a correct Cartesian description of the locus $\arg(z + 1 - 2i) = \frac{\pi}{4}$?
- [ ] $y = x + 3$ for all $x$
- [x] $y = x + 3$ with $x > -1$
- [ ] $y = x + 3$ with $x < -1$
- [ ] $y = x - 3$ with $x > 1$
- [ ] $y = x + 1$ with $x > -1$
--- explanation
The half-line starts at $-1 + 2i$, that is $(-1, 2)$, and has gradient $\tan\frac{\pi}{4} = 1$: $y - 2 = x + 1$, so $y = x + 3$. Direction $\frac{\pi}{4}$ goes up and to the right, so $x > -1$. A whole line is wrong, and $x < -1$ would be the half-line $\arg(z + 1 - 2i) = -\frac{3\pi}{4}$.
:::

::: q mcq d2 id=arg-13 sec=6 kind=detail
Why is the point $a$ itself not on the locus $\arg(z - a) = \theta$?
- [ ] Because the locus is a circle centred at $a$
- [x] Because $z - a = 0$ there, and the argument of $0$ is undefined
- [ ] Because $\theta$ is measured clockwise
- [ ] Because the locus is the perpendicular bisector through $a$
- [ ] It is on the locus; the endpoint is always included
--- explanation
At $z = a$ the vector $z - a$ is zero, which has no direction. So the half-line starts at $a$ but does not contain it, and it is drawn with an open circle.
:::

::: q mcq d2 id=arg-14 sec=7
Which point lies in the region $|z - 2 - 2i| \leq 2$ **and** $|z| \leq |z - 4|$?
- [ ] $3 + 3i$
- [x] $1 + 2i$
- [ ] $4i$
- [ ] $5 + 2i$
- [ ] $-1 + 2i$
--- explanation
$1 + 2i$: $|{-1}| = 1 \leq 2$ and $\operatorname{Re} = 1 \leq 2$, so it is in both. $3 + 3i$ is in the disc but has $\operatorname{Re} = 3 > 2$. $4i$: $|{-2 + 2i}| = 2\sqrt2 > 2$, outside the disc. $5 + 2i$ and $-1 + 2i$ are at distance 3 from the centre.
:::

::: q mcq d1 id=arg-15 sec=7 kind=detail
To decide which side of a boundary an inequality describes, which method does the lesson recommend?
- [ ] Always shade inside circles and above lines
- [x] Substitute an easy test point into the inequality
- [ ] Differentiate the boundary equation
- [ ] Shade the side containing the larger argument
- [ ] Use the discriminant of the boundary equation
--- explanation
A test point (often $0$, or a centre, or one of the given points) settles the side immediately. "Inside" and "above" rules fail for many regions, such as $|z - a| > r$.
:::

::: q numeric d1 id=arg-16 sec=8 answer=7 tol=0
The complex number $z$ satisfies $|z - 3 - 4i| = 2$. Find the greatest value of $|z|$.
--- explanation
The centre $3 + 4i$ is at distance 5 from the origin, so $|z|_{\max} = 5 + 2 = 7$, at $\frac{21}{5} + \frac{28}{5}i$.
:::

::: q numeric d2 id=arg-17 sec=8 kind=detail answer=1.339 tol=0.005
In worked example 4, $|z - 3 - 4i| \leq 2$. Find the greatest value of $\arg z$, in radians to 3 decimal places.
--- explanation
$\tan^{-1}\frac43 + \sin^{-1}\frac25 \approx 0.9273 + 0.4115 = 1.339$ (to 3 decimal places; 1.34 to 3 significant figures).
:::

::: q mcq d2 id=arg-18 sec=8 kind=detail
For a circle with centre $c$ at distance $d$ from the origin and radius $r < d$, the extreme values of $\arg z$ are $\arg c \pm \beta$. What is $\beta$?
- [ ] $\tan^{-1}\frac{r}{d}$
- [x] $\sin^{-1}\frac{r}{d}$
- [ ] $\cos^{-1}\frac{r}{d}$
- [ ] $\frac{r}{d}$
- [ ] $\tan^{-1}\frac{d}{r}$
--- explanation
The tangent from the origin meets the radius at a right angle, so $d$ is the hypotenuse and $r$ the opposite side: $\sin\beta = \frac{r}{d}$. $\tan^{-1}\frac{r}{d}$ would be right only if the right angle were at the centre.
:::

::: q numeric d2 id=arg-19 sec=9 answer=4 tol=0
The locus $|z| = 2|z - 3|$ is a circle. Its centre is the real number $c$. Find $c$.
--- explanation
Squaring: $x^2 + y^2 = 4(x - 3)^2 + 4y^2$, which simplifies to $x^2 + y^2 - 8x + 12 = 0$, that is $(x - 4)^2 + y^2 = 4$. Centre 4, radius 2.
:::

::: q mcq d3 id=arg-20 sec=9
Which describes the locus $\arg\left(\frac{z - 2}{z + 2}\right) = \frac{\pi}{2}$?
- [ ] The whole circle $|z| = 2$
- [x] The upper semicircle of $|z| = 2$, excluding $\pm 2$
- [ ] The lower semicircle of $|z| = 2$, excluding $\pm 2$
- [ ] The imaginary axis
- [ ] The half-line from $2$ at angle $\frac{\pi}{2}$
--- explanation
The segment from $-2$ to $2$ subtends a right angle, so $z$ is on the circle with that diameter. Testing $z = 2i$ gives $\frac{2i - 2}{2i + 2} = i$, argument $\frac{\pi}{2}$; testing $-2i$ gives $-i$, argument $-\frac{\pi}{2}$. So only the upper semicircle, and the ends are excluded because the fraction is $0$ or undefined there.
:::

::: q mcq d2 id=arg-21 sec=9 kind=detail
In which specification are loci of the form $|z - a| = k|z - b|$ and $\arg\left(\frac{z - a}{z - b}\right) = \theta$ explicitly required?
- [ ] AQA 7367 compulsory content
- [ ] OCR H245 pure core
- [x] Pearson Edexcel 9FM0 Further Pure 2 option
- [ ] Pearson Edexcel 9FM0 Core Pure
- [ ] The TMUA specification
--- explanation
They are in Edexcel's Further Pure 2 option, alongside transformations of the complex plane. The core content of all three boards covers the circle, perpendicular bisector and half-line.
:::

::: q mcq d1 id=arg-22 sec=10
A question asks for the Cartesian equation of $|z - 1 + i| = |z - 3i|$. What is the expected first step?
- [ ] Take arguments of both sides
- [x] Write $z = x + iy$ and square both sides
- [ ] Divide both sides by $z$
- [ ] Find the conjugate of both sides
- [ ] Sketch a circle with centre $1 - i$
--- explanation
Substituting $z = x + iy$ and squaring removes the square roots in the moduli; the squared line is usually the method mark. The locus is a perpendicular bisector, not a circle.
:::

::: q written d2 id=arg-23 sec=5 marks=5
The points $A$ and $B$ represent $1 - i$ and $3i$.
(a) Find a Cartesian equation of the locus $|z - 1 + i| = |z - 3i|$.
(b) Show that your line passes through the midpoint of $AB$ and is perpendicular to $AB$.
--- markscheme
- M1 Substitutes $z = x + iy$ and squares: $(x - 1)^2 + (y + 1)^2 = x^2 + (y - 3)^2$.
- A1 Simplifies to $2x - 8y + 7 = 0$ (or $y = \frac14 x + \frac78$).
- B1 Finds the midpoint $\frac12 + i$ and shows it satisfies the equation.
- M1 Gradient of $AB$ is $-4$.
- A1 Product of gradients $\frac14 \times (-4) = -1$, so perpendicular, with conclusion.
--- model
(a) $(x - 1)^2 + (y + 1)^2 = x^2 + (y - 3)^2$ gives $-2x + 1 + 2y + 1 = -6y + 9$, so $-2x + 8y - 7 = 0$, that is $2x - 8y + 7 = 0$, or $y = \frac14 x + \frac78$. (b) The midpoint of $AB$ is $\frac{(1 - i) + 3i}{2} = \frac12 + i$, the point $(\frac12, 1)$; and $\frac14 \times \frac12 + \frac78 = 1$, so it lies on the line. The gradient of $AB$ is $\frac{3 - (-1)}{0 - 1} = -4$, and $\frac14 \times (-4) = -1$, so the line is perpendicular to $AB$. Hence it is the perpendicular bisector of $AB$.
--- explanation
Expanding: $x^2 - 2x + 1 + y^2 + 2y + 1 = x^2 + y^2 - 6y + 9$.
:::

::: q written d3 id=arg-24 sec=8 marks=6
The complex number $z$ satisfies $|z - 6i| \leq 3$.
(a) Sketch the region in an Argand diagram.
(b) Find the least value of $|z|$ and the greatest value of $\arg z$, giving exact answers.
(c) Find, in the form $a + bi$, the value of $z$ in the region for which $\arg z$ is greatest.
--- markscheme
- B1 Closed disc with centre $6i$ and radius 3, boundary solid, inside shaded.
- B1 Least $|z| = 6 - 3 = 3$.
- M1 Uses $\sin\beta = \frac{3}{6}$ for the tangent angle, $\beta = \frac{\pi}{6}$.
- A1 Greatest $\arg z = \frac{\pi}{2} + \frac{\pi}{6} = \frac{2\pi}{3}$.
- M1 Point of contact at distance $\sqrt{36 - 9} = 3\sqrt3$ from $0$ along direction $\frac{2\pi}{3}$.
- A1 $z = 3\sqrt3\left(\cos\frac{2\pi}{3} + i\sin\frac{2\pi}{3}\right) = -\frac{3\sqrt3}{2} + \frac92 i$.
--- model
(a) A solid circle with centre $6i$ and radius 3, touching neither axis, with the inside shaded. (b) The centre is at distance 6 from the origin, so the least value of $|z|$ is $6 - 3 = 3$ (at $3i$). The tangents from $0$ make an angle $\beta$ with the imaginary axis where $\sin\beta = \frac36$, so $\beta = \frac{\pi}{6}$. The greatest argument is $\frac{\pi}{2} + \frac{\pi}{6} = \frac{2\pi}{3}$. (c) The tangent length is $\sqrt{6^2 - 3^2} = 3\sqrt3$, so the point of contact is $3\sqrt3\left(\cos\frac{2\pi}{3} + i\sin\frac{2\pi}{3}\right) = -\frac{3\sqrt3}{2} + \frac{9}{2}i$.
--- explanation
Check: $\left|-\frac{3\sqrt3}{2} + \frac92 i - 6i\right| = \left|-\frac{3\sqrt3}{2} - \frac32 i\right| = \sqrt{\frac{27}{4} + \frac94} = 3$, so the point is on the circle.
:::

::: q written d3 id=arg-25 sec=9 marks=5
Show that the locus $|z - 1| = 3|z + 1|$ is a circle, and find its centre and radius.
--- markscheme
- M1 Substitutes $z = x + iy$ and squares: $(x - 1)^2 + y^2 = 9\big((x + 1)^2 + y^2\big)$.
- A1 Simplifies to $8x^2 + 8y^2 + 20x + 8 = 0$ or $x^2 + y^2 + \frac52 x + 1 = 0$.
- M1 Completes the square in $x$.
- A1 Centre $-\frac54$.
- A1 Radius $\frac34$.
--- model
With $z = x + iy$: $(x - 1)^2 + y^2 = 9(x + 1)^2 + 9y^2$, so $x^2 - 2x + 1 + y^2 = 9x^2 + 18x + 9 + 9y^2$, giving $8x^2 + 8y^2 + 20x + 8 = 0$, that is $x^2 + y^2 + \frac52 x + 1 = 0$. Completing the square: $\left(x + \frac54\right)^2 + y^2 = \frac{25}{16} - 1 = \frac{9}{16}$. This is a circle with centre $-\frac54$ and radius $\frac34$.
--- explanation
Check with the real-axis crossings $-2$ and $-\frac12$: their midpoint is $-\frac54$ and half their distance apart is $\frac34$.
:::
