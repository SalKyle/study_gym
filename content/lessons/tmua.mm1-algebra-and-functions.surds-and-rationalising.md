---
id: tmua.mm1-algebra-and-functions.surds-and-rationalising
title: Surds and rationalising
version: 1
updated: 2026-12-29
minutes: 95
---
# Objectives
- Say exactly what a surd is, and prove that $\sqrt2$, and more generally $\sqrt n$ for any non-square positive integer $n$, is irrational.
- State and prove the rules $\sqrt{ab} = \sqrt a\sqrt b$ and $\sqrt{a/b} = \sqrt a/\sqrt b$, with their conditions, and recognise the tempting rules that are false.
- Simplify surds such as $\sqrt{72}$ and collect like surds quickly and accurately.
- Expand brackets containing surds and use conjugates, $(a + \sqrt b)(a - \sqrt b) = a^2 - b$.
- Rationalise denominators of the forms $\dfrac{1}{\sqrt a}$, $\dfrac{1}{a + \sqrt b}$ and $\dfrac{1}{\sqrt a + \sqrt b}$, and use rationalising to make telescoping sums collapse.
- Compare the sizes of surd expressions without a calculator, squaring only when it is safe.
- Denest surds such as $\sqrt{11 + 6\sqrt2}$ and solve equations by equating rational and irrational parts, knowing why that step is valid.

# Prerequisites
- Squares up to $15^2 = 225$ and the prime factorisation of small integers.
- The laws of indices, in particular $a^{1/2} = \sqrt a$ for $a > 0$ (previous lesson).
- Expanding $(a + b)^2$ and $(a + b)(a - b)$, and solving quadratic equations by the formula.
- Proof by contradiction (Paper 2), which is how irrationality is proved.

# Why surds matter in the TMUA
The TMUA content specification lists, as item MM1.2, the "use and manipulation of surds", including simplifying and rationalising the denominator, and the GCSE toolkit item M2.11 asks you to "calculate exactly with fractions, surds and multiples of $\pi$". The word that matters is **exactly**. The TMUA forbids calculators, and its answer options are almost always exact forms such as $\tfrac{3 + \sqrt5}{2}$ or $4\sqrt3 - 6$. A decimal approximation will not tell you which option is right if two of them differ in the third decimal place, and the question writers make sure that they sometimes do.

Surds come up in every part of Paper 1. The quadratic formula produces them. Pythagoras's theorem produces them. The exact values $\sin 60^\circ = \tfrac{\sqrt3}{2}$ and $\tan 30^\circ = \tfrac{1}{\sqrt3}$ produce them. The distance between two points, the radius of a circle from its equation, the intersection of a line and a curve: all produce surds. Very often the last step of a TMUA question is "simplify this surd expression and match it to an option", and the marks are lost there, on arithmetic, after all the real thinking was done.

They also appear in Paper 2. "Prove that $\sqrt2$ is irrational" is the classic example of proof by contradiction, and the official *Notes on Logic and Proof* use it. Purported proofs that use a false surd rule, such as $\sqrt{a + b} = \sqrt a + \sqrt b$ or $\sqrt{ab} = \sqrt a \sqrt b$ with negative $a$ and $b$, are natural "find the error" questions.

So this lesson aims at two things: complete reliability on routine manipulation, so that it costs you no time and no marks, and a clear understanding of when each rule is valid, so that you can spot an invalid step instantly.

Pause and predict: without a calculator, is $\sqrt{10} + \sqrt{7}$ bigger or smaller than $\sqrt{11} + \sqrt{6}$? Note your guess. We will settle it in the section on comparing sizes.

# What a surd is, and why $\sqrt2$ is irrational
A **surd** is an irrational root of a rational number, such as $\sqrt2$, $\sqrt[3]{5}$ or $3\sqrt7$. In the TMUA the word almost always means a square root. The number $\sqrt9 = 3$ is not a surd, because it is rational; $\sqrt{\tfrac{4}{9}} = \tfrac23$ is not a surd either. So the first question about any square root is: is it rational or not?

Recall that a number is **rational** if it can be written as $\tfrac pq$ with $p$ and $q$ integers and $q \ne 0$, and **irrational** otherwise. Here is the classic proof, written the way a TMUA Paper 2 option or an A level mark scheme expects.

**Theorem.** $\sqrt2$ is irrational.

*Proof.* Suppose, for contradiction, that $\sqrt2$ is rational. Then $\sqrt 2 = \tfrac pq$ for positive integers $p$, $q$, and we may assume the fraction is in lowest terms, so $p$ and $q$ have no common factor greater than 1. Squaring, $2 = \tfrac{p^2}{q^2}$, so $p^2 = 2q^2$. Hence $p^2$ is even. If $p$ were odd, $p^2$ would be odd (the square of an odd number is odd), so $p$ is even: $p = 2r$ for some integer $r$. Then $4r^2 = 2q^2$, so $q^2 = 2r^2$, and by the same argument $q$ is even. So $p$ and $q$ are both even, which contradicts the assumption that the fraction was in lowest terms. Hence $\sqrt2$ is irrational. $\square$

Every step is worth understanding, because Paper 2 questions take proofs like this and ask which step is necessary or which could be removed. The two key facts are "$p^2$ even implies $p$ even" (proved by its contrapositive: odd times odd is odd) and the choice of lowest terms, which makes "both even" a contradiction.

The same idea proves much more. **Theorem.** If $n$ is a positive integer that is not a perfect square, then $\sqrt n$ is irrational.

*Proof.* Suppose $\sqrt n = \tfrac pq$ in lowest terms, so $p^2 = nq^2$. Take any prime $r$ that divides $q$. Then $r$ divides $nq^2 = p^2$, so $r$ divides $p$ (a prime dividing a product divides one of the factors). That contradicts lowest terms, so $q$ has no prime factors: $q = 1$. Then $n = p^2$ is a perfect square, contrary to the hypothesis. $\square$

So $\sqrt2$, $\sqrt3$, $\sqrt5$, $\sqrt6$, $\sqrt7$, $\sqrt8$, $\sqrt{10}$ are all irrational, while $\sqrt1$, $\sqrt4$, $\sqrt9$ are integers. There is no in-between: the square root of a positive integer is either an integer or irrational. That single fact is useful in Paper 2 questions about when an expression can be rational.

What about combinations? $\sqrt2 + \sqrt3$ is irrational too, by a neat argument: if $\sqrt2 + \sqrt3 = s$ were rational, then squaring gives $5 + 2\sqrt6 = s^2$, so $\sqrt6 = \tfrac{s^2 - 5}{2}$ would be rational, which is false because 6 is not a square. But be careful: sums and products of irrationals can be rational. $\sqrt2 \times \sqrt2 = 2$ and $(1 + \sqrt2) + (1 - \sqrt2) = 2$. "Irrational plus irrational is irrational" is false, a standard Paper 2 trap.

::: viz svg | A spiral of right-angled triangles, each with an outer side of length 1. Starting from a hypotenuse of length 1, each new hypotenuse is $\sqrt{2}$, $\sqrt{3}$, $\sqrt{4} = 2$, $\sqrt5$ by Pythagoras. Notice that the surd lengths can be drawn exactly with ruler and compass even though their decimal expansions never end or repeat.
<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1.5">
<polygon points="100,120 145,120 145,75"/>
<polygon points="100,120 145,75 113.2,43.2"/>
<polygon points="100,120 113.2,43.2 68.8,35.6"/>
<polygon points="100,120 68.8,35.6 26.6,51.2"/>
<text x="119" y="133" fill="currentColor" stroke="none" font-size="10">1</text>
<text x="149" y="100" fill="currentColor" stroke="none" font-size="10">1</text>
<text x="132" y="57" fill="currentColor" stroke="none" font-size="10">1</text>
<text x="88" y="32" fill="currentColor" stroke="none" font-size="10">1</text>
<text x="42" y="38" fill="currentColor" stroke="none" font-size="10">1</text>
<text x="116" y="104" fill="currentColor" stroke="none" font-size="10">√2</text>
<text x="98" y="84" fill="currentColor" stroke="none" font-size="10">√3</text>
<text x="80" y="86" fill="currentColor" stroke="none" font-size="10">2</text>
<text x="52" y="96" fill="currentColor" stroke="none" font-size="10">√5</text>
</svg>
:::

Pause and predict: is $\sqrt{12} \times \sqrt{3}$ rational or irrational? (It is $\sqrt{36} = 6$, rational, even though both factors are irrational.)

# The rules for square roots, and the false ones
Throughout, $\sqrt a$ means the **non-negative** square root of $a \ge 0$: the unique number $s \ge 0$ with $s^2 = a$. The TMUA specification uses this convention, and every rule below depends on it.

**Rule 1.** For $a \ge 0$ and $b \ge 0$, $\sqrt{ab} = \sqrt a\,\sqrt b$.

