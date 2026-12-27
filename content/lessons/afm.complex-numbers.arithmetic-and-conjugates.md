---
id: afm.complex-numbers.arithmetic-and-conjugates
title: Arithmetic and conjugates
version: 1
updated: 2026-12-27
minutes: 110
---
# Objectives
- Explain why the number system is extended by a number $i$ with $i^2 = -1$, and use the words real part, imaginary part, complex number and purely imaginary correctly.
- Add, subtract, multiply and divide complex numbers in the form $x + iy$, and simplify any power of $i$.
- Define the complex conjugate $z^*$, prove its key properties, and use $zz^* = x^2 + y^2$ to divide by "realising the denominator".
- Solve any quadratic equation with real coefficients, and form a quadratic from a given complex root.
- Find the square roots of a complex number by equating real and imaginary parts, and use them to solve quadratics with complex coefficients.
- Prove and use the fact that non-real roots of a polynomial with real coefficients occur in conjugate pairs, and use it to solve cubics and quartics.
- Solve equations involving both $z$ and $z^*$ by writing $z = x + iy$ and equating parts.

# Prerequisites
- Solving quadratics by the formula and by completing the square, and the meaning of the discriminant $b^2 - 4ac$ (A-level Mathematics).
- Expanding brackets and the difference of two squares $(a + b)(a - b) = a^2 - b^2$.
- Solving a pair of simultaneous equations, including one linear and one quadratic.
- Polynomial division and the factor theorem, from A-level Mathematics.
- Proof by deduction: a general argument with letters rather than a check of examples.

# Why complex numbers exist
In GCSE and A-level Mathematics the equation $x^2 + 1 = 0$ has "no solutions". That statement is true for real numbers: the square of any real number is at least 0, so $x^2 = -1$ is impossible. But it is a statement about the numbers we have chosen to work with, not a law of nature. Mathematics has extended its number system several times before. The natural numbers cannot solve $x + 5 = 2$, so we invented negative numbers. The integers cannot solve $3x = 2$, so we use fractions. The rationals cannot solve $x^2 = 2$, so we use irrational numbers such as $\sqrt{2}$. Each time, the new numbers obey the old rules of arithmetic and make more equations solvable. Complex numbers are the next and, remarkably, the last step of this kind for polynomial equations.

The historical push did not come from $x^2 + 1 = 0$, which people were happy to call impossible. It came from cubic equations. In the sixteenth century Italian mathematicians found a formula for the roots of cubics such as $x^3 = 15x + 4$. This equation has the obvious real root $x = 4$, since $64 = 60 + 4$. Yet the formula produced the expression
$$x = \sqrt[3]{2 + \sqrt{-121}} + \sqrt[3]{2 - \sqrt{-121}}.$$
Rafael Bombelli noticed that if you allow $\sqrt{-121} = 11\sqrt{-1}$ and calculate as usual, then $(2 + \sqrt{-1})^3 = 2 + 11\sqrt{-1}$, so the two cube roots are $2 + \sqrt{-1}$ and $2 - \sqrt{-1}$, which add to the real answer 4. Square roots of negative numbers were a necessary step on the way to a real answer. That is the key lesson: complex numbers are not a fantasy bolted on to the reals; they are the setting in which algebra works cleanly.

The payoff is huge. The **fundamental theorem of algebra** says that every polynomial of degree $n$ with complex coefficients has exactly $n$ roots in the complex numbers, counted with multiplicity. You will not prove it at A level, but you will use the consequence for real polynomials constantly: a cubic has 3 roots, a quartic has 4, and the non-real ones come in conjugate pairs. Outside the exam hall, complex numbers describe alternating current in electrical engineering (engineers write $j$ instead of $i$), waves and signals (the Fourier transform), quantum mechanics (the wavefunction is complex), and rotations in computer graphics. For a future computer scientist, the fast Fourier transform, which multiplies huge integers and compresses audio and images, is built entirely on complex arithmetic.

**Where it is examined.** Complex numbers are compulsory core content in every A-level Further Mathematics specification: AQA 7367, Pearson Edexcel 9FM0 (Core Pure) and OCR H245 (pure core). The arithmetic and conjugates in this lesson are the foundation for every later complex numbers topic: Argand diagrams and loci, modulus-argument form, de Moivre's theorem and roots of unity. Questions on this lesson's material appear on almost every Further Maths paper, often as the opening question, and the techniques reappear inside longer questions on polynomials and roots.

# The imaginary unit and the form x + iy
**Definition.** The imaginary unit $i$ is a number with $i^2 = -1$.

We then allow ourselves to add and multiply $i$ with real numbers using all the usual rules of algebra: the commutative, associative and distributive laws. The numbers we can build are all of the form $x + iy$.

**Definition.** A **complex number** is a number $z = x + iy$ where $x$ and $y$ are real. The real number $x$ is the **real part** of $z$, written $\operatorname{Re}(z)$. The real number $y$ is the **imaginary part** of $z$, written $\operatorname{Im}(z)$. The set of all complex numbers is written $\mathbb{C}$.

Notice carefully: the imaginary part is the **real number** $y$, not $iy$. For $z = 3 - 4i$, $\operatorname{Re}(z) = 3$ and $\operatorname{Im}(z) = -4$. This is a frequent source of lost marks.

A complex number with $y = 0$ is just the real number $x$, so every real number is a complex number: $\mathbb{R}$ sits inside $\mathbb{C}$. A complex number with $x = 0$ and $y \neq 0$, such as $5i$, is called **purely imaginary**. A number with $y \neq 0$ is called **non-real**. Writing $z = x + iy$ is called the **Cartesian form** (or algebraic form) of $z$.

**Square roots of negative numbers.** Since $(3i)^2 = 9i^2 = -9$ and $(-3i)^2 = -9$ too, the equation $z^2 = -9$ has the two solutions $z = \pm 3i$. In general, for a positive real number $a$, the solutions of $z^2 = -a$ are $z = \pm i\sqrt{a}$. We write $\sqrt{-a} = i\sqrt{a}$ for the one with positive imaginary part. Be careful: the rule $\sqrt{a}\sqrt{b} = \sqrt{ab}$ holds for $a, b \geq 0$ but **fails** for negative numbers. If it held, we would have $1 = \sqrt{1} = \sqrt{(-1)(-1)} = \sqrt{-1}\sqrt{-1} = i \times i = -1$, a contradiction. The safe method is always to convert first: $\sqrt{-4}\sqrt{-9} = (2i)(3i) = 6i^2 = -6$.

**Equality of complex numbers.** This is the most useful single fact in the topic.

> Two complex numbers are equal if and only if their real parts are equal and their imaginary parts are equal: $a + ib = c + id \iff a = c$ and $b = d$ (for real $a, b, c, d$).

*Proof.* The "if" direction is obvious. For "only if", suppose $a + ib = c + id$. Then $a - c = i(d - b)$. If $d \neq b$, divide to get $i = \dfrac{a - c}{d - b}$, a real number. But the square of a real number is never $-1$, so this is impossible. Hence $d = b$, and then $a - c = 0$, so $a = c$. $\blacksquare$

This gives us a powerful technique called **equating real and imaginary parts**: one equation between complex numbers is really **two** equations between real numbers. Most problems in this lesson come down to it.

**Powers of $i$.** Since $i^2 = -1$:
$$i^1 = i, \quad i^2 = -1, \quad i^3 = i^2 \cdot i = -i, \quad i^4 = (i^2)^2 = 1.$$
After that the pattern repeats with period 4, because $i^{n+4} = i^n \cdot i^4 = i^n$. To simplify $i^n$, divide $n$ by 4 and use the remainder: if $n = 4q + r$ with $r \in \{0, 1, 2, 3\}$, then $i^n = (i^4)^q i^r = i^r$. For example, $i^{27}$: $27 = 4 \times 6 + 3$, so $i^{27} = i^3 = -i$. Negative powers work too: $i^{-1} = \dfrac{1}{i} = \dfrac{i}{i^2} = -i$, which agrees with the pattern since $-1 = 4 \times (-1) + 3$.

**Pause and predict.** Before reading on, find $i^{2026}$ and $i + i^2 + i^3 + i^4$. (Answers: $2026 = 4 \times 506 + 2$, so $i^{2026} = -1$; and $i - 1 - i + 1 = 0$. Any four consecutive powers of $i$ add to 0.)

# Adding, subtracting and multiplying
Because complex numbers obey the usual laws of algebra, we calculate exactly as we would with an expression in a letter $i$, replacing $i^2$ by $-1$ whenever it appears.

**Addition and subtraction** work part by part:
$$(a + ib) + (c + id) = (a + c) + i(b + d), \qquad (a + ib) - (c + id) = (a - c) + i(b - d).$$
For example $(3 - 4i) + (1 + 2i) = 4 - 2i$ and $(3 - 4i) - (1 + 2i) = 2 - 6i$.

**Multiplication** expands the brackets:
$$(a + ib)(c + id) = ac + iad + ibc + i^2 bd = (ac - bd) + i(ad + bc).$$
You do not need to memorise this formula: just expand and use $i^2 = -1$. For example
$$(3 - 4i)(1 + 2i) = 3 + 6i - 4i - 8i^2 = 3 + 2i + 8 = 11 + 2i.$$
The sign error to watch for is in the last term: $(-4i)(2i) = -8i^2 = +8$.

