---
id: tmua.paper-2-mathematical-proof.direct-deductive-proof
title: Direct deductive proof
version: 1
updated: 2026-12-28
minutes: 110
---
# Objectives
- Explain what a mathematical proof is, and why checking examples, however many, is not a proof of a "for all" statement.
- Translate the words in a statement (even, odd, divisible, remainder, rational, consecutive) into precise algebra, and translate algebra back into words at the end.
- Write a direct proof of an implication in the standard shape: assume the hypothesis, unpack it, manipulate, repack it into the conclusion.
- Prove a statement for every member of a set by working with an arbitrary element, and avoid the classic trap of reusing a letter.
- Use "scrap paper backwards, final proof forwards" to find a proof, and know exactly when a chain of steps is allowed to start from the conclusion.
- Prove standard inequalities (such as $a^2 + b^2 \ge 2ab$ and $x + \frac{1}{x} \ge 2$) and divisibility and remainder facts directly.
- Recognise the TMUA Paper 2 question types built on direct proof and have a reliable method for each.

# Prerequisites
- If A then B: an implication is false only when A is true and B is false, and a "for all" implication needs every case to work.
- Chains of implications and the contrapositive, at the level of the Logic of Arguments lessons.
- Confident algebra: expanding brackets, factorising, completing the square, and the rules for manipulating inequalities (multiplying by a negative number reverses the sign).

# Why direct proof matters and where it is examined
Every other method of proof is built on this one. A proof by contradiction is a direct proof that a contradiction follows from an assumption. A proof by contrapositive is a direct proof of a different, equivalent implication. A proof by cases is several direct proofs glued together. If you can write a clean direct proof, the other methods are small adjustments; if you cannot, they will all wobble.

The TMUA content specification lists, under Prf1, "the structure of mathematical proof", and describes a direct deductive proof as having the form *"Since A, therefore B, therefore C, ..., therefore Z, which is what we wanted to prove."* The official *Notes on Logic and Proof* illustrate it with the statement "if $x$ is divisible by 3 then $x^2$ is divisible by 9", which we will pull apart carefully below. Paper 2 never asks you to write a proof out in full, because it is multiple choice. Instead it asks you to recognise a valid proof, to choose the missing step, to put jumbled steps into the right order (Prf4), to find the first incorrect line of a faulty argument (Err1), or to decide which of several conclusions really follows from given facts (Prf2). Every one of those questions is much easier when you have written direct proofs yourself and know from the inside what each line is for.

There is a longer-term reason too. At Cambridge, the first Discrete Mathematics course in Part IA is mostly proofs, and the Computer Science Tripos asks you to prove that algorithms are correct and that they terminate. Those proofs are direct deductive proofs with a few extra techniques bolted on. A Cambridge interviewer who gives you a small claim and says "convince me" is asking for exactly what this lesson teaches.

Pause and predict: someone checks that $n^2 + n + 41$ is prime for $n = 0, 1, 2, \ldots, 10$ and announces "so it is always prime". Without computing anything, decide whether this is a proof. Then keep reading; we return to this polynomial in Section 10.

# What counts as a proof
The *Notes on Logic and Proof* call a proof "a rigorous and convincing explanation of why some statement is true". Each of those three words matters.

**Explanation of why.** A proof is not a list of evidence; it is a reason. If someone tells you "the sum of two odd numbers is even" and you check $3 + 5 = 8$, $7 + 9 = 16$ and $11 + 13 = 24$, you have gathered evidence. You have not explained *why*. The explanation is: an odd number is one more than an even number, so two odd numbers together are two "ones" more than an even number, and two ones make another even number. That explanation works for every pair of odd numbers at once, including pairs nobody will ever write down.

**Rigorous.** Every step must follow from what has gone before, from definitions, or from facts that are already established (for example, the laws of algebra, or a theorem proved earlier). Nothing may be assumed just because it looks plausible or because it worked in a diagram.

**Convincing.** A proof is written for a reader. It must be possible for a sceptical reader to check each step without needing to fill gaps. "It is obvious that..." is a warning light: if a step is obvious, it costs one line to justify it; if it is not, the word "obvious" is hiding a gap.

Here is the central contrast of this section, and probably the single most important idea in the whole of Paper 2's proof material.

- To prove a statement of the form "**for all** $n$, P($n$)", examples are never enough (unless you check every possible case, which is only possible if there are finitely many; that is proof by exhaustion, met in the next lesson). You need an argument that works for an arbitrary $n$.
- To **disprove** such a statement, one example is enough: a single counterexample.
- To prove a statement of the form "**there exists** $n$ such that P($n$)", one example is enough: show a specific $n$ and check it.

So examples are worthless for proving "for all", decisive for disproving "for all", and decisive for proving "there exists". Keep this table in your head: a large share of Paper 2 options are wrong precisely because they use examples in the first way.

Why are examples worthless for "for all", even lots of them? Because a pattern can hold for a very long time and then fail. The polynomial $n^2 + n + 41$ is prime for every integer $n$ from 0 to 39, forty cases in a row, and then fails at $n = 40$, where it equals $1681 = 41^2$. The statement "$2^n - 1$ is prime whenever $n$ is prime" holds for $n = 2, 3, 5, 7$ and fails at $n = 11$, since $2^{11} - 1 = 2047 = 23 \times 89$. Mathematicians are not being fussy when they demand proof. They have been burned.

# Definitions are the raw material
A direct proof begins with the hypothesis and ends with the conclusion. Both are usually written in words: "odd", "a multiple of 7", "rational". Algebra cannot act on words. So the first and last moves of almost every direct proof are translations: **unpack** the words of the hypothesis into algebra using the definitions, and at the end **repack** the algebra into the words of the conclusion.

This means you must know the definitions exactly, not approximately. Here are the ones Paper 2 uses most. In each, $k$, $m$ and so on stand for integers.

| Word | Definition (what you write) |
|---|---|
| $n$ is **even** | $n = 2k$ for some integer $k$ |
| $n$ is **odd** | $n = 2k + 1$ for some integer $k$ |
| $a$ **divides** $b$, written $a \mid b$ (for $a \ne 0$) | $b = ka$ for some integer $k$ |
| $n$ is a **multiple** of $a$ | the same as $a \mid n$ |
| $n$ leaves **remainder** $r$ on division by $d$ (with $0 \le r < d$) | $n = dk + r$ for some integer $k$ |
| $x$ is **rational** | $x = \frac{p}{q}$ for some integers $p$, $q$ with $q \ne 0$ |
| $x$ is **irrational** | $x$ is real and not rational |
| $p$ is **prime** | $p$ is an integer greater than 1 whose only positive divisors are 1 and $p$ |
| $n$ is **composite** | $n > 1$ and $n = ab$ for integers $a$, $b$ with $1 < a, b < n$ |
| $n$ is a **perfect square** | $n = m^2$ for some integer $m$ |
| **consecutive** integers | $n$, $n + 1$, $n + 2$, ... for some integer $n$ |

Several details in this table catch people out, and TMUA likes them.

**The phrase "for some integer".** "Odd" does not mean "$2k + 1$"; it means "$2k + 1$ *for some integer $k$*". The integer condition is essential. Every real number can be written as $2k + 1$ if $k$ is allowed to be any real number ($7.4 = 2(3.2) + 1$), so without "integer" the definition says nothing.

**Zero.** By the definition, $0$ is even ($0 = 2 \times 0$), and every nonzero integer divides $0$ (since $0 = 0 \times a$). So "5 divides 0" is true. Remainders also handle negative numbers cleanly: $-3 = 5 \times (-1) + 2$, so $-3$ leaves remainder 2 on division by 5. The remainder is always chosen in the range $0 \le r < d$.

**One is not prime.** The definition demands $p > 1$. This is not an accident: if 1 were prime, every number would have infinitely many prime factorisations ($6 = 2 \times 3 = 1 \times 2 \times 3 = 1 \times 1 \times 2 \times 3$), and the uniqueness of prime factorisation would fail.

**Rational needs $q \ne 0$ and integer $p, q$.** Writing $\sqrt{2} = \frac{\sqrt{2}}{1}$ does not make $\sqrt{2}$ rational, because $\sqrt{2}$ is not an integer.

Repacking is just as important as unpacking. If the conclusion is "$m$ is odd", you must finish by exhibiting $m$ in the form $2(\text{integer}) + 1$ and say that the thing in the bracket is an integer. If the conclusion is "$x$ is rational", you must exhibit $x$ as integer over nonzero integer. The final line of a good direct proof often looks slightly fussy, like "$= 2(2k^2 + 2k) + 1$, and $2k^2 + 2k$ is an integer, so $n^2$ is odd". That fussiness is exactly what the mark scheme pays for.

