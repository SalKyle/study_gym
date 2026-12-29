---
id: afm.further-calculus.volumes-of-revolution
title: Volumes of revolution
version: 1
updated: 2026-12-29
minutes: 120
---
# Objectives
- Derive the formula $V = \pi\int_a^b y^2\,dx$ for the volume of a solid formed by rotating a region about the $x$-axis, by slicing the solid into thin discs and taking a limit.
- Derive and use $V = \pi\int_c^d x^2\,dy$ for rotation about the $y$-axis, rearranging the equation of the curve and changing the limits correctly.
- Find volumes of solids formed by rotating a region between two curves, using washers, and avoid the classic error $\pi\int(R - r)^2$.
- Find volumes of revolution for curves given parametrically, using $V = \pi\int y^2\frac{dx}{dt}\,dt$ and $V = \pi\int x^2 \frac{dy}{dt}\,dt$.
- Build volumes of compound solids by adding and subtracting simpler ones, and use volumes of revolution to model real objects, stating and criticising assumptions.
- Prove the familiar formulae for the volume of a cone, a sphere and a frustum, and extend the method to rotation about other horizontal and vertical lines.
- Set out solutions the way mark schemes reward, including exact answers in terms of $\pi$ and correct units in modelling questions.

# Prerequisites
- Definite integration of polynomials, exponentials and trigonometric functions, with substitution and by parts (A-level Mathematics).
- Areas under curves and between curves, and the idea of the definite integral as the limit of a sum (A-level Mathematics).
- Parametric equations and $\frac{dy}{dx} = \frac{dy/dt}{dx/dt}$ (A-level Mathematics).
- Trigonometric identities such as $\sin^2\theta = \frac12(1 - \cos 2\theta)$, used to integrate powers of $\sin$ and $\cos$.
- Helpful: the lesson *Improper integrals*, for solids that stretch to infinity.

# Why volumes of revolution matter
Spin a flat shape about a line and it sweeps out a solid. A rectangle spun about one of its sides makes a cylinder; a right-angled triangle spun about one of its shorter sides makes a cone; a semicircle spun about its diameter makes a sphere. These are **solids of revolution**, and they are everywhere: wine glasses, vases, bowls, bottles, lamp shades, rocket nose cones, pistons, lenses, and everything ever made on a lathe or a potter's wheel. Any object with circular cross-sections about a central axis is a solid of revolution.

GCSE gave you formulae for the volumes of a handful of such solids: $\pi r^2 h$ for a cylinder, $\frac13\pi r^2 h$ for a cone, $\frac43\pi r^3$ for a sphere. Where did those formulae come from, and what do you do for a solid whose profile is a curve, such as a bowl shaped like $y = 0.1x^2$? Integration answers both questions with a single idea, and in doing so it **proves** the GCSE formulae you were asked to take on trust.

The idea is the one that makes integration work for area. To find the area under a curve, cut the region into thin vertical strips, approximate each by a rectangle, add, and let the strips become infinitely thin. To find the volume of a solid of revolution, cut the solid into thin slices perpendicular to the axis, approximate each slice by a flat cylinder (a **disc**), add, and let the slices become infinitely thin. That is all. Everything in this lesson is that idea applied with care.

**Beyond A level.** The same slicing argument, generalised, gives volumes of any solid whose cross-sectional areas you know, and leads at university to multiple integrals. In engineering, volumes and masses of turned parts are computed exactly this way. In computer graphics, a solid of revolution is the "lathe" or "revolve" operation in every 3D modelling program, and the volume enclosed by a mesh is computed by a discrete version of the same sum.

**Where it is examined.**
- **AQA 7367**: item E2, "derive formulae for and calculate volumes of revolution". The word "derive" matters: you may be asked to explain where $\pi\int y^2\,dx$ comes from.
- **Edexcel 9FM0**: Core Pure topic 5 (Further calculus), with rotation about both the $x$-axis and the $y$-axis. Edexcel's Core Pure papers also set parametric volumes and modelling questions, such as the volume of a vase or a goblet, often with a "criticise the model" part.
- **OCR H245**: Pure Core section 4.08 (calculus), rotation about the $x$-axis and the $y$-axis.