*Proof.* The number $\sqrt a \sqrt b$ is non-negative (a product of non-negative numbers), and its square is $(\sqrt a)^2(\sqrt b)^2 = ab$. So it is the non-negative number whose square is $ab$, which by definition is $\sqrt{ab}$. $\square$

**Rule 2.** For $a \ge 0$ and $b > 0$, $\sqrt{\dfrac ab} = \dfrac{\sqrt a}{\sqrt b}$.

*Proof.* The same argument: $\dfrac{\sqrt a}{\sqrt b} \ge 0$ and its square is $\dfrac ab$. $\square$

These are Laws 4 and 5 of indices with index $\tfrac12$. The proofs show why the conditions matter: the argument needs both sides to be non-negative, and it needs $\sqrt a$ and $\sqrt b$ to exist as real numbers.

**Rule 3.** For every real $x$, $\sqrt{x^2} = |x|$, and for $x \ge 0$, $(\sqrt x)^2 = x$.

Now the false rules, each of which appears in purported proofs.

- $\sqrt{a + b} = \sqrt a + \sqrt b$ is **false**. Counterexample: $\sqrt{9 + 16} = \sqrt{25} = 5$, but $\sqrt9 + \sqrt{16} = 7$. In fact for positive $a$ and $b$ we always have $\sqrt{a + b} < \sqrt a + \sqrt b$, because squaring the right side gives $a + b + 2\sqrt{ab}$, which is bigger than $a + b$.
- $\sqrt{a - b} = \sqrt a - \sqrt b$ is **false**: $\sqrt{25 - 16} = 3$ but $5 - 4 = 1$.
- $\sqrt{ab} = \sqrt a\sqrt b$ for **negative** $a$ and $b$ is false, or rather meaningless among the real numbers, and it leads to nonsense if you pretend otherwise: "$1 = \sqrt{1} = \sqrt{(-1)(-1)} = \sqrt{-1}\sqrt{-1} = -1$". The faulty step applies Rule 1 outside its conditions.
- $\sqrt{x^2} = x$ is false for negative $x$; the correct statement is Rule 3.

::: viz plot x=0:16 y=0:9 | The curves $y = \sqrt{x + b}$ and $y = \sqrt{x} + \sqrt{b}$. Start with b = 9. The second curve is always above the first, so $\sqrt{a + b} = \sqrt a + \sqrt b$ is false. Find x = 16 and read off 5 against 7. Now slide b down to 0: the curves meet, because the rule only "works" when one of the numbers is 0.
y = sqrt(x + b)
y = sqrt(x) + sqrt(b)
param b = 9 [0, 16]
:::

It helps to see the difference between the true and false rules as a matter of **which operations commute with square rooting**. Square rooting commutes with multiplication and division (for non-negative numbers): it does not matter whether you multiply first and then root, or root first and then multiply. It does **not** commute with addition or subtraction. That is the same as saying the square root function is not linear: the graph of $y = \sqrt x$ is curved, so the root of a sum is not the sum of the roots.

Pause and predict: is $\sqrt{x^2 + 9} = x + 3$ ever true? (Squaring the right side gives $x^2 + 6x + 9$, so we need $6x = 0$ and $x + 3 \ge 0$: true only at $x = 0$.)

# Simplifying surds and collecting like terms
A surd $\sqrt n$ is in **simplest form** when $n$ has no square factor larger than 1. To simplify, find the **largest** square factor of $n$ and use Rule 1:

$$\sqrt{72} = \sqrt{36 \times 2} = \sqrt{36}\sqrt2 = 6\sqrt2.$$

If you do not spot the largest square factor at once, any square factor works and you repeat: $\sqrt{72} = \sqrt{4 \times 18} = 2\sqrt{18} = 2\sqrt{9 \times 2} = 6\sqrt2$. The prime factorisation is the reliable way to find it: $72 = 2^3 \times 3^2$, so pair up primes: $2^2 \times 3^2$ comes out as $2 \times 3 = 6$, leaving one 2 inside. This is the laws of indices again, $\sqrt{2^3 3^2} = 2^{3/2} 3^{1} = 2 \cdot 2^{1/2} \cdot 3$.

Surds with the same number under the root are **like surds**, and they collect just like algebraic terms, because $p\sqrt n + q\sqrt n = (p + q)\sqrt n$ is just the distributive law. So

$$\sqrt{75} + \sqrt{48} - \sqrt{27} = 5\sqrt3 + 4\sqrt3 - 3\sqrt3 = 6\sqrt3.$$

Unlike surds, such as $\sqrt2 + \sqrt3$, do not combine: $\sqrt2 + \sqrt3$ is already in simplest form and is not $\sqrt5$. The only way to tell whether two surds are "like" is to simplify each first. $\sqrt{50}$ and $\sqrt{18}$ look unrelated, but they are $5\sqrt2$ and $3\sqrt2$.

Moving a coefficient inside the root is the reverse move, and it is the quickest way to compare sizes: $3\sqrt5 = \sqrt{9 \times 5} = \sqrt{45}$, and $4\sqrt3 = \sqrt{48}$, so $4\sqrt3 > 3\sqrt5$.

Simplifying fractions under roots uses Rule 2: $\sqrt{\dfrac{8}{9}} = \dfrac{\sqrt8}{3} = \dfrac{2\sqrt2}{3}$. Mixed numbers must be turned into improper fractions first: $\sqrt{2\tfrac14} = \sqrt{\tfrac94} = \tfrac32$.

Pause and predict: simplify $\sqrt{200} - \sqrt{32} + \sqrt{8}$. (It is $10\sqrt2 - 4\sqrt2 + 2\sqrt2 = 8\sqrt2$.)

# Expanding brackets and conjugate pairs
Brackets containing surds expand exactly like algebraic brackets, with $\sqrt a \times \sqrt a = a$ used to tidy up. For example

$$(3 + \sqrt2)(5 - 2\sqrt2) = 15 - 6\sqrt2 + 5\sqrt2 - 2 \times 2 = 11 - \sqrt2.$$

Squaring needs care, because the cross term doubles:

$$(\sqrt3 + \sqrt2)^2 = 3 + 2\sqrt6 + 2 = 5 + 2\sqrt6, \qquad (2 - \sqrt3)^2 = 4 - 4\sqrt3 + 3 = 7 - 4\sqrt3.$$

The single most useful product is the **difference of two squares**:

$$(a + \sqrt b)(a - \sqrt b) = a^2 - b, \qquad (\sqrt a + \sqrt b)(\sqrt a - \sqrt b) = a - b.$$

The cross terms cancel and every surd disappears. The two factors are called **conjugates** of each other: the conjugate of $a + \sqrt b$ is $a - \sqrt b$, obtained by changing the sign in front of the surd. Some examples:

$$(2 + \sqrt3)(2 - \sqrt3) = 4 - 3 = 1, \qquad (\sqrt7 + \sqrt5)(\sqrt7 - \sqrt5) = 2, \qquad (3\sqrt2 + 4)(3\sqrt2 - 4) = 18 - 16 = 2.$$

Conjugates also give a clean way to compute powers. Let $x = 1 + \sqrt2$. Then

$$x^2 = 1 + 2\sqrt2 + 2 = 3 + 2\sqrt2, \qquad x^3 = (3 + 2\sqrt2)(1 + \sqrt2) = 3 + 3\sqrt2 + 2\sqrt2 + 4 = 7 + 5\sqrt2,$$

and $x^4 = (3 + 2\sqrt2)^2 = 9 + 12\sqrt2 + 8 = 17 + 12\sqrt2$. Each power has the form $p + q\sqrt2$ with integers $p$, $q$, and the conjugate power $(1 - \sqrt2)^n$ is $p - q\sqrt2$, with the same $p$ and $q$. That is because replacing $\sqrt2$ by $-\sqrt2$ throughout a calculation is harmless: $-\sqrt2$ also squares to 2. Adding the two kills the surd: $(1 + \sqrt2)^4 + (1 - \sqrt2)^4 = 34$, an integer. TMUA questions like this a lot.

Pause and predict: expand $(\sqrt5 - 1)(\sqrt5 + 3)$. (It is $5 + 3\sqrt5 - \sqrt5 - 3 = 2 + 2\sqrt5$.)

# Rationalising denominators
To **rationalise the denominator** of a fraction is to rewrite it as an equal fraction with a rational denominator. The reason is practical: it makes surd expressions easy to compare, add and match to options. $\dfrac{1}{\sqrt2}$ and $\dfrac{\sqrt2}{2}$ are the same number, but only the second can be added to $\sqrt2$ at a glance.

The principle is always the same: **multiply top and bottom by something that makes the denominator rational**. This does not change the value, because you are multiplying by a form of 1.

