---
id: alm.proof.proof-by-deduction-and-exhaustion
title: Proof by deduction and exhaustion
version: 1
updated: 2026-12-27
minutes: 100
---
# Objectives
- Describe the structure of a mathematical proof: assumptions, a chain of justified steps, and a stated conclusion.
- Represent integers algebraically so that properties can be proved for all of them at once: even and odd numbers, consecutive integers, multiples and remainders.
- Write proofs by deduction for number properties, algebraic identities and inequalities, including completing the square to show an expression is always positive.
- Write proofs by exhaustion, both by checking every value in a finite set and by splitting all integers into a finite number of cases (by parity or by remainder).
- Disprove a false statement with a single, checked counterexample.
- Set out proofs the way A-level mark schemes reward, with a clear opening, justified steps and a concluding statement.

# Prerequisites
- Algebraic manipulation: expanding brackets, factorising, completing the square.
- The meaning of even, odd, prime, factor and multiple, and of rational numbers.
- The logic lessons (*If A then B*, *Converse*, *Contrapositive*) help, but are not required.

# What a proof is
A **proof** is an argument that shows a statement is true in every case it claims to cover, by moving from things already known to the statement through steps that each follow logically. The A-level specifications describe it the same way: understand and use the structure of mathematical proof, proceeding from given assumptions through a series of logical steps to a conclusion.

Every proof therefore has three parts.

1. **What you start from.** The hypothesis of the statement ("let $n$ be an odd integer"), together with definitions ("odd means $n = 2k + 1$ for some integer $k$") and results you are allowed to quote (algebraic identities, the fact that a square of a real number is never negative).
2. **The chain.** Each step must follow from earlier steps. If a step is not obvious, say why: "since $k(k+1)$ is a product of consecutive integers, it is even".
3. **What you conclude.** A sentence that states the result in the words of the question: "so the sum of any two odd numbers is even". Mark schemes give a mark for this sentence. A proof that stops at an algebraic expression, however correct, is incomplete.

The key word in most statements is a hidden **"for all"**. "The sum of two odd numbers is even" means *for all* odd numbers $a$ and $b$, $a + b$ is even. That is why checking examples never proves such a statement: $3 + 5 = 8$ and $7 + 9 = 16$ show it works twice, not every time. A proof must handle every case at once, which is what algebra lets you do: a letter stands for an arbitrary number, so whatever you prove about the letter is true for all numbers it could be.

There are four methods at A level.

| Method | Idea | When it fits |
|---|---|---|
| Deduction | Start from the hypothesis and reason directly to the conclusion. | Most statements about all integers or all real numbers. |
| Exhaustion | Split into finitely many cases and prove each one. | A finite set of values, or all integers split by parity or remainder. |
| Counterexample | One case where the statement fails disproves it. | Showing a "for all" statement is false. |
| Contradiction | Assume the statement is false and reach an impossibility. | Irrationality, infinitely many primes; a separate lesson. |

This lesson covers the first three. Proof by contradiction has its own lesson.

Pause and predict: is "$n^2 + n$ is even for every integer $n$" true? Try a few values, then think about why before reading on.

# Writing numbers algebraically
Proofs about integers work by giving the integers algebraic forms. Learn these until you use them without thinking.

| Description | Algebraic form (with $n$, $m$, $k$ integers) |
|---|---|
| An even number | $2n$ |
| An odd number | $2n + 1$ (or $2n - 1$) |
| Two **different** even numbers | $2n$ and $2m$ |
| Two **consecutive** integers | $n$ and $n + 1$ |
| Three consecutive integers | $n$, $n+1$, $n+2$ (or $n - 1$, $n$, $n + 1$) |
| Two consecutive even numbers | $2n$ and $2n + 2$ |
| Two consecutive odd numbers | $2n + 1$ and $2n + 3$ (or $2n - 1$ and $2n + 1$) |
| A multiple of 3 | $3n$ |
| An integer leaving remainder 1 or 2 on division by 3 | $3n + 1$, $3n + 2$ |
| A square number | $n^2$ |
| A rational number | $\dfrac{p}{q}$ with $p, q$ integers and $q \ne 0$ |

Two warnings that cost marks every year.

**Use different letters for numbers that need not be related.** If a question says "two odd numbers", write $2n + 1$ and $2m + 1$. Writing $2n + 1$ for both proves the result only for two **equal** odd numbers, which is a special case.

**Finish by showing the form you need.** To show a number is even, write it as $2 \times (\text{an integer})$ and say the bracket is an integer. To show it is a multiple of 8, write it as $8 \times (\text{an integer})$. To show it is odd, write it as $2 \times (\text{an integer}) + 1$. The form is the proof; the sentence explaining it is the mark.

Here is the first proof, done in full. *Prove that the sum of any two odd numbers is even.*

Let the odd numbers be $2n + 1$ and $2m + 1$, where $n$ and $m$ are integers. Then
$$(2n + 1) + (2m + 1) = 2n + 2m + 2 = 2(n + m + 1).$$
Since $n + m + 1$ is an integer, the sum is a multiple of 2, so it is even. Hence the sum of any two odd numbers is even. $\blacksquare$

Notice the parts: the letters are introduced and declared to be integers; the algebra is shown; the bracket is identified as an integer; the conclusion is stated in words.

# Proof by deduction with integers
**Deduction** means reasoning directly from the hypothesis to the conclusion. With integers, the usual pattern is: write the numbers in algebraic form, manipulate, and recognise the form you need. Here are the standard examples, each a technique in its own right.

**Consecutive integers and evenness.** *Prove that the product of two consecutive integers is even.* Let the integers be $n$ and $n + 1$. One of them is even, because consecutive integers alternate between even and odd. So the product has a factor of 2 and is even. (This argument is itself a two-case exhaustion; you can also say: if $n$ is even, $n = 2k$ and $n(n+1) = 2k(n+1)$; if $n$ is odd, $n + 1 = 2k$ and $n(n+1) = 2nk$.)

This fact, that $n(n+1)$ is always even, is a tool you will reuse. For example: *prove that $n^2 + n$ is even for every integer $n$.* Factorise: $n^2 + n = n(n + 1)$, the product of consecutive integers, so it is even. That answers the opening prediction.

**Squares of odd numbers.** *Prove that the square of any odd number is one more than a multiple of 8.* Let the odd number be $2n + 1$. Then
$$(2n+1)^2 = 4n^2 + 4n + 1 = 4n(n + 1) + 1.$$
Now $n(n+1)$ is even, say $n(n+1) = 2k$, so $4n(n+1) = 8k$ and $(2n+1)^2 = 8k + 1$. Hence the square of any odd number is one more than a multiple of 8. $\blacksquare$

