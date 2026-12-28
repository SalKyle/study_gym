---
id: afm.matrices.determinants-and-inverses
title: Determinants and inverses
version: 1
updated: 2026-12-28
minutes: 120
---
# Objectives
- Calculate the determinant of a $2 \times 2$ matrix, derive it as the signed area scale factor of the transformation, and explain what a negative determinant means for orientation.
- Define the inverse of a square matrix, derive the formula for the inverse of a $2 \times 2$ matrix, and prove that a matrix has an inverse exactly when its determinant is non-zero.
- Explain geometrically what a singular matrix does, and find the values of a parameter that make a matrix singular.
- Calculate the determinant of a $3 \times 3$ matrix by expansion along any row or column using minors and cofactors, interpret it as a signed volume scale factor, and use row and column operations to simplify and factorise determinants.
- Find the inverse of a non-singular $3 \times 3$ matrix by hand, using minors, cofactors and the adjugate, and use it to solve three simultaneous equations.
- Prove and use $\det(AB) = \det A\det B$, $(AB)^{-1} = B^{-1}A^{-1}$ and $\det(A^{-1}) = \frac{1}{\det A}$, and solve matrix equations such as $XA = C$ on the correct side.
- Know when a calculator is allowed and how to set out non-calculator working the way mark schemes reward.

# Prerequisites
- Matrix arithmetic (the previous lesson): orders, the row-by-column product, $I$ and $0$, and the fact that $AB \neq BA$ in general and cancellation fails.
- The columns of a matrix are the images of $\mathbf{i}$, $\mathbf{j}$ (and $\mathbf{k}$): this lesson uses that view constantly.
- Areas of triangles and parallelograms, and solving quadratic equations by factorising.
- The identity $A^2 = (\operatorname{tr}A)A - (\det A)I$ for $2 \times 2$ matrices, from the previous lesson, is useful but not essential.

# Why determinants and inverses matter
The previous lesson left two awkward holes in matrix algebra. You cannot divide by a matrix, and you cannot cancel: $AB = AC$ does not imply $B = C$. For numbers, both problems are solved by the reciprocal: to solve $5x = 15$ you multiply by $\frac15$, the number that undoes multiplication by 5. This lesson finds the matrix version, the **inverse** $A^{-1}$, the matrix that undoes $A$, and the single number that decides whether it exists, the **determinant** $\det A$.

**The central idea.** A $2 \times 2$ matrix transforms the plane. Some transformations can be undone: a rotation by a rotation back, an enlargement by a reduction, a shear by the opposite shear. Others cannot: the matrix $\begin{pmatrix} 1 & 2 \\ 2 & 4\end{pmatrix}$ sends every point onto the line $y = 2x$, and once you know only where a point landed on that line you cannot tell where it started. The determinant measures **how much the transformation scales area**. If it scales area by a non-zero factor, nothing has been squashed flat and the transformation can be reversed. If it scales area by 0, the plane has been flattened onto a line or a point, information has been destroyed, and no inverse exists. That is the whole story of this lesson, told first for $2 \times 2$ matrices and then for $3 \times 3$ matrices, where "area" becomes "volume".

**Why it is worth the effort.** With inverses, matrix equations can be solved like ordinary ones. Three simultaneous equations in three unknowns become a single equation $A\mathbf{x} = \mathbf{b}$, solved in one line by $\mathbf{x} = A^{-1}\mathbf{b}$. A transformation can be reversed to find which point maps to a given image. And the determinant becomes a test: $\det A = 0$ is the condition behind singular systems of equations, behind eigenvalues ($\det(A - \lambda I) = 0$), and behind the geometry of planes that fail to meet in a point.

**Where it is examined.** The Department for Education subject content, reproduced by AQA 7367 as statements C5, C6 and C9, requires you to "calculate determinants of $2 \times 2$ and $3 \times 3$ matrices and interpret as scale factors, including the effect on orientation", to "understand and use singular and non-singular matrices; properties of inverse matrices", and to "calculate and use the inverse of non-singular $2 \times 2$ matrices and $3 \times 3$ matrices"; AQA also requires "factorisation of determinants using row and column operations". Edexcel 9FM0 covers the same in Core Pure topic 3 (statements 3.5 and 3.6), and OCR H245 in section 4.03, where it states that you must find $3 \times 3$ determinants and inverses "with and without a calculator", use $\det(AB) = \det A \det B$ and use "simple properties" such as $(AB)^{-1} = B^{-1}A^{-1}$. Typical questions: find the values of $k$ for which a matrix is singular; find an inverse in terms of $k$; find the area of the image of a shape; prove a property of inverses; find a $3 \times 3$ inverse and use it to solve a system.

**Beyond the exam.** Determinants appear wherever a change of variables stretches space: the Jacobian determinant in multivariable integration (Cambridge Part IA), the cross product, the volume of a parallelepiped, and the test for whether a set of vectors is independent. Inverse matrices are how computer graphics undo a camera transformation to work out which object you clicked on. In numerical computing, though, explicit inverses are rarely formed for big matrices, because elimination is faster and more accurate; you will meet that idea in the systems-of-equations lesson.

**Pause and predict.** The matrix $\begin{pmatrix} 3 & 0 \\ 0 & 2\end{pmatrix}$ stretches by 3 horizontally and by 2 vertically. By what factor does it multiply areas, and what matrix undoes it? (Answer: areas are multiplied by $3 \times 2 = 6$, and $\begin{pmatrix} \frac13 & 0 \\ 0 & \frac12\end{pmatrix}$ undoes it.)

# The 2×2 determinant as a scale factor
**Definition.** The determinant of $A = \begin{pmatrix} a & b \\ c & d\end{pmatrix}$ is
$$\det A = |A| = \begin{vmatrix} a & b \\ c & d\end{vmatrix} = ad - bc.$$
"Leading diagonal product minus the other diagonal product." For example $\det\begin{pmatrix} 5 & 3 \\ 4 & 2\end{pmatrix} = 10 - 12 = -2$ and $\det\begin{pmatrix} 4 & -3 \\ 2 & 5\end{pmatrix} = 20 - (-6) = 26$. The vertical bars $|A|$ are a common notation; they do **not** mean modulus, and a determinant can be negative.

**Where the formula comes from: area.** The matrix sends the unit square, with corners $(0, 0)$, $(1, 0)$, $(1, 1)$, $(0, 1)$, to the parallelogram spanned by its columns $(a, c)$ and $(b, d)$. Take the case where all four entries are positive and the column $(a, c)$ lies below $(b, d)$, as in the figure. The parallelogram sits inside a rectangle of width $a + b$ and height $c + d$. The rest of the rectangle is two triangles of area $\frac12ac$, two triangles of area $\frac12bd$, and two small rectangles of area $bc$. So
$$\text{area of parallelogram} = (a + b)(c + d) - ac - bd - 2bc = ad - bc.$$

::: viz svg | The unit square is sent to the parallelogram spanned by the columns $(a, c) = (3, 1)$ and $(b, d) = (1, 2)$. Remove the two pairs of triangles and the two small rectangles from the big $4 \times 3$ rectangle: $12 - 3 - 2 - 2 = 5 = ad - bc$. Notice that the corner opposite the origin is $(a + b, c + d) = (4, 3)$, the sum of the columns.
<svg viewBox="0 0 220 170" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12">
<g fill="none" stroke="currentColor" stroke-width="1">
<rect x="20" y="20" width="160" height="120" stroke-dasharray="4 3"/>
<line x1="140" y1="140" x2="140" y2="100" stroke-dasharray="2 3"/><line x1="140" y1="100" x2="180" y2="100" stroke-dasharray="2 3"/>
<line x1="20" y1="60" x2="60" y2="60" stroke-dasharray="2 3"/><line x1="60" y1="60" x2="60" y2="20" stroke-dasharray="2 3"/>
</g>
<polygon points="20,140 140,100 180,20 60,60" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="2"/>
<g fill="currentColor">
<circle cx="20" cy="140" r="3"/><circle cx="140" cy="100" r="3"/><circle cx="60" cy="60" r="3"/><circle cx="180" cy="20" r="3"/>
<text x="144" y="116">(a, c) = (3, 1)</text><text x="64" y="74">(b, d) = (1, 2)</text><text x="150" y="14">(4, 3)</text>
<text x="4" y="156">O</text><text x="90" y="94">area 5</text>
<text x="70" y="134" font-size="10">½ac</text><text x="150" y="70" font-size="10">½bd</text>
<text x="28" y="40" font-size="10">bc</text><text x="155" y="125" font-size="10">bc</text>
</g>
</svg>
:::

Since every shape can be approximated by tiny squares, and the transformation scales every tiny square by the same factor, **the transformation multiplies every area by $|ad - bc|$**:
$$\text{area of image} = |\det A| \times \text{area of object}.$$
So the triangle with area 6 square units, transformed by $\begin{pmatrix} 5 & 3 \\ 4 & 2\end{pmatrix}$, has an image of area $|-2| \times 6 = 12$.

**The sign: orientation.** Why is the determinant $ad - bc$ and not its absolute value? Because the sign carries information. In the figure, turning anticlockwise from the first column $(a, c)$ you reach the second column $(b, d)$ through less than half a turn, just as turning anticlockwise from $\mathbf{i}$ you reach $\mathbf{j}$. The transformation keeps the **orientation** of the plane, and $ad - bc > 0$. If you swap the columns, so that the image of $\mathbf{i}$ is above the image of $\mathbf{j}$, the determinant becomes $bc - ad < 0$, and the plane has been flipped over, as if reflected. So:
- $\det A > 0$: areas scaled by $\det A$, orientation preserved (a shape traced anticlockwise has its image traced anticlockwise).
- $\det A < 0$: areas scaled by $|\det A|$, orientation reversed (the image is a mirror image).
- $\det A = 0$: areas sent to zero; the plane is squashed onto a line or a point.

Check with familiar transformations. A rotation $\begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta\end{pmatrix}$ has determinant $\cos^2\theta + \sin^2\theta = 1$: same area, same orientation. A reflection in the $x$-axis, $\begin{pmatrix} 1 & 0 \\ 0 & -1\end{pmatrix}$, has determinant $-1$: same area, orientation reversed. An enlargement by scale factor $k$, $kI$, has determinant $k^2$: lengths times $k$, so areas times $k^2$. A shear $\begin{pmatrix} 1 & k \\ 0 & 1\end{pmatrix}$ has determinant 1: shears slide layers along without changing area, like pushing a pack of cards sideways.

