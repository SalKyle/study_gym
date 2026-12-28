---
id: alm.coordinate-geometry.parametric-equations
title: Parametric equations
version: 1
updated: 2026-12-28
minutes: 140
---
# Objectives
- Explain what a parameter is, plot a curve from its parametric equations, and describe the direction in which the curve is traced and which part of it a restricted parameter produces.
- Convert parametric equations to a Cartesian equation, by substitution or by a trigonometric identity, and state the domain and range of the resulting function correctly.
- Write down parametric equations for standard curves: lines, circles, ellipses, the parabola $y^2 = 4ax$ and the rectangular hyperbola $xy = c^2$.
- Find where a parametric curve meets the axes, a straight line or itself.
- Prove and use $\dfrac{dy}{dx} = \dfrac{dy/dt}{dx/dt}$ to find gradients, tangents, normals, stationary points and vertical tangents.
- Derive and use $\displaystyle \int y \, dx = \int y \frac{dx}{dt} \, dt$ to find areas under parametric curves, handling the limits and the sign correctly.
- Model motion and other contexts with parametric equations, and criticise the model.

# Prerequisites
- Circles and straight lines (previous lessons), especially the centre-radius form and $y - y_1 = m(x - x_1)$.
- The trigonometric identities $\sin^2\theta + \cos^2\theta = 1$, $1 + \tan^2\theta = \sec^2\theta$ and the double angle formulae for $\sin 2\theta$ and $\cos 2\theta$.
- Domain and range of a function (Composite and inverse functions lesson).
- Differentiation, including the chain rule, and differentiating $\sin$, $\cos$, $\tan$, $e^x$ and $\ln x$.
- Integration by substitution, and the definite integral as an area.

# Why parametric equations matter
Most curves you have met so far are given by one equation linking $x$ and $y$, such as $y = x^2 - 4x$ or $(x - 3)^2 + (y + 2)^2 = 25$. That is the **Cartesian** description: it tells you which points are on the curve, and nothing else. A **parametric** description does something different. It gives $x$ and $y$ separately, each as a function of a third variable, the **parameter**, usually called $t$ or $\theta$:
$$x = f(t), \qquad y = g(t).$$
Each value of $t$ produces one point $(f(t), g(t))$, and as $t$ runs through its allowed values the point moves and traces out the curve.

The clearest way to think of it: $t$ is time, and $(x, y)$ is where a particle is at time $t$. A Cartesian equation is a photograph of the path after the particle has gone; the parametric equations are the film. The film carries more information: where the particle was at each moment, which way it was moving, how fast, and whether it passed the same point twice.

That extra information is why parametric equations are worth learning.

- **Motion.** A ball thrown with horizontal speed 20 m/s and vertical speed 15 m/s has position $x = 20t$, $y = 15t - 4.9t^2$. Each coordinate obeys its own simple law, and the parametric form keeps them separate. You will use exactly this in the mechanics part of the course (projectiles).
- **Curves that are not functions.** A circle, an ellipse or a curve with a loop cannot be written as $y = f(x)$ for a single function $f$, because a vertical line meets it more than once. Parametrically they are easy: $x = 5\cos t$, $y = 5\sin t$ is the whole circle of radius 5 in one go.
- **Calculus without the Cartesian equation.** Some curves have a messy Cartesian equation, or none that you could find. You can still find their gradient and the area under them straight from the parametric equations, using the chain rule and integration by substitution. Those two results are the heart of this lesson.
- **Further study.** Parametric curves lead to vector equations of lines ($\mathbf r = \mathbf a + t\mathbf d$ is a parametric line), to complex numbers ($e^{i\theta}$ traces the unit circle), to computer graphics (Bézier curves in every font and drawing program are parametric polynomials), and in Further Mathematics to arc lengths and surface areas.

**Where it is examined.** Parametric equations are A level (second year) content on all three boards, not AS. AQA 7357 lists them as C3 (parametric equations and conversion between Cartesian and parametric forms) and C4 (modelling), with parametric differentiation in G5. Edexcel 9MA0 has them in Topic 3 (3.3 and 3.4) with differentiation in 7.5, and asks for areas under parametric curves in integration questions. OCR H240 has 1.03g and 1.03h, with differentiation in 1.07s and parametric areas in 1.08f. Typical questions are 6 to 12 marks long and chain several skills together: find a Cartesian equation, find a tangent, find where it meets the curve again, find an area.

Pause and predict: the particle is at $x = 3t$, $y = t^2$. Where is it at $t = 2$, and where at $t = -2$? (At $(6, 4)$ and $(-6, 4)$. Two different times, two different points, both on the parabola $y = x^2/9$. The parameter tells you *which* point; the Cartesian equation only tells you that both are on the curve.)

# Parameters, plotting and direction
**Definitions.** A **parameter** is a variable that both coordinates depend on. A pair of equations $x = f(t)$, $y = g(t)$, together with the set of allowed values of $t$, are **parametric equations** of the curve made of all the points $(f(t), g(t))$. The set of allowed $t$ values matters: it is part of the definition, and changing it changes the curve.

**Plotting from a table.** Take $x = t^2$, $y = 2t$ for all real $t$. Make a table:

| $t$ | $-2$ | $-1$ | $0$ | $1$ | $2$ |
|---|---|---|---|---|---|
| $x = t^2$ | 4 | 1 | 0 | 1 | 4 |
| $y = 2t$ | $-4$ | $-2$ | 0 | 2 | 4 |

Plot the points $(4, -4)$, $(1, -2)$, $(0, 0)$, $(1, 2)$, $(4, 4)$ and join them **in order of increasing $t$**. The result is a parabola lying on its side, opening to the right, with its vertex at the origin. As $t$ increases the point moves upwards along the curve: from the bottom right, through the origin at $t = 0$, to the top right.

::: viz svg | The curve $x = t^2$, $y = 2t$, with the points from the table marked by their parameter values. Follow the points in order of increasing $t$ and notice the direction of travel: upwards. Notice too that the value of $t$ at a point is half its $y$-coordinate, so every point has exactly one parameter value. Ask yourself which value of $t$ gives the point $(9, 6)$.
<svg viewBox="0 0 320 260" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="13">
  <line x1="20" y1="130" x2="310" y2="130" stroke="currentColor" stroke-width="1"/>
  <line x1="40" y1="10" x2="40" y2="250" stroke="currentColor" stroke-width="1"/>
  <text x="300" y="146" fill="currentColor">x</text>
  <text x="46" y="20" fill="currentColor">y</text>
  <polyline fill="none" stroke="currentColor" stroke-width="2.5" points="304.5,231.2 282.0,226.8 260.5,222.4 240.0,218.0 220.5,213.6 202.0,209.2 184.5,204.8 168.0,200.4 152.5,196.0 138.0,191.6 124.5,187.2 112.0,182.8 100.5,178.4 90.0,174.0 80.5,169.6 72.0,165.2 64.5,160.8 58.0,156.4 52.5,152.0 48.0,147.6 44.5,143.2 42.0,138.8 40.5,134.4 40.0,130.0 40.5,125.6 42.0,121.2 44.5,116.8 48.0,112.4 52.5,108.0 58.0,103.6 64.5,99.2 72.0,94.8 80.5,90.4 90.0,86.0 100.5,81.6 112.0,77.2 124.5,72.8 138.0,68.4 152.5,64.0 168.0,59.6 184.5,55.2 202.0,50.8 220.5,46.4 240.0,42.0 260.5,37.6 282.0,33.2 304.5,28.8"/>
  <circle cx="240" cy="218" r="4" fill="currentColor"/>
  <circle cx="90" cy="174" r="4" fill="currentColor"/>
  <circle cx="40" cy="130" r="4" fill="currentColor"/>
  <circle cx="90" cy="86" r="4" fill="currentColor"/>
  <circle cx="240" cy="42" r="4" fill="currentColor"/>
  <text x="200" y="250" fill="currentColor">t = -2 (4, -4)</text>
  <text x="98" y="192" fill="currentColor">t = -1</text>
  <text x="48" y="146" fill="currentColor">t = 0</text>
  <text x="98" y="80" fill="currentColor">t = 1</text>
  <text x="196" y="30" fill="currentColor">t = 2 (4, 4)</text>
  <polygon points="152.5,64 140,62 147,73" fill="currentColor"/>
  <polygon points="58,156.4 64,168 69,158" fill="currentColor"/>
  <text x="160" y="110" fill="currentColor">direction of</text>
  <text x="160" y="125" fill="currentColor">increasing t</text>
</svg>
:::

**Direction and speed.** A parametric curve has a direction (the way the point moves as $t$ increases), and different parametrisations of the same curve can travel it in different directions or at different speeds. For example $x = t$, $y = t^2$ and $x = 2t$, $y = 4t^2$ and $x = -t$, $y = t^2$ all trace the whole parabola $y = x^2$. The second goes twice as fast (it reaches $x = 2$ at $t = 1$ instead of $t = 2$); the third goes from right to left. The Cartesian equation is the same for all three.

**Restricting the parameter restricts the curve.** The parametric equations $x = \cos t$, $y = \sin t$ give the unit circle when $0 \le t < 2\pi$. With $0 \le t \le \pi$ they give only the top half, because $\sin t \ge 0$ there; with $0 \le t \le \frac{\pi}{2}$ only the quarter in the first quadrant. Always ask: as $t$ runs over the allowed values, what values do $x$ and $y$ take?

**The parameterisation can hide part of the Cartesian curve.** Compare these three, each with $t$ any real number:

1. $x = t$, $y = t^2$. Every real $x$ occurs, so this is the whole parabola $y = x^2$.
2. $x = t^2$, $y = t^4$. Here $y = (t^2)^2 = x^2$, but $x = t^2 \ge 0$, so this is only the **right half** of the parabola, $y = x^2$ with $x \ge 0$. As $t$ goes from $-\infty$ to $0$ the point comes *down* the right half to the origin, and as $t$ goes from $0$ to $\infty$ it goes back *up* the same half. Every point except the origin is visited twice.
3. $x = \sin t$, $y = \sin^2 t$. Again $y = x^2$, but now $-1 \le x \le 1$, so this is the arc of the parabola from $(-1, 1)$ to $(1, 1)$, traced back and forth forever.

This is the single most common source of lost marks in the topic: writing down the Cartesian equation and forgetting that the parametric curve may be only part of it. When a question says "find a Cartesian equation of $C$ in the form $y = f(x)$, and state the domain of $f$", the domain is the set of values of $x$ that the parametric equations actually produce.

**Finding the parameter of a given point.** To decide whether $(9, 6)$ is on $x = t^2$, $y = 2t$: from $y$, $t = 3$; then $x = 9$. Both equations agree, so yes, at $t = 3$. Is $(9, -5)$ on the curve? From $y$, $t = -2.5$, giving $x = 6.25 \ne 9$, so no. You must check **both** coordinates with the **same** value of $t$. A common slip is to solve $t^2 = 9$, get $t = \pm 3$, and forget that only one of them gives the right $y$.

