---
id: tmua.paper-2-errors-in-proofs.inequalities-multiplying-squaring-applying-functions
title: Inequalities: multiplying, squaring, applying functions
version: 1
updated: 2026-12-29
minutes: 120
---
# Objectives
- State the order rules for real numbers and prove from them every inequality manoeuvre you use, including why multiplying by a negative number reverses the sign.
- Clear fractions and divide in inequalities correctly when the sign of the multiplier is unknown, by splitting into cases or by multiplying by a square.
- State and prove exactly when squaring, taking square roots, taking reciprocals and raising to powers preserve, reverse or destroy an inequality.
- Decide whether applying a function to both sides of an inequality is valid, using monotonicity on an interval, and handle logarithms, exponentials and trigonometric functions.
- Know which ways of combining two inequalities are valid (adding, multiplying positives) and which are not (subtracting, dividing).
- Find the first invalid step in a purported proof or solution involving inequalities, and judge whether a backwards argument is reversible.

# Prerequisites
- Identifying errors in purported proofs, Dividing by zero and cancelling, and Squaring equations and extra solutions (in particular the ideas of a one-way step and of checking candidates).
- Solving linear and quadratic inequalities, including sketching a quadratic to read off where it is positive.
- The graphs of $y = \ln x$, $y = e^x$, $y = \frac1x$ and $y = \cos x$.

# Why inequalities are not equations
The *TMUA Notes on Logic and Proof* have a section headed "Common errors in proofs". Right after the material on squaring equations comes a warning about inequalities. Students, the Notes say, naturally assume that inequalities behave the same way as equals signs, and they do not. The Notes then give three tiny examples, and between them they contain this entire lesson.

1. **Squaring.** $-5 < 4$ is true. Squaring both sides gives $25 < 16$, which is false.
2. **Multiplying by a negative number.** $1 < 2$ is true. Multiplying both sides by $-1$ gives $-1 < -2$, which is false.
3. **Applying a function.** $\frac{\pi}{4} < \frac{\pi}{3}$ is true. Taking the cosine of both sides gives $\frac{\sqrt2}{2} < \frac12$, which is false (since $\frac{\sqrt2}{2} \approx 0.707$).

Each of these is a move that is perfectly safe for equations. If $a = b$, then $a^2 = b^2$, and $-a = -b$, and $\cos a = \cos b$. For an equation, "do the same thing to both sides" is always a valid forward step, because both sides are the same number, and any function sends the same number to the same output. The only danger with equations is going backwards, which the last two lessons were about.

An inequality compares two **different** numbers. When you apply an operation to both, there is no reason in general why the outputs should be in the same order as the inputs. Some operations keep the order (adding 7, multiplying by 3, cubing, taking logarithms of positive numbers). Some reverse it (multiplying by $-2$, taking reciprocals of positive numbers). And some do neither in a predictable way (squaring numbers of mixed sign, taking the cosine of numbers spread across a whole period). So with inequalities, even the **forward** step needs justification.

That is the logical core of the lesson. Every step in an argument with inequalities is an implication, "if this inequality holds, then that one holds", and each implication must be backed by a rule. The rules are few, they have conditions, and nearly every error in this topic is the use of a rule without checking its condition.

Where it is examined:

- **TMUA Paper 2**: a purported solution of an inequality, or a purported proof of one, laid out in numbered lines. You choose the first line that is wrong, or the description that fits the error, or the set the solution wrongly includes or excludes.
- **TMUA Paper 2**: "which of these deductions is valid" questions. You are given conditions on $a$ and $b$ (often "$a < b$" with some sign information) and several conclusions, and must decide which must follow.
- **TMUA Paper 1**: solving inequalities with fractions, exponentials and logarithms, where the candidate who multiplies by an expression of unknown sign, or divides by $\ln \frac12$, gets the wrong set or the wrong integer.

There is also a reason beyond the exam. In Cambridge Computer Science you will spend a lot of time bounding things: running times, error probabilities, approximation ratios. Every one of those arguments is a chain of inequalities, and the classic bugs in such chains are exactly the three in the Notes. An algorithm analyst who divides by a logarithm of a number less than 1 without reversing the sign is the same student who writes $-1 < -2$.

Pause and predict: is "$x < 3$, so $\frac{1}{x} > \frac13$" valid? (No. It holds for $0 < x < 3$, but $x = -1$ gives $\frac1x = -1$, which is not greater than $\frac13$. Reciprocals reverse the order only when both numbers have the same sign.)

# The rules you are allowed to use
To know which steps are valid, you need to know what the rules actually are. The real numbers come with an ordering, and everything about inequalities follows from four basic properties. You can take these as the ground rules; everything else in this lesson is proved from them.

**The order rules.** For all real numbers $a$, $b$, $c$:

- **(O1) Trichotomy.** Exactly one of $a < b$, $a = b$, $a > b$ is true.
- **(O2) Transitivity.** If $a < b$ and $b < c$, then $a < c$.
- **(O3) Adding.** If $a < b$, then $a + c < b + c$.
- **(O4) Multiplying by a positive.** If $a < b$ and $c > 0$, then $ac < bc$.

Here $a > b$ means the same as $b < a$, and $a \le b$ means "$a < b$ or $a = b$".

Notice what is **not** on the list: there is no rule for multiplying by a negative number, none for squaring, none for applying functions. Those are not free. They are theorems, and each comes with a condition.

**A useful reformulation.** By (O3), adding $-a$ to both sides, $a < b$ is equivalent to $0 < b - a$. So an inequality between $a$ and $b$ is a statement about the **sign of the difference** $b - a$. This is the single best tool for proving inequality facts: to show $a < b$, show $b - a$ is positive. Many errors vanish when you work with differences, because a sign is something you can check.

**Theorem 1 (multiplying by a negative reverses the inequality).** If $a < b$ and $c < 0$, then $ac > bc$.

*Proof.* From $a < b$ we get $b - a > 0$. From $c < 0$ we get $-c > 0$ (add $-c$ to both sides of $c < 0$ using (O3)). By (O4), the product of two positive numbers is positive: $(b - a)(-c) > 0 \times (-c) = 0$. Expanding, $ac - bc > 0$, so $ac > bc$. $\square$

So multiplying by a negative number does not destroy the information in the inequality; it flips it. The Notes' example is the case $c = -1$: from $1 < 2$ the correct deduction is $-1 > -2$.

**Theorem 2 (multiplying by zero).** If $a < b$ and $c = 0$, then $ac = bc$.

This is trivial, but it matters: multiplying by zero turns a strict inequality into an equation and throws away all the information. If the multiplier might be zero, you cannot conclude a strict inequality. This links straight back to the lesson on dividing by zero.

**Theorem 3 (dividing).** Dividing by $c$ is multiplying by $\frac1c$, and $\frac1c$ has the same sign as $c$ (because $c \times \frac1c = 1 > 0$, and the product of two numbers is positive only when they have the same sign). So dividing by a positive number keeps the inequality, and dividing by a negative number reverses it. Dividing by zero is not defined at all.

**Theorem 4 (non-zero squares are positive).** If $x \ne 0$, then $x^2 > 0$.

*Proof.* If $x > 0$, then by (O4) with $c = x$, $x \cdot x > 0 \cdot x = 0$. If $x < 0$, then by Theorem 1 with $c = x$, from $x < 0$ we get $x \cdot x > 0 \cdot x = 0$. By trichotomy these are the only cases. $\square$

Theorem 4 is the reason that "multiply both sides by a square" is such a useful trick: a square of a non-zero number is positive whatever the sign of the number itself, so multiplying by it keeps the inequality, and you never need to know the original sign.

**Non-strict inequalities.** Every rule above also works with $\le$ in place of $<$, with one change: in (O4), multiplying $a \le b$ by $c \ge 0$ gives $ac \le bc$. If $c$ could be 0, you only get $\le$, never $<$. A common slip is to multiply a strict inequality by something that is only known to be non-negative, and keep the strict sign.

**The two-way question.** Is each rule reversible? Adding $c$ is undone by adding $-c$, so (O3) is an equivalence: $a < b \iff a + c < b + c$. Multiplying by $c > 0$ is undone by multiplying by $\frac1c > 0$, so for $c > 0$, $a < b \iff ac < bc$. Multiplying by $c < 0$ is also reversible, as long as you flip the sign both times: $a < b \iff ac > bc$. Multiplying by $c = 0$ is not reversible: $ac = bc$ tells you nothing about $a$ and $b$.

Pause and predict: if $a < b$, what can you say about $3 - 2a$ and $3 - 2b$? (Multiply by $-2$: $-2a > -2b$. Add 3: $3 - 2a > 3 - 2b$.)

# Multiplying and dividing by expressions of unknown sign
In practice, nobody multiplies by $-1$ by mistake. The real error is multiplying by an **expression** such as $x - 2$, whose sign depends on $x$. The Notes end their inequality material with an exercise of exactly this type: may one deduce $x + 2 < 5(2x + 7)$ from $\frac{x + 2}{2x + 7} < 5$? The answer is no, not in general, and seeing why is the main skill of this section.

**The error.** Consider the inequality
$$\frac{x}{x - 2} > 3.$$
A tempting "solution": multiply both sides by $x - 2$ to get $x > 3x - 6$, so $6 > 2x$, so $x < 3$. This is wrong. Test $x = 0$: the left side is $\frac{0}{-2} = 0$, which is not greater than 3. Test $x = 2$: the left side is not even defined.

What went wrong is that multiplying by $x - 2$ uses (O4), which needs $x - 2 > 0$. For $x < 2$, the multiplier is negative, and by Theorem 1 the inequality should have flipped. At $x = 2$ the multiplier is zero, and the original expression does not exist.

**Method 1: split into cases.** The sign of $x - 2$ is known on each side of 2.