**Type 1: a single surd.** Multiply by that surd.

$$\frac{6}{\sqrt3} = \frac{6\sqrt3}{3} = 2\sqrt3, \qquad \frac{5}{2\sqrt{10}} = \frac{5\sqrt{10}}{2 \times 10} = \frac{\sqrt{10}}{4}.$$

**Type 2: a rational number plus or minus a surd.** Multiply by the conjugate, so that the denominator becomes a difference of two squares.

**Type 3: two surds.** Again use the conjugate.

::: viz steps | Rationalising $\dfrac{3 + \sqrt2}{3 - \sqrt2}$ one step at a time. Before revealing each step, say what you would multiply by and predict the new denominator. Notice that the surd vanishes from the denominator in a single move.
**Step 1. Identify the denominator and its conjugate.**
The denominator is $3 - \sqrt2$; its conjugate is $3 + \sqrt2$ (change the sign in front of the surd).
--- step
**Step 2. Multiply top and bottom by the conjugate.**
$$\frac{3 + \sqrt2}{3 - \sqrt2} \times \frac{3 + \sqrt2}{3 + \sqrt2}$$
This is multiplying by 1, so the value is unchanged.
--- step
**Step 3. The denominator is a difference of two squares.**
$(3 - \sqrt2)(3 + \sqrt2) = 9 - 2 = 7$. Rational.
--- step
**Step 4. Expand the numerator.**
$(3 + \sqrt2)^2 = 9 + 6\sqrt2 + 2 = 11 + 6\sqrt2$. Remember the doubled cross term.
--- step
**Step 5. Write the answer and sanity-check it.**
$$\frac{11 + 6\sqrt2}{7}.$$
Check roughly: $\sqrt2 \approx 1.41$, so the original is about $4.41 / 1.59 \approx 2.78$, and $(11 + 8.49)/7 \approx 2.78$. They agree.
:::

A further example of Type 3:

$$\frac{4}{\sqrt7 + \sqrt3} = \frac{4(\sqrt7 - \sqrt3)}{7 - 3} = \sqrt7 - \sqrt3.$$

A second way to think about rationalising is **algebraic**: the fraction $\dfrac{1}{a + \sqrt b}$ is the number $y$ with $y(a + \sqrt b) = 1$, and we are looking for $y$ in the form $p + q\sqrt b$. Multiplying out, $(p + q\sqrt b)(a + \sqrt b) = (pa + qb) + (p + qa)\sqrt b$, so we need $pa + qb = 1$ and $p + qa = 0$. Solving gives $p = \dfrac{a}{a^2 - b}$ and $q = \dfrac{-1}{a^2 - b}$, that is

$$\frac{1}{a + \sqrt b} = \frac{a - \sqrt b}{a^2 - b},$$

exactly what the conjugate gives. The conjugate method is just a quick way of solving these simultaneous equations. This second view explains **why** numbers of the form $p + q\sqrt b$ are closed under division as well as addition and multiplication, which matters in later mathematics.

**Telescoping sums.** Rationalising can turn a hopeless sum into a trivial one. Each term of

$$\frac{1}{\sqrt1 + \sqrt2} + \frac{1}{\sqrt2 + \sqrt3} + \cdots + \frac{1}{\sqrt{99} + \sqrt{100}}$$

rationalises to $\dfrac{\sqrt{k+1} - \sqrt k}{(k + 1) - k} = \sqrt{k + 1} - \sqrt k$. So the sum is $(\sqrt2 - \sqrt1) + (\sqrt3 - \sqrt2) + \cdots + (\sqrt{100} - \sqrt{99})$. Everything cancels except $\sqrt{100} - \sqrt1 = 9$. The TMUA uses this idea regularly, sometimes disguised.

Pause and predict: rationalise $\dfrac{1}{\sqrt5 - 2}$. (Multiply by $\sqrt5 + 2$: the denominator is $5 - 4 = 1$, so the answer is $\sqrt5 + 2$.)

# Comparing the sizes of surd expressions
Without a calculator, how do you decide which of two surd expressions is bigger? Three methods, in order of preference.

**Method 1: move everything under one root.** $3\sqrt5 = \sqrt{45}$ and $4\sqrt3 = \sqrt{48}$, so $4\sqrt3$ is bigger. This works for single terms.

**Method 2: square both sides, when both are positive.** For $p, q > 0$, $p < q$ exactly when $p^2 < q^2$, because squaring is increasing on the positive numbers. Return to the opening prediction: compare $\sqrt{10} + \sqrt7$ with $\sqrt{11} + \sqrt6$. Both are positive, so square:

$$(\sqrt{10} + \sqrt7)^2 = 17 + 2\sqrt{70}, \qquad (\sqrt{11} + \sqrt6)^2 = 17 + 2\sqrt{66}.$$

Since $70 > 66$, the first is bigger: $\sqrt{10} + \sqrt7 > \sqrt{11} + \sqrt6$. In general, for fixed sum $a + b$, the expression $\sqrt a + \sqrt b$ is larger when $a$ and $b$ are closer together.

Squaring is **not** safe when the signs differ or are unknown. $-3 < 2$, but $9 > 4$. So before squaring, check both sides are positive, or rearrange so that they are. To compare $\sqrt7 - \sqrt5$ with $1$, note both are positive (as $\sqrt7 > \sqrt5$), so square: $12 - 2\sqrt{35}$ against $1$, that is $11$ against $2\sqrt{35} = \sqrt{140}$, that is $121$ against $140$. So $\sqrt7 - \sqrt5 < 1$. Each squaring step needed both sides positive, and was checked.

**Method 3: rationalise to compare differences.** Which is bigger, $\sqrt{101} - \sqrt{100}$ or $\sqrt{100} - \sqrt{99}$? Write each difference as a fraction:

$$\sqrt{n + 1} - \sqrt n = \frac{1}{\sqrt{n + 1} + \sqrt n}.$$

The denominator grows with $n$, so the difference shrinks: $\sqrt{101} - \sqrt{100} < \sqrt{100} - \sqrt{99}$. This also shows that $\sqrt{n + 1} - \sqrt n$ is a little less than $\dfrac{1}{2\sqrt n}$, since the denominator is a little more than $2\sqrt n$. That gives a good estimate: $\sqrt{101} \approx 10 + \tfrac{1}{20} = 10.05$ (the true value is $10.0499\ldots$).

::: viz plot x=0:10 y=0:1.2 | The gap $\sqrt{x + h} - \sqrt{x}$ between square roots a step h apart, together with the estimate $h/(2\sqrt{x})$. Start with h = 1 and notice that the gap shrinks as x grows, which is Method 3. Then slide h towards 0.1 and watch the two curves become almost identical except very close to x = 0: for small steps, the estimate is excellent.
y = sqrt(x + h) - sqrt(x)
y = h/(2*sqrt(x))
param h = 1 [0.1, 3]
:::

The estimate $\sqrt{n + h} \approx \sqrt n + \dfrac{h}{2\sqrt n}$ is the first glimpse of the derivative of $\sqrt x$, which is $\dfrac{1}{2\sqrt x}$. You will meet it properly in MM6.

Pause and predict: which is bigger, $2\sqrt7$ or $3\sqrt3$? (Compare $\sqrt{28}$ with $\sqrt{27}$: $2\sqrt7$ is bigger, just.)

# Nested surds
A **nested surd** has a surd under a root, like $\sqrt{11 + 6\sqrt2}$. Some of them can be "denested" into a simpler form, and TMUA options are often written in the denested form, so you need to recognise when two different-looking answers are equal.

The idea comes from squaring. We saw that $(\sqrt x + \sqrt y)^2 = x + y + 2\sqrt{xy}$. Read backwards, this says

$$\sqrt{(x + y) + 2\sqrt{xy}} = \sqrt x + \sqrt y \qquad (x, y \ge 0).$$

So to denest $\sqrt{a + 2\sqrt b}$, look for two non-negative numbers $x$, $y$ with **sum $a$ and product $b$**. They are the roots of $t^2 - at + b = 0$.

Example: $\sqrt{5 + 2\sqrt6}$. We need $x + y = 5$ and $xy = 6$: $x = 3$, $y = 2$. So $\sqrt{5 + 2\sqrt6} = \sqrt3 + \sqrt2$.

With a minus sign, take care over which is larger. $\sqrt{7 - 4\sqrt3}$: first write $4\sqrt3 = 2\sqrt{12}$, so we need $x + y = 7$, $xy = 12$: $x = 4$, $y = 3$. Then

$$\sqrt{7 - 2\sqrt{12}} = \sqrt4 - \sqrt3 = 2 - \sqrt3,$$

choosing the order so that the answer is positive, because a square root is never negative. Writing $\sqrt3 - 2$ would be wrong, since $\sqrt3 - 2 < 0$.

