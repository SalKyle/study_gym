---
id: afm.complex-numbers.roots-of-unity-and-nth-roots
title: Roots of unity and nth roots
version: 1
updated: 2026-12-27
minutes: 120
---
# Objectives
- Find all $n$ distinct $n$th roots of any non-zero complex number $re^{i\theta}$, and write them in exponential, modulus-argument or Cartesian form with principal arguments.
- Define the $n$th roots of unity $1, \omega, \omega^2, \ldots, \omega^{n-1}$ with $\omega = e^{2\pi i/n}$, and explain why they are the vertices of a regular $n$-gon inscribed in the unit circle.
- Prove that the $n$th roots of unity add to zero (for $n \geq 2$) in two different ways, and use $1 + \omega + \omega^2 = 0$ for the cube roots of unity fluently.
- Explain why every $n$th root of $a$ is one fixed root multiplied by an $n$th root of unity, and use this to write down all roots from one.
- Factorise $z^n - 1$ into real linear and quadratic factors, and use it to find exact values such as $\cos\frac{2\pi}{5} = \frac{\sqrt5 - 1}{4}$.
- Solve equations that reduce to $n$th roots, such as $(z - 1)^5 = z^5$ and $z^6 + 7z^3 - 8 = 0$.
- Use roots of unity to solve geometric problems: vertices of regular polygons with any centre, and the condition $a + \omega b + \omega^2 c = 0$ for an equilateral triangle.

# Prerequisites
- Modulus-argument and exponential form: $z = r(\cos\theta + i\sin\theta) = re^{i\theta}$, the principal argument in $-\pi < \theta \leq \pi$, and "moduli multiply, arguments add".
- De Moivre's theorem (the previous lesson): $\left(re^{i\theta}\right)^n = r^ne^{in\theta}$ for integers $n$, and the warning that fractional powers are many-valued.
- Argand diagrams and loci, in particular that $|z - a| = |z - b|$ is the perpendicular bisector of $a$ and $b$.
- The factor theorem, the sum and product of the roots of a polynomial ($\sum\alpha = -\frac{b}{a}$ and so on), and the finite geometric series $\sum_{k=0}^{n-1} w^k = \frac{w^n - 1}{w - 1}$ for $w \neq 1$.

# Why nth roots matter
Over the real numbers, roots are a muddle. The equation $x^2 = 4$ has two solutions, $x^3 = 8$ has one, $x^4 = -16$ has none and $x^4 = 16$ has two. There is no pattern because the real line is the wrong place to look. In the complex numbers the pattern is perfect: **every non-zero complex number has exactly $n$ distinct $n$th roots**, and they always sit at the corners of a regular $n$-sided polygon centred at the origin. This lesson proves that statement, shows you how to find the roots quickly, and then uses the special case $z^n = 1$ to solve problems in algebra, trigonometry and geometry that look as if they have nothing to do with complex numbers.

**The central idea in one sentence.** If $z = \rho e^{i\phi}$ then $z^n = \rho^ne^{in\phi}$, so solving $z^n = re^{i\theta}$ means making the moduli equal, $\rho^n = r$, and making the arguments equal **up to a whole number of turns**, $n\phi = \theta + 2k\pi$. That "up to a whole number of turns" is the whole story. Over the reals there is only one direction on each side of $0$, so there is no room for it; in the Argand diagram there is a full circle of directions, and dividing $2k\pi$ by $n$ produces $n$ genuinely different directions before they start to repeat.

**Why the previous lesson warned you.** De Moivre's theorem holds for integer powers. Applied naively to $z^{1/n}$ it seems to give one answer, $r^{1/n}e^{i\theta/n}$, but the argument $\theta$ is only defined up to multiples of $2\pi$, and $\theta$ and $\theta + 2\pi$ give different results after division by $n$. A calculator's "principal root" picks one of them; an exam question that says "solve" wants all of them. This lesson turns that warning into a method.

**Where it is examined.** The Department for Education subject content, statement B10, requires you to "be able to find the $n$ distinct $n$th roots of $re^{i\theta}$ for $r \neq 0$ and know that they form the vertices of a regular $n$-gon in the Argand diagram", and statement B11 to "use complex roots of unity to solve geometric problems". AQA 7367 uses exactly these as its statements B10 and B11, and Edexcel 9FM0 (Core Pure) and OCR H245 (pure core) cover the same content. Typical questions: solve $z^5 = 16 + 16\sqrt3 i$ giving answers in exponential form; show the roots on an Argand diagram; prove that the roots of unity sum to zero; find the other vertices of a regular polygon from one vertex and its centre; solve $(z + 1)^n = z^n$; deduce an exact value of a cosine.

**Beyond the exam.** The $N$th roots of unity are the engine of the discrete Fourier transform, which underlies audio compression, image processing and fast multiplication of huge integers. The fast Fourier transform is fast precisely because the $N$th roots of unity are the $\frac{N}{2}$th roots of unity counted twice: squaring them folds the polygon onto one with half as many corners. In computer science you will meet roots of unity again in polynomial multiplication (Cambridge Part IA Algorithms) and in error-correcting codes.

**Pause and predict.** Before reading on, guess how many solutions $z^6 = 1$ has, how many of them are real, and what shape they make. (Answer: six solutions; two real ones, $1$ and $-1$; they are the corners of a regular hexagon inscribed in the unit circle.)

# The nth roots of unity
**Definition.** An **$n$th root of unity** is a complex number $z$ with $z^n = 1$. ("Unity" is an old word for 1.)

**Finding them.** Write $z = \rho e^{i\phi}$ with $\rho > 0$. Then $z^n = \rho^ne^{in\phi}$, and we need this to equal $1 = 1e^{i0}$. Two complex numbers in exponential form are equal exactly when their moduli are equal and their arguments differ by a multiple of $2\pi$. So
$$\rho^n = 1 \quad\text{and}\quad n\phi = 0 + 2k\pi \text{ for some integer } k.$$
Since $\rho$ is a positive real number, $\rho^n = 1$ forces $\rho = 1$: every root of unity lies on the unit circle. The argument condition gives $\phi = \frac{2k\pi}{n}$. So the $n$th roots of unity are
$$z = e^{2k\pi i/n} = \cos\frac{2k\pi}{n} + i\sin\frac{2k\pi}{n}, \qquad k = 0, 1, 2, \ldots, n - 1.$$

**Why exactly $n$ of them.** Every integer $k$ gives a root, but they repeat. The value $k = n$ gives $e^{2\pi i} = 1$, the same as $k = 0$; $k = n + 1$ gives the same as $k = 1$; and in general $k$ and $k + n$ give the same root because their arguments differ by exactly $2\pi$. On the other hand, $k = 0, 1, \ldots, n - 1$ give arguments $0, \frac{2\pi}{n}, \ldots, \frac{2(n - 1)\pi}{n}$, all in $[0, 2\pi)$ and all different, so these $n$ roots are distinct. There can be no more: the polynomial $z^n - 1$ has degree $n$, so it has at most $n$ roots. We have found all of them.

**The notation $\omega$.** Write
$$\omega = e^{2\pi i/n}.$$
Then $e^{2k\pi i/n} = \left(e^{2\pi i/n}\right)^k = \omega^k$ by De Moivre's theorem, so the $n$th roots of unity are simply
$$1, \omega, \omega^2, \ldots, \omega^{n-1}.$$
This is the most useful single fact in the lesson: **the roots of unity are the powers of one of them.** Multiplying by $\omega$ turns a point through $\frac{2\pi}{n}$ and keeps its distance from 0, so stepping from $\omega^k$ to $\omega^{k + 1}$ is one step round the circle. After $n$ steps you are back at $\omega^n = 1$.

**The regular polygon.** The $n$ roots are equally spaced round the unit circle, separated by angle $\frac{2\pi}{n}$, with one of them at $1$. That is exactly the set of vertices of a regular $n$-gon inscribed in the unit circle with a vertex at $1$. The figure shows $n = 6$.

::: viz svg | The sixth roots of unity $1, \omega, \omega^2, \ldots, \omega^5$, where $\omega = e^{i\pi/3}$, at the corners of a regular hexagon inscribed in the unit circle. Notice that each root is the previous one turned through $\frac{\pi}{3}$, that $\omega^3 = -1$ sits opposite $1$, and that the roots below the real axis are the mirror images of those above it: $\omega^5 = \omega^*$ and $\omega^4 = (\omega^2)^*$.
<svg viewBox="0 0 320 220" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="13">
<g stroke="currentColor" stroke-width="1.2" fill="none">
<line x1="40" y1="110" x2="290" y2="110"/><line x1="160" y1="210" x2="160" y2="10"/>
<circle cx="160" cy="110" r="80" stroke-dasharray="4 4"/>
<polygon points="240,110 200,40.72 120,40.72 80,110 120,179.28 200,179.28" stroke-width="2"/>
<line x1="160" y1="110" x2="200" y2="40.72" stroke-dasharray="3 3"/>
</g>
<path d="M 185 110 A 25 25 0 0 0 172.5 88.35" fill="none" stroke="currentColor" stroke-width="1.2"/>
<text x="188" y="100" fill="currentColor" font-size="11">π/3</text>
<g fill="currentColor">
<circle cx="240" cy="110" r="4.5"/><circle cx="200" cy="40.72" r="4.5"/><circle cx="120" cy="40.72" r="4.5"/>
<circle cx="80" cy="110" r="4.5"/><circle cx="120" cy="179.28" r="4.5"/><circle cx="200" cy="179.28" r="4.5"/>
<text x="246" y="126">1</text><text x="206" y="36">ω</text><text x="98" y="36">ω²</text>
<text x="38" y="126">ω³ = −1</text><text x="96" y="198">ω⁴</text><text x="206" y="198">ω⁵</text>
<text x="280" y="126">Re</text><text x="166" y="20">Im</text>
</g>
</svg>
:::

**The cube roots of unity.** The case $n = 3$ is so common that it has its own conventions. Here $\omega = e^{2\pi i/3} = -\frac12 + \frac{\sqrt3}{2}i$, and the three roots are
$$1, \qquad \omega = -\tfrac12 + \tfrac{\sqrt3}{2}i, \qquad \omega^2 = e^{4\pi i/3} = e^{-2\pi i/3} = -\tfrac12 - \tfrac{\sqrt3}{2}i.$$
They form an equilateral triangle. Three facts get used constantly:
1. $\omega^3 = 1$, so powers of $\omega$ can be reduced modulo 3: $\omega^{100} = \omega^{99}\omega = (\omega^3)^{33}\omega = \omega$.
2. $\omega^2 = \omega^* = \frac{1}{\omega}$. The last two are true for any number on the unit circle; the first is because $\omega^2$ and $\omega$ are mirror images.
3. $1 + \omega + \omega^2 = 0$. Proof: $\omega$ is a root of $z^3 - 1 = (z - 1)(z^2 + z + 1)$ and $\omega \neq 1$, so $\omega^2 + \omega + 1 = 0$. Check: $-\frac12 + \frac{\sqrt3}{2}i - \frac12 - \frac{\sqrt3}{2}i + 1 = 0$.

From the third fact come many quick simplifications: $1 + \omega = -\omega^2$, $1 + \omega^2 = -\omega$, and $(1 + \omega)(1 + \omega^2) = (-\omega^2)(-\omega) = \omega^3 = 1$.