Pause and predict: on $x = t^2 - 1$, $y = 3t$, the point $(8, k)$ has $t > 0$. What is $k$? (From $t^2 - 1 = 8$, $t = \pm 3$, and $t > 0$ gives $t = 3$, so $k = 9$. Without the condition $t > 0$, both $(8, 9)$ and $(8, -9)$ would be on the curve.)

# Converting parametric to Cartesian
To find a Cartesian equation, **eliminate the parameter**: combine the two equations so that $t$ disappears. There are three standard methods. Choose by looking at how $t$ appears.

**Method 1: make $t$ the subject of one equation and substitute.** Use this when one equation is easy to solve for $t$, usually a linear one.

Example: $x = t + 2$, $y = t^2 - 3t$. From the first, $t = x - 2$. Substituting,
$$y = (x - 2)^2 - 3(x - 2) = x^2 - 4x + 4 - 3x + 6 = x^2 - 7x + 10.$$
Since $t$ can be any real number, so can $x$, and the curve is the whole parabola.

Example with a fraction: $x = \dfrac{1}{1 + t}$, $y = \dfrac{t}{1 + t}$ for $t \ge 0$. You could solve the first for $t$, but it is quicker to spot that
$$x + y = \frac{1 + t}{1 + t} = 1.$$
So the curve lies on the line $x + y = 1$. Now the restriction: for $t \ge 0$, $1 + t \ge 1$, so $0 < x \le 1$ (with $x = 1$ at $t = 0$, and $x \to 0$ as $t \to \infty$ but never reaching it). The curve is the segment of the line $y = 1 - x$ for $0 < x \le 1$, open at the end $(0, 1)$. Spotting a sum or ratio that cancels $t$ is often faster than solving for $t$.

Example with exponentials: $x = e^t$, $y = e^{2t} + 1$. Since $e^{2t} = (e^t)^2 = x^2$, $y = x^2 + 1$. But $x = e^t > 0$ for every real $t$, so the curve is only the part with $x > 0$. Another: $x = \ln t$, $y = t^2$ for $t > 0$ gives $t = e^x$ and $y = e^{2x}$, for all real $x$.

**Method 2: use a trigonometric identity.** Use this when $x$ and $y$ are trigonometric functions of $t$. Do not try to write $t = \arccos(\ldots)$: it is clumsy and it loses parts of the curve. Instead, isolate the trigonometric functions and feed them into an identity.

- $x = 3\cos t$, $y = 3\sin t$: $\cos t = \frac{x}{3}$, $\sin t = \frac{y}{3}$, and $\cos^2 t + \sin^2 t = 1$ gives $\frac{x^2}{9} + \frac{y^2}{9} = 1$, that is $x^2 + y^2 = 9$.
- $x = 2 + 5\cos t$, $y = -1 + 5\sin t$: $\cos t = \frac{x - 2}{5}$, $\sin t = \frac{y + 1}{5}$, so $(x - 2)^2 + (y + 1)^2 = 25$, the circle with centre $(2, -1)$ and radius 5.
- $x = 2\cos t$, $y = 3\sin t$: $\frac{x^2}{4} + \frac{y^2}{9} = 1$, an **ellipse** that crosses the $x$-axis at $\pm 2$ and the $y$-axis at $\pm 3$.
- $x = \sec t$, $y = \tan t$: the identity $1 + \tan^2 t = \sec^2 t$ gives $x^2 - y^2 = 1$, a hyperbola.
- $x = \sin t$, $y = \cos 2t$: the double angle formula $\cos 2t = 1 - 2\sin^2 t$ gives $y = 1 - 2x^2$, with $-1 \le x \le 1$ because $x = \sin t$.
- $x = \cos t$, $y = \sin 2t$: here $y = 2\sin t\cos t$, and $\sin t$ is not directly a function of $x$ (it could be $\pm\sqrt{1 - x^2}$). Square to remove the ambiguity: $y^2 = 4\sin^2 t\cos^2 t = 4x^2(1 - x^2)$. This curve has two loops, and squaring was the honest way to capture both of them in one equation.

The choice of identity is dictated by which functions appear. A $\cos 2t$ with $\sin t$ asks for $\cos 2t = 1 - 2\sin^2 t$; with $\cos t$ it asks for $\cos 2t = 2\cos^2 t - 1$. A $\sec$ with a $\tan$ asks for $1 + \tan^2 t = \sec^2 t$; a $\csc$ with a $\cot$ asks for $1 + \cot^2 t = \csc^2 t$.

**Method 3: find a combination that removes $t$.** Sometimes neither of the above is obvious, but $x$ and $y$ can be combined. The fraction example above ($x + y = 1$) is one; another is $x = t + \frac{1}{t}$, $y = t - \frac{1}{t}$, where
$$x^2 - y^2 = \left(t + \tfrac1t\right)^2 - \left(t - \tfrac1t\right)^2 = 4,$$
so the curve is part of the hyperbola $x^2 - y^2 = 4$. Expanding the squares shows the cross terms $\pm 2$ give the difference of 4.

**Domain and range of the Cartesian function.** When the answer is required as $y = f(x)$, find the domain and range from the parametric equations, using the allowed values of $t$:

1. find the set of values $x(t)$ takes as $t$ varies over its allowed set: that is the domain of $f$;
2. find the set of values $y(t)$ takes: that is the range of $f$.

For $x = 3t - 1$, $y = t^2 + 2$ with $-1 \le t \le 2$: $x$ runs from $-4$ to $5$ (it is increasing in $t$); $y = t^2 + 2$ runs from its minimum $2$ (at $t = 0$) to its maximum $6$ (at $t = 2$). Note that the maximum of $y$ is not necessarily at an endpoint you might guess, and the minimum here is at $t = 0$, inside the interval, not at $t = -1$ (which gives $y = 3$). A sketch of $y$ against $t$ avoids the error.

Pause and predict: $x = 4\sin t$, $y = \cos 2t$. What is $y$ when $x = 2$? (Using $\cos 2t = 1 - 2\sin^2 t$ and $\sin t = \frac{x}{4}$, $y = 1 - \frac{x^2}{8}$, so $y = 1 - \frac{4}{8} = \frac12$. You could also note $\sin t = \frac12$ gives $\cos 2t = 1 - 2 \times \frac14 = \frac12$.)

# Cartesian to parametric, and the standard curves
Going the other way, from a Cartesian equation to parametric equations, there is no single right answer: any parametrisation that traces exactly the given curve will do. A few standard ones are worth knowing by heart because questions are built on them.

**Graphs of functions.** For $y = f(x)$, the simplest parametrisation is $x = t$, $y = f(t)$. Every graph is a parametric curve. This shows that parametric methods include ordinary calculus as a special case: with $x = t$, $\frac{dx}{dt} = 1$, and the parametric gradient formula below gives back $\frac{dy}{dx} = f'(t)$.

**Straight lines.** The line through $(x_0, y_0)$ in the direction $(p, q)$ is $x = x_0 + pt$, $y = y_0 + qt$. Eliminating $t$ gives the gradient $\frac{q}{p}$, as you would expect. This is the vector equation $\mathbf r = \mathbf a + t\mathbf d$ of the Vectors topic written in components.

**Circles.** The circle with centre $(a, b)$ and radius $r$ is
$$x = a + r\cos t, \qquad y = b + r\sin t, \qquad 0 \le t < 2\pi.$$
Here $t$ is the angle from the positive $x$ direction to the radius, measured anticlockwise. The point starts at $(a + r, b)$ when $t = 0$ and travels anticlockwise. Swapping to $x = a + r\sin t$, $y = b + r\cos t$ starts at the top and goes clockwise: the same circle, a different film.

**Ellipses.** Stretching a circle: $x = p\cos t$, $y = q\sin t$ satisfies $\frac{x^2}{p^2} + \frac{y^2}{q^2} = 1$. The ellipse is the unit circle stretched by scale factor $p$ horizontally and $q$ vertically, which is why its area turns out to be $\pi pq$ (proved in the area section).

::: viz plot x=-9:9 y=-5.1:5.1 | The curve $x = h + a\cos t$, $y = k + b\sin t$, drawn through its Cartesian halves $y = k \pm b\sqrt{1 - \left(\frac{x - h}{a}\right)^2}$, with equal scales. Start with $a = b$: it is a circle. Now make $a$ and $b$ different and watch it become an ellipse whose horizontal semi-axis is $a$ and vertical semi-axis is $b$. Change h and k and notice that they only move the centre, exactly like $a$ and $b$ in the centre-radius form of a circle.
y = k + b*sqrt(1 - ((x - h)/a)^2)
y = k - b*sqrt(1 - ((x - h)/a)^2)
param a = 3 [0.5, 6]
param b = 3 [0.5, 4.5]
param h = 0 [-3, 3]
param k = 0 [-2, 2]
:::

**The parabola $y^2 = 4ax$.** The standard parametrisation is $x = at^2$, $y = 2at$, because then $y^2 = 4a^2t^2 = 4a(at^2) = 4ax$. With $a = 1$ this is the curve $x = t^2$, $y = 2t$ you plotted above. Its great convenience is that every point has a single, simple parameter: $t = \frac{y}{2a}$.

**The rectangular hyperbola $xy = c^2$.** The standard parametrisation is $x = ct$, $y = \frac{c}{t}$ for $t \ne 0$, because $xy = c^2$. For $xy = 9$, use $x = 3t$, $y = \frac{3}{t}$. Positive $t$ gives the branch in the first quadrant and negative $t$ the branch in the third.

The names "parabola" and "rectangular hyperbola" and the letters $a$ and $c$ belong to the conics of Further Mathematics, but A level questions use these curves constantly because their parametric forms are so clean. You do not need to memorise their properties; you do need to be able to verify that a given parametrisation satisfies a given Cartesian equation, which is always just substitution.

**Checking a parametrisation.** To show that $x = \frac{2t}{1 + t^2}$, $y = \frac{1 - t^2}{1 + t^2}$ lies on the unit circle, compute
$$x^2 + y^2 = \frac{4t^2 + (1 - t^2)^2}{(1 + t^2)^2} = \frac{1 + 2t^2 + t^4}{(1 + t^2)^2} = 1.$$
This rational parametrisation reaches every point of the circle except $(0, -1)$, which it approaches as $t \to \pm\infty$. It is the "$t = \tan\frac{\theta}{2}$" substitution in disguise, and it is used to find all Pythagorean triples: putting $t = \frac{m}{n}$ gives $(2mn)^2 + (n^2 - m^2)^2 = (n^2 + m^2)^2$.

Pause and predict: give parametric equations for the circle with centre $(2, -3)$ and radius 4. ($x = 2 + 4\cos t$, $y = -3 + 4\sin t$ for $0 \le t < 2\pi$. Any parametrisation tracing the whole circle once is correct, but this is the one examiners expect.)

