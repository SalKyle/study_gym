---
id: alm.algebra-and-functions.polynomials-and-the-factor-theorem
title: Polynomials and the factor theorem
version: 1
updated: 2026-12-27
minutes: 130
---
# Objectives
- Use the vocabulary of polynomials precisely: degree, leading coefficient, constant term, monic, identity.
- Expand, collect and compare coefficients of polynomials, and use identities ($\equiv$) to find unknown coefficients.
- Divide a polynomial by a linear expression $(x - a)$ or $(ax + b)$ by long division and by comparing coefficients, writing $f(x) \equiv (x - a)q(x) + r$.
- State and prove the factor theorem, including the version for $(ax - b)$, and use it to test for factors.
- Factorise cubics (and some quartics) fully, finding a first root efficiently, and use the discriminant to decide whether the quadratic factor splits further.
- Sketch polynomial graphs from their factorised form, showing single and repeated roots, and solve polynomial inequalities with sign tables.
- Find unknown coefficients from given factors, and simplify rational expressions by factorising and cancelling.

# Prerequisites
- Expanding brackets and factorising quadratics, including the $ac$ method (the quadratics lesson).
- The discriminant $b^2 - 4ac$ and what it says about the roots of a quadratic.
- Solving two linear simultaneous equations (the previous lesson).
- Quadratic inequalities by critical values and sketching, and the sign-table argument.
- Indices: $x^0 = 1$ and the meaning of $x^n$ for a positive integer $n$.

# Why polynomials and the factor theorem matter
**A family of functions you already know.** A **polynomial** in $x$ is an expression made by adding together terms of the form $a x^n$, where each $n$ is a non-negative whole number and each $a$ is a constant. Linear expressions $2x - 5$ and quadratics $3x^2 + x - 4$ are polynomials of degree 1 and 2. This lesson moves up to cubics ($x^3$ terms), quartics ($x^4$) and beyond, and gives you one powerful tool for taking them apart: the **factor theorem**.

**Why that tool is so useful.** For quadratics you have three methods that always work. For cubics there is a formula, but it is long and almost never used; for degree 5 and above, a famous theorem (Abel and Ruffini, early 1800s) shows there is **no** general formula using roots at all. What saves us in practice is that examination polynomials, and many real ones, have at least one simple root. The factor theorem says: **if you can find one root $a$, then $(x - a)$ is a factor**, so you can divide it out and reduce the degree by one. A cubic becomes a linear factor times a quadratic, and you already know everything about quadratics.

**Where it is used in the course.**

- **Curve sketching.** Every cubic and quartic sketch starts with the roots, and you find them by factorising.
- **Differentiation.** Stationary points come from $f'(x) = 0$; for a quartic, $f'(x)$ is a cubic that you factorise with the factor theorem.
- **Integration.** Areas need the points where a curve crosses the $x$-axis, again roots of a polynomial.
- **Partial fractions** (the next lesson) begin with factorising a polynomial denominator, sometimes with algebraic division first.
- **Inequalities.** Solving $f(x) > 0$ for a cubic is a sign-table problem once $f$ is factorised.
- **Further Mathematics.** Roots of polynomials, complex roots of real polynomials and the relations between roots and coefficients all build directly on this lesson.

**How it is examined.** A standard question gives a cubic, asks you to "use the factor theorem to show that $(x - 2)$ is a factor" (2 marks), then to "factorise $f(x)$ completely" (3 to 4 marks), then to sketch $y = f(x)$ or solve $f(x) = 0$ or an inequality. A variant gives a polynomial with unknown coefficients and two factors, leading to simultaneous equations. Questions are often marked "Use algebra" or "show detailed reasoning", so finding the roots on a calculator earns nothing without the factor theorem argument.

Pause and predict: $x = 1$ makes $x^3 - 6x^2 + 11x - 6$ equal to zero. What does that suggest about how the cubic factorises? Keep your guess; the factor theorem section proves it.

# The language and algebra of polynomials
**Vocabulary.** For the polynomial
$$f(x) = 4x^3 - 2x^2 + 7,$$

- the **degree** is the highest power with a non-zero coefficient: here 3, so $f$ is a **cubic**;
- the **leading coefficient** is the coefficient of that highest power: 4;
- the **constant term** is the term with no $x$: 7, which is also $f(0)$;
- the coefficient of $x$ is $0$ (the term is "missing", which matters in division);
- a polynomial is **monic** if its leading coefficient is 1, like $x^3 + 2x - 1$.

Degree names: 0 constant, 1 linear, 2 quadratic, 3 cubic, 4 quartic, 5 quintic. A non-zero constant has degree 0. (The zero polynomial is usually given no degree, a detail you will not need at A level.)

**What is not a polynomial.** $\tfrac{3}{x} = 3x^{-1}$ and $\sqrt x = x^{1/2}$ have powers that are not non-negative integers, so $x^2 + \tfrac3x$ and $2\sqrt x + 1$ are not polynomials. But the **coefficients** may be any real numbers: $\sqrt2\,x^3 - \pi x$ is a perfectly good polynomial.

**Expanding and collecting.** Multiply every term in one bracket by every term in the other, then collect like terms (same power of $x$). For example,
$$(x + 2)(x^2 - 3x + 4) = x^3 - 3x^2 + 4x + 2x^2 - 6x + 8 = x^3 - x^2 - 2x + 8.$$
A quick check: putting $x = 1$ in both sides gives $3 \times 2 = 6$ and $1 - 1 - 2 + 8 = 6$.

**Degrees add when you multiply.** If $p$ has degree $m$ and $q$ has degree $n$, then $pq$ has degree $m + n$, because the product of the two leading terms, $a x^m \times b x^n = ab\,x^{m + n}$, cannot be cancelled by anything else (every other product has a lower power, and $ab \ne 0$). So $(2x^3 + 1)(x^2 - x)$ has degree 5. This is why a cubic can only split as (linear) $\times$ (quadratic) or as three linear factors.

**Finding one coefficient without expanding everything.** To find the coefficient of $x^2$ in $(2x - 1)(x^2 + 5x - 3)$, pick out only the products that give $x^2$: $2x \times 5x = 10x^2$ and $-1 \times x^2 = -x^2$. So the coefficient is 9. This saves time and errors in long expansions.

**Identities and equating coefficients.** The symbol $\equiv$ means "is identically equal to": true for **every** value of $x$, not just some. For example, $(x + 1)^2 \equiv x^2 + 2x + 1$. An equation like $x^2 = 2x + 3$ is true only for particular $x$ (here $3$ and $-1$).

The key fact: **if two polynomials are identically equal, their coefficients are equal, power by power.** So if
$$ax^2 + bx + c \equiv 3x^2 - 5x + 2,$$
then $a = 3$, $b = -5$, $c = 2$. *Why:* subtracting, $(a - 3)x^2 + (b + 5)x + (c - 2) \equiv 0$. A non-zero polynomial of degree at most 2 has at most 2 roots, but this one is zero for every $x$, infinitely many values. So it must be the zero polynomial, and every coefficient is zero. (The same argument works for any degree, using the fact, proved later with the factor theorem, that a non-zero polynomial of degree $n$ has at most $n$ roots.)

**Using identities.** Find $A$, $B$, $C$ such that $2x^2 + 7x - 1 \equiv A(x + 2)^2 + B(x + 2) + C$. Expand: $A x^2 + (4A + B)x + (4A + 2B + C)$. Equate: $A = 2$; $4A + B = 7$ so $B = -1$; $4A + 2B + C = -1$ so $8 - 2 + C = -1$ and $C = -7$. A second method: put convenient values of $x$. With $x = -2$: $8 - 14 - 1 = C$, so $C = -7$, the same. Both methods are valid because an identity holds for every $x$. You will use both in partial fractions.

Pause and predict: what is the degree of $(x^2 + 1)^3 (2x - 5)$? (Degrees add: $6 + 1 = 7$.)

# Algebraic division
**The idea.** Dividing $f(x)$ by a linear expression $(x - a)$ means finding a **quotient** $q(x)$ and a **remainder** $r$ such that
$$f(x) \equiv (x - a)\,q(x) + r.$$
This is exactly like integer division: $47 = 6 \times 7 + 5$ means 47 divided by 6 is 7 remainder 5. Because the divisor has degree 1, the remainder is a **constant** (degree 0), and the quotient has degree one less than $f$. If the remainder is 0, then $(x - a)$ is a factor.

**Method 1: long division.** Divide $2x^3 - 5x^2 + 3x - 2$ by $(x - 2)$. At each stage, divide the **leading term** of what remains by $x$, write the result in the quotient, multiply back, and subtract.

::: viz steps | Long division of $2x^3 - 5x^2 + 3x - 2$ by $(x - 2)$. At each step, say the three moves aloud: divide the leading term by $x$, multiply the divisor by the result, subtract. Before clicking, predict the next term of the quotient.
**Divide the leading terms**: $2x^3 \div x = 2x^2$. This is the first term of the quotient.

**Multiply back**: $2x^2(x - 2) = 2x^3 - 4x^2$.

**Subtract** from $2x^3 - 5x^2$: $(2x^3 - 5x^2) - (2x^3 - 4x^2) = -x^2$. Bring down $+3x$: we now have $-x^2 + 3x$.
--- step
**Divide**: $-x^2 \div x = -x$. The quotient so far is $2x^2 - x$.

**Multiply back**: $-x(x - 2) = -x^2 + 2x$.

**Subtract**: $(-x^2 + 3x) - (-x^2 + 2x) = x$. Bring down $-2$: we have $x - 2$.
--- step
**Divide**: $x \div x = 1$. The quotient is $2x^2 - x + 1$.

**Multiply back**: $1(x - 2) = x - 2$.