- **Case $x > 2$.** Then $x - 2 > 0$, so multiplying keeps the sign: $x > 3x - 6$, so $x < 3$. Combined with the case condition: $2 < x < 3$.
- **Case $x < 2$.** Then $x - 2 < 0$, so multiplying reverses the sign: $x < 3x - 6$, so $x > 3$. This contradicts $x < 2$, so there are no solutions in this case.
- **$x = 2$** is excluded because the expression is undefined.

So the solution set is $2 < x < 3$. Check with $x = 2.5$: $\frac{2.5}{0.5} = 5 > 3$. Good. And $x = 3$ gives exactly 3, so the endpoint 3 is excluded, as it should be for a strict inequality.

**Method 2: multiply by the square.** By Theorem 4, $(x - 2)^2 > 0$ for every $x \ne 2$. Multiplying by it keeps the inequality, with no cases:
$$\frac{x}{x - 2} > 3 \iff x(x - 2) > 3(x - 2)^2 \quad (x \ne 2).$$
Now bring everything to one side and factorise, keeping the factor $x - 2$ rather than expanding blindly:
$$x(x - 2) - 3(x - 2)^2 > 0 \iff (x - 2)\big(x - 3(x - 2)\big) > 0 \iff (x - 2)(6 - 2x) > 0.$$
The product of $(x - 2)$ and $(6 - 2x)$ is positive exactly when they have the same sign. The roots are 2 and 3, and the quadratic $(x - 2)(6 - 2x)$ has negative leading coefficient, so it is positive between its roots: $2 < x < 3$. Same answer.

**Method 3: subtract and combine.** Bring everything to one side as a single fraction and study its sign:
$$\frac{x}{x - 2} - 3 = \frac{x - 3(x - 2)}{x - 2} = \frac{6 - 2x}{x - 2} > 0.$$
A quotient is positive exactly when numerator and denominator have the same sign; a sign table with the critical values 2 and 3 gives $2 < x < 3$. This method is the safest of all, because it never multiplies by anything; it only asks for the sign of a fraction.

All three methods are correct. Method 2 is often fastest in a timed paper; Method 3 is the one to fall back on when you are unsure.

**Picture it.** The number line below shows two conditions. A is the true inequality; B is what the faulty solution claims.

::: viz numberline from=-4 to=6 int=no x=0 | A is the inequality x/(x - 2) > 3 and B is the faulty answer x < 3. Drag x to 0, then to -2: B holds but A fails, so the faulty solution includes values it should not. Now drag x into the gap between 2 and 3, for example 2.5: here both hold. The true solution set is only the interval from 2 to 3.
A: x/(x - 2) > 3
B: x < 3
:::

The faulty method did not merely produce a slightly wrong set. It produced a set ($x < 3$) that contains the right one ($2 < x < 3$) together with a lot of rubbish ($x < 2$), plus a point where the expression is undefined. This pattern, a "solution" that wrongly includes a region on the other side of a critical value, is the signature of multiplying by an expression of unknown sign.

**The Notes' exercise, done properly.** From $\frac{x + 2}{2x + 7} < 5$, the naive step gives $x + 2 < 10x + 35$, so $9x > -33$, so $x > -\frac{11}{3}$. Now do it correctly by Method 3:
$$\frac{x + 2}{2x + 7} - 5 = \frac{x + 2 - 10x - 35}{2x + 7} = \frac{-9x - 33}{2x + 7} < 0 \iff \frac{9x + 33}{2x + 7} > 0.$$
The critical values are $-\frac{11}{3} \approx -3.667$ and $-\frac72 = -3.5$. The fraction is positive when both parts are positive ($x > -3.5$) or both negative ($x < -\frac{11}{3}$). So the true solution set is
$$x < -\tfrac{11}{3} \quad \text{or} \quad x > -\tfrac{7}{2}.$$
Compare with the naive answer $x > -\frac{11}{3}$. The naive answer is wrong in **both** directions. It wrongly **includes** $-\frac{11}{3} < x < -\frac72$ (try $x = -3.6$: the denominator is $-0.2$, the numerator is $-1.6$, the fraction is $8$, not less than 5). And it wrongly **excludes** $x < -\frac{11}{3}$ (try $x = -4$: the fraction is $\frac{-2}{-1} = 2$, which is less than 5). So the deduction $\frac{x+2}{2x+7} < 5 \Rightarrow x + 2 < 5(2x + 7)$ is valid exactly when $2x + 7 > 0$, which is the condition the Notes want you to spot.

**Dividing by a variable.** The same problem arises when dividing. "Since $xy > x$, we have $y > 1$" is valid only if $x > 0$. If $x < 0$, the correct deduction is $y < 1$; if $x = 0$, the hypothesis $0 > 0$ is false anyway. Watch especially for division by a quantity that is "obviously" positive but is not: $\ln x$ for $0 < x < 1$, $\cos x$ for $x$ just beyond $\frac{\pi}{2}$, $a - b$ when you have not been told $a > b$, and $\sin \theta$ when $\theta$ might be in the third or fourth quadrant.

Pause and predict: a solution says "$\frac{1}{x} < 2$, so $1 < 2x$, so $x > \frac12$." What does it wrongly exclude? (All $x < 0$: for example $x = -1$ gives $\frac1x = -1 < 2$. The correct solution set is $x < 0$ or $x > \frac12$.)

# Squaring, powers, roots and reciprocals
The Notes' first example was squaring: $-5 < 4$ but $25 > 16$. Here is the full story, proved.

**Theorem 5 (squaring non-negative numbers).** If $0 \le a < b$, then $a^2 < b^2$.

*Proof.* $b^2 - a^2 = (b - a)(b + a)$. Here $b - a > 0$ because $a < b$, and $b + a > 0$ because $b > a \ge 0$ makes $b > 0$ and $a \ge 0$. A product of two positive numbers is positive, so $b^2 - a^2 > 0$. $\square$

**Theorem 6 (squaring non-positive numbers reverses).** If $a < b \le 0$, then $a^2 > b^2$.

*Proof.* Same factorisation: $b - a > 0$, but now $b + a < 0$ (since $a < b \le 0$ makes $a < 0$). So $(b - a)(b + a) < 0$, that is $b^2 < a^2$. $\square$

For example $-5 < -2$ and $25 > 4$.

**Mixed signs: no conclusion.** If $a < 0 < b$, anything can happen to the squares:

- $-5 < 4$ gives $25 > 16$ (order reversed);
- $-2 < 3$ gives $4 < 9$ (order kept);
- $-3 < 3$ gives $9 = 9$ (order destroyed).

The factorisation shows why. The sign of $b^2 - a^2 = (b - a)(b + a)$ is the sign of $b + a$, which compares the **sizes** $|a|$ and $|b|$, not the original order.

That observation gives the cleanest summary of squaring:
$$a^2 < b^2 \iff |a| < |b|.$$
*Proof.* $|a|$ and $|b|$ are non-negative, $|a|^2 = a^2$ and $|b|^2 = b^2$, so by Theorem 5 and its converse (below) applied to $|a|$ and $|b|$, $|a| < |b| \iff |a|^2 < |b|^2$. $\square$

Squaring compares distances from zero. It respects the original order only when both numbers are on the same side of zero, and then it keeps the order on the right side and reverses it on the left.

**Is Theorem 5 reversible?** Yes, for non-negative numbers: if $a, b \ge 0$ and $a^2 < b^2$, then $a < b$. *Proof by contrapositive.* Suppose $a \ge b$, with $a, b \ge 0$. If $a = b$ then $a^2 = b^2$; if $a > b \ge 0$ then $a^2 > b^2$ by Theorem 5. Either way $a^2 \ge b^2$, so $a^2 < b^2$ is false. $\square$ So for non-negative numbers, squaring is an equivalence, which is why it is a legitimate tool in proofs about positive quantities (lengths, square roots, absolute values).

**Square roots.** Since $\sqrt{\phantom{x}}$ only accepts non-negative inputs and returns non-negative outputs, the reverse of Theorem 5 says: for $0 \le a < b$, $\sqrt a < \sqrt b$. Taking square roots is always order-preserving where it is defined. The error is in the other direction: "$x^2 < 9$, so $x < 3$" is a true but **incomplete** deduction, because the correct equivalent is $-3 < x < 3$; and "$x^2 > 9$, so $x > 3$" is **invalid**, because $x = -4$ satisfies the hypothesis but not the conclusion. The correct statement is $x^2 > 9 \iff (x > 3 \text{ or } x < -3)$. In general $x^2 < k \iff |x| < \sqrt k$ and $x^2 > k \iff |x| > \sqrt k$, for $k > 0$.

**Other powers.** The Notes ask: for which positive integers $n$ is it true that $x < y$ always implies $x^n < y^n$? The answer is: exactly the odd $n$.

- **Odd $n$ works.** For $n = 3$: $y^3 - x^3 = (y - x)(x^2 + xy + y^2)$, and $x^2 + xy + y^2 = \left(x + \frac y2\right)^2 + \frac{3y^2}{4}$, a sum of squares that is zero only if $y = 0$ and then $x = 0$. If $x < y$ they are not both zero, so the second factor is positive and $y^3 > x^3$. For a general odd $n$: if $0 \le x < y$, repeated use of (O4) gives $x^n < y^n$; if $x < y \le 0$, then $0 \le -y < -x$, so $(-y)^n < (-x)^n$, and since $n$ is odd this is $-y^n < -x^n$, so $x^n < y^n$; if $x < 0 < y$, then $x^n < 0 < y^n$ because odd powers keep the sign.
- **Even $n$ fails.** Take $x = -2$, $y = 1$: $x < y$ but $x^n = 2^n > 1 = y^n$. The same counterexample works for every even $n$.

So odd powers behave like cubing (always order-preserving), and even powers behave like squaring (order-preserving only on $[0, \infty)$).

**The picture.** The square function is decreasing on the left of zero and increasing on the right. Set two numbers $a$ and $b$ with the sliders, and compare the heights $a^2$ and $b^2$.

