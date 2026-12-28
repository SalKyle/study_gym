---
id: tmua.paper-2-mathematical-proof.sophisticated-chains-of-reasoning
title: Sophisticated chains of reasoning
version: 1
updated: 2026-12-28
minutes: 120
---
# Objectives
- Recognise a Prf5 problem: a question in which no single step is hard, but the answer needs a long chain of small, correct deductions.
- Plan a chain in three ways: forwards from the facts, backwards from the goal, and from both ends until they meet.
- Use the four big problem-solving tools that TMUA chains rely on: invariants (especially parity), extremes and bounds, the pigeonhole principle, and case analysis.
- Solve truth-teller and liar puzzles by treating each statement as a condition on the speaker, and check the answer with a truth table.
- Decide which of several statements must be true, could be true, or can never be true, using a proof for "must" and a single example for "could" or "not necessarily".
- Keep a long chain under control with notation, tables, small cases and sanity checks, and finish every bound by showing it is actually reached.

# Prerequisites
- Direct proof, proof by cases, proof by contradiction and disproof by counterexample (the earlier lessons in this unit).
- Implication and its direction, and the meaning of "for all" and "there exists".
- Remainders on division, parity, factorising, and solving simple equations and inequalities.

# Why sophisticated chains matter and where they are examined
The TMUA content specification ends its list of proof skills with item **Prf5**: *"Problems requiring a sophisticated chain of reasoning to solve."* It is the only proof item that does not name a technique. Prf1 names types of proof, Prf2 asks you to deduce implications, Prf3 asks you to conjecture from small cases, and Prf4 asks you to put a proof in order. Prf5 says, in effect: here is a problem; use everything you know.

That is why these questions feel different. A typical Prf5 question has a short statement, a handful of answer options and no obvious formula. Each individual step is something a good GCSE or A level student could do: notice that a number is odd, factorise a difference of two squares, compare two cases, add up a list. What makes the question hard is that you need six or seven such steps in a row, you have to find them yourself, and one slip anywhere sends you to a tempting wrong option. The word "sophisticated" refers to the chain, not to the links.

So the skill this lesson teaches is not a new theorem. It is a way of working: how to find the first link, how to know which tool might give the next one, how to keep track of what you have proved, and how to check that the chain really reaches the answer. These are the habits of a strong problem solver, and they are exactly what admissions tutors at Cambridge, Imperial, Warwick and the other TMUA universities are looking for. A computer science degree is full of long chains: proving that an algorithm terminates, that a loop preserves an invariant, that a data structure never exceeds a bound. The tools you meet below (invariants, bounds, pigeonhole, cases) are the same tools you will use to reason about programs in your first year.

Prf5 questions appear on Paper 2 (Mathematical reasoning), usually in the second half of the paper, where the questions are longer. They also appear in disguise on Paper 1, because many of the harder pure questions are really chains of reasoning wearing a calculus or algebra costume. You have 75 minutes for 20 questions on each paper, so roughly three and three quarter minutes each. A Prf5 question can take five or six minutes, which you buy back on the quicker questions. Learning to recognise which tool a problem wants is what makes that budget possible.

Here is the overall shape of most Prf5 questions:

1. A **set-up**: some objects (numbers, people, a board, a sequence) and some rules or conditions.
2. A **question**: find a largest or smallest value, count the possibilities, decide who is telling the truth, or decide which statements must hold.
3. A **hidden key**: one observation that unlocks everything (a quantity that never changes, a pairing, a factorisation, an extreme case). Without the key, the question looks like brute force; with it, the question is a few lines.

Pause and predict: in the expression $1 + 2 + 3 + \cdots + 10$, you may change any number of the plus signs to minus signs. Can the result ever be 0? Decide before reading on, and try to say why in one sentence. (We return to this in Section 3.)

# Anatomy of a chain: forwards, backwards and meeting in the middle
A chain of reasoning is a sequence of statements, each justified by the facts you were given, standard results, or earlier statements in the chain. You met this idea formally in the lesson on ordering statements into a proof. In a Prf5 question, the difference is that nobody gives you the statements: you must generate them. There are three ways to do this, and strong solvers switch between them without thinking.

**Working forwards.** Start from what you are told and ask: what follows immediately? Write down every simple consequence: if two numbers have a product of 45 and both are positive integers, each is a factor of 45; if the mean of five numbers is 10, their sum is 50; if someone is a liar, their statement is false. Forward work is cheap and often reveals the key by accident. Its danger is drift: you can generate true facts all day without getting closer to the goal.

**Working backwards.** Start from what you want and ask: what would be enough to give me that? To show a number is odd, it would be enough to show it is a sum of an odd number and an even number. To find the largest possible value of $e$ in a sum $a + b + c + d + e = 50$, it would be enough to make the other four as small as the rules allow. Backward work keeps you aimed at the target. Its danger is that the step "it would be enough to show" must be read in the right direction: you are looking for a statement $R$ with $R \Rightarrow \text{goal}$, and when you finally write the proof, you must write it forwards.

**Meeting in the middle.** The most common pattern in a good solution is a forward chain from the facts and a backward chain from the goal that meet at a single statement in the middle. The middle statement is often the hidden key. For example, consider:

*Find all integers $x$ such that $(2x - 3)^2 = 49$.*

Backwards: the goal is a list of values of $x$. It would be enough to know the value of $2x - 3$. Forwards: a square equals 49, so the thing being squared is $7$ or $-7$. The two chains meet at the statement "$2x - 3 = 7$ or $2x - 3 = -7$", which gives $x = 5$ or $x = -2$. Notice the word "or". A careless backwards solver who "undoes" the square by taking the positive square root loses $x = -2$. When you work backwards through a step, ask whether the step can be reversed in more than one way. Squaring, taking absolute values and multiplying by something that might be zero are the usual places where possibilities hide.

The following steps show a complete meeting-in-the-middle solution to a harder question. Read each step, predict the next one, then reveal it.

::: viz steps | Find the number of ordered pairs of positive integers (m, n) with 1/m + 1/n = 1/4. Before each reveal, say whether the step is forwards (from the facts) or backwards (towards the goal).
**Goal (backwards).** Counting pairs is easy if the equation becomes "a product equals a fixed number", because then each pair of factors gives one solution. So aim for a factorised form.
--- step
**Facts (forwards).** Multiply $\tfrac1m + \tfrac1n = \tfrac14$ by $4mn$, which is non-zero: $4n + 4m = mn$, so $mn - 4m - 4n = 0$.
--- step
**The key (meeting point).** Add 16 to both sides to complete the rectangle: $mn - 4m - 4n + 16 = 16$, that is $(m - 4)(n - 4) = 16$.
--- step
**A condition you must not forget.** Both fractions are positive and add to $\tfrac14$, so each is less than $\tfrac14$, which means each of $m$ and $n$ is greater than 4. So $m - 4$ and $n - 4$ are **positive** integers.
--- step
**Count.** Positive factor pairs $(m - 4, n - 4)$ of 16: $(1, 16), (2, 8), (4, 4), (8, 2), (16, 1)$. That gives five ordered pairs $(m, n)$: $(5, 20), (6, 12), (8, 8), (12, 6), (20, 5)$.
--- step
**Sanity check.** $\tfrac16 + \tfrac1{12} = \tfrac{2 + 1}{12} = \tfrac14$. Correct. If the question had allowed any non-zero integers, negative factor pairs would add four more solutions (the pair $(-4, -4)$ is excluded because it gives $m = 0$), so read the domain carefully.
:::

The fourth step deserves emphasis. A chain is only as strong as its weakest link, and the weakest link is very often a condition that was true but was never written down. Here "$m$ and $n$ are positive" was in the question, but it has to be turned into "$m - 4 > 0$" at exactly the moment the counting needs it. Every time you transform a problem, ask which conditions must come with you.

