---
id: tmua.paper-2-the-logic-of-arguments.if-a-then-b
title: If A then B
version: 3
updated: 2026-12-27
minutes: 100
---
# Objectives
- State precisely when a statement of the form "if A then B" is true and when it is false, and justify the two "vacuous" cases rather than just memorising them.
- Use a true implication correctly in both valid directions (knowing A gives B; knowing not B gives not A) and recognise the two classic invalid deductions.
- Picture an implication as one set sitting inside another, and use that picture to answer questions quickly.
- Handle implications that contain a variable: spot the hidden "for all", find counterexamples, and decide truth for a whole set of values.
- Negate an implication correctly, with and without quantifiers.
- Recognise the main TMUA Paper 2 question types built on implication and have a reliable method for each.

# Prerequisites
- What a statement is: a sentence that is definitely true or definitely false.
- The meanings of **not**, **and** and inclusive **or**, and the rule that not (A and B) is the same as (not A) or (not B).
- Comfort with basic number facts (odd, even, prime, divisibility) and with solving quadratic inequalities, which TMUA uses as raw material for logic questions.

# Why implication is the centre of Paper 2
Almost every question on TMUA Paper 2 is, underneath, a question about implication. "Which of the following must be true?", "Which of these is a counterexample?", "Which condition is sufficient?", "Where is the error in this proof?" All of them ask you to reason about statements of the form *if A then B*. The official *Notes on Logic and Proof* spend more pages on "if" than on any other idea, and the Cambridge Part IA Discrete Mathematics course opens with the same material, because every proof you will ever write is a chain of implications.

There is a second reason to master it now. Everyday English uses "if" loosely. When a parent says "if you finish your homework, you can go out", the child hears "and if you don't, you can't", even though the parent never said that. Mathematics cannot tolerate that kind of slippage, so it fixes one precise meaning and sticks to it. Most marks lost on Paper 2 come from students quietly reading the everyday meaning into a mathematical statement. This lesson is about replacing instinct with the precise meaning until the precise meaning becomes your instinct.

Pause and predict: before reading on, decide whether you think the statement *"if 0 = 1, then 2 + 2 = 5"* is true or false. Write your answer down. We will come back to it.

# Statements, open sentences and the hidden "for all"
A **statement** is a sentence that is definitely true or definitely false, never both. "29 is prime" is a statement (true). "29 is even" is a statement (false). "Go home!" is not a statement, because it makes no sense to call it true or false.

Many sentences in mathematics contain a variable: "$x$ is divisible by 2". On its own, this is not yet a statement: its truth depends on what $x$ is. It becomes a statement in one of two ways:

1. We **substitute** a value: "6 is divisible by 2" (true).
2. We **quantify** it: "for every integer $x$, $x$ is divisible by 2" (false) or "there exists an integer $x$ that is divisible by 2" (true).

This matters enormously for implication, because mathematicians constantly write things like

$$\text{if } x > 3 \text{ then } x^2 > 9$$

without saying what $x$ is. The convention, used throughout the TMUA, is that such a sentence carries a hidden **"for all"** in front of it: *for all real numbers $x$, if $x > 3$ then $x^2 > 9$.* The statement claims the implication holds for every allowed value. That single convention explains several things that otherwise look strange, as you will see.

When a TMUA question says "for all positive integers $n$" or "where $x$ is a real number", it is telling you the set of values the hidden "for all" ranges over. Always identify that set before doing anything else. A statement can be true for integers and false for real numbers (for example, *if $x^2 = 4$ then $x$ is even* is true for integers but makes no sense or fails for other sets), so the set is part of the statement.

# The promise model: when is "if A then B" false?
In *if A then B*, the statement A is called the **hypothesis** (or antecedent) and B the **conclusion** (or consequent). Think of the whole statement as a **promise**:

> "I promise that whenever A happens, B will happen too."

Now ask the only sensible question about a promise: in which situations has it been **broken**? There are four possible situations, because A and B are each either true or false.

| A | B | Has the promise been broken? | if A then B |
|---|---|---|---|
| true | true | No: A happened and B happened, as promised. | true |
| true | false | **Yes**: A happened but B did not. | **false** |
| false | true | No: the promise said nothing about what happens when A does not happen. | true |
| false | false | No: again, A did not happen, so the promise was never tested. | true |

So there is exactly **one** way for *if A then B* to be false: **A true and B false.** In every other situation the statement is true. Learn this as a single sentence:

> *If A then B* is false precisely when A is true and B is false.

Everything else in this lesson follows from that sentence.

::: viz truthtable vars=A,B quiz=yes | Fill in the last column from the promise model, then check. Only one row should come out F.
A -> B
:::

Now return to your prediction. In *"if 0 = 1, then 2 + 2 = 5"*, the hypothesis $0 = 1$ is false. A false hypothesis can never produce the one bad situation (A true, B false), so the statement is **true**. It is true even though its conclusion is false. Many people find this uncomfortable at first. The next section explains why mathematicians are right to insist on it.

# Why a false hypothesis makes the implication true
The last two rows of the table are called the **vacuous** cases: the implication is true "in a vacuum", because its hypothesis never holds. Here are three separate reasons why this is the only sensible choice. If one does not convince you, another will.

**Reason 1: the promise was never broken.** If I promise "if it rains tomorrow, I will lend you my umbrella", and tomorrow is sunny, you cannot accuse me of breaking my promise, whether or not I lend you the umbrella. A statement that has not been broken should count as true, because a statement must be either true or false and "false" would mean "broken".

**Reason 2: general statements would collapse otherwise.** This is the decisive mathematical reason. Consider

$$\text{for every integer } n,\ \text{if } n \text{ is divisible by } 4 \text{ then } n \text{ is divisible by } 2.$$

Everyone agrees this is true. A "for all" statement is true exactly when it is true for **each** individual value. So it must be true for $n = 3$, where it reads "if 3 is divisible by 4, then 3 is divisible by 2". Here both parts are false. For the general statement to be true, this instance (false hypothesis, false conclusion) **must** count as true. Now take $n = 2$: "if 2 is divisible by 4, then 2 is divisible by 2". The hypothesis is false and the conclusion is true. Again, for the general statement to survive, this instance must count as true. So the two vacuous rows are forced on us by the simple wish that true general statements stay true. If we declared those rows false, almost no useful theorem with an "if" in it would be true.

**Reason 3: it agrees with an equivalent form.** The statement *if A then B* rules out exactly one situation: A true with B false. So it says the same thing as *not (A and not B)*: "it is not the case that A holds while B fails". Using the rule for negating **and**, that is the same as *(not A) or B*: "either A fails, or B holds". Check this against the table: *(not A) or B* is false only when not A is false (so A is true) and B is false. Exactly the same single bad row. So

