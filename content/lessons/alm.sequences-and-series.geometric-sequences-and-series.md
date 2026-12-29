---
id: alm.sequences-and-series.geometric-sequences-and-series
title: Geometric sequences and series
version: 1
updated: 2026-12-29
minutes: 140
---
# Objectives
- Recognise a geometric sequence by its constant common ratio, and use $u_n = ar^{n - 1}$ to find any term, the first term, the common ratio or the number of terms.
- Find $a$ and $r$ from two given terms (including the case of two possible ratios), and use the condition $y^2 = xz$ for three consecutive terms.
- Describe how the sign and size of $r$ control the behaviour of the sequence: growth, decay, oscillation and divergence.
- Use logarithms to find when a term or a sum first passes a given value, reversing the inequality correctly when dividing by the logarithm of a number less than 1.
- Prove the formula $S_n = \frac{a(1 - r^n)}{1 - r}$ for the sum of a finite geometric series, and use it in both forms.
- Explain when a geometric series converges, use modulus notation $|r| < 1$, prove and use $S_\infty = \frac{a}{1 - r}$, and find the values of $x$ for which a series in $x$ converges.
- Model compound growth and decay, regular savings, depreciation and bouncing balls with geometric sequences and series, and comment on the model.

# Prerequisites
- Arithmetic sequences and series (previous lesson): $u_n$ versus $S_n$, the reverse-and-add proof, thresholds in $n$.
- Sigma notation: counting terms in $\sum_{r=p}^{q}$.
- Indices and laws of logarithms: $\log(a^n) = n\log a$, solving $a^x = b$, and the sign of $\ln x$ for $0 < x < 1$.
- Modulus notation $|x|$ and solving inequalities such as $|2x - 1| < 1$.

# Why geometric sequences matter
An arithmetic sequence adds the same amount at every step. A **geometric sequence** multiplies by the same amount at every step. That small change of operation changes everything. Doubling $1, 2, 4, 8, \ldots$ overtakes any arithmetic sequence you care to name, however large its common difference; halving $1, \frac12, \frac14, \ldots$ shrinks towards zero so fast that the infinite sum $1 + \frac12 + \frac14 + \cdots$ is finite. Arithmetic sequences are straight lines sampled at whole numbers; geometric sequences are **exponential** curves sampled at whole numbers, and exponentials are how growth and decay work in the real world.

Where geometric sequences appear:

- **Money.** Compound interest multiplies a balance by $1 + \frac{p}{100}$ each period. A savings plan with regular deposits, a mortgage, a pension, the depreciation of a car: all are geometric sequences and series. Comparing a fixed pay rise (arithmetic) with a percentage pay rise (geometric) is a classic exam question.
- **Science.** Radioactive decay, drug concentration after repeated doses, the height of a bouncing ball, a population growing by a fixed percentage each year.
- **Computer science.** A binary number with $n$ bits can hold $2^n$ values, and $1 + 2 + 4 + \cdots + 2^{n - 1} = 2^n - 1$ is the largest. Binary search halves the search space each step, so it needs about $\log_2 n$ steps. A dynamic array that doubles its capacity when full copies $1 + 2 + 4 + \cdots + n < 2n$ elements in total, which is why appending is fast on average. The expected number of coin tosses to get the first head is the sum of a geometric-like series (the stretch problem).
- **Mathematics itself.** The sum to infinity is your first serious meeting with the idea of a limit of a series, the foundation of the binomial expansion for rational $n$, of Maclaurin series in Further Mathematics, and of analysis at university. It also settles a famous puzzle: $0.999\ldots = 1$.

**Where it is examined.** Geometric sequences and series are **A level (second year) content** on all three boards, not AS. AQA 7357 statement D5 reads: "understand and work with geometric sequences and series including the formulae for the $n$th term and the sum of a finite geometric series; the sum to infinity of a convergent geometric series, including the use of $|r| < 1$; modulus notation", with modelling in D6. Edexcel 9MA0 has it as Topic 4.5 (with the guidance that the proof of the sum formula should be known), and modelling in 4.6. OCR H240 splits it into 1.04i (geometric sequences and series, with the note that learners should know the difference between convergent and divergent geometric sequences and series) and 1.04j (the sum to infinity of a convergent geometric series, including the use of $|r| < 1$). Questions are typically 5 to 10 marks, often in a modelling context, and logarithms are needed for most "find $n$" parts.

Pause and predict: one plan pays you 1 penny on day 1, 2 pence on day 2, 4 pence on day 3, doubling daily. Another pays 1,000 pounds every day. Which pays more in total over 30 days? (The doubling plan: its total is $2^{30} - 1$ pence, about 10.7 million pounds, against 30,000 pounds. You will be able to prove the total by the end of the section on finite sums.)

# Geometric sequences and the nth term
**Definition.** A sequence is **geometric** if the ratio of consecutive terms is constant:
$$\frac{u_{n + 1}}{u_n} = r \quad \text{for all } n \ge 1.$$
The constant $r$ is the **common ratio**, and the first term is $a$. As a recurrence relation, a geometric sequence is $u_{n + 1} = ru_n$ with $u_1 = a$. We require $a \ne 0$ and $r \ne 0$, since otherwise every term after the first is zero and the ratio is meaningless. The ratio can be any other real number: positive or negative, bigger or smaller than 1, a fraction or a surd.

**The $n$th term.** Starting at $a$, the terms are $a, ar, ar^2, ar^3, \ldots$. To reach the $n$th term you multiply by $r$ exactly $n - 1$ times:
$$u_n = ar^{n - 1}.$$
The power is $n - 1$ for the same fence-post reason as the $n - 1$ in $a + (n - 1)d$. A proof by telescoping: multiply the equations $\frac{u_2}{u_1} = r, \frac{u_3}{u_2} = r, \ldots, \frac{u_n}{u_{n - 1}} = r$. On the left everything cancels except $\frac{u_n}{u_1}$; on the right there are $n - 1$ factors of $r$. So $u_n = u_1r^{n - 1}$.

**Arithmetic versus geometric in one line.** Arithmetic: add $d$, so $u_n$ is linear in $n$. Geometric: multiply by $r$, so $u_n$ is exponential in $n$. Taking logarithms turns one into the other: if $u_n = ar^{n - 1}$ with $a, r > 0$ then $\ln u_n = \ln a + (n - 1)\ln r$, which is an arithmetic sequence with common difference $\ln r$. That is why a geometric sequence plotted on a logarithmic scale is a straight line.

**Finding $a$ and $r$ from two terms.** Divide rather than subtract. If $u_3 = 12$ and $u_6 = -96$:
$$\frac{ar^5}{ar^2} = \frac{-96}{12}, \qquad r^3 = -8, \qquad r = -2,$$
and then $a = \frac{12}{r^2} = 3$. In general $\frac{u_m}{u_k} = r^{m - k}$. This is worked example 1.

**Two possible ratios.** When the gap $m - k$ is **even**, the equation $r^{m - k} = c$ with $c > 0$ has two real solutions. If $u_2 = 6$ and $u_4 = 54$ then $r^2 = 9$, so $r = 3$ or $r = -3$, giving $a = 2$ or $a = -2$. Both sequences, $2, 6, 18, 54, \ldots$ and $-2, 6, -18, 54, \ldots$, fit the facts. A full answer gives both unless the question rules one out ("given that all the terms are positive"). When the gap is odd, as above with $r^3 = -8$, there is exactly one real root.

**Three consecutive terms.** Three non-zero numbers $x, y, z$ are consecutive terms of a geometric sequence exactly when $\frac{y}{x} = \frac{z}{y}$, that is,
$$y^2 = xz.$$
For positive $x$ and $z$, the positive value $y = \sqrt{xz}$ is the **geometric mean**. The geometric mean of 4 and 25 is $\sqrt{100} = 10$; the sequence $4, 10, 25$ has ratio $2.5$. (So does $4, -10, 25$ with ratio $-2.5$: both are geometric.) Compare the arithmetic mean $\frac{4 + 25}{2} = 14.5$. For positive numbers the geometric mean is never larger than the arithmetic mean, the AM-GM inequality, which is a favourite of TMUA and STEP.

**Example with an unknown.** If $k$, $k + 3$ and $3k + 3$ are consecutive terms of a geometric sequence, then $(k + 3)^2 = k(3k + 3)$, so $k^2 + 6k + 9 = 3k^2 + 3k$, giving $2k^2 - 3k - 9 = 0$ and $(2k + 3)(k - 3) = 0$. If $k = 3$ the terms are $3, 6, 12$ with ratio 2; if $k = -\frac32$ they are $-\frac32, \frac32, -\frac32$ with ratio $-1$. Again two answers, and the question will usually choose between them.