There is a second way to see why the chain works, which is visual. The equation $(m - 4)(n - 4) = 16$ says that the point $(m - 4, n - 4)$ lies on the hyperbola $XY = 16$. Positive integer solutions are the lattice points on the branch in the first quadrant. You can count them by walking along the branch: $X = 1, 2, 4, 8, 16$, the divisors of 16. The number of solutions is the number of divisors, $5$, because 16 has $4 + 1$ divisors (it is $2^4$). For $\tfrac1m + \tfrac1n = \tfrac16$ the same method gives $(m - 6)(n - 6) = 36 = 2^2 3^2$, which has $(2 + 1)(2 + 1) = 9$ divisors, so 9 ordered pairs. This is Worked example 4.

Three questions to ask when you are stuck in a chain:

- **What have I not used yet?** Every condition in a TMUA question is there for a reason. If you have not used "distinct", "positive" or "integer", the next link probably uses it.
- **What would make this easy?** Imagine a simpler version: two numbers instead of five, a smaller board, one person instead of three. Solve that, then see which idea scales.
- **What is the extreme case?** The largest, the smallest, the first, the last, the case where everything is equal. Extreme cases often reveal the bound or the key (Section 4).

Pause and predict: if $x$ is a real number and $(x - 1)^2 = 4$, how many values can $x$ take? (Two: $x - 1 = 2$ or $x - 1 = -2$, so $x = 3$ or $x = -1$.)

# Invariants and parity
An **invariant** is a quantity that does not change when you apply the allowed moves of a problem. If a quantity is the same at the start and after every move, it must be the same at the end. So if the start and the target have different values of the invariant, the target is unreachable, however clever the moves.

This is one of the most powerful ideas in all of problem solving, and the commonest invariant in TMUA questions is **parity**: whether something is odd or even.

**Back to the pause and predict.** Take $1 + 2 + \cdots + 10 = 55$, which is odd. Changing a plus sign in front of $k$ to a minus sign changes the total by $2k$, an even number. So every possible total has the same parity as 55: odd. Zero is even. So zero can never be reached. The invariant was "the parity of the total", and the whole proof took three lines once you saw it.

**A board game.** Write the numbers $1, 2, \ldots, 10$ on a board. A move is: choose two numbers $a$ and $b$, rub them out, and write $|a - b|$. After nine moves one number remains. What can it be?

The key observation: $a + b$ and $|a - b|$ have the same parity, because they differ by $2\min(a, b)$, which is even. So when you replace $a$ and $b$ by $|a - b|$, the sum of all the numbers on the board changes by an even amount, and its parity is invariant. The starting sum is 55, which is odd. So the final number is odd. It is also at most 10, since $|a - b|$ never exceeds the larger of $a$ and $b$ (so the largest number on the board never increases) and no number is negative. So the final number is one of 1, 3, 5, 7, 9.

An invariant only gives you **impossibility**. To show that a value **is** possible you need a construction. Here is one that leaves 9: replace $10$ and $1$ by $9$; then $2, 3$ by $1$; $4, 5$ by $1$; $6, 7$ by $1$; $8, 9$ by $1$. The board now holds $9, 1, 1, 1, 1$. Replace two 1s by 0, the other two 1s by 0, the two 0s by 0, and finally $9$ and $0$ by $9$. A computer search confirms that 1, 3, 5, 7 and 9 are all reachable, and nothing else. The chain had two halves, and both are essential: an invariant to rule out, and an example to rule in.

**Colouring.** A colouring is an invariant in disguise. The classic problem: remove two opposite corners from an $8 \times 8$ chessboard. Can the remaining 62 squares be covered by 31 dominoes, each covering two adjacent squares? Colour the board in the usual way. Opposite corners have the same colour, so after removing them there are 32 squares of one colour and 30 of the other. Every domino covers one square of each colour, so 31 dominoes cover 31 of each. That does not match 32 and 30, so the tiling is impossible. The invariant: "(number of black squares covered) minus (number of white squares covered)" is zero for every domino.

**Product invariants.** Parity is not the only invariant. Write $1, 2, 3, 4, 5$ on a board, and let a move replace $a$ and $b$ by $a + b + ab$. The trick is to notice that $a + b + ab + 1 = (a + 1)(b + 1)$. So if you add 1 to every number on the board and multiply, the product does not change. At the start that product is $2 \times 3 \times 4 \times 5 \times 6 = 720$. At the end there is one number $N$, and $N + 1 = 720$. So $N = 719$, whatever order the moves are made in. This is a beautiful example of a chain in which the key step is pure algebra: spotting a factorisation.

**Invariants and monovariants.** A **monovariant** is a quantity that always moves in one direction (for example it always decreases). Monovariants prove that a process must stop: a positive integer cannot decrease for ever. In the board game above, the number of numbers on the board is a monovariant (it drops by one each move), which is why exactly nine moves happen. In computer science, a monovariant is called a **variant** or **termination measure**, and it is how you prove a loop ends.

How to find an invariant in an exam:

1. Try a few moves on a small version and write down simple quantities (sum, product, parity of the sum, number of odd numbers, difference of two counts) before and after.
2. Look for the one that does not change. Parity of a sum and a product of $(x + c)$ are the two favourites.
3. Compare the invariant at the start with the invariant at the proposed end. Different means impossible.
4. For any option you cannot rule out, look for a construction.

Pause and predict: on a board with the numbers $1, 2, \ldots, 6$, using the $|a - b|$ move, which final numbers are possible? (Sum 21 is odd, and the largest number never increases, so the answer is among 1, 3, 5; all three are in fact reachable.)

# Extremes and bounds
Many Prf5 questions ask for the largest or smallest possible value of something. These need a two-part chain, and leaving out either part is the most common reason for a wrong answer.

1. **The bound.** Prove that the quantity cannot exceed some value $M$ (or cannot go below some value $m$).
2. **The attainment.** Show an example that actually reaches $M$.

A bound without an example only shows that the answer is at most $M$; the true answer might be smaller. An example without a bound only shows that the answer is at least the value in your example; a better example might exist. TMUA option lists are built to punish both mistakes: one option is a bound that cannot be reached, another is a value that can be beaten.

**The extremal principle.** To make one quantity as large as possible when the total is fixed, make everything else as small as the rules allow. To make it as small as possible, make everything else as large as allowed. Rules like "distinct", "positive" and "median equals" decide exactly how small or large the other things can be.

**Example.** Five distinct positive integers have mean 10 and median 12. Write them in order as $a < b < 12 < d < e$. The sum is $5 \times 10 = 50$, so $a + b + d + e = 38$.

*Largest possible $e$.* We have $e = 38 - a - b - d$. To make $e$ large, make $a$, $b$ and $d$ small. The smallest distinct positive integers are $a = 1$, $b = 2$, and $d$ must exceed 12, so $d \ge 13$. Hence $e \le 38 - 1 - 2 - 13 = 22$. The list $1, 2, 12, 13, 22$ has sum 50 and median 12, so 22 is attained.

*Smallest possible $e$.* Now make $a$, $b$, $d$ large. Since $d < e$, the smallest $e$ makes $d$ and $e$ close together. We need $d + e = 38 - (a + b)$. The largest $a + b$ can be is $10 + 11 = 21$, which would force $d + e = 17$; but $d \ge 13$ and $e \ge 14$ give $d + e \ge 27$. So in fact $a + b \le 11$. The smallest $e$ comes from $d = 13$, $e = 14$, $d + e = 27$, needing $a + b = 11$: for example $a = 1$, $b = 10$. The list $1, 10, 12, 13, 14$ works. So $e$ ranges from 14 to 22. Notice how the chain for the smallest value had a surprise: the obvious extreme ($a + b = 21$) was not allowed, because another constraint was tighter. Always check that the extreme you choose is consistent with **every** condition.

Use the plot below to see the trade-off.

::: viz plot x=0:22 y=0:30 | For the five numbers a < b < 12 < d < e with sum 50, the line shows e = 38 - d - (a + b) against s = a + b on the x-axis. Slide d down to 13 and read e at s = 3: that is the largest possible e, 22. Then notice that e must also exceed d, so the line is only usable where it sits above the horizontal line y = d.
y = 38 - d - x
y = d
param d = 13 [13, 20]
:::

