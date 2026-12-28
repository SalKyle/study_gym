---
id: uni.linear-algebra-mit-18-06.determinants
title: Determinants
version: 1
updated: 2026-12-28
minutes: 130
---
# Objectives
- State the three properties that define the determinant, and derive from them every other property used in practice, including $\det AB = \det A \det B$ and $\det A^T = \det A$.
- Compute determinants efficiently by elimination (the product of the pivots, with a sign for row exchanges) and explain why this costs about $n^3/3$ operations rather than $n!$.
- Derive the big formula as a sum over permutations, compute signs of permutations, and expand by cofactors along any row or column.
- Prove and use the cofactor formula for $A^{-1}$ and Cramer's rule, and say when (not) to use them.
- Interpret $|\det A|$ as volume and its sign as orientation, prove this in two ways, and use determinants as Jacobians.
- Explain why a small determinant does not mean a matrix is nearly singular, compute log-determinants safely, and recognise determinants in algorithms (spanning trees, matchings).

# Prerequisites
- *Vectors, matrices and elimination*: elimination, pivots, permutation matrices and $PA = LU$.
- *Vector spaces and the four subspaces*: invertibility, rank and independence.
- *Orthogonality and least squares*: orthogonal matrices and $A = QR$ (used in the second proof of the volume formula).
- A-level Further Mathematics: $2 \times 2$ and $3 \times 3$ determinants as numbers to compute. This lesson explains where those formulas come from.

# Why determinants matter
A square matrix has a single number attached to it, the **determinant**, that answers several questions at once:

- **Is $A$ invertible?** Exactly when $\det A \ne 0$.
- **How does $A$ change volume?** The linear map $\mathbf{x} \mapsto A\mathbf{x}$ multiplies every area (in 2D) or volume (in $n$D) by $|\det A|$.
- **Does $A$ preserve orientation?** It does when $\det A > 0$, and it flips orientation (like a mirror) when $\det A < 0$.
- **What are the eigenvalues?** They are the roots of the polynomial $\det(A - \lambda I)$, which is the subject of the next lesson.

For a $2 \times 2$ matrix,
$$\det\begin{pmatrix} a & b \\ c & d \end{pmatrix} = ad - bc,$$
and you have used it since GCSE-level simultaneous equations without knowing its name: the solution of $ax + by = e$, $cx + dy = f$ has denominator $ad - bc$.

The modern view, taught in MIT 18.06 and in Axler's *Linear Algebra Done Right*, is that you should **not** start from a formula. The formula for $n \times n$ matrices has $n!$ terms (over 3.6 million for $n = 10$), which is useless for computation and opaque for proofs. Instead, the determinant is defined by **three simple properties**, and everything else, including the formula, follows from them. That approach is what this lesson follows, as in 18.06SC Unit II's sessions *Properties of determinants*, *Determinant formulas and cofactors*, and *Cramer's rule, inverse matrix and volume*.

Where determinants appear in computer science:

- **Geometry and graphics.** The sign of a $2 \times 2$ or $3 \times 3$ determinant is the orientation test ("is point $C$ to the left of line $AB$?") at the heart of convex hull, triangulation and polygon algorithms.
- **Probability and machine learning.** The density of a multivariate normal distribution contains $\det\Sigma$; normalising flows track $\log|\det J|$ of a neural network's Jacobian.
- **Change of variables.** Every substitution in a multiple integral multiplies by a Jacobian determinant.
- **Graph algorithms.** The number of spanning trees of a graph is a determinant (Kirchhoff's matrix-tree theorem), and the fastest known randomised algorithms for testing whether a graph has a perfect matching evaluate determinants.

Pause and predict: if every entry of a $3 \times 3$ matrix is doubled, what happens to its determinant? (Not "it doubles". The answer is in the consequences section.)

# The three defining properties
The determinant is a function from $n \times n$ matrices to numbers, written $\det A$ or $|A|$, with these three properties.

1. **Normalisation.** $\det I = 1$.
2. **Row exchange.** Exchanging two rows reverses the sign of the determinant.
3. **Linearity in each row separately.** If all rows except row $i$ are held fixed, the determinant is a linear function of row $i$:
   - (3a) multiplying row $i$ by $t$ multiplies the determinant by $t$;
   - (3b) if row $i$ is a sum $\mathbf{u} + \mathbf{v}$, the determinant is the sum of the determinants with row $i$ replaced by $\mathbf{u}$ and by $\mathbf{v}$.

In the $2 \times 2$ case:
$$\begin{vmatrix} ta & tb \\ c & d \end{vmatrix} = t\begin{vmatrix} a & b \\ c & d \end{vmatrix}, \qquad \begin{vmatrix} a + a' & b + b' \\ c & d \end{vmatrix} = \begin{vmatrix} a & b \\ c & d \end{vmatrix} + \begin{vmatrix} a' & b' \\ c & d \end{vmatrix}.$$
You can check both against $ad - bc$: the first side of each is $tad - tbc$ and $(a + a')d - (b + b')c$.

**What linearity does not say.** It is linear in **one row at a time**, not in the whole matrix. $\det(A + B)$ is **not** $\det A + \det B$ in general: $\det(I + I) = \det(2I) = 2^n$, not $2$. And $\det(tA) = t^n\det A$, because each of the $n$ rows contributes a factor $t$. That answers the opening prediction: doubling every entry of a $3 \times 3$ matrix multiplies its determinant by $2^3 = 8$.

**Why these three?** Think of $|\det A|$ as the volume of the box whose edges are the rows. A unit cube has volume 1 (property 1). Stretching one edge by $t$ stretches the volume by $t$ (property 3a). Property 3b is less obvious for volume, but holds once volumes are allowed to be signed, and property 2 says the sign records the order of the edges, like the difference between a left and a right hand. The volume section proves that this picture is exactly right.

**The determinant exists and is unique.** Two separate claims hide here. *Uniqueness*: there is at most one function with these properties. The elimination section proves it, by showing that the three properties alone force the value of $\det A$ for every $A$. *Existence*: there is at least one such function, and also that property 2 is consistent (a matrix cannot be reached from $I$ by both an odd and an even number of exchanges with conflicting signs). The big formula section proves existence by writing the function down and checking it.

# Seven consequences
Strang numbers these as properties 4 to 10. Each is proved from the three rules alone, and the proofs are short enough to reproduce in an exam.

**Property 4: two equal rows give determinant 0.** Exchange the two equal rows. The matrix does not change, but by rule 2 the determinant changes sign. So $\det A = -\det A$ and $\det A = 0$.

(A careful footnote: dividing $2\det A = 0$ by 2 fails in arithmetic modulo 2. Over such fields, which matter in coding theory, the definition is stated with "two equal rows give 0" as an axiom in place of rule 2, and rule 2 then follows from it. Axler calls this being **alternating**. Over the real numbers the two versions are equivalent.)

**Property 5: subtracting a multiple of one row from another leaves $\det A$ unchanged.** By rule 3b, then 3a, then property 4:
$$\begin{vmatrix} \mathbf{r}_1 \\ \mathbf{r}_2 - \ell\mathbf{r}_1 \end{vmatrix} = \begin{vmatrix} \mathbf{r}_1 \\ \mathbf{r}_2 \end{vmatrix} - \ell\begin{vmatrix} \mathbf{r}_1 \\ \mathbf{r}_1 \end{vmatrix} = \begin{vmatrix} \mathbf{r}_1 \\ \mathbf{r}_2 \end{vmatrix} - 0.$$
The same argument works for any two rows of an $n \times n$ matrix. This is the property that makes elimination compute determinants.

**Property 6: a row of zeros gives determinant 0.** Multiply the zero row by $t = 0$: the matrix is unchanged, but rule 3a multiplies the determinant by 0.

**Property 7: a triangular matrix has determinant equal to the product of its diagonal entries.** Take $U$ upper triangular with diagonal $d_1, \ldots, d_n$, all non-zero. Subtract multiples of the last row from the rows above to clear column $n$, then multiples of row $n - 1$ to clear column $n - 1$, and so on (property 5 says none of this changes the determinant). The result is the diagonal matrix $\operatorname{diag}(d_1, \ldots, d_n)$, and factoring $d_i$ out of each row (rule 3a) leaves $d_1 d_2 \cdots d_n \det I = d_1 d_2 \cdots d_n$. If some $d_i = 0$, elimination produces a zero row and property 6 gives 0, which again equals the product. Lower triangular matrices work the same way, clearing downwards.

**Property 8: $\det A = 0$ if and only if $A$ is singular.** Elimination (with row exchanges, which change only the sign) turns $A$ into upper triangular $U$ with $\det A = \pm\det U$. If $A$ is singular, $U$ has a zero on its diagonal (a missing pivot) and $\det A = 0$. If $A$ is invertible, $U$ has $n$ non-zero pivots and $\det A = \pm(\text{product of pivots}) \ne 0$.

**Property 9: $\det AB = \det A \det B$.** This is the deepest of the seven, and its proof is a beautiful use of uniqueness.

*Proof.* If $B$ is singular, so is $AB$ (if $B\mathbf{x} = \mathbf{0}$ with $\mathbf{x} \ne \mathbf{0}$ then $AB\mathbf{x} = \mathbf{0}$), and both sides are 0. Otherwise $\det B \ne 0$, and define
$$d(A) = \frac{\det(AB)}{\det B}.$$
Check that $d$ satisfies the three rules, as a function of $A$. (1) $d(I) = \det B/\det B = 1$. (2) Exchanging two rows of $A$ exchanges the same two rows of $AB$ (row $i$ of $AB$ is row $i$ of $A$ times $B$), so $d$ changes sign. (3) Row $i$ of $AB$ is (row $i$ of $A$)$B$, a linear function of row $i$ of $A$, so linearity in row $i$ of $AB$ gives linearity of $d$ in row $i$ of $A$. By uniqueness, $d(A) = \det A$, which is the claim. $\blacksquare$

Consequences: $\det(A^{-1}) = 1/\det A$ (from $\det A \det A^{-1} = \det I = 1$); $\det(A^k) = (\det A)^k$; $\det(BAB^{-1}) = \det A$, so similar matrices have equal determinants; and an orthogonal matrix has $(\det Q)^2 = \det(Q^TQ) = 1$, so $\det Q = \pm 1$ (this also uses property 10).

**Property 10: $\det A^T = \det A$.** If $A$ is singular, so is $A^T$ (same rank), and both are 0. Otherwise write $PA = LU$ from elimination. Transposing gives $A^TP^T = U^TL^T$. By property 9, $\det P \det A = \det L \det U$ and $\det A^T \det P^T = \det U^T \det L^T$. Triangular matrices have the same diagonal as their transposes, so $\det L = \det L^T = 1$ and $\det U = \det U^T$ (property 7). A permutation matrix is orthogonal, $P^TP = I$, so $\det P^T \det P = 1$; and $\det P = \pm 1$, so $\det P^T = \det P$. Comparing the two equations gives $\det A^T = \det A$. $\blacksquare$

Property 10 means **every rule about rows holds for columns too**: exchanging two columns flips the sign, the determinant is linear in each column, two equal columns give 0, and so on.

Pause and predict: for the $3 \times 3$ matrix $A$ in the next section, $\det A = 16$. What are $\det(2A)$, $\det A^{-1}$, $\det A^T$ and $\det(A^2)$? (Answers: $8 \times 16 = 128$, $\tfrac1{16}$, $16$, $256$.)

# Computing determinants by elimination
The proof of property 8 is also the algorithm.

**The pivot formula.** If elimination with $k$ row exchanges turns $A$ into upper triangular $U$ with pivots $d_1, \ldots, d_n$, then
$$\det A = (-1)^k\, d_1 d_2 \cdots d_n.$$
Equivalently, from $PA = LU$: $\det A = \det P \cdot \det U$ with $\det P = (-1)^k$.

Follow it on a matrix that needs no exchanges.

::: viz steps | Computing det A by elimination for A = [[2, 1, 3], [4, 5, 7], [−2, 3, 1]]. At each step, predict the new row and say which property guarantees the determinant has not changed.
**Start.** $A = \begin{pmatrix} 2 & 1 & 3 \\ 4 & 5 & 7 \\ -2 & 3 & 1 \end{pmatrix}$. Goal: reach a triangular matrix using only "subtract a multiple of one row from another" (property 5), which leaves the determinant unchanged.
--- step
**Column 1.** Row 2 minus $2 \times$ row 1 gives $(0, 3, 1)$. Row 3 plus $1 \times$ row 1 gives $(0, 4, 4)$.
$$\begin{pmatrix} 2 & 1 & 3 \\ 0 & 3 & 1 \\ 0 & 4 & 4 \end{pmatrix}$$
--- step
**Column 2.** Row 3 minus $\tfrac43 \times$ row 2 gives $(0, 0, 4 - \tfrac43) = (0, 0, \tfrac83)$.
$$U = \begin{pmatrix} 2 & 1 & 3 \\ 0 & 3 & 1 \\ 0 & 0 & \tfrac83 \end{pmatrix}$$
--- step
**Multiply the pivots** (property 7). No rows were exchanged, so
$$\det A = 2 \times 3 \times \tfrac83 = 16.$$
Every step used only the three defining rules: this is why the rules determine $\det A$ uniquely.
:::

**With a row exchange.** For $S = \begin{pmatrix} 0 & 2 & 1 \\ 1 & 1 & 1 \\ 2 & 4 & 5 \end{pmatrix}$ the first pivot position holds 0, so exchange rows 1 and 2 (one sign change), then eliminate: row 3 minus $2 \times$ row 1 gives $(0, 2, 3)$, and then row 3 minus row 2 gives $(0, 0, 2)$. The pivots are $1, 2, 2$, and $\det S = (-1)^1 \times 4 = -4$.

**Uniqueness, now proved.** Every step of elimination is justified by the three rules, and the final value is forced by rule 1 and property 7. So any two functions satisfying the three rules agree on every matrix. That completes the uniqueness half of the definition.

**Cost.** Elimination on an $n \times n$ matrix takes about $\tfrac13 n^3$ multiplications. For $n = 1000$ that is about $3 \times 10^8$, a fraction of a second. The big formula in the next section has $n!$ terms of $n - 1$ multiplications each: for $n = 25$, $25! \approx 1.6 \times 10^{25}$ terms, longer than the age of the universe even at $10^{12}$ terms a second. Every numerical library computes determinants by LU factorisation.

**Block triangular matrices.** The same reasoning shows
$$\det\begin{pmatrix} A & B \\ 0 & D \end{pmatrix} = \det A \det D$$
for square blocks $A$ and $D$: eliminate within the first block rows to make $A$ triangular and within the last block rows to make $D$ triangular, and the whole matrix becomes triangular with the diagonals of both.

# The big formula and permutations
Elimination computes determinants; the big formula explains them, and proves that the determinant exists.

**Deriving the formula for $2 \times 2$.** Split each row into its parts along the standard basis using linearity (rule 3b), one row at a time:
$$\begin{vmatrix} a & b \\ c & d \end{vmatrix} = \begin{vmatrix} a & 0 \\ c & d \end{vmatrix} + \begin{vmatrix} 0 & b \\ c & d \end{vmatrix} = \begin{vmatrix} a & 0 \\ c & 0 \end{vmatrix} + \begin{vmatrix} a & 0 \\ 0 & d \end{vmatrix} + \begin{vmatrix} 0 & b \\ c & 0 \end{vmatrix} + \begin{vmatrix} 0 & b \\ 0 & d \end{vmatrix}.$$
The first and last have a zero column, so they vanish. The middle two are $ad\det I = ad$ and $bc\det\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix} = -bc$. Total: $ad - bc$.

