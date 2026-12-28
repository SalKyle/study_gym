---
id: afm.matrices.linear-transformations
title: Linear transformations
version: 1
updated: 2026-12-28
minutes: 120
---
# Objectives
- State what makes a transformation of the plane linear, prove that every linear transformation is represented by a matrix, and use the fact that the columns of the matrix are the images of $\mathbf{i}$ and $\mathbf{j}$.
- Derive, rather than memorise, the matrices of the standard transformations of the plane: reflections in the axes and in $y = \pm x$, reflection in any line $y = x\tan\theta$, rotation about the origin, enlargement centred on the origin, stretches parallel to the axes and shears.
- Identify and "describe fully" the transformation represented by a given $2 \times 2$ matrix, using the images of $\mathbf{i}$ and $\mathbf{j}$, the determinant and the trace.
- Represent successive transformations by matrix products, applying the right-hand matrix first, and recognise the key composites: two rotations, two reflections, a reflection and a rotation.
- Use the inverse matrix for the inverse transformation and the determinant for area scale factor and orientation.
- Find and use the matrices of reflections in the planes $x = 0$, $y = 0$, $z = 0$ and rotations about the coordinate axes in three dimensions.

# Prerequisites
- Matrix arithmetic: multiplying a matrix by a column vector and multiplying two matrices, and the fact that $AB \neq BA$ in general.
- Determinants and inverses of $2 \times 2$ and $3 \times 3$ matrices, and the determinant as a signed area or volume scale factor.
- Exact values of $\sin$ and $\cos$ at $30°$, $45°$, $60°$ and $90°$, and the compound and double angle formulae from A-level Mathematics.
- Position vectors and column vector notation; the unit vectors $\mathbf{i}$, $\mathbf{j}$, $\mathbf{k}$.

# Why linear transformations matter
Matrices were introduced in the earlier lessons as tables of numbers with a strange rule for multiplication. This lesson explains where that rule comes from. A $2 \times 2$ matrix is a **machine that moves the plane**: feed in the position vector of a point and it returns the position vector of the image. Reflections, rotations, enlargements, stretches and shears are all such machines, and every one of them can be recorded with just four numbers. Once that is understood, matrix multiplication stops being an arbitrary rule and becomes the obvious thing: multiplying two matrices is doing one transformation and then the other.

**The central idea.** A linear transformation is completely determined by what it does to the two basis vectors $\mathbf{i} = \begin{pmatrix} 1 \\ 0\end{pmatrix}$ and $\mathbf{j} = \begin{pmatrix} 0 \\ 1\end{pmatrix}$. Write the image of $\mathbf{i}$ as the first column and the image of $\mathbf{j}$ as the second column, and you have its matrix. Every question in this topic, from "find the matrix of a reflection" to "describe the transformation with this matrix", is answered by looking at those two columns.

**Where it is examined.** The Department for Education content, reproduced by every board, says you must "use matrices to represent linear transformations in 2-D; successive transformations; single transformations in 3-D". AQA 7367 has this as statement C3, with the 3-D cases limited to "reflection in one of $x = 0$, $y = 0$ or $z = 0$" or "rotation about one of the coordinate axes". Edexcel 9FM0 has it as Core Pure statement 3.3, whose guidance lists reflections in the coordinate axes and in $y = \pm x$, rotations about the origin, stretches parallel to the axes and enlargements about the origin, says that for successive transformations "$AB$ means $B$ applied first, then $A$", and gives the same 3-D limits. OCR H245 has it as 4.03d to 4.03f, and adds "shear parallel to either coordinate axis", defined by its invariant axis and the image of a point. Typical questions: write down a matrix; describe fully the transformation a matrix represents; find a single matrix for a composite and describe it; find the image of a shape and its area; prove a result such as "two reflections make a rotation".

**Beyond the exam.** Every image you see on a phone screen has been through linear transformations: the graphics pipeline rotates, scales and projects millions of points per frame by multiplying them by matrices, and a games engine stores the orientation of every object as a rotation matrix. In machine learning, each layer of a neural network begins with a linear transformation. At university (Cambridge Part IA Vectors and Matrices, MIT 18.06) the matrix is seen as a mere record of a linear map in a chosen basis, and this lesson is the first step towards that view.

**Pause and predict.** The matrix $\begin{pmatrix} 0 & -1 \\ 1 & 0\end{pmatrix}$ sends $\mathbf{i}$ to its first column and $\mathbf{j}$ to its second. Where do $\mathbf{i}$ and $\mathbf{j}$ go, and what single transformation is it? (Answer: $\mathbf{i} \to \begin{pmatrix} 0 \\ 1\end{pmatrix} = \mathbf{j}$ and $\mathbf{j} \to \begin{pmatrix} -1 \\ 0\end{pmatrix} = -\mathbf{i}$. Both have turned through $90°$ anticlockwise, so it is a rotation through $90°$ anticlockwise about the origin.)

# What makes a transformation linear
**Definition.** A transformation $T$ of the plane sends each point (position vector) $\mathbf{x}$ to an image $T(\mathbf{x})$. It is **linear** if, for all vectors $\mathbf{x}$, $\mathbf{y}$ and all real numbers $\lambda$,
$$T(\mathbf{x} + \mathbf{y}) = T(\mathbf{x}) + T(\mathbf{y}) \quad\text{and}\quad T(\lambda\mathbf{x}) = \lambda T(\mathbf{x}).$$
In words: it does not matter whether you add (or scale) before or after transforming. These two rules are often combined into one: $T(\lambda\mathbf{x} + \mu\mathbf{y}) = \lambda T(\mathbf{x}) + \mu T(\mathbf{y})$.

**Every linear transformation has a matrix.** Let $T$ be linear, and suppose $T(\mathbf{i}) = \begin{pmatrix} a \\ c\end{pmatrix}$ and $T(\mathbf{j}) = \begin{pmatrix} b \\ d\end{pmatrix}$. Any vector can be written $\begin{pmatrix} x \\ y\end{pmatrix} = x\mathbf{i} + y\mathbf{j}$, so by linearity
$$T\begin{pmatrix} x \\ y\end{pmatrix} = xT(\mathbf{i}) + yT(\mathbf{j}) = x\begin{pmatrix} a \\ c\end{pmatrix} + y\begin{pmatrix} b \\ d\end{pmatrix} = \begin{pmatrix} ax + by \\ cx + dy\end{pmatrix} = \begin{pmatrix} a & b \\ c & d\end{pmatrix}\begin{pmatrix} x \\ y\end{pmatrix}.$$
So $T$ is multiplication by the matrix $M = \begin{pmatrix} a & b \\ c & d\end{pmatrix}$ whose **columns are the images of $\mathbf{i}$ and $\mathbf{j}$**. Conversely, multiplication by any matrix is linear, because $M(\mathbf{x} + \mathbf{y}) = M\mathbf{x} + M\mathbf{y}$ and $M(\lambda\mathbf{x}) = \lambda M\mathbf{x}$ are the distributive and scalar rules of matrix algebra. Linear transformations of the plane and $2 \times 2$ matrices are therefore the same thing seen two ways.

This derivation is worth being able to reproduce, because it explains the row-by-column rule: the first entry of $M\mathbf{x}$ is $ax + by$ precisely because $x$ copies of the first column and $y$ copies of the second have been added.

**Consequences you can use.** From linearity alone:
- **The origin is fixed**: $T(\mathbf{0}) = T(0\mathbf{x}) = 0\,T(\mathbf{x}) = \mathbf{0}$. So a translation (other than by the zero vector) is **not** linear, and nor is a rotation about any point other than the origin. This is why every rotation in this topic is "about the origin" and every enlargement is "centred on the origin".
- **Straight lines go to straight lines** (or, for a singular matrix, possibly to a single point). The line $\mathbf{r} = \mathbf{a} + t\mathbf{d}$ goes to $M\mathbf{a} + tM\mathbf{d}$, which is a line through $M\mathbf{a}$ in direction $M\mathbf{d}$, provided $M\mathbf{d} \neq \mathbf{0}$.
- **Parallel lines go to parallel lines**: two lines with the same direction $\mathbf{d}$ have images with the same direction $M\mathbf{d}$. So a parallelogram goes to a parallelogram, and in particular the unit square goes to the parallelogram with sides the two columns.
- **Midpoints and ratios along a line are kept**: the point dividing $AB$ in the ratio $1 : 2$ goes to the point dividing $A'B'$ in the same ratio.
- **Lengths and angles are not kept in general.** Only special matrices (rotations and reflections) preserve length.

**The unit square picture.** The quickest way to see a matrix is to draw the image of the unit square $OIJK$ with $I(1, 0)$, $J(1, 1)$, $K(0, 1)$. Its image is the parallelogram with vertices $O$, the first column, the sum of the columns, and the second column. Explore that below: the two arrows are the columns, and the shaded parallelogram is the image of the unit square.

::: viz matrix a=1 b=0 c=0 d=1 | You start with the identity: the arrows are $\mathbf{i}$ and $\mathbf{j}$ and nothing moves. Set $a = 0$, $b = -1$, $c = 1$, $d = 0$ and watch the square turn through $90°$ about the origin: that is the rotation from the pause above. Then set $a = 1$, $b = 1.5$, $c = 0$, $d = 1$: the first arrow stays on the $x$-axis and the square leans over into a parallelogram of the same area (the readout says det $= 1$). That is a shear. Notice that the origin never moves, whatever you do, and that grid lines stay straight and parallel.
:::

**Finding a matrix from images.** If you are told the images of two non-parallel vectors that are not $\mathbf{i}$ and $\mathbf{j}$, you can still find $M$. Suppose $M\begin{pmatrix} 1 \\ 1\end{pmatrix} = \begin{pmatrix} 3 \\ 1\end{pmatrix}$ and $M\begin{pmatrix} 1 \\ -1\end{pmatrix} = \begin{pmatrix} 1 \\ 5\end{pmatrix}$. Put the two equations side by side: $M\begin{pmatrix} 1 & 1 \\ 1 & -1\end{pmatrix} = \begin{pmatrix} 3 & 1 \\ 1 & 5\end{pmatrix}$, so
$$M = \begin{pmatrix} 3 & 1 \\ 1 & 5\end{pmatrix}\begin{pmatrix} 1 & 1 \\ 1 & -1\end{pmatrix}^{-1} = \begin{pmatrix} 3 & 1 \\ 1 & 5\end{pmatrix}\cdot\frac{1}{-2}\begin{pmatrix} -1 & -1 \\ -1 & 1\end{pmatrix} = \begin{pmatrix} 2 & 1 \\ 3 & -2\end{pmatrix}.$$
Alternatively use linearity directly: $\mathbf{i} = \frac12\left[\begin{pmatrix} 1 \\ 1\end{pmatrix} + \begin{pmatrix} 1 \\ -1\end{pmatrix}\right]$, so $M\mathbf{i} = \frac12\left[\begin{pmatrix} 3 \\ 1\end{pmatrix} + \begin{pmatrix} 1 \\ 5\end{pmatrix}\right] = \begin{pmatrix} 2 \\ 3\end{pmatrix}$, the first column, as found. Check: $\begin{pmatrix} 2 & 1 \\ 3 & -2\end{pmatrix}\begin{pmatrix} 1 \\ 1\end{pmatrix} = \begin{pmatrix} 3 \\ 1\end{pmatrix}$. Note the side: the known vectors multiply $M$ on the **right**, so the inverse goes on the right too.

**Pause and predict.** Is the transformation $T\begin{pmatrix} x \\ y\end{pmatrix} = \begin{pmatrix} x + 1 \\ y\end{pmatrix}$ linear? Is $T\begin{pmatrix} x \\ y\end{pmatrix} = \begin{pmatrix} x^2 \\ y\end{pmatrix}$? (Answer: neither. The first sends the origin to $(1, 0)$, so it fails the fixed-origin test. The second fixes the origin, but $T(2\mathbf{i}) = \begin{pmatrix} 4 \\ 0\end{pmatrix} \neq 2T(\mathbf{i}) = \begin{pmatrix} 2 \\ 0\end{pmatrix}$, so scaling fails. Fixing the origin is necessary but not sufficient.)