# Intersections with lines, axes and itself
The parametric form makes intersection questions pleasantly mechanical: **substitute the parametric equations into the other equation**, solve for $t$, then convert each value of $t$ back into a point.

**With the axes.** The curve meets the $y$-axis where $x = 0$ and the $x$-axis where $y = 0$. Solve the relevant equation for $t$, then find the other coordinate. For $x = t^2 + 1$, $y = t^3 - 3t$: setting $y = 0$ gives $t(t^2 - 3) = 0$, so $t = 0$ or $t = \pm\sqrt3$. The points are $(1, 0)$ when $t = 0$ and $(4, 0)$ when $t = \pm\sqrt3$. Three values of $t$ but only **two** points, because two parameter values land on the same point. Setting $x = 0$ gives $t^2 = -1$, no real solutions, so the curve never meets the $y$-axis.

**With a line.** For the curve $x = t^2$, $y = 2t$ and the line $y = x - 3$: substitute to get $2t = t^2 - 3$, so $t^2 - 2t - 3 = 0$, $(t - 3)(t + 1) = 0$, and $t = 3$ or $t = -1$. The points are $(9, 6)$ and $(1, -2)$. Check: both satisfy $y = x - 3$.

The equation in $t$ carries the same information as the discriminant method for circles. If the substituted equation is a quadratic in $t$ with a repeated root, and each point has only one parameter value, the line is a tangent. For $x = t^2$, $y = 2t$ and $y = mx + 1$: $2t = mt^2 + 1$, so $mt^2 - 2t + 1 = 0$, with discriminant $4 - 4m$. The line is a tangent when $m = 1$, giving $t = 1$ and the point $(1, 2)$. You will see this again from the gradient formula.

**Two parametric curves.** If both curves are parametric, you **cannot** set $t$ equal to $t$: the two curves use their parameters independently, and the point of intersection generally occurs at different parameter values on each. Convert one curve to Cartesian form, substitute the other into it, and solve. (If the question is about two *particles* colliding, that is different: then they must be at the same place at the same time, so you need the same $t$ in both. Read the context.)

**Self-intersections.** A curve crosses itself where two **different** parameter values give the same point: $x(t_1) = x(t_2)$ and $y(t_1) = y(t_2)$ with $t_1 \ne t_2$. For $x = t^2 + 1$, $y = t^3 - 3t$: $x(t_1) = x(t_2)$ with $t_1 \ne t_2$ forces $t_2 = -t_1$. Then $y(-t_1) = -y(t_1)$, so equal $y$ values need $y(t_1) = 0$, giving $t_1 = \pm\sqrt3$. The curve crosses itself at $(4, 0)$, and between $t = -\sqrt3$ and $t = \sqrt3$ it makes a closed loop. The stretch problem finds the area of that loop.

Pause and predict: how many points does the line $x = 4$ share with the curve $x = t^2 + 1$, $y = t^3 - 3t$? ($t^2 = 3$, so $t = \pm\sqrt3$, both giving $(4, 0)$. One point, but the curve passes through it twice, in two different directions. That is what a crossing point looks like in parametric form.)

# Parametric differentiation
This is the most important calculus result in the topic, and the idea that most needs understanding rather than memorising. It is explained here three ways: by the chain rule, numerically by chords, and visually by a moving tangent.

**The result.** If $x = f(t)$ and $y = g(t)$ are differentiable and $\frac{dx}{dt} \ne 0$, then
$$\frac{dy}{dx} = \frac{dy/dt}{dx/dt}.$$

**Proof by the chain rule.** Near a point where $\frac{dx}{dt} \ne 0$, $x$ is strictly increasing or strictly decreasing in $t$, so each $x$ near that point comes from exactly one $t$ near it. So, locally, $t$ is a function of $x$, and therefore $y$ is a function of $x$ too: $y = g(t(x))$. By the chain rule,
$$\frac{dy}{dt} = \frac{dy}{dx} \times \frac{dx}{dt}.$$
Dividing by $\frac{dx}{dt}$, which is non-zero, gives the result. The condition $\frac{dx}{dt} \ne 0$ is not a technicality: it is exactly what makes $y$ a function of $x$ near the point. (Students who know inverse functions can also write $\frac{dt}{dx} = 1 \big/ \frac{dx}{dt}$, and then $\frac{dy}{dx} = \frac{dy}{dt} \times \frac{dt}{dx}$.)

**The same idea numerically.** Over a short time $\Delta t$, the point moves $\Delta x$ across and $\Delta y$ up. The gradient of the chord is
$$\frac{\Delta y}{\Delta x} = \frac{\Delta y / \Delta t}{\Delta x / \Delta t},$$
which is just algebra: divide top and bottom by $\Delta t$. As $\Delta t \to 0$, the top tends to $\frac{dy}{dt}$ and the bottom to $\frac{dx}{dt}$, and the chord tends to the tangent. So the gradient of the curve is the ratio of the vertical speed to the horizontal speed. That is a physical statement you can check against intuition: a ball moving across at 20 m/s and up at 15 m/s is travelling in the direction with gradient $\frac{15}{20} = 0.75$.

Try it with $x = t^2$, $y = t^3$ at $t = 2$, the point $(4, 8)$. The formula gives $\frac{dy}{dx} = \frac{3t^2}{2t} = \frac{3t}{2} = 3$. Now the chords from $t = 2$ to $t = 2 + h$: their gradients are $\frac{(2 + h)^3 - 8}{(2 + h)^2 - 4}$, which is $3.8$ for $h = 1$, about $3.389$ for $h = 0.5$, about $3.076$ for $h = 0.1$ and about $3.0075$ for $h = 0.01$, closing in on 3.

::: viz plot x=0:8 y=0:24 | The curve $x = t^2$, $y = t^3$ for $t \ge 0$, which is $y = x^{3/2}$, with the chord from the point where $t = 2$, that is $(4, 8)$, to the point where $t = 2 + h$, and the tangent of gradient 3 at $(4, 8)$. Drag h down towards 0 and watch the chord swing onto the tangent. Read the chord gradient from the formula $\frac{(2+h)^3 - 8}{(2+h)^2 - 4}$: it is 3.8 at $h = 1$ and gets closer and closer to $\frac{dy/dt}{dx/dt} = 3$.
y = x^1.5
y = 8 + ((2 + h)^3 - 8)/((2 + h)^2 - 4)*(x - 4)
y = 8 + 3*(x - 4)
param h = 1 [0.01, 2]
:::

**Using the result.** The gradient comes out as a function of $t$, not of $x$. That is fine: to find the gradient at a particular point, find its parameter value first, then substitute.

*Tangents and normals.* At the point with parameter $t_0$, find the point $(x(t_0), y(t_0))$ and the gradient $m = \frac{dy}{dx}\big|_{t = t_0}$. The tangent is $y - y_0 = m(x - x_0)$ and the normal is $y - y_0 = -\frac{1}{m}(x - x_0)$. For $x = t^2$, $y = 2t$, the gradient is $\frac{2}{2t} = \frac1t$, so the tangent at the point with parameter $t$ is
$$y - 2t = \frac1t(x - t^2) \quad\Longrightarrow\quad y = \frac{x}{t} + t.$$
At $t = 1$ it is $y = x + 1$, matching the repeated-root tangent found in the previous section by a completely different route. Two methods, one answer: a good sign.

::: viz plot x=-1:10 y=-6:6 | The parabola $x = t^2$, $y = 2t$ (drawn as its two halves $y = \pm 2\sqrt{x}$) with its tangent $y = \frac{x}{t} + t$ at the point with parameter $t$. Drag t and watch the line roll along the curve, touching it at $(t^2, 2t)$. At $t = 1$ it is $y = x + 1$, touching at $(1, 2)$. Now drag t towards 0: the gradient $\frac{1}{t}$ grows without bound and the line tends to the vertical tangent at the origin, the one place where $\frac{dx}{dt} = 0$ and the formula breaks down.
y = 2*sqrt(x)
y = -2*sqrt(x)
y = x/t + t
param t = 1 [-3, 3]
:::

*Stationary points.* The tangent is horizontal where $\frac{dy}{dx} = 0$, which means $\frac{dy}{dt} = 0$ **with** $\frac{dx}{dt} \ne 0$. For $x = t^2 + 1$, $y = t^3 - 3t$: $\frac{dy}{dt} = 3t^2 - 3 = 0$ at $t = \pm 1$, where $\frac{dx}{dt} = 2t = \pm 2 \ne 0$. The stationary points are $(2, -2)$ at $t = 1$ and $(2, 2)$ at $t = -1$.

*Vertical tangents.* The tangent is vertical where $\frac{dx}{dt} = 0$ **with** $\frac{dy}{dt} \ne 0$: the point momentarily moves straight up or down. For the same curve, $\frac{dx}{dt} = 2t = 0$ at $t = 0$, where $\frac{dy}{dt} = -3 \ne 0$, so there is a vertical tangent at $(1, 0)$. That is the leftmost point of the curve, as you would expect since $x = t^2 + 1 \ge 1$.

*When both are zero.* If $\frac{dx}{dt}$ and $\frac{dy}{dt}$ are both zero at the same $t$, the point has stopped, and the formula gives $\frac00$, which tells you nothing. The curve may have a cusp there: $x = t^2$, $y = t^3$ has one at the origin. (This is the curve $y^2 = x^3$, which comes to a sharp point.) A level questions avoid this case, but you should recognise it rather than write nonsense.

**Gradient in terms of $x$?** Usually leave $\frac{dy}{dx}$ in terms of $t$. If a question asks for it in terms of $x$, convert using the parametric equations; for $x = t^2$, $y = 2t$ with $t > 0$, $\frac{dy}{dx} = \frac1t = \frac{1}{\sqrt x}$, which agrees with differentiating $y = 2\sqrt x$ directly.

**Only the first derivative.** All three specifications say parametric differentiation is for the first derivative only. The second derivative is **not** $\frac{d^2y/dt^2}{d^2x/dt^2}$, a tempting but wrong guess; the correct formula is $\frac{d}{dt}\left(\frac{dy}{dx}\right) \Big/ \frac{dx}{dt}$, which appears in Further Mathematics.

Pause and predict: for $x = 2\cos t$, $y = 3\sin t$, what is the gradient at $t = \frac{\pi}{4}$? ($\frac{dy}{dx} = \frac{3\cos t}{-2\sin t} = -\frac32\cot t$, which is $-\frac32$ at $t = \frac\pi4$. The normal there has gradient $\frac23$.)

# Areas under parametric curves
The area between a curve and the $x$-axis is $\int y \, dx$. When the curve is parametric, change the variable of integration from $x$ to $t$: this is integration by substitution, with the substitution already supplied by the parametric equations.