An alternative method that suits options written as $p + q\sqrt b$: set $\sqrt{11 + 6\sqrt2} = p + q\sqrt2$ with $p$, $q$ rational and square: $p^2 + 2q^2 + 2pq\sqrt2 = 11 + 6\sqrt2$. Equating rational and irrational parts (justified in the next section) gives $p^2 + 2q^2 = 11$ and $pq = 3$. Trying small integers, $p = 3$, $q = 1$ works. So $\sqrt{11 + 6\sqrt2} = 3 + \sqrt2$, which you can check: $(3 + \sqrt2)^2 = 9 + 6\sqrt2 + 2 = 11 + 6\sqrt2$.

Not every nested surd denests. $\sqrt{3 + \sqrt2}$ would need $x + y = 3$ and $4xy = 2$, giving $t^2 - 3t + \tfrac12 = 0$, whose roots are themselves surds. So nothing simpler exists in this form. In the TMUA, if a nested surd appears, it almost always denests cleanly.

# Surds in equations
**Equating rational and irrational parts.** Suppose $p$, $q$, $r$, $s$ are rational and

$$p + q\sqrt2 = r + s\sqrt2.$$

Then $p = r$ and $q = s$. *Proof.* Rearrange to $(q - s)\sqrt2 = r - p$. If $q \ne s$, divide to get $\sqrt2 = \dfrac{r - p}{q - s}$, a quotient of rationals, so rational: contradiction. So $q = s$, and then $p = r$. $\square$ The same holds with any irrational $\sqrt b$ in place of $\sqrt2$. The condition "rational" is essential: $1 + 1 \cdot \sqrt2 = (1 + \sqrt2) + 0 \cdot \sqrt2$, with "$p$" equal to 1 on one side and $1 + \sqrt2$ on the other. So whenever you equate parts, state that the coefficients are rational.

This lets you solve equations such as $(a + 2\sqrt3)(1 - \sqrt3) = b + 5\sqrt3$ with $a$, $b$ rational: the left side is $a - a\sqrt3 + 2\sqrt3 - 6 = (a - 6) + (2 - a)\sqrt3$, so $2 - a = 5$ and $b = a - 6$, giving $a = -3$, $b = -9$.

**Quadratics with surd roots.** The quadratic formula gives roots like $x = \dfrac{-2 \pm \sqrt{12}}{2} = -1 \pm \sqrt3$ for $x^2 + 2x - 2 = 0$. Always simplify the surd and cancel the common factor. Notice that the two roots are conjugates. That is no accident: if a quadratic has **rational** coefficients and one root is $p + q\sqrt b$ with $\sqrt b$ irrational, then the other root is $p - q\sqrt b$. (Sum of roots and product of roots are both rational, which forces it.) So the quadratic with roots $2 \pm \sqrt5$ is $(x - 2)^2 - 5 = x^2 - 4x - 1$.

**Equations with $\sqrt x$.** Two techniques.

*Substitution.* In $x + \sqrt x - 6 = 0$, put $u = \sqrt x \ge 0$: $u^2 + u - 6 = 0$, so $(u + 3)(u - 2) = 0$. Since $u \ge 0$, only $u = 2$ is allowed, so $x = 4$. Rejecting $u < 0$ is the same move as rejecting $u = a^x \le 0$ in the previous lesson.

*Squaring, then checking.* To solve $\sqrt{x + 5} = x - 1$, square: $x + 5 = x^2 - 2x + 1$, so $x^2 - 3x - 4 = 0$ and $x = 4$ or $x = -1$. Squaring is a one-way implication, so check both in the original. At $x = 4$: $\sqrt9 = 3 = 4 - 1$, valid. At $x = -1$: $\sqrt4 = 2$ but $x - 1 = -2$, so it is **not** a solution. It solves $-\sqrt{x + 5} = x - 1$ instead. The only solution is $x = 4$. The lesson on squaring equations in Paper 2 develops this in depth.

Pause and predict: what quadratic with integer coefficients has $3 - \sqrt2$ as a root? (The other root is $3 + \sqrt2$; sum 6, product $9 - 2 = 7$, so $x^2 - 6x + 7 = 0$.)

# Surds in geometry and trigonometry
Most surds in a TMUA paper are not set as "simplify this surd". They arrive from geometry: a length from Pythagoras, a distance between two points, a radius from the equation of a circle, or an exact trigonometric value. Being fluent with surds means you can carry these exact values through a calculation without losing accuracy or time.

**The two special triangles.** Every exact trigonometric value you need comes from two triangles, and both are full of surds.

- Half a square with sides 1: a right-angled isosceles triangle with legs 1 and hypotenuse $\sqrt{1^2 + 1^2} = \sqrt2$. So $\sin 45^\circ = \cos 45^\circ = \dfrac{1}{\sqrt2} = \dfrac{\sqrt2}{2}$, and $\tan 45^\circ = 1$.
- Half an equilateral triangle with sides 2: a right-angled triangle with hypotenuse 2, short side 1 and long side $\sqrt{2^2 - 1^2} = \sqrt3$. So $\sin 30^\circ = \tfrac12$, $\cos 30^\circ = \tfrac{\sqrt3}{2}$, $\tan 30^\circ = \tfrac{1}{\sqrt3} = \tfrac{\sqrt3}{3}$, and $\tan 60^\circ = \sqrt3$.

Notice that $\dfrac{1}{\sqrt2}$ and $\dfrac{\sqrt2}{2}$ are the same number. Options in the TMUA usually use the rationalised form, so rationalise before matching.

**An exact value you can build yourself: $\tan 15^\circ$.** Take the 30-60-90 triangle $ABC$ with the right angle at $C$, the $30^\circ$ angle at $A$, $BC = 1$, $AC = \sqrt3$ and $AB = 2$. Extend $CA$ beyond $A$ to a point $D$ with $AD = AB = 2$. Triangle $ABD$ is isosceles, so its two base angles at $D$ and $B$ are equal, and together they make the exterior angle at $A$, which is $30^\circ$. So the angle at $D$ is $15^\circ$. In the right-angled triangle $DCB$,

$$\tan 15^\circ = \frac{BC}{DC} = \frac{1}{2 + \sqrt3} = \frac{2 - \sqrt3}{(2 + \sqrt3)(2 - \sqrt3)} = \frac{2 - \sqrt3}{1} = 2 - \sqrt3.$$

Here rationalising is not cosmetic: it turns an awkward fraction into a value you can estimate at once ($2 - 1.732 = 0.268$) and compare with others. The hypotenuse $DB$ is $\sqrt{(2 + \sqrt3)^2 + 1} = \sqrt{8 + 4\sqrt3}$, which denests (as in the section on nested surds) to $\sqrt6 + \sqrt2$, because $6 + 2 = 8$ and $2\sqrt{12} = 4\sqrt3$. So $\sin 15^\circ = \dfrac{1}{\sqrt6 + \sqrt2} = \dfrac{\sqrt6 - \sqrt2}{4}$. Three ideas from this lesson, rationalising, denesting and conjugates, combine in one short calculation.

**Distances.** The distance between $(1, \sqrt3)$ and $(\sqrt3, 1)$ is

$$\sqrt{(\sqrt3 - 1)^2 + (1 - \sqrt3)^2} = \sqrt{2(4 - 2\sqrt3)} = \sqrt{8 - 4\sqrt3} = \sqrt6 - \sqrt2,$$

using $(\sqrt3 - 1)^2 = 4 - 2\sqrt3$ and the denesting of $\sqrt{8 - 2\sqrt{12}}$ with $6 + 2 = 8$, $6 \times 2 = 12$, choosing $\sqrt6 - \sqrt2 > 0$. If an option says $\sqrt6 - \sqrt2$ and your working says $\sqrt{8 - 4\sqrt3}$, you need to recognise them as equal; the quickest test is to square the option.

**Areas and ratios.** Surds in areas follow the usual rules. An equilateral triangle of side $s$ has height $\tfrac{\sqrt3}{2}s$ and area $\tfrac{\sqrt3}{4}s^2$. A ratio of two lengths such as $\dfrac{2\sqrt3}{3 + \sqrt3}$ is best rationalised at once: multiply by $3 - \sqrt3$ to get $\dfrac{6\sqrt3 - 6}{6} = \sqrt3 - 1$.

Pause and predict: a square has diagonal $6$. What is its area? (Side $\tfrac{6}{\sqrt2} = 3\sqrt2$, so area $(3\sqrt2)^2 = 18$. Quicker: area is half the square of the diagonal, $\tfrac{36}{2}$.)

# How the TMUA examines surds, and a method for each type
Surds appear in six recognisable ways.

