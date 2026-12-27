---
id: tmua.paper-2-the-logic-of-arguments.negating-quantified-statements
title: Negating quantified statements
version: 1
updated: 2026-12-27
minutes: 100
---
# Objectives
- Negate any statement containing "for all", "for some" or "there exists", and justify the rules rather than just memorising them.
- Negate the condition inside a quantifier correctly, including inequalities, "and", "or" and "if ... then".
- Negate restricted statements such as "every A is B", "some A is B" and "no A is B", and distinguish "not all" from "none".
- Keep the domain unchanged when negating, and handle restricted variables such as "for all $x > 0$".
- Push "not" through two or more quantifiers, swapping each one and negating the condition at the end.
- Negate definitions (bounded, increasing, periodic, onto) and use negations to plan disproofs and proofs by contradiction.
- Recognise and solve every TMUA question type built on this, including "which is the negation of ...?".

# Prerequisites
- The meaning of "for all", "for some" (at least one) and "there exists", and how to prove and disprove each (the lesson *For all, for some, there exists*).
- Reading statements with two quantifiers left to right (the lesson *Order of quantifiers*).
- Negating "and", "or" and "if ... then": De Morgan's laws and "not (if A then B)" being "A and not B" (the lesson *Negating compound statements*).

# Why negating quantifiers is examined
The TMUA content specification has a short item, Arg4, which says candidates should be able to **negate** statements that use any of the terms in the logic of arguments. The quantifiers "for all", "for some" and "there exists" are on that list. On Paper 2 this appears directly, in questions such as "Which of the following is the negation of the statement ...?", and indirectly, every time you are asked for a counterexample, to judge a proof by contradiction, or to decide which of two statements is true.

Why does it matter so much? Because **every** disproof is a proof of a negation. To show that a claim is false, you prove its negation is true. If you negate wrongly, you prove the wrong thing. And every proof by contradiction begins "suppose, for contradiction, that ...", followed by the negation of what you want: get that negation wrong and the whole proof collapses.

There is a second reason. Negation is the place where English and mathematics disagree most sharply. "All that glitters is not gold" does not mean what a literal reading says. "Everybody didn't come" is ambiguous. Mathematicians need a mechanical procedure that gives the right answer every time, regardless of how a sentence sounds, and this lesson gives you one.

Pause and predict: what is the negation of "every student in the class has a phone"? Write it down before reading on. Is it "no student has a phone"?

# What a negation must do
The **negation** of a statement S is the statement "it is not the case that S", usually written "not S". Its defining property is simple:

> not S is **true** exactly when S is **false**, and **false** exactly when S is **true**.

So a statement and its negation can never be true together, and can never be false together. Exactly one of them is true. This gives you a test for any proposed negation: check whether the original and the proposal could both be true in some situation, or both false. If either can happen, the proposal is not the negation.

Apply the test to the prediction. S: "every student has a phone". Proposal: "no student has a phone". Imagine a class where half the students have phones. Then S is false (not everyone has one) and the proposal is false too (some do). Both false at once, so the proposal **fails** the test. The correct negation is

> **Not every student has a phone**, which means **at least one student does not have a phone**.

This is true in the half-and-half class, as it must be, since S is false there.

The statement "no student has a phone" is called the **contrary** of S. It is a much stronger claim than the negation: it is one particular way for S to fail, but not the only way. Contraries are the most common wrong answer on TMUA negation questions. "Not all" is never "none".

Over a finite domain you can check this with a truth table. With three students, write $p_1$ for "student 1 has a phone", and so on. Then "every student has a phone" is $p_1$ and $p_2$ and $p_3$.

::: viz truthtable vars=p1,p2,p3 quiz=yes | Column 1 is the negation of "every student has a phone", written directly. Column 2 is "at least one student lacks a phone". Column 3 is "no student has a phone". Fill in all three, then check. Columns 1 and 2 should agree in every row; column 3 should disagree with them in six rows.
not (p1 and p2 and p3)
(not p1) or (not p2) or (not p3)
(not p1) and (not p2) and (not p3)
:::

# Negating "for all"
A "for all" statement claims that some condition P($x$) holds for **every** $x$ in the domain. It fails exactly when there is **at least one** $x$ for which P($x$) fails. So:

$$\text{not}\big(\text{for all } x,\ \mathrm{P}(x)\big) \quad\equiv\quad \text{there exists } x \text{ such that not } \mathrm{P}(x).$$

The *Notes on Logic and Proof* put it as "not-(for all statement) is equivalent to (there exists) not-statement".

**Why it is true, in three ways.**

1. **Directly.** "For all $x$, P($x$)" is false precisely when it is not the case that every $x$ works, that is, when some $x$ does not work. Such an $x$ is exactly a counterexample. So the negation of a "for all" statement is the claim that a counterexample exists.
2. **As a long "and".** Over a finite domain $\{1, 2, \dots, n\}$, "for all $x$, P($x$)" is P(1) and P(2) and ... and P($n$). By De Morgan's law, its negation is not P(1) or not P(2) or ... or not P($n$), which is "there exists $x$ such that not P($x$)". The truth table above is this argument for $n = 3$.
3. **As a game.** In the game reading, "for all $x$" is a move by the challenger. The negation swaps the roles of the players: whoever was trying to make S true is now trying to make "not S" true. The challenger's move becomes your move, so "for all" becomes "there exists", and the winning condition flips from P to not P.

The *Notes* give the example N1: "it is not the case that for all real $x$, $x^2 > 6$" is equivalent to "there exists a real $x$ such that $x^2 \le 6$". Notice two things. The quantifier changed from "for all" to "there exists". And the condition $x^2 > 6$ became $x^2 \le 6$, **not** $x^2 < 6$: the negation of "greater than" is "less than or equal to". In this case the negation is true (take $x = 0$), so the original statement is false.

Pause and predict: negate "for all real $x$, $x^2 + 1 > 2x$". Which is true, the statement or its negation? (The negation is "there exists real $x$ with $x^2 + 1 \le 2x$". Since $x^2 + 1 - 2x = (x - 1)^2$, this holds exactly at $x = 1$, so the negation is true and the original is false, with $x = 1$ the only counterexample.)

# Negating "there exists"
A "there exists" statement claims that **at least one** $x$ in the domain satisfies P($x$). It fails exactly when **no** $x$ satisfies P($x$), that is, when **every** $x$ fails P. So:

$$\text{not}\big(\text{there exists } x \text{ such that } \mathrm{P}(x)\big) \quad\equiv\quad \text{for all } x,\ \text{not } \mathrm{P}(x).$$

In the words of the *Notes*: "not-(there exists statement) is equivalent to (for all) not-statement". Their example N2: "it is not the case that there exists a real $x$ such that $x^2 < 0$" is equivalent to "for all real $x$, $x^2 \ge 0$". Here the negation is the true statement.

The same three justifications work. Over a finite domain, "there exists $x$ with P($x$)" is a long "or", and De Morgan turns its negation into a long "and" of negations. In the game, your move ("there exists") becomes the challenger's move ("for all").

Because the two rules are each other's mirror image, you can remember them as one:

> To negate a quantified statement, **swap the quantifier** ("for all" and "there exists" change places) and **negate the condition**.

In symbols, which are not required for the TMUA but are a useful shorthand, "not $\forall$" is "$\exists$ not", and "not $\exists$" is "$\forall$ not".

This has an important consequence for proof. To **disprove** a "there exists" statement, you must prove a "for all" statement: that **every** element fails. One example is never enough. To show "there is no integer $n$ with $n^2 = 2$", you need an argument covering all integers, for instance: if $|n| \le 1$ then $n^2 \le 1 < 2$, and if $|n| \ge 2$ then $n^2 \ge 4 > 2$.