::: viz steps | Deriving the area formula for a parametric curve. Before each step, predict what the substitution does to the three parts of the integral: the integrand, the $dx$, and the limits.
**Start from the Cartesian area.** The area between the curve, the $x$-axis and the lines $x = a$ and $x = b$ (with the curve above the axis) is
$$A = \int_{a}^{b} y \, dx.$$
--- step
**Replace $dx$.** The curve is $x = x(t)$, $y = y(t)$. By the substitution rule, $dx = \frac{dx}{dt}\,dt$, so
$$A = \int y(t)\,\frac{dx}{dt}\,dt.$$
--- step
**Replace the limits.** The new limits are the values of $t$ at the ends: $t_1$ where $x(t_1) = a$ and $t_2$ where $x(t_2) = b$. So
$$A = \int_{t_1}^{t_2} y(t)\,\frac{dx}{dt}\,dt.$$
The $t$ limits go in the order that matches $x$ running from $a$ to $b$, which is not always smallest first.
--- step
**Check with a known area.** For $x = t^2$, $y = 2t$ from $x = 0$ to $x = 4$, $t$ runs from 0 to 2:
$$\int_0^2 2t \cdot 2t \, dt = \left[\tfrac43 t^3\right]_0^2 = \tfrac{32}{3}.$$
The Cartesian route gives $\int_0^4 2\sqrt x\,dx = \left[\tfrac43 x^{3/2}\right]_0^4 = \tfrac{32}{3}$ too.
:::

**The formula.**
$$\int_a^b y\,dx = \int_{t_1}^{t_2} y\,\frac{dx}{dt}\,dt, \qquad \text{where } x(t_1) = a,\; x(t_2) = b.$$
The proof is the substitution rule, which you proved in the integration lessons. For it to give an area you need the curve above the axis ($y \ge 0$) and $x$ to move steadily in one direction between $t_1$ and $t_2$ (so the substitution is one-to-one).

**The sign and the order of the limits.** If $x$ *decreases* as $t$ increases, then $x = a$ (the left end) corresponds to the *larger* value of $t$. Write the limits in the order that matches $x$ from left to right, even if that means the top limit is smaller than the bottom one. If you instead put the smaller $t$ at the bottom out of habit, the answer comes out negative, and you take its magnitude, saying why.

The ellipse shows this. For $x = p\cos t$, $y = q\sin t$, the upper half is traced for $0 \le t \le \pi$, but as $t$ goes from 0 to $\pi$, $x$ goes from $p$ down to $-p$, from right to left. So
$$\int_{x=-p}^{x=p} y\,dx = \int_{t=\pi}^{t=0} q\sin t \,(-p\sin t)\,dt = pq\int_0^\pi \sin^2 t\,dt = pq \cdot \frac{\pi}{2},$$
using $\sin^2 t = \frac12(1 - \cos 2t)$. The whole ellipse has twice this, $\pi pq$. With $p = q = r$ you get $\pi r^2$, the area of a circle: a proof you can be proud of. Had you written $\int_0^\pi$, you would have got $-\frac{\pi pq}{2}$; the minus sign is the integral telling you that $x$ was running backwards.

**Method for an exam area question.**

1. Find the $t$ values at the ends of the region (from the given $x$ values, or from where $y = 0$).
2. Write $A = \int y \frac{dx}{dt}\,dt$ with those limits, simplifying the integrand fully. Questions often say "show that the area is given by $\int \ldots dt$": every step of the simplification must be written.
3. Integrate, usually with an identity, a substitution or parts.
4. Check the sign and the size: does the answer roughly match the area of a rectangle or triangle you can see?

**Areas between a curve and a line.** Find the area under the curve and add or subtract the area of a triangle or trapezium, exactly as in Cartesian work.

**Volumes.** Volumes of revolution are not in A level Mathematics. In Further Mathematics the same substitution gives $V = \pi\int y^2 \frac{dx}{dt}\,dt$.

Pause and predict: what is the area under $x = t^3$, $y = t^2$ between $t = 0$ and $t = 2$? ($\int_0^2 t^2 \cdot 3t^2\,dt = \frac35 t^5\Big|_0^2 = \frac{96}{5} = 19.2$. Here $x$ runs from 0 to 8, and $y$ reaches 4, so the answer must be less than the rectangle $8 \times 4 = 32$: it is.)

# Parametric equations in modelling
All three boards require you to use parametric equations to model real situations. The parameter is nearly always time, and the questions test whether you can interpret what the equations say.

**Projectiles.** A ball is hit from ground level with horizontal velocity 20 m/s and vertical velocity 15 m/s (speed 25 m/s). Ignoring air resistance and taking $g = 9.8$ m/s², its position after $t$ seconds is
$$x = 20t, \qquad y = 15t - 4.9t^2.$$
The horizontal motion has constant velocity and the vertical motion has constant acceleration $-9.8$, which is why each coordinate is so simple.

- *When does it land?* $y = 0$ gives $t(15 - 4.9t) = 0$, so $t = 0$ (the start) or $t = \frac{15}{4.9} \approx 3.06$ s.
- *How far?* $x = 20 \times \frac{15}{4.9} \approx 61.2$ m.
- *How high?* $\frac{dy}{dt} = 15 - 9.8t = 0$ at $t = \frac{15}{9.8} \approx 1.53$ s, giving $y \approx 11.5$ m. Here $\frac{dy}{dt} = 0$ and $\frac{dx}{dt} = 20 \ne 0$, so this is a stationary point of the path.
- *What shape is the path?* $t = \frac{x}{20}$, so $y = \frac{15x}{20} - \frac{4.9x^2}{400} = 0.75x - 0.01225x^2$, a parabola. That is why projectile paths are parabolic.
- *In which direction is it moving?* $\frac{dy}{dx} = \frac{15 - 9.8t}{20}$. At the start it is $0.75$, so the ball leaves at angle $\arctan 0.75 \approx 36.9°$; at the top it is 0.

::: viz plot x=0:70 y=0:35 | The path of a projectile launched from the origin with speed v m/s at angle a radians to the horizontal, $y = x\tan a - \frac{9.8x^2}{2v^2\cos^2 a}$, which comes from eliminating $t$ from $x = vt\cos a$, $y = vt\sin a - 4.9t^2$. The starting values are the ball in the text: $v = 25$ and $a \approx 0.6435$ (so $\tan a = 0.75$), landing about 61.2 m away. Change a to about 0.785 (that is $45°$) and notice the range grows to $\frac{v^2}{9.8} \approx 63.8$ m, the largest possible for this speed. Then try angles either side of 0.785 that add to about 1.571 and notice they land at the same place.
y = x*tan(a) - 9.8*x^2/(2*v^2*cos(a)^2)
param v = 25 [5, 30]
param a = 0.6435 [0.1, 1.5]
:::

**Circular motion.** A big wheel has radius 20 m, its centre is 22 m above the ground, and it turns once every 30 minutes. A passenger boards at the lowest point at $t = 0$. Taking the origin on the ground below the centre, a suitable model is
$$x = 20\sin\left(\frac{\pi t}{15}\right), \qquad y = 22 - 20\cos\left(\frac{\pi t}{15}\right), \qquad t \text{ in minutes}.$$
Check the details: at $t = 0$ the passenger is at $(0, 2)$, the lowest point, 2 m above the ground; the angle $\frac{\pi t}{15}$ reaches $2\pi$ when $t = 30$, so one revolution takes 30 minutes; and $x^2 + (y - 22)^2 = 400$, the right circle. The height is 12 m at $t = 5$ (because $\cos\frac\pi3 = \frac12$) and first reaches 32 m when $\cos\left(\frac{\pi t}{15}\right) = -\frac12$, that is $\frac{\pi t}{15} = \frac{2\pi}{3}$ and $t = 10$ minutes. Building a model like this is a common exam request: match the radius, the centre, the period and the starting point, one constant at a time.

**Interpreting a model.** Typical part questions:

- *What does a constant represent?* In $y = 15t - 4.9t^2$, the 15 is the initial vertical velocity and the 4.9 is half of $g$.
- *What is a sensible domain for $t$?* From the start of the motion to when it stops making sense: here $0 \le t \le \frac{15}{4.9}$, because after landing the ball does not continue underground.
- *Criticise the model.* A projectile model ignores air resistance, spin and the size of the ball; a wheel model assumes constant speed. Say how a refinement would change the answer: air resistance would reduce both the range and the maximum height.

**Related rates.** OCR's guidance mentions contexts "such as related rates of change". If $x$ and $y$ both depend on $t$, then $\frac{dy}{dt} = \frac{dy}{dx} \cdot \frac{dx}{dt}$ is the same chain rule, read the other way: knowing how fast $x$ changes and the gradient of the path tells you how fast $y$ changes.

Pause and predict: in the wheel model, what is the passenger's height at $t = 25$ minutes? ($\frac{\pi \times 25}{15} = \frac{5\pi}{3}$ and $\cos\frac{5\pi}{3} = \frac12$, so $y = 22 - 10 = 12$ m. The same height as at $t = 5$, by symmetry: the passenger is on the way down.)

# How parametric equations are examined
Questions are usually multi-part and build on each other. Here is the method for each type.

**"Find a Cartesian equation of the curve."** Choose the method by the form: linear in $t$, make $t$ the subject; trigonometric, isolate the trig functions and use an identity; exponential or reciprocal, look for a combination. Simplify to the form the question asks for, such as $y = f(x)$ or $y^2 = \ldots$.

**"... and state the domain of $f$" or "state the range of $f$".** Work out the set of $x$ values (for the domain) or $y$ values (for the range) produced by the allowed $t$. Use inequalities, not just endpoints, and say whether each end is included.

**"Show that the point $P$ lies on $C$" or "find the value of $t$ at $P$".** Solve one equation for $t$ and check that the same $t$ satisfies the other. Write the check down; it is usually a mark.

**"Find the equation of the tangent (or normal) at the point where $t = t_0$."** Find $\frac{dx}{dt}$ and $\frac{dy}{dt}$ (M1 for both attempted), divide (M1), substitute $t_0$ to get the gradient (A1), find the point, and use $y - y_1 = m(x - x_1)$ (M1), giving the answer in the form requested (A1). If the point is given as coordinates instead of $t$, find $t$ first.

**"The normal meets the curve again at $Q$. Find $Q$."** Substitute the parametric equations into the equation of the normal. You get an equation in $t$ that you **already know one root of** (the original point), so factorise it out. This is a favourite, and knowing the root in advance makes the algebra quick and self-checking.

**"Find the coordinates of the stationary points" or "points where the tangent is parallel to the $y$-axis".** Set $\frac{dy}{dt} = 0$ (horizontal) or $\frac{dx}{dt} = 0$ (vertical), and check the other derivative is non-zero.

**"Show that the area of $R$ is given by $\int_{\alpha}^{\beta} \ldots dt$."** Write $\int y\frac{dx}{dt}dt$, find the limits by solving for $t$ at the boundaries, and simplify the integrand with identities until it matches. Every step must be visible because the answer is given.

**Modelling.** Read the context carefully, interpret constants, give units, choose a sensible domain, and make one specific criticism of the model with its effect.