1. **Simplify and match an option.** *Method:* simplify each surd (largest square factor), collect like surds, rationalise every denominator, and only then compare with the options. Rewrite the options into the same form if they look different.
2. **Rationalise.** *Method:* single surd, multiply by it; binomial denominator, multiply by the conjugate; expand the numerator carefully, doubling the cross term in a square.
3. **Telescoping sums.** *Method:* rationalise a general term and write it as a difference $f(k + 1) - f(k)$; then only the first and last pieces survive.
4. **Ordering.** *Method:* move coefficients inside roots; square positive quantities; use $\sqrt{n + 1} - \sqrt n = \dfrac{1}{\sqrt{n + 1} + \sqrt n}$ for differences.
5. **Find rational unknowns.** *Method:* expand, collect into "rational part + rational multiple of $\sqrt b$", and equate parts, stating that the unknowns are rational.
6. **Paper 2: rationality and errors.** *Method:* remember that the square root of a non-square integer is irrational, that sums and products of irrationals can be rational, and check every use of $\sqrt{ab} = \sqrt a\sqrt b$ and $\sqrt{x^2} = x$ for negative values.

A warning about estimates. Decimal estimates ($\sqrt2 \approx 1.414$, $\sqrt3 \approx 1.732$, $\sqrt5 \approx 2.236$) are worth knowing, because they let you rule out options that are clearly the wrong size and catch arithmetic slips. But they are a check, not a method: options in the TMUA are often designed to be close.

# Worked examples
The five examples below rise from routine collection of like surds to denesting and a careful comparison. Each ends with a check, which is the habit that saves marks under time pressure.

::: example d1 | Collecting like surds
Simplify $\sqrt{75} + \sqrt{48} - \sqrt{27}$.
--- solution
Find the largest square factor of each: $75 = 25 \times 3$, $48 = 16 \times 3$, $27 = 9 \times 3$. So

$$\sqrt{75} + \sqrt{48} - \sqrt{27} = 5\sqrt3 + 4\sqrt3 - 3\sqrt3 = 6\sqrt3.$$

Check with $\sqrt3 \approx 1.732$: the original is about $8.660 + 6.928 - 5.196 = 10.392$, and $6\sqrt3 \approx 10.392$.
:::

::: example d2 | Rationalising with the conjugate
Express $\dfrac{3 + \sqrt2}{3 - \sqrt2}$ in the form $\dfrac{a + b\sqrt2}{c}$ with integers $a$, $b$, $c$.
--- solution
Multiply numerator and denominator by the conjugate $3 + \sqrt2$:

$$\frac{(3 + \sqrt2)^2}{(3 - \sqrt2)(3 + \sqrt2)} = \frac{9 + 6\sqrt2 + 2}{9 - 2} = \frac{11 + 6\sqrt2}{7}.$$

So $a = 11$, $b = 6$, $c = 7$. A common error is to write the numerator as $9 + 2 = 11$, forgetting the cross term $6\sqrt2$.
:::

::: example d2 | A telescoping sum
Evaluate $\displaystyle\sum_{k=1}^{99} \frac{1}{\sqrt{k} + \sqrt{k+1}}$.
--- solution
Rationalise a general term using the conjugate $\sqrt{k + 1} - \sqrt k$:

$$\frac{1}{\sqrt k + \sqrt{k + 1}} = \frac{\sqrt{k + 1} - \sqrt k}{(k + 1) - k} = \sqrt{k + 1} - \sqrt k.$$

So the sum is $(\sqrt2 - \sqrt1) + (\sqrt3 - \sqrt2) + \cdots + (\sqrt{100} - \sqrt{99})$. Each $\sqrt j$ for $2 \le j \le 99$ appears once with a plus and once with a minus, so they cancel, leaving $\sqrt{100} - \sqrt1 = 10 - 1 = 9$.
:::

::: example d3 | Denesting
Show that $\sqrt{11 + 6\sqrt2} = 3 + \sqrt2$, and hence simplify $\sqrt{11 + 6\sqrt2} - \sqrt{11 - 6\sqrt2}$.
--- solution
Seek rational $p$, $q$ with $(p + q\sqrt2)^2 = 11 + 6\sqrt2$. Expanding, $p^2 + 2q^2 + 2pq\sqrt2 = 11 + 6\sqrt2$. Since $p$, $q$ are rational and $\sqrt2$ is irrational, equate parts: $p^2 + 2q^2 = 11$ and $pq = 3$. The integer pair $p = 3$, $q = 1$ satisfies both. As $3 + \sqrt2 > 0$, it is the non-negative square root, so $\sqrt{11 + 6\sqrt2} = 3 + \sqrt2$.

Similarly $(3 - \sqrt2)^2 = 11 - 6\sqrt2$, and $3 - \sqrt2 > 0$ (as $\sqrt2 < 3$), so $\sqrt{11 - 6\sqrt2} = 3 - \sqrt2$.

Hence the difference is $(3 + \sqrt2) - (3 - \sqrt2) = 2\sqrt2$.

Check: the difference is positive, and squaring it directly gives $(11 + 6\sqrt2) + (11 - 6\sqrt2) - 2\sqrt{121 - 72} = 22 - 2 \times 7 = 8$, and $(2\sqrt2)^2 = 8$.
:::

::: example d3 | Ordering three sums
Put $A = \sqrt{10} + \sqrt7$, $B = \sqrt{11} + \sqrt6$ and $C = \sqrt{13} + 2$ in increasing order.
--- solution
All three are positive, so squaring preserves order. Each pair under the roots has sum 17:

$$A^2 = 17 + 2\sqrt{70}, \qquad B^2 = 17 + 2\sqrt{66}, \qquad C^2 = 13 + 4\sqrt{13} + 4 = 17 + 2\sqrt{52}.$$

Since $52 < 66 < 70$, we get $C^2 < B^2 < A^2$, so $C < B < A$.

The pattern: for a fixed sum $a + b$, $\sqrt a + \sqrt b$ is largest when $a$ and $b$ are closest together, because the product $ab$ is then largest.
:::

::: stretch | Rationalising with cube roots
Let $c = \sqrt[3]{2}$, so that $c^3 = 2$.

(a) Using the identity $(c - 1)(c^2 + c + 1) = c^3 - 1$, show that $\dfrac{1}{1 + \sqrt[3]{2} + \sqrt[3]{4}} = \sqrt[3]{2} - 1$.

(b) Using $(c + 1)(c^2 - c + 1) = c^3 + 1$, rationalise $\dfrac{1}{1 + \sqrt[3]{2}}$.

(c) Explain why multiplying by the "conjugate" $1 - \sqrt[3]{2}$ would not rationalise the denominator in (b).
--- solution
(a) Note $\sqrt[3]{4} = c^2$. Then $(c - 1)(c^2 + c + 1) = c^3 - 1 = 2 - 1 = 1$, so $c^2 + c + 1$ and $c - 1$ are reciprocals: $\dfrac{1}{1 + c + c^2} = c - 1 = \sqrt[3]{2} - 1$.

(b) $(1 + c)(1 - c + c^2) = 1 + c^3 = 3$. So $\dfrac{1}{1 + c} = \dfrac{1 - c + c^2}{3} = \dfrac{1 - \sqrt[3]{2} + \sqrt[3]{4}}{3}$.

(c) $(1 + c)(1 - c) = 1 - c^2 = 1 - \sqrt[3]{4}$, which is still irrational. The square-root conjugate works because squaring removes a square root; for a cube root you need the factor that completes a sum or difference of **cubes**.

Check of (b) numerically: $\sqrt[3]{2} \approx 1.2599$, so $\tfrac{1}{2.2599} \approx 0.4425$, and $\tfrac{1 - 1.2599 + 1.5874}{3} \approx 0.4425$.
:::

# Common mistakes
- Writing $\sqrt{a + b} = \sqrt a + \sqrt b$ or $\sqrt{a - b} = \sqrt a - \sqrt b$.
- Forgetting the cross term when squaring: $(3 + \sqrt2)^2 = 11 + 6\sqrt2$, not $11$.
- Not taking the **largest** square factor, leaving answers such as $2\sqrt{18}$ unsimplified.
- Combining unlike surds: $\sqrt2 + \sqrt3 \ne \sqrt5$.
- Multiplying only the denominator by the conjugate, which changes the value of the fraction.
- Squaring an inequality whose sides are not both positive.
- Choosing the negative order when denesting: $\sqrt{7 - 4\sqrt3} = 2 - \sqrt3$, not $\sqrt3 - 2$.
- Equating rational and irrational parts without knowing the coefficients are rational.
- Keeping the extra solution produced by squaring, such as $x = -1$ in $\sqrt{x + 5} = x - 1$.
- Assuming "irrational plus irrational is irrational" or "irrational times irrational is irrational".

