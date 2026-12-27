---
id: tmua.paper-2-the-logic-of-arguments.for-all-for-some-there-exists
title: For all, for some, there exists
version: 1
updated: 2026-12-27
minutes: 100
---
# Objectives
- Explain how a quantifier turns an open sentence into a statement, and why the domain is part of every quantified statement.
- State precisely when "for all" and "there exists" statements are true and false, and know what it takes to prove and to disprove each one.
- Read "for some" as "for at least one", never as "for some but not all" or "for several".
- Translate restricted quantifiers ("every A is B", "some A is B", "no A is B", "for all $x > 0$") into standard form, pairing "for all" with "if" and "there exists" with "and".
- Know which connectives a quantifier can be distributed over and which it cannot, and handle the empty domain correctly.
- Solve the TMUA staple "for which values of the parameter is this quantified statement true?", including its boundary cases.

# Prerequisites
- What a statement is, and what an open sentence (a sentence with a variable) is.
- *If A then B* is false only when A is true and B is false; a statement with a false hypothesis is vacuously true.
- De Morgan's laws for negating "and" and "or".
- The discriminant of a quadratic, and solving quadratic inequalities.

# Why quantifiers matter
Most of the mathematics you have ever been taught consists of quantified statements, even though the quantifiers were usually invisible. "The angles of a triangle add up to $180°$" means **every** triangle. "$x^2 - 5x + 6 = 0$ has a solution greater than 2" means **at least one** solution is. Item Arg3 of the TMUA specification makes this explicit. It asks you to **understand and use the terms "for all", "for some" (meaning "for at least one") and "there exists"**. Item Arg4 then asks you to negate statements that use them, which is the subject of a later lesson.

The two quantifiers are the reason a mathematical statement can talk about infinitely many things at once. "For all integers $n$, $n^2 - n$ is even" is one sentence, but it makes a claim about every one of infinitely many integers. Knowing exactly what such a claim commits you to is what lets you decide whether it is true, what kind of argument would prove it, and what single fact would destroy it. That is the core of TMUA Paper 2.

Quantifiers also matter far beyond the test. In a Computer Science degree you will write specifications such as "for every input list, the output is sorted" and "there exists an input on which this algorithm takes quadratic time". The first is a correctness claim that needs a proof; the second is a worst-case claim that needs one example. Database queries are quantifiers in disguise ("find customers for whom **some** order is overdue", "find suppliers **all** of whose parts are in stock"), and the Cambridge Part IA Discrete Mathematics course uses them from the first lecture.

Pause and predict: is the statement "some prime numbers are even" true or false? Write your answer and your reason down before reading on.

# From open sentence to statement
An **open sentence** is a sentence containing a variable, such as "$x^2 > 4$" or "$n$ is prime". On its own it is neither true nor false, because its truth depends on the value of the variable. We often name such a sentence with a letter and show the variable in brackets: P($x$) for "$x^2 > 4$". You can think of P as a machine that takes in a value and returns *true* or *false*. Mathematicians call P a **predicate**.

There are exactly two ways to turn an open sentence into a statement.

1. **Substitute a value.** P(3) is "$3^2 > 4$", which is true. P(1) is "$1^2 > 4$", which is false.
2. **Quantify the variable.** "For all real $x$, $x^2 > 4$" is a statement (false). "There exists a real $x$ such that $x^2 > 4$" is a statement (true).

A quantified statement always has three parts, and you should be able to point to each of them:

- the **quantifier**: "for all" or "there exists";
- the **domain**: the set the variable ranges over ("real $x$", "positive integers $n$", "triangles");
- the **predicate**: the open sentence being claimed.

A very useful picture is the **truth set** of the predicate: the set of all values in the domain that make it true. For P($x$): "$x^2 > 4$" over the real numbers, the truth set is $(-\infty, -2) \cup (2, \infty)$. Then:

- "**For all** $x$, P($x$)" is true exactly when the truth set is the **whole domain**.
- "**There exists** $x$ such that P($x$)" is true exactly when the truth set is **not empty**.

Everything else in this lesson is a consequence of those two sentences. When you are unsure about a quantified statement, work out the truth set of its predicate and ask: is it everything, or is it at least something?

Notice that the variable in a quantified statement is a **dummy**: "for all real $x$, $x^2 \ge 0$" and "for all real $t$, $t^2 \ge 0$" are the same statement. The letter has no meaning outside the sentence. This matters when two quantified statements are combined, because the same letter can then stand for two unrelated things, and it is safest to rename one of them.

# For all
"**For all** $x$ in D, P($x$)" claims that P($x$) is true for **every** value of $x$ in the domain D, without exception. English alternatives include "for every", "for each", "for any", "every $x$ satisfies", "all $x$ satisfy" and "whatever $x$ is". In symbols, which the TMUA will not ask you to use but which you will meet at university, it is written $\forall x \in D,\ P(x)$, with an upside-down A for "all".

**When is it false?** A "for all" statement is false as soon as there is **one** value in the domain at which the predicate fails. That value is called a **counterexample**. One is enough. It does not matter how many values make the predicate true; a single exception destroys the claim.

**How do you prove it?** You cannot check infinitely many values one by one, so a proof must work for an **arbitrary** value. The standard opening is "Let $x$ be any element of D", followed by reasoning that uses only the properties every element of D has. Here is a short example.

*Claim: for all integers $n$, $n^2 - n$ is even.* Let $n$ be any integer. Then $n^2 - n = n(n - 1)$, a product of two consecutive integers. One of any two consecutive integers is even, so the product is even. Since $n$ was arbitrary, the claim holds for every integer.

The phrase "since $n$ was arbitrary" is the whole point. Nothing in the argument depended on which integer $n$ was, so the argument is really infinitely many arguments at once.

**Checking examples is not a proof.** The statement "for all positive integers $n$, $n^2 - n + 11$ is prime" is true for $n = 1, 2, \dots, 10$, giving the primes 11, 13, 17, 23, 31, 41, 53, 67, 83 and 101. It fails at $n = 11$, where $11^2 - 11 + 11 = 121 = 11^2$. Ten confirmations proved nothing; one counterexample disproved it.

::: viz numberline from=-6 to=6 int=yes x=-4 | The claim is "for all real $x$, $x^2 + 1 > 2x$". Move x through the integers and watch the dot for each value. One hollow dot is all it takes to make the claim false: find it.
A: x^2 + 1 > 2*x
:::

The hollow dot is at $x = 1$, where $x^2 + 1 = 2 = 2x$, so the strict inequality fails. In fact $x^2 + 1 - 2x = (x - 1)^2$, which is positive for every real $x$ except 1. The predicate is true at every real number but one, and that one value is enough to make the "for all" statement false. If the claim had used $\ge$ instead of $>$, it would have been true.

# There exists, and for some
"**There exists** $x$ in D such that P($x$)" claims that P($x$) is true for **at least one** value of $x$ in D. English alternatives include "for some $x$", "for at least one $x$", "there is an $x$", "some $x$ satisfies" and "P($x$) holds for a suitable $x$". The symbol is $\exists x \in D,\ P(x)$, with a backwards E for "exists".

**"Some" means "at least one".** The specification spells this out, in brackets, because the everyday word misleads in three ways.

- "Some" does **not** mean "more than one". "Some prime is even" is true, even though exactly one prime (2) is even.
- "Some" does **not** mean "not all". "Some real numbers satisfy $x^2 \ge 0$" is true, even though in fact all of them do. The *Notes on Logic and Proof* make the same point: a "there exists" statement does not require the predicate to fail anywhere else.
- "Some" does **not** imply that you know which one. "Some digit of $2^{1000}$ is a 7" can be true without anyone naming the position.

Return to your prediction. "Some prime numbers are even" means "there exists a prime that is even", and 2 is such a prime. So the statement is **true**. Students who answer "false, because only one prime is even" are reading "some" as "several". Mathematics never does.

**How do you prove it?** Give one value that works, and check that it works. That value is called a **witness**. To prove "there exists an integer $n$ such that $n^2 + 1$ is divisible by 5", offer $n = 2$: then $n^2 + 1 = 5$. Done. There is no need to find all such $n$, or to explain how you found this one.

