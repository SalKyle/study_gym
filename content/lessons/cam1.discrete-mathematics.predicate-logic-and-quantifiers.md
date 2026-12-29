---
id: cam1.discrete-mathematics.predicate-logic-and-quantifiers
title: Predicate logic and quantifiers
version: 1
updated: 2026-12-29
minutes: 120
---
# Objectives
- Explain what a predicate is, what a domain of discourse is, and what $\forall x.\,P(x)$ and $\exists x.\,P(x)$ mean.
- Identify free and bound variables and the scope of a quantifier, and rename bound variables safely.
- Translate English statements into quantified formulas and back, using the correct connective with each quantifier.
- Read nested quantifiers, explain why the order of $\forall$ and $\exists$ matters, and use the game picture to decide the truth of a nested statement.
- Negate any quantified statement mechanically, pushing $\neg$ through quantifiers and connectives.
- Use the Discrete Mathematics proof patterns for proving and using universal, existential and unique existential statements.
- Know which quantifier laws hold and which fail, and refute a false law with a counterexample.
- Check quantified statements over a finite domain in OCaml with `List.for_all` and `List.exists`.

# Prerequisites
- Propositional logic and proof (the previous lesson): connectives, truth tables, equivalences and the proof patterns for $\Rightarrow$, $\Leftrightarrow$, $\wedge$, $\vee$ and $\neg$.
- Divisibility and congruence: $d \mid n$ means $n = kd$ for some integer $k$, and $a \equiv b \pmod m$ means $m \mid a - b$.
- For the OCaml section: higher-order functions such as `List.for_all`.

# Why propositional logic is not enough
Propositional logic treats "7 is prime" as an indivisible atom $p$. That is fine for studying how statements combine, but it cannot see inside them. Consider the argument:

> Every prime greater than 2 is odd. 7 is a prime greater than 2. Therefore 7 is odd.

It is obviously valid, but in propositional logic its three statements are three unrelated atoms $p$, $q$, $r$, and $p, q \models r$ is false. The validity comes from the internal structure: the first premise talks about **every** prime, and the second tells us 7 is one of them. To capture that structure we need **predicates** (statements with variables in them) and **quantifiers** (which say for how many values of the variable the predicate holds).

Almost every interesting statement in computer science is quantified:

- a sorting function is correct if **for every** input list, the output is sorted and a permutation of the input;
- a program terminates if **for every** input **there exists** a number of steps after which it halts;
- an algorithm runs in $O(n^2)$ time if **there exist** constants $c$ and $n_0$ such that **for all** $n \ge n_0$ the running time is at most $c n^2$;
- a problem is undecidable if **there is no** program that, **for every** input, answers correctly.

The last two show why this lesson matters so much: the definitions of big-O notation, of limits in analysis, of decidability in Computation Theory, and of almost every concept in the theory courses are statements with two or three nested quantifiers. A student who can read, negate and prove such statements fluently has an enormous advantage in every later theory course. The Cambridge Discrete Mathematics course introduces quantifiers in its first lectures, alongside the connectives, and gives a proof pattern for each one; this lesson covers those patterns and everything you need to use them confidently.

Pause and predict: "every student has a supervisor" and "there is a supervisor of every student" use the same words. Do they say the same thing? Hold your answer until the section on nested quantifiers.

# Predicates, domains and the two quantifiers
A **predicate** is a statement containing one or more variables, which becomes a proposition when values are supplied for the variables. "$x$ is even" is a predicate $E(x)$; $E(4)$ is a true proposition and $E(7)$ is a false one. "$x < y$" is a predicate with two variables, $L(x, y)$; "$x$ divides $y$" is another. You can think of a predicate as a function from values to truth values: in OCaml, $E$ would have type `int -> bool`.

Every quantified statement is about some **domain of discourse** (or universe): the set of values the variables range over. The domain matters enormously. "There exists $x$ with $x^2 = 2$" is false if $x$ ranges over the integers or the rationals and true if it ranges over the reals. Good mathematical writing always makes the domain clear, usually by writing it next to the quantifier.

## The universal quantifier
$$\forall x.\ P(x)$$
is read "for all $x$, $P(x)$" and is true when $P(a)$ is true for **every** value $a$ in the domain. It is false when there is **at least one** value $a$ for which $P(a)$ is false; such an $a$ is a **counterexample**.

## The existential quantifier
$$\exists x.\ P(x)$$
is read "there exists $x$ such that $P(x)$" (or "for some $x$") and is true when $P(a)$ is true for **at least one** value $a$ in the domain; such an $a$ is a **witness**. It is false when $P(a)$ is false for every $a$.

"There exists" means **at least one**, not exactly one. $\exists x \in \mathbb{Z}.\ x^2 = 4$ is true, with two witnesses, 2 and $-2$. The separate notion "exactly one" has its own quantifier, $\exists!$, covered later.

## Quantifiers as big conjunctions and disjunctions
Over a finite domain $\{a_1, \ldots, a_n\}$ the quantifiers are just long connectives:
$$\forall x.\ P(x) \ \equiv\ P(a_1) \wedge P(a_2) \wedge \cdots \wedge P(a_n), \qquad \exists x.\ P(x) \ \equiv\ P(a_1) \vee P(a_2) \vee \cdots \vee P(a_n).$$
This viewpoint explains nearly every law in this lesson: once you see $\forall$ as "and" and $\exists$ as "or", De Morgan's laws for quantifiers, which quantifiers distribute over which connectives, and why the empty domain behaves strangely all follow. Over an infinite domain like $\mathbb{Z}$ the conjunction would be infinite, which is why we need quantifiers as a genuinely new notion; but the intuition carries over.

**The empty domain.** If the domain has no elements, $\forall x.\ P(x)$ is an empty conjunction, which is **true** (there is no counterexample), and $\exists x.\ P(x)$ is an empty disjunction, which is **false** (there is no witness). This is vacuous truth again, and it is exactly how OCaml behaves: `List.for_all p []` is `true` and `List.exists p []` is `false`.

## Notation
The course writes $\forall x.\ P(x)$ with a dot separating the quantifier from its body. Other books write $\forall x\, P(x)$ or $(\forall x)P(x)$ or $\forall x : P(x)$. The dot is conventionally read as extending **as far to the right as possible**, so $\forall x.\ P(x) \Rightarrow Q(x)$ means $\forall x.\ (P(x) \Rightarrow Q(x))$. Several quantifiers of the same kind are often merged: $\forall x, y.\ P(x, y)$ abbreviates $\forall x.\ \forall y.\ P(x, y)$.

**Restricted quantifiers** state the domain inline: $\forall x \in A.\ P(x)$ and $\exists x \in A.\ P(x)$. Similar shorthands are used for conditions such as $\forall \varepsilon > 0$ or $\exists n \ge 1$. Each restricted quantifier abbreviates an unrestricted one with a connective, and getting that connective right is the most important practical skill of this lesson:
$$\forall x \in A.\ P(x) \ \text{ means } \ \forall x.\ (x \in A \Rightarrow P(x)), \qquad \exists x \in A.\ P(x) \ \text{ means } \ \exists x.\ (x \in A \wedge P(x)).$$

# Free and bound variables
In $\forall x.\ x + y > 0$, the variable $x$ is **bound** by the quantifier, while $y$ is **free**. The truth of the formula depends on the value of $y$ (it is true over the naturals if $y > 0$, false if $y = 0$) but does not depend on any "value of $x$", because $x$ is not an input at all: it is a placeholder that the quantifier runs through the whole domain.

The **scope** of a quantifier is the part of the formula it governs. An occurrence of $x$ is bound if it lies within the scope of a $\forall x$ or $\exists x$, and free otherwise. A formula with no free variables is a **sentence** (or closed formula) and is simply true or false. A formula with free variables is a predicate of those variables.

The same variable can appear both free and bound in one formula, which is legal but confusing:
$$x > 0 \ \wedge\ \exists x.\ x < 0.$$
The first $x$ is free; the second and third are bound by $\exists x$ and have nothing to do with the first. The formula says "$x$ is positive, and something is negative".

**Bound variables can be renamed.** $\forall x.\ P(x)$ and $\forall z.\ P(z)$ say exactly the same thing, just as $\sum_{i=1}^n i^2$ and $\sum_{j=1}^n j^2$ are the same number, and just as the OCaml functions `fun x -> x + 1` and `fun z -> z + 1` are the same function. This is called **alpha-conversion** in Part IB Semantics and in the lambda calculus. The one rule is that the new name must be **fresh**: renaming must not capture a variable that was free. In $\exists x.\ x > y$, renaming $x$ to $y$ gives $\exists y.\ y > y$, which is false, while the original is true over the integers for every $y$. The free $y$ has been captured.

The analogy with programming is exact. A quantifier is a binder, like `fun x ->` or `let x = ... in`, and a bound variable is like a local variable or a function parameter. A free variable is like a global that the expression refers to. Bugs caused by variable capture are real in programming too: they are the reason macro systems and compilers need careful hygiene.

**Freshness in proofs.** The course notes insist that when you introduce an arbitrary $x$ to prove $\forall x.\ P(x)$, the $x$ must be **fresh**: not already in use for something else in the proof. If you have already fixed an integer $n$ with some property and then say "let $n$ be arbitrary", the proof is broken, because the "arbitrary" $n$ is not arbitrary at all. Choose a new letter.

# Translating between English and symbols
English is far less precise than logic, and translation is where most errors start. Use these rules.

**"All A are B" becomes $\forall x.\ (A(x) \Rightarrow B(x))$.** "Every prime greater than 2 is odd" is $\forall n.\ (\text{prime}(n) \wedge n > 2 \Rightarrow \text{odd}(n))$, or with a restricted quantifier $\forall n \in \mathbb{P}.\ n > 2 \Rightarrow \text{odd}(n)$.

