---
id: tmua.paper-2-mathematical-proof.ordering-statements-into-a-proof
title: Ordering statements into a proof
version: 1
updated: 2026-12-28
minutes: 110
---
# Objectives
- Explain what makes a sequence of statements a proof: every line follows from the hypotheses, definitions, known results and earlier lines, and the last line is the claim.
- Find the dependencies between jumbled statements, draw them as a dependency graph, and read off every valid order, including when more than one order is correct.
- Use anchors (the first line, the last line, introduced letters and signpost words) to place statements quickly.
- Order direct proofs, proofs by contradiction, proofs by contrapositive and proofs by cases, knowing where the assumption, the case split and the contradiction belong in each.
- Recognise the traps setters build into ordering questions: circular reasoning, a proof written backwards from the conclusion, a step that cannot be reversed, and a redundant or unjustified statement.
- Answer TMUA Paper 2 ordering questions with a reliable elimination method.

# Prerequisites
- Implication and its direction: knowing the difference between *if A then B* and its converse.
- Direct deductive proof, proof by contradiction, proof by contrapositive and proof by cases.
- Basic algebra and number facts (odd, even, prime, rational) used as raw material for proofs.

# Why ordering matters and where it is examined
The TMUA content specification lists, under *Mathematical proof*, item **Prf4**: *"Rearrange a sequence of statements into the correct order."* At first sight this looks like a puzzle about shuffled cards. It is really a test of whether you understand what a proof *is*. You cannot put the lines of a proof in order unless you can see, for each line, which earlier lines it relies on. That is exactly the skill you need to read a proof critically, to spot a gap, and to write your own proofs so that they flow.

The official *Notes on Logic and Proof* describe a direct proof as a chain
$$A \Rightarrow P \Rightarrow Q \Rightarrow R \Rightarrow B,$$
moving from what you know (A) to what you want (B) in small steps, each of which inherits its truth from the step before. An ordering question gives you the links of the chain in the wrong order and asks you to reassemble it. Some questions ask for the whole order; others ask which statement comes third, which statement is not needed, or which of several suggested orders gives a valid proof.

There is a second reason this matters. Real mathematical thinking rarely happens in the order a proof is written. You often find a proof by working backwards from the goal ("to show $B$, it would be enough to show $R$; to show $R$, it would be enough to show $Q$..."), and then you must **rewrite it forwards**. Students who skip the rewriting produce "proofs" that assume what they are trying to prove. Ordering questions train the rewriting.

In computer science the same idea appears everywhere. A build system must compile files in an order that respects their dependencies; a spreadsheet must evaluate cells only after the cells they refer to; a scheduler must run tasks after the tasks they wait for. Mathematically, all of these are the problem of ordering the nodes of a dependency graph so that every arrow points forwards, called a **topological sort**. Ordering a proof is your first topological sort.

Pause and predict: here are four true statements about an integer $n$, in a scrambled order. (i) So $n^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1$. (ii) Hence $n^2$ is odd. (iii) Suppose $n$ is odd. (iv) Then $n = 2k + 1$ for some integer $k$. Which order makes a proof of "if $n$ is odd then $n^2$ is odd"? Decide before reading on. (Answer: iii, iv, i, ii.)

# What makes a sequence of statements a proof
A proof is not just a collection of true statements. It is a sequence in which **each statement is justified at the moment it appears**. A statement is justified if it follows from some combination of:

1. the **hypotheses** (what the theorem assumes, such as "$n$ is odd");
2. **definitions** (such as "odd means of the form $2k + 1$ for some integer $k$");
3. **known results** that can be quoted (such as "the product of two consecutive integers is even", or standard algebra);
4. **earlier lines** of the same proof.

And the **last line must be the statement being proved** (or the conclusion that it follows, such as "hence the claim is true").

This gives a test you can apply to any proposed order, the **justification test**: go through the lines one at a time and ask, *"could I write this line now, using only what has come before it?"* If the answer is ever no, the order is wrong, even if every line is true.

Consider the four statements in the prediction above. In the order iii, iv, i, ii:

- (iii) "Suppose $n$ is odd" is the hypothesis. It needs no justification.
- (iv) "Then $n = 2k + 1$ for some integer $k$" follows from (iii) and the definition of odd.
- (i) "So $n^2 = 2(2k^2 + 2k) + 1$" follows from (iv) by algebra. Note that it uses the letter $k$, which was introduced in (iv).
- (ii) "Hence $n^2$ is odd" follows from (i) and the definition of odd, since $2k^2 + 2k$ is an integer.

Now try the order iv, iii, i, ii. Line (iv) says "then $n = 2k + 1$", but nothing yet tells us that $n$ is odd, so (iv) is not justified when it appears. The order fails the test at its first line, even though it contains exactly the same statements.

Notice two points about this test.

**True is not the same as justified.** In a proof about an odd number $n$, the statement "$n^2$ is odd" is true from the start. But it cannot be written first, because nothing yet supports it. Ordering questions reward the student who asks "does this follow yet?" rather than "is this true?".

**The direction of each step matters.** Each line must follow *from* earlier lines, not imply them. If line 3 is the reason for line 2, then line 3 must come first. A proof where the reason comes after the thing it justifies is a proof written in the wrong direction, and this is the most common way an ordering is wrong.

Pause and predict: is "$k(k+1)$ is even" a line that can appear anywhere in a proof, or does it have to come after something? (It needs $k$ to have been introduced, so it must come after the line that introduces $k$. Apart from that, it is a known result and can go anywhere.)

# Dependencies and the dependency graph
The justification test checks one order. A better tool finds **every** valid order at once. For each statement, write down which other statements it directly depends on. Then draw an arrow from each statement to every statement that uses it. The result is the proof's **dependency graph**, and a valid order is exactly an ordering of the statements in which every arrow points forwards.

Here is a proof with five lines to arrange, plus the hypothesis H.

**Claim.** If $n$ is odd, then $n^2 - 1$ is divisible by 8.

- H: $n$ is odd (hypothesis).
- P: $n = 2k + 1$ for some integer $k$.
- Q: $n^2 - 1 = 4k^2 + 4k = 4k(k+1)$.
- R: $k(k+1)$ is even, as it is a product of two consecutive integers.
- S: $k(k+1) = 2m$ for some integer $m$.
- T: $n^2 - 1 = 4 \times 2m = 8m$, so $n^2 - 1$ is divisible by 8.

The dependencies are: P uses H; Q uses P (it needs $k$); R uses P (it needs $k$); S uses R; T uses Q and S. So the arrows are H to P, P to Q, P to R, R to S, Q to T and S to T.

::: viz graph algo=bfs start=H directed=yes | Step through the search from H. Each arrow means "is used by". Notice that the search reaches T and S at the same depth, but T cannot be written until both of its incoming arrows (from Q and from S) have been satisfied. A line goes in only after every line with an arrow into it.
H-P
P-Q
P-R
R-S
Q-T
S-T
:::

Read the valid orders off the graph. H and then P must come first. T must come last, because it depends on both Q and S. Between them, Q, R and S can go in any order that keeps R before S. That gives exactly three valid orders:
$$\text{P, Q, R, S, T}, \qquad \text{P, R, Q, S, T}, \qquad \text{P, R, S, Q, T}.$$
All three are correct proofs. This is worth stressing because students sometimes think there is a single "right answer". There is a single right answer *among the options offered* in a TMUA question, because the setter makes sure only one offered order is valid, but in general a proof can have several correct orders. What matters is that every arrow points forwards.

