---
id: afm.further-algebra-and-functions.roots-of-polynomials
title: Roots of polynomials
version: 1
updated: 2026-12-28
minutes: 110
---
# Objectives
- State and prove the relationships between the roots and coefficients of quadratic, cubic and quartic equations, with the correct signs.
- Evaluate symmetric expressions in the roots, such as $\sum \alpha^2$, $\sum \frac{1}{\alpha}$, $\sum \alpha^3$ and $(\alpha + 1)(\beta + 1)(\gamma + 1)$, without solving the equation.
- Form an equation whose roots are a linear transformation of the roots of a given equation, by substitution and by the sums method, and know when each is faster.
- Use the fact that non-real roots of a polynomial with real coefficients occur in conjugate pairs to find unknown coefficients and the remaining roots.
- Solve problems where the roots satisfy a condition: an arithmetic or geometric progression, a repeated root, or a given relation between two roots.
- Set out solutions the way mark schemes reward, and recognise when "hence" demands one particular method.

# Prerequisites
- Factorising and expanding polynomials, the factor theorem, and solving quadratics (A-level Mathematics).
- Complex numbers: arithmetic, conjugates and the fact that $z \bar z = |z|^2$ is real (lesson *Arithmetic and conjugates*).
- Comfort with $\sum$ notation for a finite sum.
- Arithmetic and geometric sequences: the forms $a - d, a, a + d$ and $\frac{a}{r}, a, ar$.

# Why roots and coefficients matter
Suppose someone gives you the cubic $2x^3 - 3x^2 + 5x - 7 = 0$ and asks for the sum of the squares of its roots. Solving it is hopeless by hand: it has one irrational real root and two non-real ones. Yet the answer is a simple fraction, $-\tfrac{11}{4}$, and you will be able to write it down in two lines. The reason is that the coefficients of a polynomial already **encode** certain combinations of its roots. You never need the roots individually: their sum, the sum of their products in pairs, and their product are visible in the coefficients, and every **symmetric** expression in the roots can be built from those.

This idea is old. It is usually credited to François Viète (Latin name Vieta), a French lawyer and mathematician of the late sixteenth century, and the relationships are often called **Vieta's formulas**. They were one of the first glimpses of the deep fact, developed by Galois two centuries later, that the structure of a polynomial lies in how its roots can be permuted.

At A level the topic is in the compulsory **Core Pure** content of every Further Mathematics specification: Edexcel 9FM0 Core Pure section 4 (items 4.1 and 4.2), AQA 7367 section D (D1 and D2, with conjugate pairs in B3), and the OCR H245 Pure Core component. Typical questions are worth 5 to 9 marks and come in a small number of recognisable types:

1. given an equation, evaluate an expression in its roots;
2. form a new equation whose roots are related to the old ones;
3. given a non-real root, find unknown coefficients and the other roots;
4. given a condition on the roots (progression, repeated root, one root double another), find an unknown coefficient.

This lesson teaches each type with a method, proves every relationship it uses, and shows the setting-out that gains every mark.

Pause and predict: the quadratic $x^2 - 7x + 10 = 0$ has roots 2 and 5. What are their sum and product, and where do you see those numbers in the equation?

# Quadratics: sum and product of roots
Start where the idea is clearest. If a quadratic $ax^2 + bx + c = 0$ (with $a \ne 0$) has roots $\alpha$ and $\beta$, then the polynomial has factors $(x - \alpha)$ and $(x - \beta)$, so
$$ax^2 + bx + c = a(x - \alpha)(x - \beta).$$
This is an **identity**: it holds for every $x$, real or complex. That is the key point, and it is why the method works even when the roots are complex. Expand the right-hand side:
$$a(x - \alpha)(x - \beta) = a x^2 - a(\alpha + \beta)x + a\alpha\beta.$$
Two polynomials are identical only if their coefficients are equal, so comparing coefficients of $x$ and the constant terms:
$$b = -a(\alpha + \beta), \qquad c = a\alpha\beta,$$
that is,
$$\alpha + \beta = -\frac{b}{a}, \qquad \alpha\beta = \frac{c}{a}.$$

Check with the prediction: $x^2 - 7x + 10$ has $a = 1$, $b = -7$, $c = 10$, so the sum is $7$ and the product is $10$. Indeed $2 + 5 = 7$ and $2 \times 5 = 10$.

**A second view, from the quadratic formula.** The roots are $\frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$. Adding them, the square roots cancel and leave $\frac{-2b}{2a} = -\frac{b}{a}$. Multiplying them uses the difference of two squares: $\frac{b^2 - (b^2 - 4ac)}{4a^2} = \frac{4ac}{4a^2} = \frac{c}{a}$. Both views agree, but only the first generalises to cubics and quartics, where there is no formula you would want to use.

**Why the signs alternate.** Dividing by $a$ gives the monic form $x^2 + \frac{b}{a}x + \frac{c}{a}$. In $(x - \alpha)(x - \beta)$ each root carries a minus sign. The $x$ coefficient comes from choosing one root and one $x$, so it carries one minus sign: $-(\alpha + \beta)$. The constant comes from choosing both roots, two minus signs, so it is $+\alpha\beta$. This counting of minus signs is the whole pattern, and it continues for higher degrees.

**Turning it round: building a quadratic from its roots.** If you know the sum $S$ and product $P$ of two numbers, those numbers are the roots of
$$x^2 - Sx + P = 0.$$
This is the reverse direction, and it is how you **form a new equation**. Any non-zero multiple is also valid, so you can clear fractions at the end: exam questions usually ask for integer coefficients.

**Expressions in the roots.** An expression such as $\alpha^2 + \beta^2$ is **symmetric**: swapping $\alpha$ and $\beta$ leaves it unchanged. Every symmetric expression in two roots can be written in terms of $\alpha + \beta$ and $\alpha\beta$. The ones you need most:
$$\alpha^2 + \beta^2 = (\alpha + \beta)^2 - 2\alpha\beta,$$
$$\frac{1}{\alpha} + \frac{1}{\beta} = \frac{\alpha + \beta}{\alpha\beta},$$
$$\alpha^3 + \beta^3 = (\alpha + \beta)^3 - 3\alpha\beta(\alpha + \beta),$$
$$(\alpha - \beta)^2 = (\alpha + \beta)^2 - 4\alpha\beta.$$
Each comes from expanding the right-hand side and checking. For instance $(\alpha + \beta)^3 = \alpha^3 + 3\alpha^2\beta + 3\alpha\beta^2 + \beta^3 = \alpha^3 + \beta^3 + 3\alpha\beta(\alpha + \beta)$, which rearranges to the third line. The last line explains the discriminant: $(\alpha - \beta)^2 = \frac{b^2}{a^2} - \frac{4c}{a} = \frac{b^2 - 4ac}{a^2}$, so $b^2 - 4ac$ is, up to the positive factor $a^2$, the square of the difference of the roots. It is zero exactly when the roots coincide, and negative exactly when $\alpha - \beta$ is imaginary.

Pause and predict: for $3x^2 - 6x + 2 = 0$, what is $\alpha^2 + \beta^2$? (Answer in the Questions.)

# Cubics: three relationships
Let the cubic $ax^3 + bx^2 + cx + d = 0$ have roots $\alpha$, $\beta$, $\gamma$. The same argument gives the identity
$$ax^3 + bx^2 + cx + d = a(x - \alpha)(x - \beta)(x - \gamma).$$
Expand the right-hand side carefully. First $(x - \alpha)(x - \beta) = x^2 - (\alpha + \beta)x + \alpha\beta$. Multiply by $(x - \gamma)$:
$$x^3 - (\alpha + \beta)x^2 + \alpha\beta x - \gamma x^2 + \gamma(\alpha + \beta)x - \alpha\beta\gamma$$
$$= x^3 - (\alpha + \beta + \gamma)x^2 + (\alpha\beta + \beta\gamma + \gamma\alpha)x - \alpha\beta\gamma.$$
Comparing coefficients with $x^3 + \frac{b}{a}x^2 + \frac{c}{a}x + \frac{d}{a}$:
$$\sum \alpha = \alpha + \beta + \gamma = -\frac{b}{a},$$
$$\sum \alpha\beta = \alpha\beta + \beta\gamma + \gamma\alpha = \frac{c}{a},$$
$$\alpha\beta\gamma = -\frac{d}{a}.$$

The notation $\sum \alpha$ and $\sum \alpha\beta$ is standard in Further Mathematics: $\sum \alpha\beta$ means the sum of the products of the roots **two at a time**, each pair counted once. With three roots there are $\binom{3}{2} = 3$ pairs. Mark schemes accept either the sigma notation or the terms written out, but write them out at least once if there is any chance of ambiguity.

**The sign pattern.** Read the coefficients from the top, after dividing by $a$: minus, plus, minus. One root at a time takes a minus; two at a time, plus; three at a time, minus. A quick check you can always do: if the roots are 1, 2 and 3, the polynomial is $(x - 1)(x - 2)(x - 3) = x^3 - 6x^2 + 11x - 6$, and $1 + 2 + 3 = 6$, $1 \cdot 2 + 2 \cdot 3 + 3 \cdot 1 = 11$, $1 \cdot 2 \cdot 3 = 6$. If you ever doubt a sign in an exam, test it on this cubic in the margin; it takes ten seconds.

**What the three numbers tell you, one way to see it.** The product $\alpha\beta\gamma = -\frac{d}{a}$ is linked to the $y$-intercept: put $x = 0$ in the identity and you get $d = a(-\alpha)(-\beta)(-\gamma) = -a\alpha\beta\gamma$. The interactive graph below lets you choose the roots directly.