Pause and predict: is $\frac{0}{5}$ rational? Is $\frac{5}{0}$? (The first is rational: $p = 0$, $q = 5$. The second is not a number at all.)

# The anatomy of a direct proof
A direct proof of "if A then B" has four movements.

1. **Assume** the hypothesis A. You are not claiming A is true in general; you are saying "consider any situation in which A holds".
2. **Unpack** A using definitions, so that you have algebra to work with.
3. **Manipulate**: use algebra and known facts to transform what you have into something closer to B.
4. **Repack** the result into the language of B, and **conclude** "so B holds", ideally saying that this was what we had to prove.

Why is this enough? Recall from the lesson on implication that "if A then B" is false only when A is true and B is false. A direct proof shows that whenever A is true, B is forced to be true. So the one bad situation can never happen, and the implication is true. We do not need to worry about situations where A is false: the implication is automatically true there.

Here is the example from the official notes, set out with each movement labelled.

::: viz steps | A direct proof from the official notes, broken into its four movements. Before each step, say out loud which movement comes next and what it will need.
**Claim.** For every integer $x$: if $x$ is divisible by 3, then $x^2$ is divisible by 9.
--- step
**1. Assume.** Let $x$ be an integer that is divisible by 3. (We are now considering an arbitrary such $x$; nothing else is assumed about it.)
--- step
**2. Unpack.** By the definition of divisibility, $x = 3n$ for some integer $n$.
--- step
**3. Manipulate.** Squaring, $x^2 = (3n)^2 = 9n^2$.
--- step
**4. Repack and conclude.** $n^2$ is an integer, because the product of integers is an integer. So $x^2 = 9 \times (\text{an integer})$, which by definition means $x^2$ is divisible by 9. This is what we had to prove.
--- step
**As a chain.** Writing A for "$x$ is divisible by 3" and B for "$x^2$ is divisible by 9", the proof is A $\Rightarrow$ ($x = 3n$) $\Rightarrow$ ($x^2 = 9n^2$) $\Rightarrow$ B. Truth flows along each arrow, so A $\Rightarrow$ B.
:::

Notice what the proof does **not** do. It never says "for example, $x = 6$". It never says "this is clearly true". It never starts from $x^2$ being divisible by 9 and works backwards. Each line is justified by the line before it, and the very last line connects back to the words of the original claim.

The standard written phrases are worth adopting, because examiners and readers recognise them instantly:

- "Let $n$ be an odd integer." or "Suppose that $n$ is odd." (assume)
- "Then $n = 2k + 1$ for some integer $k$." (unpack)
- "So", "hence", "therefore", "it follows that" (manipulate)
- "Since $2k^2 + 2k$ is an integer, $n^2$ is odd, as required." (repack and conclude)

Some writers end with a small box $\square$ or the letters QED ("quod erat demonstrandum", which was to be demonstrated). Either is fine; neither is required.

A second worked illustration, this time with two variables, shows the four movements again. *Claim: if $a$ and $b$ are odd integers, then $ab$ is odd.* Assume $a$ and $b$ are odd. Unpack: $a = 2k + 1$ and $b = 2m + 1$ for some integers $k$ and $m$. Manipulate: $ab = 4km + 2k + 2m + 1 = 2(2km + k + m) + 1$. Repack: $2km + k + m$ is an integer, so $ab$ is odd. Notice that we used **two different letters**, $k$ and $m$. The next section explains why that is not optional.

# Proving statements about every number: the arbitrary element
Most statements you prove are secretly "for all" statements: "for every integer $n$, if $n$ is odd then $n^2$ is odd". A direct proof deals with the "for all" by a simple device. You say "let $n$ be an odd integer" and then you use **only** the fact that $n$ is odd. Because you used nothing else about $n$, your argument works equally well for 3, for 1001, for $-17$ and for every other odd integer. Your $n$ is an **arbitrary element**: a representative that stands for all of them at once.

The discipline is to never smuggle in extra information. Two common ways of breaking it:

**Picking a particular value.** "Let $n = 7$. Then $n^2 = 49$, which is odd." This proves the statement for $n = 7$ only. It is evidence, not proof. On Paper 2, an option that "proves" a general statement by checking one value, or ten, is wrong.

**Reusing a letter.** This one is subtler, and it is a favourite of examiners. Consider the "proof":

> Let $m$ and $n$ be even. Then $m = 2k$ and $n = 2k$ for some integer $k$. So $m + n = 4k$, which is a multiple of 4. Hence the sum of two even numbers is always a multiple of 4.

The conclusion is false ($2 + 4 = 6$). The error is in the second sentence: writing $m = 2k$ and $n = 2k$ with the **same** $k$ forces $m = n$. The "proof" only covers the case where the two even numbers are equal. The correct unpacking is $m = 2k$ and $n = 2j$ for some integers $k$ and $j$, which gives $m + n = 2(k + j)$: even, but not necessarily a multiple of 4. The rule is: **each new number needs its own new letter**, unless you have a reason for them to be equal.

A related trap: "Let $m$ and $n$ be consecutive odd numbers, $m = 2k + 1$, $n = 2k + 3$" is correct for *consecutive* odd numbers, but it would be wrong as an unpacking of "two odd numbers", because it adds the assumption that they are consecutive. Whenever you unpack, ask: have I assumed anything the hypothesis did not give me?

You can see the gap between "true for the examples I tried" and "true for all" in the next visual. The claim is: for every integer $n$, if $n$ leaves remainder 2 on division by 5, then $n^2$ leaves remainder 4 on division by 5. Here "$n - 5 \lfloor n/5 \rfloor$" is just a way of writing "the remainder of $n$ on division by 5" that the visual can compute.

::: viz numberline from=-12 to=12 int=yes x=2 | Drag n through every value. Whenever A holds, B holds too, but trying values is only evidence. Then look for an n where B holds and A does not (n = 3 works): that shows the converse is false. The proof in Section 9 settles the original claim for every integer at once.
A: n - 5*floor(n/5) = 2
B: n^2 - 5*floor(n^2/5) = 4
:::

Dragging the slider through 25 values is reassuring, but there are infinitely many integers outside the window. The proof is a single calculation with an arbitrary $n = 5k + 2$, and it is done in Section 9.

# Chains of implication: why truth flows forwards
A direct proof is a chain: A $\Rightarrow$ P $\Rightarrow$ Q $\Rightarrow$ R $\Rightarrow$ B. Why does a chain of true implications give a true implication from the first statement to the last? Here are two ways to see it.

**The flow argument.** Suppose A is true. Since A $\Rightarrow$ P is true and A is true, P is true (this is modus ponens). Since P $\Rightarrow$ Q is true and P is true, Q is true. Carry on to the end: B is true. So whenever A is true, B is true, which is exactly what A $\Rightarrow$ B claims.

**The truth table argument.** For three statements, we want to check that "(if $p$ then $q$) and (if $q$ then $r$)" always forces "if $p$ then $r$". In other words, the big implication $((p \Rightarrow q) \wedge (q \Rightarrow r)) \Rightarrow (p \Rightarrow r)$ should be true in all eight rows of the truth table. A statement that is true in every row is called a **tautology**. Fill in the table below and check.

::: viz truthtable vars=p,q,r quiz=yes | Fill in each column, then check. The last column should be T in all eight rows: a chain of true implications always gives a true implication. Notice which rows make p -> r false, and why one of the two links must fail there.
(p -> q) and (q -> r)
p -> r
((p -> q) and (q -> r)) -> (p -> r)
:::

The property you have just verified is called the **transitivity** of implication, and it is what makes long proofs possible. It has a practical consequence: in a chain, **one broken link breaks the whole proof**, even if every other step is perfect and even if the final conclusion happens to be true. That is why Paper 2 asks "which line is the first error?": a single invalid step means the argument proves nothing, however good the rest looks.

There is also a direction to the flow. Truth flows forwards along the arrows from A to B. It does not flow backwards. Knowing that B is true and that A $\Rightarrow$ B tells you nothing about A (that would be affirming the consequent). This is the logical reason for the most important rule of proof writing, which the next section deals with.

# Scrap paper backwards, final proof forwards
How do you *find* a direct proof? Rarely by starting at the hypothesis and hoping. Experienced mathematicians work from both ends: they ask "what would I need in order to conclude B?", then "what would give me that?", and so on, until the chain meets something they know from A. This is called the **forwards-backwards method** (or "working backwards"). It is excellent for discovery. But the final written proof must run **forwards**, from what is known to what is to be proved.