The step "$n(n+1)$ is even" turned a multiple of 4 into a multiple of 8. That kind of upgrade is typical: deduction proofs often combine a little algebra with one small fact.

::: viz numberline from=-7 to=9 int=yes x=5 | Integers from −7 to 9. A is "n is odd"; B is "$n^2 - 1$ is a multiple of 8". Step through: wherever A holds, B holds. The proof explains why this continues for every integer, not just these.
A: n % 2 = 1 or n % 2 = -1
B: (n^2 - 1) % 8 = 0
:::

**Differences of squares.** *Prove that the difference between the squares of two consecutive odd numbers is a multiple of 8.* Let the numbers be $2n - 1$ and $2n + 1$. Then
$$(2n + 1)^2 - (2n - 1)^2 = (4n^2 + 4n + 1) - (4n^2 - 4n + 1) = 8n,$$
which is a multiple of 8. Choosing $2n - 1$ and $2n + 1$, symmetric about $2n$, made the algebra cleaner than $2n + 1$ and $2n + 3$ would have. Choosing a good representation is part of the skill.

**Three consecutive integers.** *Prove that $n^3 - n$ is a multiple of 6 for every integer $n$.* Factorise: $n^3 - n = n(n^2 - 1) = (n - 1)n(n + 1)$, the product of three consecutive integers. Among any three consecutive integers, at least one is even, and exactly one is a multiple of 3 (the remainders on division by 3 are three different values, so one of them is 0). So the product is divisible by 2 and by 3, and since 2 and 3 have no common factor, by 6. $\blacksquare$

The last sentence matters: divisibility by 2 and by 3 gives divisibility by 6 because 2 and 3 are coprime. Divisibility by 2 and by 4 would **not** give divisibility by 8.

# Proof by deduction with algebra and inequalities
Deduction is not only about integers. Many A-level proofs ask you to show that an expression is always positive, that an inequality holds for all real numbers, or that two expressions are identical.

**Always positive: complete the square.** *Prove that $x^2 - 6x + 10 > 0$ for all real $x$.*
$$x^2 - 6x + 10 = (x - 3)^2 - 9 + 10 = (x - 3)^2 + 1.$$
Since $(x - 3)^2 \ge 0$ for every real $x$ (a square of a real number is never negative), $(x - 3)^2 + 1 \ge 1 > 0$. Hence $x^2 - 6x + 10 > 0$ for all real $x$. $\blacksquare$

This is the most common proof on A-level papers. The structure never changes: complete the square, state that a square is non-negative, and conclude. A discriminant argument also works ($b^2 - 4ac = 36 - 40 < 0$ and the coefficient of $x^2$ is positive, so the quadratic never crosses the axis and is always positive), but you must give both facts; "the discriminant is negative" alone does not say the quadratic is positive rather than negative.

::: viz plot x=-2:8 y=-6:12 | $y = x^2 - 6x + c$. Move c. The minimum is at $x = 3$ with value $c - 9$, which you can read off from completing the square: $(x-3)^2 + (c - 9)$. The curve stays above the axis exactly when $c > 9$.
y = x^2 - 6*x + c
param c = 10 [0, 16]
:::

**A classic inequality.** *Prove that for all real $x$ and $y$, $x^2 + y^2 \ge 2xy$.* Start from something certainly true and rearrange: $(x - y)^2 \ge 0$, so $x^2 - 2xy + y^2 \ge 0$, so $x^2 + y^2 \ge 2xy$. $\blacksquare$

Notice the direction. The proof **starts** from a true fact and **ends** at the claim. A common wrong method starts from the claim, rearranges to $(x - y)^2 \ge 0$, and says "which is true, so the claim is true". That argues from the conclusion, which is only valid if every step reverses. In rough work it is a fine way to **find** the proof; in the write-up, present the steps in the forward direction, or write $\Leftrightarrow$ between lines and make sure each step really does reverse.

**The arithmetic and geometric means.** *Prove that for positive real numbers $a$ and $b$, $\dfrac{a + b}{2} \ge \sqrt{ab}$.* Since $a, b > 0$, their square roots are real, and $(\sqrt{a} - \sqrt{b})^2 \ge 0$. Expanding, $a - 2\sqrt{ab} + b \ge 0$, so $a + b \ge 2\sqrt{ab}$, and dividing by 2 gives the result. $\blacksquare$ Equality holds exactly when $\sqrt{a} = \sqrt{b}$, that is, $a = b$.

**Identities.** To prove that two expressions are equal for all values, start with one side and transform it into the other, or transform both into the same expression. Do not start by writing the identity and "moving terms across", because that again assumes what you want to prove. *Prove that $(n + 3)^2 - (n + 1)^2 = 4(n + 2)$.*

$$\text{LHS} = (n^2 + 6n + 9) - (n^2 + 2n + 1) = 4n + 8 = 4(n + 2) = \text{RHS}. \quad \blacksquare$$

From this identity you can deduce a number fact: the difference between the squares of two integers that differ by 2 is a multiple of 4.

# Proof by exhaustion: checking every case
**Exhaustion** means splitting the statement into a finite number of cases that together cover everything, and proving each case. The name comes from exhausting the possibilities.

The simplest form applies when the statement is about a **finite** set of values: check each one.

*Prove by exhaustion that for every integer $n$ with $1 \le n \le 6$, $n^2 + n + 41$ is prime.*

| $n$ | $n^2 + n + 41$ | Prime? |
|---|---|---|
| 1 | 43 | yes |
| 2 | 47 | yes |
| 3 | 53 | yes |
| 4 | 61 | yes |
| 5 | 71 | yes |
| 6 | 83 | yes |

Each value has been checked (for example, 83 is not divisible by 2, 3, 5 or 7, and $\sqrt{83} < 10$, so it is prime). Every case has been considered, so the statement is true. $\blacksquare$

Three points about finite exhaustion.

- **List every case.** The proof is only as good as its list. Say explicitly that all cases have been covered.
- **Justify each check.** "83 is prime" should be supported, at least briefly, when it is not obvious. To test whether $m$ is prime you only need to try prime divisors up to $\sqrt{m}$.
- **Do not extend the conclusion.** This proof says nothing about $n = 7$ or beyond. In fact $n^2 + n + 41$ is prime for $n = 0, 1, \ldots, 39$ but $40^2 + 40 + 41 = 1681 = 41^2$. A long run of successes is not a proof of the general case, which is exactly why the general case needs deduction.