**Is a number a term?** Solve $ar^{n - 1} = N$ and check that $n$ is a positive integer. Is $1536$ a term of $3, 6, 12, \ldots$? $3 \times 2^{n - 1} = 1536$ gives $2^{n - 1} = 512 = 2^9$, so $n = 10$: yes, the 10th term. When the numbers are not neat powers, logarithms decide, as in the next section.

Pause and predict: the 2nd term of a geometric sequence is 10 and the 5th term is 80. What are $a$ and $r$? ($r^3 = 8$, so $r = 2$ and $a = 5$. Only one answer, because the gap 3 is odd.)

# How the common ratio controls behaviour
The single number $r$ decides what the sequence does in the long run. Think of $|r|$ as the **size** of each multiplication and the sign of $r$ as whether it **flips** the sign.

- **$r > 1$**: the terms grow without bound (if $a > 0$, they increase to infinity). Example: $5, 7.5, 11.25, \ldots$ with $r = 1.5$.
- **$r = 1$**: every term is $a$. A constant sequence.
- **$0 < r < 1$**: the terms decay towards 0, never changing sign. Example: $800, 720, 648, \ldots$ with $r = 0.9$.
- **$-1 < r < 0$**: the terms alternate in sign and shrink towards 0. This is **oscillating and converging**. Example: $10, -8, 6.4, -5.12, \ldots$ with $r = -0.8$.
- **$r = -1$**: the terms alternate $a, -a, a, -a, \ldots$, a periodic sequence of period 2.
- **$r < -1$**: the terms alternate in sign and grow in size: **oscillating and diverging**. Example: $3, -6, 12, -24, \ldots$ with $r = -2$.

So a geometric sequence **converges** (to 0) exactly when $|r| < 1$, is constant when $r = 1$, is periodic when $r = -1$, and diverges when $|r| > 1$. OCR's specification explicitly expects you to know the difference between convergent and divergent geometric **sequences** and geometric **series**; the series version comes later in this lesson, and the two are easily confused.

**Why does $r^n \to 0$ when $|r| < 1$?** Here is the argument in the language of logarithms. Take any small target $\varepsilon > 0$. We want $|r|^n < \varepsilon$. Taking natural logarithms, $n\ln|r| < \ln\varepsilon$. Since $|r| < 1$, $\ln|r|$ is **negative**, so dividing by it reverses the inequality: $n > \frac{\ln\varepsilon}{\ln|r|}$. So however small $\varepsilon$ is, every term from some point on is within $\varepsilon$ of 0. That is exactly what "tends to 0" means. With $r = 0.9$ and $\varepsilon = 0.001$, every term with $n > \frac{\ln 0.001}{\ln 0.9} \approx 65.6$ works.

::: viz plot x=0:16 y=-40:60 | The terms $u_n = ar^{n - 1}$ drawn as steps. Start with $a = 10$ and $r = 1.2$ and watch the steps grow faster and faster: exponential growth. Now set r = 0.8 and watch the steps decay towards 0. Then make r negative (try -0.8, then -1.2) and see the terms flip sign each step, closing in on 0 when $|r| < 1$ and swinging ever wider when $|r| > 1$. Finally try r = -1, the period-2 case.
y = a*r^(floor(x) - 1)
param a = 10 [-20, 20]
param r = 1.2 [-1.5, 1.5]
:::

Pause and predict: is the sequence $u_n = 6\left(-\frac{1}{3}\right)^{n}$ convergent? Is it increasing, decreasing or neither? (It converges to 0, because $|r| = \frac13 < 1$. It is neither increasing nor decreasing, because the terms alternate in sign: $-2, \frac23, -\frac29, \ldots$)

# Using logarithms to find n
Many questions ask **when** a geometric sequence or series first passes a value. The unknown is in the power, so logarithms are the tool.

**Growth: when does a term first exceed a value?** For $5, 7.5, 11.25, \ldots$, find the first term greater than 1,000,000.
$$5(1.5)^{n - 1} > 10^6 \iff (1.5)^{n - 1} > 200000 \iff (n - 1)\ln 1.5 > \ln 200000.$$
Since $\ln 1.5 > 0$, dividing keeps the inequality: $n - 1 > 30.10\ldots$, so $n - 1 \ge 31$ and $n = 32$. The 32nd term is the first above a million. Check: $5(1.5)^{30} \approx 9.6 \times 10^5$ and $5(1.5)^{31} \approx 1.4 \times 10^6$.

**Decay: when does a term first fall below a value?** For $800, 720, 648, \ldots$ ($r = 0.9$), when is a term first less than 1?
$$800(0.9)^{n - 1} < 1 \iff (0.9)^{n - 1} < \frac{1}{800} \iff (n - 1)\ln 0.9 < \ln\frac{1}{800}.$$
Now $\ln 0.9 < 0$, so dividing by it **reverses** the inequality:
$$n - 1 > \frac{\ln(1/800)}{\ln 0.9} = \frac{\ln 800}{\ln(1/0.9)} \approx 63.45.$$
So $n - 1 \ge 64$ and $n = 65$. This sign reversal is the most common source of lost marks in the whole topic. There are two safe ways to avoid it:

1. **Say it out loud in your working**: "dividing by $\ln 0.9$, which is negative, reverses the inequality."
2. **Rewrite with a ratio bigger than 1**: $(0.9)^{n - 1} < \frac{1}{800}$ is the same as $\left(\frac{1}{0.9}\right)^{n - 1} > 800$, and now every logarithm is positive.

**Any base works.** $\log_{10}$ or $\ln$ give the same answer, since $\frac{\log_{10}A}{\log_{10}B} = \frac{\ln A}{\ln B}$. Some students use $n - 1 > \log_{0.9}\left(\frac{1}{800}\right)$ directly; that is fine on a calculator with a $\log_\square$ key, but the reversal still happens, hidden inside: $\log_{0.9}$ is a **decreasing** function.

**Then choose the integer and check.** As with arithmetic thresholds, take the next integer above a strict critical value and check the values on both sides. Mark schemes award the final mark for the correct integer, and checking guards against an inequality that went the wrong way.

Pause and predict: you need $(0.75)^n < 0.01$. Your working says $n < \frac{\ln 0.01}{\ln 0.75} = 16.0\ldots$ What has gone wrong? (The inequality should have been reversed when dividing by $\ln 0.75 < 0$. The correct statement is $n > 16.0\ldots$, so $n \ge 17$. A sense check: small powers of $0.75$ are close to 1, so the inequality is true only for **large** $n$.)

# The sum of a finite geometric series
**The formula.** The sum of the first $n$ terms is
$$S_n = a + ar + ar^2 + \cdots + ar^{n - 1} = \frac{a(1 - r^n)}{1 - r} = \frac{a(r^n - 1)}{r - 1}, \qquad r \ne 1.$$
The two forms are the same (multiply top and bottom by $-1$). Use the first when $|r| < 1$ and the second when $r > 1$, so that the numbers stay positive and you make fewer sign errors. When $r = 1$ every term is $a$ and $S_n = na$; the formula cannot be used because it would divide by zero.

**The proof: multiply by $r$ and subtract.** The reverse-and-add trick of arithmetic series does not work here, because the terms are not symmetric. Instead, shift:
$$\begin{aligned} S_n &= a + ar + ar^2 + \cdots + ar^{n - 1}\\ rS_n &= \phantom{a + {}} ar + ar^2 + \cdots + ar^{n - 1} + ar^n \end{aligned}$$
Multiplying by $r$ moves every term one place along. Subtracting, everything cancels except the first term of the top line and the last term of the bottom line:
$$S_n - rS_n = a - ar^n, \qquad S_n(1 - r) = a(1 - r^n), \qquad S_n = \frac{a(1 - r^n)}{1 - r} \quad (r \ne 1).$$

::: viz steps | The multiply-and-subtract proof of the geometric series formula. Before each step, predict which terms will survive the subtraction.
**Write the sum.** $S_n = a + ar + ar^2 + \cdots + ar^{n - 2} + ar^{n - 1}$, with at least two terms at each end visible.
--- step
**Multiply every term by $r$.** $rS_n = ar + ar^2 + ar^3 + \cdots + ar^{n - 1} + ar^n$. Each power goes up by one, so the list of terms has shifted one place to the right.
--- step
**Line them up and subtract.** The terms $ar, ar^2, \ldots, ar^{n - 1}$ appear in both lines and cancel. What is left is $S_n - rS_n = a - ar^n$.
--- step
**Factorise both sides.** $S_n(1 - r) = a(1 - r^n)$.
--- step
**Divide, stating the condition.** Since $r \ne 1$, $1 - r \ne 0$, so $S_n = \dfrac{a(1 - r^n)}{1 - r}$. A full-mark proof writes both lines, shows the subtraction, and states $r \ne 1$ before dividing.
:::

