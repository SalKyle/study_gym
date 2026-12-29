---
id: tmua.paper-2-errors-in-proofs.squaring-equations-and-extra-solutions
title: Squaring equations and extra solutions
version: 1
updated: 2026-12-29
minutes: 120
---
# Objectives
- State precisely what $\sqrt{a}$ means and use $\sqrt{x^2} = |x|$ correctly.
- Prove that $a = b \Rightarrow a^2 = b^2$ always holds, that $a^2 = b^2 \iff (a = b \text{ or } a = -b)$, and that squaring is reversible exactly when both sides are known to have the same sign.
- Solve equations involving square roots by squaring, and reject extra (extraneous) solutions by checking, or by a sign condition stated in advance.
- Handle equations that need squaring twice, substitutions such as $u = \sqrt{x}$, modulus equations, and trigonometric equations that are squared.
- Use squaring correctly in proofs: comparing positive quantities, and recognising when a backwards argument through a squaring step is or is not reversible.
- Answer TMUA questions that ask which values a purported solution wrongly includes, how many solutions an equation has, or which line of a proof is the first error.

# Prerequisites
- Identifying errors in purported proofs, and Dividing by zero and cancelling (in particular the idea of a forward-only step and checking candidates).
- The zero product property and factorising quadratics.
- The modulus function $|x|$, and the values of $\sin$ and $\cos$ at multiples of $\frac{\pi}{2}$.

# Why squaring matters and where it is examined
The *TMUA Notes on Logic and Proof* have a section headed "Common errors in proofs", and its first subsection is about square roots and squaring equations. The Notes make two points. First, the symbol $\sqrt{x}$ means the **positive** (more precisely, non-negative) square root, so $\sqrt{25} = 5$, not $\pm 5$. Second, squaring both sides of an equation can introduce extra solutions. Their examples are tiny on purpose: the equation $x = \sqrt{25}$ has the single solution $x = 5$, but squaring gives $x^2 = 25$, which also has $x = -5$; and the equation $x + 1 = 4$ has the single solution $x = 3$, but squaring gives $(x + 1)^2 = 16$, which also has $x = -5$. In each case, squaring has produced a new equation with **more** solutions than the old one.

This lesson is about that one phenomenon, which is the mirror image of the previous lesson. There, dividing by something that might be zero **lost** solutions. Here, squaring **adds** them. Both errors come from the same logical mistake: treating a one-way step as if it were two-way.

Squaring is not an error in itself. It is one of the most useful moves in algebra, and the only routine way to remove a square root. The error is in what you do afterwards. If you square and then simply report the solutions of the squared equation, you may report values that do not solve the original. A correct solution squares **and then checks**, or squares **after stating a condition** that makes the step reversible.

Where it is examined:

- **TMUA Paper 2**: a purported solution of an equation such as $\sqrt{x + 6} = x$ is shown with numbered steps, and you must say which values it wrongly includes, or which line first goes wrong, or which description fits. The "extra solution" is the usual answer.
- **TMUA Paper 1**: "how many real solutions" questions on radical, modulus and trigonometric equations. The candidate who squares and counts without checking gets the wrong count.
- **Proof questions**: a purported proof that squares both sides of an inequality or an equation, and then argues backwards. You must decide whether the squaring step can be reversed.

Squaring is also a model of a general fact you will meet everywhere in mathematics and computer science: applying a function that is not one-to-one loses information. The square function sends both 3 and $-3$ to 9; given only the 9, you cannot tell which you started from. In computing, a hash function does the same thing on purpose (many inputs give the same output), and the same reasoning tells you that a matching hash is evidence, not proof, that two inputs are equal.

Pause and predict: does squaring both sides of $x - 2 = 3$ introduce an extra solution? If so, what is it? (Yes. $(x - 2)^2 = 9$ gives $x - 2 = \pm 3$, so $x = 5$ or $x = -1$. The extra solution is $x = -1$, which solves $x - 2 = -3$.)

# What the square root symbol means
Every positive number has two square roots: 9 has square roots 3 and $-3$, since both square to 9. The symbol $\sqrt{9}$ is not allowed to be ambiguous, so mathematicians agree that it means one of them.

**Definition.** For $a \ge 0$, $\sqrt{a}$ is the unique **non-negative** number whose square is $a$.

So $\sqrt{9} = 3$, $\sqrt{0} = 0$, and $\sqrt{a} \ge 0$ always. The two square roots of 9 are written $\pm\sqrt{9}$, that is $3$ and $-3$. The equation $x^2 = 9$ has two solutions, $x = \pm 3$, but the expression $\sqrt{9}$ has one value, 3. These are different things, and confusing them is the root of many errors.

**Why there is exactly one such number.** If $p \ge 0$ and $q \ge 0$ both square to $a$, then $p^2 = q^2$, so $(p - q)(p + q) = 0$. Either $p = q$, or $p + q = 0$, and since both are non-negative the latter forces $p = q = 0$. So the non-negative square root is unique. (Existence, for every $a \ge 0$, is a fact about the real numbers that you may take as known.)

**The identity $\sqrt{x^2} = |x|$.** This is the most important consequence of the definition, and the most frequently broken rule. For any real $x$, the number $|x|$ is non-negative and $|x|^2 = x^2$. So $|x|$ is the non-negative number whose square is $x^2$, which by definition means
$$\sqrt{x^2} = |x|.$$
It is **not** true that $\sqrt{x^2} = x$ for every $x$: for $x = -3$, $\sqrt{(-3)^2} = \sqrt{9} = 3 \ne -3$. The statement $\sqrt{x^2} = x$ holds exactly when $x \ge 0$.

The same fact in another form: $(\sqrt{a})^2 = a$ for every $a \ge 0$ (that is what the definition says), but $\sqrt{a^2} = a$ only for $a \ge 0$. Squaring then rooting can change the sign; rooting then squaring cannot (where it is defined).

**Two more rules, with conditions.**

- $\sqrt{ab} = \sqrt{a}\sqrt{b}$ when $a \ge 0$ and $b \ge 0$. (Both sides are non-negative and both square to $ab$.) If $a$ and $b$ are both negative, the left side exists but the right side does not exist as a real number.
- $\sqrt{a + b} \ne \sqrt{a} + \sqrt{b}$ in general. Test $a = b = 1$: $\sqrt{2} \approx 1.414$ but $\sqrt1 + \sqrt1 = 2$. In fact for $a, b \ge 0$, $(\sqrt{a} + \sqrt{b})^2 = a + b + 2\sqrt{ab} \ge a + b$, so $\sqrt{a} + \sqrt{b} \ge \sqrt{a + b}$, with equality only when $a = 0$ or $b = 0$.

**What the definition implies for equations.** An equation of the form $\sqrt{A} = B$ carries two hidden conditions. The square root must exist, so $A \ge 0$; and the square root is non-negative, so $B \ge 0$. The second condition is the one that squaring destroys, and so it is the source of almost every extraneous solution in this lesson. Keep it in mind: **a square root is never negative, so the side it equals must not be negative either.**

Pause and predict: which is correct for every real $x$: $\sqrt{(x - 3)^2} = x - 3$, or $\sqrt{(x - 3)^2} = |x - 3|$? For which $x$ is the first one true? (The second is always correct. The first is true exactly when $x \ge 3$.)

# Why squaring is not reversible
Here is the logical heart of the lesson, stated and proved carefully.

**Fact 1 (squaring is valid).** For all real $a$, $b$: if $a = b$, then $a^2 = b^2$.

*Proof.* If $a$ and $b$ are the same number, then $a \times a$ and $b \times b$ are the same number. $\square$

That is the forward direction, and it never fails. Squaring both sides of a true equation always gives a true equation.

**Fact 2 (what squaring actually tells you).** For all real $a$, $b$: $a^2 = b^2$ if and only if $a = b$ or $a = -b$.

*Proof.* $a^2 = b^2 \iff a^2 - b^2 = 0 \iff (a - b)(a + b) = 0 \iff (a - b = 0 \text{ or } a + b = 0) \iff (a = b \text{ or } a = -b)$, using the difference of two squares and the zero product property. Every step is reversible. $\square$