**Subtract**: $(x - 2) - (x - 2) = 0$. The remainder is 0.
--- step
**Conclusion**:
$$2x^3 - 5x^2 + 3x - 2 \equiv (x - 2)(2x^2 - x + 1).$$
The remainder is zero, so $(x - 2)$ is a factor. The quadratic factor has discriminant $1 - 8 = -7 < 0$, so it has no real roots, and $x = 2$ is the only real root of the cubic.
:::

**Subtraction is where the errors are.** Every subtraction changes the sign of every term in the line being subtracted. In the first step, $-5x^2 - (-4x^2) = -x^2$. Students who add instead of subtract get $-9x^2$ and the whole division collapses. A safe habit: write the line being subtracted in brackets with a minus sign in front.

**Missing powers need placeholders.** To divide $x^3 - 7x - 6$ by $(x + 1)$, first write it as $x^3 + 0x^2 - 7x - 6$, so that each power has its own column. Then:

- $x^3 \div x = x^2$; $x^2(x + 1) = x^3 + x^2$; subtract: $-x^2 - 7x$.
- $-x^2 \div x = -x$; $-x(x + 1) = -x^2 - x$; subtract: $-6x - 6$.
- $-6x \div x = -6$; $-6(x + 1) = -6x - 6$; subtract: $0$.

So $x^3 - 7x - 6 \equiv (x + 1)(x^2 - x - 6) = (x + 1)(x - 3)(x + 2)$.

**A non-zero remainder.** Divide $x^3 + 2x^2 - 5x + 7$ by $(x - 1)$. The quotient is $x^2 + 3x - 2$ and the remainder is $5$:
$$x^3 + 2x^2 - 5x + 7 \equiv (x - 1)(x^2 + 3x - 2) + 5.$$
Check by expanding: $(x - 1)(x^2 + 3x - 2) = x^3 + 2x^2 - 5x + 2$, and adding 5 gives the original. Expanding back is always the best check of a division.

**Method 2: comparing coefficients.** If you know (or suspect) that $(x + 1)$ is a factor of $x^3 - 7x - 6$, write
$$x^3 - 7x - 6 \equiv (x + 1)(x^2 + bx + c).$$
The quotient must start with $x^2$ (to make $x^3$) and end with $c$ where $1 \times c = -6$, so $c = -6$ straight away. Expanding the right side, the $x^2$ coefficient is $b + 1$, which must equal 0, so $b = -1$. Check the $x$ coefficient: $c + b = -6 - 1 = -7$. Correct. This method is faster once you are fluent, and it is the one many teachers recommend for exams. Any correct method of division is accepted by all three boards.

**Dividing by $(ax + b)$.** The same methods work. To divide $4x^3 + 4x^2 - x - 1$ by $(2x + 1)$, the first quotient term is $4x^3 \div 2x = 2x^2$, and so on. By comparing coefficients: $4x^3 + 4x^2 - x - 1 \equiv (2x + 1)(2x^2 + bx + c)$, with $c = -1$ from the constants, and the $x^2$ coefficient $2b + 2 = 4$ giving $b = 1$. So the quotient is $2x^2 + x - 1 = (2x - 1)(x + 1)$. Worked example 3 sets this out in full.

**Why the remainder is a constant.** In $f(x) \equiv (x - a)q(x) + r(x)$, the division process stops only when what remains has a lower degree than the divisor. The divisor has degree 1, so the remainder has degree 0: it is a constant. This small fact is the heart of the factor theorem.

Pause and predict: what is the quotient when $x^3 - 8$ is divided by $(x - 2)$? (Write $x^3 + 0x^2 + 0x - 8$; the quotient is $x^2 + 2x + 4$ with remainder 0.)

# The factor theorem
**Statement.** For a polynomial $f(x)$ and a number $a$:
$$f(a) = 0 \iff (x - a) \text{ is a factor of } f(x).$$
In words: $a$ is a root of $f(x) = 0$ exactly when $(x - a)$ divides $f(x)$ with no remainder. Both directions matter: the forward direction finds factors from roots, and the backward direction finds roots from factors.

**Proof 1: through division.** Divide $f(x)$ by $(x - a)$. As shown in the previous section, the remainder is a constant $r$:
$$f(x) \equiv (x - a)\,q(x) + r.$$
This is an identity, true for every $x$, so put $x = a$:
$$f(a) = (a - a)\,q(a) + r = 0 + r = r.$$
So **the remainder is $f(a)$**. Now $(x - a)$ is a factor exactly when the remainder is zero, which is exactly when $f(a) = 0$. $\blacksquare$

**Proof 2: without division.** Write $f(x) = c_nx^n + \cdots + c_1x + c_0$. Then
$$f(x) - f(a) = c_n(x^n - a^n) + c_{n-1}(x^{n-1} - a^{n-1}) + \cdots + c_1(x - a),$$
because the constants $c_0$ cancel. Each bracket has $(x - a)$ as a factor, by the identity
$$x^k - a^k = (x - a)\left(x^{k-1} + x^{k-2}a + \cdots + x a^{k-2} + a^{k-1}\right),$$
which you can check by expanding: the terms telescope and only $x^k - a^k$ survives. So $f(x) - f(a)$ is $(x - a)$ times a polynomial. If $f(a) = 0$, then $f(x)$ itself is $(x - a)$ times a polynomial. Conversely, if $f(x) = (x - a)g(x)$, then $f(a) = 0 \times g(a) = 0$. $\blacksquare$

Two proofs, two ways of seeing the same fact: the first says "the remainder is the value at $a$", the second says "$f(x) - f(a)$ always contains $(x - a)$".

**A picture of the theorem.** The remainder on dividing by $(x - a)$ equals $f(a)$, the height of the graph above $x = a$. The factor theorem says the remainder is zero exactly where the graph meets the $x$-axis.

::: viz plot x=-4:5 y=-14:10 | The curve is $y = x^3 - 7x - 6$, and the horizontal line is at height $f(a)$, which is the remainder when $f(x)$ is divided by $(x - a)$. Drag a. The remainder is zero, so the line lies on the x-axis, exactly at $a = -2$, $a = -1$ and $a = 3$: these give the factors $(x + 2)$, $(x + 1)$ and $(x - 3)$. Try $a = 1$: the remainder is $-12$, so $(x - 1)$ is not a factor.
y = x^3 - 7*x - 6
y2 = a^3 - 7*a - 6 + 0*x
param a = 1 [-4, 5]
:::

**Using it.** To show that $(x - 2)$ is a factor of $f(x) = x^3 - 6x^2 + 11x - 6$, evaluate
$$f(2) = 8 - 24 + 22 - 6 = 0,$$
and conclude: "$f(2) = 0$, so by the factor theorem $(x - 2)$ is a factor." **Both parts are needed for full marks**: the calculation and the concluding sentence. Similarly $f(1) = 1 - 6 + 11 - 6 = 0$ and $f(3) = 27 - 54 + 33 - 6 = 0$, so $f(x) = (x - 1)(x - 2)(x - 3)$.

**The sign trap.** $(x + 3)$ is $(x - (-3))$, so to test it you evaluate $f(-3)$, not $f(3)$. In general, test the value that makes the factor zero.

**The version for $(ax - b)$.** For $a \ne 0$:
$$f\!\left(\tfrac{b}{a}\right) = 0 \iff (ax - b) \text{ is a factor of } f(x).$$
*Proof:* $(ax - b) = a\left(x - \tfrac ba\right)$, and a non-zero constant multiple does not affect being a factor, so this is the ordinary factor theorem with root $\tfrac ba$. For example, to test $(2x - 1)$ in $f(x) = 2x^3 - 3x^2 - 11x + 6$, evaluate $f\!\left(\tfrac12\right) = \tfrac14 - \tfrac34 - \tfrac{11}{2} + 6 = 0$, so $(2x - 1)$ is a factor. To test $(3x + 2)$, evaluate $f\!\left(-\tfrac23\right)$.

**The remainder theorem.** Proof 1 showed more than the factor theorem: the remainder when $f(x)$ is divided by $(x - a)$ is $f(a)$, and by $(ax - b)$ it is $f\!\left(\tfrac ba\right)$. This is the **remainder theorem**. None of the three current A-level Mathematics specifications names it, so questions on your paper will ask for factors rather than remainders, but it costs nothing to know, it is used freely in TMUA and STEP questions, and it is the cleanest way to check a division: the remainder when $x^3 + 2x^2 - 5x + 7$ is divided by $(x - 1)$ is $f(1) = 1 + 2 - 5 + 7 = 5$, as the long division found.

**A consequence: at most $n$ roots.** A non-zero polynomial of degree $n$ has at most $n$ distinct real roots. *Proof sketch:* each root $a$ gives a factor $(x - a)$; if there were $n + 1$ distinct roots, the product of $n + 1$ linear factors would divide $f$, giving degree at least $n + 1$, a contradiction. This is the fact used to justify equating coefficients.

Pause and predict: is $(x + 2)$ a factor of $x^3 + 3x^2 - 4$? (Evaluate $f(-2) = -8 + 12 - 4 = 0$: yes.)

# Factorising cubics completely
**The standard method.**

1. **Find one root** $a$ by trying likely values (see the next paragraph), confirming $f(a) = 0$.
2. **Divide** $f(x)$ by $(x - a)$, by long division or comparing coefficients, to get a quadratic $q(x)$.
3. **Factorise the quadratic** if it factorises; otherwise use its discriminant to decide whether it has real roots, and the formula to find them if needed.
4. **Write the answer** as a product of factors, with any numerical factor in front.