**Real roots of unity.** A root $e^{2k\pi i/n}$ is real when its argument $\frac{2k\pi}{n}$ is a multiple of $\pi$, that is when $\frac{2k}{n}$ is an integer. For $k = 0$ this always happens, giving the root 1. For $-1$ we need $\frac{2k}{n} = 1$, which is possible only when $n$ is even (with $k = \frac{n}{2}$). So $z^n = 1$ has one real root if $n$ is odd and two if $n$ is even, which is exactly what you knew from real algebra. The other roots are hidden from the real graph of $y = x^n - 1$. The next visual lets you see that.

::: viz plot x=-1.6:1.6 y=-2:3 | The real graph $y = x^n - 1$, where the slider sets $n$ (rounded down to a whole number). Drag $n$ from 2 to 12. For odd $n$ the curve crosses the axis once, at $x = 1$; for even $n$ it crosses twice, at $x = \pm1$. The equation $z^n = 1$ always has $n$ roots, so for $n = 12$ there are ten roots this graph cannot show: they live off the real axis, round the unit circle.
y = x^floor(n) - 1
param n = 5 [2, 12]
:::

**Non-real roots come in conjugate pairs.** The polynomial $z^n - 1$ has real coefficients, so its non-real roots pair off with their conjugates. You can see it directly: $\left(\omega^k\right)^* = e^{-2k\pi i/n} = e^{2(n - k)\pi i/n} = \omega^{n - k}$. The pairs are $\omega$ and $\omega^{n-1}$, $\omega^2$ and $\omega^{n-2}$, and so on: the polygon is symmetric in the real axis.

**Principal arguments.** If a question asks for arguments in $-\pi < \theta \leq \pi$, take $k$ from a symmetric range instead. For $n = 5$, use $k = 0, \pm1, \pm2$: the roots are $1, e^{\pm 2\pi i/5}, e^{\pm 4\pi i/5}$. For $n = 6$ use $k = 0, \pm1, \pm2, 3$. Any $n$ consecutive values of $k$ give the same $n$ roots, so choose the range that lands in the interval the question wants.

**Pause and predict.** Which of the 8th roots of unity are purely imaginary? (Answer: $\omega^2 = i$ and $\omega^6 = -i$, where $\omega = e^{i\pi/4}$. Their arguments, $\frac{\pi}{2}$ and $\frac{3\pi}{2}$, are odd multiples of $\frac{\pi}{2}$.)

The interactive figure below lets you walk round any polygon of roots. The ray points to $\omega^k$ and the segment joins $\omega^k$ to $\omega^{k + 1}$, one edge of the polygon.

::: viz plot x=-1.6:1.6 y=-1.3:1.3 | The unit circle with the ray to the root $\omega^k = e^{2k\pi i/n}$ and the edge from $\omega^k$ to $\omega^{k+1}$ (sliders rounded down to whole numbers). Fix $n = 5$ and drag $k$ from 0 to 4: the ray steps round the circle by $\frac{2\pi}{5} = 72°$ each time and the edges trace a regular pentagon. Push $k$ up to 5 and notice that the ray is back on the positive real axis: $\omega^5 = 1$. Then set $n = 6$ and $k = 3$ to see the root $-1$. (An edge that happens to be vertical is not drawn, because the plot draws graphs of functions of $x$.)
y = sqrt(1 - x^2)
y = -sqrt(1 - x^2)
y = tan(2*pi*floor(k)/floor(n))*x + 0*sqrt(x*cos(2*pi*floor(k)/floor(n))) + 0*sqrt(cos(2*pi*floor(k)/floor(n))^2 - x^2)
y = sin(2*pi*floor(k)/floor(n)) + (sin(2*pi*(floor(k) + 1)/floor(n)) - sin(2*pi*floor(k)/floor(n)))/(cos(2*pi*(floor(k) + 1)/floor(n)) - cos(2*pi*floor(k)/floor(n)))*(x - cos(2*pi*floor(k)/floor(n))) + 0*sqrt((x - cos(2*pi*floor(k)/floor(n)))*(cos(2*pi*(floor(k) + 1)/floor(n)) - x))
param n = 5 [3, 12]
param k = 1 [0, 11]
:::

# Properties of the roots of unity
**The sum is zero.** For every $n \geq 2$,
$$1 + \omega + \omega^2 + \cdots + \omega^{n-1} = 0.$$
This is the property examiners love most, and it is worth knowing three proofs, because each one generalises in a different direction.

*Proof 1: geometric series.* The left side is a geometric series with first term 1 and common ratio $\omega$. Since $n \geq 2$, $\omega = e^{2\pi i/n} \neq 1$, so the formula applies:
$$\sum_{k=0}^{n-1}\omega^k = \frac{\omega^n - 1}{\omega - 1} = \frac{1 - 1}{\omega - 1} = 0.$$
The condition $\omega \neq 1$ matters: for $n = 1$ the only root is 1 and the "sum" is 1.

*Proof 2: coefficients.* The $n$ roots of unity are the $n$ roots of $z^n - 1 = 0$, which is $z^n + 0z^{n-1} + \cdots + 0z - 1 = 0$. The sum of the roots of a polynomial $a_nz^n + a_{n-1}z^{n-1} + \cdots$ is $-\frac{a_{n-1}}{a_n}$, and here $a_{n-1} = 0$ when $n \geq 2$. So the sum is 0.

*Proof 3: symmetry.* Let $S$ be the sum. Multiplying every root by $\omega$ turns the polygon through $\frac{2\pi}{n}$, which sends each vertex to the next, so it permutes the roots: $\omega S = \omega + \omega^2 + \cdots + \omega^n = S$ (the term $\omega^n = 1$ replaces the term 1). So $(\omega - 1)S = 0$, and since $\omega \neq 1$, $S = 0$. Geometrically: the centre of mass of the vertices of a regular polygon is its centre, because the polygon looks the same after a rotation about the centre, and the only point a rotation fixes is the centre itself.

The three proofs explain the same fact algebraically, through polynomials, and visually. Use whichever the question invites: "by considering a geometric series" wants proof 1; "by considering the equation $z^n - 1 = 0$" wants proof 2.

**Real and imaginary parts.** Taking real and imaginary parts of the sum gives two trigonometric identities for free:
$$\sum_{k=0}^{n-1}\cos\frac{2k\pi}{n} = 0, \qquad \sum_{k=0}^{n-1}\sin\frac{2k\pi}{n} = 0.$$
For $n = 5$ the first says $1 + 2\cos\frac{2\pi}{5} + 2\cos\frac{4\pi}{5} = 0$ (the roots pair off as conjugates), so
$$\cos\tfrac{2\pi}{5} + \cos\tfrac{4\pi}{5} = -\tfrac12.$$
Numerically $0.3090 + (-0.8090) = -0.5$. You will find each cosine exactly in the worked examples.

**Sums of powers.** More generally, for an integer $j$,
$$\sum_{k=0}^{n-1}\omega^{jk} = \begin{cases} n & \text{if } n \text{ divides } j, \\ 0 & \text{otherwise.}\end{cases}$$
If $n \mid j$ then $\omega^j = 1$ and every term is 1. Otherwise $\omega^j \neq 1$ and the geometric series gives $\frac{(\omega^j)^n - 1}{\omega^j - 1} = \frac{(\omega^n)^j - 1}{\omega^j - 1} = 0$. This "orthogonality" is exactly the fact the discrete Fourier transform rests on.

**The product.** The product of the roots of $z^n - 1 = 0$ is $(-1)^n \times \frac{-1}{1} = (-1)^{n+1}$, using "product of roots $= (-1)^n\frac{a_0}{a_n}$". So the product of all the $n$th roots of unity is $1$ if $n$ is odd and $-1$ if $n$ is even. A second view: the non-real roots pair off with their conjugates, and each pair multiplies to $|\omega^k|^2 = 1$; what is left is $1$ alone (odd $n$) or $1 \times (-1)$ (even $n$).

**Primitive roots.** A root of unity is a **primitive** $n$th root if its powers give all $n$ roots, that is if $n$ is the smallest positive power that makes it 1. The root $\omega^k$ is primitive exactly when $k$ and $n$ have no common factor. For $n = 6$: $\omega$ and $\omega^5$ are primitive, but $\omega^2$ has order 3 (its powers are only $1, \omega^2, \omega^4$, the cube roots of unity) and $\omega^3 = -1$ has order 2. For $n = 12$ the primitive roots are $\omega^1, \omega^5, \omega^7, \omega^{11}$, four of them. If $n$ is prime, every root except 1 is primitive. Primitive roots are not named in the A-level specifications, but STEP questions use the idea, and it explains why any root other than 1 can play the role of $\omega$ in the sum $1 + \omega + \cdots + \omega^{n-1} = 0$ when $n$ is prime.

**Factorising $z^n - 1$ into real factors.** Since the roots are $\omega^k$, the factor theorem gives
$$z^n - 1 = (z - 1)(z - \omega)(z - \omega^2)\cdots(z - \omega^{n-1}).$$
To get real factors, pair each non-real root with its conjugate. For $\alpha = e^{i\phi}$,
$$(z - e^{i\phi})(z - e^{-i\phi}) = z^2 - (e^{i\phi} + e^{-i\phi})z + 1 = z^2 - 2\cos\phi\,z + 1.$$
So, for example,
$$z^5 - 1 = (z - 1)\left(z^2 - 2\cos\tfrac{2\pi}{5}z + 1\right)\left(z^2 - 2\cos\tfrac{4\pi}{5}z + 1\right),$$
$$z^6 - 1 = (z - 1)(z + 1)\left(z^2 - z + 1\right)\left(z^2 + z + 1\right),$$
using $2\cos\frac{\pi}{3} = 1$ and $2\cos\frac{2\pi}{3} = -1$ in the second. Every real polynomial factorises into real linear and quadratic factors, and this is a clean instance. The factorisation is also a route to exact values, because it can be compared with an algebraic factorisation found another way. That is worked example 5.

**Dividing out the root 1.** Since $z^n - 1 = (z - 1)(z^{n-1} + z^{n-2} + \cdots + z + 1)$, the roots of unity other than 1 are exactly the roots of
$$z^{n-1} + z^{n-2} + \cdots + z + 1 = 0.$$
Recognising a polynomial of this shape is often the key step. For instance, the roots of $z^4 + z^3 + z^2 + z + 1 = 0$ are $\omega, \omega^2, \omega^3, \omega^4$ with $\omega = e^{2\pi i/5}$.

**Pause and predict.** Let $\omega = e^{2\pi i/7}$. What is $\omega + \omega^2 + \cdots + \omega^6$? (Answer: $-1$, because adding the missing term 1 gives the full sum, which is 0.)