::: viz plot x=-5:5 y=-1:26 | The parabola y = x^2 with two horizontal lines at heights a^2 and b^2. Set a = -5 and b = 4: a < b, yet the line for a^2 = 25 sits above the line for b^2 = 16, the Notes' example. Now move both a and b to positive values with a < b and watch the order of the lines agree with the order of a and b. Finally set a = -3, b = 3: the lines coincide. Squaring follows distance from zero, not order.
y = x^2
y = a^2
y = b^2
param a = -5 [-5, 5]
param b = 4 [-5, 5]
:::

**Reciprocals.** For non-zero $a$ and $b$,
$$\frac1a - \frac1b = \frac{b - a}{ab}.$$
If $a < b$, the numerator $b - a$ is positive, so the sign of the difference is the sign of $ab$.

- If $a$ and $b$ have the **same sign**, $ab > 0$, so $\frac1a > \frac1b$: taking reciprocals **reverses** the order. Examples: $2 < 5$ gives $\frac12 > \frac15$; $-5 < -2$ gives $-\frac15 > -\frac12$.
- If $a < 0 < b$, then $ab < 0$, so $\frac1a < \frac1b$: the order is **kept**, simply because $\frac1a$ is negative and $\frac1b$ is positive.

So "$a < b \Rightarrow \frac1a > \frac1b$" is valid only when $a$ and $b$ are known to have the same sign. This is the reciprocal error, and it is one of the most common in TMUA solutions.

Pause and predict: true or false, for all real $a, b$: if $a < b < 0$ then $a^3 < b^3$ and $a^2 > b^2$ and $\frac1a > \frac1b$? (All three are true: odd powers preserve, squaring reverses for non-positive numbers, and reciprocals reverse when the signs agree.)

# Applying a function to both sides
Squaring, cubing, square-rooting and taking reciprocals are all special cases of one question: if $a < b$ and $f$ is a function, what can you say about $f(a)$ and $f(b)$? The Notes ask exactly this: what properties does a function $f$ need so that $x < y$ implies $f(x) < f(y)$?

**Definitions.** Let $I$ be an interval.

- $f$ is **strictly increasing** on $I$ if for all $a, b \in I$, $a < b \Rightarrow f(a) < f(b)$.
- $f$ is **strictly decreasing** on $I$ if for all $a, b \in I$, $a < b \Rightarrow f(a) > f(b)$.
- $f$ is **increasing** (sometimes "non-decreasing") on $I$ if $a < b \Rightarrow f(a) \le f(b)$.

So the answer to the Notes' question is, by definition: $f$ must be strictly increasing on a set containing both numbers. That sounds circular, but it is exactly the point. Applying $f$ to an inequality is valid precisely when you can justify that $f$ is strictly increasing on the relevant interval, and it reverses the inequality precisely when $f$ is strictly decreasing there. If $f$ is neither on an interval containing both numbers, you can conclude nothing.

**Theorem 7 (strictly increasing functions give an equivalence).** If $f$ is strictly increasing on $I$ and $a, b \in I$, then $a < b \iff f(a) < f(b)$.

*Proof.* The forward direction is the definition. For the backward direction, use the contrapositive: suppose $a \ge b$. If $a = b$ then $f(a) = f(b)$; if $a > b$ then $f(a) > f(b)$ by the definition (with the roles swapped). Either way $f(a) \ge f(b)$, so $f(a) < f(b)$ is false. $\square$

Theorem 7 is what makes "take logs of both sides" a two-way step for positive numbers, and it is why a correct solution of an inequality can pass through such a step and still say "$\iff$".

**How to know a function is strictly increasing.** Three routes, all in the TMUA specification:

1. **Algebraically**, by the sign of $f(b) - f(a)$, as we did for $x^2$, $x^3$ and $\frac1x$.
2. **From the graph**, for the standard functions you know: $e^x$ is strictly increasing on all of $\mathbb{R}$; $\ln x$ is strictly increasing on $(0, \infty)$; $\sqrt x$ is strictly increasing on $[0, \infty)$; $x^2$ is strictly decreasing on $(-\infty, 0]$ and strictly increasing on $[0, \infty)$; $\cos x$ is strictly decreasing on $[0, \pi]$; $\sin x$ is strictly increasing on $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$.
3. **By calculus**: if $f'(x) > 0$ for every $x$ in an interval, then $f$ is strictly increasing on that interval. (This is a standard result, proved at university from the Mean Value Theorem; the idea is that a function whose slope is everywhere positive can never come back down.) The converse is false: $x^3$ is strictly increasing but $f'(0) = 0$.

**The Notes' cosine example, explained.** $\frac\pi4 < \frac\pi3$, and both lie in $[0, \pi]$, where cosine is strictly **decreasing**. So the correct deduction is $\cos\frac\pi4 > \cos\frac\pi3$, that is $\frac{\sqrt2}{2} > \frac12$. The error was to treat cosine as if it were increasing. Cosine is not "bad"; it is decreasing on that interval, so the inequality flips, exactly as multiplying by a negative does.

And across a wider range, cosine is neither: $0 < 2\pi$ but $\cos 0 = \cos 2\pi = 1$; $\frac\pi2 < 2\pi$ but $\cos \frac\pi2 = 0 < 1 = \cos 2\pi$, while $0 < \pi$ gives $\cos 0 = 1 > -1 = \cos \pi$. Applying cosine to numbers that are not in a single interval of monotonicity tells you nothing.

**Logarithms and exponentials with small bases.** The functions $x \mapsto c^x$ and $x \mapsto \log_c x$ are strictly increasing when $c > 1$ and strictly **decreasing** when $0 < c < 1$. One way to see it: $\log_c x = \frac{\ln x}{\ln c}$, and $\ln c < 0$ when $c < 1$, so $\log_c$ is $\ln$ multiplied by a negative constant, which reverses order by Theorem 1. The plot shows the whole family.

::: viz plot x=0.05:6 y=-4:4 | The curve y = log base c of x, drawn as ln(x)/ln(c). Start at c = 2: the curve rises, so applying log base 2 keeps an inequality. Slide c down below 1, for example to 0.5: the curve falls, so applying log base 0.5 reverses an inequality. Notice that every curve passes through (1, 0), and that the switch happens as c passes 1, where ln(c) = 0 and the curve is not defined at all.
y = ln(x)/ln(c)
param c = 2 [0.1, 5]
:::

This is where TMUA candidates lose marks most often. A typical Paper 1 question asks for the smallest integer $n$ with $\left(\frac12\right)^n < 0.01$. Taking natural logs (valid, since $\ln$ is strictly increasing and both sides are positive): $n \ln\frac12 < \ln 0.01$. Now divide by $\ln \frac12$, which is **negative** (about $-0.693$), so the inequality reverses:
$$n > \frac{\ln 0.01}{\ln 0.5} \approx 6.64.$$
So the smallest integer is $n = 7$. Check: $0.5^6 = 0.015625 > 0.01$ and $0.5^7 = 0.0078125 < 0.01$. A candidate who forgets to reverse gets $n < 6.64$, which is absurd (it would include $n = 0$, and $0.5^0 = 1$).

**The domain trap.** You may apply $\ln$ only to positive numbers. "$x < y$, so $\ln x < \ln y$" is meaningless if $x \le 0$. More subtly, $\ln(x^2) = 2\ln x$ only for $x > 0$; for all $x \ne 0$ the correct identity is $\ln(x^2) = 2\ln|x|$. A purported proof that takes logs of a quantity it has not shown to be positive has a gap at exactly that line.

**Applying a function that is not one-to-one.** If $f$ is not one-to-one on the relevant range, then even "$a < b \Rightarrow f(a) \le f(b)$" can fail, and the backward direction certainly fails. This is the inequality version of the squaring error. The next lesson, on invalid deductions with trig and inverse functions, develops this for equations such as $\sin A = \sin B$.

**Strict versus non-strict.** A function that is increasing but not strictly increasing (for instance $\lfloor x \rfloor$, the floor function) turns $<$ into $\le$: $1.2 < 1.7$ but $\lfloor 1.2 \rfloor = \lfloor 1.7 \rfloor = 1$. Applying such a function to a strict inequality and keeping the strict sign is an error.

Pause and predict: is "$e^{-x} < e^{-3}$, so $x < 3$" valid? (No. $e^t$ is increasing, so $e^{-x} < e^{-3} \iff -x < -3 \iff x > 3$. The step to "$x < 3$" forgot that multiplying by $-1$ reverses.)

# Combining two inequalities
A different family of errors comes from putting two inequalities together. Suppose $a < b$ and $c < d$. Which conclusions are safe?

**Adding is valid.** $a + c < b + d$. *Proof.* By (O3), $a + c < b + c$ and $b + c < b + d$; by transitivity, $a + c < b + d$. $\square$

**Subtracting is not valid.** "$a - c < b - d$" can fail. Counterexample: $1 < 2$ and $0 < 5$, but $1 - 0 = 1$ and $2 - 5 = -3$, and $1 < -3$ is false. The correct move is to reverse the second inequality first: $c < d$ gives $-d < -c$, and adding this to $a < b$ gives $a - d < b - c$. In words: to bound a difference from above, use the largest possible first term and the smallest possible second term.

**Multiplying needs positivity.** If $0 \le a < b$ and $0 \le c < d$, then $ac < bd$. *Proof.* $ac \le bc$ (multiply $a < b$ by $c \ge 0$; only $\le$, since $c$ might be 0), and $bc < bd$ (multiply $c < d$ by $b > 0$). So $ac < bd$ by transitivity (a $\le$ followed by a $<$ gives $<$). $\square$ Without the signs, it fails: $-3 < 1$ and $-3 < 1$, but $(-3)(-3) = 9$ is not less than $1 \times 1 = 1$.