Fact 2 is the precise statement of what goes wrong. Squaring the equation $a = b$ gives an equation equivalent to "$a = b$ **or** $a = -b$". So the squared equation has all the solutions of the original **plus** all the solutions of the "partner" equation $a = -b$. Those partner solutions are the extraneous ones. This is a better way to understand extraneous solutions than "squaring sometimes adds solutions": you can say exactly which equation the extra solutions come from.

Look again at the Notes' example. Squaring $x + 1 = 4$ gives $(x + 1)^2 = 16$, which is equivalent to $x + 1 = 4$ **or** $x + 1 = -4$. The first gives $x = 3$, the original solution; the second gives $x = -5$, the extra one. Nothing mysterious has happened.

**Fact 3 (when squaring is reversible).** If $a$ and $b$ have the same sign (both $\ge 0$, or both $\le 0$), then $a^2 = b^2$ implies $a = b$.

*Proof.* From Fact 2, $a = b$ or $a = -b$. Suppose $a = -b$. If both are $\ge 0$, then $a = -b \le 0$ and $a \ge 0$, so $a = 0$ and $b = 0$, hence $a = b$ anyway. The case both $\le 0$ is the same with signs reversed. $\square$

So the condition that makes squaring safe is a **sign condition**. In particular, for an equation $\sqrt{A} = B$, the left side is non-negative, so if we also know $B \ge 0$, squaring is reversible:
$$\sqrt{A} = B \iff \big(A = B^2 \text{ and } B \ge 0\big).$$
*Proof of the backward direction.* If $A = B^2$ and $B \ge 0$, then $\sqrt{A} = \sqrt{B^2} = |B| = B$. The forward direction is Fact 1 together with $\sqrt{A} \ge 0$. $\square$

This equivalence is the single most useful tool in the lesson. It turns "square, then check" into "square, and keep the condition $B \ge 0$". The check becomes a sign check, which is quicker than substituting into a square root.

**A picture of non-reversibility.** The square function sends $x$ and $-x$ to the same value. In the plot below, a horizontal line at height $k$ meets the parabola $y = x^2$ twice when $k > 0$.

::: viz plot x=-4:4 y=-1:10 | The parabola y = x^2 and the horizontal line y = k. Slide k. For every k > 0 the line meets the parabola at two points, x = sqrt(k) and x = -sqrt(k), so knowing x^2 = k cannot tell you which x you started from. At k = 0 the two points merge, and for k < 0 there are none. This two-to-one behaviour is why squaring cannot be undone.
y = x^2
y = k
param k = 4 [-1, 9]
:::

**Contrast with cubing.** Cubing is reversible: $a^3 = b^3 \iff a = b$. Proof: $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$, and $a^2 + ab + b^2 = (a + \frac{b}{2})^2 + \frac{3b^2}{4}$, which is positive unless $a = b = 0$. So $a^3 = b^3$ forces $a - b = 0$. The difference is that $y = x^3$ is strictly increasing (one-to-one), while $y = x^2$ is not. In general, applying a one-to-one function to both sides of an equation is reversible; applying a many-to-one function is not. Every even power ($x^2$, $x^4$ and so on) behaves like squaring, and every odd power behaves like cubing.

**Algebraic, graphical and numerical views together.** The hardest idea here, that squaring merges an equation with its "partner", has now appeared three ways:

- algebraically: $a^2 = b^2 \iff (a = b \text{ or } a = -b)$;
- graphically: the parabola is two-to-one, so a single height comes from two $x$ values;
- numerically: $3^2 = (-3)^2 = 9$, so the step from $x = 3$ to $x^2 = 9$ cannot be reversed to recover the sign.

Pause and predict: is the step "$x^4 = 16$, so $x = 2$" valid? Is "$x^3 = -8$, so $x = -2$" valid? (The first is not: $x = -2$ also works, and $x^4 = 16 \iff x = \pm 2$. The second is valid, since cubing is one-to-one.)

# Solving equations with one square root
The standard method for an equation with one square root has four steps.

1. **Isolate the root**: rearrange to the form $\sqrt{A} = B$.
2. **State the conditions**: $A \ge 0$ (usually automatic once you square) and, crucially, $B \ge 0$.
3. **Square**: $A = B^2$, and solve.
4. **Check**: keep only the candidates with $B \ge 0$ (or substitute each into the original equation).

Here is the method on $\sqrt{x + 7} = x - 5$. The root is already isolated, with $A = x + 7$ and $B = x - 5$. Condition: $x - 5 \ge 0$, that is $x \ge 5$. Square: $x + 7 = x^2 - 10x + 25$, so $x^2 - 11x + 18 = 0$, so $(x - 2)(x - 9) = 0$ and $x = 2$ or $x = 9$. Check: only $x = 9$ satisfies $x \ge 5$. Indeed $\sqrt{16} = 4 = 9 - 5$. The candidate $x = 2$ gives $\sqrt{9} = 3$ on the left and $-3$ on the right.

Where did $x = 2$ come from? By Fact 2, the squared equation is equivalent to $\sqrt{x + 7} = x - 5$ **or** $-\sqrt{x + 7} = x - 5$. And $x = 2$ solves the second: $-3 = -3$. So the extraneous solution is a genuine solution of the partner equation with the root's sign flipped. The plot shows this. The upper half of the sideways parabola is $y = \sqrt{x + a}$; the lower half is $y = -\sqrt{x + a}$; and the line is $y = x - b$.

::: viz plot x=-8:14 y=-6:8 | Three graphs: y = sqrt(x + a) (upper branch), y = -sqrt(x + a) (lower branch) and the line y = x - b. Start at a = 7, b = 5. The line meets the upper branch at x = 9, the true solution of sqrt(x + 7) = x - 5, and the lower branch at x = 2, the extra solution that squaring creates. Slide a and b: every crossing with the lower branch is an extraneous root, and it always sits where the line is below the x-axis.
y = sqrt(x + a)
y = -sqrt(x + a)
y = x - b
param a = 7 [0, 10]
param b = 5 [-3, 9]
:::

This picture is the second way to understand the error. Squaring the equation $y = \sqrt{x + a}$ gives $y^2 = x + a$, which is the **whole** sideways parabola, both branches. Solving the squared equation means intersecting the line with the whole parabola, so you get crossings with the branch you did not want.

**Why the sign condition is the fastest check.** Substituting into a square root takes time and invites arithmetic slips. The condition $B \ge 0$ is usually a linear inequality, checked at a glance. For $\sqrt{x + 7} = x - 5$, "$x \ge 5$" immediately rejects $x = 2$. In a multiple-choice question this can save half a minute.

**Sometimes no candidate is extraneous.** Squaring *can* add solutions; it does not always. For example, $\sqrt{x + 1} = 3$ squares to $x + 1 = 9$, so $x = 8$, which works. Here $B = 3$ is positive for every $x$, so the partner equation $\sqrt{x + 1} = -3$ has no solutions to contribute. The check is still part of the method; it simply rejects nothing.

**Sometimes every candidate is extraneous.** For $\sqrt{x + 2} = -x - 4$: the condition is $-x - 4 \ge 0$, so $x \le -4$, but the root needs $x \ge -2$. These are incompatible, so there are no solutions, and you can say so before squaring. If you square anyway, you get $x + 2 = x^2 + 8x + 16$, so $x^2 + 7x + 14 = 0$, whose discriminant is $49 - 56 < 0$; no real candidates at all.

**Substitution instead of squaring.** When an equation contains $\sqrt{x}$ and $x$, the substitution $u = \sqrt{x}$ (so $x = u^2$ and $u \ge 0$) turns it into a quadratic in $u$. The condition $u \ge 0$ then does the work of the check. For $x - \sqrt{x} - 6 = 0$: $u^2 - u - 6 = 0$, so $u = 3$ or $u = -2$; reject $u = -2$ because $u = \sqrt{x} \ge 0$; so $\sqrt{x} = 3$ and $x = 9$. Worked Example 2 compares this route with squaring.

Pause and predict: before squaring, what condition must $x$ satisfy for $\sqrt{5 - x} = x + 1$? Which of the candidates $x = 1$ and $x = -4$ survives? (Condition $x + 1 \ge 0$, so $x \ge -1$. Only $x = 1$ survives: $\sqrt{4} = 2 = 1 + 1$.)