Two special products appear constantly. The **square**:
$$(a + ib)^2 = a^2 + 2abi + i^2 b^2 = (a^2 - b^2) + 2abi.$$
So $(2 + 3i)^2 = 4 - 9 + 12i = -5 + 12i$. And the **difference of two squares**, which leads straight to the conjugate:
$$(a + ib)(a - ib) = a^2 - i^2b^2 = a^2 + b^2.$$
The product is **real** and **non-negative**. For instance $(3 - 4i)(3 + 4i) = 9 + 16 = 25$.

**Multiplication by a real number** scales both parts: $k(a + ib) = ka + ikb$. **Multiplication by $i$** swaps the parts and changes a sign: $i(a + ib) = ia + i^2 b = -b + ia$. So multiplying $3 + 2i$ by $i$ gives $-2 + 3i$, and multiplying again gives $-3 - 2i$, then $2 - 3i$, then back to $3 + 2i$. Four multiplications by $i$ return you to the start, matching $i^4 = 1$.

**A second way to see multiplication: as a matrix.** Here is the idea from a different angle, which pays off when you meet the Argand diagram. Fix $w = a + ib$ and think of "multiply by $w$" as a function that takes $z = x + iy$ to $wz = (ax - by) + i(bx + ay)$. Writing the output as a column of real and imaginary parts,
$$\begin{pmatrix} ax - by \\ bx + ay \end{pmatrix} = \begin{pmatrix} a & -b \\ b & a \end{pmatrix}\begin{pmatrix} x \\ y \end{pmatrix}.$$
So multiplication by $a + ib$ is the linear transformation with matrix $\begin{pmatrix} a & -b \\ b & a \end{pmatrix}$. Multiplication by $i$ (so $a = 0$, $b = 1$) has matrix $\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$, which is a rotation by $90^\circ$ anticlockwise. Rotating twice by $90^\circ$ is rotating by $180^\circ$, which sends every point to its negative: that is the geometric meaning of $i^2 = -1$. The determinant of the matrix is $a^2 + b^2$, the same number as $(a + ib)(a - ib)$; it is the area scale factor of the transformation.

::: viz matrix a=0 b=-1 c=1 d=0 | Multiplying by $i$ is the matrix $\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$: the unit square turns $90^\circ$ anticlockwise and the determinant is 1. To see multiplication by $w = a + ib$, keep $d = a$ and $c = -b$ (so the matrix stays $\begin{pmatrix} a & -b \\ b & a \end{pmatrix}$). Try $a = 1$, $b = -1$, $c = 1$, $d = 1$, which is multiplication by $1 + i$: the square rotates by $45^\circ$ and the determinant is $2 = 1^2 + 1^2$. There are never real eigenvectors unless $c = 0$, because multiplying by a non-real number turns every direction.
:::

**Pause and predict.** Without expanding fully, what is $(1 + i)^2$, and so what is $(1 + i)^4$? (Answer: $(1 + i)^2 = 1 + 2i - 1 = 2i$, so $(1 + i)^4 = (2i)^2 = -4$. Working with a square first is much quicker than expanding a fourth power.)

**Real and non-real in sums and products.** The sum of two non-real numbers can be real, as in $(2 + 3i) + (5 - 3i) = 7$, and the product of two non-real numbers can be real, as in $(2 + 3i)(2 - 3i) = 13$. In both examples the two numbers are related by changing the sign of the imaginary part. That relationship has a name.

# The complex conjugate
**Definition.** The **complex conjugate** of $z = x + iy$ is $z^* = x - iy$.

Many books also use the notation $\bar{z}$ ("z bar"). AQA, Edexcel and OCR exam papers usually write $z^*$; both mean the same thing and you should recognise both. The conjugate of a real number is itself, since $y = 0$. The conjugate of a purely imaginary number is its negative: $(5i)^* = -5i$.

**The three basic identities.** For $z = x + iy$:
$$z + z^* = 2x = 2\operatorname{Re}(z), \qquad z - z^* = 2iy = 2i\operatorname{Im}(z), \qquad zz^* = x^2 + y^2.$$
The first two let you recover the real and imaginary parts from $z$ and $z^*$: $\operatorname{Re}(z) = \tfrac12(z + z^*)$ and $\operatorname{Im}(z) = \tfrac{1}{2i}(z - z^*)$. The third, $zz^* = x^2 + y^2$, is always real and non-negative, and is zero only when $z = 0$. In the next lesson you will meet the **modulus** $|z| = \sqrt{x^2 + y^2}$, the distance of $z$ from the origin in the Argand diagram, and this identity becomes $zz^* = |z|^2$. It is one of the most used facts in the whole of complex numbers.

Two consequences are worth stating as tests:
- $z$ is **real** if and only if $z = z^*$ (because $z - z^* = 2iy$ is zero exactly when $y = 0$).
- $z$ is **purely imaginary or zero** if and only if $z^* = -z$ (because $z + z^* = 2x$ is zero exactly when $x = 0$).

**The conjugate respects arithmetic.** For any complex numbers $z$ and $w$:
1. $(z + w)^* = z^* + w^*$
2. $(z - w)^* = z^* - w^*$
3. $(zw)^* = z^* w^*$
4. $\left(\dfrac{z}{w}\right)^* = \dfrac{z^*}{w^*}$ for $w \neq 0$
5. $(z^*)^* = z$
6. $(z^n)^* = (z^*)^n$ for every positive integer $n$.

These are not obvious for products, so prove them rather than trust them. Let $z = a + ib$ and $w = c + id$.

*Proof of 1.* $z + w = (a + c) + i(b + d)$, so $(z + w)^* = (a + c) - i(b + d) = (a - ib) + (c - id) = z^* + w^*$.

*Proof of 3.* $zw = (ac - bd) + i(ad + bc)$, so $(zw)^* = (ac - bd) - i(ad + bc)$. On the other side,
$$z^* w^* = (a - ib)(c - id) = ac - iad - ibc + i^2 bd = (ac - bd) - i(ad + bc).$$
The two agree. $\blacksquare$

*Proof of 6.* By induction on $n$, using property 3. For $n = 1$ it says $z^* = z^*$. If $(z^k)^* = (z^*)^k$, then $(z^{k+1})^* = (z^k z)^* = (z^k)^* z^* = (z^*)^k z^* = (z^*)^{k+1}$. So it holds for all positive integers $n$ by induction.

*Proof of 4.* Let $q = z/w$, so $z = qw$. By property 3, $z^* = q^* w^*$, so $q^* = z^*/w^*$. (Note $w^* \neq 0$ since $w \neq 0$.)

Property 6 together with properties 1 and 3 is what makes the conjugate pair theorem work later in this lesson: taking the conjugate of a polynomial expression with real coefficients just replaces $z$ by $z^*$.

**A picture of the conjugate.** If you plot $x + iy$ as the point $(x, y)$, which is the Argand diagram of the next lesson, the conjugate $x - iy$ is the point $(x, -y)$: the reflection in the real axis. That is why the conjugate of a real number is itself (points on the mirror line do not move) and why conjugating twice gets you back to the start.

**Pause and predict.** If $zz^* = 25$ and $z + z^* = 6$, what could $z$ be? (Answer: $2x = 6$ gives $x = 3$; then $9 + y^2 = 25$ gives $y = \pm 4$. So $z = 3 + 4i$ or $3 - 4i$.)

# Division
To divide by a complex number we need to get rid of $i$ from the denominator, just as at GCSE you rationalised $\frac{1}{\sqrt{2}}$ to $\frac{\sqrt{2}}{2}$. The tool is the identity $ww^* = c^2 + d^2$, a real number. Multiply the top and bottom of the fraction by the conjugate of the denominator:
$$\frac{a + ib}{c + id} = \frac{(a + ib)(c - id)}{(c + id)(c - id)} = \frac{(ac + bd) + i(bc - ad)}{c^2 + d^2}.$$
Now the denominator is real, so we can split into real and imaginary parts. This process is called **realising the denominator**. Again, do not learn the formula; learn the method.

::: viz steps | Dividing $\dfrac{3 - 4i}{1 + 2i}$ by realising the denominator. Step through and notice that the only clever move is the first one: multiplying top and bottom by the conjugate $1 - 2i$.
**The problem.** Write $\dfrac{3 - 4i}{1 + 2i}$ in the form $x + iy$. The denominator contains $i$, so we cannot yet split it into real and imaginary parts.
--- step
**Multiply top and bottom by the conjugate of the denominator.** The conjugate of $1 + 2i$ is $1 - 2i$:
$$\frac{3 - 4i}{1 + 2i} \times \frac{1 - 2i}{1 - 2i}.$$
Multiplying by $\frac{1 - 2i}{1 - 2i} = 1$ does not change the value.
--- step
**The denominator becomes real.** $(1 + 2i)(1 - 2i) = 1 - 4i^2 = 1 + 4 = 5$.
--- step
**Expand the numerator.** $(3 - 4i)(1 - 2i) = 3 - 6i - 4i + 8i^2 = 3 - 10i - 8 = -5 - 10i$.
--- step
**Divide each part by the real denominator.** $\dfrac{-5 - 10i}{5} = -1 - 2i$.
--- step
**Check by multiplying back.** $(-1 - 2i)(1 + 2i) = -1 - 2i - 2i - 4i^2 = -1 - 4i + 4 = 3 - 4i$. Correct.
:::

