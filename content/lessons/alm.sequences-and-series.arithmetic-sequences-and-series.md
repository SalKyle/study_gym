---
id: alm.sequences-and-series.arithmetic-sequences-and-series
title: Arithmetic sequences and series
version: 1
updated: 2026-12-29
minutes: 130
---
# Objectives
- Recognise an arithmetic sequence by its constant common difference, and use $u_n = a + (n - 1)d$ to find any term, the first term, the common difference or the number of terms.
- Find $a$ and $d$ from two given terms, decide whether a number is a term, and use the condition $2b = a + c$ for three consecutive terms.
- Prove the formula for the sum of an arithmetic series in two different ways, and use both forms $S_n = \frac{n}{2}(a + l)$ and $S_n = \frac{n}{2}\left(2a + (n - 1)d\right)$.
- Solve problems that give a sum and ask for $n$, $a$ or $d$, including using $u_n = S_n - S_{n - 1}$.
- Evaluate sums written in sigma notation by recognising them as arithmetic series.
- Solve inequalities involving sums, find the least $n$ for a threshold, and find the greatest value of a sum when $d < 0$.
- Model real situations (salaries, savings, training plans, repayments) with arithmetic sequences and comment on the model.

# Prerequisites
- Sequences, recurrence relations and sigma notation (the previous lesson): $u_n$, sequence versus series, counting the terms in $\sum_{r=a}^{b}$.
- Solving linear simultaneous equations and quadratic equations, including by the formula.
- Solving quadratic inequalities and interpreting the answer for a whole-number variable.
- Basic proof language: "show that", "hence", and setting out a chain of equalities.

# Why arithmetic sequences matter
An **arithmetic sequence** is the simplest kind of change there is: the same amount is added at every step. A salary that rises by 1,500 pounds a year, seats in a theatre where each row has two more than the one in front, a training plan that adds a quarter of a kilometre each day, the readings on a ruler: all of these go up (or down) in equal steps. Because the change is constant, the sequence behaves like a straight line sampled at whole numbers, and that one picture explains almost everything in this lesson.

Adding the terms of an arithmetic sequence gives an **arithmetic series**, and here something more interesting happens. The sum does not grow like a straight line; it grows like a **quadratic**. The famous story of the young Carl Friedrich Gauss, told to add the numbers from 1 to 100 and producing 5050 almost at once, is about exactly this. His trick, pairing the first number with the last, is the proof of the sum formula, and it is one of the proofs every A level student is expected to be able to reproduce.

Why it matters beyond the exam:

- **Computer science.** The number of comparisons made by insertion sort or selection sort in the worst case is $1 + 2 + \cdots + (n - 1) = \frac12 n(n - 1)$, an arithmetic series. This is why those algorithms are called quadratic, $O(n^2)$. A loop whose inner loop runs $i$ times on pass $i$ always produces a triangle number.
- **Finance.** Simple interest, straight-line depreciation and repayment plans that rise by a fixed amount each month are arithmetic models. Comparing two such plans is a classic exam question.
- **A bridge to calculus.** The area of a staircase of rectangles of heights $a, a + d, a + 2d, \ldots$ is close to the area under the straight line through them, a trapezium. That is why the sum formula looks like the trapezium area formula $\frac{n}{2}(a + l)$, and it is an early glimpse of integration as summing.

**Where it is examined.** Arithmetic sequences and series are **A level (second year) content** on all three boards; they are not in the AS specifications. AQA 7357 states it as D4: "understand and work with arithmetic sequences and series, including the formulae for $n$th term and the sum to $n$ terms", with modelling in D6. Edexcel 9MA0 has it as Topic 4.4, with modelling in 4.6, and its guidance says that the proof of the sum formula should be known. OCR H240 has it as 1.04h, which also notes that the term arithmetic progression (AP) may be used. The formulae for $u_n$ and $S_n$ appear in every board's formula booklet, but the **proof** does not, and questions such as "prove that the sum of the first $n$ terms is $\frac{n}{2}(2a + (n - 1)d)$" are worth 3 or 4 marks. Typical questions are 4 to 8 marks, often with a modelling context or combined with a geometric series.

Pause and predict: the terms of an arithmetic sequence lie on a straight line when plotted against $n$. What shape will the graph of the **sums** $S_n$ against $n$ have? (A parabola through the origin. You will prove this in the section on the sum formula.)

# Arithmetic sequences and the nth term
**Definition.** A sequence is **arithmetic** if the difference between consecutive terms is constant:
$$u_{n + 1} - u_n = d \quad \text{for all } n \ge 1.$$
The constant $d$ is the **common difference**. The first term is usually called $a$. As a recurrence relation, an arithmetic sequence is $u_{n + 1} = u_n + d$ with $u_1 = a$. The common difference may be positive (the sequence increases), negative (it decreases) or zero (it is constant). It can be a fraction or a surd: $\sqrt2, 2\sqrt2, 3\sqrt2, \ldots$ is arithmetic with $d = \sqrt2$.

**The $n$th term.** Starting at $a$, the second term is $a + d$, the third $a + 2d$, the fourth $a + 3d$. To reach the $n$th term you take $n - 1$ steps of size $d$, so
$$u_n = a + (n - 1)d.$$
The "$n - 1$" is the single most common source of error in this topic. Think of fence posts: a fence with 10 posts has 9 gaps. The $n$th term is $n - 1$ gaps after the first.

A proof, for those who want one: the definition says $u_{k + 1} - u_k = d$ for every $k$. Add these equations for $k = 1, 2, \ldots, n - 1$. On the left, everything cancels in pairs except $u_n - u_1$ (a telescoping sum); on the right there are $n - 1$ copies of $d$. So $u_n - u_1 = (n - 1)d$, which is the formula.

**The other way round.** Expanding gives $u_n = dn + (a - d)$, a linear expression in $n$. Conversely, any sequence $u_n = pn + q$ is arithmetic, because $u_{n + 1} - u_n = p(n + 1) + q - pn - q = p$, a constant. So:
$$\text{arithmetic} \iff u_n \text{ is a linear function of } n,\ \text{and then } d \text{ is the coefficient of } n.$$
For $u_n = 7 - 3n$ the common difference is $-3$ and the first term is $4$.

::: viz plot x=0:16 y=-30:60 | The terms $u_n = a + (n - 1)d$ drawn as steps, with the straight line $y = a + (x - 1)d$ through them. Change d and watch the slope of the line change; change a and watch the whole picture slide up or down. Notice that the top-left corner of every step sits exactly on the line: an arithmetic sequence is a straight line looked at only at whole numbers. Make d negative and the sequence decreases.
y = a + (floor(x) - 1)*d
y = a + (x - 1)*d
param a = 5 [-20, 30]
param d = 3 [-6, 6]
:::

**The last term and the number of terms.** For a finite arithmetic sequence the last term is often called $l$. If the sequence $7, 11, 15, \ldots, 403$ has $n$ terms, then $403 = 7 + (n - 1) \times 4$, so $n - 1 = 99$ and $n = 100$. A quick rule that is worth knowing but must be understood, not just memorised:
$$n = \frac{l - a}{d} + 1.$$
The "$+1$" is the fence post again: $\frac{l - a}{d}$ counts the gaps.

**Is a number a term?** Solve $u_n = N$ and check that $n$ is a positive integer. Is $2026$ a term of $8, 13, 18, \ldots$? Here $u_n = 8 + 5(n - 1) = 5n + 3$, and $5n + 3 = 2026$ gives $n = 404.6$, not an integer, so no. You can also see this without solving: every term is 3 more than a multiple of 5, so every term ends in 3 or 8, and 2026 does not.

**Finding $a$ and $d$ from two terms.** If you know two terms, write each in the form $a + (n - 1)d$ and solve simultaneously. Given $u_4 = 23$ and $u_{10} = 53$:
$$a + 3d = 23, \qquad a + 9d = 53.$$
Subtracting, $6d = 30$, so $d = 5$ and $a = 8$. Notice the shortcut: between the 4th and 10th terms there are $10 - 4 = 6$ steps, so $6d = 53 - 23$. In general $u_m - u_k = (m - k)d$. This is worked example 1.