**"Some A are B" becomes $\exists x.\ (A(x) \wedge B(x))$.** "Some prime is even" is $\exists n.\ (\text{prime}(n) \wedge \text{even}(n))$.

The two traps are the other combinations:

- $\forall x.\ (A(x) \wedge B(x))$ says **everything** is both A and B. "All primes are odd" translated this way says every integer is a prime and odd, which is far too strong.
- $\exists x.\ (A(x) \Rightarrow B(x))$ is almost always true and almost never what you mean: any $x$ that is not A makes $A(x) \Rightarrow B(x)$ vacuously true, so it is a witness. "Some prime is even" translated this way is made true by $x = 4$ (not prime, so the implication is vacuously true), which tells us nothing.

The rule of thumb: **$\forall$ goes with $\Rightarrow$, $\exists$ goes with $\wedge$.** It follows from the definitions of restricted quantifiers above.

::: viz venn | "All A are B" as a picture: $\forall x.\,(A(x) \Rightarrow B(x))$ says the A circle sits inside the B circle. Shade "A and not B": the region of counterexamples, which is empty here. Then shade "A and B": "some A are B", $\exists x.\,(A(x) \wedge B(x))$, needs this region to be occupied. Finally shade "A -> B" and notice it covers everything outside A, which is why $\exists x.\,(A(x) \Rightarrow B(x))$ is so easy to satisfy.
A: primes greater than 2
B: odd numbers
subset: A in B
preset: A and not B | Counterexamples to "all A are B"
preset: A and B | Witnesses for "some A are B"
preset: A -> B | Where A(x) -> B(x) holds
:::

More translations to know:

| English | Formula |
|---|---|
| No A is B | $\forall x.\ (A(x) \Rightarrow \neg B(x))$, equivalently $\neg \exists x.\ (A(x) \wedge B(x))$ |
| Not all A are B | $\neg \forall x.\ (A(x) \Rightarrow B(x))$, equivalently $\exists x.\ (A(x) \wedge \neg B(x))$ |
| Only A are B | $\forall x.\ (B(x) \Rightarrow A(x))$ (the "only" side is the conclusion) |
| There are at least two A | $\exists x.\ \exists y.\ (x \ne y \wedge A(x) \wedge A(y))$ |
| There is at most one A | $\forall x.\ \forall y.\ (A(x) \wedge A(y) \Rightarrow x = y)$ |
| There is exactly one A | at least one and at most one: $\exists x.\ (A(x) \wedge \forall y.\ (A(y) \Rightarrow y = x))$ |
| $n$ is prime | $n > 1 \wedge \forall d \in \mathbb{N}.\ (d \mid n \Rightarrow d = 1 \vee d = n)$ |
| $m$ is a multiple of $n$ | $\exists k \in \mathbb{Z}.\ m = kn$ |

Notice "at most one" contains no existential at all: it is true when there are no A, which surprises people. And notice how many familiar definitions hide quantifiers: "divides" is an existential, "prime" contains a universal, "even" is an existential ($\exists k.\ n = 2k$). Seeing the hidden quantifier is the first step in every proof, because it tells you which proof pattern to use.

**English quantifiers are often implicit.** "If a number is divisible by 4, it is even" has no "all" in it, but it means $\forall n.\ (4 \mid n \Rightarrow 2 \mid n)$. "A square is never negative" means $\forall x.\ x^2 \ge 0$. The indefinite article "a" can mean "every" or "some" depending on context ("a prime is greater than 1" versus "a prime divides 12"), so think about which is intended before translating.

# Nested quantifiers and why order matters
Statements with two or more variables often need several quantifiers, and then their **order** matters. Take the predicate $x + y = 0$ over the integers:

- $\forall x.\ \exists y.\ x + y = 0$: "every integer has an additive inverse". True: given $x$, take $y = -x$.
- $\exists y.\ \forall x.\ x + y = 0$: "there is a single integer that, added to every integer, gives 0". False: if $y$ worked, then $x = 0$ gives $y = 0$, and then $x = 1$ gives $1 = 0$.

The difference is **dependence**. In $\forall x.\ \exists y$, the witness $y$ is chosen **after** $x$ is known, so it may depend on $x$ (here $y = -x$). In $\exists y.\ \forall x$, the witness $y$ must be chosen **first**, once and for all, and must then work for every $x$.

This answers the opening prediction. "Every student has a supervisor" is $\forall s.\ \exists t.\ \text{supervises}(t, s)$: each student has their own. "There is a supervisor of every student" is $\exists t.\ \forall s.\ \text{supervises}(t, s)$: one person supervises everyone. The second implies the first but not conversely.

## The game picture
The hardest idea in the lesson is reading three or more nested quantifiers, and the best way to make it concrete is a **game** between two players: the Verifier, who wants the statement to be true, and the Falsifier, who wants it false. Read the quantifiers from left to right:

- at each $\forall x$, the **Falsifier** chooses a value for $x$ (trying to find a bad one);
- at each $\exists y$, the **Verifier** chooses a value for $y$ (trying to find a good one), and may look at all the values chosen so far;
- when all variables are chosen, the Verifier wins if the remaining quantifier-free statement is true.

The statement is true exactly when the Verifier has a **winning strategy**. For $\forall x.\ \exists y.\ x + y = 0$, the Falsifier picks $x$, the Verifier answers $y = -x$ and always wins. For $\exists y.\ \forall x.\ x + y = 0$, the Verifier must commit to $y$ first; whatever she picks, the Falsifier answers with $x = 1 - y$, giving $x + y = 1 \neq 0$, and wins. The **strategy** is exactly the proof: a proof of $\forall x.\ \exists y.\ P(x, y)$ is a recipe that turns any $x$ into a suitable $y$, which is a function. That is the deep reason the order matters: $\forall x.\ \exists y$ allows the answer to be a function of $x$, while $\exists y.\ \forall x$ demands a constant.

::: viz steps | The game for "$\forall n \in \mathbb{N}.\ \exists m \in \mathbb{N}.\ m > n \wedge 5 \mid m$". Step through the moves and notice that the Verifier's reply is a function of the Falsifier's move: that function is the proof. Then ask what goes wrong if the quantifiers are swapped.
**Read the quantifiers left to right.** $\forall n$: the Falsifier moves first and picks any natural number $n$. $\exists m$: the Verifier replies with a natural number $m$, knowing $n$. The Verifier wins if $m > n$ and $5 \mid m$.
--- step
**A sample play.** The Falsifier picks $n = 23$. The Verifier replies $m = 25$: indeed $25 > 23$ and $25 = 5 \times 5$. The Verifier wins this round.
--- step
**A winning strategy.** One reply that always works is $m = 5(n + 1)$. Then $m = 5n + 5 > n$, and $5 \mid m$. Whatever $n$ the Falsifier chooses, this reply wins. (For $n = 23$ it gives $m = 120$: different from 25, but also correct. Witnesses need not be unique or smallest.)
--- step
**The strategy is the proof.** Written out: let $n$ be an arbitrary natural number. Let $m = 5(n+1)$. Then $m > n$ because $5n + 5 > n$, and $5 \mid m$ by definition of divides. $\blacksquare$
--- step
**Swap the quantifiers.** $\exists m.\ \forall n.\ m > n \wedge 5 \mid m$ asks the Verifier to name one multiple of 5 larger than every natural number. Whatever $m$ she names, the Falsifier replies $n = m$, and $m > m$ fails. So the swapped statement is false: there is no largest natural number.
:::

## The general rule
Quantifiers of the **same kind** can be swapped freely: $\forall x.\ \forall y.\ P \equiv \forall y.\ \forall x.\ P$ and $\exists x.\ \exists y.\ P \equiv \exists y.\ \exists x.\ P$. Quantifiers of **different kinds** cannot. There is one implication, and only one:
$$\exists y.\ \forall x.\ P(x, y) \ \Rightarrow\ \forall x.\ \exists y.\ P(x, y).$$
If a single $y$ works for every $x$, then certainly every $x$ has some $y$ that works (the same one). The converse fails, as the additive inverse example shows. The stretch problem asks you to prove this implication formally with the proof patterns.

## Reading a three-quantifier definition
The definition of big-O, which you meet in Algorithms, reads: $f \in O(g)$ if
$$\exists c > 0.\ \exists n_0.\ \forall n \ge n_0.\ f(n) \le c \cdot g(n).$$
In game terms: the Verifier picks a constant $c$ and a threshold $n_0$; then the Falsifier picks any $n$ beyond the threshold; the Verifier wins if $f(n) \le c \cdot g(n)$. To prove $3n + 7 \in O(n)$, the Verifier plays $c = 4$, $n_0 = 7$: for every $n \ge 7$, $3n + 7 \le 3n + n = 4n$. The order says the constant may **not** depend on $n$; if it could, every function would be $O(g)$ for any positive $g$, and the definition would be useless.

# Negating quantified statements
The negation rules for quantifiers are De Morgan's laws in quantifier form:
$$\neg \forall x.\ P(x) \ \equiv\ \exists x.\ \neg P(x), \qquad \neg \exists x.\ P(x) \ \equiv\ \forall x.\ \neg P(x).$$
"Not everything is P" means "something is not P"; "nothing is P" means "everything is not P". Over a finite domain these are literally De Morgan's laws: $\neg(P(a_1) \wedge \cdots \wedge P(a_n)) \equiv \neg P(a_1) \vee \cdots \vee \neg P(a_n)$.

To negate a complex statement, **push the negation inwards one symbol at a time**: each quantifier flips ($\forall \leftrightarrow \exists$) as $\neg$ passes through it, and then the propositional rules apply to the body:

