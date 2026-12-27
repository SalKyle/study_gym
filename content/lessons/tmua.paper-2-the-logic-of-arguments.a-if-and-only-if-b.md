---
id: tmua.paper-2-the-logic-of-arguments.a-if-and-only-if-b
title: A if and only if B
version: 1
updated: 2026-12-27
minutes: 100
---
# Objectives
- State exactly what "A if and only if B" means, as the combination of "A if B" and "A only if B", and write it with the symbol $\Leftrightarrow$.
- Know the truth table of "if and only if" and its equivalent forms, including "not A iff not B" and the negation "exactly one of A and B".
- Decide whether an "if and only if" statement with a variable is true by comparing solution sets, and disprove one with a counterexample in either direction.
- Prove an "if and only if" statement by proving both directions, labelling correctly which is the "if" part and which is the "only if" part.
- Judge whether each step in a chain of $\Leftrightarrow$ working is genuinely reversible, and spot the steps (squaring, dividing, multiplying by an expression) that are not.
- Recognise the many wordings of "if and only if" and use characterisations ("the following are equivalent") efficiently.

# Prerequisites
- The lessons *If A then B*, *A if B and A only if B*, *Converse of a statement*, *Contrapositive of a statement* and *Necessary and sufficient conditions*.
- Solving linear and quadratic equations and inequalities; parity and remainders; the floor function.

# Why "if and only if" matters
Most statements in mathematics go one way. "If $n$ is divisible by 4 then $n$ is even" is true, and its converse is false. But some of the most useful facts go both ways at once: the two statements involved are true in exactly the same situations. Mathematicians say these with the phrase **"if and only if"**, often shortened to **"iff"**. Here are three from the TMUA Notes on Logic and Proof:

- an integer is even if and only if it is not odd;
- an integer is divisible by 9 if and only if the sum of its digits is divisible by 9;
- $\lfloor x \rfloor = \lceil x \rceil$ if and only if $x$ is an integer.

The TMUA content specification lists "A if and only if B" among the statement forms of the logic of arguments, next to *if A then B*, "A if B", "A only if B", the converse and the contrapositive. In Paper 2 it turns up in three ways: you will be asked to decide whether an iff statement is true, to recognise which of several statements is equivalent to a given one, and (in the proof questions) to judge whether an argument has really established both directions. The last of these catches many strong candidates: an argument that proves one direction carefully and then announces "hence A if and only if B" is incomplete, and the TMUA likes to offer you exactly that argument and ask what is wrong with it.

Beyond the TMUA, iff statements are the backbone of university mathematics. A **characterisation** of an object is an iff statement: "a square matrix is invertible if and only if its determinant is non-zero"; "a graph is a tree if and only if it is connected and has one fewer edge than vertices". When you are asked at Cambridge to prove such a result, you will be expected to say clearly "($\Rightarrow$) …" and "($\Leftarrow$) …" and to prove each direction separately.

Here is the whole lesson in one line:

> **A if and only if B** means **(if A then B) and (if B then A)**. A and B are true together and false together.

Pause and predict: for real $x$, is "$x^2 = 9$ if and only if $x = 3$" true? Which half of it fails, if either? Decide before reading on.

(Answer: false. The half *if $x = 3$ then $x^2 = 9$* is true, but the half *if $x^2 = 9$ then $x = 3$* fails at $x = -3$. One failing half is enough to make the whole statement false.)

# Building "if and only if" from "if" and "only if"
The phrase is not a new idea. It is literally two old ideas joined by "and".

- "A **if** B" means *if B then A* ($A \Leftarrow B$).
- "A **only if** B" means *if A then B* ($A \Rightarrow B$).
- "A **if and only if** B" means both of these: $A \Leftarrow B$ **and** $A \Rightarrow B$, written $A \Leftrightarrow B$.

So

$$A \Leftrightarrow B \quad\equiv\quad (A \Rightarrow B) \text{ and } (B \Rightarrow A).$$

The double arrow is read "A is equivalent to B", or in the A-level notation lists "A implies and is implied by B". It points both ways because the statement works in both directions.

In the language of the previous lesson, $A \Rightarrow B$ says A is sufficient for B, and $B \Rightarrow A$ says A is necessary for B. So

$$\text{A if and only if B} \quad\equiv\quad \text{A is necessary and sufficient for B}.$$

This is why mathematicians love iff statements. A necessary and sufficient condition is a perfect substitute: wherever you need to know whether B holds, you can check A instead, and the answer will always be the same. The digit-sum test for 9 is useful precisely because it is iff. If it were only sufficient, a "no" from the test would tell you nothing; if it were only necessary, a "yes" would tell you nothing. Because it is both, every answer the test gives is final.

Notice also that iff is **symmetric**. "A iff B" and "B iff A" are the same statement, because the two halves just swap places. That is not true of "if" or "only if" on their own: "A if B" and "B if A" are converses, and can have different truth values. A good check after you translate an iff statement is to read it backwards and confirm it still says the same thing.

Here is one way to see the structure at a glance, with the clauses written in the order the sentence gives them:

| Wording | Arrow | Halves |
|---|---|---|
| A if B | $A \Leftarrow B$ | one |
| A only if B | $A \Rightarrow B$ | one |
| A if and only if B | $A \Leftrightarrow B$ | both |

# The truth table of "if and only if"
Since $A \Leftrightarrow B$ is the conjunction of two implications, we can build its truth table from theirs. Recall that an implication is false only when its hypothesis is true and its conclusion false.

| A | B | $A \Rightarrow B$ | $B \Rightarrow A$ | $A \Leftrightarrow B$ |
|---|---|---|---|---|
| T | T | T | T | **T** |
| T | F | F | T | **F** |
| F | T | T | F | **F** |
| F | F | T | T | **T** |

Read the last column: **$A \Leftrightarrow B$ is true exactly when A and B have the same truth value**, both true or both false. It is false exactly when they differ. The TMUA Notes describe it this way: when "A iff B" is true, the two statements are true in the same circumstances and false in the same circumstances.

This gives a third equivalent form, read straight off the table:

$$A \Leftrightarrow B \quad\equiv\quad (A \text{ and } B) \text{ or } (\text{not } A \text{ and not } B).$$

::: viz truthtable vars=A,B quiz=yes | Fill in all three columns, then check. All three should come out identical, true in the first and last rows only. Then notice which rows the first column needs both halves to rule out.
A <-> B
(A -> B) and (B -> A)
(A and B) or (not A and not B)
:::

Two further consequences of "same truth value" are worth having ready.

**Negating both sides changes nothing.** If A and B always agree, then so do not A and not B. So

$$A \Leftrightarrow B \quad\equiv\quad \text{not } A \Leftrightarrow \text{not } B.$$

For example, "$n$ is even iff $n^2$ is even" is the same statement as "$n$ is odd iff $n^2$ is odd". This is the iff version of the contrapositive: each half of one is the contrapositive of a half of the other.

**The negation of iff is "exactly one".** "A iff B" is false exactly when A and B differ, that is, when exactly one of them is true. So

$$\text{not}(A \Leftrightarrow B) \quad\equiv\quad (A \text{ and not } B) \text{ or } (B \text{ and not } A) \quad\equiv\quad A \Leftrightarrow \text{not } B.$$

That last form surprises people, but check it on the table: "A iff not B" is true exactly when A and not B agree, which is exactly when A and B differ. Computer scientists call this connective **exclusive or** (XOR), and it will reappear when you meet logic gates.

