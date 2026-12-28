---
id: ds.mathematics-for-machine-learning.calculus-and-gradients
title: Calculus and gradients
version: 1
updated: 2026-12-28
minutes: 120
---
# Objectives
- Explain why training a machine learning model is a calculus problem: choosing parameters that make a differentiable loss small.
- Differentiate the functions that appear in models (polynomials, exponentials, logarithms, the sigmoid, tanh) with the product, quotient and chain rules, and use the derivative as the best linear approximation.
- Compute partial derivatives and gradients, prove that the gradient is the direction of steepest ascent and is perpendicular to level sets, and compute directional derivatives.
- Build Jacobians and apply the multivariable chain rule in matrix form.
- Derive the gradients of the mean squared error and the logistic (cross-entropy) loss, in both component and vector form.
- Use the Hessian and the second-order Taylor expansion to classify critical points and recognise convex functions.
- Trace backpropagation on a computational graph by hand, explain why reverse-mode automatic differentiation is efficient for losses, and verify any gradient with central finite differences.

# Prerequisites
- A-level differentiation: the derivatives of $x^n$, $e^x$, $\ln x$, $\sin x$, and the product, quotient and chain rules.
- Vectors, matrices and the dot product, as in the lesson on linear algebra for data (shapes, $X^\top X$, least squares).
- Basic Python and NumPy.

# Why gradients drive machine learning
Almost every model you will train is fitted the same way. You choose a family of functions with adjustable numbers, the **parameters** (the weights of a linear regression, the millions of weights of a neural network). You choose a **loss**, a single number that measures how badly the model fits the data (mean squared error, cross-entropy). Then you search for the parameters that make the loss small.

For a model with two parameters you could draw the loss as a landscape and look for the lowest valley. With a million parameters you cannot draw anything, and you cannot try every combination: even ten values for each of a million parameters gives $10^{1{,}000{,}000}$ combinations. What you can do is stand at the current parameters and ask: **which direction is downhill, and how steep is it?** The answer to that question is the **gradient**, the vector of partial derivatives of the loss with respect to every parameter. Gradient descent takes a small step against the gradient, recomputes it, and repeats. Every modern deep learning library is, at heart, a machine for computing gradients quickly and correctly.

Three ideas from calculus carry most of the weight.

1. **The derivative is the best linear approximation.** Near any point, a smooth function looks like a straight line (in many dimensions, a flat plane). The gradient describes that plane. This is why small steps against the gradient reduce the loss.
2. **The chain rule composes derivatives.** A neural network is a long composition of simple functions. The chain rule says the derivative of the composition is the product of the derivatives of the pieces. Backpropagation is the chain rule, organised so that no work is repeated.
3. **Second derivatives describe curvature.** The Hessian tells you whether a flat point is a minimum, a maximum or a saddle, and how large a step you can safely take. Convex losses, whose Hessians are positive semidefinite everywhere, have no bad local minima.

This lesson follows Chapter 5 (Vector Calculus) of *Mathematics for Machine Learning* by Deisenroth, Faisal and Ong. In university data science and machine learning modules it is examined through gradient derivations ("derive the gradient of the logistic loss"), hand traces of backpropagation, and short questions on Hessians, convexity and numerical checking. The next lesson in this unit, on optimisation and gradient descent, builds the algorithms; this one builds the derivatives they need.

Pause and predict: if the gradient of the loss at the current parameters is exactly the zero vector, what can you say, and what can you not say, about whether you have found the best parameters?

# The derivative: limits, rules and linear approximation
**Definition.** The derivative of $f$ at $x$ is

$$f'(x) = \lim_{h \to 0}\frac{f(x + h) - f(x)}{h},$$

when the limit exists. Geometrically it is the slope of the tangent line; numerically it is the rate of change of the output per unit change of the input.

**The linear approximation.** Rearranging the definition: for small $h$,

$$f(x + h) \approx f(x) + f'(x)\,h,$$

with an error that shrinks faster than $h$. More precisely, $f(x + h) = f(x) + f'(x)h + o(h)$, where $o(h)$ means a quantity that divided by $h$ tends to 0. This is the one-dimensional version of the idea that makes gradient descent work: if $f'(x) > 0$, moving left ($h < 0$) decreases $f$, at least for small steps.

::: viz plot x=-2.5:2.5 y=-5:5 | The curve $y = x^3 - 2x$ and its tangent line at $x = a$. Drag a and watch the tangent: it hugs the curve near the point of contact and drifts away further out, which is what "best linear approximation" means. Find the two values of a where the tangent is horizontal (they are $\pm\sqrt{2/3} \approx \pm 0.816$): at those points the derivative is zero, and a gradient method would stop there even though neither is the lowest point on the curve.
y = x^3 - 2*x
y = (3*a^2 - 2)*(x - a) + a^3 - 2*a
param a = 1 [-2, 2]
:::

**Rules.** From the definition you can prove the standard rules, which you already use:

- **Linearity:** $(af + bg)' = af' + bg'$.
- **Product rule:** $(fg)' = f'g + fg'$.
- **Quotient rule:** $(f/g)' = (f'g - fg')/g^2$.
- **Chain rule:** $(f \circ g)'(x) = f'(g(x))\,g'(x)$.

*Why the chain rule holds.* Write $u = g(x)$. A small change $h$ in $x$ changes $u$ by $\Delta u \approx g'(x)h$, and that changes $f$ by approximately $f'(u)\Delta u \approx f'(u)g'(x)h$. Dividing by $h$ and letting $h \to 0$ gives the rule. (The careful proof handles the case where $\Delta u = 0$ for small $h$ by using the linear-approximation form: $f(u + k) = f(u) + f'(u)k + o(k)$ with $k = g(x + h) - g(x) = g'(x)h + o(h)$, which substitutes cleanly.) In words: **rates multiply along a chain**. If $u$ changes 3 times as fast as $x$, and $f$ changes 2 times as fast as $u$, then $f$ changes 6 times as fast as $x$.

**Derivatives you need constantly.**

| Function | Derivative | Where it appears |
|---|---|---|
| $x^n$ | $nx^{n-1}$ | polynomial features, squared error |
| $e^x$ | $e^x$ | softmax, exponential models |
| $\ln x$ | $1/x$ | log-likelihoods, cross-entropy |
| $\sigma(x) = \dfrac{1}{1 + e^{-x}}$ | $\sigma(x)(1 - \sigma(x))$ | logistic regression, gates |
| $\tanh x$ | $1 - \tanh^2 x$ | neural network activations |
| $\operatorname{ReLU}(x) = \max(0, x)$ | 0 for $x < 0$, 1 for $x > 0$ | neural network activations |
| $\ln(1 + e^x)$ (softplus) | $\sigma(x)$ | smooth ReLU, logistic loss |

*Proof of the sigmoid derivative.* $\sigma(x) = (1 + e^{-x})^{-1}$, so by the chain rule $\sigma'(x) = -(1 + e^{-x})^{-2}\cdot(-e^{-x}) = \dfrac{e^{-x}}{(1 + e^{-x})^2}$. Now $1 - \sigma(x) = \dfrac{e^{-x}}{1 + e^{-x}}$, so $\sigma(x)(1 - \sigma(x)) = \dfrac{1}{1 + e^{-x}}\cdot\dfrac{e^{-x}}{1 + e^{-x}}$, which is the same. $\blacksquare$ This form is cheap: once you have computed $\sigma(x)$ for the forward pass, the derivative costs one multiplication.

**Differentiability can fail.** ReLU has no derivative at 0 (the left slope is 0, the right slope is 1). Libraries simply pick a value there, usually 0. This is harmless in practice because the input is exactly 0 with probability essentially zero, but it is a reminder that "differentiable" is an assumption, and that the absolute value in the $\ell_1$ penalty needs special treatment (subgradients) in optimisation.

Pause and predict: what is the largest possible value of $\sigma'(x)$, and at what $x$ does it occur? Think about what that means for a deep network that multiplies many such derivatives together.

# Partial derivatives and the gradient
**Partial derivatives.** For a function of several variables, $f(x_1, \dots, x_n)$, the partial derivative $\partial f/\partial x_i$ is the ordinary derivative with respect to $x_i$ while every other variable is held fixed. For $f(x, y) = x^2 y + 3y$:

$$\frac{\partial f}{\partial x} = 2xy, \qquad \frac{\partial f}{\partial y} = x^2 + 3.$$

**The gradient.** Collect the partial derivatives into a vector:

$$\nabla f(x) = \begin{pmatrix} \partial f/\partial x_1 \\ \vdots \\ \partial f/\partial x_n \end{pmatrix}.$$

At $(2, 1)$ the gradient of the example is $(4, 7)$. (A note on conventions: *Mathematics for Machine Learning* writes the gradient of a scalar function as a **row** vector, $\frac{df}{dx} \in \mathbb{R}^{1 \times n}$, so that it matches the shape of a Jacobian. Most machine learning code and most other texts store it as a column, the same shape as the parameters, so that $w - \eta\nabla f$ makes sense. The numbers are identical; only the orientation differs. This lesson uses columns for gradients and rows for Jacobians, and says so whenever it matters.)

**The multivariable linear approximation.** If $f$ is differentiable at $x$, then for a small displacement $h \in \mathbb{R}^n$,

$$f(x + h) \approx f(x) + \nabla f(x)^\top h.$$

The change in output is approximately the dot product of the gradient with the step. This is the single most important formula in the lesson, because everything about the gradient's geometry follows from it.

**The directional derivative.** The rate of change of $f$ at $x$ in the direction of a unit vector $u$ is

$$D_u f(x) = \lim_{t \to 0}\frac{f(x + tu) - f(x)}{t} = \nabla f(x)^\top u.$$

*Proof.* Let $g(t) = f(x + tu)$, a function of one variable. By the multivariable chain rule (next section), $g'(0) = \sum_i \frac{\partial f}{\partial x_i}\frac{d(x_i + tu_i)}{dt} = \sum_i \frac{\partial f}{\partial x_i}u_i = \nabla f^\top u$. $\blacksquare$

For $f(x,y) = x^2y + 3y$ at $(2, 1)$ in the direction $u = (3, 4)/5$: $D_u f = (4 \times 3 + 7 \times 4)/5 = 40/5 = 8$.

