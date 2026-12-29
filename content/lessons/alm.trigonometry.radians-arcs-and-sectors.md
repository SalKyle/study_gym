---
id: alm.trigonometry.radians-arcs-and-sectors
title: Radians, arcs and sectors
version: 1
updated: 2026-12-29
minutes: 130
---
# Objectives
- Define the radian from the geometry of a circle, and convert fluently between degrees and radians, exactly in multiples of $\pi$ and as decimals.
- Give the exact values of $\sin$, $\cos$ and $\tan$ at $0$, $\tfrac{\pi}{6}$, $\tfrac{\pi}{4}$, $\tfrac{\pi}{3}$, $\tfrac{\pi}{2}$, $\pi$ and their multiples, and sketch the trig graphs with the $x$-axis in radians.
- Derive and use the arc length formula $s = r\theta$ and the sector area formula $A = \tfrac12 r^2\theta$.
- Find chord lengths, the area of a segment $\tfrac12 r^2(\theta - \sin\theta)$ and the perimeter of a segment, and combine sectors, triangles and segments in compound shapes.
- Set up and solve equations from given arc lengths, perimeters and areas, including ones such as $\theta - \sin\theta = k$ that need a numerical method.
- Explain why calculus uses radians: in radians the gradient of $y = \sin x$ at the origin is exactly 1, and $\tfrac{\mathrm d}{\mathrm dx}\sin x = \cos x$.

# Prerequisites
- Trig ratios, sine and cosine rules (the previous lesson): the unit-circle definitions, exact values in degrees, the symmetries, and the area formula $\tfrac12 ab\sin C$.
- Circumference $2\pi r$ and area $\pi r^2$ of a circle, and working with $\pi$ exactly.
- Solving simultaneous equations by substitution and quadratics by factorising.
- Helpful but not essential: the change-of-sign idea for locating a root (the numerical methods lesson develops it fully).

# Why radians matter
Degrees are a human convention. The Babylonians split a full turn into 360 parts, probably because 360 has many factors and is close to the number of days in a year. Nothing in the geometry of a circle picks out 360. The **radian** is the angle measure that the circle itself chooses: it measures an angle by the length of arc it cuts off on a circle of radius 1. Once you measure angles that way, three things become simpler at once:

1. **Arc length and sector area lose their awkward constants.** In degrees the arc of a sector is $\tfrac{\theta}{360} \times 2\pi r$; in radians it is just $r\theta$.
2. **Small angles behave simply.** For small $\theta$ in radians, $\sin\theta \approx \theta$. That is the small angle approximation, the next lesson in this unit, and it is false in degrees.
3. **Calculus works.** The derivative of $\sin x$ is $\cos x$ only when $x$ is in radians. Every result about differentiating and integrating trigonometric functions, and every Taylor series you meet later, assumes radians.

So from here on, A-level trigonometry is mostly done in radians, and an angle written without a degree sign, such as $\theta = 0.8$ or $x = \tfrac{\pi}{3}$, is in radians. For a computer scientist this is already familiar: every programming language's `sin` and `cos` take radians, and a classic bug is passing degrees to them.

**Where it is examined.** The specifications use almost identical words, "work with radian measure, including use for arc length and area of sector", but they place it differently.

- **AQA 7357**, statement E1: radian measure is in the full A level but **not** the AS (7356), and E3 lists the exact values in radians ($0$, $\tfrac{\pi}{6}$, $\tfrac{\pi}{4}$, $\tfrac{\pi}{3}$, $\tfrac{\pi}{2}$, $\pi$ and multiples).
- **Edexcel 9MA0**, Topic 5.1: in the full A level; the AS course works in degrees.
- **OCR H240**, statement 1.05d: in the **AS** content as well as the A level, with the guidance that learners should know $s = r\theta$ and $A = \tfrac12 r^2\theta$ and be able to convert between degrees and radians.

Questions are typically 4 to 8 marks: find the perimeter or area of a shaded region; show that an angle satisfies an equation; find the radius given an area and a perimeter. Radians then appear everywhere else in the A level: trig equations on intervals such as $0 \le x \le 2\pi$, calculus of trig functions, and mechanics problems with circular motion in Further Mathematics.

Pause and predict: a full turn is how many radians? (A full turn sweeps out the whole circumference, $2\pi r$, which is $2\pi$ radius-lengths. So a full turn is $2\pi$ radians, a half turn is $\pi$ radians and a right angle is $\tfrac{\pi}{2}$.)

# The radian
**Definition.** Draw a circle of radius $r$ centred at $O$. An angle at $O$ of **one radian** is the angle subtended by an arc whose length is equal to the radius. More generally, the angle in radians is
$$\theta = \frac{\text{arc length}}{\text{radius}} = \frac{s}{r}.$$
Because it is a length divided by a length, a radian measure is a pure number: the unit "rad" is often left out entirely. This is also why it does not matter which circle you use. All circles are similar, so doubling the radius doubles the arc cut off by the same angle, and the ratio $\tfrac{s}{r}$ is unchanged.

::: viz svg | One radian: the arc from $A$ to $B$ has the same length as the radius $r$. Use the picture to estimate the angle: it is a little less than $60^\circ$, because the straight chord $AB$ is shorter than the curved arc, so the triangle $OAB$ is slightly narrower than equilateral. In fact one radian is about $57.3^\circ$.
<svg viewBox="0 0 320 240" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="14">
  <circle cx="120" cy="140" r="100" fill="none" stroke="currentColor" stroke-width="1.5" stroke-opacity="0.5"/>
  <path d="M120,140 L220,140 A100,100 0 0,0 174.0,55.9 Z" fill="currentColor" fill-opacity="0.15" stroke="none"/>
  <line x1="120" y1="140" x2="220" y2="140" stroke="currentColor" stroke-width="2"/>
  <line x1="120" y1="140" x2="174.0" y2="55.9" stroke="currentColor" stroke-width="2"/>
  <path d="M220,140 A100,100 0 0,0 174.0,55.9" fill="none" stroke="currentColor" stroke-width="4"/>
  <line x1="220" y1="140" x2="174.0" y2="55.9" stroke="currentColor" stroke-width="1" stroke-dasharray="4 4"/>
  <path d="M145,140 A25,25 0 0,0 133.5,119.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <text x="148" y="128" fill="currentColor">1 rad</text>
  <text x="104" y="158" fill="currentColor">O</text>
  <text x="226" y="150" fill="currentColor">A</text>
  <text x="176" y="48" fill="currentColor">B</text>
  <text x="166" y="158" fill="currentColor">r</text>
  <text x="130" y="96" fill="currentColor">r</text>
  <text x="212" y="88" fill="currentColor">arc = r</text>
</svg>
:::

**Converting.** A full turn is $360^\circ$ and also $2\pi$ radians, so
$$\pi \text{ radians} = 180^\circ.$$
Everything follows from this one line:

- degrees to radians: multiply by $\dfrac{\pi}{180}$;
- radians to degrees: multiply by $\dfrac{180}{\pi}$;
- $1 \text{ radian} = \dfrac{180^\circ}{\pi} \approx 57.30^\circ$, and $1^\circ = \dfrac{\pi}{180} \approx 0.01745$ radians.

Learn the common angles so well that you never convert them:

| degrees | $30^\circ$ | $45^\circ$ | $60^\circ$ | $90^\circ$ | $120^\circ$ | $135^\circ$ | $150^\circ$ | $180^\circ$ | $270^\circ$ | $360^\circ$ |
|---|---|---|---|---|---|---|---|---|---|---|
| radians | $\tfrac{\pi}{6}$ | $\tfrac{\pi}{4}$ | $\tfrac{\pi}{3}$ | $\tfrac{\pi}{2}$ | $\tfrac{2\pi}{3}$ | $\tfrac{3\pi}{4}$ | $\tfrac{5\pi}{6}$ | $\pi$ | $\tfrac{3\pi}{2}$ | $2\pi$ |

A useful way to think: $\tfrac{\pi}{6}$ is "one twelfth of a turn", $\tfrac{\pi}{4}$ "one eighth", $\tfrac{\pi}{3}$ "one sixth". To convert $210^\circ$, notice $210 = 7 \times 30$, so $210^\circ = \tfrac{7\pi}{6}$. To convert $\tfrac{5\pi}{4}$, replace $\pi$ by $180^\circ$: $\tfrac{5 \times 180^\circ}{4} = 225^\circ$.

**Decimal radians.** Not every angle is a nice multiple of $\pi$. An angle of 2 radians is $\tfrac{360^\circ}{\pi} \approx 114.6^\circ$, an obtuse angle. An angle of 3 radians is just less than $\pi$, so just less than a half turn ($171.9^\circ$). An angle of 7 radians is more than a full turn, because $2\pi \approx 6.283$. Having this sense of size lets you catch errors: a sector angle of 8 radians is impossible in a single sector, because it is more than a full turn.

Pause and predict: is $\sin 2$ (in radians) positive or negative? (2 radians is about $114.6^\circ$, in the second quadrant, so $\sin 2 > 0$; indeed $\sin 2 \approx 0.909$. But $\cos 2 < 0$.)

