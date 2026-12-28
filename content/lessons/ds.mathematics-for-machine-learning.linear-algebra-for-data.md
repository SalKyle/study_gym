---
id: ds.mathematics-for-machine-learning.linear-algebra-for-data
title: Linear algebra for data
version: 1
updated: 2026-12-28
minutes: 120
---
# Objectives
- Represent a data set as a matrix and read every product in a model (predictions, Gram matrices, covariance) as a statement about rows, columns or outer products.
- Compute and interpret norms, inner products, distances and cosine similarity, and choose between them for a given data problem.
- Use span, linear independence, rank and the four fundamental subspaces to decide when a system of equations has no solution, one solution or infinitely many.
- Derive the least-squares normal equations twice (by geometry and by calculus), solve them by hand for small problems, and explain why software uses QR or the SVD instead of inverting $X^\top X$.
- Find eigenvalues and eigenvectors of small symmetric matrices, state the spectral theorem, and connect the eigenvectors of a covariance matrix to principal components.
- State the singular value decomposition, compute it for a $2 \times 2$ example, and use the Eckart-Young theorem to measure the error of a low-rank approximation.
- Write correct, efficient NumPy for all of the above, and check results numerically.

# Prerequisites
- Vectors and matrices at A-level Further Maths standard: addition, scalar multiplication, the product of two matrices, the determinant and inverse of a $2 \times 2$ matrix.
- Solving a pair of simultaneous linear equations.
- Basic Python and NumPy arrays (indexing, `shape`, `@` for matrix multiplication).
- Mean and variance of a list of numbers.

# Why linear algebra is the language of data
Open any data science library and you will find linear algebra underneath. A table of measurements is a matrix. A linear regression is a matrix equation. Principal component analysis (PCA) is an eigenvalue problem. A recommender system is a low-rank matrix. A neural network layer is a matrix multiplication followed by a simple non-linear function. Even a single-cell RNA-sequencing experiment, with tens of thousands of genes measured in tens of thousands of cells, is stored, normalised, reduced and clustered with matrix operations from start to finish.

There are three reasons the subject is so central.

**Data is naturally rectangular.** Most data sets are $n$ observations, each described by the same $p$ features. Writing them as an $n \times p$ matrix $X$ lets you treat the whole data set as one object. Instead of a loop over 10,000 rows you write one expression, and instead of a description in words ("each prediction is a weighted sum of the features") you write $\hat{y} = Xw$.

**Linear models are the first thing to try, and the thing everything is compared with.** Linear regression, logistic regression, linear discriminant analysis and PCA are all built from linear maps. Many non-linear methods (kernel methods, neural networks, generalised additive models) are linear models in a transformed space. If you understand the linear case completely, you understand the backbone of the others.

**Geometry gives intuition that algebra alone cannot.** Least squares is "drop a perpendicular". PCA is "find the direction in which the cloud of points is longest". Overfitting with too many features is "the column space is so big it contains the noise". Once you can see these pictures, you can predict how a method will behave before you run it.

This lesson builds the toolkit in the order you will need it: data as matrices, the ways to read a product, length and angle, rank and solvability, least squares, orthogonality, eigenvalues, and the singular value decomposition (SVD). It follows Chapters 2 to 4 of *Mathematics for Machine Learning* by Deisenroth, Faisal and Ong, with Gilbert Strang's point of view from MIT 18.065. At university this material is examined in two ways: as short calculations (find the rank, solve the least-squares problem, find the eigenvectors) and as explanations (why is the SVD better than the normal equations, what does a small singular value mean). You will practise both.

Pause and predict: a data set has 50 rows and 200 columns (more features than observations). Can ordinary least squares find a unique best weight vector? Keep your answer; the section on rank will settle it.

# Data as vectors and matrices
**Vectors.** A vector in $\mathbb{R}^p$ is an ordered list of $p$ real numbers. In data science a vector usually means one of two things: one observation described by $p$ features (a row of the table), or one feature measured on $n$ observations (a column). By convention in mathematics, a vector is a column, so $x \in \mathbb{R}^p$ is a $p \times 1$ matrix and its transpose $x^\top$ is a $1 \times p$ row.

**The data matrix.** Stack $n$ observations $x_1, \dots, x_n \in \mathbb{R}^p$ as rows:

$$X = \begin{pmatrix} x_1^\top \\ x_2^\top \\ \vdots \\ x_n^\top \end{pmatrix} \in \mathbb{R}^{n \times p}.$$

Entry $X_{ij}$ is feature $j$ of observation $i$. The rows are observations, the columns are features. This is the convention of scikit-learn, pandas and *Mathematics for Machine Learning*. Be warned that some fields transpose it: in bulk genomics the matrix is often genes × samples, and in the scanpy `AnnData` object it is cells × genes again. Always check `X.shape` and ask "what is a row?" before you do anything else.

**Shapes are the first check.** A product $AB$ exists only when the number of columns of $A$ equals the number of rows of $B$: $(m \times k)(k \times n) = (m \times n)$. Reading shapes catches most bugs before any arithmetic. For a data matrix $X \in \mathbb{R}^{n \times p}$:

| Expression | Shape | Meaning |
|---|---|---|
| $Xw$, with $w \in \mathbb{R}^p$ | $n \times 1$ | one prediction per observation |
| $X^\top X$ | $p \times p$ | inner products between features (the Gram matrix of the columns) |
| $X X^\top$ | $n \times n$ | inner products between observations (the Gram matrix of the rows) |
| $X^\top y$, with $y \in \mathbb{R}^n$ | $p \times 1$ | how strongly each feature lines up with the target |
| $\mathbf{1}^\top X / n$ | $1 \times p$ | the mean of each feature |

**Centring.** Subtracting the column means from every row gives the centred matrix $X_c = X - \mathbf{1}\bar{x}^\top$, where $\mathbf{1}$ is the column of $n$ ones and $\bar{x}$ is the vector of feature means. In NumPy this is `Xc = X - X.mean(axis=0)`, which relies on **broadcasting**: the shape-$(p,)$ mean is stretched across all $n$ rows. Centring matters because the sample covariance matrix is

$$S = \frac{1}{n-1} X_c^\top X_c,$$

a $p \times p$ symmetric matrix whose diagonal entries are the feature variances and whose off-diagonal entries are the covariances. Entry $(j, k)$ is $\frac{1}{n-1}\sum_i (X_{ij} - \bar{x}_j)(X_{ik} - \bar{x}_k)$, which is exactly the $(j,k)$ entry of $X_c^\top X_c$ divided by $n - 1$. (Some texts, including parts of *Mathematics for Machine Learning*, divide by $n$; the eigenvectors are identical either way, and only the eigenvalues are rescaled.)

**Scaling.** If one feature is measured in grams and another in kilograms, the first dominates every distance and every covariance. Standardising each column (subtract the mean, divide by the standard deviation) gives every feature variance 1, and then $S$ becomes the **correlation matrix**. Whether to standardise is a modelling decision, not a formality: in single-cell work, genes are usually log-transformed and sometimes scaled before PCA, and that choice changes which genes drive the components.

Pause and predict: if $X$ is $1{,}000 \times 20$, what are the shapes of $X^\top X$ and $XX^\top$, and which is cheaper to store?

# Four ways to multiply matrices
The definition of the matrix product is one formula: $(AB)_{ij} = \sum_k A_{ik} B_{kj}$. But there are four useful ways to read it, and choosing the right reading is often the whole insight in a proof or a derivation. Strang makes this point in the opening lectures of MIT 18.065.

**1. Entry by entry: dot products of rows with columns.** Entry $(i, j)$ of $AB$ is the dot product of row $i$ of $A$ with column $j$ of $B$. For a prediction $\hat{y} = Xw$ this says: prediction $i$ is the dot product of observation $i$ with the weight vector, $\hat{y}_i = x_i^\top w$.

**2. Column picture: combinations of columns.** $Ax$ is a linear combination of the columns of $A$, with the entries of $x$ as the weights:

$$Ax = x_1 a_1 + x_2 a_2 + \dots + x_p a_p,$$

where $a_j$ is column $j$. So $Xw$ is a weighted sum of the feature columns. This reading is the key to rank and least squares: the set of all possible $Xw$ is the set of all combinations of the columns, the **column space**.

**3. Row picture: combinations of rows.** $y^\top A$ is a combination of the rows of $A$. Matrix $AB$ has row $i$ equal to (row $i$ of $A$) times $B$, a combination of the rows of $B$.

**4. Outer products: a sum of rank-one pieces.** If $A$ has columns $a_1, \dots, a_k$ and $B$ has rows $b_1^\top, \dots, b_k^\top$, then

$$AB = \sum_{\ell=1}^{k} a_\ell b_\ell^\top.$$

Each $a_\ell b_\ell^\top$ is an outer product: a full matrix in which every column is a multiple of $a_\ell$, so it has rank one. This is how the SVD writes a matrix as a sum of simple layers, and how the covariance matrix decomposes into contributions from each observation: $X_c^\top X_c = \sum_{i=1}^n (x_i - \bar x)(x_i - \bar x)^\top$.

::: viz steps | Step through one product, $\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}\begin{pmatrix} 5 & 6 \\ 7 & 8 \end{pmatrix}$, read four ways. Notice that every reading gives the same answer, and ask yourself which reading would make each later topic (predictions, column space, covariance, SVD) easiest.
**The product.** $AB = \begin{pmatrix} 19 & 22 \\ 43 & 50 \end{pmatrix}$. We now get this four different ways.
--- step
**Entries.** $(AB)_{11} = (1, 2)\cdot(5, 7) = 5 + 14 = 19$, and $(AB)_{22} = (3, 4)\cdot(6, 8) = 18 + 32 = 50$. Each entry is a row of $A$ dotted with a column of $B$.
--- step
**Columns.** Column 1 of $AB$ is $A$ times column 1 of $B$: $5\begin{pmatrix}1\\3\end{pmatrix} + 7\begin{pmatrix}2\\4\end{pmatrix} = \begin{pmatrix}19\\43\end{pmatrix}$. A combination of the columns of $A$.
--- step
**Rows.** Row 2 of $AB$ is row 2 of $A$ times $B$: $3(5, 6) + 4(7, 8) = (43, 50)$. A combination of the rows of $B$.
--- step
**Outer products.** $\begin{pmatrix}1\\3\end{pmatrix}(5, 6) + \begin{pmatrix}2\\4\end{pmatrix}(7, 8) = \begin{pmatrix}5 & 6\\15 & 18\end{pmatrix} + \begin{pmatrix}14 & 16\\28 & 32\end{pmatrix} = \begin{pmatrix}19 & 22\\43 & 50\end{pmatrix}$. Two rank-one layers add up to the product.
:::

**Rules you must not break.** Matrix multiplication is associative, $(AB)C = A(BC)$, and distributive, but **not commutative**: in general $AB \ne BA$, and often only one of them exists. The transpose reverses order: $(AB)^\top = B^\top A^\top$. The inverse also reverses order: $(AB)^{-1} = B^{-1}A^{-1}$ when both inverses exist. Proof of the transpose rule: $((AB)^\top)_{ij} = (AB)_{ji} = \sum_k A_{jk}B_{ki} = \sum_k (B^\top)_{ik}(A^\top)_{kj} = (B^\top A^\top)_{ij}$.

**Associativity and cost.** Although $(AB)C = A(BC)$, the cost can differ enormously. Multiplying an $m \times k$ matrix by a $k \times n$ matrix costs about $mkn$ multiplications. If $X$ is $10{,}000 \times 100$ and $w$ is $100 \times 1$, then $(X^\top X)w$ costs about $10^8 + 10^4$ operations, but $X^\top (Xw)$ costs about $10^6 + 10^6$. Same answer, fifty times less work. The order of brackets is a real decision in code.