# The standard transformations of the plane
In each case below, find where $\mathbf{i}$ and $\mathbf{j}$ go, and write those images as columns. Do this every time rather than memorising a table: it takes ten seconds and cannot be misremembered.

**Reflections in the axes and in $y = \pm x$.**
- Reflection in the $x$-axis: $\mathbf{i}$ stays put, $\mathbf{j} \to -\mathbf{j}$, so the matrix is $\begin{pmatrix} 1 & 0 \\ 0 & -1\end{pmatrix}$, and $(x, y) \to (x, -y)$.
- Reflection in the $y$-axis: $\mathbf{i} \to -\mathbf{i}$, $\mathbf{j}$ stays, giving $\begin{pmatrix} -1 & 0 \\ 0 & 1\end{pmatrix}$, and $(x, y) \to (-x, y)$.
- Reflection in $y = x$: the mirror swaps the axes, $\mathbf{i} \to \mathbf{j}$ and $\mathbf{j} \to \mathbf{i}$, giving $\begin{pmatrix} 0 & 1 \\ 1 & 0\end{pmatrix}$, and $(x, y) \to (y, x)$.
- Reflection in $y = -x$: $\mathbf{i} \to -\mathbf{j}$ and $\mathbf{j} \to -\mathbf{i}$, giving $\begin{pmatrix} 0 & -1 \\ -1 & 0\end{pmatrix}$, and $(x, y) \to (-y, -x)$.

Every one of these has determinant $-1$: area is kept and orientation is reversed, as a mirror should do.

**Rotation about the origin.** Let $R_\theta$ be the rotation through angle $\theta$ **anticlockwise** about the origin (the positive direction; a clockwise rotation through $\theta$ is $R_{-\theta}$). The vector $\mathbf{i}$, of length 1 along the positive $x$-axis, turns to the unit vector at angle $\theta$, which is $\begin{pmatrix} \cos\theta \\ \sin\theta\end{pmatrix}$ by the definition of $\cos$ and $\sin$. The vector $\mathbf{j}$ starts at angle $90°$ and turns to angle $90° + \theta$, so it goes to $\begin{pmatrix} \cos(90° + \theta) \\ \sin(90° + \theta)\end{pmatrix} = \begin{pmatrix} -\sin\theta \\ \cos\theta\end{pmatrix}$. Hence
$$R_\theta = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta\end{pmatrix}.$$

::: viz svg | Where the rotation matrix comes from. $\mathbf{i}$ turns through $\theta$ to $(\cos\theta, \sin\theta)$; $\mathbf{j}$ turns through the same $\theta$ to $(-\sin\theta, \cos\theta)$. Notice that the image of $\mathbf{j}$ has a negative $x$-coordinate when $\theta$ is acute: that is where the minus sign in the top right comes from, and it is the sign most often misplaced.
<svg viewBox="0 0 240 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="11">
<g stroke="currentColor" fill="none">
<line x1="20" y1="160" x2="230" y2="160" stroke-width="1"/>
<line x1="120" y1="190" x2="120" y2="10" stroke-width="1"/>
<line x1="120" y1="160" x2="220" y2="160" stroke-width="2.5"/>
<line x1="120" y1="160" x2="120" y2="60" stroke-width="2.5"/>
<line x1="120" y1="160" x2="206.6" y2="110" stroke-width="2.5" stroke-dasharray="6 2"/>
<line x1="120" y1="160" x2="70" y2="73.4" stroke-width="2.5" stroke-dasharray="6 2"/>
<path d="M 160 160 A 40 40 0 0 0 154.6 140" stroke-width="1"/>
<path d="M 120 120 A 40 40 0 0 0 100 125.4" stroke-width="1"/>
<line x1="206.6" y1="110" x2="206.6" y2="160" stroke-dasharray="2 2" stroke-width="0.8"/>
<line x1="70" y1="73.4" x2="120" y2="73.4" stroke-dasharray="2 2" stroke-width="0.8"/>
</g>
<g fill="currentColor">
<text x="210" y="175">i (1, 0)</text>
<text x="124" y="56">j (0, 1)</text>
<text x="170" y="100">(cos θ, sin θ)</text>
<text x="14" y="68">(−sin θ, cos θ)</text>
<text x="163" y="152">θ</text>
<text x="104" y="116">θ</text>
<text x="108" y="174">O</text>
</g>
</svg>
:::

Check familiar cases: $R_{90°} = \begin{pmatrix} 0 & -1 \\ 1 & 0\end{pmatrix}$, $R_{180°} = \begin{pmatrix} -1 & 0 \\ 0 & -1\end{pmatrix} = -I$, $R_{270°} = R_{-90°} = \begin{pmatrix} 0 & 1 \\ -1 & 0\end{pmatrix}$ (a quarter turn clockwise). For $\theta = 60°$, $R_{60°} = \frac12\begin{pmatrix} 1 & -\sqrt3 \\ \sqrt3 & 1\end{pmatrix}$. Every rotation has $\det R_\theta = \cos^2\theta + \sin^2\theta = 1$ and trace $2\cos\theta$.

**Reflection in any line through the origin.** Let $S_\theta$ be the reflection in the line $y = x\tan\theta$, the line through $O$ at angle $\theta$ to the positive $x$-axis. The vector $\mathbf{i}$ is at angle $\theta$ below the mirror, so its image is at angle $\theta$ above it, at angle $2\theta$ to the $x$-axis: $\mathbf{i} \to \begin{pmatrix} \cos2\theta \\ \sin2\theta\end{pmatrix}$. The vector $\mathbf{j}$ is at angle $90°$, which is $90° - \theta$ above the mirror; its image is $90° - \theta$ below the mirror, at angle $\theta - (90° - \theta) = 2\theta - 90°$. So $\mathbf{j} \to \begin{pmatrix} \cos(2\theta - 90°) \\ \sin(2\theta - 90°)\end{pmatrix} = \begin{pmatrix} \sin2\theta \\ -\cos2\theta\end{pmatrix}$. Hence
$$S_\theta = \begin{pmatrix} \cos2\theta & \sin2\theta \\ \sin2\theta & -\cos2\theta\end{pmatrix}.$$
Check: $\theta = 0$ gives the reflection in the $x$-axis, $\theta = 45°$ gives $\begin{pmatrix} 0 & 1 \\ 1 & 0\end{pmatrix}$ (reflection in $y = x$), and $\theta = 90°$ gives the reflection in the $y$-axis. Every reflection has determinant $-\cos^22\theta - \sin^22\theta = -1$ and **trace 0**. This formula is not in every formula booklet, so derive it as above when you need it. If the mirror is given as $y = mx$, use $m = \tan\theta$ and the half-angle forms $\cos2\theta = \frac{1 - m^2}{1 + m^2}$ and $\sin2\theta = \frac{2m}{1 + m^2}$, which give
$$S = \frac{1}{1 + m^2}\begin{pmatrix} 1 - m^2 & 2m \\ 2m & m^2 - 1\end{pmatrix}.$$
For $y = 2x$: $S = \frac15\begin{pmatrix} -3 & 4 \\ 4 & 3\end{pmatrix}$. Check that a point on the mirror stays put: $S\begin{pmatrix} 1 \\ 2\end{pmatrix} = \frac15\begin{pmatrix} -3 + 8 \\ 4 + 6\end{pmatrix} = \begin{pmatrix} 1 \\ 2\end{pmatrix}$, and a point on the perpendicular reverses: $S\begin{pmatrix} 2 \\ -1\end{pmatrix} = \frac15\begin{pmatrix} -6 - 4 \\ 8 - 3\end{pmatrix} = \begin{pmatrix} -2 \\ 1\end{pmatrix}$.

**Enlargement centred on the origin, scale factor $k$.** Every vector is multiplied by $k$, so $\mathbf{i} \to k\mathbf{i}$ and $\mathbf{j} \to k\mathbf{j}$, giving $kI = \begin{pmatrix} k & 0 \\ 0 & k\end{pmatrix}$, with determinant $k^2$. A negative scale factor, say $k = -2$, sends each point to the other side of the origin at twice the distance; it is the same as a rotation through $180°$ combined with an enlargement of scale factor 2.

**Stretches parallel to the axes.** A stretch **parallel to the $x$-axis**, scale factor $k$, multiplies every $x$-coordinate by $k$ and leaves $y$-coordinates alone: $\begin{pmatrix} k & 0 \\ 0 & 1\end{pmatrix}$. The $y$-axis (where $x = 0$) does not move, so describe it as "stretch parallel to the $x$-axis, scale factor $k$, with the $y$-axis invariant". Similarly a stretch parallel to the $y$-axis, scale factor $k$, is $\begin{pmatrix} 1 & 0 \\ 0 & k\end{pmatrix}$. The matrix $\begin{pmatrix} p & 0 \\ 0 & q\end{pmatrix}$ is the two stretches together (in either order, since diagonal matrices commute); when $p = q$ it is an enlargement. Watch the wording: "parallel to the $x$-axis" describes the direction in which points move, not the line that stays fixed.

**Shears.** A shear with the **$x$-axis invariant** slides each point parallel to the $x$-axis by an amount proportional to its height: $(x, y) \to (x + ky, y)$. So $\mathbf{i}$ stays and $\mathbf{j} \to \begin{pmatrix} k \\ 1\end{pmatrix}$:
$$\begin{pmatrix} 1 & k \\ 0 & 1\end{pmatrix} \quad (x\text{-axis invariant}), \qquad \begin{pmatrix} 1 & 0 \\ k & 1\end{pmatrix} \quad (y\text{-axis invariant}).$$
Shears have determinant 1: like pushing a pack of cards sideways, they change shape but not area. OCR's specification says a shear is defined by its invariant line and the image of one point not on it, so expect questions like: "the shear $S$ has the $x$-axis invariant and maps $(3, 2)$ to $(9, 2)$; find its matrix". The point moves $6$ to the right at height 2, so $k = 3$ and $S = \begin{pmatrix} 1 & 3 \\ 0 & 1\end{pmatrix}$.

**Which transformations are isometries?** Rotations and reflections keep every length; they are the **isometries** among linear transformations. Enlargements keep shape but scale length by $|k|$. Stretches and shears change shape. You can test a matrix for being length-preserving by checking that its columns are perpendicular unit vectors, that is, $M^{\mathrm{T}}M = I$.

**Pause and predict.** What is $S_\theta$ for $\theta = 30°$, and where does it send $\mathbf{i}$? (Answer: $2\theta = 60°$, so $S = \frac12\begin{pmatrix} 1 & \sqrt3 \\ \sqrt3 & -1\end{pmatrix}$, and $\mathbf{i} \to \left(\frac12, \frac{\sqrt3}{2}\right)$, the unit vector at $60°$: the mirror at $30°$ bisects the angle between $\mathbf{i}$ and its image, as it must.)

# Reading a matrix: identifying a transformation
Exam questions often run backwards: here is a matrix, "describe fully the single geometrical transformation" it represents. "Describe fully" means giving **every** piece of information that pins the transformation down:
- **Rotation**: the angle, the direction (anticlockwise or clockwise) and the centre (the origin).
- **Reflection**: the equation of the mirror line.
- **Enlargement**: the scale factor and the centre (the origin).
- **Stretch**: the direction (parallel to which axis), the scale factor, and which axis is invariant.
- **Shear**: the invariant line and the image of one point (or the shear factor and direction).

**A method that always works.**
1. **Find the images of $\mathbf{i}$ and $\mathbf{j}$**: they are the columns. Sketch them. Often this alone shows what the transformation is.
2. **Compute the determinant.** If $\det M = 1$ it may be a rotation or a shear; if $\det M = -1$ and the columns are perpendicular unit vectors it is a reflection; if $|\det M| \neq 1$ there is a scaling (an enlargement, stretch, or a combination).
3. **Check the columns.** If they are perpendicular and of equal length $r$, the matrix is $r$ times a rotation or reflection: $\begin{pmatrix} a & -b \\ b & a\end{pmatrix}$ is $r R_\theta$ with $r = \sqrt{a^2 + b^2}$ and $\theta$ found from $\cos\theta = \frac ar$, $\sin\theta = \frac br$ (use both, so the quadrant is right); $\begin{pmatrix} a & b \\ b & -a\end{pmatrix}$ is $r S_\phi$ with $\cos2\phi = \frac ar$, $\sin2\phi = \frac br$.
4. **Check by a point**: pick one point and confirm your description sends it to the matrix's image.

