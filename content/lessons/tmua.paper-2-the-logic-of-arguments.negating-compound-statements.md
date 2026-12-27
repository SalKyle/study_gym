---
id: tmua.paper-2-the-logic-of-arguments.negating-compound-statements
title: Negating compound statements
version: 1
updated: 2026-12-27
minutes: 100
---
# Objectives
- State and apply the single test every negation must pass: it is true in exactly the situations where the original is false.
- Prove both of De Morgan's laws in two different ways, and extend them to statements with three or more parts.
- Negate inequalities, intervals, ranges and conditions written with "and" and "or", getting every boundary right.
- Negate implications in every wording ("if", "only if", "unless", "whenever"), and negate "if and only if".
- Negate long, nested statements by pushing "not" inwards one step at a time, then simplify the result.
- Use correct negations to set up proof by contradiction and to recognise counterexamples, and have a reliable method for each TMUA Paper 2 question type on negation.

# Prerequisites
- The meanings of **not**, **and** and inclusive **or**, and how they act on truth sets (complement, intersection, union).
- *If A then B* is false only when A is true and B is false, and it is equivalent to *(not A) or B*.
- *A if and only if B* is true exactly when A and B have the same truth value.
- Solving linear and quadratic inequalities, and reading interval notation.

# Why negation is examined directly
The TMUA content specification has four items under *the logic of arguments*. Arg1 to Arg3 introduce the vocabulary: *and, or, not, if, only if, if and only if, necessary, sufficient, for all, there exists*. Arg4 then says, in one line, that you must **be able to negate statements that use any of the above terms**. That one line produces a steady stream of Paper 2 questions, because negation is the point where every other piece of logic is tested at once. To negate "if $n$ is prime and $n > 2$ then $n$ is odd" correctly you need to know how implications fail, how "and" fails, and how "odd" relates to "even" in the integers. One slip anywhere and the option you choose is wrong.

There is a second, deeper reason the setters care. Negation is how mathematicians **disprove** and how they **prove indirectly**. To show a statement is false, you show its negation is true. To prove a statement by contradiction, you assume its negation and derive something impossible. If your negation is wrong, the disproof proves nothing and the proof by contradiction assumes the wrong thing. You will meet this at A level, in STEP, and from the first week of a Cambridge Computer Science degree, where the Part IA Discrete Mathematics course, and later the Part IB Logic and Proof course, rely on fluent negation of long statements.

Finally, negation is a skill programmers use every day. A loop condition `while not (found or i == n)` runs exactly while `not found and i != n`. A filter that excludes "customers who are overseas or under 18" keeps exactly those who are domestic and at least 18. Getting this wrong produces bugs that compile and run but quietly give the wrong answer, which is the worst kind.

Pause and predict: what is the negation of "Ann is coming and Bob is coming"? Write it down in plain English before reading on. We will check it against the rule in the next section.

# The one test every negation must pass
The **negation** of a statement S is the statement *not S*. It is true exactly when S is false, and false exactly when S is true. Everything in this lesson follows from that single definition. It gives a test that you can apply to any proposed negation, however complicated:

> A proposed negation N of S is correct exactly when, in **every** possible situation, **exactly one** of S and N is true.

That test has two halves, and wrong negations usually fail one of them.

- **No overlap.** There must be no situation in which S and N are both true. If there is, N is too weak to be the negation: it allows something S also allows.
- **No gap.** There must be no situation in which S and N are both false. If there is, N is too strong: it leaves out a situation that S rules out.

Return to your prediction. S: "Ann is coming and Bob is coming." A very common first answer is N: "Ann is not coming and Bob is not coming." Test it. In the situation where Ann comes but Bob does not, S is false (they are not both coming) and N is false (Ann is coming). That is a **gap**: both false. So this N is too strong. The correct negation must be true in that situation, and in the situation where Bob comes but Ann does not, and in the situation where neither comes. The statement that is true in exactly those three situations is "Ann is not coming **or** Bob is not coming", which in natural English is "at least one of them is not coming", or "they are not both coming".

When a statement has a variable in it, the "situations" are the values of the variable, and the test becomes a statement about **truth sets**. If S is true on the set $P$ of values (within the domain), then *not S* is true on the complement of $P$: every value in the domain not in $P$. So a negation is correct exactly when its truth set is the complement of the original's. No overlap means the two truth sets do not intersect; no gap means together they cover the whole domain.

This gives a practical **three-point check** for any negation involving an inequality. Pick a value well inside the original's truth set, a value well outside it, and every boundary value. At each one, exactly one of S and your N must be true. Boundary values are where nearly all wrong options in the TMUA are caught, because a candidate who writes "$x < 3$" as the negation of "$x > 3$" has created a gap at exactly one point, $x = 3$.

Two more facts follow at once from the definition.

- **Double negation cancels.** *Not (not S)* has the same truth value as S. When an option contains "it is not the case that ... not ...", remove the negations in pairs first.
- **The domain matters.** *Not S* is true for every value **in the domain** at which S fails. Over the integers, "not even" means "odd". Over the real numbers, "$x$ is not an even integer" includes $x = 2.5$, which is not odd either. Always read off what the domain is before you simplify a negation.

# De Morgan's laws, proved two ways
The two most important rules for negating compound statements are named after Augustus De Morgan, the first professor of mathematics at University College London. The *Notes on Logic and Proof* state them without the name, but they are the backbone of every question in this topic:

$$\text{not (A and B)} \;\equiv\; \text{(not A) or (not B)},$$

$$\text{not (A or B)} \;\equiv\; \text{(not A) and (not B)}.$$

In words: **to negate an "and" or an "or", negate each part and swap the connective.** Here $\equiv$ means logically equivalent: true in exactly the same situations. The specification asks you to *use* these, and the standard of this course is that you should also be able to *prove* them, so here are two proofs.

**Proof 1: by cases (the truth table, in words).** A and B can each be true or false, so there are four situations. "A and B" is true in exactly one of them, when both are true. So *not (A and B)* is true in the other three: A true and B false, A false and B true, both false. Now look at *(not A) or (not B)*. An "or" is true when at least one part is true, so it is true exactly when at least one of A and B is false. That is the same three situations. Two statements true in exactly the same situations are equivalent, which proves the first law.

For the second law, "A or B" is false in exactly one situation, when both are false. So *not (A or B)* is true in exactly that one situation. And *(not A) and (not B)* is true exactly when both negations are true, that is, when both A and B are false: the same single situation. That proves the second law.

You can also get the second law from the first without any new work. Apply the first law to the statements *not A* and *not B*: *not ((not A) and (not B))* $\equiv$ *(not not A) or (not not B)* $\equiv$ *A or B*. Now negate both sides: *(not A) and (not B)* $\equiv$ *not (A or B)*. That is the second law.

::: viz truthtable vars=A,B quiz=yes | Fill in all four columns, then check. Columns 1 and 2 must agree in every row, and so must columns 3 and 4. Then compare column 1 with the tempting wrong answer "not A and not B": in which rows do they differ?
not (A and B)
not A or not B
not (A or B)
not A and not B
:::

**Proof 2: by truth sets.** Let $P$ be the set of values where A holds and $Q$ the set where B holds. "A and B" holds on $P \cap Q$, so its negation holds on the complement $(P \cap Q)'$. A value is **outside** the intersection exactly when it fails to be in both, that is, when it is outside $P$ or outside $Q$. So $(P \cap Q)' = P' \cup Q'$, which is the first law in set language. Likewise a value is outside $P \cup Q$ exactly when it is outside $P$ and outside $Q$: $(P \cup Q)' = P' \cap Q'$. Shade these on a Venn diagram and you will see the laws as pictures.

Here is a number example that shows why the swap of connective is not optional. Over the positive integers, let A be "$n$ is even" and B be "$n$ is prime". "A and B" is true only for $n = 2$. Its negation must therefore be true for every positive integer except 2. Check the correct version, "$n$ is odd or $n$ is not prime": at $n = 4$ it is true (4 is not prime), at $n = 9$ it is true (9 is odd), at $n = 2$ it is false. Now check the tempting version, "$n$ is odd and $n$ is not prime": at $n = 4$ it is **false** because 4 is even. But the original is also false at 4. That is a gap, so the tempting version is wrong, and $n = 4$ is the value that exposes it.