**Which values to try: the rational root test.** Suppose a polynomial with **integer** coefficients,
$$c_nx^n + \cdots + c_1x + c_0,$$
has a rational root $\tfrac pq$ in lowest terms. Then $p$ divides the constant term $c_0$ and $q$ divides the leading coefficient $c_n$. *Proof:* substitute and multiply through by $q^n$:
$$c_np^n + c_{n-1}p^{n-1}q + \cdots + c_1pq^{n-1} + c_0q^n = 0.$$
Every term except the last contains $p$, so $p$ divides $c_0q^n$; since $p$ and $q$ share no factors, $p$ divides $c_0$. Similarly every term except the first contains $q$, so $q$ divides $c_np^n$, and hence $q$ divides $c_n$. $\blacksquare$

So for a **monic** cubic, any rational root is an integer dividing the constant term. For $x^3 + 3x^2 - 4$, try the divisors of 4: $\pm1, \pm2, \pm4$. Start with the small ones: $f(1) = 1 + 3 - 4 = 0$. Found one.

**Example: a monic cubic with a repeated root.** $f(x) = x^3 + 3x^2 - 4$. Since $f(1) = 0$, $(x - 1)$ is a factor. Comparing coefficients, $x^3 + 3x^2 + 0x - 4 \equiv (x - 1)(x^2 + bx + 4)$: the $x^2$ coefficient gives $b - 1 = 3$, so $b = 4$. Then
$$f(x) = (x - 1)(x^2 + 4x + 4) = (x - 1)(x + 2)^2.$$
The root $x = -2$ is **repeated** (a double root). The cubic has only two distinct roots, 1 and $-2$.

**Example: a non-monic cubic.** $f(x) = 2x^3 + x^2 - 13x + 6$. Possible rational roots are $\pm1, \pm2, \pm3, \pm6, \pm\tfrac12, \pm\tfrac32$. Try $f(1) = 2 + 1 - 13 + 6 = -4$, not zero. Try $f(2) = 16 + 4 - 26 + 6 = 0$. So $(x - 2)$ is a factor, and dividing gives $2x^2 + 5x - 3 = (2x - 1)(x + 3)$. Hence
$$f(x) = (x - 2)(2x - 1)(x + 3),$$
with roots $2$, $\tfrac12$ and $-3$. Notice $\tfrac12$ is in the candidate list, as the test predicts.

**When the quadratic factor does not split.** $f(x) = x^3 - 2x^2 + x - 2$. Grouping: $x^2(x - 2) + 1(x - 2) = (x - 2)(x^2 + 1)$. The quadratic $x^2 + 1$ has discriminant $-4 < 0$, so it has no real roots and cannot be factorised further over the reals. The cubic has exactly **one** real root, $x = 2$. "Factorise completely" here means $(x - 2)(x^2 + 1)$; you should state why the quadratic does not factorise.

**Factorising by grouping.** When the coefficients come in matching pairs, grouping finds the factor directly. $x^3 - 3x^2 - 4x + 12 = x^2(x - 3) - 4(x - 3) = (x - 3)(x^2 - 4) = (x - 3)(x - 2)(x + 2)$. Always look for this before trying values.

**Sum and difference of cubes.** Two identities worth knowing by heart, both instances of the $x^k - a^k$ identity above:
$$a^3 - b^3 = (a - b)(a^2 + ab + b^2), \qquad a^3 + b^3 = (a + b)(a^2 - ab + b^2).$$
So $x^3 - 27 = (x - 3)(x^2 + 3x + 9)$, and the quadratic has discriminant $9 - 36 < 0$, so $x = 3$ is the only real root of $x^3 = 27$, as it must be.

**How many real roots can a cubic have?** A cubic always has **at least one** real root: for large positive $x$ the leading term dominates and $f(x)$ has the sign of the leading coefficient, and for large negative $x$ it has the opposite sign, so the continuous graph must cross the axis somewhere. After dividing out that root, the quadratic factor has 2, 1 (repeated) or 0 real roots. So a cubic has 3 distinct real roots, or 2 (one repeated), or 1 real root (either a triple root, or one root with an irreducible quadratic factor).

**Quartics.** The same method applies twice. If you can find two roots, divide by both factors at once, which leaves a quadratic. Or spot a quadratic in disguise: $x^4 - 5x^2 + 4 = (x^2 - 1)(x^2 - 4) = (x - 1)(x + 1)(x - 2)(x + 2)$. Worked example 5 factorises a quartic with the factor theorem.

::: viz plot x=-5:5 y=-12:12 | The cubic $y = k(x - p)(x - q)(x - r)$. Its roots sit exactly at p, q and r whatever the value of k. Drag k from positive to negative and watch the end behaviour flip: for $k > 0$ the graph rises to the right, for $k < 0$ it falls. Then drag q onto p to make a repeated root and watch the curve stop crossing there and touch instead. Finally make all three equal for a triple root.
y = k*(x - p)*(x - q)*(x - r)
param k = 0.5 [-2, 2]
param p = -3 [-4, 4]
param q = 1 [-4, 4]
param r = 3 [-4, 4]
:::

Pause and predict: list the candidates for rational roots of $3x^3 - 4x^2 - 5x + 2$. (Divisors of 2 over divisors of 3: $\pm1, \pm2, \pm\tfrac13, \pm\tfrac23$. In fact $f(2) = 24 - 16 - 10 + 2 = 0$.)

# Graphs of polynomials and polynomial inequalities
**Reading a sketch from the factors.** Once $f(x)$ is factorised, its graph follows quickly.

1. **End behaviour** from the leading term: for a cubic with positive leading coefficient, $y \to -\infty$ as $x \to -\infty$ and $y \to +\infty$ as $x \to +\infty$ (bottom left to top right). A negative leading coefficient reverses this (top left to bottom right). A quartic with positive leading coefficient goes up at both ends, like a W.
2. **The $y$-intercept** is $f(0)$, the product of the constants in the factors (times the leading coefficient).
3. **The $x$-intercepts** are the roots. How the curve behaves at each root depends on how often its factor appears.

**Single, double and triple roots.** Near a root $a$, the factor $(x - a)$ changes sign as $x$ passes $a$, while the other factors stay roughly constant.

- A **single** factor $(x - a)$ changes sign, so the curve **crosses** the axis.
- A **squared** factor $(x - a)^2$ never changes sign, so the curve **touches** the axis and turns back, like a parabola at its vertex. The axis is a tangent there.
- A **cubed** factor $(x - a)^3$ changes sign but flattens out, so the curve crosses with a horizontal tangent (a point of inflection), like $y = x^3$ at the origin.

::: viz svg | The three behaviours at a root, each drawn near the point where the curve meets the axis. Left: a single root, where the curve cuts straight through. Middle: a double root, where it touches the axis and turns back without changing sign. Right: a triple root, where it crosses but flattens to a horizontal tangent first. Compare the sign of $y$ on each side of the root in each picture.
<svg viewBox="0 0 330 160" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12">
  <line x1="10" y1="80" x2="100" y2="80" stroke="currentColor" stroke-width="1"/>
  <line x1="120" y1="80" x2="210" y2="80" stroke="currentColor" stroke-width="1"/>
  <line x1="230" y1="80" x2="320" y2="80" stroke="currentColor" stroke-width="1"/>
  <polyline points="13.0,122.0 20.0,115.0 27.0,108.0 34.0,101.0 41.0,94.0 48.0,87.0 55.0,80.0 62.0,73.0 69.0,66.0 76.0,59.0 83.0,52.0 90.0,45.0 97.0,38.0" fill="none" stroke="currentColor" stroke-width="2"/>
  <polyline points="123.0,29.6 126.5,37.7 130.0,45.0 133.5,51.7 137.0,57.6 140.5,62.9 144.0,67.4 147.5,71.2 151.0,74.4 154.5,76.8 158.0,78.6 161.5,79.7 165.0,80.0 168.5,79.7 172.0,78.6 175.5,76.9 179.0,74.4 182.5,71.2 186.0,67.4 189.5,62.9 193.0,57.6 196.5,51.7 200.0,45.0 203.5,37.7 207.0,29.6" fill="none" stroke="currentColor" stroke-width="2"/>
  <polyline points="236.5,126.6 240.0,115.0 243.5,105.5 247.0,97.9 250.5,92.0 254.0,87.6 257.5,84.4 261.0,82.2 264.5,80.9 268.0,80.3 271.5,80.0 275.0,80.0 278.5,80.0 282.0,79.7 285.5,79.1 289.0,77.8 292.5,75.6 296.0,72.4 299.5,68.0 303.0,62.1 306.5,54.5 310.0,45.0 313.5,33.4" fill="none" stroke="currentColor" stroke-width="2"/>
  <circle cx="55" cy="80" r="3" fill="currentColor"/>
  <circle cx="165" cy="80" r="3" fill="currentColor"/>
  <circle cx="275" cy="80" r="3" fill="currentColor"/>
  <text x="18" y="150" fill="currentColor">single: (x − a)</text>
  <text x="128" y="150" fill="currentColor">double: (x − a)²</text>
  <text x="240" y="150" fill="currentColor">triple: (x − a)³</text>
</svg>
:::

**Example sketch.** $y = x^3 + 3x^2 - 4 = (x - 1)(x + 2)^2$. Positive leading coefficient: bottom left to top right. $y$-intercept $-4$. Single root at $x = 1$ (crosses), double root at $x = -2$ (touches). So the curve comes up from the bottom left, touches the axis at $(-2, 0)$, turns down through $(0, -4)$, reaches a minimum, and rises to cross the axis at $(1, 0)$. (Calculus later shows the turning points are $(-2, 0)$ and $(0, -4)$.)

**Example with a negative leading coefficient.** $y = -(x + 1)(x - 2)(x - 4)$. Top left to bottom right; roots $-1$, $2$, $4$, all single; $y$-intercept $-(1)(-2)(-4) = -8$.

**Polynomial inequalities with a sign table.** To solve $(x + 2)(x - 1)(x - 3) > 0$, mark the critical values $-2$, $1$, $3$ and record the sign of each factor in each interval.