# Negating the condition
Swapping the quantifier is the easy half. Most marks are lost in the second half, negating the condition correctly. Use the rules from the earlier lessons on negation:

| Condition | Its negation |
|---|---|
| $x > a$ | $x \le a$ |
| $x \ge a$ | $x < a$ |
| $x = a$ | $x \ne a$ |
| $a < x < b$ | $x \le a$ **or** $x \ge b$ |
| A **and** B | (not A) **or** (not B) |
| A **or** B | (not A) **and** (not B) |
| **if** A **then** B | A **and** not B |
| A **if and only if** B | (A and not B) **or** (B and not A) |

The most important line is the implication. Many quantified statements have the form "for all $x$, if A($x$) then B($x$)". Negating:

$$\text{not}\big(\text{for all } x,\ \text{if A}(x) \text{ then B}(x)\big) \equiv \text{there exists } x \text{ such that not}\big(\text{if A}(x) \text{ then B}(x)\big) \equiv \text{there exists } x \text{ such that A}(x) \text{ and not B}(x).$$

The negation of a general implication is "there is an $x$ satisfying the hypothesis but not the conclusion", which is exactly a counterexample. It is **not** an "if" statement any more, and in particular it is not "for all $x$, if A($x$) then not B($x$)", which can be true at the same time as the original (for instance when nothing satisfies A).

Example: negate "for all real $x$, if $x > 2$ then $x^2 > 6$". The negation is "there exists a real $x$ such that $x > 2$ and $x^2 \le 6$". Is it true? We need $2 < x \le \sqrt6 \approx 2.449$. Take $x = 2.2$: then $x^2 = 4.84 \le 6$. So the negation is true and the original statement is false.

::: viz numberline from=0 to=5 int=no x=3.5 | "For all real x, if $x > 2$ then $x^2 > 6$." Its negation says some x has $x > 2$ and $x^2 \le 6$. Drag x into the narrow band just above 2 (it ends at $\sqrt6 \approx 2.45$) to find a witness for the negation: there the verdict turns red.
A: x > 2
B: x^2 > 6
:::

Notice what the negation did **not** do: it did not change "$x > 2$" into "$x \le 2$". The hypothesis of an implication is not negated when you negate the implication. Only the conclusion is.

A compound condition with "and" or "or" needs De Morgan. "There exists an integer $n$ such that $n$ is even and $n$ is prime" has negation "for all integers $n$, $n$ is not even **or** $n$ is not prime", that is, "every integer is odd or not prime". (The original is true, with $n = 2$, so this negation is false: 2 is neither odd nor non-prime.)

# Every, some and none
Much of Paper 2 is written in the language of **restricted** quantifiers: "every A is B", "some A is B", "no A is B". Translate each to standard form, negate, and translate back.

- "Every A is B" means "for all $x$, if $x$ is A then $x$ is B". Negation: "there exists $x$ such that $x$ is A and $x$ is not B", that is, **"some A is not B"**.
- "Some A is B" means "there exists $x$ such that $x$ is A and $x$ is B". Negation: "for all $x$, $x$ is not A or $x$ is not B", which is "for all $x$, if $x$ is A then $x$ is not B", that is, **"no A is B"**.
- "No A is B" means "for all $x$, if $x$ is A then $x$ is not B". Negation: "there exists $x$ such that $x$ is A and $x$ is B", that is, **"some A is B"**.
- "Some A is not B" has negation "every A is B".

So the four statements form two pairs of negations:

| Statement | Negation |
|---|---|
| Every A is B | Some A is not B |
| No A is B | Some A is B |

The pairs "every A is B" with "no A is B", and "some A is B" with "some A is not B", are **not** negations. The first pair can both be false (if A has some members in B and some outside), and the second pair can both be true (for the same reason). Traditional logic calls this arrangement the **square of opposition**, and it has been taught since Aristotle precisely because people get it wrong.

The pictures make this clear. "Every A is B" says the region "A and not B" is **empty**. Its negation says that region has **at least one member**.

::: viz venn | A is the multiples of 4, B is the multiples of 8. "Every A is B" says the region inside A but outside B is empty. Its negation, "some multiple of 4 is not a multiple of 8", says that region has a member. Shade it, then check, and name a number in it (4 and 12 both work).
A: multiples of 4
B: multiples of 8
check: A and not B
:::

Two cautions. First, "some" means "at least one", so "some A is not B" is true even if only one A fails to be B. Second, these rules apply equally when A or B is a complicated condition: "every prime greater than 2 is odd" has negation "some prime greater than 2 is even" (which is false, so the original is true).

# The domain stays the same
When you negate a quantified statement, the **domain does not change**. If the original says "for all real $x$", the negation says "there exists a **real** $x$". It does not say "there exists a non-real $x$", nor does it switch to integers.

This matters most when the domain is written as a **restriction on the variable**. Consider

$$\text{for all } x > 0,\ \sqrt{x} < x.$$

Read it as "for all real $x$ with $x > 0$, $\sqrt x < x$". The restriction "$x > 0$" is part of the domain, so it stays:

$$\text{negation:}\quad \text{there exists } x > 0 \text{ such that } \sqrt{x} \ge x.$$

It is **not** "there exists $x \le 0$ such that ...". Here the negation is true: $x = \tfrac14$ gives $\sqrt{x} = \tfrac12 \ge \tfrac14$. (So is $x = 1$, where $\sqrt1 = 1 \ge 1$.)

This is the same as the implication rule in disguise. "For all $x > 0$, P($x$)" is shorthand for "for all real $x$, if $x > 0$ then P($x$)", whose negation is "there exists real $x$ such that $x > 0$ and not P($x$)", that is, "there exists $x > 0$ with not P($x$)". The restriction behaves like a hypothesis, and hypotheses are not negated.

The same goes for "there exists": "there exists $n \ge 1$ such that $2^n < n$" has negation "for all $n \ge 1$, $2^n \ge n$". The restriction $n \ge 1$ is untouched.

A useful habit: **underline the domain** (including any restriction on the variable) before negating, and copy it unchanged into the negation.

# Two or more quantifiers
Statements with several quantifiers are negated by pushing "not" inwards **one quantifier at a time**, swapping each quantifier as it passes, and negating the condition when "not" reaches it. The order of the quantifiers is kept.

::: viz steps | Pushing "not" through two quantifiers, one at a time. Before each step, predict the next line. Notice that the order of $x$ and $y$ never changes; only the kinds of quantifier swap.
Start with: not (for all $x$, there exists $y$ such that P($x$, $y$)).
--- step
Treat "there exists $y$ such that P($x$, $y$)" as a single condition Q($x$). The statement is not (for all $x$, Q($x$)), so it becomes: there exists $x$ such that not Q($x$).
--- step
Substitute back: there exists $x$ such that not (there exists $y$ such that P($x$, $y$)).
--- step
Negate the inner "there exists": there exists $x$ such that for all $y$, not P($x$, $y$).
--- step
Finally negate the condition P. For example, if P($x$, $y$) is "$y > x$", the result is: there exists $x$ such that for all $y$, $y \le x$. In words: there is a largest element.
:::

The general rule:

$$\text{not}\big(\forall x\ \exists y\ \mathrm{P}\big) \equiv \exists x\ \forall y\ \text{not P}, \qquad \text{not}\big(\exists x\ \forall y\ \mathrm{P}\big) \equiv \forall x\ \exists y\ \text{not P}.$$

And for three: $\text{not}(\forall a\ \exists b\ \forall c\ \mathrm{P}) \equiv \exists a\ \forall b\ \exists c\ \text{not P}$. Every quantifier flips; the order stays; the condition is negated once, at the end.

