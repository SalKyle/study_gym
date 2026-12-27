---
id: uni.calculus-analysis-and-probabilit.multivariable-calculus
title: Multivariable calculus
version: 1
updated: 2026-12-27
minutes: 150
---
# Objectives
- Compute partial derivatives, interpret them as slopes of slices, and state when mixed partials commute (Clairaut's theorem).
- Define differentiability of a function of several variables by linear approximation, and use the gradient to compute directional derivatives, steepest-ascent directions and tangent planes.
- Prove that the gradient points in the direction of steepest ascent and is perpendicular to level sets.
- Apply the multivariable chain rule in matrix form with Jacobians, and use it to carry out backpropagation by hand on a small computation graph.
- Form the Hessian, write the second-order Taylor expansion, and classify critical points using eigenvalues or the determinant test.
- Explain gradient descent, derive its convergence rate on a quadratic, and relate the safe step size to the largest eigenvalue of the Hessian.
- Solve constrained optimisation problems with Lagrange multipliers and explain the geometry behind the method.
- Evaluate double integrals by iterated integration and by change of variables, including the polar Jacobian and the Gaussian integral.

# Prerequisites
- *Single-variable calculus and series*: the derivative as best linear approximation, the chain rule, Taylor's theorem, the mean value theorem.
- Vectors, the dot product and matrix multiplication; eigenvalues and eigenvectors of a $2 \times 2$ symmetric matrix (the linear algebra unit, or Further Mathematics).
- Basic probability, for the Gaussian integral and the normal distribution (*Probability for computer science*).

# Why multivariable calculus matters in computer science
Almost every interesting quantity in computing depends on many numbers at once. The loss of a neural network depends on millions of weights; the brightness of a rendered pixel depends on the position of the light, the surface normal and the viewing direction; the likelihood of a statistical model depends on all of its parameters together. Single-variable calculus cannot describe how such a quantity changes, because "the derivative" now has to say how it responds to a change in **each** input and in **every direction**.

The payoff is direct.

- **Machine learning is optimisation.** Training means minimising a loss $L(\mathbf{w})$ over a weight vector $\mathbf{w}$. Gradient descent moves $\mathbf{w}$ against the gradient $\nabla L$, and **backpropagation**, the algorithm that computes that gradient efficiently, is nothing but the multivariable chain rule organised carefully. Every deep learning framework (PyTorch, JAX, TensorFlow) is at heart an automatic chain-rule engine.
- **Constrained optimisation** appears in support vector machines, maximum-entropy models, resource allocation and economics of networks; Lagrange multipliers are the standard tool.
- **Probability needs multiple integrals.** The normalising constant of the normal distribution, the probability that two random quantities satisfy a joint condition, and every change of variables between distributions are double or triple integrals.
- **Graphics and vision** use gradients for edge detection (the gradient of image brightness is large across an edge), surface normals for lighting, and Jacobians for mapping between coordinate systems.

MIT's 18.02 (Multivariable Calculus), the partial differentiation, multiple integrals and Lagrange multiplier schedules of Cambridge's Natural Sciences Part IA Mathematics, and Stanford's Math 51 (which deliberately teaches linear algebra and multivariable calculus together, because the derivative of a multivariable function **is** a matrix) cover this material. Deisenroth, Faisal and Ong's free *Mathematics for Machine Learning* treats exactly the CS-relevant parts in its chapters on vector calculus and continuous optimisation. This lesson follows that combination: the core of 18.02 Unit 2 and Unit 3 Part A, with the machine-learning applications made explicit.

Pause and predict: you are standing on a hillside in fog and can feel only the slope under your feet. In which direction should you step to climb fastest? Is it always straight towards the summit?

# Functions of several variables and partial derivatives
A function $f : \mathbb{R}^2 \to \mathbb{R}$ assigns a number $f(x, y)$ to each point of the plane. Two pictures help.

- **The graph** is the surface $z = f(x, y)$ in three dimensions: a landscape whose height above $(x, y)$ is $f(x, y)$.
- **Level sets** (contours) are the curves $f(x, y) = c$ in the plane, drawn for several values of $c$, exactly like the contour lines on a walking map. For $f = x^2 + 3y^2$ the level sets are ellipses; for $f = x^2 - y^2$ they are hyperbolas.

The same ideas extend to $f : \mathbb{R}^n \to \mathbb{R}$, where we write $\mathbf{x} = (x_1, \ldots, x_n)$. You cannot draw the graph when $n > 2$, which is one reason the algebra matters more than the pictures.

**Partial derivatives.** Hold every variable except one fixed, and differentiate with respect to that one:
$$\frac{\partial f}{\partial x}(a, b) = \lim_{h \to 0}\frac{f(a + h, b) - f(a, b)}{h}, \qquad \frac{\partial f}{\partial y}(a, b) = \lim_{h \to 0}\frac{f(a, b + h) - f(a, b)}{h}.$$
Other notations: $f_x$, $\partial_x f$, $D_1 f$. Computationally you treat the other variables as constants. For $f(x, y) = x^3 + 2xy^2 - 4y$:
$$f_x = 3x^2 + 2y^2, \qquad f_y = 4xy - 4.$$
At $(1, 2)$: $f_x = 11$ and $f_y = 4$.

**Geometric meaning.** Fixing $y = b$ cuts the surface with a vertical plane, leaving a curve $x \mapsto f(x, b)$; $f_x(a, b)$ is the slope of that curve at $x = a$. Likewise $f_y$ is the slope of the slice in the $y$ direction. A partial derivative is a single-variable derivative of a slice.

::: viz plot x=-3:3 y=-5:5 | Slices of the saddle f(x, y) = x² − y². The curve "s" is the slice y = b, as a function of x; the curve "c" is the slice x = a, drawn against the same horizontal axis but now standing for y. The line "t" is the tangent to slice s at x = a, with gradient equal to the partial derivative 2a. Move b: slice s moves down but keeps its shape, so the partial derivative with respect to x does not depend on b. Then set a = 0 and b = 0: slice s has a minimum and slice c a maximum at the same point, which is what makes the origin a saddle and not an extremum.
s = x^2 - b^2
c = a^2 - x^2
t = a^2 - b^2 + 2*a*(x - a)
param a = 1 [-2, 2]
param b = 0.5 [-2, 2]
:::

**Second partial derivatives.** Differentiating again gives four second partials: $f_{xx}$, $f_{yy}$, and the mixed partials $f_{xy} = \frac{\partial}{\partial y}\left(\frac{\partial f}{\partial x}\right)$ and $f_{yx}$. In the example, $f_{xy} = \frac{\partial}{\partial y}(3x^2 + 2y^2) = 4y$ and $f_{yx} = \frac{\partial}{\partial x}(4xy - 4) = 4y$. They agree, and this is no accident.

**Clairaut's (or Schwarz's) theorem.** If $f_{xy}$ and $f_{yx}$ both exist and are **continuous** near a point, they are equal there. The continuity hypothesis is genuinely needed: there are functions, such as $f(x, y) = \frac{xy(x^2 - y^2)}{x^2 + y^2}$ with $f(0, 0) = 0$, whose mixed partials at the origin are $-1$ and $+1$. For every function you will meet in applications (polynomials, exponentials, compositions of smooth functions) the hypothesis holds, so the order of differentiation does not matter. The proof applies the mean value theorem twice to the "double difference" $f(a + h, b + k) - f(a + h, b) - f(a, b + k) + f(a, b)$, once in each order; it appears in the analysis courses.

**Partial derivatives are not the whole story.** A function can have both partial derivatives at a point and still be badly behaved there. The function $f(x, y) = \frac{xy}{x^2 + y^2}$, $f(0, 0) = 0$, is zero on both axes, so $f_x(0, 0) = f_y(0, 0) = 0$, yet along the line $y = x$ it equals $\frac12$ everywhere except the origin: it is not even continuous at $(0, 0)$. Partial derivatives only look along two directions. The right notion of "differentiable" has to control **every** direction at once, which is the subject of the next section.

# Differentiability, the gradient and directional derivatives
**Differentiability as linear approximation.** In one variable, $f$ is differentiable at $a$ if $f(a + h) = f(a) + f'(a)h + o(h)$. The same definition works in several variables, with $h$ replaced by a vector $\mathbf{h}$ and the number $f'(a)$ replaced by a linear map. A function $f : \mathbb{R}^n \to \mathbb{R}$ is **differentiable** at $\mathbf{a}$ if there is a vector $\mathbf{g}$ with
$$f(\mathbf{a} + \mathbf{h}) = f(\mathbf{a}) + \mathbf{g}\cdot\mathbf{h} + o(\|\mathbf{h}\|), \qquad \text{that is,}\quad \frac{f(\mathbf{a} + \mathbf{h}) - f(\mathbf{a}) - \mathbf{g}\cdot\mathbf{h}}{\|\mathbf{h}\|} \to 0 \text{ as } \mathbf{h} \to \mathbf{0}.$$
Taking $\mathbf{h}$ along the $i$-th axis shows that $g_i$ must be $\partial f/\partial x_i$. So $\mathbf{g}$ is the **gradient**
$$\nabla f(\mathbf{a}) = \left(\frac{\partial f}{\partial x_1}, \ldots, \frac{\partial f}{\partial x_n}\right)\Bigg|_{\mathbf{a}}.$$
A useful sufficient condition, proved in analysis: **if all the partial derivatives exist and are continuous near $\mathbf{a}$, then $f$ is differentiable at $\mathbf{a}$.** Functions built from polynomials, exponentials, logarithms and trigonometric functions satisfy it wherever they are defined.

**Tangent planes and linear approximation.** For $n = 2$, the graph of the linear approximation, $z = f(a, b) + f_x(a, b)(x - a) + f_y(a, b)(y - b)$, is the **tangent plane**. Numerically: for $f(x, y) = \sqrt{x^2 + y^2}$ at $(3, 4)$, $f = 5$, $f_x = x/f = 0.6$ and $f_y = y/f = 0.8$, so
$$f(3.1, 3.9) \approx 5 + 0.6(0.1) + 0.8(-0.1) = 4.98.$$
The true value is $\sqrt{24.82} \approx 4.98197$. In error analysis this is the **total differential** $df = f_x\,dx + f_y\,dy$: how errors in the inputs propagate to the output.

**Directional derivatives.** The rate of change of $f$ at $\mathbf{a}$ in the direction of a **unit** vector $\mathbf{u}$ is
$$D_{\mathbf{u}} f(\mathbf{a}) = \lim_{t \to 0}\frac{f(\mathbf{a} + t\mathbf{u}) - f(\mathbf{a})}{t}.$$
If $f$ is differentiable, put $\mathbf{h} = t\mathbf{u}$ in the definition: $f(\mathbf{a} + t\mathbf{u}) = f(\mathbf{a}) + t\,\nabla f\cdot\mathbf{u} + o(t)$, so
$$D_{\mathbf{u}} f(\mathbf{a}) = \nabla f(\mathbf{a})\cdot\mathbf{u}.$$
For $f = x^2 + 3y^2$ at $(1, 1)$, $\nabla f = (2, 6)$. In the direction of $(3, 4)$, first normalise to $\mathbf{u} = (0.6, 0.8)$; then $D_{\mathbf{u}} f = 2(0.6) + 6(0.8) = 6$. Forgetting to normalise is the most common error here.