**When is it false?** A "there exists" statement is false only when **no** value in the domain works: the predicate fails for every value. So disproving a "there exists" statement is as hard as proving a "for all" statement. You need a general argument. For example, to show there is no integer $n$ with $n^2 = 2$: if $|n| \le 1$ then $n^2 \le 1 < 2$, and if $|n| \ge 2$ then $n^2 \ge 4 > 2$. Every integer falls into one of the two cases, so none works.

Pause and predict: is "there exists a real number $x$ such that $x^2 < 0$" true? What would you need to do to justify your answer? (It is false, and justifying that needs a general argument: for every real $x$, $x^2 \ge 0$. One failing example is not enough.)

# The asymmetry: examples, proofs and counterexamples
The two quantifiers are mirror images, and the mirror swaps the roles of examples and proofs. This table is worth learning by heart, because it tells you what kind of answer each TMUA question needs:

| Statement | To show it is **true** | To show it is **false** |
|---|---|---|
| For all $x$, P($x$) | a general argument for arbitrary $x$ | **one** counterexample |
| There exists $x$, P($x$) | **one** witness | a general argument that P($x$) fails for every $x$ |

So a single well-chosen value can **disprove** a "for all" or **prove** a "there exists". A general argument is needed to **prove** a "for all" or **disprove** a "there exists". The reason is the same in both cases: showing that something happens for *every* value needs an argument that covers every value, while showing that something happens for *at least one* value needs only that value.

This asymmetry explains why the two quantifiers are linked by negation. "For all $x$, P($x$)" is false exactly when there exists an $x$ for which P($x$) is false. So the negation of a "for all" is a "there exists ... not", and the negation of a "there exists" is a "for all ... not". The lesson on negating quantified statements develops this fully; for now, notice that a counterexample to "for all $x$, P($x$)" is precisely a witness for "there exists $x$ such that not P($x$)".

It also explains a habit that separates strong candidates from the rest. When you are asked whether a "for all" statement is true, **look for a counterexample first**, deliberately, at the awkward values: zero, negative numbers, fractions between 0 and 1, the number 1, the number 2 (the even prime), boundary values, very large values. If a careful search finds nothing, then start looking for a reason why it is true. When you are asked about a "there exists" statement, **look for a witness first** among simple values.

# The domain is part of the statement
The same predicate with the same quantifier can be true over one domain and false over another. That is why the domain is part of the statement, and why TMUA questions take care to state it ("for all positive integers $n$", "for some real $x$"). Read it every time.

- "There exists $x$ such that $x^2 = 2$" is **true** over the real numbers (take $x = \sqrt 2$) and **false** over the rational numbers (because $\sqrt 2$ is irrational).
- "For all $x$, $x^2 \ge x$" is **true** over the integers and **false** over the real numbers. Over the integers, $x^2 - x = x(x - 1)$, and no integer lies strictly between 0 and 1, so the two factors never have opposite signs. Over the reals, $x = \tfrac12$ gives $\tfrac14 < \tfrac12$.
- "There exists $n$ with $2n = 7$" is **false** over the integers and **true** over the reals.
- "For all $n$, $n \ge 1$" is **true** over the positive integers and **false** over the integers.

So when you look for a counterexample or a witness, you may only use values **in the domain**. A non-integer counterexample to a statement about integers is not a counterexample at all.

**The empty domain.** Occasionally the domain, or the part of it a statement is about, has no elements at all. The rules from the truth-set picture then give:

- "For all $x$ in $\varnothing$, P($x$)" is **true**, whatever P is. There is no element at which P could fail, so there is no counterexample. This is called **vacuous truth**.
- "There exists $x$ in $\varnothing$ such that P($x$)" is **false**, whatever P is. There is no element at all, so there is no witness.

This is not a technicality invented to be awkward. It is the same reasoning that makes *if A then B* true when A is false, and it has a consequence that TMUA setters like: **"for all" does not imply "there exists"**. "Every element of S is positive" does not guarantee "some element of S is positive", because S might be empty. When the domain is known to be non-empty (the integers, the reals, a stated non-empty set), the implication from "for all" to "there exists" does hold. Worked example 5 is built on this.

# Restricted quantifiers: every A is B, some A is B
Most quantified statements are not about the whole domain but about the members of the domain with some property: "every prime greater than 2 is odd", "some multiple of 7 is a square", "for all $x > 0$, ...". These are called **restricted quantifiers**, and each one has a standard translation that you must get right.

**"Every A is B"** means *for all $x$, if $x$ is A then $x$ is B.*

**"Some A is B"** means *there exists $x$ such that $x$ is A **and** $x$ is B.*

The pairing is the key fact: **"for all" goes with "if"; "there exists" goes with "and"**. Here is why swapping them goes wrong.

- If you translated "some prime is even" as "there exists $x$ such that **if** $x$ is prime then $x$ is even", the result would be true for silly reasons: take $x = 9$, which is not prime, so the implication is vacuously true and 9 is a witness. That statement would be true even if there were no even primes at all. The "and" form forces the witness to be a prime **and** even, which is what was meant.
- If you translated "every prime is odd" as "for all $x$, $x$ is prime **and** $x$ is odd", you would be claiming that every number is a prime, which is false for silly reasons ($x = 4$). The "if" form only makes a claim about the primes, which is what was meant.

The same rule handles restrictions written as conditions. "For all $x > 0$, $x + \tfrac1x \ge 2$" means "for all real $x$, if $x > 0$ then $x + \tfrac1x \ge 2$". "There exists $x > 0$ such that $x^2 = 5$" means "there exists a real $x$ such that $x > 0$ and $x^2 = 5$". In practice it is often simpler to treat the restriction as a smaller domain: "for all $x$ in $(0, \infty)$". Both views give the same answers.

**"No A is B"** means *for all $x$, if $x$ is A then $x$ is not B.* Equivalently, *there does not exist $x$ that is A and B*. "No square number ends in the digit 7" is of this form: for every integer $n$, $n^2$ does not end in 7. (The last digit of $n^2$ depends only on the last digit of $n$, and the squares of 0 to 9 end in 0, 1, 4, 9, 6, 5, 6, 9, 4, 1, so 7 never appears.)

In the language of sets, with A and B as the truth sets of the two properties, these statements become pictures:

- "Every A is B" says $A \subseteq B$: the region of A outside B is **empty**.
- "Some A is B" says $A \cap B$ is **not empty**.
- "No A is B" says $A \cap B$ is **empty**.

::: viz venn | A is the set of things with property A, B the set with property B. Shade the region that must be EMPTY if "every A is B" is true, then check. Then think: which region must be non-empty for "some A is B", and which must be empty for "no A is B"?
A: things with property A
B: things with property B
check: A and not B
:::

A note on the word "all". "All A are B" is the same as "every A is B". "Not all A are B" means "some A is not B". "All A are not B" is ambiguous in English, and you should rewrite it before reasoning: it usually means "no A is B", but it is sometimes used to mean "not all A are B". The TMUA avoids the ambiguous form, and so should you in your own working.

# Quantifiers and connectives
What happens when a quantifier sits in front of an "and" or an "or"? Two of the four combinations split nicely and two do not, and the ones that do not are a favourite source of TMUA distractors.

**"For all" distributes over "and".**

$$\text{for all } x,\ (P(x) \text{ and } Q(x)) \quad\equiv\quad (\text{for all } x,\ P(x)) \text{ and } (\text{for all } x,\ Q(x)).$$

Both sides say that every $x$ has both properties. "Every number in the list is positive and even" means the same as "every number is positive, and every number is even".

**"There exists" distributes over "or".**

$$\text{there exists } x,\ (P(x) \text{ or } Q(x)) \quad\equiv\quad (\text{there exists } x,\ P(x)) \text{ or } (\text{there exists } x,\ Q(x)).$$

Both sides say that at least one $x$ has at least one of the properties.

