---
id: alm.algebra-and-functions.algebraic-fractions-and-partial-fractions
title: Algebraic fractions and partial fractions
version: 1
updated: 2026-12-28
minutes: 140
---
# Objectives
- Simplify, multiply and divide algebraic fractions by factorising fully and cancelling common factors, stating the values of $x$ that must be excluded.
- Add and subtract algebraic fractions using the lowest common denominator, and simplify the result.
- Solve equations involving algebraic fractions, and reject any solution that makes a denominator zero.
- Tell proper from improper algebraic fractions, and use algebraic division to write an improper fraction as a polynomial plus a proper fraction.
- Decompose a proper fraction into partial fractions when the denominator has distinct linear factors (up to three) or a squared linear factor, using substitution, equating coefficients and the cover-up rule.
- Decompose improper fractions into partial fractions by dividing first or by building the polynomial part into the identity.
- Explain why the partial fraction forms are correct (counting unknowns, uniqueness) and use partial fractions in differentiation, integration, binomial series and sums.

# Prerequisites
- Factorising quadratics and cubics, including the factor theorem (the polynomials lesson).
- Simplifying rational expressions by factorising and cancelling, and algebraic division by a linear expression.
- Identities ($\equiv$) and equating coefficients.
- Arithmetic with numerical fractions: common denominators, multiplying and dividing.
- Solving quadratic equations.

# Why algebraic and partial fractions matter
**Fractions with letters in.** An **algebraic fraction** (also called a **rational expression**) is one polynomial divided by another, such as
$$\frac{5x + 1}{(x - 1)(x + 2)} \quad\text{or}\quad \frac{x^2 + 3x}{x^2 - 9}.$$
Everything you know about numerical fractions carries over: you cancel common factors, multiply tops and bottoms, and add by finding a common denominator. The only new rule is that the letters stand for numbers, so you must never divide by something that could be zero, and you must factorise before you cancel.

**Two directions.** This lesson works in both directions.

- **Combining** turns several fractions into one: $\dfrac{2}{x - 1} + \dfrac{3}{x + 2} = \dfrac{5x + 1}{(x - 1)(x + 2)}$. This is what you do to solve equations and to simplify answers.
- **Partial fractions** go the other way: starting from $\dfrac{5x + 1}{(x - 1)(x + 2)}$, you find the simpler pieces $\dfrac{2}{x - 1} + \dfrac{3}{x + 2}$ that it came from. The pieces are called **partial fractions**, and finding them is called **decomposing** the fraction.

**Why anyone would want to split a fraction.** A single fraction with a product underneath is hard to work with. Each partial fraction has a single linear factor underneath, and those are easy:

- **Integration.** You cannot integrate $\dfrac{5x + 1}{(x - 1)(x + 2)}$ directly by any rule you know, but $\dfrac{2}{x - 1}$ and $\dfrac{3}{x + 2}$ integrate to logarithms at once. This is the main reason partial fractions are on the specification.
- **Binomial series.** To expand $\dfrac{3}{(1 + x)(1 - 2x)}$ as a power series, split it and expand each piece with the binomial theorem for negative powers.
- **Differentiation.** $\dfrac{d}{dx}\left(\dfrac{2}{x - 1}\right) = -\dfrac{2}{(x - 1)^2}$ is a one-line chain-rule result; the quotient rule on the combined fraction is longer and more error-prone.
- **Sums of series.** $\dfrac{1}{r(r + 1)} = \dfrac1r - \dfrac{1}{r + 1}$ turns a sum into a **telescoping** sum where almost everything cancels. This appears in STEP, MAT and Further Mathematics.
- **Differential equations.** Separating variables in models of population growth with a limit (the logistic model) produces $\int \frac{1}{P(K - P)}\,dP$, which needs partial fractions.

**Where it is examined.** Simplifying and combining algebraic fractions is AS content on all three boards, and is used everywhere. Partial fractions are A-level (second year) content: AQA B10, Edexcel 2.10 and OCR 1.02y all say "denominators not more complicated than squared linear terms and with no more than 3 terms, numerators constant or linear". A typical question has a short part (a) "Express $f(x)$ in partial fractions" for 3 or 4 marks, and then a "hence" part that integrates, differentiates or expands the result. Part (a) is the gateway: if it is wrong, every later mark is at risk.

Pause and predict: $\dfrac{1}{x} - \dfrac{1}{x + 1}$ combines to a single fraction. What is it? Write it down before reading on. (It is $\dfrac{1}{x(x + 1)}$: the numerator is $(x + 1) - x = 1$.)

# Multiplying, dividing and simplifying algebraic fractions
**The one rule of cancelling.** You may cancel a **factor** that multiplies the whole of the numerator and the whole of the denominator. You may never cancel a **term** that is added or subtracted. So
$$\frac{x(x + 3)}{x(x - 2)} = \frac{x + 3}{x - 2} \quad (x \ne 0),$$
but $\dfrac{x + 3}{x}$ cannot be simplified to $3$ or to $1 + 3$: the $x$ on top is only part of the numerator. A numerical check exposes the error instantly: with $x = 1$, $\dfrac{x + 3}{x} = 4$, not $3$.

The reason is the same as for numbers. $\dfrac{6}{9} = \dfrac{2 \times 3}{3 \times 3} = \dfrac23$ cancels the common factor 3, but $\dfrac{2 + 3}{3}$ is $\dfrac53$, not $2$. Cancelling is dividing top and bottom by the same non-zero number, and that is only possible when that number is a factor of each.

**So: factorise first, then cancel.** For example,
$$\frac{3x^2 - 12}{x^2 + x - 6} = \frac{3(x - 2)(x + 2)}{(x + 3)(x - 2)} = \frac{3(x + 2)}{x + 3}, \qquad x \ne 2,\ x \ne -3.$$
The factorisations used here are taking out a common factor ($3x^2 - 12 = 3(x^2 - 4)$), the difference of two squares ($x^2 - 4 = (x - 2)(x + 2)$) and an ordinary quadratic factorisation. Always look for a common factor first, then the difference of two squares, then the quadratic, then the factor theorem for cubics.

**Excluded values.** The original fraction is undefined when $x = 2$ or $x = -3$. After cancelling, $\dfrac{3(x + 2)}{x + 3}$ is defined at $x = 2$ (where it equals $\tfrac{12}{5}$), but the original expression is not. So strictly the two are equal only for $x \ne 2$, $x \ne -3$. On the graph of $y = \dfrac{3x^2 - 12}{x^2 + x - 6}$ this shows up as a single missing point, a "hole", at $x = 2$. Exam questions usually say "for $x \ne \ldots$" or "where defined" to cover this; you do not lose marks for omitting it unless the question asks, but you must know it, because it matters when solving equations.

**Multiplying.** Multiply the numerators and multiply the denominators, cancelling any common factors before multiplying out (it is much easier):
$$\frac{x^2 - 4}{x^2 + 5x + 6} \times \frac{x + 3}{x - 2} = \frac{(x - 2)(x + 2)}{(x + 2)(x + 3)} \times \frac{x + 3}{x - 2} = 1,$$
for all $x$ other than $-2$, $-3$ and $2$. Every factor cancelled. That a product of two fractions can be identically 1 is less surprising once you notice the second fraction is exactly the reciprocal of the simplified first one.

**Dividing.** Dividing by a fraction is multiplying by its reciprocal ("keep, change, flip"):
$$\frac{x^2 + 3x}{x^2 - 9} \div \frac{2x}{x - 3} = \frac{x(x + 3)}{(x - 3)(x + 3)} \times \frac{x - 3}{2x} = \frac12,$$
for $x \ne 0, \pm 3$. Note the new excluded value $x = 0$: dividing by $\dfrac{2x}{x - 3}$ is impossible when that fraction is zero.

**Fractions within fractions.** A "compound" fraction such as
$$\frac{1 + \dfrac1x}{1 - \dfrac{1}{x^2}}$$
is simplified by multiplying the top and bottom by the lowest common denominator of all the small fractions, here $x^2$:
$$\frac{x^2 + x}{x^2 - 1} = \frac{x(x + 1)}{(x - 1)(x + 1)} = \frac{x}{x - 1}.$$
This is legitimate because multiplying top and bottom by the same non-zero quantity does not change a fraction.

**Signs.** $\dfrac{a - b}{b - a} = -1$ (for $a \ne b$), because $a - b = -(b - a)$. Spotting this is often the key to cancelling: $\dfrac{x^2 - 9}{3 - x} = \dfrac{(x - 3)(x + 3)}{-(x - 3)} = -(x + 3)$.

Pause and predict: simplify $\dfrac{2x^2 - 8}{4 - 2x}$. (Factorise: $\dfrac{2(x - 2)(x + 2)}{-2(x - 2)} = -(x + 2)$.)

# Adding and subtracting: the lowest common denominator
**The idea.** To add $\tfrac{1}{12} + \tfrac{1}{18}$ you use the **lowest common denominator** 36, not $12 \times 18 = 216$: $\tfrac{3}{36} + \tfrac{2}{36} = \tfrac{5}{36}$. You find 36 by factorising: $12 = 2^2 \times 3$ and $18 = 2 \times 3^2$, and the LCD takes each prime factor to the highest power it appears: $2^2 \times 3^2$. Algebraic fractions work in exactly the same way, with the irreducible factors of the polynomials playing the role of primes.

**Method.**
1. Factorise every denominator fully.
2. Build the LCD: each different factor, raised to the highest power in which it appears.
3. Rewrite each fraction over the LCD by multiplying its top and bottom by the missing factors.
4. Add or subtract the numerators, **bracketing** each one so that minus signs apply to the whole numerator.
5. Simplify the numerator and factorise it if you can, then cancel.

**Example with no shared factors.**
$$\frac{1}{x + 2} + \frac{3}{x - 1} = \frac{(x - 1) + 3(x + 2)}{(x + 2)(x - 1)} = \frac{4x + 5}{(x + 2)(x - 1)}.$$

**Example with a shared factor.** Here using the product of the denominators would give a needlessly complicated answer.
$$\frac{1}{x^2 - x} - \frac{1}{x^2 - 1} = \frac{1}{x(x - 1)} - \frac{1}{(x - 1)(x + 1)}.$$
The LCD is $x(x - 1)(x + 1)$: the factor $(x - 1)$ appears in both, but only once in each, so it is needed only once. Then
$$= \frac{(x + 1) - x}{x(x - 1)(x + 1)} = \frac{1}{x(x - 1)(x + 1)}.$$
If you had used the product $x(x - 1)^2(x + 1)$ you would get $\dfrac{x - 1}{x(x - 1)^2(x + 1)}$, which is correct but not simplified: you would then have to cancel $(x - 1)$ to reach the same answer.

