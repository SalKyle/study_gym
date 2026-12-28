---
id: tmua.paper-2-mathematical-proof.deducing-implications-from-given-statements
title: Deducing implications from given statements
version: 1
updated: 2026-12-28
minutes: 105
---
# Objectives
- Explain precisely what "must be true", "could be true" and "must be false" mean when some statements are given, and test each verdict with a proof or a consistent counterexample.
- Use the valid rules of deduction (modus ponens, modus tollens, chaining, proof by cases, eliminating an alternative) and recognise the two classic fallacies, affirming the consequent and denying the antecedent.
- Draw correct conclusions from statements with "all", "some" and "no", using Venn diagrams to check them.
- Deduce facts from given algebraic information: inequalities, signs, divisibility, properties of quadratics and functions.
- Translate "necessary" and "sufficient" into implications and chain them, and solve TMUA logic puzzles (who is lying, knights and knaves, self-referential lists) by systematic case analysis.

# Prerequisites
- *If A then B*, *Converse of a statement* and *Contrapositive of a statement*.
- *Necessary and sufficient conditions*: "A is sufficient for B" means "if A then B"; "A is necessary for B" means "if B then A".
- *For all, for some, there exists* and *Negating quantified statements*.
- *Disproof by counterexample*: one consistent case in which a claim fails shows it does not have to hold.

# Why deducing implications matters and where it is examined
A large share of TMUA Paper 2 questions have the same shape. You are given some facts, and you are asked which of several statements **must** follow from them. The facts might be logical ("if the light is on, the door is locked"), numerical ("$a > b$ and $ab < 0$"), about a function ("$f(x + y) = f(x) + f(y)$ for all $x$ and $y$"), or about people who might be lying. The skill being tested is always the same: separating what is **forced** by the information from what is merely **possible** and from what is **ruled out**.

The TMUA content specification names this skill directly. Under the heading of mathematical proof, **Prf2** reads: "Deduce implications from given statements." It sits between Prf1, the standard types of proof, and Prf3, making and justifying conjectures. In practice Prf2 is where all the logic of the Arg section is put to work: implications, converses and contrapositives (Arg1), necessary and sufficient conditions (Arg2), quantifiers (Arg3) and negation (Arg4).

Why does this matter beyond the exam? Because deduction is what mathematics **is**. Every proof is a chain of deductions from given statements. A mathematician who reads "if $f$ is differentiable at $a$ then $f$ is continuous at $a$" must know instantly that learning "$|x|$ is continuous at 0" tells us nothing about differentiability there (concluding anything would use the converse), but that a function discontinuous at a point is certainly not differentiable there (the contrapositive). Computer scientists use exactly the same reasoning when they read specifications, reason about program invariants, or debug: "if the input is sorted, the function returns the right answer; it returned the wrong answer; so the input was not sorted" is modus tollens, and it is how bugs are found. Cambridge's Part IA Logic and Proof and Discrete Mathematics courses formalise these rules, and the TMUA is testing whether you already use them reliably.

The danger in these questions is not difficulty but **plausibility**. Wrong options are written to sound like they follow. "If it rains the match is cancelled; the match was cancelled; so it rained" sounds reasonable and is invalid. The official *Notes on Logic and Proof* spend several pages on exactly this point, setting out what can and cannot be concluded from a true "if" statement. This lesson gives you a method that does not depend on how plausible an option sounds.

Pause and predict: you are told "every square number leaves remainder 0 or 1 when divided by 4" and "$N$ leaves remainder 1 when divided by 4". Can you deduce that $N$ is a square?

(No. That would be affirming the consequent. $N = 5$ leaves remainder 1 and is not a square. What you **can** deduce from the given fact is the contrapositive: a number leaving remainder 2 or 3 on division by 4 is not a square.)

# Must, could and cannot: the three verdicts
Given some statements, called the **premises**, every other statement falls into exactly one of three classes.

1. **Must be true** (it "can be deduced", "follows", "is implied by" the premises): it is true in **every** situation in which all the premises are true.
2. **Must be false** (it "cannot be true"): it is false in every situation in which all the premises are true. Equivalently, its negation must be true.
3. **Could be true, could be false** ("cannot be deduced either way"): there is at least one situation consistent with the premises in which it is true, and at least one in which it is false.

A statement that "could be true" is one that is true in at least one consistent situation; that includes the "must be true" statements and the undecided ones.

The phrase "situation consistent with the premises" is the heart of the matter. Call such a situation a **model** of the premises. Then:
- to show a statement **must** be true, you give a **proof**: a chain of valid steps from the premises;
- to show a statement does **not** have to be true, you give **one model** of the premises in which it is false. This is a counterexample, but a special kind: it must satisfy **all** the premises;
- to show a statement **could** be true, you give one model of the premises in which it is true.

**An example with numbers.** Suppose the only premise is: "$x$ is a real number with $x^2 = 4x$." The models are the solutions: $x^2 - 4x = 0$, so $x(x - 4) = 0$, so $x = 0$ or $x = 4$. Now classify some statements.
- "$x = 0$ or $x = 4$": true in both models, so it **must** be true.
- "$x = 4$": true in one model and false in the other ($x = 0$), so it **could** be true but need not be. Dividing $x^2 = 4x$ by $x$ to get $x = 4$ is exactly the error of losing a solution, which Err2 lists among the common errors.
- "$x > 0$": false when $x = 0$, so it does not have to hold.
- "$x < 4$": false when $x = 4$.
- "$x$ is negative": false in both models, so it **must be false**.

When the models can be listed, as here, the question is mechanical: check each statement against each model. The difficulty in harder questions is that the models are infinite, or are described only implicitly, so you cannot list them. Then you need proofs for the "must" options and cleverly chosen models for the rest.

**Why one consistent model is enough to kill a "must" option.** A "must be true" claim is a universal statement: "in every model of the premises, $S$ holds." A single model in which $S$ fails is a counterexample to that universal statement. This is why the lesson *Disproof by counterexample* is a prerequisite. The one new rule is that the counterexample must satisfy **every** premise. A situation that breaks $S$ but also breaks a premise proves nothing, just as a value that fails the hypothesis of an implication is not a counterexample to it.

**Why examples never prove a "must" option.** Finding three models in which $S$ holds is evidence, not proof, unless those three are **all** the models. For infinite families of models you need an argument.

Pause and predict: the premises are "$n$ is a positive integer" and "$n^2 + 3$ is divisible by 4". Is "$n$ is odd" a must, a could or a cannot? What about "$n^2 + 3$ is divisible by 8"?

(If $n$ is even, $n^2$ is a multiple of 4 and $n^2 + 3$ leaves remainder 3 on division by 4; so $n$ must be odd. If $n$ is odd, $n^2$ leaves remainder 1 on division by 8, so $n^2 + 3$ leaves remainder 4 on division by 8. So "divisible by 8" **must be false**. Both answers need proofs, not examples.)

# What follows from an implication
The simplest premises are implications. Suppose "if A then B" is given as true. What can you conclude when you also learn something about A or about B? There are four possibilities, and exactly two of them allow a conclusion.