**The hardest idea, a second way.** If the area derivation feels like a trick for one particular picture, here is an algebraic view that works in every case. Ask what properties "signed area of the parallelogram spanned by $\mathbf{u}$ and $\mathbf{v}$", call it $D(\mathbf{u}, \mathbf{v})$, must have. (1) $D(\mathbf{i}, \mathbf{j}) = 1$, the unit square. (2) $D(\mathbf{u}, \mathbf{u}) = 0$: a flat parallelogram has no area. (3) $D$ is linear in each vector: stretching one side by $k$ multiplies the area by $k$, and shearing one side along the other does not change it. From these three rules alone,
$$D\left(a\mathbf{i} + c\mathbf{j},\; b\mathbf{i} + d\mathbf{j}\right) = ab\,D(\mathbf{i}, \mathbf{i}) + ad\,D(\mathbf{i}, \mathbf{j}) + cb\,D(\mathbf{j}, \mathbf{i}) + cd\,D(\mathbf{j}, \mathbf{j}) = ad - bc,$$
because $D(\mathbf{i}, \mathbf{i}) = D(\mathbf{j}, \mathbf{j}) = 0$, and $D(\mathbf{j}, \mathbf{i}) = -D(\mathbf{i}, \mathbf{j}) = -1$ (expand $D(\mathbf{i} + \mathbf{j}, \mathbf{i} + \mathbf{j}) = 0$ to see that swapping the two vectors changes the sign). So $ad - bc$ is **the only possible** formula for signed area. This is also the definition that generalises to $3 \times 3$ and beyond.

Explore it on the grid. The readout gives the determinant and says when orientation is flipped.

::: viz matrix a=2 b=1 c=1 d=2 | The matrix starts as $\begin{pmatrix} 2 & 1 \\ 1 & 2\end{pmatrix}$, with determinant $4 - 1 = 3$: the shaded image of the unit square has area 3. Drag $b$ slowly from 1 up towards 3 and watch the second arrow swing round to the first: the area shrinks, and at $b = 4$ it would be zero (the slider stops at 3, so instead set $a = 1$, $b = 2$, $c = 1$, $d = 2$ to see a determinant of 0, with both arrows on one line). Now set $a = 1$, $b = 2$, $c = 2$, $d = 1$: the arrows have crossed over, the determinant is $-3$, and the readout says orientation is flipped.
:::

**Pause and predict.** What is the determinant of the enlargement $\begin{pmatrix} -2 & 0 \\ 0 & -2\end{pmatrix}$, and is orientation reversed? (Answer: $4$. It is an enlargement with scale factor $-2$, which is a rotation through $180°$ followed by an enlargement by 2. A half turn preserves orientation, so the determinant is positive even though both diagonal entries are negative.)

# Inverting a 2×2 matrix
**Definition.** A square matrix $A$ is **invertible** (or **non-singular**) if there is a matrix $A^{-1}$, of the same order, with
$$AA^{-1} = A^{-1}A = I.$$
Then $A^{-1}$ is called the **inverse** of $A$. As a transformation, $A^{-1}$ undoes $A$: if $A$ sends $\mathbf{x}$ to $\mathbf{y}$ then $A^{-1}$ sends $\mathbf{y}$ back to $\mathbf{x}$, since $A^{-1}\mathbf{y} = A^{-1}A\mathbf{x} = I\mathbf{x} = \mathbf{x}$.

**An inverse is unique.** If $X$ and $Y$ were both inverses of $A$, then
$$X = XI = X(AY) = (XA)Y = IY = Y,$$
using associativity in the middle. So we can speak of **the** inverse. The same argument shows something stronger: if $XA = I$ and $AY = I$, then $X = Y$, so a left inverse and a right inverse must agree.

**Deriving the formula.** We want $\begin{pmatrix} p & q \\ r & s\end{pmatrix}$ with $\begin{pmatrix} a & b \\ c & d\end{pmatrix}\begin{pmatrix} p & q \\ r & s\end{pmatrix} = I$. Rather than solve four equations blindly, try the matrix obtained by **swapping the diagonal entries and negating the off-diagonal ones**:
$$\begin{pmatrix} a & b \\ c & d\end{pmatrix}\begin{pmatrix} d & -b \\ -c & a\end{pmatrix} = \begin{pmatrix} ad - bc & -ab + ba \\ cd - dc & -cb + da\end{pmatrix} = (ad - bc)I.$$
Multiplying in the other order gives the same, $(ad - bc)I$, as you should check. So, provided $ad - bc \neq 0$, dividing by it gives the inverse:
$$\boxed{\;A^{-1} = \frac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a\end{pmatrix} = \frac{1}{\det A}\begin{pmatrix} d & -b \\ -c & a\end{pmatrix}\;}$$
In words: **swap** $a$ and $d$, **negate** $b$ and $c$, **divide** by the determinant.

For example, $A = \begin{pmatrix} 3 & 5 \\ 1 & 2\end{pmatrix}$ has $\det A = 6 - 5 = 1$, so $A^{-1} = \begin{pmatrix} 2 & -5 \\ -1 & 3\end{pmatrix}$. Check: $\begin{pmatrix} 3 & 5 \\ 1 & 2\end{pmatrix}\begin{pmatrix} 2 & -5 \\ -1 & 3\end{pmatrix} = \begin{pmatrix} 6 - 5 & -15 + 15 \\ 2 - 2 & -5 + 6\end{pmatrix} = I$. Checking by multiplying back is quick and catches nearly every slip; do it whenever time allows.

**Why $\det A = 0$ means no inverse.** We have shown: if $\det A \neq 0$, an inverse exists. Conversely, suppose $\det A = 0$ and, for contradiction, that $A^{-1}$ exists. From the calculation above, $A\begin{pmatrix} d & -b \\ -c & a\end{pmatrix} = 0$. Multiply on the left by $A^{-1}$: $\begin{pmatrix} d & -b \\ -c & a\end{pmatrix} = 0$, so $a = b = c = d = 0$ and $A = 0$. But the zero matrix certainly has no inverse ($0X = 0 \neq I$), a contradiction. So
$$A \text{ is invertible} \iff \det A \neq 0.$$
Geometrically this is the central idea again: a transformation with $\det A = 0$ squashes the plane flat, many points land in the same place, and no transformation can send each of them back to where it came from.

**Using the inverse to solve equations.** To find the point $\mathbf{x}$ that $A$ sends to a given $\mathbf{y}$, multiply $A\mathbf{x} = \mathbf{y}$ on the **left** by $A^{-1}$: $\mathbf{x} = A^{-1}\mathbf{y}$. A pair of simultaneous equations is exactly this. The system $3x + 5y = 11$, $x + 2y = 4$ is $\begin{pmatrix} 3 & 5 \\ 1 & 2\end{pmatrix}\begin{pmatrix} x \\ y\end{pmatrix} = \begin{pmatrix} 11 \\ 4\end{pmatrix}$, so
$$\begin{pmatrix} x \\ y\end{pmatrix} = \begin{pmatrix} 2 & -5 \\ -1 & 3\end{pmatrix}\begin{pmatrix} 11 \\ 4\end{pmatrix} = \begin{pmatrix} 22 - 20 \\ -11 + 12\end{pmatrix} = \begin{pmatrix} 2 \\ 1\end{pmatrix}.$$
Check: $3(2) + 5(1) = 11$ and $2 + 2 = 4$.

**Inverses from a matrix equation.** If you know $A^2 = pA + qI$ with $q \neq 0$, rearrange to $A(A - pI) = qI$, so $A^{-1} = \frac1q(A - pI)$. For $A = \begin{pmatrix} 2 & 1 \\ 1 & 2\end{pmatrix}$, which satisfies $A^2 = 4A - 3I$ (trace 4, determinant 3), $A(4I - A) = 3I$ gives $A^{-1} = \frac13(4I - A) = \frac13\begin{pmatrix} 2 & -1 \\ -1 & 2\end{pmatrix}$, agreeing with the formula. Exam questions often say "hence find $A^{-1}$" after such an identity, and "hence" means you must use it.

**Pause and predict.** What is the inverse of the rotation $R_\theta = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta\end{pmatrix}$, and does it make sense? (Answer: $\det R_\theta = 1$, so $R_\theta^{-1} = \begin{pmatrix} \cos\theta & \sin\theta \\ -\sin\theta & \cos\theta\end{pmatrix} = R_{-\theta}$: the inverse of a rotation through $\theta$ is a rotation through $-\theta$.)

# Singular matrices
**Definition.** A square matrix with determinant 0 is **singular**; one with non-zero determinant is **non-singular**. Singular matrices have no inverse.

**What a singular $2 \times 2$ matrix does.** If $ad - bc = 0$ then the columns $(a, c)$ and $(b, d)$ are parallel (one is a multiple of the other, or one is zero). Every image $A\begin{pmatrix} x \\ y\end{pmatrix} = x\begin{pmatrix} a \\ c\end{pmatrix} + y\begin{pmatrix} b \\ d\end{pmatrix}$ is a combination of the columns, so every image lies on the single line through the origin in that common direction (or, if $A = 0$, at the origin). For $A = \begin{pmatrix} 1 & 2 \\ 2 & 4\end{pmatrix}$, both columns are multiples of $\begin{pmatrix} 1 \\ 2\end{pmatrix}$, so the whole plane is sent onto the line $y = 2x$. A whole line of points lands on each image point: here every point on the line $x + 2y = c$ is sent to $c\begin{pmatrix} 1 \\ 2\end{pmatrix}$. That is why no inverse can exist, and also why singular matrices are the zero divisors of the previous lesson: if $AB = 0$ with $B \neq 0$, then $A$ cannot be invertible, because otherwise $B = A^{-1}AB = A^{-1}0 = 0$.

**Finding when a matrix is singular.** Questions often put a parameter in a matrix and ask for which values it is singular. Write the determinant as a polynomial in the parameter and solve "determinant $= 0$". For $M = \begin{pmatrix} k & 2 \\ 3 & k - 1\end{pmatrix}$,
$$\det M = k(k - 1) - 6 = k^2 - k - 6 = (k - 3)(k + 2),$$
so $M$ is singular when $k = 3$ or $k = -2$, and non-singular for every other $k$. When the question asks for the inverse "in terms of $k$", you must state the excluded values: $M^{-1} = \frac{1}{(k - 3)(k + 2)}\begin{pmatrix} k - 1 & -2 \\ -3 & k\end{pmatrix}$ for $k \neq 3, -2$.

The graph below plots the determinant of $\begin{pmatrix} x & 2 \\ 3 & x + c\end{pmatrix}$ against $x$, where $c$ is a constant you control. With $c = -1$ this is the matrix $M$ above, with $x$ playing the part of $k$.

::: viz plot x=-6:6 y=-10:12 | The determinant $x(x + c) - 6$ of $\begin{pmatrix} x & 2 \\ 3 & x + c\end{pmatrix}$, as a function of the entry $x$. At $c = -1$ the parabola crosses the axis at $x = 3$ and $x = -2$: those are the two values that make the matrix singular. Drag $c$ anywhere from $-5$ to $5$ and notice that the curve always crosses the axis exactly twice. Why? The discriminant of $x^2 + cx - 6$ is $c^2 + 24 > 0$, so there are always exactly two singular values, one positive and one negative (their product is $-6$).
y = x*(x + c) - 6
param c = -1 [-5, 5]
:::