Pause and predict: what is the negation of "$x \ge 0$ or $y \ge 0$" for real numbers $x$ and $y$? (Answer: "$x < 0$ and $y < 0$". The original says at least one is non-negative; its negation says both are negative.)

# Longer conjunctions and disjunctions
Statements often have three or more parts joined by the same connective: "$n$ is even and $n > 10$ and $n$ is a multiple of 3", or "the triangle is isosceles or right-angled or obtuse". De Morgan's laws extend to any number of parts, and the extended versions are easier to remember than the two-part ones.

**An "and" of many parts** is true when **every** part is true. It fails when **at least one** part fails. So

$$\text{not (A and B and C)} \;\equiv\; \text{(not A) or (not B) or (not C)}.$$

**An "or" of many parts** is true when **at least one** part is true. It fails when **every** part fails. So

$$\text{not (A or B or C)} \;\equiv\; \text{(not A) and (not B) and (not C)}.$$

You can prove these directly in exactly the way you proved the two-part laws, or apply the two-part law twice. For the first: *A and B and C* is *(A and B) and C*. Its negation is *not (A and B) or not C*, which by the law again is *(not A or not B) or not C*. Because "or" does not care about brackets when all the connectives are the same, this is the three-part form.

The phrases "every part" and "at least one part" are worth noticing, because they are exactly the quantifiers you will meet in the next lessons. An "and" of many statements is a small "for all" (every one of them holds); an "or" of many is a small "there exists" (at least one holds). The rule *not (for all) = there exists ... not*, which you will study when negating quantified statements, is De Morgan's law with infinitely many parts.

::: viz venn | A, B and C are three conditions. Shade every region where "not (A and B and C)" is true, then check. Notice that you shade seven of the eight regions: every region except the centre.
A: A is true
B: B is true
C: C is true
check: not (A and B and C)
preset: not A or not B or not C | (not A) or (not B) or (not C)
preset: not (A or B or C) | not (A or B or C)
:::

The diagram makes the size difference vivid. *Not (A and B and C)* is true almost everywhere: in seven of the eight regions. *Not (A or B or C)* is true almost nowhere: only in the region outside all three circles. A statement that is hard to satisfy has a negation that is easy to satisfy, and vice versa. If your negation of a demanding "and" statement comes out demanding too, you have almost certainly kept the "and".

A counting example makes this concrete. Consider the integers $n$ from 1 to 30 and the statement S: "$n$ is even or $n$ is a multiple of 3". Its negation is "$n$ is odd **and** $n$ is not a multiple of 3". S is true for 20 of the 30 integers, and the negation is true for the other 10: namely 1, 5, 7, 11, 13, 17, 19, 23, 25 and 29. Twenty plus ten is thirty, with no overlap and no gap, exactly as the test demands.

# Negating inequalities, intervals and ranges
Most Paper 2 negation questions use conditions on a real variable. Each simple inequality has a simple negation, and the boundary point always swaps sides:

| Statement | Negation |
|---|---|
| $x > a$ | $x \le a$ |
| $x \ge a$ | $x < a$ |
| $x < a$ | $x \ge a$ |
| $x \le a$ | $x > a$ |
| $x = a$ | $x \ne a$ |

Compound conditions are where the marks are. The key is to see that a **double inequality is an "and"**. The condition $-2 < x \le 3$ means "$-2 < x$ and $x \le 3$". By De Morgan, its negation is "not ($-2 < x$) or not ($x \le 3$)", which is

$$x \le -2 \quad\text{or}\quad x > 3.$$

Three things happened: the connective changed from "and" to "or", each inequality flipped, and each boundary changed status. The point $-2$ was excluded from the original and is included in the negation; the point 3 was included in the original and is excluded from the negation. A double inequality can never be the negation of a double inequality on the same line: the negation of a bounded interval is two unbounded pieces.

Going the other way, the negation of "$x < 1$ or $x \ge 5$" is "$x \ge 1$ and $x < 5$", which is the single interval $1 \le x < 5$.

::: viz numberline from=-6 to=6 int=yes x=0 | A is the exact negation of "$-2 < x \le 3$". B is a student's attempt, "$x < -2$ or $x > 3$". Move x through every integer. The attempt is right almost everywhere; find the one value where the verdict turns red.
A: not (-2 < x and x <= 3)
B: x < -2 or x > 3
:::

The red value is $x = -2$. There, the original is false (because $-2 < -2$ is false), so the negation must be true; but the student's "$x < -2$ or $x > 3$" is false at $-2$. The student has flipped the inequalities without moving the boundary point across. This is the single most common error in the whole topic.

**Absolute values.** Conditions like $|x - 2| < 3$ hide an "and": $|x - 2| < 3$ means $-3 < x - 2 < 3$, that is, $-1 < x < 5$. Its negation is $|x - 2| \ge 3$, which unpacks to $x \le -1$ or $x \ge 5$. The fastest route is to negate the absolute value inequality as a whole first (just flip $<$ to $\ge$), and only then unpack. Unpacking first and negating second also works, but gives two chances to make a boundary error instead of one.

**English ranges.** "Between 2 and 7" is ambiguous in English about the endpoints, and TMUA questions avoid it or define it. "At least 5" is $\ge 5$, so its negation is "less than 5". "At most 5" is $\le 5$, with negation "more than 5". "No more than", "no fewer than", "not exceeding" all deserve a moment to translate into a symbol before you negate.

**Third possibilities.** The negation of "$x$ is positive" is "$x \le 0$", not "$x$ is negative", because zero is neither. The negation of "the function is increasing" is not "the function is decreasing", because a function can be neither. Whenever there is a third possibility, **the opposite is stronger than the negation**, and an option that offers the opposite is a trap.

# Negating an implication
An implication *if A then B* is false in exactly one situation: A true and B false. So its negation is true in exactly that situation:

$$\text{not (if A then B)} \;\equiv\; \text{A and (not B)}.$$

You can derive the same result algebraically. Since *if A then B* $\equiv$ *(not A) or B*, De Morgan gives *not ((not A) or B)* $\equiv$ *(not not A) and (not B)* $\equiv$ *A and not B*. Two independent routes give the same answer, which is a good sign.

**The negation of an implication is not an implication.** It is an "and". This is the fact candidates forget most often, and Paper 2 options are built around it. The usual wrong options are:

- *If A then not B.* Wrong, because when A is false both *if A then B* and *if A then not B* are vacuously true. A statement and its negation are never both true, so this cannot be the negation.
- *If not A then not B* (the inverse). Wrong: it is an unrelated implication, equivalent to the converse.
- *Not A and not B*, or *not A or B*. The first describes a situation in which the original is true; the second is the original itself, rewritten.

Take a concrete case. S: "If it is a weekday, the library is open." The negation is "It is a weekday and the library is not open": a statement that describes exactly how the promise is broken. Check the wrong option "If it is a weekday, the library is closed" on a Saturday: both it and S are vacuously true on a Saturday, so it fails the "no overlap" half of the test.

With a variable, an implication usually carries a hidden "for all", and negating it also turns that into "there exists". The full treatment of quantified negation is its own lesson, but the headline is short:

$$\text{not}\big(\text{for all } x,\ \text{if } A(x) \text{ then } B(x)\big) \;\equiv\; \text{there exists } x \text{ such that } A(x) \text{ and not } B(x).$$

That is exactly the statement "a counterexample exists". So "find the negation" and "describe a counterexample" are the same skill.

Implications with compound parts are handled by the same rule followed by De Morgan. For example:

- *Not (if A then (B or C))* $\equiv$ *A and not (B or C)* $\equiv$ *A and not B and not C*.
- *Not (if (A and B) then C)* $\equiv$ *(A and B) and not C* $\equiv$ *A and B and not C*.
- *Not (if (A or B) then C)* $\equiv$ *(A or B) and not C*. This one does not simplify further; it says C fails and at least one of A, B holds.

Pause and predict: for a real number $x$, what is the negation of "if $x > 2$ then $x^2 > 4$ and $x < 10$"? Is the original true for all real $x$? Try it before Worked example 3, which does it in full.

# Negating "if", "only if" and "unless"
Implications come in many English wordings. The safe method is always the same: **translate to the standard form *if ... then ...* first, then negate**. Never try to negate the English directly.