| You also know | Valid conclusion | Name |
|---|---|---|
| A is true | B is true | modus ponens ("affirming the antecedent") |
| B is false | A is false | modus tollens ("denying the consequent") |
| B is true | nothing about A | concluding A is the fallacy of **affirming the consequent** |
| A is false | nothing about B | concluding not B is the fallacy of **denying the antecedent** |

The two valid rules are reflections of each other. Modus ponens uses the implication forwards. Modus tollens uses the **contrapositive**, "if not B then not A", forwards. The two fallacies are the same reflection applied to the wrong statements: affirming the consequent uses the **converse** "if B then A", and denying the antecedent uses the **inverse** "if not A then not B", neither of which was given.

**Why the fallacies are fallacies.** Look at the truth table of "if A then B". The implication is true in three rows: (A, B) = (T, T), (F, T) and (F, F). If you know B is true, two rows remain, (T, T) and (F, T), and A differs between them: nothing follows. If you know A is false, two rows remain, (F, T) and (F, F), and B differs: nothing follows. If you know A is true, only (T, T) remains: B must be true. If you know B is false, only (F, F) remains: A must be false.

::: viz truthtable vars=A,B quiz=yes | Fill in each column and look for a column that is true in all four rows. A column that is always true is a valid rule of deduction. Which two are valid, and in which row does each fallacy fail?
((A -> B) and A) -> B
((A -> B) and not B) -> not A
((A -> B) and B) -> A
((A -> B) and not A) -> not B
:::

The first two columns are true in every row: they are **tautologies**, and that is exactly what it means for a rule of deduction to be valid. The third column fails in the row A false, B true: the implication holds, B holds, but A does not. The fourth fails in the same row. That single row is the counterexample to both fallacies.

**The same thing in words.** Take the true statement "if a number is divisible by 6, then it is even".
- 18 is divisible by 6. So 18 is even. (Modus ponens.)
- 25 is not even. So 25 is not divisible by 6. (Modus tollens.)
- 8 is even. Can we conclude 8 is divisible by 6? No, and it is not. (Affirming the consequent fails.)
- 9 is not divisible by 6. Can we conclude 9 is not even? The conclusion happens to be true, but it does not follow: 4 is also not divisible by 6, and 4 is even. (Denying the antecedent fails.)

The last case is the subtle one. A fallacious argument can reach a true conclusion by luck. TMUA asks whether a conclusion **follows**, not whether it is true, so an option with a true conclusion reached by a fallacy is still a wrong answer when the question is "which can be deduced".

**When the implication is really an "if and only if".** If the premise is "A if and only if B", then all four lines of reasoning are valid, because both the implication and its converse are given. The fallacies arise only from treating a one-way implication as two-way. Always check which you have been given. "A only if B" is one-way ("if A then B"); "A if B" is one-way the other way ("if B then A"); only "if and only if" is two-way.

Pause and predict: given "the program halts only if the counter reaches zero", and "the counter reached zero", what follows about halting?

("Halts only if counter reaches zero" means "if it halts, the counter reaches zero". Knowing the counter reached zero is affirming the consequent: nothing follows about halting.)

# Chaining and combining implications
Real questions give several premises, and the conclusion comes from combining them. Five combination rules cover almost everything you will meet. Each is valid, which you can check with a truth table, and each has a matching error.

**1. Chaining (transitivity).** From "if A then B" and "if B then C", deduce "if A then C". With modus ponens, knowing A gives B and then C; with modus tollens, knowing not C gives not B and then not A.
- Error: chaining through a converse. "If A then B" and "if C then B" do **not** give any link between A and C.

**2. Proof by cases.** From "A or B", "if A then C" and "if B then C", deduce C. Whichever of A or B holds, C follows.
- Error: using only one case. From "A or B" and "if A then C" alone, nothing follows about C.

**3. Eliminating an alternative (disjunctive syllogism).** From "A or B" and "not A", deduce B.
- Error: from "A or B" and "A", concluding "not B". The "or" is inclusive in mathematics; both could hold.

**4. Splitting an "and".** From "A and B", deduce A (and deduce B). From "if A then (B and C)", deduce "if A then B".
- Error: from "if (A and B) then C", concluding "if A then C". The extra condition B was needed.

**5. Contraposing to combine.** Premises often fit together only after one is replaced by its contrapositive. From "if A then B" and "if not C then not B", contrapose the second to "if B then C" and chain: "if A then C".

Here is a full deduction using several of these, of the kind TMUA expects you to do in your head in under two minutes.

::: viz steps | Four premises are given: (1) if P then Q; (2) if Q then not R; (3) R or S; (4) P. Before each step, predict what can be deduced next and which rule is used.
**Start with the fact.** Premise (4) says P is true. Facts are the fuel: an implication on its own tells you nothing about what actually happens.
--- step
**Modus ponens on (1).** P is true and "if P then Q", so **Q is true**.
--- step
**Modus ponens on (2).** Q is true and "if Q then not R", so **R is false**.
--- step
**Eliminate an alternative in (3).** "R or S" with R false gives **S is true**.
--- step
**What cannot be deduced.** Anything about a letter that appears in no premise, such as T, is undecided. And the verdicts found are forced: every model of the premises has P, Q and S true and R false. A truth-table check over all assignments confirms that these are the only models (apart from free choices of letters not mentioned).
:::

**Working backwards.** Sometimes it is quicker to start from an option and ask what it would need. To test "S must be true", suppose S is false and see whether the premises survive. If S is false, (3) forces R true; then (2) by modus tollens forces Q false; then (1) by modus tollens forces P false, contradicting (4). So S cannot be false: it must be true. This "suppose the option fails" approach is proof by contradiction applied to a deduction question, and it is often the fastest way to confirm a "must" option.

**Trying to build a model.** To test whether an option need **not** hold, try to build a model of all premises in which it fails. If you succeed, the option is not forced. If every attempt is blocked by a premise, the blocking argument is usually the proof that the option is forced. The two activities, building models and proving, are two sides of one search.

Pause and predict: premises "if X then (Y or Z)", "X" and "not Y". What can be deduced?

(Modus ponens gives "Y or Z"; eliminating Y gives Z.)

# Deductions with "all", "some" and "no"
Many premises are quantified: "all", "every", "some", "no", "at least one". The classical name for an argument with two quantified premises and a conclusion is a **syllogism**, and the reliable tool for checking one is a Venn diagram.

Translate each kind of premise into a statement about regions.
- "All S are P": the region inside S but outside P is **empty**. Equivalently S lies inside P. In implication form: for all $x$, if $x \in S$ then $x \in P$.
- "No S are P": the overlap of S and P is empty.
- "Some S are P": the overlap of S and P is **non-empty**; at least one thing is in both.
- "Some S are not P": the region in S outside P is non-empty.
- "Not all S are P" means exactly "some S are not P" (the negation of a "for all" is a "there exists").

A conclusion follows exactly when it holds in **every** diagram consistent with the premises. To refute a proposed conclusion, draw one consistent diagram in which it fails.

**A valid syllogism.** "All programmers are mathematicians. No mathematician is a poet. So no programmer is a poet." Programmers sit inside mathematicians; mathematicians do not touch poets; so programmers do not touch poets. Valid.