**A second view: the factorisation.** The proof is the identity
$$1 - r^n = (1 - r)(1 + r + r^2 + \cdots + r^{n - 1}),$$
which you can check by expanding the right-hand side: the product telescopes in exactly the same way. For $n = 2$ it is the difference of two squares $1 - r^2 = (1 - r)(1 + r)$; for $n = 3$ it is $1 - r^3 = (1 - r)(1 + r + r^2)$. So the geometric series formula is a generalisation of the factor theorem result that $x - 1$ is a factor of $x^n - 1$.

**A third view: numbers.** $S = 1 + 2 + 4 + 8 + 16$. Then $2S = 2 + 4 + 8 + 16 + 32$, and $2S - S = 32 - 1$, so $S = 31$. In binary, $11111_2 = 100000_2 - 1$. This is the computer scientist's view: the sum of the first $n$ powers of 2 is one less than the next power, $2^n - 1$.

**Examples.**
- $2 + 6 + 18 + \cdots$ to 8 terms: $a = 2$, $r = 3$, so $S_8 = \frac{2(3^8 - 1)}{3 - 1} = 3^8 - 1 = 6560$.
- The penny-doubling plan: $1 + 2 + \cdots + 2^{29} = 2^{30} - 1 = 1073741823$ pence, about 10.7 million pounds.
- The chessboard legend (one grain of rice on the first square, doubling on each of 64 squares): $2^{64} - 1 \approx 1.8 \times 10^{19}$ grains.
- In sigma notation: $\sum_{r=1}^{10}3 \times 2^r$ has first term $6$, ratio $2$ and 10 terms, so it is $\frac{6(2^{10} - 1)}{1} = 6138$. Be careful: the first term is the value at the **lower limit**, here $3 \times 2^1 = 6$, not 3.

**Finding the number of terms in a finite series.** For $3 + 6 + 12 + \cdots + 3072$: $3 \times 2^{n - 1} = 3072$ gives $2^{n - 1} = 1024 = 2^{10}$, so $n = 11$, and the sum is $3(2^{11} - 1) = 6141$.

**Threshold on a sum.** Find the least $n$ for which $5 + 7.5 + 11.25 + \cdots$ exceeds 1,000,000. Here $S_n = \frac{5(1.5^n - 1)}{0.5} = 10(1.5^n - 1)$, so we need $1.5^n > 100001$, $n > \frac{\ln 100001}{\ln 1.5} \approx 28.39$, and $n = 29$. This is worked example 2.

Pause and predict: what is $1 + 3 + 9 + \cdots + 3^{9}$? (Ten terms with ratio 3: $\frac{3^{10} - 1}{2} = \frac{59048}{2} = 29524$.)

# Convergence and the sum to infinity
**The surprising fact.** Add $1 + \frac12 + \frac14 + \frac18 + \cdots$ for ever. The partial sums are $1, 1.5, 1.75, 1.875, \ldots$, and each one closes half the remaining gap to 2. The sum never passes 2 and gets as close to 2 as we like. We say the series **converges** and that its **sum to infinity** is 2.

**The proof in general.** For $|r| < 1$, the finite sum is
$$S_n = \frac{a(1 - r^n)}{1 - r} = \frac{a}{1 - r} - \frac{a}{1 - r}r^n.$$
As $n \to \infty$, $r^n \to 0$ (shown in the section on behaviour), so the second part disappears and
$$S_\infty = \lim_{n \to \infty}S_n = \frac{a}{1 - r}, \qquad \text{valid only for } |r| < 1.$$
This decomposition is worth remembering: the **gap** between the sum to infinity and the $n$th partial sum is exactly
$$S_\infty - S_n = \frac{a}{1 - r}r^n = S_\infty r^n.$$
It shrinks geometrically, which is why questions like "find the least $n$ for which $S_n$ is within 0.001 of $S_\infty$" are solved with logarithms. For $8 + 4 + 2 + \cdots$, $S_\infty = 16$ and the gap is $16\left(\frac12\right)^n$, which is less than $0.001$ once $2^n > 16000$, that is $n \ge 14$.

**When there is no sum to infinity.** A geometric series converges exactly when $|r| < 1$, that is $-1 < r < 1$ (and $a \ne 0$).

- $r > 1$: the terms grow, so the partial sums grow without bound.
- $r = 1$: $S_n = na$, which grows without bound.
- $r = -1$: the partial sums are $a, 0, a, 0, \ldots$, which oscillate and never settle. There is no sum to infinity, even though the partial sums stay bounded.
- $r < -1$: the partial sums swing ever more wildly.

Notice the difference between sequence and series that OCR asks about. When $r = -1$ the **sequence** $a, -a, a, \ldots$ is periodic and bounded, and the **series** does not converge. When $|r| < 1$ the **sequence** converges to **0** while the **series** converges to $\frac{a}{1 - r}$, which is usually not 0. "Converges" means different things for the two, and the limit is a different number.

**Modulus notation.** The specifications explicitly expect $|r| < 1$, meaning $-1 < r < 1$. When $r$ is an expression in $x$, the condition becomes an inequality to solve, which is the next section.

::: viz plot x=0:20 y=-10:30 | The partial sums $S_n$ of a geometric series with first term 6, drawn as steps, and the flat line at height $\frac{6}{1 - r}$. Start at $r = 0.5$: the steps climb to 12 and the gap halves every step. Slide r up to 0.9 and watch the convergence slow down, with the limit rising to 60 (off the top of the screen). Make r negative (try -0.5) and see the partial sums jump above and below the limit 4 while closing in. Then try r = 1.1: the line at $\frac{6}{1 - r}$ is now at -60, off the bottom of the screen, but the steps run away upwards, because the formula $\frac{a}{1 - r}$ means nothing when $|r| \ge 1$.
y = 6*(1 - r^floor(x))/(1 - r)
y = 6/(1 - r)
param r = 0.5 [-1.2, 1.2]
:::

**The hardest idea, a second way: geometry.** Take a square of area 1. Shade half of it. Then shade half of what is left, then half of what is still left, and so on. The shaded areas are $\frac12, \frac14, \frac18, \ldots$, and after $n$ steps the unshaded part has area $\left(\frac12\right)^n$. The unshaded area can be made smaller than any positive number you choose, so nothing is left over in the limit and the total shaded area is exactly 1: $\frac12 + \frac14 + \frac18 + \cdots = 1$. This is the formula $\frac{a}{1 - r}$ with $a = \frac12$, $r = \frac12$. Zeno's paradox of Achilles and the tortoise is the same picture: infinitely many stages can take a finite total time when the stage times shrink geometrically.

**Recurring decimals.** Every recurring decimal is a geometric series.
$$0.\dot{3}\dot{6} = 0.363636\ldots = \frac{36}{100} + \frac{36}{100^2} + \cdots = \frac{36/100}{1 - 1/100} = \frac{36}{99} = \frac{4}{11}.$$
Similarly $0.999\ldots = \frac{9/10}{1 - 1/10} = 1$. The two decimals $0.999\ldots$ and $1$ are the same real number; there is no gap between them, which is exactly what the sum to infinity says.

**Finding $r$ from facts about $S_\infty$.** "The sum to infinity is four times the first term." Then $\frac{a}{1 - r} = 4a$, so $1 - r = \frac14$ and $r = \frac34$. Questions combine $S_\infty$ with a term or a partial sum and lead to a quadratic in $r$, often with two roots: worked example 3.

Pause and predict: does $12 - 8 + \frac{16}{3} - \cdots$ have a sum to infinity? If so, what is it? (Yes: $r = -\frac23$ and $|r| < 1$. $S_\infty = \frac{12}{1 + \frac23} = \frac{36}{5} = 7.2$.)

# Series in x and conditions for convergence
When the common ratio depends on a variable, the series converges only for some values of that variable. The method is always:

1. **Identify $a$ and $r$** by dividing the second term by the first (and checking with the third).
2. **Write the convergence condition** $|r| < 1$ and solve it for $x$.
3. **Write the sum** $S_\infty = \frac{a}{1 - r}$ and simplify.
4. **Use the sum**, and check that any value of $x$ you find satisfies the condition from step 2.