**Steepest ascent: the hardest idea, two ways.** The gradient is the direction in which $f$ increases fastest, and its length is that fastest rate. This is the reason gradient descent steps along $-\nabla f$.

*Algebraically.* By the Cauchy-Schwarz inequality, for any unit vector $u$,

$$D_u f = \nabla f^\top u = \|\nabla f\|\,\|u\|\cos\theta = \|\nabla f\|\cos\theta,$$

where $\theta$ is the angle between $u$ and $\nabla f$. This is largest, equal to $\|\nabla f\|$, when $\theta = 0$ (move along the gradient); it is smallest, $-\|\nabla f\|$, when $\theta = \pi$ (move against it); and it is zero when $\theta = \pi/2$ (move perpendicular to it). In the example at $(2, 1)$ the fastest rate of increase is $\|(4, 7)\| = \sqrt{65} \approx 8.06$, only just above the 8 we found along $(3, 4)/5$, because that direction is close to the gradient.

*Visually.* Picture the contour map of $f$, the curves along which $f$ is constant. Moving along a contour does not change $f$, so the directional derivative along the contour is zero, which by the formula means the contour direction is perpendicular to $\nabla f$. **The gradient is perpendicular to the level sets**, pointing towards higher values. Where the contours are packed tightly the function is steep and the gradient is long; where they are spread out, the gradient is short. A hiker who always walks straight across the contour lines, uphill, is following the gradient.

::: viz plot x=0:6.3 y=-14:14 | The directional derivative of $f(x, y) = x^2 + 3y^2$ at the point $(p, q)$, as the direction $u = (\cos\theta, \sin\theta)$ turns through a full circle ($\theta$ on the horizontal axis, in radians). At $(1, 1)$ the gradient is $(2, 6)$; the curve peaks at $\|\nabla f\| = \sqrt{40} \approx 6.32$ when $\theta = \arctan 3 \approx 1.25$, the gradient's own direction, and crosses zero a quarter turn later, at about 2.82, where the direction runs along the contour. Move p and q to other points: the curve is always a pure cosine wave, the maximum is always the gradient's length, and when p = q = 0 the whole curve flattens to zero, because the origin is the minimum.
y = 2*p*cos(x) + 6*q*sin(x)
param p = 1 [-2, 2]
param q = 1 [-2, 2]
:::

**Gradient of a function of a vector, by components.** Two results are used so often that you should be able to derive them on demand.

- For $f(w) = a^\top w = \sum_i a_i w_i$, $\partial f/\partial w_k = a_k$, so $\nabla f = a$.
- For $f(w) = w^\top A w = \sum_{i,j} w_i A_{ij} w_j$, the terms containing $w_k$ give $\partial f/\partial w_k = \sum_j A_{kj}w_j + \sum_i w_i A_{ik}$, so $\nabla f = (A + A^\top)w$, which is $2Aw$ when $A$ is symmetric.

With these two, the gradient of the least-squares loss $\|y - Xw\|^2 = y^\top y - 2(X^\top y)^\top w + w^\top X^\top X w$ is $-2X^\top y + 2X^\top X w$, which is the calculus route to the normal equations from the linear algebra lesson.

Pause and predict: you are at a point where $\nabla f = (3, -4)$. In which unit direction should you step to decrease $f$ fastest, and what is the rate of decrease?

# Jacobians and the multivariable chain rule
**Vector-valued functions.** A function $F: \mathbb{R}^n \to \mathbb{R}^m$ outputs a vector, $F(x) = (F_1(x), \dots, F_m(x))$. A layer of a neural network is such a function: it takes a vector of inputs and returns a vector of activations. Its derivative is the **Jacobian matrix**, the $m \times n$ matrix of all partial derivatives:

$$J_F(x) = \frac{\partial F}{\partial x} = \begin{pmatrix} \partial F_1/\partial x_1 & \cdots & \partial F_1/\partial x_n \\ \vdots & & \vdots \\ \partial F_m/\partial x_1 & \cdots & \partial F_m/\partial x_n\end{pmatrix}.$$

Row $i$ is the gradient of output $i$ (as a row); column $j$ says how all the outputs respond to input $j$. The linear approximation becomes $F(x + h) \approx F(x) + J_F(x)h$: near any point, a smooth vector function behaves like a matrix. The matrix that best approximates it is the Jacobian.

**Examples.**

- A linear map $F(x) = Ax$ has Jacobian $A$ everywhere: a linear function is its own best linear approximation.
- An element-wise function $F(x) = (\phi(x_1), \dots, \phi(x_n))$, such as applying $\tanh$ to every entry, has a **diagonal** Jacobian, $\operatorname{diag}(\phi'(x_1), \dots, \phi'(x_n))$, because output $i$ depends only on input $i$.
- Polar to Cartesian coordinates, $F(r, \theta) = (r\cos\theta, r\sin\theta)$, has Jacobian $\begin{pmatrix}\cos\theta & -r\sin\theta \\ \sin\theta & r\cos\theta\end{pmatrix}$ with determinant $r$, the factor that appears in $dx\,dy = r\,dr\,d\theta$. The determinant of a Jacobian measures how the map scales small areas, exactly as the determinant of a matrix does.

**The multivariable chain rule.** If $z = G(u)$ and $u = F(x)$, then

$$\frac{\partial z}{\partial x} = \frac{\partial z}{\partial u}\,\frac{\partial u}{\partial x}, \qquad J_{G\circ F}(x) = J_G(F(x))\,J_F(x).$$

Jacobians multiply, in the same order as the functions are applied from the outside in. In components: $\dfrac{\partial z_i}{\partial x_j} = \sum_k \dfrac{\partial z_i}{\partial u_k}\dfrac{\partial u_k}{\partial x_j}$. Each path from $x_j$ to $z_i$ through an intermediate variable $u_k$ contributes the product of the derivatives along it, and the paths add. "Multiply along paths, add across paths" is the rule to remember, and it is the whole of backpropagation.

*Why it holds.* Linearise each map: $F(x + h) \approx F(x) + J_F h$, and then $G(F(x) + k) \approx G(F(x)) + J_G k$ with $k = J_F h$. Substituting, $G(F(x + h)) \approx G(F(x)) + J_G J_F h$, so the composition's best linear approximation is the product of the two matrices. The composition of two linear maps is their matrix product, so the derivative of the composition is the product of the derivatives.

**Shapes are the first check.** For a scalar loss $L$ at the end of a chain $x \in \mathbb{R}^n \to u \in \mathbb{R}^m \to L \in \mathbb{R}$, the shapes are $(1 \times m)(m \times n) = 1 \times n$. In column form, $\nabla_x L = J_F^\top \nabla_u L$: the gradient flowing back is multiplied by the **transpose** of the Jacobian. This transpose is why the backward pass through a linear layer $u = Wx$ computes $W^\top(\nabla_u L)$.

**A total derivative example.** Let $f(x, y) = x^2 + y^2$ with $x = \cos t$ and $y = \sin t$. Then $\dfrac{df}{dt} = \dfrac{\partial f}{\partial x}\dfrac{dx}{dt} + \dfrac{\partial f}{\partial y}\dfrac{dy}{dt} = 2x(-\sin t) + 2y\cos t = -2\cos t\sin t + 2\sin t\cos t = 0$. Correct, since $f = 1$ all the way round the unit circle: the path follows a contour.

Pause and predict: a layer computes $a = \tanh(Wx + b)$ with $W$ of shape $4 \times 3$. What is the shape of the Jacobian $\partial a/\partial x$, and why is it the product of a diagonal matrix and $W$?

# Gradients of the losses you will meet
This section derives the gradients that appear in nearly every introductory model. In each case, derive the component form first (it is safer), then recognise the vector form (it is what you code).

**Mean squared error for linear regression.** With data matrix $X \in \mathbb{R}^{n \times p}$, targets $y$ and weights $w$,

$$L(w) = \frac{1}{n}\sum_{i=1}^n (x_i^\top w - y_i)^2 = \frac1n\|Xw - y\|^2.$$

Component form: by the chain rule, $\dfrac{\partial L}{\partial w_k} = \dfrac1n\sum_i 2(x_i^\top w - y_i)\,x_{ik}$. Vector form: the residuals $r = Xw - y$ form a vector, and $\sum_i r_i x_{ik}$ is the $k$th entry of $X^\top r$, so

$$\nabla L(w) = \frac{2}{n}X^\top(Xw - y).$$

Read it: each observation pushes the weights in the direction of its own feature vector, in proportion to its error. Large errors push hard; perfectly fitted points do not push at all. Setting the gradient to zero gives the normal equations $X^\top Xw = X^\top y$ again.

**The logistic loss.** Logistic regression models the probability that $y_i = 1$ as $p_i = \sigma(z_i)$ with $z_i = x_i^\top w$. The loss is the average **cross-entropy** (negative log-likelihood):

$$L(w) = -\frac1n\sum_{i=1}^n \big[y_i\ln p_i + (1 - y_i)\ln(1 - p_i)\big].$$

Differentiate one term with respect to $z_i$, using $\sigma' = \sigma(1 - \sigma)$:

$$\frac{\partial}{\partial z_i}\big[-y_i\ln p_i - (1 - y_i)\ln(1 - p_i)\big] = -y_i\frac{p_i(1 - p_i)}{p_i} + (1 - y_i)\frac{p_i(1 - p_i)}{1 - p_i} = -y_i(1 - p_i) + (1 - y_i)p_i = p_i - y_i.$$

Everything cancels to the strikingly simple **prediction minus target**. Then $\partial z_i/\partial w_k = x_{ik}$, so

$$\nabla L(w) = \frac1n X^\top(p - y).$$

This has exactly the same shape as the least-squares gradient: features times errors. That is not a coincidence. Both are generalised linear models with their "canonical" link, and for every such model the gradient of the negative log-likelihood is $X^\top(\text{prediction} - \text{target})$ up to a constant. Softmax regression with cross-entropy gives the same pattern, with $p$ the vector of predicted class probabilities and $y$ the one-hot target (the stretch problem proves it).