**Dividing is not valid.** "$\frac ac < \frac bd$" can fail even when everything is positive: $1 < 2$ and $1 < 4$, but $\frac11 = 1$ and $\frac24 = \frac12$. Division is multiplication by a reciprocal, and reciprocals reverse order, so the correct positive version is: if $0 < a < b$ and $0 < c < d$, then $\frac ad < \frac bc$.

**Transitivity with mixed signs.** If $a \le b$ and $b < c$, then $a < c$. If $a \le b$ and $b \le c$, then only $a \le c$. And there is no transitivity at all for "not less than" combined with "less than" in different directions: from $a < b$ and $c < b$ you can conclude nothing about $a$ and $c$.

**Squaring a two-sided inequality.** From $-2 < x < 3$, it is tempting to write $4 < x^2 < 9$. This is wrong twice: $x = 0$ satisfies the hypothesis, and $x^2 = 0$ is not greater than 4. The correct conclusion is $0 \le x^2 < 9$. The minimum of $x^2$ on an interval containing 0 is 0, and the maximum is the larger of the squares of the endpoints. The general lesson: to find the range of $f(x)$ when $x$ lies in an interval, think about the shape of $f$ on that interval, not just its values at the endpoints. Only for a monotonic $f$ do the endpoints tell the whole story.

Pause and predict: given $1 < a < 3$ and $2 < b < 5$, what is the tightest conclusion about $a - b$? (Reverse the second: $-5 < -b < -2$. Add: $-4 < a - b < 1$.)

# Inequalities in purported proofs
Now put the tools to work on arguments. Three patterns account for nearly every inequality error in a TMUA "find the mistake" question.

**Pattern 1: the hidden division by a negative.** Here is a classic purported proof that $2 > 3$.

::: viz steps | A purported proof that 2 > 3. Before revealing each comment, decide whether the line follows from the one before. The first false line comes straight after the faulty step; ask what sign the number you divided by has.
**Line 1.** $\frac14 > \frac18$.
True: $0.25 > 0.125$.
--- step
**Line 2.** So $\left(\frac12\right)^2 > \left(\frac12\right)^3$.
True: this is just Line 1 rewritten.
--- step
**Line 3.** Taking natural logarithms, $\ln\left(\frac12\right)^2 > \ln\left(\frac12\right)^3$.
Valid: $\ln$ is strictly increasing on the positive numbers, and both sides are positive.
--- step
**Line 4.** So $2\ln\frac12 > 3\ln\frac12$.
Valid: the law $\ln(p^k) = k\ln p$ holds for $p > 0$. Numerically, $-1.386 > -2.079$. True.
--- step
**Line 5.** Dividing by $\ln\frac12$, $2 > 3$.
**This is the error.** $\ln\frac12 \approx -0.693$ is negative, so dividing by it reverses the inequality. The correct conclusion is $2 < 3$. Every earlier line is true; Line 5 is the first false one.
:::

The disguise is that $\ln \frac12$ does not look negative. Whenever a proof divides by a logarithm, a trigonometric value or a difference, ask its sign.

**Pattern 2: the backwards argument.** Many correct proofs of inequalities are discovered by working backwards from the target to something obviously true. That is a fine way to **find** a proof. It is a valid proof only if every step is reversible, and the steps that are not reversible are exactly the ones in this lesson: squaring numbers whose signs are not controlled, multiplying by expressions whose sign is not controlled, and applying functions that are not strictly monotonic on the relevant range.

Here is a correct backwards proof. **Claim:** for all positive $a$ and $b$, $\frac{a + b}{2} \ge \sqrt{ab}$.
$$\frac{a + b}{2} \ge \sqrt{ab} \iff a + b \ge 2\sqrt{ab} \iff (a + b)^2 \ge 4ab \iff a^2 - 2ab + b^2 \ge 0 \iff (a - b)^2 \ge 0.$$
The last statement is true, so the first is true. The first step multiplies by 2 (positive, reversible). The second squares, which is reversible **because both sides are non-negative** ($a + b > 0$ and $2\sqrt{ab} \ge 0$), by Theorem 5 and its converse. The remaining steps rearrange. Every arrow points both ways, so the proof is valid. A written answer should say so: "since both sides are positive, squaring is reversible".

Here is a broken one. **Claim (false):** for every real $x$ with $|x| \ge 1$, $x > \sqrt{x^2 - 1}$. A purported proof works backwards: "Squaring both sides, it is enough to show $x^2 > x^2 - 1$, that is $0 > -1$, which is true. Hence the claim." The claim fails for $x = -2$: the left side is $-2$ and the right side is $\sqrt3 \approx 1.73$. The faulty step is the reversal of the squaring. From $x^2 > x^2 - 1$ you may conclude $|x| > \sqrt{x^2 - 1}$ (squares compare distances from zero), but to get $x > \sqrt{x^2 - 1}$ you need $x \ge 0$. So the argument proves the statement exactly for $x \ge 1$, and for $x \le -1$ the statement is false. The tell-tale sign is a backwards argument in which a squaring step is applied to a side whose sign is not known.

**Pattern 3: solving by squaring an inequality.** Solving an inequality with a square root needs the same care as solving an equation with one (previous lesson), plus a case split, because a negative right-hand side is not a contradiction for an inequality but an automatic success. Worked Example 4 shows the standard example, $\sqrt{x + 5} > x - 1$, where squaring without a case split loses half the answer.

**A method for checking any step.** For each line of a purported argument with inequalities, ask:

1. What operation produced this line from the previous one? (Added, multiplied by, squared, applied $f$, combined with another inequality.)
2. What condition does that operation need? (Multiplier positive; both sides non-negative; $f$ strictly increasing on an interval containing both sides; inequalities being added rather than subtracted.)
3. Does the argument know that condition holds, for every value it is claiming about?

If the answer to 3 is no, try to find a value that satisfies the earlier line and breaks the later one. That value is your proof that the step is wrong, and it is usually the decisive tool in a multiple-choice question.

Pause and predict: in the backwards proof above, would the argument still be valid if the claim were for all real $a$ and $b$ (with $ab \ge 0$)? (No. With $a = b = -1$: $\frac{a + b}{2} = -1$, but $\sqrt{ab} = 1$. The squaring step is no longer reversible, because the left side can be negative.)

# How TMUA tests this, and a method for each type
**Type 1: "Which line contains the first error?"** A solution or proof in numbered lines. Method: go line by line using the three-question check above. At each step, name the operation and its condition. The commonest culprits: dividing or multiplying by an expression of unknown sign (including logarithms of numbers below 1); squaring when one side might be negative; applying $\ln$ to something possibly non-positive; taking reciprocals of numbers of possibly different signs; subtracting inequalities. Confirm by finding a number that makes the earlier line true and the later line false. Remember that a line can be true but **not follow** from the previous one; the question is about the reasoning, not only the truth of each line.

**Type 2: "Which of these must be true?"** You are told, for example, "$a < b$ and $ab > 0$" and given statements about $a^2$, $\frac1a$, $a^3$ and so on. Method: translate the hypothesis into sign information first ("$ab > 0$ means same sign"). Then, for each statement, either prove it from the theorems in this lesson or find a counterexample. Test at least one case with both numbers negative and, where allowed, one with mixed signs; these break most false options. Remember that "must be true" needs a proof, but "need not be true" needs only one counterexample.

**Type 3: "Solve this inequality" (Paper 1 or Paper 2).** Method: never multiply by an expression of unknown sign. Either bring everything to one side and use a sign table, or multiply by a square. For square roots, split by the sign of the non-root side. For exponentials and logs, take logs (strictly increasing) and watch the sign of anything you divide by. Then test one point in each region of your answer and one outside it.

**Type 4: "What does the faulty solution wrongly include or exclude?"** Method: solve correctly, then compare sets. Draw both on a number line. The difference is usually a region on one side of a critical value (the zero of the multiplier, or the point where the non-root side changes sign).

**Type 5: "For which values is this deduction valid?"** For example, "for which $c$ does $a < b$ imply $ca^2 < cb^2$ for all positive $a$ and $b$?" Method: identify the operation's condition ($c > 0$ here, since for positive $a < b$ we have $a^2 < b^2$, and multiplying by $c$ keeps the order exactly when $c > 0$). Check the boundary value separately: $c = 0$ gives equality, so it fails for a strict conclusion.

A last piece of advice for timed papers: these questions are much faster with a stock of standard counterexamples in your head. For squaring, $-5 < 4$ and $-3 < 3$. For reciprocals, $-1 < 2$. For subtracting, $1 < 2$ and $0 < 5$. For dividing, $1 < 2$ and $1 < 4$. For logarithms, $\ln\frac12 < 0$. For cosine, $\frac\pi4 < \frac\pi3$. If a deduction survives your stock, it is probably valid, and you should then look for the reason.

# Worked examples

::: example d1 | Ranges from a negative interval
Given that $-3 < x < -1$, find the set of possible values of (a) $2 - 3x$, (b) $x^2$, (c) $\frac{1}{x}$. Justify each step.
--- solution
**(a)** Multiply $-3 < x < -1$ by $-3$. The multiplier is negative, so both inequality signs reverse (Theorem 1): $9 > -3x > 3$, that is $3 < -3x < 9$. Add 2 (always valid): $5 < 2 - 3x < 11$.

**(b)** Both ends of the interval are negative, and on $(-\infty, 0]$ squaring is strictly decreasing (Theorem 6), so the order reverses: from $-3 < x < -1$ we get $9 > x^2 > 1$, that is $1 < x^2 < 9$. (This is safe because the whole interval lies on one side of zero.)

**(c)** All values of $x$ are negative, so any two of them have the same sign and taking reciprocals reverses the order: $-\frac13 > \frac1x > -1$, that is $-1 < \frac1x < -\frac13$.

Check with $x = -2$: $2 - 3x = 8$, $x^2 = 4$, $\frac1x = -\frac12$, each inside its interval.
:::