**Bounding with inequalities.** Sometimes the bound comes from an inequality rather than a list. For instance, if $x$ and $y$ are positive with $x + y = 10$, then $xy \le 25$, because $xy = 25 - (x - 5)^2$ by completing the square, and a square is never negative. Equality holds exactly when $x = 5$, so 25 is attained. The same two-part pattern: an inequality for the bound, then the equality case for attainment.

**Pause and predict.** Seven distinct positive integers have mean 9 and median 8. What is the largest possible value of the largest of them? (Sum 63. The three below 8 are at least $1, 2, 3$ and the two just above 8 are at least $9, 10$, so the largest is at most $63 - 6 - 8 - 9 - 10 = 30$, and $1, 2, 3, 8, 9, 10, 30$ attains it.)

# The pigeonhole principle
**The pigeonhole principle.** If more than $k$ objects are placed into $k$ boxes, some box contains at least two objects. More generally, if $N$ objects are placed into $k$ boxes, some box contains at least $\lceil N/k \rceil$ objects, where $\lceil x \rceil$ means $x$ rounded up to the nearest integer.

*Proof.* Suppose every box contained at most $\lceil N/k \rceil - 1$ objects. Since $\lceil N/k \rceil - 1 < N/k$, the total would be less than $k \times N/k = N$, contradicting that there are $N$ objects. So some box contains at least $\lceil N/k \rceil$. $\square$

For instance, 25 objects in 6 boxes: $25/6 \approx 4.17$, so some box has at least 5. You can check that 5 is the best possible: five boxes of 4 and one box of 5 gives $4 + 4 + 4 + 4 + 4 + 5 = 25$, with no box above 5.

The principle sounds childish. Its power lies in choosing the **boxes**. The objects are usually obvious; the boxes are the hidden key.

**Example: sums of 21.** What is the least $n$ such that any $n$ distinct integers chosen from $1, 2, \ldots, 20$ must include two whose sum is 21? The boxes are the ten pairs
$$\{1, 20\}, \{2, 19\}, \{3, 18\}, \ldots, \{10, 11\},$$
each summing to 21. These ten pairs use every number from 1 to 20 exactly once. If you choose 11 numbers, two of them lie in the same pair (11 objects, 10 boxes), and those two sum to 21. So $n = 11$ works.

Is 11 the least? The pigeonhole argument only proves an upper bound. For the lower bound you need an example of 10 numbers with no two summing to 21: take $1, 2, \ldots, 10$. The largest sum of two of these is $9 + 10 = 19$. So 10 is not enough and the answer is exactly 11. Once again, a bound and an example: the same two-part chain as in Section 4.

**Example: remainders.** Among any 6 integers, two have a difference divisible by 5. Boxes: the five possible remainders on division by 5. Six integers, five remainders, so two share a remainder, and their difference is a multiple of 5. This is the commonest use of pigeonhole in number theory.

**How to choose boxes.**
- If the target is "two with sum $S$", pair up numbers that sum to $S$.
- If the target is "two with a difference divisible by $d$", use remainders mod $d$.
- If the target is "one divides another", group numbers by their odd part (the stretch problem).
- If the target is about points in a shape, cut the shape into equal pieces.

The test of a good choice: every object fits in some box, and any two objects in the same box give you what you want.

Pause and predict: how many socks must you take from a drawer of 10 black, 10 white and 10 grey socks, in the dark, to be certain of a matching pair? (Four: three colours are the boxes.)

# Statements about statements: truth-tellers and liars
Some Prf5 questions are logic puzzles. The standard setting: on an island, each inhabitant is either a **knight**, who always tells the truth, or a **knave**, who always lies. You hear some statements and must work out who is which.

The one idea that solves all of these: **a person's statement is true exactly when that person is a knight.** If $A$ stands for "the speaker is a knight" and $S$ for the statement they make, the information is the biconditional
$$A \Leftrightarrow S.$$
A knight's statement is true ($A$ true, so $S$ true); a knave's statement is false ($A$ false, so $S$ false). Write one biconditional per speaker and look for the assignments that make all of them true.

**Example.** Three islanders A, B, C say:
- A: "B is a knave."
- B: "A and C are both knights."
- C: "A is a knave."

Let $a$, $b$, $c$ mean "A is a knight", and so on. The conditions are $a \Leftrightarrow \lnot b$, $b \Leftrightarrow (a \wedge c)$ and $c \Leftrightarrow \lnot a$.

*Chain of reasoning.* From the first and third, $b$ and $c$ both equal $\lnot a$, so B and C are the same type. Case 1: A is a knight. Then B and C are knaves. Check B: "A and C are both knights" is false (C is a knave), consistent with B lying. All three conditions hold. Case 2: A is a knave. Then B and C are knights. But B, a knight, says A is a knight, which is false. Contradiction. So the only solution is: A knight, B and C knaves.

*Second method: the truth table.* With three people there are only eight possibilities, and a truth table checks them all mechanically. Fill in the table below.

::: viz truthtable vars=a,b,c quiz=yes | Here a means "A is a knight", and so on. Fill in each speaker's condition, then the last column. Exactly one row makes the last column true: find it, and check that it matches the chain of reasoning above (a true, b and c false).
a <-> not b
b <-> (a and c)
c <-> not a
(a <-> not b) and (b <-> (a and c)) and (c <-> not a)
:::

The truth table and the chain of reasoning are two ways to see the same thing. The chain is faster when one statement pins down a lot; the table is safer when the statements are tangled. In the exam, start with the chain and use a mini table for any case split.

**Statements that cannot be said.** No islander can say "I am a knave". A knight saying it would be telling a lie; a knave saying it would be telling the truth. Both are impossible. So if a puzzle has someone saying it, that person cannot be an islander of either type, which is often the key. Similarly, anyone can say "I am a knight" (a knight truthfully, a knave falsely), so that statement gives no information on its own.

**Self-referential lists.** A related type: a list of statements that talk about each other. *Five statements are written on a card. Statement $k$ says: "Exactly $k$ of the statements on this card are false." Which statements are true?* At most one can be true, because they contradict each other (two different numbers of false statements cannot both be exact). If none were true, all five would be false, which would make statement 5 true, a contradiction. So exactly one is true, which means exactly four are false, which is statement 4. Check: statement 4 is true and the other four are false, which is exactly what statement 4 says. This kind of argument (at most one, not zero, so exactly one, so it is the one that says so) is a typical sophisticated chain.

Pause and predict: X says "At least one of us two is a knave." What are X and Y? (If X were a knave, the statement would be true, which a knave cannot say. So X is a knight, the statement is true, and Y is a knave.)

# Combining conditions: must, could and never
A very common TMUA format gives some conditions and then three statements, I, II and III, asking which of them **must** be true. The options are combinations such as "I only", "I and III only", "none of them". This format tests the difference between three kinds of claim.

- **Must be true** means: true in every situation allowed by the conditions. To show it, you need a **proof** (a chain from the conditions to the statement).
- **Could be true** means: true in at least one allowed situation. To show it, you need **one example**.
- **Not necessarily true** (the negation of "must") means: false in at least one allowed situation. To show it, you need **one counterexample**.
- **Can never be true** means: false in every allowed situation. Again you need a proof.

The logic is the logic of quantifiers from the earlier unit. "Must be true" is "for all allowed situations, the statement holds"; its negation is "there exists an allowed situation where the statement fails". That is why one counterexample destroys a "must", and why examples, however many, never prove one.

**Example.** Real numbers $x$ and $y$ satisfy $x + y > 0$ and $xy < 0$. Which of the following must be true?
- I. The positive one of $x$ and $y$ has the larger absolute value.
- II. $x > y$.
- III. $x^3 + y^3 > 0$.

*Forward chain from the conditions.* $xy < 0$ means $x$ and $y$ have opposite signs (and neither is zero). Call the positive one $p$ and the negative one $q$. Then $x + y = p + q > 0$ gives $p > -q = |q|$. So the positive one is bigger in size. **I must be true.**

*Counterexample for II.* The conditions are symmetric in $x$ and $y$, but II is not. Take $x = -1$, $y = 2$: $x + y = 1 > 0$, $xy = -2 < 0$, and $x < y$. **II is not necessarily true.**