**Counting valid orders.** For small graphs you can count valid orders by hand. Fix the forced positions first (the first and last lines here), then count the arrangements of the free part. Here the free part is Q, R, S with R before S. Of the $3! = 6$ arrangements of three letters, exactly half have R before S, giving 3. A different structure gives a different count: if R needs both P and Q, T needs R and S, and P, Q, S need nothing, then P and Q can be arranged in 2 ways before R, and S can be slotted into any of the 4 positions before T, giving $2 \times 4 = 8$ valid orders.

**Two ways to see the same idea.** You can think of ordering in two complementary ways, and it helps to be able to switch:

- *Forwards (the reader's view):* start from the hypotheses and repeatedly write any line whose supports are all already written. At each stage there may be several choices; any choice leads to a valid proof.
- *Backwards (the writer's view):* start from the conclusion and ask what it needs. T needs Q and S; S needs R; Q and R need P; P needs H. Then reverse the list you made. This is how you find a proof, and it is also the fastest way to find the *last few* lines of a jumbled proof.

# Anchors: first lines, last lines, letters and signposts
In an exam you will not usually draw the full graph. Instead you use **anchors**: features that pin statements to particular positions. Four kinds of anchor do most of the work.

**Anchor 1: the first line.** A proof starts from something that needs no justification. Typical first lines are the hypothesis ("Suppose $n$ is odd", "Let $x$ and $y$ be rational"), an assumption for contradiction ("Suppose, for contradiction, that $\sqrt{2}$ is rational"), or an assumption for the contrapositive ("Suppose $n$ is not even"). If one option starts with a line that depends on something, eliminate it at once.

**Anchor 2: the last line.** The proof ends with the claim, or with a line that clearly delivers it: "Hence $n^2$ is odd", "This contradiction shows $\sqrt{2}$ is irrational", "In every case, 3 divides $n^3 - n$". In a proof by contradiction, the second-to-last line is usually the contradiction itself.

**Anchor 3: introduced letters.** A letter must be introduced before it is used. "Let $n = 2k + 1$" introduces $k$, so any statement containing $k$ comes after it. "Let $N = p_1 p_2 \cdots p_k + 1$" introduces $N$. Scan the statements for each new symbol and find where it is born; that line must precede every line using the symbol. This single check eliminates most wrong options.

**Anchor 4: signpost words.** The connecting words at the start of each line tell you its role.

| Words | What they signal | Where it usually goes |
|---|---|---|
| Suppose, Assume, Let | an assumption or a definition of a new object | at or near the start, or at the start of a case |
| Then, So, Therefore, Hence, Thus | a consequence of the line (or lines) just before | after the lines it follows from |
| Since, Because, As | a reason, often citing a known result | can sit before or inside the step it justifies |
| In the case, If $n = 3k + 1$ | the start of a case | after the line that sets up the split |
| This contradicts, which is impossible | the contradiction | near the end of a proof by contradiction |
| Hence, In all cases, Therefore the claim holds | the final conclusion | last |

Signposts are helpful but not decisive: a setter may scramble them or strip them out. Treat them as hints and always confirm with the justification test.

**A quick routine.** With anchors, most ordering questions take four moves: (1) find the only possible first line; (2) find the only possible last line; (3) use introduced letters to fix the middle; (4) apply the justification test to the one or two orders left.

Pause and predict: in a jumbled proof, one line reads "Since $q$ divides $N$ and $q$ is not any of $p_1, \dots, p_k$..." Name two lines that must come before it. (The line defining $N$, and the line introducing $q$ as a prime factor of $N$. Also the line showing that no $p_i$ divides $N$.)

# Ordering direct proofs
A direct proof is a single chain from hypothesis to conclusion, sometimes with side results feeding in. The method is: start with the hypothesis, unpack it using a definition, manipulate, then repack using a definition to reach the conclusion. That shape, **unpack, manipulate, repack**, is a strong anchor in itself.

**Example: the sum of two rational numbers is rational.** Jumbled lines:

- (a) Then $x + y = \dfrac{ad + bc}{bd}$.
- (b) Let $x = \dfrac{a}{b}$ and $y = \dfrac{c}{d}$, where $a, b, c, d$ are integers with $b \ne 0$ and $d \ne 0$.
- (c) Since $ad + bc$ and $bd$ are integers and $bd \ne 0$, $x + y$ is a ratio of integers with non-zero denominator.
- (d) Hence $x + y$ is rational.

Line (b) introduces $a, b, c, d$ and unpacks "rational", so it comes first. Line (a) uses those letters and is the manipulation. Line (c) checks that the result has the right form (repacking). Line (d) concludes. Order: b, a, c, d.

Is b, c, a, d also valid? Line (c) talks about $ad + bc$ and $bd$, which exist once the letters are introduced, so (c) can technically be written before (a). However, (c) says "$x + y$ is a ratio of integers", which relies on (a) to know that $x + y$ *equals* $\frac{ad + bc}{bd}$. So (c) depends on (a), and b, c, a, d fails the justification test. Reading each line carefully for *everything* it depends on is the heart of the skill.

**Hidden dependencies.** The previous example shows the main subtlety: a line can depend on another line without sharing an obvious symbol. Line (c) mentions $x + y$, and the only line connecting $x + y$ to $ad + bc$ is (a). Always ask "what fact does this line *use*?", not only "what letters does it contain?".

**Side results.** Some lines are known facts that can be placed anywhere after their letters exist, like "$k(k+1)$ is even" in the dependency graph section. These create the flexibility that gives several valid orders. In TMUA questions, the setter usually avoids ambiguity among the options by making exactly one offered order valid, but you should not be surprised if your own order differs from the official one in the position of such a side result.

# Ordering proofs by contradiction and contrapositive
In indirect proofs the structure is different, and so are the anchors.

**Proof by contradiction** has the shape:

1. Assume the negation of the claim.
2. Deduce consequences, using the assumption, definitions and known results.
3. Reach a statement that contradicts the assumption, a known fact, or an earlier line.
4. Conclude that the assumption was false, so the claim is true.

The assumption is always first, and the conclusion always last. The contradiction is second to last. A common wrong order puts the contradiction line before both of the facts that clash, which fails the justification test.

The standard example is the irrationality of $\sqrt 2$. Work through the order below, predicting each line before revealing it. The key fact used along the way, proved in the lesson on contrapositive proof, is: *if $n^2$ is even, then $n$ is even.*

::: viz steps | The proof that the square root of 2 is irrational, built in order. Before each step, predict which line must come next and which earlier line it depends on.
**Line 1 (assumption).** Suppose, for contradiction, that $\sqrt 2$ is rational. Then $\sqrt 2 = \dfrac{p}{q}$ for positive integers $p$ and $q$ with no common factor greater than 1. *Depends on: nothing; this is the assumption, with the fraction in lowest terms.*
--- step
**Line 2.** Squaring, $2 = \dfrac{p^2}{q^2}$, so $p^2 = 2q^2$. *Depends on: line 1.*
--- step
**Line 3.** So $p^2$ is even, and hence $p$ is even. *Depends on: line 2, and the known result "if $n^2$ is even then $n$ is even".*
--- step
**Line 4.** Write $p = 2r$ for some integer $r$. Then $4r^2 = 2q^2$, so $q^2 = 2r^2$. *Depends on: lines 2 and 3; introduces $r$.*
--- step
**Line 5.** So $q^2$ is even, and hence $q$ is even. *Depends on: line 4, and the same known result.*
--- step
**Line 6 (contradiction).** Then $p$ and $q$ are both even, so they have common factor 2, contradicting line 1. *Depends on: lines 1, 3 and 5.*
--- step
**Line 7 (conclusion).** Hence the assumption is false, and $\sqrt 2$ is irrational. *Depends on: line 6.*
:::

Notice line 6. It depends on lines 1, 3 *and* 5, so it can only come after all three. Notice also that line 3 and line 5 have the same shape. A tempting wrong order swaps them, but line 5 uses $q^2 = 2r^2$ from line 4, which uses $p = 2r$, which uses line 3. The chain is rigid: there is only one valid order here.

**Proof by contrapositive** proves *if A then B* by proving *if not B then not A*. So its first line assumes **not B**, and its last line concludes **not A**, followed (often) by a sentence saying that the original statement follows because it is equivalent to its contrapositive.

For "if $n^2$ is even then $n$ is even": the first line is "Suppose $n$ is not even, that is, $n$ is odd", then "$n = 2k + 1$", then "$n^2 = 2(2k^2 + 2k) + 1$", then "so $n^2$ is odd, that is, not even", then "so by the contrapositive, if $n^2$ is even then $n$ is even". A frequent wrong option starts with "Suppose $n^2$ is even", which is the start of a *direct* proof and leads nowhere with these lines; another wrong option starts with "Suppose $n$ is even", which assumes the conclusion.

**Spotting which kind of proof the lines make.** Before ordering, decide the proof type from the lines themselves. A line with "for contradiction" or "which is impossible" means contradiction. A line that negates the conclusion without a contradiction later means contrapositive. A line like "every integer is of the form $3k$, $3k+1$ or $3k+2$" means cases. Knowing the type tells you the skeleton, and the skeleton tells you where the first and last lines go.

# Ordering proofs by cases
A proof by cases has a fixed skeleton:

1. A line that **sets up an exhaustive split**: "Every integer $n$ is even or odd" or "every integer has the form $3k$, $3k + 1$ or $3k + 2$".
2. For each case, a short chain from the case assumption to the conclusion.
3. A final line: "In every case, the claim holds."

Within the skeleton, the cases can go in any order, but the lines within each case must stay together and in order, and each case must start with its case assumption. The split line must precede all the cases, because it is what justifies the final line: the conclusion holds in every case, *and the cases cover everything*.

**Example: for every integer $n$, $n^2 + 1$ is not divisible by 3.** Jumbled lines:

- (a) If $n = 3k + 1$, then $n^2 + 1 = 9k^2 + 6k + 2 = 3(3k^2 + 2k) + 2$, which leaves remainder 2 on division by 3.
- (b) In every case $n^2 + 1$ leaves remainder 1 or 2 on division by 3, so it is not divisible by 3.
- (c) Every integer $n$ has the form $3k$, $3k + 1$ or $3k + 2$ for some integer $k$.
- (d) If $n = 3k$, then $n^2 + 1 = 9k^2 + 1 = 3(3k^2) + 1$, which leaves remainder 1.
- (e) If $n = 3k + 2$, then $n^2 + 1 = 9k^2 + 12k + 5 = 3(3k^2 + 4k + 1) + 2$, which leaves remainder 2.

(c) comes first, (b) last, and (a), (d), (e) can go in any order between them. Conventionally you would write c, d, a, e, b, in the natural order of the remainders, but c, a, d, e, b is equally valid. If one option lists the three case lines and then the conclusion **without** the split line, the proof has a gap: it never establishes that the three cases are the only ones.

**Nested structure.** Sometimes a case itself needs a sub-split ("if $n$ is odd, then either $n = 4j + 1$ or $n = 4j + 3$"). Treat each case as a small proof with its own skeleton: the sub-split comes at the start of that case, and the case ends with its own conclusion.

# Traps: circular, backwards, irreversible and redundant
Setters do not only shuffle a correct proof. They also build orders that *look* plausible but contain a logical fault. There are four classic faults.

**Trap 1: circular reasoning.** An order that uses the conclusion, or something equivalent to it, as a step on the way. This is also called **begging the question**. A "proof" that $n^2$ is odd which begins "since $n^2$ is odd, $n^2 = 2m + 1$" is circular. In an ordering question, a circular order usually puts the final statement early and then "deduces" the hypothesis from it.

**Trap 2: a proof written backwards.** Many students find a proof by starting from what they want and simplifying until they reach something true. For example, to show that $x^2 + 1 \ge 2x$ for every real $x$, they write:

1. $x^2 + 1 \ge 2x$
2. $x^2 - 2x + 1 \ge 0$
3. $(x - 1)^2 \ge 0$, which is true.

As written, this proves only that *if* $x^2 + 1 \ge 2x$ *then* $(x-1)^2 \ge 0$, which is the wrong direction: it starts by assuming the claim. Deducing a true statement from the claim tells you nothing, because a false statement can also imply a true one (from $1 = 2$ you can deduce $0 \times 1 = 0 \times 2$, which is true). The fix is to **reverse the order**, checking that each step can be reversed:

1. For every real $x$, $(x - 1)^2 \ge 0$, since squares are non-negative.
2. Expanding, $x^2 - 2x + 1 \ge 0$.
3. Adding $2x$ to both sides, $x^2 + 1 \ge 2x$.

Now each line follows from the one before. The truth table below shows why the backwards version proves nothing: knowing that *A implies B* and that *B* is true does not make *A* true.

::: viz truthtable vars=A,B quiz=yes | Here A is the claim and B is the true statement you reached. Fill in both columns, then check. The first column is the backwards argument "A implies B, and B is true, so A": it has an F, so it is not a valid form. The second column, the reversed proof "B implies A, and B is true, so A", is T in every row.
((A -> B) and B) -> A
((B -> A) and B) -> A
:::

**Trap 3: a step that cannot be reversed.** Reversing a backwards argument only works if every step is reversible. Adding the same quantity to both sides, multiplying by a non-zero number, and expanding brackets are all reversible. Squaring both sides is **not**, and neither is multiplying by something that might be zero or negative (which can break or flip an inequality). Consider solving $\sqrt{x + 2} = x$:

1. $\sqrt{x + 2} = x$
2. $x + 2 = x^2$ (squaring)
3. $x^2 - x - 2 = 0$
4. $(x - 2)(x + 1) = 0$
5. $x = 2$ or $x = -1$.

The steps from line 2 to line 5 can all be reversed. The step from line 1 to line 2 cannot: $x^2 = x + 2$ does not imply $\sqrt{x + 2} = x$, because the square root is never negative. Indeed $x = -1$ gives $\sqrt{1} = 1 \ne -1$. So the chain shows that *if* $x$ solves the equation then $x$ is 2 or $-1$, but only 2 actually works. The same issue appears whenever a step goes from "$a = b$" to "$a^2 = b^2$": the reverse step from $a^2 = b^2$ to $a = b$ is false in general.

::: viz numberline from=-5 to=5 int=yes x=2 | A is "x squared equals 4" and B is "x = 2". Step x to -2: A holds and B fails, so "x squared = 4, therefore x = 2" is not a valid step. The reverse step, from x = 2 to x squared = 4, is always valid. A chain that uses this step can only be read in one direction.
A: x^2 = 4
B: x = 2
:::

**Trap 4: redundant and unjustified statements.** Some ordering questions include a statement that is true but not needed, and ask which one it is. Others include a statement that looks like it belongs but is not justified by anything available. To find a **redundant** line, check the dependency graph: a line with no arrow leading out of it (nothing uses it), other than the conclusion, is redundant. To find an **unjustified** line, apply the justification test: a line whose support never appears is a gap. These are different faults. A redundant line makes a proof longer but not wrong. An unjustified line makes it wrong.

Pause and predict: in the $n^2 - 1$ divisible by 8 proof, suppose an extra line "U: $n^2$ is odd" is added. Is U redundant or unjustified? (Redundant. It is true and justifiable from P, but no later line uses it.)

# How TMUA tests ordering, and a method for each type
Prf4 questions come in four main formats. All of them are multiple choice, and all reward the same core skill: knowing what each line depends on.

**Type 1: "Which order gives a correct proof?"** You see six or so labelled statements and five to eight suggested orders.
*Method:* do not build the order from scratch. Use the options. First check every option's first line against Anchor 1, then its last line against Anchor 2; this often leaves two or three options. Then check where each new letter is introduced (Anchor 3). Finally apply the justification test to the survivors line by line. Because only one option is valid, the first fault you find in an option eliminates it.

**Type 2: "Which statement comes in position $k$?"** (For example, "which is the third line?")
*Method:* find the forced start and work forwards using dependencies until position $k$ is pinned. If two lines could be in position $k$, recheck: the setter will have made one of them depend on something not yet available.

**Type 3: "Which statement is not needed?" or "Which statement is not justified?"**
*Method:* build the dependency graph, at least roughly. A statement nothing depends on (other than the conclusion) is not needed. A statement whose supports are missing is not justified. Distinguish carefully which one the question is asking for.

**Type 4: "Which of these is a valid proof of the result?"** Several complete arguments, some circular, some backwards, some with a non-reversible step, one correct.
*Method:* for each argument, read the first line. If it is the conclusion, or something equivalent to it, the argument is circular or backwards and must be checked for reversibility. Look for squaring, dividing by a possibly zero quantity, or multiplying an inequality by a possibly negative quantity. The valid option starts from something known.

**General habits.**
- Underline every introduced letter and the line where it is born.
- Read the conclusion before anything else, so you know where you are heading.
- Identify the proof type (direct, contradiction, contrapositive, cases) from the lines; the type fixes the skeleton.
- Ask "does it follow yet?", never just "is it true?".
- Time: Paper 2 gives 75 minutes for 20 questions. Ordering questions can be done in two to three minutes with the option-elimination method; building the order from scratch takes longer and is more error-prone.

# Worked examples
::: example d1 | Sum of two even numbers
Which order of the following statements gives a proof that the sum of two even integers is even?

P: So $m + n = 2a + 2b = 2(a + b)$.
Q: Let $m$ and $n$ be even integers.
R: Since $a + b$ is an integer, $m + n$ is even.
S: Then $m = 2a$ and $n = 2b$ for some integers $a$ and $b$.

A Q, P, S, R &nbsp;&nbsp; B Q, S, P, R &nbsp;&nbsp; C S, Q, P, R &nbsp;&nbsp; D Q, S, R, P &nbsp;&nbsp; E P, S, Q, R
--- solution
**First line.** Q is the hypothesis and needs nothing, so it must be first. This eliminates C and E.

**Introduced letters.** $a$ and $b$ are introduced in S. P and R use them, so S must come before P and R. This eliminates A (P before S).

**Justification test on B and D.** In D, R ("since $a + b$ is an integer, $m + n$ is even") comes before P, but R relies on P to know that $m + n = 2(a + b)$. So D fails. In B: Q (hypothesis), S (definition of even), P (algebra on S), R (repack using the definition). Every line is justified when it appears, and the last line is the claim.

**Answer: B.**
:::

::: example d2 | A proof by contrapositive
The following statements can be arranged to prove: *for every integer $n$, if $n^2$ is a multiple of 3, then $n$ is a multiple of 3.*

P: Then $n = 3k + 1$ or $n = 3k + 2$ for some integer $k$.
Q: So in both cases $n^2$ leaves remainder 1 on division by 3, and is not a multiple of 3.
R: Suppose $n$ is not a multiple of 3.
S: If $n = 3k + 1$ then $n^2 = 3(3k^2 + 2k) + 1$; if $n = 3k + 2$ then $n^2 = 3(3k^2 + 4k + 1) + 1$.
T: We have shown that if $n$ is not a multiple of 3 then $n^2$ is not a multiple of 3, which is the contrapositive of the statement, so the statement is true.
U: Suppose $n^2$ is a multiple of 3.

(a) Which statement is not used in the proof? (b) Give a valid order of the remaining statements.
--- solution
**Identify the proof type.** T mentions the contrapositive, so this is a proof by contrapositive. The first line must assume the negation of the conclusion: "$n$ is not a multiple of 3", which is R.

**(a)** U assumes the hypothesis of the original statement, which is how a *direct* proof would begin. Nothing in P, Q, S or T uses it: every other line works from "$n$ is not a multiple of 3". So **U is not used**. (Including it at the start would be worse than redundant: combined with R it would look like a proof by contradiction that never reaches a contradiction.)

**(b)** R first (assumption). P next: it follows from R, because a non-multiple of 3 leaves remainder 1 or 2, and it introduces $k$. S next: it uses $k$ and the two forms from P. Q next: it reads the remainders from S. T last: it summarises the contrapositive and concludes. Order: **R, P, S, Q, T**.

**Check by the justification test.** R needs nothing. P needs R. S needs P. Q needs S. T needs R and Q. Every arrow points forwards.
:::

::: example d2 | Infinitely many primes
The statements below form a proof that there are infinitely many primes. Which statement comes **fourth**?

P: Each $p_i$ leaves remainder 1 when $N$ is divided by it, so no $p_i$ divides $N$.
Q: Let $N = p_1 p_2 \cdots p_k + 1$.
R: Hence there are infinitely many primes.
S: Suppose, for contradiction, that there are only finitely many primes, $p_1, p_2, \dots, p_k$.
T: Since $N > 1$, $N$ has at least one prime factor $q$.
U: So $q$ is a prime that is not in the list $p_1, \dots, p_k$, contradicting the assumption that the list contains every prime.

A P &nbsp;&nbsp; B Q &nbsp;&nbsp; C T &nbsp;&nbsp; D U &nbsp;&nbsp; E either P or T
--- solution
**Skeleton.** "For contradiction" in S makes this a proof by contradiction, so S is first and R is last. U contains the contradiction, so it is second to last.

**Middle.** Q introduces $N$, which P, T and U use, so Q is second. That leaves P and T for positions 3 and 4.

**Do P and T depend on each other?** T needs only $N > 1$, which follows from Q. P needs only the definition of $N$ in Q. Neither uses the other. So both S, Q, P, T, U, R and S, Q, T, P, U, R pass the justification test, and either P or T can be fourth.

**Answer: E.** This is the rare case where the question has been designed to test whether you notice that two orders are valid. Options A and C are each half right. U needs both P (no $p_i$ divides $N$) and T ($q$ exists and divides $N$), so it cannot come before either. (Also note: the proof does *not* claim that $N$ itself is prime, a common misreading; $2 \times 3 \times 5 \times 7 \times 11 \times 13 + 1 = 30031 = 59 \times 509$.)
:::

::: example d3 | Reversing an inequality proof
A student wants to prove that $\dfrac{a + b}{2} \ge \sqrt{ab}$ for all non-negative real numbers $a$ and $b$, and writes:

1. $\dfrac{a + b}{2} \ge \sqrt{ab}$
2. $a + b \ge 2\sqrt{ab}$
3. $a - 2\sqrt{ab} + b \ge 0$
4. $(\sqrt a - \sqrt b)^2 \ge 0$, which is true since squares are non-negative.

(a) Explain why this is not a valid proof as written. (b) Write a valid proof using the same statements, justifying each step.
--- solution
**(a)** The argument starts by assuming line 1, the statement to be proved, and deduces a true statement from it. That shows only "if line 1 then line 4", which is the wrong direction: a false statement can imply a true one, so reaching a true statement says nothing about line 1.

**(b)** Reverse the order, and check each step is reversible.
- Since $a, b \ge 0$, the square roots $\sqrt a$ and $\sqrt b$ are real, and $(\sqrt a - \sqrt b)^2 \ge 0$ because the square of a real number is non-negative.
- Expanding, using $(\sqrt a)^2 = a$, $(\sqrt b)^2 = b$ and $\sqrt a \sqrt b = \sqrt{ab}$ (valid for $a, b \ge 0$): $a - 2\sqrt{ab} + b \ge 0$.
- Adding $2\sqrt{ab}$ to both sides: $a + b \ge 2\sqrt{ab}$.
- Dividing both sides by 2, which is positive, so the inequality is preserved: $\dfrac{a + b}{2} \ge \sqrt{ab}$. $\blacksquare$

**Comment.** Each step here is reversible (expanding, adding a quantity, dividing by a positive number), which is why the backwards working could be turned into a forward proof. The hypothesis $a, b \ge 0$ is used at the start, to make the square roots real and to justify $\sqrt a \sqrt b = \sqrt{ab}$. A complete proof says where every hypothesis is used.
:::

::: example d3 | Which argument is valid?
Which of the following is a valid proof that the equation $\sqrt{x + 6} = x$ has exactly one real solution, $x = 3$?

A. $\sqrt{x + 6} = x$, so $x + 6 = x^2$, so $(x - 3)(x + 2) = 0$, so $x = 3$ or $x = -2$. Hence the solutions are 3 and $-2$.

B. If $x = 3$ then $\sqrt{9} = 3$, so $x = 3$ is a solution. Hence it is the only solution.

C. If $\sqrt{x + 6} = x$ then $x + 6 = x^2$, so $(x - 3)(x + 2) = 0$, so $x = 3$ or $x = -2$. Checking, $\sqrt{9} = 3$ but $\sqrt{4} = 2 \ne -2$. So 3 is a solution and $-2$ is not, and any solution must be 3 or $-2$. Hence 3 is the only solution.

D. $x + 6 = x^2$ has solutions $3$ and $-2$, and since $\sqrt{x+6} = x$ is equivalent to $x + 6 = x^2$, both are solutions.
--- solution
**A** treats every step as reversible and so wrongly includes $-2$. The squaring step is not reversible.

**B** shows only that 3 is *a* solution. It says nothing about other possible solutions, so "only" is unjustified.

**D** claims the two equations are equivalent, which is false: squaring is not reversible, because $\sqrt{x + 6} \ge 0$ always while $x$ may be negative.

**C** is correct. It argues forwards in the valid direction (any solution satisfies the squared equation, so lies in $\{3, -2\}$), then checks each candidate in the original equation. This gives both halves: every solution is 3 (uniqueness), and 3 is a solution (existence).

**Answer: C.**
:::

::: stretch | Mersenne exponents must be prime
The statements below can be arranged into a proof that *if $2^m - 1$ is prime, where $m$ is a positive integer, then $m$ is prime.*

P: Let $x = 2^a$. Then $2^m - 1 = x^b - 1 = (x - 1)(x^{b-1} + x^{b-2} + \dots + x + 1)$.
Q: If $m = 1$ then $2^m - 1 = 1$, which is not prime.
R: Suppose $m$ is not prime.
S: Since $a > 1$, $x - 1 = 2^a - 1 \ge 3$; since $b > 1$, the second bracket is at least $x + 1 > 1$, so $x - 1 < 2^m - 1$.
T: If $m > 1$, then since $m$ is not prime, $m = ab$ for integers $a$ and $b$ with $1 < a < m$ and $1 < b < m$.
U: So $2^m - 1$ has a factor strictly between 1 and $2^m - 1$, and is not prime.
V: So in every case where $m$ is not prime, $2^m - 1$ is not prime; by the contrapositive, if $2^m - 1$ is prime then $m$ is prime.

(a) Arrange the statements into a valid proof. Is there more than one valid order?
(b) Why is statement Q needed?
(c) A student's version of T says only "$m = ab$ for positive integers $a$ and $b$". Which later statement is then no longer justified, and why? Give a value of $m$, $a$ and $b$ to illustrate.
--- solution
**(a)** V mentions the contrapositive, so the first line assumes the negation of the conclusion: R. A non-prime positive integer is either 1 or composite, so the proof splits into cases Q ($m = 1$) and T ($m > 1$). Within the $m > 1$ case, T introduces $a$ and $b$, P uses them and introduces $x$, S uses $x$, $a$ and $b$, and U uses S. V concludes from both cases.

A valid order is **R, Q, T, P, S, U, V**. Another valid order is **R, T, P, S, U, Q, V**, with the $m = 1$ case handled after the main case. Both pass the justification test, because Q depends only on R and is used only by V.

**(b)** "$m$ is not prime" includes $m = 1$, which is neither prime nor composite, and cannot be written as $ab$ with $1 < a, b < m$. Without Q, the case $m = 1$ would be missing, and the proof would not cover every non-prime $m$. (Here the claim still holds for $m = 1$ because $2^1 - 1 = 1$ is not prime, but the proof must say so.)

**(c)** S is no longer justified. It needs $a > 1$ to get $x - 1 \ge 3$, and $b > 1$ to make the second factor bigger than 1. With only "positive integers", we could have $a = 1$, $b = m$: for $m = 6$, $a = 1$, $b = 6$ gives $x = 2$, and the factorisation $63 = (2 - 1)(2^5 + \dots + 1) = 1 \times 63$ is trivial and shows nothing. With $a = 2$, $b = 3$ it gives $63 = 3 \times 21$, a genuine factorisation. The conditions on $a$ and $b$ in T are exactly what S depends on.
:::

# Common mistakes
- **Ordering by truth instead of by justification.** Every line of a jumbled proof is usually true; the question is whether it follows from what comes before.
- **Using a letter before it is introduced.** Check where each new symbol is born.
- **Missing hidden dependencies.** A line can depend on another without sharing a symbol, as when "$x + y$ is a ratio of integers" depends on the line that computes $x + y$.
- **Assuming there is exactly one valid order.** Side results and independent cases can often move. In a multiple choice question only one offered order is valid, but your own order may differ from it harmlessly.
- **Accepting a backwards proof.** Starting from the conclusion and reaching something true proves nothing until the chain is reversed, and it can only be reversed if every step is reversible.
- **Reversing a non-reversible step.** Squaring both sides, multiplying by something that could be zero, or multiplying an inequality by something that could be negative.
- **Leaving out the split in a proof by cases.** The line saying the cases cover every possibility is what makes the final "in every case" valid.
- **Confusing redundant with unjustified.** A redundant line is unused but harmless; an unjustified line breaks the proof.

# Exam technique
- Read the claim first, then skim the lines to identify the proof type; the type fixes the skeleton (first line, last line, position of the contradiction or the split).
- Use the options: check first and last lines of every option before anything else. This typically halves the options in under a minute.
- Underline every introduced letter ($k$, $N$, $q$, $r$) and the line that introduces it.
- When two options survive, apply the justification test line by line to each; the first unjustified line eliminates an option.
- For "which line comes in position $k$", answer the question asked: you may not need the whole order.
- Beware of "either" options: they are correct exactly when two lines are independent of each other.
- Time: aim for two to three minutes per ordering question.

# Board notes
- **TMUA:** Prf4, "Rearrange a sequence of statements into the correct order", is tested directly, usually by multiple choice on which order is valid, which line comes in a given position, or which line is unnecessary. Err1 and Err2 (errors in proofs) overlap heavily with the traps in this lesson.
- **A level Mathematics (AQA 7357, Edexcel 9MA0, OCR H240):** proofs must be written as a logical chain from assumptions to conclusion, and examiners penalise backwards working and unexplained steps. AQA groups this under overarching theme OT1, "Mathematical argument, language and proof", which asks students to construct and present arguments by logical deduction with precise statements.
- **A level Further Mathematics:** induction proofs have a rigid order (base case, inductive hypothesis, inductive step, conclusion), and the same ordering skill applies.
- **Cambridge CS:** Part IA Discrete Mathematics expects proofs written forwards with every step justified; the dependency-graph view reappears in Algorithms as topological sorting.

# Connections
- **Direct deductive proof:** the chain $A \Rightarrow P \Rightarrow Q \Rightarrow B$ is exactly what an ordering question asks you to reassemble.
- **Proof by contradiction and contrapositive:** their skeletons fix the first and last lines.
- **Proof by cases:** the split line must come before the cases.
- **Errors in proofs (Err1, Err2):** circular reasoning, backwards working and non-reversible steps are classic errors.
- **Converse and implication:** the backwards-proof trap is the confusion of an implication with its converse.
- **Algorithms:** a valid order of a dependency graph is a topological sort, used in build systems, spreadsheets and schedulers.

# Summary
- A proof is a sequence in which every line follows from hypotheses, definitions, known results and earlier lines, ending with the claim.
- The justification test: could this line be written now, using only what came before?
- Draw dependencies as a graph; valid orders are those in which every arrow points forwards, and there may be several.
- Anchors: the first line needs nothing; the last line is the claim; letters must be introduced before use; signpost words hint at roles.
- Skeletons: contradiction (assume, deduce, contradiction, conclude); contrapositive (assume not B, conclude not A); cases (split, cases, "in every case").
- Traps: circular reasoning, backwards proofs, non-reversible steps such as squaring, and redundant or unjustified lines.

# Sources
- UAT-UK, *TMUA Content Specification*, Paper 2 section: Prf4 "Rearrange a sequence of statements into the correct order", with Prf1, Err1 and Err2 (read via the Physics and Maths Tutor copy of the specification).
- UAT-UK, *TMUA Notes on Logic and Proof* (2021), "Proof: Direct deductive proofs" (the chain $A \Rightarrow P \Rightarrow Q \Rightarrow R \Rightarrow B$), "Proof by contradiction" (the $\sqrt 2$ proof) and "Common errors in proofs" (squaring equations), read via the STEP Support copy at maths.org.
- Richard Hammack, *Book of Proof* (3rd edition), Chapter 4 "Direct Proof" (4.3 and the guidelines for writing proofs) and Chapter 6 "Proof by Contradiction".
- Lehman, Leighton and Meyer, *Mathematics for Computer Science* (MIT 6.042J), Chapter 1, sections "Proving an Implication" and "Good Proofs in Practice", and the chapter on directed graphs for topological sorting.
- AQA 7357 A-level Mathematics specification, Section 3.1 Overarching themes (OT1 Mathematical argument, language and proof). The valid-order counts in this lesson were checked by computer enumeration of all permutations.

# Retrieval
Q: What does TMUA specification item Prf4 ask you to do?
A: Rearrange a sequence of statements into the correct order.
Q: What is the justification test?
A: For each line in turn, ask whether it can be written using only hypotheses, definitions, known results and earlier lines.
Q: In a dependency graph, what makes an order valid?
A: Every arrow points forwards: each line comes after every line it depends on (a topological order).
Q: Can a proof have more than one valid order?
A: Yes, when some lines are independent of each other, such as side results or separate cases.
Q: What is the first line of a proof by contrapositive of "if A then B"?
A: Suppose not B.
Q: In a proof by contradiction, where does the contradiction usually go?
A: Second to last, just before the conclusion, after every line it relies on.
Q: What line must precede the cases in a proof by cases?
A: The line establishing that the cases are exhaustive.
Q: Why is a proof that starts from the conclusion and reaches a true statement invalid?
A: It proves the wrong direction; a false statement can imply a true one.
Q: Which common algebraic step cannot be reversed?
A: Squaring both sides (also multiplying by a quantity that might be zero or negative).
Q: What is the difference between a redundant and an unjustified line?
A: A redundant line is not used by anything later; an unjustified line has no support before it. Only the second breaks the proof.
Q: What is circular reasoning also called?
A: Begging the question: using the conclusion as a step in its own proof.

# Questions
::: q mcq d1 id=osp-01 sec=1 kind=detail
Which is the wording of TMUA specification item Prf4?
- [ ] Make conjectures based on small cases, and then justify these conjectures.
- [x] Rearrange a sequence of statements into the correct order.
- [ ] Identify errors in purported proofs.
- [ ] Follow a proof of the following types: direct, by cases, by contradiction, by counterexample.
- [ ] Deduce implications from given statements.
--- explanation
Prf4 is the ordering item. The others are Prf3, Err1, Prf1 (paraphrased) and Prf2.
:::

::: q mcq d1 id=osp-02 sec=1
In a dependency graph of proof statements, what is an ordering in which every arrow points forwards called?
- [ ] A spanning tree
- [ ] A Hamiltonian path
- [x] A topological order (or topological sort)
- [ ] A breadth-first search
- [ ] A contrapositive
--- explanation
A topological order lists the nodes of a directed graph without cycles so that each node comes after all the nodes with arrows into it. Breadth-first search explores a graph but does not by itself respect all dependencies.
:::

::: q mcq d1 id=osp-03 sec=2
Which condition must every line of a valid proof satisfy when it appears?
- [ ] It must be true.
- [ ] It must use a new letter.
- [x] It must follow from the hypotheses, definitions, known results and earlier lines.
- [ ] It must follow from the conclusion.
- [ ] It must be shorter than the line after it.
--- explanation
Truth is not enough: a true line written before its support is unjustified. Following from the conclusion is circular.
:::

::: q mcq d2 id=osp-04 sec=2 kind=detail
A proof of "if $n$ is odd then $n^2$ is odd" is written as: (1) $n^2 = 4k^2 + 4k + 1$; (2) suppose $n$ is odd; (3) so $n = 2k + 1$ for some integer $k$; (4) hence $n^2$ is odd. Which line fails the justification test first?
- [x] Line 1, because it uses $k$ before $k$ is introduced and depends on line 3.
- [ ] Line 2, because the hypothesis must come last.
- [ ] Line 3, because it does not follow from line 2.
- [ ] Line 4, because it is the conclusion.
- [ ] None: every line is true, so the order is valid.
--- explanation
Line 1 depends on $n = 2k + 1$, which is line 3. All the lines are true about an odd $n$, but line 1 is not justified when it appears. The correct order is 2, 3, 1, 4.
:::

::: q numeric d2 id=osp-05 sec=3 answer=8 tol=0
A proof has five lines P, Q, R, S, T. Line R uses P and Q, line T uses R and S, and P, Q and S use no other line. T is the conclusion. How many orders of the five lines are valid?
--- explanation
P and Q must both precede R (2 orders of P and Q), giving a chain like P, Q, R or Q, P, R; T is last; S can be placed in any of the 4 positions before T. Total $2 \times 4 = 8$. A computer enumeration of all 120 permutations confirms 8.
:::

::: q numeric d3 id=osp-06 sec=3 answer=5 tol=0
Six statements A to F form a proof. B and C each use A; D uses B; E uses B and C; F uses D and E, and F is the conclusion. How many valid orders are there?
--- explanation
A is first and F last. Of B, C, D, E: B must precede D and E, C must precede E. Listing: B C D E, B C E D, B D C E, C B D E, C B E D. That is 5, confirmed by checking all 720 permutations by computer.
:::

::: q mcq d2 id=osp-07 sec=3 kind=detail
In the proof that $n^2 - 1$ is divisible by 8 for odd $n$, with lines P ($n = 2k + 1$), Q ($n^2 - 1 = 4k(k+1)$), R ($k(k+1)$ is even), S ($k(k+1) = 2m$) and T ($n^2 - 1 = 8m$), which of these orders is **not** valid?
- [ ] P, Q, R, S, T
- [ ] P, R, Q, S, T
- [ ] P, R, S, Q, T
- [x] P, S, R, Q, T
--- explanation
S ($k(k+1) = 2m$) depends on R ($k(k+1)$ is even), so S cannot come before R. The other three are exactly the three valid orders.
:::

::: q mcq d1 id=osp-08 sec=4
Jumbled lines of a proof are: "Hence $mn$ is odd." "Let $m$ and $n$ be odd." "Then $mn = 4ab + 2a + 2b + 1 = 2(2ab + a + b) + 1$." "So $m = 2a + 1$ and $n = 2b + 1$ for some integers $a$ and $b$." Which line comes first?
- [ ] Hence $mn$ is odd.
- [x] Let $m$ and $n$ be odd.
- [ ] Then $mn = 2(2ab + a + b) + 1$.
- [ ] So $m = 2a + 1$ and $n = 2b + 1$.
--- explanation
The first line must need no justification: the hypothesis. "So" and "Then" signal consequences, and "Hence" signals the conclusion.
:::

::: q mcq d2 id=osp-09 sec=4 kind=detail
Which of the following is the most reliable anchor for fixing the middle of a jumbled proof?
- [ ] The length of each line
- [ ] Alphabetical order of the labels
- [x] The line where each new letter or object is introduced, which must precede every line that uses it
- [ ] Signpost words such as "so" and "hence", which always fix the order completely
- [ ] The number of equals signs in each line
--- explanation
Signpost words are helpful hints but can be scrambled or absent and do not fix order on their own. Introduced letters give hard constraints.
:::

::: q mcq d2 id=osp-10 sec=5
Which order of these lines gives a proof that the sum of two rational numbers is rational?
(1) Then $x + y = \frac{ad + bc}{bd}$.
(2) Let $x = \frac ab$ and $y = \frac cd$ with $a, b, c, d$ integers and $b, d \ne 0$.
(3) Since $ad + bc$ and $bd$ are integers and $bd \ne 0$, $x + y$ is a ratio of integers with non-zero denominator.
(4) Hence $x + y$ is rational.
- [ ] 1, 2, 3, 4
- [x] 2, 1, 3, 4
- [ ] 2, 1, 4, 3
- [ ] 2, 3, 1, 4
- [ ] 4, 2, 1, 3
--- explanation
(2) introduces the letters; (1) computes $x + y$; (3) needs (1) to know what $x + y$ equals; (4) concludes. 1, 2, 3, 4 uses letters before they are introduced; 2, 3, 1, 4 has (3) before the line it depends on; the others misplace the conclusion.
:::

::: q written d2 id=osp-11 sec=5 marks=3
The following lines prove that if $n = 3k + 1$ for some integer $k$, then $n^2 + 2$ is divisible by 3. Put them in a valid order and state the reason that justifies line (c).
(a) Hence $n^2 + 2$ is divisible by 3.
(b) $n^2 + 2 = 9k^2 + 6k + 3$.
(c) $9k^2 + 6k + 3 = 3(3k^2 + 2k + 1)$, and $3k^2 + 2k + 1$ is an integer.
(d) Suppose $n = 3k + 1$ for some integer $k$. Then $n^2 = 9k^2 + 6k + 1$.
--- markscheme
- B1 Starts with (d), the hypothesis with its immediate consequence.
- B1 Order d, b, c, a.
- B1 Justifies (c): factorising out 3, and integers are closed under multiplication and addition, so the bracket is an integer.
--- model
Order: d, b, c, a. Line (d) is the hypothesis and expands $n^2$. Line (b) adds 2. Line (c) factorises out 3; it is justified because $3k^2 + 2k + 1$ is built from the integer $k$ by multiplication and addition, so it is an integer. Line (a) concludes, since $n^2 + 2$ is 3 times an integer.
--- explanation
This is the unpack, manipulate, repack shape: definition in (d), algebra in (b) and (c), definition of divisibility in (a).
:::

::: q mcq d2 id=osp-12 sec=6
In the proof that $\sqrt 2$ is irrational, the lines are: P "So $p$ is even." Q "So $q^2 = 2r^2$, and $q$ is even." R "Suppose $\sqrt 2 = p/q$ in lowest terms." S "So $p^2 = 2q^2$." T "This contradicts $p/q$ being in lowest terms." U "Write $p = 2r$; then $4r^2 = 2q^2$." V "Hence $\sqrt 2$ is irrational." Which order is valid?
- [ ] R, S, Q, P, U, T, V
- [x] R, S, P, U, Q, T, V
- [ ] R, P, S, U, Q, T, V
- [ ] R, S, P, T, U, Q, V
- [ ] S, R, P, U, Q, T, V
--- explanation
R (assumption), S (square it), P (needs S), U (needs P to write $p = 2r$), Q (needs U), T (needs P, Q and R), V (conclusion). Q before P fails because Q needs $r$ from U; T before Q fails because the contradiction needs $q$ even.
:::

::: q mcq d1 id=osp-13 sec=6 kind=detail
A proof by contrapositive of "if $n^2$ is even then $n$ is even" should begin with which line?
- [ ] Suppose $n^2$ is even.
- [ ] Suppose $n$ is even.
- [x] Suppose $n$ is odd.
- [ ] Suppose $n^2$ is odd.
- [ ] Suppose, for contradiction, that $n^2$ is even and $n$ is even.
--- explanation
The contrapositive is "if $n$ is not even then $n^2$ is not even", so it starts by assuming $n$ is odd (not even). "Suppose $n^2$ is even" begins a direct proof; "suppose $n$ is even" assumes the conclusion.
:::

::: q written d2 id=osp-14 sec=6 marks=4
The following statements prove that there are infinitely many primes, but they are jumbled.
(a) Since $N > 1$, $N$ has a prime factor $q$.
(b) Hence there are infinitely many primes.
(c) Let $N = p_1 p_2 \cdots p_k + 1$.
(d) Dividing $N$ by any $p_i$ leaves remainder 1, so no $p_i$ divides $N$.
(e) Suppose, for contradiction, that the only primes are $p_1, \dots, p_k$.
(f) So $q$ is a prime not in the list, which contradicts (e).
Write down a valid order, and explain why statement (f) cannot come before statement (d).
--- markscheme
- B1 (e) first and (b) last.
- B1 (c) second, as it introduces $N$.
- B1 A valid order such as e, c, d, a, f, b (or e, c, a, d, f, b).
- B1 Explains that (f) concludes $q$ is not in the list, which uses (d): since no $p_i$ divides $N$ but $q$ does, $q$ cannot be any $p_i$.
--- model
A valid order is e, c, d, a, f, b (e, c, a, d, f, b is also valid, since (a) and (d) are independent). Statement (f) says $q$ is not in the list; the reason is that $q$ divides $N$ (from (a)) while no $p_i$ divides $N$ (from (d)). So (f) depends on (d) and cannot be written before it.
--- explanation
The dependency of (f) on both (a) and (d) is the key: the contradiction combines two facts, so it comes after both.
:::

::: q mcq d2 id=osp-15 sec=7
A proof that $n^2 + 1$ is never divisible by 3 consists of a line L ("every integer is $3k$, $3k + 1$ or $3k + 2$"), three case lines C0, C1, C2 (one for each form), and a conclusion F ("in every case, $n^2 + 1$ is not divisible by 3"). Which order is **not** valid?
- [ ] L, C0, C1, C2, F
- [ ] L, C2, C1, C0, F
- [ ] L, C1, C0, C2, F
- [x] C0, C1, C2, L, F
--- explanation
The split line L must come before the cases, because each case begins "if $n = 3k + r$", which relies on L to introduce $k$ and the three forms. The cases themselves can be in any order.
:::

::: q mcq d2 id=osp-16 sec=7 kind=detail
Why must the line establishing an exhaustive split appear in a proof by cases?
- [ ] Because it is needed to introduce the hypothesis.
- [x] Because the final "in every case" conclusion is only valid if the cases cover every possibility.
- [ ] Because the cases must not overlap.
- [ ] Because it makes the proof longer and so more convincing.
- [ ] Because it is the contradiction.
--- explanation
Cases may overlap harmlessly; what matters is that they are exhaustive. Without the split line, the proof does not show that nothing has been missed.
:::

::: q mcq d2 id=osp-17 sec=8
A student writes: "$x^2 + 1 \ge 2x$, so $x^2 - 2x + 1 \ge 0$, so $(x - 1)^2 \ge 0$, which is true. Hence $x^2 + 1 \ge 2x$ for all real $x$." What is the best description of this argument?
- [ ] It is a correct proof as written.
- [ ] It is wrong, because $(x - 1)^2 \ge 0$ is false for some $x$.
- [x] It starts from the conclusion; it becomes a valid proof when written in reverse order, because each step is reversible.
- [ ] It is wrong, and cannot be repaired, because one step squares both sides.
- [ ] It is a proof by contradiction.
--- explanation
The argument runs in the wrong direction. Each step (adding or subtracting $2x$, factorising) is reversible, so reversing the order gives a correct proof starting from the true fact $(x - 1)^2 \ge 0$. No step squares both sides.
:::

::: q mcq d1 id=osp-18 sec=8 kind=detail
What is the name for the error of using the statement being proved as a step in its own proof?
- [ ] Affirming the consequent
- [ ] Denying the antecedent
- [x] Circular reasoning (begging the question)
- [ ] Proof by exhaustion
- [ ] A redundant step
--- explanation
Circular reasoning assumes what it sets out to show. Affirming the consequent and denying the antecedent are invalid inference patterns from an implication.
:::

::: q mcq d3 id=osp-19 sec=8 kind=detail
Solving $\sqrt{x + 2} = x$, a student writes: (1) $\sqrt{x + 2} = x$; (2) $x + 2 = x^2$; (3) $x^2 - x - 2 = 0$; (4) $(x - 2)(x + 1) = 0$; (5) $x = 2$ or $x = -1$. Which implication in the reverse direction is false?
- [x] (2) implies (1)
- [ ] (3) implies (2)
- [ ] (4) implies (3)
- [ ] (5) implies (4)
- [ ] None: all steps are reversible
--- explanation
Going from (2) back to (1) would require undoing a squaring, which fails when $x < 0$: $x = -1$ satisfies (2) but $\sqrt{1} = 1 \ne -1$. The other steps (rearranging, factorising) are reversible. So the only solution is $x = 2$.
:::

::: q written d3 id=osp-20 sec=8 marks=4
A student proves that $\dfrac ab + \dfrac ba \ge 2$ for all positive real numbers $a$ and $b$ by writing: "$\dfrac ab + \dfrac ba \ge 2$, so $a^2 + b^2 \ge 2ab$, so $(a - b)^2 \ge 0$, which is true." Rewrite this as a valid proof, and state where the condition that $a$ and $b$ are positive is used.
--- markscheme
- M1 Starts from $(a - b)^2 \ge 0$, true for all real $a, b$.
- A1 Deduces $a^2 + b^2 \ge 2ab$ by expanding and adding $2ab$.
- M1 Divides by $ab$, stating that $ab > 0$ so the inequality direction is preserved.
- A1 Reaches $\frac ab + \frac ba \ge 2$, and identifies the use of positivity (division by $ab > 0$).
--- model
Since $a - b$ is real, $(a - b)^2 \ge 0$. Expanding, $a^2 - 2ab + b^2 \ge 0$, so $a^2 + b^2 \ge 2ab$. Because $a$ and $b$ are positive, $ab > 0$, so dividing both sides by $ab$ preserves the inequality: $\frac{a^2 + b^2}{ab} \ge 2$, that is, $\frac ab + \frac ba \ge 2$. $\blacksquare$ Positivity is used when dividing by $ab$: if $ab$ were negative the inequality would reverse, and if it were zero the division would be impossible.
--- explanation
Reversing a backwards argument is valid only when every step reverses; here the step that needs care is multiplying or dividing by $ab$.
:::

::: q mcq d2 id=osp-21 sec=8
A proof that $n^2 - 1$ is divisible by 8 for odd $n$ contains the extra line "$n^2$ is odd", which no later line uses. How should this line be described?
- [x] Redundant: true and justifiable, but not needed.
- [ ] Unjustified: it breaks the proof.
- [ ] Circular: it assumes the conclusion.
- [ ] The contradiction.
- [ ] The exhaustive split.
--- explanation
A line that nothing depends on is redundant. It does not make the proof wrong. An unjustified line would be one with no support before it.
:::

::: q mcq d2 id=osp-22 sec=9
You are given six statements and six suggested orders, exactly one of which is valid. What is the most efficient first step?
- [ ] Build the full dependency graph and count all valid orders.
- [x] Check the first and last line of every option against what a first and last line must be.
- [ ] Check whether every statement is true.
- [ ] Choose the option whose labels are closest to alphabetical order.
- [ ] Work through the first option line by line before looking at the others.
--- explanation
First and last lines are the strongest anchors and are quick to check, typically eliminating several options at once. All statements are normally true, so checking truth does not help.
:::

::: q mcq d3 id=osp-23 sec=9
Statements for a proof that the product of two consecutive integers is even: P "Let $n$ be an integer." Q "If $n$ is even, then $n$ is a factor of $n(n + 1)$, so $n(n+1)$ is even." R "Every integer is either even or odd." S "If $n$ is odd, then $n + 1$ is even, so $n(n + 1)$ is even." T "Hence $n(n+1)$ is even for every integer $n$." U "So $n(n+1)$ is even, and therefore $n$ is even." Which statement should be left out, and which order of the rest is valid?
- [ ] Leave out R; order P, Q, S, T, U
- [x] Leave out U; order P, R, Q, S, T
- [ ] Leave out U; order R, Q, S, P, T
- [ ] Leave out Q; order P, R, S, U, T
- [ ] Leave out P; order R, S, Q, U, T
--- explanation
U draws a false conclusion ($n(n+1)$ even does not make $n$ even), so it must go. R is the exhaustive split and must precede the cases Q and S. P introduces $n$ and comes first; T concludes. R, Q, S, P, T uses $n$ before introducing it.
:::

::: q mcq d3 id=osp-24 sec=9
Which of these arguments is a valid proof that the only real solution of $\sqrt{x + 6} = x$ is $x = 3$?
- [ ] Squaring gives $x^2 - x - 6 = 0$, so $x = 3$ or $x = -2$; hence both are solutions.
- [ ] Substituting $x = 3$ gives $\sqrt 9 = 3$, so 3 is the only solution.
- [x] Any solution satisfies $x^2 - x - 6 = 0$, so is 3 or $-2$; substituting, 3 works and $-2$ gives $2 \ne -2$; so 3 is the only solution.
- [ ] The equations $\sqrt{x + 6} = x$ and $x + 6 = x^2$ are equivalent, so the solutions are 3 and $-2$.
- [ ] Since $x = 3$ satisfies $x + 6 = x^2$, it satisfies $\sqrt{x + 6} = x$, and no other number does because the square root is unique.
--- explanation
Only the third option argues in the valid direction (solution implies candidate) and then checks candidates in the original equation, giving both uniqueness and existence. The first and fourth treat squaring as reversible; the second proves existence only; the last asserts uniqueness without justification.
:::