Here is why it matters. Consider this attempt to prove that $\sqrt{2} + \sqrt{6} < \sqrt{15}$.

> Suppose $\sqrt{2} + \sqrt{6} < \sqrt{15}$. Squaring, $8 + 2\sqrt{12} < 15$, so $4\sqrt{3} < 7$. Squaring again, $48 < 49$, which is true. Therefore $\sqrt{2} + \sqrt{6} < \sqrt{15}$.

This argument starts by assuming what it wants to prove and ends with a true statement. That shows (conclusion) $\Rightarrow$ (true statement), which proves nothing at all: a false statement can imply a true one. For instance, starting from the false statement $1 = -1$ and squaring gives $1 = 1$, which is true. The structure "assume the conclusion, deduce something true, declare victory" is called **assuming the conclusion** (or **begging the question**), and it is one of the errors Paper 2 tests.

But the argument above is not hopeless; it is just written in the wrong direction. Every step in it happens to be **reversible**, because both sides of each inequality are positive, and for positive numbers $a < b \iff a^2 < b^2$. So we can write it forwards:

> Since $48 < 49$ and both sides are positive, taking square roots gives $4\sqrt{3} < 7$. Adding 8 to both sides, $8 + 4\sqrt{3} < 15$. Now $(\sqrt{2} + \sqrt{6})^2 = 2 + 2\sqrt{12} + 6 = 8 + 4\sqrt{3}$, so $(\sqrt{2} + \sqrt{6})^2 < 15 = (\sqrt{15})^2$. Both $\sqrt{2} + \sqrt{6}$ and $\sqrt{15}$ are positive, so $\sqrt{2} + \sqrt{6} < \sqrt{15}$.

An acceptable alternative is to write the original chain with $\iff$ signs between the lines, **provided you have checked that each step is reversible and you say why**. Then the chain proves both directions at once, and in particular that the first line holds because the last does. The danger is writing $\iff$ out of habit. The step "$a = b$, so $a^2 = b^2$" is not reversible ($-3 \ne 3$ but $9 = 9$). Neither is "multiply both sides by $c$" when $c$ might be zero, nor "square both sides of an inequality" when one side might be negative.

So the rule is:

> **Discover in any direction. Write forwards. If you write a chain that starts from the conclusion, every link must be a genuine $\iff$, and you must justify each one.**

Pause and predict: is the step "$x^2 > 4$, therefore $x > 2$" reversible? Is it even valid? (Not valid: $x = -3$ has $x^2 > 4$ but $x < 2$. The reverse, "$x > 2$, therefore $x^2 > 4$", is valid.)

# Direct proofs with inequalities
Inequality proofs are where direct proof shines on TMUA, because they reward a single clever observation: **a real square is never negative**. Almost every elementary inequality is this fact in disguise.

**The fundamental inequality.** For all real $a$ and $b$, $a^2 + b^2 \ge 2ab$, with equality if and only if $a = b$.

*Proof.* For any real $a$ and $b$, $(a - b)^2 \ge 0$, because it is the square of a real number. Expanding, $a^2 - 2ab + b^2 \ge 0$. Adding $2ab$ to both sides, $a^2 + b^2 \ge 2ab$. Equality holds exactly when $(a - b)^2 = 0$, that is, when $a = b$. $\square$

Notice the shape: the proof starts from a fact known to be true, $(a - b)^2 \ge 0$, and runs forwards. The discovery process probably went the other way ("I want $a^2 + b^2 - 2ab \ge 0$; that is a square!"), but the written version starts at the known fact.

Here is that inequality as a picture. For a fixed value of $a$, compare the parabola $y = x^2 + a^2$ with the straight line $y = 2ax$. The inequality says the parabola is never below the line.

::: viz plot x=-5:5 y=-12:30 | Change a. The line y = 2ax always touches the parabola y = x^2 + a^2 at exactly one point, x = a, and never rises above it. The vertical gap between them is (x - a)^2: that gap is the whole proof.
y = x^2 + a^2
g(x) = 2*a*x
param a = 2 [-4, 4]
:::

The picture explains the equality case visually: the line is a tangent to the parabola, touching it at $x = a$ and nowhere else. Algebraically, the gap $x^2 + a^2 - 2ax = (x - a)^2$ is zero only at $x = a$. Two views, one fact.

**A consequence: $x + \frac{1}{x} \ge 2$ for all $x > 0$.** Here is a direct proof that uses the previous result. Let $x > 0$. Put $a = \sqrt{x}$ and $b = \frac{1}{\sqrt{x}}$, both real since $x > 0$. Then $a^2 + b^2 \ge 2ab$ reads $x + \frac{1}{x} \ge 2 \cdot \sqrt{x} \cdot \frac{1}{\sqrt{x}} = 2$. Equality holds when $a = b$, that is, $\sqrt{x} = \frac{1}{\sqrt{x}}$, so $x = 1$. $\square$

A second route to the same result, to show that a proof is not unique: for $x > 0$, $x + \frac{1}{x} - 2 = \frac{x^2 - 2x + 1}{x} = \frac{(x - 1)^2}{x}$. The numerator is a square, so it is at least 0, and the denominator is positive, so the fraction is at least 0. Hence $x + \frac{1}{x} \ge 2$. Notice that this proof uses $x > 0$ explicitly when it divides; for $x < 0$ the statement is false ($x = -1$ gives $-2$).

**AM-GM for two numbers.** For non-negative $a$ and $b$, the arithmetic mean is at least the geometric mean: $\frac{a + b}{2} \ge \sqrt{ab}$. Proof: $(\sqrt{a} - \sqrt{b})^2 \ge 0$ gives $a - 2\sqrt{ab} + b \ge 0$, so $a + b \ge 2\sqrt{ab}$. Equality iff $a = b$. Again, a square that is at least zero does all the work.

**The rules you are allowed to use.** In inequality proofs, the legal moves are: add or subtract the same quantity on both sides; multiply or divide both sides by a **positive** quantity; multiply or divide by a **negative** quantity and reverse the sign; square both sides when both are **non-negative**; take square roots when both sides are non-negative. Every one of these conditions is a place where a faulty TMUA proof can hide an error. The classic is dividing by a quantity whose sign is unknown: from $x^2 > x$ one cannot conclude $x > 1$, because dividing by $x$ is only legal for $x > 0$ (and $x = -1$ is a counterexample).

Pause and predict: what is the smallest possible value of $x + \frac{9}{x}$ for $x > 0$, and where is it attained? (Use $a = \sqrt{x}$, $b = \frac{3}{\sqrt{x}}$: the minimum is 6, at $x = 3$.)

# Direct proofs about divisibility and remainders
Divisibility proofs follow the anatomy exactly: unpack "divides" as "equals a multiple of", calculate, then factor out the divisor you want.

**Transitivity of divisibility.** If $a \mid b$ and $b \mid c$, then $a \mid c$. *Proof.* Since $a \mid b$, $b = ka$ for some integer $k$. Since $b \mid c$, $c = mb$ for some integer $m$ (a new letter!). So $c = m(ka) = (mk)a$, and $mk$ is an integer, so $a \mid c$. $\square$

**Divisibility of combinations.** If $d \mid a$ and $d \mid b$, then $d \mid (xa + yb)$ for all integers $x$ and $y$. *Proof.* $a = dk$, $b = dm$, so $xa + yb = d(xk + ym)$, and $xk + ym$ is an integer. $\square$ This one result explains a great many TMUA facts. For example, if $d$ divides both $n$ and $n + 6$, then $d$ divides their difference, 6.

**Remainders.** Now the claim from the visual in Section 5. *If $n$ leaves remainder 2 on division by 5, then $n^2$ leaves remainder 4.* *Proof.* Unpack: $n = 5k + 2$ for some integer $k$. Manipulate: $n^2 = 25k^2 + 20k + 4 = 5(5k^2 + 4k) + 4$. Repack: $5k^2 + 4k$ is an integer and $0 \le 4 < 5$, so $n^2$ leaves remainder 4 on division by 5. $\square$

Notice that we needed to check $0 \le 4 < 5$. If the calculation had ended with "$5(\ldots) + 7$", the remainder would not be 7; we would rewrite $7 = 5 + 2$ and get remainder 2. Remainders must land in the right range.