# Proof by exhaustion: splitting into cases
The more powerful form of exhaustion proves a statement about **all** integers by splitting them into finitely many types. Every integer is even or odd. Every integer leaves remainder 0, 1 or 2 when divided by 3. Every integer leaves remainder 0, 1, 2 or 3 when divided by 4. Each type has an algebraic form, and you prove the statement for each form.

**Example: squares and remainders on division by 4.** *Prove that the square of any integer leaves remainder 0 or 1 when divided by 4.*

- **Case 1: $n$ even.** Write $n = 2k$. Then $n^2 = 4k^2$, a multiple of 4: remainder 0.
- **Case 2: $n$ odd.** Write $n = 2k + 1$. Then $n^2 = 4k^2 + 4k + 1 = 4(k^2 + k) + 1$: remainder 1.

Every integer is even or odd, so every case is covered, and the square of any integer leaves remainder 0 or 1 on division by 4. $\blacksquare$

This result has a striking consequence by a further short deduction. **No integer of the form $4m + 3$ is a sum of two squares.** A sum of two squares leaves remainder $0 + 0$, $0 + 1$, $1 + 0$ or $1 + 1$, that is 0, 1 or 2, on division by 4, never 3. So 3, 7, 11, 15, 19, … can never be written as $a^2 + b^2$.

**Example: cases by remainder on division by 3.** *Prove that for every integer $n$, $n^2$ leaves remainder 0 or 1 when divided by 3.*

::: viz steps | A proof by exhaustion with three cases. Step through and notice how the cases cover every integer.
**The statement.** For every integer $n$, $n^2$ leaves remainder 0 or 1 when divided by 3.

**The cases.** Every integer leaves remainder 0, 1 or 2 on division by 3, so every integer is of exactly one of the forms $3k$, $3k + 1$, $3k + 2$ for some integer $k$. Three cases cover everything.
--- step
**Case 1: $n = 3k$.**
$$n^2 = 9k^2 = 3(3k^2),$$
a multiple of 3: remainder **0**.
--- step
**Case 2: $n = 3k + 1$.**
$$n^2 = 9k^2 + 6k + 1 = 3(3k^2 + 2k) + 1:$$
remainder **1**.
--- step
**Case 3: $n = 3k + 2$.**
$$n^2 = 9k^2 + 12k + 4 = 3(3k^2 + 4k + 1) + 1:$$
remainder **1**.
--- step
**Conclusion.** In every case the remainder is 0 or 1, and the three cases cover all integers. Hence $n^2$ leaves remainder 0 or 1 on division by 3 for every integer $n$. $\blacksquare$

A consequence: no square ends in a remainder of 2 on division by 3, so for example $3m + 2$ is never a perfect square.
:::

**Choosing the cases.** The number to divide by is chosen by the statement. Statements about evenness use two cases (parity). Statements about multiples of 3 use three cases. Statements about multiples of 4 or 8 sometimes need four cases, or two cases plus a deduction. If the conclusion is about divisibility by $d$, try cases by remainder on division by $d$ or by a factor of $d$.

**Cases from the statement itself.** Some statements split naturally in other ways: positive, zero and negative; $x \ge 0$ and $x < 0$ for statements involving $|x|$; or the different pieces of a piecewise function. *Prove that $|x| \ge x$ for every real $x$.* Case $x \ge 0$: $|x| = x$, so $|x| \ge x$. Case $x < 0$: $|x| = -x > 0 > x$. Both cases are covered, so the result holds. $\blacksquare$

**When exhaustion and deduction combine.** Many proofs use deduction inside each case and exhaustion to organise the cases. That is normal. What matters is that the cases are **complete** (every possibility is in some case) and that each case is **proved**, not just checked with an example.

# Disproof by counterexample
To show a "for all" statement is **false**, you need only one value for which it fails: a **counterexample**. The A-level specifications list disproof by counterexample alongside the proof methods.

A good counterexample answer has three parts: name the value, show the calculation, and say clearly that the statement is therefore false.

*Disprove: "for every positive integer $n$, $2^n + 1$ is prime."* Take $n = 3$: $2^3 + 1 = 9 = 3 \times 3$, which is not prime. So the statement is false. (Note that $n = 1$ and $n = 2$ give 3 and 5, both prime: the statement works for the first two values, which is exactly why testing small cases is dangerous.)

*Disprove: "if $x^2 > 4$ then $x > 2$."* Take $x = -3$: $x^2 = 9 > 4$ but $x = -3$ is not greater than 2. The hypothesis holds and the conclusion fails, so the statement is false.

Two rules from the logic lessons apply.

- The counterexample must satisfy the **hypothesis** and fail the **conclusion**. A value that does not satisfy the hypothesis says nothing. For "if $n$ is prime then $n$ is odd", the counterexample is $n = 2$; the value $n = 9$ is odd and not prime, so it does not test the statement at all.
- Negative numbers, zero, fractions and the smallest allowed value are the usual places to look. If the statement is about real numbers, try numbers between 0 and 1, where squaring makes things smaller.

Proving a statement and disproving it are opposite tasks with opposite methods. One example **cannot** prove a "for all" statement, and one counterexample **is enough** to disprove it.

# Setting out proofs for full marks
A-level mark schemes for proof questions are strict about structure. Look at the way marks are typically awarded: a mark for a correct algebraic setup (for example "uses $2n + 1$ and $2m + 1$"), method marks for correct manipulation, an accuracy mark for reaching the required form, and often a final mark for a clear concluding statement. In "show that" and proof questions, the final answer is given, so the marks are all for the working and the reasoning.

Here is what examiners look for and what they penalise.

**Define your letters.** "Let $n$ be an integer." "Let the two odd numbers be $2a + 1$ and $2b + 1$ where $a$ and $b$ are integers." Without this, a reader does not know what the letters range over.

**Show every algebraic step that matters.** Do not jump from $(2n+1)^2$ to "$= 8k + 1$". Expand, factorise, and say what each factor is.

**Explain the key fact.** "$n(n+1)$ is even because it is the product of consecutive integers." "$(x - 3)^2 \ge 0$ for all real $x$." The fact you used is where the proof's force comes from.

**Write a concluding sentence that restates the result.** "Hence the square of any odd number is one more than a multiple of 8." Some mark schemes award this as a separate mark, and many withhold the final accuracy mark without it.

**For exhaustion, say why the cases are complete.** "Every integer is either even or odd." "Every integer leaves remainder 0, 1 or 2 when divided by 3."

**Never argue from examples.** "When $n = 1, 2, 3$ it works" is not a proof of a general statement and scores nothing, except in finite exhaustion where those values are the whole set.

