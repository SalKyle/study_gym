---
id: afm.complex-numbers.modulus-argument-and-exponential-form
title: Modulus-argument and exponential form
version: 1
updated: 2026-12-27
minutes: 120
---
# Objectives
- Write any non-zero complex number in modulus-argument form $r(\cos\theta + i\sin\theta)$ with $r > 0$ and $-\pi < \theta \leq \pi$, and convert back to Cartesian form exactly.
- Recognise forms that look like modulus-argument form but are not, such as $3(\cos\alpha - i\sin\alpha)$, $-2(\cos\alpha + i\sin\alpha)$ and $\sin\alpha + i\cos\alpha$, and rewrite them correctly.
- Prove, using the compound angle formulae, that moduli multiply and arguments add when complex numbers are multiplied, and that moduli divide and arguments subtract when they are divided.
- Adjust a sum or difference of arguments by a multiple of $2\pi$ to give the principal argument.
- Interpret multiplication by $re^{i\alpha}$ as an enlargement with scale factor $r$ combined with a rotation through $\alpha$, and use it to rotate points about the origin and about any other point.
- Know and use Euler's formula $e^{i\theta} = \cos\theta + i\sin\theta$ and the exponential form $z = re^{i\theta}$, with two independent justifications of why the formula is the right definition.
- Use exponential form for conjugates, reciprocals, products and quotients, and use $\cos\theta = \frac{e^{i\theta} + e^{-i\theta}}{2}$ and $\sin\theta = \frac{e^{i\theta} - e^{-i\theta}}{2i}$.

# Prerequisites
- Argand diagrams and loci (the previous lesson): the modulus $|z|$, the principal argument $\arg z$ with $-\pi < \arg z \leq \pi$, and finding the argument from a sketch.
- Arithmetic and conjugates: $z^* = x - iy$ and $zz^* = |z|^2$.
- The compound angle formulae $\cos(A + B) = \cos A\cos B - \sin A\sin B$ and $\sin(A + B) = \sin A\cos B + \cos A\sin B$ (A-level Mathematics).
- Radians, exact trigonometric values at multiples of $\frac{\pi}{6}$ and $\frac{\pi}{4}$, and the identities $\cos(-\theta) = \cos\theta$, $\sin(-\theta) = -\sin\theta$, $\cos(\pi - \theta) = -\cos\theta$, $\sin(\pi - \theta) = \sin\theta$.
- The exponential function and the derivatives of $e^{kx}$, $\sin x$ and $\cos x$; for the second justification of Euler's formula, the Maclaurin series of $e^x$, $\sin x$ and $\cos x$ (met in Further Pure, but the idea is explained here).

# Why a second way of writing complex numbers
In Cartesian form $z = x + iy$, addition is easy: add the real parts and add the imaginary parts. Multiplication is not. To multiply $(-\sqrt3 + i)(3 + 3i)$ you expand four products and collect terms, and the answer, $(-3\sqrt3 - 3) + (3 - 3\sqrt3)i$, tells you nothing about what happened geometrically. Raising a number to the tenth power in Cartesian form is a disaster.

The previous lesson gave every non-zero point of the Argand diagram two other coordinates: its distance from the origin, the modulus $r = |z|$, and its direction, the argument $\theta = \arg z$. These are **polar coordinates**, the same pair a ship's navigator uses: "8 nautical miles on a bearing of 040". This lesson writes complex numbers in terms of $r$ and $\theta$, and the reward is immediate. When you multiply two complex numbers, **you multiply their moduli and add their arguments**. Multiplication, the hard operation in Cartesian form, becomes the easy one. Geometrically, multiplying by a complex number is a rotation combined with an enlargement, and that one fact explains why $i^2 = -1$ (two quarter-turns make a half-turn), why complex numbers are the natural language for anything that rotates or oscillates, and why the next lesson, De Moivre's theorem, can raise a complex number to the hundredth power in one line.

The second half of the lesson goes further. The rule "multiply moduli, add arguments" is exactly how powers behave: $a^m a^n = a^{m+n}$. Leonhard Euler saw in the 1740s that $\cos\theta + i\sin\theta$ behaves like an exponential in $\theta$, and that the right definition is
$$e^{i\theta} = \cos\theta + i\sin\theta.$$
This is **Euler's formula**, one of the most important equations in mathematics. With $\theta = \pi$ it gives $e^{i\pi} = -1$, linking $e$, $i$, $\pi$ and $-1$ in a single line. With it, every complex number can be written as $z = re^{i\theta}$, the **exponential form**, and all the laws of indices apply.

**Where it is examined.** Modulus-argument form and multiplying and dividing in that form are compulsory in every A-level Further Mathematics specification (Department for Education subject content statements B5 and B6), and they are in the AS content for all three boards. Exponential form and Euler's formula (statement B9) are A-level content. You will be asked to convert between forms, to multiply and divide in modulus-argument or exponential form, to use a product or quotient to find an exact trigonometric value, and to use rotations to solve geometric problems. Almost every later complex numbers topic, from De Moivre's theorem to roots of unity, and much of Further Pure calculus, is written in this language.

**Beyond the exam.** Electrical engineers write an alternating voltage as $V_0e^{i\omega t}$ and a resistor-capacitor circuit's effect as multiplication by a complex impedance: the modulus scales the amplitude and the argument shifts the phase. Every audio file you compress uses the discrete Fourier transform, which is built entirely from powers of $e^{-2\pi i/N}$. Quantum mechanics describes particles with complex amplitudes whose arguments, the phases, produce interference. In computer graphics, a unit complex number rotates a 2D point with one multiplication; its 3D cousin, the quaternion, rotates every character in a video game.

# Modulus-argument form
**The idea.** Suppose $z = x + iy \neq 0$ has modulus $r$ and argument $\theta$. Drop a perpendicular from $z$ to the real axis. The right-angled triangle with hypotenuse $r$ and angle $\theta$ at the origin has horizontal side $r\cos\theta$ and vertical side $r\sin\theta$, so
$$x = r\cos\theta, \qquad y = r\sin\theta.$$
This is just the definition of cosine and sine on a circle of radius $r$, and it holds in every quadrant (for instance, in the second quadrant $\cos\theta < 0$, which makes $x$ negative, as it should be). Substituting,
$$z = r\cos\theta + ir\sin\theta = r(\cos\theta + i\sin\theta).$$

**Definition.** The **modulus-argument form** (also called polar form) of a non-zero complex number is
$$z = r(\cos\theta + i\sin\theta), \qquad r = |z| > 0, \quad \theta = \arg z.$$
For a unique answer, give the **principal argument**, $-\pi < \theta \leq \pi$, unless a question asks for another range. Some textbooks abbreviate $\cos\theta + i\sin\theta$ to $\operatorname{cis}\theta$; it is not standard in British exams, so write it in full in answers.

::: viz svg | The meaning of $r$ and $\theta$. The point $z = -2\sqrt3 + 2i$ sits at distance $r = 4$ from the origin, in direction $\theta = \frac{5\pi}{6}$. Notice that the horizontal leg is $r\cos\theta = 4 \times \left(-\frac{\sqrt3}{2}\right) = -2\sqrt3$, negative because the point is left of the imaginary axis, and the vertical leg is $r\sin\theta = 4 \times \frac12 = 2$. The acute angle $\alpha = \frac{\pi}{6}$ with the negative real axis is what you find first; $\theta = \pi - \alpha$.
<svg viewBox="0 0 320 220" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="13">
<g stroke="currentColor" stroke-width="1.5">
<line x1="10" y1="170" x2="310" y2="170"/><line x1="240" y1="210" x2="240" y2="10"/>
</g>
<text x="292" y="188" fill="currentColor">Re</text><text x="246" y="20" fill="currentColor">Im</text>
<line x1="240" y1="170" x2="68" y2="70" stroke="currentColor" stroke-width="2.5"/>
<line x1="68" y1="70" x2="68" y2="170" stroke="currentColor" stroke-dasharray="5 4" stroke-width="1.5"/>
<path d="M 270 170 A 30 30 0 0 0 214 155" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M 190 170 A 50 50 0 0 1 197 145" fill="none" stroke="currentColor" stroke-width="1.5"/>
<g fill="currentColor">
<circle cx="68" cy="70" r="5"/>
<text x="20" y="58">z = −2√3 + 2i</text>
<text x="140" y="108">r = 4</text>
<text x="250" y="140">θ = 5π/6</text>
<text x="160" y="160">α = π/6</text>
<text x="28" y="125">2</text>
<text x="120" y="190">−2√3</text>
<text x="244" y="186">0</text>
</g>
</svg>
:::

**From Cartesian to modulus-argument form.** Find $r = \sqrt{x^2 + y^2}$; then find $\theta$ by the method of the previous lesson: sketch, find the acute angle $\alpha = \tan^{-1}\left|\frac{y}{x}\right|$, and adjust for the quadrant.
- $z = 1 + i$: $r = \sqrt2$, first quadrant, $\theta = \frac{\pi}{4}$. So $z = \sqrt2\left(\cos\frac{\pi}{4} + i\sin\frac{\pi}{4}\right)$.
- $z = -2\sqrt3 + 2i$: $r = \sqrt{12 + 4} = 4$, second quadrant, $\alpha = \tan^{-1}\frac{2}{2\sqrt3} = \frac{\pi}{6}$, so $\theta = \frac{5\pi}{6}$ and $z = 4\left(\cos\frac{5\pi}{6} + i\sin\frac{5\pi}{6}\right)$.
- $z = 5 - 12i$: $r = 13$, fourth quadrant, $\alpha = \tan^{-1}\frac{12}{5} \approx 1.176$, so $\theta \approx -1.176$ and $z \approx 13(\cos(-1.176) + i\sin(-1.176))$. When the angle is not a standard one, give it to 3 significant figures in radians, or exactly as $-\tan^{-1}\frac{12}{5}$.
- On the axes: $-5i = 5\left(\cos\left(-\frac{\pi}{2}\right) + i\sin\left(-\frac{\pi}{2}\right)\right)$ and $-3 = 3(\cos\pi + i\sin\pi)$.

**From modulus-argument to Cartesian form.** Evaluate the cosine and sine and multiply out:
$$6\left(\cos\left(-\tfrac{3\pi}{4}\right) + i\sin\left(-\tfrac{3\pi}{4}\right)\right) = 6\left(-\tfrac{\sqrt2}{2} - \tfrac{\sqrt2}{2}i\right) = -3\sqrt2 - 3\sqrt2\, i.$$

**Uniqueness, and the role of $2\pi$.** Two complex numbers in modulus-argument form are equal if and only if their moduli are equal and their arguments differ by a whole multiple of $2\pi$. The reason: if $r(\cos\theta + i\sin\theta) = s(\cos\phi + i\sin\phi)$, taking moduli gives $r = s$ (since $|\cos\theta + i\sin\theta| = \sqrt{\cos^2\theta + \sin^2\theta} = 1$), and then $\cos\theta = \cos\phi$ and $\sin\theta = \sin\phi$, which happens exactly when $\theta - \phi = 2k\pi$. So $2\left(\cos\frac{7\pi}{3} + i\sin\frac{7\pi}{3}\right)$ is the same number as $2\left(\cos\frac{\pi}{3} + i\sin\frac{\pi}{3}\right)$, and in an answer you should reduce to the principal argument $\frac{\pi}{3}$.

**The impostors.** The exact shape matters: a **positive** real number $r$ in front, and then **cos plus $i$ sin of the same angle**, cosine first. Three common forms look similar but are not modulus-argument form, and examiners love them.

