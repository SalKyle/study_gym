---
id: tmua.paper-2-the-logic-of-arguments.not-and-or-inclusive-or
title: Not, and, or (inclusive or)
version: 1
updated: 2026-12-27
minutes: 95
---
# Objectives
- Give the exact truth conditions of **not A**, **A and B** and **A or B**, and use them to find the truth value of any compound statement.
- Explain why mathematical "or" is **inclusive**, distinguish it from exclusive "or", and translate everyday English phrases ("but", "neither ... nor", "not both", "exactly one", "unless") into not, and, or.
- Negate simple mathematical sentences correctly, including inequalities and sentences where the domain matters.
- Picture not, and, or as complement, intersection and union of truth sets, and use the picture to solve inequalities and counting problems.
- Use brackets correctly, build a truth table to test whether two compound statements are equivalent, and state the two rules for negating "and" and "or".
- Recognise the TMUA question types built on the three connectives and have a method for each.

# Prerequisites
- True, false and statements: what a statement is, open sentences, truth sets and the domain of a variable.
- Solving linear and quadratic inequalities and writing solution sets as intervals.
- Basic counting of multiples in a range (how many multiples of 7 lie between 1 and 100).

# Why the three connectives matter
A statement on its own is an atom. Real mathematical claims are molecules: "$n$ is even **and** $n$ is greater than 10", "$x < -2$ **or** $x > 3$", "the triangle is **not** isosceles". The three words **not**, **and** and **or** are called **logical connectives** (or logical operators), because they connect statements to make new, compound statements. The TMUA specification lists them in Arg1, straight after "true and false", and it adds one word in brackets that this whole lesson turns on: *or (inclusive)*.

There is a remarkable fact hiding here. The truth value of a compound statement built with these connectives depends **only** on the truth values of its parts, never on what the parts are about. "29 is prime and 15 is odd" is true for the same reason as "Paris is in France and water is wet": both parts are true. This is what makes logic a calculation rather than a matter of opinion. Once you know the rule for each connective, you can work out the truth value of any compound statement mechanically, however long it is.

These three connectives are also the foundation of everything that follows in Paper 2. "If A then B" is equivalent to "(not A) or B". "A if and only if B" is equivalent to "(A and B) or (not A and not B)". Negating any statement, the subject of Arg4, comes down to knowing how "not" interacts with "and" and "or". And outside the TMUA, these same three operations are the gates in every digital circuit (NOT, AND, OR), the Boolean operators in every programming language, and the basis of the search filters on every database. If you are aiming at Computer Science, this lesson is the first page of your degree.

The danger, as with "if", is English. Everyday "or" usually means "one or the other but not both" ("tea or coffee?"). Everyday "not" is often used to mean "the opposite" ("not hot" heard as "cold"). Mathematical usage is stricter, and TMUA questions are written to catch anyone who carries the everyday meanings across.

Pause and predict: is the statement *"$3 \le 3$"* true or false? Write down your answer and your reason before reading on. (The answer is in the section on "or".)

# Not: negation
The **negation** of a statement A is the statement **not A**. It is true exactly when A is false, and false exactly when A is true.

| A | not A |
|---|---|
| T | F |
| F | T |

Some examples:

- A: "29 is prime" (true). Not A: "29 is not prime" (false).
- A: "$2^{10} < 1000$" (false, since $2^{10} = 1024$). Not A: "$2^{10} \ge 1000$" (true).
- A: "every prime is odd" (false). Not A: "not every prime is odd", or equivalently "there is a prime that is not odd" (true: 2).

Two facts about negation are used constantly.

**Exactly one of A and not A is true.** This combines the two ground rules from the previous lesson: the excluded middle (at least one is true) and non-contradiction (not both). So if you want to show that A is false, it is enough to show that not A is true, and vice versa. This is the logic behind every disproof.

**Double negation cancels.** "Not (not A)" has the same truth value as A: two flips bring you back. A statement such as "it is not the case that 91 is not composite" is just "91 is composite" (true, since $91 = 7 \times 13$). When a TMUA option contains two or more negations, remove them in pairs before thinking.

The **scope** of "not" matters. In the TMUA's convention, as in the *Notes on Logic and Proof*, "not" applies only to the statement immediately after it unless brackets (or careful wording) extend it. So "not A and B" means "(not A) and B", not "not (A and B)". These two are different statements: the first says A is false and B is true; the second says that A and B are not both true. In English the difference is usually carried by wording: "Ann is not coming, and Bob is coming" versus "it is not the case that Ann and Bob are both coming". Get into the habit of writing brackets in your rough working whenever a negation sits next to another connective.

# Negating mathematical sentences correctly
Writing the negation of a mathematical sentence is a skill in its own right, and it is where the first easy marks are lost. The rule is simple: **the negation must be true in exactly the situations where the original is false.** Nothing more, nothing less. Three families of sentence cause most of the trouble.

**Inequalities.** The negation of "$x > 3$" is **not** "$x < 3$". The value $x = 3$ makes "$x > 3$" false, so it must make the negation true, and "$x < 3$" is false at 3. The correct negation is "$x \le 3$". In general, for real numbers:

| Statement | Negation |
|---|---|
| $x > a$ | $x \le a$ |
| $x \ge a$ | $x < a$ |
| $x < a$ | $x \ge a$ |
| $x \le a$ | $x > a$ |
| $x = a$ | $x \ne a$ |

The negation always includes the boundary point that the original excluded, or excludes the one it included. The two truth sets fit together exactly, with no gap and no overlap, like two halves of a broken stick.

**"Not" versus "the opposite".** The negation of "$x$ is positive" is "$x$ is not positive", which means "$x \le 0$", not "$x$ is negative". Zero is neither positive nor negative, so it belongs to the negation. Similarly, the negation of "the triangle is acute-angled" is not "the triangle is obtuse-angled": a right-angled triangle is neither, and it belongs to the negation. Whenever there is a third possibility (zero, right angles, equality, a draw), the opposite is **stronger** than the negation. Students who write the opposite instead of the negation leave out exactly the boundary case, and TMUA options are written to exploit it.

**The domain decides what "not" leaves.** Over the integers, every integer is either even or odd, so "$n$ is not even" is equivalent to "$n$ is odd". Over the real numbers, "$x$ is not an even integer" is true for $x = 2.5$, which is not odd either. The negation is always relative to the domain: not A is true for every object in the domain that fails A. If the domain changes, so does what "not" leaves behind. Similarly, over the positive integers the negation of "$n > 1$" is "$n = 1$", while over the reals it is "$x \le 1$".

A neat check for any negation you write: pick a value on each side of the boundary and the boundary itself, and confirm that exactly one of the original and your negation is true at each. If both are false at some value (as happens with $x > 3$ and $x < 3$ at $x = 3$), you have written something stronger than the negation.