| Wording | Standard form | Negation |
|---|---|---|
| If A then B | if A then B | A and not B |
| B if A | if A then B | A and not B |
| A only if B | if A then B | A and not B |
| Whenever A, B | if A then B | A and not B |
| A is sufficient for B | if A then B | A and not B |
| B is necessary for A | if A then B | A and not B |
| A unless B | if not B then A, that is, A or B | not A and not B |

The "only if" row is where candidates go wrong. "A only if B" means *if A then B* (A cannot happen without B), so its negation is *A and not B*: "A happens without B". For example, "you may enter only if you have a ticket" is broken by someone who enters without a ticket. The negation is "you enter and you do not have a ticket". It is not "you have a ticket and you do not enter", which is the negation of the converse.

The "unless" row is the other trap. "A unless B" means *if not B then A*, which is equivalent to *B or A*. So its negation is, by De Morgan, *not A and not B*. For example, "the match goes ahead unless it rains" is false exactly when the match does not go ahead **and** it does not rain: the match was called off for some other reason. Many candidates expect the negation to involve rain causing something; it does not. It says nothing about rain causing anything, only that rain did not happen and the match did not go ahead.

"Necessary" and "sufficient" follow the same translation. "A is sufficient for B" is *if A then B*, broken by "A and not B" (A happens and still B fails). "A is necessary for B" is *if B then A*, broken by "B and not A" (B happens without A). Keep the direction straight by asking, every time, which statement is the hypothesis.

# Negating "if and only if"
*A if and only if B* is true exactly when A and B have the **same** truth value. So its negation is true exactly when they have **different** truth values: one is true and the other is false. There are several equivalent ways to write this, and TMUA options use all of them:

$$\text{not (A iff B)} \;\equiv\; \text{(A and not B) or (not A and B)} \;\equiv\; \text{A iff (not B)} \;\equiv\; \text{exactly one of A, B is true}.$$

The first form comes from the definition of "iff" as two implications: *A iff B* $\equiv$ *(if A then B) and (if B then A)*. By De Morgan, the negation is *not (if A then B) or not (if B then A)*, and each negated implication becomes an "and", giving *(A and not B) or (B and not A)*.

The second form surprises people, so test it on the four situations. *A iff (not B)* is true when A and not B agree. If A is true, that needs not B true, so B false. If A is false, that needs not B false, so B true. Those are exactly the two situations where A and B differ. In computing, this connective is **exclusive or** (XOR), and *A iff B* is its negation, sometimes called XNOR.

::: viz truthtable vars=A,B quiz=yes | Predict each column, then check. The last three columns should be identical: three ways of writing "not (A iff B)". Notice that "not A iff not B" is NOT among them: it agrees with the original iff instead.
A <-> B
not A <-> not B
not (A <-> B)
(A and not B) or (not A and B)
A <-> not B
:::

Two warnings. First, negating **both** sides of an iff does not negate it: *not A iff not B* is equivalent to *A iff B*, because two statements agree exactly when their negations agree. Second, the negation of "iff" is not "if" or "only if". A candidate who reasons "the statement is not iff, so it must be only one direction" is answering a different question: the negation of *A iff B* says the two statements actually **differ** in truth value, which is a factual claim about the situation, not a claim about which implications hold in general.

With a variable, *for all $x$, A($x$) iff B($x$)* says the truth sets of A and B are **equal**. Its negation says they are not equal, which means some $x$ lies in one truth set but not the other. For example, "for all integers $n$, $n^2$ is divisible by 6 iff $n$ is divisible by 3" is false, and its failures are exactly the integers divisible by 3 but not by 6, such as $n = 3$: there $n^2 = 9$ is not divisible by 6, while 3 is divisible by 3.

# Pushing "not" inwards: nested statements
Real TMUA statements nest connectives inside each other. The reliable method is to **push "not" inwards one step at a time**, using only four rules, until every "not" sits directly in front of a simple statement:

1. *not (not X)* becomes *X*.
2. *not (X and Y)* becomes *not X or not Y*.
3. *not (X or Y)* becomes *not X and not Y*.
4. *not (if X then Y)* becomes *X and not Y*; and *not (X iff Y)* becomes *X iff not Y* (or "exactly one of X, Y").

Each step replaces a statement by an equivalent one, so the final form is equivalent to the negation you started with. Brackets are essential: keep them around every part you have not finished with. Here is the method on a three-letter example.

::: viz steps | Step through the negation of "A and (B or not C)". At each step, say which of the four rules is used before you reveal it.
Start: $\text{not}\,\big(A \text{ and } (B \text{ or not } C)\big)$.
--- step
Rule 2 (negate an "and"): negate each part and swap to "or":
$\text{not } A \;\text{ or }\; \text{not}\,(B \text{ or not } C)$.
--- step
Rule 3 (negate an "or") on the bracket: negate each part and swap to "and":
$\text{not } A \;\text{ or }\; (\text{not } B \text{ and not not } C)$.
--- step
Rule 1 (double negation):
$\text{not } A \;\text{ or }\; (\text{not } B \text{ and } C)$.
--- step
Check one situation. Take A true, B false, C true. The original is "true and (false or false)", which is false, so the negation must be true. Our answer gives "false or (true and true)", which is true. Agreed.
:::

Notice the brackets in the answer: *not A or (not B and C)*. Without them, "not A or not B and C" could be read in two ways, and the two readings are different statements. In rough working, always keep the brackets that the process produces.

Implications are handled by the same idea, using rule 4 when you meet an "if". For example, to negate "if $n$ is even, then $n$ is a multiple of 4 or $n < 10$": the outer structure is an implication, so rule 4 gives "$n$ is even and not ($n$ is a multiple of 4 or $n < 10$)", and rule 3 gives "$n$ is even and $n$ is not a multiple of 4 and $n \ge 10$". The smallest positive integer satisfying that is 10 itself, which is even, not a multiple of 4 and not less than 10. So 10 is a counterexample to the original.

**Simplify at the end.** After pushing "not" inwards, use the domain to tidy up. "Not even" over the integers is "odd". "Not ($x \le 3$)" is "$x > 3$". Sometimes one part of the result becomes impossible and drops out, as in Worked example 3. A fully simplified negation is far easier to compare with the options.

A second view of the same process is the **set view**: each "not" is a complement, each "and" an intersection, each "or" a union. Pushing "not" inwards is the same as using $(P \cap Q)' = P' \cup Q'$ and $(P \cup Q)' = P' \cap Q'$ repeatedly until complements apply only to the basic sets. When the conditions are intervals on a number line, it is often quicker to work out the original truth set first and then simply take its complement.

# Negation in English: neither, not both, exactly one, but
TMUA questions are written in English, and several English patterns are connectives in disguise. Translate first, then negate.

- **"Neither A nor B"** means *not A and not B*, which is *not (A or B)*. Its negation is therefore simply **A or B**: "at least one of them".
- **"Not both A and B"** means *not (A and B)*. Its negation is **A and B**.
- **"A but B"** means *A and B*. The word "but" signals contrast, not a different connective. "The function is continuous but not differentiable" negates to "the function is not continuous or it is differentiable".
- **"At least one of A, B"** is *A or B*. Its negation is *neither*.
- **"At most one of A, B"** means *not both*. Its negation is *both*.
- **"Exactly one of A, B"** means *(A and not B) or (not A and B)*, the exclusive or. Its negation is **"both or neither"**: *(A and B) or (not A and not B)*, which is *A iff B*.

The "exactly one" pattern grows with the number of parts. "Exactly one of A, B, C is true" is false when none of them is true **or** when at least two of them are true. Candidates who write "none of them is true" as the negation have left out the situations with two or three true statements. The Stretch problem counts these situations.

**The scope of "not" in English.** "All the students did not pass" is ambiguous in everyday speech: it may mean "no student passed" or "not all students passed". Mathematics avoids the ambiguity by writing "it is not the case that ..." or by placing the negation carefully. The *Notes on Logic and Proof* adopt the convention that "not" applies only to what immediately follows it unless brackets say otherwise, so "not A or B" means *(not A) or B*. When a TMUA statement begins "It is not true that", the "not" covers everything that follows.

**Comparative words.** The negation of "Ann is taller than Bob" is "Ann is not taller than Bob", which is "Ann is shorter than **or the same height as** Bob". The third possibility, equality, belongs to the negation, just as zero belongs to the negation of "positive".