1. **A minus sign inside**: $3\left(\cos\frac{\pi}{5} - i\sin\frac{\pi}{5}\right)$. Use $\cos(-\alpha) = \cos\alpha$ and $\sin(-\alpha) = -\sin\alpha$ to write it as $3\left(\cos\left(-\frac{\pi}{5}\right) + i\sin\left(-\frac{\pi}{5}\right)\right)$. The argument is $-\frac{\pi}{5}$, not $\frac{\pi}{5}$. Geometrically, $\cos\alpha - i\sin\alpha$ is the conjugate of $\cos\alpha + i\sin\alpha$, the reflection in the real axis.
2. **A negative number in front**: $-2\left(\cos\frac{\pi}{7} + i\sin\frac{\pi}{7}\right)$. The modulus must be positive, so this is $2 \times (-1) \times \left(\cos\frac{\pi}{7} + i\sin\frac{\pi}{7}\right)$. Multiplying by $-1$ is a half-turn, which adds or subtracts $\pi$ from the argument: $\frac{\pi}{7} - \pi = -\frac{6\pi}{7}$. So the number is $2\left(\cos\left(-\frac{6\pi}{7}\right) + i\sin\left(-\frac{6\pi}{7}\right)\right)$. (Adding $\pi$ would give $\frac{8\pi}{7}$, outside the principal range.)
3. **Sine and cosine swapped**: $\sin\alpha + i\cos\alpha$. Use $\sin\alpha = \cos\left(\frac{\pi}{2} - \alpha\right)$ and $\cos\alpha = \sin\left(\frac{\pi}{2} - \alpha\right)$, so this is $\cos\left(\frac{\pi}{2} - \alpha\right) + i\sin\left(\frac{\pi}{2} - \alpha\right)$, with modulus 1 and argument $\frac{\pi}{2} - \alpha$ (adjusted into the principal range if necessary). It is the reflection of $\cos\alpha + i\sin\alpha$ in the line $y = x$.

**A safe universal method.** If you are unsure, evaluate the real part and imaginary part (or their signs), sketch the point, and find the modulus and argument from scratch. For $-2\left(\cos\frac{\pi}{7} + i\sin\frac{\pi}{7}\right)$, the real part $-2\cos\frac{\pi}{7}$ is negative and the imaginary part $-2\sin\frac{\pi}{7}$ is negative, so the point is in the third quadrant and the argument must lie between $-\pi$ and $-\frac{\pi}{2}$. That rules out $\frac{\pi}{7}$ and $\frac{8\pi}{7}$ immediately.

::: viz plot x=-4:4 y=-3:3 | The circle $|z| = r$ and the half-line from the origin at angle $t$, so the point where they meet is $r(\cos t + i\sin t)$. Drag $t$ slowly from $0$ up to $3.1$, just below $\pi$, and watch the ray sweep anticlockwise; then from $0$ down to $-3.1$ and watch it sweep clockwise. The two ends meet on the negative real axis: that is why the principal range is $-\pi < \theta \leq \pi$, with $\pi$ itself kept and $-\pi$ left out. Change $r$ and notice that the direction, and so the argument, does not depend on $r$ at all.
y = sqrt(r^2 - x^2)
y = -sqrt(r^2 - x^2)
y = tan(t)*x + 0*sqrt(cos(t)*x)
param r = 2 [0.5, 3]
param t = 0.785 [-3.1, 3.1]
:::

**Pause and predict.** Write $z = -1 - \sqrt3 i$ in modulus-argument form, and say what the impostor $2\left(\cos\frac{\pi}{3} - i\sin\frac{\pi}{3}\right)$ is in Cartesian form. (Answer: $r = 2$, third quadrant, $\alpha = \frac{\pi}{3}$, so $z = 2\left(\cos\left(-\frac{2\pi}{3}\right) + i\sin\left(-\frac{2\pi}{3}\right)\right)$. The impostor is $2\left(\frac12 - \frac{\sqrt3}{2}i\right) = 1 - \sqrt3 i$, with argument $-\frac{\pi}{3}$.)

# Multiplying and dividing in modulus-argument form
**The theorem.** Let $z_1 = r_1(\cos\theta_1 + i\sin\theta_1)$ and $z_2 = r_2(\cos\theta_2 + i\sin\theta_2)$. Then
$$z_1z_2 = r_1r_2\big(\cos(\theta_1 + \theta_2) + i\sin(\theta_1 + \theta_2)\big),$$
$$\frac{z_1}{z_2} = \frac{r_1}{r_2}\big(\cos(\theta_1 - \theta_2) + i\sin(\theta_1 - \theta_2)\big).$$
In words: **to multiply, multiply the moduli and add the arguments; to divide, divide the moduli and subtract the arguments.**

**Proof of the product rule.** Multiply out, using $i^2 = -1$:
$$\begin{aligned}
z_1z_2 &= r_1r_2(\cos\theta_1 + i\sin\theta_1)(\cos\theta_2 + i\sin\theta_2) \\
&= r_1r_2\big[(\cos\theta_1\cos\theta_2 - \sin\theta_1\sin\theta_2) + i(\sin\theta_1\cos\theta_2 + \cos\theta_1\sin\theta_2)\big] \\
&= r_1r_2\big[\cos(\theta_1 + \theta_2) + i\sin(\theta_1 + \theta_2)\big],
\end{aligned}$$
by the compound angle formulae for $\cos(A + B)$ and $\sin(A + B)$. $\blacksquare$

This proof is short, but notice what it says: the compound angle formulae, which you learned as facts about triangles, are **the same statement** as "arguments add when you multiply". The real part of the product is $\cos(A + B)$ and the imaginary part is $\sin(A + B)$. Complex multiplication remembers the compound angle formulae for you.

**Proof of the quotient rule.** First the reciprocal. Since $(\cos\theta + i\sin\theta)(\cos\theta - i\sin\theta) = \cos^2\theta + \sin^2\theta = 1$,
$$\frac{1}{\cos\theta + i\sin\theta} = \cos\theta - i\sin\theta = \cos(-\theta) + i\sin(-\theta).$$
So $\frac{1}{z_2} = \frac{1}{r_2}\big(\cos(-\theta_2) + i\sin(-\theta_2)\big)$: the reciprocal has modulus $\frac{1}{r_2}$ and argument $-\theta_2$. Now $\frac{z_1}{z_2} = z_1 \times \frac{1}{z_2}$, and the product rule gives modulus $\frac{r_1}{r_2}$ and argument $\theta_1 + (-\theta_2) = \theta_1 - \theta_2$. $\blacksquare$

::: viz steps | Step through the proof that arguments add. Before each Next, predict the line that follows; the third step is the whole point.
Start with two numbers in modulus-argument form: $z_1 = r_1(\cos A + i\sin A)$ and $z_2 = r_2(\cos B + i\sin B)$. We want the modulus and argument of $z_1z_2$.
--- step
Multiply the brackets as you would any two binomials: $(\cos A + i\sin A)(\cos B + i\sin B) = \cos A\cos B + i\cos A\sin B + i\sin A\cos B + i^2\sin A\sin B$.
--- step
Use $i^2 = -1$ and collect real and imaginary parts: real part $\cos A\cos B - \sin A\sin B$, imaginary part $\sin A\cos B + \cos A\sin B$.
--- step
Recognise the compound angle formulae: the real part is $\cos(A + B)$ and the imaginary part is $\sin(A + B)$. So $(\cos A + i\sin A)(\cos B + i\sin B) = \cos(A + B) + i\sin(A + B)$.
--- step
Put back the moduli: $z_1z_2 = r_1r_2\big(\cos(A + B) + i\sin(A + B)\big)$. Since $r_1r_2 > 0$ this is already in modulus-argument form: $|z_1z_2| = r_1r_2$ and $A + B$ is an argument of $z_1z_2$ (subtract $2\pi$ if it is not principal).
:::

**Arguments add, but the principal argument may need adjusting.** The statements $|z_1z_2| = |z_1||z_2|$ and $\left|\frac{z_1}{z_2}\right| = \frac{|z_1|}{|z_2|}$ are exact. The argument statements are true only **up to a multiple of $2\pi$**:
$$\arg(z_1z_2) = \arg z_1 + \arg z_2 + 2k\pi, \qquad \arg\frac{z_1}{z_2} = \arg z_1 - \arg z_2 + 2k\pi,$$
where $k \in \{-1, 0, 1\}$ is chosen to bring the answer into $(-\pi, \pi]$. For example, if $\arg z_1 = \frac{5\pi}{6}$ and $\arg z_2 = \frac{\pi}{4}$, the sum is $\frac{13\pi}{12}$, which is more than $\pi$; the principal argument of the product is $\frac{13\pi}{12} - 2\pi = -\frac{11\pi}{12}$. The product is in the third quadrant, which a quick sketch confirms: rotating a second-quadrant point a further $\frac{\pi}{4}$ anticlockwise pushes it past the negative real axis.

**Worked numerically.** Take $z = 2\left(\cos\frac{5\pi}{6} + i\sin\frac{5\pi}{6}\right) = -\sqrt3 + i$ and $w = 3\left(\cos\frac{\pi}{4} + i\sin\frac{\pi}{4}\right) = \frac{3\sqrt2}{2} + \frac{3\sqrt2}{2}i$.
- **Product by the rule:** $zw = 6\left(\cos\left(-\frac{11\pi}{12}\right) + i\sin\left(-\frac{11\pi}{12}\right)\right) \approx -5.796 - 1.553i$.
- **Product by brute force:** $(-\sqrt3 + i)\left(\frac{3\sqrt2}{2} + \frac{3\sqrt2}{2}i\right) = \frac{3\sqrt2}{2}(-\sqrt3 + i)(1 + i) = \frac{3\sqrt2}{2}\big((-\sqrt3 - 1) + (1 - \sqrt3)i\big)$, which is $-\frac{3\sqrt6 + 3\sqrt2}{2} + \frac{3\sqrt2 - 3\sqrt6}{2}i \approx -5.796 - 1.553i$. The two agree.
- **Quotient:** $\frac{z}{w} = \frac23\left(\cos\frac{7\pi}{12} + i\sin\frac{7\pi}{12}\right) \approx -0.173 + 0.644i$; here $\frac{5\pi}{6} - \frac{\pi}{4} = \frac{7\pi}{12}$ is already principal.

**Consequences worth knowing.**
- $|z^n| = |z|^n$ and $\arg(z^n) = n\arg z$ (up to $2\pi$) for positive integers $n$, by applying the product rule repeatedly. The next lesson proves this properly as De Moivre's theorem.
- $|z^*| = |z|$ and $\arg(z^*) = -\arg z$ (for $z$ not a negative real number), since $z^* = r(\cos\theta - i\sin\theta) = r(\cos(-\theta) + i\sin(-\theta))$.
- $z$ is real if and only if $\arg z \in \{0, \pi\}$, and purely imaginary if and only if $\arg z = \pm\frac{\pi}{2}$. Combined with the product rule, this turns questions such as "for which $k$ is $z^k$ real?" into simple equations in the argument.

**A "hence" pattern: exact trigonometric values.** Because a product carries $\cos(A + B)$ in its real part, you can find exact values such as $\cos\frac{\pi}{12}$ by multiplying two numbers with known arguments in **both** forms and comparing. Worked Example 4 does this.

**Pause and predict.** If $|z| = 3$, $\arg z = \frac{2\pi}{3}$, $|w| = 2$ and $\arg w = \frac{\pi}{2}$, what are $|zw|$, $\arg(zw)$ and $\arg\frac{w}{z}$? (Answer: $|zw| = 6$; $\frac{2\pi}{3} + \frac{\pi}{2} = \frac{7\pi}{6}$, which adjusts to $-\frac{5\pi}{6}$; $\arg\frac{w}{z} = \frac{\pi}{2} - \frac{2\pi}{3} = -\frac{\pi}{6}$, already principal.)

# The geometry of multiplication
**Multiplying by a fixed number is a transformation.** Fix $w = r(\cos\alpha + i\sin\alpha)$ and consider the map $z \mapsto wz$ on the whole Argand diagram. By the product rule, every point $z$ has its modulus multiplied by $r$ and its argument increased by $\alpha$. So:

**Multiplication by $w$ is an enlargement, centre the origin, scale factor $|w|$, combined with a rotation about the origin through $\arg w$ anticlockwise.** (A combination of an enlargement and a rotation with the same centre is called a **spiral similarity**.)