**A tempting invalid one.** "All programmers are mathematicians. Some mathematicians are musicians. So some programmers are musicians." Draw programmers inside mathematicians, and put the musicians overlapping the mathematicians **outside** the programmers' region. Both premises hold and the conclusion fails. Invalid. What **does** follow from the second premise alone is "some musicians are mathematicians", because "some X are Y" and "some Y are X" both say the overlap is non-empty.

::: viz venn | A is programmers, B is mathematicians, C is musicians, with A drawn inside B ("all programmers are mathematicians"). The premise "some mathematicians are musicians" only says that B and C overlap somewhere. Press the presets: the overlap can lie entirely outside A, so "some programmers are musicians" does not follow. Then shade the region that must be empty because of the first premise.
A: programmers
B: mathematicians
C: musicians
subset: A in B
preset: B and C | Mathematicians who are musicians: must be non-empty
preset: A and C | Programmers who are musicians: may be empty
check: A and not B
:::

**Existence matters.** "All S are P" does not say that there are any S at all. If no unicorns exist, "all unicorns are purple" is vacuously true. So from "all S are P" alone you cannot deduce "some S are P"; you need the extra premise that S is non-empty. TMUA follows the mathematical convention: "all" carries no existence claim, "some" does.

**Quantified premises with individuals.** The most common form in TMUA mixes a general statement with a fact about one individual.
- "Every student who passed did the homework. Sam did not do the homework." Then Sam did not pass: this is modus tollens on the instance of the general statement for Sam.
- "Every student who passed did the homework. Sam did the homework." Nothing follows about Sam passing: affirming the consequent again.

**Mathematical syllogisms.** The same reasoning drives short proofs. "Every prime greater than 2 is odd. The set $S$ contains an even number greater than 2. So $S$ contains a number that is not prime." Proof: let $m \in S$ be even with $m > 2$. If $m$ were prime, it would be a prime greater than 2, hence odd, contradicting evenness. So $m$ is not prime. The structure is "all P are Q; this thing is not Q; so it is not P".

Pause and predict: from "no square number is of the form $4k + 2$" and "some numbers in the list $L$ are of the form $4k + 2$", what can you deduce?

(Some numbers in $L$ are not square numbers. You cannot deduce that no number in $L$ is square.)

# Deducing from algebraic information
On TMUA the given statements are often algebraic: inequalities, signs, divisibility, facts about a quadratic or a function. The three verdicts are the same; the tools are algebra. The method:
1. **Turn the premises into the strongest simple form you can.** Solve inequalities, factorise, find signs. "$a > b$ and $ab < 0$" becomes "$a > 0 > b$", because a negative product means opposite signs, and the larger one must be the positive one.
2. **For each option, try a two-line proof from that simple form.**
3. **If no proof appears, try extreme models**: very large or very small values, values near the boundary, equal values where allowed.

**Example: signs.** Premises: $a > b$ and $ab < 0$. Simple form: $a > 0 > b$. Now:
- "$\tfrac{1}{a} > \tfrac{1}{b}$" must be true, since $\tfrac{1}{a} > 0 > \tfrac{1}{b}$.
- "$a - b > a$" must be true, since it simplifies to $-b > 0$.
- "$a^2 > b^2$" need not be true: $a = 1$, $b = -5$ is a model with $1 < 25$.
- "$a + b > 0$" need not be true: the same model gives $-4$.

**Example: a quadratic.** Premise: $f(x) = x^2 + bx + c$ with $f(0) < 0$. Simple form: $c < 0$. Then the discriminant $b^2 - 4c > 0$, so there are two distinct real roots, and their product is $c < 0$ (from $f(x) = (x - \alpha)(x - \beta)$, the constant term is $\alpha\beta$). So one root is positive and the other negative: **that must be true**. Picture it: the graph is a U-shaped parabola that passes below the origin's height at $x = 0$, so it must cross the axis once on each side of 0. What need not be true: $b < 0$ (take $b = 5$, $c = -1$); $f(1) < 0$ (the same model gives $f(1) = 5$).

::: viz plot x=-6:6 y=-10:10 | The curve is y = x^2 + b x + c. Keep c negative and move b as far as you like: the curve always crosses the x-axis once to the left of 0 and once to the right, because it is below the axis at x = 0 and rises on both sides. Now make c positive and find a value of b for which both roots are on the same side, or there are none.
y = x^2 + b*x + c
param b = 1 [-6, 6]
param c = -3 [-8, 8]
:::

**Example: an inequality as a premise.** Premise: $x^2 - 5x + 6 < 0$. Factorise: $(x - 2)(x - 3) < 0$, so $2 < x < 3$. Now "$4 < x^2 < 9$" must be true (squaring preserves order for positive numbers); "$x > 2.5$" need not be ($x = 2.1$); "$x$ is an integer" must be false.

::: viz numberline from=0 to=5 int=no x=2.5 | A is the premise "x^2 - 5x + 6 < 0" and B is the candidate conclusion "x > 2". Drag x everywhere A holds: B never fails, so "x > 2" must be true. Now look for a point where A holds and x is below 2.5: such points show that "x > 2.5" need not be true.
A: x^2 - 5*x + 6 < 0
B: x > 2
:::

**Example: divisibility.** Premise: $n$ is an integer and $12 \mid n$ implies $Q(n)$, and $Q(n)$ implies $4 \mid n$, where $Q$ is some property you are not told about. Then $Q(24)$ and $Q(0)$ follow by modus ponens; "not $Q(6)$" and "not $Q(10)$" follow by modus tollens, since 6 and 10 are not multiples of 4. But nothing follows about $Q(8)$: 8 is a multiple of 4 (so modus tollens does not apply) and not of 12 (so modus ponens does not apply). The property $Q$ might be "$12 \mid n$", or it might be "$4 \mid n$"; both are consistent with the premises, and they disagree at 8. This "unknown property sandwiched between two known ones" is a favourite TMUA design.

**Example: a functional equation.** Premise: $f(x + y) = f(x) + f(y)$ for all real $x$ and $y$. Putting $x = y = 0$ gives $f(0) = 2f(0)$, so $f(0) = 0$ must be true. Putting $y = -x$ gives $f(-x) = -f(x)$. The worked examples take this further. The point here is that a premise "for all $x$ and $y$" lets you **choose** convenient values: substituting is deduction.

Pause and predict: given that $p$ and $q$ are integers with $p + q$ even and $pq$ odd, could $p - q$ be odd?

(No. $pq$ odd forces both odd, so $p - q$ is even. "$p = 3$, $q = 5$" shows that the premises can be satisfied, so the question is not vacuous.)

# Necessary and sufficient conditions in deductions
Premises are often phrased with "necessary" and "sufficient", and the first job is to translate them, as the official notes do: "A is sufficient for B means exactly the same as if A then B", and A is necessary for B when "if B then A" is true.

| Phrase | Implication |
|---|---|
| A is sufficient for B | if A then B |
| A is necessary for B | if B then A |
| A is necessary and sufficient for B | A if and only if B |
| B only if A | if B then A (A is necessary for B) |
| B if A | if A then B (A is sufficient for B) |

Once translated, the chaining rules apply. **Sufficient conditions chain forwards**: if A is sufficient for B and B is sufficient for C, then A is sufficient for C. **Necessary conditions chain the same way**: if C is necessary for B and B is necessary for A, then C is necessary for A. And the two kinds combine: if A is sufficient for B and C is necessary for B, then "A implies B" and "B implies C" give "A implies C", so **A is sufficient for C**, or equivalently **C is necessary for A**.

