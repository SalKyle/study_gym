---
id: alm.algebra-and-functions.indices-and-surds
title: Indices and surds
version: 1
updated: 2026-12-27
minutes: 120
---
# Objectives
- State and prove the laws of indices for positive integer powers, and explain why the definitions of zero, negative and fractional powers are forced by those laws.
- Evaluate expressions such as $27^{-2/3}$ and $\left(\tfrac{16}{81}\right)^{3/4}$ exactly, without a calculator, in the most efficient order.
- Rewrite expressions such as $\dfrac{3x^2 - 4\sqrt x}{2x\sqrt x}$ in the form $ax^p + bx^q$, ready for differentiation and integration.
- Solve exponential equations by writing both sides as powers of a common base, and solve disguised quadratics in $2^x$, $3^x$ or $\sqrt x$.
- Simplify surds, prove $\sqrt{ab} = \sqrt a\sqrt b$, and avoid the false rule $\sqrt{a + b} = \sqrt a + \sqrt b$.
- Rationalise denominators of the forms $\dfrac{k}{\sqrt a}$ and $\dfrac{k}{a + b\sqrt c}$, and give answers in the exact form a question asks for.
- Solve equations involving surds, checking for the extra solutions that squaring can create, and compare numbers such as $\sqrt 2$ and $\sqrt[3]{3}$ exactly.

# Prerequisites
- GCSE index laws for positive whole-number powers and simple negative and fractional powers.
- Expanding brackets, the difference of two squares $(p + q)(p - q) = p^2 - q^2$, and factorising simple quadratics.
- Prime factorisation of whole numbers (for spotting square factors).
- What rational and irrational numbers are (see the Proof unit: proof by contradiction shows $\sqrt 2$ is irrational).

# Why indices and surds matter
Indices and surds are the grammar of A-level algebra. Almost every later topic assumes you can move between $\sqrt x$, $x^{1/2}$ and $\dfrac{1}{x^{-1/2}}$ without thinking, and that you can leave an answer as $3 + 2\sqrt 5$ rather than as a decimal.

**Where it is used.**

- **Differentiation and integration.** The rule $\dfrac{d}{dx}x^n = nx^{n-1}$ only applies once an expression is written as a sum of powers of $x$. A question such as "differentiate $\dfrac{4 - x^3}{\sqrt x}$" is really an indices question followed by one line of calculus.
- **Exponentials and logarithms.** Logarithms are the inverse of powers, and the laws of logarithms are the laws of indices in disguise. Equations such as $4^x = 8^{x-1}$ are solved by index laws before logarithms are needed.
- **Exact answers.** Trigonometry ($\sin 60^\circ = \tfrac{\sqrt 3}{2}$), the quadratic formula, Pythagoras, coordinate geometry (distances such as $\sqrt{45} = 3\sqrt 5$) and vectors all produce surds. Questions regularly say "give your answer in the form $a + b\sqrt 3$", and the marks go only to that form.
- **Proof.** Irrationality proofs, and questions like "show that $(\sqrt 3 + 1)^2$ is not rational", rely on handling surds precisely.

**How it is examined.** All three boards put this topic in the first-year (AS) pure content, and it appears on every A-level pure paper, usually as a short opening question worth 3 to 6 marks, and then again hidden inside longer questions on calculus, logarithms and geometry. Calculators are allowed on all A-level papers, so questions protect the algebra with instructions such as "show that", "give your answer in exact form", "in the form $a + b\sqrt 5$ where $a$ and $b$ are integers" or OCR's "In this question you must show detailed reasoning". A correct decimal from a calculator earns nothing in those questions. The skill being tested is exact symbolic manipulation, and that is what this lesson builds.

**The plan.** We start from the definition of a power as repeated multiplication, prove the laws, and then show that zero, negative and fractional powers are not new rules to memorise: they are the only definitions consistent with the laws. Then we turn to surds, which are simply irrational roots handled exactly, and finish with equations and exam method.

Pause and predict: without a calculator, which is bigger, $2^{10}$ or $10^3$? And which is bigger, $\sqrt 2$ or $\sqrt[3]{3}$? You will be able to settle the second one exactly by the end of the lesson.

# The laws of indices from first principles
**Definition.** For a real number $a$ and a positive integer $n$,
$$a^n = \underbrace{a \times a \times \cdots \times a}_{n \text{ factors}}.$$
Here $a$ is the **base** and $n$ is the **index** (also called the power or exponent).

From this definition alone, three laws follow by counting factors. Let $m$ and $n$ be positive integers.

**Law 1 (multiplying powers of the same base).** $a^m \times a^n = a^{m + n}$.

*Proof.* $a^m$ is $m$ factors of $a$ and $a^n$ is $n$ factors of $a$. Multiplying them gives $m + n$ factors of $a$ in a row, which is $a^{m+n}$ by definition. $\blacksquare$

**Law 2 (dividing powers of the same base).** For $a \ne 0$ and $m > n$, $a^m \div a^n = a^{m - n}$.

*Proof.* Write the quotient as a fraction with $m$ factors of $a$ on top and $n$ on the bottom. Cancel $n$ factors from each; $m - n$ factors remain on top, which is $a^{m-n}$. $\blacksquare$

**Law 3 (a power of a power).** $(a^m)^n = a^{mn}$.

*Proof.* $(a^m)^n$ is $n$ copies of $a^m$ multiplied together. Each copy is $m$ factors of $a$, so there are $mn$ factors in total. $\blacksquare$

Two further laws concern different bases with the same index. Since multiplication can be done in any order,

**Law 4.** $(ab)^n = a^n b^n$, because $(ab)(ab)\cdots(ab)$ with $n$ brackets can be regrouped as $n$ factors of $a$ times $n$ factors of $b$.

**Law 5.** $\left(\dfrac{a}{b}\right)^n = \dfrac{a^n}{b^n}$ for $b \ne 0$, by the same regrouping.

**A warning about what is not a law.** There is no law for $a^n + b^n$ or for $(a + b)^n$. For example $(2 + 3)^2 = 25$ but $2^2 + 3^2 = 13$. The laws of indices are laws about **multiplication** of powers. Addition does not mix with them.

**Order of operations.** Powers are applied before multiplication and before the unary minus sign: $-3^2 = -(3^2) = -9$, whereas $(-3)^2 = 9$. Similarly $2x^3$ means $2 \times x^3$, not $(2x)^3 = 8x^3$. A surprising number of lost marks come from these two conventions.

**Zero and negative indices are forced.** So far $n$ has been a positive integer, because "$n$ factors" makes no sense for $n = 0$ or $n = -2$. Mathematicians extend the definition to other indices with one principle in mind: **the laws should keep working**. That single principle decides the definitions; there is no choice.

*Zero.* If Law 1 is to hold with $n = 0$, then $a^m \times a^0 = a^{m + 0} = a^m$. Dividing by $a^m$ (allowed if $a \ne 0$) forces
$$a^0 = 1 \quad (a \ne 0).$$
The same conclusion comes from Law 2 with $m = n$: $a^m \div a^m = 1$ but also $a^{m - m} = a^0$.

*Negative integers.* If Law 1 is to hold with $-n$, then $a^n \times a^{-n} = a^0 = 1$, which forces
$$a^{-n} = \frac{1}{a^n} \quad (a \ne 0).$$
A negative index means **reciprocal**, not "negative number". So $2^{-3} = \tfrac18$, which is positive. And $\left(\tfrac23\right)^{-2} = \left(\tfrac32\right)^2 = \tfrac94$: a negative power of a fraction flips the fraction.

With these definitions, Law 2 now holds for all integers $m$ and $n$, including $m < n$: for example $a^2 \div a^5 = \dfrac{1}{a^3} = a^{-3} = a^{2-5}$.

**The excluded case $a = 0$.** $0^{-1}$ would be $\tfrac10$, which is undefined, so negative powers of zero do not exist. The expression $0^0$ is left undefined at A level (some areas of mathematics set it to 1 by convention, but no A-level question will rely on it). Whenever you divide by a power, check the base is not zero.

**A pattern view.** Read the list $2^4 = 16$, $2^3 = 8$, $2^2 = 4$, $2^1 = 2$ from left to right: each step down in the index divides by 2. Continuing the pattern gives $2^0 = 1$, $2^{-1} = \tfrac12$, $2^{-2} = \tfrac14$. The pattern and the laws give the same answers, which is reassuring: the definitions are natural, not arbitrary.

Pause and predict: simplify $\dfrac{x^{-2} \times x^5}{(x^2)^{-1}}$ before reading on. (Answer: the top is $x^3$ and the bottom is $x^{-2}$, so the result is $x^{3 - (-2)} = x^5$.)

# Fractional indices
**Unit fractions.** What should $a^{1/2}$ mean? Apply Law 3 and insist that it keeps working:
$$\left(a^{1/2}\right)^2 = a^{\frac12 \times 2} = a^1 = a.$$
So $a^{1/2}$ must be a number whose square is $a$: a square root of $a$. For $a > 0$ there are two square roots, one positive and one negative, and the convention is that $a^{1/2}$ means the **positive** one, written $\sqrt a$. In the same way, $\left(a^{1/n}\right)^n = a$ forces $a^{1/n}$ to be an $n$th root of $a$:
$$a^{1/n} = \sqrt[n]{a}, \quad \text{the positive } n\text{th root of } a > 0.$$

**General fractions.** For a positive integer $n$ and an integer $m$, Law 3 again gives
$$a^{m/n} = \left(a^{1/n}\right)^m = \left(\sqrt[n]{a}\right)^m \quad \text{and also} \quad a^{m/n} = \left(a^m\right)^{1/n} = \sqrt[n]{a^m}.$$
Both orders give the same value for $a > 0$. In the denominator-first reading, **the denominator is the root and the numerator is the power**.