- $\neg(A \wedge B) \equiv \neg A \vee \neg B$, $\quad \neg(A \vee B) \equiv \neg A \wedge \neg B$;
- $\neg(A \Rightarrow B) \equiv A \wedge \neg B$;
- comparison negations: $\neg(x < y) \equiv x \ge y$, $\neg(x = y) \equiv x \ne y$.

Restricted quantifiers keep their restriction: $\neg \forall x \in A.\ P(x) \equiv \exists x \in A.\ \neg P(x)$, and $\neg \exists x \in A.\ P(x) \equiv \forall x \in A.\ \neg P(x)$. You can check this from the unrestricted forms: $\neg \forall x.\ (x \in A \Rightarrow P(x)) \equiv \exists x.\ \neg(x \in A \Rightarrow P(x)) \equiv \exists x.\ (x \in A \wedge \neg P(x))$. The restriction does **not** get negated, a mistake that turns $\forall \varepsilon > 0$ into $\exists \varepsilon \le 0$.

A full example. A sequence $(a_n)$ is **bounded** if
$$\exists M.\ \forall n.\ |a_n| \le M.$$
Its negation, "unbounded", is
$$\neg \exists M.\ \forall n.\ |a_n| \le M \ \equiv\ \forall M.\ \neg \forall n.\ |a_n| \le M \ \equiv\ \forall M.\ \exists n.\ |a_n| > M.$$
"Whatever bound you propose, some term exceeds it." This is the statement you must prove to show a sequence is unbounded, and its shape ($\forall$ then $\exists$) tells you how: let $M$ be arbitrary, then find an $n$ (depending on $M$) with $|a_n| > M$.

Negation and the game picture fit together perfectly: negating a statement **swaps the roles** of Verifier and Falsifier, which is exactly why every $\forall$ becomes $\exists$ and vice versa. A winning strategy for the Falsifier in the original game is a winning strategy for the Verifier in the negated game: a disproof of a statement is a proof of its negation.

Pause and predict: what is the negation of "every student who attends every lecture passes"? Write it in symbols with $L(s, \ell)$ for "student $s$ attends lecture $\ell$" and $P(s)$ for "$s$ passes", then push the negation in.

The statement is $\forall s.\ ((\forall \ell.\ L(s, \ell)) \Rightarrow P(s))$. Its negation is $\exists s.\ ((\forall \ell.\ L(s, \ell)) \wedge \neg P(s))$: "some student attends every lecture and does not pass". Notice that the inner $\forall \ell$ did **not** flip: it sits inside the hypothesis of the implication, and $\neg(A \Rightarrow B) \equiv A \wedge \neg B$ leaves $A$ alone.

# Proof patterns for the quantifiers
Each quantifier gets two patterns, one for proving it and one for using it, following the course notes.

## Proving a universal statement
**To prove $\forall x.\ P(x)$: write "Let $x$ be an arbitrary [element of the domain]." Then prove $P(x)$.** The variable $x$ must be fresh, and you may assume nothing about it beyond its membership of the domain. Because the argument works for an $x$ about which nothing special is known, it works for every $x$. This is the step you saw at the start of every proof in the previous lesson ("Let $m$ and $n$ be arbitrary integers").

The commonest error is to choose a particular value: "take $x = 3$; then $P(3)$ holds" proves only $P(3)$, however typical 3 seems. Checking examples is how you form a conjecture, never how you prove a universal statement over an infinite domain. (Over a **finite** domain, checking every element is a valid proof, called proof by exhaustion, and the OCaml checker below does exactly that.)

When the universal statement is restricted, as $\forall x \in A.\ Q(x)$, the pattern combines with the implication pattern: let $x$ be arbitrary, assume $x \in A$, prove $Q(x)$. In practice we write "Let $x \in A$ be arbitrary."

## Using a universal statement
**To use $\forall x.\ P(x)$: instantiate it at any value you like.** This is **universal instantiation**: from $\forall x.\ P(x)$, conclude $P(a)$ for any $a$ in the domain, including values built from other variables in the proof. For instance, from the lemma "for all integers $n$, $n^2 \equiv 0$ or $1 \pmod 4$" we may conclude "$(2k+1)^2 \equiv 0$ or $1 \pmod 4$". The skill is choosing which instance helps.

## Proving an existential statement
**To prove $\exists x.\ P(x)$: decide on a witness $w$, write "Let $w = \ldots$", and prove $P(w)$.** Finding the witness is the creative part, and it is usually done in **scratch work** that does not appear in the final proof: you work backwards from what you need, then present the witness as if it had been plucked from the air, and verify it. For example, to prove $\exists x, y \in \mathbb{Z}.\ 7x + 12y = 1$, scratch work (or Euclid's algorithm, later in the course) finds $x = -5$, $y = 3$, and the proof is a single line: $7 \times (-5) + 12 \times 3 = -35 + 36 = 1$.

When an existential is nested inside a universal, as in $\forall n.\ \exists m.\ P(n, m)$, the witness may depend on $n$, and you should write it as an expression in $n$: "Let $m = 5(n + 1)$." That expression is the Verifier's strategy.

A proof of an existential that produces a witness is called **constructive**. Occasionally one proves $\exists x.\ P(x)$ non-constructively, by showing that $\neg \exists x.\ P(x)$ leads to a contradiction, without ever naming a witness. Such proofs are valid in classical logic, but a constructive proof tells you more and, in computer science, is usually what you want: it is an algorithm.

## Using an existential statement
**To use $\exists x.\ P(x)$: introduce a fresh name, say $x'$, and assume $P(x')$.** You may not choose what $x'$ is; you only know it exists and satisfies $P$. This is how every definition involving "for some" is unpacked: "$n$ is even" gives "$n = 2k$ for some integer $k$", and from then on $k$ is a fresh name about which you know only that $n = 2k$.

The freshness condition really matters here. Suppose you know $m$ is even and $n$ is even. Unpacking both with the same letter, "$m = 2k$ and $n = 2k$", silently assumes $m = n$. The correct unpacking is $m = 2k$ and $n = 2l$, with two fresh names.

## Putting the patterns together
> **Proposition.** For all integers $a, b, c$: if $a \mid b$ and $b \mid c$ then $a \mid c$.
>
> **Proof.** Let $a, b, c$ be arbitrary integers (proving $\forall$). Assume $a \mid b$ and $b \mid c$ (proving $\Rightarrow$; using $\wedge$). RTP: $a \mid c$, that is, $\exists m.\ c = ma$.
> From $a \mid b$, there is an integer $k$ with $b = ka$ (using $\exists$, fresh name $k$). From $b \mid c$, there is an integer $l$ with $c = lb$ (using $\exists$, fresh name $l$).
> Then $c = lb = l(ka) = (lk)a$. Let $m = lk$ (proving $\exists$, witness $lk$). Then $c = ma$, so $a \mid c$. $\blacksquare$

Every line is one proof pattern, and the annotations name them. You will not write the annotations in an exam, but you should be able to.

# Unique existence
$\exists! x.\ P(x)$ means "there is **exactly one** $x$ with $P(x)$". It is an abbreviation for "at least one and at most one":
$$\exists! x.\ P(x) \ \equiv\ \exists x.\ P(x) \ \wedge\ \forall y.\ \forall z.\ (P(y) \wedge P(z) \Rightarrow y = z).$$
**To prove $\exists! x.\ P(x)$, prove two things.**

1. **Existence**: find a witness $w$ and prove $P(w)$.
2. **Uniqueness**: let $y$ and $z$ be arbitrary, assume $P(y)$ and $P(z)$, and prove $y = z$. (Equivalently: assume $P(y)$ and prove $y = w$.)

The two parts are independent; a common error is to prove existence and forget uniqueness, or to "prove uniqueness" by observing that the witness you found is the only one you could think of. The course notes also give the pattern for the very common shape $\forall x.\ \exists! y.\ P(x, y)$: construct a witness $f(x)$ depending on $x$, prove $P(x, f(x))$, and prove $\forall y.\ P(x, y) \Rightarrow y = f(x)$. When such a statement holds, it **defines a function** $f$: this is exactly how functions are defined from relations in the Sets part of the course.

> **Proposition.** For every integer $a$ there is a unique integer $b$ such that $a + b = 0$.
>
> **Proof.** Let $a$ be arbitrary. *Existence:* let $b = -a$; then $a + b = 0$. *Uniqueness:* suppose $a + b = 0$ and $a + b' = 0$. Then $b = b + (a + b') = (b + a) + b' = 0 + b' = b'$. $\blacksquare$

The uniqueness argument used only associativity, commutativity and the properties of 0, so the same proof shows that inverses are unique in any group, a fact you will meet when the course looks at algebraic structures such as monoids, rings and fields.

**Unique existence is not a "count" you can negate naively.** $\neg \exists! x.\ P(x)$ means "there are none, or there are at least two", which is $\neg \exists x.\ P(x) \ \vee\ \exists y.\ \exists z.\ (y \ne z \wedge P(y) \wedge P(z))$.

# Which quantifier laws hold, and which fail
Thinking of $\forall$ as a big "and" and $\exists$ as a big "or" predicts which laws hold.

**Laws that hold.**

- $\forall x.\ (P(x) \wedge Q(x)) \ \equiv\ (\forall x.\ P(x)) \wedge (\forall x.\ Q(x))$: $\forall$ distributes over $\wedge$ (rearranging a big "and").
- $\exists x.\ (P(x) \vee Q(x)) \ \equiv\ (\exists x.\ P(x)) \vee (\exists x.\ Q(x))$: $\exists$ distributes over $\vee$.
- If $x$ does not occur free in $A$: $\forall x.\ (A \wedge P(x)) \equiv A \wedge \forall x.\ P(x)$ (on a non-empty domain), $\ \forall x.\ (A \Rightarrow P(x)) \equiv A \Rightarrow \forall x.\ P(x)$, $\ \exists x.\ (A \wedge P(x)) \equiv A \wedge \exists x.\ P(x)$.
- $\forall x.\ (P(x) \Rightarrow A) \equiv (\exists x.\ P(x)) \Rightarrow A$ when $x$ is not free in $A$. This is the quantifier version of proof by cases, and it is why "using an existential" works: to show that $\exists x.\ P(x)$ implies $A$, show that an arbitrary $x$ with $P(x)$ gives $A$.