Volumes of revolution appear in the AS papers too (AQA, Edexcel 8FM0 and OCR's AS all include them), so they are often one of the first further calculus topics taught. Questions are typically 5 to 9 marks.

Pause and predict: a cylinder of radius $3$ and height $2$ is cut into $10$ thin discs, each of thickness $0.2$. What is the volume of each disc, and what do they add up to?

# Slicing a solid into discs
**Answer to the prediction.** Each disc is a cylinder of radius $3$ and height $0.2$, so its volume is $\pi \times 3^2 \times 0.2 = 1.8\pi$, and ten of them give $18\pi = \pi \times 3^2 \times 2$. For a cylinder the slicing is exact, because every slice has the same radius. For a curved profile the slices have different radii, and that is where integration comes in.

**The setting.** Let $y = f(x)$ be a curve with $f(x) \ge 0$ on $[a, b]$, and let $R$ be the region bounded by the curve, the $x$-axis, and the lines $x = a$ and $x = b$. Rotate $R$ through $2\pi$ radians (a full turn) about the $x$-axis. Each point of the curve traces a circle about the axis, and the region sweeps out a solid.

**Cross-sections are circles.** Cut the solid with a plane perpendicular to the $x$-axis at position $x$. The cross-section is a circle, centred on the axis, whose radius is the height of the curve there, $y = f(x)$. Its area is
$$A(x) = \pi y^2 = \pi f(x)^2.$$
This one observation is the heart of the topic: **the radius of each slice is the distance from the axis to the curve**.

::: viz svg | One thin slice of the solid formed by rotating $y = f(x)$ about the $x$-axis. Notice that the slice at position $x$ is a disc whose radius is the height $y$ of the curve and whose thickness is $\delta x$, so its volume is about $\pi y^2\,\delta x$. The dashed curve is the mirror image of $y = f(x)$, showing the outline of the solid.
<svg viewBox="0 0 400 230" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="13">
  <line x1="20" y1="120" x2="385" y2="120" stroke="currentColor" stroke-width="1.5"/>
  <text x="372" y="138" fill="currentColor">x</text>
  <path d="M40 100 C 120 60, 200 30, 340 40" fill="none" stroke="currentColor" stroke-width="2.5"/>
  <path d="M40 140 C 120 180, 200 210, 340 200" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6 4"/>
  <ellipse cx="40" cy="120" rx="7" ry="20" fill="none" stroke="currentColor" stroke-width="1.2"/>
  <ellipse cx="340" cy="120" rx="16" ry="80" fill="none" stroke="currentColor" stroke-width="1.2"/>
  <ellipse cx="200" cy="120" rx="14" ry="78" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="1.5"/>
  <ellipse cx="214" cy="120" rx="14" ry="78" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="1.5"/>
  <line x1="200" y1="42" x2="214" y2="42" stroke="currentColor" stroke-width="1.5"/>
  <line x1="200" y1="198" x2="214" y2="198" stroke="currentColor" stroke-width="1.5"/>
  <line x1="222" y1="120" x2="222" y2="42" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3 3"/>
  <text x="228" y="85" fill="currentColor">radius y</text>
  <text x="190" y="20" fill="currentColor">thickness δx</text>
  <text x="300" y="30" fill="currentColor">y = f(x)</text>
  <text x="34" y="158" fill="currentColor">a</text>
  <text x="336" y="218" fill="currentColor">b</text>
</svg>
:::

**The derivation.** Divide $[a, b]$ into thin intervals of width $\delta x$. The part of the solid between $x$ and $x + \delta x$ is very nearly a disc of radius $y$ and thickness $\delta x$, so its volume is
$$\delta V \approx \pi y^2\,\delta x.$$
(The true slice is slightly thicker at one face than the other; the error is tiny compared with $\delta x$ itself, and vanishes in the limit.) Adding all the slices,
$$V \approx \sum_{x = a}^{b} \pi y^2\,\delta x.$$
As $\delta x \to 0$ the approximation becomes exact and the sum becomes an integral, exactly as the sum of rectangle areas becomes $\int y\,dx$:
$$\boxed{V = \lim_{\delta x\to0}\sum_{x=a}^{b}\pi y^2\,\delta x = \pi\int_a^b y^2\,dx.}$$

**A second derivation, by rates of change.** Let $V(x)$ be the volume of the part of the solid from $a$ up to position $x$. Increasing $x$ by $\delta x$ adds a slice of volume between $\pi m^2\,\delta x$ and $\pi M^2\,\delta x$, where $m$ and $M$ are the smallest and largest values of $y$ on $[x, x+\delta x]$. Dividing by $\delta x$,
$$\pi m^2 \le \frac{V(x + \delta x) - V(x)}{\delta x} \le \pi M^2.$$
As $\delta x \to 0$, both $m$ and $M$ tend to $f(x)$ (because $f$ is continuous), so $\frac{dV}{dx} = \pi f(x)^2$. Integrating from $a$ to $b$, with $V(a) = 0$, gives $V(b) = \pi\int_a^b f(x)^2\,dx$. This version shows why the formula is exact and not just an approximation: the volume function has derivative equal to the cross-sectional area.

**Proving the GCSE formulae.**

*Cone.* A cone of radius $r$ and height $h$ is formed by rotating the line $y = \frac{r}{h}x$, for $0 \le x \le h$, about the $x$-axis. Then
$$V = \pi\int_0^h \frac{r^2}{h^2}x^2\,dx = \frac{\pi r^2}{h^2}\cdot\frac{h^3}{3} = \frac13\pi r^2 h.$$
The famous $\frac13$ comes from $\int x^2\,dx = \frac{x^3}{3}$: the cross-sections grow like $x^2$.

*Sphere.* A sphere of radius $r$ is formed by rotating the semicircle $y = \sqrt{r^2 - x^2}$, $-r \le x \le r$, about the $x$-axis. Then $y^2 = r^2 - x^2$, conveniently free of the square root, and
$$V = \pi\int_{-r}^{r}(r^2 - x^2)\,dx = \pi\left[r^2x - \frac{x^3}{3}\right]_{-r}^{r} = \pi\left(\frac{2r^3}{3} + \frac{2r^3}{3}\right) = \frac43\pi r^3.$$

*Frustum.* Rotating $y = 1 + \frac x2$ for $0 \le x \le 4$ gives a frustum (a cone with its top cut off) with end radii $1$ and $3$ and height $4$. The integral gives $\pi\int_0^4\left(1 + \frac x2\right)^2 dx = \frac{52\pi}{3}$. Check with cones: the full cone has its apex where $y = 0$, at $x = -2$, so it has height $6$ and radius $3$, volume $\frac13\pi\cdot9\cdot6 = 18\pi$; the removed tip has height $2$ and radius $1$, volume $\frac{2\pi}{3}$; the difference is $18\pi - \frac{2\pi}{3} = \frac{52\pi}{3}$. Two methods, one answer.

**Seeing the formula as an area.** The volume $\pi\int_a^b y^2\,dx$ is the area under the curve $A(x) = \pi y^2$, the graph of cross-sectional area against position. The interactive below shows a paraboloid, the solid made by rotating $y = c\sqrt x$, together with its cross-sectional area curve.

::: viz plot x=0:4 y=-3:13 | The curve $y = c\sqrt x$ (first curve) and its mirror image (second curve) outline the solid formed by rotating it about the $x$-axis. The third curve is the cross-sectional area $A = \pi y^2 = \pi c^2 x$, a straight line. The volume from $0$ to $4$ is the area under $A$: a triangle of area $\frac12 \times 4 \times 4\pi c^2 = 8\pi c^2$, so $8\pi \approx 25.1$ when $c = 1$. Drag $c$ and notice that doubling the radius quadruples the volume, because the radius is squared.
y = c*sqrt(x)
m = -c*sqrt(x)
A = pi*c^2*x
param c = 1 [0.2, 1.5]
:::

**Why $y^2$ and not $y$.** A frequent slip is to write $\pi\int y\,dx$, which is $\pi$ times the area of the region, not a volume. Check the units: if $x$ and $y$ are lengths in cm, then $y^2\,dx$ is cm$^3$, a volume, while $y\,dx$ is cm$^2$, an area. Every volume formula must have three lengths multiplied together.

Pause and predict: the region under $y = \sqrt x$ from $x = 1$ to $x = 4$ is rotated about the $x$-axis. Without any calculator, what is the volume? (Hint: $y^2$ is very simple.)

# Rotation about the x-axis
**Answer to the prediction.** $y^2 = x$, so $V = \pi\int_1^4 x\,dx = \pi\left[\frac{x^2}{2}\right]_1^4 = \pi\left(8 - \frac12\right) = \frac{15\pi}{2}$.

**The method.**
1. Identify the curve, the axis of rotation and the limits. Sketch the region: it takes ten seconds and prevents most errors.
2. Write $V = \pi\int_a^b y^2\,dx$ and **square $y$ before integrating**, expanding brackets.
3. Integrate and substitute the limits.
4. Give an exact answer in terms of $\pi$ unless told otherwise. If a decimal is asked for, round only at the end.

**Squaring a bracket.** For the region under $y = x^2 + 1$ from $0$ to $2$ (Worked example 1), $y^2 = x^4 + 2x^2 + 1$, **not** $x^4 + 1$. Write the expansion out.

**Regions below the axis.** If part of the region is below the $x$-axis, $y$ is negative there, but $y^2$ is positive, and the formula still gives a positive volume. Rotating the region between $y = x^2 - 4$ and the $x$-axis for $0 \le x \le 2$ (which lies below the axis) gives
$$V = \pi\int_0^2(x^2 - 4)^2\,dx = \pi\int_0^2 (x^4 - 8x^2 + 16)\,dx = \pi\left(\frac{32}{5} - \frac{64}{3} + 32\right) = \frac{256\pi}{15}.$$
Contrast this with area: $\int y\,dx$ is negative below the axis and areas above and below can cancel. Volumes never cancel, because each slice has volume $\pi y^2\,\delta x \ge 0$.

**A warning about regions on both sides of the axis.** If a region straddles the axis, the parts above and below sweep out overlapping solids. Rotating the region between $y = \sin x$ and the axis for $0 \le x \le 2\pi$ is fine, because the arches are at different values of $x$. But if a region has points both above and below the axis at the **same** $x$, the solid at that $x$ has radius equal to the **larger** distance from the axis, not the sum. Exam questions avoid this, but it tests whether you understand that the radius is a distance.

**Trigonometric integrands.** Rotating $y = \sin x$, $0 \le x \le \pi$, about the $x$-axis needs $\int \sin^2 x\,dx$, which is done with the double angle identity:
$$V = \pi\int_0^\pi \sin^2 x\,dx = \frac{\pi}{2}\int_0^\pi (1 - \cos 2x)\,dx = \frac\pi2\left[x - \frac12\sin 2x\right]_0^\pi = \frac{\pi^2}{2}.$$
Notice $\pi^2$: one $\pi$ from the formula and one from the limits. Exams like this, because a student who forgets the formula's $\pi$ gets $\frac{\pi}{2}$, which looks just as plausible.

**Exponentials and the improper case.** Rotating $y = e^{-x}$ for $x \ge 0$ gives a solid stretching to infinity. Its volume is the improper integral
$$V = \pi\int_0^\infty e^{-2x}\,dx = \pi\lim_{t\to\infty}\left[-\frac12 e^{-2x}\right]_0^t = \pi\lim_{t\to\infty}\left(\frac12 - \frac12 e^{-2t}\right) = \frac\pi2.$$
An infinitely long solid with finite volume. The most famous example is Gabriel's horn, from rotating $y = \frac1x$, $x \ge 1$: its volume is $\pi\int_1^\infty \frac{1}{x^2}\,dx = \pi$, yet its surface area is infinite (you prove this in the lesson on arc length and surface area). You could fill it with $\pi$ cubic units of paint, but never paint its surface.

Pause and predict: the region under $y = x^2$ from $x = 0$ to $x = 2$ is rotated about the $x$-axis. A different region, between $y = x^2$, the $y$-axis and the line $y = 4$, is rotated about the $y$-axis. Which solid is bigger?

# Rotation about the y-axis
**Answer to the prediction.** The first is $\pi\int_0^2 x^4\,dx = \frac{32\pi}{5} \approx 20.1$. The second, computed below, is $8\pi \approx 25.1$. The second is bigger. The answers differ because they are different solids: one is a trumpet shape lying along the $x$-axis, the other is a bowl standing on the $y$-axis.

**The formula.** Rotating about the $y$-axis is the same idea with the roles of $x$ and $y$ swapped. Slice perpendicular to the $y$-axis, that is horizontally. The slice at height $y$ is a disc whose radius is the horizontal distance from the $y$-axis to the curve, which is $x$, and whose thickness is $\delta y$. So
$$\delta V \approx \pi x^2\,\delta y \qquad\Longrightarrow\qquad \boxed{V = \pi\int_c^d x^2\,dy,}$$
where the region lies between the horizontal lines $y = c$ and $y = d$.

**The method.**
1. Rearrange the curve to make $x^2$ the subject, in terms of $y$. You need $x^2$, not $x$, so often you can avoid a square root: from $y = x^2$, $x^2 = y$ directly.
2. Find the limits as **$y$-values**. This is the most common error: using the $x$-limits in a $dy$ integral.
3. Integrate with respect to $y$.

**The bowl.** For the region between $y = x^2$ (with $x \ge 0$), the $y$-axis and $y = 4$: $x^2 = y$, and $y$ runs from $0$ to $4$, so
$$V = \pi\int_0^4 y\,dy = \pi\left[\frac{y^2}{2}\right]_0^4 = 8\pi.$$

**A logarithm becomes an exponential.** For $y = \ln x$ rotated about the $y$-axis between $y = 0$ and $y = 2$ (Worked example 2), rearrange to $x = e^y$, so $x^2 = e^{2y}$. This is typical: rotating about the $y$-axis often turns an awkward function into a pleasant one, because the inverse function is what you integrate.

**Which region?** Be precise about which region rotates. "The region bounded by $y = x^2$, the $y$-axis and $y = 4$" lies to the **left** of the curve (between the curve and the $y$-axis). "The region bounded by $y = x^2$, the $x$-axis and $x = 2$" lies **under** the curve. Rotated about the $y$-axis, the second region gives a cylinder of radius $2$ and height $4$ with the bowl removed: $16\pi - 8\pi = 8\pi$. A sketch tells you which region you have and whether you need to subtract.

**A curve given as $y = f(x)$ that will not rearrange.** Sometimes $x$ cannot be made the subject, for example $y = x e^x$. A substitution rescues you: in $\pi\int x^2\,dy$, write $dy = \frac{dy}{dx}\,dx$, so
$$V = \pi\int_{x_1}^{x_2} x^2\,\frac{dy}{dx}\,dx,$$
with $x$-limits now. This is the same move as the parametric formula of a later section, with $x$ itself as the parameter. For the bowl, $\pi\int_0^2 x^2\cdot 2x\,dx = \pi\left[\frac{x^4}{2}\right]_0^2 = 8\pi$, which agrees.

Pause and predict: the region between $y = x$ and $y = x^2$ for $0 \le x \le 1$ is rotated about the $x$-axis. A student computes $\pi\int_0^1 (x - x^2)^2\,dx$. Is that right? Picture a cross-section.

# Regions between curves: washers
**Answer to the prediction.** No. The cross-section of this solid is not a disc but a **ring** (an annulus): a disc of radius $x$ with a hole of radius $x^2$ cut out. Its area is $\pi x^2 - \pi x^4$, not $\pi(x - x^2)^2$.

**The washer formula.** Suppose the region lies between an outer curve $y = R(x)$ and an inner curve $y = r(x)$, with $R(x) \ge r(x) \ge 0$ on $[a, b]$. Rotate about the $x$-axis. Each slice is a **washer**, a disc of radius $R$ with a concentric hole of radius $r$. Its volume is
$$\delta V \approx \left(\pi R^2 - \pi r^2\right)\delta x, \qquad\text{so}\qquad \boxed{V = \pi\int_a^b \left(R^2 - r^2\right)dx.}$$
Equivalently, $V$ is the volume swept by the outer curve minus the volume swept by the inner curve:
$$V = \pi\int_a^b R^2\,dx - \pi\int_a^b r^2\,dx.$$
Both views are useful: the first for setting out, the second for understanding.

**Why $(R - r)^2$ is wrong, three ways.**
- *Algebraically.* $(R - r)^2 = R^2 - 2Rr + r^2$, which is not $R^2 - r^2$ unless $r = 0$.
- *Geometrically.* $\pi(R - r)^2$ is the area of a disc whose radius is the **width** of the ring. A ring of width $1$ far from the axis (say radii $9$ and $10$) has area $\pi(100 - 81) = 19\pi$, but $\pi(R - r)^2 = \pi$. Being far from the axis makes a ring much bigger, and $(R - r)^2$ ignores that completely.
- *Numerically.* For the region between $y = x$ and $y = x^2$, the correct volume is $\pi\int_0^1(x^2 - x^4)\,dx = \pi\left(\frac13 - \frac15\right) = \frac{2\pi}{15} \approx 0.419$, while the wrong formula gives $\pi\int_0^1(x - x^2)^2\,dx = \frac{\pi}{30} \approx 0.105$, a quarter of the true value.

The interactive shows both cross-sectional areas side by side.

::: viz plot x=0:1.6 y=-0.5:4 | The line $y = ax$ and the curve $y = x^2$, which meet at $x = 0$ and $x = a$. The third curve $W = \pi(a^2x^2 - x^4)$ is the correct washer area $\pi(R^2 - r^2)$; the fourth, $E = \pi(ax - x^2)^2$, is the wrong formula $\pi(R - r)^2$. Notice that $E$ is far below $W$ everywhere between the curves: the areas under them are $\frac{2\pi a^5}{15}$ and $\frac{\pi a^5}{30}$, so the wrong method always gives exactly a quarter of the true volume for this pair of curves, whatever $a$ is.
y = a*x
q = x^2
W = pi*(a^2*x^2 - x^4)
E = pi*(a*x - x^2)^2
param a = 1 [0.5, 1.5]
:::

**The method for a region between curves.**
1. Find where the curves meet, to get the limits.
2. Decide which curve is further from the axis of rotation on the interval: that is $R$. Check with a value inside the interval.
3. Write $V = \pi\int (R^2 - r^2)\,dx$, square each function separately, then subtract.
4. Integrate, substitute, simplify.

**A worked case.** The region between $y = 4x - x^2$ and $y = x$ (Worked example 3) has the curves meeting where $4x - x^2 = x$, so $x = 0$ or $x = 3$. At $x = 1$, $4x - x^2 = 3 > 1 = x$, so the curve is outer. Then $V = \pi\int_0^3\left((4x - x^2)^2 - x^2\right)dx = \frac{108\pi}{5}$.

**Washers about the $y$-axis.** The same principle works horizontally: $V = \pi\int_c^d \left(X_{\text{outer}}^2 - X_{\text{inner}}^2\right)dy$, with both curves written as $x$ in terms of $y$. For the region between $y = x^2$ and $y = 2x$ rotated about the $y$-axis, the curves meet at $(0, 0)$ and $(2, 4)$; rewriting, $x = \sqrt y$ and $x = \frac y2$. At $y = 1$, $\sqrt y = 1 > \frac12$, so $x = \sqrt y$ is outer. Then
$$V = \pi\int_0^4 \left(y - \frac{y^2}{4}\right)dy = \pi\left(8 - \frac{16}{3}\right) = \frac{8\pi}{3}.$$
Notice that the curve that is **lower** when you look at the graph ($y = x^2$ is below $y = 2x$ on $(0, 2)$) is the **outer** one when rotating about the $y$-axis. Outer and inner are about distance from the axis of rotation, not about which curve is on top.

**Region between a curve and a line parallel to the axis.** For the region between $y = \sqrt x$ and $y = 1$ for $1 \le x \le 4$, rotated about the $x$-axis, the line $y = 1$ is the inner boundary and $V = \pi\int_1^4 (x - 1)\,dx = \frac{9\pi}{2}$. The solid is a curved tube with a cylindrical hole of radius $1$.

Pause and predict: for a curve given parametrically by $x = t^2$, $y = t^3$, what would you replace $dx$ by in $\pi\int y^2\,dx$?

# Parametric curves
**Answer to the prediction.** $dx = \frac{dx}{dt}\,dt = 2t\,dt$. So $\pi\int y^2\,dx$ becomes $\pi\int t^6\cdot 2t\,dt$, with $t$-limits.

**The formulae.** If a curve is given by $x = x(t)$, $y = y(t)$, then by the substitution rule for integration,
$$\boxed{V_x = \pi\int_{t_1}^{t_2} y^2\,\frac{dx}{dt}\,dt, \qquad V_y = \pi\int_{t_1}^{t_2} x^2\,\frac{dy}{dt}\,dt,}$$
for rotation about the $x$-axis and the $y$-axis respectively. The limits are the values of $t$ at the ends of the arc. This is no new theory; it is the substitution $x = x(t)$ in the Cartesian formula, exactly like integration by substitution in A-level Mathematics. The steps visual shows the derivation and the key checks.

::: viz steps | Deriving and using the parametric formula. Predict each line before you reveal it.
**Step 1. Start from the Cartesian formula.** $V = \pi\displaystyle\int_{x = a}^{x = b} y^2\,dx$. The limits are $x$-values.
--- step
**Step 2. Substitute.** Treat $x$ as a function of $t$. Then $dx = \dfrac{dx}{dt}\,dt$, so $V = \pi\displaystyle\int y^2\,\frac{dx}{dt}\,dt$, where $y$ is also written in terms of $t$.
--- step
**Step 3. Change the limits.** Find $t_1$ with $x(t_1) = a$ and $t_2$ with $x(t_2) = b$. The new limits are $t_1$ (bottom) and $t_2$ (top), matching the left and right ends of the region, even if $t_1 > t_2$.
--- step
**Step 4. Check the sign.** If $\frac{dx}{dt} < 0$ on the arc, then $t_1 > t_2$, and the integral from $t_1$ to $t_2$ of a negative integrand is still positive. A negative final answer means the limits are the wrong way round: swap them, or integrate $\pi y^2\left|\frac{dx}{dt}\right|$.
--- step
**Step 5. Example.** $x = t^2$, $y = t^3$, $0 \le t \le 1$: $V = \pi\displaystyle\int_0^1 t^6 \cdot 2t\,dt = 2\pi\left[\frac{t^8}{8}\right]_0^1 = \frac{\pi}{4}$. Check in Cartesian form: $y^2 = t^6 = x^3$, so $V = \pi\displaystyle\int_0^1 x^3\,dx = \frac\pi4$. The same.
:::

**Finding the limits.** The question may give the $t$-range directly ("for $0 \le t \le \frac\pi2$") or describe the region by $x$- or $y$-values ("between $x = 1$ and $x = 4$"). In the second case solve $x(t) = 1$ and $x(t) = 4$. If several values of $t$ give the same point, pick those on the arc in question.

**An ellipse made into a spheroid.** The ellipse $x = 2\cos t$, $y = 3\sin t$ rotated about the $y$-axis gives a spheroid (a rugby-ball shape standing upright). Take the right half, $-\frac\pi2 \le t \le \frac\pi2$, where $x \ge 0$ and $y$ increases from $-3$ to $3$. Then $\frac{dy}{dt} = 3\cos t$ and
$$V_y = \pi\int_{-\pi/2}^{\pi/2} 4\cos^2 t\cdot 3\cos t\,dt = 12\pi\int_{-\pi/2}^{\pi/2}\cos^3 t\,dt = 12\pi\cdot\frac43 = 16\pi,$$
using $\int_{-\pi/2}^{\pi/2}\cos^3 t\,dt = \int(1 - \sin^2 t)\cos t\,dt = \left[\sin t - \frac{\sin^3 t}{3}\right]_{-\pi/2}^{\pi/2} = \frac43$. A sphere-like check: the general spheroid volume is $\frac43\pi a^2 b$ with $a = 2$ (equatorial radius) and $b = 3$ (half-height), which is $\frac43\pi\cdot4\cdot3 = 16\pi$. When $a = b = r$ this is the sphere $\frac43\pi r^3$.

**The cycloid.** The cycloid $x = \theta - \sin\theta$, $y = 1 - \cos\theta$ is the path of a point on the rim of a rolling wheel of radius $1$. One arch ($0 \le \theta \le 2\pi$) rotated about the $x$-axis is Worked example 4: the answer, $5\pi^2$, needs $\int(1 - \cos\theta)^3\,d\theta$, which brings in $\cos^2$ and $\cos^3$ together.

Pause and predict: a model of a bowl is made in centimetres. The real bowl is the model scaled up by a factor of $2$ in every direction. By what factor does its volume increase?

# Compound solids and modelling
**Answer to the prediction.** By $2^3 = 8$. Every length in $\pi\int y^2\,dx$ doubles: $y^2$ by a factor of $4$ and $dx$ by a factor of $2$.

**Compound solids.** Many objects are made of pieces: a cylinder with a hemispherical cap, a cone on top of a cylinder, a solid with a hole drilled through it. Find the volume of each piece by the most convenient method (a standard formula or an integral) and add or subtract. Always sketch and label, and say in words what you are adding or subtracting, for example "volume of cylinder minus volume swept by the curve".

**A cylinder minus a bowl.** Earlier, the region under $y = x^2$ from $x = 0$ to $x = 2$ rotated about the $y$-axis gave $16\pi - 8\pi = 8\pi$: the cylinder of radius $2$, height $4$, minus the bowl.

**Modelling: what examiners want.** Edexcel especially sets questions in which a real object, such as a vase, a goblet, a bowl, a bottle or an earring, is modelled as a solid of revolution. A typical structure:
1. Find the volume of the model in terms of $\pi$ or to a given accuracy.
2. Convert to the units of the context: $1$ litre $= 1000$ cm$^3$, $1$ m$^3$ $= 10^6$ cm$^3$, and mass $=$ density $\times$ volume.
3. Use the model: the depth of liquid for a given volume, the mass of the material, a cost.
4. Criticise or refine the model.

**The bowl modelled by a parabola.** Worked example 5 models the inside of a bowl as the curve $y = 0.1x^2$, $0 \le x \le 10$ ($x$ and $y$ in cm) rotated about the $y$-axis, so the bowl is $10$ cm deep with a rim of radius $10$ cm. The capacity is $500\pi \approx 1571$ cm$^3$, about $1.57$ litres. Filled to depth $h$, it holds $5\pi h^2$ cm$^3$, so it is half full by volume at depth $\frac{10}{\sqrt2} \approx 7.07$ cm, well above half its height. That makes sense: the bowl is wider at the top, so the top half holds more.

**Criticising a model.** Good comments are specific to the object. Typical points:
- the real object has a thickness: the model gives the volume of the inside (or outside) only, so a hollow object needs inner and outer surfaces and a subtraction;
- the real profile is not exactly the curve chosen: it is an approximation, perhaps fitted to a few measurements;
- the object may not be perfectly circular in cross-section, or may have a handle, a spout or a flat base not captured by the model;
- the liquid cannot fill to the brim in practice.
Avoid vague points such as "the model is not accurate"; say **why** and **how** it differs.

**Refining a model.** A typical refinement is to add or subtract a known solid (a flat base as a cylinder) or to use a different curve that matches more measurements. Examiners may ask how the refinement changes the answer: say whether it increases or decreases the volume and by roughly how much.

**Units and accuracy.** Volumes in context need units cubed. Give exact answers as multiples of $\pi$ when asked for exact values, and otherwise three significant figures unless told otherwise. Do not round intermediate values.

Pause and predict: the region between $y = x^2$ and $y = 1$ is rotated about the **line $y = 1$** rather than the $x$-axis. What is the radius of the slice at position $x$?

# Rotation about other lines
**Answer to the prediction.** The radius is the distance from the line $y = 1$ to the curve, which is $1 - x^2$ for $-1 \le x \le 1$.

**About a horizontal line $y = k$.** The radius of each slice is the vertical distance from the curve to the line, $|y - k|$. So
$$V = \pi\int_a^b (y - k)^2\,dx.$$
For the region between $y = x^2$ and $y = 1$ rotated about $y = 1$,
$$V = \pi\int_{-1}^{1}(1 - x^2)^2\,dx = \pi\left[x - \frac{2x^3}{3} + \frac{x^5}{5}\right]_{-1}^{1} = \pi\left(2 - \frac43 + \frac25\right) = \frac{16\pi}{15}.$$
Another way to see it: translate the whole picture down by $1$, so that the axis of rotation becomes the $x$-axis. The curve becomes $y = x^2 - 1$, and the volume is $\pi\int_{-1}^1 (x^2 - 1)^2\,dx$, the same integral. Translating the picture does not change the solid. AQA and OCR occasionally set rotation about a line such as $y = k$ or $x = k$; Edexcel's specification focuses on the coordinate axes, but the translation idea answers any such question.

**About a vertical line $x = k$.** Similarly, $V = \pi\int_c^d (x - k)^2\,dy$.

**Washers about a line.** If the region is not adjacent to the line of rotation, there is a hole: the outer radius is the distance from the line to the farther curve and the inner radius the distance to the nearer one.

**The torus and Pappus's theorem.** Rotating a disc of radius $r$, centred at distance $R > r$ from the axis, gives a doughnut (a **torus**). With washers about the $x$-axis, the disc $x^2 + (y - R)^2 \le r^2$ has outer radius $R + \sqrt{r^2 - x^2}$ and inner radius $R - \sqrt{r^2 - x^2}$, so $R_{\text{out}}^2 - R_{\text{in}}^2 = 4R\sqrt{r^2 - x^2}$ and
$$V = \pi\int_{-r}^{r} 4R\sqrt{r^2 - x^2}\,dx = 4\pi R\cdot\frac{\pi r^2}{2} = 2\pi^2 R r^2,$$
using the fact that $\int_{-r}^r\sqrt{r^2 - x^2}\,dx$ is the area of a semicircle. Notice $2\pi^2 R r^2 = (\pi r^2)(2\pi R)$: the area of the disc times the distance its centre travels. This is **Pappus's centroid theorem**: the volume of a solid of revolution equals the area of the region times the distance travelled by its centroid. It is beyond the specifications but a superb check.

**Shells: a second method.** At university, and in some American textbooks, rotation about the $y$-axis is often done by cylindrical **shells**: cut the region into thin vertical strips at distance $x$ from the axis, each sweeping out a thin cylindrical shell of volume about $2\pi x\,y\,\delta x$, so $V = 2\pi\int x\,y\,dx$. For the region between $y = x^2$ and $y = 2x$ rotated about the $y$-axis, shells give $2\pi\int_0^2 x(2x - x^2)\,dx = 2\pi\left(\frac{16}{3} - 4\right) = \frac{8\pi}{3}$, the same as the washers. A-level mark schemes expect discs and washers, $\pi\int x^2\,dy$; use shells only as a check.

# How volumes of revolution are examined
The question types and a method for each:

**1. Rotate a region about the $x$-axis.** Square $y$ carefully, integrate, give an exact answer. Typical marks: M1 for $\pi\int y^2\,dx$ with $y$ squared (the $\pi$ may be added later), M1 for integrating, A1 for a correct integral, A1 for the exact volume.

**2. Rotate about the $y$-axis.** Rearrange for $x^2$, convert the limits to $y$-values, integrate in $y$. A method mark is often for "$\pi\int x^2\,dy$ with $x^2$ in terms of $y$".

**3. Region between curves or between a curve and a line.** Find the intersections, decide outer and inner, use $\pi\int(R^2 - r^2)$ or subtract a cone or cylinder found by formula. Often the line part is a cone, whose volume you can quote: $\frac13\pi r^2h$. Saying "volume of cone" in words helps the examiner award the mark.

**4. Parametric.** Use $\pi\int y^2\frac{dx}{dt}\,dt$ with $t$-limits. There is usually a mark for the correct $\frac{dx}{dt}$ and one for the correct limits. Many such questions need a trigonometric identity in the middle.

**5. Modelling.** Find the volume of the model, convert units, use it in context, and criticise or refine. Read carefully which units the axes are in (cm or m), and whether the curve gives the inside or the outside of the object.

**6. Derive a formula.** "Show that the volume of a cone of radius $r$ and height $h$ is $\frac13\pi r^2h$." Set up the line $y = \frac{r}{h}x$, rotate, integrate. For AQA's "derive formulae" wording, be ready also to explain the slicing argument in a sentence or two: "the solid is approximated by discs of radius $y$ and thickness $\delta x$, each of volume $\pi y^2\,\delta x$; summing and letting $\delta x \to 0$ gives $\pi\int y^2\,dx$".

**Common structures.** Many questions first ask for the coordinates of an intersection or a stationary point (giving a limit), then the area of a region (as a stepping stone), then the volume. Each part feeds the next: if you cannot get the earlier answer, use the given value and keep going.

**Calculator checks.** Most calculators evaluate definite integrals numerically. After an exact answer such as $\frac{108\pi}{5}$, check $\pi\int_0^3\left((4x - x^2)^2 - x^2\right)dx \approx 67.86$ on the calculator. In a "show that" question the working must still be shown.

# Worked examples
::: example d1 | Rotation about the x-axis
The region $R$ is bounded by the curve $y = x^2 + 1$, the $x$-axis, the $y$-axis and the line $x = 2$. Find the exact volume of the solid formed when $R$ is rotated through $2\pi$ radians about the $x$-axis.
--- solution
$$V = \pi\int_0^2 y^2\,dx = \pi\int_0^2 (x^2 + 1)^2\,dx = \pi\int_0^2 \left(x^4 + 2x^2 + 1\right)dx.$$
Integrating,
$$V = \pi\left[\frac{x^5}{5} + \frac{2x^3}{3} + x\right]_0^2 = \pi\left(\frac{32}{5} + \frac{16}{3} + 2\right) = \pi\cdot\frac{96 + 80 + 30}{15} = \frac{206\pi}{15}.$$
(About $43.1$ cubic units.) The bracket was squared in full: $(x^2 + 1)^2 = x^4 + 2x^2 + 1$.
:::

::: example d2 | Rotation about the y-axis
The region $R$ is bounded by the curve $y = \ln x$, the $y$-axis, the $x$-axis and the line $y = 2$. Find the exact volume of the solid formed when $R$ is rotated through $2\pi$ radians about the $y$-axis.
--- solution
The region lies between the curve and the $y$-axis, for $0 \le y \le 2$. Rearranging, $x = e^y$, so $x^2 = e^{2y}$.
$$V = \pi\int_0^2 x^2\,dy = \pi\int_0^2 e^{2y}\,dy = \pi\left[\frac12 e^{2y}\right]_0^2 = \frac{\pi}{2}\left(e^4 - 1\right).$$
(About $84.2$ cubic units.) The limits are $y$-values: $y = 0$ (where the curve meets the $x$-axis at $x = 1$) and $y = 2$.
:::

::: example d2 | A region between a curve and a line
The curve $y = 4x - x^2$ and the line $y = x$ meet at the origin $O$ and at the point $A$.

(a) Find the coordinates of $A$.

(b) The region between the curve and the line is rotated through $2\pi$ radians about the $x$-axis. Find the exact volume of the solid formed.
--- solution
(a) $4x - x^2 = x \Rightarrow x^2 - 3x = 0 \Rightarrow x(x - 3) = 0$, so $A$ is $(3, 3)$.

(b) For $0 < x < 3$, $4x - x^2 > x$ (for example at $x = 1$: $3 > 1$), so the curve is the outer boundary. Using washers,
$$V = \pi\int_0^3\left[(4x - x^2)^2 - x^2\right]dx = \pi\int_0^3\left(x^4 - 8x^3 + 15x^2\right)dx.$$
Integrating,
$$V = \pi\left[\frac{x^5}{5} - 2x^4 + 5x^3\right]_0^3 = \pi\left(\frac{243}{5} - 162 + 135\right) = \pi\left(\frac{243}{5} - 27\right) = \frac{108\pi}{5}.$$
Alternative: the line part is a cone of radius $3$ and height $3$, volume $\frac13\pi\cdot9\cdot3 = 9\pi$, and $\pi\int_0^3 (4x - x^2)^2\,dx = \frac{153\pi}{5}$, so $V = \frac{153\pi}{5} - 9\pi = \frac{108\pi}{5}$.
:::

::: example d3 | A parametric curve: the cycloid
The curve $C$ has parametric equations $x = \theta - \sin\theta$, $y = 1 - \cos\theta$, $0 \le \theta \le 2\pi$. The region between $C$ and the $x$-axis is rotated through $2\pi$ radians about the $x$-axis. Show that the volume of the solid formed is $5\pi^2$.
--- solution
$\frac{dx}{d\theta} = 1 - \cos\theta$, which is $\ge 0$, so the limits $0$ to $2\pi$ run left to right.
$$V = \pi\int_0^{2\pi} y^2\frac{dx}{d\theta}\,d\theta = \pi\int_0^{2\pi}(1 - \cos\theta)^3\,d\theta = \pi\int_0^{2\pi}\left(1 - 3\cos\theta + 3\cos^2\theta - \cos^3\theta\right)d\theta.$$
Over a full period $0$ to $2\pi$: $\int\cos\theta\,d\theta = 0$; $\int\cos^3\theta\,d\theta = \left[\sin\theta - \frac{\sin^3\theta}{3}\right]_0^{2\pi} = 0$; and $\int\cos^2\theta\,d\theta = \int\frac12(1 + \cos2\theta)\,d\theta = \left[\frac\theta2 + \frac{\sin2\theta}{4}\right]_0^{2\pi} = \pi$. So
$$V = \pi\left(2\pi - 0 + 3\pi - 0\right) = 5\pi^2. \qquad\text{(as required)}$$
:::

::: example d3 | Modelling a bowl
The inside of a bowl is modelled by rotating the curve $y = 0.1x^2$, $0 \le x \le 10$, through $2\pi$ radians about the $y$-axis, where $x$ and $y$ are in centimetres and the $y$-axis is vertical.

(a) Show that, according to the model, the bowl holds $500\pi$ cm$^3$ when full.

(b) Find the depth of water when the bowl is half full by volume.

(c) Give one criticism of the model.
--- solution
(a) $x^2 = 10y$, and $y$ runs from $0$ to $0.1 \times 10^2 = 10$.
$$V = \pi\int_0^{10} 10y\,dy = \pi\Big[5y^2\Big]_0^{10} = 500\pi \text{ cm}^3.$$

(b) Filled to depth $h$, the volume is $\pi\int_0^h 10y\,dy = 5\pi h^2$. Half full: $5\pi h^2 = 250\pi$, so $h^2 = 50$ and $h = \sqrt{50} = 5\sqrt2 \approx 7.07$ cm.

(c) For example: a real bowl usually has a flat base, so near the bottom the profile is not a parabola and the model overestimates the depth for a small volume; or the bowl has a thickness, and the model gives only the inside volume, not the amount of material.
:::

::: stretch | The napkin ring
A cylindrical hole is drilled straight through the centre of a solid sphere, along a diameter. The ring that remains has height $h$ (the length of the hole).

(a) Model the ring as the solid formed by rotating the region between the circle $x^2 + y^2 = R^2$ and the line $y = a$, for $-\frac h2 \le x \le \frac h2$, about the $x$-axis, where $a^2 = R^2 - \frac{h^2}{4}$. Show that its volume is $\frac{\pi h^3}{6}$.

(b) Explain why the answer is surprising, and check it in the case $a = 0$.
--- solution
(a) The outer radius is $\sqrt{R^2 - x^2}$ and the inner radius is $a$, so by washers
$$V = \pi\int_{-h/2}^{h/2}\left(R^2 - x^2 - a^2\right)dx = \pi\int_{-h/2}^{h/2}\left(\frac{h^2}{4} - x^2\right)dx,$$
since $R^2 - a^2 = \frac{h^2}{4}$. The integrand is even, so
$$V = 2\pi\left[\frac{h^2}{4}x - \frac{x^3}{3}\right]_0^{h/2} = 2\pi\left(\frac{h^3}{8} - \frac{h^3}{24}\right) = 2\pi\cdot\frac{h^3}{12} = \frac{\pi h^3}{6}.$$

(b) The radius $R$ of the sphere has vanished: every napkin ring of height $6$ cm has the same volume $36\pi$ cm$^3$, whether it was cut from a marble or from the Earth. A bigger sphere has a wider hole, leaving a thinner but wider ring, and the two effects cancel exactly. Check with $a = 0$ (no hole): then $h = 2R$ and $\frac{\pi(2R)^3}{6} = \frac{8\pi R^3}{6} = \frac43\pi R^3$, the volume of the whole sphere.
:::

# Common mistakes
- **Forgetting to square**, writing $\pi\int y\,dx$. Check the units: a volume needs three lengths.
- **Squaring a bracket wrongly**: $(x^2 + 1)^2 \ne x^4 + 1$.
- **Using $\pi\int(R - r)^2$** for a region between curves. The correct cross-section is $\pi(R^2 - r^2)$; the wrong one gave a quarter of the true volume for $y = x$ and $y = x^2$.
- **Using $x$-limits in a $dy$ integral** when rotating about the $y$-axis. Convert the limits to $y$-values.
- **Choosing the wrong region**: the region "bounded by the curve and the $y$-axis" lies between the curve and the $y$-axis. Sketch it.
- **Deciding outer and inner by which curve is on top** when rotating about the $y$-axis. Outer means further from the axis of rotation.
- **Dropping the formula's $\pi$**, especially when the integral itself produces $\pi$, as in $\pi\int_0^\pi\sin^2x\,dx = \frac{\pi^2}{2}$.
- **Forgetting $\frac{dx}{dt}$** in a parametric volume, or using $x$-limits instead of $t$-limits.
- **A negative volume** from a parametric integral: the $t$-limits are reversed relative to the left-to-right direction.
- **Modelling slips**: wrong units, forgetting $1$ litre $= 1000$ cm$^3$, or vague criticisms.

# Exam technique
- Sketch the region and the axis every time; mark the limits and, for washers, which curve is outer.
- Write the formula with $\pi$ at the start, then the squared integrand: $V = \pi\int_0^3\left[(4x - x^2)^2 - x^2\right]dx$. This line alone usually earns the first method mark.
- Expand and simplify the integrand before integrating; integrate term by term.
- Leave answers exact ($\frac{108\pi}{5}$, $\frac\pi2(e^4 - 1)$) unless a decimal is requested.
- When part of the solid is a cone or cylinder, quote the standard formula rather than integrating, and say what it is.
- In parametric questions, write $\frac{dx}{dt}$ explicitly, state the $t$-limits and why, and check the sign of the answer.
- In modelling questions, include units, interpret the answer in context, and give criticisms specific to the object.
- Check with your calculator's numerical integration when time allows.

# Board notes
- **AQA 7367**: item E2, "derive formulae for and calculate volumes of revolution". Expect rotation about both axes, regions between curves and lines, and occasional "explain how the formula arises" or rotation about a line parallel to an axis. AQA also places volumes in the AS (7366).
- **Edexcel 9FM0**: Core Pure topic 5. Volumes about both axes; Edexcel's Core Pure papers regularly set parametric volumes and modelling contexts (vases, goblets, bowls, earrings), with parts asking you to use or criticise the model. In the Pearson textbooks this is split across Core Pure Book 1 (Cartesian) and Book 2 (parametric and modelling).
- **OCR H245**: Pure Core section 4.08, rotation about the $x$-axis and the $y$-axis, including regions between curves. Check your own past papers for parametric versions before relying on them.
- **Not required by any board**: cylindrical shells, Pappus's theorem and the torus formula. They are included as checks and for STEP preparation. Surface areas of revolution and arc length are a separate topic, in AQA's E7 and in some optional units.
- **Polar coordinates**: areas in polar form are a separate lesson; volumes in polar form are not on the specifications.

# Connections
- **Areas under and between curves** (A-level Mathematics): volumes use the same limit of a sum, with $\pi y^2$ in place of $y$.
- **Integration by substitution and parametric equations**: the parametric formula is the substitution $x = x(t)$.
- **Improper integrals** (previous lesson): solids that extend to infinity, such as Gabriel's horn, have volumes given by improper integrals.
- **Arc length and surface area of revolution**: the next step, with $2\pi\int y\,ds$ in place of $\pi\int y^2\,dx$.
- **Mean value of a function**: the mean cross-sectional area times the length is the volume.
- **Further Mechanics**: centres of mass of solids of revolution use $\pi\int x y^2\,dx$, the same slicing with a moment.
- **University**: multiple integrals, where the volume of any region is $\iiint dV$, and the cylindrical coordinates that make solids of revolution easy.

# Summary
- Rotating the region under $y = f(x)$, $a \le x \le b$, about the $x$-axis gives $V = \pi\int_a^b y^2\,dx$, derived by slicing into discs of volume $\pi y^2\,\delta x$ and letting $\delta x \to 0$.
- About the $y$-axis: $V = \pi\int_c^d x^2\,dy$, with $x^2$ in terms of $y$ and $y$-limits.
- Between two curves: washers, $V = \pi\int(R^2 - r^2)$, with $R$ the curve further from the axis. Never $\pi\int(R - r)^2$.
- Parametric: $V = \pi\int y^2\frac{dx}{dt}\,dt$ about the $x$-axis, $V = \pi\int x^2\frac{dy}{dt}\,dt$ about the $y$-axis, with $t$-limits.
- About $y = k$: $V = \pi\int(y - k)^2\,dx$, or translate the picture.
- The method proves $\frac13\pi r^2h$ (cone), $\frac43\pi r^3$ (sphere), $2\pi^2Rr^2$ (torus) and $\frac{\pi h^3}{6}$ (napkin ring).
- Key values from this lesson: $\frac{206\pi}{15}$, $\frac\pi2(e^4 - 1)$, $\frac{108\pi}{5}$, $5\pi^2$, $500\pi$ cm$^3$.

# Sources
- AQA A-level Further Mathematics (7367) specification, subject content, compulsory content, section E (Further calculus), item E2: https://www.aqa.org.uk/subjects/mathematics/a-level/further-mathematics-7367/specification/subject-content/compulsory-content
- Pearson Edexcel Level 3 Advanced GCE in Further Mathematics (9FM0) specification, Core Pure topic 5 (Further calculus).
- OCR A Level Further Mathematics A (H245) specification, Pure Core section 4.08 (calculus).
- HELM Workbook 14, Applications of Integration 1, section on volumes of revolution (Loughborough University): https://www.lboro.ac.uk/media/media/schoolanddepartments/mlsc/downloads/HELM%20Workbook%2014%20Applications%20of%20Integration%201.pdf
- AMSP Further Maths videos (catalogue entry `amsp-fm`), Core Pure "Volumes of revolution": https://amsp.org.uk/teachers/a-level-further-mathematics/resources/fm-videos/
- Dr Frost Maths (catalogue entry `drfrost`), for volume of revolution practice: https://www.drfrost.org/students
- Physics and Maths Tutor past papers (catalogue entry `pmt-alevel`): https://www.physicsandmathstutor.com/past-papers/a-level-maths-papers

# Retrieval
Q: State the formula for the volume when the region under $y = f(x)$, $a \le x \le b$, is rotated about the $x$-axis, and where it comes from.
A: $V = \pi\int_a^b y^2\,dx$: the solid is sliced into discs of radius $y$ and thickness $\delta x$, volume $\pi y^2\,\delta x$, summed with $\delta x \to 0$.
Q: State the formula for rotation about the $y$-axis. What must the limits be?
A: $V = \pi\int_c^d x^2\,dy$, with $x^2$ written in terms of $y$ and the limits as $y$-values.
Q: What is the volume formula for a region between an outer curve $R$ and inner curve $r$?
A: $V = \pi\int (R^2 - r^2)\,dx$ (washers), not $\pi\int(R - r)^2\,dx$.
Q: Give the parametric formula for rotation about the $x$-axis.
A: $V = \pi\int_{t_1}^{t_2} y^2\frac{dx}{dt}\,dt$, with $t$-limits for the ends of the arc.
Q: How do you find the volume when rotating about the line $y = k$?
A: $V = \pi\int (y - k)^2\,dx$: the radius is the distance from the curve to the line; equivalently translate so the line becomes the axis.
Q: How does the volume change if a model is scaled by factor $k$ in every direction?
A: It is multiplied by $k^3$.
Q: What is the volume of a torus from a disc of radius $r$ whose centre is distance $R$ from the axis, and what theorem explains it?
A: $2\pi^2 R r^2$, the disc's area times the distance $2\pi R$ its centroid travels (Pappus's theorem).
Q: What volume does one arch of the cycloid $x = \theta - \sin\theta$, $y = 1 - \cos\theta$ give about the $x$-axis?
A: $5\pi^2$, from $\pi\int_0^{2\pi}(1 - \cos\theta)^3\,d\theta$.
Q: What is surprising about the napkin ring?
A: Its volume $\frac{\pi h^3}{6}$ depends only on the height $h$ of the ring, not on the radius of the sphere.