**The sum of three consecutive integers is divisible by 3.** Write the integers as $n - 1$, $n$, $n + 1$ (a clever choice of labelling: symmetric about the middle). Their sum is $3n$, divisible by 3. Choosing the labels well is often half the proof. Had we written $n$, $n + 1$, $n + 2$, the sum $3n + 3 = 3(n + 1)$ would still work, just less elegantly.

**Factorising is a direct proof technique.** To show that a number is composite, show it is a product of two factors both greater than 1. For example, for every integer $n \ge 2$, $n^2 - 1 = (n - 1)(n + 1)$ is composite when $n \ge 3$, since then both factors are at least 2. Factorising turns a question about divisibility into algebra you can see. The stretch problem uses a much less obvious factorisation of exactly this kind.

Pause and predict: if $n$ leaves remainder 3 on division by 7, what remainder does $n^2$ leave? ($n = 7k + 3$, so $n^2 = 49k^2 + 42k + 9 = 7(7k^2 + 6k + 1) + 2$: remainder 2.)

# Proving "there exists" and "if and only if"
Not every statement is a plain implication, and a direct approach adapts to the two other common shapes.

**Existence statements.** To prove "there exists an $x$ with property P", the most direct proof is a **construction**: name a specific $x$ and verify that it has property P. For example, "there exists an integer $n$ such that $n^2 + n + 41$ is not prime" is proved completely by: take $n = 40$; then $n^2 + n + 41 = 1600 + 40 + 41 = 1681 = 41^2$, which is not prime. One example, fully checked, is a complete proof of existence. (Equivalently, it is a counterexample to the "for all" statement "$n^2 + n + 41$ is always prime".) The answer to the Pause and predict in Section 1 is now clear: checking $n = 0$ to $10$ proves nothing about all $n$, and $n = 40$ shows the claim is false.

Constructions can be clever. "There exist irrational numbers $a$ and $b$ such that $a + b$ is rational": take $a = \sqrt{2}$ and $b = -\sqrt{2}$, so $a + b = 0$, which is rational. "There exist two different positive integers whose sum equals their product": $2 + 2 = 2 \times 2$ uses equal ones, so this needs more care; in fact you can prove that no such pair of different positive integers exists, a good warning that existence claims must be checked, not assumed.

**If and only if.** A statement "A if and only if B" (A $\iff$ B) is two implications: A $\Rightarrow$ B and B $\Rightarrow$ A. A proof must prove **both**. The standard layout is two paragraphs, headed ($\Rightarrow$) and ($\Leftarrow$). Proving one direction and stopping is a very common error, and TMUA options sometimes describe exactly that: "the argument proves only that A implies B".

For example: *for integers $n$, $n$ is odd if and only if $n + 1$ is even.* ($\Rightarrow$) If $n = 2k + 1$ then $n + 1 = 2k + 2 = 2(k + 1)$, which is even. ($\Leftarrow$) If $n + 1 = 2m$ then $n = 2m - 1 = 2(m - 1) + 1$, which is odd. Both directions are short direct proofs; the point is that there are two of them.

Sometimes, as in Section 7, every step of a single chain is reversible, and then a chain of $\iff$ steps proves both directions at once. That is efficient, but it is only correct if you have genuinely checked each step backwards. When in doubt, write two separate proofs.

# How TMUA tests direct proof, and a method for each type
Paper 2 gives 20 questions in 75 minutes, with no calculator. Direct proof appears in several standard forms. Here is each type with a method.

**Type 1: "Which of the following is a valid proof of...?"** Several arguments are offered. Method: for each, check three things in order. (i) Does it start from the hypothesis (not the conclusion)? (ii) Does it treat a general element, not a particular value, and use new letters for new numbers? (iii) Is every step valid, especially divisions, square roots and squaring? Reject on the first failure. The correct option is usually the least flashy.

**Type 2: "Which step is missing?" or "Which line is the first error?"** Method: read the proof line by line and, at each line, ask "does this follow from the lines before it, and from what?" Name the justification in your head ("expanding", "definition of odd", "dividing by $x$, which needs $x \ne 0$"). The first line where you cannot name a valid justification is the answer. Do not judge the proof by whether its conclusion is true: a false conclusion means there is an error somewhere, but a true conclusion does not mean the proof is correct.

**Type 3: Ordering jumbled statements into a proof (Prf4).** You are given steps labelled P, Q, R, S and asked for the correct order. Method: find the step that uses only the hypothesis (it goes first) and the step that states the conclusion (it goes last). Then for each remaining step, ask which earlier step it needs. Often only one option has the first and last steps right, which saves time.

**Type 4: "Which of the following must be true?" (Prf2).** You are told some facts and asked which conclusions follow. Method: try to prove each option directly from the facts in two or three lines. If a short proof does not appear, look for a counterexample satisfying all the given facts. The answer must survive every possible situation consistent with the facts.

**Type 5: Inequality and identity verification.** "Which of the following is true for all positive real $x$?" Method: look for a square. Rewrite each expression minus the claimed bound as a sum of squares or as a square over a positive denominator. Test boundary values ($x = 1$ for $x + \frac{1}{x}$) to find the equality case.

Two general habits help across all types. First, translate words into definitions immediately and write them in the margin. Second, when an argument "proves" something surprising, assume there is an error and hunt for it; mathematics rarely surprises on Paper 2, but faulty proofs do.

# Worked examples
::: example d1 | Three consecutive integers
Prove that the sum of any three consecutive integers is divisible by 3. Then decide whether the sum of any four consecutive integers is divisible by 4, with a proof or a counterexample.
--- solution
**Three integers.** Let the three consecutive integers be $n - 1$, $n$ and $n + 1$, where $n$ is an integer. Their sum is
$$(n - 1) + n + (n + 1) = 3n.$$
Since $n$ is an integer, $3n$ is divisible by 3. As $n$ was an arbitrary integer, this holds for every triple of consecutive integers.

**Four integers.** Let them be $n$, $n + 1$, $n + 2$, $n + 3$. Their sum is $4n + 6 = 4(n + 1) + 2$. This leaves remainder 2 on division by 4, so it is **never** divisible by 4. For example $1 + 2 + 3 + 4 = 10$, which is not divisible by 4.

Notice that the algebra did more than refute the claim: it showed the claim fails for every choice of four consecutive integers, and it showed what is true instead (the sum is always even but never a multiple of 4).
:::

::: example d2 | The product of two rationals
Prove that if $x$ and $y$ are rational, then $xy$ and $x + y$ are rational. Explain why the argument cannot be adapted to show that the sum of two irrational numbers is irrational.
--- solution
**Product.** Suppose $x$ and $y$ are rational. Then $x = \frac{p}{q}$ and $y = \frac{r}{s}$ for some integers $p, q, r, s$ with $q \ne 0$ and $s \ne 0$. So
$$xy = \frac{pr}{qs}.$$
Here $pr$ and $qs$ are integers, and $qs \ne 0$ because neither $q$ nor $s$ is zero. So $xy$ is rational.

**Sum.** Similarly,
$$x + y = \frac{ps + rq}{qs},$$
where $ps + rq$ and $qs$ are integers and $qs \ne 0$. So $x + y$ is rational.

**Irrationals.** "Irrational" is defined negatively, as "not rational", so there is nothing to unpack: no $p$ and $q$ to calculate with. A direct proof has no raw material. In fact the statement is false: $\sqrt{2}$ and $-\sqrt{2}$ are both irrational, but their sum is 0, which is rational. Statements about irrational numbers are usually proved by contradiction instead (a later lesson).

Note the use of four different letters, and the check that the new denominator is nonzero: both are what a mark scheme looks for.
:::

::: example d2 | A remainder proof and its converse
(a) Prove that if an integer $n$ leaves remainder 2 on division by 5, then $n^2$ leaves remainder 4 on division by 5.
(b) Is the converse true?
(c) Find all possible remainders of $n^2$ on division by 5.
--- solution
(a) Suppose $n$ leaves remainder 2 on division by 5. Then $n = 5k + 2$ for some integer $k$, so
$$n^2 = 25k^2 + 20k + 4 = 5(5k^2 + 4k) + 4.$$
Since $5k^2 + 4k$ is an integer and $0 \le 4 < 5$, the remainder of $n^2$ on division by 5 is 4.

(b) The converse says: if $n^2$ leaves remainder 4 on division by 5, then $n$ leaves remainder 2. This is **false**: $n = 3$ gives $n^2 = 9 = 5 \times 1 + 4$, remainder 4, but $n$ itself leaves remainder 3.