# Exact values and graphs in radians
Nothing about the functions changes; only the labels on the angle do. The unit-circle definitions from the previous lesson hold word for word: turn anticlockwise from $(1, 0)$ through $\theta$ radians; the point reached is $(\cos\theta, \sin\theta)$.

**Exact values.** Relabel the degree table:

| $\theta$ | $0$ | $\tfrac{\pi}{6}$ | $\tfrac{\pi}{4}$ | $\tfrac{\pi}{3}$ | $\tfrac{\pi}{2}$ | $\pi$ |
|---|---|---|---|---|---|---|
| $\sin\theta$ | $0$ | $\tfrac12$ | $\tfrac{\sqrt2}{2}$ | $\tfrac{\sqrt3}{2}$ | $1$ | $0$ |
| $\cos\theta$ | $1$ | $\tfrac{\sqrt3}{2}$ | $\tfrac{\sqrt2}{2}$ | $\tfrac12$ | $0$ | $-1$ |
| $\tan\theta$ | $0$ | $\tfrac{\sqrt3}{3}$ | $1$ | $\sqrt3$ | undefined | $0$ |

**Symmetries in radians.** Replace $180^\circ$ by $\pi$ and $360^\circ$ by $2\pi$:
$$\sin(\pi - \theta) = \sin\theta, \quad \cos(\pi - \theta) = -\cos\theta, \quad \sin(\pi + \theta) = -\sin\theta, \quad \cos(2\pi - \theta) = \cos\theta, \quad \tan(\pi + \theta) = \tan\theta.$$
The four-step method for an exact value is unchanged: quadrant, reference angle, special-triangle value, sign. For example, $\tfrac{7\pi}{6} = \pi + \tfrac{\pi}{6}$ is in the third quadrant (cosine negative) with reference angle $\tfrac{\pi}{6}$, so $\cos\tfrac{7\pi}{6} = -\tfrac{\sqrt3}{2}$. And $\tfrac{5\pi}{3} = 2\pi - \tfrac{\pi}{3}$ is in the fourth quadrant (sine negative), so $\sin\tfrac{5\pi}{3} = -\tfrac{\sqrt3}{2}$.

A fast way to place an angle like $\tfrac{11\pi}{6}$: compare the numerator with the denominator. Since $\tfrac{12\pi}{6} = 2\pi$, the angle $\tfrac{11\pi}{6}$ is one sixth of $\pi$ short of a full turn, in the fourth quadrant with reference angle $\tfrac{\pi}{6}$.

**Graphs.** With the $x$-axis in radians:

- $y = \sin x$ has period $2\pi$, zeros at $0, \pm\pi, \pm 2\pi, \ldots$, a maximum of 1 at $\tfrac{\pi}{2}$ and a minimum of $-1$ at $\tfrac{3\pi}{2}$;
- $y = \cos x$ has period $2\pi$, zeros at $\pm\tfrac{\pi}{2}, \pm\tfrac{3\pi}{2}, \ldots$ and maximum 1 at $0$;
- $y = \tan x$ has period $\pi$, zeros at multiples of $\pi$ and vertical asymptotes at $x = \pm\tfrac{\pi}{2}, \pm\tfrac{3\pi}{2}, \ldots$

On a radian axis, the graphs look the same as in degrees but squeezed: $2\pi \approx 6.28$ units for a full cycle instead of 360. When you sketch, label the axis with multiples of $\tfrac{\pi}{2}$, not decimals.

**Solving with symmetry, in radians.** The equation $\sin x = \tfrac12$ for $0 \le x \le 2\pi$ has the principal solution $x = \tfrac{\pi}{6}$ and the symmetric one $x = \pi - \tfrac{\pi}{6} = \tfrac{5\pi}{6}$. The lesson on solving trig equations develops this fully; for now, notice the two solutions add to $\pi$, which is the radian form of the ambiguous-case fact $\sin(180^\circ - \theta) = \sin\theta$.

Pause and predict: what is $\tan\tfrac{3\pi}{4}$? ($\tfrac{3\pi}{4} = \pi - \tfrac{\pi}{4}$, second quadrant, tangent negative there: $-1$.)

# Arc length
**The formula.** For a sector of a circle with radius $r$ and angle $\theta$ radians at the centre, the arc length is
$$s = r\theta.$$

**Derivation 1, from the definition.** The radian measure was defined as $\theta = \tfrac{s}{r}$. Multiply by $r$. That is all: the formula is the definition rearranged, and this is the deepest reason radians are natural.

**Derivation 2, by proportion.** The arc is the same fraction of the whole circumference as the angle is of the full turn. A full turn is $2\pi$ radians and the full circumference is $2\pi r$, so
$$s = \frac{\theta}{2\pi} \times 2\pi r = r\theta.$$
In degrees the same argument gives $s = \tfrac{\theta}{360} \times 2\pi r = \tfrac{\pi r\theta}{180}$. The factor $\tfrac{\pi}{180}$ is exactly the price of measuring in degrees.

**Using it three ways.** The formula links three quantities, so a question can ask for any one of them.

- Find $s$: radius 5 cm, angle 1.2 radians gives $s = 5 \times 1.2 = 6$ cm.
- Find $\theta$: an arc of 10 cm on a circle of radius 4 cm subtends $\theta = \tfrac{10}{4} = 2.5$ radians.
- Find $r$: an arc of $3\pi$ cm subtending $\tfrac{\pi}{4}$ has $r = \tfrac{3\pi}{\pi/4} = 12$ cm.

**The perimeter of a sector** is two radii plus the arc:
$$P = 2r + r\theta = r(2 + \theta).$$
A common slip is to give only the arc when the question asks for the perimeter. Read whether the question wants the arc, the perimeter of the sector, or the perimeter of some other region.

**Major and minor.** Two radii split a circle into a **minor sector** (angle $\theta < \pi$) and a **major sector** (angle $2\pi - \theta$). The major arc is $r(2\pi - \theta)$. If a question says "the major arc", subtract from the full turn first.

**Angular speed.** The formula $s = r\theta$ also explains how rotation turns into motion. If a wheel turns through $\theta$ radians, a point on its rim moves a distance $r\theta$. So if the wheel turns at a steady **angular speed** of $\omega$ radians per second, the rim moves at speed $v = r\omega$. A wheel of radius 0.3 m turning at 45 revolutions per minute has $\omega = \tfrac{45 \times 2\pi}{60} = 1.5\pi \approx 4.71$ radians per second, so its rim moves at $0.3 \times 4.71 = 1.41$ m s$^{-1}$. In degrees the same calculation needs the factor $\tfrac{\pi}{180}$ again; in radians it is one multiplication. This is the bridge to circular motion in Further Mathematics mechanics.

Pause and predict: on a circle of radius 9 cm, an arc has length equal to the diameter. What angle does it subtend? ($s = 18 = 9\theta$, so $\theta = 2$ radians, about $114.6^\circ$. Any arc equal to the diameter subtends 2 radians, whatever the circle.)

# Sector area
**The formula.** A sector with radius $r$ and angle $\theta$ radians has area
$$A = \tfrac12 r^2\theta.$$

**Derivation 1, by proportion.** The sector is the fraction $\tfrac{\theta}{2\pi}$ of the whole disc, which has area $\pi r^2$:
$$A = \frac{\theta}{2\pi} \times \pi r^2 = \tfrac12 r^2\theta.$$

**Derivation 2, by slicing.** This second derivation explains the shape of the formula and previews integration. Cut the sector into $n$ thin sectors, each of angle $\tfrac{\theta}{n}$. Each thin sector is nearly a triangle with two sides $r$ and included angle $\tfrac{\theta}{n}$, so its area is about $\tfrac12 r^2\sin\tfrac{\theta}{n}$. Adding the $n$ pieces gives about $\tfrac12 r^2 \cdot n\sin\tfrac{\theta}{n}$. As $n$ grows, the angle $\tfrac{\theta}{n}$ is small and $\sin\tfrac{\theta}{n} \approx \tfrac{\theta}{n}$ (in radians), so the total tends to $\tfrac12 r^2 \cdot n \cdot \tfrac{\theta}{n} = \tfrac12 r^2\theta$. The approximation $\sin x \approx x$ for small $x$ is exactly what radians buy you, as the last teaching section explains. You can check the convergence numerically: with $\theta = 1$ and $n = 10$, $n\sin\tfrac{\theta}{n} = 10\sin 0.1 = 0.99833$, already within 0.2% of 1.

**A third way to remember it: compare with a triangle.** The arc length is $s = r\theta$, so
$$A = \tfrac12 r^2\theta = \tfrac12 r \cdot (r\theta) = \tfrac12 \times r \times s.$$
A sector is like a triangle whose "base" is the arc $s$ and whose "height" is the radius $r$. Unrolling a very thin sector really does give something close to a triangle, which is why the formula has the familiar half.

**Using it.**

- Radius 6 cm and angle $\tfrac{\pi}{3}$: $A = \tfrac12 \times 36 \times \tfrac{\pi}{3} = 6\pi \approx 18.85$ cm$^2$.
- Area 30 cm$^2$ and radius 5 cm: $30 = \tfrac12 \times 25 \times \theta$, so $\theta = 2.4$ radians.
- In degrees the formula is $A = \tfrac{\theta}{360}\pi r^2$; the radian version is cleaner and is the one the specifications name.