Pause and predict: using the outer-product reading, explain in one sentence why $X_c^\top X_c$ can never have a negative number on its diagonal.

# Length, angle and distance: norms and inner products
To say two observations are "close", or that a weight vector is "small", you need a way to measure size.

**The inner product.** The standard (Euclidean) inner product on $\mathbb{R}^p$ is $\langle x, y\rangle = x^\top y = \sum_j x_j y_j$. It is symmetric, linear in each argument, and positive definite ($x^\top x > 0$ unless $x = 0$). Any function with these three properties is an inner product; *Mathematics for Machine Learning* (Section 3.2) shows that $\langle x, y \rangle = x^\top A y$ is an inner product exactly when $A$ is symmetric positive definite. That generalisation is behind the Mahalanobis distance, which measures distance relative to a covariance matrix.

**Norms.** A norm $\|x\|$ is a length: it is zero only for the zero vector, scales as $\|\lambda x\| = |\lambda|\,\|x\|$, and obeys the triangle inequality $\|x + y\| \le \|x\| + \|y\|$. Three norms appear constantly:

- the **Euclidean** or $\ell_2$ norm, $\|x\|_2 = \sqrt{\sum x_j^2} = \sqrt{x^\top x}$;
- the **Manhattan** or $\ell_1$ norm, $\|x\|_1 = \sum |x_j|$;
- the **maximum** or $\ell_\infty$ norm, $\|x\|_\infty = \max_j |x_j|$.

For $x = (3, 0, 1, 2)$: $\|x\|_1 = 6$, $\|x\|_2 = \sqrt{14} \approx 3.742$, $\|x\|_\infty = 3$. In general $\|x\|_\infty \le \|x\|_2 \le \|x\|_1$. The choice of norm matters in practice: ridge regression penalises $\|w\|_2^2$ and shrinks all weights smoothly, while the lasso penalises $\|w\|_1$ and sets many weights exactly to zero, because the $\ell_1$ ball has corners on the axes.

**Distance.** Any norm gives a distance $d(x, y) = \|x - y\|$. The Euclidean distance between $(3, 0, 1, 2)$ and $(6, 1, 2, 3)$ is $\|(-3, -1, -1, -1)\|_2 = \sqrt{12} \approx 3.464$.

**Angle and the Cauchy-Schwarz inequality.** The inequality $|x^\top y| \le \|x\|_2 \|y\|_2$ lets us define the angle between non-zero vectors by

$$\cos\theta = \frac{x^\top y}{\|x\|_2\,\|y\|_2}.$$

*Proof of Cauchy-Schwarz.* If $y = 0$ both sides are zero. Otherwise, for every real $t$, $0 \le \|x - ty\|^2 = x^\top x - 2t\,x^\top y + t^2\,y^\top y$. This quadratic in $t$ is never negative, so its discriminant is at most zero: $4(x^\top y)^2 - 4(x^\top x)(y^\top y) \le 0$, which rearranges to the inequality. Equality holds exactly when $x - ty = 0$ for some $t$, that is, when the vectors are parallel. $\blacksquare$

The quantity $\cos\theta$ is the **cosine similarity**. It ignores length and measures only direction, which is why it is used for text (a long document and a short one about the same topic should count as similar) and for expression profiles (two cells with the same relative gene expression but different sequencing depth should count as similar). For $x = (3, 0, 1, 2)$ and $y = (6, 1, 2, 3)$, $x^\top y = 18 + 0 + 2 + 6 = 26$, $\|x\| = \sqrt{14}$, $\|y\| = \sqrt{50}$, so $\cos\theta = 26/\sqrt{700} \approx 0.983$: nearly the same direction, although the Euclidean distance of 3.46 might suggest otherwise. A useful fact: for **unit** vectors, $\|x - y\|^2 = 2 - 2\cos\theta$, so after normalising every vector to length one, Euclidean distance and cosine similarity rank neighbours identically.

**Orthogonality.** Vectors are orthogonal when $x^\top y = 0$. If $x \perp y$ then Pythagoras holds: $\|x + y\|^2 = \|x\|^2 + \|y\|^2$, because the cross term $2x^\top y$ vanishes. Centred features that are orthogonal are **uncorrelated**, since the sample correlation of two centred columns is exactly their cosine similarity. That single identity links geometry and statistics: correlation is the cosine of the angle between centred feature vectors.

**Matrix norms.** Two norms of a matrix matter here. The **Frobenius norm** $\|A\|_F = \sqrt{\sum_{ij} A_{ij}^2}$ treats the matrix as one long vector. The **spectral norm** $\|A\|_2 = \max_{\|x\|_2 = 1} \|Ax\|_2$ is the largest factor by which $A$ can stretch a vector. Both reappear in the SVD section, where they turn out to be simple functions of the singular values.

Pause and predict: two centred feature columns have cosine similarity $-1$. What is their correlation, and what does the scatter plot of one against the other look like?

# Span, rank and the four subspaces
**Span and linear independence.** The span of vectors $a_1, \dots, a_k$ is the set of all their linear combinations. The vectors are **linearly independent** if the only combination giving zero is the trivial one: $c_1 a_1 + \dots + c_k a_k = 0$ forces every $c_j = 0$. Otherwise one of them is a combination of the others and adds nothing to the span. In data terms, a feature that is an exact combination of other features (total = part A + part B, or a set of one-hot columns that always sum to one, as well as an intercept) is **redundant**: it is called perfect **multicollinearity**.

**Basis and dimension.** A basis of a subspace is a linearly independent set that spans it. Every basis of a given subspace has the same number of vectors, the **dimension**.

**Rank.** The rank of a matrix $A$ is the dimension of its column space, the number of linearly independent columns. A fundamental theorem says this always equals the number of linearly independent rows, so $\operatorname{rank}(A) \le \min(m, n)$ for an $m \times n$ matrix. You can find the rank by Gaussian elimination (count the pivots in row echelon form) or numerically from the SVD (count the singular values that are not essentially zero).

**The four fundamental subspaces.** For $A \in \mathbb{R}^{m \times n}$ with rank $r$, Strang organises everything around four subspaces.

| Subspace | Lives in | Dimension | Description |
|---|---|---|---|
| Column space $C(A)$ | $\mathbb{R}^m$ | $r$ | all $Ax$: the outputs you can reach |
| Null space $N(A)$ | $\mathbb{R}^n$ | $n - r$ | all $x$ with $Ax = 0$: the inputs that are invisible |
| Row space $C(A^\top)$ | $\mathbb{R}^n$ | $r$ | combinations of the rows |
| Left null space $N(A^\top)$ | $\mathbb{R}^m$ | $m - r$ | all $y$ with $A^\top y = 0$ |

The fact that $\dim N(A) = n - r$ is the **rank-nullity theorem**: the number of columns equals the rank plus the dimension of the null space. Moreover the null space is orthogonal to the row space (if $Ax = 0$ then every row of $A$ has zero dot product with $x$), and the left null space is orthogonal to the column space. Least squares will use the second fact directly.

**When does $Ax = b$ have a solution?** Exactly when $b$ is in the column space. When it does, the solution is unique exactly when the null space is $\{0\}$, which means the columns are independent and $r = n$. Otherwise, if $x_0$ is one solution then $x_0 + z$ is another for every $z \in N(A)$. So:

- $r = n = m$: square and invertible, exactly one solution for every $b$;
- $r = n < m$ (tall, independent columns, the usual regression case): either one solution or none; when there is none, least squares finds the best approximation;
- $r < n$ (more unknowns than independent columns, the $p > n$ case): if there is a solution there are infinitely many, so the "best" weights are not unique.

That answers the Pause and predict from the first section: with 50 rows and 200 columns the rank is at most 50, so the null space has dimension at least 150. Infinitely many weight vectors fit the training data equally well (usually perfectly), and ordinary least squares has no unique answer. This is why high-dimensional data needs regularisation (ridge, lasso) or dimensionality reduction (PCA) first.

**Determinant and invertibility.** For a square matrix, the determinant is the factor by which the map scales area (in 2D) or volume. $\det A \ne 0$ exactly when $A$ has full rank and is invertible. For $A = \begin{pmatrix} a & b \\ c & d\end{pmatrix}$, $\det A = ad - bc$, and the unit square maps to a parallelogram of area $|ad - bc|$. When the determinant is zero the square is flattened onto a line (or a point): information is lost, and no inverse can recover it.

::: viz matrix a=1 b=2 c=0.5 d=1 | This matrix has determinant $1 \times 1 - 2 \times 0.5 = 0$: its second column is twice its first, so its rank is 1. Notice how the unit square collapses onto a single line, the column space. Now drag d up to 2 and watch the parallelogram open out: the determinant becomes 1, the rank becomes 2, and every point of the plane can be reached again. Try to find two other settings with determinant 0, and check that in each one the columns are parallel.
:::

**Numerical rank.** Real data is never exactly rank deficient, because of noise. Two features that are almost perfectly correlated give a matrix with full rank in exact arithmetic but a tiny singular value. Such a matrix is **ill-conditioned**: small changes in the data cause huge changes in the fitted weights. The SVD section makes this precise with the condition number.

Pause and predict: a regression model has an intercept column of ones and three one-hot columns for the categories "red", "green" and "blue", where every row has exactly one 1 among them. What is the rank of this $n \times 4$ design matrix, and what does that mean for the fitted coefficients?

# Least squares: the most used equation in data science
Suppose we want weights $w$ so that $Xw \approx y$, with $X \in \mathbb{R}^{n \times p}$ tall ($n > p$) and of full column rank. Usually no exact solution exists, because $y$ is not in the column space. Least squares chooses $w$ to minimise the squared error

$$L(w) = \|y - Xw\|_2^2 = \sum_{i=1}^n (y_i - x_i^\top w)^2.$$

This is the hardest idea in the lesson, and the one most worth understanding from more than one direction. Here are three.

**Derivation 1: geometry.** As $w$ varies, $Xw$ moves over the column space $C(X)$, a $p$-dimensional flat subspace inside $\mathbb{R}^n$. The closest point of that subspace to $y$ is the foot of the perpendicular from $y$, which we call $\hat{y} = X\hat{w}$. "Perpendicular" means the residual $r = y - X\hat{w}$ is orthogonal to every vector in $C(X)$, which is the same as being orthogonal to every column of $X$:

$$X^\top (y - X\hat{w}) = 0 \quad\Longleftrightarrow\quad X^\top X \hat{w} = X^\top y.$$

These are the **normal equations** ("normal" in the sense of perpendicular). Why is the foot of the perpendicular the closest point? For any other $w$, write $y - Xw = (y - X\hat{w}) + X(\hat{w} - w)$. The first term is the residual $r$, orthogonal to the column space; the second lies in the column space. By Pythagoras, $\|y - Xw\|^2 = \|r\|^2 + \|X(\hat{w} - w)\|^2 \ge \|r\|^2$, with equality only when $X(\hat w - w) = 0$, which (full column rank) forces $w = \hat{w}$. $\blacksquare$

**Derivation 2: calculus.** Expand the loss: $L(w) = y^\top y - 2w^\top X^\top y + w^\top X^\top X w$. The gradient (the vector of partial derivatives, developed in the lesson on calculus and gradients) is $\nabla L = -2X^\top y + 2X^\top X w$. Setting it to zero gives the same normal equations. The Hessian is $2X^\top X$, which is positive definite when $X$ has full column rank (because $w^\top X^\top X w = \|Xw\|^2 > 0$ for $w \ne 0$), so the critical point is the unique global minimum.