**Example with a repeated factor.** For $\dfrac{1}{x^2 - 4}$ and $\dfrac{1}{x^2 + 4x + 4}$, the denominators are $(x - 2)(x + 2)$ and $(x + 2)^2$. The factor $(x + 2)$ appears to the power 2 in the second, so the LCD is $(x - 2)(x + 2)^2$.

**The minus-sign trap.** In
$$\frac{3}{x - 1} - \frac{x + 1}{x^2 - 1}$$
the second denominator is $(x - 1)(x + 1)$, so the LCD is $(x - 1)(x + 1)$ and
$$= \frac{3(x + 1) - (x + 1)}{(x - 1)(x + 1)} = \frac{2(x + 1)}{(x - 1)(x + 1)} = \frac{2}{x - 1}.$$
Writing $3(x + 1) - x + 1$ instead of $3(x + 1) - (x + 1)$ is the single most common error in this topic. Brackets first, then expand.

**Always check by substituting a number.** Take $x = 3$ in the last example: the left side is $\tfrac32 - \tfrac48 = 1$ and the right side is $\tfrac22 = 1$. One substitution does not prove an identity, but it catches nearly every slip.

**Why the combined numerator matters.** Once a sum is a single fraction, its zeros are the zeros of the numerator (that are not also zeros of the denominator). That is how you solve equations, the next section, and it is also why partial fractions are the reverse of this process: the numerator of the combined fraction carries all the information about the pieces.

Pause and predict: write $\dfrac{2}{x - 1} + \dfrac{3}{x + 2}$ as a single fraction. You will meet it again in the partial fractions section. (It is $\dfrac{2(x + 2) + 3(x - 1)}{(x - 1)(x + 2)} = \dfrac{5x + 1}{(x - 1)(x + 2)}$.)

# Equations with algebraic fractions
**Method.** To solve an equation with algebraic fractions:
1. Note the excluded values (where any denominator is zero).
2. Multiply **every term** on both sides by the LCD, which clears all the fractions.
3. Solve the resulting polynomial equation.
4. Reject any solution that is an excluded value, and check the others in the original equation.

Step 2 is valid because multiplying both sides of an equation by the same quantity keeps it true. But it is only reversible when that quantity is non-zero, which is why step 4 exists.

**Example.** Solve $\dfrac{3}{x - 1} - \dfrac{2}{x + 2} = 1$.

Excluded: $x \ne 1$, $x \ne -2$. Multiply every term by $(x - 1)(x + 2)$:
$$3(x + 2) - 2(x - 1) = (x - 1)(x + 2).$$
So $x + 8 = x^2 + x - 2$, giving $x^2 = 10$ and $x = \pm\sqrt{10}$. Neither is excluded. Check $x = \sqrt{10} \approx 3.162$: the left side is $\tfrac{3}{2.162} - \tfrac{2}{5.162} \approx 1.388 - 0.387 = 1.000$. Correct.

Notice the common error: multiplying the fractions by the LCD but forgetting the right-hand side "1". Every term is multiplied, including terms that are not fractions.

**An extraneous solution.** Solve $\dfrac{x}{x - 2} = \dfrac{2}{x - 2} + 3$.

Excluded: $x \ne 2$. Multiply by $(x - 2)$: $x = 2 + 3(x - 2)$, so $x = 3x - 4$ and $x = 2$. But $x = 2$ is excluded: it makes the original denominators zero. So **the equation has no solutions**. The value $x = 2$ is called an **extraneous** (or spurious) solution: it was introduced by multiplying both sides by $(x - 2)$, which is zero there.

Why does this happen? Multiplying by zero turns any equation into the true statement $0 = 0$, so a value where the multiplier is zero always satisfies the cleared equation, whether or not it satisfied the original. You can see this here directly: for $x \ne 2$, $\dfrac{x}{x - 2} - \dfrac{2}{x - 2} = \dfrac{x - 2}{x - 2} = 1$, so the equation says $1 = 3$, which is false for every allowed $x$.

**A useful shortcut: two fractions equal.** If $\dfrac{a}{b} = \dfrac{c}{d}$ with $b, d \ne 0$, then $ad = bc$ ("cross-multiplying"). This is the same method with the LCD $bd$.

**Inequalities with fractions: a warning.** You cannot multiply an inequality by an expression such as $(x - 1)$ whose sign you do not know, because multiplying by a negative number reverses the inequality. To solve $\dfrac{x + 3}{x - 1} > 2$, either multiply by $(x - 1)^2$, which is positive for $x \ne 1$, or rearrange to $\dfrac{x + 3}{x - 1} - 2 > 0$, that is $\dfrac{5 - x}{x - 1} > 0$, and use a sign table: the answer is $1 < x < 5$. This is not required on its own by the A-level specifications, but it appears in TMUA and STEP, and the reasoning matters.

Pause and predict: does $\dfrac{1}{x} + \dfrac{1}{x} = \dfrac{2}{x}$ have a solution? (It holds for **every** $x \ne 0$: it is an identity, not an equation to solve. Multiplying by $x$ gives $2 = 2$.)

# Proper and improper fractions; algebraic division
**Definitions.** An algebraic fraction $\dfrac{p(x)}{q(x)}$ is **proper** if the degree of the numerator is **less than** the degree of the denominator, and **improper** if the degree of the numerator is **greater than or equal to** the degree of the denominator. This mirrors numbers: $\tfrac37$ is proper, $\tfrac{11}{4}$ and $\tfrac44$ are improper.

- $\dfrac{5x + 1}{(x - 1)(x + 2)}$: degree 1 over degree 2, **proper**.
- $\dfrac{x^2 + 1}{x^2 - 1}$: degree 2 over degree 2, **improper** (equal degrees count as improper).
- $\dfrac{2x^2 + 5x + 1}{x + 2}$: degree 2 over degree 1, **improper**.

To find the degree of a denominator given in factorised form, add the degrees of the factors: $(x + 1)(x - 2)^2$ has degree $1 + 2 = 3$.

**Mixed-number form.** Just as $\tfrac{11}{4} = 2 + \tfrac34$, every improper algebraic fraction can be written as a **polynomial plus a proper fraction**:
$$\frac{p(x)}{q(x)} \equiv Q(x) + \frac{R(x)}{q(x)}, \qquad \deg R < \deg q,$$
where $Q$ is the quotient and $R$ the remainder from dividing $p$ by $q$. This comes straight from the division identity $p(x) \equiv q(x)Q(x) + R(x)$: divide both sides by $q(x)$.

**Example.** Divide $2x^2 + 5x + 1$ by $(x + 2)$. By long division or comparing coefficients, $2x^2 + 5x + 1 \equiv (x + 2)(2x + 1) - 1$. (Check: $(x + 2)(2x + 1) = 2x^2 + 5x + 2$, and subtracting 1 gives the original.) So
$$\frac{2x^2 + 5x + 1}{x + 2} = 2x + 1 - \frac{1}{x + 2}.$$

**What the mixed form tells you about the graph.** As $x$ becomes very large (positive or negative), $\dfrac{1}{x + 2}$ becomes tiny, so the curve gets closer and closer to the straight line $y = 2x + 1$. That line is called an **oblique asymptote**. Near $x = -2$, the term $-\dfrac{1}{x + 2}$ is huge, so there is a vertical asymptote $x = -2$. The polynomial part describes the large-scale shape; the proper fraction describes the behaviour near the zeros of the denominator. This is the first hint of why partial fractions are useful: they separate the behaviour near each "bad" point.

::: viz plot x=-7:5 y=-12:12 | The curve is $y = \dfrac{2x^2 + 5x + n}{x + 2}$ and the straight line is $y = 2x + 1$, the quotient. Start at $n = 1$: the remainder is $n - 2 = -1$, so the curve is $2x + 1 - \dfrac{1}{x + 2}$ and hugs the line far from $x = -2$. Drag n: the remainder $n - 2$ decides which side of the line the curve sits on each side of $x = -2$. At $n = 2$ the remainder is zero, $(x + 2)$ is a factor, and the curve becomes the line itself (with a single missing point at $x = -2$).
y = (2*x^2 + 5*x + n)/(x + 2)
y2 = 2*x + 1
param n = 1 [-6, 10]
:::

**Division by a quadratic denominator.** For a fraction such as $\dfrac{x^2 + 1}{x^2 - 1}$ you need to divide by a quadratic. The A-level specifications only require algebraic division by linear expressions, so for equal degrees use a quick rearrangement instead: write the numerator in terms of the denominator.
$$\frac{x^2 + 1}{x^2 - 1} = \frac{(x^2 - 1) + 2}{x^2 - 1} = 1 + \frac{2}{x^2 - 1}.$$
When the degrees are equal, the polynomial part is just the ratio of the leading coefficients: here $\tfrac11 = 1$. For $\dfrac{3x^2 + x - 10}{x^2 - 2x - 3}$ it is 3, and the remainder is $3x^2 + x - 10 - 3(x^2 - 2x - 3) = 7x - 1$, so
$$\frac{3x^2 + x - 10}{x^2 - 2x - 3} = 3 + \frac{7x - 1}{x^2 - 2x - 3}.$$
This "subtract the right multiple" method is exactly the first step of long division, and it is all you need when the degrees are equal.

Pause and predict: what polynomial part does $\dfrac{4x^2 - 1}{2x^2 + x}$ have? (The leading coefficients give $\tfrac42 = 2$; the remainder is $4x^2 - 1 - 2(2x^2 + x) = -2x - 1$.)

# Partial fractions with distinct linear factors
**The form.** If a **proper** fraction has a denominator that is a product of different linear factors, it can be written as a sum of fractions, one for each factor, each with a **constant** numerator:
$$\frac{px + q}{(x - a)(x - b)} \equiv \frac{A}{x - a} + \frac{B}{x - b}, \qquad \frac{\text{(at most quadratic)}}{(x - a)(x - b)(x - c)} \equiv \frac{A}{x - a} + \frac{B}{x - b} + \frac{C}{x - c}.$$
The same holds with factors like $(2x - 1)$ or $(3 - x)$. Your job is to find the constants $A$, $B$, $C$.

**Finding the constants: substitution.** Take
$$\frac{5x + 1}{(x - 1)(x + 2)} \equiv \frac{A}{x - 1} + \frac{B}{x + 2}.$$
Multiply both sides by the denominator $(x - 1)(x + 2)$:
$$5x + 1 \equiv A(x + 2) + B(x - 1).$$
This is an **identity**: it holds for every $x$. So choose values of $x$ that make terms vanish.

- $x = 1$: $6 = 3A$, so $A = 2$.
- $x = -2$: $-9 = -3B$, so $B = 3$.