**Reciprocals.** The case $a + ib = 1$ gives
$$\frac{1}{z} = \frac{z^*}{zz^*} = \frac{x - iy}{x^2 + y^2}.$$
So every non-zero complex number has a reciprocal, and complex numbers form what mathematicians call a **field**: you can add, subtract, multiply and divide (except by zero) and stay inside $\mathbb{C}$. For example $\dfrac{1}{3 + 4i} = \dfrac{3 - 4i}{25} = \dfrac{3}{25} - \dfrac{4}{25}i$. Notice that when $|z| = 1$, that is $x^2 + y^2 = 1$, the reciprocal is just the conjugate: $\frac{1}{z} = z^*$. You will use that fact repeatedly with roots of unity.

**A second method: equating parts.** You can also divide by solving a multiplication problem. To find $\dfrac{3 - 4i}{1 + 2i} = p + iq$, write $3 - 4i = (p + iq)(1 + 2i) = (p - 2q) + i(2p + q)$. Equating parts: $p - 2q = 3$ and $2p + q = -4$. Solving gives $p = -1$, $q = -2$. This is slower than realising the denominator here, but it is exactly the method you will use when the unknown is buried inside a more complicated equation, so it is worth seeing that the two methods agree.

**Dividing by $i$.** A special case worth knowing: $\dfrac{1}{i} = -i$, so dividing by $i$ is the same as multiplying by $-i$. For example $\dfrac{4 + 6i}{2i} = \dfrac{(4 + 6i)(-i)}{2} = \dfrac{-4i + 6}{2} = 3 - 2i$.

**Pause and predict.** Is $\dfrac{1 + i}{1 - i}$ real, purely imaginary or neither? (Answer: multiply top and bottom by $1 + i$ to get $\frac{(1 + i)^2}{2} = \frac{2i}{2} = i$, purely imaginary.)

# Quadratic equations with real coefficients
Consider $az^2 + bz + c = 0$ with real $a, b, c$ and $a \neq 0$. Completing the square works exactly as before:
$$z = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}.$$
If the discriminant $\Delta = b^2 - 4ac$ is negative, then $\sqrt{\Delta} = i\sqrt{-\Delta} = i\sqrt{4ac - b^2}$ and the roots are
$$z = \frac{-b}{2a} \pm \frac{\sqrt{4ac - b^2}}{2a}\, i.$$
So **every** quadratic with real coefficients now has two roots:
- $\Delta > 0$: two distinct real roots;
- $\Delta = 0$: one repeated real root;
- $\Delta < 0$: two non-real roots, which are **complex conjugates** of each other.

**Example.** $z^2 - 6z + 13 = 0$ has $\Delta = 36 - 52 = -16$, so $z = \frac{6 \pm 4i}{2} = 3 \pm 2i$. Completing the square instead: $(z - 3)^2 + 4 = 0$, so $(z - 3)^2 = -4$, $z - 3 = \pm 2i$, $z = 3 \pm 2i$. Both routes are fine in an exam; completing the square is often quicker when $b$ is even.

**Seeing it on a graph.** Real roots are where the curve $y = x^2 + bx + c$ meets the $x$-axis. When the parabola lifts clear of the axis, the real roots vanish, but the complex roots do not: they move off the real line, one above and one below, staying symmetric about the axis of symmetry $x = -\tfrac{b}{2a}$. The real part of both complex roots is the $x$-coordinate of the vertex.

::: viz plot x=-2:4 y=-3:6 | The curve $y = x^2 - 2x + c$. Drag $c$ from $-2$ upwards. For $c < 1$ the curve crosses the axis twice; at $c = 1$ it touches at $x = 1$; for $c > 1$ there are no crossings, and the roots are $1 \pm i\sqrt{c - 1}$. Notice that the real part of the complex roots is always 1, the $x$-coordinate of the vertex, and that the imaginary part grows as the vertex rises.
y = x^2 - 2*x + c
param c = 2 [-2, 5]
:::

**Sum and product of roots.** If the roots are $\alpha$ and $\beta$, then $az^2 + bz + c = a(z - \alpha)(z - \beta) = a\big(z^2 - (\alpha + \beta)z + \alpha\beta\big)$. Comparing coefficients:
$$\alpha + \beta = -\frac{b}{a}, \qquad \alpha\beta = \frac{c}{a}.$$
For conjugate roots $\alpha = p + iq$ and $\beta = p - iq$, the sum is $2p$ and the product is $p^2 + q^2$, both real, which is why the quadratic has real coefficients.

**Forming a quadratic from one complex root.** This is a standard exam request. If $p + iq$ (with $q \neq 0$) is a root of a quadratic with real coefficients, the other root must be $p - iq$, and the quadratic (taking $a = 1$) is
$$z^2 - 2pz + (p^2 + q^2) = 0.$$
For example, a root of $2 - 5i$ gives $z^2 - 4z + 29 = 0$. A quick alternative: from $z = 2 - 5i$, write $z - 2 = -5i$ and square: $(z - 2)^2 = -25$, so $z^2 - 4z + 4 + 25 = 0$. Squaring after isolating the imaginary part is fast and hard to get wrong.

**Pause and predict.** The equation $z^2 + kz + 10 = 0$, with $k$ real, has a root $-1 + 3i$. Find $k$. (Answer: the roots are $-1 \pm 3i$, with product $1 + 9 = 10$, which matches, and sum $-2 = -k$, so $k = 2$.)

# Square roots of complex numbers
Every non-zero complex number has exactly **two** square roots, which are negatives of each other. To find them, use equating parts. Suppose $(x + iy)^2 = a + ib$ with $x$, $y$ real. Then
$$x^2 - y^2 = a \qquad \text{and} \qquad 2xy = b.$$
These are simultaneous equations in real $x$ and $y$. The cleanest solution substitutes $y = \frac{b}{2x}$ into the first equation (when $b \neq 0$, $x$ cannot be 0):
$$x^2 - \frac{b^2}{4x^2} = a \quad\Longrightarrow\quad 4x^4 - 4ax^2 - b^2 = 0,$$
a quadratic in $x^2$. Since $x$ is real, you need the **positive** root for $x^2$; the negative one is rejected.

**Example: the square roots of $5 - 12i$.** We need $x^2 - y^2 = 5$ and $2xy = -12$, so $y = -\frac{6}{x}$. Then $x^2 - \frac{36}{x^2} = 5$, giving $x^4 - 5x^2 - 36 = 0$, which factorises as $(x^2 - 9)(x^2 + 4) = 0$. Since $x$ is real, $x^2 = 9$ (reject $x^2 = -4$), so $x = 3$ or $x = -3$, with $y = -2$ or $y = 2$ respectively. The square roots are $\pm(3 - 2i)$. Check: $(3 - 2i)^2 = 9 - 12i + 4i^2 = 5 - 12i$.

**A useful shortcut and check.** There is a third equation hidden in the problem. In the next lesson you will see that $|z^2| = |z|^2$; in Cartesian terms, $(x^2 + y^2)^2 = (x^2 - y^2)^2 + (2xy)^2 = a^2 + b^2$. So
$$x^2 + y^2 = \sqrt{a^2 + b^2}.$$
For $5 - 12i$: $x^2 + y^2 = \sqrt{25 + 144} = 13$. Adding to $x^2 - y^2 = 5$ gives $x^2 = 9$; subtracting gives $y^2 = 4$. Then $2xy = -12 < 0$ says $x$ and $y$ have opposite signs, so the roots are $3 - 2i$ and $-3 + 2i$. This route avoids the quartic altogether, and it is worth knowing as a check even if you set out the main working the first way.

**Why not just write $\sqrt{5 - 12i}$?** For a positive real number, $\sqrt{\ }$ means the positive root. For a complex number there is no natural "positive" choice, so at A level we speak of "the square roots of $5 - 12i$" (both of them) rather than use a $\sqrt{\ }$ symbol. In the quadratic formula, $\pm\sqrt{\Delta}$ simply means "plus or minus either square root", which gives the same pair of roots whichever one you pick.

**Quadratics with complex coefficients.** The quadratic formula still holds when $a$, $b$, $c$ are complex, because completing the square only uses the rules of algebra. The new feature is that the discriminant may be a complex number whose square roots you must find as above. Also, the two roots need **not** be conjugates any more, because the conjugate pair argument needed real coefficients. Worked example 3 solves such a quadratic.

**Pause and predict.** What are the square roots of $2i$? (Answer: $x^2 - y^2 = 0$ and $2xy = 2$. So $y = x$ (the case $y = -x$ makes $2xy$ negative), and $x^2 = 1$, giving $\pm(1 + i)$. Check: $(1 + i)^2 = 2i$, as you found earlier.)