**Which order to use.** Take the root first whenever you are working without a calculator: it keeps the numbers small. For $27^{2/3}$, the root first gives $\sqrt[3]{27} = 3$, then $3^2 = 9$. The power first gives $27^2 = 729$, then $\sqrt[3]{729} = 9$: correct, but you have to know the cube root of 729.

**The full method for a hard-looking power.** To evaluate $\left(\tfrac{16}{81}\right)^{-3/4}$:

1. Deal with the minus sign by taking the reciprocal: $\left(\tfrac{81}{16}\right)^{3/4}$.
2. Take the root (the denominator, 4): $\sqrt[4]{\tfrac{81}{16}} = \tfrac{3}{2}$, since $3^4 = 81$ and $2^4 = 16$.
3. Apply the power (the numerator, 3): $\left(\tfrac32\right)^3 = \tfrac{27}{8}$.

Each of the three parts of the index does one job: the sign means reciprocal, the denominator means root, the numerator means power. The three jobs can be done in any order, but this order keeps the arithmetic smallest.

**Decimals as fractions.** Convert decimal bases and indices to fractions first. $0.25^{-1.5} = \left(\tfrac14\right)^{-3/2} = 4^{3/2} = (\sqrt 4)^3 = 8$. And $0.008^{1/3} = \left(\tfrac{8}{1000}\right)^{1/3} = \tfrac{2}{10} = 0.2$.

**Why the bases are kept positive.** The neat rules above hold for positive bases. With negative bases, fractional powers can contradict each other. The real cube root of $-8$ is $-2$, so you might write $(-8)^{1/3} = -2$. But $\tfrac13 = \tfrac26$, and $(-8)^{2/6}$ read as $\sqrt[6]{(-8)^2} = \sqrt[6]{64} = 2$. The same index written two ways gives two different answers, so Law 3 breaks. For this reason A-level work with fractional indices assumes a **positive base**, except for obvious odd roots such as $\sqrt[3]{-8} = -2$ written in root notation. Even roots of negative numbers, such as $\sqrt{-4}$, are not real numbers at all (they are complex numbers, which belong to Further Mathematics).

**A related trap: $\sqrt{x^2} = |x|$.** For $x = -3$, $\sqrt{(-3)^2} = \sqrt 9 = 3$, not $-3$. The square root returns the non-negative value, so $\sqrt{x^2} = |x|$ for every real $x$, and $\left(x^2\right)^{1/2} = x$ only when $x \ge 0$. This is another reason to keep bases positive.

::: viz plot x=-0.5:4 y=-0.5:5 | The curve is $y = x^n$ and the line is $y = x$. Drag n slowly from $-2$ up to $3$ and watch three things. Every curve passes through $(1, 1)$, because $1^n = 1$ for every index. When $n = 0$ the curve is the flat line $y = 1$, which is the picture of $a^0 = 1$. For $0 < n < 1$ (roots such as $n = 0.5$) the curve lies above the line for $0 < x < 1$ and below it for $x > 1$; for negative n the curve falls, which is the picture of "negative index means reciprocal".
y = x^n
y2 = x
param n = 0.5 [-2, 3]
:::

**Index notation and root notation are the same thing.** $\sqrt[3]{x^2} = x^{2/3}$, $\dfrac{1}{\sqrt x} = x^{-1/2}$, $x\sqrt x = x^{3/2}$, $\dfrac{1}{x^2\sqrt[3]{x}} = x^{-7/3}$. Fluency here matters more than anything else in the topic, because calculus needs index form and final answers usually look neater in root form. Practise converting both ways until it is automatic.

Pause and predict: evaluate $8^{-2/3}$ and $\left(\tfrac{9}{4}\right)^{3/2}$ in your head, doing the root first. (Answers: $\tfrac14$ and $\tfrac{27}{8}$.)

# Working with index expressions and exponential equations
**Simplifying algebraic expressions.** The method is always the same: convert every root to a fractional power and every reciprocal to a negative power, then use the laws on each letter separately, and deal with numerical coefficients as ordinary numbers.

For example,
$$\frac{(2x^3)^2 \times \sqrt{x}}{8x^{-1/2}} = \frac{4x^6 \times x^{1/2}}{8x^{-1/2}} = \frac{4}{8}\, x^{6 + \frac12 - \left(-\frac12\right)} = \frac12 x^7.$$
Notice $(2x^3)^2 = 4x^6$: Law 4 squares the coefficient 2 as well as the power of $x$. Forgetting to square the 2 is the most common slip.

**Splitting a fraction before simplifying.** An expression such as $\dfrac{3x^2 - 4\sqrt x}{2x\sqrt x}$ has a sum on top. You can divide a sum by a single term, term by term:
$$\frac{3x^2 - 4\sqrt x}{2x\sqrt x} = \frac{3x^2}{2x^{3/2}} - \frac{4x^{1/2}}{2x^{3/2}} = \tfrac32 x^{1/2} - 2x^{-1}.$$
But you **cannot** split a fraction whose sum is on the bottom: $\dfrac{1}{x + x^2}$ is not $\dfrac1x + \dfrac{1}{x^2}$. Check with $x = 1$: the left side is $\tfrac12$ and the right side is $2$.

**Exponential equations with a common base.** An equation such as $4^{x+1} = 8^{2x - 1}$ has the unknown in the index. If both sides can be written as powers of the same base, the indices must be equal, because a function $y = b^t$ with $b > 0$, $b \ne 1$ is strictly increasing or strictly decreasing, so it never takes the same value at two different indices. Here $4 = 2^2$ and $8 = 2^3$:
$$2^{2(x+1)} = 2^{3(2x - 1)} \;\Rightarrow\; 2x + 2 = 6x - 3 \;\Rightarrow\; x = \tfrac54.$$
The step "same base, so equal indices" deserves its justification in a written answer. It fails for base 1 ($1^2 = 1^5$) and is not available for a negative base.

**The most useful bases.** Learn these so you can spot a common base instantly: powers of 2 (2, 4, 8, 16, 32, 64, 128, 256, 512, 1024), powers of 3 (3, 9, 27, 81, 243, 729), powers of 5 (5, 25, 125, 625) and the fractions and decimals built from them, such as $0.125 = 2^{-3}$, $\tfrac{1}{81} = 3^{-4}$, $0.04 = 5^{-2}$, $\sqrt 8 = 2^{3/2}$.

**Disguised quadratics.** An equation such as $3^{2x+1} - 28 \times 3^x + 9 = 0$ looks hopeless until you notice that $3^{2x} = (3^x)^2$. Substituting $y = 3^x$ turns $3^{2x+1} = 3 \times 3^{2x}$ into $3y^2$, and the equation becomes the quadratic $3y^2 - 28y + 9 = 0$. Solve for $y$, then return to $x$, and reject any value of $y$ that is not positive, since $3^x > 0$ for every real $x$. The same idea works with $\sqrt x$: in $x - 5\sqrt x + 6 = 0$ put $y = \sqrt x$, so $y^2 - 5y + 6 = 0$, $y = 2$ or $3$, and $x = 4$ or $9$. The general skill, "solving quadratic equations in a function of the unknown", is named in every board's specification; the quadratics lesson develops it fully.

**When there is no common base.** $2^x = 5$ cannot be solved this way, since 5 is not a rational power of 2. That needs logarithms: $x = \log_2 5$. At this stage, recognise which equations are index equations and which need the next unit.

Pause and predict: solve $9^x = 27$. (Write $3^{2x} = 3^3$, so $x = \tfrac32$.)

# Surds: what they are and how to simplify them
**Definition.** A **surd** is an irrational root of a rational number, left in root form: $\sqrt 2$, $\sqrt[3]{5}$, $3\sqrt 7$. The number $\sqrt 9 = 3$ is not a surd, because it is rational. Surds let us write irrational numbers **exactly**. $\sqrt 2 \approx 1.41421356$, but every decimal you write down is an approximation, and errors grow when approximations are multiplied. In exact form, $\left(\sqrt 2\right)^2 = 2$ exactly; with the decimal $1.414$ you get $1.999396$.

**The multiplication rule.** For $a \ge 0$ and $b \ge 0$,
$$\sqrt{ab} = \sqrt a \times \sqrt b.$$

*Proof.* $\sqrt{ab}$ is defined as the unique non-negative number whose square is $ab$. The number $\sqrt a\sqrt b$ is non-negative (a product of non-negative numbers) and its square is $\left(\sqrt a\sqrt b\right)^2 = \left(\sqrt a\right)^2\left(\sqrt b\right)^2 = ab$, using Law 4. So $\sqrt a\sqrt b$ is that unique number, and $\sqrt{ab} = \sqrt a\sqrt b$. $\blacksquare$

In the same way $\sqrt{\dfrac{a}{b}} = \dfrac{\sqrt a}{\sqrt b}$ for $a \ge 0$, $b > 0$. The condition matters: $\sqrt{(-4)(-9)} = 6$, but $\sqrt{-4}$ and $\sqrt{-9}$ are not real.

**Simplifying a surd.** To simplify $\sqrt n$, find the **largest square factor** of $n$:
$$\sqrt{72} = \sqrt{36 \times 2} = \sqrt{36}\sqrt 2 = 6\sqrt 2.$$
If you choose a smaller square factor first, you have to continue: $\sqrt{72} = \sqrt{4 \times 18} = 2\sqrt{18} = 2\sqrt{9 \times 2} = 6\sqrt 2$. Same answer, more steps. A surd is in **simplest form** when the number under the root has no square factor other than 1.