(c) Every integer has one of the forms $5k$, $5k + 1$, $5k + 2$, $5k + 3$, $5k + 4$. Squaring each in turn: $(5k)^2 = 5(5k^2)$, remainder 0; $(5k + 1)^2 = 5(5k^2 + 2k) + 1$, remainder 1; $(5k + 2)^2$ gives remainder 4 (part (a)); $(5k + 3)^2 = 25k^2 + 30k + 9 = 5(5k^2 + 6k + 1) + 4$, remainder 4; $(5k + 4)^2 = 25k^2 + 40k + 16 = 5(5k^2 + 8k + 3) + 1$, remainder 1. So the only possible remainders are **0, 1 and 4**; a perfect square never leaves remainder 2 or 3 on division by 5. (Part (c) is a proof by cases, the subject of the next lesson: five direct proofs, one for each remainder.)
:::

::: example d3 | An inequality with a constraint
Let $a$ and $b$ be positive real numbers with $a + b = 1$.
(a) Prove that $ab \le \frac{1}{4}$.
(b) Hence prove that $\left(1 + \frac{1}{a}\right)\left(1 + \frac{1}{b}\right) \ge 9$, and find when equality holds.
--- solution
(a) For all real $a, b$: $(a - b)^2 \ge 0$, so $a^2 - 2ab + b^2 \ge 0$. Adding $4ab$ to both sides, $a^2 + 2ab + b^2 \ge 4ab$, that is, $(a + b)^2 \ge 4ab$. Since $a + b = 1$, this gives $1 \ge 4ab$, so $ab \le \frac{1}{4}$, with equality if and only if $a = b = \frac{1}{2}$.

(b) Expanding,
$$\left(1 + \frac{1}{a}\right)\left(1 + \frac{1}{b}\right) = 1 + \frac{1}{a} + \frac{1}{b} + \frac{1}{ab} = 1 + \frac{a + b}{ab} + \frac{1}{ab} = 1 + \frac{2}{ab},$$
using $a + b = 1$. Since $0 < ab \le \frac{1}{4}$, we have $\frac{1}{ab} \ge 4$ (taking reciprocals of positive numbers reverses the inequality), so $\frac{2}{ab} \ge 8$. Therefore the product is at least $1 + 8 = 9$.

Equality requires $ab = \frac{1}{4}$, which by (a) happens exactly when $a = b = \frac{1}{2}$. Check: $(1 + 2)(1 + 2) = 9$.

The structure is worth copying: a known fact ($(a - b)^2 \ge 0$), a short chain of valid steps, and an explicit justification ("reciprocals of positive numbers") at the one step where a careless reader might go wrong.
:::

::: example d3 | Writing a surd inequality forwards
Prove, without a calculator, that $\sqrt{2} + \sqrt{6} < \sqrt{15}$. Your proof must not begin by assuming the result.
--- solution
**Discovery (scrap paper, not the proof).** If the result were true, squaring would give $8 + 2\sqrt{12} < 15$, so $4\sqrt{3} < 7$, so $48 < 49$. Now reverse it.

**Proof.** We know $48 < 49$. Both sides are positive, and for positive numbers $u < v$ implies $\sqrt{u} < \sqrt{v}$, so $\sqrt{48} < 7$, that is, $4\sqrt{3} < 7$. Adding 8 gives
$$8 + 4\sqrt{3} < 15.$$
But $(\sqrt{2} + \sqrt{6})^2 = 2 + 2\sqrt{2}\sqrt{6} + 6 = 8 + 2\sqrt{12} = 8 + 4\sqrt{3}$. Hence $(\sqrt{2} + \sqrt{6})^2 < (\sqrt{15})^2$. Since $\sqrt{2} + \sqrt{6}$ and $\sqrt{15}$ are both positive, and for positive numbers $u^2 < v^2$ implies $u < v$, we conclude $\sqrt{2} + \sqrt{6} < \sqrt{15}$. $\square$

The margin is tiny: $(\sqrt{2} + \sqrt{6})^2 \approx 14.93$ against 15. A rough decimal estimate could easily get this wrong, which is exactly why a proof is needed. The positivity checks are not decoration: squaring is only reversible for non-negative quantities.
:::

::: stretch | A prime-looking family that is never prime
(a) Show that $n^4 + 4 = (n^2 + 2n + 2)(n^2 - 2n + 2)$ for all real $n$.
(b) Hence prove that $n^4 + 4$ is composite for every integer $n \ge 2$.
(c) What happens when $n = 1$? Explain why your proof in (b) does not apply.
(d) Use the same completing-the-square idea to factorise $n^4 + 4m^4$, and deduce that $n^4 + 64$ is composite for every positive integer $n$.
--- solution
(a) Write $n^4 + 4 = (n^4 + 4n^2 + 4) - 4n^2 = (n^2 + 2)^2 - (2n)^2$, a difference of two squares, which factorises as $(n^2 + 2 + 2n)(n^2 + 2 - 2n)$. (This is called the Sophie Germain identity.)

(b) Let $n \ge 2$ be an integer. Both factors are integers. The smaller factor is $n^2 - 2n + 2 = (n - 1)^2 + 1$. Since $n \ge 2$, $(n - 1)^2 \ge 1$, so this factor is at least 2. The larger factor $n^2 + 2n + 2$ is bigger still. Each factor is therefore greater than 1, and each is less than $n^4 + 4$ (because the other factor is greater than 1). So $n^4 + 4$ is a product of two integers each strictly between 1 and itself, which by definition means it is composite. For example, $n = 3$ gives $85 = 5 \times 17$.

(c) When $n = 1$, the factors are $1^2 - 2 + 2 = 1$ and $1 + 2 + 2 = 5$, so the factorisation is $5 = 1 \times 5$, and $5$ is prime. The proof in (b) needed the smaller factor to be at least 2, which used $n \ge 2$. This is a good example of why every condition in a hypothesis must be used somewhere: if a proof never uses one of the conditions, either the condition was unnecessary or the proof is wrong.

(d) Complete the square: $n^4 + 4m^4 = (n^4 + 4m^2n^2 + 4m^4) - 4m^2n^2 = (n^2 + 2m^2)^2 - (2mn)^2$, so
$$n^4 + 4m^4 = (n^2 + 2mn + 2m^2)(n^2 - 2mn + 2m^2).$$
Since $64 = 4 \times 2^4$, take $m = 2$: $n^4 + 64 = (n^2 + 4n + 8)(n^2 - 4n + 8)$. The smaller factor is $(n - 2)^2 + 4 \ge 4$ for every integer $n$, and the larger factor exceeds it when $n$ is positive, so both factors are greater than 1 and hence both are less than $n^4 + 64$. So $n^4 + 64$ is composite for every positive integer $n$, including $n = 1$ this time: $65 = 5 \times 13$, and $n = 2$ gives $80 = 4 \times 20$. Compare (c): with $m = 2$ the smaller factor can never fall to 1, so no exception appears.
:::

# Common mistakes
- **Proving by example.** Checking a few values, or many, never proves a "for all" statement. It is evidence, and Paper 2 treats it as invalid.
- **Reusing a letter.** Writing $m = 2k$ and $n = 2k$ for two different even numbers silently assumes $m = n$. Every new number needs a new letter.
- **Adding hidden assumptions when unpacking.** "Two odd numbers" are $2k + 1$ and $2j + 1$, not $2k + 1$ and $2k + 3$ (those are consecutive odd numbers).
- **Assuming the conclusion.** Starting from what you want to prove and reaching a true statement proves nothing. Write forwards, or use only steps you have checked are reversible.
- **Writing $\iff$ out of habit.** Squaring, multiplying by an expression that might be zero, and dividing by an expression of unknown sign are not reversible or not always valid.
- **Forgetting to repack.** Ending at "$n^2 = 4k^2 + 4k + 1$" is not yet a proof that $n^2$ is odd. Show the form $2(\text{integer}) + 1$ and say the bracket is an integer.
- **Dropping conditions.** Forgetting $q \ne 0$ for rationals, $x > 0$ when dividing or taking square roots, or $0 \le r < d$ for remainders.
- **Proving only one direction of an "if and only if".** Two directions, two proofs, unless every step of a single chain is genuinely reversible.

# Exam technique
- Translate every word in the hypothesis and conclusion into its definition before you read the options. Write it in the margin: "odd: $2k+1$".
- For "which is a valid proof", run the three checks in order: starts from the hypothesis, uses an arbitrary element with fresh letters, every step valid. Reject on the first failure and move on.
- For "first error" questions, name the justification of each line silently. The first line with no valid justification is the answer, even if later lines are also wrong.
- Never judge a proof by its conclusion. A true conclusion can come from a broken proof; Paper 2 exploits this deliberately.
- For inequalities, hunt for a square: rewrite (expression) minus (bound) as a square, a sum of squares, or a square over a positive denominator, and test the equality case.
- Budget: Paper 2 gives under four minutes a question. Proof-structure questions are usually quick if you have the checks automated; do not spend long recomputing algebra that the question has already done for you.