::: example d2 | A fractional inequality and the faulty method
Solve $\dfrac{x + 1}{x - 3} \le 2$. Then explain what the method "multiply both sides by $x - 3$" gets wrong.
--- solution
Bring everything to one side as a single fraction (this never multiplies by anything of unknown sign):
$$\frac{x + 1}{x - 3} - 2 = \frac{x + 1 - 2(x - 3)}{x - 3} = \frac{7 - x}{x - 3} \le 0.$$
Multiplying numerator by $-1$ reverses the inequality: $\dfrac{x - 7}{x - 3} \ge 0$.

The critical values are 3 (the denominator is zero, so $x = 3$ is excluded) and 7 (the numerator is zero, so the fraction equals 0, which satisfies $\ge 0$).

| region | $x - 7$ | $x - 3$ | fraction |
|---|---|---|---|
| $x < 3$ | $-$ | $-$ | $+$ |
| $3 < x < 7$ | $-$ | $+$ | $-$ |
| $x > 7$ | $+$ | $+$ | $+$ |

So the solution set is $x < 3$ or $x \ge 7$.

**The faulty method.** Multiplying by $x - 3$ gives $x + 1 \le 2x - 6$, so $x \ge 7$. This is correct only on the region where $x - 3 > 0$. For $x < 3$ the multiplier is negative and the inequality should have reversed; the faulty method therefore **wrongly excludes** every $x < 3$. Check $x = 0$: $\frac{1}{-3} = -\frac13 \le 2$, so $x = 0$ is a genuine solution that the faulty method misses.
:::

::: example d2 | An exponential inequality with a small base
Find the smallest positive integer $n$ such that $0.9^n < 0.05$. A student writes: "Taking logs, $n\ln 0.9 < \ln 0.05$, so $n < \frac{\ln 0.05}{\ln 0.9} \approx 28.4$, so the smallest $n$ is 1." Identify the error and give the correct answer.
--- solution
**Taking logs is valid**: both sides are positive and $\ln$ is strictly increasing on $(0, \infty)$, so $0.9^n < 0.05 \iff \ln(0.9^n) < \ln 0.05 \iff n\ln 0.9 < \ln 0.05$.

**The error** is the division by $\ln 0.9$. Since $0.9 < 1$, $\ln 0.9 < 0$ (about $-0.105$), and dividing by a negative number reverses the inequality. The correct step is
$$n > \frac{\ln 0.05}{\ln 0.9} \approx 28.43.$$
So the smallest positive integer is $n = 29$.

**Check**: $0.9^{28} \approx 0.0523 > 0.05$ and $0.9^{29} \approx 0.0471 < 0.05$. The student's "answer" $n = 1$ gives $0.9$, nowhere near $0.05$, which a sanity check would have caught.
:::

::: example d3 | An inequality with a square root
Solve $\sqrt{x + 5} > x - 1$.
--- solution
**Domain.** The root needs $x + 5 \ge 0$, so $x \ge -5$.

**Split on the sign of the right-hand side**, because squaring is only reversible when both sides are non-negative.

*Case 1: $x - 1 < 0$, that is $-5 \le x < 1$.* The left side is $\ge 0$ and the right side is negative, so the inequality holds automatically. Every $x$ with $-5 \le x < 1$ is a solution.

*Case 2: $x - 1 \ge 0$, that is $x \ge 1$.* Both sides are non-negative, so squaring is reversible (Theorem 5 and its converse):
$$\sqrt{x + 5} > x - 1 \iff x + 5 > x^2 - 2x + 1 \iff x^2 - 3x - 4 < 0 \iff (x - 4)(x + 1) < 0 \iff -1 < x < 4.$$
Combined with $x \ge 1$: $1 \le x < 4$.

**Union**: $-5 \le x < 4$.

**Check**: $x = -5$ gives $0 > -6$, true; $x = 3$ gives $\sqrt8 \approx 2.83 > 2$, true; $x = 4$ gives $3 > 3$, false, so 4 is correctly excluded; $x = 5$ gives $\sqrt{10} \approx 3.16 > 4$, false.

**The faulty method** squares straight away and reports $-1 < x < 4$. It wrongly excludes $-5 \le x \le -1$, where the right-hand side is negative and the inequality is true for free. Notice the contrast with equations: for $\sqrt A = B$, a negative $B$ means "no solution"; for $\sqrt A > B$, a negative $B$ means "automatically a solution".
:::

::: example d3 | Find the error in a purported proof
**Claim.** For all real numbers $a$ and $b$ with $a < b$ and $b \ne 0, -1$:
$$\frac{a}{b} < \frac{a + 1}{b + 1}.$$
**Purported proof.**
(I) We have $a < b$.
(II) Adding $ab$ to both sides, $ab + a < ab + b$.
(III) Factorising, $a(b + 1) < b(a + 1)$.
(IV) Dividing both sides by $b(b + 1)$, $\frac{a}{b} < \frac{a + 1}{b + 1}$.

Which line is the first error? Is the claim true? For which $b$ does the argument work?
--- solution
Lines (II) and (III) are valid: adding the same number to both sides is always allowed, and (III) is only a rearrangement.

**Line (IV) is the first error.** Dividing by $b(b + 1)$ keeps the inequality only if $b(b + 1) > 0$. That product is negative when $-1 < b < 0$, and then the inequality must reverse.

**The claim is false.** Take $a = -0.8$ and $b = -0.5$, so $a < b$. Then $\frac ab = 1.6$ and $\frac{a + 1}{b + 1} = \frac{0.2}{0.5} = 0.4$, and $1.6 < 0.4$ is false.

**When the argument works.** $b(b + 1) > 0$ exactly when $b > 0$ or $b < -1$ (both factors the same sign). For those $b$ the proof is valid as it stands. A cleaner proof uses the difference:
$$\frac{a + 1}{b + 1} - \frac ab = \frac{b(a + 1) - a(b + 1)}{b(b + 1)} = \frac{b - a}{b(b + 1)},$$
which is positive exactly when $b(b + 1) > 0$, since $b - a > 0$.
:::

::: stretch | Which cubics can be applied to an inequality?
For a real constant $k$, let $f(x) = x^3 + kx$. Find, with proof, all values of $k$ for which the statement
$$\text{for all real } a, b: \quad a < b \Rightarrow f(a) < f(b)$$
is true. For each other value of $k$, give an explicit counterexample.
--- solution
**Answer: exactly $k \ge 0$.**

**Factorise the difference.** For any $a, b$:
$$f(b) - f(a) = (b^3 - a^3) + k(b - a) = (b - a)\left(a^2 + ab + b^2 + k\right).$$

**If $k \ge 0$.** Suppose $a < b$, so $b - a > 0$. We have $a^2 + ab + b^2 = \left(a + \frac b2\right)^2 + \frac{3b^2}{4} \ge 0$, with equality only if $b = 0$ and $a = -\frac b2 = 0$, which is impossible as $a < b$. So $a^2 + ab + b^2 > 0$, hence $a^2 + ab + b^2 + k > 0$, hence $f(b) - f(a) > 0$. The statement is true.

**If $k < 0$.** Let $t = \frac{\sqrt{-k}}{2} > 0$, and take $a = -t$, $b = t$. Then $a < b$, and
$$f(b) - f(a) = 2t\left(t^2 - t^2 + t^2 + k\right) = 2t\left(t^2 + k\right) = 2t\left(-\tfrac k4 + k\right) = 2t \cdot \tfrac{3k}{4} < 0.$$
So $f(a) > f(b)$ and the statement fails. For instance, $k = -4$ gives $t = 1$: $f(-1) = 3$ and $f(1) = -3$, so $-1 < 1$ but $f(-1) > f(1)$.

**Remark.** With calculus, $f'(x) = 3x^2 + k$, so $k > 0$ gives $f' > 0$ everywhere. The case $k = 0$ shows why the algebraic proof is better here: $f'(0) = 0$, yet $x^3$ is still strictly increasing.
:::

# Common mistakes
- **Multiplying or dividing by an expression of unknown sign** ($x - 2$, $2x + 7$, $\ln x$, $\cos x$) and keeping the sign. Fix: one-side-and-sign-table, or multiply by the square.
- **Forgetting that $\ln c < 0$ for $0 < c < 1$**, and so not reversing after dividing by it. Exponential inequalities with bases below 1 are the classic trap.
- **Squaring an inequality whose sides might be negative**, as in the Notes' $-5 < 4$. Squaring compares sizes, $a^2 < b^2 \iff |a| < |b|$.
- **Writing "$x^2 > 9$, so $x > 3$"**, losing $x < -3$; or "$x^2 < 9$, so $x < 3$", keeping values like $x = -5$.
- **Taking reciprocals of numbers of possibly different signs**: $-1 < 2$ but $-1 < \frac12$.
- **Squaring a two-sided inequality that straddles zero**: $-2 < x < 3$ gives $0 \le x^2 < 9$, not $4 < x^2 < 9$.
- **Subtracting or dividing inequalities** term by term.
- **Applying a function that is not monotonic on the relevant interval**, such as cosine across a full period, or a decreasing function without reversing.
- **Turning a non-strict condition into a strict conclusion**: multiplying $a < b$ by $c \ge 0$ only gives $ac \le bc$.
- **Treating a square-root inequality like a square-root equation**: when the non-root side is negative, an equation has no solution but an inequality is automatically satisfied.

# Exam technique
- In any "find the error" question, name the operation at each line and its condition. The first line whose condition is not guaranteed is usually the answer; confirm it with a number.
- Keep a stock of counterexamples: $-5 < 4$ (squaring), $-1 < 2$ (reciprocals), $1 < 2$ with $0 < 5$ (subtracting), $1 < 2$ with $1 < 4$ (dividing), $\ln\frac12 < 0$ (logs), $\frac\pi4 < \frac\pi3$ (cosine).
- When solving, prefer "everything on one side, then sign table". It is slower to write but almost impossible to get wrong.
- After solving, test one value in each region of your answer and one value just outside it. This takes ten seconds and catches most errors.
- In "must be true" questions, test both-negative and mixed-sign cases before both-positive ones; the false options are almost always false there.
- Watch strict versus non-strict signs at endpoints: an endpoint where a denominator is zero is always excluded.