**The game makes it obvious.** Negating swaps the roles of the two players. The moves happen in the same order, but every move that was the challenger's is now yours and every move that was yours is now the challenger's. The winning condition flips. So "for all $x$ there exists $y$ with $y > x$" (you can always beat the challenger's $x$) has negation "there exists $x$ such that for all $y$, $y \le x$" (there is an $x$ that no $y$ can beat).

A frequent error is to flip the quantifiers **and** swap their order, or to flip only the first. Is "not ($\forall x\ \exists y$, P)" the same as "$\exists y\ \forall x$, not P", with the order swapped? No, and a small grid proves it. Take $x$ and $y$ in $\{1, 2\}$, with P true only at $(1, 1)$ and $(2, 1)$ (column 1 full, column 2 empty).

- The original, "for all $x$ there exists $y$ with P", is **true**: both rows have a tick, in column 1.
- The correct negation, "there exists $x$ such that for all $y$, not P", is **false**, as it must be: no row is empty.
- The swapped version, "there exists $y$ such that for all $x$, not P", is **true**, with $y = 2$: column 2 is empty.

The original and the swapped version are true together, so the swapped version cannot be its negation. Be warned that in many particular cases (for instance P being "$y > x$" on the reals) a wrong negation happens to have the right truth value. A negation must be right **in every case**, which is why you need the rule, not a few checks.

Here is a real example of where this matters, one you will meet at university. A sequence $a_n$ **tends to** $L$ if for every $\varepsilon > 0$ there exists $N$ such that for all $n > N$, $|a_n - L| < \varepsilon$. Its negation, "$a_n$ does not tend to $L$", is: there exists $\varepsilon > 0$ such that for all $N$ there exists $n > N$ with $|a_n - L| \ge \varepsilon$. In words: some fixed distance $\varepsilon$ is exceeded again and again, however far along the sequence you go. You do not need limits for the TMUA, but the mechanical procedure gives you the correct negation instantly, and it is the same procedure.

# Negating definitions
Many mathematical properties are defined by quantified statements. Negating the definition tells you exactly what you must find to show that a property **fails**. This is one of the most useful skills in the topic.

**Bounded above.** $f$ is bounded above if there exists $M$ such that for all $x$, $f(x) \le M$. Negation: for all $M$ there exists $x$ such that $f(x) > M$. So to show $f(x) = x^2$ is not bounded above, take any $M$ and produce an $x$ with $x^2 > M$: for instance $x = |M| + 1$, since then $x^2 \ge x > |M| \ge M$.

**Periodic.** $f$ is periodic if there exists $p > 0$ such that for all $x$, $f(x + p) = f(x)$. Negation: for all $p > 0$ there exists $x$ such that $f(x + p) \ne f(x)$. (The restriction $p > 0$ stays.) To show $f(x) = x^2$ is not periodic: given any $p > 0$, take $x = 0$; then $f(p) = p^2 \ne 0 = f(0)$.

**Increasing.** $f$ is (strictly) increasing if for all $a$ and $b$, if $a < b$ then $f(a) < f(b)$. Negation: there exist $a$ and $b$ such that $a < b$ and $f(a) \ge f(b)$. So a single pair of points going "the wrong way" is enough.

::: viz plot x=-3:3 y=-8:8 | Move a. The statement "f is increasing" fails exactly when you can find two points $x_1 < x_2$ with $f(x_1) \ge f(x_2)$. Set a = -3 and compare $f(-1) = 2$ with $f(1) = -2$. Then move a up to 0 or above and try to find such a pair: you cannot.
y = x^3 + a*x
param a = -3 [-4, 4]
:::

For $f(x) = x^3 + ax$, when $a < 0$ the curve has a dip, and $x_1 = -\sqrt{-a/3}$, $x_2 = \sqrt{-a/3}$ (the turning points) form such a pair. With $a = -3$ these are $-1$ and $1$, where $f(-1) = -1 + 3 = 2$ and $f(1) = 1 - 3 = -2$. When $a \ge 0$ the function is increasing, because for $x_1 < x_2$,
$$f(x_2) - f(x_1) = (x_2 - x_1)\big(x_1^2 + x_1x_2 + x_2^2 + a\big),$$
and $x_1^2 + x_1x_2 + x_2^2 = \left(x_1 + \tfrac{x_2}{2}\right)^2 + \tfrac34 x_2^2 > 0$ when $x_1 \ne x_2$.

**Prime.** An integer $n > 1$ is prime if for all integers $d$ with $1 < d < n$, $d$ does not divide $n$. Negation (for $n > 1$): there exists an integer $d$ with $1 < d < n$ such that $d$ divides $n$. That is the definition of composite, as it should be.

**Onto.** A function $f$ from $A$ to $B$ is onto if for all $b$ in $B$ there exists $a$ in $A$ with $f(a) = b$. Negation: there exists $b$ in $B$ such that for all $a$ in $A$, $f(a) \ne b$: some value is missed.

In each case, the negation is a **recipe** for a disproof: it tells you which quantities you get to choose and which you must handle in general.

# Negation in English
English negation is slippery. Here are the patterns that cause trouble, with their mathematical meanings.

- "**Not all** A are B" means "some A is not B". This is the negation of "all A are B".
- "**All** A are **not** B" is ambiguous. It can mean "no A is B" or "not all A are B". "All that glitters is not gold" is meant in the second sense (not everything that glitters is gold), while "all the students are not here yet" could be either. TMUA questions avoid this construction, and so should you: if you meet it, decide the intended meaning and rewrite it in standard form.
- "**None** of the A are B" and "**no** A is B" mean "for all $x$, if $x$ is A then $x$ is not B".
- "**Not every**", "**not always**", "**it is not true that every**" all mean "there exists ... not".
- "**Never**" is "for all times, not": "$f(x)$ is never 0" means "for all $x$, $f(x) \ne 0$", whose negation is "there exists $x$ with $f(x) = 0$".
- "**At least one**" and "**at most one**" are partners in a different way. The negation of "at least one A is B" is "no A is B". The negation of "at most one A is B" is "at least two A are B".

When an English sentence feels ambiguous, translate it into standard form **first** ("for all ... if ... then ...", "there exists ... such that ... and ..."), negate mechanically, and only then translate back if a question asks for English.

Also notice that the negation of an English sentence often sounds odd. The negation of "every positive integer has a prime factor less than 100" is "some positive integer has no prime factor less than 100", and the negation of "there is a day this week when it does not rain" is "it rains every day this week". If your negation sounds natural but means something else, it is wrong; if it sounds stilted but passes the test, it is right.

# Negation in proof
Negation is the engine of two proof methods.

**Disproof.** To disprove S, prove not S. So:

- To disprove "for all $x$, P($x$)", prove "there exists $x$ such that not P($x$)": find **one** counterexample and check it.
- To disprove "there exists $x$ such that P($x$)", prove "for all $x$, not P($x$)": give a **general argument** that no $x$ works.
- To disprove "for all $x$ there exists $y$, P", prove "there exists $x$ such that for all $y$, not P": find one awkward $x$ and then argue that **every** $y$ fails for it.

Each one follows directly from the rules. TMUA questions often ask "which of the following would show that the statement is false?", and the answer is always a statement that implies the negation.

**Proof by contradiction.** To prove S, assume not S and derive something impossible. The assumption is the negation, so it must be correct. For example, to prove "there is no largest even integer", which is the negation of "there exists an even integer $n$ such that for all even integers $m$, $m \le n$", we could either prove directly that for all even $n$ there exists an even $m$ with $m > n$ (take $m = n + 2$), or assume there is a largest even integer $n$ and observe that $n + 2$ is even and larger, a contradiction. Both routes rest on negating the statement correctly.

**Checking a proof.** A favourite Paper 2 question shows a "proof" and asks where the error is. A common error is a wrongly negated assumption at the start of a proof by contradiction, such as assuming "every $x$ fails" when the negation only gives "some $x$ fails". When you check a proof by contradiction, write down the correct negation yourself and compare.

# How TMUA tests this, and a method for each type
**Type 1: "Which of the following is the negation of S?"** Method: underline the domain; write S in standard form with quantifiers at the front; swap each quantifier in turn, keeping the order; negate the condition with the table (watch $>$ becoming $\le$, "and" becoming "or", and "if A then B" becoming "A and not B"). Then find the option that matches. Expect tempting wrong options: the contrary ("none" for "not all"), a quantifier swapped in the wrong place, the hypothesis negated, a strict inequality kept strict, or the domain changed.

**Type 2: "Which of these, if true, would show that S is false?"** Work out not S. Any option that **implies** not S is a correct answer, even if it is stronger than not S. For example, for S: "every prime is odd", the fact "2 is an even prime" shows S is false.

**Type 3: "Exactly one of S and T is true; which?"** If T is the negation of S, then exactly one of them is true, and you can decide by checking whichever is easier. A "there exists" side is usually easiest: look for a witness.

**Type 4: negation of a definition.** "Which of these means that $f$ is not periodic?" Write the definition in standard form, then negate as in Type 1.

**Type 5: English.** Translate to standard form before negating, and be suspicious of options that sound natural.

**Type 6: errors in proofs.** Check that every "suppose not" is the correct negation, and that every counterexample really satisfies the hypothesis.

Finally, use the defining test as a check on any answer: a statement and its negation can never be true together, and can never be false together. Think of one simple situation in which the proposed negation and the original have the same truth value; if you can, the proposal is wrong.

# Worked examples
::: example d1 | Four single-quantifier negations
Write down the negation of each statement, and say which of the statement and its negation is true.

(a) For all real $x$, $x^2 \ge x$.
(b) There exists an integer $n$ such that $n^2 = n + 1$.
(c) For all positive integers $n$, $n^2 + n$ is even.
(d) There exists a real $x$ such that $x^2 + 4 < 4x$.
--- solution
(a) Negation: there exists a real $x$ such that $x^2 < x$. The **negation is true**: $x = \tfrac12$ gives $\tfrac14 < \tfrac12$.

(b) Negation: for all integers $n$, $n^2 \ne n + 1$. The **negation is true**: $n^2 - n - 1 = 0$ has roots $\tfrac{1 \pm \sqrt5}{2}$, which are not integers. (Alternatively: $n^2 - n = n(n - 1)$ is a product of consecutive integers, so is even, and cannot equal the odd number 1.)

(c) Negation: there exists a positive integer $n$ such that $n^2 + n$ is odd. The **statement is true**: $n^2 + n = n(n + 1)$ is a product of two consecutive integers, one of which is even.

(d) Negation: for all real $x$, $x^2 + 4 \ge 4x$. The **negation is true**: $x^2 - 4x + 4 = (x - 2)^2 \ge 0$ for every real $x$.

In each case the strict inequality became non-strict (or the reverse) and the quantifier swapped. Note in (d) that $x = 2$ gives equality, which is why the original strict "$<$" fails everywhere.
:::

::: example d2 | Every, some and none
Write the negation of each statement in good English, and decide whether the original is true.

(a) Every multiple of 4 is a multiple of 8.
(b) No perfect square ends in the digit 7.
(c) Some prime greater than 2 is even.
--- solution
(a) Negation: **some multiple of 4 is not a multiple of 8.** This is true (4 itself, or 12), so the original is **false**.

(b) In standard form, the original is "for all integers $n$, $n^2$ does not end in 7". Negation: **some perfect square ends in the digit 7**, or "there exists an integer $n$ such that $n^2$ ends in 7". The last digit of $n^2$ depends only on the last digit of $n$, and the squares of $0, 1, \dots, 9$ end in $0, 1, 4, 9, 6, 5, 6, 9, 4, 1$. So squares end only in 0, 1, 4, 5, 6 or 9, never 7. The original is **true**.

(c) Negation: **no prime greater than 2 is even**, or equivalently "every prime greater than 2 is odd". This is true, because an even number greater than 2 has 2 as a factor other than 1 and itself. So the original is **false**.

Notice in (c) that the restriction "greater than 2" stays in the negation: it is part of the domain. "No prime is even" would be a different (and false) statement.
:::

::: example d2 | Two quantifiers
Negate each statement, putting "not" as far inside as possible, and decide which of the statement and its negation is true. All variables are real.

(a) There exists $x$ such that for all $y$, $x + y > 0$.
(b) For all $x$ there exists $y$ such that $xy > 1$.
--- solution
(a) Negation: for all $x$ there exists $y$ such that $x + y \le 0$. This is **true**: given $x$, take $y = -x$, so that $x + y = 0 \le 0$. So the original is false.

(b) Negation: there exists $x$ such that for all $y$, $xy \le 1$. This is **true**: take $x = 0$; then $xy = 0 \le 1$ for every $y$. So the original is false.

In both, the order of $x$ and $y$ stayed the same, each quantifier swapped, and "$>$" became "$\le$". In (b), the negation needs an argument covering **all** $y$ for the chosen $x$, which the special value $x = 0$ makes easy.
:::

::: example d3 | Is it increasing?
Recall that $f$ is increasing if for all real $a$ and $b$, if $a < b$ then $f(a) < f(b)$.

(a) Write down, without using the word "not", what it means for $f$ to fail to be increasing.
(b) Show that $f(x) = x^3 - 3x$ is not increasing.
(c) A student checks $a = 2$, $b = 3$ and finds $f(2) < f(3)$. Explain why this pair settles nothing.
--- solution
(a) Negate: "for all $a$, $b$, if $a < b$ then $f(a) < f(b)$" becomes "there exist real $a$ and $b$ such that $a < b$ and $f(a) \ge f(b)$". The hypothesis $a < b$ is kept; only the conclusion is negated.

(b) Take $a = -1$ and $b = 1$. Then $a < b$, and $f(-1) = -1 + 3 = 2$, $f(1) = 1 - 3 = -2$, so $f(a) = 2 \ge -2 = f(b)$. So $f$ is not increasing.

(c) Here $f(2) = 8 - 6 = 2$ and $f(3) = 27 - 9 = 18$, so $f(2) < f(3)$: this pair agrees with "increasing". But it is not a witness to the negation, because a witness needs $f(a) \ge f(b)$. Nor does it prove that $f$ is increasing, because that is a "for all" statement and no number of agreeing examples proves it. To show $f$ is not increasing you need one pair going the wrong way, such as $(-1, 1)$, or $(0, 1)$, since $f(0) = 0 \ge -2 = f(1)$. To show a function is increasing you need a general argument.
:::

::: example d3 | Which is the negation?
Let S be the statement: "For every positive integer $n$, there is a prime $p$ such that $n < p \le 2n$."
Which of the following is the negation of S?

A. For every positive integer $n$, there is no prime $p$ such that $n < p \le 2n$.
B. There is a positive integer $n$ such that, for every prime $p$, $p \le n$ or $p > 2n$.
C. There is a positive integer $n$ such that, for every prime $p$, $p \le n$ and $p > 2n$.
D. There is a prime $p$ such that, for every positive integer $n$, $p \le n$ or $p > 2n$.
E. For every positive integer $n$, there is a prime $p$ such that $p \le n$ or $p > 2n$.
--- solution
S in standard form: for all positive integers $n$, there exists a prime $p$ such that ($n < p$ and $p \le 2n$).

Swap the quantifiers in order: there exists a positive integer $n$ such that for all primes $p$, not ($n < p$ and $p \le 2n$).

Negate the condition with De Morgan: not ($n < p$) or not ($p \le 2n$), that is, $p \le n$ or $p > 2n$.

So the negation is **B**. In words: some $n$ has no prime strictly above it and at most $2n$.

Why the others are wrong. A is the contrary: it says the property fails for **every** $n$, far more than the negation needs. C uses "and" where De Morgan requires "or"; since no $p$ can satisfy $p \le n$ and $p > 2n$ (for $n \ge 1$), C is false for trivial reasons. D swaps the order of the quantifiers. E negates the condition but keeps both quantifiers, so it is not a negation at all; it is also easily true, since for any $n$ a prime $p > 2n$ exists, and a statement that can be true together with S cannot be its negation.

As a matter of interest, S is a true theorem (Bertrand's postulate), so B is false. Checking it for $n$ up to 2000 by computer confirms it, though of course checking examples is not a proof.
:::

::: stretch | Bounded, and by how much?
Let $g(x) = \dfrac{x}{1 + x^2}$ for real $x$.

(a) Write down the negation of "$g$ is bounded above", that is, of "there exists a real $M$ such that for all real $x$, $g(x) \le M$". Decide which of the statement and its negation is true, with proof.
(b) Prove that $M = \tfrac12$ is the least possible upper bound: show that $g(x) \le \tfrac12$ for all $x$, and that for every $M < \tfrac12$ the statement "for all $x$, $g(x) \le M$" is false.
(c) Write down the negation of the statement in (b) "for every $M < \tfrac12$ there exists $x$ such that $g(x) > M$", and explain directly why it is false.
--- solution
(a) Negation: for every real $M$ there exists a real $x$ such that $g(x) > M$. The **statement is true**, with $M = \tfrac12$, as part (b) proves. So the negation is false.

(b) For every real $x$, $(x - 1)^2 \ge 0$, so $x^2 + 1 \ge 2x$. Since $1 + x^2 > 0$, dividing gives $\dfrac{x}{1 + x^2} \le \dfrac12$. So $g(x) \le \tfrac12$ for all $x$.

Now let $M < \tfrac12$. The negation of "for all $x$, $g(x) \le M$" is "there exists $x$ with $g(x) > M$". Take $x = 1$: $g(1) = \tfrac12 > M$. So "for all $x$, $g(x) \le M$" is false, and no number less than $\tfrac12$ is an upper bound.

(c) Negation: there exists $M < \tfrac12$ such that for all $x$, $g(x) \le M$. This is false because, for any such $M$, the value $x = 1$ gives $g(1) = \tfrac12 > M$. (This is the same fact as in (b), seen from the other side: a statement and its negation are proved or disproved by the same piece of mathematics.)

The structure is worth noticing. "The least upper bound of $g$ is $\tfrac12$" combines an $\exists\forall$ fact (some bound works for all $x$) with a $\forall\exists$ fact (every smaller number is beaten by some $x$), and each half is the negation of a natural wrong claim.
:::

# Common mistakes
- **Using the contrary instead of the negation.** "Not every A is B" is "some A is not B", not "no A is B".
- **Forgetting to swap the quantifier**, or swapping only the first of several.
- **Changing the order** of the quantifiers when negating. The order stays; only the kinds swap.
- **Keeping a strict inequality strict.** The negation of $x > a$ is $x \le a$, not $x < a$.
- **Negating the hypothesis of an implication.** The negation of "for all $x$, if A then B" is "there exists $x$ with A and not B": A is kept.
- **Changing the domain.** "For all $x > 0$" becomes "there exists $x > 0$", never "there exists $x \le 0$".
- **Forgetting De Morgan** inside the condition: "and" must become "or" and the reverse.
- **Thinking one example disproves a "there exists".** Disproving "there exists" needs a general argument.
- **Trusting English.** "All A are not B" is ambiguous; translate to standard form first.

# Exam technique
- Underline the domain and any restriction first. Copy it unchanged into the negation.
- Rewrite the statement with all quantifiers at the front, then flip them left to right.
- Negate the condition last, using the table: $>$ to $\le$, "and" to "or", "if A then B" to "A and not B".
- To pick between options, eliminate those that keep a quantifier, change the order, negate a hypothesis, or are contraries.
- If two options are negations of each other, exactly one is true: use the easier one to decide.
- Check your answer with the defining test: invent a simple situation and confirm that the original and your negation have opposite truth values.

# Board notes
- **TMUA**: Arg4 in the content specification requires negation of statements using any term in Arg1 to Arg3, which includes the quantifiers. The *Notes on Logic and Proof* give the two rules ("not-(for all statement) is equivalent to (there exists) not-statement", and the mirror rule) with the worked examples N1 and N2. Symbolic notation such as $\neg\forall$ and $\exists\neg$ appears only in an off-specification aside; you are never required to use it.
- **A level (AQA, Edexcel, OCR)**: proof by contradiction and disproof by counterexample are required in all three A level Mathematics specifications, which needs correct negation, but formal negation of quantified statements is not taught explicitly. TMUA goes further than A level here.
- **Cambridge Computer Science**: Part IA *Discrete Mathematics* uses these rules constantly, and Part IB *Logic and Proof* formalises them as equivalences in first-order logic, used to put formulas into prenex and negation normal form.

# Connections
- *Negating compound statements*: De Morgan's laws and the negation of "if ... then", which supply the second half of every quantified negation.
- *Order of quantifiers*: the reading of nested quantifiers that this lesson's multi-quantifier rule depends on.
- *For all, for some, there exists*: the asymmetry between proving and disproving each quantifier, which is exactly the negation rule.
- *Proof by contradiction* and *disproof by counterexample* in the Paper 2 proof topics: both begin with a negation.
- University analysis and computer science: negations of the definitions of limits, continuity, bounded and big-O.

# Summary
- The negation of S is true exactly when S is false. A statement and its negation are never both true and never both false.
- not (for all $x$, P) is "there exists $x$ such that not P". not (there exists $x$ with P) is "for all $x$, not P".
- Swap each quantifier, keep their order, keep the domain, negate the condition.
- Negate the condition carefully: $>$ becomes $\le$, "and" becomes "or", "if A then B" becomes "A and not B".
- Every A is B ↔ some A is not B; no A is B ↔ some A is B. "Not all" is not "none".
- Negating a definition gives a recipe for showing a property fails.
- Disproving "for all" needs one counterexample; disproving "there exists" needs a general argument.

# Sources
- UAT-UK, *TMUA Content Specification*, section on the logic of arguments, Arg3 (quantifiers) and Arg4 (negation of statements using the terms in Arg1 to Arg3). Via esat-tmua.ac.uk/prepare.
- UAT-UK, *Notes on Logic and Proof* (June 2025), Logic of Arguments pages 61 to 63: "it is not the case that ...", the worked negations N1 ("for all real $x$, $x^2 > 6$") and N2 ("there exists a real $x$ such that $x^2 < 0$"), the two summary rules, and the off-specification symbolic remark.
- Richard Hammack, *Book of Proof* (3rd edition, free online), Chapter 2, section 2.10 (negating statements), including negations of statements with several quantifiers.
- MIT 6.042J, *Mathematics for Computer Science* (Lehman, Leighton and Meyer), Chapter 3, section on predicate formulas, including the rules for negating quantifiers.
- Cambridge Computer Science Part IB *Logic and Proof* lecture notes, for quantifier equivalences and negation normal form.

# Retrieval
Q: What is the negation of "for all x, P(x)"?
A: There exists x such that not P(x).
Q: What is the negation of "there exists x such that P(x)"?
A: For all x, not P(x).
Q: What is the negation of "every A is B"?
A: Some A is not B (not "no A is B").
Q: What is the negation of "some A is B"?
A: No A is B.
Q: Negate "for all x > 0, P(x)". What happens to "x > 0"?
A: It stays: there exists x > 0 such that not P(x). The domain does not change.
Q: Negate "for all x, if A(x) then B(x)".
A: There exists x such that A(x) and not B(x).
Q: Negate "for all x there exists y such that P(x, y)".
A: There exists x such that for all y, not P(x, y). Order kept, kinds swapped.
Q: What is the negation of x > 6?
A: x ≤ 6.
Q: What does it mean for f to be not bounded above?
A: For every M there exists x with f(x) > M.
Q: What does disproving a "there exists" statement require?
A: A general argument that every element of the domain fails, not a single example.

# Questions
::: q mcq d1 id=nqs-01 sec=1 kind=detail
Which item of the TMUA content specification requires candidates to negate statements, including those with quantifiers?
- [ ] Arg1
- [ ] Arg2
- [ ] Arg3
- [x] Arg4
- [ ] Arg5
--- explanation
Arg4 asks candidates to negate statements that use any of the terms in Arg1 to Arg3. Arg3 is the item listing the quantifiers themselves ("for all", "for some", "there exists"), but the negation requirement is Arg4.
:::

::: q mcq d1 id=nqs-02 sec=2 kind=detail
What is the negation of "every student in the class passed"?
- [ ] No student in the class passed.
- [x] At least one student in the class did not pass.
- [ ] Every student in the class failed.
- [ ] At least one student in the class passed.
- [ ] Most students in the class did not pass.
--- explanation
"Every student passed" fails as soon as one student did not pass. "No student passed" and "every student failed" are contraries: much stronger, and false in a class where some but not all passed, along with the original. "At least one passed" can be true together with the original.
:::

::: q mcq d1 id=nqs-03 sec=3
Which is the negation of "for all real $x$, $x^2 > 6$"?
- [ ] For all real $x$, $x^2 \le 6$.
- [ ] There exists a real $x$ such that $x^2 > 6$.
- [ ] There exists a real $x$ such that $x^2 < 6$.
- [x] There exists a real $x$ such that $x^2 \le 6$.
- [ ] For all real $x$, $x^2 < 6$.
--- explanation
Swap "for all" to "there exists" and negate $x^2 > 6$ to $x^2 \le 6$. This is example N1 in the *Notes on Logic and Proof*. The "$<$" option misses the case $x^2 = 6$; the "for all" options forget to swap the quantifier; "there exists $x$ with $x^2 > 6$" forgets to negate the condition.
:::

::: q mcq d1 id=nqs-04 sec=3 kind=detail
When negating "for all $x$, $f(x) > 3$", what does the condition $f(x) > 3$ become?
- [ ] $f(x) < 3$
- [x] $f(x) \le 3$
- [ ] $f(x) \ge 3$
- [ ] $f(x) \ne 3$
- [ ] $f(x) > -3$
--- explanation
The negation of "greater than" is "less than or equal to". Writing $f(x) < 3$ leaves out the possibility $f(x) = 3$, which also makes "$f(x) > 3$" false.
:::

::: q mcq d1 id=nqs-05 sec=4
Which is the negation of "there exists a real $x$ such that $x^2 < 0$"?
- [ ] There exists a real $x$ such that $x^2 \ge 0$.
- [x] For all real $x$, $x^2 \ge 0$.
- [ ] For all real $x$, $x^2 > 0$.
- [ ] For all real $x$, $x^2 < 0$.
- [ ] There is no real $x$ such that $x^2 \ge 0$.
--- explanation
Swap "there exists" to "for all" and negate $x^2 < 0$ to $x^2 \ge 0$. This is example N2 in the Notes. "For all $x$, $x^2 > 0$" fails at $x = 0$, so it is not equivalent. "There exists $x$ with $x^2 \ge 0$" does not swap the quantifier: it is only a weaker claim, and it says nothing about whether some other $x$ has $x^2 < 0$.
:::

::: q mcq d2 id=nqs-06 sec=5
Which is the negation of "there exists an integer that is both even and prime"?
- [ ] Every integer is both odd and not prime.
- [ ] There exists an integer that is odd or not prime.
- [x] Every integer is odd or not prime.
- [ ] Every integer is odd and prime.
- [ ] No integer is even or prime.
--- explanation
Swap "there exists" to "for all", then negate "even and prime" by De Morgan to "not even or not prime", that is, "odd or not prime". Using "and" instead of "or" is the classic De Morgan error. "No integer is even or prime" would rule out 4 and 3, which the negation does not.
:::

::: q mcq d2 id=nqs-07 sec=5
Which is the negation of "for all real $x$, if $x > 2$ then $x^2 > 4$"?
- [ ] For all real $x$, if $x > 2$ then $x^2 \le 4$.
- [ ] For all real $x$, if $x \le 2$ then $x^2 \le 4$.
- [ ] There exists a real $x$ such that $x \le 2$ and $x^2 \le 4$.
- [x] There exists a real $x$ such that $x > 2$ and $x^2 \le 4$.
- [ ] There exists a real $x$ such that if $x > 2$ then $x^2 \le 4$.
--- explanation
The negation of "for all $x$, if A then B" is "there exists $x$ with A and not B". The hypothesis $x > 2$ is kept; only the conclusion is negated. (Here the negation is false and the original true, since $x > 2$ gives $x^2 > 4$.) The options with "if" are not negations: an implication can never be the negation of a "for all" implication.
:::

::: q mcq d2 id=nqs-08 sec=5 kind=detail
The statement "for all $x$ in $S$, $x < 3$ or $x > 7$" is negated. What condition appears in the negation?
- [ ] $x \ge 3$ or $x \le 7$
- [x] $3 \le x \le 7$
- [ ] $3 < x < 7$
- [ ] $x < 3$ and $x > 7$
- [ ] $x \le 3$ and $x \ge 7$
--- explanation
By De Morgan, not ($x < 3$ or $x > 7$) is ($x \ge 3$ and $x \le 7$), that is, $3 \le x \le 7$. The negation is "there exists $x$ in $S$ with $3 \le x \le 7$". The endpoints are included because $x = 3$ satisfies neither $x < 3$ nor $x > 7$.
:::

::: q mcq d2 id=nqs-09 sec=6
Which is the negation of "no perfect square leaves remainder 3 on division by 4"?
- [ ] Every perfect square leaves remainder 3 on division by 4.
- [x] Some perfect square leaves remainder 3 on division by 4.
- [ ] Some perfect square does not leave remainder 3 on division by 4.
- [ ] No perfect square leaves remainder 1 on division by 4.
- [ ] Every number leaving remainder 3 on division by 4 is a perfect square.
--- explanation
"No A is B" has negation "some A is B". (In fact the original is true: squares leave remainder 0 or 1 on division by 4, so the negation is false.) "Every square leaves remainder 3" is the contrary, and "some square does not" is consistent with the original.
:::

::: q mcq d1 id=nqs-10 sec=6 kind=detail
In the square of opposition, which statement is the negation of "some A is B"?
- [ ] Some A is not B.
- [ ] Every A is B.
- [x] No A is B.
- [ ] Some B is not A.
- [ ] Every B is A.
--- explanation
"Some A is B" says at least one thing is in both A and B; its negation says nothing is, which is "no A is B". "Some A is B" and "some A is not B" can be true together, so they are not negations of each other.
:::

::: q mcq d1 id=nqs-11 sec=7 kind=detail
Which is the negation of "for all $x > 0$, $\sqrt{x} < x$"?
- [ ] For all $x > 0$, $\sqrt{x} \ge x$.
- [ ] There exists $x \le 0$ such that $\sqrt{x} \ge x$.
- [x] There exists $x > 0$ such that $\sqrt{x} \ge x$.
- [ ] There exists $x > 0$ such that $\sqrt{x} > x$.
- [ ] There exists $x \le 0$ such that $\sqrt{x} < x$.
--- explanation
The restriction $x > 0$ is part of the domain, so it stays. Swap the quantifier and negate $<$ to $\ge$. The negation is true ($x = \tfrac14$ gives $\tfrac12 \ge \tfrac14$, and $x = 1$ gives equality). The "$>$" option misses the equality case.
:::

::: q numeric d2 id=nqs-12 sec=3 answer=4 tol=0
Let S be "for all integers $x$ with $1 \le x \le 20$, $x^2 + x + 11$ is prime". Its negation is "there exists an integer $x$ with $1 \le x \le 20$ such that $x^2 + x + 11$ is not prime". How many values of $x$ in this range are witnesses to the negation?
--- explanation
Checking each $x$ from 1 to 20, $x^2 + x + 11$ is composite for $x = 10$ ($121 = 11^2$), $x = 11$ ($143 = 11 \times 13$), $x = 14$ ($221 = 13 \times 17$) and $x = 19$ ($391 = 17 \times 23$), and prime otherwise. So there are 4 witnesses; any one of them disproves S.
:::

::: q mcq d2 id=nqs-13 sec=8
Which is the negation of "for every real $x$ there exists a real $y$ such that $y > x$"?
- [ ] For every real $x$ there exists a real $y$ such that $y \le x$.
- [ ] There exists a real $y$ such that for every real $x$, $y \le x$.
- [x] There exists a real $x$ such that for every real $y$, $y \le x$.
- [ ] For every real $y$ there exists a real $x$ such that $y \le x$.
- [ ] There exists a real $x$ such that there exists a real $y$ with $y \le x$.
--- explanation
Swap each quantifier, keep the order ($x$ first, then $y$), and negate $y > x$ to $y \le x$. The negation says there is a largest real number, which is false, so the original is true. The second option changes the order of the variables; the first and fourth do not swap both quantifiers.
:::

::: q mcq d2 id=nqs-14 sec=8
Which is the negation of "there exists a positive integer $N$ such that for all positive integers $n$, $n \le N$"?
- [ ] There exists a positive integer $N$ such that for all positive integers $n$, $n > N$.
- [x] For all positive integers $N$ there exists a positive integer $n$ such that $n > N$.
- [ ] For all positive integers $N$ and all positive integers $n$, $n > N$.
- [ ] There exists a positive integer $n$ such that for all positive integers $N$, $n > N$.
- [ ] For all positive integers $n$ there exists a positive integer $N$ such that $n > N$.
--- explanation
"There exists $N$ for all $n$" becomes "for all $N$ there exists $n$", with $n \le N$ negated to $n > N$. In words: no positive integer is the largest. This negation is true ($n = N + 1$). The last option reverses the order of $N$ and $n$.
:::

::: q mcq d2 id=nqs-15 sec=8 kind=detail
A statement has the form "for all $a$, there exists $b$ such that for all $c$, P($a$, $b$, $c$)". What is the form of its negation?
- [ ] For all $a$, there exists $b$ such that for all $c$, not P.
- [x] There exists $a$ such that for all $b$, there exists $c$ such that not P.
- [ ] There exists $c$ such that for all $b$, there exists $a$ such that not P.
- [ ] There exists $a$ such that for all $b$, there exists $c$ such that P.
- [ ] There exist $a$, $b$ and $c$ such that not P.
--- explanation
Every quantifier flips, the order of the variables stays $a$, $b$, $c$, and the condition is negated once at the end. The third option reverses the order; the first flips none of the quantifiers; the fourth forgets to negate P.
:::

::: q mcq d2 id=nqs-16 sec=9
A function $f$ is periodic if there exists $p > 0$ such that for all real $x$, $f(x + p) = f(x)$. Which statement means "$f$ is not periodic"?
- [ ] There exists $p > 0$ such that for all real $x$, $f(x + p) \ne f(x)$.
- [ ] For all $p \le 0$ there exists a real $x$ such that $f(x + p) \ne f(x)$.
- [x] For all $p > 0$ there exists a real $x$ such that $f(x + p) \ne f(x)$.
- [ ] For all $p > 0$ and all real $x$, $f(x + p) \ne f(x)$.
- [ ] There exists a real $x$ such that for all $p > 0$, $f(x + p) \ne f(x)$.
--- explanation
Swap both quantifiers in order and negate the equation; the restriction $p > 0$ stays. In words: whatever positive shift you try, some $x$ is moved to a different value. The fourth option is far too strong, and the last changes the order (it would require one $x$ that fails for every $p$).
:::

::: q mcq d2 id=nqs-17 sec=9
Which statement shows that $f(x) = x^2$ is **not** bounded above, in the sense of the negation "for every $M$ there exists $x$ with $f(x) > M$"?
- [ ] $f(10) = 100$, which is large.
- [ ] $f(x) \ge 0$ for all $x$.
- [x] For any real $M$, the value $x = |M| + 1$ gives $x^2 > M$.
- [ ] There is an $x$ with $f(x) > 1000$.
- [ ] For all $x$, $f(x + 1) > f(x)$.
--- explanation
The negation is a "for all $M$, there exists $x$" statement, so you need a rule producing an $x$ for each $M$. With $x = |M| + 1 \ge 1$, $x^2 \ge x > |M| \ge M$. A single large value, however large, beats only some $M$. The last option is false anyway (take $x = -1$).
:::

::: q mcq d3 id=nqs-18 sec=9 kind=detail
For $f(x) = x^3 - 3x$, which pair $(a, b)$ is a witness to the negation of "for all $a$, $b$, if $a < b$ then $f(a) < f(b)$"?
- [ ] $(1, 2)$
- [ ] $(-2, -1)$
- [x] $(-1, 1)$
- [ ] $(2, 3)$
- [ ] $(1, -1)$
--- explanation
The negation is "there exist $a < b$ with $f(a) \ge f(b)$". $f(-1) = 2$ and $f(1) = -2$, so $(-1, 1)$ works. For $(1, 2)$: $f(1) = -2 < 2 = f(2)$. For $(-2, -1)$: $f(-2) = -2 < 2 = f(-1)$. For $(2, 3)$: $2 < 18$. The pair $(1, -1)$ does not satisfy $a < b$, so it is not a witness at all.
:::

::: q mcq d2 id=nqs-19 sec=10
Which sentence is the negation of "every member of the team scored a goal"?
- [ ] Every member of the team did not score a goal.
- [ ] No member of the team scored a goal.
- [x] Not every member of the team scored a goal.
- [ ] Some member of the team scored a goal.
- [ ] Exactly one member of the team did not score a goal.
--- explanation
"Not every member scored" means at least one did not, which is exactly when the original fails. "Every member did not score" is ambiguous and usually read as "none scored", the contrary. "Exactly one did not" is too specific: two non-scorers would also make the original false.
:::

::: q mcq d2 id=nqs-20 sec=10 kind=detail
The proverb "all that glitters is not gold" is intended to mean which of the following?
- [ ] Nothing that glitters is gold.
- [x] Not everything that glitters is gold.
- [ ] Everything that is gold glitters.
- [ ] Some gold does not glitter.
- [ ] Nothing that is gold glitters.
--- explanation
The intended meaning is the negation of "everything that glitters is gold", that is, some glittering things are not gold. The literal reading "nothing that glitters is gold" is the contrary. Sentences of the form "all A are not B" are ambiguous, which is why you should translate them into standard form before reasoning.
:::

::: q mcq d2 id=nqs-21 sec=11
A student wants to prove by contradiction that "for every positive integer $n$, $n^2 + n + 1$ is odd". What should the first line of the proof assume?
- [ ] For every positive integer $n$, $n^2 + n + 1$ is even.
- [x] There exists a positive integer $n$ such that $n^2 + n + 1$ is even.
- [ ] There exists a positive integer $n$ such that $n^2 + n + 1$ is odd.
- [ ] For every integer $n \le 0$, $n^2 + n + 1$ is even.
- [ ] There exists an integer $n \le 0$ such that $n^2 + n + 1$ is odd.
--- explanation
Proof by contradiction assumes the negation: some positive integer $n$ makes $n^2 + n + 1$ even. (Then $n^2 + n = n(n + 1)$ is even, so $n^2 + n + 1$ is odd, a contradiction.) Assuming "for every $n$ it is even" is assuming the contrary, which is a stronger assumption, and contradicting it would not prove the original. The domain must stay "positive integers".
:::

::: q mcq d3 id=nqs-22 sec=12
Which of the following is the negation of "for every real $x$, there is an integer $n$ such that $n \le x < n + 1$"?
- [ ] For every real $x$, there is no integer $n$ such that $n \le x < n + 1$.
- [ ] There is an integer $n$ such that for every real $x$, $x < n$ or $x \ge n + 1$.
- [ ] There is a real $x$ such that for every integer $n$, $x < n$ and $x \ge n + 1$.
- [x] There is a real $x$ such that for every integer $n$, $x < n$ or $x \ge n + 1$.
- [ ] There is a real $x$ and an integer $n$ such that $x < n$ or $x \ge n + 1$.
--- explanation
Swap the quantifiers in order and negate ($n \le x$ and $x < n + 1$) by De Morgan to ($x < n$ or $x \ge n + 1$). The first option is the contrary; the second changes the order of $x$ and $n$; the third uses "and" where De Morgan needs "or"; the last forgets to swap "there is an integer" to "every integer". (The original is true, with $n = \lfloor x \rfloor$, so the negation is false.)
:::

::: q written d2 id=nqs-23 sec=8 marks=5
Let S be the statement "for all real $a$ there exists a real $x$ such that $x^2 + ax + 1 < 0$".
(a) Write down the negation of S, with "not" applied only to the final condition.
(b) Decide which of S and its negation is true, with proof.
(c) Find the set of values of $a$ for which "there exists a real $x$ such that $x^2 + ax + 1 < 0$" is true.
--- markscheme
- B1 (a) Swaps both quantifiers in order: there exists real $a$ such that for all real $x$, ...
- B1 (a) Negates the condition correctly: $x^2 + ax + 1 \ge 0$.
- M1 (b) Chooses a suitable $a$, for example $a = 0$, and shows $x^2 + 1 \ge 0$ (indeed $\ge 1$) for all $x$.
- A1 (b) Concludes that the negation is true and S is false.
- B1 (c) $a < -2$ or $a > 2$, from the discriminant $a^2 - 4 > 0$ (with a reason, for example the upward parabola dips below the axis exactly when it has two distinct real roots).
--- model
(a) There exists a real $a$ such that for all real $x$, $x^2 + ax + 1 \ge 0$.
(b) Take $a = 0$. Then for every real $x$, $x^2 + ax + 1 = x^2 + 1 \ge 1 \ge 0$. So the negation is true, and therefore S is false.
(c) For fixed $a$, the graph of $y = x^2 + ax + 1$ is an upward parabola, which takes negative values exactly when it has two distinct real roots, that is, when $a^2 - 4 > 0$. So the statement holds exactly when $a < -2$ or $a > 2$. (At $a = \pm 2$ the expression is $(x \pm 1)^2 \ge 0$, so the boundary values are excluded.)
--- explanation
Part (c) shows why S fails: the inner "there exists $x$" holds only for $|a| > 2$, so any $a$ with $|a| \le 2$ is a witness for the negation. $a = 0$ is simply the easiest.
:::

::: q written d2 id=nqs-24 sec=9 marks=4
A function $f$ is bounded above if there exists a real $M$ such that for all real $x$, $f(x) \le M$.
(a) Write down what it means for $f$ to be not bounded above.
(b) Prove that $f(x) = x^2 - x$ is not bounded above.
--- markscheme
- B1 (a) For every real $M$ there exists a real $x$ such that $f(x) > M$.
- M1 (b) Takes an arbitrary $M$ and gives an $x$ in terms of $M$, for example $x = |M| + 2$.
- M1 (b) Uses an inequality valid for that $x$, for example $x - 1 \ge 1$ so $x^2 - x = x(x - 1) \ge x$.
- A1 (b) Concludes $f(x) \ge x > |M| \ge M$, so $f(x) > M$, for every $M$.
--- model
(a) For every real $M$ there exists a real $x$ such that $f(x) > M$.
(b) Let $M$ be any real number and take $x = |M| + 2$. Then $x \ge 2$, so $x - 1 \ge 1$ and $f(x) = x(x - 1) \ge x$. Hence $f(x) \ge |M| + 2 > M$. Since $M$ was arbitrary, $f$ is not bounded above.
--- explanation
A single large value of $f$ proves nothing: the negation starts "for every $M$", so the proof must start with an arbitrary $M$ and build an $x$ from it.
:::

::: q written d3 id=nqs-25 sec=11 marks=4
(a) Write the statement "there is a largest even integer" in standard form, with the quantifiers at the front.
(b) Write down its negation, with "not" applied only to the final condition.
(c) Prove the negation.
--- markscheme
- B1 (a) There exists an even integer $n$ such that for all even integers $m$, $m \le n$.
- B1 (b) For all even integers $n$ there exists an even integer $m$ such that $m > n$.
- M1 (c) For arbitrary even $n$, chooses $m$ in terms of $n$, for example $m = n + 2$.
- A1 (c) Shows $m$ is even (for example $n = 2k$ gives $m = 2(k + 1)$) and $m > n$.
--- model
(a) There exists an even integer $n$ such that for all even integers $m$, $m \le n$.
(b) For all even integers $n$ there exists an even integer $m$ such that $m > n$.
(c) Let $n$ be any even integer, so $n = 2k$ for some integer $k$. Let $m = n + 2 = 2(k + 1)$. Then $m$ is even and $m > n$. Since $n$ was arbitrary, the negation holds, so there is no largest even integer.
--- explanation
The domain (even integers) stays the same for both variables in the negation, and the order of $n$ and $m$ is kept.
:::

::: q mcq d2 id=nqs-26 sec=12
It is known that exactly one of the following statements about real numbers is true. Which one?
- [ ] For all $x$, $x^2 - 6x + 10 \le 0$.
- [x] For all $x$, $x^2 - 6x + 10 > 0$.
- [ ] There exists $x$ such that $x^2 - 6x + 10 = 0$.
- [ ] There exists $x$ such that $x^2 - 6x + 10 < 0$.
- [ ] There exists $x$ such that $x^2 - 6x + 10 \le 0$ and $x > 3$.
--- explanation
$x^2 - 6x + 10 = (x - 3)^2 + 1 \ge 1 > 0$ for every $x$. The second option and "there exists $x$ with $x^2 - 6x + 10 \le 0$" would be negations of each other; since the expression is always at least 1, every "there exists ... $\le 0$", "$= 0$" or "$< 0$" option is false, as is "for all $x$, ... $\le 0$".
:::