**Singular matrices and equations.** If $A$ is singular, $A\mathbf{x} = \mathbf{y}$ has either no solutions (when $\mathbf{y}$ is off the image line) or infinitely many (when it is on it). In the $2 \times 2$ case this is the familiar picture of two parallel lines (no intersection) or the same line twice (infinitely many). The equations $x + 2y = 3$, $2x + 4y = 7$ have matrix $\begin{pmatrix} 1 & 2 \\ 2 & 4\end{pmatrix}$ and no solution; change the 7 to 6 and every point of the line $x + 2y = 3$ is a solution. The $3 \times 3$ version, with planes, is the subject of the systems-of-equations lesson.

**Pause and predict.** For which value of $k$ is $\begin{pmatrix} 2 & k \\ 6 & 9\end{pmatrix}$ singular, and onto which line does it then map the plane? (Answer: $18 - 6k = 0$ gives $k = 3$. The columns are $\begin{pmatrix} 2 \\ 6\end{pmatrix}$ and $\begin{pmatrix} 3 \\ 9\end{pmatrix}$, both multiples of $\begin{pmatrix} 1 \\ 3\end{pmatrix}$, so the plane goes onto $y = 3x$.)

# The 3×3 determinant
**Minors and cofactors.** For a $3 \times 3$ matrix $A = (a_{ij})$, the **minor** $M_{ij}$ of the entry $a_{ij}$ is the determinant of the $2 \times 2$ matrix left when you delete row $i$ and column $j$. The **cofactor** is the minor with a sign attached:
$$C_{ij} = (-1)^{i + j}M_{ij}.$$
The signs follow a chessboard pattern, starting with $+$ in the top left:
$$\begin{pmatrix} + & - & + \\ - & + & - \\ + & - & + \end{pmatrix}.$$
So $C_{11} = +M_{11}$, $C_{12} = -M_{12}$, $C_{23} = -M_{23}$ (since $2 + 3 = 5$ is odd), and $C_{22} = +M_{22}$.

**Definition by expansion.** The determinant of $A$ is found by expanding along the first row: multiply each entry of the row by its cofactor and add.
$$\det A = a_{11}C_{11} + a_{12}C_{12} + a_{13}C_{13} = a_{11}\begin{vmatrix} a_{22} & a_{23} \\ a_{32} & a_{33}\end{vmatrix} - a_{12}\begin{vmatrix} a_{21} & a_{23} \\ a_{31} & a_{33}\end{vmatrix} + a_{13}\begin{vmatrix} a_{21} & a_{22} \\ a_{31} & a_{32}\end{vmatrix}.$$
Notice the minus sign on the middle term: it is the most frequently dropped sign in the whole topic. For example, with $A = \begin{pmatrix} 1 & 2 & 1 \\ 0 & 1 & 2 \\ 1 & 0 & 2\end{pmatrix}$,
$$\det A = 1\begin{vmatrix} 1 & 2 \\ 0 & 2\end{vmatrix} - 2\begin{vmatrix} 0 & 2 \\ 1 & 2\end{vmatrix} + 1\begin{vmatrix} 0 & 1 \\ 1 & 0\end{vmatrix} = 1(2) - 2(-2) + 1(-1) = 2 + 4 - 1 = 5.$$

**Any row or any column.** A remarkable fact: expanding along **any** row or **any** column, using the cofactors of that row or column, gives the same answer. (The proof is beyond the A-level course; the idea is that every expansion produces the same six products $\pm a_{1p}a_{2q}a_{3r}$, one from each row and each column, with the same signs. You can check it for yourself by writing out all six terms of two different expansions.) This lets you pick the row or column with the most zeros. For the matrix above, column 1 has a zero:
$$\det A = 1\begin{vmatrix} 1 & 2 \\ 0 & 2\end{vmatrix} - 0 + 1\begin{vmatrix} 2 & 1 \\ 1 & 2\end{vmatrix} = 2 + 3 = 5,$$
using the signs $+, -, +$ down the first column. Same answer, less work.

**Volume and orientation.** The columns of $A$ are the images of $\mathbf{i}$, $\mathbf{j}$ and $\mathbf{k}$, so $A$ sends the unit cube to the **parallelepiped** (a slanted box) with those three edges. Its volume is $|\det A|$, and every volume is scaled by the same factor:
$$\text{volume of image} = |\det A| \times \text{volume of object}.$$
The sign again records orientation. A right-handed set of axes ($\mathbf{i}$, $\mathbf{j}$, $\mathbf{k}$ like thumb, first and second fingers of your right hand) goes to another right-handed set when $\det A > 0$ and to a left-handed set, a mirror image, when $\det A < 0$. The reflection in the plane $z = 0$, $\begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & -1\end{pmatrix}$, has determinant $-1$; any rotation about a coordinate axis has determinant $+1$. And $\det A = 0$ means space is squashed flat, onto a plane, a line or the origin.

**Properties that save work.** Each has a one-line reason from the expansion or from the volume picture.
1. **Transpose.** Swapping rows with columns does not change the determinant: $\det(A^{\mathrm{T}}) = \det A$. (Expanding along a row of one is expanding along a column of the other.) So every property of rows below also holds for columns.
2. **A row of zeros** gives determinant 0 (expand along it).
3. **Swapping two rows** multiplies the determinant by $-1$ (orientation is reversed).
4. **Two equal rows** give determinant 0. (Swapping them changes nothing, yet changes the sign, so $\det A = -\det A$, which forces $\det A = 0$.)
5. **Multiplying one row by $k$** multiplies the determinant by $k$ (one edge of the box is stretched by $k$). Hence $\det(kA) = k^3\det A$ for a $3 \times 3$ matrix, since all three rows are multiplied by $k$. (For $2 \times 2$, $\det(kA) = k^2\det A$.)
6. **Adding a multiple of one row to another** does not change the determinant (it is a shear of the box, which preserves volume). This is the most useful property for simplifying.
7. **Triangular matrices.** If every entry below the leading diagonal is zero, the determinant is the product of the diagonal entries (expand down the first column repeatedly).

**Factorising determinants with row and column operations.** Property 6 lets you create zeros, and property 5 lets you take a common factor out of a row or column. Together they factorise determinants with letters in. The classic example:
$$\Delta = \begin{vmatrix} 1 & 1 & 1 \\ a & b & c \\ a^2 & b^2 & c^2\end{vmatrix}.$$
Subtract column 1 from columns 2 and 3 (written $\mathrm{C}_2 \to \mathrm{C}_2 - \mathrm{C}_1$, $\mathrm{C}_3 \to \mathrm{C}_3 - \mathrm{C}_1$), which does not change $\Delta$:
$$\Delta = \begin{vmatrix} 1 & 0 & 0 \\ a & b - a & c - a \\ a^2 & b^2 - a^2 & c^2 - a^2\end{vmatrix} = (b - a)(c - a)\begin{vmatrix} 1 & 0 & 0 \\ a & 1 & 1 \\ a^2 & b + a & c + a\end{vmatrix},$$
taking the factor $b - a$ out of column 2 and $c - a$ out of column 3 (using $b^2 - a^2 = (b - a)(b + a)$). Expanding along the first row, the last determinant is $1 \times \left((c + a) - (b + a)\right) = c - b$. So
$$\Delta = (b - a)(c - a)(c - b) = (a - b)(b - c)(c - a).$$
A useful check before you start: if $a = b$, two columns are equal, so $\Delta = 0$; hence $(a - b)$ must be a factor, and by symmetry so are $(b - c)$ and $(c - a)$. This technique is named in AQA's specification (statement C9); the other boards do not require it, but it is a fast and reliable way to handle any determinant with algebraic entries.

**Pause and predict.** If $\det A = 5$ for a $3 \times 3$ matrix $A$, what is $\det(-A)$? (Answer: $(-1)^3 \times 5 = -5$. For a $2 \times 2$ matrix it would be $(-1)^2 \times 5 = 5$.)

# Inverting a 3×3 matrix
**The formula.** For a non-singular $3 \times 3$ matrix $A$,
$$A^{-1} = \frac{1}{\det A}\operatorname{adj}A,$$
where the **adjugate** (or adjoint) $\operatorname{adj}A$ is the **transpose of the matrix of cofactors**: the cofactor $C_{ij}$ goes in row $j$, column $i$. The recipe has four steps:
1. Find the **matrix of minors**: replace each entry by its minor $M_{ij}$.
2. Apply the chessboard of signs to get the **matrix of cofactors** $C_{ij}$.
3. **Transpose** it (reflect in the leading diagonal) to get $\operatorname{adj}A$.
4. **Divide** by $\det A$, which you can get for free by multiplying the first row of $A$ by the first row of cofactors and adding.

**Why it works.** Look at the product $A\operatorname{adj}A$. Its $(1, 1)$ entry is row 1 of $A$ times column 1 of $\operatorname{adj}A$, which is $a_{11}C_{11} + a_{12}C_{12} + a_{13}C_{13} = \det A$, the expansion along row 1. Every diagonal entry is likewise an expansion along a row, so equals $\det A$. An off-diagonal entry, say $(1, 2)$, is $a_{11}C_{21} + a_{12}C_{22} + a_{13}C_{23}$: row 1 of $A$ combined with the cofactors of row **2**. That is the expansion along row 2 of the matrix obtained by replacing row 2 of $A$ with a copy of row 1, a matrix with two equal rows, so it is 0. Hence
$$A\operatorname{adj}A = (\det A)I,$$
and dividing by $\det A$ gives $A \cdot \frac{\operatorname{adj}A}{\det A} = I$. The $2 \times 2$ formula is the same thing: the cofactors of $\begin{pmatrix} a & b \\ c & d\end{pmatrix}$ are $d, -c, -b, a$, and transposing gives $\begin{pmatrix} d & -b \\ -c & a\end{pmatrix}$.

Work through the recipe once, slowly, with the visual.