**Laws that fail** (only one direction holds).

- $\forall x.\ (P(x) \vee Q(x))$ does **not** imply $(\forall x.\ P(x)) \vee (\forall x.\ Q(x))$. Over the integers, every integer is even or odd, but it is not true that every integer is even, nor that every integer is odd. (The converse direction does hold.)
- $(\exists x.\ P(x)) \wedge (\exists x.\ Q(x))$ does **not** imply $\exists x.\ (P(x) \wedge Q(x))$. There is an even integer and there is an odd integer, but no integer is both. The two witnesses may be different. (The converse direction holds.)
- $\forall x.\ \exists y.\ P(x, y)$ does **not** imply $\exists y.\ \forall x.\ P(x, y)$, as we saw.

To refute a proposed law, **build a counterexample model**: choose a domain and predicates that make the left side true and the right side false. The even and odd integers are the workhorse; the domain $\{0, 1\}$ with $P(x)$ "$x = 0$" and $Q(x)$ "$x = 1$" is the smallest.

::: viz numberline from=-4 to=4 int=no x=3 | The universal statement $\forall x.\ (x > 2 \Rightarrow x^2 > 4)$, checked one value at a time. Drag x across the whole line: the verdict never turns red, because the band where $x > 2$ lies inside the region where $x^2 > 4$. No counterexample exists, but notice that dragging is not a proof: the proof is the one-line argument that $x > 2 > 0$ gives $x^2 > 2x > 4$.
A: x > 2
B: x^2 > 4
:::

::: viz numberline from=-4 to=4 int=no x=-2.5 | The converse, $\forall x.\ (x^2 > 4 \Rightarrow x > 2)$. Drag x into the left-hand region of A until the verdict turns red: that value of x is a counterexample, a witness for the negation $\exists x.\ (x^2 > 4 \wedge x \le 2)$.
A: x^2 > 4
B: x > 2
:::

# Quantifiers as programs over finite domains
Over a finite domain, $\forall$ and $\exists$ are just `List.for_all` and `List.exists`, and checking a quantified statement is running a program. This is a superb way to test your understanding of nesting and of the laws, and to find counterexamples quickly before trying to prove something. Take the integers modulo 6, $\{0, 1, 2, 3, 4, 5\}$:

```ocaml
# let dom = [0; 1; 2; 3; 4; 5];;
val dom : int list = [0; 1; 2; 3; 4; 5]
# let forall p = List.for_all p dom;;
val forall : (int -> bool) -> bool = <fun>
# let exists p = List.exists p dom;;
val exists : (int -> bool) -> bool = <fun>
```

The types say it all: a quantifier takes a predicate, of type `int -> bool`, and returns a truth value. A quantifier is a **higher-order function**. Nesting quantifiers is nesting anonymous functions, and the bound variable of each quantifier is the parameter of its `fun`. Compare the two orders:

```ocaml
# forall (fun x -> exists (fun y -> (x + y) mod 6 = 0));;
- : bool = true
# exists (fun y -> forall (fun x -> (x + y) mod 6 = 0));;
- : bool = false
```

Every residue has an additive inverse modulo 6, but no single residue is an inverse of everything. Notice that in the first line the inner function can refer to `x`, because it lies inside `fun x -> ...`: the scope of the quantifier is the body of the function. That is the dependence of $y$ on $x$, made visible in the code.

Multiplicative inverses are more interesting:

```ocaml
# forall (fun x -> exists (fun y -> (x * y) mod 6 = 1));;
- : bool = false
# List.filter (fun x -> exists (fun y -> (x * y) mod 6 = 1)) dom;;
- : int list = [1; 5]
```

Only 1 and 5 have inverses modulo 6; these are exactly the residues with no common factor with 6, a fact you will prove when the course reaches reciprocals in modular arithmetic. Modulo the prime 7, every non-zero residue has one:

```ocaml
# let seven = [1; 2; 3; 4; 5; 6];;
val seven : int list = [1; 2; 3; 4; 5; 6]
# List.for_all (fun x -> List.exists (fun y -> (x * y) mod 7 = 1) seven) seven;;
- : bool = true
# List.map (fun x -> List.find (fun y -> (x * y) mod 7 = 1) seven) seven;;
- : int list = [1; 4; 5; 2; 3; 6]
```

The last line computes the witness for each $x$: the inverse of 3 is 5, the inverse of 2 is 4, and so on. It is literally the Verifier's strategy, as a function. The failing laws can be checked too:

```ocaml
# let even x = x mod 2 = 0 and odd x = x mod 2 = 1;;
val even : int -> bool = <fun>
val odd : int -> bool = <fun>
# forall (fun x -> even x || odd x);;
- : bool = true
# forall even || forall odd;;
- : bool = false
# exists even && exists odd;;
- : bool = true
# exists (fun x -> even x && odd x);;
- : bool = false
```

And unique existence is "the filtered list has length exactly 1":

```ocaml
# let exists_unique p = List.length (List.filter p dom) = 1;;
val exists_unique : (int -> bool) -> bool = <fun>
# exists_unique (fun x -> (5 * x) mod 6 = 1);;
- : bool = true
# exists_unique (fun x -> (2 * x) mod 6 = 4);;
- : bool = false
# List.filter (fun x -> (2 * x) mod 6 = 4) dom;;
- : int list = [2; 5]
```

The congruence $5x \equiv 1 \pmod 6$ has exactly one solution in the domain ($x = 5$), but $2x \equiv 4 \pmod 6$ has two ($x = 2$ and $x = 5$), so a solution exists but is not unique. Cancelling the 2 to get "$x \equiv 2$" would be an error, because 2 has no inverse modulo 6.

A caution: a program can only check finitely many cases. A statement about all integers can be **refuted** by a program that finds a counterexample, but it can only be **proved** by a proof. The checker is a laboratory for forming conjectures and testing translations, not a substitute for the patterns of the previous sections.

# How the Tripos examines quantifiers
Quantifiers are examined everywhere in Paper 2 Discrete Mathematics, usually implicitly: almost every question asks you to prove a statement with a hidden $\forall$ or $\exists$, and the marks for "method" are largely marks for using the right pattern. The question types, and a method for each:

- **"Prove that for all ..."** Let the variables be arbitrary and fresh; unpack every definition, introducing fresh names for each hidden existential; compute; repack, stating the witness for each existential in the conclusion.
- **"Prove that there exists ..."** Do scratch work to find a witness, then present it ("Let $w = \ldots$") and verify it. If the existential is inside a universal, express the witness in terms of the earlier variables.
- **"Prove or disprove"** a quantified statement. Decide first by trying small cases (or a quick program). To disprove $\forall x.\ P(x)$, exhibit one counterexample and verify it; to disprove $\exists x.\ P(x)$, you must prove $\forall x.\ \neg P(x)$, which needs a general argument.
- **"Write down the negation of ..."** Push $\neg$ inwards step by step, flipping each quantifier, keeping restrictions, and applying $\neg(A \Rightarrow B) \equiv A \wedge \neg B$. Then translate back into English as a check.
- **Statements involving uniqueness.** Two labelled parts: existence and uniqueness.
- **Definitions with three quantifiers** (big-O, limits, injectivity and surjectivity in the Sets part). Read them as games; the order tells you what may depend on what.

# Worked examples
::: example d1 | Deciding nested statements over the integers
Decide whether each statement is true or false over the integers $\mathbb{Z}$, with a brief justification: (a) $\forall x.\ \exists y.\ y > x$; (b) $\exists y.\ \forall x.\ y > x$; (c) $\forall x.\ \exists y.\ x = 2y$; (d) $\exists x.\ \forall y.\ xy = 0$.
--- solution
**(a) True.** Given any $x$, let $y = x + 1$; then $y > x$. The witness depends on $x$.

**(b) False.** Its negation is $\forall y.\ \exists x.\ x \ge y$: given any $y$, take $x = y$. So no integer is larger than every integer.

**(c) False.** It says every integer is twice an integer, that is, every integer is even. Counterexample: $x = 1$, since $1 = 2y$ has no integer solution.

**(d) True.** Witness $x = 0$: for every $y$, $0 \cdot y = 0$. Here the existential comes first, so the witness must work for every $y$, and 0 does.

Notice (a) and (b) differ only in quantifier order, and so do the true $\forall x.\ \exists y.\ x + y = 0$ and the false $\exists y.\ \forall x.\ x + y = 0$. In (c), changing the domain to $\mathbb{Q}$ makes the statement true (take $y = x/2$): always check the domain.
:::

::: example d2 | Negating and proving: an unbounded sequence
A sequence $(a_n)_{n \ge 1}$ of reals is bounded if $\exists M.\ \forall n \ge 1.\ |a_n| \le M$. Write down, in symbols with the negation pushed fully inwards, what it means for $(a_n)$ to be unbounded. Hence prove that $a_n = n^2 - 3n$ is unbounded.
--- solution
**Negation.**
$$\neg \exists M.\ \forall n \ge 1.\ |a_n| \le M \ \equiv\ \forall M.\ \neg \forall n \ge 1.\ |a_n| \le M \ \equiv\ \forall M.\ \exists n \ge 1.\ |a_n| > M.$$
The restriction $n \ge 1$ is kept, not negated.