# Polynomials with real coefficients: conjugate pairs
We saw that a quadratic with real coefficients has non-real roots in conjugate pairs. The same is true for polynomials of every degree.

> **Conjugate root theorem.** If $f(z) = a_n z^n + a_{n-1} z^{n-1} + \cdots + a_1 z + a_0$ has **real** coefficients and $f(w) = 0$, then $f(w^*) = 0$.

*Proof.* Take the conjugate of both sides of $f(w) = 0$. The conjugate of a sum is the sum of the conjugates (property 1), and the conjugate of a product is the product of the conjugates (property 3), so
$$0 = 0^* = \big(a_n w^n + \cdots + a_1 w + a_0\big)^* = a_n^* (w^*)^n + \cdots + a_1^* w^* + a_0^*,$$
using $(w^n)^* = (w^*)^n$ (property 6). Each coefficient is real, so $a_k^* = a_k$. Therefore
$$0 = a_n (w^*)^n + \cdots + a_1 w^* + a_0 = f(w^*). \qquad \blacksquare$$

The word **real** is doing all the work: the step $a_k^* = a_k$ fails for complex coefficients. For example $z - i = 0$ has the root $i$ but not $-i$.

**Consequences.**
- If $w = p + iq$ (with $q \neq 0$) is a root, then $(z - w)(z - w^*) = z^2 - 2pz + (p^2 + q^2)$ is a **real quadratic factor** of $f(z)$.
- Non-real roots come in pairs, so a real polynomial of **odd** degree always has at least one real root. A real cubic has either three real roots, or one real root and one conjugate pair. (Graphically: a cubic curve always crosses the $x$-axis at least once.)
- A real quartic has four real roots, or two real roots and one conjugate pair, or two conjugate pairs.

**The standard method for a cubic or quartic, given one non-real root.**
1. Write down the conjugate, stating that it is a root **because the coefficients are real**. Mark schemes often require this reason.
2. Form the real quadratic factor $z^2 - (\text{sum})z + (\text{product})$.
3. Find the other factor, by comparing coefficients (quickest) or by polynomial division.
4. Solve the remaining factor.

**Example.** Given that $2 - i$ is a root of $z^3 - 7z^2 + 17z - 15 = 0$, solve the equation. Since the coefficients are real, $2 + i$ is also a root. The sum of this pair is 4 and the product is $4 + 1 = 5$, so $z^2 - 4z + 5$ is a factor. Write $z^3 - 7z^2 + 17z - 15 = (z^2 - 4z + 5)(z + c)$; comparing constant terms, $5c = -15$, so $c = -3$. (Check the $z^2$ coefficient: $c - 4 = -7$. Correct.) The roots are $2 + i$, $2 - i$ and $3$.

::: viz plot x=-1:5 y=-10:10 | The real cubic $y = x^3 - 7x^2 + 17x - 15$ crosses the $x$-axis once, at $x = 3$: that is its only real root. The other two roots, $2 \pm i$, are a conjugate pair and do not appear on the real graph. Drag $k$ to shift the curve up and down. It always crosses exactly once: an odd-degree real polynomial must have a real root, and this one is increasing everywhere (its derivative $3x^2 - 14x + 17$ has negative discriminant), so it can never have three.
y = x^3 - 7*x^2 + 17*x - 15 + k
param k = 0 [-3, 3]
:::

**Pause and predict.** A real quartic has roots $1 + i$ and $3i$. What are its other two roots, and what is the quartic if its leading coefficient is 1? (Answer: $1 - i$ and $-3i$. The factors are $(z^2 - 2z + 2)(z^2 + 9)$, which expands to $z^4 - 2z^3 + 11z^2 - 18z + 18$.)

# Equations involving z and z*
When an equation contains both $z$ and $z^*$, there is usually no slick algebraic trick. The reliable method is:
1. Write $z = x + iy$ and $z^* = x - iy$, with $x$ and $y$ real.
2. Expand and collect into the form (real part) $+ i$ (imaginary part) on each side.
3. Equate real parts and equate imaginary parts: two real equations.
4. Solve them, and write the answer as $z = x + iy$.

**Example.** Solve $z + 2z^* = 6 - 5i$. Write $z = x + iy$: $(x + iy) + 2(x - iy) = 3x - iy$. Equating parts with $6 - 5i$: $3x = 6$ and $-y = -5$, so $x = 2$, $y = 5$, and $z = 2 + 5i$. Check: $(2 + 5i) + 2(2 - 5i) = 6 - 5i$.

**Equations with $zz^*$.** Remember $zz^* = x^2 + y^2$, which is real. So an equation like $zz^* + 2iz = 12 + 6i$ becomes
$$x^2 + y^2 + 2i(x + iy) = (x^2 + y^2 - 2y) + 2xi = 12 + 6i.$$
Imaginary parts: $2x = 6$, so $x = 3$. Real parts: $9 + y^2 - 2y = 12$, so $y^2 - 2y - 3 = 0$, giving $y = 3$ or $y = -1$. Both work: $z = 3 + 3i$ or $z = 3 - i$. Notice that an equation in $z$ and $z^*$ can have a number of solutions that is unrelated to any "degree"; always solve the real equations completely and keep every valid solution.

**Why a single equation in $z$ alone does not need this.** If an equation involves only $z$ (not $z^*$), such as $(2 + i)z = 3 - 4i$, just divide: $z = \frac{3 - 4i}{2 + i}$. Writing $z = x + iy$ also works, but it is slower. Use $x + iy$ when $z^*$, $\operatorname{Re}(z)$, $\operatorname{Im}(z)$ or $zz^*$ appear, because those are not algebraic combinations of $z$ alone.

**Pause and predict.** Show that there is no complex number with $z - z^* = 4$. (Answer: $z - z^* = 2iy$ is purely imaginary or zero, so it can never equal the non-zero real number 4. Equating real parts gives $0 = 4$.)

# How this topic is examined
Questions on this lesson's content come in a small number of types. Here is a method for each.

**Type 1: arithmetic in the form $x + iy$.** "Given $z = \ldots$ and $w = \ldots$, find $zw$ and $\frac{z}{w}$ in the form $a + bi$." Method: expand, replace $i^2$ by $-1$, collect. For division, multiply top and bottom by the conjugate of the denominator. Show the real denominator explicitly (for example "$(1 + 2i)(1 - 2i) = 5$"); that line is usually an M1. Give the final answer in the requested form: $-1 - 2i$, not $\frac{-5 - 10i}{5}$.

**Type 2: solve a real quadratic, or form one from a root.** Use the formula or complete the square; write the roots in the form $a \pm bi$. For "form a quadratic", state the conjugate root and use sum and product.

**Type 3: given a root of a real cubic or quartic, find the others.** State the conjugate root **with the reason** ("since the coefficients are real"). Form the quadratic factor, then compare coefficients. If an unknown coefficient is involved, you can either substitute the known root (equate real and imaginary parts of $f(w) = 0$, giving two equations) or factorise with unknowns and compare coefficients. Worked example 4 shows the second, which is usually shorter.

**Type 4: square roots, often as part (a) of a "hence solve" question.** Set $(x + iy)^2 = a + ib$, equate parts, solve, and **reject** the negative value of $x^2$ with a reason ("since $x$ is real"). Part (b) uses the square roots to solve a quadratic with complex coefficients. "Hence" means you must use part (a).

**Type 5: equations in $z$ and $z^*$.** Write $z = x + iy$, equate parts, solve the simultaneous equations, and state $z$.

**Type 6: show that or prove.** "Show that $(zw)^* = z^*w^*$", or "prove that $z + \frac{1}{z}$ is real if and only if ...". Work from one side with $z = a + ib$, $w = c + id$, keep the letters general, and end with a sentence. Worked example 5 shows the style.

**General marks advice.**
- Most questions are calculator-friendly, and modern calculators do complex arithmetic. Use the calculator to **check**, but show the working: "show that" questions and many division questions award method marks only for visible steps.
- Simplify fully. A final answer containing $i^2$ or a complex denominator will lose the accuracy mark.
- Equate parts explicitly: write "Re: ..." and "Im: ..." on separate lines. Examiners can then award the method marks even if a later slip spoils the answer.

# Worked examples
::: example d1 | Four operations
Given $z = 3 - 4i$ and $w = 1 + 2i$, find, in the form $a + bi$ where $a$ and $b$ are real: (a) $z + w$; (b) $zw$; (c) $\dfrac{z}{w}$; (d) $z^* w$.
--- solution
**(a)** $z + w = (3 + 1) + (-4 + 2)i = 4 - 2i$.

**(b)** $zw = (3 - 4i)(1 + 2i) = 3 + 6i - 4i - 8i^2 = 3 + 2i + 8 = 11 + 2i$.

**(c)** Multiply top and bottom by $w^* = 1 - 2i$:
$$\frac{3 - 4i}{1 + 2i} = \frac{(3 - 4i)(1 - 2i)}{(1 + 2i)(1 - 2i)} = \frac{3 - 6i - 4i + 8i^2}{1 + 4} = \frac{-5 - 10i}{5} = -1 - 2i.$$

**(d)** $z^* = 3 + 4i$, so $z^* w = (3 + 4i)(1 + 2i) = 3 + 6i + 4i + 8i^2 = -5 + 10i$.