A reliable way to find the largest square factor of a larger number is prime factorisation: $1176 = 2^3 \times 3 \times 7^2$, so pair up primes: $\sqrt{1176} = \sqrt{2^2 \times 7^2 \times 2 \times 3} = 14\sqrt 6$.

**Adding and subtracting.** Surds behave like algebraic terms: you can only combine **like surds** (the same number under the root), just as $3x + 5x = 8x$ but $3x + 5y$ does not simplify. So $3\sqrt 5 + 4\sqrt 5 = 7\sqrt 5$, while $\sqrt 2 + \sqrt 3$ stays as it is. Simplify each surd first, because unlike-looking surds are often like surds in disguise:
$$\sqrt{50} - \sqrt{18} + \sqrt{8} = 5\sqrt 2 - 3\sqrt 2 + 2\sqrt 2 = 4\sqrt 2.$$

**The rule that does not exist.** $\sqrt{a + b} \ne \sqrt a + \sqrt b$ in general. Test it: $\sqrt{9 + 16} = \sqrt{25} = 5$, but $\sqrt 9 + \sqrt{16} = 7$. In fact for positive $a$ and $b$, $\left(\sqrt a + \sqrt b\right)^2 = a + b + 2\sqrt{ab} > a + b$, so $\sqrt a + \sqrt b$ is always **bigger** than $\sqrt{a + b}$. Square roots, like powers, respect multiplication but not addition.

**Expanding brackets.** Multiply out as with algebra, using $\sqrt a\sqrt a = a$:
$$(3 + 2\sqrt 5)(1 - \sqrt 5) = 3 - 3\sqrt 5 + 2\sqrt 5 - 2 \times 5 = -7 - \sqrt 5.$$
$$(2\sqrt 3 + 1)^2 = 4 \times 3 + 2 \times 2\sqrt 3 + 1 = 13 + 4\sqrt 3.$$
A common error is $(2\sqrt 3)^2 = 2 \times 3 = 6$: the coefficient must be squared too, giving $4 \times 3 = 12$.

**Surds as indices.** Because $\sqrt a = a^{1/2}$, every surd fact is an index fact. $\sqrt{ab} = \sqrt a\sqrt b$ is Law 4 with $n = \tfrac12$, and $\sqrt[3]{\sqrt{x}} = x^{1/6}$ is Law 3. When surds and powers of the same number mix, convert to indices: $\dfrac{4\sqrt 2}{\sqrt[3]{2}} = 2^{2 + \frac12 - \frac13} = 2^{13/6}$.

Pause and predict: simplify $\sqrt{48} + \sqrt{27} - \sqrt{12}$. (It is $4\sqrt 3 + 3\sqrt 3 - 2\sqrt 3 = 5\sqrt 3$.)

# Rationalising the denominator
**What it means.** To **rationalise the denominator** is to rewrite a fraction so that its denominator contains no surds. For example $\dfrac{1}{\sqrt 2} = \dfrac{\sqrt 2}{2}$. The value does not change; only the form does.

**Why we do it.** Before calculators, dividing 1 by $1.41421$ by hand was painful, while halving $1.41421$ was easy. Today the reasons are different but still real: rationalised forms are easier to compare and to add (try $\tfrac{1}{\sqrt 2} + \tfrac{1}{\sqrt 8}$ with and without rationalising), they reveal when two answers are equal, and exam questions ask for answers "in the form $a + b\sqrt c$", which a surd denominator never is.

**Type 1: a single surd, $\dfrac{k}{\sqrt a}$.** Multiply top and bottom by $\sqrt a$, which is multiplying by 1 in the form $\dfrac{\sqrt a}{\sqrt a}$:
$$\frac{6}{\sqrt 3} = \frac{6\sqrt 3}{3} = 2\sqrt 3, \qquad \frac{5}{2\sqrt 7} = \frac{5\sqrt 7}{2 \times 7} = \frac{5\sqrt 7}{14}.$$
Note that for $\dfrac{5}{2\sqrt 7}$ you multiply by $\sqrt 7$ only, not by $2\sqrt 7$; the 2 is already rational.

**Type 2: a sum or difference, $\dfrac{k}{a + b\sqrt c}$.** Multiplying by $\sqrt c$ does not work: $(a + b\sqrt c)\sqrt c = a\sqrt c + bc$ still contains a surd. The key is the **difference of two squares**:
$$(p + q)(p - q) = p^2 - q^2.$$
If $q$ is a surd, $q^2$ is rational, and the cross terms cancel. So multiply top and bottom by the **conjugate**, the same expression with the sign between the terms changed:
$$(a + b\sqrt c)(a - b\sqrt c) = a^2 - b^2c,$$
which is rational.

::: viz steps | Rationalising $\dfrac{5 + \sqrt 3}{2 - \sqrt 3}$ one line at a time. Before each new step, predict what it will be: which conjugate, which terms cancel, and what the denominator becomes.
**Identify the conjugate.** The denominator is $2 - \sqrt 3$, so the conjugate is $2 + \sqrt 3$. Multiply top and bottom by it:
$$\frac{5 + \sqrt 3}{2 - \sqrt 3} \times \frac{2 + \sqrt 3}{2 + \sqrt 3}.$$
--- step
**Denominator: difference of two squares.**
$$(2 - \sqrt 3)(2 + \sqrt 3) = 2^2 - \left(\sqrt 3\right)^2 = 4 - 3 = 1.$$
The cross terms $+2\sqrt 3$ and $-2\sqrt 3$ cancel, which is the whole point.
--- step
**Numerator: expand all four terms.**
$$(5 + \sqrt 3)(2 + \sqrt 3) = 10 + 5\sqrt 3 + 2\sqrt 3 + 3 = 13 + 7\sqrt 3.$$
--- step
**Divide and simplify.** The denominator is 1, so
$$\frac{5 + \sqrt 3}{2 - \sqrt 3} = 13 + 7\sqrt 3.$$
Check by decimals: the left side is $6.732\ldots \div 0.2679\ldots \approx 25.12$, and $13 + 7 \times 1.732 \approx 25.12$. A quick numerical check like this catches almost every sign error.
:::

**Two surds in the denominator.** The same idea works for $\dfrac{1}{\sqrt 5 - \sqrt 2}$: multiply by $\sqrt 5 + \sqrt 2$, and the denominator becomes $5 - 2 = 3$, giving $\dfrac{\sqrt 5 + \sqrt 2}{3}$.

**Seeing it a second way: why the conjugate is the right multiplier.** Think of numbers of the form $a + b\sqrt 3$ as a little number system. Adding, subtracting and multiplying two such numbers always gives another one, because $\sqrt 3 \times \sqrt 3 = 3$ is rational. The conjugate is the "partner" whose product with the original lands back among the rationals, exactly as the complex conjugate does for $a + bi$ in Further Mathematics. So dividing by $2 - \sqrt 3$ is the same as multiplying by its reciprocal, and the conjugate shows that the reciprocal is itself in the system: $\dfrac{1}{2 - \sqrt 3} = 2 + \sqrt 3$. Check: $(2 - \sqrt 3)(2 + \sqrt 3) = 1$.

**Seeing it a third way: numerically.** $2 - \sqrt 3 \approx 0.26795$ and $2 + \sqrt 3 \approx 3.73205$. Their product is $1.00000$, to the accuracy shown. Rationalising is not a trick for its own sake; it rewrites division by a small awkward decimal as multiplication by a tidy one.

**Beyond square roots (extension).** For cube roots, the difference of two squares is replaced by the identity $p^3 - q^3 = (p - q)(p^2 + pq + q^2)$. To rationalise $\dfrac{1}{\sqrt[3]{2} - 1}$, multiply by $\sqrt[3]{4} + \sqrt[3]{2} + 1$: the denominator becomes $\left(\sqrt[3]{2}\right)^3 - 1^3 = 1$, so $\dfrac{1}{\sqrt[3]{2} - 1} = \sqrt[3]{4} + \sqrt[3]{2} + 1$. This is not on the A-level specification, but it shows that the conjugate trick is one example of a general idea: find a multiplier that turns the denominator into a known identity with rational value.

Pause and predict: what do you multiply by to rationalise $\dfrac{3}{4 + 2\sqrt 5}$, and what is the new denominator? (Multiply by $4 - 2\sqrt 5$; the denominator becomes $16 - 20 = -4$.)

# Equations and exact answers with surds
**Solving linear equations with surd coefficients.** Treat the surd as a number and isolate the unknown; rationalise at the end. To solve $x\sqrt 3 + 2 = 4x - \sqrt 3$:
$$2 + \sqrt 3 = 4x - x\sqrt 3 = x(4 - \sqrt 3) \;\Rightarrow\; x = \frac{2 + \sqrt 3}{4 - \sqrt 3} = \frac{(2 + \sqrt 3)(4 + \sqrt 3)}{16 - 3} = \frac{11 + 6\sqrt 3}{13}.$$

**Comparing coefficients.** If $a + b\sqrt c = p + q\sqrt c$, where $a, b, p, q$ are rational and $\sqrt c$ is irrational, then $a = p$ and $b = q$. *Proof.* Rearranging, $(b - q)\sqrt c = p - a$. If $b \ne q$, then $\sqrt c = \dfrac{p - a}{b - q}$ would be rational, a contradiction. So $b = q$, and then $a = p$. $\blacksquare$ This fact lets you find unknown rational numbers by matching the rational parts and the surd parts separately.

