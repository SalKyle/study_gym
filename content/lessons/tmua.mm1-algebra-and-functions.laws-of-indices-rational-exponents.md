---
id: tmua.mm1-algebra-and-functions.laws-of-indices-rational-exponents
title: Laws of indices (rational exponents)
version: 1
updated: 2026-12-29
minutes: 95
---
# Objectives
- State the laws of indices and prove each one for positive integer powers, rather than just quoting them.
- Explain why $a^0 = 1$, $a^{-n} = 1/a^n$ and $a^{m/n} = \sqrt[n]{a^m}$ are not extra rules but the only definitions that keep the laws working.
- Evaluate expressions such as $27^{-2/3}$ and $\left(\tfrac{16}{81}\right)^{3/4}$ quickly and exactly, without a calculator.
- Know exactly when the laws can fail (negative bases, even roots, the hidden $|a|$ in $(a^2)^{1/2}$) and spot that failure in a purported proof.
- Solve equations with the unknown in the index, including the "hidden quadratic" type $9^x - 12 \cdot 3^x + 27 = 0$.
- Compare and order large or awkward powers by rewriting them with a common base or a common exponent.
- Sketch $y = a^x$ and $y = x^{p}$ for rational $p$, and use the shapes to reason about equations and inequalities.

# Prerequisites
- Arithmetic with fractions and negative numbers, and the prime factorisation of small integers.
- Square roots and cube roots of perfect squares and cubes up to at least $15^2 = 225$ and $10^3 = 1000$.
- Solving quadratic equations by factorising.
- The meaning of "for all" and of a counterexample (from the Paper 2 lessons), which is how the failures of the laws are best described.

# Why indices matter in the TMUA
The TMUA content specification lists, as item MM1.1, "laws of indices for all rational exponents", and the GCSE toolkit behind Paper 1 (items M2.7 and M4.2) asks you to use index laws for "integer, fractional and negative powers". That looks like a modest entry, but indices are everywhere in the test. They appear on their own in quick Paper 1 simplifications; they hide inside questions on exponential graphs, logarithms, differentiation of $x^{3/2}$ and integration of $x^{-1/2}$; and they are a favourite source of the faulty step in Paper 2 "find the error" questions, because one of the laws really does fail for negative bases.

The TMUA has two features that make fluency with indices decisive. First, **calculators are not allowed**, so every power has to be handled exactly, by hand. A student who sees $8^{2/3}$ and reaches for a calculator in their head has already lost 20 seconds; a student who sees "cube root of 8 is 2, squared is 4" has spent two. Second, each paper gives you 75 minutes for 20 questions, so roughly three and three quarter minutes each. Index manipulation is usually not the point of a question; it is the step that stands between you and the point. It has to be automatic.

This lesson does three things. It proves the laws, so you know exactly what they say and when they apply. It shows that zero, negative and fractional indices are **forced** on us by the laws, so you never need to memorise them as separate facts. And it gives you reliable methods for the four question types that the TMUA builds out of indices: simplifying, solving, comparing and spotting errors.

Pause and predict: without a calculator, which is bigger, $2^{30}$ or $3^{20}$? Write down your guess and your reason. We will settle it in the section on comparing powers.

# Positive integer powers and the first laws
Start with the only definition that is completely obvious. For a real number $a$ and a positive integer $n$,

$$a^n = \underbrace{a \times a \times \cdots \times a}_{n \text{ factors}}.$$

The number $a$ is the **base** and $n$ is the **index** (also called the exponent or power). Everything else in this lesson is built from this one definition by asking: "what must happen if the pattern is to continue?"

From the definition, three laws follow by counting factors. Let $m$ and $n$ be positive integers and $a$, $b$ any real numbers.

**Law 1 (multiplying powers of the same base).** $a^m \times a^n = a^{m+n}$.

*Proof.* $a^m$ is a product of $m$ factors of $a$ and $a^n$ is a product of $n$ factors of $a$. Multiplying them gives a product of $m + n$ factors of $a$, which by definition is $a^{m+n}$. $\square$

**Law 2 (dividing powers of the same base).** If $a \ne 0$ and $m > n$, then $a^m \div a^n = a^{m-n}$.

*Proof.* Write the quotient as a fraction with $m$ factors of $a$ on top and $n$ on the bottom. Since $a \ne 0$ we may cancel $n$ factors from top and bottom, leaving $m - n$ factors on top, which is $a^{m-n}$. $\square$

**Law 3 (a power of a power).** $(a^m)^n = a^{mn}$.

*Proof.* $(a^m)^n$ is $n$ copies of $a^m$ multiplied together. Each copy contributes $m$ factors of $a$, so altogether there are $mn$ factors, which is $a^{mn}$. $\square$

Two further laws deal with different bases but the same index.

**Law 4 (a power of a product).** $(ab)^n = a^n b^n$.

*Proof.* $(ab)^n = (ab)(ab)\cdots(ab)$ with $n$ brackets. Multiplication is commutative and associative, so we may regroup the $2n$ factors as $n$ factors of $a$ followed by $n$ factors of $b$, which is $a^n b^n$. $\square$

**Law 5 (a power of a quotient).** If $b \ne 0$, $\left(\dfrac{a}{b}\right)^n = \dfrac{a^n}{b^n}$.

*Proof.* The same regrouping, since $\dfrac{a}{b} = a \times \dfrac{1}{b}$ and $\left(\dfrac{1}{b}\right)^n = \dfrac{1}{b^n}$ by multiplying fractions. $\square$

Notice what is **not** a law. There is no rule for $a^m + a^n$, and there is no rule for $(a + b)^n$ other than expanding. The errors $(a + b)^2 = a^2 + b^2$ and $a^m + a^n = a^{m+n}$ are among the most common in all of school mathematics. A quick numerical check kills both: $(1 + 1)^2 = 4$ but $1^2 + 1^2 = 2$; and $2^1 + 2^1 = 4$ but $2^{2} = 4$ looks like it works, so try $2^1 + 2^2 = 6$ against $2^3 = 8$. When a law looks plausible, test it on small numbers before trusting it. One counterexample is enough to destroy it.

What you *can* do with a sum of powers is factorise. For example $2^{n+3} + 2^n = 2^n(2^3 + 1) = 9 \cdot 2^n$. This "take out the smallest power" move is one of the most useful in the whole topic, and TMUA questions use it constantly: $3^{x+2} - 3^x = 3^x(9 - 1) = 8 \cdot 3^x$.

Pause and predict: simplify $\dfrac{5^{12} - 5^{10}}{5^{11} + 5^{10}}$ before reading on. (Take out $5^{10}$ top and bottom: $\dfrac{5^{10}(25 - 1)}{5^{10}(5 + 1)} = \dfrac{24}{6} = 4$.)

# Zero and negative indices: the laws force the definitions
So far the index has been a positive integer, because "$a$ multiplied by itself $-3$ times" means nothing. Mathematicians extend the meaning of $a^n$ to other indices by a principle you should recognise from many parts of the subject: **extend the definition in the only way that keeps the laws true**. Nobody "decided" that $a^0 = 1$. It is forced.

**Zero index.** Suppose Law 1 is to hold when one index is 0. Then for $a \ne 0$,

$$a^0 \times a^n = a^{0 + n} = a^n.$$

Dividing both sides by $a^n$ (allowed, because $a^n \ne 0$) gives $a^0 = 1$. There is no other choice consistent with Law 1.

A second way to see it is through the pattern of division. $\dfrac{a^3}{a^3} = 1$ obviously, and Law 2 extended to $m = n$ would give $a^{3-3} = a^0$. So again $a^0 = 1$.

A third way, numerically: read down the column $2^4 = 16$, $2^3 = 8$, $2^2 = 4$, $2^1 = 2$. Each step down the index by 1 halves the value. Continuing the pattern one more step gives $2^0 = 1$, and then $2^{-1} = \tfrac12$, $2^{-2} = \tfrac14$, and so on.

What about $0^0$? The argument above divided by $a^n$, which fails when $a = 0$. In fact the two patterns disagree: $x^0 = 1$ for every $x \ne 0$ suggests $0^0 = 1$, while $0^x = 0$ for every $x > 0$ suggests $0^0 = 0$. In the TMUA you will not be asked to evaluate $0^0$; if an expression could produce it, the question will exclude that case. Note simply that the laws do not settle it.

**Negative index.** Now ask Law 1 to hold when the indices are $n$ and $-n$:

$$a^{n} \times a^{-n} = a^{n + (-n)} = a^0 = 1.$$

So $a^{-n}$ must be the number that multiplies $a^n$ to give 1, which is its reciprocal:

$$a^{-n} = \frac{1}{a^n} \qquad (a \ne 0).$$

The condition $a \ne 0$ is essential: $0^{-1}$ would be $\tfrac{1}{0}$, which is undefined. A negative index means "reciprocal"; it **never** means "negative number". $2^{-3} = \tfrac18$, which is positive. This is worth saying aloud because it is a frequent slip under time pressure: $2^{-3}$ is not $-8$, and it is not $-\tfrac18$.

With zero and negative indices defined, Law 2 no longer needs the condition $m > n$: $a^m \div a^n = a^{m-n}$ for all integers $m$, $n$ and $a \ne 0$. You can check every case. For instance $a^2 \div a^5 = \dfrac{1}{a^3} = a^{-3} = a^{2-5}$. Laws 3, 4 and 5 also continue to hold for all integer indices; a one-line check of Law 3 with a negative index is $(a^{-2})^3 = \left(\dfrac{1}{a^2}\right)^3 = \dfrac{1}{a^6} = a^{-6}$.

A useful consequence of the reciprocal rule is

$$\left(\frac{a}{b}\right)^{-n} = \left(\frac{b}{a}\right)^{n},$$

"flip the fraction and make the index positive". So $\left(\tfrac{2}{3}\right)^{-2} = \left(\tfrac{3}{2}\right)^2 = \tfrac94$. This is the fastest way to handle negative powers of fractions, and it removes a layer of fractions-within-fractions that causes arithmetic slips.

Pause and predict: what is $\left(\tfrac{1}{4}\right)^{-1} + 4^{0} + 4^{-1}$? (It is $4 + 1 + \tfrac14 = \tfrac{21}{4}$.)

# Fractional indices: roots
Now extend to rational indices. Again the laws decide. Suppose $a > 0$ and we want Law 3 to hold for the index $\tfrac12$:

$$\left(a^{1/2}\right)^2 = a^{\frac12 \times 2} = a^1 = a.$$

So $a^{1/2}$ must be a number whose square is $a$. There are two such numbers, $\sqrt a$ and $-\sqrt a$, and the convention is to take the **positive** one, so that $a^{1/2} = \sqrt a$. In the same way, $\left(a^{1/n}\right)^n = a$, so $a^{1/n}$ is defined as the positive $n$th root of $a$:

$$a^{1/n} = \sqrt[n]{a} \qquad (a > 0,\ n \text{ a positive integer}).$$

The TMUA specification is explicit about this convention: $\sqrt{x}$ means the non-negative square root. It matters. The equation $x^2 = 9$ has two solutions, $x = \pm 3$, but the number $9^{1/2}$ is just $3$.

For a general rational index $\tfrac{m}{n}$ with $n$ a positive integer, Law 3 says

$$a^{m/n} = \left(a^{1/n}\right)^m = \left(a^{m}\right)^{1/n},$$

so $a^{m/n}$ can be computed in either order: take the $n$th root then the $m$th power, or the $m$th power then the $n$th root. Both give the same answer when $a > 0$. The skill is choosing the order that keeps the numbers small, and the root first is almost always better:

$$27^{2/3} = \left(\sqrt[3]{27}\right)^2 = 3^2 = 9 \qquad \text{versus} \qquad \sqrt[3]{27^2} = \sqrt[3]{729} = 9.$$

Both work; the first needs only facts you know instantly.

Read the index as an instruction in three parts: the **denominator is the root**, the **numerator is the power**, and a **minus sign is the reciprocal**. So

$$32^{-3/5} = \frac{1}{\left(\sqrt[5]{32}\right)^3} = \frac{1}{2^3} = \frac18.$$

Fractional bases are handled the same way, root and power applied to top and bottom separately (Law 5):

$$\left(\frac{16}{81}\right)^{3/4} = \frac{\left(\sqrt[4]{16}\right)^3}{\left(\sqrt[4]{81}\right)^3} = \frac{2^3}{3^3} = \frac{8}{27}, \qquad \left(\frac{16}{81}\right)^{-3/4} = \frac{27}{8}.$$

A second way to see fractional indices is through **prime bases**, which turns every evaluation into arithmetic on exponents. Write the base as a power of a prime and multiply the indices:

$$32^{-3/5} = \left(2^5\right)^{-3/5} = 2^{5 \times (-3/5)} = 2^{-3} = \frac18.$$

This second method is the one to reach for when a question mixes bases, such as $8^{x} \times 4^{1-x}$, because once everything is a power of 2 the laws do all the work: $2^{3x} \times 2^{2 - 2x} = 2^{x + 2}$.

Is the definition consistent? One worry is that the same rational number has many names: $\tfrac23 = \tfrac46$. Does $a^{2/3}$ equal $a^{4/6}$? It must, or the definition would be ambiguous. Here is the check for $a > 0$. Let $y = a^{2/3}$, so $y^3 = a^2$ (cubing both sides, using Law 3 for integer indices). Then $y^6 = (y^3)^2 = a^4$, so $y$ is a positive number whose sixth power is $a^4$, which is exactly what $a^{4/6}$ means. Because positive $n$th roots are unique, $a^{2/3} = a^{4/6}$. The same argument works in general, and with it all five laws extend to rational indices **for positive bases**.

::: viz plot x=0:4 y=0:5 | The curve $y = x^p$ for $x > 0$, with the straight line $y = x$ for reference. Start at p = 1.5 and notice that every curve passes through (1, 1). Slide p down to 0.5 (a square root): the curve now lies above the line between 0 and 1 and below it after 1. Push p below 0 and the curve turns into a decreasing one that shoots up near x = 0, because $x^{-1/2} = 1/\sqrt{x}$.
y = x^p
y = x
param p = 1.5 [-2, 3]
:::

The plot above shows a second, geometric reading of fractional indices. Powers between 0 and 1 are "gentle": they raise small numbers and shrink large ones. Powers above 1 do the opposite. Negative powers are reciprocals, so they are large when $x$ is small. You will use these shapes in MM6 when you differentiate $x^{p}$ and in MM7 when you integrate it.

Pause and predict: which is larger, $0.5^{1/3}$ or $0.5^{1/2}$? Use the plot. (For $0 < x < 1$, a smaller positive power gives a larger result, so $0.5^{1/3} > 0.5^{1/2}$. Check: $0.5^{1/3} \approx 0.794$ and $0.5^{1/2} \approx 0.707$.)

# Where the laws break: negative bases and the hidden modulus
This is the section that separates students who quote the laws from students who understand them, and it is the section Paper 2 tests.

Every extension so far assumed $a > 0$. What goes wrong otherwise? Cube roots of negative numbers are fine: $(-2)^3 = -8$, so $\sqrt[3]{-8} = -2$, and many textbooks write $(-8)^{1/3} = -2$. Square roots of negative numbers do not exist among the real numbers, so $(-4)^{1/2}$ is undefined in the TMUA. The trouble is that once negative bases are allowed, Law 3 stops being reliable. Watch:

::: viz steps | A purported proof that $-1 = 1$. Before revealing each comment, decide whether the line is true and whether the step that produced it was a valid use of an index law. Notice which law is used with a negative base.
**Line 1.** $-1 = (-1)^1$.
True: any number to the power 1 is itself.
--- step
**Line 2.** $(-1)^1 = (-1)^{2/2}$.
True as arithmetic on the index, since $\tfrac22 = 1$. But it is the first sign of danger: we are about to treat a negative base with a fractional index.
--- step
**Line 3.** $(-1)^{2/2} = \left((-1)^2\right)^{1/2}$.
**This is the faulty step.** It uses Law 3, $a^{mn} = (a^m)^n$, with $a = -1$. Law 3 for fractional indices was only proved for $a > 0$.
--- step
**Line 4.** $\left((-1)^2\right)^{1/2} = 1^{1/2}$.
True: $(-1)^2 = 1$.
--- step
**Line 5.** $1^{1/2} = 1$, so $-1 = 1$.
The arithmetic of this line is fine. The contradiction shows that some earlier step was invalid, and that step was Line 3. With a negative base, the order "square first, then root" destroys the sign.
:::

The general lesson is an identity worth learning by heart. For every real $a$,