*Proof for III.* Factorise: $x^3 + y^3 = (x + y)(x^2 - xy + y^2)$. The first factor is positive by hypothesis. In the second, $x^2 \ge 0$, $y^2 \ge 0$ and $-xy > 0$, so it is positive. A product of two positives is positive. **III must be true.**

Answer: I and III only. Notice how the symmetry of the conditions was a clue: any statement that treats $x$ and $y$ differently (like II) is suspicious, because swapping $x$ and $y$ gives another allowed situation.

**Implications between conditions.** Sometimes the statements are themselves conditions on a variable, and the question is which condition implies which. A number line makes this visible: condition A implies condition B exactly when the set where A holds sits inside the set where B holds.

::: viz numberline from=-5 to=5 int=no x=1 | A is x(x - 3) < 0 and B is x^2 < 9. Drag x through the interval where A holds: B holds there too, so A implies B. Then find a value where B holds but A does not (try x = -1): the converse fails.
A: x*(x - 3) < 0
B: x^2 < 9
:::

A holds for $0 < x < 3$ and B for $-3 < x < 3$. The first interval lies inside the second, so A implies B but B does not imply A. In TMUA language: A is a sufficient condition for B, and B is a necessary condition for A.

**Strategy for "which must be true" questions.**
1. Translate the conditions into the simplest form you can (signs, factorisations, sizes).
2. For each statement, first try to break it with a quick counterexample using small, awkward numbers: negatives, zero (if allowed), fractions, equal values, and the swap of two variables.
3. If it survives, look for the proof. A proof is usually short once the conditions are simplified.
4. Use your results to eliminate options: a single counterexample to II removes every option containing II.

Pause and predict: if $n$ is an integer and $n^2$ is odd, must $n^3$ be odd? (Yes: $n^2$ odd forces $n$ odd, since an even $n$ gives an even square; and a product of odd numbers is odd.)

# Keeping track: small cases, tables and sanity checks
Long chains fail for boring reasons: a lost minus sign, a forgotten case, a condition that slipped out of view. The best solvers protect their chains with a few simple habits.

**Name things.** Give every unknown a letter and write the conditions as equations or inequalities. "The three numbers, in order, are $a < b < c$" is worth more than a paragraph of words. Naming also makes it obvious when you have not used a condition.

**Try small cases.** Before attacking a problem about $n$ objects, try $n = 1, 2, 3, 4$. You are looking for the pattern and, more importantly, for the reason behind the pattern. For example: in how many ways can a $2 \times n$ strip be tiled with $1 \times 2$ dominoes? Small cases give 1, 2, 3, 5 for $n = 1, 2, 3, 4$. The reason: look at the left end. Either a vertical domino covers the first column, leaving a $2 \times (n - 1)$ strip, or two horizontal dominoes cover the first two columns, leaving a $2 \times (n - 2)$ strip. So $T(n) = T(n - 1) + T(n - 2)$, the Fibonacci rule, and continuing $5, 8, 13, 21, 34$ gives $T(8) = 34$. The small cases suggested the pattern; the left-end argument proved it. (The lesson on conjectures from small cases explains why a pattern alone is never a proof.)

**Use a table for cycles.** Questions about last digits or remainders of large powers become chains once you tabulate the first few. The last digits of $7, 7^2, 7^3, 7^4, 7^5, \ldots$ are $7, 9, 3, 1, 7, \ldots$, repeating with period 4, because the last digit of a product depends only on the last digits of the factors. Since $2026 = 4 \times 506 + 2$, the last digit of $7^{2026}$ is the second in the cycle, 9.

**Use a table for remainders.** To count the integers $n$ from 1 to 100 for which $n^2 + n + 1$ is divisible by 7, tabulate $r^2 + r + 1$ for remainders $r = 0, 1, \ldots, 6$:

| $r$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| $r^2 + r + 1$ | 1 | 3 | 7 | 13 | 21 | 31 | 43 |
| remainder mod 7 | 1 | 3 | 0 | 6 | 0 | 3 | 1 |

So $n$ must leave remainder 2 or 4 on division by 7. From 1 to 100, the numbers $2, 9, \ldots, 100$ (that is $2 + 7k$ for $k = 0, \ldots, 14$) give 15, and $4, 11, \ldots, 95$ give 14. Total 29. The table turned an infinite question into seven cases, and the count at the end needed its own small care (the last terms, 100 and 95).

**Sanity checks.** At the end of a chain, test the answer against something simple:
- Substitute it back (does $\tfrac16 + \tfrac1{12}$ really equal $\tfrac14$?).
- Check the extreme cases and the size (can the largest of five numbers with mean 10 really be 22? The others are $1, 2, 12, 13$, so yes).
- Check parity or divisibility (an answer that should be odd but is even is wrong).
- Count in a second way if you can.

**Watch the direction of each step.** Every time you write "so", ask whether it is "so" or "so, provided that". Dividing by a quantity needs it non-zero; squaring an inequality needs both sides non-negative; "undoing" a square gives two possibilities. The next unit, Errors in proofs, is a catalogue of what happens when these provisos are forgotten.

Pause and predict: how many tilings of a $2 \times 10$ strip are there? (Continuing the Fibonacci rule: $34 + 21 = 55$ for $n = 9$, then $55 + 34 = 89$ for $n = 10$.)

# How TMUA tests Prf5, and a method for each type
Prf5 questions come in a few recognisable types. Having a default method for each saves the first two minutes of staring.

**Type 1: "What is the largest (or smallest) possible value?"** Method: extremal principle for the candidate, then a proof of the bound, then an example that attains it. Among the options, the trap answers are a bound you cannot reach and an example you can beat. If two options survive, test the larger one for attainment first.

**Type 2: "Which of these values is possible?" or "Which is impossible?"** Method: look for an invariant (parity of a sum, a product, a colouring). Use it to rule out. For what remains, build an example. Usually only one option survives the invariant, so you rarely need to build more than one example.

**Type 3: "How many ...?"** Method: transform to a cleaner form (a factorisation, a remainder table, a recurrence), count in the clean form, then check which conditions (positivity, distinctness, order) the count must respect. Ordered or unordered? Including zero or not? These details separate adjacent options.

**Type 4: "Who is telling the truth?"** Method: one biconditional per speaker, then a case split on the most informative speaker, or a truth table if the statements are tangled. Check the answer against every statement, not just the ones you used.

**Type 5: "Which of I, II, III must be true?"** Method: counterexample first, proof second. Start with the statement that looks weakest. Every counterexample eliminates several options, so you may not need to prove anything.

**Type 6: "What is the least number that guarantees ...?"** Method: pigeonhole for the upper bound, with boxes chosen from the target; then an example of one fewer that avoids the target, for the lower bound.

General timing advice: if you cannot see the key within about a minute, write down two or three small cases. If that does not help, mark the question and move on; a fresh look later often finds the key at once. Never spend ten minutes on one question when easier marks are waiting.

A final point about style. Prf5 questions reward **writing as you think**. Write the conditions in symbols, write each deduction on its own line, and box the answer only after the sanity check. A tidy chain is easier to check, and when you come back to a question after moving on, a tidy chain lets you pick it up in seconds.

Pause and predict: a question asks for the least number of integers you must choose to guarantee two with the same remainder on division by 9. Which type is it, and what is the answer? (Type 6. Nine remainders are the boxes, so 10 integers guarantee it, and the nine integers $0, 1, \ldots, 8$ show that 9 do not.)

# Worked examples
::: example d1 | Three islanders
On an island every inhabitant is a knight (always tells the truth) or a knave (always lies). Three inhabitants say:

A: "B is a knave." B: "A and C are both knights." C: "A is a knave."

Which of the following is true?

A All three are knights. B A is a knight; B and C are knaves. C A and B are knights; C is a knave. D A is a knave; B and C are knights. E All three are knaves. F There is no consistent assignment.
--- solution
**Translate.** Each speaker is a knight exactly when their statement is true: $a \Leftrightarrow \lnot b$, $b \Leftrightarrow (a \wedge c)$, $c \Leftrightarrow \lnot a$.

