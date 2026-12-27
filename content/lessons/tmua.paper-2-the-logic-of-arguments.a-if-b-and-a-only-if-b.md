---
id: tmua.paper-2-the-logic-of-arguments.a-if-b-and-a-only-if-b
title: A if B and A only if B
version: 2
updated: 2026-12-27
minutes: 100
---
# Objectives
- Translate "A if B" and "A only if B" into the standard form *if … then …* instantly and correctly, in either order of the clauses.
- Explain, in at least two different ways, why "A only if B" means *if A then B* and not *if B then A*.
- Recognise the many English disguises of the same two forms ("provided that", "whenever", "only when", "unless", "only", "as long as") and translate each one.
- Read and write the symbols $\Rightarrow$, $\Leftarrow$ and $\Leftrightarrow$ and know which way each arrow points.
- Decide whether an "if" or "only if" statement with a variable is true, and produce a correct counterexample when it is false.
- Avoid the classic trap of reading "only if" as "if and only if", and the opposite trap of reading "if" as "only if".

# Prerequisites
- The lesson *If A then B*: an implication is false only when its hypothesis is true and its conclusion is false; a counterexample makes the hypothesis true and the conclusion false.
- The contrapositive idea: *if A then B* is equivalent to *if not B then not A*.
- Solving linear and quadratic inequalities, and basic facts about primes, parity and divisibility.

# Why "if" and "only if" cause so much trouble
The TMUA specification lists, under Arg1, the statement forms *if A then B*, *A if B*, *A only if B* and *A if and only if B*. The first of these you already know. This lesson is about the middle two, which look almost identical, differ by a single four-letter word, and mean opposite things. That combination makes them perfect material for a multiple-choice paper: a setter can write two options that differ only in the word "only", and a candidate reading quickly will choose the wrong one.

Here is the whole lesson in two lines. Memorise them now and spend the rest of the lesson understanding them so deeply that you could never forget them.

> **A if B** means **if B then A**. The condition after "if" is the hypothesis.
>
> **A only if B** means **if A then B**. The condition after "only if" is the conclusion.

Notice what is strange here. In "A if B", the clause written first (A) is the conclusion. In "A only if B", the clause written first (A) is the hypothesis. Adding the word "only" reverses the direction of the arrow. Nothing in everyday grammar warns you that this will happen, and that is why students who rely on instinct get these questions wrong.

There is a second reason this matters beyond the TMUA. Mathematical writing is full of these phrases. A theorem might say "a matrix is invertible only if its determinant is non-zero", a definition might say "a number is called even if it is divisible by 2", and a lecturer might say "this series converges only if its terms tend to zero". If you misread the direction, you will think a theorem says something it does not, and you may build a whole argument on a false foundation. At Cambridge you will be expected to read such sentences at full speed and get them right every time.

Pause and predict: is the statement *"$x = 3$ only if $x^2 = 9$"* true or false, for real $x$? And is *"$x = 3$ if $x^2 = 9$"* true or false? Decide both before reading on.

# Three ways to write one implication
Start from a single true implication about whole numbers:

$$\text{if } n \text{ is divisible by } 6, \text{ then } n \text{ is even.}$$

Call "$n$ is divisible by 6" the statement D and "$n$ is even" the statement E. So this is *if D then E*. Here are three correct ways of saying exactly the same thing, together with one way that is wrong:

| Sentence | Standard form | Same as *if D then E*? |
|---|---|---|
| If $n$ is divisible by 6, then $n$ is even. | if D then E | yes |
| $n$ is even if $n$ is divisible by 6. | if D then E | yes |
| $n$ is divisible by 6 only if $n$ is even. | if D then E | yes |
| $n$ is divisible by 6 if $n$ is even. | if E then D | **no** (it is the converse, and it is false: take $n = 4$) |

Read the second row aloud: "$n$ is even if $n$ is divisible by 6". The word "if" introduces the condition, D, and the clause in front of "if" is what follows from it. English simply allows us to put the condition at the end of the sentence. "I will come if you invite me" is the same promise as "if you invite me, I will come".

Read the third row aloud: "$n$ is divisible by 6 only if $n$ is even". This says that being divisible by 6 can only happen when $n$ is even. An odd number has no chance of being divisible by 6. So whenever $n$ is divisible by 6, it must be even: *if D then E*.

The fourth row is the trap. It has the same two clauses in the same order as the third, but without "only". Removing "only" reverses the meaning, and the result is the converse, which here is false.

The safest working habit is to translate every sentence into the standard form *if … then …* before reasoning about it. Never try to reason directly with "only if". Translate first, then think.

# "A if B": the condition comes after
"A if B" is the easier of the two forms because it is just *if B then A* with the clauses swapped round, exactly as ordinary English allows. The sentence still makes a promise: whenever B happens, A happens.

The thing to train is noticing which clause sits next to the word "if". **The clause that immediately follows "if" is always the hypothesis**, wherever it appears in the sentence. That rule never fails, so it is the one to rely on.

- "The bells ring if it is Sunday" has hypothesis "it is Sunday": *if it is Sunday then the bells ring*.
- "$x^2 > 4$ if $x > 2$" has hypothesis "$x > 2$": *if $x > 2$ then $x^2 > 4$*. True.
- "$x > 2$ if $x^2 > 4$" has hypothesis "$x^2 > 4$": *if $x^2 > 4$ then $x > 2$*. False, with counterexample $x = -3$.

A useful check is to rewrite the sentence with the "if" clause moved to the front. If the meaning stays the same, as it always does for plain "if", you have it right.

The most important consequence is about truth. "A if B" is false in exactly one situation: when B is true and A is false. So to find a counterexample to "for all $x$, A($x$) if B($x$)", search for a value that makes **B** true and **A** false. Students who forget the reversal search for A true and B false, and find "counterexamples" that are nothing of the kind.

Many other English phrases behave exactly like "if" and put the hypothesis after them:

- "A **provided that** B" and "A **provided** B": if B then A.
- "A **whenever** B": if B then A. ("$f(x) > 0$ whenever $x > 1$" means *if $x > 1$ then $f(x) > 0$*.)
- "A **as long as** B": if B then A.
- "A **when** B": if B then A.
- "A **given that** B" (when used as a claim, not as a supposition): if B then A.

In each case, the clause introduced by the connecting phrase is the hypothesis.

# "A only if B": why it means if A then B
This is the hardest idea in the lesson, and it is where most marks are lost, so we will look at it from four different directions. Each one should independently convince you. If one of them clicks, use it in the exam.

**Way 1: what "only" rules out.** The word "only" is a restriction. "A only if B" says that A can happen only in situations where B holds. So A never happens without B. Let us list the four situations and see which one "A only if B" forbids:

| A | B | Is this allowed by "A only if B"? |
|---|---|---|
| true | true | Yes: A happened, and B was there, as required. |
| true | false | **No**: A happened without B, which is exactly what "only if" forbids. |
| false | true | Yes: B being true does not force A to happen. |
| false | false | Yes: A did not happen, so nothing was claimed. |

The single forbidden row is A true with B false. That is precisely the single falsifying row of *if A then B*. Two statements that are false in exactly the same situations are logically equivalent. So "A only if B" is *if A then B*.

::: viz truthtable vars=A,B quiz=yes | Column 1 is "A only if B" (if A then B); column 2 is "A if B" (if B then A). Fill both using the single forbidden row of each, then check.
A -> B
B -> A
:::

**Way 2: an everyday example that cannot be misread.** Consider "you may board the plane only if you have a boarding pass". Nobody thinks this means "if you have a boarding pass, you may board": you might have a pass but arrive after the gate closes, or be refused for carrying something dangerous. What it does mean is that anyone who boards has a pass. In standard form: *if you board, then you have a boarding pass*. The boarding pass is required for boarding; it does not guarantee boarding. "Only if" introduces a requirement.