::: viz plot x=-4:5 y=-20:20 | The curve $y = (x - a)(x - b)(x - c)$ with roots $a$, $b$, $c$. Set $a = -1$, $b = 2$, $c = 3$: this is $x^3 - 4x^2 + x + 6$, and the curve crosses the $y$-axis at $6 = -abc$. Now move any one root and watch the $y$-intercept change sign whenever a root crosses zero, because the product of the roots changes sign.
y = (x - a)*(x - b)*(x - c)
param a = -1 [-3, 4]
param b = 2 [-3, 4]
param c = 3 [-3, 4]
:::

**The relationships hold for complex roots too.** Nothing in the derivation assumed the roots were real; it only used the factor theorem and comparing coefficients, both of which work over the complex numbers. This is why you can find the sum of the squares of the roots of a cubic with two non-real roots, and why the answer can be negative (as it is for $2x^3 - 3x^2 + 5x - 7 = 0$ in Worked example 2). A negative value of $\sum \alpha^2$ is immediate proof that not all the roots are real, since squares of real numbers are never negative.

**A useful trick with $f(k)$.** Products such as $(\alpha + 1)(\beta + 1)(\gamma + 1)$ can be found in one line from the identity. Write $f(x) = a(x - \alpha)(x - \beta)(x - \gamma)$ and substitute $x = -1$:
$$f(-1) = a(-1 - \alpha)(-1 - \beta)(-1 - \gamma) = -a(1 + \alpha)(1 + \beta)(1 + \gamma).$$
So $(1 + \alpha)(1 + \beta)(1 + \gamma) = -\frac{f(-1)}{a}$. In general $(k - \alpha)(k - \beta)(k - \gamma) = \frac{f(k)}{a}$. Expanding and using the three relationships gives the same answer, and is what a "hence" question may require, but the $f(k)$ trick is an excellent check.

# Quartics and the general pattern
For the quartic $ax^4 + bx^3 + cx^2 + dx + e = 0$ with roots $\alpha$, $\beta$, $\gamma$, $\delta$, exactly the same argument gives four relationships:
$$\sum \alpha = -\frac{b}{a}, \qquad \sum \alpha\beta = \frac{c}{a}, \qquad \sum \alpha\beta\gamma = -\frac{d}{a}, \qquad \alpha\beta\gamma\delta = \frac{e}{a}.$$
Here $\sum \alpha\beta$ has $\binom{4}{2} = 6$ terms ($\alpha\beta + \alpha\gamma + \alpha\delta + \beta\gamma + \beta\delta + \gamma\delta$) and $\sum \alpha\beta\gamma$ has $\binom{4}{3} = 4$ terms ($\alpha\beta\gamma + \alpha\beta\delta + \alpha\gamma\delta + \beta\gamma\delta$).

**Proof.** Expanding $(x - \alpha)(x - \beta)(x - \gamma)(x - \delta)$ term by term means choosing, from each of the four brackets, either the $x$ or the $-$root. The coefficient of $x^{4 - m}$ comes from every way of choosing $m$ of the roots (and $x$ from the other brackets), and each such choice contributes the product of those $m$ roots times $(-1)^m$. So the coefficient of $x^{4 - m}$ in the monic polynomial is $(-1)^m e_m$, where $e_m$ is the sum of all products of $m$ roots. This is the general rule, for any degree $n$:

> For $a_n x^n + a_{n-1}x^{n-1} + \cdots + a_0 = 0$ with roots $\alpha_1, \ldots, \alpha_n$, the sum of the products of the roots taken $m$ at a time is $(-1)^m \dfrac{a_{n-m}}{a_n}$.

The $e_m$ are called the **elementary symmetric polynomials** of the roots. The general result is not on any A-level specification beyond degree four, but understanding the counting argument means you never need to memorise the quartic separately.

**Two worked facts about a quartic.** For $x^4 - 2x^3 + 3x^2 - x + 5 = 0$: $\sum \alpha = 2$, $\sum \alpha\beta = 3$, $\sum \alpha\beta\gamma = 1$ (note the sign: $-\frac{-1}{1}$), and $\alpha\beta\gamma\delta = 5$. Then $\sum \alpha^2 = (\sum \alpha)^2 - 2\sum\alpha\beta = 4 - 6 = -2$, so this quartic has at least two non-real roots. And $\sum \frac{1}{\alpha} = \frac{\sum \alpha\beta\gamma}{\alpha\beta\gamma\delta} = \frac15$, because over the common denominator $\alpha\beta\gamma\delta$ each reciprocal $\frac{1}{\alpha}$ becomes $\frac{\beta\gamma\delta}{\alpha\beta\gamma\delta}$.

**Missing terms.** If a power of $x$ is absent, its coefficient is zero, and so is the corresponding sum. In $2x^4 - x^3 + 3x - 8 = 0$ there is no $x^2$ term, so $\sum \alpha\beta = 0$. Students often skip a zero coefficient and shift all the others along; write the equation with every power showing, $2x^4 - x^3 + 0x^2 + 3x - 8$, before reading off.

Pause and predict: in $2x^4 - x^3 + 3x - 8 = 0$, what is $\sum \alpha\beta\gamma$, and what is the product of the roots?

# Symmetric expressions in the roots
The exam skill is to rewrite a requested expression in terms of the elementary sums. There are three main tools.

**Tool 1: algebraic identities.** For three roots, square the sum:
$$\left(\sum \alpha\right)^2 = \alpha^2 + \beta^2 + \gamma^2 + 2(\alpha\beta + \beta\gamma + \gamma\alpha),$$
so
$$\sum \alpha^2 = \left(\sum \alpha\right)^2 - 2\sum \alpha\beta.$$
This is the same formula as for quadratics and quartics: the identity does not depend on how many roots there are. Other standard identities:
$$\sum \frac{1}{\alpha} = \frac{\sum \alpha\beta}{\alpha\beta\gamma}, \qquad \sum \alpha^2\beta^2 = \left(\sum\alpha\beta\right)^2 - 2\alpha\beta\gamma\sum\alpha, \qquad \sum \frac{1}{\alpha^2} = \frac{\sum \alpha^2\beta^2}{(\alpha\beta\gamma)^2}.$$
The middle one comes from squaring $\alpha\beta + \beta\gamma + \gamma\alpha$: the cross terms are $2(\alpha\beta \cdot \beta\gamma + \beta\gamma \cdot \gamma\alpha + \gamma\alpha \cdot \alpha\beta) = 2\alpha\beta\gamma(\beta + \gamma + \alpha)$.

**Tool 2: use the equation itself.** Each root satisfies the equation. For a cubic $ax^3 + bx^2 + cx + d = 0$ that means
$$a\alpha^3 + b\alpha^2 + c\alpha + d = 0,$$
and the same for $\beta$ and $\gamma$. Add the three equations:
$$a\sum\alpha^3 + b\sum\alpha^2 + c\sum\alpha + 3d = 0.$$
Note the $3d$: the constant appears once for each root. This gives $\sum \alpha^3$ from quantities you already know, with far less algebra than the identity $\sum\alpha^3 = (\sum\alpha)^3 - 3\sum\alpha\sum\alpha\beta + 3\alpha\beta\gamma$. Multiply each equation by $\alpha$ (or $\beta$, $\gamma$) before adding and you get the next power sum, and so on: this is a recurrence for the power sums.

**Tool 3: think of a new equation.** Sometimes the cleanest route to an expression like $\sum \frac{1}{\alpha^2}$ is to form the equation whose roots are $\frac{1}{\alpha}$ (reverse the coefficients, see the next section) and then use Tool 1 on that equation.

The hardest idea in this section is the power-sum recurrence, so here it is step by step, then numerically.

::: viz steps | Power sums of the roots of $x^3 - 3x^2 + x + 2 = 0$ without solving it. Step through and predict each line before revealing it.
**The elementary sums.** $a = 1$, $b = -3$, $c = 1$, $d = 2$, so $\sum\alpha = 3$, $\sum\alpha\beta = 1$, $\alpha\beta\gamma = -2$. Write $S_k = \alpha^k + \beta^k + \gamma^k$; then $S_0 = 3$ (three roots, each to the power 0) and $S_1 = 3$.
--- step
**$S_2$ by the identity.** $S_2 = (\sum\alpha)^2 - 2\sum\alpha\beta = 9 - 2 = 7$.
--- step
**Each root satisfies the equation.** $\alpha^3 = 3\alpha^2 - \alpha - 2$, and the same for $\beta$, $\gamma$.
--- step
**Add the three.** $S_3 = 3S_2 - S_1 - 2S_0 = 3(7) - 3 - 2(3) = 12$. The constant term contributes $-2$ three times, which is why it multiplies $S_0 = 3$.
--- step
**Multiply by $\alpha$ first and add.** $\alpha^4 = 3\alpha^3 - \alpha^2 - 2\alpha$, so $S_4 = 3S_3 - S_2 - 2S_1 = 36 - 7 - 6 = 23$. The pattern $S_{k+3} = 3S_{k+2} - S_{k+1} - 2S_k$ now gives every power sum.
:::

The numerical check: this cubic factorises as $(x - 2)(x^2 - x - 1)$, so its roots are $2$ and $\frac{1 \pm \sqrt5}{2}$ (about $1.618$ and $-0.618$). Adding their cubes gives exactly $12$, and their fourth powers give $23$. The recurrence got there without ever finding a root. A recurrence like this is how computer algebra systems find power sums, and in its general form (expressing $S_k$ through the $e_m$) it is called **Newton's identities**.