Special cases you already know:
- $w = i$: modulus 1, argument $\frac{\pi}{2}$: a quarter-turn anticlockwise. Hence $i^2 = -1$: two quarter-turns are a half-turn, and a half-turn sends $1$ to $-1$. This is the cleanest answer to "why is $i^2 = -1$?" that exists.
- $w = -1$: a half-turn.
- $w = k > 0$ real: a pure enlargement.
- $w = \cos\alpha + i\sin\alpha$ (modulus 1): a pure rotation through $\alpha$.

**The matrix of multiplication.** Write $w = a + bi$ and $z = x + iy$. Then $wz = (ax - by) + i(bx + ay)$, which in vector form is
$$\begin{pmatrix} ax - by \\ bx + ay \end{pmatrix} = \begin{pmatrix} a & -b \\ b & a \end{pmatrix}\begin{pmatrix} x \\ y \end{pmatrix}.$$
With $a = r\cos\alpha$ and $b = r\sin\alpha$ this matrix is
$$r\begin{pmatrix} \cos\alpha & -\sin\alpha \\ \sin\alpha & \cos\alpha \end{pmatrix},$$
which is $r$ times the rotation matrix you meet in the Matrices unit. Its determinant is $a^2 + b^2 = |w|^2$: areas are multiplied by $|w|^2$, as an enlargement with scale factor $|w|$ should do. This is a second, independent proof that multiplication rotates and enlarges, and it is the link between the complex numbers and matrices units.

::: viz matrix a=1 b=-1 c=1 d=1 | The sliders set the four entries of the matrix $\begin{pmatrix} a & b \\ c & d \end{pmatrix}$. They start at $\begin{pmatrix} 1 & -1 \\ 1 & 1 \end{pmatrix}$, the matrix of $z \mapsto (1 + i)z$. Notice that the unit square stays a square: it is rotated by $\frac{\pi}{4}$ and enlarged by $\sqrt2$, the determinant is $2 = |1 + i|^2$, and there are no real eigenvalues, because no direction is left unturned. Now set $a = 0$, $b = -1$, $c = 1$, $d = 0$: multiplication by $i$, a pure quarter-turn with determinant 1. Finally break the pattern "top-left equals bottom-right, top-right is minus bottom-left", for instance with $d = 2$: the square becomes a parallelogram, which no complex multiplication can produce, because multiplying by a complex number never distorts shape.
:::

**Rotating about a point other than the origin.** To rotate the point $z$ through angle $\alpha$ about the point $c$:
1. translate so that $c$ moves to the origin: $z - c$;
2. rotate: $(z - c)(\cos\alpha + i\sin\alpha)$;
3. translate back: $c + (z - c)(\cos\alpha + i\sin\alpha)$.

The same three steps with an enlargement factor $r$ give the spiral similarity about $c$: $z \mapsto c + re^{i\alpha}(z - c)$ in the notation of the next section.

**Two key geometric consequences.**
- **Perpendicular and equal.** If $\overrightarrow{AB}$ is represented by $u$, then $iu$ is a vector of the same length at right angles to it, turned anticlockwise. So if $A$ and $B$ are adjacent vertices of a square $ABCD$ labelled anticlockwise, then $D = A + i(B - A)$ and $C = B + i(B - A)$.
- **Equilateral triangles.** If $A$ and $B$ are two vertices of an equilateral triangle, the third is $C = A + (B - A)\left(\cos\frac{\pi}{3} \pm i\sin\frac{\pi}{3}\right)$: rotate $B$ about $A$ through $\pm\frac{\pi}{3}$. The two signs give the two possible triangles, one on each side of $AB$.

**The argument of a quotient is an angle between lines.** If $A$, $B$ and $C$ are represented by $a$, $b$ and $c$, then $\arg\frac{c - a}{b - a} = \arg(c - a) - \arg(b - a)$ is the angle from $\overrightarrow{AB}$ to $\overrightarrow{AC}$, measured anticlockwise. So $\frac{c - a}{b - a}$ is purely imaginary exactly when $AB \perp AC$, and real exactly when $A$, $B$ and $C$ are collinear. This is the algebra behind the arc loci of the previous lesson.

**Pause and predict.** Where does the point $3 + i$ go when rotated through $\frac{\pi}{2}$ anticlockwise about $1 + i$? (Answer: $z - c = 2$, multiplied by $i$ gives $2i$, and adding $c$ back gives $1 + 3i$. Check with a sketch: $3 + i$ is 2 units to the right of the centre, and after a quarter-turn it is 2 units above it.)

# Euler's formula and exponential form
**The observation.** Write $E(\theta) = \cos\theta + i\sin\theta$. The product rule says
$$E(\theta)E(\phi) = E(\theta + \phi), \qquad \frac{E(\theta)}{E(\phi)} = E(\theta - \phi), \qquad E(0) = 1.$$
These are exactly the laws obeyed by exponentials: $a^\theta a^\phi = a^{\theta + \phi}$, $\frac{a^\theta}{a^\phi} = a^{\theta - \phi}$ and $a^0 = 1$. So $E(\theta)$ behaves like "something to the power $\theta$". The question is: which something?

**First justification: calculus.** Treat $i$ as a constant and differentiate $E(\theta)$ with respect to $\theta$:
$$E'(\theta) = -\sin\theta + i\cos\theta = i(\cos\theta + i\sin\theta) = iE(\theta),$$
since $i \times i\sin\theta = -\sin\theta$. So $E$ satisfies $E' = iE$ with $E(0) = 1$. For a real constant $k$, the function with $f' = kf$ and $f(0) = 1$ is $f(\theta) = e^{k\theta}$. With $k = i$, this suggests $E(\theta) = e^{i\theta}$. To see that no other function fits, consider
$$g(\theta) = e^{-i\theta}E(\theta), \qquad g'(\theta) = -ie^{-i\theta}E(\theta) + e^{-i\theta}\,iE(\theta) = 0,$$
so $g$ is constant, and $g(0) = 1$; hence $E(\theta) = e^{i\theta}$. (This argument assumes that $e^{i\theta}$ is a function obeying $\frac{d}{d\theta}e^{i\theta} = ie^{i\theta}$ and the usual product rule; making that rigorous needs complex analysis, but the consistency is complete.)

**Second justification: power series.** The Maclaurin series
$$e^x = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \frac{x^4}{4!} + \cdots$$
converges for every real $x$, and it makes sense for complex $x$ too, since it only uses adding and multiplying. Put $x = i\theta$ and use $i^2 = -1$, $i^3 = -i$, $i^4 = 1$, and so on:
$$e^{i\theta} = 1 + i\theta - \frac{\theta^2}{2!} - i\frac{\theta^3}{3!} + \frac{\theta^4}{4!} + i\frac{\theta^5}{5!} - \cdots.$$
Collect the real terms and the imaginary terms:
$$e^{i\theta} = \left(1 - \frac{\theta^2}{2!} + \frac{\theta^4}{4!} - \cdots\right) + i\left(\theta - \frac{\theta^3}{3!} + \frac{\theta^5}{5!} - \cdots\right) = \cos\theta + i\sin\theta,$$
because the brackets are precisely the Maclaurin series of $\cos\theta$ and $\sin\theta$. (Rearranging the terms of an infinite series is allowed here because the series converges absolutely; that is a university result.) $\blacksquare$

Two very different routes, one through differential equations and one through series, give the same answer. That is strong evidence that the definition is not an arbitrary convention but the only sensible one.

