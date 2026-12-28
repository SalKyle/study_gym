---
id: uni.calculus-analysis-and-probabilit.numerical-methods-and-floating-point
title: Numerical methods and floating point
version: 1
updated: 2026-12-28
minutes: 150
---
# Objectives
- Describe a floating-point system by its base, precision and exponent range, count and space its numbers, and define the unit in the last place (ulp).
- Decode and encode IEEE 754 binary32 and binary64 numbers, including the bias, subnormal numbers, signed zeros, infinities and NaNs, and explain round to nearest, ties to even.
- State the standard model of floating-point arithmetic, $\mathrm{fl}(x \circ y) = (x \circ y)(1 + \delta)$ with $|\delta| \le u$, and use it to bound errors.
- Recognise catastrophic cancellation and rewrite formulas (the quadratic formula, $1 - \cos x$, $e^x - 1$) to avoid it.
- Distinguish the conditioning of a problem from the stability of an algorithm; compute condition numbers; use the rule "forward error is at most condition number times backward error".
- Bound the error of recursive summation and explain compensated (Kahan) summation.
- Analyse bisection, fixed-point iteration, Newton's method and the secant method: prove their convergence rates and choose stopping criteria.
- Choose the step size in numerical differentiation by balancing truncation and rounding error; derive the error orders of the trapezium rule and Simpson's rule.

# Prerequisites
- *Single-variable calculus and series* (this unit): Taylor's theorem with remainder, the mean value theorem.
- *Real analysis essentials: limits and convergence*: convergence of sequences, the intermediate value theorem.
- Binary representation of integers and fractions, and two's complement (from the OCR A-level or Cambridge Part IA material on data representation).
- Basic Python.

# Why numerical methods matter for computer scientists
Computers do not do real arithmetic. A `float` in Python, a `double` in C or Java, is one of a finite set of about $1.8 \times 10^{19}$ numbers, and almost every operation on them rounds. Most of the time the rounding is invisible, which is exactly why it is dangerous: when it does matter, nothing warns you.

Three well-documented failures show the range of things that go wrong.

- **The Patriot missile, Dhahran, 1991.** The system counted time in tenths of a second in a 24-bit fixed-point register. But $\frac{1}{10}$ has no finite binary expansion, so each tick was stored slightly short, by about $9.5 \times 10^{-8}$ seconds. After 100 hours of continuous running the clock had drifted by about 0.34 seconds, enough for a Scud missile travelling at about 1.7 km/s to be outside the range gate. The interception failed and 28 soldiers were killed. The cause was a representation error of one part in ten million, accumulated.
- **The Vancouver Stock Exchange index, 1982 to 1983.** The index started at 1000 and was recomputed thousands of times a day, each time **truncated** (rounded down) to three decimal places. Every truncation lost on average half a unit in the last place, always downwards. After 22 months the index stood near 520, when it should have been about 1098. The bias in the rounding rule, not its size, did the damage.
- **Ariane 5, flight 501, 1996.** About 37 seconds after launch, a 64-bit floating-point value (a horizontal velocity) was converted to a 16-bit signed integer. It was too large, the conversion overflowed, the guidance software shut down, and the rocket broke up. The code had been reused from Ariane 4, whose trajectory never produced such large values.

Numerical methods is the study of computing with approximate numbers **on purpose**: designing algorithms whose errors you can bound, and recognising problems whose answers no algorithm can compute accurately. It appears in Cambridge's Part IA course *Numerical Methods* (integer and floating-point representation, the IEEE standard, how floating-point results diverge from real arithmetic, iteration and Newton's method, Gaussian elimination), in the older Part IB course *Floating-Point Computation*, in MIT's 18.330 and 18.335, and in the scientific computing courses of every university on this track's list. It also underpins machine learning (training in 16-bit and 8-bit formats), graphics, computational geometry, finance and simulation.

Pause and predict: in Python, is `0.1 + 0.2 == 0.3` true or false? And if you add 0.1 to itself ten times in a loop, do you get exactly 1.0?

# Floating-point number systems
**Scientific notation, in any base.** A floating-point number is stored as a sign, a **significand** (or mantissa) with a fixed number of digits, and an **exponent**:
$$x = \pm\, d_0.d_1 d_2 \ldots d_{p-1} \times \beta^{e},$$
where $\beta$ is the base (2 for nearly all hardware), $p$ is the **precision** (number of significand digits) and the exponent $e$ lies in a range $e_{\min} \le e \le e_{\max}$. A number is **normalised** if $d_0 \ne 0$. In base 2 the leading digit of a normalised number is always 1, so it need not be stored: the "hidden bit".

The system $F(\beta, p, e_{\min}, e_{\max})$ is a finite set. Its key properties follow directly from the definition.

- **Counting.** There are $\beta - 1$ choices for $d_0$, $\beta$ for each of the other $p - 1$ digits, $e_{\max} - e_{\min} + 1$ exponents and two signs, so there are $2(\beta - 1)\beta^{p-1}(e_{\max} - e_{\min} + 1)$ normalised numbers, plus zero.
- **Range.** The largest is $(\beta - \beta^{1-p})\beta^{e_{\max}}$ and the smallest positive normalised number is $\beta^{e_{\min}}$.
- **Spacing.** Between $\beta^e$ and $\beta^{e+1}$ the numbers are **equally spaced**, with gap $\beta^{e + 1 - p}$. Each time you pass a power of $\beta$, the gap is multiplied by $\beta$.

A toy example makes this vivid. Take $\beta = 2$, $p = 3$, $e_{\min} = -1$, $e_{\max} = 2$. The significands are $1.00, 1.01, 1.10, 1.11$ in binary, that is $1, 1.25, 1.5, 1.75$. Multiplying by $2^{-1}, 2^0, 2^1, 2^2$ gives the positive numbers
$$0.5, 0.625, 0.75, 0.875,\ \ 1, 1.25, 1.5, 1.75,\ \ 2, 2.5, 3, 3.5,\ \ 4, 5, 6, 7.$$
That is 16 positive numbers, 32 with signs, 33 with zero, matching the formula $2 \cdot 1 \cdot 2^2 \cdot 4 + 1$. The gap is $0.125$ in $[0.5, 1)$, $0.25$ in $[1, 2)$, $0.5$ in $[2, 4)$ and $1$ in $[4, 7]$. There is also a visible hole between 0 and 0.5, which subnormal numbers (next section) fill.

::: viz plot x=0.25:8 y=0:8 | Rounding to the nearest number in a toy binary floating-point system with p significand bits. The staircase is fl(x); the diagonal is x itself. With p = 3, find the steps of width 0.25 between 1 and 2 and of width 1 between 4 and 8: the steps double in width at every power of 2, so the absolute error grows with x while the relative error stays bounded. Drag p up to 6 and watch the staircase hug the diagonal; drag it down to 1 and only powers of 2 survive.
y = 2^floor(ln(x)/ln(2)) * floor(x * 2^(-floor(ln(x)/ln(2))) * 2^(p-1) + 0.5) / 2^(p-1)
y = x
param p = 3 [1, 6]
:::

**Unit in the last place.** For a floating-point number $x$ with exponent $e$, $\mathrm{ulp}(x) = \beta^{e + 1 - p}$ is the gap to the next number of the same sign and larger magnitude (at a power of $\beta$, the gaps either side differ). Errors in numerical software are often quoted in ulps: "this sine function is accurate to 1 ulp".

**Relative spacing is uniform.** The absolute gap grows with $|x|$, but the gap **relative to $x$** stays between $\beta^{-p}$ and $\beta^{1-p}$. This is the whole point of floating point: it gives roughly the same number of significant digits at every scale, from atoms to galaxies, at the cost of uneven absolute spacing. Fixed point, by contrast, has uniform absolute spacing and terrible relative precision for small numbers.

**Machine epsilon and unit roundoff.** Two constants summarise the precision.

- **Machine epsilon** $\varepsilon_{\text{mach}} = \beta^{1-p}$ is the gap between 1 and the next larger floating-point number.
- **Unit roundoff** $u = \frac12 \beta^{1-p}$ is the largest relative error committed when rounding a real number (in the normalised range) to the **nearest** floating-point number.

*Proof of the bound for $u$.* Let $x > 0$ lie in $[\beta^e, \beta^{e+1})$. The floating-point numbers there are spaced $\beta^{e+1-p}$ apart, so the nearest one, $\mathrm{fl}(x)$, is within half a gap: $|\mathrm{fl}(x) - x| \le \frac12 \beta^{e+1-p}$. Dividing by $x \ge \beta^e$ gives $\frac{|\mathrm{fl}(x) - x|}{x} \le \frac12 \beta^{1-p} = u$. $\blacksquare$

Beware: some books and libraries call $u$ "machine epsilon". In Python, `sys.float_info.epsilon` is $2^{-52} \approx 2.22 \times 10^{-16}$, the gap after 1, and the unit roundoff for doubles is half that, $2^{-53} \approx 1.11 \times 10^{-16}$.

# The IEEE 754 standard
Before 1985, every manufacturer had its own floating-point format, with its own rounding quirks; the same program gave different answers on different machines. The IEEE 754 standard, led by William Kahan (who won the Turing Award for it in 1989), fixed the formats and, crucially, the **results**: every basic operation must give the correctly rounded exact answer. Revised in 2008 and 2019, it is implemented by essentially every processor in use.

**Formats.** The two you must know:

| Format | Total bits | Sign | Exponent bits | Fraction bits | Precision $p$ | Bias | $u$ |
|---|---|---|---|---|---|---|---|
| binary32 (single, `float`) | 32 | 1 | 8 | 23 | 24 | 127 | $2^{-24} \approx 5.96 \times 10^{-8}$ |
| binary64 (double, Python `float`) | 64 | 1 | 11 | 52 | 53 | 1023 | $2^{-53} \approx 1.11 \times 10^{-16}$ |