# Squaring twice, modulus equations and trigonometric equations
The same logic covers every equation solved by a non-reversible step. Three families appear often enough in TMUA to need their own methods.

**Two square roots.** With two roots you usually have to square twice. Each squaring is forward-only, so the final candidates must be checked in the **original** equation; checking in an intermediate equation is not enough, because the first squaring may already have added solutions.

The method: isolate one root, square, simplify, isolate the remaining root, square again, solve, then check every candidate in the original. Example: $\sqrt{2x - 1} = 1 + \sqrt{x + 3}$. Square: $2x - 1 = 1 + 2\sqrt{x + 3} + x + 3$, so $x - 5 = 2\sqrt{x + 3}$. Square again: $x^2 - 10x + 25 = 4x + 12$, so $x^2 - 14x + 13 = 0$ and $x = 1$ or $x = 13$. Check in the original: $x = 13$ gives $\sqrt{25} = 5$ and $1 + \sqrt{16} = 5$, correct; $x = 1$ gives $\sqrt{1} = 1$ but $1 + \sqrt{4} = 3$, wrong. So $x = 13$ only. Notice that the intermediate equation $x - 5 = 2\sqrt{x + 3}$ needs $x \ge 5$, which also rejects $x = 1$ at a glance. Worked Example 3 sets this out in full.

**A shortcut that sometimes avoids squaring entirely.** Before squaring, ask whether the sizes of the two sides make a solution impossible. For $\sqrt{x} + \sqrt{x - 5} = 1$, the domain is $x \ge 5$, and there $\sqrt{x} \ge \sqrt5 > 2$, so the left side exceeds 1. No solutions, with no algebra. (If you square anyway, you reach the candidate $x = 9$, and checking gives $3 + 2 = 5 \ne 1$.)

**Modulus equations.** Squaring is a standard way to remove a modulus, since $|a|^2 = a^2$. But it is forward-only for the same reason. For $|x - 3| = 2x$: square to get $x^2 - 6x + 9 = 4x^2$, so $3x^2 + 6x - 9 = 0$, $x^2 + 2x - 3 = 0$, $(x + 3)(x - 1) = 0$, so $x = 1$ or $x = -3$. Check: $x = 1$ gives $|{-2}| = 2 = 2 \times 1$, correct; $x = -3$ gives $|{-6}| = 6$ but $2 \times (-3) = -6$, wrong. The sign condition, as before, is that the side equal to a modulus must be non-negative: here $2x \ge 0$, so $x \ge 0$, which rejects $-3$ at once.

Squaring a modulus equation of the form $|A| = |B|$, by contrast, **is** reversible, because both sides are non-negative (Fact 3). For example $|2x + 1| = |x + 2|$ squares to $3x^2 = 3$, so $x = \pm 1$, and both work. And $|2x + 1| = x + 2$ also gives $x = \pm 1$, and both work, because $x + 2 > 0$ at both candidates. Squaring adds a solution only if a candidate makes the non-modulus side negative.

**Trigonometric equations.** Squaring is tempting when an equation mixes $\sin x$ and $\cos x$ linearly, because $\sin^2 x + \cos^2 x = 1$ then simplifies things. Example: solve $\sin x + \cos x = 1$ for $0 \le x < 2\pi$. Square:
$$\sin^2 x + 2\sin x\cos x + \cos^2 x = 1 \;\Longrightarrow\; 1 + \sin 2x = 1 \;\Longrightarrow\; \sin 2x = 0.$$
So $2x \in \{0, \pi, 2\pi, 3\pi\}$ and $x \in \{0, \frac{\pi}{2}, \pi, \frac{3\pi}{2}\}$: four candidates. Check each in the original:

| $x$ | $\sin x + \cos x$ | solves $\sin x + \cos x = 1$? |
|---|---|---|
| $0$ | $0 + 1 = 1$ | yes |
| $\frac{\pi}{2}$ | $1 + 0 = 1$ | yes |
| $\pi$ | $0 - 1 = -1$ | no |
| $\frac{3\pi}{2}$ | $-1 + 0 = -1$ | no |

The two rejected candidates solve the partner equation $\sin x + \cos x = -1$, exactly as Fact 2 predicts. The plot shows both.

::: viz plot x=0:6.3 y=-1.8:1.8 | The curve y = sin(x) + cos(x) with the lines y = 1 and y = -1, for x from 0 to about 2 pi. Squaring sin x + cos x = 1 gives an equation equivalent to "sin x + cos x = 1 or sin x + cos x = -1", so it finds every crossing with either line. Count the crossings: two with y = 1 (at x = 0 and x = pi/2, about 1.57), which are the true solutions, and two with y = -1 (at x = pi and x = 3pi/2, about 3.14 and 4.71), which are the extra ones.
y = sin(x) + cos(x)
y = 1
y = -1
:::

(A method that avoids squaring: write $\sin x + \cos x = \sqrt2 \sin(x + \frac{\pi}{4})$, so the equation is $\sin(x + \frac{\pi}{4}) = \frac{1}{\sqrt2}$. This is reversible throughout and gives the two solutions directly. TMUA does not require this harmonic form, but knowing it is a good check.)

**The general principle.** Every one of these methods is the same three-part logic. A non-reversible step (squaring, squaring twice, squaring a modulus, multiplying by zero) produces candidates. Every genuine solution is among the candidates. Some candidates may be extraneous, and the only way to know is to check them in the original, or to carry a condition that makes the step reversible.

Pause and predict: how many solutions has $\cos x - \sin x = 1$ in $0 \le x < 2\pi$? (Squaring gives $1 - \sin 2x = 1$, so $\sin 2x = 0$ and the same four candidates. Checking: $x = 0$ gives $1$, yes; $\frac{\pi}{2}$ gives $-1$, no; $\pi$ gives $-1$, no; $\frac{3\pi}{2}$ gives $0 - (-1) = 1$, yes. Two solutions: $0$ and $\frac{3\pi}{2}$.)

# Squaring in proofs and in backwards arguments
In a proof, the danger of squaring shows up in two ways: taking square roots of both sides as if it gave a unique answer, and arguing backwards through a squaring step.

**Taking square roots of both sides.** The step "$a^2 = b^2$, so $a = b$" is the converse of Fact 1, and it is false in general. The correct step is "$a^2 = b^2$, so $|a| = |b|$" (take $\sqrt{\ }$ of both sides and use $\sqrt{x^2} = |x|$), or equivalently "so $a = \pm b$". Here is a short purported proof that every number is zero, built on this error. Substitute $a = 3$ at each line before revealing the comment.

::: viz steps | A purported proof that every real number is 0. Substitute a = 3 into each line before revealing its comment, and find the first line that is false. Then name the rule that was broken.
**Line 1.** Let $a$ be any real number.
With $a = 3$: nothing to check.
--- step
**Line 2.** Then $a^2 = (-a)^2$.
With $a = 3$: $9 = 9$. True. (This holds for every $a$.)
--- step
**Line 3.** Taking the square root of both sides, $a = -a$.
With $a = 3$: $3 = -3$. **False.**
--- step
**Line 4.** Adding $a$ to both sides, $2a = 0$, so $a = 0$.
With $a = 3$: $6 = 0$, false, but it follows validly from Line 3.
--- step
**Diagnosis.** The first false line is Line 3, so the step from Line 2 to Line 3 is the error. Taking square roots of $x^2 = y^2$ gives $\sqrt{x^2} = \sqrt{y^2}$, that is $|x| = |y|$, not $x = y$. Here it gives $|a| = |-a|$, which is true and useless. Equivalently, by Fact 2, $a^2 = (-a)^2$ means $a = -a$ **or** $a = -(-a)$, and the second option, $a = a$, is the one that always holds.
:::

**Comparing positive quantities by squaring: a correct use.** Squaring is a powerful way to compare numbers involving roots, provided both are non-negative. Which is larger, $\sqrt2 + \sqrt3$ or $\sqrt{10}$? Both are positive, and for non-negative $p$ and $q$, $p < q \iff p^2 < q^2$ (because the square function is strictly increasing on $[0, \infty)$). Now $(\sqrt2 + \sqrt3)^2 = 5 + 2\sqrt6$ and $(\sqrt{10})^2 = 10$. Is $5 + 2\sqrt6 < 10$? That is $2\sqrt6 < 5$, and both sides are positive, so square again: $24 < 25$, true. So $\sqrt2 + \sqrt3 < \sqrt{10}$. Each squaring was reversible because both sides were positive, and saying so is part of the proof. (Numerically, $5 + 2\sqrt6 \approx 9.899$.)