# Questions
::: q mcq d1 id=vor-01 sec=1 kind=detail
Which AQA 7367 item is "derive formulae for and calculate volumes of revolution"?
- [ ] E1
- [x] E2
- [ ] E3
- [ ] E7
--- explanation
E2 is volumes of revolution. E1 is improper integrals, E3 the mean value of a function and E7 arc length and surface area of revolution.
:::

::: q numeric d1 id=vor-02 sec=2 answer=37.69911 tol=0.01
Use $V = \pi\int_0^h \left(\frac{r}{h}x\right)^2 dx$ to find the volume of a cone of radius $3$ and height $4$, to 2 decimal places.
--- explanation
$\frac13\pi r^2 h = \frac13\pi\cdot9\cdot4 = 12\pi \approx 37.70$.
:::

::: q mcq d1 id=vor-03 sec=2
In the derivation of $V = \pi\int_a^b y^2\,dx$, each thin slice of the solid is approximated by:
- [ ] a rectangle of area $y\,\delta x$
- [x] a disc (flat cylinder) of radius $y$ and thickness $\delta x$
- [ ] a cone of radius $y$ and height $\delta x$
- [ ] a cylindrical shell of radius $x$ and height $y$
--- explanation
The cross-section at $x$ is a circle of radius $y$, so the slice is a disc of volume about $\pi y^2\,\delta x$. Rectangles give area, not volume; shells are the alternative method for rotation about the $y$-axis.
:::