Pause and predict: a question gives the point $(5, 2)$ on $x = t^2 + 1$, $y = t^3 - 3t$ and asks for the tangent there. What is $t$? ($t^2 + 1 = 5$ gives $t = \pm 2$. Then $y(2) = 2$ and $y(-2) = -2$, so $t = 2$. Always check with the second equation.)

# Worked examples
::: example d1 | Cartesian equation, domain and range
The curve $C$ has parametric equations $x = 3t - 1$, $y = t^2 + 2$, for $-1 \le t \le 2$.

(a) Find a Cartesian equation of $C$ in the form $y = f(x)$.

(b) State the domain and the range of $f$.
--- solution
(a) From $x = 3t - 1$, $t = \dfrac{x + 1}{3}$. Substituting:
$$y = \left(\frac{x + 1}{3}\right)^2 + 2 = \frac{(x + 1)^2}{9} + 2.$$
This can be expanded to $y = \frac19x^2 + \frac29x + \frac{19}{9}$, but the factorised form is clearer and fully acceptable.

(b) **Domain.** $x = 3t - 1$ is increasing in $t$, so for $-1 \le t \le 2$, $x$ runs from $3(-1) - 1 = -4$ to $3(2) - 1 = 5$. The domain is $-4 \le x \le 5$.

**Range.** $y = t^2 + 2$ on $-1 \le t \le 2$: the minimum is at $t = 0$, giving $y = 2$, and the maximum is at the end further from 0, $t = 2$, giving $y = 6$. (At $t = -1$, $y = 3$, which is neither.) The range is $2 \le y \le 6$.

*Mark scheme notes:* M1 for a valid elimination, A1 for the equation; B1 for each of domain and range. The common error is the range $3 \le y \le 6$, from substituting only the endpoints.
:::

::: example d2 | Eliminating with a double angle identity
The curve $C$ has parametric equations $x = 2\sin t$, $y = \cos 2t$, for $-\frac{\pi}{2} \le t \le \frac{\pi}{2}$.

(a) Show that a Cartesian equation of $C$ is $y = 1 - \frac{x^2}{2}$.

(b) State the domain and range of this function, and sketch $C$.
--- solution
(a) Using the identity $\cos 2t = 1 - 2\sin^2 t$:
$$y = 1 - 2\sin^2 t.$$
From $x = 2\sin t$, $\sin t = \frac{x}{2}$, so $\sin^2 t = \frac{x^2}{4}$ and
$$y = 1 - 2 \cdot \frac{x^2}{4} = 1 - \frac{x^2}{2}. \quad\text{as required}$$

(b) For $-\frac\pi2 \le t \le \frac\pi2$, $\sin t$ takes every value from $-1$ to $1$, so $x = 2\sin t$ takes every value from $-2$ to $2$. Domain: $-2 \le x \le 2$.

On that domain $y = 1 - \frac{x^2}{2}$ is largest at $x = 0$ ($y = 1$) and smallest at $x = \pm2$ ($y = 1 - 2 = -1$). Range: $-1 \le y \le 1$. (Check from the parametric form: $2t$ runs over $[-\pi, \pi]$, so $\cos 2t$ takes every value in $[-1, 1]$. Agreed.)

The sketch is the arch of the parabola $y = 1 - \frac{x^2}{2}$ from $(-2, -1)$ up to $(0, 1)$ and down to $(2, -1)$, with **solid endpoints** and **nothing beyond them**. Drawing the whole parabola loses the mark.

*Choice of identity:* there are three forms of $\cos 2t$. The one with $\sin^2 t$ is chosen because $x$ is given in terms of $\sin t$.
:::

::: example d2 | Tangent, normal and special points
The curve $C$ has parametric equations $x = t^2 + 1$, $y = t^3 - 3t$, $t \in \mathbb R$.

(a) Find an equation of the tangent and of the normal to $C$ at the point where $t = 2$, in the form $ax + by + c = 0$ with integer coefficients.

(b) Find the coordinates of the points where the tangent to $C$ is parallel to the $x$-axis, and of the point where it is parallel to the $y$-axis.
--- solution
(a) $\dfrac{dx}{dt} = 2t$, $\dfrac{dy}{dt} = 3t^2 - 3$, so
$$\frac{dy}{dx} = \frac{3t^2 - 3}{2t}.$$
At $t = 2$: the point is $(2^2 + 1,\ 8 - 6) = (5, 2)$ and the gradient is $\frac{12 - 3}{4} = \frac94$.

Tangent: $y - 2 = \frac94(x - 5)$, so $4y - 8 = 9x - 45$, giving
$$9x - 4y - 37 = 0.$$
Normal: gradient $-\frac49$, so $y - 2 = -\frac49(x - 5)$, $9y - 18 = -4x + 20$, giving
$$4x + 9y - 38 = 0.$$
Check: $(5, 2)$ satisfies both: $45 - 8 - 37 = 0$ and $20 + 18 - 38 = 0$.

(b) *Parallel to the $x$-axis:* $\frac{dy}{dt} = 3t^2 - 3 = 0$, so $t = \pm1$; there $\frac{dx}{dt} = \pm2 \ne 0$. Points: $t = 1$ gives $(2, -2)$; $t = -1$ gives $(2, 2)$.

*Parallel to the $y$-axis:* $\frac{dx}{dt} = 2t = 0$, so $t = 0$; there $\frac{dy}{dt} = -3 \ne 0$. Point: $(1, 0)$.

*Mark scheme notes:* M1 for $\frac{dy/dt}{dx/dt}$ with both derivatives attempted, A1 for the gradient $\frac94$, M1 for a straight line through $(5, 2)$ with their gradient, A1 for each equation. In (b), stating the checks that the other derivative is non-zero is good practice and occasionally required.
:::

::: example d3 | The normal meets the curve again
The curve $C$ has parametric equations $x = t^2$, $y = 2t$. The point $P$ on $C$ has parameter $t = 2$. The normal to $C$ at $P$ meets $C$ again at $Q$. Find the coordinates of $Q$.
--- solution
$P = (4, 4)$. $\dfrac{dy}{dx} = \dfrac{2}{2t} = \dfrac1t$, so at $P$ the tangent gradient is $\frac12$ and the normal gradient is $-2$.

Normal: $y - 4 = -2(x - 4)$, that is $y = -2x + 12$.

Substitute the parametric equations into the normal:
$$2t = -2t^2 + 12 \quad\Longrightarrow\quad 2t^2 + 2t - 12 = 0 \quad\Longrightarrow\quad t^2 + t - 6 = 0.$$
We know $t = 2$ is a root (the normal passes through $P$), so $t - 2$ is a factor: $(t - 2)(t + 3) = 0$. The other root is $t = -3$, giving
$$Q = \left((-3)^2,\ 2(-3)\right) = (9, -6).$$
Check: $-2(9) + 12 = -6$. Correct.

*Why this method:* substituting the parametric equations into the line gives one equation in one unknown, $t$, and knowing a root in advance makes the factorisation immediate. Converting to the Cartesian $y^2 = 4x$ first also works but leads to a messier quadratic in $x$ or $y$.
:::

::: example d3 | Area under a parametric curve
The curve $C$ has parametric equations $x = t^2 + 1$, $y = 4t - t^2$, for $0 \le t \le 4$. The region $R$ is bounded by $C$ and the $x$-axis.

(a) Show that the area of $R$ is given by $\displaystyle\int_0^4 (8t^2 - 2t^3)\,dt$.

(b) Hence find the exact area of $R$.
--- solution
(a) $C$ meets the $x$-axis where $y = 4t - t^2 = t(4 - t) = 0$, so $t = 0$ (the point $(1, 0)$) and $t = 4$ (the point $(17, 0)$). For $0 < t < 4$, $y > 0$, so the curve is above the axis, and $x = t^2 + 1$ increases steadily from 1 to 17, so $t$ from 0 to 4 matches $x$ from left to right.

$\frac{dx}{dt} = 2t$, so
$$\text{Area} = \int_{1}^{17} y\,dx = \int_0^4 (4t - t^2)(2t)\,dt = \int_0^4 (8t^2 - 2t^3)\,dt. \quad\text{as required}$$

(b)
$$\int_0^4 (8t^2 - 2t^3)\,dt = \left[\frac{8t^3}{3} - \frac{t^4}{2}\right]_0^4 = \frac{512}{3} - 128 = \frac{128}{3}.$$
The area of $R$ is $\frac{128}{3} \approx 42.7$ square units.

*Sense check:* the region is 16 units wide; the greatest height is $y = 4$ at $t = 2$. A rectangle 16 by 4 has area 64, and the region fills about two thirds of it, as a parabola-shaped arch would. Plausible.

*Mark scheme notes:* B1 for the limits 0 and 4 with a reason, M1 for $\int y\frac{dx}{dt}\,dt$, A1 for the given integrand with no errors; M1 for integrating, A1 for $\frac{128}{3}$.
:::

::: stretch | The area of the loop
The curve $C$ has parametric equations $x = t^2 + 1$, $y = t^3 - 3t$ (the curve of the third worked example).

(a) Show that $C$ crosses itself at the point $(4, 0)$, and that the part of $C$ for $-\sqrt3 \le t \le \sqrt3$ is a closed loop.

(b) Find the exact area enclosed by the loop.

(c) Show that a Cartesian equation of $C$ is $y^2 = (x - 1)(x - 4)^2$, and use it to check your answer to (b).
--- solution
(a) $x(t) = x(-t)$ and $y(-t) = -y(t)$. At $t = \pm\sqrt3$, $y = t(t^2 - 3) = 0$ and $x = 4$, so two different parameter values give the point $(4, 0)$: the curve passes through it twice, so it crosses itself there. As $t$ runs from $-\sqrt3$ to $\sqrt3$ the point starts and finishes at $(4, 0)$, so that part of the curve is closed: a loop.

(b) For $-\sqrt3 < t < 0$, $y = t(t^2 - 3) > 0$ (both factors negative), so this part is the **upper** branch, and $x = t^2 + 1$ runs from 4 down to 1. For $0 < t < \sqrt3$, $y < 0$: the **lower** branch, the mirror image of the upper one in the $x$-axis, since $y(-t) = -y(t)$.

So the loop's area is twice the area under the upper branch. Under the upper branch, $x$ goes from 1 to 4 as $t$ goes from 0 to $-\sqrt3$ (note the order):
$$\int_{x=1}^{x=4} y\,dx = \int_{t=0}^{t=-\sqrt3} (t^3 - 3t)(2t)\,dt = \left[\frac{2t^5}{5} - 2t^3\right]_0^{-\sqrt3}.$$
With $(-\sqrt3)^5 = -9\sqrt3$ and $(-\sqrt3)^3 = -3\sqrt3$, this is $-\frac{18\sqrt3}{5} + 6\sqrt3 = \frac{12\sqrt3}{5}$.

The area of the loop is $2 \times \frac{12\sqrt3}{5} = \dfrac{24\sqrt3}{5} \approx 8.31$.