$$\sqrt{a^2} = \left(a^2\right)^{1/2} = |a|, \qquad \text{not } a.$$

The square root is defined to be non-negative, so when $a$ is negative the answer is $-a$, which is $|a|$. For example $\sqrt{(-5)^2} = \sqrt{25} = 5$. By contrast, $\left(\sqrt a\right)^2 = a$ is true, but only makes sense for $a \ge 0$. So "squaring then rooting" and "rooting then squaring" are different operations on the real numbers, even though Law 3 would say they agree.

The same issue appears with even powers in general. Is $\left(x^{6}\right)^{1/3} = x^2$? Yes for every real $x$, because $x^6 = (x^2)^3$ and the cube root of a cube is the original number, which here is $x^2 \ge 0$. Is $\left(x^{6}\right)^{1/2} = x^3$? Only when $x \ge 0$. For $x = -1$ the left side is $1$ and the right side is $-1$. The correct statement is $\left(x^6\right)^{1/2} = |x|^3 = |x^3|$. A good test whenever an even power is "undone" by a root: **try a negative number**.

How should you think about all this? Here is a summary rule that is safe for the TMUA:

- For a **positive base**, all five laws hold for every rational index. Use them freely.
- For a **negative base**, use integer indices freely. Odd roots (cube root, fifth root) of negative numbers are fine on their own. Do not combine a negative base with Law 3 and a fractional index, and in particular never write $(a^2)^{1/2} = a$ unless you know $a \ge 0$.
- For a **zero base**, $0^n = 0$ for positive $n$, and negative powers of zero are undefined.

Pause and predict: for which real $x$ is $\sqrt{x^2 - 6x + 9} = x - 3$ true? (The left side is $\sqrt{(x - 3)^2} = |x - 3|$, which equals $x - 3$ exactly when $x \ge 3$.)

# Solving equations with indices
There are four standard types. In each, the key move is to rewrite everything with a **common base**.

**Type 1: the unknown in the index, one term each side.** Solve $4^{x+1} = 8^{x}$. Both sides are powers of 2: $2^{2(x+1)} = 2^{3x}$. Since $y = 2^t$ is strictly increasing, it takes each value once, so equal powers of 2 have equal indices: $2x + 2 = 3x$, giving $x = 2$.

The justification "the function is one-to-one" is worth stating when a question asks you to show your reasoning. It fails for base 1 (since $1^s = 1^t$ for all $s$, $t$) and needs care for negative bases. For a positive base other than 1, equal powers really do mean equal indices.

**Type 2: the unknown in the base.** Solve $x^{3/2} = 64$ for $x > 0$. Raise both sides to the reciprocal power $\tfrac23$: $x = 64^{2/3} = \left(\sqrt[3]{64}\right)^2 = 16$. Check: $16^{3/2} = 4^3 = 64$. Raising to the reciprocal power works because $\left(x^{3/2}\right)^{2/3} = x^{1} = x$ for $x > 0$.

With even roots, watch for lost solutions. Solve $x^{2/3} = 9$ over the real numbers, reading $x^{2/3}$ as $\left(\sqrt[3]{x}\right)^2$. Then $\sqrt[3]{x} = \pm 3$, so $x = \pm 27$. Raising both sides to the power $\tfrac32$ would give only $x = 27$, because $9^{3/2}$ is defined to be positive. Questions involving such expressions almost always restrict to $x > 0$; when they do not, think about the sign.

**Type 3: hidden quadratics.** Solve $9^x - 12 \cdot 3^x + 27 = 0$. The trick is to notice that $9^x = (3^2)^x = (3^x)^2$. So with $u = 3^x$ the equation becomes

$$u^2 - 12u + 27 = 0 \quad\Longrightarrow\quad (u - 3)(u - 9) = 0 \quad\Longrightarrow\quad u = 3 \text{ or } u = 9.$$

Then $3^x = 3$ gives $x = 1$ and $3^x = 9$ gives $x = 2$. A crucial extra point: $u = 3^x$ is **always positive**, so any negative root for $u$ must be rejected. For example, $4^x - 3 \cdot 2^x - 4 = 0$ becomes $u^2 - 3u - 4 = 0$ with $u = 2^x$, so $(u - 4)(u + 1) = 0$. Only $u = 4$ is possible, so the equation has exactly one real solution, $x = 2$. Counting solutions in this way is a very common TMUA question.

::: viz plot x=-3:4 y=-10:40 | The curve $y = 9^x - 12 \cdot 3^x + c$ (written with $9^x = 3^{2x}$). Start at c = 27: the curve crosses the x-axis at x = 1 and x = 2, matching the hidden quadratic. Slide c upwards and watch the two roots move together. They merge when c = 36, the value at which the quadratic in u has a repeated root u = 6, and beyond that there are no real solutions. Now slide c below 0: one root disappears, because one root in u has become negative and $3^x$ can never be negative.
y = 3^(2*x) - 12*3^x + c
param c = 27 [-20, 45]
:::

**Type 4: products of different bases.** Solve $2^x \times 5^{x} = 1000$. By Law 4 (which holds for any real index when the bases are positive) the left side is $10^x$, so $x = 3$. More generally, collect each prime separately. For instance $2^{x} \cdot 3^{y} = 2^{5} \cdot 3^{-2}$ with $x$, $y$ rational forces $x = 5$ and $y = -2$, because prime factorisation is unique. This "match the primes" move needs care: it is valid when $x$ and $y$ are integers, and the uniqueness of factorisation extends to rational indices by raising both sides to a common power. It is not valid if $x$ and $y$ are allowed to be any real numbers, because then $3^y$ could be rewritten as a power of 2 (for example $3 = 2^{\log_2 3}$).

Inequalities with indices follow the same ideas, with one twist. For a base $a > 1$, $y = a^x$ is increasing, so $a^s < a^t$ exactly when $s < t$. For a base $0 < a < 1$, $y = a^x$ is **decreasing**, so the inequality between indices **reverses**: $\left(\tfrac12\right)^x > \tfrac18 = \left(\tfrac12\right)^3$ exactly when $x < 3$. If you prefer, rewrite with base 2: $2^{-x} > 2^{-3}$, so $-x > -3$, so $x < 3$. The two methods must agree, and checking one against the other is a cheap safeguard.

# Graphs of exponential functions
For a fixed positive base $a$, the function $y = a^x$ is defined for every real $x$ (irrational indices are defined by approximating with rationals, an idea that is beyond the TMUA but whose results you may use). Its graph has four features that follow directly from the laws.

1. It passes through $(0, 1)$, because $a^0 = 1$.
2. It is always positive, because $a^x = \left(a^{x/2}\right)^2 > 0$ for $a > 0$. So the x-axis is an asymptote and the graph never touches it.
3. If $a > 1$ it is increasing; if $0 < a < 1$ it is decreasing; if $a = 1$ it is the horizontal line $y = 1$.
4. The graph of $y = \left(\tfrac1a\right)^x$ is the reflection of $y = a^x$ in the y-axis, because $\left(\tfrac1a\right)^x = a^{-x}$.

::: viz plot x=-3:3 y=0:8 | The curves $y = a^x$ and $y = (1/a)^x$. Start at a = 2 and check the four features: both pass through (0, 1), both stay above the x-axis, and one is the mirror image of the other in the y-axis. Slide a towards 1 and watch both curves flatten into the line y = 1. Slide a below 1 and notice the two curves swap roles.
y = a^x
y = (1/a)^x
param a = 2 [0.2, 4]
:::

These shapes let you count solutions without solving. How many real solutions has $2^x = 3 - x$? The left side is increasing, the right side is decreasing, so they can meet at most once; and at $x = 1$ both sides equal 2. So there is exactly one solution, $x = 1$. The argument "one increasing, one decreasing, so at most one intersection" is a standard TMUA tool and is worth having ready.

A second classic: how many real solutions has $2^x = x^2$? Here intuition fails if you only think about large $x$. There are solutions at $x = 2$ and $x = 4$ (both sides 4 and 16), and a third negative solution between $-1$ and $0$, because at $x = -1$ we have $2^{-1} = \tfrac12 < 1 = (-1)^2$, while at $x = 0$ we have $2^0 = 1 > 0 = 0^2$, and both sides are continuous. So there are **three**. The negative solution is the one most students miss.

# Comparing and ordering powers
TMUA questions often ask which of several numbers is largest, where the numbers are powers too large to compute. Two methods cover almost every case.