Hence
$$\frac{5x + 1}{(x - 1)(x + 2)} \equiv \frac{2}{x - 1} + \frac{3}{x + 2},$$
which matches the "Pause and predict" at the end of the adding section. Check with a number, say $x = 0$: the left side is $\tfrac{1}{-2} = -\tfrac12$ and the right side is $-2 + \tfrac32 = -\tfrac12$.

**A subtle point.** The identity $5x + 1 \equiv A(x + 2) + B(x - 1)$ came from multiplying by $(x - 1)(x + 2)$, which is only valid for $x \ne 1, -2$. So why may we substitute $x = 1$? Because both sides are **polynomials** that agree for every $x$ except two values, so they agree at infinitely many points, and two polynomials that agree at infinitely many points are identical (their difference would be a polynomial with infinitely many roots, so it is the zero polynomial). So the polynomial identity holds at $x = 1$ and $x = -2$ too.

**Finding the constants: equating coefficients.** From $5x + 1 \equiv A(x + 2) + B(x - 1) = (A + B)x + (2A - B)$:

- $x$: $A + B = 5$;
- constants: $2A - B = 1$.

Adding: $3A = 6$, so $A = 2$ and $B = 3$, the same. Equating coefficients always works, but substitution is usually faster. Use substitution for the constants it gives directly, and equating coefficients for any that remain (you will need this for repeated factors).

::: viz plot x=-5:5 y=-10:10 | The thick curve is $y = \dfrac{5x + 1}{(x - 1)(x + 2)}$ and the second curve is $y = \dfrac{A}{x - 1} + \dfrac{B}{x + 2}$. Drag A and B until the two curves become one. Notice that A alone controls the behaviour near $x = 1$ and B alone controls it near $x = -2$: each partial fraction "owns" one asymptote. They coincide only at $A = 2$, $B = 3$.
y = (5*x + 1)/((x - 1)*(x + 2))
y2 = A/(x - 1) + B/(x + 2)
param A = 1 [-4, 4]
param B = 1 [-4, 4]
:::

**The cover-up rule.** There is a quicker way to see the substitution step. To find $A$, the coefficient of $\dfrac{1}{x - 1}$, "cover up" the factor $(x - 1)$ in the original fraction and substitute $x = 1$ into what is left:
$$A = \left.\frac{5x + 1}{\boxed{\phantom{x-1}}\,(x + 2)}\right|_{x = 1} = \frac{6}{3} = 2, \qquad B = \left.\frac{5x + 1}{(x - 1)\,\boxed{\phantom{x+2}}}\right|_{x = -2} = \frac{-9}{-3} = 3.$$
**Why it works.** Multiply the identity $\dfrac{5x + 1}{(x - 1)(x + 2)} \equiv \dfrac{A}{x - 1} + \dfrac{B}{x + 2}$ by $(x - 1)$ only:
$$\frac{5x + 1}{x + 2} \equiv A + \frac{B(x - 1)}{x + 2}.$$
At $x = 1$ the last term is zero, leaving $A = \dfrac{6}{3}$. Covering up is just this calculation done mentally. Two conditions apply: the fraction must be **proper**, and the factor being covered must be **linear and not repeated**. For a repeated factor $(x - a)^2$, covering up gives only the coefficient of $\dfrac{1}{(x - a)^2}$, as the next section shows. In a written answer, show the substitution into the identity; the cover-up rule is a quick way to reach it, and a good check.

**Three factors.** For
$$\frac{5x^2 + 12x - 11}{(x - 1)(x + 2)(2x - 1)} \equiv \frac{A}{x - 1} + \frac{B}{x + 2} + \frac{C}{2x - 1},$$
the identity is $5x^2 + 12x - 11 \equiv A(x + 2)(2x - 1) + B(x - 1)(2x - 1) + C(x - 1)(x + 2)$. Substitute the three roots of the denominator, $x = 1$, $x = -2$, $x = \tfrac12$ (Worked example 2 does this in full). For a factor $(2x - 1)$, the value to use is the one that makes it zero, $x = \tfrac12$, and the cover-up value is $\dfrac{\text{numerator}}{\text{other factors}}$ evaluated there.

**Factorise first.** If the denominator is given multiplied out, factorise it before anything else: $\dfrac{x + 7}{x^2 + 2x - 3} = \dfrac{x + 7}{(x - 1)(x + 3)}$. With the factor theorem you can handle cubic denominators too: $x^3 + x^2 - 2x = x(x - 1)(x + 2)$.

Pause and predict: use the cover-up rule on $\dfrac{6}{x(x - 1)(x + 2)}$. (At $x = 0$: $\tfrac{6}{(-1)(2)} = -3$; at $x = 1$: $\tfrac{6}{(1)(3)} = 2$; at $x = -2$: $\tfrac{6}{(-2)(-3)} = 1$. So $-\tfrac3x + \tfrac{2}{x - 1} + \tfrac{1}{x + 2}$.)

# Repeated linear factors
**The form.** If the denominator contains a squared factor $(x - a)^2$, the partial fractions must include **both** $\dfrac{B}{x - a}$ and $\dfrac{C}{(x - a)^2}$:
$$\frac{px^2 + qx + r}{(x - b)(x - a)^2} \equiv \frac{A}{x - b} + \frac{B}{x - a} + \frac{C}{(x - a)^2}.$$
This is the hardest idea in the topic, so here it is in three ways: as a procedure, as a reason, and as a numerical check.

**As a procedure.** Multiply by the full denominator $(x - b)(x - a)^2$. Note carefully what each numerator is multiplied by: each fraction's numerator is multiplied by the factors of the full denominator that are **missing** from its own denominator.

- $\dfrac{A}{x - b}$ is missing $(x - a)^2$, so it becomes $A(x - a)^2$.
- $\dfrac{B}{x - a}$ is missing $(x - b)(x - a)$, so it becomes $B(x - b)(x - a)$.
- $\dfrac{C}{(x - a)^2}$ is missing $(x - b)$, so it becomes $C(x - b)$.

Then substitute $x = a$ and $x = b$ to find $C$ and $A$. No value of $x$ isolates $B$, so find it by **equating the coefficients of $x^2$** (or by substituting any third value such as $x = 0$).

::: viz steps | Partial fractions of $\dfrac{3x^2 - x - 5}{(x + 2)(x - 1)^2}$, one move at a time. Before each click, predict the next number.
**Set up the form.** The denominator has a single factor $(x + 2)$ and a squared factor $(x - 1)^2$, so
$$\frac{3x^2 - x - 5}{(x + 2)(x - 1)^2} \equiv \frac{A}{x + 2} + \frac{B}{x - 1} + \frac{C}{(x - 1)^2}.$$
Three unknowns, because the denominator has degree 3.
--- step
**Clear the denominator.** Multiply through by $(x + 2)(x - 1)^2$:
$$3x^2 - x - 5 \equiv A(x - 1)^2 + B(x + 2)(x - 1) + C(x + 2).$$
Each numerator is multiplied by the factors its own denominator lacks.
--- step
**Substitute $x = 1$.** The $A$ and $B$ terms vanish: $3 - 1 - 5 = 3C$, so $-3 = 3C$ and $C = -1$.
--- step
**Substitute $x = -2$.** The $B$ and $C$ terms vanish: $12 + 2 - 5 = 9A$, so $9 = 9A$ and $A = 1$.
--- step
**Equate coefficients of $x^2$.** On the right, $x^2$ comes from $A(x - 1)^2$ and $B(x + 2)(x - 1)$ only, so $A + B = 3$, giving $B = 2$.
--- step
**Check with $x = 0$.** Left: $-5$. Right: $A(1) + B(2)(-1) + C(2) = 1 - 4 - 2 = -5$. Correct. So
$$\frac{3x^2 - x - 5}{(x + 2)(x - 1)^2} \equiv \frac{1}{x + 2} + \frac{2}{x - 1} - \frac{1}{(x - 1)^2}.$$
:::

**As a reason: why the $\dfrac{B}{x - a}$ term is needed.** Suppose you tried only $\dfrac{A}{x + 1} + \dfrac{C}{(x - 1)^2}$ for $\dfrac{1}{(x + 1)(x - 1)^2}$. Clearing the denominator gives $1 \equiv A(x - 1)^2 + C(x + 1)$. Equating coefficients:

- $x^2$: $A = 0$;
- $x$: $-2A + C = 0$, so $C = 0$;
- constants: $A + C = 1$, so $0 = 1$.

A contradiction: there are **three** conditions (one for each coefficient of a quadratic) but only **two** unknowns, so in general they cannot all be met. The denominator has degree 3, so you need **three** unknowns. With the $\dfrac{B}{x - 1}$ term included, $1 \equiv A(x - 1)^2 + B(x + 1)(x - 1) + C(x + 1)$ gives $C = \tfrac12$ (from $x = 1$), $A = \tfrac14$ (from $x = -1$) and $A + B = 0$, so $B = -\tfrac14$:
$$\frac{1}{(x + 1)(x - 1)^2} \equiv \frac{1}{4(x + 1)} - \frac{1}{4(x - 1)} + \frac{1}{2(x - 1)^2}.$$

**Why not $\dfrac{Bx + C}{(x - a)^2}$?** That would also have the right number of unknowns, and it is in fact equivalent: $\dfrac{Bx + C}{(x - a)^2} = \dfrac{B(x - a) + (Ba + C)}{(x - a)^2} = \dfrac{B}{x - a} + \dfrac{Ba + C}{(x - a)^2}$. The split form is preferred because each piece integrates directly: $\int \dfrac{1}{x - a}\,dx = \ln|x - a|$ and $\int \dfrac{1}{(x - a)^2}\,dx = -\dfrac{1}{x - a}$.

**As a numerical check.** Put $x = 3$ into the steps example: the left side is $\dfrac{27 - 3 - 5}{5 \times 4} = \dfrac{19}{20}$, and the right side is $\tfrac15 + \tfrac22 - \tfrac14 = 0.2 + 1 - 0.25 = 0.95 = \tfrac{19}{20}$. Always finish with a check like this; it takes thirty seconds and catches sign slips.

**The cover-up rule and repeated factors.** Covering up $(x - 1)^2$ and substituting $x = 1$ gives $C$, the coefficient of the **highest** power, correctly. It does not give $B$. Students who "cover up $(x - 1)$" and claim to have found $B$ get it wrong.

Pause and predict: what is the correct form for $\dfrac{x + 5}{x(x + 3)^2}$? (It is $\dfrac{A}{x} + \dfrac{B}{x + 3} + \dfrac{C}{(x + 3)^2}$: three unknowns for a cubic denominator.)

# Improper fractions into partial fractions
**The rule.** Partial fraction forms are for **proper** fractions. If the fraction is improper, there is a polynomial part as well. For a numerator and denominator of equal degree, the polynomial part is a constant; if the numerator's degree is one more than the denominator's, it is linear, and so on.