**Two ways to tell a rotation from a reflection.** The determinant is $+1$ for a rotation and $-1$ for a reflection. Visually, a rotation keeps the order "$\mathbf{i}$ then $\mathbf{j}$ anticlockwise" for the images, and a reflection reverses it. The trace gives the angle of a rotation, $\operatorname{tr}R_\theta = 2\cos\theta$, while every reflection has trace 0.

**A worked reading.** $M = \begin{pmatrix} 0.6 & -0.8 \\ 0.8 & 0.6\end{pmatrix}$. The columns $(0.6, 0.8)$ and $(-0.8, 0.6)$ are unit vectors ($0.36 + 0.64 = 1$) and perpendicular, and $\det M = 0.36 + 0.64 = 1$. It has the form $\begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta\end{pmatrix}$ with $\cos\theta = 0.6$ and $\sin\theta = 0.8$, both positive, so $\theta$ is acute: $\theta = \arctan\frac43 \approx 53.1°$. Description: rotation through $53.1°$ anticlockwise about the origin.

**Another.** $N = \begin{pmatrix} 0 & 3 \\ -3 & 0\end{pmatrix}$. Columns $(0, -3)$ and $(3, 0)$: $\mathbf{i}$ has gone to three times $-\mathbf{j}$, a quarter turn clockwise, and $\mathbf{j}$ to three times $\mathbf{i}$, also a quarter turn clockwise. So $N = 3R_{-90°}$: rotation through $90°$ clockwise about $O$ followed by enlargement scale factor 3 centred on $O$ (these commute, so the order does not matter). The determinant $9 = 3^2$ agrees.

Use the interactive grid to train your eye. For each matrix, predict the transformation before you set the sliders.

::: viz matrix a=-1 b=0 c=0 d=1 | This starts as the reflection in the $y$-axis: det $= -1$ and the readout says orientation is flipped. Try four more and name each before looking: $a = 0, b = 1, c = 1, d = 0$ (reflection in $y = x$); $a = 2, b = 0, c = 0, d = 1$ (stretch parallel to the $x$-axis, factor 2); $a = 1, b = 0, c = -1, d = 1$ (shear with the $y$-axis invariant); $a = 0, b = 2, c = -2, d = 0$ (quarter turn clockwise with enlargement factor 2, det $4$). The dashed lines, when they appear, are lines that map onto themselves: the next lesson is about them.
:::

**Pause and predict.** Describe fully the transformation with matrix $\begin{pmatrix} -1 & 0 \\ 0 & -1\end{pmatrix}$. (Answer: rotation through $180°$ about the origin, which is the same as enlargement scale factor $-1$ centred on the origin. Either description earns full marks; "reflection in the origin" is not a standard term and should be avoided.)

# Successive transformations
**Order of composition.** Suppose $T$ has matrix $A$ and $U$ has matrix $B$. Apply $T$ first, then $U$: the point $\mathbf{x}$ goes first to $A\mathbf{x}$, then to $B(A\mathbf{x}) = (BA)\mathbf{x}$, by associativity. So
$$\textbf{"$T$ followed by $U$" has matrix } BA.$$
The matrix of the **first** transformation is written on the **right**, next to the vector it acts on. Read a product $BA\mathbf{x}$ from right to left, like composite functions $g(f(x))$ in A-level Mathematics, where $f$ is applied first. This is exactly what the Edexcel guidance means by "$AB$ means $B$ applied first, then $A$". Getting the order wrong is the single most common error in this topic, because matrix multiplication is not commutative.

**An example of non-commutativity.** Let $X = \begin{pmatrix} 1 & 0 \\ 0 & -1\end{pmatrix}$ (reflection in the $x$-axis) and $Q = R_{90°} = \begin{pmatrix} 0 & -1 \\ 1 & 0\end{pmatrix}$.
- Reflect, then rotate: $QX = \begin{pmatrix} 0 & -1 \\ 1 & 0\end{pmatrix}\begin{pmatrix} 1 & 0 \\ 0 & -1\end{pmatrix} = \begin{pmatrix} 0 & 1 \\ 1 & 0\end{pmatrix}$, the reflection in $y = x$.
- Rotate, then reflect: $XQ = \begin{pmatrix} 1 & 0 \\ 0 & -1\end{pmatrix}\begin{pmatrix} 0 & -1 \\ 1 & 0\end{pmatrix} = \begin{pmatrix} 0 & -1 \\ -1 & 0\end{pmatrix}$, the reflection in $y = -x$.
Follow the point $(1, 0)$ to see it physically: reflect (stays at $(1, 0)$), rotate (goes to $(0, 1)$), which is where reflection in $y = x$ sends it. In the other order: rotate to $(0, 1)$, reflect to $(0, -1)$, which is where reflection in $y = -x$ sends it.

**Rotation followed by rotation.** Turning through $\alpha$ then through $\beta$ is turning through $\alpha + \beta$, so we expect $R_\beta R_\alpha = R_{\alpha + \beta}$. Multiplying out confirms it, and in doing so proves the compound angle formulae:
$$R_\beta R_\alpha = \begin{pmatrix} \cos\beta\cos\alpha - \sin\beta\sin\alpha & -\cos\beta\sin\alpha - \sin\beta\cos\alpha \\ \sin\beta\cos\alpha + \cos\beta\sin\alpha & -\sin\beta\sin\alpha + \cos\beta\cos\alpha\end{pmatrix} = \begin{pmatrix} \cos(\alpha + \beta) & -\sin(\alpha + \beta) \\ \sin(\alpha + \beta) & \cos(\alpha + \beta)\end{pmatrix}.$$
Rotations about the origin commute with each other, and $R_\theta^n = R_{n\theta}$. So $R_\theta^n = I$ exactly when $n\theta$ is a whole number of turns: for $\theta = 72°$, $R^5 = R_{360°} = I$.

**Reflection followed by reflection: the hardest idea.** What do two reflections make? Each reverses orientation, so together they preserve it, and they fix the origin; the composite must be a rotation about the origin. Which rotation? Here is the result, then three ways to see it.

**Theorem.** Reflection in the line at angle $\alpha$, followed by reflection in the line at angle $\beta$ (both through the origin), is the rotation about the origin through $2(\beta - \alpha)$:
$$S_\beta S_\alpha = R_{2(\beta - \alpha)}.$$

*Algebraically.* Multiply the matrices and use the compound angle formulae:
$$S_\beta S_\alpha = \begin{pmatrix} \cos2\beta\cos2\alpha + \sin2\beta\sin2\alpha & \cos2\beta\sin2\alpha - \sin2\beta\cos2\alpha \\ \sin2\beta\cos2\alpha - \cos2\beta\sin2\alpha & \sin2\beta\sin2\alpha + \cos2\beta\cos2\alpha\end{pmatrix} = \begin{pmatrix} \cos2(\beta - \alpha) & -\sin2(\beta - \alpha) \\ \sin2(\beta - \alpha) & \cos2(\beta - \alpha)\end{pmatrix}.$$

*Geometrically.* Take a point $P$ at angle $\phi$ from the $x$-axis. The first mirror is at angle $\alpha$, so $P$ goes to angle $2\alpha - \phi$ (as far past the mirror as it was before it). The second mirror at $\beta$ sends angle $2\alpha - \phi$ to $2\beta - (2\alpha - \phi) = \phi + 2(\beta - \alpha)$. Distance from $O$ never changes. So every point turns through $2(\beta - \alpha)$, whatever $\phi$ was.

*Numerically.* Reflect in the $x$-axis ($\alpha = 0$) then in $y = x$ ($\beta = 45°$): the theorem predicts $R_{90°}$. Indeed $\begin{pmatrix} 0 & 1 \\ 1 & 0\end{pmatrix}\begin{pmatrix} 1 & 0 \\ 0 & -1\end{pmatrix} = \begin{pmatrix} 0 & -1 \\ 1 & 0\end{pmatrix} = R_{90°}$. In the other order, $\alpha = 45°$, $\beta = 0$, we get $R_{-90°}$, a quarter turn clockwise: swapping the order reverses the rotation, which is another face of non-commutativity.

Step through the geometric argument below.

::: viz steps | Why two reflections make a rotation through twice the angle between the mirrors. Before pressing Next, predict where the point goes.
**Start.** Take mirrors $m_1$ at angle $\alpha$ and $m_2$ at angle $\beta$, both through $O$, and a point $P$ at distance $r$ from $O$ and angle $\phi$.
--- step
**First reflection, in $m_1$.** Reflection keeps distance from $O$ (it lies on the mirror) and swaps angles about $\alpha$: angle $\phi$ becomes $2\alpha - \phi$. Check with $\alpha = 0$: angle $\phi$ becomes $-\phi$, the reflection in the $x$-axis.
--- step
**Second reflection, in $m_2$.** Same rule about $\beta$: angle $2\alpha - \phi$ becomes $2\beta - (2\alpha - \phi) = \phi + 2(\beta - \alpha)$. Distance is still $r$.
--- step
**Conclusion.** Every point keeps its distance from $O$ and has its angle increased by the same amount $2(\beta - \alpha)$, which does not depend on $\phi$. That is the definition of the rotation $R_{2(\beta - \alpha)}$ about $O$. In matrices: $S_\beta S_\alpha = R_{2(\beta - \alpha)}$, with $S_\alpha$ on the right because it acts first.
--- step
**Numbers.** Mirrors at $20°$ (first) and $65°$ (second): rotation through $2(65° - 20°) = 90°$ anticlockwise. Mirrors in the other order: $2(20° - 65°) = -90°$, a quarter turn clockwise.
:::

**Reflection and rotation together.** Because a rotation preserves orientation and a reflection reverses it, a reflection combined with a rotation (in either order) reverses orientation, and it fixes the origin, so it is a reflection. Multiplying out gives $S_\alpha R_\theta = S_{\alpha - \theta/2}$ (rotate through $\theta$ first, then reflect in the line at $\alpha$) and $R_\theta S_\alpha = S_{\alpha + \theta/2}$ (reflect first, then rotate). Check the second with $\alpha = 0$, $\theta = 90°$: reflect in the $x$-axis then rotate a quarter turn gives $S_{45°}$, the reflection in $y = x$, exactly the $QX$ found above. You do not need to memorise these; you need to be able to multiply the matrices and identify the answer.

**Longer chains.** For three transformations $T_1$, then $T_2$, then $T_3$, with matrices $A_1$, $A_2$, $A_3$, the single matrix is $A_3A_2A_1$. Multiply in either grouping, $(A_3A_2)A_1$ or $A_3(A_2A_1)$, since multiplication is associative, but never change the order of the factors.

**Pause and predict.** Reflection in $y = x$ is applied, then rotation through $90°$ anticlockwise. What single transformation results? (Answer: $R_{90°}S_{45°} = \begin{pmatrix} 0 & -1 \\ 1 & 0\end{pmatrix}\begin{pmatrix} 0 & 1 \\ 1 & 0\end{pmatrix} = \begin{pmatrix} -1 & 0 \\ 0 & 1\end{pmatrix}$, the reflection in the $y$-axis. By the rule above, $S_{45° + 45°} = S_{90°}$, which is the $y$-axis. Check with $(1, 0)$: reflect to $(0, 1)$, rotate to $(-1, 0)$.)

# Inverse transformations, area and orientation
**The inverse transformation.** If $T$ has a non-singular matrix $M$, the transformation that undoes it has matrix $M^{-1}$: from $\mathbf{x}' = M\mathbf{x}$ we get $\mathbf{x} = M^{-1}\mathbf{x}'$. This is how you find **the object, given the image**. If $M = \begin{pmatrix} 2 & 1 \\ 3 & -2\end{pmatrix}$ sends $P$ to $(5, 4)$, then $\det M = -7$ and
$$P = \frac{1}{-7}\begin{pmatrix} -2 & -1 \\ -3 & 2\end{pmatrix}\begin{pmatrix} 5 \\ 4\end{pmatrix} = \frac{1}{-7}\begin{pmatrix} -14 \\ -7\end{pmatrix} = \begin{pmatrix} 2 \\ 1\end{pmatrix}.$$
Check: $M\begin{pmatrix} 2 \\ 1\end{pmatrix} = \begin{pmatrix} 5 \\ 4\end{pmatrix}$.