# Negation is not the converse, the contrapositive or the opposite
Students who are under time pressure sometimes reach for whichever related statement they remember best. Each of the related statements has its own meaning, and only one of them is the negation. For the implication *if A then B*:

| Name | Statement | Relationship to *if A then B* |
|---|---|---|
| Contrapositive | if not B then not A | **equivalent**: always the same truth value |
| Converse | if B then A | independent: may be true or false |
| Inverse | if not A then not B | independent; equivalent to the converse |
| Negation | A and not B | **always the opposite** truth value |

The contrapositive and the negation are at opposite ends of this table: one always agrees with the original, the other always disagrees. A question that asks for "a statement that must be false if the original is true" is asking for the negation, or for something that implies the negation. A question that asks for "a statement that must be true if the original is true" might be answered by the contrapositive.

The **opposite** is a different idea again, and it is not a logical term at all. The "opposite" of "everyone passed" might be "everyone failed", but the negation is "at least one person did not pass". The opposite is usually far stronger than the negation, which is why TMUA setters offer it as a distractor. When a statement and its proposed negation can **both be false** in some situation, you are looking at an opposite, not a negation.

A useful self-check: a statement and its negation must **never** both be true and **never** both be false. A statement and its contrapositive must **always** have the same truth value. If you are unsure which you have, test one situation of each kind.

# Negation in proof: contradiction and counterexample
Two of the standard proof methods are built on negation, and both go wrong if the negation is wrong.

**Disproof by counterexample.** To show *for all $x$, if A($x$) then B($x$)* is false, you exhibit one $x$ for which the negation of the implication holds: A($x$) true and B($x$) false. So the description of a counterexample is the negation of the implication, applied to one value. A candidate who writes the negation as "if A then not B" will look for the wrong kind of value, and may offer an $x$ where A is false, which is never a counterexample.

**Proof by contradiction.** To prove a statement S, you **assume not S** and deduce something impossible. The very first line of such a proof must state not S correctly, or the rest is wasted. The commonest case is proving an implication *if A then B*: the assumption is *A and not B*. You do **not** assume "if A then not B", which would give you nothing to work with, because it says nothing when A is false.

Here is the pattern on a statement with an "or" in the conclusion. To prove "for all integers $a$ and $b$, if $ab$ is even then $a$ is even or $b$ is even", assume the negation of the implication for some particular $a$ and $b$: "$ab$ is even, **and** not ($a$ is even or $b$ is even)". By De Morgan the second part is "$a$ is odd and $b$ is odd". So the full assumption is "$ab$ is even and $a$ is odd and $b$ is odd". Now write $a = 2j + 1$ and $b = 2k + 1$: then $ab = 4jk + 2j + 2k + 1 = 2(2jk + j + k) + 1$ is odd, contradicting "$ab$ is even". So the assumption is impossible and the original statement holds for every $a$ and $b$.

Notice that the contradiction proof above is, underneath, a proof of the contrapositive ("if $a$ and $b$ are both odd then $ab$ is odd"). That is very common, and it is fine. The important thing is that the starting assumption is exactly the negation, with De Morgan applied correctly to the "or".

**Proving a negation.** Sometimes the statement you want to prove is itself a negation, such as "$\sqrt 2$ is not rational". Proof by contradiction then assumes the double negation, which is just "$\sqrt 2$ is rational", and derives an impossibility. Recognising "assume not (not S), that is, assume S" saves a line of confusion.

# How TMUA tests this, and a method for each type
**Type 1: "Which of the following is the negation of ...?"** Method: translate the statement into its logical skeleton with brackets (identify the main connective first: is it an "and", an "or", an "if", an "iff"?). Push "not" inwards with the four rules. Simplify using the domain. Then compare with the options. If two options look similar, apply the three-point check at a boundary value: exactly one of the statement and the true negation is true there.

**Type 2: "Which of the following is equivalent to: it is not the case that ...?"** This is Type 1 in disguise, but the options are often written in different wordings ("unless", "neither", "at least one"). Translate every option to the skeleton before comparing.

**Type 3: "For which values is the statement false?"** The statement is false exactly where its negation is true. Negate first, then solve the negation as a set. This is usually faster than testing values in the original. Worked example 3 is this type.

**Type 4: "Which of these must be false if the statement is true?"** Something must be false whenever S is true exactly when it **implies** not S. The negation itself is one such statement; anything stronger than the negation is another. The contrapositive is never one.

**Type 5: setting up a proof by contradiction, or identifying the error in one.** Check the first line: does it assume exactly the negation? A common seeded error is assuming *if A then not B* or *not A and not B*. Paper 2 also likes proofs whose "contradiction" is not actually contradictory because the assumed negation was too weak.

**Type 6: counting.** "For how many integers in this range is the statement false?" Negate, then count the values satisfying the negation. Check that your count plus the count for the original equals the size of the range.

Across all types, the two habits that save the most marks are: **find the main connective before you do anything else**, and **test the boundary**.

# Worked examples
::: example d1 | Four quick negations
Write down, in simplified form, the negation of each statement. In (a) and (d), $n$ is an integer; in (b), $x$ is a real number.

(a) $n$ is even and $n > 10$.
(b) $x < -1$ or $x \ge 4$.
(c) The triangle is isosceles or right-angled.
(d) If $n$ is prime, then $n$ is odd.
--- solution
(a) The main connective is "and". By De Morgan: "$n$ is not even **or** $n$ is not greater than 10". Over the integers this simplifies to **"$n$ is odd or $n \le 10$"**. Check with $n = 12$: the original is true, the negation is false. Check with $n = 4$: the original is false (4 is not above 10), the negation is true. Good.

(b) The main connective is "or", so the negation is "not ($x < -1$) and not ($x \ge 4$)", that is "$x \ge -1$ and $x < 4$", or **$-1 \le x < 4$**. Boundary check at $x = -1$: the original is false ($-1 < -1$ fails and $-1 \ge 4$ fails), and the negation is true. At $x = 4$: the original is true, the negation is false. Good.

(c) Negating an "or" gives an "and": **"The triangle is not isosceles and not right-angled."** Note that "the triangle is scalene and acute-angled" is wrong: a triangle that is neither isosceles nor right-angled could be obtuse.

(d) The negation of an implication is "hypothesis and not conclusion": **"$n$ is prime and $n$ is even"**, which over the integers is true only for $n = 2$. The tempting "if $n$ is prime then $n$ is even" is wrong: both it and the original are vacuously true when $n$ is not prime, say $n = 9$.
:::

::: example d2 | Counting by negation
For how many integers $n$ with $1 \le n \le 30$ is the following statement **false**?

S: "$n$ is even or $n$ is a multiple of 3."
--- solution
S is false exactly where its negation is true. The main connective is "or", so the negation is

"$n$ is not even **and** $n$ is not a multiple of 3", that is, "$n$ is odd and $n$ is not a multiple of 3".

The odd numbers from 1 to 29 are 15 numbers. Among them, the odd multiples of 3 are 3, 9, 15, 21, 27: five numbers. So the negation holds for $15 - 5 = 10$ integers: **1, 5, 7, 11, 13, 17, 19, 23, 25, 29**.

Answer: **10**.

Check: S itself should hold for the remaining 20. The even numbers give 15, and the odd multiples of 3 give 5 more, so 20. And $20 + 10 = 30$: no overlap and no gap, as the definition of negation requires.
:::

::: example d2 | Where does an implication fail?
Let $x$ be a real number, and consider

S: "If $x > 2$, then $x^2 > 4$ and $x < 10$."

(a) Write down the negation of S and simplify it as far as possible.
(b) Hence find all real $x$ for which S is false.
--- solution
(a) The main connective is "if ... then", so the negation is "hypothesis and not conclusion":

"$x > 2$ **and** not ($x^2 > 4$ and $x < 10$)".

By De Morgan, not ($x^2 > 4$ and $x < 10$) is "$x^2 \le 4$ or $x \ge 10$". So the negation is

"$x > 2$ and ($x^2 \le 4$ or $x \ge 10$)".

Now simplify using what $x > 2$ tells us. If $x > 2$ then $x^2 > 4$, so "$x^2 \le 4$" is impossible alongside $x > 2$ and drops out. What remains is "$x > 2$ and $x \ge 10$", which is simply **$x \ge 10$**.