**"For all" does not distribute over "or".** "For all integers $n$, $n$ is even or $n$ is odd" is **true**. But "(for all integers $n$, $n$ is even) or (for all integers $n$, $n$ is odd)" is **false**, since neither half is true. The first says each integer individually is one or the other; the second says all integers are the same kind. Only one direction holds:

$$(\text{for all } x,\ P(x)) \text{ or } (\text{for all } x,\ Q(x)) \quad\Longrightarrow\quad \text{for all } x,\ (P(x) \text{ or } Q(x)),$$

and the converse is false.

**"There exists" does not distribute over "and".** "There exists an integer that is even, and there exists an integer that is odd" is **true** (witnesses 2 and 3). But "there exists an integer that is even and odd" is **false**. The two witnesses on the left can be different numbers; the right demands a single number with both properties. Again only one direction holds:

$$\text{there exists } x,\ (P(x) \text{ and } Q(x)) \quad\Longrightarrow\quad (\text{there exists } x,\ P(x)) \text{ and } (\text{there exists } x,\ Q(x)).$$

The truth-set picture explains all four facts at once. With $P$ and $Q$ as truth sets in the domain D:

- $P \cap Q = D$ exactly when $P = D$ and $Q = D$. (For all distributes over and.)
- $P \cup Q \ne \varnothing$ exactly when $P \ne \varnothing$ or $Q \ne \varnothing$. (Exists distributes over or.)
- $P \cup Q = D$ can happen with neither $P$ nor $Q$ equal to D, as with the evens and the odds.
- $P$ and $Q$ can both be non-empty while $P \cap Q$ is empty, again as with the evens and the odds.

Quantifiers and "if" interact in a related way. "For all $x$, if P($x$) then Q($x$)" is not the same as "if (for all $x$, P($x$)) then (for all $x$, Q($x$))". The first says the P-set sits inside the Q-set; the second only says something when P holds everywhere. Keep the quantifier at the front of the whole implication unless you have a good reason to move it.

# Quantifiers in English
TMUA questions are written in English, and the quantifier is often hidden in an ordinary word. Translate it before you reason.

| English | Quantifier |
|---|---|
| every, each, all, any (in "for any") | for all |
| always, whenever, in every case | for all |
| some, at least one, there is, there are, a (in "has a root") | there exists |
| sometimes, in some case, it is possible that | there exists |
| no, none, never | for all ... not |
| not every, not all, not always | there exists ... not |

**"Any" is the dangerous word.** In "for any real $x$, $x^2 \ge 0$", it means "for all". In "if any of the numbers is negative, the product may be negative", it means "there exists". In "is there any $x$ with $x^2 < 0$?", it means "there exists". Decide from the sentence, and if a statement you are writing could be read either way, use "every" or "some" instead.

**"A" and "an" are also double-edged.** "A square has four equal sides" means every square. "The equation has a positive root" means some root is positive. Context decides.

**"Exactly one", "at most one" and "at least two"** combine the two quantifiers.

- "There is **exactly one** $x$ with P($x$)" means: there exists $x$ with P($x$), **and** for all $y$ and $z$, if P($y$) and P($z$) then $y = z$. Existence plus uniqueness. For example, there is exactly one real $x$ with $x^3 = 8$ (namely 2), but there is not exactly one real $x$ with $x^2 = 4$, because there are two.
- "There is **at most one** $x$ with P($x$)" is the uniqueness half alone. It is true when there are no such $x$ at all.
- "There are **at least two**" means there exist $x$ and $y$ with $x \ne y$, P($x$) and P($y$). The condition $x \ne y$ matters: without it, a single witness could be used twice.

**"Always" and "sometimes"** are quantifiers over situations. "A product of two irrational numbers is sometimes rational" means there exist irrationals $a$, $b$ with $ab$ rational ($\sqrt2 \times \sqrt2 = 2$). "The sum of two odd numbers is always even" means for all odd $a$, $b$, $a + b$ is even.

# Quantified statements with a parameter
A very common TMUA question type puts a parameter into a quantified statement and asks for which values of the parameter the statement is true. The quantifier decides what you are looking for, so identify it first.

Take the quadratic $f(x) = x^2 + bx + 4$, with $b$ a real constant.

- "**For all** real $x$, $f(x) > 0$" says the whole graph lies above the $x$-axis. For a quadratic with positive leading coefficient, that happens exactly when it has no real roots: discriminant $b^2 - 16 < 0$, so $-4 < b < 4$.
- "**There exists** a real $x$ with $f(x) < 0$" says some part of the graph dips below the axis. That happens exactly when the discriminant is positive: $b^2 > 16$, so $b < -4$ or $b > 4$.

::: viz plot x=-6:6 y=-4:10 | Move b. For which b is the whole curve strictly above the x-axis (so "for all x, y > 0" is true)? For which b does some of the curve dip below (so "there exists x with y < 0" is true)? Now set b = 4 exactly: both statements are false.
y = x^2 + b*x + 4
param b = 1 [-5, 5]
:::

The boundary values are where the marks are. At $b = 4$, $f(x) = (x + 2)^2$, which is zero at $x = -2$ and positive elsewhere. So "for all $x$, $f(x) > 0$" is **false** (counterexample $x = -2$), and "there exists $x$ with $f(x) < 0$" is also **false** (the graph only touches the axis). The two statements are not negations of each other: the negation of "for all $x$, $f(x) > 0$" is "there exists $x$ with $f(x) \le 0$", which is true at $b = 4$. Questions with options such as "$-4 < b < 4$" and "$-4 \le b \le 4$" are testing exactly this.

A general method for parameter questions:

1. Identify the quantifier and the domain of the variable (all real $x$, or $x$ in an interval?).
2. Translate the statement into a property of the graph or of an equation: "for all $x$, $f(x) > 0$" means the minimum is positive; "there exists $x$ with $f(x) = 0$" means there is a real root; and so on.
3. Use the right tool: discriminant, completing the square, the minimum on an interval, a sign table.
4. Test every boundary value of the parameter directly in the original statement.
5. Watch for degenerate cases, such as a coefficient of $x^2$ that can be zero, which changes the shape of the graph entirely.

If the variable is restricted to an interval, the discriminant alone may not answer the question, because the roots might lie outside the interval. The Stretch problem is of this kind.

# Two or more variables: a first look
Many statements quantify more than one variable. When all the quantifiers are of the **same kind**, the order does not matter and they can be merged:

- "For all real $x$, for all real $y$, $x + y = y + x$" is the same as "for all real $x$ and $y$, $x + y = y + x$". It claims the identity for every **pair**. A counterexample is a single pair.
- "There exist integers $m$ and $n$ such that $m^2 - n^2 = 7$" claims at least one **pair** works. A witness is a pair: $m = 4$, $n = 3$ gives $16 - 9 = 7$.

For example, "for all real $x$ and $y$, if $x < y$ then $x^2 < y^2$" is false, and a counterexample is the pair $x = -2$, $y = 1$: the hypothesis $-2 < 1$ holds, but $4 < 1$ fails. Notice that the counterexample is a pair, and that it must make the hypothesis true.

When the quantifiers are of **different kinds**, the order matters enormously, and that is the subject of the next lesson. The *Notes on Logic and Proof* contrast two statements:

- "For all positive real $x$, there exists a real $y$ such that $y^2 = x$." True: each positive number has a square root, and $y$ may depend on $x$.
- "There exists a real $y$ such that, for all positive real $x$, $y^2 = x$." False: this demands one single $y$ whose square is every positive number at once.

For now, the rule of thumb is: read quantifiers **left to right**, and remember that a "there exists" which comes after a "for all" is allowed to depend on the earlier variable, while a "there exists" which comes first must work for everything that follows.

# Finite domains: long "and"s and long "or"s
When the domain is finite, quantifiers can be written out in full using connectives. Over the domain $\{1, 2, 3\}$:

- "For all $n$, P($n$)" means P(1) **and** P(2) **and** P(3).
- "There exists $n$ such that P($n$)" means P(1) **or** P(2) **or** P(3).