**Do not start from the conclusion.** In inequality proofs, either write the argument forwards or make every step a clear equivalence.

**Use symbols correctly.** $\Rightarrow$ means "implies" and $\therefore$ means "therefore". Do not use $=$ to join statements: write "so $n^2 = 4k^2$", not "$n = 2k = n^2 = 4k^2$".

**An annotated full-mark answer.** Here is a typical question and an answer written the way a mark scheme expects, with the reason for each line.

*Prove that the product of any two odd numbers is odd.*

> Let the two odd numbers be $2a + 1$ and $2b + 1$, where $a$ and $b$ are integers.

This line defines the letters, uses two different letters (the numbers need not be equal), and says they are integers. It earns the setup mark.

> Then $(2a + 1)(2b + 1) = 4ab + 2a + 2b + 1$

The expansion is shown, not skipped. A reader can check every term.

> $= 2(2ab + a + b) + 1.$

This is the key step: the expression is rearranged into the form "two times something, plus one", which is the definition of an odd number.

> Since $a$ and $b$ are integers, $2ab + a + b$ is an integer, so the product is one more than a multiple of 2.

This line justifies why the form is the right one: the bracket is an integer. Without it, the reader cannot tell that the bracket is not, say, a fraction.

> Hence the product of any two odd numbers is odd. $\blacksquare$

The conclusion restates the claim in the words of the question.

Compare a weak answer to the same question: "$3 \times 5 = 15$, $7 \times 9 = 63$, so odd times odd is odd." This scores nothing, because it checks two cases of infinitely many. Another weak answer: "Let the odd number be $2n + 1$. Then $(2n+1)^2 = 4n^2 + 4n + 1$, which is odd." This proves only that the **square** of an odd number is odd, because one letter was used for both numbers. It would typically score the method mark for expanding, but not the setup or the conclusion.

A last habit: read your proof back as if you were a sceptical reader who does not already believe the result. At each line, ask "why is this true?" If the answer is not on the page, write it down.

# How proof is examined
Proof questions appear on every A-level Mathematics paper and are a common source of lost marks, not because they are hard but because they are set out carelessly.

**Type 1: number properties.** "Prove that the sum of three consecutive integers is a multiple of 3", "prove that $n^3 - n$ is divisible by 6". Method: represent algebraically, manipulate, identify the form, conclude.

**Type 2: always positive or always negative.** "Prove that $x^2 - 8x + 20 > 0$ for all real $x$." Method: complete the square, state that the square is non-negative, conclude.

**Type 3: exhaustion over a finite set.** "Prove by exhaustion that for $2 \le n \le 6$, …". Method: a table of every case with each check justified, then a conclusion that names the range.

**Type 4: exhaustion by cases.** "Prove that for all integers $n$, $n^2 + 3n + 1$ is odd." Method: cases by parity (or remainder), a deduction in each, a completeness sentence, a conclusion.

**Type 5: counterexample.** "Show that the statement '…' is false." Method: a value satisfying the hypothesis but not the conclusion, with the calculation and a sentence saying the statement is false.

**Type 6: spot the error.** A student's proof is given and you identify the flaw: arguing from examples, same letter for different numbers, starting from the conclusion, missing a case, or dividing by something that might be zero.

The same proofs reappear in TMUA Paper 2, which asks which proof is valid or which line contains an error, and in STEP and university courses, which expect the habits described in the previous section as a matter of course.

# Worked examples
::: example d1 | Three consecutive integers
Prove that the sum of any three consecutive integers is a multiple of 3.
--- solution
Let the integers be $n$, $n + 1$ and $n + 2$, where $n$ is an integer. Their sum is
$$n + (n + 1) + (n + 2) = 3n + 3 = 3(n + 1).$$
Since $n + 1$ is an integer, the sum is a multiple of 3. Hence the sum of any three consecutive integers is a multiple of 3. $\blacksquare$

**Alternative representation.** Using $n - 1$, $n$, $n + 1$ gives a sum of $3n$ directly, which is slightly neater and shows the sum is three times the middle number.
:::

::: example d2 | Always positive, with a parameter
(a) Prove that $2x^2 - 12x + 23 > 0$ for all real $x$.
(b) Find the set of values of $c$ for which $2x^2 - 12x + c > 0$ for all real $x$.
--- solution
(a) Take out the factor 2 from the first two terms and complete the square:
$$2x^2 - 12x + 23 = 2(x^2 - 6x) + 23 = 2\big[(x - 3)^2 - 9\big] + 23 = 2(x - 3)^2 + 5.$$
Since $(x - 3)^2 \ge 0$ for all real $x$, we have $2(x - 3)^2 + 5 \ge 5 > 0$. Hence $2x^2 - 12x + 23 > 0$ for all real $x$. $\blacksquare$

(b) In the same way, $2x^2 - 12x + c = 2(x - 3)^2 + (c - 18)$. The minimum value, at $x = 3$, is $c - 18$. The expression is positive for all $x$ exactly when this minimum is positive: $c > 18$. (Check with the discriminant: $144 - 8c < 0 \iff c > 18$, and the leading coefficient is positive.)
:::

::: example d2 | Exhaustion by parity
Prove that for every integer $n$, $n^2 + 3n + 1$ is odd.
--- solution
Every integer is either even or odd, so consider the two cases.

**Case 1: $n$ even.** Write $n = 2k$ with $k$ an integer. Then
$$n^2 + 3n + 1 = 4k^2 + 6k + 1 = 2(2k^2 + 3k) + 1,$$
which is odd, since $2k^2 + 3k$ is an integer.

**Case 2: $n$ odd.** Write $n = 2k + 1$. Then
$$n^2 + 3n + 1 = (4k^2 + 4k + 1) + (6k + 3) + 1 = 4k^2 + 10k + 5 = 2(2k^2 + 5k + 2) + 1,$$
which is odd.

In both cases $n^2 + 3n + 1$ is odd, and the cases cover all integers. Hence $n^2 + 3n + 1$ is odd for every integer $n$. $\blacksquare$

**A slicker deduction.** $n^2 + 3n + 1 = n(n + 3) + 1$. Since $n$ and $n + 3$ have different parity (they differ by an odd number), one of them is even, so $n(n + 3)$ is even and adding 1 gives an odd number. Both proofs are acceptable; the case proof is the one the question usually expects when it says "by exhaustion".
:::