| Interval | $x + 2$ | $x - 1$ | $x - 3$ | product |
|---|---|---|---|---|
| $x < -2$ | $-$ | $-$ | $-$ | $-$ |
| $-2 < x < 1$ | $+$ | $-$ | $-$ | $+$ |
| $1 < x < 3$ | $+$ | $+$ | $-$ | $-$ |
| $x > 3$ | $+$ | $+$ | $+$ | $+$ |

So the solution is $-2 < x < 1$ or $x > 3$. With all single roots the signs simply alternate, starting from the sign of the leading coefficient on the far right. The sketch tells the same story: the cubic is above the axis on those two intervals.

::: viz numberline from=-5 to=6 int=no x=0 | Condition A is $(x + 2)(x - 1)(x - 3) > 0$ and condition B is the answer "$-2 < x < 1$ or $x > 3$". Drag x across the line and check that A and B switch together at $-2$, $1$ and $3$. Notice the pattern of the sign: negative, positive, negative, positive, alternating at each single root.
A: (x + 2)*(x - 1)*(x - 3) > 0
B: (x > -2 and x < 1) or x > 3
:::

**Repeated roots break the alternation.** For $(x - 1)(x + 2)^2 \le 0$: the factor $(x + 2)^2$ is never negative, so the sign of the product is the sign of $(x - 1)$, except that the product is 0 at $x = -2$. So the solution is $x \le 1$ (which already includes $x = -2$). If the inequality were strict, $(x - 1)(x + 2)^2 < 0$, the answer would be $x < 1$, $x \ne -2$. Sign tables handle this automatically if you treat $(x + 2)^2$ as one factor that is always $\ge 0$.

Pause and predict: does the graph of $y = (x - 2)^2(x + 1)$ cross or touch the axis at $x = 2$? (Touch: the factor is squared.)

# Finding unknown coefficients
**The method.** If a polynomial with unknown coefficients is known to have a factor $(x - a)$, the factor theorem gives an equation $f(a) = 0$. Two unknowns need two pieces of information, usually two factors, leading to two linear simultaneous equations.

**Example.** $f(x) = 2x^3 + ax^2 + bx - 6$ has factors $(x - 2)$ and $(x + 1)$. Then:

- $f(2) = 0$: $16 + 4a + 2b - 6 = 0$, so $4a + 2b = -10$, that is $2a + b = -5$.
- $f(-1) = 0$: $-2 + a - b - 6 = 0$, so $a - b = 8$.

Adding, $3a = 3$, so $a = 1$ and $b = -7$. Then $f(x) = 2x^3 + x^2 - 7x - 6$, and since $(x - 2)(x + 1) = x^2 - x - 2$ is a factor, the remaining factor is linear: comparing leading coefficients and constants, it is $(2x + 3)$. So
$$f(x) = (x - 2)(x + 1)(2x + 3).$$
**Always check** by expanding: $(x^2 - x - 2)(2x + 3) = 2x^3 + 3x^2 - 2x^2 - 3x - 4x - 6 = 2x^3 + x^2 - 7x - 6$. Correct.

**One unknown, one factor.** $f(x) = x^3 + kx^2 - 4x - 12$ has a factor $(x + 2)$. Then $f(-2) = -8 + 4k + 8 - 12 = 4k - 12 = 0$, so $k = 3$, and $f(x) = x^3 + 3x^2 - 4x - 12 = x^2(x + 3) - 4(x + 3) = (x + 3)(x - 2)(x + 2)$.

**A quadratic factor.** If $(x^2 - 1)$ is a factor, then both $(x - 1)$ and $(x + 1)$ are factors, so you get two equations from $f(1) = 0$ and $f(-1) = 0$. In general, a factor that is a product of distinct linear factors gives one equation for each.

**A remainder condition.** Some questions in TMUA, STEP and older A-level papers give a remainder instead of a factor: "when $f(x)$ is divided by $(x - 1)$ the remainder is 5". By the remainder theorem this means $f(1) = 5$, and you proceed in exactly the same way. On the current A-level Mathematics papers you will usually be told about factors, but if a remainder appears, you now know what to do.

Pause and predict: if $x^3 + ax^2 + bx + 6$ has factors $(x - 1)$ and $(x - 2)$, what are the two equations? ($a + b = -7$ and $4a + 2b = -14$, giving $a = 0$, $b = -7$.)

# Simplifying rational expressions
**What they are.** A **rational expression** is a fraction whose numerator and denominator are polynomials, such as $\dfrac{2x^2 + 5x - 3}{x^2 + 3x}$. All three specifications require you to simplify these by factorising and cancelling, and Edexcel and AQA mention algebraic division by linear expressions in the same breath.

**The one rule.** You may cancel only a **common factor** of the whole numerator and the whole denominator, never individual terms. So
$$\frac{2x^2 + 5x - 3}{x^2 + 3x} = \frac{(2x - 1)(x + 3)}{x(x + 3)} = \frac{2x - 1}{x}, \qquad x \ne -3, \ x \ne 0.$$
But $\dfrac{x^2 + 1}{x^2 + x}$ does not simplify: $x^2$ is a term, not a factor, of the numerator. Testing with numbers shows the danger: at $x = 2$, $\tfrac{5}{6}$ is not equal to "cancelled" versions such as $\tfrac{1}{x} = \tfrac12$.

**Why it is legitimate, and the small print.** Cancelling $(x + 3)$ is dividing numerator and denominator by the same non-zero quantity, which leaves the value unchanged, just as $\tfrac{6}{9} = \tfrac{2 \times 3}{3 \times 3} = \tfrac23$. It requires $x + 3 \ne 0$: at $x = -3$ the original expression is $\tfrac00$, undefined, while the simplified one gives $\tfrac{-7}{-3}$. So strictly the two expressions are equal for all $x$ except $x = -3$. Exam answers rarely need this stated, but it explains a "hole" in the graph of the original function.

**Using the factor theorem to simplify.** Simplify $\dfrac{x^3 + 3x^2 - 4}{x^2 + x - 2}$. The denominator is $(x + 2)(x - 1)$; the numerator, from the previous sections, is $(x - 1)(x + 2)^2$. So
$$\frac{(x - 1)(x + 2)^2}{(x + 2)(x - 1)} = x + 2.$$
Without the factor theorem, you could not factorise the cubic numerator.

**Using the difference of cubes.** $\dfrac{x^3 - 8}{x^2 - 4} = \dfrac{(x - 2)(x^2 + 2x + 4)}{(x - 2)(x + 2)} = \dfrac{x^2 + 2x + 4}{x + 2}$.

**When the numerator has higher degree.** If the factors do not cancel and the numerator's degree is at least the denominator's, algebraic division rewrites the fraction as a polynomial plus a proper fraction. From the division earlier,
$$\frac{x^3 + 2x^2 - 5x + 7}{x - 1} = x^2 + 3x - 2 + \frac{5}{x - 1}.$$
This form is needed for sketching, for integration and for partial fractions with improper fractions, in the next lesson.

Pause and predict: simplify $\dfrac{x^2 - 9}{x^2 + x - 6}$. (It is $\dfrac{(x - 3)(x + 3)}{(x + 3)(x - 2)} = \dfrac{x - 3}{x - 2}$.)

# How polynomials are examined
The question types, and the method for each:

- **Type 1: "Use the factor theorem to show that $(x - a)$ is a factor of $f(x)$."** Method: evaluate $f(a)$ showing the substitution, get 0, and write the conclusion "so $(x - a)$ is a factor". Typically M1 (attempting $f(a)$) and A1 (zero with conclusion). Long division alone does not use the factor theorem and may not earn the marks.
- **Type 2: "Hence factorise $f(x)$ completely."** Method: divide (or compare coefficients) to get the quadratic factor, factorise it, write the product. If the quadratic has no real roots, say so with its discriminant. Typically M1 (division to a quadratic), A1 (correct quadratic), M1 (factorising it), A1 (fully factorised).
- **Type 3: solve $f(x) = 0$** or **sketch $y = f(x)$**. Method: factorise first; for a sketch, show the shape from the leading coefficient, every root with coordinates, the $y$-intercept, and touching at repeated roots.
- **Type 4: unknown coefficients.** "Given that $(x - 2)$ and $(x + 1)$ are factors, find $a$ and $b$." Method: one equation from each factor, solve simultaneously, then check by expanding or by a third substitution.
- **Type 5: divide.** "Find the quotient when $f(x)$ is divided by $(2x + 1)$." Method: long division or comparing coefficients, and state the quotient clearly.
- **Type 6: simplify a rational expression.** Method: factorise numerator and denominator fully, using the factor theorem where needed, then cancel common factors.
- **Type 7: polynomial inequality.** Method: factorise, critical values, sign table or sketch, and careful treatment of repeated roots.

**Exam habits that score.** Show every substitution, for example $f(2) = 2(2)^3 - 5(2)^2 + 3(2) - 2 = 0$, rather than only the result; examiners need to see the method. In "show that" questions, the conclusion sentence is part of the answer. Check divisions by expanding.

**Links to neighbouring topics.** **Quadratics** supply the final step of every cubic factorisation. **Simultaneous equations and inequalities** supply the tools for unknown coefficients and for polynomial inequalities. **Algebraic fractions and partial fractions** (next) begin with factorising denominators and dividing improper fractions. **Graphs and transformations** use the factorised form to sketch, and **differentiation** finds the turning points that the sketch shows only roughly. In **Further Mathematics**, the factor theorem extends to complex roots: a real cubic with a complex root $p + qi$ also has the root $p - qi$.

Pause and predict: a question says "Use the factor theorem to show $(x + 3)$ is a factor". What exactly must you write? ($f(-3) = \ldots = 0$, with the substitution shown, and "so $(x + 3)$ is a factor".)