::: viz steps | The inverse of $A = \begin{pmatrix} 1 & 2 & 1 \\ 0 & 1 & 2 \\ 1 & 0 & 2\end{pmatrix}$ in four steps. Before each Next, predict the next matrix. Watch the signs in step 2 and the transpose in step 3: those are where most marks are lost.
**Step 1: minors.** Cover the row and column of each entry and find the $2 \times 2$ determinant left. For example $M_{11} = 1 \cdot 2 - 2 \cdot 0 = 2$, $M_{12} = 0 \cdot 2 - 2 \cdot 1 = -2$, $M_{23} = 1 \cdot 0 - 2 \cdot 1 = -2$. All nine: $$\begin{pmatrix} 2 & -2 & -1 \\ 4 & 1 & -2 \\ 3 & 2 & 1\end{pmatrix}.$$
--- step
**Step 2: cofactors.** Apply $\begin{pmatrix} + & - & + \\ - & + & - \\ + & - & +\end{pmatrix}$, changing the sign of the entries in the $-$ positions: $$\begin{pmatrix} 2 & 2 & -1 \\ -4 & 1 & 2 \\ 3 & -2 & 1\end{pmatrix}.$$
--- step
**Determinant, for free.** Row 1 of $A$ times row 1 of cofactors: $1(2) + 2(2) + 1(-1) = 5$. It is non-zero, so the inverse exists.
--- step
**Step 3: transpose** to get the adjugate (rows become columns): $$\operatorname{adj}A = \begin{pmatrix} 2 & -4 & 3 \\ 2 & 1 & -2 \\ -1 & 2 & 1\end{pmatrix}.$$
--- step
**Step 4: divide by the determinant.** $$A^{-1} = \frac15\begin{pmatrix} 2 & -4 & 3 \\ 2 & 1 & -2 \\ -1 & 2 & 1\end{pmatrix}.$$ Check one entry of $AA^{-1}$: row 1 of $A$ with column 1 of $\operatorname{adj}A$ gives $\frac15(2 + 4 - 1) = 1$, and row 1 with column 2 gives $\frac15(-4 + 2 + 2) = 0$. Good.
:::

**Order of steps 2 and 3.** You may transpose first and then find cofactors of the transposed matrix; the result is the same, because the cofactors of $A^{\mathrm{T}}$ are the transposes of the cofactors of $A$. What you must not do is forget the transpose altogether: the matrix of cofactors divided by the determinant is the transpose of the inverse, not the inverse.

**A shortcut that is not one.** Some students try to invert a $3 \times 3$ matrix by "swap and negate" as for $2 \times 2$. There is no such shortcut. The $2 \times 2$ rule is the adjugate method in disguise, and for $3 \times 3$ you need all nine cofactors.

**Pause and predict.** If one row of $A$ is a multiple of another, what will the adjugate method tell you? (Answer: $\det A = 0$, so you cannot divide in step 4: $A$ is singular and has no inverse. Find the determinant first, before the other eight cofactors, whenever singularity is possible.)

# Properties of determinants and inverses
**The product rule.** For square matrices of the same order,
$$\det(AB) = \det A \det B.$$
*Why (geometrically).* $AB$ means "do $B$, then $A$". $B$ scales every area (or volume) by $\det B$, then $A$ scales the result by $\det A$, so the combined scale factor is $\det A\det B$. The signs work too: two orientation reversals make an orientation preserved.

*Proof for $2 \times 2$.* With $A = \begin{pmatrix} a & b \\ c & d\end{pmatrix}$ and $B = \begin{pmatrix} p & q \\ r & s\end{pmatrix}$,
$$\det(AB) = (ap + br)(cq + ds) - (aq + bs)(cp + dr).$$
Expanding, the terms $apcq$ and $brds$ cancel with $aqcp$ and $bsdr$, leaving $apds + brcq - aqdr - bscp = ad(ps - qr) - bc(ps - qr) = (ad - bc)(ps - qr)$. For $3 \times 3$ the same holds; a full proof is beyond the course, and the volume argument is the idea.

Note that there is **no** sum rule: $\det(A + B) \neq \det A + \det B$ in general. With $A = B = I_2$, $\det(2I) = 4$ but $\det I + \det I = 2$.

**Consequences of the product rule.**
- $\det(A^{-1}) = \dfrac{1}{\det A}$, because $\det A\det(A^{-1}) = \det(AA^{-1}) = \det I = 1$. The inverse undoes the scaling.
- $\det(A^n) = (\det A)^n$.
- $AB$ is non-singular **if and only if** both $A$ and $B$ are, since $\det A\det B \neq 0$ exactly when both factors are non-zero.
- Combining with $\det(kA) = k^n\det A$ for an $n \times n$ matrix: if $A$ and $B$ are $3 \times 3$ with $\det A = 4$ and $\det B = -2$, then $\det(3A^2B^{-1}) = 3^3 \times 4^2 \times \frac{1}{-2} = 27 \times 16 \times (-\tfrac12) = -216$.

**The inverse of a product.** If $A$ and $B$ are non-singular matrices of the same order, then
$$(AB)^{-1} = B^{-1}A^{-1}.$$
*Proof.* It is enough to show that $B^{-1}A^{-1}$ multiplied by $AB$ gives $I$ on both sides, because the inverse is unique:
$$(AB)(B^{-1}A^{-1}) = A(BB^{-1})A^{-1} = AIA^{-1} = AA^{-1} = I,$$
$$(B^{-1}A^{-1})(AB) = B^{-1}(A^{-1}A)B = B^{-1}IB = B^{-1}B = I.$$
The order reverses. Think of socks and shoes: you put on socks ($B$) and then shoes ($A$); to undo it you take off the shoes first ($A^{-1}$) and then the socks ($B^{-1}$). The same argument gives $(ABC)^{-1} = C^{-1}B^{-1}A^{-1}$.

**Other properties.** Each follows by checking that the claimed inverse multiplies to $I$:
- $(A^{-1})^{-1} = A$.
- $(kA)^{-1} = \frac1kA^{-1}$ for a non-zero scalar $k$.
- $(A^n)^{-1} = (A^{-1})^n$, often written $A^{-n}$.
- $(A^{\mathrm{T}})^{-1} = (A^{-1})^{\mathrm{T}}$.

**Solving matrix equations: the side matters.** Because multiplication is not commutative, you must multiply by an inverse on the **same side** as the matrix you are removing, on both sides of the equation.
- $AX = C$: multiply on the left by $A^{-1}$: $A^{-1}AX = A^{-1}C$, so $X = A^{-1}C$.
- $XA = C$: multiply on the right by $A^{-1}$: $XAA^{-1} = CA^{-1}$, so $X = CA^{-1}$.
- $ABX = C$: $X = (AB)^{-1}C = B^{-1}A^{-1}C$.
- $AXB = C$: $X = A^{-1}CB^{-1}$.

In general $A^{-1}C \neq CA^{-1}$, so choosing the wrong side gives a wrong answer, not just a different-looking one. Worked example 5 shows the two side by side.

**Cancellation is now allowed, with a condition.** If $A$ is non-singular and $AB = AC$, then multiplying on the left by $A^{-1}$ gives $B = C$. The failure of cancellation in the previous lesson happened precisely because the matrix there was singular.

**Pause and predict.** Is $(A + B)^{-1} = A^{-1} + B^{-1}$? (Answer: no, not even for numbers: $\frac{1}{2 + 2} \neq \frac12 + \frac12$. With $A = B = I$, $(2I)^{-1} = \frac12I$ but $I^{-1} + I^{-1} = 2I$.)

# How determinants and inverses are examined
**Calculators.** Every Further Mathematics paper allows a calculator, and permitted calculators find determinants and inverses of numerical matrices up to $3 \times 3$. OCR's specification lists $3 \times 3$ determinants and inverses "with and without a calculator", and Edexcel's guidance says that "understanding the process of finding the inverse of a matrix is required" while students "should be able to use a calculator". In practice:
- A matrix containing an unknown, such as $k$, must be handled by hand.
- A question that says "show that", "use algebra", or "show your working" needs every step, typically the minors or cofactors, the determinant, the adjugate and the division.
- A purely numerical inverse inside a longer question, such as solving a system, may be found by calculator, but a wrong answer with no working earns nothing, so write down the inverse you are using.

**Question types and a method for each.**
- *"Find the values of $k$ for which $M$ is singular".* Find $\det M$ as a polynomial in $k$, set it equal to 0, solve. For $3 \times 3$, expand along the row or column with the most numbers, or simplify with row operations first.
- *"Find $M^{-1}$ in terms of $k$".* Use the formula, factorise the determinant, and state the excluded values.
- *"The triangle $T$ of area 6 is transformed by $M$; find the area of the image".* Multiply by $|\det M|$. If asked about orientation, use the sign.
- *"Find the point whose image is $(p, q)$".* Solve $M\mathbf{x} = \mathbf{y}$ by $\mathbf{x} = M^{-1}\mathbf{y}$, and check by multiplying.
- *"Prove that $(AB)^{-1} = B^{-1}A^{-1}$" or "show that $\det(A^{-1}) = \frac{1}{\det A}$".* Use the definitions and the product rule, as in the previous section, writing each step.
- *"Solve $XA = C$" and similar.* Decide the side first and say which side you are multiplying on.
- *"Factorise the determinant" (AQA).* Look for a factor by setting two letters equal, then use column or row operations to bring it out.

**Pause and predict.** A question asks you to find the inverse of $\begin{pmatrix} 2 & 0 & 1 \\ 1 & 1 & 0 \\ 0 & 3 & 1\end{pmatrix}$ and then to "hence solve" a system. How much working should you show? (Answer: the inverse by the adjugate method if the question asks you to show it; then write $\mathbf{x} = A^{-1}\mathbf{b}$ and the product. "Hence" means use the inverse, not elimination.)

# Worked examples
::: example d1 | Area, orientation and inverse of a 2 by 2 matrix
Let $A = \begin{pmatrix} 5 & 3 \\ 4 & 2\end{pmatrix}$.
(a) Find $\det A$, and state what the sign tells you about the transformation.
(b) A triangle $T$ has area 6. Find the area of its image under $A$.
(c) Find $A^{-1}$.
(d) Find the point whose image under $A$ is $(1, 2)$.
--- solution
**(a)** $\det A = 5 \times 2 - 3 \times 4 = 10 - 12 = -2$. B1. The determinant is negative, so the transformation reverses orientation. B1

**(b)** Area of image $= |\det A| \times 6 = 2 \times 6 = 12$. M1 A1

**(c)** Swap the leading diagonal, negate the other entries, divide by the determinant:
$$A^{-1} = \frac{1}{-2}\begin{pmatrix} 2 & -3 \\ -4 & 5\end{pmatrix} = \begin{pmatrix} -1 & \tfrac32 \\ 2 & -\tfrac52\end{pmatrix}. \quad \text{M1 A1}$$
Check: $\begin{pmatrix} 5 & 3 \\ 4 & 2\end{pmatrix}\begin{pmatrix} -1 & 1.5 \\ 2 & -2.5\end{pmatrix} = \begin{pmatrix} -5 + 6 & 7.5 - 7.5 \\ -4 + 4 & 6 - 5\end{pmatrix} = I$.

**(d)** If $A\mathbf{x} = \begin{pmatrix} 1 \\ 2\end{pmatrix}$ then
$$\mathbf{x} = A^{-1}\begin{pmatrix} 1 \\ 2\end{pmatrix} = \begin{pmatrix} -1 + 3 \\ 2 - 5\end{pmatrix} = \begin{pmatrix} 2 \\ -3\end{pmatrix}. \quad \text{M1 A1}$$
The point is $(2, -3)$. Check: $A\begin{pmatrix} 2 \\ -3\end{pmatrix} = \begin{pmatrix} 10 - 9 \\ 8 - 6\end{pmatrix} = \begin{pmatrix} 1 \\ 2\end{pmatrix}$.
:::