# Board notes
- **TMUA**: direct deductive proof is Prf1 in the content specification, alongside proof by cases, contradiction and counterexample. Paper 2 tests it through recognition (valid proof, missing step, ordering, first error) rather than through writing proofs, and expects the standard definitions of even, odd, divisibility and rational number.
- **A level (AQA 7357, Edexcel 9MA0, OCR H240)**: proof by deduction appears in the overarching theme of proof and in Pure topic 1. Students must write proofs, typically of algebraic facts such as "the difference of the squares of consecutive odd numbers is a multiple of 8". A level mark schemes reward the explicit "$= 2(\ldots) + 1$, which is odd" conclusion; TMUA rewards recognising it.
- **Cambridge**: the Part IA Discrete Mathematics course and the interview both assume fluency with direct proof, and push quickly into proofs about sets, functions and algorithms.

# Connections
- **If A then B**: a direct proof is the method of showing an implication is true, by showing the one bad case (A true, B false) can never happen.
- **Proof by cases** (next lesson): several direct proofs, one per case, used when the hypothesis splits naturally (even or odd, positive or negative).
- **Proof by contrapositive**: a direct proof of "if not B then not A", used when the hypothesis gives too little to work with directly.
- **Proof by contradiction**: a direct proof that "not B, together with A" leads to something impossible.
- **Ordering statements into a proof** and **Identifying errors in purported proofs**: both test whether you can see the chain structure studied here.
- **Squaring equations and extra solutions**: the irreversibility of squaring, seen in Section 7, is the root of many false proofs.

# Summary
- A proof is a rigorous, convincing explanation of why a statement is true. Examples never prove a "for all" statement; one counterexample disproves it; one checked example proves a "there exists" statement.
- Direct proof of "if A then B": assume A, unpack with definitions, manipulate, repack into B.
- Work with an arbitrary element and use a fresh letter for each new number.
- Discover in any direction but write forwards. A chain that starts from the conclusion is valid only if every step is a justified $\iff$.
- Inequalities: a real square is at least zero. $a^2 + b^2 \ge 2ab$, $x + \frac{1}{x} \ge 2$ for $x > 0$, and AM-GM all follow, with equality exactly when the square is zero.
- Divisibility: unpack "divides" as "is a multiple of", factor out the divisor, and check remainders lie in $0 \le r < d$.
- "If and only if" needs two directions.

# Sources
- UAT-UK, *TMUA Content Specification*, Section 2 (Prf1: the structure of mathematical proof, including direct deductive proof in the form "Since A, therefore B, ..., therefore Z").
- UAT-UK, *Notes on Logic and Proof*, section "Proof: Direct deductive proofs" (the example "if $x$ is divisible by 3 then $x^2$ is divisible by 9"), read via the STEP Support copy at maths.org.
- Richard Hammack, *Book of Proof* (3rd edition), Chapter 4 "Direct Proof" (4.1 Theorems, 4.2 Definitions, 4.3 Direct Proof).
- Lehman, Leighton and Meyer, *Mathematics for Computer Science* (MIT 6.042J), Chapter 1, section "Proving an Implication".
- AQA 7357 A-level Mathematics specification, Section 3.1 Overarching themes (proof by deduction).
- L. Euler (1772), for the prime-generating polynomial $n^2 + n + 41$; Sophie Germain's identity $a^4 + 4b^4 = (a^2 + 2ab + 2b^2)(a^2 - 2ab + 2b^2)$.

# Retrieval
Q: What are the four movements of a direct proof of "if A then B"?
A: Assume A, unpack it with definitions, manipulate, repack into the words of B and conclude.
Q: How do you write "n is odd" as algebra?
A: n = 2k + 1 for some integer k.
Q: Why is "let m = 2k and n = 2k" a bad start for a proof about two even numbers?
A: Using the same letter forces m = n, so the proof covers only equal numbers. Use m = 2k, n = 2j.
Q: Can examples prove a "for all" statement? A "there exists" statement?
A: Never a "for all" statement (unless every case is checked); yes, one checked example proves a "there exists" statement.
Q: What is the error called when a proof starts from the result and reaches a true statement?
A: Assuming the conclusion (begging the question).
Q: When is squaring both sides of an inequality a reversible step?
A: When both sides are non-negative.
Q: What single fact proves a^2 + b^2 ≥ 2ab, and when is there equality?
A: (a - b)^2 ≥ 0; equality exactly when a = b.
Q: What is the minimum of x + 1/x for x > 0, and where?
A: 2, at x = 1.
Q: If d divides a and d divides b, what else must d divide?
A: Every combination xa + yb with x, y integers (for example a - b).
Q: How many implications must be proved for "A if and only if B"?
A: Two: A ⇒ B and B ⇒ A.
Q: What is the smallest n for which n^2 + n + 41 is not prime?
A: n = 40, giving 1681 = 41^2.

# Questions
::: q mcq d1 id=ddp-01 sec=1 kind=detail
The TMUA content specification describes the form of a direct deductive proof. Which description matches it?
- [ ] "Assume the opposite of what you want, and derive a contradiction."
- [x] "Since A, therefore B, therefore C, ..., therefore Z, which is what we wanted to prove."
- [ ] "Check the statement for enough cases that a pattern is clear."
- [ ] "Prove that if not Z then not A."
- [ ] "Split into cases and prove each one separately."
--- explanation
A direct deductive proof is a forward chain of deductions from what is known to what is wanted. Assuming the opposite is proof by contradiction; "if not Z then not A" is proof by contrapositive; splitting is proof by cases; and checking cases until a pattern appears is not a proof at all.
:::

::: q mcq d1 id=ddp-02 sec=2
A student wants to prove: "for every positive integer $n$, $n^3 - n$ is divisible by 6." She checks $n = 1, 2, \ldots, 100$ by computer and finds it true every time. Which statement is correct?
- [ ] She has proved the statement, because 100 cases is enough to establish a pattern.
- [ ] She has proved the statement for all $n$ up to 1000.
- [x] She has strong evidence but no proof; the statement needs an argument that works for an arbitrary $n$.
- [ ] She has disproved the statement, because she did not check $n = 0$.
- [ ] She has proved the statement, because a computer cannot make errors.
--- explanation
Checking finitely many cases of a statement about infinitely many integers is never a proof: patterns can fail late (for example $n^2 + n + 41$ is prime for $n = 0$ to $39$ and fails at $40$). The statement is in fact true, but that needs a general argument. She has checked only up to 100, not 1000, and not checking $n = 0$ disproves nothing.
:::

::: q mcq d1 id=ddp-03 sec=3 kind=detail
Which of the following statements is **true**, using the standard definitions?
- [ ] 1 is a prime number.
- [ ] 0 is neither even nor odd.
- [x] 7 divides 0.
- [ ] $-3$ leaves remainder $-3$ on division by 5.
- [ ] $\sqrt{2}$ is rational, because $\sqrt{2} = \frac{\sqrt{2}}{1}$.
- [ ] 0 divides 7.
--- explanation
$0 = 0 \times 7$, so 7 divides 0. A prime must be greater than 1. Zero is even ($0 = 2 \times 0$). Remainders lie in $0 \le r < 5$: $-3 = 5 \times (-1) + 2$, so the remainder is 2. A rational number needs an integer numerator and denominator, and $\sqrt{2}$ is not an integer. "0 divides 7" would need $7 = 0 \times k$, impossible.
:::

::: q mcq d1 id=ddp-04 sec=3 kind=detail
Which is the correct definition of "$x$ is rational"?
- [ ] $x = \frac{p}{q}$ for some real numbers $p$ and $q$.
- [ ] $x = \frac{p}{q}$ for some integers $p$ and $q$.
- [x] $x = \frac{p}{q}$ for some integers $p$ and $q$ with $q \ne 0$.
- [ ] $x$ has a terminating decimal expansion.
- [ ] $x = \frac{p}{q}$ for some positive integers $p$ and $q$.
--- explanation
Without "integers", every real number qualifies ($x = \frac{x}{1}$). Without $q \ne 0$, the expression may be meaningless. Rationals can be negative or zero, so "positive" is too strong. $\frac{1}{3}$ is rational but has a recurring, not terminating, decimal.
:::