# Worked examples
::: example d1 | Long division with a zero remainder
Divide $2x^3 - 5x^2 + 3x - 2$ by $(x - 2)$, and hence show that the equation $2x^3 - 5x^2 + 3x - 2 = 0$ has exactly one real root.
--- solution
Long division (or comparing coefficients) gives:

- $2x^3 \div x = 2x^2$; subtract $2x^2(x - 2) = 2x^3 - 4x^2$ to leave $-x^2 + 3x$;
- $-x^2 \div x = -x$; subtract $-x(x - 2) = -x^2 + 2x$ to leave $x - 2$;
- $x \div x = 1$; subtract $1(x - 2)$ to leave $0$.

So
$$2x^3 - 5x^2 + 3x - 2 \equiv (x - 2)(2x^2 - x + 1).$$
The roots of the cubic are $x = 2$ and the roots of $2x^2 - x + 1 = 0$. That quadratic has discriminant $(-1)^2 - 4(2)(1) = -7 < 0$, so it has no real roots.

Hence the equation has exactly one real root, $x = 2$.

**Check.** Expanding: $(x - 2)(2x^2 - x + 1) = 2x^3 - x^2 + x - 4x^2 + 2x - 2 = 2x^3 - 5x^2 + 3x - 2$.
:::

::: example d2 | The factor theorem, then factorise completely
$f(x) = 2x^3 + x^2 - 13x + 6$.
(a) Use the factor theorem to show that $(x - 2)$ is a factor of $f(x)$.
(b) Factorise $f(x)$ completely.
(c) Hence solve $f(x) = 0$.
--- solution
(a) $f(2) = 2(2)^3 + (2)^2 - 13(2) + 6 = 16 + 4 - 26 + 6 = 0$. Since $f(2) = 0$, by the factor theorem $(x - 2)$ is a factor of $f(x)$.

(b) Write $2x^3 + x^2 - 13x + 6 \equiv (x - 2)(2x^2 + bx + c)$.
Constants: $-2c = 6$, so $c = -3$. Coefficient of $x^2$: $b - 4 = 1$, so $b = 5$. Check the $x$ coefficient: $c - 2b = -3 - 10 = -13$. Correct.

So $f(x) = (x - 2)(2x^2 + 5x - 3)$. Factorise the quadratic with the $ac$ method (product $-6$, sum $5$: the numbers $6$ and $-1$):
$$2x^2 + 5x - 3 = (2x - 1)(x + 3).$$
Hence
$$f(x) = (x - 2)(2x - 1)(x + 3).$$
(c) $f(x) = 0$ gives $x = 2$, $x = \tfrac12$ or $x = -3$.
:::

::: example d2 | A factor of the form (ax + b)
Given that $(2x + 1)$ is a factor of $g(x) = 4x^3 + 4x^2 - x - 1$, factorise $g(x)$ completely.
--- solution
**Confirm the factor** (good practice even when given): $g\!\left(-\tfrac12\right) = 4\left(-\tfrac18\right) + 4\left(\tfrac14\right) + \tfrac12 - 1 = -\tfrac12 + 1 + \tfrac12 - 1 = 0$.

**Compare coefficients.** Write $4x^3 + 4x^2 - x - 1 \equiv (2x + 1)(px^2 + qx + r)$.

- $x^3$: $2p = 4$, so $p = 2$.
- Constant: $r = -1$.
- $x^2$: $2q + p = 4$, so $2q = 2$ and $q = 1$.
- Check $x$: $2r + q = -2 + 1 = -1$. Correct.

So $g(x) = (2x + 1)(2x^2 + x - 1)$, and $2x^2 + x - 1 = (2x - 1)(x + 1)$. Hence
$$g(x) = (2x + 1)(2x - 1)(x + 1).$$
**Alternative.** Grouping works too: $4x^2(x + 1) - (x + 1) = (x + 1)(4x^2 - 1) = (x + 1)(2x - 1)(2x + 1)$.
:::

::: example d2 | Unknown coefficients from two factors
$f(x) = 2x^3 + ax^2 + bx - 6$, where $a$ and $b$ are constants. Given that $(x - 2)$ and $(x + 1)$ are both factors of $f(x)$, find $a$ and $b$, and factorise $f(x)$ completely.
--- solution
By the factor theorem, $f(2) = 0$ and $f(-1) = 0$.

$f(2) = 16 + 4a + 2b - 6 = 0 \Rightarrow 4a + 2b = -10 \Rightarrow 2a + b = -5. \quad (1)$

$f(-1) = -2 + a - b - 6 = 0 \Rightarrow a - b = 8. \quad (2)$

Adding (1) and (2): $3a = 3$, so $a = 1$; then from (2), $b = -7$.

So $f(x) = 2x^3 + x^2 - 7x - 6$. Since $(x - 2)(x + 1) = x^2 - x - 2$ is a factor, the third factor is linear, $(px + q)$ with $p = 2$ (leading coefficients) and $-2q = -6$, so $q = 3$:
$$f(x) = (x - 2)(x + 1)(2x + 3).$$
**Check** by expanding: $(x^2 - x - 2)(2x + 3) = 2x^3 + x^2 - 7x - 6$.
:::

::: example d3 | A quartic and its inequality
$h(x) = x^4 - x^3 - 7x^2 + x + 6$.
(a) Show that $(x - 1)$ and $(x + 1)$ are factors of $h(x)$.
(b) Factorise $h(x)$ completely.
(c) Solve $h(x) < 0$.
--- solution
(a) $h(1) = 1 - 1 - 7 + 1 + 6 = 0$ and $h(-1) = 1 + 1 - 7 - 1 + 6 = 0$. By the factor theorem, $(x - 1)$ and $(x + 1)$ are factors.

(b) So $(x - 1)(x + 1) = x^2 - 1$ is a factor. Write
$$x^4 - x^3 - 7x^2 + x + 6 \equiv (x^2 - 1)(x^2 + px + q).$$
Constants: $-q = 6$, so $q = -6$. Coefficient of $x^3$: $p = -1$. Check $x^2$: $q - 1 = -7$. Correct. Check $x$: $-p = 1$. Correct.

So $h(x) = (x^2 - 1)(x^2 - x - 6)$, and therefore
$$h(x) = (x - 1)(x + 1)(x - 3)(x + 2).$$
(c) Critical values, in order: $-2, -1, 1, 3$, all single roots. The leading coefficient is positive, so $h(x) > 0$ for $x > 3$, and the sign alternates at each root going left:

| $x < -2$ | $-2 < x < -1$ | $-1 < x < 1$ | $1 < x < 3$ | $x > 3$ |
|---|---|---|---|---|
| $+$ | $-$ | $+$ | $-$ | $+$ |

Hence $h(x) < 0$ for $-2 < x < -1$ or $1 < x < 3$.

**Check.** $h(0) = 6 > 0$, consistent with the middle interval; $h(2) = 16 - 8 - 28 + 2 + 6 = -12 < 0$, consistent with $1 < x < 3$.
:::

::: stretch | A repeated factor and a divisibility property
(a) Find the constants $a$ and $b$ for which $(x - 1)^2$ is a factor of $x^4 + ax + b$, and show that the equation $x^4 + ax + b = 0$ then has no other real roots.
(b) Prove that if $f(x)$ is a polynomial with integer coefficients and $m$, $n$ are distinct integers, then $m - n$ divides $f(m) - f(n)$. Deduce that no polynomial with integer coefficients satisfies $f(1) = 2$ and $f(3) = 5$.
--- solution
(a) If $(x - 1)^2$ is a factor, the other factor is a monic quadratic:
$$x^4 + ax + b \equiv (x^2 - 2x + 1)(x^2 + cx + d).$$
Expanding the right side:
$$x^4 + (c - 2)x^3 + (d - 2c + 1)x^2 + (c - 2d)x + d.$$
Equating coefficients:

- $x^3$: $c - 2 = 0$, so $c = 2$;
- $x^2$: $d - 4 + 1 = 0$, so $d = 3$;
- $x$: $a = c - 2d = 2 - 6 = -4$;
- constant: $b = d = 3$.

So $a = -4$, $b = 3$, and $x^4 - 4x + 3 \equiv (x - 1)^2(x^2 + 2x + 3)$. The quadratic factor has discriminant $4 - 12 = -8 < 0$, so it has no real roots, and the only real root of $x^4 - 4x + 3 = 0$ is the double root $x = 1$.

(b) Write $f(x) = \sum_k c_kx^k$ with integer $c_k$. Then
$$f(m) - f(n) = \sum_k c_k\left(m^k - n^k\right),$$
and each $m^k - n^k = (m - n)\left(m^{k-1} + m^{k-2}n + \cdots + n^{k-1}\right)$, where the second bracket is an integer. So every term is $(m - n)$ times an integer, and so is the sum: $m - n$ divides $f(m) - f(n)$. $\blacksquare$

If $f(1) = 2$ and $f(3) = 5$, then $3 - 1 = 2$ would divide $5 - 2 = 3$, which is false. So no such polynomial with integer coefficients exists.

**Comment.** Part (a) is the factor theorem pushed one step further: a double root needs the factor twice, which gives two conditions on the coefficients. Part (b) is the identity behind the second proof of the factor theorem, turned into a number-theory tool; it is a classic in STEP and Olympiad problems.
:::