::: q numeric d1 id=vor-04 sec=3 answer=23.56194 tol=0.01
The region under $y = \sqrt x$ from $x = 1$ to $x = 4$ is rotated through $2\pi$ about the $x$-axis. Find the volume, to 2 decimal places.
--- explanation
$\pi\int_1^4 x\,dx = \pi\left(8 - \frac12\right) = \frac{15\pi}{2} \approx 23.56$.
:::

::: q numeric d2 id=vor-05 sec=3 answer=4.93480 tol=0.001
The region between $y = \sin x$ and the $x$-axis for $0 \le x \le \pi$ is rotated through $2\pi$ about the $x$-axis. Find the volume, to 3 decimal places.
--- explanation
$\pi\int_0^\pi\sin^2x\,dx = \frac\pi2\left[x - \frac12\sin2x\right]_0^\pi = \frac{\pi^2}{2} \approx 4.935$. Forgetting the formula's $\pi$ gives $\frac\pi2 \approx 1.571$.
:::

::: q mcq d2 id=vor-06 sec=3 kind=detail
The region between $y = x^2 - 4$ and the $x$-axis for $0 \le x \le 2$ lies below the axis. Its volume of revolution about the $x$-axis is:
- [x] $\frac{256\pi}{15}$
- [ ] $-\frac{256\pi}{15}$
- [ ] $\frac{16\pi}{3}$
- [ ] $0$, because the region is below the axis
--- explanation
$y^2 = (x^2 - 4)^2 \ge 0$, so the volume is positive: $\pi\int_0^2(x^4 - 8x^2 + 16)\,dx = \frac{256\pi}{15}$. Volumes never cancel or go negative. $\frac{16\pi}{3}$ is $\pi$ times the area of the region, from forgetting to square.
:::