**Backwards arguments through squaring.** A common way to look for a proof is to start from the claim and simplify until something obviously true appears. The previous lessons warned that this proves the claim only if every step reverses. Squaring is the step most often irreversible. Compare these two.

*Claim A.* For all real $x$, $\sqrt{x^2 + 1} > x$.
*Purported proof.* "Squaring, $x^2 + 1 > x^2$, that is $1 > 0$, which is true. Hence the claim."
The squaring step is $p > q \Rightarrow p^2 > q^2$ read backwards, which is valid only if both sides are non-negative. The left side is positive, but $x$ may be negative. So the proof is incomplete. A correct proof splits into cases: if $x < 0$, the claim holds because the left side is positive and the right side is negative; if $x \ge 0$, both sides are non-negative, so $\sqrt{x^2 + 1} > x \iff x^2 + 1 > x^2 \iff 1 > 0$, which is true. The claim is true; the purported proof had a gap.

*Claim B.* For all real $x$, $\sqrt{x^2 + 1} > x + 1$.
*Purported proof.* "Squaring, $x^2 + 1 > x^2 + 2x + 1$, that is $0 > 2x$." This does not reduce to something always true, which already signals a problem. Indeed the claim is false: $x = 1$ gives $\sqrt2 \approx 1.41 < 2$. A careless "proof" that squared and made a sign slip could reach a true statement and wrongly declare victory.

**Identities proved by squaring.** To prove an identity $P = Q$ by showing $P^2 = Q^2$, you must also show that $P$ and $Q$ have the same sign. For example, to show $\sqrt{3 + 2\sqrt2} = 1 + \sqrt2$: the right side squares to $1 + 2\sqrt2 + 2 = 3 + 2\sqrt2$, and the right side is positive, so it is the non-negative square root of $3 + 2\sqrt2$. Without the remark "the right side is positive", the same argument would "prove" $\sqrt{3 + 2\sqrt2} = -1 - \sqrt2$, since that also squares to $3 + 2\sqrt2$.

**A false rule disguised by squaring.** The rule $\sqrt{ab} = \sqrt a \sqrt b$ needs $a, b \ge 0$. A famous fallacy uses complex numbers: "$-1 = \sqrt{-1}\sqrt{-1} = \sqrt{(-1)(-1)} = \sqrt1 = 1$." The broken step is applying $\sqrt a\sqrt b = \sqrt{ab}$ with $a = b = -1$. TMUA stays within real numbers, but the lesson is the same: every rule about roots carries a sign condition, and a proof that ignores it is invalid.

Pause and predict: a purported proof shows that $P^2 = Q^2$ and concludes $P = Q$. What one extra line would make it a correct proof? (A line showing that $P$ and $Q$ have the same sign, for example that both are non-negative.)

# How TMUA tests this, and a method for each type
**Type 1: "Which values does this purported solution wrongly include?"** A solution of a radical or modulus equation is shown, ending with a list of answers.

*Method.* Identify the squaring step and write the sign condition it lost ("the side equal to the root must be $\ge 0$"). Test each listed answer against the condition. The answers that fail are the extraneous ones. Then make sure no option is "none": if all candidates satisfy the condition, nothing is extraneous.

**Type 2: "How many real solutions?"** An equation containing a root, a modulus or a linear mix of $\sin$ and $\cos$.

*Method.* Before any algebra, write the domain and the sign condition, and ask whether sizes make a solution impossible. Then square (once or twice), solve, and check each candidate. Count only those that survive. For trigonometric equations, consider a table of the candidates as above.

**Type 3: "Which line contains the first error?"** A purported proof with a squaring or square-rooting step.

*Method.* Use the substitution test: choose a value that satisfies the hypotheses and evaluate every line. The first false line is just after the faulty step. Then check that the step involves taking a square root without $\pm$ or $|\cdot|$, or reversing a squaring step without a sign condition.

**Type 4: "Which best describes this argument?"** A backwards argument through squaring, or a proof of an identity by squaring.

*Method.* Ask whether each squaring step is reversible: are both sides known to be non-negative (or both non-positive) at that point? If not, the argument proves at most the forward direction. Check whether the claim itself is true (find a counterexample if you can), because the options often include "the claim is true but the proof is incomplete" and "the claim is false".

**Quick reference.**

| Step | Valid? | Reversible when |
|---|---|---|
| $a = b \Rightarrow a^2 = b^2$ | always | $a$ and $b$ have the same sign |
| $a^2 = b^2 \Rightarrow a = b$ | **no**; correct is $a = \pm b$ or $\lvert a\rvert = \lvert b\rvert$ | |
| $\sqrt{A} = B \Rightarrow A = B^2$ | always | $B \ge 0$ |
| $p < q \Rightarrow p^2 < q^2$ | only if $p, q \ge 0$ | $p, q \ge 0$ |
| $\sqrt{x^2} = x$ | only if $x \ge 0$ | |
| $a^3 = b^3 \Rightarrow a = b$ | always (cubing is one-to-one) | always |

**Timing.** The sign condition is the fastest check in the lesson: write it before you square, and you can often answer a TMUA question without substituting into any root.

Pause and predict: a student solves $\sqrt{x} = x - 2$, gets $x^2 - 5x + 4 = 0$, and writes "$x = 1$ or $x = 4$". Which value is extraneous, and what condition rejects it? (Condition $x - 2 \ge 0$, that is $x \ge 2$, rejects $x = 1$; check: $\sqrt{1} = 1$ but $1 - 2 = -1$.)

# Worked examples

::: example d1 | One square root, one extra solution
Solve $\sqrt{2x + 3} = x$.
--- solution
**Condition.** The left side is non-negative, so $x \ge 0$.

**Square.** $2x + 3 = x^2$, so $x^2 - 2x - 3 = 0$, so $(x - 3)(x + 1) = 0$, giving candidates $x = 3$ and $x = -1$.

**Check.** $x = -1$ fails the condition $x \ge 0$: indeed $\sqrt{2(-1) + 3} = \sqrt1 = 1 \ne -1$. It is a solution of the partner equation $-\sqrt{2x + 3} = x$. $x = 3$ satisfies the condition, and $\sqrt{9} = 3$. 

**Answer.** $x = 3$ only. Because squaring is reversible under the condition $x \ge 0$, this is the complete solution.
:::

::: example d2 | Two routes to the same answer
Solve $x - \sqrt{x} - 6 = 0$.
--- solution
**Route 1: substitution.** Let $u = \sqrt{x}$, so $u \ge 0$ and $x = u^2$. Then $u^2 - u - 6 = 0$, so $(u - 3)(u + 2) = 0$, and $u = 3$ or $u = -2$. Since $u \ge 0$, reject $u = -2$. So $\sqrt{x} = 3$ and $x = 9$.

**Route 2: isolate and square.** $\sqrt{x} = x - 6$, with condition $x - 6 \ge 0$, that is $x \ge 6$. Square: $x = x^2 - 12x + 36$, so $x^2 - 13x + 36 = 0$, so $(x - 4)(x - 9) = 0$. Candidates $x = 4$ and $x = 9$. The condition rejects $x = 4$; check: $4 - 2 - 6 = -4 \ne 0$. So $x = 9$; check: $9 - 3 - 6 = 0$.

**Comment.** The rejected value in Route 2, $x = 4$, corresponds to the rejected $u = -2$ in Route 1, since $(-2)^2 = 4$. Both routes discard the same "negative square root" possibility; the substitution just makes it visible earlier.
:::

::: example d2 | Squaring twice
Solve $\sqrt{2x - 1} = 1 + \sqrt{x + 3}$.
--- solution
**Domain.** Need $2x - 1 \ge 0$ and $x + 3 \ge 0$, so $x \ge \frac12$.