# The nth roots of any complex number
**The method.** To solve $z^n = re^{i\theta}$ with $r > 0$, write $z = \rho e^{i\phi}$ and repeat the argument for roots of unity:
$$\rho^ne^{in\phi} = re^{i\theta} \iff \rho^n = r \text{ and } n\phi = \theta + 2k\pi.$$
So $\rho = r^{1/n}$, the positive real $n$th root of the positive real number $r$, and $\phi = \frac{\theta + 2k\pi}{n}$:
$$z = r^{1/n}\exp\left(i\,\frac{\theta + 2k\pi}{n}\right), \qquad k = 0, 1, \ldots, n - 1.$$
As before, $k$ and $k + n$ give the same root, and $n$ consecutive values of $k$ give $n$ distinct roots. In words: **take the real $n$th root of the modulus; add $2k\pi$ to the argument before dividing by $n$.** The roots are spaced $\frac{2\pi}{n}$ apart round a circle of radius $r^{1/n}$, so they are again the vertices of a regular $n$-gon centred at the origin, but now with radius $r^{1/n}$ and with the "first" vertex at argument $\frac{\theta}{n}$ instead of 0.

The most common error is to divide first and add later, writing $\frac{\theta}{n} + 2k\pi$. That gives the same root $n$ times. The $2k\pi$ must be inside the division, because it is the argument of $z^n$ that is ambiguous by $2k\pi$, not the argument of $z$.

**A second view: one root times the roots of unity.** Suppose $w$ is any one $n$th root of $a$, so $w^n = a$. Then for every $n$th root of unity $\omega^k$,
$$(w\omega^k)^n = w^n(\omega^n)^k = a \times 1 = a,$$
so $w, w\omega, w\omega^2, \ldots, w\omega^{n-1}$ are all $n$th roots of $a$. They are distinct (since $w \neq 0$ and the $\omega^k$ are distinct), and there are $n$ of them, so they are **all** the roots. Geometrically, multiplying by $\omega$ turns through $\frac{2\pi}{n}$, so once you have one vertex of the polygon you get the rest by rotating. This is the quickest method when one root is easy to spot. For $z^3 = -8$, the root $-2$ is obvious; the others are $-2\omega = 1 - \sqrt3 i$ and $-2\omega^2 = 1 + \sqrt3 i$.

The two views are the same calculation: $r^{1/n}e^{i(\theta + 2k\pi)/n} = r^{1/n}e^{i\theta/n} \times e^{2k\pi i/n}$, which is the root with $k = 0$ times $\omega^k$.

**Sum of the roots.** The $n$ roots $w\omega^k$ add to $w(1 + \omega + \cdots + \omega^{n-1}) = 0$ when $n \geq 2$, so the $n$th roots of any number add to zero. This agrees with the coefficient argument: $z^n - a$ has no $z^{n-1}$ term.

Step through the method on a first example before trying the worked examples.

::: viz steps | Solving $z^3 = 8i$, one step at a time. Before each Next, predict the next line. Notice that the only place the $2k\pi$ enters is before dividing by 3, and that the three answers make an equilateral triangle of radius 2.
**Write the right side in exponential form.** $|8i| = 8$ and $\arg(8i) = \frac{\pi}{2}$, so the equation is $z^3 = 8e^{i\pi/2}$.
--- step
**Let $z = \rho e^{i\phi}$ and compare.** By De Moivre, $z^3 = \rho^3e^{3i\phi}$. So $\rho^3 = 8$ and $3\phi = \frac{\pi}{2} + 2k\pi$ for an integer $k$.
--- step
**Solve for the modulus and the arguments.** $\rho = 2$ (the real cube root). $\phi = \frac{\pi}{6} + \frac{2k\pi}{3}$. Choose three consecutive $k$ that give principal arguments: $k = 0, 1, -1$ give $\phi = \frac{\pi}{6}, \frac{5\pi}{6}, -\frac{\pi}{2}$.
--- step
**Write the roots.** $z = 2e^{i\pi/6}, \; 2e^{5i\pi/6}, \; 2e^{-i\pi/2}$. In Cartesian form: $\sqrt3 + i, \; -\sqrt3 + i, \; -2i$.
--- step
**Check.** The roots should add to 0: $(\sqrt3 + i) + (-\sqrt3 + i) + (-2i) = 0$. Correct. And $(-2i)^3 = -8i^3 = 8i$. Correct. On an Argand diagram they are the vertices of an equilateral triangle inscribed in the circle $|z| = 2$, spaced $\frac{2\pi}{3}$ apart.
:::

**Choosing the range of $k$.** If the question asks for principal arguments, choose the $n$ consecutive values of $k$ that keep $\frac{\theta + 2k\pi}{n}$ in $(-\pi, \pi]$. A safe routine: list $\frac{\theta}{n} + \frac{2k\pi}{n}$ for $k = 0, 1, 2, \ldots$ until you exceed $\pi$, then continue with $k = -1, -2, \ldots$ until you have $n$ roots in total. If the question asks for arguments in $[0, 2\pi)$, use $k = 0, \ldots, n - 1$ and adjust only if $\theta$ was negative.

**Modulus to the power $\frac1n$.** Keep moduli exact: the fourth root of 16 is 2, the fifth root of 32 is 2, and the cube root of $4\sqrt2 = 2^{5/2}$ is $2^{5/6}$. Write $2^{5/6}$ or $\sqrt[6]{32}$, not a decimal, unless decimals are asked for.

**Pause and predict.** The equation $z^4 = 81i$ has four roots. What is the modulus of each, and what is the argument of the root nearest the positive real axis? (Answer: each has modulus $81^{1/4} = 3$. The arguments are $\frac{\pi}{8} + \frac{k\pi}{2}$, so the root nearest the positive real axis has argument $\frac{\pi}{8}$.)

# Equations that reduce to nth roots
Many exam equations are not of the form $z^n = a$ but become so after a substitution or a rearrangement. Three patterns cover almost all of them.

**Pattern 1: a polynomial in $z^m$.** Treat $z^m$ as a single unknown. For example, $z^6 + 7z^3 - 8 = 0$ is a quadratic in $w = z^3$:
$$w^2 + 7w - 8 = (w + 8)(w - 1) = 0, \quad\text{so } z^3 = 1 \text{ or } z^3 = -8.$$
The first gives $1, \omega, \omega^2$ (cube roots of unity); the second gives $-2, -2\omega, -2\omega^2$, that is $-2$ and $1 \pm \sqrt3 i$. Six roots, as a degree 6 polynomial should have, and two of them ($1$ and $-2$) are real. If the quadratic in $w$ has complex roots, find the $n$th roots of each complex value in turn.

**Pattern 2: $(\text{something})^n = (\text{something else})^n$.** An equation such as $(z - 1)^5 = z^5$ is not a polynomial you want to expand. Instead, notice that $z = 0$ is not a solution (it gives $-1 = 0$), so divide:
$$\left(\frac{z - 1}{z}\right)^5 = 1, \qquad\text{so}\qquad \frac{z - 1}{z} = \omega^k = e^{2k\pi i/5}.$$
Rearranging, $z - 1 = z\omega^k$, so $z(1 - \omega^k) = 1$ and
$$z = \frac{1}{1 - \omega^k}.$$
**But $k = 0$ fails:** $\omega^0 = 1$ makes the denominator zero, which matches the fact that $\frac{z - 1}{z} = 1$ has no solution. So there are only **four** roots, $k = 1, 2, 3, 4$. That is no contradiction: expanding $(z - 1)^5 - z^5$ gives $-5z^4 + 10z^3 - \cdots$, because the $z^5$ terms cancel, so the equation is really a quartic. Always check whether the leading terms cancel.

What do the four roots look like? Since $|z - 1|^5 = |z|^5$, every root satisfies $|z - 1| = |z|$: they all lie on the perpendicular bisector of $0$ and $1$, the line $\operatorname{Re}(z) = \frac12$. The algebra confirms it. Using the half-angle factorisation $1 - e^{i\phi} = -2i\sin\frac{\phi}{2}\,e^{i\phi/2}$,
$$z = \frac{1}{1 - e^{i\phi}} = \frac{e^{-i\phi/2}}{-2i\sin\frac{\phi}{2}} = \frac{i\left(\cos\frac{\phi}{2} - i\sin\frac{\phi}{2}\right)}{2\sin\frac{\phi}{2}} = \frac12 + \frac{i}{2}\cot\frac{\phi}{2}.$$
With $\phi = \frac{2k\pi}{5}$ the roots are $z = \frac12 + \frac{i}{2}\cot\frac{k\pi}{5}$ for $k = 1, 2, 3, 4$, about $0.5 \pm 0.688i$ and $0.5 \pm 0.162i$. Worked example 4 sets this out in full. Seeing a geometric reason ("the roots lie on a line") before doing the algebra is a mark of real understanding, and it gives you a check.

**Pattern 3: an equation in $z - c$.** The roots of $(z - c)^n = a$ are $c$ plus the $n$th roots of $a$: the same regular polygon, translated so that its centre is at $c$. This is the bridge to geometry in the next section.

**A warning about squaring and dividing.** Dividing by an expression that could be zero (as when dividing by $z^5$ above) is safe only after you have checked that it is not zero at any root. Dividing an equation by $z$ when $z = 0$ is a solution loses that solution.

**Pause and predict.** How many roots does $(z + 1)^3 = z^3$ have, and on which line do they lie? (Answer: two, because the $z^3$ terms cancel, leaving the quadratic $3z^2 + 3z + 1 = 0$. They lie on $\operatorname{Re}(z) = -\frac12$, the perpendicular bisector of $0$ and $-1$. Indeed the roots are $-\frac12 \pm \frac{\sqrt3}{6}i$.)

# Roots of unity in geometry
**Regular polygons with any centre.** Suppose a regular $n$-gon has centre $c$ and one vertex $v$. Rotating the polygon about $c$ through $\frac{2\pi}{n}$ maps it to itself and sends each vertex to the next. In complex numbers, rotation about $c$ through $\phi$ is $z \mapsto c + e^{i\phi}(z - c)$: translate $c$ to the origin, rotate, translate back. So the vertices are
$$c + (v - c)\omega^k, \qquad k = 0, 1, \ldots, n - 1, \qquad \omega = e^{2\pi i/n}.$$
Equivalently, the vertices are the roots of $(z - c)^n = (v - c)^n$.

**Example.** A regular hexagon has centre $1 + 2i$ and one vertex at $3 + 2i$. Here $v - c = 2$, so the vertices are $1 + 2i + 2e^{k\pi i/3}$:
$$3 + 2i, \quad 2 + (2 + \sqrt3)i, \quad (2 + \sqrt3)i, \quad -1 + 2i, \quad (2 - \sqrt3)i, \quad 2 + (2 - \sqrt3)i.$$
They are the six roots of $(z - 1 - 2i)^6 = 64$.

**A square from one vertex.** For a square centred at the origin, $\omega = i$, so from a vertex $v$ the others are $iv$, $-v$ and $-iv$. With $v = 2 + i$: $-1 + 2i$, $-2 - i$ and $1 - 2i$. Multiplication by $i$ is a quarter turn, which is the whole reason this works.

**Area of a regular polygon.** The polygon with vertices the $n$th roots of a number of modulus $R^n$ has circumradius $R$. Splitting it into $n$ isosceles triangles with apex angle $\frac{2\pi}{n}$ at the centre, each of area $\frac12R^2\sin\frac{2\pi}{n}$, gives
$$\text{area} = \frac{n}{2}R^2\sin\frac{2\pi}{n}.$$
For the sixth roots of 64 ($R = 2$): $3 \times 4 \times \frac{\sqrt3}{2} = 6\sqrt3 \approx 10.39$.