Pause and predict: what is the negation of "the light is on if and only if the switch is up"? (Answer: "exactly one of these holds: the light is on, the switch is up". Equivalently, "the light is on if and only if the switch is down". Note that "the light is off if and only if the switch is down" is not the negation: it says the same as the original.)

# The set picture: equal solution sets
For statements about a variable, "for all $x$, A($x$) if and only if B($x$)" has a beautifully simple meaning. Write $S_A$ for the set of values making A true and $S_B$ for the set making B true. The half $A \Rightarrow B$ says $S_A \subseteq S_B$; the half $B \Rightarrow A$ says $S_B \subseteq S_A$. Both together say

$$S_A = S_B.$$

**An iff statement with a variable says that two conditions have exactly the same solution set.** This is the most practical way to decide whether one is true: solve both conditions, and compare.

- "$x^2 < x$ iff $0 < x < 1$": $x^2 < x \iff x(x - 1) < 0 \iff 0 < x < 1$. The sets are equal, so the statement is **true**.
- "$x^2 > 1$ iff $x > 1$": the sets are $(-\infty, -1) \cup (1, \infty)$ and $(1, \infty)$. Not equal, so **false**; any $x < -1$, such as $x = -2$, is a counterexample.
- "$x^3 > 8$ iff $x > 2$": since cubing is strictly increasing on the reals, the sets are both $(2, \infty)$. **True.**
- "$|x - 1| < 2$ iff $-1 < x < 3$": $|x - 1| < 2 \iff -2 < x - 1 < 2 \iff -1 < x < 3$. **True.**

The TMUA Notes' example about floor and ceiling is a good one to see graphically. The floor $\lfloor x \rfloor$ is the greatest integer at most $x$; the ceiling $\lceil x \rceil$ is the least integer at least $x$. For an integer $x$, both are $x$ itself. For a non-integer, the floor is the integer just below and the ceiling the integer just above, so they differ by exactly 1. Hence $\lfloor x \rfloor = \lceil x \rceil$ exactly when $x$ is an integer: the solution set of the equation is precisely $\mathbb{Z}$.

::: viz plot x=-3:3 y=-3:3 | The step graphs of $\lfloor x \rfloor$ (y) and $\lceil x \rceil = -\lfloor -x \rfloor$ (c), with their difference d. Trace along d: it equals 1 everywhere except at the whole numbers, where it drops to 0. The set where floor equals ceiling is exactly the integers.
y = floor(x)
c = -floor(-x)
d = -floor(-x) - floor(x)
:::

When the sets are not equal, the picture also tells you which half fails. If $S_A$ sticks out of $S_B$, the half $A \Rightarrow B$ fails; if $S_B$ sticks out of $S_A$, the half $B \Rightarrow A$ fails. Both can fail at once.

::: viz numberline from=-4 to=4 int=no x=1.5 | One half of "$x^2 > 1$ iff $x > 1$": the check here is "if $x^2 > 1$ then $x > 1$". Drag x into the negative numbers until the check fails (try $x = -2$). The other half, if $x > 1$ then $x^2 > 1$, never fails, but one failing half is enough to make the iff false.
A: x^2 > 1
B: x > 1
:::

# Proving an iff: two directions, clearly labelled
This is the hardest and most important idea in the lesson. **To prove "A if and only if B", you must prove two separate implications**: $A \Rightarrow B$ and $B \Rightarrow A$. Each needs its own argument. Very often the two directions need quite different ideas, and one is much harder than the other.

The two directions have standard names, and it is easy to mix them up, so look carefully:

- The **"only if"** direction is "A only if B", which is $A \Rightarrow B$. In proofs it is often labelled ($\Rightarrow$).
- The **"if"** direction is "A if B", which is $B \Rightarrow A$. It is often labelled ($\Leftarrow$).

A way to remember: with the statement written as "A iff B", the arrow labels read in sentence order. ($\Rightarrow$) goes from the left clause to the right clause; ($\Leftarrow$) goes from right to left.

Let us see the method three different ways.

**Way 1: two independent direct proofs.** Claim: for real $x$ and $y$, $x^2 + y^2 = 0$ if and only if $x = y = 0$.

($\Leftarrow$, the "if" direction.) If $x = y = 0$ then $x^2 + y^2 = 0 + 0 = 0$. Done.

($\Rightarrow$, the "only if" direction.) Suppose $x^2 + y^2 = 0$. Both $x^2 \ge 0$ and $y^2 \ge 0$, so $x^2 = -y^2 \le 0$, forcing $x^2 = 0$ and so $x = 0$; then $y^2 = 0$ and $y = 0$. Done.

The "if" direction was trivial; the "only if" direction needed an idea (squares are non-negative). That imbalance is typical.

**Way 2: one direction by contrapositive.** Claim: for an integer $n$, $n$ is even if and only if $n^2$ is even.

::: viz steps | A two-direction proof of "$n$ is even if and only if $n^2$ is even". Step through it and notice that the second direction is proved by contrapositive, because "$n^2$ is even" gives you nothing to work with directly.
**The structure.** We must prove two implications: ($\Rightarrow$) if $n$ is even then $n^2$ is even, and ($\Leftarrow$) if $n^2$ is even then $n$ is even.
--- step
**($\Rightarrow$) Direct.** Suppose $n$ is even, so $n = 2k$ for some integer $k$. Then $n^2 = 4k^2 = 2(2k^2)$, which is even.
--- step
**($\Leftarrow$) The obstacle.** Suppose $n^2$ is even, say $n^2 = 2m$. To get to $n$ we would need a square root, and $\sqrt{2m}$ tells us nothing about parity. A direct proof is awkward.
--- step
**($\Leftarrow$) Contrapositive.** Instead prove: if $n$ is odd then $n^2$ is odd. Write $n = 2k + 1$. Then $n^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1$, which is odd. The contrapositive is proved, so the implication is proved.
--- step
**Conclusion.** Both directions hold, so $n$ is even if and only if $n^2$ is even. A proof that stopped after the first step would have proved only the easy half.
:::

**Way 3: a chain of equivalences.** Sometimes every step of an argument is reversible, and then you can prove both directions at once by writing a chain of $\Leftrightarrow$ steps. Claim: for real $x$, $x^2 - 6x + 8 < 0$ if and only if $|x - 3| < 1$.

$$x^2 - 6x + 8 < 0 \iff (x - 3)^2 - 1 < 0 \iff (x - 3)^2 < 1 \iff |x - 3| < 1.$$

Each step is reversible: the first is an algebraic identity ($x^2 - 6x + 8 = (x-3)^2 - 1$), the second adds 1 to both sides, and the third uses the fact that for real $t$, $t^2 < 1 \iff |t| < 1$. Because every link is a genuine $\Leftrightarrow$, the chain proves both directions together. This is efficient, but it is only valid if you have checked **every** link in both directions. That is the subject of the next section.

Which way should you choose? If you can see a chain of obviously reversible steps, use Way 3. Otherwise, split into two directions and attack each separately, using the contrapositive or contradiction for whichever one resists a direct proof. In the TMUA you will not write the proofs out, but you will be asked to judge them, and the first question to ask of any claimed iff proof is: **where is the proof of each direction?**