$$\text{if A then B} \quad\equiv\quad \text{not (A and not B)} \quad\equiv\quad \text{(not A) or B}.$$

Here $\equiv$ means "logically equivalent": true in exactly the same circumstances. The form *(not A) or B* is extremely useful when you need to negate an implication or combine it with other statements, as you will see shortly.

A warning about English. Everyday speech often uses "if" to mean "if and only if" ("if you behave, you get pudding" usually implies "and if not, no pudding"). The mathematical *if A then B* never carries that extra meaning. It says nothing at all about what happens when A is false. If a question intends "if and only if", it will say so explicitly.

# What you can conclude from a true implication
In practice you are usually told that an implication is true and then given one extra fact. What follows? The official notes use church bells, and so will we. Suppose the following statement is **true**:

> *If it is Sunday, then the church bells ring.*

| What you learn | What you can conclude | Why |
|---|---|---|
| It is Sunday. | The bells ring. | A is true, and A true with B false is impossible. |
| It is not Sunday. | **Nothing** about the bells. | The statement makes no promise about other days. |
| The bells ring. | **Nothing** about the day. | The bells might also ring for a wedding on a Saturday. |
| The bells do not ring. | It is not Sunday. | If it were Sunday, the bells would ring. |

Two of these are valid patterns of reasoning, with traditional names:

- **Modus ponens** ("the way that affirms"): from *if A then B* and *A*, conclude *B*.
- **Modus tollens** ("the way that denies"): from *if A then B* and *not B*, conclude *not A*.

The other two are the two most common logical errors in the world, also with names:

- **Affirming the consequent**: from *if A then B* and *B*, wrongly concluding *A*. ("The bells are ringing, so it must be Sunday.")
- **Denying the antecedent**: from *if A then B* and *not A*, wrongly concluding *not B*. ("It isn't Sunday, so the bells won't ring.")

A useful way to remember which is which: from a true implication, information only flows **forwards from A** or **backwards from not B**. Knowing B, or knowing not A, tells you nothing.

Pause and predict: suppose *"if a number is divisible by 6, then it is even"* is true, and you are told a number is even. Can you conclude it is divisible by 6? Decide before reading on. (No: 4 is even but not divisible by 6. This is affirming the consequent.)

Modus tollens deserves special attention because it is the engine of **proof by contrapositive**, a separate topic in this course. The statement *if not B then not A* is called the **contrapositive** of *if A then B*, and the two are logically equivalent. You will meet the contrapositive in detail later; for now, notice that the fourth row of the table above is exactly the contrapositive in action.

# The picture: one set inside another
Implications with a variable have a beautiful geometric meaning. Let $P$ be the set of all values for which A is true, and $Q$ the set of all values for which B is true. Then

$$\text{for all } x,\ \text{if } A(x) \text{ then } B(x) \qquad\text{means exactly}\qquad P \subseteq Q.$$

In words: every value that makes A true also makes B true, so the A-set sits entirely inside the B-set. Draw the A circle inside the B circle. Now read off everything:

- A value inside the A circle is automatically inside the B circle (modus ponens).
- A value outside the B circle is automatically outside the A circle (modus tollens).
- A value inside B but outside A exists in general, so knowing "inside B" tells you nothing about A (affirming the consequent fails).
- A value outside A could be inside or outside B (denying the antecedent fails).

For example, take real $x$ with A: $x > 3$ and B: $x^2 > 9$. The A-set is the interval $(3, \infty)$. The B-set is $(-\infty, -3) \cup (3, \infty)$. The first is contained in the second, so *if $x > 3$ then $x^2 > 9$* is true. The reverse containment fails, because $-4$ is in the B-set but not the A-set, so *if $x^2 > 9$ then $x > 3$* is false, with counterexample $x = -4$.

::: viz venn | A is the set where $x > 3$; B is the set where $x^2 > 9$. Shade the values that are in B but not in A: each one is a counterexample to the converse.
A: values with x > 3 (where the hypothesis holds)
B: values with x² > 9 (where the conclusion holds)
subset: A in B
check: B and not A
:::

::: viz numberline from=-6 to=6 int=no x=4 | Drag x. While A holds, B holds too: you cannot make the verdict turn red.
A: x > 3
B: x^2 > 9
:::

::: viz numberline from=-6 to=6 int=no x=4 | The converse, "if $x^2 > 9$ then $x > 3$". Drag x until you find a counterexample.
A: x^2 > 9
B: x > 3
:::

This "subset" picture is often the fastest way to answer TMUA questions involving inequalities, because you can solve each condition to get an interval and then simply compare intervals. Keep it in your toolkit.

# Counterexamples: how a "for all" implication fails
A general statement *for all x, if A(x) then B(x)* is false as soon as there is **one** value of $x$ that breaks it. Breaking an implication means making A true and B false. So:

> A **counterexample** to *for all x, if A(x) then B(x)* is a single value of $x$ for which A(x) is **true** and B(x) is **false**.

This definition rules out several tempting non-answers:

- A value where A is false is **never** a counterexample, whatever happens to B. (It is a vacuous case, and vacuous cases are true.)
- A value where B is true is **never** a counterexample, whatever happens to A.
- So when hunting for a counterexample, restrict your search to values that satisfy the hypothesis, and among those look for one where the conclusion fails.

::: viz numberline from=-6 to=6 int=no x=3 | "For all real x, if $x^2 > 4$ then $x > 2$." Only values inside the A band can be counterexamples. Find one.
A: x^2 > 4
B: x > 2
:::

Example: *for all integers $n$, if $n$ is prime then $n$ is odd.* Search among primes for one that is not odd: $n = 2$. That single value makes the statement false. Note that $n = 9$ (odd, not prime) is not a counterexample: its hypothesis is false.

A subtle but important point: finding examples where the statement **works** proves nothing. The statement *for all positive integers $n$, $n^2 + n + 41$ is prime* works for $n = 1, 2, \dots, 39$ and fails at $n = 40$, where $40^2 + 40 + 41 = 41^2$. Forty confirmations do not make a proof; one failure makes a disproof. This asymmetry is the heart of Paper 2's "conjecture" questions.

# Negating an implication
What is the opposite of *if A then B*? The instinctive answer, "if A then not B", is **wrong**, and it is wrong in a way that costs marks every year.

Use the equivalent form. *If A then B* $\equiv$ *(not A) or B*. Negating an **or** turns it into an **and** of the negations:

$$\text{not (if A then B)} \;\equiv\; \text{not ((not A) or B)} \;\equiv\; \text{A and (not B)}.$$

That matches the promise model perfectly: the negation of a promise is the claim that it was broken, and it is broken exactly when A happens and B does not. So:

> The negation of *if A then B* is **A and not B**. It is not an "if" statement at all.

