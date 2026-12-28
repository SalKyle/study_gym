---
id: ds.mathematics-for-machine-learning.matrix-calculus
title: Matrix calculus
version: 1
updated: 2026-12-28
minutes: 120
---
# Objectives
- Explain why machine learning needs derivatives with respect to vectors and matrices, and predict the shape of every such derivative before computing it.
- State the numerator and denominator layout conventions, recognise which one a text is using, and use the "gradient has the shape of the parameter" rule consistently.
- Use the differential method, $df = \operatorname{tr}(G^\top dX) \Rightarrow \nabla_X f = G$, together with the trace trick, to derive gradients without writing out indices.
- Derive and use the core identities: $\nabla(a^\top x) = a$, $\nabla(x^\top Ax) = (A + A^\top)x$, $\nabla\|Ax - b\|^2 = 2A^\top(Ax - b)$, $\nabla_X\operatorname{tr}(AX) = A^\top$, $\nabla_X\log\det X = X^{-\top}$ and $d(X^{-1}) = -X^{-1}\,dX\,X^{-1}$.
- Backpropagate through a linear layer, $Y = XW$, to obtain $\partial L/\partial W = X^\top G$ and $\partial L/\partial X = GW^\top$, and through softmax with cross-entropy to obtain $p - y$.
- Compute Hessians of quadratic and logistic losses, prove they are positive semidefinite, and take a Newton step.
- Derive the maximum likelihood estimates of a multivariate Gaussian's mean and covariance.
- Check any matrix gradient with central finite differences in NumPy.

# Prerequisites
- The lesson on calculus and gradients: partial derivatives, the gradient, Jacobians, the chain rule and the Hessian.
- The lesson on linear algebra for data: matrix products, transposes, inverses, determinants, eigenvalues, and positive semidefinite matrices.
- The trace of a square matrix, $\operatorname{tr}(A) = \sum_i A_{ii}$ (reviewed below).
- Basic Python with NumPy.

# Why matrix calculus
Models are written with vectors and matrices. A linear regression predicts $\hat y = Xw$; a neural network layer computes $Y = \sigma(XW + b)$ for a whole minibatch at once; a Gaussian mixture has a mean vector and a covariance matrix for each component. Training any of them means differentiating a scalar loss with respect to those vectors and matrices. You could always fall back on indices, writing every product as a sum and differentiating with respect to one entry at a time, and sometimes that is the safest check. But it is slow, error-prone, and it hides the structure. Matrix calculus is the set of rules that lets you differentiate whole matrix expressions at once, so that the answer comes out already in the form you will implement: $X^\top(Xw - y)$, not "for each $j$, $\sum_i x_{ij}(\dots)$".

Three things make this worth learning properly rather than looking up.

1. **Shapes are a free check.** The gradient of a scalar with respect to a $3 \times 2$ matrix is a $3 \times 2$ matrix. If your derivation gives a $2 \times 3$ answer, it is wrong (or transposed), and you know before running any code. Most errors in hand-derived backpropagation are shape errors, and shape reasoning catches them.
2. **The identities are few.** About eight results, each with a two-line proof by the differential method, cover least squares, ridge regression, logistic regression, softmax classifiers, linear layers, PCA, and Gaussian maximum likelihood.
3. **Automatic differentiation does not remove the need.** Libraries compute gradients for you, but you still need matrix calculus to derive closed-form solutions (the normal equations, the Gaussian MLE), to analyse convexity through Hessians, to write custom layers efficiently, and to answer exam questions, which ask you to derive these results by hand.

This lesson follows Sections 5.3 to 5.5 of *Mathematics for Machine Learning* by Deisenroth, Faisal and Ong (gradients of vector-valued functions, gradients of matrices, useful identities), with the differential method and the identity list as in *The Matrix Cookbook* by Petersen and Pedersen and the deep-learning-oriented treatment of Parr and Howard's *The Matrix Calculus You Need for Deep Learning*. In university modules it is examined by derivations ("derive the gradient of the ridge loss and solve for the minimiser"), shape questions, hand backpropagation through small networks, and Hessian or convexity arguments.

Pause and predict: $L$ is a scalar loss and $W$ is a $64 \times 10$ weight matrix. What shape is $\partial L/\partial W$, and how many numbers does it contain?

# Shapes and layout conventions
**The four basic cases.** Let $x \in \mathbb{R}^n$, $y \in \mathbb{R}^m$, and $X \in \mathbb{R}^{p \times q}$. The derivatives that appear in machine learning are:

| Derivative of | with respect to | Result | Shape (this lesson) |
|---|---|---|---|
| scalar $f$ | vector $x$ | gradient $\nabla_x f$ | $n \times 1$ (same as $x$) |
| vector $y = F(x)$ | vector $x$ | Jacobian $\partial y/\partial x$ | $m \times n$ |
| scalar $f$ | matrix $X$ | gradient $\nabla_X f$ | $p \times q$ (same as $X$) |
| scalar $f$ | vector $x$, twice | Hessian $\nabla^2 f$ | $n \times n$ |

Derivatives of matrices with respect to matrices are four-dimensional arrays (tensors), with $pq \times rs$ entries. They are almost never needed explicitly: in training, everything is eventually a scalar loss, and you can always route the chain rule through the scalar so that only the four cases above appear. That is one of the main lessons of this topic.

**Two layouts.** There are two consistent conventions for arranging these derivatives, and textbooks use both.

- **Numerator layout** (used by *Mathematics for Machine Learning*): the derivative of $y \in \mathbb{R}^m$ with respect to $x \in \mathbb{R}^n$ is $m \times n$, rows indexed by the output. Then the derivative of a scalar with respect to a column vector is a **row** vector ($1 \times n$), and the chain rule reads $\frac{\partial z}{\partial x} = \frac{\partial z}{\partial y}\frac{\partial y}{\partial x}$ in the natural left-to-right order.
- **Denominator layout** (used by most machine learning code and many statistics texts): the Jacobian is transposed, $n \times m$, so the gradient of a scalar is a **column** with the shape of $x$, and the chain rule multiplies in the reverse order.

This lesson follows the convention most code follows: **gradients of scalars have the same shape as the variable** (so that the update $W \leftarrow W - \eta\nabla_W L$ makes sense), and **Jacobians of vector functions are $m \times n$** (numerator layout). Whenever the order of a product matters, the derivation will check shapes explicitly. The numbers in the two layouts are always the same; only the arrangement differs. If two sources seem to disagree by a transpose, the first thing to check is which layout each is using.

**The entry-wise definition.** The gradient of a scalar $f$ with respect to a matrix $X$ is simply the matrix of partial derivatives,

$$\left(\nabla_X f\right)_{ij} = \frac{\partial f}{\partial X_{ij}},$$

and its defining property is the first-order expansion

$$f(X + E) \approx f(X) + \sum_{i,j}\left(\nabla_X f\right)_{ij}E_{ij} = f(X) + \operatorname{tr}\left((\nabla_X f)^\top E\right)$$

for a small perturbation $E$. The sum $\sum_{ij}A_{ij}B_{ij}$ is the **Frobenius inner product** $\langle A, B\rangle_F$, and the identity $\langle A, B\rangle_F = \operatorname{tr}(A^\top B)$ is why traces appear everywhere in matrix calculus. The next section turns this into a method.

**A shape-only sanity check.** For $L = \|Xw - y\|^2$ with $X \in \mathbb{R}^{n \times p}$: $w$ is $p \times 1$, so $\nabla_w L$ must be $p \times 1$. The residual $r = Xw - y$ is $n \times 1$. The only way to combine $X$ and $r$ into a $p \times 1$ vector is $X^\top r$. So the gradient must be (a constant times) $X^\top(Xw - y)$, and the constant turns out to be 2. Shape reasoning does not prove a result, but it rules out most wrong ones in seconds.

Pause and predict: $f: \mathbb{R}^{100} \to \mathbb{R}^{10}$. How many entries does its Jacobian have, and in numerator layout how many rows?

# The differential method and the trace trick
Index calculations get long quickly. The **differential method** replaces them with a few algebraic rules and one recognition step.

**Differentials.** Think of $dX$ as a small change in $X$, and $df$ as the resulting first-order change in $f$, keeping only terms linear in $dX$. The rules mirror the ordinary rules of differentiation, but **order must be preserved** because matrices do not commute:

- $d(A) = 0$ for a constant $A$.
- $d(aX + bY) = a\,dX + b\,dY$.
- $d(XY) = (dX)Y + X(dY)$, the product rule with the order kept.
- $d(X^\top) = (dX)^\top$.
- $d(\operatorname{tr}X) = \operatorname{tr}(dX)$.
- $d(X^{-1}) = -X^{-1}(dX)X^{-1}$.
- $d(\log\det X) = \operatorname{tr}(X^{-1}dX)$.

*Proof of the product rule.* $(X + dX)(Y + dY) - XY = (dX)Y + X(dY) + (dX)(dY)$, and the last term is second order, so it is dropped. $\blacksquare$

*Proof of the inverse rule.* Differentiate the identity $XX^{-1} = I$: $(dX)X^{-1} + X\,d(X^{-1}) = 0$, so $d(X^{-1}) = -X^{-1}(dX)X^{-1}$. $\blacksquare$ This is the matrix version of $d(1/x) = -dx/x^2$, with the two factors of $X^{-1}$ placed on either side, because $dX$ need not commute with $X$.

*Proof of the log-determinant rule.* For small $E$, $\det(X + E) = \det X\det(I + X^{-1}E)$, and $\det(I + M) = 1 + \operatorname{tr}M + O(\|M\|^2)$ (expand the determinant: the only first-order terms come from the product of the diagonal entries). So $\log\det(X + E) = \log\det X + \log(1 + \operatorname{tr}(X^{-1}E) + \dots) \approx \log\det X + \operatorname{tr}(X^{-1}E)$. $\blacksquare$

**The trace toolkit.** Three facts about the trace do almost all the work.

1. A scalar is its own trace: if $s$ is $1 \times 1$, $s = \operatorname{tr}(s)$.
2. **Cyclic property:** $\operatorname{tr}(ABC) = \operatorname{tr}(BCA) = \operatorname{tr}(CAB)$, whenever the products are defined. You may rotate a product, but not reorder it arbitrarily: $\operatorname{tr}(ABC) \ne \operatorname{tr}(ACB)$ in general.
3. **Transpose:** $\operatorname{tr}(A^\top) = \operatorname{tr}(A)$.

*Proof of the cyclic property for two factors.* $\operatorname{tr}(AB) = \sum_i\sum_k A_{ik}B_{ki} = \sum_k\sum_i B_{ki}A_{ik} = \operatorname{tr}(BA)$; three factors follow by grouping $(AB)C$. $\blacksquare$

**The recognition step.** From the expansion in the previous section, if you can write the differential of a scalar $f$ in the form