The inverses of the standard transformations are the ones your intuition predicts, and matching the intuition to the algebra is a good check:
- $R_\theta^{-1} = R_{-\theta}$: undo a turn by turning back.
- $S_\theta^{-1} = S_\theta$: a reflection is **self-inverse**, $S_\theta^2 = I$. You can verify: $S_\theta^2$ has top-left entry $\cos^22\theta + \sin^22\theta = 1$ and top-right $\cos2\theta\sin2\theta - \sin2\theta\cos2\theta = 0$.
- $(kI)^{-1} = \frac1kI$: undo an enlargement by the reciprocal scale factor.
- $\begin{pmatrix} 1 & k \\ 0 & 1\end{pmatrix}^{-1} = \begin{pmatrix} 1 & -k \\ 0 & 1\end{pmatrix}$: undo a shear by the opposite shear.
- $\begin{pmatrix} k & 0 \\ 0 & 1\end{pmatrix}^{-1} = \begin{pmatrix} \frac1k & 0 \\ 0 & 1\end{pmatrix}$.

**Inverse of a composite.** "$T$ then $U$" has matrix $BA$, so it is undone by $(BA)^{-1} = A^{-1}B^{-1}$: undo $U$ first, then undo $T$. This is the shoes-and-socks rule from the previous lesson, now with a physical meaning.

**Singular matrices.** If $\det M = 0$, the transformation squashes the plane onto a line through the origin (or onto the origin itself). Many points share each image, so there is no inverse transformation. For example $\begin{pmatrix} 2 & 4 \\ 1 & 2\end{pmatrix}$ sends every point onto the line $y = \frac12x$: its columns $(2, 1)$ and $(4, 2)$ are parallel. Such a matrix is not one of the standard transformations but it is still linear; questions sometimes ask for the line onto which the plane is mapped.

**Area and orientation.** From the previous lesson, the area of an image is $|\det M|$ times the area of the object, and a negative determinant means orientation is reversed. Combine this with composition: $\det(BA) = \det B\det A$, so the area scale factors of successive transformations multiply, and orientation is reversed overall exactly when an odd number of the factors reverse it. A reflection followed by a stretch of factor 3 followed by a reflection has determinant $(-1)(3)(-1) = 3$: area tripled, orientation kept.

The plot below makes the area scale factor of a rotation followed by an enlargement visible as a function of the scale factor.

::: viz plot x=-3:3 y=-4:10 | The horizontal axis is the scale factor $k$. The matrix $kR_\theta$ (rotate, then enlarge by $k$) has determinant $k^2$, whatever $\theta$ is: the first curve. Drag $\theta$ (in radians) and notice that nothing happens to it, because rotation never changes area. The second curve is the determinant of $\begin{pmatrix} k & 0 \\ 0 & 1\end{pmatrix}S_\theta$, a reflection then a stretch: it is the straight line $-k$, negative for positive $k$ because the reflection flips orientation. Where do the two curves give the same absolute value? At $k^2 = |k|$, so $k = \pm1$ (and $k = 0$).
y = x^2*(cos(t)^2 + sin(t)^2)
y = -x*(cos(2*t)^2 + sin(2*t)^2)
param t = 0.5 [0, 6.28]
:::

**Pause and predict.** A triangle of area 5 is reflected in $y = x$ and then sheared by $\begin{pmatrix} 1 & 4 \\ 0 & 1\end{pmatrix}$. What is the area of the final image, and is it a mirror image of the original? (Answer: $|(-1)(1)| \times 5 = 5$, and yes, its orientation is reversed, because the determinant of the composite is $-1$.)

# Transformations in three dimensions
In three dimensions a linear transformation is a $3 \times 3$ matrix, and the same principle holds: **the columns are the images of $\mathbf{i}$, $\mathbf{j}$ and $\mathbf{k}$**. The specifications limit the 3-D transformations you must know to reflections in the coordinate planes and rotations about the coordinate axes.

**Reflections in the coordinate planes.** Reflection in the plane $z = 0$ (the $xy$-plane) leaves $\mathbf{i}$ and $\mathbf{j}$ alone and sends $\mathbf{k}$ to $-\mathbf{k}$; similarly for the others:
$$\text{in } x = 0: \begin{pmatrix} -1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1\end{pmatrix}, \quad \text{in } y = 0: \begin{pmatrix} 1 & 0 & 0 \\ 0 & -1 & 0 \\ 0 & 0 & 1\end{pmatrix}, \quad \text{in } z = 0: \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & -1\end{pmatrix}.$$
The coordinate **perpendicular** to the mirror plane changes sign. Each has determinant $-1$: volume kept, orientation (handedness) reversed, so a right-handed glove becomes a left-handed one.

**Rotations about the coordinate axes.** A rotation about the $z$-axis leaves $\mathbf{k}$ fixed and turns the $xy$-plane exactly as $R_\theta$ does, so
$$R_z(\theta) = \begin{pmatrix} \cos\theta & -\sin\theta & 0 \\ \sin\theta & \cos\theta & 0 \\ 0 & 0 & 1\end{pmatrix}.$$
The **sense** of a rotation about an axis is fixed by the convention that it is anticlockwise when viewed from the positive end of the axis looking towards the origin (equivalently, by the right-hand grip rule: thumb along the positive axis, fingers curl in the positive direction). For the $x$-axis, the "plane" being turned is the $yz$-plane, with $y$ playing the part of the first axis and $z$ the second: $\mathbf{j} \to \cos\theta\,\mathbf{j} + \sin\theta\,\mathbf{k}$ and $\mathbf{k} \to -\sin\theta\,\mathbf{j} + \cos\theta\,\mathbf{k}$. For the $y$-axis the cyclic order is $z$ then $x$ (because $\mathbf{k} \times \mathbf{i} = \mathbf{j}$), so $\mathbf{k} \to \cos\theta\,\mathbf{k} + \sin\theta\,\mathbf{i}$ and $\mathbf{i} \to -\sin\theta\,\mathbf{k} + \cos\theta\,\mathbf{i}$. Writing these images as columns:
$$R_x(\theta) = \begin{pmatrix} 1 & 0 & 0 \\ 0 & \cos\theta & -\sin\theta \\ 0 & \sin\theta & \cos\theta\end{pmatrix}, \qquad R_y(\theta) = \begin{pmatrix} \cos\theta & 0 & \sin\theta \\ 0 & 1 & 0 \\ -\sin\theta & 0 & \cos\theta\end{pmatrix}.$$
**The $y$-axis rotation has its signs the other way round** from the other two: the minus sign is in the bottom left. That is not a misprint. It is the cyclic order $x \to y \to z \to x$ at work. Check: a quarter turn about the $y$-axis should send $\mathbf{k}$ (pointing towards you, if $y$ points up and $x$ right) to $\mathbf{i}$. The third column of $R_y(90°)$ is $(\sin90°, 0, \cos90°) = (1, 0, 0) = \mathbf{i}$. Correct. Your formula booklet may list these matrices; know how to derive them anyway, and always check the sign with one quarter turn.

Each rotation has determinant 1 (expand along the row or column containing the 1), and the entry 1 on the diagonal marks the axis: every point on the axis is fixed.