# Exam technique
- Before comparing with the options, put your answer in the simplest form: simplified surds, rational denominator, common factors cancelled. If the options are in another form, convert them, not your answer.
- Use decimal estimates to eliminate options of the wrong size, then decide between close options exactly.
- When a sum has many terms of the form $\dfrac{1}{\sqrt k + \sqrt{k + 1}}$, expect a telescope.
- For "which is largest", put coefficients inside the root, then square if necessary, checking signs first.
- In Paper 2, any step of the form $\sqrt{ab} = \sqrt a\sqrt b$, $\sqrt{x^2} = x$ or "square both sides" deserves a test with negative numbers.
- Never leave a TMUA question blank; there is no penalty for a wrong answer.

# Board notes
- TMUA: MM1.2 "use and manipulation of surds", including rationalising the denominator, and GCSE item M2.11 on exact calculation with surds. No calculator.
- A level Mathematics (AQA 7357, Edexcel 9MA0, OCR H240): surds and rationalising are in the first algebra unit; the proof that $\sqrt2$ is irrational is named explicitly in the proof content of all three boards.
- A level Further Mathematics: complex conjugates in the complex numbers unit behave exactly like surd conjugates, with $i = \sqrt{-1}$.
- Cambridge Part IA: irrationality proofs of this kind open Discrete Mathematics, and the idea of numbers $p + q\sqrt2$ forming a closed system reappears in Groups, Rings and Modules for mathematicians.

# Connections
- Laws of indices: $\sqrt a = a^{1/2}$, and the surd rules are the index laws with index $\tfrac12$.
- Quadratics: the formula produces surd roots in conjugate pairs; the discriminant decides whether a surd appears.
- Proof by contradiction: the irrationality of $\sqrt n$ is the standard example.
- Squaring equations and extra solutions (Paper 2): squaring is one-way, so every solution from squaring must be checked.
- Trigonometry: exact values such as $\sin 45^\circ = \tfrac{\sqrt2}{2}$ arrive already rationalised.
- Computer Science: square roots of non-squares cannot be stored exactly in floating point, which is why exact arithmetic systems keep $\sqrt2$ symbolic, just as you do by hand.

# Summary
- A surd is an irrational root. $\sqrt n$ for a positive integer $n$ is either an integer or irrational.
- $\sqrt{ab} = \sqrt a\sqrt b$ and $\sqrt{a/b} = \sqrt a/\sqrt b$ for non-negative $a$, $b$ (with $b \ne 0$ in the quotient); square roots do not split over sums.
- Simplify using the largest square factor; collect only like surds.
- Conjugates multiply to a rational number: $(a + \sqrt b)(a - \sqrt b) = a^2 - b$.
- Rationalise by multiplying top and bottom by the surd or by the conjugate.
- Compare positive quantities by squaring; compare differences by rationalising.
- $\sqrt{(x + y) + 2\sqrt{xy}} = \sqrt x + \sqrt y$ denests nested surds; equate rational and irrational parts only for rational coefficients.

# Sources
- UAT-UK, *TMUA Content Specification*, MM1.2 (use and manipulation of surds, rationalising the denominator) and GCSE item M2.11.
- UAT-UK, *Notes on Logic and Proof* (June 2025), proof by contradiction and the irrationality of $\sqrt2$.
- Richard Hammack, *Book of Proof*, Chapter 6 (proof by contradiction), including the proof that $\sqrt2$ is irrational.
- UAT-UK TMUA preparation materials and past papers (esat-tmua.ac.uk/prepare), Paper 1 questions on surds, used for style only.
- Underground Mathematics (undergroundmathematics.org), resources on surds and roots.

# Retrieval
Q: What is a surd?
A: An irrational root of a rational number, such as $\sqrt2$ or $\sqrt[3]{5}$.
Q: For a positive integer $n$, when is $\sqrt n$ irrational?
A: Exactly when $n$ is not a perfect square.
Q: Give a counterexample to $\sqrt{a + b} = \sqrt a + \sqrt b$.
A: $a = 9$, $b = 16$: $\sqrt{25} = 5$ but $3 + 4 = 7$.
Q: What is the conjugate of $5 - 2\sqrt3$, and what is their product?
A: $5 + 2\sqrt3$; the product is $25 - 12 = 13$.
Q: Rationalise $\dfrac{1}{\sqrt5 - 2}$.
A: $\sqrt5 + 2$.
Q: What does $\sum_{k=1}^{99} \dfrac{1}{\sqrt k + \sqrt{k + 1}}$ equal?
A: $9$.
Q: When is it safe to square both sides of an inequality?
A: When both sides are known to be non-negative.
Q: Denest $\sqrt{5 + 2\sqrt6}$.
A: $\sqrt3 + \sqrt2$.
Q: When can you equate rational and irrational parts of $p + q\sqrt2 = r + s\sqrt2$?
A: When $p$, $q$, $r$, $s$ are all rational.
Q: Which root of $\sqrt{x + 5} = x - 1$ is extra, introduced by squaring?
A: $x = -1$.

# Questions
::: q mcq d1 id=surd-01 sec=1 kind=detail
Which item of the TMUA content specification covers the use and manipulation of surds, including rationalising the denominator?
- [ ] MM1.1
- [x] MM1.2
- [ ] MM1.3
- [ ] MM2.1
- [ ] Arg3
--- explanation
MM1.2 covers surds. MM1.1 is the laws of indices, MM1.3 is quadratics, MM2 is exponentials and logarithms, and Arg items are Paper 2 logic.
:::

::: q mcq d1 id=surd-02 sec=2
Which of the following numbers is irrational?
- [ ] $\sqrt{\tfrac{9}{4}}$
- [ ] $\sqrt{12} \times \sqrt{3}$
- [x] $\sqrt{18}$
- [ ] $(1 + \sqrt2) + (1 - \sqrt2)$
- [ ] $\sqrt{0.01}$
- [ ] $\sqrt{2\tfrac14}$
--- explanation
$\sqrt{18} = 3\sqrt2$ is irrational. The others are $\tfrac32$, $6$, $2$, $0.1$ and $\tfrac32$, all rational. Two of them show that sums and products of irrationals can be rational.
:::

::: q mcq d2 id=surd-03 sec=2 kind=detail
In the proof by contradiction that $\sqrt2$ is irrational, why is it assumed that $\tfrac pq$ is in lowest terms?
- [ ] So that $p$ and $q$ are both odd.
- [ ] So that $q = 1$.
- [x] So that concluding "$p$ and $q$ are both even" gives a contradiction.
- [ ] So that $p^2 = 2q^2$ can be divided by 2.
- [ ] It is not needed; the proof works without it.
--- explanation
The proof shows both $p$ and $q$ are even. That is only a contradiction if the fraction was assumed to have no common factor. Lowest terms does not force both to be odd (one could be even), and it does not force $q = 1$.
:::

::: q mcq d2 id=surd-04 sec=2
Which of the following statements is true?
- [ ] The sum of two irrational numbers is always irrational.
- [ ] The product of two irrational numbers is always irrational.
- [x] If $n$ is a positive integer, then $\sqrt n$ is either an integer or irrational.
- [ ] $\sqrt n$ is irrational for every even positive integer $n$.
- [ ] $\sqrt n$ is rational only when $n$ is prime.
--- explanation
The theorem in the lesson. The first two fail with $\sqrt2 + (-\sqrt2) = 0$ and $\sqrt2 \times \sqrt2 = 2$. $\sqrt4 = 2$ kills the fourth, and $\sqrt2$ is irrational although 2 is prime, which kills the fifth.
:::

::: q mcq d1 id=surd-05 sec=3 kind=detail
For which real numbers $a$ and $b$ is the rule $\sqrt{ab} = \sqrt a\sqrt b$ valid (with real square roots)?
- [ ] All real $a$ and $b$
- [x] $a \ge 0$ and $b \ge 0$
- [ ] $ab \ge 0$
- [ ] $a > 0$ and $b > 0$ only, never with zero
- [ ] Only when $a = b$
--- explanation
The proof needs $\sqrt a$ and $\sqrt b$ to exist, so $a, b \ge 0$; zero is fine. $ab \ge 0$ allows both negative, where $\sqrt a$ is not a real number, giving the false "$1 = \sqrt{(-1)(-1)} = \sqrt{-1}\sqrt{-1} = -1$".
:::

::: q mcq d2 id=surd-06 sec=3
For how many real values of $x$ is $\sqrt{x^2 + 9} = x + 3$?
- [ ] None
- [x] Exactly one
- [ ] Exactly two
- [ ] All $x \ge -3$
- [ ] All real $x$
--- explanation
Both sides must be non-negative, so $x \ge -3$; squaring gives $x^2 + 9 = x^2 + 6x + 9$, so $x = 0$, which satisfies $x \ge -3$. "All real $x$" is the false rule $\sqrt{a + b} = \sqrt a + \sqrt b$ with $a = x^2$, together with $\sqrt{x^2} = x$.
:::