# And: conjunction
The statement **A and B** (the **conjunction** of A and B) is true exactly when **both** A and B are true. If either one is false, or both are, the conjunction is false.

| A | B | A and B |
|---|---|---|
| T | T | T |
| T | F | F |
| F | T | F |
| F | F | F |

So "21 is divisible by 3 and 21 is divisible by 7" is true, while "21 is divisible by 3 and 21 is divisible by 6" is false, because the second part fails. A single false part is enough to make a conjunction false.

The order does not matter: "A and B" has the same truth value as "B and A" (and is **commutative**). Nor does grouping: "(A and B) and C" has the same truth value as "A and (B and C)" (it is **associative**), so we can write "A and B and C" without brackets. It is true exactly when **all three** parts are true. The same holds for any number of parts: a long conjunction is a list of requirements, and one failure sinks it.

In English, many words other than "and" express a conjunction:

- **"but"**: "7 is prime but 9 is not" means "7 is prime and 9 is not prime". The word "but" signals contrast or surprise, which logic ignores.
- **"although", "whereas", "yet", "while"** (in the sense of "whereas") are logically the same as "and".
- **"both ... and ..."** is "and" with emphasis.
- **A double inequality** such as "$1 < x < 4$" is shorthand for "$1 < x$ and $x < 4$". This is one of the most important uses of "and" in the whole of mathematics, and it explains why a double inequality like "$3 < x < -2$" is not a sensible way of writing anything: it says "$x > 3$ and $x < -2$", which is never true.

One warning: not every English "and" joins two statements. "Ann and Bob are married" usually means they are married to each other, which is not "Ann is married and Bob is married". "2 and 3 are coprime" means the pair is coprime, not "2 is coprime and 3 is coprime" (which is meaningless). Before applying the truth table, check that "and" really joins two complete statements.

# Or: the inclusive or
The statement **A or B** (the **disjunction** of A and B) is true exactly when **at least one** of A and B is true. In particular, it is true when both are true. It is false only when both A and B are false.

| A | B | A or B |
|---|---|---|
| T | T | **T** |
| T | F | T |
| F | T | T |
| F | F | F |

The first row is the one that matters. In mathematics, "or" is **inclusive**: it includes the case where both parts hold. "21 is divisible by 3 or 21 is divisible by 7" is **true**, even though both parts are true. If you ever feel the urge to call that statement false "because it's both", that is the everyday exclusive meaning sneaking in.

Now return to the prediction. "$3 \le 3$" is shorthand for "$3 < 3$ or $3 = 3$". The first part is false and the second is true, so the disjunction is **true**. The symbol $\le$ is an "or" in disguise, and it is the inclusive "or": "$2 \le 3$" is also true, because $2 < 3$, even though $2 \ne 3$.

Why does mathematics choose the inclusive meaning? Here are three reasons, any one of which would be enough.

**Reason 1: it is what solving equations needs.** If $(x - 2)(x - 5) = 0$ then $x - 2 = 0$ or $x - 5 = 0$. That rule ("if a product is zero, at least one factor is zero") must allow both factors to be zero, as happens for $(x - 3)^2 = 0$, where $x - 3 = 0$ "or" $x - 3 = 0$, both at once. With an exclusive "or", the rule would be false in exactly that case.

**Reason 2: it matches the union of sets.** "$x$ is in $P$ or $x$ is in $Q$" describes the union $P \cup Q$, which includes the overlap. Every probability formula with "or", such as $P(A \cup B) = P(A) + P(B) - P(A \cap B)$, uses the inclusive meaning.

**Reason 3: it makes "or" the partner of "and" under negation.** "Not (A or B)" turns out to be "(not A) and (not B)", a clean rule that you will meet in a moment. With exclusive "or", there is no such simple rule.

A good way to read "A or B" aloud, if you want to stay safe, is **"A or B or both"**, or **"at least one of A and B"**.

Like "and", "or" is commutative and associative, so "A or B or C" needs no brackets: it is true exactly when **at least one** of the three parts is true, and false only when all three are false.

::: viz truthtable vars=A,B quiz=yes | Fill in all four columns from the rules, then press Check. Compare the last two columns: they differ in exactly one row, the row where A and B are both true.
not A
A and B
A or B
A xor B
:::

# Exclusive or, and other English patterns
The everyday "either A or B, but not both" is called **exclusive or**, sometimes written **xor**. It is true when **exactly one** of A and B is true. In the table above, "A xor B" agrees with "A or B" except in the top row, where both parts are true: there "A or B" is true and "A xor B" is false.

Exclusive or is not one of the TMUA's basic connectives, but it can be built from them in two natural ways, and both are worth knowing:

$$\text{A xor B} \;\equiv\; (\text{A or B}) \text{ and not (A and B)} \;\equiv\; (\text{A and not B}) \text{ or } (\text{not A and B}).$$

The first reads "at least one, but not both". The second reads "A without B, or B without A". You can check both against the truth table: each is true in exactly the two middle rows.

Whenever a TMUA question means exclusive or, it will say so explicitly, with words like "exactly one of", "either ... or ..., but not both", or "one and only one". Otherwise, "or" means inclusive or. Do not assume exclusivity because the situation makes "both" seem unlikely.

Here is a translation table for the English phrases that appear in Paper 2. Learn it; it saves time and marks.

| English | Logic | True when |
|---|---|---|
| A but B | A and B | both true |
| neither A nor B | (not A) and (not B) | both false |
| not both A and B | not (A and B) | at most one true |
| at least one of A, B | A or B | one or both true |
| exactly one of A, B | A xor B | one true, one false |
| A unless B | A or B | at least one true |
| either A or B (in mathematics) | A or B | one or both true |

Two entries deserve comment.

**"Neither A nor B" versus "not both A and B".** These are different, and the difference is the heart of the next lesson. "Neither" says *both* fail. "Not both" says *at least one* fails. "Neither 4 nor 6 is prime" is true. "4 and 9 are not both prime" is also true, as is "4 and 7 are not both prime", but "neither 4 nor 7 is prime" is false, since 7 is prime.

**"Unless".** In mathematical logic, "A unless B" is taken to mean "if not B, then A", which is equivalent to "A or B": the only situation it rules out is A false with B false. For example, "the number $n$ is odd unless $n$ is divisible by 2" is "$n$ is odd or $n$ is divisible by 2", which is true for every integer. Or take "you will fail unless you revise": it is "you fail or you revise", and the only person who proves it wrong is someone who does not revise and still does not fail. Everyday "unless" often carries an extra suggestion that A fails when B holds (that revising guarantees a pass), but logically that is not part of the statement, just as "or" does not exclude "both". If a TMUA question uses "unless", translating it to "A or B" is the safe move.

# The set picture: complement, intersection, union
For open sentences, each connective corresponds to an operation on truth sets. Let $P$ be the truth set of A and $Q$ the truth set of B (both inside the domain $U$). Then:

- the truth set of **not A** is the **complement** of $P$: everything in $U$ outside $P$;
- the truth set of **A and B** is the **intersection** $P \cap Q$: everything in both;
- the truth set of **A or B** is the **union** $P \cup Q$: everything in at least one, **including the overlap**.

This is exactly why the inclusive "or" is the natural one: the union of two sets contains their overlap. Exclusive or corresponds to the **symmetric difference**: the union with the overlap removed.

::: viz venn | The circles are the truth sets of A and B. Tap the presets to see "not A", "A and B", "A or B" and "A xor B" as regions. Then clear the shading, shade "neither A nor B" yourself, and press Check.
A: truth set of A
B: truth set of B
check: not A and not B
preset: not A | not A
preset: A and B | A and B
preset: A or B | A or B (inclusive)
preset: A xor B | A xor B (exclusive)
:::

The picture turns counting questions into arithmetic. How many integers from 1 to 100 are divisible by 3 or by 5? Let A be "divisible by 3" and B be "divisible by 5". There are $\lfloor 100/3 \rfloor = 33$ multiples of 3 and $\lfloor 100/5 \rfloor = 20$ multiples of 5. If we simply add, we count the overlap twice, and the overlap is "divisible by 3 and by 5", which means divisible by 15: there are $\lfloor 100/15 \rfloor = 6$ of those. So

$$|A \text{ or } B| = 33 + 20 - 6 = 47.$$

This is the **inclusion-exclusion** principle, and it is the inclusive "or" in numerical form. The other connectives follow from the same picture:

- "divisible by 3 and by 5": 6;
- "divisible by exactly one of 3 and 5" (exclusive or): $47 - 6 = 41$;
- "divisible by neither 3 nor 5": $100 - 47 = 53$.

Pause and predict: how many integers from 1 to 60 are even but not multiples of 3? ("But" means "and".) Work it out before reading on. (There are 30 even numbers, of which the multiples of 6, ten of them, are also multiples of 3. So $30 - 10 = 20$.)

# Brackets, scope and three statements
With three or more statements, **brackets change meaning**. Compare

$$\text{A and (B or C)} \qquad\text{with}\qquad \text{(A and B) or C}.$$

Take A false, B false, C true. The first is "false and (false or true)" = "false and true" = **false**. The second is "(false and false) or true" = "false or true" = **true**. So the two statements are not equivalent, and English sentences that blur the grouping ("Sam takes maths and physics or chemistry") are genuinely ambiguous. In mathematics, the grouping must always be clear.

There are, however, rules that let you rearrange brackets correctly. The two **distributive laws** say:

$$\text{A and (B or C)} \;\equiv\; \text{(A and B) or (A and C)},$$
$$\text{A or (B and C)} \;\equiv\; \text{(A or B) and (A or C)}.$$

The first is just like multiplying out a bracket in algebra: $a(b + c) = ab + ac$, with "and" playing the role of multiplication and "or" of addition. The second has no algebraic analogue (it would say $a + bc = (a + b)(a + c)$, which is false for numbers), and that is one reason logic is not quite the same as arithmetic. Both laws are easy to check with a truth table, which is exactly what the next visual asks you to do.

::: viz truthtable vars=A,B,C | Compare columns. Columns 1 and 2 agree in every row (the distributive law), but column 3 differs from column 1 in two rows. Find those rows: in both, A is false and C is true.
A and (B or C)
(A and B) or (A and C)
(A and B) or C
:::

Why does the distributive law hold? Read it in words. "A and (B or C)" says: A holds, and at least one of B, C holds. Split on which one: either A and B both hold, or A and C both hold (or both, which the inclusive "or" allows). That is "(A and B) or (A and C)". The same reasoning, done case by case, is exactly how you would prove it without a table.

# Truth tables as a method
A **truth table** lists every possible combination of truth values for the basic statements, and computes the truth value of a compound statement in each. With $n$ basic statements there are $2^n$ rows, because each statement independently has two possible values: 2 rows for one statement, 4 for two, 8 for three, 16 for four.

To build one reliably:

1. List the basic statements as columns, and fill in all $2^n$ combinations systematically. (A standard pattern: the first column alternates in blocks of half the rows, the next in blocks of a quarter, and so on, down to the last column alternating T, F, T, F.)
2. Add a column for each intermediate piece, working from the inside of the brackets outwards.
3. The final column gives the truth value of the whole statement in every possible situation.

Truth tables answer three kinds of question.

- **Equivalence.** Two compound statements are **logically equivalent** if their final columns are identical. This is the definition from the previous lesson, made concrete: same truth value in every possible situation.
- **Tautology.** A statement that is true in every row, such as "A or not A", is a **tautology**. It is true whatever the facts are.
- **Contradiction.** A statement that is false in every row, such as "A and not A", is a **contradiction**.

The TMUA specification says you will not be asked to complete a formal truth table, and that is true. But you will be asked whether two statements are equivalent, whether a statement must be true, and which of several statements is the negation of another, and the fastest reliable way to settle those in the margin is often to sketch the relevant rows. Better still, you only need the rows that matter: to show two statements are **not** equivalent, one row where they differ is enough (just as one counterexample disproves a "for all"). To show they **are** equivalent, you need every row, or an argument.

A truth table also gives a quick way to **count** possibilities. How many of the 8 rows make "A or B or C" false? Only one: all three false. So it is true in 7 rows. How many make "exactly one of A, B, C true"? Choose which one is true: 3 rows. These counts are useful in probability too, when each basic statement is an independent event.

# A first look at negating "and" and "or"
How do you negate a compound statement? The next lesson treats this in full, because it is examined directly under Arg4, but the two key rules come straight from the truth tables you have just built, so they belong here too.

**Negating "and".** "A and B" is false exactly when at least one part is false. So

$$\text{not (A and B)} \;\equiv\; \text{(not A) or (not B)}.$$

**Negating "or".** "A or B" is false exactly when both parts are false. So

$$\text{not (A or B)} \;\equiv\; \text{(not A) and (not B)}.$$

These are called **De Morgan's laws**, after the nineteenth-century London mathematician Augustus De Morgan, although the *Notes on Logic and Proof* state them without the name. In words: **negating swaps "and" with "or", and negates each part.**

Check with an example. A: "$n$ is even", B: "$n$ is prime". Then "$n$ is even and prime" is true only for $n = 2$. Its negation, "$n$ is not even or $n$ is not prime" (equivalently "$n$ is odd or composite or 1", over the positive integers), must be true for every other $n$, and it is. The tempting wrong answer, "$n$ is not even and not prime", fails at $n = 4$: the original statement is false there (4 is not prime), so the true negation must be true at 4, but "not even and not prime" is false at 4 because 4 is even.