This is not just a curiosity. It shows that "for all" is a big "and" and "there exists" is a big "or", which is why the laws for quantifiers mirror the laws for connectives. "For all" distributes over "and" for the same reason that the order of a long "and" does not matter. And De Morgan's laws, applied to the long "and" and the long "or", give the rules for negating quantifiers.

::: viz steps | Watch De Morgan's law turn into the rule for negating "for all", over the domain {1, 2, 3}. Before each step, predict the next line.
Start with the statement "for all $n$ in $\{1, 2, 3\}$, P($n$)".
--- step
Write the "for all" as a long "and": $\;P(1) \text{ and } P(2) \text{ and } P(3)$.
--- step
Negate it: $\;\text{not}\,\big(P(1) \text{ and } P(2) \text{ and } P(3)\big)$.
--- step
De Morgan: negate each part and swap "and" for "or": $\;\text{not } P(1) \text{ or not } P(2) \text{ or not } P(3)$.
--- step
A long "or" is a "there exists": $\;$there exists $n$ in $\{1, 2, 3\}$ such that not P($n$). The negation of "for all" is "there exists ... not": a counterexample exists.
:::

For an infinite domain you cannot write the long "and" on paper, but the logic is the same, and mathematicians take the rules for quantifiers as basic. This viewpoint also gives a quick way to check a quantified statement over a small domain in a TMUA question: simply test every element. If the domain is $\{1, 2, \dots, 10\}$, a "for all" claim can be settled by checking ten cases. That is a complete proof, called **proof by exhaustion**, and it is perfectly valid when the domain is finite.

# How TMUA tests this, and a method for each type
**Type 1: "Which of the following statements is true?"** with several quantified statements as options. Method: for each, identify quantifier, domain and predicate. For "for all", hunt for a counterexample at the awkward values, and only then look for a reason it holds. For "there exists", hunt for a witness among simple values, and if none appears, look for a reason none exists.

**Type 2: "How many of the following statements are true?"** Same method, but every statement must be settled, so be systematic. Write T or F beside each with a one-phrase reason ("$x = \tfrac12$", "witness 2", "$(x - 1)^2 \ge 0$").

**Type 3: domain questions.** "For which of these sets is the statement true?" Work out the truth set of the predicate once, then compare it with each proposed domain: "for all" needs the domain inside the truth set; "there exists" needs the domain to meet the truth set.

**Type 4: parameter questions.** Use the five-step method from the section on parameters, and test the boundary values in the original wording.

**Type 5: translation.** "Which of these means the same as ...?" Translate each English option into standard form, with "for all ... if" and "there exists ... and", and with the domain made explicit. Watch for "any", "a", "no" and "not all".

**Type 6: deduction.** "Given that every A is B and some C is A, which must be true?" Draw the sets. "Every A is B" puts A inside B; "some C is A" puts a point in the overlap of C and A, which is then also in B. So "some C is B" must be true. Be careful with "for all" implying "there exists", which needs a non-empty domain.

# Worked examples
::: example d1 | Four quick verdicts
Decide whether each statement is true or false, and justify each answer.

(a) For all real $x$, $x^2 \ge 0$.
(b) There exists an integer $n$ such that $n^2 = 2$.
(c) For some prime $p$, $p + 2$ is also prime.
(d) For all positive integers $n$, $n^2 - n + 11$ is prime.
--- solution
(a) **True.** A "for all" needs a general argument. For any real $x$: if $x \ge 0$ then $x^2 = x \cdot x \ge 0$; if $x < 0$ then $x^2$ is a product of two negatives, which is positive. Either way $x^2 \ge 0$.

(b) **False.** A "there exists" is false only if no integer works, so we need a general argument. If $|n| \le 1$ then $n^2 \le 1$, and if $|n| \ge 2$ then $n^2 \ge 4$. So $n^2$ is never 2.

(c) **True.** One witness is enough: $p = 3$ is prime and $p + 2 = 5$ is prime. ("Some" means at least one; it does not matter whether there are many such primes.)

(d) **False.** One counterexample is enough. The values for $n = 1, \dots, 10$ are all prime, but at $n = 11$, $n^2 - n + 11 = 121 - 11 + 11 = 121 = 11 \times 11$, which is not prime.

Notice which parts needed arguments and which needed only one value: (a) and (b) needed general reasoning, (c) and (d) needed a single, checked value.
:::

::: example d2 | The domain decides
For each statement, decide whether it is true over (i) the integers and (ii) the real numbers.

(a) For all $x$, $x^2 \ge x$.
(b) There exists $x$ such that $3x = 2$.
(c) For all $x$, if $x^2 > 0$ then $x \ge 1$ or $x \le -1$.
--- solution
(a) Over the integers: **true**. For any integer $x$, $x^2 - x = x(x - 1)$. If $x \ge 1$ both factors are non-negative; if $x \le 0$ both are non-positive. No integer lies strictly between 0 and 1, so these cases cover every integer, and the product is never negative.
Over the reals: **false**. Counterexample $x = \tfrac12$: $x^2 = \tfrac14 < \tfrac12$.

(b) Over the integers: **false**. If $x$ is an integer then $3x$ is a multiple of 3, and 2 is not a multiple of 3.
Over the reals: **true**. Witness $x = \tfrac23$.

(c) Over the integers: **true**. If $x^2 > 0$ then $x \ne 0$, and every non-zero integer satisfies $x \ge 1$ or $x \le -1$.
Over the reals: **false**. Counterexample $x = \tfrac12$: $x^2 = \tfrac14 > 0$, so the hypothesis holds, but $\tfrac12$ is neither $\ge 1$ nor $\le -1$.

The predicates did not change; only the domain did. Every counterexample came from the gap between consecutive integers, which is exactly what the reals fill in.
:::

::: example d2 | Translating restricted quantifiers
Write each statement in the standard form "for all $x$, if ... then ..." or "there exists $x$ such that ... and ...", and decide whether it is true.

(a) Every multiple of 6 that is greater than 10 is a multiple of 4.
(b) Some square of a positive integer is one more than the cube of a positive integer.
(c) No prime number is a multiple of 9.
--- solution
(a) For all integers $x$, if $x$ is a multiple of 6 and $x > 10$, then $x$ is a multiple of 4. **False**: $x = 18$ is a multiple of 6 and greater than 10, but $18 = 4 \times 4 + 2$ is not a multiple of 4. (12 and 24 work, but one counterexample is enough.)

(b) There exists an integer $x$ such that $x$ is the square of a positive integer **and** $x$ is one more than the cube of a positive integer. **True**: $x = 9 = 3^2 = 2^3 + 1$.

(c) For all integers $x$, if $x$ is prime then $x$ is not a multiple of 9. **True**: a multiple of 9 is $9k = 3 \times 3k$, which has 3 as a factor; if $9k$ were prime it would have to equal 3, which is not a multiple of 9.

Notice the pairing: the "every" and "no" statements became "for all ... if", and the "some" statement became "there exists ... and".
:::

::: example d3 | For which k?
Find the set of real values of $k$ for which each statement is true.

(a) There exists a real $x$ such that $x^2 - 2kx + k + 6 < 0$.
(b) For all real $x$, $x^2 - 2kx + k + 6 > 0$.
--- solution
Let $f(x) = x^2 - 2kx + k + 6$. This is a quadratic with positive leading coefficient, so its graph is a U-shaped parabola. Its discriminant is

$$\Delta = (-2k)^2 - 4(k + 6) = 4k^2 - 4k - 24 = 4(k^2 - k - 6) = 4(k - 3)(k + 2).$$

(a) Some part of the graph lies strictly below the $x$-axis exactly when $f$ has two distinct real roots, that is, when $\Delta > 0$:

$$(k - 3)(k + 2) > 0 \iff k < -2 \text{ or } k > 3.$$

(b) The whole graph lies strictly above the axis exactly when $f$ has no real roots, that is, when $\Delta < 0$:

$$(k - 3)(k + 2) < 0 \iff -2 < k < 3.$$