::: q mcq d1 id=surd-07 sec=4
Simplify $\sqrt{200} - \sqrt{32} + \sqrt8$.
- [ ] $\sqrt{176}$
- [x] $8\sqrt2$
- [ ] $4\sqrt{11}$
- [ ] $6\sqrt2$
- [ ] $12\sqrt2$
--- explanation
$10\sqrt2 - 4\sqrt2 + 2\sqrt2 = 8\sqrt2$. $\sqrt{176} = 4\sqrt{11}$ comes from combining under one root, which is not allowed. $6\sqrt2$ subtracts the $2\sqrt2$; $12\sqrt2$ adds the $4\sqrt2$.
:::

::: q mcq d1 id=surd-08 sec=4 kind=detail
Which is larger, $4\sqrt3$ or $3\sqrt5$, and why?
- [x] $4\sqrt3$, because it equals $\sqrt{48}$ and $3\sqrt5 = \sqrt{45}$.
- [ ] $3\sqrt5$, because $5 > 3$.
- [ ] $3\sqrt5$, because it equals $\sqrt{75}$.
- [ ] They are equal.
- [ ] $4\sqrt3$, because $4 > 3$.
--- explanation
Moving the coefficient inside squares it: $16 \times 3 = 48$ and $9 \times 5 = 45$. Comparing only the coefficients or only the surds is not a valid method, even when it happens to give the right answer, as the last option does.
:::

::: q mcq d1 id=surd-09 sec=5
Expand and simplify $(\sqrt5 - 1)(\sqrt5 + 3)$.
- [ ] $2$
- [ ] $8 + 2\sqrt5$
- [x] $2 + 2\sqrt5$
- [ ] $2 + 4\sqrt5$
- [ ] $5 - 3$
--- explanation
$5 + 3\sqrt5 - \sqrt5 - 3 = 2 + 2\sqrt5$. The option $2$ treats the brackets as conjugates, which they are not. $2 + 4\sqrt5$ adds the surd terms instead of subtracting.
:::

::: q mcq d2 id=surd-10 sec=5
What is $(1 + \sqrt2)^4 + (1 - \sqrt2)^4$?
- [ ] $0$
- [ ] $17$
- [ ] $24\sqrt2$
- [x] $34$
- [ ] $2$
- [ ] $17 + 12\sqrt2$
--- explanation
$(1 \pm \sqrt2)^2 = 3 \pm 2\sqrt2$, so $(1 \pm \sqrt2)^4 = (3 \pm 2\sqrt2)^2 = 17 \pm 12\sqrt2$. Adding, the surds cancel: $34$. $17 + 12\sqrt2$ is just the first term.
:::

::: q numeric d1 id=surd-11 sec=5 kind=detail answer=1 tol=0
Evaluate $(2 + \sqrt3)(2 - \sqrt3)$.
--- explanation
Difference of two squares: $4 - 3 = 1$. So $2 + \sqrt3$ and $2 - \sqrt3$ are reciprocals of each other.
:::

::: q mcq d1 id=surd-12 sec=6
Rationalise $\dfrac{5}{2\sqrt{10}}$.
- [x] $\dfrac{\sqrt{10}}{4}$
- [ ] $\dfrac{5\sqrt{10}}{10}$
- [ ] $\dfrac{\sqrt{10}}{2}$
- [ ] $\dfrac{5\sqrt{10}}{2}$
- [ ] $\dfrac{1}{4}$
--- explanation
$\dfrac{5\sqrt{10}}{2 \times 10} = \dfrac{5\sqrt{10}}{20} = \dfrac{\sqrt{10}}{4}$. $\dfrac{5\sqrt{10}}{10}$ forgets the factor 2 in the denominator; $\dfrac{\sqrt{10}}{2}$ also loses it.
:::

::: q mcq d2 id=surd-13 sec=6
Which of the following equals $\dfrac{4}{\sqrt7 + \sqrt3}$?
- [ ] $\sqrt7 + \sqrt3$
- [x] $\sqrt7 - \sqrt3$
- [ ] $\dfrac{\sqrt7 - \sqrt3}{4}$
- [ ] $\dfrac{4}{\sqrt{10}}$
- [ ] $4(\sqrt7 - \sqrt3)$
- [ ] $\sqrt3 - \sqrt7$
--- explanation
Multiply by $\sqrt7 - \sqrt3$: the denominator is $7 - 3 = 4$, so the answer is $\sqrt7 - \sqrt3$. $\dfrac{4}{\sqrt{10}}$ uses the false rule $\sqrt7 + \sqrt3 = \sqrt{10}$; $\sqrt3 - \sqrt7$ is negative, but the original is positive.
:::

::: q numeric d2 id=surd-14 sec=6 answer=9 tol=0
Evaluate $\displaystyle\sum_{k=1}^{99} \frac{1}{\sqrt k + \sqrt{k + 1}}$.
--- explanation
Each term rationalises to $\sqrt{k + 1} - \sqrt k$, so the sum telescopes to $\sqrt{100} - \sqrt1 = 9$.
:::

::: q numeric d3 id=surd-15 sec=6 answer=13 tol=0
For how many of the integers $n = 1, 2, \ldots, 200$ is the sum $\displaystyle\sum_{k=1}^{n} \frac{1}{\sqrt k + \sqrt{k + 1}}$ a whole number?
--- explanation
The sum telescopes to $\sqrt{n + 1} - 1$, which is a whole number exactly when $n + 1$ is a perfect square (otherwise $\sqrt{n + 1}$ is irrational). With $2 \le n + 1 \le 201$, the squares are $2^2, 3^2, \ldots, 14^2 = 196$, which is **13** values. ($15^2 = 225$ is too big.)
:::

::: q mcq d2 id=surd-16 sec=7
Which is bigger, $\sqrt7 - \sqrt5$ or $1$?
- [ ] $\sqrt7 - \sqrt5$
- [x] $1$
- [ ] They are equal.
- [ ] It cannot be decided without a calculator.
--- explanation
Both are positive, so square: $12 - 2\sqrt{35}$ against $1$, so $11$ against $2\sqrt{35} = \sqrt{140}$. Square again (both positive): $121 < 140$. So $\sqrt7 - \sqrt5 < 1$.
:::

::: q mcq d2 id=surd-17 sec=7 kind=detail
Why is $\sqrt{101} - \sqrt{100}$ smaller than $\sqrt{100} - \sqrt{99}$?
- [x] Each equals $\dfrac{1}{\sqrt{n + 1} + \sqrt n}$ for the appropriate $n$, and the denominator is larger for $n = 100$.
- [ ] Because $101 - 100 = 100 - 99$.
- [ ] Because $\sqrt{101}$ is irrational and $\sqrt{100}$ is not.
- [ ] Because squaring both sides gives $1 < 1$.
- [ ] It is not smaller; they are equal.
--- explanation
Rationalising turns each difference into a fraction with numerator 1; the bigger denominator gives the smaller value. Equal differences under the roots do not give equal differences of roots, since the square root curve flattens.
:::

::: q mcq d2 id=surd-18 sec=8
Which of the following equals $\sqrt{7 - 4\sqrt3}$?
- [ ] $\sqrt3 - 2$
- [x] $2 - \sqrt3$
- [ ] $2 + \sqrt3$
- [ ] $\sqrt7 - 2\sqrt[4]{3}$
- [ ] $4 - \sqrt3$
--- explanation
$(2 - \sqrt3)^2 = 4 - 4\sqrt3 + 3 = 7 - 4\sqrt3$, and $2 - \sqrt3 > 0$, so it is the square root. $\sqrt3 - 2$ has the same square but is negative, so it cannot be a square root. $2 + \sqrt3$ squares to $7 + 4\sqrt3$.
:::

::: q mcq d3 id=surd-19 sec=8 kind=detail
To denest $\sqrt{a + 2\sqrt b}$ as $\sqrt x + \sqrt y$, the numbers $x$ and $y$ must have:
- [x] sum $a$ and product $b$
- [ ] sum $2a$ and product $b$
- [ ] sum $a$ and product $2b$
- [ ] sum $b$ and product $a$
- [ ] difference $a$ and product $b$
--- explanation
$(\sqrt x + \sqrt y)^2 = (x + y) + 2\sqrt{xy}$, so $x + y = a$ and $xy = b$. They are the roots of $t^2 - at + b = 0$.
:::

::: q mcq d2 id=surd-20 sec=9
Given that $a$ and $b$ are rational and $(a + 2\sqrt3)(1 - \sqrt3) = b + 5\sqrt3$, what is $a + b$?
- [ ] $-3$
- [ ] $-9$
- [x] $-12$
- [ ] $3$
- [ ] $12$
--- explanation
The left side is $(a - 6) + (2 - a)\sqrt3$. As $a$, $b$ are rational, equate parts: $2 - a = 5$ so $a = -3$, and $b = a - 6 = -9$. So $a + b = -12$. The options $-3$ and $-9$ are $a$ and $b$ separately.
:::