**Link the first and third.** Both $b$ and $c$ equal $\lnot a$, so B and C are of the same type and A is of the other type. This rules out A, C and E immediately (in each of them A has the same type as B or C).

**Case A is a knave (option D).** Then B is a knight, so B's statement "A and C are both knights" must be true. But A is a knave. Contradiction, so D is wrong.

**Case A is a knight (option B).** Then B and C are knaves. A's statement "B is a knave" is true, as it must be. B's statement is false because C is a knave, as it must be for a knave. C's statement "A is a knave" is false, as it must be. Consistent.

**Answer: B.** Option F is wrong because we have found a consistent assignment.
:::

::: example d2 | The difference game
The numbers $1, 2, 3, \ldots, 10$ are written on a board. A move consists of choosing two numbers $a$ and $b$ on the board, rubbing them out and writing $|a - b|$ in their place. After nine moves, one number remains. Which of the following could be that number?

A 0 B 2 C 4 D 6 E 8 F 9 G 10
--- solution
**Look for an invariant.** Since $a + b - |a - b| = 2\min(a, b)$ is even, replacing $a$ and $b$ by $|a - b|$ changes the sum of the board by an even number. So the parity of the sum never changes.

**Evaluate it.** At the start the sum is $1 + 2 + \cdots + 10 = 55$, which is odd. So the final number is odd. This rules out A, B, C, D, E and G, which are all even.

**Show F is achievable.** An invariant can only rule things out, so we need a sequence of moves ending in 9. Replace $10, 1$ by 9; then $2, 3$ by 1; $4, 5$ by 1; $6, 7$ by 1; $8, 9$ by 1. The board shows $9, 1, 1, 1, 1$. Replace two 1s by 0, the other two 1s by 0, the two 0s by 0, and finally $9, 0$ by 9.

**Answer: F.**

*Comment.* In a multiple choice question, once the invariant leaves only one option you could stop. The construction is still worth knowing how to produce, because a variant of the question might ask which odd values are possible, and then you need constructions for each.
:::

::: example d2 | Mean and median
Five distinct positive integers have mean 10 and median 12. Let $L$ be the largest of the five. Which of the following gives all possible values of $L$?

A $13 \le L \le 22$ B $14 \le L \le 22$ C $14 \le L \le 25$ D $13 \le L \le 25$ E $15 \le L \le 22$ F $L = 22$ only
--- solution
**Name and translate.** Write the numbers as $a < b < 12 < d < L$. The sum is 50, so $a + b + d + L = 38$.

**Upper bound.** $L = 38 - (a + b + d)$. The smallest possible values are $a = 1$, $b = 2$, $d = 13$, so $L \le 22$. The list $1, 2, 12, 13, 22$ attains it. This rules out C and D (25 would need $a + b + d = 13$, impossible since $d \ge 13$ and $a + b \ge 3$).

**Lower bound.** $L > d \ge 13$, so $L \ge 14$, which rules out A. Is 14 possible? Then $d = 13$ and $a + b = 38 - 27 = 11$, with $a < b < 12$: take $1, 10$. The list $1, 10, 12, 13, 14$ has sum 50 and median 12. So 14 is attained and E is ruled out.

**Every value in between.** For $14 \le L \le 22$ take $d = 13$ and $a + b = 25 - L$, which lies between 3 and 11; choose $a = 1$, $b = 24 - L$, which is between 2 and 10, so $a < b < 12$. So every value from 14 to 22 occurs, and F is wrong.

**Answer: B.**
:::

::: example d3 | Unit fractions
How many ordered pairs $(m, n)$ of positive integers satisfy $\dfrac1m + \dfrac1n = \dfrac16$?

A 3 B 5 C 8 D 9 E 10 F 17 G infinitely many
--- solution
**Clear fractions.** Multiply by $6mn$ (non-zero): $6n + 6m = mn$, so $mn - 6m - 6n = 0$.

**Factorise.** Add 36: $(m - 6)(n - 6) = 36$.

**Bring the conditions along.** $\tfrac1m < \tfrac16$ because $\tfrac1n > 0$, so $m > 6$; similarly $n > 6$. So $m - 6$ and $n - 6$ are positive integers whose product is 36.

**Count.** $36 = 2^2 \times 3^2$ has $(2 + 1)(2 + 1) = 9$ positive divisors: 1, 2, 3, 4, 6, 9, 12, 18, 36. Each divisor $d$ gives exactly one ordered pair $m = 6 + d$, $n = 6 + 36/d$. The pairs are $(7, 42), (8, 24), (9, 18), (10, 15), (12, 12), (15, 10), (18, 9), (24, 8), (42, 7)$.

**Sanity check.** $\tfrac1{10} + \tfrac1{15} = \tfrac{3 + 2}{30} = \tfrac16$. Correct.

**Answer: D.**

*Why the others tempt.* 5 is the count of unordered pairs (counting $(12, 12)$ once). 17 is the count if any non-zero integers were allowed: the 9 negative divisors add 8 more pairs (the divisor $-6$ gives $m = 0$, which is excluded). "Infinitely many" is what you might guess before finding the factorisation.
:::

::: example d3 | Which must be true?
Real numbers $x$ and $y$ satisfy $x + y > 0$ and $xy < 0$. Which of the following must be true?

I. The positive one of $x$ and $y$ has the larger absolute value.
II. $x > y$.
III. $x^3 + y^3 > 0$.

A none B I only C II only D III only E I and II only F I and III only G II and III only H I, II and III
--- solution
**Simplify the conditions.** $xy < 0$: opposite signs, neither zero. Let $p > 0$ be the positive one and $q < 0$ the negative one. Then $p + q > 0$ gives $p > -q = |q|$. **So I must be true.**

**Test II with a swap.** The conditions do not change if $x$ and $y$ are swapped, but II does. Take $x = -1$, $y = 2$: $x + y = 1 > 0$, $xy = -2 < 0$, and $x > y$ fails. **II is not necessarily true.** This eliminates C, E, G and H.

**Prove III.** $x^3 + y^3 = (x + y)(x^2 - xy + y^2)$. Here $x + y > 0$, and $x^2 - xy + y^2 > 0$ because $x^2, y^2 \ge 0$ and $-xy > 0$. So the product is positive. **III must be true.**

**Answer: F.**
:::

::: stretch | One divides another
Prove that if 11 distinct integers are chosen from $1, 2, \ldots, 20$, then one of them divides another. Show also that 10 integers are not enough.
--- solution
**Choose the boxes.** Every positive integer can be written uniquely as $2^a m$ with $a \ge 0$ and $m$ odd: divide by 2 until the result is odd. Call $m$ the **odd part**. The odd parts of the numbers from 1 to 20 are odd numbers from 1 to 19, and there are exactly 10 of these: $1, 3, 5, \ldots, 19$. Make one box for each odd part.

**Apply pigeonhole.** Eleven chosen numbers in ten boxes: two of them, say $x < y$, have the same odd part $m$. Write $x = 2^a m$ and $y = 2^b m$. Since $x < y$, we have $a < b$, so $y / x = 2^{b - a}$ is an integer. Hence $x$ divides $y$.

**Ten is not enough.** Choose $11, 12, \ldots, 20$. If $x$ divides $y$ with $x < y$, then $y \ge 2x \ge 22 > 20$, impossible. So no one of them divides another.

**Conclusion.** The least number that guarantees one divides another is 11. (A computer check over all 167,960 subsets of size 11 confirms it.) The general result, for $1, \ldots, 2n$, is that $n + 1$ numbers are needed, by exactly the same argument.
:::

# Common mistakes
- **Giving a bound without an example.** Proving "the largest is at most 25" does not show 25 can be reached. Always finish an extremal question with an example that attains the bound.
- **Giving an example without a bound.** Finding a list with largest value 20 does not show that 20 is the maximum.
- **Thinking an invariant proves possibility.** An invariant can only rule values out. To rule a value in, you need a construction.
- **Dropping a condition during a transformation.** In $(m - 6)(n - 6) = 36$ the factors must be positive because $m, n > 6$; forgetting this gives extra, invalid pairs.
- **Taking only the positive square root when working backwards.** $(2x - 3)^2 = 49$ gives $2x - 3 = \pm 7$.
- **Treating "could be true" as "must be true".** One example shows "could"; only a proof shows "must".
- **Ignoring symmetry.** If the conditions are symmetric in $x$ and $y$ but a statement is not, swapping the variables usually gives a counterexample.
- **In liar puzzles, checking only the statements you used.** The final assignment must be consistent with every statement.
- **Choosing pigeonhole boxes that do not cover every object**, or boxes in which two objects do not give the required property.
- **Counting ordered pairs when the question wants unordered ones, or the other way round.**