The pattern matches the English table: "not both" is "at least one fails" (De Morgan for "and"), and "neither ... nor" is "not (A or B)" (De Morgan for "or"). In the set picture, the complement of an intersection is the union of the complements, and the complement of a union is the intersection of the complements. Shade them in the Venn diagram above and you will see it.

# Connectives with variables: compound conditions
In Paper 1 as well as Paper 2, the connectives appear most often inside conditions on a variable, where they describe solution sets. Each connective has a clear effect on intervals:

- **and** narrows: the solution set is the overlap (intersection) of the separate solution sets;
- **or** widens: the solution set is the combination (union);
- **not** takes the complement within the domain.

The classic example is a quadratic inequality. Solve $x^2 - x - 6 > 0$. Factorise: $(x - 3)(x + 2) > 0$. A product of two factors is positive when both are positive ($x > 3$) **or** both are negative ($x < -2$). So the solution set is

$$x < -2 \quad\text{or}\quad x > 3.$$

This must be written with "or" (or as the union $(-\infty, -2) \cup (3, \infty)$). Writing "$3 < x < -2$" or "$x < -2$ and $x > 3$" describes the empty set and loses the marks. Conversely, the solution of $x^2 - x - 6 < 0$ is "$x > -2$ and $x < 3$", which can be written as the double inequality $-2 < x < 3$.

::: viz numberline from=-5 to=6 int=no x=0 | A is the inequality and B is its solution written with "or". Drag x along the whole line: A and B always have the same truth value, so the "or" description is right. Now look between $-2$ and $3$, where both are false.
A: x^2 - x - 6 > 0
B: x < -2 or x > 3
:::

With several conditions, work interval by interval. Example: for which real $x$ is "$x^2 < 9$ and $x > 1$" true? The first condition is $-3 < x < 3$; the second is $x > 1$; "and" means overlap, so $1 < x < 3$. For which $x$ is "$x^2 < 9$ or $x > 1$" true? "Or" means union: $-3 < x < 3$ together with $x > 1$ gives $x > -3$.

::: viz numberline from=-5 to=5 int=no x=2 | A is the compound condition "$x^2 < 9$ and $x > 1$"; B and C are its two parts. Drag x: A lights up only where B and C both do, which is the overlap $1 < x < 3$. The verdict line tests "A implies B" and never shows a counterexample, because an "and" always implies each of its parts.
A: x^2 < 9 and x > 1
B: x^2 < 9
C: x > 1
:::

A useful habit for compound conditions with a parameter: draw the number line, mark the boundaries, and shade each condition on its own row before combining. That is exactly what the visual does, and it is what you should do on scrap paper in the exam.

# How TMUA tests this, and a method for each type
**Type 1: truth value of a compound statement.** Several options, each built from simpler statements with not, and, or. Method: decide each atomic statement first, write T or F above it, then apply the rules from the inside of any brackets outwards. "And" needs all parts true; "or" needs at least one; "not" flips.

**Type 2: correct negation.** "Which of the following is the negation of ...?" Method: for a simple sentence, make sure your negation includes exactly the cases the original excludes (watch boundaries and third possibilities). For a compound sentence, apply De Morgan: swap "and" and "or" and negate each part. Expect wrong options that negate only one part, or keep the connective unchanged.

**Type 3: equivalence and "must be true".** Method: to show two statements are not equivalent, find one situation (one row) where they differ. To decide whether a statement must follow from given facts, list the situations consistent with the facts and check the statement in each.

**Type 4: solution sets.** Method: solve each condition, draw the intervals, then intersect for "and" and unite for "or". State the final answer with the correct connective.

**Type 5: counting with connectives.** "How many integers ... are divisible by 4 or 6?" Method: count each set, subtract the overlap (inclusion-exclusion), and translate "neither", "exactly one" and "but not" into the right region of the Venn diagram.

**Type 6: logic puzzles.** Several people make compound statements, often with a constraint like "exactly one is lying". Method: consider cases (who is lying, or who did it), and for each case compute the truth value of every statement. Keep only consistent cases.

Across all six, the master habit is to **translate English into not, and, or before you reason**, and to read every "or" as "or both" unless the question explicitly says otherwise.

# Worked examples
::: example d1 | Truth values of compound statements
Decide whether each statement is true or false.

(a) 15 is odd and 15 is prime.
(b) 15 is odd or 15 is prime.
(c) 15 is not prime or 15 is even.
(d) It is not the case that 15 is odd and 15 is even.
(e) $7 \ge 7$.
--- solution
Atomic facts: "15 is odd" is T; "15 is prime" is F (since $15 = 3 \times 5$); "15 is even" is F.

(a) T and F = **false**. A conjunction needs both parts.

(b) T or F = **true**. A disjunction needs at least one.

(c) (not F) or F = T or F = **true**.

(d) The bracket "15 is odd and 15 is even" is T and F = F, so its negation is **true**. (Read carefully: "not" here applies to the whole conjunction, as the phrase "it is not the case that" signals.)

(e) "$7 \ge 7$" means "$7 > 7$ or $7 = 7$", which is F or T = **true**.

Part (e) is the one most often answered wrongly: $\ge$ is an inclusive "or".
:::

::: example d2 | Negations and the boundary
Write down the negation of each statement, in a form without the word "not". In (a) and (b), $x$ is a fixed real number; in (c), $n$ is a fixed integer.

(a) $x > 5$.
(b) $-1 < x \le 4$.
(c) $n$ is even and $n > 10$.
(d) Explain why "$x < 5$" is not the negation in (a).
--- solution
(a) $x \le 5$.

(b) The statement is "$-1 < x$ and $x \le 4$". Its negation, by De Morgan, is "not ($-1 < x$) or not ($x \le 4$)", that is, **$x \le -1$ or $x > 4$**. Note the connective changes from "and" to "or", and each boundary swaps from included to excluded or vice versa.

(c) By De Morgan: "$n$ is not even or $n \le 10$". Over the integers, "not even" is "odd", so the negation is **$n$ is odd or $n \le 10$**. Check with $n = 12$: original true (12 is even and greater than 10), negation false (12 is not odd and not $\le 10$). Check with $n = 4$: original false, negation true. Good.

(d) At $x = 5$ both "$x > 5$" and "$x < 5$" are false. A statement and its negation must have opposite truth values in every case, so "$x < 5$" cannot be the negation. It is the *opposite*, which is stronger: it leaves out the boundary.
:::

::: example d2 | Counting with or, and, xor
How many integers $n$ with $1 \le n \le 200$ satisfy each condition?

(a) $n$ is divisible by 4 or by 6.
(b) $n$ is divisible by exactly one of 4 and 6.
(c) $n$ is divisible by neither 4 nor 6.
--- solution
Let A be "divisible by 4" and B be "divisible by 6". Then $|A| = \lfloor 200/4 \rfloor = 50$ and $|B| = \lfloor 200/6 \rfloor = 33$.