::: viz plot x=0:6.4 y=-1:42 | Arc length $r\theta$, sector area $\tfrac12 r^2\theta$ and segment area $\tfrac12 r^2(\theta - \sin\theta)$ plotted against the angle θ (the x-axis, in radians, up to a full turn $2\pi \approx 6.28$). Start with r = 3 and read the sector area at $\theta = 2\pi$: it is $\pi r^2 \approx 28.3$, the whole disc. Notice the arc and sector graphs are straight lines through the origin, but the segment curve starts flat, because for small θ the triangle takes up almost all of the sector. Then drag the level k to 10 and estimate the angle whose segment has area 10 (it is about 2.67 radians).
y = r*x
y = 0.5*r^2*x
y = 0.5*r^2*(x - sin(x))
y = k
param r = 3 [1, 3.5]
param k = 10 [0, 40]
:::

Pause and predict: a sector has radius 10 cm and area $25\pi$ cm$^2$. What fraction of the circle is it, and what is its angle? ($25\pi$ is a quarter of $100\pi$, so it is a quarter-circle and the angle is $\tfrac{\pi}{2}$; check: $\tfrac12 \times 100 \times \tfrac{\pi}{2} = 25\pi$.)

# Chords, triangles and segments
**The chord.** The straight line joining the ends $A$ and $B$ of an arc is a **chord**. The triangle $OAB$ is isosceles with two sides $r$ and apex angle $\theta$. The perpendicular from $O$ bisects the chord and the angle (the circle property from the circles lesson), giving two right-angled triangles with hypotenuse $r$ and angle $\tfrac{\theta}{2}$. So
$$AB = 2r\sin\frac{\theta}{2}.$$
The cosine rule gives the same result in another form: $AB^2 = r^2 + r^2 - 2r^2\cos\theta = 2r^2(1 - \cos\theta)$. (The two agree because $1 - \cos\theta = 2\sin^2\tfrac{\theta}{2}$, a double angle formula you will meet later in the unit.)

**The triangle $OAB$** has area $\tfrac12 r^2\sin\theta$, from the formula $\tfrac12 ab\sin C$ with both sides $r$.

**The segment.** A **segment** is the region between a chord and its arc. The minor segment is the sector minus the triangle:
$$\text{segment area} = \tfrac12 r^2\theta - \tfrac12 r^2\sin\theta = \tfrac12 r^2(\theta - \sin\theta).$$
This formula is valid for every $0 < \theta < 2\pi$, which is not obvious, so it is worth proving carefully.

::: viz steps | Why the segment formula $\tfrac12 r^2(\theta - \sin\theta)$ holds for every angle, including reflex ones. Predict each step before revealing it; the key is that $\sin\theta$ turns negative when $\theta > \pi$.
**Case $0 < \theta < \pi$.** The segment is the sector with the triangle $OAB$ removed. The triangle has area $\tfrac12 r^2\sin\theta > 0$, so
$$\text{segment} = \tfrac12 r^2\theta - \tfrac12 r^2\sin\theta.$$
--- step
**Case $\theta = \pi$.** The chord is a diameter and the triangle is flat: $\sin\pi = 0$, so the segment is the semicircle $\tfrac12 r^2\pi$. The formula still works.
--- step
**Case $\pi < \theta < 2\pi$.** Now the arc is a major arc, and the segment between it and the chord **contains** the triangle $OAB$. The segment is the reflex sector **plus** the triangle. The triangle's angle at $O$ is the non-reflex angle $2\pi - \theta$, so its area is $\tfrac12 r^2\sin(2\pi - \theta) = -\tfrac12 r^2\sin\theta$, which is positive because $\sin\theta < 0$ here.
--- step
**Combine.** Segment $= \tfrac12 r^2\theta + \left(-\tfrac12 r^2\sin\theta\right) = \tfrac12 r^2(\theta - \sin\theta)$: the same formula. The sign of $\sin\theta$ automatically switches between subtracting and adding the triangle.
--- step
**Check with a whole circle.** The minor segment for $\theta$ plus the major segment for $2\pi - \theta$ should make the whole disc:
$$\tfrac12 r^2(\theta - \sin\theta) + \tfrac12 r^2\big(2\pi - \theta - \sin(2\pi - \theta)\big) = \tfrac12 r^2(2\pi) = \pi r^2. \qquad\checkmark$$
:::

**The perimeter of a segment** is the arc plus the chord:
$$P = r\theta + 2r\sin\frac{\theta}{2}.$$

**Worked numerically.** For $r = 4$ and $\theta = \tfrac{\pi}{2}$: the sector is $\tfrac12 \times 16 \times \tfrac{\pi}{2} = 4\pi$, the triangle is $\tfrac12 \times 16 \times 1 = 8$, so the segment is $4\pi - 8 \approx 4.566$. The chord is $2 \times 4 \sin\tfrac{\pi}{4} = 4\sqrt2$, and the segment's perimeter is $2\pi + 4\sqrt2 \approx 11.94$.

**A calculator warning that costs marks every year.** In $\tfrac12 r^2(\theta - \sin\theta)$, the $\theta$ outside the sine is a number of radians, and the $\sin\theta$ must be evaluated in **radian mode**. A student in degree mode computes $\sin(1.2^\circ)$ instead of $\sin(1.2)$ and gets a segment almost as large as the sector.

Pause and predict: for a very small angle $\theta$, is the segment a large or a small fraction of the sector? (Small: the chord nearly lies on the arc, so the triangle fills almost all of the sector. This is the "flat start" of the segment curve in the graph above, and it is the small angle approximation again: $\theta - \sin\theta$ is tiny compared with $\theta$.)

# Problem solving with sectors and segments
Exam questions rarely ask for one formula. They give a compound shape or a condition and expect you to build an equation.

**Compound shapes: add and subtract.** Shaded regions are almost always one of:

- a sector minus a triangle (a segment);
- a triangle or kite minus a sector (the region between two tangents and an arc);
- a large sector minus a small sector with the same angle (an annular sector, like a slice of a ring);
- two overlapping segments (the lens where two circles overlap).

Write the plan in words first, for example "shaded area = area of kite $OATB$ minus area of sector $OAB$", then fill in each part. Examiners award method marks for a correct plan even if a later number slips.

**Tangent regions.** If tangents from an external point $T$ touch a circle at $A$ and $B$, then $OA \perp AT$ and $OB \perp BT$ (the tangent-radius property). The kite $OATB$ is two congruent right-angled triangles, and the region between the tangents and the minor arc is kite minus sector.

**Building equations from conditions.**

- *Given the perimeter and the area of a sector*, write $2r + r\theta = P$ and $\tfrac12 r^2\theta = A$. Eliminate $\theta$ using $r\theta = P - 2r$: then $\tfrac12 r(P - 2r) = A$, a quadratic in $r$. Check each root gives $0 < \theta \le 2\pi$.
- *Given that two areas are equal* (for example, the segment equals the triangle, or a sector equals a fixed fraction of the circle), the radius often cancels and you get an equation in $\theta$ alone.
- *Given an arc equals a chord ratio or similar*, again the radius cancels.

**Equations that need a numerical method.** Conditions on segments lead to equations such as
$$\theta - \sin\theta = k,$$
which mix $\theta$ with $\sin\theta$ and have no algebraic solution. The method is: rearrange to $f(\theta) = 0$, show a **change of sign** on a short interval to locate the root, then refine by an iteration such as $\theta_{n+1} = \sin\theta_n + k$ or by Newton-Raphson. Examiners give the iteration formula, so your job is to show the sign change with a conclusion, iterate accurately and quote the answer to the accuracy asked. The numerical methods lesson treats these methods in full; this topic is where they most often appear.

**Annular sectors.** A slice of a ring, such as the region swept by a windscreen wiper blade, lies between two arcs with the same centre and the same angle $\theta$, of radii $R$ and $r$ with $R > r$. Its area is the difference of two sectors, and its perimeter is two arcs plus two straight edges of length $R - r$:
$$\text{area} = \tfrac12 R^2\theta - \tfrac12 r^2\theta = \tfrac12(R^2 - r^2)\theta, \qquad \text{perimeter} = (R + r)\theta + 2(R - r).$$
For a wiper whose blade runs from 4 cm to 7 cm from the pivot and turns through 0.8 radians, the area wiped is $\tfrac12(49 - 16)(0.8) = 13.2$ cm$^2$ and the perimeter of the wiped region is $11 \times 0.8 + 6 = 14.8$ cm. Notice that the area factorises as $\tfrac12(R - r)(R + r)\theta$: the width of the ring times the arc length along the middle circle of radius $\tfrac{R + r}{2}$. That second form is a quick check, and it is the same "strip width times length" idea that integration makes precise.

**The lens where two circles overlap.** Two circles of radius 5 cm have centres $P$ and $Q$ that are 6 cm apart. They meet at two points $X$ and $Y$, and the overlap is a lens made of two equal segments, one from each circle, sharing the chord $XY$. To find its area:

1. *Find the angle.* Triangle $PXQ$ has sides 5, 5 and 6, so the perpendicular from $X$ to $PQ$ meets it at the midpoint $M$, with $PM = 3$. In the right-angled triangle $PMX$, $\cos(\angle XPM) = \tfrac35$, so the angle $XPY$ subtended by the chord at $P$ is $\theta = 2\cos^{-1}\tfrac35 = 1.8546$ radians.
2. *Find one segment.* $\tfrac12 \times 25(\theta - \sin\theta)$, where $\sin\theta = 2 \times \tfrac45 \times \tfrac35 = 0.96$ exactly, from the 3-4-5 triangle.
3. *Double it.* The lens has area $25(1.8546 - 0.96) = 22.36$ cm$^2$.

The set-up is the same as in the chord question at the end of this lesson: a chord of length 8 in a circle of radius 5. Spotting that two different-looking problems share one triangle is exactly the skill that unstructured A-level questions reward.

**Sense checks.** An angle in a single sector must lie between 0 and $2\pi$. A segment cannot have a larger area than its sector unless the angle is reflex. A radius must be positive. If an answer breaks any of these, recheck the set-up rather than the arithmetic.

Pause and predict: a sector has perimeter 30 cm and area 50 cm$^2$. How many sectors fit? (From $\tfrac12 r(30 - 2r) = 50$, $r^2 - 15r + 50 = 0$, so $r = 5$ or $10$. Then $\theta = \tfrac{30 - 2r}{r}$ is $4$ or $1$. Both angles are less than $2\pi \approx 6.28$, so both sectors exist.)

# Why calculus needs radians
This section explains the payoff that makes the whole A level switch to radians.

**The key limit.** For a small angle $\theta$ in radians, look at the unit circle. The arc from $(1, 0)$ to $P = (\cos\theta, \sin\theta)$ has length $\theta$, and the height of $P$ above the axis is $\sin\theta$. For small $\theta$, the arc is nearly straight and nearly vertical, so the height and the arc are nearly equal:
$$\sin\theta \approx \theta, \qquad\text{and in fact}\qquad \frac{\sin\theta}{\theta} \to 1 \text{ as } \theta \to 0.$$
A careful proof compares three areas. For $0 < \theta < \tfrac{\pi}{2}$, the triangle $O$, $(1, 0)$, $P$ sits inside the sector, which sits inside the right-angled triangle with legs 1 and $\tan\theta$. So
$$\tfrac12\sin\theta < \tfrac12\theta < \tfrac12\tan\theta.$$
Dividing by $\tfrac12\sin\theta$ gives $1 < \tfrac{\theta}{\sin\theta} < \tfrac{1}{\cos\theta}$, and since $\cos\theta \to 1$, the ratio $\tfrac{\theta}{\sin\theta}$ is squeezed to 1. Notice the sector area $\tfrac12\theta$ in the middle: the proof only works because the sector formula is so simple in radians.

**Numerically.** $\sin 0.1 = 0.099833$, $\sin 0.01 = 0.0099998$: the ratio $\tfrac{\sin\theta}{\theta}$ is $0.99833$ and then $0.99998$. In degrees, by contrast, $\sin 1^\circ = 0.017452$, so $\tfrac{\sin x^\circ}{x}$ tends to $\tfrac{\pi}{180} \approx 0.01745$, not 1.

**The gradient of $\sin x$ at the origin.** The limit says the gradient of $y = \sin x$ at $x = 0$ is exactly 1 when $x$ is in radians: the curve leaves the origin along the line $y = x$. That is why the derivative of $\sin x$ is $\cos x$, with no extra constant (the first principles lesson in differentiation proves it). If $x$ were in degrees, every derivative would carry a factor of $\tfrac{\pi}{180}$:
$$\frac{\mathrm d}{\mathrm dx}\sin(x^\circ) = \frac{\pi}{180}\cos(x^\circ).$$

::: viz plot x=-4:4 y=-1.6:1.6 | The curve $y = \sin x$ with x in radians, the line $y = mx$ through the origin, and the curve $y = \sin(x^\circ)$, which is $\sin x$ with x read as degrees. Drag m until the line lies along the curve as it passes through the origin, hugging it on both sides: this happens at $m = 1$, so the gradient of $\sin x$ at 0 is 1 in radians. Now look at the degree curve: on this scale it is almost flat, because its gradient at the origin is only $\tfrac{\pi}{180} \approx 0.0175$.
y = sin(x)
y = m*x
y = sin(x*pi/180)
param m = 0.5 [0, 2]
:::

**What this means for you now.** In any question involving calculus with trig functions, small angle approximations, or arc and sector formulae, work in radians and keep the calculator in radian mode. Switch to degrees only when a question gives angles with a degree sign or asks for an answer in degrees.

Pause and predict: using $\sin\theta \approx \theta$, estimate $\sin 0.05$. (About $0.05$; the true value is $0.049979$, an error of about 0.04%.)

# How this topic is examined
**Question types and a method for each.**

1. **Conversions and exact values.** "Write $\tfrac{7\pi}{12}$ in degrees", "find the exact value of $\cos\tfrac{5\pi}{4}$". Replace $\pi$ by $180^\circ$ to convert; for exact values use quadrant, reference angle, special triangle, sign.
2. **Arc, perimeter and sector area.** Write the formula, substitute, evaluate. Give exact answers in terms of $\pi$ when the angle is a multiple of $\pi$ and the question says "exact".
3. **Shaded regions.** State the plan in words ("shaded area = sector $OAB$ minus triangle $OAB$"), then compute each piece. Keep unrounded values.
4. **"Show that $\theta$ satisfies ..."** The answer is given, so set up the condition as an equation in $r$ and $\theta$, cancel $r$ where possible, and rearrange to exactly the given form with every line shown.
5. **Locate and refine a root.** Evaluate $f$ at both ends of the interval, state the sign change and the continuity of $f$, and conclude that a root lies in the interval. Iterate with full calculator accuracy.
6. **Perimeter and area given: find $r$ and $\theta$.** Simultaneous equations, then reject any root with $\theta > 2\pi$ or $r \le 0$.

**Calculator discipline.** Most marks lost on this topic are lost in degree mode. Put the calculator in radian mode at the start, and check with $\sin\tfrac{\pi}{2} = 1$ (in degree mode you get $0.0274$).

**What the mark schemes reward.** M1 for using $r\theta$ or $\tfrac12 r^2\theta$ with the angle in radians (a degrees formula with the right conversion is also accepted), M1 for a correct overall plan for a compound shape, A1 for the final value, and B1 for a sign-change conclusion with a reason.

Pause and predict: a question asks for the area of a sector with angle $40^\circ$ and radius 9 cm. Must you convert to radians? (No method requires it, but converting is the safest route: $40^\circ = \tfrac{2\pi}{9}$, so $A = \tfrac12 \times 81 \times \tfrac{2\pi}{9} = 9\pi$ cm$^2$. The degree formula $\tfrac{40}{360} \times 81\pi$ gives the same.)

# Worked examples
::: example d1 | Converting and exact values
(a) Convert $150^\circ$ to radians, giving an exact answer.
(b) Convert 2.4 radians to degrees, to 1 decimal place.
(c) Find the exact values of $\sin\tfrac{5\pi}{6}$ and $\cos\tfrac{4\pi}{3}$.
--- solution
(a) Multiply by $\tfrac{\pi}{180}$:
$$150^\circ = 150 \times \frac{\pi}{180} = \frac{5\pi}{6}.$$
(Or: $150 = 5 \times 30$ and $30^\circ = \tfrac{\pi}{6}$.)

(b) Multiply by $\tfrac{180}{\pi}$:
$$2.4 \times \frac{180}{\pi} = \frac{432}{\pi} = 137.5^\circ \text{ (1 d.p.)}.$$

(c) $\tfrac{5\pi}{6} = \pi - \tfrac{\pi}{6}$ is in the second quadrant, where sine is positive, with reference angle $\tfrac{\pi}{6}$:
$$\sin\frac{5\pi}{6} = \sin\frac{\pi}{6} = \frac12.$$
$\tfrac{4\pi}{3} = \pi + \tfrac{\pi}{3}$ is in the third quadrant, where cosine is negative, with reference angle $\tfrac{\pi}{3}$:
$$\cos\frac{4\pi}{3} = -\cos\frac{\pi}{3} = -\frac12.$$

**Check.** In radian mode, $\sin(5\pi/6) = 0.5$ and $\cos(4\pi/3) = -0.5$. In (b), 2.4 radians is a little more than $\tfrac{3\pi}{4} \approx 2.356$, and $137.5^\circ$ is a little more than $135^\circ$: consistent.
:::

::: example d2 | Arc, perimeter, sector and segment
A sector $OAB$ of a circle has centre $O$, radius 8 cm and angle $AOB = 0.9$ radians.
(a) Find the arc length $AB$ and the perimeter of the sector.
(b) Find the area of the sector.
(c) Find the area of the segment cut off by the chord $AB$, to 3 significant figures.
--- solution
(a) Arc length $s = r\theta = 8 \times 0.9 = 7.2$ cm. Perimeter $= 2r + s = 16 + 7.2 = 23.2$ cm.