A diagram helps. Write each implication as an arrow. Sufficient conditions point **into** a statement; necessary conditions are pointed **to** by it.
$$A \Rightarrow B \Rightarrow C$$
Here A is sufficient for B and for C; C is necessary for B and for A; B is necessary for A and sufficient for C. You can only travel along arrows. Any deduction that requires travelling against an arrow is a converse and is invalid.

**A worked chain.** Suppose you are told:
- "$x > 3$ is sufficient for $f(x) > 0$", and
- "$f(x) > 0$ is necessary for $g(x) = 1$".
Translate: $x > 3 \Rightarrow f(x) > 0$, and $g(x) = 1 \Rightarrow f(x) > 0$. Both arrows point into $f(x) > 0$. Nothing links $x > 3$ and $g(x) = 1$, because getting from one to the other would mean travelling against an arrow. What you can deduce: by contraposition, $f(x) \le 0$ implies $x \le 3$ and $g(x) \ne 1$.

**Necessary is not the same as sufficient, and TMUA checks you know it.** The Mersenne example from the lesson *Disproof by counterexample* is the cleanest illustration: "$n$ is prime" is **necessary** for $2^n - 1$ to be prime (proved by contrapositive), but not **sufficient** ($2^{11} - 1 = 2047 = 23 \times 89$). So from "$2^n - 1$ is prime" you may deduce "$n$ is prime", but from "$n$ is prime" you may not deduce "$2^n - 1$ is prime".

Pause and predict: "being a multiple of 4 is sufficient for being even" and "being even is necessary for being a multiple of 12". What follows about multiples of 12 and multiples of 4?

(The first gives multiple of 4 implies even; the second gives multiple of 12 implies even. Both arrows point into "even". Nothing about 12 and 4 follows from these premises alone, even though "multiple of 12 implies multiple of 4" is true. The deduction question asks what the premises give, not what you know from elsewhere.)

That last point deserves emphasis. In a Prf2 question you must reason **only from the given statements**, together with standard mathematical facts that the question clearly treats as background. If an option is true but does not follow from what was given, the question "which can be deduced?" treats it as wrong. Read the stem carefully: "which must be true?" about numbers allows ordinary mathematics; "which follows from statements 1 and 2?" restricts you to those statements.

# How TMUA tests deduction, with a method for each type
**Type 1: "Which of the following must be true?"**
- Method: simplify the premises first. Then for each option, try a short proof; if none appears in thirty seconds, try to build a model of **all** premises in which the option fails. Exactly one option survives (or, in "how many" questions, count the survivors). Never pick an option because it sounds right; pick it because you proved it.

**Type 2: "Which of the following could be true?"** or "Which is consistent with the information?"
- Method: for each option, try to build a model in which it holds alongside all the premises. One model is enough. To reject an option, prove it must be false.

**Type 3: "Which of the following cannot be deduced?"** or "Which does not follow?"
- Method: the deducible options have proofs; the odd one out has a model of the premises in which it fails. Often it is the converse or inverse of a premise.

**Type 4: abstract letters.** Premises such as "if P then Q", "R or not Q".
- Method: draw the arrows. Add contrapositives as reversed, negated arrows. Follow the given facts along arrows. For a stubborn option, run a small truth table over the letters (with three letters, eight rows, about a minute), keeping only rows where every premise holds.

**Type 5: logic puzzles: who is lying, who is guilty, knights and knaves.**
- Method: **case analysis on a single assumption**. Pick the person or statement that appears most often, assume it is true, and follow the consequences until you either reach a contradiction or a consistent assignment. Then assume it is false and do the same. For "exactly one statement is true" puzzles, try each statement in turn as the true one; there are only a few cases.
- Example: exactly one of three suspects is guilty. A says "B is guilty"; B says "I am innocent"; C says "I am innocent". Exactly one statement is true. If A is guilty, B's and C's statements are both true: two true statements, rejected. If B is guilty, A's and C's are both true: rejected. If C is guilty, A's is false, B's is true, C's is false: exactly one true. So C is guilty.

**Type 6: self-referential lists.** "Statement $k$: at least $k$ of these statements are false."
- Method: let $t$ be the number of false statements, write down which statements are true in terms of $t$, and solve for consistency. The stretch problem works through a full example.

**Type 7: deductions from a definition or functional equation.**
- Method: substitute cleverly chosen values ($0$, $1$, $-x$, $y = x$) to extract facts. A "for all $x$" premise is a machine for producing deductions.

**Checking.** In every type, the final check is to look at each option you rejected and make sure you have a model or a contradiction for it, not just a feeling.

# Worked examples
::: example d1 | Digit sums and the direction of an implication
It is a true fact that if a whole number is divisible by 9 then the sum of its digits is divisible by 9. Using only this fact, decide what can be deduced about:
(a) a number $N$ whose digit sum is 26; (b) a number $M$ whose digit sum is 27.
--- solution
Write the fact as "if $9 \mid n$ then $9 \mid s(n)$", where $s(n)$ is the digit sum.

(a) $s(N) = 26$, and $9 \nmid 26$. By **modus tollens**, $9 \nmid N$. So $N$ is not divisible by 9.

(b) $s(M) = 27$, and $9 \mid 27$. Concluding $9 \mid M$ would be **affirming the consequent**: the given fact runs from "$9 \mid n$" to "$9 \mid s(n)$", not back. So **nothing can be deduced** about $M$ from this fact alone.

**Comment.** In ordinary number theory the converse is also true (a number is divisible by 9 if and only if its digit sum is), so $M$ is in fact divisible by 9. But that needs the stronger fact. The question asked what follows from the given statement, and the answer to (b) is "nothing". This is exactly how TMUA tests the difference between a conclusion that is true and a conclusion that follows.
:::

::: example d2 | Must, could and cannot with a finite list of models
Positive integers $a$, $b$, $c$ satisfy $a < b < c$ and $a + b + c = 12$. Classify each statement as must be true, could be true but need not be, or must be false:
(i) $c \ge 5$; (ii) $a \le 3$; (iii) $b = 6$; (iv) $c$ is even.
--- solution
**List the models.** With $a < b < c$ and sum 12, the triples are
$(1, 2, 9)$, $(1, 3, 8)$, $(1, 4, 7)$, $(1, 5, 6)$, $(2, 3, 7)$, $(2, 4, 6)$, $(3, 4, 5)$.
(Systematically: $a = 1$ gives $b + c = 11$ with $1 < b < c$, so $b = 2, 3, 4, 5$; $a = 2$ gives $b + c = 10$ with $2 < b < c$, so $b = 3, 4$; $a = 3$ gives $b + c = 9$ with $3 < b < c$, so $b = 4$; $a = 4$ would need $4 < b < c$ and $b + c = 8$, impossible.)

(i) The smallest $c$ is 5, in $(3, 4, 5)$. **Must be true.** A proof that does not need the list: $c$ is the largest of three numbers summing to 12, so $3c > a + b + c = 12$, giving $c > 4$.

(ii) The largest $a$ is 3. **Must be true.** Proof: $a < b < c$ with integers gives $b \ge a + 1$ and $c \ge a + 2$, so $12 \ge 3a + 3$ and $a \le 3$.