**Proof.** The shape is $\forall M.\ \exists n$, so: let $M$ be an arbitrary real number; find $n \ge 1$, depending on $M$, with $|n^2 - 3n| > M$.

*Scratch work.* For $n \ge 4$, $n^2 - 3n = n(n - 3) \ge n$, so it suffices to make $n \ge 4$ and $n > M$.

*Proof.* Let $M$ be arbitrary. Let $n$ be any integer with $n \ge 4$ and $n > M$, for instance $n = \max(4, \lceil M \rceil + 1)$. Then $n - 3 \ge 1$, so $n^2 - 3n = n(n-3) \ge n > M$, and since $n^2 - 3n > 0$, $|a_n| = n^2 - 3n > M$. So $(a_n)$ is unbounded. $\blacksquare$

The witness $n$ depends on $M$, as the order $\forall M.\ \exists n$ allows. A proof that picked one fixed $n$, say $n = 100$, would only show that $|a_n|$ exceeds the bounds below 9700, not every bound.
:::

::: example d2 | Chaining universal and existential patterns
Prove that for all integers $a, b, n$ with $n \ge 1$: if $a \equiv b \pmod n$ then $a^2 \equiv b^2 \pmod n$. Annotate each step with the proof pattern used.
--- solution
Let $a, b, n$ be arbitrary integers with $n \ge 1$ (**prove $\forall$**). Assume $a \equiv b \pmod n$ (**prove $\Rightarrow$**). RTP: $a^2 \equiv b^2 \pmod n$, that is, $n \mid a^2 - b^2$, that is, $\exists m.\ a^2 - b^2 = mn$.

By definition, $n \mid a - b$, so there is an integer $k$ with $a - b = kn$ (**use $\exists$**, fresh name $k$).

Then $a^2 - b^2 = (a - b)(a + b) = kn(a + b) = (k(a + b))\,n$.

Let $m = k(a + b)$, an integer (**prove $\exists$**, witness depending on $a, b, k$). Then $a^2 - b^2 = mn$, so $n \mid a^2 - b^2$, and $a^2 \equiv b^2 \pmod n$. $\blacksquare$

The structure is identical to the transitivity-of-divides proof: unpack each hidden existential with a fresh name, compute, and repack with an explicit witness.
:::

::: example d3 | Existence and uniqueness modulo 7
Prove that for every integer $a$ there is a unique $x \in \{0, 1, 2, 3, 4, 5, 6\}$ such that $3x \equiv a \pmod 7$.
--- solution
Let $a$ be an arbitrary integer. The statement is $\exists! x \in \{0, \ldots, 6\}.\ 3x \equiv a \pmod 7$, so we prove existence and uniqueness.

**Key fact.** $3 \times 5 = 15 = 2 \times 7 + 1$, so $15 \equiv 1 \pmod 7$: 5 is an inverse of 3 modulo 7.

**Existence.** Let $x$ be the remainder of $5a$ on division by 7, so $x \in \{0, \ldots, 6\}$ and $5a = 7q + x$ for some integer $q$. Then
$$3x - a = 3(5a - 7q) - a = 15a - 21q - a = 14a - 21q = 7(2a - 3q),$$
so $7 \mid 3x - a$, that is $3x \equiv a \pmod 7$.

**Uniqueness.** Suppose $x, y \in \{0, \ldots, 6\}$ with $3x \equiv a$ and $3y \equiv a \pmod 7$. Then $7 \mid 3x - a$ and $7 \mid 3y - a$, so $7 \mid (3x - a) - (3y - a) = 3(x - y)$; write $3(x - y) = 7k$. Multiply by 5: $15(x - y) = 35k$, and so
$$x - y = 15(x - y) - 14(x - y) = 35k - 14(x - y) = 7(5k - 2(x - y)),$$
so $7 \mid x - y$. But $0 \le x, y \le 6$ gives $-6 \le x - y \le 6$, and the only multiple of 7 in that range is 0. So $x = y$. $\blacksquare$

**Check.** For $a = 4$: $5a = 20 = 2 \times 7 + 6$, so $x = 6$, and indeed $3 \times 6 = 18 = 2 \times 7 + 4 \equiv 4$. The values $3x \bmod 7$ for $x = 0, \ldots, 6$ are $0, 3, 6, 2, 5, 1, 4$: each residue exactly once, which is the theorem seen as a table. The same argument fails modulo 6 with 2 in place of 3, because 2 has no inverse modulo 6: $2x \equiv 4 \pmod 6$ has two solutions, $x = 2$ and $x = 5$.
:::

::: example d3 | There is no least integer, and a false law
(a) Prove $\neg \exists x \in \mathbb{Z}.\ \forall y \in \mathbb{Z}.\ x \le y$. (b) Is $\forall x.\ (P(x) \Rightarrow Q(x))$ equivalent to $(\forall x.\ P(x)) \Rightarrow (\forall x.\ Q(x))$? Prove one direction and refute the other.
--- solution
**(a)** Push the negation in: the statement is equivalent to $\forall x \in \mathbb{Z}.\ \exists y \in \mathbb{Z}.\ y < x$. Let $x$ be an arbitrary integer and let $y = x - 1$. Then $y$ is an integer and $y < x$. $\blacksquare$ (Over $\mathbb{N}$ the statement is false: $x = 0$ is a least element, which is the well-ordering principle behind induction.)

**(b)** *Left implies right.* Assume $\forall x.\ (P(x) \Rightarrow Q(x))$. RTP: $(\forall x.\ P(x)) \Rightarrow (\forall x.\ Q(x))$. Assume $\forall x.\ P(x)$. Let $a$ be arbitrary. Instantiating both assumptions at $a$ gives $P(a) \Rightarrow Q(a)$ and $P(a)$, so by modus ponens $Q(a)$. As $a$ was arbitrary, $\forall x.\ Q(x)$. $\blacksquare$

*Right does not imply left.* Take the domain $\mathbb{Z}$, $P(x)$: "$x$ is even", $Q(x)$: "$x$ is odd". Then $\forall x.\ P(x)$ is false, so the right side $(\forall x.\ P(x)) \Rightarrow (\forall x.\ Q(x))$ is vacuously true. But the left side $\forall x.\ (P(x) \Rightarrow Q(x))$ is false: $x = 2$ is even and not odd. So they are not equivalent.

The lesson: a $\forall$ outside an implication is much weaker than one that governs both sides, because the outer implication can be vacuously true.
:::

::: stretch | The quantifier swap, and the drinker
(a) Using only the proof patterns, prove that $\exists y.\ \forall x.\ P(x, y) \Rightarrow \forall x.\ \exists y.\ P(x, y)$.

(b) In any **non-empty** domain, prove $\exists x.\ (D(x) \Rightarrow \forall y.\ D(y))$. (Read $D(x)$ as "$x$ is drinking", in a non-empty pub: there is someone such that, if they are drinking, everyone is.) Explain why the statement fails in the empty domain, and why it is not as paradoxical as it sounds.
--- solution
**(a)** Assume $\exists y.\ \forall x.\ P(x, y)$. Using the existential, introduce a fresh $b$ with $\forall x.\ P(x, b)$. RTP: $\forall x.\ \exists y.\ P(x, y)$. Let $a$ be arbitrary. RTP: $\exists y.\ P(a, y)$. Let the witness be $y = b$: instantiating $\forall x.\ P(x, b)$ at $a$ gives $P(a, b)$. So $\exists y.\ P(a, y)$; as $a$ was arbitrary, $\forall x.\ \exists y.\ P(x, y)$. $\blacksquare$

Notice where the argument would break for the converse: from $\forall x.\ \exists y.\ P(x, y)$, using the existential inside the universal gives a $y$ that depends on the arbitrary $x$, so it cannot be used as a single witness for all $x$.

**(b)** The domain is non-empty; use excluded middle on $\forall y.\ D(y)$ and take cases.

*Case 1: $\forall y.\ D(y)$ is true.* Pick any element $c$ of the domain (one exists because the domain is non-empty). Then $D(c) \Rightarrow \forall y.\ D(y)$ is true because its conclusion is true. So $c$ is a witness.

*Case 2: $\forall y.\ D(y)$ is false.* Then $\exists y.\ \neg D(y)$: let $c$ be someone not drinking. Then $D(c)$ is false, so $D(c) \Rightarrow \forall y.\ D(y)$ is vacuously true, and $c$ is a witness.

In both cases a witness exists. $\blacksquare$

*The empty domain.* There, every existential statement is false (an empty disjunction), so the drinker statement fails: Case 1 needed an element to pick.

*Why it is not paradoxical.* The implication is material, not causal. The witness is either anyone at all (when everyone is drinking) or someone who is not drinking (who makes the implication vacuously true). The proof is also **non-constructive**: it does not tell you which person is the witness without first knowing whether everyone is drinking. An OCaml check over our six-element domain, `List.exists (fun x -> not (d x) || List.for_all d dom) dom` with `d = even`, returns `true`, as it must for any predicate on a non-empty list.
:::