(b) Area $= \tfrac12 r^2\theta = \tfrac12 \times 64 \times 0.9 = 28.8$ cm$^2$.

(c) The triangle $OAB$ has area $\tfrac12 r^2\sin\theta = 32\sin 0.9 = 25.066\ldots$ cm$^2$ (radian mode). So
$$\text{segment} = 28.8 - 25.066\ldots = 3.7335\ldots = 3.73 \text{ cm}^2.$$

**Check.** The formula $\tfrac12 r^2(\theta - \sin\theta) = 32(0.9 - 0.78333) = 3.733$ agrees. The segment is small compared with the sector because $0.9$ radians is a fairly small angle, so the triangle fills most of the sector. In degree mode, $\sin 0.9$ would be $0.0157$ and the "segment" would come out as $28.3$, almost the whole sector: an obvious warning sign.
:::

::: example d2 | Perimeter and area given
A sector of a circle has perimeter 20 cm and area 16 cm$^2$. Find the radius and the angle of the sector.
--- solution
Let the radius be $r$ cm and the angle $\theta$ radians.

Perimeter: $2r + r\theta = 20$, so $r\theta = 20 - 2r$. $\quad (1)$

Area: $\tfrac12 r^2\theta = 16$, that is $\tfrac12 r \cdot (r\theta) = 16$. $\quad (2)$

Substitute (1) into (2):
$$\tfrac12 r(20 - 2r) = 16 \;\Rightarrow\; 10r - r^2 = 16 \;\Rightarrow\; r^2 - 10r + 16 = 0 \;\Rightarrow\; (r - 2)(r - 8) = 0.$$
So $r = 2$ or $r = 8$.

- If $r = 2$: $\theta = \tfrac{20 - 4}{2} = 8$ radians. But $8 > 2\pi \approx 6.28$, more than a full turn, so this is **not** a possible sector. Reject.
- If $r = 8$: $\theta = \tfrac{20 - 16}{8} = 0.5$ radians.

So the radius is 8 cm and the angle is 0.5 radians.

**Check.** Perimeter $16 + 8 \times 0.5 = 20$ and area $\tfrac12 \times 64 \times 0.5 = 16$. The rejection step earns its own mark in mark schemes: always test $0 < \theta \le 2\pi$.
:::

::: example d3 | An exact segment
The chord $AB$ of a circle with centre $O$ and radius 6 cm subtends an angle of $\tfrac{2\pi}{3}$ at $O$.
(a) Find the exact length of the chord $AB$.
(b) Find the exact area of the minor segment cut off by $AB$.
(c) Find the exact perimeter of the minor segment.
--- solution
(a) The perpendicular from $O$ bisects the chord and the angle, making a right-angled triangle with hypotenuse 6 and angle $\tfrac{\pi}{3}$ at $O$:
$$AB = 2 \times 6\sin\frac{\pi}{3} = 12 \times \frac{\sqrt3}{2} = 6\sqrt3 \text{ cm}.$$
(The cosine rule agrees: $AB^2 = 36 + 36 - 72\cos\tfrac{2\pi}{3} = 72 + 36 = 108$, and $\sqrt{108} = 6\sqrt3$.)

(b) Sector area $= \tfrac12 \times 36 \times \tfrac{2\pi}{3} = 12\pi$. Triangle area $= \tfrac12 \times 36 \times \sin\tfrac{2\pi}{3} = 18 \times \tfrac{\sqrt3}{2} = 9\sqrt3$. So
$$\text{segment} = 12\pi - 9\sqrt3 \text{ cm}^2 \;(\approx 22.1 \text{ cm}^2).$$

(c) Arc $= r\theta = 6 \times \tfrac{2\pi}{3} = 4\pi$. Perimeter $= 4\pi + 6\sqrt3$ cm ($\approx 22.96$ cm).

**Check.** $\sin\tfrac{2\pi}{3} = \sin\left(\pi - \tfrac{\pi}{3}\right) = \sin\tfrac{\pi}{3} = \tfrac{\sqrt3}{2}$, by the symmetry from the previous section. Numerically, $12\pi - 9\sqrt3 = 37.70 - 15.59 = 22.11$, which is less than the sector, $37.70$, as it must be.
:::

::: example d3 | A segment as a fraction of the circle: a numerical solution
The minor segment cut off by a chord of a circle with radius $r$ has area equal to 10% of the area of the circle. The chord subtends an angle $\theta$ radians at the centre.
(a) Show that $\theta - \sin\theta - \tfrac{\pi}{5} = 0$.
(b) Show that the equation has a root between 1.6 and 1.7.
(c) Use the iteration $\theta_{n+1} = \sin\theta_n + \tfrac{\pi}{5}$ with $\theta_0 = 1.6$ to find $\theta$ to 3 decimal places.
--- solution
(a) The segment area is $\tfrac12 r^2(\theta - \sin\theta)$, and 10% of the circle is $\tfrac{1}{10}\pi r^2$. So
$$\tfrac12 r^2(\theta - \sin\theta) = \tfrac{1}{10}\pi r^2 \;\Rightarrow\; \theta - \sin\theta = \tfrac{\pi}{5} \;\Rightarrow\; \theta - \sin\theta - \tfrac{\pi}{5} = 0.$$
The radius cancels, so the answer does not depend on the size of the circle.

(b) Let $f(\theta) = \theta - \sin\theta - \tfrac{\pi}{5}$. In radian mode,
$$f(1.6) = 1.6 - 0.99957 - 0.62832 = -0.0279 < 0, \qquad f(1.7) = 1.7 - 0.99166 - 0.62832 = 0.0800 > 0.$$
$f$ is continuous, and it changes sign between 1.6 and 1.7, so there is a root in $1.6 < \theta < 1.7$.

(c) Iterating with full calculator accuracy:
$$\theta_1 = 1.62789, \quad \theta_2 = 1.62669, \quad \theta_3 = 1.62676, \quad \theta_4 = 1.62675.$$
So $\theta = 1.627$ (3 d.p.).

**Check.** To confirm the 3 decimal place value, test the bounds: $f(1.6265) = -0.00027 < 0$ and $f(1.6275) = +0.00079 > 0$, so the root lies in $[1.6265, 1.6275)$ and rounds to $1.627$. In degrees $\theta \approx 93.2^\circ$: a chord slightly longer than the one at a right angle cuts off 10% of the circle.
:::

::: stretch | The Reuleaux triangle
Draw an equilateral triangle $ABC$ with side $r$. With centre $A$ draw the arc $BC$ of radius $r$; similarly draw arc $CA$ centred at $B$ and arc $AB$ centred at $C$. The curved triangle bounded by the three arcs is the **Reuleaux triangle**.
(a) Show that its perimeter is $\pi r$.
(b) Show that its area is $\tfrac12(\pi - \sqrt3)r^2$.
(c) The Reuleaux triangle has **constant width** $r$: it fits between two parallel lines a distance $r$ apart in every orientation, like a circle of diameter $r$. Compare its perimeter and area with those of a circle of diameter $r$, and comment.
--- solution
(a) Each arc is centred at a vertex of the equilateral triangle, and the angle of the triangle there is $\tfrac{\pi}{3}$, so each arc has length $r \times \tfrac{\pi}{3}$. Three arcs give
$$3 \times \frac{\pi r}{3} = \pi r.$$

(b) The Reuleaux triangle is the equilateral triangle plus three segments, one on each side. The triangle has area $\tfrac12 r^2\sin\tfrac{\pi}{3} = \tfrac{\sqrt3}{4}r^2$. Each segment has radius $r$ and angle $\tfrac{\pi}{3}$, so area
$$\tfrac12 r^2\left(\frac{\pi}{3} - \frac{\sqrt3}{2}\right).$$
In total,
$$\frac{\sqrt3}{4}r^2 + \frac32 r^2\left(\frac{\pi}{3} - \frac{\sqrt3}{2}\right) = \frac{\sqrt3}{4}r^2 + \frac{\pi}{2}r^2 - \frac{3\sqrt3}{4}r^2 = \frac{\pi - \sqrt3}{2}r^2.$$

(c) A circle of diameter $r$ has perimeter $\pi r$, **exactly the same** as the Reuleaux triangle, and area $\tfrac{\pi}{4}r^2 \approx 0.785r^2$, compared with $\tfrac{\pi - \sqrt3}{2}r^2 \approx 0.705r^2$. So the Reuleaux triangle encloses about $\tfrac{0.705}{0.785} \approx 90\%$ of the circle's area with the same width and the same perimeter. The equal perimeters are not a coincidence: Barbier's theorem says every curve of constant width $w$ has perimeter $\pi w$. Among all such curves, the circle has the largest area and the Reuleaux triangle the smallest (the Blaschke-Lebesgue theorem). This is why Reuleaux shapes appear in coin designs (the UK 20p and 50p are Reuleaux heptagons, which roll smoothly in vending machines) and in drills that cut nearly square holes.
:::