$$df = \operatorname{tr}(G^\top dX),$$

then $\nabla_X f = G$. For a vector variable this reads $df = g^\top dx \Rightarrow \nabla_x f = g$. So the method is: take the differential, use the trace toolkit to move $dX$ to the far right, and read off the gradient.

::: viz steps | The differential method on $f(X) = \operatorname{tr}(X^\top AX)$, where $X$ is $n \times k$ and $A$ is $n \times n$. Step through and, at each step, say which rule was used. Then predict the answer when $A$ is symmetric before the last step reveals it.
**Step 1: take the differential with the product rule, keeping order.** $df = \operatorname{tr}\left((dX)^\top AX + X^\top A\,dX\right) = \operatorname{tr}\left((dX)^\top AX\right) + \operatorname{tr}\left(X^\top A\,dX\right)$.
--- step
**Step 2: transpose the first trace.** $\operatorname{tr}(M) = \operatorname{tr}(M^\top)$, so $\operatorname{tr}\left((dX)^\top AX\right) = \operatorname{tr}\left(X^\top A^\top dX\right)$.
--- step
**Step 3: collect, with $dX$ on the far right.** $df = \operatorname{tr}\left(X^\top(A + A^\top)\,dX\right)$.
--- step
**Step 4: match the pattern $df = \operatorname{tr}(G^\top dX)$.** Here $G^\top = X^\top(A + A^\top)$, so $G = (A + A^\top)X$.
--- step
**Step 5: read off.** $\nabla_X\operatorname{tr}(X^\top AX) = (A + A^\top)X$, an $n \times k$ matrix like $X$. For symmetric $A$ it is $2AX$, and with $k = 1$ it is the vector identity $\nabla_x(x^\top Ax) = (A + A^\top)x$.
:::

**Why the method is reliable.** Every step is an exact algebraic identity for first-order terms, so if you keep order and shapes straight you cannot go wrong. The only judgement is the final rearrangement, and the cyclic property always makes it possible: any scalar of the form $\operatorname{tr}(\dots dX \dots)$ can be rotated until $dX$ is last.

Pause and predict: using the recognition step, what is $\nabla_X\operatorname{tr}(AX)$? (Write $d\operatorname{tr}(AX) = \operatorname{tr}(A\,dX)$ and match $G^\top = A$.)

# Core identities for vectors
Each of these is proved twice: once with indices, once with differentials. You should be able to do both, because index proofs build trust and differential proofs build speed.

**1. Linear function.** $f(x) = a^\top x$ has $\nabla f = a$.

*Indices:* $f = \sum_i a_ix_i$, so $\partial f/\partial x_k = a_k$. *Differentials:* $df = a^\top dx$, so $g = a$. $\blacksquare$ (The same holds for $x^\top a$, since it is the same scalar.)

**2. Quadratic form.** $f(x) = x^\top Ax$ has $\nabla f = (A + A^\top)x$, which is $2Ax$ when $A$ is symmetric.

*Indices:* $f = \sum_{i,j}x_iA_{ij}x_j$. The terms containing $x_k$ are those with $i = k$ or $j = k$, so $\partial f/\partial x_k = \sum_j A_{kj}x_j + \sum_i x_iA_{ik} = (Ax)_k + (A^\top x)_k$. *Differentials:* $df = (dx)^\top Ax + x^\top A\,dx = x^\top A^\top dx + x^\top A\,dx = \left((A + A^\top)x\right)^\top dx$, using the fact that the scalar $(dx)^\top Ax$ equals its transpose. $\blacksquare$

Why does a non-symmetric $A$ give $A + A^\top$? Because only the symmetric part of $A$ affects a quadratic form: $x^\top Ax = x^\top\left(\frac{A + A^\top}{2}\right)x$ for every $x$, since the antisymmetric part contributes $x^\top Kx = 0$ when $K^\top = -K$. So you can always symmetrise first, and the gradient is $2\times$(symmetric part)$\times x$.

**3. Squared norm of a residual.** $f(x) = \|Ax - b\|^2 = (Ax - b)^\top(Ax - b)$ has

$$\nabla f = 2A^\top(Ax - b).$$

*Differentials:* let $r = Ax - b$, so $dr = A\,dx$ and $df = 2r^\top dr = 2r^\top A\,dx = \left(2A^\top r\right)^\top dx$. $\blacksquare$ The special case $A = I$, $b = 0$ gives $\nabla\|x\|^2 = 2x$.

**4. The weighted case.** $f(x) = (x - \mu)^\top\Sigma^{-1}(x - \mu)$, the squared Mahalanobis distance in the Gaussian exponent, has $\nabla_x f = 2\Sigma^{-1}(x - \mu)$ (identity 2 with a symmetric matrix and a shift), and $\nabla_\mu f = -2\Sigma^{-1}(x - \mu)$ (the chain rule through $x - \mu$ flips the sign).

**5. Norm (not squared).** $f(x) = \|x\|$ has $\nabla f = x/\|x\|$ for $x \ne 0$: from $\|x\| = (x^\top x)^{1/2}$, $df = \frac12(x^\top x)^{-1/2}\cdot 2x^\top dx$. It is undefined at 0, which is why the $\ell_2$ norm (as opposed to its square) needs care in optimisation, as the $\ell_1$ norm does.

**Application: the normal equations and ridge regression.** The least-squares loss $L(w) = \|Xw - y\|^2$ has gradient $2X^\top(Xw - y)$. Setting it to zero gives the **normal equations** $X^\top Xw = X^\top y$, so $\hat w = (X^\top X)^{-1}X^\top y$ when $X^\top X$ is invertible. Ridge regression adds $\lambda\|w\|^2$; the gradient becomes $2X^\top(Xw - y) + 2\lambda w$, and the minimiser is

$$\hat w_{\text{ridge}} = (X^\top X + \lambda I)^{-1}X^\top y.$$

For $\lambda > 0$, $X^\top X + \lambda I$ is always invertible (its eigenvalues are those of $X^\top X$, which are at least 0, plus $\lambda$), so ridge regression always has a unique solution, even with more features than observations. Worked Example 2 computes both on a small dataset.

**Application: a linear map of the input.** If $f(x) = g(Wx)$ for a scalar function $g$ of $u = Wx$, then $df = \nabla g(u)^\top W\,dx$, so $\nabla_x f = W^\top\nabla g(u)$. The gradient flows back through a linear map by multiplication by the **transpose**. Every backpropagation step through a linear layer is this rule.

Pause and predict: what is $\nabla_x\left(x^\top Ax\right)$ for $A = \begin{pmatrix}1 & 2 \\ 0 & 3\end{pmatrix}$ at $x = (1, 1)$? (Compute $(A + A^\top)x$; the answer is $(4, 8)$.)

# Derivatives with respect to matrices
The differential method works unchanged when the variable is a matrix. Here are the identities you need, each with its two-line derivation. Throughout, $\nabla_X f$ has the shape of $X$.

| $f(X)$ | $df$ | $\nabla_X f$ |
|---|---|---|
| $\operatorname{tr}(AX)$ | $\operatorname{tr}(A\,dX)$ | $A^\top$ |
| $\operatorname{tr}(X^\top A) = \operatorname{tr}(A^\top X)$ | $\operatorname{tr}(A^\top dX)$ | $A$ |
| $\|X\|_F^2 = \operatorname{tr}(X^\top X)$ | $2\operatorname{tr}(X^\top dX)$ | $2X$ |
| $\operatorname{tr}(X^\top AX)$ | $\operatorname{tr}(X^\top(A + A^\top)dX)$ | $(A + A^\top)X$ |
| $a^\top Xb$ | $a^\top(dX)b = \operatorname{tr}(ba^\top dX)$ | $ab^\top$ |
| $\log\det X$ | $\operatorname{tr}(X^{-1}dX)$ | $X^{-\top}$ |
| $a^\top X^{-1}b$ | $-a^\top X^{-1}(dX)X^{-1}b$ | $-X^{-\top}ab^\top X^{-\top}$ |

**Reading the table.** Each row follows the same pattern: take the differential, rotate inside the trace until $dX$ is on the right, and read off $G$ from $\operatorname{tr}(G^\top dX)$. Two rows deserve comment.

*The outer product.* $a^\top Xb$ is a scalar, so it equals $\operatorname{tr}(a^\top Xb) = \operatorname{tr}(ba^\top X)$ by the cyclic property. Then $G^\top = ba^\top$, so $G = ab^\top$. In indices: $a^\top Xb = \sum_{ij}a_iX_{ij}b_j$, so $\partial/\partial X_{ij} = a_ib_j$, which is entry $(i, j)$ of $ab^\top$. This **outer product** pattern is the gradient of a weight matrix in every linear layer: (signal arriving from the output side) times (input) transposed.

*The log determinant.* $\nabla_X\log\det X = X^{-\top}$, which is $X^{-1}$ for symmetric $X$, the case that matters for covariance matrices. (For a matrix with negative determinant use $\log|\det X|$; the gradient is the same.) The numerical check in the last section confirms it to about $10^{-9}$. At $X = \begin{pmatrix}2 & 1 \\ 1 & 2\end{pmatrix}$, $\log\det X = \ln 3 \approx 1.0986$ and the gradient is $X^{-1} = \frac13\begin{pmatrix}2 & -1 \\ -1 & 2\end{pmatrix}$: increasing a diagonal entry by a small $\delta$ raises $\log\det X$ by about $\frac23\delta$.

**A subtlety with symmetric matrices.** If $X$ is constrained to be symmetric, so that $X_{12}$ and $X_{21}$ are one parameter, a perturbation of that parameter changes two entries at once, and the "symmetric gradient" is $G + G^\top - \operatorname{diag}(G)$, not $G$. You will see the formula $2X^{-1} - \operatorname{diag}(X^{-1})$ for $\log\det$ in some references for this reason. For finding stationary points it makes no difference: the symmetric gradient is zero exactly when the ordinary one is (for symmetric $G$), so setting $X^{-1} = \dots$ gives the same solution. This lesson always treats the entries as unconstrained and then checks that the answer is symmetric.

**Matrix-valued functions of matrices.** For something like $F(X) = X^{-1}$ there is no matrix "gradient": the derivative is the linear map $dX \mapsto -X^{-1}(dX)X^{-1}$. That is the right way to think about it. You almost never need it as a four-dimensional array, because you only ever use it inside a scalar, where the trace trick finishes the job.

Pause and predict: what is $\nabla_X\|AX - B\|_F^2$? (Let $R = AX - B$; then $df = 2\operatorname{tr}(R^\top A\,dX)$, so the gradient is $2A^\top R$, the matrix version of identity 3.)

# The chain rule and backpropagation through a linear layer
**The chain rule in matrix form.** In numerator layout, Jacobians multiply: if $z = G(y)$ and $y = F(x)$, then $\frac{\partial z}{\partial x} = \frac{\partial z}{\partial y}\frac{\partial y}{\partial x}$. For a scalar loss at the end of the chain, the differential form is usually easier: write $dL$ in terms of $dY$, substitute $dY$ in terms of $dX$, and read off.