(b) S is false exactly where its negation is true: **for $x \ge 10$**, and for no other real $x$. For example, at $x = 10$, the hypothesis $10 > 2$ is true, but the conclusion needs $10 < 10$, which is false. At $x = 1$, S is vacuously true. At $x = 5$, both parts of the conclusion hold.

Notice how much easier it was to negate first and solve once, than to test values in S. Notice too that the boundary $x = 10$ belongs to the failure set, because "$x < 10$" excludes it.
:::

::: example d3 | The negation of an iff, counted
Consider the statement, for integers $n$:

S($n$): "$n^2$ is divisible by 6 if and only if $n$ is divisible by 3."

(a) Write down the negation of S($n$) in a form that does not use "if and only if".
(b) For how many integers $n$ with $1 \le n \le 30$ is S($n$) false?
--- solution
(a) An iff is false exactly when its two sides have different truth values. So not S($n$) is

"($n^2$ is divisible by 6 and $n$ is not divisible by 3) **or** ($n^2$ is not divisible by 6 and $n$ is divisible by 3)".

(b) First understand when $n^2$ is divisible by 6. Since 6 = 2 × 3 with 2 and 3 prime, $n^2$ is divisible by 6 exactly when $n^2$ is divisible by 2 and by 3. A prime divides $n^2$ exactly when it divides $n$, so $n^2$ is divisible by 6 exactly when $n$ is divisible by 2 and by 3, that is, by 6.

Now look at each half of the negation.

- First half: $n$ divisible by 6 but not by 3. Impossible, since every multiple of 6 is a multiple of 3.
- Second half: $n$ not divisible by 6 but divisible by 3. These are the odd multiples of 3.

From 1 to 30 there are 10 multiples of 3, of which 5 are multiples of 6. So the negation holds for the other 5: **$n = 3, 9, 15, 21, 27$**.

Answer: **5**.

Check one: at $n = 9$, $n^2 = 81$, which is not divisible by 6, while 9 is divisible by 3. The two sides differ, so S(9) is false.
:::

::: example d3 | Setting up a proof by contradiction
Prove by contradiction that, for all integers $a$ and $b$: if $a^2 + b^2$ is odd, then $a$ is odd or $b$ is odd. State clearly the assumption you make.
--- solution
**Assumption (the negation, for particular integers $a$, $b$).** The statement is an implication whose conclusion is an "or". Its negation is "hypothesis and not conclusion":

"$a^2 + b^2$ is odd, **and** not ($a$ is odd or $b$ is odd)".

By De Morgan, not ($a$ is odd or $b$ is odd) is "$a$ is even and $b$ is even". So we assume:

$a^2 + b^2$ is odd, $a$ is even and $b$ is even.

**Deduction.** Write $a = 2j$ and $b = 2k$ for integers $j$, $k$. Then $a^2 + b^2 = 4j^2 + 4k^2 = 2(2j^2 + 2k^2)$, which is even.

**Contradiction.** This contradicts the assumption that $a^2 + b^2$ is odd. So the assumption is false for every pair of integers, which means the original implication holds for all integers $a$ and $b$. $\blacksquare$

Mark schemes award the first mark for the correct assumption. "Assume $a^2 + b^2$ is odd and $a$ and $b$ are not both odd" would be **wrong**: "not both odd" is the negation of "both odd", not of "$a$ odd or $b$ odd", and it allows $a$ odd with $b$ even, which leads to no contradiction.
:::

::: stretch | Exactly one of three
For each integer $n$, let A be "$n$ is divisible by 2", B be "$n$ is divisible by 3" and C be "$n$ is divisible by 5". Consider the statement

E: "Exactly one of A, B and C is true."

(a) Write down the negation of E in words, as simply as you can, and explain why "none of A, B, C is true" is not the negation.
(b) Of the 8 possible combinations of truth values of A, B and C, in how many is E true, and in how many is its negation true?
(c) For how many integers $n$ with $1 \le n \le 60$ is E true? For how many is E false? Split the second count into the two cases from (a).
--- solution
(a) E is true when one statement is true and the other two are false. It fails in two kinds of situation: when **none** of the three is true, and when **at least two** are true. So

not E: "None of A, B, C is true, or at least two of them are true."

"None of A, B, C is true" covers only the first kind. It has a gap: for $n = 6$, A and B are both true, so E is false, but "none is true" is also false. Both false at once means "none is true" is not the negation.

(b) With three statements there are $2^3 = 8$ combinations. E is true in exactly 3 of them (A only, B only, C only). Its negation is true in the other **5**: none (1 combination), exactly two (3 combinations) and all three (1 combination).

(c) Count, for $1 \le n \le 60$, by inclusion and exclusion. There are 30 multiples of 2, 20 of 3 and 12 of 5; 10 multiples of 6, 6 of 10, 4 of 15 and 2 of 30.

- Divisible by 2 only: $30 - 10 - 6 + 2 = 16$.
- Divisible by 3 only: $20 - 10 - 4 + 2 = 8$.
- Divisible by 5 only: $12 - 6 - 4 + 2 = 4$.

So E is true for $16 + 8 + 4 = $ **28** integers and false for $60 - 28 = $ **32**.

Split of the 32: **none** of A, B, C holds for the integers coprime to 30. There are 8 such integers in each block of 30, so **16** in 1 to 60. **At least two** hold for the integers divisible by at least two of 2, 3, 5: $10 + 6 + 4 - 2 \times 2 = 16$ (each multiple of 30 is counted three times in the first sum, so subtract it twice). And $16 + 16 = 32$, as required.

The moral: the negation of "exactly one" is twice the size of the naive answer here. Counting both cases, and checking that the totals add to 60, is what catches the error.
:::

# Common mistakes
- Keeping the connective: writing "not A and not B" for the negation of "A and B". De Morgan swaps "and" and "or".
- Flipping an inequality without moving the boundary: writing "$x < 3$" for the negation of "$x > 3$", or "$x < -2$ or $x > 3$" for the negation of "$-2 < x \le 3$".
- Writing the negation of "if A then B" as another implication ("if A then not B", or the inverse). The negation is "A and not B".
- Negating "A only if B" as "B and not A". "A only if B" is "if A then B", so its negation is "A and not B".
- Negating "A unless B" as anything involving "if". "A unless B" is "A or B", so its negation is "not A and not B".
- Thinking "not A iff not B" is the negation of "A iff B". It is equivalent to it.
- Writing the opposite instead of the negation: "negative" for "not positive", "decreasing" for "not increasing", "none" for the negation of "exactly one".
- Losing brackets in nested statements, so that "not A or (not B and C)" turns into a different statement.
- Forgetting the domain: "not even" means "odd" only for integers.
- In proof by contradiction, assuming "if A then not B" instead of "A and not B".

# Exam technique
- Before negating, **underline the main connective**. Most errors come from negating the wrong level of the statement.
- Write brackets around every part in your rough working: "not ( A and ( B or C ) )". Then push "not" inwards one step at a time.
- After you have a negation, run the **three-point check**: a value where the original is true, a value where it is false, and every boundary. Exactly one of the original and your negation must be true at each.
- When options use different English wordings, translate every option to the same skeleton before comparing. Two options that look different may be equivalent, and only one option can be correct, so equivalent pairs are usually both wrong.
- For "where is it false?" questions, negate first and solve the negation as a set.
- In counting questions, check that the counts for the statement and its negation add up to the size of the range.
- There is no penalty for wrong answers in the TMUA: if short of time, eliminate every option that keeps the original connective or keeps the "if", and guess among the rest.

# Board notes
- TMUA: negation is Arg4 of the content specification ("negate statements that use any of the above terms"). Questions are in words; you will not be asked to use symbols such as $\lnot$, $\land$, $\lor$ or to complete formal truth tables, but sketching the relevant rows is often the fastest check.
- A-level Mathematics (AQA 7357, Edexcel 9MA0, OCR H240): negation appears inside proof by contradiction (for example the irrationality of $\sqrt 2$ and the infinitude of primes). Mark schemes award a mark for a correctly stated initial assumption.
- OCR Computer Science H446 (Section 1.4.3): De Morgan's laws are on the specification by name, in the symbols $\lnot(A \land B) \equiv \lnot A \lor \lnot B$ and $\lnot(A \lor B) \equiv \lnot A \land \lnot B$, used to simplify Boolean expressions and logic circuits.
- Cambridge Computer Science (Part IA Discrete Mathematics, then Part IB Logic and Proof): negation is formalised with the same laws and pushed inside quantifiers; "negation normal form", where every "not" sits directly on a basic statement, is exactly what the push-inwards method in this lesson produces.

