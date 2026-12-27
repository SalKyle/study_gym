---
id: tmua.paper-2-the-logic-of-arguments.contrapositive-of-a-statement
title: Contrapositive of a statement
version: 1
updated: 2026-12-27
minutes: 100
---
# Objectives
- Form the contrapositive of any implication, whatever wording it is written in, by translating to *if … then …*, swapping, and negating both parts correctly.
- Explain with a truth table, with a set picture and with the "forbidden row" idea why a statement and its contrapositive are logically equivalent.
- Negate hypotheses and conclusions that contain "and", "or", inequalities, "all", "some" and "at least", without the classic sign and connective errors.
- Use the contrapositive as a deduction (modus tollens) and distinguish it from the invalid patterns that look similar.
- Write a clean proof by contrapositive, and recognise when it is the right method: a conclusion that is hard to work with directly, a hypothesis about a square or product, or a statement about irrational or non-existent things.
- Answer TMUA questions that ask which statements must be true, which statement is the contrapositive, and which argument is valid.

# Prerequisites
- The lessons *If A then B*, *A if B and A only if B* and *Converse of a statement*: translating every wording to *if … then …*, the single falsifying row, and the converse and inverse.
- Basic algebra with inequalities, and the definitions of even, odd, rational and irrational numbers.

# Why the contrapositive matters
In the lesson on the converse you met three rearrangements of *if A then B*: the converse *if B then A*, the inverse *if not A then not B*, and the contrapositive *if not B then not A*. Two of those three are traps, because their truth is not guaranteed by the original. The contrapositive is the exception. It says **exactly the same thing** as the original, so whenever one is true the other is true, and whenever one is false the other is false.

That single fact does three jobs, and TMUA tests all three.

**It tells you what must follow.** A very common Paper 2 question gives you a true statement and asks which of several others must also be true. The contrapositive is always one of the options that must be true; the converse and inverse are always tempting options that need not be.

**It is a valid deduction.** If you know *if A then B*, and you learn that B is false, you may conclude that A is false. This pattern, called **modus tollens** (Latin for "the way that denies"), is the contrapositive in action. It is the logic behind every proof that ends "which is impossible, so the assumption was wrong", and behind every scientific test where a prediction fails.

**It is a proof method.** Some statements are hard to prove directly but easy to prove in contrapositive form. "If $n^2$ is even then $n$ is even" is awkward head-on, because knowing $n^2 = 2k$ tells you little about $n$. Its contrapositive, "if $n$ is odd then $n^2$ is odd", is a one-line calculation. Because the two statements are equivalent, proving the second proves the first.

The specification wording matters here. TMUA's content specification lists the contrapositive by name in Arg1, alongside the converse, and expects you to understand how the truth of a statement relates to the truth of its contrapositive. The official *Notes on Logic and Proof* also present proof by contrapositive as a standard method. At A level, proof by contradiction and contrapositive-style arguments appear in the proof unit, and at university the contrapositive is used constantly, often without being named.

Pause and predict: the statement "if it is raining, then the pavement is wet" is true in some town. Which of these must also be true there: (i) "if the pavement is wet, then it is raining"; (ii) "if the pavement is not wet, then it is not raining"; (iii) "if it is not raining, then the pavement is not wet"? Decide before reading on.

# Forming the contrapositive in any wording
The method has three steps and you should do them in this order every time.

1. **Translate** the statement into the standard form *if H then C*, identifying the hypothesis H and the conclusion C, and keeping any "for all" in front.
2. **Swap** H and C.
3. **Negate** both of them.

The result is *if not C then not H*. In arrow notation, $H \Rightarrow C$ becomes $\neg C \Rightarrow \neg H$: the arrow is reversed and both ends get a "not".

The translation step is where most errors happen, so here is the full set of wordings from the earlier lessons, with their contrapositives.

| Wording | Standard form | Contrapositive |
|---|---|---|
| If A then B | $A \Rightarrow B$ | If not B then not A |
| A only if B | $A \Rightarrow B$ | If not B then not A |
| A if B | $B \Rightarrow A$ | If not A then not B |
| B whenever A | $A \Rightarrow B$ | If not B then not A |
| A is sufficient for B | $A \Rightarrow B$ | If not B then not A |
| B is necessary for A | $A \Rightarrow B$ | If not B then not A |
| All A are B | for all x, $A(x) \Rightarrow B(x)$ | Everything that is not B is not A |
| Only B are A | for all x, $A(x) \Rightarrow B(x)$ | Everything that is not B is not A |
| A unless B | $\neg B \Rightarrow A$ | If not A then B |

Look at the row for "A if B". The contrapositive is *if not A then not B*, which looks like the inverse of the sentence as written, because the sentence puts A first. That is exactly why you translate before you swap. If you form the "contrapositive" of the sentence's word order without translating, you get the wrong statement.

The "unless" row needs a word of explanation. "A unless B" means "if not B, then A": I will walk to work unless it rains means if it does not rain, I walk. Its contrapositive negates both parts: if not A then not (not B), and "not not B" is simply B. So the contrapositive is *if not A then B*: if I did not walk, it rained. Double negations should always be cleaned up.

Here are some worked translations.

- "Every prime greater than 2 is odd." Standard form: for all integers $n$, if $n$ is prime and $n > 2$, then $n$ is odd. Contrapositive: for all integers $n$, if $n$ is even, then $n$ is not a prime greater than 2. (The negation of the hypothesis "prime and greater than 2" is "not prime or not greater than 2"; Section 6 explains why.)
- "A function is continuous whenever it is differentiable." Standard form: if $f$ is differentiable, then $f$ is continuous. Contrapositive: if $f$ is not continuous, then $f$ is not differentiable. This is the version you use in practice: a graph with a jump cannot have a derivative at the jump.
- "$x > 2$ is sufficient for $x^2 > 4$." Standard form: if $x > 2$ then $x^2 > 4$. Contrapositive: if $x^2 \le 4$ then $x \le 2$.

Notice that the quantifier ("for all $n$", "for all $x$") stays in front and is **not** negated. You negate the two conditions inside, not the "for all". The contrapositive of a universal statement is another universal statement about the same set.

Pause and predict: write the contrapositive of "a positive integer is divisible by 6 only if it is divisible by 3".

# Why a statement and its contrapositive are equivalent
It is not enough to remember that the contrapositive is equivalent; you should be able to see why, in three different ways. Each view is useful in a different kind of question.

**View 1: the forbidden row.** An implication *if A then B* is false in exactly one situation: A true and B false. Now ask when *if not B then not A* is false. It is false exactly when its hypothesis, "not B", is true and its conclusion, "not A", is false. That means B is false and A is true: **the same situation**. Two statements that are false in exactly the same situations, and true in all the others, are logically equivalent. That is the whole proof.

| A | B | if A then B | if not B then not A |
|---|---|---|---|
| T | T | T | T |
| T | F | **F** | **F** |
| F | T | T | T |
| F | F | T | T |

Compare the converse, which fails in the row A false, B true. The converse and the original forbid different rows; the contrapositive and the original forbid the same row.

::: viz truthtable vars=A,B quiz=yes | Fill in both columns using the forbidden-row idea, then check. The two columns should agree in every row.
A -> B
not B -> not A
:::