**Equilateral triangles.** Here is a result that shows how much power the cube roots of unity carry. Let $\omega = e^{2\pi i/3}$.

> The points $a$, $b$, $c$, in anticlockwise order, are the vertices of an equilateral triangle if and only if $a + \omega b + \omega^2 c = 0$.

*Proof.* The triangle $abc$ (anticlockwise) is equilateral exactly when $c - a$ is $b - a$ turned anticlockwise through $\frac{\pi}{3}$:
$$c - a = e^{i\pi/3}(b - a).$$
Now $e^{i\pi/3} = -\omega^2$, because $-\omega^2 = e^{i\pi}e^{4\pi i/3} = e^{7\pi i/3} = e^{i\pi/3}$. So the condition is $c - a = -\omega^2(b - a)$, that is
$$c + \omega^2b - (1 + \omega^2)a = 0.$$
Since $1 + \omega^2 = -\omega$, this is $c + \omega^2b + \omega a = 0$. Multiply by $\omega^2$ and use $\omega^3 = 1$ and $\omega^4 = \omega$:
$$\omega^2c + \omega b + a = 0.$$
Every step reverses, so this is an "if and only if". (If the vertices are in clockwise order, swap the roles of $\omega$ and $\omega^2$: the condition becomes $a + \omega^2b + \omega c = 0$.)

Check it on the cube roots themselves, which are an anticlockwise equilateral triangle in the order $1, \omega, \omega^2$: $1 + \omega \cdot \omega + \omega^2 \cdot \omega^2 = 1 + \omega^2 + \omega^4 = 1 + \omega^2 + \omega = 0$. Correct.

**A second way to see the same thing: centroids.** For an equilateral triangle the centroid $g = \frac{a + b + c}{3}$ is also the centre, so $a - g$, $b - g$, $c - g$ are one vector and its rotations by $\frac{2\pi}{3}$: $b - g = \omega(a - g)$ and $c - g = \omega^2(a - g)$. Substituting, $(a - g) + \omega(b - g) + \omega^2(c - g) = (a - g)(1 + \omega^2 + \omega^4) = (a - g)(1 + \omega^2 + \omega) = 0$, and the $g$ terms contribute $-g(1 + \omega + \omega^2) = 0$. So $a + \omega b + \omega^2 c = 0$ again. Two different arguments, one algebraic and one built on the picture of a triangle spinning about its centre, give the same condition.

**Why geometry questions suit roots of unity.** Rotations about a point become multiplication by a root of unity; regular polygons become sets of roots; and symmetry arguments ("rotating permutes the vertices") become one-line algebra. When a question mentions a regular polygon, the first move is almost always to write its vertices as $c + (v - c)\omega^k$.

**Pause and predict.** A regular pentagon is centred at the origin with one vertex at $2i$. What equation do its vertices satisfy? (Answer: $z^5 = (2i)^5 = 32i^5 = 32i$.)

# How this topic is examined
**Type 1: solve $z^n = a$.** "Solve $z^5 = 16 + 16\sqrt3 i$, giving your answers in the form $re^{i\theta}$ with $-\pi < \theta \leq \pi$." Method: modulus and argument of the right side; set $z = \rho e^{i\phi}$; $\rho = r^{1/n}$ and $\phi = \frac{\theta + 2k\pi}{n}$; list $n$ values of $k$ that give principal arguments. Marks: M1 for the modulus and one argument, M1 for adding $2k\pi$ before dividing, A1 for all roots correct and in range.

**Type 2: show the roots on an Argand diagram.** Draw a circle of radius $r^{1/n}$, mark the roots at equal angles $\frac{2\pi}{n}$ apart, and label the arguments. The examiner checks the radius, the equal spacing and the position of the first root.

**Type 3: prove a property of the roots of unity.** "Show that $1 + \omega + \omega^2 + \omega^3 + \omega^4 = 0$." Method: geometric series with $\omega \neq 1$, or factorise $z^5 - 1 = (z - 1)(z^4 + z^3 + z^2 + z + 1)$ and use $\omega \neq 1$. State the condition $\omega \neq 1$ explicitly; it is often a mark.

**Type 4: simplify expressions in $\omega$.** "Given that $\omega$ is a non-real cube root of unity, find $(1 + \omega)^6$." Method: replace $1 + \omega$ by $-\omega^2$, then reduce powers modulo 3: $(-\omega^2)^6 = \omega^{12} = 1$.

**Type 5: equations that reduce.** Quadratics in $z^m$, or $(az + b)^n = (cz + d)^n$. Method: divide to get $\left(\frac{az + b}{cz + d}\right)^n = 1$, set the bracket equal to $\omega^k$, rearrange for $z$, and discard any $k$ that makes a denominator zero. Count the roots by checking whether the leading terms cancel.

**Type 6: exact values and factorisations.** "Express $z^5 - 1$ as a product of real factors, and hence show that $\cos\frac{2\pi}{5} = \frac{\sqrt5 - 1}{4}$." Method: pair conjugate roots into $z^2 - 2\cos\phi\,z + 1$, and compare with an algebraic factorisation or use the substitution $u = z + \frac1z$.

**Type 7: geometry.** "The point $3 + i$ is a vertex of a square centred at $1 + 2i$; find the other vertices", or "show that $a + \omega b + \omega^2 c = 0$ for an equilateral triangle". Method: vertices $c + (v - c)\omega^k$, or the rotation argument.

**General advice.** Give answers in exactly the form asked for. If the question says "exact", keep surds and multiples of $\pi$. If it says "in the form $re^{i\theta}$", do not convert to Cartesian form. A quick check that the roots add to zero catches most slips in the arguments.

# Worked examples
::: example d1 | The fifth roots of unity
(a) Find the five solutions of $z^5 = 1$, giving each in the form $e^{i\theta}$ with $-\pi < \theta \leq \pi$.

(b) Show the solutions on an Argand diagram and state the shape they form.

(c) Show that $\cos\frac{2\pi}{5} + \cos\frac{4\pi}{5} = -\frac12$.
--- solution
**(a)** Let $z = \rho e^{i\phi}$. Then $\rho^5e^{5i\phi} = 1e^{0i}$, so $\rho^5 = 1$, giving $\rho = 1$, and $5\phi = 2k\pi$, giving $\phi = \frac{2k\pi}{5}$. **M1**

Taking $k = 0, \pm1, \pm2$ gives principal arguments:
$$z = 1, \quad e^{2\pi i/5}, \quad e^{-2\pi i/5}, \quad e^{4\pi i/5}, \quad e^{-4\pi i/5}. \quad \textbf{A1}$$

**(b)** All five lie on the unit circle, at arguments $0, \pm\frac{2\pi}{5}, \pm\frac{4\pi}{5}$, so they are equally spaced $\frac{2\pi}{5} = 72°$ apart. They are the vertices of a regular pentagon inscribed in the unit circle, with one vertex at 1. **B1**

**(c)** The sum of the roots of $z^5 - 1 = 0$ is $0$, since the coefficient of $z^4$ is 0. **M1** So
$$1 + e^{2\pi i/5} + e^{-2\pi i/5} + e^{4\pi i/5} + e^{-4\pi i/5} = 0.$$
Pairing conjugates, $e^{i\phi} + e^{-i\phi} = 2\cos\phi$, so
$$1 + 2\cos\tfrac{2\pi}{5} + 2\cos\tfrac{4\pi}{5} = 0 \implies \cos\tfrac{2\pi}{5} + \cos\tfrac{4\pi}{5} = -\tfrac12. \quad \textbf{A1}$$
As a numerical check, $0.3090 - 0.8090 = -0.5$.
:::

::: example d2 | Fourth roots of a complex number
Solve $z^4 = -8 + 8\sqrt3 i$. Give your answers in the form $x + iy$, where $x$ and $y$ are exact, and show that they form a square.
--- solution
First write the right side in exponential form. $|-8 + 8\sqrt3 i| = \sqrt{64 + 192} = \sqrt{256} = 16$. The point is in the second quadrant with $\tan\alpha = \frac{8\sqrt3}{8} = \sqrt3$, so the argument is $\pi - \frac{\pi}{3} = \frac{2\pi}{3}$. So $z^4 = 16e^{2\pi i/3}$. **B1**

Let $z = \rho e^{i\phi}$. Then $\rho^4 = 16$, so $\rho = 2$, and
$$4\phi = \frac{2\pi}{3} + 2k\pi \implies \phi = \frac{\pi}{6} + \frac{k\pi}{2}. \quad \textbf{M1}$$
Taking $k = 0, 1, -1, -2$ for principal arguments: $\phi = \frac{\pi}{6}, \frac{2\pi}{3}, -\frac{\pi}{3}, -\frac{5\pi}{6}$. **A1**

Converting with $z = 2\cos\phi + 2i\sin\phi$:
- $\phi = \frac{\pi}{6}$: $z = 2\left(\frac{\sqrt3}{2} + \frac12i\right) = \sqrt3 + i$;
- $\phi = \frac{2\pi}{3}$: $z = 2\left(-\frac12 + \frac{\sqrt3}{2}i\right) = -1 + \sqrt3 i$;
- $\phi = -\frac{\pi}{3}$: $z = 1 - \sqrt3 i$;
- $\phi = -\frac{5\pi}{6}$: $z = -\sqrt3 - i$. **A1**

The four roots have modulus 2 and arguments spaced $\frac{\pi}{2}$ apart, so they are the vertices of a square inscribed in the circle $|z| = 2$. **B1** Equivalently, each root is $i$ times the previous one: $i(\sqrt3 + i) = -1 + \sqrt3 i$.

Check: the roots add to $\sqrt3 - 1 + 1 - \sqrt3 + (1 + \sqrt3 - \sqrt3 - 1)i = 0$, as the roots of $z^4 - a$ must.
:::

::: example d2 | A quadratic in z cubed
Solve $z^6 + 7z^3 - 8 = 0$, giving all six roots in exact Cartesian form, and state which are real.
--- solution
Let $w = z^3$. Then $w^2 + 7w - 8 = 0$, so $(w + 8)(w - 1) = 0$ and $w = 1$ or $w = -8$. **M1 A1**

$z^3 = 1$: the cube roots of unity, $1$ and $e^{\pm 2\pi i/3} = -\frac12 \pm \frac{\sqrt3}{2}i$. **A1**

$z^3 = -8 = 8e^{i\pi}$: $z = 2e^{i(\pi + 2k\pi)/3}$, so the arguments are $\frac{\pi}{3}, \pi, -\frac{\pi}{3}$, giving $1 + \sqrt3 i$, $-2$ and $1 - \sqrt3 i$. **M1 A1**

(Alternatively, $-2$ is an obvious root and the others are $-2\omega$ and $-2\omega^2$: $-2\left(-\frac12 + \frac{\sqrt3}{2}i\right) = 1 - \sqrt3 i$.)

The six roots are $1$, $-\frac12 \pm \frac{\sqrt3}{2}i$, $-2$, $1 \pm \sqrt3 i$. The real roots are $1$ and $-2$. **A1**

A check: the sum of the six roots should be $-\frac{a_5}{a_6} = 0$, and indeed $1 - 1 - 2 + 2 = 0$ for the real parts and the imaginary parts cancel in conjugate pairs.
:::