**Method A: a common exponent.** Rewrite each number as something to the same power, then compare the bases. Return to the prediction at the start: is $2^{30}$ or $3^{20}$ bigger? Both are tenth powers:

$$2^{30} = \left(2^3\right)^{10} = 8^{10}, \qquad 3^{20} = \left(3^2\right)^{10} = 9^{10}.$$

Since $9 > 8$ and $t \mapsto t^{10}$ is increasing for $t > 0$, we get $3^{20} > 2^{30}$. This works whenever the exponents share a large common factor.

**Method B: a common base.** Rewrite each number as a power of the same base, then compare the indices. For example, $4^{15}$, $8^{11}$ and $16^{8}$ are $2^{30}$, $2^{33}$ and $2^{32}$, so $8^{11}$ is largest.

**Comparing roots.** Which is largest: $\sqrt2$, $\sqrt[3]{3}$, $\sqrt[5]{5}$, $\sqrt[6]{6}$? Write them as $2^{1/2}$, $3^{1/3}$, $5^{1/5}$, $6^{1/6}$ and raise all four to the power 30, the lowest common multiple of the denominators. Raising positive numbers to a positive power preserves order, so we compare

$$2^{15} = 32768, \quad 3^{10} = 59049, \quad 5^{6} = 15625, \quad 6^{5} = 7776.$$

So $\sqrt[3]{3}$ is the largest and $\sqrt[6]{6}$ the smallest. In practice you rarely need all four at once: compare in pairs with a smaller common power. For $2^{1/2}$ against $3^{1/3}$ raise to the 6th: $2^3 = 8 < 9 = 3^2$.

Why is "raise both sides to a power" safe here? Because for positive numbers $p$ and $q$ and a positive index $k$, $p < q$ exactly when $p^k < q^k$. This depends on positivity. With negative numbers it fails: $-3 < 2$ but $(-3)^2 > 2^2$. The Paper 2 lesson on errors with inequalities develops this point.

**Counting digits.** A related question type asks how many digits a number has. The trick is to pair up 2s and 5s to make powers of 10. For example,

$$4^{10} \times 5^{25} = 2^{20} \times 5^{25} = (2 \times 5)^{20} \times 5^{5} = 3125 \times 10^{20},$$

which is the four digits of 3125 followed by 20 zeros, so 24 digits.

Pause and predict: which is bigger, $5^{40}$ or $3^{60}$? (Both are 20th powers: $25^{20}$ against $27^{20}$, so $3^{60}$ is bigger.)

# Indices in algebraic expressions
Everything so far applies with letters in place of numbers, and this is where the laws earn their keep in the rest of the course. In MM6 and MM7 you cannot differentiate or integrate an expression such as $\dfrac{(2\sqrt{x})^3}{x^2}$ until you have rewritten it as a single power of $x$ with a coefficient, in the form $kx^p$. That rewriting is pure index work, and the TMUA often makes it the hidden first step of a calculus question.

The method is the same as for numbers: deal with coefficients and powers separately, convert every root to a fractional index, and every reciprocal to a negative index.

$$\frac{(2\sqrt{x})^3}{x^2} = \frac{2^3 \left(x^{1/2}\right)^3}{x^2} = \frac{8x^{3/2}}{x^2} = 8x^{3/2 - 2} = 8x^{-1/2}.$$

Notice the coefficient: Law 4 says the power applies to **every** factor inside the bracket, so $(2\sqrt x)^3 = 8x^{3/2}$, not $2x^{3/2}$. Forgetting to raise the coefficient is the commonest slip in this kind of rewriting.

When the expression is a sum divided by a power, split it term by term before simplifying. This is valid because division distributes over addition, $\dfrac{p + q}{r} = \dfrac{p}{r} + \dfrac{q}{r}$, whereas the reverse (splitting a denominator) is not:

$$\frac{x^2 - 3\sqrt{x}}{x\sqrt{x}} = \frac{x^2}{x^{3/2}} - \frac{3x^{1/2}}{x^{3/2}} = x^{1/2} - 3x^{-1}.$$

Expanding brackets uses Law 1 on each product of terms:

$$x^{1/2}\left(x^{3/2} - x^{-1/2}\right) = x^{1/2 + 3/2} - x^{1/2 - 1/2} = x^2 - 1.$$

And with a numerical coefficient under a root, take the root of each factor:

$$\left(9x^{4}\right)^{-1/2} = 9^{-1/2}\left(x^{4}\right)^{-1/2} = \frac{1}{3}x^{-2} \qquad (x \ne 0).$$

Here the even root has not lost a modulus, because $x^4 = (x^2)^2$ and $x^2 \ge 0$ already; but $\left(x^{2}\right)^{-1/2}$ would be $\dfrac{1}{|x|}$, not $x^{-1}$. The same caution as the previous sections applies: an even root of an even power gives a modulus unless the result is automatically non-negative.

Two habits make this work fast and accurate. First, write every root as a power **before** doing anything else, because the laws only act on powers. Second, at the end, write the answer in the form the question wants: $kx^p$ for calculus, or a root form such as $\dfrac{8}{\sqrt x}$ if the question uses roots. Many TMUA options differ only in such forms, so translating the options into one form is often the fastest way to compare them.

Pause and predict: write $\dfrac{\sqrt[3]{x^2} \times x^{-1}}{\sqrt{x}}$ as a single power of $x$. (It is $x^{2/3 - 1 - 1/2} = x^{-5/6}$.)

# How the TMUA examines indices, and a method for each type
Indices appear in five recognisable ways.

1. **Direct evaluation or simplification** (Paper 1, quick). *Method:* convert every base to a power of a small prime, combine indices with the laws, and convert back only at the end. Treat sums by factorising out the smallest power.
2. **Equations with the unknown in the index.** *Method:* common base, then equate indices (stating that the exponential is one-to-one). If two different powers of the same base appear, substitute $u = a^x$ and solve the quadratic, then reject $u \le 0$.
3. **Counting solutions or comparing graphs.** *Method:* sketch, use monotonicity ("increasing meets decreasing at most once"), and check signs at a few integer points, including negative ones.
4. **Ordering numbers.** *Method:* a common exponent or a common base; for roots, raise everything to the lowest common multiple of the root orders.
5. **Paper 2: errors in proofs and "which statement is true for all x".** *Method:* look for a law used with a negative or zero base, an even root that has silently lost a modulus, or a division by a power that could be zero. Test the suspicious step with $x = -1$ or $x = 0$.

A note on speed. Learn these instantly: powers of 2 up to $2^{10} = 1024$, powers of 3 up to $3^6 = 729$, powers of 5 up to $5^5 = 3125$, squares to $15^2$, cubes to $10^3$, and the fourth powers $2^4 = 16$, $3^4 = 81$, $5^4 = 625$. Nearly every TMUA index question is designed so that these are the only numbers you need.

# Worked examples
The examples below rise from a routine simplification to a full case analysis. In each one, notice that the first move is almost always "rewrite with prime bases" or "substitute for the repeated power", and that the last move is a check.

::: example d1 | Mixed bases
Simplify $\dfrac{8^{2/3} \times 4^{-1/2}}{16^{3/4}}$, giving your answer as a fraction.
--- solution
Write every base as a power of 2: $8 = 2^3$, $4 = 2^2$, $16 = 2^4$.

$8^{2/3} = 2^{3 \times 2/3} = 2^2$, $\quad 4^{-1/2} = 2^{2 \times (-1/2)} = 2^{-1}$, $\quad 16^{3/4} = 2^{4 \times 3/4} = 2^3$.

So the expression is $\dfrac{2^2 \times 2^{-1}}{2^3} = 2^{2 - 1 - 3} = 2^{-2} = \dfrac14$.

Check by direct evaluation: $8^{2/3} = 4$, $4^{-1/2} = \tfrac12$, $16^{3/4} = 8$, and $\dfrac{4 \times \frac12}{8} = \dfrac{2}{8} = \dfrac14$. The two methods agree.
:::

::: example d2 | A hidden quadratic
Find the sum of all real solutions of $9^x - 4 \cdot 3^{x+1} + 27 = 0$.
--- solution
Rewrite: $9^x = (3^x)^2$ and $3^{x+1} = 3 \cdot 3^x$. Let $u = 3^x$, which is positive for every real $x$. The equation becomes

$$u^2 - 12u + 27 = 0, \qquad (u - 3)(u - 9) = 0,$$