**Definition (Euler's formula).** For real $\theta$,
$$e^{i\theta} = \cos\theta + i\sin\theta.$$
At A level this is taken as the **definition** of $e^{i\theta}$, justified by the arguments above.

**Exponential form.** Every non-zero complex number can now be written
$$z = re^{i\theta}, \qquad r = |z| > 0, \quad \theta = \arg z.$$
This is the same information as modulus-argument form, with less writing. For example $-2\sqrt3 + 2i = 4e^{\frac{5\pi}{6}i}$, $-5i = 5e^{-\frac{\pi}{2}i}$, $-1 = e^{i\pi}$ and $1 + i = \sqrt2 e^{\frac{\pi}{4}i}$. Write $e^{\frac{5\pi i}{6}}$ or $e^{\frac{5\pi}{6}i}$; both are standard.

**Values to know by heart.** Read off $e^{i\theta}$ from the unit circle:
$$e^{0} = 1, \quad e^{\frac{\pi}{2}i} = i, \quad e^{\pi i} = -1, \quad e^{-\frac{\pi}{2}i} = -i, \quad e^{2\pi i} = 1, \quad e^{2k\pi i} = 1 \text{ for every integer } k.$$
The equation $e^{i\pi} + 1 = 0$ is called **Euler's identity**. Notice also that $|e^{i\theta}| = \sqrt{\cos^2\theta + \sin^2\theta} = 1$ for every real $\theta$: as $\theta$ increases, $e^{i\theta}$ runs anticlockwise round the unit circle, once every $2\pi$. It is periodic, $e^{i(\theta + 2\pi)} = e^{i\theta}$, which is the exponential version of "arguments are only defined up to $2\pi$".

::: viz svg | Euler's formula on the unit circle. The point $e^{i\theta}$ has real part $\cos\theta$ and imaginary part $\sin\theta$ and is always at distance 1 from the origin. Notice the four landmarks: $e^{0} = 1$, $e^{i\pi/2} = i$, $e^{i\pi} = -1$ and $e^{-i\pi/2} = -i$, and that going a further $2\pi$ round brings you back to the same point.
<svg viewBox="0 0 300 260" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="13">
<g stroke="currentColor" stroke-width="1.5">
<line x1="20" y1="130" x2="285" y2="130"/><line x1="150" y1="250" x2="150" y2="10"/>
</g>
<circle cx="150" cy="130" r="100" fill="none" stroke="currentColor" stroke-width="2"/>
<line x1="150" y1="130" x2="221" y2="59" stroke="currentColor" stroke-width="2.5"/>
<line x1="221" y1="59" x2="221" y2="130" stroke="currentColor" stroke-dasharray="5 4"/>
<path d="M 180 130 A 30 30 0 0 0 171 109" fill="none" stroke="currentColor" stroke-width="1.5"/>
<g fill="currentColor">
<circle cx="221" cy="59" r="5"/><circle cx="250" cy="130" r="4"/><circle cx="150" cy="30" r="4"/><circle cx="50" cy="130" r="4"/><circle cx="150" cy="230" r="4"/>
<text x="226" y="52">e^(iθ)</text>
<text x="186" y="120">θ</text>
<text x="226" y="100">sin θ</text>
<text x="168" y="148">cos θ</text>
<text x="254" y="148">1</text>
<text x="156" y="26">i</text>
<text x="26" y="148">−1</text>
<text x="156" y="246">−i</text>
<text x="270" y="122">Re</text><text x="156" y="16">Im</text>
</g>
</svg>
:::

**What $e^{x + iy}$ means.** For a general complex exponent, the laws of indices give $e^{x + iy} = e^x e^{iy} = e^x(\cos y + i\sin y)$: the real part of the exponent sets the modulus, $e^x$, and the imaginary part sets the argument, $y$. For example $e^{2 + \frac{\pi}{3}i} = e^2\left(\frac12 + \frac{\sqrt3}{2}i\right)$, with real part $\frac{e^2}{2} \approx 3.69$. You will not usually be asked about these at A level, but they make the meaning of exponential form clear: $re^{i\theta} = e^{\ln r + i\theta}$.

**Pause and predict.** What are $e^{\frac{3\pi}{2}i}$ and $e^{-\frac{2\pi}{3}i}$ in Cartesian form? (Answer: $\cos\frac{3\pi}{2} + i\sin\frac{3\pi}{2} = -i$, which is the same point as $e^{-\frac{\pi}{2}i}$; and $\cos\left(-\frac{2\pi}{3}\right) + i\sin\left(-\frac{2\pi}{3}\right) = -\frac12 - \frac{\sqrt3}{2}i$.)

# Working in exponential form
Exponential form turns every rule of this lesson into a law of indices you already know. With $z = re^{i\theta}$ and $w = se^{i\phi}$:

| Operation | Exponential form | Meaning |
|---|---|---|
| Product | $zw = rs\,e^{i(\theta + \phi)}$ | moduli multiply, arguments add |
| Quotient | $\frac{z}{w} = \frac{r}{s}e^{i(\theta - \phi)}$ | moduli divide, arguments subtract |
| Reciprocal | $\frac{1}{z} = \frac{1}{r}e^{-i\theta}$ | invert the modulus, negate the argument |
| Conjugate | $z^* = re^{-i\theta}$ | reflect in the real axis |
| Power | $z^n = r^ne^{in\theta}$ | proved in the next lesson |
| Modulus squared | $zz^* = re^{i\theta} \cdot re^{-i\theta} = r^2$ | agrees with $zz^* = \lvert z\rvert^2$ |

The conjugate rule deserves a line of proof: $re^{-i\theta} = r(\cos(-\theta) + i\sin(-\theta)) = r(\cos\theta - i\sin\theta)$, which is $z^*$. Notice that $z^*$ and $\frac{1}{z}$ have the same argument; they differ only in modulus, and coincide exactly when $|z| = 1$.

**Cosine and sine as exponentials.** Add and subtract the formulae for $e^{i\theta}$ and $e^{-i\theta} = \cos\theta - i\sin\theta$:
$$e^{i\theta} + e^{-i\theta} = 2\cos\theta, \qquad e^{i\theta} - e^{-i\theta} = 2i\sin\theta,$$
so
$$\cos\theta = \frac{e^{i\theta} + e^{-i\theta}}{2}, \qquad \sin\theta = \frac{e^{i\theta} - e^{-i\theta}}{2i}.$$
Compare these with $\cosh x = \frac{e^x + e^{-x}}{2}$ and $\sinh x = \frac{e^x - e^{-x}}{2}$ from the hyperbolic functions unit: the circular functions are the hyperbolic functions "with an $i$ in". These two formulae are the engine of the trigonometric identities lesson later in this unit, where they turn powers such as $\cos^5\theta$ into sums of multiple angles.

**The half-angle factorisation.** A trick used constantly in harder questions: to simplify $1 + e^{i\theta}$ or $e^{i\theta} - 1$, take out $e^{i\theta/2}$, the "average" of the two exponents $0$ and $\theta$:
$$1 + e^{i\theta} = e^{i\theta/2}\left(e^{-i\theta/2} + e^{i\theta/2}\right) = 2\cos\tfrac{\theta}{2}\, e^{i\theta/2},$$
$$e^{i\theta} - 1 = e^{i\theta/2}\left(e^{i\theta/2} - e^{-i\theta/2}\right) = 2i\sin\tfrac{\theta}{2}\, e^{i\theta/2}.$$
So for $-\pi < \theta < \pi$, where $\cos\frac{\theta}{2} > 0$, the number $1 + e^{i\theta}$ has modulus $2\cos\frac{\theta}{2}$ and argument $\frac{\theta}{2}$. Geometrically, $1 + e^{i\theta}$ is the diagonal of a rhombus with sides $1$ and $e^{i\theta}$, and a rhombus's diagonal bisects its angle: the picture and the algebra say the same thing. The chord from $1$ to $e^{i\theta}$ has length $|e^{i\theta} - 1| = 2\left|\sin\frac{\theta}{2}\right|$, the formula for a chord of a unit circle subtending angle $\theta$ at the centre.

::: viz plot x=-6.3:6.3 y=-0.5:2.5 | Two ways of computing the length of the chord from $1$ to $e^{ix}$ on the unit circle. The first curve is $\lvert e^{ix} - 1\rvert = \sqrt{(\cos x - 1)^2 + \sin^2 x}$ from Cartesian form; the second is $2\lvert\sin\frac{x}{2}\rvert$ from the half-angle factorisation, shifted up by $s$. Set $s = 0$ and notice that the curves coincide exactly. Read off the chord at $x = \frac{2\pi}{3} \approx 2.09$: it is $\sqrt3 \approx 1.73$, the side of the equilateral triangle inscribed in the unit circle. The longest chord, 2, is the diameter at $x = \pm\pi$.
y = sqrt((cos(x) - 1)^2 + sin(x)^2)
y = 2*abs(sin(x/2)) + s
param s = 0.4 [0, 1]
:::

**Rotations in exponential form.** Rotation about the origin through $\alpha$ is $z \mapsto e^{i\alpha}z$, and about $c$ it is $z \mapsto c + e^{i\alpha}(z - c)$. An equilateral triangle on $AB$ has third vertex $a + e^{\pm i\pi/3}(b - a)$. A regular hexagon centred at the origin with a vertex at $z_0$ has vertices $z_0, z_0e^{i\pi/3}, z_0e^{2i\pi/3}, \ldots$: each vertex is the previous one turned through $\frac{\pi}{3}$. This is the idea behind the roots of unity lesson.

**Choosing the form.** Use Cartesian form for adding and subtracting, and for giving final answers when asked for $a + bi$. Use modulus-argument or exponential form for multiplying, dividing, powers, roots and rotations. Exponential form is quicker to write and to manipulate; modulus-argument form is often what a question asks for explicitly. Read the instruction: "in the form $r(\cos\theta + i\sin\theta)$" and "in the form $re^{i\theta}$" are different requests for the same information.

**Pause and predict.** If $z = 2e^{\frac{\pi}{5}i}$, write $\frac{z^*}{z^2}$ in exponential form. (Answer: $z^* = 2e^{-\frac{\pi}{5}i}$ and $z^2 = 4e^{\frac{2\pi}{5}i}$, so $\frac{z^*}{z^2} = \frac12 e^{-\frac{3\pi}{5}i}$; the argument $-\frac{3\pi}{5}$ is already principal.)

# How this topic is examined
**Type 1: convert between forms.** "Express $z$ in the form $r(\cos\theta + i\sin\theta)$" or "$re^{i\theta}$, where $r > 0$ and $-\pi < \theta \leq \pi$". Method: modulus by Pythagoras; sketch for the quadrant; acute angle; adjust. Give exact values where possible. Then check by converting back.

**Type 2: rewrite an impostor.** A negative modulus, a minus inside, or sine and cosine swapped. Method: use $\cos(-\alpha) = \cos\alpha$, $\sin(-\alpha) = -\sin\alpha$, $\sin\alpha = \cos\left(\frac{\pi}{2} - \alpha\right)$, or absorb $-1 = e^{\pm i\pi}$; then reduce to the principal range. Confirm the quadrant from the signs of the real and imaginary parts.

**Type 3: multiply or divide.** Method: multiply or divide the moduli, add or subtract the arguments, adjust by $2\pi$. State the final modulus and argument separately if asked "find $|zw|$ and $\arg(zw)$".

**Type 4: "hence find the exact value of $\cos\frac{\pi}{12}$" (or similar).** Method: compute the same product or quotient in Cartesian form (by expanding) and in modulus-argument form (by the rules), then equate real parts or imaginary parts. Rationalise the denominator at the end.

**Type 5: geometry by rotation.** Squares, equilateral triangles, rotations about a point. Method: write the vector between two known vertices as a complex number, multiply by $i$ or by $e^{\pm i\pi/3}$ (or $e^{i\alpha}$), and add it to the right vertex. Sketch to decide the sign (anticlockwise or clockwise).

**Type 6: prove an identity with exponentials.** For instance "show that $1 + e^{i\theta} = 2\cos\frac{\theta}{2}e^{i\theta/2}$" or "show that $\cos\theta = \frac12(e^{i\theta} + e^{-i\theta})$". Method: start from one side, take out a common factor or substitute Euler's formula, and finish with a clear concluding line.

**Marks advice.** A correct argument in the wrong range (such as $\frac{7\pi}{6}$ instead of $-\frac{5\pi}{6}$) usually loses the final accuracy mark when the range is specified. Degrees usually lose that mark too: give arguments in radians. In "show that" questions every step must be visible; in "hence" questions you must use the previous part, not a calculator's exact-value feature.

# Worked examples
::: example d1 | Converting both ways
(a) Express $z = -2\sqrt3 + 2i$ in the form $r(\cos\theta + i\sin\theta)$, where $r > 0$ and $-\pi < \theta \leq \pi$.
(b) Express $w = 5 - 12i$ in the form $re^{i\theta}$, giving $\theta$ to 3 significant figures.
(c) Write $6e^{-\frac{3\pi}{4}i}$ in the form $a + bi$, giving $a$ and $b$ exactly.
--- solution
**(a)** $r = |z| = \sqrt{(-2\sqrt3)^2 + 2^2} = \sqrt{12 + 4} = 4$.

The point is in the second quadrant (real part negative, imaginary part positive). The acute angle with the real axis is $\alpha = \tan^{-1}\frac{2}{2\sqrt3} = \tan^{-1}\frac{1}{\sqrt3} = \frac{\pi}{6}$, so $\theta = \pi - \frac{\pi}{6} = \frac{5\pi}{6}$.
$$z = 4\left(\cos\tfrac{5\pi}{6} + i\sin\tfrac{5\pi}{6}\right).$$

**(b)** $r = \sqrt{25 + 144} = 13$. Fourth quadrant; $\alpha = \tan^{-1}\frac{12}{5} = 1.1760\ldots$, so $\theta = -1.18$ (3 s.f.).
$$w = 13e^{-1.18i}.$$

**(c)** $6e^{-\frac{3\pi}{4}i} = 6\left(\cos\left(-\tfrac{3\pi}{4}\right) + i\sin\left(-\tfrac{3\pi}{4}\right)\right) = 6\left(-\tfrac{\sqrt2}{2} - \tfrac{\sqrt2}{2}i\right) = -3\sqrt2 - 3\sqrt2\, i.$

**Check:** (a) $4\cos\frac{5\pi}{6} = -2\sqrt3$ and $4\sin\frac{5\pi}{6} = 2$. (c) $|-3\sqrt2 - 3\sqrt2 i| = \sqrt{18 + 18} = 6$ and the point is in the third quadrant, consistent with $-\frac{3\pi}{4}$.
:::

::: example d2 | Products, quotients and the 2π adjustment
$z = 2\left(\cos\frac{5\pi}{6} + i\sin\frac{5\pi}{6}\right)$ and $w = 3\left(\cos\frac{\pi}{4} + i\sin\frac{\pi}{4}\right)$.
(a) Find $zw$ in the form $r(\cos\theta + i\sin\theta)$ with $r > 0$ and $-\pi < \theta \leq \pi$.
(b) Find $\frac{z}{w}$ in the same form.
(c) Hence write $zw$ in the form $a + bi$ with $a$ and $b$ exact.
--- solution
**(a)** Multiply moduli and add arguments: $|zw| = 2 \times 3 = 6$ and $\frac{5\pi}{6} + \frac{\pi}{4} = \frac{10\pi + 3\pi}{12} = \frac{13\pi}{12}$.

$\frac{13\pi}{12} > \pi$, so subtract $2\pi$: $\frac{13\pi}{12} - \frac{24\pi}{12} = -\frac{11\pi}{12}$.
$$zw = 6\left(\cos\left(-\tfrac{11\pi}{12}\right) + i\sin\left(-\tfrac{11\pi}{12}\right)\right).$$

**(b)** Divide moduli and subtract arguments: $\frac{2}{3}$ and $\frac{5\pi}{6} - \frac{\pi}{4} = \frac{7\pi}{12}$, which is in range.
$$\frac{z}{w} = \frac23\left(\cos\tfrac{7\pi}{12} + i\sin\tfrac{7\pi}{12}\right).$$

**(c)** $\cos\frac{11\pi}{12} = \cos\left(\pi - \frac{\pi}{12}\right) = -\cos\frac{\pi}{12} = -\frac{\sqrt6 + \sqrt2}{4}$, and $\sin\frac{11\pi}{12} = \sin\frac{\pi}{12} = \frac{\sqrt6 - \sqrt2}{4}$. So
$$zw = 6\left(-\tfrac{\sqrt6 + \sqrt2}{4} - \tfrac{\sqrt6 - \sqrt2}{4}i\right) = -\tfrac32(\sqrt6 + \sqrt2) - \tfrac32(\sqrt6 - \sqrt2)i.$$

**Check** by Cartesian multiplication: $z = -\sqrt3 + i$, $w = \frac{3\sqrt2}{2}(1 + i)$, and $(-\sqrt3 + i)(1 + i) = (-\sqrt3 - 1) + (1 - \sqrt3)i$. Multiplying by $\frac{3\sqrt2}{2}$ gives real part $-\frac{3\sqrt6 + 3\sqrt2}{2}$ and imaginary part $\frac{3\sqrt2 - 3\sqrt6}{2}$, as above. Numerically $zw \approx -5.796 - 1.553i$.
:::

::: example d2 | Unmasking impostors
Write each number in the form $r(\cos\theta + i\sin\theta)$ with $r > 0$ and $-\pi < \theta \leq \pi$.
(a) $3\left(\cos\frac{\pi}{5} - i\sin\frac{\pi}{5}\right)$
(b) $-2\left(\cos\frac{\pi}{7} + i\sin\frac{\pi}{7}\right)$
(c) $\sin\frac{\pi}{5} + i\cos\frac{\pi}{5}$
--- solution
**(a)** Since $\cos\left(-\frac{\pi}{5}\right) = \cos\frac{\pi}{5}$ and $\sin\left(-\frac{\pi}{5}\right) = -\sin\frac{\pi}{5}$,
$$3\left(\cos\tfrac{\pi}{5} - i\sin\tfrac{\pi}{5}\right) = 3\left(\cos\left(-\tfrac{\pi}{5}\right) + i\sin\left(-\tfrac{\pi}{5}\right)\right).$$

**(b)** The factor $-2$ is not a modulus. Write $-1 = \cos(-\pi) + i\sin(-\pi)$, so by the product rule
$$-2\left(\cos\tfrac{\pi}{7} + i\sin\tfrac{\pi}{7}\right) = 2\left(\cos\left(\tfrac{\pi}{7} - \pi\right) + i\sin\left(\tfrac{\pi}{7} - \pi\right)\right) = 2\left(\cos\left(-\tfrac{6\pi}{7}\right) + i\sin\left(-\tfrac{6\pi}{7}\right)\right).$$
Check the quadrant: the real part $-2\cos\frac{\pi}{7}$ and the imaginary part $-2\sin\frac{\pi}{7}$ are both negative, so the point is in the third quadrant, and $-\frac{6\pi}{7}$ is between $-\pi$ and $-\frac{\pi}{2}$. Correct.

**(c)** Use $\sin\alpha = \cos\left(\frac{\pi}{2} - \alpha\right)$ and $\cos\alpha = \sin\left(\frac{\pi}{2} - \alpha\right)$ with $\alpha = \frac{\pi}{5}$: $\frac{\pi}{2} - \frac{\pi}{5} = \frac{3\pi}{10}$, so
$$\sin\tfrac{\pi}{5} + i\cos\tfrac{\pi}{5} = 1\left(\cos\tfrac{3\pi}{10} + i\sin\tfrac{3\pi}{10}\right).$$
Check: both parts are positive, so first quadrant, and the modulus is $\sqrt{\sin^2 + \cos^2} = 1$.
:::

::: example d2 | An exact value from a product
$z = 1 + i$ and $w = \sqrt3 - i$.
(a) Write $z$ and $w$ in exponential form.
(b) Hence find $zw$ in exponential form.
(c) By also finding $zw$ in Cartesian form, show that $\cos\frac{\pi}{12} = \frac{\sqrt6 + \sqrt2}{4}$.
--- solution
**(a)** $|z| = \sqrt2$ and $\arg z = \frac{\pi}{4}$, so $z = \sqrt2 e^{\frac{\pi}{4}i}$. $|w| = \sqrt{3 + 1} = 2$; $w$ is in the fourth quadrant with $\alpha = \tan^{-1}\frac{1}{\sqrt3} = \frac{\pi}{6}$, so $w = 2e^{-\frac{\pi}{6}i}$.

**(b)** $zw = 2\sqrt2\, e^{\left(\frac{\pi}{4} - \frac{\pi}{6}\right)i} = 2\sqrt2\, e^{\frac{\pi}{12}i}$.

**(c)** Expanding: $(1 + i)(\sqrt3 - i) = \sqrt3 - i + \sqrt3 i - i^2 = (\sqrt3 + 1) + (\sqrt3 - 1)i$.

So $2\sqrt2\left(\cos\frac{\pi}{12} + i\sin\frac{\pi}{12}\right) = (\sqrt3 + 1) + (\sqrt3 - 1)i$. Equating real parts:
$$\cos\tfrac{\pi}{12} = \frac{\sqrt3 + 1}{2\sqrt2} = \frac{(\sqrt3 + 1)\sqrt2}{4} = \frac{\sqrt6 + \sqrt2}{4}. \qquad\blacksquare$$
**Bonus:** equating imaginary parts gives $\sin\frac{\pi}{12} = \frac{\sqrt6 - \sqrt2}{4}$ at no extra cost. Numerically $\cos\frac{\pi}{12} \approx 0.9659$, and $\frac{2.449 + 1.414}{4} \approx 0.9659$.
:::

::: example d3 | Equilateral triangles by rotation
The points $A$ and $B$ represent $1 + 2i$ and $4 + 3i$. Find, in the form $a + bi$ with exact $a$ and $b$, the two possible complex numbers $c$ such that triangle $ABC$ is equilateral.
--- solution
$C$ is obtained by rotating $B$ about $A$ through $\frac{\pi}{3}$ in either direction:
$$c = a + e^{\pm\frac{\pi}{3}i}(b - a), \qquad b - a = 3 + i, \qquad e^{\pm\frac{\pi}{3}i} = \tfrac12 \pm \tfrac{\sqrt3}{2}i.$$

**Anticlockwise** ($+$): $\left(\frac12 + \frac{\sqrt3}{2}i\right)(3 + i) = \frac32 + \frac12 i + \frac{3\sqrt3}{2}i - \frac{\sqrt3}{2} = \frac{3 - \sqrt3}{2} + \frac{1 + 3\sqrt3}{2}i$. Adding $a = 1 + 2i$:
$$c_1 = \frac{5 - \sqrt3}{2} + \frac{5 + 3\sqrt3}{2}i \approx 1.634 + 5.098i.$$

**Clockwise** ($-$): $\left(\frac12 - \frac{\sqrt3}{2}i\right)(3 + i) = \frac{3 + \sqrt3}{2} + \frac{1 - 3\sqrt3}{2}i$. Adding $a$:
$$c_2 = \frac{5 + \sqrt3}{2} + \frac{5 - 3\sqrt3}{2}i \approx 3.366 - 0.098i.$$

**Check:** $|b - a| = \sqrt{10}$; and $|c_1 - a|$, $|c_1 - b|$, $|c_2 - a|$ and $|c_2 - b|$ all equal $\sqrt{10}$ (for instance $c_1 - b = \frac{-3 - \sqrt3}{2} + \frac{-1 + 3\sqrt3}{2}i$ has $|c_1 - b|^2 = \frac{12 + 6\sqrt3 + 28 - 6\sqrt3}{4} = 10$). Also $c_1$ and $c_2$ are symmetric about the midpoint $\frac52 + \frac52 i$ of $AB$: their average is exactly $\frac52 + \frac52 i$, as it should be.
:::

::: stretch | The angle in a semicircle, by exponentials
Let $z = e^{i\theta}$ with $-\pi < \theta < \pi$ and $\theta \neq 0$.
(a) Show that $1 + z = 2\cos\frac{\theta}{2}\,e^{i\theta/2}$ and $z - 1 = 2i\sin\frac{\theta}{2}\,e^{i\theta/2}$.
(b) Hence show that $\frac{z - 1}{z + 1} = i\tan\frac{\theta}{2}$, and deduce the angle in a semicircle theorem: if $P$ is any point on a circle other than the ends of a diameter $AB$, then angle $APB$ is a right angle.
(c) Find, in terms of $\theta$, the modulus and principal argument of $1 + z$, and explain why your answer fails for $\theta$ outside $(-\pi, \pi)$.
--- solution
**(a)** Factor out $e^{i\theta/2}$:
$$1 + e^{i\theta} = e^{i\theta/2}\left(e^{-i\theta/2} + e^{i\theta/2}\right) = e^{i\theta/2} \cdot 2\cos\tfrac{\theta}{2},$$
using $e^{i\phi} + e^{-i\phi} = 2\cos\phi$ with $\phi = \frac{\theta}{2}$. Similarly
$$e^{i\theta} - 1 = e^{i\theta/2}\left(e^{i\theta/2} - e^{-i\theta/2}\right) = e^{i\theta/2} \cdot 2i\sin\tfrac{\theta}{2},$$
using $e^{i\phi} - e^{-i\phi} = 2i\sin\phi$.

**(b)** Divide; the factors $e^{i\theta/2}$ and $2$ cancel, and $\cos\frac{\theta}{2} \neq 0$ because $-\frac{\pi}{2} < \frac{\theta}{2} < \frac{\pi}{2}$:
$$\frac{z - 1}{z + 1} = \frac{2i\sin\frac{\theta}{2}}{2\cos\frac{\theta}{2}} = i\tan\tfrac{\theta}{2}.$$
Since $\theta \neq 0$, this is a non-zero purely imaginary number, so its argument is $\pm\frac{\pi}{2}$.

Now take the unit circle with diameter from $A = -1$ to $B = 1$, and $P = z$ on the circle. The vector $\overrightarrow{AP}$ is $z - (-1) = z + 1$ and $\overrightarrow{BP}$ is $z - 1$. The angle between them is $\arg\frac{z - 1}{z + 1} = \pm\frac{\pi}{2}$, so $AP \perp BP$ and angle $APB = \frac{\pi}{2}$. Any circle can be moved to the unit circle with diameter $[-1, 1]$ by a translation, rotation and enlargement, none of which change angles, so the theorem holds for every circle. $\blacksquare$

**(c)** For $-\pi < \theta < \pi$, $\cos\frac{\theta}{2} > 0$, so $1 + z = 2\cos\frac{\theta}{2}\,e^{i\theta/2}$ is already in exponential form with a positive modulus:
$$|1 + z| = 2\cos\tfrac{\theta}{2}, \qquad \arg(1 + z) = \tfrac{\theta}{2},$$
and $\frac{\theta}{2}$ lies in $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$, inside the principal range. If $\theta$ were, say, between $\pi$ and $3\pi$ (describing the same point $z$), then $\cos\frac{\theta}{2} < 0$ and the factor $2\cos\frac{\theta}{2}$ would be negative, an impostor modulus. You would have to write $1 + z = -2\cos\frac{\theta}{2}\,e^{i(\theta/2 - \pi)}$. The geometry is unchanged; only the bookkeeping of the argument is. For example, $\theta = 2\pi/3$ gives $|1 + z| = 2\cos\frac{\pi}{3} = 1$ and $\arg(1 + z) = \frac{\pi}{3}$: indeed $1 + e^{2\pi i/3} = \frac12 + \frac{\sqrt3}{2}i = e^{\pi i/3}$.
:::

# Common mistakes
- **Taking $\tan^{-1}\frac{y}{x}$ as the argument without a sketch.** It gives the wrong quadrant whenever the real part is negative. Sketch first, every time.
- **Accepting a negative "modulus".** $-2(\cos\alpha + i\sin\alpha)$ has modulus 2 and argument $\alpha \pm \pi$.
- **Reading $r(\cos\alpha - i\sin\alpha)$ as argument $\alpha$.** The argument is $-\alpha$.
- **Forgetting to adjust by $2\pi$.** A product with argument sum $\frac{13\pi}{12}$ has principal argument $-\frac{11\pi}{12}$.
- **Adding moduli instead of multiplying them**, or multiplying arguments instead of adding them.
- **Subtracting the arguments the wrong way round in a quotient.** $\arg\frac{z}{w} = \arg z - \arg w$.
- **Using degrees.** Arguments are in radians, and Euler's formula $e^{i\theta} = \cos\theta + i\sin\theta$ is only true with $\theta$ in radians, because the derivative of $\sin\theta$ is $\cos\theta$ only in radians.
- **Writing $e^{i\theta}$ with a modulus other than 1.** $|e^{i\theta}| = 1$ for real $\theta$; the modulus of $re^{i\theta}$ comes from $r$.
- **Confusing $z^*$ with $\frac{1}{z}$.** They have the same argument, $-\theta$, but moduli $r$ and $\frac{1}{r}$.
- **Rotating about the origin when the question says "about $c$".** Subtract $c$, rotate, add $c$ back.

# Exam technique
- Sketch every number on an Argand diagram before writing its argument; it takes five seconds and prevents the commonest error.
- When a range for the argument is given, check your final answer lies in it and state $r$ and $\theta$ clearly.
- In "show that" exact-value questions, write the product in both forms on separate lines, then write "equating real parts" (or imaginary parts) explicitly: that phrase is what the method mark looks for.
- Keep exact surds and multiples of $\pi$ until the end; give decimals to 3 significant figures only when the angle is not standard.
- In rotation questions, write the vector you are rotating ($b - a$) as a complex number first, and decide on anticlockwise or clockwise from a sketch.
- A calculator in complex mode converts between forms instantly. Use it to check, but show the method, because a bare answer to a "show that" earns nothing.
- When a question says "in the form $re^{i\theta}$", do not leave the answer as $r(\cos\theta + i\sin\theta)$, and vice versa.

# Board notes
- **Common content.** The Department for Education subject content requires every board to cover converting between Cartesian and modulus-argument form (B5), multiplying and dividing in modulus-argument form (B6), and the definition $e^{i\theta} = \cos\theta + i\sin\theta$ with the form $z = re^{i\theta}$ (B9). Radians and the compound angle formulae are assumed.
- **AQA 7367:** modulus-argument form, and multiplying and dividing in it, are in the AS content; exponential form is A-level only. AQA writes the principal argument as $-\pi < \theta \leq \pi$.
- **Pearson Edexcel 9FM0:** Core Pure covers modulus-argument form and multiplication and division in that form at AS level, and exponential form at A level, where the Pearson Core Pure Book 2 textbook teaches it in the same chapter as De Moivre's theorem. Learn Euler's formula rather than relying on finding it in the formula booklet.
- **OCR A H245:** the pure core covers modulus-argument form and multiplication and division at AS level, and exponential form at A level, in the same complex numbers section.
- **Notation.** All three boards accept $r(\cos\theta + i\sin\theta)$ and $re^{i\theta}$; avoid "cis". Some older texts use $0 \leq \theta < 2\pi$: if a question specifies that range, follow it.
- **STEP and university interviews.** Expect exponential-form manipulation with half-angle factorisations (as in the stretch problem), and geometric proofs using rotations by $e^{i\alpha}$.

# Connections
- **Argand diagrams and loci (previous lesson):** modulus and argument were defined there; here they become a way of writing the number. The arc locus $\arg\frac{z - a}{z - b} = \theta$ is the quotient rule in disguise.
- **De Moivre's theorem (next lesson):** $\left(re^{i\theta}\right)^n = r^ne^{in\theta}$, proved by induction, gives powers in one line, and with it multiple angle formulae and sums of series.
- **Roots of unity and $n$th roots:** solving $z^n = re^{i\theta}$ uses the fact that arguments are only defined up to $2\pi$, giving $n$ roots spaced $\frac{2\pi}{n}$ apart.
- **Complex numbers and trigonometric identities:** $\cos\theta = \frac{e^{i\theta} + e^{-i\theta}}{2}$ converts powers of cosines into multiple angles.
- **Matrices:** multiplication by $a + bi$ is the matrix $\begin{pmatrix} a & -b \\ b & a \end{pmatrix}$, a rotation-enlargement with determinant $a^2 + b^2$.
- **Hyperbolic functions:** $\cosh x = \frac{e^x + e^{-x}}{2}$ is $\cos$ without the $i$; in fact $\cos(ix) = \cosh x$.
- **Maclaurin series:** the series argument for Euler's formula uses the series for $e^x$, $\sin x$ and $\cos x$.
- **Computer science and engineering:** the discrete Fourier transform, signal phase, and 2D rotations in graphics all run on $e^{i\theta}$.

# Summary
- $z = r(\cos\theta + i\sin\theta) = re^{i\theta}$ with $r = |z| > 0$ and principal argument $-\pi < \theta \leq \pi$; $x = r\cos\theta$, $y = r\sin\theta$.
- Find $\theta$ from a sketch: acute angle first, then adjust for the quadrant.
- Impostors: $r(\cos\alpha - i\sin\alpha)$ has argument $-\alpha$; $-r(\cos\alpha + i\sin\alpha)$ has argument $\alpha \pm \pi$; $\sin\alpha + i\cos\alpha$ has argument $\frac{\pi}{2} - \alpha$.
- Multiply: moduli multiply, arguments add. Divide: moduli divide, arguments subtract. Adjust by $2\pi$ into the principal range. The proof is the compound angle formulae.
- Multiplication by $re^{i\alpha}$ is an enlargement by $r$ and a rotation by $\alpha$ about the origin; about $c$, use $z \mapsto c + e^{i\alpha}(z - c)$.
- Euler's formula $e^{i\theta} = \cos\theta + i\sin\theta$ is justified by $E' = iE$, $E(0) = 1$ and by power series; $e^{i\pi} = -1$, $|e^{i\theta}| = 1$.
- $z^* = re^{-i\theta}$, $\frac1z = \frac1r e^{-i\theta}$, $\cos\theta = \frac{e^{i\theta} + e^{-i\theta}}{2}$, $\sin\theta = \frac{e^{i\theta} - e^{-i\theta}}{2i}$.
- Half-angle factorisation: $1 + e^{i\theta} = 2\cos\frac{\theta}{2}e^{i\theta/2}$ and $e^{i\theta} - 1 = 2i\sin\frac{\theta}{2}e^{i\theta/2}$.

# Sources
- Department for Education, *Further mathematics: GCE AS and A level subject content* (2016), complex numbers statements B5, B6 and B9.
- AQA, A-level Further Mathematics specification 7367, compulsory content, section B (complex numbers): statements B5, B6 and B9 as listed on the AQA specification page.
- Pearson Edexcel, A-level Further Mathematics specification 9FM0: Core Pure Mathematics, complex numbers (modulus-argument form; exponential form).
- OCR, A-level Further Mathematics A specification H245, pure core: complex numbers.
- STEP Support Programme (University of Cambridge), *Complex numbers* topic notes, the sections on modulus-argument form and Euler's formula.
- AMSP Further Maths videos and MEI Further Maths videos (AQA series), complex numbers: modulus-argument form and exponential form.
- HELM (Helping Engineers Learn Mathematics), Workbook 10: Complex Numbers, sections 10.2 (polar form) and 10.3 (exponential form), Loughborough University.
- Tristan Needham, *Visual Complex Analysis*, Chapter 1, sections on Euler's formula and the geometry of multiplication, for background reading.

# Retrieval
Q: Write $z = x + iy$ in modulus-argument form, saying what $r$ and $\theta$ are.
A: $z = r(\cos\theta + i\sin\theta)$ with $r = |z| = \sqrt{x^2 + y^2} > 0$ and $\theta = \arg z$, usually principal, $-\pi < \theta \leq \pi$.
Q: What are the modulus and argument of $zw$ and of $\frac{z}{w}$?
A: $|zw| = |z||w|$ and $\arg(zw) = \arg z + \arg w$; $\left|\frac zw\right| = \frac{|z|}{|w|}$ and $\arg\frac zw = \arg z - \arg w$; arguments adjusted by $2\pi$ into the principal range.
Q: Which A-level formulae prove the product rule for arguments?
A: The compound angle formulae for $\cos(A + B)$ and $\sin(A + B)$.
Q: What are the modulus and argument of $3(\cos\frac{\pi}{5} - i\sin\frac{\pi}{5})$?
A: Modulus 3, argument $-\frac{\pi}{5}$.
Q: What are the modulus and argument of $-2(\cos\frac{\pi}{7} + i\sin\frac{\pi}{7})$?
A: Modulus 2, argument $\frac{\pi}{7} - \pi = -\frac{6\pi}{7}$.
Q: State Euler's formula.
A: $e^{i\theta} = \cos\theta + i\sin\theta$, for real $\theta$ in radians.
Q: Give two justifications of Euler's formula.
A: $E(\theta) = \cos\theta + i\sin\theta$ satisfies $E' = iE$ and $E(0) = 1$, like $e^{i\theta}$; and substituting $i\theta$ into the series for $e^x$ splits into the series for $\cos\theta$ and $i\sin\theta$.
Q: Write $\cos\theta$ and $\sin\theta$ in terms of $e^{i\theta}$.
A: $\cos\theta = \frac{e^{i\theta} + e^{-i\theta}}{2}$ and $\sin\theta = \frac{e^{i\theta} - e^{-i\theta}}{2i}$.
Q: What transformation is $z \mapsto wz$?
A: An enlargement about the origin with scale factor $|w|$ combined with a rotation about the origin through $\arg w$ (a spiral similarity).
Q: How do you rotate $z$ through $\alpha$ about the point $c$?
A: $z \mapsto c + e^{i\alpha}(z - c)$.
Q: Simplify $1 + e^{i\theta}$ for $-\pi < \theta < \pi$.
A: $2\cos\frac{\theta}{2}e^{i\theta/2}$: modulus $2\cos\frac{\theta}{2}$, argument $\frac{\theta}{2}$.
Q: What are $z^*$ and $\frac1z$ for $z = re^{i\theta}$?
A: $z^* = re^{-i\theta}$ and $\frac1z = \frac1r e^{-i\theta}$: same argument, different moduli unless $r = 1$.

# Questions
::: q mcq d1 id=mae-01 sec=1
Which operation becomes simpler when complex numbers are written in modulus-argument form rather than Cartesian form?
- [ ] Addition
- [ ] Subtraction
- [x] Multiplication
- [ ] Finding the real part
- [ ] Finding the imaginary part
--- explanation
In modulus-argument form you multiply the moduli and add the arguments, which is much easier than expanding brackets, especially for powers. Addition and subtraction are easiest in Cartesian form, where you combine real and imaginary parts directly, and the real and imaginary parts are read straight off the Cartesian form.
:::

::: q numeric d1 id=mae-02 sec=2 answer=-2.094 tol=0.005
Find the principal argument of $z = -4 - 4\sqrt3 i$, in radians to 3 decimal places.
--- explanation
The point is in the third quadrant. The acute angle is $\tan^{-1}\frac{4\sqrt3}{4} = \frac{\pi}{3}$, so $\arg z = -(\pi - \frac{\pi}{3}) = -\frac{2\pi}{3} \approx -2.094$. A calculator's $\tan^{-1}\frac{-4\sqrt3}{-4} = \frac{\pi}{3}$ points the opposite way.
:::

::: q mcq d1 id=mae-03 sec=2 kind=detail
Which is the modulus-argument form of $z = -5i$ with the principal argument?
- [ ] $5\left(\cos\frac{\pi}{2} + i\sin\frac{\pi}{2}\right)$
- [x] $5\left(\cos\left(-\frac{\pi}{2}\right) + i\sin\left(-\frac{\pi}{2}\right)\right)$
- [ ] $-5\left(\cos\frac{\pi}{2} + i\sin\frac{\pi}{2}\right)$
- [ ] $5\left(\cos\frac{3\pi}{2} + i\sin\frac{3\pi}{2}\right)$
- [ ] $5(\cos\pi + i\sin\pi)$
--- explanation
$-5i$ lies on the negative imaginary axis, so the modulus is 5 and the principal argument is $-\frac{\pi}{2}$. Option 1 is $5i$. Option 3 has a negative "modulus", so it is not modulus-argument form even though it equals $-5i$. Option 4 equals $-5i$ but $\frac{3\pi}{2}$ is outside $(-\pi, \pi]$. Option 5 is $-5$.
:::

::: q mcq d1 id=mae-04 sec=2 kind=detail
What is the principal argument of $3\left(\cos\frac{\pi}{4} - i\sin\frac{\pi}{4}\right)$?
- [ ] $\frac{\pi}{4}$
- [x] $-\frac{\pi}{4}$
- [ ] $\frac{3\pi}{4}$
- [ ] $-\frac{3\pi}{4}$
- [ ] $\frac{5\pi}{4}$
--- explanation
$\cos\frac{\pi}{4} - i\sin\frac{\pi}{4} = \cos\left(-\frac{\pi}{4}\right) + i\sin\left(-\frac{\pi}{4}\right)$, so the argument is $-\frac{\pi}{4}$: the point $\frac{3\sqrt2}{2} - \frac{3\sqrt2}{2}i$ is in the fourth quadrant. $\frac{\pi}{4}$ is the trap of reading the angle straight off; $\pm\frac{3\pi}{4}$ would need a negative real part; $\frac{5\pi}{4}$ is outside the principal range.
:::

::: q mcq d2 id=mae-05 sec=2
Which gives the modulus and principal argument of $-2\left(\cos\frac{\pi}{3} + i\sin\frac{\pi}{3}\right)$?
- [ ] modulus $-2$, argument $\frac{\pi}{3}$
- [ ] modulus 2, argument $\frac{\pi}{3}$
- [ ] modulus 2, argument $\frac{4\pi}{3}$
- [x] modulus 2, argument $-\frac{2\pi}{3}$
- [ ] modulus 2, argument $-\frac{\pi}{3}$
--- explanation
The number is $-1 - \sqrt3 i$, in the third quadrant. A modulus is never negative, so absorb $-1 = e^{-i\pi}$: the argument becomes $\frac{\pi}{3} - \pi = -\frac{2\pi}{3}$. $\frac{4\pi}{3}$ is the same direction but outside the principal range. $\frac{\pi}{3}$ and $-\frac{\pi}{3}$ point into the wrong quadrants.
:::

::: q numeric d2 id=mae-06 sec=3 answer=-2.513 tol=0.005
$|z| = 3$, $\arg z = \frac{2\pi}{5}$, $|w| = 4$ and $\arg w = \frac{4\pi}{5}$. Find the principal argument of $zw$, in radians to 3 decimal places.
--- explanation
The arguments add to $\frac{6\pi}{5}$, which is more than $\pi$, so subtract $2\pi$: $\frac{6\pi}{5} - 2\pi = -\frac{4\pi}{5} \approx -2.513$. (The modulus is $12$.)
:::

::: q mcq d2 id=mae-07 sec=3 kind=detail
Which statement about non-zero complex numbers $z$ and $w$ is always true?
- [ ] $\arg(zw) = \arg z + \arg w$ exactly, for principal arguments
- [x] $\arg(zw)$ and $\arg z + \arg w$ differ by an integer multiple of $2\pi$
- [ ] $|zw| = |z| + |w|$
- [ ] $\arg(zw) = \arg z \times \arg w$
- [ ] $\arg\frac zw = \arg w - \arg z$
--- explanation
The product rule gives $\arg z + \arg w$ as an argument of $zw$, but it may lie outside $(-\pi, \pi]$ (for example $\frac{5\pi}{6} + \frac{\pi}{4} = \frac{13\pi}{12}$), so the principal argument can differ by $2\pi$. Moduli multiply, not add; arguments add, not multiply; and the quotient subtracts $\arg w$ from $\arg z$, not the other way round.
:::

::: q numeric d1 id=mae-08 sec=3 answer=0.5 tol=0.0001
$|z| = 2$ and $|w| = 4$. Find $\left|\frac{z^3}{w^2}\right|$.
--- explanation
Moduli multiply, so $|z^3| = 2^3 = 8$ and $|w^2| = 4^2 = 16$; the quotient has modulus $\frac{8}{16} = 0.5$.
:::

::: q mcq d2 id=mae-09 sec=3
$z = 6\left(\cos\frac{\pi}{6} + i\sin\frac{\pi}{6}\right)$ and $w = 2\left(\cos\frac{2\pi}{3} + i\sin\frac{2\pi}{3}\right)$. What is $\frac{z}{w}$?
- [ ] $3i$
- [x] $-3i$
- [ ] $3$
- [ ] $12i$
- [ ] $3\left(\cos\frac{5\pi}{6} + i\sin\frac{5\pi}{6}\right)$
--- explanation
Modulus $\frac62 = 3$ and argument $\frac{\pi}{6} - \frac{2\pi}{3} = -\frac{\pi}{2}$, so $\frac zw = 3\left(\cos\left(-\frac{\pi}{2}\right) + i\sin\left(-\frac{\pi}{2}\right)\right) = -3i$. $3i$ subtracts the arguments the wrong way round; $12i$ multiplies the moduli; the last option adds the arguments, which is the product rule.
:::

::: q mcq d1 id=mae-10 sec=4
Which transformation of the Argand diagram is $z \mapsto 2iz$?
- [ ] A reflection in the imaginary axis followed by an enlargement with scale factor 2
- [x] An enlargement about $0$ with scale factor 2 combined with a rotation about $0$ through $\frac{\pi}{2}$ anticlockwise
- [ ] A rotation through $\frac{\pi}{2}$ clockwise and an enlargement with scale factor 2
- [ ] A translation by $2i$
- [ ] An enlargement with scale factor 2 only
--- explanation
$2i$ has modulus 2 and argument $\frac{\pi}{2}$, so multiplying by it enlarges by 2 and rotates by $\frac{\pi}{2}$ anticlockwise. Clockwise would be multiplication by $-2i$. A translation by $2i$ is $z \mapsto z + 2i$, an addition, not a multiplication. Complex multiplication never reflects.
:::

::: q mcq d2 id=mae-11 sec=4 kind=detail
Which matrix represents the transformation $z \mapsto (a + bi)z$ acting on $\begin{pmatrix} x \\ y \end{pmatrix}$?
- [ ] $\begin{pmatrix} a & b \\ -b & a \end{pmatrix}$
- [x] $\begin{pmatrix} a & -b \\ b & a \end{pmatrix}$
- [ ] $\begin{pmatrix} a & b \\ b & a \end{pmatrix}$
- [ ] $\begin{pmatrix} a & 0 \\ 0 & b \end{pmatrix}$
- [ ] $\begin{pmatrix} b & -a \\ a & b \end{pmatrix}$
--- explanation
$(a + bi)(x + iy) = (ax - by) + i(bx + ay)$, so the image is $\begin{pmatrix} ax - by \\ bx + ay \end{pmatrix}$, which is the second matrix times $\begin{pmatrix} x \\ y \end{pmatrix}$. The first matrix represents multiplication by $a - bi$ (rotating the other way). The third has determinant $a^2 - b^2$ and is not a rotation-enlargement. The last represents multiplication by $b + ai$.
:::

::: q numeric d2 id=mae-12 sec=4 answer=0.268 tol=0.002
The point $4 + 2i$ is rotated through $\frac{\pi}{3}$ anticlockwise about the origin. Find the real part of its image, to 3 decimal places.
--- explanation
The image is $\left(\frac12 + \frac{\sqrt3}{2}i\right)(4 + 2i) = (2 - \sqrt3) + (1 + 2\sqrt3)i$. The real part is $2 - \sqrt3 \approx 0.268$.
:::

::: q mcq d1 id=mae-13 sec=5 kind=detail
What is $e^{\frac{3\pi}{2}i}$?
- [ ] $1$
- [ ] $i$
- [ ] $-1$
- [x] $-i$
- [ ] $e^{\frac{3\pi}{2}}$
--- explanation
$e^{\frac{3\pi}{2}i} = \cos\frac{3\pi}{2} + i\sin\frac{3\pi}{2} = 0 + i(-1) = -i$: three quarter-turns from 1. It is the same point as $e^{-\frac{\pi}{2}i}$. The last option forgets that the exponent is imaginary, so the modulus is 1, not $e^{3\pi/2}$.
:::

::: q mcq d2 id=mae-14 sec=5
To justify $\cos\theta + i\sin\theta = e^{i\theta}$, a student sets $E(\theta) = \cos\theta + i\sin\theta$. Which fact about $E$ is the key step of the calculus argument?
- [ ] $E(\theta)$ is periodic with period $2\pi$
- [ ] $|E(\theta)| = 1$ for all $\theta$
- [x] $E'(\theta) = iE(\theta)$ and $E(0) = 1$
- [ ] $E(\theta)^* = E(-\theta)$
- [ ] $E\left(\frac{\pi}{2}\right) = i$
--- explanation
$E'(\theta) = -\sin\theta + i\cos\theta = iE(\theta)$, and with $E(0) = 1$ this is the defining property of $e^{i\theta}$; then $e^{-i\theta}E(\theta)$ has derivative zero, so it is the constant 1. The other statements are true but do not single out the exponential: many functions are periodic or have modulus 1.
:::

::: q numeric d2 id=mae-15 sec=5 answer=3.695 tol=0.002
Find the real part of $e^{2 + \frac{\pi}{3}i}$, to 3 decimal places.
--- explanation
$e^{2 + \frac{\pi}{3}i} = e^2 e^{\frac{\pi}{3}i} = e^2\left(\frac12 + \frac{\sqrt3}{2}i\right)$. The real part is $\frac{e^2}{2} \approx 3.695$. The real part of the exponent sets the modulus $e^2$, and the imaginary part sets the argument $\frac{\pi}{3}$.
:::

::: q mcq d1 id=mae-16 sec=6 kind=detail
For $z = re^{i\theta}$ with $r > 0$, which pair is correct?
- [x] $z^* = re^{-i\theta}$ and $\frac1z = \frac1r e^{-i\theta}$
- [ ] $z^* = \frac1r e^{-i\theta}$ and $\frac1z = re^{-i\theta}$
- [ ] $z^* = -re^{i\theta}$ and $\frac1z = \frac1r e^{i\theta}$
- [ ] $z^* = re^{-i\theta}$ and $\frac1z = -\frac1r e^{i\theta}$
- [ ] $z^* = re^{i(\pi - \theta)}$ and $\frac1z = \frac1r e^{-i\theta}$
--- explanation
Conjugating reflects in the real axis, so it keeps the modulus and negates the argument. The reciprocal inverts the modulus and negates the argument, since $re^{i\theta} \times \frac1r e^{-i\theta} = 1$. Option 2 swaps them; $-re^{i\theta} = -z$ is a half-turn, not a reflection; $re^{i(\pi - \theta)} = -z^*$, the reflection in the imaginary axis.
:::

::: q mcq d1 id=mae-17 sec=6
Which expression equals $\sin\theta$?
- [ ] $\frac{e^{i\theta} + e^{-i\theta}}{2}$
- [ ] $\frac{e^{i\theta} - e^{-i\theta}}{2}$
- [x] $\frac{e^{i\theta} - e^{-i\theta}}{2i}$
- [ ] $\frac{e^{i\theta} + e^{-i\theta}}{2i}$
- [ ] $\frac{e^{\theta} - e^{-\theta}}{2}$
--- explanation
$e^{i\theta} - e^{-i\theta} = (\cos\theta + i\sin\theta) - (\cos\theta - i\sin\theta) = 2i\sin\theta$, so divide by $2i$. The first option is $\cos\theta$; the second is $i\sin\theta$; the last is $\sinh\theta$.
:::

::: q numeric d2 id=mae-18 sec=6 answer=-1.885 tol=0.005
$z = 2e^{\frac{\pi}{5}i}$. Find the principal argument of $\frac{z^*}{z^2}$, in radians to 3 decimal places.
--- explanation
$\arg z^* = -\frac{\pi}{5}$ and $\arg z^2 = \frac{2\pi}{5}$, so the quotient has argument $-\frac{\pi}{5} - \frac{2\pi}{5} = -\frac{3\pi}{5} \approx -1.885$, already in the principal range. Its modulus is $\frac{2}{4} = \frac12$.
:::

::: q numeric d2 id=mae-19 sec=6 kind=detail answer=1.732 tol=0.002
Find $\left|e^{\frac{2\pi}{3}i} - 1\right|$, to 3 decimal places.
--- explanation
By the half-angle factorisation, $|e^{i\theta} - 1| = 2\left|\sin\frac{\theta}{2}\right| = 2\sin\frac{\pi}{3} = \sqrt3 \approx 1.732$. Directly: $e^{\frac{2\pi}{3}i} - 1 = -\frac32 + \frac{\sqrt3}{2}i$, with modulus $\sqrt{\frac94 + \frac34} = \sqrt3$.
:::

::: q mcq d2 id=mae-20 sec=7
A question says: "Given $z = 1 + i$ and $w = \sqrt3 - i$, find $zw$ in exponential form, and hence find the exact value of $\sin\frac{\pi}{12}$." Which approach earns the marks for the "hence"?
- [ ] Use a calculator's exact-value function for $\sin\frac{\pi}{12}$
- [ ] Use the compound angle formula for $\sin\left(\frac{\pi}{4} - \frac{\pi}{6}\right)$ without mentioning $zw$
- [x] Expand $zw$ in Cartesian form, equate it to $2\sqrt2 e^{\frac{\pi}{12}i}$, and compare imaginary parts
- [ ] Compare the real parts of $zw$ in the two forms
- [ ] Square $zw$ and compare moduli
--- explanation
"Hence" means use the previous result: $zw = (\sqrt3 + 1) + (\sqrt3 - 1)i = 2\sqrt2\left(\cos\frac{\pi}{12} + i\sin\frac{\pi}{12}\right)$, and imaginary parts give $\sin\frac{\pi}{12} = \frac{\sqrt3 - 1}{2\sqrt2} = \frac{\sqrt6 - \sqrt2}{4}$. The compound angle route is correct mathematics but ignores the instruction. Real parts give the cosine, not the sine. Moduli carry no information about the angle.
:::

::: q mcq d2 id=mae-21 sec=7 kind=detail
A question asks for $-1 - i$ "in the form $re^{i\theta}$, where $r > 0$ and $-\pi < \theta \leq \pi$". Which answer earns full marks?
- [ ] $\sqrt2 e^{\frac{5\pi}{4}i}$
- [ ] $\sqrt2\left(\cos\left(-\frac{3\pi}{4}\right) + i\sin\left(-\frac{3\pi}{4}\right)\right)$
- [x] $\sqrt2 e^{-\frac{3\pi}{4}i}$
- [ ] $-\sqrt2 e^{\frac{\pi}{4}i}$
- [ ] $\sqrt2 e^{-135^\circ i}$
--- explanation
The number is in the third quadrant with modulus $\sqrt2$ and principal argument $-\frac{3\pi}{4}$, written in exponential form as asked. $\frac{5\pi}{4}$ is outside the range. The modulus-argument version is correct but not in the requested form. $-\sqrt2 e^{\frac{\pi}{4}i}$ equals the number but breaks $r > 0$. Degrees are not accepted, and Euler's formula needs radians.
:::

::: q written d2 id=mae-22 sec=3 marks=6
$z = 1 + \sqrt3 i$ and $w = 1 - i$.
(a) Write $z$ and $w$ in modulus-argument form.
(b) Find $\frac{z}{w}$ in modulus-argument form.
(c) By also finding $\frac{z}{w}$ in the form $a + bi$, find the exact value of $\cos\frac{7\pi}{12}$.
--- markscheme
- B1 $z = 2\left(\cos\frac{\pi}{3} + i\sin\frac{\pi}{3}\right)$.
- B1 $w = \sqrt2\left(\cos\left(-\frac{\pi}{4}\right) + i\sin\left(-\frac{\pi}{4}\right)\right)$.
- M1 Divides moduli and subtracts arguments: $\frac{2}{\sqrt2}$ and $\frac{\pi}{3} - \left(-\frac{\pi}{4}\right)$.
- A1 $\frac zw = \sqrt2\left(\cos\frac{7\pi}{12} + i\sin\frac{7\pi}{12}\right)$.
- M1 Multiplies numerator and denominator by $w^* = 1 + i$: $\frac zw = \frac{(1 - \sqrt3) + (1 + \sqrt3)i}{2}$.
- A1 Equates real parts: $\cos\frac{7\pi}{12} = \frac{1 - \sqrt3}{2\sqrt2} = \frac{\sqrt2 - \sqrt6}{4}$.
--- model
(a) $|z| = 2$ and $\arg z = \frac{\pi}{3}$, so $z = 2\left(\cos\frac{\pi}{3} + i\sin\frac{\pi}{3}\right)$. $|w| = \sqrt2$ and $w$ is in the fourth quadrant with argument $-\frac{\pi}{4}$, so $w = \sqrt2\left(\cos\left(-\frac{\pi}{4}\right) + i\sin\left(-\frac{\pi}{4}\right)\right)$. (b) $\frac zw$ has modulus $\frac{2}{\sqrt2} = \sqrt2$ and argument $\frac{\pi}{3} + \frac{\pi}{4} = \frac{7\pi}{12}$, so $\frac zw = \sqrt2\left(\cos\frac{7\pi}{12} + i\sin\frac{7\pi}{12}\right)$. (c) $\frac{1 + \sqrt3 i}{1 - i} \times \frac{1 + i}{1 + i} = \frac{1 + i + \sqrt3 i - \sqrt3}{2} = \frac{1 - \sqrt3}{2} + \frac{1 + \sqrt3}{2}i$. Equating real parts, $\sqrt2\cos\frac{7\pi}{12} = \frac{1 - \sqrt3}{2}$, so $\cos\frac{7\pi}{12} = \frac{1 - \sqrt3}{2\sqrt2} = \frac{\sqrt2 - \sqrt6}{4}$.
--- explanation
Check: $\frac{\sqrt2 - \sqrt6}{4} \approx -0.2588$, and $\cos\frac{7\pi}{12} = \cos 105^\circ \approx -0.2588$. Negative, as an obtuse angle's cosine should be.
:::

::: q written d2 id=mae-23 sec=4 marks=5
The points $A$ and $B$ represent $2 + i$ and $5 + 3i$. $ABCD$ is a square with its vertices labelled anticlockwise.
(a) Explain why $\overrightarrow{AD}$ is represented by $i(b - a)$.
(b) Find the complex numbers representing $C$ and $D$.
(c) Find the area of the square.
--- markscheme
- B1 Multiplying by $i$ rotates a vector through $\frac{\pi}{2}$ anticlockwise without changing its length, and $AD$ is $AB$ turned through $\frac{\pi}{2}$ anticlockwise.
- M1 $b - a = 3 + 2i$ and $i(b - a) = -2 + 3i$.
- A1 $d = a + i(b - a) = 4i$.
- A1 $c = b + i(b - a) = 3 + 6i$.
- B1 Area $= |b - a|^2 = 13$.
--- model
(a) In a square labelled anticlockwise, the side $AD$ is the side $AB$ rotated through a right angle anticlockwise about $A$, with the same length. Multiplying by $i$ (modulus 1, argument $\frac{\pi}{2}$) does exactly that to a vector, so $\overrightarrow{AD} = i\,\overrightarrow{AB} = i(b - a)$. (b) $b - a = 3 + 2i$, so $i(b - a) = 3i + 2i^2 = -2 + 3i$. Then $d = (2 + i) + (-2 + 3i) = 4i$ and $c = b + \overrightarrow{BC} = b + \overrightarrow{AD} = (5 + 3i) + (-2 + 3i) = 3 + 6i$. (c) The side is $|3 + 2i| = \sqrt{13}$, so the area is $13$.
--- explanation
Check: $c - d = 3 + 2i = b - a$, so $DC$ is parallel and equal to $AB$; and $|c - a| = |1 + 5i| = \sqrt{26} = \sqrt2 \times \sqrt{13}$, the length of a diagonal.
:::

::: q written d3 id=mae-24 sec=6 marks=6
(a) Show that for real $\theta$ and $\phi$, $e^{i\theta} + e^{i\phi} = 2\cos\left(\frac{\theta - \phi}{2}\right)e^{i(\theta + \phi)/2}$.
(b) Hence find the modulus and principal argument of $e^{\frac{2\pi}{3}i} + e^{\frac{\pi}{6}i}$.
(c) Write $e^{\frac{2\pi}{3}i} + e^{\frac{\pi}{6}i}$ in the form $a + bi$ and verify your answer to (b).
--- markscheme
- M1 Takes out the factor $e^{i(\theta + \phi)/2}$, leaving $e^{i(\theta - \phi)/2} + e^{-i(\theta - \phi)/2}$.
- A1 Uses $e^{i\alpha} + e^{-i\alpha} = 2\cos\alpha$ to complete the proof.
- M1 Substitutes $\theta = \frac{2\pi}{3}$, $\phi = \frac{\pi}{6}$: $2\cos\frac{\pi}{4}\,e^{\frac{5\pi}{12}i}$.
- A1 Modulus $\sqrt2$, argument $\frac{5\pi}{12}$ (noting $2\cos\frac{\pi}{4} > 0$).
- M1 $\left(-\frac12 + \frac{\sqrt3}{2}i\right) + \left(\frac{\sqrt3}{2} + \frac12 i\right) = \frac{\sqrt3 - 1}{2} + \frac{\sqrt3 + 1}{2}i$.
- A1 Verifies: modulus squared $\frac{(4 - 2\sqrt3) + (4 + 2\sqrt3)}{4} = 2$, and first quadrant with $\tan$ of the argument $\frac{\sqrt3 + 1}{\sqrt3 - 1} = 2 + \sqrt3 = \tan\frac{5\pi}{12}$.
--- model
(a) $e^{i\theta} + e^{i\phi} = e^{i(\theta + \phi)/2}\left(e^{i(\theta - \phi)/2} + e^{-i(\theta - \phi)/2}\right) = e^{i(\theta + \phi)/2} \cdot 2\cos\frac{\theta - \phi}{2}$, since the exponents in the bracket are $\pm\frac{\theta - \phi}{2}$ and $e^{i\alpha} + e^{-i\alpha} = 2\cos\alpha$. (b) With $\theta = \frac{2\pi}{3}$ and $\phi = \frac{\pi}{6}$: $\frac{\theta - \phi}{2} = \frac{\pi}{4}$ and $\frac{\theta + \phi}{2} = \frac{5\pi}{12}$. So the sum is $2\cos\frac{\pi}{4}\,e^{\frac{5\pi}{12}i} = \sqrt2 e^{\frac{5\pi}{12}i}$. Since $\sqrt2 > 0$, the modulus is $\sqrt2$ and the principal argument is $\frac{5\pi}{12}$. (c) The sum is $\frac{\sqrt3 - 1}{2} + \frac{\sqrt3 + 1}{2}i$. Its modulus squared is $\frac{(\sqrt3 - 1)^2 + (\sqrt3 + 1)^2}{4} = \frac{8}{4} = 2$, so the modulus is $\sqrt2$. It is in the first quadrant, and $\tan(\arg) = \frac{\sqrt3 + 1}{\sqrt3 - 1} = \frac{(\sqrt3 + 1)^2}{2} = 2 + \sqrt3 = \tan\frac{5\pi}{12}$, confirming the argument.
--- explanation
Geometrically, the sum of two unit vectors is the diagonal of a rhombus, which bisects the angle between them: its direction is the average angle $\frac{5\pi}{12}$, and its length is $2\cos$ of half the angle between them.
:::