# Exam technique
- Read the question twice and underline every condition: distinct, positive, integer, ordered, at least, exactly. Each will be used.
- Write the conditions in symbols at once. A named variable is a variable you can reason about.
- Decide the type of question (largest value, possible value, how many, who is lying, which must be true, least number to guarantee) and reach for that type's method.
- If you are stuck after about a minute, try small cases or an extreme case. If still stuck, mark the question and move on.
- Use the options. Eliminate with counterexamples and invariants; test the remaining options by substituting them back.
- Before committing, do one sanity check: substitute back, check parity, check size.
- Budget about five or six minutes for a hard Prf5 question and buy the time back on quick questions.

# Board notes
- **TMUA**: Prf5 is examined in multiple choice form on Paper 2. You never write the chain out for a marker, so your written work is for you: tidy enough to check, not a full proof.
- **A level (AQA 7357, Edexcel 9MA0, OCR H240)**: the overarching theme of mathematical argument and problem solving (AQA OT1 and OT2) asks students to construct extended arguments, but questions usually guide the chain with parts (a), (b), (c). TMUA gives no such scaffolding, which is why Prf5 feels harder.
- **MAT and STEP**: these use the same tools in long written answers. The STEP Support Programme assignments are excellent practice for writing chains out in full.
- **Olympiad (UKMT Senior Challenge, BMO)**: invariants, extremal arguments and pigeonhole are standard Olympiad tools. Senior Mathematical Challenge questions are close in style to Prf5 and make good timed practice.

# Connections
- **Ordering statements into a proof** (Prf4): there you assemble a given chain; here you build it yourself.
- **Proof by cases** and **proof by contradiction**: the main structures inside most chains, as in the liar puzzles and the pigeonhole proof.
- **Disproof by counterexample**: the tool for "not necessarily true".
- **Conjectures from small cases** (Prf3): small cases suggest the chain; this lesson shows how to turn the suggestion into a proof.
- **Errors in proofs** (Err1, Err2): the next unit studies what goes wrong when a link in a chain is invalid.
- **Computer science**: loop invariants and termination measures in algorithm correctness proofs; pigeonhole arguments in hashing (collisions must occur once there are more keys than slots); case analysis in pattern matching.

# Summary
- Prf5 problems need a long chain of easy steps; the difficulty is in finding and keeping the chain.
- Build chains forwards from the facts, backwards from the goal, and look for the statement where they meet.
- Invariants (especially parity) prove impossibility; constructions prove possibility.
- Extremal questions need a bound and an example that attains it.
- Pigeonhole: more objects than boxes forces a shared box; the art is choosing the boxes.
- In liar puzzles, each speaker is a knight exactly when their statement is true.
- "Must be true" needs a proof; "not necessarily" needs one counterexample; "could be" needs one example.
- Protect chains with names, small cases, tables and a final sanity check.

# Sources
- UAT-UK, *TMUA Content Specification*, Paper 2: Prf5 "Problems requiring a sophisticated chain of reasoning to solve", with Prf1 to Prf4, as reproduced in the *TMUA Notes on Logic and Proof* (2021), section "The relevant part of the specification", read via the STEP Support copy at maths.org.
- UAT-UK, *TMUA Notes on Logic and Proof* (2021), sections "Proof" (direct deductive proofs, proof by contradiction, disproof by counterexample) and "Quantifiers" (negating "for all").
- UAT-UK, TMUA preparation materials and past papers at esat-tmua.ac.uk/prepare, for the style of Paper 2 questions (no questions reproduced).
- Richard Hammack, *Book of Proof* (3rd edition), Chapter 3 "Counting" (section 3.9 on the pigeonhole principle), Chapter 5 "Contrapositive Proof" and Chapter 6 "Proof by Contradiction".
- Lehman, Leighton and Meyer, *Mathematics for Computer Science* (MIT 6.042J), Chapter 6 "State Machines" (invariants and the Invariant Principle) and the section on the pigeonhole principle in the counting chapters.
- UKMT Senior Mathematical Challenge papers, for the style of invariant and extremal problems. Every numerical answer in this lesson (the reachable final numbers, the mean and median bounds, the pair counts, the remainder count, the tiling numbers and the stretch problem) was checked by exhaustive computer search in Python.

# Retrieval
Q: What is TMUA specification item Prf5?
A: Problems requiring a sophisticated chain of reasoning to solve.
Q: What two things does a "largest possible value" answer need?
A: A proof of the bound and an example that attains it.
Q: What is an invariant, and what can it prove?
A: A quantity unchanged by every allowed move; it proves that a target with a different value is impossible, never that a target is possible.
Q: Why is the parity of the sum invariant when $a, b$ are replaced by $|a - b|$?
A: Because $a + b$ and $|a - b|$ differ by $2\min(a, b)$, which is even.
Q: State the general pigeonhole principle.
A: If $N$ objects go into $k$ boxes, some box holds at least $\lceil N/k \rceil$ objects.
Q: In a knights and knaves puzzle, what is the condition for each speaker?
A: Speaker is a knight if and only if the statement is true.
Q: What do you need to show a statement is not necessarily true?
A: One counterexample satisfying the conditions in which the statement fails.
Q: How many ordered pairs of positive integers satisfy $1/m + 1/n = 1/6$, and why?
A: 9, because $(m - 6)(n - 6) = 36$ with positive factors and 36 has 9 divisors.
Q: What is a monovariant?
A: A quantity that always changes in the same direction, used to prove a process must stop.
Q: What are the boxes in the proof that 11 numbers from 1 to 20 include one dividing another?
A: The ten possible odd parts $1, 3, \ldots, 19$.

# Questions
::: q mcq d1 id=scr-01 sec=1 kind=detail
Which TMUA specification item is worded "Problems requiring a sophisticated chain of reasoning to solve"?
- [ ] Prf1
- [ ] Prf2
- [ ] Prf3
- [ ] Prf4
- [x] Prf5
- [ ] Err1
--- explanation
Prf5 is the last proof item. Prf1 is following and constructing proofs of named types, Prf2 deducing implications, Prf3 conjectures from small cases, Prf4 ordering statements, and Err1 identifying errors in purported proofs.
:::

::: q mcq d1 id=scr-02 sec=1
What usually makes a Prf5 question hard?
- [ ] It needs a theorem from outside the specification.
- [ ] It needs heavy algebra or calculus.
- [x] It needs a long sequence of individually easy steps that you must find yourself.
- [ ] It has more than one correct option.
- [ ] It must be answered with a written proof.
--- explanation
The "sophisticated" part is the chain, not the links. Prf5 questions stay within the specification, are multiple choice with exactly one correct option, and are not marked as written proofs.
:::

::: q mcq d1 id=scr-03 sec=2
I think of an integer $x$. I double it, subtract 3 and square the result, and get 49. Which of the following gives all possible values of $x$?
- [ ] 5 only
- [ ] $-2$ only
- [x] 5 or $-2$
- [ ] 5 or 2
- [ ] $-5$ or 2
- [ ] 26
--- explanation
Working backwards, $(2x - 3)^2 = 49$ gives $2x - 3 = 7$ or $2x - 3 = -7$, so $x = 5$ or $x = -2$. "5 only" comes from taking only the positive square root. 26 comes from undoing in the wrong order ($49 + 3 = 52$, halved).
:::