**Square roots of surd expressions.** Can $\sqrt{28 - 10\sqrt 3}$ be written more simply? Try $(p + q\sqrt 3)^2 = p^2 + 3q^2 + 2pq\sqrt 3$ and compare with $28 - 10\sqrt 3$: we need $p^2 + 3q^2 = 28$ and $pq = -5$. Trying integer factor pairs of $-5$ gives $p = 5$, $q = -1$: $25 + 3 = 28$. So $(5 - \sqrt 3)^2 = 28 - 10\sqrt 3$, and since $5 - \sqrt 3 > 0$, $\sqrt{28 - 10\sqrt 3} = 5 - \sqrt 3$. (The other square, $(-5 + \sqrt 3)^2$, is the same number, but $-5 + \sqrt 3$ is negative, and the square root symbol means the non-negative root.)

**Equations with the unknown under a root.** To solve $\sqrt{x + 7} = x + 1$, square both sides:
$$x + 7 = x^2 + 2x + 1 \;\Rightarrow\; x^2 + x - 6 = 0 \;\Rightarrow\; (x + 3)(x - 2) = 0,$$
so $x = 2$ or $x = -3$. Now **check both in the original equation**. For $x = 2$: $\sqrt 9 = 3$ and $2 + 1 = 3$. True. For $x = -3$: $\sqrt 4 = 2$ but $-3 + 1 = -2$. False. So the only solution is $x = 2$.

Why did squaring produce a false solution? Squaring is not reversible: $u = v$ implies $u^2 = v^2$, but $u^2 = v^2$ only implies $u = v$ **or** $u = -v$. The squared equation $x + 7 = (x + 1)^2$ is the combination of $\sqrt{x + 7} = x + 1$ and $-\sqrt{x + 7} = x + 1$. The value $x = -3$ solves the second of these: $-\sqrt 4 = -2$. Such a value is called an **extraneous** (or spurious) solution. Whenever you square both sides, the logic is "$\Rightarrow$" and not "$\Leftrightarrow$", so every candidate must be checked.

::: viz plot x=-8:5 y=-5:6 | The upper curve is $y = \sqrt{x + 7}$, the lower curve is $y = -\sqrt{x + 7}$ and the straight line is $y = x + c$. Start with $c = 1$: the line meets the upper curve once, at $x = 2$, the genuine solution of $\sqrt{x + 7} = x + 1$. It also meets the lower curve at $x = -3$: that is the extraneous root, a solution of the squared equation that belongs to the wrong branch. Now slide c and notice that squaring always picks up crossings with both branches, so every candidate must be checked against the original equation.
y = sqrt(x + 7)
y2 = -sqrt(x + 7)
y3 = x + c
param c = 1 [-4, 5]
:::

**Exact answers from geometry.** A right-angled triangle with legs $\sqrt 2 + 1$ and $\sqrt 2 - 1$ has hypotenuse squared $(\sqrt 2 + 1)^2 + (\sqrt 2 - 1)^2 = (3 + 2\sqrt 2) + (3 - 2\sqrt 2) = 6$, so the hypotenuse is $\sqrt 6$, and its area is $\tfrac12(\sqrt 2 + 1)(\sqrt 2 - 1) = \tfrac12$. Questions like this reward exact manipulation; a calculator approach gives decimals that do not match the requested form.

Pause and predict: in $\sqrt{2x + 3} = x$, which candidate from the squared equation will be rejected? (Squaring gives $x^2 - 2x - 3 = 0$, so $x = 3$ or $x = -1$; $x = -1$ fails because the right side would be negative.)

# Comparing and ordering numbers exactly
Questions sometimes ask you to decide, without a calculator, which of two expressions is larger, or to show that one exceeds another. Indices and surds give clean methods.

**Method 1: raise both to a common power.** For positive numbers, $u < v$ if and only if $u^k < v^k$ for any positive $k$ (the function $t \mapsto t^k$ is increasing for $t > 0$). To compare $\sqrt 2 = 2^{1/2}$ and $\sqrt[3]{3} = 3^{1/3}$, raise both to the power 6, the lowest common multiple of the root orders:
$$\left(2^{1/2}\right)^6 = 2^3 = 8, \qquad \left(3^{1/3}\right)^6 = 3^2 = 9.$$
Since $8 < 9$, $\sqrt 2 < \sqrt[3]{3}$.

**Method 2: write both with a common base or a common index.** $2^{30}$ and $3^{20}$ can be compared by writing them as $(2^3)^{10} = 8^{10}$ and $(3^2)^{10} = 9^{10}$, so $3^{20}$ is larger. Similarly $4^{15} = 2^{30}$ and $8^{10} = 2^{30}$ are equal.

**Method 3: square sums of surds.** To compare $\sqrt 3 + \sqrt 5$ with $\sqrt 2 + \sqrt 6$, square both (both are positive):
$$\left(\sqrt 3 + \sqrt 5\right)^2 = 8 + 2\sqrt{15}, \qquad \left(\sqrt 2 + \sqrt 6\right)^2 = 8 + 2\sqrt{12}.$$
Since $15 > 12$, $\sqrt 3 + \sqrt 5$ is larger. Notice how the method reduces a question about sums to a question about products, where surds behave well.

**A picture of the "common power" idea.** The numbers $2^{1/2}$, $3^{1/3}$, $4^{1/4}$, $5^{1/5}$ are values of the function $f(x) = x^{1/x}$ at whole numbers. Its graph rises to a peak and then falls slowly towards 1. The peak is at $x = e \approx 2.718$, where the value is $e^{1/e} \approx 1.4447$ (finding the peak needs differentiation, which comes later in the course). Because 3 is the whole number closest to the peak on the right side, $3^{1/3} \approx 1.4422$ is the largest of these, and $2^{1/2} = 4^{1/4}$ exactly, since $4^{1/4} = (2^2)^{1/4} = 2^{1/2}$.

::: viz plot x=0.5:8 y=0.6:1.6 | The curve is $y = x^{1/x}$, so it passes through $(2, \sqrt 2)$, $(3, \sqrt[3]{3})$, $(4, \sqrt[4]{4})$ and so on. The horizontal line is $y = h$. Slide h to about 1.414 and notice that the line cuts the curve at $x = 2$ and $x = 4$: that is the exact equality $\sqrt 2 = \sqrt[4]{4}$. Then raise h until the line just touches the top of the curve, at about 1.4447, near $x = e$. At $x = 3$ the curve is already higher than at 2 or 4, which is why $\sqrt[3]{3}$ beats $\sqrt 2$.
y = x^(1/x)
y2 = h
param h = 1.414 [1, 1.5]
:::

**Bounding a surd between integers.** To show $3 < \sqrt{11} < 4$, square: $9 < 11 < 16$. To locate $2\sqrt 7$, write it as $\sqrt{28}$: since $25 < 28 < 36$, $5 < 2\sqrt 7 < 6$. Moving coefficients inside the root ($k\sqrt a = \sqrt{k^2a}$ for $k > 0$) is often the fastest way to compare or estimate.

Pause and predict: which is larger, $3\sqrt 5$ or $5\sqrt 2$? (Write them as $\sqrt{45}$ and $\sqrt{50}$: $5\sqrt 2$ is larger.)

# How indices and surds are examined
Most questions on this topic fall into a handful of types. Learn the method for each.

- **Type 1: evaluate a numerical power exactly.** "Find the value of $\left(\tfrac{8}{27}\right)^{-2/3}$." Method: reciprocal for the sign, root from the denominator, power from the numerator, in that order. Show each stage; the answer alone may not earn the method mark if the question says "show your working".
- **Type 2: write in the form $ax^n$ or $ax^p + bx^q$.** Often part (a) of a calculus question. Method: convert roots and reciprocals to powers, split fractions with a single-term denominator, simplify each term, and state $a$, $p$, $b$, $q$ clearly. Keep fractional powers as fractions, not decimals.
- **Type 3: solve an exponential equation by a common base.** "Solve $8^{x} = 4^{x + 3}$." Method: write each side as a power of the same prime, equate indices (saying why), solve the linear equation. For three-term equations with $b^{2x}$, substitute $y = b^x$ and solve the quadratic, rejecting non-positive $y$.
- **Type 4: simplify surds.** "Show that $\sqrt{75} + \sqrt{12} = k\sqrt 3$." Method: largest square factor in each, then collect like surds.
- **Type 5: rationalise.** "Express $\dfrac{4 + \sqrt 2}{3 - \sqrt 2}$ in the form $a + b\sqrt 2$, where $a$ and $b$ are rational." Method: multiply by the conjugate, expand the denominator by difference of two squares, expand the numerator carefully, divide and state $a$ and $b$. Check with decimals.
- **Type 6: surd equations and "show that" geometry.** A length, area or solution in exact form. Method: keep everything exact, square with care (square the coefficients), and check candidates after squaring.
- **Type 7: compare or order numbers.** Method: raise to a common power, or square sums of surds, stating that the numbers are positive.

**Setting out.** In "show that" questions every line must follow from the one before, and the final line must match the target exactly (for instance $\tfrac{13}{2} + \tfrac{7}{2}\sqrt 3$ and $\tfrac{13 + 7\sqrt 3}{2}$ are both fine, but give it in the form asked). In OCR's "detailed reasoning" questions, the examiner needs to see the algebra, not a calculator value. In all boards, a decimal check is good practice but is not a substitute for the exact working.

**Links to neighbouring topics.** The next lessons build directly on this one. **Quadratics** use surds in every exact root, $x = \dfrac{-b \pm \sqrt{b^2 - 4ac}}{2a}$, and the quadratic-in-disguise idea from this lesson. **Differentiation and integration** need Type 2 rewriting every time a root or reciprocal appears. **Exponentials and logarithms** take over when the common-base method fails, and the laws of logarithms ($\log ab = \log a + \log b$, $\log a^n = n\log a$) are Laws 1 and 3 read backwards. **Proof** uses surds in irrationality arguments, and the comparing-coefficients fact above is itself a proof by contradiction.