**Derivation 3: by hand, numerically.** Fit a line $y \approx w_0 + w_1 x$ to the points $(0, 1), (1, 3), (2, 4), (3, 4)$. The design matrix has a column of ones and a column of $x$ values:

$$X = \begin{pmatrix} 1 & 0 \\ 1 & 1 \\ 1 & 2 \\ 1 & 3 \end{pmatrix}, \quad y = \begin{pmatrix} 1 \\ 3 \\ 4 \\ 4\end{pmatrix}, \quad X^\top X = \begin{pmatrix} 4 & 6 \\ 6 & 14\end{pmatrix}, \quad X^\top y = \begin{pmatrix} 12 \\ 23\end{pmatrix}.$$

Solving $4w_0 + 6w_1 = 12$ and $6w_0 + 14w_1 = 23$: multiply the first by $1.5$ to get $6w_0 + 9w_1 = 18$, subtract from the second, $5w_1 = 5$, so $w_1 = 1$ and $w_0 = 1.5$. The fitted line is $\hat y = 1.5 + x$. Residuals are $-0.5, 0.5, 0.5, -0.5$, the residual sum of squares is 1, and you can check $X^\top r = (0, 0)$: the residuals sum to zero (orthogonal to the ones column) and are uncorrelated with $x$ (orthogonal to the $x$ column). Those two facts are the normal equations in words.

::: viz regression points="0,1 1,3 2,4 3,4" | The four points of the hand calculation. The readout shows the least-squares line $\hat y = x + 1.5$ with $R^2 \approx 0.833$ (residual sum of squares 1 out of a total sum of squares 6). The vertical segments are the residuals; their squares are what least squares minimises. Now tap to add a fifth point at about $(8, 1)$, far to the right and low. Notice how much the line changes: the slope falls from 1 to about $-0.14$, so one point reverses the trend of the other four. A point with an extreme $x$ value has high leverage and pulls the line towards itself.
:::

**The projection matrix.** Since $\hat w = (X^\top X)^{-1}X^\top y$, the fitted values are $\hat y = Hy$ with

$$H = X(X^\top X)^{-1}X^\top,$$

the **hat matrix**, the orthogonal projection onto $C(X)$. It is symmetric and idempotent ($H^2 = H$, because projecting twice is the same as projecting once). Its diagonal entries $h_{ii}$ are the **leverages**: how much observation $i$'s own $y$ value pulls on its own fitted value. The trace of $H$ is $p$, the number of parameters. The point you just added at $x = 8$ has high leverage.

**Why software does not compute $(X^\top X)^{-1}$.** The formula is correct but numerically poor. Forming $X^\top X$ squares the condition number (defined in the SVD section): if $X$ has condition number $10^6$, then $X^\top X$ has $10^{12}$, and with double precision (about 16 significant digits) you lose roughly 12 of them. Library routines such as `numpy.linalg.lstsq` and scikit-learn's `LinearRegression` work with $X$ directly through a QR decomposition or the SVD. MIT 18.065 Lecture 9, "Four Ways to Solve Least Squares Problems", compares the normal equations, QR, the SVD (pseudo-inverse) and gradient descent.

**Ridge regression in one line.** Adding a penalty $\lambda\|w\|^2$ gives normal equations $(X^\top X + \lambda I)w = X^\top y$. For $\lambda > 0$ the matrix $X^\top X + \lambda I$ is always invertible (its eigenvalues are those of $X^\top X$ plus $\lambda$, all positive), even when $p > n$. That is the linear-algebra reason ridge regression fixes the non-uniqueness found in the previous section.

Pause and predict: if you add a sixth point exactly on the fitted line $\hat{y} = 1.5 + x$, does the line change? Use the normal equations to justify your answer.

# Orthogonality, projections and QR
Least squares becomes easy when the columns are orthogonal, which is why so much numerical linear algebra is about producing orthogonal columns.

**Projection onto one vector.** The projection of $b$ onto the line through $a$ is

$$\operatorname{proj}_a(b) = \frac{a^\top b}{a^\top a}\,a.$$

Derivation: the projection is $ta$ for some scalar $t$, and the error $b - ta$ must be orthogonal to $a$: $a^\top(b - ta) = 0$, so $t = a^\top b / a^\top a$. For $a = (1, 1, 0)$ and $b = (1, 2, 2)$, $t = 3/2$, the projection is $(1.5, 1.5, 0)$, and the error $(-0.5, 0.5, 2)$ has dot product $-0.5 + 0.5 + 0 = 0$ with $a$, as it must.

**Orthonormal bases.** Vectors $q_1, \dots, q_k$ are orthonormal if $q_i^\top q_j = 0$ for $i \ne j$ and $q_i^\top q_i = 1$. Stacked as the columns of $Q$, this says $Q^\top Q = I$. When $Q$ is square it is an **orthogonal matrix**: $Q^{-1} = Q^\top$, and it represents a rotation or reflection, preserving lengths ($\|Qx\| = \|x\|$) and angles. When the columns are orthonormal, projection onto their span is simple: $\hat{b} = QQ^\top b = \sum_j (q_j^\top b)\,q_j$. Each coordinate is just a dot product; there is no system of equations to solve.

**Gram-Schmidt and QR.** Given independent columns $a_1, \dots, a_p$, Gram-Schmidt builds an orthonormal basis for their span one vector at a time: subtract from $a_k$ its projections onto $q_1, \dots, q_{k-1}$, then divide by the length of what remains. Recording the coefficients gives the factorisation

$$A = QR,$$

with $Q$ having orthonormal columns and $R$ upper triangular. For least squares this is ideal: substituting $X = QR$ into the normal equations gives $R^\top Q^\top Q R w = R^\top Q^\top y$, that is $R^\top R w = R^\top Q^\top y$, and since $R$ is invertible, $Rw = Q^\top y$, which is solved by back substitution. The condition number of $R$ equals that of $X$, not its square. In practice libraries use Householder reflections rather than classical Gram-Schmidt, because they are more stable, but the result is the same factorisation.

**Orthogonal complements.** The set of all vectors orthogonal to a subspace $U$ is its orthogonal complement $U^\perp$. Every vector splits uniquely as $b = \hat b + e$ with $\hat b \in U$ and $e \in U^\perp$. In least squares, $\hat{y}$ is in $C(X)$ and the residual is in $C(X)^\perp = N(X^\top)$, the left null space. The four-subspaces table was preparing for exactly this.

::: viz svg | Least squares as a picture. The plane is the column space $C(X)$, everything the model can produce. The target $y$ sits outside it. The fitted values $\hat y$ are the foot of the perpendicular, and the residual $r = y - \hat y$ meets the plane at a right angle. Notice that any other point $Xw$ in the plane is further from $y$, by Pythagoras.
<svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" font-family="sans-serif" font-size="13">
<polygon points="30,170 250,170 330,110 110,110" stroke-width="1.5" opacity="0.8"/>
<text x="260" y="195" fill="currentColor" stroke="none">column space C(X)</text>
<line x1="80" y1="150" x2="200" y2="140" stroke-width="2"/>
<line x1="80" y1="150" x2="200" y2="30" stroke-width="2"/>
<line x1="200" y1="30" x2="200" y2="140" stroke-width="2" stroke-dasharray="5 4"/>
<line x1="80" y1="150" x2="270" y2="125" stroke-width="1.2" opacity="0.7"/>
<line x1="200" y1="30" x2="270" y2="125" stroke-width="1.2" opacity="0.7" stroke-dasharray="2 3"/>
<polyline points="190,141 190,131 200,130" stroke-width="1"/>
<circle cx="200" cy="30" r="3.5" fill="currentColor"/>
<circle cx="200" cy="140" r="3.5" fill="currentColor"/>
<circle cx="270" cy="125" r="3" fill="currentColor"/>
<text x="207" y="30" fill="currentColor" stroke="none">y</text>
<text x="207" y="153" fill="currentColor" stroke="none">ŷ = Xŵ</text>
<text x="208" y="90" fill="currentColor" stroke="none">r = y − ŷ</text>
<text x="275" y="122" fill="currentColor" stroke="none">Xw</text>
<text x="60" y="150" fill="currentColor" stroke="none">0</text>
</svg>
:::

Pause and predict: if the columns of $X$ are orthonormal, what does the least-squares solution $\hat{w}$ reduce to?

# Eigenvalues, symmetric matrices and the covariance matrix
**Definition.** A non-zero vector $v$ is an eigenvector of a square matrix $A$ with eigenvalue $\lambda$ if $Av = \lambda v$: the map only stretches $v$, without turning it off its own line. Rearranging, $(A - \lambda I)v = 0$ has a non-zero solution, which happens exactly when $A - \lambda I$ is singular:

$$\det(A - \lambda I) = 0,$$

the **characteristic equation**. For a $2 \times 2$ matrix this is $\lambda^2 - (\operatorname{tr}A)\lambda + \det A = 0$, so the eigenvalues sum to the trace and multiply to the determinant. These two checks hold for any size of matrix and catch most arithmetic slips.

**A worked case.** Take the covariance matrix $S = \begin{pmatrix} 5 & 2 \\ 2 & 2\end{pmatrix}$. Trace 7, determinant $10 - 4 = 6$, so $\lambda^2 - 7\lambda + 6 = 0$ and $\lambda = 6$ or $1$. For $\lambda = 6$: $(S - 6I)v = 0$ gives $-v_1 + 2v_2 = 0$, so $v = (2, 1)/\sqrt{5}$. For $\lambda = 1$: $4v_1 + 2v_2 = 0$, so $v = (1, -2)/\sqrt{5}$. The two eigenvectors are orthogonal: $2 - 2 = 0$.

**The spectral theorem.** Every real symmetric matrix $S$ can be written

$$S = Q\Lambda Q^\top = \sum_{j} \lambda_j q_j q_j^\top,$$

with $Q$ orthogonal (orthonormal eigenvectors as columns) and $\Lambda$ diagonal with real eigenvalues. *Proof of the two key facts.* (i) Eigenvalues are real: if $Sv = \lambda v$ with $v$ possibly complex, then $\bar{v}^\top S v = \lambda \bar v^\top v$; taking the complex conjugate and using $S = S^\top$ real gives $\bar v^\top S v = \bar\lambda \bar v^\top v$, and since $\bar v^\top v = \sum |v_j|^2 > 0$, $\lambda = \bar\lambda$. (ii) Eigenvectors for different eigenvalues are orthogonal: if $Su = \lambda u$ and $Sv = \mu v$, then $\lambda u^\top v = (Su)^\top v = u^\top S v = \mu u^\top v$, so $(\lambda - \mu)u^\top v = 0$ and $u^\top v = 0$ when $\lambda \ne \mu$. The full theorem (that there are enough eigenvectors even with repeated eigenvalues) is proved by induction on the size, removing one eigenvector at a time and working in its orthogonal complement; the details are in *Mathematics for Machine Learning*, Section 4.4. $\blacksquare$

**Positive semidefinite matrices.** A symmetric $S$ is positive semidefinite if $v^\top S v \ge 0$ for all $v$, which by the spectral theorem is equivalent to all eigenvalues being $\ge 0$. Every covariance matrix is positive semidefinite, because $v^\top X_c^\top X_c v = \|X_c v\|^2 \ge 0$. With $S = X_c^\top X_c/(n-1)$, the number $v^\top S v$ is exactly the variance of the data projected onto a unit direction $v$: the projected scores are $X_c v$, they have mean zero, and their sample variance is $\|X_c v\|^2/(n-1) = v^\top S v$.