**Common requested expressions and their routes.**

| Expression | Route |
|---|---|
| $\sum\alpha^2$ | $(\sum\alpha)^2 - 2\sum\alpha\beta$ |
| $\sum\frac1\alpha$ | $\frac{\sum\alpha\beta}{\alpha\beta\gamma}$ |
| $\sum\alpha^3$ | add the equation over all roots |
| $(\alpha+k)(\beta+k)(\gamma+k)$ | expand, or $-\frac{f(-k)}{a}$ for a cubic |
| $\sum\frac{\alpha}{\beta\gamma}$ | $\frac{\sum\alpha^2}{\alpha\beta\gamma}$ (common denominator) |
| $\sum\alpha^2\beta^2$ | $(\sum\alpha\beta)^2 - 2\alpha\beta\gamma\sum\alpha$ |

Pause and predict: for $x^3 - 3x^2 + x + 2 = 0$, what is $(\alpha + 1)(\beta + 1)(\gamma + 1)$? Try both the expansion and the $f(-1)$ trick.

# Forming equations with transformed roots
A very common question: "The roots of $x^3 - 4x^2 + x + 6 = 0$ are $\alpha$, $\beta$, $\gamma$. Find a cubic equation with integer coefficients whose roots are $2\alpha - 1$, $2\beta - 1$, $2\gamma - 1$." The specifications call this forming an equation whose roots are a **linear transformation** of the roots of a given equation. There are two methods.

**Method 1: substitution.** Let $w = 2x - 1$, so $x = \frac{w + 1}{2}$. If $x$ is a root of the original equation, then $w$ is one of the new roots, and $x = \frac{w+1}{2}$ satisfies the original equation. So substitute:
$$\left(\frac{w+1}{2}\right)^3 - 4\left(\frac{w+1}{2}\right)^2 + \frac{w+1}{2} + 6 = 0.$$
Multiply by 8 to clear fractions:
$$(w+1)^3 - 8(w+1)^2 + 4(w+1) + 48 = 0.$$
Expand: $w^3 + 3w^2 + 3w + 1 - 8w^2 - 16w - 8 + 4w + 4 + 48 = 0$, so
$$w^3 - 5w^2 - 9w + 45 = 0.$$

**Why substitution works, the logic.** The map $x \mapsto 2x - 1$ is a bijection: each new root $w$ corresponds to exactly one old root $x = \frac{w+1}{2}$. A number $w$ is a new root if and only if $\frac{w+1}{2}$ is an old root, if and only if $f\left(\frac{w+1}{2}\right) = 0$. So the new equation is $f\left(\frac{w+1}{2}\right) = 0$, and it is a cubic in $w$ with exactly the right three roots (counted with multiplicity). The direction matters: you substitute the **inverse** transformation, $x$ in terms of $w$. Substituting $w = 2x - 1$ into the equation the wrong way round gives roots $\frac{\alpha + 1}{2}$ instead.

**Method 2: the sums.** Find the new $\sum$, $\sum$ of pairs and product, then build $w^3 - (\text{sum})w^2 + (\text{pairs})w - (\text{product}) = 0$. With $\sum\alpha = 4$, $\sum\alpha\beta = 1$, $\alpha\beta\gamma = -6$:
- new sum: $\sum(2\alpha - 1) = 2\sum\alpha - 3 = 5$;
- new pairs: $\sum(2\alpha - 1)(2\beta - 1) = 4\sum\alpha\beta - 2 \cdot 2\sum\alpha + 3 = 4 - 16 + 3 = -9$ (each of the three pairs contributes $-2(\alpha+\beta)$, and each root appears in two pairs, which is where $2 \cdot 2\sum\alpha$ comes from);
- new product: $(2\alpha - 1)(2\beta - 1)(2\gamma - 1) = 8\alpha\beta\gamma - 4\sum\alpha\beta + 2\sum\alpha - 1 = -48 - 4 + 8 - 1 = -45$.

So the equation is $w^3 - 5w^2 - 9w + 45 = 0$, as before. Here the original roots are $-1, 2, 3$ (try them), so the new ones are $-3, 3, 5$, and indeed $(w + 3)(w - 3)(w - 5) = w^3 - 5w^2 - 9w + 45$.

**Which method?** Substitution is almost always quicker for linear transformations, and it is mechanical, so it suits exam pressure. The sums method is quicker when only one or two of the new symmetric functions are needed, or when a question says "hence" after asking you to compute $\sum\alpha^2$ and similar. Mark schemes accept either unless the question directs you.

The interactive graph shows what the transformation does to the curve: a linear change of variable stretches and translates the graph horizontally, so its roots move in exactly the same way.

::: viz plot x=-4:7 y=-30:30 | The original cubic $x^3 - 4x^2 + x + 6$ (roots $-1, 2, 3$) and the transformed curve with roots $m\alpha + h$. Set $m = 2$ and $h = -1$: the new roots are $-3, 3, 5$, matching $w^3 - 5w^2 - 9w + 45 = 0$. Then try $m = -1$, $h = 0$ to see roots $-\alpha$: the graph reflects in the $y$-axis.
y = x^3 - 4*x^2 + x + 6
y = ((x - h)/m)^3 - 4*((x - h)/m)^2 + (x - h)/m + 6
param m = 1 [-3, 3]
param h = 0 [-4, 4]
:::

**Special cases worth knowing.**
- **Roots $\alpha + k$**: substitute $x = w - k$. A translation.
- **Roots $k\alpha$**: substitute $x = \frac{w}{k}$, then multiply through by $k^3$. Each coefficient gets multiplied by a power of $k$: for $x^3 + 2x^2 - x + 5 = 0$ and roots $3\alpha$, you get $w^3 + 6w^2 - 9w + 135 = 0$ (coefficients times $1, 3, 9, 27$).
- **Roots $\frac{1}{\alpha}$**: substitute $x = \frac{1}{w}$ and multiply by $w^3$. The coefficients reverse: $2x^3 + 3x^2 - x + 4 = 0$ becomes $4w^3 - w^2 + 3w + 2 = 0$. This is not a linear transformation, but it is so quick that it appears often, and it requires $0$ not to be a root.
- **Roots $\alpha^2$** (beyond the strict specification wording, but common in harder questions): substitute $x = \sqrt{w}$. Rearrange so the odd powers of $x$ are on one side, then square. For $x^3 + 2x^2 - x + 3 = 0$: $x(x^2 - 1) = -(2x^2 + 3)$, so squaring, $x^2(x^2 - 1)^2 = (2x^2 + 3)^2$, and with $w = x^2$, $w(w - 1)^2 = (2w + 3)^2$, giving $w^3 - 6w^2 - 11w - 9 = 0$.

**Setting out for marks.** State the substitution in words ("Let $w = 2x - 1$, so $x = \frac{w+1}{2}$"), substitute, clear fractions, expand, and write the final equation with "$= 0$" and in the requested variable. Mark schemes usually give M1 for a correct substitution, M1 for expanding, A1 for a correct equation, and require integer coefficients if asked.

# Complex roots and conjugate pairs
**The theorem.** If a polynomial $f$ has **real** coefficients and $z$ is a root, then $\bar z$ is also a root.

**Proof.** Suppose $a_n z^n + \cdots + a_1 z + a_0 = 0$ with every $a_k$ real. Take the complex conjugate of both sides. Conjugation respects sums and products ($\overline{u + v} = \bar u + \bar v$ and $\overline{uv} = \bar u \bar v$), so $\overline{z^k} = \bar z^{\,k}$, and $\bar a_k = a_k$ because each $a_k$ is real. So
$$a_n \bar z^{\,n} + \cdots + a_1 \bar z + a_0 = \bar 0 = 0,$$
which says $\bar z$ is a root. $\blacksquare$

**Consequences.**
1. The non-real roots come in pairs, so a real polynomial of odd degree has at least one real root. (The graph of a real cubic also shows this: it goes from $-\infty$ to $+\infty$, so it crosses the axis.) A real cubic has either three real roots or one real root and one conjugate pair.
2. The pair $z$, $\bar z$ gives a **real quadratic factor**: $(x - z)(x - \bar z) = x^2 - 2\operatorname{Re}(z)\,x + |z|^2$, since $z + \bar z = 2\operatorname{Re}(z)$ and $z\bar z = |z|^2$. For $z = 2 + i$ this is $x^2 - 4x + 5$.
3. The condition "real coefficients" is essential. The equation $x - i = 0$ has root $i$ but not $-i$; the quadratic $x^2 - (3 + i)x + 3i = 0$ has roots $3$ and $i$, and $-i$ is not a root.

**The standard question.** "Given that $2 + i$ is a root of $x^3 - 7x^2 + 17x - 15 = 0$, find the other roots." Method:
1. State that $2 - i$ is also a root **because the coefficients are real**. That reason is often worth a mark.
2. Form the quadratic factor $x^2 - 4x + 5$.
3. Find the remaining factor, by division or by comparing coefficients, or by the relationships: the product of the roots is $15$, and $(2 + i)(2 - i) = 5$, so the third root is $3$. Or the sum: $(2 + i) + (2 - i) + \gamma = 7$ gives $\gamma = 3$ at once.