::: q numeric d2 id=vor-07 sec=3 answer=1.57080 tol=0.001
The region under $y = e^{-x}$ for $x \ge 0$ is rotated through $2\pi$ about the $x$-axis. Find the volume of the (infinitely long) solid, to 3 decimal places.
--- explanation
$\pi\lim_{t\to\infty}\int_0^t e^{-2x}\,dx = \pi\lim\left(\frac12 - \frac12e^{-2t}\right) = \frac\pi2 \approx 1.571$.
:::

::: q numeric d1 id=vor-08 sec=4 answer=25.13274 tol=0.01
The region bounded by $y = x^2$ ($x \ge 0$), the $y$-axis and the line $y = 4$ is rotated through $2\pi$ about the $y$-axis. Find the volume, to 2 decimal places.
--- explanation
$x^2 = y$, so $\pi\int_0^4 y\,dy = 8\pi \approx 25.13$.
:::

::: q mcq d2 id=vor-09 sec=4 kind=detail
When rotating about the $y$-axis using $V = \pi\int x^2\,dy$, what is the most common error with the limits?
- [ ] Using limits in radians
- [x] Using the $x$-values of the ends instead of the $y$-values
- [ ] Putting the larger limit at the bottom
- [ ] Using $t$-values
--- explanation
The integral is with respect to $y$, so the limits must be $y$-values. For $y = \ln x$ from $x = 1$ to $x = e^2$, the $y$-limits are $0$ and $2$.
:::