**Check (c)** by multiplying back: $(-1 - 2i)(1 + 2i) = -1 - 2i - 2i - 4i^2 = 3 - 4i = z$. Correct.
:::

::: example d2 | An equation in z and z*
Find the complex number $z$ such that $2z - iz^* = 1 + 4i$.
--- solution
Let $z = x + iy$, with $x, y$ real, so $z^* = x - iy$.

$$2z - iz^* = 2x + 2iy - i(x - iy) = 2x + 2iy - ix + i^2 y = (2x - y) + i(2y - x).$$

Equating real parts: $2x - y = 1$.

Equating imaginary parts: $2y - x = 4$.

From the first, $y = 2x - 1$. Substituting: $2(2x - 1) - x = 4$, so $3x = 6$, $x = 2$ and $y = 3$.

So $z = 2 + 3i$.

**Check.** $2(2 + 3i) - i(2 - 3i) = 4 + 6i - 2i + 3i^2 = 4 + 4i - 3 = 1 + 4i$. Correct.
:::

::: example d2 | Square roots, then a quadratic with complex coefficients
(a) Find the square roots of $5 - 12i$.
(b) Hence solve $z^2 - (1 + 4i)z - 5 + 5i = 0$.
--- solution
**(a)** Let $(x + iy)^2 = 5 - 12i$ with $x, y$ real. Then $x^2 - y^2 + 2xyi = 5 - 12i$.

Re: $x^2 - y^2 = 5$. Im: $2xy = -12$, so $y = -\dfrac{6}{x}$.

Substituting: $x^2 - \dfrac{36}{x^2} = 5$, so $x^4 - 5x^2 - 36 = 0$, which is $(x^2 - 9)(x^2 + 4) = 0$.

Since $x$ is real, $x^2 = 9$ (reject $x^2 = -4$). So $x = 3$, $y = -2$ or $x = -3$, $y = 2$.

The square roots are $3 - 2i$ and $-3 + 2i$.

**(b)** By the quadratic formula with $a = 1$, $b = -(1 + 4i)$, $c = -5 + 5i$:
$$\Delta = b^2 - 4ac = (1 + 4i)^2 - 4(-5 + 5i) = (1 + 8i - 16) + 20 - 20i = 5 - 12i.$$
By part (a), the square roots of $\Delta$ are $\pm(3 - 2i)$. So
$$z = \frac{(1 + 4i) \pm (3 - 2i)}{2}, \quad\text{giving}\quad z = \frac{4 + 2i}{2} = 2 + i \quad\text{or}\quad z = \frac{-2 + 6i}{2} = -1 + 3i.$$

**Check** with sum and product: $(2 + i) + (-1 + 3i) = 1 + 4i = -b$, and $(2 + i)(-1 + 3i) = -2 + 6i - i + 3i^2 = -5 + 5i = c$. Correct.

**Note** that the roots are **not** conjugates: the coefficients are not real, so the conjugate root theorem does not apply.
:::

::: example d3 | A quartic with an unknown coefficient
The quartic $f(z) = z^4 - 2z^3 + pz^2 + 18z + 26$, where $p$ is real, has a root $2 + 3i$. Find $p$ and solve $f(z) = 0$.
--- solution
Since the coefficients of $f$ are real, $2 - 3i$ is also a root.

The quadratic with roots $2 \pm 3i$ has sum $4$ and product $4 + 9 = 13$, so $z^2 - 4z + 13$ is a factor of $f(z)$.

Write $f(z) = (z^2 - 4z + 13)(z^2 + bz + c)$ and expand:
$$z^4 + (b - 4)z^3 + (c - 4b + 13)z^2 + (13b - 4c)z + 13c.$$
Compare coefficients:
- $z^3$: $b - 4 = -2$, so $b = 2$.
- constant: $13c = 26$, so $c = 2$.
- $z$: $13b - 4c = 26 - 8 = 18$. This agrees with the given coefficient, which confirms the factorisation.
- $z^2$: $p = c - 4b + 13 = 2 - 8 + 13 = 7$.

So $p = 7$ and $f(z) = (z^2 - 4z + 13)(z^2 + 2z + 2)$.

The second factor gives $z = \dfrac{-2 \pm \sqrt{4 - 8}}{2} = \dfrac{-2 \pm 2i}{2} = -1 \pm i$.

The roots are $2 + 3i$, $2 - 3i$, $-1 + i$ and $-1 - i$.

**Why the $z$ coefficient matters.** There are three unknowns ($b$, $c$, $p$) but four coefficient equations. One equation is spare, and using it as a check catches arithmetic slips. If it had failed, $2 + 3i$ could not have been a root for any $p$.
:::

::: example d3 | A proof using the conjugate
Let $z$ be a non-real complex number. Prove that $z + \dfrac{1}{z}$ is real if and only if $zz^* = 1$.
--- solution
Let $z = x + iy$ with $x, y$ real and $y \neq 0$ (since $z$ is non-real). Then $z \neq 0$ and
$$\frac{1}{z} = \frac{z^*}{zz^*} = \frac{x - iy}{x^2 + y^2}.$$
So
$$z + \frac{1}{z} = \left(x + \frac{x}{x^2 + y^2}\right) + i\left(y - \frac{y}{x^2 + y^2}\right).$$
This is real if and only if its imaginary part is zero:
$$y - \frac{y}{x^2 + y^2} = 0 \iff y\left(1 - \frac{1}{x^2 + y^2}\right) = 0.$$
Since $y \neq 0$, this holds if and only if $\dfrac{1}{x^2 + y^2} = 1$, that is $x^2 + y^2 = 1$, that is $zz^* = 1$. $\blacksquare$

**A slicker route** using only conjugate properties: $z + \frac{1}{z}$ is real $\iff z + \frac{1}{z} = z^* + \frac{1}{z^*}$ $\iff (z - z^*) = \frac{z - z^*}{zz^*}$ $\iff (z - z^*)\left(1 - \frac{1}{zz^*}\right) = 0$. As $z$ is non-real, $z - z^* \neq 0$, so $zz^* = 1$. Both proofs are acceptable; the second shows the power of the "real if and only if equal to its conjugate" test.
:::

::: stretch | When is z squared its own conjugate?
(a) Find every complex number $z$ with $z^2 = z^*$.
(b) Find every complex number $z$ with $z^3 = z^*$.
(c) Explain why, for each positive integer $n \geq 2$, the equation $z^n = z^*$ has exactly $n + 2$ solutions. (You may use the result, from the lesson on roots of unity, that $w^m = 1$ has exactly $m$ solutions.)
--- solution
**(a)** Let $z = x + iy$. Then $x^2 - y^2 + 2xyi = x - iy$.

Im: $2xy = -y$, so $y(2x + 1) = 0$: $y = 0$ or $x = -\tfrac12$.

If $y = 0$: Re gives $x^2 = x$, so $x = 0$ or $x = 1$.

If $x = -\tfrac12$: Re gives $\tfrac14 - y^2 = -\tfrac12$, so $y^2 = \tfrac34$ and $y = \pm\tfrac{\sqrt3}{2}$.

The solutions are $0$, $1$, $-\tfrac12 + \tfrac{\sqrt3}{2}i$ and $-\tfrac12 - \tfrac{\sqrt3}{2}i$: four in all.

**(b)** Expanding a cube in $x$ and $y$ is heavy. Instead, multiply both sides by $z$: $z^4 = zz^* = x^2 + y^2$, which is real and non-negative. Also, from $z^3 = z^*$, multiplying each side by its conjugate gives $(zz^*)^3 = zz^*$. Writing $r = zz^* \geq 0$, $r^3 = r$, so $r = 0$ or $r = 1$.

If $r = 0$ then $z = 0$, which works.

If $r = 1$ then $z^4 = 1$, so $z \in \{1, -1, i, -i\}$. Check each in $z^3 = z^*$: $1 = 1$; $-1 = -1$; $i^3 = -i = i^*$; $(-i)^3 = i = (-i)^*$. All four work.

The solutions are $0, 1, -1, i, -i$: five in all.

**(c)** The same argument works for every $n \geq 2$. From $z^n = z^*$, multiply by $z$: $z^{n+1} = zz^* = r$. Taking each side times its conjugate in the original equation: $r^n = r$, so $r = 0$ or $r = 1$ (as $r \geq 0$ and $n \geq 2$). If $r = 0$, $z = 0$. If $r = 1$, then $z^{n+1} = 1$; conversely any $z$ with $z^{n+1} = 1$ has $zz^* = 1$ (it lies on the unit circle) and so $z^n = \frac{z^{n+1}}{z} = \frac{1}{z} = z^*$. So the non-zero solutions are exactly the $n + 1$ solutions of $z^{n+1} = 1$, and with $z = 0$ there are $n + 2$ solutions. For $n = 2$ that is 4 and for $n = 3$ it is 5, matching parts (a) and (b).

**The lesson:** multiplying by the conjugate (or by $z$ to create $zz^*$) turns a hard equation into a statement about the real number $zz^*$. This is a STEP-style idea that reappears with roots of unity.
:::