Pause and predict: a student proves "if a triangle has sides $a$, $b$, $c$ with $a^2 + b^2 = c^2$ then it is right-angled", and writes "this proves Pythagoras' theorem". What is wrong? (Answer: that is the converse of Pythagoras' theorem. Pythagoras' theorem is "if right-angled then $a^2 + b^2 = c^2$". Together they make the iff: a triangle is right-angled, with $c$ the longest side, if and only if $a^2 + b^2 = c^2$. Proving one direction proves neither the other direction nor the iff.)

# Chains of equivalences: which steps reverse?
When you write $\Leftrightarrow$ between two lines of working, you claim that each line implies the other. A step that only works forwards must be written $\Rightarrow$. The A-level mark schemes penalise $\Leftrightarrow$ written where only $\Rightarrow$ holds, and many TMUA "find the error" questions are built on exactly this mistake.

Here is a reference list.

**Reversible steps** (genuine $\Leftrightarrow$):

- adding or subtracting the same quantity on both sides;
- multiplying or dividing both sides of an equation by a **non-zero constant**;
- multiplying or dividing both sides of an inequality by a **positive** quantity (or by a negative one while reversing the inequality);
- applying a **strictly increasing** function to both sides, such as cubing, taking cube roots, or $e^x$; or a strictly decreasing one while reversing an inequality;
- replacing an expression by an identical one (expanding, factorising, completing the square).

**One-way steps** (only $\Rightarrow$):

- **Squaring both sides.** $a = b \Rightarrow a^2 = b^2$, but $a^2 = b^2$ only gives $a = \pm b$. This is why square-root equations produce false solutions.
- **Multiplying both sides by an expression that could be zero.** $x = 2 \Rightarrow x(x - 1) = 2(x - 1)$, but the second equation also has the solution $x = 1$.
- **Multiplying an inequality by an expression whose sign is unknown.** The direction of the inequality depends on the sign, so you cannot write one answer for both cases.
- **Applying a function that is not one-to-one**, such as $\sin$ or $|\,\cdot\,|$.

The reverse error, which loses solutions instead of gaining them, is **dividing by an expression that could be zero**. From $x^2 = 4x$, dividing by $x$ gives $x = 4$ and loses the solution $x = 0$. Here the step $x^2 = 4x \Rightarrow x = 4$ is not even valid in the forward direction: $x = 0$ satisfies the first and not the second. The correct method keeps everything reversible:

$$x^2 = 4x \iff x^2 - 4x = 0 \iff x(x - 4) = 0 \iff x = 0 \text{ or } x = 4.$$

The last step uses the fact that a product of real numbers is zero iff at least one factor is zero, which is itself an iff statement.

A good habit: when solving, either keep every step reversible (and then the final answer is exactly the solution set), or allow one-way steps but then **check every candidate** in the original equation at the end. The first route proves an iff; the second proves only a necessary condition and then tests it.

# How an iff statement fails
An iff statement is a conjunction of two implications, so it is false as soon as **either** half is false. To disprove "for all $x$, A($x$) iff B($x$)", you need a single value at which A and B **have different truth values**. There are two kinds of such value:

- A true and B false: this breaks $A \Rightarrow B$, the "only if" half;
- B true and A false: this breaks $B \Rightarrow A$, the "if" half.

Either kind is a complete counterexample to the iff. You do not need one of each.

A value where A and B are both true, or both false, can never disprove an iff: it is a case where they agree.

For example, take "for integers $n$, $4 \mid n^2$ if and only if $4 \mid n$".

- ($\Leftarrow$) If $4 \mid n$, then $n = 4k$ and $n^2 = 16k^2 = 4(4k^2)$. True.
- ($\Rightarrow$) $n = 2$ has $n^2 = 4$, divisible by 4, but $4 \nmid 2$. False.

So the iff is false, and $n = 2$ is a counterexample. In fact, $4 \mid n^2$ holds iff $n$ is even, so the counterexamples are exactly the numbers of the form $4k + 2$: between 1 and 30 these are $2, 6, 10, 14, 18, 22, 26, 30$, eight of them.

The negation, as we saw from the truth table, is "exactly one of A and B holds". With a variable: "there exists an $x$ for which exactly one of A($x$), B($x$) holds". This is what a TMUA option means when it says "the statement is false because there is a value for which one condition holds and the other does not".

There is a subtle trap here worth naming. Students sometimes think that to disprove an iff they must show that **both** directions fail. No: one failing direction is enough. Equally, students sometimes check one direction, find it true, and declare the iff true. No: both directions must succeed. The asymmetry is the same as for any "and" statement: one false part makes it false, and all parts must be true for it to be true.

# Characterisations and "the following are equivalent"
An iff statement whose purpose is to describe a property in a new way is called a **characterisation**. Characterisations are worth collecting, because each one gives you a new test or a new tool.

- An integer is divisible by 3 iff its digit sum is divisible by 3 (and similarly for 9).
- An integer $n$ is a perfect square iff it has an odd number of positive divisors (proved in the worked examples).
- A quadratic $ax^2 + bx + c$ with $a \ne 0$ has real roots iff $b^2 - 4ac \ge 0$.
- For real $x$ and $y$, $x^2 + y^2 = 2xy$ iff $x = y$ (since the equation says $(x - y)^2 = 0$).
- A triangle with longest side $c$ is right-angled iff $a^2 + b^2 = c^2$ (Pythagoras and its converse).
- $\lfloor x \rfloor = \lceil x \rceil$ iff $x$ is an integer.

Sometimes three or more statements are all equivalent to one another. Textbooks then write "**the following are equivalent**" (TFAE) and list them. To prove that P, Q and R are all equivalent you could prove six implications ($P \Rightarrow Q$, $Q \Rightarrow P$, and so on), but there is a shortcut: **prove a cycle**.

$$P \Rightarrow Q \Rightarrow R \Rightarrow P.$$

Three implications are enough, because from a cycle you can get from any statement to any other by following the arrows round. For example, $Q \Rightarrow P$ follows from $Q \Rightarrow R$ and $R \Rightarrow P$. The cycle can run in any order you like, so a good proof chooses the order in which each step is easiest.

For example, for a real number $x$, these are equivalent:

- P: $x^2 - 4x + 3 < 0$;
- Q: $|x - 2| < 1$;
- R: $1 < x < 3$.

$P \Rightarrow R$: $(x - 1)(x - 3) < 0$ means the factors have opposite signs, and since $x - 1 > x - 3$, that forces $x - 1 > 0 > x - 3$. $R \Rightarrow Q$: subtracting 2 gives $-1 < x - 2 < 1$. $Q \Rightarrow P$: $|x - 2| < 1$ gives $(x - 2)^2 < 1$, and $(x-2)^2 - 1 = x^2 - 4x + 3$. Three arrows, and all six implications follow.

# The language of "if and only if"
Like the other forms, "if and only if" has disguises. All of the following assert both directions:

| Wording | Meaning |
|---|---|
| A if and only if B | $A \Leftrightarrow B$ |
| A iff B | $A \Leftrightarrow B$ |
| A is equivalent to B | $A \Leftrightarrow B$ |
| A is necessary and sufficient for B | $A \Leftrightarrow B$ |
| A precisely when B; A exactly when B | $A \Leftrightarrow B$ |
| A just in case B (in mathematical writing) | $A \Leftrightarrow B$ |
| A if B, and conversely | $A \Leftrightarrow B$ |

And these do **not** assert both directions, however much they sound as if they might:

- "A only if B" (one direction: $A \Rightarrow B$);
- "A if B" in a claim or theorem (one direction: $B \Rightarrow A$);
- "A unless B" (one direction: *if not B then A*, which is "A or B");
- "A whenever B" (one direction: $B \Rightarrow A$).

Everyday English often hears an iff where there is none. "You can have dessert if you finish your vegetables" is usually understood, at the dinner table, to mean also "and not otherwise". Mathematics never adds that meaning. In a TMUA statement, a single "if" gives a single direction.

There is one important convention that goes the other way. **Definitions** are usually written with "if" but mean "if and only if". "An integer $n$ is called *even* if $n = 2k$ for some integer $k$" is a definition, and it is understood to say that the even integers are exactly those of this form. You will recognise definitions by phrases like "is called", "is said to be" or "we define", and by bold or italic type. In claims and theorems, "if" means only "if".

# How TMUA tests this, and a method for each type
**Type 1: is this iff statement true?** Method: solve both conditions to sets (or find simpler equivalent forms), and compare. If the sets are equal, it is true. If not, name a value in one set but not the other, and check it against both conditions.

**Type 2: which statement is equivalent to "A iff B"?** Method: remember the equivalent forms: (if A then B) and (if B then A); not A iff not B; B iff A; (A and B) or (not A and not B). Distractors usually include a single direction ("if A then B"), "A and B", or the negation in disguise ("A iff not B").

**Type 3: what is the negation?** Method: "exactly one of A and B holds", equivalently "A iff not B". With a variable, "there is an $x$ for which exactly one holds".

**Type 4: judge a proof.** An argument claims to prove an iff. Method: find the proof of each direction. Typical faults are a missing direction, the same direction proved twice in different words, or a chain of $\Leftrightarrow$ with a one-way link (squaring, dividing by something that might be zero, multiplying an inequality by an expression of unknown sign).

**Type 5: parameter questions.** "For which values of $k$ is '$x^2 > k$ iff $|x| > 3$' true for all real $x$?" Method: write the condition as equality of solution sets and solve. Expect the answer to be a single value or a small set, because equality of sets is a demanding condition.

The most valuable single habit: whenever you see "if and only if", write $\Leftrightarrow$ and immediately ask "what are the two halves?" Then check them separately.

# Worked examples
::: example d1 | Five iff statements: true or false?
Decide whether each statement is true or false. In (a) to (c), $n$ is an integer; in (d) and (e), $x$ is real. Justify each answer.

(a) $n$ is divisible by 6 if and only if $n$ is divisible by 2 and by 3.
(b) $n^2$ is odd if and only if $n$ is odd.
(c) $n^2$ is divisible by 9 if and only if $n$ is divisible by 9.
(d) $x^2 = x$ if and only if $x = 1$.
(e) $|x| = x$ if and only if $x \ge 0$.
--- solution
(a) **True.** ($\Rightarrow$) $6k = 2(3k) = 3(2k)$. ($\Leftarrow$) If $2 \mid n$, write $n = 2m$; then $3 \mid 2m$, and since 3 is prime and does not divide 2, $3 \mid m$, so $n = 2 \cdot 3j = 6j$.

(b) **True.** ($\Leftarrow$) If $n = 2k + 1$, then $n^2 = 2(2k^2 + 2k) + 1$ is odd. ($\Rightarrow$) Contrapositive: if $n$ is even, $n = 2k$, then $n^2 = 4k^2$ is even.

(c) **False.** ($\Leftarrow$) holds, since $n = 9k$ gives $n^2 = 81k^2$. But ($\Rightarrow$) fails: $n = 3$ has $n^2 = 9$, divisible by 9, while $9 \nmid 3$. One failing direction is enough.

(d) **False.** $x^2 = x \iff x(x - 1) = 0 \iff x = 0$ or $x = 1$. The solution sets $\{0, 1\}$ and $\{1\}$ differ: $x = 0$ satisfies the left but not the right.

(e) **True.** If $x \ge 0$ then $|x| = x$ by definition. If $x < 0$ then $|x| = -x > 0 > x$, so $|x| \ne x$; that is the contrapositive of ($\Rightarrow$).

Mark-scheme point: for every "true" verdict, both directions were addressed; for every "false" verdict, one specific value was checked against both sides.
:::

::: example d2 | A full iff proof about remainders
Prove that, for every integer $n$, $3$ divides $n^2 - 1$ if and only if $3$ does not divide $n$.
--- solution
Every integer has exactly one of the forms $3k$, $3k + 1$, $3k + 2$. Compute $n^2 - 1$ in each case:

- $n = 3k$: $n^2 - 1 = 9k^2 - 1 = 3(3k^2 - 1) + 2$, so it leaves remainder 2 and is **not** divisible by 3.
- $n = 3k + 1$: $n^2 - 1 = 9k^2 + 6k = 3(3k^2 + 2k)$, divisible by 3.
- $n = 3k + 2$: $n^2 - 1 = 9k^2 + 12k + 3 = 3(3k^2 + 4k + 1)$, divisible by 3.

($\Leftarrow$, "if") Suppose $3 \nmid n$. Then $n$ is $3k + 1$ or $3k + 2$, and in both cases $3 \mid n^2 - 1$.

($\Rightarrow$, "only if") We prove the contrapositive: if $3 \mid n$ then $3 \nmid n^2 - 1$. If $3 \mid n$ then $n = 3k$, and the first case shows $n^2 - 1$ leaves remainder 2.

Both directions hold, so the statement is proved.

A tidier way to see the structure: the case analysis shows that "$3 \mid n^2 - 1$" is true in exactly the cases $n = 3k + 1$ and $n = 3k + 2$, which are exactly the cases where "$3 \nmid n$" is true. Equal sets of cases is the iff.
:::

::: example d2 | A chain that breaks
A student solves the inequality $\dfrac{x}{x - 1} > 2$ as follows:
$$\frac{x}{x - 1} > 2 \iff x > 2(x - 1) \iff x > 2x - 2 \iff x < 2.$$
(a) Show that the answer is wrong.
(b) Identify the faulty step.
(c) Solve the inequality correctly, using only reversible steps.
--- solution
(a) $x = 0$ satisfies $x < 2$, but $\frac{0}{-1} = 0$, which is not greater than 2. So "$x < 2$" is not equivalent to the inequality.

(b) The first step multiplies both sides by $x - 1$. That preserves the inequality only when $x - 1 > 0$; when $x - 1 < 0$ it reverses it. Since the sign of $x - 1$ is unknown, the first $\Leftrightarrow$ is false.

(c) Move everything to one side and combine into a single fraction, which keeps every step reversible:
$$\frac{x}{x - 1} > 2 \iff \frac{x}{x - 1} - 2 > 0 \iff \frac{x - 2(x - 1)}{x - 1} > 0 \iff \frac{2 - x}{x - 1} > 0.$$
A fraction is positive iff its numerator and denominator have the same sign. Both positive: $x < 2$ and $x > 1$. Both negative: $x > 2$ and $x < 1$, impossible. So the solution set is $1 < x < 2$.

Check: $x = 1.5$ gives $\frac{1.5}{0.5} = 3 > 2$. Good. $x = 3$ gives $\frac{3}{2} = 1.5$, not greater than 2. Good. $x = 0$ gives 0. Good.
:::