**Boundary check.** At $k = 3$, $f(x) = x^2 - 6x + 9 = (x - 3)^2$, which is zero at $x = 3$ and positive elsewhere. So (a) is false (nothing is negative) and (b) is false ($x = 3$ is a counterexample). At $k = -2$, $f(x) = x^2 + 4x + 4 = (x + 2)^2$, with the same conclusions.

So (a) holds for $k < -2$ or $k > 3$; (b) holds for $-2 < k < 3$; and at $k = -2$ and $k = 3$ neither holds. The two statements are not negations of each other, which is why the boundary belongs to neither set.
:::

::: example d3 | What must be true?
Let S be a set of real numbers. Which of the following statements **must** be true, whatever S is?

I. If every element of S is positive, then some element of S is positive.
II. If some element of S is greater than 1, then some element of S is positive.
III. If every element of S is greater than 1, then every element of S is positive.
--- solution
**I is not necessarily true.** If S is the empty set, the hypothesis "every element of S is positive" is vacuously true (there is no element to be a counterexample), but the conclusion "some element of S is positive" is false (there is no witness). So with S empty, I has a true hypothesis and a false conclusion. For non-empty S, I would hold, but the question says "whatever S is".

**II must be true.** If some element $s$ of S has $s > 1$, then $s > 0$, so the same $s$ is a witness for "some element is positive".

**III must be true.** Let $s$ be any element of S. By the hypothesis, $s > 1$, so $s > 0$. Since $s$ was arbitrary, every element is positive. (If S is empty, the conclusion is vacuously true, so III holds then too.)

Answer: **II and III only**. The trap is I, which feels obvious but fails for the empty set. "For all" implies "there exists" only when the domain is known to be non-empty.
:::

::: stretch | A quadratic on an interval
For a real constant $k$, let $g(x) = x^2 - kx + 1$, and consider the two statements:

S($k$): for all $x$ in the interval $0 \le x \le 2$, $g(x) > 0$.
T($k$): there exists $x$ in the interval $0 \le x \le 2$ such that $g(x) < 0$.

(a) Show that S(3) is false and S(1) is true.
(b) Find the set of all $k$ for which S($k$) is true, and the set of all $k$ for which T($k$) is true.
(c) Explain why using the discriminant of $g$ alone would give the wrong answer to (b).
--- solution
(a) For S(3), $g(x) = x^2 - 3x + 1$, and $g(1) = 1 - 3 + 1 = -1 < 0$. Since $1$ lies in the interval, $x = 1$ is a counterexample, so S(3) is false. For S(1), $g(x) = x^2 - x + 1 = (x - \tfrac12)^2 + \tfrac34 \ge \tfrac34 > 0$ for every real $x$, in particular for every $x$ in the interval, so S(1) is true.

(b) At $x = 0$, $g(0) = 1 > 0$ for every $k$, so only $0 < x \le 2$ needs thought. For such $x$ we may divide by $x > 0$:

$$g(x) > 0 \iff x^2 + 1 > kx \iff k < x + \frac1x.$$

So S($k$) holds exactly when $k < x + \tfrac1x$ for **every** $x$ in $(0, 2]$, that is, when $k$ is less than the smallest value of $h(x) = x + \tfrac1x$ on that interval. Now $h(x) - 2 = \dfrac{x^2 - 2x + 1}{x} = \dfrac{(x - 1)^2}{x} \ge 0$ for $x > 0$, with equality only at $x = 1$, which is in the interval. So the smallest value is $h(1) = 2$, and

**S($k$) is true exactly when $k < 2$.**

Similarly, $g(x) < 0 \iff k > x + \tfrac1x$ for $x > 0$, and T($k$) holds exactly when $k > h(x)$ for **at least one** $x$ in $(0, 2]$, that is, when $k$ exceeds the smallest value of $h$. So

**T($k$) is true exactly when $k > 2$.**

At $k = 2$, $g(x) = (x - 1)^2$, which is zero at $x = 1$: S(2) is false ($x = 1$ is a counterexample) and T(2) is false (nothing is negative).

(c) The discriminant of $g$ is $k^2 - 4$, which is negative exactly when $-2 < k < 2$. That would suggest S($k$) is true only for $-2 < k < 2$. But for $k \le -2$, the roots of $g$ are negative (their product is 1 and their sum is $k < 0$), so they lie outside the interval $0 \le x \le 2$, and $g$ is positive throughout the interval. For example, at $k = -5$, $g(x) = x^2 + 5x + 1 \ge 1$ for $x \ge 0$. A "for all" over an interval only cares about the graph **on that interval**, so roots elsewhere do not matter. The full answer, $k < 2$, includes all $k \le -2$ as well.
:::

# Common mistakes
- Reading "some" as "more than one" or as "some but not all". In mathematics it means "at least one", and it is consistent with "all".
- Trying to prove a "for all" statement by checking examples. Examples can only disprove it (one counterexample) or support a guess.
- Trying to disprove a "there exists" statement with one failing example. You must show every value fails.
- Using a counterexample or witness from outside the domain, such as a fraction in a statement about integers.
- Translating "some A is B" with "if" (which makes it vacuously true) or "every A is B" with "and" (which makes it claim everything is A).
- Distributing "for all" over "or", or "there exists" over "and". "Every integer is even or odd" is true; "every integer is even, or every integer is odd" is false.
- Assuming "for all" implies "there exists" when the set might be empty.
- Treating "for all $x$, $f(x) > 0$" and "there exists $x$ with $f(x) < 0$" as negations of each other, and so mishandling the boundary case where $f$ touches zero.
- Reading "any" as always meaning "every".

# Exam technique
- For every quantified statement, write its three parts in the margin: quantifier, domain, predicate. Many errors vanish once the domain is written down.
- For "for all", hunt for counterexamples first, at 0, 1, 2, negative numbers, fractions between 0 and 1, boundaries and very large values. For "there exists", hunt for a witness first.
- When you find a counterexample, check it explicitly: it is in the domain, it satisfies any hypothesis, and it breaks the conclusion.
- Rewrite "every A is B" as "for all, if A then B" and "some A is B" as "there exists, A and B" before reasoning.
- In parameter questions, always substitute the boundary values of the parameter into the original wording. The difference between $<$ and $\le$ in the options is usually decided there.
- In "how many of these are true?" questions, settle every statement and write T or F with a reason; do not stop at the first true one.
- There is no penalty for wrong answers in the TMUA. If time is short, eliminate options whose truth you can settle with a single value, then guess among the rest.

# Board notes
- TMUA: Arg3 asks candidates to understand and use "for all", "for some (meaning for at least one)" and "there exists"; Arg4 asks them to negate statements using these terms. Symbols such as $\forall$ and $\exists$ will not be required, but they are a useful private shorthand.
- A-level Mathematics (AQA 7357, Edexcel 9MA0, OCR H240): quantifiers appear informally in proof, through disproof by counterexample (a "for all" claim refuted by one value) and proof by exhaustion over a finite set. The words "for all" and "there exists" are used, but the symbols are not required.
- A-level Further Mathematics: proof by induction proves a "for all positive integers $n$" statement, and its structure is a careful handling of that quantifier.
- Cambridge Computer Science Part IA Discrete Mathematics: quantifiers are written as $\forall$ and $\exists$ from the first lectures, with the same truth conditions, the same restricted forms ("$\forall x.\ P(x) \Rightarrow Q(x)$", "$\exists x.\ P(x) \land Q(x)$") and the same distribution laws.

# Connections
- True, false and statements: open sentences become statements by substitution or quantification; hidden quantifiers in everyday mathematics.
- If A then B: an implication with a variable carries a hidden "for all", and a counterexample makes the hypothesis true and the conclusion false.
- Order of quantifiers: the next lesson, on "for all ... there exists" versus "there exists ... for all".
- Negating quantified statements: "not for all" is "there exists ... not", and "not there exists" is "for all ... not".
- Negating compound statements: De Morgan's laws, which are the finite version of the quantifier rules.
- Computer Science: universal and existential claims about programs (correctness versus worst case), and database queries with "all" and "some".