(iii) The largest $b$ is 5, so $b = 6$ **must be false**. Proof: $c \ge b + 1$ and $a \ge 1$ give $12 \ge 1 + b + (b + 1)$, so $b \le 5$.

(iv) $c = 8$ in $(1, 3, 8)$ but $c = 9$ in $(1, 2, 9)$. **Could be true, need not be.**

**Comment.** With a finite list, checking every model is a complete proof. The short inequality proofs are better exam technique because they are faster than listing, and they generalise.
:::

::: example d2 | Combining four premises
The following four statements are true.
1. If P then Q. 2. If Q then not R. 3. R or S. 4. P.
Which of these must be true? (a) S; (b) R; (c) not Q; (d) if S then P.
--- solution
From 4 and 1 (modus ponens), Q. From Q and 2 (modus ponens), not R. From not R and 3 (eliminating an alternative), S.

(a) **S must be true**, as just shown.
(b) R is false in every model, so "R" **must be false**.
(c) Q is true, so "not Q" **must be false**.
(d) "If S then P" is an implication whose conclusion P is true (premise 4), so it is true whatever S is. **Must be true.**

**Check by models.** Over the letters P, Q, R, S, the only assignment satisfying all four premises is P, Q, S true and R false. In it, (a) and (d) are true and (b) and (c) false, confirming the verdicts.

**Comment.** Part (d) catches students who think an implication needs a reason linking its parts. In logic, "if S then P" is true whenever P is true.
:::

::: example d3 | Knights and knaves
On an island, knights always tell the truth and knaves always lie. Three islanders say:
A: "B and C are both knights."
B: "A is a knave."
C: "A and B are the same type."
Determine the type of each.
--- solution
**Case on B.** Suppose B is a knave. Then B's statement is false, so A is a knight. Then A's statement is true, so B is a knight. Contradiction. So **B is a knight**.

**Then A.** B's statement is true, so **A is a knave**.

**Then C.** A's statement "B and C are both knights" is false. Since B is a knight, C must not be: **C is a knave**.

**Check C.** C, a knave, says "A and B are the same type". A is a knave and B a knight, so the statement is false, as a knave's must be. Consistent.

**Comment.** The solution is unique, because the case "B a knave" was refuted outright and every later step was forced. The method, assume, follow, and either contradict or check, is proof by cases with proof by contradiction inside one case.
:::

::: example d3 | Deductions from a functional equation
A function $f$ from the real numbers to the real numbers satisfies $f(x + y) = f(x) + f(y)$ for all real $x$ and $y$, and $f(1) = k$. Decide which of the following must be true, giving proofs.
(a) $f(0) = 0$. (b) $f(-x) = -f(x)$ for all $x$. (c) $f(n) = nk$ for every positive integer $n$. (d) $f\left(\tfrac{1}{2}\right) = \tfrac{k}{2}$.
--- solution
(a) Put $x = y = 0$: $f(0) = f(0) + f(0)$, so $f(0) = 0$. **Must be true.**

(b) Put $y = -x$: $f(0) = f(x) + f(-x)$, and $f(0) = 0$ by (a), so $f(-x) = -f(x)$. **Must be true.**

(c) By induction on $n$. For $n = 1$, $f(1) = k$. If $f(n) = nk$ then $f(n + 1) = f(n) + f(1) = nk + k = (n + 1)k$. **Must be true.**

(d) Put $x = y = \tfrac{1}{2}$: $f(1) = 2f\left(\tfrac{1}{2}\right)$, so $f\left(\tfrac{1}{2}\right) = \tfrac{k}{2}$. **Must be true.**

**Comment.** The same ideas give $f(q) = qk$ for every rational $q$. Whether $f(x) = kx$ for every **real** $x$ cannot be deduced from the premise alone: it needs an extra assumption such as continuity, and the proof that strange solutions exist without it is well beyond the course. This is a good example of the boundary between what the premises force and what they leave open.
:::

::: stretch | Statements about their own falsehood
A list contains $n$ statements. For each $k$ from 1 to $n$, statement $k$ says: "At least $k$ of the statements in this list are false."
(a) For $n = 6$, determine which statements are true.
(b) Show that for $n = 5$ there is no consistent assignment of truth values.
(c) For which $n$ is there a consistent assignment?
--- solution
Let $t$ be the number of false statements. Statement $k$ is true exactly when $t \ge k$. So the true statements are statements $1, 2, \ldots, t$ (those with $k \le t$), and there are $t$ of them if $t \le n$. The false statements are the rest, numbering $n - t$.

Consistency requires the number of false statements to be $t$: so $n - t = t$, that is $n = 2t$.

(a) For $n = 6$, $t = 3$. Statements 1, 2 and 3 are true and statements 4, 5 and 6 are false. Check: exactly 3 are false, so "at least 1", "at least 2" and "at least 3 are false" are true, and "at least 4", "at least 5" and "at least 6" are false. Consistent.

(b) For $n = 5$ we would need $5 = 2t$, which has no integer solution. So no assignment is consistent: the list is paradoxical.

(c) A consistent assignment exists exactly when $n$ is even, and then it is unique: the first $\tfrac{n}{2}$ statements are true and the rest false. A computer check over all $2^n$ assignments for $n = 1$ to $8$ agrees: solutions exist only for $n = 2, 4, 6, 8$, one each.

**Comment.** The method is TMUA Type 6: name the unknown count, express the truth of each statement in terms of it, and solve for consistency. Compare the version "exactly $k$ of these statements are false" with $n = 5$: at most one statement can be true (they contradict each other), and the consistent assignment has only statement 4 true.
:::

# Common mistakes
- Affirming the consequent: from "if A then B" and B, concluding A.
- Denying the antecedent: from "if A then B" and not A, concluding not B.
- Choosing an option because it is true rather than because it follows from the given statements.
- Refuting a "must" option with a situation that breaks one of the premises. The model must satisfy every premise.
- Treating examples as proof that an option must hold, when the examples are not all the models.
- Reading "or" as exclusive: from "A or B" and A, concluding not B.
- From "all S are P" and "some P are Q", concluding "some S are Q".
- Forgetting that "all S are P" carries no claim that any S exist.
- Reversing "necessary" and "sufficient", or "if" and "only if", when translating.
- Losing a model by dividing by an expression that could be zero, as in going from $x^2 = 4x$ to $x = 4$.

# Exam technique
- Translate every premise into a simple form first: arrows for implications, solved inequalities, signs, regions in a Venn diagram.
- For a "must" option, prove it; for a "need not" option, build a model of **all** the premises in which it fails. Write the model down in the margin.
- Add contrapositives of the premises as extra arrows; many deductions only appear after contraposing.
- With three or fewer letters, a truth table restricted to rows where every premise holds is fast and certain.
- In puzzles, case on the most-mentioned person or statement; most puzzles collapse after one case.
- In "how many must be true" questions, give every option an explicit verdict with a reason.
- Re-read the stem: "follows from the statements above" restricts you to those statements.