**Why eigenvectors of the covariance are principal components.** We want the unit direction $v$ along which the projected data has the largest variance, that is, maximise $v^\top S v$ subject to $\|v\| = 1$. Write $v = \sum_j c_j q_j$ in the eigenvector basis; then $\|v\|^2 = \sum c_j^2 = 1$ and $v^\top S v = \sum_j \lambda_j c_j^2 \le \lambda_1 \sum c_j^2 = \lambda_1$, with equality when $v = q_1$. So the first principal component is the top eigenvector, and the variance along it is the top eigenvalue. The second component maximises variance among directions orthogonal to the first, giving $q_2$, and so on. The proportion of variance explained by component $j$ is $\lambda_j / \sum_k \lambda_k$, and the denominator is the trace, the total variance. For $S$ above, the first component explains $6/7 \approx 85.7\%$. The stretch problem asks you to prove the maximisation result in a second way, with Lagrange multipliers.

::: viz matrix a=2.5 b=1 c=1 d=1 | This is the covariance matrix $\begin{pmatrix} 5 & 2 \\ 2 & 2\end{pmatrix}$ halved, so that it fits the sliders: its eigenvalues are 3 and 0.5 (half of 6 and 1), and the dashed eigenvector lines point along $(2, 1)$ and $(1, -2)$, the two principal component directions. Keep b equal to c, because a covariance matrix is symmetric, and notice the eigenvector lines always stay at right angles. Drag b and c to 0: the features become uncorrelated and the components swing onto the axes. Then set b = c = 2: the determinant $2.5 - 4$ turns negative, one eigenvalue becomes negative, and the matrix can no longer be a covariance matrix.
:::

**Diagonalisation in general.** A non-symmetric square matrix may still be written $A = PDP^{-1}$ if it has a full set of independent eigenvectors, but $P$ need not be orthogonal, the eigenvalues may be complex, and some matrices (such as the shear $\begin{pmatrix} 1 & 1 \\ 0 & 1\end{pmatrix}$) cannot be diagonalised at all. Powers become easy: $A^k = PD^kP^{-1}$. This is why the long-run behaviour of a Markov chain, or the PageRank of a web graph, is governed by the eigenvector with eigenvalue 1.

Pause and predict: the covariance matrix of three standardised features has eigenvalues 2.4, 0.5 and 0.1. What is its trace, and what fraction of the variance do the first two components explain?

# The singular value decomposition and low-rank approximation
Eigenvectors need a square matrix, and the nice orthogonal version needs a symmetric one. The **singular value decomposition** works for every matrix, of any shape. Strang calls it the climax of linear algebra, and for data it is the single most useful factorisation.

**Statement.** Every $A \in \mathbb{R}^{m \times n}$ of rank $r$ can be written

$$A = U\Sigma V^\top = \sum_{j=1}^{r} \sigma_j u_j v_j^\top,$$

where $U \in \mathbb{R}^{m\times m}$ and $V \in \mathbb{R}^{n\times n}$ are orthogonal, $\Sigma$ is $m \times n$ with the **singular values** $\sigma_1 \ge \sigma_2 \ge \dots \ge \sigma_r > 0$ on its diagonal and zeros elsewhere. The columns $v_j$ are the right singular vectors, the $u_j$ are the left singular vectors, and $Av_j = \sigma_j u_j$.

**Geometric meaning.** Read $Ax = U\Sigma V^\top x$ from right to left: rotate (or reflect) the input with $V^\top$, stretch each axis by a singular value with $\Sigma$, then rotate into the output space with $U$. Every linear map, however complicated it looks, is a rotation, an axis-aligned stretch and another rotation. The unit circle always maps to an ellipse whose semi-axes have lengths $\sigma_1, \sigma_2, \dots$.

**Where it comes from (a constructive proof).** $A^\top A$ is $n\times n$, symmetric and positive semidefinite, so by the spectral theorem it has orthonormal eigenvectors $v_1, \dots, v_n$ with eigenvalues $\lambda_1 \ge \dots \ge \lambda_n \ge 0$, of which $r$ are positive. Define $\sigma_j = \sqrt{\lambda_j}$ and, for $j \le r$, $u_j = Av_j / \sigma_j$. These $u_j$ are orthonormal: $u_i^\top u_j = v_i^\top A^\top A v_j / (\sigma_i \sigma_j) = \lambda_j v_i^\top v_j / (\sigma_i\sigma_j)$, which is 1 when $i = j$ and 0 otherwise. Extend them to an orthonormal basis of $\mathbb{R}^m$. Then $AV = U\Sigma$ column by column, and multiplying on the right by $V^\top$ gives $A = U\Sigma V^\top$. $\blacksquare$ The same argument shows that the $u_j$ are eigenvectors of $AA^\top$ with the same non-zero eigenvalues.

**Connection to PCA.** If $X_c = U\Sigma V^\top$ is the SVD of the centred data matrix, then $X_c^\top X_c = V\Sigma^2 V^\top$, so the right singular vectors are the principal component directions and the covariance eigenvalues are $\sigma_j^2/(n-1)$. The principal component scores are $X_c V = U\Sigma$. This is how PCA is computed in practice, including `sklearn.decomposition.PCA` and scanpy's `sc.pp.pca`, because the SVD of $X_c$ never forms the covariance matrix and so avoids squaring the condition number. For very large matrices, truncated or randomised SVD algorithms compute only the top components.

**Low-rank approximation: the Eckart-Young theorem.** Keep only the first $k$ terms:

$$A_k = \sum_{j=1}^k \sigma_j u_j v_j^\top.$$

The Eckart-Young theorem says that no matrix of rank at most $k$ is closer to $A$, in either the spectral or the Frobenius norm, and the errors are

$$\|A - A_k\|_2 = \sigma_{k+1}, \qquad \|A - A_k\|_F = \sqrt{\sigma_{k+1}^2 + \dots + \sigma_r^2}.$$

The error formulas follow directly from the SVD: $A - A_k = \sum_{j > k}\sigma_j u_j v_j^\top$, whose largest stretch is $\sigma_{k+1}$ and whose squared Frobenius norm is the sum of the remaining $\sigma_j^2$ (because $\|A\|_F^2 = \operatorname{tr}(A^\top A) = \sum \sigma_j^2$, and orthogonal factors do not change it). The optimality part is harder; the idea of the proof for the spectral norm is that any rank-$k$ matrix $B$ has a null space of dimension $n - k$, which must meet the $(k+1)$-dimensional span of $v_1, \dots, v_{k+1}$ in some unit vector $x$, and then $\|(A - B)x\| = \|Ax\| \ge \sigma_{k+1}$. MIT 18.065 devotes a lecture to this theorem.

The practical meaning is large. Compressing an image, denoising a matrix of measurements, building a recommender from a user × item matrix, and choosing how many principal components to keep are all the same question: how fast do the singular values decay? If a $20{,}000 \times 2{,}000$ matrix has its first 50 singular values much larger than the rest, it is "approximately rank 50", and 50 components carry nearly all of its structure.

**The fraction of energy retained.** Since $\|A\|_F^2 = \sum\sigma_j^2$, the fraction of the squared Frobenius norm captured by $A_k$ is $\sum_{j\le k}\sigma_j^2 / \sum_j \sigma_j^2$. For centred data this is exactly the proportion of variance explained by the first $k$ principal components.

::: viz plot x=0:20 y=0:1.05 | Two shapes of singular value decay, with $\sigma_j$ (scaled so that $\sigma_1 = 1$) against $j$. The steep curve has decay rate a, the slow curve decays like $1/j$. Drag a up from 0.3 to 1: the steep matrix becomes nearly low rank, and a handful of components capture it. Notice that a $1/j$ decay never gets small quickly, so no small $k$ is a good approximation; for data like that, keeping "the top 10 components" throws real structure away.
y = exp(-a*(x - 1))
y = 1/x
param a = 0.3 [0.05, 1.5]
:::

**The condition number.** For a square invertible matrix, or a tall matrix with full column rank, the condition number is $\kappa(A) = \sigma_1 / \sigma_{\min}$. It bounds how much relative error in the data can be amplified in the solution of $Ax = b$. A matrix with $\kappa = 10^{10}$ can turn a rounding error in the tenth decimal place into an error in the first. Because $A^\top A$ has singular values $\sigma_j^2$, $\kappa(A^\top A) = \kappa(A)^2$, which is the precise reason the normal equations are avoided in software.

**The pseudo-inverse.** The Moore-Penrose pseudo-inverse is $A^+ = V\Sigma^+U^\top$, where $\Sigma^+$ inverts the non-zero singular values and leaves zeros as zeros. The vector $A^+b$ is the least-squares solution of smallest norm, which settles the non-unique $p > n$ case: among the infinitely many weight vectors that fit equally well, the pseudo-inverse picks the shortest. In NumPy, `np.linalg.pinv` computes it, and `np.linalg.lstsq` returns the same minimum-norm solution.

Pause and predict: a matrix has singular values 10, 5, 1 and 0.1. What is its rank, the spectral-norm error of its best rank-2 approximation, and its condition number?

# Linear algebra in code: NumPy habits that matter
Everything above is one or two lines of NumPy. The habits below separate code that works from code that silently gives the wrong answer or takes an hour.

```python
import numpy as np

rng = np.random.default_rng(0)
n, p = 200, 3
X = rng.normal(size=(n, p))                    # simulated data: 200 observations, 3 features
w_true = np.array([2.0, -1.0, 0.5])
y = X @ w_true + rng.normal(scale=0.3, size=n)

# Least squares, three ways: they agree when X is well conditioned
w_normal = np.linalg.solve(X.T @ X, X.T @ y)   # normal equations: solve, never inv
w_lstsq, *_ = np.linalg.lstsq(X, y, rcond=None)  # SVD-based, what you should use
Q, R = np.linalg.qr(X)                          # QR: R w = Q^T y
w_qr = np.linalg.solve(R, Q.T @ y)
print(np.round(w_lstsq, 3), np.allclose(w_normal, w_lstsq), np.allclose(w_qr, w_lstsq))

# PCA by SVD of the centred matrix
Xc = X - X.mean(axis=0)
U, s, Vt = np.linalg.svd(Xc, full_matrices=False)
var_explained = s**2 / np.sum(s**2)
print(np.round(var_explained, 3))
# The covariance eigenvalues match s**2 / (n - 1)
evals = np.linalg.eigvalsh(np.cov(X, rowvar=False))
print(np.allclose(np.sort(evals)[::-1], s**2 / (n - 1)))
```

The habits:

- **Use `@` for matrix products** and `*` only for element-wise products. `A * B` on two $3 \times 3$ arrays runs without error and gives the wrong thing.
- **Never call `inv` to solve a system.** `np.linalg.solve(A, b)` is faster and more accurate than `np.linalg.inv(A) @ b`; for least squares use `lstsq`.
- **Use `eigh`, not `eig`, for symmetric matrices.** `eigh` exploits symmetry, guarantees real eigenvalues and orthonormal eigenvectors, and returns eigenvalues in **ascending** order, so reverse them for PCA.
- **Use `full_matrices=False`** in `svd` for a tall matrix, or NumPy builds an $n \times n$ matrix $U$ that may not fit in memory.
- **Remember sign ambiguity.** If $v$ is an eigenvector or singular vector, so is $-v$. Two libraries (or two runs) may return opposite signs for the same principal component. Compare components up to sign.
- **Watch `np.cov`'s orientation.** By default it treats rows as variables; pass `rowvar=False` for an observations × features matrix.
- **Prefer `X.T @ (X @ w)` to `(X.T @ X) @ w`** when you only need the product with one vector.

The next block shows why the normal equations lose accuracy. It builds a polynomial design matrix, which is badly conditioned, and compares the two solvers against a known answer.