**Three consecutive terms.** Three numbers $x, y, z$ are consecutive terms of an arithmetic sequence exactly when $y - x = z - y$, that is,
$$2y = x + z \qquad \text{or} \qquad y = \frac{x + z}{2}.$$
The middle term is the **arithmetic mean** of its neighbours. Exam questions give three expressions in an unknown and ask you to find it. If $k + 3$, $3k - 1$ and $4k + 2$ are consecutive terms, then $2(3k - 1) = (k + 3) + (4k + 2)$, so $6k - 2 = 5k + 5$ and $k = 7$. The terms are $10, 20, 30$, and a quick check confirms the common difference 10.

More generally, every term of an arithmetic sequence is the mean of the two terms equally far either side of it: $u_n = \frac{u_{n - k} + u_{n + k}}{2}$. This "symmetry about the middle" is the heart of the sum formula.

**A neat consequence.** If $u_p = q$ and $u_q = p$ with $p \ne q$, then $(q - p)d = u_q - u_p = p - q$, so $d = -1$. Then $u_{p + q} = u_p + qd = q - q = 0$. Questions of this kind, where you reason with the structure rather than the numbers, are typical of TMUA and STEP as well as harder A level parts.

Pause and predict: the 6th term of an arithmetic sequence is 20 and the 11th term is 5. What is the common difference, and what is the 1st term? (Five steps change the value by $-15$, so $d = -3$. Five steps back from the 6th term: $a = 20 + 15 = 35$.)

# The sum of an arithmetic series
**The question.** Add the first $n$ terms of an arithmetic sequence:
$$S_n = a + (a + d) + (a + 2d) + \cdots + \left(a + (n - 1)d\right).$$
For small $n$ you can simply add. For $n = 100$ or for a general $n$ you need a formula, and a proof of it.

**Proof 1: write it forwards and backwards.** Let $l = a + (n - 1)d$ be the last term. Writing the sum in both orders,
$$\begin{aligned} S_n &= a + (a + d) + (a + 2d) + \cdots + (l - d) + l,\\ S_n &= l + (l - d) + (l - 2d) + \cdots + (a + d) + a. \end{aligned}$$
Add the two lines column by column. Every column adds to $a + l$: the $d$s cancel because one line goes up by $d$ as the other comes down by $d$. There are $n$ columns, so
$$2S_n = n(a + l), \qquad S_n = \frac{n}{2}(a + l).$$
Substituting $l = a + (n - 1)d$ gives the other form:
$$S_n = \frac{n}{2}\left(2a + (n - 1)d\right).$$

::: viz steps | The forwards and backwards proof of the arithmetic series formula, step by step. Before revealing each step, say out loud what you expect it to show.
**Name the sum and the last term.** Let $S_n = a + (a + d) + \cdots + (a + (n - 1)d)$ and let $l = a + (n - 1)d$, so that the terms are $a, a + d, \ldots, l - d, l$.
--- step
**Write the sum twice, once in reverse order.**
$$\begin{aligned} S_n &= a + (a + d) + \cdots + (l - d) + l\\ S_n &= l + (l - d) + \cdots + (a + d) + a \end{aligned}$$
--- step
**Add vertically.** Column 1: $a + l$. Column 2: $(a + d) + (l - d) = a + l$. Every column is $a + l$, because the upward steps in the first line exactly cancel the downward steps in the second.
--- step
**Count the columns.** There is one column for each term, so $n$ columns: $2S_n = n(a + l)$.
--- step
**Divide by 2 and substitute.** $S_n = \frac{n}{2}(a + l) = \frac{n}{2}\left(2a + (n - 1)d\right)$, using $l = a + (n - 1)d$. This is the proof a mark scheme rewards: both lines written out with at least two terms at each end, the addition, and the conclusion.
:::

**Proof 2: sigma notation and the standard result.** Using the rules from the previous lesson and $\sum_{r=1}^{n}r = \frac12n(n + 1)$:
$$S_n = \sum_{r=1}^{n}\left(a + (r - 1)d\right) = \sum_{r=1}^{n}a + d\sum_{r=1}^{n}r - d\sum_{r=1}^{n}1 = na + \frac{d}{2}n(n + 1) - dn.$$
Factorising $\frac{n}{2}$: $S_n = \frac{n}{2}\left(2a + d(n + 1) - 2d\right) = \frac{n}{2}\left(2a + (n - 1)d\right)$. This proof is perfectly valid, but it relies on $\sum r = \frac12 n(n + 1)$, which is itself proved by Gauss's pairing. So Proof 1 is the more fundamental one, and it is the one examiners expect when they say "prove".

**Proof 3: the picture.** Draw the terms as columns of unit squares, heights $a, a + d, \ldots, l$, side by side. This is a staircase. Take a second copy, turn it upside down and fit it on top of the first. Each column now has height $a + l$ and there are $n$ columns: a rectangle of area $n(a + l)$, which is twice the staircase. This is Proof 1 drawn as a diagram, and it explains why the formula is the same as the area of a trapezium with parallel sides $a$ and $l$ and width $n$.

**Which form to use.** Use $\frac{n}{2}(a + l)$ when you know the first and last terms (for example, adding all the multiples of 7 between 100 and 500). Use $\frac{n}{2}(2a + (n - 1)d)$ when you know $a$, $d$ and $n$ but not the last term, or when $n$ is unknown and you need an equation for it.

**Classic results.**
- $1 + 2 + \cdots + n = \frac{n}{2}(1 + n)$, so $1 + 2 + \cdots + 100 = 5050$ and $1 + 2 + \cdots + 200 = 20100$.
- The sum of the first $n$ odd numbers: $1 + 3 + 5 + \cdots + (2n - 1) = \frac{n}{2}(1 + 2n - 1) = n^2$. Picture it as square layers: each odd number is an L-shaped border that turns an $(k - 1)$ by $(k - 1)$ square into a $k$ by $k$ square.
- The sum of the first $n$ even numbers: $2 + 4 + \cdots + 2n = n(n + 1)$.

**The sum is a quadratic in $n$ with no constant term.** Expanding,
$$S_n = \frac{d}{2}n^2 + \left(a - \frac{d}{2}\right)n.$$
So the graph of $S_n$ against $n$ is a parabola through the origin, as you predicted. The coefficient of $n^2$ is half the common difference. The converse is also true, and useful: if $S_n = An^2 + Bn$ for all $n$ (no constant term), the series is arithmetic with $d = 2A$ and $a = A + B$. The next section proves it.

**An explanation in a different language: averages.** Here is the hardest idea of the lesson, why the formula works, said a second way. In any arithmetic sequence the terms are spread evenly, so their **mean** is the mean of the first and last terms, $\frac{a + l}{2}$. The sum of $n$ numbers is $n$ times their mean. So $S_n = n \times \frac{a + l}{2}$. Numerically: $7, 11, 15, 19, 23$ has mean $\frac{7 + 23}{2} = 15$, the middle term, and sum $5 \times 15 = 75$. Check: $7 + 11 + 15 + 19 + 23 = 75$. When $n$ is even there is no single middle term, but the mean is still the average of the two middle terms, which equals $\frac{a + l}{2}$.

Pause and predict: what is the sum of the whole numbers from 51 to 100? (There are 50 of them, with mean $\frac{51 + 100}{2} = 75.5$, so the sum is $50 \times 75.5 = 3775$. Equivalently $5050 - 1275$.)

# Using the sum formula
Exam questions turn the formula round in every possible way. Here are the types, each with its method.

**1. Find $S_n$ from $a$, $d$ and $n$.** Substitute. For $8 + 13 + 18 + \cdots$ to 20 terms: $S_{20} = 10(16 + 19 \times 5) = 10 \times 111 = 1110$.

**2. Find $n$ from the sum.** The sum formula is quadratic in $n$, so you solve a quadratic and keep the positive integer root. For $3 + 7 + 11 + \cdots$, how many terms give a sum of 820? $S_n = \frac{n}{2}(6 + 4(n - 1)) = n(2n + 1)$. Solving $2n^2 + n - 820 = 0$ gives $(n - 20)(2n + 41) = 0$, so $n = 20$, rejecting $n = -20.5$. State the rejection and the reason: "$n$ must be a positive integer". If neither root is a positive integer, the sum is never exactly that value, and that may be the point of the question.