::: q written d2 id=vor-10 sec=4 marks=5
The curve $C$ has equation $y = \frac{4}{x}$, $x > 0$. The region $R$ is bounded by $C$, the $y$-axis and the lines $y = 1$ and $y = 4$. Find the exact volume of the solid formed when $R$ is rotated through $2\pi$ radians about the $y$-axis.
--- markscheme
- M1 Rearranges to $x = \frac4y$ and uses $\pi\int x^2\,dy$.
- A1 $\pi\int_1^4 \frac{16}{y^2}\,dy$ with correct $y$-limits.
- M1 Integrates $y^{-2}$ to $-y^{-1}$.
- M1 Substitutes limits: $\pi\left[-\frac{16}{y}\right]_1^4 = \pi(-4 + 16)$.
- A1 $12\pi$.
--- model
$x = \frac4y$, so $x^2 = \frac{16}{y^2}$. $V = \pi\int_1^4\frac{16}{y^2}\,dy = \pi\left[-\frac{16}{y}\right]_1^4 = \pi(-4 + 16) = 12\pi$.
--- explanation
A calculator check: $12\pi \approx 37.70$. The limits $1$ and $4$ are already $y$-values here.
:::

::: q numeric d2 id=vor-11 sec=5 answer=0.41888 tol=0.0005
The region between $y = x$ and $y = x^2$ for $0 \le x \le 1$ is rotated through $2\pi$ about the $x$-axis. Find the volume, to 4 decimal places.
--- explanation
Washers: $\pi\int_0^1 (x^2 - x^4)\,dx = \pi\left(\frac13 - \frac15\right) = \frac{2\pi}{15} \approx 0.4189$.
:::