::: example d3 | Roots on a line
(a) Show that the equation $(z - 1)^5 = z^5$ has exactly four roots, and that they are $z = \frac{1}{1 - \omega^k}$ for $k = 1, 2, 3, 4$, where $\omega = e^{2\pi i/5}$.

(b) Show that every root has real part $\frac12$, and express the roots in the form $\frac12 + \frac{i}{2}\cot\alpha$.
--- solution
**(a)** $z = 0$ is not a root, since it gives $(-1)^5 = -1 \neq 0$. So we may divide by $z^5$:
$$\left(\frac{z - 1}{z}\right)^5 = 1 \implies \frac{z - 1}{z} = \omega^k, \quad k = 0, 1, 2, 3, 4. \quad \textbf{M1}$$
Then $z - 1 = z\omega^k$, so $z(1 - \omega^k) = 1$. **M1** For $k = 0$ this reads $0 = 1$, which is impossible, so $k = 0$ gives no root. For $k = 1, 2, 3, 4$, $\omega^k \neq 1$ and
$$z = \frac{1}{1 - \omega^k}. \quad \textbf{A1}$$
These four values are distinct (different $\omega^k$ give different $z$). They are all the roots, since expanding gives $(z - 1)^5 - z^5 = -5z^4 + 10z^3 - 10z^2 + 5z - 1$, a quartic, which has exactly four roots. **A1**

**(b)** Let $\phi = \frac{2k\pi}{5}$. Using $1 - e^{i\phi} = e^{i\phi/2}\left(e^{-i\phi/2} - e^{i\phi/2}\right) = -2i\sin\frac{\phi}{2}\,e^{i\phi/2}$: **M1**
$$z = \frac{1}{-2i\sin\frac{\phi}{2}\,e^{i\phi/2}} = \frac{i\,e^{-i\phi/2}}{2\sin\frac{\phi}{2}} = \frac{i\cos\frac{\phi}{2} + \sin\frac{\phi}{2}}{2\sin\frac{\phi}{2}} = \frac12 + \frac{i}{2}\cot\frac{\phi}{2}.$$
(Here $\frac{1}{-2i} = \frac{i}{2}$ and $i\left(\cos\frac{\phi}{2} - i\sin\frac{\phi}{2}\right) = i\cos\frac{\phi}{2} + \sin\frac{\phi}{2}$; $\sin\frac{\phi}{2} \neq 0$ for $k = 1, \ldots, 4$.) **A1**

So the roots are $z = \frac12 + \frac{i}{2}\cot\frac{k\pi}{5}$, $k = 1, 2, 3, 4$, and every one has real part $\frac12$. **A1**

Geometric check: $|z - 1| = |z|$ for every root, so all roots lie on the perpendicular bisector of $0$ and $1$, the line $\operatorname{Re}(z) = \frac12$. Numerically the roots are $0.5 \pm 0.688i$ and $0.5 \pm 0.162i$.
:::

::: example d3 | An exact value from the fifth roots of unity
Let $\omega = e^{2\pi i/5}$.

(a) Show that $\omega^4 + \omega^3 + \omega^2 + \omega + 1 = 0$.

(b) By dividing by $\omega^2$ and letting $u = \omega + \frac{1}{\omega}$, show that $u^2 + u - 1 = 0$.

(c) Hence show that $\cos\frac{2\pi}{5} = \frac{\sqrt5 - 1}{4}$.
--- solution
**(a)** $\omega^5 = 1$, so $\omega$ is a root of $z^5 - 1 = (z - 1)(z^4 + z^3 + z^2 + z + 1)$. Since $\omega \neq 1$, $\omega$ is a root of the second factor: $\omega^4 + \omega^3 + \omega^2 + \omega + 1 = 0$. **M1 A1**

**(b)** $\omega \neq 0$, so divide by $\omega^2$:
$$\omega^2 + \omega + 1 + \frac{1}{\omega} + \frac{1}{\omega^2} = 0. \quad \textbf{M1}$$
Now $u^2 = \omega^2 + 2 + \frac{1}{\omega^2}$, so $\omega^2 + \frac{1}{\omega^2} = u^2 - 2$. Substituting:
$$(u^2 - 2) + u + 1 = 0 \implies u^2 + u - 1 = 0. \quad \textbf{A1}$$

**(c)** Since $|\omega| = 1$, $\frac{1}{\omega} = \omega^* $, so $u = \omega + \omega^* = 2\cos\frac{2\pi}{5}$. **B1** Solving $u^2 + u - 1 = 0$:
$$u = \frac{-1 \pm \sqrt5}{2}.$$
Since $0 < \frac{2\pi}{5} < \frac{\pi}{2}$, $\cos\frac{2\pi}{5} > 0$, so $u > 0$ and we take the positive root: $u = \frac{\sqrt5 - 1}{2}$. **M1** Therefore
$$\cos\frac{2\pi}{5} = \frac{u}{2} = \frac{\sqrt5 - 1}{4}. \quad \textbf{A1}$$
The other root, $\frac{-1 - \sqrt5}{2}$, is $2\cos\frac{4\pi}{5}$, since $\omega^2 + \omega^{-2}$ satisfies the same equation (replace $\omega$ by $\omega^2$, another root of $z^4 + z^3 + z^2 + z + 1$). So $\cos\frac{4\pi}{5} = -\frac{1 + \sqrt5}{4}$, and the two cosines add to $-\frac12$, matching worked example 1. Numerically $\frac{\sqrt5 - 1}{4} \approx 0.3090$.
:::

::: stretch | Chords of a regular polygon
Let $n \geq 2$ and $\omega = e^{2\pi i/n}$.

(a) By considering $\frac{z^n - 1}{z - 1}$, prove that $\displaystyle\prod_{k=1}^{n-1}(1 - \omega^k) = n$.

(b) Show that $|1 - \omega^k| = 2\sin\frac{k\pi}{n}$ for $1 \leq k \leq n - 1$.

(c) Deduce that $\displaystyle\prod_{k=1}^{n-1}\sin\frac{k\pi}{n} = \frac{n}{2^{n-1}}$, and interpret part (a) geometrically.
--- solution
**(a)** The roots of $z^n - 1$ are $1, \omega, \ldots, \omega^{n-1}$, so $z^n - 1 = (z - 1)\prod_{k=1}^{n-1}(z - \omega^k)$. Also $z^n - 1 = (z - 1)(z^{n-1} + \cdots + z + 1)$. Cancelling $z - 1$ (as polynomials), for every $z$:
$$\prod_{k=1}^{n-1}(z - \omega^k) = z^{n-1} + z^{n-2} + \cdots + z + 1.$$
Put $z = 1$: the left side is $\prod(1 - \omega^k)$ and the right side is $n$ ones added, which is $n$. (We could not simply put $z = 1$ into $\frac{z^n - 1}{z - 1}$, which is $\frac00$; cancelling the factor first is what makes the substitution legitimate.)

**(b)** With $\phi = \frac{2k\pi}{n}$, $1 - e^{i\phi} = -2i\sin\frac{\phi}{2}\,e^{i\phi/2}$, so $|1 - \omega^k| = 2\left|\sin\frac{\phi}{2}\right| = 2\sin\frac{k\pi}{n}$, since $0 < \frac{k\pi}{n} < \pi$ makes the sine positive.

**(c)** Take moduli in (a): $\prod_{k=1}^{n-1}2\sin\frac{k\pi}{n} = n$, so $2^{n-1}\prod\sin\frac{k\pi}{n} = n$, giving the result. For $n = 4$: $\sin\frac{\pi}{4}\sin\frac{\pi}{2}\sin\frac{3\pi}{4} = \frac{\sqrt2}{2} \times 1 \times \frac{\sqrt2}{2} = \frac12 = \frac{4}{8}$. Correct.

Geometrically, $|1 - \omega^k|$ is the distance from the vertex $1$ of the regular $n$-gon inscribed in the unit circle to the vertex $\omega^k$. So part (a) says: **the product of the lengths of the $n - 1$ chords from one vertex of a regular $n$-gon inscribed in a unit circle to all the other vertices is exactly $n$.** For a square, the chords are $\sqrt2, 2, \sqrt2$, with product 4. This beautiful fact is STEP material, and the method (factorise, cancel, substitute) is worth remembering.
:::

# Common mistakes
- **Dividing before adding $2k\pi$.** The arguments are $\frac{\theta + 2k\pi}{n}$, not $\frac{\theta}{n} + 2k\pi$; the second gives the same root $n$ times.
- **Taking the $n$th root of the modulus wrongly.** The modulus of every root is $r^{1/n}$, not $\frac{r}{n}$, and it is the same for every root.
- **Giving too few roots.** $z^n = a$ has exactly $n$ roots for $a \neq 0$. If you have fewer, you have stopped $k$ too early; if you have more, two are equal.
- **Arguments outside the range asked for.** Choose $k$ so that every argument is in $(-\pi, \pi]$ when principal arguments are wanted.
- **Forgetting that $\omega \neq 1$ is needed.** The sum $1 + \omega + \cdots + \omega^{n-1} = 0$ uses $\omega \neq 1$ in the geometric series formula, and fails for $n = 1$.
- **Keeping $k = 0$ in a rearranged equation.** In $(z - 1)^n = z^n$, $k = 0$ gives $0 = 1$, so it must be discarded; the equation has $n - 1$ roots, not $n$.
- **Confusing $\omega^2$ with $-\omega$.** For the cube roots, $\omega^2 = \omega^* = \frac1\omega = -1 - \omega$, never $-\omega$.
- **Wrong sign in the real quadratic factor.** The pair $e^{\pm i\phi}$ gives $z^2 - 2\cos\phi\,z + 1$, with a minus sign on the middle term and $+1$ at the end.
- **Rotating about the origin when the centre is elsewhere.** The vertices of a polygon centred at $c$ are $c + (v - c)\omega^k$, not $v\omega^k$.
- **Orientation in the equilateral triangle condition.** $a + \omega b + \omega^2c = 0$ is for anticlockwise order; for clockwise order swap $\omega$ and $\omega^2$.

# Exam technique
- Always begin by writing the right side in exponential form, with its modulus and argument shown; it is usually the first method mark.
- Write the general argument $\frac{\theta + 2k\pi}{n}$ before choosing values of $k$; it shows the examiner the method.
- List the values of $k$ you use, and check each argument is in the required range.
- Check your roots: they should all have the same modulus, be spaced $\frac{2\pi}{n}$ apart, and add to zero.
- On Argand diagrams, draw the circle, mark equal angles, and label at least one argument and the radius.
- For the cube roots of unity, memorise $\omega^3 = 1$, $1 + \omega + \omega^2 = 0$ and $\omega^2 = \omega^*$; most simplifications need only these.
- When a question says "hence", use the previous part. A factorisation of $z^n - 1$ is almost always followed by an exact value, and the roots of unity sum is almost always followed by a trigonometric identity.
- When dividing an equation by a power of $z$ or of a bracket, say why it is non-zero.