so $u = 3$ or $u = 9$. Both are positive, so both are allowed. Then $3^x = 3$ gives $x = 1$ and $3^x = 9$ gives $x = 2$. Since $y = 3^x$ is one-to-one, there are no other solutions.

The sum of the solutions is $1 + 2 = 3$.

A faster route to the sum, worth knowing: the product of the two $u$ values is $27$ (from the constant term), and $3^{x_1} \cdot 3^{x_2} = 3^{x_1 + x_2}$, so $3^{x_1 + x_2} = 27$, giving $x_1 + x_2 = 3$ without finding either root. This works only once you know both $u$ roots are positive.
:::

::: example d2 | A chain of indices
Given that $2^a = 3$, $3^b = 5$ and $5^c = 8$, find the value of $abc$.
--- solution
Substitute each equation into the next, using Law 3 (all bases are positive, so it is valid for any index).

$$5 = 3^b = \left(2^a\right)^b = 2^{ab}, \qquad 8 = 5^c = \left(2^{ab}\right)^c = 2^{abc}.$$

But $8 = 2^3$, and $y = 2^t$ is one-to-one, so $abc = 3$.

Notice that we never found $a$, $b$ or $c$ individually (they are irrational). The question was built so that the laws of indices do all the work, which is typical of the TMUA.
:::

::: example d3 | When is a power equal to 1?
Find all real numbers $x$ for which $\left(x^2 - 3x + 1\right)^{x + 4} = 1$.
--- solution
For real numbers, a power $B^E$ with a real exponent is only defined in general for $B > 0$; for $B < 0$ it is defined when $E$ is an integer. A power equals 1 in exactly three ways:

**Case 1: the base is 1.** $x^2 - 3x + 1 = 1$ gives $x(x - 3) = 0$, so $x = 0$ or $x = 3$. Any exponent works, so both are solutions.

**Case 2: the exponent is 0 and the base is not 0.** $x + 4 = 0$ gives $x = -4$. The base is $16 + 12 + 1 = 29 \ne 0$, so $x = -4$ is a solution.

**Case 3: the base is $-1$ and the exponent is an even integer.** $x^2 - 3x + 1 = -1$ gives $x^2 - 3x + 2 = 0$, so $x = 1$ or $x = 2$. At $x = 1$ the exponent is 5, odd, so the power is $-1$: reject. At $x = 2$ the exponent is 6, even, so the power is $1$: accept.

Could a base other than $\pm 1$ give 1 with a non-zero exponent? For $B > 0$ and $B \ne 1$, $B^E = 1 = B^0$ forces $E = 0$ by one-to-oneness, which is Case 2. For $B < 0$ with integer $E \ne 0$, $|B^E| = |B|^E = 1$ forces $|B| = 1$, which is Case 3.

So the solutions are $x = -4, 0, 2, 3$: **four** real solutions. The commonest wrong answers are 3 (forgetting Case 3) and 5 (accepting $x = 1$ without checking the parity of the exponent).
:::

::: example d3 | Ordering four powers
Put $2^{100}$, $3^{60}$, $5^{40}$ and $10^{30}$ in increasing order.
--- solution
The exponents 100, 60, 40 and 30 share the common factor 10, so write each as a 10th power:

$$2^{100} = \left(2^{10}\right)^{10} = 1024^{10}, \quad 3^{60} = \left(3^6\right)^{10} = 729^{10}, \quad 5^{40} = \left(5^4\right)^{10} = 625^{10}, \quad 10^{30} = \left(10^3\right)^{10} = 1000^{10}.$$

Because $t \mapsto t^{10}$ is increasing for $t > 0$, the order of the numbers is the order of the bases: $625 < 729 < 1000 < 1024$. So

$$5^{40} < 3^{60} < 10^{30} < 2^{100}.$$

The close call is $10^{30}$ against $2^{100}$, which rests on $2^{10} = 1024$ being just above $1000$. That single fact is behind a surprising number of TMUA questions.
:::

::: stretch | Two different numbers with $m^n = n^m$
The equation $m^n = n^m$ has the obvious solutions $m = n$. This problem finds the others with $0 < m < n$, using only the laws of indices.

(a) Suppose $n = tm$ with $t > 1$. Show that $m^n = n^m$ is equivalent to $m^{t-1} = t$, and hence that $m = t^{1/(t-1)}$.

(b) Take $t = 1 + \tfrac1k$ for a positive integer $k$. Show that $m = \left(1 + \tfrac1k\right)^k$ and $n = \left(1 + \tfrac1k\right)^{k+1}$.

(c) Hence find the only pair of integers $m < n$ produced by this family, and explain why $k \ge 2$ never gives integer $m$. (You may use the fact that $2 < \left(1 + \tfrac1k\right)^k < 3$ for every integer $k \ge 2$.)
--- solution
(a) With $n = tm$, the equation is $m^{tm} = (tm)^m$. Both sides are positive, so we may raise both to the power $\tfrac1m$ (Law 3 for positive bases): $m^t = tm$. Divide by $m > 0$: $m^{t-1} = t$. Raise both sides to the power $\tfrac{1}{t-1}$ (allowed as $t > 1$): $m = t^{1/(t-1)}$. Every step reverses, so the equations are equivalent.

(b) With $t = 1 + \tfrac1k$ we have $t - 1 = \tfrac1k$, so $\tfrac{1}{t - 1} = k$ and $m = t^k = \left(1 + \tfrac1k\right)^k$. Then $n = tm = t^{k+1} = \left(1 + \tfrac1k\right)^{k+1}$.

(c) For $k = 1$: $t = 2$, $m = 2^1 = 2$ and $n = 2^2 = 4$. Check: $2^4 = 16 = 4^2$. For $k \ge 2$: the given bound puts $m$ strictly between 2 and 3, so $m$ is not an integer. Hence the only integer pair in the family is $(m, n) = (2, 4)$.

Comment: it can be shown that if $m$ and $n$ are integers then $t$ must have the form $1 + \tfrac1k$, so $(2, 4)$ is in fact the only solution in positive integers with $m < n$. The bound $\left(1 + \tfrac1k\right)^k < 3$ comes from the binomial expansion, each term $\binom{k}{r}\tfrac{1}{k^r}$ being at most $\tfrac{1}{r!}$, and $\sum \tfrac{1}{r!} < 1 + 1 + \tfrac12 + \tfrac14 + \cdots = 3$.
:::

# Common mistakes
- Writing $a^m + a^n = a^{m+n}$ or $(a + b)^n = a^n + b^n$. Neither is a law; factorise sums instead.
- Reading a negative index as a negative number: $2^{-3}$ is $\tfrac18$, not $-8$ or $-\tfrac18$.
- Multiplying base and index: $3^{-2} = -6$ or $4^{1/2} = 2$ "because half of 4 is 2". The second gives the right number for the wrong reason; $9^{1/2}$ is 3, not 4.5.
- Applying the root to only part of an expression: $(4x^6)^{1/2} = 2|x|^3$, not $4x^3$ or $2x^3$.
- Writing $\sqrt{a^2} = a$ for a possibly negative $a$. It is $|a|$.
- Using $(a^m)^n = a^{mn}$ with a negative base and a fractional index, as in the "proof" that $-1 = 1$.
- Forgetting that $u = a^x$ must be positive and so keeping a negative root of the hidden quadratic.
- Forgetting to reverse an inequality when the base is between 0 and 1.
- Missing negative solutions when counting intersections, such as the third solution of $2^x = x^2$.

# Exam technique
- Convert to prime bases first. It takes ten seconds and turns most questions into arithmetic on indices.
- When you see two powers of the same base with one index double the other ($4^x$ and $2^x$, $9^x$ and $3^x$, $e^{2x}$ and $e^x$), substitute immediately.
- To count solutions, check how many roots in $u$ are positive; each positive root gives exactly one $x$.
- For "which is largest", look for a common exponent before a common base; large exponents usually share a factor.
- If an option looks right, test the identity at $x = -1$ and $x = 0$ before choosing it. Paper 2 options are designed to fail there.
- There is no penalty for wrong answers. If you cannot finish, eliminate options using a quick numerical check and guess from the rest.