**Example 1.** $1 + 2x + 4x^2 + 8x^3 + \cdots$ has $a = 1$ and $r = 2x$. It converges when $|2x| < 1$, that is $-\frac12 < x < \frac12$, and then
$$1 + 2x + 4x^2 + \cdots = \frac{1}{1 - 2x}.$$
Read backwards, this says that $\frac{1}{1 - 2x}$ can be **expanded** as a series valid for $|x| < \frac12$. That is exactly what the binomial expansion of $(1 - 2x)^{-1}$ gives, with exactly this validity condition. The geometric series is the simplest binomial expansion with a negative index.

**Example 2.** The series $3 + 3(2x - 1) + 3(2x - 1)^2 + \cdots$ has $a = 3$ and $r = 2x - 1$. It converges when $|2x - 1| < 1$, that is $-1 < 2x - 1 < 1$, so $0 < x < 1$. Its sum is
$$S_\infty = \frac{3}{1 - (2x - 1)} = \frac{3}{2 - 2x}.$$
If the sum is 6, then $2 - 2x = \frac12$, so $x = \frac34$, which lies in $0 < x < 1$, so it is valid. If instead someone asked for the sum to be 1, you would get $2 - 2x = 3$ and $x = -\frac12$, which is **outside** the interval of convergence: there is no such $x$. That final check is where the marks are.

::: viz numberline from=-1 to=2 int=no | Condition A is the convergence condition $|2x - 1| < 1$ for the series $3 + 3(2x - 1) + 3(2x - 1)^2 + \cdots$. Drag x across the line and find the interval where A is true: it should be exactly $0 < x < 1$, with both ends excluded. Check that the endpoints fail, because at x = 0 the ratio is -1 and at x = 1 it is 1.
A: abs(2*x - 1) < 1
:::

**What the sum can be.** For Example 2, as $x$ runs over $0 < x < 1$, the denominator $2 - 2x$ runs over $(0, 2)$, so $S_\infty = \frac{3}{2 - 2x}$ takes every value greater than $\frac32$. A sum of $\frac32$ or less is impossible. Questions sometimes ask you to show this kind of range, and the method is to reason about the denominator over the interval of convergence.

**Trigonometric ratios.** If $r = \sin\theta$ or $\cos\theta$, then $|r| < 1$ except where $\sin\theta = \pm1$ or $\cos\theta = \pm1$. So $1 + \sin\theta + \sin^2\theta + \cdots = \frac{1}{1 - \sin\theta}$ for every $\theta$ except odd multiples of $\frac{\pi}{2}$. A neat exam idea is to combine this with a trig equation.

Pause and predict: for which $x$ does $\sum_{k=0}^{\infty}\left(\frac{x}{3}\right)^k$ converge, and what is its sum? (For $|x| < 3$; the sum is $\frac{1}{1 - x/3} = \frac{3}{3 - x}$.)

# Modelling with geometric sequences
**When a geometric model is appropriate.** Use a geometric model when a quantity changes by the same **percentage** (the same **factor**) each period. An increase of $p\%$ means multiplying by $1 + \frac{p}{100}$; a decrease of $p\%$ means multiplying by $1 - \frac{p}{100}$. "Increases by 3% a year" gives $r = 1.03$. "Loses 15% of its value each year" gives $r = 0.85$. "Rebounds to 60% of the height it fell from" gives $r = 0.6$.

**Compound interest.** 2,000 pounds invested at 3% per year compound interest is worth $2000 \times 1.03^{n}$ pounds after $n$ years: after 10 years, $2000 \times 1.03^{10} = 2687.83$ pounds. Notice the index is $n$, not $n - 1$, if "after $n$ years" counts from an initial value at year 0. Whether to use $n$ or $n - 1$ depends on what $u_1$ represents, so define it first: here $u_0 = 2000$ and $u_n = 2000 \times 1.03^n$.

**Depreciation.** A car bought for 18,000 pounds loses 15% of its value each year. Its value after $n$ years is $18000 \times 0.85^n$: after 5 years about 7,986.70 pounds. It first falls below 5,000 pounds when $0.85^n < \frac{5}{18}$, which happens from $n = 8$.

**Regular savings: a geometric series.** Suppose 1,000 pounds is paid into an account at the start of each year, with 4% interest added at the end of each year. At the end of year 10, the first deposit has had 10 years of interest, the second 9 years, and so on down to the last, which has had 1 year:
$$1000(1.04^{10} + 1.04^9 + \cdots + 1.04) = 1000 \times \frac{1.04(1.04^{10} - 1)}{0.04} \approx 12486.35 \text{ pounds}.$$
The first term of this series is $1000 \times 1.04$, not 1000, and there are 10 terms. Writing out the first two or three years by hand before using the formula is the best defence against getting either of those wrong. Loans and mortgages work the same way, with repayments subtracted; worked example 5 is a savings question of this type.

**The bouncing ball.** A ball is dropped from 10 m and each time rebounds to 60% of the height it fell. The distances are: down 10, up 6, down 6, up 3.6, down 3.6, and so on. Apart from the first drop, every height is travelled **twice**. So the total distance is
$$10 + 2(6 + 3.6 + 2.16 + \cdots) = 10 + 2 \times \frac{6}{1 - 0.6} = 10 + 30 = 40 \text{ m}.$$
The common error is to double the first drop too, giving 50 m. Draw a quick zigzag sketch before writing any sum.

**Criticising the model.** Context-based points examiners accept:

- Interest rates and inflation change over time, so $r$ is unlikely to stay constant for decades.
- A geometric growth model grows without limit; real populations are limited by food and space, so growth slows.
- The bouncing ball model predicts infinitely many bounces in a finite time and distance; in reality the ball stops after a finite number of bounces, and air resistance and the ball's size matter.
- Money is rounded to the nearest penny, and interest may be added monthly rather than annually, which changes the effective rate.

As with arithmetic models, a model may be good over the short term in which it was fitted and poor when extrapolated a long way.

Pause and predict: a salary of 30,000 pounds rises by 4% a year. Is the salary in year 5 found with $30000 \times 1.04^5$ or $30000 \times 1.04^4$? (If year 1 is 30,000 pounds, year 5 is after 4 rises: $30000 \times 1.04^4 \approx 35095.76$ pounds. The power counts the rises, not the years.)

# How geometric series are examined
Here are the question types, each with its method.

**"Find $a$ and $r$."** Divide one term by another to get $r^{m - k}$, take the root (both signs if the power is even), then substitute back for $a$. If a sum is involved, form equations and divide to eliminate $a$.

**"Prove that the sum of the first $n$ terms is $\frac{a(1 - r^n)}{1 - r}$."** Write $S_n$ and $rS_n$ with at least two terms at each end, subtract, factorise and divide, stating $r \ne 1$. Usually 3 or 4 marks.

**"Find the least $n$ such that ..."** Form the inequality in $r^n$, isolate the power, take logarithms, divide by $\ln r$ with an explicit remark if it is negative, then choose the integer and check both neighbours.

**"Explain why the series has a sum to infinity" / "state the condition".** Give the value of $r$ and say $|r| < 1$. A bare "because it gets smaller" will not score.

**"Find the sum to infinity" and "find $r$ given $S_\infty$".** Use $\frac{a}{1 - r}$; when solving for $r$, reject any root with $|r| \ge 1$ and say why.

**"Find the range of values of $x$ for which the series converges."** Identify $r$ in terms of $x$, solve $|r| < 1$ as a double inequality, and give the interval with strict inequalities. Then for any later "find $x$" part, check the answer lies in the interval.

**Modelling.** Translate percentages into ratios, decide whether a question asks for a term or a sum, write two or three terms by hand to fix the first term and the power, then use the formula. Interpret with units and rounding in context, and criticise with a reason specific to the context.

**Arithmetic versus geometric in the same question.** Edexcel and AQA like to put a fixed increase plan beside a percentage plan. Write both formulas side by side and label them clearly; comparing totals often needs a numerical search or calculator table, since the resulting equation mixes $n^2$ and $r^n$ and has no algebraic solution.

Pause and predict: a question says "Given that the series converges, find $r$" and your quadratic gives $r = \frac12$ or $r = \frac32$. Which do you keep? ($r = \frac12$, and state that $r = \frac32$ is rejected because a convergent geometric series needs $|r| < 1$.)