The sum and product relationships are usually the fastest way to the third root of a cubic, or the other pair of a quartic. They also handle **unknown coefficients**: if $1 - i$ is a root of $x^3 + ax^2 + bx + 10 = 0$ with $a$, $b$ real, then $1 + i$ is a root, the product $(1 - i)(1 + i)\gamma = 2\gamma$ equals $-10$, so $\gamma = -5$; then $a = -\sum\alpha = -(2 - 5) = 3$ and $b = \sum\alpha\beta = 2 + (-5)(1 - i) + (-5)(1 + i) = 2 - 10 = -8$.

::: viz plot x=-1:6 y=-10:10 | The real cubic $y = x^3 - 7x^2 + 17x - c$. At $c = 15$ it has the real root 3, and its other roots $2 \pm i$ are invisible on a real graph. Move $c$ and notice the curve never turns back: it always crosses the axis exactly once, because $y' = 3x^2 - 14x + 17$ has negative discriminant ($196 - 204 < 0$), so the other two roots are always a conjugate pair.
y = x^3 - 7*x^2 + 17*x - c
param c = 15 [5, 25]
:::

**Quartics with a given complex root.** If $1 + 2i$ is a root of a real quartic, then so is $1 - 2i$, and $x^2 - 2x + 5$ is a factor. The other quadratic factor follows by comparing coefficients, or by the sums. This is Worked example 4.

# Conditions on the roots
Many questions give a condition on the roots and ask for an unknown coefficient. The trick in every case is to **choose a parametrisation of the roots that builds the condition in**, then use the relationships.

**Roots in arithmetic progression.** Write the roots as $a - d$, $a$, $a + d$. The sum is then $3a$, so the middle root comes straight from $\sum \alpha$. For $x^3 - 12x^2 + kx - 28 = 0$: $3a = 12$ gives $a = 4$; the product $(4 - d)\cdot 4 \cdot (4 + d) = 4(16 - d^2) = 28$ gives $d^2 = 9$; so the roots are $1, 4, 7$, and $k = \sum\alpha\beta = 4 + 28 + 7 = 39$. Notice that $a = 4$ itself is a root, so you could also substitute $x = 4$ into the equation: $64 - 192 + 4k - 28 = 0$ gives $k = 39$ immediately. Two routes, one answer.

**Roots in geometric progression.** Write them as $\frac{a}{r}$, $a$, $ar$. Now the **product** is $a^3$, so the middle root comes from $\alpha\beta\gamma$. For $x^3 - 14x^2 + kx - 64 = 0$: $a^3 = 64$, $a = 4$ (the real cube root; if $a$ were non-real the coefficients could not all be real here). The sum gives $4\left(\frac1r + 1 + r\right) = 14$, so $r + \frac1r = \frac52$, $r = 2$ or $\frac12$ (the same set of roots either way): $2, 4, 8$. Then $k = 8 + 32 + 16 = 56$.

**One root is a multiple of another, or roots differ by a constant.** Write the roots as $\alpha$, $2\alpha$, $\beta$ and use two of the relationships to find $\alpha$ and $\beta$; the third gives the unknown.

**Repeated roots.** A repeated root $\alpha$ of $f$ is also a root of $f'$. Proof: if $f(x) = (x - \alpha)^2 g(x)$, then $f'(x) = 2(x - \alpha)g(x) + (x - \alpha)^2 g'(x)$, which is zero at $x = \alpha$. So to find when $x^3 - 3x + c = 0$ has a repeated root, solve $f'(x) = 3x^2 - 3 = 0$, giving $x = \pm 1$, and require $f(\pm1) = 0$: $1 - 3 + c = 0$ or $-1 + 3 + c = 0$, so $c = 2$ or $c = -2$. Alternatively, with roots $\alpha$, $\alpha$, $\beta$, the relationships give $2\alpha + \beta = 0$ and $\alpha^2 + 2\alpha\beta = -3$, so $\beta = -2\alpha$ and $-3\alpha^2 = -3$, $\alpha = \pm 1$; then $c = -\alpha^2\beta = 2\alpha^3 = \pm 2$.

::: viz plot x=-3:3 y=-6:6 | The family $y = x^3 - 3x + c$. Drag $c$ from $-4$ to $4$. For $-2 < c < 2$ the curve crosses the axis three times (three real roots); at $c = 2$ or $c = -2$ it touches the axis at a turning point (a repeated root at $x = -1$ or $x = 1$); beyond that there is one real root and a conjugate pair.
y = x^3 - 3*x + c
param c = 0 [-4, 4]
:::

The boundary $c = \pm 2$ is where the **discriminant** of the cubic is zero. For $x^3 + px + q = 0$ the discriminant is $-4p^3 - 27q^2$; with $p = -3$ that is $108 - 27c^2$, zero when $c^2 = 4$. The stretch problem proves this formula using only the ideas in this lesson.

# How roots of polynomials are examined
Every question in this topic is one of the four types from the first section, often chained together: compute some symmetric functions, then "hence" form an equation. A method for each:

**Type 1: evaluate an expression.**
1. Write down $\sum\alpha$, $\sum\alpha\beta$, $\alpha\beta\gamma$ (and $\sum\alpha\beta\gamma$, $\alpha\beta\gamma\delta$ for a quartic) with signs, as fractions if necessary.
2. Rewrite the target in terms of them: square the sum, use a common denominator, or add the equation over the roots.
3. Substitute and simplify. Leave answers as exact fractions.

**Type 2: form a new equation.**
1. If the new roots are a linear (or reciprocal) function of the old ones, substitute the inverse into the equation, clear fractions, expand.
2. Otherwise, compute the new sum, sum of pairs and product, and write $w^3 - (\text{sum})w^2 + (\text{pairs})w - (\text{product}) = 0$; multiply through by a constant to get integer coefficients.
3. Check one coefficient by the other method if time allows.

**Type 3: a given complex root.**
1. Say the conjugate is a root because the coefficients are real.
2. Form the real quadratic factor $x^2 - 2\operatorname{Re}(z)x + |z|^2$.
3. Use sum or product (or division) to find the rest, and the unknown coefficients.

**Type 4: a condition on the roots.**
1. Parametrise: $a - d, a, a + d$; $\frac{a}{r}, a, ar$; $\alpha, \alpha, \beta$; $\alpha, k\alpha, \beta$.
2. Use the relationship that isolates one parameter first (the sum for AP, the product for GP).
3. Find the rest, then the unknown coefficient, and check by substituting a root.

**Calculators.** Modern calculators solve cubics and quartics numerically. Use this to **check**, never as the method: "show that" and "hence" questions need the algebra, and exact answers with unknown coefficients are not available from a calculator. It is still a brilliant check: if your new equation has the wrong roots, you will see it in seconds.

**Links.** This topic connects to complex numbers (conjugate pairs, roots of unity: the $n$th roots of unity are the roots of $z^n - 1 = 0$, so their sum is $0$ for $n \ge 2$ by the sum relationship), to the method of differences and series (power sums), and to matrices (the eigenvalues of a $2 \times 2$ matrix are the roots of its characteristic equation $\lambda^2 - (\operatorname{tr}\mathbf{M})\lambda + \det\mathbf{M} = 0$, so the trace is the sum of the eigenvalues and the determinant is their product).

# Worked examples
::: example d1 | Sum of squares and a new quadratic
The roots of $2x^2 - 5x + 4 = 0$ are $\alpha$ and $\beta$.

(a) Find the value of $\alpha^2 + \beta^2$.

(b) Find a quadratic equation with integer coefficients whose roots are $\alpha^2$ and $\beta^2$.
--- solution
**(a)** From the equation, $\alpha + \beta = -\frac{-5}{2} = \frac52$ and $\alpha\beta = \frac42 = 2$. (B1 for both)

$$\alpha^2 + \beta^2 = (\alpha + \beta)^2 - 2\alpha\beta = \frac{25}{4} - 4 = \frac94.$$
(M1 for the identity, A1)

**(b)** Sum of new roots: $\alpha^2 + \beta^2 = \frac94$. Product of new roots: $\alpha^2\beta^2 = (\alpha\beta)^2 = 4$. (M1 for both)

A quadratic with these roots is $x^2 - \frac94 x + 4 = 0$; multiplying by 4,
$$4x^2 - 9x + 16 = 0.$$
(A1)

**Check.** The discriminant of the original is $25 - 32 = -7 < 0$, so $\alpha$ and $\beta$ are a conjugate pair. Then $\alpha^2$ and $\beta^2$ are also conjugates, so the new equation should have negative discriminant too: $81 - 256 < 0$. Consistent. Notice that $\alpha^2 + \beta^2$ is positive here even though the roots are not real, so a positive sum of squares proves nothing about reality; only a negative one does.
:::

::: example d2 | Three symmetric functions of a cubic
The roots of $2x^3 - 3x^2 + 5x - 7 = 0$ are $\alpha$, $\beta$, $\gamma$. Find the exact values of

(a) $\alpha^2 + \beta^2 + \gamma^2$, (b) $\dfrac1\alpha + \dfrac1\beta + \dfrac1\gamma$, (c) $\alpha^3 + \beta^3 + \gamma^3$,

and explain what part (a) tells you about the roots.
--- solution
**The elementary sums.** With $a = 2$, $b = -3$, $c = 5$, $d = -7$:
$$\sum\alpha = \frac32, \qquad \sum\alpha\beta = \frac52, \qquad \alpha\beta\gamma = -\frac{-7}{2} = \frac72.$$
(B1 for all three with correct signs)

**(a)** $\sum\alpha^2 = \left(\frac32\right)^2 - 2\left(\frac52\right) = \frac94 - 5 = -\frac{11}{4}$. (M1 A1)