# Common mistakes
- **Degree mode.** Using $\sin\theta$ in degrees inside a radian formula. Check with $\sin\tfrac{\pi}{2} = 1$ before starting.
- **Using a degree angle in $r\theta$ or $\tfrac12 r^2\theta$.** These formulae require $\theta$ in radians; with $40^\circ$ you must first convert to $\tfrac{2\pi}{9}$.
- **Arc instead of perimeter.** The perimeter of a sector is $2r + r\theta$; the perimeter of a segment is $r\theta + 2r\sin\tfrac{\theta}{2}$.
- **Forgetting to subtract the triangle** when a segment is asked for, or subtracting it when the region is a whole sector.
- **Using the wrong angle in the chord formula.** The chord is $2r\sin\tfrac{\theta}{2}$, with **half** the angle; $2r\sin\theta$ is wrong.
- **Accepting an impossible angle.** A single sector has $0 < \theta \le 2\pi$; reject roots that break this.
- **Mixing up minor and major.** The major sector has angle $2\pi - \theta$; its area is $\tfrac12 r^2(2\pi - \theta)$.
- **Rounding too early** in shaded-area questions, where you subtract two nearly equal numbers. A segment of a small angle is a small difference of large numbers; keep full accuracy.
- **Writing $\pi$ as 3.14** in an exact answer. "Exact" means leave $\pi$ and surds in.

# Exam technique
- **Radian mode first**, and whenever a question returns to degrees, switch back.
- **No degree sign means radians.** An angle given as $\theta = 1.2$ or $\tfrac{\pi}{4}$ is in radians.
- **State the plan for a compound region in words**, then calculate each piece. This secures the method mark even if one value slips.
- **For "show that" equations in $\theta$**, write the area or length condition, cancel the radius explicitly, and reach the given form line by line.
- **For a root by sign change**, give the two function values with signs, mention continuity, and write a conclusion ("so there is a root between 1.6 and 1.7").
- **When iterating**, use the ANS key so that no intermediate value is rounded, and write down each iterate to at least 4 decimal places.
- **Exact or decimal?** If the angle is a rational multiple of $\pi$ and the question says "exact", answer in terms of $\pi$ and surds. Otherwise give 3 significant figures.

# Board notes
- **AQA 7357.** Radian measure (in E1) is in the full A level only; the AS (7356) works in degrees. E3 lists the exact values at $0$, $\tfrac{\pi}{6}$, $\tfrac{\pi}{4}$, $\tfrac{\pi}{3}$, $\tfrac{\pi}{2}$, $\pi$ and their multiples. Small angle approximations (E2) follow straight on. AQA likes shaded-region questions combined with circle geometry.
- **Edexcel 9MA0.** Topic 5.1 includes "work with radian measure, including use for arc length and area of sector" in the full A level; Edexcel AS (8MA0) is in degrees. Edexcel often pairs a sector question with a numerical-methods part (show a root lies in an interval, then iterate).
- **OCR H240.** Statement 1.05d is in the **AS** content too, with guidance that learners know $s = r\theta$ and $A = \tfrac12 r^2\theta$ and can convert between degrees and radians. So an OCR AS paper may set radian questions that AQA and Edexcel would leave until Year 13.
- **Formulae booklets.** The arc and sector formulae are not given on any board's formulae list; you must know them.

# Connections
- **Trig ratios, sine and cosine rules** (previous lesson): the triangle area $\tfrac12 ab\sin C$, the cosine rule for chords, and all the symmetry rules, now written with $\pi$.
- **Small angle approximations** (next lesson): $\sin\theta \approx \theta$, $\tan\theta \approx \theta$, $\cos\theta \approx 1 - \tfrac12\theta^2$, all valid only in radians, all based on the limit in this lesson.
- **Circles**: tangent-radius perpendicularity and the perpendicular bisector of a chord, used for tangent regions and chord lengths.
- **Solving trig equations**: intervals like $0 \le x \le 2\pi$ and solutions in multiples of $\pi$.
- **Differentiation and integration**: $\tfrac{\mathrm d}{\mathrm dx}\sin x = \cos x$ requires radians; the sector area is the first example of adding up thin slices.
- **Numerical methods**: equations like $\theta - \sin\theta = k$ are the standard setting for change-of-sign and iteration questions.
- **Parametric equations**: $x = r\cos t$, $y = r\sin t$, where $t$ is a radian measure and the arc length from $t = 0$ is $rt$.
- **Computer science**: graphics and game libraries take angles in radians; an angular velocity $\omega$ in radians per second gives a rim speed of $r\omega$, directly from $s = r\theta$.

# Summary
- One radian is the angle subtended by an arc equal to the radius; $\pi$ radians $= 180^\circ$, and 1 radian $\approx 57.3^\circ$.
- Convert degrees to radians by multiplying by $\tfrac{\pi}{180}$, and back by multiplying by $\tfrac{180}{\pi}$.
- Exact values and symmetries are the degree ones with $180^\circ \to \pi$ and $360^\circ \to 2\pi$.
- Arc length $s = r\theta$; sector perimeter $2r + r\theta$; sector area $\tfrac12 r^2\theta = \tfrac12 rs$.
- Chord $2r\sin\tfrac{\theta}{2}$; triangle $\tfrac12 r^2\sin\theta$; segment $\tfrac12 r^2(\theta - \sin\theta)$, valid for all $0 < \theta < 2\pi$.
- Compound regions: add and subtract sectors, triangles and segments; state the plan in words.
- Conditions on areas often give equations like $\theta - \sin\theta = k$: locate the root by change of sign, then iterate.
- Radians make $\tfrac{\sin\theta}{\theta} \to 1$, so the gradient of $\sin x$ at 0 is 1 and $\tfrac{\mathrm d}{\mathrm dx}\sin x = \cos x$.

# Sources
- AQA, A-level Mathematics specification 7357, Section 3.5 E: Trigonometry, statements E1 (radian measure, arc length and sector area) and E3 (exact values in radians); AS 7356 Section E for comparison. https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7357/specification/subject-content/e-trigonometry
- Pearson Edexcel, A-level Mathematics specification 9MA0, Topic 5: Trigonometry, 5.1 (radian measure, arc length and area of sector).
- OCR, A-level Mathematics A specification H240, section 1.05 Trigonometry, statement 1.05d and its guidance on $s = r\theta$, $A = \tfrac12 r^2\theta$ and conversion. https://www.kesgrave.suffolk.sch.uk/media/308723-specification-accredited-a-level-gce-mathematics-a-h240.pdf
- mathcentre (Loughborough University), "Radians", teach-yourself leaflet mc-ty-radians-2009-1, for the definition and conversion practice. https://mathcentre.lboro.ac.uk/resources/uploaded/mc-ty-radians-2009-1.pdf
- TLMaths, A-level Maths, Full A level, E: Trigonometry (radians, arc length and sector area videos). https://sites.google.com/view/tlmaths/home/a-level-maths
- Underground Mathematics, trigonometry and circle-measure resources, for rich problems on sectors and segments. https://undergroundmathematics.org/

# Retrieval
Q: What is one radian?
A: The angle at the centre subtended by an arc whose length equals the radius (about $57.3^\circ$).
Q: How many radians are in $180^\circ$, and in $45^\circ$?
A: $\pi$, and $\tfrac{\pi}{4}$.
Q: State the arc length and sector area formulae, and the condition on $\theta$.
A: $s = r\theta$ and $A = \tfrac12 r^2\theta$, with $\theta$ in radians.
Q: What is the perimeter of a sector?
A: $2r + r\theta$: two radii plus the arc.
Q: What is the length of a chord subtending $\theta$ at the centre?
A: $2r\sin\tfrac{\theta}{2}$.
Q: What is the area of a segment?
A: $\tfrac12 r^2(\theta - \sin\theta)$, sector minus triangle.
Q: What is $\cos\tfrac{7\pi}{6}$ exactly?
A: $-\tfrac{\sqrt3}{2}$ (third quadrant, reference angle $\tfrac{\pi}{6}$).
Q: Why must calculus use radians?
A: Only in radians does $\tfrac{\sin\theta}{\theta} \to 1$, so the gradient of $\sin x$ at 0 is 1 and $\tfrac{\mathrm d}{\mathrm dx}\sin x = \cos x$; in degrees a factor $\tfrac{\pi}{180}$ appears.
Q: After solving for $r$ and $\theta$ from a perimeter and an area, what must you check?
A: That $r > 0$ and $0 < \theta \le 2\pi$; reject any other root.
Q: Which board puts radian measure in its AS content?
A: OCR (H240 1.05d); AQA and Edexcel keep radians for the full A level.

# Questions
::: q mcq d1 id=ra-01 sec=1 kind=detail
For which board is radian measure (arc length and sector area) part of the **AS** content?
- [ ] AQA
- [ ] Edexcel
- [x] OCR
- [ ] All three
--- explanation
OCR's statement 1.05d sits in the content shared with AS (H230). AQA's AS (7356) and Edexcel's AS (8MA0) work only in degrees and leave radians for the full A level, so "AQA", "Edexcel" and "All three" are wrong.
:::

::: q numeric d1 id=ra-02 sec=2 answer=2.356 tol=0.001
Convert $135^\circ$ to radians, giving your answer to 3 decimal places.
--- explanation
$135 \times \tfrac{\pi}{180} = \tfrac{3\pi}{4} = 2.356$.
:::