::: viz plot x=-6:6 y=0:1.05 | The sigmoid $\sigma(kx)$ and its derivative $k\,\sigma(kx)(1 - \sigma(kx))$. At k = 1 the derivative peaks at 0.25 when $x = 0$ and is almost zero beyond $|x| = 5$: this is saturation. Drag k up to 4: the curve steepens and the peak rises to $k/4 = 1$, but the region where the gradient is not tiny gets narrower. Notice what saturation means for learning: a confident wrong prediction sits where $\sigma'$ is nearly zero, which would stall a squared-error loss; the cross-entropy gradient $p - y$ avoids this because the $\sigma'$ cancels.
y = 1/(1 + exp(-k*x))
y = k*exp(-k*x)/(1 + exp(-k*x))^2
param k = 1 [0.2, 4]
:::

**Why cross-entropy and not squared error for classification.** If you used squared error $(p - y)^2$ with $p = \sigma(z)$, the gradient with respect to $z$ would be $2(p - y)\,p(1 - p)$. When the model is confidently wrong ($p \approx 0$ but $y = 1$), the factor $p(1 - p)$ is near zero, so the gradient is tiny exactly when the model most needs correcting. Cross-entropy's gradient $p - y \approx -1$ is large in that case. This is the calculus reason that classifiers are trained with cross-entropy.

**Regularisation.** Adding $\lambda\|w\|^2$ to any loss adds $2\lambda w$ to its gradient (from the $w^\top A w$ rule with $A = I$). In a gradient step this shrinks every weight towards zero by a fixed fraction, which is why $\ell_2$ regularisation is called **weight decay** in deep learning.

Pause and predict: in a logistic regression, an observation has $y_i = 1$ and the model gives $p_i = 0.9$. Which direction does this observation push the weights, and how hard compared with an observation with $p_i = 0.2$?

# Second derivatives: the Hessian, Taylor expansion and convexity
**The Hessian.** For $f: \mathbb{R}^n \to \mathbb{R}$, the Hessian is the $n \times n$ matrix of second partial derivatives, $H_{ij} = \dfrac{\partial^2 f}{\partial x_i\,\partial x_j}$. If the second partial derivatives are continuous, the order of differentiation does not matter (Schwarz's theorem, also called Clairaut's theorem), so $H$ is **symmetric**. The Hessian is the Jacobian of the gradient.

**Second-order Taylor expansion.** Near $x$,

$$f(x + h) \approx f(x) + \nabla f(x)^\top h + \tfrac12 h^\top H(x)\,h.$$

The gradient term is the tilt of the landscape; the Hessian term is its curvature. This is Section 5.8 of *Mathematics for Machine Learning*, and it is the basis of Newton's method, which jumps to the minimum of this quadratic model: setting the gradient of the right-hand side in $h$ to zero gives $\nabla f + Hh = 0$, so $h = -H^{-1}\nabla f$.

**Classifying critical points.** At a critical point, $\nabla f = 0$, so $f(x + h) - f(x) \approx \frac12 h^\top H h$. Write $H = Q\Lambda Q^\top$ by the spectral theorem and $h = Qc$; then $h^\top H h = \sum_i \lambda_i c_i^2$. So:

- all eigenvalues of $H$ positive (positive definite): $f$ rises in every direction, a **local minimum**;
- all negative: a **local maximum**;
- some positive and some negative: a **saddle point**, which rises along some directions and falls along others;
- some zero: the second-order test is inconclusive.

For a $2 \times 2$ Hessian, the determinant (the product of the eigenvalues) and the trace (their sum) decide it quickly: $\det H > 0$ and $\operatorname{tr} H > 0$ means a minimum; $\det H < 0$ means a saddle.

*Example.* $f(x, y) = x^3 - 3x + y^2$ has $\nabla f = (3x^2 - 3, 2y)$, which is zero at $(1, 0)$ and $(-1, 0)$. The Hessian is $\begin{pmatrix} 6x & 0 \\ 0 & 2 \end{pmatrix}$. At $(1, 0)$ it is $\operatorname{diag}(6, 2)$, positive definite: a local minimum. At $(-1, 0)$ it is $\operatorname{diag}(-6, 2)$: a saddle. Neither is a global minimum, because $f \to -\infty$ as $x \to -\infty$.

**Saddles matter more than local minima in high dimensions.** For a random symmetric matrix of large size, having every one of its eigenvalues positive is extremely unlikely, so most critical points of a high-dimensional loss are saddles rather than minima. Gradient methods slow down near saddles (the gradient is small) but are usually pushed off them by noise, which is one reason stochastic gradient descent works well in practice.

**Convexity.** A function is convex if the straight line between any two points of its graph lies on or above the graph: $f(tx + (1-t)y) \le tf(x) + (1-t)f(y)$ for $t \in [0, 1]$. For twice-differentiable functions this is equivalent to the Hessian being positive semidefinite everywhere. Convex functions have a crucial property: **every local minimum is a global minimum**, and the set of minimisers is convex. So a gradient method that reaches a point with zero gradient has solved the problem.

*Proof that a local minimum of a convex function is global.* Suppose $x^*$ is a local minimum but some $y$ has $f(y) < f(x^*)$. For small $t > 0$, the point $x^* + t(y - x^*)$ is close to $x^*$, and by convexity $f(x^* + t(y - x^*)) \le (1 - t)f(x^*) + tf(y) < f(x^*)$. So points arbitrarily close to $x^*$ have smaller values, contradicting local minimality. $\blacksquare$

**Which losses are convex?** The least-squares loss has Hessian $\frac2n X^\top X$, which is positive semidefinite (because $v^\top X^\top X v = \|Xv\|^2 \ge 0$), so it is convex. The logistic loss has Hessian $\frac1n X^\top D X$ with $D = \operatorname{diag}(p_i(1 - p_i))$, also positive semidefinite, so logistic regression is convex too. Neural networks are not convex: swapping two hidden units gives the same function with different weights, so there are many separate minima.

::: viz matrix a=2 b=1 c=1 d=4 | The Hessian of $f(x, y) = x^2 + xy + 2y^2$, which is $\begin{pmatrix}2 & 1\\1 & 4\end{pmatrix}$, drawn as a linear map. The readout shows its eigenvalues, about 1.59 and 4.41, both positive, so the function is convex with a single minimum at the origin. The dashed eigenvector lines are the directions of least and greatest curvature. Keep b equal to c (a Hessian is symmetric) and raise them to 3: the determinant becomes $8 - 9 = -1$, one eigenvalue turns negative, and the origin becomes a saddle. Notice that the ratio of the two eigenvalues, the condition number, controls how stretched the valley is.
:::

Pause and predict: the Hessian of a loss at a critical point has eigenvalues 5, 2 and $-0.01$. Is the point a minimum? What would a gradient method do there?

# Computational graphs and backpropagation
Real models are built from thousands of operations. Deriving a formula for the gradient by hand, as in the previous section, does not scale. Instead, libraries record the computation as a **computational graph** and apply the chain rule mechanically. This is **automatic differentiation** (autodiff). It is neither symbolic differentiation (which manipulates formulas and can blow up in size) nor numerical differentiation (which approximates with finite differences and loses accuracy). It computes exact derivatives, to rounding error, at a cost of a small multiple of the cost of computing the function.

**The graph.** Each node is an intermediate value; each edge says which values an operation used. For a single logistic neuron with input $x$, weight $w$, bias $b$ and target $t$:

$$z = wx + b, \qquad a = \sigma(z), \qquad L = -\big[t\ln a + (1 - t)\ln(1 - a)\big].$$

**Forward pass.** Compute every node in order, storing the values. With $x = 2$, $w = 0.5$, $b = -1$, $t = 1$: $z = 0$, $a = 0.5$, $L = -\ln 0.5 \approx 0.693$.

**Backward pass.** Start from $\partial L/\partial L = 1$ and walk the graph in reverse. At each node, multiply the incoming derivative (the "adjoint" or "error signal") by the local derivative of that node, and send the product to the node's inputs. When a value feeds several later nodes, add the contributions from each.

::: viz steps | Backpropagation through one logistic neuron with $x = 2$, $w = 0.5$, $b = -1$, $t = 1$. At each step, predict the number before revealing it: every step is one local derivative multiplied by the signal arriving from above.
**Forward pass.** $z = wx + b = 0.5 \times 2 - 1 = 0$. Then $a = \sigma(0) = 0.5$. Then $L = -\ln 0.5 \approx 0.693$. Store all three.
--- step
**Seed.** $\dfrac{\partial L}{\partial L} = 1$.
--- step
**Through the loss.** $\dfrac{\partial L}{\partial a} = -\dfrac{t}{a} + \dfrac{1 - t}{1 - a} = -\dfrac{1}{0.5} + 0 = -2$.
--- step
**Through the sigmoid.** Local derivative $\sigma'(z) = a(1 - a) = 0.25$. So $\dfrac{\partial L}{\partial z} = -2 \times 0.25 = -0.5$, which is $a - t$, as the cross-entropy derivation predicted.
--- step
**Through $z = wx + b$.** Local derivatives: $\partial z/\partial w = x = 2$, $\partial z/\partial b = 1$, $\partial z/\partial x = w = 0.5$. So $\dfrac{\partial L}{\partial w} = -0.5 \times 2 = -1$, $\dfrac{\partial L}{\partial b} = -0.5$, and $\dfrac{\partial L}{\partial x} = -0.25$.
--- step
**Read the result.** Both parameter gradients are negative, so increasing $w$ and $b$ decreases the loss: the neuron should output a larger $z$, which pushes $a$ towards the target 1. A gradient step with learning rate 0.1 gives $w = 0.6$ and $b = -0.95$.
:::

**Forward mode and reverse mode.** There are two orders in which to apply the chain rule to a composition $x \to u_1 \to u_2 \to \dots \to L$, which is the product of Jacobians $J_L J_{u_k}\cdots J_{u_1}$.

- **Forward mode** multiplies from the right, starting at the inputs. One forward-mode pass computes the derivative of every output with respect to **one** input direction. To get the gradient with respect to $n$ parameters you need $n$ passes.
- **Reverse mode** multiplies from the left, starting at the output. One reverse-mode pass computes the derivative of **one** output with respect to **every** input. For a scalar loss and $n$ parameters, one pass suffices.

A training loss is one number and a network has millions of parameters, so reverse mode wins by a factor of millions. **Backpropagation is reverse-mode automatic differentiation applied to a neural network.** Its cost is a small constant multiple of the cost of the forward pass (typically a few times), whatever the number of parameters (the "cheap gradient principle"). The price is memory: the backward pass needs the values stored during the forward pass, which is why training a large network needs much more memory than running it. *Mathematics for Machine Learning*, Section 5.6, develops this in detail.