::: example d2 | Finite exhaustion with a table
Prove by exhaustion that for every integer $n$ with $2 \le n \le 7$, $2^n - 1$ is not a multiple of 5.
--- solution
| $n$ | $2^n - 1$ | Remainder on division by 5 |
|---|---|---|
| 2 | 3 | 3 |
| 3 | 7 | 2 |
| 4 | 15 | **0** |
| 5 | 31 | 1 |
| 6 | 63 | 3 |
| 7 | 127 | 2 |

At $n = 4$, $2^4 - 1 = 15$, which **is** a multiple of 5. So the statement is false, and $n = 4$ is a counterexample.

**Lesson.** Exhaustion is a method of checking, and checking can reveal that a statement is false. If a question asked you to "prove" this, something is wrong; in an exam this would signal a misread question. The correct statement is that $2^n - 1$ is a multiple of 5 exactly when $n$ is a multiple of 4, since $2^4 = 16$ leaves remainder 1 on division by 5 and the remainders of $2^n$ repeat with period 4.
:::

::: example d3 | Deduction and exhaustion together
Prove that if $p$ is a prime number greater than 3, then $p^2 - 1$ is a multiple of 24.
--- solution
Factorise: $p^2 - 1 = (p - 1)(p + 1)$. We show this is divisible by 8 and by 3. Since 8 and 3 have no common factor, it is then divisible by 24.

**Divisible by 8.** A prime greater than 3 is odd, so $p - 1$ and $p + 1$ are consecutive even numbers. Write them as $2k$ and $2k + 2$. Then $(p-1)(p+1) = 2k(2k + 2) = 4k(k + 1)$, and $k(k + 1)$ is even, so the product is a multiple of 8.

**Divisible by 3.** The numbers $p - 1$, $p$, $p + 1$ are three consecutive integers, so one of them is a multiple of 3. It is not $p$, because $p$ is a prime greater than 3. So one of $p - 1$, $p + 1$ is a multiple of 3, and so is the product.

Hence $p^2 - 1$ is divisible by $8 \times 3 = 24$ for every prime $p > 3$. $\blacksquare$

**Check.** $p = 5$: $24$. $p = 7$: $48$. $p = 11$: $120$. $p = 13$: $168 = 24 \times 7$. The proof used deduction (factorising, consecutive numbers) and a hidden exhaustion (one of three consecutive integers is a multiple of 3, which is a three-case argument).
:::

::: stretch | Sums of three cubes
(a) Prove that the cube of any integer leaves remainder 0, 1 or 8 when divided by 9.
(b) Hence prove that no integer that leaves remainder 4 or 5 on division by 9 can be written as the sum of three integer cubes.
--- solution
(a) Every integer is of the form $3k$, $3k + 1$ or $3k + 2$.

- $n = 3k$: $n^3 = 27k^3 = 9(3k^3)$, remainder 0.
- $n = 3k + 1$: $n^3 = 27k^3 + 27k^2 + 9k + 1 = 9(3k^3 + 3k^2 + k) + 1$, remainder 1.
- $n = 3k + 2$: $n^3 = 27k^3 + 54k^2 + 36k + 8 = 9(3k^3 + 6k^2 + 4k) + 8$, remainder 8.

The three cases cover every integer, so every cube leaves remainder 0, 1 or 8 on division by 9. $\blacksquare$

(b) A remainder of 8 behaves like $-1$ when adding (since $8 \equiv -1$ modulo 9). So each cube contributes $0$, $1$ or $-1$ to the remainder, and a sum of three cubes leaves a remainder congruent to a sum of three numbers from $\{-1, 0, 1\}$. Such sums range over $-3, -2, -1, 0, 1, 2, 3$, which correspond to remainders $6, 7, 8, 0, 1, 2, 3$. The remainders 4 and 5 never occur. Hence no integer leaving remainder 4 or 5 on division by 9 is a sum of three cubes. $\blacksquare$

**Context.** Whether every other integer is a sum of three cubes is a famous open-ended search. The case 33 was resolved by Andrew Booker in 2019, and 42 by Booker and Andrew Sutherland the same year, using very large computer searches. Part (b) shows by a short exhaustion why searching for 4, 5, 13, 14, … would be pointless.
:::

# Common mistakes
- Proving a general statement by checking examples. A few cases show nothing about all integers.
- Using the same letter for two numbers that need not be equal, for example $2n + 1$ for "two odd numbers".
- Stopping at an expression such as $4n(n + 1) + 1$ without explaining why it has the required form and without a concluding sentence.
- Starting an inequality proof from the inequality you are asked to prove.
- Saying "the discriminant is negative, so the quadratic is positive" without mentioning that the coefficient of $x^2$ is positive.
- Missing a case in exhaustion, or not saying why the cases cover every possibility.
- Concluding divisibility by $ab$ from divisibility by $a$ and by $b$ when $a$ and $b$ share a factor (2 and 4 do not give 8).
- Giving a "counterexample" that does not satisfy the hypothesis.
- Writing chains like "$n = 2k = n^2 = 4k^2$", which use the equals sign between statements.

# Exam technique
- Begin every proof with a sentence defining your letters and saying they are integers (or real numbers).
- Choose representations that make the algebra symmetric: $n - 1, n, n + 1$ and $2n - 1, 2n + 1$ often simplify.
- Look for the small fact that upgrades a result: $n(n+1)$ is even; one of three consecutive integers is a multiple of 3.
- For "always positive", complete the square immediately and write "since $(\ldots)^2 \ge 0$".
- For exhaustion, write "every integer is either …" before the cases, label each case, and conclude after all of them.
- End with "Hence …" restating the question's claim in words. It is often worth a mark on its own.
- In counterexample questions, show the arithmetic and write "so the statement is false".
- If your proof seems to need a lot of algebra, check whether a factorisation would shorten it.

# Board notes
- AQA 7357: Section A (Proof), A1 and A2: understand and use the structure of mathematical proof; proof by deduction, proof by exhaustion, disproof by counterexample, and proof by contradiction (A2, including the irrationality of $\sqrt{2}$ and the infinity of primes).
- Edexcel 9MA0: Topic 1 (Proof), 1.1: the same four methods. Proof by contradiction is in the A-level (second-year) content.
- OCR H240: Section 1.01 (Proof): the same methods, with proof by contradiction in the A-level content.
- At AS level, the methods are deduction, exhaustion and counterexample; contradiction is A-level only.
- TMUA Paper 2 tests the same methods through multiple choice: identifying valid proofs, errors and counterexamples.