**First squaring.** Both sides are non-negative, so this step is reversible (on the domain):
$$2x - 1 = 1 + 2\sqrt{x + 3} + (x + 3) \;\Longrightarrow\; x - 5 = 2\sqrt{x + 3}.$$
**Second squaring.** Now the right side is non-negative, so we need $x - 5 \ge 0$, that is $x \ge 5$, for the step to be reversible. Squaring:
$$x^2 - 10x + 25 = 4(x + 3) \;\Longrightarrow\; x^2 - 14x + 13 = 0 \;\Longrightarrow\; (x - 1)(x - 13) = 0.$$
**Check.** $x = 1$ fails $x \ge 5$: in the original, $\sqrt{1} = 1$ but $1 + \sqrt4 = 3$. $x = 13$ satisfies $x \ge 5$: $\sqrt{25} = 5$ and $1 + \sqrt{16} = 5$. 

**Answer.** $x = 13$ only.
:::

::: example d3 | A squared trigonometric equation
Find the number of solutions of $\sin x + \cos x = 1$ in $0 \le x < 2\pi$, and explain why squaring alone gives the wrong count.
--- solution
**Square.** $(\sin x + \cos x)^2 = 1$ gives $\sin^2 x + \cos^2 x + 2\sin x\cos x = 1$, so $1 + \sin 2x = 1$ and $\sin 2x = 0$. For $0 \le x < 2\pi$ we have $0 \le 2x < 4\pi$, so $2x \in \{0, \pi, 2\pi, 3\pi\}$ and $x \in \{0, \frac{\pi}{2}, \pi, \frac{3\pi}{2}\}$.

**Check each candidate.** $x = 0$: $0 + 1 = 1$, yes. $x = \frac{\pi}{2}$: $1 + 0 = 1$, yes. $x = \pi$: $0 + (-1) = -1$, no. $x = \frac{3\pi}{2}$: $-1 + 0 = -1$, no.

**Answer.** 2 solutions, $x = 0$ and $x = \frac{\pi}{2}$.

**Why squaring alone over-counts.** By Fact 2, $(\sin x + \cos x)^2 = 1$ is equivalent to $\sin x + \cos x = 1$ **or** $\sin x + \cos x = -1$. The squared equation therefore has 4 solutions in the interval, two for each partner, and a candidate who stops after squaring answers 4.
:::

::: example d3 | Spotting the error in a purported proof
*Claim.* For every real $x$, $\sqrt{x^2 - 6x + 9} = x - 3$.

*Purported proof.* (1) $x^2 - 6x + 9 = (x - 3)^2$. (2) So $\sqrt{x^2 - 6x + 9} = \sqrt{(x - 3)^2}$. (3) The square root and the square cancel, so $\sqrt{(x - 3)^2} = x - 3$. (4) Hence $\sqrt{x^2 - 6x + 9} = x - 3$ for every real $x$.

Find the first error, give a counterexample to the claim, and state and prove the correct result.
--- solution
**Location.** Lines (1) and (2) are correct: (1) is a factorisation, and (2) applies $\sqrt{\ }$ to equal quantities. **Line (3) is the first error.** It uses $\sqrt{y^2} = y$, which holds only for $y \ge 0$.

**Counterexample.** $x = 0$: the left side is $\sqrt{9} = 3$, the right side is $-3$. So the claim is false.

**Correct result.** For every real $x$, $\sqrt{x^2 - 6x + 9} = |x - 3|$. *Proof:* by (1), the left side is $\sqrt{(x - 3)^2}$. The number $|x - 3|$ is non-negative and its square is $(x - 3)^2$, so it is the non-negative square root of $(x - 3)^2$. Hence $\sqrt{(x - 3)^2} = |x - 3|$. $\square$ Consequently the original claim holds exactly when $x \ge 3$.
:::

::: stretch | How many solutions, as a parameter varies
For each real number $k$, find the number of real solutions of $\sqrt{x + k} = x$. In particular, find all $k$ for which there are exactly two solutions.
--- solution
**Reduce to a quadratic with a condition.** By the key equivalence, $\sqrt{x + k} = x \iff (x + k = x^2 \text{ and } x \ge 0)$. (The condition $x + k \ge 0$ is then automatic, since $x + k = x^2 \ge 0$.) So we need the number of **non-negative** roots of
$$x^2 - x - k = 0.$$
**Discriminant.** $\Delta = 1 + 4k$. If $k < -\frac14$, there are no real roots, so **0 solutions**. If $k = -\frac14$, there is the double root $x = \frac12 \ge 0$, so **1 solution** (check: $\sqrt{\frac12 - \frac14} = \frac12$).

**Two distinct roots** ($k > -\frac14$). The roots $x_1, x_2$ have sum $1$ and product $-k$.
- If $-\frac14 < k \le 0$: the product $-k \ge 0$ and the sum is positive, so both roots are $\ge 0$. **2 solutions.** (At $k = 0$ the roots are $0$ and $1$, and both work: $\sqrt0 = 0$, $\sqrt1 = 1$.)
- If $k > 0$: the product is negative, so one root is positive and one negative; only the positive one counts. **1 solution.**

**Summary.** No solutions for $k < -\frac14$; one for $k = -\frac14$; two for $-\frac14 < k \le 0$; one for $k > 0$. Exactly two solutions when $-\frac14 < k \le 0$.

**Graphical check.** The solutions are the crossings of $y = \sqrt{x + k}$ with $y = x$. For $k$ slightly below 0, the root curve starts at $(-k, 0)$, to the right of the origin and below the line, rises above it, and crosses it twice. For $k > 0$ it starts above the line at $x = -k$ and crosses once. At $k = -\frac14$ the line is tangent at $x = \frac12$. A candidate who squared and counted roots of $x^2 - x - k = 0$ without the condition $x \ge 0$ would wrongly answer "two solutions for every $k > -\frac14$".
:::

# Common mistakes
- **Reporting the solutions of the squared equation.** Squaring is forward-only; every candidate must be checked in the original, or filtered by the sign condition.
- **Writing $\sqrt{9} = \pm 3$.** The symbol $\sqrt{\ }$ means the non-negative root, so $\sqrt9 = 3$. The equation $x^2 = 9$ has solutions $\pm 3$.
- **Writing $\sqrt{x^2} = x$.** The correct identity is $\sqrt{x^2} = |x|$.
- **"$a^2 = b^2$, so $a = b$."** The correct deduction is $a = b$ or $a = -b$ (equivalently $|a| = |b|$).
- **Checking in an intermediate equation after squaring twice.** The first squaring may already have introduced the extra solution; check in the original.
- **Assuming squaring always adds a solution.** Sometimes every candidate works (for example $|2x + 1| = x + 2$). The check may reject nothing.
- **Squaring an inequality with a negative side.** $p < q \Rightarrow p^2 < q^2$ needs $p, q \ge 0$: $-3 < 2$ but $9 > 4$.
- **Arguing backwards through a squaring step.** "Squaring the claim gives something true" proves nothing unless every step reverses, which needs a sign condition.
- **Using $\sqrt{a + b} = \sqrt a + \sqrt b$.** False: test $a = b = 1$.

# Exam technique
- **Write the sign condition before you square.** For $\sqrt{A} = B$ write "$B \ge 0$"; for $|A| = B$ write "$B \ge 0$". It rejects most extraneous candidates instantly.
- **Look at sizes before squaring.** Domain plus a size estimate can show there are no solutions without any algebra.
- **For "how many solutions", tabulate the candidates.** One row per candidate, one column for the check.
- **For "first error" questions, substitute.** The first false line after a square-rooting step usually reads "$3 = -3$" or similar.
- **Name the partner equation.** If you can say which equation an extra solution comes from ($-\sqrt{A} = B$, or $\sin x + \cos x = -1$), you understand the error, and you can choose between close options.
- **Prefer substitution $u = \sqrt{x}$** when $x$ and $\sqrt x$ both appear; the condition $u \ge 0$ does the check for you.