::: q mcq d1 id=ddp-05 sec=4
A student is writing a direct proof of: "for every integer $n$, if $n$ is odd then $n^2 + 3$ is even." Which is the correct way to begin?
- [ ] "Suppose $n^2 + 3$ is even."
- [ ] "Let $n = 5$."
- [x] "Let $n$ be an odd integer, so $n = 2k + 1$ for some integer $k$."
- [ ] "Suppose $n^2 + 3$ is odd."
- [ ] "Let $n$ be an integer, so $n = 2k$ for some integer $k$."
--- explanation
A direct proof assumes the hypothesis ($n$ odd) and unpacks it. Starting from the conclusion is assuming the conclusion; starting from its negation is the start of a contradiction or contrapositive proof, not a direct one; $n = 5$ is a particular value; and $n = 2k$ describes even integers. (The proof continues: $n^2 + 3 = 4k^2 + 4k + 4 = 2(2k^2 + 2k + 2)$.)
:::

::: q mcq d2 id=ddp-06 sec=5
Consider this argument: "Let $m$ and $n$ be odd integers. Then $m = 2k + 1$ and $n = 2k + 1$ for some integer $k$. So $m - n = 0$. Hence the difference of two odd integers is always 0." Where is the error?
- [ ] In the first sentence: odd integers cannot be subtracted.
- [x] In the second sentence: using the same $k$ for both forces $m = n$.
- [ ] In the third sentence: $(2k + 1) - (2k + 1)$ is not 0.
- [ ] There is no error; the conclusion is just surprising.
- [ ] In the second sentence: odd integers should be written $2k - 1$.
--- explanation
Two arbitrary odd integers need independent letters: $m = 2k + 1$ and $n = 2j + 1$. Then $m - n = 2(k - j)$, which is even, not necessarily 0. Writing odd integers as $2k - 1$ is equally valid, so that is not the error, and the algebra in the third sentence is correct given the faulty second sentence.
:::

::: q mcq d2 id=ddp-07 sec=5 kind=detail
A student unpacks the hypothesis "$a$ and $b$ are odd integers" as "$a = 2k + 1$ and $b = 2k + 3$ for some integer $k$". What has gone wrong?
- [ ] Nothing: this is a correct unpacking.
- [ ] $2k + 3$ is not odd.
- [x] It adds the extra assumption that $a$ and $b$ are consecutive odd integers, so any proof would cover only that case.
- [ ] It forces $a = b$.
- [ ] It assumes $a$ and $b$ are positive.
--- explanation
$2k + 1$ and $2k + 3$ are odd but always differ by exactly 2, so the unpacking covers only consecutive odd pairs. It does not force $a = b$ (that would be the same expression twice), and $k$ may be negative, so positivity is not assumed. The correct unpacking uses two independent letters.
:::

::: q mcq d2 id=ddp-08 sec=6
Suppose the statements "if P then Q" and "if Q then R" are both true. Which of the following **must** be true?
- [ ] If R then P.
- [ ] If not P then not R.
- [x] If not R then not P.
- [ ] If Q then P.
- [ ] P is true.
- [ ] R is true.
--- explanation
By transitivity, "if P then R" is true, and its contrapositive "if not R then not P" is equivalent to it. "If R then P" is the converse and need not hold; "if not P then not R" is the inverse, equivalent to the converse; "if Q then P" is the converse of the first link. Nothing forces P or R to be true on its own: both implications are true vacuously if P and Q are false.
:::

::: q mcq d2 id=ddp-09 sec=7
A student argues: "Suppose $\sqrt{3} + \sqrt{5} < 4$. Squaring, $8 + 2\sqrt{15} < 16$, so $\sqrt{15} < 4$, so $15 < 16$, which is true. Hence $\sqrt{3} + \sqrt{5} < 4$." Which comment is most accurate?
- [ ] The argument is a complete, correct proof as written.
- [ ] The conclusion is false.
- [x] As written it assumes the conclusion, but every step is reversible because all quantities involved are positive, so reversing the chain gives a valid proof.
- [ ] The argument is wrong because you may never square an inequality.
- [ ] The argument is wrong because $\sqrt{15} > 4$.
--- explanation
Starting from the claim and reaching a true statement proves nothing by itself. Here, though, both sides at each stage are positive, so each squaring step is an "if and only if", and the chain can be run forwards from $15 < 16$. The conclusion is true. Squaring an inequality is fine when both sides are non-negative, and $\sqrt{15} \approx 3.87 < 4$.
:::

::: q written d2 id=ddp-10 sec=7 marks=4
Prove, without a calculator and without assuming the result, that $\sqrt{3} + \sqrt{5} < 4$.
--- markscheme
- M1 Computes $(\sqrt{3} + \sqrt{5})^2 = 8 + 2\sqrt{15}$.
- M1 Reduces the comparison to $\sqrt{15} < 4$ (or $15 < 16$), in any order during discovery.
- A1 Writes the argument forwards from a known fact such as $15 < 16$, or writes a chain of $\iff$ steps.
- B1 Justifies reversing each squaring step by noting all quantities are positive.
--- model
Since $15 < 16$ and both are positive, $\sqrt{15} < 4$, so $2\sqrt{15} < 8$ and $8 + 2\sqrt{15} < 16$. Now $(\sqrt{3} + \sqrt{5})^2 = 3 + 2\sqrt{15} + 5 = 8 + 2\sqrt{15}$, so $(\sqrt{3} + \sqrt{5})^2 < 4^2$. Both $\sqrt{3} + \sqrt{5}$ and $4$ are positive, and for positive numbers $u^2 < v^2$ implies $u < v$. Hence $\sqrt{3} + \sqrt{5} < 4$.
--- explanation
This is the forwards version of the discovery chain. The positivity justification is what makes the squaring step reversible; without it, the argument has the same shape as many false proofs.
:::

::: q numeric d1 id=ddp-11 sec=8 answer=6 tol=0
For positive real $x$, what is the smallest possible value of $x + \dfrac{9}{x}$?
--- explanation
Take $a = \sqrt{x}$ and $b = \frac{3}{\sqrt{x}}$ in $a^2 + b^2 \ge 2ab$: $x + \frac{9}{x} \ge 2 \times 3 = 6$, with equality when $\sqrt{x} = \frac{3}{\sqrt{x}}$, that is $x = 3$. Equivalently, $x + \frac{9}{x} - 6 = \frac{(x - 3)^2}{x} \ge 0$.
:::

::: q mcq d2 id=ddp-12 sec=8
A "proof" runs: (1) Let $x$ be a real number with $x^2 > 2x$. (2) Dividing both sides by $x$, $x > 2$. (3) Hence for every real $x$, if $x^2 > 2x$ then $x > 2$. Which is correct?
- [ ] The argument is correct.
- [ ] Line (1) is wrong because $x^2 > 2x$ has no solutions.
- [x] Line (2) is invalid because $x$ might be negative (or zero), and $x = -1$ shows the conclusion is false.
- [ ] Line (2) is invalid only because $x$ might be zero; otherwise it is fine.
- [ ] Line (3) is wrong because it should say "there exists".
--- explanation
Dividing an inequality by $x$ keeps its direction only when $x > 0$. For $x = -1$: $x^2 = 1 > -2 = 2x$, but $x < 2$. In fact $x^2 > 2x \iff x(x - 2) > 0 \iff x < 0$ or $x > 2$. Ruling out $x = 0$ is not enough, because negative $x$ reverses the sign.
:::

::: q written d3 id=ddp-13 sec=8 marks=4
Prove that for all real numbers $a$, $b$ and $c$,
$$a^2 + b^2 + c^2 \ge ab + bc + ca,$$
and state when equality holds.
--- markscheme
- M1 Considers $(a - b)^2 + (b - c)^2 + (c - a)^2 \ge 0$, or uses $a^2 + b^2 \ge 2ab$ three times.
- A1 Expands correctly to $2a^2 + 2b^2 + 2c^2 - 2ab - 2bc - 2ca \ge 0$ (or adds the three inequalities).
- A1 Divides by 2 and rearranges to the required result, with the argument running forwards from a known fact.
- B1 States equality holds if and only if $a = b = c$.
--- model
For all real $a, b, c$, each of $(a - b)^2$, $(b - c)^2$, $(c - a)^2$ is at least 0, so their sum is at least 0:
$$(a - b)^2 + (b - c)^2 + (c - a)^2 = 2a^2 + 2b^2 + 2c^2 - 2ab - 2bc - 2ca \ge 0.$$
Dividing by 2 and rearranging, $a^2 + b^2 + c^2 \ge ab + bc + ca$. Equality holds exactly when all three squares are zero, that is, when $a = b = c$.
--- explanation
The same idea as $a^2 + b^2 \ge 2ab$, applied to all three pairs. Spotting the factor 2 is the key; adding the three two-variable inequalities $a^2 + b^2 \ge 2ab$ (and so on) gives the same result.
:::