Pause and predict: for $\dfrac{x^3 - 2}{\sqrt x}$, what are the two powers of $x$ after rewriting? ($x^{5/2}$ and $x^{-1/2}$, with coefficients 1 and $-2$.)

# Worked examples
::: example d1 | Evaluating fractional and negative powers
Without a calculator, find the exact value of (a) $27^{-2/3}$, (b) $\left(\tfrac{16}{81}\right)^{3/4}$, (c) $0.008^{-1/3}$.
--- solution
(a) Negative index: take the reciprocal. Then root first, power second.
$$27^{-2/3} = \frac{1}{27^{2/3}} = \frac{1}{\left(\sqrt[3]{27}\right)^2} = \frac{1}{3^2} = \frac19.$$

(b) The fourth roots of 16 and 81 are 2 and 3.
$$\left(\frac{16}{81}\right)^{3/4} = \left(\sqrt[4]{\frac{16}{81}}\right)^3 = \left(\frac23\right)^3 = \frac{8}{27}.$$

(c) Convert the decimal to a fraction: $0.008 = \dfrac{8}{1000} = \dfrac{1}{125}$. Then
$$0.008^{-1/3} = \left(\frac{1}{125}\right)^{-1/3} = 125^{1/3} = 5.$$

**Check.** On a calculator, $27^{-2/3} = 0.1111\ldots$, $(16/81)^{0.75} = 0.2963\ldots = 8/27$ and $0.008^{-1/3} = 5$. Use the calculator to check, never as the method in a "show" question.
:::

::: example d2 | Preparing an expression for calculus
Write $\dfrac{3x^2 - 4\sqrt x}{2x\sqrt x}$ in the form $ax^p + bx^q$, where $a$, $b$, $p$ and $q$ are constants to be found.
--- solution
The denominator is a single term, $2x\sqrt x = 2x^{3/2}$, so divide each term of the numerator by it.

$$\frac{3x^2}{2x^{3/2}} = \frac32 x^{2 - \frac32} = \frac32 x^{1/2}.$$

$$\frac{4\sqrt x}{2x^{3/2}} = \frac{4x^{1/2}}{2x^{3/2}} = 2x^{\frac12 - \frac32} = 2x^{-1}.$$

So
$$\frac{3x^2 - 4\sqrt x}{2x\sqrt x} = \frac32 x^{1/2} - 2x^{-1},$$
with $a = \tfrac32$, $p = \tfrac12$, $b = -2$, $q = -1$.

**Check** at $x = 4$: the original is $\dfrac{48 - 8}{2 \times 4 \times 2} = \dfrac{40}{16} = 2.5$, and $\tfrac32 \times 2 - 2 \times \tfrac14 = 3 - 0.5 = 2.5$. Substituting a convenient value is the fastest way to catch an index slip.
:::

::: example d2 | Rationalising with a conjugate
Express $\dfrac{4 + \sqrt 2}{3 - \sqrt 2}$ in the form $a + b\sqrt 2$, where $a$ and $b$ are rational numbers.
--- solution
Multiply numerator and denominator by the conjugate $3 + \sqrt 2$.

Denominator: $(3 - \sqrt 2)(3 + \sqrt 2) = 9 - 2 = 7$.

Numerator: $(4 + \sqrt 2)(3 + \sqrt 2) = 12 + 4\sqrt 2 + 3\sqrt 2 + 2 = 14 + 7\sqrt 2$.

So
$$\frac{4 + \sqrt 2}{3 - \sqrt 2} = \frac{14 + 7\sqrt 2}{7} = 2 + \sqrt 2,$$
giving $a = 2$ and $b = 1$.

**Check.** $\dfrac{5.4142}{1.5858} \approx 3.4142$ and $2 + \sqrt 2 \approx 3.4142$.
:::

::: example d2 | An exponential equation by a common base
Solve $4^{x+1} = 8^{2x - 1}$.
--- solution
Write both sides as powers of 2: $4 = 2^2$ and $8 = 2^3$.
$$\left(2^2\right)^{x+1} = \left(2^3\right)^{2x - 1} \;\Rightarrow\; 2^{2x + 2} = 2^{6x - 3}.$$
Since $y = 2^t$ is strictly increasing, equal powers of 2 have equal indices:
$$2x + 2 = 6x - 3 \;\Rightarrow\; 5 = 4x \;\Rightarrow\; x = \frac54.$$

**Check.** $4^{9/4} = 2^{9/2}$ and $8^{3/2} = 2^{9/2}$. Both sides equal $2^{4.5} \approx 22.63$.
:::

::: example d3 | A quadratic in disguise
Solve $3^{2x + 1} - 28 \times 3^x + 9 = 0$.
--- solution
Since $3^{2x + 1} = 3 \times 3^{2x} = 3\left(3^x\right)^2$, let $y = 3^x$. The equation becomes
$$3y^2 - 28y + 9 = 0.$$
Factorise: we need two numbers with product $3 \times 9 = 27$ and sum $-28$, namely $-27$ and $-1$.
$$3y^2 - 27y - y + 9 = 3y(y - 9) - (y - 9) = (3y - 1)(y - 9) = 0.$$
So $y = \tfrac13$ or $y = 9$. Both are positive, so both give solutions.

- $3^x = \tfrac13 = 3^{-1}$, so $x = -1$.
- $3^x = 9 = 3^2$, so $x = 2$.

The solutions are $x = -1$ and $x = 2$.

**Check.** $x = 2$: $3^5 - 28 \times 9 + 9 = 243 - 252 + 9 = 0$. $x = -1$: $3^{-1} - \tfrac{28}{3} + 9 = \tfrac{1 - 28 + 27}{3} = 0$.

**Note.** Had the quadratic given a negative value of $y$, that value would be rejected, because $3^x > 0$ for all real $x$. Say so in your answer when it happens.
:::

::: example d3 | The square root of a surd expression
(a) Find integers $p$ and $q$ such that $(p + q\sqrt 3)^2 = 28 - 10\sqrt 3$.
(b) Hence write $\sqrt{28 - 10\sqrt 3}$ in the form $m + n\sqrt 3$, where $m$ and $n$ are integers, justifying your choice of sign.
--- solution
(a) Expanding, $(p + q\sqrt 3)^2 = p^2 + 2pq\sqrt 3 + 3q^2 = (p^2 + 3q^2) + 2pq\sqrt 3$.

Comparing rational and irrational parts (valid because $\sqrt 3$ is irrational):
$$p^2 + 3q^2 = 28, \qquad 2pq = -10 \;\Rightarrow\; pq = -5.$$
The integer pairs with $pq = -5$ are $(1, -5)$, $(-1, 5)$, $(5, -1)$ and $(-5, 1)$. Test $p^2 + 3q^2$: for $(1, -5)$ it is $1 + 75 = 76$; for $(5, -1)$ it is $25 + 3 = 28$. So $p = 5$, $q = -1$ (or $p = -5$, $q = 1$).

(b) Both $5 - \sqrt 3$ and $-5 + \sqrt 3$ square to $28 - 10\sqrt 3$. The square root symbol denotes the non-negative root, and $5 - \sqrt 3 > 0$ since $\sqrt 3 < 2$. So
$$\sqrt{28 - 10\sqrt 3} = 5 - \sqrt 3.$$

**Check.** $\sqrt{28 - 17.3205} = \sqrt{10.6795} \approx 3.2679$ and $5 - 1.7321 = 3.2679$.
:::

::: stretch | A surprising integer
Let $t = \sqrt[3]{2 + \sqrt 5} + \sqrt[3]{2 - \sqrt 5}$.

(a) Using $(u + v)^3 = u^3 + v^3 + 3uv(u + v)$, show that $t^3 + 3t - 4 = 0$.
(b) Hence prove that $t = 1$.
--- solution
(a) Let $u = \sqrt[3]{2 + \sqrt 5}$ and $v = \sqrt[3]{2 - \sqrt 5}$, so $t = u + v$. Note $2 - \sqrt 5 < 0$, and $v$ is its real cube root, which is negative; this is a legitimate odd root of a negative number.

Then $u^3 + v^3 = (2 + \sqrt 5) + (2 - \sqrt 5) = 4$, and
$$uv = \sqrt[3]{(2 + \sqrt 5)(2 - \sqrt 5)} = \sqrt[3]{4 - 5} = \sqrt[3]{-1} = -1,$$
using $\sqrt[3]{a}\sqrt[3]{b} = \sqrt[3]{ab}$, which holds for all real $a$ and $b$ when the roots are real cube roots.

So $t^3 = u^3 + v^3 + 3uv(u + v) = 4 + 3(-1)t = 4 - 3t$, that is, $t^3 + 3t - 4 = 0$. $\blacksquare$

(b) $t = 1$ is a root, since $1 + 3 - 4 = 0$. By the factor theorem,
$$t^3 + 3t - 4 = (t - 1)(t^2 + t + 4).$$
The quadratic $t^2 + t + 4$ has discriminant $1 - 16 = -15 < 0$, so it has no real roots. Since $t$ is a real number (a sum of two real cube roots), it must satisfy $t - 1 = 0$. Hence $t = 1$. $\blacksquare$