# Board notes
- **TMUA**: Prf2, "Deduce implications from given statements", in the content specification, drawing on Arg1 to Arg4. Paper 2 tests it through "must be true", "could be true" and "cannot be deduced" questions, logic puzzles, and questions with letters for statements. The official *Notes on Logic and Proof* set out what can and cannot be concluded from a true "if" statement and translate "necessary" and "sufficient" into implications, which is the basis of this lesson.
- **AQA, Edexcel and OCR A level** do not have a separate deduction topic. Their proof sections (AQA 7357 section A, Edexcel 9MA0 Topic 1, OCR H240 section 1.01) expect the use of the symbols $\Rightarrow$, $\Leftarrow$ and $\Leftrightarrow$ and correct reasoning in proofs, but rarely set "which must be true" multiple choice questions. TMUA tests this skill far more directly.
- **University**: the valid rules here are the rules of natural deduction, studied formally in Cambridge's Part IA Logic and Proof course, and the Venn reasoning is the semantics of first-order logic in miniature.

# Connections
- *If A then B*: modus ponens and modus tollens are the two ways an implication can be used.
- *Converse* and *Contrapositive of a statement*: the two fallacies use the converse and the inverse; the valid rule modus tollens uses the contrapositive.
- *Necessary and sufficient conditions*: translated into arrows, they chain by transitivity.
- *Disproof by counterexample*: a model of the premises in which an option fails is a counterexample to "the option must be true".
- *Proof by cases* and *Proof by contradiction*: the engines inside logic puzzles and "suppose the option fails" checks.
- *Sophisticated chains of reasoning* (Prf5): long Paper 2 problems are deductions from given statements with more steps.

# Summary
- "Must be true" means true in every model of the premises; prove it. "Need not be true" is shown by one model of all premises in which it fails. "Must be false" means false in every model.
- From "if A then B": A gives B (modus ponens); not B gives not A (modus tollens). B gives nothing about A; not A gives nothing about B.
- Chain implications, use cases, eliminate alternatives, and contrapose premises to make them fit.
- For "all", "some" and "no", use Venn diagrams; "all" carries no existence claim.
- Translate necessary and sufficient into arrows and travel only along them.
- In puzzles, assume, follow, and either contradict or check.

# Sources
- UAT-UK, *TMUA Content Specification*, Paper 2 section: Prf2 "Deduce implications from given statements", with Arg1 to Arg4 and Err2.
- UAT-UK, *TMUA Notes on Logic and Proof* (2021), sections "Statements with 'if'" (what can be concluded from a true implication), "Converses and Contrapositives" and "Necessary and Sufficient" (the translations "A is sufficient for B means exactly the same as if A then B"), read via the STEP Support copy at maths.org.
- Richard Hammack, *Book of Proof* (3rd edition), Chapter 2 "Logic", sections 2.3 (Conditional statements), 2.4 (Biconditional statements), 2.6 (Logical equivalence), and the closing section on logical inference.
- Lehman, Leighton and Meyer, *Mathematics for Computer Science* (MIT 6.042J), Chapter 3 "Logical Formulas", sections on validity and satisfiability; the knights and knaves format follows the tradition of Raymond Smullyan's puzzles. All truth tables, model lists and puzzle solutions in this lesson were checked by exhaustive computer search.

# Retrieval
Q: What does "S must be true, given the premises" mean?
A: S is true in every situation in which all the premises are true.
Q: How do you show that an option need not be true?
A: Give one situation satisfying every premise in which the option is false.
Q: From "if A then B" and "not B", what follows, and what is the rule called?
A: Not A; modus tollens.
Q: What is the fallacy of concluding A from "if A then B" and B?
A: Affirming the consequent.
Q: What is the fallacy of concluding not B from "if A then B" and not A?
A: Denying the antecedent.
Q: From "A or B" and "not A", what follows?
A: B (eliminating an alternative).
Q: Does "all S are P" imply that some S exist?
A: No; it is vacuously true if there are no S.
Q: Translate "A is necessary for B" into an implication.
A: If B then A.
Q: From "A is sufficient for B" and "C is necessary for B", what follows?
A: A implies C: A is sufficient for C.
Q: Given a > b and ab < 0, what is the simple form?
A: a > 0 > b.
Q: In the stretch list "at least k of these are false", for which n is there a consistent assignment?
A: Exactly when n is even, with the first n/2 statements true.

# Questions
::: q mcq d1 id=dimp-01 sec=1 kind=detail
Which code in the TMUA content specification reads "Deduce implications from given statements"?
- [ ] Arg1
- [ ] Arg2
- [ ] Prf1
- [x] Prf2
- [ ] Prf3
- [ ] Err1
--- explanation
Prf2 is the deduction point. Prf1 lists the proof types, Prf3 is conjectures from small cases, Arg1 and Arg2 are logic and necessary and sufficient conditions, and Err1 is identifying errors in proofs.
:::

::: q mcq d1 id=dimp-02 sec=1
A TMUA question says "Which of the following can be deduced from statements 1 and 2?" An option is a true mathematical fact, but it does not follow from statements 1 and 2. How should it be treated?
- [ ] As correct, because it is true.
- [x] As incorrect, because it does not follow from the given statements.
- [ ] As correct, provided it does not contradict statements 1 and 2.
- [ ] As correct only if its converse follows.
- [ ] As incorrect only if it is false.
--- explanation
"Can be deduced from statements 1 and 2" asks what those statements force. Being true, or being consistent with them, is not enough; and the converse is irrelevant.
:::

::: q mcq d1 id=dimp-03 sec=2 kind=detail
Given some premises, a statement "must be true" exactly when:
- [ ] it is true in at least one situation consistent with the premises
- [ ] it does not contradict any single premise
- [x] it is true in every situation in which all the premises are true
- [ ] its converse is one of the premises
- [ ] it has been checked in several situations consistent with the premises
--- explanation
"Must be true" means true in every model of the premises. "True in at least one" is the definition of "could be true". Not contradicting one premise, or checking several cases, does not cover every model.
:::

::: q mcq d2 id=dimp-04 sec=2
The real number $x$ satisfies $x^2 = 4x$. Which of the following must be true?
- [ ] $x = 4$
- [ ] $x = 0$
- [x] $x = 0$ or $x = 4$
- [ ] $x > 0$
- [ ] $x^2 > x$
- [ ] $x < 4$
--- explanation
$x(x - 4) = 0$ gives the two models $x = 0$ and $x = 4$. Only "$x = 0$ or $x = 4$" holds in both. $x = 0$ kills "$x = 4$", "$x > 0$" and "$x^2 > x$"; $x = 4$ kills "$x = 0$" and "$x < 4$". Dividing by $x$ to get $x = 4$ loses the model $x = 0$.
:::

::: q mcq d2 id=dimp-05 sec=2
The integers $x$ and $y$ are such that $x + y$ is even and $xy$ is odd. Which of the following could be true?
- [ ] $x$ is even
- [ ] $x + y = 7$
- [ ] $x - y$ is odd
- [ ] $x^2 + y^2$ is odd
- [x] $x = 3$ and $y = 5$
- [ ] $xy = 10$
--- explanation
$xy$ odd forces $x$ and $y$ both odd, so $x$ even, $xy = 10$ and $x + y = 7$ are impossible, and $x - y$ and $x^2 + y^2$ are even. The pair $3, 5$ has sum 8 (even) and product 15 (odd), so it satisfies both premises.
:::