# Summary
- A quantified statement has a quantifier, a domain and a predicate. Change any of them and the truth value may change.
- "For all $x$, P($x$)" is true when the truth set of P is the whole domain; it is disproved by one counterexample and proved by a general argument.
- "There exists $x$ such that P($x$)" (also "for some", "for at least one") is true when the truth set is not empty; it is proved by one witness and disproved by a general argument.
- "Some" means at least one, and it is consistent with "all".
- "Every A is B" is "for all $x$, if A then B"; "some A is B" is "there exists $x$ with A and B"; "no A is B" is "for all $x$, if A then not B".
- "For all" distributes over "and", and "there exists" over "or"; neither distributes over the other connective.
- Over the empty set, every "for all" is true and every "there exists" is false; so "for all" implies "there exists" only for a non-empty domain.
- In parameter questions, "for all $x$, $f(x) > 0$" and "there exists $x$ with $f(x) < 0$" can both be false at a boundary value.

# Sources
- UAT-UK, *TMUA Content Specification*, Paper 2 Section 2, Arg3 ("for all", "for some (meaning for at least one)", "there exists") and Arg4, and the note that symbolic notation is not required. Via esat-tmua.ac.uk/prepare.
- UAT-UK, *Notes on Logic and Proof* (June 2025), sections on quantifiers, on combining "for all" and "there exists" (including the square-root example), and on negating "for all" and "there exists".
- Richard Hammack, *Book of Proof* (3rd edition, free online), Chapter 2, section 2.7 (quantifiers) and section 2.9 (translating English to symbolic logic).
- MIT 6.042J, *Mathematics for Computer Science* (Lehman, Leighton and Meyer), Chapter 3, section on predicate formulas and quantifiers.

# Retrieval
Q: What are the three parts of a quantified statement?
A: The quantifier, the domain and the predicate (open sentence).
Q: In the TMUA specification, what does "for some" mean?
A: For at least one.
Q: How do you disprove "for all x, P(x)"?
A: Give one counterexample: a value in the domain at which P fails.
Q: How do you disprove "there exists x such that P(x)"?
A: Show by a general argument that P(x) fails for every x in the domain.
Q: Translate "every A is B" into standard form.
A: For all x, if x is A then x is B.
Q: Translate "some A is B" into standard form.
A: There exists x such that x is A and x is B.
Q: Does "for all" distribute over "or"?
A: No: "every integer is even or odd" is true, but "every integer is even, or every integer is odd" is false.
Q: Over the empty set, what are the truth values of "for all x, P(x)" and "there exists x, P(x)"?
A: "For all" is true (vacuously); "there exists" is false.
Q: Over a finite domain {1, 2, 3}, what is "there exists n, P(n)" as a compound statement?
A: P(1) or P(2) or P(3).
Q: In Worked example 1(d), what is the smallest positive integer n for which n² − n + 11 is not prime?
A: 11, since 121 = 11².
Q: For which b is "for all real x, x² + bx + 4 > 0" true?
A: −4 < b < 4.

# Questions
::: q mcq d1 id=qtf-01 sec=1 kind=detail
According to the TMUA content specification, what does the term "for some" mean?
- [ ] For more than one
- [ ] For some but not all
- [x] For at least one
- [ ] For exactly one
- [ ] For most
--- explanation
Arg3 says "for some" means "for at least one". It does not mean "more than one", "not all" or "exactly one". A "for some" statement is true even if the predicate holds for every value.
:::

::: q mcq d1 id=qtf-02 sec=2
Which of the following is a statement (definitely true or definitely false)?
- [ ] $x + 1 = 3$
- [ ] $n$ is a prime number.
- [x] There exists a real number $x$ such that $x + 1 = 3$.
- [ ] $x^2 > x$
- [ ] $y$ is greater than $x$.
--- explanation
The other options are open sentences: their truth depends on the values of the variables. Quantifying the variable turns an open sentence into a statement. "There exists a real $x$ with $x + 1 = 3$" is a true statement, with witness $x = 2$.
:::

::: q mcq d2 id=qtf-03 sec=3
Which of these statements is true for all real numbers $x$?
- [ ] $x^2 > 0$
- [ ] $x^2 \ge x$
- [x] $|x| \ge x$
- [ ] $\sqrt{x^2} = x$
- [ ] $x^3 \ge x$
--- explanation
If $x \ge 0$ then $|x| = x$, and if $x < 0$ then $|x| = -x > 0 > x$, so $|x| \ge x$ always. The others each have a counterexample: $x = 0$ for $x^2 > 0$; $x = \tfrac12$ for $x^2 \ge x$; $x = -3$ for $\sqrt{x^2} = x$; $x = \tfrac12$ for $x^3 \ge x$ (since $\tfrac18 < \tfrac12$).
:::

::: q mcq d1 id=qtf-04 sec=3 kind=detail
How many counterexamples are needed to show that a "for all" statement is false?
- [x] One
- [ ] Two
- [ ] Infinitely many
- [ ] One for each element of the domain
- [ ] It cannot be shown false by counterexamples.
--- explanation
A "for all" statement claims the predicate holds for every element of the domain. A single element at which it fails is enough to make the claim false.
:::

::: q mcq d1 id=qtf-05 sec=4
Is the statement "some prime numbers are even" true or false?
- [ ] False, because only one prime is even.
- [ ] False, because "some" means "more than one".
- [x] True, because 2 is a prime that is even.
- [ ] True, because most primes are even.
- [ ] It is not a statement.
--- explanation
"Some primes are even" means "there exists a prime that is even". The prime 2 is a witness, so the statement is true. In mathematics "some" means "at least one", so one example is enough.
:::

::: q mcq d2 id=qtf-06 sec=4 kind=detail
Which of the following is true?
- [ ] "Some real numbers satisfy $x^2 \ge 0$" is false, because all real numbers do.
- [x] "Some real numbers satisfy $x^2 \ge 0$" is true, because "some" is consistent with "all".
- [ ] "Some real numbers satisfy $x^2 \ge 0$" is not a statement.
- [ ] "Some real numbers satisfy $x^2 \ge 0$" means "not every real number satisfies $x^2 \ge 0$".
- [ ] "Some real numbers satisfy $x^2 \ge 0$" is true only if we can name every such number.
--- explanation
"Some" means "at least one", and a "there exists" statement does not require the predicate to fail elsewhere. Any real number, such as 0, is a witness. The fourth option reads "some" as "not all", which is the everyday meaning that mathematics rejects.
:::

::: q mcq d2 id=qtf-07 sec=5
A student wants to show that the statement "there exists a positive integer $n$ such that $n^2 + n$ is odd" is **false**. Which of the following would be a valid way to do this?
- [ ] Check that $n^2 + n$ is even for $n = 1, 2, 3, 4, 5$.
- [ ] Find one positive integer $n$ for which $n^2 + n$ is even.
- [x] Show that $n^2 + n = n(n + 1)$ is even for every positive integer $n$.
- [ ] Find one positive integer $n$ for which $n^2 + n$ is odd.
- [ ] Show that $n^2 + n$ is even for infinitely many $n$.
--- explanation
A "there exists" statement is false only if the predicate fails for every value in the domain, so a general argument is needed: $n(n + 1)$ is a product of consecutive integers and is always even. Checking finitely many values, or infinitely many but not all, is not enough. Finding an odd value would prove the statement true, not false (and none exists).
:::

::: q mcq d2 id=qtf-08 sec=6
Over which of the following domains is the statement "for all $x$, $x^2 \ge x$" true?
- [ ] The real numbers
- [ ] The rational numbers
- [x] The integers
- [ ] The positive real numbers
- [ ] The real numbers between 0 and 1
--- explanation
$x^2 - x = x(x - 1)$ is negative exactly when $0 < x < 1$. The integers contain no number strictly between 0 and 1, so the statement is true over the integers. Every other domain listed contains $x = \tfrac12$, where $\tfrac14 < \tfrac12$.
:::