# Board notes
- TMUA: MM1.1 "laws of indices for all rational exponents", supported by GCSE items M2.7 and M4.2 on integer, fractional and negative powers. No calculator, no formula booklet.
- A level Mathematics (AQA 7357, Edexcel 9MA0, OCR H240): the same content appears in the first unit on algebra and functions, and is then used throughout calculus. A level mark schemes expect fractional indices to be written as roots or decimals only when asked; leave answers such as $\tfrac{1}{8}$ exact.
- Exponential equations needing logarithms ($2^x = 5$) are MM2 in the TMUA and a separate A level unit; this lesson only uses equations that reduce to a common base.
- Cambridge Computer Science interviews and Tripos questions assume complete fluency, especially with powers of 2.

# Connections
- Surds and rationalising: a surd is a power with index $\tfrac12$ (or $\tfrac1n$), and the surd rules are Laws 4 and 5 with that index.
- Exponentials and logarithms (MM2): $\log_a$ undoes $a^x$, and the logarithm laws are the index laws read backwards.
- Differentiation (MM6) and integration (MM7): $\dfrac{d}{dx} x^p = p x^{p-1}$ for rational $p$ needs you to write $\sqrt{x}$ as $x^{1/2}$ and $\dfrac{1}{x^2}$ as $x^{-2}$.
- Errors in proofs: applying a law with a negative base is one of the standard invalid steps, alongside squaring and dividing by zero.
- Computer Science: binary uses powers of 2; $2^{10} \approx 10^3$ is why a kibibyte is close to a kilobyte, and exponential growth is the language of algorithm running times.

# Summary
- For positive integer powers, $a^m a^n = a^{m+n}$, $a^m / a^n = a^{m-n}$, $(a^m)^n = a^{mn}$, $(ab)^n = a^n b^n$ and $(a/b)^n = a^n/b^n$, each proved by counting factors.
- $a^0 = 1$, $a^{-n} = 1/a^n$ and $a^{m/n} = \left(\sqrt[n]{a}\right)^m$ are forced by requiring the laws to keep working.
- Read $a^{m/n}$ as: denominator is the root, numerator the power, minus sign the reciprocal. Take the root first.
- The laws hold for all rational indices when the base is positive. With negative bases they can fail, and $\sqrt{a^2} = |a|$.
- For equations, use a common base; for hidden quadratics, substitute $u = a^x$ and reject $u \le 0$.
- For ordering, use a common exponent or a common base.

# Sources
- UAT-UK, *TMUA Content Specification*, MM1.1 (laws of indices for all rational exponents) and Section 1 Part 2 items M2.7, M2.11 and M4.2.
- UAT-UK, *Notes on Logic and Proof* (June 2025), for the language of counterexamples used in the section on where the laws break.
- UAT-UK TMUA preparation materials and past papers (esat-tmua.ac.uk/prepare), Paper 1 questions on indices and exponential equations, used for style only.
- STEP Support Programme (step.maths.org), Foundation modules on algebra, for the style of the stretch problem.
- Underground Mathematics (undergroundmathematics.org), resources on powers and exponentials.

# Retrieval
Q: Why must $a^0 = 1$ for $a \ne 0$?
A: Law 1 gives $a^0 \times a^n = a^n$; dividing by $a^n$ gives $a^0 = 1$.
Q: What does a negative index mean?
A: Reciprocal: $a^{-n} = 1/a^n$. It never makes the number negative.
Q: How do you read the index in $a^{m/n}$?
A: The denominator $n$ is the root, the numerator $m$ is the power; take the root first.
Q: Evaluate $27^{-2/3}$.
A: $\tfrac{1}{9}$.
Q: What is $\sqrt{a^2}$ for any real $a$?
A: $|a|$.
Q: For which bases do all the laws hold for every rational index?
A: Positive bases.
Q: Which step is invalid in $-1 = (-1)^{2/2} = ((-1)^2)^{1/2} = 1$?
A: Using $(a^m)^n = a^{mn}$ with a negative base and a fractional index.
Q: What substitution solves $4^x - 3 \cdot 2^x - 4 = 0$, and how many real roots are there?
A: $u = 2^x$; $u = 4$ or $u = -1$, and only $u = 4$ is allowed, so one root, $x = 2$.
Q: Which is bigger, $2^{30}$ or $3^{20}$?
A: $3^{20}$, since $2^{30} = 8^{10}$ and $3^{20} = 9^{10}$.
Q: How many real solutions has $2^x = x^2$?
A: Three: $x = 2$, $x = 4$ and one between $-1$ and $0$.

# Questions
::: q mcq d1 id=idx-01 sec=1 kind=detail
Which item of the TMUA content specification covers "laws of indices for all rational exponents"?
- [x] MM1.1
- [ ] MM2.1
- [ ] MM1.7
- [ ] Arg1
- [ ] MM6.1
--- explanation
MM1.1 is the first item of the algebra and functions section. MM2 is exponentials and logarithms, MM1.7 is functions as mappings, Arg1 is the logic of "if A then B", and MM6 is differentiation.
:::

::: q mcq d1 id=idx-02 sec=2
Which of the following is equal to $\dfrac{3^{n+2} - 3^n}{3^{n+1}}$ for every integer $n$?
- [ ] $3$
- [x] $\dfrac{8}{3}$
- [ ] $\dfrac{1}{3}$
- [ ] $3^{n}$
- [ ] $9$
- [ ] $\dfrac{3^{n+1}}{3}$
--- explanation
Factorise the numerator: $3^n(9 - 1) = 8 \cdot 3^n$. Divide by $3^{n+1} = 3 \cdot 3^n$ to get $\tfrac83$. The option $3$ comes from ignoring the $-3^n$ and dividing $3^{n+2}$ by $3^{n+1}$; $3^{n}$ and the last option keep a power of 3 that should cancel; $9$ treats $3^{n+2} \div 3^n$ as the whole calculation.
:::

::: q mcq d1 id=idx-03 sec=2 kind=detail
Which of these is a correct law for all positive real $a$, $b$ and positive integers $m$, $n$?
- [ ] $a^m + a^n = a^{m+n}$
- [ ] $(a + b)^n = a^n + b^n$
- [x] $(ab)^n = a^n b^n$
- [ ] $a^m b^n = (ab)^{m+n}$
- [ ] $(a^m)^n = a^{m+n}$
--- explanation
Law 4 is $(ab)^n = a^n b^n$. The first two are the two most common false "laws" (try $a = b = 1$, $m = 1$, $n = 2$). The fourth mixes bases and indices in a way no law allows. The last confuses Law 3 ($a^{mn}$) with Law 1.
:::

::: q numeric d1 id=idx-04 sec=3 answer=5.25 tol=0.001
Evaluate $\left(\tfrac{1}{4}\right)^{-1} + 4^{0} + 4^{-1}$ as a decimal.
--- explanation
$\left(\tfrac14\right)^{-1} = 4$, $4^0 = 1$ and $4^{-1} = \tfrac14$. The total is $5.25$.
:::

::: q mcq d1 id=idx-05 sec=3 kind=detail
The value of $2^{-3}$ is:
- [ ] $-8$
- [ ] $-\tfrac18$
- [x] $\tfrac18$
- [ ] $-6$
- [ ] $\tfrac16$
--- explanation
A negative index means reciprocal: $2^{-3} = \tfrac{1}{2^3} = \tfrac18$, which is positive. The options $-8$ and $-\tfrac18$ treat the minus sign as making the number negative; $-6$ and $\tfrac16$ multiply base and index.
:::

::: q mcq d2 id=idx-06 sec=3
Which of the following equals $\left(\tfrac{2}{3}\right)^{-3} \times \left(\tfrac{4}{9}\right)^{2}$?
- [ ] $\tfrac{8}{27}$
- [x] $\tfrac{2}{3}$
- [ ] $\tfrac{3}{2}$
- [ ] $\tfrac{16}{81}$
- [ ] $1$
- [ ] $\tfrac{4}{9}$
--- explanation
Write both as powers of $\tfrac23$: $\left(\tfrac23\right)^{-3}$ stays as it is, and $\left(\tfrac49\right)^2 = \left(\tfrac23\right)^4$. The product is $\left(\tfrac23\right)^{-3 + 4} = \tfrac23$. The option $\tfrac32$ comes from getting the sign of the total index wrong; $\tfrac{8}{27}$ forgets to flip the negative power; $1$ treats the indices as cancelling.
:::