::: example d3 | A characterisation by pairing
Prove that a positive integer $n$ has an odd number of positive divisors if and only if $n$ is a perfect square.
--- solution
**The key idea: pair each divisor with its partner.** If $d$ is a positive divisor of $n$, so is $\frac{n}{d}$. Pair $d$ with $\frac{n}{d}$. Each divisor has exactly one partner, and the partner of the partner is the original divisor, so the divisors split into pairs $\{d, \frac{n}{d}\}$, except that a divisor could be its own partner. That happens when $d = \frac{n}{d}$, that is, $d^2 = n$, so $d = \sqrt n$, and this is possible only if $n$ is a perfect square (and then it happens for exactly one $d$).

($\Leftarrow$, "if") Suppose $n = m^2$. Then the divisors consist of pairs of two distinct divisors, plus the single divisor $m$ that pairs with itself. The count is (an even number) $+ 1$, which is odd.

($\Rightarrow$, "only if") Contrapositive: suppose $n$ is not a perfect square. Then no divisor is its own partner, so the divisors fall into pairs of two distinct numbers, and the count is even.

Check: $36 = 6^2$ has divisors $1, 2, 3, 4, 6, 9, 12, 18, 36$, which is 9 (odd), with 6 unpaired. $12$ has divisors $1, 2, 3, 4, 6, 12$, which is 6 (even), in pairs $\{1, 12\}, \{2, 6\}, \{3, 4\}$.

This is a famous characterisation behind a classic puzzle: in a corridor of 100 lockers, if student $k$ toggles every $k$-th locker for $k = 1, \dots, 100$, locker $n$ ends up open iff it was toggled an odd number of times, iff $n$ has an odd number of divisors, iff $n$ is a perfect square. So exactly the 10 lockers $1, 4, 9, \dots, 100$ stay open.
:::

::: example d3 | A parameter that makes an iff true
For a real constant $k$, consider the statement: "for all real $x$, $x^2 > k$ if and only if $|x| > 3$". Find all values of $k$ for which it is true.
--- solution
We need the solution sets of $x^2 > k$ and $|x| > 3$ to be equal. The second is $(-\infty, -3) \cup (3, \infty)$.

**Case $k < 0$.** Then $x^2 > k$ holds for every $x$, including $x = 0$, where $|x| > 3$ fails. Not equal.

**Case $k = 0$.** Then $x^2 > 0$ holds for every $x \ne 0$, including $x = 1$, where $|x| > 3$ fails. Not equal.

**Case $k > 0$.** Then $x^2 > k \iff |x| > \sqrt k$, with solution set $(-\infty, -\sqrt k) \cup (\sqrt k, \infty)$. This equals the target set iff $\sqrt k = 3$, that is, $k = 9$. (If $\sqrt k < 3$, then $x = 3$ satisfies $x^2 > k$ but not $|x| > 3$; if $\sqrt k > 3$, then $x = \tfrac{3 + \sqrt k}{2}$ satisfies $|x| > 3$ but not $x^2 > k$.)

So the statement is true for **$k = 9$ only**.

Compare with the one-directional versions. "$x^2 > k$ only if $|x| > 3$" (that is, $x^2 > k \Rightarrow |x| > 3$) is true for all $k \ge 9$. "$x^2 > k$ if $|x| > 3$" (that is, $|x| > 3 \Rightarrow x^2 > k$) is true for all $k \le 9$. The iff needs both, which leaves just the single value where the two ranges meet.
:::

::: stretch | Sums of two squares and divisibility
For positive integers $a$ and $b$, and a prime $p$, consider the statement

$$S(p):\quad p \mid a^2 + b^2 \text{ if and only if } p \mid a \text{ and } p \mid b.$$

(a) Explain why the "if" direction of $S(p)$ is true for every prime $p$.
(b) Prove that $S(3)$ is true.
(c) Show that $S(5)$ is false.
(d) Decide, with justification, whether $S(7)$ is true.
--- solution
(a) The "if" direction is: if $p \mid a$ and $p \mid b$ then $p \mid a^2 + b^2$. Writing $a = pr$ and $b = ps$ gives $a^2 + b^2 = p^2(r^2 + s^2)$, divisible by $p$.

(b) We need the "only if" direction: if $3 \mid a^2 + b^2$ then $3 \mid a$ and $3 \mid b$. Squares leave remainder 0 or 1 on division by 3: $(3k)^2 = 3(3k^2)$, $(3k \pm 1)^2 = 3(3k^2 \pm 2k) + 1$. So $a^2 + b^2$ leaves remainder $0 + 0$, $0 + 1$, $1 + 0$ or $1 + 1 = 2$. Only the first is divisible by 3, and it occurs exactly when both squares leave remainder 0, that is, when $3 \mid a$ and $3 \mid b$. So $S(3)$ holds.

(c) Take $a = 1$, $b = 2$: $a^2 + b^2 = 5$ is divisible by 5, but 5 divides neither 1 nor 2. The "only if" direction fails, so $S(5)$ is false.

(d) Squares modulo 7: $0^2, 1^2, \dots, 6^2$ leave remainders $0, 1, 4, 2, 2, 4, 1$, so the possible non-zero remainders are 1, 2 and 4. For $7 \mid a^2 + b^2$ with $7 \nmid a$, we would need two of the remainders $\{1, 2, 4\}$ adding to 7 or 14 (a multiple of 7). The sums available are $1 + 1 = 2$, $1 + 2 = 3$, $1 + 4 = 5$, $2 + 2 = 4$, $2 + 4 = 6$, $4 + 4 = 8$: none is a multiple of 7. And if $7 \mid a$ but $7 \nmid b$, then $a^2 + b^2$ leaves the non-zero remainder of $b^2$. So $7 \mid a^2 + b^2$ forces $7 \mid a$ and $7 \mid b$, and **$S(7)$ is true**.

Going further: $S(p)$ turns out to be true exactly for the primes $p = 3, 7, 11, 19, \dots$ that leave remainder 3 on division by 4, and false for $p = 2$ ($1^2 + 1^2 = 2$) and for primes leaving remainder 1, such as 5 ($1 + 4$) and 13 ($4 + 9$). That is a theorem of Fermat, and it is itself an iff about primes.
:::

# Common mistakes
- Proving one direction and claiming the iff. Both $A \Rightarrow B$ and $B \Rightarrow A$ are needed.
- Proving the same direction twice, once directly and once by a disguised restatement, and believing both directions are done.
- Mixing up the labels: the "only if" part of "A iff B" is $A \Rightarrow B$; the "if" part is $B \Rightarrow A$.
- Thinking that disproving an iff needs both directions to fail. One failing direction is enough.
- Writing $\Leftrightarrow$ after squaring, after multiplying by an expression that could be zero, or after multiplying an inequality by an expression of unknown sign.
- Dividing by an expression that could be zero and losing solutions ($x^2 = 4x$, so $x = 4$).
- Taking the negation of "A iff B" to be "not A iff not B". That is equivalent to the original. The negation is "exactly one of A, B holds".
- Hearing "if" in a claim as "iff", as everyday speech does. Only definitions use "if" to mean "iff".