The overlap "A and B" means divisible by both 4 and 6, which is divisible by their **lowest common multiple**, 12 (not by $4 \times 6 = 24$). So $|A \text{ and } B| = \lfloor 200/12 \rfloor = 16$.

(a) Inclusive or, by inclusion-exclusion: $50 + 33 - 16 = $ **67**.

(b) Exactly one means the union without the overlap: $67 - 16 = $ **51**.

(c) Neither is the complement of the union: $200 - 67 = $ **133**.

The classic error is to use 24 for the overlap, which would count only 8 numbers in "both" and give 75 for (a). Numbers such as 12, 36 and 60 are divisible by both 4 and 6 but not by 24.
:::

::: example d3 | Who ate the cake?
Exactly one of Ali, Ben and Cara ate the cake. Each makes one statement:

- Ali: "I didn't eat it and Ben didn't eat it."
- Ben: "Cara ate it or Ali ate it."
- Cara: "Ben ate it."

Exactly one of the three statements is false. Who ate the cake, and who made the false statement?
--- solution
Consider each possible culprit and compute the truth value of each statement.

**If Ali ate it.** Ali's statement: "not Ali and not Ben" is F and T = **F**. Ben's: "Cara or Ali" is F or T = **T**. Cara's: "Ben" is **F**. Two false statements, which contradicts "exactly one is false".

**If Ben ate it.** Ali: "not Ali and not Ben" is T and F = **F**. Ben: "Cara or Ali" is F or F = **F**. Cara: "Ben" is **T**. Two false statements: contradiction.

**If Cara ate it.** Ali: T and T = **T**. Ben: T or F = **T**. Cara: **F**. Exactly one false statement: consistent.

So **Cara ate the cake, and Cara made the false statement.**

Notice how each compound statement was evaluated mechanically from the truth values of its parts. Ben's statement is true in the Cara case even though Ali did not eat it: "or" needs only one part.
:::

::: example d3 | A parameter and two connectives
Let $k$ be a real number.

(a) Find all values of $k$ for which the statement "for every real $x$, $x > k$ or $x < 1$" is true.
(b) Find all values of $k$ for which the statement "there exists a real $x$ with $x > k$ and $x < 1$" is true.
(c) Explain the connection between your answers.
--- solution
(a) The statement fails if some $x$ makes both parts false, that is, some $x$ with $x \le k$ **and** $x \ge 1$. Such an $x$ exists exactly when $1 \le k$ (take $x = 1$, or any $x$ in $[1, k]$). So the statement is true exactly when **$k < 1$**. Check: if $k < 1$, every real $x$ is either $< 1$ or $\ge 1 > k$, so one part always holds. At $k = 1$, the value $x = 1$ is a counterexample: $1 > 1$ is false and $1 < 1$ is false.

(b) We need the interval $(k, 1)$ to be non-empty, which happens exactly when **$k < 1$**.

(c) The answers agree, and that is no accident. Both statements are about the same two sets, the rays $R_1 = (k, \infty)$ (where "$x > k$" holds) and $R_2 = (-\infty, 1)$ (where "$x < 1$" holds). Statement (a), with "or", says that the **union** $R_1 \cup R_2$ is the whole real line. Statement (b), with "and", says that the **intersection** $R_1 \cap R_2$ is non-empty. For two rays pointing towards each other, these happen together: if they overlap, every point is in one or the other; if they do not overlap ($k \ge 1$), the point $1$ lies in neither (it is not greater than $k$ and not less than 1), so they leave a gap. So "or covers everything" and "and is possible" are both equivalent to $k < 1$.

The boundary $k = 1$ is where a careless answer goes wrong: at $k = 1$ the rays $(1, \infty)$ and $(-\infty, 1)$ just miss the point 1, so both statements are false.
:::

::: stretch | How many connectives are there?
(a) Show that "A xor B" can be written using only not, and, or.
(b) Show that "A or B" can be written using only not and and. Deduce that every compound statement built from not, and, or can be rewritten using only not and and.
(c) The connective **nand** is defined by "A nand B" $\equiv$ "not (A and B)". Show that "not A", "A and B" and "A or B" can each be written using nand alone.
(d) A two-input connective is determined by its truth table, which has 4 rows. How many different two-input connectives are there? Why does (c) mean that every one of them can be built from nand alone?
--- solution
(a) "A xor B" $\equiv$ "(A or B) and not (A and B)": true when at least one is true but not both. Equivalently "(A and not B) or (not A and B)". Both match the xor column (F, T, T, F reading the rows TT, TF, FT, FF).

(b) By De Morgan, "not (A or B)" $\equiv$ "(not A) and (not B)". Negate both sides and cancel the double negation:

$$\text{A or B} \;\equiv\; \text{not ((not A) and (not B))}.$$

So every "or" in a compound statement can be replaced by an expression using only "not" and "and". Doing this to every "or" leaves a statement built from not and and alone.

(c) Using a truth table, or reasoning directly:

- "A nand A" $\equiv$ "not (A and A)" $\equiv$ "not A". So **not A $\equiv$ A nand A**.
- "A and B" $\equiv$ "not (A nand B)" $\equiv$ **(A nand B) nand (A nand B)**, using the previous line with "A nand B" in place of A.
- "A or B" $\equiv$ "not ((not A) and (not B))" $\equiv$ "(not A) nand (not B)" $\equiv$ **(A nand A) nand (B nand B)**.

(d) The output column has 4 entries, each T or F, so there are $2^4 = 16$ possible columns, hence **16** two-input connectives (including trivial ones such as "always true" and "just A"). Every truth table can be written using not, and, or: for each row where the output is T, write the "and" of the basic statements (negated where they are F in that row), then join these with "or". (If no row is T, use "A and not A".) By (c), each of not, and, or can be replaced by nand alone, so every one of the 16 connectives can be built from nand alone.

This is why a computer can be built entirely from one kind of logic gate: NAND gates are **functionally complete**. A computer search over all assignments confirms each identity in (a) to (c).
:::

# Common mistakes
- Reading "or" as exclusive and calling "A or B" false when both parts are true.
- Calling "$3 \le 3$" false. The symbol $\le$ means "less than or equal to", an inclusive "or".
- Writing the opposite instead of the negation: "$x < 3$" for the negation of "$x > 3$", or "negative" for the negation of "positive". Both leave out a boundary case.
- Ignoring scope: treating "not A and B" as "not (A and B)", or the reverse.
- Negating "A and B" as "not A and not B". The correct negation is "not A or not B".
- Writing an "or" solution set as a double inequality, such as "$3 < x < -2$", which describes the empty set.
- Using the product instead of the lowest common multiple when counting numbers divisible by both of two numbers.
- Assuming "unless" or "either ... or" means exclusive or in a mathematical statement.
- Forgetting that "and" in English sometimes does not join two statements ("2 and 3 are coprime").