(c) $t^2 = x - 1$, and $y^2 = t^2(t^2 - 3)^2 = (x - 1)(x - 1 - 3)^2 = (x - 1)(x - 4)^2$.

So the upper branch is $y = \sqrt{x - 1}\,(4 - x)$ for $1 \le x \le 4$, and the loop's area is
$$2\int_1^4 \sqrt{x - 1}\,(4 - x)\,dx.$$
Put $u = x - 1$: $2\int_0^3 u^{1/2}(3 - u)\,du = 2\left[2u^{3/2} - \tfrac25u^{5/2}\right]_0^3 = 2\left(6\sqrt3 - \tfrac{18\sqrt3}{5}\right) = \frac{24\sqrt3}{5}.$ The two methods agree.

*The lesson of the stretch:* the parametric route needed no square roots at all; the Cartesian route needed you to see that the curve was symmetric and to choose the right branch. Parametric integration is often the cleaner tool, provided you handle the direction of $x$ carefully.
:::

# Common mistakes
- **Forgetting the restriction on the curve.** $x = t^2$, $y = t^4$ is not the whole of $y = x^2$; it is only $x \ge 0$. State domains and ranges from the parametric equations, not from the Cartesian one.
- **Finding the range from the endpoints only.** For $y = t^2 + 2$ on $-1 \le t \le 2$, the minimum is at $t = 0$, inside the interval. Sketch $y$ against $t$.
- **Checking only one coordinate.** To find the parameter of a point, solve one equation and **check the other**. $t^2 = 4$ gives $t = \pm 2$, and usually only one is right.
- **Writing $t = \arcsin(\ldots)$ to eliminate a trig parameter.** It works only on part of the curve and makes the algebra messy. Use an identity.
- **Dividing the wrong way.** $\frac{dy}{dx} = \frac{dy/dt}{dx/dt}$, with $y$ on top. A quick check: for $x = t$, the formula must reduce to $\frac{dy}{dt}$.
- **Ignoring $\frac{dx}{dt} = 0$.** Where $\frac{dx}{dt} = 0$ and $\frac{dy}{dt} \ne 0$ the tangent is vertical, not "undefined so ignore it".
- **Setting the parameters equal for two different curves.** Two curves meet where their *points* coincide, usually at different parameter values. Only colliding *particles* need the same $t$.
- **Forgetting $\frac{dx}{dt}$ in the area integral.** $\int y\,dt$ is not the area; $\int y\frac{dx}{dt}\,dt$ is.
- **Using $x$ limits in a $t$ integral.** Convert the limits to values of $t$.
- **A negative area.** If $x$ decreases as $t$ increases, the limits must be swapped, or the magnitude taken with a reason.
- **Guessing the second derivative as $\frac{d^2y/dt^2}{d^2x/dt^2}$.** It is wrong, and it is not required anyway.

# Exam technique
- **Write down $\frac{dx}{dt}$ and $\frac{dy}{dt}$ separately** before dividing. Each is a method mark, and a slip is easy to find.
- **Find $t$ first** whenever a point is given in coordinates. Show the check in the other equation.
- **Keep $t$ in your gradient** until the last moment: $\frac{dy}{dx} = \frac{3t^2 - 3}{2t}$ is a complete answer to "find $\frac{dy}{dx}$ in terms of $t$".
- **Factorise out the known root** when a line through a known point of the curve meets it again.
- **In "show that" area questions**, write the integral in $x$, then the substitution, then the new limits, then the simplified integrand. The given answer gives no marks by itself.
- **Use identities from the formula booklet** (double angle formulae are there for all three boards), but know $\sin^2 + \cos^2 = 1$ and $1 + \tan^2 = \sec^2$ without looking.
- **Sketches of parametric curves**: mark the endpoints for a restricted parameter, intercepts, and the direction of increasing $t$ if asked. Do not draw beyond the curve's domain.
- **Exact answers**: give surds and $\pi$ unless told otherwise; then a decimal for a sense check.

# Board notes
- **AQA 7357.** C3: parametric equations and conversion between Cartesian and parametric forms. C4: parametric equations in modelling in a variety of contexts. G5: differentiate relations defined parametrically, first derivative only. AQA's integration statements (H) do not mention parametric curves explicitly, so parametric area questions are less common on AQA papers than on the others, but the method is a substitution, which is examinable, so learn it.
- **Edexcel 9MA0.** Topic 3.3 (parametric equations and conversion) and 3.4 (modelling), 7.5 (parametric differentiation, first derivative only). Edexcel papers regularly set "show that the area of $R$ is given by $\int \ldots\,dt$" questions on parametric curves, often with trigonometric parameters and double angle identities.
- **OCR H240.** 1.03g (parametric equations, including sketching simple parametric curves), 1.03h (modelling, including related rates of change), 1.07s (parametric differentiation to find gradients, tangents and normals, first derivative only), and 1.08f, whose guidance says that areas include **curves defined parametrically**.
- **All boards.** This is full A level content, not in the AS. None of the formula booklets give $\frac{dy}{dx} = \frac{dy/dt}{dx/dt}$ or the area formula: you must know them. Second derivatives, arc length and volumes with parametric curves belong to Further Mathematics.

# Connections
- **Circles** (previous lesson): $x = a + r\cos t$, $y = b + r\sin t$ is the parametric circle; the tangent-radius property can be checked by parametric differentiation.
- **Trigonometric identities**: nearly every trigonometric elimination is an identity in action, and the double angle formulae appear constantly.
- **Differentiation**: the parametric gradient formula is the chain rule; implicit differentiation is the other way to differentiate curves that are not functions.
- **Integration by substitution**: the area formula is substitution with the substitution given to you.
- **Vectors**: the line $\mathbf r = \mathbf a + t\mathbf d$ is a parametric line, and in mechanics $\mathbf r(t)$ gives position, with $\dot{\mathbf r}$ the velocity, whose components are $\frac{dx}{dt}$ and $\frac{dy}{dt}$.
- **Projectiles** (mechanics): $x = ut\cos\alpha$, $y = ut\sin\alpha - \frac12gt^2$ is exactly the modelling of this lesson.
- **Further Mathematics**: polar curves, complex numbers ($e^{i\theta} = \cos\theta + i\sin\theta$ is the parametric unit circle), conics, arc length.
- **Computer science**: Bézier curves in graphics and fonts, and animation, are parametric curves; plotting $(x(t), y(t))$ in a loop is how any program draws a curve that is not a function.

# Summary
- Parametric equations $x = f(t)$, $y = g(t)$ describe a curve as a moving point. The allowed values of $t$ are part of the description.
- To get a Cartesian equation, eliminate $t$: make $t$ the subject, use an identity, or spot a combination. Then state the domain and range from the values $x$ and $y$ actually take.
- Standard forms: line $x = x_0 + pt$, $y = y_0 + qt$; circle $x = a + r\cos t$, $y = b + r\sin t$; ellipse $x = p\cos t$, $y = q\sin t$; parabola $x = at^2$, $y = 2at$; hyperbola $x = ct$, $y = \frac ct$.
- To intersect with a line or axis, substitute and solve for $t$. Different parameter values giving the same point mean a self-intersection.
- $\dfrac{dy}{dx} = \dfrac{dy/dt}{dx/dt}$ (chain rule), valid where $\frac{dx}{dt} \ne 0$. Horizontal tangent: $\frac{dy}{dt} = 0$; vertical tangent: $\frac{dx}{dt} = 0$.
- Area: $\displaystyle\int y\,dx = \int y\frac{dx}{dt}\,dt$ with $t$ limits matching $x$ from left to right.
- In modelling, $t$ is usually time: interpret constants, choose a sensible domain, criticise the model.

# Sources
- AQA, A-level Mathematics 7357 specification, subject content C3, C4 and G5 (filestore.aqa.org.uk/resources/mathematics/specifications/AQA-7357-SP-2017.PDF).
- OCR, A Level Mathematics A H240 specification, section 2f, statements 1.03g, 1.03h, 1.07s and 1.08f.
- Pearson Edexcel, A level Mathematics 9MA0 specification, Topics 3 (coordinate geometry, 3.3 and 3.4), 7 (differentiation, 7.5) and 8 (integration).
- TLMaths A-level Maths (catalogue entry `tlmaths`), Year 2 Pure section on parametric equations, for short videos on each sub-skill.
- ExamSolutions A-level Maths (`examsolutions`), parametric equations and parametric differentiation worked solutions.
- A Level Maths revision, parametric equations topic summary (alevelmathsrevision.com/topic-summary/parametric-equations/), from the `alevelmathsrevision` lesson library.
- Physics and Maths Tutor A-level past papers by board (`pmt-alevel`), for exam questions on parametric curves, especially Edexcel Paper 1 and Paper 2 area questions.
- Underground Mathematics (`underground`), for rich problems on curves and parameters.

# Retrieval
Q: What is a parameter?
A: A third variable that both coordinates depend on: $x = f(t)$, $y = g(t)$, so each value of $t$ gives one point of the curve.

Q: Which part of $y = x^2$ do $x = t^2$, $y = t^4$ give?
A: Only the right half, $x \ge 0$, because $x = t^2$ cannot be negative.

Q: How do you eliminate $t$ from $x = a\cos t$, $y = b\sin t$?
A: $\cos t = \frac xa$, $\sin t = \frac yb$, then $\sin^2 t + \cos^2 t = 1$ gives $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$.

Q: Standard parametric equations of the circle with centre $(a, b)$ and radius $r$?
A: $x = a + r\cos t$, $y = b + r\sin t$, $0 \le t < 2\pi$.

Q: Standard parametrisations of $y^2 = 4ax$ and $xy = c^2$?
A: $(at^2, 2at)$ and $\left(ct, \frac ct\right)$, $t \ne 0$.

Q: The parametric gradient formula, and why it is true?
A: $\frac{dy}{dx} = \frac{dy/dt}{dx/dt}$, from the chain rule $\frac{dy}{dt} = \frac{dy}{dx}\frac{dx}{dt}$, valid where $\frac{dx}{dt} \ne 0$.

Q: Where is the tangent vertical on a parametric curve?
A: Where $\frac{dx}{dt} = 0$ and $\frac{dy}{dt} \ne 0$.

Q: Area under a parametric curve?
A: $\int y\frac{dx}{dt}\,dt$, with the limits the values of $t$ at the ends, in the order matching $x$ from left to right.

Q: How do you find a self-intersection?
A: Find two different parameter values $t_1 \ne t_2$ with $x(t_1) = x(t_2)$ and $y(t_1) = y(t_2)$.

Q: In Worked example 4, where does the normal to $x = t^2$, $y = 2t$ at $t = 2$ meet the curve again?
A: At $t = -3$, the point $(9, -6)$.

Q: How far does the ball $x = 20t$, $y = 15t - 4.9t^2$ travel before landing?
A: It lands at $t = \frac{15}{4.9} \approx 3.06$ s, so $x \approx 61.2$ m.