# Board notes
- **Common content.** The Department for Education subject content requires all boards to cover the $n$ distinct $n$th roots of $re^{i\theta}$, their regular $n$-gon in the Argand diagram (statement B10), and the use of complex roots of unity to solve geometric problems (B11). It is A-level content, not AS, on AQA 7367, Pearson Edexcel 9FM0 and OCR H245.
- **AQA 7367:** statements B10 ("Find the $n$ distinct $n$th roots of $re^{i\theta}$ for $r \neq 0$ and know that they form the vertices of a regular $n$-gon in the Argand diagram") and B11 ("Use complex roots of unity to solve geometric problems"), following exponential form in B9.
- **Pearson Edexcel 9FM0:** Core Pure Mathematics covers $n$th roots of a complex number, the roots of unity and their geometric interpretation, alongside De Moivre's theorem and exponential form; questions often combine roots with an Argand diagram sketch or a regular polygon.
- **OCR A H245:** the pure core covers the $n$th roots of a complex number and roots of unity with their geometric interpretation, as required by the subject content.
- **Beyond the specification.** Primitive roots, the product of chords in the stretch problem and the equilateral triangle condition are not named in the specifications, but each is a standard STEP 2 and 3 theme and each follows from the core content here.

# Connections
- **De Moivre's theorem (previous lesson):** the method here is De Moivre applied in reverse, with the $2k\pi$ ambiguity of the argument made explicit.
- **Complex numbers and trigonometric identities (next lesson):** sums like $\sum\cos\frac{2k\pi}{n} = 0$ and exact values like $\cos\frac{2\pi}{5}$ are trigonometric identities in disguise, and the substitution $u = z + \frac1z$ appears again there.
- **Roots of polynomials:** sums and products of roots, and the fact that real polynomials factorise into real linear and quadratic factors, are used throughout.
- **Argand diagrams and loci:** the perpendicular bisector in worked example 4 and the circles of radius $r^{1/n}$ are loci.
- **Matrices:** rotation through $\frac{2\pi}{n}$ is the matrix $\begin{pmatrix}\cos\frac{2\pi}{n} & -\sin\frac{2\pi}{n} \\ \sin\frac{2\pi}{n} & \cos\frac{2\pi}{n}\end{pmatrix}$, whose $n$th power is the identity; its eigenvalues are $\omega$ and $\omega^{-1}$.
- **Computer science:** the discrete Fourier transform uses the orthogonality $\sum_k\omega^{jk} = 0$ for $n \nmid j$, and the fast Fourier transform uses the fact that squaring the $N$th roots of unity gives the $\frac{N}{2}$th roots of unity.

# Summary
- The $n$th roots of unity are $e^{2k\pi i/n} = \omega^k$, $k = 0, \ldots, n - 1$, with $\omega = e^{2\pi i/n}$: the vertices of a regular $n$-gon inscribed in the unit circle with a vertex at 1.
- For $n \geq 2$ they add to 0 (geometric series, coefficients, or symmetry); their product is $(-1)^{n+1}$.
- Cube roots: $\omega^3 = 1$, $1 + \omega + \omega^2 = 0$, $\omega^2 = \omega^* = \frac1\omega$.
- The roots of $z^n = re^{i\theta}$ are $r^{1/n}e^{i(\theta + 2k\pi)/n}$: add $2k\pi$ before dividing by $n$. Equivalently, one root times each $n$th root of unity.
- $z^n - 1$ factorises into $z - 1$, possibly $z + 1$, and real quadratics $z^2 - 2\cos\frac{2k\pi}{n}z + 1$.
- Reduce harder equations: quadratics in $z^m$, or $\left(\frac{\ldots}{\ldots}\right)^n = 1$, discarding any $k$ that makes a denominator zero.
- The vertices of a regular $n$-gon with centre $c$ and vertex $v$ are $c + (v - c)\omega^k$; $a, b, c$ anticlockwise form an equilateral triangle iff $a + \omega b + \omega^2 c = 0$.

# Sources
- Department for Education, *Further mathematics: GCE AS and A level subject content* (2016), complex numbers statements B10 ($n$th roots and the regular $n$-gon) and B11 (roots of unity in geometric problems).
- AQA, A-level Further Mathematics specification 7367, compulsory content, section B (complex numbers), statements B10 and B11, read on the AQA specification page.
- Pearson Edexcel, A-level Further Mathematics specification 9FM0: Core Pure Mathematics, complex numbers ($n$th roots and roots of unity).
- OCR, A-level Further Mathematics A specification H245, pure core: complex numbers.
- STEP Support Programme (University of Cambridge), *STEP 3 Complex numbers topic notes* (2019), the sections on $n$th roots and roots of unity.
- AMSP Further Maths videos and MEI Further Maths videos (AQA series), complex numbers: roots of unity and $n$th roots.
- Tristan Needham, *Visual Complex Analysis*, Chapter 1, for the geometric picture of roots as a rotated polygon.

# Retrieval
Q: How many distinct $n$th roots does a non-zero complex number have, and what shape do they make?
A: Exactly $n$; they are the vertices of a regular $n$-gon centred at the origin.
Q: Write the $n$th roots of unity using $\omega$.
A: $1, \omega, \omega^2, \ldots, \omega^{n-1}$ with $\omega = e^{2\pi i/n}$.
Q: What is $1 + \omega + \cdots + \omega^{n-1}$ for $n \geq 2$, and what condition does the geometric series proof need?
A: 0; it needs $\omega \neq 1$.
Q: State three facts about the cube root of unity $\omega = e^{2\pi i/3}$.
A: $\omega^3 = 1$; $1 + \omega + \omega^2 = 0$; $\omega^2 = \omega^* = \frac1\omega$.
Q: What are the roots of $z^n = re^{i\theta}$?
A: $r^{1/n}\exp\left(i\frac{\theta + 2k\pi}{n}\right)$ for $k = 0, 1, \ldots, n - 1$.
Q: If $w$ is one $n$th root of $a$, what are all of them?
A: $w\omega^k$ for $k = 0, \ldots, n - 1$.
Q: Which real quadratic factor of $z^n - 1$ comes from the pair $e^{\pm i\phi}$?
A: $z^2 - 2\cos\phi\,z + 1$.
Q: What is the product of all the $n$th roots of unity?
A: $(-1)^{n+1}$: 1 for odd $n$, $-1$ for even $n$.
Q: What are the vertices of a regular $n$-gon with centre $c$ and one vertex $v$?
A: $c + (v - c)\omega^k$, the roots of $(z - c)^n = (v - c)^n$.
Q: When do $a$, $b$, $c$ (anticlockwise) form an equilateral triangle?
A: When $a + \omega b + \omega^2 c = 0$, with $\omega = e^{2\pi i/3}$.
Q: What is $\cos\frac{2\pi}{5}$ exactly?
A: $\frac{\sqrt5 - 1}{4}$.
Q: How many roots has $(z - 1)^n = z^n$, and on which line do they lie?
A: $n - 1$ (the $z^n$ terms cancel); they lie on $\operatorname{Re}(z) = \frac12$.

# Questions
::: q mcq d1 id=ru-01 sec=1 kind=detail
How many distinct solutions does $z^n = a$ have in the complex numbers, when $a \neq 0$ and $n$ is a positive integer?
- [ ] 1 if $n$ is odd and 2 if $n$ is even
- [ ] at most 2
- [x] exactly $n$
- [ ] $n$ if $a$ is real, otherwise 1
- [ ] $2n$
--- explanation
Writing $z = \rho e^{i\phi}$ gives $\rho = |a|^{1/n}$ and $\phi = \frac{\theta + 2k\pi}{n}$, and $k = 0, \ldots, n - 1$ give $n$ different roots; there cannot be more because $z^n - a$ has degree $n$. "1 if odd, 2 if even" is the count of **real** roots of $x^n = a$ for $a > 0$, which is the real-number picture this lesson replaces. Whether $a$ is real makes no difference to the count, and $2n$ would exceed the degree of the polynomial.
:::

::: q mcq d1 id=ru-02 sec=2
Which one of these is a sixth root of unity?
- [ ] $e^{i\pi/6}$
- [x] $e^{i\pi/3}$
- [ ] $e^{2\pi i/5}$
- [ ] $i$
- [ ] $e^{i\pi/4}$
--- explanation
$\left(e^{i\pi/3}\right)^6 = e^{2\pi i} = 1$. For the others: $\left(e^{i\pi/6}\right)^6 = e^{i\pi} = -1$, so it is a twelfth root of unity, not a sixth. $\left(e^{2\pi i/5}\right)^6 = e^{12\pi i/5} = e^{2\pi i/5} \neq 1$. $i^6 = i^4i^2 = -1$. $\left(e^{i\pi/4}\right)^6 = e^{3\pi i/2} = -i$. The sixth roots have arguments that are multiples of $\frac{2\pi}{6} = \frac{\pi}{3}$.
:::

::: q numeric d1 id=ru-03 sec=2 answer=-0.5 tol=0.001
Let $\omega = e^{2\pi i/3}$. Find the real part of $\omega^{100}$.
--- explanation
$\omega^3 = 1$ and $100 = 3 \times 33 + 1$, so $\omega^{100} = (\omega^3)^{33}\omega = \omega = -\frac12 + \frac{\sqrt3}{2}i$. The real part is $-\frac12$.
:::

::: q mcq d1 id=ru-04 sec=2 kind=detail
Let $\omega = e^{2\pi i/3}$. Which of these is equal to $\omega^2$?
- [ ] $-\omega$
- [x] $\omega^*$
- [ ] $1 + \omega$
- [ ] $2\omega$
- [ ] $i\omega$
--- explanation
$\omega^2 = e^{4\pi i/3} = e^{-2\pi i/3}$, which is the conjugate of $e^{2\pi i/3}$. So $\omega^2 = \omega^*$ (and also $\frac1\omega$, since $|\omega| = 1$). The tempting $-\omega = \frac12 - \frac{\sqrt3}{2}i$ has the wrong real part: $\omega^2 = -\frac12 - \frac{\sqrt3}{2}i$. From $1 + \omega + \omega^2 = 0$, $1 + \omega = -\omega^2$, the negative of the right answer. $2\omega$ has modulus 2, and $i\omega$ is $\omega$ turned by a quarter turn, not by $\frac{2\pi}{3}$.
:::

::: q numeric d1 id=ru-05 sec=3 kind=detail answer=-1 tol=0
Find the product of all six of the sixth roots of unity.
--- explanation
The product of the roots of $z^6 - 1 = 0$ is $(-1)^6 \times \frac{-1}{1} = -1$. Alternatively, the conjugate pairs $\omega, \omega^5$ and $\omega^2, \omega^4$ each multiply to 1, leaving $1 \times \omega^3 = 1 \times (-1) = -1$. In general the product is $(-1)^{n+1}$.
:::

::: q numeric d2 id=ru-06 sec=3 answer=5 tol=0
Let $\omega = e^{2\pi i/5}$. Find $\displaystyle\sum_{k=0}^{4}\omega^{10k}$.
--- explanation
$\omega^{10} = (\omega^5)^2 = 1$, so every term is 1 and the sum is 5. This is the case "$n$ divides $j$" of $\sum_{k=0}^{n-1}\omega^{jk}$, which is $n$; if 5 did not divide the exponent, the sum would be 0.
:::