::: example d2 | A matrix with a parameter
Let $M = \begin{pmatrix} k & 3 \\ 2 & k - 5\end{pmatrix}$.
(a) Find the values of $k$ for which $M$ is singular.
(b) Find $M^{-1}$ in terms of $k$, stating any restrictions on $k$.
(c) When $k = 2$, find the point that $M$ maps to $(12, 0)$.
(d) When $k = 6$, show that $M$ maps every point of the plane onto one line, and find its equation.
--- solution
**(a)** $\det M = k(k - 5) - 6 = k^2 - 5k - 6 = (k - 6)(k + 1)$. M1. Singular when $\det M = 0$: $k = 6$ or $k = -1$. A1

**(b)** For $k \neq 6$ and $k \neq -1$,
$$M^{-1} = \frac{1}{(k - 6)(k + 1)}\begin{pmatrix} k - 5 & -3 \\ -2 & k\end{pmatrix}. \quad \text{M1 A1}$$

**(c)** With $k = 2$: $\det M = (-4)(3) = -12$ and $M^{-1} = -\frac{1}{12}\begin{pmatrix} -3 & -3 \\ -2 & 2\end{pmatrix} = \frac{1}{12}\begin{pmatrix} 3 & 3 \\ 2 & -2\end{pmatrix}$. Then
$$M^{-1}\begin{pmatrix} 12 \\ 0\end{pmatrix} = \frac{1}{12}\begin{pmatrix} 36 \\ 24\end{pmatrix} = \begin{pmatrix} 3 \\ 2\end{pmatrix}. \quad \text{M1 A1}$$
Check: $M = \begin{pmatrix} 2 & 3 \\ 2 & -3\end{pmatrix}$ sends $(3, 2)$ to $(6 + 6, 6 - 6) = (12, 0)$.

**(d)** With $k = 6$, $M = \begin{pmatrix} 6 & 3 \\ 2 & 1\end{pmatrix}$, and
$$M\begin{pmatrix} x \\ y\end{pmatrix} = \begin{pmatrix} 6x + 3y \\ 2x + y\end{pmatrix} = (2x + y)\begin{pmatrix} 3 \\ 1\end{pmatrix}. \quad \text{M1}$$
Every image is a multiple of $\begin{pmatrix} 3 \\ 1\end{pmatrix}$, so lies on the line $y = \frac13x$, that is, $x = 3y$. A1
:::

::: example d2 | Singular values of a 3 by 3 matrix
Let $A = \begin{pmatrix} 3 & 1 & k \\ -2 & 1 & 1 \\ 3 & k & 1\end{pmatrix}$.
(a) Show that $\det A = -2(k - 1)(k + 4)$.
(b) State the values of $k$ for which $A$ has no inverse.
(c) When $k = 0$, a solid of volume $2.5$ is transformed by $A$. Find the volume of its image and say whether orientation is preserved.
--- solution
**(a)** Expand along the first row, remembering the minus sign on the middle term:
$$\det A = 3\begin{vmatrix} 1 & 1 \\ k & 1\end{vmatrix} - 1\begin{vmatrix} -2 & 1 \\ 3 & 1\end{vmatrix} + k\begin{vmatrix} -2 & 1 \\ 3 & k\end{vmatrix} \quad \text{M1}$$
$$= 3(1 - k) - (-2 - 3) + k(-2k - 3) = 3 - 3k + 5 - 2k^2 - 3k = -2k^2 - 6k + 8. \quad \text{A1}$$
Then $-2k^2 - 6k + 8 = -2(k^2 + 3k - 4) = -2(k - 1)(k + 4)$, as required. A1

**(b)** No inverse when $\det A = 0$: $k = 1$ or $k = -4$. B1

**(c)** When $k = 0$, $\det A = -2(-1)(4) = 8$. The image has volume $8 \times 2.5 = 20$. M1 A1. The determinant is positive, so orientation is preserved. B1
:::

::: example d3 | A 3 by 3 inverse by hand, used to solve a system
Let $A = \begin{pmatrix} 2 & 0 & 1 \\ 1 & 1 & 0 \\ 0 & 3 & 1\end{pmatrix}$.
(a) Find $A^{-1}$, showing your working.
(b) Hence solve the simultaneous equations
$$2x + z = 1, \qquad x + y = 3, \qquad 3y + z = 5.$$
--- solution
**(a)** *Minors.* Deleting the row and column of each entry:
$$M_{11} = 1 \cdot 1 - 0 \cdot 3 = 1, \quad M_{12} = 1 \cdot 1 - 0 \cdot 0 = 1, \quad M_{13} = 1 \cdot 3 - 1 \cdot 0 = 3,$$
$$M_{21} = 0 \cdot 1 - 1 \cdot 3 = -3, \quad M_{22} = 2 \cdot 1 - 1 \cdot 0 = 2, \quad M_{23} = 2 \cdot 3 - 0 \cdot 0 = 6,$$
$$M_{31} = 0 \cdot 0 - 1 \cdot 1 = -1, \quad M_{32} = 2 \cdot 0 - 1 \cdot 1 = -1, \quad M_{33} = 2 \cdot 1 - 0 \cdot 1 = 2. \quad \text{M1 (at least six correct)}$$
*Cofactors* (chessboard of signs):
$$\begin{pmatrix} 1 & -1 & 3 \\ 3 & 2 & -6 \\ -1 & 1 & 2\end{pmatrix}. \quad \text{A1}$$
*Determinant* (row 1 of $A$ with row 1 of cofactors): $2(1) + 0(-1) + 1(3) = 5$. B1

*Adjugate* (transpose):
$$\operatorname{adj}A = \begin{pmatrix} 1 & 3 & -1 \\ -1 & 2 & 1 \\ 3 & -6 & 2\end{pmatrix}. \quad \text{M1}$$
So
$$A^{-1} = \frac15\begin{pmatrix} 1 & 3 & -1 \\ -1 & 2 & 1 \\ 3 & -6 & 2\end{pmatrix}. \quad \text{A1}$$

**(b)** The equations are $A\begin{pmatrix} x \\ y \\ z\end{pmatrix} = \begin{pmatrix} 1 \\ 3 \\ 5\end{pmatrix}$, so
$$\begin{pmatrix} x \\ y \\ z\end{pmatrix} = \frac15\begin{pmatrix} 1 & 3 & -1 \\ -1 & 2 & 1 \\ 3 & -6 & 2\end{pmatrix}\begin{pmatrix} 1 \\ 3 \\ 5\end{pmatrix} = \frac15\begin{pmatrix} 1 + 9 - 5 \\ -1 + 6 + 5 \\ 3 - 18 + 10\end{pmatrix} = \frac15\begin{pmatrix} 5 \\ 10 \\ -5\end{pmatrix} = \begin{pmatrix} 1 \\ 2 \\ -1\end{pmatrix}. \quad \text{M1 A1}$$
So $x = 1$, $y = 2$, $z = -1$. Check in all three equations: $2 - 1 = 1$, $1 + 2 = 3$, $6 - 1 = 5$.
:::

::: example d3 | Inverse of a product and the side of multiplication
Let $A = \begin{pmatrix} 2 & 1 \\ 3 & 2\end{pmatrix}$, $B = \begin{pmatrix} 1 & 2 \\ 1 & 3\end{pmatrix}$ and $C = \begin{pmatrix} 1 & 0 \\ 4 & 1\end{pmatrix}$.
(a) Find $A^{-1}$ and $B^{-1}$.
(b) Find $(AB)^{-1}$ using a property of inverses, and verify it by finding $AB$ and inverting directly.
(c) Find the matrix $X$ such that $XA = C$. Show that $A^{-1}C$ is a different matrix, and explain which is correct.
--- solution
**(a)** $\det A = 4 - 3 = 1$, so $A^{-1} = \begin{pmatrix} 2 & -1 \\ -3 & 2\end{pmatrix}$. $\det B = 3 - 2 = 1$, so $B^{-1} = \begin{pmatrix} 3 & -2 \\ -1 & 1\end{pmatrix}$. B1 B1

**(b)** $(AB)^{-1} = B^{-1}A^{-1}$. M1
$$B^{-1}A^{-1} = \begin{pmatrix} 3 & -2 \\ -1 & 1\end{pmatrix}\begin{pmatrix} 2 & -1 \\ -3 & 2\end{pmatrix} = \begin{pmatrix} 6 + 6 & -3 - 4 \\ -2 - 3 & 1 + 2\end{pmatrix} = \begin{pmatrix} 12 & -7 \\ -5 & 3\end{pmatrix}. \quad \text{A1}$$
Directly: $AB = \begin{pmatrix} 2 + 1 & 4 + 3 \\ 3 + 2 & 6 + 6\end{pmatrix} = \begin{pmatrix} 3 & 7 \\ 5 & 12\end{pmatrix}$, with determinant $36 - 35 = 1$ (as it must be, since $\det A\det B = 1$), so $(AB)^{-1} = \begin{pmatrix} 12 & -7 \\ -5 & 3\end{pmatrix}$. The two agree. (The wrong order, $A^{-1}B^{-1} = \begin{pmatrix} 7 & -5 \\ -11 & 8\end{pmatrix}$, does not.)

**(c)** Multiply $XA = C$ on the **right** by $A^{-1}$: $XAA^{-1} = CA^{-1}$, so $X = CA^{-1}$. M1
$$X = \begin{pmatrix} 1 & 0 \\ 4 & 1\end{pmatrix}\begin{pmatrix} 2 & -1 \\ -3 & 2\end{pmatrix} = \begin{pmatrix} 2 & -1 \\ 8 - 3 & -4 + 2\end{pmatrix} = \begin{pmatrix} 2 & -1 \\ 5 & -2\end{pmatrix}. \quad \text{A1}$$
Check: $XA = \begin{pmatrix} 4 - 3 & 2 - 2 \\ 10 - 6 & 5 - 4\end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 4 & 1\end{pmatrix} = C$. 

By contrast $A^{-1}C = \begin{pmatrix} 2 - 4 & -1 \\ -3 + 8 & 2\end{pmatrix} = \begin{pmatrix} -2 & -1 \\ 5 & 2\end{pmatrix}$, which solves $AX = C$, a different equation. $CA^{-1}$ is correct because $A$ is on the right of $X$, so it must be removed from the right. E1
:::