# Worked examples
::: example d1 | Two terms with an odd gap
The 3rd term of a geometric sequence is 12 and the 6th term is $-96$.

(a) Find the common ratio and the first term.
(b) Find the sum of the first 10 terms.
(c) Explain why the series has no sum to infinity.
--- solution
(a) $ar^2 = 12$ and $ar^5 = -96$. Dividing, $r^3 = -8$, so $r = -2$. **(M1 dividing, A1.)** Then $a = \frac{12}{(-2)^2} = 3$. **(A1.)**

(b)
$$S_{10} = \frac{3\left(1 - (-2)^{10}\right)}{1 - (-2)} = \frac{3(1 - 1024)}{3} = -1023. \quad \textbf{(M1 A1)}$$

(c) $|r| = 2$, which is not less than 1, so the series does not converge. **(B1.)**

Check: the sequence is $3, -6, 12, -24, 48, -96, \ldots$, so $u_3 = 12$ and $u_6 = -96$ as required.
:::

::: example d2 | A threshold with logarithms
A geometric series has first term 5 and common ratio 1.5.

(a) Show that $S_n = 10(1.5^n - 1)$.
(b) Find the least value of $n$ for which $S_n > 1\,000\,000$.
--- solution
(a) $S_n = \frac{5(1.5^n - 1)}{1.5 - 1} = \frac{5(1.5^n - 1)}{0.5} = 10(1.5^n - 1)$. **(M1 A1.)**

(b) $10(1.5^n - 1) > 10^6 \iff 1.5^n > 100001$. **(M1 isolating the power.)** Taking natural logarithms, $n\ln 1.5 > \ln 100001$, and since $\ln 1.5 > 0$,
$$n > \frac{\ln 100001}{\ln 1.5} \approx 28.39. \quad \textbf{(M1)}$$
So the least integer is $n = 29$. **(A1.)** Check: $S_{28} \approx 852\,217$ and $S_{29} \approx 1\,278\,330$.
:::

::: example d2 | Sum to infinity with two possible ratios
A geometric series has second term 15 and sum to infinity 80.

(a) Find the two possible values of the common ratio, and the corresponding first terms.
(b) For the series with the larger ratio, find the least $n$ for which $S_\infty - S_n < 0.5$.
--- solution
(a) $ar = 15$ and $\frac{a}{1 - r} = 80$, so $a = 80(1 - r)$. **(B1 both equations.)** Substituting, $80r(1 - r) = 15$, so $80r^2 - 80r + 15 = 0$, that is $16r^2 - 16r + 3 = 0$. **(M1 forming the quadratic.)** Factorising, $(4r - 1)(4r - 3) = 0$, so $r = \frac14$ or $r = \frac34$. **(A1.)** The first terms are $a = \frac{15}{r}$: $a = 60$ or $a = 20$. **(A1.)** Both ratios satisfy $|r| < 1$, so both are valid.

(b) With $r = \frac34$, $a = 20$: $S_\infty - S_n = S_\infty r^n = 80\left(\frac34\right)^n$. **(M1.)** We need $80\left(\frac34\right)^n < 0.5$, so $\left(\frac34\right)^n < \frac{1}{160}$, equivalently $\left(\frac43\right)^n > 160$. Then
$$n > \frac{\ln 160}{\ln\frac43} \approx 17.64, \quad \textbf{(M1)}$$
so $n = 18$. **(A1.)** Check: $80(0.75)^{17} \approx 0.601$ and $80(0.75)^{18} \approx 0.451$.
:::

::: example d3 | A series in x
The series $3 + 3(2x - 1) + 3(2x - 1)^2 + \cdots$ is geometric.

(a) Find the set of values of $x$ for which the series converges.
(b) Find an expression for the sum to infinity, in terms of $x$.
(c) Given that the sum to infinity is 6, find $x$.
(d) Show that the sum to infinity is always greater than $\frac32$.
--- solution
(a) The common ratio is $r = 2x - 1$. **(B1.)** Convergence requires $|2x - 1| < 1$, that is $-1 < 2x - 1 < 1$, so $0 < x < 1$. **(M1 A1.)**

(b) $S_\infty = \frac{3}{1 - (2x - 1)} = \frac{3}{2 - 2x}$. **(M1 A1.)**

(c) $\frac{3}{2 - 2x} = 6 \Rightarrow 2 - 2x = \frac12 \Rightarrow x = \frac34$, which satisfies $0 < x < 1$. **(M1 A1, with the check.)**

(d) For $0 < x < 1$, $0 < 2 - 2x < 2$, so $\frac{3}{2 - 2x} > \frac32$, since dividing 3 by a positive number less than 2 gives more than $\frac32$. **(M1 A1.)**
:::

::: example d3 | A regular savings plan
At the start of each year Priya pays 500 pounds into a savings account. At the end of each year, interest of 3% of the amount in the account is added.

(a) Show that the amount in the account at the end of year $n$, after interest, is $\frac{51500}{3}(1.03^n - 1)$ pounds.
(b) Find the amount at the end of year 10, to the nearest penny.
(c) Find the number of complete years after which the amount first exceeds 10,000 pounds.
--- solution
(a) At the end of year 1: $500 \times 1.03$. At the end of year 2: $(500 \times 1.03 + 500) \times 1.03 = 500(1.03^2 + 1.03)$. **(M1 building up the pattern.)** So at the end of year $n$:
$$500(1.03 + 1.03^2 + \cdots + 1.03^n) = 500 \times \frac{1.03(1.03^n - 1)}{1.03 - 1} = \frac{515}{0.03}(1.03^n - 1) = \frac{51500}{3}(1.03^n - 1). \quad \textbf{(M1 A1)}$$
(The series has first term $1.03$, ratio $1.03$ and $n$ terms.)

(b) $\frac{51500}{3}(1.03^{10} - 1) \approx 5903.90$ pounds. **(A1.)**

(c) $\frac{51500}{3}(1.03^n - 1) > 10000 \iff 1.03^n > 1 + \frac{30000}{51500} \approx 1.5825$. **(M1.)** So $n > \frac{\ln 1.5825}{\ln 1.03} \approx 15.53$, giving $n = 16$ years. **(M1 A1.)** Check: about 9,578.44 pounds after 15 years and 10,380.79 pounds after 16.
:::

::: stretch | Arithmetico-geometric series and the first head
(a) Let $T_n = 1 + 2x + 3x^2 + \cdots + nx^{n - 1}$, where $x \ne 1$. By considering $T_n - xT_n$, show that
$$T_n = \frac{1 - (n + 1)x^n + nx^{n + 1}}{(1 - x)^2}.$$
(b) Deduce that, for $|x| < 1$, $\displaystyle\sum_{k=1}^{\infty}kx^{k - 1} = \frac{1}{(1 - x)^2}$. You may assume that $nx^n \to 0$ as $n \to \infty$ when $|x| < 1$.
(c) A fair coin is tossed until the first head appears. The probability that this takes exactly $k$ tosses is $\left(\frac12\right)^k$. Find the expected number of tosses, $\sum_{k=1}^{\infty}k\left(\frac12\right)^k$.
--- solution
(a) Write the sum and $x$ times the sum, shifted:
$$\begin{aligned} T_n &= 1 + 2x + 3x^2 + \cdots + nx^{n - 1}\\ xT_n &= \phantom{1 + {}} x + 2x^2 + \cdots + (n - 1)x^{n - 1} + nx^n \end{aligned}$$
Subtracting, the coefficients of each power $x^k$ for $1 \le k \le n - 1$ differ by exactly 1:
$$(1 - x)T_n = 1 + x + x^2 + \cdots + x^{n - 1} - nx^n = \frac{1 - x^n}{1 - x} - nx^n.$$
The multiply-and-subtract trick has turned the new series into an ordinary geometric series. So
$$T_n = \frac{1 - x^n - nx^n(1 - x)}{(1 - x)^2} = \frac{1 - (n + 1)x^n + nx^{n + 1}}{(1 - x)^2}.$$

(b) For $|x| < 1$, $x^n \to 0$ and $nx^n \to 0$, so $nx^{n + 1} = x \cdot nx^n \to 0$ and $(n + 1)x^n = nx^n + x^n \to 0$. Hence $T_n \to \frac{1}{(1 - x)^2}$.

(c) $\sum_{k=1}^{\infty}k\left(\frac12\right)^k = \frac12\sum_{k=1}^{\infty}k\left(\frac12\right)^{k - 1} = \frac12 \times \frac{1}{(1 - \frac12)^2} = \frac12 \times 4 = 2$. On average it takes 2 tosses to see the first head. More generally, if each trial succeeds with probability $p$, the same calculation with $x = 1 - p$ gives an expected waiting time of $\frac{1}{p}$, the mean of the geometric distribution that appears in Further Statistics and in the analysis of randomised algorithms.
:::