# Connections
- Not, and, or (inclusive or): the previous lesson, where De Morgan's laws were first met.
- If A then B: the negation of an implication is "A and not B", and the negation of a general implication is the existence of a counterexample.
- A if and only if B: the negation of an iff is "exactly one", the exclusive or.
- Negating quantified statements: De Morgan's laws with infinitely many parts, "not for all" being "there exists ... not".
- Proof by contradiction and errors in proofs: every contradiction proof begins with a negation.
- Computer Science: De Morgan's laws turn NAND into OR of negations and NOR into AND of negations, which is why every logic circuit can be built from NAND gates alone.

# Summary
- A negation is correct exactly when, in every situation, exactly one of the statement and the negation is true: no overlap and no gap.
- De Morgan: not (A and B) is (not A) or (not B); not (A or B) is (not A) and (not B). With more parts: "not all hold" is "at least one fails", and "not any holds" is "all fail".
- Double inequalities are "and"s: the negation of $a < x \le b$ is $x \le a$ or $x > b$. Boundaries always swap status.
- not (if A then B) is A and not B. It is not an implication. "Only if", "sufficient", "necessary" and "whenever" translate to "if" first; "A unless B" is "A or B", negated as "not A and not B".
- not (A iff B) is "exactly one of A, B", which is also "A iff not B". "Not A iff not B" is equivalent to the original, not its negation.
- Negate nested statements by pushing "not" inwards with four rules, keeping brackets, then simplify using the domain.
- Negation is the opposite truth value; the contrapositive is the same truth value; the converse is independent; the "opposite" in English is usually too strong.
- Counterexamples and proof by contradiction both start from a correct negation.