# Exam technique
- Translate every English connective into not, and, or before reasoning, using the translation table. Write it in the margin.
- Read every "or" as "or both" unless the question explicitly says "but not both" or "exactly one".
- Evaluate compound statements from the inside out: atoms first, then brackets, then the outer connective.
- To check a negation, test the boundary value and one value on each side. At each, exactly one of the statement and your negation must be true.
- When negating a compound statement, swap "and" with "or" and negate every part. Wrong options usually change only one of these.
- For solution sets, draw a number line with one row per condition, then intersect ("and") or unite ("or").
- In counting questions, draw a two-circle Venn diagram and fill the overlap first.
- No negative marking: if you are stuck, eliminate options that fail one quick test and choose among the rest.

# Board notes
- TMUA: Arg1 lists "and, or (inclusive), not". The specification says you will not be asked to use symbols such as $\land$, $\lor$, $\lnot$ or to complete formal truth tables, but negating compound statements (Arg4) assumes you know De Morgan's laws.
- A level Mathematics (AQA 7357, Edexcel 9MA0, OCR H240): the connectives appear in set notation (union, intersection, complement) in probability, and in writing solution sets of inequalities using "or" or set notation. Mark schemes do not accept "$3 < x < -2$" for a union.
- OCR Computer Science H446 (Section 1.4.3, Boolean algebra): the same connectives appear as NOT, AND, OR and XOR, with symbols $\lnot$, $\land$, $\lor$, $\veebar$, truth tables, De Morgan's laws and the distributive laws. The ideas are identical; only the notation differs.
- Cambridge Part IA Discrete Mathematics and Digital Electronics: propositional connectives and truth tables are the starting point of both courses, and functional completeness of NAND appears in digital logic.

# Connections
- True, false and statements: the atoms that connectives combine, and the truth sets used in the set picture.
- Negating compound statements: the next lesson, a full treatment of De Morgan's laws and negations of longer statements.
- If A then B: equivalent to "(not A) or B", so everything about implication rests on not and or.
- A if and only if B: equivalent to "(A and B) or (not A and not B)", the negation of xor.
- Probability: "or" is union, "and" is intersection, and inclusion-exclusion is the addition rule.
- Computer science: Boolean expressions, logic gates and SAT solvers are all built from these three connectives.

# Summary
- Not A is true exactly when A is false. Double negation cancels.
- A and B is true exactly when both are true.
- A or B is true exactly when at least one is true, including when both are (inclusive or). It is false only when both are false.
- Exclusive or ("exactly one") is (A or B) and not (A and B); questions say so explicitly when they mean it.
- Negation must include exactly the cases the original excludes; watch boundaries and third possibilities.
- In sets: not is complement, and is intersection, or is union. Counting "or" uses inclusion-exclusion.
- Brackets matter; the distributive laws let you rearrange them correctly.
- Not (A and B) is (not A) or (not B); not (A or B) is (not A) and (not B).

# Sources
- UAT-UK, *Notes on Logic and Proof*, sections "The negation of a statement: not", "Combining statements: and", "Combining statements: or" and "Negating compound statements"; the 2021 edition is hosted at https://maths.org/step/sites/maths.org.step/files/TMUA%20Notes%20on%20Logic%20and%20Proof%202021.pdf
- UAT-UK, *TMUA Content Specification*, Paper 2 Section 2, Arg1 and Arg4.
- Richard Hammack, *Book of Proof* (3rd edition), Chapter 2, sections 2.2 (And, Or, Not), 2.5 (Truth tables for statements) and 2.6 (Logical equivalence), free online.
- OCR A Level Computer Science H446 specification, section 1.4.3 (Boolean algebra).

# Retrieval
Q: When is "A and B" true?
A: Exactly when both A and B are true.
Q: When is "A or B" false?
A: Only when both A and B are false.
Q: Is "21 is divisible by 3 or 21 is divisible by 7" true?
A: Yes. Mathematical "or" is inclusive, so it is true when both parts are true.
Q: What is the negation of "$x > 3$" for real $x$?
A: $x \le 3$ (not $x < 3$, which leaves out the boundary).
Q: Write "A xor B" using not, and, or.
A: (A or B) and not (A and B).
Q: Translate "neither A nor B".
A: (not A) and (not B).
Q: What is the negation of "A and B"?
A: (not A) or (not B).
Q: What is the negation of "A or B"?
A: (not A) and (not B).
Q: How many rows does a truth table with 3 basic statements have?
A: $2^3 = 8$.
Q: Which set operation corresponds to "or"?
A: Union, which includes the overlap.
Q: How many integers from 1 to 100 are divisible by 3 or by 5?
A: $33 + 20 - 6 = 47$.
Q: Write the solution of $x^2 - x - 6 > 0$ correctly.
A: $x < -2$ or $x > 3$.

# Questions
::: q mcq d1 id=nao-01 sec=5
Which of the following statements is **true**?
- [ ] 12 is odd or 12 is prime.
- [x] 12 is even or 12 is divisible by 3.
- [ ] 12 is even and 12 is prime.
- [ ] 12 is not even or 12 is greater than 20.
- [ ] 12 is odd and 12 is divisible by 3.
--- explanation
"12 is even or 12 is divisible by 3" has both parts true, and inclusive "or" is true when at least one part is true, so it is true. The first has two false parts. The third and fifth are conjunctions with a false part. The fourth is F or F.
:::

::: q mcq d1 id=nao-02 sec=5 kind=detail
Is the statement "$4 \le 4$" true or false, and why?
- [x] True, because it means "$4 < 4$ or $4 = 4$", and the second part is true.
- [ ] False, because 4 is not less than 4.
- [ ] False, because "or" cannot have one false part.
- [ ] True, because it means "$4 < 4$ and $4 = 4$".
- [ ] It is not a statement.
--- explanation
The symbol $\le$ abbreviates an inclusive "or": "less than or equal to". A disjunction is true when at least one part is true. The fourth option uses "and", which would make it false.
:::

::: q mcq d1 id=nao-03 sec=3
For a real number $x$, which of the following is the negation of "$x \ge 2$"?
- [ ] $x \le 2$
- [x] $x < 2$
- [ ] $x > 2$
- [ ] $x \ne 2$
- [ ] $x \le -2$
--- explanation
"$x \ge 2$" is false exactly when $x < 2$. "$x \le 2$" is true at $x = 2$, where the original is also true, so it cannot be the negation. "$x \ne 2$" is true at $x = 3$, where the original is true.
:::

::: q mcq d2 id=nao-04 sec=3 kind=detail
For a real number $x$, which is the negation of "$x$ is positive"?
- [ ] $x$ is negative.
- [x] $x \le 0$.
- [ ] $x < 0$.
- [ ] $x$ is not negative.
- [ ] $x \ge 0$.
--- explanation
"Positive" means $x > 0$, so its negation is $x \le 0$. "Negative" (that is, $x < 0$) is the opposite, which is stronger: it leaves out $x = 0$, which is neither positive nor negative but belongs to the negation.
:::