::: q mcq d2 id=vor-12 sec=5 kind=detail
For the region in the previous question, the incorrect formula $\pi\int_0^1 (x - x^2)^2\,dx$ gives what fraction of the true volume?
- [ ] One half
- [x] One quarter
- [ ] One third
- [ ] The same value
--- explanation
$\pi\int_0^1(x - x^2)^2\,dx = \frac{\pi}{30}$, and $\frac{\pi/30}{2\pi/15} = \frac14$. The lesson's interactive shows this holds for $y = ax$ and $y = x^2$ for every $a$.
:::

::: q numeric d3 id=vor-13 sec=5 answer=8.37758 tol=0.01
The region between $y = x^2$ and $y = 2x$ is rotated through $2\pi$ about the $y$-axis. Find the volume, to 2 decimal places.
--- explanation
Curves meet at $(0,0)$ and $(2,4)$. With $x = \sqrt y$ outer and $x = \frac y2$ inner: $\pi\int_0^4\left(y - \frac{y^2}{4}\right)dy = \frac{8\pi}{3} \approx 8.38$.
:::

::: q mcq d2 id=vor-14 sec=5 kind=detail
For the region between $y = x^2$ and $y = 2x$ rotated about the **$y$-axis**, which curve gives the outer radius?
- [x] $y = x^2$, because for each height $y$ it is further from the $y$-axis
- [ ] $y = 2x$, because it is above $y = x^2$ on the graph
- [ ] Neither: the region touches the axis, so there is no inner radius
- [ ] It changes at $y = 1$
--- explanation
At height $y$, the curve $y = x^2$ is at $x = \sqrt y$ and the line at $x = \frac y2$; for $0 < y < 4$, $\sqrt y > \frac y2$. Outer means further from the axis of rotation, not higher on the graph.
:::

::: q numeric d2 id=vor-15 sec=6 answer=0.78540 tol=0.001
The curve $x = t^2$, $y = t^3$, $0 \le t \le 1$, and the $x$-axis bound a region rotated through $2\pi$ about the $x$-axis. Find the volume, to 3 decimal places.
--- explanation
$\pi\int_0^1 t^6\cdot2t\,dt = \frac{\pi}{4} \approx 0.785$. Cartesian check: $y^2 = x^3$, $\pi\int_0^1 x^3\,dx = \frac\pi4$.
:::