**The linear layer: the hardest idea, two ways.** A dense layer applied to a minibatch computes $Y = XW$, with $X \in \mathbb{R}^{n \times d}$ (one row per example), $W \in \mathbb{R}^{d \times k}$, $Y \in \mathbb{R}^{n \times k}$. Some scalar loss $L$ depends on $Y$, and backpropagation hands this layer the **upstream gradient** $G = \partial L/\partial Y$, an $n \times k$ matrix. We need $\partial L/\partial W$ (to update the weights) and $\partial L/\partial X$ (to pass further back).

*With differentials.* Since $G$ is the gradient with respect to $Y$, $dL = \operatorname{tr}(G^\top dY)$. The product rule gives $dY = (dX)W + X(dW)$. Hold $X$ fixed first: $dL = \operatorname{tr}(G^\top X\,dW) = \operatorname{tr}\left((X^\top G)^\top dW\right)$, so

$$\frac{\partial L}{\partial W} = X^\top G \qquad (d \times k).$$

Now hold $W$ fixed: $dL = \operatorname{tr}(G^\top(dX)W) = \operatorname{tr}(WG^\top dX) = \operatorname{tr}\left((GW^\top)^\top dX\right)$, using the cyclic property, so

$$\frac{\partial L}{\partial X} = GW^\top \qquad (n \times d).$$

*With shapes alone.* $\partial L/\partial W$ must be $d \times k$. The available matrices are $X$ ($n \times d$) and $G$ ($n \times k$). The only product of these that is $d \times k$ is $X^\top G$. Likewise $\partial L/\partial X$ must be $n \times d$, and from $G$ ($n \times k$) and $W$ ($d \times k$) the only option is $GW^\top$. The calculus decides that there is no extra factor; the shapes decide everything else. This "make the shapes work" method is how practitioners write backpropagation code, and it is reliable precisely because the differential proof stands behind it.

*In indices, for one example.* With a single input row $x^\top$ and $y^\top = x^\top W$, $\partial L/\partial W_{ij} = x_ig_j$, so $\partial L/\partial W = xg^\top$, an outer product. Summing over the $n$ rows of a minibatch gives $\sum_r x_rg_r^\top = X^\top G$: **the weight gradient for a batch is the sum of per-example outer products**, which is why it is one matrix multiplication.

::: viz matrix a=2 b=1 c=1 d=3 | The matrix $A = \begin{pmatrix}2 & 1 \\ 1 & 3\end{pmatrix}$ as a linear map. Gradients flow backwards through a linear layer by multiplication by the transpose, and for this symmetric $A$ the transpose is $A$ itself. Watch the unit square: the determinant, 5, is the area scaling factor. Find the two directions that are only stretched, not turned (the eigenvectors, with eigenvalues about 1.382 and 3.618): those are the axes of the contours of $x^\top Ax$, and they reappear in the Hessian section. Then change $b$ so that the matrix is no longer symmetric and notice that its transpose is now a different map.
:::

**A bias term.** For $Y = XW + \mathbf{1}b^\top$ (the bias $b \in \mathbb{R}^k$ added to every row), $dY = \mathbf{1}\,db^\top$, so $dL = \operatorname{tr}(G^\top\mathbf{1}\,db^\top) = (G^\top\mathbf{1})^\top db$, giving $\partial L/\partial b = G^\top\mathbf{1}$: **the bias gradient is the column sum of $G$**. In NumPy, `G.sum(axis=0)`.