::: stretch | Nilpotent matrices and a geometric series
A square matrix $N$ is **nilpotent** if $N^m = 0$ for some positive integer $m$.
(a) Prove that a nilpotent matrix is singular.
(b) Suppose $N$ is $3 \times 3$ with $N^3 = 0$. Prove that $I - N$ is non-singular and that $(I - N)^{-1} = I + N + N^2$.
(c) Let $N = \begin{pmatrix} 0 & 1 & 2 \\ 0 & 0 & 3 \\ 0 & 0 & 0\end{pmatrix}$. Verify that $N^3 = 0$, and use (b) to find $(I - N)^{-1}$ without using the adjugate. Find $\det(I - N)$.
(d) For a $2 \times 2$ matrix $N$ with $N^2 = 0$, prove that $\det N = 0$ and $\operatorname{tr}N = 0$.
--- solution
**(a)** By the product rule, $(\det N)^m = \det(N^m) = \det 0 = 0$, so $\det N = 0$.

**(b)** Multiply out, using the fact that $I$ commutes with $N$:
$$(I - N)(I + N + N^2) = I + N + N^2 - N - N^2 - N^3 = I - N^3 = I,$$
and in the other order $(I + N + N^2)(I - N) = I - N^3 = I$ similarly. So $I + N + N^2$ is a two-sided inverse of $I - N$, which is therefore non-singular. This is the matrix version of $\frac{1}{1 - x} = 1 + x + x^2 + \cdots$, which here stops because $N^3 = 0$.

**(c)** $N^2 = \begin{pmatrix} 0 & 0 & 3 \\ 0 & 0 & 0 \\ 0 & 0 & 0\end{pmatrix}$ and $N^3 = N^2N = 0$ (the only non-zero entry of $N^2$ is in column 3, and row 3 of $N$ is zero). So
$$(I - N)^{-1} = I + N + N^2 = \begin{pmatrix} 1 & 1 & 5 \\ 0 & 1 & 3 \\ 0 & 0 & 1\end{pmatrix}.$$
Check: $(I - N)\begin{pmatrix} 1 & 1 & 5 \\ 0 & 1 & 3 \\ 0 & 0 & 1\end{pmatrix} = \begin{pmatrix} 1 & -1 & -2 \\ 0 & 1 & -3 \\ 0 & 0 & 1\end{pmatrix}\begin{pmatrix} 1 & 1 & 5 \\ 0 & 1 & 3 \\ 0 & 0 & 1\end{pmatrix} = \begin{pmatrix} 1 & 0 & 5 - 3 - 2 \\ 0 & 1 & 3 - 3 \\ 0 & 0 & 1\end{pmatrix} = I$. And $I - N$ is upper triangular with 1s on the diagonal, so $\det(I - N) = 1$.

**(d)** $\det N = 0$ by (a). For the trace, use $N^2 = (\operatorname{tr}N)N - (\det N)I$ from the previous lesson. With $N^2 = 0$ and $\det N = 0$, this gives $(\operatorname{tr}N)N = 0$. If $N = 0$ its trace is 0; otherwise some entry of $N$ is non-zero, so $\operatorname{tr}N = 0$.
:::

# Common mistakes
- **Dropping the minus sign** on the middle term of a $3 \times 3$ expansion, or using the wrong sign pattern when expanding along another row or column. The pattern always starts $+$ in the top left.
- **Forgetting to transpose** the matrix of cofactors. The result is then the transpose of the inverse.
- **Swapping the wrong entries** in the $2 \times 2$ inverse: swap the leading diagonal ($a$ and $d$), negate the other two ($b$ and $c$).
- **Forgetting to divide** by the determinant, or dividing by $|\det A|$ instead of $\det A$, losing the sign.
- **Wrong order for the inverse of a product**: $(AB)^{-1} = B^{-1}A^{-1}$, not $A^{-1}B^{-1}$.
- **Wrong side** when solving $XA = C$: the answer is $CA^{-1}$, not $A^{-1}C$.
- **Using $\det(kA) = k\det A$**: it is $k^2\det A$ for $2 \times 2$ and $k^3\det A$ for $3 \times 3$.
- **Using a negative determinant as an area**: area scale factor is $|\det A|$.
- **Not stating excluded values** when giving an inverse in terms of a parameter.
- **Inventing $\det(A + B) = \det A + \det B$** or $(A + B)^{-1} = A^{-1} + B^{-1}$. Neither is true.

# Exam technique
- Find the determinant **first**. If it is 0, stop: there is no inverse, and saying so is the answer.
- In a $3 \times 3$ expansion, choose the row or column with the most zeros or the simplest numbers, and write the signs explicitly before the minors.
- Lay out the $3 \times 3$ inverse in labelled stages: minors, cofactors, determinant, adjugate, inverse. Method marks are given for each stage, so a slip early on still leaves most of the marks available if the method is visible.
- Check an inverse by multiplying one row of $A$ by one or two columns of your answer: you should get the matching entries of $I$.
- For numerical matrices with no "show that", check your hand calculation on the calculator; for matrices with letters, substitute a number and check that case.
- For area or volume questions, write "area of image $= |\det M| \times$ area of object" before substituting.
- When solving matrix equations, write the step "multiply on the left by $A^{-1}$" or "on the right": it earns the method mark and stops side errors.

# Board notes
- **AQA 7367**: statement C5 (determinants of $2 \times 2$ and $3 \times 3$ matrices as scale factors, "including the effect on orientation"), C6 (singular and non-singular matrices, properties of inverses, inverses of $2 \times 2$ and $3 \times 3$ matrices) and C9 ("factorisation of determinants using row and column operations"). C9 is AQA only; the Vandermonde-style factorisation in this lesson is typical of AQA questions.
- **Edexcel 9FM0**: Core Pure topic 3, statements 3.5 (determinants as area scale factors) and 3.6 (singular and non-singular matrices and inverses). The guidance says "understanding the process of finding the inverse of a matrix is required" and that "students should be able to use a calculator to calculate the inverse of a matrix". Factorising determinants by row operations is not required.
- **OCR H245**: Pure Core section 4.03. $2 \times 2$ and $3 \times 3$ determinants and inverses are listed "with and without a calculator", the product rule $\det(AB) = \det A\det B$ is named (4.03m), and "simple properties" of inverses such as $(AB)^{-1} = B^{-1}A^{-1}$ are named (4.03p).
- **All boards**: the formula booklets do not give the $2 \times 2$ inverse or the cofactor method, so learn them. The term "adjugate" is used in some textbooks and "adjoint" in others; mark schemes accept either, and neither word is needed if your working is clear. Some textbooks transpose first and then find cofactors; both orders are fine.

# Connections
- **Matrix arithmetic** (previous lesson): the zero divisors and failure of cancellation there are exactly the singular matrices here.
- **Linear transformations** (next lesson): the determinant as area or volume scale factor, with orientation, is used to identify reflections and to find areas of images.
- **Invariant points and lines**, and **eigenvalues**: finding non-zero $\mathbf{x}$ with $(A - \lambda I)\mathbf{x} = \mathbf{0}$ needs $A - \lambda I$ to be singular, so $\det(A - \lambda I) = 0$, the characteristic equation.
- **Solving systems of equations**: three equations as $A\mathbf{x} = \mathbf{b}$, solved by $\mathbf{x} = A^{-1}\mathbf{b}$ when $\det A \neq 0$, and the geometry of three planes when $\det A = 0$.
- **Vectors**: the scalar triple product $\mathbf{a}\cdot(\mathbf{b} \times \mathbf{c})$ is the $3 \times 3$ determinant with rows $\mathbf{a}, \mathbf{b}, \mathbf{c}$, the volume of a parallelepiped.
- **University mathematics**: the Jacobian determinant in changes of variables for multiple integrals (Cambridge Part IA), and invertibility in linear algebra (MIT 18.06).

# Summary
- $\det\begin{pmatrix} a & b \\ c & d\end{pmatrix} = ad - bc$: the signed area scale factor. Negative means orientation reversed; zero means the plane is squashed onto a line or point.
- $A^{-1} = \frac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a\end{pmatrix}$; an inverse exists exactly when $\det A \neq 0$, and it is unique.
- $3 \times 3$ determinant: expand along any row or column with cofactors $C_{ij} = (-1)^{i+j}M_{ij}$, signs in a chessboard starting with $+$. It is the signed volume scale factor.
- Row operations: swapping rows changes the sign, scaling a row scales the determinant, adding a multiple of a row changes nothing; $\det(kA) = k^3\det A$ for $3 \times 3$.
- $3 \times 3$ inverse: minors, cofactors, transpose (adjugate), divide by the determinant; $A\operatorname{adj}A = (\det A)I$.
- $\det(AB) = \det A\det B$, $\det(A^{-1}) = \frac{1}{\det A}$, $(AB)^{-1} = B^{-1}A^{-1}$.
- $AX = C$ gives $X = A^{-1}C$; $XA = C$ gives $X = CA^{-1}$.

# Sources
- Department for Education, *Further mathematics AS and A level subject content* (2016), matrices content, as reproduced in the board specifications below.
- AQA, *A-level Further Mathematics 7367 specification*, section 3.2.3 "C: Matrices", statements C5, C6 and C9: https://www.aqa.org.uk/subjects/mathematics/a-level/further-mathematics-7367/specification/subject-content/compulsory-content
- Pearson Edexcel, *A level Further Mathematics 9FM0 specification*, Core Pure Mathematics topic 3, statements 3.5 and 3.6 with guidance: https://qualifications.pearson.com/content/dam/pdf/A%20Level/Mathematics/2017/specification-and-sample-assesment/a-level-l3-further-mathematics-specification.pdf
- OCR, *A Level Further Mathematics A H245 specification*, Pure Core section 4.03 (statements 4.03h to 4.03p).
- 3Blue1Brown, *Essence of linear algebra*, chapters 6 ("The determinant") and 7 ("Inverse matrices, column space and null space"): https://3blue1brown.com/topics/linear-algebra
- MIT OpenCourseWare 18.06SC Linear Algebra (Fall 2011), Unit II, sessions "Properties of determinants", "Determinant formulas and cofactors" and "Cramer's rule, inverse matrix and volume": https://ocw.mit.edu/18-06SCF11
- AMSP Further Mathematics videos, Core Pure matrices: https://amsp.org.uk/teachers/a-level-further-mathematics/resources/fm-videos/

# Retrieval
Q: What is the determinant of $\begin{pmatrix} a & b \\ c & d\end{pmatrix}$, and what does it measure?
A: $ad - bc$: the factor by which the transformation scales area, with a negative sign if orientation is reversed.

Q: Write down the inverse of $\begin{pmatrix} a & b \\ c & d\end{pmatrix}$.
A: $\frac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a\end{pmatrix}$, provided $ad - bc \neq 0$.

Q: What is a singular matrix, and what does a singular $2 \times 2$ matrix do to the plane?
A: A square matrix with determinant 0 (no inverse). It squashes the plane onto a line through the origin, or onto the origin.

Q: What is the sign pattern for $3 \times 3$ cofactors?
A: A chessboard starting with $+$: $\begin{pmatrix} + & - & + \\ - & + & - \\ + & - & +\end{pmatrix}$, so $C_{ij} = (-1)^{i+j}M_{ij}$.