# Common mistakes
- **Using $ar^n$ for the $n$th term.** It is $ar^{n - 1}$: $n - 1$ multiplications from the first term. In models that start at $u_0$, the power is $n$; decide which before writing anything.
- **Missing the negative ratio.** $r^2 = 9$ gives $r = \pm3$; only discard $-3$ if the question gives a reason.
- **Not reversing the inequality when dividing by $\ln r$ with $0 < r < 1$.** State the reversal, or rewrite with $\frac1r > 1$.
- **Quoting $S_\infty$ when $|r| \ge 1$.** The formula $\frac{a}{1 - r}$ gives a number for $r = 2$ (namely $-a$), but the series has no sum to infinity.
- **Confusing convergence of the sequence with convergence of the series.** For $|r| < 1$ the terms tend to 0 but the series tends to $\frac{a}{1 - r}$.
- **Wrong first term in sigma notation or savings problems.** $\sum_{r=1}^{10}3 \times 2^r$ starts at 6; a deposit that earns interest in its first year contributes $500 \times 1.03$, not 500.
- **Doubling the first drop in a bouncing ball problem.** Only the rebounds are travelled twice.
- **Forgetting to check an answer for $x$ lies in the interval of convergence.**
- **Using $r = 3$ for "increases by 3%".** The ratio is $1.03$.

# Exam technique
- Begin every question by writing $a = \ldots$, $r = \ldots$ and, for modelling, what $n$ counts and what $u_1$ (or $u_0$) is.
- For $r > 1$ use $S_n = \frac{a(r^n - 1)}{r - 1}$; for $r < 1$ use $\frac{a(1 - r^n)}{1 - r}$. Fewer negative signs means fewer slips.
- When an equation contains $r^n$, isolate the power **before** taking logarithms. $\ln(10(1.5^n - 1))$ does not simplify usefully; $1.5^n > 100001$ does.
- Write critical values to at least 2 decimal places before choosing an integer, then check the integers either side.
- For "explain" or "state the condition" questions about the sum to infinity, write the value of $r$ and the words "since $|r| < 1$".
- In modelling, write the first two or three amounts explicitly; it fixes the first term and the number of terms, and it earns method marks.
- Keep exact forms (fractions, powers) until the final line; rounding $1.03^{10}$ early can move the answer by pounds.

# Board notes
- **AQA 7357.** D5: geometric sequences and series including the formulae for the $n$th term and the sum of a finite geometric series; the sum to infinity of a convergent geometric series, including the use of $|r| < 1$; modulus notation. D6: modelling. A level only (not in AS 7356).
- **Edexcel 9MA0.** Topic 4.5: geometric sequences and series, including the sum to $n$ terms and the sum to infinity of a convergent series with $|r| < 1$; the guidance states that the proof of the sum formula should be known. Topic 4.6: modelling. Edexcel often places geometric series in a financial context alongside an arithmetic plan.
- **OCR H240.** 1.04i: geometric sequences and series, with the $n$th term and finite sum; learners should know the difference between convergent and divergent geometric sequences and series. 1.04j: the sum to infinity of a convergent geometric series, including the use of $|r| < 1$; the term geometric progression (GP) may be used. A level only.
- **All boards.** The formulae $u_n = ar^{n - 1}$, $S_n = \frac{a(1 - r^n)}{1 - r}$ and $S_\infty = \frac{a}{1 - r}$ for $|r| < 1$ are in the formula booklets, but the proof of $S_n$ and the condition $|r| < 1$ must be known and stated. Logarithms are needed for most threshold questions on every board. The arithmetico-geometric series in the stretch is beyond A level Mathematics but is standard in STEP and first-year university courses.

# Connections
- **Arithmetic sequences and series** (previous lesson): constant difference versus constant ratio; reverse-and-add versus multiply-and-subtract.
- **Exponentials and logarithms**: $u_n = ar^{n - 1}$ is a sampled exponential, thresholds need logarithms, and $\ln u_n$ is arithmetic.
- **Binomial expansion for rational $n$**: $(1 - x)^{-1} = 1 + x + x^2 + \cdots$ for $|x| < 1$ is a geometric series, and validity conditions like $|2x| < 1$ are convergence conditions.
- **Modulus and inequalities**: solving $|r(x)| < 1$ is a modulus inequality.
- **Further Mathematics and university analysis**: convergence tests compare other series with geometric ones (the ratio test is built on exactly this), and Maclaurin series generalise the idea of an infinite polynomial.
- **Statistics**: the geometric distribution and its mean $\frac1p$ (the stretch).
- **Computer science**: $2^n - 1$ as the largest $n$-bit number, binary search and halving, the amortised cost of a doubling array, and expected running times of randomised algorithms.

# Summary
- Geometric: constant ratio $r$; $u_n = ar^{n - 1}$; $\frac{u_m}{u_k} = r^{m - k}$, with two real ratios when the gap is even and the quotient positive.
- Three consecutive terms $x, y, z$: $y^2 = xz$; the positive geometric mean is $\sqrt{xz}$.
- Behaviour: the sequence converges to 0 if $|r| < 1$, is constant if $r = 1$, periodic if $r = -1$, and diverges if $|r| > 1$; negative $r$ means alternating signs.
- Thresholds: isolate $r^n$, take logarithms, reverse the inequality when dividing by $\ln r < 0$, choose the integer and check.
- $S_n = \frac{a(1 - r^n)}{1 - r} = \frac{a(r^n - 1)}{r - 1}$ for $r \ne 1$, proved by subtracting $rS_n$ from $S_n$; $S_n = na$ if $r = 1$.
- $S_\infty = \frac{a}{1 - r}$ only for $|r| < 1$; the gap $S_\infty - S_n = S_\infty r^n$.
- Series in $x$: find $r(x)$, solve $|r(x)| < 1$, write $\frac{a}{1 - r}$, and check any $x$ found lies in the interval.
- Models: $p\%$ growth means $r = 1 + \frac{p}{100}$; regular deposits form a geometric series; bouncing balls double every rebound but not the first drop.

# Sources
- AQA, A-level Mathematics 7357 specification, subject content D: Sequences and series, statements D5 and D6 (aqa.org.uk, opened in this run).
- OCR, A Level Mathematics A H240 specification, section 1.04, statements 1.04i and 1.04j with their notes on convergent and divergent sequences and series, and on the term GP.
- Pearson Edexcel, A level Mathematics 9MA0 specification, Topic 4 Sequences and series, 4.5 and 4.6, with guidance on proof of the sum formula.
- TLMaths A-level Maths (catalogue entry `tlmaths`), Year 2 Pure, sequences and series: geometric sequences, proof of $S_n$, sum to infinity and modelling.
- Maths Genie (`mathsgenie`), A level videos and exam questions on geometric series and sums to infinity, for practice by question type.
- Physics and Maths Tutor (`pmt-alevel`), A level Pure topic questions on geometric sequences and series by board, including financial models.
- Underground Mathematics (`underground`), resources on sequences and series and on convergence, for richer problems.
- STEP Support Programme (`step-support`), for arithmetico-geometric series and the method of multiplying and subtracting, as in the stretch.

# Retrieval
Q: What is the $n$th term of a geometric sequence?
A: $u_n = ar^{n - 1}$.

Q: Three consecutive terms $x, y, z$ of a geometric sequence satisfy which equation?
A: $y^2 = xz$.

Q: State the sum of the first $n$ terms of a geometric series, with its condition.
A: $S_n = \frac{a(1 - r^n)}{1 - r} = \frac{a(r^n - 1)}{r - 1}$, for $r \ne 1$.

Q: Outline the proof of the geometric series formula.
A: Write $S_n$ and $rS_n$, subtract so that all terms cancel except $a$ and $ar^n$, then factorise: $S_n(1 - r) = a(1 - r^n)$, and divide since $r \ne 1$.

Q: When does a geometric series have a sum to infinity, and what is it?
A: When $|r| < 1$; $S_\infty = \frac{a}{1 - r}$.

Q: What is $S_\infty - S_n$ for a convergent geometric series?
A: $S_\infty r^n = \frac{ar^n}{1 - r}$.

Q: When solving $(0.8)^n < 0.05$ by logarithms, what must you remember?
A: $\ln 0.8 < 0$, so dividing by it reverses the inequality: $n > \frac{\ln 0.05}{\ln 0.8}$.