# Board notes
- **TMUA**: inequality errors appear in the *Notes on Logic and Proof* under "Common errors in proofs", after squaring and before dividing by zero, and are tested in Paper 2 as "identify the error" and "which deduction is valid" questions. Paper 1 tests the same skills inside algebra and exponential questions.
- **A level (AQA 7357, Edexcel 9MA0, OCR H240)**: all three specifications require solving linear and quadratic inequalities and representing them on graphs and number lines; rational inequalities such as $\frac{x}{x - 2} > 3$ appear mainly in Further Mathematics (for example the inequalities topic in Edexcel 9FM0 and AQA 7367), where "multiply by the square of the denominator" is the taught method. A level questions ask you to solve; TMUA more often asks you to judge someone else's solution.
- **Logs and exponentials**: all boards expect you to solve $a^x < b$ using logarithms, and mark schemes penalise not reversing the sign when dividing by the logarithm of a number less than 1.

# Connections
- **Squaring equations and extra solutions** (previous lesson): squaring an equation is forward-valid but not reversible; squaring an inequality is not even forward-valid unless the signs are controlled. Both errors come from $x^2$ not being one-to-one.
- **Dividing by zero and cancelling**: multiplying an inequality by zero is the inequality version of that error, and it also turns strict into non-strict.
- **Invalid deductions with trig and inverse functions** (next lesson): applying $\cos$ to an inequality is a special case of applying a non-monotonic function; the next lesson does the same for equations such as $\sin A = \sin B$ and for $\arcsin(\sin x)$.
- **If A then B** and **Necessary and sufficient conditions**: each step of an inequality argument is an implication, and "is the step reversible" is "is the converse true".
- **Proof by cases**: Method 1 for fractional inequalities is a proof by cases on the sign of the multiplier.
- **Paper 1 algebra**: quadratic inequalities, the discriminant and exponential inequalities all use these rules.

# Summary
- Inequalities do not behave like equations: even the forward step "do the same to both sides" needs a reason. The Notes' three warnings: $-5 < 4$ but not $25 < 16$; $1 < 2$ but not $-1 < -2$; $\frac\pi4 < \frac\pi3$ but not $\cos\frac\pi4 < \cos\frac\pi3$.
- The basic rules: add anything; multiply by a positive (keeps), by a negative (reverses), by zero (destroys). $a < b \iff b - a > 0$.
- Never multiply by an expression of unknown sign. Bring everything to one side and use a sign table, or multiply by a square.
- Squaring keeps order for non-negative numbers, reverses it for non-positive numbers, and is unpredictable across zero: $a^2 < b^2 \iff |a| < |b|$. Odd powers always keep order; even powers only on $[0, \infty)$.
- Reciprocals reverse order when both numbers have the same sign, and keep it when the signs differ.
- Applying $f$ keeps the inequality if $f$ is strictly increasing on an interval containing both sides, reverses it if $f$ is strictly decreasing there, and tells you nothing otherwise. $\log_c$ and $c^x$ are decreasing for $0 < c < 1$; $\cos$ is decreasing on $[0, \pi]$.
- You may add inequalities, and multiply them when everything is non-negative. You may not subtract or divide them term by term.
- A backwards proof is valid only if every step is reversible; squaring is reversible when both sides are known to be non-negative.

# Sources
- UAT-UK, *TMUA Notes on Logic and Proof* (2021), section "Common errors in proofs", the inequalities material: $-5 < 4$ squared, $1 < 2$ multiplied by $-1$, and $\frac\pi4 < \frac\pi3$ with cosine applied; and Exercise R on which powers and functions preserve $x < y$ and on deducing $x + 2 < 5(2x + 7)$ from $\frac{x + 2}{2x + 7} < 5$. Read via the STEP Support copy at maths.org.
- UAT-UK, *TMUA Content Specification*, Paper 2, Err1 "Identifying errors in purported proofs" and Err2 on common mathematical errors, as reproduced in the Notes under "The relevant part of the specification".
- Richard Hammack, *Book of Proof* (3rd edition), Chapter 4 "Direct Proof" (section 4.5 on cases, used for the sign split) and Chapter 5 "Contrapositive Proof", used for the reversibility proofs of Theorems 5 and 7.
- University of Warwick, TMUA support video walkthroughs of Paper 2 "find the error" questions, for the style of question in the final teaching section.
- Every solution set, bound, logarithm and counterexample in this lesson was checked by computation in Python (SymPy `solve_univariate_inequality` and direct substitution on a fine grid).

# Retrieval
Q: In the Notes, what false inequality comes from squaring $-5 < 4$?
A: $25 < 16$. Squaring compares sizes, not order, when the signs differ.

Q: What does multiplying an inequality by a negative number do?
A: Reverses it: if $a < b$ and $c < 0$ then $ac > bc$.

Q: What is the safest way to solve $\frac{x}{x - 2} > 3$?
A: Bring everything to one side as one fraction, $\frac{6 - 2x}{x - 2} > 0$, and use a sign table: $2 < x < 3$.

Q: When does $a < b$ imply $a^2 < b^2$?
A: When $a \ge 0$ (so both are non-negative). In general $a^2 < b^2 \iff |a| < |b|$.

Q: For which positive integers $n$ does $x < y$ always imply $x^n < y^n$?
A: Exactly the odd $n$. For even $n$, $-2 < 1$ is a counterexample.

Q: When does $a < b$ imply $\frac1a > \frac1b$?
A: When $a$ and $b$ have the same sign (then $ab > 0$ in $\frac1a - \frac1b = \frac{b - a}{ab}$).

Q: What property must $f$ have for $a < b \Rightarrow f(a) < f(b)$?
A: $f$ must be strictly increasing on an interval containing $a$ and $b$.

Q: Why did the Notes' cosine example fail?
A: $\cos$ is strictly decreasing on $[0, \pi]$, so $\frac\pi4 < \frac\pi3$ gives $\cos\frac\pi4 > \cos\frac\pi3$.

Q: What sign is $\ln c$ for $0 < c < 1$, and why does it matter?
A: Negative, so dividing an inequality by it reverses the sign (the "$2 > 3$" proof).

Q: Which ways of combining $a < b$ and $c < d$ are valid?
A: Adding always; multiplying if all are non-negative. Subtracting and dividing are not valid.

Q: Smallest integer $n$ with $0.9^n < 0.05$?
A: $n = 29$, since $n > \frac{\ln 0.05}{\ln 0.9} \approx 28.43$.

Q: For $\sqrt{A} > B$, what happens when $B < 0$?
A: The inequality holds automatically (wherever $A \ge 0$), unlike the equation $\sqrt A = B$.

# Questions
::: q mcq d1 id=ineq-01 sec=1 kind=detail
The *TMUA Notes on Logic and Proof* illustrate that squaring can break an inequality. Starting from the true inequality $-5 < 4$, what false statement does squaring produce?
- [ ] $-25 < 16$
- [x] $25 < 16$
- [ ] $25 < -16$
- [ ] $-25 < -16$
- [ ] $5 < 4$
--- explanation
$(-5)^2 = 25$ and $4^2 = 16$, giving $25 < 16$, which is false. The options with $-25$ forget that the square of a negative number is positive; $5 < 4$ is taking absolute values, not squaring.
:::

::: q mcq d1 id=ineq-02 sec=1 kind=detail
Which example do the Notes use to show that applying a function to both sides of an inequality can be invalid?
- [ ] Taking logarithms of $\frac12 < 1$
- [ ] Taking reciprocals of $-1 < 2$
- [x] Taking the cosine of both sides of $\frac\pi4 < \frac\pi3$
- [ ] Taking the sine of both sides of $\frac\pi2 < \pi$
- [ ] Taking square roots of $4 < 9$
--- explanation
The Notes take the cosine of $\frac\pi4 < \frac\pi3$, obtaining the false $\frac{\sqrt2}{2} < \frac12$. Square roots of $4 < 9$ give $2 < 3$, which is true, since square root is increasing. The other options are reasonable examples of errors, but not the ones the Notes use.
:::

::: q mcq d1 id=ineq-03 sec=2
Given that $a < b$, which of the following must be true?
- [ ] $5 - 4a < 5 - 4b$
- [x] $5 - 4a > 5 - 4b$
- [ ] $5 - 4a = 5 - 4b$
- [ ] $4a - 5 > 4b - 5$
- [ ] It depends on the signs of $a$ and $b$
--- explanation
Multiplying $a < b$ by $-4$ reverses it: $-4a > -4b$; adding 5 keeps it: $5 - 4a > 5 - 4b$. The first option forgets the reversal. $4a - 5 > 4b - 5$ would need $a > b$. Signs of $a$ and $b$ do not matter, only the sign of the multiplier.
:::

::: q mcq d2 id=ineq-04 sec=2 kind=detail
It is known that $a < b$ and $c \ge 0$. What is the strongest conclusion that must follow?
- [ ] $ac < bc$
- [x] $ac \le bc$
- [ ] $ac > bc$
- [ ] $ac = bc$
- [ ] Nothing can be concluded
--- explanation
If $c > 0$ then $ac < bc$, and if $c = 0$ then $ac = bc$. Both cases satisfy $ac \le bc$, and $c = 0$ shows the strict version can fail. Multiplying by something only known to be non-negative never gives a strict conclusion.
:::