Q: List the steps for inverting a $3 \times 3$ matrix.
A: Minors, cofactors (apply signs), transpose to get the adjugate, divide by the determinant.

Q: What is $(AB)^{-1}$?
A: $B^{-1}A^{-1}$: the order reverses.

Q: If $A$ is $3 \times 3$, what is $\det(kA)$?
A: $k^3\det A$.

Q: What is $\det(A^{-1})$?
A: $\frac{1}{\det A}$, from $\det A\det(A^{-1}) = \det I = 1$.

Q: Solve $XA = C$ for $X$.
A: $X = CA^{-1}$ (multiply on the right by $A^{-1}$).

Q: What happens to a determinant when you swap two rows, and when you add a multiple of one row to another?
A: Swapping multiplies it by $-1$; adding a multiple of one row to another leaves it unchanged.

# Questions
::: q mcq d1 id=di-01 sec=1
$A$ is a non-singular $3 \times 3$ matrix and $A\mathbf{x} = \mathbf{b}$. Which expression gives $\mathbf{x}$?
- [x] $A^{-1}\mathbf{b}$
- [ ] $\mathbf{b}A^{-1}$
- [ ] $\dfrac{\mathbf{b}}{A}$
- [ ] $\dfrac{\mathbf{b}}{\det A}$
--- explanation
Multiply both sides on the left by $A^{-1}$: $A^{-1}A\mathbf{x} = A^{-1}\mathbf{b}$, so $\mathbf{x} = A^{-1}\mathbf{b}$. $\mathbf{b}A^{-1}$ is a $(3 \times 1)(3 \times 3)$ product, which does not exist. Division by a matrix is not defined. Dividing by $\det A$ alone is not the inverse: it ignores the adjugate.
:::

::: q numeric d1 id=di-02 sec=2 answer=26 tol=0
Find $\det\begin{pmatrix} 4 & -3 \\ 2 & 5\end{pmatrix}$.
--- explanation
$4 \times 5 - (-3) \times 2 = 20 + 6 = 26$.
:::

::: q numeric d2 id=di-03 sec=2 answer=21 tol=0
A triangle of area 3 is transformed by $\begin{pmatrix} 2 & 1 \\ -1 & 3\end{pmatrix}$. Find the area of the image.
--- explanation
$\det = 2 \times 3 - 1 \times (-1) = 7$, so the image has area $7 \times 3 = 21$.
:::

::: q mcq d1 id=di-04 sec=2 kind=detail
A $2 \times 2$ matrix has determinant $-2$. What does it do to a shape?
- [ ] Halves its area and keeps its orientation.
- [ ] Doubles its area and keeps its orientation.
- [x] Doubles its area and reverses its orientation.
- [ ] Nothing can be said without the matrix.
--- explanation
The area scale factor is $|\det| = 2$, and a negative determinant means orientation is reversed (the image is a mirror image). Halving would be a determinant of $\pm\frac12$. The determinant alone does tell you both the area factor and the orientation, though not the shape of the image.
:::

::: q numeric d1 id=di-05 sec=3 answer=-5 tol=0
Find the top-right entry of the inverse of $\begin{pmatrix} 3 & 5 \\ 1 & 2\end{pmatrix}$.
--- explanation
$\det = 6 - 5 = 1$, so the inverse is $\begin{pmatrix} 2 & -5 \\ -1 & 3\end{pmatrix}$; the top-right entry is $-5$.
:::

::: q mcq d1 id=di-06 sec=3 kind=detail
Which is the inverse of $\begin{pmatrix} a & b \\ c & d\end{pmatrix}$, when $ad - bc \neq 0$?
- [ ] $\frac{1}{ad - bc}\begin{pmatrix} a & -b \\ -c & d\end{pmatrix}$
- [x] $\frac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a\end{pmatrix}$
- [ ] $\frac{1}{ad - bc}\begin{pmatrix} -d & b \\ c & -a\end{pmatrix}$
- [ ] $(ad - bc)\begin{pmatrix} d & -b \\ -c & a\end{pmatrix}$
--- explanation
Swap the leading diagonal, negate the other two entries, divide by the determinant. The first option forgets the swap. The third negates the wrong pair, giving the negative of the inverse. The last multiplies by the determinant instead of dividing.
:::

::: q numeric d2 id=di-07 sec=3 answer=0.6667 tol=0.001
The matrix $A = \begin{pmatrix} 2 & 1 \\ 1 & 2\end{pmatrix}$ satisfies $A^2 = 4A - 3I$. Use this to find $A^{-1}$, and give its top-left entry.
--- explanation
$A^2 - 4A = -3I$ gives $A(4I - A) = 3I$, so $A^{-1} = \frac13(4I - A) = \frac13\begin{pmatrix} 2 & -1 \\ -1 & 2\end{pmatrix}$. The top-left entry is $\frac23 \approx 0.6667$.
:::

::: q mcq d1 id=di-08 sec=4 kind=detail
Which statement about a singular $2 \times 2$ matrix $A$ is **false**?
- [ ] $\det A = 0$.
- [ ] Its columns are parallel (or one of them is zero).
- [ ] It maps the whole plane onto a line through the origin or onto the origin.
- [x] It maps exactly one point to each point of its image.
--- explanation
A singular matrix sends a whole line of points (or the whole plane, for the zero matrix) to each image point, which is why it cannot be undone. The other three statements are true and are equivalent descriptions of singularity.
:::

::: q numeric d2 id=di-09 sec=4 answer=3 tol=0
$\begin{pmatrix} k + 1 & 2 \\ 4 & k - 1\end{pmatrix}$ is singular for two values of $k$. Give the positive one.
--- explanation
$\det = (k + 1)(k - 1) - 8 = k^2 - 9$, which is zero when $k = \pm3$. The positive value is $3$.
:::

::: q mcq d2 id=di-10 sec=4
Non-zero $2 \times 2$ matrices $A$ and $B$ satisfy $AB = 0$. What can you conclude?
- [ ] $A = 0$ or $B = 0$.
- [ ] $BA = 0$ as well.
- [x] Both $A$ and $B$ are singular.
- [ ] Exactly one of $A$ and $B$ is singular.
--- explanation
If $A$ were non-singular, then $B = A^{-1}AB = A^{-1}0 = 0$, a contradiction; similarly, if $B$ were non-singular then $A = ABB^{-1} = 0$. So both are singular. (Also $\det A\det B = \det 0 = 0$ shows at least one is.) Neither is zero by assumption, and $BA$ need not be zero: worked example 3 of the previous lesson has $AB = 0$ but $BA \neq 0$.
:::

::: q numeric d1 id=di-11 sec=5 answer=-1 tol=0
Find $\det\begin{pmatrix} 3 & 1 & 2 \\ 1 & 0 & 1 \\ 2 & 1 & 2\end{pmatrix}$.
--- explanation
Expand down column 2, which has a zero, with signs $-, +, -$: $-1\begin{vmatrix} 1 & 1 \\ 2 & 2\end{vmatrix} + 0 - 1\begin{vmatrix} 3 & 2 \\ 1 & 1\end{vmatrix} = -1(0) - 1(1) = -1$. Along row 1: $3(0 - 1) - 1(2 - 2) + 2(1 - 0) = -3 - 0 + 2 = -1$.
:::

::: q mcq d1 id=di-12 sec=5 kind=detail
For a $3 \times 3$ matrix, how is the cofactor $C_{23}$ related to the minor $M_{23}$?
- [ ] $C_{23} = M_{23}$
- [x] $C_{23} = -M_{23}$
- [ ] $C_{23} = M_{32}$
- [ ] $C_{23} = (\det A)M_{23}$
--- explanation
$C_{ij} = (-1)^{i+j}M_{ij}$, and $2 + 3 = 5$ is odd, so the sign is negative. In the chessboard, position $(2, 3)$ is a $-$. $M_{32}$ is the minor of a different entry; the transpose happens only when forming the adjugate.
:::

::: q numeric d2 id=di-13 sec=5 kind=detail answer=40 tol=0
$A$ is a $3 \times 3$ matrix with $\det A = 5$. Find $\det(2A)$.
--- explanation
Each of the three rows is multiplied by 2, so $\det(2A) = 2^3 \times 5 = 40$. The tempting answer 10 forgets that every row is scaled.
:::

::: q mcq d1 id=di-14 sec=5 kind=detail
Which row operation leaves a determinant unchanged?
- [ ] Swapping two rows.
- [ ] Multiplying a row by $-1$.
- [x] Adding 3 times row 1 to row 2.
- [ ] Replacing row 2 by row 1.
--- explanation
Adding a multiple of one row to another is a shear of the box and does not change the volume. Swapping two rows or multiplying a row by $-1$ changes the sign. Replacing row 2 by row 1 makes two equal rows, so the determinant becomes 0.
:::

::: q numeric d2 id=di-15 sec=6 answer=-2 tol=0
Find the entry in row 2, column 2 of the inverse of $\begin{pmatrix} 3 & 1 & 2 \\ 1 & 0 & 1 \\ 2 & 1 & 2\end{pmatrix}$, whose determinant is $-1$.
--- explanation
The $(2, 2)$ entry of the adjugate is the cofactor $C_{22} = +\begin{vmatrix} 3 & 2 \\ 2 & 2\end{vmatrix} = 6 - 4 = 2$ (diagonal positions are unaffected by the transpose). Dividing by $\det A = -1$ gives $-2$. The full inverse is $\begin{pmatrix} 1 & 0 & -1 \\ 0 & -2 & 1 \\ -1 & 1 & 1\end{pmatrix}$.
:::

::: q mcq d1 id=di-16 sec=6 kind=detail
What is the correct order of steps in the adjugate method for a $3 \times 3$ inverse?
- [x] Minors, cofactors, transpose, divide by the determinant.
- [ ] Cofactors, minors, divide by the determinant, transpose twice.
- [ ] Transpose, divide by the determinant, then swap and negate as for $2 \times 2$.
- [ ] Minors, divide by the determinant, then apply the signs.
--- explanation
Minors first, then the chessboard of signs gives cofactors, then transpose to the adjugate, then divide. (Transposing first and then finding cofactors also works.) The last option never transposes, so it gives the transpose of the inverse. There is no "swap and negate" for $3 \times 3$.
:::

::: q mcq d2 id=di-17 sec=7 kind=detail
$A$ and $B$ are non-singular matrices of the same order. Which is always equal to $(AB)^{-1}$?
- [ ] $A^{-1}B^{-1}$
- [x] $B^{-1}A^{-1}$
- [ ] $\frac{1}{\det A\det B}AB$
- [ ] $(BA)^{-1}$
--- explanation
$(AB)(B^{-1}A^{-1}) = AIA^{-1} = I$: socks and shoes, the order reverses. $A^{-1}B^{-1}$ is $(BA)^{-1}$, which is usually different because $AB \neq BA$. The third option has the right determinant but is not the inverse.
:::