**The general case.** Split every row of an $n \times n$ matrix the same way. Each row $i$ splits into $n$ pieces, one for each column $j$ holding $a_{ij}$, so the full expansion has $n^n$ terms. A term picks one column for each row. If two rows pick the same column, that term's matrix has a zero column (some column was picked by nobody) and vanishes. The surviving terms pick a **different** column for each row: a permutation $\sigma$ of $\{1, \ldots, n\}$, with row $i$ using column $\sigma(i)$. That term equals $a_{1\sigma(1)}a_{2\sigma(2)}\cdots a_{n\sigma(n)}$ times the determinant of the permutation matrix $P_\sigma$, which is $\pm 1$. So
$$\boxed{\det A = \sum_{\sigma \in S_n} \operatorname{sgn}(\sigma)\, a_{1\sigma(1)}\, a_{2\sigma(2)} \cdots a_{n\sigma(n)}},$$
a sum of $n!$ terms, where $\operatorname{sgn}(\sigma) = \det P_\sigma = +1$ if $\sigma$ is reached from the identity by an even number of exchanges and $-1$ if odd.

**Signs of permutations.** The cleanest way to compute the sign is to count **inversions**: pairs $i < j$ with $\sigma(i) > \sigma(j)$. Then $\operatorname{sgn}(\sigma) = (-1)^{\text{number of inversions}}$. For $\sigma = (3, 1, 4, 2)$ (meaning $\sigma(1) = 3$, and so on) the inversions are the pairs of values $(3, 1)$, $(3, 2)$ and $(4, 2)$: three of them, so the permutation is odd and its sign is $-1$.