::: q written d3 id=vor-16 sec=6 marks=6
The ellipse $E$ has parametric equations $x = 2\cos t$, $y = 3\sin t$. The part of $E$ with $x \ge 0$ is rotated through $2\pi$ radians about the $y$-axis. Use the parametric form to show that the volume of the solid formed is $16\pi$.
--- markscheme
- B1 $\frac{dy}{dt} = 3\cos t$.
- M1 Uses $V = \pi\int x^2\frac{dy}{dt}\,dt$.
- A1 $\pi\int_{-\pi/2}^{\pi/2} 12\cos^3t\,dt$ with correct limits ($x \ge 0$ and $y$ increasing).
- M1 Writes $\cos^3 t = (1 - \sin^2 t)\cos t$ or equivalent.
- M1 Integrates to $\sin t - \frac13\sin^3 t$.
- A1 $12\pi\cdot\frac43 = 16\pi$ (given answer, convincingly).
--- model
$\frac{dy}{dt} = 3\cos t$, and $x \ge 0$ for $-\frac\pi2 \le t \le \frac\pi2$, where $y$ rises from $-3$ to $3$. $V = \pi\int_{-\pi/2}^{\pi/2}4\cos^2t\cdot3\cos t\,dt = 12\pi\int_{-\pi/2}^{\pi/2}(1 - \sin^2t)\cos t\,dt = 12\pi\left[\sin t - \frac{\sin^3t}{3}\right]_{-\pi/2}^{\pi/2} = 12\pi\left(\frac23 + \frac23\right) = 16\pi$.
--- explanation
The check $\frac43\pi a^2b$ with $a = 2$, $b = 3$ gives $16\pi$ too.
:::

::: q mcq d2 id=vor-17 sec=6 kind=detail
In Worked example 4, the cycloid's volume needed which values over $0 \le \theta \le 2\pi$?
- [ ] $\int\cos\theta = \pi$ and $\int\cos^2\theta = 0$
- [x] $\int\cos\theta = 0$, $\int\cos^2\theta = \pi$ and $\int\cos^3\theta = 0$
- [ ] $\int\cos\theta = 2\pi$ and $\int\cos^2\theta = 2\pi$
- [ ] $\int\cos^3\theta = \frac43$
--- explanation
Over a full period $\cos$ and $\cos^3$ integrate to $0$ and $\cos^2$ to $\pi$, so $V = \pi(2\pi + 3\pi) = 5\pi^2$. The value $\frac43$ is $\int\cos^3$ over $-\frac\pi2$ to $\frac\pi2$, from the ellipse.
:::

::: q numeric d1 id=vor-18 sec=7 kind=detail answer=1570.796 tol=0.5
In Worked example 5, what is the capacity of the bowl in cm$^3$, to the nearest cm$^3$? (Give the number only.)
--- explanation
$500\pi \approx 1571$ cm$^3$, about $1.57$ litres.
:::

::: q numeric d2 id=vor-19 sec=7 answer=7.07107 tol=0.005
For the bowl of Worked example 5, at what depth in cm is the bowl one half full by volume? Give your answer to 2 decimal places.
--- explanation
$5\pi h^2 = 250\pi$ gives $h = \sqrt{50} \approx 7.07$ cm.
:::

::: q mcq d2 id=vor-20 sec=7
A model of a vase is scaled up by a factor of $3$ in every direction. Its volume is multiplied by:
- [ ] $3$
- [ ] $9$
- [x] $27$
- [ ] $3\pi$
--- explanation
Volume scales as the cube of the length scale factor: $3^3 = 27$. $9$ is the area factor.
:::

::: q written d2 id=vor-21 sec=7 marks=4
A glass is modelled by rotating the region bounded by $y = 1 + \frac x2$, the $x$-axis and the lines $x = 0$ and $x = 4$ about the $x$-axis, units in cm, the axis horizontal. (The glass is a frustum lying on its side.)

(a) Find the exact volume of the model.

(b) Verify your answer by treating the frustum as a difference of two cones.
--- markscheme
- M1 $\pi\int_0^4\left(1 + \frac x2\right)^2dx$ with the bracket expanded: $1 + x + \frac{x^2}{4}$.
- A1 $\frac{52\pi}{3}$ cm$^3$.
- M1 Full cone: apex at $x = -2$, height $6$, radius $3$, volume $18\pi$; tip: height $2$, radius $1$, volume $\frac{2\pi}{3}$.
- A1 $18\pi - \frac{2\pi}{3} = \frac{52\pi}{3}$, matching.
--- model
(a) $\pi\int_0^4\left(1 + x + \frac{x^2}{4}\right)dx = \pi\left[x + \frac{x^2}{2} + \frac{x^3}{12}\right]_0^4 = \pi\left(4 + 8 + \frac{16}{3}\right) = \frac{52\pi}{3}$ cm$^3$.

(b) The line meets $y = 0$ at $x = -2$. Full cone: height $6$, radius $3$, volume $\frac13\pi\cdot9\cdot6 = 18\pi$. Tip: height $2$, radius $1$, volume $\frac{2\pi}{3}$. Difference $\frac{52\pi}{3}$.
--- explanation
About $54.5$ cm$^3$. Two independent methods agreeing is the strongest possible check.
:::

::: q numeric d2 id=vor-22 sec=8 answer=3.35103 tol=0.001
The region between $y = x^2$ and $y = 1$ is rotated through $2\pi$ about the line $y = 1$. Find the volume, to 3 decimal places.
--- explanation
Radius $1 - x^2$: $\pi\int_{-1}^1(1 - x^2)^2\,dx = \frac{16\pi}{15} \approx 3.351$.
:::

::: q mcq d3 id=vor-23 sec=8 kind=detail
A disc of radius $2$, whose centre is $5$ units from an axis it does not meet, is rotated about that axis. By Pappus's theorem, the volume of the torus is:
- [ ] $20\pi$
- [x] $40\pi^2$
- [ ] $20\pi^2$
- [ ] $100\pi^2$
--- explanation
$2\pi^2 R r^2 = 2\pi^2\cdot5\cdot4 = 40\pi^2$: the area $4\pi$ times the distance $10\pi$ travelled by the centre. $20\pi^2$ forgets the factor $2$ in $2\pi R$.
:::

::: q mcq d2 id=vor-24 sec=9
An exam question asks for the volume when the region between $y = 4x - x^2$ and $y = x$ is rotated about the $x$-axis. Which first line earns the method mark?
- [ ] $V = \int_0^3 \left[(4x - x^2) - x\right]dx$
- [ ] $V = \pi\int_0^3 \left[(4x - x^2) - x\right]^2dx$
- [x] $V = \pi\int_0^3 \left[(4x - x^2)^2 - x^2\right]dx$
- [ ] $V = 2\pi\int_0^3 \left[(4x - x^2) - x\right]dx$
--- explanation
Washers: $\pi\int(R^2 - r^2)$, giving $\frac{108\pi}{5}$. The first line is an area, the second is the $(R - r)^2$ error, and the last is neither formula.
:::

::: q written d3 id=vor-25 sec=9 marks=5
Explain, using thin slices, why the volume formed by rotating the region under $y = f(x)$, $a \le x \le b$, about the $x$-axis is $\pi\int_a^b y^2\,dx$. Hence derive the volume of a sphere of radius $r$.
--- markscheme
- B1 Slices perpendicular to the $x$-axis of thickness $\delta x$ are approximately discs of radius $y$.
- B1 Each has volume about $\pi y^2\,\delta x$; total $V \approx \sum\pi y^2\,\delta x$.
- B1 As $\delta x \to 0$ the sum tends to $\pi\int_a^b y^2\,dx$.
- M1 Sphere: rotates $y = \sqrt{r^2 - x^2}$, $-r \le x \le r$, so $\pi\int_{-r}^r(r^2 - x^2)\,dx$.
- A1 $\pi\left[r^2x - \frac{x^3}{3}\right]_{-r}^r = \frac43\pi r^3$.
--- model
Cut the solid into slices perpendicular to the $x$-axis, each of thickness $\delta x$. The slice at $x$ is approximately a disc of radius $y = f(x)$, so its volume is approximately $\pi y^2\,\delta x$. The total volume is approximately $\sum_{x=a}^{b}\pi y^2\,\delta x$, and as $\delta x \to 0$ this becomes exact and equals $\pi\int_a^b y^2\,dx$.

A sphere of radius $r$ is formed by rotating the semicircle $y = \sqrt{r^2 - x^2}$, $-r \le x \le r$. Then $V = \pi\int_{-r}^r (r^2 - x^2)\,dx = \pi\left[r^2x - \frac{x^3}{3}\right]_{-r}^r = \pi\left(\frac{2r^3}{3} + \frac{2r^3}{3}\right) = \frac43\pi r^3$.
--- explanation
This is the "derive" in AQA's E2. A rates argument, $\frac{dV}{dx} = \pi y^2$, is an equally good explanation.
:::