**View 2: the set picture.** For a statement about a variable, *for all $x$, if $A(x)$ then $B(x)$* says that the set $S_A$ where A holds sits inside the set $S_B$ where B holds. Now look outside the sets. Anything outside $S_B$ cannot be inside $S_A$, because $S_A$ is entirely within $S_B$. So the region "not B" lies inside the region "not A": *if not B then not A*. In symbols, $S_A \subseteq S_B$ if and only if $\overline{S_B} \subseteq \overline{S_A}$, where the bar means complement. Taking complements reverses the subset relation, just as the contrapositive reverses the arrow.

::: viz venn | A sits inside B. Shade "not B" and then "not A": everything outside B is also outside A. That is the contrapositive as a picture.
A: values where the hypothesis A holds
B: values where the conclusion B holds
subset: A in B
preset: not B | Outside B (not B)
preset: not A | Outside A (not A)
preset: A -> B | Where "if A then B" is satisfied
:::

**View 3: a concrete count.** Take the true statement "if a positive integer is a multiple of 4, then it is even", over the integers 1 to 20. The odd numbers (the "not B" values) are 1, 3, 5, …, 19. Every one of them is not a multiple of 4. So "if odd then not a multiple of 4" holds for every value, which is the contrapositive. Meanwhile the converse "if even then a multiple of 4" fails at 2, 6, 10, 14 and 18.

The equivalence works in both directions. The contrapositive of the contrapositive is the original: swap and negate *if not B then not A* and you get *if not not A then not not B*, which is *if A then B*. So you can always move between the two forms freely, in a proof or in a multiple-choice question.

One consequence is worth stating separately, because it catches people out. **A counterexample to the contrapositive is a counterexample to the original, and vice versa.** If you can find a value with "not B" true and "not A" false, then at that value A is true and B is false. There is only ever one kind of counterexample to search for.

# The contrapositive as a deduction: modus tollens
An argument is **valid** if its conclusion is guaranteed whenever its premises are true. There are four patterns built from *if A then B* plus one extra fact, and only two of them are valid.

| Name | Premises | Conclusion | Valid? |
|---|---|---|---|
| Modus ponens (affirming the antecedent) | If A then B; A | B | **Yes** |
| Modus tollens (denying the consequent) | If A then B; not B | not A | **Yes** |
| Affirming the consequent | If A then B; B | A | No |
| Denying the antecedent | If A then B; not A | not B | No |

Modus tollens is modus ponens applied to the contrapositive. Knowing *if A then B* means you also know *if not B then not A*; learn "not B" and modus ponens gives "not A".

The two invalid patterns are the converse and the inverse wearing disguises. Affirming the consequent uses the converse *if B then A*; denying the antecedent uses the inverse *if not A then not B*. Neither is guaranteed.

Here is an everyday example of each, with the same premise: "if the alarm was set, the alarm rang".

- The alarm was set, so it rang. (Modus ponens: valid.)
- The alarm did not ring, so it was not set. (Modus tollens: valid, assuming the premise really is true.)
- The alarm rang, so it was set. (Affirming the consequent: invalid; something else might have set it off.)
- The alarm was not set, so it did not ring. (Denying the antecedent: invalid, for the same reason.)

Modus tollens is the logic of falsification in science. A hypothesis H predicts an observation O: if H then O. The experiment shows not O. So not H: the hypothesis is refuted. The reverse, observing O and concluding H, is affirming the consequent, which is why a successful prediction supports a hypothesis but never proves it.

In data work the same structure appears constantly. Suppose a pipeline is written so that "if the input file passes validation, then every cell barcode is unique". You find a duplicated barcode in the output. Modus tollens says the input did not pass validation (or that the code does not do what it claims, which is the premise failing). What you may **not** conclude from unique barcodes is that validation passed.

TMUA often presents an argument in words and asks whether it is valid. The method is: translate the conditional premise to *if A then B*, identify which of A, B, not A, not B the second premise asserts, and look it up in the table above. Only "A" and "not B" give valid conclusions.

# Contrapositive, converse, inverse and negation
You now have four statements built from one implication, plus its negation. Keep them apart by what each does to H and C.

| Statement | Form | Equivalent to the original? |
|---|---|---|
| Original | if H then C | itself |
| Converse | if C then H | no |
| Inverse | if not H then not C | no (it is equivalent to the converse) |
| Contrapositive | if not C then not H | **yes** |
| Negation | H and not C | no: it is true exactly when the original is false |

A useful picture is a square. Put the original top left and the converse top right (they differ by a swap). Put the inverse bottom left (negate both) and the contrapositive bottom right (swap and negate). Diagonally opposite corners are equivalent: original with contrapositive, converse with inverse. Neighbours are independent.

Three short tests let you classify any option quickly.

- **Is there a swap?** Converse and contrapositive have C in the hypothesis. Original and inverse have H there.
- **Are there negations?** Inverse and contrapositive negate both parts. Original and converse negate neither.
- **Is it an "if" at all?** The negation is an "and" statement. Any option of the form "H and not C" is the negation, which is the opposite of the original, not a rearrangement of it.

So the contrapositive is the only option that has **both** a swap and two negations. An option with a swap and no negations is the converse; two negations and no swap is the inverse.

A trap worth naming: an option that negates only one part, such as "if not C then H" or "if H then not C". These are not any of the standard rearrangements and are usually unrelated to the original's truth. "If H then not C" is especially dangerous, because it sounds like a denial of the original. It is not the negation: the negation is "H and not C", which says there **is** a case of H without C, whereas "if H then not C" says **every** case of H lacks C.

Pause and predict: the statement "if a number is a perfect square, then it is not prime" is true for positive integers. Write its contrapositive and decide whether it sounds true.

# Negating the parts correctly
The swap is easy; the negations are where marks are lost. Every rule below is something you must apply inside a contrapositive.

**Inequalities.** The negation of $x > 3$ is $x \le 3$, not $x < 3$. The negation of $x \ge 3$ is $x < 3$. The boundary value always moves to the other side. For a double inequality, the negation of $1 < x < 5$ is "$x \le 1$ or $x \ge 5$": being outside an interval means being at or below one end **or** at or above the other.