# Board notes
- **TMUA**: the *Notes on Logic and Proof* list "square roots and squaring equations" first among the common errors in proofs, with the examples $x = \sqrt{25}$ and $x + 1 = 4$. Expect Paper 2 questions asking which values a purported solution wrongly includes, and Paper 1 solution-counting questions on radical and trigonometric equations.
- **A level (AQA 7357, Edexcel 9MA0, OCR H240)**: solving equations involving surds and the modulus function, and solving trigonometric equations, are all in the pure content. Mark schemes usually award the final mark only if extraneous roots are rejected with a reason, and "explain the error in this student's working" questions on squaring appear on all three boards.
- **MAT and STEP**: squaring both sides is common in long solutions, and examiners expect you to state why each squaring step is reversible or to check the final answers; STEP mark schemes often reserve a mark for this.

# Connections
- **Dividing by zero and cancelling**: the opposite symptom (lost solutions) from the same cause, a step that is valid but not reversible.
- **Inequalities: multiplying, squaring, applying functions** (next lesson): squaring an inequality, which needs both sides non-negative.
- **Invalid deductions with trig and inverse functions**: $\sin A = \sin B \not\Rightarrow A = B$ is the trigonometric cousin of $a^2 = b^2 \not\Rightarrow a = b$; both functions are many-to-one.
- **Converse of a statement**: "$a = b \Rightarrow a^2 = b^2$" is true and its converse is false, the cleanest example of a true statement with a false converse.
- **Modulus function and surds** (Paper 1 algebra): $\sqrt{x^2} = |x|$, rationalising and comparing surds.
- **Computer science**: hash functions and other many-to-one maps, where equal outputs do not imply equal inputs.

# Summary
- $\sqrt{a}$ is the non-negative square root of $a \ge 0$; so $\sqrt{x^2} = |x|$.
- $a = b \Rightarrow a^2 = b^2$ always. $a^2 = b^2 \iff (a = b \text{ or } a = -b)$.
- Squaring merges an equation with its partner; the partner's solutions are the extraneous ones.
- Squaring is reversible when both sides have the same sign; in particular $\sqrt{A} = B \iff (A = B^2 \text{ and } B \ge 0)$.
- Method: isolate the root, state $B \ge 0$, square, solve, check. Squaring twice: check in the original.
- The same logic covers modulus equations and squared trigonometric equations.
- In proofs, taking square roots gives $|a| = |b|$, and backwards arguments through squaring need a sign condition.
- Cubing and other odd powers are one-to-one, so they are reversible.

# Sources
- UAT-UK, *TMUA Notes on Logic and Proof* (2021), section "Common errors in proofs", subsection on square roots and squaring equations: $\sqrt{x}$ denotes the positive root; squaring $x = \sqrt{25}$ and $x + 1 = 4$ introduces the extra solution $x = -5$ in each case. Read via the STEP Support copy at maths.org.
- UAT-UK, *TMUA Content Specification*, Paper 2, errors in proofs: Err1 "Identifying errors in purported proofs" and Err2 on common mathematical errors in purported proofs, as reproduced in the Notes, "The relevant part of the specification".
- Richard Hammack, *Book of Proof* (3rd edition), Chapter 4 "Direct Proof", section 4.5 "Using Cases", for the case split on the sign of $x$ used in Section 6, and Chapter 2 "Logic" on converses and the biconditional.
- Lehman, Leighton and Meyer, *Mathematics for Computer Science* (MIT 6.042J), Chapter 1 "What is a Proof?", on bogus proofs that argue backwards through irreversible steps.
- Every solution set, candidate list, count and numerical comparison in this lesson was checked by computation in Python (SymPy `solveset` and direct substitution).

# Retrieval
Q: What does $\sqrt{a}$ mean, for $a \ge 0$?
A: The unique non-negative number whose square is $a$.
Q: Simplify $\sqrt{x^2}$ for real $x$.
A: $|x|$.
Q: What is $a^2 = b^2$ equivalent to?
A: $a = b$ or $a = -b$.
Q: What condition makes $\sqrt{A} = B \iff A = B^2$ hold?
A: $B \ge 0$.
Q: Where do extraneous solutions of $\sqrt{A} = B$ come from?
A: From the partner equation $-\sqrt{A} = B$, which has the same square.
Q: Which two examples do the TMUA Notes use for squaring adding solutions?
A: $x = \sqrt{25}$ (squared: $x^2 = 25$) and $x + 1 = 4$ (squared: $(x + 1)^2 = 16$); each gains $x = -5$.
Q: After squaring twice, where must you check candidates?
A: In the original equation.
Q: How many solutions has $\sin x + \cos x = 1$ on $0 \le x < 2\pi$?
A: Two: $0$ and $\frac{\pi}{2}$ (squaring gives four candidates).
Q: Is "$x^3 = y^3$, so $x = y$" valid?
A: Yes; cubing is one-to-one.
Q: When is $p < q \Rightarrow p^2 < q^2$ valid?
A: When $p$ and $q$ are both non-negative.

# Questions
::: q mcq d1 id=sqx-01 sec=1 kind=detail
The *TMUA Notes on Logic and Proof* show that squaring $x + 1 = 4$ introduces an extra solution. What is it?
- [ ] $x = 3$
- [ ] $x = -3$
- [x] $x = -5$
- [ ] $x = 5$
- [ ] $x = 15$
--- explanation
$(x + 1)^2 = 16$ gives $x + 1 = \pm 4$, so $x = 3$ (the original solution) or $x = -5$ (extra). $x = -3$ would come from forgetting the $+1$; $x = 15$ from $x + 1 = 16$.
:::

::: q mcq d1 id=sqx-02 sec=1 kind=detail
In the *TMUA Notes on Logic and Proof*, under which heading does squaring appear?
- [ ] Necessary and sufficient conditions
- [x] Common errors in proofs, on square roots and squaring equations
- [ ] Proof by contradiction
- [ ] The converse of a statement
- [ ] Quantifiers
--- explanation
Squaring is the first of the "Common errors in proofs" subsections, alongside inequality signs and dividing or multiplying by zero.
:::

::: q mcq d1 id=sqx-03 sec=2 kind=detail
Which of the following is true for every real $x$?
- [ ] $\sqrt{x^2} = x$
- [ ] $\sqrt{x^2} = \pm x$
- [x] $\sqrt{x^2} = |x|$
- [ ] $\sqrt{x^2} = -x$
- [ ] $(\sqrt{x})^2 = x$
--- explanation
$\sqrt{x^2}$ is the non-negative number whose square is $x^2$, which is $|x|$. The first holds only for $x \ge 0$, the fourth only for $x \le 0$, and "$\pm x$" is not a single value. $(\sqrt x)^2 = x$ holds only for $x \ge 0$, since $\sqrt x$ is undefined for negative $x$.
:::

::: q mcq d2 id=sqx-04 sec=2
Which statement is true for all non-negative reals $a$ and $b$?
- [ ] $\sqrt{a + b} = \sqrt a + \sqrt b$
- [x] $\sqrt{a + b} \le \sqrt a + \sqrt b$
- [ ] $\sqrt{a + b} \ge \sqrt a + \sqrt b$
- [ ] $\sqrt{a + b} = \sqrt{a}\sqrt{b}$
- [ ] $\sqrt{ab} = \sqrt a + \sqrt b$
--- explanation
$(\sqrt a + \sqrt b)^2 = a + b + 2\sqrt{ab} \ge a + b$, and both sides are non-negative, so $\sqrt a + \sqrt b \ge \sqrt{a + b}$. Equality fails for $a = b = 1$ ($\sqrt2$ against 2), so the first and third options are wrong; the last two fail for $a = b = 1$ as well ($\sqrt2 \ne 1$ and $1 \ne 2$).
:::

::: q mcq d1 id=sqx-05 sec=3 kind=detail
For real $a$, $b$, the equation $a^2 = b^2$ is equivalent to which statement?
- [ ] $a = b$
- [ ] $a = b$ and $a = -b$
- [x] $a = b$ or $a = -b$
- [ ] $a = |b|$
- [ ] $a$ and $b$ are both non-negative
--- explanation
$a^2 - b^2 = (a - b)(a + b) = 0$, so $a = b$ or $a = -b$. "And" would force $a = b = 0$. $a = |b|$ misses $a = -3$, $b = 3$.
:::