::: viz venn | Each region is a situation: A true or false, B true or false. Compare the three statements, and notice the region outside both circles is shaded for "if A then B" and for "if A then not B".
A: A is true
B: B is true
preset: A -> B | If A then B
preset: A and not B | Its negation: A and not B
preset: A -> not B | If A then not B
:::

Why is "if A then not B" wrong? Because both *if A then B* and *if A then not B* can be true at the same time: whenever A is false, both are vacuously true. A statement and its negation can never be true together, so "if A then not B" cannot be the negation.

With a hidden "for all", the negation also flips the quantifier:

$$\text{not}\big(\text{for all } x,\ \text{if } A(x) \text{ then } B(x)\big) \;\equiv\; \text{there exists } x \text{ such that } A(x) \text{ and not } B(x).$$

Read that carefully: the negation of a general implication is precisely the claim that **a counterexample exists**. That is why disproof by counterexample works.

# Many ways to say the same thing
TMUA questions deliberately use different wordings for the same implication. Each of the following says exactly *if A then B*:

- A implies B.
- B if A.
- Whenever A, B.
- A only if B.
- A is a sufficient condition for B.
- B is a necessary condition for A.
- If not B then not A (the contrapositive).
- (not A) or B.

"A only if B" and the language of necessary and sufficient conditions each have their own lesson in this course, because they are where most errors happen. For now, the safest habit is to translate every wording back into the standard form *if … then …* before reasoning.

Equally important are the statements that look similar but are **not** equivalent to *if A then B*:

- **The converse**, *if B then A*. It may be true or false independently of the original. (*If $x > 3$ then $x^2 > 9$* is true; its converse is false.)
- **The inverse**, *if not A then not B*. It is equivalent to the converse, not to the original. (The inverse is not on the TMUA specification, but recognising it protects you from the "denying the antecedent" error.)

# Chains of implications and proof
Implications chain together. If *if A then B* and *if B then C* are both true, then *if A then C* is true: whenever A holds, B holds, and then C holds. In the set picture, $P \subseteq Q$ and $Q \subseteq R$ give $P \subseteq R$. This property is called **transitivity**, and it is exactly how a direct proof works: start from the hypothesis and move through small, individually justified implications until you reach the conclusion.

Chains also run backwards through contrapositives. From *if A then B*, *if B then C* and the fact *not C*, you can conclude *not B* (modus tollens on the second) and then *not A* (modus tollens on the first). TMUA "deduce what must be true from these statements" questions are usually exactly this: write each given statement as an implication, then follow the arrows forwards from what you know is true and backwards from what you know is false.

One caution: a chain is only as strong as its weakest link. If a single step in a chain is an implication that holds in one direction only, and the "proof" uses it in the other direction, the chain is broken. The lesson on errors in proofs looks at this closely; squaring both sides of an equation is the classic example, because *if $a = b$ then $a^2 = b^2$* is true but *if $a^2 = b^2$ then $a = b$* is not.

# Implication is not causation
In everyday speech, "if A then B" usually suggests that A **causes** B, or at least that the two are connected. In logic there is no such requirement. "If 7 is prime, then Paris is in France" is a true implication: hypothesis true, conclusion true, so the one bad row does not occur. The fact that primes have nothing to do with Paris is irrelevant. Logical implication is a statement about **truth values only**.

This matters in two directions. First, do not reject a true implication because it "sounds wrong" or seems unrelated. TMUA setters sometimes use deliberately odd-sounding implications to test whether you are reasoning from the definition or from feel. Second, do not read a cause into a true implication. "If a student scored full marks, then they attempted every question" is true, but attempting every question does not cause full marks, and it certainly does not guarantee them. Confusing "B is needed for A" with "B produces A" is exactly the converse error, dressed up in everyday language.

It also helps to separate logical implication from the `if` of programming. In code, `if (A) { doB(); }` is an instruction about **what to do**: when A is false, nothing happens. Nothing is being claimed true or false. The logical statement *if A then B* is a claim, and when A is false the claim is simply true. When a programmer wants to compute the truth value of an implication, they write the Boolean expression `(not A) or B`, which is exactly our equivalent form.

# Compound implications and truth tables
You will often meet implications whose parts are themselves compound statements, such as *if (A and B) then C* or *if A then (B or C)*. The rule never changes: find the single situation in which the hypothesis is true and the conclusion false.

Take *if (A and B) then C*. It is false only when A and B are both true and C is false: one row out of eight. Compare it with *if A then (if B then C)*. This is false only when A is true and the inner implication is false, which needs B true and C false: the same single row. So the two statements are equivalent. This is why mathematicians happily write "if $x$ is an integer and $x > 2$, then …" and "if $x$ is an integer, then if $x > 2$, …" interchangeably.

Now take *if (A or B) then C*. It is false whenever the hypothesis is true and C is false: that is, when C is false and at least one of A, B is true. Three bad rows. It is equivalent to the pair of statements *if A then C* **and** *if B then C*. This is the logic behind proof by cases: to prove that something follows from "$n$ is even or $n$ is odd", you prove it separately from each.

::: viz truthtable vars=A,B,C | Columns 1 and 2 agree in every row, and so do columns 3 and 4. That is what "equivalent" means.
(A and B) -> C
A -> (B -> C)
(A or B) -> C
(A -> C) and (B -> C)
:::

You will never be asked to complete a formal truth table in the TMUA, but sketching the relevant rows on scrap paper is often the fastest and safest way to check a tricky equivalence under time pressure.

# How TMUA tests this, and a method for each type
**Type 1: decide whether a general statement is true.** Translate to *for all x in S, if A(x) then B(x)*. Ask: can I find $x$ in S with A true and B false? If you can, it is false; if you can show no such $x$ exists (often by solving A and B as sets and comparing), it is true.

**Type 2: identify the counterexample.** Discard every option that makes A false or B true. Of what remains, check the options carefully. "None of the above is a counterexample" is a common correct answer when the statement is actually true.

**Type 3: deduce from given statements.** Rewrite each statement as an implication (or as an **or**). Consider cases on one key statement, follow the implications in each case, and see what is true in **every** case. Only something true in every case "must" be true.

**Type 4: negation.** Use *not (if A then B) = A and not B*, and flip any quantifiers. Expect wrong options that keep the "if".

**Type 5: which condition makes the statement true?** Usually phrased with a parameter: "for which values of $k$ is it true that, for all $x$, if $x > k$ then …". Solve each condition as a set and require the hypothesis set to sit inside the conclusion set.

Across all types, the single most powerful habit is what we might call **hunting for the bad row**: for any implication, deliberately look for the situation A true, B false. Either you find it (and the statement is false) or you show it cannot exist (and the statement is true).

# Worked examples
::: example d1 | Four quick verdicts
Decide whether each statement is true or false, and justify each answer in one sentence.