**Theorem (steepest ascent).** If $\nabla f(\mathbf{a}) \ne \mathbf{0}$, then among all unit vectors $\mathbf{u}$, the directional derivative is largest when $\mathbf{u} = \nabla f / \|\nabla f\|$, and its largest value is $\|\nabla f\|$. It is smallest, $-\|\nabla f\|$, in the opposite direction, and zero in directions perpendicular to $\nabla f$.

*Proof.* By the Cauchy–Schwarz inequality, $D_{\mathbf{u}} f = \nabla f\cdot\mathbf{u} = \|\nabla f\|\,\|\mathbf{u}\|\cos\theta = \|\nabla f\|\cos\theta$, where $\theta$ is the angle between $\nabla f$ and $\mathbf{u}$. This is maximised when $\cos\theta = 1$, minimised when $\cos\theta = -1$, and zero when $\theta = 90°$. $\blacksquare$

So the answer to the opening question: step in the direction of the gradient, which is **not** in general straight towards the summit. On the ellipse-shaped hill $f = -(x^2 + 3y^2)$, from $(1, 1)$ the summit is in direction $(-1, -1)$, but the gradient is $(-2, -6)$: the steepest route first heads mainly in the steep $y$ direction. At $(1, 1)$ for $x^2 + 3y^2$, the maximum rate of increase is $\|(2, 6)\| = \sqrt{40} \approx 6.32$.

**Theorem (gradient is normal to level sets).** If $\mathbf{r}(t)$ is a curve lying in the level set $f = c$, with $\mathbf{r}(0) = \mathbf{a}$, then $f(\mathbf{r}(t)) = c$ for all $t$; differentiating with the chain rule (next section) gives $\nabla f(\mathbf{a})\cdot\mathbf{r}'(0) = 0$. So the gradient is perpendicular to every tangent direction of the level set. On a contour map, gradient arrows cross the contour lines at right angles, pointing uphill, and they are longer where the contours are closer together.

::: viz svg | Level sets of f(x, y) = x² + 3y² (the ellipses f = 1, 4 and 9) with the gradient drawn at four points of the middle ellipse. Notice that every arrow meets its ellipse at a right angle and points outwards, towards higher values. The arrow at the top of the ellipse, where the contours are closest together, has the largest gradient (length 4√3, about 6.9, against 4 at the right-hand end); the arrows are drawn at equal length here to show direction only.
<svg viewBox="0 0 300 220" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor">
<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs>
<line x1="20" y1="110" x2="280" y2="110" stroke-opacity="0.35"/>
<line x1="150" y1="15" x2="150" y2="205" stroke-opacity="0.35"/>
<ellipse cx="150" cy="110" rx="40" ry="23.1" stroke-width="1.5"/>
<ellipse cx="150" cy="110" rx="80" ry="46.2" stroke-width="2"/>
<ellipse cx="150" cy="110" rx="120" ry="69.3" stroke-width="1.5"/>
<line x1="230" y1="110" x2="262" y2="110" stroke-width="2" marker-end="url(#ah)"/>
<line x1="150" y1="63.8" x2="150" y2="31.8" stroke-width="2" marker-end="url(#ah)"/>
<line x1="190" y1="70" x2="200.1" y2="39.6" stroke-width="2" marker-end="url(#ah)"/>
<line x1="90" y1="79.4" x2="72.5" y2="52.6" stroke-width="2" marker-end="url(#ah)"/>
<circle cx="230" cy="110" r="2.5" fill="currentColor"/>
<circle cx="150" cy="63.8" r="2.5" fill="currentColor"/>
<circle cx="190" cy="70" r="2.5" fill="currentColor"/>
<circle cx="90" cy="79.4" r="2.5" fill="currentColor"/>
<text x="196" y="132" font-size="10" fill="currentColor" stroke="none">f = 1</text>
<text x="236" y="150" font-size="10" fill="currentColor" stroke="none">f = 4</text>
<text x="252" y="182" font-size="10" fill="currentColor" stroke="none">f = 9</text>
<text x="272" y="124" font-size="10" fill="currentColor" stroke="none">x</text>
<text x="156" y="22" font-size="10" fill="currentColor" stroke="none">y</text>
</svg>
:::