**Comment.** Numerically $\sqrt[3]{4.2361} \approx 1.6180$ and $\sqrt[3]{-0.2361} \approx -0.6180$, which sum to 1. (The first is the golden ratio $\tfrac{1 + \sqrt 5}{2}$, and you can verify $\left(\tfrac{1 + \sqrt 5}{2}\right)^3 = 2 + \sqrt 5$ by expansion.) This kind of "find a polynomial the number satisfies" argument is typical of STEP and MAT questions, and it uses indices, surds and the discriminant together.
:::

# Common mistakes
- Treating a negative index as a negative number: $2^{-3} = \tfrac18$, not $-8$ or $-\tfrac18$.
- Writing $-3^2 = 9$. Powers come before the minus sign, so $-3^2 = -9$.
- Forgetting to apply a power to the coefficient: $(2x^3)^2 = 4x^6$, not $2x^6$; $(2\sqrt 3)^2 = 12$, not 6.
- Adding indices when the bases differ, such as $2^3 \times 3^2 = 6^5$. The laws need the same base (or the same index, for Law 4).
- Believing $\sqrt{a + b} = \sqrt a + \sqrt b$ or $(a + b)^2 = a^2 + b^2$.
- Splitting a fraction over a sum in the denominator: $\dfrac{1}{x + x^2} \ne \dfrac1x + \dfrac{1}{x^2}$.
- Multiplying by $\sqrt c$ instead of by the conjugate when the denominator is $a + b\sqrt c$.
- Not simplifying surds fully: $\sqrt{72} = 2\sqrt{18}$ is correct but not in simplest form.
- Squaring both sides of a surd equation and not checking for extraneous solutions.
- Using $(-8)^{2/6}$-style manipulations with negative bases, or writing $\sqrt{x^2} = x$ for negative $x$.
- Giving a decimal answer when the question asks for an exact form or "detailed reasoning".

# Exam technique
- Convert everything to index form before simplifying, then back to root form only if the question asks.
- For numerical powers: sign (reciprocal), denominator (root), numerator (power), in that order.
- Check every rewritten expression by substituting a convenient value such as $x = 4$ or $x = 9$.
- In exponential equations, write each side as a power of the same prime and state why equal powers give equal indices.
- In three-term exponential equations, look for $b^{2x} = (b^x)^2$ and substitute; reject non-positive values of $b^x$ with a reason.
- Always state the conjugate you are using, and expand the denominator by the difference of two squares first: if it is not rational, you chose the wrong multiplier.
- Finish rationalising questions by stating the requested constants, such as "$a = 2$, $b = 1$".
- After squaring, check every candidate in the original equation and write a sentence rejecting any that fail.
- Do a quick decimal check of exact answers; it costs ten seconds and catches sign errors.

# Board notes
- **AQA 7357**: Section B (Algebra and functions). B1: understand and use the laws of indices for all rational exponents. B2: use and manipulate surds, including rationalising the denominator. AS content, examined on Papers 1 and 2 (pure) and assumed throughout; AQA often embeds it in "show that" parts and in calculus questions.
- **Pearson Edexcel 9MA0**: Topic 2 (Algebra and functions). 2.1: laws of indices for all rational exponents. 2.2: use and manipulate surds, including rationalising the denominator. Examined on Papers 1 and 2. Edexcel questions frequently say "Solutions relying entirely on calculator technology are not acceptable", which means every step of the exact working must be shown.
- **OCR H240**: Section 1.02 (Algebra and functions). 1.02a: laws of indices for all rational exponents. 1.02b: use and manipulate surds, including rationalising the denominator, and understand that surd and index notation are equivalent. OCR uses the instruction "In this question you must show detailed reasoning", which forbids relying on a calculator.
- All three boards treat this as AS content assumed at A level. None requires rationalising cube-root denominators; that is extension. Exponential equations needing logarithms belong to the exponentials and logarithms topic on every board.
- **TMUA and MAT** test indices and surds without a calculator inside harder problems, especially comparing numbers such as $2^{1/2}$ and $3^{1/3}$ and simplifying nested surds.

# Connections
- **Quadratics and the discriminant**: exact roots from the quadratic formula are surds, and "quadratic in a function of the unknown" generalises the disguised equations here.
- **Differentiation and integration**: every power rule question starts by writing the function as a sum of terms $ax^n$.
- **Exponentials and logarithms**: logarithms solve $b^x = c$ when no common base exists, and the log laws are the index laws inverted.
- **Proof by contradiction**: irrationality of $\sqrt 2$ and the comparing-coefficients argument.
- **Binomial expansion**: $(1 + x)^n$ for rational $n$ needs fractional and negative indices.
- **Further Mathematics**: the conjugate idea reappears as the complex conjugate, and fields such as $\{a + b\sqrt 3\}$ appear in university algebra.

# Summary
- $a^n$ is $n$ factors of $a$; the laws $a^ma^n = a^{m+n}$, $a^m \div a^n = a^{m-n}$, $(a^m)^n = a^{mn}$, $(ab)^n = a^nb^n$ follow by counting factors.
- Keeping the laws true forces $a^0 = 1$, $a^{-n} = \dfrac{1}{a^n}$ and $a^{m/n} = \left(\sqrt[n]{a}\right)^m$ (for $a > 0$): sign means reciprocal, denominator means root, numerator means power.
- Rewrite roots and reciprocals as powers before simplifying or differentiating; divide a sum by a single term term by term.
- Equal powers of the same base $b > 0$, $b \ne 1$, have equal indices; substitute $y = b^x$ for disguised quadratics.
- $\sqrt{ab} = \sqrt a\sqrt b$ (for $a, b \ge 0$), but $\sqrt{a + b} \ne \sqrt a + \sqrt b$. Simplify using the largest square factor and collect like surds.
- Rationalise $\dfrac{k}{\sqrt a}$ by multiplying by $\sqrt a$, and $\dfrac{k}{a + b\sqrt c}$ by the conjugate $a - b\sqrt c$, using $(p + q)(p - q) = p^2 - q^2$.
- Squaring both sides can introduce extraneous solutions; check every candidate.
- Compare positive numbers by raising to a common power, or by squaring sums of surds.

# Sources
- AQA, A-level Mathematics specification 7357, Section 3.3 B: Algebra and functions, B1 (laws of indices) and B2 (surds). https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7357/specification/subject-content/b-algebra-and-functions
- Pearson Edexcel, A-level Mathematics specification 9MA0, Topic 2: Algebra and functions, 2.1 and 2.2.
- OCR, A-level Mathematics A specification H240, Section 1.02 Algebra and functions, 1.02a and 1.02b; OCR Pure Mathematics Algebra delivery guide.
- TLMaths, A-level Maths, Year 1 Pure section B (Algebra and functions): indices and surds videos.
- Maths Genie, A Level Maths (Edexcel 9MA0) videos: indices, surds, rationalising the denominator.
- STEP Support Programme, Foundation modules on algebra and surds, for no-calculator practice of the stretch type.
- Underground Mathematics, resources on roots and powers (for example the "Which is larger?" style comparison problems).

# Retrieval
Q: What does each part of the index in $a^{-m/n}$ do?
A: The minus sign means reciprocal, the denominator $n$ means the $n$th root, and the numerator $m$ means the $m$th power.
Q: Why must $a^0 = 1$ for $a \ne 0$?
A: So that $a^m \times a^0 = a^{m+0} = a^m$ still holds; dividing by $a^m$ forces $a^0 = 1$.
Q: Evaluate $27^{-2/3}$.
A: $\tfrac19$: the cube root of 27 is 3, squared is 9, reciprocal is $\tfrac19$.
Q: Write $\dfrac{1}{x^2\sqrt[3]{x}}$ as a single power of $x$.
A: $x^{-7/3}$, since $x^2 \times x^{1/3} = x^{7/3}$.
Q: What is $-3^2$, and why?
A: $-9$: the power is applied before the minus sign.
Q: Is $\sqrt{a + b} = \sqrt a + \sqrt b$?
A: No. For example $\sqrt{9 + 16} = 5$ but $\sqrt 9 + \sqrt{16} = 7$. The true rule is $\sqrt{ab} = \sqrt a\sqrt b$.
Q: Simplify $\sqrt{72}$.
A: $6\sqrt 2$, using the largest square factor, 36.
Q: What do you multiply by to rationalise $\dfrac{1}{a + b\sqrt c}$, and why does it work?
A: The conjugate $a - b\sqrt c$; the denominator becomes $a^2 - b^2c$ by the difference of two squares, which is rational.
Q: What is $\dfrac{5 + \sqrt 3}{2 - \sqrt 3}$ in simplest form?
A: $13 + 7\sqrt 3$ (the denominator becomes $4 - 3 = 1$).
Q: What is an extraneous solution?
A: A solution of the squared equation that does not satisfy the original; squaring loses the sign, so check every candidate.
Q: How do you compare $\sqrt 2$ and $\sqrt[3]{3}$ exactly?
A: Raise both to the 6th power: 8 and 9, so $\sqrt[3]{3}$ is larger.
Q: Which substitution solves $3^{2x+1} - 28 \times 3^x + 9 = 0$?
A: $y = 3^x$, giving $3y^2 - 28y + 9 = 0$; then $y = \tfrac13$ or 9, so $x = -1$ or 2.
Q: Why do A-level fractional indices use positive bases?
A: With negative bases, equal indices written differently give different values, e.g. $(-8)^{1/3} = -2$ but $\sqrt[6]{(-8)^2} = 2$.