(a) If $x = 4$, then $x^2 = 8$. (Here $x$ is a real number.)
(b) If $0 = 1$, then $2 + 2 = 5$.
(c) For every integer $n$, if $n$ is odd then $n^2$ is odd.
(d) For every real number $x$, if $x^2 > 4$ then $x > 2$.
--- solution
(a) **False.** Take $x = 4$: the hypothesis is true and $x^2 = 16 \ne 8$, so the conclusion is false. That is the one bad row.

(b) **True.** The hypothesis $0 = 1$ is false, so the bad row (true hypothesis, false conclusion) cannot occur.

(c) **True.** If $n$ is odd, write $n = 2k + 1$ for some integer $k$. Then $n^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1$, which is odd. So whenever the hypothesis holds, the conclusion holds.

(d) **False.** Look for $x$ with $x^2 > 4$ but $x \le 2$: $x = -3$ gives $x^2 = 9 > 4$ while $-3 \le 2$. In set terms, $\{x : x^2 > 4\} = (-\infty, -2) \cup (2, \infty)$, which is not contained in $(2, \infty)$.

The lesson of (d): when a condition involves a square, always check negative values.
:::

::: example d2 | The four-card problem
Four cards each have a letter on one side and a whole number on the other. You can see: **E**, **K**, **4**, **7**. Someone claims: *"If a card has a vowel on one side, then it has an even number on the other side."* Which cards must you turn over to test whether the claim is true, and why? Turn over no more cards than necessary.
--- solution
The claim is broken only by a card with a vowel (A true) and an odd number (B false). So we must check every card that could possibly be such a card.

- **E** is a vowel, so A is true. If its other side were odd, the claim would be broken. **Turn it.**
- **K** is not a vowel, so A is false. Whatever is on the back, this card cannot break the claim. Do not turn it.
- **4** is even, so B is true. Whatever letter is on the back, this card cannot break the claim (a vowel with 4 is fine; a consonant with 4 is a vacuous case). Do not turn it. Turning it would be affirming the consequent.
- **7** is odd, so B is false. If its other side were a vowel, the claim would be broken. **Turn it.**

Answer: **E and 7.** In psychology experiments, most adults choose E and 4. The 4 is irrelevant and the 7 is essential. This is modus tollens in disguise: if the back of the 7 were a vowel, the front would have to be even, and it isn't.
:::

::: example d2 | A famous false conjecture
Consider the statement: *for all positive integers $n$, if $n$ is prime then $2^n - 1$ is prime.*

(a) Check the statement for $n = 2, 3, 5, 7$.
(b) Show the statement is false.
(c) Explain why checking more primes in (a) could never have proved the statement true.
--- solution
(a) $2^2 - 1 = 3$, $2^3 - 1 = 7$, $2^5 - 1 = 31$, $2^7 - 1 = 127$. All four are prime, so the statement holds in each case.

(b) A counterexample must be a prime $n$ (hypothesis true) for which $2^n - 1$ is not prime (conclusion false). Try the next prime, $n = 11$: $2^{11} - 1 = 2047 = 23 \times 89$, which is not prime. So $n = 11$ is a counterexample and the statement is false.

(c) The statement claims something about **every** prime. Any finite number of confirming cases leaves infinitely many primes unchecked, and one of those could fail, exactly as 11 does. Examples can support a conjecture; only a proof can establish a "for all" statement, while a single counterexample refutes it.

(Background: numbers of the form $2^n - 1$ that are prime are called Mersenne primes. The **converse** statement, *if $2^n - 1$ is prime then $n$ is prime*, is in fact true. This is a good illustration that a statement and its converse are independent: here the original is false and the converse is true.)
:::

::: example d3 | Deducing from several statements
Three friends, Ade, Bola and Chidi, are deciding whether to play football. The following are all true:

1. If Ade plays, then Bola plays.
2. If Bola plays, then Chidi does not play.
3. Chidi plays or Ade plays (or both).

Which of the following **must** be true?

I. Ade plays if and only if Bola plays.
II. Exactly one of Bola and Chidi plays.
III. Ade plays.
--- solution
Split into cases on whether Ade plays, because statement 1 starts from Ade.

**Case 1: Ade plays.** By (1), Bola plays. By (2), Chidi does not play. Statement (3) holds because Ade plays. So: Ade yes, Bola yes, Chidi no.

**Case 2: Ade does not play.** By (3), Chidi must play. By the contrapositive of (2), *if Chidi plays then Bola does not play*, so Bola does not play. Statement (1) holds vacuously. So: Ade no, Bola no, Chidi yes.

Both cases are consistent with all three statements, so either could be the true situation. A conclusion "must" be true only if it holds in **both** cases.

- I: in Case 1 both play; in Case 2 neither plays. So Ade and Bola always agree: **I must be true.**
- II: in Case 1, Bola plays and Chidi does not; in Case 2, Chidi plays and Bola does not. **II must be true.**
- III: false in Case 2. **III need not be true.**

Answer: **I and II only.** Method summary: write the facts as implications, split on a key statement, follow the arrows forwards and the contrapositives backwards, and keep only what survives every case.
:::

::: example d3 | Finding the parameter
Find all real numbers $a$ for which the following statement is true:

*for every real number $x$, if $x > a$ then $x^2 > 4$.*
--- solution
In set language, the statement says $(a, \infty) \subseteq \{x : x^2 > 4\} = (-\infty, -2) \cup (2, \infty)$.

**If $a \ge 2$:** any $x > a$ satisfies $x > 2$, so $x^2 > 4$. The statement is true.

**If $a < 2$:** we look for a counterexample, an $x$ with $x > a$ (hypothesis true) but $x^2 \le 4$ (conclusion false), that is, $-2 \le x \le 2$. The interval $(a, 2]$ is non-empty because $a < 2$, and it overlaps $[-2, 2]$ (it contains 2 itself). So, for example, $x = 2$ works when $a < 2$: then $2 > a$ but $2^2 = 4$, which is not greater than 4. The statement is false.

So the statement is true exactly when $a \ge 2$.

Notice the role of the boundary: at $a = 2$, the value $x = 2$ is not allowed (we need $x > 2$), so no counterexample exists. Boundary cases like this are where TMUA options differ, so always test them deliberately.
:::

::: stretch | Repairing a false statement
(a) Show that the statement *for every real $x$, if $x^3 - x > 0$ then $x > 1$* is false.

(b) Find the set of all real $x$ for which $x^3 - x > 0$.