**"And" and "or" (De Morgan's laws).** The negation of "A and B" is "not A **or** not B". The negation of "A or B" is "not A **and** not B". The connective flips. So the contrapositive of *if (A and B) then C* is *if not C then (not A or not B)*, and the contrapositive of *if A then (B or C)* is *if (not B and not C) then not A*.

The everyday check: "I will go if it is sunny and warm." When will I not go? If it is not sunny **or** not warm: one failure is enough. Students who write "not sunny and not warm" have made the most common error in this topic.

**"All" and "some".** The negation of "all X are Y" is "some X is not Y" (there is at least one exception). The negation of "some X is Y" is "no X is Y", that is, "every X is not Y". These appear when a hypothesis or conclusion itself contains a quantifier, for example "if every term of the sequence is positive, then the sum is positive". Its contrapositive is "if the sum is not positive, then **some** term is not positive".

**"At least" and "at most".** The negation of "at least 5" is "at most 4" for integers, or "fewer than 5" in general. The negation of "exactly 2" is "not exactly 2", that is, "fewer than 2 or more than 2".

**"Is a multiple of", "is rational", "is prime".** These negate to "is not a multiple of", "is irrational" (for real numbers) and "is not prime". Watch the universe: for integers greater than 1, "not prime" means composite, but 1 is neither, so "not prime" is not the same as "composite" for all positive integers.

Here is a full example that uses several rules. Statement: for all integers $a$ and $b$, if $a + b \ge 10$ then $a \ge 5$ or $b \ge 5$.

- Hypothesis H: $a + b \ge 10$. Negation: $a + b < 10$, or for integers $a + b \le 9$.
- Conclusion C: $a \ge 5$ or $b \ge 5$. Negation: $a < 5$ **and** $b < 5$, that is, $a \le 4$ and $b \le 4$.
- Contrapositive: for all integers $a, b$, if $a \le 4$ and $b \le 4$, then $a + b \le 9$.

The contrapositive is obviously true: $a + b \le 4 + 4 = 8 \le 9$. So the original is true. This is a small pigeonhole argument, and the contrapositive is the natural way to see it.

::: viz numberline from=-5 to=5 int=no x=4 | "If $x > 3$ then $x^2 > 9$" has contrapositive "if $x^2 \le 9$ then $x \le 3$". Note the boundaries: the negation of $>$ is $\le$. Drag x: the contrapositive never fails.
A: x^2 <= 9
B: x <= 3
:::

# Proof by contrapositive
To prove *for all $x$, if H($x$) then C($x$)*, you may instead prove *for all $x$, if not C($x$) then not H($x$)*. Because the two statements are equivalent, this proves the original.

The write-up has a standard shape:

1. State that you will prove the contrapositive, and write it down explicitly.
2. Assume not C.
3. Deduce not H by direct algebra or reasoning.
4. Conclude: "so the contrapositive holds, and hence the original statement holds."

Step 1 matters for marks. An examiner needs to see that you know which statement you are proving. A proof that silently starts from "suppose $n$ is odd" when the statement was about $n^2$ being even can look as if it has proved something else.

**When to choose it.** Proof by contrapositive is the right tool when:

- the conclusion is about a simple object but the hypothesis is about a complicated one built from it (a square, a product, a sum): "if $n^2$ is even then $n$ is even", "if $ab$ is odd then $a$ and $b$ are odd";
- the conclusion is a negative or "irrational" statement, which gives you nothing to work with directly, so that its negation (a positive, rational, existing thing) does: "if $x$ is irrational then $\sqrt{x}$ is irrational";
- the hypothesis is a negative statement such as "$n$ is not a multiple of 3", which becomes a concrete statement after negation in the other direction.

Here is the classic example, set out as you would write it.

::: viz steps | Proof by contrapositive of "for every integer n, if $n^2$ is even then n is even". Step through it.
**The statement.** For every integer $n$: if $n^2$ is even, then $n$ is even.

Proving this directly is awkward: from $n^2 = 2k$ we cannot easily get information about $n$ itself.
--- step
**Write the contrapositive.** Swap and negate: for every integer $n$, if $n$ is **not even**, then $n^2$ is **not even**.

For integers, "not even" means odd. So we prove: if $n$ is odd, then $n^2$ is odd.
--- step
**Assume the new hypothesis.** Let $n$ be odd. Then $n = 2k + 1$ for some integer $k$.
--- step
**Deduce the new conclusion.**
$$n^2 = (2k+1)^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1.$$
Since $2k^2 + 2k$ is an integer, $n^2$ is one more than an even number, so $n^2$ is odd.
--- step
**Conclude.** The contrapositive is proved, so the original statement holds: if $n^2$ is even, then $n$ is even. $\blacksquare$

This result is the key step in the proof that $\sqrt{2}$ is irrational.
:::

A second example shows the "irrational" pattern. Claim: for every positive real $x$, if $x$ is irrational then $\sqrt{x}$ is irrational. Contrapositive: if $\sqrt{x}$ is rational, then $x$ is rational. Proof: suppose $\sqrt{x} = p/q$ with integers $p, q$ and $q \ne 0$. Then $x = p^2/q^2$, a ratio of integers with non-zero denominator, so $x$ is rational. $\blacksquare$ The direct approach would have started from "$x$ is not a ratio of integers", which gives nothing to calculate with.

**Contrapositive versus contradiction.** Proof by contradiction assumes H **and** not C together and derives any impossibility. Proof by contrapositive assumes not C and derives not H specifically. Every proof by contrapositive can be dressed as a contradiction ("suppose H and not C; from not C we get not H; this contradicts H"), but the contrapositive version is cleaner and shows exactly which implication was proved. Use contradiction when the impossibility you reach is not simply "not H".

# Compound and quantified statements
Real statements are rarely a single A and a single B. Here is how the contrapositive behaves with the common compound forms. In each case, form it by the three-step method and apply De Morgan's laws.

| Statement | Contrapositive |
|---|---|
| If (A and B) then C | If not C then (not A or not B) |
| If (A or B) then C | If not C then (not A and not B) |
| If A then (B and C) | If (not B or not C) then not A |
| If A then (B or C) | If (not B and not C) then not A |
| If A then (if B then C) | If not C then (not A or not B), equivalently if (A and B) then C |

The last row deserves a comment. "If A, then if B then C" is equivalent to "if A and B, then C" (this is called exportation). So nested "if"s can be flattened into a single "if" with an "and" in the hypothesis before you form the contrapositive.

::: viz truthtable vars=A,B,C | Column 2 is the correct contrapositive of column 1 and agrees with it in every row. Column 3 uses "and" where De Morgan's law needs "or", and disagrees in two rows: find them.
(A and B) -> C
not C -> (not A or not B)
not C -> (not A and not B)
:::

**Quantifiers outside.** For *for all $x$ in S, if A($x$) then B($x$)*, the contrapositive is *for all $x$ in S, if not B($x$) then not A($x$)*. The "for all" is untouched and S is unchanged.

**Quantifiers inside.** When the hypothesis or conclusion is itself a quantified statement, negate it with the "all/some" rule. For example: "if a polynomial has a real root, then some value of it is zero" is trivially true, but consider the more useful statement about a continuous function $f$ on $[a, b]$:

"If $f(a)$ and $f(b)$ have opposite signs, then there is some $c$ in $(a, b)$ with $f(c) = 0$."

Its contrapositive is: "if there is **no** $c$ in $(a, b)$ with $f(c) = 0$ (that is, $f(c) \ne 0$ for **every** $c$ there), then $f(a)$ and $f(b)$ do **not** have opposite signs." The "there is some" in the conclusion became "for every … not" in the hypothesis. This is the form in which the intermediate value theorem is used to show that a function without roots keeps one sign.

**"Exactly", "at least", "unique".** These need care. The negation of "there is exactly one solution" is "there are no solutions or there are at least two". A contrapositive involving uniqueness will therefore have an "or" in it.

# "Only if", "unless" and necessary conditions through the contrapositive
The contrapositive gives a fast, reliable reading of several wordings that people find slippery, because it turns them into statements of the form "without this, no that".

**"A only if B"** means *if A then B*, whose contrapositive is *if not B then not A*: without B, there is no A. "You may enter only if you have a ticket" means without a ticket you may not enter. This is often the quickest way to check the direction of an "only if" sentence: read it as "without B, not A" and see whether that is what is being claimed.

**"B is necessary for A"** means *if A then B*, whose contrapositive is *if not B then not A*. Necessity is naturally a contrapositive idea: a necessary condition is one whose absence rules the thing out. "Oxygen is necessary for combustion" is most naturally understood as "no oxygen, no combustion".

**"A unless B"** means *if not B then A*, with contrapositive *if not A then B*. "The program crashes unless the input is validated" says that if the input is not validated, the program crashes; contrapositive: if the program did not crash, the input was validated. Note that "unless" does not usually promise the reverse: validated input might still crash the program for another reason.

**"No A is B"** means *for all x, if A(x) then not B(x)*. Its contrapositive is *if B(x) then not A(x)*: "no B is A". So "no A is B" and "no B is A" are equivalent, which is not true of "all A are B" and "all B are A". The statement is symmetric because its contrapositive happens to look like its converse.

Pause and predict: "a number is divisible by 9 only if the sum of its digits is divisible by 9" is true. Write its contrapositive in words, and use it to decide quickly whether 7,654,321 is divisible by 9.

# How TMUA tests this, and a method for each type
**Type 1: which statement must be true?** You are told S is true and given several statements. Method: translate S to $H \Rightarrow C$. The contrapositive $\neg C \Rightarrow \neg H$ must be true. Reject the converse and inverse (they need not be true) and reject anything with only one negation. Be alert to the contrapositive written in a different wording, for example "C is necessary for H" or "H only if C", which are the original restated, and therefore also must be true.

**Type 2: which statement is the contrapositive?** Method: write $H \Rightarrow C$ in the margin, then for each option decide whether it has a swap and whether it has two negations. Only the option with both is the contrapositive. Check the negations carefully: inequalities must move the boundary, and "and" must become "or".

**Type 3: is this argument valid?** Method: identify the conditional premise and the extra fact. Valid conclusions come only from modus ponens (fact A, conclude B) and modus tollens (fact not B, conclude not A). Arguments that conclude A from B, or not B from not A, are invalid.

**Type 4: proof by contrapositive.** You may be shown a proof and asked what it proves, or which line is wrong. Method: check that the proof's opening assumption is the negation of the original **conclusion** and that it ends with the negation of the original **hypothesis**. A common flaw is to assume the negation of the hypothesis and derive the negation of the conclusion, which proves the inverse, not the original.

**Type 5: negation inside the contrapositive.** Options differ only in how a compound or quantified part has been negated. Method: apply De Morgan's laws and the "all/some" rule mechanically, then match.

Throughout, the protective habit is to ask of every option: **"swap? negate both? negated correctly?"** Three yeses mean contrapositive.

# Worked examples
::: example d1 | Forming contrapositives correctly
Write the contrapositive of each statement in the form *if … then …*. Here $n$ is a positive integer and $x$ is real.

(a) If $n$ is a multiple of 10, then $n$ is even.
(b) $x^2 > 4$ only if $x > 2$ or $x < -2$.
(c) $n$ is prime if $n = 7$.
(d) The equation $x^2 + bx + 1 = 0$ has real roots unless $-2 < b < 2$.
--- solution
(a) Swap and negate: **if $n$ is odd, then $n$ is not a multiple of 10.** ("Not even" is "odd" for integers.)

(b) Translate first: "$x^2 > 4$ only if ($x > 2$ or $x < -2$)" means *if $x^2 > 4$ then ($x > 2$ or $x < -2$)*. The negation of the conclusion is "$x \le 2$ and $x \ge -2$", that is, $-2 \le x \le 2$. The negation of the hypothesis is $x^2 \le 4$. Contrapositive: **if $-2 \le x \le 2$, then $x^2 \le 4$.**

(c) Translate first: "$n$ is prime if $n = 7$" means *if $n = 7$ then $n$ is prime*. Contrapositive: **if $n$ is not prime, then $n \ne 7$.** (Forming it from the word order would give "if $n \ne 7$ then $n$ is not prime", which is the inverse of the true statement and is false at $n = 3$.)

(d) Translate: "A unless B" means *if not B then A*. Here A is "real roots" and B is "$-2 < b < 2$". So the statement is *if ($b \le -2$ or $b \ge 2$) then the equation has real roots*. Contrapositive: **if the equation has no real roots, then $-2 < b < 2$.** Check with the discriminant: no real roots means $b^2 - 4 < 0$, so $-2 < b < 2$. Both forms are true.
:::

::: example d2 | Which must be true?
It is known that the following statement is true:

"If a student passes the module, then the student attended at least 8 seminars."

Which of the following must also be true?

I. If a student attended at least 8 seminars, then the student passed the module.
II. If a student attended at most 7 seminars, then the student did not pass the module.
III. A student passes the module only if the student attended at least 8 seminars.
IV. If a student did not pass the module, then the student attended at most 7 seminars.
--- solution
Write $P \Rightarrow S$, where P is "passes" and S is "attended at least 8".

- I is $S \Rightarrow P$: the **converse**. Not guaranteed.
- II is "at most 7" $\Rightarrow$ "did not pass". "At most 7" is the negation of "at least 8", so this is $\neg S \Rightarrow \neg P$: the **contrapositive**. Must be true.
- III is "P only if S", which means $P \Rightarrow S$: the **original** restated. Must be true.
- IV is $\neg P \Rightarrow \neg S$: the **inverse**. Not guaranteed.

So **II and III** must be true. The trap is to pick I and IV as well because they "sound like" the original. The quick test: II has a swap and two negations, III is the original in another wording, I has a swap with no negations, and IV has negations with no swap.
:::

::: example d2 | Proof by contrapositive with a product
Prove that for all integers $n$, if $n^2 - 6n + 5$ is even, then $n$ is odd.
--- solution
**Plan.** The hypothesis is about a complicated expression and the conclusion is about $n$, so prove the contrapositive: *for all integers $n$, if $n$ is even, then $n^2 - 6n + 5$ is odd*.

**Proof.** Factorise: $n^2 - 6n + 5 = (n - 1)(n - 5)$. Suppose $n$ is even. Then $n - 1$ and $n - 5$ are both odd (an even number minus an odd number is odd). The product of two odd numbers is odd: if $p = 2r + 1$ and $q = 2s + 1$ then $pq = 2(2rs + r + s) + 1$. So $(n - 1)(n - 5)$ is odd, that is, $n^2 - 6n + 5$ is odd.

So the contrapositive holds, and hence: if $n^2 - 6n + 5$ is even, then $n$ is odd. $\blacksquare$

**Check with numbers.** $n = 4$: $16 - 24 + 5 = -3$, odd, consistent. $n = 3$: $9 - 18 + 5 = -4$, even, and 3 is odd, consistent. (In fact $n^2 - 6n + 5$ is even exactly when $n$ is odd, so the converse is also true here, but that was not asked.)
:::

::: example d3 | A contrapositive with an inequality and a cubic
Prove that for every real $x$, if $x^3 + x > 10$ then $x > 2$.
--- solution
**Plan.** The hypothesis is about a cubic and the conclusion is a simple inequality. Prove the contrapositive: *for every real $x$, if $x \le 2$ then $x^3 + x \le 10$*. Note the boundaries: the negation of $x > 2$ is $x \le 2$, and the negation of $x^3 + x > 10$ is $x^3 + x \le 10$.

**Proof.** Let $g(x) = x^3 + x$. For $u < v$,
$$g(v) - g(u) = (v^3 - u^3) + (v - u) = (v - u)(v^2 + uv + u^2 + 1).$$
The bracket is positive, because $v^2 + uv + u^2 = (v + \tfrac{u}{2})^2 + \tfrac{3u^2}{4} \ge 0$, so adding 1 makes it at least 1. Hence $g(v) > g(u)$: $g$ is strictly increasing. So if $x \le 2$ then $g(x) \le g(2) = 8 + 2 = 10$.

The contrapositive holds, and therefore: if $x^3 + x > 10$, then $x > 2$. $\blacksquare$

**Comment.** A direct proof would start from $x^3 + x > 10$ and try to deduce $x > 2$, which needs the same monotonic argument used backwards; the contrapositive puts the steps in the natural order. Because $g$ is strictly increasing, the converse is true too: $x^3 + x > 10$ if and only if $x > 2$.
:::

::: example d2 | Valid or invalid?
For each argument, say whether it is valid, and name the pattern.

(a) If the code compiles, then there are no syntax errors. There is a syntax error. So the code does not compile.
(b) If a cell is a T cell, then it expresses CD3. This cell expresses CD3. So it is a T cell.
(c) If $n$ is divisible by 4, then $n$ is even. $n$ is not divisible by 4. So $n$ is odd.
--- solution
(a) Premise $A \Rightarrow B$ with A "compiles", B "no syntax errors". The fact is "there is a syntax error", that is, not B. Conclusion not A. **Valid: modus tollens.**

(b) Premise $T \Rightarrow C$. The fact is C. Concluding T is **affirming the consequent: invalid.** Other cells (natural killer T cells, for example) can express CD3; in single-cell annotation this is why one marker is never enough.

(c) Premise $D \Rightarrow E$. The fact is not D. Concluding not E ("odd") is **denying the antecedent: invalid.** The value $n = 6$ is not divisible by 4 and is even.
:::

::: stretch | Primes of the form $2^n + 1$
Prove that for every positive integer $n$, if $2^n + 1$ is prime, then $n$ is a power of 2 (that is, $n = 2^k$ for some integer $k \ge 0$).

You may use the factorisation $y^m + 1 = (y + 1)(y^{m-1} - y^{m-2} + \cdots - y + 1)$, valid for every odd positive integer $m$.
--- solution
**Plan.** "$n$ is a power of 2" is hard to use as a conclusion, but its negation is concrete: $n$ has an odd factor greater than 1. So prove the contrapositive: *if $n$ is not a power of 2, then $2^n + 1$ is not prime.*

**Proof.** Suppose $n$ is not a power of 2. Write $n = 2^k m$ with $m$ odd (divide out all factors of 2). Since $n$ is not a power of 2, $m \ne 1$, so $m \ge 3$. Let $y = 2^{2^k}$, so that $2^n = y^m$. Because $m$ is odd, the given factorisation applies:
$$2^n + 1 = y^m + 1 = (y + 1)(y^{m-1} - y^{m-2} + \cdots - y + 1).$$
Now $y = 2^{2^k} \ge 2$, so $y + 1 \ge 3 > 1$. Also $y + 1 < y^m + 1$ because $m \ge 3$ and $y \ge 2$. So $y + 1$ is a factor of $2^n + 1$ strictly between 1 and $2^n + 1$, and $2^n + 1$ is not prime.

The contrapositive holds, so if $2^n + 1$ is prime, $n$ is a power of 2. $\blacksquare$

**Examples.** $n = 3$: $2^3 + 1 = 9 = 3 \times 3$, and the factor is $2^1 + 1 = 3$. $n = 6 = 2 \times 3$: $2^6 + 1 = 65 = 5 \times 13$, and the factor is $2^2 + 1 = 5$. Numbers $2^{2^k} + 1$ are called **Fermat numbers**. The converse of the result ("if $n$ is a power of 2 then $2^n + 1$ is prime") is false: $2^{32} + 1 = 641 \times 6700417$, as Euler found in 1732. So this is a true statement with a false converse.
:::

# Common mistakes
- Forming the contrapositive from the sentence's word order without translating first, especially for "A if B" and "A unless B".
- Negating without swapping, which gives the inverse, or swapping without negating, which gives the converse.
- Negating inequalities wrongly: the negation of $x > 3$ is $x \le 3$, not $x < 3$.
- Forgetting De Morgan's laws: the negation of "A and B" is "not A or not B", and the negation of "A or B" is "not A and not B".
- Negating the "for all" in front of the statement. The quantifier stays; only the conditions inside are negated.
- Confusing "if H then not C" with the negation of "if H then C". The negation is "H and not C".
- In a proof by contrapositive, assuming the negation of the hypothesis instead of the negation of the conclusion, which proves the inverse.
- Not stating the contrapositive at the start of a proof, so the reader cannot tell which statement has been proved.
- Treating "not prime" as "composite" when 1 is in the set, or "not positive" as "negative" when 0 is in the set.

# Exam technique
- Write $H \Rightarrow C$ in the margin, then the contrapositive $\neg C \Rightarrow \neg H$ underneath. Compare options with these arrows, not with the wording.
- For each option, ask: swap? negate both? negated correctly? Three yeses mean contrapositive.
- In "must be true" questions, look for the original restated in a new wording ("only if", "necessary", "sufficient") as well as the contrapositive. Both must be true.
- When negating, slow down at boundaries ($>$ becomes $\le$), connectives ("and" becomes "or") and quantifiers ("all" becomes "some … not").
- In a written proof by contrapositive, begin with "We prove the contrapositive: …" and write it out in full. End with "Hence the original statement holds."
- If a direct proof stalls because the hypothesis is about a square, product or irrational quantity, switch to the contrapositive.
- Wrong answers lose no marks on TMUA, so if short of time, eliminate the converse and inverse first; that often leaves the answer.

# Board notes
- TMUA: the contrapositive is named in Arg1 of the content specification, with the relationship between the truth of a statement and its contrapositive. The official *Notes on Logic and Proof* present proof by contrapositive among the standard proof methods, and Paper 2 regularly asks which statements must be true given a true statement.
- A-level Mathematics (AQA 7357, Edexcel 9MA0, OCR H240): the proof unit includes proof by deduction, exhaustion, counterexample and contradiction. The contrapositive is not always named, but contrapositive arguments (for example "if $n^2$ is even then $n$ is even") appear inside proofs by contradiction, such as the irrationality of $\sqrt{2}$.
- Further Mathematics: contrapositive arguments appear in proofs about matrices and number theory, for example "if $\det M = 0$ then $M$ is not invertible" proved via "if $M$ is invertible then $\det M \ne 0$".
- STEP and MAT: proof by contrapositive is expected as a standard technique, and STEP questions often hint at it by asking you to "show that if … is not …, then … is not …".
- Cambridge Part IA Discrete Mathematics: the contrapositive is introduced with propositional logic and used throughout the course's proofs.

# Connections
- If A then B: modus tollens is the second valid deduction from an implication.
- Converse of a statement: the converse and inverse are equivalent to each other; the original and contrapositive are equivalent to each other.
- A if B and A only if B: "A only if B" is most easily read through its contrapositive, "without B, no A".
- Necessary and sufficient conditions: necessity is a contrapositive idea ("no B, no A").
- Negation of statements: De Morgan's laws and the negation of quantifiers are needed to form contrapositives correctly.
- Proof by contradiction: every contrapositive proof can be recast as a contradiction; the contrapositive version is cleaner.
- Irrationality of $\sqrt{2}$: uses "if $n^2$ is even then $n$ is even", proved by contrapositive.
- Science and data analysis: falsification is modus tollens; concluding a cell type from one marker is affirming the consequent.

# Summary
- The contrapositive of *if H then C* is *if not C then not H*: translate, swap, negate both.
- A statement and its contrapositive are logically equivalent: both are false in exactly one situation, H true and C false.
- In sets, $S_H \subseteq S_C$ is the same as $\overline{S_C} \subseteq \overline{S_H}$.
- Modus tollens (if A then B; not B; so not A) is valid. Affirming the consequent and denying the antecedent are not.
- Of the converse, inverse and contrapositive, only the contrapositive is equivalent to the original; the converse and inverse are equivalent to each other.
- Negate carefully: $>$ becomes $\le$, "and" becomes "or", "all" becomes "some … not", and the outer quantifier is unchanged.
- Proof by contrapositive: state the contrapositive, assume not C, deduce not H, conclude. Use it when the hypothesis is about a square, product or irrational quantity.

# Sources
- UAT-UK, *TMUA Content Specification*, Section 2, Arg1 (converse and contrapositive, and the relationship between their truth values), via the TMUA preparation page.
- UAT-UK, *Notes on Logic and Proof*, sections on the contrapositive and on proof by contrapositive.
- Richard Hammack, *Book of Proof* (3rd edition), Chapter 2 (logic: conditional statements, logical equivalence, De Morgan's laws, quantifiers and their negations) and Chapter 5 (contrapositive proof).
- Lehman, Leighton and Meyer, *Mathematics for Computer Science* (MIT 6.042J), Chapter 1 (proof by contrapositive) and Chapter 3 (logical formulas and equivalences).
- AQA 7357 A-level Mathematics specification, Section 3.1 Overarching themes (proof) and the notation appendix.
- L. Euler, "Observationes de theoremate quodam Fermatiano" (1732), for $2^{32} + 1 = 641 \times 6700417$.

# Retrieval
Q: What is the contrapositive of "if A then B"?
A: If not B then not A.
Q: Why is a statement equivalent to its contrapositive?
A: Both are false in exactly the same situation: A true and B false.
Q: What is modus tollens?
A: From "if A then B" and "not B", conclude "not A". It is valid.
Q: Which two argument patterns from "if A then B" are invalid?
A: Affirming the consequent (B, so A) and denying the antecedent (not A, so not B).
Q: What is the negation of "x > 3"?
A: x ≤ 3.
Q: What is the contrapositive of "if (A and B) then C"?
A: If not C then (not A or not B).
Q: What is the contrapositive of "A unless B"?
A: "A unless B" means "if not B then A", so the contrapositive is "if not A then B".
Q: In set terms, what does the contrapositive say?
A: Taking complements reverses the subset: S_A ⊆ S_B is the same as (not S_B) ⊆ (not S_A).
Q: How do you start a proof by contrapositive?
A: State that you will prove the contrapositive and write it out explicitly; then assume the negation of the original conclusion.
Q: Which of converse, inverse and contrapositive is equivalent to the original, and which pair are equivalent to each other?
A: The contrapositive is equivalent to the original; the converse and inverse are equivalent to each other.
Q: What does the contrapositive of "if 2^n + 1 is prime then n is a power of 2" say?
A: If n is not a power of 2 (it has an odd factor greater than 1), then 2^n + 1 is not prime.

# Questions
::: q mcq d1 id=cpos-01 sec=2
What is the contrapositive of "if a triangle is equilateral, then it is isosceles"?
- [ ] If a triangle is isosceles, then it is equilateral.
- [ ] If a triangle is not equilateral, then it is not isosceles.
- [x] If a triangle is not isosceles, then it is not equilateral.
- [ ] A triangle is equilateral and not isosceles.
- [ ] If a triangle is equilateral, then it is not isosceles.
--- explanation
Swap the two parts and negate both: if not isosceles, then not equilateral. The first option is the converse, the second the inverse, the fourth the negation, and the fifth is not a standard rearrangement.
:::

::: q mcq d2 id=cpos-02 sec=2
What is the contrapositive of "$n$ is even if $n$ is a multiple of 4", for positive integers $n$?
- [ ] If $n$ is not even, then $n$ is a multiple of 4.
- [ ] If $n$ is odd, then $n$ is a multiple of 4.
- [x] If $n$ is odd, then $n$ is not a multiple of 4.
- [ ] If $n$ is not a multiple of 4, then $n$ is odd.
- [ ] If $n$ is even, then $n$ is a multiple of 4.
--- explanation
Translate first: "$n$ is even if $n$ is a multiple of 4" means *if $n$ is a multiple of 4 then $n$ is even*. The contrapositive is *if $n$ is not even (odd) then $n$ is not a multiple of 4*. The first option negates only one part, the fourth is the inverse (false at $n = 6$), and the fifth is the converse (false at $n = 6$). Forming the "contrapositive" from the word order, "if $n$ is not a multiple of 4 then $n$ is not even", gives the inverse: that is the trap this question tests.
:::

::: q mcq d2 id=cpos-03 sec=3
The statement "if $x > 5$ then $x^2 > 20$" is true for real $x$. Which row of the truth table for A: "$x > 5$", B: "$x^2 > 20$" is impossible?
- [ ] A true, B true
- [x] A true, B false
- [ ] A false, B true
- [ ] A false, B false
- [ ] None: every row occurs
--- explanation
A true implication rules out exactly one row: hypothesis true and conclusion false. That is also the only row in which the contrapositive "if $x^2 \le 20$ then $x \le 5$" would fail. Rows with A false occur (for example $x = 0$ and $x = -10$).
:::

::: q mcq d2 id=cpos-04 sec=4
Which of these arguments is valid?
- [ ] If the battery is flat, the car will not start. The car will not start. So the battery is flat.
- [ ] If the battery is flat, the car will not start. The battery is not flat. So the car will start.
- [x] If the battery is flat, the car will not start. The car started. So the battery is not flat.
- [ ] If the car will not start, the battery is flat. The battery is flat. So the car will not start.
- [ ] If the battery is flat, the car will not start. The car started. So the battery is flat.
--- explanation
The third argument is modus tollens: from "if flat then won't start" and "it started" (the negation of the conclusion), conclude "not flat". The first affirms the consequent, the second denies the antecedent, and the fourth affirms the consequent of a different premise.
:::

::: q mcq d2 id=cpos-05 sec=5
Given the true statement "if a number is a multiple of 9, then it is a multiple of 3", which statement is equivalent to its **converse**?
- [ ] If a number is not a multiple of 3, then it is not a multiple of 9.
- [x] If a number is not a multiple of 9, then it is not a multiple of 3.
- [ ] A number is a multiple of 9 only if it is a multiple of 3.
- [ ] A number is a multiple of 9 and not a multiple of 3.
- [ ] If a number is a multiple of 9, then it is not a multiple of 3.
--- explanation
The converse is "if a multiple of 3 then a multiple of 9". The inverse, "if not a multiple of 9 then not a multiple of 3", is its contrapositive and so is equivalent to it. Both are false (take 6). The first option is the contrapositive of the original, and the third is the original restated.
:::

::: q mcq d2 id=cpos-06 sec=6
What is the negation of "$-1 < x \le 4$"?
- [ ] $x \le -1$ and $x > 4$
- [x] $x \le -1$ or $x > 4$
- [ ] $x < -1$ or $x \ge 4$
- [ ] $x \ge -1$ and $x < 4$
- [ ] $-4 \le x < 1$
--- explanation
The statement is "$x > -1$ and $x \le 4$". By De Morgan, its negation is "$x \le -1$ or $x > 4$". Each boundary moves to the other side of its inequality, and "and" becomes "or". The first option is impossible (no $x$ satisfies both).
:::

::: q mcq d3 id=cpos-07 sec=7
A student attempts to prove "for all integers $n$, if $n^2$ is a multiple of 3 then $n$ is a multiple of 3" as follows: "Suppose $n$ is not a multiple of 3, so $n = 3k + 1$ or $n = 3k + 2$. Then $n^2 = 9k^2 + 6k + 1$ or $n^2 = 9k^2 + 12k + 4$, and neither is a multiple of 3." What has the student proved?
- [ ] Nothing, because a proof must start from the hypothesis.
- [ ] The converse of the statement.
- [x] The contrapositive of the statement, and therefore the statement.
- [ ] The inverse of the statement.
- [ ] The negation of the statement.
--- explanation
The student assumed "not a multiple of 3" (the negation of the conclusion) and deduced "$n^2$ is not a multiple of 3" (the negation of the hypothesis). That is the contrapositive, which is equivalent to the statement. ($9k^2 + 6k + 1$ leaves remainder 1 and $9k^2 + 12k + 4 = 3(3k^2 + 4k + 1) + 1$ also leaves remainder 1.) The write-up would be improved by saying "we prove the contrapositive" at the start.
:::

::: q mcq d2 id=cpos-08 sec=8
What is the contrapositive of "if $x > 0$ and $y > 0$, then $xy > 0$", for real $x$ and $y$?
- [ ] If $xy \le 0$, then $x \le 0$ and $y \le 0$.
- [x] If $xy \le 0$, then $x \le 0$ or $y \le 0$.
- [ ] If $xy < 0$, then $x < 0$ or $y < 0$.
- [ ] If $x \le 0$ or $y \le 0$, then $xy \le 0$.
- [ ] If $xy > 0$, then $x > 0$ and $y > 0$.
--- explanation
Negate the conclusion: $xy \le 0$. Negate the hypothesis "$x > 0$ and $y > 0$" with De Morgan: "$x \le 0$ or $y \le 0$". The first option uses "and", which is false (take $x = 1$, $y = -1$). The fourth is the inverse, which is false ($x = y = -1$), and the fifth is the converse, also false ($x = y = -1$).
:::

::: q mcq d2 id=cpos-09 sec=9
"A candidate is shortlisted only if they have a degree." Which statement means the same?
- [ ] If a candidate has a degree, they are shortlisted.
- [ ] If a candidate is not shortlisted, they do not have a degree.
- [x] If a candidate does not have a degree, they are not shortlisted.
- [ ] Every candidate with a degree is shortlisted.
- [ ] Some candidates without a degree are shortlisted.
--- explanation
"Shortlisted only if degree" means *if shortlisted then degree*, whose contrapositive is *without a degree, not shortlisted*. The first and fourth options are the converse; the second is the inverse; the fifth contradicts the statement.
:::

::: q mcq d3 id=cpos-10 sec=10
It is known that "every function in the family F that is differentiable at 0 is continuous at 0". A function $g$ in F is not continuous at 0. Which of the following can be deduced?

I. $g$ is not differentiable at 0.
II. Every function in F that is continuous at 0 is differentiable at 0.
III. If a function in F is not differentiable at 0, it is not continuous at 0.
- [ ] None of them
- [x] I only
- [ ] II only
- [ ] I and III only
- [ ] I, II and III
--- explanation
I follows by modus tollens. II is the converse and III is the inverse; neither follows. (The function $|x|$ is continuous but not differentiable at 0, showing II and III can fail.)
:::

::: q mcq d2 id=cpos-11 sec=6
What is the negation of "every student in the class passed at least one exam"?
- [ ] Every student in the class failed at least one exam.
- [ ] No student in the class passed any exam.
- [x] Some student in the class passed no exams.
- [ ] Some student in the class failed at least one exam.
- [ ] Every student in the class passed no exams.
--- explanation
The negation of "every X is Y" is "some X is not Y". Here Y is "passed at least one exam", whose negation is "passed no exams". So: some student passed no exams.
:::

::: q mcq d3 id=cpos-12 sec=8
For real $x$, which statement is the contrapositive of "if $x^2 - 5x + 6 \ne 0$, then $x \ne 2$ and $x \ne 3$"?
- [x] If $x = 2$ or $x = 3$, then $x^2 - 5x + 6 = 0$.
- [ ] If $x = 2$ and $x = 3$, then $x^2 - 5x + 6 = 0$.
- [ ] If $x^2 - 5x + 6 = 0$, then $x = 2$ or $x = 3$.
- [ ] If $x \ne 2$ and $x \ne 3$, then $x^2 - 5x + 6 \ne 0$.
- [ ] If $x = 2$ or $x = 3$, then $x^2 - 5x + 6 \ne 0$.
--- explanation
Negate the conclusion "$x \ne 2$ and $x \ne 3$" with De Morgan: "$x = 2$ or $x = 3$". Negate the hypothesis: $x^2 - 5x + 6 = 0$. The third option is the inverse and the fourth is the converse; both happen to be true here, because $x^2 - 5x + 6 = (x - 2)(x - 3)$, but they are not the contrapositive.
:::

::: q numeric d2 id=cpos-13 sec=3 answer=10 tol=0
The statement "if a positive integer is a multiple of 4, then it is even" is true. How many integers from 1 to 20 satisfy the hypothesis of its **contrapositive**?
--- explanation
The contrapositive is "if a positive integer is odd, then it is not a multiple of 4". Its hypothesis is "odd", satisfied by 1, 3, 5, …, 19: **10** integers. Each of them also satisfies the conclusion, as the equivalence guarantees.
:::

::: q numeric d3 id=cpos-14 sec=6 answer=16 tol=0
For integers $a$ and $b$ with $1 \le a \le 9$ and $1 \le b \le 9$, how many ordered pairs $(a, b)$ satisfy the hypothesis of the contrapositive of "if $a + b \ge 10$, then $a \ge 5$ or $b \ge 5$"?
--- explanation
The contrapositive is "if $a \le 4$ and $b \le 4$, then $a + b \le 9$". Its hypothesis needs $a \in \{1, 2, 3, 4\}$ and $b \in \{1, 2, 3, 4\}$: $4 \times 4 =$ **16** pairs. The largest sum among them is 8, so the contrapositive (and the original) holds.
:::

::: q written d2 id=cpos-15 sec=7 marks=4
Prove that for all integers $a$ and $b$, if $ab$ is odd, then $a$ and $b$ are both odd.
--- markscheme
- B1 States that the contrapositive will be proved: if $a$ and $b$ are not both odd, then $ab$ is even.
- M1 Correct negation of "both odd": at least one of $a$, $b$ is even.
- M1 Writes the even one as $2k$ (without loss of generality $a = 2k$) and forms the product.
- A1 Shows $ab = 2(kb)$ is even and concludes that the original statement holds.
--- model
We prove the contrapositive: if $a$ and $b$ are not both odd, then $ab$ is not odd. If $a$ and $b$ are not both odd, then at least one of them is even; without loss of generality $a = 2k$ for some integer $k$. Then $ab = 2kb = 2(kb)$, and $kb$ is an integer, so $ab$ is even, that is, not odd. Hence the contrapositive holds, and so if $ab$ is odd then $a$ and $b$ are both odd. $\blacksquare$
--- explanation
The negation of "$a$ and $b$ are both odd" is "$a$ is even or $b$ is even", by De Morgan's law. A direct proof would start from "$ab$ is odd", which gives no handle on $a$ and $b$ separately.
:::

::: q written d3 id=cpos-16 sec=4 marks=4
A detective reasons: "If the burglar came through the window, there would be mud on the carpet. There is mud on the carpet. Therefore the burglar came through the window." A second detective says: "If the burglar came through the window, there would be mud on the carpet. There is no mud on the carpet. Therefore the burglar did not come through the window."

(a) Name the form of each argument and say whether it is valid.
(b) Explain, using the forbidden row of the conditional premise, why the second argument is valid and the first is not.
--- markscheme
- B1 First argument: affirming the consequent, invalid.
- B1 Second argument: modus tollens (denying the consequent), valid.
- M1 Identifies the forbidden situation: window true and no mud (hypothesis true, conclusion false).
- A1 Explains that "no mud" leaves only rows with window false (the window-true row is forbidden), whereas "mud" leaves both window-true and window-false rows possible.
--- model
(a) The first detective affirms the consequent, which is invalid. The second uses modus tollens, which is valid.
(b) Let W be "came through the window" and M be "mud on the carpet". The premise "if W then M" rules out only the situation W true, M false. Given "no mud" (M false), the possible rows are W true with M false, which is forbidden, and W false with M false. So W must be false. Given "mud" (M true), the rows W true with M true and W false with M true are both allowed by the premise, so W cannot be determined: the mud could have another cause.
--- explanation
Modus tollens is the contrapositive "if not M then not W" applied to the fact "not M".
:::

::: q written d3 id=cpos-17 sec=7 marks=5
Prove that for every positive integer $n$, if $3^n - 1$ is not divisible by 8, then $n$ is odd.
--- markscheme
- B1 States the contrapositive: if $n$ is even, then $3^n - 1$ is divisible by 8.
- M1 Writes $n = 2k$ and $3^n - 1 = 9^k - 1$.
- M1 Uses a factorisation such as $9^k - 1 = (9 - 1)(9^{k-1} + \cdots + 1)$, or works modulo 8 ($9 \equiv 1$), or uses induction.
- A1 Concludes $8 \mid 9^k - 1$.
- A1 Concludes that the original statement holds.
--- model
We prove the contrapositive: if $n$ is even, then $8 \mid 3^n - 1$. Let $n = 2k$ with $k$ a positive integer. Then $3^n - 1 = 9^k - 1 = (9 - 1)(9^{k-1} + 9^{k-2} + \cdots + 9 + 1) = 8(9^{k-1} + \cdots + 1)$, which is a multiple of 8. So the contrapositive holds, and hence if $3^n - 1$ is not divisible by 8, then $n$ is odd. $\blacksquare$
--- explanation
The original hypothesis "not divisible by 8" is a negative statement, which is hard to use. Its contrapositive starts from "$n$ is even", which gives $n = 2k$ to calculate with. (For odd $n$, $3^n - 1$ leaves remainder 2 on division by 8, so the converse is also true.)
:::

::: q mcq d1 id=cpos-18 sec=1 kind=detail
What is the Latin name of the valid deduction "if A then B; not B; therefore not A"?
- [ ] Modus ponens
- [x] Modus tollens
- [ ] Reductio ad absurdum
- [ ] Affirming the consequent
- [ ] Denying the antecedent
--- explanation
Modus tollens, "the way that denies". Modus ponens is "if A then B; A; therefore B".
:::

::: q mcq d2 id=cpos-19 sec=2 kind=detail
"A unless B" means "if not B then A". What is its contrapositive?
- [ ] If B then not A
- [ ] If A then not B
- [x] If not A then B
- [ ] If not A then not B
- [ ] If B then A
--- explanation
Swap and negate "if not B then A": if not A then not (not B), which simplifies to "if not A then B". Double negations should be cleaned up.
:::

::: q mcq d2 id=cpos-20 sec=8 kind=detail
"If A, then if B then C" is equivalent to which single conditional?
- [ ] If (A or B) then C
- [x] If (A and B) then C
- [ ] If A then (B and C)
- [ ] If C then (A and B)
- [ ] If (A and C) then B
--- explanation
This equivalence is called exportation. It lets you flatten nested conditionals before forming a contrapositive.
:::

::: q numeric d2 id=cpos-21 sec=10 kind=detail answer=641 tol=0
The stretch problem shows that if $2^n + 1$ is prime then $n$ is a power of 2. Its converse is false because $2^{32} + 1$ is composite. What is its smallest prime factor, found by Euler?
--- explanation
$2^{32} + 1 = 4294967297 = 641 \times 6700417$. The numbers $2^{2^k} + 1$ are the Fermat numbers.
:::

::: q mcq d2 id=cpos-22 sec=9 kind=detail
Which statement is equivalent to "no A is B" by forming its contrapositive?
- [ ] All A are B.
- [ ] All B are A.
- [x] No B is A.
- [ ] Some A is not B.
- [ ] Some B is A.
--- explanation
"No A is B" means *if A then not B*; its contrapositive is *if B then not A*, which is "no B is A". That is why "no" statements are symmetric while "all" statements are not.
:::

::: q mcq d2 id=cpos-23 sec=5 kind=detail
Which test identifies the contrapositive among the four rearrangements of "if H then C"?
- [ ] It has a swap and no negations.
- [ ] It has two negations and no swap.
- [x] It has a swap and two negations.
- [ ] It has one negation and a swap.
- [ ] It is an "and" statement.
--- explanation
Converse: swap only. Inverse: negations only. Contrapositive: both. The negation "H and not C" is the "and" statement.
:::

::: q mcq d3 id=cpos-24 sec=7 kind=detail
In a proof by contrapositive of "if H then C", what should the proof assume at the start?
- [ ] H
- [ ] not H
- [x] not C
- [ ] H and not C
- [ ] C
--- explanation
The contrapositive is "if not C then not H", so the proof assumes not C and deduces not H. Assuming not H and deducing not C proves the inverse; assuming H and not C is the start of a proof by contradiction.
:::