**(b)** $\sum\frac1\alpha = \frac{\alpha\beta + \beta\gamma + \gamma\alpha}{\alpha\beta\gamma} = \frac{5/2}{7/2} = \frac57$. (M1 A1)

**(c)** Each root satisfies $2\alpha^3 = 3\alpha^2 - 5\alpha + 7$. Adding over the three roots:
$$2\sum\alpha^3 = 3\sum\alpha^2 - 5\sum\alpha + 21 = 3\left(-\frac{11}{4}\right) - \frac{15}{2} + 21 = \frac{-33 - 30 + 84}{4} = \frac{21}{4}.$$
So $\sum\alpha^3 = \frac{21}{8}$. (M1 for summing the equation with the constant counted three times, A1)

**Interpretation.** If all three roots were real, $\sum\alpha^2$ would be at least $0$. It is $-\frac{11}{4} < 0$, so at least one root is not real; since the coefficients are real, the non-real roots form a conjugate pair, so the cubic has exactly one real root and two non-real roots. (B1)

**Numerical check.** Solving numerically gives one real root $\approx 1.446$ and a pair $\approx 0.027 \pm 1.556i$; the sum of their cubes evaluates to $2.625 = \frac{21}{8}$.
:::

::: example d2 | Linear transformation of roots, two ways
The roots of $x^3 - 4x^2 + x + 6 = 0$ are $\alpha$, $\beta$, $\gamma$. Without solving the equation, find a cubic equation with integer coefficients whose roots are $2\alpha - 1$, $2\beta - 1$, $2\gamma - 1$.
--- solution
**Method 1, substitution.** Let $w = 2x - 1$, so $x = \frac{w + 1}{2}$. (B1) Substituting into the equation:
$$\frac{(w+1)^3}{8} - \frac{4(w+1)^2}{4} + \frac{w+1}{2} + 6 = 0.$$
(M1) Multiply by 8:
$$(w+1)^3 - 8(w+1)^2 + 4(w+1) + 48 = 0.$$
Expand: $(w^3 + 3w^2 + 3w + 1) - (8w^2 + 16w + 8) + (4w + 4) + 48 = 0$. (M1)
$$w^3 - 5w^2 - 9w + 45 = 0.$$
(A1 A1: one for the $w^2$ and $w$ terms, one for the constant)

**Method 2, the sums.** $\sum\alpha = 4$, $\sum\alpha\beta = 1$, $\alpha\beta\gamma = -6$.
- $\sum(2\alpha - 1) = 2(4) - 3 = 5$.
- $\sum(2\alpha - 1)(2\beta - 1) = 4\sum\alpha\beta - 4\sum\alpha + 3 = 4 - 16 + 3 = -9$.
- $\prod(2\alpha - 1) = 8\alpha\beta\gamma - 4\sum\alpha\beta + 2\sum\alpha - 1 = -48 - 4 + 8 - 1 = -45$.

So $w^3 - 5w^2 + (-9)w - (-45) = 0$, the same equation.

**Check.** The original factorises as $(x + 1)(x - 2)(x - 3)$, roots $-1, 2, 3$; doubling and subtracting 1 gives $-3, 3, 5$, and $(w + 3)(w - 3)(w - 5) = (w^2 - 9)(w - 5) = w^3 - 5w^2 - 9w + 45$. In an exam you are told not to solve, so this check is for you only, but it is how you would catch an error in practice.
:::

::: example d3 | A quartic with a given complex root
The equation $x^4 - 2x^3 + 6x^2 + px + q = 0$, where $p$ and $q$ are real, has a root $1 + 2i$. Find $p$ and $q$ and the other three roots.
--- solution
Since the coefficients are real, $1 - 2i$ is also a root. (B1)

The quadratic factor with these roots has sum $2$ and product $(1 + 2i)(1 - 2i) = 1 + 4 = 5$, so it is $x^2 - 2x + 5$. (M1 A1)

Write the quartic as $(x^2 - 2x + 5)(x^2 + mx + n)$ and expand:
$$x^4 + (m - 2)x^3 + (n - 2m + 5)x^2 + (5m - 2n)x + 5n.$$
(M1) Compare coefficients:
- $x^3$: $m - 2 = -2$, so $m = 0$;
- $x^2$: $n - 0 + 5 = 6$, so $n = 1$. (A1 for $m$ and $n$)

So the other factor is $x^2 + 1$, with roots $\pm i$. (A1)

Then $p = 5m - 2n = -2$ and $q = 5n = 5$. (A1)

The four roots are $1 + 2i$, $1 - 2i$, $i$, $-i$.

**Check with the relationships.** Sum: $(1 + 2i) + (1 - 2i) + i - i = 2 = -\frac{-2}{1}$. Product: $5 \times (i)(-i) = 5 \times 1 = 5 = q$. Sum of pairs: the two conjugate pairs give $5 + 1$, and the cross pairs give $(1 + 2i + 1 - 2i)(i - i) = 0$, total $6$, matching the $x^2$ coefficient. Everything agrees.
:::

::: example d3 | Roots in arithmetic progression
The roots of $x^3 - 12x^2 + kx - 28 = 0$ are in arithmetic progression. Find the roots and the value of $k$.
--- solution
Let the roots be $a - d$, $a$, $a + d$. (M1)

Sum: $3a = 12$, so $a = 4$. (A1)

Product: $(4 - d)(4)(4 + d) = 28$, so $16 - d^2 = 7$ and $d^2 = 9$, $d = \pm 3$. (M1 A1)

Either sign gives the same set of roots: $1, 4, 7$. (A1)

$k = \sum\alpha\beta = 1 \cdot 4 + 4 \cdot 7 + 7 \cdot 1 = 4 + 28 + 7 = 39$. (M1 A1)

**Check.** $(x - 1)(x - 4)(x - 7) = (x^2 - 5x + 4)(x - 7) = x^3 - 12x^2 + 39x - 28$. Correct. A faster alternative once $a = 4$ is known: $4$ is a root, so $64 - 192 + 4k - 28 = 0$, giving $4k = 156$ and $k = 39$.
:::

::: stretch | The discriminant of a cubic
The roots of $x^3 + px + q = 0$ are $\alpha$, $\beta$, $\gamma$, where $p$ and $q$ are real.

(a) Let $f(x) = x^3 + px + q$. Show that $(\alpha - \beta)(\alpha - \gamma) = f'(\alpha)$.