::: q mcq d2 id=ineq-05 sec=3
What is the solution set of $\dfrac{2x - 1}{x + 2} < 1$?
- [ ] $x < 3$
- [x] $-2 < x < 3$
- [ ] $x < -2$ or $x > 3$
- [ ] $x > 3$
- [ ] $-2 \le x < 3$
--- explanation
$\frac{2x - 1}{x + 2} - 1 = \frac{x - 3}{x + 2} < 0$, which needs numerator and denominator of opposite signs: $-2 < x < 3$. "$x < 3$" is what you get by multiplying by $x + 2$ without considering its sign; it wrongly includes $x < -2$ (try $x = -3$: $\frac{-7}{-1} = 7$, not less than 1). $x = -2$ is excluded because the denominator is zero.
:::

::: q mcq d2 id=ineq-06 sec=3 kind=detail
The Notes ask whether $\frac{x + 2}{2x + 7} < 5$ implies $x + 2 < 5(2x + 7)$. For exactly which real $x$ is this deduction valid (that is, the two inequalities are equivalent)?
- [ ] For all real $x \ne -\frac72$
- [ ] For $x > -\frac{11}{3}$
- [x] For $x > -\frac72$
- [ ] For $x < -\frac72$
- [ ] For no real $x$
--- explanation
Multiplying by $2x + 7$ keeps the sign only when $2x + 7 > 0$, that is $x > -\frac72$. For $x < -\frac72$ the multiplier is negative and the inequality must reverse. The value $-\frac{11}{3}$ is where the naive answer's boundary falls; it is not the validity condition.
:::

::: q mcq d2 id=ineq-07 sec=3
A student solves $\dfrac{3}{x - 1} > 1$ by writing "$3 > x - 1$, so $x < 4$". Which statement about the student's answer is correct?
- [ ] It is correct.
- [ ] It wrongly excludes the values $x > 4$.
- [x] It wrongly includes all $x \le 1$; the correct set is $1 < x < 4$.
- [ ] It wrongly includes $1 < x < 4$; the correct set is $x \le 1$.
- [ ] It wrongly includes $x = 4$.
--- explanation
$\frac{3}{x - 1} - 1 = \frac{4 - x}{x - 1} > 0$, so $1 < x < 4$. For $x < 1$ the fraction is negative, so not greater than 1 (try $x = 0$: $-3$), and at $x = 1$ it is undefined. The student multiplied by $x - 1$ without knowing it was positive. $x = 4$ is not in the student's set (they wrote a strict inequality), and the values $x > 4$ are correctly excluded.
:::

::: q mcq d2 id=ineq-08 sec=4
Given that $a < b < 0$, how many of the following must be true?

(I) $a^2 > b^2$ (II) $a^3 < b^3$ (III) $\frac1a > \frac1b$ (IV) $\sqrt{-a} > \sqrt{-b}$
- [ ] 0
- [ ] 1
- [ ] 2
- [ ] 3
- [x] 4
--- explanation
(I) Squaring reverses order for non-positive numbers. (II) Odd powers preserve order everywhere. (III) Same sign, so reciprocals reverse. (IV) $0 < -b < -a$, and square root is increasing, so $\sqrt{-b} < \sqrt{-a}$. All four hold. A student who thinks "squaring keeps order" rejects (I); one who thinks reciprocals keep order rejects (III).
:::

::: q mcq d2 id=ineq-09 sec=4 kind=detail
For which positive integers $n$ is it true that, for all real $x$ and $y$, $x < y$ implies $x^n < y^n$?
- [ ] All positive integers $n$
- [ ] Only $n = 1$
- [x] Exactly the odd positive integers
- [ ] Exactly the even positive integers
- [ ] Only $n = 1$ and $n = 3$
--- explanation
Odd powers are strictly increasing on all of $\mathbb{R}$. For any even $n$, $x = -2$, $y = 1$ gives $x < y$ but $x^n = 2^n > 1 = y^n$. This is the first part of the Notes' Exercise R.
:::

::: q mcq d1 id=ineq-10 sec=4
Which of the following is equivalent to $x^2 > 16$ for real $x$?
- [ ] $x > 4$
- [ ] $x > \pm 4$
- [ ] $-4 < x < 4$
- [x] $x < -4$ or $x > 4$
- [ ] $x > -4$
--- explanation
$x^2 > 16 \iff |x| > 4$. "$x > 4$" loses $x < -4$; "$x > \pm4$" is meaningless; $-4 < x < 4$ is the solution of $x^2 < 16$; $x > -4$ includes $x = 0$, which fails.
:::

::: q mcq d2 id=ineq-11 sec=6
Given that $-2 < x < 3$, what is the set of possible values of $x^2$?
- [ ] $4 < x^2 < 9$
- [ ] $-4 < x^2 < 9$
- [x] $0 \le x^2 < 9$
- [ ] $0 < x^2 < 9$
- [ ] $4 \le x^2 \le 9$
--- explanation
The interval contains 0, so $x^2$ can be 0; the largest squares come from $x$ near 3. So $0 \le x^2 < 9$, and every value in that range is attained. Squaring the endpoints only works for an interval on one side of zero. "$0 < x^2$" wrongly excludes $x = 0$.
:::

::: q mcq d1 id=ineq-12 sec=5 kind=detail
On which of these intervals is $\cos x$ strictly decreasing?
- [ ] $\left[-\frac\pi2, \frac\pi2\right]$
- [x] $[0, \pi]$
- [ ] $[\pi, 2\pi]$
- [ ] $[0, 2\pi]$
- [ ] $\left[\frac\pi2, \frac{3\pi}{2}\right]$
--- explanation
$\cos$ falls from 1 to $-1$ on $[0, \pi]$. On $[\pi, 2\pi]$ it rises. On $\left[-\frac\pi2, \frac\pi2\right]$ and $\left[\frac\pi2, \frac{3\pi}2\right]$ it rises then falls (or falls then rises), and on $[0, 2\pi]$ it is not monotonic. (It is $\sin$ that is strictly increasing on $\left[-\frac\pi2, \frac\pi2\right]$.)
:::

::: q numeric d2 id=ineq-13 sec=5 answer=12 tol=0
What is the smallest positive integer $n$ such that $\left(\frac23\right)^n < 0.01$?
--- explanation
$n\ln\frac23 < \ln 0.01$. Since $\ln\frac23 < 0$, dividing reverses: $n > \frac{\ln 0.01}{\ln(2/3)} \approx 11.36$. So $n = 12$. Check: $\left(\frac23\right)^{11} \approx 0.0116$ and $\left(\frac23\right)^{12} \approx 0.0077$.
:::

::: q mcq d1 id=ineq-14 sec=5
Which is the solution set of $e^{-2x} > e^{-6}$?
- [ ] $x > 3$
- [x] $x < 3$
- [ ] $x > -3$
- [ ] $x < -3$
- [ ] All real $x$
--- explanation
$e^t$ is strictly increasing, so $e^{-2x} > e^{-6} \iff -2x > -6$. Dividing by $-2$ reverses: $x < 3$. "$x > 3$" forgets the reversal; $\pm 3$ errors come from dropping a minus sign.
:::

::: q mcq d2 id=ineq-15 sec=5
For positive $x$, which deduction is valid?
- [ ] $\log_{1/3} x < \log_{1/3} 9 \Rightarrow x < 9$
- [x] $\log_{1/3} x < \log_{1/3} 9 \Rightarrow x > 9$
- [ ] $\left(\tfrac13\right)^x < \tfrac19 \Rightarrow x < 2$
- [ ] $\ln x < \ln 9 \Rightarrow x > 9$
- [ ] $\log_{1/3} x < \log_{1/3} 9 \Rightarrow x < -9$
--- explanation
$\log_{1/3}$ is strictly decreasing on $(0, \infty)$, so it reverses order: $\log_{1/3} x < \log_{1/3} 9 \iff x > 9$. $\left(\frac13\right)^x$ is also decreasing, so $\left(\frac13\right)^x < \frac19 = \left(\frac13\right)^2 \iff x > 2$, not $x < 2$. $\ln$ is increasing, so $\ln x < \ln 9 \iff x < 9$. And $x$ is positive, so $x < -9$ is impossible.
:::

::: q mcq d2 id=ineq-16 sec=6
Given $2 < a < 5$ and $1 < b < 3$, what is the tightest conclusion about $a - b$?
- [ ] $1 < a - b < 2$
- [x] $-1 < a - b < 4$
- [ ] $1 < a - b < 4$
- [ ] $-1 < a - b < 2$
- [ ] $3 < a - b < 8$
--- explanation
Reverse the second: $-3 < -b < -1$. Add to $2 < a < 5$: $-1 < a - b < 4$. "$1 < a - b < 2$" subtracts the inequalities term by term ($2 - 1$ and $5 - 3$), which is invalid; $3 < a - b < 8$ is the range of $a + b$.
:::

::: q mcq d2 id=ineq-17 sec=6 kind=detail
Given $a < b$ and $c < d$ (with no information about signs), which conclusion must hold?
- [ ] $a - c < b - d$
- [x] $a + c < b + d$
- [ ] $ac < bd$
- [ ] $\frac ac < \frac bd$
- [ ] $a - d > b - c$
--- explanation
Adding inequalities is always valid. Subtracting fails ($1 < 2$, $0 < 5$ gives $1 < -3$); multiplying fails without positivity ($-3 < 1$ twice gives $9 < 1$); dividing fails even for positives ($1 < 2$, $1 < 4$ gives $1 < \frac12$). The valid difference statement is $a - d < b - c$, the opposite of the last option.
:::