::: q mcq d2 id=nao-05 sec=2
For statements A and B, the expression "not A and B" means, under the convention in this lesson:
- [x] (not A) and B
- [ ] not (A and B)
- [ ] (not A) and (not B)
- [ ] not (A or B)
- [ ] (not A) or B
--- explanation
"Not" applies only to the statement immediately after it unless brackets extend it. So "not A and B" is "(not A) and B": A is false and B is true. "Not (A and B)" is a different statement, true whenever at least one of A, B is false.
:::

::: q mcq d2 id=nao-06 sec=6
Which of the following is equivalent to "exactly one of A and B is true"?
- [ ] A or B
- [ ] A and B
- [x] (A or B) and not (A and B)
- [ ] not A and not B
- [ ] (A and B) or (not A and not B)
--- explanation
"At least one, but not both" is exactly one: this is exclusive or. "A or B" includes the case where both hold. The last option is true when both or neither hold, which is the opposite of exclusive or (it is "A if and only if B").
:::

::: q mcq d2 id=nao-07 sec=6 kind=detail
Which statement is equivalent to "neither A nor B"?
- [ ] not (A and B)
- [ ] (not A) or (not B)
- [x] (not A) and (not B)
- [ ] A xor B
- [ ] not A or B
--- explanation
"Neither A nor B" says both fail, which is "(not A) and (not B)", equivalently "not (A or B)". The first two options both mean "not both", which is true when exactly one holds: a weaker statement.
:::

::: q mcq d2 id=nao-08 sec=6
Which of the following is **true**?
- [ ] Neither 4 nor 7 is prime.
- [x] 4 and 7 are not both prime.
- [ ] Exactly one of 5 and 7 is prime.
- [ ] Neither 9 nor 15 is odd.
- [ ] 2 and 3 are not both prime.
--- explanation
"Not both prime" is true when at least one is not prime: 4 is not prime, so it is true. "Neither 4 nor 7 is prime" is false because 7 is prime. 5 and 7 are both prime, so "exactly one" is false. 9 and 15 are both odd. 2 and 3 are both prime, so "not both" is false.
:::

::: q mcq d2 id=nao-09 sec=4
For real $x$, the double inequality "$-2 < x \le 5$" means:
- [x] $-2 < x$ and $x \le 5$
- [ ] $-2 < x$ or $x \le 5$
- [ ] $x < -2$ or $x \ge 5$
- [ ] $x > -2$ and $x < 5$
- [ ] $-2 < x$ and $x \ge 5$
--- explanation
A double inequality abbreviates a conjunction: both inequalities hold. The "or" version would be true for every real number. The fourth option loses the endpoint 5.
:::

::: q numeric d2 id=nao-10 sec=7 answer=47 tol=0
How many integers $n$ with $1 \le n \le 100$ are divisible by 3 or by 5?
--- explanation
There are 33 multiples of 3 and 20 of 5. Those divisible by both are the multiples of 15, of which there are 6. Inclusion-exclusion: $33 + 20 - 6 = $ **47**. Adding without subtracting counts the overlap twice.
:::

::: q numeric d2 id=nao-11 sec=7 kind=detail answer=41 tol=0
How many integers $n$ with $1 \le n \le 100$ are divisible by **exactly one** of 3 and 5?
--- explanation
The union has 47 numbers and the overlap (multiples of 15) has 6, so exactly one: $47 - 6 = $ **41**.
:::

::: q numeric d3 id=nao-12 sec=7 answer=67 tol=0
How many integers $n$ with $1 \le n \le 200$ are divisible by 4 or by 6?
--- explanation
50 multiples of 4, 33 of 6. Divisible by both means divisible by the lowest common multiple 12: 16 numbers. So $50 + 33 - 16 = $ **67**. Using 24 instead of 12 for the overlap would give the wrong answer 75.
:::

::: q mcq d2 id=nao-13 sec=8
Which pair of statements is **not** equivalent?
- [ ] "A and (B or C)" and "(A and B) or (A and C)"
- [ ] "A or (B and C)" and "(A or B) and (A or C)"
- [x] "A and (B or C)" and "(A and B) or C"
- [ ] "A and B" and "B and A"
- [ ] "(A or B) or C" and "A or (B or C)"
--- explanation
With A false, B false and C true, "A and (B or C)" is false but "(A and B) or C" is true. The first two pairs are the distributive laws; the last two are commutativity and associativity.
:::

::: q numeric d1 id=nao-14 sec=9 kind=detail answer=16 tol=0
How many rows does a full truth table have for a compound statement built from four basic statements?
--- explanation
Each basic statement is independently true or false, so there are $2^4 = $ **16** rows.
:::

::: q numeric d2 id=nao-15 sec=9 answer=7 tol=0
In the 8-row truth table for three statements A, B, C, in how many rows is "A or B or C" true?
--- explanation
It is false only when all three are false, which is one row. So it is true in $8 - 1 = $ **7** rows.
:::

::: q mcq d2 id=nao-16 sec=10
For a particular integer $n$, which is the negation of "$n$ is even and $n$ is prime"?
- [ ] $n$ is odd and $n$ is not prime.
- [x] $n$ is odd or $n$ is not prime.
- [ ] $n$ is even or $n$ is prime.
- [ ] $n$ is odd and $n$ is prime.
- [ ] $n$ is not even and prime.
--- explanation
By De Morgan, not (A and B) is (not A) or (not B), and over the integers "not even" is "odd". The first option fails at $n = 4$: the original is false there, so the negation should be true, but "odd and not prime" is false at 4.
:::

::: q mcq d2 id=nao-17 sec=10 kind=detail
De Morgan's law for "or" states that "not (A or B)" is equivalent to:
- [ ] (not A) or (not B)
- [x] (not A) and (not B)
- [ ] not A or B
- [ ] A and B
- [ ] (not A) xor (not B)
--- explanation
"A or B" is false only when both parts are false, so its negation is "both are false": (not A) and (not B). The first option is the negation of "A and B".
:::

::: q mcq d2 id=nao-18 sec=11
What is the solution set of $x^2 - 2x - 8 \ge 0$ over the real numbers?
- [ ] $-2 \le x \le 4$
- [x] $x \le -2$ or $x \ge 4$
- [ ] $x \le -2$ and $x \ge 4$
- [ ] $4 \le x \le -2$
- [ ] $x < -2$ or $x > 4$
--- explanation
$x^2 - 2x - 8 = (x - 4)(x + 2)$, which is non-negative when both factors have the same sign or one is zero: $x \le -2$ or $x \ge 4$. The "and" version and "$4 \le x \le -2$" describe the empty set. The last option leaves out the roots, where the expression equals 0.
:::