::: q mcq d2 id=ru-07 sec=3 kind=detail
How many of the twelfth roots of unity are **primitive** twelfth roots, that is, have 12 as the smallest positive power that makes them 1?
- [ ] 2
- [x] 4
- [ ] 6
- [ ] 11
- [ ] 12
--- explanation
$\omega^k$ (with $\omega = e^{2\pi i/12}$) is primitive exactly when $k$ and 12 have no common factor: $k = 1, 5, 7, 11$, so 4. Answering 11 counts every root except 1, which is right only when $n$ is prime. Answering 6 counts the odd $k$, but $\omega^3 = i$ and $\omega^9 = -i$ have order 4. Answering 2 counts only $\omega$ and its conjugate $\omega^{11}$.
:::

::: q numeric d2 id=ru-08 sec=3 answer=1 tol=0
Let $\omega$ be a non-real cube root of unity. Find the value of $(1 + \omega)(1 + \omega^2)$.
--- explanation
Expanding, $(1 + \omega)(1 + \omega^2) = 1 + \omega + \omega^2 + \omega^3 = 0 + 1 = 1$. Or use $1 + \omega = -\omega^2$ and $1 + \omega^2 = -\omega$, giving $\omega^3 = 1$.
:::

::: q mcq d2 id=ru-09 sec=3
Which of these is a real quadratic factor of $z^5 - 1$?
- [x] $z^2 - 2\cos\frac{2\pi}{5}\,z + 1$
- [ ] $z^2 - 2\cos\frac{2\pi}{5}\,z - 1$
- [ ] $z^2 + 2\cos\frac{2\pi}{5}\,z + 1$
- [ ] $z^2 - \cos\frac{2\pi}{5}\,z + 1$
- [ ] $z^2 - 2\sin\frac{2\pi}{5}\,z + 1$
--- explanation
The roots $e^{\pm 2\pi i/5}$ have sum $2\cos\frac{2\pi}{5}$ and product $e^0 = 1$, so the factor is $z^2 - 2\cos\frac{2\pi}{5}\,z + 1$. A constant term of $-1$ would need roots with product $-1$. A plus sign on the middle term gives roots $-e^{\pm 2\pi i/5}$, which are tenth roots of unity but not fifth. Dropping the 2 forgets that the sum of the pair is $2\cos\phi$, and the sine version mixes up real and imaginary parts.
:::

::: q numeric d1 id=ru-10 sec=4 answer=3 tol=0
Every root of $z^4 = 81i$ has the same modulus. What is it?
--- explanation
$|z|^4 = |81i| = 81$, so $|z| = 81^{1/4} = 3$. The modulus of each root is the real $n$th root of the modulus of the right side, not the modulus divided by $n$.
:::

::: q mcq d2 id=ru-11 sec=4
What are the three solutions of $z^3 = -27$?
- [ ] $-3$, $3$, $3i$
- [ ] $-3$ only
- [x] $-3$ and $\frac32 \pm \frac{3\sqrt3}{2}i$
- [ ] $-3$ and $-\frac32 \pm \frac{3\sqrt3}{2}i$
- [ ] $3$ and $-\frac32 \pm \frac{3\sqrt3}{2}i$
--- explanation
$-27 = 27e^{i\pi}$, so $z = 3e^{i(\pi + 2k\pi)/3}$ with arguments $\frac{\pi}{3}, \pi, -\frac{\pi}{3}$: $\frac32 \pm \frac{3\sqrt3}{2}i$ and $-3$. Check: they add to 0. The option with real parts $-\frac32$ gives the roots of $z^3 = 27$ with the real root replaced by $-3$, so its three numbers do not add to 0. $3$ is a root of $z^3 = 27$, not $-27$, and "$-3$ only" is the real-number answer that misses two roots. $3$ and $3i$ do not even cube to $-27$.
:::

::: q numeric d2 id=ru-12 sec=4 kind=detail answer=0.6283 tol=0.001
The equation $z^5 = -32$ has five roots. Find the smallest positive argument among them, in radians.
--- explanation
$-32 = 32e^{i\pi}$, so the arguments are $\frac{\pi + 2k\pi}{5}$: $\frac{\pi}{5}, \frac{3\pi}{5}, \pi, -\frac{3\pi}{5}, -\frac{\pi}{5}$. The smallest positive one is $\frac{\pi}{5} \approx 0.6283$. A common slip is to give $0$ or $\frac{2\pi}{5}$, the arguments for $z^5 = +32$.
:::

::: q mcq d2 id=ru-13 sec=4 kind=detail
Suppose $w$ is one solution of $z^n = a$, where $a \neq 0$, and $\omega = e^{2\pi i/n}$. Which list gives all $n$ solutions?
- [ ] $w + \omega^k$ for $k = 0, \ldots, n - 1$
- [x] $w\omega^k$ for $k = 0, \ldots, n - 1$
- [ ] $w^k\omega$ for $k = 0, \ldots, n - 1$
- [ ] $w + \frac{2k\pi}{n}$ for $k = 0, \ldots, n - 1$
- [ ] $\frac{\omega^k}{w}$ for $k = 0, \ldots, n - 1$
--- explanation
$(w\omega^k)^n = w^n(\omega^n)^k = a$, and the $n$ values are distinct, so they are all the roots: one root times each root of unity, which rotates it round the polygon. Adding $\omega^k$ translates rather than rotates. $w^k\omega$ has modulus $|w|^k$, which changes with $k$. Adding $\frac{2k\pi}{n}$ adds to the number, not its argument. $\frac{\omega^k}{w}$ are roots of $z^n = \frac1a$.
:::

::: q numeric d2 id=ru-14 sec=5 answer=2 tol=0
How many of the six roots of $z^6 + 7z^3 - 8 = 0$ are real?
--- explanation
As a quadratic in $z^3$, $(z^3 + 8)(z^3 - 1) = 0$. Each of $z^3 = 1$ and $z^3 = -8$ has exactly one real root ($1$ and $-2$) and a conjugate pair of non-real roots. So two real roots.
:::

::: q mcq d3 id=ru-15 sec=5
Which statement about the solutions of $(z + 1)^3 = z^3$ is true?
- [ ] There are three solutions, one of them real.
- [ ] The solutions lie on the unit circle.
- [x] There are two solutions, and both lie on the line $\operatorname{Re}(z) = -\frac12$.
- [ ] There are two solutions, and both are real.
- [ ] There are no solutions, since $z + 1 \neq z$.
--- explanation
The $z^3$ terms cancel, leaving $3z^2 + 3z + 1 = 0$, whose roots are $-\frac12 \pm \frac{\sqrt3}{6}i$. Geometrically $|z + 1| = |z|$, so the roots are on the perpendicular bisector of $0$ and $-1$. "Three solutions" forgets the cancellation. The roots have modulus $\sqrt{\frac14 + \frac{1}{12}} = \frac{1}{\sqrt3}$, so they are not on the unit circle, and the discriminant $9 - 12 < 0$ shows they are not real. "No solutions" confuses $(z + 1)^3 = z^3$ with $z + 1 = z$: the cubes can be equal when $\frac{z + 1}{z}$ is a non-real cube root of unity.
:::

::: q numeric d2 id=ru-16 sec=5 kind=detail answer=4 tol=0
How many solutions does $(z - 1)^5 = z^5$ have?
--- explanation
Dividing by $z^5$ gives $\left(\frac{z - 1}{z}\right)^5 = 1$, so $\frac{z - 1}{z} = \omega^k$. The value $k = 0$ would need $\frac{z - 1}{z} = 1$, which has no solution. The other four values of $k$ give four solutions. Equivalently, the $z^5$ terms cancel and the equation is a quartic.
:::

::: q mcq d2 id=ru-17 sec=6
A square is centred at the origin and one of its vertices is $2 + i$. What are the other three vertices?
- [ ] $2 - i$, $-2 + i$, $-2 - i$
- [x] $-1 + 2i$, $-2 - i$, $1 - 2i$
- [ ] $1 + 2i$, $-2 - i$, $-1 - 2i$
- [ ] $2i - 1$, $-2 + i$, $1 + 2i$
- [ ] $-2 - i$ only, since a square has two diagonal vertices
--- explanation
The vertices are $v, iv, i^2v, i^3v$ with $v = 2 + i$: $i(2 + i) = -1 + 2i$, $-(2 + i) = -2 - i$, $-i(2 + i) = 1 - 2i$. Reflecting in the axes gives a rectangle, not a square (the first option has sides 2 and 4). $1 + 2i$ is the reflection of $2 + i$ in the line $y = x$, not a quarter turn. The fourth option mixes a quarter turn with reflections.
:::

::: q numeric d2 id=ru-18 sec=6 answer=10.392 tol=0.01
The six roots of $z^6 = 64$ are the vertices of a regular hexagon. Find its area, correct to 3 decimal places.
--- explanation
Each root has modulus $64^{1/6} = 2$, so the circumradius is 2. The hexagon is six equilateral triangles of side 2, or $\frac{n}{2}R^2\sin\frac{2\pi}{n} = 3 \times 4 \times \frac{\sqrt3}{2} = 6\sqrt3 \approx 10.392$.
:::

::: q mcq d3 id=ru-19 sec=6 kind=detail
Let $\omega = e^{2\pi i/3}$. The points $a$, $b$, $c$ are the vertices of a triangle, listed in **anticlockwise** order. Which condition holds exactly when the triangle is equilateral?
- [ ] $a + b + c = 0$
- [x] $a + \omega b + \omega^2c = 0$
- [ ] $a + \omega^2b + \omega c = 0$
- [ ] $a\omega + b\omega + c\omega = 0$
- [ ] $abc = \omega$
--- explanation
The proof rotates $b - a$ by $\frac{\pi}{3} = $ the argument of $-\omega^2$ to get $c - a$, and simplifies to $a + \omega b + \omega^2c = 0$. The condition with $\omega$ and $\omega^2$ swapped is for clockwise order. $a + b + c = 0$ says only that the centroid is the origin, which holds for many non-equilateral triangles. The fourth option is the same as $a + b + c = 0$ multiplied by $\omega$. The product condition has no geometric meaning here.
:::

::: q mcq d1 id=ru-20 sec=7 kind=detail
A question asks you to solve $z^4 = 16i$ "giving your answers in the form $re^{i\theta}$, where $r > 0$ and $-\pi < \theta \leq \pi$". You have found the roots $2e^{i\pi/8}$, $2e^{5i\pi/8}$, $2e^{9i\pi/8}$ and $2e^{13i\pi/8}$. What must you do to earn the final mark?
- [ ] Nothing: they are correct.
- [x] Replace $\frac{9\pi}{8}$ and $\frac{13\pi}{8}$ by $-\frac{7\pi}{8}$ and $-\frac{3\pi}{8}$.
- [ ] Convert all four to Cartesian form.
- [ ] Replace $\frac{13\pi}{8}$ by $\frac{13\pi}{8} - \pi$.
- [ ] Divide every argument by 4 again.
--- explanation
The roots are right but two arguments are outside $(-\pi, \pi]$; subtracting $2\pi$ gives $-\frac{7\pi}{8}$ and $-\frac{3\pi}{8}$. Converting to Cartesian form ignores the form asked for. Subtracting $\pi$ changes the root (it multiplies it by $-1$). Dividing again would be dividing the argument twice.
:::