```python
import numpy as np

x = np.linspace(0, 1, 50)
X = np.vander(x, 12, increasing=True)          # columns 1, x, x^2, ..., x^11
w_true = np.ones(12)
y = X @ w_true                                  # exact data, no noise

print(f"cond(X)     = {np.linalg.cond(X):.1e}")
print(f"cond(X^T X) = {np.linalg.cond(X.T @ X):.1e}")
w_ne = np.linalg.solve(X.T @ X, X.T @ y)
w_ls, *_ = np.linalg.lstsq(X, y, rcond=None)
print(f"normal equations error: {np.max(np.abs(w_ne - w_true)):.1e}")
print(f"lstsq error:            {np.max(np.abs(w_ls - w_true)):.1e}")
```

When we ran it, the condition number of $X$ was about $1.2 \times 10^8$ and that of $X^\top X$ about $1.4 \times 10^{16}$, roughly its square and at the limit of double precision. The largest weight error was about $0.1$ for the normal equations and about $7 \times 10^{-9}$ for `lstsq`: seven orders of magnitude better, even though the data contain no noise at all. (The exact digits depend on the NumPy build, which is itself a lesson: an ill-conditioned problem gives results that depend on details that should not matter.)

**Sparse matrices.** Single-cell count matrices are mostly zeros, so they are stored in compressed sparse row format (`scipy.sparse.csr_matrix`). Centring a sparse matrix makes it dense, which can need hundreds of gigabytes. Libraries therefore compute PCA on sparse data with tricks that apply the centring implicitly inside the matrix-vector products of an iterative SVD solver. The linear algebra is the same; the engineering is about never forming the dense centred matrix.

Pause and predict: you run PCA twice on the same data, once with scikit-learn and once with your own SVD code, and your first component is the negative of scikit-learn's. Is either wrong?

# How this is assessed, and what good looks like
University modules in mathematics for machine learning, and the linear algebra parts of data science exams, test the material in four recurring ways. Each has a method.

**1. Mechanical computation.** "Find the eigenvalues and eigenvectors of...", "Compute the rank of...", "Solve the least-squares problem for...". Method: write the shapes first; use the trace and determinant as checks on eigenvalues; normalise eigenvectors if asked for an orthonormal basis; verify at the end ($Av = \lambda v$, $X^\top r = 0$). Marks are lost far more often for an unchecked arithmetic slip than for not knowing the method.

**2. Derivations.** "Derive the normal equations", "Show that the first principal component maximises projected variance", "Prove that the eigenvectors of a symmetric matrix for distinct eigenvalues are orthogonal". Method: state what is being minimised or maximised, state the constraint, and give every step. The geometric derivation of least squares and the eigenvector-basis argument for PCA are both short and earn full marks if each step is justified.

**3. Interpretation.** "What does a singular value of $10^{-12}$ tell you?", "Why might the PCA of unscaled data be dominated by one feature?", "Explain why the design matrix is rank deficient." Method: translate the algebra into a statement about the data. A tiny singular value means a near-exact linear relationship between columns; an unscaled feature with huge variance dominates the trace and so the top eigenvector.

**4. Code reading and writing.** "What is the shape of `X.T @ X`?", "Why does this code give a different answer from scikit-learn?", "Write NumPy to compute the explained variance ratio." Method: track shapes line by line; look for `*` used instead of `@`, missing centring, `eig` used on a symmetric matrix, and sign or ordering assumptions.

Good answers are short, precise and checked. A three-line verification that $Av = \lambda v$ is worth more than a paragraph of explanation.

Pause and predict: an exam asks you to "compute the proportion of variance explained by the first principal component" and gives you the singular values of the centred data matrix, not the eigenvalues. What do you compute?

# Worked examples
::: example d1 | Shapes and a prediction
A data matrix and a weight vector are

$$X = \begin{pmatrix} 1 & 2 & 0 \\ 0 & 1 & 4 \\ 3 & 0 & 2 \\ 1 & 1 & 1\end{pmatrix}, \qquad w = \begin{pmatrix} 2 \\ -1 \\ 0.5\end{pmatrix}.$$

(a) State the shapes of $Xw$, $X^\top X$ and $XX^\top$. (b) Compute $Xw$ and interpret it. (c) Compute the $(1,3)$ entry of $X^\top X$ and say what it measures.
--- solution
(a) $X$ is $4 \times 3$ and $w$ is $3 \times 1$, so $Xw$ is $4 \times 1$; $X^\top X$ is $3 \times 3$; $XX^\top$ is $4 \times 4$.

(b) Each prediction is a row dotted with $w$:
- row 1: $2 - 2 + 0 = 0$;
- row 2: $0 - 1 + 2 = 1$;
- row 3: $6 - 0 + 1 = 7$;
- row 4: $2 - 1 + 0.5 = 1.5$.

So $Xw = (0, 1, 7, 1.5)^\top$: one linear prediction per observation. Equivalently, by the column reading, $Xw = 2(\text{col }1) - 1(\text{col }2) + 0.5(\text{col }3)$.

(c) Entry $(1,3)$ of $X^\top X$ is column 1 dotted with column 3: $1\cdot0 + 0\cdot4 + 3\cdot2 + 1\cdot1 = 7$. It is the inner product of feature 1 with feature 3 across the four observations (an uncentred, unscaled measure of how they vary together). The full matrix is $\begin{pmatrix} 11 & 3 & 7 \\ 3 & 6 & 5 \\ 7 & 5 & 21\end{pmatrix}$, symmetric as every Gram matrix is.
:::

::: example d2 | A least-squares line, with checks
Fit $y \approx w_0 + w_1 x$ by least squares to the points $(0, 1), (1, 3), (2, 4), (3, 4)$. Verify the normal equations and compute the residual sum of squares and $R^2$.
--- solution
Design matrix $X$ has rows $(1, x_i)$. Then

$$X^\top X = \begin{pmatrix} n & \sum x \\ \sum x & \sum x^2\end{pmatrix} = \begin{pmatrix} 4 & 6 \\ 6 & 14 \end{pmatrix}, \quad X^\top y = \begin{pmatrix}\sum y \\ \sum xy\end{pmatrix} = \begin{pmatrix} 12 \\ 23\end{pmatrix}.$$

Here $\sum xy = 0 + 3 + 8 + 12 = 23$. Determinant of $X^\top X$ is $56 - 36 = 20$, so

$$\hat w = \frac{1}{20}\begin{pmatrix} 14 & -6 \\ -6 & 4\end{pmatrix}\begin{pmatrix}12 \\ 23\end{pmatrix} = \frac{1}{20}\begin{pmatrix} 168 - 138 \\ -72 + 92\end{pmatrix} = \begin{pmatrix} 1.5 \\ 1\end{pmatrix}.$$

(For a $2 \times 2$ hand calculation the inverse is fine; in code use `lstsq`.)

Fitted values $1.5, 2.5, 3.5, 4.5$; residuals $r = (-0.5, 0.5, 0.5, -0.5)$.

Check: $X^\top r = (-0.5 + 0.5 + 0.5 - 0.5,\; 0 + 0.5 + 1 - 1.5) = (0, 0)$. The normal equations hold.

RSS $= 4 \times 0.25 = 1$. The mean of $y$ is 3, so TSS $= 4 + 0 + 1 + 1 = 6$, and $R^2 = 1 - 1/6 = 5/6 \approx 0.833$.
:::

::: example d2 | Principal components of a covariance matrix
The sample covariance matrix of two centred features is $S = \begin{pmatrix} 5 & 2 \\ 2 & 2\end{pmatrix}$. Find the principal component directions, the variance along each, and the proportion of variance explained by the first. Verify your eigenvectors.
--- solution
Characteristic equation: $\lambda^2 - 7\lambda + 6 = 0$, so $(\lambda - 6)(\lambda - 1) = 0$ and $\lambda_1 = 6$, $\lambda_2 = 1$. Checks: $6 + 1 = 7 = \operatorname{tr}S$ and $6 \times 1 = 6 = \det S$.

$\lambda_1 = 6$: $S - 6I = \begin{pmatrix} -1 & 2 \\ 2 & -4\end{pmatrix}$, giving $v_1 = 2v_2$, so $q_1 = \frac{1}{\sqrt5}(2, 1)$. Verify: $S(2, 1)^\top = (10 + 2, 4 + 2) = (12, 6) = 6(2, 1)$.

$\lambda_2 = 1$: $S - I = \begin{pmatrix} 4 & 2 \\ 2 & 1\end{pmatrix}$, giving $v_2 = -2v_1$, so $q_2 = \frac{1}{\sqrt5}(1, -2)$. Verify: $S(1, -2)^\top = (5 - 4, 2 - 4) = (1, -2)$.

The directions are orthogonal ($2 - 2 = 0$), as the spectral theorem guarantees. The variance along PC1 is 6 and along PC2 is 1. The proportion explained by PC1 is $6/7 \approx 0.857$, so about 85.7%. PC1 weights feature 1 twice as heavily as feature 2, which reflects feature 1's larger variance (5 against 2) and their positive covariance.
:::

::: example d3 | An SVD by hand and the best rank-one approximation
Let $A = \begin{pmatrix} 3 & 0 \\ 4 & 5\end{pmatrix}$. (a) Find the singular values and singular vectors. (b) Find the best rank-one approximation $A_1$. (c) Compute $\|A - A_1\|_F$ and $\|A - A_1\|_2$ and check them against the Eckart-Young formulas. (d) Find the condition number of $A$.
--- solution
(a) $A^\top A = \begin{pmatrix} 3 & 4 \\ 0 & 5\end{pmatrix}\begin{pmatrix} 3 & 0 \\ 4 & 5\end{pmatrix} = \begin{pmatrix} 25 & 20 \\ 20 & 25\end{pmatrix}$. Its eigenvalues satisfy $\lambda^2 - 50\lambda + 225 = 0$, so $\lambda = 45$ or $5$ (check: sum 50, product $625 - 400 = 225$). Hence $\sigma_1 = \sqrt{45} = 3\sqrt5 \approx 6.708$ and $\sigma_2 = \sqrt5 \approx 2.236$.

Eigenvectors of $A^\top A$: $v_1 = \frac{1}{\sqrt2}(1, 1)$ for 45 and $v_2 = \frac{1}{\sqrt2}(1, -1)$ for 5.

Left singular vectors: $u_1 = Av_1/\sigma_1 = \frac{1}{\sqrt2}(3, 9)/(3\sqrt5) = \frac{1}{\sqrt{10}}(1, 3)$, and $u_2 = Av_2/\sigma_2 = \frac{1}{\sqrt2}(3, -1)/\sqrt5 = \frac{1}{\sqrt{10}}(3, -1)$. These are orthonormal ($3 - 3 = 0$, and each has length 1).

Check: $\det A = 15$ and $\sigma_1\sigma_2 = \sqrt{225} = 15$. Correct, since $|\det A|$ equals the product of the singular values.

(b) $A_1 = \sigma_1 u_1 v_1^\top = 3\sqrt5 \cdot \frac{1}{\sqrt{10}}\cdot\frac{1}{\sqrt2}\begin{pmatrix} 1 \\ 3\end{pmatrix}(1, 1) = \frac{3\sqrt5}{\sqrt{20}}\begin{pmatrix} 1 & 1 \\ 3 & 3\end{pmatrix} = \frac32\begin{pmatrix} 1 & 1 \\ 3 & 3\end{pmatrix} = \begin{pmatrix} 1.5 & 1.5 \\ 4.5 & 4.5\end{pmatrix}.$