# Common mistakes
- **Saying the imaginary part of $3 - 4i$ is $-4i$.** It is $-4$, a real number. $\operatorname{Im}(z)$ is always real.
- **Sign errors with $i^2$.** $(-4i)(2i) = -8i^2 = +8$. Write the $i^2$ term down before replacing it, rather than doing two sign changes in your head.
- **Using $\sqrt{a}\sqrt{b} = \sqrt{ab}$ with negative numbers.** $\sqrt{-4}\sqrt{-9}$ is $-6$, not $6$. Convert each to $i\sqrt{\ }$ form first.
- **Multiplying by the wrong conjugate when dividing.** Multiply top and bottom by the conjugate of the **denominator**, not the numerator.
- **Forgetting to state the reason for the conjugate root.** "Since the coefficients are real, $2 - 3i$ is also a root." Without the reason, some mark schemes withhold the B1.
- **Applying the conjugate root theorem to complex coefficients.** In worked example 3 the roots $2 + i$ and $-1 + 3i$ are not conjugates. The theorem needs real coefficients.
- **Keeping the negative value of $x^2$ when finding square roots.** $x^2 = -4$ has no real solution, and $x$ must be real. Reject it explicitly.
- **Giving only one square root.** Every non-zero complex number has two square roots, $\pm w$.
- **Leaving answers unsimplified.** $\frac{-5 - 10i}{5}$ must become $-1 - 2i$; a denominator containing $i$ must be realised.
- **Writing $z = x + iy$ when it is not needed.** For $(2 + i)z = 3 - 4i$, just divide. Use $x + iy$ when $z^*$, $zz^*$, $\operatorname{Re}$ or $\operatorname{Im}$ appear.

# Exam technique
- Read the required form. "In the form $a + bi$ where $a, b \in \mathbb{R}$" means a single simplified complex number, with fractions allowed: $\frac{3}{25} - \frac{4}{25}i$ is fine.
- Lay out equating parts as two labelled lines ("Re: ...", "Im: ..."). Each is often worth a method mark.
- In conjugate root questions, write the conjugate root and the reason before doing anything else. That is often a free B1.
- Compare coefficients rather than doing long division when you already know a quadratic factor. Use a spare coefficient as a check.
- Check answers by substitution or by multiplying back. A calculator in complex mode makes this quick, but the written working still has to stand on its own.
- In "hence" questions, use the previous part: for example, the square roots found in part (a) should appear in the quadratic formula in part (b).
- In proofs, start from a clear definition ($z = x + iy$ with $x, y$ real), keep letters general, and finish with a concluding sentence and $\blacksquare$.

# Board notes
- **Common content.** The Department for Education's subject content for A-level Further Mathematics (statements B1 to B3) makes this lesson compulsory for every board: solving any quadratic with real coefficients; solving cubics and quartics with real coefficients given enough information; adding, subtracting, multiplying and dividing in the form $x + iy$; real and imaginary parts; the complex conjugate; and the fact that non-real roots of real polynomials occur in conjugate pairs.
- **AQA 7367:** complex numbers are in the compulsory content and are examined across Papers 1 and 2. AQA writes $z^*$ for the conjugate.
- **Pearson Edexcel 9FM0:** complex arithmetic, conjugates and conjugate pairs for cubics and quartics are in Core Pure Mathematics (Papers 1 and 2; the AS Further Maths Core Pure paper also covers them). Edexcel uses $z^*$.
- **OCR A H245:** complex numbers are in the pure core (Pure Core papers Y540 and Y541). OCR also writes $z^*$.
- **Square roots of complex numbers** by equating parts are not named in the DfE core statements, but they follow directly from "equate real and imaginary parts" and are set on all three boards inside longer questions, and in quadratics with complex coefficients. Check your board's past papers for how often it appears.
- **AS level.** If you sit AS Further Mathematics first, all of this lesson is in the AS content for every board.
- **TMUA and STEP.** The TMUA does not assume complex numbers. STEP 2 and 3 assume all of this lesson and push it hard, as in the stretch problem.

# Connections
- **Argand diagrams and loci (next lesson):** plotting $x + iy$ as the point $(x, y)$ turns addition into vector addition, the conjugate into reflection in the real axis, and $zz^*$ into the squared distance from the origin.
- **Modulus-argument and exponential form:** multiplication by $a + ib$ becomes "scale by the modulus and rotate by the argument", which explains the matrix $\begin{pmatrix} a & -b \\ b & a \end{pmatrix}$ you met here.
- **Roots of polynomials:** sums and products of roots $\alpha + \beta = -\frac{b}{a}$, $\alpha\beta = \frac{c}{a}$ extend to cubics and quartics, and work for complex roots exactly as for real ones.
- **Matrices:** a $2 \times 2$ matrix with no real eigenvalues has a pair of complex conjugate eigenvalues, for exactly the reason in this lesson: its characteristic equation is a real quadratic with negative discriminant.
- **Proof by induction:** the proof that $(z^n)^* = (z^*)^n$ is an induction.
- **Computer science:** complex numbers are stored as pairs of floating point numbers (Python has a built-in `complex` type, written `3-4j`), and the fast Fourier transform depends on them.

# Summary
- $i^2 = -1$. A complex number is $z = x + iy$ with real part $x$ and imaginary part $y$, both real.
- Equal complex numbers have equal real parts and equal imaginary parts: one complex equation gives two real equations.
- Powers of $i$ cycle with period 4: $i, -1, -i, 1$.
- Add part by part; multiply by expanding and replacing $i^2$ with $-1$.
- The conjugate of $x + iy$ is $z^* = x - iy$. Key identities: $z + z^* = 2x$, $z - z^* = 2iy$, $zz^* = x^2 + y^2$. The conjugate of a sum, product, quotient or power is the sum, product, quotient or power of the conjugates.
- Divide by multiplying top and bottom by the conjugate of the denominator.
- Real quadratics with negative discriminant have a pair of conjugate roots; $p \pm iq$ are the roots of $z^2 - 2pz + p^2 + q^2 = 0$.
- Square roots: set $(x + iy)^2 = a + ib$, equate parts, use $x^2 + y^2 = \sqrt{a^2 + b^2}$ as a check, and reject negative $x^2$.
- Non-real roots of a polynomial with **real** coefficients occur in conjugate pairs; each pair gives a real quadratic factor.
- For equations with $z^*$, write $z = x + iy$ and equate parts.