**Way 3: through the contrapositive.** "A only if B" says that without B, there is no A. That is: *if not B then not A*. And you know from the previous lesson that *if not B then not A* is the contrapositive of *if A then B*, and is logically equivalent to it. So "A only if B" is *if A then B*. This is often the fastest way to see it in the exam: read "only if B" as "not without B".

**Way 4: numerically, with a variable.** Take real $x$ and the statement "$x = 3$ only if $x^2 = 9$". Translate: *if $x = 3$ then $x^2 = 9$*. The only value with $x = 3$ is 3 itself, and $3^2 = 9$, so the statement is true. Now try reading it the wrong way, as *if $x^2 = 9$ then $x = 3$*: that is false, because $x = -3$ gives $x^2 = 9$ but $x \ne 3$. So the two readings give different truth values, and only one of them can be what the sentence means. Ask yourself which is a sensible thing to say: "being equal to 3 is possible only for numbers whose square is 9". Yes, that is plainly true. The correct reading is *if $x = 3$ then $x^2 = 9$*.

That was the answer to the first half of the opening prediction: "$x = 3$ only if $x^2 = 9$" is **true**. The second half, "$x = 3$ if $x^2 = 9$", means *if $x^2 = 9$ then $x = 3$*, which is **false** (take $x = -3$).

Here is the summary in a form worth writing on the inside of your eyelids. In both forms, find the word "if":

- In "A **if** B", the word "if" sits before B, so B is the hypothesis: B $\Rightarrow$ A.
- In "A **only if** B", the word "only" turns B into a requirement, so A is the hypothesis and B the conclusion: A $\Rightarrow$ B.

A memory hook used by many teachers: **"if" points backwards, "only if" points forwards**. In "A if B" the arrow goes from right to left ($A \Leftarrow B$); in "A only if B" the arrow goes from left to right ($A \Rightarrow B$), in the same direction you read.