# Common mistakes
- **Wrong connective with a quantifier.** "All A are B" is $\forall x.\ (A \Rightarrow B)$, not $\forall x.\ (A \wedge B)$; "some A are B" is $\exists x.\ (A \wedge B)$, not $\exists x.\ (A \Rightarrow B)$.
- **Swapping $\forall$ and $\exists$.** $\forall x.\ \exists y$ and $\exists y.\ \forall x$ are different; only the second implies the first.
- **Negating the restriction.** $\neg \forall \varepsilon > 0.\ P(\varepsilon)$ is $\exists \varepsilon > 0.\ \neg P(\varepsilon)$, not $\exists \varepsilon \le 0$.
- **Flipping quantifiers inside a hypothesis.** When negating $\forall s.\ (A(s) \Rightarrow B(s))$, the result is $\exists s.\ (A(s) \wedge \neg B(s))$: $A(s)$ is unchanged, including any quantifiers inside it.
- **Proving a universal by example.** Checking $P(1), P(2), P(3)$ proves nothing about all integers. One counterexample disproves a universal; examples never prove one (except over a finite domain, by exhaustion).
- **Disproving an existential by example.** Showing $P(5)$ is false does not refute $\exists x.\ P(x)$; you must show $P(x)$ fails for every $x$.
- **Reusing a name when unpacking existentials.** "$m$ even and $n$ even, so $m = 2k$ and $n = 2k$" silently assumes $m = n$. Use fresh names.
- **A witness that depends on something it may not.** In $\exists M.\ \forall n$, the $M$ cannot depend on $n$. In $\forall n.\ \exists m$, the $m$ may depend on $n$, and should be written as an expression in $n$.
- **Forgetting uniqueness**, or forgetting existence, in an $\exists!$ proof.
- **Capturing a free variable when renaming.** Renaming a bound variable to a name that is already free changes the meaning.

# Exam technique
- Before proving anything, write the statement with its quantifiers explicit, including the hidden ones inside definitions such as "divides", "even" and "prime".
- Read the quantifiers left to right to get the skeleton: each $\forall$ is "let ... be arbitrary", each $\exists$ is "let ... = (witness)", and each hypothesis is "assume".
- Find witnesses by scratch work backwards from the goal, then present the proof forwards with the witness stated and verified.
- For a negation, flip one quantifier or connective per line, then translate back into English to check it says what you expect.
- For "prove or disprove", test small cases first; a clean, verified counterexample is a complete answer to a false universal.
- In uniqueness proofs, label "Existence" and "Uniqueness" and do both.

# Board notes
- **Course:** Cambridge Computer Science Tripos Part IA, Discrete Mathematics, the Proof lectures (universal and existential quantification, unique existence and negation sit in the first four lectures alongside the connectives). Examined in Paper 2.
- **Notation:** the Cambridge notes write $\forall x.\ P(x)$ with a dot and use restricted quantifiers freely. Some books use $(\forall x)P(x)$ or $\forall x : P(x)$; the meaning is the same.
- **Compared with A level:** A level proof rarely writes quantifiers symbolically. TMUA Paper 2 tests their order and negation in multiple-choice form ("for every ... there exists ..."). The Tripos expects you to write and manipulate them yourself and to prove nested statements.
- **Later courses:** Part IB Logic and Proof treats first-order logic formally (models, natural deduction, unification, resolution); Part IB Semantics and Part II Types use binders, scope and alpha-conversion heavily; Computation Theory and Complexity Theory define their central notions with nested quantifiers.

# Connections
- **Propositional logic and proof** (previous lesson): quantifier laws are De Morgan and distributivity in disguise, and the patterns here combine with the ones there.
- **Proof techniques: induction and strong induction**: an induction proof establishes $\forall n.\ P(n)$ from $P(0)$ and $\forall k.\ (P(k) \Rightarrow P(k+1))$.
- **Modular arithmetic and Fermat's little theorem**: inverses modulo $n$ are an $\forall\exists$ statement, and the unique-solution result above is the start of that theory.
- **Sets, relations and functions**: a relation defines a function exactly when $\forall x.\ \exists! y.\ R(x, y)$; injectivity and surjectivity are quantified statements.
- **Foundations of Computer Science, higher-order functions**: `List.for_all` and `List.exists` are quantifiers over lists; bound variables behave like function parameters.
- **Complexity and big-O** (Foundations and Algorithms): $f \in O(g)$ is an $\exists\exists\forall$ statement.

# Summary
- A predicate becomes a proposition when its variables get values; quantifiers say for how many values it holds, relative to a domain.
- $\forall x.\ P(x)$: true if $P$ holds for every element (refuted by one counterexample). $\exists x.\ P(x)$: true if $P$ holds for at least one (proved by one witness). Over an empty domain, $\forall$ is true and $\exists$ is false.
- $\forall$ goes with $\Rightarrow$; $\exists$ goes with $\wedge$.
- Bound variables can be renamed to fresh names; free variables cannot be captured.
- Order matters: $\exists y.\ \forall x.\ P \Rightarrow \forall x.\ \exists y.\ P$, never the reverse in general. In $\forall x.\ \exists y$ the witness may depend on $x$.
- Negation flips each quantifier: $\neg \forall \equiv \exists \neg$ and $\neg \exists \equiv \forall \neg$; restrictions stay.
- Patterns: prove $\forall$ with an arbitrary fresh variable; use $\forall$ by instantiation; prove $\exists$ with a witness; use $\exists$ with a fresh name; prove $\exists!$ by existence and uniqueness.
- $\forall$ distributes over $\wedge$ and $\exists$ over $\vee$, but not $\forall$ over $\vee$ or $\exists$ over $\wedge$.

# Sources
- University of Cambridge, Department of Computer Science and Technology, Part IA Discrete Mathematics course page and syllabus (2023 to 24), and M. Fiore, *Discrete Mathematics: Proofs, Numbers and Sets* lecture notes, Lectures 2 to 4: universal quantification, existential quantification, unique existence, and negation (the proof patterns here follow these notes).
- R. Hammack, *Book of Proof*, Chapter 2, sections on quantifiers, translating English sentences, and negating statements, and Chapter 7 (proving non-conditional statements, including existence and uniqueness).
- E. Lehman, F. T. Leighton and A. R. Meyer, *Mathematics for Computer Science* (MIT 6.042J), Chapter 3, section on predicate formulas and the order of quantifiers.
- All OCaml in this lesson was run in the OCaml 4.14.1 toplevel; every number, witness and table was checked by computation.

# Retrieval
Q: What is a predicate, and how does it become a proposition?
A: A statement with variables; it becomes a proposition when values from the domain are supplied (or the variables are bound by quantifiers).

Q: Which connective goes with $\forall$ and which with $\exists$ when translating "all A are B" and "some A are B"?
A: $\forall x.\ (A(x) \Rightarrow B(x))$ and $\exists x.\ (A(x) \wedge B(x))$.

Q: What are $\forall x.\ P(x)$ and $\exists x.\ P(x)$ over the empty domain?
A: True and false respectively (empty conjunction and empty disjunction).

Q: Which implication holds between $\exists y.\ \forall x.\ P$ and $\forall x.\ \exists y.\ P$?
A: $\exists y.\ \forall x.\ P \Rightarrow \forall x.\ \exists y.\ P$ only.

Q: Negate $\forall \varepsilon > 0.\ \exists N.\ \forall n \ge N.\ |a_n| < \varepsilon$.
A: $\exists \varepsilon > 0.\ \forall N.\ \exists n \ge N.\ |a_n| \ge \varepsilon$.

Q: State the proof patterns for proving and using an existential.
A: Prove: choose a witness $w$ and prove $P(w)$. Use: introduce a fresh name $x'$ and assume $P(x')$.

Q: What two things must a proof of $\exists! x.\ P(x)$ establish?
A: Existence (some $x$ satisfies $P$) and uniqueness (any two that satisfy $P$ are equal).

Q: Over which connective does $\forall$ distribute, and over which does it fail to?
A: It distributes over $\wedge$; it does not distribute over $\vee$ (every integer is even or odd, but not all are even and not all are odd).

Q: What does it mean for a variable to be bound, and what is the rule when renaming it?
A: It lies in the scope of a quantifier on that variable; it may be renamed only to a fresh name that does not capture a free variable.

Q: In the game picture, who chooses at $\forall$ and who at $\exists$?
A: The Falsifier chooses at $\forall$; the Verifier chooses at $\exists$, knowing all earlier choices.

# Questions
::: q mcq d1 id=qlog-01 sec=1
Why can the argument "every prime greater than 2 is odd; 7 is a prime greater than 2; so 7 is odd" not be shown valid in propositional logic?
- [ ] Because it is not actually valid.
- [x] Because propositional logic treats each statement as an unanalysed atom, so it cannot see that the first premise is about every prime, including 7.
- [ ] Because propositional logic cannot express "and".
- [ ] Because the conclusion is false.
--- explanation
The validity comes from the internal structure: a universal statement instantiated at 7. As three unrelated atoms $p, q, r$, the entailment $p, q \models r$ fails. Propositional logic has "and", and the conclusion is true; neither is the issue.
:::

::: q mcq d1 id=qlog-02 sec=2 kind=detail
Which statement is true over the empty domain?
- [x] $\forall x.\ x \ne x$
- [ ] $\exists x.\ x = x$
- [ ] $\exists x.\ (x = x \vee x \ne x)$
- [ ] None of them
--- explanation
A universal over the empty domain is vacuously true: there is no counterexample, even for an absurd predicate. Every existential over the empty domain is false, however trivial its body, because there is no witness.
:::

::: q mcq d2 id=qlog-03 sec=2
Over which domain is $\exists x.\ x^2 = 2$ true?
- [ ] $\mathbb{N}$
- [ ] $\mathbb{Z}$
- [ ] $\mathbb{Q}$
- [x] $\mathbb{R}$
--- explanation
The witness $\sqrt 2$ is real but not rational (proved in the previous lesson), so the statement is false over $\mathbb{N}$, $\mathbb{Z}$ and $\mathbb{Q}$ and true over $\mathbb{R}$. The truth of a quantified statement depends on its domain.
:::