# Questions
::: q mcq d1 id=pe-01 sec=1 kind=detail
On all three boards, parametric equations belong to which part of the course, and how far does parametric differentiation go?
- [ ] AS content; first and second derivatives
- [x] Full A level (not AS); first derivative only
- [ ] Full A level; first and second derivatives
- [ ] Further Mathematics only; first derivative only
--- explanation
AQA (C3, C4, G5), Edexcel (3.3, 3.4, 7.5) and OCR (1.03g, 1.03h, 1.07s) all place parametric equations in the full A level, and all say parametric differentiation is "for first derivative only". Second derivatives of parametric curves are Further Mathematics. They are not AS content, and they are certainly in the single A level.
:::

::: q numeric d1 id=pe-02 sec=2 answer=9 tol=0
A curve has parametric equations $x = t^2 - 1$, $y = 3t$. The point $(8, k)$ lies on the curve with $t > 0$. Find $k$.
--- explanation
$t^2 - 1 = 8$ gives $t = \pm3$; the condition $t > 0$ gives $t = 3$, so $k = 3 \times 3 = 9$. Without the condition, $(8, -9)$ would also be on the curve.
:::

::: q mcq d2 id=pe-03 sec=2 kind=detail
The curve $C$ has parametric equations $x = \sin t$, $y = \sin^2 t$, for all real $t$. Which best describes $C$?
- [ ] The whole parabola $y = x^2$
- [ ] The half of $y = x^2$ with $x \ge 0$
- [x] The arc of $y = x^2$ with $-1 \le x \le 1$, traced back and forth
- [ ] The parabola $y = x^2$ for $0 \le x \le 1$ only
--- explanation
$y = (\sin t)^2 = x^2$, but $x = \sin t$ only takes values in $[-1, 1]$, and it takes all of them, including negative ones. As $t$ increases, $\sin t$ oscillates, so the point moves back and forth along the arc from $(-1, 1)$ to $(1, 1)$. The whole parabola needs unbounded $x$; the right half would need $x = t^2$ or similar; $0 \le x \le 1$ ignores negative values of $\sin t$.
:::

::: q mcq d1 id=pe-04 sec=3
The curve $C$ has parametric equations $x = t - 1$, $y = t^2 + 4t$. Which is a Cartesian equation of $C$?
- [ ] $y = x^2 + 4x$
- [ ] $y = x^2 + 2x - 3$
- [x] $y = x^2 + 6x + 5$
- [ ] $y = x^2 - 6x + 5$
--- explanation
$t = x + 1$, so $y = (x + 1)^2 + 4(x + 1) = x^2 + 2x + 1 + 4x + 4 = x^2 + 6x + 5$. Writing $y = x^2 + 4x$ substitutes $x$ for $t$ without converting; $x^2 + 2x - 3$ comes from using $t = x - 1$, rearranging the wrong way round; $x^2 - 6x + 5$ has the sign of the linear term wrong.
:::

::: q mcq d2 id=pe-05 sec=3
Which is a Cartesian equation of the curve $x = 3\cos t$, $y = 2\sin t$, $0 \le t < 2\pi$?
- [ ] $3x^2 + 2y^2 = 1$
- [x] $\dfrac{x^2}{9} + \dfrac{y^2}{4} = 1$
- [ ] $x^2 + y^2 = 13$
- [ ] $\dfrac{x^2}{3} + \dfrac{y^2}{2} = 1$
--- explanation
$\cos t = \frac x3$ and $\sin t = \frac y2$, so $\cos^2 t + \sin^2 t = 1$ gives $\frac{x^2}{9} + \frac{y^2}{4} = 1$, an ellipse through $(\pm3, 0)$ and $(0, \pm2)$. Dividing by 3 and 2 without squaring them gives $\frac{x^2}{3} + \frac{y^2}{2} = 1$; $x^2 + y^2 = 13$ wrongly adds $3^2$ and $2^2$; $3x^2 + 2y^2 = 1$ multiplies instead of dividing.
:::

::: q written d2 id=pe-06 sec=3 marks=4
The curve $C$ has parametric equations
$$x = \frac{1}{1 + t}, \qquad y = \frac{t}{1 + t}, \qquad t \ge 0.$$
(a) Show that $C$ is part of the straight line $x + y = 1$.

(b) State the set of values of $x$ for points on $C$, and describe $C$ precisely.
--- markscheme
- M1: adds the two equations (or makes $t$ the subject of one and substitutes into the other).
- A1: obtains $x + y = \frac{1 + t}{1 + t} = 1$ with no errors.
- B1: $0 < x \le 1$, with the strict inequality at 0 justified ($x \to 0$ as $t \to \infty$ but $x$ is never 0).
- B1: describes $C$ as the segment of $y = 1 - x$ from $(1, 0)$ (included, at $t = 0$) towards $(0, 1)$ (not included).
--- model
(a) $x + y = \dfrac{1}{1 + t} + \dfrac{t}{1 + t} = \dfrac{1 + t}{1 + t} = 1$, since $1 + t \ne 0$ for $t \ge 0$. So every point of $C$ lies on $x + y = 1$.

(b) For $t \ge 0$, $1 + t$ takes every value in $[1, \infty)$, so $x = \frac{1}{1 + t}$ takes every value in $(0, 1]$: $0 < x \le 1$. So $C$ is the part of the line $y = 1 - x$ with $0 < x \le 1$: the segment from $(1, 0)$, reached at $t = 0$, towards $(0, 1)$, which is approached as $t \to \infty$ but never reached.
--- explanation
Spotting that the sum cancels $t$ is faster than making $t$ the subject. The second mark in (b) is for the endpoint behaviour: one end included, one excluded.
:::

::: q mcq d2 id=pe-07 sec=3 kind=detail
The curve $C$ has parametric equations $x = e^t$, $y = e^{2t} + 1$, $t \in \mathbb R$. Which is the most complete description of $C$?
- [ ] $y = x^2 + 1$ for all real $x$
- [x] $y = x^2 + 1$ for $x > 0$
- [ ] $y = x^2 + 1$ for $x \ge 1$
- [ ] $y = 2x + 1$ for $x > 0$
--- explanation
$e^{2t} = (e^t)^2 = x^2$, so $y = x^2 + 1$, and $x = e^t$ takes every positive value but never 0 or a negative value. "All real $x$" forgets the restriction; "$x \ge 1$" would need $t \ge 0$; $y = 2x + 1$ treats $e^{2t}$ as $2e^t$.
:::

::: q numeric d2 id=pe-08 sec=3 answer=0.5 tol=0.001
The curve has parametric equations $x = 4\sin t$, $y = \cos 2t$. Find the value of $y$ at the point(s) of the curve where $x = 2$.
--- explanation
$\cos 2t = 1 - 2\sin^2 t$ and $\sin t = \frac x4$, so $y = 1 - \frac{x^2}{8}$. At $x = 2$, $y = 1 - \frac48 = 0.5$.
:::

::: q mcq d1 id=pe-09 sec=4 kind=detail
Which are parametric equations of the circle with centre $(2, -3)$ and radius 4?
- [ ] $x = 2 + 16\cos t$, $y = -3 + 16\sin t$
- [ ] $x = -2 + 4\cos t$, $y = 3 + 4\sin t$
- [x] $x = 2 + 4\cos t$, $y = -3 + 4\sin t$
- [ ] $x = 2 + 4\cos t$, $y = -3 + 4\cos t$
--- explanation
The standard form is $x = a + r\cos t$, $y = b + r\sin t$ with centre $(a, b)$ and radius $r$. The first option uses $r^2$; the second has the signs of the centre reversed (a habit carried over from $(x - a)^2$); the last uses $\cos t$ twice, which gives a straight line segment, $y - x = -5$.
:::

::: q mcq d2 id=pe-10 sec=4
Which of these does **not** trace the whole parabola $y = x^2$ as $t$ runs over all real numbers?
- [ ] $x = t$, $y = t^2$
- [ ] $x = -2t$, $y = 4t^2$
- [ ] $x = t^3$, $y = t^6$
- [x] $x = t^2$, $y = t^4$
--- explanation
$x = t^2$ is never negative, so it gives only the half with $x \ge 0$. The other three all satisfy $y = x^2$ and their $x$ takes every real value ($t$, $-2t$ and $t^3$ are all onto $\mathbb R$), so they trace the whole parabola, at different speeds or directions.
:::

::: q numeric d2 id=pe-11 sec=5 answer=10 tol=0
The line $y = x - 3$ meets the curve $x = t^2$, $y = 2t$ at two points. Find the sum of their $x$-coordinates.
--- explanation
Substitute: $2t = t^2 - 3$, so $t^2 - 2t - 3 = 0$ and $(t - 3)(t + 1) = 0$. Then $t = 3$ gives $(9, 6)$ and $t = -1$ gives $(1, -2)$. Sum of $x$-coordinates: $9 + 1 = 10$.
:::

::: q mcq d2 id=pe-12 sec=5
At how many distinct points does the curve $x = t^2 + 1$, $y = t^3 - 3t$ meet the $x$-axis?
- [ ] 0
- [ ] 1
- [x] 2
- [ ] 3
--- explanation
$y = t(t^2 - 3) = 0$ gives three parameter values, $t = 0$ and $t = \pm\sqrt3$. But $t = \sqrt3$ and $t = -\sqrt3$ both give $(4, 0)$, so there are only two distinct points, $(1, 0)$ and $(4, 0)$. Answering 3 counts parameter values instead of points; $(4, 0)$ is where the curve crosses itself.
:::

::: q numeric d1 id=pe-13 sec=6 answer=3 tol=0
A curve has parametric equations $x = t^2$, $y = t^3$. Find $\dfrac{dy}{dx}$ at the point where $t = 2$.
--- explanation
$\frac{dy}{dx} = \frac{3t^2}{2t} = \frac{3t}{2}$, which is 3 at $t = 2$. The chord gradients in the lesson's interactive graph close in on this value.
:::

::: q mcq d2 id=pe-14 sec=6 kind=detail
At which points of a parametric curve is the tangent parallel to the $y$-axis?
- [ ] Where $\frac{dy}{dt} = 0$ and $\frac{dx}{dt} \ne 0$
- [x] Where $\frac{dx}{dt} = 0$ and $\frac{dy}{dt} \ne 0$
- [ ] Where $\frac{dx}{dt} = \frac{dy}{dt} = 0$
- [ ] Where $\frac{dy}{dx} = 1$
--- explanation
A vertical tangent means the point is moving straight up or down at that instant: no horizontal motion, so $\frac{dx}{dt} = 0$, but some vertical motion, so $\frac{dy}{dt} \ne 0$. The first option describes a horizontal tangent (a stationary point). When both derivatives are zero the formula gives $\frac00$ and the curve may have a cusp. Gradient 1 is a line at $45°$.
:::

::: q written d3 id=pe-15 sec=6 marks=7
The curve $C$ has parametric equations $x = t^2 + 2t$, $y = t^3 - 12t$.