::: q numeric d1 id=idx-07 sec=4 answer=0.111111 tol=0.0005
Evaluate $27^{-2/3}$, giving your answer as a decimal to at least 4 decimal places.
--- explanation
Cube root of 27 is 3, squared is 9, and the minus sign gives the reciprocal: $\tfrac19 \approx 0.1111$.
:::

::: q mcq d2 id=idx-08 sec=4
Which of the following is equal to $\left(\tfrac{16}{81}\right)^{-3/4}$?
- [ ] $\tfrac{8}{27}$
- [x] $\tfrac{27}{8}$
- [ ] $\tfrac{4}{9}$
- [ ] $-\tfrac{8}{27}$
- [ ] $\tfrac{64}{729}$
- [ ] $\tfrac{9}{4}$
--- explanation
Fourth roots: $\sqrt[4]{16} = 2$ and $\sqrt[4]{81} = 3$. Cubing gives $\tfrac{8}{27}$, and the negative index flips it to $\tfrac{27}{8}$. $\tfrac{8}{27}$ forgets the flip, $-\tfrac{8}{27}$ treats the minus as a negative sign, and $\tfrac49$, $\tfrac94$ take only a square root and stop.
:::

::: q mcq d2 id=idx-09 sec=4 kind=detail
Why is $a^{1/2}$ defined to be $\sqrt a$ (the positive square root) for $a > 0$?
- [x] Law 3 requires $(a^{1/2})^2 = a$, so $a^{1/2}$ is a square root of $a$, and the convention picks the positive one.
- [ ] Because $\tfrac12$ of $a$ is $\tfrac{a}{2}$ and that is close to $\sqrt a$.
- [ ] Law 1 forces $a^{1/2}$ to be negative, and we take the opposite.
- [ ] Because $a^{1/2} = a^{-2}$ by Law 2.
- [ ] It is an arbitrary choice with no connection to the laws.
--- explanation
The laws force $a^{1/2}$ to square to $a$; there are two such numbers, and the convention (stated in the TMUA specification) takes the non-negative root. The other options either confuse a power with a multiple or invent false relationships.
:::

::: q mcq d2 id=idx-10 sec=5
A student writes: "$-1 = (-1)^1 = (-1)^{2/2} = \left((-1)^2\right)^{1/2} = 1^{1/2} = 1$." Which step is invalid?
- [ ] $-1 = (-1)^1$
- [ ] $(-1)^1 = (-1)^{2/2}$
- [x] $(-1)^{2/2} = \left((-1)^2\right)^{1/2}$
- [ ] $\left((-1)^2\right)^{1/2} = 1^{1/2}$
- [ ] $1^{1/2} = 1$
--- explanation
The law $(a^m)^n = a^{mn}$ was only established for fractional indices when $a > 0$. Here it is applied with $a = -1$, and "square first then root" loses the sign. Every other step is a true statement of arithmetic.
:::

::: q mcq d2 id=idx-11 sec=5 kind=detail
For which real numbers $x$ is $\sqrt{x^2 - 6x + 9} = x - 3$?
- [ ] All real $x$
- [ ] $x = 3$ only
- [x] $x \ge 3$
- [ ] $x \le 3$
- [ ] $x > 3$
- [ ] No real $x$
--- explanation
$\sqrt{(x - 3)^2} = |x - 3|$, which equals $x - 3$ exactly when $x - 3 \ge 0$. "All real $x$" forgets the modulus; $x > 3$ wrongly excludes $x = 3$, where both sides are 0; $x \le 3$ describes where $|x - 3| = 3 - x$.
:::

::: q mcq d3 id=idx-12 sec=5
Which of the following statements is true for **every** real number $x$?
- [ ] $\left(x^6\right)^{1/2} = x^3$
- [x] $\left(x^6\right)^{1/3} = x^2$
- [ ] $\left(x^2\right)^{1/2} = x$
- [ ] $\left(x^{1/2}\right)^2 = x$
- [ ] $\left(x^4\right)^{1/4} = x$
--- explanation
$x^6 = (x^2)^3$, and the real cube root of a cube is the original number, here $x^2$. The first, third and fifth fail at $x = -1$ (the left sides are $1$, the right sides $-1$). The fourth is undefined for negative $x$, so it is not true for every real $x$.
:::

::: q mcq d1 id=idx-13 sec=6
Solve $4^{x+1} = 8^x$.
- [ ] $x = 1$
- [x] $x = 2$
- [ ] $x = \tfrac23$
- [ ] $x = 4$
- [ ] $x = -2$
--- explanation
$2^{2x + 2} = 2^{3x}$, so $2x + 2 = 3x$ and $x = 2$. Check: $4^3 = 64 = 8^2$. $x = 1$ comes from the slip $4^{x+1} = 2^{2x+1}$, and checking it gives $16 \ne 8$; $x = \tfrac23$ solves $2x = 3x - \tfrac23$-style slips in the index arithmetic, and substituting it shows $4^{5/3} \ne 8^{2/3} = 4$.
:::

::: q mcq d2 id=idx-14 sec=6
How many real solutions does $4^x - 3 \cdot 2^x - 4 = 0$ have?
- [ ] 0
- [x] 1
- [ ] 2
- [ ] 3
- [ ] 4
--- explanation
With $u = 2^x$: $u^2 - 3u - 4 = 0$, so $(u - 4)(u + 1) = 0$. Since $2^x > 0$, only $u = 4$ is allowed, giving $x = 2$. Answering 2 forgets that $u = -1$ is impossible.
:::