# Connections
- If A then B, Converse and Contrapositive (TMUA): the logic of hypothesis, conclusion and counterexample used throughout this lesson.
- Proof by contradiction: the fourth A-level method; the irrationality of $\sqrt{2}$ uses the deduction "if $n^2$ is even then $n$ is even".
- Completing the square and the discriminant: the main tools for always-positive proofs.
- Proof by induction (Further Mathematics): a method for statements about all positive integers that cannot be handled by finitely many cases.
- Modular arithmetic: remainders on division by 3, 4, 8 and 9 are congruences; exhaustion over residues is the standard technique.
- Programming: exhaustion over a finite set is what a test that loops over every input does; a counterexample is a failing test case.

# Summary
- A proof moves from stated assumptions, through justified steps, to a stated conclusion, and covers every case at once.
- Represent integers algebraically: even $2n$, odd $2n + 1$, consecutive $n$ and $n + 1$, different numbers with different letters.
- Proof by deduction reasons directly; useful facts include "$n(n+1)$ is even" and "one of three consecutive integers is a multiple of 3".
- For "always positive", complete the square and use the fact that a real square is non-negative.
- Proof by exhaustion splits into finitely many cases: every value of a finite set, or all integers by parity or remainder; the cases must be complete and each must be proved.
- One counterexample, satisfying the hypothesis and failing the conclusion, disproves a "for all" statement.
- Full marks need defined letters, shown steps, the key fact stated, a completeness sentence for cases, and a concluding sentence.

# Sources
- AQA, A-level Mathematics specification 7357, Section A: Proof (A1 and A2).
- Pearson Edexcel, A-level Mathematics specification 9MA0, Topic 1: Proof.
- OCR, A-level Mathematics A specification H240, Section 1.01: Proof.
- TLMaths, A-level Maths, AS Pure section A (Proof): videos on proof by deduction, exhaustion and counterexample.
- Richard Hammack, *Book of Proof* (3rd edition), Chapter 4 (direct proof) and the section on proof by cases.
- A. R. Booker, "Cracking the problem with 33", *Research in Number Theory* (2019), for the sums of three cubes context.

# Retrieval
Q: What are the three parts of every proof?
A: What you start from (hypothesis, definitions, known results), a chain of justified steps, and a stated conclusion.
Q: How do you represent two different odd numbers?
A: 2n + 1 and 2m + 1, with different letters n and m.
Q: Why is n(n + 1) always even?
A: It is the product of two consecutive integers, one of which is even.
Q: Why is (n − 1)n(n + 1) always a multiple of 6?
A: Among three consecutive integers one is even and one is a multiple of 3, and 2 and 3 are coprime.
Q: How do you prove x² − 6x + 10 > 0 for all real x?
A: Write it as (x − 3)² + 1; since (x − 3)² ≥ 0, the expression is at least 1.
Q: What is proof by exhaustion?
A: Splitting the statement into a finite number of cases that together cover everything, and proving each case.
Q: What remainders can a square leave on division by 4?
A: 0 or 1.
Q: What must a counterexample satisfy?
A: The hypothesis of the statement, while failing its conclusion.
Q: Why is checking examples not a proof of a general statement?
A: A general statement claims every case; examples cover only the cases checked.
Q: Which is the first positive integer n for which n² + n + 41 is not prime?
A: 40, since 40² + 40 + 41 = 1681 = 41².
Q: What should the last line of a proof contain?
A: A concluding sentence restating the result in words, beginning "Hence".

# Questions
::: q mcq d1 id=pde-01 sec=1
Which of the following is a valid proof that the sum of any two even numbers is even?
- [ ] $2 + 4 = 6$, $6 + 8 = 14$ and $10 + 12 = 22$ are all even, so the sum of two even numbers is even.
- [ ] Let the numbers be $2n$ and $2n$. Then the sum is $4n = 2(2n)$, which is even.
- [x] Let the numbers be $2n$ and $2m$, where $n$ and $m$ are integers. Then the sum is $2(n + m)$, and $n + m$ is an integer, so the sum is even.
- [ ] Even numbers end in 0, 2, 4, 6 or 8, and so does their sum.
- [ ] Let the numbers be $n$ and $m$. Then $n + m$ is even.
--- explanation
The third option uses different letters, shows the algebra, identifies the bracket as an integer and concludes. The first argues from examples; the second covers only equal numbers; the fourth describes a property of even numbers without proving that the sum keeps it; the fifth simply asserts the result.
:::

::: q mcq d2 id=pde-02 sec=2
A student writes: "Let two consecutive odd numbers be $2n + 1$ and $2n + 2$." What is wrong?
- [ ] Nothing: these are consecutive odd numbers.
- [x] $2n + 2$ is even; consecutive odd numbers are $2n + 1$ and $2n + 3$.
- [ ] Odd numbers must be written as $2n - 1$.
- [ ] Consecutive numbers need different letters.
- [ ] The numbers should be $n$ and $n + 1$.
--- explanation
Consecutive odd numbers differ by 2: $2n + 1$ and $2n + 3$ (or $2n - 1$ and $2n + 1$). Consecutive numbers are related, so the same letter is correct here.
:::

::: q mcq d2 id=pde-03 sec=3
Which single fact completes the proof that $(2n + 1)^2 = 4n(n + 1) + 1$ is one more than a multiple of 8?
- [ ] $4n$ is even.
- [x] $n(n + 1)$ is even, so $4n(n + 1)$ is a multiple of 8.
- [ ] $n + 1$ is odd.
- [ ] $(2n + 1)^2$ is odd.
- [ ] $4n(n+1)$ is a multiple of 4.
--- explanation
$n(n+1) = 2k$ for some integer $k$, so $4n(n+1) = 8k$, giving $(2n+1)^2 = 8k + 1$.
:::

::: q mcq d2 id=pde-04 sec=3
Why does "$n^3 - n$ is divisible by 2 and by 3" imply that it is divisible by 6?
- [ ] Because $2 + 3 = 5 < 6$.
- [x] Because 2 and 3 have no common factor other than 1, so a number divisible by both is divisible by their product.
- [ ] Because every number divisible by 3 is divisible by 6.
- [ ] Because $n^3 - n$ is always even.
- [ ] Because divisibility by any two numbers implies divisibility by their product.
--- explanation
The product rule needs the divisors to be coprime. Divisibility by 2 and 4 (which share a factor) does not imply divisibility by 8: 4 is a counterexample.
:::

::: q mcq d2 id=pde-05 sec=4
Which is a complete proof that $x^2 + 4x + 7 > 0$ for all real $x$?
- [ ] When $x = 0$ the value is 7, which is positive.
- [x] $x^2 + 4x + 7 = (x + 2)^2 + 3$, and $(x + 2)^2 \ge 0$ for all real $x$, so the expression is at least 3, hence positive.
- [ ] The discriminant is $16 - 28 < 0$, so the expression is positive.
- [ ] $x^2 \ge 0$ and $4x + 7 > 0$, so the sum is positive.
- [ ] $(x + 2)^2 + 3 > 0$, so $x^2 + 4x + 7 > 0$ because both sides are equal.
--- explanation
The second option completes the square and uses the non-negativity of a square. The discriminant argument needs the positive leading coefficient too. The fourth is false: $4x + 7 < 0$ for $x < -1.75$.
:::