::: q mcq d2 id=scr-04 sec=2 kind=detail
In the steps solution of $\tfrac1m + \tfrac1n = \tfrac14$, which condition must be carried into the factorised form $(m - 4)(n - 4) = 16$ to count correctly over positive integers?
- [ ] $m = n$
- [ ] $m - 4$ and $n - 4$ are even
- [x] $m - 4$ and $n - 4$ are positive
- [ ] $m + n = 16$
- [ ] $m$ and $n$ are coprime
--- explanation
Since both fractions are positive and add to $\tfrac14$, each is less than $\tfrac14$, so $m, n > 4$. Without this, negative factor pairs of 16 would be counted, giving 9 solutions over non-zero integers instead of 5 over positive integers. None of the other conditions is true in general: for instance $(6, 12)$ has $m \ne n$ and $m + n = 18$.
:::

::: q mcq d2 id=scr-05 sec=3
The numbers $1, 2, \ldots, 10$ are on a board. A move replaces two numbers $a$ and $b$ by $|a - b|$. After nine moves one number remains. Which of the following could it be?
- [ ] 0
- [ ] 2
- [ ] 4
- [ ] 6
- [ ] 8
- [x] 7
- [ ] 11
--- explanation
The parity of the sum is invariant and the sum starts at 55, odd, so the final number is odd: this rules out 0, 2, 4, 6 and 8. The largest number on the board never increases, so 11 is impossible. 7 is reachable: for example $10 - 3 = 7$, and the remaining numbers $1, 2, 4, 5, 6, 7, 8, 9$ can be paired as $(2, 1), (5, 4), (7, 6), (9, 8)$ into four 1s, which cancel to 0, leaving $|7 - 0| = 7$.
:::

::: q mcq d2 id=scr-06 sec=3
The numbers $1, 2, 3, 4, 5$ are on a board. A move replaces two numbers $a$ and $b$ by $a + b + ab$. After four moves one number remains. What is it?
- [ ] 119
- [ ] 120
- [ ] 239
- [x] 719
- [ ] 720
- [ ] It depends on the order of the moves.
--- explanation
$a + b + ab + 1 = (a + 1)(b + 1)$, so the product of (each number plus 1) is invariant. At the start it is $2 \times 3 \times 4 \times 5 \times 6 = 720$, so the final number $N$ has $N + 1 = 720$ and $N = 719$. 720 forgets to subtract the 1; 119 uses $5! - 1$; the answer cannot depend on the order because the invariant fixes it.
:::

::: q mcq d1 id=scr-07 sec=3 kind=detail
What is the difference between an invariant and a monovariant?
- [ ] An invariant always decreases; a monovariant never changes.
- [x] An invariant never changes under the allowed moves; a monovariant always changes in the same direction.
- [ ] They are two names for the same thing.
- [ ] An invariant proves a process stops; a monovariant proves a target is impossible.
- [ ] An invariant applies only to parity; a monovariant applies to any quantity.
--- explanation
An invariant stays fixed and is used to show a target is unreachable. A monovariant moves one way only (for example strictly decreases through positive integers) and is used to show a process must terminate. Invariants are not restricted to parity: the product invariant in the $a + b + ab$ game is an example.
:::

::: q mcq d2 id=scr-08 sec=4
Seven distinct positive integers have mean 9 and median 8. What is the largest possible value of the largest of them?
- [ ] 24
- [ ] 28
- [ ] 29
- [x] 30
- [ ] 33
- [ ] 49
--- explanation
The sum is 63. In order, the three below 8 are at least 1, 2, 3 (sum 6) and the two between 8 and the largest are at least 9 and 10. So the largest is at most $63 - 6 - 8 - 9 - 10 = 30$, attained by $1, 2, 3, 8, 9, 10, 30$. 33 comes from letting the two numbers just above the median equal 8, which breaks "distinct"; 49 ignores those two numbers altogether.
:::

::: q mcq d3 id=scr-09 sec=4
For the same seven integers (distinct, positive, mean 9, median 8), what is the smallest possible value of the largest?
- [ ] 11
- [ ] 12
- [ ] 13
- [x] 14
- [ ] 15
- [ ] 16
--- explanation
The three numbers below 8 sum to at most $5 + 6 + 7 = 18$, so the three above 8 sum to at least $63 - 8 - 18 = 37$. If the largest is $g$, the three above 8 sum to at most $(g - 2) + (g - 1) + g = 3g - 3$, so $3g - 3 \ge 37$, giving $g \ge 14$ (as $g = 13$ allows at most 36). It is attained by $5, 6, 7, 8, 10, 13, 14$, which has sum 63.
:::

::: q mcq d2 id=scr-10 sec=5
What is the least $n$ such that any $n$ distinct integers chosen from $1, 2, \ldots, 20$ must include two whose sum is 21?
- [ ] 2
- [ ] 10
- [x] 11
- [ ] 12
- [ ] 20
- [ ] 21
--- explanation
The ten pairs $\{1, 20\}, \{2, 19\}, \ldots, \{10, 11\}$ are the boxes, so 11 numbers force two in one pair. The set $1, 2, \ldots, 10$ has no two summing to 21, so 10 is not enough. 12 is a guarantee but not the least; 10 is the number of boxes, not the number of objects needed.
:::

::: q mcq d1 id=scr-11 sec=5 kind=detail
Twenty-five letters are sorted into 6 pigeonholes. What is the largest number $k$ for which you can be certain that some pigeonhole contains at least $k$ letters?
- [ ] 4
- [x] 5
- [ ] 6
- [ ] 19
- [ ] 25
--- explanation
By the general pigeonhole principle some pigeonhole has at least $\lceil 25/6 \rceil = 5$. You cannot guarantee 6, because five pigeonholes of 4 and one of 5 uses exactly 25 letters with no pigeonhole above 5.
:::

::: q mcq d2 id=scr-12 sec=6
Each of P, Q and R is a knight (always truthful) or a knave (always lying). P says "Exactly one of us three is a knight." Q says "P is a knave." R says "Q and I are of different types." Which of the following is true?
- [x] P is a knight; Q and R are knaves.
- [ ] Q is a knight; P and R are knaves.
- [ ] R is a knight; P and Q are knaves.
- [ ] P and R are knights; Q is a knave.
- [ ] All three are knaves.
- [ ] No assignment is consistent.
--- explanation
If P is a knight, exactly one is a knight, so Q and R are knaves. Check: Q's "P is a knave" is false, fine; R's "Q and I are of different types" is false since both are knaves, fine. If P were a knave, Q's statement would be true, so Q is a knight; then R's statement "Q and I differ" is true if R is a knave (impossible for a knave) and false if R is a knight (impossible for a knight). So P must be a knight. All three knaves fails because Q would then be telling the truth.
:::

::: q mcq d2 id=scr-13 sec=6 kind=detail
Five statements are written on a card. For $k = 1, 2, 3, 4, 5$, statement $k$ says "Exactly $k$ of the statements on this card are false." Which statement is true?
- [ ] Statement 1
- [ ] Statement 2
- [ ] Statement 3
- [x] Statement 4
- [ ] Statement 5
- [ ] None of them
--- explanation
At most one can be true, since they give different exact counts. If none were true, all five would be false and statement 5 would be true, a contradiction. So exactly one is true and four are false, which is what statement 4 says. Statement 5 cannot be true, because then it would itself be false.
:::

::: q mcq d3 id=scr-14 sec=7
Real numbers $x$ and $y$ satisfy $x < 0 < y$ and $x + y < 0$. Which of the following must be true?

I. $x^2 > y^2$ &nbsp;&nbsp; II. $x^3 + y^3 < 0$ &nbsp;&nbsp; III. $x y < -y^2$
- [ ] I only
- [ ] II only
- [ ] I and II only
- [ ] I and III only
- [ ] II and III only
- [x] I, II and III
- [ ] none of them
--- explanation
From $x + y < 0$ and $y > 0$: $-x > y > 0$, so $x^2 > y^2$ (I true). $x^3 + y^3 = (x + y)(x^2 - xy + y^2)$, with $x + y < 0$ and the second factor positive (as $-xy > 0$), so II is true. For III, $x < -y$, and multiplying by $y > 0$ keeps the direction: $xy < -y^2$, so III is true. A tempting slip is to multiply by $y$ and reverse the inequality, which would make III look false.
:::