::: q mcq d2 id=qlog-04 sec=3 kind=detail
In $y > 0 \wedge \forall x.\ (x + y > x)$, which occurrences are free?
- [ ] All occurrences of $x$ and $y$
- [x] All occurrences of $y$; no occurrence of $x$
- [ ] Only the first $y$
- [ ] No occurrences; the formula is a sentence
--- explanation
Both occurrences of $x$ are inside the scope of $\forall x$, so they are bound. There is no quantifier on $y$ anywhere, so every occurrence of $y$ is free, including the one inside the scope of $\forall x$. The formula is a predicate of $y$, not a sentence.
:::

::: q mcq d2 id=qlog-05 sec=3
Over the integers, $\exists x.\ x > y$ is true for every value of $y$. Which renaming of the bound variable changes its meaning?
- [ ] $\exists z.\ z > y$
- [ ] $\exists w.\ w > y$
- [x] $\exists y.\ y > y$
- [ ] None: bound variables can always be renamed.
--- explanation
Renaming $x$ to $y$ captures the free $y$, giving $\exists y.\ y > y$, which is false. Renaming to any fresh name such as $z$ or $w$ is safe. Bound variables can be renamed only to fresh names.
:::

::: q mcq d1 id=qlog-06 sec=4 kind=detail
Which formula correctly translates "some prime is even"?
- [ ] $\exists n.\ (\text{prime}(n) \Rightarrow \text{even}(n))$
- [x] $\exists n.\ (\text{prime}(n) \wedge \text{even}(n))$
- [ ] $\forall n.\ (\text{prime}(n) \wedge \text{even}(n))$
- [ ] $\forall n.\ (\text{prime}(n) \Rightarrow \text{even}(n))$
--- explanation
$\exists$ goes with $\wedge$. The first option is made true by any non-prime (for example 4, vacuously), so it says almost nothing. The third says every integer is an even prime. The fourth says every prime is even, which is false.
:::

::: q mcq d2 id=qlog-07 sec=4
Which formula says "there is at most one $x$ with $A(x)$"?
- [ ] $\exists x.\ A(x) \wedge \forall y.\ (A(y) \Rightarrow y = x)$
- [x] $\forall x.\ \forall y.\ (A(x) \wedge A(y) \Rightarrow x = y)$
- [ ] $\exists x.\ \exists y.\ (x \ne y \wedge A(x) \wedge A(y))$
- [ ] $\neg \exists x.\ A(x)$
--- explanation
"At most one" says any two elements satisfying $A$ are equal; it is true when there are none. The first option is "exactly one" (it asserts existence). The third is "at least two", the negation of "at most one". The last is "none", which is one special case of "at most one".
:::

::: q mcq d2 id=qlog-08 sec=4 kind=detail
"Only multiples of 4 are multiples of 8." Written with $F(n)$ for "$4 \mid n$" and $E(n)$ for "$8 \mid n$", this is:
- [x] $\forall n.\ (E(n) \Rightarrow F(n))$
- [ ] $\forall n.\ (F(n) \Rightarrow E(n))$
- [ ] $\exists n.\ (E(n) \wedge F(n))$
- [ ] $\forall n.\ (F(n) \Leftrightarrow E(n))$
--- explanation
"Only A are B" means anything that is B is A: being a multiple of 8 requires being a multiple of 4. The second option reverses it (and is false: 4 is a multiple of 4 but not of 8). The third only asserts one example; the fourth claims the converse too.
:::

::: q mcq d2 id=qlog-09 sec=5
Over the integers, which statement is false?
- [ ] $\forall x.\ \exists y.\ x + y = 0$
- [x] $\exists y.\ \forall x.\ x + y = x \cdot y$
- [ ] $\exists y.\ \forall x.\ x \cdot y = 0$
- [ ] $\forall x.\ \exists y.\ y < x$
--- explanation
For the second, $x = 0$ forces $y = 0$, and then $x = 1$ gives $1 + 0 = 0$, false; so no single $y$ works. The first is true ($y = -x$), the third is true ($y = 0$), and the fourth is true ($y = x - 1$).
:::

::: q mcq d2 id=qlog-10 sec=5 kind=detail
In the definition $f \in O(g)$ if $\exists c > 0.\ \exists n_0.\ \forall n \ge n_0.\ f(n) \le c\, g(n)$, which is true?
- [ ] $c$ may depend on $n$.
- [x] $c$ and $n_0$ must be chosen before $n$ and cannot depend on it.
- [ ] $n_0$ may depend on $n$ but $c$ may not.
- [ ] The order of the quantifiers does not matter because two of them are existential.
--- explanation
The existentials come first, so their witnesses are fixed before the Falsifier chooses $n$. If $c$ could depend on $n$, any positive $g$ would bound any $f$ (take $c = f(n)/g(n)$), and the definition would be empty. Swapping an $\exists$ with a $\forall$ changes the meaning.
:::

::: q numeric d1 id=qlog-11 sec=5 kind=detail answer=120 tol=0
In the game for $\forall n.\ \exists m.\ (m > n \wedge 5 \mid m)$, the lesson's winning strategy for the Verifier is $m = 5(n + 1)$. What does this strategy reply to the Falsifier's move $n = 23$?
--- explanation
$5 \times (23 + 1) = 120$. The reply 25 also wins; witnesses need not be unique or smallest, but a strategy must give a reply for every $n$.
:::

::: q mcq d2 id=qlog-12 sec=6
What is the negation of $\forall x \in \mathbb{R}.\ \exists y \in \mathbb{R}.\ (y > 0 \wedge xy = 1)$?
- [ ] $\exists x \in \mathbb{R}.\ \forall y \in \mathbb{R}.\ (y \le 0 \wedge xy \ne 1)$
- [x] $\exists x \in \mathbb{R}.\ \forall y \in \mathbb{R}.\ (y > 0 \Rightarrow xy \ne 1)$
- [ ] $\forall x \in \mathbb{R}.\ \exists y \in \mathbb{R}.\ (y \le 0 \vee xy \ne 1)$
- [ ] $\exists x \notin \mathbb{R}.\ \forall y \notin \mathbb{R}.\ (y > 0 \wedge xy = 1)$
--- explanation
Flip both quantifiers and negate the body: $\neg(y > 0 \wedge xy = 1) \equiv y \le 0 \vee xy \ne 1 \equiv (y > 0 \Rightarrow xy \ne 1)$. The first option uses $\wedge$ instead of $\vee$ (De Morgan error). The third forgets to flip the quantifiers. The fourth negates the restrictions, which stay unchanged.
:::

::: q mcq d3 id=qlog-13 sec=6 kind=detail
What is the negation of "every student who attends every lecture passes", $\forall s.\ ((\forall \ell.\ L(s, \ell)) \Rightarrow P(s))$?
- [ ] $\exists s.\ ((\exists \ell.\ \neg L(s, \ell)) \wedge \neg P(s))$
- [x] $\exists s.\ ((\forall \ell.\ L(s, \ell)) \wedge \neg P(s))$
- [ ] $\exists s.\ ((\forall \ell.\ L(s, \ell)) \Rightarrow \neg P(s))$
- [ ] $\forall s.\ ((\exists \ell.\ \neg L(s, \ell)) \Rightarrow P(s))$
--- explanation
$\neg \forall s.\ (A \Rightarrow B) \equiv \exists s.\ (A \wedge \neg B)$, and the hypothesis $A$, with its inner $\forall \ell$, is unchanged. The first option wrongly negates the hypothesis too. The third negates the implication as an implication. The last is not a negation at all.
:::

::: q written d2 id=qlog-14 sec=6 marks=5
A function $f : \mathbb{R} \to \mathbb{R}$ is called *eventually positive* if $\exists N.\ \forall x > N.\ f(x) > 0$. (a) Write down, with negations pushed fully inwards, what it means for $f$ **not** to be eventually positive. (b) Hence prove that $f(x) = \sin x$ is not eventually positive.
--- markscheme
- M1 Flips both quantifiers: $\forall N.\ \exists x > N.\ \ldots$
- A1 Correct body $f(x) \le 0$ with the restriction $x > N$ kept: $\forall N.\ \exists x > N.\ f(x) \le 0$.
- M1 Proof begins "Let $N$ be arbitrary" and seeks $x > N$ depending on $N$.
- A1 A valid witness, for example $x = 2\pi k$ for an integer $k > N/(2\pi)$ (or $x = \pi(\lceil N/\pi \rceil + 1)$), with $\sin x = 0 \le 0$.
- A1 Verifies $x > N$ and $\sin x \le 0$, and concludes.
--- model
(a) $\neg \exists N.\ \forall x > N.\ f(x) > 0 \equiv \forall N.\ \exists x > N.\ f(x) \le 0$.

(b) Let $N$ be an arbitrary real. Let $k$ be an integer with $k > N/\pi$ (one exists because the integers are unbounded), and let $x = k\pi$. Then $x > N$ and $\sin x = \sin k\pi = 0 \le 0$. So for every $N$ there is $x > N$ with $\sin x \le 0$, and $\sin$ is not eventually positive. $\blacksquare$
--- explanation
The witness depends on $N$, as the order $\forall N.\ \exists x$ allows. Keeping the restriction $x > N$ unnegated is the key detail.
:::

::: q mcq d2 id=qlog-15 sec=7 kind=detail
A student writes: "To prove $\forall n \in \mathbb{N}.\ n^2 + n$ is even, take $n = 4$: $16 + 4 = 20$, which is even." What is wrong?
- [ ] Nothing; 4 is a typical natural number.
- [x] It proves only the instance $n = 4$; a universal statement needs an arbitrary $n$ about which nothing special is assumed.
- [ ] It should have used $n = 0$, the least natural number.
- [ ] It is a valid proof by exhaustion.
--- explanation
Checking one value proves only that instance. Exhaustion is valid only when every element of a finite domain is checked. A correct proof lets $n$ be arbitrary and argues, for example, that $n^2 + n = n(n + 1)$ is a product of consecutive integers.
:::