(Half precision, binary16, with 5 exponent and 10 fraction bits, and Google's bfloat16, with 8 exponent and 7 fraction bits, are now common in machine learning.)

**Decoding.** Write the stored exponent field as $E$ (an unsigned integer) and the fraction field as $f$ (read as a binary fraction $0.f$). Then:

- If $0 < E < E_{\max \text{field}}$ (all ones): a **normalised** number, $(-1)^s \times 1.f \times 2^{E - \text{bias}}$.
- If $E = 0$ and $f = 0$: **zero**, with a sign. $+0$ and $-0$ compare equal, but $1/(+0) = +\infty$ and $1/(-0) = -\infty$.
- If $E = 0$ and $f \ne 0$: a **subnormal** number, $(-1)^s \times 0.f \times 2^{1 - \text{bias}}$. Note the exponent is $1 - \text{bias}$, not $0 - \text{bias}$, so subnormals continue the spacing of the smallest normalised numbers seamlessly.
- If $E$ is all ones and $f = 0$: $\pm\infty$, the result of overflow or division of a non-zero number by zero.
- If $E$ is all ones and $f \ne 0$: **NaN** ("not a number"), the result of invalid operations such as $0/0$, $\infty - \infty$ or $\sqrt{-1}$. A NaN compares unequal to everything, including itself, so `x != x` is a test for NaN.

The bias makes the exponent field an unsigned integer whose ordering matches the ordering of exponents. A neat consequence: for non-negative floats, comparing the bit patterns as unsigned integers gives the same order as comparing the numbers.

Key binary64 values: largest finite $\approx 1.797 \times 10^{308}$; smallest positive normalised $2^{-1022} \approx 2.225 \times 10^{-308}$; smallest positive subnormal $2^{-1074} \approx 4.94 \times 10^{-324}$. For binary32: largest $\approx 3.403 \times 10^{38}$, smallest normalised $2^{-126} \approx 1.175 \times 10^{-38}$.

**Gradual underflow.** Without subnormals, the gap between 0 and the smallest normalised number $2^{-1022}$ would be far larger than the gaps just above it, and $x - y = 0$ could happen with $x \ne y$. With subnormals, $x = y$ **if and only if** $x - y = 0$, a guarantee that simple code such as `if x != y: z = 1 / (x - y)` relies on. The price is that subnormals have fewer significant bits, so relative precision degrades gradually near zero, and on some hardware they are slow.

This short program pulls the fields out of a Python float:

```python
import struct

def fields64(x):
    """Split a Python float (IEEE binary64) into sign, biased exponent and fraction."""
    bits = struct.unpack(">Q", struct.pack(">d", x))[0]
    sign = bits >> 63
    exponent = (bits >> 52) & 0x7FF        # 11 bits
    fraction = bits & ((1 << 52) - 1)      # 52 bits
    return sign, exponent, fraction

for x in [1.0, 0.1, -2.5, 5e-324]:
    s, e, f = fields64(x)
    print(f"{x!r:>8}: sign={s} exponent={e:4d} (unbiased {e - 1023:5d}) fraction={f:013x}")
```

Its output is:

```
     1.0: sign=0 exponent=1023 (unbiased     0) fraction=0000000000000
     0.1: sign=0 exponent=1019 (unbiased    -4) fraction=999999999999a
    -2.5: sign=1 exponent=1024 (unbiased     1) fraction=4000000000000
  5e-324: sign=0 exponent=   0 (unbiased -1023) fraction=0000000000001
```

The last line is the smallest subnormal: exponent field 0, so the true exponent is $1 - 1023 = -1022$ (not the $-1023$ the naive subtraction prints), and the value is $2^{-52} \times 2^{-1022} = 2^{-1074}$.

**Rounding.** IEEE 754 requires that $+$, $-$, $\times$, $\div$, $\sqrt{\ }$ and fused multiply-add return the exact result rounded according to the current **rounding mode**. The default is **round to nearest, ties to even**: if the exact value is exactly halfway between two floating-point numbers, choose the one whose last significand bit is 0. Ties to even avoids the systematic drift that sank the Vancouver index: ties go up and down equally often. The other modes (towards $+\infty$, towards $-\infty$, towards zero) are used in interval arithmetic, which brackets the true answer between a rounded-down and a rounded-up computation.

Where does the 0.1 in the output come from? The steps below convert it.

::: viz steps | How 0.1 becomes the double with fraction field 999999999999a. Predict each bit before you reveal it.
**Binary digits of a fraction.** Repeatedly double the fractional part; each time the result reaches 1, the next binary digit is 1 and you subtract 1. Starting from 0.1: 0.2 (digit 0), 0.4 (0), 0.8 (0), 1.6 (1), 1.2 (1), 0.4 (0), 0.8 (0), 1.6 (1), 1.2 (1), and from here the pattern repeats for ever.
--- step
**So** $0.1 = 0.0\,0011\,0011\,0011\ldots_2$, a recurring binary fraction. It cannot be stored exactly in any binary format, just as $\frac13$ cannot be written exactly in decimal.
--- step
**Normalise.** $0.1 = 1.1001\,1001\,1001\ldots_2 \times 2^{-4}$. The biased exponent is $-4 + 1023 = 1019$. The fraction bits after the hidden 1 are $1001\,1001\,1001\ldots$, which is hexadecimal $9999\ldots$
--- step
**Round to 52 fraction bits.** Thirteen hexadecimal 9s use exactly 52 bits. The bits that follow are $1001\ldots$, which is more than half a unit in the last place, so round **up**: the last hex digit 9 becomes A. Fraction field: $999999999999\mathrm{a}$.
--- step
**The stored value** is exactly $0.1000000000000000055511151231257827021181583404541015625$. Its relative error is about $5.55 \times 10^{-17}$, below $u = 2^{-53} \approx 1.11 \times 10^{-16}$, as the rounding bound promises.
:::

# Rounding error and the standard model
Because IEEE operations are correctly rounded, every basic operation satisfies the **standard model**:
$$\mathrm{fl}(x \circ y) = (x \circ y)(1 + \delta), \qquad |\delta| \le u, \qquad \circ \in \{+, -, \times, \div\},$$
provided no overflow or underflow occurs. (It follows from the rounding bound proved above, applied to the exact result $x \circ y$.) Every error analysis in numerical computing starts here. The model says each operation is **relatively** accurate; it does not say that a sequence of operations is.

**Why $0.1 + 0.2 \ne 0.3$.** None of the three decimals is representable. The doubles nearest to them are
$$0.1 \to 0.10000000000000000555\ldots,\quad 0.2 \to 0.20000000000000001110\ldots,\quad 0.3 \to 0.29999999999999998889\ldots$$
The exact sum of the first two stored values is $0.3000000000000000166\ldots$, which lies between two doubles; it rounds to $0.30000000000000004440\ldots$, which is one ulp above the double nearest to 0.3. So `0.1 + 0.2 == 0.3` is `False`, and Python prints the sum as `0.30000000000000004`. Each step obeyed the standard model; the "error" is that the decimal inputs were never stored exactly in the first place.

**Adding 0.1 ten times.** A loop `s = 0.0; for i in range(10): s += 0.1` gives `0.9999999999999999`, one ulp below 1. Errors accumulate. (Since Python 3.12 the built-in `sum` uses a compensated algorithm, so `sum([0.1] * 10)` happens to return exactly `1.0`; an explicit loop, or almost any other language, still shows the drift. Section 7 explains the compensation.)

**Lessons for code.**

- **Never test floats for exact equality** unless you know both sides are exactly representable (small integers, sums of powers of 2). Compare with a tolerance that mixes relative and absolute parts, as Python's `math.isclose(a, b, rel_tol=1e-9, abs_tol=0.0)` does.
- **Do not use binary floats for money.** Use integers (pence) or decimal arithmetic.
- **Integers are exact in doubles up to $2^{53}$.** Beyond that, not every integer is representable: `2.0**53 + 1 == 2.0**53` is `True`. This is why JavaScript, whose only number type is a double, has `Number.MAX_SAFE_INTEGER = 2**53 - 1`.
- **Absorption.** If $|y| < \frac{u}{2}|x|$ roughly, $x + y$ rounds back to $x$: in doubles, `1e16 + 1 - 1e16` gives `0.0`. Adding a tiny number to a huge one does nothing.

**Accumulating the model.** For a product of $n$ numbers computed left to right, each multiplication contributes a factor $(1 + \delta_i)$, so the computed product is the exact product times $\prod_{i=1}^{n-1}(1 + \delta_i)$. A standard lemma (Higham's $\gamma_n$) says that if $nu < 1$ then
$$\prod_{i=1}^{n}(1 + \delta_i)^{\pm 1} = 1 + \theta_n, \qquad |\theta_n| \le \gamma_n = \frac{nu}{1 - nu}.$$
So products and quotients are benign: the relative error grows at most about linearly, $\approx nu$. Sums and differences are where trouble lives.

Pause and predict: the standard model says subtraction is relatively accurate. So how can subtracting two numbers ever produce a large relative error?

# Catastrophic cancellation and how to avoid it
The subtraction itself is fine; the inputs are the problem. Suppose $\hat a = a(1 + \alpha)$ and $\hat b = b(1 + \beta)$ are slightly wrong versions of $a$ and $b$ (from earlier rounding or measurement), with $|\alpha|, |\beta| \le \epsilon$. Even if the subtraction is exact,
$$\frac{|(\hat a - \hat b) - (a - b)|}{|a - b|} = \frac{|a\alpha - b\beta|}{|a - b|} \le \epsilon\,\frac{|a| + |b|}{|a - b|}.$$
When $a \approx b$, the factor $\frac{|a| + |b|}{|a - b|}$ is huge: the leading digits cancel, and what is left is mostly the earlier errors, promoted to leading digits. This is **catastrophic cancellation**. (When the inputs are exact, cancellation is harmless, even exact: see the stretch problem on Sterbenz's lemma.)

**Example: the quadratic formula.** Solve $x^2 - 10^8 x + 1 = 0$. The roots are about $10^8$ and $10^{-8}$. The textbook formula for the small root,
$$x_- = \frac{-b - \sqrt{b^2 - 4ac}}{2a} = \frac{10^8 - \sqrt{10^{16} - 4}}{2},$$
subtracts two numbers that agree to about 16 digits. In double precision, $\sqrt{10^{16} - 4}$ rounds to a number within an ulp (about $1.5 \times 10^{-8}$) of $10^8$, and the subtraction exposes that rounding error: Python returns $7.450580596923828 \times 10^{-9}$, which is 25% wrong.

The fix uses an identity that does not cancel. The product of the roots is $\frac{c}{a}$ (Vieta), so compute the **large** root first with the sign that **adds** magnitudes,
$$x_+ = \frac{-b + \operatorname{sign}(-b)\sqrt{b^2 - 4ac}}{2a} \quad (\text{here } \tfrac{10^8 + \sqrt{10^{16} - 4}}{2} \approx 10^8),$$
and then $x_- = \frac{c}{a x_+} = 10^{-8}$, correct to full precision. This is how library routines solve quadratics.

**Example: $1 - \cos x$ for small $x$.** At $x = 10^{-8}$, $\cos x$ rounds to exactly 1, so `1 - math.cos(1e-8)` returns 0, though the true value is about $5 \times 10^{-17}$. The identity $1 - \cos x = 2\sin^2(x/2)$ involves no subtraction and gives $5.0 \times 10^{-17}$ to full accuracy.

**Example: $e^x - 1$ and $\ln(1 + x)$ for small $x$.** `math.exp(1e-10) - 1` gives $1.000000082740371 \times 10^{-10}$, wrong in the eighth significant digit, because $e^{10^{-10}}$ is stored as $1 + $ (a rounded small part). Every serious maths library therefore provides `expm1(x)` $= e^x - 1$ and `log1p(x)` $= \ln(1 + x)$, computed directly. `math.expm1(1e-10)` gives $1.00000000005 \times 10^{-10}$, correct.

**Strategies against cancellation.**

1. Rearrange algebraically to remove the subtraction (conjugates: $\sqrt{x + 1} - \sqrt{x} = \frac{1}{\sqrt{x + 1} + \sqrt x}$; trigonometric identities; Vieta).
2. Use a Taylor series when the argument is small ($1 - \cos x \approx \frac{x^2}{2} - \frac{x^4}{24}$).
3. Use library functions designed for the purpose (`expm1`, `log1p`, `hypot`).
4. Subtract early, while the numbers are still exact: $x^2 - y^2$ is better computed as $(x - y)(x + y)$, because $x - y$ is computed from exact inputs.

# Conditioning and stability
There are two separate reasons a computed answer can be inaccurate, and confusing them is the most common conceptual error in the subject.

- **Conditioning** is a property of the **problem**. A problem is ill-conditioned if small changes in its input cause large changes in its exact answer. No algorithm can fix this: if your input carries even rounding-level uncertainty, the answer is uncertain.
- **Stability** is a property of the **algorithm**. An algorithm is unstable if it introduces errors much larger than the problem's conditioning justifies. The textbook quadratic formula for the small root is unstable; the problem of finding that root is perfectly well conditioned.

**Condition number of a function.** For a differentiable $f$ at a point $x$ with $f(x) \ne 0$, the relative condition number compares relative changes in output and input:
$$\kappa_f(x) = \lim_{\Delta x \to 0} \left|\frac{\big(f(x + \Delta x) - f(x)\big)/f(x)}{\Delta x / x}\right| = \left|\frac{x f'(x)}{f(x)}\right|.$$

Some values to know, each a one-line calculation:

- $f(x) = \sqrt{x}$: $\kappa = \frac{x \cdot \frac{1}{2\sqrt x}}{\sqrt x} = \frac12$. Square roots are very well conditioned.
- $f(x) = e^x$: $\kappa = |x|$. Fine for moderate $x$; at $x = 1000$ a relative input error of $10^{-16}$ becomes $10^{-13}$ (and the result overflows anyway).
- $f(x) = \ln x$: $\kappa = \frac{1}{|\ln x|}$, which blows up near $x = 1$. At $x = 1.001$, $\kappa \approx 1000$: three digits are lost however you compute it. (This is why `log1p` takes the small quantity $x - 1$ as its input, so it is never formed by a subtraction.)
- $f(x) = x - c$ for a constant $c$: $\kappa = \frac{|x|}{|x - c|}$, large when $x \approx c$. Cancellation is ill-conditioning of subtraction.
- **Subtraction of two inputs** $a - b$: $\kappa = \frac{|a| + |b|}{|a - b|}$, exactly the factor in the cancellation bound above.

**Forward and backward error.** Let an algorithm compute $\hat y$ instead of $y = f(x)$.

- The **forward error** is $|\hat y - y|$ (or relative: $|\hat y - y| / |y|$). It is what you care about, but often hard to bound directly.
- The **backward error** is the smallest $|\Delta x|$ (or relative $|\Delta x|/|x|$) such that $\hat y = f(x + \Delta x)$ exactly: how much you would have to perturb the **input** to make the computed answer exact.

An algorithm is **backward stable** if its backward error is always of order $u$: it gives the exact answer to a slightly wrong question. Since the input was probably only known to about $u$ anyway, that is as much as one can ask.

**The rule of thumb that ties it together.** To first order,
$$\text{relative forward error} \lesssim \kappa \times \text{relative backward error}.$$
*Derivation.* If $\hat y = f(x + \Delta x)$ then $\hat y - y \approx f'(x)\Delta x$, so $\frac{|\hat y - y|}{|y|} \approx \left|\frac{x f'(x)}{f(x)}\right| \cdot \frac{|\Delta x|}{|x|}$. $\blacksquare$

So a backward stable algorithm applied to a problem with condition number $\kappa$ loses about $\log_{10}\kappa$ decimal digits from the 16 that doubles carry. This explains the two kinds of failure in one line: large $\kappa$ (ill-conditioned problem: change the problem or use more precision) or large backward error (unstable algorithm: change the algorithm).

**A second view, in pictures.** Imagine the map $f$ from inputs to outputs. Backward stability says the computed $\hat y$ lies on the image of a tiny ball around $x$. Conditioning says how much $f$ stretches that ball. A well-conditioned $f$ keeps the ball tiny, so $\hat y$ is close to $y$; an ill-conditioned $f$ stretches it into a long thin region, and even a perfect algorithm lands somewhere along it.

**Matrices.** For solving $Ax = b$, the condition number is $\kappa(A) = \|A\|\,\|A^{-1}\|$. For $A = \begin{pmatrix}1 & 1\\ 1 & 1.0001\end{pmatrix}$, $\kappa_2(A) \approx 40002$: the two rows are nearly parallel, so tiny changes in $b$ swing the intersection point a long way, and about 4.6 digits are lost. This connects to the linear algebra unit: nearly dependent columns mean ill-conditioning.

Pause and predict: computing $\ln(1.001)$ with a perfect `log` function loses about 3 digits. Is that the algorithm's fault?

# Error accumulation in sums
Summation is the most common computation of all, and its error behaviour is instructive.

**Recursive summation** computes $s_1 = x_1$, $s_k = \mathrm{fl}(s_{k-1} + x_k)$. Applying the standard model at each step, the computed sum is
$$\hat s_n = \sum_{i=1}^n x_i (1 + \theta_i), \qquad |\theta_i| \le \gamma_{n - 1} \approx (n - 1)u$$
(the first two terms pass through $n - 1$ additions, the last through one). Hence the error bound
$$|\hat s_n - s_n| \le \gamma_{n-1}\sum_{i=1}^n |x_i| \approx (n - 1)u \sum_{i=1}^n |x_i|.$$

Two consequences follow. First, the **relative** error is controlled by $\frac{\sum |x_i|}{|\sum x_i|}$, which is the condition number of the sum: sums with heavy cancellation are ill-conditioned. Second, the bound grows linearly in $n$, so long sums lose accuracy. In practice errors partly cancel and grow more like $\sqrt n\,u$, but systematic cases (such as adding the same inexact number repeatedly) realise the linear growth.

The order of summation matters: the partial sums enter the bound, so adding numbers in increasing order of magnitude usually helps, and **pairwise** summation (split the list in half, sum each half recursively, add) reduces the bound to about $u \log_2 n \sum |x_i|$. NumPy's `sum` uses a pairwise scheme.

**Compensated summation (Kahan, 1965).** The idea: when you add a small $y$ to a large $s$, the low-order bits of $y$ are lost, but you can **compute what was lost** and feed it back into the next addition.

```python
def recursive_sum(xs):
    s = 0.0
    for x in xs:
        s += x
    return s

def kahan_sum(xs):
    s = 0.0
    c = 0.0                 # running compensation: the low-order bits lost so far
    for x in xs:
        y = x - c           # correct the next term by what was lost last time
        t = s + y           # big + small: low-order bits of y are lost here...
        c = (t - s) - y     # ...and recovered here (algebraically zero)
        s = t
    return s

xs = [0.1] * 1_000_000
print(recursive_sum(xs))
print(kahan_sum(xs))
```

The output is `100000.00000133288` for the simple loop and `100000.0` for Kahan's method. (The exact sum of a million copies of the stored 0.1 is $100000.0000000000055\ldots$, which rounds to 100000.0.)

Why it works: in exact arithmetic $c = (t - s) - y = 0$. In floating point, $t - s$ recovers the part of $y$ that actually made it into $t$ (this subtraction is exact under mild conditions, by Sterbenz's lemma), so $c$ is minus the part that was lost. Kahan's error bound is $(2u + O(nu^2))\sum|x_i|$: independent of $n$ to first order. A warning for C programmers: an "optimising" compiler allowed to use real-number algebra (`-ffast-math`) will simplify $c$ to 0 and silently delete the compensation.

For the last word in accuracy, Python's `math.fsum` returns the correctly rounded exact sum, using an algorithm by Shewchuk that tracks the error exactly in several floats.

# Root finding: bisection, fixed-point iteration, Newton and secant
Solving $f(x) = 0$ is the prototype iterative method. The main question for each method is how fast the error $e_n = x_n - r$ shrinks.

**Order of convergence.** A sequence converges to $r$ with order $q \ge 1$ and rate $C$ if $\frac{|e_{n+1}|}{|e_n|^q} \to C$ (with $C < 1$ when $q = 1$). Order 1 is **linear**: a fixed number of correct digits gained per step. Order 2 is **quadratic**: the number of correct digits roughly **doubles** each step.

**Bisection.** If $f$ is continuous on $[a, b]$ with $f(a)$ and $f(b)$ of opposite signs, the intermediate value theorem guarantees a root in between. Evaluate $f$ at the midpoint and keep the half on which the sign changes. After $n$ steps the bracket has width $\frac{b - a}{2^n}$, so reaching width $\tau$ takes
$$n = \left\lceil \log_2 \frac{b - a}{\tau}\right\rceil$$
steps: 20 steps from $[1, 2]$ to width $10^{-6}$, 34 to width $10^{-10}$. Bisection is **linearly** convergent with ratio $\frac12$, about 0.3 decimal digits per step, but it **cannot fail**: no derivative needed, no divergence, guaranteed bracket. Robust solvers (Brent's method, used by `scipy.optimize.brentq`) combine it with faster methods.

**Fixed-point iteration.** Rewrite $f(x) = 0$ as $x = g(x)$ and iterate $x_{n+1} = g(x_n)$.

**Theorem (contraction mapping, one-dimensional form).** If $g$ maps $[a, b]$ into itself and $|g'(x)| \le L < 1$ on $[a, b]$, then $g$ has a unique fixed point $r$ in $[a, b]$, and the iteration converges to it from any starting point in $[a, b]$, with $|e_{n+1}| \le L |e_n|$.

*Proof.* Existence: $h(x) = g(x) - x$ has $h(a) \ge 0$ and $h(b) \le 0$, so by the intermediate value theorem it has a zero. Uniqueness: if $r$ and $s$ were both fixed points, the mean value theorem gives $|r - s| = |g(r) - g(s)| = |g'(\xi)||r - s| \le L|r - s|$, forcing $r = s$. Convergence: $|x_{n+1} - r| = |g(x_n) - g(r)| = |g'(\xi_n)||x_n - r| \le L|x_n - r|$, so $|e_n| \le L^n |e_0| \to 0$. $\blacksquare$

Moreover $\frac{e_{n+1}}{e_n} = g'(\xi_n) \to g'(r)$, so convergence is linear with rate $|g'(r)|$, unless $g'(r) = 0$, in which case it is faster. Example: $x_{n+1} = \cos x_n$ converges to $r \approx 0.739085$, the only solution of $\cos x = x$, with rate $|{-\sin r}| \approx 0.674$.

**Newton's method.** Replace $f$ by its tangent line at $x_n$ and take the tangent's zero:
$$x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}.$$

::: viz plot x=0:3 y=-2.5:7 | Newton's method for f(x) = x^2 - 2. The parabola is f; the straight line is its tangent at x = a. The tangent crosses the axis at (a + 2/a)/2, the next Newton iterate. Start with a = 2.5: the tangent hits zero at 1.65. Now set a = 1.65, then about 1.43: each tangent lands far closer to the root at 1.41421. Then try a = 0.3: the tangent is nearly flat and throws the next iterate out to about 3.5, which is why Newton needs a good start.
y = x^2 - 2
y = 2*a*(x - a) + a^2 - 2
param a = 2.5 [0.1, 3]
:::

**Theorem (quadratic convergence of Newton's method).** Let $f$ be twice continuously differentiable near a root $r$ with $f'(r) \ne 0$. Then for $x_0$ close enough to $r$, Newton's method converges and
$$\lim_{n \to \infty} \frac{e_{n+1}}{e_n^2} = \frac{f''(r)}{2f'(r)}.$$

*Proof.* By Taylor's theorem with the Lagrange remainder, expanding about $x_n$ and evaluating at $r$:
$$0 = f(r) = f(x_n) + f'(x_n)(r - x_n) + \tfrac12 f''(\xi_n)(r - x_n)^2$$
for some $\xi_n$ between $x_n$ and $r$. Divide by $f'(x_n)$ (non-zero near $r$, by continuity) and rearrange:
$$x_n - \frac{f(x_n)}{f'(x_n)} - r = \frac{f''(\xi_n)}{2f'(x_n)}(x_n - r)^2, \quad\text{that is}\quad e_{n+1} = \frac{f''(\xi_n)}{2f'(x_n)}\,e_n^2.$$
Near $r$ the factor is bounded by some $M$, so if $M|e_0| < 1$ then $|e_{n+1}| \le (M|e_n|)|e_n|$ and the errors shrink to 0 (at least linearly, which forces $\xi_n, x_n \to r$). Then the factor tends to $\frac{f''(r)}{2f'(r)}$, giving the limit. $\blacksquare$

The hardest idea in this section is what "quadratic" means in practice, so see it numerically. For $f(x) = x^2 - 2$ (Newton becomes $x_{n+1} = \frac12(x_n + \frac{2}{x_n})$, the Babylonian square root) starting at $x_0 = 1$:

| $n$ | $x_n$ | error $e_n$ | $e_n / e_{n-1}^2$ |
|---|---|---|---|
| 0 | 1 | $-4.1 \times 10^{-1}$ | |
| 1 | 1.5 | $8.6 \times 10^{-2}$ | 0.5 |
| 2 | 1.41666666666667 | $2.5 \times 10^{-3}$ | 0.3333 |
| 3 | 1.41421568627451 | $2.1 \times 10^{-6}$ | 0.3529 |
| 4 | 1.41421356237469 | $1.6 \times 10^{-12}$ | 0.35353 |
| 5 | 1.41421356237310 | $9.0 \times 10^{-25}$ | 0.353553 |

The correct digits go 0, 1, 2, 5, 11, 24: doubling each step. The ratios approach $\frac{f''(r)}{2f'(r)} = \frac{2}{2 \cdot 2\sqrt2} = \frac{1}{2\sqrt 2} \approx 0.35355$, as the theorem predicts. (These values were computed with 60-digit arithmetic, since doubles run out of digits at step 4.)

**When Newton fails.** At a **multiple root** ($f'(r) = 0$), convergence drops to linear (rate $\frac{m-1}{m}$ for a root of multiplicity $m$). A start near a stationary point of $f$ throws the iterate far away (try $a = 0.3$ in the figure). Some functions produce cycles: for $f(x) = x^3 - 2x + 2$, starting at 0 gives $0, 1, 0, 1, \ldots$ for ever. And each step needs $f'$, which may be expensive or unavailable.

**The secant method** replaces $f'(x_n)$ by the slope through the last two points:
$$x_{n+1} = x_n - f(x_n)\,\frac{x_n - x_{n-1}}{f(x_n) - f(x_{n-1})}.$$
Its order is the golden ratio $\varphi = \frac{1 + \sqrt5}{2} \approx 1.618$. (The error satisfies $e_{n+1} \approx C e_n e_{n-1}$; trying $|e_{n+1}| \approx K|e_n|^q$ gives $q^2 = q + 1$.) Per step it is slower than Newton, but it needs only one new function evaluation per step, against Newton's two ($f$ and $f'$), so per function evaluation it is often faster.

**Stopping criteria.** Stop when the step $|x_{n+1} - x_n|$ is small relative to $|x_{n+1}|$, or when $|f(x_n)|$ is small, or after a maximum number of iterations, and prefer a combination. A pure absolute tolerance such as $|x_{n+1} - x_n| < 10^{-20}$ may never be met if the root is near $10^3$, where doubles are spaced about $10^{-13}$ apart. Here is a careful implementation of both methods:

```python
import math

def bisect(f, a, b, tol):
    """Find a root of f in [a, b], given f(a) and f(b) of opposite signs."""
    fa = f(a)
    assert fa * f(b) < 0, "need a sign change"
    steps = 0
    while b - a > tol:
        m = a + (b - a) / 2          # safer than (a + b) / 2 near overflow
        fm = f(m)
        if fa * fm <= 0:
            b = m
        else:
            a, fa = m, fm
        steps += 1
    return a + (b - a) / 2, steps

def newton(f, df, x, tol=1e-15, max_steps=50):
    for k in range(max_steps):
        step = f(x) / df(x)
        x -= step
        if abs(step) <= tol * abs(x):
            return x, k + 1
    raise RuntimeError("no convergence")

f = lambda x: x * x - 2
print(bisect(f, 1.0, 2.0, 1e-6))
print(newton(f, lambda x: 2 * x, 1.0))
print(math.sqrt(2))
```

It prints `(1.4142136573791504, 20)`, `(1.414213562373095, 6)` and `1.4142135623730951`. Bisection needed 20 steps for 6 digits; Newton needed 6 steps for 16. Notice that Newton's final answer differs from `math.sqrt(2)` in the last digit: one ulp. In floating point the iteration settles within an ulp or so of the root, whereas IEEE 754 requires `sqrt` to be **correctly rounded**.

# Numerical differentiation and the step-size trade-off
To approximate $f'(x)$ from values of $f$, use a **difference quotient**. Taylor's theorem gives
$$\frac{f(x + h) - f(x)}{h} = f'(x) + \frac{h}{2}f''(\xi)$$
for some $\xi \in (x, x + h)$, so the **forward difference** has **truncation error** $\frac{h}{2}|f''|$, first order in $h$. Mathematics says: let $h \to 0$. Floating point says: do not.

**The rounding error.** $f(x + h)$ and $f(x)$ are each computed with relative error about $u$, so their difference carries an absolute error of about $2u|f(x)|$, and dividing by $h$ gives a rounding error of about $\frac{2u|f(x)|}{h}$, which **grows** as $h$ shrinks. (This is catastrophic cancellation again: $f(x + h) \approx f(x)$.) The total error is roughly
$$E(h) = \frac{M}{2}h + \frac{2u|f(x)|}{h}, \qquad M = |f''(x)|.$$
Minimise by calculus: $E'(h) = \frac{M}{2} - \frac{2u|f|}{h^2} = 0$ gives
$$h^* = 2\sqrt{\frac{u|f(x)|}{M}}, \qquad E(h^*) = 2\sqrt{u|f(x)|M}.$$
With $|f| \approx M$, $h^* \approx 2\sqrt u \approx 2 \times 10^{-8}$ and the best achievable error is about $10^{-8}$: **half the digits are lost** however carefully $h$ is chosen.

::: viz plot x=-16:0 y=-12:1 | The base-10 logarithm of the total error of a forward difference, plotted against the base-10 logarithm of the step h, for |f| = 1 and |f''| = M. The left branch (slope -1) is rounding error; the right branch (slope +1) is truncation error. With M = 1, find the minimum near log10 h = -7.7, where the error is about 2 times 10 to the -8. Drag M up to 100: the best h shrinks and the best error grows, but it never gets far below 10 to the -8.
y = log(M/2*10^x + 2*1.1*10^(-16)/10^x)
param M = 1 [0.01, 100]
:::

**The central difference** cancels the even terms of the Taylor series:
$$\frac{f(x + h) - f(x - h)}{2h} = f'(x) + \frac{h^2}{6}f'''(\xi),$$
second order in $h$. Balancing $\frac{h^2}{6}M_3$ against $\frac{u|f|}{h}$ gives an optimal $h \approx \left(\frac{3u|f|}{M_3}\right)^{1/3} \approx 7 \times 10^{-6}$ and a best error of a few times $10^{-11}$: two thirds of the digits survive. Higher-order formulas do better still, and **automatic differentiation** (used by every machine learning framework) avoids differencing altogether, giving derivatives exact to rounding.

Measured errors for $f = \exp$ at $x = 1$, where $f' = e$, confirm the theory:

| $h$ | forward error | central error |
|---|---|---|
| $10^{-2}$ | $1.4 \times 10^{-2}$ | $4.5 \times 10^{-5}$ |
| $10^{-4}$ | $1.4 \times 10^{-4}$ | $4.5 \times 10^{-9}$ |
| $10^{-5}$ | $1.4 \times 10^{-5}$ | $5.9 \times 10^{-11}$ |
| $10^{-8}$ | $6.6 \times 10^{-9}$ | $6.6 \times 10^{-9}$ |
| $10^{-10}$ | $1.5 \times 10^{-6}$ | $6.7 \times 10^{-7}$ |
| $10^{-12}$ | $4.3 \times 10^{-4}$ | $2.1 \times 10^{-4}$ |

The forward error falls tenfold per tenfold decrease in $h$ until about $h = 10^{-8}$, then rises; the central error falls a hundredfold per step until about $10^{-5}$, then rises. Both turning points match the formulas.

# Numerical integration
To approximate $I = \int_a^b f(x)\,dx$, split $[a, b]$ into $n$ strips of width $h = \frac{b - a}{n}$ with nodes $x_i = a + ih$.

**The trapezium rule** replaces $f$ on each strip by the straight line through its endpoints:
$$T_n = h\left[\tfrac12 f(x_0) + f(x_1) + \cdots + f(x_{n-1}) + \tfrac12 f(x_n)\right].$$

*Error on one strip.* Take the strip $[0, h]$ and the linear interpolant $p$ with $p(0) = f(0)$, $p(h) = f(h)$. The interpolation error is $f(x) - p(x) = \frac12 f''(\eta_x)\,x(x - h)$ (the standard interpolation remainder: apply Rolle's theorem twice to $f - p - Kx(x - h)$). Since $x(x - h) \le 0$ on the strip, it does not change sign, and the integral mean value theorem gives
$$\int_0^h (f - p)\,dx = \tfrac12 f''(\eta)\int_0^h x(x - h)\,dx = -\frac{h^3}{12}f''(\eta).$$
Summing over $n$ strips, the errors add up to $-\frac{(b - a)h^2}{12}f''(\bar\eta)$ for some $\bar\eta$ (the average of the $f''$ values lies between their minimum and maximum). So the trapezium rule's error is $O(h^2)$: **halving $h$ divides the error by about 4**.

**Simpson's rule** (for even $n$) fits a parabola through each pair of strips:
$$S_n = \frac{h}{3}\left[f(x_0) + 4f(x_1) + 2f(x_2) + 4f(x_3) + \cdots + 4f(x_{n-1}) + f(x_n)\right],$$
with error $-\frac{(b - a)h^4}{180}f^{(4)}(\eta)$: $O(h^4)$, so **halving $h$ divides the error by about 16**. A surprise: Simpson integrates cubics exactly, one degree more than the parabola it fits, because the error term involves the fourth derivative. (The symmetric placement of the middle node cancels the cubic term.)

**Richardson extrapolation** links the two: since $T_n$ has error $\approx Ch^2$, the combination $\frac{4T_{2n} - T_n}{3}$ cancels the $h^2$ term, and it equals $S_{2n}$ exactly. Repeating the idea gives **Romberg integration**. This "cancel the leading error term" trick is general: it works for differentiation formulas and ODE solvers too.

For $\int_0^1 e^x\,dx = e - 1$:

| $n$ | trapezium error | Simpson error |
|---|---|---|
| 2 | $3.56 \times 10^{-2}$ | $5.79 \times 10^{-4}$ |
| 4 | $8.94 \times 10^{-3}$ | $3.70 \times 10^{-5}$ |
| 8 | $2.24 \times 10^{-3}$ | $2.33 \times 10^{-6}$ |
| 16 | $5.59 \times 10^{-4}$ | $1.46 \times 10^{-7}$ |

The trapezium errors fall by factors of about 4, the Simpson errors by about 16, exactly as the error terms predict.

# Beyond: linear systems and differential equations
Two further topics complete a first course, and both reuse the ideas above.

**Gaussian elimination needs pivoting.** Solve $\begin{pmatrix}10^{-20} & 1\\ 1 & 1\end{pmatrix}\begin{pmatrix}x_1\\ x_2\end{pmatrix} = \begin{pmatrix}1\\ 2\end{pmatrix}$, whose solution is very close to $x_1 = x_2 = 1$. Eliminating with the tiny pivot $10^{-20}$ uses the multiplier $10^{20}$: the second row becomes $(1 - 10^{20})x_2 = 2 - 10^{20}$, both sides round to $-10^{20}$, so $x_2 = 1$, and then $x_1 = \frac{1 - x_2}{10^{-20}} = 0$. Completely wrong, although the matrix is perfectly well conditioned ($\kappa \approx 2.6$). Swapping the rows first (**partial pivoting**: use the largest available entry in the column as pivot) keeps multipliers at most 1 in size and gives $x_1 = x_2 = 1$. Gaussian elimination with partial pivoting is backward stable in practice, which is why every linear algebra library uses it; the remaining inaccuracy is governed by $\kappa(A)$.

**Euler's method for ODEs.** To solve $y' = F(t, y)$ with $y(t_0) = y_0$, step forward along the tangent: $y_{k+1} = y_k + hF(t_k, y_k)$. Each step makes a local error of $O(h^2)$ (Taylor), and $\frac{T}{h}$ steps accumulate a **global** error of $O(h)$. For $y' = y$, $y(0) = 1$, ten steps of $h = 0.1$ give $1.1^{10} \approx 2.5937$ against $e \approx 2.7183$, an error of $0.1245$; twenty steps of $h = 0.05$ give an error of $0.0650$, about half, confirming first order. Runge–Kutta methods (RK4 is fourth order) cancel more error terms, in the spirit of Simpson's rule.

These are introductions: the full treatment belongs to the linear algebra unit and to later courses on scientific computing.

# How numerical methods are assessed at university
University questions on this material fall into recognisable types.

- **Representation.** Decode a bit pattern (split into fields, apply the bias, check for the special cases first: exponent all zeros or all ones), encode a decimal (convert to binary, normalise, round to the available bits with ties to even), or count and space the numbers of a toy system. Method: write the formula $(-1)^s \times 1.f \times 2^{E - \text{bias}}$ and fill it in; show the rounding step explicitly.
- **Error analysis with the standard model.** Replace every operation by $(x \circ y)(1 + \delta_i)$, expand, drop products of $\delta$s (or bound them with $\gamma_n$), and collect. State whether your bound is relative or absolute.
- **Spot and fix cancellation.** Identify the subtraction of nearly equal computed quantities, then rearrange (conjugate, identity, Vieta, series) and justify why the new form has no cancellation.
- **Conditioning versus stability.** Compute $\kappa = |xf'(x)/f(x)|$; say whether loss of accuracy is the problem's fault (large $\kappa$) or the algorithm's (large backward error), and use forward error $\lesssim \kappa \times$ backward error.
- **Iterative methods.** Prove convergence with the mean value theorem (fixed-point) or Taylor's theorem (Newton), find the order and rate, count bisection steps with $\lceil\log_2\frac{b-a}{\tau}\rceil$, and design stopping criteria.
- **Step-size and order questions.** Write total error as truncation plus rounding, minimise, and quote the optimal $h$ and error. For quadrature, derive the error term or use it to predict the effect of halving $h$.
- **Programming tasks.** Cambridge and MIT problem sets often ask you to implement a method and **observe** its convergence: log the error, plot it on log scales, and check the slope against the theory. Always compare against a high-precision reference (`fractions`, `decimal` or `mpmath` in Python).

Cambridge's Numerical Methods questions typically combine a representation part, an error-analysis part and an iteration part; MIT 18.335 problem sets go further into backward stability proofs.

# Worked examples
::: example d1 | Decoding and encoding binary32
(a) Decode the binary32 bit pattern with hexadecimal value 41460000. (b) Encode $-0.75$ as a binary32 bit pattern. (c) State the largest finite binary32 number and the binary32 unit roundoff.
--- solution
(a) In binary, $41460000 = 0100\,0001\,0100\,0110\,0000\ldots$. Sign bit 0 (positive). Exponent field: the next 8 bits, $1000\,0010 = 130$, so the exponent is $130 - 127 = 3$. Fraction: the remaining 23 bits, $100\,0110\,0000\ldots$, so the significand is $1.100011_2 = 1 + \frac12 + \frac1{32} + \frac1{64} = 1.546875$. Value: $1.546875 \times 2^3 = 12.375$.

(b) $0.75 = 0.11_2 = 1.1_2 \times 2^{-1}$. Sign 1. Exponent field $-1 + 127 = 126 = 0111\,1110$. Fraction $1000\ldots0$ (23 bits). Bits: $1\,01111110\,1000\ldots0$, which groups as $1011\,1111\,0100\,0000\ldots$, hexadecimal BF400000.

(c) Largest finite: exponent field $254$ (255 is reserved), exponent $127$, significand $2 - 2^{-23}$, value $(2 - 2^{-23}) \times 2^{127} \approx 3.403 \times 10^{38}$. Unit roundoff $u = 2^{-24} \approx 5.96 \times 10^{-8}$, so single precision carries about 7 significant decimal digits.
:::

::: example d2 | Why 0.1 + 0.2 is not 0.3
Using the standard model and the exact stored values, explain why `0.1 + 0.2 == 0.3` is false in double precision, and bound the relative error of the computed sum compared with the real number 0.3.
--- solution
The stored values are $\hat a = 0.1000000000000000055511\ldots$, $\hat b = 0.2000000000000000111022\ldots$ and $\hat c = 0.2999999999999999888978\ldots$ (the double nearest to 0.3). Each is within relative error $u = 2^{-53}$ of the decimal it represents.

The exact sum $\hat a + \hat b = 0.3000000000000000166533\ldots$ lies in $[0.25, 0.5)$, where doubles are spaced $2^{-2-52} = 2^{-54} \approx 5.55 \times 10^{-17}$ apart. Its neighbours are $\hat c$ and $\hat c + 2^{-54} = 0.3000000000000000444089\ldots$. The exact sum is $2.776 \times 10^{-17}$ above $\hat c$ and $2.776 \times 10^{-17}$ below the next double: a tie, at exactly half the gap. Round to nearest, ties to even, picks the neighbour whose last bit is 0, which here is the upper one, $0.30000000000000004440\ldots$ So the computed sum is not $\hat c$, and the comparison is false.

Relative error against 0.3: $\frac{4.44 \times 10^{-17}}{0.3} \approx 1.48 \times 10^{-16}$, about $1.33u$. The bound from the model: the inputs carry relative errors at most $u$ each, so $\hat a + \hat b = 0.3(1 + \eta)$ with $|\eta| \le u$, and the addition adds a factor $(1 + \delta)$, $|\delta| \le u$, giving a total relative error at most about $2u \approx 2.2 \times 10^{-16}$. The observed $1.48 \times 10^{-16}$ is within the bound.
:::

::: example d2 | A stable quadratic solver
Find both roots of $x^2 - 10^8x + 1 = 0$ to full double precision. Show what the textbook formula gives for the small root, explain the failure, and give the stable method.
--- solution
Here $a = 1$, $b = -10^8$, $c = 1$, and the discriminant is $b^2 - 4ac = 10^{16} - 4$. Its square root is about $10^8 - 2 \times 10^{-8}$; in doubles near $10^8$ the spacing is $2^{26 - 52} = 2^{-26} \approx 1.5 \times 10^{-8}$, so the computed square root is $10^8$ minus a whole number of these gaps, and the error is comparable to the quantity we want.

Textbook small root: $\frac{10^8 - \sqrt{10^{16} - 4}}{2}$. In Python this gives $7.450580596923828 \times 10^{-9} = 2^{-27}$, half of one ulp at $10^8$: the result consists entirely of rounding error, 25% wrong.

Diagnosis: the subtraction of two nearly equal computed numbers (catastrophic cancellation); the inputs carried rounding error of relative size $u$, amplified by $\frac{|a| + |b|}{|a - b|} \approx \frac{2 \times 10^8}{2 \times 10^{-8}} = 10^{16}$.

Stable method: since $b < 0$, the large root adds magnitudes, $x_+ = \frac{10^8 + \sqrt{10^{16} - 4}}{2} = 10^8$ (to full precision: the exact value is $10^8 - 10^{-8}$, which rounds to $10^8$). By Vieta, $x_+x_- = \frac{c}{a} = 1$, so $x_- = \frac{1}{x_+} = 1.0 \times 10^{-8}$, correct to all 16 digits (the exact root is $10^{-8} + 10^{-24} + \cdots$). No subtraction of close quantities occurs anywhere.
:::

::: example d3 | Newton's method: order and rate
(a) Show that Newton's method for $f(x) = x^2 - c$ ($c > 0$) is $x_{n+1} = \frac12(x_n + \frac{c}{x_n})$. (b) Show that $e_{n+1} = \frac{e_n^2}{2x_n}$ exactly, and deduce that for any $x_0 > 0$ the iterates converge to $\sqrt c$, and are all at least $\sqrt c$ from $x_1$ onwards. (c) For $c = 2$, $x_0 = 1$, give the limit of $\frac{e_{n+1}}{e_n^2}$ and check it against the table in the lesson.
--- solution
(a) $f'(x) = 2x$, so $x_{n+1} = x_n - \frac{x_n^2 - c}{2x_n} = \frac{2x_n^2 - x_n^2 + c}{2x_n} = \frac12\left(x_n + \frac{c}{x_n}\right)$.

(b) With $r = \sqrt c$ and $e_n = x_n - r$:
$$e_{n+1} = \frac{x_n^2 + c}{2x_n} - r = \frac{x_n^2 - 2rx_n + r^2}{2x_n} = \frac{(x_n - r)^2}{2x_n} = \frac{e_n^2}{2x_n}.$$
If $x_n > 0$, then $e_{n+1} \ge 0$, so $x_{n+1} \ge r$ for every $n \ge 0$: from $x_1$ on, all iterates are at least $r$. For $n \ge 1$, $x_n \ge r > 0$, so $0 \le e_n = x_n - r \le x_n$, and therefore
$$e_{n+1} = e_n \cdot \frac{e_n}{2x_n} \le e_n \cdot \frac{x_n}{2x_n} = \frac{e_n}{2}.$$
The errors at least halve each step, so $e_n \to 0$ and $x_n \to \sqrt c$. (Global convergence from any positive start is special to this $f$.)

(c) $\frac{e_{n+1}}{e_n^2} = \frac{1}{2x_n} \to \frac{1}{2\sqrt2} \approx 0.35355$. This agrees with the general formula $\frac{f''(r)}{2f'(r)} = \frac{2}{4\sqrt2}$ and with the table's ratios $0.5, 0.3333, 0.3529, 0.35353, 0.353553$, which are exactly $\frac{1}{2x_{n-1}}$ for $x_{n-1} = 1, 1.5, 1.41\overline{6}, \ldots$
:::

::: example d3 | Choosing the step for a forward difference
You approximate $f'(1)$ for $f(x) = e^x$ by $\frac{f(1 + h) - f(1)}{h}$ in double precision. (a) Derive the total error model and the optimal $h$. (b) Predict the smallest achievable error and compare with the measured errors $1.4 \times 10^{-5}$ at $h = 10^{-5}$, $6.6 \times 10^{-9}$ at $h = 10^{-8}$ and $1.5 \times 10^{-6}$ at $h = 10^{-10}$. (c) What would you use instead to do better?
--- solution
(a) Truncation: Taylor gives $\frac{f(1 + h) - f(1)}{h} - f'(1) = \frac{h}{2}f''(\xi) \approx \frac{h}{2}e$. Rounding: each function value has absolute error up to about $u e$, so the difference has error up to about $2ue$, and after dividing by $h$, about $\frac{2ue}{h}$. Total $E(h) \approx \frac{eh}{2} + \frac{2ue}{h}$. Setting $E'(h) = \frac e2 - \frac{2ue}{h^2} = 0$ gives $h^* = 2\sqrt u = 2 \times 2^{-26.5} \approx 2.1 \times 10^{-8}$.

(b) $E(h^*) = \frac{e h^*}{2} + \frac{2ue}{h^*} = 2e\sqrt u \approx 2 \times 2.718 \times 1.05 \times 10^{-8} \approx 5.7 \times 10^{-8}$ as an upper estimate; actual rounding errors are usually smaller than the worst case, so errors of order $10^{-8}$ are expected near $h = 10^{-8}$. Measured: at $h = 10^{-5}$ the truncation term $\frac{e}{2}10^{-5} = 1.36 \times 10^{-5}$ matches $1.4 \times 10^{-5}$; at $h = 10^{-8}$ the error $6.6 \times 10^{-9}$ is near the minimum; at $h = 10^{-10}$ rounding dominates, $1.5 \times 10^{-6}$, the same order as the worst-case $\frac{2ue}{h} \approx 6 \times 10^{-6}$. The data show the predicted V shape.

(c) Use the central difference (best error a few times $10^{-11}$ near $h \approx 10^{-5}$; measured $5.9 \times 10^{-11}$), Richardson extrapolation for higher order, or, best of all, automatic differentiation or the exact derivative, which avoid cancellation entirely.
:::

::: stretch | Sterbenz's lemma: when subtraction is exact
(a) Let $x$ and $y$ be positive binary floating-point numbers with precision $p$ (no exponent limits) and $\frac{y}{2} \le x \le 2y$. Prove that $x - y$ is exactly representable, so floating-point subtraction returns it with no error at all.

(b) Explain how this reconciles with catastrophic cancellation, and why the step $c = (t - s) - y$ in Kahan summation can recover lost bits.

(c) Show by an example in the toy system with $p = 3$ that the hypothesis cannot be weakened to $\frac{y}{4} \le x \le 4y$.
--- solution
(a) Without loss of generality $x \ge y$ (otherwise swap roles and negate), so $y \le x \le 2y$ and $0 \le x - y \le y$. Write $y = M_y 2^{e}$ with $M_y$ an integer, $2^{p-1} \le M_y < 2^p$ (the significand scaled to an integer), so $e$ is the exponent of the last place of $y$. Since $x \ge y$, the exponent of $x$ is at least that of $y$, so $x$ is also an integer multiple of $2^{e}$: $x = M_x 2^{e}$ with $M_x$ an integer. Then $x - y = (M_x - M_y)2^{e}$, an integer multiple of $2^{e}$, and $0 \le M_x - M_y = \frac{x - y}{2^e} \le \frac{y}{2^e} = M_y < 2^p$. An integer below $2^p$ times a power of 2 is a $p$-bit floating-point number, so $x - y$ is representable and correct rounding returns it exactly. $\blacksquare$

(b) Cancellation is "catastrophic" only because the **inputs** were already wrong; the subtraction is exact (by this lemma) and simply reveals the earlier errors. In Kahan's algorithm, $t = \mathrm{fl}(s + y)$ with $|y| \ll |s|$ is close to $s$, so $t$ and $s$ satisfy Sterbenz's hypothesis and $t - s$ is computed exactly: it is precisely the part of $y$ that made it into $t$. Subtracting $y$ then gives minus the lost part (exactly, under standard conditions), which is carried into the next step.

(c) Take $p = 3$, $y = 1.75 = 1.11_2$ and $x = 7 = 1.11_2 \times 2^2$, so $x = 4y$. Then $x - y = 5.25 = 101.01_2$, which needs 5 significant bits and is not representable with 3 (its neighbours are 5 and 6). So the exact difference must be rounded: subtraction is no longer exact when $x$ and $y$ differ by more than a factor of 2.
:::

# Common mistakes
- **Testing floats with `==`.** Use a tolerance that is relative (and absolute near zero), such as `math.isclose`.
- **Confusing machine epsilon with unit roundoff.** $\varepsilon_{\text{mach}} = 2^{-52}$ is the gap after 1; $u = 2^{-53}$ is the maximum relative rounding error. Say which you mean.
- **Forgetting the hidden bit or the bias** when decoding, or applying the normalised formula to a subnormal (whose exponent is $1 - \text{bias}$ and whose leading bit is 0).
- **Blaming the subtraction for cancellation.** The subtraction is exact or nearly so; the damage was done earlier, when the inputs were rounded.
- **Blaming the algorithm for ill-conditioning** (or the reverse). Compute $\kappa$ first.
- **Shrinking $h$ without limit** in a difference quotient. Below the optimal $h$, rounding error grows like $\frac{1}{h}$.
- **Using absolute stopping tolerances below the spacing of floats** near the root, so the loop never ends; or stopping on a small step when $f'$ is tiny and the root is far away.
- **Assuming Newton always converges.** It needs a good start and a simple root; check for cycles and divergence, and fall back to bisection.
- **Eliminating without pivoting.** Tiny pivots create huge multipliers and destroy accuracy even for well-conditioned matrices.
- **Using binary floating point for currency.** Use integers or decimal arithmetic.

# Exam technique
- **For bit patterns, write the fields out with their widths** before computing anything, and check the special cases (exponent all 0s or all 1s) first.
- **In error analysis, introduce one $\delta_i$ per operation**, state $|\delta_i| \le u$, and keep only first-order terms unless asked for a rigorous bound (then use $\gamma_n = \frac{nu}{1 - nu}$).
- **When asked "why is this inaccurate?"**, answer in two parts: conditioning (compute $\kappa$) and stability (where does the algorithm lose digits?).
- **For rearrangements, show the identity and say explicitly** that the new form involves no subtraction of nearly equal computed quantities.
- **For convergence proofs, cite the theorem you use** (intermediate value, mean value, Taylor with Lagrange remainder) and check its hypotheses: continuity, differentiability, $f'(r) \ne 0$, $|g'| \le L < 1$ on an interval mapped into itself.
- **Quote orders with the evidence**: "halving $h$ divided the error by 3.99, consistent with second order".
- **Give numerical answers with an error estimate**, and to a sensible number of significant figures: doubles carry about 16, singles about 7.

# Board notes
- **Cambridge** teaches this in Part IA *Numerical Methods* (integer and floating-point representation, the IEEE standard and its special values, error measures and numerical differentiation, iteration and Newton's method, Gaussian elimination and decompositions, function evaluation by Taylor, Chebyshev and CORDIC, simulation and adaptive methods). The older Part IB course *Floating-Point Computation* covered the same IEEE material with more on error analysis; its slides remain an excellent free source.
- **MIT 18.335J** (graduate numerical methods, also taken by strong undergraduates) begins with floating point, summation and backward stability in its first lectures before moving to numerical linear algebra; 18.330 is the undergraduate introduction, covering root finding, interpolation, quadrature and ODEs.
- **Notation varies.** Some texts write $\epsilon$ or $\mathrm{eps}$ for the unit roundoff, others for the gap after 1; some write the significand as $0.d_1d_2\ldots$ (so exponents shift by one). Check the convention and state yours.
- **Languages differ.** Python floats are always binary64; C and Java have `float` (binary32) and `double`; JavaScript has only binary64 numbers (plus `BigInt`); GPUs commonly use binary32, binary16 and bfloat16.
- **A-level link.** OCR H446 and AQA 7517 Computer Science cover normalised floating point in two's complement with a fixed-size mantissa and exponent; university courses move to the IEEE format, with sign-magnitude significands, biased exponents, subnormals and special values.

# Connections
- **Single-variable calculus and series**: Taylor's theorem with remainder drives every error term here (Newton, difference quotients, quadrature, Euler).
- **Real analysis**: the intermediate value theorem (bisection), the mean value theorem (contraction mappings), and orders of convergence of sequences.
- **Information theory and entropy** (this unit): a float is a code with a fixed budget of 64 bits; floating point spends them on relative rather than absolute precision.
- **Linear algebra (MIT 18.06 unit)**: condition numbers of matrices, pivoting, and the stability of elimination and least squares.
- **Computer architecture**: floating-point units, fused multiply-add, vector instructions, and the cost of subnormals.
- **Machine learning**: mixed-precision training (bfloat16 and binary16), loss scaling to avoid underflow, the log-sum-exp trick to avoid overflow.
- **Graphics and computational geometry**: robust predicates (is this point left of that line?) need exact or adaptive arithmetic to avoid inconsistent answers.

# Summary
- A floating-point system $F(\beta, p, e_{\min}, e_{\max})$ is a finite set with uniform **relative** spacing; $\varepsilon_{\text{mach}} = \beta^{1-p}$ and the unit roundoff $u = \frac12\beta^{1-p}$ ($2^{-53}$ for doubles).
- IEEE 754 binary64 has 1 sign bit, 11 exponent bits (bias 1023) and 52 fraction bits with a hidden 1; it adds subnormals, signed zeros, infinities and NaNs, and requires correctly rounded basic operations (round to nearest, ties to even, by default).
- Standard model: $\mathrm{fl}(x \circ y) = (x \circ y)(1 + \delta)$, $|\delta| \le u$. Decimal inputs such as 0.1 are already rounded.
- Catastrophic cancellation amplifies earlier errors by $\frac{|a| + |b|}{|a - b|}$; rearrange to avoid subtracting nearly equal computed values (stable quadratic formula, $2\sin^2\frac x2$, `expm1`, `log1p`).
- Conditioning ($\kappa = |xf'/f|$) belongs to the problem, stability to the algorithm; forward error $\lesssim \kappa \times$ backward error.
- Recursive summation errors grow like $(n - 1)u\sum|x_i|$; Kahan summation removes the dependence on $n$; `math.fsum` is exact.
- Bisection: linear, ratio $\frac12$, $\lceil\log_2\frac{b-a}{\tau}\rceil$ steps, never fails. Fixed-point: linear with rate $|g'(r)|$. Newton: quadratic, $e_{n+1}/e_n^2 \to \frac{f''(r)}{2f'(r)}$, needs a good start and a simple root. Secant: order $\varphi \approx 1.618$.
- Forward differences: best $h \approx 2\sqrt u$, best error about $10^{-8}$; central differences: best $h \approx 10^{-5}$, best error a few times $10^{-11}$.
- Trapezium rule error $O(h^2)$, Simpson's rule $O(h^4)$ (exact for cubics); Richardson extrapolation cancels leading error terms.

# Sources
- University of Cambridge, Computer Science Tripos Part IA, *Numerical Methods* (course page 2015–16, Dr David Greaves): syllabus covering integer and floating-point representation, the IEEE standard, error measures and numerical differentiation, iteration and Newton's method, Gaussian elimination. https://www.cl.cam.ac.uk/teaching/1516/NumMethods
- University of Cambridge, Part IB *Floating-Point Computation* (Alan Mycroft), lecture slides 2012–13: IEEE formats, special values, error analysis, iteration and condition numbers. https://www.cl.cam.ac.uk/teaching/1213/FPComp/fpcomp12slides.pdf
- David Goldberg, *What Every Computer Scientist Should Know About Floating-Point Arithmetic* (ACM Computing Surveys, 1991), reprinted as Appendix D of Oracle's Numerical Computation Guide: rounding error, guard digits, Sterbenz-type exactness results, the IEEE standard and cancellation. https://docs.oracle.com/cd/E19957-01/806-3568/ncg_goldberg.html
- MIT OpenCourseWare 18.335J *Introduction to Numerical Methods* (Spring 2019, Steven G. Johnson): Lecture 1 (Newton's method for root-finding), Lecture 2 (floating-point arithmetic), Lecture 3 (floating-point summation and backwards stability). https://ocw.mit.edu/courses/18-335j-introduction-to-numerical-methods-spring-2019/
- MIT OpenCourseWare 18.330 *Introduction to Numerical Analysis* (Spring 2004), lecture notes on root finding, interpolation and quadrature. https://ocw.mit.edu/courses/18-330-introduction-to-numerical-analysis-spring-2004/pages/lecture-notes
- 3Blue1Brown, *Essence of Calculus* (this unit's catalogue), for the Taylor series intuition behind every error term.
- N. J. Higham, *Accuracy and Stability of Numerical Algorithms* (2nd edition, SIAM, 2002), Chapters 1 to 4, the standard reference for the standard model, the $\gamma_n$ lemma and summation error bounds (not free; cited for the results quoted).
- All numerical values in this lesson (stored values of 0.1, 0.2 and 0.3, the bit-field program's output, the quadratic roots, the Newton table with 60-digit arithmetic, difference-quotient and quadrature errors, the summation results, the pivoting example, the matrix condition number and Euler's method) were computed in Python 3.13 with `struct`, `decimal`, `fractions`, `numpy` and `mpmath`, and every program in the lesson was run as printed.

# Retrieval
Q: What are the unit roundoff and machine epsilon for IEEE binary64?
A: $u = 2^{-53} \approx 1.11 \times 10^{-16}$ (maximum relative rounding error); $\varepsilon_{\text{mach}} = 2^{-52} \approx 2.22 \times 10^{-16}$ (gap between 1 and the next double).

Q: How are the 64 bits of a double divided, and what is the exponent bias?
A: 1 sign bit, 11 exponent bits, 52 fraction bits (plus a hidden leading 1, so precision 53); bias 1023.

Q: What value does a binary64 subnormal with fraction $f$ represent?
A: $(-1)^s \times 0.f \times 2^{-1022}$: exponent $1 - \text{bias}$, no hidden 1.

Q: State the standard model of floating-point arithmetic.
A: $\mathrm{fl}(x \circ y) = (x \circ y)(1 + \delta)$ with $|\delta| \le u$, for $+, -, \times, \div$, barring overflow and underflow.

Q: What is the default IEEE rounding mode?
A: Round to nearest, ties to even (on an exact tie, choose the neighbour whose last bit is 0).

Q: Relative condition number of $f$ at $x$?
A: $\kappa = \left|\frac{x f'(x)}{f(x)}\right|$.

Q: How do forward error, backward error and conditioning relate?
A: Relative forward error $\lesssim \kappa \times$ relative backward error.

Q: What is the stable way to get the small root of $x^2 - 10^8x + 1 = 0$?
A: Compute the large root with the sign that adds magnitudes, then use Vieta: $x_- = \frac{c}{a\,x_+}$.

Q: Error bound for recursive summation of $n$ numbers?
A: $|\hat s - s| \le \gamma_{n-1}\sum|x_i| \approx (n - 1)u\sum|x_i|$.

Q: Order of convergence of bisection, Newton and secant?
A: Linear (ratio $\frac12$), quadratic, and $\varphi = \frac{1 + \sqrt5}{2} \approx 1.618$.

Q: Optimal step and best error for a forward difference in double precision (with $|f| \approx |f''|$)?
A: $h \approx 2\sqrt u \approx 2 \times 10^{-8}$; error about $10^{-8}$.

Q: Error orders of the trapezium and Simpson rules?
A: $O(h^2)$ and $O(h^4)$: halving $h$ divides the error by about 4 and 16.

Q: Why does Gaussian elimination use partial pivoting?
A: Choosing the largest pivot keeps multipliers at most 1, preventing tiny pivots from swamping the other entries; with it, elimination is backward stable in practice.

# Questions
::: q mcq d1 id=nmf-01 sec=1 kind=detail
What caused the Vancouver Stock Exchange index to fall to about 520 when it should have been about 1098?
- [ ] Overflow when converting a 64-bit float to a 16-bit integer.
- [x] Repeated truncation (always rounding down) to three decimal places, so the small errors all had the same sign.
- [ ] The representation error of 0.1 in a 24-bit fixed-point register.
- [ ] Catastrophic cancellation in the quadratic formula.
--- explanation
Truncating thousands of times a day loses on average half a unit in the last place each time, always downwards, so the bias accumulates. The overflow describes Ariane 5, and the 0.1 representation error the Patriot missile clock; the quadratic formula has nothing to do with any of the three.
:::

::: q numeric d1 id=nmf-02 sec=2 answer=33 tol=0
How many numbers, including zero, are in the normalised binary floating-point system with precision $p = 3$, $e_{\min} = -1$ and $e_{\max} = 2$ (no subnormals)?
--- explanation
$2(\beta - 1)\beta^{p-1}(e_{\max} - e_{\min} + 1) + 1 = 2 \cdot 1 \cdot 4 \cdot 4 + 1 = 33$: 16 positive, 16 negative, and zero.
:::

::: q mcq d2 id=nmf-03 sec=2
In a binary floating-point system with precision $p$, how does the gap between consecutive numbers change as you pass from $[2^{e}, 2^{e+1})$ to $[2^{e+1}, 2^{e+2})$?
- [ ] It stays the same.
- [x] It doubles, while the gap relative to the size of the numbers stays roughly the same.
- [ ] It halves.
- [ ] It grows by a factor of $2^p$.
--- explanation
The gap in $[2^e, 2^{e+1})$ is $2^{e+1-p}$, and in the next binade it is $2^{e+2-p}$, twice as large. Relative spacing stays between $2^{-p}$ and $2^{1-p}$, which is the point of floating point. Constant absolute spacing describes fixed point.
:::

::: q numeric d2 id=nmf-04 sec=2 answer=2.2737e-13 tol=1e-17
What is $\mathrm{ulp}(1024)$ in IEEE binary64, the gap from 1024 to the next larger double? Give the answer in decimal.
--- explanation
$1024 = 2^{10}$, so the gap is $2^{10 - 52} = 2^{-42} \approx 2.2737 \times 10^{-13}$, which is what `math.ulp(1024.0)` returns.
:::

::: q numeric d1 id=nmf-05 sec=3 answer=-5 tol=0
Decode the binary32 bit pattern with hexadecimal value C0A00000.
--- explanation
$C0A00000 = 1100\,0000\,1010\,0000\ldots$: sign 1; exponent field $1000\,0001 = 129$, so exponent 2; fraction $0100\ldots$, significand $1.01_2 = 1.25$. Value $-1.25 \times 4 = -5$.
:::

::: q mcq d2 id=nmf-06 sec=3 kind=detail
Which statement about IEEE 754 special values is correct?
- [ ] $+0$ and $-0$ compare unequal.
- [ ] NaN is the result of dividing a positive number by zero.
- [x] A NaN compares unequal to every value, including itself, so `x != x` is true exactly when `x` is a NaN.
- [ ] Subnormal numbers use the exponent $0 - \text{bias}$ with a hidden leading 1.
--- explanation
NaN is unordered, so even `x == x` is false for it. $+0 == -0$ is true (they differ only in operations such as $1/x$). A positive number divided by zero gives $+\infty$; NaN arises from $0/0$, $\infty - \infty$ and similar. Subnormals use exponent $1 - \text{bias}$ and a leading 0.
:::

::: q mcq d2 id=nmf-07 sec=3 kind=detail
What is the main reason IEEE 754 includes subnormal numbers (gradual underflow)?
- [ ] To make arithmetic on very small numbers faster.
- [ ] To increase the precision of every number near zero to 53 bits.
- [x] To guarantee that $x - y = 0$ only when $x = y$, by filling the gap between 0 and the smallest normalised number.
- [ ] To represent infinity.
--- explanation
Without subnormals, two distinct tiny numbers could have a difference that underflows to 0. Subnormals fill the gap with evenly spaced values, at the cost of fewer significant bits (not more), and on some hardware they are slower, not faster. Infinity has its own encoding.
:::

::: q numeric d2 id=nmf-08 sec=4 answer=1.1102e-16 tol=1e-19
What is the unit roundoff $u$ of IEEE binary64, in decimal?
--- explanation
$u = \frac12 \cdot 2^{1-53} = 2^{-53} \approx 1.1102 \times 10^{-16}$. Python's `sys.float_info.epsilon` is twice this, the gap after 1.
:::

::: q mcq d2 id=nmf-09 sec=4
In Python 3.13, a loop adds 0.1 to `s = 0.0` ten times. What is the result, and why?
- [ ] Exactly 1.0, because IEEE addition is correctly rounded.
- [x] 0.9999999999999999, because 0.1 is stored inexactly and each addition rounds, so errors accumulate.
- [ ] 1.0000000000000002, because round to nearest always rounds up on ties.
- [ ] An exception, because 0.1 cannot be represented.
--- explanation
Each addition is correctly rounded, but correct rounding of each step does not make the sum exact; with an inexact 0.1 the loop ends one ulp below 1. Ties go to even, not up. (The built-in `sum` since Python 3.12 is compensated and returns 1.0, which is why the question specifies a loop.)
:::

::: q mcq d2 id=nmf-10 sec=4 kind=detail
Up to which value are all integers exactly representable in IEEE binary64?
- [ ] $2^{31}$
- [ ] $2^{52}$
- [x] $2^{53}$
- [ ] $2^{64}$
--- explanation
With 53 bits of precision, every integer of magnitude up to $2^{53}$ is exact; $2^{53} + 1$ is not, so `2.0**53 + 1 == 2.0**53` is true. $2^{52}$ is too small a bound (integers between $2^{52}$ and $2^{53}$ are still exact); $2^{31}$ and $2^{64}$ concern integer types.
:::

::: q mcq d2 id=nmf-11 sec=5
Which expression computes $\sqrt{x + 1} - \sqrt{x}$ accurately for large $x$?
- [ ] `math.sqrt(x + 1) - math.sqrt(x)`
- [x] `1 / (math.sqrt(x + 1) + math.sqrt(x))`
- [ ] `math.sqrt(1)` divided by `x`
- [ ] `math.sqrt((x + 1) - x)`
--- explanation
Multiplying by the conjugate gives $\frac{1}{\sqrt{x + 1} + \sqrt x}$, which adds positive numbers and has no cancellation. The direct form subtracts two nearly equal computed square roots. The third option is not equal to the expression, and the last computes $\sqrt1 = 1$, which is wrong.
:::

::: q numeric d2 id=nmf-12 sec=5 answer=5e-17 tol=1e-19
What is $1 - \cos(10^{-8})$ to one significant figure? (Python's direct evaluation returns 0; use a stable form.)
--- explanation
$1 - \cos x = 2\sin^2(x/2) \approx \frac{x^2}{2} = 5 \times 10^{-17}$. The direct form fails because $\cos(10^{-8})$ rounds to exactly 1.
:::

::: q numeric d2 id=nmf-13 sec=6 answer=1000.5 tol=0.5
What is the relative condition number of $f(x) = \ln x$ at $x = 1.001$, to the nearest whole number or better?
--- explanation
$\kappa = \left|\frac{x f'(x)}{f(x)}\right| = \frac{1}{|\ln x|} = \frac{1}{\ln 1.001} \approx 1000.5$. About three decimal digits are lost by any algorithm.
:::

::: q mcq d2 id=nmf-14 sec=6 kind=detail
An algorithm is called **backward stable** if:
- [ ] its forward error is always at most $u$.
- [x] its computed answer is the exact answer for an input perturbed by a relative amount of order $u$.
- [ ] it never suffers from catastrophic cancellation.
- [ ] the problem it solves has condition number at most 1.
--- explanation
Backward stability is about the size of the input perturbation that explains the output. The forward error can still be large if the problem is ill-conditioned (forward $\lesssim \kappa \times$ backward). Cancellation can occur inside backward stable algorithms harmlessly, and conditioning is a property of the problem, not the algorithm.
:::

::: q mcq d3 id=nmf-15 sec=6
Computing $\ln(1.001)$ with a correctly rounded logarithm, starting from the double nearest to 1.001, can give a result with relative error up to about $10^{-13}$, far above $u$. What is the best diagnosis?
- [ ] The logarithm algorithm is unstable.
- [x] The problem is ill-conditioned at this input ($\kappa \approx 1000$), so the input's representation error of about $u$ is amplified; using `log1p(0.001)` avoids it by never forming 1.001.
- [ ] Doubles cannot represent numbers near 1.
- [ ] Round to nearest, ties to even, biases the result.
--- explanation
The input 1.001 is stored with relative error up to $u$, and $\kappa \approx 1000$ amplifies that to about $10^{-13}$: the problem's fault, not the algorithm's. Passing the small quantity $0.001$ directly to `log1p` changes the problem to a well-conditioned one. Doubles near 1 are spaced $2.2 \times 10^{-16}$ apart, and ties to even is unbiased.
:::

::: q numeric d2 id=nmf-16 sec=7 answer=0.0001110 tol=0.000002
Using the first-order bound $(n - 1)u\sum|x_i|$ with $u = 1.11 \times 10^{-16}$, give the bound on the absolute error of recursively summing $10^6$ numbers each of size about 1 (so $\sum |x_i| \approx 10^6$). Give your answer in decimal.
--- explanation
$(10^6 - 1) \times 1.11 \times 10^{-16} \times 10^6 \approx 1.11 \times 10^{-4}$. The observed error when summing a million copies of 0.1 was $1.3 \times 10^{-6}$, well inside the corresponding bound of $1.11 \times 10^{-5}$ for those smaller terms.
:::

::: q mcq d2 id=nmf-17 sec=7 kind=detail
In Kahan's compensated summation, what does the variable `c = (t - s) - y` hold?
- [ ] Always exactly zero, since it is algebraically zero.
- [x] Minus the low-order part of `y` that was lost when forming `t = s + y`, to be subtracted from the next term.
- [ ] The running sum of the absolute values.
- [ ] The rounding error of the subtraction `t - s`, which is large.
--- explanation
In real arithmetic it would be zero, but in floating point it captures what the addition dropped (and `t - s` itself is exact, by Sterbenz's lemma, when `t` and `s` are close). This is also why `-ffast-math` compilers that simplify it to zero break the algorithm.
:::

::: q numeric d1 id=nmf-18 sec=8 answer=34 tol=0
How many bisection steps are needed to shrink a bracket of width 1 to width at most $10^{-10}$?
--- explanation
$n = \lceil \log_2 10^{10} \rceil = \lceil 33.22 \rceil = 34$.
:::

::: q numeric d2 id=nmf-19 sec=8 answer=0.6736 tol=0.0005
The iteration $x_{n+1} = \cos x_n$ converges to $r \approx 0.739085$. What is its asymptotic rate of linear convergence $\lim |e_{n+1}/e_n|$, to 4 decimal places?
--- explanation
The rate is $|g'(r)| = |{-\sin r}| = \sin(0.739085) \approx 0.6736$: each step multiplies the error by about 0.67, gaining about 0.17 decimal digits.
:::

::: q mcq d2 id=nmf-20 sec=8 kind=detail
Newton's method converges only linearly to a root $r$ of $f$. Which is the most likely reason?
- [ ] $f''(r) = 0$.
- [x] $r$ is a multiple root, so $f'(r) = 0$.
- [ ] The starting point is too close to $r$.
- [ ] $f$ is a polynomial.
--- explanation
The quadratic-convergence theorem needs $f'(r) \ne 0$; at a root of multiplicity $m$ convergence becomes linear with rate $\frac{m - 1}{m}$. $f''(r) = 0$ makes convergence faster (the leading error constant vanishes), a close start helps, and polynomials are the classic case where Newton works well.
:::

::: q numeric d2 id=nmf-21 sec=8 answer=1.65 tol=0.001
One Newton step for $f(x) = x^2 - 2$ from $x_0 = 2.5$ gives what value of $x_1$?
--- explanation
$x_1 = \frac12\left(2.5 + \frac{2}{2.5}\right) = \frac12(2.5 + 0.8) = 1.65$, matching the interactive figure.
:::

::: q mcq d2 id=nmf-22 sec=9 kind=detail
For a forward difference in double precision with $|f| \approx |f''| \approx 1$, which step size $h$ minimises the total error?
- [ ] $h \approx 10^{-16}$, as small as possible.
- [x] $h \approx 2\sqrt u \approx 2 \times 10^{-8}$.
- [ ] $h \approx u^{1/3} \approx 5 \times 10^{-6}$.
- [ ] $h \approx 10^{-2}$.
--- explanation
Balancing truncation $\frac h2|f''|$ against rounding $\frac{2u|f|}{h}$ gives $h^* = 2\sqrt{u|f|/|f''|} \approx 2.1 \times 10^{-8}$. Tiny $h$ makes rounding dominate; a cube-root rule belongs to the central difference; $10^{-2}$ leaves a truncation error near $10^{-2}$.
:::

::: q numeric d2 id=nmf-23 sec=9 answer=4.53e-05 tol=0.000001
The central difference $\frac{f(1 + h) - f(1 - h)}{2h}$ for $f = \exp$ with $h = 0.01$ approximates $e$. Using the leading error term $\frac{h^2}{6}f'''(1)$, estimate the error.
--- explanation
$\frac{(0.01)^2}{6} \times e = \frac{10^{-4} \times 2.71828}{6} \approx 4.53 \times 10^{-5}$, which matches the measured $4.53 \times 10^{-5}$ in the lesson's table.
:::

::: q numeric d2 id=nmf-24 sec=10 answer=16 tol=0
When the number of strips is doubled (so $h$ halves), Simpson's rule's error for a smooth integrand is divided by approximately what factor?
--- explanation
Simpson's error is $O(h^4)$, so halving $h$ divides it by $2^4 = 16$. The table for $\int_0^1 e^x\,dx$ shows ratios $5.79 \times 10^{-4} / 3.70 \times 10^{-5} \approx 15.7$, then about 15.9.
:::

::: q mcq d2 id=nmf-25 sec=10 kind=detail
Which statement about Simpson's rule is correct?
- [ ] It is exact only for polynomials of degree at most 2, because it fits parabolas.
- [x] It is exact for cubics, because its error term involves $f^{(4)}$.
- [ ] Its error is $O(h^2)$, like the trapezium rule.
- [ ] It requires an odd number of strips.
--- explanation
Symmetry cancels the cubic term, so the error is $-\frac{(b-a)h^4}{180}f^{(4)}(\eta)$, zero for cubics. It is fourth order, not second, and needs an even number of strips (pairs of strips per parabola).
:::

::: q numeric d2 id=nmf-26 sec=11 answer=2.5937 tol=0.0001
Euler's method with step $h = 0.1$ is applied to $y' = y$, $y(0) = 1$. What is the approximation to $y(1)$, to 4 decimal places?
--- explanation
Each step multiplies by $1 + h = 1.1$, so after 10 steps $y \approx 1.1^{10} = 2.5937$, against $e \approx 2.7183$: a global error of 0.1245, first order in $h$.
:::

::: q mcq d2 id=nmf-27 sec=12
An exam asks: "Explain why $f(x) = \frac{1 - \cos x}{x^2}$ evaluates inaccurately for small $x$ and give a better method." Which answer earns full marks?
- [ ] "Use more decimal places in the calculation."
- [ ] "Floating-point division is inaccurate for small denominators."
- [x] "$\cos x$ is close to 1, so $1 - \cos x$ cancels and exposes the rounding error in $\cos x$; rewrite as $\frac{2\sin^2(x/2)}{x^2}$, which has no subtraction, or use the series $\frac12 - \frac{x^2}{24}$."
- [ ] "The problem is ill-conditioned at small $x$, so no method can do better."
--- explanation
The model answer identifies the cancelling subtraction, explains the mechanism (earlier rounding exposed) and gives a rearrangement with justification. More digits only delays the problem; division is relatively accurate by the standard model; and the function is well conditioned near 0 (it tends smoothly to $\frac12$), so the fault is the algorithm's.
:::

::: q written d2 id=nmf-28 sec=3 marks=5
Encode $13.25$ as an IEEE binary32 number: give the sign, the biased exponent field in binary, the 23-bit fraction field, and the full pattern in hexadecimal. Then state the binary32 numbers immediately either side of 13.25 and hence the ulp there.
--- markscheme
- B1: $13.25 = 1101.01_2 = 1.10101_2 \times 2^3$.
- M1: biased exponent $3 + 127 = 130 = 10000010_2$.
- A1: fraction field $10101000000000000000000$.
- A1: pattern $0\,10000010\,10101000\ldots0$, hexadecimal 41540000.
- B1: ulp $2^{3 - 23} = 2^{-20} \approx 9.54 \times 10^{-7}$; neighbours $13.25 \pm 2^{-20}$.
--- model
$13 = 1101_2$ and $0.25 = 0.01_2$, so $13.25 = 1101.01_2 = 1.10101_2 \times 2^3$. The sign bit is 0. The biased exponent is $3 + 127 = 130 = 10000010_2$. The fraction field is the bits after the hidden 1, padded to 23 bits: $10101\,000000000000000000$.

The full pattern is $0\,10000010\,10101000000000000000000$. Grouping in fours: $0100\,0001\,0101\,0100\,0000\ldots$, hexadecimal 41540000.

13.25 lies in $[8, 16) = [2^3, 2^4)$, where the binary32 spacing is $2^{3 - 23} = 2^{-20} \approx 9.537 \times 10^{-7}$. The neighbours are $13.25 - 2^{-20} \approx 13.2499990$ and $13.25 + 2^{-20} \approx 13.2500010$, and the ulp is $2^{-20}$.
--- explanation
A quick check: decoding 41540000 with Python's `struct.unpack('>f', bytes.fromhex('41540000'))` returns 13.25. The method mirrors the lesson's first worked example in reverse.
:::

::: q written d3 id=nmf-29 sec=8 marks=6
Let $g$ be continuously differentiable on $[a, b]$, with $g([a, b]) \subseteq [a, b]$ and $|g'(x)| \le L < 1$ for all $x \in [a, b]$. Prove that $g$ has exactly one fixed point $r$ in $[a, b]$ and that the iteration $x_{n+1} = g(x_n)$ converges to $r$ from every $x_0 \in [a, b]$, with $|x_n - r| \le L^n|x_0 - r|$. Apply the result to $g(x) = \cos x$ on $[0, 1]$.
--- markscheme
- M1: considers $h(x) = g(x) - x$ and notes $h(a) \ge 0 \ge h(b)$.
- A1: intermediate value theorem gives a fixed point.
- M1: mean value theorem gives $|g(r) - g(s)| \le L|r - s|$ for two fixed points, forcing $r = s$.
- M1: shows $|x_{n+1} - r| \le L|x_n - r|$ by the mean value theorem, iterates stay in $[a, b]$.
- A1: concludes $|x_n - r| \le L^n|x_0 - r| \to 0$.
- B1: for $\cos$ on $[0, 1]$: $\cos([0, 1]) = [\cos 1, 1] \subseteq [0, 1]$ and $|{-\sin x}| \le \sin 1 \approx 0.841 < 1$, so the iteration converges to the unique solution $r \approx 0.739$.
--- model
*Existence.* Let $h(x) = g(x) - x$, continuous on $[a, b]$. Since $g(a) \ge a$ and $g(b) \le b$, $h(a) \ge 0 \ge h(b)$, so by the intermediate value theorem there is $r \in [a, b]$ with $h(r) = 0$, that is $g(r) = r$.

*Uniqueness.* If $g(r) = r$ and $g(s) = s$ with $r, s \in [a, b]$, the mean value theorem gives $\xi$ between them with $|r - s| = |g(r) - g(s)| = |g'(\xi)|\,|r - s| \le L|r - s|$. Since $L < 1$, this forces $|r - s| = 0$.

*Convergence.* Since $g$ maps $[a, b]$ into itself, every $x_n \in [a, b]$. By the mean value theorem, $|x_{n+1} - r| = |g(x_n) - g(r)| = |g'(\xi_n)|\,|x_n - r| \le L|x_n - r|$. By induction $|x_n - r| \le L^n|x_0 - r|$, which tends to 0 because $0 \le L < 1$. $\blacksquare$

*Application.* On $[0, 1]$, $\cos$ is decreasing, so $\cos([0, 1]) = [\cos 1, 1] \approx [0.540, 1] \subseteq [0, 1]$; and $|g'(x)| = \sin x \le \sin 1 \approx 0.841 < 1$. So $x_{n+1} = \cos x_n$ converges from any start in $[0, 1]$ to the unique solution of $\cos x = x$, $r \approx 0.739085$, with error at most $0.841^n$ times the initial error (and asymptotically shrinking by $\sin r \approx 0.674$ per step).
--- explanation
The same argument, with norms in place of absolute values, is the contraction mapping theorem used for iterative linear solvers and for proving existence of ODE solutions.
:::

::: q written d3 id=nmf-30 sec=9 marks=6
For the central difference $D(h) = \frac{f(x + h) - f(x - h)}{2h}$: (a) use Taylor's theorem to show the truncation error is $\frac{h^2}{6}f'''(\xi)$ for some $\xi$ in $(x - h, x + h)$; (b) model the rounding error as $\frac{u|f(x)|}{h}$ and find the $h$ that minimises the total error bound $\frac{h^2}{6}M_3 + \frac{u|f(x)|}{h}$; (c) evaluate it for $f = \exp$ at $x = 1$ in double precision.
--- markscheme
- M1: expands $f(x \pm h)$ to third order with remainders.
- A1: subtracts so even terms cancel, obtaining $D(h) = f'(x) + \frac{h^2}{12}(f'''(\xi_1) + f'''(\xi_2))$.
- A1: uses the intermediate value theorem on $f'''$ to write this as $\frac{h^2}{6}f'''(\xi)$.
- M1: differentiates $E(h) = \frac{h^2}{6}M_3 + \frac{u|f|}{h}$ and sets $E'(h) = \frac{h}{3}M_3 - \frac{u|f|}{h^2} = 0$.
- A1: $h^* = \left(\frac{3u|f|}{M_3}\right)^{1/3}$.
- B1: for $\exp$ at 1, $|f| = M_3 = e$, so $h^* = (3u)^{1/3} \approx 6.9 \times 10^{-6}$.
--- model
(a) By Taylor's theorem with Lagrange remainder,
$$f(x \pm h) = f(x) \pm hf'(x) + \tfrac{h^2}{2}f''(x) \pm \tfrac{h^3}{6}f'''(\xi_\pm),$$
with $\xi_+ \in (x, x + h)$ and $\xi_- \in (x - h, x)$. Subtracting, $f(x + h) - f(x - h) = 2hf'(x) + \frac{h^3}{6}(f'''(\xi_+) + f'''(\xi_-))$, so
$$D(h) - f'(x) = \frac{h^2}{6}\cdot\frac{f'''(\xi_+) + f'''(\xi_-)}{2}.$$
The average of two values of the continuous function $f'''$ lies between them, so by the intermediate value theorem it equals $f'''(\xi)$ for some $\xi \in (x - h, x + h)$. The truncation error is $\frac{h^2}{6}f'''(\xi)$.

(b) $E(h) = \frac{h^2}{6}M_3 + \frac{u|f(x)|}{h}$, so $E'(h) = \frac{h}{3}M_3 - \frac{u|f(x)|}{h^2}$, which is zero when $h^3 = \frac{3u|f(x)|}{M_3}$. Since $E''(h) > 0$ for $h > 0$, this is the minimum: $h^* = \left(\frac{3u|f(x)|}{M_3}\right)^{1/3}$.

(c) For $\exp$ at 1, $|f(1)| = f'''(1) = e$, so $h^* = (3u)^{1/3} = (3 \times 1.11 \times 10^{-16})^{1/3} \approx 6.9 \times 10^{-6}$. The measured minimum error in the lesson's table, $5.9 \times 10^{-11}$ at $h = 10^{-5}$, is consistent.
--- explanation
The general pattern: a method with truncation error $O(h^k)$ and rounding error $O(u/h)$ has optimal $h \sim u^{1/(k+1)}$ and best error $\sim u^{k/(k+1)}$. For $k = 1$ that is half the digits; for $k = 2$, two thirds.
:::