::: q numeric d1 id=ra-03 sec=2 answer=57.30 tol=0.01 kind=detail
How many degrees are in one radian? Give your answer to 2 decimal places.
--- explanation
$1 \text{ rad} = \tfrac{180^\circ}{\pi} = 57.30^\circ$. This is slightly less than $60^\circ$ because the chord of a one-radian arc is shorter than the arc, so triangle $OAB$ is narrower than equilateral.
:::

::: q mcq d1 id=ra-04 sec=2 kind=detail
Which statement defines one radian?
- [ ] The angle subtended at the centre by an arc of length 1 on any circle
- [x] The angle subtended at the centre by an arc equal in length to the radius
- [ ] The angle subtended at the centre by a chord equal in length to the radius
- [ ] One $2\pi$th of a right angle
--- explanation
The radian is defined by arc length equal to the radius, so it is the same angle on every circle. An arc of length 1 subtends one radian only on a circle of radius 1. A chord equal to the radius gives an equilateral triangle, so an angle of $60^\circ$, not one radian. A full turn, not a right angle, is $2\pi$ radians.
:::

::: q mcq d2 id=ra-05 sec=3
What is the exact value of $\cos\tfrac{7\pi}{6}$?
- [ ] $\tfrac{\sqrt3}{2}$
- [x] $-\tfrac{\sqrt3}{2}$
- [ ] $-\tfrac12$
- [ ] $\tfrac12$
--- explanation
$\tfrac{7\pi}{6} = \pi + \tfrac{\pi}{6}$: third quadrant, where cosine is negative, with reference angle $\tfrac{\pi}{6}$. So $\cos\tfrac{7\pi}{6} = -\cos\tfrac{\pi}{6} = -\tfrac{\sqrt3}{2}$. The positive value forgets the quadrant; $-\tfrac12$ is $\sin\tfrac{7\pi}{6}$, a sine and cosine mix-up.
:::

::: q mcq d1 id=ra-06 sec=3 kind=detail
What is the period of $y = \tan x$, with $x$ in radians?
- [ ] $\tfrac{\pi}{2}$
- [x] $\pi$
- [ ] $2\pi$
- [ ] $180$
--- explanation
$\tan(x + \pi) = \tan x$, because a half turn changes the signs of both coordinates and leaves their quotient unchanged. $2\pi$ is the period of $\sin$ and $\cos$; $\tfrac{\pi}{2}$ is the distance from a zero to an asymptote; 180 is the period in degrees.
:::

::: q numeric d2 id=ra-22 sec=3 answer=3.1416 tol=0.001
Find the sum of the solutions of $\sin x = \tfrac12$ for $0 \le x \le 2\pi$, to 4 decimal places.
--- explanation
The solutions are $\tfrac{\pi}{6}$ and $\pi - \tfrac{\pi}{6} = \tfrac{5\pi}{6}$, which add to $\pi = 3.1416$. Any pair $x$, $\pi - x$ from the symmetry $\sin(\pi - x) = \sin x$ adds to $\pi$.
:::

::: q numeric d1 id=ra-07 sec=4 answer=6 tol=0
Find the arc length, in cm, of a sector with radius 5 cm and angle 1.2 radians.
--- explanation
$s = r\theta = 5 \times 1.2 = 6$ cm.
:::

::: q numeric d2 id=ra-08 sec=4 answer=2.5 tol=0
An arc of length 10 cm lies on a circle of radius 4 cm. Find the angle it subtends at the centre, in radians.
--- explanation
$\theta = \tfrac{s}{r} = \tfrac{10}{4} = 2.5$ radians, about $143^\circ$.
:::

::: q mcq d2 id=ra-09 sec=4 kind=detail
A student uses $s = r\theta$ with $r = 10$ cm and $\theta = 60^\circ$ and gets 600 cm. What is the correct arc length?
- [ ] $60$ cm
- [x] $\tfrac{10\pi}{3}$ cm
- [ ] $\tfrac{\pi}{3}$ cm
- [ ] $20\pi$ cm
--- explanation
$s = r\theta$ requires $\theta$ in radians: $60^\circ = \tfrac{\pi}{3}$, so $s = \tfrac{10\pi}{3} \approx 10.5$ cm. $\tfrac{\pi}{3}$ is the angle, not the arc; $20\pi$ is the whole circumference; 60 has no meaning here.
:::

::: q numeric d1 id=ra-10 sec=5 answer=18.85 tol=0.01
Find the area, in cm$^2$, of a sector with radius 6 cm and angle $\tfrac{\pi}{3}$, to 2 decimal places.
--- explanation
$\tfrac12 \times 36 \times \tfrac{\pi}{3} = 6\pi = 18.85$ cm$^2$.
:::

::: q numeric d2 id=ra-11 sec=5 answer=2.4 tol=0
A sector of a circle of radius 5 cm has area 30 cm$^2$. Find its angle in radians.
--- explanation
$30 = \tfrac12 \times 25 \times \theta$, so $\theta = \tfrac{60}{25} = 2.4$ radians.
:::

::: q mcq d2 id=ra-12 sec=5 kind=detail
Which argument correctly derives $A = \tfrac12 r^2\theta$?
- [x] The sector is the fraction $\tfrac{\theta}{2\pi}$ of a disc of area $\pi r^2$.
- [ ] The sector is the fraction $\tfrac{\theta}{360}$ of a disc of area $\pi r^2$, with $\theta$ in radians.
- [ ] The sector is a triangle with sides $r$, $r$ and included angle $\theta$.
- [ ] The sector is the fraction $\tfrac{\theta}{\pi}$ of a disc of area $\pi r^2$.
--- explanation
A full turn is $2\pi$ radians, so the fraction is $\tfrac{\theta}{2\pi}$ and $\tfrac{\theta}{2\pi}\pi r^2 = \tfrac12 r^2\theta$. Dividing a radian angle by 360 mixes units; the triangle with included angle $\theta$ has area $\tfrac12 r^2\sin\theta$, which is smaller; $\tfrac{\theta}{\pi}$ is the fraction of a semicircle and gives $r^2\theta$.
:::

::: q numeric d2 id=ra-13 sec=6 answer=9.589 tol=0.001
A chord of a circle of radius 10 cm subtends 1 radian at the centre. Find the chord's length in cm, to 3 decimal places.
--- explanation
$2r\sin\tfrac{\theta}{2} = 20\sin 0.5 = 9.589$ cm, a little shorter than the arc of 10 cm, as it must be.
:::

::: q numeric d2 id=ra-14 sec=6 answer=4.566 tol=0.001
Find the area, in cm$^2$, of the minor segment of a circle of radius 4 cm cut off by a chord subtending $\tfrac{\pi}{2}$ at the centre, to 3 decimal places.
--- explanation
$\tfrac12 \times 16\left(\tfrac{\pi}{2} - \sin\tfrac{\pi}{2}\right) = 8\left(\tfrac{\pi}{2} - 1\right) = 4\pi - 8 = 4.566$ cm$^2$.
:::

::: q mcq d2 id=ra-15 sec=6 kind=detail
A student computes a segment area with $r = 5$ and $\theta = 1.2$ and gets $\tfrac12 \times 25 \times (1.2 - 0.0209) = 14.74$. What went wrong?
- [ ] Nothing: the answer is correct.
- [x] $\sin 1.2$ was evaluated in degree mode; in radians $\sin 1.2 = 0.932$, giving 3.35.
- [ ] The formula should be $\tfrac12 r^2(\sin\theta - \theta)$.
- [ ] The formula should be $\tfrac12 r(\theta - \sin\theta)$.
--- explanation
$\sin(1.2^\circ) = 0.0209$, the giveaway of degree mode. With $\sin 1.2 = 0.93204$, the segment is $12.5 \times 0.26796 = 3.35$ cm$^2$. The sector itself is $15$, so $14.74$ would be absurdly close to it. Swapping the order gives a negative area, and $\tfrac12 r(\ldots)$ has the wrong dimensions.
:::

::: q numeric d2 id=ra-16 sec=7 answer=22.96 tol=0.01
Find the perimeter, in cm, of the minor segment of a circle of radius 6 cm whose chord subtends $\tfrac{2\pi}{3}$ at the centre, to 2 decimal places.
--- explanation
Arc $6 \times \tfrac{2\pi}{3} = 4\pi$ and chord $2 \times 6 \sin\tfrac{\pi}{3} = 6\sqrt3$, so the perimeter is $4\pi + 6\sqrt3 = 22.96$ cm.
:::

::: q mcq d3 id=ra-17 sec=7
A sector has perimeter 30 cm and area 50 cm$^2$. Which describes all the possible sectors?
- [ ] Only $r = 10$, $\theta = 1$
- [ ] Only $r = 5$, $\theta = 4$
- [x] $r = 10$, $\theta = 1$ or $r = 5$, $\theta = 4$
- [ ] There is no such sector
--- explanation
$r\theta = 30 - 2r$ and $\tfrac12 r(30 - 2r) = 50$ give $r^2 - 15r + 50 = 0$, so $r = 5$ or $10$, with $\theta = 4$ or $1$. Both angles are less than $2\pi \approx 6.28$, so both are genuine sectors; rejecting $\theta = 4$ because it is reflex is a mistake, since a sector can have a reflex angle.
:::