**Method 1: divide first.** From the earlier section,
$$\frac{3x^2 + x - 10}{(x + 1)(x - 3)} = 3 + \frac{7x - 1}{(x + 1)(x - 3)}.$$
Now split the proper part: $7x - 1 \equiv A(x - 3) + B(x + 1)$. With $x = 3$: $20 = 4B$, $B = 5$. With $x = -1$: $-8 = -4A$, $A = 2$. So
$$\frac{3x^2 + x - 10}{(x + 1)(x - 3)} \equiv 3 + \frac{2}{x + 1} + \frac{5}{x - 3}.$$

**Method 2: build the polynomial part into the identity.** Write
$$\frac{3x^2 + x - 10}{(x + 1)(x - 3)} \equiv P + \frac{A}{x + 1} + \frac{B}{x - 3}$$
and clear the denominator: $3x^2 + x - 10 \equiv P(x + 1)(x - 3) + A(x - 3) + B(x + 1)$. Equating $x^2$ coefficients gives $P = 3$ at once. Substituting $x = 3$ and $x = -1$ gives $B$ and $A$ exactly as before, because the $P$ term vanishes at those values too. Many exam questions give the form in this way ("Express in the form $P + \dfrac{A}{x + 1} + \dfrac{B}{x - 3}$"), and then Method 2 is the natural one.

**Cover-up still works for the fraction parts.** In Method 2, substituting a root of the denominator kills both the polynomial part and the other fractions, so the cover-up rule applied to the original improper fraction still gives $A$ and $B$ correctly: at $x = 3$, $\dfrac{27 + 3 - 10}{3 + 1} = \dfrac{20}{4} = 5$. What it cannot give is the polynomial part, which you must find from the leading coefficients or by division.

**A linear polynomial part.** For $\dfrac{x^3 + \ldots}{(x - 1)(x + 2)}$, degree 3 over degree 2, the form is $Px + Q + \dfrac{A}{x - 1} + \dfrac{B}{x + 2}$, with four unknowns. Equate the coefficients of $x^3$ and $x^2$ to find $P$ and $Q$, and substitute the roots for $A$ and $B$. In general the number of unknowns is the degree of the numerator plus one, which is exactly the number of coefficients you can compare.

Pause and predict: is $\dfrac{x^2 + 1}{(x - 1)(x + 2)}$ proper? What form should its partial fractions take? (No, the degrees are equal. Form: $1 + \dfrac{A}{x - 1} + \dfrac{B}{x + 2}$, with the 1 from the leading coefficients.)

# Why partial fractions work
**Counting unknowns.** In every form in this lesson, the number of unknown constants (including the polynomial part, for improper fractions) equals the number of coefficients in the identity you end up comparing. For a proper fraction with a denominator of degree $n$, the cleared identity compares two polynomials of degree at most $n - 1$, which have $n$ coefficients each, and the form has $n$ unknowns. That is why:

- $(x - a)(x - b)$, degree 2: two unknowns $A$, $B$;
- $(x - a)(x - b)(x - c)$, degree 3: three unknowns;
- $(x - b)(x - a)^2$, degree 3: three unknowns $A$, $B$, $C$, not two.

The count is necessary but not by itself sufficient; you also need the equations to have a solution. For distinct linear factors there is a direct proof.

**Existence for distinct linear factors.** Let $p(x)$ have degree less than 2 and let $a \ne b$. Define $A = \dfrac{p(a)}{a - b}$ and $B = \dfrac{p(b)}{b - a}$ (the cover-up values). Then the polynomial
$$D(x) = p(x) - A(x - b) - B(x - a)$$
has degree at most 1, and
$$D(a) = p(a) - A(a - b) = 0, \qquad D(b) = p(b) - B(b - a) = 0.$$
A polynomial of degree at most 1 with two different roots must be the zero polynomial (a non-zero linear polynomial has exactly one root, a non-zero constant has none). So $p(x) \equiv A(x - b) + B(x - a)$, and dividing by $(x - a)(x - b)$ gives the partial fractions. $\blacksquare$

The same argument with three distinct factors and a numerator of degree at most 2 works, because a polynomial of degree at most 2 with three different roots is zero.

**Uniqueness.** The constants are unique: if $\dfrac{A}{x - a} + \dfrac{B}{x - b} \equiv \dfrac{A'}{x - a} + \dfrac{B'}{x - b}$, then clearing denominators and putting $x = a$ gives $A(a - b) = A'(a - b)$, so $A = A'$, and similarly $B = B'$. This is why any correct method (substitution, equating coefficients, cover-up) must give the same answer, and why checking with a number is a reliable test.

**What lies beyond the specification.** If the denominator has a quadratic factor that does not factorise, such as $(x^2 + 1)$, the matching partial fraction needs a linear numerator, $\dfrac{Bx + C}{x^2 + 1}$, again so that the unknowns match the degree. This is Further Mathematics content (and it leads to $\arctan$ in integration); A-level Mathematics stops at squared linear factors. The general theorem, that every proper rational function over the real numbers has a unique decomposition of this kind, rests on the fundamental theorem of algebra and is proved in a first university algebra course.