::: q numeric d2 id=ru-21 sec=3 answer=0.309 tol=0.001
Using the fifth roots of unity, $\cos\frac{2\pi}{5}$ can be written as $\frac{\sqrt5 - 1}{4}$. Give its value to 3 decimal places.
--- explanation
$\frac{\sqrt5 - 1}{4} = \frac{2.2361 - 1}{4} \approx 0.309$. It came from $u = 2\cos\frac{2\pi}{5}$ satisfying $u^2 + u - 1 = 0$ and taking the positive root.
:::

::: q mcq d2 id=ru-22 sec=1 kind=detail
Why does the solution of $z^n = re^{i\theta}$ use $\frac{\theta + 2k\pi}{n}$ for the arguments?
- [ ] Because the modulus must be divided by $n$
- [ ] Because $2k\pi$ makes every root real
- [x] Because the argument of $z^n$ is only fixed up to a multiple of $2\pi$, and different multiples give different directions after dividing by $n$
- [ ] Because De Moivre's theorem is false for negative $n$
- [ ] Because $\theta$ must first be converted to degrees
--- explanation
$z^n = re^{i\theta}$ only says that $n\arg z$ and $\theta$ name the same direction, that is, they differ by $2k\pi$. Dividing by $n$ turns those multiples into $n$ different directions $\frac{2k\pi}{n}$ apart. The modulus is rooted, not divided. The $2k\pi$ has nothing to do with being real, De Moivre's theorem is true for negative integers, and arguments are in radians throughout.
:::

::: q written d2 id=ru-23 sec=4 marks=6
Solve the equation $z^4 = 8 - 8\sqrt3 i$, giving your answers in the form $re^{i\theta}$, where $r > 0$ and $-\pi < \theta \leq \pi$. Show your roots on an Argand diagram.
--- markscheme
- B1: $|8 - 8\sqrt3 i| = 16$ and $\arg = -\frac{\pi}{3}$.
- M1: $r = 16^{1/4} = 2$.
- M1: arguments $\frac{-\frac{\pi}{3} + 2k\pi}{4} = -\frac{\pi}{12} + \frac{k\pi}{2}$ (the $2k\pi$ added before dividing).
- A1: two correct roots.
- A1: all four correct with principal arguments: $2e^{-i\pi/12}$, $2e^{5i\pi/12}$, $2e^{11i\pi/12}$, $2e^{-7i\pi/12}$.
- B1: Argand diagram: four points on a circle of radius 2, equally spaced (a square), one at argument $-\frac{\pi}{12}$.
--- model
$8 - 8\sqrt3 i$ has modulus $\sqrt{64 + 192} = 16$. It is in the fourth quadrant with $\tan^{-1}\frac{8\sqrt3}{8} = \frac{\pi}{3}$, so its argument is $-\frac{\pi}{3}$. Thus $z^4 = 16e^{-i\pi/3}$.

Let $z = re^{i\theta}$: $r^4 = 16$, so $r = 2$, and $4\theta = -\frac{\pi}{3} + 2k\pi$, so $\theta = -\frac{\pi}{12} + \frac{k\pi}{2}$.

$k = 0$: $-\frac{\pi}{12}$; $k = 1$: $\frac{5\pi}{12}$; $k = 2$: $\frac{11\pi}{12}$; $k = -1$: $-\frac{7\pi}{12}$.

$z = 2e^{-i\pi/12}, \; 2e^{5i\pi/12}, \; 2e^{11i\pi/12}, \; 2e^{-7i\pi/12}$.

On the Argand diagram the four roots lie on the circle $|z| = 2$, at angles $\frac{\pi}{2}$ apart, forming a square, with one vertex just below the positive real axis at argument $-\frac{\pi}{12}$.
--- explanation
The most common error is $\theta = -\frac{\pi}{12} + 2k\pi$, which repeats the same root. Note that $k = 3$ would give $\frac{17\pi}{12} > \pi$, which is why $k = -1$ is used instead.
:::

::: q written d3 id=ru-24 sec=3 marks=7
Let $\omega = e^{2\pi i/7}$, and let $\alpha = \omega + \omega^2 + \omega^4$ and $\beta = \omega^3 + \omega^5 + \omega^6$.

(a) Show that $\alpha + \beta = -1$.

(b) Show that $\alpha\beta = 2$.

(c) Hence find $\alpha$ exactly, given that $\operatorname{Im}(\alpha) > 0$.
--- markscheme
- M1: uses $1 + \omega + \cdots + \omega^6 = 0$ (with $\omega \neq 1$).
- A1: $\alpha + \beta = \omega + \cdots + \omega^6 = -1$.
- M1: expands $\alpha\beta$ into nine terms and reduces powers using $\omega^7 = 1$.
- A1: obtains $3 + (\omega + \omega^2 + \cdots + \omega^6)$, or equivalent, so $\alpha\beta = 3 - 1 = 2$.
- M1: forms the quadratic $t^2 + t + 2 = 0$ with roots $\alpha$ and $\beta$.
- A1: $t = \frac{-1 \pm i\sqrt7}{2}$.
- A1: $\alpha = \frac{-1 + i\sqrt7}{2}$, chosen using $\operatorname{Im}(\alpha) > 0$.
--- model
**(a)** $\omega^7 = 1$ and $\omega \neq 1$, so $1 + \omega + \omega^2 + \cdots + \omega^6 = \frac{\omega^7 - 1}{\omega - 1} = 0$. Hence $\alpha + \beta = \omega + \omega^2 + \cdots + \omega^6 = -1$.

**(b)** $\alpha\beta = (\omega + \omega^2 + \omega^4)(\omega^3 + \omega^5 + \omega^6)$
$= \omega^4 + \omega^6 + \omega^7 + \omega^5 + \omega^7 + \omega^8 + \omega^7 + \omega^9 + \omega^{10}$.
Using $\omega^7 = 1$: $\omega^8 = \omega$, $\omega^9 = \omega^2$, $\omega^{10} = \omega^3$. So
$\alpha\beta = 3 + \omega + \omega^2 + \omega^3 + \omega^4 + \omega^5 + \omega^6 = 3 + (-1) = 2$.

**(c)** $\alpha$ and $\beta$ have sum $-1$ and product 2, so they are the roots of $t^2 + t + 2 = 0$, giving $t = \frac{-1 \pm \sqrt{1 - 8}}{2} = \frac{-1 \pm i\sqrt7}{2}$. Since $\operatorname{Im}(\alpha) > 0$, $\alpha = \frac{-1 + i\sqrt7}{2}$.
--- explanation
This is a "Gauss period". The numbers $1, 2, 4$ are the squares modulo 7, which is why each product $\omega^a\omega^b$ lands on each of $\omega^1, \ldots, \omega^6$ exactly once apart from three 1s. Numerically $\alpha \approx -0.5 + 1.3229i$, and indeed $\frac{\sqrt7}{2} \approx 1.3229$. (The condition on the imaginary part holds: $\sin\frac{2\pi}{7} + \sin\frac{4\pi}{7} + \sin\frac{8\pi}{7} > 0$.)
:::

::: q written d3 id=ru-25 sec=5 marks=6
Solve the equation $(z - 2)^3 = 8z^3$, giving your answers in exact Cartesian form.
--- markscheme
- M1: notes $z = 0$ is not a root and writes $\left(\frac{z - 2}{2z}\right)^3 = 1$.
- M1: sets $\frac{z - 2}{2z} = \omega^k$, $k = 0, 1, 2$, with $\omega = e^{2\pi i/3}$.
- M1: rearranges to $z = \frac{2}{1 - 2\omega^k}$.
- A1: $k = 0$ gives $z = -2$.
- M1: realises the denominator for $k = 1$: $1 - 2\omega = 2 - \sqrt3 i$, multiplies by the conjugate.
- A1: $z = \frac{4}{7} \pm \frac{2\sqrt3}{7}i$.
--- model
$z = 0$ gives $-8 = 0$, so $z \neq 0$ and $\left(\frac{z - 2}{2z}\right)^3 = 1$. Hence $\frac{z - 2}{2z} = \omega^k$ for $k = 0, 1, 2$, where $\omega = e^{2\pi i/3}$.

Then $z - 2 = 2z\omega^k$, so $z(1 - 2\omega^k) = 2$ and $z = \frac{2}{1 - 2\omega^k}$ (the denominator is never 0, since $|2\omega^k| = 2 \neq 1$).

$k = 0$: $z = \frac{2}{1 - 2} = -2$.

$k = 1$: $1 - 2\omega = 1 - 2\left(-\frac12 + \frac{\sqrt3}{2}i\right) = 2 - \sqrt3 i$, so $z = \frac{2(2 + \sqrt3 i)}{(2 - \sqrt3 i)(2 + \sqrt3 i)} = \frac{4 + 2\sqrt3 i}{7}$.

$k = 2$: by conjugation, $z = \frac{4 - 2\sqrt3 i}{7}$.

The solutions are $z = -2$ and $z = \frac47 \pm \frac{2\sqrt3}{7}i$.
--- explanation
Here the leading terms do not cancel ($z^3$ against $8z^3$), so there are three roots and all three values of $k$ work. Check $z = -2$: $(-4)^3 = -64 = 8(-8)$. Correct.
:::

::: q written d3 id=ru-26 sec=6 marks=6
An equilateral triangle $ABC$ has its centre at $1 + i$, and the vertex $A$ is at $3 + i$.

(a) Find the other two vertices in exact Cartesian form.

(b) Show that all three vertices satisfy $(z - 1 - i)^3 = 8$.
--- markscheme
- M1: vertices are $1 + i + (A - (1 + i))\omega^k = 1 + i + 2\omega^k$, $\omega = e^{2\pi i/3}$.
- A1: $1 + i + 2\left(-\frac12 + \frac{\sqrt3}{2}i\right) = (1 + \sqrt3)i$.
- A1: $(1 - \sqrt3)i$.
- M1: substitutes, or argues $z - 1 - i = 2\omega^k$.
- A1: $(2\omega^k)^3 = 8\omega^{3k} = 8$.
- A1: concludes all three satisfy the equation.
--- model
**(a)** Rotating about the centre $c = 1 + i$ through $\frac{2\pi}{3}$ sends each vertex to the next, so the vertices are $c + (A - c)\omega^k = 1 + i + 2\omega^k$ for $k = 0, 1, 2$.

$k = 1$: $1 + i + 2\left(-\frac12 + \frac{\sqrt3}{2}i\right) = 1 + i - 1 + \sqrt3 i = (1 + \sqrt3)i$.

$k = 2$: $1 + i + 2\left(-\frac12 - \frac{\sqrt3}{2}i\right) = (1 - \sqrt3)i$.

So the other vertices are $(1 + \sqrt3)i$ and $(1 - \sqrt3)i$.

**(b)** For each vertex, $z - 1 - i = 2\omega^k$, so $(z - 1 - i)^3 = 8\omega^{3k} = 8(\omega^3)^k = 8$. So all three vertices satisfy $(z - 1 - i)^3 = 8$. (They are its three roots: the cube roots of 8, namely $2, 2\omega, 2\omega^2$, translated by $1 + i$.)
--- explanation
Check: the three vertices add to $3 + i + 2i = 3 + 3i = 3(1 + i)$, so their centroid is $1 + i$, the given centre.
:::