::: q mcq d2 id=sqx-06 sec=3
Which of these deductions is valid for all real $x$ and $y$?
- [ ] $x^2 = y^2 \Rightarrow x = y$
- [ ] $x^4 = y^4 \Rightarrow x = y$
- [x] $x^3 = y^3 \Rightarrow x = y$
- [ ] $x^2 = 4 \Rightarrow x = 2$
- [ ] $|x| = |y| \Rightarrow x = y$
--- explanation
Cubing is one-to-one: $x^3 - y^3 = (x - y)(x^2 + xy + y^2)$ and the second factor is positive unless $x = y = 0$. Even powers and modulus are two-to-one: $x = 1$, $y = -1$ breaks the others, and $x = -2$ breaks $x^2 = 4 \Rightarrow x = 2$.
:::

::: q mcq d1 id=sqx-07 sec=3 kind=detail
Under which condition is the step "$a^2 = b^2$, so $a = b$" valid?
- [ ] Whenever $a \ne 0$
- [ ] Whenever $b \ne 0$
- [x] Whenever $a$ and $b$ have the same sign (both $\ge 0$ or both $\le 0$)
- [ ] Whenever $a + b \ge 0$
- [ ] Never
--- explanation
From $a = \pm b$, the option $a = -b$ with the same sign forces $a = b = 0$. Non-zero $a$ alone is not enough ($a = 1$, $b = -1$). $a + b \ge 0$ is not enough ($a = 2$, $b = -2$ gives $a + b = 0$). And the step is valid in many cases, so "never" is wrong.
:::

::: q mcq d2 id=sqx-08 sec=4
How many real solutions does $\sqrt{x + 6} = x$ have?
- [ ] 0
- [x] 1
- [ ] 2
- [ ] 3
- [ ] infinitely many
--- explanation
Condition $x \ge 0$. Squaring: $x^2 - x - 6 = 0$, so $x = 3$ or $x = -2$. Only $x = 3$ satisfies $x \ge 0$; check $\sqrt9 = 3$. $x = -2$ gives $\sqrt4 = 2 \ne -2$. Answering 2 counts the extraneous root.
:::

::: q mcq d2 id=sqx-09 sec=4
A student solves $\sqrt{5 - x} = x + 1$ and writes "$x^2 + 3x - 4 = 0$, so $x = 1$ or $x = -4$." Which statement is correct?
- [ ] Both values are solutions.
- [ ] Neither value is a solution.
- [x] Only $x = 1$ is a solution; $x = -4$ is extraneous.
- [ ] Only $x = -4$ is a solution; $x = 1$ is extraneous.
- [ ] The quadratic is wrong.
--- explanation
The quadratic is right: $5 - x = x^2 + 2x + 1$. The condition $x + 1 \ge 0$ rejects $x = -4$ (which gives $\sqrt9 = 3$ against $-3$). $x = 1$ gives $\sqrt4 = 2 = 2$.
:::

::: q mcq d2 id=sqx-10 sec=4
How many real solutions does $x + \sqrt{x} = 6$ have?
- [ ] 0
- [x] 1
- [ ] 2
- [ ] 3
- [ ] 4
--- explanation
Let $u = \sqrt x \ge 0$: $u^2 + u - 6 = 0$, so $u = 2$ or $u = -3$. Reject $u = -3$. So $x = 4$; check $4 + 2 = 6$. Two would count $u = -3$ (giving $x = 9$, where $9 + 3 = 12$).
:::

::: q mcq d1 id=sqx-11 sec=4 kind=detail
When solving $\sqrt{A} = B$ by squaring, which condition, imposed before squaring, makes the step reversible?
- [ ] $A > 0$
- [ ] $A \ge B$
- [x] $B \ge 0$
- [ ] $B \ne 0$
- [ ] $A = B$
--- explanation
$\sqrt{A} = B \iff (A = B^2 \text{ and } B \ge 0)$. The condition $A \ge 0$ is automatic once $A = B^2$, so the condition on $A$ adds nothing; the lost information is the sign of $B$.
:::

::: q mcq d2 id=sqx-12 sec=5
How many real solutions does $\sqrt{x} + \sqrt{x - 5} = 1$ have?
- [x] 0
- [ ] 1
- [ ] 2
- [ ] 3
- [ ] infinitely many
--- explanation
The domain is $x \ge 5$, where $\sqrt x \ge \sqrt5 > 1$, so the left side exceeds 1. No solutions. Squaring twice gives the candidate $x = 9$, which fails ($3 + 2 = 5$); answering 1 forgets to check it.
:::

::: q mcq d2 id=sqx-13 sec=5
Solve $|x - 3| = 2x$.
- [ ] $x = 1$ or $x = -3$
- [x] $x = 1$ only
- [ ] $x = -3$ only
- [ ] no solutions
- [ ] $x = 3$
--- explanation
Condition $2x \ge 0$. Squaring: $x^2 - 6x + 9 = 4x^2$, so $x^2 + 2x - 3 = 0$, giving $x = 1$ or $x = -3$. The condition rejects $-3$ (where $|{-6}| = 6 \ne -6$). Check $x = 1$: $|{-2}| = 2$.
:::

::: q mcq d3 id=sqx-14 sec=5
How many solutions does $\cos x - \sin x = 1$ have in $0 \le x < 2\pi$?
- [ ] 1
- [x] 2
- [ ] 3
- [ ] 4
- [ ] 0
--- explanation
Squaring gives $1 - \sin 2x = 1$, so $\sin 2x = 0$ and $x \in \{0, \frac{\pi}{2}, \pi, \frac{3\pi}{2}\}$. Checking: $0$ gives $1$ (yes), $\frac{\pi}{2}$ gives $-1$ (no), $\pi$ gives $-1$ (no), $\frac{3\pi}{2}$ gives $0 - (-1) = 1$ (yes). Two solutions. Answering 4 stops after squaring.
:::

::: q mcq d2 id=sqx-15 sec=5
Solve $|2x + 1| = x + 2$.
- [ ] $x = 1$ only
- [ ] $x = -1$ only
- [x] $x = 1$ or $x = -1$
- [ ] no solutions
- [ ] $x = -\frac13$
--- explanation
Squaring: $4x^2 + 4x + 1 = x^2 + 4x + 4$, so $x^2 = 1$ and $x = \pm1$. The condition $x + 2 \ge 0$ holds for both. Check: $x = 1$ gives $3 = 3$; $x = -1$ gives $1 = 1$. Squaring does not always add an extra solution.
:::

::: q mcq d1 id=sqx-16 sec=5 kind=detail
After squaring twice to solve an equation with two square roots, where must the candidates be checked?
- [ ] In the final quadratic
- [ ] In the equation obtained after the first squaring
- [x] In the original equation (or against conditions that make every squaring reversible)
- [ ] Nowhere, if the discriminant is positive
- [ ] Only the larger candidate needs checking
--- explanation
Each squaring is forward-only, so extra solutions may appear at either step. Checking only after the first squaring can miss an extraneous root created by the first squaring itself.
:::

::: q mcq d2 id=sqx-17 sec=6
A purported proof reads: (1) For any real $a$, $a^2 = (-a)^2$. (2) Taking square roots, $a = -a$. (3) So $2a = 0$. (4) So $a = 0$. Which is the first error?
- [ ] Line (1), since $a^2 \ne (-a)^2$ for negative $a$
- [x] Line (2), since taking square roots gives $|a| = |-a|$, not $a = -a$
- [ ] Line (3), since adding $a$ is invalid
- [ ] Line (4), since it divides by 2
- [ ] There is no error
--- explanation
Line (1) is true for all $a$. $\sqrt{a^2} = |a|$, so line (2) is invalid. Lines (3) and (4) follow validly from line (2). Substituting $a = 3$: line (1) gives $9 = 9$ and line (2) gives $3 = -3$.
:::

::: q mcq d2 id=sqx-18 sec=6
A student "proves" that $\sqrt{x^2 + 1} > x$ for all real $x$ by writing: "Squaring, $x^2 + 1 > x^2$, so $1 > 0$, which is true." Which best describes this?
- [ ] The claim is false and the proof is wrong.
- [ ] The claim is true and the proof is complete.
- [x] The claim is true, but the proof is incomplete: reversing the squaring needs $x \ge 0$, so the case $x < 0$ must be handled separately.
- [ ] The claim is true only for $x > 0$.
- [ ] The proof is wrong because $\sqrt{x^2 + 1} = x + 1$.
--- explanation
For $x < 0$ the claim holds because the left side is positive. For $x \ge 0$ both sides are non-negative, so squaring is reversible. The given argument only works backwards from the claim and never justifies reversing the squaring. The last option uses the false rule $\sqrt{a + b} = \sqrt a + \sqrt b$.
:::