**Composites in 3-D.** These work exactly as in 2-D: "$T$ followed by $U$" is $BA$. For example, a rotation through $90°$ about the $z$-axis followed by reflection in the plane $x = 0$:
$$\begin{pmatrix} -1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1\end{pmatrix}\begin{pmatrix} 0 & -1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1\end{pmatrix} = \begin{pmatrix} 0 & 1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1\end{pmatrix},$$
which swaps $x$ and $y$: it is the reflection in the plane $y = x$. (That plane is not on the specification's list as a single transformation, but you can recognise it from the columns.) Its determinant is $(-1)(1) = -1$, as it must be for a reflection.

**Pause and predict.** Where does a rotation through $180°$ about the $x$-axis send the point $(2, 3, 5)$? (Answer: $R_x(180°)$ has $\cos180° = -1$ and $\sin180° = 0$, so it is $\operatorname{diag}(1, -1, -1)$ and the image is $(2, -3, -5)$. A half turn about an axis negates both coordinates perpendicular to it, not just one: negating only $z$ would be the reflection in $z = 0$.)

# How linear transformations are examined
**"Write down the matrix representing..."** Usually 1 or 2 marks, no working needed. Sketch the images of $\mathbf{i}$ and $\mathbf{j}$, write them as columns, and leave exact values ($\frac{\sqrt3}{2}$, not $0.866$).

**"Describe fully the single geometrical transformation represented by $M$."** Two or three marks: one for the type, the rest for the details. Use the four-step method: columns, determinant, structure, check a point. Give every required detail (angle with direction and centre; mirror line as an equation; scale factor with centre; axis and factor for stretches). Angles to 1 decimal place if not exact.

**"$T_1$ followed by $T_2$; find the matrix of the composite and describe it."** Write the product in the correct order **before** multiplying, with words: "$T_1$ then $T_2$ is $M_2M_1$". Then multiply and identify. If your answer is not a recognisable transformation, you probably multiplied in the wrong order or slipped a sign; checking with the image of one point usually reveals which.

**"Find the image of the shape and its area."** Multiply the matrix by a $2 \times n$ matrix whose columns are the vertices, so all images come out at once. For the area, use $|\det M| \times$ (area of object) rather than computing the image's area from coordinates.

**"Find the object, given the image."** Use $M^{-1}$, or solve the two simultaneous equations directly.

**"Prove that..."** Typical: prove that $R_\alpha R_\beta = R_{\alpha + \beta}$, or that two reflections give a rotation, or that $M^n = I$. Multiply symbolic matrices, simplify with compound angle formulae and state the conclusion in words. Proof by induction is sometimes required for powers, such as $\begin{pmatrix} 1 & k \\ 0 & 1\end{pmatrix}^n = \begin{pmatrix} 1 & nk \\ 0 & 1\end{pmatrix}$ (an $n$-fold shear is a single shear with $n$ times the factor).

**"Find the matrix that maps these points to those."** If you are given images of two non-parallel vectors, write the matrix equation $MP = Q$ with the vectors as columns, and solve $M = QP^{-1}$, multiplying on the right.

**Calculator use.** The boards allow calculators that multiply matrices. Use one to check numerical products, but write the product in the right order first, and when a question says "show that" or involves exact surds, set out the working by hand.

# Worked examples
::: example d1 | Writing down a reflection and finding an image
Write down the matrix $M$ representing reflection in the line $y = -x$. The triangle $T$ has vertices $P(1, 1)$, $Q(4, 1)$ and $R(1, 3)$. Find the vertices of its image $T'$ under $M$, the area of $T'$, and state whether $T'$ has the same orientation as $T$.
--- solution
**Matrix.** Reflection in $y = -x$ sends $\mathbf{i}$ to $-\mathbf{j}$ and $\mathbf{j}$ to $-\mathbf{i}$, so
$$M = \begin{pmatrix} 0 & -1 \\ -1 & 0\end{pmatrix}. \quad \text{B1}$$

**Image.** Multiply $M$ by the matrix of vertices:
$$\begin{pmatrix} 0 & -1 \\ -1 & 0\end{pmatrix}\begin{pmatrix} 1 & 4 & 1 \\ 1 & 1 & 3\end{pmatrix} = \begin{pmatrix} -1 & -1 & -3 \\ -1 & -4 & -1\end{pmatrix}. \quad \text{M1}$$
So $P'(-1, -1)$, $Q'(-1, -4)$, $R'(-3, -1)$. A1

**Area.** $T$ is right-angled at $P$ with legs $PQ = 3$ and $PR = 2$, so its area is $\frac12 \times 3 \times 2 = 3$. Since $\det M = 0 - 1 = -1$, area of $T' = |{-1}| \times 3 = 3$ square units. B1

**Orientation.** $\det M < 0$, so orientation is reversed: $PQR$ is anticlockwise and $P'Q'R'$ is clockwise. B1

*Check.* A point on the mirror, $(2, -2)$, should be fixed: $M\begin{pmatrix} 2 \\ -2\end{pmatrix} = \begin{pmatrix} 2 \\ -2\end{pmatrix}$. Correct.
:::

::: example d2 | Describing transformations from their matrices
Describe fully the single geometrical transformation represented by each matrix.
(a) $A = \frac12\begin{pmatrix} 1 & -\sqrt3 \\ \sqrt3 & 1\end{pmatrix}$ (b) $B = \frac12\begin{pmatrix} 1 & \sqrt3 \\ \sqrt3 & -1\end{pmatrix}$ (c) $C = \begin{pmatrix} 1 & 0 \\ -2 & 1\end{pmatrix}$ (d) $D = \begin{pmatrix} -2 & 0 \\ 0 & -2\end{pmatrix}$
--- solution
**(a)** $\det A = \frac14(1 + 3) = 1$ and $A$ has the form $\begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta\end{pmatrix}$ with $\cos\theta = \frac12$, $\sin\theta = \frac{\sqrt3}{2}$. M1 Both positive, so $\theta = 60°$. A is a **rotation through $60°$ anticlockwise about the origin**. A1

**(b)** $\det B = \frac14(-1 - 3) = -1$, trace 0, and $B$ has the form $\begin{pmatrix} \cos2\theta & \sin2\theta \\ \sin2\theta & -\cos2\theta\end{pmatrix}$ with $\cos2\theta = \frac12$, $\sin2\theta = \frac{\sqrt3}{2}$, so $2\theta = 60°$ and $\theta = 30°$. M1 B is a **reflection in the line $y = x\tan30° = \frac{1}{\sqrt3}x$**. A1 Check: the point $(\sqrt3, 1)$ is on the mirror, and $B\begin{pmatrix} \sqrt3 \\ 1\end{pmatrix} = \frac12\begin{pmatrix} \sqrt3 + \sqrt3 \\ 3 - 1\end{pmatrix} = \begin{pmatrix} \sqrt3 \\ 1\end{pmatrix}$. Fixed, as it should be.

**(c)** $\mathbf{j} \to \mathbf{j}$, so the $y$-axis is unchanged, and $(x, y) \to (x, y - 2x)$: every point moves parallel to the $y$-axis by $-2$ times its $x$-coordinate. $\det C = 1$. M1 C is a **shear with the $y$-axis invariant, mapping $(1, 0)$ to $(1, -2)$** (equivalently, shear parallel to the $y$-axis with shear factor $-2$). A1

**(d)** $D = -2I$, so every position vector is multiplied by $-2$. D is an **enlargement, scale factor $-2$, centre the origin** (or: rotation through $180°$ about the origin combined with enlargement scale factor 2 centred on the origin). B1 The determinant 4 confirms the area scale factor $(-2)^2$.
:::

::: example d2 | A composite and its order
The transformation $T_1$ is a reflection in the $x$-axis and $T_2$ is a rotation through $90°$ anticlockwise about the origin.
(a) Find the matrix of $T_1$ followed by $T_2$, and describe the single transformation it represents.
(b) Find the matrix of $T_2$ followed by $T_1$, and describe it.
(c) Find the image of $(3, -1)$ under each composite.
--- solution
$T_1$: $X = \begin{pmatrix} 1 & 0 \\ 0 & -1\end{pmatrix}$; $T_2$: $Q = \begin{pmatrix} 0 & -1 \\ 1 & 0\end{pmatrix}$. B1

**(a)** $T_1$ then $T_2$ is $QX$ (first transformation on the right). M1
$$QX = \begin{pmatrix} 0 & -1 \\ 1 & 0\end{pmatrix}\begin{pmatrix} 1 & 0 \\ 0 & -1\end{pmatrix} = \begin{pmatrix} 0 & 1 \\ 1 & 0\end{pmatrix}. \quad \text{A1}$$
This is the **reflection in the line $y = x$**. A1

**(b)** $T_2$ then $T_1$ is $XQ$:
$$XQ = \begin{pmatrix} 1 & 0 \\ 0 & -1\end{pmatrix}\begin{pmatrix} 0 & -1 \\ 1 & 0\end{pmatrix} = \begin{pmatrix} 0 & -1 \\ -1 & 0\end{pmatrix}, \quad \text{A1}$$
the **reflection in the line $y = -x$**. A1

**(c)** $QX\begin{pmatrix} 3 \\ -1\end{pmatrix} = \begin{pmatrix} -1 \\ 3\end{pmatrix}$ and $XQ\begin{pmatrix} 3 \\ -1\end{pmatrix} = \begin{pmatrix} 1 \\ -3\end{pmatrix}$. B1

*Check (a) step by step:* $(3, -1)$ reflected in the $x$-axis is $(3, 1)$; rotated a quarter turn anticlockwise, $(x, y) \to (-y, x)$, gives $(-1, 3)$. Agrees. Both composites reverse orientation (determinant $-1$), as a reflection combined with a rotation must.
:::

::: example d3 | Recognising an oblique reflection
Let $M = \frac15\begin{pmatrix} 3 & 4 \\ 4 & -3\end{pmatrix}$.
(a) Show that $M$ represents a reflection, and find the equation of its mirror line.
(b) Find the image of the point $(5, 0)$ and verify that the mirror line is the perpendicular bisector of the segment joining $(5, 0)$ to its image.
(c) Without multiplying, write down $M^2$ and $M^{17}$.
--- solution
**(a)** $\det M = \frac{1}{25}(-9 - 16) = -1$ and the trace is 0. M1 The matrix has the form $\begin{pmatrix} \cos2\theta & \sin2\theta \\ \sin2\theta & -\cos2\theta\end{pmatrix}$ with $\cos2\theta = \frac35$, $\sin2\theta = \frac45$, so $M = S_\theta$, a reflection in the line $y = x\tan\theta$. A1

Find $\tan\theta$ from the half-angle identity:
$$\tan\theta = \frac{\sin2\theta}{1 + \cos2\theta} = \frac{4/5}{8/5} = \frac12. \quad \text{M1}$$
Mirror line: $y = \frac12x$. A1 ($2\theta = \arctan\frac43 \approx 53.13°$, so $\theta \approx 26.57°$.)

*Check:* $M\begin{pmatrix} 2 \\ 1\end{pmatrix} = \frac15\begin{pmatrix} 6 + 4 \\ 8 - 3\end{pmatrix} = \begin{pmatrix} 2 \\ 1\end{pmatrix}$, so points on $y = \frac12x$ are fixed.

**(b)** $M\begin{pmatrix} 5 \\ 0\end{pmatrix} = \begin{pmatrix} 3 \\ 4\end{pmatrix}$. B1 The midpoint of $(5, 0)$ and $(3, 4)$ is $(4, 2)$, which lies on $y = \frac12x$. M1 The segment has direction $(-2, 4)$ and the mirror has direction $(2, 1)$; their scalar product is $-4 + 4 = 0$, so they are perpendicular. A1 Hence the mirror is the perpendicular bisector.

**(c)** A reflection is self-inverse, so $M^2 = I$. B1 Then $M^{17} = (M^2)^8M = M$. B1
:::

::: example d3 | A composite in three dimensions
$T_1$ is the rotation through $90°$ about the $x$-axis (anticlockwise when viewed from the positive $x$-axis towards the origin) and $T_2$ is the reflection in the plane $y = 0$.
(a) Write down the matrices $A$ of $T_1$ and $B$ of $T_2$.
(b) Find the matrix $C$ of $T_1$ followed by $T_2$, and the image of $(1, 2, 3)$.
(c) Find $\det C$ and interpret it.
(d) Find the set of points fixed by $C$.
--- solution
**(a)** $R_x(90°)$ fixes $\mathbf{i}$, sends $\mathbf{j} \to \mathbf{k}$ and $\mathbf{k} \to -\mathbf{j}$:
$$A = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 0 & -1 \\ 0 & 1 & 0\end{pmatrix}, \qquad B = \begin{pmatrix} 1 & 0 & 0 \\ 0 & -1 & 0 \\ 0 & 0 & 1\end{pmatrix}. \quad \text{B1 B1}$$

**(b)** $T_1$ then $T_2$ is $BA$: M1
$$C = BA = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & 1 & 0\end{pmatrix}. \quad \text{A1}$$
$C\begin{pmatrix} 1 \\ 2 \\ 3\end{pmatrix} = \begin{pmatrix} 1 \\ 3 \\ 2\end{pmatrix}$. A1 Check step by step: $T_1$ sends $(1, 2, 3)$ to $(1, -3, 2)$, then $T_2$ negates $y$, giving $(1, 3, 2)$. Agrees.

**(c)** $\det C = \det B\det A = (-1)(1) = -1$. B1 Volumes are unchanged and orientation is reversed: the composite is a reflection-type transformation (it swaps $y$ and $z$, which is reflection in the plane $y = z$). B1

**(d)** Fixed points satisfy $C\mathbf{x} = \mathbf{x}$: $(x, z, y) = (x, y, z)$, so $y = z$ with $x$ free. M1 The fixed points form the plane $y = z$, the mirror plane, as expected for a reflection. A1
:::

::: stretch | A rotation built from three shears
Image-editing software sometimes rotates a picture by applying three shears in a row, because a shear only slides whole rows or columns of pixels sideways, which is cheap and loses no pixels. Let $U = \begin{pmatrix} 1 & -t \\ 0 & 1\end{pmatrix}$ and $L = \begin{pmatrix} 1 & 0 \\ s & 1\end{pmatrix}$.
(a) Find $ULU$ in terms of $s$ and $t$.
(b) Show that $ULU = R_\theta$ when $t = \tan\frac\theta2$ and $s = \sin\theta$, for $-180° < \theta < 180°$.
(c) Hence explain why no product of shears of these two kinds can ever be a reflection, and why $\theta = 180°$ needs a different approach.
--- solution
**(a)** $LU = \begin{pmatrix} 1 & -t \\ s & 1 - st\end{pmatrix}$, so
$$ULU = \begin{pmatrix} 1 & -t \\ 0 & 1\end{pmatrix}\begin{pmatrix} 1 & -t \\ s & 1 - st\end{pmatrix} = \begin{pmatrix} 1 - st & -t - t(1 - st) \\ s & 1 - st\end{pmatrix} = \begin{pmatrix} 1 - st & -2t + st^2 \\ s & 1 - st\end{pmatrix}.$$

**(b)** We need $1 - st = \cos\theta$, $s = \sin\theta$ and $-2t + st^2 = -\sin\theta$. With $t = \tan\frac\theta2$ and $s = \sin\theta = 2\sin\frac\theta2\cos\frac\theta2$:
$$st = 2\sin\tfrac\theta2\cos\tfrac\theta2 \cdot \frac{\sin\frac\theta2}{\cos\frac\theta2} = 2\sin^2\tfrac\theta2 = 1 - \cos\theta,$$
so $1 - st = \cos\theta$. For the top-right entry, $-2t + st^2 = -t(2 - st) = -t(1 + \cos\theta) = -\tan\tfrac\theta2 \cdot 2\cos^2\tfrac\theta2 = -2\sin\tfrac\theta2\cos\tfrac\theta2 = -\sin\theta$. All four entries match $R_\theta$. The condition $-180° < \theta < 180°$ ensures $\cos\frac\theta2 \neq 0$, so $t$ is defined.

**(c)** Every shear has determinant 1, so any product of shears has determinant $1^n = 1$, while every reflection has determinant $-1$. So no product of shears is a reflection: shears can never reverse orientation. At $\theta = 180°$, $t = \tan90°$ is undefined: the three-shear trick breaks down, and in practice a half turn is done as two quarter turns (each of which is three shears with $t = \tan45° = 1$, $s = 1$), or by simply reversing the order of rows and columns.

*Numerical check:* for $\theta = 90°$, $t = 1$, $s = 1$: $ULU = \begin{pmatrix} 0 & -1 \\ 1 & 0\end{pmatrix} = R_{90°}$.
:::

# Common mistakes
- **Multiplying in the wrong order** for successive transformations. "$A$ then $B$" is $BA$: the first transformation goes on the right, next to the vector.
- **Writing images as rows instead of columns.** The image of $\mathbf{i}$ is the first **column**.
- **Misplacing the minus sign in $R_\theta$.** It is in the top right: $\begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta\end{pmatrix}$. Check with $\theta = 90°$: $\mathbf{i}$ must go to $\mathbf{j}$.
- **Misplacing the sign in $R_y(\theta)$** in three dimensions, by copying the pattern of $R_x$ and $R_z$. For the $y$-axis the minus sign is bottom left.
- **Confusing "stretch parallel to the $x$-axis"** (which moves points horizontally and leaves the $y$-axis fixed) with "stretch with the $x$-axis invariant".
- **Incomplete descriptions**: a rotation without its direction or centre, a reflection without the equation of the mirror, an enlargement without its centre.
- **Thinking a translation or a rotation about a point other than the origin is linear.** Linear transformations fix the origin.
- **Using degrees from the calculator without checking the quadrant**: $\arctan$ alone cannot tell $\theta$ from $\theta + 180°$; use the signs of both $\cos\theta$ and $\sin\theta$.
- **Using the negative determinant as an area.** Area scale factor is $|\det M|$.

# Exam technique
- Before any multiplication for a composite, write in words: "$T_1$ followed by $T_2$ is represented by $M_2M_1$". This line often earns the method mark by itself.
- For "describe fully", list the details required for that type of transformation and tick them off.
- Sketch $\mathbf{i}$, $\mathbf{j}$ and their images. A ten-second sketch catches most sign errors.
- Keep exact values: $\frac{\sqrt3}{2}$, $\frac{1}{\sqrt2}$. Give angles in degrees to 1 decimal place only if they are not exact.
- Check every answer with one point: does your described transformation send $(1, 0)$ to the first column?
- For areas of images, quote "area of image $= |\det M| \times$ area of object".
- To identify a composite, use determinant and trace first: determinant $-1$ with trace 0 and perpendicular unit columns means a reflection; determinant 1 with perpendicular unit columns means a rotation with $\cos\theta = \frac12\operatorname{tr}$.

# Board notes
- **AQA 7367**: statement C3, "Use matrices to represent linear transformations in 2-D; successive transformations; single transformations in 3-D", with 3-D limited to reflection in one of $x = 0$, $y = 0$ or $z = 0$ and rotation about one of the coordinate axes. Shears and stretches are examined in 2-D. AQA questions frequently ask for the angle of a rotation from a matrix given with surds.
- **Edexcel 9FM0**: Core Pure statement 3.3. The listed 2-D transformations are reflections in the axes and in $y = \pm x$, rotations about the origin, stretches parallel to the axes and enlargements about the origin; shears are not named in the 9FM0 guidance, though a question can still give you a shear matrix and ask what it does. The guidance states the composition convention ("$AB$ means $B$ applied first"). The 3-D content has the same limits as AQA.
- **OCR H245**: Pure Core 4.03d (2-D, including "shear parallel to either coordinate axis", defined by the invariant axis and the image of a point), 4.03e (successive transformations) and 4.03f (single transformations in 3-D, same limits).
- **All boards**: check your formulae booklet for the rotation matrices; the reflection in $y = x\tan\theta$ should be derived, not assumed to be given. Calculators with matrix functions are allowed, but "show that" and exact-value questions require working by hand.

# Connections
- **Matrix arithmetic**: matrix multiplication is composition of transformations, which is why it is associative but not commutative.
- **Determinants and inverses**: the determinant is the signed area (or volume) scale factor, and the inverse matrix is the inverse transformation.
- **Invariant points and lines** (next lesson): which points and lines a transformation leaves alone; the dashed lines on the interactive grid.
- **Eigenvalues and diagonalisation**: directions that a transformation only stretches, and how they turn powers of a matrix into powers of numbers.
- **Complex numbers**: multiplication by $re^{i\theta}$ is the linear transformation $rR_\theta$, with matrix $\begin{pmatrix} a & -b \\ b & a\end{pmatrix}$ for $a + bi$; de Moivre's theorem is $R_\theta^n = R_{n\theta}$.
- **A-level Mathematics**: compound angle formulae (proved here by $R_\beta R_\alpha = R_{\alpha + \beta}$) and transformations of graphs (stretches).
- **Computer science**: graphics pipelines, game engines and image rotation by shears; at Cambridge, Part IA Introduction to Graphics uses $3 \times 3$ and $4 \times 4$ transformation matrices.

# Summary
- A transformation is linear if $T(\lambda\mathbf{x} + \mu\mathbf{y}) = \lambda T(\mathbf{x}) + \mu T(\mathbf{y})$. Every linear transformation is a matrix whose **columns are the images of $\mathbf{i}$ and $\mathbf{j}$** (and $\mathbf{k}$). It fixes the origin and keeps lines straight and parallel.
- $R_\theta = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta\end{pmatrix}$ (anticlockwise), $S_\theta = \begin{pmatrix} \cos2\theta & \sin2\theta \\ \sin2\theta & -\cos2\theta\end{pmatrix}$ (reflection in $y = x\tan\theta$), enlargement $kI$, stretches $\operatorname{diag}(k, 1)$ and $\operatorname{diag}(1, k)$, shears $\begin{pmatrix} 1 & k \\ 0 & 1\end{pmatrix}$ and $\begin{pmatrix} 1 & 0 \\ k & 1\end{pmatrix}$.
- "$T$ then $U$" is $BA$: first transformation on the right.
- $R_\beta R_\alpha = R_{\alpha + \beta}$; $S_\beta S_\alpha = R_{2(\beta - \alpha)}$; a reflection combined with a rotation is a reflection.
- Inverse transformation: $M^{-1}$. Reflections are self-inverse. Area scale factor $|\det M|$; negative determinant means orientation reversed.
- 3-D: reflections in coordinate planes negate one coordinate; $R_x$, $R_y$, $R_z$ fix their axis, and $R_y$ has its minus sign bottom left.

# Sources
- Department for Education, *Further mathematics AS and A level subject content* (2016), matrices content, as reproduced in the board specifications below.
- AQA, *A-level Further Mathematics 7367 specification*, subject content "Compulsory content", section C (Matrices), statement C3: https://www.aqa.org.uk/subjects/mathematics/a-level/further-mathematics-7367/specification/subject-content/compulsory-content
- Pearson Edexcel, *A level Further Mathematics 9FM0 specification*, Core Pure Mathematics topic 3, statement 3.3 with guidance: https://qualifications.pearson.com/content/dam/pdf/A%20Level/Mathematics/2017/specification-and-sample-assesment/a-level-l3-further-mathematics-specification.pdf
- OCR, *AS and A Level Further Mathematics A specification* (H235/H245), Pure Core 4.03d to 4.03f: https://ocr-live-prd95.cambridgeassessment.org.uk/Images/308750-specification-accredited-as-level-gce-further-mathematics-a-h235.pdf
- 3Blue1Brown, *Essence of linear algebra*, chapters 3 ("Linear transformations and matrices") and 4 ("Matrix multiplication as composition"): https://3blue1brown.com/topics/linear-algebra
- MIT OpenCourseWare 18.06SC Linear Algebra (Fall 2011), Unit II session "Linear transformations and their matrices": https://ocw.mit.edu/18-06SCF11
- AMSP Further Mathematics videos, Core Pure matrices (transformations): https://amsp.org.uk/teachers/a-level-further-mathematics/resources/fm-videos/

# Retrieval
Q: What are the columns of the matrix of a linear transformation of the plane?
A: The images of $\mathbf{i}$ and $\mathbf{j}$, in that order.

Q: Write down the matrix of the rotation through $\theta$ anticlockwise about the origin.
A: $\begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta\end{pmatrix}$.

Q: Write down the matrix of the reflection in $y = x\tan\theta$.
A: $\begin{pmatrix} \cos2\theta & \sin2\theta \\ \sin2\theta & -\cos2\theta\end{pmatrix}$: note the double angle.

Q: Transformation $A$ is followed by transformation $B$. Which product represents the composite?
A: $BA$: the first transformation is on the right.

Q: Reflection in the line at angle $\alpha$ is followed by reflection in the line at angle $\beta$. What is the result?
A: Rotation about the origin through $2(\beta - \alpha)$.

Q: Why is a translation not a linear transformation?
A: A linear transformation must fix the origin, since $T(\mathbf{0}) = \mathbf{0}$; a non-zero translation moves it.

Q: What are the determinant and trace of every reflection matrix in 2-D?
A: Determinant $-1$, trace 0.

Q: What is the matrix of the shear with the $x$-axis invariant that maps $(0, 1)$ to $(k, 1)$, and its determinant?
A: $\begin{pmatrix} 1 & k \\ 0 & 1\end{pmatrix}$, determinant 1.

Q: Where is the minus sign in $R_y(\theta)$?
A: Bottom left: $R_y(\theta) = \begin{pmatrix} \cos\theta & 0 & \sin\theta \\ 0 & 1 & 0 \\ -\sin\theta & 0 & \cos\theta\end{pmatrix}$.

Q: What must you state to describe a rotation fully?
A: The angle, the direction (anticlockwise or clockwise) and the centre (the origin).

# Questions
::: q mcq d1 id=lt-01 sec=1
Which of these transformations of the plane is **not** a linear transformation?
- [ ] Rotation through $45°$ about the origin
- [ ] Stretch parallel to the $y$-axis with scale factor 3
- [x] Translation by the vector $\begin{pmatrix} 1 \\ 0\end{pmatrix}$
- [ ] Reflection in the line $y = -x$
- [ ] Enlargement with scale factor $-2$ centred on the origin
--- explanation
A linear transformation always fixes the origin, because $T(\mathbf{0}) = T(0\mathbf{x}) = 0T(\mathbf{x}) = \mathbf{0}$. The translation sends the origin to $(1, 0)$, so it cannot be linear. Each of the others fixes the origin and has a matrix: $R_{45°}$, $\operatorname{diag}(1, 3)$, $\begin{pmatrix} 0 & -1 \\ -1 & 0\end{pmatrix}$ and $-2I$. A negative scale factor does not stop an enlargement centred on the origin being linear.
:::

::: q mcq d1 id=lt-02 sec=2 kind=detail
For the linear transformation with matrix $M = \begin{pmatrix} a & b \\ c & d\end{pmatrix}$, which statement is correct?
- [ ] The rows of $M$ are the images of $\mathbf{i}$ and $\mathbf{j}$
- [x] The first column $\begin{pmatrix} a \\ c\end{pmatrix}$ is the image of $\mathbf{i}$ and the second column is the image of $\mathbf{j}$
- [ ] The first column is the image of $\mathbf{j}$ and the second is the image of $\mathbf{i}$
- [ ] The diagonal entries $a$ and $d$ are the images of the axes
--- explanation
$M\mathbf{i} = \begin{pmatrix} a & b \\ c & d\end{pmatrix}\begin{pmatrix} 1 \\ 0\end{pmatrix} = \begin{pmatrix} a \\ c\end{pmatrix}$, the first column, and $M\mathbf{j}$ is the second column. Writing the images as rows gives the transpose $M^{\mathrm{T}}$, a different matrix in general; swapping the columns gives a different transformation; single entries are numbers, not images of vectors.
:::

::: q numeric d1 id=lt-03 sec=2 answer=-1 tol=0
The transformation $T$ has matrix $\begin{pmatrix} 2 & -1 \\ 3 & 4\end{pmatrix}$. Find the $x$-coordinate of the image of the point $(2, 5)$.
--- explanation
$\begin{pmatrix} 2 & -1 \\ 3 & 4\end{pmatrix}\begin{pmatrix} 2 \\ 5\end{pmatrix} = \begin{pmatrix} 4 - 5 \\ 6 + 20\end{pmatrix} = \begin{pmatrix} -1 \\ 26\end{pmatrix}$, so the $x$-coordinate is $-1$.
:::

::: q mcq d1 id=lt-04 sec=3 kind=detail
Which matrix represents reflection in the line $y = -x$?
- [ ] $\begin{pmatrix} 0 & 1 \\ 1 & 0\end{pmatrix}$
- [x] $\begin{pmatrix} 0 & -1 \\ -1 & 0\end{pmatrix}$
- [ ] $\begin{pmatrix} -1 & 0 \\ 0 & -1\end{pmatrix}$
- [ ] $\begin{pmatrix} 0 & -1 \\ 1 & 0\end{pmatrix}$
- [ ] $\begin{pmatrix} -1 & 0 \\ 0 & 1\end{pmatrix}$
--- explanation
The mirror $y = -x$ sends $\mathbf{i} = (1, 0)$ to $(0, -1)$ and $\mathbf{j} = (0, 1)$ to $(-1, 0)$; these are the columns. The first option is the reflection in $y = x$; the third is the half turn $-I$ (determinant $+1$, so not a reflection); the fourth is the rotation through $90°$ anticlockwise; the last is the reflection in the $y$-axis.
:::

::: q mcq d2 id=lt-05 sec=3 kind=detail
A shear has the $x$-axis invariant and maps the point $(2, 1)$ to $(5, 1)$. Which is its matrix?
- [ ] $\begin{pmatrix} 1 & 0 \\ 3 & 1\end{pmatrix}$
- [ ] $\begin{pmatrix} 1 & 1.5 \\ 0 & 1\end{pmatrix}$
- [x] $\begin{pmatrix} 1 & 3 \\ 0 & 1\end{pmatrix}$
- [ ] $\begin{pmatrix} 2.5 & 0 \\ 0 & 1\end{pmatrix}$
--- explanation
With the $x$-axis invariant the shear is $(x, y) \to (x + ky, y)$. Here $2 + k(1) = 5$, so $k = 3$ and the matrix is $\begin{pmatrix} 1 & 3 \\ 0 & 1\end{pmatrix}$. The first option has the $y$-axis invariant instead. The second divides the movement by the $x$-coordinate instead of the $y$-coordinate (the shift is proportional to height). The last is a stretch, which happens to send $(2, 1)$ to $(5, 1)$ as well, but it is not a shear: it does not have determinant 1 and moves points on the $x$-axis.
:::

::: q numeric d2 id=lt-06 sec=3 answer=1 tol=0.001
The point $(2, 0)$ is rotated through $30°$ anticlockwise about the origin. Find the $y$-coordinate of its image.
--- explanation
$R_{30°}\begin{pmatrix} 2 \\ 0\end{pmatrix} = \begin{pmatrix} 2\cos30° \\ 2\sin30°\end{pmatrix} = \begin{pmatrix} \sqrt3 \\ 1\end{pmatrix}$, so the $y$-coordinate is 1.
:::

::: q mcq d2 id=lt-07 sec=4
Which description fits the matrix $\begin{pmatrix} 0 & 2 \\ -2 & 0\end{pmatrix}$?
- [ ] Rotation through $90°$ anticlockwise about $O$ combined with enlargement scale factor 2 centred on $O$
- [x] Rotation through $90°$ clockwise about $O$ combined with enlargement scale factor 2 centred on $O$
- [ ] Reflection in $y = -x$ combined with enlargement scale factor 2 centred on $O$
- [ ] Enlargement scale factor $-2$ centred on $O$
--- explanation
The columns are the images: $\mathbf{i} \to (0, -2)$ and $\mathbf{j} \to (2, 0)$. Each basis vector is turned a quarter turn **clockwise** and doubled, so the matrix is $2R_{-90°}$. The anticlockwise option would send $\mathbf{i}$ to $(0, 2)$. A reflection would have negative determinant, but here $\det = 0 - (-4) = 4 > 0$. Enlargement by $-2$ is $-2I$, which sends $\mathbf{i}$ to $(-2, 0)$.
:::

::: q numeric d2 id=lt-08 sec=4 answer=0.6667 tol=0.001
The matrix $\frac{1}{13}\begin{pmatrix} 5 & 12 \\ 12 & -5\end{pmatrix}$ represents reflection in the line $y = mx$. Find $m$.
--- explanation
Matching $\begin{pmatrix} \cos2\theta & \sin2\theta \\ \sin2\theta & -\cos2\theta\end{pmatrix}$ gives $\cos2\theta = \frac5{13}$, $\sin2\theta = \frac{12}{13}$. Then $m = \tan\theta = \frac{\sin2\theta}{1 + \cos2\theta} = \frac{12/13}{18/13} = \frac23 \approx 0.6667$. Check: $(3, 2)$ should be fixed, and $\frac1{13}(15 + 24, 36 - 10) = (3, 2)$.
:::

::: q mcq d1 id=lt-09 sec=5 kind=detail
Transformation $P$ has matrix $\mathbf{P}$ and transformation $Q$ has matrix $\mathbf{Q}$. Which matrix represents "$P$ followed by $Q$"?
- [ ] $\mathbf{P}\mathbf{Q}$
- [x] $\mathbf{Q}\mathbf{P}$
- [ ] $\mathbf{P} + \mathbf{Q}$
- [ ] Either $\mathbf{P}\mathbf{Q}$ or $\mathbf{Q}\mathbf{P}$, since they are equal
--- explanation
A point $\mathbf{x}$ goes first to $\mathbf{P}\mathbf{x}$, then to $\mathbf{Q}(\mathbf{P}\mathbf{x}) = (\mathbf{Q}\mathbf{P})\mathbf{x}$: the first transformation is on the right. $\mathbf{P}\mathbf{Q}$ is "$Q$ followed by $P$", which is different in general because matrix multiplication is not commutative. A sum of matrices does not represent doing one transformation after another.
:::

::: q mcq d2 id=lt-10 sec=5
The plane is reflected in the line $y = x$ and then rotated through $90°$ anticlockwise about the origin. Which single transformation is equivalent?
- [ ] Reflection in the $x$-axis
- [x] Reflection in the $y$-axis
- [ ] Rotation through $180°$ about the origin
- [ ] Reflection in the line $y = -x$
- [ ] The identity
--- explanation
The matrix is $R_{90°}S_{45°} = \begin{pmatrix} 0 & -1 \\ 1 & 0\end{pmatrix}\begin{pmatrix} 0 & 1 \\ 1 & 0\end{pmatrix} = \begin{pmatrix} -1 & 0 \\ 0 & 1\end{pmatrix}$, the reflection in the $y$-axis. Check with $(1, 0)$: reflect to $(0, 1)$, rotate to $(-1, 0)$. A rotation combined with a reflection reverses orientation, which rules out the half turn and the identity. The reflection in the $x$-axis is what you get in the other order: $S_{45°}R_{90°} = \begin{pmatrix} 1 & 0 \\ 0 & -1\end{pmatrix}$.
:::

::: q numeric d2 id=lt-11 sec=5 answer=90 tol=0
The plane is reflected in the line through $O$ at $20°$ to the positive $x$-axis, and then in the line through $O$ at $65°$ to the positive $x$-axis. The result is a rotation about $O$ through $\phi$ degrees anticlockwise. Find $\phi$.
--- explanation
$S_\beta S_\alpha = R_{2(\beta - \alpha)}$ with $\alpha = 20°$ (first) and $\beta = 65°$ (second): $\phi = 2(65 - 20) = 90$.
:::

::: q mcq d1 id=lt-12 sec=6 kind=detail
What is the inverse of the shear with matrix $\begin{pmatrix} 1 & k \\ 0 & 1\end{pmatrix}$?
- [ ] $\begin{pmatrix} 1 & 0 \\ k & 1\end{pmatrix}$
- [x] $\begin{pmatrix} 1 & -k \\ 0 & 1\end{pmatrix}$
- [ ] $\begin{pmatrix} 1 & \frac1k \\ 0 & 1\end{pmatrix}$
- [ ] $\begin{pmatrix} -1 & k \\ 0 & -1\end{pmatrix}$
--- explanation
The determinant is 1, so the inverse is $\begin{pmatrix} 1 & -k \\ 0 & 1\end{pmatrix}$: undo a shear by the opposite shear, along the same invariant line. The first option is the transpose, a shear with the other axis invariant. The reciprocal shear factor does not undo the shift: $(0, 1) \to (k, 1) \to (k + \frac1k, 1)$. The last option has the signs of the formula on the wrong entries.
:::

::: q numeric d2 id=lt-13 sec=6 answer=56 tol=0
A triangle of area 4 square units is transformed by the matrix $\begin{pmatrix} 3 & 1 \\ -2 & 4\end{pmatrix}$. Find the area of its image.
--- explanation
$\det = 3 \times 4 - 1 \times (-2) = 14$, so the area of the image is $|14| \times 4 = 56$ square units.
:::

::: q mcq d2 id=lt-14 sec=6
For which of these transformations is the matrix $M$ always equal to its own inverse?
- [ ] A rotation about the origin through $90°$
- [ ] A shear with the $x$-axis invariant
- [x] A reflection in any line through the origin
- [ ] A stretch parallel to the $x$-axis with scale factor 2
--- explanation
Reflecting twice in the same mirror returns every point, so $S_\theta^2 = I$ and $S_\theta^{-1} = S_\theta$. A quarter turn has $R_{90°}^2 = R_{180°} = -I \neq I$. Two equal shears give a shear with double the factor. Two stretches by 2 give a stretch by 4. (A half turn, $-I$, is also self-inverse, but it is not among the options.)
:::

::: q mcq d1 id=lt-15 sec=7 kind=detail
Which matrix represents reflection in the plane $y = 0$?
- [ ] $\begin{pmatrix} -1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1\end{pmatrix}$
- [x] $\begin{pmatrix} 1 & 0 & 0 \\ 0 & -1 & 0 \\ 0 & 0 & 1\end{pmatrix}$
- [ ] $\begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & -1\end{pmatrix}$
- [ ] $\begin{pmatrix} -1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & -1\end{pmatrix}$
--- explanation
The plane $y = 0$ contains the $x$- and $z$-axes, so $\mathbf{i}$ and $\mathbf{k}$ are unchanged and $\mathbf{j}$, perpendicular to the plane, reverses: the $y$-coordinate changes sign. The first option is the reflection in $x = 0$ and the third in $z = 0$. The last negates two coordinates; it has determinant $+1$ and is the half turn about the $y$-axis, not a reflection.
:::

::: q numeric d2 id=lt-16 sec=7 answer=-2 tol=0
The point $(1, 2, 3)$ is rotated through $90°$ about the $z$-axis, anticlockwise when viewed from the positive $z$-axis towards the origin. Find the $x$-coordinate of its image.
--- explanation
$R_z(90°) = \begin{pmatrix} 0 & -1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1\end{pmatrix}$ and $R_z(90°)\begin{pmatrix} 1 \\ 2 \\ 3\end{pmatrix} = \begin{pmatrix} -2 \\ 1 \\ 3\end{pmatrix}$. The $x$-coordinate is $-2$.
:::

::: q mcq d2 id=lt-17 sec=7 kind=detail
Which is the matrix of the rotation through $\theta$ about the $y$-axis, using the right-hand convention?
- [ ] $\begin{pmatrix} \cos\theta & 0 & -\sin\theta \\ 0 & 1 & 0 \\ \sin\theta & 0 & \cos\theta\end{pmatrix}$
- [x] $\begin{pmatrix} \cos\theta & 0 & \sin\theta \\ 0 & 1 & 0 \\ -\sin\theta & 0 & \cos\theta\end{pmatrix}$
- [ ] $\begin{pmatrix} 1 & 0 & 0 \\ 0 & \cos\theta & -\sin\theta \\ 0 & \sin\theta & \cos\theta\end{pmatrix}$
- [ ] $\begin{pmatrix} \cos\theta & -\sin\theta & 0 \\ \sin\theta & \cos\theta & 0 \\ 0 & 0 & 1\end{pmatrix}$
--- explanation
For the $y$-axis the cyclic order is $z$ then $x$, so a quarter turn sends $\mathbf{k}$ to $\mathbf{i}$: the third column at $\theta = 90°$ must be $(1, 0, 0)$, which needs $+\sin\theta$ in the top right and the minus sign bottom left. The first option copies the pattern of the other two axes and turns the wrong way (it sends $\mathbf{k}$ to $-\mathbf{i}$). The third and fourth are rotations about the $x$- and $z$-axes.
:::

::: q mcq d1 id=lt-18 sec=8 kind=detail
A question says "describe fully the single geometrical transformation" and the matrix is a rotation. What must the answer contain?
- [ ] The angle only
- [ ] The angle and the determinant
- [x] The word rotation, the angle, the direction (anticlockwise or clockwise) and the centre
- [ ] The images of $\mathbf{i}$ and $\mathbf{j}$
--- explanation
A rotation is pinned down by its centre, angle and sense, and each is worth part of the marks. The determinant is a tool for identifying the type, not part of the description. The images of $\mathbf{i}$ and $\mathbf{j}$ are just the matrix again, not a geometrical description.
:::

::: q numeric d3 id=lt-19 sec=5 answer=12 tol=0
$M$ is the matrix of a rotation through $150°$ anticlockwise about the origin. Find the smallest positive integer $n$ for which $M^n = I$.
--- explanation
$M^n = R_{150n°}$, which equals $I$ exactly when $150n$ is a multiple of 360. The smallest such $n$ is $\frac{\operatorname{lcm}(150, 360)}{150} = \frac{1800}{150} = 12$. Check: $150 \times 12 = 1800 = 5 \times 360$, and no smaller $n$ gives a multiple of 360 (it would need $5n$ divisible by 12).
:::

::: q mcq d2 id=lt-20 sec=2 kind=detail
Which property is **not** guaranteed for every linear transformation of the plane?
- [ ] The origin is mapped to itself
- [ ] Parallel lines are mapped to parallel lines (or both to points)
- [ ] The midpoint of a segment is mapped to the midpoint of the image segment
- [x] The length of every segment is unchanged
--- explanation
The first three follow from linearity: $T(\mathbf{0}) = \mathbf{0}$; lines with direction $\mathbf{d}$ go to lines with direction $M\mathbf{d}$; $T(\frac12(\mathbf{a} + \mathbf{b})) = \frac12(T\mathbf{a} + T\mathbf{b})$. Lengths are kept only by isometries (rotations and reflections). An enlargement or stretch changes them.
:::

::: q numeric d1 id=lt-21 sec=3 kind=detail answer=15 tol=0
The plane is stretched parallel to the $y$-axis with scale factor 3. Find the $y$-coordinate of the image of $(2, 5)$.
--- explanation
The matrix is $\begin{pmatrix} 1 & 0 \\ 0 & 3\end{pmatrix}$: $y$-coordinates are multiplied by 3 and the $x$-axis is invariant. The image is $(2, 15)$.
:::

::: q written d2 id=lt-22 sec=4 marks=5
Let $A = \frac12\begin{pmatrix} -1 & -\sqrt3 \\ \sqrt3 & -1\end{pmatrix}$.
(a) Describe fully the single geometrical transformation represented by $A$.
(b) Hence, without multiplying out, show that $A^3 = I$, and find $A^{-1}$ exactly.
--- markscheme
- M1: compares with $\begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta\end{pmatrix}$, obtaining $\cos\theta = -\frac12$ and $\sin\theta = \frac{\sqrt3}{2}$ (or uses $\det A = 1$ with unit perpendicular columns).
- A1: rotation through $120°$ anticlockwise about the origin (all three details needed).
- M1: $A^3$ is a rotation through $360°$, so $A^3 = I$.
- M1: $A^{-1} = A^2$ (from $A \cdot A^2 = I$), or $A^{-1} = R_{-120°}$.
- A1: $A^{-1} = \frac12\begin{pmatrix} -1 & \sqrt3 \\ -\sqrt3 & -1\end{pmatrix}$.
--- model
(a) $\det A = \frac14(1 + 3) = 1$ and $A = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta\end{pmatrix}$ with $\cos\theta = -\frac12$, $\sin\theta = \frac{\sqrt3}{2}$. Cosine negative and sine positive puts $\theta$ in the second quadrant: $\theta = 120°$. $A$ represents a rotation through $120°$ anticlockwise about the origin.

(b) $A^3$ is three successive rotations of $120°$, a rotation through $360°$, which is the identity: $A^3 = I$. Then $A \cdot A^2 = I$, so $A^{-1} = A^2 = R_{240°} = R_{-120°} = \begin{pmatrix} \cos120° & \sin120° \\ -\sin120° & \cos120°\end{pmatrix} = \frac12\begin{pmatrix} -1 & \sqrt3 \\ -\sqrt3 & -1\end{pmatrix}$.
--- explanation
Using only $\cos\theta = -\frac12$ would allow $\theta = 240°$ as well; the sign of $\sin\theta$ settles the quadrant. The "hence" means you must use the rotation, not multiply three matrices.
:::

::: q written d3 id=lt-23 sec=5 marks=6
$S_\theta$ denotes reflection in the line $y = x\tan\theta$, with matrix $\begin{pmatrix} \cos2\theta & \sin2\theta \\ \sin2\theta & -\cos2\theta\end{pmatrix}$.
(a) Prove that reflection in $y = x\tan\alpha$ followed by reflection in $y = x\tan\beta$ is a rotation about the origin, and state its angle.
(b) Hence describe fully the single transformation equivalent to reflection in the $x$-axis followed by reflection in $y = \sqrt3x$, and write down its matrix.
--- markscheme
- M1: correct order, $S_\beta S_\alpha$ (first transformation on the right).
- M1: multiplies out to obtain entries such as $\cos2\beta\cos2\alpha + \sin2\beta\sin2\alpha$.
- A1: simplifies with compound angle formulae to $\begin{pmatrix} \cos2(\beta - \alpha) & -\sin2(\beta - \alpha) \\ \sin2(\beta - \alpha) & \cos2(\beta - \alpha)\end{pmatrix}$.
- A1: concludes rotation about the origin through $2(\beta - \alpha)$ anticlockwise.
- B1: $\alpha = 0$, $\beta = 60°$, so rotation through $120°$ anticlockwise about the origin.
- B1: matrix $\frac12\begin{pmatrix} -1 & -\sqrt3 \\ \sqrt3 & -1\end{pmatrix}$.
--- model
(a) The composite is $S_\beta S_\alpha$. The top-left entry is $\cos2\beta\cos2\alpha + \sin2\beta\sin2\alpha = \cos(2\beta - 2\alpha)$; the top-right is $\cos2\beta\sin2\alpha - \sin2\beta\cos2\alpha = -\sin(2\beta - 2\alpha)$; the bottom-left is $\sin2\beta\cos2\alpha - \cos2\beta\sin2\alpha = \sin(2\beta - 2\alpha)$; the bottom-right is $\sin2\beta\sin2\alpha + \cos2\beta\cos2\alpha = \cos(2\beta - 2\alpha)$. So
$$S_\beta S_\alpha = \begin{pmatrix} \cos2(\beta - \alpha) & -\sin2(\beta - \alpha) \\ \sin2(\beta - \alpha) & \cos2(\beta - \alpha)\end{pmatrix},$$
which is the rotation about the origin through $2(\beta - \alpha)$ anticlockwise.

(b) The $x$-axis is $\alpha = 0$ and $y = \sqrt3x$ is $\beta = 60°$ ($\tan60° = \sqrt3$). The composite is a rotation through $2(60° - 0°) = 120°$ anticlockwise about the origin, with matrix $\begin{pmatrix} \cos120° & -\sin120° \\ \sin120° & \cos120°\end{pmatrix} = \frac12\begin{pmatrix} -1 & -\sqrt3 \\ \sqrt3 & -1\end{pmatrix}$.
--- explanation
Writing $S_\alpha S_\beta$ gives the rotation through $2(\alpha - \beta)$, the right size but the wrong direction, and loses the first and later marks.
:::

::: q written d3 id=lt-24 sec=7 marks=6
$T_1$ is the rotation through $90°$ about the $x$-axis (anticlockwise when viewed from the positive $x$-axis towards the origin) and $T_2$ is the reflection in the plane $z = 0$.
(a) Find the matrix $C$ representing $T_1$ followed by $T_2$.
(b) Find the image of $(1, 2, 3)$ under $C$.
(c) Find $\det C$ and state what it tells you about the composite.
(d) Find the set of points that are fixed by $C$.
--- markscheme
- B1: $T_1 = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 0 & -1 \\ 0 & 1 & 0\end{pmatrix}$ and $T_2 = \operatorname{diag}(1, 1, -1)$.
- M1: product in the correct order, $T_2T_1$.
- A1: $C = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 0 & -1 \\ 0 & -1 & 0\end{pmatrix}$.
- A1: image $(1, -3, -2)$.
- B1: $\det C = -1$: volume unchanged, orientation reversed.
- B1: fixed points satisfy $y = -z$: the plane $y + z = 0$.
--- model
(a) $C = T_2T_1 = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & -1\end{pmatrix}\begin{pmatrix} 1 & 0 & 0 \\ 0 & 0 & -1 \\ 0 & 1 & 0\end{pmatrix} = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 0 & -1 \\ 0 & -1 & 0\end{pmatrix}$.

(b) $C\begin{pmatrix} 1 \\ 2 \\ 3\end{pmatrix} = \begin{pmatrix} 1 \\ -3 \\ -2\end{pmatrix}$. Check: $T_1$ gives $(1, -3, 2)$ and $T_2$ negates $z$, giving $(1, -3, -2)$.

(c) $\det C = \det T_2\det T_1 = (-1)(1) = -1$. Volumes are unchanged and orientation is reversed.

(d) $C\mathbf{x} = \mathbf{x}$ means $(x, -z, -y) = (x, y, z)$, so $y = -z$ (the third equation $z = -y$ is the same condition) and $x$ is free. The fixed points form the plane $y + z = 0$. (The composite is the reflection in this plane.)
--- explanation
The most common loss is multiplying $T_1T_2$, which gives $\begin{pmatrix} 1 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & 1 & 0\end{pmatrix}$ and the wrong image $(1, 3, 2)$.
:::

::: q written d2 id=lt-25 sec=2 marks=5
A linear transformation $T$ maps $(1, 2)$ to $(4, 3)$ and $(3, -1)$ to $(5, 2)$.
(a) Find the matrix $M$ of $T$.
(b) The triangle with vertices $O$, $(1, 2)$ and $(3, -1)$ is transformed by $T$. Find the area of its image.
--- markscheme
- M1: forms $M\begin{pmatrix} 1 & 3 \\ 2 & -1\end{pmatrix} = \begin{pmatrix} 4 & 5 \\ 3 & 2\end{pmatrix}$ (or four simultaneous equations).
- M1: multiplies on the right by $\begin{pmatrix} 1 & 3 \\ 2 & -1\end{pmatrix}^{-1} = \frac{1}{-7}\begin{pmatrix} -1 & -3 \\ -2 & 1\end{pmatrix}$.
- A1: $M = \begin{pmatrix} 2 & 1 \\ 1 & 1\end{pmatrix}$.
- M1: area of object $\frac12|1(-1) - 2(3)| = \frac72$ and uses $|\det M| \times$ area.
- A1: $\det M = 1$, so image area $\frac72$.
--- model
(a) $M\begin{pmatrix} 1 & 3 \\ 2 & -1\end{pmatrix} = \begin{pmatrix} 4 & 5 \\ 3 & 2\end{pmatrix}$, so $M = \begin{pmatrix} 4 & 5 \\ 3 & 2\end{pmatrix}\cdot\frac{1}{-7}\begin{pmatrix} -1 & -3 \\ -2 & 1\end{pmatrix} = \frac{1}{-7}\begin{pmatrix} -14 & -7 \\ -7 & -7\end{pmatrix} = \begin{pmatrix} 2 & 1 \\ 1 & 1\end{pmatrix}$. Check: $M\begin{pmatrix} 1 \\ 2\end{pmatrix} = \begin{pmatrix} 4 \\ 3\end{pmatrix}$ and $M\begin{pmatrix} 3 \\ -1\end{pmatrix} = \begin{pmatrix} 5 \\ 2\end{pmatrix}$.

(b) The triangle has area $\frac12|x_1y_2 - x_2y_1| = \frac12|1 \times (-1) - 3 \times 2| = \frac72$. Since $\det M = 2 - 1 = 1$, the image also has area $\frac72$ square units.
--- explanation
Putting the inverse on the left ($P^{-1}Q$) gives a wrong matrix: the known vectors multiply $M$ on the right, so the inverse goes on the right.
:::