# Sources
- Department for Education, *Further mathematics: GCE AS and A level subject content* (2016), complex numbers statements B1 to B3.
- AQA, A-level Further Mathematics specification 7367, compulsory content: complex numbers.
- Pearson Edexcel, A-level Further Mathematics specification 9FM0, Core Pure Mathematics: complex numbers.
- OCR, A-level Further Mathematics A specification H245, pure core: complex numbers.
- STEP Support Programme, *Complex numbers topic notes* (University of Cambridge, maths.org/step), for the STEP-style use of $zz^*$ in the stretch problem.
- AMSP Further Maths videos and MEI Further Maths videos (AQA series), complex numbers sections: arithmetic, conjugates, square roots and roots of polynomials.
- Tristan Needham, *Visual Complex Analysis*, Chapter 1 (the history of Bombelli's cubic and the geometric meaning of multiplication), for background reading.

# Retrieval
Q: What is the imaginary part of 3 − 4i?
A: −4 (a real number, not −4i).
Q: What is i^27?
A: 27 = 4 × 6 + 3, so i^27 = i^3 = −i.
Q: State the condition for a + ib = c + id (a, b, c, d real).
A: a = c and b = d: equate real parts and equate imaginary parts.
Q: What is z z* for z = x + iy?
A: x² + y², a real number that is never negative.
Q: How do you divide by c + id?
A: Multiply top and bottom by the conjugate c − id; the denominator becomes c² + d².
Q: What are the roots of z² − 6z + 13 = 0?
A: 3 + 2i and 3 − 2i.
Q: What real quadratic has a root p + iq (q ≠ 0)?
A: z² − 2pz + (p² + q²) = 0.
Q: What are the square roots of 5 − 12i?
A: 3 − 2i and −3 + 2i.
Q: State the conjugate root theorem and its key condition.
A: If a polynomial has real coefficients and w is a root, then w* is a root. The coefficients must be real.
Q: How many real roots can a real cubic have?
A: One or three (counting a repeated root with multiplicity); at least one, because odd degree.
Q: How do you solve an equation containing z and z*?
A: Write z = x + iy, collect real and imaginary parts, equate them, and solve the two real equations.
Q: When is z equal to its conjugate?
A: Exactly when z is real.

# Questions
::: q mcq d1 id=cac-01 sec=1
Which equation has a real root, but led sixteenth-century mathematicians to calculate with square roots of negative numbers on the way to finding it?
- [ ] $x^2 + 1 = 0$
- [x] $x^3 = 15x + 4$
- [ ] $x^2 = 2$
- [ ] $x + 5 = 2$
- [ ] $3x = 2$
--- explanation
The cubic formula applied to $x^3 = 15x + 4$ gives $\sqrt[3]{2 + \sqrt{-121}} + \sqrt[3]{2 - \sqrt{-121}}$, which Bombelli evaluated as $(2 + i) + (2 - i) = 4$. $x^2 + 1 = 0$ has no real root at all. The other equations motivated negative numbers, fractions and irrationals, not complex numbers.
:::

::: q mcq d1 id=cac-02 sec=2
For $z = -2 + 7i$, which statement is correct?
- [ ] $\operatorname{Re}(z) = -2$ and $\operatorname{Im}(z) = 7i$
- [x] $\operatorname{Re}(z) = -2$ and $\operatorname{Im}(z) = 7$
- [ ] $\operatorname{Re}(z) = 7$ and $\operatorname{Im}(z) = -2$
- [ ] $\operatorname{Re}(z) = 2$ and $\operatorname{Im}(z) = 7$
- [ ] $z$ is purely imaginary
--- explanation
The imaginary part is the real number multiplying $i$, so it is 7, not $7i$. The number is not purely imaginary because its real part is not zero.
:::

::: q numeric d1 id=cac-03 sec=2 answer=-1 tol=0
$i^{2026} = a$, where $a$ is real. Find $a$.
--- explanation
$2026 = 4 \times 506 + 2$, so $i^{2026} = i^2 = -1$.
:::

::: q mcq d2 id=cac-04 sec=2
What is $\sqrt{-4} \times \sqrt{-9}$, using $\sqrt{-a} = i\sqrt{a}$ for $a > 0$?
- [ ] $6$
- [x] $-6$
- [ ] $6i$
- [ ] $-6i$
- [ ] $\sqrt{36}$
--- explanation
$(2i)(3i) = 6i^2 = -6$. The answer 6 (or $\sqrt{36}$) comes from wrongly using $\sqrt{a}\sqrt{b} = \sqrt{ab}$, which only holds for non-negative $a$ and $b$. $\pm 6i$ forgets that $i \times i$ is real.
:::

::: q mcq d1 id=cac-05 sec=3
What is $(3 - 4i)(1 + 2i)$?
- [ ] $3 - 8i$
- [ ] $-5 + 2i$
- [x] $11 + 2i$
- [ ] $11 - 2i$
- [ ] $-5 - 10i$
--- explanation
$3 + 6i - 4i - 8i^2 = 3 + 2i + 8 = 11 + 2i$. The option $-5 + 2i$ treats $-8i^2$ as $-8$. The option $3 - 8i$ multiplies only the matching parts. $-5 - 10i$ is the numerator from multiplying by $1 - 2i$ instead.
:::

::: q numeric d2 id=cac-06 sec=3 answer=-4 tol=0
$(1 + i)^4$ is a real number. Find it.
--- explanation
$(1 + i)^2 = 1 + 2i + i^2 = 2i$, so $(1 + i)^4 = (2i)^2 = 4i^2 = -4$.
:::

::: q mcq d2 id=cac-07 sec=3 kind=detail
Multiplication by $a + ib$ acts on the point $(x, y)$ like which matrix?
- [ ] $\begin{pmatrix} a & b \\ -b & a \end{pmatrix}$
- [x] $\begin{pmatrix} a & -b \\ b & a \end{pmatrix}$
- [ ] $\begin{pmatrix} a & b \\ b & a \end{pmatrix}$
- [ ] $\begin{pmatrix} a & 0 \\ 0 & b \end{pmatrix}$
- [ ] $\begin{pmatrix} b & -a \\ a & b \end{pmatrix}$
--- explanation
$(a + ib)(x + iy) = (ax - by) + i(bx + ay)$, so the matrix is $\begin{pmatrix} a & -b \\ b & a \end{pmatrix}$. The first option is multiplication by the conjugate $a - ib$. Its determinant $a^2 + b^2$ equals $(a + ib)(a - ib)$.
:::

::: q mcq d2 id=cac-08 sec=4
Which of these is **not** always true for complex numbers $z$ and $w$?
- [ ] $(zw)^* = z^* w^*$
- [ ] $z + z^* = 2\operatorname{Re}(z)$
- [ ] $zz^*$ is real and non-negative
- [x] $(z + w)^* = z^* - w^*$
- [ ] $(z^*)^* = z$
--- explanation
The conjugate of a sum is the **sum** of the conjugates: $(z + w)^* = z^* + w^*$. For example with $z = w = i$: $(2i)^* = -2i$, while $z^* - w^* = 0$. All the other statements were proved in the lesson.
:::

::: q mcq d2 id=cac-09 sec=4 kind=detail
Which condition is equivalent to "$z$ is real"?
- [ ] $z = -z^*$
- [x] $z = z^*$
- [ ] $zz^* = 1$
- [ ] $z + z^* = 0$
- [ ] $zz^* = 0$
--- explanation
$z - z^* = 2i\operatorname{Im}(z)$, which is zero exactly when $\operatorname{Im}(z) = 0$. The conditions $z = -z^*$ and $z + z^* = 0$ say $z$ is purely imaginary or zero. $zz^* = 1$ says $z$ lies on the unit circle; $zz^* = 0$ says $z = 0$.
:::

::: q mcq d2 id=cac-10 sec=5
Write $\dfrac{5 + i}{2 - 3i}$ in the form $a + bi$.
- [ ] $7 + 17i$
- [x] $\dfrac{7}{13} + \dfrac{17}{13}i$
- [ ] $-\dfrac{7}{5} - \dfrac{17}{5}i$
- [ ] $1 - i$
- [ ] $\dfrac{5}{2} - \dfrac{1}{3}$
--- explanation
Multiply top and bottom by $2 + 3i$. Numerator: $(5 + i)(2 + 3i) = 10 + 15i + 2i + 3i^2 = 7 + 17i$. Denominator: $4 + 9 = 13$. So the answer is $\frac{7}{13} + \frac{17}{13}i$. The option $7 + 17i$ forgets to divide by 13; $-\frac{7}{5} - \frac{17}{5}i$ uses $4 - 9 = -5$ for the denominator; $1 - i$ multiplies the numerator by $2 - 3i$ instead of $2 + 3i$; $\frac52 - \frac13$ divides part by part, which is not allowed.
:::

::: q mcq d2 id=cac-11 sec=5 kind=detail
In the lesson's division $\dfrac{3 - 4i}{1 + 2i}$, what real number does the denominator become after multiplying top and bottom by the conjugate?
- [ ] $-3$
- [ ] $1$
- [ ] $3$
- [x] $5$
- [ ] $25$
--- explanation
$(1 + 2i)(1 - 2i) = 1 + 4 = 5$. The value $-3$ comes from $1 - 4$, forgetting that $-4i^2 = +4$. 25 is $(3 - 4i)(3 + 4i)$, the numerator's own conjugate product.
:::

::: q numeric d2 id=cac-12 sec=6 answer=29 tol=0
The quadratic $z^2 + bz + c = 0$, with $b$ and $c$ real, has a root $2 - 5i$. Find $c$.
--- explanation
The other root is $2 + 5i$, so $c$ is the product $(2 - 5i)(2 + 5i) = 4 + 25 = 29$ (and $b = -4$).
:::

::: q mcq d1 id=cac-13 sec=6
What are the roots of $z^2 + 4z + 13 = 0$?
- [ ] $2 \pm 3i$
- [x] $-2 \pm 3i$
- [ ] $-2 \pm 6i$
- [ ] $-4 \pm 3i$
- [ ] $-2$ and $-13$
--- explanation
$\Delta = 16 - 52 = -36$, so $z = \frac{-4 \pm 6i}{2} = -2 \pm 3i$. Or complete the square: $(z + 2)^2 = -9$. The option $2 \pm 3i$ has the wrong sign of the real part; $-2 \pm 6i$ forgets to halve; there are no real roots.
:::

::: q mcq d2 id=cac-14 sec=7
Which numbers are the square roots of $-3 + 4i$?
- [ ] $\pm(2 + i)$
- [x] $\pm(1 + 2i)$
- [ ] $\pm(1 - 2i)$
- [ ] $\pm(2 - i)$
- [ ] $1 + 2i$ only
--- explanation
$(1 + 2i)^2 = 1 + 4i - 4 = -3 + 4i$. Then $(2 + i)^2 = 3 + 4i$ (wrong real part) and $(1 - 2i)^2 = -3 - 4i$ (wrong imaginary part). Every non-zero complex number has two square roots, so "only" is wrong.
:::

::: q mcq d2 id=cac-15 sec=7 kind=detail
When finding the square roots of $5 - 12i$, the working reaches $(x^2 - 9)(x^2 + 4) = 0$. Why is $x^2 = -4$ rejected?
- [ ] Because $-4$ is less than $5$
- [x] Because $x$ is a real number, so $x^2$ cannot be negative
- [ ] Because it would make $y$ zero
- [ ] Because square roots must have positive real part
- [ ] It is not rejected; it gives the second square root
--- explanation
We wrote the root as $x + iy$ with $x$ and $y$ **real**, so $x^2 \geq 0$. The second square root comes from $x = -3$, not from $x^2 = -4$.
:::

::: q numeric d1 id=cac-16 sec=7 kind=detail answer=13 tol=0
For the square roots $x + iy$ of $5 - 12i$, the check equation $x^2 + y^2 = \sqrt{a^2 + b^2}$ gives what value of $x^2 + y^2$?
--- explanation
$\sqrt{5^2 + 12^2} = \sqrt{169} = 13$. With $x^2 - y^2 = 5$, this gives $x^2 = 9$ and $y^2 = 4$.
:::

::: q mcq d2 id=cac-17 sec=8 kind=detail
In the proof of the conjugate root theorem, which step fails if the coefficients are not all real?
- [ ] $(w^n)^* = (w^*)^n$
- [ ] The conjugate of a sum is the sum of the conjugates
- [x] $a_k^* = a_k$ for each coefficient
- [ ] $0^* = 0$
- [ ] The conjugate of a product is the product of the conjugates
--- explanation
All the conjugate properties hold for every complex number; only $a_k^* = a_k$ needs the coefficients to be real. For example $z - i = 0$ has root $i$ but not $-i$.
:::

::: q mcq d2 id=cac-18 sec=8
A cubic with real coefficients has a root $1 - 2i$. Which is a factor of the cubic?
- [ ] $z^2 - 2z - 3$
- [ ] $z^2 + 2z + 5$
- [x] $z^2 - 2z + 5$
- [ ] $z^2 - 2z + 3$
- [ ] $z^2 + 4z + 5$
--- explanation
The other root is $1 + 2i$, with sum 2 and product $1 + 4 = 5$, giving $z^2 - 2z + 5$. The option $z^2 + 2z + 5$ has roots $-1 \pm 2i$; $z^2 - 2z - 3$ uses $1 - 4$ for the product.
:::

::: q numeric d2 id=cac-19 sec=8 kind=detail answer=7 tol=0
In worked example 4, the quartic $z^4 - 2z^3 + pz^2 + 18z + 26$ has a root $2 + 3i$. What is $p$?
--- explanation
$f(z) = (z^2 - 4z + 13)(z^2 + 2z + 2)$, and the $z^2$ coefficient is $2 - 8 + 13 = 7$.
:::

::: q mcq d2 id=cac-20 sec=9
Solve $3z - z^* = 4 + 8i$.
- [x] $z = 2 + 2i$
- [ ] $z = 2 + 4i$
- [ ] $z = 2 - 2i$
- [ ] $z = 1 + 2i$
- [ ] $z = -2 + 2i$
--- explanation
With $z = x + iy$: $3x + 3iy - (x - iy) = 2x + 4iy$. Re: $2x = 4$, so $x = 2$. Im: $4y = 8$, so $y = 2$. The option $2 + 4i$ comes from ignoring the conjugate ($3z - z = 2z$) or from $3y - y$; $2 - 2i$ is the conjugate of the answer; $1 + 2i$ divides both parts by 4.
:::

::: q numeric d2 id=cac-21 sec=9 answer=3 tol=0
The complex number $z = x + iy$ satisfies $zz^* + 2iz = 12 + 6i$. Find $x$.
--- explanation
$zz^* + 2iz = (x^2 + y^2 - 2y) + 2xi$. Equating imaginary parts, $2x = 6$, so $x = 3$. (Then $y = 3$ or $y = -1$.)
:::

::: q mcq d1 id=cac-22 sec=10
An exam question says "Given that $2 + i$ is a root of $z^3 - 7z^2 + 17z - 15 = 0$, solve the equation." What should the first line of your answer be?
- [ ] Substitute $z = 2 + i$ into the cubic and show it equals zero.
- [x] "Since the coefficients are real, $2 - i$ is also a root."
- [ ] Use the quadratic formula on the cubic.
- [ ] Divide the cubic by $z - 2$.
- [ ] Write $z = x + iy$ and equate parts.
--- explanation
The question gives you that $2 + i$ is a root, so there is no need to verify it. The first mark is usually for stating the conjugate root with the reason. Then form $z^2 - 4z + 5$ and find the linear factor $z - 3$.
:::

::: q written d2 id=cac-23 sec=5 marks=4
Given $z = 4 + 3i$ and $w = 1 - 2i$, express $\dfrac{z}{w} + z^*$ in the form $a + bi$, where $a$ and $b$ are real. Show your working.
--- markscheme
- M1 Multiplies numerator and denominator by $1 + 2i$.
- A1 Obtains $\dfrac{-2 + 11i}{5}$ for $\dfrac{z}{w}$.
- B1 $z^* = 4 - 3i$.
- A1 Final answer $\dfrac{18}{5} - \dfrac{4}{5}i$.
--- model
$\dfrac{4 + 3i}{1 - 2i} = \dfrac{(4 + 3i)(1 + 2i)}{(1 - 2i)(1 + 2i)} = \dfrac{4 + 8i + 3i + 6i^2}{5} = \dfrac{-2 + 11i}{5}$. Also $z^* = 4 - 3i$. So $\dfrac{z}{w} + z^* = -\dfrac{2}{5} + \dfrac{11}{5}i + 4 - 3i = \dfrac{18}{5} - \dfrac{4}{5}i$.
--- explanation
$\frac{11}{5} - 3 = \frac{11 - 15}{5} = -\frac{4}{5}$ and $-\frac{2}{5} + 4 = \frac{18}{5}$.
:::

::: q written d3 id=cac-24 sec=8 marks=6
The cubic $f(z) = 2z^3 + az^2 + bz + 15$, where $a$ and $b$ are real, has a root $1 + 2i$. Find $a$ and $b$, and solve $f(z) = 0$.
--- markscheme
- B1 States $1 - 2i$ is a root because the coefficients are real.
- M1 Forms the quadratic factor $z^2 - 2z + 5$.
- M1 Writes $f(z) = (z^2 - 2z + 5)(2z + c)$ and compares the constant term: $5c = 15$.
- A1 $c = 3$, so the real root is $z = -\tfrac32$.
- A1 $a = c - 4 = -1$.
- A1 $b = 10 - 2c = 4$.
--- model
Since the coefficients are real, $1 - 2i$ is also a root. The pair has sum 2 and product 5, so $z^2 - 2z + 5$ is a factor. Write $f(z) = (z^2 - 2z + 5)(2z + c)$. Constant term: $5c = 15$, so $c = 3$. Expanding $(z^2 - 2z + 5)(2z + 3) = 2z^3 + 3z^2 - 4z^2 - 6z + 10z + 15 = 2z^3 - z^2 + 4z + 15$. So $a = -1$ and $b = 4$. The roots are $1 + 2i$, $1 - 2i$ and $-\tfrac32$.
--- explanation
The leading coefficient 2 means the linear factor is $2z + c$, not $z + c$.
:::

::: q written d3 id=cac-25 sec=9 marks=5
Find all complex numbers $z$ satisfying $z^2 + 2z^* + 1 = 0$.
--- markscheme
- M1 Substitutes $z = x + iy$ and expands $z^2 = x^2 - y^2 + 2xyi$.
- M1 Equates imaginary parts: $2xy - 2y = 0$, so $y = 0$ or $x = 1$.
- A1 Case $y = 0$: $x^2 + 2x + 1 = 0$ gives $z = -1$.
- A1 Case $x = 1$: $1 - y^2 + 2 + 1 = 0$ gives $y = \pm 2$.
- A1 All three solutions $-1$, $1 + 2i$, $1 - 2i$ and no others.
--- model
Let $z = x + iy$. Then $z^2 + 2z^* + 1 = (x^2 - y^2 + 2x + 1) + i(2xy - 2y)$. Im: $2y(x - 1) = 0$, so $y = 0$ or $x = 1$. If $y = 0$: $x^2 + 2x + 1 = 0$, $(x + 1)^2 = 0$, $x = -1$, so $z = -1$. If $x = 1$: $1 - y^2 + 2 + 1 = 0$, so $y^2 = 4$, $y = \pm 2$, giving $z = 1 \pm 2i$. The solutions are $z = -1$, $z = 1 + 2i$, $z = 1 - 2i$.
--- explanation
Check $1 + 2i$: $(1 + 2i)^2 = -3 + 4i$, and $2(1 - 2i) = 2 - 4i$, so the total is $-3 + 4i + 2 - 4i + 1 = 0$.
:::

::: q written d2 id=cac-26 sec=4 marks=4
Prove that for all complex numbers $z$ and $w$, $(zw)^* = z^* w^*$.
--- markscheme
- M1 Lets $z = a + ib$, $w = c + id$ with $a, b, c, d$ real.
- M1 Finds $zw = (ac - bd) + i(ad + bc)$ and so $(zw)^* = (ac - bd) - i(ad + bc)$.
- M1 Finds $z^* w^* = (a - ib)(c - id) = (ac - bd) - i(ad + bc)$.
- A1 Concludes that the two are equal, with a statement.
--- model
Let $z = a + ib$ and $w = c + id$, with $a, b, c, d$ real. Then $zw = ac + iad + ibc + i^2bd = (ac - bd) + i(ad + bc)$, so $(zw)^* = (ac - bd) - i(ad + bc)$. Also $z^*w^* = (a - ib)(c - id) = ac - iad - ibc + i^2bd = (ac - bd) - i(ad + bc)$. These are equal, so $(zw)^* = z^*w^*$ for all complex $z$ and $w$. $\blacksquare$
--- explanation
The proof must use general letters; checking one numerical example is not a proof.
:::