# Sources
- UAT-UK, *TMUA Content Specification*, Paper 2 Section 2, Arg1 to Arg4 (Arg4: negating statements that use any of the terms), and the note that symbolic notation and formal truth tables are not required. Via esat-tmua.ac.uk/prepare.
- UAT-UK, *Notes on Logic and Proof* (June 2025), sections on "the negation of a statement: the term not" and on negating compound statements, including the convention on the scope of "not".
- Richard Hammack, *Book of Proof* (3rd edition, free online), Chapter 2, sections 2.3 to 2.6 (conditional statements, biconditionals, truth tables, logical equivalence including De Morgan's laws) and section 2.10 (negating statements) and Chapter 6 (proof by contradiction).
- MIT 6.042J, *Mathematics for Computer Science* (Lehman, Leighton and Meyer), Chapter 3 (logical formulas, equivalence and validity).
- OCR A Level Computer Science H446 specification, Section 1.4.3 (Boolean algebra, De Morgan's laws).

# Retrieval
Q: What test must every correct negation pass?
A: In every situation, exactly one of the statement and the negation is true: no overlap (both true) and no gap (both false).
Q: State De Morgan's two laws.
A: not (A and B) is (not A) or (not B); not (A or B) is (not A) and (not B).
Q: What is the negation of $-2 < x \le 3$?
A: $x \le -2$ or $x > 3$.
Q: What is the negation of "if A then B"?
A: "A and not B". It is not an implication.
Q: What is the negation of "A only if B"?
A: "A and not B", because "A only if B" means "if A then B".
Q: What is the negation of "A unless B"?
A: "Not A and not B", because "A unless B" means "A or B".
Q: Give two forms of the negation of "A iff B".
A: "Exactly one of A, B is true", and "A iff not B".
Q: Is "not A iff not B" the negation of "A iff B"?
A: No: it is equivalent to "A iff B".
Q: What is the negation of "neither A nor B"?
A: "A or B" (at least one of them).
Q: What is the negation of "exactly one of A, B, C is true"?
A: "None of them is true, or at least two of them are true."
Q: What do you assume first when proving "if A then B" by contradiction?
A: A and not B.
Q: In Worked example 2, for how many integers from 1 to 30 is "n is even or n is a multiple of 3" false?
A: 10.

# Questions
::: q mcq d1 id=ncs-01 sec=1
According to the TMUA content specification, which of the following must candidates be able to negate?
- [ ] Only simple statements, such as "29 is prime".
- [ ] Only statements using "and" and "or".
- [ ] Only statements using "for all" and "there exists".
- [x] Statements that use any of the terms listed in the logic of arguments, including "if", "only if", "iff", "necessary", "sufficient" and the quantifiers.
- [ ] No statements: negation is not on the specification.
--- explanation
Arg4 says candidates should be able to negate statements that use any of the terms in Arg1 to Arg3. That includes the connectives, every form of implication, "iff", necessary and sufficient, and the quantifiers. The other options each name only a part of that list.
:::

::: q mcq d2 id=ncs-02 sec=2
A student claims that "$x \le 5$ and $x \ge 5$" is the negation of "$x \ne 5$" for real $x$. Which statement best describes the claim?
- [x] It is correct: "$x \le 5$ and $x \ge 5$" means $x = 5$, which is true exactly when "$x \ne 5$" is false.
- [ ] It is wrong, because there is a gap at $x = 5$.
- [ ] It is wrong, because the two statements overlap at $x = 5$.
- [ ] It is wrong, because a negation can never contain "and".
- [ ] It is wrong, because the negation of "$x \ne 5$" is "$x < 5$ or $x > 5$".
--- explanation
"$x \le 5$ and $x \ge 5$" is true only at $x = 5$, and "$x \ne 5$" is true everywhere except 5, so exactly one of them is true at every $x$. No gap, no overlap: the claim is correct. The last option is the original statement rewritten ("$x \ne 5$" is "$x < 5$ or $x > 5$"), not its negation.
:::

::: q mcq d1 id=ncs-03 sec=3
For an integer $n$, which is the negation of "$n$ is a multiple of 4 and $n > 20$"?
- [ ] $n$ is not a multiple of 4 and $n \le 20$.
- [x] $n$ is not a multiple of 4 or $n \le 20$.
- [ ] $n$ is not a multiple of 4 or $n < 20$.
- [ ] $n$ is a multiple of 4 or $n \le 20$.
- [ ] If $n$ is not a multiple of 4, then $n \le 20$.
--- explanation
De Morgan: negate each part and swap "and" for "or". The negation of "$n > 20$" is "$n \le 20$", so the third option leaves a gap at $n = 20$ (the original is false there, and so is that option). The first option keeps "and" and leaves a gap at $n = 8$: the original is false (8 is not above 20), but the option is false too, because 8 is a multiple of 4. The last option is true at $n = 24$, where the original is also true (an overlap). A useful fact hides here: not (A and B) is also equivalent to "if A then not B", here "if $n$ is a multiple of 4 then $n \le 20$".
:::

::: q mcq d1 id=ncs-04 sec=3 kind=detail
What is the name of the pair of rules "not (A and B) is (not A) or (not B)" and "not (A or B) is (not A) and (not B)"?
- [ ] The contrapositive laws
- [ ] Modus ponens and modus tollens
- [x] De Morgan's laws
- [ ] The distributive laws
- [ ] The law of the excluded middle
--- explanation
These are De Morgan's laws, after Augustus De Morgan. The contrapositive is a different equivalence (if not B then not A). Modus ponens and tollens are patterns of deduction. The distributive laws describe how "and" spreads over "or". The excluded middle says A or not A is always true.
:::

::: q mcq d2 id=ncs-05 sec=4
For an integer, which is the negation of "the number is even, the number is greater than 10, and the number is a multiple of 3"?
- [ ] The number is odd, at most 10, and not a multiple of 3.
- [x] The number is odd, or it is at most 10, or it is not a multiple of 3.
- [ ] The number is odd or at most 10, and it is not a multiple of 3.
- [ ] Exactly one of the three conditions fails.
- [ ] The number is odd and at most 10, or it is not a multiple of 3.
--- explanation
An "and" of three parts fails when at least one part fails, so its negation is the "or" of the three negations. Each wrong option leaves a gap, a number where the original and the option are both false. For the first and third options, take 9: it fails the original (it is odd), but it is a multiple of 3, so both options are false. For "exactly one fails", take 7: all three conditions fail, so not exactly one. For the last option, take 21: it fails the original (it is odd), but it is greater than 10 and a multiple of 3, so the option is false.
:::

::: q numeric d2 id=ncs-06 sec=4 answer=20 tol=0
For how many integers $n$ with $1 \le n \le 50$ is the following statement **false**? "$n$ is a multiple of 2 or $n$ is a multiple of 5."
--- explanation
The statement is false exactly when its negation holds: "$n$ is not a multiple of 2 **and** $n$ is not a multiple of 5". There are 25 odd numbers from 1 to 49, and 5 of them (5, 15, 25, 35, 45) are multiples of 5. So the negation holds for $25 - 5 = $ **20** numbers. Check: the statement itself holds for $25 + 5 = 30$, and $30 + 20 = 50$.
:::

::: q mcq d2 id=ncs-07 sec=5
For real $x$, which is the negation of "$-3 \le x < 5$"?
- [ ] $x > -3$ or $x \le 5$
- [ ] $x < -3$ and $x \ge 5$
- [x] $x < -3$ or $x \ge 5$
- [ ] $x \le -3$ or $x > 5$
- [ ] $-3 > x \ge 5$
--- explanation
"$-3 \le x < 5$" is "$-3 \le x$ and $x < 5$". By De Morgan the negation is "$x < -3$ or $x \ge 5$". The fourth option has the boundaries wrong: at $x = -3$ the original is true, and that option is also true (an overlap). The "and" option describes no real numbers at all.
:::

::: q mcq d2 id=ncs-08 sec=5
For real $x$, which is the negation of "$|x - 2| < 3$"?
- [ ] $-1 < x < 5$
- [ ] $x < -1$ or $x > 5$
- [x] $x \le -1$ or $x \ge 5$
- [ ] $x \le -1$ and $x \ge 5$
- [ ] $|x - 2| > 3$
--- explanation
The negation is $|x - 2| \ge 3$, which unpacks to $x - 2 \le -3$ or $x - 2 \ge 3$, that is, $x \le -1$ or $x \ge 5$. The option "$|x - 2| > 3$" leaves a gap at $x = -1$ and $x = 5$, where $|x - 2| = 3$ makes the original false. The first option is the original rewritten.
:::

::: q mcq d2 id=ncs-09 sec=6
For an integer $n$, which is the negation of "if $n$ is odd, then $n^2 + 1$ is even"?
- [ ] If $n$ is odd, then $n^2 + 1$ is odd.
- [ ] If $n$ is even, then $n^2 + 1$ is odd.
- [x] $n$ is odd and $n^2 + 1$ is odd.
- [ ] $n$ is even and $n^2 + 1$ is odd.
- [ ] $n$ is even or $n^2 + 1$ is even.
--- explanation
not (if A then B) is "A and not B": $n$ is odd and $n^2 + 1$ is not even, that is, odd. (For every integer this negation is false, since an odd square plus 1 is even, so the original is true for every $n$.) The first option is an implication; at $n = 2$ it and the original are both vacuously true. The fourth option is "not A and not B", which at $n = 2$ is true alongside the original (an overlap). The last option is the original rewritten as "not A or B".
:::

::: q mcq d2 id=ncs-10 sec=6 kind=detail
Why is "if A then not B" **not** the negation of "if A then B"?
- [ ] Because it is the contrapositive.
- [ ] Because it is the converse.
- [x] Because when A is false, both statements are true, and a statement and its negation can never both be true.
- [ ] Because when A is true, both statements are false.
- [ ] It is the negation; the two always have opposite truth values.
--- explanation
When A is false, "if A then B" and "if A then not B" are both vacuously true. A negation must have the opposite truth value in every situation, so "if A then not B" fails the "no overlap" half of the test. The correct negation is "A and not B". It is neither the contrapositive (if not B then not A) nor the converse (if B then A).
:::

::: q mcq d2 id=ncs-11 sec=7
A notice says: "You may use the lab only if you have completed the safety course." Which statement is the negation of the notice's rule, applied to one particular person?
- [ ] The person has completed the safety course and does not use the lab.
- [x] The person uses the lab and has not completed the safety course.
- [ ] The person does not use the lab and has not completed the safety course.
- [ ] If the person has completed the safety course, they use the lab.
- [ ] The person has completed the safety course or uses the lab.
--- explanation
"A only if B" means "if A then B", with A "uses the lab" and B "has completed the course". Its negation is "A and not B": the person uses the lab without the course. The first option is the negation of the converse ("if completed then uses"), the classic trap.
:::

::: q mcq d2 id=ncs-12 sec=7
Which is the negation of "the train runs on time unless there is snow"?
- [ ] There is snow and the train runs on time.
- [ ] If there is snow, the train does not run on time.
- [x] The train does not run on time and there is no snow.
- [ ] The train does not run on time or there is no snow.
- [ ] If the train runs on time, there is no snow.
--- explanation
"A unless B" means "if not B then A", equivalent to "A or B". Here A is "the train runs on time" and B is "there is snow". The negation of "A or B" is "not A and not B": the train is late although there is no snow. Everyday speech tempts you to read "unless" as an iff, which produces the first two options.
:::

::: q mcq d3 id=ncs-13 sec=8
Which of the following is **equivalent** to "not (A if and only if B)"?
- [ ] (not A) if and only if (not B)
- [ ] (if A then B) and not (if B then A)
- [x] A if and only if (not B)
- [ ] (not A) and (not B)
- [ ] If A then not B
--- explanation
An iff is false exactly when A and B differ, and "A iff not B" is true exactly when A and B differ. The first option agrees with the original iff in every row, so it is equivalent to "A iff B", not its negation. The second option is "B and not A" only, which misses the case A true and B false. "If A then not B" is true when both are false, where the original iff is true: an overlap.
:::

::: q numeric d1 id=ncs-14 sec=8 kind=detail answer=2 tol=0
A truth table for two statements A and B has 4 rows. In how many rows is "not (A iff B)" true?
--- explanation
"A iff B" is true when A and B have the same truth value: 2 rows (both true, both false). Its negation is true in the other **2** rows, where exactly one of A, B is true.
:::

::: q mcq d2 id=ncs-15 sec=9
Which is the negation of "A and (B or not C)"?
- [ ] not A and (not B or C)
- [ ] not A or (not B or C)
- [x] not A or (not B and C)
- [ ] not A and (not B and C)
- [ ] (not A or not B) and C
--- explanation
Push "not" inwards. The outer "and" becomes "or": not A or not (B or not C). The inner "or" becomes "and": not A or (not B and not not C), which is not A or (not B and C). The first option keeps the outer "and"; the second keeps the inner "or".
:::

::: q mcq d3 id=ncs-16 sec=9
For a real number $x$, which is the negation of "if $x > 1$ and $x < 4$, then $x^2 < 10$"?
- [ ] $x \le 1$ or $x \ge 4$, and $x^2 \ge 10$
- [x] $1 < x < 4$ and $x^2 \ge 10$
- [ ] If $1 < x < 4$ then $x^2 \ge 10$
- [ ] $1 < x < 4$ or $x^2 \ge 10$
- [ ] $x^2 \ge 10$ and ($x \le 1$ or $x \ge 4$)
--- explanation
not (if (A and B) then C) is "A and B and not C": $1 < x < 4$ and $x^2 \ge 10$. (This is true for $\sqrt{10} \le x < 4$, so the original statement is false for those $x$, for example $x = 3.5$, where $3.5^2 = 12.25$.) The first and last options negate the hypothesis as well, which is wrong: the negation keeps the hypothesis true.
:::

::: q mcq d2 id=ncs-17 sec=10
Which is the negation of "neither Ama nor Ben is in the team"?
- [ ] Both Ama and Ben are in the team.
- [x] At least one of Ama and Ben is in the team.
- [ ] Exactly one of Ama and Ben is in the team.
- [ ] Ama is in the team and Ben is not.
- [ ] Ama is not in the team or Ben is not in the team.
--- explanation
"Neither A nor B" is "not A and not B", that is, not (A or B). Its negation is "A or B": at least one is in the team. "Both" and "exactly one" are each too strong (each leaves a gap). The last option is the negation of "both are in the team".
:::

::: q mcq d3 id=ncs-18 sec=10
Which is the negation of "exactly one of the two lights is on"?
- [ ] Neither light is on.
- [ ] Both lights are on.
- [x] Both lights are on, or neither light is on.
- [ ] At least one light is off.
- [ ] Exactly one of the two lights is off.
--- explanation
"Exactly one" is false in two kinds of situation: both on, and both off. So the negation is "both or neither". Each of the first two options covers only one of these, leaving a gap. "Exactly one is off" is the same as "exactly one is on" with two lights, so it is equivalent to the original.
:::

::: q mcq d2 id=ncs-19 sec=11 kind=detail
For the statement "if A then B", which related statement **always** has the opposite truth value?
- [ ] The contrapositive, "if not B then not A"
- [ ] The converse, "if B then A"
- [ ] The inverse, "if not A then not B"
- [x] "A and not B"
- [ ] "Not A and not B"
--- explanation
"A and not B" is the negation, so it always has the opposite truth value. The contrapositive always has the **same** truth value. The converse and inverse are independent of the original. "Not A and not B" describes a situation in which "if A then B" is true, so it can be true alongside it.
:::

::: q mcq d2 id=ncs-20 sec=12
A student wants to prove by contradiction that, for every integer $n$, if $n^2$ is odd then $n$ is odd. What should the first line assume, for some integer $n$?
- [ ] $n^2$ is even and $n$ is even.
- [x] $n^2$ is odd and $n$ is even.
- [ ] If $n^2$ is odd then $n$ is even.
- [ ] $n^2$ is even and $n$ is odd.
- [ ] $n$ is even.
--- explanation
To prove "if A then B" by contradiction, assume its negation "A and not B": $n^2$ is odd and $n$ is not odd, that is, even. Then $n = 2k$ gives $n^2 = 4k^2$, which is even, a contradiction. The third option is an implication and gives nothing to work with. The fourth is the negation of the converse.
:::

::: q mcq d2 id=ncs-21 sec=13 kind=detail
Two options in a TMUA question both look like the negation of "$x > 4$ or $x < -1$". According to the method in this lesson, which value of $x$ should you test first to tell them apart?
- [ ] $x = 0$, because it is easy.
- [ ] $x = 100$, because it is large.
- [x] A boundary value, $x = 4$ or $x = -1$.
- [ ] Any value: all values distinguish them equally well.
- [ ] No value: you should compare the wording instead.
--- explanation
Wrong negations of inequalities almost always differ from the right one only at boundary points. The correct negation, "$-1 \le x \le 4$", is true at both $x = -1$ and $x = 4$ (where the original is false). A tempting wrong option such as "$-1 < x < 4$" is false there, which reveals a gap.
:::

::: q mcq d2 id=ncs-22 sec=5 kind=detail
The negation of "$x$ is positive" for a real number $x$ is:
- [ ] $x$ is negative.
- [x] $x \le 0$.
- [ ] $x < 0$.
- [ ] $x \ge 0$.
- [ ] $x$ is not negative.
--- explanation
"Positive" means $x > 0$, so its negation is $x \le 0$. "Negative" ($x < 0$) is the opposite, which leaves a gap at $x = 0$, the third possibility. "Not negative" is $x \ge 0$, which overlaps the original.
:::

::: q numeric d1 id=ncs-23 sec=4 kind=detail answer=7 tol=0
In the three-circle Venn diagram for statements A, B and C (including the region outside all three circles), how many of the 8 regions are shaded for "not (A and B and C)"?
--- explanation
"A and B and C" holds only in the centre region, where all three are true. Its negation holds in every other region: **7** of the 8.
:::

::: q written d2 id=ncs-24 sec=5 marks=4
Let $x$ be a real number and let S be the statement "$x < 2$ or $x \ge 7$".
(a) Write down the negation of S as a single double inequality.
(b) A student claims the negation is "$x > 2$ and $x < 7$". Give a value of $x$ that shows the student is wrong, and explain what the value shows.
(c) For how many integers $x$ is S false?
--- markscheme
- M1 Applies De Morgan: negates each part and changes "or" to "and".
- A1 $2 \le x < 7$.
- B1 Gives $x = 2$ and explains that S is false at 2, but the student's statement is also false at 2, so both are false (a gap) and the student's version is not the negation.
- B1 Counts the integers 2, 3, 4, 5, 6: **5**.
--- model
(a) not S is "not ($x < 2$) and not ($x \ge 7$)", that is, "$x \ge 2$ and $x < 7$", or $2 \le x < 7$.
(b) Take $x = 2$. S is false at 2 (since $2 < 2$ and $2 \ge 7$ are both false). The student's statement is also false at 2 (since $2 > 2$ is false). A statement and its negation cannot both be false, so the student's version is not the negation; it has left out the boundary point 2. (The other boundary, 7, the student handled correctly.)
(c) S is false exactly when $2 \le x < 7$. The integers satisfying this are 2, 3, 4, 5, 6: **5** integers.
--- explanation
The boundary point that the original excludes must belong to the negation. Here the original excludes 2, so the negation includes it; the original includes 7, so the negation excludes it.
:::

::: q written d3 id=ncs-25 sec=12 marks=4
Prove by contradiction that, for all integers $a$ and $b$, if $a + b$ is odd then exactly one of $a$ and $b$ is odd. Begin by stating, in simplified form, exactly what you assume.
--- markscheme
- B1 Assumes the negation of the implication: $a + b$ is odd and it is not the case that exactly one of $a$, $b$ is odd.
- B1 Simplifies "not exactly one is odd" to "both odd or neither odd" (both odd or both even).
- M1 Deals with both cases, writing each number in the form $2k$ or $2k + 1$.
- A1 Shows $a + b$ is even in each case, contradicting the assumption, and concludes.
--- model
Suppose, for contradiction, that for some integers $a$ and $b$, $a + b$ is odd and it is not the case that exactly one of $a$, $b$ is odd. "Not exactly one is odd" means both are odd or neither is odd.
Case 1: both odd. Write $a = 2j + 1$, $b = 2k + 1$. Then $a + b = 2(j + k + 1)$, which is even.
Case 2: both even. Write $a = 2j$, $b = 2k$. Then $a + b = 2(j + k)$, which is even.
In both cases $a + b$ is even, contradicting the assumption that $a + b$ is odd. So the assumption is false, and for all integers $a$, $b$: if $a + b$ is odd then exactly one of $a$, $b$ is odd.
--- explanation
The negation of "exactly one" has two cases, and a complete proof must handle both. Assuming only "both odd" would leave the "both even" case unproved.
:::

::: q written d2 id=ncs-26 sec=8 marks=3
By considering the four possible combinations of truth values, show that "not (A iff B)" and "A iff (not B)" are logically equivalent, and that "(not A) iff (not B)" is not equivalent to them.
--- markscheme
- M1 Considers all four combinations of truth values of A and B.
- A1 Shows "not (A iff B)" and "A iff not B" are each true exactly when A and B differ (A true B false, A false B true) and false otherwise.
- B1 Shows "(not A) iff (not B)" is true when A and B agree, so it differs from the others in every row (for example, both true).
--- model
A true, B true: A iff B is true, so not (A iff B) is false; A iff not B is "true iff false", false; not A iff not B is "false iff false", true.
A true, B false: not (A iff B) is true; A iff not B is "true iff true", true; not A iff not B is "false iff true", false.
A false, B true: not (A iff B) is true; A iff not B is "false iff false", true; not A iff not B is "true iff false", false.
A false, B false: not (A iff B) is false; A iff not B is "false iff true", false; not A iff not B is "true iff true", true.
The first two agree in all four rows, so they are equivalent. The third disagrees with them in every row (it is equivalent to A iff B), so it is not equivalent to them.
--- explanation
Two statements agree exactly when their negations agree, which is why negating both sides of an iff changes nothing.
:::

::: q numeric d1 id=ncs-27 sec=4 kind=detail answer=10 tol=0
In Worked example 2, for how many integers $n$ with $1 \le n \le 30$ is the statement "$n$ is even or $n$ is a multiple of 3" false?
--- explanation
The negation is "$n$ is odd and not a multiple of 3", which holds for 1, 5, 7, 11, 13, 17, 19, 23, 25 and 29: **10** integers.
:::