(c) $A - A_1 = \begin{pmatrix} 1.5 & -1.5 \\ -0.5 & 0.5\end{pmatrix}$. Its Frobenius norm is $\sqrt{2.25 + 2.25 + 0.25 + 0.25} = \sqrt5$. This matrix equals $\sigma_2 u_2 v_2^\top$, a rank-one matrix with single non-zero singular value $\sqrt5$, so its spectral norm is also $\sqrt5$. Eckart-Young predicts $\|A - A_1\|_2 = \sigma_2 = \sqrt5$ and $\|A - A_1\|_F = \sqrt{\sigma_2^2} = \sqrt5$. Both agree. The fraction of $\|A\|_F^2 = 50$ captured by $A_1$ is $45/50 = 90\%$.

(d) $\kappa(A) = \sigma_1/\sigma_2 = 3\sqrt5/\sqrt5 = 3$. A well-conditioned matrix.
:::

::: stretch | The first principal component, by Lagrange multipliers, and how much the rest can hold
Let $S$ be a $p \times p$ symmetric positive semidefinite matrix with eigenvalues $\lambda_1 \ge \lambda_2 \ge \dots \ge \lambda_p \ge 0$.

(a) Using a Lagrange multiplier, show that every stationary point of $f(v) = v^\top S v$ on the unit sphere $v^\top v = 1$ is an eigenvector of $S$, and that the value of $f$ there is the eigenvalue. Deduce that the maximum is $\lambda_1$.