# Common mistakes
- Testing the wrong value: for $(x + 3)$ you need $f(-3)$, not $f(3)$; for $(2x - 1)$ you need $f\!\left(\tfrac12\right)$, not $f(1)$ or $f(2)$.
- Showing $f(a) = 0$ but not writing the conclusion "so $(x - a)$ is a factor", which loses the final mark in "show that" questions.
- Subtraction sign errors in long division, especially $-5x^2 - (-4x^2)$.
- Forgetting placeholder zeros, such as $0x^2$ in $x^3 - 7x - 6$, so the columns misalign.
- Stopping after the linear factor: "factorise completely" means factorising the quadratic too, or stating with its discriminant that it does not factorise.
- Missing a numerical factor: $2x^3 + \ldots$ cannot equal $(x - 2)(x - \tfrac12)(x + 3)$; it is $(x - 2)(2x - 1)(x + 3)$.
- Writing roots instead of factors, or factors instead of roots, when the question asks for the other.
- Sketching a repeated root as a crossing, or a cubic with the wrong end behaviour for a negative leading coefficient.
- Cancelling terms rather than factors in rational expressions, such as cancelling $x^2$ in $\dfrac{x^2 + 1}{x^2 + x}$.
- In sign tables, assuming signs always alternate when a factor is squared.

# Exam technique
- For every substitution, write the line in full: $f(2) = 2(2)^3 + (2)^2 - 13(2) + 6 = 0$. It is the method mark.
- Try small integer divisors of the constant term first: $\pm1$, then $\pm2$, and so on. If the leading coefficient is not 1, include fractions $\tfrac{p}{q}$ with $q$ dividing it.
- Before trying values, look for grouping or a quadratic in disguise.
- Compare coefficients to divide: write the quotient's leading term and constant term immediately, find the middle coefficient from one power, and check it with another.
- After factorising, expand mentally or check with one value (for example $x = 0$ gives the constant term).
- For a sketch, label the roots and the $y$-intercept with coordinates, and make the curve touch at a double root.
- For "hence" questions, use the factorisation you have just found rather than starting again.
- In unknown-coefficient questions, number your equations, solve simultaneously, and check with the final factorisation.

# Board notes
- **AQA 7357**: Section B (Algebra and functions), B6: manipulate polynomials algebraically, including expanding brackets and collecting like terms, factorisation and simple algebraic division; use of the factor theorem; simplify rational expressions including by factorising and cancelling, and algebraic division (by linear expressions only). AS content.
- **Pearson Edexcel 9MA0**: Topic 2, 2.6: the same content. The guidance says only division by $(ax + b)$ or $(ax - b)$ will be required, that students should know that if $f(x) = 0$ when $x = a$ then $(x - a)$ is a factor of $f(x)$, and that students may be asked to factorise cubics of the kind met in this lesson.
- **OCR H240**: Section 1.02, 1.02j: manipulate polynomials algebraically, including expanding brackets, collecting like terms, factorisation and simple algebraic division; use of the factor theorem; and simplifying rational expressions by factorising and cancelling. OCR uses "show detailed reasoning" on questions where a calculator could find the roots.
- **The remainder theorem** appeared in the A-level specifications before 2017 but is not named in the current subject content of any of the three boards; questions ask for factors. It remains useful for checking and appears in TMUA, MAT and STEP.
- **Division by quadratics** is not required at A-level Mathematics on any board (it can arise in Further Mathematics). Equating coefficients with a quadratic divisor, as in the stretch problem, is still a valid identity method.
- **TMUA** asks quick factor-theorem and remainder questions in multiple-choice form, often combined with counting real roots; **STEP** and **MAT** extend to repeated roots and integer-coefficient arguments like the stretch problem.

# Connections
- **Quadratics and the discriminant**: the quadratic factor of a cubic is analysed with the discriminant and factorised with the $ac$ method.
- **Simultaneous equations and inequalities**: unknown coefficients lead to simultaneous equations; sign tables extend quadratic inequalities to polynomials.
- **Algebraic fractions and partial fractions**: denominators are factorised with the factor theorem, and improper fractions are divided first.
- **Graphs and transformations**: sketching cubics and quartics from their roots and end behaviour.
- **Differentiation**: stationary points of a quartic need the roots of a cubic derivative; a double root of $f$ is also a root of $f'$.
- **Integration**: roots of a polynomial split an area into regions above and below the axis.
- **Proof**: the factor theorem has two short proofs, and "at most $n$ roots" is a neat proof by contradiction.
- **Further Mathematics**: complex roots, conjugate pairs and relations between roots and coefficients.

# Summary
- A polynomial has non-negative integer powers; its degree is the highest power, and degrees add when polynomials are multiplied.
- Identically equal polynomials have equal coefficients; use equating coefficients or substituting values.
- Division by $(x - a)$ gives $f(x) \equiv (x - a)q(x) + r$ with a constant remainder $r$; use long division with placeholders, or compare coefficients.
- Putting $x = a$ shows $r = f(a)$. **Factor theorem**: $f(a) = 0 \iff (x - a)$ is a factor; and $f\!\left(\tfrac ba\right) = 0 \iff (ax - b)$ is a factor.
- To factorise a cubic: find a root among $\pm\tfrac{\text{divisors of constant}}{\text{divisors of leading coefficient}}$, divide, then factorise or test the quadratic with its discriminant.
- Single roots cross the axis, double roots touch, triple roots cross with a flat tangent; end behaviour comes from the leading term.
- Polynomial inequalities: factorise, critical values, sign table; squared factors do not change sign.
- Unknown coefficients: one equation per known factor, then solve simultaneously.
- Simplify rational expressions by cancelling common factors only.

# Sources
- AQA, A-level Mathematics specification 7357, Section B: Algebra and functions, B6 (polynomials, algebraic division, the factor theorem, rational expressions). https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7357/specification/subject-content/b-algebra-and-functions
- Pearson Edexcel, A-level Mathematics specification 9MA0, Topic 2: Algebra and functions, 2.6, with its guidance on division by linear expressions and the factor theorem.
- OCR, A-level Mathematics A specification H240, Section 1.02, reference 1.02j; OCR Pure Mathematics Algebra delivery guide (simple algebraic division, any correct method accepted, division by non-linear expressions excluded). https://ocr-live-prd95.cambridgeassessment.org.uk/Images/407032-pure-mathematics-algebra-delivery-guide.docx
- MEI, A level Mathematics scheme of work, unit 06 Polynomials (the factor theorem as a proof opportunity, common errors in division). https://mei.org.uk/files/sow/06-polynomials.pdf
- TLMaths, A-level Maths, Year 1 Pure section B: algebraic division, the factor theorem and sketching cubics. https://sites.google.com/view/tlmaths/home/a-level-maths
- Maths Genie, A Level Maths (Edexcel 9MA0) videos: algebraic division and the factor theorem. https://mathsgenie.co.uk/a-level/maths/edexcel/videos
- STEP Support Programme, Foundation assignments on polynomials, for problems like the stretch question. https://step.maths.org/

# Retrieval
Q: State the factor theorem.
A: For a polynomial $f(x)$, $f(a) = 0$ if and only if $(x - a)$ is a factor of $f(x)$.
Q: Which value do you substitute to test whether $(2x + 3)$ is a factor?
A: $x = -\tfrac32$, the value that makes $2x + 3$ zero.
Q: Why is the remainder on dividing by $(x - a)$ equal to $f(a)$?
A: Put $x = a$ in the identity $f(x) \equiv (x - a)q(x) + r$: the first term vanishes, leaving $f(a) = r$.
Q: Factorise $x^3 + 3x^2 - 4$ completely.
A: $(x - 1)(x + 2)^2$.
Q: What are the possible rational roots of a polynomial with integer coefficients?
A: $\pm\tfrac pq$ where $p$ divides the constant term and $q$ divides the leading coefficient.
Q: How does the graph behave at a double root?
A: It touches the axis and turns back, without changing sign.
Q: What is the degree of the product of polynomials of degrees $m$ and $n$?
A: $m + n$.
Q: Why do you write $0x^2$ when dividing $x^3 - 7x - 6$?
A: As a placeholder, so that every power has its own column in the long division.
Q: Factorise $a^3 - b^3$.
A: $(a - b)(a^2 + ab + b^2)$.
Q: How many real roots can a cubic have?
A: At least one, and at most three (3 distinct, 2 with one repeated, or 1).
Q: Simplify $\dfrac{2x^2 + 5x - 3}{x^2 + 3x}$.
A: $\dfrac{2x - 1}{x}$, after cancelling the common factor $(x + 3)$.

# Questions
::: q numeric d1 id=pft-01 sec=1 kind=detail answer=5 tol=0
What is the degree of $(2x^3 + 1)(x^2 - x)$?
--- explanation
Degrees add when polynomials are multiplied: $3 + 2 = 5$. The leading term is $2x^3 \times x^2 = 2x^5$, which nothing else can cancel.
:::

::: q mcq d1 id=pft-02 sec=2
Which of these is **not** a polynomial?
- [ ] $\sqrt2\,x^3 - \pi x$
- [ ] $7$
- [x] $x^2 + \dfrac{3}{x}$
- [ ] $(x - 1)^4$
- [ ] $\tfrac12x^2 + x$
--- explanation
$\tfrac3x = 3x^{-1}$ has a negative power. Coefficients may be any real numbers ($\sqrt 2$, $\pi$, $\tfrac12$), a constant is a polynomial of degree 0, and $(x - 1)^4$ expands to a quartic.
:::

::: q mcq d2 id=pft-03 sec=2 kind=detail
What does the statement $ax^2 + bx + c \equiv 3x^2 - 5x + 2$ allow you to conclude?
- [ ] Only that the two sides are equal when $x = 0$.
- [ ] That $x = 1$ or $x = \tfrac23$.
- [x] That $a = 3$, $b = -5$ and $c = 2$, because identically equal polynomials have equal coefficients.
- [ ] Nothing, unless a value of $x$ is given.
- [ ] That $a + b + c = 0$ only.
--- explanation
$\equiv$ means equal for every $x$, so the difference is the zero polynomial and every coefficient matches. The roots $1$ and $\tfrac23$ answer a different question (solving $3x^2 - 5x + 2 = 0$).
:::