::: q mcq d2 id=qtf-09 sec=6 kind=detail
Let S be the empty set. Which of the following is true?
- [x] "Every element of S is greater than 100" is true, and "some element of S is greater than 100" is false.
- [ ] Both statements are true.
- [ ] Both statements are false.
- [ ] "Every element of S is greater than 100" is false, and "some element of S is greater than 100" is true.
- [ ] Neither is a statement, because S has no elements.
--- explanation
A "for all" over the empty set is vacuously true: there is no element to be a counterexample. A "there exists" over the empty set is false: there is no element to be a witness.
:::

::: q mcq d2 id=qtf-10 sec=6
Consider the statement "there exists $x$ such that $x^2 = 2$". Which is correct?
- [ ] It is true over the rational numbers and over the real numbers.
- [x] It is false over the rational numbers and true over the real numbers.
- [ ] It is true over the integers.
- [ ] It is false over every domain, because $\sqrt 2$ is irrational.
- [ ] Its truth does not depend on the domain.
--- explanation
Over the reals, $x = \sqrt 2$ is a witness. Over the rationals there is no witness, because $\sqrt 2$ (and $-\sqrt 2$) are irrational, and over the integers there is none either. The same predicate and quantifier give different truth values over different domains.
:::

::: q mcq d2 id=qtf-11 sec=7
Which is the correct standard form of "every multiple of 4 is even"?
- [ ] For all integers $n$, $n$ is a multiple of 4 and $n$ is even.
- [x] For all integers $n$, if $n$ is a multiple of 4 then $n$ is even.
- [ ] There exists an integer $n$ such that $n$ is a multiple of 4 and $n$ is even.
- [ ] For all integers $n$, if $n$ is even then $n$ is a multiple of 4.
- [ ] There exists an integer $n$ such that if $n$ is a multiple of 4 then $n$ is even.
--- explanation
"Every A is B" is "for all, if A then B". The first option claims every integer is a multiple of 4, which is false at $n = 1$. The fourth option is the converse, also false ($n = 2$). The last uses "there exists" with "if", which is vacuously true for any $n$ that is not a multiple of 4.
:::

::: q mcq d3 id=qtf-12 sec=7 kind=detail
Is the statement "there exists a real number $x$ such that, if $x > 5$, then $x^2 < 0$" true or false?
- [ ] False, because $x^2 < 0$ is impossible for real $x$.
- [ ] False, because every $x > 5$ has $x^2 > 25$.
- [x] True, because any $x \le 5$, such as $x = 0$, makes the implication vacuously true.
- [ ] True, because $x = 6$ is a witness.
- [ ] It is not a statement.
--- explanation
The witness only needs to make the implication true, and an implication with a false hypothesis is true. $x = 0$ gives "if $0 > 5$ then $0 < 0$", which is vacuously true. This is why "there exists" should be paired with "and", not "if": "there exists $x$ with $x > 5$ and $x^2 < 0$" would be false. $x = 6$ is not a witness: it makes the hypothesis true and the conclusion false.
:::

::: q mcq d2 id=qtf-13 sec=8
Which statement is logically equivalent to "for all $x$, P($x$) and Q($x$)"?
- [x] (For all $x$, P($x$)) and (for all $x$, Q($x$)).
- [ ] (For all $x$, P($x$)) or (for all $x$, Q($x$)).
- [ ] (There exists $x$, P($x$)) and (there exists $x$, Q($x$)).
- [ ] For all $x$, P($x$) or Q($x$).
- [ ] There exists $x$ such that P($x$) and Q($x$).
--- explanation
Both sides say every $x$ has both properties, so "for all" distributes over "and". The second and fourth options are weaker: each allows some $x$ to fail P. The third and last say only that something has the properties, which is much weaker (and false over an empty domain even when the original is true).
:::

::: q mcq d2 id=qtf-14 sec=8
Over the integers, consider:

I. For all $n$, $n$ is even or $n$ is odd.
II. (For all $n$, $n$ is even) or (for all $n$, $n$ is odd).
III. There exists $n$ such that $n$ is even and $n$ is odd.
IV. (There exists $n$ such that $n$ is even) and (there exists $n$ such that $n$ is odd).

Which are true?
- [ ] I only
- [x] I and IV only
- [ ] I and II only
- [ ] II and III only
- [ ] I, II, III and IV
--- explanation
I is true: each integer is one or the other. II is false: neither half holds. III is false: no integer is both. IV is true: witnesses 2 and 3, which may be different. So "for all" does not distribute over "or" (I versus II), and "there exists" does not distribute over "and" (III versus IV).
:::

::: q mcq d2 id=qtf-15 sec=9
Which statement means the same as "no even number greater than 2 is prime"?
- [ ] There exists an even number greater than 2 that is not prime.
- [x] For all integers $n$, if $n$ is even and $n > 2$, then $n$ is not prime.
- [ ] For all integers $n$, if $n$ is not prime then $n$ is even and $n > 2$.
- [ ] Not every even number greater than 2 is prime.
- [ ] For all integers $n$, $n$ is even and $n > 2$ and $n$ is not prime.
--- explanation
"No A is B" is "for all, if A then not B". The first and fourth options are much weaker: they say only that at least one even number above 2 is not prime. The third is a different (false) implication: 9 is not prime but is odd. The last claims every integer is even, which is false.
:::

::: q mcq d2 id=qtf-16 sec=9
"Not every student in the class passed." Which statement has the same meaning?
- [ ] Every student in the class failed.
- [ ] No student in the class passed.
- [x] At least one student in the class did not pass.
- [ ] Exactly one student in the class did not pass.
- [ ] Most students in the class did not pass.
--- explanation
"Not every" is "there exists ... not": some student did not pass. The first two options are far stronger. "Exactly one" adds a uniqueness claim that was never made.
:::

::: q mcq d2 id=qtf-17 sec=9 kind=detail
Which of the following statements is true?
- [ ] There is exactly one real number $x$ such that $x^2 = 4$.
- [x] There is exactly one real number $x$ such that $x^3 = 8$.
- [ ] There is exactly one integer $n$ such that $n^2 < 2$.
- [ ] There is exactly one real number $x$ such that $x^2 = -1$.
- [ ] There is exactly one prime that is odd.
--- explanation
"Exactly one" means existence and uniqueness. $x^3 = 8$ has the single real solution $x = 2$, since $x^3$ is strictly increasing. $x^2 = 4$ has two solutions, $\pm 2$. $n^2 < 2$ holds for $n = -1, 0, 1$. $x^2 = -1$ has no real solution, so existence fails. There are infinitely many odd primes.
:::

::: q mcq d2 id=qtf-18 sec=10
For which real values of $k$ is the statement "for all real $x$, $x^2 + kx + 9 > 0$" true?
- [ ] $k < -6$ or $k > 6$
- [ ] $-6 \le k \le 6$
- [x] $-6 < k < 6$
- [ ] $-3 < k < 3$
- [ ] $k > 6$
--- explanation
The quadratic has positive leading coefficient, so it is positive for every $x$ exactly when it has no real roots: $k^2 - 36 < 0$, so $-6 < k < 6$. At $k = \pm 6$ it is $(x \pm 3)^2$, which equals zero at $x = \mp 3$, so the strict inequality fails there and the boundaries are excluded.
:::

::: q numeric d2 id=qtf-19 sec=10 answer=13 tol=0
For how many **integers** $k$ is the following statement **false**? "There exists a real number $x$ such that $x^2 + kx + 9 < 0$."
--- explanation
The statement is true exactly when the parabola dips below the axis, that is, when $k^2 - 36 > 0$. It is false when $k^2 \le 36$, that is, $-6 \le k \le 6$. The boundaries are included, because at $k = \pm 6$ the quadratic only touches zero and is never negative. The integers from $-6$ to 6 number **13**.
:::