(c) Write down a true statement of the form *for every real $x$, if $x^3 - x > 0$ then C*, where C is a condition that is as strong as possible (so that the statement would become false if C were replaced by anything stronger). Justify your answer.
--- solution
(a) We need $x$ with $x^3 - x > 0$ but $x \le 1$. Try $x = -\tfrac12$: $x^3 - x = -\tfrac18 + \tfrac12 = \tfrac38 > 0$, yet $-\tfrac12 \le 1$. So $x = -\tfrac12$ is a counterexample.

(b) Factorise: $x^3 - x = x(x - 1)(x + 1)$. The roots are $-1, 0, 1$. A sign table (or a sketch of the cubic with positive leading coefficient) shows the product is positive on $(-1, 0)$ and on $(1, \infty)$, and negative on $(-\infty, -1)$ and $(0, 1)$. So $x^3 - x > 0$ exactly when $-1 < x < 0$ or $x > 1$.

(c) Take C: *$-1 < x < 0$ or $x > 1$*. The statement is true by (b): every $x$ with $x^3 - x > 0$ lies in this set. It is the strongest possible C, because the set of values satisfying C is exactly the set satisfying the hypothesis. Any stronger condition would describe a strictly smaller set, which would leave out some $x$ that satisfies the hypothesis, and that $x$ would be a counterexample. In fact, with this C the implication holds in both directions: *$x^3 - x > 0$ if and only if $-1 < x < 0$ or $x > 1$*.
:::

# Common mistakes
- Thinking "if A then B" is false when A is false. It is true whenever A is false; the only false case is A true with B false.
- Affirming the consequent: concluding A because B is true ("the bells are ringing, so it is Sunday").
- Denying the antecedent: concluding not B because A is false ("it isn't Sunday, so the bells won't ring").
- Offering a counterexample that does not satisfy the hypothesis, for example giving $n = 9$ against "if $n$ is prime then $n$ is odd".
- Writing the negation of "if A then B" as "if A then not B". The negation is "A and not B".
- Treating a statement and its converse as interchangeable, often after squaring or applying a non-reversible step.
- Forgetting the hidden "for all" and its domain, then testing values outside the allowed set (for example non-integers in a statement about integers).
- Forgetting to test negative numbers and boundary values in conditions involving squares and inequalities.

# Exam technique
- In TMUA Paper 2, translate every wording ("only if", "sufficient", "necessary", "whenever", "implies") into the standard form *if … then …* before you start reasoning. Write it at the side of the question.
- Always name the set the variable ranges over. Underline phrases like "for all positive integers".
- To show a general implication is false, one carefully checked counterexample is enough. Check that it makes the hypothesis true and the conclusion false, explicitly, before choosing the option.
- To show it is true, show the hypothesis set sits inside the conclusion set, or give a short direct argument. Examples alone never prove a "for all" statement.
- In "must be true" questions, split into cases and keep only conclusions that survive every case. If one case is impossible (contradicts a given statement), discard it.
- There is no penalty for a wrong answer in the TMUA, so never leave a question blank: eliminate options that make the hypothesis false or the conclusion true, then choose among what remains.
- In written proofs (A level, STEP, university), state clearly which direction you are proving. Write "Suppose A. Then … so B" for a direct proof, and never use "$\Leftrightarrow$" unless every step genuinely reverses.

# Board notes
- TMUA: the specification lists "if A then B" under Arg1 and states that candidates will not be asked to use symbolic notation or complete formal truth tables, but truth tables remain the clearest way to learn the ideas.
- A-level Mathematics (AQA, Edexcel, OCR): implication appears under Proof, especially the correct use of $\Rightarrow$, $\Leftarrow$ and $\Leftrightarrow$ and disproof by counterexample. Mark schemes penalise using $\Leftrightarrow$ where only one direction holds.
- OCR Computer Science: the same truth table appears in Boolean logic, where implication is rarely used directly but $\lnot A \lor B$ is common.
- Cambridge Part IA Discrete Mathematics: implication is defined exactly as here and is used from the first lecture in proofs by direct argument, contrapositive and induction.

# Connections
- Contrapositive of a statement: *if not B then not A* is equivalent to *if A then B*, and underpins modus tollens.
- A if B and A only if B: two more ways of writing implications, and the commonest source of TMUA errors.
- Necessary and sufficient conditions: A is sufficient for B, B is necessary for A, both mean *if A then B*.
- Negating quantified statements: the negation of a general implication is the existence of a counterexample.
- Errors in proofs: squaring, dividing and applying functions are one-way implications.
- Programming: an `if` statement in code is about control flow, not truth. The logical implication corresponds to the Boolean expression `(not A) or B`.

# Summary
- *If A then B* is false only when A is true and B is false. In all other cases it is true.
- A false hypothesis makes the implication true ("vacuously"), which is forced by the need for general statements to be true for every value.
- From a true implication: A gives B (modus ponens); not B gives not A (modus tollens). B alone or not A alone give nothing.
- With a variable, *for all x, if A(x) then B(x)* means the A-set is a subset of the B-set.
- A counterexample is one value making A true and B false.
- The negation of *if A then B* is *A and not B*; with a "for all", it becomes "there exists a counterexample".
- *If A then B* is equivalent to *(not A) or B* and to its contrapositive, but not to its converse.

# Sources
- UAT-UK, *Notes on Logic and Proof* (June 2025), sections on statements with "if" and on converses and contrapositives.
- UAT-UK, *TMUA Content Specification*, Section 2, Arg1.
- Richard Hammack, *Book of Proof*, chapter 2 (logic), free online.
- Cambridge Computer Science Part IA Discrete Mathematics course pages.

# Retrieval
Q: In which single situation is "if A then B" false?
A: When A is true and B is false.
Q: Is "if 0 = 1 then 2 + 2 = 5" true or false, and why?
A: True: its hypothesis is false, so the one bad case cannot occur.
Q: What is modus tollens?
A: From "if A then B" and "not B", conclude "not A".
Q: Name the error: "If it is Sunday the bells ring. The bells are ringing, so it is Sunday."
A: Affirming the consequent.
Q: What is a counterexample to "for all x, if A(x) then B(x)"?
A: A single x for which A(x) is true and B(x) is false.
Q: What is the negation of "if A then B"?
A: "A and not B".
Q: Write "if A then B" using only not and or.
A: (not A) or B.
Q: In set terms, what does "for all x, if A(x) then B(x)" say?
A: The set where A is true is a subset of the set where B is true.
Q: Is "if A then B" equivalent to its converse?
A: No. It is equivalent to its contrapositive, "if not B then not A".
Q: Why must the vacuous cases count as true?
A: Otherwise true general statements, such as "for all integers n, if 4 divides n then 2 divides n", would be false at values like n = 3.

# Questions
::: q mcq d1 id=ifab-01 sec=3
In exactly which situation is the statement "if A then B" false?
- [ ] A is true and B is true.
- [x] A is true and B is false.
- [ ] A is false and B is true.
- [ ] A is false and B is false.
- [ ] Whenever A is false.
--- explanation
An implication is a promise that whenever A holds, B holds. The promise is broken only if A holds and B fails. When A is false, the promise is never tested, so the statement is true.
:::

