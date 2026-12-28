---
id: ds.mathematics-for-machine-learning.optimisation-and-gradient-descent
title: Optimisation and gradient descent
version: 1
updated: 2026-12-28
minutes: 130
---
# Objectives
- Explain why fitting a model is an optimisation problem, and distinguish the loss you minimise from the error you care about.
- State and prove the first- and second-order conditions for a minimum, and recognise saddle points.
- Define convex sets and convex functions, prove the first- and second-order characterisations, and prove that every local minimum of a convex function is global.
- State the gradient descent update, prove the descent lemma for $L$-smooth functions, and prove the $O(1/k)$ rate on smooth convex functions and the linear rate on strongly convex ones.
- Analyse gradient descent exactly on a quadratic: the stability limit $\eta < 2/\lambda_{\max}$, the best fixed step $2/(\lambda_{\min} + \lambda_{\max})$, and the role of the condition number.
- Choose step sizes with backtracking line search and schedules, and explain momentum, Nesterov acceleration, stochastic and mini-batch gradients, AdaGrad, RMSProp and Adam (including Adam's bias correction).
- Derive Newton's method, explain its quadratic convergence and its cost, and solve equality-constrained problems with Lagrange multipliers.
- Write, run and diagnose these optimisers in NumPy.

# Prerequisites
- The lesson on calculus and gradients: gradients, the Hessian, the second-order Taylor expansion, and the gradients of the mean squared error and the logistic loss.
- The lesson on linear algebra for data: eigenvalues and eigenvectors of symmetric matrices, the spectral theorem, least squares.
- Basic Python and NumPy.

# Why optimisation is the engine of learning
A model is a family of functions with adjustable parameters $w$. Training means choosing $w$, and almost every training method in data science is stated as: **find the $w$ that makes a loss as small as possible**. Linear regression minimises the mean squared error. Logistic regression minimises the cross-entropy. A neural network minimises a loss over millions of weights. Even methods that do not look like optimisation usually are: $k$-means minimises the within-cluster sum of squares, principal component analysis maximises captured variance, t-SNE and UMAP minimise a mismatch between neighbourhoods in high and low dimensions, and scVI maximises a lower bound on a likelihood.

The general problem is

$$\min_{w \in \mathbb{R}^p} f(w), \qquad f(w) = \frac1n\sum_{i=1}^n \ell(w; x_i, y_i) + \lambda R(w),$$

an average of per-example losses (the **empirical risk**) plus an optional penalty $R$. Three features of this problem shape everything in this lesson.

1. **It is large.** $p$ can be millions and $n$ can be millions. Anything that costs $p^3$ (inverting a Hessian) or touches every example for every small move is too slow. This is why first-order methods, which use only gradients, dominate.
2. **It is a sum.** The gradient of an average is the average of the gradients. A random sample of the examples gives a cheap, noisy, unbiased estimate of the gradient. This is stochastic gradient descent.
3. **The loss is not the goal.** You minimise training loss, but you care about error on new data. An optimiser that drives training loss to its exact minimum is not necessarily the one that generalises best, and stopping early is itself a form of regularisation. Optimisation is a tool in service of prediction, not an end.

There are two broad families of method. **Closed-form solutions** jump straight to the answer: least squares has the normal equations $X^\top Xw = X^\top y$. **Iterative methods** start somewhere and improve step by step, $w_0, w_1, w_2, \dots$, using local information (the value, the gradient, perhaps the Hessian) at each point. Most models have no closed form, so iterative methods are the workhorse. This lesson follows Chapter 7 (Continuous Optimization) of *Mathematics for Machine Learning*, adds the convergence proofs that university modules examine, and covers the optimisers you will actually call in PyTorch or scikit-learn.

Pause and predict: the gradient of $f(w) = \frac1n\sum_i \ell_i(w)$ costs $n$ per-example gradients. If you instead pick one example $i$ at random and use $\nabla\ell_i(w)$, what is the expected value of your estimate, and what have you given up?

# Minima, critical points and optimality conditions
**Definitions.** A point $w^*$ is a **global minimiser** of $f$ if $f(w^*) \le f(w)$ for every $w$. It is a **local minimiser** if this holds for every $w$ in some ball around $w^*$. It is **strict** if the inequality is strict for $w \ne w^*$. A **critical** (stationary) point is one where $\nabla f(w) = 0$.

**First-order necessary condition.** If $f$ is differentiable and $w^*$ is a local minimiser, then $\nabla f(w^*) = 0$.

*Proof.* Suppose $g = \nabla f(w^*) \ne 0$. By the linear approximation, $f(w^* - tg) = f(w^*) - t\|g\|^2 + o(t)$. For small enough $t > 0$ the $-t\|g\|^2$ term beats the $o(t)$ term, so $f(w^* - tg) < f(w^*)$, contradicting local minimality. $\blacksquare$

The condition is necessary, not sufficient: $f(x) = x^3$ has $f'(0) = 0$ but no minimum at 0, and $f(x, y) = x^2 - y^2$ has a zero gradient at the origin, which is a **saddle point**: a minimum along $x$ and a maximum along $y$.

**Second-order conditions.** Let $H = \nabla^2 f(w^*)$ be the Hessian at a critical point. The second-order Taylor expansion gives

$$f(w^* + h) = f(w^*) + \tfrac12 h^\top H h + o(\|h\|^2).$$

- *Necessary:* if $w^*$ is a local minimiser, $H$ is positive semidefinite. (If $h^\top Hh < 0$ for some $h$, then $f(w^* + th) < f(w^*)$ for small $t$.)
- *Sufficient:* if $\nabla f(w^*) = 0$ and $H$ is positive definite, $w^*$ is a strict local minimiser. (By the spectral theorem $h^\top Hh \ge \lambda_{\min}\|h\|^2$ with $\lambda_{\min} > 0$, which beats the $o(\|h\|^2)$ term for small $h$.)

In eigenvalue terms: all eigenvalues positive, a strict local minimum; all negative, a strict local maximum; mixed signs, a saddle; some zero with the rest of one sign, the test is inconclusive (look at higher-order terms, as for $x^4$ versus $-x^4$).

**Why saddles matter.** In a high-dimensional non-convex loss, a random critical point is far more likely to be a saddle than a minimum: a minimum needs every one of $p$ curvatures to be positive. Plain gradient descent slows down near saddles because the gradient is small there, but it escapes them in practice, because the negative-curvature direction is unstable and any small perturbation (including the noise of stochastic gradients) grows along it. Much of the folklore that "neural networks get stuck in local minima" is really about plateaus and saddles.

**Existence.** A minimiser need not exist. $f(x) = e^x$ is bounded below by 0 but never reaches it. Logistic regression on perfectly separable data has no finite minimiser: the loss keeps decreasing as the weights grow. A continuous function on a closed bounded set always attains its minimum (the extreme value theorem), and so does a continuous **coercive** function (one with $f(w) \to \infty$ as $\|w\| \to \infty$), such as any loss with a ridge penalty $\lambda\|w\|^2$ added. This is one of the quiet reasons regularisation is so common.

Pause and predict: $f(x, y) = x^2 + xy + y^2$ and $g(x, y) = x^2 + 3xy + y^2$ both have a critical point at the origin. Using the determinant of the Hessian, which one has a minimum there?

# Convex sets and convex functions
Convexity is the property that makes optimisation easy, and the language in which most guarantees are stated.

**Convex set.** A set $C$ is convex if for any two points in it, the whole segment between them is in it: $x, y \in C$ and $\theta \in [0, 1]$ imply $\theta x + (1 - \theta)y \in C$. Balls, half-spaces, the probability simplex and the positive orthant are convex; a ring (annulus) is not.

**Convex function.** A function $f$ is convex if its domain is convex and for all $x, y$ and $\theta \in [0, 1]$,

$$f(\theta x + (1 - \theta)y) \le \theta f(x) + (1 - \theta)f(y).$$

Geometrically: the chord between any two points on the graph lies on or above the graph. It is **strictly convex** if the inequality is strict whenever $x \ne y$ and $0 < \theta < 1$.

::: viz plot x=-3:3 y=-1:8 | The function $f(x) = x^2/2 + \sin x$ (convex, because $f''(x) = 1 - \sin x \ge 0$) and the chord joining the points above $x = a$ and $x = b$. Drag a and b anywhere: the chord never dips below the curve, which is the definition of convexity. Now imagine replacing $\sin x$ by $3\sin x$: then $f''$ can be $-2$, and near $x = \pi/2$ a short chord would fall below the curve.
y = x^2/2 + sin(x)
y = (a^2/2 + sin(a)) + ((b^2/2 + sin(b)) - (a^2/2 + sin(a)))/(b - a)*(x - a)
param a = -2 [-3, 3]
param b = 2 [-3, 3]
:::

**First-order characterisation.** A differentiable $f$ is convex if and only if

$$f(y) \ge f(x) + \nabla f(x)^\top(y - x) \quad\text{for all } x, y.$$

The tangent plane at any point is a global under-estimator.

*Proof (convex implies tangent below).* Fix $x, y$ and $t \in (0, 1]$. Convexity with $\theta = 1 - t$ gives $f(x + t(y - x)) \le (1 - t)f(x) + tf(y)$, so $\dfrac{f(x + t(y - x)) - f(x)}{t} \le f(y) - f(x)$. Let $t \to 0$: the left side tends to the directional derivative $\nabla f(x)^\top(y - x)$. $\blacksquare$

*Proof (tangent below implies convex).* Let $z = \theta x + (1 - \theta)y$. Apply the inequality at $z$ twice: $f(x) \ge f(z) + \nabla f(z)^\top(x - z)$ and $f(y) \ge f(z) + \nabla f(z)^\top(y - z)$. Multiply by $\theta$ and $1 - \theta$ and add: the gradient terms combine to $\nabla f(z)^\top(\theta x + (1 - \theta)y - z) = 0$, leaving $\theta f(x) + (1 - \theta)f(y) \ge f(z)$. $\blacksquare$

**The key consequence.** If $f$ is convex and differentiable and $\nabla f(x^*) = 0$, then $f(y) \ge f(x^*) + 0$ for every $y$: **a critical point of a convex function is a global minimiser.** More generally, for any convex $f$ (differentiable or not), every local minimum is global. *Proof.* If $x$ is a local minimiser and $f(y) < f(x)$ for some $y$, then points $x + t(y - x)$ with small $t > 0$ are close to $x$ and satisfy $f(x + t(y - x)) \le (1 - t)f(x) + tf(y) < f(x)$, a contradiction. $\blacksquare$ This single fact is why convex problems are "easy": there are no bad valleys to get trapped in.

**Second-order characterisation.** A twice-differentiable $f$ is convex if and only if its Hessian is positive semidefinite everywhere. (In one variable: $f'' \ge 0$.) If the Hessian is positive definite everywhere, $f$ is strictly convex. The converse of that last statement fails: $x^4$ is strictly convex but $f''(0) = 0$.

**Two quantitative strengthenings.** The convergence results below need numbers, not just signs.

- $f$ is **$L$-smooth** if its gradient is $L$-Lipschitz: $\|\nabla f(x) - \nabla f(y)\| \le L\|x - y\|$. For twice-differentiable $f$ this is the same as every Hessian eigenvalue lying in $[-L, L]$. Smoothness bounds how fast the slope can change, so it bounds how far a gradient step can be trusted.
- $f$ is **$\mu$-strongly convex** ($\mu > 0$) if $f(y) \ge f(x) + \nabla f(x)^\top(y - x) + \frac{\mu}{2}\|y - x\|^2$: it curves up at least as fast as a parabola with curvature $\mu$. For twice-differentiable $f$, every Hessian eigenvalue is at least $\mu$.

The ratio $\kappa = L/\mu$ is the **condition number**. For a quadratic $\frac12 w^\top Aw$ it is $\lambda_{\max}/\lambda_{\min}$, the same condition number as in linear algebra. It will turn out to control the speed of every first-order method.

**Which losses are convex?** Mean squared error of a linear model (Hessian $\frac2nX^\top X$, positive semidefinite); logistic and softmax cross-entropy of a linear model (Hessian $\frac1nX^\top DX$, as derived in the calculus lesson); hinge loss of a support vector machine; the $\ell_1$ and $\ell_2$ penalties. Sums of convex functions are convex, and so are convex functions of affine maps. Neural network losses are **not** convex: swapping two hidden units gives the same function with different weights, so there are many separate minimisers, and the segment between two of them usually passes over a ridge.

Pause and predict: is $f(w) = \|Xw - y\|^2 + \lambda\|w\|^2$ with $\lambda > 0$ strongly convex? What is $\mu$?

# Gradient descent and the descent lemma
**The algorithm.** Start at $w_0$. Repeat

$$w_{k+1} = w_k - \eta\,\nabla f(w_k),$$

where $\eta > 0$ is the **step size** or **learning rate**. Stop when the gradient is small, the loss stops falling, or a budget of steps runs out.

The calculus lesson showed why this goes downhill for small $\eta$: $f(w - \eta g) \approx f(w) - \eta\|g\|^2$. The question this section answers is **how small** $\eta$ must be, and **how fast** the method then converges. The answer comes from smoothness.

**The descent lemma.** If $f$ is $L$-smooth, then for all $x, y$,

$$f(y) \le f(x) + \nabla f(x)^\top(y - x) + \frac{L}{2}\|y - x\|^2.$$

The function lies below a parabola of curvature $L$ that touches it at $x$.

*Proof.* Write $f(y) - f(x) = \int_0^1 \nabla f(x + t(y - x))^\top(y - x)\,dt$ (the fundamental theorem of calculus along the segment). Subtract $\nabla f(x)^\top(y - x) = \int_0^1\nabla f(x)^\top(y - x)\,dt$:

$$f(y) - f(x) - \nabla f(x)^\top(y - x) = \int_0^1\big(\nabla f(x + t(y - x)) - \nabla f(x)\big)^\top(y - x)\,dt.$$

By Cauchy-Schwarz and the Lipschitz condition the integrand is at most $Lt\|y - x\|^2$, and $\int_0^1 Lt\,dt = L/2$. $\blacksquare$

::: viz plot x=-4:4 y=-2:10 | The convex function $f(x) = x^2/2 + \sin x$, whose second derivative $1 - \sin x$ never exceeds 2, so it is $L$-smooth with $L = 2$, together with the quadratic upper bound $f(a) + f'(a)(x - a) + \frac{L}{2}(x - a)^2$ built at the point $a$. With L = 2, drag a anywhere: the parabola touches the curve at $a$ and stays above it everywhere. Now set L = 1 and move a to about $-1.57$ (that is, $-\pi/2$): the parabola dips below the curve, so the bound fails. Gradient descent with $\eta = 1/L$ jumps to the bottom of this parabola, which is why it needs the true $L$.
y = x^2/2 + sin(x)
y = a^2/2 + sin(a) + (a + cos(a))*(x - a) + L/2*(x - a)^2
param a = 1 [-3.5, 3.5]
param L = 2 [0.5, 4]
:::

**Every step decreases $f$ when $\eta \le 1/L$.** Put $x = w_k$ and $y = w_{k+1} = w_k - \eta g$ with $g = \nabla f(w_k)$:

$$f(w_{k+1}) \le f(w_k) - \eta\|g\|^2 + \frac{L\eta^2}{2}\|g\|^2 = f(w_k) - \eta\Big(1 - \frac{L\eta}{2}\Big)\|g\|^2.$$

The bracket is positive for $0 < \eta < 2/L$, so the loss strictly decreases unless the gradient is zero. The guaranteed decrease is largest at $\eta = 1/L$, where it equals $\frac{1}{2L}\|g\|^2$. Notice what the right-hand side is: the minimum of the parabola in the visual. Gradient descent with step $1/L$ minimises the upper bound at each step.

**Consequence for any $L$-smooth function (convex or not).** Summing the decrease over $k$ steps with $\eta = 1/L$:

$$\frac{1}{2L}\sum_{i=0}^{k-1}\|\nabla f(w_i)\|^2 \le f(w_0) - f(w_k) \le f(w_0) - f^*,$$

so $\min_{i<k}\|\nabla f(w_i)\|^2 \le 2L(f(w_0) - f^*)/k$. The gradient must become small, at rate $O(1/\sqrt{k})$ in norm. This is the only guarantee for non-convex problems: you reach a point that is approximately stationary, which might be a saddle or a local minimum.

**Smooth convex functions: an $O(1/k)$ rate.** Now assume $f$ is also convex with minimiser $w^*$. Write $w^+ = w - \frac1Lg$. Combine the descent inequality $f(w^+) \le f(w) - \frac{1}{2L}\|g\|^2$ with the convexity inequality $f(w) \le f^* + g^\top(w - w^*)$:

$$f(w^+) - f^* \le g^\top(w - w^*) - \frac{1}{2L}\|g\|^2 = \frac{L}{2}\Big(\|w - w^*\|^2 - \|w - w^* - \tfrac1Lg\|^2\Big) = \frac{L}{2}\big(\|w - w^*\|^2 - \|w^+ - w^*\|^2\big),$$

where the middle equality is completing the square (expand the second norm to check). Sum over $k$ steps: the right-hand side telescopes, giving $\sum_{i=1}^{k}(f(w_i) - f^*) \le \frac L2\|w_0 - w^*\|^2$. Since $f(w_i)$ decreases, the last term is the smallest, so

$$f(w_k) - f^* \le \frac{L\|w_0 - w^*\|^2}{2k}.$$

To get within $\varepsilon$ of the optimal loss you need about $L\|w_0 - w^*\|^2/(2\varepsilon)$ steps: halving $\varepsilon$ doubles the work. This is called a **sublinear** rate.

**Strongly convex functions: a linear rate.** If $f$ is also $\mu$-strongly convex, gradient descent with $\eta = 1/L$ satisfies

$$f(w_k) - f^* \le \Big(1 - \frac{\mu}{L}\Big)^k\big(f(w_0) - f^*\big) = \Big(1 - \frac1\kappa\Big)^k\big(f(w_0) - f^*\big).$$

The error shrinks by a constant factor per step, so the number of steps grows only like $\log(1/\varepsilon)$: each extra digit of accuracy costs the same number of steps. Confusingly, this is called **linear convergence** (the log-error falls linearly). The proof is the stretch problem. The number of steps to gain a factor $\varepsilon$ is about $\kappa\ln(1/\varepsilon)$: badly conditioned problems are slow.

Pause and predict: a strongly convex loss has $L = 100$ and $\mu = 1$. Roughly how many steps of gradient descent with $\eta = 1/L$ does the bound say you need to shrink $f(w) - f^*$ by a factor of $e^{-10}$?

# Quadratics: eigenvalues, the learning rate and the condition number
Every smooth function looks like a quadratic near a minimum (the second-order Taylor expansion), so the quadratic case is not a toy: it describes the final phase of every optimisation. It is also the one case where gradient descent can be solved exactly, which makes it the hardest and most important idea in the lesson. We will see it three ways: algebraically, numerically and visually.

**Algebraically.** Take $f(w) = \frac12(w - w^*)^\top A(w - w^*)$ with $A$ symmetric positive definite, eigenvalues $0 < \lambda_1 \le \dots \le \lambda_p$ and orthonormal eigenvectors $q_1, \dots, q_p$. The gradient is $A(w - w^*)$, so the error $e_k = w_k - w^*$ obeys

$$e_{k+1} = e_k - \eta Ae_k = (I - \eta A)e_k, \qquad e_k = (I - \eta A)^ke_0.$$

Expand the starting error in eigenvectors, $e_0 = \sum_i c_iq_i$. Since $Aq_i = \lambda_iq_i$,

$$e_k = \sum_i c_i(1 - \eta\lambda_i)^k\,q_i.$$

The problem has split into $p$ independent one-dimensional problems. Along eigenvector $i$ the error is multiplied by $1 - \eta\lambda_i$ every step. Three conclusions follow.

1. **Stability.** Every component shrinks if and only if $|1 - \eta\lambda_i| < 1$ for all $i$, that is $0 < \eta < 2/\lambda_{\max}$. Here $\lambda_{\max} = L$, so this is the $\eta < 2/L$ from the descent lemma, now shown to be exactly the boundary. At $\eta > 2/\lambda_{\max}$ the steepest component flips sign and grows every step: divergence.
2. **Speed.** The slowest component decides the overall rate, $\rho(\eta) = \max_i|1 - \eta\lambda_i| = \max(|1 - \eta\lambda_{\min}|, |1 - \eta\lambda_{\max}|)$.
3. **The best fixed step.** $|1 - \eta\lambda_{\min}|$ falls and $|1 - \eta\lambda_{\max}|$ rises (for $\eta > 1/\lambda_{\max}$) as $\eta$ grows, so the maximum is smallest where they are equal: $1 - \eta\lambda_{\min} = \eta\lambda_{\max} - 1$, giving

$$\eta^* = \frac{2}{\lambda_{\min} + \lambda_{\max}}, \qquad \rho^* = \frac{\lambda_{\max} - \lambda_{\min}}{\lambda_{\max} + \lambda_{\min}} = \frac{\kappa - 1}{\kappa + 1}.$$

With $\kappa = 1$ (a round bowl) one step solves the problem. With $\kappa = 100$ the best possible factor per step is $99/101 \approx 0.980$, and gaining a factor of $10^{-6}$ takes about 690 steps.

::: viz plot x=0:12 y=0:2 | The factor $|1 - \eta\lambda|$ by which gradient descent multiplies the error along an eigenvector with eigenvalue $\lambda$ (horizontal axis), for the learning rate $\eta$. The flat line is $y = 1$: below it that direction converges, above it it diverges. Suppose the Hessian has eigenvalues 1 and 10. At $\eta = 0.1$ the factor is 0.9 at $\lambda = 1$ but 0 at $\lambda = 10$. Drag $\eta$ to about 0.182 ($2/11$): the factors at 1 and 10 become equal, about 0.818, the best possible. Push $\eta$ past 0.2 and the curve rises above 1 at $\lambda = 10$: the iterates explode.
y = abs(1 - eta*x)
y = 1
param eta = 0.1 [0.01, 0.3]
:::

**Numerically.** Take $f(x, y) = \frac12(x^2 + 10y^2)$, so $A = \operatorname{diag}(1, 10)$, $\kappa = 10$, starting from $(10, 1)$. The code below runs gradient descent with several step sizes and reports the observed factor per step.

```python
import numpy as np

A = np.diag([1.0, 10.0])
w0 = np.array([10.0, 1.0])

def run(eta, steps):
    w = w0.copy()
    for _ in range(steps):
        w = w - eta * A @ w          # gradient of 0.5 w^T A w is A w
    return w

for eta in [0.1, 2 / 11, 0.19, 0.21]:
    rho = max(abs(1 - eta * lam) for lam in [1.0, 10.0])
    w = run(eta, 50)
    print(f"eta={eta:.4f}  predicted factor {rho:.4f}  "
          f"|w_50|/|w_0| = {np.linalg.norm(w) / np.linalg.norm(w0):.3e}")
```

The output shows factors 0.9, 0.818, 0.9 and 1.1: the optimal step reduces the error to about $4.4 \times 10^{-5}$ of its starting size in 50 steps, $\eta = 0.1$ reaches about $5.1 \times 10^{-3}$, $\eta = 0.19$ reaches about $5.1 \times 10^{-4}$, and $\eta = 0.21$ grows by a factor of about 11.7. The two rates with the same predicted factor 0.9 differ because the slow direction differs: for $\eta = 0.1$ it is $x$, which starts at 10, while for $\eta = 0.19$ it is $y$ (factor $1 - 1.9 = -0.9$, so the $y$ coordinate flips sign every step), which starts at only 1. The factor sets the rate; the starting error sets the constant in front.

**Visually.** The contours of $f$ are ellipses, stretched by a factor $\sqrt\kappa \approx 3.16$ along $x$. The gradient is perpendicular to the contours, so on a stretched ellipse it points mostly across the narrow valley, not along it towards the minimum. A step large enough to make progress along the valley floor overshoots across it. The path zigzags: back and forth across the narrow direction, creeping along the long one. That zigzag is the picture of a large condition number.

**Why feature scaling helps.** For least squares the Hessian is $\frac2nX^\top X$. If one feature is measured in metres and another in millimetres, one eigenvalue can be $10^6$ times another, and gradient descent crawls. Standardising each feature to mean 0 and variance 1 often reduces $\kappa$ enormously, which is why it is the first thing to do before fitting with a gradient method. This is also the idea behind **preconditioning**: change variables so that the problem looks rounder.

Pause and predict: for a quadratic with eigenvalues 2 and 50, what is the largest stable fixed learning rate, what is the best fixed one, and what is the factor per step at the best one?

# Choosing the step: line search and schedules
A fixed $\eta$ needs to know $L$, which you rarely do. Three practical answers exist.

**Exact line search.** At each step choose $\eta$ to minimise $f(w_k - \eta g_k)$ along the ray. For a quadratic this has a closed form: setting $\frac{d}{d\eta}f(w - \eta g) = -g^\top A(w - \eta g - w^*) = 0$ and using $g = A(w - w^*)$ gives $\eta = \dfrac{g^\top g}{g^\top Ag}$. Exact line search makes successive gradients perpendicular ($g_{k+1}^\top g_k = 0$), which produces the characteristic right-angled zigzag. For general functions exact minimisation along the ray is too expensive.

**Backtracking (Armijo) line search.** Start with a generous step $t$ (say 1) and shrink it by a factor $\beta \in (0, 1)$ (often 0.5) until the **sufficient decrease** (Armijo) condition holds:

$$f(w - tg) \le f(w) - c\,t\,\|g\|^2,$$

with a small constant $c \in (0, 1)$ (often $10^{-4}$ to $0.3$). The condition demands a fraction $c$ of the decrease the linear approximation promises. By the descent lemma any $t \le 1/L$ satisfies it when $c \le 1/2$, so backtracking always stops, after at most about $\log_{1/\beta}(t_0L)$ halvings, at a step no smaller than $\beta/L$. It adapts automatically to the local curvature.

::: viz steps | Backtracking line search on $f(x) = x^4$ from $x = 1$, with $c = 0.1$ and $\beta = 0.5$. Before revealing each step, predict whether the trial step passes the Armijo test.
Start: $f(1) = 1$ and $g = f'(1) = 4$, so $\|g\|^2 = 16$. The test for a trial step $t$ is $f(1 - 4t) \le 1 - 0.1 \times t \times 16 = 1 - 1.6t$.
--- step
Try $t = 1$: the new point is $1 - 4 = -3$ and $f(-3) = 81$. The target is $1 - 1.6 = -0.6$. Since $81 > -0.6$, reject and halve.
--- step
Try $t = 0.5$: the new point is $1 - 2 = -1$ and $f(-1) = 1$. The target is $1 - 0.8 = 0.2$. Since $1 > 0.2$, reject and halve. (The point $-1$ has the same loss as the start: a step that jumps across the valley to the same height is no progress.)
--- step
Try $t = 0.25$: the new point is $1 - 1 = 0$ and $f(0) = 0$. The target is $1 - 0.4 = 0.6$. Since $0 \le 0.6$, accept. Three trial evaluations found a step that, by luck, lands exactly on the minimiser.
--- step
Lesson: the first trial step was 4 times too long, and backtracking found a good one at the cost of two extra function evaluations, without ever knowing $L$.
:::

```python
import numpy as np

def backtracking(f, grad, w, t=1.0, beta=0.5, c=0.1):
    g = grad(w)
    trials = 0
    while f(w - t * g) > f(w) - c * t * g @ g:
        t *= beta
        trials += 1
    return t, trials

f = lambda w: float(w[0] ** 4)
grad = lambda w: np.array([4 * w[0] ** 3])
print(backtracking(f, grad, np.array([1.0])))   # (0.25, 2)
```

**Schedules.** In stochastic training (next sections) a line search is unreliable, because each loss evaluation is noisy. Instead the learning rate follows a **schedule** fixed in advance:

- **step decay**: divide $\eta$ by 10 at set epochs;
- **inverse decay**: $\eta_k = \eta_0/(1 + \gamma k)$;
- **cosine annealing**: $\eta_k = \eta_{\min} + \frac12(\eta_0 - \eta_{\min})(1 + \cos(\pi k/K))$ over $K$ steps;
- **warm-up**: increase $\eta$ linearly from near 0 over the first few hundred steps, which stabilises the early phase of training large networks, especially with Adam.

**Finding a learning rate in practice.** Try a range spaced by factors of 3 or 10 (0.3, 0.1, 0.03, ...). Too large: the loss rises or becomes NaN. Too small: the loss falls steadily but slowly. A good rate is usually a little below the largest one that is stable, which matches the quadratic theory: the best fixed step $2/(\lambda_{\min} + \lambda_{\max})$ sits just below the instability limit $2/\lambda_{\max}$.

Pause and predict: in backtracking with $\beta = 0.5$, starting at $t = 1$, on a function with $L = 20$, what is the most halvings you could need when $c \le 1/2$?

# Momentum and Nesterov acceleration
**The heavy-ball idea.** Gradient descent zigzags across narrow valleys because each step forgets the previous one. Momentum, due to Polyak (1964), gives the iterate a velocity:

$$v_{k+1} = \beta v_k - \eta\nabla f(w_k), \qquad w_{k+1} = w_k + v_{k+1},$$

equivalently $w_{k+1} = w_k - \eta\nabla f(w_k) + \beta(w_k - w_{k-1})$, with $\beta \in [0, 1)$, commonly 0.9. Unrolling, $v_{k+1} = -\eta\sum_{j\le k}\beta^{k-j}\nabla f(w_j)$: the step is an exponentially weighted sum of past gradients.

**Two ways to see why it helps.**

*Physically.* Picture a heavy ball rolling down the valley with friction $1 - \beta$. Across the valley the gradient alternates sign from step to step, so the contributions cancel in the velocity and the oscillation is damped. Along the valley floor the gradient points the same way every step, so the contributions add up and the ball accelerates: with constant gradient $g$ the velocity approaches $-\eta g/(1 - \beta)$, an effective learning rate ten times larger when $\beta = 0.9$.

*Algebraically.* On a quadratic, each eigen-direction becomes a two-term linear recurrence $e_{k+1} = (1 + \beta - \eta\lambda)e_k - \beta e_{k-1}$. Choosing

$$\eta = \frac{4}{(\sqrt{\lambda_{\max}} + \sqrt{\lambda_{\min}})^2}, \qquad \beta = \Big(\frac{\sqrt\kappa - 1}{\sqrt\kappa + 1}\Big)^2$$

makes the roots of every characteristic equation complex with modulus $\sqrt\beta$, so every component shrinks like $\big(\frac{\sqrt\kappa - 1}{\sqrt\kappa + 1}\big)^k$. Compare gradient descent's $\frac{\kappa - 1}{\kappa + 1}$: **momentum replaces $\kappa$ by $\sqrt\kappa$.** For $\kappa = 100$ that is a factor $9/11 \approx 0.818$ per step instead of $0.980$, and gaining $10^{-6}$ takes about 69 steps instead of about 690.

```python
import numpy as np

A = np.diag([1.0, 10.0]); w0 = np.array([10.0, 1.0])
lmin, lmax = 1.0, 10.0
kappa = lmax / lmin
eta = 4 / (np.sqrt(lmax) + np.sqrt(lmin)) ** 2
beta = ((np.sqrt(kappa) - 1) / (np.sqrt(kappa) + 1)) ** 2

def steps_to(tol, method):
    w, w_prev = w0.copy(), w0.copy()
    for k in range(1, 10_000):
        if method == "gd":
            w = w - (2 / (lmin + lmax)) * A @ w
        else:
            w, w_prev = w - eta * A @ w + beta * (w - w_prev), w
        if np.linalg.norm(w) / np.linalg.norm(w0) < tol:
            return k

print("eta, beta:", round(eta, 4), round(beta, 4))     # 0.2309, 0.2699
print("best fixed-step GD:", steps_to(1e-6, "gd"))     # 69
print("heavy ball:        ", steps_to(1e-6, "hb"))     # 26
```

With $\kappa = 10$, the best fixed-step gradient descent needs 69 steps to shrink the error by $10^{-6}$ and the tuned heavy ball needs 26. The predicted heavy-ball factor is $(\sqrt{10} - 1)/(\sqrt{10} + 1) \approx 0.519$, which alone would suggest about 22 steps; the extra few come from a polynomial factor that appears because the tuned recurrence has repeated roots.

**Nesterov's accelerated gradient.** Nesterov (1983) evaluates the gradient at the look-ahead point:

$$v_{k+1} = \beta v_k - \eta\nabla f(w_k + \beta v_k), \qquad w_{k+1} = w_k + v_{k+1}.$$

The heavy ball can fail to converge on some non-quadratic strongly convex functions; Nesterov's method provably achieves the $\sqrt\kappa$ rate on all smooth strongly convex functions, and on smooth convex functions it improves $O(1/k)$ to $O(1/k^2)$. That rate is **optimal**: no method that only combines gradients can do better in the worst case. In deep learning both forms are used with $\beta = 0.9$, and `torch.optim.SGD(..., momentum=0.9, nesterov=True)` gives the Nesterov version.

Pause and predict: with $\beta = 0.9$ and a constant gradient, the velocity settles to $-\eta g/(1 - \beta)$. What effective learning rate does that give if $\eta = 0.01$? What would $\beta = 0.99$ give?

# Stochastic and mini-batch gradient descent
**The estimate.** For $f(w) = \frac1n\sum_i\ell_i(w)$, pick a random **mini-batch** $B$ of $b$ indices and use

$$\hat g = \frac1b\sum_{i\in B}\nabla\ell_i(w).$$

If each index is drawn uniformly, $\mathbb{E}[\nabla\ell_i(w)] = \frac1n\sum_i\nabla\ell_i(w) = \nabla f(w)$, so $\hat g$ is **unbiased**. If the $b$ indices are drawn independently (with replacement), its variance is $\sigma^2/b$, where $\sigma^2$ is the variance of a single-example gradient: averaging $b$ independent copies divides the variance by $b$. (Sampling without replacement from a finite data set gives slightly less, by the finite-population factor $(n - b)/(n - 1)$.) The update $w_{k+1} = w_k - \eta_k\hat g_k$ is **stochastic gradient descent (SGD)**; with $b = 1$ it is the original form and with $b = n$ it is ordinary (full-batch) gradient descent.

**Why noisy steps win.** One full gradient costs $n$ example-gradients. For the same cost SGD with $b = 1$ makes $n$ updates. Early in training, when you are far from the minimum, the gradients of different examples mostly agree, so a single example points roughly the right way and $n$ cheap rough steps beat one expensive exact step. One pass through the data is an **epoch**.

**The noise floor.** Near the minimum the per-example gradients disagree (they do not all vanish at the same point), so with a constant step size SGD keeps jittering. A standard result for smooth strongly convex $f$ is that with constant $\eta$, $\mathbb{E}[f(w_k)] - f^*$ converges linearly to a level proportional to $\eta\sigma^2$: a smaller step or a larger batch lowers the floor but slows progress. To converge to the minimiser itself, the step must shrink. The classical Robbins-Monro conditions are

$$\sum_k\eta_k = \infty, \qquad \sum_k\eta_k^2 < \infty,$$

satisfied by $\eta_k \propto 1/k$: the steps are large enough in total to travel any distance, but their squares, which control the accumulated noise, sum to a finite amount.

The code below fits a simulated linear regression ($n = 1000$, three coefficients, noise standard deviation 0.5) and compares, after 20 epochs, the **excess** mean squared error over the exact least-squares fit.

```python
import numpy as np

rng = np.random.default_rng(1)
n, p = 1000, 3
X = np.column_stack([np.ones(n), rng.normal(size=(n, p - 1))])
w_true = np.array([1.0, -2.0, 0.5])
y = X @ w_true + rng.normal(scale=0.5, size=n)
w_ls = np.linalg.lstsq(X, y, rcond=None)[0]

def mse(w):
    return np.mean((X @ w - y) ** 2)

def sgd(batch, eta, epochs, decay=False, seed=2):
    r = np.random.default_rng(seed)
    w = np.zeros(p)
    step = 0
    for epoch in range(epochs):
        order = r.permutation(n)                 # shuffle once per epoch
        for start in range(0, n, batch):
            idx = order[start:start + batch]
            g = 2 * X[idx].T @ (X[idx] @ w - y[idx]) / len(idx)
            lr = eta / (1 + 0.01 * step) if decay else eta
            w -= lr * g
            step += 1
    return w

print("least squares:", np.round(w_ls, 4), "MSE", round(mse(w_ls), 4))
for batch, eta, decay in [(1, 0.05, False), (1, 0.05, True), (32, 0.05, False), (n, 0.05, False)]:
    w = sgd(batch, eta, epochs=20, decay=decay)
    print(f"batch {batch:4d} decay {decay!s:5}: excess MSE {mse(w) - mse(w_ls):.2e}")
```

Results: constant-step SGD with $b = 1$ stalls at an excess of about $3.0 \times 10^{-2}$ (the noise floor); the same with the decaying step $\eta_k = 0.05/(1 + 0.01k)$ reaches about $3.6 \times 10^{-6}$; mini-batches of 32 at constant step reach about $6.5 \times 10^{-4}$ (the floor is lower because the variance is about 32 times smaller); and full-batch gradient descent, which makes only 20 updates in 20 epochs, is still at about $7.3 \times 10^{-2}$. Per pass over the data, the stochastic methods are far ahead.

**Choosing the batch size.** Larger batches give more accurate gradients and use parallel hardware (GPUs) efficiently, but beyond a point extra examples per batch reduce noise that was not the bottleneck. A common heuristic is to scale the learning rate in proportion to the batch size when the batch is increased (the linear scaling rule), with warm-up. Some of SGD's noise may even help generalisation, steering towards wide, flat minima, though this is an active research question rather than settled theory.

Pause and predict: you increase the batch size from 32 to 128 at the same learning rate. By what factor does the variance of the gradient estimate change, and what happens to the number of updates per epoch?

# Adaptive methods: AdaGrad, RMSProp and Adam
Momentum fixes the direction; adaptive methods fix the scale, giving each parameter its own effective learning rate. All operations below are element-wise.

**AdaGrad** (Duchi, Hazan and Singer, 2011) accumulates squared gradients, $s_k = s_{k-1} + g_k^2$, and steps by $-\eta\,g_k/(\sqrt{s_k} + \epsilon)$. Parameters with large or frequent gradients get smaller steps; rare features (common in text) get larger ones. Its weakness is that $s_k$ only grows, so the effective step shrinks towards zero, which can stop training too early on non-convex problems.

**RMSProp** (Hinton's lecture notes, 2012) replaces the sum by an exponential moving average, $s_k = \rho s_{k-1} + (1 - \rho)g_k^2$ with $\rho \approx 0.9$, so old gradients are forgotten and the step does not die out.

**Adam** (Kingma and Ba, 2015) combines a momentum-style average of gradients with RMSProp's average of squared gradients, and corrects both for starting at zero:

$$m_t = \beta_1m_{t-1} + (1 - \beta_1)g_t, \qquad v_t = \beta_2v_{t-1} + (1 - \beta_2)g_t^2,$$
$$\hat m_t = \frac{m_t}{1 - \beta_1^t}, \qquad \hat v_t = \frac{v_t}{1 - \beta_2^t}, \qquad w_t = w_{t-1} - \eta\frac{\hat m_t}{\sqrt{\hat v_t} + \epsilon},$$

with defaults $\beta_1 = 0.9$, $\beta_2 = 0.999$, $\epsilon = 10^{-8}$ and a typical $\eta = 10^{-3}$.

**Why bias correction is needed.** With $m_0 = 0$, unrolling gives $m_t = (1 - \beta_1)\sum_{i=1}^t\beta_1^{t-i}g_i$. If the gradients have a constant mean $\mathbb{E}[g]$, then

$$\mathbb{E}[m_t] = (1 - \beta_1)\,\mathbb{E}[g]\sum_{i=1}^t\beta_1^{t-i} = (1 - \beta_1)\frac{1 - \beta_1^t}{1 - \beta_1}\mathbb{E}[g] = (1 - \beta_1^t)\,\mathbb{E}[g],$$

using the geometric series. So $m_t$ underestimates the mean by the factor $1 - \beta_1^t$, which is 0.1 at $t = 1$ when $\beta_1 = 0.9$; dividing by it removes the bias. The same holds for $v_t$ with $1 - \beta_2^t$, which is only 0.001 at $t = 1$. Without correction, $v_t$ is tiny at the start, so the denominator is too small and the early steps are too large. In worked example 3 the uncorrected first step is about 0.316 against the corrected 0.1.

**What Adam's step looks like.** With bias correction the first step is $\eta\,g_1/|g_1| = \eta\operatorname{sign}(g_1)$ in every coordinate (ignoring $\epsilon$): Adam's steps have size roughly $\eta$ whatever the scale of the gradient. That makes $\eta$ a distance in parameter space, which is why the same default works across many problems, and it is why Adam is fairly insensitive to rescaling the loss. It is not a free lunch: for some problems well-tuned SGD with momentum generalises better, and Adam can fail to converge on contrived convex examples, which motivated variants such as AMSGrad.

**AdamW.** Adding $\lambda\|w\|^2$ to the loss puts $2\lambda w$ into the gradient, and Adam then divides that term by $\sqrt{\hat v}$ too, so heavily updated weights are barely regularised. Loshchilov and Hutter (2019) proposed **decoupled weight decay**: apply the shrinkage $w \leftarrow w - \eta\lambda w$ directly, outside the adaptive scaling. AdamW is the default optimiser for training most large networks.

```python
import math

def adam(grad, w, eta=0.1, b1=0.9, b2=0.999, eps=1e-8, steps=3):
    m = v = 0.0
    for t in range(1, steps + 1):
        g = grad(w)
        m = b1 * m + (1 - b1) * g
        v = b2 * v + (1 - b2) * g * g
        m_hat, v_hat = m / (1 - b1 ** t), v / (1 - b2 ** t)
        w -= eta * m_hat / (math.sqrt(v_hat) + eps)
        print(f"t={t}  g={g:.4f}  w={w:.5f}")
    return w

adam(lambda w: 2 * w, 1.0)      # f(w) = w^2 from w = 1
```

This prints $w$ = 0.90000, 0.80041 and 0.70159: steps of almost exactly $\eta = 0.1$ each, even though the gradient (2, 1.8, 1.6) is shrinking.

Pause and predict: if you multiply the loss by 1000, how do the first few steps of plain gradient descent change, and how do the first few steps of Adam change?

# Newton's method and second-order ideas
**Derivation.** Gradient descent minimises a crude model of $f$ (a parabola with curvature $1/\eta$ in every direction). Newton's method minimises the true second-order Taylor model:

$$f(w + h) \approx f(w) + g^\top h + \tfrac12h^\top Hh.$$

If $H$ is positive definite, the gradient of the model with respect to $h$ is $g + Hh$, which is zero at $h = -H^{-1}g$. So

$$w_{k+1} = w_k - H(w_k)^{-1}\nabla f(w_k).$$

In practice you solve the linear system $Hh = -g$ rather than forming $H^{-1}$.

**Properties.**

- **One step on a quadratic.** If $f$ is exactly quadratic the model is exact, and one Newton step lands on the minimiser from anywhere.
- **Affine invariance.** If you rescale or rotate the parameters, Newton's iterates transform in exactly the same way, so the condition number does not slow it down. Gradient descent has no such property; feature scaling changes its behaviour completely.
- **Quadratic convergence.** Near a minimiser with positive definite Hessian (and Lipschitz Hessian), $\|w_{k+1} - w^*\| \le C\|w_k - w^*\|^2$. The number of correct digits roughly doubles each step. In worked example 4 the gradient norm goes from $2.1 \times 10^{-3}$ to $3.9 \times 10^{-5}$ to $1.3 \times 10^{-8}$ to $1.6 \times 10^{-15}$.
- **Cost.** Forming $H$ costs $O(np^2)$ and solving costs $O(p^3)$ per step. Fine for $p$ in the hundreds or low thousands, hopeless for a neural network.
- **Danger far away.** If $H$ is not positive definite (near a saddle or maximum), the Newton step can point uphill or towards the saddle. Practical versions add a line search, damp the step ($H + \lambda I$, the idea behind Levenberg-Marquardt) or use a trust region.

**Logistic regression.** For the logistic loss, $g = \frac1nX^\top(p - y)$ and $H = \frac1nX^\top DX$ with $D = \operatorname{diag}(p_i(1 - p_i))$. The Newton step solves a weighted least-squares problem, so the method is known as **iteratively reweighted least squares (IRLS)**. It is how `glm` in R and `statsmodels` fit generalised linear models, which is why those fits usually converge in fewer than ten iterations.

**Quasi-Newton methods.** BFGS builds an approximation to the inverse Hessian from successive gradient differences, without ever computing second derivatives; **L-BFGS** keeps only the last few (say 10) pairs, so its memory is $O(p)$. L-BFGS is the default solver for `LogisticRegression` in scikit-learn and is used inside many statistical fitting routines. It is the usual best choice for smooth, deterministic, medium-sized problems; it does not cope well with the noise of mini-batches, which is why deep learning uses first-order stochastic methods instead.

Pause and predict: apply one Newton step to $f(x) = (x - 3)^2 + 5$ from $x = 100$. Where do you land, and why?

# Constrained optimisation and Lagrange multipliers
Sometimes the parameters must satisfy constraints: probabilities must sum to 1, a weight vector must lie in a ball, a variance must be positive. Section 7.2 of *Mathematics for Machine Learning* treats this case.

**Equality constraints.** To minimise $f(x)$ subject to $h(x) = 0$, form the **Lagrangian**

$$\mathcal L(x, \lambda) = f(x) + \lambda h(x).$$

At a constrained minimiser (where $\nabla h \ne 0$), $\nabla f = -\lambda\nabla h$ for some multiplier $\lambda$, so the stationary points of $\mathcal L$ in both $x$ and $\lambda$ are the candidates.

*Why.* Along the constraint surface $h = 0$, you may only move in directions $d$ with $\nabla h^\top d = 0$ (tangent to the surface). At a constrained minimum, $f$ cannot decrease in any such direction, so $\nabla f^\top d = 0$ for all of them. A vector perpendicular to every direction perpendicular to $\nabla h$ must be a multiple of $\nabla h$. Visually: at the optimum, the contour of $f$ just touches the constraint curve, and touching curves have parallel normals.

*Example.* Minimise $x^2 + y^2$ subject to $x + 2y = 5$ (the closest point to the origin on a line). $\mathcal L = x^2 + y^2 + \lambda(x + 2y - 5)$. Setting the partial derivatives to zero: $2x + \lambda = 0$, $2y + 2\lambda = 0$, $x + 2y = 5$. So $x = -\lambda/2$, $y = -\lambda$, and $-\lambda/2 - 2\lambda = 5$ gives $\lambda = -2$, $x = 1$, $y = 2$, with minimum value 5. Check: the distance from the origin to the line is $5/\sqrt{1^2 + 2^2} = \sqrt5$, whose square is 5. The multiplier has a meaning: $|\lambda|$ is the rate at which the optimal value changes as the constraint level 5 changes (here the optimum is $c^2/5$ for the line $x + 2y = c$, with derivative $2c/5 = 2$ at $c = 5$).

**Inequality constraints and KKT.** For $g(x) \le 0$, the Karush-Kuhn-Tucker conditions add $\lambda \ge 0$ and **complementary slackness** $\lambda g(x) = 0$: either the constraint is inactive ($g < 0$, $\lambda = 0$, it does not matter) or it is active ($g = 0$, and the multiplier is positive). The support vector machine dual and the equivalence between the penalised lasso and the constrained form $\|w\|_1 \le t$ both come from this.

**Projected gradient descent.** A simple algorithm for a convex constraint set $C$: take a gradient step, then project back onto $C$, $w_{k+1} = \Pi_C(w_k - \eta\nabla f(w_k))$. For a box or a ball the projection is a one-line clip or rescale. **Gradient clipping** in deep learning, which rescales the gradient when its norm exceeds a threshold, is a different but related trick: it limits the step, not the parameters.

The next lesson in this unit uses exactly this machinery to show that the distribution with the largest entropy subject to a fixed mean is exponential in form.

Pause and predict: maximise $xy$ subject to $x + y = 10$. What do the Lagrange conditions give, and what is the multiplier?

# Optimisation in practice: non-convex losses and diagnostics
**What theory does and does not promise.** For convex problems you get global guarantees. For neural networks you get, at best, convergence to an approximately stationary point. Practice is better than this worst case, and a few observations explain much of it: most critical points in high dimensions are saddles, which noisy first-order methods escape; many local minima of large networks have training losses close to the best; and very wide networks behave, in some regimes, like convex problems near their initialisation.

**Initialisation.** Starting all weights at zero makes every hidden unit compute the same thing and receive the same gradient, so they stay identical forever (the symmetry is never broken). Weights are drawn at random with a variance chosen so that signals neither explode nor vanish through the layers: Glorot (Xavier) initialisation uses variance $2/(n_{\text{in}} + n_{\text{out}})$ and He initialisation uses $2/n_{\text{in}}$ for ReLU networks.

**Reading the loss curve.**

| What you see | Likely cause | What to try |
|---|---|---|
| Loss rises, oscillates wildly or becomes NaN | Learning rate too large (beyond $2/\lambda_{\max}$) | Divide $\eta$ by 3 to 10; add warm-up or gradient clipping |
| Loss falls in a straight slow line | Learning rate too small or poor conditioning | Increase $\eta$; standardise features; add momentum |
| Loss falls fast then flattens noisily | Noise floor of constant-step SGD | Decay the learning rate; increase the batch size |
| Long flat plateau, then sudden fall | Saddle or plateau region | Patience, momentum, a different initialisation |
| Training loss falls, validation loss rises | Overfitting, not an optimisation failure | Regularise, stop early, get more data |

**Exploding and vanishing gradients.** In deep or recurrent networks, the gradient is a product of many Jacobians, so it can grow or shrink exponentially with depth. Remedies include careful initialisation, normalisation layers, residual connections and gradient clipping.

**Stopping rules.** Stop when the relative decrease in loss over an epoch falls below a tolerance, when the gradient norm is small (for deterministic problems), or when validation performance stops improving for a set number of epochs (early stopping). scikit-learn's `tol` and `max_iter` arguments are these rules; a `ConvergenceWarning` means `max_iter` was reached first, and the usual fix is to standardise the features before raising `max_iter`.

**In single-cell analysis.** t-SNE (van der Maaten and Hinton, 2008) minimises a KL divergence between neighbour distributions by gradient descent with momentum and an "early exaggeration" phase; UMAP lays out its graph by stochastic gradient descent with negative sampling; scVI and related models in scvi-tools are neural networks trained with Adam on mini-batches of cells. Knowing these optimisers explains real behaviour: why embeddings change with the random seed and the number of epochs, and why a model trained for too few epochs gives a different latent space from one trained to convergence.

Pause and predict: your training loss is flat from the first epoch and never moves. Name two different causes, one about the learning rate and one about the initialisation.

# How this is assessed
University mathematics for machine learning and optimisation modules examine this material in a few standard ways.

**1. Classify critical points and decide convexity.** Method: solve $\nabla f = 0$, compute the Hessian, use eigenvalues (or the trace and determinant for $2 \times 2$), and state the conclusion with its reason. For convexity of a loss, compute the Hessian in general and show $v^\top Hv \ge 0$ for all $v$, often by writing it as a sum of squares.

**2. Run gradient descent by hand.** "Perform two iterations from $w_0$ with $\eta = 0.1$." Method: write the gradient formula once, then tabulate $w_k$, $\nabla f(w_k)$ and $w_{k+1}$ for each step. Keep four significant figures and show the substitution.

**3. Analyse the step size on a quadratic.** "For which $\eta$ does gradient descent converge? What is the optimal fixed step? How many iterations to reduce the error by a factor of $10^{-6}$?" Method: find the Hessian eigenvalues; use $\eta < 2/\lambda_{\max}$, $\eta^* = 2/(\lambda_{\min} + \lambda_{\max})$, $\rho^* = (\kappa - 1)/(\kappa + 1)$; then $k \ge \ln(10^{-6})/\ln\rho$, rounded up.

**4. Prove a convergence result.** "Show that with $\eta = 1/L$ the loss decreases by at least $\frac{1}{2L}\|\nabla f\|^2$." Method: quote (or prove) the descent lemma, substitute the update, simplify. For rates, combine with convexity or strong convexity and telescope or iterate.

**5. Explain an optimiser.** "Why does Adam use bias correction?", "Compare SGD with full-batch gradient descent." Method: give the update rule, the problem it solves, and one limitation. Use a formula where you can: unbiasedness $\mathbb{E}[\hat g] = \nabla f$, variance $\sigma^2/b$, the expectation $\mathbb{E}[m_t] = (1 - \beta_1^t)\mathbb{E}[g]$.

**6. Read or write code.** Method: check the sign of the update, that the gradient is averaged over the batch, that the data are shuffled each epoch, and that the learning rate schedule is applied where intended.

Good answers name the property being used ("since $f$ is $L$-smooth", "by strong convexity"), give units of rates (per iteration, per epoch), and finish with an interpretation.

Pause and predict: an exam gives the Hessian $\begin{pmatrix}4 & 0\\0 & 1\end{pmatrix}$ and asks for the optimal fixed step. Write the answer before reading on: it is $2/5 = 0.4$, with factor $3/5$ per step.

# Worked examples
::: example d1 | Gradient descent in one dimension
Let $f(x) = (x - 3)^2$ and start at $x_0 = 0$.

(a) Perform three steps of gradient descent with $\eta = 0.1$.
(b) Find a formula for $x_k$, and the smallest $k$ with $|x_k - 3| < 0.01$.
(c) For which $\eta$ does the method converge? Describe what happens at $\eta = 1$ and $\eta = 1.1$.
--- solution
(a) $f'(x) = 2(x - 3)$, so $x_{k+1} = x_k - 0.2(x_k - 3)$.

- $x_1 = 0 - 0.2(-3) = 0.6$
- $x_2 = 0.6 - 0.2(-2.4) = 1.08$
- $x_3 = 1.08 - 0.2(-1.92) = 1.464$

(b) Subtract 3: $x_{k+1} - 3 = (x_k - 3) - 0.2(x_k - 3) = 0.8(x_k - 3)$. So the error is multiplied by 0.8 each step and $x_k = 3 - 3(0.8)^k$. We need $3(0.8)^k < 0.01$, that is $k > \ln(1/300)/\ln 0.8 \approx 25.56$, so $k = 26$. (Check: $3(0.8)^{25} \approx 0.0113$ and $3(0.8)^{26} \approx 0.0091$.)

(c) In general $x_{k+1} - 3 = (1 - 2\eta)(x_k - 3)$, which converges if and only if $|1 - 2\eta| < 1$, that is $0 < \eta < 1$. Here $f'' = 2 = L$, so this is $\eta < 2/L$. At $\eta = 1$ the factor is $-1$: the iterates jump between 0 and 6 forever. At $\eta = 1.1$ the factor is $-1.2$: they oscillate with growing amplitude and diverge. At $\eta = 0.5 = 1/L$ the factor is 0 and one step lands on the minimiser, because for a one-dimensional quadratic $1/L$ is the Newton step.
:::

::: example d2 | Step size and condition number on a quadratic
Let $f(x, y) = \frac12(x^2 + 10y^2)$, starting from $(10, 1)$.

(a) State the range of fixed learning rates for which gradient descent converges.
(b) Find the optimal fixed learning rate and the factor per step. Perform one step with it.
(c) How many steps are needed to reduce the distance to the minimiser by a factor of $10^{-6}$, with the optimal rate and with $\eta = 0.1$?
(d) How many does tuned heavy-ball momentum need according to its asymptotic rate?
--- solution
(a) The Hessian is $\operatorname{diag}(1, 10)$, with eigenvalues 1 and 10. Convergence needs $|1 - \eta| < 1$ and $|1 - 10\eta| < 1$, that is $0 < \eta < 0.2$.

(b) $\eta^* = 2/(1 + 10) = 2/11 \approx 0.1818$, with factor $\rho^* = (10 - 1)/(10 + 1) = 9/11 \approx 0.818$. The gradient at $(10, 1)$ is $(10, 10)$, so the new point is $(10 - \frac{20}{11}, 1 - \frac{20}{11}) = (\frac{90}{11}, -\frac{9}{11}) \approx (8.182, -0.818)$. Both coordinates were multiplied by a factor of size $9/11$: $x$ by $+9/11$ and $y$ by $1 - 20/11 = -9/11$.

(c) With $\rho = 9/11$: $k \ge \ln(10^{-6})/\ln(9/11) \approx 68.8$, so 69 steps. With $\eta = 0.1$ the factors are $0.9$ along $x$ and $0$ along $y$, so the $y$ error vanishes after one step and the $x$ error shrinks by 0.9 per step: $k \ge \ln(10^{-6})/\ln 0.9 \approx 131.1$, so 132 steps. (Running the iteration confirms both: the relative error drops below $10^{-6}$ at step 69 for $\eta^*$, and the distance is about $9.1 \times 10^{-6}$ from a start of about 10.05 after 132 steps with $\eta = 0.1$.)

(d) $\kappa = 10$, $\sqrt\kappa \approx 3.162$, so the factor is $(\sqrt\kappa - 1)/(\sqrt\kappa + 1) \approx 0.519$, and $\ln(10^{-6})/\ln 0.519 \approx 21.1$, about 22 steps. Simulation with $\eta = 4/(\sqrt{10} + 1)^2 \approx 0.231$ and $\beta \approx 0.270$ needs 26, slightly more than the asymptotic estimate because of a polynomial factor from repeated roots. Either way, roughly three times faster than the best plain gradient descent.
:::

::: example d2 | Two steps of Adam, with and without bias correction
Minimise $f(w) = w^2$ from $w_0 = 1$ with Adam, $\eta = 0.1$, $\beta_1 = 0.9$, $\beta_2 = 0.999$, $\epsilon = 10^{-8}$.

(a) Compute $m_1$, $v_1$, $\hat m_1$, $\hat v_1$ and $w_1$.
(b) Compute $w_2$.
(c) What would the first step have been without bias correction?
--- solution
(a) $g_1 = 2w_0 = 2$. $m_1 = 0.1 \times 2 = 0.2$ and $v_1 = 0.001 \times 4 = 0.004$. Bias correction: $\hat m_1 = 0.2/(1 - 0.9) = 2$ and $\hat v_1 = 0.004/(1 - 0.999) = 4$. Step: $0.1 \times 2/(\sqrt4 + 10^{-8}) \approx 0.1$, so $w_1 = 0.9$.

(b) $g_2 = 1.8$. $m_2 = 0.9 \times 0.2 + 0.1 \times 1.8 = 0.36$ and $v_2 = 0.999 \times 0.004 + 0.001 \times 3.24 = 0.007236$. Corrections: $1 - 0.9^2 = 0.19$ and $1 - 0.999^2 = 0.001999$, so $\hat m_2 = 0.36/0.19 \approx 1.8947$ and $\hat v_2 = 0.007236/0.001999 \approx 3.6198$, with $\sqrt{\hat v_2} \approx 1.9026$. Step: $0.1 \times 1.8947/1.9026 \approx 0.09959$, so $w_2 \approx 0.80041$.

(c) Without correction the step would be $0.1 \times m_1/\sqrt{v_1} = 0.1 \times 0.2/0.06325 \approx 0.316$, more than three times too large, because $v_1$ is biased towards zero much more strongly (factor 0.001) than $m_1$ (factor 0.1). For comparison, plain gradient descent with $\eta = 0.1$ would step by $0.1 \times 2 = 0.2$: Adam's step is about $\eta$ in size regardless of the gradient's magnitude.
:::

::: example d3 | Newton's method against gradient descent for logistic regression
Simulate 200 observations with one feature $x_i \sim N(0, 1)$, an intercept, and labels from a logistic model with true coefficients $(-0.5, 2)$. Fit the logistic regression by Newton's method (IRLS) from $w = 0$, report the iterations, and compare with gradient descent using $\eta = 1$.
--- solution
The loss is $L(w) = \frac1n\sum_i[\ln(1 + e^{z_i}) - y_iz_i]$ with $z_i = x_i^\top w$, gradient $\frac1nX^\top(p - y)$ and Hessian $\frac1nX^\top DX$, $D = \operatorname{diag}(p_i(1 - p_i))$ (derived in the calculus lesson).

```python
import numpy as np

rng = np.random.default_rng(0)
n = 200
x = rng.normal(size=n)
X = np.column_stack([np.ones(n), x])
w_true = np.array([-0.5, 2.0])
y = (rng.random(n) < 1 / (1 + np.exp(-X @ w_true))).astype(float)

def loss(w):
    z = X @ w
    return np.mean(np.logaddexp(0, z) - y * z)    # stable ln(1 + e^z)

def grad(w):
    p = 1 / (1 + np.exp(-X @ w))
    return X.T @ (p - y) / n

def hess(w):
    p = 1 / (1 + np.exp(-X @ w))
    return (X.T * (p * (1 - p))) @ X / n

w = np.zeros(2)
for k in range(1, 7):
    w = w - np.linalg.solve(hess(w), grad(w))       # Newton step
    print(k, np.round(w, 5), f"loss {loss(w):.6f}", f"|grad| {np.linalg.norm(grad(w)):.1e}")
w_star = w

w = np.zeros(2)
for k in range(1, 5001):
    w = w - 1.0 * grad(w)                           # gradient descent, eta = 1
    if np.linalg.norm(w - w_star) < 1e-6:
        print("gradient descent reached 1e-6 after", k, "steps")
        break
print("Hessian eigenvalues at the optimum:", np.round(np.linalg.eigvalsh(hess(w_star)), 4))
```

**Newton's iterations.** At $w = 0$ every $p_i = 0.5$, the loss is $\ln 2 \approx 0.6931$, and the Hessian is nearly $0.25I$. The iterates are approximately:

| $k$ | $w_k$ | loss | $\lVert\nabla L\rVert$ |
|---|---|---|---|
| 1 | $(-0.4395, 1.2748)$ | 0.45429 | $7.5 \times 10^{-2}$ |
| 2 | $(-0.6973, 1.9388)$ | 0.42309 | $1.8 \times 10^{-2}$ |
| 3 | $(-0.8114, 2.2338)$ | 0.419945 | $2.1 \times 10^{-3}$ |
| 4 | $(-0.8281, 2.2781)$ | 0.419894 | $3.9 \times 10^{-5}$ |
| 5 | $(-0.82846, 2.27891)$ | 0.419894 | $1.3 \times 10^{-8}$ |
| 6 | $(-0.82846, 2.27891)$ | 0.419894 | $1.6 \times 10^{-15}$ |

From step 3 the gradient norm is roughly squared at each step (in the sense that its exponent roughly doubles): quadratic convergence. After 6 steps the gradient is at the level of rounding error. The estimate $(-0.83, 2.28)$ differs from the true $(-0.5, 2)$ because of sampling noise in 200 observations, not because of the optimiser.

**Gradient descent.** At the optimum the Hessian's eigenvalues are about 0.0436 and 0.1487 ($\kappa \approx 3.4$), and everywhere they are at most 0.25 (each $p(1 - p) \le 1/4$ and the features are roughly standardised), so $\eta = 1$ is stable. It needs 311 steps to get within $10^{-6}$ of $w^*$, against Newton's 5 or 6. Each Newton step costs more (form and solve a $2 \times 2$ system), but with $p = 2$ that is negligible; with $p = 10^6$ it would be impossible, which is the whole trade-off between first- and second-order methods.
:::

::: stretch | The linear rate of gradient descent on strongly convex functions
Let $f$ be $L$-smooth and $\mu$-strongly convex with minimiser $w^*$ and minimum $f^*$.

(a) Prove the Polyak-Lojasiewicz inequality $\|\nabla f(w)\|^2 \ge 2\mu(f(w) - f^*)$ for every $w$.

(b) Deduce that gradient descent with $\eta = 1/L$ satisfies $f(w_k) - f^* \le (1 - \mu/L)^k(f(w_0) - f^*)$.

(c) For $L = 100$ and $\mu = 1$, how many steps does the bound guarantee are enough to reduce $f - f^*$ by a factor of $10^{-6}$? Compare with the best fixed step on a quadratic with the same $\kappa$, and explain why the PL inequality matters for some non-convex problems.
--- solution
(a) Strong convexity gives, for all $y$, $f(y) \ge f(w) + g^\top(y - w) + \frac\mu2\|y - w\|^2$ with $g = \nabla f(w)$. Minimise both sides over $y$. The left side's minimum is $f^*$. The right side is a quadratic in $y$, minimised at $y = w - g/\mu$, where it equals $f(w) - \frac1\mu\|g\|^2 + \frac{1}{2\mu}\|g\|^2 = f(w) - \frac{1}{2\mu}\|g\|^2$. So $f^* \ge f(w) - \frac{1}{2\mu}\|g\|^2$, which rearranges to $\|g\|^2 \ge 2\mu(f(w) - f^*)$. $\blacksquare$

(b) The descent lemma with $\eta = 1/L$ gives $f(w_{k+1}) \le f(w_k) - \frac{1}{2L}\|\nabla f(w_k)\|^2$. By (a), $\|\nabla f(w_k)\|^2 \ge 2\mu(f(w_k) - f^*)$, so

$$f(w_{k+1}) - f^* \le f(w_k) - f^* - \frac{\mu}{L}(f(w_k) - f^*) = \Big(1 - \frac\mu L\Big)(f(w_k) - f^*).$$

Iterating $k$ times gives the result. $\blacksquare$

(c) We need $(0.99)^k \le 10^{-6}$, so $k \ge \ln(10^{-6})/\ln(0.99) \approx 1374.6$, that is 1375 steps. On a quadratic with $\kappa = 100$ the best fixed step gives the distance factor $99/101$ per step, so the loss factor (loss is quadratic in distance) is $(99/101)^2 \approx 0.9608$, and $k \ge \ln(10^{-6})/\ln 0.9608 \approx 345.4$, so 346 steps: the general bound is about four times pessimistic, partly because $\eta = 1/L$ is half the best quadratic step $2/(L + \mu)$, and partly because the bound must hold for every function in the class. The proof in (b) used only the PL inequality, not convexity itself. Some non-convex losses (for example least squares in over-parameterised models, near their solution set) satisfy a PL inequality, so gradient descent converges linearly on them to a global minimum even without convexity.
:::

# Common mistakes
- **Treating $\nabla f = 0$ as proof of a minimum.** It is necessary, not sufficient; check the Hessian or use convexity.
- **Confusing "linear convergence" with slow convergence.** Linear means a constant factor per step, which is fast (the log-error falls in a straight line). The $O(1/k)$ rate is sublinear and slower.
- **Using a learning rate above $2/\lambda_{\max}$** and blaming the model. Divergence on a smooth problem almost always means the step is too large.
- **Forgetting that conditioning, not dimension, sets the speed of gradient descent.** A well-conditioned problem with a million parameters can be easier than a badly conditioned one with two.
- **Not standardising features** before a gradient method, then raising `max_iter` instead of fixing the conditioning.
- **Thinking SGD's gradient is biased.** A uniformly sampled mini-batch gradient is unbiased; its problem is variance.
- **Running constant-step SGD and expecting exact convergence.** It stalls at a noise floor proportional to $\eta$; decay the step.
- **Getting Adam's bias correction backwards.** Divide by $1 - \beta^t$, which is small early on; this makes early estimates larger, not smaller.
- **Adding L2 regularisation to Adam's loss and calling it weight decay.** With adaptive methods the two differ; AdamW decouples them.
- **Inverting the Hessian explicitly** in Newton's method. Solve the linear system instead.
- **Confusing gradient clipping with projection.** Clipping limits the step; projection keeps the parameters in a set.

# Exam technique
- For a step-size question, find the Hessian's eigenvalues first; every answer (stability, best step, rate, number of steps) follows from them.
- When asked for a number of iterations, write $k \ge \ln(\text{target factor})/\ln\rho$ and round **up**.
- In a convergence proof, state each assumption when you use it ("by $L$-smoothness", "by convexity") and keep $\eta = 1/L$ unless told otherwise.
- When tracing an algorithm, tabulate every quantity (gradient, momentum buffer, second-moment estimate, corrected estimates, new point) and keep four or five significant figures.
- For "compare these optimisers" questions, structure each answer as: update rule, what it fixes, cost per step, limitation.
- Interpret signs: a negative gradient component means increasing that parameter decreases the loss.

# Board notes
This is a university topic; it is not in A-level specifications. A-level Mathematics (AQA 7357, Edexcel 9MA0, OCR H240) includes stationary points, the second-derivative test and the Newton-Raphson method for solving $f(x) = 0$; Newton's method for minimisation is Newton-Raphson applied to $f'(x) = 0$, and the A-level "staircase and cobweb" diagrams for fixed-point iteration are the one-dimensional picture of the factor $1 - \eta\lambda$ in this lesson. Further Mathematics does not cover multivariable optimisation. At university, the material appears in mathematics for machine learning, numerical methods and optimisation modules; notation varies (learning rate $\eta$, $\alpha$ or $\gamma$; momentum $\beta$ or $\mu$), so define your symbols.

# Connections
- **Calculus and gradients** (previous lesson): gradients, Hessians, the Taylor expansion, and the logistic-loss gradient and Hessian used in worked example 4.
- **Linear algebra for data**: eigenvalues, the spectral theorem and the condition number are exactly what control gradient descent on quadratics; least squares is the model problem.
- **Information theory: entropy and KL divergence** (next lesson): cross-entropy is the loss most of these optimisers minimise, and Lagrange multipliers give the maximum-entropy distributions.
- **Matrix calculus**: gradients with respect to whole weight matrices, needed to write the updates for neural networks compactly.
- **Supervised machine learning**: regularisation, early stopping and the bias-variance trade-off decide how far to optimise.
- **Genomics data science**: t-SNE, UMAP and scVI are all fitted by the first-order methods here, so their run-to-run variation and sensitivity to epochs are optimisation phenomena.

# Summary
- Training a model is minimising an empirical risk; iterative first-order methods dominate because problems are large and losses are sums.
- At a local minimum $\nabla f = 0$ and the Hessian is positive semidefinite; positive definite Hessian at a critical point is sufficient for a strict local minimum; mixed signs mean a saddle.
- Convex: chords above the graph; tangents below; Hessian positive semidefinite. Every local minimum is global.
- Descent lemma: $L$-smooth functions lie below a parabola of curvature $L$; gradient descent with $\eta = 1/L$ decreases $f$ by at least $\frac{1}{2L}\|\nabla f\|^2$.
- Rates with $\eta = 1/L$: smooth convex $O(1/k)$; smooth strongly convex $(1 - 1/\kappa)^k$.
- On a quadratic: stable iff $0 < \eta < 2/\lambda_{\max}$; best step $2/(\lambda_{\min} + \lambda_{\max})$ with factor $(\kappa - 1)/(\kappa + 1)$.
- Backtracking enforces sufficient decrease without knowing $L$; schedules decay or warm up the step in stochastic training.
- Momentum and Nesterov replace $\kappa$ by $\sqrt\kappa$; Nesterov's $O(1/k^2)$ is optimal for first-order methods.
- SGD: unbiased gradient, variance $\sigma^2/b$; constant steps reach a noise floor; $\sum\eta_k = \infty$, $\sum\eta_k^2 < \infty$ for convergence.
- Adam: momentum plus per-parameter scaling, with bias correction $1/(1 - \beta^t)$; steps of size about $\eta$; AdamW decouples weight decay.
- Newton: $w - H^{-1}g$, one step on a quadratic, quadratic convergence, $O(p^3)$ cost; L-BFGS is the practical compromise.
- Lagrange: at a constrained optimum $\nabla f$ is parallel to $\nabla h$; KKT adds $\lambda \ge 0$ and complementary slackness.

# Sources
- Deisenroth, Faisal and Ong, *Mathematics for Machine Learning* (Cambridge University Press, 2020; free PDF at mml-book.com), Chapter 7 (Continuous Optimization): 7.1 optimisation using gradient descent (step size, momentum, stochastic gradient descent), 7.2 constrained optimisation and Lagrange multipliers, 7.3 convex optimisation.
- Gilbert Strang, MIT 18.065 *Matrix Methods in Data Analysis, Signal Processing, and Machine Learning* (Spring 2018, MIT OpenCourseWare): the lectures on gradient descent, on accelerating gradient descent with momentum, and on stochastic gradient descent.
- Goodfellow, Bengio and Courville, *Deep Learning* (deeplearningbook.org), Chapter 8 (Optimization for Training Deep Models): 8.3 basic algorithms (SGD, momentum, Nesterov), 8.4 parameter initialisation, 8.5 algorithms with adaptive learning rates (AdaGrad, RMSProp, Adam).
- Zhang, Lipton, Li and Smola, *Dive into Deep Learning* (d2l.ai), chapter Optimization Algorithms (https://www.d2l.ai/chapter_optimization/): sections on gradient descent, stochastic and minibatch gradient descent, momentum, Adagrad, RMSProp, Adam and learning-rate scheduling.
- Kingma and Ba, "Adam: A Method for Stochastic Optimization", ICLR 2015; Loshchilov and Hutter, "Decoupled Weight Decay Regularization", ICLR 2019; Polyak (1964) and Nesterov (1983) for momentum and acceleration.
- Every code block in this lesson was run in Python 3 with NumPy 2 on simulated data, and every number in the worked examples, captions and questions was computed and checked.

# Retrieval
Q: State the gradient descent update.
A: $w_{k+1} = w_k - \eta\nabla f(w_k)$, with learning rate $\eta > 0$.

Q: State the descent lemma for an $L$-smooth function.
A: $f(y) \le f(x) + \nabla f(x)^\top(y - x) + \frac L2\|y - x\|^2$.

Q: What is the guaranteed decrease per step of gradient descent with $\eta = 1/L$?
A: At least $\frac{1}{2L}\|\nabla f(w_k)\|^2$.

Q: For which fixed learning rates does gradient descent converge on a quadratic with Hessian eigenvalues in $[\lambda_{\min}, \lambda_{\max}]$?
A: $0 < \eta < 2/\lambda_{\max}$.

Q: What are the best fixed step and its factor per step on a quadratic?
A: $\eta^* = 2/(\lambda_{\min} + \lambda_{\max})$ and $\rho^* = (\kappa - 1)/(\kappa + 1)$.

Q: Why is every local minimum of a convex function global?
A: If a lower point existed, the chord towards it would give lower values arbitrarily close to the local minimum, by the convexity inequality.

Q: What does momentum change in the convergence rate on a quadratic?
A: It replaces $\kappa$ by $\sqrt\kappa$: factor $(\sqrt\kappa - 1)/(\sqrt\kappa + 1)$.

Q: State the Robbins-Monro step-size conditions.
A: $\sum_k\eta_k = \infty$ and $\sum_k\eta_k^2 < \infty$.

Q: Why does Adam divide $m_t$ by $1 - \beta_1^t$?
A: Starting from zero, $\mathbb{E}[m_t] = (1 - \beta_1^t)\mathbb{E}[g]$; dividing removes this bias.

Q: State Newton's update and its local rate.
A: $w - H^{-1}\nabla f(w)$; quadratic convergence near a minimiser with positive definite Hessian.

Q: What is the Lagrange condition for minimising $f$ subject to $h = 0$?
A: $\nabla f + \lambda\nabla h = 0$ and $h = 0$: the gradients are parallel at the optimum.

Q: What is the Armijo sufficient decrease condition?
A: $f(w - tg) \le f(w) - c\,t\|g\|^2$ with $0 < c < 1$.

# Questions
::: q mcq d1 id=og-01 sec=1
Why do stochastic first-order methods dominate the training of large models?
- [ ] They always find the global minimum
- [x] Each step is cheap (no Hessian, a sample of the data), and the loss is an average, so a sampled gradient is an unbiased estimate
- [ ] They do not need the loss to be differentiable
- [ ] They converge quadratically
- [ ] They avoid the need for a learning rate
--- explanation
Cost per step is the reason: Newton-type methods cost $O(p^3)$ and full gradients cost $n$ example-gradients. They do not guarantee global minima on non-convex losses, they need gradients, they converge at most linearly, and they certainly need a learning rate.
:::

::: q mcq d1 id=og-02 sec=2
At a critical point of $f(x, y)$ the Hessian has eigenvalues 3 and $-2$. What is the point?
- [ ] A strict local minimum
- [ ] A strict local maximum
- [x] A saddle point
- [ ] The test is inconclusive
- [ ] A global minimum
--- explanation
Mixed signs: $f$ curves up along one eigenvector and down along the other, so it is a saddle. Inconclusive would need a zero eigenvalue; a minimum needs both positive.
:::

::: q numeric d1 id=og-03 sec=2 kind=detail answer=2 tol=0
The origin is a critical point of $x^2 + cxy + y^2$ for every $c$, with Hessian $\begin{pmatrix}2 & c\\c & 2\end{pmatrix}$. What is the smallest positive value of $c$ at which the origin is no longer a strict local minimum?
--- explanation
The determinant is $4 - c^2$ and the trace is 4. For $|c| < 2$ both eigenvalues ($2 \pm c$) are positive, so the origin is a strict minimum. At $c = 2$ one eigenvalue is 0 (the function is $(x + y)^2$, flat along $x = -y$), and for $|c| > 2$, such as $c = 3$ with determinant $-5$, it is a saddle.
:::

::: q mcq d1 id=og-04 sec=3
Which statement about a differentiable convex function $f$ is true?
- [ ] Every critical point is a saddle
- [ ] It has exactly one minimiser
- [x] Its tangent plane at any point lies on or below its graph everywhere
- [ ] Its Hessian is positive definite everywhere
- [ ] It must be bounded below
--- explanation
That is the first-order characterisation. A convex function can have many minimisers (a flat bottom) or none ($e^x$), its Hessian need only be semidefinite ($x^4$ at 0, or any linear function), and a linear function is convex but unbounded below.
:::

::: q mcq d2 id=og-05 sec=3 kind=detail
Which of these losses is **not** convex in its parameters?
- [ ] Mean squared error of a linear regression
- [ ] Logistic loss of a logistic regression
- [ ] Hinge loss of a linear support vector machine
- [x] Squared error of a neural network with one hidden layer
- [ ] Ridge-penalised least squares
--- explanation
Swapping two hidden units gives the same function with different weights, so there are several separated minimisers and the segment between them passes over higher loss. The other four are convex (Hessians $\frac2nX^\top X$, $\frac1nX^\top DX$, a maximum of affine functions, and a sum of convex functions).
:::

::: q numeric d1 id=og-06 sec=3 kind=detail answer=2 tol=0
What is the strong convexity constant $\mu$ of $f(w) = \|w\|^2$ (with the definition $f(y) \ge f(x) + \nabla f(x)^\top(y - x) + \frac\mu2\|y - x\|^2$)?
--- explanation
The Hessian is $2I$, so every eigenvalue is 2 and $\mu = 2$. Directly: $\|y\|^2 = \|x\|^2 + 2x^\top(y - x) + \|y - x\|^2$, and $\|y - x\|^2 = \frac22\|y - x\|^2$.
:::

::: q mcq d2 id=og-07 sec=4
For an $L$-smooth function, gradient descent with fixed step $\eta$ is guaranteed by the descent lemma to decrease $f$ (when $\nabla f \ne 0$) for which range of $\eta$?
- [ ] $0 < \eta < 1/(2L)$
- [ ] $0 < \eta \le 1/L$ only
- [x] $0 < \eta < 2/L$
- [ ] $0 < \eta < L$
- [ ] Any $\eta > 0$
--- explanation
The bound is $f(w_{k+1}) \le f(w_k) - \eta(1 - L\eta/2)\|g\|^2$, and the bracket is positive for $\eta < 2/L$. $\eta = 1/L$ gives the largest guaranteed decrease, but the guarantee of some decrease extends to $2/L$. Large steps beyond $2/L$ can increase $f$.
:::

::: q numeric d2 id=og-08 sec=4 kind=detail answer=1000 tol=0
Gradient descent with $\eta = 1/L$ on a smooth convex function satisfies $f(w_k) - f^* \le L\|w_0 - w^*\|^2/(2k)$. If $L = 4$ and $\|w_0 - w^*\| = 5$, how many steps does the bound say are enough to guarantee $f(w_k) - f^* \le 0.05$?
--- explanation
$4 \times 25/(2k) \le 0.05$ gives $k \ge 100/0.1 = 1000$.
:::

::: q written d2 id=og-09 sec=4 marks=4
Let $f$ be $L$-smooth. Using the descent lemma, show that gradient descent with $\eta = 1/L$ satisfies $f(w_{k+1}) \le f(w_k) - \frac{1}{2L}\|\nabla f(w_k)\|^2$, and deduce that $\min_{i<k}\|\nabla f(w_i)\|^2 \le 2L(f(w_0) - f^*)/k$ when $f$ is bounded below by $f^*$.
--- markscheme
- B1 States the descent lemma $f(y) \le f(x) + \nabla f(x)^\top(y - x) + \frac L2\|y - x\|^2$.
- M1 Substitutes $y = w_k - \frac1Lg$, $x = w_k$, getting $-\frac1L\|g\|^2 + \frac{1}{2L}\|g\|^2$.
- A1 Concludes $f(w_{k+1}) \le f(w_k) - \frac{1}{2L}\|g\|^2$.
- A1 Sums over $i = 0, \dots, k - 1$, telescopes to $\frac{1}{2L}\sum\|g_i\|^2 \le f(w_0) - f^*$, and bounds the minimum by the average.
--- model
With $x = w_k$, $y = w_{k+1} = w_k - \frac1Lg$ and $g = \nabla f(w_k)$, the descent lemma gives $f(w_{k+1}) \le f(w_k) + g^\top(-\frac1Lg) + \frac L2\cdot\frac{1}{L^2}\|g\|^2 = f(w_k) - \frac1L\|g\|^2 + \frac{1}{2L}\|g\|^2 = f(w_k) - \frac{1}{2L}\|g\|^2$. Summing for $i = 0$ to $k - 1$: $\frac{1}{2L}\sum_{i<k}\|\nabla f(w_i)\|^2 \le f(w_0) - f(w_k) \le f(w_0) - f^*$. The minimum of $k$ numbers is at most their average, so $\min_{i<k}\|\nabla f(w_i)\|^2 \le \frac1k\sum_{i<k}\|\nabla f(w_i)\|^2 \le 2L(f(w_0) - f^*)/k$.
--- explanation
This is the only guarantee without convexity: the gradient gets small, so you reach an approximately stationary point, not necessarily a minimum.
:::

::: q numeric d2 id=og-10 sec=5 answer=0.04 tol=0.0001
Gradient descent is run on a quadratic whose Hessian has eigenvalues 2 and 50. What is the largest fixed learning rate for which it converges (the boundary value)?
--- explanation
Stability needs $\eta < 2/\lambda_{\max} = 2/50 = 0.04$.
:::

::: q numeric d2 id=og-11 sec=5 answer=0.9231 tol=0.001
For the same quadratic (eigenvalues 2 and 50), what is the error factor per step at the best fixed learning rate? Give four decimal places.
--- explanation
$\eta^* = 2/52 \approx 0.0385$ and $\rho^* = (50 - 2)/(50 + 2) = 48/52 \approx 0.9231$. Equivalently $\kappa = 25$ and $(25 - 1)/(25 + 1)$.
:::

::: q numeric d3 id=og-12 sec=5 answer=173 tol=0
Using the best fixed step on a quadratic with $\kappa = 25$, what is the smallest number of iterations that guarantees the error shrinks by a factor of $10^{-6}$?
--- explanation
$\rho = 24/26 \approx 0.92308$, so $k \ge \ln(10^{-6})/\ln(0.92308) \approx 172.6$, giving 173. With tuned momentum the factor is $(5 - 1)/(5 + 1) = 2/3$ and about 35 iterations would do.
:::

::: q written d3 id=og-13 sec=5 marks=5
For $f(w) = \frac12(w - w^*)^\top A(w - w^*)$ with $A$ symmetric positive definite and eigenvalues $\lambda_{\min} \le \dots \le \lambda_{\max}$, show that gradient descent with fixed step $\eta$ converges from every starting point if and only if $0 < \eta < 2/\lambda_{\max}$, and find the step that minimises the worst-case factor per step.
--- markscheme
- M1 Writes $e_{k+1} = (I - \eta A)e_k$ for the error $e_k = w_k - w^*$.
- M1 Expands $e_0$ in orthonormal eigenvectors so that component $i$ is multiplied by $1 - \eta\lambda_i$ each step.
- A1 Concludes convergence for all $e_0$ iff $|1 - \eta\lambda_i| < 1$ for all $i$, that is $0 < \eta < 2/\lambda_{\max}$ (with the "only if" from choosing $e_0$ along the top eigenvector).
- M1 Worst factor $\max(|1 - \eta\lambda_{\min}|, |1 - \eta\lambda_{\max}|)$ minimised where the two are equal.
- A1 $\eta^* = 2/(\lambda_{\min} + \lambda_{\max})$, factor $(\kappa - 1)/(\kappa + 1)$.
--- model
The gradient is $A(w - w^*)$, so $e_{k+1} = e_k - \eta Ae_k = (I - \eta A)e_k$. By the spectral theorem $A = \sum\lambda_iq_iq_i^\top$ with orthonormal $q_i$; writing $e_0 = \sum c_iq_i$ gives $e_k = \sum c_i(1 - \eta\lambda_i)^kq_i$. This tends to zero for every choice of the $c_i$ if and only if $|1 - \eta\lambda_i| < 1$ for every $i$; if this fails for some $i$, starting with $e_0 = q_i$ does not converge. Since $\lambda_i > 0$, the condition is $0 < \eta < 2/\lambda_i$ for all $i$, that is $0 < \eta < 2/\lambda_{\max}$. The worst factor is $\rho(\eta) = \max_i|1 - \eta\lambda_i| = \max(|1 - \eta\lambda_{\min}|, |1 - \eta\lambda_{\max}|)$, because $|1 - \eta\lambda|$ is a V-shaped function of $\lambda$ whose maximum over an interval is at an end. The first term decreases and the second increases in $\eta$ (in the relevant range), so the minimum is where $1 - \eta\lambda_{\min} = \eta\lambda_{\max} - 1$, giving $\eta^* = 2/(\lambda_{\min} + \lambda_{\max})$ and $\rho^* = (\lambda_{\max} - \lambda_{\min})/(\lambda_{\max} + \lambda_{\min}) = (\kappa - 1)/(\kappa + 1)$.
--- explanation
The decomposition into independent eigen-directions is the heart of the answer; examiners award most of the marks for it.
:::

::: q mcq d2 id=og-14 sec=5 kind=detail
Why does standardising features usually speed up gradient descent on least squares?
- [ ] It makes the loss convex
- [ ] It removes the need for an intercept
- [x] It usually reduces the condition number of $X^\top X$, so the loss contours are rounder
- [ ] It makes the gradient unbiased
- [ ] It changes the least-squares solution to a better one
--- explanation
Features on very different scales give eigenvalues of $X^\top X$ on very different scales, so $\kappa$ is huge and the path zigzags. The loss is convex either way, the fitted predictions are the same after rescaling, and unbiasedness concerns stochastic gradients.
:::

::: q mcq d2 id=og-15 sec=6 kind=detail
In backtracking line search, what is the Armijo condition for accepting a trial step $t$ along $-g$?
- [ ] $f(w - tg) < f(w)$
- [x] $f(w - tg) \le f(w) - c\,t\|g\|^2$ for a fixed $c \in (0, 1)$
- [ ] $\|\nabla f(w - tg)\| \le c\|g\|$
- [ ] $t \le 1/L$
- [ ] $f(w - tg) \le f(w) - \frac{t^2}{2}\|g\|^2$
--- explanation
Sufficient decrease demands a fixed fraction $c$ of the linear prediction $t\|g\|^2$. Mere decrease (option 1) can accept steps that make vanishingly small progress; a gradient condition is the separate (Wolfe) curvature condition; $t \le 1/L$ needs $L$, which backtracking avoids.
:::

::: q numeric d2 id=og-16 sec=6 answer=0.25 tol=0
Backtracking on $f(x) = x^4$ from $x = 1$ with $t_0 = 1$, $\beta = 0.5$ and $c = 0.1$. Which step $t$ is accepted?
--- explanation
$t = 1$ gives $f(-3) = 81 > -0.6$; $t = 0.5$ gives $f(-1) = 1 > 0.2$; $t = 0.25$ gives $f(0) = 0 \le 0.6$. Accepted: 0.25.
:::

::: q mcq d2 id=og-17 sec=7
On a long narrow valley, why does momentum help?
- [ ] It computes the exact Hessian
- [x] Gradient components that alternate in sign across the valley cancel in the velocity, while the consistent component along the valley accumulates
- [ ] It makes every step the same length
- [ ] It removes the need for gradients
- [ ] It increases the learning rate in every direction equally
--- explanation
The velocity is an exponentially weighted sum of past gradients, which damps oscillation and accelerates steady progress. It uses no second derivatives, and its effect differs by direction, which is the point.
:::

::: q numeric d2 id=og-18 sec=7 kind=detail answer=0.1 tol=0
With heavy-ball momentum $v_{k+1} = \beta v_k - \eta g$, $\beta = 0.9$ and $\eta = 0.01$, a constant gradient $g$ makes the velocity settle to $-cg$. What is $c$?
--- explanation
At the fixed point $v = 0.9v - 0.01g$, so $0.1v = -0.01g$ and $v = -0.1g$: an effective learning rate of $\eta/(1 - \beta) = 0.1$, ten times larger.
:::

::: q mcq d1 id=og-19 sec=7 kind=detail
On smooth convex functions, what rate does Nesterov's accelerated gradient achieve, and what is special about it?
- [ ] $O(1/k)$, the same as gradient descent
- [x] $O(1/k^2)$, which is optimal among methods that use only gradients
- [ ] Quadratic convergence
- [ ] $O(e^{-k})$ without strong convexity
- [ ] $O(1/\sqrt k)$
--- explanation
Nesterov improves $O(1/k)$ to $O(1/k^2)$ and this matches a lower bound for first-order methods in the worst case. Quadratic convergence belongs to Newton's method near a minimum.
:::

::: q numeric d1 id=og-20 sec=8 kind=detail answer=0.25 tol=0
Increasing the mini-batch size from 32 to 128 (independent sampling) multiplies the variance of the mini-batch gradient by what factor?
--- explanation
Variance is $\sigma^2/b$, so it goes from $\sigma^2/32$ to $\sigma^2/128$, a factor of $1/4$. The number of updates per epoch also falls by a factor of 4.
:::

::: q mcq d2 id=og-21 sec=8
SGD with a constant learning rate on a strongly convex least-squares problem typically does what?
- [ ] Diverges
- [ ] Converges exactly to the minimiser
- [x] Converges quickly to a neighbourhood of the minimiser whose size grows with the learning rate and gradient variance, and then jitters
- [ ] Gets stuck at a saddle point
- [ ] Converges more slowly per epoch than full-batch gradient descent
--- explanation
This is the noise floor: proportional to $\eta\sigma^2$. Exact convergence needs decaying steps satisfying the Robbins-Monro conditions. There are no saddles in a strongly convex problem, and per epoch SGD is usually far ahead of full-batch descent (in the lesson's simulation, $3.0 \times 10^{-2}$ against $7.3 \times 10^{-2}$ excess error after 20 epochs).
:::

::: q mcq d2 id=og-22 sec=8 kind=detail
Which step-size sequence satisfies both Robbins-Monro conditions?
- [ ] $\eta_k = 0.01$
- [x] $\eta_k = 1/(k + 1)$
- [ ] $\eta_k = 1/(k + 1)^2$
- [ ] $\eta_k = 0.5^k$
- [ ] $\eta_k = 1/\sqrt{\ln(k + 2)}$, which decays and therefore must work
--- explanation
$\sum 1/(k + 1)$ diverges (harmonic series) and $\sum 1/(k + 1)^2$ converges. A constant step has $\sum\eta_k^2 = \infty$; $1/(k + 1)^2$ and $0.5^k$ have $\sum\eta_k < \infty$, so they stop moving too soon; $1/\sqrt{\ln(k + 2)}$ decays too slowly for $\sum\eta_k^2$ to converge.
:::

::: q numeric d2 id=og-23 sec=9 kind=detail answer=0.80041 tol=0.0001
In worked example 3 (Adam on $f(w) = w^2$ from $w = 1$, $\eta = 0.1$, default $\beta$s), what is $w_2$? Give five decimal places.
--- explanation
$m_2 = 0.36$, $v_2 = 0.007236$, $\hat m_2 \approx 1.8947$, $\hat v_2 \approx 3.6198$, step $\approx 0.09959$, so $w_2 \approx 0.80041$.
:::

::: q written d2 id=og-24 sec=9 marks=4
Adam sets $m_t = \beta_1m_{t-1} + (1 - \beta_1)g_t$ with $m_0 = 0$. Show that if the gradients have constant mean $\mathbb{E}[g]$, then $\mathbb{E}[m_t] = (1 - \beta_1^t)\mathbb{E}[g]$, explain how Adam corrects this, and explain why the correction matters more for the second-moment estimate $v_t$ with $\beta_2 = 0.999$.
--- markscheme
- M1 Unrolls the recursion: $m_t = (1 - \beta_1)\sum_{i=1}^t\beta_1^{t-i}g_i$.
- A1 Sums the geometric series to get $\mathbb{E}[m_t] = (1 - \beta_1^t)\mathbb{E}[g]$.
- B1 Correction: $\hat m_t = m_t/(1 - \beta_1^t)$, similarly $\hat v_t = v_t/(1 - \beta_2^t)$.
- B1 For $\beta_2 = 0.999$ the factor $1 - \beta_2^t$ is about 0.001 at $t = 1$, so uncorrected $v_t$ is about 1000 times too small, making early steps far too large (for example 0.316 instead of 0.1 in worked example 3).
--- model
Unrolling $m_t = \beta_1m_{t-1} + (1 - \beta_1)g_t$ from $m_0 = 0$ gives $m_t = (1 - \beta_1)\sum_{i=1}^t\beta_1^{t-i}g_i$. Taking expectations with $\mathbb{E}[g_i] = \mathbb{E}[g]$: $\mathbb{E}[m_t] = (1 - \beta_1)\mathbb{E}[g]\sum_{j=0}^{t-1}\beta_1^j = (1 - \beta_1)\mathbb{E}[g]\frac{1 - \beta_1^t}{1 - \beta_1} = (1 - \beta_1^t)\mathbb{E}[g]$. Adam divides by this factor: $\hat m_t = m_t/(1 - \beta_1^t)$, and likewise $\hat v_t = v_t/(1 - \beta_2^t)$ for the average of $g^2$. With $\beta_2 = 0.999$, $1 - \beta_2^t$ starts at 0.001 and is still only about 0.095 after 100 steps, so without correction $\sqrt{v_t}$ in the denominator is far too small and the early steps are much too large; in worked example 3 the uncorrected first step is about 0.316 against 0.1.
--- explanation
The geometric series is the key step. A common error is to say that correction makes early estimates smaller; it makes them larger.
:::

::: q mcq d2 id=og-25 sec=9 kind=detail
What problem does AdamW address?
- [ ] Adam's slow convergence on quadratics
- [x] With adaptive scaling, an L2 penalty in the loss is divided by $\sqrt{\hat v}$, so weights with large gradients are barely regularised; AdamW applies weight decay directly instead
- [ ] Adam's lack of momentum
- [ ] Adam's bias towards zero in the first steps
- [ ] Adam's need to compute the Hessian
--- explanation
Decoupled weight decay (Loshchilov and Hutter, 2019) shrinks $w \leftarrow w - \eta\lambda w$ outside the adaptive scaling. Bias correction handles the early bias; Adam already includes momentum; it never computes a Hessian.
:::

::: q numeric d1 id=og-26 sec=10 answer=3 tol=0
Apply one Newton step to $f(x) = (x - 3)^2 + 5$ from $x_0 = 100$. Where do you land?
--- explanation
$f'(100) = 194$ and $f'' = 2$, so $x_1 = 100 - 194/2 = 3$. A quadratic is its own second-order model, so Newton's method lands on the minimiser in one step from anywhere.
:::

::: q mcq d2 id=og-27 sec=10 kind=detail
Which statement about Newton's method is correct?
- [ ] It is the default for training deep neural networks
- [ ] Its speed depends strongly on how the features are scaled
- [x] Near a minimiser with positive definite Hessian it converges quadratically, but each step costs about $O(p^3)$
- [ ] It always moves downhill, even near a saddle
- [ ] It needs only first derivatives
--- explanation
Newton is affine invariant (scaling does not matter), uses the Hessian, can move towards saddles or uphill when $H$ is not positive definite, and is far too expensive for networks. Its strength is quadratic local convergence; its weakness is cost.
:::

::: q numeric d2 id=og-28 sec=10 kind=detail answer=311 tol=0
In worked example 4, how many steps of gradient descent with $\eta = 1$ were needed to get within $10^{-6}$ of the logistic regression solution?
--- explanation
311 steps, against 5 or 6 for Newton's method (IRLS). The Hessian's condition number at the optimum is about 3.4, so gradient descent converges linearly but needs many more, cheaper, steps.
:::

::: q numeric d2 id=og-29 sec=11 answer=25 tol=0
Maximise $xy$ subject to $x + y = 10$ using Lagrange multipliers. What is the maximum value?
--- explanation
$\mathcal L = xy + \lambda(x + y - 10)$: $y + \lambda = 0$, $x + \lambda = 0$, so $x = y = 5$ and $\lambda = -5$. The maximum is 25. The magnitude of the multiplier, 5, is the rate of change of the optimum $c^2/4$ with the constraint level $c$ at $c = 10$.
:::

::: q mcq d2 id=og-30 sec=11 kind=detail
In the KKT conditions for $\min f(x)$ subject to $g(x) \le 0$, what does complementary slackness say?
- [ ] $\lambda < 0$ at the optimum
- [ ] $g(x) = 0$ always
- [x] $\lambda g(x) = 0$: either the constraint is active or its multiplier is zero
- [ ] $\nabla f(x) = 0$ always
- [ ] $\lambda = 1$ when the constraint is active
--- explanation
An inactive constraint ($g < 0$) cannot affect the optimum, so its multiplier is 0; a positive multiplier forces $g = 0$. Multipliers for inequality constraints are non-negative, and $\nabla f$ need not vanish when a constraint is active.
:::

::: q mcq d2 id=og-31 sec=12
A network's training loss becomes NaN within the first hundred steps. What is the first thing to try?
- [ ] Train for more epochs
- [ ] Add more hidden layers
- [x] Reduce the learning rate (and consider warm-up or gradient clipping)
- [ ] Remove the validation set
- [ ] Initialise all weights to zero
--- explanation
Rapid blow-up is the signature of a step beyond the stability limit. More epochs or layers do not help, and zero initialisation creates a symmetry problem without fixing the instability.
:::

::: q mcq d2 id=og-32 sec=12 kind=detail
Why must the weights of a neural network not all be initialised to zero?
- [ ] The loss would be infinite
- [x] Every hidden unit in a layer would compute the same output and receive the same gradient, so they would remain identical
- [ ] The gradient would be undefined
- [ ] Adam cannot handle zero weights
- [ ] Zero weights make the loss non-convex
--- explanation
This is the symmetry problem: identical units get identical updates forever. Random initialisation, with variance chosen as in Glorot or He initialisation, breaks it.
:::

::: q mcq d2 id=og-33 sec=13
An exam asks: "Gradient descent with $\eta = 0.3$ is applied to $f(w) = \frac12w^\top Aw$ with $A = \operatorname{diag}(2, 8)$. Does it converge?" Which answer is correct and complete?
- [ ] Yes, because $A$ is positive definite
- [ ] Yes, because $0.3 < 1$
- [x] No: along the eigenvector with $\lambda = 8$ the factor is $1 - 0.3 \times 8 = -1.4$, which exceeds 1 in size, so that component grows (the limit is $\eta < 2/8 = 0.25$)
- [ ] No, because $\eta$ must equal $2/(2 + 8)$
- [ ] It depends only on the starting point
--- explanation
Positive definiteness guarantees a unique minimiser, not convergence. The limit is $2/\lambda_{\max} = 0.25$. The optimal step is $0.2$, but any $\eta < 0.25$ converges. Starting exactly at the minimiser, or exactly along the $\lambda = 2$ eigenvector, would avoid growth in exact arithmetic, but convergence "from every start" fails.
:::

::: q numeric d1 id=og-34 sec=4 kind=detail answer=26 tol=0
In worked example 1, how many gradient descent steps from $x_0 = 0$ with $\eta = 0.1$ are needed before $|x_k - 3| < 0.01$ for $f(x) = (x - 3)^2$?
--- explanation
The error is $3(0.8)^k$; $3(0.8)^{25} \approx 0.0113$ and $3(0.8)^{26} \approx 0.0091$, so 26.
:::

::: q numeric d2 id=og-35 sec=4 answer=1375 tol=0
In the stretch problem, with $L = 100$ and $\mu = 1$, how many steps does the bound $(1 - \mu/L)^k$ guarantee are enough to reduce $f - f^*$ by a factor of $10^{-6}$?
--- explanation
$k \ge \ln(10^{-6})/\ln(0.99) \approx 1374.6$, so 1375.
:::