**A formula worth knowing.** For distinct linear factors, the cover-up value $A = \dfrac{p(a)}{(\text{other factors at } a)}$ can also be written $A = \dfrac{p(a)}{q'(a)}$, where $q$ is the whole denominator. For $q(x) = (x - 1)(x + 2) = x^2 + x - 2$, $q'(x) = 2x + 1$, so $A = \dfrac{p(1)}{3} = \dfrac{6}{3} = 2$, as before. This is a nice check once you know differentiation, and it is used in university mathematics.

Pause and predict: how many unknowns does the form for $\dfrac{x^3 + 1}{x(x - 1)^2}$ have? (Equal degrees, so a constant part, plus three for the cubic denominator: four.)

# How partial fractions are examined
**Question type 1: "Express in partial fractions."** Method:
1. Check the fraction is proper; if not, find the polynomial part.
2. Factorise the denominator fully.
3. Write the form with capital-letter constants, including both powers for a squared factor.
4. Clear the denominator to get an identity.
5. Substitute the roots of the denominator; equate coefficients for anything left.
6. Write the final answer as a sum of fractions, and check with one value of $x$.

Marks: usually B1 for the correct form, M1 for a correct method to find a constant, and A1 for each pair of correct constants.

**Question type 2: "Hence find $\int f(x)\,dx$."** Each linear partial fraction integrates to a logarithm. With $f(x) = \dfrac{2}{x - 1} + \dfrac{3}{x + 2}$,
$$\int f(x)\,dx = 2\ln|x - 1| + 3\ln|x + 2| + c.$$
For a factor like $(2x - 1)$, remember the factor $\tfrac12$: $\int \dfrac{3}{2x - 1}\,dx = \tfrac32\ln|2x - 1| + c$. A squared term integrates by the reverse chain rule: $\int \dfrac{-1}{(x - 1)^2}\,dx = \dfrac{1}{x - 1} + c$. Definite integrals then often ask for an answer "in the form $\ln k$", using the laws of logarithms. (Integration is covered in full in the integration lessons.)

**Question type 3: "Hence find the series expansion, up to $x^2$."** Expand each piece with the binomial theorem. With $\dfrac{3}{(1 + x)(1 - 2x)} \equiv \dfrac{1}{1 + x} + \dfrac{2}{1 - 2x}$,
$$\frac{1}{1 + x} = 1 - x + x^2 - \cdots, \qquad \frac{2}{1 - 2x} = 2(1 + 2x + 4x^2 + \cdots),$$
so the sum is $3 + 3x + 9x^2 + \cdots$. Each expansion has its own range of validity: $|x| < 1$ for the first and $|2x| < 1$, so $|x| < \tfrac12$, for the second. The expansion of the sum is valid where **both** are, which is the smaller interval $|x| < \tfrac12$.

When a factor is of the form $(x - 1)$ rather than $(1 - x)$, rewrite before expanding: $\dfrac{2}{x - 1} = -\dfrac{2}{1 - x} = -2(1 + x + x^2 + \cdots)$, and $\dfrac{3}{x + 2} = \dfrac32\left(1 + \dfrac x2\right)^{-1} = \dfrac32\left(1 - \dfrac x2 + \dfrac{x^2}{4} - \cdots\right)$. So
$$\frac{5x + 1}{(x - 1)(x + 2)} = -\frac12 - \frac{11}{4}x - \frac{13}{8}x^2 - \cdots, \qquad |x| < 1.$$
(Check the constant: at $x = 0$ the fraction is $\tfrac{1}{-2} = -\tfrac12$.)

**Question type 4: differentiation and showing a function is increasing or decreasing.** Differentiate each piece: $\dfrac{d}{dx}\dfrac{A}{x - a} = -\dfrac{A}{(x - a)^2}$. The sign of each piece is then easy to read off. Worked example 5 shows this.

**Question type 5: sums.** $\sum \dfrac{1}{r(r + 1)}$ and similar sums are evaluated by splitting into partial fractions and cancelling (the method of differences). The stretch problem is of this type.

**Question type 6: combining fractions and solving equations.** "Show that $\ldots$ can be written as $\dfrac{ax + b}{\ldots}$" and "Hence solve $\ldots$" are common AS questions. Show the common denominator clearly, bracket every numerator, and state the rejected values when you solve.

**Command words.** "Show that" means every step must be written, including the identity and the substitution. "Hence" means use the partial fractions just found; starting again from the combined fraction earns nothing even if it is correct. "Find the values of the constants" usually means the form has already been given: use it exactly.

# Worked examples
::: example d1 | Combining fractions with a shared factor
Express $\dfrac{2}{x^2 - 1} + \dfrac{1}{x + 1}$ as a single fraction in its simplest form.
--- solution
Factorise: $x^2 - 1 = (x - 1)(x + 1)$. The LCD is $(x - 1)(x + 1)$, because $(x + 1)$ appears in both denominators but only to the first power.
$$\frac{2}{(x - 1)(x + 1)} + \frac{1}{x + 1} = \frac{2 + (x - 1)}{(x - 1)(x + 1)} = \frac{x + 1}{(x - 1)(x + 1)} = \frac{1}{x - 1}, \qquad x \ne \pm1.$$
Check with $x = 2$: the left side is $\tfrac23 + \tfrac13 = 1$ and the right side is $\tfrac11 = 1$. Correct.

The final cancellation is the step many students miss: always see whether the new numerator factorises and shares a factor with the denominator.
:::

::: example d2 | Three distinct linear factors
Express $\dfrac{5x^2 + 12x - 11}{(x - 1)(x + 2)(2x - 1)}$ in partial fractions.
--- solution
The fraction is proper (degree 2 over degree 3) and the factors are distinct and linear, so
$$\frac{5x^2 + 12x - 11}{(x - 1)(x + 2)(2x - 1)} \equiv \frac{A}{x - 1} + \frac{B}{x + 2} + \frac{C}{2x - 1}.$$
Multiply by the denominator:
$$5x^2 + 12x - 11 \equiv A(x + 2)(2x - 1) + B(x - 1)(2x - 1) + C(x - 1)(x + 2).$$

- $x = 1$: $5 + 12 - 11 = A(3)(1)$, so $6 = 3A$ and $A = 2$.
- $x = -2$: $20 - 24 - 11 = B(-3)(-5)$, so $-15 = 15B$ and $B = -1$.
- $x = \tfrac12$: $\tfrac54 + 6 - 11 = C\left(-\tfrac12\right)\left(\tfrac52\right)$, so $-\tfrac{15}{4} = -\tfrac54 C$ and $C = 3$.

So
$$\frac{5x^2 + 12x - 11}{(x - 1)(x + 2)(2x - 1)} \equiv \frac{2}{x - 1} - \frac{1}{x + 2} + \frac{3}{2x - 1}.$$
Check by equating $x^2$ coefficients: $2A + 2B + C = 4 - 2 + 3 = 5$. Correct.
:::

::: example d2 | A repeated linear factor
Express $\dfrac{x^2 - 4x + 13}{(x + 1)(x - 2)^2}$ in partial fractions.
--- solution
The denominator has degree 3 with a squared factor, so
$$\frac{x^2 - 4x + 13}{(x + 1)(x - 2)^2} \equiv \frac{A}{x + 1} + \frac{B}{x - 2} + \frac{C}{(x - 2)^2}.$$
Multiply by $(x + 1)(x - 2)^2$:
$$x^2 - 4x + 13 \equiv A(x - 2)^2 + B(x + 1)(x - 2) + C(x + 1).$$

- $x = 2$: $4 - 8 + 13 = 3C$, so $9 = 3C$ and $C = 3$.
- $x = -1$: $1 + 4 + 13 = 9A$, so $18 = 9A$ and $A = 2$.
- Coefficients of $x^2$: $1 = A + B$, so $B = -1$.

So
$$\frac{x^2 - 4x + 13}{(x + 1)(x - 2)^2} \equiv \frac{2}{x + 1} - \frac{1}{x - 2} + \frac{3}{(x - 2)^2}.$$
Check with $x = 0$: the left side is $\tfrac{13}{1 \times 4} = \tfrac{13}{4}$; the right side is $2 + \tfrac12 + \tfrac34 = \tfrac{13}{4}$. Correct.
:::

::: example d3 | An improper fraction
Express $\dfrac{3x^2 + x - 10}{x^2 - 2x - 3}$ in the form $P + \dfrac{A}{x + 1} + \dfrac{B}{x - 3}$.
--- solution
Factorise the denominator: $x^2 - 2x - 3 = (x + 1)(x - 3)$. The degrees are equal, so the fraction is improper and $P$ is the ratio of leading coefficients, $P = 3$. (Equivalently, divide: $3x^2 + x - 10 = 3(x^2 - 2x - 3) + 7x - 1$.)

Write the identity:
$$3x^2 + x - 10 \equiv 3(x + 1)(x - 3) + A(x - 3) + B(x + 1).$$

- $x = 3$: $27 + 3 - 10 = 4B$, so $B = 5$.
- $x = -1$: $3 - 1 - 10 = -4A$, so $-8 = -4A$ and $A = 2$.

So
$$\frac{3x^2 + x - 10}{x^2 - 2x - 3} \equiv 3 + \frac{2}{x + 1} + \frac{5}{x - 3}.$$
Check with $x = 0$: the left side is $\tfrac{-10}{-3} = \tfrac{10}{3}$; the right side is $3 + 2 - \tfrac53 = \tfrac{10}{3}$. Correct.
:::

::: example d3 | Partial fractions, then a derivative argument
$f(x) = \dfrac{x + 11}{(x - 1)(x + 3)}$, $x > 1$.
(a) Express $f(x)$ in partial fractions.
(b) Hence show that $f$ is a decreasing function.
--- solution
(a) $x + 11 \equiv A(x + 3) + B(x - 1)$.

- $x = 1$: $12 = 4A$, so $A = 3$.
- $x = -3$: $8 = -4B$, so $B = -2$.

So $f(x) = \dfrac{3}{x - 1} - \dfrac{2}{x + 3}$.

(b) Differentiating each term (chain rule on $(x - 1)^{-1}$ and $(x + 3)^{-1}$):
$$f'(x) = -\frac{3}{(x - 1)^2} + \frac{2}{(x + 3)^2}.$$
For $x > 1$, $x + 3 > x - 1 > 0$, so $(x + 3)^2 > (x - 1)^2 > 0$ and therefore
$$\frac{2}{(x + 3)^2} < \frac{2}{(x - 1)^2} < \frac{3}{(x - 1)^2}.$$
Hence $f'(x) < 0$ for all $x > 1$, so $f$ is decreasing.

Note that the two partial fractions have opposite signs: $\dfrac{3}{x - 1}$ decreases but $-\dfrac{2}{x + 3}$ increases. So "a sum of decreasing functions" will not do here; the comparison of the two terms of $f'(x)$ is the heart of the proof. (If both constants had been positive, each term would be decreasing on $x > 1$ and the sum would be too, with no calculus needed.)
:::

::: stretch | Telescoping with three factors
(a) Express $\dfrac{1}{r(r + 1)(r + 2)}$ in partial fractions.
(b) Hence prove that, for every positive integer $n$,
$$\sum_{r=1}^{n} \frac{1}{r(r + 1)(r + 2)} = \frac14 - \frac{1}{2(n + 1)(n + 2)}.$$
(c) Deduce the value of the infinite sum $\displaystyle\sum_{r=1}^{\infty} \frac{1}{r(r + 1)(r + 2)}$.
--- solution
(a) By cover-up: at $r = 0$, $\tfrac{1}{(1)(2)} = \tfrac12$; at $r = -1$, $\tfrac{1}{(-1)(1)} = -1$; at $r = -2$, $\tfrac{1}{(-2)(-1)} = \tfrac12$. So
$$\frac{1}{r(r + 1)(r + 2)} = \frac{1}{2r} - \frac{1}{r + 1} + \frac{1}{2(r + 2)}.$$
Check at $r = 1$: $\tfrac16$ on the left; $\tfrac12 - \tfrac12 + \tfrac16 = \tfrac16$ on the right.

(b) The neat way is to pair the terms: $\dfrac{1}{2r} - \dfrac{1}{r + 1} + \dfrac{1}{2(r + 2)} = \dfrac12\left[\left(\dfrac1r - \dfrac{1}{r + 1}\right) - \left(\dfrac{1}{r + 1} - \dfrac{1}{r + 2}\right)\right]$. Write $u_r = \dfrac{1}{r} - \dfrac{1}{r + 1} = \dfrac{1}{r(r + 1)}$. Then the term is $\tfrac12(u_r - u_{r+1})$, and
$$\sum_{r=1}^{n} \tfrac12(u_r - u_{r+1}) = \tfrac12(u_1 - u_{n+1}),$$
because every intermediate $u$ cancels (the sum telescopes). Since $u_1 = \tfrac12$ and $u_{n+1} = \dfrac{1}{(n + 1)(n + 2)}$,
$$\sum_{r=1}^{n} \frac{1}{r(r + 1)(r + 2)} = \frac14 - \frac{1}{2(n + 1)(n + 2)}. \qquad \blacksquare$$
Check with $n = 2$: $\tfrac16 + \tfrac1{24} = \tfrac{5}{24}$, and $\tfrac14 - \tfrac{1}{24} = \tfrac{5}{24}$.

(c) As $n \to \infty$, $\dfrac{1}{2(n + 1)(n + 2)} \to 0$, so the infinite sum is $\tfrac14$.

The insight to take away: the partial fractions themselves have coefficients $\tfrac12, -1, \tfrac12$ that sum to zero, which is exactly what allows the terms to cancel in a long sum. A sum like $\sum \frac{1}{r}$, with nothing to cancel against, grows without limit.
:::

# Common mistakes
- **Cancelling terms instead of factors.** $\dfrac{x + 3}{x}$ is not $3$; $\dfrac{x^2 + 1}{x + 1}$ is not $x + 1$. Factorise first and cancel only whole factors.
- **Losing a minus sign across a numerator.** $\dfrac{3}{x - 1} - \dfrac{x + 1}{x^2 - 1}$ needs $3(x + 1) - (x + 1)$, with the bracket.
- **Using the product of denominators when they share a factor.** It is not wrong, but it leaves an unsimplified answer and extra algebra.
- **Forgetting to multiply every term**, including whole numbers, when clearing fractions in an equation.
- **Keeping an extraneous solution** that makes a denominator zero.
- **Using partial fraction forms on an improper fraction** without the polynomial part. If $\deg(\text{top}) \ge \deg(\text{bottom})$, you need a quotient term.
- **Missing the $\dfrac{B}{x - a}$ term for a squared factor**, or writing $\dfrac{B}{(x - a)^2}$ twice. A squared factor contributes two fractions.
- **Multiplying numerators by the wrong factors.** In $\dfrac{A}{x + 1} + \dfrac{B}{x - 2} + \dfrac{C}{(x - 2)^2}$ cleared over $(x + 1)(x - 2)^2$, $A$ is multiplied by $(x - 2)^2$, $B$ by $(x + 1)(x - 2)$ and $C$ by $(x + 1)$.
- **Using cover-up for the middle term of a repeated factor.** It gives the coefficient of the squared term only.
- **Substituting the wrong value for $(ax + b)$ factors.** For $(2x - 1)$ use $x = \tfrac12$, not $x = 1$ or $x = 2$.
- **Validity of a series.** For a sum of expansions, the range of validity is the **smaller** of the individual ranges.

# Exam technique
- Write the **form** first, with its constants, before any algebra. It often earns a B1 on its own, and it shows the examiner your plan.
- Write the cleared identity in full on its own line, with $\equiv$. The method marks come from it.
- Substitute the roots of the denominator first; equate coefficients only for what remains. State which you are doing ("Let $x = 2$", "Comparing $x^2$ coefficients").
- Check your answer with $x = 0$ (or any easy value not a root). It costs thirty seconds and saves "hence" marks later.
- In "hence" parts, use your partial fractions. If you could not find them, use the form with letters, or invent sensible values, to earn the follow-through method marks.
- With fractions like $\dfrac{3}{2x - 1}$ in integration, remember the $\tfrac12$; in binomial expansions, rewrite $(x - 1)$ as $-(1 - x)$ and $(x + 2)$ as $2\left(1 + \tfrac x2\right)$.
- When a question says "Use algebra" or "show detailed reasoning", calculator partial fraction features earn nothing on their own. Show the identity.

# Board notes
- **AQA 7357**: B6 (simplify rational expressions, including by factorising and cancelling, and algebraic division by linear expressions only) is AS content. B10: "Decompose rational functions into partial fractions (denominators not more complicated than squared linear terms and with no more than 3 terms, numerators constant or linear)" is A-level only. Partial fractions are then used in integration (AQA G) and in the binomial expansion of rational functions (AQA D).
- **Pearson Edexcel 9MA0**: 2.6 covers rational expressions with linear or quadratic denominators and division by $(ax + b)$ only. 2.10 is partial fractions with the same limits, with examples of denominators $(ax + b)(cx + d)(ex + f)$ and $(ax + b)(cx + d)^2$, and the guidance names their applications in integration, differentiation and series expansions. In 8.6 integration uses partial fractions that are linear in the denominator. Edexcel papers often state the form of an improper fraction for you ("in the form $A + \frac{B}{\ldots} + \frac{C}{\ldots}$").
- **OCR H240**: 1.02k (simplify rational expressions, including factorising, cancelling, and algebraic division by linear expressions) and 1.02y (partial fractions, with the same denominator limits), used with the binomial expansion and integration. OCR may label a part "show detailed reasoning", so the identity and substitutions must be written out.
- **All three boards** exclude irreducible quadratic factors such as $(x^2 + 1)$ from A-level Mathematics; they appear in Further Mathematics (AQA 7367, Edexcel 9FM0, OCR H245).
- **TMUA, MAT and STEP** use partial fractions mostly in sums (the method of differences) and in clever algebra, as in the stretch problem; TMUA Paper 1 can include algebraic fraction manipulation under time pressure.

# Connections
- **Polynomials and the factor theorem** (previous lesson): factorising denominators and algebraic division.
- **The binomial expansion** for negative and fractional powers: expanding partial fractions as series and finding validity.
- **Integration**: $\int \frac{1}{ax + b}\,dx = \frac1a\ln|ax + b| + c$ and integration using partial fractions; separating variables in differential equations such as the logistic model.
- **Differentiation**: derivatives of reciprocal terms and monotonicity arguments.
- **Sequences and series**: telescoping sums and the method of differences (Further Mathematics).
- **Graphs and asymptotes** (next lesson): partial fractions show the behaviour of a rational function near each vertical asymptote, and the polynomial part gives the large-scale shape.

# Summary
- Algebraic fractions follow the rules of numerical fractions; factorise fully, cancel only whole factors, and track excluded values.
- Add and subtract using the lowest common denominator, built from the factors to their highest powers, with every numerator bracketed.
- Clear fractions in an equation by multiplying every term by the LCD, then reject values that make a denominator zero.
- A fraction is improper when the numerator's degree is at least the denominator's; it is then a polynomial plus a proper fraction.
- Distinct linear factors: $\dfrac{A}{x - a} + \dfrac{B}{x - b} + \cdots$, found by substituting roots or the cover-up rule.
- A squared factor $(x - a)^2$ contributes $\dfrac{B}{x - a} + \dfrac{C}{(x - a)^2}$; find $B$ by equating coefficients.
- The number of unknowns equals the degree of the denominator (plus the polynomial part for improper fractions), and the decomposition is unique.
- Partial fractions are used for integration, differentiation, binomial series and telescoping sums.

# Sources
- AQA, A-level Mathematics specification 7357, Section 3.3 B: Algebra and functions, statements B6 (rational expressions) and B10 (partial fractions). https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7357/specification/subject-content/b-algebra-and-functions
- Pearson Edexcel, A level Mathematics specification 9MA0, Issue 4, Topic 2: 2.6 (rational expressions) and 2.10 (partial fractions), with guidance; Topic 8, 8.6 (integration using partial fractions). https://qualifications.pearson.com/content/dam/pdf/A%20Level/Mathematics/2017/specification-and-sample-assesment/a-level-l3-mathematics-specification-issue4.pdf
- OCR, A Level Mathematics A specification H240, section 1.02, references 1.02k and 1.02y.
- TLMaths, A-level Maths, Year 2 Pure section B: algebraic fractions and partial fractions (short videos for the repeated-factor method). https://sites.google.com/view/tlmaths/home/a-level-maths
- ExamSolutions, A-level Maths: partial fractions, worked solutions by question type. https://examsolutions.net/a-level-maths
- STEP Support Programme, Foundation assignments on algebraic manipulation and the method of differences, for problems like the stretch question. https://step.maths.org/
- Physics and Maths Tutor, A-level Maths past papers by board, for "Express in partial fractions ... hence" questions. https://www.physicsandmathstutor.com/past-papers/a-level-maths-papers

# Retrieval
Q: When may you cancel in an algebraic fraction?
A: Only a factor that multiplies the whole numerator and the whole denominator. Factorise first; never cancel terms that are added or subtracted.
Q: How do you build the lowest common denominator of several algebraic fractions?
A: Factorise each denominator fully, then take each different factor to the highest power in which it appears.
Q: What is an extraneous solution?
A: A value found after clearing fractions that makes an original denominator zero, so it must be rejected.
Q: When is an algebraic fraction improper?
A: When the degree of the numerator is greater than or equal to the degree of the denominator.
Q: What is the partial fraction form for $\dfrac{px + q}{(x - a)(x - b)}$ with $a \ne b$?
A: $\dfrac{A}{x - a} + \dfrac{B}{x - b}$, with constants $A$ and $B$.
Q: What is the form for a proper fraction with denominator $(x - b)(x - a)^2$?
A: $\dfrac{A}{x - b} + \dfrac{B}{x - a} + \dfrac{C}{(x - a)^2}$.
Q: How do you find the middle constant $B$ for a squared factor?
A: Equate coefficients (usually of the highest power) or substitute a third value of $x$; no root isolates it.
Q: State the cover-up rule and its conditions.
A: For a non-repeated linear factor $(x - a)$ of a proper fraction's denominator, the constant over $(x - a)$ is the rest of the fraction evaluated at $x = a$.
Q: Why does $(x - b)(x - a)^2$ need three unknowns?
A: The denominator has degree 3, so the cleared identity compares three coefficients; two unknowns cannot in general satisfy three equations.
Q: What is the range of validity of the series for a sum of partial fractions?
A: The intersection of the individual ranges, that is the smaller interval.

# Questions
::: q mcq d1 id=apf-01 sec=1
For which of these is splitting into partial fractions the standard first step?
- [ ] $\int x^2 (x + 1)\,dx$
- [x] $\int \dfrac{4}{(x - 1)(x + 3)}\,dx$
- [ ] Solving $x^2 - 2x - 3 = 0$
- [ ] Expanding $(1 + x)^5$
- [ ] Differentiating $\sqrt{x}$
--- explanation
$\dfrac{4}{(x - 1)(x + 3)} = \dfrac{1}{x - 1} - \dfrac{1}{x + 3}$, and each piece integrates to a logarithm. $x^2(x + 1)$ is a polynomial, which you expand and integrate; the quadratic equation factorises; $(1 + x)^5$ is a binomial expansion with a positive integer power; $\sqrt x = x^{1/2}$ differentiates by the power rule.
:::

::: q mcq d1 id=apf-02 sec=2
Simplify $\dfrac{3x^2 - 12}{x^2 + x - 6}$.
- [x] $\dfrac{3(x + 2)}{x + 3}$
- [ ] $\dfrac{3x - 2}{x - 1}$
- [ ] $\dfrac{3(x - 2)}{x + 3}$
- [ ] $3 - \dfrac{12}{x - 6}$
- [ ] $\dfrac{3x + 2}{x - 3}$
--- explanation
$3x^2 - 12 = 3(x - 2)(x + 2)$ and $x^2 + x - 6 = (x + 3)(x - 2)$; cancel $(x - 2)$. $\dfrac{3(x - 2)}{x + 3}$ cancels the wrong factor. $\dfrac{3x - 2}{x - 1}$ comes from "cancelling" $x$ terms, which is illegal, and $3 - \dfrac{12}{x - 6}$ splits a fraction by its terms, which is also illegal.
:::

::: q mcq d2 id=apf-03 sec=2 kind=detail
Which simplification is valid for all $x$ where both sides are defined?
- [ ] $\dfrac{x + 3}{x} = 3$
- [ ] $\dfrac{x^2 + 1}{x + 1} = x + 1$
- [x] $\dfrac{x^2 - 9}{3 - x} = -(x + 3)$
- [ ] $\dfrac{2x + 4}{2} = x + 4$
- [ ] $\dfrac{x^2 + 4x}{x^2} = 4x$
--- explanation
$x^2 - 9 = (x - 3)(x + 3)$ and $3 - x = -(x - 3)$, so the quotient is $-(x + 3)$ for $x \ne 3$. The others all cancel terms rather than factors: $\dfrac{2x + 4}{2} = x + 2$, not $x + 4$; $\dfrac{x^2 + 4x}{x^2} = \dfrac{x + 4}{x}$; and $x^2 + 1$ does not have $(x + 1)$ as a factor (try $x = 1$: $\tfrac22 = 1 \ne 2$).
:::

::: q numeric d1 id=apf-04 sec=2 answer=0.5 tol=0.001
For $x \ne 0, \pm 3$, the expression $\dfrac{x^2 + 3x}{x^2 - 9} \div \dfrac{2x}{x - 3}$ is a constant. What is it? Give a decimal.
--- explanation
Multiply by the reciprocal: $\dfrac{x(x + 3)}{(x - 3)(x + 3)} \times \dfrac{x - 3}{2x} = \dfrac12$.
:::

::: q mcq d2 id=apf-05 sec=3
Write $\dfrac{1}{x^2 - x} - \dfrac{1}{x^2 - 1}$ as a single fraction in its simplest form.
- [ ] $\dfrac{1}{x^2 - x - 1}$
- [x] $\dfrac{1}{x(x - 1)(x + 1)}$
- [ ] $\dfrac{2x + 1}{x(x - 1)(x + 1)}$
- [ ] $\dfrac{x - 1}{x(x - 1)^2(x + 1)}$
- [ ] $0$
--- explanation
The LCD is $x(x - 1)(x + 1)$ and the numerator is $(x + 1) - x = 1$. $\dfrac{x - 1}{x(x - 1)^2(x + 1)}$ is equal to it but not simplified (it used the product of the denominators). $\dfrac{2x + 1}{\ldots}$ adds instead of subtracting, and subtracting denominators, as in $\dfrac{1}{x^2 - x - 1}$, is never valid.
:::

::: q mcq d1 id=apf-06 sec=3 kind=detail
What is the lowest common denominator of $\dfrac{1}{x^2 - 4}$ and $\dfrac{1}{x^2 + 4x + 4}$?
- [ ] $(x^2 - 4)(x^2 + 4x + 4)$
- [ ] $(x - 2)(x + 2)$
- [x] $(x - 2)(x + 2)^2$
- [ ] $(x + 2)^2$
- [ ] $(x - 2)^2(x + 2)^2$
--- explanation
The factors are $(x - 2)(x + 2)$ and $(x + 2)^2$. Take each factor to its highest power: $(x - 2)^1$ and $(x + 2)^2$. The full product is a common denominator but not the lowest; $(x - 2)^2$ is a higher power than either denominator needs.
:::

::: q numeric d2 id=apf-07 sec=4 answer=5 tol=0
Solve $\dfrac{4}{x + 1} + \dfrac{1}{x - 2} = 1$. Enter the larger solution.
--- explanation
Multiply every term by $(x + 1)(x - 2)$: $4(x - 2) + (x + 1) = (x + 1)(x - 2)$, so $5x - 7 = x^2 - x - 2$, giving $x^2 - 6x + 5 = 0$ and $x = 1$ or $x = 5$. Neither is excluded ($x \ne -1, 2$). Check $x = 5$: $\tfrac46 + \tfrac13 = 1$.
:::

::: q mcq d2 id=apf-08 sec=4 kind=detail
A student solves $\dfrac{x}{x - 3} = \dfrac{3}{x - 3} + 2$ by multiplying by $(x - 3)$ and gets $x = 3$. What is the correct conclusion?
- [ ] $x = 3$ is the solution.
- [ ] $x = 3$ and $x = -3$ are the solutions.
- [x] $x = 3$ is extraneous, so the equation has no solutions.
- [ ] The equation is an identity, true for all $x \ne 3$.
- [ ] $x = 0$ is the solution.
--- explanation
$x = 3$ makes the denominators zero, so it is an excluded value introduced by multiplying by zero. For $x \ne 3$ the equation says $\dfrac{x - 3}{x - 3} = 2$, that is $1 = 2$, which is never true. It is not an identity, and $x = 0$ gives $0 = -1 + 2 = 1$, false.
:::

::: q mcq d1 id=apf-09 sec=5 kind=detail
Which of these fractions is **improper**?
- [ ] $\dfrac{5x + 1}{(x - 1)(x + 2)}$
- [x] $\dfrac{x^2 + 1}{x^2 - 1}$
- [ ] $\dfrac{3}{(x + 1)^2}$
- [ ] $\dfrac{x^2}{(x + 1)(x - 2)(x + 3)}$
- [ ] $\dfrac{7x}{x^2 + 4}$
--- explanation
An algebraic fraction is improper when the numerator's degree is **greater than or equal to** the denominator's. $\dfrac{x^2 + 1}{x^2 - 1}$ has equal degrees (2 and 2), so it is improper, and it equals $1 + \dfrac{2}{x^2 - 1}$. Each of the others has a numerator of lower degree.
:::

::: q numeric d1 id=apf-10 sec=5 answer=1 tol=0
$\dfrac{2x^2 + 7x + 4}{x + 3} \equiv 2x + 1 + \dfrac{R}{x + 3}$. Find $R$.
--- explanation
$(2x + 1)(x + 3) = 2x^2 + 7x + 3$, so the remainder is $2x^2 + 7x + 4 - (2x^2 + 7x + 3) = 1$. Or by the factor/remainder idea: $R$ is the numerator at $x = -3$: $18 - 21 + 4 = 1$.
:::

::: q numeric d1 id=apf-11 sec=6 answer=2 tol=0
$\dfrac{x + 7}{x^2 + 2x - 3} \equiv \dfrac{A}{x - 1} + \dfrac{B}{x + 3}$. Find $A$.
--- explanation
$x^2 + 2x - 3 = (x - 1)(x + 3)$ and $x + 7 \equiv A(x + 3) + B(x - 1)$. With $x = 1$: $8 = 4A$, so $A = 2$. (With $x = -3$: $4 = -4B$, so $B = -1$.)
:::

::: q mcq d2 id=apf-12 sec=6
Express $\dfrac{6}{x(x - 1)(x + 2)}$ in partial fractions.
- [x] $-\dfrac{3}{x} + \dfrac{2}{x - 1} + \dfrac{1}{x + 2}$
- [ ] $\dfrac{3}{x} + \dfrac{2}{x - 1} + \dfrac{1}{x + 2}$
- [ ] $-\dfrac{3}{x} + \dfrac{2}{x - 1} - \dfrac{1}{x + 2}$
- [ ] $\dfrac{6}{x} - \dfrac{3}{x - 1} + \dfrac{2}{x + 2}$
- [ ] $-\dfrac{3}{x} - \dfrac{2}{x - 1} + \dfrac{1}{x + 2}$
--- explanation
Cover-up: at $x = 0$, $\dfrac{6}{(-1)(2)} = -3$; at $x = 1$, $\dfrac{6}{(1)(3)} = 2$; at $x = -2$, $\dfrac{6}{(-2)(-3)} = 1$. The other options have a sign error in one constant. A quick check: for a constant numerator over a cubic, the three constants must sum to zero (the $x^2$ coefficient of the cleared identity), and $-3 + 2 + 1 = 0$.
:::

::: q mcq d2 id=apf-13 sec=6 kind=detail
The cover-up rule gives the correct constant for a factor $(x - a)$ of the denominator when:
- [ ] the factor is repeated, for every power.
- [x] the fraction is proper and $(x - a)$ is a non-repeated linear factor.
- [ ] the numerator is a constant.
- [ ] the fraction is improper, and it gives the polynomial part.
- [ ] $a$ is a positive integer.
--- explanation
Multiplying by $(x - a)$ and setting $x = a$ kills every other fraction only when $(x - a)$ appears once. For a squared factor it gives only the coefficient of $\dfrac{1}{(x - a)^2}$; it never gives a polynomial part. The numerator can be linear or quadratic and $a$ can be any number, including a fraction such as $\tfrac12$ for $(2x - 1)$.
:::

::: q mcq d1 id=apf-14 sec=7
Which is the correct form of the partial fractions of $\dfrac{x^2 + 3}{(x + 1)(x - 2)^2}$?
- [ ] $\dfrac{A}{x + 1} + \dfrac{B}{(x - 2)^2}$
- [x] $\dfrac{A}{x + 1} + \dfrac{B}{x - 2} + \dfrac{C}{(x - 2)^2}$
- [ ] $\dfrac{A}{x + 1} + \dfrac{B}{x - 2} + \dfrac{C}{x - 2}$
- [ ] $\dfrac{Ax + B}{x + 1} + \dfrac{C}{(x - 2)^2}$
- [ ] $P + \dfrac{A}{x + 1} + \dfrac{B}{(x - 2)^2}$
--- explanation
The denominator has degree 3 and a squared factor, so three constants with both $\dfrac{1}{x - 2}$ and $\dfrac{1}{(x - 2)^2}$. Two constants are too few; two terms over $(x - 2)$ are really one; a linear numerator over a linear factor makes that piece improper; and the fraction is proper, so there is no polynomial part $P$.
:::

::: q numeric d2 id=apf-15 sec=7 kind=detail answer=-1 tol=0
$\dfrac{x + 5}{(x + 1)(x - 1)^2} \equiv \dfrac{A}{x + 1} + \dfrac{B}{x - 1} + \dfrac{C}{(x - 1)^2}$. Find $B$, the constant that no substitution of a root gives directly.
--- explanation
$x + 5 \equiv A(x - 1)^2 + B(x + 1)(x - 1) + C(x + 1)$. $x = 1$: $6 = 2C$, $C = 3$. $x = -1$: $4 = 4A$, $A = 1$. Coefficients of $x^2$: $0 = A + B$, so $B = -1$. Check $x = 0$: $5 = A - B + C = 1 + 1 + 3$.
:::

::: q mcq d2 id=apf-16 sec=7 kind=detail
After clearing the denominator of $\dfrac{A}{x + 1} + \dfrac{B}{x - 2} + \dfrac{C}{(x - 2)^2}$, which identity is correct?
- [ ] $p(x) \equiv A(x - 2) + B(x + 1) + C(x + 1)(x - 2)$
- [x] $p(x) \equiv A(x - 2)^2 + B(x + 1)(x - 2) + C(x + 1)$
- [ ] $p(x) \equiv A(x - 2)^2 + B(x + 1)(x - 2)^2 + C(x + 1)$
- [ ] $p(x) \equiv A(x + 1) + B(x - 2) + C(x - 2)^2$
- [ ] $p(x) \equiv A(x - 2)^2 + B(x - 2) + C$
--- explanation
Multiply by the full denominator $(x + 1)(x - 2)^2$: each numerator gets the factors its own denominator lacks. $A$ lacks $(x - 2)^2$, $B$ lacks $(x + 1)(x - 2)$, and $C$ lacks $(x + 1)$. The third option gives $B$ an extra $(x - 2)$; the others mix up which factors are missing.
:::

::: q mcq d2 id=apf-17 sec=8
What is the correct form for the partial fractions of $\dfrac{x^2 + 1}{(x - 1)(x + 2)}$?
- [ ] $\dfrac{A}{x - 1} + \dfrac{B}{x + 2}$
- [x] $1 + \dfrac{A}{x - 1} + \dfrac{B}{x + 2}$
- [ ] $x + \dfrac{A}{x - 1} + \dfrac{B}{x + 2}$
- [ ] $\dfrac{Ax + B}{x - 1} + \dfrac{C}{x + 2}$
- [ ] $\dfrac{A}{x - 1} + \dfrac{B}{(x + 2)^2}$
--- explanation
Equal degrees make it improper, with constant polynomial part equal to the ratio of leading coefficients, $\tfrac11 = 1$. Without the 1 the identity $x^2 + 1 \equiv A(x + 2) + B(x - 1)$ is impossible (no $x^2$ on the right). A linear part $x$ would need a cubic numerator. (Here $A = \tfrac23$, $B = -\tfrac53$.)
:::

::: q numeric d2 id=apf-18 sec=8 answer=-3 tol=0
$\dfrac{2x^2 - x + 3}{x^2 - 1} \equiv P + \dfrac{B}{x - 1} + \dfrac{C}{x + 1}$. Find $C$.
--- explanation
$P = 2$ (leading coefficients), and $2x^2 - x + 3 - 2(x^2 - 1) = -x + 5$. Then $-x + 5 \equiv B(x + 1) + C(x - 1)$: $x = -1$ gives $6 = -2C$, so $C = -3$ ($x = 1$ gives $B = 2$). Cover-up on the original works too: at $x = -1$, $\dfrac{2 + 1 + 3}{-2} = -3$.
:::

::: q mcq d2 id=apf-19 sec=9 kind=detail
A student tries to write $\dfrac{1}{(x + 1)(x - 1)^2} \equiv \dfrac{A}{x + 1} + \dfrac{C}{(x - 1)^2}$. What goes wrong, and why?
- [ ] Nothing: $A = \tfrac14$ and $C = \tfrac12$ work.
- [x] Comparing the three coefficients of $1 \equiv A(x - 1)^2 + C(x + 1)$ gives $A = 0$, $C = 0$ and $A + C = 1$, a contradiction: a degree-3 denominator needs three unknowns.
- [ ] The cover-up rule cannot be used, but equating coefficients works.
- [ ] It works only if the numerator is quadratic.
- [ ] The fraction is improper, so a constant is missing.
--- explanation
With only two unknowns there are three equations to satisfy, and here they are inconsistent. Including $\dfrac{B}{x - 1}$ fixes it, giving $\tfrac{1}{4(x + 1)} - \tfrac{1}{4(x - 1)} + \tfrac{1}{2(x - 1)^2}$. The values $\tfrac14$ and $\tfrac12$ are correct for $A$ and $C$ in the full form, but without $B$ the identity fails (try $x = 0$: $\tfrac14 + \tfrac12 \ne 1$). The fraction is proper.
:::

::: q mcq d3 id=apf-20 sec=9
Why must every correct method (substitution, equating coefficients, cover-up) give the same constants?
- [ ] Because the methods are all the same calculation.
- [ ] Because the constants are always integers.
- [x] Because the partial fraction decomposition is unique: two decompositions of the same form that are identically equal have equal constants.
- [ ] Because the numerator is linear.
- [ ] They need not: different methods can give different correct answers.
--- explanation
If $\dfrac{A}{x - a} + \dfrac{B}{x - b} \equiv \dfrac{A'}{x - a} + \dfrac{B'}{x - b}$, clearing denominators and putting $x = a$ gives $A(a - b) = A'(a - b)$, so $A = A'$ since $a \ne b$; similarly $B = B'$. The methods are genuinely different calculations, and constants are often fractions.
:::

::: q numeric d2 id=apf-21 sec=10 answer=9 tol=0
Given $\dfrac{3}{(1 + x)(1 - 2x)} \equiv \dfrac{1}{1 + x} + \dfrac{2}{1 - 2x}$, find the coefficient of $x^2$ in the series expansion of $\dfrac{3}{(1 + x)(1 - 2x)}$ in ascending powers of $x$.
--- explanation
$\dfrac{1}{1 + x} = 1 - x + x^2 - \cdots$ and $\dfrac{2}{1 - 2x} = 2(1 + 2x + 4x^2 + \cdots)$. The $x^2$ coefficient is $1 + 8 = 9$. (The series begins $3 + 3x + 9x^2$.)
:::

::: q mcq d2 id=apf-22 sec=10 kind=detail
For which values of $x$ is the expansion in the previous question valid?
- [ ] $|x| < 1$
- [x] $|x| < \tfrac12$
- [ ] $|x| < 2$
- [ ] $-1 < x < \tfrac12$
- [ ] all real $x$
--- explanation
$\dfrac{1}{1 + x}$ needs $|x| < 1$ and $\dfrac{2}{1 - 2x}$ needs $|2x| < 1$, that is $|x| < \tfrac12$. The sum is valid where both are, the smaller interval $|x| < \tfrac12$. The interval $-1 < x < \tfrac12$ mixes up the two conditions: each condition is symmetric about 0.
:::

::: q mcq d2 id=apf-23 sec=10
Given $f(x) = \dfrac{2}{x - 1} + \dfrac{3}{x + 2}$, which is $\int f(x)\,dx$?
- [x] $2\ln|x - 1| + 3\ln|x + 2| + c$
- [ ] $6\ln|(x - 1)(x + 2)| + c$
- [ ] $-\dfrac{2}{(x - 1)^2} - \dfrac{3}{(x + 2)^2} + c$
- [ ] $2\ln|x - 1| - 3\ln|x + 2| + c$
- [ ] $\ln|5x + 1| + c$
--- explanation
Each term integrates to a constant times a logarithm: $\int \frac{A}{x - a}\,dx = A\ln|x - a| + c$. The third option is the derivative, not the integral. Multiplying the constants or integrating the combined numerator are not valid steps.
:::

::: q written d2 id=apf-24 sec=8 marks=4
Express $\dfrac{2x^2 + 3x - 11}{(x + 2)(x - 1)}$ in the form $P + \dfrac{A}{x - 1} + \dfrac{B}{x + 2}$, where $P$, $A$ and $B$ are constants to be found.
--- markscheme
- B1 $P = 2$ (from leading coefficients or division).
- M1 Writes a correct identity, e.g. $2x^2 + 3x - 11 \equiv 2(x + 2)(x - 1) + A(x + 2) + B(x - 1)$, or $x - 7 \equiv A(x + 2) + B(x - 1)$.
- M1 Substitutes $x = 1$ or $x = -2$ (or equates coefficients) to find a constant.
- A1 $A = -2$ and $B = 3$.
--- model
The degrees are equal, so $P = \tfrac21 = 2$. Then $2x^2 + 3x - 11 - 2(x^2 + x - 2) = x - 7$, so
$$x - 7 \equiv A(x + 2) + B(x - 1).$$
$x = 1$: $-6 = 3A$, so $A = -2$. $x = -2$: $-9 = -3B$, so $B = 3$.
$$\frac{2x^2 + 3x - 11}{(x + 2)(x - 1)} \equiv 2 - \frac{2}{x - 1} + \frac{3}{x + 2}.$$
--- explanation
Check with $x = 0$: the left side is $\tfrac{-11}{-2} = 5.5$ and the right side is $2 + 2 + 1.5 = 5.5$.
:::

::: q written d2 id=apf-25 sec=4 marks=4
Solve $\dfrac{x}{x - 1} - \dfrac{2}{x + 1} = \dfrac{4}{x^2 - 1}$.
--- markscheme
- M1 Multiplies every term by $(x - 1)(x + 1)$ (or combines over the common denominator).
- A1 $x(x + 1) - 2(x - 1) = 4$, simplifying to $x^2 - x - 2 = 0$.
- M1 Solves the quadratic: $(x - 2)(x + 1) = 0$.
- A1 $x = 2$ only, with $x = -1$ rejected because it makes a denominator zero.
--- model
Excluded: $x \ne \pm1$. Multiply every term by $(x - 1)(x + 1)$:
$$x(x + 1) - 2(x - 1) = 4 \implies x^2 - x + 2 = 4 \implies x^2 - x - 2 = 0 \implies (x - 2)(x + 1) = 0.$$
So $x = 2$ or $x = -1$. But $x = -1$ is excluded, so the only solution is $x = 2$.
--- explanation
Check $x = 2$: $\tfrac21 - \tfrac23 = \tfrac43$ and $\tfrac43$. The final A1 is lost by anyone who keeps $x = -1$.
:::

::: q written d3 id=apf-26 sec=7 marks=6
$f(x) = \dfrac{5x^2 + 6x + 2}{(2x + 1)(x + 1)^2}$.
(a) Express $f(x)$ in partial fractions.
(b) Hence find $f'(x)$.
--- markscheme
- B1 Correct form $\dfrac{A}{2x + 1} + \dfrac{B}{x + 1} + \dfrac{C}{(x + 1)^2}$.
- M1 Correct identity $5x^2 + 6x + 2 \equiv A(x + 1)^2 + B(2x + 1)(x + 1) + C(2x + 1)$ with a valid method for a constant.
- A1 Two of $A = 1$, $B = 2$, $C = -1$.
- A1 All three correct.
- M1 Differentiates at least one term to the form $k(ax + b)^{-2}$ or $k(x + 1)^{-3}$.
- A1 $f'(x) = -\dfrac{2}{(2x + 1)^2} - \dfrac{2}{(x + 1)^2} + \dfrac{2}{(x + 1)^3}$.
--- model
(a) $5x^2 + 6x + 2 \equiv A(x + 1)^2 + B(2x + 1)(x + 1) + C(2x + 1)$.
$x = -1$: $5 - 6 + 2 = -C$, so $C = -1$. $x = -\tfrac12$: $\tfrac54 - 3 + 2 = \tfrac14 A$, so $\tfrac14 = \tfrac14 A$ and $A = 1$. $x^2$: $5 = A + 2B$, so $B = 2$.
$$f(x) = \frac{1}{2x + 1} + \frac{2}{x + 1} - \frac{1}{(x + 1)^2}.$$
(b) $f(x) = (2x + 1)^{-1} + 2(x + 1)^{-1} - (x + 1)^{-2}$, so
$$f'(x) = -2(2x + 1)^{-2} - 2(x + 1)^{-2} + 2(x + 1)^{-3}.$$
--- explanation
Check (a) with $x = 0$: $f(0) = 2$, and $1 + 2 - 1 = 2$. In (b), the chain rule brings out the factor 2 from $(2x + 1)$.
:::

::: q written d3 id=apf-27 sec=9 marks=4
Let $p(x)$ be a polynomial of degree at most 1, and let $a \ne b$. Prove that
$$\frac{p(x)}{(x - a)(x - b)} \equiv \frac{A}{x - a} + \frac{B}{x - b}, \quad\text{where } A = \frac{p(a)}{a - b},\ B = \frac{p(b)}{b - a}.$$
--- markscheme
- M1 Considers $D(x) = p(x) - A(x - b) - B(x - a)$ (or an equivalent identity to be established).
- A1 Shows $D(a) = 0$ and $D(b) = 0$ using the given values of $A$ and $B$.
- M1 Uses that $D$ has degree at most 1 and two distinct roots, so $D \equiv 0$.
- A1 Concludes $p(x) \equiv A(x - b) + B(x - a)$ and divides by $(x - a)(x - b)$ to obtain the result.
--- model
Let $D(x) = p(x) - A(x - b) - B(x - a)$, a polynomial of degree at most 1. Then $D(a) = p(a) - \dfrac{p(a)}{a - b}(a - b) = 0$ and $D(b) = p(b) - \dfrac{p(b)}{b - a}(b - a) = 0$. A non-zero polynomial of degree at most 1 has at most one root, but $D$ has two different roots $a$ and $b$, so $D$ is the zero polynomial. Hence $p(x) \equiv A(x - b) + B(x - a)$, and dividing by $(x - a)(x - b)$ (for $x \ne a, b$) gives the result. $\blacksquare$
--- explanation
This is the proof that the cover-up rule always works for distinct linear factors. The same argument with three factors uses "degree at most 2 with three roots".
:::