::: q numeric d2 id=di-18 sec=7 answer=-216 tol=0
$A$ and $B$ are $3 \times 3$ matrices with $\det A = 4$ and $\det B = -2$. Find $\det(3A^2B^{-1})$.
--- explanation
$\det(3A^2B^{-1}) = 3^3 \times (\det A)^2 \times \frac{1}{\det B} = 27 \times 16 \times \left(-\frac12\right) = -216$.
:::

::: q mcq d2 id=di-19 sec=7
$A$ is non-singular and $XA = C$. Which expression gives $X$?
- [ ] $A^{-1}C$
- [x] $CA^{-1}$
- [ ] $C - A$
- [ ] $A^{-1}CA$
--- explanation
$A$ is on the right of $X$, so multiply on the right by $A^{-1}$: $XAA^{-1} = CA^{-1}$. $A^{-1}C$ solves $AX = C$ instead, and usually differs, as in worked example 5. Subtracting is not undoing a product, and $A^{-1}CA$ solves $AXA^{-1} = C$.
:::

::: q numeric d1 id=di-20 sec=7 kind=detail answer=0.125 tol=0.0001
$\det A = 8$. Find $\det(A^{-1})$.
--- explanation
$\det(A^{-1}) = \frac{1}{\det A} = \frac18 = 0.125$, because $\det A\det(A^{-1}) = \det I = 1$.
:::

::: q mcq d1 id=di-21 sec=8 kind=detail
Which board's specification states that $3 \times 3$ determinants and inverses must be found "with and without a calculator"?
- [ ] AQA 7367 only
- [ ] Edexcel 9FM0 only
- [x] OCR H245
- [ ] None: calculators are banned for matrices on all boards.
--- explanation
OCR H245 section 4.03 lists determinants and inverses of $3 \times 3$ matrices "with and without a calculator". Edexcel's guidance says students should understand the process and be able to use a calculator. Calculators are allowed on every Further Mathematics paper, but questions with unknowns or "show that" need working by hand.
:::

::: q written d2 id=di-22 sec=3 marks=6
Let $A = \begin{pmatrix} 4 & -1 \\ 3 & 2\end{pmatrix}$.
(a) Find $A^{-1}$.
(b) The point $P$ is mapped by $A$ to $(9, 4)$. Find the coordinates of $P$.
(c) A shape of area 5 is transformed by $A$. Find the area of its image.
--- markscheme
- B1: $\det A = 8 - (-3) = 11$.
- M1: swap the leading diagonal and negate the other entries.
- A1: $A^{-1} = \frac{1}{11}\begin{pmatrix} 2 & 1 \\ -3 & 4\end{pmatrix}$.
- M1: $A^{-1}\begin{pmatrix} 9 \\ 4\end{pmatrix}$ (or solves the simultaneous equations).
- A1: $P = (2, -1)$.
- B1: area $= 11 \times 5 = 55$.
--- model
(a) $\det A = 4 \times 2 - (-1) \times 3 = 11$, so $A^{-1} = \frac{1}{11}\begin{pmatrix} 2 & 1 \\ -3 & 4\end{pmatrix}$.

(b) $P = A^{-1}\begin{pmatrix} 9 \\ 4\end{pmatrix} = \frac{1}{11}\begin{pmatrix} 18 + 4 \\ -27 + 16\end{pmatrix} = \frac{1}{11}\begin{pmatrix} 22 \\ -11\end{pmatrix} = \begin{pmatrix} 2 \\ -1\end{pmatrix}$. Check: $A\begin{pmatrix} 2 \\ -1\end{pmatrix} = \begin{pmatrix} 8 + 1 \\ 6 - 2\end{pmatrix} = \begin{pmatrix} 9 \\ 4\end{pmatrix}$.

(c) Area of image $= |\det A| \times 5 = 55$.
--- explanation
The determinant appears three times: to build the inverse, to confirm it exists, and as the area scale factor.
:::

::: q written d3 id=di-23 sec=5 marks=6
Let $M = \begin{pmatrix} 1 & k & 3 \\ k & -2 & 0 \\ 2 & 1 & 1\end{pmatrix}$.
(a) Show that $\det M = -(k - 5)(k + 2)$.
(b) State the values of $k$ for which $M$ is singular.
(c) When $k = 0$, the unit cube is transformed by $M$. Find the volume of the image and state whether orientation is preserved.
--- markscheme
- M1: correct expansion along a row or column, with correct signs.
- A1: $\det M = 1(-2 - 0) - k(k - 0) + 3(k + 4) = -k^2 + 3k + 10$.
- A1: factorised as $-(k - 5)(k + 2)$, convincingly (answer given).
- B1: $k = 5$ or $k = -2$.
- B1: when $k = 0$, $\det M = 10$, so the volume is $10$.
- B1: positive determinant, so orientation is preserved.
--- model
(a) Expanding along the first row:
$$\det M = 1\begin{vmatrix} -2 & 0 \\ 1 & 1\end{vmatrix} - k\begin{vmatrix} k & 0 \\ 2 & 1\end{vmatrix} + 3\begin{vmatrix} k & -2 \\ 2 & 1\end{vmatrix} = (-2) - k(k) + 3(k + 4) = -k^2 + 3k + 10.$$
And $-k^2 + 3k + 10 = -(k^2 - 3k - 10) = -(k - 5)(k + 2)$.

(b) $M$ is singular when $\det M = 0$: $k = 5$ or $k = -2$.

(c) When $k = 0$, $\det M = -(-5)(2) = 10$. The unit cube has volume 1, so its image has volume $10$, and since $\det M > 0$, orientation is preserved.
--- explanation
Expanding along column 3 is slightly quicker, because it contains a zero: $3(k + 4) - 0 + 1(-2 - k^2) = -k^2 + 3k + 10$, the same result.
:::

::: q written d3 id=di-24 sec=7 marks=6
(a) Prove that if $A$ and $B$ are non-singular $n \times n$ matrices, then $(AB)^{-1} = B^{-1}A^{-1}$.
(b) Given $A^{-1} = \begin{pmatrix} 1 & 2 \\ 1 & 3\end{pmatrix}$ and $B = \begin{pmatrix} 2 & 1 \\ 3 & 2\end{pmatrix}$, find $(AB)^{-1}$.
--- markscheme
- M1: considers $(AB)(B^{-1}A^{-1})$.
- A1: uses associativity to reach $A(BB^{-1})A^{-1} = AIA^{-1} = AA^{-1} = I$.
- A1: notes the product in the other order is also $I$ (or that the inverse is unique), and concludes.
- B1: $B^{-1} = \begin{pmatrix} 2 & -1 \\ -3 & 2\end{pmatrix}$.
- M1: forms $B^{-1}A^{-1}$ in the correct order.
- A1: $(AB)^{-1} = \begin{pmatrix} 1 & 1 \\ -1 & 0\end{pmatrix}$.
--- model
(a) $(AB)(B^{-1}A^{-1}) = A(BB^{-1})A^{-1} = AIA^{-1} = AA^{-1} = I$, and $(B^{-1}A^{-1})(AB) = B^{-1}(A^{-1}A)B = B^{-1}IB = B^{-1}B = I$. So $B^{-1}A^{-1}$ is the inverse of $AB$: $(AB)^{-1} = B^{-1}A^{-1}$.

(b) $\det B = 4 - 3 = 1$, so $B^{-1} = \begin{pmatrix} 2 & -1 \\ -3 & 2\end{pmatrix}$. Then
$$(AB)^{-1} = B^{-1}A^{-1} = \begin{pmatrix} 2 & -1 \\ -3 & 2\end{pmatrix}\begin{pmatrix} 1 & 2 \\ 1 & 3\end{pmatrix} = \begin{pmatrix} 2 - 1 & 4 - 3 \\ -3 + 2 & -6 + 6\end{pmatrix} = \begin{pmatrix} 1 & 1 \\ -1 & 0\end{pmatrix}.$$
--- explanation
Part (b) never needs $A$ itself. Computing $A^{-1}B^{-1}$ instead gives $\begin{pmatrix} -4 & 3 \\ -7 & 5\end{pmatrix}$, which is $(BA)^{-1}$, and scores only the mark for $B^{-1}$.
:::

::: q written d3 id=di-25 sec=6 marks=7
Let $A = \begin{pmatrix} 1 & 0 & 2 \\ 2 & 1 & 0 \\ 0 & 1 & 3\end{pmatrix}$.
(a) Find $A^{-1}$, showing your working.
(b) Hence solve $x + 2z = 5$, $2x + y = 4$, $y + 3z = 8$.
--- markscheme
- M1: at least six correct minors (or cofactors).
- A1: all cofactors correct: $\begin{pmatrix} 3 & -6 & 2 \\ 2 & 3 & -1 \\ -2 & 4 & 1\end{pmatrix}$.
- B1: $\det A = 7$.
- M1: transposes and divides by the determinant.
- A1: $A^{-1} = \frac17\begin{pmatrix} 3 & 2 & -2 \\ -6 & 3 & 4 \\ 2 & -1 & 1\end{pmatrix}$.
- M1: writes $\mathbf{x} = A^{-1}\begin{pmatrix} 5 \\ 4 \\ 8\end{pmatrix}$ and multiplies.
- A1: $x = 1$, $y = 2$, $z = 2$.
--- model
(a) Minors: $M_{11} = 3$, $M_{12} = 6$, $M_{13} = 2$, $M_{21} = -2$, $M_{22} = 3$, $M_{23} = 1$, $M_{31} = -2$, $M_{32} = -4$, $M_{33} = 1$. Applying the signs, the cofactors are $\begin{pmatrix} 3 & -6 & 2 \\ 2 & 3 & -1 \\ -2 & 4 & 1\end{pmatrix}$. $\det A = 1(3) + 0(-6) + 2(2) = 7$. Transposing and dividing:
$$A^{-1} = \frac17\begin{pmatrix} 3 & 2 & -2 \\ -6 & 3 & 4 \\ 2 & -1 & 1\end{pmatrix}.$$

(b) $\begin{pmatrix} x \\ y \\ z\end{pmatrix} = \frac17\begin{pmatrix} 3 & 2 & -2 \\ -6 & 3 & 4 \\ 2 & -1 & 1\end{pmatrix}\begin{pmatrix} 5 \\ 4 \\ 8\end{pmatrix} = \frac17\begin{pmatrix} 15 + 8 - 16 \\ -30 + 12 + 32 \\ 10 - 4 + 8\end{pmatrix} = \frac17\begin{pmatrix} 7 \\ 14 \\ 14\end{pmatrix} = \begin{pmatrix} 1 \\ 2 \\ 2\end{pmatrix}$.
--- explanation
Check in the original equations: $1 + 4 = 5$, $2 + 2 = 4$, $2 + 6 = 8$.
:::