::: q mcq d2 id=surd-21 sec=9
Which quadratic equation with integer coefficients has $3 - \sqrt2$ as a root?
- [ ] $x^2 - 6x + 11 = 0$
- [x] $x^2 - 6x + 7 = 0$
- [ ] $x^2 + 6x + 7 = 0$
- [ ] $x^2 - 3x + 2 = 0$
- [ ] $x^2 - 6x - 7 = 0$
--- explanation
The other root is the conjugate $3 + \sqrt2$. Sum $6$, product $9 - 2 = 7$, so $x^2 - 6x + 7 = 0$. The option with $11$ adds $9 + 2$ instead of subtracting.
:::

::: q mcq d2 id=surd-22 sec=9 kind=detail
A student solves $\sqrt{x + 5} = x - 1$ by squaring and finds $x = 4$ and $x = -1$. What should they conclude?
- [ ] Both are solutions.
- [x] Only $x = 4$ is a solution; $x = -1$ was introduced by squaring.
- [ ] Only $x = -1$ is a solution.
- [ ] Neither is a solution.
- [ ] There are infinitely many solutions.
--- explanation
At $x = -1$, the left side is $\sqrt4 = 2$ and the right side is $-2$. Squaring is a one-way implication, so every candidate must be checked in the original equation.
:::

::: q mcq d1 id=surd-23 sec=11 kind=detail
According to the lesson, what is the right role for decimal estimates such as $\sqrt3 \approx 1.732$ in a TMUA surd question?
- [ ] They are the main method for choosing between options.
- [x] A check that rules out options of the wrong size and catches slips, not a method for deciding between close options.
- [ ] They should never be used.
- [ ] They are only allowed in Paper 2.
- [ ] They replace the need to rationalise.
--- explanation
Options are often designed to be close, so exact work decides; estimates are a quick safeguard.
:::

::: q mcq d3 id=surd-24 sec=12
Put $A = \sqrt{10} + \sqrt7$, $B = \sqrt{11} + \sqrt6$ and $C = \sqrt{13} + 2$ in increasing order.
- [ ] $A < B < C$
- [x] $C < B < A$
- [ ] $B < C < A$
- [ ] $C < A < B$
- [ ] They are all equal.
--- explanation
Squares: $A^2 = 17 + 2\sqrt{70}$, $B^2 = 17 + 2\sqrt{66}$, $C^2 = 17 + 2\sqrt{52}$. Since all are positive, squaring preserves order, so $C < B < A$. "All equal" comes from noticing only that each pair sums to 17.
:::

::: q written d2 id=surd-25 sec=6 marks=4
Express $\dfrac{2 + \sqrt5}{3 - \sqrt5}$ in the form $p + q\sqrt5$ with $p$ and $q$ rational.
--- markscheme
- M1 Multiplies numerator and denominator by $3 + \sqrt5$.
- A1 Denominator $9 - 5 = 4$.
- A1 Numerator $(2 + \sqrt5)(3 + \sqrt5) = 6 + 2\sqrt5 + 3\sqrt5 + 5 = 11 + 5\sqrt5$.
- A1 Answer $\dfrac{11}{4} + \dfrac54\sqrt5$.
--- model
$$\frac{2 + \sqrt5}{3 - \sqrt5} \times \frac{3 + \sqrt5}{3 + \sqrt5} = \frac{6 + 2\sqrt5 + 3\sqrt5 + 5}{9 - 5} = \frac{11 + 5\sqrt5}{4} = \frac{11}{4} + \frac{5}{4}\sqrt5.$$
--- explanation
Check: $\sqrt5 \approx 2.236$, so the original is $4.236 / 0.764 \approx 5.545$, and $2.75 + 1.25 \times 2.236 \approx 5.545$.
:::

::: q written d3 id=surd-26 sec=2 marks=4
Prove that $\sqrt3$ is irrational. You may use the fact that if a prime divides $m^2$ then it divides $m$.
--- markscheme
- M1 Assumes for contradiction $\sqrt3 = \dfrac pq$ with integers $p$, $q$, $q \ne 0$, in lowest terms.
- A1 Obtains $p^2 = 3q^2$ and deduces $3 \mid p$.
- A1 Writes $p = 3r$, obtains $q^2 = 3r^2$ and deduces $3 \mid q$.
- A1 States the contradiction with lowest terms and concludes.
--- model
Suppose for contradiction that $\sqrt3$ is rational, so $\sqrt3 = \dfrac pq$ with $p$, $q$ positive integers having no common factor greater than 1. Then $p^2 = 3q^2$, so $3$ divides $p^2$, and since 3 is prime, 3 divides $p$. Write $p = 3r$. Then $9r^2 = 3q^2$, so $q^2 = 3r^2$, and by the same reasoning 3 divides $q$. So 3 is a common factor of $p$ and $q$, a contradiction. Hence $\sqrt3$ is irrational.
--- explanation
The structure is identical to the proof for $\sqrt2$, with "even" replaced by "divisible by 3". The prime property is needed: the same argument fails for $\sqrt4$ because 4 is not prime, and indeed $\sqrt4 = 2$.
:::

::: q written d3 id=surd-27 sec=8 marks=5
(a) Find integers $p$ and $q$ such that $(p + q\sqrt3)^2 = 13 + 4\sqrt3$, with $p > 0$.
(b) Hence solve the equation $\sqrt{x} + 1 = \sqrt{13 + 4\sqrt3}$.
--- markscheme
- M1 Expands $(p + q\sqrt3)^2 = p^2 + 3q^2 + 2pq\sqrt3$.
- M1 Equates parts (rational coefficients): $p^2 + 3q^2 = 13$ and $pq = 2$.
- A1 Finds $p = 1$, $q = 2$.
- M1 Uses $\sqrt{13 + 4\sqrt3} = 1 + 2\sqrt3$ (positive), so $\sqrt x = 2\sqrt3$.
- A1 $x = 12$.
--- model
(a) $(p + q\sqrt3)^2 = p^2 + 3q^2 + 2pq\sqrt3$. With $p$, $q$ integers, equate parts: $p^2 + 3q^2 = 13$ and $pq = 2$. Trying the factor pairs of 2 with $p > 0$: $p = 2, q = 1$ gives $4 + 3 = 7$, no; $p = 1, q = 2$ gives $1 + 12 = 13$, yes. So $p = 1$, $q = 2$.
(b) Since $1 + 2\sqrt3 > 0$, $\sqrt{13 + 4\sqrt3} = 1 + 2\sqrt3$. So $\sqrt x = 2\sqrt3$, which is positive, so $x = (2\sqrt3)^2 = 12$.
--- explanation
Denesting turns an awkward equation into an easy one. The positivity check matters twice: once to choose the correct square root, once to confirm that $\sqrt x = 2\sqrt3$ has a solution.
:::

::: q mcq d2 id=surd-28 sec=10
In the lesson's construction, $\tan 15^\circ = \dfrac{1}{2 + \sqrt3}$. Which of the following is equal to it?
- [ ] $2 + \sqrt3$
- [x] $2 - \sqrt3$
- [ ] $\dfrac{2 - \sqrt3}{7}$
- [ ] $\sqrt3 - 2$
- [ ] $\dfrac{1}{\sqrt5}$
--- explanation
$(2 + \sqrt3)(2 - \sqrt3) = 1$, so the reciprocal of $2 + \sqrt3$ is $2 - \sqrt3$. The option with 7 uses $4 + 3$ instead of $4 - 3$; $\sqrt3 - 2$ is negative, but $\tan 15^\circ > 0$; $\dfrac{1}{\sqrt5}$ uses the false rule $2 + \sqrt3 = \sqrt{4 + 3}$, which would anyway give $\sqrt7$.
:::

::: q mcq d3 id=surd-29 sec=10 kind=detail
The distance between the points $(1, \sqrt3)$ and $(\sqrt3, 1)$ is:
- [ ] $\sqrt3 - 1$
- [ ] $2\sqrt2$
- [x] $\sqrt6 - \sqrt2$
- [ ] $\sqrt6 + \sqrt2$
- [ ] $0$
--- explanation
The squared distance is $2(\sqrt3 - 1)^2 = 2(4 - 2\sqrt3) = 8 - 4\sqrt3$, and $(\sqrt6 - \sqrt2)^2 = 8 - 2\sqrt{12} = 8 - 4\sqrt3$, with $\sqrt6 - \sqrt2 > 0$. $\sqrt6 + \sqrt2$ squares to $8 + 4\sqrt3$; $\sqrt3 - 1$ forgets the factor $\sqrt2$ from adding two equal squares.
:::