::: q mcq d1 id=dimp-06 sec=3 kind=detail
From "if A then B" and "B is true", a student concludes "A is true". What is this error called?
- [ ] Denying the antecedent
- [x] Affirming the consequent
- [ ] Modus tollens
- [ ] Modus ponens
- [ ] Disjunctive syllogism
--- explanation
The conclusion uses the converse "if B then A", which was not given. Denying the antecedent is concluding not B from not A. Modus ponens and modus tollens are the valid rules; disjunctive syllogism is "A or B, not A, so B".
:::

::: q mcq d1 id=dimp-07 sec=3 kind=detail
Which valid rule of deduction draws the conclusion "not A" from the premises "if A then B" and "not B"?
- [ ] Modus ponens
- [x] Modus tollens
- [ ] Affirming the consequent
- [ ] Denying the antecedent
- [ ] Proof by cases
--- explanation
Modus tollens ("denying the consequent") uses the contrapositive "if not B then not A". Modus ponens goes from A to B. The other two named items are fallacies, and proof by cases needs an "or".
:::

::: q mcq d1 id=dimp-08 sec=3
It is true that if the alarm is set, then the red light is on. The red light is off. Which of the following follows?
- [x] The alarm is not set.
- [ ] The alarm is set.
- [ ] The light is broken.
- [ ] Nothing can be deduced about the alarm.
- [ ] If the alarm is not set, the red light is off.
--- explanation
Modus tollens: light off (not B) gives alarm not set (not A). The last option is the inverse of the given implication, which does not follow from it.
:::

::: q mcq d2 id=dimp-09 sec=3
It is true that if it rains, the match is cancelled. The match was cancelled. Which of the following is correct?
- [ ] It must have rained.
- [ ] It did not rain.
- [x] Nothing can be deduced about whether it rained.
- [ ] It rained, because the converse of a true statement is also true.
- [ ] The match is cancelled only if it rains.
--- explanation
Concluding rain is affirming the consequent; the match might have been cancelled for another reason. Nothing rules rain in or out. The last option is a converse of the given statement, which does not follow from it.
:::

::: q mcq d2 id=dimp-10 sec=4
The following are true: if P then Q; if Q then R; R is false. Which of the following must be true?
- [ ] P is true.
- [ ] Q is true but P is false.
- [x] P and Q are both false.
- [ ] P is false, and Q could be either true or false.
- [ ] Nothing can be deduced about P.
--- explanation
Modus tollens on "if Q then R" gives Q false; modus tollens on "if P then Q" gives P false. The only model is P, Q, R all false. The fourth option is wrong because Q is forced to be false.
:::

::: q mcq d2 id=dimp-11 sec=4
The following are true: A or B; if A then C; if B then C. Which of the following must be true?
- [ ] A
- [ ] B
- [x] C
- [ ] A and B
- [ ] not A or not B
--- explanation
Proof by cases: whichever of A, B holds, C follows. A, B and "A and B" are each false in some model (for example A true, B false, C true), and "not A or not B" fails in the model with A, B, C all true.
:::

::: q mcq d2 id=dimp-12 sec=4
The following are true: if X then (Y or Z); X; not Y. Which must be true?
- [ ] Y
- [x] Z
- [ ] not Z
- [ ] not X
- [ ] Y and Z
--- explanation
Modus ponens gives "Y or Z"; with not Y, eliminating an alternative gives Z. Y and "Y and Z" contradict "not Y", and not X contradicts the premise X.
:::

::: q mcq d2 id=dimp-13 sec=5
All programmers in a club are mathematicians, and some of the club's mathematicians are musicians. Which of the following must be true?
- [ ] Some programmers are musicians.
- [ ] No programmer is a musician.
- [x] Some musicians are mathematicians.
- [ ] All musicians are programmers.
- [ ] Some programmers are not musicians.
--- explanation
"Some mathematicians are musicians" says the overlap is non-empty, which is the same as "some musicians are mathematicians". The overlap can lie outside the programmers, so the first option need not hold; it can also include every programmer, so the second and fifth need not hold. Nothing forces every musician to be a programmer.
:::

::: q mcq d1 id=dimp-14 sec=5 kind=detail
Which statement means exactly the same as "Not all of the students passed"?
- [ ] None of the students passed.
- [x] At least one student did not pass.
- [ ] Some students passed.
- [ ] Most students did not pass.
- [ ] All of the students failed.
--- explanation
The negation of "for all" is "there exists ... not". "None passed" and "all failed" are much stronger; "some passed" is consistent but not equivalent (it would be false if nobody passed, while the original is then true).
:::

::: q mcq d1 id=dimp-15 sec=5
Every student who passed the test did the homework. Sam did not do the homework. Which follows?
- [ ] Sam passed.
- [x] Sam did not pass.
- [ ] Every student who did the homework passed.
- [ ] Nothing can be deduced about Sam.
- [ ] Some students who did not do the homework passed.
--- explanation
The general statement, applied to Sam, is "if Sam passed then Sam did the homework"; modus tollens gives that Sam did not pass. The third option is the converse, and the fifth contradicts the premise.
:::

::: q mcq d2 id=dimp-16 sec=6
Real numbers $a$ and $b$ satisfy $a > b$ and $ab < 0$. How many of the following must be true?
I. $a > 0$
II. $a^2 > b^2$
III. $\tfrac{1}{a} > \tfrac{1}{b}$
IV. $a + b > 0$
V. $a - b > a$
- [ ] 1
- [ ] 2
- [x] 3
- [ ] 4
- [ ] 5
--- explanation
$ab < 0$ means opposite signs and $a > b$ puts the positive one first: $a > 0 > b$. So I holds; III holds because $\tfrac{1}{a} > 0 > \tfrac{1}{b}$; V holds because it simplifies to $b < 0$. II and IV fail for $a = 1$, $b = -5$ (giving $1 < 25$ and $-4 < 0$). Three must be true.
:::

::: q mcq d2 id=dimp-17 sec=6
The quadratic $f(x) = x^2 + bx + c$ has $f(0) < 0$. Which of the following must be true?
- [ ] Both roots of $f(x) = 0$ are positive.
- [ ] $b < 0$
- [ ] $f(1) < 0$
- [ ] The two roots have the same sign.
- [x] One root is positive and the other is negative.
- [ ] $f(x) = 0$ has no real roots.
--- explanation
$f(0) = c < 0$, so the discriminant $b^2 - 4c$ is positive and the product of the roots is $c < 0$: opposite signs. The model $b = 5$, $c = -1$ gives $f(1) = 5$ and $b > 0$, so the second and third options need not hold; the others contradict the opposite-signs result.
:::

::: q mcq d2 id=dimp-18 sec=6
The real number $x$ satisfies $x^2 - 5x + 6 < 0$. Which of the following must be true?
- [ ] $x > 2.5$
- [x] $4 < x^2 < 9$
- [ ] $x$ is an integer
- [ ] $x^2 > 9$
- [ ] $x < 2$
- [ ] $x^3 > 27$
--- explanation
$(x - 2)(x - 3) < 0$ gives $2 < x < 3$, and squaring positive numbers preserves order, so $4 < x^2 < 9$. $x = 2.1$ refutes "$x > 2.5$". There is no integer strictly between 2 and 3, and $x^2 > 9$, $x < 2$ and $x^3 > 27$ all contradict $2 < x < 3$.
:::