Why is the sign well defined, so that no permutation is both even and odd? Exchanging two **adjacent** entries changes the number of inversions by exactly 1 (only that pair's order changes). Exchanging entries in positions $i < j$ can be done by $2(j - i) - 1$ adjacent exchanges (move one entry right $j - i$ times, then the other back left $j - i - 1$ times), an odd number. So every exchange changes the parity of the inversion count, and the parity of the number of exchanges used to reach $\sigma$ always equals the parity of its inversion count. This is the consistency fact that rule 2 needed.

**Existence.** Define $\det A$ by the big formula. Then $\det I = 1$ (only the identity permutation picks all diagonal entries, the only non-zero ones). Each term contains exactly one entry from row $i$, so the formula is linear in row $i$. Exchanging two rows composes every $\sigma$ with a transposition, flipping every sign. So the function satisfies the three rules, and the determinant exists. $\blacksquare$

**The $3 \times 3$ case.** Six permutations, three even and three odd:
$$\det A = a_{11}a_{22}a_{33} + a_{12}a_{23}a_{31} + a_{13}a_{21}a_{32} - a_{11}a_{23}a_{32} - a_{12}a_{21}a_{33} - a_{13}a_{22}a_{31}.$$
For the running example $A = \begin{pmatrix} 2 & 1 & 3 \\ 4 & 5 & 7 \\ -2 & 3 & 1 \end{pmatrix}$ the six terms are $10 - 14 + 36 - 42 - 4 + 30 = 16$, agreeing with elimination. The "diagonals" mnemonic (often called Sarrus' rule) reproduces exactly these six terms, but it is a $3 \times 3$ coincidence: a $4 \times 4$ determinant has 24 terms, not 8, and the mnemonic gives a wrong answer.

**A use of the big formula.** If every entry of $A$ is an integer, every term is an integer, so $\det A$ is an integer. This is not obvious from elimination, which passes through fractions (the pivot $\tfrac83$ above).

# Cofactor expansion
Group the $n!$ terms of the big formula by which entry of row 1 they use. The terms containing $a_{1j}$ have the form $a_{1j}$ times a sum over the ways to pick one entry from each remaining row, avoiding column $j$. That sum is, up to sign, the determinant of the $(n - 1) \times (n - 1)$ matrix $M_{1j}$ obtained by deleting row 1 and column $j$. Defining the **cofactor**
$$C_{ij} = (-1)^{i+j}\det M_{ij},$$
the **cofactor expansion along row $i$** is
$$\det A = a_{i1}C_{i1} + a_{i2}C_{i2} + \cdots + a_{in}C_{in},$$
and, by property 10, the expansion down any column works too. The signs $(-1)^{i+j}$ form a chequerboard starting with $+$ in the top left corner:
$$\begin{pmatrix} + & - & + & \cdots \\ - & + & - & \cdots \\ + & - & + & \cdots \\ \vdots & & & \ddots \end{pmatrix}.$$
Why the sign? Moving row $i$ to the top and column $j$ to the left, keeping the other rows and columns in order, takes $i - 1$ row exchanges and $j - 1$ column exchanges, and $(-1)^{(i - 1) + (j - 1)} = (-1)^{i + j}$. After that move, the entry $a_{ij}$ sits in the top left, and the terms containing it are $a_{ij}\det M_{ij}$ exactly as in the row 1, column 1 case.

**Example.** For the running $A$, along row 1:
$$C_{11} = +\begin{vmatrix} 5 & 7 \\ 3 & 1 \end{vmatrix} = -16, \quad C_{12} = -\begin{vmatrix} 4 & 7 \\ -2 & 1 \end{vmatrix} = -18, \quad C_{13} = +\begin{vmatrix} 4 & 5 \\ -2 & 3 \end{vmatrix} = 22,$$
so $\det A = 2(-16) + 1(-18) + 3(22) = -32 - 18 + 66 = 16$.

**When cofactors are the right tool.**

- **A row or column with many zeros.** Expand along it: only the non-zero entries contribute.
- **Matrices with structure, giving recurrences.** Let $D_n$ be the determinant of the $n \times n$ tridiagonal matrix with 2 on the diagonal and $-1$ just above and below (the second-difference matrix of numerical analysis). Expanding along row 1, then the resulting minor down its column 1, gives
$$D_n = 2D_{n-1} - D_{n-2}, \qquad D_1 = 2,\ D_2 = 3.$$
This linear recurrence has characteristic equation $x^2 - 2x + 1 = (x - 1)^2$, so $D_n = \alpha + \beta n$, and the initial values give $D_n = n + 1$. (Checked: $D_1, \ldots, D_6 = 2, 3, 4, 5, 6, 7$.)
- **Symbolic matrices**, where elimination would divide by expressions that might be zero.

For a dense numerical matrix, cofactor expansion is the big formula in disguise and costs about $n!$ operations. Never use it beyond $4 \times 4$ by hand.

::: viz plot x=-1:5 y=-5:6 | The determinant of A − xI for A = [[2, b], [b, 2]] is (2 − x)² − b², drawn as x varies. Drag b and watch the two zeros, at x = 2 − b and x = 2 + b, move apart. Each zero is a value of x for which A − xI is singular: these are the eigenvalues of the next lesson. At b = 0 the two zeros merge into a double root at x = 2.
y = (2 - x)^2 - b^2
param b = 1 [0, 2]
:::

# Inverses and Cramer's rule
**The cofactor formula for the inverse.** Let $C$ be the matrix of cofactors $C_{ij}$. Then
$$A\,C^T = (\det A)\,I, \qquad\text{so}\qquad A^{-1} = \frac{C^T}{\det A} \quad\text{when } \det A \ne 0.$$
The matrix $C^T$ is called the **adjugate** (older books: classical adjoint), written $\operatorname{adj} A$. Note the transpose: $(A^{-1})_{ij} = C_{ji}/\det A$.

*Proof.* The $(i, j)$ entry of $AC^T$ is $\sum_k a_{ik}C_{jk}$. When $i = j$ this is the cofactor expansion of $\det A$ along row $i$. When $i \ne j$, it is the cofactor expansion along row $j$ of the matrix $A'$ obtained from $A$ by replacing row $j$ with a copy of row $i$ (the cofactors $C_{jk}$ do not involve row $j$, so they are the same for $A$ and $A'$). But $A'$ has two equal rows, so its determinant is 0 (property 4). Hence $AC^T$ has $\det A$ on the diagonal and 0 elsewhere. $\blacksquare$

For $2 \times 2$ this is the familiar $\dfrac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$. For the running $A$ with $\det A = 16$,
$$\operatorname{adj} A = \begin{pmatrix} -16 & 8 & -8 \\ -18 & 8 & -2 \\ 22 & -8 & 6 \end{pmatrix}, \qquad A^{-1} = \frac1{16}\operatorname{adj}A,$$
and multiplying out confirms $A \operatorname{adj} A = 16I$. The first column of $\operatorname{adj} A$ is $(C_{11}, C_{12}, C_{13}) = (-16, -18, 22)$: the cofactors of row 1, written as a column.

**Cramer's rule.** If $\det A \ne 0$, the solution of $A\mathbf{x} = \mathbf{b}$ is
$$x_j = \frac{\det B_j}{\det A},$$
where $B_j$ is $A$ with column $j$ replaced by $\mathbf{b}$.

*Proof.* Let $X_j$ be the identity matrix with column $j$ replaced by $\mathbf{x}$. Then $AX_j$ is $A$ with column $j$ replaced by $A\mathbf{x} = \mathbf{b}$, that is, $AX_j = B_j$. To find $\det X_j$, subtract $x_k$ times column $k$ from column $j$ for every $k \ne j$ (column operations, allowed by property 10, which change nothing). This clears column $j$ except for its diagonal entry $x_j$, leaving a diagonal matrix with diagonal $1, \ldots, x_j, \ldots, 1$. So $\det X_j = x_j$. By property 9, $\det A \cdot x_j = \det B_j$. $\blacksquare$

Example: $3x + 2y = 7$, $x + 4y = 9$. Here $\det A = 12 - 2 = 10$, $\det B_1 = \begin{vmatrix} 7 & 2 \\ 9 & 4 \end{vmatrix} = 10$, $\det B_2 = \begin{vmatrix} 3 & 7 \\ 1 & 9 \end{vmatrix} = 20$, so $x = 1$ and $y = 2$.

**When to use these formulas.** Almost never for numbers: solving an $n \times n$ system by Cramer's rule needs $n + 1$ determinants, and elimination solves the system for the cost of one. Their value is **theoretical**:

- They show $A^{-1}$ and $\mathbf{x}$ depend **continuously** (indeed rationally) on the entries of $A$ and $\mathbf{b}$, wherever $\det A \ne 0$.
- They show an integer matrix with $\det A = \pm 1$ has an integer inverse, which matters in lattice algorithms and cryptography.
- They give one entry of $A^{-1}$ or $\mathbf{x}$ without computing the rest, and closed forms for small symbolic systems.

# Volume, orientation and change of variables
**The theorem.** For an $n \times n$ matrix $A$, the box (parallelepiped) whose edges are the rows of $A$ (or, equally, the columns) has volume $|\det A|$.

This is the hardest idea in the lesson, so here are two proofs and a picture.

**Proof 1: volume obeys the three rules.** Let $V(A)$ be the volume of the box spanned by the rows. Then $V(I) = 1$, a unit cube. Exchanging two rows gives the same box, so $V$ is unchanged, which matches $|\det|$ under rule 2. Stretching one edge by $t$ multiplies volume by $|t|$, matching rule 3a. For rule 3b, use property 5 instead: replacing row 2 by $\mathbf{r}_2 - \ell\mathbf{r}_1$ **shears** the box, sliding the face along the direction of $\mathbf{r}_1$, and shearing preserves volume, because base times height is unchanged (the picture below). So $V$ and $|\det|$ change in the same way under every step of elimination. Continue eliminating upwards as well, until the matrix is diagonal: every step is still a shear. The final box has perpendicular edges of lengths $|d_1|, \ldots, |d_n|$, so its volume is $|d_1 \cdots d_n|$, which is $|\det|$ of the diagonal matrix. The two functions agree at the end and changed identically along the way, so $V(A) = |\det A|$.

**Proof 2: Gram–Schmidt.** Write $A = QR$ with orthonormal columns in $Q$ (columns as edges, which by property 10 makes no difference). Then $\det A = \det Q \det R = \pm r_{11}r_{22}\cdots r_{nn}$, since $\det Q = \pm 1$ and $R$ is triangular. Now read the $r_{jj}$ geometrically: $r_{11} = \|\mathbf{a}_1\|$ is the length of the first edge; $r_{22}$ is the length of the part of $\mathbf{a}_2$ perpendicular to $\mathbf{a}_1$, which is the height of the parallelogram on base $\mathbf{a}_1$; $r_{33}$ is the height of $\mathbf{a}_3$ above the plane of $\mathbf{a}_1, \mathbf{a}_2$; and so on. "Base times height", repeated $n$ times, is the volume. So $|\det A| = r_{11}\cdots r_{nn} = $ volume.

::: viz svg | Why shearing keeps area. The parallelogram spanned by (3, 1) and (1, 2) has area |3 × 2 − 1 × 1| = 5. Sliding the top edge along the direction of the base (a shear, which is property 5 applied to the edge vectors) keeps the same base and the same perpendicular height, so the area stays 5. Notice that the top edges of both lie on the same dotted line, parallel to the base, so both have the same height h.
<svg viewBox="0 0 360 230" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" font-family="sans-serif" font-size="13">
<line x1="20" y1="200" x2="340" y2="200" stroke-opacity="0.3"/>
<line x1="40" y1="210" x2="40" y2="20" stroke-opacity="0.3"/>
<polygon points="40,200 190,150 240,50 90,100" fill="currentColor" fill-opacity="0.12" stroke-width="2"/>
<polygon points="40,200 190,150 315,25 165,75" stroke-dasharray="6 4" stroke-width="1.5"/>
<line x1="40" y1="200" x2="190" y2="150" stroke-width="3"/>
<text x="110" y="195" fill="currentColor" stroke="none">base (3, 1)</text>
<text x="52" y="95" fill="currentColor" stroke="none">(1, 2)</text>
<line x1="90" y1="100" x2="115" y2="175" stroke-opacity="0.7"/>
<text x="104" y="140" fill="currentColor" stroke="none">h</text>
<line x1="20" y1="123" x2="340" y2="17" stroke-opacity="0.4" stroke-dasharray="2 3"/>
<text x="230" y="120" fill="currentColor" stroke="none">area 5 both times</text>
</svg>
:::

**Orientation.** The sign of $\det A$ says whether the edges $\mathbf{a}_1, \ldots, \mathbf{a}_n$ form a right-handed or left-handed system, in the same order as $\mathbf{e}_1, \ldots, \mathbf{e}_n$. A rotation has $\det = +1$; a reflection has $\det = -1$. Continuously deforming a matrix cannot change the sign of its determinant without passing through $\det = 0$ (the determinant is a polynomial in the entries, so it is continuous), which is why you cannot turn a left glove into a right one by moving it around.

::: viz matrix a=3 b=1 c=1 d=2 | The columns (3, 1) and (1, 2) span a parallelogram of area det = 5. Drag a downwards: det = 2a − 1 falls to 0 at a = 0.5, where the two columns become parallel and the square is flattened onto a line (a singular matrix). Keep going below 0.5 and det turns negative: the readout reports the orientation flip, and the image of the square is now a mirror image.
:::

**Linear maps scale every area, not just the unit square.** Any region can be approximated by small squares, and $A$ maps each small square of area $s$ to a parallelogram of area $|\det A|\,s$. So the area of $A(\text{region})$ is $|\det A|$ times the area of the region. A disc of radius 1 is mapped by $A$ to an ellipse of area $\pi|\det A|$. Property 9 has a geometric meaning: doing $B$ then $A$ scales volume by $|\det B|$ and then by $|\det A|$.

**Applications in coordinates.**

- **Triangles and tetrahedra.** The triangle with vertices $\mathbf{0}, \mathbf{u}, \mathbf{v}$ in the plane has area $\tfrac12|\det(\mathbf{u}\ \mathbf{v})|$. The tetrahedron with vertices $\mathbf{0}, \mathbf{u}, \mathbf{v}, \mathbf{w}$ has volume $\tfrac16|\det(\mathbf{u}\ \mathbf{v}\ \mathbf{w})|$. In general, an $n$-dimensional simplex has $\tfrac1{n!}$ of the box's volume.
- **The orientation test.** Points $P, Q, R$ in the plane turn anticlockwise if and only if $\det\begin{pmatrix} q_1 - p_1 & r_1 - p_1 \\ q_2 - p_2 & r_2 - p_2 \end{pmatrix} > 0$. Convex hull algorithms (Graham scan, Andrew's monotone chain) use nothing else.
- **Cross products.** $\mathbf{u} \times \mathbf{v}$ is the vector of $2 \times 2$ cofactors in the formal determinant with rows $(\mathbf{i}, \mathbf{j}, \mathbf{k})$, $\mathbf{u}$, $\mathbf{v}$, and $\mathbf{w} \cdot (\mathbf{u} \times \mathbf{v}) = \det(\mathbf{w}, \mathbf{u}, \mathbf{v})$ is the triple product, the volume of the box.
- **Lower-dimensional boxes.** A box with $k$ edges in $\mathbb{R}^n$ ($k < n$) has a $k$-dimensional volume, given by $\sqrt{\det(A^TA)}$ where $A$ is $n \times k$ with the edges as columns. (From $A = QR$: $A^TA = R^TR$, so $\det A^TA = (r_{11}\cdots r_{kk})^2$.) For edges $(1, 1, 0)$ and $(0, 1, 2)$ in $\mathbb{R}^3$, $\det(A^TA) = 9$ and the area is 3, matching $\|\mathbf{u} \times \mathbf{v}\| = \|(2, -2, 1)\| = 3$.

**Jacobians.** A non-linear map $\mathbf{x} \mapsto \mathbf{f}(\mathbf{x})$ looks linear on a small enough scale, with matrix the **Jacobian** $J = \big(\partial f_i/\partial x_j\big)$. So it scales tiny volumes by $|\det J|$, and the change of variables formula for integrals reads
$$\int_{\mathbf{f}(R)} g(\mathbf{y})\,d\mathbf{y} = \int_R g(\mathbf{f}(\mathbf{x}))\,|\det J(\mathbf{x})|\,d\mathbf{x}.$$
For polar coordinates $x = r\cos\theta$, $y = r\sin\theta$:
$$\det J = \begin{vmatrix} \cos\theta & -r\sin\theta \\ \sin\theta & r\cos\theta \end{vmatrix} = r\cos^2\theta + r\sin^2\theta = r,$$
which is where the $r$ in $dx\,dy = r\,dr\,d\theta$ comes from. In machine learning, a **normalising flow** transforms a simple probability density by an invertible neural network and tracks the density through $\log|\det J|$, which is why such networks are designed with triangular Jacobians: their determinants are just products of diagonal entries (property 7).

# Determinants in computing
**A small determinant does not mean nearly singular.** The matrix $0.1I$ of size $100 \times 100$ has determinant $10^{-100}$, yet it is as far from singular as a matrix can be: its condition number is 1, and solving with it loses no accuracy at all. Conversely, $\begin{pmatrix} 1 & 10^{10} \\ 0 & 1 \end{pmatrix}$ has determinant 1 but condition number about $10^{20}$. The determinant scales with the size of the entries ($\det tA = t^n\det A$), so its magnitude says nothing about closeness to singularity; the condition number from the least squares lesson is the right measure.

**Overflow and underflow.** For large $n$ the determinant easily overflows (or underflows) floating point even when the matrix is harmless. Libraries therefore provide the **log-determinant**, computed as $\sum \log|u_{ii}|$ from the LU factorisation, together with the sign:

```python
import numpy as np
print(np.linalg.det(0.1 * np.eye(100)))          # 1.00000000000033e-100, yet the matrix is perfectly conditioned
print(np.linalg.cond(0.1 * np.eye(100)))         # 1.0
B = np.array([[1.0, 1e10], [0.0, 1.0]])
print(np.linalg.det(B), np.linalg.cond(B))       # 1.0 1e+20
print(np.linalg.det(10 * np.eye(400)))           # inf (with an overflow warning): 10**400 is too big for a double
print(np.linalg.slogdet(10 * np.eye(400)))       # sign 1.0, logabsdet 921.034... = 400 ln 10
```

Gaussian likelihoods in statistics and machine learning always use the log-determinant, usually from a Cholesky factorisation $\Sigma = LL^T$, where $\log\det\Sigma = 2\sum\log l_{ii}$.

**Exact determinants.** For integer matrices, exact determinants (in cryptography or computer algebra) are computed either modulo several primes and combined with the Chinese remainder theorem, or with fraction-free elimination (the Bareiss algorithm), which keeps every intermediate number an integer of controlled size.

**Counting spanning trees.** For a connected graph with $n$ vertices, form the **Laplacian** $L = D - A_{\text{adj}}$ (degrees on the diagonal, $-1$ for each edge). **Kirchhoff's matrix-tree theorem** says that deleting any one row and the matching column of $L$ leaves a matrix whose determinant is the number of spanning trees. For the complete graph $K_4$, $L = 4I - J$ (with $J$ the all-ones matrix), and the reduced $3 \times 3$ determinant is 16, agreeing with Cayley's formula $n^{n-2} = 4^2$. For a 4-cycle it gives 4 (remove any one of the four edges), and for a 4-cycle with one diagonal added it gives 8. The proof uses the incidence matrix $A$ from the four subspaces lesson, $L = A^TA$, and a determinant identity (Cauchy–Binet) that is beyond this course.

**Testing for perfect matchings.** Tutte's theorem gives a graph a skew-symmetric matrix of variables (entry $x_{ij}$ at $(i, j)$ and $-x_{ij}$ at $(j, i)$ for each edge $ij$). The graph has a perfect matching if and only if its determinant is not the zero polynomial. Expanding that polynomial is hopeless, but substituting **random** numbers modulo a large prime and computing one determinant by elimination detects a non-zero polynomial with high probability (the Schwartz–Zippel lemma, met in randomised algorithms courses). This is Lovász's randomised algorithm:

```python
import random
from sympy import zeros
p = 2**31 - 1
def tutte_det(n, edges, seed):
    random.seed(seed); T = zeros(n, n)
    for i, j in edges:
        v = random.randrange(1, p); T[i, j] = v; T[j, i] = -v
    return T.det() % p
print(tutte_det(4, [(0, 1), (1, 2), (2, 3), (0, 3)], 1))   # 1995994120: non-zero, the 4-cycle has a perfect matching
print(tutte_det(4, [(0, 1), (0, 2), (0, 3)], 1))           # 0: a star on 4 vertices has none
```

A non-zero answer proves a matching exists; a zero answer could be bad luck, with probability at most $n/p$, which is tiny.

# How determinants are examined
Determinant questions at MIT 18.06 (exam 2), Cambridge and Oxford first-year linear algebra, and German *Lineare Algebra I* fall into a few types. A method for each:

- **"Compute $\det A$."** Look first for structure: a zero row or column, two equal or proportional rows, triangular or block triangular form. Otherwise use row operations to create zeros (keeping count of exchanges and any row scalings), then expand along a sparse row or multiply the pivots. For $3 \times 3$, the six-term formula is fine; for $4 \times 4$ and above, always eliminate.
- **"Use properties to find $\det$ of a related matrix."** Apply $\det(tA) = t^n\det A$, $\det AB = \det A\det B$, $\det A^{-1} = 1/\det A$, $\det A^T = \det A$, and the effect of each row operation. State the property at each step.
- **"Find all $x$ for which $A$ is singular."** Compute $\det A$ as a polynomial in $x$ and find its roots. Spot factors early: if setting $x = a$ makes two rows equal, then $(x - a)$ is a factor.
- **"Prove a formula for an $n \times n$ family."** Use cofactor expansion to get a recurrence (tridiagonal matrices), or a factor argument (Vandermonde: the determinant is a polynomial that vanishes when $x_i = x_j$, so each $(x_j - x_i)$ divides it; compare degrees and one coefficient).
- **"Prove a property."** Work from the three rules (for example, property 4 from rule 2, property 5 from rules 3 and property 4), or use $\det AB = \det A\det B$ (for instance, $\det Q = \pm 1$ for orthogonal $Q$; $\det A = 0$ for $A^2 = 0$; odd-sized skew-symmetric matrices are singular, since $\det A = \det A^T = \det(-A) = (-1)^n\det A$).
- **"Find an area, volume or Jacobian."** Put the edge vectors in a matrix and take $|\det|$; remember the $\tfrac12$ for triangles and $\tfrac16$ for tetrahedra.
- **True or false.** Classic traps: $\det(A + B) = \det A + \det B$ (false), $\det(2A) = 2\det A$ (false for $n \ge 2$), "a small determinant means nearly singular" (false), "$\det(AB) = \det(BA)$" (true, even though $AB \ne BA$).

# Worked examples
::: example d1 | Elimination with a row exchange
Compute $\det S$ for $S = \begin{pmatrix} 0 & 2 & 1 \\ 1 & 1 & 1 \\ 2 & 4 & 5 \end{pmatrix}$, and hence $\det(3S^{-1})$.
--- solution
The $(1, 1)$ entry is 0, so exchange rows 1 and 2 (the determinant changes sign):
$$\begin{pmatrix} 1 & 1 & 1 \\ 0 & 2 & 1 \\ 2 & 4 & 5 \end{pmatrix} \to \begin{pmatrix} 1 & 1 & 1 \\ 0 & 2 & 1 \\ 0 & 2 & 3 \end{pmatrix} \to \begin{pmatrix} 1 & 1 & 1 \\ 0 & 2 & 1 \\ 0 & 0 & 2 \end{pmatrix},$$
using row 3 minus $2 \times$ row 1, then row 3 minus row 2 (property 5: no change).

Pivots $1, 2, 2$; one exchange. So $\det S = (-1)^1 \times 1 \times 2 \times 2 = -4$.

Then $\det(3S^{-1}) = 3^3 \det S^{-1} = 27 \times \left(-\tfrac14\right) = -\tfrac{27}{4}$.

Check by cofactors along column 1: $\det S = 0 - 1\begin{vmatrix} 2 & 1 \\ 4 & 5 \end{vmatrix} + 2\begin{vmatrix} 2 & 1 \\ 1 & 1 \end{vmatrix} = -6 + 2 = -4$ ✓.
:::

::: example d2 | For which x is the matrix singular?
Find all real $x$ for which $M = \begin{pmatrix} x & 1 & 1 \\ 1 & x & 1 \\ 1 & 1 & x \end{pmatrix}$ is singular.
--- solution
**Spot a factor.** At $x = 1$ all three rows are equal, and the rank drops to 1, so we expect $(x - 1)^2$ as a factor. Also each row sums to $x + 2$.

**Use that.** Add rows 2 and 3 to row 1 (property 5, no change):
$$\det M = \begin{vmatrix} x + 2 & x + 2 & x + 2 \\ 1 & x & 1 \\ 1 & 1 & x \end{vmatrix} = (x + 2)\begin{vmatrix} 1 & 1 & 1 \\ 1 & x & 1 \\ 1 & 1 & x \end{vmatrix}$$
by rule 3a. Subtract row 1 from rows 2 and 3:
$$= (x + 2)\begin{vmatrix} 1 & 1 & 1 \\ 0 & x - 1 & 0 \\ 0 & 0 & x - 1 \end{vmatrix} = (x + 2)(x - 1)^2.$$
So $M$ is singular exactly when $x = 1$ or $x = -2$.

Check with the six-term formula: $x^3 + 1 + 1 - x - x - x = x^3 - 3x + 2 = (x - 1)^2(x + 2)$ ✓.
:::

::: example d2 | Cramer's rule and one entry of an inverse
For $C = \begin{pmatrix} 1 & 2 & 0 \\ 0 & 1 & 3 \\ 2 & 0 & 1 \end{pmatrix}$, use Cramer's rule to solve $C\mathbf{x} = (5, 5, 3)$, and find the $(1, 2)$ entry of $C^{-1}$ without computing the rest.
--- solution
$\det C$ along row 1: $1(1 \cdot 1 - 3 \cdot 0) - 2(0 \cdot 1 - 3 \cdot 2) + 0 = 1 + 12 = 13$.

$\det B_1 = \begin{vmatrix} 5 & 2 & 0 \\ 5 & 1 & 3 \\ 3 & 0 & 1 \end{vmatrix} = 5(1) - 2(5 - 9) + 0 = 13$, so $x_1 = 1$.

$\det B_2 = \begin{vmatrix} 1 & 5 & 0 \\ 0 & 5 & 3 \\ 2 & 3 & 1 \end{vmatrix} = 1(5 - 9) - 5(0 - 6) + 0 = 26$, so $x_2 = 2$.

$\det B_3 = \begin{vmatrix} 1 & 2 & 5 \\ 0 & 1 & 5 \\ 2 & 0 & 3 \end{vmatrix} = 1(3 - 0) - 2(0 - 10) + 5(0 - 2) = 13$, so $x_3 = 1$.

Check: $C(1, 2, 1) = (1 + 4,\ 2 + 3,\ 2 + 1) = (5, 5, 3)$ ✓.

**One entry of the inverse.** $(C^{-1})_{12} = C_{21}/\det C$ (note the transpose). $C_{21} = (-1)^{3}\begin{vmatrix} 2 & 0 \\ 0 & 1 \end{vmatrix} = -2$, so $(C^{-1})_{12} = -\tfrac{2}{13}$.
:::

::: example d3 | The Vandermonde determinant
Prove that $\det\begin{pmatrix} 1 & a & a^2 \\ 1 & b & b^2 \\ 1 & c & c^2 \end{pmatrix} = (b - a)(c - a)(c - b)$, and explain why this shows a unique quadratic passes through three points with distinct $x$-coordinates.
--- solution
**Row operations.** Subtract row 1 from rows 2 and 3 (no change):
$$\begin{vmatrix} 1 & a & a^2 \\ 0 & b - a & b^2 - a^2 \\ 0 & c - a & c^2 - a^2 \end{vmatrix} = \begin{vmatrix} b - a & (b - a)(b + a) \\ c - a & (c - a)(c + a) \end{vmatrix}$$
expanding along column 1. Take out $(b - a)$ from row 1 and $(c - a)$ from row 2 (rule 3a):
$$= (b - a)(c - a)\begin{vmatrix} 1 & b + a \\ 1 & c + a \end{vmatrix} = (b - a)(c - a)\big((c + a) - (b + a)\big) = (b - a)(c - a)(c - b). \;\blacksquare$$

**Interpolation.** A quadratic $y = p + qx + rx^2$ through $(a, y_1), (b, y_2), (c, y_3)$ must satisfy $V(p, q, r)^T = (y_1, y_2, y_3)^T$ with $V$ the matrix above. When $a, b, c$ are distinct, $\det V \ne 0$, so $V$ is invertible and there is exactly one solution.

Numerical check: $a, b, c = 1, 2, 3$ gives $(1)(2)(1) = 2$, and computing the determinant directly also gives 2. (For $n$ points the determinant is $\prod_{i < j}(x_j - x_i)$; with $1, 2, 3, 5$ it is $1 \cdot 2 \cdot 4 \cdot 1 \cdot 3 \cdot 2 = 48$.)
:::

::: example d3 | Area under a linear map, and a triangle
The map $T(\mathbf{x}) = A\mathbf{x}$ with $A = \begin{pmatrix} 3 & 1 \\ 1 & 2 \end{pmatrix}$ is applied to the triangle with vertices $(0, 0)$, $(2, 0)$, $(0, 1)$. Find the area of the image, and decide whether $T$ preserves orientation. Then find the volume of the tetrahedron with vertices $\mathbf{0}$, $(1, 0, 0)$, $(0, 2, 0)$, $(1, 1, 3)$.
--- solution
**Triangle.** The original triangle has area $\tfrac12 \times 2 \times 1 = 1$. $\det A = 6 - 1 = 5 > 0$, so areas are multiplied by 5 and orientation is preserved. The image has area 5.

Check directly: the image vertices are $(0, 0)$, $A(2, 0) = (6, 2)$, $A(0, 1) = (1, 2)$, and $\tfrac12\left|\det\begin{pmatrix} 6 & 1 \\ 2 & 2 \end{pmatrix}\right| = \tfrac12 |12 - 2| = 5$ ✓.

**Tetrahedron.** With the edge vectors from $\mathbf{0}$ as rows,
$$\det\begin{pmatrix} 1 & 0 & 0 \\ 0 & 2 & 0 \\ 1 & 1 & 3 \end{pmatrix} = 1 \times 2 \times 3 = 6$$
(lower triangular). The box has volume 6 and the tetrahedron $\tfrac16$ of it: volume $1$.
:::

::: stretch | Determinants of block matrices and the Schur complement
Let $M = \begin{pmatrix} A & B \\ C & D \end{pmatrix}$ with $A$ an invertible $k \times k$ block and $D$ square.

(a) Verify the factorisation $M = \begin{pmatrix} I & 0 \\ CA^{-1} & I \end{pmatrix}\begin{pmatrix} A & B \\ 0 & D - CA^{-1}B \end{pmatrix}$ and deduce $\det M = \det A \cdot \det(D - CA^{-1}B)$.

(b) Deduce **Sylvester's identity**: for $\mathbf{u}, \mathbf{v} \in \mathbb{R}^n$, $\det(I + \mathbf{u}\mathbf{v}^T) = 1 + \mathbf{v}^T\mathbf{u}$.

(c) Hence find $\det(I_5 + J_5)$, where $J_5$ is the $5 \times 5$ all-ones matrix.
--- solution
(a) Multiply out: the top row of blocks is $(IA + 0,\ IB + 0) = (A, B)$; the bottom row is $(CA^{-1}A,\ CA^{-1}B + D - CA^{-1}B) = (C, D)$ ✓. The first factor is block lower triangular with identity blocks, so its determinant is 1; the second is block upper triangular, with determinant $\det A \cdot \det(D - CA^{-1}B)$ (the block triangular result in the elimination section). By property 9, $\det M = \det A \det(D - CA^{-1}B)$. The matrix $D - CA^{-1}B$ is called the **Schur complement** of $A$; it is exactly what block elimination leaves in the bottom corner.

(b) Take the $(n + 1) \times (n + 1)$ matrix $M = \begin{pmatrix} 1 & -\mathbf{v}^T \\ \mathbf{u} & I_n \end{pmatrix}$ and compute $\det M$ two ways. Using the $1 \times 1$ block $A = (1)$: $\det M = 1 \cdot \det(I_n - \mathbf{u}(1)^{-1}(-\mathbf{v}^T)) = \det(I + \mathbf{u}\mathbf{v}^T)$. Now eliminate with the invertible bottom-right block instead. In general, if $D$ is invertible, multiplying out shows $M = \begin{pmatrix} I & BD^{-1} \\ 0 & I \end{pmatrix}\begin{pmatrix} A - BD^{-1}C & 0 \\ C & D \end{pmatrix}$, so $\det M = \det D \cdot \det(A - BD^{-1}C)$. Here that gives $\det M = \det I_n \cdot \big(1 - (-\mathbf{v}^T)\mathbf{u}\big) = 1 + \mathbf{v}^T\mathbf{u}$. Equating, $\det(I + \mathbf{u}\mathbf{v}^T) = 1 + \mathbf{v}^T\mathbf{u}$. $\blacksquare$

(c) $J_5 = \mathbf{1}\mathbf{1}^T$ with $\mathbf{1} \in \mathbb{R}^5$, so $\det(I + J_5) = 1 + \mathbf{1}^T\mathbf{1} = 1 + 5 = 6$.

(Check: $I + J_5$ has eigenvalues 6 once and 1 four times, whose product is 6. This identity, extended to $\det(I + UV^T) = \det(I + V^TU)$, lets software replace a huge determinant by a small one when a matrix is a low-rank update of the identity, as in Gaussian process models.)
:::

# Common mistakes
- **$\det(A + B) = \det A + \det B$.** False. The determinant is linear in each row separately, not in the matrix.
- **$\det(tA) = t\det A$.** It is $t^n\det A$ for an $n \times n$ matrix.
- **Forgetting the sign of a row exchange**, or scaling a row during elimination without dividing the determinant by the same factor. Only "subtract a multiple of another row" is free.
- **Extending the $3 \times 3$ diagonals mnemonic to $4 \times 4$.** It gives 8 terms instead of 24.
- **Missing the transpose in $A^{-1} = C^T/\det A$.** The $(i, j)$ entry of the inverse uses the cofactor $C_{ji}$.
- **Wrong cofactor signs.** The sign is $(-1)^{i+j}$, a chequerboard starting with $+$ at $(1, 1)$, attached to the minor, not to the entry.
- **Reading a small determinant as "nearly singular".** Use the condition number.
- **Forgetting the absolute value for volume**, or the factors $\tfrac12$ and $\tfrac16$ for triangles and tetrahedra.

# Exam technique
- Before any arithmetic, scan for zero rows, equal or proportional rows, triangular blocks and rows with a common factor: half of exam determinants collapse at a glance.
- When the determinant is a polynomial in $x$, find factors by asking which values of $x$ make two rows equal or a row zero, then confirm by degree.
- Keep a running record of the sign and of any factors taken out ("$\det A = -2 \times \ldots$"). Write it on each line, as examiners do in mark schemes.
- In proofs, quote properties by name ("by linearity in row 2", "two equal rows") rather than by number, since courses number them differently.
- Use $\det AB = \det A\det B$ aggressively in "prove" questions: $A^2 = I \Rightarrow \det A = \pm 1$; $A^TA = I \Rightarrow \det A = \pm 1$; $A^k = 0 \Rightarrow \det A = 0$.
- For $n \times n$ families, write the $2 \times 2$ and $3 \times 3$ cases first and guess the pattern, then prove it by a recurrence or by induction.

# Board notes
- **MIT 18.06 (Strang):** three sessions of Unit II in 18.06SC: *Properties of determinants* (the three rules and properties 4 to 10), *Determinant formulas and cofactors* (pivot formula, big formula, cofactors, tridiagonal recurrences), and *Cramer's rule, inverse matrix and volume*. This lesson follows that order and numbering.
- **Axler, *Linear Algebra Done Right* (4th edition):** determinants come late, in chapter 9, defined through alternating multilinear forms, and are not used to develop eigenvalues (Axler proves eigenvalue results without them). Cambridge Part IA Vectors and Matrices and German *Lineare Algebra I* courses usually define the determinant by the permutation (Leibniz) formula or axiomatically as an alternating multilinear form over a general field, and prove the product rule from that.
- **Numerical courses** (Cambridge Part IB Numerical Analysis, MIT 18.335) stress that determinants are computed through LU and almost never needed: invertibility is judged by the condition number, and systems are solved by elimination, not Cramer's rule.
- **Algorithms courses** meet determinants in the matrix-tree theorem and in randomised matching algorithms (Schwartz–Zippel), and computational geometry meets them in orientation tests.
- **A-level comparison:** A-level Further Mathematics computes $2 \times 2$ and $3 \times 3$ determinants, uses them for area and volume scale factors and singularity, and states $\det AB = \det A\det B$. University courses define the determinant in general, prove every property, and work with $n \times n$ matrices.

# Connections
- **Previous lesson:** *Orthogonality and least squares* gave $A = QR$, which yields the second proof of the volume formula and $\det Q = \pm 1$ for orthogonal matrices; $\det(A^TA)$ is a squared volume.
- **Next lesson:** *Eigenvalues and eigenvectors* begins with the characteristic polynomial $\det(A - \lambda I)$; the determinant is the product of the eigenvalues and the trace their sum.
- **Vectors, matrices and elimination:** the pivot formula is elimination with bookkeeping, and $PA = LU$ gives $\det A = \det P\det U$.
- **Singular value decomposition:** $|\det A| = \sigma_1\sigma_2\cdots\sigma_n$; the condition number $\sigma_1/\sigma_n$ is the right measure of near-singularity.
- **Multivariable calculus:** Jacobians in changes of variables and the second derivative test (the determinant of the Hessian).
- **Graph theory and algorithms:** Laplacians and the matrix-tree theorem; randomised polynomial identity testing for matchings.
- **Probability:** the multivariate normal density and its log-determinant.

# Summary
- The determinant is the unique function with $\det I = 1$, sign change under row exchange, and linearity in each row separately.
- Consequences: equal rows or a zero row give 0; subtracting multiples of rows changes nothing; triangular means product of the diagonal; $\det A = 0$ iff $A$ is singular; $\det AB = \det A\det B$; $\det A^T = \det A$; $\det tA = t^n\det A$.
- Compute by elimination: $\det A = (-1)^{\text{exchanges}} \times$ product of pivots, about $n^3/3$ operations.
- The big formula sums $n!$ signed products, one entry per row and column; signs come from the parity of inversions. Cofactor expansion along any row or column groups these terms.
- $A^{-1} = C^T/\det A$ and Cramer's rule $x_j = \det B_j/\det A$ are theoretical tools, not numerical methods.
- $|\det A|$ is the volume of the box spanned by the rows or columns; the sign is orientation; Jacobian determinants scale volumes in changes of variables.
- In computing: use log-determinants, never judge near-singularity by $|\det A|$, and recognise determinants in spanning tree counts and matching tests.

# Sources
- MIT 18.06SC Linear Algebra, Fall 2011 (Gilbert Strang), Unit II, sessions *Properties of determinants*, *Determinant formulas and cofactors*, and *Cramer's rule, inverse matrix and volume*: lecture videos, summary notes, problem-solving videos and exercises with solutions. https://ocw.mit.edu/18-06SCF11
- MIT 18.06 course page (current notes and past exams). https://web.mit.edu/18.06/www/
- Gilbert Strang, *Introduction to Linear Algebra* (5th edition), Chapter 5: sections 5.1 (the properties of determinants), 5.2 (permutations and cofactors) and 5.3 (Cramer's rule, inverses and volumes).
- Sheldon Axler, *Linear Algebra Done Right* (4th edition), Chapter 9: 9A (bilinear forms), 9B (alternating multilinear forms) and 9C (determinants, including the product rule and the volume interpretation). https://linear.axler.net/
- 3Blue1Brown, *Essence of Linear Algebra*, chapter 6 (the determinant as an area scale factor) and chapter 12 (Cramer's rule, explained geometrically). https://3blue1brown.com/topics/linear-algebra
- Deisenroth, Faisal and Ong, *Mathematics for Machine Learning*, Chapter 4, section 4.1 (determinant and trace) and section 6.7 (change of variables and the Jacobian determinant in probability). https://mml-book.com
- MIT 18.065 *Matrix Methods in Data Analysis, Signal Processing and Machine Learning* (Strang, 2018), for the numerical view of determinants through LU and singular values. https://ocw.mit.edu/courses/18-065-matrix-methods-in-data-analysis-signal-processing-and-machine-learning-spring-2018/
- Every determinant, cofactor, adjugate, Cramer's rule solution, permutation sign, tridiagonal value, spanning tree count, Jacobian and question answer in this lesson was checked in Python with SymPy, and both code blocks were run and print the outputs shown (NumPy for the floating-point examples).

# Retrieval
Q: What are the three defining properties of the determinant?
A: $\det I = 1$; exchanging two rows reverses the sign; the determinant is linear in each row separately.

Q: Why does a matrix with two equal rows have determinant 0?
A: Exchanging those rows leaves the matrix unchanged but flips the sign, so $\det A = -\det A$.

Q: Which row operation leaves the determinant unchanged?
A: Subtracting a multiple of one row from another row.

Q: How is $\det A$ obtained from elimination?
A: $(-1)^k$ times the product of the pivots, where $k$ is the number of row exchanges.

Q: What is $\det(tA)$ for an $n \times n$ matrix $A$?
A: $t^n\det A$.

Q: How many terms does the big formula have for an $n \times n$ matrix, and what do they correspond to?
A: $n!$ terms, one for each permutation: one entry from each row and each column, with sign $\operatorname{sgn}(\sigma)$.

Q: How is the sign of a permutation computed quickly?
A: $(-1)^{\text{number of inversions}}$, where an inversion is a pair $i < j$ with $\sigma(i) > \sigma(j)$.

Q: What is the cofactor $C_{ij}$?
A: $(-1)^{i+j}$ times the determinant of $A$ with row $i$ and column $j$ deleted.

Q: State the cofactor formula for the inverse.
A: $A^{-1} = C^T/\det A$, so $(A^{-1})_{ij} = C_{ji}/\det A$.

Q: State Cramer's rule.
A: $x_j = \det B_j/\det A$, where $B_j$ is $A$ with column $j$ replaced by $\mathbf{b}$.

Q: What does $|\det A|$ measure geometrically, and what does its sign mean?
A: The volume of the box spanned by the rows (or columns), the factor by which $A$ scales volumes; a negative sign means orientation is reversed.

Q: What is the Jacobian determinant for polar coordinates?
A: $r$, so $dx\,dy = r\,dr\,d\theta$.

Q: Why is $|\det A|$ a poor test of near-singularity?
A: It scales like $t^n$ with the entries: $0.1I_{100}$ has determinant $10^{-100}$ but condition number 1.

# Questions
::: q mcq d1 id=det-01 sec=1
For a square matrix $A$, which statement is equivalent to $\det A \ne 0$?
- [ ] $A$ is symmetric
- [x] $A$ is invertible
- [ ] All entries of $A$ are non-zero
- [ ] $A$ has a positive trace
--- explanation
$\det A = 0$ exactly when $A$ is singular (property 8). Symmetric matrices can be singular, a matrix with all entries 1 is singular although none is zero, and the trace is unrelated.
:::

::: q mcq d1 id=det-02 sec=2 kind=detail
Which of these is **not** one of the three defining properties of the determinant?
- [ ] $\det I = 1$
- [ ] Exchanging two rows reverses the sign
- [ ] The determinant is linear in each row when the other rows are fixed
- [x] $\det(A + B) = \det A + \det B$
--- explanation
The determinant is linear in one row at a time, not in the whole matrix: $\det(I + I) = 2^n \ne 2$ for $n \ge 2$.
:::

::: q numeric d1 id=det-03 sec=2 answer=15 tol=0
A $3 \times 3$ matrix has determinant 5. Its first row is multiplied by 3 and the other rows are unchanged. What is the new determinant?
--- explanation
Rule 3a: multiplying one row by 3 multiplies the determinant by 3, giving 15.
:::

::: q numeric d1 id=det-04 sec=3 answer=128 tol=0 kind=detail
A $3 \times 3$ matrix $A$ has $\det A = 16$. Find $\det(2A)$.
--- explanation
Each of the three rows is doubled, so $\det(2A) = 2^3 \times 16 = 128$. The tempting answer 32 forgets that the factor comes out of every row.
:::

::: q numeric d1 id=det-05 sec=3 answer=0.0625 tol=0.0001
With $\det A = 16$ as above, find $\det(A^{-1})$ as a decimal.
--- explanation
$\det A\det A^{-1} = \det I = 1$, so $\det A^{-1} = 1/16 = 0.0625$.
:::

::: q mcq d2 id=det-06 sec=3 kind=detail
Which identity holds for **all** $n \times n$ matrices $A$ and $B$?
- [ ] $\det(A + B) = \det A + \det B$
- [x] $\det(AB) = \det(BA)$
- [ ] $\det(-A) = -\det A$
- [ ] $\det(A^TA) = \det A$
--- explanation
$\det AB = \det A\det B = \det B\det A = \det BA$ even though $AB \ne BA$ in general. $\det(-A) = (-1)^n\det A$, which differs for even $n$. $\det(A^TA) = (\det A)^2$.
:::

::: q mcq d2 id=det-07 sec=3
$Q$ is an orthogonal matrix. What can $\det Q$ be?
- [ ] Only 1
- [x] Only 1 or $-1$
- [ ] Any non-zero number
- [ ] Any number with absolute value at most 1
--- explanation
$Q^TQ = I$ gives $(\det Q)^2 = 1$. Rotations give $+1$ and reflections $-1$, so both occur.
:::

::: q numeric d2 id=det-08 sec=4 answer=1 tol=0
Compute $\det\begin{pmatrix} 1 & 2 & 3 \\ 2 & 5 & 7 \\ 3 & 7 & 11 \end{pmatrix}$ by elimination.
--- explanation
Row 2 minus $2 \times$ row 1 gives $(0, 1, 1)$; row 3 minus $3 \times$ row 1 gives $(0, 1, 2)$; then row 3 minus row 2 gives $(0, 0, 1)$. Pivots $1, 1, 1$, no exchanges: $\det = 1$.
:::

::: q numeric d2 id=det-09 sec=4 answer=-16 tol=0 kind=detail
Elimination on a $3 \times 3$ matrix uses exactly one row exchange and produces pivots $2$, $3$ and $\tfrac83$. What is the determinant?
--- explanation
$(-1)^1 \times 2 \times 3 \times \tfrac83 = -16$. Without the exchange this would be the running example's $+16$.
:::

::: q mcq d2 id=det-10 sec=4 kind=detail
Roughly how many multiplications does elimination need to compute the determinant of an $n \times n$ matrix?
- [ ] About $n^2$
- [x] About $n^3/3$
- [ ] About $n!$
- [ ] About $2^n$
--- explanation
Elimination costs about $\tfrac13 n^3$. The $n!$ figure is the big formula's number of terms, which is why it is never used numerically.
:::

::: q numeric d1 id=det-11 sec=5 answer=120 tol=0
How many terms does the big formula have for a $5 \times 5$ matrix?
--- explanation
One term per permutation of 5 columns: $5! = 120$.
:::

::: q mcq d2 id=det-12 sec=5 kind=detail
What is the sign of the permutation $\sigma = (3, 1, 4, 2)$, that is $\sigma(1) = 3$, $\sigma(2) = 1$, $\sigma(3) = 4$, $\sigma(4) = 2$?
- [ ] $+1$, because it has 2 inversions
- [x] $-1$, because it has 3 inversions
- [ ] $+1$, because it has 4 inversions
- [ ] $-1$, because it has 1 inversion
--- explanation
The out-of-order pairs of values are $(3, 1)$, $(3, 2)$ and $(4, 2)$: three inversions, odd, so the sign is $-1$.
:::

::: q mcq d2 id=det-13 sec=5
Why is the determinant of an integer matrix always an integer?
- [ ] Because elimination only uses integers
- [x] Because the big formula is a sum of signed products of entries
- [ ] Because the pivots are integers
- [ ] It is not: it can be any rational number
--- explanation
Each term of the big formula is $\pm$ a product of entries, an integer. Elimination passes through fractions (the running example had a pivot $\tfrac83$), so it does not show this.
:::

::: q numeric d2 id=det-14 sec=6 answer=-8 tol=0
Find the cofactor $C_{12}$ of $\begin{pmatrix} 1 & 4 & 2 \\ 3 & 0 & 5 \\ 2 & 1 & 6 \end{pmatrix}$.
--- explanation
Delete row 1 and column 2: $\begin{vmatrix} 3 & 5 \\ 2 & 6 \end{vmatrix} = 18 - 10 = 8$. The sign is $(-1)^{1+2} = -1$, so $C_{12} = -8$.
:::

::: q numeric d2 id=det-15 sec=6 answer=10 tol=0
Let $D_n$ be the determinant of the $n \times n$ tridiagonal matrix with 2 on the diagonal and $-1$ immediately above and below it. Find $D_9$.
--- explanation
The cofactor recurrence $D_n = 2D_{n-1} - D_{n-2}$ with $D_1 = 2$, $D_2 = 3$ gives $D_n = n + 1$, so $D_9 = 10$.
:::

::: q mcq d1 id=det-16 sec=6 kind=detail
What sign is attached to the minor $\det M_{ij}$ in the cofactor $C_{ij}$?
- [ ] Always $+$
- [ ] $(-1)^{i}$
- [x] $(-1)^{i+j}$
- [ ] $(-1)^{ij}$
--- explanation
The chequerboard sign $(-1)^{i+j}$ counts the row and column exchanges needed to bring entry $(i, j)$ to the top left. $(-1)^{ij}$ would make the $(2, 1)$ entry positive, which is wrong.
:::

::: q numeric d1 id=det-17 sec=7 answer=2 tol=0
Use Cramer's rule on $3x + 2y = 7$, $x + 4y = 9$. What is $y$?
--- explanation
$\det A = 10$, $\det B_2 = \begin{vmatrix} 3 & 7 \\ 1 & 9 \end{vmatrix} = 20$, so $y = 2$ (and $x = 1$).
:::

::: q mcq d2 id=det-18 sec=7 kind=detail
In the formula $A^{-1} = \dfrac{1}{\det A}\operatorname{adj}A$, what is the $(i, j)$ entry of $\operatorname{adj}A$?
- [ ] The cofactor $C_{ij}$
- [x] The cofactor $C_{ji}$
- [ ] The minor $\det M_{ij}$
- [ ] The entry $a_{ji}$
--- explanation
The adjugate is the transpose of the cofactor matrix, $C^T$. Forgetting the transpose is the classic error; it matters whenever $A$ is not symmetric.
:::

::: q numeric d2 id=det-19 sec=7 answer=0.5 tol=0.0001
For the running example $A = \begin{pmatrix} 2 & 1 & 3 \\ 4 & 5 & 7 \\ -2 & 3 & 1 \end{pmatrix}$ (with $\det A = 16$), find the $(1, 2)$ entry of $A^{-1}$.
--- explanation
$(A^{-1})_{12} = C_{21}/16$. $C_{21} = -\begin{vmatrix} 1 & 3 \\ 3 & 1 \end{vmatrix} = -(1 - 9) = 8$, so the entry is $8/16 = 0.5$, matching the adjugate in the lesson.
:::

::: q numeric d1 id=det-20 sec=8 answer=5 tol=0
Find the area of the parallelogram with sides $(3, 1)$ and $(1, 2)$.
--- explanation
$|3 \times 2 - 1 \times 1| = 5$, as in the shear picture and the matrix visual.
:::

::: q numeric d2 id=det-21 sec=8 answer=3 tol=0.001
Find the area of the parallelogram in $\mathbb{R}^3$ with sides $(1, 1, 0)$ and $(0, 1, 2)$.
--- explanation
With the sides as columns of $A$, $A^TA = \begin{pmatrix} 2 & 1 \\ 1 & 5 \end{pmatrix}$ has determinant 9, so the area is $\sqrt9 = 3$. The cross product $(2, -2, 1)$ also has length 3.
:::

::: q mcq d2 id=det-22 sec=8 kind=detail
In the change of variables $x = r\cos\theta$, $y = r\sin\theta$, what factor replaces $dx\,dy$?
- [ ] $d r\,d\theta$
- [x] $r\,dr\,d\theta$
- [ ] $r^2\,dr\,d\theta$
- [ ] $\cos\theta\,dr\,d\theta$
--- explanation
The Jacobian determinant is $r\cos^2\theta + r\sin^2\theta = r$, the factor by which the polar map scales small areas.
:::

::: q mcq d3 id=det-23 sec=8
A linear map of the plane sends the unit disc to an ellipse of area $6\pi$ and reverses orientation. What is the determinant of its matrix?
- [ ] $6$
- [x] $-6$
- [ ] $6\pi$
- [ ] $-6\pi$
--- explanation
Areas are scaled by $|\det A|$, and the disc has area $\pi$, so $|\det A| = 6$. Reversed orientation means the sign is negative. The $\pi$ belongs to the area, not the scale factor.
:::

::: q mcq d2 id=det-24 sec=9 kind=detail
The $100 \times 100$ matrix $0.1I$ has determinant $10^{-100}$. What does this tell you about solving $0.1I\,\mathbf{x} = \mathbf{b}$ in floating point?
- [ ] It is hopelessly ill-conditioned
- [x] Nothing bad: its condition number is 1, so the solve is perfectly accurate
- [ ] The matrix is singular to working precision
- [ ] The solution will overflow
--- explanation
The size of a determinant scales with $t^n$ and says nothing about near-singularity; the condition number is 1. Underflow of the determinant itself is a reason to use `slogdet`, not a problem with the system.
:::

::: q numeric d2 id=det-25 sec=9 answer=16 tol=0
Using the matrix-tree theorem, how many spanning trees does the complete graph $K_4$ have?
--- explanation
The reduced Laplacian is the $3 \times 3$ matrix with 3 on the diagonal and $-1$ elsewhere, whose determinant is 16, matching Cayley's formula $4^{4-2} = 16$.
:::

::: q mcq d2 id=det-26 sec=10
An exam asks for all $x$ making $\begin{pmatrix} x & 1 & 1 \\ 1 & x & 1 \\ 1 & 1 & x \end{pmatrix}$ singular. Which first observation is most useful?
- [ ] Expand by the big formula immediately
- [x] At $x = 1$ all rows are equal, and every row sums to $x + 2$, suggesting the factors $(x - 1)$ and $(x + 2)$
- [ ] Compute the inverse by cofactors
- [ ] Since the matrix is symmetric its determinant is positive
--- explanation
Spotting factors (worked example 2) gives $(x + 2)(x - 1)^2$ quickly, so $x = 1$ or $x = -2$. Symmetric matrices can have any sign of determinant.
:::

::: q written d2 id=det-27 sec=3 marks=4
Using only the three defining properties, prove that (a) a matrix with two equal rows has determinant 0, and (b) subtracting a multiple of one row from another row leaves the determinant unchanged.
--- markscheme
- M1 (a) Exchanges the two equal rows and notes the matrix is unchanged.
- A1 (a) Rule 2 gives $\det A = -\det A$, so $\det A = 0$.
- M1 (b) Uses linearity in the changed row to split $\det(\ldots, \mathbf{r}_j - \ell\mathbf{r}_i, \ldots)$ into $\det(\ldots, \mathbf{r}_j, \ldots) - \ell\det(\ldots, \mathbf{r}_i, \ldots)$.
- A1 (b) The second determinant has two equal rows, so is 0 by (a); concludes.
--- model
(a) Let rows $i$ and $j$ of $A$ be equal. Exchanging them gives the same matrix $A$, but by rule 2 the determinant changes sign, so $\det A = -\det A$, hence $2\det A = 0$ and $\det A = 0$.

(b) Replace row $j$ by $\mathbf{r}_j - \ell\mathbf{r}_i$ ($i \ne j$). By linearity in row $j$ (rules 3a and 3b), the new determinant equals $\det A - \ell\det A'$, where $A'$ is $A$ with row $j$ replaced by $\mathbf{r}_i$. $A'$ has rows $i$ and $j$ equal, so $\det A' = 0$ by (a). Hence the determinant is unchanged. $\blacksquare$
--- explanation
Linearity applies to one row with the others fixed, which is exactly the situation in (b).
:::

::: q written d3 id=det-28 sec=6 marks=5
Let $D_n$ be the determinant of the $n \times n$ tridiagonal matrix with 2 on the diagonal and $-1$ immediately above and below. Prove that $D_n = 2D_{n-1} - D_{n-2}$ for $n \ge 3$, and hence that $D_n = n + 1$.
--- markscheme
- M1 Expands along row 1: $D_n = 2D_{n-1} - (-1)\det(\text{minor } M_{12})$, with correct cofactor sign.
- M1 Expands the minor $M_{12}$ down its first column, whose only non-zero entry is $-1$.
- A1 Obtains $\det M_{12} = -D_{n-2}$ and hence $D_n = 2D_{n-1} - D_{n-2}$.
- B1 $D_1 = 2$, $D_2 = 3$.
- A1 Proves $D_n = n + 1$ by induction (or by solving the recurrence).
--- model
Expand along row 1, whose non-zero entries are $a_{11} = 2$ and $a_{12} = -1$: $D_n = 2C_{11} + (-1)C_{12}$. Here $C_{11} = D_{n-1}$ (deleting row 1 and column 1 leaves the same pattern of size $n - 1$). The minor $M_{12}$ (delete row 1, column 2) has first column $(-1, 0, \ldots, 0)^T$, and deleting its first row and column leaves the pattern of size $n - 2$, so $\det M_{12} = -D_{n-2}$ and $C_{12} = (-1)^{1+2}(-D_{n-2}) = D_{n-2}$. Hence $D_n = 2D_{n-1} - D_{n-2}$.

$D_1 = 2$ and $D_2 = 4 - 1 = 3$. Suppose $D_{k} = k + 1$ for $k = n - 1$ and $k = n - 2$. Then $D_n = 2n - (n - 1) = n + 1$. By strong induction, $D_n = n + 1$ for all $n \ge 1$. $\blacksquare$
--- explanation
The same method gives Fibonacci numbers for the tridiagonal matrix with 1 on the diagonal, 1 above and $-1$ below.
:::

::: q written d3 id=det-29 sec=8 marks=5
Let $A$ be an invertible $n \times n$ matrix with columns $\mathbf{a}_1, \ldots, \mathbf{a}_n$, and let $A = QR$ be its Gram–Schmidt factorisation. Show that $|\det A| = r_{11}r_{22}\cdots r_{nn}$, and explain why this product is the volume of the box spanned by the columns.
--- markscheme
- M1 Uses $\det A = \det Q\det R$ (product rule).
- B1 $\det Q = \pm 1$ because $Q^TQ = I$.
- A1 $\det R = r_{11}\cdots r_{nn}$ (triangular) and $r_{jj} > 0$, giving $|\det A| = r_{11}\cdots r_{nn}$.
- M1 Identifies $r_{jj}$ as the length of the component of $\mathbf{a}_j$ perpendicular to $\mathbf{a}_1, \ldots, \mathbf{a}_{j-1}$.
- A1 Concludes by "base times height" repeatedly that the product is the volume.
--- model
By the product rule, $\det A = \det Q\det R$. Since $Q^TQ = I$, $(\det Q)^2 = 1$, so $\det Q = \pm 1$. $R$ is upper triangular with positive diagonal entries $r_{jj} = \|\mathbf{A}_j\|$, so $\det R = r_{11}\cdots r_{nn} > 0$ and $|\det A| = r_{11}\cdots r_{nn}$.

In Gram–Schmidt, $\mathbf{A}_j$ is the part of $\mathbf{a}_j$ perpendicular to the span of $\mathbf{a}_1, \ldots, \mathbf{a}_{j-1}$, so $r_{jj}$ is the height of $\mathbf{a}_j$ above the $(j - 1)$-dimensional base spanned by the earlier columns. The volume of the box spanned by the first $j$ columns is (volume of the base) $\times$ (height), so by induction the volume of the full box is $r_{11}r_{22}\cdots r_{nn} = |\det A|$. $\blacksquare$
--- explanation
This is the second proof in the volume section; it connects determinants to the previous lesson and explains why $\det(A^TA) = \det(R^TR)$ is a squared volume even for rectangular $A$.
:::