::: q mcq d1 id=ifab-02 sec=4
Consider the statement: "If $2 + 2 = 5$, then the Moon is made of cheese." Which is correct?
- [x] It is true, because its hypothesis is false.
- [ ] It is false, because its conclusion is false.
- [ ] It is false, because the two parts are unrelated.
- [ ] It is not a statement, because it cannot be true or false.
- [ ] It is true only if the Moon is made of cheese.
--- explanation
The hypothesis $2 + 2 = 5$ is false, so the only falsifying situation (true hypothesis, false conclusion) cannot occur. The implication is vacuously true. Mathematical implication does not require any connection of meaning between the two parts.
:::

::: q mcq d2 id=ifab-03 sec=7
Consider: "For every integer $n$, if $n$ is divisible by 6, then $n$ is divisible by 3." Which of the following is a counterexample?
- [ ] $n = 3$
- [ ] $n = 9$
- [ ] $n = 12$
- [ ] $n = 18$
- [x] There is no counterexample.
--- explanation
A counterexample needs $n$ divisible by 6 but not by 3. Any multiple of 6 is $6k = 3(2k)$, a multiple of 3, so no counterexample exists and the statement is true. Note that 3 and 9 do not satisfy the hypothesis, so they cannot be counterexamples, and 12 and 18 satisfy both parts.
:::

::: q mcq d2 id=ifab-04 sec=7
Consider: "For every real number $x$, if $x^2 = 9$ then $x = 3$." Which value of $x$ is a counterexample?
- [ ] $x = 3$
- [x] $x = -3$
- [ ] $x = 9$
- [ ] $x = 0$
- [ ] There is no counterexample.
--- explanation
We need $x^2 = 9$ (hypothesis true) with $x \ne 3$ (conclusion false). $x = -3$ does exactly this. $x = 9$ and $x = 0$ make the hypothesis false, so they cannot be counterexamples.
:::

::: q mcq d2 id=ifab-05 sec=5
It is true that "if it is raining, then the match is cancelled". You learn that the match is **not** cancelled. What can you conclude?
- [ ] It is raining.
- [x] It is not raining.
- [ ] Nothing about whether it is raining.
- [ ] The statement must be false.
- [ ] The match will be played tomorrow.
--- explanation
This is modus tollens. If it were raining, the match would be cancelled. It is not cancelled, so it cannot be raining.
:::

::: q mcq d2 id=ifab-06 sec=5
It is true that "if it is raining, then the match is cancelled". You learn that the match **is** cancelled. What can you conclude?
- [ ] It is raining.
- [ ] It is not raining.
- [x] Nothing about whether it is raining.
- [ ] The statement must be false.
- [ ] It rained yesterday.
--- explanation
Concluding "it is raining" would be affirming the consequent. The match might be cancelled for another reason, such as a frozen pitch. The statement only promises what happens when it rains.
:::

::: q mcq d2 id=ifab-07 sec=8
For a particular integer $n$, which of the following is the negation of "if $n$ is prime, then $n$ is odd"?
- [ ] If $n$ is prime, then $n$ is even.
- [ ] If $n$ is not prime, then $n$ is not odd.
- [x] $n$ is prime and $n$ is not odd.
- [ ] $n$ is not prime or $n$ is odd.
- [ ] $n$ is odd and $n$ is not prime.
--- explanation
"If A then B" is false exactly when A is true and B is false, so its negation is "A and not B": $n$ is prime and not odd. Option 1 is wrong because both it and the original are true when $n$ is not prime. Option 4 is the original statement rewritten, not its negation.
:::

::: q mcq d2 id=ifab-08 sec=9
Which of the following is logically equivalent to "if A then B"?
- [ ] If B then A.
- [ ] If not A then not B.
- [x] (Not A) or B.
- [ ] A and B.
- [ ] (Not A) and B.
--- explanation
"If A then B" fails only when A is true and B is false. "(Not A) or B" also fails only when not A is false (A true) and B is false. The first two options are the converse and the inverse, which are not equivalent to the original.
:::

::: q mcq d3 id=ifab-09 sec=6
Consider the following statements about real numbers $x$.

I. If $x > 1$, then $x^2 > x$.
II. If $x^2 > x$, then $x > 1$.
III. If $x < 0$, then $x^3 < x$.

Which of these statements are true for all real $x$?
- [x] I only
- [ ] II only
- [ ] I and II only
- [ ] I and III only
- [ ] I, II and III
--- explanation
I: if $x > 1$ then $x^2 - x = x(x - 1) > 0$, since both factors are positive. True.
II: $x = -1$ gives $x^2 = 1 > -1 = x$, but $x$ is not greater than 1. False.
III: $x = -\tfrac12$ gives $x^3 = -\tfrac18$, which is greater than $-\tfrac12$. False. (III is true for $x < -1$ but not for $-1 < x < 0$.)
:::

::: q numeric d2 id=ifab-10 sec=7 answer=3 tol=0
Consider the statement: "For every integer $n$ with $1 \le n \le 19$, if $n$ is odd then $n^2 + 4$ is prime." How many values of $n$ in this range are counterexamples? Give a whole number.
--- explanation
Check each odd $n$: $n^2 + 4$ gives 5, 13, 29, 53, 85, 125, 173, 229, 293, 365 for $n = 1, 3, \dots, 19$. The composite values are $85 = 5 \times 17$ ($n = 9$), $125 = 5^3$ ($n = 11$) and $365 = 5 \times 73$ ($n = 19$). So there are **3** counterexamples. Each is a value where the hypothesis ($n$ odd) is true and the conclusion is false.
:::

::: q mcq d3 id=ifab-11 sec=5
Four cards each have a number on one side and a colour on the other. You can see: **3**, **8**, **red**, **blue**. The rule is: "If a card shows an even number on one side, then its other side is red." Which cards must be turned over to check the rule?
- [ ] 8 only
- [ ] 8 and red
- [x] 8 and blue
- [ ] 3 and blue
- [ ] All four cards
--- explanation
The rule is broken only by an even number with a non-red back. The 8 could have a blue back, so turn it. The blue card could have an even number, so turn it. The 3 makes the hypothesis false, so it cannot break the rule. The red card makes the conclusion true, so it cannot break the rule either.
:::

::: q mcq d2 id=ifab-12 sec=3
Let $x = 5$. Is the statement "if $x$ is even, then $x > 100$" true or false for this value?
- [x] True, because the hypothesis is false.
- [ ] False, because $5 < 100$.
- [ ] False, because the hypothesis is false.
- [ ] It cannot be decided.
- [ ] True, because $5$ is odd and $100$ is even.
--- explanation
For $x = 5$, "$x$ is even" is false, so the implication is vacuously true. The conclusion being false does not matter, because the falsifying case needs the hypothesis to be true.
:::