**An element-wise activation.** For $H = \phi(Z)$ applied entry by entry, $dH = \phi'(Z) \odot dZ$, where $\odot$ is the element-wise (Hadamard) product. Then $dL = \operatorname{tr}\left(G_H^\top(\phi'(Z) \odot dZ)\right) = \operatorname{tr}\left((G_H \odot \phi'(Z))^\top dZ\right)$, using $\langle A, B \odot C\rangle_F = \langle A \odot B, C\rangle_F$. So $\partial L/\partial Z = G_H \odot \phi'(Z)$: through an element-wise function, multiply the upstream gradient entry by entry by the local derivative. The Jacobian is diagonal, and you never form it.

**A full two-layer network.** For $H = \tanh(XW_1)$, $\hat Y = HW_2$, $L = \frac12\|\hat Y - T\|_F^2$, the backward pass is

$$G_2 = \hat Y - T, \quad \frac{\partial L}{\partial W_2} = H^\top G_2, \quad G_H = G_2W_2^\top, \quad G_1 = G_H \odot (1 - H \odot H), \quad \frac{\partial L}{\partial W_1} = X^\top G_1.$$

Every line is one of the three rules above: linear layer, element-wise function, and the starting gradient of a squared loss.

Pause and predict: in the two-layer network, what shape is $G_H$ if $X$ is $32 \times 20$, $W_1$ is $20 \times 8$ and $W_2$ is $8 \times 3$?

# Softmax and cross-entropy
**Softmax.** A classifier with $K$ classes produces a vector of logits $z \in \mathbb{R}^K$ and turns them into probabilities with

$$p_i = \operatorname{softmax}(z)_i = \frac{e^{z_i}}{\sum_{k=1}^K e^{z_k}}.$$

**Its Jacobian.** Write $s = \sum_k e^{z_k}$. For $i = j$, the quotient rule gives $\frac{\partial p_i}{\partial z_i} = \frac{e^{z_i}s - e^{z_i}e^{z_i}}{s^2} = p_i - p_i^2$. For $i \ne j$, only the denominator depends on $z_j$: $\frac{\partial p_i}{\partial z_j} = -\frac{e^{z_i}e^{z_j}}{s^2} = -p_ip_j$. Together,

$$\frac{\partial p}{\partial z} = \operatorname{diag}(p) - pp^\top.$$

This matrix is symmetric, each of its rows sums to zero (because $\sum_i p_i = 1$ always, so no change in $z$ can change the total), and it is positive semidefinite with the all-ones vector in its null space (adding a constant to every logit leaves the probabilities unchanged).

::: viz plot x=-4:6 y=0:1 | The first softmax probability $p_1$ as its own logit $z_1$ varies (horizontal axis), with the other two logits fixed at $z_2 = b$ and $z_3 = c$ (first curve), and the diagonal Jacobian entry $\partial p_1/\partial z_1 = p_1(1 - p_1)$ (second curve). At $z_1 = 1$, $b = 2$, $c = 0$ you can read $p_1 \approx 0.245$ and slope $\approx 0.185$. The slope peaks at 0.25 exactly where $p_1 = 0.5$, here at $z_1 = \ln(e^2 + 1) \approx 2.13$. Raise $b$ and watch the curve slide right without changing shape: only differences of logits matter.
y = exp(x)/(exp(x) + exp(b) + exp(c))
y = exp(x)/(exp(x) + exp(b) + exp(c))*(1 - exp(x)/(exp(x) + exp(b) + exp(c)))
param b = 2 [-3, 5]
param c = 0 [-3, 5]
:::

**Cross-entropy.** With a one-hot target $y$ (1 in the true class $c$, 0 elsewhere), the loss is

$$L = -\sum_i y_i\log p_i = -\log p_c = -z_c + \log\sum_k e^{z_k}.$$

**Its gradient with respect to the logits.** From the last form, $\frac{\partial L}{\partial z_j} = -y_j + \frac{e^{z_j}}{\sum_k e^{z_k}} = p_j - y_j$, so

$$\nabla_z L = p - y.$$

The same answer comes from the chain rule: $\nabla_p L = -y/p$ (element-wise), and multiplying by the symmetric Jacobian gives $(\operatorname{diag}(p) - pp^\top)(-y/p) = -y + p\sum_i y_i = p - y$. The second route is longer, and it is the reason libraries fuse softmax and cross-entropy into one operation: the combined gradient is simple and numerically stable, while the separate pieces involve dividing by small probabilities.

For a minibatch with logits $Z \in \mathbb{R}^{n \times K}$, probabilities $P$ and one-hot targets $Y$, the mean loss has $\nabla_Z L = (P - Y)/n$, and with $Z = XW$ the weight gradient is $X^\top(P - Y)/n$, exactly the form of the logistic regression gradient, of which this is the multi-class generalisation.

**Numerical stability.** Computing $e^{z_k}$ for $z_k = 1000$ overflows. Because softmax is unchanged by subtracting a constant from every logit, implementations compute $\operatorname{softmax}(z - \max_k z_k)$, and compute $\log\sum_k e^{z_k}$ as $m + \log\sum_k e^{z_k - m}$ with $m = \max_k z_k$ (the **log-sum-exp trick**).

Pause and predict: with four classes and all logits equal, what is the gradient of the cross-entropy with respect to the true class's logit? (Each $p_j = 0.25$, so the entry is $0.25 - 1 = -0.75$.)

# Hessians, convexity and Newton's method
**The Hessian.** For a scalar $f(x)$, the Hessian $\nabla^2 f$ is the $n \times n$ matrix of second partial derivatives, equivalently the Jacobian of the gradient. By the differential method: if $d(\nabla f) = H\,dx$, then $H$ is the Hessian. For twice continuously differentiable $f$ it is symmetric.

**Hessians of the standard losses.**

- $f(x) = a^\top x$: $\nabla f = a$ is constant, so $H = 0$.
- $f(x) = x^\top Ax$: $\nabla f = (A + A^\top)x$, so $H = A + A^\top$ (which is $2A$ for symmetric $A$).
- Least squares, $L(w) = \|Xw - y\|^2$: $\nabla L = 2X^\top Xw - 2X^\top y$, so $H = 2X^\top X$. Ridge adds $2\lambda I$.
- Logistic regression, $L(w) = \sum_i\left[\log(1 + e^{x_i^\top w}) - y_ix_i^\top w\right]$: $\nabla L = X^\top(p - y)$ with $p = \sigma(Xw)$, and since $dp = \operatorname{diag}(p \odot (1 - p))X\,dw$, the Hessian is

$$H = X^\top SX, \qquad S = \operatorname{diag}\left(p_i(1 - p_i)\right).$$

**Convexity.** A twice-differentiable function is convex exactly when its Hessian is positive semidefinite everywhere. Both regression Hessians are: for any $v$,

$$v^\top(X^\top X)v = \|Xv\|^2 \ge 0, \qquad v^\top(X^\top SX)v = \sum_i p_i(1 - p_i)(x_i^\top v)^2 \ge 0.$$

So least squares and logistic regression are convex: every stationary point is a global minimum. If $X$ has full column rank, $X^\top X$ is positive **definite** and the least-squares minimiser is unique.

**Curvature in a direction.** For a unit vector $u$, $u^\top Hu$ is the second derivative of $f$ along $u$. Its maximum over unit vectors is the largest eigenvalue of $H$ and its minimum is the smallest (the Rayleigh quotient). The ratio of the two, the **condition number**, measures how elongated the contours are, and it controls how slowly gradient descent converges.

::: viz plot x=0:6.3 y=-1:6 | The quadratic form $u^\top Au$ for a unit vector $u = (\cos\theta, \sin\theta)$ as $\theta$ (horizontal axis, radians) goes once round the circle, with $A = \begin{pmatrix}a & b \\ b & d\end{pmatrix}$. At $a = 2$, $b = 1$, $d = 3$ the curve swings between the eigenvalues, about 1.382 (at $\theta \approx 2.59$) and 3.618 (at $\theta \approx 1.02$): the curvature of $x^\top Ax$ is greatest along one eigenvector and least along the other, a quarter turn apart. Set $b = 0$ and the extremes are just $a$ and $d$, at the axes. Make $d$ negative and the curve dips below zero: the matrix is indefinite and the critical point at the origin becomes a saddle.
y = a*cos(x)^2 + 2*b*cos(x)*sin(x) + d*sin(x)^2
param a = 2 [-3, 5]
param b = 1 [-3, 3]
param d = 3 [-3, 5]
:::

**The second-order Taylor expansion** in matrix form is

$$f(x + h) \approx f(x) + \nabla f(x)^\top h + \tfrac12h^\top\nabla^2 f(x)\,h.$$

**Newton's method** minimises this quadratic model exactly: setting its gradient in $h$, $\nabla f + Hh$, to zero gives the step $h = -H^{-1}\nabla f$, so

$$x_{\text{new}} = x - H^{-1}\nabla f(x).$$

For a quadratic function the model is exact, so Newton's method reaches the minimum **in one step** from any starting point. For $f(x) = \frac12x^\top Hx - b^\top x$ with $H = \begin{pmatrix}4 & 1 \\ 1 & 2\end{pmatrix}$ and $b = (1, 1)$, one step from $(5, -3)$ lands on $H^{-1}b = (1/7, 3/7) \approx (0.143, 0.429)$. For logistic regression, Newton's method is the classical fitting algorithm (iteratively reweighted least squares), with each step solving $X^\top SX\,h = -X^\top(p - y)$. Its cost is the catch: forming and solving with an $n \times n$ Hessian costs $O(n^3)$, impossible for a network with millions of parameters, which is why deep learning uses first-order methods and only approximates curvature.

Pause and predict: is $f(w) = \|Xw - y\|^2$ strictly convex when $X$ has more columns than rows? (No: then $Xv = 0$ for some $v \ne 0$, so $v^\top X^\top Xv = 0$ and the minimiser is not unique. Ridge fixes this.)

# Application: Gaussian maximum likelihood
The multivariate Gaussian $N(\mu, \Sigma)$ in $d$ dimensions has density

$$p(x) = (2\pi)^{-d/2}\det(\Sigma)^{-1/2}\exp\left(-\tfrac12(x - \mu)^\top\Sigma^{-1}(x - \mu)\right).$$

Given i.i.d. data $x_1, \dots, x_n$, the log-likelihood is

$$\ell(\mu, \Sigma) = -\frac{nd}{2}\log 2\pi - \frac n2\log\det\Sigma - \frac12\sum_{i=1}^n(x_i - \mu)^\top\Sigma^{-1}(x_i - \mu).$$

**The mean.** By identity 4, $\nabla_\mu\ell = \sum_i\Sigma^{-1}(x_i - \mu) = \Sigma^{-1}\left(\sum_i x_i - n\mu\right)$. Setting it to zero (and multiplying by $\Sigma$) gives $\hat\mu = \bar x$, the sample mean, whatever $\Sigma$ is.

**The covariance.** It is cleanest to differentiate with respect to the **precision** $\Lambda = \Sigma^{-1}$. Using $\log\det\Sigma = -\log\det\Lambda$ and writing each quadratic form as a trace, $(x_i - \mu)^\top\Lambda(x_i - \mu) = \operatorname{tr}\left(\Lambda(x_i - \mu)(x_i - \mu)^\top\right)$, we get, with the scatter matrix $C = \sum_i(x_i - \hat\mu)(x_i - \hat\mu)^\top$,

$$\ell = \text{const} + \frac n2\log\det\Lambda - \frac12\operatorname{tr}(\Lambda C).$$

The table gives $\nabla_\Lambda\log\det\Lambda = \Lambda^{-1}$ (symmetric) and $\nabla_\Lambda\operatorname{tr}(\Lambda C) = C$ (since $C$ is symmetric). Setting $\frac n2\Lambda^{-1} - \frac12C = 0$ gives $\Lambda^{-1} = C/n$, so

$$\hat\Sigma = \frac1n\sum_{i=1}^n(x_i - \bar x)(x_i - \bar x)^\top.$$

Note the divisor $n$: the maximum likelihood estimate is the biased covariance, the matrix version of the divisor-$n$ sample variance in the probability lesson. That this stationary point is a maximum follows because $\ell$ is concave in $\Lambda$ ($\log\det$ is concave on positive definite matrices, and the trace term is linear). On 500 simulated points from $N\left((1, -1), \begin{pmatrix}2 & 0.5 \\ 0.5 & 1\end{pmatrix}\right)$ the formulas give $\hat\mu \approx (1.123, -0.957)$ and $\hat\Sigma \approx \begin{pmatrix}1.940 & 0.488 \\ 0.488 & 0.941\end{pmatrix}$, close to the truth, as the law of large numbers promises.

The same two identities, $\nabla\log\det$ and $\nabla\operatorname{tr}$, give the M-step of the expectation-maximisation algorithm for Gaussian mixtures, where each data point is weighted by its responsibility.

# Checking gradients numerically in Python
A derived gradient is not finished until it has been checked. The method is the central difference from the calculus lesson, applied entry by entry: for each entry $X_{ij}$, perturb it by $\pm h$ and compute $(f(X + hE_{ij}) - f(X - hE_{ij}))/(2h)$, which has error $O(h^2)$. Compare with the formula using a **relative error**, $\|a - b\|/(\|a\| + \|b\|)$, which is meaningful whatever the scale of the gradient. Values around $10^{-7}$ or smaller (in double precision, with $h \approx 10^{-6}$) mean the formula is right; values around $10^{-2}$ or larger mean a bug, typically a missing transpose or factor of 2.

```python
import numpy as np

rng = np.random.default_rng(7)

def numerical_grad(f, X, h=1e-6):
    """Central-difference gradient of a scalar function f at the array X (any shape)."""
    G = np.zeros_like(X)
    for idx in np.ndindex(X.shape):
        E = np.zeros_like(X)
        E[idx] = h
        G[idx] = (f(X + E) - f(X - E)) / (2 * h)
    return G

def rel_error(a, b):
    return np.linalg.norm(a - b) / max(np.linalg.norm(a) + np.linalg.norm(b), 1e-12)

# 1. Quadratic form: grad of x^T A x is (A + A^T) x, for a non-symmetric A
A = rng.normal(size=(4, 4))
x = rng.normal(size=4)
print("x^T A x   ", rel_error(numerical_grad(lambda v: v @ A @ v, x), (A + A.T) @ x))

# 2. Least squares: grad of ||Xw - y||^2 is 2 X^T (Xw - y)
X = rng.normal(size=(20, 3)); y = rng.normal(size=20); w = rng.normal(size=3)
print("least sq  ", rel_error(numerical_grad(lambda v: np.sum((X @ v - y)**2), w), 2 * X.T @ (X @ w - y)))

# 3. Linear layer: L = 0.5 ||XW - T||_F^2 gives dL/dW = X^T G and dL/dX = G W^T
Xb = rng.normal(size=(5, 3)); W = rng.normal(size=(3, 2)); T = rng.normal(size=(5, 2))
G = Xb @ W - T
print("layer dW  ", rel_error(numerical_grad(lambda M: 0.5 * np.sum((Xb @ M - T)**2), W), Xb.T @ G))
print("layer dX  ", rel_error(numerical_grad(lambda M: 0.5 * np.sum((M @ W - T)**2), Xb), G @ W.T))

# 4. Log determinant: grad of log det S is S^{-T}
S = rng.normal(size=(3, 3)); S = S @ S.T + 3 * np.eye(3)
print("log det   ", rel_error(numerical_grad(lambda M: np.linalg.slogdet(M)[1], S), np.linalg.inv(S).T))

# 5. Softmax cross-entropy: grad with respect to the logits is p - y
z = rng.normal(size=5); yv = np.eye(5)[2]
ce = lambda v: -v[2] + np.log(np.sum(np.exp(v)))
p = np.exp(z) / np.sum(np.exp(z))
print("softmax CE", rel_error(numerical_grad(ce, z), p - yv))
```

Running it (NumPy 2.5) prints relative errors between about $4 \times 10^{-11}$ and $9 \times 10^{-10}$ for all six checks:

```text
x^T A x    4.122733103953594e-11
least sq   3.8878174121199574e-11
layer dW   1.3508626368348822e-10
layer dX   1.6822311531056895e-10
log det    8.854466570399522e-10
softmax CE 1.9742681143481197e-10
```

Three habits make gradient checks trustworthy. Use **random, non-symmetric** test matrices (a symmetric $A$ would hide the difference between $2Ax$ and $(A + A^\top)x$, and a square $X$ can hide a transpose). Use **small, odd shapes** such as $5 \times 3$ and $3 \times 2$, so that a transposed answer has the wrong shape and fails loudly. And work in **double precision**: in 32-bit floats the rounding error swamps the $O(h^2)$ accuracy. Libraries automate the same idea (PyTorch's `torch.autograd.gradcheck` asks for double-precision inputs for this reason).

# How this is assessed, and what good looks like
University modules examine matrix calculus in four ways.

1. **Derive a gradient.** "Find $\nabla_w$ of the ridge loss", "find $\partial L/\partial W$ for a linear layer". *Method:* state the shapes; take the differential; use the trace toolkit to move $dX$ to the right; read off $G$; check its shape against the variable's.
2. **Solve for a stationary point.** "Hence find the minimiser", "derive the MLE of $\Sigma$". *Method:* set the gradient to zero, solve, and justify that it is a minimum (or maximum) with a Hessian or convexity argument.
3. **Backpropagation by hand.** A small network with given numbers. *Method:* do the forward pass, keep every intermediate, then apply the three backward rules (linear layer, element-wise function, loss gradient) in reverse order, writing the shape of each gradient.
4. **Hessians and convexity.** "Show that the loss is convex." *Method:* compute the Hessian and prove $v^\top Hv \ge 0$ by writing it as a sum of squares or a squared norm.

Marks are given for correct shapes, for naming the identity or rule used, and for a final answer in matrix form. Index-by-index answers usually earn full marks only if they are reassembled into matrix form at the end.

# Worked examples
::: example d1 | Gradient of a quadratic plus a linear term
Let $f(x) = a^\top x + x^\top Ax$ with $a = (1, -1)$ and $A = \begin{pmatrix}2 & 1 \\ 1 & 3\end{pmatrix}$. Find $f(1, 2)$, $\nabla f(1, 2)$ and the Hessian, and say whether $f$ is convex.
--- solution
$Ax = (2 + 2, 1 + 6) = (4, 7)$, so $x^\top Ax = 1 \times 4 + 2 \times 7 = 18$ and $a^\top x = 1 - 2 = -1$. Hence $f(1, 2) = 17$.

$A$ is symmetric, so $\nabla f = a + 2Ax = (1, -1) + (8, 14) = (9, 13)$.

The Hessian is $2A = \begin{pmatrix}4 & 2 \\ 2 & 6\end{pmatrix}$. The eigenvalues of $A$ are $\frac{5 \pm \sqrt5}{2} \approx 1.382$ and $3.618$, both positive, so the Hessian is positive definite and $f$ is strictly convex, with a unique minimiser where $a + 2Ax = 0$.
:::

::: example d2 | Least squares and ridge regression on three points
Fit $y \approx w_0 + w_1t$ to the points $(t, y) = (0, 1), (1, 2), (2, 4)$. (a) Write $X$ and find the least-squares $\hat w$ from the normal equations. (b) Find the ridge solution with $\lambda = 1$ (penalising both coefficients). (c) State the Hessian of the least-squares loss and explain why the solution is the unique minimum.
--- solution
(a) $X = \begin{pmatrix}1 & 0 \\ 1 & 1 \\ 1 & 2\end{pmatrix}$, $y = (1, 2, 4)$. Then $X^\top X = \begin{pmatrix}3 & 3 \\ 3 & 5\end{pmatrix}$ and $X^\top y = (7, 10)$. The determinant of $X^\top X$ is $15 - 9 = 6$, so $(X^\top X)^{-1} = \frac16\begin{pmatrix}5 & -3 \\ -3 & 3\end{pmatrix}$ and $\hat w = \frac16(35 - 30, -21 + 30) = \left(\frac56, \frac32\right) \approx (0.833, 1.5)$.

(b) $X^\top X + I = \begin{pmatrix}4 & 3 \\ 3 & 6\end{pmatrix}$, determinant 15, inverse $\frac{1}{15}\begin{pmatrix}6 & -3 \\ -3 & 4\end{pmatrix}$, so $\hat w_{\text{ridge}} = \frac{1}{15}(42 - 30, -21 + 40) = \left(\frac45, \frac{19}{15}\right) \approx (0.8, 1.267)$. The slope has shrunk from 1.5 towards 0.

(c) $\nabla L = 2X^\top(Xw - y)$, so $H = 2X^\top X = \begin{pmatrix}6 & 6 \\ 6 & 10\end{pmatrix}$, with determinant 24 and trace 16, so both eigenvalues are positive. $v^\top X^\top Xv = \|Xv\|^2 > 0$ for $v \ne 0$ because the columns of $X$ are independent. The loss is strictly convex, so the stationary point is the unique global minimum. (The residual sum of squares there is $\frac16 \approx 0.167$.)
:::

::: example d2 | Backpropagation through a linear layer with numbers
A layer computes $Y = XW$ and the loss is $L = \frac12\|Y - T\|_F^2$, with
$X = \begin{pmatrix}1 & 2 \\ 0 & 1\end{pmatrix}$, $W = \begin{pmatrix}1 & 0 \\ -1 & 2\end{pmatrix}$, $T = \begin{pmatrix}0 & 3 \\ 0 & 0\end{pmatrix}$. Find $L$, $\partial L/\partial W$ and $\partial L/\partial X$.
--- solution
Forward: $Y = XW = \begin{pmatrix}1 - 2 & 0 + 4 \\ 0 - 1 & 0 + 2\end{pmatrix} = \begin{pmatrix}-1 & 4 \\ -1 & 2\end{pmatrix}$.

Upstream gradient: $dL = \operatorname{tr}((Y - T)^\top dY)$, so $G = Y - T = \begin{pmatrix}-1 & 1 \\ -1 & 2\end{pmatrix}$, and $L = \frac12(1 + 1 + 1 + 4) = 3.5$.

Weights: $\dfrac{\partial L}{\partial W} = X^\top G = \begin{pmatrix}1 & 0 \\ 2 & 1\end{pmatrix}\begin{pmatrix}-1 & 1 \\ -1 & 2\end{pmatrix} = \begin{pmatrix}-1 & 1 \\ -3 & 4\end{pmatrix}$.

Inputs: $\dfrac{\partial L}{\partial X} = GW^\top = \begin{pmatrix}-1 & 1 \\ -1 & 2\end{pmatrix}\begin{pmatrix}1 & -1 \\ 0 & 2\end{pmatrix} = \begin{pmatrix}-1 & 3 \\ -1 & 5\end{pmatrix}$.

Check one entry by indices: $\partial L/\partial W_{21} = \sum_r X_{r2}G_{r1} = 2 \times (-1) + 1 \times (-1) = -3$. A central-difference check of all four entries of $\partial L/\partial W$ agrees to six decimal places.
:::

::: example d3 | The softmax cross-entropy gradient with numbers
Logits $z = (1, 2, 0)$, true class 2. (a) Find $p$, the loss and $\nabla_zL$. (b) Write the softmax Jacobian and verify that $J^\top\nabla_pL = \nabla_zL$. (c) Explain what a gradient descent step on $z$ does.
--- solution
(a) $e^z = (2.718, 7.389, 1)$, sum 11.107, so $p \approx (0.2447, 0.6652, 0.0900)$. The loss is $-\ln 0.6652 \approx 0.4076$. With $y = (0, 1, 0)$, $\nabla_zL = p - y \approx (0.2447, -0.3348, 0.0900)$.

(b) $J = \operatorname{diag}(p) - pp^\top \approx \begin{pmatrix}0.1848 & -0.1628 & -0.0220 \\ -0.1628 & 0.2227 & -0.0599 \\ -0.0220 & -0.0599 & 0.0819\end{pmatrix}$; each row sums to 0. $\nabla_pL = (0, -1/p_2, 0) \approx (0, -1.5033, 0)$, so $J^\top\nabla_pL$ is $-1.5033$ times the second column of $J$ (which equals the second row, by symmetry): $-1.5033 \times (-0.1628, 0.2227, -0.0599) \approx (0.2447, -0.3348, 0.0900)$, as required.

(c) Stepping against the gradient raises the true logit $z_2$ (its gradient is negative) and lowers the others in proportion to their probabilities. The components of $p - y$ sum to zero, so the step does not change the sum of the logits, the one direction softmax ignores.
:::

::: example d3 | The derivative of the log determinant, and the Gaussian covariance MLE
(a) Using $\det(I + M) \approx 1 + \operatorname{tr}M$ for small $M$, prove $d(\log\det\Sigma) = \operatorname{tr}(\Sigma^{-1}d\Sigma)$. (b) Evaluate the gradient at $\Sigma = \begin{pmatrix}2 & 1 \\ 1 & 2\end{pmatrix}$ and use it to estimate $\log\det$ after adding 0.03 to the top-left entry. (c) Hence derive $\hat\Sigma$ for i.i.d. Gaussian data with known mean $\mu$.
--- solution
(a) $\det(\Sigma + d\Sigma) = \det\Sigma\,\det(I + \Sigma^{-1}d\Sigma) \approx \det\Sigma\,(1 + \operatorname{tr}(\Sigma^{-1}d\Sigma))$. Taking logs and using $\log(1 + u) \approx u$, $\log\det(\Sigma + d\Sigma) \approx \log\det\Sigma + \operatorname{tr}(\Sigma^{-1}d\Sigma)$. $\blacksquare$ So $\nabla_\Sigma\log\det\Sigma = \Sigma^{-\top} = \Sigma^{-1}$ for symmetric $\Sigma$.

(b) $\det\Sigma = 3$, $\Sigma^{-1} = \frac13\begin{pmatrix}2 & -1 \\ -1 & 2\end{pmatrix}$. The first-order change from $d\Sigma_{11} = 0.03$ is $\frac23 \times 0.03 = 0.02$, so $\log\det \approx \ln 3 + 0.02 \approx 1.1186$. Exactly, $\det = 2.03 \times 2 - 1 = 3.06$ and $\ln 3.06 \approx 1.1184$.

(c) With $\Lambda = \Sigma^{-1}$ and $C = \sum_i(x_i - \mu)(x_i - \mu)^\top$, $\ell = \text{const} + \frac n2\log\det\Lambda - \frac12\operatorname{tr}(\Lambda C)$. Then $d\ell = \frac n2\operatorname{tr}(\Lambda^{-1}d\Lambda) - \frac12\operatorname{tr}(C\,d\Lambda)$, so $\nabla_\Lambda\ell = \frac n2\Lambda^{-1} - \frac12C$ (both symmetric). Setting this to zero gives $\hat\Sigma = \Lambda^{-1} = C/n$. It is a maximum because $\log\det$ is concave on positive definite matrices and the trace term is linear in $\Lambda$.
:::

::: stretch | Newton's method for logistic regression, and what goes wrong
For logistic regression with negative log-likelihood $L(w) = \sum_i\left[\log(1 + e^{x_i^\top w}) - y_ix_i^\top w\right]$:
(a) Derive $\nabla L = X^\top(p - y)$ and $H = X^\top SX$ with $S = \operatorname{diag}(p_i(1 - p_i))$, by differentials, and prove $H$ is positive semidefinite.
(b) With an intercept, data $t = 0, 1, 2, 3$ and labels $y = 0, 0, 1, 1$, take one Newton step from $w = 0$. Compute the loss before and after.
(c) Explain why repeated Newton steps on this dataset never converge, and what change to the loss fixes it.
--- solution
(a) Let $z = Xw$, so $dz = X\,dw$. Each term $\log(1 + e^{z_i}) - y_iz_i$ has derivative $\sigma(z_i) - y_i = p_i - y_i$, so $dL = (p - y)^\top dz = (p - y)^\top X\,dw$, giving $\nabla L = X^\top(p - y)$. Next $dp_i = p_i(1 - p_i)dz_i$, so $dp = SX\,dw$ and $d(\nabla L) = X^\top SX\,dw$: $H = X^\top SX$. For any $v$, $v^\top Hv = \sum_ip_i(1 - p_i)(x_i^\top v)^2 \ge 0$, since every weight $p_i(1 - p_i)$ lies in $(0, \frac14]$.

(b) $X$ has rows $(1, t_i)$. At $w = 0$, every $p_i = \frac12$, so $p - y = (\frac12, \frac12, -\frac12, -\frac12)$ and $\nabla L = (0, \frac12(0 + 1) - \frac12(2 + 3)) = (0, -2)$. $S = \frac14I$, so $H = \frac14X^\top X = \frac14\begin{pmatrix}4 & 6 \\ 6 & 14\end{pmatrix} = \begin{pmatrix}1 & 1.5 \\ 1.5 & 3.5\end{pmatrix}$, with determinant $1.25$. The Newton step is $-H^{-1}\nabla L = -\frac{1}{1.25}\begin{pmatrix}3.5 & -1.5 \\ -1.5 & 1\end{pmatrix}\begin{pmatrix}0 \\ -2\end{pmatrix} = -\frac{1}{1.25}(3, -2) = (-2.4, 1.6)$. The loss falls from $4\ln 2 \approx 2.773$ to about $0.916$.

(c) The data are **linearly separable**: the boundary $t = 1.5$ classifies every point correctly. Scaling up any separating $w$ pushes every $p_i$ towards its label and the loss towards 0 without ever reaching it, so there is no finite minimiser; Newton's method keeps increasing $\|w\|$, and as the $p_i$ approach 0 or 1 the weights in $S$ vanish and $H$ becomes nearly singular. Adding a ridge penalty $\lambda\|w\|^2$ adds $2\lambda I$ to the Hessian, makes the loss strictly convex with a finite minimiser, and keeps every Newton system well conditioned.
:::

# Common mistakes
- Forgetting the transpose when a gradient flows back through a linear map: through $u = Wx$, the gradient is $W^\top\nabla_ug$, not $W\nabla_ug$.
- Writing $\nabla(x^\top Ax) = 2Ax$ for a non-symmetric $A$. The general answer is $(A + A^\top)x$.
- Reordering matrices inside a trace. Only cyclic rotations are allowed: $\operatorname{tr}(ABC) = \operatorname{tr}(CAB)$, but $\operatorname{tr}(ABC) \ne \operatorname{tr}(BAC)$ in general.
- Mixing layouts within one derivation, then "fixing" the result with an unexplained transpose. Choose a convention, state it, and check shapes at every step.
- Writing $d(X^{-1}) = -X^{-2}dX$. Matrices do not commute; the correct form is $-X^{-1}(dX)X^{-1}$.
- Forming the full softmax Jacobian, or an element-wise activation's diagonal Jacobian, when the gradient only needs $p - y$ or an element-wise product.
- Testing a gradient formula with symmetric or square matrices, which can hide a missing transpose.
- Forgetting the factor $1/n$ when the loss is a mean rather than a sum.

# Exam technique
- Write the shape of every quantity in the margin before you start, and the required shape of the answer.
- Use differentials for anything with more than one matrix; use indices to check one entry at the end.
- Learn the recognition step by heart: $df = \operatorname{tr}(G^\top dX) \Rightarrow \nabla_Xf = G$.
- When asked to "hence find the minimiser", set the gradient to zero and then prove it is a minimum with the Hessian (a sum of squares is the usual route).
- In backpropagation questions, name each rule as you use it ("linear layer: $\partial L/\partial W = X^\top G$") and keep a table of forward values: almost every backward quantity reuses one.
- Sanity check signs: the gradient of a loss with respect to a prediction that is too large should be positive.

# Board notes
The main difference between sources is layout. *Mathematics for Machine Learning* uses numerator layout throughout, so its gradient of a scalar with respect to a column vector is a row vector, and its Section 5.4 writes gradients with respect to matrices as tensors before reshaping. *The Matrix Cookbook* uses the convention $\left(\partial f/\partial X\right)_{ij} = \partial f/\partial X_{ij}$, matching this lesson, and lists $\partial\log|\det X|/\partial X = X^{-\top}$. Parr and Howard use numerator layout for Jacobians. Deep learning frameworks always return gradients with the shape of the parameter. Some statistics courses treat symmetric matrices with the symmetric gradient $G + G^\top - \operatorname{diag}(G)$; stationary points are the same either way.

# Connections
- **Calculus and gradients:** gradients, Jacobians, the chain rule and the Hessian for scalar variables, which this lesson extends to whole vectors and matrices.
- **Linear algebra for data:** the normal equations, positive semidefinite matrices and eigenvalues reappear here as gradients, Hessians and curvature.
- **Optimisation and gradient descent:** the condition number of the Hessian controls convergence, and Newton's method is the second-order alternative.
- **Probability: expectation, variance and limit theorems:** the Gaussian covariance MLE has divisor $n$, the matrix version of the biased sample variance, and covariance matrices are positive semidefinite for the same reason Hessians of least squares are.
- **Information theory:** cross-entropy and its gradient $p - y$; the KL divergence between Gaussians contains $\log\det$ and trace terms differentiated exactly as here.
- **Single-cell genomics:** PCA on the log-normalised expression matrix maximises $\operatorname{tr}(W^\top\Sigma W)$ subject to $W^\top W = I$, a matrix calculus problem whose solution is the top eigenvectors.

# Summary
- Gradients of scalars have the shape of the variable; Jacobians of $\mathbb{R}^n \to \mathbb{R}^m$ maps are $m \times n$ in numerator layout. Check shapes at every step.
- The differential method: take $df$, rotate the trace until $dX$ is last, and read off $G$ from $df = \operatorname{tr}(G^\top dX)$.
- Core identities: $\nabla(a^\top x) = a$; $\nabla(x^\top Ax) = (A + A^\top)x$; $\nabla\|Ax - b\|^2 = 2A^\top(Ax - b)$; $\nabla_X\operatorname{tr}(AX) = A^\top$; $\nabla_X a^\top Xb = ab^\top$; $\nabla_X\log\det X = X^{-\top}$; $d(X^{-1}) = -X^{-1}(dX)X^{-1}$.
- Linear layer $Y = XW$: $\partial L/\partial W = X^\top G$, $\partial L/\partial X = GW^\top$, bias gradient = column sums of $G$; element-wise functions multiply by $\phi'$ entry by entry.
- Softmax Jacobian $\operatorname{diag}(p) - pp^\top$; softmax with cross-entropy has gradient $p - y$.
- Hessians: $2X^\top X$ for least squares, $X^\top SX$ for logistic regression, both positive semidefinite, so both losses are convex. Newton's step is $-H^{-1}\nabla f$, exact in one step for quadratics.
- Gaussian MLE: $\hat\mu = \bar x$ and $\hat\Sigma = \frac1n\sum(x_i - \bar x)(x_i - \bar x)^\top$.
- Always verify a gradient with central differences on random, non-symmetric, oddly shaped inputs in double precision.

# Sources
- Deisenroth, Faisal and Ong, *Mathematics for Machine Learning* (Cambridge University Press, 2020; free PDF at mml-book.com), Chapter 5 (Vector Calculus): 5.3 gradients of vector-valued functions, 5.4 gradients of matrices, 5.5 useful identities for computing gradients, 5.6 backpropagation, 5.7 higher-order derivatives; Chapter 6, Section 6.5 (the Gaussian distribution); Chapter 9 (linear regression, maximum likelihood and the normal equations); Chapter 11 (Gaussian mixture models and the EM updates).
- K. B. Petersen and M. S. Pedersen, *The Matrix Cookbook* (Technical University of Denmark, 2012 version; www2.compute.dtu.dk/pubdb/pubs/3274-full.html), Section 2 (derivatives): derivatives of determinants, inverses, traces and quadratic forms.
- T. Parr and J. Howard, *The Matrix Calculus You Need for Deep Learning* (2018; explained.ai/matrix-calculus, also arXiv:1802.01528): Jacobians, element-wise operations, the vector chain rule and the gradient of neuron activation.
- Gilbert Strang, MIT 18.065 *Matrix Methods in Data Analysis, Signal Processing, and Machine Learning* (Spring 2018, MIT OpenCourseWare): the lectures on gradient descent, Newton's method and backpropagation.
- Every code block in this lesson was run in Python 3 with NumPy 2.5 on simulated data only, and every number in the worked examples, captions and questions was computed and checked by finite differences or direct calculation.

# Retrieval
Q: What shape is the gradient of a scalar loss with respect to a $p \times q$ matrix?
A: $p \times q$, the shape of the matrix.

Q: State the recognition step of the differential method.
A: If $df = \operatorname{tr}(G^\top dX)$, then $\nabla_Xf = G$.

Q: What is the cyclic property of the trace?
A: $\operatorname{tr}(ABC) = \operatorname{tr}(BCA) = \operatorname{tr}(CAB)$; rotations only, not arbitrary reorderings.

Q: What is $\nabla_x(x^\top Ax)$?
A: $(A + A^\top)x$, which is $2Ax$ for symmetric $A$.

Q: What is $\nabla_x\|Ax - b\|^2$?
A: $2A^\top(Ax - b)$.

Q: What is $d(X^{-1})$?
A: $-X^{-1}(dX)X^{-1}$.

Q: What is $\nabla_X\log\det X$?
A: $X^{-\top}$, which is $X^{-1}$ for symmetric $X$.

Q: For $Y = XW$ with upstream gradient $G$, what are $\partial L/\partial W$ and $\partial L/\partial X$?
A: $X^\top G$ and $GW^\top$.

Q: What is the Jacobian of softmax?
A: $\operatorname{diag}(p) - pp^\top$.

Q: What is the gradient of softmax cross-entropy with respect to the logits?
A: $p - y$.

Q: What is the Hessian of logistic regression's negative log-likelihood?
A: $X^\top SX$ with $S = \operatorname{diag}(p_i(1 - p_i))$.

Q: What is the maximum likelihood estimate of a Gaussian covariance matrix?
A: $\frac1n\sum_i(x_i - \bar x)(x_i - \bar x)^\top$, with divisor $n$.

# Questions
::: q mcq d1 id=mxc-01 sec=1
Why do machine learning practitioners derive gradients in matrix form rather than entry by entry?
- [ ] Entry-by-entry derivatives give different numbers
- [x] Matrix form gives the answer in the shape it will be implemented and makes shape errors visible
- [ ] Automatic differentiation cannot handle entries
- [ ] Matrix gradients are always symmetric
- [ ] Entry-wise derivatives do not exist for matrices
--- explanation
Both routes give the same numbers. The matrix form, such as $X^\top(Xw - y)$, is what you implement as one matrix product, and its shape is a free check. Autodiff works on entries internally; matrix gradients are not generally symmetric; partial derivatives with respect to entries always exist for differentiable functions.
:::

::: q numeric d1 id=mxc-02 sec=2 answer=640 tol=0
$W$ is a $64 \times 10$ weight matrix and $L$ is a scalar loss. How many entries does $\partial L/\partial W$ have?
--- explanation
The gradient has the shape of $W$: $64 \times 10 = 640$ entries.
:::

::: q mcq d1 id=mxc-03 sec=2 kind=detail
In **numerator** layout, the derivative of a scalar with respect to a column vector $x \in \mathbb{R}^n$ is:
- [ ] An $n \times 1$ column vector
- [x] A $1 \times n$ row vector
- [ ] An $n \times n$ matrix
- [ ] A scalar
- [ ] An $n \times m$ matrix
--- explanation
Numerator layout arranges rows by the output (here one scalar) and columns by the input, giving $1 \times n$. *Mathematics for Machine Learning* uses this. Denominator layout, used by most code, gives the $n \times 1$ column. The $n \times n$ matrix is the Hessian.
:::

::: q numeric d1 id=mxc-04 sec=2 answer=1000 tol=0
How many entries does the Jacobian of a function $f: \mathbb{R}^{100} \to \mathbb{R}^{10}$ have?
--- explanation
One partial derivative for each (output, input) pair: $10 \times 100 = 1000$ entries, arranged as $10 \times 100$ in numerator layout.
:::

::: q mcq d2 id=mxc-05 sec=3 kind=detail
Which equality is guaranteed for conformable matrices $A$, $B$, $C$?
- [ ] $\operatorname{tr}(ABC) = \operatorname{tr}(ACB)$
- [x] $\operatorname{tr}(ABC) = \operatorname{tr}(CAB)$
- [ ] $\operatorname{tr}(ABC) = \operatorname{tr}(A)\operatorname{tr}(B)\operatorname{tr}(C)$
- [ ] $\operatorname{tr}(ABC) = \operatorname{tr}(BAC)$
- [ ] $\operatorname{tr}(AB) = \operatorname{tr}(A^\top B^\top)$ only for square matrices
--- explanation
The trace is invariant under cyclic rotation: $ABC \to BCA \to CAB$. Swapping two factors ($ACB$, $BAC$) is not a rotation and fails in general. The trace of a product is not the product of traces. (In fact $\operatorname{tr}(A^\top B^\top) = \operatorname{tr}((BA)^\top) = \operatorname{tr}(BA) = \operatorname{tr}(AB)$ whenever both products are defined, so the last option's restriction is wrong too.)
:::

::: q mcq d2 id=mxc-06 sec=3 kind=detail
What is the differential of $X^{-1}$?
- [ ] $-X^{-2}\,dX$
- [ ] $-(dX)X^{-2}$
- [x] $-X^{-1}(dX)X^{-1}$
- [ ] $X^{-1}(dX)X^{-1}$
- [ ] $-(dX)^{-1}$
--- explanation
Differentiating $XX^{-1} = I$ gives $(dX)X^{-1} + X\,d(X^{-1}) = 0$, so $d(X^{-1}) = -X^{-1}(dX)X^{-1}$. The forms with $X^{-2}$ assume $X$ and $dX$ commute, which is false in general; the sign must be negative; $(dX)^{-1}$ is meaningless as a first-order change.
:::

::: q numeric d2 id=mxc-07 sec=4 answer=8 tol=0
For $A = \begin{pmatrix}1 & 2 \\ 0 & 3\end{pmatrix}$ and $f(x) = x^\top Ax$, find the second component of $\nabla f$ at $x = (1, 1)$.
--- explanation
$(A + A^\top)x = \begin{pmatrix}2 & 2 \\ 2 & 6\end{pmatrix}\begin{pmatrix}1 \\ 1\end{pmatrix} = (4, 8)$. Using $2Ax = (6, 6)$ would be wrong because $A$ is not symmetric.
:::

::: q numeric d2 id=mxc-08 sec=4 answer=4 tol=0
For $A = \operatorname{diag}(1, 2)$, $b = (1, 1)$ and $f(x) = \|Ax - b\|^2$, find the second component of $\nabla f$ at $x = (1, 1)$.
--- explanation
$Ax - b = (0, 1)$, and $\nabla f = 2A^\top(Ax - b) = 2(0, 2) = (0, 4)$.
:::

::: q mcq d2 id=mxc-09 sec=4
Why does ridge regression always have a unique solution for $\lambda > 0$, even with more features than observations?
- [ ] Because $X^\top X$ is always invertible
- [x] Because $X^\top X + \lambda I$ has all eigenvalues at least $\lambda > 0$, so it is invertible
- [ ] Because the penalty makes the loss linear
- [ ] Because ridge regression uses fewer features
- [ ] Because the gradient is never zero
--- explanation
$X^\top X$ is positive semidefinite with eigenvalues $\ge 0$; adding $\lambda I$ shifts each by $\lambda$, so all are positive and the matrix is invertible (and the loss strictly convex). $X^\top X$ itself is singular when there are more features than observations. The loss stays quadratic, ridge keeps every feature, and the gradient is zero at the solution.
:::

::: q numeric d2 id=mxc-10 sec=5 answer=0.2 tol=0.0001
For $X = \operatorname{diag}(2, 5)$, what is the $(2, 2)$ entry of $\nabla_X\log\det X$?
--- explanation
$\nabla_X\log\det X = X^{-\top} = \operatorname{diag}(1/2, 1/5)$, so the entry is 0.2. Directly: $\log\det X = \ln X_{11} + \ln X_{22}$ for a diagonal matrix, and $\partial/\partial X_{22} = 1/5$.
:::

::: q mcq d2 id=mxc-11 sec=5
What is $\nabla_X(a^\top Xb)$ for vectors $a \in \mathbb{R}^p$, $b \in \mathbb{R}^q$ and $X \in \mathbb{R}^{p \times q}$?
- [ ] $ba^\top$
- [x] $ab^\top$
- [ ] $a^\top b$
- [ ] $(a^\top b)I$
- [ ] $X^\top ab^\top$
--- explanation
$a^\top Xb = \sum_{ij}a_iX_{ij}b_j$, so the $(i, j)$ partial derivative is $a_ib_j$, the entry of $ab^\top$, which is $p \times q$ like $X$. $ba^\top$ is $q \times p$, the transpose. $a^\top b$ need not even be defined when $p \ne q$.
:::

::: q numeric d2 id=mxc-12 sec=5 answer=-0.125 tol=0.0001
For $X = \operatorname{diag}(2, 4)$ and $a = b = (1, 1)$, find the $(1, 2)$ entry of $\nabla_X(a^\top X^{-1}b)$.
--- explanation
The gradient is $-X^{-\top}ab^\top X^{-\top}$. With $X^{-1} = \operatorname{diag}(0.5, 0.25)$, entry $(1, 2)$ is $-0.5 \times 1 \times 1 \times 0.25 = -0.125$.
:::

::: q mcq d2 id=mxc-13 sec=6 kind=detail
A layer computes $Y = XW$ with $X$ of shape $32 \times 64$ and $W$ of shape $64 \times 10$. With upstream gradient $G = \partial L/\partial Y$, which expression is $\partial L/\partial W$?
- [ ] $GX^\top$
- [ ] $WG^\top$
- [x] $X^\top G$
- [ ] $GW^\top$
- [ ] $XG^\top$
--- explanation
The answer must be $64 \times 10$. $X^\top$ is $64 \times 32$ and $G$ is $32 \times 10$, so $X^\top G$ fits, and the differential $dL = \operatorname{tr}(G^\top X\,dW)$ confirms it. $GW^\top$ is $\partial L/\partial X$. The others do not have the right shape (or are not defined).
:::

::: q numeric d2 id=mxc-14 sec=6 answer=-6 tol=0
For one example, $u = Wx$ and the loss has gradient $g = \partial L/\partial u = (1, -2)$. If $x = (3, 1)$, what is $\partial L/\partial W_{21}$?
--- explanation
$\partial L/\partial W = gx^\top = \begin{pmatrix}3 & 1 \\ -6 & -2\end{pmatrix}$, so entry $(2, 1)$ is $g_2x_1 = -2 \times 3 = -6$.
:::

::: q mcq d2 id=mxc-15 sec=6 kind=detail
For $Y = XW + \mathbf{1}b^\top$ (the bias added to every row of a minibatch), what is $\partial L/\partial b$?
- [ ] $G\mathbf{1}$, the row sums of $G$
- [x] $G^\top\mathbf{1}$, the column sums of $G$
- [ ] The mean of all entries of $G$
- [ ] $X^\top G$
- [ ] $b$ itself
--- explanation
$dL = \operatorname{tr}(G^\top\mathbf{1}\,db^\top) = (G^\top\mathbf{1})^\top db$, so the gradient is the column sum (`G.sum(axis=0)`), one entry per output unit, the shape of $b$. Row sums give one entry per example, the wrong shape.
:::

::: q mcq d3 id=mxc-16 sec=6
In the two-layer network with $X$ of shape $32 \times 20$, $W_1$ of shape $20 \times 8$ and $W_2$ of shape $8 \times 3$, what is the shape of $G_H = G_2W_2^\top$?
- [ ] $32 \times 3$
- [x] $32 \times 8$
- [ ] $8 \times 3$
- [ ] $20 \times 8$
- [ ] $8 \times 32$
--- explanation
$G_2$ has the shape of $\hat Y$, $32 \times 3$; $W_2^\top$ is $3 \times 8$; so $G_H$ is $32 \times 8$, the shape of $H$, as every gradient must match its variable. $32 \times 3$ is $G_2$; $8 \times 3$ and $20 \times 8$ are the weight gradients' shapes.
:::

::: q numeric d1 id=mxc-17 sec=7 answer=-0.75 tol=0.0001
A four-class classifier has all four logits equal. What is the derivative of the cross-entropy loss with respect to the true class's logit?
--- explanation
All probabilities are 0.25, and the gradient is $p - y$, so the true class's entry is $0.25 - 1 = -0.75$ (and the others are $0.25$).
:::

::: q mcq d2 id=mxc-18 sec=7 kind=detail
Which property does the softmax Jacobian $\operatorname{diag}(p) - pp^\top$ have?
- [ ] It is diagonal
- [ ] It is invertible
- [x] Each row sums to zero
- [ ] Its diagonal entries are $p_i^2$
- [ ] It is antisymmetric
--- explanation
Because $\sum_ip_i = 1$ always, $\sum_i\partial p_i/\partial z_j = 0$, and by symmetry each row sums to zero too; the all-ones vector is in its null space, so it is singular, not invertible. It is symmetric, not antisymmetric or diagonal, and its diagonal entries are $p_i(1 - p_i)$.
:::

::: q numeric d2 id=mxc-19 sec=7 answer=0.25 tol=0.0001
For softmax over any number of classes, what is the largest possible value of a diagonal Jacobian entry $\partial p_i/\partial z_i$?
--- explanation
$\partial p_i/\partial z_i = p_i(1 - p_i)$, which is maximised at $p_i = 0.5$, giving 0.25.
:::

::: q mcq d2 id=mxc-20 sec=8 kind=detail
Newton's method applied to a strictly convex quadratic $f(x) = \frac12x^\top Hx - b^\top x$ reaches the minimiser:
- [ ] Only in the limit of infinitely many steps
- [x] In exactly one step from any starting point
- [ ] In $n$ steps, where $n$ is the dimension
- [ ] Only if the starting point is close enough
- [ ] Only if $H$ is diagonal
--- explanation
The second-order Taylor model of a quadratic is the quadratic itself, so minimising it exactly gives the true minimiser: $x - H^{-1}(Hx - b) = H^{-1}b$. "$n$ steps" is a property of the conjugate gradient method; local convergence conditions are needed for non-quadratic functions.
:::

::: q numeric d2 id=mxc-21 sec=8 answer=6.828 tol=0.01
What is the largest eigenvalue of the Hessian of $f(x) = x^\top Ax$ for $A = \begin{pmatrix}1 & 2 \\ 0 & 3\end{pmatrix}$? Give three decimal places.
--- explanation
The Hessian is $A + A^\top = \begin{pmatrix}2 & 2 \\ 2 & 6\end{pmatrix}$, with eigenvalues $4 \pm 2\sqrt2$, about 1.172 and 6.828.
:::

::: q mcq d2 id=mxc-22 sec=8
Why is the logistic regression loss convex?
- [ ] Its gradient $X^\top(p - y)$ is linear in $w$
- [x] Its Hessian $X^\top SX$ satisfies $v^\top X^\top SXv = \sum_ip_i(1 - p_i)(x_i^\top v)^2 \ge 0$
- [ ] Its Hessian is the identity
- [ ] The sigmoid is convex
- [ ] It has a closed-form minimiser
--- explanation
A positive semidefinite Hessian everywhere is the criterion for convexity, and the sum of non-negative weights times squares proves it. The gradient is not linear in $w$ (because $p$ depends on $w$ through the sigmoid); the sigmoid is not convex; and logistic regression has no closed-form solution, which is why Newton or gradient methods are used.
:::

::: q mcq d2 id=mxc-23 sec=9 kind=detail
The maximum likelihood estimate of a Gaussian covariance matrix from $n$ points uses which divisor, and is it unbiased?
- [ ] $n - 1$, unbiased
- [x] $n$, biased (but consistent)
- [ ] $n - d$, unbiased
- [ ] $n$, unbiased
- [ ] $n + 1$, minimum MSE
--- explanation
Setting $\nabla_\Lambda\ell = \frac n2\Lambda^{-1} - \frac12C = 0$ gives $\hat\Sigma = C/n$. Like the divisor-$n$ sample variance, it has expectation $\frac{n - 1}{n}\Sigma$, so it is biased, with the bias vanishing as $n$ grows.
:::

::: q numeric d2 id=mxc-24 sec=9 answer=0.02 tol=0.0005
For $\Sigma = \begin{pmatrix}2 & 1 \\ 1 & 2\end{pmatrix}$, use the gradient of $\log\det$ to estimate the change in $\log\det\Sigma$ when $\Sigma_{11}$ increases by 0.03.
--- explanation
The gradient is $\Sigma^{-1} = \frac13\begin{pmatrix}2 & -1 \\ -1 & 2\end{pmatrix}$, so the change is about $\frac23 \times 0.03 = 0.02$. The exact change is $\ln 3.06 - \ln 3 \approx 0.0198$.
:::

::: q mcq d2 id=mxc-25 sec=10 kind=detail
Which test setup is most likely to catch a missing transpose in a hand-derived matrix gradient?
- [ ] A symmetric $3 \times 3$ test matrix in 32-bit floats
- [ ] The identity matrix as the test input
- [x] A random, non-symmetric $5 \times 3$ matrix in double precision, compared by relative error
- [ ] A random square matrix compared by absolute error with $h = 10^{-12}$
- [ ] Any input, as long as $h = 1$
--- explanation
Non-square shapes make a transposed answer fail on shape; non-symmetric values make $A$ and $A^\top$ differ; double precision keeps rounding error below the $O(h^2)$ truncation error; relative error is scale-free. Symmetric or identity inputs hide transposes; $h = 10^{-12}$ is dominated by rounding; $h = 1$ has large truncation error.
:::

::: q mcq d1 id=mxc-26 sec=11
An exam asks: "Show that the least-squares loss is convex." Which answer earns full marks most directly?
- [ ] "It is a sum of squares, so it is convex."
- [x] Compute the Hessian $2X^\top X$ and show $v^\top(2X^\top X)v = 2\|Xv\|^2 \ge 0$ for all $v$
- [ ] Show that the gradient is zero at $\hat w$
- [ ] Plot the loss for one dataset
- [ ] Show that $X^\top X$ is square
--- explanation
Convexity of a twice-differentiable function is proved by showing the Hessian is positive semidefinite, and writing $v^\top Hv$ as a squared norm does it in one line. The first answer is the right intuition but lacks the argument; a zero gradient locates a stationary point, it does not prove convexity; a plot is not a proof; squareness says nothing about definiteness.
:::

::: q written d2 id=mxc-27 sec=6 marks=5
A layer computes $Y = XW$, with $X \in \mathbb{R}^{n \times d}$ and $W \in \mathbb{R}^{d \times k}$, and passes $Y$ to a scalar loss $L$ with $G = \partial L/\partial Y$. Using differentials, derive $\partial L/\partial W$ and $\partial L/\partial X$, and verify the shapes.
--- markscheme
- B1 States $dL = \operatorname{tr}(G^\top dY)$.
- M1 Uses the product rule $dY = (dX)W + X\,dW$.
- A1 Obtains $\partial L/\partial W = X^\top G$ from $\operatorname{tr}(G^\top X\,dW)$.
- M1 Uses the cyclic property: $\operatorname{tr}(G^\top(dX)W) = \operatorname{tr}(WG^\top dX)$.
- A1 Obtains $\partial L/\partial X = GW^\top$, and checks the shapes $d \times k$ and $n \times d$.
--- model
Because $G$ is the gradient with respect to $Y$, $dL = \operatorname{tr}(G^\top dY)$, and by the product rule $dY = (dX)W + X\,dW$. With $X$ fixed, $dL = \operatorname{tr}(G^\top X\,dW) = \operatorname{tr}((X^\top G)^\top dW)$, so $\partial L/\partial W = X^\top G$, which is $(d \times n)(n \times k) = d \times k$, the shape of $W$. With $W$ fixed, $dL = \operatorname{tr}(G^\top(dX)W) = \operatorname{tr}(WG^\top dX) = \operatorname{tr}((GW^\top)^\top dX)$, so $\partial L/\partial X = GW^\top$, which is $(n \times k)(k \times d) = n \times d$, the shape of $X$.
--- explanation
The cyclic rotation in the fourth mark is the step most often fumbled. The shape check confirms the order of each product.
:::

::: q written d3 id=mxc-28 sec=7 marks=5
For logits $z \in \mathbb{R}^K$, $p = \operatorname{softmax}(z)$ and one-hot target $y$, derive the Jacobian $\partial p/\partial z$ and show that the cross-entropy $L = -\sum_iy_i\log p_i$ has $\nabla_zL = p - y$.
--- markscheme
- M1 Differentiates $p_i = e^{z_i}/\sum_ke^{z_k}$ with the quotient rule.
- A1 Obtains $\partial p_i/\partial z_i = p_i(1 - p_i)$ and $\partial p_i/\partial z_j = -p_ip_j$ ($i \ne j$), i.e. $\operatorname{diag}(p) - pp^\top$.
- M1 Writes $L = -z_c + \log\sum_ke^{z_k}$, or applies the chain rule with $\partial L/\partial p_i = -y_i/p_i$.
- A1 Obtains $\partial L/\partial z_j = p_j - y_j$.
- B1 Uses $\sum_iy_i = 1$ (one-hot) at the correct point.
--- model
With $s = \sum_ke^{z_k}$: for $i = j$, $\partial p_i/\partial z_i = (e^{z_i}s - e^{2z_i})/s^2 = p_i - p_i^2$; for $i \ne j$, $\partial p_i/\partial z_j = -e^{z_i}e^{z_j}/s^2 = -p_ip_j$. So $\partial p/\partial z = \operatorname{diag}(p) - pp^\top$. For the loss, $\partial L/\partial z_j = \sum_i\frac{\partial L}{\partial p_i}\frac{\partial p_i}{\partial z_j} = \sum_i\left(-\frac{y_i}{p_i}\right)(p_i\delta_{ij} - p_ip_j) = -y_j + p_j\sum_iy_i = p_j - y_j$, using $\sum_iy_i = 1$. Hence $\nabla_zL = p - y$.
--- explanation
Either route (chain rule through the Jacobian, or the log-sum-exp form) earns full marks. The cancellation of $p_i$ is the key step.
:::

::: q written d3 id=mxc-29 sec=9 marks=6
For i.i.d. data $x_1, \dots, x_n \in \mathbb{R}^d$ from $N(\mu, \Sigma)$, derive the maximum likelihood estimates $\hat\mu$ and $\hat\Sigma$. You may use $\nabla_\Lambda\log\det\Lambda = \Lambda^{-1}$ and $\nabla_\Lambda\operatorname{tr}(\Lambda C) = C^\top$.
--- markscheme
- B1 Writes the log-likelihood with $-\frac n2\log\det\Sigma$ and the sum of quadratic forms.
- M1 Differentiates with respect to $\mu$: $\sum_i\Sigma^{-1}(x_i - \mu)$.
- A1 $\hat\mu = \bar x$.
- M1 Rewrites in terms of $\Lambda = \Sigma^{-1}$ using $\log\det\Sigma = -\log\det\Lambda$ and the trace trick for the quadratic forms.
- M1 Differentiates: $\frac n2\Lambda^{-1} - \frac12C = 0$, with $C = \sum_i(x_i - \bar x)(x_i - \bar x)^\top$.
- A1 $\hat\Sigma = \frac1n\sum_i(x_i - \bar x)(x_i - \bar x)^\top$.
--- model
$\ell = -\frac{nd}{2}\log 2\pi - \frac n2\log\det\Sigma - \frac12\sum_i(x_i - \mu)^\top\Sigma^{-1}(x_i - \mu)$. Then $\nabla_\mu\ell = \Sigma^{-1}\sum_i(x_i - \mu) = 0$, so $\hat\mu = \bar x$. With $\Lambda = \Sigma^{-1}$ and $(x_i - \mu)^\top\Lambda(x_i - \mu) = \operatorname{tr}(\Lambda(x_i - \mu)(x_i - \mu)^\top)$, at $\mu = \bar x$ we have $\ell = \text{const} + \frac n2\log\det\Lambda - \frac12\operatorname{tr}(\Lambda C)$. Since $C$ is symmetric, $\nabla_\Lambda\ell = \frac n2\Lambda^{-1} - \frac12C$, and setting this to zero gives $\hat\Sigma = \Lambda^{-1} = C/n$.
--- explanation
Changing variable to the precision matrix makes both terms standard identities. Note the divisor $n$: the MLE is biased, like the divisor-$n$ sample variance.
:::
