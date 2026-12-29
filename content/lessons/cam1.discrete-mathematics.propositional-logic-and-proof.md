---
id: cam1.discrete-mathematics.propositional-logic-and-proof
title: Propositional logic and proof
version: 1
updated: 2026-12-29
minutes: 120
---
# Objectives
- Say precisely what a proposition is, and build compound propositions with $\neg$, $\wedge$, $\vee$, $\Rightarrow$ and $\Leftrightarrow$.
- Give the truth table of every connective, and justify the table for implication, including vacuous truth.
- Decide whether a formula is a tautology, a contradiction or satisfiable, and whether two formulas are logically equivalent, by truth table and by the algebraic laws.
- Represent propositional formulas in OCaml and write an evaluator and a tautology checker.
- Use the Discrete Mathematics proof patterns for proving and using implication, bi-implication, conjunction and disjunction, and write proofs in the "Assume ... RTP ..." style the course expects.
- Prove statements by cases, by contrapositive and by contradiction, and say when each is the right tool.
- Tell a valid argument from a fallacy such as affirming the consequent, and explain the difference between validity and truth.

# Prerequisites
- Comfort with integers, even and odd numbers, and remainders.
- Some exposure to "if ... then" statements and simple proofs at A level is helpful but not assumed.
- For the OCaml section: the lessons on expressions, types and recursion, and on datatypes and trees, in Foundations of Computer Science.

# Why logic and proof open the Tripos
The Discrete Mathematics course is the first mathematics course every Cambridge computer scientist takes, and it opens with proof. The course page describes discrete mathematics as an essential tool for computer science that can be clever and beautiful, and it is a prerequisite for every theory course in the Tripos: Logic and Proof, Semantics of Programming Languages, Computation Theory, Complexity Theory, Types, and many more. Before you can study any of those, you need to be able to read a precise statement, see its logical shape, and produce an argument that a sceptical reader cannot fault.

Why is logic so central to computer science in particular? Three reasons.

- **Programs are logical objects.** A conditional `if x > 0 && not done then ...` is a proposition. A specification such as "if the input list is sorted, the output contains the same elements and is sorted" is an implication. Proving a program correct means proving a logical statement about it.
- **Hardware is logic.** Every digital circuit is built from gates that compute $\wedge$, $\vee$ and $\neg$. The truth tables you meet in this lesson are exactly the tables a chip designer works with, and simplifying a formula with the laws of logic is exactly how a circuit is made smaller.
- **Some of the deepest problems in the subject are logical.** Deciding whether a propositional formula can be made true (the satisfiability problem, SAT) was the first problem shown to be NP-complete. Modern SAT solvers, which check formulas with millions of variables, are used daily to verify hardware and to solve scheduling problems.

The Cambridge course, as currently taught (Proofs, Numbers and Sets, then Formal Languages and Automata), does not present logic as a dry formal system first. Instead it teaches you **proof patterns**: for each logical connective, a recipe for how to prove a statement of that shape and a recipe for how to use one you already know. This lesson follows the same approach. We first make the connectives precise with truth tables, then turn each connective into a pattern for writing proofs, using small facts about integers (odd, even, divisibility, congruence) as the material to practise on.

A note on notation. The course writes implication as $\Rightarrow$, bi-implication (if and only if) as $\Leftrightarrow$, conjunction (and) as $\wedge$, disjunction (or) as $\vee$ and negation (not) as $\neg$. You will also see $\to$ and $\leftrightarrow$ in other books, and in OCaml code we use `&&`, `||` and `not`. They mean the same things.

Pause and predict: "If $2 + 2 = 5$ then the Moon is made of cheese." Is this statement true, false, or neither? Decide before you read the section on implication, and notice how confident you are.

