---
id: alm.trigonometry.trig-ratios-sine-and-cosine-rules
title: Trig ratios, sine and cosine rules
version: 1
updated: 2026-12-29
minutes: 140
---
# Objectives
- Recall and derive the exact values of $\sin$, $\cos$ and $\tan$ at $0^\circ$, $30^\circ$, $45^\circ$, $60^\circ$ and $90^\circ$ from two special triangles, and use them without a calculator.
- Define $\sin\theta$, $\cos\theta$ and $\tan\theta$ for every angle using the unit circle, and use the symmetries $\sin(180^\circ - \theta) = \sin\theta$, $\cos(360^\circ - \theta) = \cos\theta$, $\tan(180^\circ + \theta) = \tan\theta$ and their relatives to find exact values at any angle.
- Sketch the graphs of $y = \sin x$, $y = \cos x$ and $y = \tan x$ and read off their periods, symmetries and asymptotes.
- Prove the sine rule and the cosine rule, and use them to find unknown sides and angles in any triangle.
- Recognise the ambiguous case of the sine rule, decide whether a given set of data gives no triangle, one triangle or two, and find both triangles when there are two.
- Prove and use the area formula $\tfrac12 ab\sin C$, including finding an angle from a given area.
- Solve problems with bearings and simple three-dimensional figures, choosing the right rule at every step and keeping full accuracy until the end.

# Prerequisites
- GCSE right-angled trigonometry ("SOH CAH TOA") and Pythagoras' theorem.
- Surds: simplifying $\sqrt{12} = 2\sqrt3$ and rationalising $\tfrac{1}{\sqrt3} = \tfrac{\sqrt3}{3}$ (the lesson on indices and surds).
- Solving quadratic equations by formula, which the cosine rule often produces.
- The equation of a circle $x^2 + y^2 = r^2$ (the lesson on circles), which is where the unit-circle definitions come from.
- Bearings: three-figure angles measured clockwise from north.

# Why trigonometry matters
Trigonometry began as the mathematics of measuring things you cannot reach: the height of a cliff from a boat, the distance to a ship from two points on the coast, the width of a river. All of these come down to one problem, **solving a triangle**: given some of its sides and angles, find the rest. The sine and cosine rules solve every triangle, not just the right-angled ones you met at GCSE, and that is the first half of this lesson.

The second half of the story is bigger. Once $\sin$ and $\cos$ are defined for **every** angle, not just angles inside a triangle, they become functions that repeat: they describe anything periodic, such as tides, sound waves, alternating current, the height of a seat on a Ferris wheel, or the position of a point on a rotating wheel. The rest of the A-level trigonometry unit (identities, equations, compound angles, $R\cos(x + \alpha)$, calculus of $\sin$ and $\cos$) builds on the all-angle definitions laid down here. For a computer scientist the same functions run every rotation in graphics, every Fourier transform in signal processing and every bearing calculation in navigation software.

**Where it is examined.** This is AS content on every board:

- **AQA 7357** statement E1 ("Understand and use the definitions of sine, cosine and tangent for all arguments; the sine and cosine rules; the area of a triangle in the form $\tfrac12 ab\sin C$") and E3 (the graphs, symmetries and periodicity of $\sin$, $\cos$ and $\tan$, and their exact values).
- **Edexcel 9MA0** Topic 5.1, with the same wording, and guidance that the definitions use the $x$ and $y$ coordinates of points on the unit circle and that the ambiguous case of the sine rule is included.
- **OCR H240** statements 1.05a (definitions for all arguments), 1.05b (the sine and cosine rules, with the note that questions may include bearings and may require the ambiguous case) and 1.05c (the area formula).

Typical questions are worth 3 to 8 marks: find a side or an angle, show that an angle has a given cosine, find the area, or a bearings problem in a mechanics-flavoured context. They also appear inside bigger questions on vectors, forces and circles. On the calculator papers, accuracy matters: examiners penalise premature rounding more in this topic than almost anywhere else.

Pause and predict: a triangle has sides 3, 4 and 5. Without a calculator, what is the cosine of its largest angle? (It is $0$, because $3^2 + 4^2 = 5^2$ means the triangle is right-angled, and $\cos 90^\circ = 0$. The cosine rule, which you will prove below, says exactly this: $\cos C = \tfrac{a^2 + b^2 - c^2}{2ab}$, and the numerator is zero precisely when Pythagoras holds.)

# Right-angled triangles and exact values
**The three ratios.** In a right-angled triangle with an acute angle $\theta$, label the sides relative to $\theta$: the **hypotenuse** (opposite the right angle, the longest side), the **opposite** side (across from $\theta$) and the **adjacent** side (next to $\theta$, not the hypotenuse). Then
$$\sin\theta = \frac{\text{opp}}{\text{hyp}}, \qquad \cos\theta = \frac{\text{adj}}{\text{hyp}}, \qquad \tan\theta = \frac{\text{opp}}{\text{adj}}.$$
These are well defined because all right-angled triangles with the same acute angle $\theta$ are **similar**: scaling a triangle multiplies every side by the same factor and leaves every ratio unchanged. So $\sin 40^\circ$ is a property of the angle, not of any particular triangle.

Two consequences follow straight from the definitions.

- **Tangent is sine over cosine.** Dividing, $\dfrac{\sin\theta}{\cos\theta} = \dfrac{\text{opp}/\text{hyp}}{\text{adj}/\text{hyp}} = \dfrac{\text{opp}}{\text{adj}} = \tan\theta$.
- **The Pythagorean identity.** Squaring and adding, $\sin^2\theta + \cos^2\theta = \dfrac{\text{opp}^2 + \text{adj}^2}{\text{hyp}^2} = 1$ by Pythagoras.

Both identities are proved properly for all angles in the next section and studied in depth in the lesson on trig identities. Note the notation: $\sin^2\theta$ means $(\sin\theta)^2$, not $\sin(\sin\theta)$ and not $\sin(\theta^2)$.

**Complementary angles.** In a right-angled triangle the two acute angles add to $90^\circ$, and the side opposite one is adjacent to the other. So
$$\sin(90^\circ - \theta) = \cos\theta, \qquad \cos(90^\circ - \theta) = \sin\theta.$$
This is where the name comes from: "cosine" is short for "complement's sine".

**The two special triangles.** The exact values that the specifications require come from two triangles you should be able to draw from memory in ten seconds.

1. **Half an equilateral triangle.** Take an equilateral triangle of side 2 and cut it in half with a line of symmetry. Each half is a right-angled triangle with hypotenuse 2, short side 1 and angles $30^\circ$, $60^\circ$, $90^\circ$. By Pythagoras the third side is $\sqrt{4 - 1} = \sqrt3$.
2. **Half a square.** Take a square of side 1 and cut it along a diagonal. Each half is a right-angled isosceles triangle with legs 1, angles $45^\circ$, $45^\circ$, $90^\circ$, and hypotenuse $\sqrt2$.

::: viz svg | The two triangles that give every exact value. On the left, half of an equilateral triangle of side 2; on the right, half of a unit square. Cover the table below and read $\sin 60^\circ$, $\cos 45^\circ$ and $\tan 30^\circ$ straight off the pictures before checking.
<svg viewBox="0 0 400 210" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="14">
  <polygon points="30,180 130,180 30,7" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="2"/>
  <rect x="30" y="168" width="12" height="12" fill="none" stroke="currentColor"/>
  <text x="72" y="198" fill="currentColor">1</text>
  <text x="8" y="100" fill="currentColor">√3</text>
  <text x="88" y="90" fill="currentColor">2</text>
  <text x="100" y="172" fill="currentColor">60°</text>
  <text x="34" y="44" fill="currentColor">30°</text>
  <polygon points="230,180 380,180 230,30" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="2"/>
  <rect x="230" y="168" width="12" height="12" fill="none" stroke="currentColor"/>
  <text x="300" y="198" fill="currentColor">1</text>
  <text x="214" y="110" fill="currentColor">1</text>
  <text x="310" y="96" fill="currentColor">√2</text>
  <text x="340" y="172" fill="currentColor">45°</text>
  <text x="234" y="64" fill="currentColor">45°</text>
</svg>
:::

Reading off the triangles:

| $\theta$ | $0^\circ$ | $30^\circ$ | $45^\circ$ | $60^\circ$ | $90^\circ$ |
|---|---|---|---|---|---|
| $\sin\theta$ | $0$ | $\tfrac12$ | $\tfrac{\sqrt2}{2}$ | $\tfrac{\sqrt3}{2}$ | $1$ |
| $\cos\theta$ | $1$ | $\tfrac{\sqrt3}{2}$ | $\tfrac{\sqrt2}{2}$ | $\tfrac12$ | $0$ |
| $\tan\theta$ | $0$ | $\tfrac{\sqrt3}{3}$ | $1$ | $\sqrt3$ | undefined |

Here $\tfrac{\sqrt2}{2} = \tfrac{1}{\sqrt2}$ and $\tfrac{\sqrt3}{3} = \tfrac{1}{\sqrt3}$; both forms earn the marks. The $0^\circ$ and $90^\circ$ columns come from the unit circle in the next section (a "triangle" with a zero angle is flat). A memory aid that some students like: the sine row is $\tfrac{\sqrt0}{2}, \tfrac{\sqrt1}{2}, \tfrac{\sqrt2}{2}, \tfrac{\sqrt3}{2}, \tfrac{\sqrt4}{2}$, and the cosine row is the same list backwards. It is a neat pattern, but the triangles are the real understanding: they let you rebuild the table under pressure, and they let you check it.

**Solving right-angled triangles exactly.** If a ladder of length 6 m leans against a wall at $60^\circ$ to the ground, its foot is $6\cos 60^\circ = 3$ m from the wall and its top is $6\sin 60^\circ = 3\sqrt3$ m up the wall. On a non-calculator question, those exact forms are what the mark scheme wants. Going the other way, if a right-angled triangle has legs $\sqrt3$ and $3$, the angle opposite the leg of 3 has $\tan\theta = \tfrac{3}{\sqrt3} = \sqrt3$, so $\theta = 60^\circ$.

Pause and predict: what is $\sin^2 30^\circ + \cos^2 30^\circ$, and why could you answer without the table? (It is $\tfrac14 + \tfrac34 = 1$, which is the Pythagorean identity; it holds for every angle, so you never need to look anything up.)

# Sine, cosine and tangent for all angles
A triangle cannot contain an angle of $200^\circ$, yet calculators happily report $\sin 200^\circ \approx -0.342$. The definitions have to be extended, and the extension must agree with SOH CAH TOA for acute angles. The **unit circle** does this.