**A minimal reverse-mode implementation.** The following class builds the graph as you compute and then backpropagates. It is complete enough to train small models and is the same design as the autograd engines in PyTorch and JAX, without the speed.

```python
import math

class Value:
    """A scalar that records how it was computed, for reverse-mode autodiff."""
    def __init__(self, data, parents=(), local_grads=()):
        self.data, self.grad = data, 0.0
        self.parents, self.local_grads = parents, local_grads

    def __add__(self, other):
        other = other if isinstance(other, Value) else Value(other)
        return Value(self.data + other.data, (self, other), (1.0, 1.0))

    def __mul__(self, other):
        other = other if isinstance(other, Value) else Value(other)
        return Value(self.data * other.data, (self, other), (other.data, self.data))

    __radd__, __rmul__ = __add__, __mul__

    def tanh(self):
        t = math.tanh(self.data)
        return Value(t, (self,), (1 - t * t,))

    def backward(self):
        order, seen = [], set()
        def visit(v):                      # topological order: parents before children
            if id(v) not in seen:
                seen.add(id(v))
                for p in v.parents:
                    visit(p)
                order.append(v)
        visit(self)
        self.grad = 1.0
        for v in reversed(order):          # walk from the output back to the inputs
            for p, g in zip(v.parents, v.local_grads):
                p.grad += g * v.grad       # multiply along the path, add across paths

# A two-layer network with one hidden unit: h = tanh(w1 x), y_hat = w2 h, L = (y_hat - t)^2 / 2
w1, w2 = Value(0.5), Value(2.0)
x, t = 1.0, 2.0
h = (w1 * x).tanh()
y_hat = w2 * h
diff = y_hat + (-t)
L = diff * diff * 0.5
L.backward()
print(f"L = {L.data:.4f}, dL/dw1 = {w1.grad:.4f}, dL/dw2 = {w2.grad:.4f}")
```

It prints $L = 0.5786$, $\partial L/\partial w_1 = -1.6921$ and $\partial L/\partial w_2 = -0.4971$, the same numbers as worked example 4 computes by hand. Note the line `p.grad += ...`: the `+=` is the "add across paths" half of the chain rule. In `diff * diff`, the same node is used twice, and both contributions must be added; replacing `+=` with `=` is a classic bug that gives half the right gradient.

Pause and predict: a function maps 3 inputs to 1,000 outputs and you need its full Jacobian. Which mode of automatic differentiation needs fewer passes?

# Checking gradients numerically
Hand-derived gradients are often wrong, and a wrong gradient does not crash a program: the model simply trains badly. The standard defence is **gradient checking**: compare the analytic gradient with a numerical estimate.

**Forward and central differences.** Taylor's theorem gives

$$f(x + h) = f(x) + hf'(x) + \tfrac{h^2}{2}f''(x) + \tfrac{h^3}{6}f'''(x) + \dots$$

so the **forward difference** satisfies

$$\frac{f(x + h) - f(x)}{h} = f'(x) + \tfrac h2 f''(x) + \dots,$$

an error proportional to $h$ (first order). Subtracting the expansion of $f(x - h)$ from that of $f(x + h)$ cancels the even powers:

$$\frac{f(x + h) - f(x - h)}{2h} = f'(x) + \tfrac{h^2}{6}f'''(x) + \dots,$$

the **central difference**, with error proportional to $h^2$ (second order). Halving $h$ halves the forward error but quarters the central error. For a gradient in $n$ dimensions, perturb one coordinate at a time: $\dfrac{\partial f}{\partial x_i} \approx \dfrac{f(x + he_i) - f(x - he_i)}{2h}$, which costs $2n$ function evaluations. That is far too slow for training but fine for checking.

**Why not make $h$ tiny?** Floating-point numbers carry about 16 significant digits (machine epsilon $\varepsilon \approx 2.2 \times 10^{-16}$ in double precision). When $h$ is very small, $f(x + h)$ and $f(x - h)$ agree in most of their digits, and subtracting them cancels those digits, leaving rounding noise of size about $\varepsilon|f(x)|$, which is then divided by $2h$. So the total error behaves like