# Propositions and the connectives
A **proposition** is a statement that is either true or false. "7 is prime" is a proposition (true). "Every even number greater than 2 is the sum of two primes" is a proposition: nobody yet knows which truth value it has (this is Goldbach's conjecture), but it definitely has one. On the other hand, "Close the door" is not a proposition (it is a command), and "$x > 3$" is not a proposition until we know what $x$ is: it is a **predicate**, a statement with a gap in it, and predicates are the subject of the next lesson.

In propositional logic we stop caring what the basic statements say and look only at how they are combined. We use **propositional variables** $p, q, r, \ldots$ to stand for basic propositions, and build **formulas** from them with the connectives. The set of formulas is defined inductively:

- every propositional variable is a formula;
- if $A$ is a formula then so is $\neg A$;
- if $A$ and $B$ are formulas then so are $(A \wedge B)$, $(A \vee B)$, $(A \Rightarrow B)$ and $(A \Leftrightarrow B)$.

This is an **inductive definition**, the same idea as an OCaml datatype, and you will meet inductive definitions properly at the end of the Discrete Mathematics course. It means a formula is really a tree: the formula $(p \wedge q) \Rightarrow \neg r$ has $\Rightarrow$ at the root, $p \wedge q$ as the left subtree and $\neg r$ as the right subtree. Brackets in the written form are there only to tell you the shape of the tree.

To cut down on brackets we adopt the usual **precedence**: $\neg$ binds most tightly, then $\wedge$, then $\vee$, then $\Rightarrow$, then $\Leftrightarrow$. So $\neg p \wedge q \Rightarrow r$ means $((\neg p) \wedge q) \Rightarrow r$. Implication is usually read as associating to the right, so $p \Rightarrow q \Rightarrow r$ means $p \Rightarrow (q \Rightarrow r)$. When in doubt, write the brackets: no examiner has ever deducted a mark for a clarifying bracket.

## The meaning of each connective
A **valuation** (or assignment) gives each variable the value true (T) or false (F). The truth value of a compound formula is then determined by the values of its parts, according to these tables.

| $p$ | $q$ | $\neg p$ | $p \wedge q$ | $p \vee q$ | $p \Rightarrow q$ | $p \Leftrightarrow q$ |
|---|---|---|---|---|---|---|
| T | T | F | T | T | T | T |
| T | F | F | F | T | F | F |
| F | T | T | F | T | T | F |
| F | F | T | F | F | T | T |

Read each column as a rule.

- **Negation** $\neg p$ flips the value.
- **Conjunction** $p \wedge q$ is true exactly when both parts are true.
- **Disjunction** $p \vee q$ is true when at least one part is true. This is **inclusive** or: it is true when both are true. English "or" is sometimes exclusive ("tea or coffee?"), but in mathematics "or" is always inclusive unless we explicitly say "but not both". The exclusive version is often written $p \oplus q$ and is true exactly when $p$ and $q$ differ.
- **Implication** $p \Rightarrow q$ is false in exactly one row: $p$ true and $q$ false. We call $p$ the **antecedent** (or hypothesis) and $q$ the **consequent** (or conclusion).
- **Bi-implication** $p \Leftrightarrow q$ is true exactly when $p$ and $q$ have the same value.

Because the value of a compound formula depends only on the values of its parts, a formula with $n$ variables needs a truth table with $2^n$ rows: each variable doubles the number of cases. Three variables give 8 rows, five give 32, and ten give 1,024. This doubling is the reason truth tables are fine for small formulas and hopeless for the formulas a SAT solver handles.

## How many connectives could there be?
A two-variable truth table has 4 rows, and each row of the output column can be T or F, so there are $2^4 = 16$ different possible binary connectives. In general there are $2^{2^n}$ truth functions of $n$ variables: 4 of one variable, 16 of two, 256 of three. We give names to only a handful of them, because the rest can be built from those. For example, exclusive or is $(p \vee q) \wedge \neg(p \wedge q)$. In fact $\neg$ and $\wedge$ alone are enough to express every truth function (a property called **functional completeness**), and so is the single connective NAND, $\neg(p \wedge q)$, which is why chip designers can build any circuit from one kind of gate. The stretch problem asks you to show that some sets of connectives are *not* complete.

# What implication really means
The table for implication is the single most important and most misunderstood thing in this lesson, so we explain it three ways.

| $p$ | $q$ | $p \Rightarrow q$ |
|---|---|---|
| T | T | T |
| T | F | F |
| F | T | T |
| F | F | T |

The surprise is the last two rows: when $p$ is false, $p \Rightarrow q$ is true whatever $q$ is. This is called **vacuous truth**. So "if $2 + 2 = 5$ then the Moon is made of cheese" is true, which answers the opening prediction. Most people's instinct says "false" or "meaningless", and the instinct is worth taking seriously, because it tells us that the mathematical "if ... then" is not quite the same as the everyday one.

**Way 1: implication as a promise.** Think of $p \Rightarrow q$ as a promise: "if you pass the exam, I will buy you a bike". When is the promise broken? Only if you pass the exam (p true) and I do not buy the bike (q false). If you fail the exam, I have not broken my promise whether or not I buy the bike: the promise said nothing about that case. A statement that has not been broken counts as true. So the only false row is T, F.

**Way 2: implication as a guarantee about every case.** The statement "for every integer $n$, if $n$ is divisible by 4 then $n$ is even" is obviously true. Now look at what it says about particular values of $n$:

- $n = 8$: divisible by 4 (T) and even (T). This is the T, T row.
- $n = 6$: not divisible by 4 (F) but even (T). This is the F, T row.
- $n = 7$: not divisible by 4 (F) and not even (F). This is the F, F row.

For the general statement to be true, each instance must be true, including the instances with $n = 6$ and $n = 7$. So the F, T and F, F rows **must** count as true, or we could never state a true theorem of the form "for all $n$, if ... then ...". The only instance that could refute the theorem is a number divisible by 4 that is not even: the T, F row. This is the real reason for the table: mathematics is full of statements "for all $x$, if $P(x)$ then $Q(x)$", and we want them to be true when no counterexample exists.

**Way 3: implication as "not p, or q".** Compare the columns of $p \Rightarrow q$ and $\neg p \vee q$: both are false only in the row $p$ = T, $q$ = F. So
$$p \Rightarrow q \quad \equiv \quad \neg p \vee q.$$
Either the hypothesis fails, or the conclusion holds. This is the form in which implication is evaluated by a computer (our OCaml evaluator below does exactly this), and it is the form you use when you need to negate an implication:
$$\neg(p \Rightarrow q) \quad \equiv \quad \neg(\neg p \vee q) \quad \equiv \quad p \wedge \neg q.$$
The negation of "if p then q" is "p and not q". It is **not** "if p then not q", a mistake so common it has its own entry in Common mistakes.

::: viz truthtable vars=p,q quiz=yes | Fill in all three columns, then check. The first two must agree in every row: that is Way 3. The third column is the negation of an implication, and should be true in exactly one row, the one forbidden row of $p \Rightarrow q$.
p -> q
not p or q
p and not q
:::

## The words for implication
English has many ways to say $p \Rightarrow q$, and the Tripos expects you to translate them without hesitation:

- "if $p$ then $q$", "$q$ if $p$", "$p$ implies $q$";
- "$p$ only if $q$" (the requirement follows "only if");
- "$p$ is sufficient for $q$", "$q$ is necessary for $p$";
- "$q$ whenever $p$", "$q$ provided that $p$".

The ones that trip people up are "only if" and "necessary". "You may vote only if you are registered" means voting implies registration: registration is necessary, not sufficient. Then $p \Leftrightarrow q$ is "$p$ if and only if $q$", "$p$ is necessary and sufficient for $q$", often abbreviated "iff".

## Converse and contrapositive
From an implication $p \Rightarrow q$ we can form three related statements:

| Name | Form | Equivalent to $p \Rightarrow q$? |
|---|---|---|
| converse | $q \Rightarrow p$ | no |
| inverse | $\neg p \Rightarrow \neg q$ | no (it is the contrapositive of the converse) |
| contrapositive | $\neg q \Rightarrow \neg p$ | **yes** |

The truth table settles it: $q \Rightarrow p$ is false in the row $p$ = F, $q$ = T, where $p \Rightarrow q$ is true. But $\neg q \Rightarrow \neg p$ is false only when $\neg q$ is true and $\neg p$ is false, that is, when $q$ is false and $p$ is true: exactly the forbidden row of $p \Rightarrow q$. Same forbidden row, same formula. The contrapositive will become one of your most useful proof techniques.

Pause and predict: is $(p \Rightarrow q) \Rightarrow r$ the same as $p \Rightarrow (q \Rightarrow r)$? Try the valuation $p$ = F, $r$ = F before reading on.

# Truth tables, tautologies and equivalence
A formula is:

- a **tautology** (or valid) if it is true under every valuation, for example $p \vee \neg p$;
- a **contradiction** (or unsatisfiable) if it is false under every valuation, for example $p \wedge \neg p$;
- **satisfiable** if it is true under at least one valuation;
- **contingent** if it is satisfiable but not a tautology.

Two formulas $A$ and $B$ are **logically equivalent**, written $A \equiv B$, if they have the same truth value under every valuation; equivalently, if $A \Leftrightarrow B$ is a tautology. Note that $\equiv$ is not a connective inside formulas: it is a statement *about* two formulas, made in the language we use to talk about logic (the **metalanguage**).

These definitions are linked by negation: $A$ is a tautology exactly when $\neg A$ is unsatisfiable. A SAT solver checks satisfiability, so to check that $A$ is a tautology you ask a SAT solver whether $\neg A$ is satisfiable and hope for the answer "no".

## The laws of logic
Every one of the following equivalences can be checked by a truth table, and you should check a few yourself. They let you transform formulas algebraically, much as you rearrange an equation.

| Law | Equivalence |
|---|---|
| Double negation | $\neg\neg p \equiv p$ |
| Commutativity | $p \wedge q \equiv q \wedge p$, $\quad p \vee q \equiv q \vee p$ |
| Associativity | $(p \wedge q) \wedge r \equiv p \wedge (q \wedge r)$, and the same for $\vee$ |
| Distributivity | $p \wedge (q \vee r) \equiv (p \wedge q) \vee (p \wedge r)$, $\quad p \vee (q \wedge r) \equiv (p \vee q) \wedge (p \vee r)$ |
| De Morgan | $\neg(p \wedge q) \equiv \neg p \vee \neg q$, $\quad \neg(p \vee q) \equiv \neg p \wedge \neg q$ |
| Idempotence | $p \wedge p \equiv p$, $\quad p \vee p \equiv p$ |
| Absorption | $p \wedge (p \vee q) \equiv p$, $\quad p \vee (p \wedge q) \equiv p$ |
| Identity and domination | $p \wedge \top \equiv p$, $p \vee \bot \equiv p$, $p \wedge \bot \equiv \bot$, $p \vee \top \equiv \top$ |
| Excluded middle, contradiction | $p \vee \neg p \equiv \top$, $\quad p \wedge \neg p \equiv \bot$ |
| Implication | $p \Rightarrow q \equiv \neg p \vee q$ |
| Contrapositive | $p \Rightarrow q \equiv \neg q \Rightarrow \neg p$ |
| Bi-implication | $p \Leftrightarrow q \equiv (p \Rightarrow q) \wedge (q \Rightarrow p)$ |
| Currying (exportation) | $(p \wedge q) \Rightarrow r \equiv p \Rightarrow (q \Rightarrow r)$ |
| Cases | $(p \vee q) \Rightarrow r \equiv (p \Rightarrow r) \wedge (q \Rightarrow r)$ |

Here $\top$ stands for a formula that is always true and $\bot$ (also written **false**) for one that is always false. The course notes use the equivalence $\neg p \equiv (p \Rightarrow \text{false})$: "not p" says that assuming $p$ leads to absurdity, which is exactly the shape of a proof by contradiction.

The "currying" law has the same name as the OCaml idea for a good reason: a function of type `a * b -> c` corresponds to one of type `a -> b -> c`, just as $(p \wedge q) \Rightarrow r$ corresponds to $p \Rightarrow (q \Rightarrow r)$. This correspondence between proofs and programs (the Curry-Howard correspondence) runs deep, and you will meet it again in Part IB and Part II.

And the answer to the last prediction: $(p \Rightarrow q) \Rightarrow r$ and $p \Rightarrow (q \Rightarrow r)$ are **not** equivalent. With $p$ = F and $r$ = F, $p \Rightarrow q$ is true, so $(p \Rightarrow q) \Rightarrow r$ is T $\Rightarrow$ F, which is false; but $p \Rightarrow (q \Rightarrow r)$ has a false antecedent and is true. They differ in exactly two of the eight rows, $(p, q, r)$ = (F, T, F) and (F, F, F). Implication is not associative, which is why we need the convention that it brackets to the right.

## Proving an equivalence algebraically
Truth tables are reliable but grow quickly. The laws give shorter arguments. To show $p \Rightarrow (q \Rightarrow p)$ is a tautology:
$$p \Rightarrow (q \Rightarrow p) \equiv \neg p \vee (\neg q \vee p) \equiv (\neg p \vee p) \vee \neg q \equiv \top \vee \neg q \equiv \top,$$
using implication twice, then associativity and commutativity, then excluded middle, then domination. Each step names a law, and that is how you should set it out in an exam: one law per step, named.

::: viz truthtable vars=p,q,r quiz=yes | Two candidate equivalences. Fill in all four columns. Columns 1 and 2 agree in every row (the cases law). Columns 3 and 4 do not: find the rows where they differ, which is why "if p then q or r" cannot be split into a conjunction.
(p or q) -> r
(p -> r) and (q -> r)
p -> (q or r)
(p -> q) and (p -> r)
:::

That visual hides a trap worth stating. $(p \vee q) \Rightarrow r$ splits into $(p \Rightarrow r) \wedge (q \Rightarrow r)$, but $p \Rightarrow (q \vee r)$ does **not** split into $(p \Rightarrow q) \wedge (p \Rightarrow r)$; it is in fact equivalent to $(p \Rightarrow q) \vee (p \Rightarrow r)$. An "or" in the hypothesis becomes "and" of two implications; an "or" in the conclusion stays "or". You can see why from Way 3: $(p \vee q) \Rightarrow r$ is $\neg(p \vee q) \vee r$, which by De Morgan is $(\neg p \wedge \neg q) \vee r$, which by distributivity is $(\neg p \vee r) \wedge (\neg q \vee r)$.

## Normal forms, briefly
Any truth table can be turned into a formula. Take each row where the output is T, write the conjunction that describes that row (for $p$ = T, $q$ = F, write $p \wedge \neg q$), and join these with $\vee$. The result is in **disjunctive normal form** (DNF): an "or of ands". For exclusive or, the T rows are (T, F) and (F, T), giving $(p \wedge \neg q) \vee (\neg p \wedge q)$. This construction is the proof that $\{\neg, \wedge, \vee\}$ is functionally complete, and by De Morgan $p \vee q \equiv \neg(\neg p \wedge \neg q)$, so $\{\neg, \wedge\}$ is complete too. The dual, **conjunctive normal form** (CNF), an "and of ors", is the input format of SAT solvers, and you will see much more of both in Part IB Logic and Proof.

# Logic as a program: an OCaml truth-table checker
Everything so far is mechanical, which means we can program it. This is a good place to connect Discrete Mathematics with Foundations of Computer Science, and writing the checker is the best way to be sure you understand the definitions. The inductive definition of formulas becomes a datatype:

```ocaml
# type prop =
    | Var of string
    | Not of prop
    | And of prop * prop
    | Or of prop * prop
    | Imp of prop * prop
    | Iff of prop * prop;;
type prop =
    Var of string
  | Not of prop
  | And of prop * prop
  | Or of prop * prop
  | Imp of prop * prop
  | Iff of prop * prop
```

A valuation is an association list from variable names to booleans. The evaluator follows the truth tables, one case per constructor; notice that implication is computed as $\neg A \vee B$:

```ocaml
# let rec eval env p =
    match p with
    | Var x -> List.assoc x env
    | Not a -> not (eval env a)
    | And (a, b) -> eval env a && eval env b
    | Or (a, b) -> eval env a || eval env b
    | Imp (a, b) -> not (eval env a) || eval env b
    | Iff (a, b) -> eval env a = eval env b;;
val eval : (string * bool) list -> prop -> bool = <fun>
```

To check a formula under every valuation we need its variables and the list of all valuations of them. The function `envs` builds the $2^n$ valuations recursively: the valuations of `x :: rest` are those of `rest` with `x` set to true, followed by those with `x` set to false. That recursion is the doubling argument from the previous section, written as code.

```ocaml
# let rec vars p =
    match p with
    | Var x -> [x]
    | Not a -> vars a
    | And (a, b) | Or (a, b) | Imp (a, b) | Iff (a, b) ->
        List.sort_uniq compare (vars a @ vars b);;
val vars : prop -> string list = <fun>
# let rec envs xs =
    match xs with
    | [] -> [[]]
    | x :: rest ->
        let es = envs rest in
        List.map (fun e -> (x, true) :: e) es @ List.map (fun e -> (x, false) :: e) es;;
val envs : 'a list -> ('a * bool) list list = <fun>
# envs ["p"; "q"];;
- : (string * bool) list list =
[[("p", true); ("q", true)]; [("p", true); ("q", false)];
 [("p", false); ("q", true)]; [("p", false); ("q", false)]]
```

The base case `[[]]` deserves a moment: with no variables there is exactly one valuation, the empty one, so the answer is a list containing one empty list. Writing `[]` instead would say there are no valuations at all, and every later step would multiply nothing by two. Now the three key definitions are one line each, and they read exactly like the mathematical definitions: a tautology is true in **all** valuations, a satisfiable formula is true in **some** valuation.

```ocaml
# let tautology p = List.for_all (fun e -> eval e p) (envs (vars p));;
val tautology : prop -> bool = <fun>
# let satisfiable p = List.exists (fun e -> eval e p) (envs (vars p));;
val satisfiable : prop -> bool = <fun>
# let equivalent p q = tautology (Iff (p, q));;
val equivalent : prop -> prop -> bool = <fun>
```

Let us use it to confirm the claims of the previous sections.

```ocaml
# let p = Var "p" and q = Var "q" and r = Var "r";;
val p : prop = Var "p"
val q : prop = Var "q"
val r : prop = Var "r"
# eval [("p", false); ("q", true)] (Imp (p, q));;
- : bool = true
# equivalent (Imp (p, q)) (Imp (Not q, Not p));;
- : bool = true
# equivalent (Imp (p, q)) (Imp (q, p));;
- : bool = false
# equivalent (Imp (And (p, q), r)) (Imp (p, Imp (q, r)));;
- : bool = true
# equivalent (Imp (Imp (p, q), r)) (Imp (p, Imp (q, r)));;
- : bool = false
# tautology (Imp (Imp (Imp (p, q), p), p));;
- : bool = true
# satisfiable (And (p, Not p));;
- : bool = false
```

The second-to-last line checks **Peirce's law**, $((p \Rightarrow q) \Rightarrow p) \Rightarrow p$, a tautology that surprises most people the first time they see it; work through its truth table by hand and you will see why it holds. This checker takes time proportional to $2^n$ times the size of the formula, so it is fine for exam-sized formulas and useless for industrial ones. Whether there is a fundamentally faster method for every formula is the P versus NP question, which you will meet in Part IB Complexity Theory.

Pause and predict: in how many of the 8 rows is $p \Rightarrow (q \vee r)$ true? (Think about the forbidden rows first.)

The answer is 7. An implication is false only when the antecedent is true and the consequent false, so we need $p$ = T and $q \vee r$ = F, which means $q$ = F and $r$ = F: just one row. A one-line OCaml check, `List.length (List.filter (fun e -> eval e (Imp (p, Or (q, r)))) (envs ["p"; "q"; "r"]))`, returns 7.

# Proving implications and bi-implications
Truth tables tell us which formulas are tautologies. But most theorems are not tautologies of propositional logic; they are statements about numbers, sets or programs, and their truth depends on what the basic statements mean. "If $m$ and $n$ are odd then $mn$ is odd" has the logical shape $p \Rightarrow q$, which is certainly not a tautology, and yet it is true, because of facts about integers. To establish it we need a **proof**: a chain of reasoning, each step justified, from things we accept to the statement we want.

The Discrete Mathematics course gives a **proof pattern** for each connective: how to prove a statement of that shape, and how to use a statement of that shape that you already know or have assumed. These patterns are not arbitrary rules of style. Each corresponds to a rule of a formal proof system (natural deduction, which you meet in Part IB), and each is justified by the truth tables.

## Proving an implication
**To prove $P \Rightarrow Q$: write "Assume $P$." Then show that $Q$ logically follows.**

Why is this valid? By the truth table, $P \Rightarrow Q$ can only fail when $P$ is true. So we lose nothing by considering only the situation where $P$ is true, and in that situation we must show $Q$ is true too. The assumption $P$ is a **hypothesis** you are now allowed to use; it is not something you have proved, and it is discharged (no longer available) once the proof of the implication is finished.

Lay the proof out with the bookkeeping visible. A good habit, used in the course notes, is to keep track of what you have assumed and what remains to be proved ("RTP" means "required to prove"):

> **Proposition.** For all integers $m$ and $n$, if $m$ and $n$ are odd then $m \cdot n$ is odd.
>
> **Proof.** Let $m$ and $n$ be arbitrary integers. Assume $m$ and $n$ are odd. RTP: $mn$ is odd.
> By definition of odd, $m = 2i + 1$ and $n = 2j + 1$ for some integers $i, j$. Then
> $$mn = (2i+1)(2j+1) = 4ij + 2i + 2j + 1 = 2(2ij + i + j) + 1.$$
> Since $2ij + i + j$ is an integer, $mn$ is odd. $\blacksquare$

Three features of this proof are worth copying. First, the definition is stated and used: "odd" means "of the form $2i + 1$ for some integer $i$". Proofs at this level are mostly a matter of unpacking definitions and repacking them. Second, the first line handles "for all integers" by letting $m$ and $n$ be arbitrary; that is the pattern for universal statements, covered in the next lesson. Third, the end of the proof states exactly the thing that was required, in the words of the definition.

## Using an implication: modus ponens
**To use $P \Rightarrow Q$: establish $P$, then conclude $Q$.** This rule is called **modus ponens** (Latin for "the mode that affirms"). It is the most basic step of reasoning: from "$P$" and "$P \Rightarrow Q$", conclude "$Q$". Its truth-table justification is that the only row where $P$ and $P \Rightarrow Q$ are both true is the row where $Q$ is true.

You use modus ponens constantly without naming it. Having proved "odd times odd is odd", you know $7$ and $9$ are odd, so you conclude $63$ is odd. Or, inside a proof, you have a lemma "if $3 \mid n^2$ then $3 \mid n$" and you have established $3 \mid n^2$, so you conclude $3 \mid n$.

## Bi-implication
**To prove $P \Leftrightarrow Q$: prove $P \Rightarrow Q$ and prove $Q \Rightarrow P$.** Label the two halves $(\Rightarrow)$ and $(\Leftarrow)$. This is justified by the law $P \Leftrightarrow Q \equiv (P \Rightarrow Q) \wedge (Q \Rightarrow P)$. **To use $P \Leftrightarrow Q$:** use it as two implications, in whichever direction you need.

The two directions are genuinely separate proofs, and often need completely different ideas. A classic Discrete Mathematics example:

> **Proposition.** For every integer $n$, $n$ is even if and only if $n \equiv 0 \pmod 2$.

Recall the definitions: $d \mid n$ ("$d$ divides $n$") means $n = kd$ for some integer $k$, and $a \equiv b \pmod m$ means $m \mid (a - b)$. So $n \equiv 0 \pmod 2$ means $2 \mid n - 0$, that is, $n = 2k$ for some $k$: which is the definition of even. Here both directions are one line, because the two sides are just two ways of writing the same definition. In harder cases, such as "$n$ is even iff $n^2$ is even", one direction is direct and the other needs the contrapositive; we will do that one in the section on negation.

::: viz steps | A complete bi-implication proof, $6 \mid n \Leftrightarrow (2 \mid n \wedge 3 \mid n)$. Step through it and notice that each half begins with "Assume", that the ($\Leftarrow$) half needs a genuine idea, and that the final line names what was required.
**The shape.** We must prove two implications: ($\Rightarrow$) if $6 \mid n$ then $2 \mid n$ and $3 \mid n$; ($\Leftarrow$) if $2 \mid n$ and $3 \mid n$ then $6 \mid n$. The second has a conjunction as hypothesis, so we may use both parts.
--- step
**($\Rightarrow$)** Assume $6 \mid n$, so $n = 6k$ for some integer $k$. RTP: $2 \mid n$ and $3 \mid n$. Firstly, $n = 2(3k)$, so $2 \mid n$. Secondly, $n = 3(2k)$, so $3 \mid n$.
--- step
**($\Leftarrow$) Unpack the hypotheses.** Assume $2 \mid n$ and $3 \mid n$, so $n = 2a$ and $n = 3b$ for some integers $a, b$. RTP: $6 \mid n$.
--- step
**($\Leftarrow$) The idea.** We cannot simply multiply the two facts. Instead use $1 = 3 - 2$: $n = 3n - 2n$. In the first term substitute $n = 2a$, in the second substitute $n = 3b$: $n = 3(2a) - 2(3b) = 6a - 6b = 6(a - b)$.
--- step
**Conclusion.** Since $a - b$ is an integer, $6 \mid n$. Both directions are proved, so $6 \mid n \Leftrightarrow (2 \mid n \wedge 3 \mid n)$. $\blacksquare$ (The trick of writing 1 as a combination of 2 and 3 is a first glimpse of Bézout's identity, which you meet with Euclid's algorithm.)
:::

## Chains of equivalences
Sometimes a bi-implication can be proved as a chain $P \Leftrightarrow R_1 \Leftrightarrow R_2 \Leftrightarrow \cdots \Leftrightarrow Q$, where each step is reversible. This is efficient, but dangerous: you must check that **every** step really goes both ways. Squaring both sides, for instance, is not reversible ($x = -2$ gives $x^2 = 4$, which does not give $x = 2$). When in doubt, prove the two directions separately.

# Conjunction, disjunction and proof by cases
## Conjunction
**To prove $P \wedge Q$: firstly prove $P$, secondly prove $Q$.** **To use $P \wedge Q$: you may use $P$ and you may use $Q$**, as two separate facts. These patterns are so natural that they barely need stating, but you saw both in the steps above: the ($\Rightarrow$) half proved a conjunction in two parts, and the ($\Leftarrow$) half used a conjunction by splitting it into two hypotheses.

## Proving a disjunction
Disjunction is subtler. **To prove $P \vee Q$, there are three main options:**

1. prove $P$ (then $P \vee Q$ follows, whatever $Q$ is);
2. prove $Q$;
3. break your proof into **cases**, proving $P$ in some cases and $Q$ in the others.

There is a fourth pattern, justified by the law $P \vee Q \equiv \neg P \Rightarrow Q$: **assume $P$ is false, and prove $Q$.** This is often the cleanest approach. For example, to prove "for every integer $n$, $n$ is even or $n^2 - 1$ is divisible by 8", we assume $n$ is not even (so $n$ is odd) and prove $8 \mid n^2 - 1$. (Write $n = 2k + 1$; then $n^2 - 1 = 4k(k+1)$, and $k(k+1)$ is even, so $8 \mid n^2 - 1$.)

## Using a disjunction: proof by cases
**To use $P \vee Q$ in proving $R$: prove $R$ assuming $P$, and prove $R$ assuming $Q$.** This is **proof by cases**, justified by the law $(P \vee Q) \Rightarrow R \equiv (P \Rightarrow R) \wedge (Q \Rightarrow R)$ that you verified in the truth table above. Every case must be covered: the cases must be **exhaustive**, which is precisely what the disjunction $P \vee Q$ guarantees. They need not be exclusive, though they often are.

The disjunctions you use most often in number theory are:

- every integer is even or odd;
- every integer is congruent to exactly one of $0, 1, \ldots, m - 1$ modulo $m$ (this is the Division Theorem, proved later in the course);
- for real numbers, $x < 0$ or $x = 0$ or $x > 0$.

> **Proposition.** For every integer $n$, either $n^2 \equiv 0 \pmod 4$ or $n^2 \equiv 1 \pmod 4$.
>
> **Proof.** Let $n$ be an arbitrary integer. Every integer is even or odd; we take the two cases.
> *Case 1: $n$ is even.* Then $n = 2k$ for some integer $k$, so $n^2 = 4k^2$, and $4 \mid n^2 - 0$, that is $n^2 \equiv 0 \pmod 4$. So the first disjunct holds.
> *Case 2: $n$ is odd.* Then $n = 2k + 1$, so $n^2 = 4k^2 + 4k + 1$, and $n^2 - 1 = 4(k^2 + k)$, so $n^2 \equiv 1 \pmod 4$. So the second disjunct holds.
> In both cases the disjunction holds, so it holds for every $n$. $\blacksquare$

This proof uses two patterns at once: it **uses** the disjunction "even or odd" by cases, and in each case it **proves** the target disjunction by proving one particular disjunct. A corollary is worth knowing: a sum of two squares is never $\equiv 3 \pmod 4$, because each square contributes 0 or 1, so the sum is 0, 1 or 2 modulo 4. That one fact settles many Tripos-style questions about which numbers can be written as sums of squares.

::: viz venn | Proof by cases as a picture. The diagram draws all four regions, but for integers only two are occupied: every integer is even (A) or odd (B), never both and never neither. Shade "A or B": a proof by cases must reach the conclusion in every part of this region. Then shade the overlap and the outside, and say why each is empty for integers (cases are allowed to overlap in general; they are never allowed to leave anything out).
A: n is even
B: n is odd
preset: A or B | Even or odd: every integer
preset: A and B | Both: no integer
preset: not A and not B | Neither: no integer
:::

How do you choose the cases? Choose them so that each case gives you something to compute with. For a statement about $n^2$ modulo 4, the parity of $n$ is the right split, because $(2k)^2$ and $(2k+1)^2$ are easy to expand. For a statement modulo 3, split into $n \equiv 0, 1, 2 \pmod 3$. For a statement involving $|x|$, split on the sign of $x$. If a case still gives you nothing to work with, you have probably chosen the wrong split.

# Negation, contradiction and the contrapositive
## Negation
**To prove $\neg P$:** the course's advice is first to rewrite the negation using the equivalences, pushing $\neg$ inwards until it sits on the simplest possible pieces:

- $\neg(P \wedge Q) \equiv \neg P \vee \neg Q$ and $\neg(P \vee Q) \equiv \neg P \wedge \neg Q$ (De Morgan);
- $\neg(P \Rightarrow Q) \equiv P \wedge \neg Q$;
- $\neg(P \Leftrightarrow Q) \equiv (P \wedge \neg Q) \vee (\neg P \wedge Q)$;
- $\neg\neg P \equiv P$.

For example, to show that "if $n$ is prime then $n$ is odd" is false, you prove its negation, which is "$n$ is prime and $n$ is not odd": the number 2 does it. That is what a **counterexample** is: a proof of the negation of an implication. Alternatively, use $\neg P \equiv (P \Rightarrow \text{false})$: **to prove $\neg P$, assume $P$ and derive a contradiction.**

## Proof by contradiction
**To prove $P$: suppose $P$ is false; deduce a logical contradiction (some statement $R$ together with $\neg R$); therefore $P$ must be true.** The justification: if $\neg P$ leads to something false, then $\neg P \Rightarrow \text{false}$ is true, which means $\neg P$ is false, so $P$ is true. (This last step, from $\neg\neg P$ to $P$, is the law of double negation. Some logicians, the intuitionists, reject it in general; you will hear more in Part II Types, but for this course it is a standard tool.)

The most famous example is the irrationality of $\sqrt 2$. It needs a lemma, which we prove first by contrapositive.

> **Lemma.** For every integer $n$, if $n^2$ is even then $n$ is even.
>
> **Proof (by contrapositive).** We prove the equivalent statement: if $n$ is not even, then $n^2$ is not even; that is, if $n$ is odd then $n^2$ is odd. Assume $n$ is odd, $n = 2k + 1$. Then $n^2 = 2(2k^2 + 2k) + 1$, which is odd. $\blacksquare$

Combined with the easy direction (if $n = 2k$ then $n^2 = 2(2k^2)$ is even), this proves the bi-implication "$n$ is even iff $n^2$ is even".

::: viz steps | Proof by contradiction that $\sqrt 2$ is irrational. Step through it and at each step say which proof pattern is being used. Notice where the lemma is applied (twice, by modus ponens) and what exactly the contradiction is.
**Suppose, for a contradiction, that $\sqrt 2$ is rational.** Then $\sqrt 2 = p/q$ for some integers $p, q$ with $q \neq 0$, and we may choose the fraction in lowest terms, so $p$ and $q$ are not both even.
--- step
**Square and rearrange.** $2 = p^2/q^2$, so $p^2 = 2q^2$. Hence $p^2$ is even.
--- step
**Apply the lemma (modus ponens).** Since $p^2$ is even, $p$ is even: $p = 2k$ for some integer $k$.
--- step
**Substitute.** $4k^2 = 2q^2$, so $q^2 = 2k^2$, and $q^2$ is even. By the lemma again, $q$ is even.
--- step
**The contradiction.** Now $p$ and $q$ are both even, contradicting the choice of $p/q$ in lowest terms. So the supposition was false: $\sqrt 2$ is irrational. $\blacksquare$
:::

## Contrapositive versus contradiction
These two are often confused, so be precise.

- **Contrapositive** is used to prove an **implication** $P \Rightarrow Q$. You prove $\neg Q \Rightarrow \neg P$ instead: assume $\neg Q$, and deduce $\neg P$. It is a direct proof of a different, equivalent statement. You know exactly what you are aiming for: $\neg P$.
- **Contradiction** can prove any statement $P$. You assume $\neg P$ and aim for **any** contradiction at all. You do not know in advance what the contradiction will be.

Every proof by contrapositive can be dressed up as a proof by contradiction (assume $P$ and $\neg Q$, deduce $\neg P$, contradiction with $P$), but that disguise only makes the proof harder to read. If your "contradiction" proof assumes $P \wedge \neg Q$ and arrives at $\neg P$ without ever using $P$, it was really a contrapositive proof: write it as one.

When should you use which? Use the contrapositive when $\neg Q$ gives you something concrete to compute with and $P$ does not. "If $n^2$ is even then $n$ is even" is the standard case: "$n^2$ is even" gives $n^2 = 2k$, which is hard to use, but "$n$ is odd" gives $n = 2k + 1$, which you can square. Use contradiction when the statement is a negative one ("there is no largest prime", "$\sqrt 2$ is not rational") and assuming the positive version gives you an object to work with.

## The structure of a proof is the structure of the statement
Step back and notice the pattern of this whole section and the two before it. **The logical shape of the statement tells you the shape of the proof.** Facing "$\forall n.\ (A(n) \wedge B(n)) \Rightarrow (C(n) \vee D(n))$", you write: let $n$ be arbitrary; assume $A(n)$ and $B(n)$; and then either prove $C(n)$, or prove $D(n)$, or assume $\neg C(n)$ and prove $D(n)$. Before you have had a single idea about the mathematics, the skeleton of the proof is already written. That is the real lesson of propositional logic for a working mathematician: it turns "I do not know how to start" into a routine.

# Valid arguments, fallacies and how the Tripos tests them
An **argument** is a list of premises $A_1, \ldots, A_n$ and a conclusion $C$. It is **valid** if the conclusion is true under every valuation that makes all the premises true; equivalently, if $(A_1 \wedge \cdots \wedge A_n) \Rightarrow C$ is a tautology. We write $A_1, \ldots, A_n \models C$ ("the premises entail $C$").

Validity is about **form**, not about whether the premises are actually true. "If the Moon is cheese then $2 + 2 = 5$; the Moon is cheese; so $2 + 2 = 5$" is a valid argument (it is modus ponens) with a false premise and a false conclusion. An argument that is valid **and** has true premises is called **sound**, and only a sound argument guarantees a true conclusion.

The four argument forms below are the ones to know cold. Two are valid and two are classic fallacies; our OCaml checker confirms each.

| Name | Premises | Conclusion | Valid? |
|---|---|---|---|
| Modus ponens | $p \Rightarrow q$, $p$ | $q$ | yes |
| Modus tollens | $p \Rightarrow q$, $\neg q$ | $\neg p$ | yes |
| Affirming the consequent | $p \Rightarrow q$, $q$ | $p$ | **no** |
| Denying the antecedent | $p \Rightarrow q$, $\neg p$ | $\neg q$ | **no** |

```ocaml
# tautology (Imp (And (Imp (p, q), Not q), Not p));;
- : bool = true
# tautology (Imp (And (Imp (p, q), q), p));;
- : bool = false
# tautology (Imp (And (Imp (p, q), Not p), Not q));;
- : bool = false
```

The witness for both fallacies is the same row: $p$ = F, $q$ = T. There both premises are true ($p \Rightarrow q$ holds vacuously, and $q$ is true, or $\neg p$ is true) but the conclusion fails. In words: "if it is raining, the ground is wet; the ground is wet; so it is raining" ignores the sprinkler. Affirming the consequent is confusing an implication with its converse; denying the antecedent is confusing it with its inverse. Both are everywhere in everyday argument, and both turn up in proofs written in a hurry: "we want $Q$; we know $P \Rightarrow Q$... and look, $Q$ implies $P$, which is true" proves nothing.

Other valid forms you will use: **hypothetical syllogism** ($p \Rightarrow q$ and $q \Rightarrow r$ give $p \Rightarrow r$, which is what lets you chain lemmas), and **disjunctive syllogism** ($p \vee q$ and $\neg p$ give $q$).

::: viz truthtable vars=p,q quiz=yes | Each column is "premises imply conclusion" for one argument form: modus ponens, modus tollens, affirming the consequent, denying the antecedent. A form is valid if its column is all T. Fill them in and find the single row that breaks the last two.
((p -> q) and p) -> q
((p -> q) and not q) -> not p
((p -> q) and q) -> p
((p -> q) and not p) -> not q
:::

## How the Tripos examines this material
Discrete Mathematics is examined in Paper 2 of Part IA. Questions on this part of the course are not usually "draw a truth table" exercises; they are statements about integers, sets or relations that you must prove or disprove, and the logic is tested through the quality of your proofs. The common types, and a method for each:

- **"Prove that ..." with an implication or iff.** Write the logical skeleton first: arbitrary variables, "Assume ...", "RTP ...", and for an iff the two labelled directions. Then unpack every definition. Then look for the algebra that repacks the definitions into the conclusion.
- **"Prove or disprove ..."** Decide first. Try small cases (a quick mental or written table of $n = 0, 1, 2, 3, \ldots$). If you find a counterexample, state it and verify it explicitly; that is a complete answer. If not, look for the reason it is true and prove it.
- **"Show that the following are equivalent"** (a list of statements). Prove a cycle of implications, $(a) \Rightarrow (b) \Rightarrow (c) \Rightarrow (a)$, which by hypothetical syllogism gives every implication between them, with fewer proofs than proving each pair both ways.
- **A statement of the form "for all $n$, either ... or ...".** Choose the cases by the remainders that make the algebra work, or assume one disjunct fails and prove the other.
- **Logic for its own sake** (more common in supervision exercises and in Part IB Logic and Proof): check an equivalence with laws or a truth table, find a DNF, decide whether an argument is valid. Name the law at each step.

The examiners reward proofs that a reader can follow line by line. Writing "Assume", "RTP", "Case 1", "Case 2", "Suppose for a contradiction" is not padding: it shows that you know which proof pattern you are using and why it is legitimate.

# Worked examples
::: example d1 | Testing a formula with a truth table
Decide whether $((p \Rightarrow q) \wedge (q \Rightarrow r)) \Rightarrow (p \Rightarrow r)$ is a tautology, and whether $(p \Rightarrow q) \Rightarrow r$ is equivalent to $p \Rightarrow (q \Rightarrow r)$.
--- solution
**First formula.** Rather than write all 8 rows, use the forbidden-row idea. The whole formula is false only if its antecedent is true and its consequent false. The consequent $p \Rightarrow r$ is false only when $p$ = T and $r$ = F. Then $p \Rightarrow q$ true forces $q$ = T, and then $q \Rightarrow r$ is T $\Rightarrow$ F, false. So the antecedent cannot be true in the only row where the consequent is false. No valuation makes the formula false: it is a **tautology** (hypothetical syllogism).

**Second pair.** Try $p$ = F, $q$ = F, $r$ = F. Then $p \Rightarrow q$ is T, so $(p \Rightarrow q) \Rightarrow r$ is T $\Rightarrow$ F = F. But $p \Rightarrow (q \Rightarrow r)$ has false antecedent, so is T. The values differ, so the formulas are **not equivalent**. (A full table shows they differ in exactly two rows, $(p, q, r)$ = (F, T, F) and (F, F, F).)

One differing row is a complete proof of non-equivalence; you do not need the whole table.
:::

::: example d2 | Simplifying with the laws
Use the laws of logic, naming each one, to show that $\neg(p \Rightarrow q) \vee (p \wedge q) \equiv p$.
--- solution
$$\begin{aligned}
\neg(p \Rightarrow q) \vee (p \wedge q) &\equiv \neg(\neg p \vee q) \vee (p \wedge q) && \text{implication} \\
&\equiv (\neg\neg p \wedge \neg q) \vee (p \wedge q) && \text{De Morgan} \\
&\equiv (p \wedge \neg q) \vee (p \wedge q) && \text{double negation} \\
&\equiv p \wedge (\neg q \vee q) && \text{distributivity (backwards)} \\
&\equiv p \wedge \top && \text{excluded middle (and commutativity)} \\
&\equiv p && \text{identity.}
\end{aligned}$$
Sense check: the formula says "either $p$ holds and $q$ fails, or $p$ holds and $q$ holds", which is just "$p$ holds". The OCaml call `equivalent (Or (Not (Imp (p, q)), And (p, q))) p` returns `true`.
:::

::: example d2 | A direct proof with a disjunction in the conclusion
Prove that for every integer $n$, $n$ is even or $8 \mid n^2 - 1$.
--- solution
Let $n$ be an arbitrary integer. We use the pattern: to prove $P \vee Q$, assume $\neg P$ and prove $Q$.

Assume $n$ is not even. RTP: $8 \mid n^2 - 1$.

Since $n$ is not even, it is odd, so $n = 2k + 1$ for some integer $k$. Then
$$n^2 - 1 = 4k^2 + 4k = 4k(k+1).$$
Now $k(k+1)$ is a product of two consecutive integers, so it is even. (Proof by cases: if $k$ is even, $k = 2j$ and $k(k+1) = 2j(k+1)$; if $k$ is odd, $k + 1 = 2j$ and $k(k+1) = 2kj$.) Write $k(k+1) = 2m$. Then $n^2 - 1 = 8m$, so $8 \mid n^2 - 1$. $\blacksquare$

The proof contains a smaller proof by cases inside it, which is normal: patterns nest. Check: $n = 7$ gives $48 = 8 \times 6$, and $n = 9$ gives $80 = 8 \times 10$.
:::

::: example d3 | Contrapositive inside contradiction: $\sqrt 3$ is irrational
Prove that $\sqrt 3$ is irrational. State clearly any lemma you use and prove it.
--- solution
**Lemma.** For every integer $n$, if $3 \mid n^2$ then $3 \mid n$.

*Proof (contrapositive).* We prove: if $3 \nmid n$ then $3 \nmid n^2$. Assume $3 \nmid n$. Then $n \equiv 1$ or $n \equiv 2 \pmod 3$, so $n = 3k + 1$ or $n = 3k + 2$ for some integer $k$.
*Case $n = 3k+1$:* $n^2 = 9k^2 + 6k + 1 = 3(3k^2 + 2k) + 1$, so $n^2 \equiv 1 \pmod 3$.
*Case $n = 3k+2$:* $n^2 = 9k^2 + 12k + 4 = 3(3k^2 + 4k + 1) + 1$, so $n^2 \equiv 1 \pmod 3$.
In both cases $3 \nmid n^2$. $\blacksquare$

**Theorem.** $\sqrt 3$ is irrational.

*Proof (contradiction).* Suppose $\sqrt 3 = p/q$ with $p, q$ integers, $q \neq 0$, in lowest terms, so $p$ and $q$ have no common factor greater than 1. Then $p^2 = 3q^2$, so $3 \mid p^2$, and by the lemma $3 \mid p$. Write $p = 3k$: then $9k^2 = 3q^2$, so $q^2 = 3k^2$, $3 \mid q^2$, and by the lemma $3 \mid q$. So 3 is a common factor of $p$ and $q$, contradicting lowest terms. Hence $\sqrt 3$ is irrational. $\blacksquare$

**Why the lemma needs three cases, not two.** The $\sqrt 2$ proof used "even or odd". For 3 we need the three remainders modulo 3, and the lemma's proof needs both non-zero remainders. A tempting wrong version of the lemma is "if $3 \mid n^2$ then $3 \mid n$, because $n^2 = n \cdot n$", which assumes the result. Note also that the lemma is false with 4 in place of 3 ($4 \mid 2^2$ but $4 \nmid 2$), which is why this method shows $\sqrt 3$ and $\sqrt 5$ irrational but would be wrongly applied to $\sqrt 4$.
:::

::: example d3 | Proving a chain of equivalences
Let $n$ be an integer. Prove that the following are equivalent: (a) $n$ is odd; (b) $n^2$ is odd; (c) $n^2 + 2n$ is odd.
--- solution
We prove the cycle (a) $\Rightarrow$ (b) $\Rightarrow$ (c) $\Rightarrow$ (a). By hypothetical syllogism this gives every implication between the three.

**(a) $\Rightarrow$ (b).** Assume $n = 2k + 1$. Then $n^2 = 2(2k^2 + 2k) + 1$, odd.

**(b) $\Rightarrow$ (c).** Assume $n^2$ is odd, $n^2 = 2m + 1$. Then $n^2 + 2n = 2m + 1 + 2n = 2(m + n) + 1$, odd.

**(c) $\Rightarrow$ (a).** Contrapositive: assume $n$ is not odd, so $n = 2k$. Then $n^2 + 2n = 4k^2 + 4k = 2(2k^2 + 2k)$, even, so not odd.

Three proofs instead of six. Notice that (c) $\Rightarrow$ (a) would be awkward directly ("$n^2 + 2n = 2m + 1$" gives nothing to work with about $n$), which is why the contrapositive is used: the hypothesis "$n$ is even" is the concrete one.
:::

::: stretch | Connectives that cannot say "not"
Let $\mathcal F$ be the set of formulas built from propositional variables using only $\wedge$, $\vee$ and $\Rightarrow$ (no $\neg$, no constants). Let $v_\top$ be the valuation that makes every variable true.

(a) Prove, by induction on the structure of formulas, that every formula in $\mathcal F$ is true under $v_\top$.

(b) Deduce that $\{\wedge, \vee, \Rightarrow\}$ is not functionally complete.

(c) Is $\{\Rightarrow, \bot\}$ functionally complete, where $\bot$ is the constant false? Justify your answer.
--- solution
**(a)** The formulas in $\mathcal F$ are defined inductively: variables, and $A \wedge B$, $A \vee B$, $A \Rightarrow B$ for $A, B$ in $\mathcal F$. So we may prove a property of all of them by **structural induction**: show it for variables, and show that if it holds for $A$ and $B$ then it holds for each compound.

*Base case.* A variable $p$ is true under $v_\top$ by definition.

*Inductive step.* Suppose $A$ and $B$ are both true under $v_\top$. Then $A \wedge B$ is T $\wedge$ T = T, $A \vee B$ is T $\vee$ T = T, and $A \Rightarrow B$ is T $\Rightarrow$ T = T. So every compound is true under $v_\top$.

By structural induction, every formula of $\mathcal F$ is true under $v_\top$. $\blacksquare$

**(b)** The formula $\neg p$ is false under $v_\top$. By (a), no formula of $\mathcal F$ is false under $v_\top$, so no formula of $\mathcal F$ is equivalent to $\neg p$. Hence $\{\wedge, \vee, \Rightarrow\}$ cannot express negation and is not functionally complete.

**(c)** Yes. Negation is expressible: $\neg A \equiv A \Rightarrow \bot$ (check: if $A$ is T, this is T $\Rightarrow$ F = F; if $A$ is F, it is vacuously T). Disjunction is then expressible as $A \vee B \equiv \neg A \Rightarrow B$, and conjunction by De Morgan, $A \wedge B \equiv \neg(\neg A \vee \neg B)$. Since $\{\neg, \wedge, \vee\}$ is complete (every truth table has a DNF), so is $\{\Rightarrow, \bot\}$.

The moral: what made $\{\wedge, \vee, \Rightarrow\}$ incomplete was not the choice of connectives but the lack of anything false to start from. This style of argument, finding a property that every formula in a restricted language has and that some truth function lacks, is the standard way to prove that something is **not** expressible, and you will see it again for regular languages with the pumping lemma.
:::

# Common mistakes
- **Negating an implication as an implication.** The negation of $P \Rightarrow Q$ is $P \wedge \neg Q$, not $P \Rightarrow \neg Q$. To refute "if $n$ is prime then $n$ is odd" you exhibit a prime that is not odd; you do not prove "if $n$ is prime then $n$ is even".
- **Proving the converse.** Asked to prove $P \Rightarrow Q$, starting from $Q$ and arriving at $P$ proves nothing (affirming the consequent). Always check which side your proof starts from.
- **Treating "or" as exclusive.** $p \vee q$ is true when both hold. A proof of $P \vee Q$ that "shows they cannot both be true" has proved the wrong thing.
- **Forgetting vacuous truth.** "Every element of the empty set is even" is true. Statements with impossible hypotheses are true, not false and not meaningless.
- **One direction of an iff.** A bi-implication needs both directions, each with its own proof. Label them.
- **Non-exhaustive cases.** In a proof by cases, the cases must cover every possibility. "Case $n > 0$, case $n < 0$" forgets $n = 0$.
- **Using what you want to prove.** Writing "$n^2$ is even, so $n$ is even, because $n^2 = n \cdot n$" assumes the lemma. Each step must follow from definitions, hypotheses or results already proved.
- **Calling a contrapositive proof a contradiction.** If you assume $P$ and $\neg Q$ and derive $\neg P$ without using $P$, you have written a contrapositive proof; present it as one.
- **Confusing $\equiv$ and $\Leftrightarrow$.** $\Leftrightarrow$ is a connective inside a formula; $A \equiv B$ is a claim about two formulas, true when $A \Leftrightarrow B$ is a tautology.

# Exam technique
- Before any algebra, write the skeleton of the proof dictated by the logical shape: arbitrary variables, "Assume", "RTP", directions, cases.
- Write every definition you use in symbols at the start ("$n$ odd means $n = 2k + 1$ for some integer $k$"). Most marks at Part IA come from unpacking and repacking definitions correctly.
- For "prove or disprove", spend a minute on small cases before committing. A clean counterexample, checked explicitly, earns full marks in two lines.
- For equivalence of formulas, a single differing row proves non-equivalence; for equivalence, either a full truth table or a chain of named laws.
- Choose contrapositive when the negated conclusion is the concrete statement; choose contradiction when the statement is negative ("there is no", "is not rational").
- End each proof by stating exactly what was required, in the words of the question.

# Board notes
- **Course:** Cambridge Computer Science Tripos Part IA, Discrete Mathematics (Michaelmas and Lent, 24 lectures), the "Proof" lectures at the start of the course. It is examined in Paper 2. In recent years it has been taught by Marcelo Fiore and Jon Sterling.
- **Natural Sciences and Mathematics students** taking Part IA CS options see the same material; the Mathematical Tripos covers similar ground in Numbers and Sets, with less emphasis on proof patterns.
- **Compared with A level:** A level proof (AQA, Edexcel, OCR) covers proof by deduction, exhaustion, counterexample and contradiction, including $\sqrt 2$ and the infinitude of primes. The Tripos adds the precise semantics of the connectives, the named proof patterns for each connective, and the expectation that every proof is laid out with its logical structure visible.
- **Compared with TMUA:** TMUA Paper 2 tests the same logic (implication, converse, contrapositive, necessary and sufficient) through multiple choice; the Tripos asks you to write the proofs.
- **Later courses:** Part IB Logic and Proof formalises all of this (natural deduction, sequent calculus, resolution, SAT); Part IA Digital Electronics uses the laws to simplify circuits.

# Connections
- **Predicate logic and quantifiers** (next lesson) adds $\forall$ and $\exists$ and their proof patterns, completing the toolkit used in every proof in the course.
- **Proof techniques: induction and strong induction** builds on the implication pattern: an inductive step is a proof of $P(k) \Rightarrow P(k+1)$.
- **Divisibility, gcd and Euclid's algorithm** and **modular arithmetic** supply most of the statements you practise proving here; the $6 \mid n$ proof foreshadows Bézout's identity.
- **Inductive definitions and structural induction**: formulas are inductively defined, and the stretch problem is a structural induction.
- **Foundations of Computer Science, datatypes and trees**: the formula type and evaluator are a direct application.
- **Digital Electronics** (Part IA): truth tables, De Morgan and normal forms are the basis of logic circuit design.

# Summary
- A proposition is true or false; formulas are built from variables with $\neg, \wedge, \vee, \Rightarrow, \Leftrightarrow$, and form trees.
- $p \Rightarrow q$ is false only when $p$ is true and $q$ false; it is equivalent to $\neg p \vee q$ and to its contrapositive $\neg q \Rightarrow \neg p$, but not to its converse. Its negation is $p \wedge \neg q$.
- A formula with $n$ variables has $2^n$ rows; there are $2^{2^n}$ truth functions of $n$ variables.
- Tautology: true in all rows. Satisfiable: true in some row. $A \equiv B$ when $A \Leftrightarrow B$ is a tautology.
- Proof patterns: prove $P \Rightarrow Q$ by assuming $P$; use it by modus ponens. Prove $P \Leftrightarrow Q$ in two directions. Prove $P \wedge Q$ in two parts. Prove $P \vee Q$ by proving one, by cases, or by assuming $\neg P$ and proving $Q$; use $P \vee Q$ by cases.
- Prove $\neg P$ by pushing the negation inwards, or by assuming $P$ and deriving a contradiction. Prove $P \Rightarrow Q$ by contrapositive when $\neg Q$ is the concrete statement.
- Valid: modus ponens, modus tollens, hypothetical and disjunctive syllogism. Invalid: affirming the consequent, denying the antecedent.

# Sources
- University of Cambridge, Department of Computer Science and Technology, Part IA Discrete Mathematics course page and syllabus (2023 to 24), and M. Fiore, *Discrete Mathematics: Proofs, Numbers and Sets* lecture notes, sections on implication, bi-implication, conjunction, disjunction, negation, contradiction and the contrapositive (the proof patterns in this lesson follow these notes).
- R. Hammack, *Book of Proof*, Chapter 2 (Logic) for the connectives, truth tables and equivalences, and Chapters 4 to 6 (direct proof, contrapositive proof, proof by contradiction).
- E. Lehman, F. T. Leighton and A. R. Meyer, *Mathematics for Computer Science* (MIT 6.042J), Chapter 1 (proofs) and Chapter 3 (logical formulas), including the discussion of SAT.
- All OCaml in this lesson was run in the OCaml 4.14.1 toplevel; every truth-table claim and number was checked by computation.

# Retrieval
Q: In which single row is $p \Rightarrow q$ false?
A: $p$ true and $q$ false.

Q: What is the negation of $p \Rightarrow q$?
A: $p \wedge \neg q$.

Q: Which of converse, inverse and contrapositive is equivalent to $p \Rightarrow q$?
A: Only the contrapositive, $\neg q \Rightarrow \neg p$.

Q: How many rows does a truth table with $n$ variables have, and how many truth functions of $n$ variables are there?
A: $2^n$ rows; $2^{2^n}$ truth functions.

Q: State De Morgan's laws.
A: $\neg(p \wedge q) \equiv \neg p \vee \neg q$ and $\neg(p \vee q) \equiv \neg p \wedge \neg q$.

Q: What is the proof pattern for proving $P \Rightarrow Q$, and for using it?
A: Prove: assume $P$, show $Q$ follows. Use: establish $P$, conclude $Q$ (modus ponens).

Q: Give two ways to prove $P \vee Q$.
A: Prove one of the disjuncts (or split into cases); or assume $\neg P$ and prove $Q$.

Q: What is the difference between proof by contrapositive and proof by contradiction?
A: Contrapositive proves $P \Rightarrow Q$ by assuming $\neg Q$ and deducing $\neg P$ (a known target). Contradiction proves $P$ by assuming $\neg P$ and deriving any contradiction.

Q: Name the two classic fallacies and the row that refutes them.
A: Affirming the consequent and denying the antecedent; both fail at $p$ = F, $q$ = T.

Q: What does it mean for an argument to be valid, and to be sound?
A: Valid: the conclusion is true in every valuation that makes all premises true. Sound: valid and the premises are actually true.

# Questions
::: q mcq d1 id=plog-01 sec=2
Which of the following is a proposition?
- [ ] $x + 1 > 5$
- [ ] Prove that 17 is prime.
- [x] Every prime greater than 2 is odd.
- [ ] Is 91 prime?
--- explanation
"Every prime greater than 2 is odd" is a statement with a definite truth value (true). $x + 1 > 5$ is a predicate: its truth depends on $x$. "Prove that ..." is a command and "Is 91 prime?" is a question; neither is true or false.
:::

::: q numeric d1 id=plog-02 sec=2 kind=detail answer=32 tol=0
How many rows does the truth table of a formula with 5 distinct propositional variables have?
--- explanation
Each variable doubles the number of valuations: $2^5 = 32$.
:::

::: q numeric d2 id=plog-03 sec=2 kind=detail answer=256 tol=0
How many different truth functions of 3 variables are there (that is, how many different possible output columns can a 3-variable truth table have)?
--- explanation
There are $2^3 = 8$ rows and each output can be T or F, giving $2^8 = 256$. In general $2^{2^n}$. A common slip is $2^3 = 8$ (rows, not functions) or $3^2$.
:::

::: q mcq d1 id=plog-04 sec=3 kind=detail
In which valuation is $p \Rightarrow q$ false?
- [ ] $p$ = F, $q$ = T
- [ ] $p$ = F, $q$ = F
- [x] $p$ = T, $q$ = F
- [ ] $p$ = T, $q$ = T
--- explanation
An implication fails only when the hypothesis is true and the conclusion false. The two rows with $p$ false are vacuously true; T, T is true because the promise is kept.
:::

::: q mcq d2 id=plog-05 sec=3
Which statement is logically equivalent to "if the program terminates then it returns 0"?
- [ ] If the program returns 0 then it terminates.
- [ ] If the program does not terminate then it does not return 0.
- [x] If the program does not return 0 then it does not terminate.
- [ ] The program terminates and returns 0.
--- explanation
The contrapositive $\neg q \Rightarrow \neg p$ is equivalent. The first option is the converse and the second is the inverse; both fail when $p$ is false and $q$ true. The last is a conjunction, which is much stronger: it asserts the program does terminate.
:::

::: q mcq d2 id=plog-06 sec=3 kind=detail
"A finite automaton accepts the string only if it ends in an accepting state." Written as an implication, this is:
- [x] accepts $\Rightarrow$ ends in an accepting state
- [ ] ends in an accepting state $\Rightarrow$ accepts
- [ ] accepts $\Leftrightarrow$ ends in an accepting state
- [ ] $\neg$accepts $\Rightarrow$ $\neg$ends in an accepting state
--- explanation
"$p$ only if $q$" means $p \Rightarrow q$: the condition after "only if" is necessary. The second option reverses it (that would be "accepts if ends in an accepting state"). The biconditional claims more than the sentence says (though for automata it happens to be true by definition, the sentence alone does not assert it). The last is the inverse.
:::

::: q mcq d2 id=plog-07 sec=3
What is the negation of "if $n$ is prime then $n$ is odd"?
- [ ] If $n$ is prime then $n$ is even.
- [ ] If $n$ is not prime then $n$ is not odd.
- [x] $n$ is prime and $n$ is not odd.
- [ ] $n$ is not prime or $n$ is odd.
--- explanation
$\neg(p \Rightarrow q) \equiv p \wedge \neg q$. The first option is the commonest mistake: an implication is not negated by negating its conclusion. The second is the inverse. The last option is $\neg p \vee q$, which is equivalent to the original statement, not its negation.
:::

::: q mcq d2 id=plog-08 sec=4
Which of these is **not** a tautology?
- [ ] $p \vee \neg p$
- [ ] $p \Rightarrow (q \Rightarrow p)$
- [ ] $((p \Rightarrow q) \Rightarrow p) \Rightarrow p$
- [x] $(p \Rightarrow q) \Rightarrow (q \Rightarrow p)$
--- explanation
With $p$ = F, $q$ = T, $p \Rightarrow q$ is T and $q \Rightarrow p$ is F, so the last formula is T $\Rightarrow$ F = F. The others are tautologies: excluded middle; $p \Rightarrow (q \Rightarrow p)$, shown with laws in the lesson; and Peirce's law, confirmed by the OCaml checker.
:::

::: q mcq d2 id=plog-09 sec=4 kind=detail
Which formula is equivalent to $(p \vee q) \Rightarrow r$?
- [x] $(p \Rightarrow r) \wedge (q \Rightarrow r)$
- [ ] $(p \Rightarrow r) \vee (q \Rightarrow r)$
- [ ] $p \vee (q \Rightarrow r)$
- [ ] $(p \wedge q) \Rightarrow r$
--- explanation
This is the cases law: an "or" in the hypothesis becomes "and" of implications. The second option is weaker: with $p$ = T, $q$ = F, $r$ = F it is true (because $q \Rightarrow r$ is vacuously true) but the original is false. The third, $p \vee (q \Rightarrow r)$, is true whenever $p$ is true, so it is also T at that valuation. The last asks for both $p$ and $q$ before concluding $r$, which is weaker again: it too is T there, because $p \wedge q$ is false.
:::

::: q numeric d2 id=plog-10 sec=4 answer=2 tol=0
In how many of the 8 valuations of $p, q, r$ do $(p \Rightarrow q) \Rightarrow r$ and $p \Rightarrow (q \Rightarrow r)$ take different truth values?
--- explanation
They differ exactly when $p$ = F and $r$ = F: then the first is T $\Rightarrow$ F = F and the second is vacuously T. That is two rows, $q$ = T and $q$ = F. In every other row they agree.
:::

::: q mcq d1 id=plog-11 sec=4 kind=detail
What is the difference between $A \equiv B$ and $A \Leftrightarrow B$?
- [ ] There is none; they are two notations for the same connective.
- [x] $A \Leftrightarrow B$ is a formula; $A \equiv B$ is the claim that $A \Leftrightarrow B$ is a tautology.
- [ ] $A \equiv B$ is a formula; $A \Leftrightarrow B$ is the claim that it is a tautology.
- [ ] $A \equiv B$ means $A$ and $B$ have the same variables.
--- explanation
$\Leftrightarrow$ is a connective and $A \Leftrightarrow B$ may be true under some valuations and false under others. $A \equiv B$ is a statement in the metalanguage: the two formulas agree under every valuation.
:::

::: q mcq d2 id=plog-12 sec=5 kind=detail
In the OCaml checker, `envs` is defined with base case `envs [] = [[]]`. What would happen if the base case were `envs [] = []`?
- [ ] Nothing changes, because the empty list is ignored by `List.map`.
- [ ] `envs` would loop forever.
- [x] `envs` would return the empty list for every input, so `tautology` would return `true` for every formula.
- [ ] It would fail to type-check.
--- explanation
With no valuations at the base, each recursive step maps over an empty list and appends two empty lists, so every result is `[]`. `List.for_all` over an empty list returns `true`, so every formula would be declared a tautology (and `satisfiable` would always be false). It still type-checks: `[]` has type `'a list`, which fits.
:::

::: q mcq d2 id=plog-13 sec=5
The evaluator computes `Imp (a, b)` as `not (eval env a) || eval env b`. Which alternative line is also correct?
- [ ] `eval env a && eval env b`
- [x] `if eval env a then eval env b else true`
- [ ] `if eval env b then true else eval env a`
- [ ] `eval env a = eval env b`
--- explanation
If $a$ is true the implication has the value of $b$; if $a$ is false it is vacuously true. The first option is conjunction. The third returns $a$ when $b$ is false, which gives T when $a$ = T, $b$ = F: wrong (it computes $b \vee a$). The last is bi-implication.
:::

::: q mcq d2 id=plog-14 sec=6 kind=detail
A student proves "if $m + n$ is even then $m$ and $n$ have the same parity" by starting with "Assume $m$ and $n$ have the same parity" and deducing that $m + n$ is even. What has the student proved?
- [ ] The required statement.
- [x] Its converse, which does not establish the required statement.
- [ ] Its contrapositive, which is equivalent.
- [ ] Its negation.
--- explanation
The proof assumed the conclusion and derived the hypothesis, so it proves $q \Rightarrow p$, the converse. The contrapositive would assume "$m$ and $n$ have different parity" and deduce "$m + n$ is odd". (The statement is in fact true, and so is its converse, but each needs its own proof.)
:::

::: q written d2 id=plog-15 sec=6 marks=5
Let $a$, $b$, $n$ be integers. Prove that if $n \mid a$ and $n \mid b$ then $n \mid (3a - 5b)$. Then prove that for every integer $n$, $n \equiv 1 \pmod 4$ implies $n^2 \equiv 1 \pmod 8$. State the proof pattern you use at the start of each proof.
--- markscheme
- B1 States the pattern: assume the hypotheses, show the conclusion follows.
- M1 Unpacks the definition: $a = nk$, $b = nl$ for integers $k, l$.
- A1 $3a - 5b = n(3k - 5l)$ with $3k - 5l$ an integer, so $n \mid 3a - 5b$.
- M1 Second part: assumes $n \equiv 1 \pmod 4$, writes $n = 4k + 1$.
- A1 $n^2 - 1 = 16k^2 + 8k = 8(2k^2 + k)$, so $n^2 \equiv 1 \pmod 8$.
--- model
**First part.** To prove an implication, assume the hypothesis and deduce the conclusion. Assume $n \mid a$ and $n \mid b$; RTP $n \mid 3a - 5b$. By definition $a = nk$ and $b = nl$ for some integers $k, l$. Then $3a - 5b = 3nk - 5nl = n(3k - 5l)$, and $3k - 5l$ is an integer, so $n \mid 3a - 5b$. $\blacksquare$

**Second part.** Let $n$ be an arbitrary integer and assume $n \equiv 1 \pmod 4$; RTP $n^2 \equiv 1 \pmod 8$. Then $4 \mid n - 1$, so $n = 4k + 1$ for some integer $k$, and $n^2 - 1 = 16k^2 + 8k = 8(2k^2 + k)$. Hence $8 \mid n^2 - 1$, that is, $n^2 \equiv 1 \pmod 8$. $\blacksquare$
--- explanation
Both are direct proofs: unpack the definitions of divisibility and congruence, compute, repack. Writing the definition explicitly earns the method mark.
:::

::: q mcq d2 id=plog-16 sec=7
To prove "for every integer $n$, $n^2 \equiv 0$ or $1 \pmod 3$", which choice of cases is the most useful?
- [ ] $n$ even or $n$ odd
- [ ] $n > 0$, $n = 0$ or $n < 0$
- [x] $n = 3k$, $n = 3k + 1$ or $n = 3k + 2$
- [ ] $n$ prime or $n$ composite
--- explanation
The statement is about remainders modulo 3, so split by the remainder of $n$ modulo 3: $(3k)^2 = 3(3k^2)$, while $(3k+1)^2$ and $(3k+2)^2$ are both $1$ more than a multiple of 3. Parity tells you nothing modulo 3; the sign split gives no algebra to work with; and "prime or composite" misses 0, 1 and negative numbers.
:::

::: q mcq d2 id=plog-17 sec=7 kind=detail
Which law of logic justifies proof by cases (using $P \vee Q$ to prove $R$)?
- [ ] $(P \wedge Q) \Rightarrow R \equiv P \Rightarrow (Q \Rightarrow R)$
- [x] $(P \vee Q) \Rightarrow R \equiv (P \Rightarrow R) \wedge (Q \Rightarrow R)$
- [ ] $P \vee Q \equiv \neg P \Rightarrow Q$
- [ ] $\neg(P \vee Q) \equiv \neg P \wedge \neg Q$
--- explanation
Proving $R$ from each case separately establishes $(P \Rightarrow R) \wedge (Q \Rightarrow R)$, which is equivalent to $(P \vee Q) \Rightarrow R$. The first is currying (used for conjunctive hypotheses). The third justifies the "assume $\neg P$, prove $Q$" pattern for **proving** a disjunction. The last is De Morgan.
:::

::: q written d2 id=plog-18 sec=7 marks=4
Prove that the sum of two square numbers is never congruent to 3 modulo 4. Hence show that 2023 is not a sum of two squares of integers.
--- markscheme
- M1 Uses (or proves) that every square is $\equiv 0$ or $1 \pmod 4$, by cases on parity.
- A1 Concludes $x^2 + y^2 \equiv 0, 1$ or $2 \pmod 4$, never 3.
- B1 Computes $2023 = 4 \times 505 + 3$, so $2023 \equiv 3 \pmod 4$.
- A1 Concludes 2023 is not a sum of two squares, citing the result.
--- model
For any integer $n$: if $n = 2k$ then $n^2 = 4k^2 \equiv 0 \pmod 4$; if $n = 2k + 1$ then $n^2 = 4(k^2 + k) + 1 \equiv 1 \pmod 4$. So every square is $\equiv 0$ or $1 \pmod 4$. For integers $x, y$, the sum $x^2 + y^2$ is therefore $\equiv 0 + 0$, $0 + 1$, $1 + 0$ or $1 + 1$, that is $0$, $1$ or $2 \pmod 4$. It is never $\equiv 3$.

Since $2023 = 4 \times 505 + 3$, we have $2023 \equiv 3 \pmod 4$, so 2023 is not a sum of two squares. $\blacksquare$
--- explanation
The proof uses a disjunction (each square is 0 or 1) by cases, twice. The "hence" is modus tollens: if 2023 were a sum of two squares it would not be $\equiv 3$, but it is.
:::

::: q mcq d2 id=plog-19 sec=8 kind=detail
Which statement correctly describes proof by contrapositive?
- [ ] To prove $P$, assume $\neg P$ and derive any contradiction.
- [x] To prove $P \Rightarrow Q$, assume $\neg Q$ and deduce $\neg P$.
- [ ] To prove $P \Rightarrow Q$, assume $Q$ and deduce $P$.
- [ ] To prove $P \Rightarrow Q$, assume $\neg P$ and deduce $\neg Q$.
--- explanation
The contrapositive $\neg Q \Rightarrow \neg P$ is equivalent to $P \Rightarrow Q$. The first option is proof by contradiction. The third proves the converse and the last proves the inverse; neither is equivalent to the original.
:::

::: q mcq d3 id=plog-20 sec=8
A student proves "if $n^2$ is odd then $n$ is odd" as follows: "Suppose for a contradiction that $n^2$ is odd and $n$ is even. Then $n = 2k$, so $n^2 = 4k^2$ is even. Contradiction." Which comment is most accurate?
- [ ] The proof is invalid because it assumes the conclusion.
- [ ] The proof is invalid because a contradiction proof must assume only $\neg P$.
- [x] The proof is valid, but it is really a contrapositive proof: the hypothesis "$n^2$ is odd" is only used at the very end to clash with "$n^2$ is even".
- [ ] The proof is valid and could not be written any other way.
--- explanation
Assuming $P \wedge \neg Q$ to prove $P \Rightarrow Q$ by contradiction is legitimate. But the argument derives $\neg P$ ($n^2$ even) from $\neg Q$ alone, which is exactly a proof of the contrapositive "if $n$ is even then $n^2$ is even". Writing it as a contrapositive is clearer. It does not assume the conclusion.
:::

::: q written d3 id=plog-21 sec=8 marks=6
Prove that $\sqrt 6$ is irrational. You may use without proof that if a prime $p$ divides $ab$ then $p \mid a$ or $p \mid b$.
--- markscheme
- B1 Sets up a proof by contradiction: $\sqrt 6 = a/b$ in lowest terms, $b \ne 0$.
- M1 Derives $a^2 = 6b^2$, so $2 \mid a^2$.
- A1 Uses the given fact with $p = 2$ to get $2 \mid a$ (the two cases coincide since $a^2 = a \cdot a$).
- M1 Substitutes $a = 2k$: $4k^2 = 6b^2$, so $2k^2 = 3b^2$.
- A1 Deduces $2 \mid 3b^2$, hence (2 does not divide 3) $2 \mid b^2$ and $2 \mid b$.
- A1 Contradiction with lowest terms; concludes $\sqrt 6$ is irrational.
--- model
Suppose for a contradiction that $\sqrt 6$ is rational: $\sqrt 6 = a/b$ with $a, b$ integers, $b \ne 0$, in lowest terms. Then $a^2 = 6b^2 = 2(3b^2)$, so $2 \mid a \cdot a$. By the given fact, $2 \mid a$ or $2 \mid a$, so $2 \mid a$; write $a = 2k$. Then $4k^2 = 6b^2$, so $2k^2 = 3b^2$ and $2 \mid 3 \cdot b^2$. By the given fact, $2 \mid 3$ or $2 \mid b^2$; since $2 \nmid 3$, $2 \mid b^2 = b \cdot b$, and so $2 \mid b$. Now 2 divides both $a$ and $b$, contradicting lowest terms. Hence $\sqrt 6$ is irrational. $\blacksquare$
--- explanation
The disjunction "$p \mid a$ or $p \mid b$" is used twice: once when both cases are the same, once when one case is impossible (disjunctive syllogism). A shortcut argument "$\sqrt 6 = \sqrt 2 \sqrt 3$, a product of irrationals" is invalid: $\sqrt 2 \cdot \sqrt 2 = 2$ is rational.
:::

::: q mcq d2 id=plog-22 sec=9 kind=detail
"If the code compiles, the tests run. The tests ran. Therefore the code compiles." This argument is:
- [ ] valid, by modus ponens
- [ ] valid, by modus tollens
- [x] invalid: affirming the consequent
- [ ] invalid: denying the antecedent
--- explanation
The form is $p \Rightarrow q$, $q$, therefore $p$: affirming the consequent. It fails at $p$ = F, $q$ = T (the tests might be run some other way). Modus ponens would need the premise $p$; modus tollens would need $\neg q$ and conclude $\neg p$. Denying the antecedent has premise $\neg p$.
:::

::: q mcq d2 id=plog-23 sec=9
Which statement about validity is true?
- [ ] A valid argument always has a true conclusion.
- [ ] An argument with true premises and a true conclusion is valid.
- [x] A valid argument with true premises has a true conclusion.
- [ ] An argument with a false conclusion is invalid.
--- explanation
Validity means the form guarantees the conclusion whenever the premises are true. So a valid argument with true premises (a sound argument) has a true conclusion. A valid argument with a false premise can have a false conclusion (option 1 and 4 fail). True premises and true conclusion do not make an argument valid: "7 is odd, so 7 is prime" has both true but an invalid form (option 2).
:::

::: q written d3 id=plog-24 sec=9 marks=5
Let $a$ and $b$ be integers. Prove that the following are equivalent, using as few implications as possible: (i) $a - b$ is even; (ii) $a + b$ is even; (iii) $a + 3b$ is even. Explain why your set of implications suffices.
--- markscheme
- B1 Chooses a cycle such as (i) $\Rightarrow$ (ii) $\Rightarrow$ (iii) $\Rightarrow$ (i) and explains that the cycle gives every implication by hypothetical syllogism.
- B1 (i) $\Rightarrow$ (ii): $a + b = (a - b) + 2b$.
- B1 (ii) $\Rightarrow$ (iii): $a + 3b = (a + b) + 2b$.
- B1 (iii) $\Rightarrow$ (i): $a - b = (a + 3b) - 4b$.
- B1 Each step concludes evenness correctly from "even plus even is even" (or by writing the sum as $2 \times$ integer).
--- model
We prove (i) $\Rightarrow$ (ii) $\Rightarrow$ (iii) $\Rightarrow$ (i). This suffices because implication chains: from (i) $\Rightarrow$ (ii) and (ii) $\Rightarrow$ (iii) we get (i) $\Rightarrow$ (iii), and similarly every statement implies every other.

(i) $\Rightarrow$ (ii): assume $a - b = 2k$. Then $a + b = (a - b) + 2b = 2(k + b)$, even.
(ii) $\Rightarrow$ (iii): assume $a + b = 2k$. Then $a + 3b = (a + b) + 2b = 2(k + b)$, even.
(iii) $\Rightarrow$ (i): assume $a + 3b = 2k$. Then $a - b = (a + 3b) - 4b = 2(k - 2b)$, even. $\blacksquare$
--- explanation
Three implications rather than six. Each one adds or subtracts an even number, which preserves parity.
:::

::: q mcq d1 id=plog-25 sec=1
Why does the Discrete Mathematics course teach a proof pattern for each logical connective?
- [ ] Because examiners require a fixed house style regardless of content.
- [x] Because the logical shape of a statement determines the shape of its proof, so each connective comes with a way to prove it and a way to use it.
- [ ] Because truth tables cannot be used for any statement about integers.
- [ ] Because every theorem is a tautology of propositional logic.
--- explanation
The patterns give the skeleton of a proof before any mathematical idea is needed. Truth tables do apply to the connectives but cannot by themselves prove statements whose truth depends on facts about integers, and such statements are not tautologies.
:::