**The definition.** Draw the circle $x^2 + y^2 = 1$ (centre the origin, radius 1). Start at the point $(1, 0)$ on the positive $x$-axis and turn **anticlockwise** through an angle $\theta$, so that you arrive at a point $P$ on the circle. Negative angles mean turning clockwise, and angles bigger than $360^\circ$ mean more than one full turn. Then define
$$\cos\theta = \text{the } x\text{-coordinate of } P, \qquad \sin\theta = \text{the } y\text{-coordinate of } P, \qquad \tan\theta = \frac{\sin\theta}{\cos\theta} \;\;(\cos\theta \ne 0).$$

**Why this agrees with SOH CAH TOA.** If $0^\circ < \theta < 90^\circ$, drop a perpendicular from $P(x, y)$ to the $x$-axis. You get a right-angled triangle with hypotenuse $OP = 1$, adjacent side $x$ and opposite side $y$. So the old definitions give $\cos\theta = \tfrac{x}{1} = x$ and $\sin\theta = \tfrac{y}{1} = y$: exactly the new ones. The new definition is a genuine extension, not a replacement. The tangent also has a picture: $\tan\theta = \tfrac{y}{x}$ is the **gradient of the line $OP$**, which is why $\tan\theta$ is undefined at $90^\circ$ (a vertical line has no gradient) and why $\tan 45^\circ = 1$.

**The identity for all angles.** $P$ lies on $x^2 + y^2 = 1$, so for every angle
$$\cos^2\theta + \sin^2\theta = 1.$$
This is the equation of the unit circle, written in trigonometric language.

**Signs in the four quadrants.** The signs of $x$ and $y$ in each quadrant tell you the signs of $\cos$ and $\sin$:

- **First quadrant**, $0^\circ$ to $90^\circ$: $x > 0$, $y > 0$, so **all** three ratios are positive.
- **Second quadrant**, $90^\circ$ to $180^\circ$: $x < 0$, $y > 0$, so only **sine** is positive.
- **Third quadrant**, $180^\circ$ to $270^\circ$: $x < 0$, $y < 0$, so $\tan = \tfrac{y}{x}$ is positive: only **tangent** is positive.
- **Fourth quadrant**, $270^\circ$ to $360^\circ$: $x > 0$, $y < 0$, so only **cosine** is positive.

Reading anticlockwise from the fourth quadrant gives the famous **CAST** diagram (C in the fourth quadrant, A in the first, S in the second, T in the third). It is a summary of signs, nothing more; if you forget it, picture the point $P$ and ask whether its coordinates are positive or negative.

**Reference angles and the symmetries.** Every angle has an acute **reference angle** $\alpha$: the acute angle between $OP$ and the $x$-axis. Reflecting $P$ in the axes shows that the four points at angles $\alpha$, $180^\circ - \alpha$, $180^\circ + \alpha$ and $360^\circ - \alpha$ have the same coordinates apart from signs. That gives the symmetry rules you will use constantly:

- reflect in the $y$-axis ($x$ changes sign): $\sin(180^\circ - \theta) = \sin\theta$, $\cos(180^\circ - \theta) = -\cos\theta$;
- rotate by a half turn (both change sign): $\sin(180^\circ + \theta) = -\sin\theta$, $\cos(180^\circ + \theta) = -\cos\theta$, so $\tan(180^\circ + \theta) = \tan\theta$;
- reflect in the $x$-axis ($y$ changes sign): $\sin(-\theta) = -\sin\theta$, $\cos(-\theta) = \cos\theta$, and $\cos(360^\circ - \theta) = \cos\theta$;
- a full turn changes nothing: $\sin(\theta + 360^\circ) = \sin\theta$ and $\cos(\theta + 360^\circ) = \cos\theta$.

**The method for an exact value at any angle.** (1) Find the quadrant. (2) Find the reference angle. (3) Take the value at the reference angle from the special triangles. (4) Attach the sign from the quadrant. For example, $210^\circ$ is in the third quadrant with reference angle $30^\circ$; sine is negative there, so $\sin 210^\circ = -\tfrac12$. And $315^\circ$ is in the fourth quadrant with reference angle $45^\circ$; tangent is negative there, so $\tan 315^\circ = -1$.

The first identity on the list, $\sin(180^\circ - \theta) = \sin\theta$, is the most important in this lesson, because it is the reason for the ambiguous case of the sine rule: an acute angle and its supplement (the obtuse angle that adds with it to $180^\circ$) have the **same sine**. So knowing $\sin B$ does not tell you $B$. By contrast, $\cos(180^\circ - \theta) = -\cos\theta$, so cosine separates acute from obtuse angles: the cosine of an angle in a triangle is positive when the angle is acute and negative when it is obtuse. That is why the cosine rule never has an ambiguous case.

**The graphs.** Plotting $y = \sin x$ as the angle goes round and round gives a wave of **period** $360^\circ$ and **amplitude** 1. The graph of $y = \cos x$ is the same wave shifted $90^\circ$ to the left, because $\cos x = \sin(x + 90^\circ)$. The graph of $y = \tan x$ has period $180^\circ$ (since $\tan(x + 180^\circ) = \tan x$) and **vertical asymptotes** at $x = 90^\circ, 270^\circ, \ldots$, wherever $\cos x = 0$. The symmetries above are visible on the graphs: $y = \sin x$ has rotational symmetry about the origin (an odd function, $\sin(-x) = -\sin x$) and a line of symmetry at $x = 90^\circ$ (that is $\sin(180^\circ - x) = \sin x$); $y = \cos x$ is symmetric about the $y$-axis (an even function, $\cos(-x) = \cos x$).

::: viz plot x=-360:540 y=-1.6:1.6 | The graphs of $y = \sin x$ and $y = \cos x$ with $x$ in degrees, and the horizontal line $y = \sin t$. Drag t between 0 and 90 and watch the line cut the sine curve at $x = t$ and again at $x = 180 - t$: the two angles in $0^\circ$ to $180^\circ$ with the same sine, which is the root of the ambiguous case. Then notice the cosine curve takes different values at $t$ and $180 - t$, and that both curves repeat every 360.
y = sin(x*pi/180)
y = cos(x*pi/180)
y = sin(t*pi/180)
param t = 40 [0, 90]
:::

Pause and predict: what is $\cos 240^\circ$? (Third quadrant, reference angle $60^\circ$, cosine negative there: $-\tfrac12$. Check with the graph: the cosine curve is below the axis between $90^\circ$ and $270^\circ$.)

# The sine rule
From here on, label a triangle in the standard way: vertices $A$, $B$, $C$, with the side opposite each vertex given the matching small letter. So $a = BC$ is opposite angle $A$, $b = CA$ is opposite angle $B$, and $c = AB$ is opposite angle $C$. Always label a diagram before choosing a rule.

**The rule.** In any triangle,
$$\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C}, \qquad\text{or equivalently}\qquad \frac{\sin A}{a} = \frac{\sin B}{b} = \frac{\sin C}{c}.$$
Use the first form to find a **side**, and the upside-down form to find an **angle**, so that the unknown is always on top.

**Proof.** Drop the perpendicular from $C$ to the line $AB$, and call its length $h$ and its foot $D$.

- *If angles $A$ and $B$ are both acute*, $D$ lies between $A$ and $B$. In the right-angled triangle $ADC$, $h = b\sin A$. In the right-angled triangle $BDC$, $h = a\sin B$. So $b\sin A = a\sin B$, and dividing by $\sin A \sin B$ gives $\dfrac{a}{\sin A} = \dfrac{b}{\sin B}$.
- *If angle $B$ is obtuse*, $D$ lies on $AB$ extended beyond $B$. Triangle $ADC$ still gives $h = b\sin A$. In triangle $BDC$ the angle at $B$ is $180^\circ - B$, so $h = a\sin(180^\circ - B) = a\sin B$, by the symmetry of the last section. The same equation results.
- *If $B = 90^\circ$*, then $h = a$ and $\sin B = 1$, and again $h = a\sin B$.

Repeating the argument with the perpendicular from $A$ gives $\dfrac{b}{\sin B} = \dfrac{c}{\sin C}$, which completes the proof. Notice that the obtuse case needed the all-angle definition: this is the first payoff of the unit circle.

::: viz svg | The proof of the sine rule. The height $h$ from $C$ to $AB$ can be computed from either side triangle: $h = b\sin A$ from the left, $h = a\sin B$ from the right. Say aloud why setting these equal gives the rule, then imagine dragging $B$ to the left past $D$ and explain why the proof still works when $B$ is obtuse.
<svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="14">
  <polygon points="30,190 330,190 210,40" fill="currentColor" fill-opacity="0.10" stroke="currentColor" stroke-width="2"/>
  <line x1="210" y1="40" x2="210" y2="190" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/>
  <rect x="210" y="178" width="12" height="12" fill="none" stroke="currentColor"/>
  <text x="14" y="206" fill="currentColor">A</text>
  <text x="334" y="206" fill="currentColor">B</text>
  <text x="204" y="32" fill="currentColor">C</text>
  <text x="204" y="208" fill="currentColor">D</text>
  <text x="216" y="120" fill="currentColor">h</text>
  <text x="104" y="106" fill="currentColor">b</text>
  <text x="278" y="108" fill="currentColor">a</text>
  <text x="170" y="208" fill="currentColor">c</text>
</svg>
:::