::: q numeric d1 id=pft-04 sec=2 answer=-2 tol=0
Find the coefficient of $x$ in the expansion of $(x + 2)(x^2 - 3x + 4)$.
--- explanation
The $x$ terms are $x \times 4 = 4x$ and $2 \times (-3x) = -6x$, giving $-2x$. The full expansion is $x^3 - x^2 - 2x + 8$.
:::

::: q mcq d2 id=pft-05 sec=3
What are the quotient and remainder when $x^3 + 2x^2 - 5x + 7$ is divided by $(x - 1)$?
- [ ] Quotient $x^2 + 3x - 2$, remainder 0
- [x] Quotient $x^2 + 3x - 2$, remainder 5
- [ ] Quotient $x^2 + x - 6$, remainder 13
- [ ] Quotient $x^2 + 3x + 2$, remainder 5
- [ ] Quotient $x^2 - 3x - 2$, remainder 9
--- explanation
$(x - 1)(x^2 + 3x - 2) = x^3 + 2x^2 - 5x + 2$, so the remainder is $7 - 2 = 5$. Check: $f(1) = 1 + 2 - 5 + 7 = 5$. Quotient $x^2 + x - 6$ with remainder 13 is the result of dividing by $(x + 1)$ instead, the classic sign error of using the wrong factor.
:::

::: q mcq d1 id=pft-06 sec=3 kind=detail
Before dividing $x^3 - 7x - 6$ by $(x + 1)$ using long division, why do you rewrite it as $x^3 + 0x^2 - 7x - 6$?
- [ ] Because the factor theorem requires every coefficient to be non-zero.
- [x] So that each power of $x$ has its own column and like terms line up during subtraction.
- [ ] To change the value of the polynomial so that it divides exactly.
- [ ] Because $(x + 1)$ is only a factor of polynomials with an $x^2$ term.
- [ ] It is unnecessary and changes the quotient.
--- explanation
The placeholder $0x^2$ does not change the polynomial; it keeps the columns aligned. Without it, the $-x^2$ produced in the first subtraction has nowhere to go and errors follow.
:::

::: q numeric d2 id=pft-07 sec=3 answer=1 tol=0
Find the remainder when $2x^3 - x^2 + 4$ is divided by $(x + 1)$.
--- explanation
By division, $2x^3 - x^2 + 0x + 4 \equiv (x + 1)(2x^2 - 3x + 3) + 1$. The remainder theorem confirms it: $f(-1) = -2 - 1 + 4 = 1$.
:::

::: q mcq d1 id=pft-08 sec=4
Which of the following is a factor of $f(x) = x^3 - 6x^2 + 11x - 6$?
- [ ] $(x + 1)$
- [ ] $(x + 2)$
- [x] $(x - 3)$
- [ ] $(x + 3)$
- [ ] $(x - 4)$
--- explanation
$f(3) = 27 - 54 + 33 - 6 = 0$, so $(x - 3)$ is a factor; in fact $f(x) = (x - 1)(x - 2)(x - 3)$. $f(-1) = -24$, $f(-2) = -60$, $f(-3) = -120$ and $f(4) = 6$ are all non-zero.
:::

::: q mcq d2 id=pft-09 sec=4 kind=detail
Which calculation tests whether $(2x - 1)$ is a factor of $f(x)$?
- [ ] $f(1)$
- [ ] $f(2)$
- [x] $f\!\left(\tfrac12\right)$
- [ ] $f\!\left(-\tfrac12\right)$
- [ ] $f(-1)$
--- explanation
$(2x - 1) = 2\left(x - \tfrac12\right)$, so it is a factor exactly when $f\!\left(\tfrac12\right) = 0$. $f\!\left(-\tfrac12\right)$ tests $(2x + 1)$.
:::

::: q mcq d2 id=pft-10 sec=4 kind=detail
In the proof of the factor theorem, what key fact makes the remainder a constant when dividing by $(x - a)$?
- [ ] The polynomial has integer coefficients.
- [x] The remainder must have lower degree than the divisor, which has degree 1, so the remainder has degree 0.
- [ ] Every polynomial has a root at $x = a$.
- [ ] The quotient is always a quadratic.
- [ ] The leading coefficient is 1.
--- explanation
Division continues until what remains has lower degree than the divisor. For a linear divisor that means a constant $r$, and then $x = a$ in $f(x) \equiv (x - a)q(x) + r$ gives $r = f(a)$. No assumption on the coefficients or degree of $f$ is needed.
:::

::: q mcq d2 id=pft-11 sec=5
Factorise $2x^3 + x^2 - 13x + 6$ completely.
- [ ] $(x - 2)(x - 1)(2x + 3)$
- [x] $(x - 2)(2x - 1)(x + 3)$
- [ ] $(x + 2)(2x + 1)(x - 3)$
- [ ] $(x - 2)\left(x - \tfrac12\right)(x + 3)$
- [ ] $(x - 2)(2x^2 + 5x - 3)$
--- explanation
$f(2) = 0$ gives the factor $(x - 2)$ and the quotient $2x^2 + 5x - 3 = (2x - 1)(x + 3)$. The option with $\left(x - \tfrac12\right)$ has the right roots but loses the leading coefficient 2; the last option is not complete.
:::

::: q mcq d2 id=pft-12 sec=5 kind=detail
A polynomial with integer coefficients has leading coefficient 2 and constant term 3. Which of these **cannot** be a root?
- [ ] $-1$
- [ ] $\tfrac32$
- [ ] $-\tfrac12$
- [x] $\tfrac34$
- [ ] $3$
--- explanation
By the rational root test, a rational root $\tfrac pq$ in lowest terms has $p$ dividing 3 and $q$ dividing 2. $\tfrac34$ has $q = 4$, which does not divide 2. The other values are all possible candidates (whether they are actually roots depends on the other coefficients).
:::

::: q numeric d2 id=pft-13 sec=5 answer=1 tol=0
How many real roots does $x^3 - 2x^2 + x - 2 = 0$ have?
--- explanation
Grouping: $x^2(x - 2) + (x - 2) = (x - 2)(x^2 + 1)$. The quadratic $x^2 + 1$ has discriminant $-4 < 0$, so the only real root is $x = 2$.
:::

::: q mcq d2 id=pft-14 sec=5
Which is the complete factorisation of $x^3 - 27$ over the real numbers?
- [ ] $(x - 3)^3$
- [ ] $(x - 3)(x + 3)^2$
- [x] $(x - 3)(x^2 + 3x + 9)$
- [ ] $(x - 3)(x^2 - 3x + 9)$
- [ ] $(x - 3)(x + 3)(x - 9)$
--- explanation
Difference of cubes: $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$ with $b = 3$. The quadratic has discriminant $9 - 36 < 0$, so it does not factorise further. $(x - 3)^3$ expands to $x^3 - 9x^2 + 27x - 27$; $x^2 - 3x + 9$ belongs to the sum of cubes.
:::

::: q mcq d2 id=pft-15 sec=6
Which describes the graph of $y = (x - 1)(x + 2)^2$?
- [ ] It crosses the $x$-axis at $x = 1$, $x = 2$ and $x = -2$.
- [x] It touches the $x$-axis at $x = -2$, crosses it at $x = 1$, and meets the $y$-axis at $(0, -4)$.
- [ ] It touches the $x$-axis at $x = 1$ and crosses it at $x = -2$.
- [ ] It crosses at $x = -2$ and $x = 1$, with $y$-intercept $4$.
- [ ] It rises from the top left to the bottom right.
--- explanation
The squared factor gives a double root at $-2$ (touch); the single factor gives a crossing at 1. $y(0) = (-1)(4) = -4$. The leading coefficient is $+1$, so the graph goes from bottom left to top right.
:::

::: q mcq d2 id=pft-16 sec=6 kind=detail
At a root $x = a$ of multiplicity three, such as $y = (x - a)^3$, what does the graph do?
- [ ] Touches the axis and turns back without crossing.
- [x] Crosses the axis, flattening to a horizontal tangent at the root.
- [ ] Crosses the axis steeply with no flattening.
- [ ] Has a vertical asymptote.
- [ ] Does not meet the axis.
--- explanation
An odd power changes sign, so the curve crosses, but the cube makes it flat at the root (a point of inflection, like $y = x^3$ at the origin). Touching without crossing is the double-root behaviour.
:::

::: q mcq d2 id=pft-17 sec=6
Solve $(x + 2)(x - 1)(x - 3) > 0$.
- [ ] $x > 3$
- [ ] $x < -2$ or $1 < x < 3$
- [x] $-2 < x < 1$ or $x > 3$
- [ ] $-2 < x < 3$
- [ ] $x < -2$ or $x > 3$
--- explanation
The sign table gives $-, +, -, +$ on the four intervals from left to right, so the product is positive on $-2 < x < 1$ and $x > 3$. The option $x < -2$ or $1 < x < 3$ is the "$< 0$" set.
:::

::: q numeric d1 id=pft-18 sec=6 answer=-8 tol=0
Find the $y$-coordinate of the point where $y = -(x + 1)(x - 2)(x - 4)$ meets the $y$-axis.
--- explanation
At $x = 0$: $-(1)(-2)(-4) = -8$. Keep track of the leading minus sign and the two negative factors.
:::

::: q numeric d2 id=pft-19 sec=7 answer=3 tol=0
Given that $(x + 2)$ is a factor of $x^3 + kx^2 - 4x - 12$, find $k$.
--- explanation
$f(-2) = -8 + 4k + 8 - 12 = 4k - 12 = 0$, so $k = 3$. Then $f(x) = x^3 + 3x^2 - 4x - 12 = (x + 3)(x - 2)(x + 2)$.
:::