::: q numeric d1 id=ddp-14 sec=9 answer=2 tol=0
An integer $n$ leaves remainder 3 on division by 7. What remainder does $n^2$ leave on division by 7?
--- explanation
$n = 7k + 3$, so $n^2 = 49k^2 + 42k + 9 = 7(7k^2 + 6k + 1) + 2$. The remainder is 2, not 9: remainders must lie between 0 and 6.
:::

::: q mcq d2 id=ddp-15 sec=9
Let $d$ be a positive integer that divides both $n$ and $n + 10$ for some integer $n$. Which of the following **must** be true?
- [ ] $d = 10$
- [ ] $d$ divides 5
- [x] $d$ divides 10
- [ ] $d$ is prime
- [ ] $d$ divides $n + 5$
--- explanation
If $d \mid n$ and $d \mid (n + 10)$ then $d$ divides their difference, 10. So $d \in \{1, 2, 5, 10\}$, and each of these is possible (for example $n = 10$ makes every one of them work). $d = 2$ does not divide 5; $d = 1$ and $d = 10$ are not prime; and with $n = 10$, $d = 10$ does not divide $n + 5 = 15$.
:::

::: q written d2 id=ddp-16 sec=9 marks=3
Prove that for all nonzero integers $a$, $b$ and $c$, if $a \mid b$ and $b \mid c$ then $a \mid c$.
--- markscheme
- M1 Unpacks both hypotheses with **different** letters: $b = ka$ and $c = mb$ for integers $k$, $m$.
- A1 Substitutes to obtain $c = (mk)a$.
- A1 States that $mk$ is an integer, so $a \mid c$.
--- model
Suppose $a \mid b$ and $b \mid c$. Then $b = ka$ for some integer $k$, and $c = mb$ for some integer $m$. Substituting, $c = m(ka) = (mk)a$. Since $mk$ is a product of integers, it is an integer, so $a \mid c$.
--- explanation
The mark for different letters is the important one: writing $b = ka$ and $c = kb$ would prove only the special case where the two multipliers are equal.
:::

::: q mcq d2 id=ddp-17 sec=10
A student wants to prove "for every integer $n$, $n^2$ is even if and only if $n$ is even". She shows: if $n = 2k$ then $n^2 = 2(2k^2)$, which is even. What is the status of her work?
- [ ] It is a complete proof.
- [ ] It is wrong, because $2(2k^2)$ is not even.
- [x] It proves only one direction (if $n$ is even then $n^2$ is even); the other direction (if $n^2$ is even then $n$ is even) still needs proof.
- [ ] It proves only that if $n^2$ is even then $n$ is even.
- [ ] It is wrong because "if and only if" statements cannot be proved directly.
--- explanation
"If and only if" needs both implications. Her work starts from $n$ even and reaches $n^2$ even, which is one direction. The other direction is usually proved by contrapositive (if $n$ is odd then $n^2$ is odd).
:::

::: q mcq d2 id=ddp-18 sec=10
Which of the following is a complete proof that "there exists a positive integer $n$ for which $n^2 + n + 41$ is not prime"?
- [ ] Checking that $n^2 + n + 41$ is prime for $n = 1, 2, \ldots, 39$.
- [ ] Noting that most large numbers are not prime.
- [x] Taking $n = 41$: then $n^2 + n + 41 = 41(41 + 1 + 1) = 41 \times 43$, which is not prime.
- [ ] Showing that $n^2 + n + 41$ is odd for every $n$.
- [ ] Assuming $n^2 + n + 41$ is always prime and saying this seems unlikely.
--- explanation
One fully checked example proves an existence statement. For $n = 41$, every term has a factor 41, giving $41 \times 43 = 1763$. ($n = 40$ also works: $1681 = 41^2$.) Primes up to 39 is evidence for the opposite; "most numbers are not prime" and "seems unlikely" are not proofs; and being odd does not stop a number being prime.
:::

::: q mcq d2 id=ddp-19 sec=11
To prove "for every integer $n$, if $n$ is odd then $n^2 - 1$ is divisible by 4", a student writes four statements, not in order:
P: $n^2 - 1 = 4k^2 + 4k = 4(k^2 + k)$.
Q: Let $n$ be odd, so $n = 2k + 1$ for some integer $k$.
R: Since $k^2 + k$ is an integer, $n^2 - 1$ is divisible by 4.
S: Then $n^2 = 4k^2 + 4k + 1$.
What is the correct order?
- [ ] P, Q, S, R
- [ ] Q, P, S, R
- [x] Q, S, P, R
- [ ] S, Q, P, R
- [ ] Q, S, R, P
- [ ] R, P, S, Q
--- explanation
Q assumes and unpacks the hypothesis, so it is first. S squares; P subtracts 1 and factorises, which needs S; R repacks and concludes, so it is last. Any order that does not start with Q uses $k$ before it has been introduced; ending with P leaves the conclusion unstated.
:::

::: q mcq d1 id=ddp-20 sec=11 kind=detail
A purported proof assumes the statement to be proved, deduces from it the true statement $0 = 0$, and concludes that the original statement holds. What is this error called?
- [ ] Affirming the antecedent.
- [ ] Proof by exhaustion.
- [x] Assuming the conclusion (begging the question).
- [ ] Denying the consequent.
- [ ] Proof by contrapositive.
--- explanation
Deducing a true statement from the claim shows only "claim implies true statement", which holds even for false claims (from $1 = -1$, squaring gives $1 = 1$). "Affirming the antecedent" is a name for the valid rule modus ponens, not an error; "denying the consequent" is modus tollens, also valid.
:::

::: q mcq d3 id=ddp-21 sec=11
Here is an argument that, for positive reals $a$ and $b$, $\frac{a}{b} + \frac{b}{a} \ge 2$.
(1) Let $a, b > 0$. (2) $(a - b)^2 \ge 0$. (3) So $a^2 + b^2 \ge 2ab$. (4) Dividing both sides by $ab$, $\frac{a}{b} + \frac{b}{a} \ge 2$. (5) Hence the result holds for all real nonzero $a$ and $b$.
Which is correct?
- [ ] Lines (1) to (5) are all valid.
- [ ] Line (3) is the first invalid line.
- [ ] Line (4) is the first invalid line, because division by $ab$ is never allowed in an inequality.
- [x] Lines (1) to (4) are valid, but (5) is invalid: the proof used $ab > 0$, and for example $a = 1$, $b = -1$ gives $-2$.
- [ ] Line (2) is invalid because $(a - b)^2$ can be negative.
--- explanation
Since $a, b > 0$, $ab > 0$, so dividing by $ab$ keeps the inequality's direction: line (4) is valid. Line (5) extends the result beyond the hypothesis that was used; with $a = 1$, $b = -1$ the expression is $-1 + -1 = -2 < 2$. A proof only proves what its hypotheses support.
:::

::: q numeric d2 id=ddp-22 sec=8 kind=detail answer=9 tol=0
In the worked example with positive $a$, $b$ and $a + b = 1$, the product $\left(1 + \frac{1}{a}\right)\left(1 + \frac{1}{b}\right)$ was shown to have a minimum value. What is that minimum?
--- explanation
The product simplifies to $1 + \frac{2}{ab}$, and $ab \le \frac{1}{4}$, so it is at least $1 + 8 = 9$, attained at $a = b = \frac{1}{2}$.
:::

::: q mcq d3 id=ddp-23 sec=9 kind=detail
Using the identity $n^4 + 4 = (n^2 + 2n + 2)(n^2 - 2n + 2)$, which of the following is the factorisation of $5^4 + 4 = 629$ it gives?
- [ ] $629 = 1 \times 629$
- [ ] $629 = 13 \times 49$
- [x] $629 = 17 \times 37$
- [ ] $629 = 19 \times 33$
- [ ] $629$ is prime
--- explanation
With $n = 5$: $n^2 - 2n + 2 = 25 - 10 + 2 = 17$ and $n^2 + 2n + 2 = 25 + 10 + 2 = 37$, and $17 \times 37 = 629$. The other products are $13 \times 49 = 637$ and $19 \times 33 = 627$. The identity shows $n^4 + 4$ is composite for every $n \ge 2$.
:::