**A second way to see it: the circumcircle.** Every triangle has a circumcircle (the circle through its three vertices; the lesson on circles shows how to find it). Let its radius be $R$. Draw the diameter from $B$ through the centre to the point $A'$ on the circle. Angles in the same segment are equal, so the angle at $A'$ in triangle $A'BC$ equals $A$ (if $A$ is acute), and the angle in a semicircle at $C$ is $90^\circ$. In the right-angled triangle $A'BC$, the hypotenuse is $BA' = 2R$, so $a = 2R\sin A$. Hence
$$\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R.$$
The common ratio in the sine rule is the **diameter of the circumcircle**. That gives the rule a meaning (all three ratios are equal because they all measure the same circle) and a quick way to find the circumradius in harder questions. (If $A$ is obtuse, $A'$ lies on the other arc and the angle there is $180^\circ - A$, which has the same sine.)

**Using it.** The sine rule needs a **matched pair**: a side together with the angle opposite it. If you know two angles and any side (AAS or ASA), find the third angle from the angle sum $180^\circ$, and then every side has its opposite angle, so the sine rule finds everything. For example, if $A = 50^\circ$, $B = 60^\circ$ and $a = 10$, then
$$b = \frac{a\sin B}{\sin A} = \frac{10\sin 60^\circ}{\sin 50^\circ} = 11.3 \text{ (3 s.f.)}.$$
If you know two sides and an angle **opposite** one of them (SSA), the sine rule finds a second angle, but with a catch, which is the subject of the next section.

Pause and predict: in a triangle, the largest side is opposite which angle? (The largest angle, because $\tfrac{a}{\sin A}$ is constant and, for angles in a triangle, a larger angle has a larger sine unless one angle is obtuse, in which case it is the largest angle anyway. This "largest side opposite largest angle" fact is how you decide which solution of the sine rule is possible.)

# The ambiguous case
**The problem.** Suppose you know $A$, $a$ and $b$, and you use the sine rule to find $B$:
$$\sin B = \frac{b\sin A}{a}.$$
If this is bigger than 1, there is no such angle and **no triangle**. If it equals 1, then $B = 90^\circ$ and there is exactly one triangle. If it is less than 1, the calculator gives one acute answer $B_1 = \sin^{-1}\!\left(\tfrac{b\sin A}{a}\right)$, but $B_2 = 180^\circ - B_1$ has the **same sine**. Both are candidates. The obtuse one is a genuine second triangle exactly when there is still room for angle $A$, that is when
$$A + B_2 < 180^\circ \iff A + 180^\circ - B_1 < 180^\circ \iff A < B_1.$$

**The geometric picture.** Fix angle $A$ and side $b = AC$. The third vertex $B$ must lie on the ray from $A$ along which side $c$ runs, at distance $a$ from $C$: that is, on the circle with centre $C$ and radius $a$. The number of triangles is the number of points where this circle meets the ray. Let $h = b\sin A$ be the distance from $C$ to the line (the height). Then, for acute $A$:

- $a < h$: the circle misses the line, **no triangle**;
- $a = h$: the circle touches the line, **one** right-angled triangle;
- $h < a < b$: the circle cuts the ray twice, **two triangles** (one with $B$ acute, one with $B$ obtuse);
- $a \ge b$: the circle cuts the ray once (the other intersection is behind $A$ or at $A$), **one triangle**.

If $A$ is obtuse or a right angle, there is one triangle when $a > b$ and none otherwise, because the side opposite the largest angle must be the largest side.

::: viz plot x=-4:18 y=-4:9 | The ambiguous case drawn. Vertex $A$ is at the origin, the base runs along the $x$-axis, and $AC$ has length 8 at angle A to the base. The circle has centre $C$ and radius a: wherever it meets the positive $x$-axis is a possible position for $B$. With A = 30 the height is $h = 8\sin 30^\circ = 4$. Drag a from 2 to 12: no triangle for $a < 4$, one right-angled triangle at $a = 4$, two triangles for $4 < a < 8$, and one triangle once $a \ge 8$, when the second crossing moves behind $A$. Then change A and predict the new critical value of a.
y = x*tan(A*pi/180) + 0*sqrt(x) + 0*sqrt(8*cos(A*pi/180) - x)
y = 8*sin(A*pi/180) + sqrt(a^2 - (x - 8*cos(A*pi/180))^2)
y = 8*sin(A*pi/180) - sqrt(a^2 - (x - 8*cos(A*pi/180))^2)
param a = 6 [2, 12]
param A = 30 [20, 60]
:::

**The same thing algebraically.** The cosine rule (next section) applied to angle $A$ gives a **quadratic** in the unknown side $c$:
$$a^2 = b^2 + c^2 - 2bc\cos A \iff c^2 - (2b\cos A)c + (b^2 - a^2) = 0.$$
The number of positive roots is the number of triangles. For the picture above with $b = 8$, $A = 30^\circ$ and $a = 6$: $c^2 - 8\sqrt3\,c + 28 = 0$, so $c = 4\sqrt3 \pm \sqrt{48 - 28} = 4\sqrt3 \pm 2\sqrt5$, about $11.40$ and $2.46$, both positive: two triangles. The product of the roots is $b^2 - a^2$, which is positive exactly when $a < b$, confirming the "two triangles needs $a < b$" condition. Having two methods for the same idea is valuable: the sine rule route gives the angles directly, while the quadratic route gives both sides at once and makes it impossible to forget the second triangle.

**What examiners do.** A question that has two triangles usually says so, in words like "find the two possible values of angle $B$" or "show that there are two possible triangles". Even when it does not, you are expected to check: after finding the acute $B_1$, compute $180^\circ - B_1$ and test whether $A + (180^\circ - B_1) < 180^\circ$. Write one line saying whether the second triangle exists. A diagram drawn roughly to scale often tells you which triangle the question means; for example, if a diagram shows $B$ as obtuse, the acute answer is rejected.

Pause and predict: $A = 30^\circ$, $b = 10$ and $a = 6$. How many triangles? (Height $h = 10\sin 30^\circ = 5$, and $5 < 6 < 10$, so two. Check: $\sin B = \tfrac{10 \times 0.5}{6} = 0.833$, giving $B = 56.4^\circ$ or $123.6^\circ$, and $30^\circ + 123.6^\circ < 180^\circ$.)

# The cosine rule
**The rule.** In any triangle,
$$a^2 = b^2 + c^2 - 2bc\cos A, \qquad\text{and rearranged,}\qquad \cos A = \frac{b^2 + c^2 - a^2}{2bc}.$$
The same holds with the letters cycled: $b^2 = c^2 + a^2 - 2ca\cos B$ and $c^2 = a^2 + b^2 - 2ab\cos C$. The pattern to remember: the side on the left is opposite the angle on the right, and the other two sides appear in both the squares and the product.

Use the first form when you know **two sides and the angle between them** (SAS) and want the third side; use the rearranged form when you know **all three sides** (SSS) and want an angle.

**Proof with coordinates.** This proof works for every triangle at once, acute or obtuse, which is why it is the one to learn.

::: viz steps | Proving the cosine rule by placing the triangle on axes. Before each step, predict what will happen; the key move is that $\cos^2 C + \sin^2 C = 1$ makes the messy terms collapse.
**Set up.** Put $C$ at the origin and $B$ on the positive $x$-axis, so $B = (a, 0)$ because $CB = a$. The point $A$ is at distance $b$ from $C$, at angle $C$ anticlockwise from the $x$-axis. By the unit-circle definitions, scaled by $b$,
$$A = (b\cos C,\; b\sin C).$$
This holds whether $C$ is acute or obtuse; if $C$ is obtuse, $b\cos C$ is negative and $A$ sits to the left of the $y$-axis.
--- step
**Use the distance formula for $c = AB$.**
$$c^2 = (b\cos C - a)^2 + (b\sin C - 0)^2.$$
--- step
**Expand.**
$$c^2 = b^2\cos^2 C - 2ab\cos C + a^2 + b^2\sin^2 C.$$
--- step
**Collapse with the Pythagorean identity.** $b^2\cos^2 C + b^2\sin^2 C = b^2(\cos^2 C + \sin^2 C) = b^2$, so
$$c^2 = a^2 + b^2 - 2ab\cos C. \qquad\blacksquare$$
--- step
**Check the special case.** If $C = 90^\circ$, then $\cos C = 0$ and the rule becomes $c^2 = a^2 + b^2$: Pythagoras. The term $-2ab\cos C$ is the correction Pythagoras needs when the angle is not a right angle.
:::

**A second proof, with the height.** Drop the perpendicular from $A$ to $BC$, with foot $D$, and suppose $C$ is acute so that $CD = b\cos C$ and $AD = b\sin C$. Then $BD = a - b\cos C$, and Pythagoras in triangle $ABD$ gives $c^2 = (a - b\cos C)^2 + b^2\sin^2 C$, which expands to the same result. This is the same calculation as the coordinate proof, but the coordinate version avoids a separate diagram for the obtuse case.

**Reading the sign.** The rearranged form says a lot at a glance:
$$\cos C = \frac{a^2 + b^2 - c^2}{2ab}.$$
The denominator is positive, so the sign of $\cos C$ is the sign of $a^2 + b^2 - c^2$:

- $c^2 < a^2 + b^2$: $\cos C > 0$, angle $C$ is **acute**;
- $c^2 = a^2 + b^2$: $\cos C = 0$, angle $C$ is a **right angle**;
- $c^2 > a^2 + b^2$: $\cos C < 0$, angle $C$ is **obtuse**.

Because cosine distinguishes acute from obtuse, the inverse cosine on a calculator always gives the right angle between $0^\circ$ and $180^\circ$. So when you have a choice, **find the largest angle with the cosine rule first**: then the other two angles are certainly acute and the sine rule cannot mislead you.

**Worked numerically.** Sides 4, 5 and 6. The largest angle is opposite 6:
$$\cos\theta = \frac{4^2 + 5^2 - 6^2}{2 \times 4 \times 5} = \frac{5}{40} = \frac18, \qquad \theta = 82.8^\circ.$$
Since $\tfrac18 > 0$ the angle is acute, so the triangle is acute-angled throughout.

**Two cautions.** First, when the cosine is negative, keep the minus sign with care: $c^2 = 7^2 + 8^2 - 2 \times 7 \times 8 \cos 120^\circ = 49 + 64 + 56 = 169$, so $c = 13$. A calculator typed as `49 + 64 - 112 cos 120` gets this right; a student who writes $-112 \times 0.5$ has dropped the sign of $\cos 120^\circ = -\tfrac12$. Second, the rule is $a^2 = b^2 + c^2 - 2bc\cos A$, not $(b^2 + c^2 - 2bc)\cos A$: the cosine multiplies only the last term. Calculators evaluate it correctly if you type it as written.

Pause and predict: a triangle has sides 7, 8 and 13. Is it acute, right-angled or obtuse? ($7^2 + 8^2 = 113 < 169 = 13^2$, so the angle opposite 13 is obtuse; in fact its cosine is $\tfrac{113 - 169}{112} = -\tfrac12$, so the angle is exactly $120^\circ$, the value used in the caution above.)

# The area of a triangle
**The formula.** For any triangle,
$$\text{Area} = \tfrac12 ab\sin C,$$
where $a$ and $b$ are two sides and $C$ is the angle **between** them (the included angle). Cycling the letters, the area is also $\tfrac12 bc\sin A$ and $\tfrac12 ca\sin B$.

**Proof.** Take $BC = a$ as the base. The height from $A$ to the line $BC$ is $b\sin C$: this is the $y$-coordinate of $A$ in the coordinate set-up used to prove the cosine rule, $A = (b\cos C, b\sin C)$, and it is valid whether $C$ is acute or obtuse because $\sin C > 0$ for $0^\circ < C < 180^\circ$. So
$$\text{Area} = \tfrac12 \times \text{base} \times \text{height} = \tfrac12 \times a \times b\sin C.$$

**Consequences.**

- **Maximum area.** For fixed sides $a$ and $b$, the area is largest when $\sin C = 1$, that is when $C = 90^\circ$, and the maximum is $\tfrac12 ab$.
- **Two angles give the same area.** Since $\sin C = \sin(180^\circ - C)$, an acute angle and its supplement give the same area. So "find angle $C$, given the area" has two answers in general, and you must decide (often from a diagram or from the statement that $C$ is obtuse) which is intended.
- **Link to the sine rule.** Equating $\tfrac12 bc\sin A = \tfrac12 ca\sin B$ and dividing by $\tfrac12 abc$ gives $\tfrac{\sin A}{a} = \tfrac{\sin B}{b}$: the sine rule again, from areas.

**Worked numerically.** Sides 6 cm and 8 cm, area 12 cm$^2$. Then $12 = \tfrac12 \times 6 \times 8 \times \sin C$, so $\sin C = \tfrac{12}{24} = \tfrac12$ and $C = 30^\circ$ or $C = 150^\circ$. Both triangles exist, and they have different third sides: by the cosine rule, $c^2 = 100 - 96\cos C$, which is $100 - 48\sqrt3$ for $30^\circ$ and $100 + 48\sqrt3$ for $150^\circ$.

::: viz plot x=0:180 y=-2:42 | The area $\tfrac12 ab\sin C$ as the included angle C runs from $0^\circ$ to $180^\circ$. Start with a = 6 and b = 8 and find the peak: it is at $C = 90^\circ$ with area $\tfrac12 \times 6 \times 8 = 24$. Then drag the target level k to 12 and read off the two angles, $30^\circ$ and $150^\circ$, that give the same area. Change a and b: the peak height changes but its position never does.
y = 0.5*a*b*sin(x*pi/180)
y = k
param a = 6 [1, 9]
param b = 8 [1, 9]
param k = 12 [0, 40]
:::

**Segments and compound shapes.** Areas of triangles combine with sectors in the next lesson (radians, arcs and sectors) to give the areas of segments of circles, $\tfrac12 r^2\theta - \tfrac12 r^2\sin\theta$. In degree questions at AS, you will often find the area of a quadrilateral by splitting it along a diagonal into two triangles and using $\tfrac12 ab\sin C$ for each.

Pause and predict: an equilateral triangle has side $s$. What is its area? ($\tfrac12 s^2\sin 60^\circ = \tfrac{\sqrt3}{4}s^2$. For $s = 2$ that is $\sqrt3$, which agrees with the half-equilateral triangle of the second section: two copies of a triangle with base 1 and height $\sqrt3$.)

# Solving triangles in context
**Choosing the rule.** Every triangle problem starts by labelling and asking what you know.

| You know | Use | Watch out for |
|---|---|---|
| two angles and a side (AAS, ASA) | angle sum, then the sine rule | nothing: always one triangle |
| two sides and the included angle (SAS) | the cosine rule for the third side | a negative cosine for an obtuse angle |
| three sides (SSS) | the cosine rule for an angle | the triangle inequality: no triangle if one side is at least the sum of the others |
| two sides and a non-included angle (SSA) | the sine rule for an angle, or the cosine rule as a quadratic | the ambiguous case |
| any two sides and the included angle, wanting area | $\tfrac12 ab\sin C$ | the angle must be the one between the sides |

**Bearings.** A bearing is an angle measured **clockwise from north**, written with three figures: $050^\circ$, $170^\circ$, $305^\circ$. The skill is turning bearings into the interior angles of a triangle. Three facts do all the work.

1. North lines at different points are parallel, so **co-interior angles** between them add to $180^\circ$ and **alternate angles** are equal.
2. The **back bearing** (the bearing of $A$ from $B$, given the bearing of $B$ from $A$) differs by $180^\circ$: if $B$ is on bearing $050^\circ$ from $A$, then $A$ is on bearing $230^\circ$ from $B$.
3. The interior angle at a point is the difference between the bearings of the two lines leaving it (taken the right way round, so that the result is between $0^\circ$ and $180^\circ$).

For instance, two ships leave a lighthouse $L$: $P$ is 6 km away on a bearing of $030^\circ$, and $Q$ is 9 km away on a bearing of $110^\circ$. The angle $PLQ$ is $110^\circ - 30^\circ = 80^\circ$, so by the cosine rule $PQ^2 = 36 + 81 - 108\cos 80^\circ$, giving $PQ = 9.91$ km. Always draw a north line at every point you use, even if it feels unnecessary.

**Three dimensions.** A three-dimensional problem is solved by finding a right-angled or general triangle that contains the unknown, drawing it flat, and solving it. The **angle between a line and a plane** is the angle between the line and its projection (its "shadow") on the plane. For a cuboid 3 by 4 by 12, the diagonal of the 3 by 4 base is 5, and the space diagonal makes an angle $\tan^{-1}\tfrac{12}{5} = 67.4^\circ$ with the base. Longer problems chain triangles together: find one length in one triangle, then use it in the next.

**Keep full accuracy.** In a chain of calculations, store intermediate results in the calculator memory and round only the final answer. Rounding a length to 3 significant figures and then using it in the cosine rule can change the final answer in the third figure, and the accuracy mark is lost. When writing a solution, quote intermediate values to at least 4 significant figures and say you used the unrounded value.

**Exact answers.** Every A-level Mathematics paper on all three boards allows a calculator, so examiners test exact work by wording instead: whenever a question says "exact", "show that" or "without a calculator", work in surds and the special angles, and show every step. A favourite design: three sides chosen so that $\cos\theta$ comes out as $\pm\tfrac12$ or $\pm\tfrac{\sqrt2}{2}$, followed by "find the exact area".

Pause and predict: you know sides 9 and 7 and the angle of $40^\circ$ opposite the side of 7. Which rule first, and what must you check? (The sine rule for the angle opposite 9, which is SSA, so check the ambiguous case: $\sin B = \tfrac{9\sin 40^\circ}{7} = 0.826$, giving $55.7^\circ$ or $124.3^\circ$, and since $40^\circ + 124.3^\circ < 180^\circ$, both triangles exist.)

# How this topic is examined
**Question types and a method for each.**

1. **"Find the exact value of ..."** Quadrant, reference angle, special triangle, sign. Write each step; a bare answer of $-\tfrac{\sqrt3}{2}$ with no working may still score, but one slip with no method shown scores nothing.
2. **"Find the length / the angle"** in a triangle. Label the diagram with $a$, $b$, $c$ and $A$, $B$, $C$; write the rule in symbols; substitute; then evaluate. The method mark is usually for a correct substitution into a correct rule, and the accuracy mark for the answer to 3 significant figures (or the accuracy the question asks for).
3. **"Show that $\cos\theta = \ldots$"** The answer is given, so every line must appear: the rule, the substitution with numbers, the arithmetic, and the given result. Never work backwards from the answer.
4. **"Find the two possible values"** or any SSA data. Find the acute angle from the sine rule, its supplement, test both against the angle sum, and state the outcome.
5. **"Find the area"** or "given the area, find the angle". Use $\tfrac12 ab\sin C$ with the included angle; for the reverse problem, give both $C$ and $180^\circ - C$ and decide which applies.
6. **Bearings and three-dimensional contexts.** Draw a clear diagram first, with north lines or the flat triangle you will solve. Most lost marks in these questions are diagram errors, not trigonometry errors.
7. **Unstructured multi-step problems** (AQA and OCR set more of these). Plan the chain of triangles before calculating, and keep the unrounded values.

**Calculator discipline.** Make sure the calculator is in **degree** mode for this lesson. A tell-tale sign of radian mode: $\sin 30$ comes out as $-0.988$ rather than $0.5$. From the next lesson onwards, A-level questions are often in radians, and you will switch modes; check every time.

**What the mark schemes reward.** A correct rule quoted and correctly substituted (M1), correct evaluation (A1), and, in "show that" questions, a clear final line matching the given result (A1). In the ambiguous case, a mark is often reserved specifically for the obtuse alternative, and another for rejecting an impossible one with a reason.

Pause and predict: you are asked to show that the largest angle of the triangle with sides 5, 7 and 8 is less than $90^\circ$. What is the quickest complete argument? ($5^2 + 7^2 = 74 > 64 = 8^2$, so by the cosine rule $\cos\theta = \tfrac{74 - 64}{70} = \tfrac17 > 0$, and the angle opposite 8 is acute. One line of rule, one line of numbers, one line of conclusion.)

# Worked examples
::: example d1 | Exact values at any angle
Without a calculator, find the exact values of
(a) $\sin 120^\circ$, (b) $\cos 225^\circ$, (c) $\tan 330^\circ$,
and hence show that $\sin 120^\circ \tan 330^\circ = -\tfrac12$.
--- solution
(a) $120^\circ$ is in the second quadrant, where sine is positive. The reference angle is $180^\circ - 120^\circ = 60^\circ$. So
$$\sin 120^\circ = \sin 60^\circ = \frac{\sqrt3}{2}.$$

(b) $225^\circ$ is in the third quadrant, where cosine is negative. The reference angle is $225^\circ - 180^\circ = 45^\circ$. So
$$\cos 225^\circ = -\cos 45^\circ = -\frac{\sqrt2}{2}.$$

(c) $330^\circ$ is in the fourth quadrant, where tangent is negative. The reference angle is $360^\circ - 330^\circ = 30^\circ$. So
$$\tan 330^\circ = -\tan 30^\circ = -\frac{\sqrt3}{3}.$$

Then
$$\sin 120^\circ \tan 330^\circ = \frac{\sqrt3}{2} \times \left(-\frac{\sqrt3}{3}\right) = -\frac{3}{6} = -\frac12, \text{ as required.}$$

**Check.** On a calculator in degree mode, $\sin 120^\circ \approx 0.866$, $\cos 225^\circ \approx -0.707$ and $\tan 330^\circ \approx -0.577$, matching $\tfrac{\sqrt3}{2}$, $-\tfrac{\sqrt2}{2}$ and $-\tfrac{\sqrt3}{3}$.
:::

::: example d2 | Two angles and a side: the sine rule and the area
In triangle $ABC$, angle $A = 40^\circ$, angle $B = 75^\circ$ and $BC = 9$ cm.
(a) Find the lengths of $AC$ and $AB$.
(b) Find the area of the triangle.
Give your answers to 3 significant figures.
--- solution
**Label.** $BC = a = 9$ is opposite $A = 40^\circ$, so $(a, A)$ is a matched pair. The third angle is $C = 180^\circ - 40^\circ - 75^\circ = 65^\circ$.

(a) By the sine rule,
$$b = AC = \frac{a\sin B}{\sin A} = \frac{9\sin 75^\circ}{\sin 40^\circ} = 13.524\ldots = 13.5 \text{ cm},$$
$$c = AB = \frac{a\sin C}{\sin A} = \frac{9\sin 65^\circ}{\sin 40^\circ} = 12.689\ldots = 12.7 \text{ cm}.$$

(b) Use two known sides and the angle between them, keeping the unrounded value of $b$:
$$\text{Area} = \tfrac12 ab\sin C = \tfrac12 \times 9 \times 13.524\ldots \times \sin 65^\circ = 55.157\ldots = 55.2 \text{ cm}^2.$$

**Check.** The largest angle, $B = 75^\circ$, is opposite the largest side, $AC = 13.5$, and the smallest angle, $A = 40^\circ$, is opposite the smallest side, $BC = 9$. The area from $\tfrac12 bc\sin A$ would give the same value.
:::

::: example d2 | Three sides: an exact angle and an exact area
A triangle has sides of length 7 cm, 8 cm and 13 cm.
(a) Show that the largest angle of the triangle is $120^\circ$.
(b) Find the exact area of the triangle.
(c) Find the smallest angle, to 1 decimal place.
--- solution
(a) The largest angle $\theta$ is opposite the largest side, 13 cm. By the cosine rule,
$$\cos\theta = \frac{7^2 + 8^2 - 13^2}{2 \times 7 \times 8} = \frac{49 + 64 - 169}{112} = \frac{-56}{112} = -\frac12.$$
Since $0^\circ < \theta < 180^\circ$ and $\cos\theta = -\tfrac12$, $\theta = 120^\circ$.

(b) The angle of $120^\circ$ lies between the sides of 7 and 8, so
$$\text{Area} = \tfrac12 \times 7 \times 8 \times \sin 120^\circ = 28 \times \frac{\sqrt3}{2} = 14\sqrt3 \text{ cm}^2.$$

(c) The smallest angle $\phi$ is opposite the side of 7. Since the triangle already has an obtuse angle, $\phi$ is acute, so the sine rule is safe:
$$\sin\phi = \frac{7\sin 120^\circ}{13} = \frac{7\sqrt3}{26} = 0.4663\ldots, \qquad \phi = 27.8^\circ.$$

**Check.** The cosine rule directly: $\cos\phi = \tfrac{13^2 + 8^2 - 7^2}{2 \times 13 \times 8} = \tfrac{184}{208} = 0.8846\ldots$, which gives $27.8^\circ$ again. The third angle is $180^\circ - 120^\circ - 27.8^\circ = 32.2^\circ$, opposite the side of 8, which fits the ordering of the sides.
:::

::: example d3 | The ambiguous case, solved two ways
In triangle $ABC$, $AC = 9$ cm, $BC = 6$ cm and angle $BAC = 35^\circ$.
(a) Show that there are two possible triangles, and find the two possible sizes of angle $ABC$.
(b) Find the two possible lengths of $AB$.
--- solution
(a) **Label.** $a = BC = 6$ is opposite $A = 35^\circ$ (a matched pair) and $b = AC = 9$ is opposite the unknown angle $B$. This is SSA data. By the sine rule,
$$\sin B = \frac{b\sin A}{a} = \frac{9\sin 35^\circ}{6} = 0.8603\ldots$$
Since $0.8603 < 1$, there are two angles between $0^\circ$ and $180^\circ$ with this sine:
$$B_1 = 59.36^\circ \;(\text{to 2 d.p.}), \qquad B_2 = 180^\circ - 59.36^\circ = 120.64^\circ.$$
Test both against the angle sum: $35^\circ + 59.36^\circ < 180^\circ$ and $35^\circ + 120.64^\circ = 155.64^\circ < 180^\circ$. Both leave a positive third angle, so both triangles exist. So $B = 59.4^\circ$ or $B = 120.6^\circ$ (1 d.p.).

(The geometric test agrees: the height is $h = b\sin A = 9\sin 35^\circ = 5.16$, and $5.16 < 6 < 9$, so there are two triangles.)

(b) **Method 1: sine rule.** The third angles are $C_1 = 180^\circ - 35^\circ - 59.36^\circ = 85.64^\circ$ and $C_2 = 180^\circ - 35^\circ - 120.64^\circ = 24.36^\circ$. Then
$$c_1 = \frac{6\sin 85.64^\circ}{\sin 35^\circ} = 10.43 \text{ cm}, \qquad c_2 = \frac{6\sin 24.36^\circ}{\sin 35^\circ} = 4.31 \text{ cm}.$$
(Use the unrounded angles from the calculator memory.)

**Method 2: cosine rule as a quadratic.** With $c = AB$ unknown, $a^2 = b^2 + c^2 - 2bc\cos A$ gives
$$36 = 81 + c^2 - 18c\cos 35^\circ \iff c^2 - (18\cos 35^\circ)c + 45 = 0.$$
Here $18\cos 35^\circ = 14.744\ldots$, so
$$c = \frac{14.744\ldots \pm \sqrt{14.744\ldots^2 - 180}}{2} = 10.43 \text{ or } 4.31.$$
Both roots are positive, confirming two triangles. So $AB = 10.4$ cm or $4.31$ cm (3 s.f.).

**Check.** The roots multiply to $45 = b^2 - a^2$ and add to $14.744 = 2b\cos A$, as the quadratic requires: $10.430 \times 4.314 = 45.00$ and $10.430 + 4.314 = 14.744$.
:::

::: example d3 | A bearings problem
A boat sails 12 km from a harbour $O$ on a bearing of $050^\circ$ to a buoy $P$. It then sails 8 km on a bearing of $170^\circ$ to a point $Q$.
(a) Show that angle $OPQ = 60^\circ$.
(b) Find the exact distance $OQ$.
(c) Find the bearing of $Q$ from $O$, to the nearest degree.
--- solution
(a) At $P$, draw a north line. The bearing of $O$ from $P$ is the back bearing $050^\circ + 180^\circ = 230^\circ$. The bearing of $Q$ from $P$ is $170^\circ$. The angle between the two lines leaving $P$ is
$$\angle OPQ = 230^\circ - 170^\circ = 60^\circ.$$
(Check with directions: a bearing of $230^\circ$ points $50^\circ$ west of south, and a bearing of $170^\circ$ points $10^\circ$ east of south, so the angle between them is $50^\circ + 10^\circ = 60^\circ$.)

(b) By the cosine rule in triangle $OPQ$, with $OP = 12$, $PQ = 8$ and the included angle $60^\circ$,
$$OQ^2 = 12^2 + 8^2 - 2 \times 12 \times 8 \times \cos 60^\circ = 144 + 64 - 96 = 112,$$
so $OQ = \sqrt{112} = 4\sqrt7$ km ($\approx 10.6$ km).

(c) Let $\theta = \angle POQ$. By the sine rule,
$$\sin\theta = \frac{8\sin 60^\circ}{4\sqrt7} = \frac{4\sqrt3}{4\sqrt7} = \sqrt{\tfrac37} = 0.6546\ldots$$
The angle $\theta$ is opposite $PQ = 8$, which is not the longest side ($OP = 12$ is), so $\theta$ is acute: $\theta = 40.89^\circ$. The bearing of $Q$ from $O$ is therefore
$$050^\circ + 40.89^\circ = 090.89^\circ \approx 091^\circ.$$

**Check with coordinates** (east, north): $P = (12\sin 50^\circ, 12\cos 50^\circ)$ and $Q = P + (8\sin 170^\circ, 8\cos 170^\circ) = (10.582, -0.165)$. Its distance from $O$ is $10.583 = 4\sqrt7$, and it is just south of due east, which is a bearing of just over $090^\circ$.
:::

::: stretch | Heron's formula and the circumradius
(a) Using $\text{Area} = \tfrac12 ab\sin C$, the cosine rule and $\sin^2 C = 1 - \cos^2 C$, prove **Heron's formula**: a triangle with sides $a$, $b$, $c$ and semi-perimeter $s = \tfrac12(a + b + c)$ has
$$\text{Area} = \sqrt{s(s - a)(s - b)(s - c)}.$$
(b) Find the area of the triangle with sides 13, 14 and 15.
(c) Show that the circumradius of any triangle is $R = \dfrac{abc}{4 \times \text{Area}}$, and find $R$ for the triangle in (b).
--- solution
(a) Let $\Delta$ be the area. Then $\Delta = \tfrac12 ab\sin C$, so
$$16\Delta^2 = 4a^2b^2\sin^2 C = 4a^2b^2(1 - \cos^2 C) = (2ab)^2 - (2ab\cos C)^2.$$
By the cosine rule $2ab\cos C = a^2 + b^2 - c^2$. So, as a difference of two squares,
$$16\Delta^2 = \big(2ab - (a^2 + b^2 - c^2)\big)\big(2ab + (a^2 + b^2 - c^2)\big) = \big(c^2 - (a - b)^2\big)\big((a + b)^2 - c^2\big).$$
Each bracket is again a difference of two squares:
$$16\Delta^2 = (c - a + b)(c + a - b)(a + b - c)(a + b + c).$$
Now $a + b + c = 2s$, $-a + b + c = 2(s - a)$, $a - b + c = 2(s - b)$ and $a + b - c = 2(s - c)$. So
$$16\Delta^2 = 16\,s(s - a)(s - b)(s - c),$$
and since $\Delta > 0$, $\Delta = \sqrt{s(s - a)(s - b)(s - c)}$. $\blacksquare$

(b) $s = \tfrac12(13 + 14 + 15) = 21$, so
$$\Delta = \sqrt{21 \times 8 \times 7 \times 6} = \sqrt{7056} = 84.$$
(Check another way: the cosine rule gives the angle opposite 13 as $\cos A = \tfrac{14^2 + 15^2 - 13^2}{2 \times 14 \times 15} = \tfrac{252}{420} = \tfrac35$, so $\sin A = \tfrac45$ and $\Delta = \tfrac12 \times 14 \times 15 \times \tfrac45 = 84$.)

(c) From the sine rule, $2R = \dfrac{a}{\sin A}$. From the area formula, $\sin A = \dfrac{2\Delta}{bc}$. So
$$2R = \frac{a}{2\Delta / (bc)} = \frac{abc}{2\Delta}, \qquad R = \frac{abc}{4\Delta}.$$
For the 13, 14, 15 triangle, $R = \dfrac{13 \times 14 \times 15}{4 \times 84} = \dfrac{2730}{336} = \dfrac{65}{8} = 8.125$.

**Why it matters.** Heron's formula is the bridge between the "three sides" information of the cosine rule and the area, with no angle in sight. The factorisation also proves the **triangle inequality**: the area is real and positive only if every bracket $s - a$, $s - b$, $s - c$ is positive, that is, each side is less than the sum of the other two.
:::

# Common mistakes
- **Calculator in radian mode.** $\sin 30$ giving $-0.988$ is the giveaway. Check the mode at the start of every trigonometry question.
- **Missing the second triangle.** In SSA data, the sine rule gives an acute angle $B_1$; always test $180^\circ - B_1$ as well. Losing the obtuse case is the single most common error in the topic.
- **Inventing a second triangle that does not exist.** The supplement is only valid if $A + (180^\circ - B_1) < 180^\circ$. State the test.
- **Using the sine rule for the largest angle.** If the angle you want might be obtuse, the calculator's $\sin^{-1}$ will give the acute supplement instead. Use the cosine rule for the largest angle.
- **Sign errors with obtuse angles in the cosine rule.** $\cos 120^\circ = -\tfrac12$, so $-2ab\cos 120^\circ = +ab$: the third side gets **longer** than Pythagoras would give.
- **Mis-reading the cosine rule.** It is $a^2 = b^2 + c^2 - 2bc\cos A$, not $(b^2 + c^2 - 2bc)\cos A$, and the side on the left must be opposite the angle on the right.
- **Wrong angle in the area formula.** $\tfrac12 ab\sin C$ needs the angle **between** $a$ and $b$.
- **Premature rounding.** Rounding a side to 3 s.f. and reusing it can spoil the next answer. Store values in the calculator memory.
- **Wrong sign at an angle outside $0^\circ$ to $90^\circ$.** Find the quadrant first; do not guess from the reference angle.
- **Bearings measured the wrong way.** Bearings are clockwise from north and have three figures: $050^\circ$, not $50^\circ$ anticlockwise.

# Exam technique
- **Label first.** Write $a$, $b$, $c$ and $A$, $B$, $C$ on the diagram before writing any rule. Half of all wrong substitutions come from an unlabelled diagram.
- **Quote the rule in symbols, then substitute.** The method mark is for a correct rule with correct values; a bare number risks losing it.
- **Choose the rule by the data.** Matched pair available: sine rule. SAS or SSS: cosine rule. Wanting area: $\tfrac12 ab\sin C$.
- **Largest angle first** when finding all the angles from three sides.
- **In "show that" questions**, show every intermediate value and finish with a sentence that states the given result.
- **For the ambiguous case**, write a line such as "$B = 59.4^\circ$ or $180^\circ - 59.4^\circ = 120.6^\circ$; both are possible since $35^\circ + 120.6^\circ < 180^\circ$."
- **Give the accuracy asked for.** If none is specified, 3 significant figures for lengths and 1 decimal place for angles in degrees are the usual expectation, and examiners accept more.
- **Sanity check**: the largest side is opposite the largest angle, and the angles add to $180^\circ$.

# Board notes
- **AQA 7357.** E1 (definitions for all arguments, sine and cosine rules, area) and E3 (graphs, symmetries, periodicity, exact values) are AS content (7356 includes both), but radian measure is A-level only: at AS, AQA uses degrees. AQA often sets unstructured problems mixing these rules with circles or vectors, and its mark schemes regularly award a mark for rejecting an impossible second triangle with a stated reason.
- **Edexcel 9MA0.** Topic 5.1 has the same content; the guidance says the definitions use the unit circle and that the ambiguous case is included. At AS (8MA0) Edexcel works in degrees; radian measure is in the full A level. Edexcel likes "show that" angle questions and contexts such as fields, plots of land and bearings.
- **OCR H240.** Statements 1.05a, 1.05b and 1.05c. The guidance for 1.05b says questions may include bearings and may require the ambiguous case of the sine rule. Unlike AQA and Edexcel, OCR also puts radian measure (1.05d) in the AS content, so OCR AS papers can mix degrees and radians.
- **All three boards** allow a calculator on every paper, so exactness is tested by wording ("exact", "show that") rather than by a non-calculator paper.

# Connections
- **Circles.** The unit circle $x^2 + y^2 = 1$ defines $\sin$ and $\cos$; the circumcircle gives the meaning of the sine rule ratio, $2R$; the angle in a semicircle appears in the circumcircle proof.
- **Radians, arcs and sectors** (the next lesson). The same functions measured in radians; segment areas combine sectors with $\tfrac12 r^2\sin\theta$.
- **Trig identities and equations.** $\tan\theta = \tfrac{\sin\theta}{\cos\theta}$ and $\sin^2\theta + \cos^2\theta = 1$ come from the unit circle; the symmetries here are the tools for finding every solution of $\sin x = k$ in an interval.
- **Vectors.** The cosine rule is the scalar product in disguise: $|\mathbf a - \mathbf b|^2 = |\mathbf a|^2 + |\mathbf b|^2 - 2\mathbf a \cdot \mathbf b$, with $\mathbf a \cdot \mathbf b = |\mathbf a||\mathbf b|\cos\theta$.
- **Mechanics.** Resolving forces, the triangle of forces and Lami-type problems are sine and cosine rule calculations.
- **Computer science.** Rotations in graphics use $(x, y) \mapsto (x\cos\theta - y\sin\theta,\; x\sin\theta + y\cos\theta)$; distance between two GPS points uses a spherical version of the cosine rule.

# Summary
- In a right-angled triangle, $\sin = \tfrac{\text{opp}}{\text{hyp}}$, $\cos = \tfrac{\text{adj}}{\text{hyp}}$, $\tan = \tfrac{\text{opp}}{\text{adj}}$; exact values at $30^\circ$, $45^\circ$, $60^\circ$ come from half an equilateral triangle and half a square.
- For all angles, $(\cos\theta, \sin\theta)$ is the point on the unit circle at angle $\theta$; $\tan\theta = \tfrac{\sin\theta}{\cos\theta}$ is the gradient of $OP$; signs follow CAST.
- $\sin(180^\circ - \theta) = \sin\theta$ but $\cos(180^\circ - \theta) = -\cos\theta$: sine cannot tell acute from obtuse, cosine can.
- Sine rule: $\tfrac{a}{\sin A} = \tfrac{b}{\sin B} = \tfrac{c}{\sin C} = 2R$. Needs a matched side and angle.
- Ambiguous case (SSA, $A$ acute): no triangle if $a < b\sin A$, one if $a = b\sin A$ or $a \ge b$, two if $b\sin A < a < b$.
- Cosine rule: $a^2 = b^2 + c^2 - 2bc\cos A$; for SAS and SSS; the sign of $b^2 + c^2 - a^2$ says whether $A$ is acute, right or obtuse.
- Area $= \tfrac12 ab\sin C$, with $C$ between $a$ and $b$; an angle and its supplement give the same area.
- Keep full accuracy, label first, largest angle by the cosine rule first.

# Sources
- AQA, A-level Mathematics specification 7357, Section 3.5 E: Trigonometry, statements E1 and E3; and AS Mathematics 7356, Section E: Trigonometry (which omits radian measure). https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7357/specification/subject-content/e-trigonometry and https://www.aqa.org.uk/subjects/mathematics/as-level/mathematics-7356/specification/subject-content/e-trigonometry
- Pearson Edexcel, A-level Mathematics specification 9MA0, Topic 5: Trigonometry, 5.1 and its guidance on the unit circle and the ambiguous case.
- OCR, A-level Mathematics A specification H240, section 1.05 Trigonometry, statements 1.05a to 1.05c and the guidance on bearings and the ambiguous case. https://www.kesgrave.suffolk.sch.uk/media/308723-specification-accredited-a-level-gce-mathematics-a-h240.pdf
- TLMaths, A-level Maths, Full A level, E: Trigonometry, E1 Trigonometry (videos on the sine rule, cosine rule, ambiguous case and area). https://sites.google.com/view/tlmaths/home/a-level-maths/full-a-level/e-trigonometry/e1-trigonometry
- Maths Genie, A Level Maths (Edexcel 9MA0) videos: sine and cosine rules, area of a triangle and the ambiguous case. https://mathsgenie.co.uk/a-level/maths/edexcel/videos
- STEP Support Programme, A-level support notes (trigonometry), for the Heron's formula style of stretch argument. https://step.maths.org/node/13

# Retrieval
Q: State the exact values of $\sin 60^\circ$, $\cos 45^\circ$ and $\tan 30^\circ$.
A: $\tfrac{\sqrt3}{2}$, $\tfrac{\sqrt2}{2}$ and $\tfrac{\sqrt3}{3}$ (that is, $\tfrac{1}{\sqrt3}$).
Q: How are $\sin\theta$ and $\cos\theta$ defined for any angle?
A: Turn anticlockwise through $\theta$ from $(1, 0)$ on the unit circle; $\cos\theta$ is the $x$-coordinate and $\sin\theta$ the $y$-coordinate of the point reached.
Q: In which quadrant is only tangent positive?
A: The third, $180^\circ$ to $270^\circ$ (both coordinates negative, so their quotient is positive).
Q: Why does the sine rule have an ambiguous case and the cosine rule not?
A: $\sin(180^\circ - \theta) = \sin\theta$, so a sine value fits an acute and an obtuse angle; $\cos(180^\circ - \theta) = -\cos\theta$, so a cosine value fixes the angle.
Q: When does SSA data with acute $A$ give two triangles?
A: When $b\sin A < a < b$.
Q: State the cosine rule for side $a$, and its rearranged form.
A: $a^2 = b^2 + c^2 - 2bc\cos A$, and $\cos A = \tfrac{b^2 + c^2 - a^2}{2bc}$.
Q: What is the common value of $\tfrac{a}{\sin A}$ in any triangle?
A: $2R$, the diameter of the circumcircle.
Q: State the area formula and the condition on the angle.
A: $\tfrac12 ab\sin C$, where $C$ is the angle between sides $a$ and $b$.
Q: Which angle should you find first from three sides, and with which rule?
A: The largest (opposite the longest side), with the cosine rule, so the remaining angles are certainly acute.
Q: What is Heron's formula?
A: Area $= \sqrt{s(s - a)(s - b)(s - c)}$ with $s = \tfrac12(a + b + c)$.

# Questions
::: q mcq d1 id=tr-01 sec=1 kind=detail
Which of these is in the AS Mathematics content of OCR but **not** in the AS content of AQA or Edexcel?
- [ ] The sine rule, including the ambiguous case
- [ ] The area formula $\tfrac12 ab\sin C$
- [x] Radian measure, arc length and sector area
- [ ] Exact values of $\sin$, $\cos$ and $\tan$ at $30^\circ$, $45^\circ$ and $60^\circ$
--- explanation
OCR places 1.05d (radian measure, arcs and sectors) in its AS content, while AQA and Edexcel keep radians for the full A level and work in degrees at AS. The sine rule (with the ambiguous case), the area formula and the exact values are AS content on all three boards, so the other options are in everyone's AS course.
:::

::: q numeric d1 id=tr-02 sec=2 answer=5 tol=0
A right-angled triangle has hypotenuse 10 cm and an angle of $30^\circ$. Find the exact length, in cm, of the side opposite the $30^\circ$ angle.
--- explanation
$10\sin 30^\circ = 10 \times \tfrac12 = 5$. The side opposite $30^\circ$ is always half the hypotenuse, as in the half-equilateral triangle with sides 1, $\sqrt3$, 2.
:::

::: q mcq d1 id=tr-03 sec=2 kind=detail
What is the exact value of $\cos 30^\circ$?
- [ ] $\tfrac12$
- [x] $\tfrac{\sqrt3}{2}$
- [ ] $\tfrac{\sqrt2}{2}$
- [ ] $\tfrac{1}{\sqrt3}$
--- explanation
In the half-equilateral triangle (sides 1, $\sqrt3$, 2), the side adjacent to $30^\circ$ is $\sqrt3$, so $\cos 30^\circ = \tfrac{\sqrt3}{2}$. $\tfrac12$ is $\cos 60^\circ$ (or $\sin 30^\circ$), $\tfrac{\sqrt2}{2}$ is $\cos 45^\circ$, and $\tfrac{1}{\sqrt3}$ is $\tan 30^\circ$.
:::

::: q numeric d1 id=tr-22 sec=2 answer=1.0833 tol=0.001
Find the value of $\sin^2 45^\circ + \cos^2 60^\circ + \tan^2 30^\circ$, giving your answer to 4 decimal places (it is a fraction with denominator 12).
--- explanation
$\tfrac12 + \tfrac14 + \tfrac13 = \tfrac{6 + 3 + 4}{12} = \tfrac{13}{12} = 1.0833$. The common slip is $\tan^2 30^\circ = 3$, which is $\tan^2 60^\circ$.
:::

::: q mcq d1 id=tr-04 sec=3
What is the exact value of $\sin 210^\circ$?
- [ ] $\tfrac12$
- [x] $-\tfrac12$
- [ ] $-\tfrac{\sqrt3}{2}$
- [ ] $\tfrac{\sqrt3}{2}$
--- explanation
$210^\circ$ is in the third quadrant (sine negative) with reference angle $30^\circ$, so $\sin 210^\circ = -\sin 30^\circ = -\tfrac12$. $\tfrac12$ forgets the sign; $-\tfrac{\sqrt3}{2}$ uses the reference angle $60^\circ$ (that would be $\sin 240^\circ$); $\tfrac{\sqrt3}{2}$ makes both errors.
:::

::: q mcq d1 id=tr-05 sec=3 kind=detail
An angle $\theta$ has $\sin\theta < 0$ and $\tan\theta > 0$. In which interval does $\theta$ lie?
- [ ] $0^\circ < \theta < 90^\circ$
- [ ] $90^\circ < \theta < 180^\circ$
- [x] $180^\circ < \theta < 270^\circ$
- [ ] $270^\circ < \theta < 360^\circ$
--- explanation
Sine negative means $y < 0$ (third or fourth quadrant); tangent positive means $x$ and $y$ have the same sign, so $x < 0$ too: the third quadrant. In the first all are positive; in the second sine is positive; in the fourth tangent is negative.
:::

::: q numeric d2 id=tr-06 sec=3 answer=0 tol=0
Without a calculator, find $\cos 300^\circ + \sin 330^\circ$.
--- explanation
$\cos 300^\circ = +\cos 60^\circ = \tfrac12$ (fourth quadrant, cosine positive) and $\sin 330^\circ = -\sin 30^\circ = -\tfrac12$ (fourth quadrant, sine negative). The sum is 0.
:::

::: q mcq d2 id=tr-21 sec=3 kind=detail
Which of the following is equal to $\sin 160^\circ$?
- [x] $\sin 20^\circ$
- [ ] $-\sin 20^\circ$
- [ ] $\cos 20^\circ$
- [ ] $\sin 340^\circ$
--- explanation
$\sin(180^\circ - \theta) = \sin\theta$, so $\sin 160^\circ = \sin 20^\circ$ (about 0.342). $-\sin 20^\circ$ equals $\sin 200^\circ$ and $\sin 340^\circ$, which are in quadrants where sine is negative; $\cos 20^\circ = \sin 70^\circ$, about 0.940.
:::

::: q numeric d2 id=tr-07 sec=4 answer=11.31 tol=0.01
In triangle $ABC$, $A = 50^\circ$, $B = 60^\circ$ and $a = 10$ cm. Find $b$ in cm, to 2 decimal places.
--- explanation
$b = \tfrac{10\sin 60^\circ}{\sin 50^\circ} = \tfrac{8.660}{0.7660} = 11.31$ cm. Since $B > A$, $b > a$, as expected.
:::

::: q mcq d2 id=tr-08 sec=4 kind=detail
In any triangle, the common value of $\dfrac{a}{\sin A}$, $\dfrac{b}{\sin B}$ and $\dfrac{c}{\sin C}$ equals
- [ ] the radius of the circumcircle
- [x] the diameter of the circumcircle
- [ ] twice the area of the triangle
- [ ] the perimeter divided by $\pi$
--- explanation
The circumcircle proof gives $a = 2R\sin A$, so the ratio is $2R$, the diameter. "Radius" is off by a factor of 2. The area and perimeter options have no such relationship: the area is $\tfrac{abc}{4R}$, which involves all three sides.
:::

::: q numeric d2 id=tr-09 sec=5 answer=2 tol=0
In triangle $ABC$, $A = 30^\circ$, $b = AC = 10$ cm and $a = BC = 6$ cm. How many different triangles fit this data?
--- explanation
The height is $h = b\sin A = 5$. Since $5 < 6 < 10$, the circle of radius 6 about $C$ cuts the line twice on the correct side of $A$: two triangles. Check: $\sin B = \tfrac56$, $B = 56.4^\circ$ or $123.6^\circ$, and $30^\circ + 123.6^\circ < 180^\circ$.
:::

::: q mcq d2 id=tr-10 sec=5 kind=detail
Angle $A$ is acute and $a$, $b$ are given, with $a$ opposite $A$. Exactly which condition gives **two** possible triangles?
- [ ] $a > b$
- [ ] $a = b\sin A$
- [x] $b\sin A < a < b$
- [ ] $a < b\sin A$
--- explanation
Two triangles need the circle of radius $a$ about $C$ to cut the line twice beyond $A$: $a$ must exceed the height $b\sin A$ but be less than $b$. If $a \ge b$ there is one triangle; if $a = b\sin A$ exactly one right-angled triangle; if $a < b\sin A$ none.
:::

::: q numeric d3 id=tr-20 sec=5 answer=5.54 tol=0.01
In triangle $ABC$, $A = 40^\circ$, $b = AC = 10$ cm and $a = BC = 7$ cm. There are two possible lengths of $AB$. Find the difference between them, in cm, to 2 decimal places.
--- explanation
The cosine rule gives $49 = 100 + c^2 - 20c\cos 40^\circ$, that is $c^2 - (20\cos 40^\circ)c + 51 = 0$. The roots are $10.432$ and $4.889$, with difference $\sqrt{400\cos^2 40^\circ - 204} = 5.54$ cm. The difference of the roots of $x^2 + px + q = 0$ is $\sqrt{p^2 - 4q}$, a quick check.
:::

::: q numeric d2 id=tr-11 sec=6 answer=5.568 tol=0.002
Two sides of a triangle are 5 cm and 6 cm, and the angle between them is $60^\circ$. Find the third side, in cm, to 3 decimal places.
--- explanation
$c^2 = 25 + 36 - 2 \times 5 \times 6 \times \tfrac12 = 31$, so $c = \sqrt{31} = 5.568$ cm.
:::

::: q mcq d2 id=tr-12 sec=6 kind=detail
In triangle $ABC$, angle $C$ is obtuse exactly when
- [ ] $c^2 < a^2 + b^2$
- [ ] $c^2 = a^2 + b^2$
- [x] $c^2 > a^2 + b^2$
- [ ] $c > a + b$
--- explanation
$\cos C = \tfrac{a^2 + b^2 - c^2}{2ab}$ is negative exactly when $c^2 > a^2 + b^2$. The first condition gives an acute angle and the second a right angle. $c > a + b$ is impossible in any triangle (the triangle inequality).
:::

::: q numeric d2 id=tr-13 sec=6 answer=82.8 tol=0.05
A triangle has sides 4 cm, 5 cm and 6 cm. Find its largest angle, in degrees, to 1 decimal place.
--- explanation
The largest angle is opposite 6: $\cos\theta = \tfrac{16 + 25 - 36}{40} = \tfrac18$, so $\theta = 82.8^\circ$.
:::

::: q numeric d1 id=tr-14 sec=7 answer=10 tol=0
Find the area, in cm$^2$, of a triangle with sides 8 cm and 5 cm and an angle of $30^\circ$ between them.
--- explanation
$\tfrac12 \times 8 \times 5 \times \sin 30^\circ = 20 \times \tfrac12 = 10$ cm$^2$.
:::

::: q mcq d2 id=tr-15 sec=7 kind=detail
A triangle has sides 6 cm and 8 cm and area 12 cm$^2$. What are the possible sizes of the angle between the two given sides?
- [ ] $30^\circ$ only
- [ ] $60^\circ$ or $120^\circ$
- [x] $30^\circ$ or $150^\circ$
- [ ] $150^\circ$ only
--- explanation
$12 = \tfrac12 \times 6 \times 8 \sin C$ gives $\sin C = \tfrac12$, so $C = 30^\circ$ or $150^\circ$; both give a genuine triangle (third sides $4.11$ cm and $13.5$ cm). "$30^\circ$ only" forgets $\sin(180^\circ - \theta) = \sin\theta$; $60^\circ$ and $120^\circ$ would give $\sin C = \tfrac{\sqrt3}{2}$ and an area of $12\sqrt3$.
:::

::: q numeric d2 id=tr-16 sec=8 answer=9.91 tol=0.01
From a lighthouse $L$, ship $P$ is 6 km away on a bearing of $030^\circ$ and ship $Q$ is 9 km away on a bearing of $110^\circ$. Find the distance $PQ$ in km, to 2 decimal places.
--- explanation
Angle $PLQ = 110^\circ - 30^\circ = 80^\circ$. Then $PQ^2 = 36 + 81 - 108\cos 80^\circ = 98.25$, so $PQ = 9.91$ km.
:::

::: q mcq d2 id=tr-17 sec=8
You know two sides of a triangle and the angle between them, and you want the third side. Which is the right first step?
- [ ] The sine rule, after finding a second angle
- [x] The cosine rule, $a^2 = b^2 + c^2 - 2bc\cos A$
- [ ] The area formula, then Heron's formula
- [ ] Pythagoras' theorem
--- explanation
SAS data has no matched side and angle, so the sine rule cannot start; the cosine rule gives the third side directly. The area route is a long detour, and Pythagoras applies only if the given angle is $90^\circ$.
:::

::: q numeric d3 id=tr-18 sec=8 answer=67.4 tol=0.05
A cuboid has a base 3 cm by 4 cm and height 12 cm. Find the angle, in degrees to 1 decimal place, between a space diagonal and the base.
--- explanation
The projection of the space diagonal on the base is the base diagonal, $\sqrt{9 + 16} = 5$. The angle satisfies $\tan\theta = \tfrac{12}{5}$, so $\theta = 67.4^\circ$. (The space diagonal itself is 13.)
:::

::: q mcq d1 id=tr-19 sec=9 kind=detail
A student types $\sin 30$ into a calculator and gets $-0.988$. What has gone wrong?
- [ ] Nothing: $\sin 30^\circ$ is negative
- [x] The calculator is in radian mode
- [ ] The calculator is giving $\sin^{-1} 30$
- [ ] The calculator is giving $\cos 30^\circ$
--- explanation
$\sin(30 \text{ radians}) = -0.988$; in degree mode the answer is $0.5$. $\sin 30^\circ$ is positive (first quadrant), $\sin^{-1} 30$ is undefined (sines lie between $-1$ and $1$), and $\cos 30^\circ = 0.866$.
:::

::: q mcq d2 id=tr-26 sec=9
A question says "Show that $\cos\theta = \tfrac17$" for the largest angle of a triangle with sides 5, 7 and 8. Which answer earns full marks?
- [ ] "$\cos^{-1}(1/7) = 81.8^\circ$, which is the angle opposite 8, so $\cos\theta = \tfrac17$."
- [x] "$\cos\theta = \tfrac{5^2 + 7^2 - 8^2}{2 \times 5 \times 7} = \tfrac{10}{70} = \tfrac17$, as required."
- [ ] "$\cos\theta = 0.142857$, so $\cos\theta = \tfrac17$."
- [ ] "By the sine rule, $\sin\theta = \tfrac{8\sin 60^\circ}{7}$, so $\cos\theta = \tfrac17$."
--- explanation
A "show that" answer must reach the given result from the data, with the rule, the substitution and the arithmetic visible. The first option works backwards from the answer; the third gives an unexplained decimal; the fourth uses an angle that was never given.
:::

::: q written d2 id=tr-23 sec=6 marks=6
In triangle $ABC$, $AB = 5$ cm, $BC = 7$ cm and $CA = 8$ cm.
(a) Show that angle $BAC = 60^\circ$.
(b) Find the exact area of the triangle.
(c) Find the exact radius of the circle that passes through $A$, $B$ and $C$.
--- markscheme
- M1 Uses the cosine rule for the angle opposite $BC$: $\cos A = \tfrac{5^2 + 8^2 - 7^2}{2 \times 5 \times 8}$.
- A1 $\cos A = \tfrac{40}{80} = \tfrac12$, so $A = 60^\circ$, with a conclusion.
- M1 Uses $\tfrac12 bc\sin A$ with $b = 8$, $c = 5$.
- A1 $10\sqrt3$ cm$^2$.
- M1 Uses $\tfrac{a}{\sin A} = 2R$ with $a = 7$.
- A1 $R = \tfrac{7}{\sqrt3} = \tfrac{7\sqrt3}{3}$ cm.
--- model
(a) Angle $BAC$ is opposite $BC = 7$. By the cosine rule,
$$\cos A = \frac{AB^2 + AC^2 - BC^2}{2 \times AB \times AC} = \frac{25 + 64 - 49}{80} = \frac{40}{80} = \frac12,$$
so $A = 60^\circ$, as required.

(b) Area $= \tfrac12 \times 5 \times 8 \times \sin 60^\circ = 20 \times \tfrac{\sqrt3}{2} = 10\sqrt3$ cm$^2$.

(c) By the extended sine rule, $2R = \dfrac{7}{\sin 60^\circ} = \dfrac{14}{\sqrt3}$, so $R = \dfrac{7}{\sqrt3} = \dfrac{7\sqrt3}{3}$ cm ($\approx 4.04$ cm).
--- explanation
Part (c) can be checked with $R = \tfrac{abc}{4\Delta} = \tfrac{5 \times 7 \times 8}{40\sqrt3} = \tfrac{7}{\sqrt3}$, from the stretch problem.
:::

::: q written d3 id=tr-24 sec=5 marks=6
In triangle $ABC$, $AB = 10$ cm, $AC = 6$ cm and angle $ABC = 30^\circ$.
(a) Show that $BC = x$ cm satisfies $x^2 - 10\sqrt3\,x + 64 = 0$.
(b) Hence find the two possible exact lengths of $BC$, and explain why both triangles exist.
--- markscheme
- M1 Uses the cosine rule with the angle $30^\circ$ at $B$: $AC^2 = AB^2 + BC^2 - 2 \times AB \times BC\cos 30^\circ$.
- A1 $36 = 100 + x^2 - 20x \times \tfrac{\sqrt3}{2}$, rearranged to the given equation.
- M1 Solves the quadratic by formula or completing the square.
- A1 $x = 5\sqrt3 \pm \sqrt{11}$.
- B1 Both roots are positive (product 64 and sum $10\sqrt3$ are positive).
- B1 Hence both lengths give a valid triangle (two triangles), or equivalent reasoning with the height $10\sin 30^\circ = 5 < 6 < 10$.
--- model
(a) The angle $30^\circ$ is at $B$, between $AB = 10$ and $BC = x$, and opposite $AC = 6$. By the cosine rule,
$$6^2 = 10^2 + x^2 - 2 \times 10 \times x \times \cos 30^\circ \;\Rightarrow\; 36 = 100 + x^2 - 10\sqrt3\,x,$$
so $x^2 - 10\sqrt3\,x + 64 = 0$, as required.

(b) By the quadratic formula,
$$x = \frac{10\sqrt3 \pm \sqrt{300 - 256}}{2} = \frac{10\sqrt3 \pm 2\sqrt{11}}{2} = 5\sqrt3 \pm \sqrt{11}.$$
So $BC = 5\sqrt3 + \sqrt{11} \approx 11.98$ cm or $BC = 5\sqrt3 - \sqrt{11} \approx 5.34$ cm. Both are positive, so both give triangles: this is the ambiguous case, since the height from $A$ to the line $BC$ is $10\sin 30^\circ = 5$ and $5 < 6 < 10$.
--- explanation
The quadratic method avoids finding angles at all, and the sign of the product of the roots ($64 > 0$, that is $AB > AC$) is the algebraic form of the "$a < b$" condition.
:::

::: q written d3 id=tr-25 sec=7 marks=7
A triangle has sides $x$ cm and $(x + 2)$ cm with an angle of $120^\circ$ between them. The third side is 7 cm.
(a) Show that $3x^2 + 6x - 45 = 0$, and hence find $x$.
(b) Find the exact area of the triangle.
(c) Find the smallest angle of the triangle, to 1 decimal place.
--- markscheme
- M1 Cosine rule with $\cos 120^\circ = -\tfrac12$: $49 = x^2 + (x + 2)^2 - 2x(x + 2)\cos 120^\circ$.
- A1 $49 = 3x^2 + 6x + 4$, so $3x^2 + 6x - 45 = 0$.
- A1 $x^2 + 2x - 15 = 0$, $(x + 5)(x - 3) = 0$, $x = 3$ (rejecting $-5$ as a length).
- M1 Area $= \tfrac12 \times 3 \times 5 \times \sin 120^\circ$.
- A1 $\tfrac{15\sqrt3}{4}$ cm$^2$.
- M1 Sine rule or cosine rule for the angle opposite the side of 3.
- A1 $21.8^\circ$.
--- model
(a) By the cosine rule,
$$7^2 = x^2 + (x + 2)^2 - 2x(x + 2)\cos 120^\circ = x^2 + x^2 + 4x + 4 + x^2 + 2x = 3x^2 + 6x + 4.$$
So $3x^2 + 6x - 45 = 0$, that is $x^2 + 2x - 15 = 0$, and $(x + 5)(x - 3) = 0$. A length is positive, so $x = 3$, and the sides are 3, 5 and 7.

(b) Area $= \tfrac12 \times 3 \times 5 \times \sin 120^\circ = \tfrac{15}{2} \times \tfrac{\sqrt3}{2} = \tfrac{15\sqrt3}{4}$ cm$^2$ ($\approx 6.50$).

(c) The smallest angle $\phi$ is opposite the side of 3, and is acute because the triangle already has an obtuse angle:
$$\sin\phi = \frac{3\sin 120^\circ}{7} = \frac{3\sqrt3}{14} = 0.3711\ldots, \qquad \phi = 21.8^\circ.$$
--- explanation
The key line is the sign: $-2x(x + 2)\cos 120^\circ = +x(x + 2)$. Students who use $\cos 120^\circ = +\tfrac12$ get $x^2 + 2x - 45 = 0$, whose roots are irrational: in a question designed to factorise, that is a signal to recheck the sign.
:::