::: q mcq d3 id=ifab-13 sec=10
The following three statements are all true: "if P then Q", "if Q then R", and "not R". Which of the following must be true?
- [x] Not P and not Q.
- [ ] P.
- [ ] Q but not P.
- [ ] Nothing can be concluded about P.
- [ ] R.
--- explanation
From "if Q then R" and "not R", modus tollens gives "not Q". From "if P then Q" and "not Q", modus tollens again gives "not P". So both P and Q are false.
:::

::: q mcq d3 id=ifab-14 sec=6
What is the smallest real number $k$ for which the following statement is true? "For every real $x$, if $x > k$ then $x^2 - 5x + 6 > 0$."
- [ ] $2$
- [ ] $2.5$
- [x] $3$
- [ ] $6$
- [ ] There is no such $k$.
--- explanation
$x^2 - 5x + 6 = (x - 2)(x - 3)$, which is positive for $x < 2$ or $x > 3$ and non-positive for $2 \le x \le 3$. We need $(k, \infty)$ to avoid $[2, 3]$ entirely, so $k \ge 3$. At $k = 3$ every $x > 3$ works. For any $k < 3$, the value $x = 3$ satisfies $x > k$ but gives $(3 - 2)(3 - 3) = 0$, which is not positive, so it is a counterexample. So the smallest $k$ is 3.
:::

::: q numeric d2 id=ifab-15 sec=7 answer=5 tol=0
Consider: "For every integer $n$, if $n^2$ is divisible by 4, then $n$ is divisible by 4." How many integers $n$ with $1 \le n \le 20$ are counterexamples?
--- explanation
$n^2$ is divisible by 4 exactly when $n$ is even. A counterexample is an even $n$ that is not divisible by 4: $n = 2, 6, 10, 14, 18$. That is **5** counterexamples.
:::

::: q mcq d3 id=ifab-16 sec=8
Which of the following is the negation of "for every real $x$, if $x > 0$ then $f(x) > 0$"?
- [ ] For every real $x$, if $x > 0$ then $f(x) \le 0$.
- [x] There exists a real $x$ such that $x > 0$ and $f(x) \le 0$.
- [ ] There exists a real $x$ such that $x \le 0$ and $f(x) \le 0$.
- [ ] For every real $x$, $x \le 0$ and $f(x) \le 0$.
- [ ] There exists a real $x$ such that, if $x > 0$, then $f(x) \le 0$.
--- explanation
Negating "for all" gives "there exists", and negating "if A then B" gives "A and not B". So the negation is "there exists $x$ with $x > 0$ and $f(x) \le 0$": a counterexample exists. The last option keeps the "if", which would be true for any $x \le 0$, so it is not the negation.
:::

::: q written d2 id=ifab-17 sec=10 marks=3
Prove that, for every integer $n$, if $n$ is odd then $n^2 - 1$ is divisible by 8.
--- markscheme
- M1 Writes an odd integer as $n = 2k + 1$ for an integer $k$.
- A1 Obtains $n^2 - 1 = 4k^2 + 4k = 4k(k + 1)$.
- A1 States that $k(k + 1)$ is a product of consecutive integers, so it is even, hence $n^2 - 1 = 8m$ for some integer $m$, and concludes.
--- model
Let $n$ be odd, so $n = 2k + 1$ for some integer $k$. Then $n^2 - 1 = 4k^2 + 4k + 1 - 1 = 4k(k + 1)$. One of $k$ and $k + 1$ is even, so $k(k + 1) = 2m$ for some integer $m$. Hence $n^2 - 1 = 8m$, which is divisible by 8.
--- explanation
This is a direct proof of an implication: assume the hypothesis, then reach the conclusion through justified steps. The key fact is that the product of two consecutive integers is even.
:::

::: q written d3 id=ifab-18 sec=6 marks=4
(a) Show that the statement "for every real $x$, if $x^2 > x$ then $x > 1$" is false.
(b) Find the set of real $x$ for which $x^2 > x$, and hence write down a true statement of the form "for every real $x$, if $x^2 > x$ then …".
--- markscheme
- B1 Gives a valid counterexample, such as $x = -1$, and checks both that $x^2 > x$ and that $x \le 1$.
- M1 Rearranges to $x(x - 1) > 0$ (or equivalent) and considers the sign of the factors.
- A1 Obtains $x < 0$ or $x > 1$.
- B1 States a correct true implication, such as "if $x^2 > x$ then $x < 0$ or $x > 1$".
--- model
(a) Take $x = -1$. Then $x^2 = 1 > -1 = x$, so the hypothesis holds, but $x = -1 \le 1$, so the conclusion fails. Hence the statement is false.
(b) $x^2 > x \iff x^2 - x > 0 \iff x(x - 1) > 0$. The product is positive when both factors have the same sign: $x < 0$ or $x > 1$. So a true statement is: for every real $x$, if $x^2 > x$ then $x < 0$ or $x > 1$. (In fact the reverse implication also holds.)
--- explanation
Part (a) shows the danger of dividing an inequality by $x$ without knowing its sign. Part (b) repairs the statement by enlarging the conclusion to exactly the solution set of the hypothesis.
:::

::: q written d3 id=ifab-19 sec=4 marks=4
Explain carefully why the statement "if A then B" is taken to be true when A is false. Your answer should refer to a universally quantified mathematical statement.
--- markscheme
- B1 States that "if A then B" can only be false when A is true and B is false.
- B1 Gives a suitable true general statement, such as "for every integer $n$, if 4 divides $n$ then 2 divides $n$".
- B1 Explains that a "for all" statement is true only if it is true for each value, and identifies an instance with false hypothesis (such as $n = 3$ or $n = 2$) that must therefore count as true.
- B1 Concludes that treating false-hypothesis cases as false would make such true general statements false, so the vacuous cases must be true (the promise is not broken).
--- model
An implication is a promise that B holds whenever A holds; it is broken only if A is true while B is false. Consider "for every integer $n$, if 4 divides $n$ then 2 divides $n$", which is clearly true. A "for all" statement is true only if every instance is true. The instance $n = 3$ reads "if 4 divides 3 then 2 divides 3", with both parts false, and the instance $n = 2$ has a false hypothesis and a true conclusion. If such instances counted as false, the general statement would be false, which is absurd. So implications with a false hypothesis must be counted as true.
--- explanation
This is the most important conceptual point in the topic. Being able to explain it, not just state it, is what separates secure understanding from memorisation.
:::