Pause and predict: translate "a triangle is right-angled only if the square on its longest side equals the sum of the squares on the other two sides". Which statement is the hypothesis? (Answer: "the triangle is right-angled" is the hypothesis. The sentence is Pythagoras' theorem: *if a triangle is right-angled, then $a^2 + b^2 = c^2$*.)

# The set picture for "if" and "only if"
In the lesson on *if A then B*, you saw that *for all $x$, if A($x$) then B($x$)* means exactly that the set of values making A true is a **subset** of the set making B true. Let us apply this to our two forms. Write $S_A$ for the set where A holds and $S_B$ for the set where B holds.

- "A only if B" means *if A then B*, so it says $S_A \subseteq S_B$. **The "only if" side is the smaller set, inside the other.**
- "A if B" means *if B then A*, so it says $S_B \subseteq S_A$. **The "if" side is the smaller set, inside the other.**

The picture gives a second way to remember the direction. "Only" is a restricting word, and the thing it restricts lives inside a bigger region: everything in $S_A$ is restricted to lie within $S_B$. "Only if B" draws a fence (the set $S_B$) and says A can only live inside the fence.

Here is the picture in action with intervals. For real $x$, let A be $0 < x < 1$ and B be $x < 5$. Then $S_A = (0, 1)$ and $S_B = (-\infty, 5)$. Since $(0, 1) \subseteq (-\infty, 5)$:

- "$0 < x < 1$ only if $x < 5$" is **true** (the small set is on the "only if" left).
- "$x < 5$ if $0 < x < 1$" is **true** (the small set is on the "if" right).
- "$0 < x < 1$ if $x < 5$" is **false**: it claims $(-\infty, 5) \subseteq (0, 1)$, broken by $x = 2$.
- "$x < 5$ only if $0 < x < 1$" is **false**, for the same reason and with the same counterexample.

::: viz numberline from=-2 to=7 int=no x=0.5 | "$0 < x < 1$ only if $x < 5$", that is, if $0 < x < 1$ then $x < 5$. Drag x: the verdict never turns red, because the A band sits inside the B band.
A: x > 0 and x < 1
B: x < 5
:::

::: viz numberline from=-2 to=7 int=no x=0.5 | "$0 < x < 1$ if $x < 5$", that is, if $x < 5$ then $0 < x < 1$. Now the big set is the hypothesis. Drag x to find a counterexample such as $x = 2$.
A: x < 5
B: x > 0 and x < 1
:::

Notice how the four sentences pair up: the first two say the same thing, and so do the last two. When you are unsure, draw two intervals on a number line, decide which is inside which, and then check whether the sentence puts the smaller set in the "only if" position or the "if" position.

# A second way to read "only if": the contrapositive and "not without"
Sometimes "only if" sentences are long, and holding a four-row table in your head is slow. The fastest reliable translation for long sentences uses the contrapositive.

> "A only if B" means "**not B, so not A**": without B, A cannot happen.

For example: "the function $f$ has an inverse only if $f$ is one-to-one". Read it as "if $f$ is not one-to-one, then $f$ has no inverse". That is obviously the intended meaning (a function that sends two inputs to the same output cannot be undone), and it is the contrapositive of *if $f$ has an inverse, then $f$ is one-to-one*.

Why is this route so robust? Because it matches the way "only" works in ordinary sentences with no "if" in them at all:

- "Only members can vote" means "non-members cannot vote", that is, *if you are not a member, you cannot vote*, which is equivalent to *if you vote, you are a member*.
- "Only prime numbers have exactly two factors" means *if a number has exactly two factors, then it is prime*.
- "Only even numbers are divisible by 4" means *if a number is divisible by 4, then it is even*.

Look at the last one carefully, because it is a frequent TMUA disguise. "Only P are Q" puts the **requirement** P first and the **hypothesis** Q second: *if Q then P*. It is the reverse of "all P are Q", which means *if P then Q*. So "only even numbers are divisible by 4" is true, while "all even numbers are divisible by 4" is false ($n = 2$).

::: viz venn | "Only even numbers are divisible by 4". Shade "not even", then "not divisible by 4": the first region lies inside the second, so without B there is no A.
A: divisible by 4
B: even
subset: A in B
preset: not B | Not even
preset: not A | Not divisible by 4
preset: A -> B | If divisible by 4 then even
:::

Pause and predict: is "only positive numbers have real square roots" true or false, for real numbers? (Translate: *if a number has a real square root, then it is positive*. The number 0 has the real square root 0 and is not positive. So the statement is false, and the correct version is "only non-negative numbers have real square roots". Boundary values strike again.)

# "Only if" is not "if and only if", and "if" in definitions
Two opposite mistakes are worth separating.

**Mistake 1: reading "only if" as "if and only if".** In speech, "you get pudding only if you eat your vegetables" often carries the extra suggestion "and if you do eat them, you will get pudding". Mathematics never adds that suggestion. "A only if B" says nothing about what happens when B is true. B is required, not sufficient. If a setter wants both directions, the question will say "if and only if", or will state both "A if B" and "A only if B" separately. The combination of the two is the topic of the lesson *A if and only if B*:

$$(\text{A if B}) \text{ and } (\text{A only if B}) \;\equiv\; (\text{if B then A}) \text{ and } (\text{if A then B}) \;\equiv\; \text{A if and only if B}.$$

This is exactly where the phrase "if and only if" comes from: it is literally "if" and "only if" joined by "and". The "if" half gives one direction, the "only if" half gives the other.

**Mistake 2: being thrown by "if" in definitions.** Textbooks write definitions such as "an integer $n$ is called **even** if $n = 2k$ for some integer $k$". Read literally, that is only "A if B". But a definition is a statement about what a word means, and by convention a definition written with "if" is always understood as "if and only if": an integer that is not of the form $2k$ is not even. This convention applies **only to definitions**, which are usually signalled by bold or italic type and words like "is called", "is said to be" or "we define". In a theorem, a claim or a TMUA statement, "if" means exactly "if", and nothing more. Do not carry the definition habit into reasoning about claims.

A quick way to see the difference: "a number is called prime if it has exactly two positive factors" is a definition, so non-primes are exactly the numbers without exactly two factors. But "the bells ring if it is Sunday" is a claim, and it says nothing about whether the bells ring on Saturday.

# Disguises in English: only, unless, only when, just in case
Setters vary their wording so that you cannot pattern-match. Here is a reference list, with the standard form for each. In every row, A and B are statements.

| Wording | Standard form |
|---|---|
| A if B | if B then A |
| A only if B | if A then B |
| A only when B | if A then B |
| A provided (that) B | if B then A |
| A whenever B | if B then A |
| A as long as B | if B then A |
| Only if B, A | if A then B |
| Only P are Q | if Q then P |
| All P are Q | if P then Q |
| No P are Q | if P then not Q |
| A unless B | if not B then A |
| A is sufficient for B | if A then B |
| A is necessary for B | if B then A |

Two rows need a closer look.

**"Unless".** "A unless B" means that A holds except possibly when B holds: *if not B then A*. For example, "the match goes ahead unless it rains" means *if it does not rain, the match goes ahead*. Using the equivalence *if X then Y* $\equiv$ *(not X) or Y* with X = not B and Y = A, we get

$$\text{A unless B} \;\equiv\; \text{if not B then A} \;\equiv\; \text{B or A}.$$

So "unless" is logically just inclusive **or**. "The match goes ahead unless it rains" claims that at least one of "the match goes ahead" and "it rains" is true. In particular, it does **not** claim that the match is off if it rains: the match might go ahead in the rain. Everyday speech often reads "unless" as "if and only if not", and once again mathematics refuses to add that extra meaning.

**"Only when".** "A only when B" works exactly like "A only if B": *if A then B*. "The alarm sounds only when the door is opened" says that whenever the alarm sounds, the door has been opened. It does not say that opening the door always sets it off.

There is also a phrase you may meet in university texts: "A **just in case** B" or "A **precisely when** B", which mean "A if and only if B". These are rare in the TMUA, but if you see them, they assert both directions.

The necessary and sufficient rows are developed fully in their own lesson, but notice how they line up with "if" and "only if": "A is necessary for B" is "B only if A", that is, *if B then A*, and the TMUA notes indeed write "A is necessary for B" as "A if B". The necessary condition is always the one introduced by "only if"; the sufficient condition is always the one introduced by "if".

# The arrows: implies, is implied by, is equivalent to
A-level specifications and university courses use three arrows, and you need to read them as fluently as you read the words. The A-level notation lists give them as follows.

- $A \Rightarrow B$: "A implies B", *if A then B*, equivalently **A only if B**.
- $A \Leftarrow B$: "A is implied by B", *if B then A*, equivalently **A if B**.
- $A \Leftrightarrow B$: "A implies and is implied by B", **A if and only if B**.

The arrow always points from hypothesis to conclusion. So:

$$\text{A only if B} \;\equiv\; A \Rightarrow B, \qquad \text{A if B} \;\equiv\; A \Leftarrow B \;\equiv\; B \Rightarrow A.$$

This gives a third memory aid: write A and B in the order the sentence gives them. "Only if" gets a forward arrow $\Rightarrow$. Plain "if" gets a backward arrow $\Leftarrow$. "If and only if" gets both, $\Leftrightarrow$.

The TMUA specification says candidates will not be asked to *use* symbolic notation, but the TMUA papers and notes sometimes display it, A-level mark schemes expect it, and every university course is written in it. More importantly, writing the arrow in the margin is the quickest way to record your translation during the exam. When you read "A only if B", write $A \Rightarrow B$ next to it, then forget the English.

A warning about the arrows in written proofs. At A level and beyond, if you write $\Leftrightarrow$ between two lines of working, you are claiming that each line implies the other. If one of the steps works only one way (for example squaring both sides, or multiplying by an expression that could be zero), the $\Leftrightarrow$ is false and examiners will penalise it. Use $\Rightarrow$ when you only know the forward direction. This is "only if" in action: the first line holds only if the second does.

# Truth and counterexamples for "if" and "only if" statements
Now put the pieces together for statements with a variable. Each carries a hidden "for all" over the stated set, just as in the lesson on *if A then B*. The method is always the same:

1. Translate to standard form *for all $x$ in S, if H($x$) then C($x$)*.
2. Hunt for a value of $x$ with H true and C false.
3. If you find one, the statement is false and that value is a counterexample. If none can exist, the statement is true.

The only new element is step 1, which tells you which clause is the hypothesis H. Get step 1 wrong and steps 2 and 3 answer a different question.

Let us do this carefully for four statements about real $x$, using A: $x^2 < 9$ and B: $x < 3$. Solving, $S_A = (-3, 3)$ and $S_B = (-\infty, 3)$, so $S_A \subseteq S_B$ but not the other way round.

| Statement | Standard form | Verdict |
|---|---|---|
| $x^2 < 9$ only if $x < 3$ | if $x^2 < 9$ then $x < 3$ | true, since $(-3, 3) \subseteq (-\infty, 3)$ |
| $x^2 < 9$ if $x < 3$ | if $x < 3$ then $x^2 < 9$ | false: $x = -4$ |
| $x < 3$ only if $x^2 < 9$ | if $x < 3$ then $x^2 < 9$ | false: $x = -4$ |
| $x < 3$ if $x^2 < 9$ | if $x^2 < 9$ then $x < 3$ | true |

The counterexample $x = -4$ is chosen to make the hypothesis $x < 3$ true and the conclusion $x^2 < 9$ false: $-4 < 3$ and $(-4)^2 = 16 \ge 9$. A value like $x = 5$ is useless here: it makes the hypothesis $x < 3$ false, so it is a vacuous case and cannot break the statement.

The **counterexample rule** for each form, worth stating explicitly:

- A counterexample to "A **if** B" makes **B true and A false**.
- A counterexample to "A **only if** B" makes **A true and B false**.

Both are just "hypothesis true, conclusion false", once you know which clause is which.

A related consequence: the negation of "A only if B" is "A and not B", and the negation of "A if B" is "B and not A". Neither negation contains an "if". This follows directly from the negation of *if H then C*, which is *H and not C*.

# How TMUA tests this, and a method for each type
**Type 1: which statement is equivalent to this one?** You are given a sentence such as "P only if Q" and asked which option says the same thing. Method: translate the given sentence and every option into standard form (write the arrow beside each). Then match. Expect wrong options that are the converse ("Q only if P", "P if Q") and options that are the inverse ("not P only if not Q"). The contrapositive ("not Q only if not P", or "if not Q then not P") is a correct equivalent and is often the intended answer, precisely because it looks different.

**Type 2: is this "only if" statement true?** Method: translate, identify the hypothesis set and the conclusion set, and check whether the first sits inside the second. For inequalities, solve both and compare intervals. Check boundary values and negative values deliberately.

**Type 3: which value is a counterexample?** Method: translate first. Then discard every option that makes the hypothesis false or the conclusion true. If nothing remains, the answer is "none of these" and the statement is true.

**Type 4: what can be deduced?** You are given several statements written in mixed forms ("if", "only if", "unless") and asked what must follow. Method: rewrite every statement as an arrow. Then chain the arrows forwards from known truths and backwards (by contrapositive) from known falsehoods, and keep only conclusions that hold in every consistent case.

**Type 5: parameter questions.** "For which values of $k$ is it true that $x > k$ only if $x^2 > 4$?" Method: translate (*if $x > k$ then $x^2 > 4$*), write the condition as "hypothesis set inside conclusion set", and solve for $k$, testing the boundary.

In all five types the step that decides the mark is the translation. Do it in writing every time, even when you feel sure. It takes five seconds and removes the single biggest source of error in this topic.

# Worked examples
::: example d1 | Translating six sentences
Rewrite each sentence in the form *if … then …*, then state whether it is true. In (a) to (d), $n$ is a positive integer; in (e) and (f), $x$ is a real number.

(a) $n$ is odd if $n^2$ is odd.
(b) $n$ is a multiple of 10 only if $n$ is a multiple of 5.
(c) $n$ is a multiple of 5 only if $n$ is a multiple of 10.
(d) Only multiples of 3 are multiples of 9.
(e) $x > 1$ whenever $x^2 > 1$.
(f) $|x| < 2$ unless $x \ge 2$.
--- solution
(a) The clause after "if" is the hypothesis: *if $n^2$ is odd, then $n$ is odd*. **True.** By the contrapositive: if $n$ is even, $n = 2k$, so $n^2 = 4k^2$ is even.

(b) "Only if" makes the first clause the hypothesis: *if $n$ is a multiple of 10, then $n$ is a multiple of 5*. **True**, since $10k = 5(2k)$.

(c) *If $n$ is a multiple of 5, then $n$ is a multiple of 10.* **False**: $n = 5$ is a multiple of 5 but not of 10.

(d) "Only P are Q" means *if Q then P*: *if $n$ is a multiple of 9, then $n$ is a multiple of 3*. **True**, since $9k = 3(3k)$.

(e) "Whenever" introduces the hypothesis: *if $x^2 > 1$, then $x > 1$*. **False**: $x = -2$ gives $x^2 = 4 > 1$ but $-2 \le 1$.

(f) "A unless B" means *if not B then A*: *if $x < 2$, then $|x| < 2$*. **False**: $x = -5$ satisfies $x < 2$ but $|-5| = 5 \ge 2$. (Equivalently, "A or B" reads "$|x| < 2$ or $x \ge 2$", which fails at $x = -5$.)

Notice that (b) and (c) use the same two clauses and differ only in order, and get opposite verdicts. That is the whole topic in one pair.
:::

::: example d2 | Two readings, two verdicts
For real numbers $x$, decide whether each statement is true or false, giving a proof or a counterexample.

(a) $x^2 < 4$ only if $x < 2$.
(b) $x^2 < 4$ if $x < 2$.
(c) $x^3 < 8$ if and only if $x < 2$.
--- solution
First solve the conditions as sets: $x^2 < 4 \iff -2 < x < 2$, so the A-set is $(-2, 2)$ and the B-set for $x < 2$ is $(-\infty, 2)$.

(a) Translate: *if $x^2 < 4$ then $x < 2$*. The hypothesis set $(-2, 2)$ is contained in the conclusion set $(-\infty, 2)$. So every $x$ with $x^2 < 4$ satisfies $x < 2$. **True.**

(b) Translate: *if $x < 2$ then $x^2 < 4$*. We need the hypothesis true and the conclusion false: $x < 2$ but $x^2 \ge 4$. Take $x = -3$: $-3 < 2$ and $9 \ge 4$. **False**, counterexample $x = -3$.

(c) Here both directions are claimed. The function $x \mapsto x^3$ is strictly increasing on the real numbers (if $u < v$ then $v^3 - u^3 = (v - u)(v^2 + uv + u^2)$, and the second factor is positive unless $u = v = 0$, because $v^2 + uv + u^2 = (v + \tfrac{u}{2})^2 + \tfrac{3u^2}{4}$). So $x^3 < 8 = 2^3$ exactly when $x < 2$. **True.**

Mark-scheme point: in (b), a counterexample earns the mark only if you show both that it satisfies the hypothesis and that it fails the conclusion. "$x = -3$ works" without the two checks is not a complete answer.
:::

::: example d2 | The parameter fence
For real numbers $x$ and a constant $a$:

(a) Find all values of $a$ for which "$x^2 - 3x + 2 < 0$ only if $|x - a| < 1$" is true for every real $x$.
(b) Find all values of $a$ for which "$x^2 - 3x + 2 < 0$ if $|x - a| < 1$" is true for every real $x$.
--- solution
Solve each condition. $x^2 - 3x + 2 = (x - 1)(x - 2) < 0$ exactly when $1 < x < 2$, so the first set is $P = (1, 2)$. And $|x - a| < 1$ exactly when $a - 1 < x < a + 1$, so the second set is $Q = (a - 1, a + 1)$.

(a) "P-condition only if Q-condition" means *if $x \in P$ then $x \in Q$*, that is, $P \subseteq Q$:
$$(1, 2) \subseteq (a - 1, a + 1) \iff a - 1 \le 1 \text{ and } a + 1 \ge 2 \iff 1 \le a \le 2.$$
Check the boundary $a = 1$: $Q = (0, 2)$, which contains $(1, 2)$. Good. Check $a = 2$: $Q = (1, 3)$, which contains $(1, 2)$. Good. Check $a = 0.9$: $Q = (-0.1, 1.9)$, and $x = 1.95$ is in $P$ but not in $Q$, a counterexample. So the answer is $1 \le a \le 2$.

(b) "P-condition if Q-condition" means *if $x \in Q$ then $x \in P$*, that is, $Q \subseteq P$. But $Q$ is an open interval of length 2 and $P$ is an open interval of length 1, and a longer interval cannot fit inside a shorter one. Concretely, $Q$ contains both $a - 0.9$ and $a + 0.9$, which are $1.8$ apart, while any two points of $P$ are less than 1 apart. So **no value of $a$** works.

The two halves differ only in "only", and the answers are an interval of values versus no values at all.
:::

::: example d3 | Deduction from mixed wordings
A college library has these rules, all of which are true.

1. A student may borrow a reference book only if they have a staff signature.
2. A student has a staff signature if they are on the research course.
3. A student is on the research course unless they are a first-year.

Priya is not a first-year. Which of the following must be true?

I. Priya has a staff signature.
II. Priya may borrow a reference book.
III. If Priya has borrowed a reference book, she has a staff signature.
--- solution
Translate each rule into an arrow, writing B for "may borrow a reference book", S for "has a staff signature", R for "on the research course" and F for "is a first-year".

1. "B only if S" gives $B \Rightarrow S$.
2. "S if R" gives $R \Rightarrow S$.
3. "R unless F" gives $\text{not } F \Rightarrow R$.

We know: not F (Priya is not a first-year).

From rule 3, not F gives R. From rule 2, R gives S. So **I is true**.

For II we would need an arrow ending at B. Rule 1 points **from** B to S, so knowing S tells us nothing about B. Concluding B from S would be affirming the consequent. **II need not be true.** (The rule says a signature is required, not that it is enough.)

III is rule 1 applied to Priya: if she has borrowed one, then (since "may borrow" was satisfied) she has a signature. In fact we already know she has a signature, so III is true in any case: its conclusion is true. **III must be true.**

Answer: **I and III only**. The decisive step was translating "only if" in rule 1 as $B \Rightarrow S$; a student who reads it as $S \Rightarrow B$ chooses "I, II and III".
:::

::: example d3 | Reading a theorem correctly
A textbook states: "A positive integer $n > 1$ is prime only if $2^{n} - 2$ is divisible by $n$."

(a) Write the statement in the form *if … then …*.
(b) Check it for $n = 2, 3, 4, 5, 6, 7$.
(c) A student says: "So to test whether a number is prime, just check whether $n$ divides $2^n - 2$." Explain the logical error.
(d) The number $341 = 11 \times 31$ divides $2^{341} - 2$. What does this show?
--- solution
(a) "Only if" makes the first clause the hypothesis: *if $n$ is prime, then $n$ divides $2^n - 2$*. (This is a special case of Fermat's little theorem, which is studied in the modular arithmetic lessons.)

(b) $2^2 - 2 = 2$, divisible by 2. $2^3 - 2 = 6$, divisible by 3. $2^4 - 2 = 14$, not divisible by 4. $2^5 - 2 = 30$, divisible by 5. $2^6 - 2 = 62$, not divisible by 6. $2^7 - 2 = 126 = 7 \times 18$, divisible by 7. So for these values, $n$ divides $2^n - 2$ exactly when $n$ is prime. The composite values 4 and 6 fail the divisibility, which is consistent with the statement (their hypothesis "$n$ is prime" is false, so they are vacuous cases).

(c) The theorem says divisibility is **required** for primality (prime $\Rightarrow$ divides). The student's test uses it as if it were **enough** (divides $\Rightarrow$ prime), which is the converse, and the theorem says nothing about the converse. The test is valid in one direction only: if $n$ does **not** divide $2^n - 2$, then by the contrapositive $n$ is definitely **not** prime. That is how 4 and 6 are correctly rejected.

(d) 341 is composite yet divides $2^{341} - 2$. So the converse statement *if $n$ divides $2^n - 2$ then $n$ is prime* is false, with counterexample $n = 341$. The original "only if" statement is unaffected: 341 is not prime, so it is a vacuous case. Composite numbers like 341 that pass this test are called pseudoprimes to base 2, and they are why real primality tests use more than this one check.
:::

::: stretch | A necessary condition for three real roots
Let $f(x) = x^3 + px + q$, where $p$ and $q$ are real constants.

(a) Prove that "$f$ has three distinct real roots only if $p < 0$".
(b) Show that "$f$ has three distinct real roots if $p < 0$" is false.
(c) Find a condition on $p$ and $q$ such that "$f$ has three distinct real roots if and only if (your condition)" is true, and prove it.
--- solution
(a) Translate: *if $f$ has three distinct real roots, then $p < 0$*. Prove the contrapositive: *if $p \ge 0$, then $f$ does not have three distinct real roots*. Suppose $p \ge 0$. Then $f'(x) = 3x^2 + p \ge 0$ for all $x$, with equality at most at $x = 0$ (and only when $p = 0$), so $f$ is strictly increasing. A strictly increasing function takes each value at most once, so $f(x) = 0$ has at most one real root. Hence $f$ cannot have three distinct real roots. The contrapositive is proved, so the original statement is true.

(b) Translate: *if $p < 0$, then $f$ has three distinct real roots*. Take $p = -1$, $q = 10$, so $f(x) = x^3 - x + 10$. Then $f'(x) = 3x^2 - 1 = 0$ at $x = \pm\tfrac{1}{\sqrt3}$. The smaller of the two turning values is the local minimum $f\!\left(\tfrac{1}{\sqrt3}\right) = \tfrac{1}{3\sqrt3} - \tfrac{1}{\sqrt3} + 10 = 10 - \tfrac{2}{3\sqrt3} > 0$. Both turning values are positive, so the graph crosses the axis only once (to the left of both turning points). The hypothesis $p < 0$ is true and the conclusion is false: a counterexample.

(c) Suppose $p < 0$ (by (a) this is necessary) and let $s = \sqrt{-p/3} > 0$, so $f'(x) = 3(x^2 - s^2)$ has zeros at $\pm s$, with a local maximum at $-s$ and a local minimum at $s$. A cubic with positive leading coefficient has three distinct real roots exactly when its local maximum value is positive and its local minimum value is negative, that is, when $f(-s) f(s) < 0$. (If the product is positive, both turning values have the same sign and the graph crosses once; if it is zero, a turning point touches the axis and there is a repeated root.)

Compute, using $s^2 = -p/3$: $f(\pm s) = \pm s(s^2 + p) + q = \pm s \cdot \tfrac{2p}{3} + q$. So
$$f(-s) f(s) = q^2 - \tfrac{4p^2}{9} s^2 = q^2 - \tfrac{4p^2}{9}\cdot\left(-\tfrac{p}{3}\right) = q^2 + \tfrac{4p^3}{27}.$$
So three distinct real roots occur exactly when $q^2 + \tfrac{4p^3}{27} < 0$, that is, $4p^3 + 27q^2 < 0$. This condition already forces $p < 0$, so it covers both cases, and the true statement is: *$f$ has three distinct real roots if and only if $4p^3 + 27q^2 < 0$*.

Check with (b): $p = -1$, $q = 10$ gives $-4 + 2700 > 0$, so not three roots, as found. Check with $f(x) = x^3 - 3x$ (roots $0, \pm\sqrt3$): $4(-27) + 0 = -108 < 0$. Good.

The structure of the whole problem is the structure of this lesson: $p < 0$ is a condition that three roots occur **only if**; $4p^3 + 27q^2 < 0$ is the condition that three roots occur **if and only if**.
:::

# Common mistakes
- Translating "A only if B" as *if B then A*. It is *if A then B*: the clause after "only if" is the conclusion, a requirement.
- Translating "A if B" as *if A then B*. The clause after "if" is always the hypothesis, wherever it sits in the sentence.
- Reading "only if" as "if and only if". "Only if" gives one direction; it says B is required, not that B is enough.
- Carrying the definition convention ("if" means "iff" in a definition) into claims and theorems, where "if" means only "if".
- Confusing "only P are Q" (*if Q then P*) with "all P are Q" (*if P then Q*).
- Reading "A unless B" as "A if and only if not B". It means only *if not B then A*, which is "A or B".
- Choosing a counterexample from the wrong clause: for "A if B" the counterexample needs B true and A false.
- Writing $\Leftrightarrow$ between lines of working when only $\Rightarrow$ is justified.
- Forgetting boundary and negative values when comparing solution sets of inequalities.

# Exam technique
- Write an arrow in the margin for every sentence the moment you read it: "only if" gets $\Rightarrow$ in reading order, "if" gets $\Leftarrow$ in reading order. Then reason only with arrows.
- If you hesitate over "only if", use the contrapositive reading "not B, so not A" on a familiar example, such as "you board only if you have a boarding pass".
- For inequality questions, solve both conditions to sets, then ask which set must sit inside which. The "only if" clause's set is the inner one.
- When an option is the contrapositive of the given statement in different words, it is equivalent. TMUA often hides the correct answer this way.
- When two options differ by the word "only", slow down. Exactly one of them is usually the converse of the other.
- Always verify a counterexample against both the hypothesis and the conclusion, in writing.
- There is no penalty for wrong answers in the TMUA: eliminate options built on the converse, then choose among the rest.

# Board notes
- TMUA: "A if B" and "A only if B" are listed explicitly under Arg1 of the content specification, alongside *if A then B*, "if and only if", the converse and the contrapositive. Questions are in words; symbolic notation is not required, though it is a useful private shorthand.
- A-level Mathematics (AQA 7357, Edexcel 9MA0, OCR H240): the notation appendices define $\Rightarrow$ as "implies", $\Leftarrow$ as "is implied by" and $\Leftrightarrow$ as "implies and is implied by". The words "only if" appear mainly through these symbols and in proof questions; mark schemes penalise $\Leftrightarrow$ where only one direction holds.
- STEP and MAT: "only if" appears constantly in the wording of questions ("show that the equation has a real root only if…"), and many lost marks come from proving the wrong direction.
- Cambridge Part IA Discrete Mathematics: "if", "only if" and "iff" are defined as here in the first lectures on propositional logic, and proofs of "iff" statements are expected to be split into the "if" direction and the "only if" direction, each labelled.

# Connections
- If A then B: the standard form into which every wording in this lesson is translated.
- A if and only if B: the conjunction of "A if B" and "A only if B".
- Converse of a statement: "A if B" and "A only if B" are converses of each other.
- Contrapositive of a statement: "A only if B" is most easily read as "if not B then not A".
- Necessary and sufficient conditions: the "only if" clause is necessary, the "if" clause is sufficient.
- Proof: a proof of "A iff B" has an "if" part ($B \Rightarrow A$) and an "only if" part ($A \Rightarrow B$).
- Modular arithmetic: Fermat's little theorem is a classic "only if" (a necessary test for primality) whose converse is false.

# Summary
- "A if B" means *if B then A*. "A only if B" means *if A then B*.
- The clause straight after "if" is the hypothesis; the clause straight after "only if" is the conclusion (a requirement).
- "Only if B" reads naturally as "not without B": *if not B then not A*, the contrapositive of *if A then B*.
- In sets: the "only if" clause's set sits inside the other; the "if" clause's set sits inside the other.
- In symbols: A only if B is $A \Rightarrow B$; A if B is $A \Leftarrow B$; both together are $A \Leftrightarrow B$.
- "Only P are Q" is *if Q then P*; "A unless B" is *if not B then A*, equivalent to "A or B".
- "Only if" never means "if and only if" in a claim; "if" means "iff" only in definitions.
- A counterexample to "A if B" has B true and A false; to "A only if B" it has A true and B false.

# Sources
- UAT-UK, *TMUA Content Specification*, Section 2 (Arg1: if A then B, A if B, A only if B, A if and only if B, converse, contrapositive).
- UAT-UK, *Notes on Logic and Proof* (also hosted by the University of Cambridge STEP support pages), sections on "if", "only if" and "if and only if", including the church bells and $x = 3$ only if $x^2 = 9$ examples.
- AQA 7357 A-level Mathematics specification, Section 3.1 Overarching themes (OT1: mathematical argument, language and proof) and the mathematical notation appendix.
- Richard Hammack, *Book of Proof*, chapter 2, section on conditional statements and their English forms.
- Cambridge Computer Science Part IA Discrete Mathematics course pages.

# Retrieval
Q: Write "A if B" in the form if … then ….
A: If B then A.
Q: Write "A only if B" in the form if … then ….
A: If A then B.
Q: Which clause is always the hypothesis in a sentence containing plain "if"?
A: The clause straight after the word "if", wherever it sits in the sentence.
Q: What is the quickest everyday reading of "A only if B"?
A: "Not without B": if not B then not A, which is the contrapositive of if A then B.
Q: Which arrow matches "A only if B", and which matches "A if B"?
A: A only if B is $A \Rightarrow B$; A if B is $A \Leftarrow B$.
Q: Translate "only P are Q".
A: If Q then P (the reverse of "all P are Q").
Q: Translate "A unless B", and give its "or" form.
A: If not B then A; equivalently A or B.
Q: In a claim, does "only if" mean "if and only if"?
A: No. It gives one direction only: B is required for A, not enough for A.
Q: When does "if" mean "if and only if"?
A: Only in definitions, by convention ("n is called even if n = 2k").
Q: What must a counterexample to "A if B" do?
A: Make B true and A false.
Q: In set language, what does "A only if B" say?
A: The set where A holds is a subset of the set where B holds.

# Questions
::: q mcq d1 id=aiob-01 sec=2
Which of the following is logically equivalent to "P only if Q"?
- [ ] If Q then P.
- [x] If P then Q.
- [ ] If not P then not Q.
- [ ] P and Q are both true.
- [ ] P if and only if Q.
--- explanation
"Only if" makes the clause before it the hypothesis and the clause after it a requirement, so "P only if Q" is *if P then Q*. "If Q then P" is the converse (that would be "P if Q"). "If not P then not Q" is the inverse, which is equivalent to the converse. "If and only if" claims both directions, which "only if" does not.
:::

::: q mcq d1 id=aiob-02 sec=3
Which of the following is logically equivalent to "P if Q"?
- [x] If Q then P.
- [ ] If P then Q.
- [ ] P only if Q.
- [ ] If not Q then not P.
- [ ] Q only if not P.
--- explanation
The clause straight after "if" is the hypothesis, so "P if Q" is *if Q then P*. "If P then Q" and "P only if Q" both say the converse. "If not Q then not P" is the inverse of *if Q then P*, which is not equivalent to it.
:::

::: q mcq d2 id=aiob-03 sec=4
For real $x$, which of the following statements is **true**?
- [ ] $x = 5$ if $x^2 = 25$.
- [x] $x = 5$ only if $x^2 = 25$.
- [ ] $x^2 = 25$ only if $x = 5$.
- [ ] $x = 5$ if and only if $x^2 = 25$.
- [ ] None of the above.
--- explanation
"$x = 5$ only if $x^2 = 25$" means *if $x = 5$ then $x^2 = 25$*, which is true. Options 1 and 3 both mean *if $x^2 = 25$ then $x = 5$*, which fails at $x = -5$. The "if and only if" option includes that false direction, so it is false too.
:::

::: q mcq d2 id=aiob-04 sec=5
For real $x$, consider the statements

I. $0 < x < 1$ only if $x^2 < x$.
II. $x^2 < x$ only if $0 < x < 1$.
III. $x < 1$ if $x^2 < x$.

Which are true?
- [ ] I only
- [ ] II only
- [ ] III only
- [ ] I and II only
- [x] I, II and III
--- explanation
$x^2 < x \iff x(x - 1) < 0 \iff 0 < x < 1$, so the two conditions in I and II describe the same set $(0, 1)$, and both I and II are true. III means *if $x^2 < x$ then $x < 1$*: the hypothesis set $(0, 1)$ is inside $(-\infty, 1)$, so III is true too. A student who reads III as *if $x < 1$ then $x^2 < x$* would reject it using $x = -1$, but that is the converse.
:::

::: q mcq d2 id=aiob-05 sec=6
"A function has an inverse only if it is one-to-one." Which of the following says the same thing?
- [ ] If a function is one-to-one, then it has an inverse.
- [x] If a function is not one-to-one, then it does not have an inverse.
- [ ] If a function does not have an inverse, then it is not one-to-one.
- [ ] A function is one-to-one only if it has an inverse.
- [ ] A function has an inverse if it is one-to-one.
--- explanation
"A only if B" is *if A then B*, here *if it has an inverse then it is one-to-one*, and its contrapositive is *if it is not one-to-one, then it has no inverse*. Options 1, 4 and 5 are all the converse. Option 3 is the inverse (if not A then not B), which is equivalent to the converse, not to the original.
:::

::: q mcq d2 id=aiob-06 sec=6
For positive integers, which statement is **false**?
- [ ] Only even numbers are multiples of 4.
- [ ] Only numbers greater than 1 are prime.
- [x] Only multiples of 4 are even.
- [ ] Only multiples of 3 are multiples of 6.
- [ ] Only odd numbers are one more than a multiple of 4.
--- explanation
"Only P are Q" means *if Q then P*. Option 3 says *if a number is even, then it is a multiple of 4*, false for 2. The others: multiples of 4 are even; primes exceed 1; multiples of 6 are multiples of 3; and $4k + 1$ is odd. All true.
:::

::: q mcq d2 id=aiob-07 sec=7
A textbook says: "An integer is called **square-free** if no square of a prime divides it." Which reading is correct?
- [ ] It is a claim that every integer with no square prime factor is square-free, and says nothing about other integers.
- [x] It is a definition, so it means "an integer is square-free if and only if no square of a prime divides it".
- [ ] It means "an integer is square-free only if a square of a prime divides it".
- [ ] It is a vacuous statement.
- [ ] It means that every integer is square-free.
--- explanation
Definitions written with "if" are understood, by convention, as "if and only if": the word "square-free" applies exactly to the integers described. The first option would be the right reading of a claim, but this is a definition (signalled by "is called" and the bold term). This convention never applies to claims or theorems.
:::

::: q mcq d2 id=aiob-08 sec=8
"The concert goes ahead unless it is cancelled by the council." Which is logically equivalent to this statement?
- [ ] If the council cancels it, the concert does not go ahead.
- [ ] The concert goes ahead if and only if the council does not cancel it.
- [x] The concert goes ahead or the council cancels it (or both).
- [ ] If the concert goes ahead, the council did not cancel it.
- [ ] The concert goes ahead and the council does not cancel it.
--- explanation
"A unless B" means *if not B then A*, which is equivalent to "A or B". It makes no claim about what happens when B is true, so the first two options add a meaning that is not there, and the fourth is the converse of *if not B then A*. The last option is far too strong.
:::

::: q mcq d2 id=aiob-09 sec=9
Which of the following correctly matches the sentence "A is implied by B"?
- [ ] $A \Rightarrow B$, which is "A if B".
- [x] $A \Leftarrow B$, which is "A if B".
- [ ] $A \Leftarrow B$, which is "A only if B".
- [ ] $A \Rightarrow B$, which is "A only if B".
- [ ] $A \Leftrightarrow B$.
--- explanation
"A is implied by B" means B implies A: *if B then A*. In symbols that is $A \Leftarrow B$ (the arrow points from B to A), and in words "A if B". $A \Rightarrow B$ is "A only if B", the other direction.
:::

::: q mcq d2 id=aiob-10 sec=10
Consider the statement: "For every positive integer $n$, $n$ is prime if $n^2 + 1$ is even." Which of the following is a counterexample?
- [ ] $n = 2$
- [ ] $n = 3$
- [ ] $n = 4$
- [x] $n = 9$
- [ ] There is no counterexample.
--- explanation
Translate: *if $n^2 + 1$ is even then $n$ is prime*. A counterexample needs $n^2 + 1$ even (so $n$ odd) and $n$ not prime. $n = 9$: $82$ is even and 9 is not prime. $n = 2$ and $n = 4$ make $n^2 + 1$ odd, so the hypothesis is false; $n = 3$ satisfies both parts.
:::

::: q mcq d3 id=aiob-11 sec=10
For real $x$, consider: "$x^2 > 2x$ only if $x > 2$." Which value of $x$ shows that this statement is false?
- [ ] $x = 3$
- [ ] $x = 1$
- [x] $x = -1$
- [ ] $x = 2$
- [ ] The statement is true, so no value does.
--- explanation
Translate: *if $x^2 > 2x$ then $x > 2$*. We need $x^2 > 2x$ with $x \le 2$. $x = -1$: $1 > -2$, and $-1 \le 2$. $x = 3$ satisfies both parts. $x = 1$ gives $1 > 2$, false hypothesis. $x = 2$ gives $4 > 4$, false hypothesis. In sets, $x^2 > 2x$ holds on $(-\infty, 0) \cup (2, \infty)$, which is not inside $(2, \infty)$.
:::

::: q mcq d3 id=aiob-12 sec=11
The following are all true about a particular day:

1. The shop is open only if the owner is present.
2. The owner is present if the roads are clear.
3. The roads are clear unless it snowed.

It did not snow. Which of the following must be true?
- [ ] The shop is open.
- [x] The owner is present.
- [ ] The shop is open and the roads are clear.
- [ ] It is possible that the roads are not clear.
- [ ] Nothing can be concluded.
--- explanation
Arrows: (1) open $\Rightarrow$ owner; (2) clear $\Rightarrow$ owner; (3) not snow $\Rightarrow$ clear. Not snow gives clear, and clear gives owner present. Nothing points into "open": rule 1 points out of it, so knowing the owner is present gives no information about the shop. Option 4 is wrong because the roads must be clear.
:::

::: q mcq d3 id=aiob-13 sec=11
What is the set of all real numbers $k$ for which the statement "for every real $x$, $x > k$ only if $x^2 > 9$" is true?
- [ ] $k > 3$
- [x] $k \ge 3$
- [ ] $k \ge -3$
- [ ] $-3 \le k \le 3$
- [ ] No values of $k$
--- explanation
Translate: *if $x > k$ then $x^2 > 9$*, so $(k, \infty)$ must lie inside $(-\infty, -3) \cup (3, \infty)$, which needs $k \ge 3$. At $k = 3$ every $x > 3$ has $x^2 > 9$. For $k < 3$, the value $x = 3$ (or any $x$ slightly above $k$ in $[-3, 3]$) satisfies $x > k$ but $x^2 \le 9$. Option 1 forgets the boundary.
:::

::: q numeric d2 id=aiob-14 sec=10 answer=5 tol=0
Consider: "For every integer $n$ with $1 \le n \le 30$, $n$ is a multiple of 6 if $n$ is a multiple of 3." How many integers $n$ in this range are counterexamples?
--- explanation
Translate: *if $n$ is a multiple of 3 then $n$ is a multiple of 6*. A counterexample is a multiple of 3 that is not a multiple of 6, that is, an odd multiple of 3: $3, 9, 15, 21, 27$. That is **5** counterexamples. (There are 10 multiples of 3 up to 30, and 5 of them are multiples of 6.) Reading the statement backwards, as *if multiple of 6 then multiple of 3*, would give 0 counterexamples, a sign that the translation matters.
:::

::: q numeric d2 id=aiob-15 sec=10 answer=1 tol=0
Consider: "For every integer $n$ with $1 \le n \le 20$, $n$ is prime only if $n^2 - 1$ is divisible by 3." How many integers $n$ in this range are counterexamples?
--- explanation
Translate: *if $n$ is prime then 3 divides $n^2 - 1$*. For $n$ not a multiple of 3, $n \equiv \pm 1 \pmod 3$, so $n^2 \equiv 1$ and 3 divides $n^2 - 1$. So the only possible prime counterexample is $n = 3$, where $n^2 - 1 = 8$ is not divisible by 3. That gives **1** counterexample.
:::

::: q written d2 id=aiob-16 sec=5 marks=3
For real $x$, determine whether each statement is true or false, justifying your answers.

(a) $x^2 \le 1$ only if $x \le 1$.
(b) $x^2 \le 1$ if $x \le 1$.
--- markscheme
- B1 Translates (a) as "if $x^2 \le 1$ then $x \le 1$" and (b) as "if $x \le 1$ then $x^2 \le 1$" (either translation shown or clearly used).
- B1 (a) true, with justification: $x^2 \le 1 \iff -1 \le x \le 1$, and $[-1, 1] \subseteq (-\infty, 1]$.
- B1 (b) false, with a valid counterexample such as $x = -2$, checked: $-2 \le 1$ but $(-2)^2 = 4 > 1$.
--- model
(a) "A only if B" means *if A then B*, so (a) says: if $x^2 \le 1$ then $x \le 1$. Since $x^2 \le 1 \iff -1 \le x \le 1$, every such $x$ satisfies $x \le 1$. True.
(b) "A if B" means *if B then A*, so (b) says: if $x \le 1$ then $x^2 \le 1$. Take $x = -2$: then $x \le 1$ but $x^2 = 4 > 1$. False.
--- explanation
The two statements have the same clauses in the same order. Only the word "only" differs, and it reverses the arrow and the verdict.
:::

::: q written d3 id=aiob-17 sec=4 marks=4
Explain carefully, using a truth table or a list of cases, why "A only if B" is logically equivalent to "if A then B" and not to "if B then A". Illustrate with an example about real numbers in which the two readings have different truth values.
--- markscheme
- B1 States that "A only if B" rules out exactly the situation in which A is true and B is false (A cannot happen without B).
- B1 States that "if A then B" is also false exactly when A is true and B is false, so the two are equivalent (same truth value in every case).
- B1 Notes that "if B then A" is false in the different situation B true, A false, so it is not equivalent.
- B1 Gives a valid example with different truth values, such as "$x = 3$ only if $x^2 = 9$" (true) versus "if $x^2 = 9$ then $x = 3$" (false at $x = -3$).
--- model
"A only if B" says that A can happen only when B holds, so the one forbidden situation is A true with B false; the other three combinations are all allowed. "If A then B" is false precisely when A is true and B is false, and true otherwise. These two statements are therefore false in exactly the same situation and true in all the others, so they are logically equivalent. By contrast, "if B then A" is false when B is true and A is false, a different situation, so it is not equivalent. Example: for real $x$, "$x = 3$ only if $x^2 = 9$" means *if $x = 3$ then $x^2 = 9$*, which is true; but *if $x^2 = 9$ then $x = 3$* is false, since $x = -3$ gives $x^2 = 9$ and $x \ne 3$.
--- explanation
The core idea is that "only if" introduces a requirement. Two statements are equivalent when they are true in exactly the same situations, so comparing the falsifying rows settles the question.
:::

::: q written d3 id=aiob-18 sec=11 marks=5
For real $x$ and a constant $c$, let P be the statement "$x^2 - 4x < 0$" and Q be the statement "$x < c$".

(a) Find all values of $c$ for which "P only if Q" is true for every real $x$.
(b) Show that there is no value of $c$ for which "P if Q" is true for every real $x$.
--- markscheme
- M1 Solves $x^2 - 4x < 0$ to obtain $0 < x < 4$.
- M1 Translates (a) as "if P then Q", that is $(0, 4) \subseteq (-\infty, c)$.
- A1 Obtains $c \ge 4$, with the boundary $c = 4$ correctly included.
- M1 Translates (b) as "if Q then P", that is $(-\infty, c) \subseteq (0, 4)$.
- A1 Shows this is impossible for every $c$, for example because $x = \min(c, 0) - 1$ satisfies $x < c$ but $x < 0$, so $x^2 - 4x > 0$.
--- model
$x^2 - 4x = x(x - 4) < 0 \iff 0 < x < 4$.
(a) "P only if Q" is *if P then Q*, so we need $(0, 4) \subseteq (-\infty, c)$. This holds exactly when $c \ge 4$ (at $c = 4$ every $x < 4$ is fine; if $c < 4$, then any $x$ with $\max(c, 0) \le x < 4$, such as $x = \tfrac{\max(c,0) + 4}{2}$, is in $(0, 4)$ but not less than $c$). Answer: $c \ge 4$.
(b) "P if Q" is *if Q then P*, so we would need $(-\infty, c) \subseteq (0, 4)$. But for any $c$, $x = \min(c, 0) - 1$ satisfies $x < c$ and $x < 0$, so $x(x - 4) > 0$ (both factors negative) and P fails. So no $c$ works.
--- explanation
The "only if" version puts the bounded set inside an unbounded one, which is possible. The "if" version tries to put an unbounded set inside a bounded one, which is impossible.
:::

::: q mcq d1 id=aiob-19 sec=1 kind=detail
According to this lesson, which memory hook correctly describes the direction of the arrow when A is written first?
- [x] "If" points backwards ($A \Leftarrow B$); "only if" points forwards ($A \Rightarrow B$).
- [ ] "If" points forwards; "only if" points backwards.
- [ ] Both point forwards.
- [ ] Both point backwards.
- [ ] "Only if" points both ways.
--- explanation
In "A if B", B is the hypothesis, so the arrow runs from B to A: $A \Leftarrow B$. In "A only if B", A is the hypothesis, so the arrow runs forwards in reading order: $A \Rightarrow B$.
:::

::: q mcq d1 id=aiob-20 sec=3 kind=detail
Which phrase does **not** introduce the hypothesis of an implication (that is, which phrase is not used like plain "if")?
- [ ] provided that
- [ ] whenever
- [ ] as long as
- [x] only when
- [ ] when
--- explanation
"A provided that B", "A whenever B", "A as long as B" and "A when B" all mean *if B then A*. "A only when B" behaves like "only if": it means *if A then B*, so the clause after it is the conclusion.
:::

::: q mcq d1 id=aiob-21 sec=7 kind=detail
In which context does the word "if" conventionally mean "if and only if"?
- [ ] In every theorem.
- [ ] In TMUA statements about integers.
- [x] In definitions, such as "an integer is called even if it is divisible by 2".
- [ ] Whenever the conclusion is true.
- [ ] Never.
--- explanation
By convention a definition written with "if" fixes the exact meaning of a word, so it is read as "iff". In claims, theorems and TMUA statements, "if" means only "if".
:::

::: q mcq d1 id=aiob-22 sec=8 kind=detail
"A unless B" is logically equivalent to which of the following?
- [ ] A and not B
- [x] A or B
- [ ] If A then not B
- [ ] A if and only if not B
- [ ] Not A or not B
--- explanation
"A unless B" means *if not B then A*, and *if X then Y* is *(not X) or Y*, so we get *B or A*. The "iff" reading adds a claim about the case where B holds, which "unless" does not make.
:::

::: q mcq d2 id=aiob-23 sec=9 kind=detail
In A-level notation, what is the name given to the symbol $\Leftarrow$ in "$P \Leftarrow Q$"?
- [ ] P implies Q
- [x] P is implied by Q
- [ ] P is equivalent to Q
- [ ] P only if Q
- [ ] P and Q
--- explanation
The notation lists read $\Leftarrow$ as "is implied by". So $P \Leftarrow Q$ means Q implies P, that is, "P if Q". "P only if Q" would be $P \Rightarrow Q$.
:::

::: q mcq d2 id=aiob-24 sec=11 kind=detail
In the worked example on the parameter fence, what is the set of values of $a$ for which "$x^2 - 3x + 2 < 0$ only if $|x - a| < 1$" is true for all real $x$?
- [ ] $a = 1.5$ only
- [ ] $1 < a < 2$
- [x] $1 \le a \le 2$
- [ ] $0 \le a \le 3$
- [ ] No values of $a$
--- explanation
The hypothesis set is $(1, 2)$ and the conclusion set is $(a - 1, a + 1)$. We need $(1, 2) \subseteq (a - 1, a + 1)$, which gives $a - 1 \le 1$ and $a + 1 \ge 2$, so $1 \le a \le 2$, boundaries included because the intervals are open. The "if" version had no solutions at all.
:::

::: q numeric d1 id=aiob-25 sec=10 kind=detail answer=341 tol=0
In the worked example on reading a theorem correctly, which composite number was shown to divide $2^n - 2$, proving that the converse of "$n$ is prime only if $n$ divides $2^n - 2$" is false?
--- explanation
$341 = 11 \times 31$ divides $2^{341} - 2$. It is the smallest composite number with this property, called a pseudoprime to base 2.
:::

::: q mcq d2 id=aiob-26 sec=6 kind=detail
Which counterexample shows that "only positive numbers have real square roots" is false?
- [ ] $-1$
- [x] $0$
- [ ] $1$
- [ ] $4$
- [ ] There is none; the statement is true.
--- explanation
The statement means *if a number has a real square root, then it is positive*. The number 0 has the real square root 0 but is not positive. $-1$ has no real square root, so it makes the hypothesis false; 1 and 4 satisfy both parts.
:::

::: q mcq d3 id=aiob-27 sec=2
Which one of the following is **not** equivalent to the other four?
- [ ] $x$ is a multiple of 12 only if $x$ is a multiple of 4.
- [ ] $x$ is a multiple of 4 if $x$ is a multiple of 12.
- [ ] If $x$ is not a multiple of 4, then $x$ is not a multiple of 12.
- [x] $x$ is a multiple of 12 if $x$ is a multiple of 4.
- [ ] Only multiples of 4 are multiples of 12.
--- explanation
Options 1, 2, 3 and 5 all say *if $x$ is a multiple of 12 then $x$ is a multiple of 4* (option 3 is its contrapositive, and option 5 is "only P are Q" = *if Q then P*). Option 4 says *if $x$ is a multiple of 4 then $x$ is a multiple of 12*, the converse.
:::