Q: What happens to the sequence and the series when $r = -1$?
A: The sequence is periodic ($a, -a, a, \ldots$); the series has partial sums $a, 0, a, 0, \ldots$ and does not converge.

Q: What common ratio models a decrease of 15% per period?
A: $r = 0.85$.

Q: A ball dropped from height $h$ rebounds to fraction $r$ of each fall. What is the total distance travelled?
A: $h + \frac{2hr}{1 - r}$, since every rebound height is travelled up and down.

# Questions
::: q mcq d1 id=gq-01 sec=1 kind=detail
Which situation is modelled by a geometric sequence rather than an arithmetic one?
- [ ] A salary that rises by 1,200 pounds every year
- [x] A population that grows by 2% every year
- [ ] A row of seats in which each row has 3 more seats than the one in front
- [ ] A savings jar that receives 20 pounds more each week than the week before
--- explanation
A fixed percentage change multiplies by a constant ($r = 1.02$), so it is geometric. The other three add a fixed amount each step, so they are arithmetic.
:::

::: q numeric d1 id=gq-02 sec=2 answer=1215 tol=0
A geometric sequence has first term 5 and common ratio 3. Find the 6th term.
--- explanation
$u_6 = 5 \times 3^5 = 5 \times 243 = 1215$. Using $3^6$ gives 3645, the off-by-one error.
:::

::: q mcq d2 id=gq-03 sec=2 kind=detail
The 2nd term of a geometric sequence is 6 and the 4th term is 54. Which statement is correct?
- [ ] $r = 3$ only
- [x] $r = 3$ or $r = -3$, with first term 2 or $-2$ respectively
- [ ] $r = 9$
- [ ] $r = 24$
--- explanation
$r^2 = \frac{54}{6} = 9$, which has two real roots because the gap (2) is even. Both $2, 6, 18, 54$ and $-2, 6, -18, 54$ fit. $r = 9$ forgets the square root; $r = 24$ is the difference between the terms divided by 2, an arithmetic mistake.
:::

::: q numeric d2 id=gq-04 sec=2 answer=2 tol=0
The numbers $k$, $k + 3$ and $3k + 3$, where $k > 0$, are consecutive terms of a geometric sequence. Find the common ratio.
--- explanation
$(k + 3)^2 = k(3k + 3)$ gives $2k^2 - 3k - 9 = 0$, so $(2k + 3)(k - 3) = 0$. With $k > 0$, $k = 3$: the terms are $3, 6, 12$, ratio 2.
:::

::: q mcq d1 id=gq-05 sec=2 kind=detail
What is the positive geometric mean of 4 and 25?
- [ ] 14.5
- [x] 10
- [ ] 100
- [ ] 21
--- explanation
The geometric mean is $\sqrt{4 \times 25} = 10$, giving $4, 10, 25$ with ratio 2.5. The arithmetic mean is 14.5; 100 is the product before the square root; 21 is the difference.
:::

::: q mcq d2 id=gq-06 sec=3
A geometric sequence has first term 10 and common ratio $-0.8$. Which describes its long-term behaviour?
- [ ] It increases without bound
- [ ] It is periodic with period 2
- [x] It oscillates in sign and converges to 0
- [ ] It oscillates in sign and diverges
--- explanation
$r$ is negative, so signs alternate, and $|r| = 0.8 < 1$, so the terms shrink to 0: $10, -8, 6.4, -5.12, \ldots$ Period 2 needs $r = -1$; divergence needs $|r| > 1$.
:::

::: q numeric d2 id=gq-07 sec=4 answer=13 tol=0
For the sequence $3, 6, 12, 24, \ldots$, find the position of the first term that is greater than 10,000.
--- explanation
$3 \times 2^{n - 1} > 10000$ gives $2^{n - 1} > 3333.3$, so $n - 1 > \frac{\ln 3333.3}{\ln 2} \approx 11.70$, $n - 1 \ge 12$ and $n = 13$. Check: $u_{12} = 6144$ and $u_{13} = 12288$.
:::

::: q numeric d2 id=gq-08 sec=4 answer=65 tol=0
A geometric sequence is $800, 720, 648, \ldots$. Find the position of the first term that is less than 1.
--- explanation
$800(0.9)^{n - 1} < 1$ gives $(n - 1)\ln 0.9 < -\ln 800$. Dividing by $\ln 0.9 < 0$ reverses the inequality: $n - 1 > 63.45$, so $n = 65$.
:::

::: q mcq d2 id=gq-09 sec=4 kind=detail
A student solves $(0.6)^n < 0.002$ by writing $n\ln 0.6 < \ln 0.002$. What is the correct next line?
- [ ] $n < \dfrac{\ln 0.002}{\ln 0.6}$, because division keeps the inequality
- [x] $n > \dfrac{\ln 0.002}{\ln 0.6}$, because $\ln 0.6 < 0$
- [ ] $n > \ln 0.002 - \ln 0.6$
- [ ] $n < \ln\left(\dfrac{0.002}{0.6}\right)$
--- explanation
Dividing an inequality by a negative number reverses it, and $\ln 0.6$ is negative. The critical value is about 12.17, so $n \ge 13$. The other two options misuse the laws of logarithms: $\frac{\ln A}{\ln B}$ is not $\ln A - \ln B$.
:::

::: q written d2 id=gq-10 sec=5 marks=4
Prove that the sum of the first $n$ terms of a geometric series with first term $a$ and common ratio $r$, where $r \ne 1$, is
$$S_n = \frac{a(1 - r^n)}{1 - r}.$$
--- markscheme
- B1: $S_n = a + ar + ar^2 + \cdots + ar^{n - 1}$, with at least two terms at each end
- M1: $rS_n = ar + ar^2 + \cdots + ar^{n - 1} + ar^n$
- M1: subtracts to obtain $S_n - rS_n = a - ar^n$
- A1: factorises to $S_n(1 - r) = a(1 - r^n)$ and divides, noting $r \ne 1$, to reach the result
--- model
$S_n = a + ar + \cdots + ar^{n - 2} + ar^{n - 1}$ and $rS_n = ar + ar^2 + \cdots + ar^{n - 1} + ar^n$. Subtracting, $S_n - rS_n = a - ar^n$, so $S_n(1 - r) = a(1 - r^n)$. Since $r \ne 1$, $S_n = \frac{a(1 - r^n)}{1 - r}$.
--- explanation
The point of multiplying by $r$ is that it shifts every term one place, so all but two terms cancel. The condition $r \ne 1$ is needed to divide by $1 - r$.
:::

::: q numeric d1 id=gq-11 sec=5 answer=6560 tol=0
Find the sum of the first 8 terms of $2 + 6 + 18 + \cdots$.
--- explanation
$\frac{2(3^8 - 1)}{3 - 1} = 3^8 - 1 = 6560$.
:::

::: q numeric d2 id=gq-12 sec=5 answer=6138 tol=0
Evaluate $\displaystyle\sum_{r=1}^{10}3 \times 2^r$.
--- explanation
First term $3 \times 2 = 6$, ratio 2, 10 terms: $\frac{6(2^{10} - 1)}{2 - 1} = 6 \times 1023 = 6138$. Taking the first term as 3 gives 3069, half the correct value.
:::

::: q mcq d1 id=gq-13 sec=5 kind=detail
What is the sum of the first $n$ terms of a geometric series with common ratio exactly 1?
- [ ] $\frac{a(1 - 1^n)}{1 - 1} = 0$
- [ ] It is undefined
- [x] $na$
- [ ] $a$
--- explanation
Every term equals $a$, so the sum of $n$ terms is $na$. The general formula cannot be used because it would divide by zero; it is not that the sum is 0 or undefined.
:::

::: q numeric d1 id=gq-14 sec=6 answer=67.5 tol=0.001
Find the sum to infinity of $45 + 15 + 5 + \cdots$.
--- explanation
$r = \frac13$, so $S_\infty = \frac{45}{1 - \frac13} = \frac{45}{2/3} = 67.5$.
:::

::: q mcq d1 id=gq-15 sec=6 kind=detail
Which is the exact condition for a geometric series (with $a \ne 0$) to have a sum to infinity?
- [ ] $r < 1$
- [ ] $0 < r < 1$
- [x] $|r| < 1$, that is $-1 < r < 1$
- [ ] $|r| \le 1$
--- explanation
The series converges exactly when $-1 < r < 1$. "$r < 1$" wrongly includes $r = -3$; "$0 < r < 1$" wrongly excludes negative ratios such as $-\frac12$, which do converge; "$|r| \le 1$" wrongly includes $r = \pm1$.
:::