(a) Find $\dfrac{dy}{dx}$ in terms of $t$.

(b) Find the coordinates of the stationary points of $C$.

(c) Find an equation of the tangent to $C$ at the point where $t = 1$, in the form $ax + by + c = 0$ where $a$, $b$ and $c$ are integers.
--- markscheme
- M1: both $\frac{dx}{dt} = 2t + 2$ and $\frac{dy}{dt} = 3t^2 - 12$ attempted, and divided the right way up.
- A1: $\frac{dy}{dx} = \frac{3t^2 - 12}{2t + 2}$ (or equivalent).
- M1: sets $3t^2 - 12 = 0$ and solves, $t = \pm2$.
- A1: $(8, -16)$ and $(0, 16)$ (checking $\frac{dx}{dt} \ne 0$ there is good practice).
- B1: point at $t = 1$ is $(3, -11)$.
- M1: gradient $-\frac94$ and a line through their point with their gradient.
- A1: $9x + 4y + 17 = 0$ (or any integer multiple).
--- model
(a) $\dfrac{dx}{dt} = 2t + 2$, $\dfrac{dy}{dt} = 3t^2 - 12$, so $\dfrac{dy}{dx} = \dfrac{3t^2 - 12}{2t + 2}$.

(b) $3t^2 - 12 = 0$ gives $t = \pm 2$, where $\frac{dx}{dt} = 6$ or $-2$, both non-zero. At $t = 2$: $(4 + 4, 8 - 24) = (8, -16)$. At $t = -2$: $(4 - 4, -8 + 24) = (0, 16)$.

(c) At $t = 1$: $(3, -11)$ and $\frac{dy}{dx} = \frac{-9}{4}$. Tangent: $y + 11 = -\frac94(x - 3)$, so $4y + 44 = -9x + 27$, giving $9x + 4y + 17 = 0$. Check: $27 - 44 + 17 = 0$.
--- explanation
The structure is the same as Worked example 3: derivatives, ratio, solve for $t$, convert back to points, then a straight line.
:::

::: q numeric d2 id=pe-16 sec=6 answer=0.6667 tol=0.001
The ellipse $x = 2\cos t$, $y = 3\sin t$. Find the gradient of the **normal** at the point where $t = \frac{\pi}{4}$. Give your answer to 4 decimal places.
--- explanation
$\frac{dy}{dx} = \frac{3\cos t}{-2\sin t} = -\frac32\cot t$, which is $-\frac32$ at $t = \frac\pi4$. The normal gradient is the negative reciprocal, $\frac23 \approx 0.6667$.
:::

::: q mcq d1 id=pe-17 sec=6 kind=detail
Which rule of differentiation is the proof of $\dfrac{dy}{dx} = \dfrac{dy/dt}{dx/dt}$ based on, and what condition does it need?
- [ ] The quotient rule; $\frac{dy}{dt} \ne 0$
- [x] The chain rule; $\frac{dx}{dt} \ne 0$
- [ ] The product rule; $t \ne 0$
- [ ] The chain rule; $\frac{dy}{dt} \ne 0$
--- explanation
The chain rule gives $\frac{dy}{dt} = \frac{dy}{dx} \cdot \frac{dx}{dt}$, and dividing needs $\frac{dx}{dt} \ne 0$, which is also what makes $y$ a function of $x$ near the point. There is no quotient of functions being differentiated, so the quotient rule is not the basis, and $\frac{dy}{dt} = 0$ is allowed: it gives a stationary point.
:::

::: q numeric d2 id=pe-18 sec=7 answer=19.2 tol=0.001
The curve $x = t^3$, $y = t^2$, for $0 \le t \le 2$. Find the area of the region between the curve, the $x$-axis and the line $x = 8$.
--- explanation
At $x = 8$, $t = 2$; at $x = 0$, $t = 0$. Area $= \int_0^2 t^2 \cdot 3t^2\,dt = \left[\frac35t^5\right]_0^2 = \frac{96}{5} = 19.2$. Integrating $\int_0^2 t^2\,dt = \frac83$ forgets the $\frac{dx}{dt}$.
:::

::: q written d3 id=pe-19 sec=7 marks=6
The curve $C$ has parametric equations $x = \tan t$, $y = \sin 2t$, for $0 \le t \le \frac{\pi}{4}$. The region $R$ is bounded by $C$, the $x$-axis and the line $x = 1$.

(a) Show that the area of $R$ is given by $\displaystyle\int_0^{\pi/4} 2\tan t\,dt$.

(b) Hence find the exact area of $R$.
--- markscheme
- B1: limits $t = 0$ (where $x = 0$) and $t = \frac\pi4$ (where $x = 1$).
- M1: uses $\int y\frac{dx}{dt}\,dt$ with $\frac{dx}{dt} = \sec^2 t$.
- M1: uses $\sin 2t = 2\sin t\cos t$ and $\sec^2 t = \frac{1}{\cos^2 t}$.
- A1: obtains $2\tan t$ with no errors (given answer).
- M1: integrates $2\tan t$ to $2\ln|\sec t|$ (or $-2\ln|\cos t|$).
- A1: $\ln 2$.
--- model
(a) $x = 0$ at $t = 0$ and $x = 1$ at $t = \frac\pi4$, and $x = \tan t$ increases on this interval. $\frac{dx}{dt} = \sec^2 t$, so
$$\text{Area} = \int_0^{\pi/4} \sin 2t\,\sec^2 t\,dt = \int_0^{\pi/4} \frac{2\sin t\cos t}{\cos^2 t}\,dt = \int_0^{\pi/4} 2\tan t\,dt.$$
(b) $\int 2\tan t\,dt = 2\ln|\sec t| + c$, so the area is $2\ln\sec\frac\pi4 - 2\ln\sec 0 = 2\ln\sqrt2 - 0 = \ln 2$.
--- explanation
A typical Edexcel-style "show that" area question: the identities turn an awkward-looking product into a standard integral. Sense check: $\ln 2 \approx 0.693$, and the region is 1 wide with height at most 1.
:::

::: q mcq d2 id=pe-20 sec=7 kind=detail
A student computes $\displaystyle\int_0^{\pi} 3\sin t \cdot \frac{d}{dt}(2\cos t)\,dt$ for the upper half of the ellipse $x = 2\cos t$, $y = 3\sin t$ and gets $-3\pi$. What is the correct conclusion?
- [ ] The area is $-3\pi$, because the ellipse is below the axis
- [x] The area is $3\pi$: the sign is negative because $x$ decreases from 2 to $-2$ as $t$ goes from 0 to $\pi$
- [ ] The area is $\frac{3\pi}{2}$, because only half the ellipse was used
- [ ] The method is invalid for ellipses
--- explanation
For $0 \le t \le \pi$, $y \ge 0$, so the curve is above the axis, but $x$ runs from right to left. The $t$ limits matching $x$ from $-2$ to $2$ are $\pi$ to $0$, which gives $+3\pi$. The whole ellipse has area $\pi \times 2 \times 3 = 6\pi$, so half of it is indeed $3\pi$, not $\frac{3\pi}{2}$.
:::

::: q numeric d2 id=pe-21 sec=8 answer=23.89 tol=0.02
A ball is thrown from a height of 1.5 m. Its position after $t$ seconds is modelled by $x = 12t$, $y = 1.5 + 9t - 4.9t^2$, in metres, with the ground at $y = 0$. Find the horizontal distance the ball travels before it hits the ground, to 2 decimal places.
--- explanation
$4.9t^2 - 9t - 1.5 = 0$ gives $t = \frac{9 + \sqrt{81 + 29.4}}{9.8} \approx 1.9905$ s (the negative root is before the throw). Then $x = 12 \times 1.9905 \approx 23.89$ m.
:::

::: q numeric d2 id=pe-22 sec=8 answer=12 tol=0
A passenger's position on a big wheel is modelled by $x = 20\sin\left(\frac{\pi t}{15}\right)$, $y = 22 - 20\cos\left(\frac{\pi t}{15}\right)$, with $t$ in minutes and $y$ the height in metres. Find the height of the passenger at $t = 25$.
--- explanation
$\frac{25\pi}{15} = \frac{5\pi}{3}$ and $\cos\frac{5\pi}{3} = \frac12$, so $y = 22 - 10 = 12$ m. This is the same as at $t = 5$, by the symmetry of the circle.
:::

::: q mcq d1 id=pe-23 sec=9 kind=detail
A question asks for "a Cartesian equation of $C$ in the form $y = f(x)$, and the domain of $f$", where $x = \sin t$. What must the domain be based on?
- [ ] The largest set of $x$ for which the formula $f(x)$ makes sense
- [x] The set of values that $x = \sin t$ actually takes for the allowed values of $t$
- [ ] All real numbers, since $f$ is a polynomial
- [ ] The allowed values of $t$
--- explanation
The curve is the set of points the parametric equations produce, so the domain is the set of $x$ values produced, here within $[-1, 1]$. The natural domain of the formula can be larger, giving points that are not on $C$. The allowed values of $t$ are the domain of the parametrisation, not of $f$.
:::

::: q mcq d2 id=pe-24 sec=9
A question asks for the tangent to $x = t^2 + 1$, $y = t^3 - 3t$ at the point $(5, -2)$. What is the parameter of this point?
- [ ] $t = 2$
- [x] $t = -2$
- [ ] Both $t = 2$ and $t = -2$
- [ ] $t = 4$
--- explanation
$t^2 + 1 = 5$ gives $t = \pm 2$. Check $y$: $y(2) = 8 - 6 = 2$ and $y(-2) = -8 + 6 = -2$, so only $t = -2$ gives $(5, -2)$. Choosing $t = 2$ without checking finds the tangent at $(5, 2)$ instead. $t = 4$ comes from forgetting to subtract 1 and square root.
:::

::: q mcq d3 id=pe-25 sec=5
In the third worked example, the curve $x = t^2 + 1$, $y = t^3 - 3t$ had stationary points at $(2, \pm2)$ and a vertical tangent at $(1, 0)$. In the stretch problem, the loop's area came out as $\frac{24\sqrt3}{5}$. Which statement about the loop is true?
- [ ] The loop lies between $x = 2$ and $x = 4$
- [ ] The loop's area is $\frac{12\sqrt3}{5}$, the area under the upper branch only
- [x] The loop lies between $x = 1$ and $x = 4$, and is symmetric in the $x$-axis
- [ ] The loop is traced for $0 \le t \le \sqrt3$
--- explanation
For $-\sqrt3 \le t \le \sqrt3$, $x = t^2 + 1$ runs over $[1, 4]$, and $y(-t) = -y(t)$ makes the loop symmetric in the $x$-axis, with the leftmost point $(1, 0)$ at the vertical tangent. The area under one branch is $\frac{12\sqrt3}{5}$; the loop is twice that. The interval $0 \le t \le \sqrt3$ gives only the lower branch, which is not closed.
:::