# Exam technique
- Write $\Leftrightarrow$ beside every iff statement and immediately split it into its two halves. Check each half separately.
- To test an iff with a variable, solve both conditions and compare the solution sets. Equal means true; otherwise a value in exactly one set is a counterexample.
- When judging a claimed iff proof, find the proof of each direction. If you cannot point to both, the proof is incomplete.
- When a chain of $\Leftrightarrow$ is offered, test each link in the backward direction. The faulty link is usually squaring, dividing, or multiplying an inequality.
- Remember the equivalent forms: "B iff A", "not A iff not B" and "(A and B) or (neither)". The negation is "A iff not B".
- For parameter iff questions, expect a single value or a very small set: equality of sets is demanding.
- There is no penalty for wrong answers: eliminate options that state only one direction, then choose.

# Board notes
- TMUA: "A if and only if B" is listed explicitly among the statement forms in the content specification. The Notes on Logic and Proof define it as shorthand for "(A if B) and (A only if B)", with the even/odd, digit-sum and floor/ceiling examples. Paper 2 tests recognition of equivalent forms and the completeness of proofs.
- A-level Mathematics (AQA 7357, Edexcel 9MA0, OCR H240): the notation lists define $\Leftrightarrow$ as "implies and is implied by" and the term "if and only if". Mark schemes in proof questions expect both directions where an iff is asked for, and penalise $\Leftrightarrow$ in working where a step only goes one way.
- STEP and MAT: "show that … if and only if …" is a standard instruction, and the marks are divided between the two directions; a common way to lose half the marks is to omit the easy direction as "obvious".
- Cambridge Part IA: Discrete Mathematics proves iff statements by splitting into ($\Rightarrow$) and ($\Leftarrow$), and uses "TFAE" cycles for characterisations; expect to write both labels explicitly in supervision work.

# Connections
- A if B and A only if B: the two halves of every iff.
- Necessary and sufficient conditions: "A is necessary and sufficient for B" is "A iff B".
- Converse of a statement: an iff is an implication together with its converse.
- Contrapositive of a statement: "A iff B" is equivalent to "not A iff not B", and one direction of an iff proof is often done by contrapositive.
- Negating compound statements: the negation of an iff is "exactly one", the exclusive or.
- Errors in proofs: one-way steps written as $\Leftrightarrow$ are a classic error type.
- Logic gates and Boolean algebra (Computer Science): XNOR is iff and XOR is its negation.

# Summary
- "A if and only if B" means (if A then B) and (if B then A), written $A \Leftrightarrow B$. It is the same as "A is necessary and sufficient for B".
- It is true exactly when A and B have the same truth value.
- Equivalent forms: B iff A; not A iff not B; (A and B) or (not A and not B).
- Negation: exactly one of A and B holds, equivalently A iff not B.
- With a variable, an iff says the two solution sets are equal.
- To prove an iff, prove both directions: "only if" is $A \Rightarrow B$, "if" is $B \Rightarrow A$. A chain of $\Leftrightarrow$ works only if every link reverses.
- To disprove an iff, one value with A and B of different truth values is enough.
- To prove several statements equivalent, prove a cycle of implications.

# Sources
- UAT-UK, *TMUA Content Specification*, logic of arguments: statements of the form "A if and only if B".
- UAT-UK, *Notes on Logic and Proof* (2021 edition, hosted by the STEP Support Programme at maths.org), section "A if and only if B", with the even/odd, digit-sum and floor/ceiling examples and Exercise G on building the iff diagram.
- Richard Hammack, *Book of Proof*, 3rd edition, Chapter 2, Section 2.4 (biconditional statements) and Chapter 7 (proving non-conditional statements, including if-and-only-if proofs).
- AQA 7357 A-level Mathematics specification, OT1 Mathematical argument, language and proof, and the mathematical notation appendix.
- Cambridge Computer Science Part IA Discrete Mathematics course pages.

# Retrieval
Q: What does "A if and only if B" mean in terms of implications?
A: (If A then B) and (if B then A).
Q: When is "A iff B" true?
A: Exactly when A and B have the same truth value.
Q: Which direction is the "only if" part of "A iff B"?
A: A ⇒ B. The "if" part is B ⇒ A.
Q: What is the negation of "A iff B"?
A: Exactly one of A and B holds; equivalently "A iff not B".
Q: Is "not A iff not B" equivalent to "A iff B"?
A: Yes: if A and B always agree, so do their negations.
Q: With a variable, what does an iff statement say about solution sets?
A: That they are equal.
Q: What is enough to disprove an iff statement?
A: One value at which the two sides have different truth values; one failing direction suffices.
Q: Name a step that is not reversible in a chain of working.
A: Squaring both sides (also multiplying by something that could be zero, or multiplying an inequality by an expression of unknown sign).
Q: How do you prove P, Q, R are all equivalent with only three implications?
A: Prove a cycle, such as P ⇒ Q ⇒ R ⇒ P.
Q: Which positive integers have an odd number of divisors?
A: Exactly the perfect squares.

# Questions
::: q mcq d1 id=iff-01 sec=2
Which of the following is logically equivalent to "A if and only if B"?
- [ ] If A then B.
- [ ] If B then A.
- [x] (If A then B) and (if B then A).
- [ ] (If A then B) or (if B then A).
- [ ] A and B.
--- explanation
"If and only if" is "if" and "only if" joined by "and": $A \Leftarrow B$ together with $A \Rightarrow B$. Either implication alone gives only one direction. The "or" version is always true (at least one of the two implications holds in every row). "A and B" claims both are true, but an iff is also true when both are false.
:::

::: q mcq d1 id=iff-02 sec=3
"A if and only if B" is true exactly when:
- [ ] A is true.
- [ ] A and B are both true.
- [x] A and B have the same truth value.
- [ ] A and B have different truth values.
- [ ] at least one of A and B is true.
--- explanation
From the truth table, $A \Leftrightarrow B$ is true in the rows T,T and F,F and false in the two mixed rows. "Both true" misses the F,F row; "different truth values" is the negation.
:::

::: q mcq d2 id=iff-03 sec=3
Which of the following is logically equivalent to "A if and only if B"?
- [ ] A if and only if not B.
- [x] Not A if and only if not B.
- [ ] If A then B.
- [ ] A or B.
- [ ] Exactly one of A and B is true.
--- explanation
If A and B always agree, so do not A and not B, so "not A iff not B" is equivalent. "A iff not B" and "exactly one of A and B" are both the negation. "If A then B" is only half. "A or B" is false when both are false, a row in which the iff is true.
:::

::: q mcq d2 id=iff-04 sec=4
For real $x$, which of the following statements is **true**?
- [ ] $x^2 > 9$ if and only if $x > 3$.
- [ ] $x^2 = 9$ if and only if $x = 3$.
- [x] $x^3 > 27$ if and only if $x > 3$.
- [ ] $|x| < 2$ if and only if $x < 2$.
- [ ] $x^4 = 16$ if and only if $x = 2$.
--- explanation
Cubing is strictly increasing on the reals, so $x^3 > 27 = 3^3 \iff x > 3$. The others fail in one direction: $x = -4$ (has $x^2 > 9$, not $x > 3$); $x = -3$; $x = -5$ (has $x < 2$, not $|x| < 2$); $x = -2$ (has $x^4 = 16$, not $x = 2$).
:::

::: q mcq d1 id=iff-05 sec=4 kind=detail
The TMUA Notes give "$\lfloor x \rfloor = \lceil x \rceil$ if and only if (something)" as an example. What is the condition?
- [ ] $x = 0$
- [ ] $x \ge 0$
- [x] $x$ is an integer
- [ ] $x$ is rational
- [ ] $x$ is not an integer
--- explanation
For an integer, floor and ceiling both equal $x$. For a non-integer, the ceiling is exactly 1 more than the floor. So they are equal precisely on the integers.
:::