::: q mcq d2 id=sqx-19 sec=6
Which statement about $\sqrt2 + \sqrt3$ and $\sqrt{10}$ is correct?
- [x] $\sqrt2 + \sqrt3 < \sqrt{10}$, since both are positive and $5 + 2\sqrt6 < 10$.
- [ ] $\sqrt2 + \sqrt3 > \sqrt{10}$, since $5 + 2\sqrt6 > 10$.
- [ ] $\sqrt2 + \sqrt3 = \sqrt5 < \sqrt{10}$.
- [ ] They are equal.
- [ ] They cannot be compared without a calculator.
--- explanation
$(\sqrt2 + \sqrt3)^2 = 5 + 2\sqrt6$, and $5 + 2\sqrt6 < 10 \iff 2\sqrt6 < 5 \iff 24 < 25$, each step reversible because both sides are positive. The third option uses the false rule $\sqrt a + \sqrt b = \sqrt{a + b}$.
:::

::: q mcq d2 id=sqx-20 sec=7
A purported solution of $\sqrt{x} = x - 2$ reads: (1) Square: $x = x^2 - 4x + 4$. (2) So $x^2 - 5x + 4 = 0$. (3) So $x = 1$ or $x = 4$. (4) Hence the solutions are $x = 1$ and $x = 4$. Which best describes it?
- [ ] Correct.
- [ ] Line (1) is invalid: you may not square an equation.
- [ ] Line (3) is wrong: the roots are $x = -1$ and $x = -4$.
- [x] Line (4) is wrong: $x = 1$ is extraneous because $x - 2 < 0$ there.
- [ ] Line (4) is wrong: $x = 4$ is extraneous.
--- explanation
Squaring is valid (forward), and lines (2) and (3) are correct. The error is reporting all candidates: $x = 1$ gives $\sqrt1 = 1$ against $-1$. $x = 4$ works: $\sqrt4 = 2 = 4 - 2$.
:::

::: q mcq d1 id=sqx-21 sec=7 kind=detail
A purported solution of $\sqrt{x + 2} = -x$ squares to obtain $x^2 - x - 2 = 0$ and lists $x = 2$ and $x = -1$. Which values are genuine solutions?
- [ ] $2$ and $-1$
- [ ] $2$ only
- [x] $-1$ only
- [ ] neither
- [ ] $-2$ only
--- explanation
The condition is $-x \ge 0$, so $x \le 0$, which rejects $x = 2$ (where $\sqrt4 = 2 \ne -2$). For $x = -1$: $\sqrt1 = 1 = -(-1)$. Here the extraneous root is the positive one.
:::

::: q mcq d3 id=sqx-22 sec=6
A purported proof of the identity $\sqrt{3 + 2\sqrt2} = 1 + \sqrt2$ says only: "$(1 + \sqrt2)^2 = 3 + 2\sqrt2$, so the result follows." What is missing?
- [ ] Nothing; the proof is complete.
- [ ] A check that $3 + 2\sqrt2 > 0$ only.
- [x] A statement that $1 + \sqrt2 \ge 0$, so that it is the non-negative square root.
- [ ] A proof that $\sqrt2$ is irrational.
- [ ] The identity is false.
--- explanation
Both $1 + \sqrt2$ and $-(1 + \sqrt2)$ square to $3 + 2\sqrt2$; the symbol $\sqrt{\ }$ picks the non-negative one, so the proof must note that $1 + \sqrt2 > 0$. Positivity of $3 + 2\sqrt2$ only shows the root exists.
:::

::: q written d2 id=sqx-23 sec=4 marks=4
Solve $\sqrt{2x + 3} = x$, showing clearly how you decide which candidate solutions to reject.
--- markscheme
- B1: States the condition $x \ge 0$ (since the square root is non-negative).
- M1: Squares to obtain $x^2 - 2x - 3 = 0$.
- A1: Obtains candidates $x = 3$ and $x = -1$.
- A1: Rejects $x = -1$ with a reason (fails $x \ge 0$, or $\sqrt{1} = 1 \ne -1$) and concludes $x = 3$ only.
--- model
Since $\sqrt{2x + 3} \ge 0$, any solution has $x \ge 0$. Under this condition squaring is reversible: $2x + 3 = x^2$, so $x^2 - 2x - 3 = 0$, $(x - 3)(x + 1) = 0$, and $x = 3$ or $x = -1$. The value $x = -1$ violates $x \ge 0$ (indeed $\sqrt{1} = 1 \ne -1$), so it is rejected. The value $x = 3$ satisfies the condition, and $\sqrt9 = 3$. Hence $x = 3$.
--- explanation
The rejected value solves the partner equation $-\sqrt{2x + 3} = x$.
:::

::: q written d3 id=sqx-24 sec=5 marks=5
Solve $\sqrt{2x - 1} = 1 + \sqrt{x + 3}$, justifying the rejection of any candidate.
--- markscheme
- M1: Squares once correctly: $2x - 1 = x + 4 + 2\sqrt{x + 3}$, so $x - 5 = 2\sqrt{x + 3}$.
- M1: Squares again: $x^2 - 10x + 25 = 4x + 12$.
- A1: Obtains $x^2 - 14x + 13 = 0$, so $x = 1$ or $x = 13$.
- B1: Rejects $x = 1$ with a reason (fails $x - 5 \ge 0$, or substitution in the original gives $1 \ne 3$).
- A1: Verifies $x = 13$ in the original ($5 = 1 + 4$) and concludes $x = 13$ only.
--- model
Both sides are non-negative on the domain $x \ge \frac12$, so the first squaring is reversible: $2x - 1 = 1 + 2\sqrt{x + 3} + x + 3$, giving $x - 5 = 2\sqrt{x + 3}$. The right side is non-negative, so a solution needs $x \ge 5$. Squaring again: $x^2 - 10x + 25 = 4x + 12$, so $x^2 - 14x + 13 = 0$ and $(x - 1)(x - 13) = 0$. $x = 1$ fails $x \ge 5$ (in the original, $\sqrt1 = 1$ but $1 + \sqrt4 = 3$). $x = 13$: $\sqrt{25} = 5$ and $1 + \sqrt{16} = 5$. So $x = 13$.
--- explanation
The extraneous root was introduced by the second squaring; the condition $x \ge 5$ catches it immediately.
:::

::: q written d3 id=sqx-25 sec=6 marks=4
*Claim.* For every real $x$, $\sqrt{x^2 - 6x + 9} = x - 3$.

(a) Show that the claim is false. (b) Identify the false rule a purported proof of the claim would need. (c) State and prove the correct identity.
--- markscheme
- B1: (a) A valid counterexample, for example $x = 0$: left side 3, right side $-3$.
- B1: (b) The rule $\sqrt{y^2} = y$, which holds only for $y \ge 0$.
- M1: (c) Writes $x^2 - 6x + 9 = (x - 3)^2$.
- A1: Concludes $\sqrt{x^2 - 6x + 9} = |x - 3|$, justified because $|x - 3| \ge 0$ and $|x - 3|^2 = (x - 3)^2$.
--- model
(a) At $x = 0$, $\sqrt{9} = 3$ but $x - 3 = -3$. (b) A proof would write $\sqrt{(x - 3)^2} = x - 3$, using $\sqrt{y^2} = y$, which is false for $y < 0$. (c) $x^2 - 6x + 9 = (x - 3)^2$. The number $|x - 3|$ is non-negative and squares to $(x - 3)^2$, so by the definition of the square root, $\sqrt{(x - 3)^2} = |x - 3|$. Hence $\sqrt{x^2 - 6x + 9} = |x - 3|$ for all real $x$, and the original claim holds exactly when $x \ge 3$.
--- explanation
This is Worked Example 5 in written form: locate the false rule, then replace it with the correct one.
:::