**3. Find $a$ and $d$ from a term and a sum.** Two facts give two equations. If $u_5 = 14$ and $S_{10} = 155$, then $a + 4d = 14$ and $5(2a + 9d) = 155$, that is $2a + 9d = 31$. Doubling the first, $2a + 8d = 28$, so $d = 3$ and $a = 2$. Always check: $2, 5, 8, 11, 14, \ldots$ has $u_5 = 14$, and $S_{10} = 5(4 + 27) = 155$.

**4. Sums of multiples.** To add all multiples of 7 between 100 and 500, find the first and last: $105 = 7 \times 15$ and $497 = 7 \times 71$. The number of terms is $71 - 15 + 1 = 57$, and the sum is $\frac{57}{2}(105 + 497) = 57 \times 301 = 17157$. To add the integers in a range that are **not** multiples of 7, subtract this from the sum of all the integers in the range. This is worked example 3.

**5. From the sum back to the terms.** The $n$th term is what you add to $S_{n - 1}$ to get $S_n$:
$$u_n = S_n - S_{n - 1} \quad (n \ge 2), \qquad u_1 = S_1.$$
This works for any series, not only arithmetic ones. If you are told $S_n = 3n^2 + 5n$, then
$$u_n = 3n^2 + 5n - \left(3(n - 1)^2 + 5(n - 1)\right) = 3(2n - 1) + 5 = 6n + 2.$$
This is linear in $n$, so the series is arithmetic with $d = 6$. Check: $u_1 = 8 = S_1$. The formula $u_n = S_n - S_{n - 1}$ only holds for $n \ge 2$, because $S_0$ is not part of the original statement; so you must check $u_1$ separately. Here it agrees.

Now the converse promised earlier. If $S_n = An^2 + Bn$ then $u_n = A(2n - 1) + B = 2An + (B - A)$ for $n \ge 2$, and $u_1 = A + B$, which agrees with $2A + B - A$. So $u_n$ is linear for all $n$ and the series is arithmetic with $d = 2A$. If there is a constant term, say $S_n = 2n^2 + 3n + 1$, then $u_1 = 6$ but the formula from differences would give $u_1 = 5$: the terms are $6, 9, 13, 17, \ldots$, whose differences $3, 4, 4, \ldots$ are not constant, so the series is **not** arithmetic. That single extra constant breaks it.

**6. Two series compared.** Questions ask when one total overtakes another, or when two sums are equal. Form each sum with the formula, subtract, and solve. The answer is often a quadratic inequality in $n$; worked example 5 is one.

::: viz plot x=0:40 y=-300:600 | The sum $S_n = \frac{n}{2}\left(2a + (n - 1)d\right)$ drawn as a smooth curve in n. With d positive it is a parabola opening upwards through the origin. Set a = 50 and d = -3: the parabola now opens downwards, and its highest point is just past n = 17. Read off that the largest sum of whole-number terms is at n = 17. Then find where the curve crosses back below zero (between 34 and 35). Notice that changing d changes the curvature, because the coefficient of $n^2$ is $\frac{d}{2}$.
y = x/2*(2*a + (x - 1)*d)
param a = 50 [-20, 60]
param d = -3 [-6, 6]
:::

Pause and predict: if $S_n = 5n^2 - 2n$, what is the common difference? (Twice the coefficient of $n^2$: $d = 10$. The first term is $S_1 = 3$.)

# Arithmetic series in sigma notation
Sigma notation, from the previous lesson, is the standard way an exam states a series. A sum of a **linear** expression in $r$ is always an arithmetic series, because its terms are a linear function of $r$.

**Method.** For $\sum_{r=p}^{q}(\alpha r + \beta)$:

1. Count the terms: $q - p + 1$.
2. Find the first term (put $r = p$) and the last term (put $r = q$).
3. Use $S = \frac{\text{number of terms}}{2}(\text{first} + \text{last})$.

Example: $\sum_{r=1}^{30}(4r + 1)$ has 30 terms, first $5$, last $121$, so the sum is $15 \times 126 = 1890$. The common difference is the coefficient of $r$, here 4, though this method does not even need it.

Example with a shifted range: $\sum_{r=10}^{50}(2r - 3)$. The number of terms is $50 - 10 + 1 = 41$. The first term is $17$ and the last $97$. The sum is $\frac{41}{2}(17 + 97) = 41 \times 57 = 2337$.

**Second method, for comparison.** Split the sum and use standard results:
$$\sum_{r=10}^{50}(2r - 3) = 2\sum_{r=10}^{50}r - 3 \times 41 = 2\left(\frac{50 \times 51}{2} - \frac{9 \times 10}{2}\right) - 123 = 2(1275 - 45) - 123 = 2337.$$
The two methods agree. The first is quicker and less error-prone; the second shows where the result comes from. Notice in the second that the constant $-3$ is added 41 times, the number of terms, and that the subtraction removes $r = 1$ to $9$ (not $1$ to $10$), because $r = 10$ is part of the sum.

**When the unknown is the upper limit.** "Given that $\sum_{r=1}^{n}(3r + 2) = 1105$, find $n$." The sum is $\frac{n}{2}(5 + 3n + 2) = \frac{n}{2}(3n + 7)$. So $3n^2 + 7n - 2210 = 0$, which factorises as $(n - 26)(3n + 85) = 0$, giving $n = 26$.

**Not every sigma sum is arithmetic.** $\sum r^2$ is not (its terms are not linear in $r$), and $\sum 2^r$ is geometric (next lesson). The test is always: is the term linear in $r$?

Pause and predict: how many terms does $\sum_{r=5}^{40}u_r$ have, and what is it if $u_r = 1$ for every $r$? (36 terms, so the sum is 36. Not 35.)

# Inequalities, thresholds and greatest sums
**"Find the least $n$ such that $S_n > k$."** Form the inequality $S_n > k$, rearrange to a quadratic inequality, solve the related equation, and choose the integer. Then **verify** with the integers on both sides of the boundary. For the series $4 + 7 + 10 + \cdots$:
$$S_n = \frac{n}{2}\left(8 + 3(n - 1)\right) = \frac{n(3n + 5)}{2} > 600 \iff 3n^2 + 5n - 1200 > 0.$$
The positive root of $3n^2 + 5n - 1200 = 0$ is $n = \frac{-5 + \sqrt{25 + 14400}}{6} \approx 19.18$. Because the quadratic is positive beyond its positive root, the inequality holds for $n > 19.18$, so the least integer is $n = 20$. Check: $S_{19} = 589$ and $S_{20} = 650$. Mark schemes often give the final A1 only if the check, or a clear argument about the integer, is shown.

::: viz numberline from=0 to=30 int=yes | Condition A is $3n^2 + 5n > 1200$, which is the same as $S_n > 600$ for the series $4 + 7 + 10 + \cdots$. Drag the point along the whole numbers. Find the first n where A becomes true, and check that it stays true for every larger n. Then check n = 19, where $S_{19} = 589$, just short.
A: 3*x^2 + 5*x > 1200
:::

**Why you must not just round.** If the root had been $19.02$, rounding to the nearest integer would give 19, which is wrong: the sum at 19 is still below the target. For "least $n$ such that ..." you take the **next integer above** the root, whatever its decimal part. For "greatest $n$ such that $S_n < k$" you take the **integer below**.

**Greatest value of a sum when $d < 0$.** If the terms decrease, the sum grows while the terms are positive and shrinks once they become negative. So the sum is greatest when you stop at the **last positive term**. For $50, 47, 44, \ldots$, $u_n = 53 - 3n$; this is positive for $n \le 17$ ($u_{17} = 2$) and negative from $n = 18$ ($u_{18} = -1$). So the greatest sum is
$$S_{17} = \frac{17}{2}(50 + 2) = 442.$$
The same result from the quadratic: $S_n = \frac{n}{2}(103 - 3n) = \frac{103n - 3n^2}{2}$, whose vertex is at $n = \frac{103}{6} \approx 17.17$. The nearest integers are 17 and 18, with $S_{17} = 442$ and $S_{18} = 441$, so 17 wins. This is the second view of the same fact: one is about terms changing sign, the other about the vertex of a parabola. Both are acceptable in an exam; the terms argument is usually quicker.