::: q mcq d2 id=scr-15 sec=7
How many ordered pairs of positive integers $(p, q)$ satisfy $p^2 - q^2 = 45$?
- [ ] 1
- [ ] 2
- [x] 3
- [ ] 6
- [ ] 45
--- explanation
$(p - q)(p + q) = 45$ with $0 < p - q < p + q$. Factor pairs: $(1, 45), (3, 15), (5, 9)$, all odd so $p$ and $q$ are integers: $(23, 22), (9, 6), (7, 2)$. Six would count $(p - q, p + q)$ in both orders, but $p - q < p + q$ forces the order. 45 has six divisors, but each solution uses two of them.
:::

::: q mcq d2 id=scr-16 sec=8 kind=detail
In how many ways can a $2 \times 8$ strip be tiled with $1 \times 2$ dominoes?
- [ ] 8
- [ ] 16
- [ ] 21
- [x] 34
- [ ] 55
- [ ] 256
--- explanation
Looking at the left end gives $T(n) = T(n - 1) + T(n - 2)$ with $T(1) = 1$, $T(2) = 2$, so the sequence runs $1, 2, 3, 5, 8, 13, 21, 34$. 21 is $T(7)$ and 55 is $T(9)$, both off by one. 256 is $2^8$, which assumes an independent choice per column.
:::

::: q mcq d3 id=scr-17 sec=8
For how many integers $n$ with $1 \le n \le 100$ is $n^2 + n + 1$ divisible by 7?
- [ ] 14
- [ ] 15
- [ ] 28
- [x] 29
- [ ] 30
- [ ] 100
--- explanation
Tabulating $r^2 + r + 1$ for $r = 0, \ldots, 6$ shows divisibility by 7 exactly when $n$ leaves remainder 2 or 4. There are 15 such $n$ of the form $7k + 2$ (from 2 to 100) and 14 of the form $7k + 4$ (from 4 to 95), total 29. 28 assumes 14 of each, missing 100; 30 assumes 15 of each.
:::

::: q mcq d2 id=scr-18 sec=8
What is the last digit of $7^{2026}$?
- [ ] 1
- [ ] 3
- [ ] 7
- [x] 9
- [ ] 6
--- explanation
The last digits of powers of 7 cycle $7, 9, 3, 1$ with period 4. Since $2026 = 4 \times 506 + 2$, the last digit is the second in the cycle, 9. Choosing 3 uses the remainder as 3; choosing 1 assumes 2026 is a multiple of 4.
:::

::: q mcq d2 id=scr-19 sec=9 kind=detail
In a TMUA question asking which of statements I, II and III must be true, you find one allowed situation in which II is false. What can you conclude?
- [ ] II can never be true.
- [x] Every option that includes II can be eliminated.
- [ ] I and III must both be true.
- [ ] The answer is "none of them".
- [ ] You must now prove II false in every situation.
--- explanation
One counterexample shows II is not necessarily true, which removes every option listing II. It says nothing about I and III, and it does not show II is always false (II may hold in other situations).
:::

::: q mcq d2 id=scr-20 sec=9
What is the least number of integers you must choose to be certain that two of them leave the same remainder on division by 9?
- [ ] 8
- [ ] 9
- [x] 10
- [ ] 18
- [ ] 81
--- explanation
There are 9 possible remainders (the boxes), so 10 integers force a repeat; the integers $0, 1, \ldots, 8$ show that 9 are not enough. 9 is the number of boxes, not the guarantee.
:::

::: q mcq d2 id=scr-21 sec=4 kind=detail
In the worked example on five distinct positive integers with mean 10 and median 12, which list shows that the largest can be as small as 14?
- [ ] $1, 2, 12, 13, 14$
- [x] $1, 10, 12, 13, 14$
- [ ] $10, 11, 12, 13, 14$
- [ ] $2, 9, 12, 13, 15$
- [ ] $1, 11, 12, 12, 14$
--- explanation
$1 + 10 + 12 + 13 + 14 = 50$, the numbers are distinct and the median is 12. The first list sums to 42. The third sums to 60. The fourth sums to 51 and its largest is 15, not 14. The fifth repeats 12, breaking "distinct".
:::

::: q written d2 id=scr-22 sec=3 marks=4
The numbers $1, 2, \ldots, 10$ are written on a board. A move replaces two numbers $a$ and $b$ by $|a - b|$. Prove that the final number after nine moves is odd, and show by a sequence of moves that it can be 1.
--- markscheme
- M1: Notes that $a + b$ and $|a - b|$ differ by an even number ($2\min(a, b)$), so each move changes the total by an even amount.
- A1: Concludes the parity of the total is invariant.
- A1: Starting total $55$ is odd, so the final number is odd.
- B1: A valid explicit sequence of moves ending in 1.
--- model
For $a \ge b$, $a + b - |a - b| = a + b - (a - b) = 2b$, which is even (similarly $2a$ if $a < b$). So each move reduces the total on the board by an even number, and the parity of the total never changes. The starting total is $1 + 2 + \cdots + 10 = 55$, which is odd. After nine moves the total is the single remaining number, so it is odd.

To reach 1: replace $(2, 1)$ by 1, $(4, 3)$ by 1, $(6, 5)$ by 1, $(8, 7)$ by 1, $(10, 9)$ by 1. The board shows five 1s. Replace two 1s by 0 and the other two 1s by 0, then the two 0s by 0, then $(1, 0)$ by 1.
--- explanation
The invariant gives impossibility of every even value; the construction gives possibility of 1. Both halves are needed for a full answer.
:::

::: q written d2 id=scr-23 sec=5 marks=4
Prove that if 11 distinct integers are chosen from $1, 2, \ldots, 20$, two of them have sum 21, and show that this is false for 10 integers.
--- markscheme
- B1: Identifies the ten pairs $\{k, 21 - k\}$ for $k = 1, \ldots, 10$, covering $1, \ldots, 20$.
- M1: Applies the pigeonhole principle: 11 numbers in 10 pairs.
- A1: Concludes two chosen numbers are in the same pair, so sum to 21.
- B1: Gives a set of 10 with no pair summing to 21, such as $1, \ldots, 10$, with a reason (largest sum 19).
--- model
Partition $1, \ldots, 20$ into the ten pairs $\{1, 20\}, \{2, 19\}, \ldots, \{10, 11\}$; each pair sums to 21 and each number lies in exactly one pair. Eleven chosen numbers lie in ten pairs, so by the pigeonhole principle two of them lie in the same pair, and they sum to 21. For 10 integers, choose $1, 2, \ldots, 10$: any two distinct ones sum to at most $9 + 10 = 19 < 21$.
--- explanation
A complete "least number" answer always has both parts: the pigeonhole upper bound and the example that shows one fewer fails.
:::

::: q written d3 id=scr-24 sec=2 marks=5
Find, with proof, the number of ordered pairs of positive integers $(m, n)$ such that $\dfrac1m + \dfrac1n = \dfrac16$.
--- markscheme
- M1: Clears fractions to $mn - 6m - 6n = 0$.
- M1: Factorises to $(m - 6)(n - 6) = 36$.
- A1: Justifies that $m - 6 > 0$ and $n - 6 > 0$.
- M1: Each positive divisor $d$ of 36 gives exactly one pair $(6 + d, 6 + 36/d)$, and every solution arises this way.
- A1: 36 has 9 positive divisors, so 9 ordered pairs.
--- model
Multiplying by $6mn \neq 0$ gives $6n + 6m = mn$, so $mn - 6m - 6n + 36 = 36$, that is $(m - 6)(n - 6) = 36$. Since $\tfrac1n > 0$, $\tfrac1m < \tfrac16$, so $m > 6$; likewise $n > 6$. Hence $m - 6$ and $n - 6$ are positive integers with product 36. Conversely, for each positive divisor $d$ of 36, $m = 6 + d$, $n = 6 + 36/d$ satisfy the equation. So solutions correspond exactly to positive divisors of 36. As $36 = 2^2 3^2$, it has $3 \times 3 = 9$ divisors, giving 9 ordered pairs.
--- explanation
The mark for positivity is the one most often lost. Without it, the negative divisors would seem to give 8 more pairs.
:::