(b) Show that for any $p \times k$ matrix $W$ with orthonormal columns, $\operatorname{tr}(W^\top S W) \le \lambda_1 + \dots + \lambda_k$. (Hint: write $W$'s columns in the eigenbasis of $S$ and look at the weights each eigenvalue receives.) Interpret this for PCA.
--- solution
(a) The Lagrangian is $\mathcal{L}(v, \mu) = v^\top S v - \mu(v^\top v - 1)$. Its gradient in $v$ is $2Sv - 2\mu v$ (using symmetry of $S$: the gradient of $v^\top S v$ is $(S + S^\top)v = 2Sv$). Setting it to zero gives $Sv = \mu v$: every stationary point is an eigenvector with eigenvalue $\mu$. At such a point $f(v) = v^\top S v = \mu v^\top v = \mu$. The unit sphere is closed and bounded and $f$ is continuous, so a maximum exists and is attained at a stationary point; the largest value available is $\lambda_1$, attained at the top eigenvector. This matches the eigenbasis argument in the teaching.

(b) Let $S = Q\Lambda Q^\top$ and $B = Q^\top W$, a $p \times k$ matrix that also has orthonormal columns (because $B^\top B = W^\top QQ^\top W = I$). Then
$$\operatorname{tr}(W^\top S W) = \operatorname{tr}(B^\top \Lambda B) = \sum_{i=1}^p \lambda_i \,c_i, \quad c_i = \sum_{j=1}^k B_{ij}^2.$$
Each $c_i$ is the squared length of row $i$ of $B$. Two facts bound the weights: $\sum_i c_i = \|B\|_F^2 = k$, and each $c_i \le 1$, because row $i$ of $B$ is the projection of the unit vector $e_i$ onto the column space of $B$ (it is $B^\top e_i$, and $\|B^\top e_i\|^2 = e_i^\top BB^\top e_i \le 1$ since $BB^\top$ is a projection). Maximising $\sum \lambda_i c_i$ with weights between 0 and 1 summing to $k$ puts weight 1 on the $k$ largest eigenvalues, giving $\lambda_1 + \dots + \lambda_k$. Equality holds for $W = (q_1, \dots, q_k)$.

Interpretation: $\operatorname{tr}(W^\top S W)$ is the total variance of the data projected onto the $k$-dimensional subspace spanned by $W$'s columns. No $k$-dimensional subspace holds more variance than the top $k$ principal components, so PCA is the best linear dimensionality reduction for retained variance. This is Ky Fan's theorem, and it is the variance form of Eckart-Young.
:::

# Common mistakes
- **Confusing rows and columns.** Using a genes × cells matrix where code expects cells × genes. Check `shape` and ask what a row is.
- **Forgetting to centre before PCA.** Without centring, the first "component" points roughly at the mean of the data, not along the direction of greatest spread.
- **Using `*` instead of `@`.** Element-wise multiplication of two square arrays runs silently and is wrong.
- **Inverting matrices to solve equations.** `inv(X.T @ X) @ X.T @ y` squares the condition number and is slower. Use `lstsq`, or `solve` at the very least.
- **Assuming $AB = BA$.** Matrix multiplication is not commutative; also $(AB)^\top = B^\top A^\top$, not $A^\top B^\top$.
- **Reading `eigh` output in the wrong order.** It returns eigenvalues in ascending order; the first principal component is the last column.
- **Treating sign flips as errors.** An eigenvector or singular vector is defined only up to sign.
- **Confusing singular values with eigenvalues of the covariance.** For centred data, the covariance eigenvalues are $\sigma_j^2/(n-1)$; explained variance uses $\sigma_j^2$, not $\sigma_j$.
- **Trusting a fit when $p \ge n$.** The least-squares solution is not unique and a perfect training fit means nothing; regularise or reduce dimension.
- **Including a full set of one-hot columns and an intercept.** The design matrix is rank deficient (the dummy variable trap); drop one category.

# Exam technique
- **Write shapes in the margin** for every product before computing it. It prevents impossible products and catches transposes.
- **Check eigenvalues with trace and determinant**, and check eigenvectors by multiplying back. Both take seconds.
- **For least squares, verify $X^\top r = 0$.** If the residuals do not sum to zero (with an intercept) the arithmetic is wrong.
- **State theorems before using them.** "By the spectral theorem, since $S$ is symmetric..." earns the method mark even if a later step slips.
- **In derivations, give the constraint.** Maximising $v^\top S v$ without $\|v\| = 1$ is unbounded; examiners look for the constraint.
- **Translate the answer into data language** in one sentence at the end: "the first component explains 85.7% of the variance, so the data are nearly one-dimensional."
- **For code questions, trace one small example by hand**, such as a $2 \times 2$ case, rather than reasoning abstractly.

# Board notes
This is a university topic rather than an A-level one, so there are no exam boards in the school sense. A-level Further Mathematics (AQA 7367, Edexcel 9FM0, OCR H245) covers $2 \times 2$ and $3 \times 3$ matrices, determinants, inverses, linear transformations and (in some options) eigenvalues, which is the starting point of this lesson. University data science and machine learning modules go further in three directions: they work with tall rectangular matrices rather than square ones, they treat least squares, eigendecompositions of symmetric matrices and the SVD as core, and they expect you to implement everything in code. Conventions differ between sources: *Mathematics for Machine Learning* sometimes divides covariance by $N$ rather than $N - 1$, statistics texts usually use $n - 1$, and some genomics texts store data as features × samples. State your convention when it affects a number.

# Connections
- **Calculus and gradients** (next lesson in this unit): the gradient of $\|y - Xw\|^2$ is $2X^\top(Xw - y)$, giving the normal equations a third time and leading to gradient descent.
- **Optimisation and gradient descent**: the condition number of $X^\top X$ controls how fast gradient descent converges on least squares.
- **Matrix calculus**: derivatives of expressions like $w^\top A w$ and $\operatorname{tr}(W^\top S W)$ used in the stretch problem.
- **Single-cell dimensionality reduction** (genomics unit): PCA on log-normalised counts is the SVD of the centred cells × genes matrix, and the elbow plot is a plot of singular value decay.
- **Single-cell clustering**: the nearest-neighbour graph is built from Euclidean distances in PCA space, so everything about norms and scaling in this lesson affects which cells become neighbours.
- **Unsupervised learning**: PCA, matrix factorisation and spectral clustering are all eigenvalue or SVD problems.

# Summary
- A data set is an $n \times p$ matrix with observations as rows. Check shapes first; $X^\top X$ is $p \times p$, $XX^\top$ is $n \times n$.
- A product can be read as dot products, combinations of columns, combinations of rows, or a sum of rank-one outer products. $Xw$ is a combination of the feature columns, so its possible values form the column space.
- Inner products give lengths, distances and angles. Cosine similarity ignores length; correlation is the cosine between centred columns.
- Rank is the number of independent columns. $Ax = b$ is solvable when $b \in C(A)$, and the solution is unique when $N(A) = \{0\}$. With $p > n$ there are infinitely many least-squares solutions.
- Least squares projects $y$ onto the column space; the residual is orthogonal to every column, giving $X^\top X\hat w = X^\top y$. Software solves it with QR or the SVD because $\kappa(X^\top X) = \kappa(X)^2$.
- Symmetric matrices have real eigenvalues and orthonormal eigenvectors (spectral theorem). The top eigenvectors of the covariance matrix are the principal components, and eigenvalue over trace is the proportion of variance explained.
- Every matrix has an SVD $A = U\Sigma V^\top$. Truncating it gives the best rank-$k$ approximation, with errors $\sigma_{k+1}$ (spectral) and $\sqrt{\sum_{j>k}\sigma_j^2}$ (Frobenius).
- In NumPy: `@`, `solve`, `lstsq`, `eigh` (ascending), `svd(full_matrices=False)`, and compare vectors up to sign.

# Sources
- Deisenroth, Faisal and Ong, *Mathematics for Machine Learning* (Cambridge University Press, 2020; free PDF at mml-book.com): Chapter 2 (Linear Algebra, especially 2.4 to 2.7 on vector spaces, independence, basis, rank and linear mappings), Chapter 3 (Analytic Geometry: 3.1 to 3.4 on norms, inner products and angles, 3.8 on orthogonal projections), Chapter 4 (Matrix Decompositions: 4.1 determinant and trace, 4.2 eigenvalues, 4.4 eigendecomposition, 4.5 SVD, 4.6 matrix approximation), and Chapter 10 (PCA) for the link to principal components.
- Gilbert Strang, MIT 18.065 *Matrix Methods in Data Analysis, Signal Processing, and Machine Learning* (Spring 2018, MIT OpenCourseWare): the opening lectures on the column space and multiplying matrices, the lectures on the SVD and the Eckart-Young theorem, and Lecture 9, "Four Ways to Solve Least Squares Problems".
- Gilbert Strang, MIT 18.06SC *Linear Algebra*: the four fundamental subspaces and projections.
- Grant Sanderson, *Essence of Linear Algebra* (3Blue1Brown): the geometric view of linear maps, determinants and eigenvectors.
- NumPy documentation for `numpy.linalg` (`solve`, `lstsq`, `qr`, `eigh`, `svd`, `cond`). Every code block in this lesson was run with NumPy 2 on simulated data, and every number in the examples and captions was checked by computation.

# Retrieval
Q: What are the shapes of $X^\top X$ and $XX^\top$ for an $n \times p$ data matrix?
A: $X^\top X$ is $p \times p$ (inner products of features); $XX^\top$ is $n \times n$ (inner products of observations).

Q: State the column reading of $Ax$.
A: $Ax$ is a linear combination of the columns of $A$ with the entries of $x$ as weights, so all $Ax$ form the column space.

Q: Define cosine similarity and say what it ignores.
A: $x^\top y / (\|x\|\|y\|)$; it ignores the lengths of the vectors and measures only direction.

Q: State the rank-nullity theorem.
A: For an $m \times n$ matrix, rank + dimension of the null space $= n$, the number of columns.

Q: What are the normal equations, and what geometric fact do they express?
A: $X^\top X\hat w = X^\top y$; the residual $y - X\hat w$ is orthogonal to every column of $X$.

Q: Why do libraries not solve least squares by inverting $X^\top X$?
A: Forming $X^\top X$ squares the condition number, losing about twice as many digits; QR or the SVD works with $X$ directly.

Q: State the spectral theorem.
A: A real symmetric matrix is $Q\Lambda Q^\top$ with $Q$ orthogonal (orthonormal eigenvectors) and $\Lambda$ real diagonal.

Q: How do you get PCA from the SVD of the centred data matrix $X_c = U\Sigma V^\top$?
A: Directions are the columns of $V$, scores are $U\Sigma$, and covariance eigenvalues are $\sigma_j^2/(n-1)$.

Q: What does the Eckart-Young theorem say about $\|A - A_k\|_2$ and $\|A - A_k\|_F$?
A: The truncated SVD is the best rank-$k$ approximation, with errors $\sigma_{k+1}$ and $\sqrt{\sigma_{k+1}^2 + \dots + \sigma_r^2}$.

Q: Define the condition number of a full-rank matrix.
A: $\kappa = \sigma_{\max}/\sigma_{\min}$; it bounds how much relative error in the data is amplified in the solution.

Q: In what order does `np.linalg.eigh` return eigenvalues?
A: Ascending, so the top principal component is the last column of the eigenvector matrix.

# Questions
::: q mcq d1 id=lad-01 sec=1
Which statement best explains why PCA is described as "an eigenvalue problem"?
- [ ] PCA requires the data matrix to be square
- [x] The principal component directions are eigenvectors of the covariance matrix
- [ ] PCA finds the eigenvalues of each individual observation
- [ ] PCA inverts the data matrix
- [ ] PCA only works on symmetric data matrices
--- explanation
The directions of maximal variance are the eigenvectors of the (symmetric) covariance matrix $S$. The data matrix itself is usually rectangular, so it has no eigenvalues; observations are vectors, not matrices; and PCA never inverts anything.
:::

::: q mcq d1 id=lad-02 sec=2
A matrix $X$ has shape $500 \times 40$ with observations as rows, and $w$ has shape $40 \times 1$. Which product does **not** exist?
- [ ] $Xw$
- [ ] $X^\top X$
- [ ] $XX^\top$
- [x] $wX$
- [ ] $X^\top (Xw)$
--- explanation
$wX$ would be $(40 \times 1)(500 \times 40)$: the inner dimensions 1 and 500 do not match. $Xw$ is $500 \times 1$, $X^\top X$ is $40 \times 40$, $XX^\top$ is $500 \times 500$, and $X^\top(Xw)$ is $40 \times 1$.
:::

::: q numeric d1 id=lad-03 sec=2 answer=7 tol=0
Using the data matrix of worked example 1, $X$ with rows $(1,2,0), (0,1,4), (3,0,2), (1,1,1)$ and $w = (2, -1, 0.5)$, what is the third entry of $Xw$?
--- explanation
Row 3 is $(3, 0, 2)$: $3 \times 2 + 0 \times (-1) + 2 \times 0.5 = 6 + 1 = 7$.
:::

::: q mcq d2 id=lad-04 sec=3
Which reading of the product makes it obvious that $X_c^\top X_c = \sum_i (x_i - \bar x)(x_i - \bar x)^\top$?
- [ ] Entry by entry: dot products of rows with columns
- [ ] The column picture: combinations of columns of $X_c^\top$
- [ ] The row picture: combinations of rows of $X_c$
- [x] Outer products: columns of $X_c^\top$ times rows of $X_c$, summed
- [ ] None: the identity requires the spectral theorem
--- explanation
Column $i$ of $X_c^\top$ is $x_i - \bar x$ and row $i$ of $X_c$ is $(x_i - \bar x)^\top$, so the outer-product reading gives the sum directly. The other readings compute the same matrix but do not display this structure, and no eigenvalue theory is needed.
:::

::: q numeric d2 id=lad-05 sec=3 answer=50 tol=0
In how many times fewer multiplications (approximately) does $X^\top(Xw)$ compute than $(X^\top X)w$, when $X$ is $10{,}000 \times 100$ and $w$ is $100 \times 1$? Use $mkn$ multiplications for an $(m\times k)(k\times n)$ product and give the ratio to the nearest whole number.
--- explanation
$(X^\top X)w$: $100 \times 10{,}000 \times 100 = 10^8$, plus $100 \times 100 = 10^4$, total $100{,}010{,}000$. $X^\top(Xw)$: $10{,}000 \times 100 = 10^6$, plus $100 \times 10{,}000 = 10^6$, total $2{,}000{,}000$. The ratio is $50.005$, so about 50.
:::

::: q numeric d2 id=lad-06 sec=4 answer=0.983 tol=0.002
Compute the cosine similarity of $x = (3, 0, 1, 2)$ and $y = (6, 1, 2, 3)$, to three decimal places.
--- explanation
$x^\top y = 18 + 0 + 2 + 6 = 26$; $\|x\| = \sqrt{14}$, $\|y\| = \sqrt{50}$; $26/\sqrt{700} \approx 0.983$.
:::

::: q mcq d2 id=lad-07 sec=4
After every vector in a data set has been rescaled to unit length, how do nearest neighbours by Euclidean distance compare with nearest neighbours by cosine similarity?
- [x] They are identical, because $\|x - y\|^2 = 2 - 2\cos\theta$ for unit vectors
- [ ] They are reversed: the closest by distance is the least similar by cosine
- [ ] They agree only if the data are centred
- [ ] They are unrelated
- [ ] They agree only in two dimensions
--- explanation
For unit vectors, squared distance is a decreasing function of cosine similarity, so the ranking is the same. It is not reversed (larger cosine means smaller distance), centring is not needed for the identity, and it holds in any dimension.
:::

::: q mcq d2 id=lad-08 sec=5
A design matrix has an intercept column of ones and one-hot columns for all three categories of a variable. What is the consequence?
- [ ] The matrix has full column rank, so least squares is unique
- [x] The columns are linearly dependent, so the null space is non-trivial and the coefficients are not unique
- [ ] The residuals cannot be orthogonal to the columns
- [ ] The design matrix becomes square
- [ ] The fitted values are not unique
--- explanation
The three one-hot columns sum to the intercept column, so (ones) $-$ (red) $-$ (green) $-$ (blue) $= 0$: a non-zero vector in the null space. Infinitely many coefficient vectors give the same fitted values; the fitted values (the projection of $y$) are still unique, which is why the last option is wrong. This is the dummy variable trap.
:::

::: q numeric d2 id=lad-09 sec=5 answer=150 tol=0
A design matrix has 50 rows and 200 columns and has rank 50. What is the dimension of its null space?
--- explanation
Rank-nullity: $200 - 50 = 150$. There is a 150-dimensional family of weight vectors that leave the predictions unchanged.
:::

::: q numeric d2 id=lad-10 sec=6 answer=1.6 tol=0.001
Fit $y \approx w_0 + w_1x$ by least squares to the points $(0, 2), (1, 2), (2, 4), (3, 5)$. What is the intercept $w_0$?
--- explanation
$X^\top X = \begin{pmatrix}4 & 6\\6 & 14\end{pmatrix}$, $X^\top y = (13, 25)$. From $4w_0 + 6w_1 = 13$ and $6w_0 + 14w_1 = 25$: multiplying the first by 1.5 gives $6w_0 + 9w_1 = 19.5$; subtracting, $5w_1 = 5.5$, so $w_1 = 1.1$ and $w_0 = (13 - 6.6)/4 = 6.4/4 = 1.6$. Check: the fitted line passes through $(\bar x, \bar y) = (1.5, 3.25)$, since $1.6 + 1.1 \times 1.5 = 3.25$.
:::

::: q mcq d2 id=lad-11 sec=6
In ordinary least squares with an intercept, which of these is guaranteed by the normal equations?
- [ ] Every residual is zero
- [x] The residuals sum to zero
- [ ] The residuals are all positive
- [ ] The residuals are proportional to $y$
- [ ] The fitted values sum to zero
--- explanation
The normal equations say $X^\top r = 0$. The row of $X^\top$ from the ones column gives $\sum r_i = 0$. Residuals are not zero unless $y$ is in the column space, they have mixed signs, and it is the fitted values whose sum equals $\sum y_i$, not zero.
:::

::: q numeric d2 id=lad-12 sec=7 answer=1.5 tol=0.001
Project $b = (1, 2, 2)$ onto the line through $a = (1, 1, 0)$. What is the first coordinate of the projection?
--- explanation
$t = a^\top b / a^\top a = 3/2$, so the projection is $1.5\,(1, 1, 0) = (1.5, 1.5, 0)$. The error $(-0.5, 0.5, 2)$ is orthogonal to $a$.
:::

::: q mcq d2 id=lad-13 sec=7
If $X = QR$ with $Q$ having orthonormal columns and $R$ upper triangular and invertible, the least-squares weights satisfy which equation?
- [ ] $Q w = R^\top y$
- [x] $R w = Q^\top y$
- [ ] $R^\top R w = y$
- [ ] $w = Q R y$
- [ ] $Q^\top Q w = R y$
--- explanation
Substituting into $X^\top X w = X^\top y$ gives $R^\top Q^\top Q R w = R^\top Q^\top y$, that is $R^\top R w = R^\top Q^\top y$, and cancelling the invertible $R^\top$ gives $Rw = Q^\top y$, solved by back substitution. The option $R^\top R w = y$ has the wrong right-hand side (and the wrong shape).
:::

::: q numeric d2 id=lad-14 sec=8 answer=0.967 tol=0.002
The covariance matrix of three standardised features has eigenvalues 2.4, 0.5 and 0.1. What proportion of the variance do the first two principal components explain? Give a decimal to three places.
--- explanation
Total variance is the trace, $2.4 + 0.5 + 0.1 = 3$ (which is 3 because each standardised feature has variance 1). $(2.4 + 0.5)/3 = 2.9/3 \approx 0.967$.
:::

::: q mcq d3 id=lad-15 sec=8
Which property of a real symmetric matrix is **not** guaranteed?
- [ ] All its eigenvalues are real
- [ ] Eigenvectors for different eigenvalues are orthogonal
- [ ] It can be written $Q\Lambda Q^\top$ with $Q$ orthogonal
- [x] All its eigenvalues are positive
- [ ] Its eigenvalues sum to its trace
--- explanation
Positivity needs positive definiteness. $\begin{pmatrix}0 & 1\\1 & 0\end{pmatrix}$ is symmetric with eigenvalues $1$ and $-1$. The other four properties hold for every real symmetric matrix (the trace property holds for every square matrix).
:::

::: q numeric d2 id=lad-16 sec=9 answer=0.1 tol=0
A matrix has singular values 10, 5, 1 and 0.1. What is the spectral-norm error $\|A - A_3\|_2$ of its best rank-3 approximation?
--- explanation
By Eckart-Young, $\|A - A_k\|_2 = \sigma_{k+1}$, so $\sigma_4 = 0.1$.
:::

::: q numeric d2 id=lad-17 sec=9 answer=100 tol=0
For the same matrix (singular values 10, 5, 1, 0.1), what is the condition number?
--- explanation
$\kappa = \sigma_{\max}/\sigma_{\min} = 10/0.1 = 100$. The condition number of $A^\top A$ would be $10^4$.
:::

::: q mcq d2 id=lad-18 sec=10
Which line correctly computes the proportion of variance explained by each principal component from `U, s, Vt = np.linalg.svd(Xc, full_matrices=False)`, where `Xc` is the centred data?
- [ ] `s / s.sum()`
- [x] `s**2 / (s**2).sum()`
- [ ] `np.sqrt(s) / np.sqrt(s).sum()`
- [ ] `Vt[0] / Vt[0].sum()`
- [ ] `s / len(s)`
--- explanation
Variance along component $j$ is proportional to $\sigma_j^2$, so the ratio uses squared singular values. `s / s.sum()` is the common mistake; the square root is meaningless here, `Vt[0]` holds the loadings of PC1, not variances, and `s / len(s)` is not a proportion.
:::

::: q mcq d2 id=lad-19 sec=10
You compute PCA with your own SVD code and get a first component that is the negative of scikit-learn's. What is the correct conclusion?
- [ ] Your code has a bug
- [ ] scikit-learn has a bug
- [x] Both are correct: singular vectors are defined only up to sign
- [ ] The data were not centred
- [ ] You should use `eig` instead of `svd`
--- explanation
If $(u, v)$ is a pair of singular vectors, so is $(-u, -v)$. Compare components up to sign. A sign flip says nothing about centring, and switching to `eig` would not remove the ambiguity.
:::

::: q mcq d2 id=lad-20 sec=11
An exam gives the singular values 6, 3 and 1 of a centred data matrix and asks for the proportion of variance explained by the first principal component. What is it?
- [ ] $6/10 = 0.6$
- [x] $36/46 \approx 0.783$
- [ ] $6/46 \approx 0.130$
- [ ] $\sqrt{6}/(\sqrt6 + \sqrt3 + 1)$
- [ ] It cannot be found without $n$
--- explanation
Variances are proportional to $\sigma^2$: $36, 9, 1$, total 46, so $36/46 \approx 0.783$. Using $\sigma$ directly gives 0.6, the classic slip. The factor $1/(n-1)$ cancels in the ratio, so $n$ is not needed.
:::

::: q written d2 id=lad-21 sec=6 marks=4
Derive the normal equations for minimising $\|y - Xw\|^2$ by a geometric argument, and prove that the solution minimises the error. Assume $X$ has full column rank.
--- markscheme
- B1 States that $Xw$ ranges over the column space $C(X)$ and the minimiser is the point of $C(X)$ closest to $y$.
- M1 States the orthogonality condition: the residual $y - X\hat w$ is orthogonal to every column of $X$.
- A1 Writes this as $X^\top(y - X\hat w) = 0$, hence $X^\top X\hat w = X^\top y$.
- B1 Proves minimality: for any $w$, $\|y - Xw\|^2 = \|y - X\hat w\|^2 + \|X(\hat w - w)\|^2$ by Pythagoras, with equality only if $w = \hat w$ (full column rank).
--- model
As $w$ varies, $Xw$ covers the column space $C(X)$, so we want the point of $C(X)$ nearest $y$. At the optimum $\hat w$, the residual $r = y - X\hat w$ is orthogonal to $C(X)$, that is, to every column: $X^\top r = 0$, giving $X^\top X\hat w = X^\top y$. For any $w$, $y - Xw = r + X(\hat w - w)$, where $X(\hat w - w) \in C(X)$ is orthogonal to $r$. By Pythagoras $\|y - Xw\|^2 = \|r\|^2 + \|X(\hat w - w)\|^2 \ge \|r\|^2$. Equality needs $X(\hat w - w) = 0$, and full column rank gives $\hat w - w = 0$. So $\hat w$ is the unique minimiser.
--- explanation
The geometric derivation needs no calculus. The calculus route (set $\nabla L = 2X^\top Xw - 2X^\top y = 0$) earns the A1 but needs a positive definite Hessian for the minimality mark.
:::

::: q written d3 id=lad-22 sec=9 marks=5
Let $A = \begin{pmatrix} 3 & 0 \\ 0 & 1 \\ 0 & 0\end{pmatrix}$. (a) Write down its SVD. (b) Give its best rank-one approximation and the Frobenius error. (c) Explain why the least-squares problem $Ax \approx b$ for $b = (3, 2, 5)$ has a unique solution, find it, and state the residual.
--- markscheme
- B1 Singular values 3 and 1, with $V = I_2$ and $U = I_3$ (columns $e_1, e_2, e_3$), $\Sigma = \begin{pmatrix}3 & 0\\0 & 1\\0 & 0\end{pmatrix}$.
- B1 $A_1 = \begin{pmatrix}3 & 0\\0 & 0\\0 & 0\end{pmatrix}$.
- B1 Frobenius error $= \sigma_2 = 1$.
- M1 Full column rank (rank 2 = number of columns) so the solution is unique; normal equations $A^\top A x = A^\top b$ with $A^\top A = \operatorname{diag}(9, 1)$ and $A^\top b = (9, 2)$.
- A1 $x = (1, 2)$; residual $b - Ax = (0, 0, 5)$, orthogonal to both columns.
--- model
(a) $A$ already has orthogonal columns of lengths 3 and 1 along $e_1, e_2$, so $A = U\Sigma V^\top$ with $U = I_3$, $\Sigma = \begin{pmatrix}3 & 0\\0 & 1\\0&0\end{pmatrix}$, $V = I_2$; singular values 3 and 1. (b) $A_1 = 3e_1e_1^\top$, the matrix with 3 in the top-left and zeros elsewhere; $\|A - A_1\|_F = \sigma_2 = 1$. (c) The rank is 2, equal to the number of columns, so the null space is $\{0\}$ and the least-squares solution is unique. $A^\top A = \operatorname{diag}(9, 1)$, $A^\top b = (9, 2)$, so $x = (1, 2)$. Then $Ax = (3, 2, 0)$ and the residual is $(0, 0, 5)$, which is orthogonal to both columns of $A$.
--- explanation
When the columns are orthogonal, the SVD and least squares can be read off directly: this is why orthogonalisation (QR, SVD) makes problems easy.
:::

::: q written d3 id=lad-23 sec=8 marks=5
A data set has two features measured on very different scales: feature 1 has variance 100 and feature 2 has variance 1, and their correlation is 0.5. (a) Write down the covariance matrix and the correlation matrix. (b) Find the proportion of variance explained by the first principal component in each case. (c) Explain which analysis you would report and why.
--- markscheme
- B1 Covariance $\begin{pmatrix}100 & 5\\5 & 1\end{pmatrix}$ (covariance $= 0.5 \times 10 \times 1 = 5$); correlation $\begin{pmatrix}1 & 0.5\\0.5 & 1\end{pmatrix}$.
- M1 Uses trace and determinant (or the quadratic formula) to find eigenvalues of each.
- A1 Covariance: $\lambda = (101 \pm \sqrt{101^2 - 4\times75})/2$, giving about 100.25 and 0.75, so PC1 explains about 99.3%.
- A1 Correlation: eigenvalues 1.5 and 0.5, so PC1 explains 75%.
- B1 Explains that unscaled PCA is dominated by the high-variance feature purely because of its units, so standardising (correlation PCA) is appropriate unless the units are comparable and the variances meaningful.
--- model
(a) $\operatorname{cov} = 0.5\sqrt{100}\sqrt{1} = 5$, so $S = \begin{pmatrix}100 & 5\\5 & 1\end{pmatrix}$ and $R = \begin{pmatrix}1 & 0.5\\0.5 & 1\end{pmatrix}$. (b) For $S$: trace 101, determinant $100 - 25 = 75$, so $\lambda = \frac{101 \pm\sqrt{10201 - 300}}{2} = \frac{101 \pm 99.504}{2}$, about 100.252 and 0.748. PC1 explains $100.252/101 \approx 99.3\%$. For $R$: eigenvalues $1 \pm 0.5$, that is 1.5 and 0.5, so PC1 explains 75%. (c) The covariance PCA is almost entirely feature 1, because its numbers are larger, which says more about units than structure. Unless both features share meaningful units, report the correlation PCA, where both contribute and the 0.5 correlation shows up as a genuine 75% / 25% split.
--- explanation
The choice to standardise changes the answer from "one-dimensional data" to "moderately correlated data". It is a modelling choice and must be stated.
:::

::: q mcq d1 id=lad-24 sec=5 kind=detail
What is the name of the theorem stating that, for an $m \times n$ matrix, the rank plus the dimension of the null space equals $n$?
- [ ] The spectral theorem
- [ ] The Eckart-Young theorem
- [x] The rank-nullity theorem
- [ ] The Cauchy-Schwarz inequality
- [ ] Ky Fan's theorem
--- explanation
Rank-nullity. The spectral theorem is about symmetric matrices, Eckart-Young about low-rank approximation, Cauchy-Schwarz bounds inner products, and Ky Fan's theorem bounds the trace of projected covariance (the stretch problem).
:::

::: q mcq d1 id=lad-25 sec=10 kind=detail
In what order does `np.linalg.eigh` return the eigenvalues of a symmetric matrix?
- [x] Ascending
- [ ] Descending
- [ ] In the order of the matrix's diagonal
- [ ] Unordered
- [ ] By absolute value, largest first
--- explanation
Ascending. For PCA you must reverse both the eigenvalues and the eigenvector columns to put the first component first.
:::

::: q mcq d1 id=lad-26 sec=6 kind=detail
What is the name of $H = X(X^\top X)^{-1}X^\top$, and what are its diagonal entries called?
- [ ] The Gram matrix; its diagonal entries are the variances
- [x] The hat matrix; its diagonal entries are the leverages
- [ ] The covariance matrix; its diagonal entries are the residuals
- [ ] The pseudo-inverse; its diagonal entries are the singular values
- [ ] The Hessian; its diagonal entries are the curvatures
--- explanation
$H$ "puts the hat on $y$" ($\hat y = Hy$) and is the projection onto the column space. Its diagonal entries $h_{ii}$ are the leverages, and its trace is the number of parameters $p$.
:::

::: q numeric d2 id=lad-27 sec=9 kind=detail answer=2.236 tol=0.002
In worked example 4, $A = \begin{pmatrix}3 & 0\\4 & 5\end{pmatrix}$. What is $\|A - A_1\|_F$, to three decimal places?
--- explanation
$\sqrt5 \approx 2.236$, which equals $\sigma_2$, as Eckart-Young predicts.
:::

::: q numeric d1 id=lad-28 sec=8 kind=detail answer=6 tol=0
In worked example 3, what is the largest eigenvalue of $S = \begin{pmatrix}5 & 2\\2 & 2\end{pmatrix}$?
--- explanation
$\lambda^2 - 7\lambda + 6 = 0$ gives $\lambda = 6$ or 1. The largest is 6, with eigenvector $(2, 1)/\sqrt5$.
:::

::: q mcq d2 id=lad-29 sec=9 kind=detail
How is the condition number of $X^\top X$ related to the condition number $\kappa$ of $X$ (full column rank)?
- [ ] It equals $\kappa$
- [ ] It equals $\sqrt\kappa$
- [x] It equals $\kappa^2$
- [ ] It equals $2\kappa$
- [ ] It equals $1/\kappa$
--- explanation
The singular values of $X^\top X$ are $\sigma_j^2$, so its condition number is $(\sigma_1/\sigma_p)^2 = \kappa^2$. This is why the normal equations lose accuracy.
:::

::: q mcq d2 id=lad-30 sec=4 kind=detail
Which penalty tends to set many regression weights exactly to zero, and why?
- [ ] The $\ell_2$ penalty, because its ball is round
- [x] The $\ell_1$ penalty, because its ball has corners on the coordinate axes
- [ ] The $\ell_\infty$ penalty, because it bounds the largest weight
- [ ] Any penalty, if $\lambda$ is large enough, in the same way
- [ ] None: penalties only shrink weights
--- explanation
The lasso ($\ell_1$) ball has corners on the axes, so the constrained optimum often lands on a corner where some coordinates are zero. Ridge ($\ell_2$) shrinks smoothly without zeroing; $\ell_\infty$ tends to make weights equal in size, not zero.
:::