::: q mcq d3 id=pde-06 sec=4
A student "proves" $x^2 + y^2 \ge 2xy$ like this: "$x^2 + y^2 \ge 2xy$, so $x^2 - 2xy + y^2 \ge 0$, so $(x - y)^2 \ge 0$, which is true. Therefore the result is proved." What is the main criticism?
- [ ] The algebra is wrong.
- [ ] The result is false for negative $x$.
- [x] It starts from the statement to be proved; the write-up should start from $(x - y)^2 \ge 0$ and work forwards (or show every step reverses).
- [ ] $(x - y)^2$ can be negative.
- [ ] It should use proof by exhaustion.
--- explanation
Reasoning from the conclusion to a true statement does not prove the conclusion unless each step is reversible. Here each step does reverse, so the fix is to present the argument forwards.
:::

::: q mcq d2 id=pde-07 sec=5
Which statement can be proved by finite exhaustion?
- [ ] Every even number greater than 2 is the sum of two primes.
- [ ] For every integer $n$, $n^2 \ge 0$.
- [x] For every integer $n$ with $1 \le n \le 5$, $n^3 + 2n$ is a multiple of 3.
- [ ] There are infinitely many primes.
- [ ] For every positive integer $n$, $n^2 + n$ is even.
--- explanation
Only the third concerns a finite set of values that can each be checked. The others are about infinitely many values (the first is Goldbach's conjecture, still unproved).
:::

::: q mcq d2 id=pde-08 sec=6
To prove by exhaustion that $n^2 + n + 1$ is odd for every integer $n$, which set of cases is appropriate?
- [ ] $n = 1, 2, 3$
- [x] $n$ even and $n$ odd
- [ ] $n$ positive and $n$ negative
- [ ] $n$ prime and $n$ not prime
- [ ] $n = 3k$, $n = 3k + 1$
--- explanation
The conclusion is about parity, so split by parity. The last option is incomplete: it misses $3k + 2$.
:::

::: q mcq d3 id=pde-09 sec=6
Which proof that "every integer of the form $4m + 3$ is not a sum of two squares" is correct in outline?
- [ ] Check 3, 7, 11 and 15.
- [x] Every square leaves remainder 0 or 1 on division by 4, so a sum of two squares leaves 0, 1 or 2, never 3.
- [ ] $4m + 3$ is odd, and the sum of two squares is even.
- [ ] $4m + 3$ is prime, so it cannot be a sum of squares.
- [ ] The squares of $2k$ and $2k + 1$ add to $8k^2 + 4k + 1$, which is not $4m + 3$.
--- explanation
The second option exhausts the remainders. The third is false ($1 + 4 = 5$ is odd); the fourth is false (15 is not prime); the fifth covers only one pair of a special form.
:::

::: q mcq d2 id=pde-10 sec=7
Which value is a counterexample to "for all real $x$, $x^2 \ge x$"?
- [ ] $x = 2$
- [ ] $x = -1$
- [x] $x = 0.5$
- [ ] $x = 0$
- [ ] $x = 1$
--- explanation
$0.5^2 = 0.25 < 0.5$. Between 0 and 1, squaring makes numbers smaller. The other values satisfy $x^2 \ge x$.
:::

::: q mcq d2 id=pde-11 sec=7
Which is a valid counterexample to "if $n$ is prime, then $n$ is odd"?
- [ ] $n = 9$
- [x] $n = 2$
- [ ] $n = 1$
- [ ] $n = 15$
- [ ] There is none: the statement is true.
--- explanation
A counterexample must satisfy the hypothesis (prime) and fail the conclusion (odd): $n = 2$. The value 9 is not prime, so it does not test the statement.
:::

::: q mcq d2 id=pde-12 sec=8
Which of these, missing from a proof, is most likely to cost the final accuracy mark on an A-level proof question?
- [ ] Underlining the answer
- [x] A concluding statement restating the result
- [ ] Using $\therefore$ instead of "so"
- [ ] Writing the date
- [ ] Numbering each line
--- explanation
Mark schemes commonly require a concluding sentence such as "hence the sum of any two odd numbers is even" for the final mark.
:::

::: q mcq d3 id=pde-13 sec=9
A question says: "A student claims that for all positive integers $n$, $3^n + 1$ is even. Prove or disprove the claim." Which response is best?
- [ ] Disprove it with $n = 0$.
- [ ] Prove it by checking $n = 1, 2, 3$.
- [x] Prove it: $3^n$ is a product of odd numbers, so it is odd, and odd plus 1 is even.
- [ ] Disprove it with $n = 2$, since $3^2 + 1 = 10$.
- [ ] It cannot be decided.
--- explanation
A product of odd numbers is odd (by the deduction $(2a+1)(2b+1) = 2(2ab + a + b) + 1$), so $3^n$ is odd and $3^n + 1$ is even. $n = 0$ is not a positive integer, and 10 is even, so it is not a counterexample.
:::

::: q numeric d2 id=pde-14 sec=5 answer=40 tol=0
$n^2 + n + 41$ is prime for $n = 0, 1, 2, \ldots$ up to some point. What is the smallest positive integer $n$ for which it is **not** prime?
--- explanation
At $n = 40$: $1600 + 40 + 41 = 1681 = 41^2$. All values for $n = 0$ to 39 are prime.
:::

::: q numeric d2 id=pde-15 sec=6 answer=1 tol=0
What remainder does the square of any odd integer leave when divided by 8?
--- explanation
$(2n+1)^2 = 4n(n+1) + 1 = 8k + 1$, so the remainder is **1**.
:::

::: q numeric d3 id=pde-16 sec=4 answer=18 tol=0
$2x^2 - 12x + c > 0$ for all real $x$ exactly when $c > k$. Find $k$.
--- explanation
$2x^2 - 12x + c = 2(x - 3)^2 + (c - 18)$, whose minimum is $c - 18$. Positive for all $x$ when $c > 18$, so $k =$ **18**.
:::

::: q written d2 id=pde-17 sec=3 marks=4
Prove that the difference between the squares of any two consecutive odd numbers is a multiple of 8.
--- markscheme
- B1 Correct representation of consecutive odd numbers, for example $2n - 1$ and $2n + 1$ (or $2n + 1$ and $2n + 3$), with $n$ an integer.
- M1 Expands both squares and subtracts.
- A1 Obtains $8n$ (or $8(n + 1)$, or an equivalent form showing a factor of 8).
- A1 Concluding statement: hence the difference is a multiple of 8.
--- model
Let the consecutive odd numbers be $2n - 1$ and $2n + 1$, where $n$ is an integer. Then $(2n + 1)^2 - (2n - 1)^2 = (4n^2 + 4n + 1) - (4n^2 - 4n + 1) = 8n$. Since $n$ is an integer, $8n$ is a multiple of 8. Hence the difference between the squares of any two consecutive odd numbers is a multiple of 8. $\blacksquare$
--- explanation
With $2n + 1$ and $2n + 3$ the difference is $8n + 8 = 8(n + 1)$, which is equally valid.
:::

::: q written d2 id=pde-18 sec=6 marks=4
Prove by exhaustion that for every integer $n$, $n^2 - n$ is even.
--- markscheme
- B1 States that every integer is either even or odd (completeness of cases).
- M1 Case $n = 2k$: $n^2 - n = 4k^2 - 2k = 2(2k^2 - k)$, even.
- M1 Case $n = 2k + 1$: $n^2 - n = 4k^2 + 4k + 1 - 2k - 1 = 4k^2 + 2k = 2(2k^2 + k)$, even.
- A1 Concluding statement covering all integers.
--- model
Every integer is either even or odd. If $n = 2k$ then $n^2 - n = 4k^2 - 2k = 2(2k^2 - k)$, which is even. If $n = 2k + 1$ then $n^2 - n = (4k^2 + 4k + 1) - (2k + 1) = 4k^2 + 2k = 2(2k^2 + k)$, which is even. In both cases $n^2 - n$ is even, so it is even for every integer $n$. $\blacksquare$
--- explanation
A deduction also works: $n^2 - n = n(n - 1)$ is a product of consecutive integers. The question asks for exhaustion, so the cases are expected.
:::

::: q written d3 id=pde-19 sec=6 marks=5
Prove that for every integer $n$, $n^2$ leaves remainder 0 or 1 when divided by 3. Hence show that if $n^2$ is a multiple of 3 then $n$ is a multiple of 3.
--- markscheme
- B1 States the three cases $3k$, $3k + 1$, $3k + 2$ cover all integers.
- M1 Correct expansion in at least two cases.
- A1 All three remainders correct (0, 1, 1) with conclusion.
- M1 For the "hence": if $n$ is not a multiple of 3, then by the cases $n^2$ leaves remainder 1, so is not a multiple of 3.
- A1 Concludes via the contrapositive (or equivalent) that if $3 \mid n^2$ then $3 \mid n$.
--- model
Every integer is $3k$, $3k + 1$ or $3k + 2$. Then $(3k)^2 = 3(3k^2)$, remainder 0; $(3k + 1)^2 = 3(3k^2 + 2k) + 1$, remainder 1; $(3k + 2)^2 = 3(3k^2 + 4k + 1) + 1$, remainder 1. So $n^2$ leaves remainder 0 or 1. Hence: if $n$ is not a multiple of 3, it is of the form $3k + 1$ or $3k + 2$, and then $n^2$ leaves remainder 1, so $n^2$ is not a multiple of 3. This is the contrapositive of "if $n^2$ is a multiple of 3 then $n$ is a multiple of 3", which is therefore true. $\blacksquare$
--- explanation
This result is used in the proof that $\sqrt{3}$ is irrational, in the same way that the parity result is used for $\sqrt{2}$.
:::

::: q mcq d1 id=pde-20 sec=1 kind=detail
Which four proof methods are listed in the A-level Mathematics specifications?
- [ ] Deduction, exhaustion, induction, contradiction
- [x] Deduction, exhaustion, counterexample (disproof), contradiction
- [ ] Deduction, induction, counterexample, construction
- [ ] Exhaustion, induction, contradiction, construction
- [ ] Deduction, exhaustion, diagrams, examples
--- explanation
Induction is in Further Mathematics, not A-level Mathematics.
:::

::: q mcq d2 id=pde-21 sec=5 kind=detail
To check whether 83 is prime, which divisors do you need to test?
- [ ] Every integer from 2 to 82
- [ ] Every odd number up to 41
- [x] The primes up to $\sqrt{83}$, that is 2, 3, 5 and 7
- [ ] Only 2 and 3
- [ ] The primes up to 83
--- explanation
If 83 had a factor larger than its square root, it would also have one smaller. So testing primes up to $\sqrt{83} \approx 9.1$ is enough.
:::

::: q mcq d2 id=pde-22 sec=4 kind=detail
When is $\dfrac{a + b}{2} = \sqrt{ab}$ for positive $a$ and $b$?
- [ ] Never
- [ ] When $a = 2b$
- [x] Exactly when $a = b$
- [ ] When $a + b = 1$
- [ ] Always
--- explanation
The proof gives $a + b - 2\sqrt{ab} = (\sqrt{a} - \sqrt{b})^2$, which is 0 exactly when $\sqrt{a} = \sqrt{b}$.
:::

::: q mcq d3 id=pde-23 sec=6 kind=detail
Which remainders can an integer cube leave on division by 9?
- [ ] 0, 1, 2, …, 8
- [ ] 0 and 1 only
- [x] 0, 1 and 8
- [ ] 1, 3 and 9
- [ ] 0, 3 and 6
--- explanation
From the stretch problem: $3k$ gives 0, $3k + 1$ gives 1, $3k + 2$ gives 8.
:::

::: q numeric d2 id=pde-24 sec=9 kind=detail answer=3 tol=0
To prove a statement about all integers by cases according to their remainder on division by 3, how many cases are needed?
--- explanation
**3**: remainders 0, 1 and 2, that is, $3k$, $3k + 1$ and $3k + 2$.
:::

::: q mcq d2 id=pde-25 sec=8 kind=detail
In the annotated full-mark answer for "the product of two odd numbers is odd", why does the answer state that $2ab + a + b$ is an integer?
- [ ] Because the mark scheme requires every bracket to be simplified
- [x] Because the form "2 × (an integer) + 1" is the definition of odd, so the bracket must be shown to be an integer
- [ ] Because $a$ and $b$ might be fractions
- [ ] To show the product is positive
- [ ] Because $2ab + a + b$ is always even
--- explanation
Odd means $2k + 1$ for an **integer** $k$. Writing $2(\ldots) + 1$ proves oddness only once the bracket is known to be an integer.
:::