::: q numeric d3 id=ra-18 sec=7 answer=1.935 tol=0.001
The minor segment of a circle of radius 2 cm has area 2 cm$^2$. Find the angle $\theta$ subtended by its chord, in radians, to 3 decimal places.
--- explanation
$\tfrac12 \times 4(\theta - \sin\theta) = 2$, so $\theta - \sin\theta = 1$. A sign change, $f(1.9) = -0.0463$ and $f(2) = 0.0907$ for $f(\theta) = \theta - \sin\theta - 1$, locates the root, and iterating or a solver gives $\theta = 1.935$ (1.93456).
:::

::: q mcq d2 id=ra-19 sec=8 kind=detail
If $x$ is measured in degrees, what is $\dfrac{\mathrm d}{\mathrm dx}\sin(x^\circ)$?
- [ ] $\cos(x^\circ)$
- [x] $\dfrac{\pi}{180}\cos(x^\circ)$
- [ ] $\dfrac{180}{\pi}\cos(x^\circ)$
- [ ] $-\cos(x^\circ)$
--- explanation
$\sin(x^\circ) = \sin\left(\tfrac{\pi x}{180}\right)$, and the gradient at the origin is only $\tfrac{\pi}{180}$, so the derivative carries that factor. $\cos(x^\circ)$ is the radian result, which needs no factor only in radians. $\tfrac{180}{\pi}$ is upside down, and the minus sign belongs to the derivative of cosine.
:::

::: q numeric d2 id=ra-20 sec=8 answer=0.01745 tol=0.00001 kind=detail
As $x \to 0$, with $x$ in degrees, $\dfrac{\sin(x^\circ)}{x}$ tends to a limit. Find it to 4 significant figures.
--- explanation
$\tfrac{\sin(x^\circ)}{x} = \tfrac{\pi}{180} \cdot \tfrac{\sin(\pi x/180)}{\pi x/180} \to \tfrac{\pi}{180} = 0.01745$. In radians the limit is 1.
:::

::: q mcq d1 id=ra-21 sec=9 kind=detail
A question states "angle $AOB = 0.8$". How should you treat the angle?
- [ ] As $0.8^\circ$
- [x] As 0.8 radians
- [ ] As $0.8\pi$ radians
- [ ] As $0.8 \times 360^\circ$
--- explanation
An angle without a degree sign is in radians, so $0.8$ radians (about $45.8^\circ$). It is not $0.8\pi$; that would be written with $\pi$. Treating it as degrees, or as a fraction of a full turn, is not the convention.
:::

::: q numeric d1 id=ra-26 sec=9 answer=28.27 tol=0.01
A sector has angle $40^\circ$ and radius 9 cm. Find its area in cm$^2$, to 2 decimal places.
--- explanation
$40^\circ = \tfrac{2\pi}{9}$, so the area is $\tfrac12 \times 81 \times \tfrac{2\pi}{9} = 9\pi = 28.27$ cm$^2$. The degree formula $\tfrac{40}{360} \times 81\pi$ gives the same.
:::

::: q written d2 id=ra-23 sec=5 marks=5
The sector $OAB$ of a circle has centre $O$, radius $r$ cm and angle $AOB = 1.2$ radians. The area of the sector is 60 cm$^2$.
(a) Find $r$.
(b) Find the perimeter of the sector.
(c) Find the area of the triangle $OAB$, to 3 significant figures.
--- markscheme
- M1 Uses $\tfrac12 r^2 \times 1.2 = 60$.
- A1 $r = 10$.
- M1 Perimeter $= 2r + r\theta$ with their $r$.
- A1 $32$ cm.
- B1 Triangle area $\tfrac12 \times 100 \times \sin 1.2 = 46.6$ cm$^2$.
--- model
(a) $\tfrac12 r^2(1.2) = 60$, so $0.6r^2 = 60$, $r^2 = 100$, and $r = 10$ (as $r > 0$).

(b) Perimeter $= 2 \times 10 + 10 \times 1.2 = 20 + 12 = 32$ cm.

(c) Area of triangle $OAB = \tfrac12 \times 10 \times 10 \times \sin 1.2 = 50 \times 0.93204 = 46.6$ cm$^2$ (radian mode).
--- explanation
The triangle is smaller than the sector (46.6 against 60), and the difference, 13.4 cm$^2$, is the segment.
:::

::: q written d3 id=ra-24 sec=6 marks=7
A circle has centre $O$ and radius 5 cm. A chord $AB$ has length 8 cm.
(a) Show that angle $AOB = 1.855$ radians, to 3 decimal places.
(b) Show that $\sin(\text{angle } AOB) = 0.96$ exactly.
(c) Find the area of the minor segment and the area of the major segment cut off by $AB$, to 3 significant figures.
--- markscheme
- M1 Uses the right-angled triangle with hypotenuse 5 and half-chord 4: $\sin\tfrac{\theta}{2} = \tfrac45$ (or the cosine rule $\cos\theta = \tfrac{25 + 25 - 64}{50}$).
- A1 $\theta = 2\sin^{-1}0.8 = 1.8546$, so $1.855$.
- M1 Exact sine from the half-angle triangle: $\sin\theta = 2\sin\tfrac{\theta}{2}\cos\tfrac{\theta}{2}$, or from the area of $OAB$ two ways.
- A1 $\sin\theta = 2 \times \tfrac45 \times \tfrac35 = \tfrac{24}{25} = 0.96$.
- M1 Minor segment $= \tfrac12 \times 25(\theta - 0.96)$.
- A1 $11.2$ cm$^2$.
- A1 Major segment $= 25\pi - 11.18 = 67.4$ cm$^2$.
--- model
(a) The perpendicular from $O$ to $AB$ bisects $AB$, giving a right-angled triangle with hypotenuse 5 and opposite side 4 to the half-angle $\tfrac{\theta}{2}$. So $\sin\tfrac{\theta}{2} = \tfrac45$, and $\theta = 2\sin^{-1}(0.8) = 1.8546 = 1.855$ radians (3 d.p.).

(b) In that triangle the third side is 3 (a 3-4-5 triangle), so $\cos\tfrac{\theta}{2} = \tfrac35$. The area of triangle $OAB$ is $\tfrac12 \times 8 \times 3 = 12$, and also $\tfrac12 \times 5 \times 5 \times \sin\theta$. So $\tfrac{25}{2}\sin\theta = 12$ and $\sin\theta = \tfrac{24}{25} = 0.96$ exactly.

(c) Minor segment $= \tfrac12 \times 25 \times (1.85459 - 0.96) = 11.18 = 11.2$ cm$^2$. The disc has area $25\pi = 78.54$, so the major segment is $78.54 - 11.18 = 67.4$ cm$^2$.
--- explanation
The area-two-ways trick in (b) avoids the double angle formula: the triangle's area is $\tfrac12 \times \text{base} \times \text{height} = 12$ and also $\tfrac12 r^2\sin\theta$.
:::

::: q written d3 id=ra-25 sec=7 marks=6
A circle has centre $O$ and radius 3 cm. The tangents from a point $T$ touch the circle at $A$ and $B$, and angle $AOB = \tfrac{2\pi}{3}$.
(a) Find the exact length $AT$.
(b) Find the exact area of the region bounded by $TA$, $TB$ and the minor arc $AB$.
--- markscheme
- B1 Angle $OAT = \tfrac{\pi}{2}$ (tangent perpendicular to radius) and angle $AOT = \tfrac{\pi}{3}$ by symmetry.
- M1 $AT = 3\tan\tfrac{\pi}{3}$.
- A1 $AT = 3\sqrt3$ cm.
- M1 Kite $OATB$ area $= 2 \times \tfrac12 \times 3 \times 3\sqrt3$.
- M1 Region $=$ kite $-$ sector, with sector $\tfrac12 \times 9 \times \tfrac{2\pi}{3}$.
- A1 $9\sqrt3 - 3\pi$ cm$^2$.
--- model
(a) $OA \perp AT$ because a tangent is perpendicular to the radius at the point of contact. By symmetry $OT$ bisects angle $AOB$, so angle $AOT = \tfrac{\pi}{3}$. In the right-angled triangle $OAT$,
$$AT = OA\tan\frac{\pi}{3} = 3\sqrt3 \text{ cm}.$$

(b) The kite $OATB$ is two congruent right-angled triangles, each of area $\tfrac12 \times 3 \times 3\sqrt3 = \tfrac{9\sqrt3}{2}$, so it has area $9\sqrt3$. The sector $OAB$ has area $\tfrac12 \times 9 \times \tfrac{2\pi}{3} = 3\pi$. The region is the kite minus the sector:
$$9\sqrt3 - 3\pi \text{ cm}^2 \;(\approx 6.16 \text{ cm}^2).$$
--- explanation
The plan "kite minus sector" is the method mark. A common error is to use the angle $\tfrac{2\pi}{3}$ at $T$; the angle at $T$ is actually $\pi - \tfrac{2\pi}{3} = \tfrac{\pi}{3}$, because the angles of the kite add to $2\pi$ and two of them are right angles.
:::