::: q mcq d2 id=qlog-16 sec=7 kind=detail
Given that $m$ and $n$ are both odd, which is the correct way to unpack the hypotheses?
- [ ] $m = 2k + 1$ and $n = 2k + 1$ for some integer $k$
- [x] $m = 2k + 1$ and $n = 2l + 1$ for some integers $k$ and $l$
- [ ] $m = 2k + 1$ for all integers $k$
- [ ] $m = 3$ and $n = 5$, as typical odd numbers
--- explanation
Each existential is used by introducing a fresh name; reusing $k$ assumes $m = n$. "For all $k$" turns an existential into a universal (and is false). Choosing particular values replaces the arbitrary $m$, $n$ with examples.
:::

::: q written d2 id=qlog-17 sec=7 marks=4
Prove that for every integer $n$ there exist integers $a$ and $b$ such that $n = 7a + 12b$. (Hint: first find a witness pair for $n = 1$.)
--- markscheme
- B1 Finds a pair for $n = 1$, for example $7 \times (-5) + 12 \times 3 = 1$, and verifies it.
- M1 Lets $n$ be arbitrary and gives witnesses depending on $n$.
- A1 $a = -5n$, $b = 3n$.
- A1 Verifies $7(-5n) + 12(3n) = -35n + 36n = n$, and concludes.
--- model
*Scratch work:* $12 - 7 = 5$, $7 - 5 = 2$, $5 - 2 \times 2 = 1$, which unwinds to $3 \times 12 - 5 \times 7 = 1$.

*Proof.* Let $n$ be an arbitrary integer. Let $a = -5n$ and $b = 3n$, which are integers. Then $7a + 12b = -35n + 36n = n$. $\blacksquare$
--- explanation
The statement is $\forall n.\ \exists a, b$, so the witnesses may and do depend on $n$. Other pairs work too (for example $a = 7n$, $b = -4n$, since $49 - 48 = 1$); a proof needs just one.
:::

::: q mcq d2 id=qlog-18 sec=8
To prove $\exists! x \in \mathbb{R}.\ 3x - 7 = 2$, which is a complete plan?
- [ ] Show $x = 3$ satisfies the equation.
- [ ] Show that if $3x - 7 = 2$ then $x = 3$.
- [x] Show $x = 3$ satisfies the equation, and show that any $x$ satisfying it equals 3.
- [ ] Show that no $x \ne 3$ is a natural number solution.
--- explanation
Unique existence needs existence and uniqueness. The first option is existence only; the second is uniqueness only (which on its own is true even if there are no solutions). The last restricts to natural numbers, which is the wrong domain.
:::

::: q numeric d2 id=qlog-19 sec=8 kind=detail answer=2 tol=0
How many $x \in \{0, 1, 2, 3, 4, 5\}$ satisfy $2x \equiv 4 \pmod 6$?
--- explanation
$x = 2$ gives 4 and $x = 5$ gives $10 \equiv 4$. The others give 0, 2, 0 and 2. Two solutions, so existence holds but uniqueness fails: 2 has no inverse modulo 6, so it cannot be cancelled.
:::

::: q mcq d2 id=qlog-20 sec=9
Which of these is **not** a valid law of predicate logic?
- [ ] $\forall x.\ (P(x) \wedge Q(x)) \equiv (\forall x.\ P(x)) \wedge (\forall x.\ Q(x))$
- [ ] $\exists x.\ (P(x) \vee Q(x)) \equiv (\exists x.\ P(x)) \vee (\exists x.\ Q(x))$
- [x] $(\exists x.\ P(x)) \wedge (\exists x.\ Q(x)) \Rightarrow \exists x.\ (P(x) \wedge Q(x))$
- [ ] $\exists x.\ (P(x) \wedge Q(x)) \Rightarrow (\exists x.\ P(x)) \wedge (\exists x.\ Q(x))$
--- explanation
The two witnesses on the left may be different: there is an even integer and an odd integer, but no integer is both. The first two are the distributive laws that do hold, and the fourth is the direction that does hold (one witness serves for both).
:::

::: q mcq d3 id=qlog-21 sec=9
Which model shows that $\forall x.\ (P(x) \vee Q(x))$ does not imply $(\forall x.\ P(x)) \vee (\forall x.\ Q(x))$?
- [ ] Domain $\{0\}$, $P(x)$: $x = 0$, $Q(x)$: $x = 1$
- [x] Domain $\{0, 1\}$, $P(x)$: $x = 0$, $Q(x)$: $x = 1$
- [ ] Domain $\{0, 1\}$, $P(x)$: $x \ge 0$, $Q(x)$: $x = 1$
- [ ] The empty domain
--- explanation
On $\{0, 1\}$ with these predicates, every element is 0 or 1, so the left side is true, but neither predicate holds of both elements, so the right side is false. On $\{0\}$, $\forall x.\ P(x)$ is true. In the third model $\forall x.\ P(x)$ is true. On the empty domain both sides are true (the right side because $\forall x.\ P(x)$ is vacuously true).
:::

::: q mcq d2 id=qlog-22 sec=10 kind=detail
In OCaml, with `dom = [0; 1; 2; 3; 4; 5]`, what does `List.filter (fun x -> List.exists (fun y -> (x * y) mod 6 = 1) dom) dom` return?
- [ ] `[0; 1; 2; 3; 4; 5]`
- [ ] `[1]`
- [x] `[1; 5]`
- [ ] `[1; 2; 3; 4; 5]`
--- explanation
It lists the residues with a multiplicative inverse modulo 6: $1 \times 1 = 1$ and $5 \times 5 = 25 \equiv 1$. The residues 2, 3 and 4 share a factor with 6 and have no inverse, and 0 never has one.
:::

::: q mcq d2 id=qlog-23 sec=10
Which OCaml expression checks $\exists y.\ \forall x.\ P(x, y)$ over `dom`, given `p : int -> int -> bool` with `p x y` meaning $P(x, y)$?
- [ ] `List.for_all (fun x -> List.exists (fun y -> p x y) dom) dom`
- [x] `List.exists (fun y -> List.for_all (fun x -> p x y) dom) dom`
- [ ] `List.exists (fun x -> List.for_all (fun y -> p x y) dom) dom`
- [ ] `List.for_all (fun y -> List.exists (fun x -> p x y) dom) dom`
--- explanation
The outer quantifier is $\exists y$, so the outer call is `List.exists` binding `y`; the inner is $\forall x$, a `List.for_all` binding `x`. The first option is $\forall x.\ \exists y$. The third binds the variables the wrong way round ($\exists x.\ \forall y.\ P(x, y)$). The last is $\forall y.\ \exists x$.
:::

::: q written d3 id=qlog-24 sec=11 marks=6
Prove or disprove each statement, where the variables range over the positive integers. (a) $\forall a.\ \forall b.\ (a \mid b \wedge b \mid a \Rightarrow a = b)$. (b) $\forall a.\ \exists b.\ (b \ne a \wedge a \mid b \wedge b \mid a)$. State the proof pattern you use for each.
--- markscheme
- B1 (a) Lets $a, b$ be arbitrary positive integers and assumes both divisibilities.
- M1 Unpacks with fresh names: $b = ka$, $a = lb$.
- A1 Deduces $a = lka$, so $lk = 1$, so $k = l = 1$ (positive integers), so $a = b$.
- B1 (b) Decides it is false and identifies that a disproof needs $\exists a.\ \forall b.\ \neg(\ldots)$, that is, a single $a$ for which every $b$ fails.
- M1 Takes $a$ arbitrary (or $a = 1$) and shows that $a \mid b$ and $b \mid a$ force $b = a$ by part (a).
- A1 Concludes that no $b \ne a$ works, so (b) is false, in fact for every $a$.
--- model
(a) **True.** Let $a, b$ be arbitrary positive integers and assume $a \mid b$ and $b \mid a$. Then $b = ka$ and $a = lb$ for some integers $k, l$, which are positive since $a, b > 0$. So $a = lka$, and dividing by $a > 0$, $lk = 1$. Positive integers with product 1 are both 1, so $k = 1$ and $b = a$. $\blacksquare$

(b) **False.** Its negation is $\exists a.\ \forall b.\ \neg(b \ne a \wedge a \mid b \wedge b \mid a)$, that is, $\exists a.\ \forall b.\ (a \mid b \wedge b \mid a \Rightarrow b = a)$. Take $a = 1$ (any $a$ works). Let $b$ be arbitrary with $1 \mid b$ and $b \mid 1$. By part (a), $b = 1 = a$. So no $b \ne a$ satisfies both divisibilities, and the statement is false. $\blacksquare$
--- explanation
Part (a) uses the universal and implication patterns and unpacks two existentials with fresh names. Part (b) is disproved by proving its negation, which here follows from (a). Over all integers, rather than positive ones, (a) would fail ($a = 2$, $b = -2$) and (b) would be true ($b = -a$): the domain matters.
:::

::: q mcq d2 id=qlog-25 sec=11
In an exam, you are asked to disprove $\exists n \in \mathbb{N}.\ n^2 + n + 1$ is even. What must you show?
- [ ] One value of $n$ for which $n^2 + n + 1$ is odd.
- [x] That $n^2 + n + 1$ is odd for every natural number $n$.
- [ ] That $n^2 + n + 1$ is even for some $n$.
- [ ] That $n^2 + n + 1$ is odd for $n = 0, 1, 2, 3$.
--- explanation
The negation of $\exists n.\ P(n)$ is $\forall n.\ \neg P(n)$, which needs a general argument: $n^2 + n = n(n+1)$ is even, so $n^2 + n + 1$ is odd. One value, or several, cannot refute an existential. The third option would prove the statement, not disprove it.
:::