# Questions
::: q mcq d1 id=ins-01 sec=1
A question says "Give your answer in the form $a + b\sqrt 5$, where $a$ and $b$ are integers" and you type the expression into a calculator to get $7.472$. What will the answer $7.472$ earn for the final answer mark?
- [ ] Full marks, because it is numerically correct.
- [x] Nothing for that mark, because the question asks for an exact form and the decimal is neither exact nor in the requested form.
- [ ] Full marks if given to 3 significant figures.
- [ ] The method marks, because a calculator method counts as working.
- [ ] Half marks, as a partially correct answer.
--- explanation
Exact-form questions test exact symbolic work; a decimal is an approximation and is not in the form asked. A calculator value shows no method, so method marks are not earned either. A decimal is still useful as a private check.
:::

::: q mcq d1 id=ins-02 sec=2
What is $2^{-3}$?
- [ ] $-8$
- [ ] $-\tfrac18$
- [x] $\tfrac18$
- [ ] $-6$
- [ ] $\tfrac16$
--- explanation
A negative index means reciprocal: $2^{-3} = \tfrac{1}{2^3} = \tfrac18$, which is positive. $-8$ and $-\tfrac18$ confuse "negative index" with "negative number"; $-6$ multiplies the base by the index.
:::

::: q mcq d1 id=ins-03 sec=2 kind=detail
What is the value of $-3^2$?
- [ ] $9$
- [x] $-9$
- [ ] $-6$
- [ ] $\tfrac19$
- [ ] $6$
--- explanation
By the order of operations, the power is applied before the unary minus: $-3^2 = -(3^2) = -9$. $(-3)^2 = 9$ is a different expression. $-6$ multiplies instead of squaring.
:::

::: q mcq d2 id=ins-04 sec=2
Simplify $\dfrac{x^{-2} \times x^5}{(x^2)^{-1}}$.
- [ ] $x$
- [ ] $x^{2}$
- [ ] $x^{-5}$
- [x] $x^5$
- [ ] $x^{10}$
--- explanation
The numerator is $x^{3}$ and the denominator is $x^{-2}$, so the quotient is $x^{3 - (-2)} = x^5$. $x$ comes from subtracting $2$ instead of $-2$; $x^{10}$ multiplies indices that should be added.
:::

::: q numeric d1 id=ins-05 sec=3 answer=0.25 tol=0.0001
Find the exact value of $8^{-2/3}$. Give it as a decimal.
--- explanation
$8^{2/3} = (\sqrt[3]{8})^2 = 2^2 = 4$, so $8^{-2/3} = \tfrac14 = 0.25$.
:::

::: q numeric d2 id=ins-06 sec=3 answer=3.375 tol=0.0001
Find the value of $\left(\tfrac{16}{81}\right)^{-3/4}$. Give it as a decimal.
--- explanation
Reciprocal: $\left(\tfrac{81}{16}\right)^{3/4}$. Fourth root: $\tfrac32$. Cube: $\tfrac{27}{8} = 3.375$.
:::

::: q numeric d2 id=ins-07 sec=3 answer=8 tol=0.0001
Evaluate $0.25^{-1.5}$.
--- explanation
$0.25 = \tfrac14$ and $1.5 = \tfrac32$, so $\left(\tfrac14\right)^{-3/2} = 4^{3/2} = (\sqrt 4)^3 = 8$.
:::

::: q mcq d2 id=ins-08 sec=3 kind=detail
Why does A-level work with fractional indices normally assume the base is positive?
- [ ] Because negative numbers cannot be raised to any power.
- [x] Because with negative bases the laws of indices can give contradictory values, for example $(-8)^{1/3} = -2$ but $\sqrt[6]{(-8)^2} = 2$ although $\tfrac13 = \tfrac26$.
- [ ] Because calculators cannot handle negative bases.
- [ ] Because $a^{1/2}$ is defined to be negative when $a < 0$.
- [ ] Because odd roots of negative numbers do not exist.
--- explanation
Negative bases with integer powers are fine ($(-2)^3 = -8$), and odd roots of negatives exist ($\sqrt[3]{-8} = -2$). The issue is that Law 3 breaks for fractional powers of negative bases, so the same index gives different values depending on how it is written.
:::

::: q mcq d1 id=ins-09 sec=3
Which of these equals $\dfrac{1}{x\sqrt x}$?
- [ ] $x^{-1/2}$
- [ ] $x^{3/2}$
- [x] $x^{-3/2}$
- [ ] $-x^{3/2}$
- [ ] $x^{-2/3}$
--- explanation
$x\sqrt x = x^{1 + 1/2} = x^{3/2}$, and its reciprocal is $x^{-3/2}$. $x^{-2/3}$ swaps root and power; $-x^{3/2}$ confuses reciprocal with negative.
:::

::: q mcq d2 id=ins-10 sec=4
Which is $\dfrac{(2x^3)^2\sqrt x}{8x^{-1/2}}$ in simplest form?
- [ ] $\tfrac14 x^{7}$
- [x] $\tfrac12 x^{7}$
- [ ] $\tfrac12 x^{6}$
- [ ] $\tfrac14 x^{6}$
- [ ] $\tfrac12 x^{9}$
--- explanation
$(2x^3)^2 = 4x^6$, then $\tfrac48 x^{6 + \frac12 + \frac12} = \tfrac12 x^7$. $\tfrac14 x^7$ forgets to square the 2; $x^6$ ignores the roots or treats the $x^{-1/2}$ in the denominator as $x^{1/2}$.
:::

::: q numeric d2 id=ins-11 sec=4 answer=1.25 tol=0.0001
Solve $4^{x+1} = 8^{2x-1}$.
--- explanation
$2^{2x+2} = 2^{6x-3}$, so $2x + 2 = 6x - 3$ and $x = \tfrac54 = 1.25$.
:::

::: q numeric d2 id=ins-12 sec=4 answer=3 tol=0.0001
Solve $8^{x} = 2 \times 4^{x+1}$.
--- explanation
Write everything as powers of 2: $2^{3x} = 2^1 \times 2^{2x+2} = 2^{2x+3}$, so $3x = 2x + 3$ and $x = 3$. Check: $8^3 = 512$ and $2 \times 4^4 = 2 \times 256 = 512$.
:::

::: q mcq d3 id=ins-13 sec=4
How many real solutions does $4^x - 6 \times 2^x - 16 = 0$ have?
- [ ] None
- [x] One
- [ ] Two
- [ ] Three
- [ ] Infinitely many
--- explanation
With $y = 2^x$: $y^2 - 6y - 16 = 0$, so $(y - 8)(y + 2) = 0$ and $y = 8$ or $y = -2$. Since $2^x > 0$, reject $y = -2$. So $2^x = 8$, $x = 3$: one solution. "Two" forgets to reject the negative value of $2^x$.
:::

::: q mcq d1 id=ins-14 sec=5
Simplify $\sqrt{50} - \sqrt{18} + \sqrt 8$.
- [ ] $\sqrt{40}$
- [ ] $2\sqrt{10}$
- [x] $4\sqrt 2$
- [ ] $6\sqrt 2$
- [ ] $10\sqrt 2$
--- explanation
$5\sqrt 2 - 3\sqrt 2 + 2\sqrt 2 = 4\sqrt 2$. $\sqrt{40}$ (equal to $2\sqrt{10}$) combines the numbers under the roots, which is not allowed; $10\sqrt 2$ adds all three.
:::

::: q mcq d2 id=ins-15 sec=5 kind=detail
For which values is $\sqrt{ab} = \sqrt a \times \sqrt b$ guaranteed to hold as a statement about real numbers?
- [ ] For all real $a$ and $b$.
- [x] For $a \ge 0$ and $b \ge 0$.
- [ ] Only when $a$ and $b$ are perfect squares.
- [ ] For $a > 0$ or $b > 0$.
- [ ] Only for integers $a$ and $b$.
--- explanation
The proof uses that $\sqrt a$ and $\sqrt b$ exist as non-negative reals, which needs $a, b \ge 0$. For $a = b = -4$, $\sqrt{ab} = 4$ but $\sqrt{-4}$ is not real. The rule does not need perfect squares or integers.
:::

::: q numeric d2 id=ins-16 sec=5 kind=detail answer=14 tol=0
$\sqrt{1176}$ can be written as $k\sqrt 6$ with $k$ an integer. Find $k$.
--- explanation
$1176 = 2^3 \times 3 \times 7^2 = 196 \times 6$, and $\sqrt{196} = 14$, so $\sqrt{1176} = 14\sqrt 6$.
:::

::: q mcq d2 id=ins-17 sec=6
What is $\dfrac{1}{\sqrt 5 - \sqrt 2}$ with a rational denominator?
- [ ] $\dfrac{\sqrt 5 - \sqrt 2}{3}$
- [x] $\dfrac{\sqrt 5 + \sqrt 2}{3}$
- [ ] $\dfrac{\sqrt 5 + \sqrt 2}{7}$
- [ ] $\sqrt 5 + \sqrt 2$
- [ ] $\dfrac{\sqrt 3}{3}$
--- explanation
Multiply by the conjugate $\sqrt 5 + \sqrt 2$: the denominator is $5 - 2 = 3$. The option over 7 adds instead of subtracting in the difference of two squares; the option with $\sqrt 5 - \sqrt 2$ on top uses the original rather than the conjugate.
:::

::: q mcq d2 id=ins-18 sec=6 kind=detail
Which algebraic identity makes multiplying by the conjugate rationalise a denominator such as $a + b\sqrt c$?
- [ ] $(p + q)^2 = p^2 + 2pq + q^2$
- [x] $(p + q)(p - q) = p^2 - q^2$
- [ ] $p^3 - q^3 = (p - q)(p^2 + pq + q^2)$
- [ ] $\sqrt{pq} = \sqrt p\sqrt q$
- [ ] $(pq)^n = p^nq^n$
--- explanation
The difference of two squares removes the cross terms, leaving $a^2 - b^2c$, which is rational. The cube identity is the extension used for cube roots; the others do not remove surds.
:::