::: q mcq d2 id=qtf-20 sec=11
Consider "for all real numbers $x$ and $y$, if $x < y$ then $x^2 < y^2$". Which of the following is a counterexample?
- [ ] $x = 1$, $y = 2$
- [ ] $x = 2$, $y = 1$
- [x] $x = -2$, $y = 1$
- [ ] $x = -1$, $y = -2$
- [ ] There is no counterexample.
--- explanation
A counterexample is a pair making the hypothesis true and the conclusion false. With $x = -2$, $y = 1$: $-2 < 1$, but $x^2 = 4$ is not less than $y^2 = 1$. The pair $(1, 2)$ satisfies both parts. The pairs $(2, 1)$ and $(-1, -2)$ make the hypothesis false, so they cannot be counterexamples.
:::

::: q mcq d1 id=qtf-21 sec=12 kind=detail
Over the domain $\{1, 2, 3\}$, the statement "for all $n$, P($n$)" is equivalent to:
- [x] P(1) and P(2) and P(3)
- [ ] P(1) or P(2) or P(3)
- [ ] P(1) and not P(2) and not P(3)
- [ ] P(3)
- [ ] Exactly one of P(1), P(2), P(3)
--- explanation
"For all" over a finite domain is a long "and": every one of the instances must hold. "There exists" is the long "or".
:::

::: q mcq d3 id=qtf-22 sec=13
How many of the following statements are true?

I. For all real $x$, $x^2 - 4x + 4 \ge 0$.
II. There exists a positive integer $n$ such that $n^2 + 1$ is divisible by 3.
III. Every prime greater than 3 is one more or one less than a multiple of 6.
IV. Some real number $x$ satisfies $x^2 + x + 1 = 0$.
- [ ] 0
- [ ] 1
- [x] 2
- [ ] 3
- [ ] 4
--- explanation
I is true: $x^2 - 4x + 4 = (x - 2)^2 \ge 0$. II is false: a square leaves remainder 0 or 1 on division by 3, so $n^2 + 1$ leaves 1 or 2, never 0. III is true: a prime $p > 3$ is not divisible by 2 or 3, so it is not of the form $6k$, $6k + 2$, $6k + 3$ or $6k + 4$, leaving $6k + 1$ and $6k + 5 = 6(k + 1) - 1$. IV is false: the discriminant is $1 - 4 = -3 < 0$. So **2** are true.
:::

::: q written d2 id=qtf-23 sec=5 marks=4
(a) Prove that there exists a positive integer $n$ such that $n^2 + n + 41$ is not prime.
(b) Prove that for every integer $n$, $n^3 - n$ is divisible by 6.
(c) Explain why the methods you used in (a) and (b) are different.
--- markscheme
- B1 (a) Gives a valid witness with a check, for example $n = 40$: $1600 + 40 + 41 = 1681 = 41^2$ (or $n = 41$: $41 \times 43$).
- M1 (b) Factorises $n^3 - n = (n - 1)n(n + 1)$ and identifies three consecutive integers, for an arbitrary integer $n$.
- A1 (b) Argues that among three consecutive integers one is divisible by 3 and at least one is even, so the product is divisible by 2 and by 3, hence by 6.
- B1 (c) Explains that a "there exists" is proved by one witness, while a "for all" needs an argument valid for an arbitrary element of the domain.
--- model
(a) Take $n = 40$. Then $n^2 + n + 41 = 1600 + 40 + 41 = 1681 = 41 \times 41$, which is not prime. So such an $n$ exists.
(b) Let $n$ be any integer. Then $n^3 - n = n(n^2 - 1) = (n - 1)n(n + 1)$, a product of three consecutive integers. One of any three consecutive integers is a multiple of 3, and at least one of any two consecutive integers is even, so the product is divisible by 3 and by 2. Since 2 and 3 have no common factor, it is divisible by 6. As $n$ was arbitrary, this holds for every integer.
(c) Part (a) is a "there exists" statement, so a single checked witness proves it. Part (b) is a "for all" statement, so checking examples would prove nothing; the argument had to work for an arbitrary integer.
--- explanation
This question is the asymmetry table in action: one value proves a "there exists", a general argument proves a "for all".
:::

::: q written d3 id=qtf-24 sec=10 marks=5
Find the set of all real values of $k$ for which the statement "for all real $x$, $kx^2 + 4x + k > 0$" is true. Justify your answer fully, including the case $k = 0$.
--- markscheme
- B1 Deals with $k = 0$: the expression is $4x$, which is not positive at, for example, $x = -1$, so the statement is false.
- B1 Deals with $k < 0$: the parabola opens downwards, so it is negative for large $|x|$ (for example at large $x$), so the statement is false.
- M1 For $k > 0$, requires no real roots: discriminant $16 - 4k^2 < 0$.
- A1 Obtains $k^2 > 4$, and with $k > 0$, $k > 2$.
- A1 Checks the boundary $k = 2$: $2x^2 + 4x + 2 = 2(x + 1)^2$, which is zero at $x = -1$, so excluded. Final answer $k > 2$.
--- model
If $k = 0$ the expression is $4x$, which equals $-4$ at $x = -1$, so the statement is false.
If $k < 0$ the graph is a parabola opening downwards, so the expression is negative for all sufficiently large $|x|$; the statement is false.
If $k > 0$ the parabola opens upwards, and the expression is positive for every real $x$ exactly when it has no real roots, that is, when the discriminant $16 - 4k^2 < 0$, which gives $k^2 > 4$, so (as $k > 0$) $k > 2$. At $k = 2$, the expression is $2x^2 + 4x + 2 = 2(x + 1)^2$, which is zero at $x = -1$, so $k = 2$ is excluded.
So the statement is true exactly when $k > 2$.
--- explanation
The discriminant condition alone gives $k < -2$ or $k > 2$, but for $k < -2$ the parabola opens downwards, so it is certainly not positive everywhere. Checking the sign of the leading coefficient, and the degenerate case $k = 0$, is essential.
:::

::: q written d2 id=qtf-25 sec=6 marks=3
Let S be a set of real numbers. Explain whether the statement "if every element of S is positive, then some element of S is positive" must be true. If it need not be true, state an extra condition on S that makes it true, and prove it under that condition.
--- markscheme
- B1 States that it need not be true, giving S empty as the counterexample: the hypothesis is vacuously true and the conclusion is false.
- B1 States the condition that S is non-empty.
- B1 Proves it: if S is non-empty, choose an element $s$ of S; by the hypothesis $s > 0$, so $s$ is a witness for "some element is positive".
--- model
It need not be true. If S is the empty set, "every element of S is positive" is vacuously true (there is no counterexample), but "some element of S is positive" is false (there is no witness). So the implication has a true hypothesis and a false conclusion.
If S is non-empty, the statement is true: choose any element $s$ of S. By the hypothesis, $s$ is positive, so $s$ is a witness for "some element of S is positive".
--- explanation
"For all" implies "there exists" only for a non-empty domain. Over the empty set the two quantifiers behave in opposite ways.
:::

::: q numeric d1 id=qtf-26 sec=3 kind=detail answer=11 tol=0
In this lesson, the statement "for all positive integers $n$, $n^2 - n + 11$ is prime" is shown to be false. What is the smallest positive integer $n$ for which $n^2 - n + 11$ is not prime?
--- explanation
For $n = 1, \dots, 10$ the values 11, 13, 17, 23, 31, 41, 53, 67, 83, 101 are all prime. At $n = 11$ the value is $121 = 11^2$, so the answer is **11**.
:::

::: q mcq d2 id=qtf-27 sec=10 kind=detail
In Worked example 4, with $f(x) = x^2 - 2kx + k + 6$, what happens at $k = 3$?
- [ ] "For all real $x$, $f(x) > 0$" is true.
- [ ] "There exists a real $x$ with $f(x) < 0$" is true.
- [x] Both "for all real $x$, $f(x) > 0$" and "there exists a real $x$ with $f(x) < 0$" are false.
- [ ] Both statements are true.
- [ ] $f$ has two distinct real roots.
--- explanation
At $k = 3$, $f(x) = (x - 3)^2$, which is zero at $x = 3$ and positive elsewhere. So $x = 3$ is a counterexample to "for all, $f(x) > 0$", and nothing is negative, so the "there exists" statement is false too. The discriminant is zero, so there is one repeated root, not two distinct roots.
:::