**A boundary case.** If a term is exactly **zero**, two consecutive sums tie for the maximum. For $60, 56, 52, \ldots$, $u_{16} = 0$, so $S_{15} = S_{16} = 480$. A careful answer mentions both values of $n$.

**When does the sum become negative?** For $50, 47, \ldots$: $S_n < 0$ when $103 - 3n < 0$, that is $n > 34.33$, so from $n = 35$. Check: $S_{34} = 17 \times 1 = 17$ and $S_{35} = \frac{35}{2}(-2) = -35$. Notice the symmetry: the parabola is zero at $n = 0$ and at $n = \frac{103}{3}$, and its vertex is halfway between them.

Pause and predict: for the sequence $40, 37, 34, \ldots$, which term is the last positive one? ($u_n = 43 - 3n > 0$ when $n < 14.33$, so the 14th term, $u_{14} = 1$.)

# Modelling with arithmetic sequences
**When an arithmetic model is appropriate.** Use an arithmetic sequence when a quantity changes by the **same amount** each period: a fixed annual pay rise, a fixed number of extra seats per row, an extra fixed distance each training session, a fixed monthly increase in a payment. If the change is a fixed **percentage**, the model is geometric instead (next lesson). Reading this distinction from the wording is the first mark in many modelling questions.

**Setting up.** Decide what $n$ counts (years, rows, days, months) and whether the first period is $n = 1$. Write $u_n$ for the amount **in** period $n$ and $S_n$ for the **total** over the first $n$ periods. Almost every error in modelling questions comes from confusing these two: "how much does she earn in year 10?" asks for $u_{10}$, while "how much has she earned in the first 10 years?" asks for $S_{10}$.

**Example: comparing two salary plans.** Ana starts on 24,000 pounds, rising by 1,500 pounds each year. Ben starts on 28,000 pounds, rising by 1,000 pounds each year. In which year does Ana's salary first exceed Ben's, and after how many years has Ana earned more in total?

Annual salaries: Ana $24000 + 1500(n - 1)$, Ben $28000 + 1000(n - 1)$. Ana's is larger when $500(n - 1) > 4000$, that is $n > 9$. In year 9 they are equal (both 36,000), so year 10 is the first in which Ana earns more.

Totals: $A_n = \frac{n}{2}(48000 + 1500(n - 1))$ and $B_n = \frac{n}{2}(56000 + 1000(n - 1))$. Then
$$A_n - B_n = \frac{n}{2}\left(-8000 + 500(n - 1)\right),$$
which is zero at $n = 17$ and positive for $n > 17$. After 17 years their totals are exactly equal, so Ana's total is first strictly greater after 18 years. This is worked example 5, and the "exactly equal" moment is the kind of detail that separates A from A*.

**Seating, stacking and building.** A theatre has 30 rows; the front row has 20 seats and each row has 2 more than the row in front. The back row has $20 + 29 \times 2 = 78$ seats and the total is $\frac{30}{2}(20 + 78) = 1470$. A stack of logs with 1 on top and one more in each layer is a triangle number. These are the simplest models and appear as first parts.

**Repayment plans.** A loan is repaid with 150 pounds in month 1 and 10 pounds more each month. After how many months has at least 15,000 pounds been repaid? $S_n = \frac{n}{2}(300 + 10(n - 1)) \ge 15000$ gives $n^2 + 29n - 3000 \ge 0$, with positive root about $42.2$, so 43 months. Check: $S_{42} = 14910$, $S_{43} = 15480$.

**Criticising the model.** You will often be asked to comment. Useful points:

- An arithmetic model grows without limit, so it cannot continue for ever (no salary rises by a fixed amount for 50 years; a runner cannot add 0.25 km a day indefinitely).
- Real quantities are often whole numbers (seats, people) or rounded (pence), while the model may produce non-integers.
- Real changes are rarely exactly constant: pay rises often follow inflation, which is a percentage, so a geometric model may be better over long periods.
- The model may be fine over a short range, for which it was fitted, and poor when extrapolated.

Give a reason that refers to the context, not a generic "it is not realistic". Mark schemes reward comments such as "the runner would be expected to reach a maximum distance she can manage, so the daily increase would stop".