::: q numeric d2 id=gq-16 sec=6 answer=0.8 tol=0.0001
The sum to infinity of a geometric series is five times its first term. Find the common ratio.
--- explanation
$\frac{a}{1 - r} = 5a$ gives $1 - r = \frac15$, so $r = 0.8$, which satisfies $|r| < 1$.
:::

::: q mcq d2 id=gq-17 sec=6
Write the recurring decimal $0.454545\ldots$ as a fraction in its lowest terms.
- [ ] $\frac{9}{20}$
- [ ] $\frac{45}{100}$
- [x] $\frac{5}{11}$
- [ ] $\frac{4}{9}$
--- explanation
$0.\dot{4}\dot{5} = \frac{0.45}{1 - 0.01} = \frac{45}{99} = \frac{5}{11}$. The value $\frac{45}{100} = \frac{9}{20} = 0.45$ is the terminating decimal, and $\frac49 = 0.444\ldots$.
:::

::: q numeric d3 id=gq-18 sec=6 answer=23 tol=0
The geometric series $27 + 18 + 12 + \cdots$ has sum to infinity $S_\infty$. Find the least $n$ for which $S_\infty - S_n < 0.01$.
--- explanation
$r = \frac23$ and $S_\infty = 81$, so $S_\infty - S_n = 81\left(\frac23\right)^n < 0.01$, that is $\left(\frac32\right)^n > 8100$, $n > \frac{\ln 8100}{\ln 1.5} \approx 22.20$, so $n = 23$.
:::

::: q mcq d2 id=gq-19 sec=7 kind=detail
For which values of $x$ does the series $1 + 3x + 9x^2 + 27x^3 + \cdots$ converge?
- [ ] $|x| < 1$
- [ ] $|x| < 3$
- [x] $|x| < \frac13$
- [ ] $x < \frac13$
--- explanation
$r = 3x$, so convergence needs $|3x| < 1$, that is $-\frac13 < x < \frac13$. "$x < \frac13$" allows $x = -1$, where $r = -3$ and the series diverges.
:::

::: q written d3 id=gq-20 sec=7 marks=6
A geometric series has first term 4 and common ratio $\dfrac{x + 2}{3}$.

(a) Find the set of values of $x$ for which the series has a sum to infinity.
(b) Show that the sum to infinity is $\dfrac{12}{1 - x}$.
(c) Find the value of $x$ for which the sum to infinity is 8.
(d) Explain why the sum to infinity cannot equal 2.
--- markscheme
- M1: $\left|\frac{x + 2}{3}\right| < 1$, so $-3 < x + 2 < 3$
- A1: $-5 < x < 1$
- B1: $\frac{4}{1 - \frac{x + 2}{3}} = \frac{12}{3 - x - 2} = \frac{12}{1 - x}$
- M1: $\frac{12}{1 - x} = 8 \Rightarrow 1 - x = 1.5$
- A1: $x = -0.5$, which lies in $-5 < x < 1$
- B1: sum 2 needs $1 - x = 6$, so $x = -5$, which is not in the interval (the ratio would be $-1$)
--- model
(a) $-1 < \frac{x + 2}{3} < 1 \iff -3 < x + 2 < 3 \iff -5 < x < 1$.
(b) $S_\infty = \frac{4}{1 - \frac{x + 2}{3}} = \frac{12}{3 - (x + 2)} = \frac{12}{1 - x}$.
(c) $\frac{12}{1 - x} = 8$ gives $1 - x = \frac32$, so $x = -\frac12$, which is in the interval.
(d) $\frac{12}{1 - x} = 2$ gives $x = -5$, but then $r = -1$ and the series does not converge. In fact, for $-5 < x < 1$ we have $0 < 1 - x < 6$, so $S_\infty > 2$ always.
--- explanation
Every "find $x$" answer must be checked against the interval of convergence. Here the boundary value $x = -5$ gives exactly the forbidden sum.
:::

::: q numeric d2 id=gq-21 sec=8 answer=7986.70 tol=1
A car is bought for 18,000 pounds and loses 15% of its value each year. Find its value after 5 years, to the nearest penny.
--- explanation
$18000 \times 0.85^5 \approx 7986.70$ pounds. Using $0.15^5$ (keeping the loss rather than the remaining value) or subtracting 15% of 18,000 each year (an arithmetic model) are the common errors.
:::

::: q numeric d2 id=gq-22 sec=8 answer=40 tol=0.001
A ball is dropped from a height of 10 m. Each time it hits the ground it rebounds to 60% of the height from which it fell. According to the model, what total distance does it travel before coming to rest?
--- explanation
$10 + 2 \times \frac{6}{1 - 0.6} = 10 + 30 = 40$ m. Doubling the initial drop gives 50 m, which is wrong because the first 10 m is travelled only once.
:::

::: q written d3 id=gq-23 sec=8 marks=6
At the start of every year Sam pays 1,000 pounds into an account. At the end of each year, 4% of the amount in the account is added as interest.

(a) Show that at the end of year $n$, after interest, the amount in the account is $26000(1.04^n - 1)$ pounds.
(b) Find the amount at the end of year 10, to the nearest pound.
(c) Find the number of complete years after which the amount first exceeds 20,000 pounds.
--- markscheme
- M1: recognises the amount as $1000(1.04 + 1.04^2 + \cdots + 1.04^n)$
- M1: uses the geometric sum with first term $1040$ (or $1000 \times 1.04$), ratio $1.04$, $n$ terms
- A1: $\frac{1040(1.04^n - 1)}{0.04} = 26000(1.04^n - 1)$
- A1: 12,486 pounds
- M1: $1.04^n > 1 + \frac{20000}{26000}$, so $n > \frac{\ln(23/13)}{\ln 1.04}$
- A1: critical value about 14.55, so 15 years
--- model
(a) End of year 1: $1000 \times 1.04$; end of year 2: $1000(1.04^2 + 1.04)$; so end of year $n$: $1000(1.04 + \cdots + 1.04^n) = \frac{1040(1.04^n - 1)}{0.04} = 26000(1.04^n - 1)$.
(b) $26000(1.04^{10} - 1) \approx 12486$ pounds.
(c) $1.04^n > \frac{46000}{26000} = \frac{23}{13}$, so $n > \frac{\ln(23/13)}{\ln 1.04} \approx 14.55$, and the amount first exceeds 20,000 pounds after 15 years (about 20,824 pounds; after 14 years about 19,024 pounds).
--- explanation
The first term is $1040$, not $1000$, because the first deposit earns interest in its first year. Writing out two years by hand makes this clear.
:::

::: q mcq d2 id=gq-24 sec=9 kind=detail
A question asks you to "explain why the series $6 - 4 + \frac83 - \cdots$ has a sum to infinity". Which answer earns the mark?
- [ ] Because the terms get smaller
- [ ] Because the terms alternate in sign
- [x] Because $r = -\frac23$ and $|r| < 1$
- [ ] Because $S_\infty = \frac{6}{1 + \frac23}$ gives a finite answer
--- explanation
The mark needs the value of $r$ and the condition $|r| < 1$. "The terms get smaller" is not enough (the terms of $1 + \frac12 + \frac13 + \cdots$ get smaller but that series diverges); the formula gives a finite number even when the series diverges, so computing it proves nothing.
:::

::: q mcq d3 id=gq-25 sec=6
A geometric series has sum to infinity 6 and the sum of its first two terms is 4.5. What are the possible first terms?
- [ ] 3 only
- [x] 3 or 9
- [ ] 9 only
- [ ] 1.5 or 4.5
--- explanation
$a = 6(1 - r)$ and $a(1 + r) = 4.5$, so $6(1 - r^2) = 4.5$, giving $r^2 = \frac14$ and $r = \pm\frac12$. Both have $|r| < 1$. Then $a = 6 \times \frac12 = 3$ or $a = 6 \times \frac32 = 9$. Check: $9 - 4.5 = 4.5$ and $3 + 1.5 = 4.5$.
:::

::: q numeric d3 id=gq-26 sec=5 answer=6141 tol=0
Find the sum of the geometric series $3 + 6 + 12 + \cdots + 3072$.
--- explanation
$3 \times 2^{n - 1} = 3072$ gives $2^{n - 1} = 1024$, so $n = 11$. The sum is $\frac{3(2^{11} - 1)}{1} = 6141$.
:::