::: q mcq d2 id=nao-19 sec=11
For which real $x$ is "$x^2 < 16$ or $x > 2$" true?
- [ ] $2 < x < 4$
- [x] $x > -4$
- [ ] $-4 < x < 4$
- [ ] All real $x$
- [ ] $x > 2$
--- explanation
$x^2 < 16$ gives $-4 < x < 4$. "Or" means union with $x > 2$, which gives $x > -4$. The first option is the intersection, which is the answer for "and". Values $x \le -4$ make both parts false, so not every real works.
:::

::: q mcq d3 id=nao-20 sec=12
Exactly one of Dev, Eli and Fay broke the window. Dev says: "Eli did it or Fay did it." Eli says: "I didn't do it and Dev didn't do it." Fay says: "I didn't do it." Exactly one of the three statements is true. Who broke the window?
- [x] Dev
- [ ] Eli
- [ ] Fay
- [ ] It could be Dev or Eli.
- [ ] The information is inconsistent.
--- explanation
Test each culprit. If Dev did it: Dev's "Eli or Fay" is F; Eli's "not Eli and not Dev" is T and F, so F; Fay's "not Fay" is T. Exactly one true: consistent. If Eli did it: Dev's is T, Eli's is F, Fay's is T. Two true: inconsistent. If Fay did it: Dev's is T, Eli's is T and T, so T, Fay's is F. Two true: inconsistent. So **Dev** broke the window. A common slip is to treat Eli's statement as true when only one of its two parts holds: a conjunction needs both.
:::

::: q written d2 id=nao-21 sec=3 marks=4
In this question $x$ is a real number.
(a) A student writes that the negation of "$1 < x < 6$" is "$x < 1$ or $x > 6$". Explain why the student is wrong, and give the correct negation.
(b) Write down the negation of "$x \le -3$ or $x > 2$", in a form without the word "not".
--- markscheme
- B1 Identifies a boundary value such as $x = 1$ (or $x = 6$) at which both the statement and the student's version are false.
- B1 Gives the correct negation $x \le 1$ or $x \ge 6$.
- M1 Applies De Morgan in (b): the negation of an "or" is the "and" of the negations.
- A1 Obtains $-3 < x \le 2$ (or "$x > -3$ and $x \le 2$").
--- model
(a) At $x = 1$, "$1 < x < 6$" is false, so its negation must be true there. But "$x < 1$ or $x > 6$" is false at $x = 1$. So the student's version is not the negation. Writing the statement as "$1 < x$ and $x < 6$" and applying De Morgan gives "$x \le 1$ or $x \ge 6$".
(b) Negating an "or" gives the "and" of the negations: "$x > -3$ and $x \le 2$", that is, $-3 < x \le 2$.
--- explanation
The student swapped the connective correctly but forgot that negating "$<$" gives "$\ge$", not "$>$". Testing the boundary values catches this immediately.
:::

::: q written d3 id=nao-22 sec=8 marks=4
(a) Show, using a truth table or otherwise, that "A or (B and C)" is equivalent to "(A or B) and (A or C)".
(b) Show that "A or (B and C)" is **not** equivalent to "(A or B) and C".
--- markscheme
- M1 Considers all 8 combinations of truth values, or argues by cases on A.
- A1 Shows the two statements agree in every case (both true whenever A is true; both equal to "B and C" when A is false).
- M1 Seeks a single assignment where the statements in (b) differ.
- A1 Gives a correct assignment, such as A true, C false (any B): the first is true, the second false.
--- model
(a) Split on A. If A is true, "A or (B and C)" is true, and "(A or B) and (A or C)" is "true and true", which is true. If A is false, "A or (B and C)" reduces to "B and C", and "(A or B) and (A or C)" reduces to "B and C" too. The two statements agree in every case, so they are equivalent.
(b) Take A true, B false, C false. Then "A or (B and C)" is true (A is true), but "(A or B) and C" is "true and false", which is false. One assignment where they differ shows they are not equivalent.
--- explanation
To prove equivalence you must cover every case; to disprove it, one row is enough. Splitting on A is often faster than writing out all 8 rows.
:::

::: q written d3 id=nao-23 sec=7 marks=5
Let $N$ be the set of integers from 1 to 300.
(a) How many elements of $N$ are divisible by 6 or by 10?
(b) How many elements of $N$ are divisible by 6 but not by 10?
(c) How many elements of $N$ are divisible by neither 6 nor 10?
--- markscheme
- B1 Counts 50 multiples of 6 and 30 multiples of 10.
- M1 Identifies the overlap as multiples of the lowest common multiple 30.
- A1 Obtains 10 in the overlap and $50 + 30 - 10 = 70$ for (a).
- A1 Obtains $50 - 10 = 40$ for (b).
- A1 Obtains $300 - 70 = 230$ for (c).
--- model
Multiples of 6: $300 / 6 = 50$. Multiples of 10: $300 / 10 = 30$. Divisible by both means divisible by $\mathrm{lcm}(6, 10) = 30$: $300 / 30 = 10$.
(a) $50 + 30 - 10 = 70$.
(b) "But" means "and": divisible by 6 and not by 10 is the multiples of 6 minus the overlap, $50 - 10 = 40$.
(c) "Neither ... nor" is the complement of the union: $300 - 70 = 230$.
--- explanation
The lowest common multiple of 6 and 10 is 30, not 60. Translating "but" to "and" and "neither ... nor" to "not (A or B)" turns each part into a region of the Venn diagram.
:::

::: q mcq d1 id=nao-24 sec=1 kind=detail
The TMUA specification lists "or" with one word in brackets. What is it, and what does it mean?
- [x] "inclusive": "A or B" is true when at least one part is true, including when both are.
- [ ] "exclusive": "A or B" is true when exactly one part is true.
- [ ] "symbolic": candidates must write "or" as $\lor$.
- [ ] "formal": candidates must complete a truth table.
- [ ] "optional": "or" is not examined.
--- explanation
Arg1 lists "and, or (inclusive), not". The specification also says candidates will not be asked to use symbols or complete formal truth tables.
:::

::: q mcq d2 id=nao-25 sec=12
A TMUA option reads: "For every integer $n$, $n$ is even or $n^2$ is odd." Which is correct?
- [x] It is true: every integer is even or odd, and odd integers have odd squares.
- [ ] It is false: $n = 2$ makes $n^2$ even.
- [ ] It is false: no integer is both even and has an odd square.
- [ ] It is true only for positive integers.
- [ ] It is not a statement.
--- explanation
For each $n$ we need at least one part true. If $n$ is even, the first part holds. If $n$ is odd, $n^2$ is odd, so the second part holds. Option 2 forgets that the first part already holds at $n = 2$. Option 3 reads "or" as needing both parts.
:::