::: q mcq d1 id=dimp-19 sec=7 kind=detail
It is given that A is sufficient for B and that C is necessary for B. Which of the following follows?
- [ ] B is sufficient for A.
- [ ] A is necessary for C.
- [x] A is sufficient for C.
- [ ] C is sufficient for A.
- [ ] C is sufficient for B.
--- explanation
The premises are A ⇒ B and B ⇒ C, which chain to A ⇒ C: A is sufficient for C (equivalently C is necessary for A). Each other option requires travelling against an arrow.
:::

::: q mcq d2 id=dimp-20 sec=7
For every integer $n$, it is given that if $12 \mid n$ then $Q(n)$, and that if $Q(n)$ then $4 \mid n$, where $Q$ is a property you are not told. Which of the following **cannot** be deduced?
- [ ] $Q(24)$
- [ ] $Q(0)$
- [ ] not $Q(6)$
- [ ] not $Q(10)$
- [x] $Q(8)$
- [ ] $Q(36)$
--- explanation
$24$, $0$ and $36$ are multiples of 12, so $Q$ holds by modus ponens. 6 and 10 are not multiples of 4, so $Q$ fails by modus tollens. 8 is a multiple of 4 but not of 12, so neither rule applies: $Q(n)$ could be "$12 \mid n$" (false at 8) or "$4 \mid n$" (true at 8), and both are consistent with the premises.
:::

::: q mcq d2 id=dimp-21 sec=7 kind=detail
It is given that "$x > 3$ is sufficient for $f(x) > 0$". Which of the following follows?
- [ ] If $f(x) > 0$ then $x > 3$.
- [ ] If $x \le 3$ then $f(x) \le 0$.
- [x] If $f(x) \le 0$ then $x \le 3$.
- [ ] $f(x) > 0$ only if $x > 3$.
- [ ] $x > 3$ is necessary for $f(x) > 0$.
--- explanation
The premise is $x > 3 \Rightarrow f(x) > 0$, and its contrapositive is $f(x) \le 0 \Rightarrow x \le 3$. The first, fourth and fifth options are all the converse; the second is the inverse.
:::

::: q mcq d2 id=dimp-22 sec=8
Exactly one of three suspects, A, B and C, is guilty. A says "B is guilty". B says "I am innocent". C says "I am innocent". Exactly one of the three statements is true. Who is guilty?
- [ ] A
- [ ] B
- [x] C
- [ ] It could be A or B
- [ ] The information is inconsistent
--- explanation
If A is guilty, B's and C's statements are both true. If B is guilty, A's and C's are both true. If C is guilty, only B's statement is true. So C is guilty, and the solution is unique.
:::

::: q numeric d3 id=dimp-23 sec=8 answer=2 tol=0
On an island, knights always tell the truth and knaves always lie. P says "Q is a knave". Q says "R is a knave". R says "P and Q are both knaves". S says "Exactly one of P, Q and R is a knight". How many of the four are knights?
--- explanation
If P were a knight, Q would be a knave, so R would be a knight, so P and Q would both be knaves: contradiction. So P is a knave, hence Q is a knight, hence R is a knave; R's statement is indeed false since Q is a knight. Exactly one of P, Q, R (namely Q) is a knight, so S tells the truth and is a knight. Knights: Q and S, so 2. An exhaustive check of all 16 assignments confirms this is the only consistent one.
:::

::: q written d2 id=dimp-24 sec=4 marks=4
Real numbers $x$, $y$ and $z$ satisfy the following three statements.
(1) If $x > 2$ then $y < 1$. (2) $y \ge 1$ or $z = 0$. (3) $z \ne 0$.
Prove that $x \le 2$, naming the rule used at each step.
--- markscheme
- M1 From (2) and (3), deduces $y \ge 1$ by eliminating the alternative $z = 0$.
- M1 Forms the contrapositive of (1): if $y \ge 1$ then $x \le 2$ (or uses modus tollens).
- A1 Correct negations: not ($y < 1$) is $y \ge 1$, not ($x > 2$) is $x \le 2$.
- A1 Concludes $x \le 2$ with the rules named.
--- model
By (3), $z = 0$ is false, so by (2), eliminating that alternative, $y \ge 1$. Statement (1) says "if $x > 2$ then $y < 1$". Since $y < 1$ is false, modus tollens gives that $x > 2$ is false, so $x \le 2$.
--- explanation
The deduction needs two rules in sequence. A common slip is to negate $y < 1$ as $y > 1$, which loses the case $y = 1$.
:::

::: q written d3 id=dimp-25 sec=2 marks=4
A positive integer $n$ is such that $n^2 + 3$ is divisible by 4.
(a) Prove that $n$ must be odd.
(b) Decide whether "$n^2 + 3$ is divisible by 8" must be true, could be true, or must be false, with proof.
--- markscheme
- M1 (a) Considers $n$ even, $n = 2k$, giving $n^2 + 3 = 4k^2 + 3$, remainder 3 on division by 4.
- A1 Concludes $n$ cannot be even, so $n$ is odd.
- M1 (b) With $n = 2k + 1$, $n^2 = 4k(k + 1) + 1$ and $k(k + 1)$ even, so $n^2 \equiv 1 \pmod 8$.
- A1 Hence $n^2 + 3 \equiv 4 \pmod 8$, so divisibility by 8 must be false.
--- model
(a) If $n = 2k$ then $n^2 + 3 = 4k^2 + 3$ leaves remainder 3 on division by 4, so it is not divisible by 4. By contraposition, since $4 \mid n^2 + 3$, $n$ is odd.
(b) Write $n = 2k + 1$. Then $n^2 = 4k^2 + 4k + 1 = 4k(k + 1) + 1$. One of $k$, $k + 1$ is even, so $4k(k + 1)$ is a multiple of 8 and $n^2$ leaves remainder 1 on division by 8. Then $n^2 + 3$ leaves remainder 4, so it is never divisible by 8. The statement must be false.
--- explanation
Both verdicts need proofs, because the models (all odd $n$) are infinite. Checking $n = 1, 3, 5$ (giving 4, 12, 28) is evidence only.
:::

::: q written d2 id=dimp-26 sec=5 marks=3
You are given: every prime number greater than 2 is odd; and the set $S$ contains at least one even number greater than 2. Prove that $S$ contains a number that is not prime, and state whether you can deduce that $S$ contains no primes.
--- markscheme
- M1 Takes a specific even $m \in S$ with $m > 2$ and supposes $m$ is prime.
- A1 Deduces $m$ would be odd (first premise), a contradiction, so $m$ is not prime.
- B1 States that "$S$ contains no primes" cannot be deduced, with a model such as $S = \{3, 4\}$.
--- model
Let $m \in S$ be even with $m > 2$. If $m$ were prime, it would be a prime greater than 2, so by the first premise it would be odd, contradicting that it is even. So $m$ is not prime, and $S$ contains a non-prime. We cannot deduce that $S$ contains no primes: $S = \{3, 4\}$ satisfies both premises and contains the prime 3.
--- explanation
The structure is "all P are Q; this thing is not Q; so it is not P", which is modus tollens applied to one individual.
:::