**Numerical gradients and gradient checking.** In practice you check a hand-derived or automatically computed gradient against finite differences. The **forward difference** $\frac{f(x + h) - f(x)}{h}$ has error $O(h)$ (from Taylor's theorem, the next term is $\frac{h}{2}f''$); the **central difference** $\frac{f(x + h) - f(x - h)}{2h}$ has error $O(h^2)$, because the $h^2$ terms cancel. For $f = \sin$ at $x = 1$ with $h = 0.01$, the forward error is about $4.2 \times 10^{-3}$ and the central error about $9.0 \times 10^{-6}$. Machine-learning practitioners use central differences, one coordinate at a time, to test backpropagation code. (Very small $h$ makes things worse again because of floating-point cancellation, a theme of the numerical methods lesson.)

# The chain rule, Jacobians and backpropagation
**Along a curve.** If $f(x, y)$ is differentiable and $x = x(t)$, $y = y(t)$ are differentiable, then
$$\frac{d}{dt}f(x(t), y(t)) = \frac{\partial f}{\partial x}\frac{dx}{dt} + \frac{\partial f}{\partial y}\frac{dy}{dt} = \nabla f\cdot\mathbf{r}'(t).$$
Each route by which $t$ influences $f$ contributes a product of derivatives, and the contributions add. *Proof sketch:* by differentiability, $f(\mathbf{r}(t + \Delta t)) - f(\mathbf{r}(t)) = \nabla f\cdot\Delta\mathbf{r} + o(\|\Delta\mathbf{r}\|)$ with $\Delta \mathbf{r} = \mathbf{r}(t + \Delta t) - \mathbf{r}(t)$; divide by $\Delta t$ and let $\Delta t \to 0$, using $\Delta\mathbf{r}/\Delta t \to \mathbf{r}'(t)$. This is the single-variable proof with a vector in place of a number.

*Example.* $z = x^2 y$ with $x = \cos t$, $y = \sin t$: $\frac{dz}{dt} = 2xy(-\sin t) + x^2\cos t = \cos t\,(\cos^2 t - 2\sin^2 t) = \cos t\,(1 - 3\sin^2 t)$. At $t = \pi/4$ this is $\frac{\sqrt2}{2}\left(1 - \frac32\right) = -\frac{\sqrt2}{4} \approx -0.354$.

**The Jacobian matrix.** For a vector-valued function $\mathbf{F} : \mathbb{R}^n \to \mathbb{R}^m$ with components $F_1, \ldots, F_m$, the derivative is the $m \times n$ **Jacobian**
$$J_{\mathbf{F}} = \begin{pmatrix} \frac{\partial F_1}{\partial x_1} & \cdots & \frac{\partial F_1}{\partial x_n}\\ \vdots & & \vdots\\ \frac{\partial F_m}{\partial x_1} & \cdots & \frac{\partial F_m}{\partial x_n}\end{pmatrix}, \qquad \mathbf{F}(\mathbf{a} + \mathbf{h}) \approx \mathbf{F}(\mathbf{a}) + J_{\mathbf{F}}(\mathbf{a})\,\mathbf{h}.$$
Row $i$ is the gradient of $F_i$. The gradient of a scalar function is the special case $m = 1$ (written as a row).

**The general chain rule.** If $\mathbf{G} : \mathbb{R}^n \to \mathbb{R}^m$ and $\mathbf{F} : \mathbb{R}^m \to \mathbb{R}^p$ are differentiable, then
$$J_{\mathbf{F}\circ\mathbf{G}}(\mathbf{a}) = J_{\mathbf{F}}(\mathbf{G}(\mathbf{a}))\;J_{\mathbf{G}}(\mathbf{a}).$$
**The derivative of a composition is the product of the derivatives**, as in one variable, except that the derivatives are now matrices and the order of multiplication matters. Written out entry by entry, $\frac{\partial (F\circ G)_k}{\partial x_j} = \sum_i \frac{\partial F_k}{\partial y_i}\frac{\partial G_i}{\partial x_j}$: a sum over every intermediate variable $y_i$, which is the "add up every route" rule again. This is the hardest idea in the lesson, so here it is a second way.

**Backpropagation: the chain rule on a graph.** Write a computation as a directed graph whose nodes are intermediate values. The derivative of the output with respect to any node is the sum, over all paths from that node to the output, of the product of the local derivatives along the path. Computing these sums naively is exponential in the depth, but there is a better order. Start at the output, where $\partial L/\partial L = 1$, and work **backwards**: the derivative with respect to a node is the sum over its children $c$ of $(\partial L/\partial c)\times(\partial c/\partial \text{node})$. Each edge is visited once, so the whole gradient costs about as much as one evaluation of the function. In matrix terms, backpropagation multiplies the Jacobians in the chain rule from the **output end**, so that every product is a vector times a matrix rather than a matrix times a matrix. For a scalar loss with millions of inputs this ordering is what makes training neural networks feasible; it is called **reverse-mode automatic differentiation**.

::: viz steps | Backpropagation through one neuron with a squared-error loss: z = wx + b, a = σ(z), L = (a − y)², with w = 0.5, b = −1, input x = 2 and target y = 1. Before each step, predict the number.
**Forward pass.** $z = wx + b = 0.5 \times 2 - 1 = 0$. Then $a = \sigma(0) = \frac{1}{1 + e^{0}} = 0.5$, and $L = (0.5 - 1)^2 = 0.25$. Store $z$ and $a$: the backward pass needs them.
--- step
**Start at the output.** $\dfrac{\partial L}{\partial a} = 2(a - y) = 2(0.5 - 1) = -1.$
--- step
**Through the sigmoid.** The sigmoid satisfies $\sigma'(z) = \sigma(z)(1 - \sigma(z))$, so $\dfrac{\partial a}{\partial z} = 0.5 \times 0.5 = 0.25$ and $\dfrac{\partial L}{\partial z} = -1 \times 0.25 = -0.25.$
--- step
**Into the parameters.** $z = wx + b$ gives $\dfrac{\partial z}{\partial w} = x = 2$ and $\dfrac{\partial z}{\partial b} = 1$. So $\dfrac{\partial L}{\partial w} = -0.25 \times 2 = -0.5$ and $\dfrac{\partial L}{\partial b} = -0.25.$
--- step
**Check and use.** Central differences give $-0.5000$ and $-0.2500$, agreeing. Both derivatives are negative, so increasing $w$ and $b$ reduces the loss. One gradient step with learning rate 1 gives $w = 1$, $b = -0.75$, and the loss falls from $0.25$ to about $0.0496$.
:::

**Implicit differentiation.** If $F(x, y) = 0$ defines $y$ as a function of $x$ near a point where $F_y \ne 0$, differentiating $F(x, y(x)) = 0$ by the chain rule gives $F_x + F_y\,y' = 0$, so $y' = -F_x/F_y$. The **implicit function theorem** guarantees that such a function $y(x)$ exists when $F_y \ne 0$; it is the multivariable generalisation of the inverse function rule and reappears in the proof of the Lagrange multiplier method.

# Second derivatives: the Hessian, Taylor and critical points
**The Hessian.** For $f : \mathbb{R}^n \to \mathbb{R}$, the matrix of second partials
$$H_f = \begin{pmatrix} f_{x_1x_1} & \cdots & f_{x_1x_n}\\ \vdots & & \vdots\\ f_{x_nx_1} & \cdots & f_{x_nx_n}\end{pmatrix}$$
is symmetric by Clairaut's theorem (for smooth $f$). It is the Jacobian of the gradient.

**Second-order Taylor expansion.** Restrict $f$ to the line $\mathbf{a} + t\mathbf{h}$ and apply single-variable Taylor to $\phi(t) = f(\mathbf{a} + t\mathbf{h})$. By the chain rule, $\phi'(0) = \nabla f\cdot\mathbf{h}$ and $\phi''(0) = \mathbf{h}^{\mathsf T}H_f\,\mathbf{h}$. So
$$f(\mathbf{a} + \mathbf{h}) = f(\mathbf{a}) + \nabla f(\mathbf{a})\cdot\mathbf{h} + \tfrac12\,\mathbf{h}^{\mathsf T}H_f(\mathbf{a})\,\mathbf{h} + o(\|\mathbf{h}\|^2).$$
For example, $e^x\cos y \approx 1 + x + \frac12(x^2 - y^2)$ near the origin. The quadratic term is the multivariable "curvature".

**Critical points.** $\mathbf{a}$ is a **critical (stationary) point** if $\nabla f(\mathbf{a}) = \mathbf{0}$. Every local maximum or minimum of a differentiable function at an interior point is critical (each slice has an extremum there, so each partial is zero). At a critical point the Taylor expansion reduces to $f(\mathbf{a} + \mathbf{h}) \approx f(\mathbf{a}) + \frac12\mathbf{h}^{\mathsf T}H\mathbf{h}$, so the nature of the point is decided by the **quadratic form** $Q(\mathbf{h}) = \mathbf{h}^{\mathsf T}H\mathbf{h}$.

**Eigenvalue test.** A real symmetric matrix has real eigenvalues $\lambda_i$ and an orthonormal basis of eigenvectors $\mathbf{v}_i$ (the spectral theorem, from linear algebra). Writing $\mathbf{h} = \sum c_i\mathbf{v}_i$ gives $Q(\mathbf{h}) = \sum \lambda_i c_i^2$. Hence:
- all $\lambda_i > 0$ ($H$ **positive definite**): $Q > 0$ for $\mathbf{h} \ne \mathbf{0}$, a strict local **minimum**;
- all $\lambda_i < 0$ (negative definite): a strict local **maximum**;
- some positive and some negative (indefinite): a **saddle point**, because $f$ increases along one eigenvector and decreases along another;
- some $\lambda_i = 0$ and the rest of one sign: the test is **inconclusive**; higher-order terms decide.

**The $2 \times 2$ determinant test.** For $H = \begin{pmatrix} f_{xx} & f_{xy}\\ f_{xy} & f_{yy}\end{pmatrix}$, the eigenvalues have product $D = \det H = f_{xx}f_{yy} - f_{xy}^2$ and sum $f_{xx} + f_{yy}$. So: $D > 0$ and $f_{xx} > 0$ gives a minimum; $D > 0$ and $f_{xx} < 0$ a maximum; $D < 0$ a saddle; $D = 0$ inconclusive. This is the version examined in 18.02 and Cambridge Part IA.

::: viz matrix a=2 b=1 c=1 d=2 | A Hessian as a linear map. This one, with entries 2, 1, 1, 2, is the Hessian of x² + xy + y² − 3x; the two eigenvector lines are drawn and the readout shows the eigenvalues 3 and 1 and determinant 3. Both eigenvalues are positive, so the critical point is a minimum. Keep the matrix symmetric (set b and c equal) and raise them to 3: the determinant becomes 4 − 9 = −5, one eigenvalue turns negative, and the point would be a saddle. Notice that the eigenvector lines always stay at right angles while b equals c.
:::

**Convexity.** A function is **convex** if the chord between any two points of its graph lies on or above the graph. A twice-differentiable function is convex exactly when its Hessian is positive semidefinite everywhere. For convex functions **every critical point is a global minimum**: by the first-order condition for convexity, $f(\mathbf{y}) \ge f(\mathbf{x}) + \nabla f(\mathbf{x})\cdot(\mathbf{y} - \mathbf{x})$, and if $\nabla f(\mathbf{x}) = \mathbf{0}$ then $f(\mathbf{y}) \ge f(\mathbf{x})$ for every $\mathbf{y}$. This is why convex problems (linear and logistic regression, support vector machines) are considered "solved": gradient methods cannot get stuck. Neural network losses are not convex, which is why their training is still partly an art.

# Gradient descent
**The method.** To minimise $f(\mathbf{x})$, start from a guess and repeatedly step downhill:
$$\mathbf{x}_{k+1} = \mathbf{x}_k - \eta\,\nabla f(\mathbf{x}_k),$$
where $\eta > 0$ is the **step size** or **learning rate**. The first-order Taylor expansion explains why it works: $f(\mathbf{x} - \eta\nabla f) \approx f(\mathbf{x}) - \eta\|\nabla f\|^2$, which is smaller than $f(\mathbf{x})$ for small enough $\eta$. The second-order expansion explains what "small enough" means.

**The model problem: a quadratic.** Near a minimum every smooth function looks like $f(\mathbf{x}) = \frac12\mathbf{x}^{\mathsf T}A\mathbf{x}$ (shifting the minimum to the origin), with $A$ the symmetric positive definite Hessian. Then $\nabla f = A\mathbf{x}$ and
$$\mathbf{x}_{k+1} = (I - \eta A)\,\mathbf{x}_k, \qquad \text{so}\quad \mathbf{x}_k = (I - \eta A)^k\mathbf{x}_0.$$
In the eigenvector basis of $A$, each coordinate evolves independently: the component along an eigenvector with eigenvalue $\lambda$ is multiplied by $(1 - \eta\lambda)$ at every step.

- If $0 < \eta\lambda < 1$, that component shrinks steadily.
- If $1 < \eta\lambda < 2$, it shrinks but **flips sign** each step: the iterates zigzag across the valley.
- If $\eta\lambda > 2$, $|1 - \eta\lambda| > 1$ and it **grows**: gradient descent diverges.

So convergence requires $\eta < 2/\lambda_{\max}$, and the slowest component shrinks by $\max_i|1 - \eta\lambda_i|$ per step. The best choice balances the smallest and largest eigenvalues: $\eta^* = \frac{2}{\lambda_{\min} + \lambda_{\max}}$, giving the rate
$$\rho^* = \frac{\lambda_{\max} - \lambda_{\min}}{\lambda_{\max} + \lambda_{\min}} = \frac{\kappa - 1}{\kappa + 1}, \qquad \kappa = \frac{\lambda_{\max}}{\lambda_{\min}},$$
where $\kappa$ is the **condition number**. A long thin valley (large $\kappa$) forces a small step because of its steep walls, and then progress along its gentle floor is slow.

::: viz plot x=0:40 y=0:1.5 | Error factor after x steps of gradient descent on a quadratic with Hessian eigenvalues 1 and L: curve "e" is |1 − η|^x (the gentle direction) and curve "f" is |1 − ηL|^x (the steep direction). Start with L = 10 and η = 0.1: the steep direction is solved in one step, but the gentle one creeps down. Raise η to 0.18: both curves now fall, at nearly the same rate (the optimum is η = 2/11, about 0.182, with rate 9/11). Raise η beyond 0.2 and watch curve f turn upwards: the steep direction diverges. Then lower L to 2 and notice how much faster everything converges when the condition number is small.
e = abs(1 - eta)^x
f = abs(1 - eta*L)^x
param eta = 0.1 [0.01, 0.3]
param L = 10 [1, 20]
:::

**Numbers.** For $f(x, y) = \frac12(x^2 + 10y^2)$, the eigenvalues are 1 and 10, so $\kappa = 10$. With $\eta = 0.1$ from $(10, 1)$, the $y$ coordinate is multiplied by $1 - 0.1 \times 10 = 0$ and vanishes after one step, but $x$ is multiplied by $0.9$, so after 20 steps $x \approx 1.22$. With $\eta = 0.15$, $y$ is multiplied by $-0.5$ (zigzag) and $x$ by $0.85$. With $\eta = 0.21 > 0.2$, $y$ is multiplied by $-1.1$ and after 20 steps has grown to about $6.7$. At the optimum $\eta^* = 2/11$ both factors have size $9/11 \approx 0.818$, so reducing the error by a factor of $10^6$ takes $\lceil\ln 10^{-6}/\ln(9/11)\rceil = 69$ steps.

**Beyond the quadratic.** For a general smooth function, if $\|\nabla f(\mathbf{x}) - \nabla f(\mathbf{y})\| \le \beta\|\mathbf{x} - \mathbf{y}\|$ (the gradient is "$\beta$-Lipschitz", which for a twice-differentiable function means the Hessian's eigenvalues are at most $\beta$ in size), then any step $\eta \le 1/\beta$ guarantees that every step decreases $f$ by at least $\frac{\eta}{2}\|\nabla f\|^2$. This is the **descent lemma**, and it is how one proves that gradient descent finds points where the gradient is small even for non-convex $f$. Practical variants (momentum, Adam, stochastic gradient descent on random mini-batches) all respond to the conditioning problem described above. **Newton's method** in several variables, $\mathbf{x}_{k+1} = \mathbf{x}_k - H^{-1}\nabla f$, rescales by the inverse Hessian and solves a quadratic in one step regardless of $\kappa$, at the cost of forming and solving with an $n \times n$ matrix.

Pause and predict: if you double every eigenvalue of the Hessian (multiply $f$ by 2), what happens to the best learning rate and to the best convergence rate? (The best rate halves; the rate is unchanged, because $\kappa$ is unchanged.)

# Constrained optimisation: Lagrange multipliers
Often you must optimise $f(\mathbf{x})$ subject to a constraint $g(\mathbf{x}) = c$: the largest area for a given perimeter, the most probable distribution with a given mean, the widest margin separating two classes.

**The geometry.** Walk along the constraint curve $g = c$ and watch the value of $f$. At a constrained maximum or minimum, $f$ momentarily stops changing as you move along the curve, so the derivative of $f$ in the tangent direction of the curve is zero: $\nabla f$ is perpendicular to the curve. But $\nabla g$ is also perpendicular to the curve (it is a level set of $g$). In two dimensions, two vectors perpendicular to the same line are parallel. So at a constrained extremum,
$$\nabla f = \lambda\,\nabla g \quad\text{for some number } \lambda,$$
provided $\nabla g \ne \mathbf{0}$ there. Equivalently, **the level curve of $f$ through the point is tangent to the constraint curve**. If they crossed, you could move along the constraint into higher values of $f$.

**The method.** Solve the $n + 1$ equations
$$\nabla f(\mathbf{x}) = \lambda\nabla g(\mathbf{x}), \qquad g(\mathbf{x}) = c$$
for the $n + 1$ unknowns $\mathbf{x}$ and $\lambda$, then compare $f$ at all solutions (and at any points where $\nabla g = \mathbf{0}$, or on the boundary if the constraint set has one). Equivalently, find the stationary points of the **Lagrangian** $\mathcal{L}(\mathbf{x}, \lambda) = f(\mathbf{x}) - \lambda(g(\mathbf{x}) - c)$: setting $\partial\mathcal{L}/\partial\lambda = 0$ recovers the constraint.

**Why it works, more carefully.** Near a point where $\nabla g \ne \mathbf{0}$, the implicit function theorem says the constraint set is a smooth curve (or surface) that can be parametrised as $\mathbf{r}(t)$. At a constrained extremum, $\frac{d}{dt}f(\mathbf{r}(t)) = \nabla f\cdot\mathbf{r}'(t) = 0$ for every such curve through the point, so $\nabla f$ is perpendicular to the whole tangent space of the constraint set, which is exactly the set of vectors perpendicular to $\nabla g$. Hence $\nabla f$ is a multiple of $\nabla g$. With several constraints $g_1 = c_1, \ldots, g_m = c_m$, the same argument gives $\nabla f = \sum \lambda_j\nabla g_j$.

**Meaning of $\lambda$.** If $M(c)$ is the optimal value as a function of the constraint level, then $\frac{dM}{dc} = \lambda$. The multiplier measures how much the optimum improves per unit relaxation of the constraint; in economics it is a **shadow price**, and in optimisation theory it is the dual variable.

::: viz plot x=-4:4 y=-3:3 | Maximising xy on the ellipse x² + 4y² = 8. The ellipse is drawn as its upper and lower halves; the curve "h" is the level curve xy = c. Start with c small and increase it: the hyperbola crosses the ellipse at four points, then at c = 2 it just touches at (2, 1) (and at (−2, −1), on the other branch), and for c above 2 it misses the ellipse altogether. The touching point is where the level curve is tangent to the constraint, which is exactly the Lagrange condition ∇f = λ∇g.
u = sqrt((8 - x^2)/4)
d = -sqrt((8 - x^2)/4)
h = c/x
param c = 1 [0.2, 3]
:::

**The worked case.** Maximise $f = xy$ subject to $g = x^2 + 4y^2 = 8$. $\nabla f = (y, x)$ and $\nabla g = (2x, 8y)$, so $y = 2\lambda x$ and $x = 8\lambda y$. Substituting, $x = 16\lambda^2 x$. If $x = 0$ then $y = 0$, which is not on the ellipse; so $\lambda^2 = \frac{1}{16}$. With $\lambda = \frac14$, $y = x/2$, and the constraint gives $2x^2 = 8$, so $(x, y) = (2, 1)$ or $(-2, -1)$ with $f = 2$. With $\lambda = -\frac14$, $y = -x/2$, giving $(2, -1)$ and $(-2, 1)$ with $f = -2$. The ellipse is closed and bounded, so $f$ attains a maximum and a minimum on it, and they must be among these points: the maximum is 2 and the minimum is $-2$.

**Inequality constraints (a preview).** For constraints $g(\mathbf{x}) \le c$, either the optimum is inside the region (where $\nabla f = \mathbf{0}$ and the constraint is irrelevant) or on the boundary (where Lagrange applies with the extra condition that $\lambda$ has the right sign). The general statement is the **Karush–Kuhn–Tucker (KKT) conditions**, which underlie support vector machines and are covered in optimisation courses.

# Multiple integrals and change of variables
**Double integrals.** For $f$ on a region $R$ of the plane, $\iint_R f\,dA$ is defined, like a single integral, as a limit of sums $\sum f(x_i^*, y_i^*)\,\Delta A_i$ over small rectangles covering $R$. If $f \ge 0$ it is the volume under the surface; if $f$ is a probability density it is the probability of landing in $R$.

**Fubini's theorem: iterate.** For continuous $f$ on a rectangle $[a, b]\times[c, d]$,
$$\iint_R f\,dA = \int_a^b\left(\int_c^d f(x, y)\,dy\right)dx = \int_c^d\left(\int_a^b f(x, y)\,dx\right)dy.$$
Integrate in one variable with the other held constant, then integrate the result. For example, $\int_0^2\int_0^1 (x^2 + y^2)\,dx\,dy = \int_0^2\left(\frac13 + y^2\right)dy = \frac23 + \frac83 = \frac{10}{3}$.

**Non-rectangular regions.** Describe the region by letting the inner limits depend on the outer variable. For the triangle $0 \le x \le 1$, $0 \le y \le 1 - x$:
$$\iint xy\,dA = \int_0^1\int_0^{1 - x} xy\,dy\,dx = \int_0^1 \frac{x(1 - x)^2}{2}\,dx = \frac{1}{24}.$$
**Reversing the order** requires redrawing the region: the same triangle is $0 \le y \le 1$, $0 \le x \le 1 - y$. Sketching the region first is not optional; almost all errors in double integrals are wrong limits.

**Change of variables.** If $x = x(u, v)$, $y = y(u, v)$ is a smooth one-to-one map from a region $S$ onto $R$, then
$$\iint_R f(x, y)\,dx\,dy = \iint_S f(x(u, v), y(u, v))\,\left|\det\frac{\partial(x, y)}{\partial(u, v)}\right|\,du\,dv.$$
The factor is the absolute value of the **Jacobian determinant**. The reason: near a point, the map is approximately linear with matrix $J$, and a linear map multiplies areas by $|\det J|$. So a small $du \times dv$ rectangle becomes approximately a parallelogram of area $|\det J|\,du\,dv$. This is the multivariable analogue of $dx = g'(u)\,du$ in substitution, and it connects calculus to the linear-algebra fact that the determinant measures area scaling.

**Polar coordinates.** With $x = r\cos\theta$, $y = r\sin\theta$,
$$\det\begin{pmatrix}\cos\theta & -r\sin\theta\\ \sin\theta & r\cos\theta\end{pmatrix} = r\cos^2\theta + r\sin^2\theta = r, \qquad dA = r\,dr\,d\theta.$$
The extra $r$ is the most frequently forgotten factor in the subject: a thin ring of radius $r$ has area about $2\pi r\,dr$, not $2\pi\,dr$.

**The Gaussian integral.** Let $I = \int_{-\infty}^{\infty}e^{-x^2}dx$. There is no elementary antiderivative, but squaring and using polar coordinates works beautifully:
$$I^2 = \int_{-\infty}^\infty\int_{-\infty}^\infty e^{-(x^2 + y^2)}\,dx\,dy = \int_0^{2\pi}\int_0^\infty e^{-r^2}\,r\,dr\,d\theta = 2\pi\left[-\tfrac12e^{-r^2}\right]_0^\infty = \pi.$$
So $I = \sqrt\pi$. (The factor $r$ is exactly what makes the inner integral elementary.) Substituting $x = t/\sqrt2$ gives $\int e^{-t^2/2}dt = \sqrt{2\pi}$, which is why the standard normal density is $\frac{1}{\sqrt{2\pi}}e^{-t^2/2}$. The same calculation shows that for independent standard normal $X, Y$, $\Pr[X^2 + Y^2 \le \rho^2] = \int_0^{2\pi}\int_0^\rho \frac{1}{2\pi}e^{-r^2/2}r\,dr\,d\theta = 1 - e^{-\rho^2/2}$: about $0.393$ for $\rho = 1$ and $0.865$ for $\rho = 2$. That formula is the basis of the Box–Muller method for generating normal random numbers on a computer.

**Triple integrals** work the same way, with cylindrical ($dV = r\,dr\,d\theta\,dz$) and spherical ($dV = \rho^2\sin\phi\,d\rho\,d\phi\,d\theta$) coordinates, both instances of the Jacobian rule; they appear in the Cambridge schedules and in graphics (volume rendering) and physics simulation.

# How multivariable calculus is assessed at university
MIT 18.02 is assessed by weekly problem sets, unit exams and a final; Cambridge Part IA Natural Sciences Mathematics by supervisions and two examination papers, with Lagrange multipliers in Course B; Stanford Math 51 by problem sets and exams that mix linear algebra with calculus; machine-learning courses (Stanford CS229, Cambridge Part II Machine Learning and Bayesian Inference) assume all of this and test it inside derivations.

**Typical tasks, and a method for each.**
- *Compute partial derivatives, gradients, directional derivatives or tangent planes.* Hold other variables constant; normalise direction vectors; write the tangent plane as $z = f + f_x\Delta x + f_y\Delta y$.
- *Use the chain rule*, often for a change of coordinates or a composed function. Draw the dependency tree, write one product of derivatives per path, add them. In matrix form, multiply Jacobians in the order of composition.
- *Find and classify critical points.* Solve $\nabla f = \mathbf{0}$ systematically (factorise; consider cases such as $x = 0$ separately), then form the Hessian at each point and apply the determinant or eigenvalue test. State "inconclusive" when $D = 0$ rather than guessing.
- *Lagrange multipliers.* Write $\nabla f = \lambda\nabla g$ and the constraint; eliminate $\lambda$ (often by dividing equations, after checking for zero cases); list all candidate points; evaluate $f$ at each; justify that a maximum and minimum exist (closed and bounded constraint set).
- *Double integrals.* Sketch the region; choose the order or coordinates that make the limits simple; include the Jacobian factor; check that the answer has a sensible sign and size.
- *ML-flavoured derivations*: the gradient of a loss such as $\|A\mathbf{x} - \mathbf{b}\|^2$ (it is $2A^{\mathsf T}(A\mathbf{x} - \mathbf{b})$) or of a log-likelihood, and the step-size condition for gradient descent.

**What markers look for.** Every case in a critical-point or Lagrange calculation considered (a lost case such as $x = 0$ is a lost answer); the test named with its result stated; correct limits with a sketch; and the Jacobian factor shown, not silently included.

# Worked examples
::: example d1 | Gradient, directional derivative and linear approximation
Let $f(x, y) = \sqrt{x^2 + y^2}$.

(a) Find $\nabla f(3, 4)$ and the maximum rate of increase of $f$ at $(3, 4)$.

(b) Find the directional derivative at $(3, 4)$ in the direction of $(1, -1)$.

(c) Use the linear approximation to estimate $f(3.1, 3.9)$.
--- solution
(a) $f_x = \frac{x}{\sqrt{x^2 + y^2}}$ and $f_y = \frac{y}{\sqrt{x^2 + y^2}}$, so $\nabla f(3, 4) = \left(\frac35, \frac45\right) = (0.6, 0.8)$. The maximum rate of increase is $\|\nabla f\| = \sqrt{0.36 + 0.64} = 1$, in the direction $(0.6, 0.8)$, straight away from the origin. (Distance from the origin increases at rate 1 when you move directly away from it, as it should.)

(b) Normalise: $\mathbf{u} = \frac{1}{\sqrt2}(1, -1)$. Then $D_{\mathbf{u}}f = \frac{1}{\sqrt2}(0.6 - 0.8) = -\frac{0.2}{\sqrt2} \approx -0.141$.

(c) $f(3.1, 3.9) \approx 5 + 0.6(0.1) + 0.8(-0.1) = 4.98$. The true value is $\sqrt{24.82} \approx 4.982$.

**Comment.** The step $(0.1, -0.1)$ in (c) is in the direction of (b), with length $0.1\sqrt2$; the predicted change $-0.02$ equals $0.1\sqrt2 \times D_{\mathbf{u}}f$, as it must.
:::

::: example d2 | Finding and classifying critical points
Find and classify the critical points of $f(x, y) = x^3 - 3x + y^2 - 2y$.
--- solution
$f_x = 3x^2 - 3$ and $f_y = 2y - 2$. Setting both to zero: $x = \pm1$ and $y = 1$. So the critical points are $(1, 1)$ and $(-1, 1)$.

The Hessian is $H = \begin{pmatrix} 6x & 0\\ 0 & 2\end{pmatrix}$.

At $(1, 1)$: $H = \begin{pmatrix} 6 & 0\\ 0 & 2\end{pmatrix}$, $D = 12 > 0$ and $f_{xx} = 6 > 0$: a **local minimum**, with $f(1, 1) = 1 - 3 + 1 - 2 = -3$.

At $(-1, 1)$: $H = \begin{pmatrix} -6 & 0\\ 0 & 2\end{pmatrix}$, $D = -12 < 0$: a **saddle point**, with $f(-1, 1) = -1 + 3 + 1 - 2 = 1$.

**Comment.** The minimum at $(1, 1)$ is only local: $f \to -\infty$ as $x \to -\infty$ because of the $x^3$ term, so $f$ has no global minimum. The Hessian test is a local statement.
:::

::: example d2 | Backpropagation for logistic regression
A logistic regression model predicts $a = \sigma(\mathbf{w}\cdot\mathbf{x} + b)$ with the cross-entropy loss $L = -[y\ln a + (1 - y)\ln(1 - a)]$. Show that $\dfrac{\partial L}{\partial z} = a - y$, where $z = \mathbf{w}\cdot\mathbf{x} + b$, and hence find $\nabla_{\mathbf{w}}L$ and $\partial L/\partial b$. Evaluate them for $\mathbf{w} = (1, -2)$, $b = 0.5$, $\mathbf{x} = (2, 1)$, $y = 1$.
--- solution
**Local derivatives.** $\frac{\partial L}{\partial a} = -\frac{y}{a} + \frac{1 - y}{1 - a}$, and $\frac{da}{dz} = \sigma'(z) = a(1 - a)$.

**Chain rule.** $\frac{\partial L}{\partial z} = \left(-\frac{y}{a} + \frac{1 - y}{1 - a}\right)a(1 - a) = -y(1 - a) + (1 - y)a = a - y.$

**Into the parameters.** $\frac{\partial z}{\partial w_i} = x_i$ and $\frac{\partial z}{\partial b} = 1$, so $\nabla_{\mathbf{w}}L = (a - y)\mathbf{x}$ and $\frac{\partial L}{\partial b} = a - y$.

**Numbers.** $z = 1(2) + (-2)(1) + 0.5 = 0.5$, so $a = \sigma(0.5) \approx 0.6225$ and $a - y \approx -0.3775$. Then $\nabla_{\mathbf{w}}L \approx (-0.755, -0.3775)$ and $\partial L/\partial b \approx -0.3775$.

**Comment.** The simplification $\partial L/\partial z = a - y$ ("prediction minus target") is why the sigmoid and cross-entropy are paired; the same happens for softmax with cross-entropy in multi-class networks. Gradient descent then moves $\mathbf{w}$ in the direction $+0.3775\,\mathbf{x}$, increasing $z$ and pushing $a$ towards the target 1.
:::

::: example d3 | Lagrange multipliers with three variables
A box with no lid is to have volume 32. Find the dimensions that minimise its surface area.
--- solution
Let the base be $x \times y$ and the height $z$. Minimise $S = xy + 2xz + 2yz$ subject to $V = xyz = 32$, with $x, y, z > 0$.

$\nabla S = (y + 2z,\ x + 2z,\ 2x + 2y)$ and $\nabla V = (yz,\ xz,\ xy)$. The Lagrange equations are
$$y + 2z = \lambda yz, \qquad x + 2z = \lambda xz, \qquad 2x + 2y = \lambda xy.$$
Multiply the first equation by $x$ and the second by $y$, so that both right-hand sides become $\lambda xyz$: $xy + 2xz = \lambda xyz = xy + 2yz$. Hence $2xz = 2yz$, and since $z > 0$, $x = y$. Next multiply the third equation by $z$: $2xz + 2yz = \lambda xyz$. Comparing with the second equation multiplied by $y$, $xy + 2yz = \lambda xyz$, gives $2xz = xy$, so $y = 2z$ (as $x > 0$).

So $x = y = 2z$. The constraint gives $(2z)(2z)z = 4z^3 = 32$, so $z = 2$ and $x = y = 4$. The surface area is $16 + 16 + 16 = 48$.

**Why this is a minimum.** As any dimension tends to 0 or to infinity (with $xyz = 32$), $S \to \infty$: if $x \to 0$ then $yz \to \infty$, and if $x \to \infty$ then $xy$ or $xz$ grows. So $S$ has a global minimum on the constraint surface, attained at a point satisfying the Lagrange equations, and $(4, 4, 2)$ is the only such point.

**Comment.** The trick of multiplying each equation by the "missing" variable so that every right-hand side becomes $\lambda xyz$ is standard for symmetric products. Here $\lambda = \frac{y + 2z}{yz} = \frac{8}{8} = 1$, which means that relaxing the volume to $32 + \delta$ increases the minimum area by about $\delta$.
:::

::: example d3 | Maximum entropy: the uniform distribution
Show that among all probability distributions $(p_1, \ldots, p_n)$ with every $p_i > 0$, the entropy $H(\mathbf{p}) = -\sum_{i=1}^n p_i\ln p_i$ is maximised by the uniform distribution, and find the maximum.
--- solution
Maximise $H$ subject to $g(\mathbf{p}) = \sum p_i = 1$.

$\frac{\partial H}{\partial p_i} = -\ln p_i - 1$ and $\frac{\partial g}{\partial p_i} = 1$. The Lagrange condition gives $-\ln p_i - 1 = \lambda$ for every $i$, so $\ln p_i = -1 - \lambda$, the same for every $i$. Hence all $p_i$ are equal, and the constraint forces $p_i = \frac1n$.

The value is $H = -\sum\frac1n\ln\frac1n = \ln n$.

**Why it is the maximum.** The Hessian of $H$ is diagonal with entries $-\frac{1}{p_i} < 0$, so $H$ is strictly concave on the region $p_i > 0$. A strictly concave function restricted to the (convex) set where $\sum p_i = 1$ has at most one stationary point, and it is the global maximum there. (Points with some $p_i = 0$ can be included by continuity, using $0\ln 0 = 0$, and give smaller values.)

**Comment.** In bits ($\log_2$), a uniform distribution on $n$ outcomes has entropy $\log_2 n$, the number of yes/no questions needed to identify the outcome. Adding a second constraint, a fixed mean $\sum p_i E_i = \bar E$, gives $p_i \propto e^{-\mu E_i}$: the Boltzmann (or softmax) distribution, derived in the information theory lesson.
:::

::: stretch | The optimal step size for gradient descent
Let $f(\mathbf{x}) = \frac12\mathbf{x}^{\mathsf T}A\mathbf{x}$ where $A$ is symmetric with eigenvalues $0 < m = \lambda_1 \le \cdots \le \lambda_n = M$, and run gradient descent with a fixed step $\eta$.

(a) Show that $\|\mathbf{x}_k\| \le \rho(\eta)^k\|\mathbf{x}_0\|$ where $\rho(\eta) = \max_i|1 - \eta\lambda_i|$, with equality possible.

(b) Show that $\rho(\eta) = \max(|1 - \eta m|, |1 - \eta M|)$, and find the $\eta$ that minimises it and the minimum value, in terms of $\kappa = M/m$.

(c) For $\kappa = 10$ and $\kappa = 100$, how many iterations guarantee $\|\mathbf{x}_k\| \le 10^{-6}\|\mathbf{x}_0\|$ at the optimal step?
--- solution
(a) $\mathbf{x}_{k+1} = (I - \eta A)\mathbf{x}_k$. Expand $\mathbf{x}_0 = \sum c_i\mathbf{v}_i$ in an orthonormal eigenbasis of $A$. Then $\mathbf{x}_k = \sum c_i(1 - \eta\lambda_i)^k\mathbf{v}_i$ and, by orthonormality,
$$\|\mathbf{x}_k\|^2 = \sum c_i^2(1 - \eta\lambda_i)^{2k} \le \rho^{2k}\sum c_i^2 = \rho^{2k}\|\mathbf{x}_0\|^2.$$
Equality holds if $\mathbf{x}_0$ is an eigenvector whose eigenvalue attains the maximum.

(b) $|1 - \eta\lambda|$ is a convex function of $\lambda$ (a V shape), so its maximum over $[m, M]$ is attained at an endpoint: $\rho(\eta) = \max(|1 - \eta m|, |1 - \eta M|)$. As $\eta$ increases from 0, $|1 - \eta m|$ decreases (while $\eta \le 1/m$) and $|1 - \eta M|$ eventually increases, so the maximum is smallest where they balance with opposite signs: $1 - \eta m = \eta M - 1$, giving
$$\eta^* = \frac{2}{m + M}, \qquad \rho^* = 1 - \frac{2m}{m + M} = \frac{M - m}{M + m} = \frac{\kappa - 1}{\kappa + 1}.$$

(c) We need $(\rho^*)^k \le 10^{-6}$, so $k \ge \frac{\ln 10^{-6}}{\ln\rho^*}$. For $\kappa = 10$, $\rho^* = \frac9{11}$ and $k \ge 68.8$, so 69 iterations. For $\kappa = 100$, $\rho^* = \frac{99}{101}$ and $k \ge 690.8$, so 691 iterations.

**Comment.** The iteration count grows roughly in proportion to $\kappa$ (since $\ln\frac{\kappa+1}{\kappa-1} \approx \frac{2}{\kappa}$, $k \approx \frac{\kappa}{2}\ln 10^6$). Momentum methods (heavy ball, Nesterov) improve this to about $\sqrt\kappa$, and preconditioning (Newton's method being the extreme case) attacks $\kappa$ itself. This analysis is the reason feature scaling matters in machine learning: badly scaled features make $\kappa$ large.
:::

# Common mistakes
- **Forgetting to normalise the direction** in a directional derivative: $\nabla f\cdot\mathbf{v}$ is the directional derivative only when $\|\mathbf{v}\| = 1$.
- **Assuming partial derivatives imply differentiability**, or even continuity: $\frac{xy}{x^2 + y^2}$ has both partials at the origin but is discontinuous there. Continuous partials are what guarantee differentiability.
- **Dropping a path in the chain rule.** Every route from input to output contributes a term; draw the dependency tree.
- **Multiplying Jacobians in the wrong order.** $J_{F\circ G} = J_F J_G$, with $J_F$ evaluated at $G(\mathbf{a})$.
- **Misreading the determinant test**: $D > 0$ alone does not mean minimum (check $f_{xx}$); $D = 0$ means inconclusive, not saddle.
- **Losing cases in Lagrange calculations** by dividing by a variable that might be zero, and forgetting to check boundary points or points where $\nabla g = \mathbf{0}$.
- **Assuming a Lagrange point is a maximum** without comparing values or arguing that an extremum exists.
- **Omitting the Jacobian factor** in a change of variables, above all the $r$ in polar coordinates.
- **Wrong limits** when reversing the order of a double integral: always redraw the region.
- **Choosing a learning rate above $2/\lambda_{\max}$** and concluding that gradient descent "does not work"; the divergence is predicted by the Hessian.

# Exam technique
- Begin every optimisation question by writing down $\nabla f$ (and $\nabla g$) neatly; most marks flow from correct first derivatives.
- When solving $\nabla f = \mathbf{0}$ or the Lagrange system, factorise rather than divide, and list cases explicitly ("Case $x = 0$: … Case $x \ne 0$: …").
- For classification, present a small table: point, $f_{xx}$, $D$, conclusion. It is quick to mark and hard to get wrong.
- In Lagrange questions, finish with a sentence justifying which point is the maximum or minimum: compare values on a closed bounded set, or argue behaviour at the boundary or at infinity.
- For double integrals, sketch the region and shade it; write the limits for both orders before choosing one.
- In ML derivations, check dimensions: a gradient with respect to $\mathbf{w} \in \mathbb{R}^n$ must be an $n$-vector. Dimension checking catches transposition errors instantly.

# Board notes
- **MIT 18.02 (Multivariable Calculus)**: Unit 2 covers functions of two variables, tangent approximation and optimisation (Part A), the chain rule, gradient and directional derivatives (Part B), and Lagrange multipliers with constrained differentials (Part C); Unit 3 Part A covers double integrals including polar coordinates and change of variables. Units 3 and 4 continue with line integrals, Green's theorem, flux and the divergence and Stokes theorems, which matter more for physics and graphics than for most of computer science.
- **Cambridge**: Natural Sciences Part IA Mathematics, taken by Computer Science students, covers differentiation of functions of several variables, differentials and the chain rule (Course A and B), double and triple integrals in Cartesian, cylindrical and spherical coordinates, and, in Course B, conditional stationary values and Lagrange multipliers. Part II *Machine Learning and Bayesian Inference* and *Deep Neural Networks* use all of it.
- **Stanford Math 51** teaches multivariable differential calculus inside linear algebra: the derivative as a matrix, the Hessian as a quadratic form, and gradient descent as an application.
- **Mathematics for Machine Learning** (Deisenroth, Faisal and Ong): Chapter 5 covers partial derivatives, gradients of vector- and matrix-valued functions, backpropagation and automatic differentiation, and multivariate Taylor series; Chapter 7 covers gradient descent, step sizes, momentum, constrained optimisation with Lagrange multipliers and convex optimisation.
- **A level**: no multivariable calculus is examined; Further Mathematics touches partial derivatives only in some optional mechanics contexts. Everything here is first-year university material.

# Connections
- *Single-variable calculus and series*: differentiability as linear approximation, the chain rule, Taylor's theorem and Newton's method, all generalised here.
- *Probability theory: random variables and distributions*: joint densities, the normal distribution's normalising constant, and transformations of random variables via the Jacobian.
- *Information theory and entropy*: the maximum-entropy calculation and the softmax distribution come from Lagrange multipliers.
- *Numerical methods and floating point*: finite-difference gradients, conditioning and the cost of Newton's method.
- Linear algebra: eigenvalues decide the Hessian test and the speed of gradient descent; determinants measure area scaling in change of variables.
- Machine learning: gradient descent, backpropagation, convexity of regression losses, KKT conditions in support vector machines.

# Summary
- Partial derivatives are slopes of slices; mixed partials commute when continuous (Clairaut). Partials alone do not give differentiability.
- $f$ is differentiable at $\mathbf{a}$ if $f(\mathbf{a} + \mathbf{h}) = f(\mathbf{a}) + \nabla f\cdot\mathbf{h} + o(\|\mathbf{h}\|)$. Then $D_{\mathbf{u}}f = \nabla f\cdot\mathbf{u}$; the gradient is the direction of steepest ascent, with rate $\|\nabla f\|$, and is normal to level sets.
- Chain rule: $J_{F\circ G} = J_F J_G$; add one product per path. Backpropagation evaluates it from the output backwards at roughly the cost of one forward pass.
- Second-order Taylor: $f(\mathbf{a} + \mathbf{h}) \approx f + \nabla f\cdot\mathbf{h} + \frac12\mathbf{h}^{\mathsf T}H\mathbf{h}$. At a critical point: all eigenvalues positive gives a minimum, all negative a maximum, mixed signs a saddle; in 2D use $D = f_{xx}f_{yy} - f_{xy}^2$.
- Gradient descent on a quadratic multiplies each eigencomponent by $1 - \eta\lambda$: needs $\eta < 2/\lambda_{\max}$; best rate $\frac{\kappa - 1}{\kappa + 1}$ at $\eta = \frac{2}{\lambda_{\min} + \lambda_{\max}}$.
- Lagrange: at a constrained extremum $\nabla f = \lambda\nabla g$ (level curve tangent to constraint); $\lambda = dM/dc$.
- Double integrals by Fubini; change variables with $|\det J|$; polar $dA = r\,dr\,d\theta$; $\int e^{-x^2}dx = \sqrt\pi$.

# Sources
- MIT OpenCourseWare 18.02SC *Multivariable Calculus* (Fall 2010): Unit 2 Part A (functions of two variables, tangent approximation and optimisation, including the second derivative test), Part B (chain rule, gradient and directional derivatives) and Part C (Lagrange multipliers and constrained differentials: Session 39, statement and example, and Session 40, proof of Lagrange multipliers); Unit 3 Part A (double integrals, polar coordinates, change of variables).
- G. Strang, *Calculus* (MIT OpenCourseWare RES.18-001, free online textbook), Chapter 13 (partial derivatives: tangent planes, directional derivatives and gradients, the chain rule, maxima and minima, constraints and Lagrange multipliers) and Chapter 14 (multiple integrals, polar coordinates, change of variables).
- M. P. Deisenroth, A. A. Faisal and C. S. Ong, *Mathematics for Machine Learning* (Cambridge University Press, 2020; free PDF from the authors), Chapter 5 (vector calculus: partial differentiation and gradients, gradients of vector-valued functions, backpropagation and automatic differentiation, higher-order derivatives, multivariate Taylor series) and Chapter 7 (continuous optimisation: gradient descent, step size, momentum, constrained optimisation and Lagrange multipliers, convex optimisation).
- University of Cambridge, Natural Sciences Tripos Part IA Mathematics schedules (Courses A and B: partial differentiation, multiple integrals, Lagrange multipliers), the course taken by Cambridge Computer Science students.
- Stanford University, Math 51 (*Linear Algebra, Multivariable Calculus, and Modern Applications*) course description, for the treatment of the derivative as a matrix and gradient descent as an application.
- Grant Sanderson (3Blue1Brown), *Essence of Calculus*, for the visual view of derivatives used in the slice and tangent visuals.
- Every number in this lesson (the partial derivatives and their values, the linear approximation of $\sqrt{x^2 + y^2}$, the directional derivatives, the chain-rule value at $\pi/4$, the backpropagation values checked by central differences and the loss after one step, the critical points and Hessians, the gradient-descent iterates and iteration counts for $\kappa = 10$ and $100$, the Lagrange solutions, the box dimensions, the logistic-regression gradient, the double integrals, the Gaussian integral, the disc probabilities and the finite-difference errors) was checked by running Python, with SymPy for symbolic derivatives and integrals and NumPy for the iterations.

# Retrieval
Q: Define the partial derivative $f_x(a, b)$ as a limit.
A: $\lim_{h \to 0}\frac{f(a + h, b) - f(a, b)}{h}$: the derivative of the slice $x \mapsto f(x, b)$ at $x = a$.

Q: State Clairaut's theorem with its hypothesis.
A: If $f_{xy}$ and $f_{yx}$ exist and are continuous near a point, they are equal there.

Q: Formula for the directional derivative, and its condition.
A: $D_{\mathbf{u}}f = \nabla f\cdot\mathbf{u}$, for a unit vector $\mathbf{u}$ and differentiable $f$.

Q: In which direction does $f$ increase fastest, and at what rate?
A: In the direction of $\nabla f$, at rate $\|\nabla f\|$ (by Cauchy–Schwarz).

Q: Chain rule in Jacobian form.
A: $J_{F\circ G}(\mathbf{a}) = J_F(G(\mathbf{a}))\,J_G(\mathbf{a})$.

Q: Why is backpropagation efficient?
A: It applies the chain rule from the output backwards, visiting each edge once, so the full gradient of a scalar loss costs about as much as one forward evaluation.

Q: The 2D second-derivative test.
A: $D = f_{xx}f_{yy} - f_{xy}^2$: $D > 0, f_{xx} > 0$ minimum; $D > 0, f_{xx} < 0$ maximum; $D < 0$ saddle; $D = 0$ inconclusive.

Q: Condition for gradient descent to converge on a quadratic, and the best rate.
A: $0 < \eta < 2/\lambda_{\max}$; best rate $\frac{\kappa - 1}{\kappa + 1}$ at $\eta = \frac{2}{\lambda_{\min} + \lambda_{\max}}$.

Q: The Lagrange condition and its geometric meaning.
A: $\nabla f = \lambda\nabla g$ (with $g = c$): the level set of $f$ is tangent to the constraint.

Q: Area element in polar coordinates, and why.
A: $dA = r\,dr\,d\theta$, since the Jacobian determinant of $(r, \theta) \mapsto (r\cos\theta, r\sin\theta)$ is $r$.

Q: Value of $\int_{-\infty}^\infty e^{-x^2}dx$.
A: $\sqrt\pi$, by squaring and switching to polar coordinates.

# Questions
::: q mcq d1 id=mvc-01 sec=1
Which algorithm is described as "the multivariable chain rule organised carefully"?
- [ ] Gradient descent
- [x] Backpropagation
- [ ] Newton's method
- [ ] Lagrange multipliers
--- explanation
Backpropagation computes the gradient of a loss by applying the chain rule backwards through the computation graph. Gradient descent uses that gradient to update weights but does not compute it; Newton's method also needs the Hessian; Lagrange multipliers handle constraints.
:::

::: q numeric d1 id=mvc-02 sec=2 answer=11 tol=0
For $f(x, y) = x^3 + 2xy^2 - 4y$, find $f_x(1, 2)$.
--- explanation
$f_x = 3x^2 + 2y^2$, so $f_x(1, 2) = 3 + 8 = 11$.
:::

::: q mcq d2 id=mvc-03 sec=2
For $f(x, y) = e^{xy}$, which is $f_{xy}$?
- [ ] $y^2e^{xy}$
- [ ] $xye^{xy}$
- [x] $(1 + xy)e^{xy}$
- [ ] $e^{xy}$
--- explanation
$f_x = ye^{xy}$, then $\frac{\partial}{\partial y}(ye^{xy}) = e^{xy} + xye^{xy}$ by the product rule. $y^2e^{xy}$ is $f_{xx}$; the other options drop a term of the product rule.
:::

::: q mcq d2 id=mvc-04 sec=2
The function $f(x, y) = \frac{xy}{x^2 + y^2}$ with $f(0, 0) = 0$ has $f_x(0, 0) = f_y(0, 0) = 0$. What does this example show?
- [ ] That $f$ is differentiable at the origin.
- [x] That a function can have both partial derivatives at a point without being continuous there.
- [ ] That Clairaut's theorem fails.
- [ ] That the gradient at the origin is undefined.
--- explanation
Along $y = x$ the function is $\frac12$, so it is not continuous (and hence not differentiable) at the origin, even though the partials, which only look along the axes, exist and equal 0. The gradient as a vector of partials is $(0, 0)$; Clairaut's theorem is about mixed second partials and is not involved.
:::

::: q numeric d2 id=mvc-05 sec=3 answer=6 tol=0.0001
For $f(x, y) = x^2 + 3y^2$, find the directional derivative at $(1, 1)$ in the direction of the vector $(3, 4)$.
--- explanation
$\nabla f(1, 1) = (2, 6)$ and the unit vector is $(0.6, 0.8)$, so $D_{\mathbf{u}}f = 1.2 + 4.8 = 6$. Using $(3, 4)$ without normalising would give 30.
:::

::: q mcq d2 id=mvc-06 sec=3
At a point where $\nabla f = (3, -4)$, in which direction is the rate of change of $f$ zero?
- [ ] $(3, -4)$
- [ ] $(-3, 4)$
- [x] $(4, 3)$
- [ ] $(1, 1)$
--- explanation
The rate is zero perpendicular to the gradient: $(3, -4)\cdot(4, 3) = 0$. $(3, -4)$ is steepest ascent, $(-3, 4)$ steepest descent, and $(3, -4)\cdot(1, 1) = -1 \ne 0$.
:::

::: q numeric d2 id=mvc-07 sec=3 answer=4.98 tol=0.001
Use the tangent-plane approximation of $f(x, y) = \sqrt{x^2 + y^2}$ at $(3, 4)$ to estimate $f(3.1, 3.9)$.
--- explanation
$5 + 0.6(0.1) + 0.8(-0.1) = 4.98$. The true value is about $4.98197$.
:::

::: q mcq d2 id=mvc-08 sec=3
Why is the central difference $\frac{f(x + h) - f(x - h)}{2h}$ preferred to the forward difference for checking gradients?
- [ ] It needs fewer function evaluations.
- [x] Its error is $O(h^2)$ rather than $O(h)$, because the $h^2$ terms of the Taylor expansions cancel.
- [ ] It is exact for every polynomial.
- [ ] It avoids floating-point rounding entirely.
--- explanation
Subtracting the expansions of $f(x \pm h)$ cancels the even-order terms, leaving error $\frac{h^2}{6}f'''$. It is not cheaper: it needs two new evaluations per coordinate, where the forward difference needs one if $f(x)$ is reused. It is exact only for polynomials up to degree 2; rounding still matters for very small $h$.
:::

::: q numeric d2 id=mvc-09 sec=4 answer=-0.3536 tol=0.001
Let $z = x^2y$ with $x = \cos t$ and $y = \sin t$. Find $\frac{dz}{dt}$ at $t = \pi/4$.
--- explanation
$\frac{dz}{dt} = 2xy(-\sin t) + x^2\cos t = \cos t(1 - 3\sin^2t)$. At $\pi/4$: $\frac{\sqrt2}{2}(1 - 1.5) = -\frac{\sqrt2}{4} \approx -0.3536$.
:::

::: q mcq d2 id=mvc-10 sec=4
$\mathbf{G} : \mathbb{R}^3 \to \mathbb{R}^2$ and $f : \mathbb{R}^2 \to \mathbb{R}$. What is the shape of the Jacobian of $f\circ\mathbf{G}$, and how is it formed?
- [ ] $3 \times 1$, as $J_G J_f$
- [x] $1 \times 3$, as $J_f(\mathbf{G}(\mathbf{a}))\,J_G(\mathbf{a})$, a $(1 \times 2)$ times $(2 \times 3)$ product
- [ ] $2 \times 3$, equal to $J_G$
- [ ] $1 \times 2$, equal to $J_f$
--- explanation
The composite maps $\mathbb{R}^3 \to \mathbb{R}$, so its Jacobian is $1 \times 3$ (the gradient as a row). The chain rule multiplies the outer derivative on the left: $(1 \times 2)(2 \times 3)$. $J_GJ_f$ is $(2 \times 3)(1 \times 2)$, which is not even defined.
:::

::: q numeric d2 id=mvc-11 sec=4 answer=-0.5 tol=0.0001
In the neuron of the lesson ($z = wx + b$, $a = \sigma(z)$, $L = (a - y)^2$ with $w = 0.5$, $b = -1$, $x = 2$, $y = 1$), what is $\partial L/\partial w$?
--- explanation
$z = 0$, $a = 0.5$, $\partial L/\partial a = -1$, $\partial a/\partial z = 0.25$, $\partial z/\partial w = x = 2$, so $\partial L/\partial w = -1 \times 0.25 \times 2 = -0.5$.
:::

::: q mcq d3 id=mvc-12 sec=4
A network computes a scalar loss from $n = 10^6$ parameters. Why is reverse mode (backpropagation) used rather than forward mode automatic differentiation?
- [ ] Forward mode gives wrong answers for non-linear functions.
- [x] Reverse mode gets all $n$ partial derivatives of one output in a single backward pass, while forward mode needs one pass per input.
- [ ] Reverse mode avoids storing intermediate values.
- [ ] Forward mode cannot handle the sigmoid function.
--- explanation
Forward mode propagates the derivative with respect to one input at a time, so it would need about $10^6$ passes. Reverse mode suits many inputs and one output. Both modes are exact and handle any differentiable operation; reverse mode in fact **does** store the forward pass's intermediate values, which is its memory cost.
:::

::: q mcq d1 id=mvc-13 sec=5
At a critical point $f_{xx} = 4$, $f_{yy} = 1$ and $f_{xy} = 3$. What kind of point is it?
- [ ] Local minimum, because $f_{xx} > 0$.
- [ ] Local maximum.
- [x] Saddle point.
- [ ] The test is inconclusive.
--- explanation
$D = 4 \times 1 - 9 = -5 < 0$, so it is a saddle. $f_{xx} > 0$ matters only when $D > 0$. The test is inconclusive only when $D = 0$.
:::

::: q numeric d2 id=mvc-14 sec=5 answer=-3 tol=0
Find the minimum value of $f(x, y) = x^2 + xy + y^2 - 3x$.
--- explanation
$\nabla f = (2x + y - 3, x + 2y) = \mathbf{0}$ gives $(x, y) = (2, -1)$. The Hessian $\begin{pmatrix}2 & 1\\1 & 2\end{pmatrix}$ has eigenvalues 1 and 3, so $f$ is strictly convex and this is the global minimum: $f(2, -1) = 4 - 2 + 1 - 6 = -3$.
:::

::: q mcq d2 id=mvc-15 sec=5
Why is every critical point of a convex differentiable function a global minimum?
- [ ] Because convex functions have exactly one critical point.
- [x] Because $f(\mathbf{y}) \ge f(\mathbf{x}) + \nabla f(\mathbf{x})\cdot(\mathbf{y} - \mathbf{x})$, so $\nabla f(\mathbf{x}) = \mathbf{0}$ gives $f(\mathbf{y}) \ge f(\mathbf{x})$ for all $\mathbf{y}$.
- [ ] Because the Hessian of a convex function is the identity.
- [ ] Because gradient descent always converges in one step on convex functions.
--- explanation
The first-order characterisation of convexity says the tangent plane lies below the graph. A convex function can have many critical points (a flat-bottomed valley), all of them global minima; its Hessian is positive semidefinite, not the identity; and gradient descent generally needs many steps.
:::

::: q mcq d2 id=mvc-16 sec=6
Gradient descent on $f(x, y) = \frac12(x^2 + 10y^2)$ uses step size $\eta = 0.15$. What happens to the $y$ coordinate?
- [ ] It is multiplied by $0.85$ each step and decreases smoothly.
- [x] It is multiplied by $-0.5$ each step: it shrinks while alternating in sign.
- [ ] It is multiplied by $-1.5$ each step and diverges.
- [ ] It becomes 0 after one step.
--- explanation
The factor is $1 - \eta\lambda = 1 - 0.15 \times 10 = -0.5$. The factor $0.85$ applies to $x$ (eigenvalue 1); $-1.5$ would need $\eta = 0.25$; one-step convergence needs $\eta = 0.1$.
:::

::: q numeric d2 id=mvc-17 sec=6 answer=0.2 tol=0.0001
For gradient descent on a quadratic whose Hessian has eigenvalues 1 and 10, what is the supremum of step sizes for which it converges from every starting point?
--- explanation
Convergence needs $|1 - \eta\lambda| < 1$ for every eigenvalue, i.e. $\eta < 2/\lambda_{\max} = 0.2$.
:::

::: q numeric d3 id=mvc-18 sec=6 answer=691 tol=0
At the optimal fixed step size, how many gradient descent iterations guarantee a reduction of the error by a factor of $10^6$ on a quadratic with condition number $\kappa = 100$?
--- explanation
$\rho^* = \frac{99}{101}$, and $k \ge \frac{\ln 10^{-6}}{\ln(99/101)} \approx 690.8$, so 691.
:::

::: q mcq d2 id=mvc-19 sec=7
At a constrained maximum of $f$ on the curve $g(x, y) = c$ (with $\nabla g \ne \mathbf{0}$), which statement is true?
- [ ] $\nabla f = \mathbf{0}$.
- [ ] $\nabla f$ is perpendicular to $\nabla g$.
- [x] $\nabla f$ is parallel to $\nabla g$, so the level curve of $f$ is tangent to the constraint curve.
- [ ] $\nabla g = \mathbf{0}$.
--- explanation
Both gradients are perpendicular to the constraint curve there, so they are parallel: $\nabla f = \lambda\nabla g$. $\nabla f$ need not vanish (the unconstrained function may keep increasing off the curve); "perpendicular to $\nabla g$" would mean $\nabla f$ is tangent to the curve, so $f$ could still increase along it.
:::

::: q numeric d2 id=mvc-20 sec=7 answer=2 tol=0
Find the maximum of $xy$ on the ellipse $x^2 + 4y^2 = 8$.
--- explanation
Lagrange gives $y = 2\lambda x$, $x = 8\lambda y$, so $\lambda = \pm\frac14$. With $\lambda = \frac14$, $y = x/2$ and $2x^2 = 8$: points $(2, 1)$ and $(-2, -1)$, $f = 2$. The other two points give $-2$. The ellipse is closed and bounded, so the maximum is 2.
:::

::: q numeric d2 id=mvc-21 sec=8 answer=0.0416667 tol=0.0001
Evaluate $\iint_T xy\,dA$ over the triangle $T$ with vertices $(0, 0)$, $(1, 0)$, $(0, 1)$.
--- explanation
$\int_0^1\int_0^{1-x}xy\,dy\,dx = \int_0^1\frac{x(1 - x)^2}{2}dx = \frac12\left(\frac12 - \frac23 + \frac14\right) = \frac1{24} \approx 0.04167$.
:::

::: q mcq d2 id=mvc-22 sec=8
Why does the area element in polar coordinates include a factor $r$?
- [ ] Because $r$ is always positive.
- [x] Because the Jacobian determinant of $(r, \theta) \mapsto (r\cos\theta, r\sin\theta)$ is $r$: a small $dr \times d\theta$ rectangle maps to a region of area about $r\,dr\,d\theta$.
- [ ] Because $x^2 + y^2 = r^2$.
- [ ] It is a convention that makes integrals easier but could be omitted.
--- explanation
An arc of angle $d\theta$ at radius $r$ has length $r\,d\theta$, so the patch has area about $r\,dr\,d\theta$; the determinant confirms it. Omitting it gives wrong answers (the area of the unit disc would come out as $2\pi$ instead of $\pi$).
:::

::: q numeric d3 id=mvc-23 sec=8 answer=0.8647 tol=0.0005
$X$ and $Y$ are independent standard normal random variables. Find $\Pr[X^2 + Y^2 \le 4]$.
--- explanation
In polar coordinates, $\int_0^{2\pi}\int_0^2\frac{1}{2\pi}e^{-r^2/2}r\,dr\,d\theta = 1 - e^{-2} \approx 0.8647$.
:::

::: q mcq d1 id=mvc-24 sec=9
In a Lagrange multiplier question you reach $x = 16\lambda^2 x$. What should you do next?
- [ ] Divide by $x$ to get $\lambda = \pm\frac14$ and continue.
- [x] Consider the case $x = 0$ separately (and check whether it satisfies the constraint), then take $\lambda^2 = \frac1{16}$ for $x \ne 0$.
- [ ] Conclude that $x = 0$ is the only solution.
- [ ] Set $\lambda = 0$.
--- explanation
Dividing by $x$ silently loses the case $x = 0$, which markers penalise; here $x = 0$ forces $y = 0$, which is not on the ellipse, so it is rejected, but that must be shown. $x = 0$ is not the only solution, and $\lambda = 0$ would force $\nabla f = \mathbf{0}$.
:::

::: q written d2 id=mvc-25 sec=5 marks=6
Find and classify all critical points of $f(x, y) = x^3 + y^3 - 3xy$.
--- markscheme
- M1: $f_x = 3x^2 - 3y$, $f_y = 3y^2 - 3x$.
- M1: substitutes $y = x^2$ into $y^2 = x$ to get $x^4 = x$.
- A1: critical points $(0, 0)$ and $(1, 1)$ only (real solutions).
- M1: Hessian $\begin{pmatrix}6x & -3\\-3 & 6y\end{pmatrix}$, $D = 36xy - 9$.
- A1: at $(0, 0)$, $D = -9 < 0$: saddle.
- A1: at $(1, 1)$, $D = 27 > 0$, $f_{xx} = 6 > 0$: local minimum, $f = -1$.
--- model
$f_x = 3x^2 - 3y = 0$ gives $y = x^2$; $f_y = 3y^2 - 3x = 0$ gives $x = y^2 = x^4$. So $x(x^3 - 1) = 0$, and the real solutions are $x = 0$ and $x = 1$, giving $(0, 0)$ and $(1, 1)$.

The Hessian is $\begin{pmatrix}6x & -3\\-3 & 6y\end{pmatrix}$ with $D = 36xy - 9$.

At $(0, 0)$: $D = -9 < 0$, a saddle point.

At $(1, 1)$: $D = 27 > 0$ and $f_{xx} = 6 > 0$, a local minimum with $f(1, 1) = 1 + 1 - 3 = -1$.
--- explanation
The minimum is local only: along $y = x \to -\infty$, $f = 2x^3 - 3x^2 \to -\infty$.
:::

::: q written d3 id=mvc-26 sec=7 marks=6
Use Lagrange multipliers to find the point on the plane $x + 2y + 2z = 9$ closest to the origin, and the minimum distance. Explain why your point is a minimum.
--- markscheme
- B1: minimises $f = x^2 + y^2 + z^2$ (the squared distance) subject to $g = x + 2y + 2z = 9$, explaining that squaring preserves the minimiser.
- M1: $\nabla f = \lambda\nabla g$: $2x = \lambda$, $2y = 2\lambda$, $2z = 2\lambda$.
- A1: $(x, y, z) = (\lambda/2, \lambda, \lambda)$.
- M1: substitutes into the constraint: $\frac{\lambda}{2} + 4\lambda = 9$, so $\lambda = 2$.
- A1: point $(1, 2, 2)$, distance $3$.
- B1: justification: $f \to \infty$ far away on the plane, so a minimum exists and must be the unique Lagrange point (or: the solution is along the normal vector $(1, 2, 2)$).
--- model
Minimise $f = x^2 + y^2 + z^2$ (the square of the distance, which has the same minimiser) subject to $x + 2y + 2z = 9$. The Lagrange equations $2x = \lambda$, $2y = 2\lambda$, $2z = 2\lambda$ give $(x, y, z) = (\frac\lambda2, \lambda, \lambda)$. Substituting, $\frac\lambda2 + 2\lambda + 2\lambda = 9$, so $\lambda = 2$ and the point is $(1, 2, 2)$, at distance $\sqrt{1 + 4 + 4} = 3$.

On the plane, $f \to \infty$ as $\|(x, y, z)\| \to \infty$, so $f$ attains a minimum on the plane, and since $(1, 2, 2)$ is the only point satisfying the Lagrange conditions, it is the minimum.
--- explanation
The point is a multiple of the normal vector $(1, 2, 2)$, as geometry predicts, and the distance agrees with the formula $\frac{|9|}{\sqrt{1 + 4 + 4}} = 3$.
:::

::: q written d3 id=mvc-27 sec=8 marks=5
(a) Show that the Jacobian determinant of the polar map $x = r\cos\theta$, $y = r\sin\theta$ is $r$.

(b) Hence evaluate $I = \int_{-\infty}^\infty e^{-x^2}dx$, explaining each step.
--- markscheme
- B1: $\det\begin{pmatrix}\cos\theta & -r\sin\theta\\ \sin\theta & r\cos\theta\end{pmatrix} = r(\cos^2\theta + \sin^2\theta) = r$.
- M1: writes $I^2 = \iint_{\mathbb{R}^2}e^{-(x^2 + y^2)}dx\,dy$ (product of two copies, Fubini).
- M1: converts to polar with $dA = r\,dr\,d\theta$.
- M1: evaluates $\int_0^\infty re^{-r^2}dr = \frac12$.
- A1: $I^2 = \pi$ and $I = \sqrt\pi$ (positive since the integrand is positive).
--- model
(a) The Jacobian matrix is $\begin{pmatrix}\partial x/\partial r & \partial x/\partial\theta\\ \partial y/\partial r & \partial y/\partial\theta\end{pmatrix} = \begin{pmatrix}\cos\theta & -r\sin\theta\\ \sin\theta & r\cos\theta\end{pmatrix}$, with determinant $r\cos^2\theta + r\sin^2\theta = r$.

(b) $I^2 = \left(\int e^{-x^2}dx\right)\left(\int e^{-y^2}dy\right) = \iint_{\mathbb{R}^2}e^{-(x^2 + y^2)}\,dx\,dy$ by Fubini. In polar coordinates, using (a), this is $\int_0^{2\pi}\int_0^\infty e^{-r^2}r\,dr\,d\theta = 2\pi\left[-\frac12e^{-r^2}\right]_0^\infty = 2\pi\cdot\frac12 = \pi$. Since $I > 0$, $I = \sqrt\pi$.
--- explanation
The factor $r$ from the Jacobian makes $re^{-r^2}$ an exact derivative, which is the whole trick.
:::

::: q mcq d2 id=mvc-28 sec=2 kind=detail
What hypothesis does Clairaut's theorem need for $f_{xy} = f_{yx}$?
- [ ] That $f$ is a polynomial.
- [ ] That $f$ has a critical point there.
- [x] That the mixed partials exist and are continuous near the point.
- [ ] None: mixed partials are always equal.
--- explanation
Continuity of the mixed partials is the condition; there are functions, such as $\frac{xy(x^2 - y^2)}{x^2 + y^2}$, whose mixed partials at the origin differ ($-1$ and $1$). Polynomials satisfy the hypothesis but it is far more general.
:::

::: q numeric d2 id=mvc-29 sec=3 kind=detail answer=6.3246 tol=0.001
What is the maximum rate of increase of $f(x, y) = x^2 + 3y^2$ at $(1, 1)$ (the value quoted in the lesson)?
--- explanation
$\|\nabla f\| = \|(2, 6)\| = \sqrt{40} \approx 6.3246$, attained in the direction of $(2, 6)$.
:::

::: q mcq d2 id=mvc-30 sec=4 kind=detail
In the backpropagation example, which identity for the sigmoid was used?
- [ ] $\sigma'(z) = \sigma(z)^2$
- [x] $\sigma'(z) = \sigma(z)(1 - \sigma(z))$
- [ ] $\sigma'(z) = 1 - \sigma(z)^2$
- [ ] $\sigma'(z) = e^{-z}$
--- explanation
Differentiating $(1 + e^{-z})^{-1}$ gives $\frac{e^{-z}}{(1 + e^{-z})^2} = \sigma(1 - \sigma)$. $1 - \tanh^2$ is the derivative of $\tanh$, a different activation.
:::

::: q mcq d2 id=mvc-31 sec=5 kind=detail
At a critical point the Hessian has eigenvalues $2$ and $0$. What can you conclude?
- [ ] It is a local minimum.
- [ ] It is a saddle point.
- [x] Nothing from the second-derivative test: it is inconclusive and higher-order terms decide.
- [ ] It is a local maximum.
--- explanation
A zero eigenvalue means the quadratic form is flat in one direction, where cubic or quartic terms decide. $x^2 + y^4$ (minimum) and $x^2 + y^3$ (not an extremum) both have this Hessian at the origin.
:::

::: q numeric d2 id=mvc-32 sec=6 kind=detail answer=0.1818 tol=0.001
What is the optimal fixed step size for gradient descent when the Hessian eigenvalues are 1 and 10?
--- explanation
$\eta^* = \frac{2}{\lambda_{\min} + \lambda_{\max}} = \frac{2}{11} \approx 0.1818$, giving rate $\frac{9}{11}$.
:::

::: q mcq d2 id=mvc-33 sec=7 kind=detail
What does the Lagrange multiplier $\lambda$ measure at the optimum?
- [ ] The value of $f$ at the optimum.
- [x] The rate of change of the optimal value with respect to the constraint level $c$ (the shadow price).
- [ ] The distance from the optimum to the constraint.
- [ ] Nothing: it is only an auxiliary unknown.
--- explanation
$\frac{dM}{dc} = \lambda$. In the box example $\lambda = 1$, so increasing the volume by a small $\delta$ increases the minimum area by about $\delta$.
:::

::: q numeric d2 id=mvc-34 sec=8 kind=detail answer=3.3333 tol=0.001
Evaluate $\displaystyle\int_0^2\int_0^1(x^2 + y^2)\,dx\,dy$ (the example in the lesson).
--- explanation
Inner: $\frac13 + y^2$. Outer: $\int_0^2(\frac13 + y^2)dy = \frac23 + \frac83 = \frac{10}{3} \approx 3.3333$.
:::