::: q mcq d2 id=iff-06 sec=5
In a proof of "A if and only if B", what does the "only if" part prove?
- [x] If A then B.
- [ ] If B then A.
- [ ] If not A then B.
- [ ] A and B.
- [ ] That A is false whenever B is false, and nothing else is needed.
--- explanation
"A only if B" is $A \Rightarrow B$, so the "only if" part proves *if A then B*, often labelled ($\Rightarrow$). The last option describes *if not B then not A*, the contrapositive of $A \Rightarrow B$, which proves the "only if" part again, not the whole iff, so "nothing else is needed" is wrong.
:::

::: q mcq d1 id=iff-07 sec=5 kind=detail
In the lesson's convention, which label is used for the "if" direction of "A if and only if B"?
- [ ] ($\Rightarrow$), meaning A implies B
- [x] ($\Leftarrow$), meaning B implies A
- [ ] ($\Leftrightarrow$)
- [ ] (contrapositive)
- [ ] There is no standard label.
--- explanation
"A if B" is *if B then A*, so the "if" direction runs from right to left in sentence order: ($\Leftarrow$). The "only if" direction is ($\Rightarrow$).
:::

::: q mcq d2 id=iff-08 sec=6
Which of the following steps is **not** reversible, so cannot be written with $\Leftrightarrow$ in general?
- [ ] Adding 5 to both sides of an equation.
- [ ] Multiplying both sides of an equation by 3.
- [x] Squaring both sides of an equation.
- [ ] Cubing both sides of an equation.
- [ ] Subtracting $x$ from both sides of an inequality.
--- explanation
$a = b \Rightarrow a^2 = b^2$, but $a^2 = b^2$ only gives $a = \pm b$, so squaring is one-way. Cubing is reversible because $t \mapsto t^3$ is strictly increasing. Adding, subtracting and multiplying by a non-zero constant are all reversible.
:::

::: q mcq d3 id=iff-09 sec=6
What is the complete solution set of $\dfrac{x}{x - 1} > 2$ for real $x$?
- [ ] $x < 2$
- [ ] $x > 2$
- [x] $1 < x < 2$
- [ ] $x < 1$ or $x > 2$
- [ ] $x > 1$
--- explanation
$\frac{x}{x-1} - 2 = \frac{2 - x}{x - 1} > 0$ exactly when numerator and denominator have the same sign, which happens only for $1 < x < 2$. The answer $x < 2$ comes from multiplying by $x - 1$ without considering its sign; $x = 0$ shows it is wrong. $x > 1$ includes $x = 3$, where the fraction is $1.5$.
:::

::: q mcq d2 id=iff-10 sec=7
To show that the statement "for all real $x$, A($x$) if and only if B($x$)" is **false**, it is enough to find:
- [ ] a value of $x$ for which A and B are both false.
- [ ] a value of $x$ for which A and B are both true.
- [x] a value of $x$ for which exactly one of A($x$), B($x$) is true.
- [ ] one value breaking $A \Rightarrow B$ and another breaking $B \Rightarrow A$.
- [ ] a proof that A and B are both sometimes false.
--- explanation
The iff fails as soon as either half fails, and each half fails at a value where the two sides differ. So one value with exactly one side true is a complete counterexample. Values where the two sides agree never disprove an iff, and you do not need one counterexample of each kind.
:::

::: q numeric d2 id=iff-11 sec=7 answer=8 tol=0
Consider the statement: "for every integer $n$ with $1 \le n \le 30$, $n^2$ is divisible by 4 if and only if $n$ is divisible by 4". How many integers $n$ in this range are counterexamples?
--- explanation
($\Leftarrow$) always holds: $n = 4k$ gives $n^2 = 16k^2$. ($\Rightarrow$) fails whenever $n$ is even but not a multiple of 4, since then $n = 4k + 2$ and $n^2 = 16k^2 + 16k + 4$ is divisible by 4. These are $2, 6, 10, 14, 18, 22, 26, 30$: **8** counterexamples. Odd $n$ have both sides false, so they agree and are not counterexamples.
:::

::: q mcq d2 id=iff-12 sec=7 kind=detail
Which of the following is the negation of "the alarm sounds if and only if the door is open"?
- [ ] The alarm does not sound if and only if the door is not open.
- [ ] The alarm does not sound and the door is not open.
- [x] The alarm sounds if and only if the door is not open.
- [ ] If the alarm sounds, the door is not open.
- [ ] The alarm sounds and the door is open.
--- explanation
The negation of "A iff B" is "exactly one of A, B", which is equivalent to "A iff not B". The first option is "not A iff not B", equivalent to the original, not its negation. The others describe single rows or single implications.
:::

::: q mcq d2 id=iff-13 sec=8
To prove that three statements P, Q and R are all equivalent, which of the following sets of proofs is enough?
- [ ] $P \Rightarrow Q$ and $P \Rightarrow R$
- [ ] $P \Rightarrow Q$, $Q \Rightarrow R$ and $P \Rightarrow R$
- [x] $P \Rightarrow Q$, $Q \Rightarrow R$ and $R \Rightarrow P$
- [ ] $Q \Rightarrow P$ and $R \Rightarrow P$
- [ ] $P \Rightarrow Q$ and $R \Rightarrow Q$
--- explanation
A cycle lets you travel from any statement to any other by following arrows. The second option is not a cycle: nothing leads back to P, so for example $R \Rightarrow P$ is unproved. The others leave several implications unproved.
:::

::: q mcq d2 id=iff-14 sec=8 kind=detail
Using the characterisation proved in the lesson, which of these numbers has an **odd** number of positive divisors?
- [ ] 12
- [ ] 18
- [ ] 24
- [x] 36
- [ ] 48
--- explanation
A positive integer has an odd number of divisors iff it is a perfect square. Of these, only $36 = 6^2$ is a square; it has 9 divisors. 12, 18, 24 and 48 have 6, 6, 8 and 10 divisors respectively.
:::

::: q mcq d1 id=iff-15 sec=9
Which phrase does **not** assert both directions of an equivalence?
- [ ] A precisely when B
- [ ] A is necessary and sufficient for B
- [ ] A exactly when B
- [x] A only if B
- [ ] A is equivalent to B
--- explanation
"A only if B" is the single implication $A \Rightarrow B$. All the others mean $A \Leftrightarrow B$.
:::

::: q mcq d1 id=iff-16 sec=9 kind=detail
"An integer is called **square-free** if no square of a prime divides it." How should the word "if" be read here?
- [ ] As "only if".
- [x] As "if and only if", because this is a definition.
- [ ] As "if", giving one direction only.
- [ ] As "unless".
- [ ] As "or".
--- explanation
Definitions are conventionally written with "if" but mean "iff": the word applies exactly to the integers described. In claims and theorems, "if" means only "if".
:::

::: q numeric d3 id=iff-17 sec=10 answer=9 tol=0
For a real constant $k$, the statement "for all real $x$, $x^2 > k$ if and only if $|x| > 3$" is true for exactly one value of $k$. Find it.
--- explanation
For $k > 0$, $x^2 > k \iff |x| > \sqrt k$, and the solution sets match iff $\sqrt k = 3$, so $k = 9$. For $k \le 0$, values such as $x = 1$ satisfy $x^2 > k$ but not $|x| > 3$.
:::