(b) Hence show that $\Delta = (\alpha - \beta)^2(\beta - \gamma)^2(\gamma - \alpha)^2 = -\big(f'(\alpha)f'(\beta)f'(\gamma)\big)$.

(c) By forming the equation whose roots are $3\alpha^2 + p$, $3\beta^2 + p$, $3\gamma^2 + p$, show that $\Delta = -4p^3 - 27q^2$.

(d) Explain why the cubic has three distinct real roots if $\Delta > 0$ and one real root and a conjugate pair if $\Delta < 0$.
--- solution
**(a)** $f(x) = (x - \alpha)(x - \beta)(x - \gamma)$. By the product rule,
$$f'(x) = (x - \beta)(x - \gamma) + (x - \alpha)(x - \gamma) + (x - \alpha)(x - \beta).$$
At $x = \alpha$ the last two terms vanish, leaving $f'(\alpha) = (\alpha - \beta)(\alpha - \gamma)$.

**(b)** Similarly $f'(\beta) = (\beta - \alpha)(\beta - \gamma)$ and $f'(\gamma) = (\gamma - \alpha)(\gamma - \beta)$. Multiply:
$$f'(\alpha)f'(\beta)f'(\gamma) = (\alpha - \beta)(\alpha - \gamma)(\beta - \alpha)(\beta - \gamma)(\gamma - \alpha)(\gamma - \beta).$$
Each of the three differences $\alpha - \beta$, $\beta - \gamma$, $\gamma - \alpha$ appears twice, once with each sign. Pairing them: $(\alpha - \beta)(\beta - \alpha) = -(\alpha - \beta)^2$, $(\beta - \gamma)(\gamma - \beta) = -(\beta - \gamma)^2$, $(\alpha - \gamma)(\gamma - \alpha) = -(\gamma - \alpha)^2$. Three minus signs give $-\Delta$. So $\Delta = -f'(\alpha)f'(\beta)f'(\gamma)$.

**(c)** $f'(\alpha) = 3\alpha^2 + p$. Let $w = 3x^2 + p$ where $x$ is a root, so $x^2 = \frac{w - p}{3}$. From the equation, $x(x^2 + p) = -q$; squaring, $x^2(x^2 + p)^2 = q^2$. Substitute $x^2 = \frac{w - p}{3}$, so $x^2 + p = \frac{w + 2p}{3}$:
$$\frac{w - p}{3}\cdot\frac{(w + 2p)^2}{9} = q^2 \quad\Longrightarrow\quad (w - p)(w + 2p)^2 = 27q^2.$$
Expanding, $(w - p)(w^2 + 4pw + 4p^2) = w^3 + 3pw^2 - 4p^3$, so the equation is
$$w^3 + 3pw^2 + 0w - (4p^3 + 27q^2) = 0.$$
Its roots are $f'(\alpha)$, $f'(\beta)$, $f'(\gamma)$, and their product is $-\frac{-(4p^3 + 27q^2)}{1} = 4p^3 + 27q^2$. By (b), $\Delta = -(4p^3 + 27q^2) = -4p^3 - 27q^2$.

(One subtlety: squaring can introduce extra roots, but here the map $x \mapsto 3x^2 + p$ sends each of the three roots to one value of $w$ and the resulting equation is a cubic, so its three roots are exactly these three values, with multiplicity.)

**(d)** If all three roots are real and distinct, each squared difference is positive, so $\Delta > 0$. If there is a conjugate pair $\beta = u + vi$, $\gamma = u - vi$ with $v \ne 0$ and $\alpha$ real, then $\beta - \gamma = 2vi$, so $(\beta - \gamma)^2 = -4v^2 < 0$, while $(\alpha - \beta)(\alpha - \gamma) = |\alpha - \beta|^2 > 0$, so $(\alpha - \beta)^2(\gamma - \alpha)^2 > 0$ and $\Delta < 0$. A real cubic has one of these two patterns unless it has a repeated root, when $\Delta = 0$. So the sign of $\Delta$ decides.

**Check against the lesson.** For $x^3 - 3x + c$: $\Delta = -4(-27) - 27c^2 = 108 - 27c^2$, positive for $|c| < 2$ (three real roots), zero at $c = \pm 2$, negative beyond: exactly what the graph showed.
:::

# Common mistakes
- **Sign errors in the relationships.** The pattern after dividing by $a$ is minus, plus, minus, plus. The product of the roots of a cubic is $-\frac{d}{a}$, not $\frac{d}{a}$; for a quartic it is $+\frac{e}{a}$. Test on $(x-1)(x-2)(x-3) = x^3 - 6x^2 + 11x - 6$ if in doubt.
- **Forgetting to divide by the leading coefficient.** For $2x^3 - 3x^2 + \cdots$ the sum is $\frac32$, not $3$.
- **Skipping a zero coefficient.** In $2x^4 - x^3 + 3x - 8$ the $x^2$ coefficient is $0$, so $\sum\alpha\beta = 0$ and $\sum\alpha\beta\gamma = -\frac32$. Shifting the coefficients along gives nonsense.
- **Counting the constant once when adding the equation over the roots.** For a cubic it appears three times, for a quartic four times.
- **Substituting the transformation the wrong way round.** For new roots $2\alpha - 1$ substitute $x = \frac{w+1}{2}$, the inverse, not $x = 2w - 1$.
- **Not clearing fractions** when the question asks for integer coefficients, or leaving out "$= 0$".
- **Claiming a conjugate root without the reason.** Write "since the coefficients are real". With non-real coefficients the theorem is false.
- **Concluding that roots are real because $\sum\alpha^2 > 0$.** A positive sum of squares proves nothing; only a negative one shows non-real roots.
- **Solving the equation on a calculator when told "without solving".** Use the calculator only to check.

# Exam technique
- Begin every question by writing the elementary sums in a line, with signs, before doing anything else: it usually earns the first B1 on its own and prevents later sign slips.
- For "show that" answers, write each identity you use, such as $\sum\alpha^2 = (\sum\alpha)^2 - 2\sum\alpha\beta$, before substituting numbers.
- For forming equations, state the substitution in words, then substitute, clear fractions, expand. Give the final equation in the variable the question names.
- When a question chains parts with "hence", use the results of the earlier parts: forming the new equation by substitution may not earn the marks if the question says "hence, using your answers to (a)".
- Keep exact fractions throughout. Decimals cost the accuracy mark.
- Check at the end: substitute an easy value, use the $f(k)$ trick for a product, or, if allowed, test the new equation's roots on your calculator.
- For progression questions, choose the parametrisation that makes one relationship give a parameter immediately: sum for an AP, product for a GP.

# Board notes
- **Edexcel 9FM0**: Core Pure (Papers 1 and 2), section 4 "Further algebra and functions": 4.1 roots and coefficients up to quartic, 4.2 forming an equation whose roots are a linear transformation of the roots of a given equation of at least cubic degree. Conjugate pairs are in the complex numbers section. Questions often ask for $\sum\alpha^2$ and similar, then "hence" a new equation.
- **AQA 7367**: section D (Further algebra and functions), D1 roots and coefficients up to degree four and D2 linear transformations of roots; B3 (complex numbers) covers conjugate pairs for real polynomials. AQA often combines this topic with complex numbers in one question.
- **OCR H245**: Pure Core (Y540 and Y541). The same content: relationships up to quartics, forming equations by linear substitution, and conjugate pairs; OCR questions are sometimes less structured, so you may have to choose the method yourself.
- **AS level**: all three boards include this topic in the AS Further Mathematics core as well, so it is often among the first Further Pure topics taught.
- None of the boards' formulae booklets should be relied on for these relationships: learn the sign pattern.
- Non-linear transformations such as $\alpha^2$ are beyond the strict wording of the specifications but appear in harder questions and in STEP; the substitution $x = \sqrt{w}$ handles them.

# Connections
- **Complex numbers**: conjugate pairs; the $n$th roots of unity are the roots of $z^n - 1 = 0$, so they sum to $0$ and their product is $(-1)^{n+1}$.
- **Matrices**: for a $2 \times 2$ matrix, the characteristic equation $\lambda^2 - (\operatorname{tr}\mathbf{M})\lambda + \det\mathbf{M} = 0$ shows that the trace is the sum and the determinant the product of the eigenvalues.
- **Series**: power sums $S_k = \sum\alpha^k$ satisfy a linear recurrence built from the coefficients, the same structure as the recurrences in the method of differences lesson.
- **Calculus**: a repeated root of $f$ is a root of $f'$, and stationary points decide how many real roots a cubic has.
- **Beyond A level**: the discriminant, Newton's identities and the fundamental theorem of symmetric polynomials lead to Galois theory, studied in second-year university algebra.

# Summary
- For $ax^2 + bx + c = 0$: $\alpha + \beta = -\frac{b}{a}$, $\alpha\beta = \frac{c}{a}$.
- For $ax^3 + bx^2 + cx + d = 0$: $\sum\alpha = -\frac{b}{a}$, $\sum\alpha\beta = \frac{c}{a}$, $\alpha\beta\gamma = -\frac{d}{a}$.
- For a quartic: $\sum\alpha = -\frac{b}{a}$, $\sum\alpha\beta = \frac{c}{a}$, $\sum\alpha\beta\gamma = -\frac{d}{a}$, $\alpha\beta\gamma\delta = \frac{e}{a}$. The sign of the sum of products $m$ at a time is $(-1)^m$.
- These come from comparing coefficients in $f(x) = a\prod(x - \alpha)$ and hold for complex roots.
- $\sum\alpha^2 = (\sum\alpha)^2 - 2\sum\alpha\beta$; $\sum\frac1\alpha = \frac{\sum\alpha\beta}{\alpha\beta\gamma}$; $\sum\alpha^3$ by adding the equation over the roots.
- New roots that are a linear function of the old: substitute the inverse; reciprocal roots: reverse the coefficients.
- Real coefficients mean non-real roots come in conjugate pairs, giving real quadratic factors $x^2 - 2\operatorname{Re}(z)x + |z|^2$.
- Conditions on roots: parametrise ($a \pm d$; $\frac{a}{r}, a, ar$; $\alpha, \alpha, \beta$), then use the relationships.

# Sources
- Pearson Edexcel Level 3 Advanced GCE in Further Mathematics (9FM0) specification, Core Pure section 4, items 4.1 and 4.2: https://qualifications.pearson.com/content/dam/pdf/A%20Level/Mathematics/2017/specification-and-sample-assesment/a-level-l3-further-mathematics-specification.pdf
- AQA A-level Further Mathematics (7367) specification, subject content, sections B3, D1 and D2: https://www.aqa.org.uk/subjects/mathematics/a-level/further-mathematics-7367/specification/subject-content/compulsory-content
- OCR A Level Further Mathematics A (H245) specification, Pure Core.
- Underground Mathematics (catalogue entry `underground`), polynomial and roots resources: https://undergroundmathematics.org/
- AMSP Further Maths videos (catalogue entry `amsp-fm`), Core Pure "Roots of polynomials": https://amsp.org.uk/teachers/a-level-further-mathematics/resources/fm-videos/
- STEP Support Programme (catalogue entry `step-support`) for harder roots-and-coefficients problems: https://step.maths.org/
- Every numerical result in this lesson was checked with sympy (factorisation, numerical roots and power sums).

# Retrieval
Q: For $ax^3 + bx^2 + cx + d = 0$, what are $\sum\alpha$, $\sum\alpha\beta$ and $\alpha\beta\gamma$?
A: $-\frac{b}{a}$, $\frac{c}{a}$, $-\frac{d}{a}$.
Q: For a quartic $ax^4 + bx^3 + cx^2 + dx + e = 0$, what is $\sum\alpha\beta\gamma$?
A: $-\frac{d}{a}$ (and the product of all four roots is $\frac{e}{a}$).
Q: Express $\sum\alpha^2$ in terms of the elementary sums.
A: $(\sum\alpha)^2 - 2\sum\alpha\beta$, for any number of roots.
Q: How do you find $\sum\alpha^3$ for a cubic most efficiently?
A: Write $a\alpha^3 = -b\alpha^2 - c\alpha - d$ for each root and add: $a\sum\alpha^3 + b\sum\alpha^2 + c\sum\alpha + 3d = 0$.
Q: To form the equation with roots $2\alpha - 1$, what do you substitute?
A: $x = \frac{w+1}{2}$, the inverse of $w = 2x - 1$.
Q: What happens to the coefficients when you form the equation with roots $\frac1\alpha$?
A: They reverse order (substitute $x = \frac1w$ and multiply by $w^n$).
Q: Why must $2 - i$ be a root if $2 + i$ is a root of $x^3 - 7x^2 + 17x - 15 = 0$?
A: Because the coefficients are real, so conjugating the equation shows $\bar z$ is a root.
Q: What real quadratic factor do the roots $z$ and $\bar z$ give?
A: $x^2 - 2\operatorname{Re}(z)x + |z|^2$.
Q: How do you parametrise roots in arithmetic and geometric progression?
A: AP: $a - d, a, a + d$ (sum gives $a$). GP: $\frac{a}{r}, a, ar$ (product gives $a$).
Q: What does $\sum\alpha^2 < 0$ tell you?
A: Not all roots are real (and for a real polynomial the non-real ones form conjugate pairs).
Q: What is the discriminant of $x^3 + px + q$?
A: $-4p^3 - 27q^2$: positive for three distinct real roots, zero for a repeated root, negative for one real root and a conjugate pair.

# Questions
::: q mcq d1 id=rop-01 sec=2
The roots of $3x^2 - 6x + 2 = 0$ are $\alpha$ and $\beta$. Which is correct?
- [ ] $\alpha + \beta = -2$, $\alpha\beta = \frac23$
- [x] $\alpha + \beta = 2$, $\alpha\beta = \frac23$
- [ ] $\alpha + \beta = 6$, $\alpha\beta = 2$
- [ ] $\alpha + \beta = 2$, $\alpha\beta = -\frac23$
- [ ] $\alpha + \beta = -6$, $\alpha\beta = 2$
--- explanation
$\alpha + \beta = -\frac{b}{a} = -\frac{-6}{3} = 2$ and $\alpha\beta = \frac{c}{a} = \frac23$. The option with $-2$ forgets the minus sign in $-\frac{b}{a}$; the options with $6$ and $2$ forget to divide by $a = 3$; $-\frac23$ gives the product the wrong sign.
:::

::: q numeric d1 id=rop-02 sec=2 answer=2.6667 tol=0.001
The roots of $3x^2 - 6x + 2 = 0$ are $\alpha$ and $\beta$. Find $\alpha^2 + \beta^2$ (to 4 decimal places).
--- explanation
$(\alpha + \beta)^2 - 2\alpha\beta = 4 - \frac43 = \frac83 \approx 2.6667$.
:::

::: q mcq d2 id=rop-03 sec=3
The roots of $4x^3 + 2x^2 - 3x + 5 = 0$ are $\alpha$, $\beta$, $\gamma$. What is $\alpha\beta\gamma$?
- [ ] $\frac54$
- [x] $-\frac54$
- [ ] $-5$
- [ ] $\frac34$
- [ ] $-\frac12$
--- explanation
$\alpha\beta\gamma = -\frac{d}{a} = -\frac54$. $\frac54$ has the sign wrong (the product of three roots carries $(-1)^3$); $-5$ forgets to divide by $4$; $\frac34$ is $-\sum\alpha\beta$; $-\frac12$ is $\sum\alpha$.
:::

::: q numeric d2 id=rop-04 sec=3 answer=4 tol=0
The roots of $x^3 - 2x^2 + 4x - 1 = 0$ are $\alpha$, $\beta$, $\gamma$. Find $\frac1\alpha + \frac1\beta + \frac1\gamma$.
--- explanation
$\sum\alpha\beta = 4$ and $\alpha\beta\gamma = 1$, so $\sum\frac1\alpha = \frac{4}{1} = 4$.
:::

::: q mcq d2 id=rop-05 sec=4
The roots of $2x^4 - x^3 + 3x - 8 = 0$ are $\alpha, \beta, \gamma, \delta$. Which is correct?
- [ ] $\sum\alpha\beta = \frac32$
- [ ] $\sum\alpha\beta\gamma = \frac32$
- [x] $\sum\alpha\beta = 0$ and $\sum\alpha\beta\gamma = -\frac32$
- [ ] $\sum\alpha = -\frac12$
- [ ] $\alpha\beta\gamma\delta = 4$
--- explanation
Writing every power, $2x^4 - x^3 + 0x^2 + 3x - 8$: $\sum\alpha = \frac12$, $\sum\alpha\beta = 0$, $\sum\alpha\beta\gamma = -\frac32$, $\alpha\beta\gamma\delta = -4$. $\sum\alpha\beta = \frac32$ comes from skipping the zero coefficient; $+\frac32$ for the triple sum has the sign wrong; $-\frac12$ for the sum has the sign wrong; $4$ for the product has the sign wrong.
:::

::: q numeric d2 id=rop-06 sec=4 answer=-4 tol=0
For $2x^4 - x^3 + 3x - 8 = 0$, find the product of the four roots.
--- explanation
$\alpha\beta\gamma\delta = \frac{e}{a} = \frac{-8}{2} = -4$. For a quartic the product carries $(-1)^4 = +1$.
:::

::: q numeric d2 id=rop-07 sec=5 answer=7 tol=0
The roots of $x^3 - 3x^2 + x + 2 = 0$ are $\alpha$, $\beta$, $\gamma$. Find $\alpha^2 + \beta^2 + \gamma^2$.
--- explanation
$(\sum\alpha)^2 - 2\sum\alpha\beta = 9 - 2 = 7$.
:::

::: q numeric d3 id=rop-08 sec=5 answer=12 tol=0
For the same equation $x^3 - 3x^2 + x + 2 = 0$, find $\alpha^3 + \beta^3 + \gamma^3$.
--- explanation
Each root satisfies $\alpha^3 = 3\alpha^2 - \alpha - 2$. Adding, $\sum\alpha^3 = 3(7) - 3 - 3(2) = 12$.
:::

::: q mcq d2 id=rop-09 sec=5
For $x^3 - 3x^2 + x + 2 = 0$ with roots $\alpha$, $\beta$, $\gamma$, what is $(\alpha + 1)(\beta + 1)(\gamma + 1)$?
- [ ] $-3$
- [x] $3$
- [ ] $1$
- [ ] $5$
- [ ] $7$
--- explanation
Expanding, $1 + \sum\alpha + \sum\alpha\beta + \alpha\beta\gamma = 1 + 3 + 1 - 2 = 3$. Check: $f(-1) = -1 - 3 - 1 + 2 = -3$ and $(1+\alpha)(1+\beta)(1+\gamma) = -f(-1) = 3$. $-3$ is $f(-1)$ itself, forgetting the sign from $(-1)^3$; $1$ takes $\sum\alpha\beta = -1$ (sign error); $5$ drops the $\alpha\beta\gamma$ term; $7$ takes $\alpha\beta\gamma = +2$ (sign error).
:::

::: q written d2 id=rop-10 sec=6 marks=5
The roots of $x^3 - 5x^2 + 2x + 7 = 0$ are $\alpha$, $\beta$, $\gamma$. Find a cubic equation with integer coefficients whose roots are $\alpha - 2$, $\beta - 2$, $\gamma - 2$.
--- markscheme
- B1 Uses $w = x - 2$, so $x = w + 2$.
- M1 Substitutes $x = w + 2$ into the cubic.
- M1 Expands $(w+2)^3$ and $(w+2)^2$ correctly.
- A1 Correct $w^2$ and $w$ coefficients.
- A1 $w^3 + w^2 - 6w - 1 = 0$.
--- model
Let $w = x - 2$, so $x = w + 2$. Then $(w+2)^3 - 5(w+2)^2 + 2(w+2) + 7 = 0$, that is $(w^3 + 6w^2 + 12w + 8) - (5w^2 + 20w + 20) + (2w + 4) + 7 = 0$, giving $w^3 + w^2 - 6w - 1 = 0$.
--- explanation
Check with sums: $\sum(\alpha - 2) = 5 - 6 = -1$, matching the $w^2$ coefficient $+1$. For the constant, $f(2) = 8 - 20 + 4 + 7 = -1$ and $f(2) = (2-\alpha)(2-\beta)(2-\gamma)$, so $(\alpha-2)(\beta-2)(\gamma-2) = 1$; the product of the new roots is minus the constant term, so the constant is $-1$. Both agree.
:::

::: q mcq d2 id=rop-11 sec=6
The roots of $2x^3 + 3x^2 - x + 4 = 0$ are $\alpha$, $\beta$, $\gamma$. Which equation has roots $\frac1\alpha$, $\frac1\beta$, $\frac1\gamma$?
- [x] $4w^3 - w^2 + 3w + 2 = 0$
- [ ] $2w^3 + 3w^2 - w + 4 = 0$
- [ ] $4w^3 + w^2 - 3w + 2 = 0$
- [ ] $2w^3 - 3w^2 - w - 4 = 0$
- [ ] $4w^3 + 3w^2 - w + 2 = 0$
--- explanation
Substitute $x = \frac1w$ and multiply by $w^3$: $2 + 3w - w^2 + 4w^3 = 0$, the coefficients in reverse. The second option is the original; the third reverses the order but changes signs; the fourth has roots $-\alpha$ (substituting $x = -w$ and multiplying by $-1$); the fifth only swaps the outer coefficients.
:::

::: q numeric d2 id=rop-12 sec=6 answer=135 tol=0
The roots of $x^3 + 2x^2 - x + 5 = 0$ are $\alpha$, $\beta$, $\gamma$. The equation with roots $3\alpha$, $3\beta$, $3\gamma$ is $w^3 + pw^2 + qw + r = 0$. Find $r$.
--- explanation
Substitute $x = \frac{w}{3}$ and multiply by $27$: $w^3 + 6w^2 - 9w + 135 = 0$. So $r = 5 \times 27 = 135$.
:::

::: q mcq d2 id=rop-13 sec=7
A cubic with real coefficients has roots $3 - i$ and $4$. Which is the cubic (up to a constant multiple)?
- [ ] $(x - 4)(x^2 - 6x + 8)$
- [x] $(x - 4)(x^2 - 6x + 10)$
- [ ] $(x - 4)(x^2 + 6x + 10)$
- [ ] $(x - 4)(x^2 - 6x + 9)$
- [ ] $(x + 4)(x^2 - 6x + 10)$
--- explanation
Real coefficients mean $3 + i$ is also a root; the factor is $x^2 - 2(3)x + |3 - i|^2 = x^2 - 6x + 10$. $x^2 - 6x + 8$ uses $9 - 1$ instead of $9 + 1$; $x^2 + 6x + 10$ has roots $-3 \pm i$; $x^2 - 6x + 9$ treats the root as real 3; $(x + 4)$ gives the root $-4$.
:::

::: q written d3 id=rop-14 sec=7 marks=6
Given that $1 - i$ is a root of $x^3 + ax^2 + bx + 10 = 0$, where $a$ and $b$ are real, find $a$, $b$ and the other two roots.
--- markscheme
- B1 States $1 + i$ is a root because the coefficients are real.
- M1 Uses the product of roots: $(1 - i)(1 + i)\gamma = -10$.
- A1 $\gamma = -5$.
- M1 Uses the sum of roots (or expands $(x^2 - 2x + 2)(x + 5)$) to find $a$.
- A1 $a = 3$.
- A1 $b = -8$.
--- model
Since the coefficients are real, $1 + i$ is also a root. Let the third root be $\gamma$. The product of the roots is $-10$, and $(1-i)(1+i) = 2$, so $2\gamma = -10$, $\gamma = -5$. Sum of roots: $2 - 5 = -3 = -a$, so $a = 3$. Sum of pairs: $2 + (-5)(1 - i) + (-5)(1 + i) = 2 - 10 = -8 = b$. Check: $(x^2 - 2x + 2)(x + 5) = x^3 + 3x^2 - 8x + 10$.
--- explanation
The product relationship gives the real root in one line; the sum and sum-of-pairs then give the coefficients.
:::

::: q numeric d2 id=rop-15 sec=8 answer=23 tol=0
The roots of $x^3 - 9x^2 + kx - 15 = 0$ are in arithmetic progression. Find $k$.
--- explanation
Roots $a - d, a, a + d$: $3a = 9$, $a = 3$. Product $3(9 - d^2) = 15$, $d^2 = 4$, roots $1, 3, 5$. $k = 3 + 15 + 5 = 23$.
:::

::: q mcq d3 id=rop-16 sec=8
For which values of $c$ does $x^3 - 3x + c = 0$ have a repeated root?
- [ ] $c = 0$ only
- [ ] $c = \pm 1$
- [x] $c = \pm 2$
- [ ] $c = \pm 3$
- [ ] $-2 < c < 2$
--- explanation
A repeated root is a root of $f'(x) = 3x^2 - 3$, so $x = \pm 1$, and $f(\pm 1) = 0$ gives $c = 2$ or $c = -2$. $\pm 1$ are the locations of the repeated root, not the values of $c$; $c = 0$ gives three distinct roots $0, \pm\sqrt3$; $-2 < c < 2$ is the range for three distinct real roots.
:::

::: q written d3 id=rop-17 sec=8 marks=6
The roots of $8x^3 - 42x^2 + kx - 27 = 0$ are in geometric progression. Find the roots and the value of $k$.
--- markscheme
- M1 Lets the roots be $\frac{a}{r}$, $a$, $ar$.
- M1 Uses the product: $a^3 = \frac{27}{8}$.
- A1 $a = \frac32$.
- M1 Uses the sum: $\frac32\left(\frac1r + 1 + r\right) = \frac{42}{8}$, leading to $2r^2 - 5r + 2 = 0$.
- A1 Roots $\frac34$, $\frac32$, $3$.
- A1 $k = 63$.
--- model
Let the roots be $\frac{a}{r}, a, ar$. Product: $a^3 = \frac{27}{8}$, so $a = \frac32$. Sum: $\frac32\left(\frac1r + 1 + r\right) = \frac{21}{4}$, so $\frac1r + 1 + r = \frac72$, $r + \frac1r = \frac52$, $2r^2 - 5r + 2 = 0$, $r = 2$ or $\frac12$. The roots are $\frac34, \frac32, 3$. Then $\sum\alpha\beta = \frac98 + \frac92 + \frac94 = \frac{63}{8} = \frac{k}{8}$, so $k = 63$.
--- explanation
Check: $8(x - \frac34)(x - \frac32)(x - 3) = 8x^3 - 42x^2 + 63x - 27$.
:::

::: q mcq d2 id=rop-18 sec=9 kind=detail
A question says: "(a) Find $\sum\alpha^2$ and $\sum\alpha\beta\gamma$... (b) Hence find a quartic equation whose roots are..." Which approach to (b) is safest for full marks?
- [ ] Solve the original equation on a calculator and build the new one from the roots
- [x] Use the values from (a) as the symmetric functions of the new roots
- [ ] Any method, since "hence" is only a suggestion
- [ ] Substitute without referring to (a)
--- explanation
"Hence" means use the previous result; a method that ignores it may score nothing. Solving on a calculator is never a valid method for exact answers; substitution is fine when there is no "hence", but here it does not use (a).
:::

::: q mcq d2 id=rop-19 sec=4 kind=detail
For the quartic $ax^4 + bx^3 + cx^2 + dx + e = 0$, which sign pattern is correct for $\sum\alpha$, $\sum\alpha\beta$, $\sum\alpha\beta\gamma$, $\alpha\beta\gamma\delta$?
- [ ] $\frac{b}{a}, \frac{c}{a}, \frac{d}{a}, \frac{e}{a}$
- [x] $-\frac{b}{a}, \frac{c}{a}, -\frac{d}{a}, \frac{e}{a}$
- [ ] $-\frac{b}{a}, \frac{c}{a}, -\frac{d}{a}, -\frac{e}{a}$
- [ ] $-\frac{b}{a}, -\frac{c}{a}, -\frac{d}{a}, -\frac{e}{a}$
--- explanation
The sum of products taken $m$ at a time carries $(-1)^m$, so the signs alternate starting with minus, and the product of four roots is positive. The third option copies the cubic's minus on the product.
:::

::: q mcq d2 id=rop-20 sec=5 kind=detail
Which statement about $S = \sum\alpha^2$ for a polynomial with real coefficients is correct?
- [ ] If $S > 0$ then all the roots are real
- [x] If $S < 0$ then at least two roots are non-real
- [ ] If $S = 0$ then all roots are zero
- [ ] $S$ cannot be found without solving the equation
--- explanation
If all roots were real, $S \ge 0$; so $S < 0$ forces a non-real root, and its conjugate is a root too. Worked example 1 shows $S > 0$ with non-real roots. For $x^3 - 1 = 0$, $S = 0^2 - 2(0) = 0$ but the roots are $1, \omega, \omega^2$, not all zero. And $S = (\sum\alpha)^2 - 2\sum\alpha\beta$ needs no solving.
:::

::: q mcq d2 id=rop-21 sec=6 kind=detail
To form the equation whose roots are $2\alpha + 1$, $2\beta + 1$, $2\gamma + 1$, which substitution goes into the original equation in $x$?
- [ ] $x = 2w + 1$
- [ ] $x = \frac{w + 1}{2}$
- [x] $x = \frac{w - 1}{2}$
- [ ] $x = \frac{1}{2w + 1}$
--- explanation
If $w = 2x + 1$ then $x = \frac{w - 1}{2}$: substitute the inverse. $x = 2w + 1$ gives roots $\frac{\alpha - 1}{2}$; $\frac{w+1}{2}$ gives roots $2\alpha - 1$; the last is not a linear substitution.
:::

::: q mcq d2 id=rop-22 sec=7 kind=detail
Which equation has the root $i$ but not the root $-i$?
- [ ] $x^2 + 1 = 0$
- [ ] $x^3 - x^2 + x - 1 = 0$
- [x] $x^2 - (3 + i)x + 3i = 0$
- [ ] $x^4 - 1 = 0$
--- explanation
$x^2 - (3+i)x + 3i = (x - 3)(x - i)$ has roots $3$ and $i$ only. Its coefficients are not all real, so the conjugate pair theorem does not apply. The other three have real coefficients, so $i$ and $-i$ come together ($x^3 - x^2 + x - 1 = (x - 1)(x^2 + 1)$).
:::

::: q mcq d1 id=rop-23 sec=1 kind=detail
The relationships between the roots and coefficients of a polynomial are named after which mathematician?
- [ ] Newton
- [ ] Galois
- [x] Viète (Vieta)
- [ ] Descartes
--- explanation
They are Vieta's formulas, after François Viète. Newton's identities relate power sums to the elementary sums; Galois studied the symmetry of roots; Descartes is known for the rule of signs.
:::

::: q numeric d2 id=rop-24 sec=3 kind=detail answer=2.625 tol=0.0001
In Worked example 2, for $2x^3 - 3x^2 + 5x - 7 = 0$, what is $\alpha^3 + \beta^3 + \gamma^3$ (as a decimal)?
--- explanation
$2\sum\alpha^3 = 3\sum\alpha^2 - 5\sum\alpha + 21 = -\frac{33}{4} - \frac{30}{4} + \frac{84}{4} = \frac{21}{4}$, so $\sum\alpha^3 = \frac{21}{8} = 2.625$.
:::