::: q numeric d2 id=ins-19 sec=6 kind=detail answer=7 tol=0
$\dfrac{5 + \sqrt 3}{2 - \sqrt 3} = a + b\sqrt 3$ for integers $a$ and $b$. Find $b$.
--- explanation
Multiply by $2 + \sqrt 3$: the denominator is $1$ and the numerator is $10 + 5\sqrt 3 + 2\sqrt 3 + 3 = 13 + 7\sqrt 3$. So $a = 13$ and $b = 7$.
:::

::: q mcq d2 id=ins-20 sec=7
Solving $\sqrt{2x + 3} = x$ by squaring gives $x = 3$ or $x = -1$. Which statement is correct?
- [ ] Both are solutions.
- [x] Only $x = 3$ is a solution; $x = -1$ is extraneous.
- [ ] Only $x = -1$ is a solution.
- [ ] Neither is a solution.
- [ ] Both are extraneous because squaring is never allowed.
--- explanation
$x = 3$: $\sqrt 9 = 3$. True. $x = -1$: $\sqrt 1 = 1 \ne -1$. False, so it is extraneous; it solves $-\sqrt{2x + 3} = x$. Squaring is allowed, but its logic is only one-way, so candidates must be checked.
:::

::: q numeric d3 id=ins-21 sec=7 kind=detail answer=5 tol=0
$\sqrt{28 - 10\sqrt 3} = m + n\sqrt 3$ with $m$ and $n$ integers. Find $m$.
--- explanation
$(5 - \sqrt 3)^2 = 25 - 10\sqrt 3 + 3 = 28 - 10\sqrt 3$, and $5 - \sqrt 3 > 0$, so $m = 5$ and $n = -1$.
:::

::: q mcq d2 id=ins-22 sec=8
Which of these is the largest?
- [ ] $\sqrt 2$
- [x] $\sqrt[3]{3}$
- [ ] $\sqrt[4]{4}$
- [ ] $\sqrt[5]{5}$
- [ ] They are all equal.
--- explanation
Raise to common powers: $\sqrt 2$ vs $\sqrt[3]{3}$ to the 6th gives 8 vs 9; $\sqrt[4]{4} = \sqrt 2$ exactly; $\sqrt[5]{5}$ vs $\sqrt 2$ to the 10th gives 25 vs 32, so $\sqrt[5]{5} < \sqrt 2$. The largest is $\sqrt[3]{3}$.
:::

::: q mcq d2 id=ins-23 sec=8
Which is larger, $\sqrt 3 + \sqrt 5$ or $\sqrt 2 + \sqrt 6$, and why?
- [x] $\sqrt 3 + \sqrt 5$, because its square is $8 + 2\sqrt{15}$ while the other's is $8 + 2\sqrt{12}$.
- [ ] $\sqrt 2 + \sqrt 6$, because 6 is the largest number under a root.
- [ ] They are equal, because $3 + 5 = 2 + 6$.
- [ ] $\sqrt 2 + \sqrt 6$, because its square is $8 + 2\sqrt{12}$ and $12 > 15$.
- [ ] It cannot be decided without a calculator.
--- explanation
Both are positive, so compare squares: $8 + 2\sqrt{15} > 8 + 2\sqrt{12}$. Equal sums under the roots do not give equal sums of roots; the products 15 and 12 decide it.
:::

::: q mcq d2 id=ins-24 sec=9
A question asks you to write $\dfrac{x^3 - 2}{\sqrt x}$ in a form ready to differentiate. Which is the correct rewriting?
- [ ] $x^{3/2} - 2x^{1/2}$
- [x] $x^{5/2} - 2x^{-1/2}$
- [ ] $x^{5/2} - 2x^{1/2}$
- [ ] $x^{7/2} - 2x^{-1/2}$
- [ ] $(x^3 - 2)^{-1/2}$
--- explanation
Divide each term by $x^{1/2}$: $x^{3 - 1/2} = x^{5/2}$ and $-2x^{-1/2}$. The first option halves the index instead of subtracting $\tfrac12$; the last confuses dividing by $\sqrt x$ with taking a root of the whole numerator.
:::

::: q written d2 id=ins-25 sec=6 marks=4
Express $\dfrac{3 + 2\sqrt 5}{\sqrt 5 - 1}$ in the form $a + b\sqrt 5$, where $a$ and $b$ are rational. You must show detailed reasoning.
--- markscheme
- M1 Multiplies numerator and denominator by the conjugate $\sqrt 5 + 1$.
- B1 Denominator $(\sqrt 5 - 1)(\sqrt 5 + 1) = 5 - 1 = 4$.
- M1 Expands numerator to four terms: $3\sqrt 5 + 3 + 10 + 2\sqrt 5$.
- A1 $\dfrac{13 + 5\sqrt 5}{4}$, so $a = \tfrac{13}{4}$, $b = \tfrac54$.
--- model
Multiply top and bottom by $\sqrt 5 + 1$. The denominator is $(\sqrt 5 - 1)(\sqrt 5 + 1) = 5 - 1 = 4$. The numerator is $(3 + 2\sqrt 5)(\sqrt 5 + 1) = 3\sqrt 5 + 3 + 2 \times 5 + 2\sqrt 5 = 13 + 5\sqrt 5$. So
$$\frac{3 + 2\sqrt 5}{\sqrt 5 - 1} = \frac{13 + 5\sqrt 5}{4} = \frac{13}{4} + \frac54\sqrt 5,$$
giving $a = \tfrac{13}{4}$ and $b = \tfrac54$.
--- explanation
Decimal check: $\dfrac{7.4721}{1.2361} \approx 6.045$ and $3.25 + 1.25 \times 2.2361 \approx 6.045$. The most common slip is writing $2\sqrt 5 \times \sqrt 5 = 2\sqrt{5}$ instead of $10$.
:::

::: q written d3 id=ins-26 sec=4 marks=5
Solve $2^{2x+3} - 33 \times 2^x + 4 = 0$. You must show detailed reasoning.
--- markscheme
- M1 Writes $2^{2x+3} = 8\left(2^x\right)^2$ and substitutes $y = 2^x$.
- A1 Obtains the quadratic $8y^2 - 33y + 4 = 0$.
- M1 Solves the quadratic: $(8y - 1)(y - 4) = 0$.
- A1 $y = \tfrac18$ or $y = 4$.
- A1 $x = -3$ or $x = 2$.
--- model
Since $2^{2x+3} = 2^3 \times 2^{2x} = 8\left(2^x\right)^2$, let $y = 2^x$. Then $8y^2 - 33y + 4 = 0$. Factorising, $(8y - 1)(y - 4) = 0$, so $y = \tfrac18$ or $y = 4$, both positive. $2^x = \tfrac18 = 2^{-3}$ gives $x = -3$, and $2^x = 4 = 2^2$ gives $x = 2$.
--- explanation
Check $x = 2$: $2^7 - 33 \times 4 + 4 = 128 - 132 + 4 = 0$. Check $x = -3$: $2^{-3} - \tfrac{33}{8} + 4 = \tfrac{1 - 33 + 32}{8} = 0$.
:::

::: q written d2 id=ins-27 sec=7 marks=4
Solve $\sqrt{x + 7} = x + 1$, showing clearly how you deal with any extraneous solution.
--- markscheme
- M1 Squares both sides correctly: $x + 7 = x^2 + 2x + 1$.
- A1 Obtains $x^2 + x - 6 = 0$ and $x = 2$ or $x = -3$.
- M1 Substitutes both candidates into the original equation.
- A1 Rejects $x = -3$ with a reason ($\sqrt 4 = 2 \ne -2$) and states the only solution is $x = 2$.
--- model
Squaring, $x + 7 = (x + 1)^2 = x^2 + 2x + 1$, so $x^2 + x - 6 = 0$, $(x + 3)(x - 2) = 0$, giving $x = 2$ or $x = -3$. Check: $x = 2$ gives $\sqrt 9 = 3 = 2 + 1$, true. $x = -3$ gives $\sqrt 4 = 2$, but $-3 + 1 = -2$, so $x = -3$ does not satisfy the original equation. The only solution is $x = 2$.
--- explanation
Squaring is a one-way step: the squared equation also contains the solutions of $-\sqrt{x + 7} = x + 1$, which is where $x = -3$ comes from.
:::

::: q written d2 id=ins-28 sec=5 marks=3
Prove that $\sqrt a + \sqrt b > \sqrt{a + b}$ for all positive real numbers $a$ and $b$.
--- markscheme
- M1 Squares the left-hand side: $\left(\sqrt a + \sqrt b\right)^2 = a + b + 2\sqrt{ab}$.
- A1 Notes $2\sqrt{ab} > 0$, so $\left(\sqrt a + \sqrt b\right)^2 > a + b = \left(\sqrt{a + b}\right)^2$.
- A1 Concludes using the fact that both sides are positive, so the inequality between squares gives the inequality between the numbers.
--- model
Both $\sqrt a + \sqrt b$ and $\sqrt{a + b}$ are positive. Now $\left(\sqrt a + \sqrt b\right)^2 = a + 2\sqrt{ab} + b$, and since $a, b > 0$, $2\sqrt{ab} > 0$. So $\left(\sqrt a + \sqrt b\right)^2 > a + b = \left(\sqrt{a + b}\right)^2$. For positive numbers, $u^2 > v^2$ implies $u > v$, so $\sqrt a + \sqrt b > \sqrt{a + b}$. $\blacksquare$
--- explanation
The positivity step matters: $u^2 > v^2$ alone does not give $u > v$ (take $u = -3$, $v = 1$).
:::