::: q mcq d2 id=ineq-18 sec=7 kind=detail
A purported proof that $2 > 3$ runs: (1) $\frac14 > \frac18$; (2) so $\left(\frac12\right)^2 > \left(\frac12\right)^3$; (3) so $\ln\left(\frac12\right)^2 > \ln\left(\frac12\right)^3$; (4) so $2\ln\frac12 > 3\ln\frac12$; (5) so $2 > 3$. Which step is invalid, and why?
- [ ] Step 2, because $\left(\frac12\right)^2 \ne \frac14$
- [ ] Step 3, because $\ln$ is a decreasing function
- [ ] Step 4, because $\ln(p^k) = k\ln p$ fails for $p < 1$
- [x] Step 5, because $\ln\frac12 < 0$, so dividing by it reverses the inequality
- [ ] No step is invalid; the error is in the hypothesis
--- explanation
$\ln$ is strictly increasing, so step 3 is valid, and the log law in step 4 holds for every $p > 0$. Step 5 divides by $\ln\frac12 \approx -0.693$, a negative number, without reversing. The hypothesis $\frac14 > \frac18$ is true.
:::

::: q mcq d2 id=ineq-19 sec=7
A proof that $\frac{a + b}{2} \ge \sqrt{ab}$ for all positive $a$, $b$ works backwards: $\frac{a + b}{2} \ge \sqrt{ab} \Leftarrow a + b \ge 2\sqrt{ab} \Leftarrow (a + b)^2 \ge 4ab \Leftarrow (a - b)^2 \ge 0$. Which step most needs a justification, and what is it?
- [ ] Multiplying by 2, because 2 might be negative
- [x] Going from $(a + b)^2 \ge 4ab$ back to $a + b \ge 2\sqrt{ab}$, which is valid because both sides are non-negative
- [ ] Going from $(a - b)^2 \ge 0$ to $(a + b)^2 \ge 4ab$, which needs $a > b$
- [ ] No step needs justification, because all steps are algebra
- [ ] The final line, because $(a - b)^2$ can be negative
--- explanation
Undoing a squaring is valid only when both sides are known to be non-negative: here $a + b > 0$ and $2\sqrt{ab} \ge 0$. The expansion step is an identity, valid for all $a$, $b$, and a square is never negative.
:::

::: q mcq d2 id=ineq-20 sec=7
A purported proof claims that $x > \sqrt{x^2 - 1}$ for every real $x$ with $|x| \ge 1$, by squaring to get $x^2 > x^2 - 1$. For which $x$ with $|x| \ge 1$ is the claim actually true?
- [ ] All $x$ with $|x| \ge 1$
- [x] $x \ge 1$ only
- [ ] $x \le -1$ only
- [ ] $x > 1$ only
- [ ] No $x$
--- explanation
For $x \le -1$ the left side is negative and the right side is non-negative, so the claim fails (for example $x = -2$: $-2 < \sqrt3$). For $x \ge 1$ both sides are non-negative and squaring is reversible; $x^2 > x^2 - 1$ is always true, so the claim holds, including at $x = 1$ ($1 > 0$).
:::

::: q mcq d3 id=ineq-21 sec=8
For which real constants $c$ is the following statement true? "For all positive real numbers $a$ and $b$, if $a < b$ then $\frac{c}{a} > \frac{c}{b}$."
- [ ] All real $c$
- [ ] $c \ge 0$
- [x] $c > 0$
- [ ] $c < 0$
- [ ] $c \ne 0$
--- explanation
For positive $a < b$, $\frac1a > \frac1b$. Multiplying by $c$ keeps this if $c > 0$, reverses it if $c < 0$, and gives $0 = 0$ if $c = 0$, which fails the strict inequality. So exactly $c > 0$. The option $c \ge 0$ forgets the boundary case.
:::

::: q mcq d2 id=ineq-22 sec=8
It is given that $a < b$ and $ab > 0$. Which of the following must be true?
- [ ] $a^2 < b^2$
- [x] $\frac1a > \frac1b$
- [ ] $\frac1a < \frac1b$
- [ ] $a > 0$
- [ ] $a^2 > b^2$
--- explanation
$ab > 0$ means $a$ and $b$ have the same sign, so $\frac1a - \frac1b = \frac{b - a}{ab} > 0$. The squares depend on which sign: $1 < 2$ gives $1 < 4$ but $-2 < -1$ gives $4 > 1$, so neither square option must hold, and $a$ could be negative.
:::

::: q numeric d2 id=ineq-23 sec=6 answer=2 tol=0
Given $1 < a < 4$ and $2 < b < 3$, the values of $a - b$ fill an open interval $(p, q)$. What is $q$?
--- explanation
Reverse $2 < b < 3$ to $-3 < -b < -2$ and add to $1 < a < 4$: $-2 < a - b < 2$. So $q = 2$ (approached as $a \to 4$ and $b \to 2$). Subtracting term by term would give $-1 < a - b < 1$, which is wrong.
:::

::: q written d2 id=ineq-24 sec=3 marks=5
(a) Solve $\dfrac{x + 4}{x - 2} \ge 3$.
(b) A student multiplies both sides by $x - 2$ and obtains $x \le 5$. State, with a reason, which values the student's answer wrongly includes.
--- markscheme
- M1: Brings to one side as a single fraction, $\frac{x + 4 - 3(x - 2)}{x - 2} \ge 0$, or multiplies by $(x - 2)^2$.
- A1: Obtains $\frac{10 - 2x}{x - 2} \ge 0$ (or $(x - 2)(10 - 2x) \ge 0$ with $x \ne 2$), with critical values 2 and 5.
- A1: Correct solution $2 < x \le 5$, with 2 excluded and 5 included.
- B1: Identifies that the student's answer wrongly includes all $x \le 2$ (including $x = 2$, where the expression is undefined).
- B1: Reason: for $x < 2$, $x - 2 < 0$, so multiplying should reverse the inequality.
--- model
(a) $\frac{x + 4}{x - 2} - 3 = \frac{x + 4 - 3x + 6}{x - 2} = \frac{10 - 2x}{x - 2} = \frac{2(5 - x)}{x - 2} \ge 0$. The fraction is zero at $x = 5$ and undefined at $x = 2$. For $2 < x < 5$, numerator and denominator are both positive; for $x > 5$ the numerator is negative; for $x < 2$ the denominator is negative and the numerator positive. So the solution is $2 < x \le 5$.

(b) The student's set $x \le 5$ wrongly includes every $x \le 2$. For $x < 2$, $x - 2$ is negative, so multiplying by it reverses the inequality; for example $x = 0$ gives $\frac{4}{-2} = -2$, which is not $\ge 3$. At $x = 2$ the expression is undefined.
--- explanation
This is the Notes' Exercise R in a different form: clearing a denominator is valid only where the denominator is known to be positive.
:::

::: q written d3 id=ineq-25 sec=4 marks=5
Solve $\sqrt{x + 3} > x + 1$, explaining why your method is valid.
--- markscheme
- B1: Domain $x \ge -3$.
- M1: Splits into cases on the sign of $x + 1$.
- A1: Case $x + 1 < 0$: all $-3 \le x < -1$ are solutions, since a non-negative number exceeds a negative one.
- M1: Case $x \ge -1$: squares, justified because both sides are non-negative, to get $x^2 + x - 2 < 0$, so $-2 < x < 1$.
- A1: Combines to $-1 \le x < 1$ in that case, and gives the final answer $-3 \le x < 1$.
--- model
The root requires $x \ge -3$.

If $-3 \le x < -1$, the right side is negative and the left side is non-negative, so the inequality holds.

If $x \ge -1$, both sides are non-negative, so squaring is reversible: $x + 3 > x^2 + 2x + 1 \iff x^2 + x - 2 < 0 \iff (x + 2)(x - 1) < 0 \iff -2 < x < 1$. With $x \ge -1$ this gives $-1 \le x < 1$.

Hence the solution set is $-3 \le x < 1$. (Check: $x = 1$ gives $2 > 2$, false; $x = -3$ gives $0 > -2$, true.)
--- explanation
Squaring without the case split gives only $-2 < x < 1$, which wrongly excludes $-3 \le x \le -2$.
:::

::: q written d3 id=ineq-26 sec=5 marks=5
Let $f(x) = \dfrac{x}{1 + x}$ for $x \ne -1$.
(a) Show that $f(b) - f(a) = \dfrac{b - a}{(1 + a)(1 + b)}$.
(b) Hence prove that if $0 < a < b$ then $f(a) < f(b)$.
(c) Show by a counterexample that "$a < b \Rightarrow f(a) < f(b)$" is false for real $a$, $b$ not equal to $-1$, and explain which condition fails.
--- markscheme
- M1: Common denominator: $\frac{b(1 + a) - a(1 + b)}{(1 + a)(1 + b)}$.
- A1: Simplifies to $\frac{b - a}{(1 + a)(1 + b)}$.
- B1: For $0 < a < b$: numerator positive and denominator positive, so $f(b) - f(a) > 0$.
- B1: Valid counterexample, for example $a = -2$, $b = 0$: $f(-2) = 2 > 0 = f(0)$.
- B1: Explains that the denominator $(1 + a)(1 + b)$ is negative when $a < -1 < b$, so the difference is negative; $f$ is increasing on each of $(-\infty, -1)$ and $(-1, \infty)$ but not across $-1$.
--- model
(a) $f(b) - f(a) = \frac{b}{1 + b} - \frac{a}{1 + a} = \frac{b(1 + a) - a(1 + b)}{(1 + a)(1 + b)} = \frac{b - a}{(1 + a)(1 + b)}$.

(b) If $0 < a < b$, then $b - a > 0$, $1 + a > 0$ and $1 + b > 0$, so $f(b) - f(a) > 0$, that is $f(a) < f(b)$.

(c) Take $a = -2$ and $b = 0$. Then $a < b$, but $f(-2) = \frac{-2}{-1} = 2$ and $f(0) = 0$, so $f(a) > f(b)$. Here $(1 + a)(1 + b) = (-1)(1) < 0$, so the difference in (a) is negative. Whenever $a < -1 < b$ the denominator is negative, so applying $f$ reverses the inequality; $f$ is strictly increasing on each piece of its domain but not on the whole domain.
--- explanation
This is the reciprocal error in disguise: $f(x) = 1 - \frac{1}{1 + x}$.
:::