::: q mcq d2 id=pft-20 sec=7
$f(x) = x^3 + ax^2 + bx + 6$ has factors $(x - 1)$ and $(x - 2)$. What is the third linear factor?
- [ ] $(x - 3)$
- [x] $(x + 3)$
- [ ] $(x + 1)$
- [ ] $(x - 6)$
- [ ] $(x + 6)$
--- explanation
$f(1) = 0$ gives $a + b = -7$; $f(2) = 0$ gives $2a + b = -7$. So $a = 0$, $b = -7$, and $f(x) = x^3 - 7x + 6$. The constant term is $(-1)(-2)(c) = 6$, so $c = 3$ and the factor is $(x + 3)$. Indeed $f(-3) = -27 + 21 + 6 = 0$.
:::

::: q mcq d1 id=pft-21 sec=8
Simplify $\dfrac{2x^2 + 5x - 3}{x^2 + 3x}$.
- [ ] $\dfrac{2x - 1}{x + 3}$
- [x] $\dfrac{2x - 1}{x}$
- [ ] $\dfrac{2x + 5 - 3}{x + 3}$
- [ ] $2 + \dfrac{5 - 3}{3}$
- [ ] $\dfrac{2x + 1}{x}$
--- explanation
$\dfrac{(2x - 1)(x + 3)}{x(x + 3)} = \dfrac{2x - 1}{x}$. The third and fourth options cancel terms rather than factors; $(2x + 1)$ is a sign slip in factorising the numerator.
:::

::: q mcq d2 id=pft-22 sec=8 kind=detail
Why can $\dfrac{x^2 + 1}{x^2 + x}$ not be simplified by cancelling $x^2$?
- [ ] Because $x^2 + 1$ has no real roots.
- [x] Because $x^2$ is a term of the numerator, not a factor of the whole numerator; only common factors can be cancelled.
- [ ] Because the denominator is not a polynomial.
- [ ] Because cancelling is never allowed in algebraic fractions.
- [ ] It can: the result is $\dfrac{1}{x}$.
--- explanation
Cancelling divides the whole numerator and denominator by the same factor. $x^2 + 1$ has no factor in common with $x(x + 1)$, so the fraction is already in its simplest form. At $x = 2$ the fraction is $\tfrac56$, but $\tfrac1x = \tfrac12$.
:::

::: q mcq d2 id=pft-23 sec=9
A question says: "Use the factor theorem to show that $(x + 3)$ is a factor of $f(x) = x^3 + 2x^2 - 5x - 6$." Which answer earns full marks?
- [ ] "Dividing $f(x)$ by $(x + 3)$ gives a remainder of 0."
- [ ] "$f(3) = 27 + 18 - 15 - 6 = 24$."
- [x] "$f(-3) = -27 + 18 + 15 - 6 = 0$, so by the factor theorem $(x + 3)$ is a factor."
- [ ] "$f(-3) = 0$."
- [ ] "A calculator shows $x = -3$ is a root."
--- explanation
The answer must use the factor theorem (substitute $x = -3$), show the substitution, reach 0, and state the conclusion. Division does not use the factor theorem; $f(3)$ tests the wrong value; a bare "$f(-3) = 0$" omits the working and conclusion.
:::

::: q written d2 id=pft-24 sec=5 marks=6
$f(x) = 2x^3 - 3x^2 - 11x + 6$.
(a) Use the factor theorem to show that $(x - 3)$ is a factor of $f(x)$.
(b) Factorise $f(x)$ completely.
(c) Hence solve $f(x) = 0$.
--- markscheme
- M1 Attempts $f(3)$ with the substitution shown.
- A1 $f(3) = 54 - 27 - 33 + 6 = 0$, with the conclusion that $(x - 3)$ is a factor.
- M1 Divides by $(x - 3)$ or compares coefficients to obtain a quadratic factor.
- A1 $2x^2 + 3x - 2$.
- M1 Factorises the quadratic: $(2x - 1)(x + 2)$, giving $f(x) = (x - 3)(2x - 1)(x + 2)$.
- A1 $x = 3$, $x = \tfrac12$, $x = -2$.
--- model
(a) $f(3) = 2(27) - 3(9) - 11(3) + 6 = 54 - 27 - 33 + 6 = 0$. So by the factor theorem $(x - 3)$ is a factor.

(b) $2x^3 - 3x^2 - 11x + 6 \equiv (x - 3)(2x^2 + bx + c)$. Constants: $-3c = 6$, so $c = -2$. $x^2$: $b - 6 = -3$, so $b = 3$. Check $x$: $c - 3b = -2 - 9 = -11$. Correct. So $f(x) = (x - 3)(2x^2 + 3x - 2) = (x - 3)(2x - 1)(x + 2)$.

(c) $x = 3$, $x = \tfrac12$ or $x = -2$.
--- explanation
Check one root: $f(-2) = -16 - 12 + 22 + 6 = 0$.
:::

::: q written d3 id=pft-25 sec=4 marks=4
Prove the factor theorem: for a polynomial $f(x)$ and a constant $a$, $(x - a)$ is a factor of $f(x)$ if and only if $f(a) = 0$.
--- markscheme
- M1 Writes $f(x) \equiv (x - a)q(x) + r$ and justifies that $r$ is a constant (the divisor has degree 1).
- A1 Substitutes $x = a$ to obtain $f(a) = r$.
- A1 If $f(a) = 0$ then $r = 0$, so $f(x) \equiv (x - a)q(x)$ and $(x - a)$ is a factor.
- A1 Conversely, if $f(x) \equiv (x - a)q(x)$ then $f(a) = 0 \times q(a) = 0$; both directions stated.
--- model
Dividing $f(x)$ by the linear expression $(x - a)$ gives a quotient $q(x)$ and a remainder of lower degree than the divisor, so the remainder is a constant $r$:
$$f(x) \equiv (x - a)q(x) + r.$$
Since this holds for all $x$, put $x = a$: $f(a) = 0 \times q(a) + r = r$.

If $f(a) = 0$, then $r = 0$, so $f(x) \equiv (x - a)q(x)$ and $(x - a)$ is a factor.

Conversely, if $(x - a)$ is a factor, then $f(x) \equiv (x - a)q(x)$ for some polynomial $q$, so $f(a) = (a - a)q(a) = 0$.

Hence $(x - a)$ is a factor of $f(x)$ if and only if $f(a) = 0$. $\blacksquare$
--- explanation
The alternative proof uses $f(x) - f(a) = \sum c_k(x^k - a^k)$ and the fact that each $x^k - a^k$ has the factor $(x - a)$. Either proof earns full marks if both directions are covered.
:::

::: q written d3 id=pft-26 sec=7 marks=6
$f(x) = x^3 + ax^2 + bx - 8$, where $a$ and $b$ are constants. Given that $(x - 2)$ and $(x + 4)$ are factors of $f(x)$, find $a$ and $b$, and factorise $f(x)$ completely.
--- markscheme
- M1 Uses $f(2) = 0$: $8 + 4a + 2b - 8 = 0$.
- M1 Uses $f(-4) = 0$: $-64 + 16a - 4b - 8 = 0$.
- A1 Simplified equations, e.g. $2a + b = 0$ and $4a - b = 18$.
- M1 Solves simultaneously.
- A1 $a = 3$, $b = -6$.
- A1 $f(x) = (x - 2)(x + 4)(x + 1)$.
--- model
$f(2) = 8 + 4a + 2b - 8 = 0$, so $2a + b = 0$. (1)

$f(-4) = -64 + 16a - 4b - 8 = 0$, so $16a - 4b = 72$, that is $4a - b = 18$. (2)

Adding (1) and (2): $6a = 18$, so $a = 3$ and $b = -6$.

So $f(x) = x^3 + 3x^2 - 6x - 8$. Since $(x - 2)(x + 4) = x^2 + 2x - 8$ is a factor, the third factor is $(x + c)$ with $-8c = -8$, so $c = 1$:
$$f(x) = (x - 2)(x + 4)(x + 1).$$
--- explanation
Check: $f(-1) = -1 + 3 + 6 - 8 = 0$, and expanding $(x^2 + 2x - 8)(x + 1) = x^3 + 3x^2 - 6x - 8$.
:::

::: q written d3 id=pft-27 sec=6 marks=5
$f(x) = x^3 + 3x^2 - 4$.
(a) Show that $(x - 1)$ is a factor of $f(x)$ and factorise $f(x)$ completely.
(b) Hence solve the inequality $f(x) \le 0$.
--- markscheme
- B1 $f(1) = 1 + 3 - 4 = 0$, so $(x - 1)$ is a factor.
- M1 Obtains the quadratic factor $x^2 + 4x + 4$.
- A1 $f(x) = (x - 1)(x + 2)^2$.
- M1 Uses that $(x + 2)^2 \ge 0$, so the sign of $f(x)$ is the sign of $(x - 1)$ except at $x = -2$.
- A1 $x \le 1$.
--- model
(a) $f(1) = 1 + 3 - 4 = 0$, so by the factor theorem $(x - 1)$ is a factor. Comparing coefficients, $x^3 + 3x^2 - 4 \equiv (x - 1)(x^2 + 4x + 4)$, so $f(x) = (x - 1)(x + 2)^2$.

(b) $(x + 2)^2 \ge 0$ for all $x$, with equality only at $x = -2$. So $f(x) \le 0$ when $x - 1 \le 0$, or when $(x + 2)^2 = 0$. The first gives $x \le 1$, which already contains $x = -2$. Hence $f(x) \le 0$ for $x \le 1$.
--- explanation
A sign table that wrongly alternates at the double root would give $-2 \le x \le 1$, missing $x < -2$, where $f(-3) = -4 < 0$. The graph touches the axis at $-2$ and stays below it on both sides.
:::