$$\text{error}(h) \approx C h^2 + \frac{\varepsilon'}{h},$$

which falls as $h$ shrinks until rounding takes over and then rises again. Balancing the two terms gives an optimum at $h \propto \varepsilon^{1/3}$, roughly $10^{-5}$ in double precision, with an error around $10^{-11}$. In practice $h = 10^{-5}$ or $10^{-6}$ is the usual choice for central differences.

::: viz plot x=-12:0 y=-14:0 | A model of the central-difference error for $f(x) = \sin x$ at $x = 1$: the $\log_{10}$ error against $\log_{10} h$, with truncation error $0.09h^2$ (from $|f'''(1)|/6 = \cos(1)/6$) and rounding error $10^{-e}/h$. At e = 16 (double precision) the curve is lowest near $h \approx 10^{-5}$, about $8 \times 10^{-6}$, with error near $10^{-11}$; to its right truncation dominates and to its left rounding does. Drag e down to 7, roughly single precision (float32): the best h moves up to about $10^{-2}$ and the best achievable error gets far worse, which is why gradient checks should be run in double precision.
y = log(0.09*10^(2*x) + 10^(-e - x))
param e = 16 [6, 16]
:::

**Measuring agreement.** Compare analytic gradient $g$ and numerical estimate $\tilde g$ with the **relative error**

$$\frac{\|g - \tilde g\|}{\max(\|g\| + \|\tilde g\|,\ \text{tiny})}.$$

In double precision, a relative error around $10^{-7}$ or below indicates a correct gradient for smooth functions; around $10^{-2}$ or above almost certainly indicates a bug. Kinks (ReLU, max, absolute value) can produce isolated larger errors when a perturbation crosses the kink.

```python
import numpy as np

rng = np.random.default_rng(1)
n, p = 100, 4
X = rng.normal(size=(n, p))                         # simulated features
w_true = np.array([1.5, -2.0, 0.0, 0.7])
y = (rng.random(n) < 1 / (1 + np.exp(-X @ w_true))).astype(float)   # simulated 0/1 labels

def loss(w):
    z = X @ w
    # log(1 + e^z) - y z, written stably with logaddexp
    return np.mean(np.logaddexp(0, z) - y * z)

def grad(w):
    p_hat = 1 / (1 + np.exp(-(X @ w)))
    return X.T @ (p_hat - y) / n                    # features times errors

def numerical_grad(f, w, h=1e-6):
    g = np.zeros_like(w)
    for i in range(len(w)):
        e = np.zeros_like(w); e[i] = h
        g[i] = (f(w + e) - f(w - e)) / (2 * h)     # central difference, one coordinate at a time
    return g

w = rng.normal(size=p)
g, g_num = grad(w), numerical_grad(loss, w)
rel = np.linalg.norm(g - g_num) / (np.linalg.norm(g) + np.linalg.norm(g_num))
print(f"relative error = {rel:.1e}")                # tiny: the analytic gradient is right

def bad_grad(w):                                    # a typical bug: forgot to divide by n
    p_hat = 1 / (1 + np.exp(-(X @ w)))
    return X.T @ (p_hat - y)
g_bad = bad_grad(w)
print(f"buggy relative error = {np.linalg.norm(g_bad - g_num) / (np.linalg.norm(g_bad) + np.linalg.norm(g_num)):.2f}")
```

The loss is written as $\ln(1 + e^z) - yz$, which is algebraically identical to the cross-entropy (substitute $p = \sigma(z)$) but avoids taking the logarithm of a probability that has rounded to 0. The correct gradient agrees with the numerical one to a relative error of order $10^{-10}$; the buggy one, which forgot the $1/n$, gives a relative error of about $0.98$, which is $(n - 1)/(n + 1)$ for $n = 100$.

Pause and predict: your gradient check gives a relative error of $10^{-3}$. Your model uses ReLU activations. What two explanations should you consider, and how would you tell them apart?

# One step downhill: the gradient descent update
The optimisation lesson treats algorithms properly. Here is the one idea from calculus that makes them work, and its limit.

**The update.** Gradient descent replaces $w$ by

$$w_{\text{new}} = w - \eta\,\nabla L(w),$$

where $\eta > 0$ is the **learning rate**. By the linear approximation, $L(w_{\text{new}}) \approx L(w) - \eta\|\nabla L(w)\|^2$, which is smaller than $L(w)$ whenever the gradient is not zero and $\eta$ is small enough for the approximation to hold. So each small step goes downhill.

**How small is small enough?** The second-order expansion answers this. For a quadratic loss with Hessian $H$, the error along each eigenvector of $H$ is multiplied by $(1 - \eta\lambda_i)$ at every step. If $|1 - \eta\lambda_i| < 1$ for every eigenvalue, that is $0 < \eta < 2/\lambda_{\max}$, the iterates converge; if $\eta > 2/\lambda_{\max}$, the error along the steepest direction grows by a factor larger than 1 every step and the iterates diverge. Curvature sets the speed limit.

**A numerical example.** For the four points $(0, 1), (1, 3), (2, 4), (3, 4)$ with the mean squared error $L(w) = \frac14\|Xw - y\|^2$ and design matrix with rows $(1, x_i)$:

- at $w = (0, 0)$ the loss is $(1 + 9 + 16 + 16)/4 = 10.5$, and the gradient is $\frac24X^\top(Xw - y) = -\frac12(12, 23) = (-6, -11.5)$;
- one step with $\eta = 0.1$ gives $w = (0.6, 1.15)$ and loss about 0.734;
- the Hessian is $\frac24X^\top X = \begin{pmatrix}2 & 3\\3 & 7\end{pmatrix}$, with eigenvalues about 0.595 and 8.405, so the limit is $\eta < 2/8.405 \approx 0.238$;
- with $\eta = 0.1$ or $0.2$, 200 steps reach the least-squares solution $(1.5, 1)$ with loss $0.25$; with $\eta = 0.3$ the iterates explode.

That final loss, 0.25, is the residual sum of squares 1 from the linear algebra lesson divided by $n = 4$: the gradient method and the normal equations reach the same answer, one by walking and one by jumping.

Pause and predict: if the smallest eigenvalue of the Hessian is 0.595 and you use $\eta = 0.2$, by what factor does the error along the corresponding eigenvector shrink each step? What does that say about why gradient descent can be slow?

# How this is assessed, and what good looks like
University modules in mathematics for machine learning test this material in a few standard ways.

**1. Differentiate and simplify.** "Show that $\sigma'(x) = \sigma(x)(1 - \sigma(x))$", "Find $\nabla f$ for $f(x, y) = \dots$". Method: write the chain of functions explicitly, differentiate from the outside in, and simplify towards the form the question wants. Check at one point numerically if you have time.

**2. Derive a loss gradient.** "Derive the gradient of the logistic loss with respect to $w$ and write it in matrix form." Method: differentiate **one** term with respect to the linear predictor $z_i$, simplify (the answer should be prediction minus target), multiply by $\partial z_i/\partial w = x_i$, sum, then recognise $X^\top(\cdot)$. State shapes. Marks are given for the component derivation and for the correct vector form separately.

**3. Trace backpropagation.** "Given these weights and this input, compute $\partial L/\partial w_1$ by backpropagation." Method: draw the graph, do the full forward pass and write every intermediate value down, then go backwards one node at a time, writing "signal from above × local derivative". Add contributions when a value is used twice. Examiners award method marks for a correct structure even if an arithmetic slip spoils the final number.

**4. Classify critical points and discuss convexity.** Method: solve $\nabla f = 0$, compute the Hessian at each critical point, find its eigenvalues (or use determinant and trace for $2 \times 2$), and state the conclusion with the reason.

**5. Numerical gradients.** "Why is the central difference preferred?", "Why not use $h = 10^{-15}$?" Method: Taylor-expand to show the orders of the errors; mention cancellation and machine epsilon for the lower limit on $h$.

Good answers state the rule being used ("by the chain rule", "since the Hessian is positive definite"), keep shapes consistent, and finish with one sentence of interpretation.

Pause and predict: an exam asks for "the gradient of $f(w) = \|Aw - b\|^2$". Before calculating, what shape must the answer have if $A$ is $5 \times 3$?

# Worked examples
::: example d1 | The chain rule on a smooth loss
Let $f(x) = \ln(1 + e^{2x})$. (a) Find $f'(x)$ and write it in terms of the sigmoid. (b) Evaluate $f(0)$ and $f'(0)$. (c) Use the linear approximation to estimate $f(0.1)$.
--- solution
(a) Outer function $\ln u$ with $u = 1 + e^{2x}$, and $u' = 2e^{2x}$. So

$$f'(x) = \frac{2e^{2x}}{1 + e^{2x}} = \frac{2}{e^{-2x} + 1} = 2\sigma(2x),$$

dividing top and bottom by $e^{2x}$.

(b) $f(0) = \ln 2 \approx 0.6931$ and $f'(0) = 2\sigma(0) = 2 \times 0.5 = 1$.

(c) $f(0.1) \approx f(0) + 0.1 f'(0) = 0.6931 + 0.1 = 0.7931$. (The exact value is $\ln(1 + e^{0.2}) \approx 0.7981$; the small error comes from curvature, since $f''(0) = 1 > 0$.)
:::

::: example d2 | Gradient, directional derivative and steepest ascent
Let $f(x, y) = x^2y + 3y$. (a) Find $\nabla f$ at $(2, 1)$. (b) Find the rate of change of $f$ at $(2, 1)$ in the direction of $(3, 4)$. (c) Find the direction and rate of fastest increase, and a direction in which $f$ is instantaneously unchanged.
--- solution
(a) $\partial f/\partial x = 2xy = 4$ and $\partial f/\partial y = x^2 + 3 = 7$ at $(2, 1)$, so $\nabla f = (4, 7)$.

(b) The unit vector is $u = (3, 4)/5$. Then $D_uf = \nabla f^\top u = (12 + 28)/5 = 8$.

(c) Fastest increase is along $\nabla f/\|\nabla f\| = (4, 7)/\sqrt{65}$, at rate $\|\nabla f\| = \sqrt{65} \approx 8.062$. A direction with zero rate is perpendicular to the gradient, for example $(7, -4)/\sqrt{65}$, since $4 \times 7 + 7 \times (-4) = 0$. This direction is tangent to the contour through $(2, 1)$.

Check (b) against (c): the angle between $u$ and the gradient has cosine $8/\sqrt{65} \approx 0.992$, so $u$ is nearly the steepest direction, and 8 is just below the maximum 8.062. Consistent.
:::

::: example d2 | The least-squares gradient and one step of descent
For the points $(0, 1), (1, 3), (2, 4), (3, 4)$, take $L(w) = \frac1n\|Xw - y\|^2$ with $X$ having rows $(1, x_i)$ and $w = (w_0, w_1)$. (a) Derive $\nabla L$ in vector form. (b) Evaluate it at $w = (0, 0)$. (c) Take one gradient step with $\eta = 0.1$ and compute the new loss. (d) Find the largest learning rate for which gradient descent converges.
--- solution
(a) $L = \frac1n\sum_i (x_i^\top w - y_i)^2$, so $\partial L/\partial w_k = \frac2n\sum_i(x_i^\top w - y_i)x_{ik}$, that is $\nabla L = \frac2n X^\top(Xw - y)$.

(b) At $w = 0$, $Xw - y = -y = (-1, -3, -4, -4)$. Then $X^\top(-y) = -(\sum y_i, \sum x_iy_i) = -(12, 23)$, so $\nabla L = \frac24(-12, -23) = (-6, -11.5)$. The loss is $\frac14(1 + 9 + 16 + 16) = 10.5$.

(c) $w_{\text{new}} = (0, 0) - 0.1(-6, -11.5) = (0.6, 1.15)$. Predictions $0.6 + 1.15x_i$: $0.6, 1.75, 2.9, 4.05$. Residuals: $-0.4, -1.25, -1.1, 0.05$. Squares: $0.16, 1.5625, 1.21, 0.0025$, total $2.935$, so $L = 0.73375$. One step cut the loss from 10.5 to about 0.734.

(d) The Hessian is $\frac2nX^\top X = \frac12\begin{pmatrix}4 & 6\\6 & 14\end{pmatrix} = \begin{pmatrix}2 & 3\\3 & 7\end{pmatrix}$. Trace 9, determinant 5, so $\lambda = \frac{9 \pm\sqrt{61}}{2}$, about 8.405 and 0.595. Convergence needs $\eta < 2/\lambda_{\max} \approx 0.238$.
:::

::: example d3 | Backpropagation through a two-layer network, checked numerically
A network has one input $x$, one hidden unit and one output: $h = \tanh(w_1x)$, $\hat y = w_2h$, and loss $L = \frac12(\hat y - t)^2$. With $x = 1$, $t = 2$, $w_1 = 0.5$ and $w_2 = 2$: (a) do the forward pass; (b) compute $\partial L/\partial w_2$ and $\partial L/\partial w_1$ by backpropagation; (c) describe how you would confirm them numerically, and state the outcome.
--- solution
(a) $z = w_1x = 0.5$. $h = \tanh 0.5 \approx 0.46212$. $\hat y = 2 \times 0.46212 = 0.92423$. $L = \frac12(0.92423 - 2)^2 = \frac12(1.07577)^2 \approx 0.57864$.

(b) Backward, node by node:
- $\partial L/\partial\hat y = \hat y - t \approx -1.07577$.
- $\hat y = w_2h$: $\partial L/\partial w_2 = (\partial L/\partial\hat y)\,h \approx -1.07577 \times 0.46212 \approx -0.49713$, and $\partial L/\partial h = (\partial L/\partial\hat y)\,w_2 \approx -2.15153$.
- $h = \tanh z$: local derivative $1 - h^2 \approx 1 - 0.21355 = 0.78645$, so $\partial L/\partial z \approx -2.15153 \times 0.78645 \approx -1.69207$.
- $z = w_1x$: $\partial L/\partial w_1 = (\partial L/\partial z)\,x \approx -1.69207$.

Both gradients are negative: increasing either weight raises $\hat y$ towards the target 2, reducing the loss. $w_1$ has the larger gradient even though it is further from the output, because $w_2 = 2$ amplifies the signal on its way back.

(c) Central differences with $h = 10^{-6}$: evaluate $L$ at $w_1 \pm h$ (keeping $w_2$ fixed), divide the difference by $2h$, and likewise for $w_2$. Doing this gives $-1.69207$ and $-0.49713$, agreeing with backpropagation to at least 9 significant figures, and the reverse-mode `Value` class in the teaching prints the same values.
:::

::: stretch | The softmax cross-entropy gradient and the convexity of logistic regression
(a) For $K$ classes, softmax gives probabilities $p_k = e^{z_k}/\sum_j e^{z_j}$. With a one-hot target $y$ (one entry 1, the rest 0), the loss is $L = -\sum_k y_k\ln p_k$. Show that $\partial L/\partial z_k = p_k - y_k$.

(b) For binary logistic regression with $L(w) = \frac1n\sum_i\big[\ln(1 + e^{z_i}) - y_iz_i\big]$ and $z_i = x_i^\top w$, show that the Hessian is $H = \frac1nX^\top DX$ with $D = \operatorname{diag}(p_i(1 - p_i))$, and deduce that $L$ is convex. When is it strictly convex?
--- solution
(a) First, $\ln p_k = z_k - \ln\sum_j e^{z_j}$, so $\dfrac{\partial\ln p_k}{\partial z_m} = \delta_{km} - \dfrac{e^{z_m}}{\sum_j e^{z_j}} = \delta_{km} - p_m$, where $\delta_{km}$ is 1 if $k = m$ and 0 otherwise. Then
$$\frac{\partial L}{\partial z_m} = -\sum_k y_k(\delta_{km} - p_m) = -y_m + p_m\sum_k y_k = p_m - y_m,$$
using $\sum_k y_k = 1$. So the gradient with respect to the logits is $p - y$, prediction minus target, exactly as in the binary case (which is the special case $K = 2$).

(b) The derivative of $\ln(1 + e^z) - yz$ with respect to $z$ is $\sigma(z) - y = p - y$, and its second derivative is $\sigma'(z) = p(1 - p)$. By the chain rule, $\nabla L = \frac1n\sum_i(p_i - y_i)x_i$, and differentiating again, $\nabla^2 L = \frac1n\sum_i p_i(1 - p_i)\,x_ix_i^\top = \frac1nX^\top DX$. For any $v$, $v^\top Hv = \frac1n\sum_i p_i(1 - p_i)(x_i^\top v)^2 \ge 0$, because each $p_i(1 - p_i) \in (0, 1/4]$. So $H$ is positive semidefinite everywhere and $L$ is convex: every local minimum is global.

It is strictly convex (positive definite Hessian) exactly when $Xv \ne 0$ for every $v \ne 0$, that is when $X$ has full column rank, since then $\sum_i p_i(1 - p_i)(x_i^\top v)^2 > 0$. Strict convexity guarantees at most one minimiser, but not that one exists: if the classes are perfectly separable, the loss keeps decreasing as $\|w\| \to \infty$ and there is no finite minimiser, which is one reason logistic regression is usually regularised.
:::

# Common mistakes
- **Forgetting the inner derivative in the chain rule.** $\frac{d}{dx}e^{2x} = 2e^{2x}$, not $e^{2x}$. In vector form the equivalent slip is a missing $X^\top$.
- **Wrong order or missing transpose in the backward pass.** For $u = Wx$, the gradient with respect to $x$ is $W^\top\nabla_uL$, not $W\nabla_uL$. Checking shapes catches this immediately.
- **Overwriting instead of accumulating.** When a variable feeds two later operations, the gradients from both paths must be **added**.
- **Treating $\nabla(w^\top Aw)$ as $2Aw$ for a non-symmetric $A$.** The general result is $(A + A^\top)w$.
- **Confusing the row and column conventions.** *Mathematics for Machine Learning* writes gradients as rows; most code stores them as columns. Be consistent within one derivation.
- **Assuming a zero gradient means a minimum.** It could be a maximum or a saddle; check the Hessian. For non-convex losses a minimum may be only local.
- **Using squared error with a sigmoid output for classification.** The gradient vanishes when the model is confidently wrong; cross-entropy avoids this.
- **Choosing a tiny finite-difference step.** $h = 10^{-15}$ gives rounding garbage; use $h \approx 10^{-5}$ to $10^{-6}$ with central differences in double precision.
- **Computing $\ln\sigma(z)$ naively.** For large negative $z$, $\sigma(z)$ underflows to 0 and the logarithm is $-\infty$; use `np.logaddexp` or a library's stable cross-entropy.
- **Forgetting the $1/n$ (or the 2) in a mean-squared-error gradient.** The direction is right but the step size is wrong; a gradient check catches it.

# Exam technique
- **Name the rule at each step**: "by the chain rule", "using $\sigma' = \sigma(1 - \sigma)$", "by Schwarz's theorem the Hessian is symmetric".
- **For loss gradients, differentiate with respect to the linear predictor first.** The result is almost always prediction minus target; then multiply by the features.
- **Write shapes beside every vector expression.** A gradient has the shape of the thing you differentiate with respect to.
- **In backpropagation, tabulate.** One column for each node, one row for forward values, one for backward signals. It makes partial credit easy to award.
- **For critical points, state the eigenvalue test and its conclusion** in one line each; for a $2 \times 2$ Hessian use determinant and trace.
- **Check one number numerically** when a derivation is long: a quick central difference at a convenient point often reveals a sign error.
- **Interpret the answer**: a negative gradient component means increasing that parameter decreases the loss.

# Board notes
This is a university topic. A-level Mathematics (AQA 7357, Edexcel 9MA0, OCR H240) covers single-variable differentiation, including the chain, product and quotient rules and the derivatives of exponentials and logarithms, which is the starting point here. A-level Further Mathematics adds some Maclaurin series, which are the one-variable Taylor expansions used for finite differences. Partial derivatives, gradients, Jacobians, Hessians and automatic differentiation are first-year university material: they appear in the vector calculus parts of mathematics courses and in mathematics for machine learning modules. Notation varies: *Mathematics for Machine Learning* writes $\frac{df}{dx}$ as a row vector, many machine learning texts write $\nabla_w L$ as a column, and physics texts write $\nabla f$ as a column. State your convention, especially in derivations that mix Jacobians and gradients.

# Connections
- **Linear algebra for data** (previous lesson): the gradient of $\|Xw - y\|^2$ gives the normal equations; the Hessian's eigenvalues come from the spectral theorem; the condition number reappears as the ratio of curvatures.
- **Optimisation and gradient descent** (next in this unit): learning rates, momentum, stochastic gradients and convergence rates, all built on the gradient and the Hessian.
- **Matrix calculus**: derivatives with respect to whole matrices, such as $\partial\operatorname{tr}(W^\top AW)/\partial W$, and the identities that make deep learning derivations short.
- **Information theory: entropy and KL divergence**: cross-entropy, whose gradient this lesson derived, is entropy plus a KL divergence.
- **Single-cell analysis**: methods such as scVI fit neural network models of gene expression by gradient-based optimisation, and UMAP lays out a neighbour graph by gradient descent on a cross-entropy between graph similarities and embedding similarities.

# Summary
- Training a model means minimising a differentiable loss; the gradient says which way is downhill and how steeply.
- The derivative is the best linear approximation: $f(x + h) \approx f(x) + \nabla f(x)^\top h$. Rates multiply along a chain.
- The gradient points in the direction of steepest ascent, has length equal to the steepest rate, and is perpendicular to contours; the directional derivative is $\nabla f^\top u$.
- Jacobians multiply under composition; gradients flow backwards through the transpose of each Jacobian.
- MSE gradient: $\frac2nX^\top(Xw - y)$. Logistic and softmax cross-entropy gradients: $\frac1nX^\top(p - y)$. In both, features times errors.
- The Hessian is symmetric; its eigenvalues classify critical points; positive semidefinite everywhere means convex, and then every local minimum is global.
- Backpropagation is reverse-mode autodiff: one backward pass gives the gradient with respect to all parameters at a few times the cost of the forward pass.
- Check gradients with central differences ($O(h^2)$ error) using $h \approx 10^{-5}$ to $10^{-6}$ and a relative-error test.
- Gradient descent on a quadratic converges when $0 < \eta < 2/\lambda_{\max}$ of the Hessian.

# Sources
- Deisenroth, Faisal and Ong, *Mathematics for Machine Learning* (Cambridge University Press, 2020; free PDF at mml-book.com), Chapter 5 (Vector Calculus): 5.1 differentiation of univariate functions, 5.2 partial differentiation and gradients, 5.3 gradients of vector-valued functions (Jacobians), 5.5 useful identities for computing gradients, 5.6 backpropagation and automatic differentiation, 5.7 higher-order derivatives, 5.8 linearisation and multivariate Taylor series. Chapter 7 (Continuous Optimization) for the gradient descent preview.
- Gilbert Strang, MIT 18.065 *Matrix Methods in Data Analysis, Signal Processing, and Machine Learning* (Spring 2018, MIT OpenCourseWare): the lectures on gradient descent and on backpropagation.
- Josh Starmer, StatQuest video index: the explainers on gradient descent, the chain rule and backpropagation, for a second, visual explanation.
- NumPy documentation for `numpy.logaddexp`. Every code block in this lesson was run in Python with NumPy 2 on simulated data, and every number in the worked examples and captions was computed and checked.

# Retrieval
Q: State the multivariable linear approximation.
A: $f(x + h) \approx f(x) + \nabla f(x)^\top h$ for small $h$.

Q: What is the directional derivative of $f$ in the unit direction $u$?
A: $D_uf = \nabla f^\top u$.

Q: Why does the gradient point in the direction of steepest ascent?
A: $\nabla f^\top u = \|\nabla f\|\cos\theta$ by Cauchy-Schwarz, which is largest when $u$ is parallel to $\nabla f$.

Q: What is $\sigma'(x)$ in terms of $\sigma(x)$, and its maximum value?
A: $\sigma(x)(1 - \sigma(x))$, with maximum 0.25 at $x = 0$.

Q: State the gradient of the mean squared error $\frac1n\|Xw - y\|^2$.
A: $\frac2nX^\top(Xw - y)$.

Q: What is the derivative of the binary cross-entropy with respect to the logit $z$?
A: $p - y$, prediction minus target.

Q: What is $\nabla_w(w^\top Aw)$?
A: $(A + A^\top)w$, which is $2Aw$ for symmetric $A$.

Q: How do Hessian eigenvalues classify a critical point?
A: All positive: minimum; all negative: maximum; mixed signs: saddle; any zero: inconclusive.

Q: Why is reverse mode used for training neural networks?
A: One reverse pass gives the gradient of a scalar loss with respect to all parameters; forward mode would need one pass per parameter.

Q: What are the error orders of forward and central differences?
A: Forward $O(h)$, central $O(h^2)$.

Q: What learning rates make gradient descent converge on a quadratic with Hessian $H$?
A: $0 < \eta < 2/\lambda_{\max}(H)$.

# Questions
::: q mcq d1 id=cag-01 sec=1
In gradient-based training, what does the gradient of the loss with respect to the parameters tell you?
- [ ] The best possible parameters
- [x] The direction in parameter space in which the loss increases fastest, and how fast
- [ ] The value of the loss at the minimum
- [ ] How many steps training will take
- [ ] Whether the loss is convex
--- explanation
The gradient is local information: the direction of steepest increase and its rate, at the current point. You step against it. It does not locate the minimum directly, predict the number of steps, or certify convexity (that needs the Hessian everywhere).
:::

::: q numeric d1 id=cag-02 sec=2 answer=1 tol=0
For $f(x) = \ln(1 + e^{2x})$, what is $f'(0)$?
--- explanation
$f'(x) = 2e^{2x}/(1 + e^{2x}) = 2\sigma(2x)$, so $f'(0) = 2 \times 0.5 = 1$.
:::

::: q mcq d2 id=cag-03 sec=2
Which expression equals the derivative of $\tanh(3x^2)$?
- [ ] $1 - \tanh^2(3x^2)$
- [x] $6x\,(1 - \tanh^2(3x^2))$
- [ ] $6x\tanh(3x^2)$
- [ ] $6x\,(1 + \tanh^2(3x^2))$
- [ ] $3(1 - \tanh^2 x)$
--- explanation
Chain rule: outer derivative $1 - \tanh^2(u)$ at $u = 3x^2$, times inner derivative $6x$. The first option forgets the inner derivative; the fourth has the wrong sign in the tanh derivative; the others misapply the rule.
:::

::: q numeric d1 id=cag-04 sec=3 answer=8 tol=0.001
For $f(x, y) = x^2y + 3y$, what is the directional derivative at $(2, 1)$ in the direction of the vector $(3, 4)$?
--- explanation
$\nabla f(2, 1) = (4, 7)$ and the unit vector is $(0.6, 0.8)$, so $D_uf = 2.4 + 5.6 = 8$.
:::

::: q numeric d2 id=cag-05 sec=3 answer=5 tol=0.001
At a point where $\nabla f = (3, -4)$, what is the greatest rate of decrease of $f$ (as a positive number)?
--- explanation
The steepest descent direction is $-\nabla f/\|\nabla f\| = (-3, 4)/5$, and the rate of decrease is $\|\nabla f\| = 5$.
:::

::: q mcq d2 id=cag-06 sec=3
Which statement about the gradient at a point where it is non-zero is **false**?
- [ ] It is perpendicular to the contour of $f$ through that point
- [ ] Its length is the largest directional derivative at that point
- [ ] Moving perpendicular to it leaves $f$ unchanged to first order
- [x] It points towards the global minimum of $f$
- [ ] Moving against it decreases $f$ for small enough steps
--- explanation
The gradient is local: it points uphill, perpendicular to the local contour, and its negative is locally downhill. It need not point towards the global minimum; on a long curved valley it points across the valley, not along it.
:::

::: q mcq d2 id=cag-07 sec=4
A layer computes $a = \tanh(Wx + b)$ with $W \in \mathbb{R}^{4 \times 3}$. What is the Jacobian $\partial a/\partial x$?
- [ ] $W$, a $4 \times 3$ matrix
- [x] $\operatorname{diag}(1 - a_1^2, \dots, 1 - a_4^2)\,W$, a $4 \times 3$ matrix
- [ ] $W^\top\operatorname{diag}(1 - a_i^2)$, a $3 \times 4$ matrix
- [ ] $\operatorname{diag}(1 - a_i^2)$, a $4 \times 4$ matrix
- [ ] A $3 \times 3$ matrix
--- explanation
Chain rule: Jacobian of the element-wise tanh (diagonal, $4 \times 4$) times the Jacobian of $Wx + b$ (which is $W$, $4 \times 3$), giving $4 \times 3$, outputs by inputs. The transposed form is what multiplies a gradient on the backward pass, not the Jacobian itself.
:::

::: q numeric d2 id=cag-08 sec=4 answer=0 tol=0
Let $f(x, y) = x^2 + y^2$ with $x = \cos t$, $y = \sin t$. What is $df/dt$ at $t = 1$?
--- explanation
$df/dt = 2x(-\sin t) + 2y\cos t = -2\cos t\sin t + 2\sin t\cos t = 0$ for every $t$: the path runs along the contour $f = 1$.
:::

::: q mcq d2 id=cag-09 sec=5
In logistic regression with cross-entropy loss, what is the gradient of one observation's loss with respect to its linear predictor $z_i = x_i^\top w$?
- [ ] $(p_i - y_i)\,p_i(1 - p_i)$
- [x] $p_i - y_i$
- [ ] $y_i/p_i$
- [ ] $-\ln p_i$
- [ ] $(p_i - y_i)^2$
--- explanation
The factor $p_i(1 - p_i)$ from the sigmoid cancels against the derivative of the logarithms, leaving prediction minus target. The first option is the gradient you would get from squared error with a sigmoid output.
:::

::: q numeric d2 id=cag-10 sec=5 answer=-0.2 tol=0.0001
An observation has $y = 1$, features $x = (1, 0.5)$, and predicted probability $p = 0.8$. With $n = 1$, what is the first component of its logistic-loss gradient $x(p - y)$?
--- explanation
$p - y = 0.8 - 1 = -0.2$, so the gradient is $x(p - y) = (-0.2, -0.1)$ and its first component is $-0.2$. Both components are negative, so a gradient step increases both weights, raising $z$ and pushing $p$ towards 1.
:::

::: q mcq d3 id=cag-11 sec=5
Why is squared error a poor loss for a sigmoid classifier that is confidently wrong ($p \approx 0$ but $y = 1$)?
- [ ] Squared error is not differentiable at $p = 0$
- [x] Its gradient with respect to $z$ contains the factor $p(1 - p)$, which is almost zero, so learning stalls
- [ ] Its gradient is too large and causes divergence
- [ ] Squared error cannot be computed for probabilities
- [ ] Squared error gives the same gradient as cross-entropy
--- explanation
$\partial(p - y)^2/\partial z = 2(p - y)p(1 - p)$, and $p(1 - p) \approx 0$ when the sigmoid saturates. Cross-entropy's gradient $p - y \approx -1$ stays large. Squared error is differentiable everywhere and certainly computable.
:::

::: q mcq d2 id=cag-12 sec=6
At a critical point of $f(x, y) = x^3 - 3x + y^2$, the Hessian is $\operatorname{diag}(-6, 2)$. What kind of point is it?
- [ ] A local minimum
- [ ] A local maximum
- [x] A saddle point
- [ ] The test is inconclusive
- [ ] A global minimum
--- explanation
The eigenvalues $-6$ and $2$ have opposite signs, so $f$ falls along $x$ and rises along $y$: a saddle, at $(-1, 0)$. The point $(1, 0)$, with Hessian $\operatorname{diag}(6, 2)$, is the local minimum, and there is no global minimum since $f \to -\infty$ as $x \to -\infty$.
:::

::: q numeric d2 id=cag-13 sec=6 answer=4.414 tol=0.002
What is the largest eigenvalue of the Hessian of $f(x, y) = x^2 + xy + 2y^2$? Give three decimal places.
--- explanation
The Hessian is $\begin{pmatrix}2 & 1\\1 & 4\end{pmatrix}$: trace 6, determinant 7, so $\lambda = 3 \pm\sqrt2$, about 4.414 and 1.586.
:::

::: q mcq d2 id=cag-14 sec=6
Which of these losses is **not** convex in its parameters?
- [ ] Mean squared error of linear regression
- [ ] Cross-entropy of logistic regression
- [ ] Ridge regression loss
- [x] Mean squared error of a neural network with a hidden layer
- [ ] Mean absolute error of linear regression
--- explanation
The first three have positive semidefinite Hessians everywhere, and the mean absolute error is a sum of convex functions of $w$. A hidden layer breaks convexity: permuting hidden units gives the same function with different weights, so there are several separated minima.
:::

::: q mcq d2 id=cag-15 sec=7
A function has 1,000,000 inputs (the parameters) and 1 output (the loss). How many passes does each mode of automatic differentiation need to compute the full gradient?
- [ ] Forward 1, reverse 1,000,000
- [x] Forward 1,000,000, reverse 1
- [ ] Both 1
- [ ] Both 1,000,000
- [ ] Forward 2, reverse 2
--- explanation
Forward mode gives the derivative along one input direction per pass; reverse mode gives the derivative of one output with respect to every input per pass. For a scalar loss, reverse mode (backpropagation) needs one pass.
:::

::: q numeric d2 id=cag-16 sec=7 answer=-1 tol=0.0001
For the logistic neuron $z = wx + b$, $a = \sigma(z)$, cross-entropy loss, with $x = 2$, $w = 0.5$, $b = -1$, $t = 1$, what is $\partial L/\partial w$?
--- explanation
$z = 0$, $a = 0.5$, $\partial L/\partial z = a - t = -0.5$, and $\partial z/\partial w = x = 2$, so $\partial L/\partial w = -1$.
:::

::: q mcq d2 id=cag-17 sec=8
Why does the central difference $\frac{f(x + h) - f(x - h)}{2h}$ have a smaller truncation error than the forward difference?
- [ ] It uses two evaluations instead of one
- [x] In the Taylor expansions, the $h^2f''$ terms cancel, leaving an error of order $h^2$ rather than $h$
- [ ] It avoids rounding error entirely
- [ ] It divides by $2h$, which is larger
- [ ] It is exact for all polynomials
--- explanation
Subtracting the expansions of $f(x \pm h)$ cancels all even-power terms, so the leading error is $\frac{h^2}{6}f'''(x)$. Rounding error is not avoided (it still grows like $1/h$), and the formula is exact only for polynomials of degree at most 2.
:::

::: q numeric d2 id=cag-18 sec=8 answer=0.98 tol=0.005
A gradient check compares $g$ with $\tilde g$, where $g = 100\,\tilde g$ because of a missing factor $1/n$ with $n = 100$. What is the relative error $\|g - \tilde g\|/(\|g\| + \|\tilde g\|)$, to two decimal places?
--- explanation
$\|g - \tilde g\| = 99\|\tilde g\|$ and $\|g\| + \|\tilde g\| = 101\|\tilde g\|$, so the ratio is $99/101 \approx 0.98$, far above the $10^{-7}$ expected for a correct gradient.
:::

::: q numeric d2 id=cag-19 sec=9 answer=0.238 tol=0.002
The Hessian of a quadratic loss is $\begin{pmatrix}2 & 3\\3 & 7\end{pmatrix}$. Above what learning rate does gradient descent diverge? Give three decimal places.
--- explanation
$\lambda_{\max} = (9 + \sqrt{61})/2 \approx 8.405$, so the limit is $2/8.405 \approx 0.238$.
:::

::: q numeric d3 id=cag-20 sec=9 answer=0.881 tol=0.002
For the same Hessian, with $\eta = 0.2$, by what factor is the error along the eigenvector with the **smallest** eigenvalue multiplied at each step? Give three decimal places.
--- explanation
$\lambda_{\min} = (9 - \sqrt{61})/2 \approx 0.5949$. The factor is $1 - 0.2 \times 0.5949 \approx 0.881$. The error in this flat direction shrinks by only about 12% per step, which is why ill-conditioned problems make gradient descent slow.
:::

::: q mcq d2 id=cag-21 sec=10
An exam asks for the gradient of $f(w) = \|Aw - b\|^2$ with $A \in \mathbb{R}^{5 \times 3}$. Which answer has the right form and shape?
- [ ] $2(Aw - b)$, a vector of length 5
- [x] $2A^\top(Aw - b)$, a vector of length 3
- [ ] $2A(Aw - b)$, which does not exist
- [ ] $2A^\top A$, a $3 \times 3$ matrix
- [ ] $(Aw - b)^\top(Aw - b)$, a scalar
--- explanation
The gradient has the shape of $w$, length 3. $2(Aw - b)$ is the gradient with respect to the residual, not $w$; $2A^\top A$ is the Hessian; the last option is the function itself.
:::

::: q written d2 id=cag-22 sec=5 marks=5
Derive the gradient of the logistic regression loss $L(w) = -\frac1n\sum_i[y_i\ln p_i + (1 - y_i)\ln(1 - p_i)]$, where $p_i = \sigma(x_i^\top w)$, and write it in matrix form.
--- markscheme
- B1 States or proves $\sigma'(z) = \sigma(z)(1 - \sigma(z))$.
- M1 Differentiates one term with respect to $z_i$ using the chain rule through $\ln p_i$ and $\ln(1 - p_i)$.
- A1 Simplifies to $p_i - y_i$.
- M1 Uses $\partial z_i/\partial w = x_i$ and sums over observations.
- A1 Writes $\nabla L = \frac1nX^\top(p - y)$ with correct shapes (one entry per feature).
--- model
With $z_i = x_i^\top w$ and $p_i = \sigma(z_i)$, $\sigma' = \sigma(1 - \sigma)$ gives $dp_i/dz_i = p_i(1 - p_i)$. For one term, $\frac{\partial}{\partial z_i}[-y_i\ln p_i - (1 - y_i)\ln(1 - p_i)] = -\frac{y_i}{p_i}p_i(1 - p_i) + \frac{1 - y_i}{1 - p_i}p_i(1 - p_i) = -y_i(1 - p_i) + (1 - y_i)p_i = p_i - y_i$. Since $\partial z_i/\partial w = x_i$, $\nabla L = \frac1n\sum_i(p_i - y_i)x_i = \frac1nX^\top(p - y)$, a vector of length $p$ (the number of features), the same shape as $w$.
--- explanation
The cancellation to $p_i - y_i$ is the step examiners look for. Writing the sum as $X^\top(p - y)$ earns the final mark.
:::

::: q written d3 id=cag-23 sec=7 marks=6
A network has $h = \tanh(w_1x)$, $\hat y = w_2h$ and $L = \frac12(\hat y - t)^2$, with $x = 1$, $t = 2$, $w_1 = 0.5$, $w_2 = 2$. Use backpropagation to find $\partial L/\partial w_1$ and $\partial L/\partial w_2$ to four decimal places, and explain how the computation would change if $h$ were also added directly to the output, $\hat y = w_2h + h$.
--- markscheme
- B1 Forward pass: $h \approx 0.4621$, $\hat y \approx 0.9242$, $L \approx 0.5786$.
- M1 $\partial L/\partial\hat y = \hat y - t \approx -1.0758$; $\partial L/\partial w_2 = (\hat y - t)h \approx -0.4971$.
- M1 $\partial L/\partial h = (\hat y - t)w_2 \approx -2.1515$, then multiplies by $1 - h^2 \approx 0.7864$.
- A1 $\partial L/\partial w_1 \approx -1.6921$.
- B1 With the skip connection, $h$ reaches $\hat y$ by two paths, so the contributions add: $\partial\hat y/\partial h = w_2 + 1$.
- B1 Notes the forward values change as well ($\hat y = 3h \approx 1.3864$), so the gradients must be recomputed, not just rescaled.
--- model
Forward: $h = \tanh 0.5 \approx 0.4621$, $\hat y \approx 0.9242$, $L = \frac12(1.0758)^2 \approx 0.5786$. Backward: $\partial L/\partial\hat y \approx -1.0758$. Then $\partial L/\partial w_2 = -1.0758 \times 0.4621 \approx -0.4971$ and $\partial L/\partial h = -1.0758 \times 2 \approx -2.1515$. Through tanh: $1 - h^2 \approx 0.7864$, so $\partial L/\partial z \approx -1.6921$, and since $z = w_1x$ with $x = 1$, $\partial L/\partial w_1 \approx -1.6921$. With $\hat y = w_2h + h$, the value $h$ feeds the output along two paths, so $\partial\hat y/\partial h = w_2 + 1 = 3$ and the signals from both paths are added at $h$. The forward pass changes too: $\hat y = 3h \approx 1.3864$, so $\hat y - t \approx -0.6136$ and every gradient must be recomputed from the new forward values.
--- explanation
"Multiply along paths, add across paths": the skip connection is the simplest example of a value used twice, which is why autodiff code accumulates gradients with `+=`.
:::

::: q written d2 id=cag-24 sec=8 marks=4
Using Taylor expansions, show that the central difference has truncation error of order $h^2$, and explain why making $h$ extremely small (for example $10^{-14}$) gives a worse estimate in double precision.
--- markscheme
- M1 Writes the expansions of $f(x + h)$ and $f(x - h)$ to the cubic term.
- A1 Subtracts and divides by $2h$ to get $f'(x) + \frac{h^2}{6}f'''(x) + \dots$.
- B1 Explains cancellation: $f(x + h)$ and $f(x - h)$ agree in most digits, so their difference is dominated by rounding error of size about $\varepsilon|f|$.
- B1 States that this rounding error is divided by $2h$, so it grows like $1/h$, and the total error is minimised at a moderate $h$ (around $10^{-5}$).
--- model
$f(x \pm h) = f(x) \pm hf'(x) + \frac{h^2}{2}f''(x) \pm \frac{h^3}{6}f'''(x) + O(h^4)$. Subtracting, $f(x + h) - f(x - h) = 2hf'(x) + \frac{h^3}{3}f'''(x) + O(h^5)$, and dividing by $2h$ gives $f'(x) + \frac{h^2}{6}f'''(x) + O(h^4)$: error of order $h^2$. In floating point each evaluation carries a relative rounding error near $\varepsilon \approx 2.2 \times 10^{-16}$. When $h$ is tiny the two values agree in almost all digits, so the subtraction leaves mostly rounding noise of size about $\varepsilon|f(x)|$, which division by $2h$ magnifies to about $\varepsilon|f|/h$. At $h = 10^{-14}$ that is of order $10^{-2}$, far worse than the $10^{-11}$ achievable near $h = 10^{-5}$, where truncation and rounding errors balance.
--- explanation
Total error $\approx Ch^2 + \varepsilon'/h$ is minimised at $h \propto \varepsilon^{1/3}$.
:::

::: q mcq d1 id=cag-25 sec=6 kind=detail
Which theorem guarantees that the Hessian of a function with continuous second partial derivatives is symmetric?
- [ ] The spectral theorem
- [x] Schwarz's (Clairaut's) theorem on mixed partial derivatives
- [ ] Taylor's theorem
- [ ] The mean value theorem
- [ ] The Cauchy-Schwarz inequality
--- explanation
Schwarz's theorem says $\partial^2f/\partial x\partial y = \partial^2f/\partial y\partial x$ when these are continuous. The spectral theorem then applies because the Hessian is symmetric, but it does not prove the symmetry.
:::

::: q numeric d1 id=cag-26 sec=2 kind=detail answer=0.25 tol=0
What is the maximum value of the derivative of the logistic sigmoid $\sigma(x) = 1/(1 + e^{-x})$?
--- explanation
$\sigma'(x) = \sigma(1 - \sigma)$ is largest when $\sigma = 0.5$, at $x = 0$, giving $0.25$. Multiplying ten such factors gives at most $0.25^{10} \approx 9.5 \times 10^{-7}$, the vanishing gradient problem.
:::

::: q mcq d1 id=cag-27 sec=7 kind=detail
Backpropagation is a special case of which technique?
- [ ] Symbolic differentiation
- [ ] Numerical differentiation by finite differences
- [x] Reverse-mode automatic differentiation
- [ ] Forward-mode automatic differentiation
- [ ] Newton's method
--- explanation
It applies the chain rule from the output backwards through a recorded computational graph, which is reverse-mode autodiff. It is exact (unlike finite differences) and works on the computation rather than on formulas (unlike symbolic differentiation).
:::

::: q numeric d2 id=cag-28 sec=8 kind=detail answer=-5 tol=0.5
In double precision, roughly what is $\log_{10}$ of the step size $h$ that minimises the total error of a central difference? (Give the exponent, for example $-3$ for $h = 10^{-3}$.)
--- explanation
$h \propto \varepsilon^{1/3} \approx (2.2 \times 10^{-16})^{1/3} \approx 6 \times 10^{-6}$, so about $10^{-5}$; the model in the lesson gives about $8 \times 10^{-6}$. Values of $10^{-5}$ to $10^{-6}$ are standard.
:::

::: q mcq d2 id=cag-29 sec=4 kind=detail
In *Mathematics for Machine Learning*, how is the gradient of a scalar function $f: \mathbb{R}^n \to \mathbb{R}$ oriented, and why?
- [ ] As a column, to match the shape of the parameters
- [x] As a row ($1 \times n$), so that it is a special case of the $m \times n$ Jacobian
- [ ] As an $n \times n$ matrix
- [ ] As a scalar
- [ ] It is never written as a vector
--- explanation
The book treats the gradient as the Jacobian of a function with one output, so it is $1 \times n$. Most code stores it as a column with the parameters' shape. The numbers are the same; only the orientation differs.
:::

::: q numeric d2 id=cag-30 sec=9 kind=detail answer=0.734 tol=0.002
In worked example 3, what is the mean squared error after one gradient step with $\eta = 0.1$ from $w = (0, 0)$? Give three decimal places.
--- explanation
$w = (0.6, 1.15)$; residuals $-0.4, -1.25, -1.1, 0.05$; squares sum to $2.935$; divided by 4 gives $0.73375 \approx 0.734$.
:::

::: q mcq d2 id=cag-31 sec=5 kind=detail
Adding the penalty $\lambda\|w\|^2$ to a loss adds what to its gradient, and what is this called in deep learning?
- [ ] $\lambda w$; dropout
- [x] $2\lambda w$; weight decay
- [ ] $\lambda\operatorname{sign}(w)$; weight decay
- [ ] $2\lambda$; early stopping
- [ ] $\lambda\|w\|$; batch normalisation
--- explanation
$\nabla(\lambda w^\top w) = 2\lambda w$, which shrinks every weight by a fixed fraction each step: weight decay. $\lambda\operatorname{sign}(w)$ is the subgradient of the $\ell_1$ penalty $\lambda\|w\|_1$.
:::