::: q numeric d2 id=idx-15 sec=6 kind=detail answer=36 tol=0
For which value of $c$ does $9^x - 12 \cdot 3^x + c = 0$ have exactly one real solution with a repeated root in $u = 3^x$? (This is the value at which the two roots in the lesson's interactive plot merge.)
--- explanation
In $u$: $u^2 - 12u + c = 0$ has a repeated root when the discriminant $144 - 4c = 0$, so $c = 36$. The repeated root is $u = 6 > 0$, giving one real $x$.
:::

::: q mcq d2 id=idx-16 sec=6
Find the set of real $x$ for which $\left(\tfrac12\right)^x > \tfrac18$.
- [ ] $x > 3$
- [x] $x < 3$
- [ ] $x > -3$
- [ ] $x < -3$
- [ ] $x \ne 3$
--- explanation
$\left(\tfrac12\right)^x > \left(\tfrac12\right)^3$, and $y = \left(\tfrac12\right)^x$ is decreasing, so the inequality between indices reverses: $x < 3$. Equivalently $2^{-x} > 2^{-3}$ gives $-x > -3$. $x > 3$ forgets the reversal; the options with $-3$ mis-handle the sign.
:::

::: q mcq d2 id=idx-17 sec=7
How many real solutions does $2^x = x^2$ have?
- [ ] 1
- [ ] 2
- [x] 3
- [ ] 4
- [ ] Infinitely many
--- explanation
$x = 2$ and $x = 4$ are solutions. There is also one between $-1$ and $0$: at $x = -1$, $2^{-1} = \tfrac12 < 1$; at $x = 0$, $1 > 0$; by continuity the graphs cross. For $x < -1$ the parabola is above $1$ and grows while $2^x < \tfrac12$, so there are no more negative solutions, and for $x > 4$ the exponential stays above. Answering 2 misses the negative root.
:::

::: q mcq d1 id=idx-18 sec=7 kind=detail
Which statement about the graph of $y = a^x$ with $0 < a < 1$ is **false**?
- [ ] It passes through $(0, 1)$.
- [ ] It lies entirely above the x-axis.
- [ ] It is the reflection of $y = \left(\tfrac1a\right)^x$ in the y-axis.
- [x] It is increasing.
- [ ] The x-axis is an asymptote.
--- explanation
For $0 < a < 1$ the function is decreasing (for example $\left(\tfrac12\right)^x$ halves at each step to the right). All other statements hold for every positive base $a \ne 1$.
:::

::: q mcq d2 id=idx-19 sec=8
Which of the following is the largest?
- [ ] $\sqrt{2}$
- [x] $\sqrt[3]{3}$
- [ ] $\sqrt[5]{5}$
- [ ] $\sqrt[6]{6}$
- [ ] They are all equal.
--- explanation
Raise each to the 30th power: $2^{15} = 32768$, $3^{10} = 59049$, $5^6 = 15625$, $6^5 = 7776$. Since raising positive numbers to a positive power preserves order, $\sqrt[3]{3}$ is largest.
:::

::: q mcq d2 id=idx-20 sec=8
How many digits does $4^{10} \times 5^{25}$ have when written out in full?
- [ ] 20
- [ ] 21
- [ ] 23
- [x] 24
- [ ] 25
- [ ] 35
--- explanation
$4^{10} \times 5^{25} = 2^{20} \times 5^{25} = 10^{20} \times 5^5 = 3125 \times 10^{20}$: four digits then twenty zeros, 24 digits. 20 forgets the factor $5^5$; 25 treats $5^5$ as having five digits.
:::

::: q mcq d1 id=idx-21 sec=10 kind=detail
In a hidden quadratic such as $9^x - 12 \cdot 3^x + 27 = 0$ with $u = 3^x$, which roots for $u$ must be rejected before solving for $x$?
- [ ] Roots that are not integers
- [x] Roots that are zero or negative
- [ ] Roots greater than 1
- [ ] Roots that are not powers of 3
- [ ] No roots are ever rejected
--- explanation
$3^x > 0$ for all real $x$, so a root $u \le 0$ gives no solution. Non-integer positive roots are fine (they give logarithms, an MM2 topic); roots that are not exact powers of 3 still give a real $x$.
:::

::: q mcq d2 id=idx-22 sec=11 kind=detail
In the worked example on $\left(x^2 - 3x + 1\right)^{x + 4} = 1$, why was $x = 1$ rejected?
- [ ] The base is 0 at $x = 1$.
- [ ] The exponent is 0 at $x = 1$.
- [x] The base is $-1$ and the exponent is 5, which is odd, so the power is $-1$.
- [ ] The expression is undefined at $x = 1$.
- [ ] It was not rejected; it is a solution.
--- explanation
At $x = 1$ the base is $1 - 3 + 1 = -1$ and the exponent is $5$, so the power is $(-1)^5 = -1 \ne 1$. The four solutions are $-4, 0, 2, 3$.
:::

::: q numeric d2 id=idx-23 sec=11 answer=3 tol=0
Given $2^a = 3$, $3^b = 5$ and $5^c = 8$, find $abc$.
--- explanation
$8 = 5^c = (3^b)^c = ((2^a)^b)^c = 2^{abc}$, so $abc = 3$.
:::

::: q mcq d3 id=idx-24 sec=8
Put $2^{100}$, $3^{60}$, $5^{40}$ and $10^{30}$ in increasing order.
- [ ] $2^{100} < 3^{60} < 5^{40} < 10^{30}$
- [x] $5^{40} < 3^{60} < 10^{30} < 2^{100}$
- [ ] $5^{40} < 10^{30} < 3^{60} < 2^{100}$
- [ ] $3^{60} < 5^{40} < 2^{100} < 10^{30}$
- [ ] $10^{30} < 2^{100} < 3^{60} < 5^{40}$
--- explanation
As 10th powers the bases are $1024$, $729$, $625$ and $1000$. The order of the bases gives the order of the numbers. The trap is placing $10^{30}$ above $2^{100}$, which forgets that $2^{10} = 1024 > 1000$.
:::

::: q written d2 id=idx-25 sec=3 marks=3
Using only the law $a^m \times a^n = a^{m+n}$, show that for $a \ne 0$ and a positive integer $n$, the only sensible definitions are $a^0 = 1$ and $a^{-n} = \dfrac{1}{a^n}$.
--- markscheme
- M1 Applies the law with indices $0$ and $n$: $a^0 \times a^n = a^n$.
- A1 Divides by $a^n \ne 0$ (stating why this is allowed) to obtain $a^0 = 1$.
- A1 Applies the law with indices $n$ and $-n$: $a^n \times a^{-n} = a^0 = 1$, so $a^{-n} = \dfrac{1}{a^n}$.
--- model
If the law is to hold with index 0, then $a^0 \times a^n = a^{0 + n} = a^n$. Since $a \ne 0$, $a^n \ne 0$, so we may divide both sides by $a^n$ to get $a^0 = 1$. If the law is to hold with indices $n$ and $-n$, then $a^n \times a^{-n} = a^0 = 1$, so $a^{-n}$ is the reciprocal of $a^n$: $a^{-n} = \dfrac{1}{a^n}$.
--- explanation
The point is that these are not new rules: they are the only values consistent with Law 1. The condition $a \ne 0$ is used when dividing.
:::

::: q written d3 id=idx-26 sec=6 marks=5
Find all real solutions of $2^{2x+1} - 9 \cdot 2^x + 4 = 0$, showing your reasoning.
--- markscheme
- M1 Writes $2^{2x+1} = 2 \cdot (2^x)^2$.
- M1 Substitutes $u = 2^x$ to obtain $2u^2 - 9u + 4 = 0$.
- A1 Factorises to $(2u - 1)(u - 4) = 0$, so $u = \tfrac12$ or $u = 4$.
- B1 Notes both values are positive, so both are allowed.
- A1 Obtains $x = -1$ and $x = 2$.
--- model
$2^{2x+1} = 2 \cdot 2^{2x} = 2(2^x)^2$. Let $u = 2^x > 0$. Then $2u^2 - 9u + 4 = 0$, which factorises as $(2u - 1)(u - 4) = 0$. So $u = \tfrac12$ or $u = 4$; both are positive. $2^x = \tfrac12 = 2^{-1}$ gives $x = -1$, and $2^x = 4 = 2^2$ gives $x = 2$. Since $2^x$ is one-to-one, these are the only solutions.
--- explanation
Check: at $x = -1$, $2^{-1} - 9 \cdot \tfrac12 + 4 = \tfrac12 - \tfrac92 + 4 = 0$. At $x = 2$, $32 - 36 + 4 = 0$.
:::

::: q written d3 id=idx-27 sec=5 marks=4
(a) Give a counterexample to the claim "for all real $x$, $\left(x^2\right)^{1/2} = x$".
(b) State the correct identity for $\left(x^2\right)^{1/2}$, and hence solve $\sqrt{(2x - 1)^2} = 3$.
--- markscheme
- B1 Gives a negative value, for example $x = -2$, and shows the left side is $2$ while the right is $-2$.
- B1 States $\left(x^2\right)^{1/2} = |x|$.
- M1 Writes the equation as $|2x - 1| = 3$, so $2x - 1 = 3$ or $2x - 1 = -3$.
- A1 Obtains $x = 2$ or $x = -1$.
--- model
(a) Take $x = -2$: $\left((-2)^2\right)^{1/2} = 4^{1/2} = 2$, but $x = -2$, so the claim is false.
(b) $\left(x^2\right)^{1/2} = |x|$ for all real $x$. So the equation is $|2x - 1| = 3$, giving $2x - 1 = 3$ or $2x - 1 = -3$, so $x = 2$ or $x = -1$.
--- explanation
Replacing $\sqrt{(2x - 1)^2}$ by $2x - 1$ would lose the solution $x = -1$.
:::

::: q mcq d2 id=idx-28 sec=9
Which of the following is equal to $\dfrac{(2\sqrt{x})^3}{x^2}$ for $x > 0$?
- [ ] $2x^{-1/2}$
- [x] $8x^{-1/2}$
- [ ] $8x^{1/2}$
- [ ] $6x^{-1/2}$
- [ ] $8x^{-1}$
- [ ] $2x^{3/2}$
--- explanation
$(2\sqrt x)^3 = 2^3 x^{3/2} = 8x^{3/2}$, and dividing by $x^2$ subtracts 2 from the index: $8x^{-1/2}$. $2x^{-1/2}$ forgets to cube the coefficient, $6x^{-1/2}$ multiplies 2 by 3 instead of cubing, and $8x^{1/2}$ adds instead of subtracting.
:::

::: q mcq d2 id=idx-29 sec=9 kind=detail
Write $\dfrac{\sqrt[3]{x^2} \times x^{-1}}{\sqrt{x}}$ (for $x > 0$) as a single power of $x$.
- [ ] $x^{-1/6}$
- [x] $x^{-5/6}$
- [ ] $x^{1/6}$
- [ ] $x^{-1/3}$
- [ ] $x^{-7/6}$
--- explanation
$\sqrt[3]{x^2} = x^{2/3}$ and $\sqrt x = x^{1/2}$. The index is $\tfrac23 - 1 - \tfrac12 = \tfrac{4 - 6 - 3}{6} = -\tfrac56$. $x^{1/6}$ forgets the $x^{-1}$; $x^{-1/6}$ adds the $\tfrac12$ instead of subtracting.
:::