Pause and predict: a savings plan puts 50 pounds in a jar in week 1, 55 pounds in week 2, 60 pounds in week 3, and so on. Is "how much is in the jar after 12 weeks" asking for $u_{12}$ or $S_{12}$? ($S_{12}$, the total: $6(100 + 55) = 930$ pounds. $u_{12} = 105$ is only that week's deposit.)

# How arithmetic series are examined
Here are the question types you will meet, with a method for each.

**"Find the common difference / first term."** Write each given fact as an equation in $a$ and $d$ using $u_n = a + (n - 1)d$ or the sum formula, then solve simultaneously. Check your values against the given facts before moving on.

**"Show that ..."** You are given the answer, so the marks are for the working. Start from the formula, substitute clearly, and end with the exact printed expression. Never work backwards from the given answer without saying so; a chain of equalities starting from a known formula is safest.

**"Prove that the sum of the first $n$ terms of an arithmetic series is ..."** Write $S_n$ forwards and backwards with at least the first two and last two terms visible, add, state that there are $n$ pairs each equal to $2a + (n - 1)d$, and conclude. Typically 3 or 4 marks: B1 for both lines, M1 for adding, A1 for the conclusion with $n$ terms justified.

**"Find the least value of $n$ such that ..."** Form the inequality, solve the quadratic equation, take the correct integer, and **check** $n - 1$ and $n$. Using the table function on your calculator to show both values is quick and convincing.

**"Find the greatest value of the sum."** Find the last positive term, or complete the square on $S_n$ and test the nearest integers.

**"Given that $S_n = \ldots$, find $u_n$" or "show the series is arithmetic."** Use $u_n = S_n - S_{n - 1}$, simplify to a linear expression, and check $u_1 = S_1$.

**Modelling questions.** Define $n$, decide term or sum, compute, interpret in words with units and sensible rounding, and criticise with a context-based reason.

**Proof questions in disguise.** "Show that the sum of any 5 consecutive integers is divisible by 5": the integers $m - 2, m - 1, m, m + 1, m + 2$ form an arithmetic sequence with mean $m$, so their sum is $5m$. Using the middle term as the variable is a powerful trick for any odd number of consecutive terms.

**Common traps the examiners set.** A sum that starts at $r = 0$ or $r = 5$ instead of 1; "between 100 and 500" (exclusive) versus "from 100 to 500" (inclusive); an unknown $n$ that gives a quadratic with one valid and one invalid root; and a first year labelled year 0. Read the wording twice.

Pause and predict: in "prove that the sum of the first $n$ terms ...", why must you show at least two terms at each end of both lines? (So that the examiner can see the general pattern of each column summing to $a + l$, not just the first one. Showing only the first and last terms does not demonstrate that every column has the same total.)

# Worked examples
::: example d1 | Two terms given
The 4th term of an arithmetic sequence is 23 and the 10th term is 53.

(a) Find the first term and the common difference.
(b) Find the sum of the first 20 terms.
(c) Determine whether 2026 is a term of the sequence.
--- solution
(a) Using $u_n = a + (n - 1)d$:
$$a + 3d = 23, \qquad a + 9d = 53.$$
Subtracting the first equation from the second: $6d = 30$, so $d = 5$. Then $a = 23 - 15 = 8$. **(M1 forming two equations, A1 both values.)**

(b) $S_{20} = \frac{20}{2}\left(2 \times 8 + 19 \times 5\right) = 10(16 + 95) = 1110$. **(M1 correct formula with their $a$ and $d$, A1.)**

(c) $u_n = 8 + 5(n - 1) = 5n + 3$. If $5n + 3 = 2026$ then $n = \frac{2023}{5} = 404.6$, which is not an integer, so 2026 is **not** a term. **(M1 setting $u_n = 2026$, A1 conclusion with reason.)**

Check: the sequence is $8, 13, 18, 23, \ldots$, so $u_4 = 23$, and $u_{10} = 8 + 45 = 53$. Both match.
:::

::: example d2 | Number of terms and the sum
An arithmetic series is $7 + 11 + 15 + \cdots + 403$.

(a) Find the number of terms.
(b) Find the sum of the series.
(c) The same series is continued beyond 403. Find the smallest number of terms for which the sum exceeds 30,000.
--- solution
(a) $a = 7$, $d = 4$, last term $403$: $7 + (n - 1) \times 4 = 403$, so $n - 1 = 99$ and $n = 100$. **(M1 A1.)**

(b) $S_{100} = \frac{100}{2}(7 + 403) = 50 \times 410 = 20500$. **(M1 A1.)**

(c) $S_n = \frac{n}{2}\left(14 + 4(n - 1)\right) = n(2n + 5)$. We need $2n^2 + 5n > 30000$. The positive root of $2n^2 + 5n - 30000 = 0$ is
$$n = \frac{-5 + \sqrt{25 + 240000}}{4} \approx 121.23.$$
So the least integer is $n = 122$. Check: $S_{121} = 121 \times 247 = 29887$ (below 30,000) and $S_{122} = 122 \times 249 = 30378$ (above). **(M1 forming the inequality, M1 solving, A1 122 with a check.)**
:::

::: example d2 | Multiples in a range
(a) Find the sum of all the multiples of 7 between 100 and 500.
(b) Hence find the sum of all the integers from 100 to 500 inclusive that are **not** multiples of 7.
--- solution
(a) The first multiple of 7 above 100 is $105 = 7 \times 15$ and the last below 500 is $497 = 7 \times 71$. The number of terms is $71 - 15 + 1 = 57$. **(B1 first and last terms, B1 57 terms.)**
$$\text{Sum} = \frac{57}{2}(105 + 497) = \frac{57 \times 602}{2} = 57 \times 301 = 17157. \quad \textbf{(M1 A1)}$$

(b) The integers from 100 to 500 inclusive: $500 - 100 + 1 = 401$ terms with mean $300$, so their sum is $401 \times 300 = 120300$. **(M1.)** The sum of those not divisible by 7 is
$$120300 - 17157 = 103143. \quad \textbf{(A1)}$$
Note that "between 100 and 500" makes no difference to part (a), because neither 100 nor 500 is a multiple of 7; but in part (b) "inclusive" matters, and the count is 401, not 400.
:::

::: example d3 | From the sum to the terms, and a threshold
The sum of the first $n$ terms of a series is $S_n = 3n^2 + 5n$.

(a) Find an expression for the $n$th term, and hence show that the series is arithmetic.
(b) Find the least value of $n$ for which $S_n > 1000$.
--- solution
(a) For $n \ge 2$,
$$u_n = S_n - S_{n - 1} = 3n^2 + 5n - \left(3(n - 1)^2 + 5(n - 1)\right) = 3n^2 + 5n - (3n^2 - 6n + 3 + 5n - 5) = 6n + 2.$$
**(M1 using $S_n - S_{n - 1}$, A1 $6n + 2$.)** Also $u_1 = S_1 = 8 = 6 \times 1 + 2$, so the formula holds for all $n \ge 1$. **(B1 checking $n = 1$.)** Since $u_{n + 1} - u_n = 6$, a constant, the series is arithmetic with first term 8 and common difference 6. **(A1 conclusion.)**

(b) $3n^2 + 5n - 1000 > 0$. The positive root of the equation is
$$n = \frac{-5 + \sqrt{25 + 12000}}{6} = \frac{-5 + \sqrt{12025}}{6} \approx 17.44.$$
So the least integer is $n = 18$. Check: $S_{17} = 867 + 85 = 952 < 1000$ and $S_{18} = 972 + 90 = 1062 > 1000$. **(M1 A1.)**
:::

::: example d3 | Comparing two salary plans
Ana starts a job on a salary of 24,000 pounds, which increases by 1,500 pounds at the start of each subsequent year. Ben starts at the same time on 28,000 pounds, which increases by 1,000 pounds each year.

(a) Find the first year in which Ana's salary is greater than Ben's.
(b) Show that, after $n$ years, the difference between Ana's total earnings and Ben's is $250n(n - 17)$ pounds.
(c) Hence find the smallest number of complete years after which Ana's total earnings exceed Ben's.
(d) Give one reason why the model may not be realistic over 30 years.
--- solution
(a) Ana: $24000 + 1500(n - 1)$; Ben: $28000 + 1000(n - 1)$. Ana's is greater when $500(n - 1) > 4000$, so $n - 1 > 8$, $n > 9$. In year 9 both are 36,000 pounds, so the first year Ana earns more is **year 10**. **(M1 A1.)**

(b)
$$A_n - B_n = \frac{n}{2}\left(48000 + 1500(n - 1)\right) - \frac{n}{2}\left(56000 + 1000(n - 1)\right) = \frac{n}{2}\left(-8000 + 500(n - 1)\right)$$
$$= \frac{n}{2}\left(500n - 8500\right) = 250n(n - 17). \quad \textbf{(M1 both sums, M1 subtracting, A1 printed answer)}$$

(c) $250n(n - 17) > 0$ for $n > 17$ (with $n$ positive). At $n = 17$ the totals are exactly equal. So the smallest number of complete years is **18**. **(M1 A1.)** Check: after 18 years the difference is $250 \times 18 \times 1 = 4500$ pounds in Ana's favour.

(d) For example: pay rises are more likely to be a percentage of salary (for example in line with inflation) than a fixed amount, or either person may change job or be promoted. **(B1 for a reason in context.)**
:::

::: stretch | Sums of consecutive integers
(a) Find all the ways of writing 1000 as a sum of two or more **consecutive** positive integers.
(b) Prove that a power of 2 (such as 64) can never be written as a sum of two or more consecutive positive integers.
(c) Show that a positive integer $N$ can be written in exactly $k - 1$ such ways, where $k$ is the number of odd divisors of $N$ (including 1).
--- solution
(a) Suppose $1000$ is the sum of $n \ge 2$ consecutive integers starting at $m \ge 1$. This is an arithmetic series with $a = m$, $d = 1$:
$$\frac{n}{2}(2m + n - 1) = 1000 \iff n(2m + n - 1) = 2000.$$
The two factors $n$ and $2m + n - 1$ have **opposite parity** (their difference is $2m - 1$, which is odd), and $2m + n - 1 > n$ because $m \ge 1$. Since $2000 = 2^4 \times 5^3$, one factor is odd and the other contains all of $2^4 = 16$. The odd divisors of 2000 are $1, 5, 25, 125$. Pairing each odd divisor $o$ with $\frac{2000}{o}$ and letting $n$ be the smaller:

- $o = 5$: factors 5 and 400, so $n = 5$, $2m + 4 = 400$, $m = 198$: $198 + 199 + 200 + 201 + 202$.
- $o = 25$: factors 25 and 80, so $n = 25$, $2m + 24 = 80$, $m = 28$: $28 + 29 + \cdots + 52$.
- $o = 125$: factors 16 and 125, so $n = 16$, $2m + 15 = 125$, $m = 55$: $55 + 56 + \cdots + 70$.
- $o = 1$: factors 1 and 2000, so $n = 1$, which is a single term and not allowed.

So there are exactly **three** ways. Each can be checked: for example, $28 + \cdots + 52$ has 25 terms with mean 40, total 1000.

(b) If $N = 2^j$ then $n(2m + n - 1) = 2^{j + 1}$. One factor must be odd, and the only odd divisor of a power of 2 is 1. The smaller factor is $n$, so $n = 1$, which is not allowed. Hence no such representation exists.

(c) In general $n(2m + n - 1) = 2N$, with the factors of opposite parity and $n$ the smaller. Every odd divisor $o$ of $N$ (equally of $2N$) gives exactly one factorisation of $2N$ into an odd factor and an even factor, namely $o$ and $\frac{2N}{o}$; take $n$ to be the smaller, and then $m = \frac{1}{2}\left(\text{larger} - n + 1\right)$ is a positive integer. Conversely each representation gives such a factorisation. The divisor $o = 1$ gives $n = 1$ (the trivial "sum" $N$ itself), so the number of genuine representations is $k - 1$. For $1000 = 2^3 \times 5^3$, $k = 4$, giving 3, as found.
:::

# Common mistakes
- **Using $a + nd$ for the $n$th term.** The $n$th term is $a + (n - 1)d$: there are $n - 1$ steps from the first term.
- **Off-by-one counting.** From 15 to 71 inclusive there are $71 - 15 + 1 = 57$ numbers, not 56. In $\sum_{r=10}^{50}$ there are 41 terms.
- **Confusing $u_n$ and $S_n$ in context.** "In year 10" means a term; "in the first 10 years" means a sum.
- **Rounding a threshold to the nearest integer.** For "least $n$ with $S_n > k$" take the integer above the root and check both sides.
- **Keeping a negative or non-integer $n$.** When solving for $n$ reject roots that are not positive integers, and say why.
- **Forgetting to check $u_1$ when using $u_n = S_n - S_{n - 1}$.** The formula is only derived for $n \ge 2$; a constant term in $S_n$ makes the first term different.
- **Writing a "proof" of the sum formula that only shows the first and last columns.** Show at least two terms at each end of both lines, and state that there are $n$ pairs.
- **Treating "between" as inclusive without checking.** Decide whether the endpoints are included, and whether they are terms at all.
- **Using an arithmetic model for percentage change.** A rise of 3% a year is geometric, not arithmetic.

# Exam technique
- Write down $a$, $d$ (and $l$ or $n$ if known) at the start of every question. It organises your thinking and earns method marks even if an arithmetic slip follows.
- Choose the sum formula deliberately: $\frac{n}{2}(a + l)$ when the last term is known, $\frac{n}{2}(2a + (n - 1)d)$ otherwise.
- For "show that" questions, end with the exact printed form, and make every algebraic step visible.
- For inequalities in $n$, solve the equation first, state the critical value to 2 or more decimal places, then choose the integer and verify with $n - 1$ and $n$.
- Use the calculator's table mode (enter $S_n$ as a function of $x$) to check thresholds and maxima quickly, but write the algebra; the table is evidence, not a method on its own.
- In modelling questions, give units and round in context (money to the nearest penny or pound as asked, whole people, whole seats).
- When the question says "hence", use the previous part. In worked example 5 part (c), "hence" means use $250n(n - 17)$, not start again.

# Board notes
- **AQA 7357.** D4: understand and work with arithmetic sequences and series, including the formulae for the $n$th term and the sum to $n$ terms. D6: use sequences and series in modelling. A level only (not in AS 7356). AQA often sets a short sum question on Paper 1 and a modelling question elsewhere; the proof of the sum formula can be asked.
- **Edexcel 9MA0.** Topic 4.4: arithmetic sequences and series including the formulae for the $n$th term and the sum to $n$ terms; the guidance states that the proof of the sum formula should be known. Topic 4.6: modelling. A level only. Edexcel frequently combines an arithmetic series with a geometric one in a single question, and likes "show that" first parts with a "hence" threshold.
- **OCR H240.** 1.04h: understand and be able to work with arithmetic sequences and series, including the formulae for the $n$th term and the sum to $n$ terms; the term arithmetic progression (AP) may also be used. Modelling with sequences and series is also in section 1.04. A level only.
- **All boards.** The formulae $u_n = a + (n - 1)d$ and $S_n = \frac{n}{2}(2a + (n - 1)d) = \frac{n}{2}(a + l)$ are given in the formula booklets, but you are expected to recall and use them fluently and to prove the sum formula. Notation varies: $l$ for the last term, AP for arithmetic progression, $u_n$, $a_n$ or $T_n$ for terms.

# Connections
- **Sequences, recurrence and sigma notation** (previous lesson): an arithmetic sequence is the recurrence $u_{n + 1} = u_n + d$, and $\sum_{r=1}^{n}r = \frac12 n(n + 1)$ is the simplest arithmetic series.
- **Geometric sequences and series** (next lesson): constant **ratio** instead of constant difference; a different proof idea (multiply and subtract) and the new possibility of a sum to infinity.
- **Quadratics**: $S_n$ is a quadratic in $n$ through the origin, so thresholds and maxima are quadratic inequalities and vertices.
- **Integration**: the trapezium rule and the area under a straight line are the continuous version of $\frac{n}{2}(a + l)$.
- **Proof**: the reverse-and-add argument is a model direct proof, and "sum of $k$ consecutive integers" questions lead into number theory, divisibility and parity arguments.
- **Computer science**: nested loops, triangle numbers and the $\frac12 n(n - 1)$ comparisons of simple sorting algorithms; off-by-one (fencepost) errors in loop bounds are exactly the $n - 1$ versus $n$ trap.

# Summary
- Arithmetic: constant common difference $d$; $u_n = a + (n - 1)d$, a linear function of $n$.
- Three consecutive terms $x, y, z$: $2y = x + z$. Two terms $u_k, u_m$: $u_m - u_k = (m - k)d$.
- Number of terms from $a$ to $l$: $\frac{l - a}{d} + 1$.
- $S_n = \frac{n}{2}(a + l) = \frac{n}{2}\left(2a + (n - 1)d\right)$, proved by writing the sum forwards and backwards and adding.
- $S_n$ is a quadratic in $n$ with no constant term and $n^2$ coefficient $\frac{d}{2}$; $u_n = S_n - S_{n - 1}$ for $n \ge 2$ and $u_1 = S_1$.
- A sigma sum of a linear expression is arithmetic: count terms, find first and last, use $\frac{n}{2}(\text{first} + \text{last})$.
- Least $n$ for a threshold: solve the quadratic, take the next integer, check $n - 1$ and $n$. Greatest sum when $d < 0$: stop at the last positive term.
- In modelling, distinguish the amount in period $n$ ($u_n$) from the total ($S_n$), and criticise with a reason in context.

# Sources
- AQA, A-level Mathematics 7357 specification, subject content D: Sequences and series, statements D4 and D6 (aqa.org.uk, opened in this run).
- OCR, A Level Mathematics A H240 specification, section 1.04, statement 1.04h with its note on the term AP.
- Pearson Edexcel, A level Mathematics 9MA0 specification, Topic 4 Sequences and series, 4.4 and 4.6, with guidance on proof of the sum formula.
- TLMaths A-level Maths (catalogue entry `tlmaths`), Year 2 Pure, sequences and series: arithmetic sequences, arithmetic series and the proof of $S_n$.
- Maths Genie (`mathsgenie`), A level Edexcel videos and exam questions on arithmetic series, for volume practice by question type.
- Physics and Maths Tutor (`pmt-alevel`), A level Pure topic questions on arithmetic sequences by board, for past-paper style practice.
- Underground Mathematics (`underground`), resources on sequences and series, for richer problems in the spirit of the stretch.
- STEP Support Programme (`step-support`), for problems on sums of consecutive integers and representations of numbers.

# Retrieval
Q: What is the formula for the $n$th term of an arithmetic sequence, and why is there an $n - 1$?
A: $u_n = a + (n - 1)d$; the $n$th term is $n - 1$ steps of size $d$ after the first.

Q: Three consecutive terms $x, y, z$ of an arithmetic sequence satisfy which equation?
A: $2y = x + z$: the middle term is the mean of its neighbours.

Q: State both forms of the sum of the first $n$ terms of an arithmetic series.
A: $S_n = \frac{n}{2}(a + l) = \frac{n}{2}\left(2a + (n - 1)d\right)$.

Q: Outline the proof of the arithmetic series formula.
A: Write $S_n$ forwards and backwards, add column by column: each of the $n$ columns sums to $a + l$, so $2S_n = n(a + l)$.

Q: How do you find $u_n$ from a formula for $S_n$?
A: $u_n = S_n - S_{n - 1}$ for $n \ge 2$, and check $u_1 = S_1$ separately.

Q: How can you tell from $S_n$ alone that a series is arithmetic?
A: $S_n = An^2 + Bn$, a quadratic in $n$ with no constant term; then $d = 2A$.

Q: How many terms are there from $a$ to $l$ with common difference $d$?
A: $\frac{l - a}{d} + 1$.

Q: For a decreasing arithmetic series, where is the sum greatest?
A: At the last positive term (two equal maxima if a term is exactly zero).

Q: What is the sum of the first $n$ odd numbers?
A: $n^2$.

Q: For "least $n$ with $S_n > k$", what final step secures the mark?
A: Take the next integer above the critical value and show $S_{n - 1} \le k < S_n$.

# Questions
::: q mcq d1 id=ar-01 sec=1 kind=detail
On which part of the A level Mathematics course are arithmetic sequences and series, on all three boards?
- [ ] AS content only, and not examined in the full A level
- [x] Second-year A level content, not in the AS specifications
- [ ] Further Mathematics only
- [ ] AS content on Edexcel, A level only on AQA and OCR
--- explanation
AQA D4, Edexcel 4.4 and OCR 1.04h are all A level (second-year) statements; the AS specifications include only the binomial expansion from this unit. Further Mathematics extends series work but does not own this topic.
:::

::: q numeric d1 id=ar-02 sec=2 answer=-50 tol=0
An arithmetic sequence has first term 7 and common difference $-3$. Find the 20th term.
--- explanation
$u_{20} = 7 + 19 \times (-3) = 7 - 57 = -50$. Using $20 \times (-3)$ instead of $19 \times (-3)$ gives $-53$, the classic off-by-one error.
:::

::: q numeric d1 id=ar-03 sec=2 answer=50 tol=0
An arithmetic sequence starts $5, 9, 13, \ldots$ and its last term is 201. How many terms does it have?
--- explanation
$5 + 4(n - 1) = 201$ gives $n - 1 = 49$, so $n = 50$. The count $\frac{201 - 5}{4} = 49$ is the number of gaps; add 1 for the number of terms.
:::

::: q mcq d2 id=ar-04 sec=2
The expressions $2k$, $5k - 3$ and $6k + 2$ are consecutive terms of an arithmetic sequence. What is the common difference?
- [ ] 4
- [x] 9
- [ ] 8
- [ ] 17
--- explanation
$2(5k - 3) = 2k + (6k + 2)$ gives $10k - 6 = 8k + 2$, so $k = 4$. The terms are $8, 17, 26$, with common difference 9. The value 4 is $k$, not $d$; 8 is the first term and 17 the middle term.
:::

::: q mcq d1 id=ar-05 sec=2 kind=detail
The numbers 12, $x$ and 30 are consecutive terms of an arithmetic sequence. What is $x$, and what is it called?
- [x] 21, the arithmetic mean of 12 and 30
- [ ] 18, the common difference
- [ ] $\sqrt{360}$, the arithmetic mean
- [ ] 21, the common difference
--- explanation
$2x = 12 + 30$, so $x = 21$, the arithmetic mean. The common difference is 9. $\sqrt{360} = \sqrt{12 \times 30}$ is the geometric mean, which belongs to geometric sequences.
:::

::: q numeric d2 id=ar-06 sec=2 answer=117 tol=0
The 5th term of an arithmetic sequence is 17 and the 12th term is 45. Find the 30th term.
--- explanation
Seven steps from $u_5$ to $u_{12}$ add 28, so $d = 4$ and $a = 17 - 16 = 1$. Then $u_{30} = 1 + 29 \times 4 = 117$.
:::

::: q written d2 id=ar-07 sec=3 marks=4
Prove that the sum of the first $n$ terms of an arithmetic series with first term $a$ and common difference $d$ is
$$S_n = \frac{n}{2}\left(2a + (n - 1)d\right).$$
--- markscheme
- B1: writes $S_n = a + (a + d) + \cdots + (a + (n - 2)d) + (a + (n - 1)d)$, with at least two terms at each end
- B1: writes the same sum in reverse order, $S_n = (a + (n - 1)d) + (a + (n - 2)d) + \cdots + (a + d) + a$
- M1: adds the two, term by term, showing each pair sums to $2a + (n - 1)d$
- A1: $2S_n = n\left(2a + (n - 1)d\right)$ with the $n$ pairs stated, hence the result
--- model
$S_n = a + (a + d) + \cdots + (a + (n - 2)d) + (a + (n - 1)d)$.
Reversing, $S_n = (a + (n - 1)d) + (a + (n - 2)d) + \cdots + (a + d) + a$.
Adding term by term, each of the $n$ pairs sums to $2a + (n - 1)d$, for example $a + (a + (n - 1)d)$ and $(a + d) + (a + (n - 2)d)$. So $2S_n = n\left(2a + (n - 1)d\right)$ and $S_n = \frac{n}{2}\left(2a + (n - 1)d\right)$.
--- explanation
The key point is that one line increases by $d$ while the other decreases by $d$, so every column has the same total. Without two terms at each end, that pattern is not shown and the B marks are at risk.
:::

::: q mcq d1 id=ar-08 sec=3 kind=detail
Which form of the arithmetic series formula needs the last term $l$ but not the common difference?
- [x] $S_n = \frac{n}{2}(a + l)$
- [ ] $S_n = \frac{n}{2}\left(2a + (n - 1)d\right)$
- [ ] $S_n = n(a + l)$
- [ ] $S_n = \frac{a + l}{2n}$
--- explanation
$\frac{n}{2}(a + l)$ is $n$ times the mean of the first and last terms. $n(a + l)$ is twice the sum (the rectangle in the picture proof), and $\frac{a + l}{2n}$ divides where it should multiply.
:::

::: q numeric d1 id=ar-09 sec=3 answer=20100 tol=0
Find $1 + 2 + 3 + \cdots + 200$.
--- explanation
$\frac{200}{2}(1 + 200) = 100 \times 201 = 20100$.
:::

::: q numeric d2 id=ar-10 sec=3 answer=1600 tol=0
Find the sum of the first 40 odd numbers, $1 + 3 + 5 + \cdots$.
--- explanation
The 40th odd number is 79, so the sum is $\frac{40}{2}(1 + 79) = 1600 = 40^2$, as the result "sum of the first $n$ odd numbers is $n^2$" predicts.
:::

::: q numeric d2 id=ar-11 sec=4 answer=20 tol=0
The series $3 + 7 + 11 + \cdots$ has a sum of 820. How many terms are there?
--- explanation
$S_n = \frac{n}{2}(6 + 4(n - 1)) = n(2n + 1) = 820$, so $2n^2 + n - 820 = 0$, $(n - 20)(2n + 41) = 0$ and $n = 20$, rejecting the negative root.
:::

::: q written d2 id=ar-12 sec=4 marks=5
The sum of the first $n$ terms of a series is $S_n = n(4n - 1)$.

(a) Find $u_1$ and $u_2$.
(b) Find an expression for $u_n$ and show that the series is arithmetic, stating its common difference.
--- markscheme
- B1: $u_1 = S_1 = 3$
- B1: $u_2 = S_2 - S_1 = 14 - 3 = 11$
- M1: uses $u_n = S_n - S_{n - 1}$ with $S_{n - 1} = (n - 1)(4n - 5)$
- A1: $u_n = 8n - 5$
- A1: $u_{n + 1} - u_n = 8$, constant, so arithmetic with $d = 8$ (and $u_1 = 3$ consistent with $8n - 5$)
--- model
(a) $u_1 = S_1 = 3$; $S_2 = 2 \times 7 = 14$, so $u_2 = 14 - 3 = 11$.
(b) $u_n = 4n^2 - n - \left(4(n - 1)^2 - (n - 1)\right) = 4(2n - 1) - 1 = 8n - 5$ for $n \ge 2$, and $8 \times 1 - 5 = 3 = u_1$, so it holds for all $n$. Then $u_{n + 1} - u_n = 8$, a constant, so the series is arithmetic with common difference 8.
--- explanation
$S_n = 4n^2 - n$ has no constant term, so arithmetic was expected, with $d = 2 \times 4 = 8$.
:::

::: q numeric d2 id=ar-13 sec=4 answer=15150 tol=0
Find the sum of all the multiples of 3 from 3 to 300 inclusive.
--- explanation
$3 = 3 \times 1$ to $300 = 3 \times 100$: 100 terms, sum $\frac{100}{2}(3 + 300) = 15150$.
:::

::: q mcq d3 id=ar-14 sec=4
The 5th term of an arithmetic series is 14 and the sum of the first 10 terms is 155. What is the first term?
- [ ] 3
- [x] 2
- [ ] 14
- [ ] 5
--- explanation
$a + 4d = 14$ and $5(2a + 9d) = 155$ give $2a + 9d = 31$ and $2a + 8d = 28$, so $d = 3$ and $a = 2$. The value 3 is the common difference; 5 is the second term.
:::

::: q numeric d1 id=ar-15 sec=5 answer=1890 tol=0 kind=detail
Evaluate $\displaystyle\sum_{r=1}^{30}(4r + 1)$.
--- explanation
30 terms, first $5$, last $121$: $\frac{30}{2}(5 + 121) = 15 \times 126 = 1890$.
:::

::: q numeric d2 id=ar-16 sec=5 answer=2337 tol=0
Evaluate $\displaystyle\sum_{r=10}^{50}(2r - 3)$.
--- explanation
$50 - 10 + 1 = 41$ terms, first $17$, last $97$: $\frac{41}{2}(17 + 97) = 41 \times 57 = 2337$. Using 40 terms gives $2280$, which is wrong.
:::

::: q mcq d1 id=ar-17 sec=5 kind=detail
How many terms are in $\displaystyle\sum_{r=5}^{40}(3r + 2)$?
- [ ] 35
- [x] 36
- [ ] 40
- [ ] 45
--- explanation
The number of terms from $r = p$ to $r = q$ is $q - p + 1 = 40 - 5 + 1 = 36$. Thirty-five is the off-by-one error; 40 ignores the starting value.
:::

::: q numeric d2 id=ar-18 sec=6 answer=19 tol=0
Find the least number of terms of the series $2 + 5 + 8 + \cdots$ for which the sum exceeds 500.
--- explanation
$S_n = \frac{n}{2}(4 + 3(n - 1)) = \frac{n(3n + 1)}{2} > 500$, so $3n^2 + n > 1000$, with positive root $\frac{-1 + \sqrt{12001}}{6} \approx 18.09$. So $n = 19$. Check: $S_{18} = 495$, $S_{19} = 551$.
:::

::: q numeric d3 id=ar-19 sec=6 answer=480 tol=0
Find the greatest possible value of the sum of the first $n$ terms of $60 + 56 + 52 + \cdots$.
--- explanation
$u_n = 64 - 4n$, which is zero at $n = 16$. So $S_{15} = S_{16} = \frac{15}{2}(60 + 4) = 480$ is the greatest value, reached at two values of $n$.
:::

::: q mcq d2 id=ar-20 sec=6 kind=detail
An arithmetic series has a positive first term and negative common difference, and none of its terms is zero. For which $n$ is $S_n$ greatest?
- [ ] The $n$ at which $S_n = 0$
- [x] The $n$ of the last positive term
- [ ] The $n$ of the first negative term
- [ ] Always $n = 1$
--- explanation
The sum increases while the terms added are positive and decreases once they are negative, so stop at the last positive term. Including the first negative term makes the sum smaller; $S_n = 0$ is where the sum has fallen right back; $n = 1$ is only the answer if the second term is already negative.
:::

::: q written d3 id=ar-21 sec=7 marks=7
A runner trains every day. On day 1 she runs 2 km, and on each later day she runs 0.25 km more than the day before.

(a) Find the day on which she first runs 10 km.
(b) Find the total distance she runs over the first 33 days.
(c) Find the day on which her total distance first exceeds 100 km.
(d) Give one criticism of the model.
--- markscheme
- M1: $2 + 0.25(n - 1) = 10$
- A1: day 33
- M1 A1: $S_{33} = \frac{33}{2}(2 + 10) = 198$ km
- M1: $\frac{n}{2}\left(4 + 0.25(n - 1)\right) > 100$, leading to $n^2 + 15n - 800 > 0$
- A1: day 22, with evidence such as $S_{21} = 94.5$ and $S_{22} = 101.75$
- B1: a criticism in context, for example the daily distance cannot keep increasing for ever, or she will need rest days
--- model
(a) $0.25(n - 1) = 8$, so $n = 33$: day 33.
(b) $S_{33} = \frac{33}{2}(2 + 10) = 198$ km.
(c) $\frac{n}{2}(3.75 + 0.25n) > 100$ gives $n^2 + 15n - 800 > 0$, positive root $\frac{-15 + \sqrt{3425}}{2} \approx 21.76$. So day 22: $S_{21} = 94.5$ km, $S_{22} = 101.75$ km.
(d) The model has her running ever further without limit; in reality she would reach a maximum distance or take rest days.
--- explanation
Part (b) uses $\frac{n}{2}(a + l)$ because part (a) gave the last term. In part (c), the root 21.76 is followed by the next integer, 22, never by rounding to the nearest.
:::

::: q numeric d2 id=ar-22 sec=7 answer=43 tol=0
A loan is repaid with 150 pounds in the first month, and each month the payment is 10 pounds more than the month before. After how many months has at least 15,000 pounds been repaid in total?
--- explanation
$\frac{n}{2}(300 + 10(n - 1)) \ge 15000$ gives $n^2 + 29n - 3000 \ge 0$, root about 42.16, so 43 months. Check: $S_{42} = 14910$ and $S_{43} = 15480$.
:::

::: q mcq d2 id=ar-23 sec=8 kind=detail
A question asks: "Find the least value of $n$ such that $S_n > 2000$." You find the critical value $n = 31.04$. What should your final answer and working show?
- [ ] $n = 31$, because 31.04 rounds to 31
- [x] $n = 32$, with $S_{31} \le 2000$ and $S_{32} > 2000$ shown
- [ ] $n = 31.04$, the exact solution
- [ ] $n = 32$, with no check needed because the root was found exactly
--- explanation
The least integer above 31.04 is 32, and $S_{31}$ is still at most 2000. Checking both sides is often what earns the final mark, so "no check needed" risks losing it. A non-integer cannot be a number of terms.
:::

::: q mcq d3 id=ar-24 sec=2
In an arithmetic sequence, the 7th term is 12 and the 12th term is 7. What is the 19th term?
- [ ] 19
- [ ] 1
- [x] 0
- [ ] $-1$
--- explanation
Five steps change the value by $-5$, so $d = -1$. Then $u_{19} = u_{12} + 7d = 7 - 7 = 0$. In general, if $u_p = q$ and $u_q = p$ then $u_{p + q} = 0$.
:::

::: q mcq d2 id=ar-25 sec=4
The sum of the first $n$ terms of a series is $S_n = 2n^2 + 3n + 1$. Which statement is correct?
- [ ] It is arithmetic with common difference 4
- [ ] It is arithmetic with first term 5
- [x] It is not arithmetic: the terms are $6, 9, 13, 17, \ldots$
- [ ] It is arithmetic because $S_n$ is a quadratic in $n$
--- explanation
$u_1 = S_1 = 6$, $u_2 = 15 - 6 = 9$, $u_3 = 28 - 15 = 13$, $u_4 = 45 - 28 = 17$. The differences are $3, 4, 4$, not all equal. The constant term 1 in $S_n$ spoils the pattern: an arithmetic series has $S_n = An^2 + Bn$ with no constant term. The formula $u_n = 4n + 1$ from differences only holds for $n \ge 2$.
:::

::: q numeric d3 id=ar-26 sec=8 answer=26 tol=0
Given that $\displaystyle\sum_{r=1}^{n}(3r + 2) = 1105$, find $n$.
--- explanation
The sum is $\frac{n}{2}(5 + 3n + 2) = \frac{n(3n + 7)}{2}$, so $3n^2 + 7n - 2210 = 0$, which factorises as $(n - 26)(3n + 85) = 0$. So $n = 26$.
:::