::: q mcq d3 id=iff-18 sec=10
For real constants $a$ and $b$, let $f(x) = x^2 + ax + b$. Which of the following is equivalent to "$f(x) > 0$ for every real $x$"?
- [x] $a^2 < 4b$
- [ ] $a^2 \le 4b$
- [ ] $b > 0$
- [ ] $a^2 < 4b$ and $a < 0$
- [ ] $b > a$
--- explanation
$f(x) = (x + \tfrac a2)^2 + b - \tfrac{a^2}{4}$, whose minimum value is $b - \tfrac{a^2}{4}$, attained at $x = -\tfrac a2$. So $f > 0$ everywhere iff $b - \tfrac{a^2}{4} > 0$, that is, $a^2 < 4b$. With $a^2 = 4b$ the minimum is 0, so $\le$ is wrong. $b > 0$ is only necessary ($x^2 + 3x + 1$ fails at $x = -1$). The extra "$a < 0$" excludes valid cases such as $x^2 + x + 1$. $b > a$ is neither: $a = -5$, $b = 0$ satisfies $b > a$ but $f(x) = x^2 - 5x$ is negative at $x = 1$; and $a = 3$, $b = 2.5$ has $a^2 < 4b$ (so $f > 0$ everywhere) but $b < a$.
:::

::: q mcq d2 id=iff-19 sec=1
A student proves that "if a triangle with sides $a \le b \le c$ satisfies $a^2 + b^2 = c^2$, then it is right-angled", and writes: "Hence a triangle is right-angled if and only if $a^2 + b^2 = c^2$." What is wrong?
- [ ] Nothing: the proof is complete.
- [x] Only one direction has been proved; the statement "if right-angled then $a^2 + b^2 = c^2$" also needs a proof.
- [ ] The student has proved the contrapositive, which is not equivalent.
- [ ] An iff statement cannot be proved about triangles.
- [ ] The student should have proved that both directions are false.
--- explanation
An iff needs both directions. The student proved the converse of Pythagoras' theorem ($\Leftarrow$) but not Pythagoras' theorem itself ($\Rightarrow$). Both are true, but the argument as written establishes only one.
:::

::: q numeric d1 id=iff-20 sec=3 kind=detail answer=2 tol=0
In the four-row truth table for "A if and only if B", in how many rows is the statement true?
--- explanation
It is true in the rows where A and B agree: both true and both false. That is **2** rows.
:::

::: q written d2 id=iff-21 sec=5 marks=4
Prove that, for every integer $n$, $n^2 + 2n$ is divisible by 4 if and only if $n$ is even.
--- markscheme
- B1 States or clearly uses that two directions are needed.
- M1 ($\Leftarrow$) Substitutes $n = 2k$ to get $n^2 + 2n = 4k^2 + 4k$.
- A1 Concludes $4(k^2 + k)$ is divisible by 4.
- A1 ($\Rightarrow$) by contrapositive: if $n$ is odd then $n^2 + 2n = n(n + 2)$ is a product of two odd numbers, so odd, so not divisible by 4.
--- model
($\Leftarrow$) If $n$ is even, $n = 2k$, and $n^2 + 2n = 4k^2 + 4k = 4(k^2 + k)$, which is divisible by 4.
($\Rightarrow$) We prove the contrapositive: if $n$ is odd, then $4 \nmid n^2 + 2n$. If $n$ is odd, then $n + 2$ is odd too, and $n^2 + 2n = n(n + 2)$ is a product of odd numbers, hence odd, hence not divisible by 4 (indeed not even divisible by 2).
Both directions hold, so $4 \mid n^2 + 2n$ if and only if $n$ is even.
--- explanation
The "if" direction is direct substitution; the "only if" direction is easiest by contrapositive, because "$n$ odd" gives a concrete form.
:::

::: q written d2 id=iff-22 sec=6 marks=3
A student writes:
$$x^2 = 5x \iff x = 5.$$
(a) Explain the error, naming the step the student has taken.
(b) Write a correct chain of equivalences giving all real solutions.
--- markscheme
- B1 Identifies division by $x$, which is invalid when $x = 0$.
- B1 Notes that the solution $x = 0$ is lost (it satisfies $x^2 = 5x$ but not $x = 5$), so the $\Leftrightarrow$ is false.
- B1 Correct chain: $x^2 = 5x \iff x^2 - 5x = 0 \iff x(x - 5) = 0 \iff x = 0 \text{ or } x = 5$.
--- model
(a) The student divided both sides by $x$. That is only allowed when $x \ne 0$, and here $x = 0$ is a solution of $x^2 = 5x$ ($0 = 0$) but not of $x = 5$. So the two sides are not equivalent.
(b) $x^2 = 5x \iff x^2 - 5x = 0 \iff x(x - 5) = 0 \iff x = 0$ or $x = 5$. Each step is reversible: subtracting $5x$, factorising, and using the fact that a product of reals is zero iff a factor is zero.
--- explanation
Dividing by an expression that could be zero loses solutions; squaring gains them. Both break a chain of $\Leftrightarrow$.
:::

::: q written d3 id=iff-23 sec=8 marks=4
Prove that, for real numbers $x$ and $y$, $x^2 + y^2 = 2xy$ if and only if $x = y$.
--- markscheme
- M1 Rearranges to $x^2 - 2xy + y^2 = 0$, that is, $(x - y)^2 = 0$, with each step reversible.
- A1 ($\Rightarrow$) Uses that a real square is zero only if the number is zero, giving $x - y = 0$.
- A1 ($\Leftarrow$) Shows that $x = y$ gives $x^2 + x^2 = 2x \cdot x$.
- B1 Concludes that both directions are established (or that every step of the chain is a genuine equivalence).
--- model
$x^2 + y^2 = 2xy \iff x^2 - 2xy + y^2 = 0 \iff (x - y)^2 = 0 \iff x - y = 0 \iff x = y$.
The first step subtracts $2xy$ from both sides; the second is an identity; the third holds because, for real $t$, $t^2 = 0$ exactly when $t = 0$ (if $t \ne 0$ then $t^2 > 0$); the last adds $y$. Every step is reversible, so the chain proves both directions. (Directly: if $x = y$ then both sides equal $2x^2$.)
--- explanation
A chain of $\Leftrightarrow$ proves an iff in one go, but only because every link was checked in both directions. Over the complex numbers the third step would fail.
:::

::: q mcq d2 id=iff-24 sec=8 kind=detail
In the stretch problem, the statement "$p \mid a^2 + b^2$ if and only if $p \mid a$ and $p \mid b$" was shown to be **false** for one of the primes below. Which one, and with which counterexample?
- [ ] $p = 3$, with $a = 1$, $b = 1$
- [x] $p = 5$, with $a = 1$, $b = 2$
- [ ] $p = 7$, with $a = 1$, $b = 3$
- [ ] $p = 7$, with $a = 2$, $b = 3$
- [ ] $p = 3$, with $a = 3$, $b = 6$
--- explanation
$1^2 + 2^2 = 5$ is divisible by 5 although 5 divides neither 1 nor 2. For $p = 3$ and $p = 7$ the statement is true: $1 + 1 = 2$, $1 + 9 = 10$ and $4 + 9 = 13$ are not multiples of the relevant primes, and $a = 3$, $b = 6$ satisfies both sides for $p = 3$.
:::