::: q mcq d1 id=ifab-20 sec=5 kind=detail
A student argues: "If it is Sunday, the church bells ring. It is not Sunday, so the bells will not ring." What is the name of this error?
- [ ] Modus ponens
- [ ] Modus tollens
- [ ] Affirming the consequent
- [x] Denying the antecedent
- [ ] Taking the contrapositive
--- explanation
The student starts from "not A" (it is not Sunday) and concludes "not B". That is **denying the antecedent**: the statement promises nothing about days other than Sunday. Affirming the consequent is the other classic error, going from B to A. Modus ponens and modus tollens are the two valid patterns, not errors.
:::

::: q mcq d1 id=ifab-21 sec=5 kind=detail
Which of the following is the pattern called **modus tollens**?
- [ ] From "if A then B" and "A", conclude "B".
- [x] From "if A then B" and "not B", conclude "not A".
- [ ] From "if A then B" and "B", conclude "A".
- [ ] From "if A then B" and "not A", conclude "not B".
- [ ] From "if A then B", conclude "if B then A".
--- explanation
Modus tollens ("the way that denies") runs backwards from the failure of the conclusion. The first option is modus ponens. The third and fourth are the two fallacies (affirming the consequent and denying the antecedent). The last swaps to the converse, which is not a valid deduction.
:::

::: q mcq d1 id=ifab-22 sec=2 kind=detail
A question writes "if $x > 3$ then $x^2 > 9$" with no quantifier, and says $x$ is a real number. By the convention used in the TMUA, this sentence should be read as:
- [x] For every real number $x$, if $x > 3$ then $x^2 > 9$.
- [ ] There exists a real number $x$ such that if $x > 3$ then $x^2 > 9$.
- [ ] The particular value $x = 4$ satisfies $x^2 > 9$.
- [ ] It is not a statement, because $x$ is unknown.
- [ ] For every integer $x$, if $x > 3$ then $x^2 > 9$.
--- explanation
An implication containing a variable carries a hidden "for all" over the stated set (here the real numbers). It claims the implication for every allowed value, which is why a single counterexample makes it false. The last option uses the wrong set.
:::

::: q mcq d2 id=ifab-23 sec=9 kind=detail
Which of the following is **not** another way of writing "if A then B"?
- [ ] A is sufficient for B.
- [ ] B is necessary for A.
- [ ] A only if B.
- [x] B only if A.
- [ ] Whenever A, B.
--- explanation
"B only if A" means "if B then A", the converse. All the other options say exactly "if A then B": A guarantees B (sufficient), B is required for A (necessary), A can happen only when B does (only if), and whenever A happens, B does.
:::

::: q mcq d1 id=ifab-24 sec=11 kind=detail
Is the statement "if 7 is prime, then Paris is in France" true or false?
- [x] True, because both parts are true and implication depends only on truth values.
- [ ] False, because primes have nothing to do with Paris.
- [ ] False, because 7 being prime does not cause Paris to be in France.
- [ ] It is not a statement, because the parts are unrelated.
- [ ] True only in mathematics lessons.
--- explanation
Logical implication is about truth values only. The hypothesis and conclusion are both true, so the one bad case (true hypothesis, false conclusion) does not occur. No causal or topical link is required.
:::

::: q mcq d2 id=ifab-25 sec=12
Which statement is logically equivalent to "if (A or B) then C"?
- [x] (If A then C) and (if B then C).
- [ ] (If A then C) or (if B then C).
- [ ] If A then (B or C).
- [ ] If C then (A or B).
- [ ] If (A and B) then C.
--- explanation
"If (A or B) then C" fails exactly when C is false and at least one of A, B is true. "(If A then C) and (if B then C)" fails exactly when either part fails, which is the same set of situations. This is the logic behind proof by cases.
:::

::: q numeric d2 id=ifab-26 sec=12 kind=detail answer=1 tol=0
A truth table for three statements A, B and C has 8 rows. In how many of these rows is "if (A and B) then C" **false**?
--- explanation
The implication is false only when its hypothesis "A and B" is true and C is false. "A and B" is true in 2 rows (C true or false), and C is false in exactly one of them. So **1** row.
:::

::: q mcq d2 id=ifab-27 sec=13 kind=detail
In a TMUA question that gives several true statements and asks which conclusion **must** be true, the method in this lesson says a conclusion must be true when:
- [x] It holds in every case that is consistent with all the given statements.
- [ ] It holds in at least one consistent case.
- [ ] It follows from the first given statement alone.
- [ ] It is the converse of one of the given statements.
- [ ] It is true in most of the cases you checked.
--- explanation
Split into cases, discard any case that contradicts a given statement, and keep only conclusions that survive every remaining case. Something true in only one case "could be" true, not "must be" true.
:::

::: q mcq d1 id=ifab-28 sec=1 kind=detail
According to this lesson, what is the most common reason marks are lost on implication questions in TMUA Paper 2?
- [x] Reading the everyday meaning of "if" into a mathematical statement.
- [ ] Running out of time on long calculations.
- [ ] Not knowing the symbol for implication.
- [ ] Forgetting formulae from the specification.
- [ ] Choosing an option before reading all of them.
--- explanation
Everyday "if" often secretly means "if and only if", and it suggests causation. Mathematical "if" fixes one precise meaning. Most errors come from quietly using the everyday meaning instead.
:::

::: q mcq d1 id=ifab-29 sec=6 kind=detail
In the set picture of "for all $x$, if A($x$) then B($x$)", the A-set sits inside the B-set. You know a value lies **outside** the B-set. What can you conclude?
- [x] It lies outside the A-set.
- [ ] It lies inside the A-set.
- [ ] It may or may not lie in the A-set.
- [ ] The statement is false.
- [ ] It lies inside the B-set.
--- explanation
Everything inside A is inside B, so anything outside B cannot be inside A. This is modus tollens seen as a picture.
:::

::: q numeric d1 id=ifab-30 sec=7 kind=detail answer=40 tol=0
The lesson discusses the claim "for all positive integers $n$, $n^2 + n + 41$ is prime". What is the smallest positive integer $n$ for which it fails?
--- explanation
It produces primes for $n = 1, 2, \dots, 39$ and fails at $n = 40$, where $40^2 + 40 + 41 = 1681 = 41^2$. Forty confirmations did not make it true; one failure made it false.
:::

::: q numeric d1 id=ifab-31 sec=7 kind=detail answer=11 tol=0
In the worked example on the claim "if $n$ is prime then $2^n - 1$ is prime", what is the smallest prime $n$ for which $2^n - 1$ is **not** prime?
--- explanation
$2^2 - 1 = 3$, $2^3 - 1 = 7$, $2^5 - 1 = 31$ and $2^7 - 1 = 127$ are all prime, but $2^{11} - 1 = 2047 = 23 \times 89$. So the answer is **11**.
:::
