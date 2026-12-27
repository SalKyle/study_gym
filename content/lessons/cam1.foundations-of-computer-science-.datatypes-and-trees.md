---
id: cam1.foundations-of-computer-science-.datatypes-and-trees
title: Datatypes and trees
version: 1
updated: 2026-12-27
minutes: 120
---
# Objectives
- Declare your own datatypes in OCaml: enumerations, constructors carrying data, and polymorphic and recursive types such as `'a option`, `'a tree` and an expression type.
- Write functions over datatypes by pattern matching, and use the compiler's exhaustiveness and redundancy warnings to catch missing or dead cases.
- Declare, raise and handle exceptions with `exception`, `raise` and `try … with`, and use them for backtracking search; compare exceptions with `option` results.
- Define binary trees, compute their size, depth and number of leaves, and prove properties such as $\text{leaves}(t) = \text{count}(t) + 1$ and $\text{count}(t) \le 2^{\text{depth}(t)} - 1$ by structural induction.
- Traverse trees in preorder, inorder and postorder, explain why the obvious versions are quadratic in the worst case, and write linear accumulator versions.
- Implement dictionaries as association lists and as binary search trees, explain path copying and sharing in a functional update, and explain why unbalanced trees lose the $O(\log n)$ guarantee.
- Implement functional arrays as Braun trees, and explain why subscripting and updating cost $O(\log n)$.

# Prerequisites
- Expressions, types and recursion in OCaml (the first lesson in this track): `let`, `let rec`, currying, type inference.
- Lists and pattern matching: `[]`, `::`, `match`, `function`, the wildcard `_`, and structural induction on lists.
- Complexity and big O of recursive functions: counting steps and solving simple recurrences such as $T(n) = T(n-1) + n$.
- Sorting in functional style is helpful but not essential: treesort, met here, is a cousin of quicksort.

# Why datatypes and trees come next
So far every value you have built in OCaml has come from a type the language gave you: integers, floats, strings, tuples and lists. Real programs model things the language designers never imagined: vehicles in a fleet, cards in a game, arithmetic expressions in a calculator, entries in a phone book. Lecture 6 of Cambridge's Foundations of Computer Science course, "Datatypes and trees", is where you start to define types of your own, and Lecture 7, "Dictionaries and functional arrays", puts them to work. This lesson covers both.

The big idea fits in a sentence: **a datatype lists the different shapes a value can have, and pattern matching takes a value apart according to its shape.** You have already seen this with lists. A list is either empty, `[]`, or an element followed by a list, `x :: xs`, and every list function has one case for each shape. Lists are in fact a datatype that happens to be built in, with special syntax. Once you can declare your own datatypes, lists stop being special, and you can define trees, which are like lists that branch.

Trees matter for three reasons that run through the rest of the Tripos.

- **They make search fast.** A list of a million entries needs up to a million comparisons to search. A well-shaped tree holding the same entries needs about 20, because $2^{20} = 1{,}048{,}576$. Binary search trees, heaps, B-trees in databases and tries in network routers are all trees for this reason.
- **They represent structure.** Programs themselves are trees: a compiler turns `2 + x * 3` into a tree whose root is `+`. File systems, HTML documents and decision procedures are trees. You will meet these in Compiler Construction, Databases and Logic and Proof.
- **They are the natural home of structural induction.** Every function on a tree has a case for the empty tree and a case for a node with two subtrees, and every proof about trees has a base case and an inductive step with two hypotheses. Discrete Mathematics treats this formally later in the year; here you will use it straight away.

Alongside datatypes, Lecture 6 introduces **exceptions**, OCaml's way of signalling that a computation cannot produce an answer, and of recovering from that. Exceptions turn out to be the neatest way to write backtracking search, and they are how dictionaries report a missing key.

Pause and predict: a list function has two cases, one for `[]` and one for `x :: xs`. How many cases do you expect a function on binary trees to need, and how many recursive calls will the second case usually make?

# Enumerated types and constructors
The simplest datatype is a list of names. Here is the example the Cambridge notes start with:

```ocaml
# type vehicle = Bike | Motorbike | Car | Lorry;;
type vehicle = Bike | Motorbike | Car | Lorry
```

This declares a new type `vehicle` with exactly four values. `Bike`, `Motorbike`, `Car` and `Lorry` are called **constructors**. Constructor names must begin with a capital letter, which is how OCaml tells them apart from variables in a pattern. The vertical bars are read "or": a vehicle is a bike, or a motorbike, or a car, or a lorry.

Why not just use integers, say 1 for a bike and 4 for a lorry? Because then nothing stops you writing 7, or passing a vehicle code where a number of passengers was expected, or mixing up 3 and 4. With a datatype, the type checker knows that a `vehicle` can only be one of these four values, and that a `vehicle` is not an `int`. Misspellings are caught at compile time (`Lory` is an unknown constructor), and so are mix-ups.

Functions on an enumerated type are written by pattern matching, one case per constructor:

```ocaml
# let wheels = function
    | Bike -> 2
    | Motorbike -> 2
    | Car -> 4
    | Lorry -> 18;;
val wheels : vehicle -> int = <fun>
# wheels Car;;
- : int = 4
# [Bike; Lorry; Car];;
- : vehicle list = [Bike; Lorry; Car]
```

OCaml inferred the type `vehicle -> int` from the constructors in the patterns. Values of the new type can go anywhere values can go: in lists, tuples, function arguments and results.

**The exhaustiveness check.** Suppose you forget a case:

```ocaml
# let wheels2 = function
    | Bike -> 2
    | Motorbike -> 2
    | Car -> 4;;
Warning 8 [partial-match]: this pattern-matching is not exhaustive.
Here is an example of a case that is not matched:
Lorry
val wheels2 : vehicle -> int = <fun>
```

This is one of the most valuable things a compiler can do for you. If, a year later, someone adds a `Tricycle` constructor to `vehicle`, every function that matches on vehicles without a catch-all case is flagged at once, so nobody has to hunt for the places that need changing. If you ignore the warning and call `wheels2 Lorry`, the program raises the exception `Match_failure` at run time. Treat warning 8 as an error.

There is a matching **redundancy check**: a case that can never be reached, because earlier cases already cover everything it would match, gets Warning 11, "this match case is unused". Patterns are tried from top to bottom, so a catch-all `_` placed first makes every later case dead.

**Several constructors can share a right-hand side.** An "or-pattern" saves repetition:

```ocaml
# type day = Mon | Tue | Wed | Thu | Fri | Sat | Sun;;
type day = Mon | Tue | Wed | Thu | Fri | Sat | Sun
# let weekend = function Sat | Sun -> true | _ -> false;;
val weekend : day -> bool = <fun>
# weekend Sun;;
- : bool = true
```

Constructors of an enumeration can be compared with `=`, `<` and `compare`; OCaml orders them by their position in the declaration, so `Mon < Tue` is `true`. That is convenient but easy to rely on by accident, because reordering the declaration silently changes every comparison.

# Constructors with data, polymorphism and recursion
Enumerations are only the start. A constructor can **carry data**, written with `of`:

```ocaml
# type vehicle = Bike | Motorbike of int | Car of bool | Lorry of int;;
type vehicle = Bike | Motorbike of int | Car of bool | Lorry of int
```

In the Cambridge example, a `Motorbike` carries its engine size in cc, a `Car` carries a boolean that is `true` for a Reliant Robin (a three-wheeler), and a `Lorry` carries its number of wheels. A `Bike` carries nothing. The pattern for a constructor with data names the data, or discards it with `_`:

```ocaml
# let wheels = function
    | Bike -> 2
    | Motorbike _ -> 2
    | Car robin -> if robin then 3 else 4
    | Lorry w -> w;;
val wheels : vehicle -> int = <fun>
# let fleet = [Bike; Motorbike 125; Car true; Car false; Lorry 18];;
val fleet : vehicle list =
  [Bike; Motorbike 125; Car true; Car false; Lorry 18]
# List.map wheels fleet;;
- : int list = [2; 2; 3; 4; 18]
# Motorbike 125 = Lorry 125;;
- : bool = false
```

Notice two things. First, one list holds vehicles of every kind, because they all have the single type `vehicle`. In Java you would reach for a class hierarchy to do this; in OCaml a datatype with several constructors does it in one line. Second, `Motorbike 125` and `Lorry 125` carry the same integer but are different values, because **the constructor is part of the value**. A value of a datatype is a tag (which constructor) together with the data that constructor carries.

This is why types like these are called **sum types** or **variants**: the set of vehicles is the disjoint union (the "sum") of the bikes, the motorbikes (one per engine size), the cars (two kinds) and the lorries. A tuple type like `int * bool` is a **product type**: it holds an `int` and a `bool`. Datatypes whose constructors carry tuples combine the two, which is why the whole family is called **algebraic datatypes**.

**Constructors are not functions.** You might expect `Some` to be a function of type `'a -> 'a option` that you can pass to `List.map`. In OCaml it is not:

```text
# List.map Some [1; 2];;
Error: This expression should not be a constructor, the expected type is
       'a -> 'b
```

Wrap it in an anonymous function instead: `List.map (fun x -> Some x) [1; 2]` gives `[Some 1; Some 2]`. (Standard ML and Haskell do treat constructors as functions; OCaml's choice is a quirk worth remembering.)

**Polymorphic datatypes.** A datatype can take a type parameter. The most useful one is built into OCaml:

```ocaml
type 'a option = None | Some of 'a
```

A value of type `int option` is either `None` or `Some n` for an integer `n`. It is the standard way to write a function that might not have an answer:

```ocaml
# let safe_div a b = if b = 0 then None else Some (a / b);;
val safe_div : int -> int -> int option = <fun>
# safe_div 17 5;;
- : int option = Some 3
# safe_div 17 0;;
- : int option = None
# let rec find p = function
    | [] -> None
    | x :: xs -> if p x then Some x else find p xs;;
val find : ('a -> bool) -> 'a list -> 'a option = <fun>
# find (fun x -> x > 10) [3; 14; 9; 27];;
- : int option = Some 14
```

The type `int option` is honest documentation: a caller cannot use the result as an `int` without first matching on it and deciding what to do with `None`. Compare languages where any object might be `null`: there, the type does not warn you, and the mistake shows up only when the program crashes. The inventor of the null reference, Tony Hoare (for many years a professor at Oxford, and later a researcher at Microsoft Research in Cambridge), later called it his "billion-dollar mistake".

The value `None` on its own has type `'a option`: it is a polymorphic value, just as `[]` has type `'a list`.

**Recursive datatypes.** A constructor may carry a value of the type being defined. That is how lists work, and you can define them yourself:

```ocaml
# type 'a mylist = Nil | Cons of 'a * 'a mylist;;
type 'a mylist = Nil | Cons of 'a * 'a mylist
# Cons (1, Cons (2, Nil));;
- : int mylist = Cons (1, Cons (2, Nil))
```

This is exactly OCaml's `'a list` with `[]` renamed `Nil` and `::` renamed `Cons`. The built-in version merely has nicer syntax. Recursion in a type means values can be arbitrarily large, and functions on the type are naturally recursive, with one recursive call for each recursive component.

Here is a recursive type that is not a list, for arithmetic expressions:

```ocaml
# type expr =
    | Num of float
    | Var of string
    | Neg of expr
    | Add of expr * expr
    | Mul of expr * expr;;
# let e = Add (Num 2.0, Mul (Var "x", Num 3.0));;
val e : expr = Add (Num 2., Mul (Var "x", Num 3.))
```

The value `e` represents $2 + x \times 3$. It is a tree: `Add` at the root, with `Num 2.0` on the left and `Mul (Var "x", Num 3.0)` on the right. Notice that brackets and precedence have disappeared: the shape of the tree says that the multiplication happens first. This is called **abstract syntax**, and it is what every compiler and interpreter works on. A worked example below writes an evaluator for it.

Pause and predict: `Neg` and `Add` both carry expressions. How many recursive calls will an evaluator make for a `Neg` node, and how many for an `Add` node?

# Exceptions
Some computations have no sensible answer: the head of an empty list, division by zero, looking up a key that is not in a dictionary. OCaml's built-in functions respond by **raising an exception**:

```ocaml
# List.hd [];;
Exception: Failure "hd".
# 1 / 0;;
Exception: Division_by_zero.
# List.assoc "pear" [("apple", 1); ("fig", 2)];;
Exception: Not_found.
```

An exception abandons the current computation. Unless something catches it, it travels all the way out and the toplevel reports it.

**Declaring and raising.** You declare your own exceptions with `exception`. Like constructors, their names start with a capital letter, and they may carry data:

```ocaml
# exception Change;;
exception Change
# exception Bad_amount of int;;
exception Bad_amount of int
# raise (Bad_amount (-3));;
Exception: Bad_amount (-3).
```

In fact exceptions **are** constructors, of a special built-in type `exn`. The declaration `exception Bad_amount of int` adds a new constructor to `exn`. That is unusual (ordinary datatypes are closed once declared, but `exn` can be extended anywhere in a program), and it is what lets a handler pattern-match on exceptions.

What is the type of `raise E`? It never returns a value, so it can safely be given any type at all:

```ocaml
# exception Oops;;
# let fail () = raise Oops;;
val fail : unit -> 'a = <fun>
```

The result type `'a` is how OCaml says "this can stand where a value of any type is expected". That is why you can write `if n < 0 then raise Oops else n * 2`: the `then` branch has type `'a`, which unifies with the `int` of the `else` branch. The library function `failwith "message"` is shorthand for `raise (Failure "message")`.

**Handling.** The expression `try e with p1 -> e1 | p2 -> e2` evaluates `e`. If `e` returns a value, that is the value of the whole expression. If `e` raises an exception that matches one of the patterns, the corresponding handler is evaluated instead. If the exception matches no pattern, it carries on outwards.

```ocaml
# try 10 / 0 with Division_by_zero -> -1;;
- : int = -1
# let lookup_or_zero k l = try List.assoc k l with Not_found -> 0;;
val lookup_or_zero : 'a -> ('a * int) list -> int = <fun>
# lookup_or_zero "pear" [("apple", 1); ("fig", 2)];;
- : int = 0
```

Both `e` and every handler must have the same type, because the whole `try` is an expression with one type.

The handler that catches an exception is chosen **at run time**: it is the most recently entered `try` whose patterns match. The `raise` may be in a function many calls away from the `try` that handles it. That is what makes exceptions powerful (an error deep inside a computation can be dealt with at the level that knows what to do about it) and also what makes them dangerous (nothing in a function's type tells you which exceptions it can raise).

**Backtracking with exceptions.** Recall the problem of making change from Lecture 4: given a list of coin values, largest first, find coins that add up to an amount. The greedy approach, always take the largest coin that fits, fails for some coin systems. With exceptions, a function can make a choice, try to finish the job, and if that fails, undo the choice and try the next option. Here is the version from the Cambridge notes:

```ocaml
# exception Change;;
# let rec change till amt =
    match till, amt with
    | _, 0 -> []
    | [], _ -> raise Change
    | c :: till, amt ->
        if amt < 0 then raise Change
        else try c :: change (c :: till) (amt - c)
             with Change -> change till amt;;
val change : int list -> int -> int list = <fun>
# change [5; 2] 6;;
- : int list = [2; 2; 2]
# change [10; 7; 5] 14;;
- : int list = [7; 7]
# change [5; 2] 3;;
Exception: Change.
```

Read the last case slowly. It tries to use coin `c` (keeping `c` available for reuse, since `c :: till` is passed on) and make change for the rest. If that attempt raises `Change`, anywhere down the line, the handler abandons it and makes change without coin `c` at all.

::: viz steps | The backtracking trace of `change [5; 2] 6`. Press Next and watch each failed choice raise `Change`, which is caught by the most recent `try`, so the search backs up one decision and tries the next coin. Notice that a raised exception throws away the pending `5 ::` that was waiting for an answer.
$$\texttt{change [5; 2] 6}$$
Amount 6 is positive, so try the largest coin: `5 :: change [5; 2] 1`, inside a `try` that will catch `Change`.
--- step
$$\texttt{5 :: change [5; 2] 1}$$
Try 5 again: `5 :: change [5; 2] (-4)`. The amount is now negative, so this call raises `Change`.
--- step
$$\texttt{5 :: (handler: change [2] 1)}$$
The innermost `try` catches it and retries amount 1 **without** the coin 5. Now try 2: `2 :: change [2] (-1)` raises `Change` again; its handler tries `change [] 1`, which also raises `Change` (no coins left).
--- step
$$\texttt{change [5; 2] 1 has failed}$$
Every option for amount 1 has failed, so `Change` escapes from `change [5; 2] 1` and reaches the outermost `try`. The pending `5 ::` is discarded: using a 5 for amount 6 was a dead end.
--- step
$$\texttt{change [2] 6} \to \texttt{2 :: change [2] 4} \to \texttt{2 :: 2 :: change [2] 2}$$
The outer handler makes change for 6 without fives. Twos fit three times.
--- step
$$\texttt{2 :: 2 :: 2 :: change [2] 0} \to \texttt{[2; 2; 2]}$$
Amount 0 is the base case and returns `[]`. No exception escapes, so the result is `[2; 2; 2]`.
:::

The second example shows why this is better than greed: for 14 with coins 10, 7 and 5, greed takes 10 and is then stuck on 4. Backtracking discovers the dead end, undoes the 10 and finds `[7; 7]`. The third example shows the honest outcome when no answer exists: `Change` escapes to the top.

**Exceptions or options?** Both express "no answer". The difference is who is forced to deal with it.

- An `option` result appears in the type, so every caller **must** match on `None` and `Some`. That is safe and explicit, but it can make code verbose when the failure is rare, and it has to be threaded through every intermediate function.
- An exception is invisible in the type. Intermediate code can ignore it completely, and only the place that knows how to recover needs a handler. That keeps code short (the backtracking above would be clumsy with options), but a forgotten handler means a crash.

A sound rule of thumb: use `option` when "no answer" is an ordinary outcome the caller should always think about (searching a list), and exceptions for genuinely exceptional situations or for control flow such as backtracking. OCaml's library often provides both, for example `List.assoc`, which raises `Not_found`, and `List.assoc_opt`, which returns an option.

# Binary trees and their properties
A **binary tree** is either empty, or a node holding a label and two subtrees. In OCaml, following the Cambridge notes:

```ocaml
# type 'a tree = Lf | Br of 'a * 'a tree * 'a tree;;
type 'a tree = Lf | Br of 'a * 'a tree * 'a tree
```

`Lf` ("leaf") is the empty tree and carries no label. `Br (v, t1, t2)` ("branch") is a node with label `v`, left subtree `t1` and right subtree `t2`. The type is polymorphic, so there are `int tree`s, `string tree`s and even `(string * int) tree`s, but all the labels in one tree have the same type: `Br (1, Lf, Br ("a", Lf, Lf))` is a type error.

In this representation the labels live in the branch nodes, and the leaves are empty markers at the bottom. Some books put labels in the leaves instead; when you read a question, check which convention it uses, because counts of "nodes" and "leaves" depend on it.

Here is a full tree of depth 3 with labels `'A'` to `'G'`, which we will use for traversals:

```ocaml
# let t = Br ('A', Br ('B', Br ('D', Lf, Lf), Br ('E', Lf, Lf)),
                   Br ('C', Br ('F', Lf, Lf), Br ('G', Lf, Lf)));;
val t : char tree =
  Br ('A', Br ('B', Br ('D', Lf, Lf), Br ('E', Lf, Lf)),
   Br ('C', Br ('F', Lf, Lf), Br ('G', Lf, Lf)))
```

Three basic measurements of a tree, each a two-case recursion with two recursive calls in the second case (the answer to the first prediction):

```ocaml
# let rec count = function
    | Lf -> 0
    | Br (_, t1, t2) -> 1 + count t1 + count t2;;
val count : 'a tree -> int = <fun>
# let rec depth = function
    | Lf -> 0
    | Br (_, t1, t2) -> 1 + max (depth t1) (depth t2);;
val depth : 'a tree -> int = <fun>
# let rec leaves = function
    | Lf -> 1
    | Br (_, t1, t2) -> leaves t1 + leaves t2;;
val leaves : 'a tree -> int = <fun>
# (count t, depth t, leaves t);;
- : int * int * int = (7, 3, 8)
```

`count` is the number of branch nodes (labels), `depth` is the number of branch nodes on the longest path from the root down to a leaf, and `leaves` is the number of `Lf`s. Each function costs $O(n)$, because it does a constant amount of work at each of the $n$ branch nodes and $n + 1$ leaves.

The numbers 7, 3 and 8 are related, and the relationships are worth proving because exam questions ask for exactly this kind of proof.

**Structural induction on trees.** To prove that a property $P(t)$ holds for every tree $t$, it is enough to prove:

- **Base case:** $P(\texttt{Lf})$.
- **Inductive step:** for every label $v$ and trees $t_1, t_2$, if $P(t_1)$ and $P(t_2)$ then $P(\texttt{Br}(v, t_1, t_2))$.

Why is this valid? Every tree is built from `Lf` by finitely many applications of `Br`. If some tree failed $P$, pick one with the fewest branch nodes; it cannot be `Lf` (base case), so it is `Br (v, t1, t2)`, and its subtrees are smaller, so they satisfy $P$, so by the step it satisfies $P$ after all: a contradiction. (This is the well-ordering argument from the proof lessons.) Notice that there are **two** induction hypotheses, one for each subtree, mirroring the two recursive calls.

**Theorem 1.** For every tree $t$, $\text{leaves}(t) = \text{count}(t) + 1$.

*Proof.* Base case: $\text{leaves}(\texttt{Lf}) = 1 = 0 + 1 = \text{count}(\texttt{Lf}) + 1$. Inductive step: assume the result for $t_1$ and $t_2$. Then
$$\text{leaves}(\texttt{Br}(v,t_1,t_2)) = \text{leaves}(t_1) + \text{leaves}(t_2) = (\text{count}(t_1) + 1) + (\text{count}(t_2) + 1) = \text{count}(\texttt{Br}(v,t_1,t_2)) + 1,$$
using $\text{count}(\texttt{Br}(v,t_1,t_2)) = 1 + \text{count}(t_1) + \text{count}(t_2)$. $\blacksquare$

So the `leaves` function is redundant: it always returns one more than `count`. For the example tree, 8 = 7 + 1.

**Theorem 2.** For every tree $t$, $\text{count}(t) \le 2^{\text{depth}(t)} - 1$.

*Proof.* Base case: $\text{count}(\texttt{Lf}) = 0 = 2^0 - 1$. Inductive step: write $d_1 = \text{depth}(t_1)$, $d_2 = \text{depth}(t_2)$ and $d = 1 + \max(d_1, d_2)$. By the hypotheses, $\text{count}(t_i) \le 2^{d_i} - 1 \le 2^{d-1} - 1$, since $d_i \le d - 1$ and $2^x$ is increasing. So
$$\text{count}(\texttt{Br}(v,t_1,t_2)) = 1 + \text{count}(t_1) + \text{count}(t_2) \le 1 + 2(2^{d-1} - 1) = 2^d - 1. \qquad \blacksquare$$

Equality holds exactly for **complete** trees, where every level is full, like the example (7 = $2^3 - 1$). Read the other way round, Theorem 2 is a lower bound on depth: a tree with $n$ labels has depth at least $\log_2(n + 1)$. A tree holding a million labels must have depth at least 20, and a well-built one has depth about 20. That is the arithmetic behind fast search. In the worst case, though, the depth can be as large as $n$: a tree in which every left subtree is `Lf` is just a list drawn diagonally.

**Other functions follow the same pattern.** Summing the labels of an `int tree`, or reflecting a tree left to right:

```ocaml
# let rec sum_tree = function
    | Lf -> 0
    | Br (v, t1, t2) -> v + sum_tree t1 + sum_tree t2;;
val sum_tree : int tree -> int = <fun>
# let rec mirror = function
    | Lf -> Lf
    | Br (v, t1, t2) -> Br (v, mirror t2, mirror t1);;
val mirror : 'a tree -> 'a tree = <fun>
```

Note that `sum_tree` has the specific type `int tree -> int`, because `+` forces the labels to be integers, while `mirror` is fully polymorphic.

# Tree traversals
To print a tree, or turn it into a list, you must visit its nodes in some order. For a node `Br (v, t1, t2)` there are three natural choices of where to put `v`:

- **Preorder:** the label first, then the left subtree, then the right subtree.
- **Inorder:** the left subtree, then the label, then the right subtree.
- **Postorder:** the left subtree, then the right subtree, then the label.

```ocaml
# let rec preorder = function
    | Lf -> []
    | Br (v, t1, t2) -> [v] @ preorder t1 @ preorder t2;;
val preorder : 'a tree -> 'a list = <fun>
# let rec inorder = function
    | Lf -> []
    | Br (v, t1, t2) -> inorder t1 @ [v] @ inorder t2;;
val inorder : 'a tree -> 'a list = <fun>
# let rec postorder = function
    | Lf -> []
    | Br (v, t1, t2) -> postorder t1 @ postorder t2 @ [v];;
val postorder : 'a tree -> 'a list = <fun>
# preorder t;;
- : char list = ['A'; 'B'; 'D'; 'E'; 'C'; 'F'; 'G']
# inorder t;;
- : char list = ['D'; 'B'; 'E'; 'A'; 'F'; 'C'; 'G']
# postorder t;;
- : char list = ['D'; 'E'; 'B'; 'F'; 'G'; 'C'; 'A']
```

The orders are ABDECFG, DBEAFCG and DEBFGCA. A memorable picture: walk round the outside of the tree anticlockwise from the root, keeping the tree on your left. Preorder lists each node the first time you pass it (on its left side), inorder when you pass underneath it, and postorder the last time (on its right side).

All three are **depth-first**: they finish one subtree completely before starting the other. Visiting the tree level by level, ABCDEFG, is **breadth-first** and needs a queue; it is the subject of a later lecture on search strategies.

::: viz graph algo=dfs start=A | The example tree as a graph. Step through the depth-first search from the root A and write down the order in which nodes become dark: it is exactly the preorder ABDECFG. The stack plays the role of the pending recursive call on the right subtree. Predict the next node before each step.
A-B
A-C
B-D
B-E
C-F
C-G
:::

**Postorder evaluates expressions.** For the expression tree $2 + x \times 3$, postorder lists `2, x, 3, ×, +`. That is reverse Polish notation, the order in which a stack machine (or an old HP calculator) evaluates it: operands first, then the operator. Preorder gives Polish notation, `+ 2 × x 3`. Inorder gives the familiar infix form, but loses the brackets, which is why printers of expressions must add them back.

**The hidden cost of `@`.** These definitions are clear but can be slow. Recall from the lists lesson that `xs @ ys` copies `xs`, so it costs $O(|xs|)$ and does not depend on `ys`. Count the conses (list cells) built by `inorder` on a tree that leans entirely to the left, where each node's right subtree is `Lf`. With $n$ nodes, the root computes `inorder t1 @ [v] @ []`, and `inorder t1` has $n - 1$ elements. Since `@` groups to the right, this is `inorder t1 @ ([v] @ [])`, costing $1 + (n - 1) = n$ conses at the root, on top of the cost for the subtree. So
$$T(n) = T(n-1) + n, \quad T(0) = 0, \quad\text{giving}\quad T(n) = \frac{n(n+1)}{2}.$$
That is quadratic. Running an instrumented version confirms 55 conses for $n = 10$ and 500,500 for $n = 1000$. Curiously, the same function on a tree leaning entirely to the right costs only $n$ conses, because then the left operand of each `@` is empty. Preorder suffers on left-leaning trees in the same way, and postorder is quadratic for both, since its left operand of the outer `@` is `postorder t1` and the inner one, `postorder t2 @ [v]`, copies the whole right subtree. On a complete tree of depth $d$, naive inorder costs $d \cdot 2^{d-1}$ conses: 12 for the example, 5,120 for a tree of 1,023 nodes. That is $O(n \log n)$, already worse than linear.

**The accumulator cure.** The fix is the same idea as the efficient `rev` in the lists lesson: carry the list of values still to come, and cons onto it. Here are the Cambridge versions, which take a pair of a tree and an accumulator:

```ocaml
# let rec preord = function
    | Lf, vs -> vs
    | Br (v, t1, t2), vs -> v :: preord (t1, preord (t2, vs));;
val preord : 'a tree * 'a list -> 'a list = <fun>
# let rec inord = function
    | Lf, vs -> vs
    | Br (v, t1, t2), vs -> inord (t1, v :: inord (t2, vs));;
val inord : 'a tree * 'a list -> 'a list = <fun>
# let rec postord = function
    | Lf, vs -> vs
    | Br (v, t1, t2), vs -> postord (t1, postord (t2, v :: vs));;
val postord : 'a tree * 'a list -> 'a list = <fun>
# (preord (t, []), inord (t, []), postord (t, []));;
- : char list * char list * char list =
(['A'; 'B'; 'D'; 'E'; 'C'; 'F'; 'G'], ['D'; 'B'; 'E'; 'A'; 'F'; 'C'; 'G'],
 ['D'; 'E'; 'B'; 'F'; 'G'; 'C'; 'A'])
```

Read `inord` from the inside out. To list `Br (v, t1, t2)` in front of `vs`, first list `t2` in front of `vs`, then put `v` in front of that, then list `t1` in front of the result. The work is done right to left, so that the final list comes out left to right. Each branch node does exactly one cons, and each leaf does none, so the cost is exactly $n$ conses and $O(n)$ time for every shape of tree.

The precise specification is $\texttt{inord}(t, vs) = \texttt{inorder}\ t \ @\ vs$, and the stretch problem asks you to prove it. Specifications of this form, "the accumulator version equals the clear version appended to the accumulator", are how all accumulator functions are proved correct.

Pause and predict: in `inord`, why must the call on `t2` happen before the call on `t1`, even though `t1`'s elements appear first in the answer?

# Dictionaries: association lists and binary search trees
A **dictionary** (also called a map, or a symbol table) associates **keys** with **values**: names with phone numbers, words with definitions, variables with their values in an interpreter. The basic operations are:

- `lookup`: find the value for a key, or signal that it is missing;
- `update`: add a key with a value, replacing any old value for that key;
- `empty`: the dictionary with no entries;
- `delete`: remove a key (harder, and it limits the choice of representation).

The Cambridge notes signal a missing key with an exception, `Missing`.

**Association lists.** The simplest representation is a list of pairs:

```ocaml
# let rec al_lookup a = function
    | [] -> raise (Missing a)
    | (x, y) :: pairs -> if a = x then y else al_lookup a pairs;;
val al_lookup : string -> (string * 'a) list -> 'a = <fun>
# let al_update (l, b, y) = (b, y) :: l;;
val al_update : ('a * 'b) list * 'a * 'b -> ('a * 'b) list = <fun>
```

Update is $O(1)$: it just conses the new pair on the front. It does not remove the old pair for the same key; it does not need to, because lookup finds the newest pair first and so the old one is hidden. The price is twofold. Lookup is a linear search, $O(n)$ in the worst case. And the list grows with the number of **updates**, not the number of distinct keys, so a dictionary updated a million times for ten keys holds a million pairs. On the other hand, association lists need nothing from the keys except equality, so they work for any key type, and for small dictionaries (an interpreter's local variables, say) they are often the fastest choice in practice.

**Binary search trees.** If the keys can be **ordered**, we can do much better. A binary search tree (BST) is a tree of `(key, value)` pairs with the **ordering invariant**: for every node with key $a$, every key in its left subtree is less than $a$ and every key in its right subtree is greater than $a$. (This lesson's dictionaries have no duplicate keys.) Lookup compares the key sought with the root and goes left or right, discarding half the tree each time, like binary search in an array:

```ocaml
# exception Missing of string;;
# let rec lookup b = function
    | Lf -> raise (Missing b)
    | Br ((a, x), t1, t2) ->
        if b < a then lookup b t1
        else if a < b then lookup b t2
        else x;;
val lookup : string -> (string * 'a) tree -> 'a = <fun>
```

Look at the type: the keys are forced to be `string`s, even though nothing else in the function cares, because the exception `Missing` was declared to carry a `string` and `lookup` raises `Missing b`. This is a small but real lesson about types: one detail anywhere in a function can pin down a type that would otherwise be polymorphic.

Update follows the same path and rebuilds the tree on the way back up:

```ocaml
# let rec update k v = function
    | Lf -> Br ((k, v), Lf, Lf)
    | Br ((a, x), t1, t2) ->
        if k < a then Br ((a, x), update k v t1, t2)
        else if a < k then Br ((a, x), t1, update k v t2)
        else Br ((a, v), t1, t2);;
val update : 'a -> 'b -> ('a * 'b) tree -> ('a * 'b) tree = <fun>
```

If the key is found, its value is replaced. If the search reaches a leaf, a new node is put there. Let us build a small dictionary of fruit prices by inserting five keys in the order mango, fig, pear, apple, kiwi (using `List.fold_left` to insert them one after another; higher-order functions are the next lesson):

```ocaml
# let build pairs = List.fold_left (fun t (k, v) -> update k v t) Lf pairs;;
val build : ('a * 'b) list -> ('a * 'b) tree = <fun>
# let d = build [("mango", 4); ("fig", 7); ("pear", 2); ("apple", 9); ("kiwi", 5)];;
val d : (string * int) tree =
  Br (("mango", 4),
   Br (("fig", 7), Br (("apple", 9), Lf, Lf), Br (("kiwi", 5), Lf, Lf)),
   Br (("pear", 2), Lf, Lf))
# lookup "kiwi" d;;
- : int = 5
# lookup "plum" d;;
Exception: Missing "plum".
# List.map fst (inorder d);;
- : string list = ["apple"; "fig"; "kiwi"; "mango"; "pear"]
```

::: viz steps | Building the fruit dictionary by inserting mango, fig, pear, apple, kiwi in that order. At each step, follow the comparisons from the root and predict where the new key will land before pressing Next.
**Insert mango.** The tree is `Lf`, so mango becomes the root.
$$\texttt{mango}$$
--- step
**Insert fig.** fig < mango, so go left; the left subtree is `Lf`, so fig goes there.
$$\texttt{mango} \to \text{left: } \texttt{fig}$$
--- step
**Insert pear.** pear > mango, so go right; it becomes mango's right child.
$$\texttt{mango} \to \text{left: } \texttt{fig},\ \text{right: } \texttt{pear}$$
--- step
**Insert apple.** apple < mango (left), apple < fig (left again): apple becomes fig's left child, at depth 3.
--- step
**Insert kiwi.** kiwi < mango (left), kiwi > fig (right): kiwi becomes fig's right child, also at depth 3. The tree now has depth 3, the minimum possible for 5 keys, since $2^2 - 1 = 3 < 5$.
--- step
**Read it inorder:** apple, fig, kiwi, mango, pear. The ordering invariant guarantees that **inorder traversal of a BST lists the keys in sorted order**, whatever order they were inserted in.
:::

That last fact gives a sorting algorithm, **treesort**: insert every element into a BST, then read it inorder. Its cost is the cost of the insertions, $O(n \log n)$ on average and $O(n^2)$ in the worst case, exactly like quicksort, and for the same reason: the root of a BST plays the part of quicksort's pivot.

**Functional update and sharing.** Updating `fig` to 70 gives a new tree, and the old one is untouched:

```ocaml
# let d2 = update "fig" 70 d;;
val d2 : (string * int) tree =
  Br (("mango", 4),
   Br (("fig", 70), Br (("apple", 9), Lf, Lf), Br (("kiwi", 5), Lf, Lf)),
   Br (("pear", 2), Lf, Lf))
# lookup "fig" d2;;
- : int = 70
# lookup "fig" d;;
- : int = 7
```

Is that wasteful? No. `update` builds new nodes only along the **path** from the root to the key: here the `mango` node and the `fig` node. Every subtree off that path is reused, not copied. You can check with physical equality `==`, which asks whether two values are the same object in memory: the right subtree of `d2` (the `pear` node) is the very same object as the right subtree of `d`, so `right d == right d2` is `true`, while `left d == left d2` is `false`. So an update costs $O(\text{depth})$ time and space, and both versions of the dictionary remain usable. Data structures with this property are called **persistent**. They make undo, versioning and safe sharing between parts of a program almost free, which is one of the quiet strengths of functional programming.

::: viz svg | Path copying when fig is updated to 70. The two solid nodes on the left are the old tree `d`; the two dashed nodes are the new copies made by `update`. Notice that apple, kiwi and pear are shared by both trees: only the path from the root to fig was rebuilt.
<svg viewBox="0 0 520 250" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="13">
<g fill="none" stroke="currentColor" stroke-width="1.5">
<line x1="150" y1="40" x2="90" y2="110"/><line x1="150" y1="40" x2="300" y2="200"/>
<line x1="90" y1="110" x2="50" y2="200"/><line x1="90" y1="110" x2="170" y2="200"/>
<line x1="380" y1="40" x2="320" y2="110" stroke-dasharray="5 4"/><line x1="380" y1="40" x2="300" y2="200" stroke-dasharray="5 4"/>
<line x1="320" y1="110" x2="50" y2="200" stroke-dasharray="5 4"/><line x1="320" y1="110" x2="170" y2="200" stroke-dasharray="5 4"/>
<rect x="105" y="25" width="90" height="30" rx="8"/><rect x="45" y="95" width="90" height="30" rx="8"/>
<rect x="335" y="25" width="90" height="30" rx="8" stroke-dasharray="5 4"/><rect x="270" y="95" width="100" height="30" rx="8" stroke-dasharray="5 4"/>
<rect x="5" y="185" width="90" height="30" rx="8"/><rect x="125" y="185" width="90" height="30" rx="8"/><rect x="255" y="185" width="90" height="30" rx="8"/>
</g>
<g fill="currentColor" text-anchor="middle">
<text x="150" y="45">mango, 4</text><text x="90" y="115">fig, 7</text>
<text x="380" y="45">mango, 4</text><text x="320" y="115">fig, 70</text>
<text x="50" y="205">apple, 9</text><text x="170" y="205">kiwi, 5</text><text x="300" y="205">pear, 2</text>
<text x="150" y="15">old tree d</text><text x="380" y="15">new tree d2</text>
<text x="260" y="240">shared subtrees (not copied)</text>
</g>
</svg>
:::

**The weakness: balance.** Everything depends on the shape of the tree. Insert the same five fruits in **sorted** order and see what happens:

```ocaml
# let sorted = build [("apple", 9); ("fig", 7); ("kiwi", 5); ("mango", 4); ("pear", 2)];;
val sorted : (string * int) tree =
  Br (("apple", 9), Lf,
   Br (("fig", 7), Lf,
    Br (("kiwi", 5), Lf, Br (("mango", 4), Lf, Br (("pear", 2), Lf, Lf)))))
# depth sorted;;
- : int = 5
```

Each new key is larger than everything so far, so it goes to the far right: the tree is a list leaning right, of depth $n$, and lookup is a linear search again. Input that arrives already sorted, or nearly sorted, is common in practice, so this is not a theoretical worry. With keys inserted in random order the tree is much better: a simulation of 20 random insertion orders of 1,000 keys gave an average height of about 22 and an average key depth of about 12, against a minimum possible height of 10. On average, a random BST has depth $O(\log n)$, but there is no guarantee.

::: viz plot x=1:60 y=0:60 | Depth of a BST against the number of keys n. The straight line is the worst case (keys inserted in sorted order, depth n); the staircase is the best possible depth, $\lfloor \log_2 n \rfloor + 1$; the middle curve is $2 \ln n$, a rough guide (slightly on the high side) to the average depth of a key in a randomly built tree. Move along to n = 60 and compare: 60 against 6 against about 8.
worst = x
best = floor(log(x)/log(2)) + 1
random_avg = 2*ln(x)
:::

The fix is to keep trees **balanced** as they are updated: AVL trees, red-black trees and 2-3 trees all rebalance during insertion to guarantee depth $O(\log n)$. They are covered in the Algorithms courses. OCaml's own `Map` module is a balanced tree of this kind. For this course it is enough to understand why balance matters and how unbalanced trees arise.

**Deletion** is harder than update. Removing a node with at most one non-empty subtree is easy: replace it by that subtree. Removing a node with two non-empty subtrees leaves a hole that must be filled by a key that keeps the ordering invariant: the smallest key in the right subtree (or the largest in the left) does the job. A worked example below does this in full.

# Functional arrays
An array gives fast access to element number $k$ for any $k$. Conventional arrays do this in $O(1)$ time by computing a memory address, but updating one destroys the old contents, which does not fit the functional style. A **functional array** offers `sub` (read element $k$) and `update` (a new array with element $k$ changed) with the old array still intact, in $O(\log n)$ time. The Cambridge notes implement it with a **Braun tree**.

The trick is to use the bits of the subscript as directions. Subscripts start at 1. At a node, if $k = 1$ the element is the label here; otherwise, if $k$ is even go left, and if $k$ is odd go right, and continue with $k / 2$ (integer division). In terms of binary: drop the leading 1 of $k$, then read the remaining bits from the **least significant end**, 0 meaning left and 1 meaning right.

```ocaml
# exception Subscript;;
# let rec sub = function
    | Lf, _ -> raise Subscript
    | Br (v, t1, t2), 1 -> v
    | Br (v, t1, t2), k when k mod 2 = 0 -> sub (t1, k / 2)
    | Br (v, t1, t2), k -> sub (t2, k / 2);;
val sub : 'a tree * int -> 'a = <fun>
# let rec aupdate = function
    | Lf, k, w -> if k = 1 then Br (w, Lf, Lf) else raise Subscript
    | Br (v, t1, t2), k, w ->
        if k = 1 then Br (w, t1, t2)
        else if k mod 2 = 0 then Br (v, aupdate (t1, k / 2, w), t2)
        else Br (v, t1, aupdate (t2, k / 2, w));;
val aupdate : 'a tree * int * 'a -> 'a tree = <fun>
```

(The notes call the second function `update`; it is renamed here only to avoid a clash with the dictionary version.) The `when` in `sub` is a **guard**: the case matches only if the pattern fits and the condition is true.

Filling subscripts 1 to 7 with the values 10 to 70:

```ocaml
# let arr = List.fold_left (fun a i -> aupdate (a, i, 10 * i)) Lf [1; 2; 3; 4; 5; 6; 7];;
val arr : int tree =
  Br (10, Br (20, Br (40, Lf, Lf), Br (60, Lf, Lf)),
   Br (30, Br (50, Lf, Lf), Br (70, Lf, Lf)))
# sub (arr, 6);;
- : int = 60
# sub (arr, 8);;
Exception: Subscript.
```

Trace `sub (arr, 6)`: 6 is even, so go left to the node labelled 20 with $k = 3$; 3 is odd, so go right with $k = 1$; stop and return 60. In binary, 6 is 110: drop the leading 1 to get 10, read from the right, 0 then 1, left then right.

::: viz steps | Where each subscript lives in a Braun tree. Step through the subscripts 1 to 7 and check each path against the binary rule before reading it.
**Subscript 1** (binary 1): no bits after the leading 1, so it is the root. Label 10.
--- step
**Subscripts 2 and 3** (10 and 11): one bit after the leading 1. 0 means left, 1 means right. So 2 is the root's left child (20) and 3 is its right child (30).
--- step
**Subscripts 4 and 6** (100 and 110): even, so they both start by going **left**, into the subtree that holds 2. Then $4/2 = 2$ is even (left again) and $6/2 = 3$ is odd (right). So 4 is at left-left (40) and 6 at left-right (60).
--- step
**Subscripts 5 and 7** (101 and 111): odd, so they start by going **right**. Then $5/2 = 2$ (left) and $7/2 = 3$ (right): 5 is at right-left (50), 7 at right-right (70).
--- step
**The pattern.** The left subtree holds the even subscripts $2, 4, 6, \ldots$ and the right subtree the odd ones $3, 5, 7, \ldots$; within each, subscript $k$ is element $k/2$ of a smaller Braun array. Adding subscript 8 (1000) would go left, left, left, the first free spot on the next level.
:::

**Why is it balanced?** Because the left subtree holds the subscripts $2, 4, 6, \ldots$ and the right holds $3, 5, 7, \ldots$, filling subscripts $1, \ldots, n$ in turn puts either the same number of elements in each subtree or one more on the left. Applied recursively, this keeps the tree as balanced as possible: subscript $k$ sits at depth $\lfloor \log_2 k \rfloor + 1$ (the number of binary digits of $k$), so an array of $n$ elements has depth $\lfloor \log_2 n \rfloor + 1$. An array of 1,000 elements has depth 10, and `sub` and `aupdate` each follow one path, costing $O(\log n)$. Unlike a BST, the shape never depends on the order of updates, only on how many subscripts are in use.

One honest caveat that the code itself reveals: `aupdate` checks only that the path does not run through a leaf too early, not that the array has no gaps. On the seven-element `arr`, `aupdate (arr, 9, 90)` succeeds and puts 90 at subscript 9 (right, left, left) while subscript 8 is still missing; only subscripts whose parent position is filled can be created. A careful library would record the size $n$ and allow updates only for $k \le n + 1$, so that the array grows one element at a time.

Pause and predict: which direction sequence leads to subscript 13?

# How this is assessed
In the first-year examinations, Foundations of Computer Science questions on this material are typically multi-part questions combining a little code with reasoning about it. Past questions from recent years, available from the Computer Laboratory's past papers page, follow patterns like these.

**Type 1: declare a datatype.** Model something described in words (shapes, playing cards, a file system, logical formulas) as an OCaml datatype, choosing which constructors carry which data. Method: list the different kinds of thing; give each a constructor; for each constructor ask what information it needs; use recursion where a thing contains smaller things of the same kind.

**Type 2: write functions over it.** Evaluate an expression, count the nodes satisfying a condition, mirror a tree, flatten it. Method: one case per constructor, with one recursive call per recursive component. Check exhaustiveness yourself, as the examiner will.

**Type 3: traversals and their costs.** Give the preorder, inorder or postorder of a drawn tree; explain why the `@` versions are quadratic in the worst case and write the accumulator versions; justify the linear bound.

**Type 4: dictionaries and BSTs.** Draw the BST produced by a sequence of insertions, explain why order matters, write lookup, insertion with a twist (such as raising an exception on a duplicate key) or deletion, and discuss balance.

**Type 5: exceptions.** Trace a function that raises and handles exceptions, or write a search that backtracks with one.

**Type 6: prove a property by structural induction.** Results such as $\text{leaves}(t) = \text{count}(t) + 1$, $\text{count}(\text{mirror}\ t) = \text{count}(t)$, or that inorder of a BST is sorted. State the base case and inductive step explicitly, name both induction hypotheses, and justify each equality by a defining equation.

Supervision work uses the same kinds of question, and the exercises at the end of Lectures 6 and 7 in the course notes are excellent practice: try them before reading anybody's answers.

# Worked examples
::: example d1 | A datatype for shapes
Declare a datatype `shape` with three kinds of shape: a circle given by its radius, a rectangle given by its width and height, and a triangle given by its three side lengths, all as floats. Write `area : shape -> float`, using Heron's formula for the triangle, and evaluate it on `Rect (3.0, 4.5)` and `Triangle (5.0, 5.0, 6.0)`.
--- solution
```ocaml
type shape =
  | Circle of float
  | Rect of float * float
  | Triangle of float * float * float

let area = function
  | Circle r -> Float.pi *. r *. r
  | Rect (w, h) -> w *. h
  | Triangle (a, b, c) ->
      let s = (a +. b +. c) /. 2.0 in
      sqrt (s *. (s -. a) *. (s -. b) *. (s -. c))
```

OCaml infers `area : shape -> float`.

- `area (Rect (3.0, 4.5))` $= 3.0 \times 4.5 = 13.5$.
- For `Triangle (5.0, 5.0, 6.0)`, $s = 8$, so the area is $\sqrt{8 \times 3 \times 3 \times 2} = \sqrt{144} = 12$. The toplevel gives `12.`.

Points the examiner looks for: one constructor per kind of shape, each carrying exactly the data it needs; float operators throughout (`*.`, `/.`); one case per constructor, so the match is exhaustive; a local `let` for $s$ rather than computing it four times.
:::

::: example d2 | An evaluator with an exception for unbound variables
Using the `expr` type from this lesson, write `eval : (string * float) list -> expr -> float`, where the list gives the values of the variables. If a variable has no value, raise `Missing` with the variable's name. Evaluate `Add (Num 2.0, Mul (Var "x", Num 3.0))` with `x` equal to 4.0, and with no variables.
--- solution
```ocaml
let rec eval env = function
  | Num x -> x
  | Var s -> (try List.assoc s env with Not_found -> raise (Missing s))
  | Neg e -> -. (eval env e)
  | Add (e1, e2) -> eval env e1 +. eval env e2
  | Mul (e1, e2) -> eval env e1 *. eval env e2
```

The structure mirrors the type: one case per constructor, no recursive call for `Num` and `Var`, one for `Neg`, two for `Add` and `Mul` (answering the earlier prediction). The environment is an association list, and `List.assoc` raises `Not_found` for a missing key; we catch that and raise our own, more informative exception carrying the name. The brackets round the `try` matter: without them the `with` would try to swallow the remaining cases of the `function`.

- `eval [("x", 4.0)] e` $= 2 + 4 \times 3 = 14$, shown as `14.`.
- `eval [] e` raises `Missing "x"`.

Termination: each recursive call is on a proper subexpression, so the size of the expression decreases.
:::

::: example d2 | Building a BST and reading it three ways
Insert the integers 5, 3, 8, 4, 7, in that order, into an empty binary search tree of integers (without values). Draw the tree, and give its count, depth, number of leaves, and its preorder, inorder and postorder.
--- solution
- 5 becomes the root.
- 3 < 5: left child of 5.
- 8 > 5: right child of 5.
- 4 < 5 (left), 4 > 3 (right): right child of 3.
- 7 > 5 (right), 7 < 8 (left): left child of 8.

So the tree is `Br (5, Br (3, Lf, Br (4, Lf, Lf)), Br (8, Br (7, Lf, Lf), Lf))`: 5 at the root, 3 and 8 below it, 4 below and to the right of 3, 7 below and to the left of 8.

- count = 5, depth = 3 (for example the path 5, 3, 4), leaves = 6, which agrees with $\text{count} + 1$.
- Preorder: 5, 3, 4, 8, 7.
- Inorder: 3, 4, 5, 7, 8. Sorted, as the ordering invariant guarantees.
- Postorder: 4, 3, 7, 8, 5.

The toplevel confirms `([5; 3; 4; 8; 7], [3; 4; 5; 7; 8], [4; 3; 7; 8; 5])`. A quick check on any traversal answer: preorder starts with the root, postorder ends with it, and inorder of a BST is sorted.
:::

::: example d2 | Proving that mirroring preserves the count
Prove by structural induction that $\text{count}(\text{mirror}\ t) = \text{count}(t)$ for every tree $t$, where `mirror Lf = Lf` and `mirror (Br (v, t1, t2)) = Br (v, mirror t2, mirror t1)`.
--- solution
Let $P(t)$ be the statement $\text{count}(\text{mirror}\ t) = \text{count}(t)$.

**Base case.** $\text{count}(\text{mirror}\ \texttt{Lf}) = \text{count}(\texttt{Lf})$ by the first equation of `mirror`, so $P(\texttt{Lf})$ holds.

**Inductive step.** Let $v$ be any label and assume $P(t_1)$ and $P(t_2)$ (two induction hypotheses). Then
$$\begin{aligned}
\text{count}(\text{mirror}(\texttt{Br}(v, t_1, t_2))) &= \text{count}(\texttt{Br}(v, \text{mirror}\ t_2, \text{mirror}\ t_1)) && \text{(definition of mirror)}\\
&= 1 + \text{count}(\text{mirror}\ t_2) + \text{count}(\text{mirror}\ t_1) && \text{(definition of count)}\\
&= 1 + \text{count}(t_2) + \text{count}(t_1) && \text{(both hypotheses)}\\
&= \text{count}(\texttt{Br}(v, t_1, t_2)) && \text{(addition commutes; definition of count)}.
\end{aligned}$$
So $P(\texttt{Br}(v, t_1, t_2))$ holds, and by structural induction $P(t)$ holds for every tree. $\blacksquare$

Exam points: name the property, label the base case and step, use **both** hypotheses, and give a reason for each line. The same template proves that mirroring preserves depth (using $\max(a, b) = \max(b, a)$) and that `mirror (mirror t) = t`.
:::

::: example d3 | Deleting a key from a BST
Write `delete : 'a -> ('a * 'b) tree -> ('a * 'b) tree` for binary search trees of key and value pairs, which removes the given key if present and preserves the ordering invariant. Apply it to remove `"fig"` from the fruit dictionary `d`, and state the cost.
--- solution
Three cases once the key is found: no left subtree, no right subtree, or both.

```ocaml
let rec min_binding = function
  | Lf -> raise Not_found
  | Br (kv, Lf, _) -> kv
  | Br (_, t1, _) -> min_binding t1

let rec delete k = function
  | Lf -> Lf
  | Br ((a, x), t1, t2) ->
      if k < a then Br ((a, x), delete k t1, t2)
      else if a < k then Br ((a, x), t1, delete k t2)
      else match t1, t2 with
        | Lf, _ -> t2
        | _, Lf -> t1
        | _, _ ->
            let (m, y) = min_binding t2 in
            Br ((m, y), t1, delete m t2)
```

- If the key is absent, the search reaches `Lf` and returns `Lf`, so the tree is rebuilt unchanged.
- If the node has an empty subtree, replace it by the other subtree: that subtree's keys already lie in the right range.
- Otherwise, replace the deleted pair by the smallest pair `(m, y)` in the right subtree, and delete `m` from that subtree. Every key in `t1` is less than the old key, which is less than `m`, and every remaining key in `t2` is greater than `m`, so the invariant holds.

The type is `'a -> ('a * 'b) tree -> ('a * 'b) tree`, polymorphic because no exception carrying a key is raised. `delete "fig" d` replaces fig by kiwi (the smallest key in fig's right subtree), giving `Br (("mango", 4), Br (("kiwi", 5), Br (("apple", 9), Lf, Lf), Lf), Br (("pear", 2), Lf, Lf))`; its inorder keys are apple, kiwi, mango, pear.

Cost: the search for `k` follows one path, and `min_binding` and the inner `delete m` follow one further path down the right subtree, so the work is $O(\text{depth})$: $O(\log n)$ in a balanced tree and $O(n)$ in the worst case. As with update, everything off the paths is shared with the old tree. (Deleting repeatedly from the right subtree tends to unbalance the tree over time, which is one reason balanced trees are preferred in practice.)
:::

::: stretch | Linear traversal, proved and counted
(a) Prove by structural induction on $t$ that for every list $vs$, $\texttt{inord}(t, vs) = \texttt{inorder}\ t\ @\ vs$. You may use that `@` is associative and that `[] @ ys = ys` and `(x :: xs) @ ys = x :: (xs @ ys)`.

(b) Show that `inord (t, vs)` performs exactly $\text{count}(t)$ conses.

(c) Let $L_n$ be the tree of $n$ nodes in which every right subtree is `Lf` (a left spine). Show that `inorder` performs $n(n+1)/2$ conses on $L_n$, counting the conses made by `@`. How many is that for $n = 20$, and how many does `inord` need?
--- solution
(a) Let $P(t)$: for all $vs$, $\texttt{inord}(t, vs) = \texttt{inorder}\ t\ @\ vs$. The "for all $vs$" is essential, because the accumulator changes in the recursive calls.

Base: $\texttt{inord}(\texttt{Lf}, vs) = vs = [\,]\ @\ vs = \texttt{inorder Lf}\ @\ vs$.

Step: assume $P(t_1)$ and $P(t_2)$. For any $vs$,
$$\begin{aligned}
\texttt{inord}(\texttt{Br}(v,t_1,t_2), vs) &= \texttt{inord}(t_1,\ v :: \texttt{inord}(t_2, vs)) \\
&= \texttt{inord}(t_1,\ v :: (\texttt{inorder}\ t_2\ @\ vs)) && P(t_2) \\
&= \texttt{inorder}\ t_1\ @\ (v :: (\texttt{inorder}\ t_2\ @\ vs)) && P(t_1)\text{, with accumulator } v :: \ldots \\
&= \texttt{inorder}\ t_1\ @\ ([v]\ @\ \texttt{inorder}\ t_2\ @\ vs) && \text{definition of @} \\
&= (\texttt{inorder}\ t_1\ @\ [v]\ @\ \texttt{inorder}\ t_2)\ @\ vs && \text{associativity} \\
&= \texttt{inorder}(\texttt{Br}(v,t_1,t_2))\ @\ vs. 
\end{aligned}$$
So $P$ holds for every tree, and in particular $\texttt{inord}(t, [\,]) = \texttt{inorder}\ t$. $\blacksquare$

(b) Let $C(t)$ be the number of conses. $C(\texttt{Lf}) = 0$ and $C(\texttt{Br}(v, t_1, t_2)) = C(t_1) + 1 + C(t_2)$, the 1 being `v :: …`. This is the defining recursion of `count`, so $C(t) = \text{count}(t)$ by a one-line structural induction.

(c) For $L_n$ with $n \ge 1$, the root computes `inorder t1 @ ([v] @ [])` with `inorder t1` of length $n - 1$. The inner `@` costs 1 cons and the outer one $n - 1$, so $T(n) = T(n - 1) + n$ with $T(0) = 0$, giving $T(n) = 1 + 2 + \cdots + n = n(n+1)/2$. For $n = 20$ that is **210** conses, against **20** for `inord`. (An instrumented run gives 210 and 20, and 500,500 against 1,000 for $n = 1000$.)
:::

# Common mistakes
- Writing constructor names in lower case. `bike` in a pattern is a variable that matches anything, so `function bike -> 2 | car -> 4` returns 2 for every input (and OCaml warns that the second case is unused).
- Ignoring Warning 8 (non-exhaustive match). The missing case becomes a `Match_failure` at run time.
- Putting a catch-all `_` case before specific cases, making them unreachable (Warning 11).
- Expecting constructors to be functions: `List.map Some xs` is an error in OCaml; write `List.map (fun x -> Some x) xs`.
- Forgetting brackets round a `try … with` inside a `match` or `function`, so that the handler's cases swallow the remaining cases of the outer match.
- Handlers of the wrong type: in `try e with E -> h`, `h` must have the same type as `e`.
- Confusing the label conventions: in `'a tree` the labels are in the `Br` nodes, and a tree with $n$ labels has $n + 1$ leaves.
- Using only one induction hypothesis in a proof about trees; there is one for each subtree.
- Claiming BST operations are always $O(\log n)$. They are $O(\text{depth})$, which is $O(n)$ for a tree built from sorted input.
- Forgetting that a functional update returns a **new** tree: `update k v d` does not change `d`, so you must use the result.
- Getting Braun-tree directions backwards: even subscripts go **left**, odd ones go right, and the bits are read from the least significant end.

# Exam technique
- To declare a datatype from a description, write one constructor per kind of thing, then decide what each carries. Use a recursive constructor whenever something contains smaller things of the same kind.
- For a function on a datatype, write the cases in the order of the declaration and make one recursive call per recursive component. Then check: is every constructor covered? Does every recursive call get a smaller argument?
- For traversals of a drawn tree, write the answer by applying the definition recursively to subtrees, then sanity-check: root first (preorder), root last (postorder), sorted (inorder of a BST).
- For BST insertion sequences, draw the tree after each insertion; examiners award marks for the intermediate trees as well as the final one.
- When asked for a cost, say what it depends on: "$O(\text{depth})$, which is $O(\log n)$ if the tree is balanced and $O(n)$ in the worst case".
- For proofs by structural induction, state the property as $P(t)$, give the base case, then the step with **both** hypotheses named, and justify each line by a defining equation. Generalise over accumulators ("for all $vs$") before starting.
- When tracing exceptions, keep track of which `try` is the most recent one still waiting; a raise unwinds to it and discards everything in between.

# Board notes
- University of Cambridge, Computer Science Tripos Part IA, Foundations of Computer Science (Michaelmas term, OCaml). The 2026 to 27 syllabus lists Lecture 6, "Datatypes and trees" (pattern matching, case expressions, exceptions, binary trees and their traversals: preorder, inorder, postorder), and Lecture 7, "Dictionaries and functional arrays" (association lists, binary search trees, the problem of unbalanced trees, functional arrays). This lesson covers both.
- The course notes (2025 to 26 edition) use the `vehicle` example, `exception Change` for backtracking, `'a tree = Lf | Br of 'a * 'a tree * 'a tree`, the `Missing` exception for dictionaries, and Braun trees with `exception Subscript`. The code here follows them, run in OCaml 4.14.1.
- Older editions (L. C. Paulson's, in Standard ML) present the same material with `datatype` instead of `type`, and `handle` instead of `try … with`. ML constructors are functions; OCaml's are not.
- Recommended reading on the official course page is J. Whitington, *OCaml from the Very Beginning*, which is now free to read online: chapters 10 ("New Kinds of Data") and 11 ("Growing Trees"), and chapter 7 ("When Things Go Wrong") on exceptions.
- OCR A-level Computer Science (H446) covers trees and binary search trees, traversals and their uses (including postorder and reverse Polish), but not datatypes or structural induction. Cambridge expects proofs as well as code.

# Connections
- Lists and pattern matching: lists are the datatype `'a list = [] | :: of 'a * 'a list` with special syntax; everything about matching and structural induction carries over.
- Sorting in functional style: treesort is quicksort in disguise, with the root as pivot; both are $O(n \log n)$ on average and $O(n^2)$ in the worst case.
- Complexity and big O: the traversal costs solve recurrences $T(n) = T(n-1) + n$ (quadratic) and $T(d) = 2T(d-1) + 2^{d-1}$ (giving $n \log n$).
- Higher-order functions (next lesson): `map` and `fold` generalise from lists to trees; `List.fold_left` already appeared here to build trees.
- Queues and search strategies: breadth-first traversal of a tree needs a queue, and functional queues are themselves a clever data structure.
- Discrete Mathematics, inductive definitions and structural induction: the formal account of the proofs in this lesson.
- Algorithms 1 and 2: balanced search trees (AVL, red-black, 2-3, B-trees) fix the weakness of plain BSTs; heaps are another tree with an ordering invariant.
- Object-Oriented Programming in Java: a datatype with several constructors corresponds to an abstract class with one subclass per constructor, or a sealed interface with records; pattern matching corresponds to a `switch` over them.

# Summary
- `type t = C1 | C2 of τ | …` declares a datatype; constructors start with a capital letter, may carry data, and the constructor is part of the value. Datatypes may be polymorphic (`'a option`, `'a tree`) and recursive (`'a mylist`, `expr`).
- Functions on datatypes use pattern matching, one case per constructor; heed Warning 8 (not exhaustive) and Warning 11 (unused case).
- `exception E of τ` adds a constructor to `exn`; `raise` abandons the computation (it has type `'a`); `try e with p -> h` catches matching exceptions, chosen dynamically. Exceptions make backtracking neat; `option` makes failure explicit in the type.
- `'a tree = Lf | Br of 'a * 'a tree * 'a tree`. For every tree, $\text{leaves} = \text{count} + 1$ and $\text{count} \le 2^{\text{depth}} - 1$, both by structural induction with two hypotheses.
- Preorder, inorder and postorder are depth-first; the `@` versions are quadratic in the worst case; the accumulator versions do exactly $n$ conses, with $\texttt{inord}(t, vs) = \texttt{inorder}\ t\ @\ vs$.
- Association lists: $O(1)$ update, $O(n)$ lookup, need only equality. BSTs: $O(\text{depth})$ lookup and update, inorder is sorted, functional update copies only the path and shares the rest; sorted input gives depth $n$.
- Braun trees give functional arrays with $O(\log n)$ `sub` and `update`: even subscripts left, odd right, then halve.

# Sources
- University of Cambridge Computer Laboratory, Foundations of Computer Science 2026 to 27 course page and syllabus (Lectures 6 and 7): https://www.cl.cam.ac.uk/teaching/2627/FoundsCS/
- Foundations of Computer Science course notes, 2025 to 26 edition (OCaml), Lecture 6 "Datatypes and Trees" and Lecture 7 "Dictionaries and Functional Arrays", including their end-of-lecture exercises: https://www.cl.cam.ac.uk/teaching/2526/FoundsCS/focs-202526-v1.7.pdf
- L. C. Paulson, Foundations of Computer Science course notes (2007 to 08, Standard ML), lectures on datatypes, trees and dictionaries.
- M. Clarkson et al., *OCaml Programming: Correct + Efficient + Beautiful* (Cornell CS 3110), Chapter 3: sections 3.2 Variants, 3.7 Options, 3.9 Algebraic Data Types, 3.10 Exceptions, 3.11 Example: Trees.
- J. Whitington, *OCaml from the Very Beginning*, chapters 7, 10 and 11 (free online edition).
- All code in this lesson was run in the OCaml 4.14.1 toplevel; the traversal cons counts and the random-BST depths were measured with instrumented OCaml and Python programs.

# Retrieval
Q: What must a constructor name begin with in OCaml, and why?
A: A capital letter, so that OCaml can tell constructors from variables in patterns.
Q: What does Warning 8 mean, and what happens at run time if you ignore it?
A: The match is not exhaustive; an unmatched value raises Match_failure.
Q: Are Motorbike 125 and Lorry 125 equal?
A: No: the constructor is part of the value, so values with different constructors are different.
Q: What are the two constructors of 'a option, and when is option preferred to an exception?
A: None and Some of 'a; when "no answer" is an ordinary outcome every caller should handle.
Q: What is the type of raise E, and why?
A: 'a, because it never returns, so it can stand where any type is expected.
Q: Which handler catches a raised exception?
A: The most recently entered try … with whose patterns match, chosen at run time.
Q: What does change [10; 7; 5] 14 return, and why is it interesting?
A: [7; 7]: greed would take 10 and get stuck; backtracking undoes it.
Q: How are leaves and count related for every tree of type 'a tree?
A: leaves t = count t + 1.
Q: What is the largest number of labels in a tree of depth d?
A: 2^d − 1, reached exactly by complete trees.
Q: Give preorder, inorder and postorder of the full tree A(B(D,E),C(F,G)).
A: ABDECFG, DBEAFCG, DEBFGCA.
Q: How many conses does naive inorder make on a left spine of n nodes, and how many does inord make?
A: n(n+1)/2, against exactly n.
Q: What is the specification of inord?
A: inord (t, vs) = inorder t @ vs, for all vs.
Q: What does an inorder traversal of a binary search tree produce?
A: The keys in sorted order.
Q: What does a functional BST update copy, and what does it share?
A: It copies the nodes on the path from the root to the key and shares every other subtree.
Q: Why can inserting keys in sorted order ruin a BST?
A: Every key goes to the same side, so the tree degenerates into a list of depth n and lookup becomes O(n).
Q: In a Braun tree, which way does an even subscript go, and where does subscript k end up?
A: Left (odd goes right), then halve k; subscript k sits at depth floor(log2 k) + 1.

# Questions
::: q mcq d1 id=dtt-01 sec=1
Which sentence best describes what a datatype declaration does?
- [ ] It creates a mutable record whose fields can be changed later
- [x] It lists the different shapes a value of the new type can have, each named by a constructor
- [ ] It renames an existing type so that it prints differently
- [ ] It declares a function that converts between types
- [ ] It tells OCaml to skip type checking for that type
--- explanation
A datatype is a list of alternatives (constructors), possibly carrying data. Pattern matching then takes a value apart by its shape. It is not mutable, not a mere renaming, and the type checker checks it as strictly as any other type.
:::

::: q mcq d1 id=dtt-02 sec=2
With `type vehicle = Bike | Motorbike | Car | Lorry`, what is the main advantage over coding vehicles as the integers 1 to 4?
- [ ] The datatype uses less memory
- [ ] Integers cannot be stored in lists
- [x] The type checker rejects impossible values and mix-ups, and warns about functions that miss a case
- [ ] Constructors can be added together
- [ ] Pattern matching only works on datatypes
--- explanation
The four constructors are the only values of type `vehicle`, and a `vehicle` is not an `int`, so nonsense like 7 or a passenger count in the wrong place cannot type-check. Pattern matching works on integers too, and memory is not the point.
:::

::: q mcq d2 id=dtt-03 sec=2 kind=detail
A function matches on `vehicle` with cases for `Bike`, `Motorbike` and `Car` only. What does OCaml 4.14 do when the function is declared?
- [ ] It refuses the declaration with a type error
- [x] It accepts it with Warning 8, "this pattern-matching is not exhaustive", giving `Lorry` as an unmatched example
- [ ] It accepts it with Warning 11, "this match case is unused"
- [ ] It accepts it silently and returns 0 for `Lorry`
- [ ] It adds a default case that raises `Not_found`
--- explanation
Warning 8 (partial match) is reported with an example of an unmatched value. The declaration is still accepted; calling it on `Lorry` raises `Match_failure`, not `Not_found`. Warning 11 is for unreachable cases.
:::

::: q mcq d2 id=dtt-04 sec=3
With `type vehicle = Bike | Motorbike of int | Car of bool | Lorry of int`, what is the value of `Motorbike 125 = Lorry 125`?
- [ ] `true`, because both carry 125
- [x] `false`, because the constructor is part of the value
- [ ] A type error, because they are different constructors
- [ ] A type error, because constructors cannot be compared
- [ ] It raises `Match_failure`
--- explanation
Both values have type `vehicle`, so the comparison type-checks. A value of a datatype is its constructor together with its data, and the constructors differ, so the result is `false`.
:::

::: q mcq d2 id=dtt-05 sec=3 kind=detail
What happens when you enter `List.map Some [1; 2]` in OCaml?
- [ ] It returns `[Some 1; Some 2]`
- [ ] It returns `Some [1; 2]`
- [x] It is rejected: a constructor is not a function in OCaml, so `Some` cannot be passed to `List.map`
- [ ] It returns `[None; None]`
- [ ] It raises an exception at run time
--- explanation
OCaml reports "This expression should not be a constructor". Write `List.map (fun x -> Some x) [1; 2]` to get `[Some 1; Some 2]`. (Standard ML and Haskell would accept the original.)
:::

::: q mcq d2 id=dtt-06 sec=3
What type does OCaml give to the value `None` on its own?
- [ ] `unit`
- [ ] `int option`
- [x] `'a option`
- [ ] `option`
- [ ] `'a`
--- explanation
`None` belongs to every option type, so it is polymorphic, just as `[]` has type `'a list`. `option` on its own is not a type: it needs an argument.
:::

::: q mcq d2 id=dtt-07 sec=4
Given the backtracking `change` function from this lesson, what is `change [5; 2] 6`?
- [ ] `[5]`
- [ ] `[5; 1]`
- [x] `[2; 2; 2]`
- [ ] It raises `Change`
- [ ] `[]`
--- explanation
Trying 5 leaves 1, which cannot be made from 5s and 2s, so `Change` is raised and caught, and the search continues without 5s: three 2s. There is no 1p coin in the till, so `[5; 1]` is impossible.
:::

::: q mcq d2 id=dtt-08 sec=4 kind=detail
What type does OCaml infer for `let fail () = raise Oops`, where `exception Oops`?
- [ ] `unit -> unit`
- [ ] `unit -> exn`
- [x] `unit -> 'a`
- [ ] `exn -> 'a`
- [ ] `unit -> Oops`
--- explanation
`raise` never returns, so its result can be used at any type: `'a`. The argument `()` gives `unit`. The exception value has type `exn`, but the function does not return it.
:::

::: q mcq d2 id=dtt-09 sec=4 kind=detail
Which exception does `List.assoc "pear" [("apple", 1); ("fig", 2)]` raise?
- [ ] `Failure "assoc"`
- [x] `Not_found`
- [ ] `Invalid_argument "assoc"`
- [ ] `Match_failure`
- [ ] It returns `None`
--- explanation
`List.assoc` raises `Not_found` for a missing key. `List.hd []` is the one that raises `Failure "hd"`. The option-returning variant is `List.assoc_opt`.
:::

::: q mcq d3 id=dtt-10 sec=4
A function `f` raises `E` deep inside nested calls. Which handler catches it?
- [ ] The first `try … with E` that appears in the source file
- [ ] The `try` written closest to the `raise` in the source code, whether or not it is active
- [x] The most recently entered `try` that is still waiting for its expression and has a pattern matching `E`
- [ ] Every active handler for `E`, one after another
- [ ] None: exceptions can only be caught in the function that raises them
--- explanation
Handlers are chosen dynamically, by the order in which `try` expressions were entered at run time, not by where they appear in the text. Only one handler runs; if it does not re-raise, the computation continues from that `try`.
:::

::: q numeric d1 id=dtt-11 sec=5 answer=13 tol=0
A tree of type `'a tree` has 12 labels (that is, 12 `Br` nodes). How many `Lf` leaves does it have?
--- explanation
For every tree, $\text{leaves} = \text{count} + 1$, so the answer is **13**, whatever the tree's shape.
:::

::: q numeric d2 id=dtt-12 sec=5 answer=31 tol=0
What is the largest possible number of labels in a tree of type `'a tree` with depth 5?
--- explanation
$\text{count}(t) \le 2^{\text{depth}(t)} - 1 = 2^5 - 1 =$ **31**, with equality for the complete tree.
:::

::: q numeric d2 id=dtt-13 sec=5 answer=10 tol=0
What is the smallest possible depth of a tree holding 1,000 labels?
--- explanation
We need $2^d - 1 \ge 1000$, so $2^d \ge 1001$. $2^9 = 512$ is too small and $2^{10} = 1024$ is enough, so the minimum depth is **10**.
:::

::: q mcq d2 id=dtt-14 sec=6
For the tree `Br (5, Br (3, Lf, Br (4, Lf, Lf)), Br (8, Br (7, Lf, Lf), Lf))`, what is the postorder?
- [ ] 5, 3, 4, 8, 7
- [ ] 3, 4, 5, 7, 8
- [x] 4, 3, 7, 8, 5
- [ ] 4, 7, 3, 8, 5
- [ ] 5, 8, 7, 3, 4
--- explanation
Postorder lists the left subtree, then the right subtree, then the root. Left subtree (3 with right child 4): 4, 3. Right subtree (8 with left child 7): 7, 8. Then 5. The first option is preorder and the second inorder; the fourth interleaves the subtrees, which no depth-first traversal does.
:::

::: q numeric d2 id=dtt-15 sec=6 answer=210 tol=0
The `@`-based `inorder` is applied to a tree of 20 nodes in which every right subtree is `Lf`. Counting every cons made by `@`, how many conses does it perform?
--- explanation
$T(n) = T(n-1) + n$ with $T(0) = 0$, so $T(20) = 20 \times 21 / 2 =$ **210**. The accumulator version `inord` makes 20.
:::

::: q mcq d2 id=dtt-16 sec=6 kind=detail
Which equation is the specification used to prove the accumulator traversal `inord` correct?
- [ ] `inord (t, vs) = vs @ inorder t`
- [x] `inord (t, vs) = inorder t @ vs`, for all lists `vs`
- [ ] `inord (t, []) = rev (inorder t)`
- [ ] `inord (t, vs) = inorder t` for all `vs`
- [ ] `inord (t, vs) = preorder t @ vs`
--- explanation
The accumulator holds the elements that come after the tree's elements, so the tree's inorder is placed in front. The statement must hold for all `vs`, because the recursive calls change the accumulator.
:::

::: q mcq d2 id=dtt-17 sec=7 kind=detail
Why does the BST `lookup` in this lesson have type `string -> (string * 'a) tree -> 'a` rather than a fully polymorphic key type?
- [ ] Because `<` only works on strings
- [ ] Because trees can only hold strings
- [x] Because it raises `Missing b`, and the exception `Missing` was declared to carry a `string`
- [ ] Because pattern matching on pairs forces strings
- [ ] Because OCaml always infers `string` for keys
--- explanation
`<` is polymorphic in OCaml, and the delete function, which raises no keyed exception, has a polymorphic key type. The single use of `Missing of string` pins the key type down.
:::

::: q mcq d2 id=dtt-18 sec=7
Five distinct keys are inserted into an empty BST in increasing order. What is the depth of the resulting tree?
- [ ] 2
- [ ] 3
- [ ] 4
- [x] 5
- [ ] It depends on the keys
--- explanation
Each new key is larger than all the others, so it always goes to the far right, giving a right spine of depth 5. The best possible depth for 5 keys is 3.
:::

::: q mcq d3 id=dtt-19 sec=7
A BST of depth 12 holds 3,000 entries. How many new tree nodes can a functional `update` of an existing key create, at most?
- [ ] 1
- [x] 12
- [ ] About 1,500
- [ ] 3,000
- [ ] 0, because the update changes the tree in place
--- explanation
`update` rebuilds only the nodes on the path from the root to the key, which has at most 12 nodes in a tree of depth 12; all other subtrees are shared. Nothing is changed in place: the old tree survives.
:::

::: q mcq d2 id=dtt-20 sec=7
Which is a true statement about association lists as dictionaries, with `update` defined by consing a new pair on the front?
- [ ] Lookup is $O(\log n)$ if the keys are ordered
- [x] Update is $O(1)$, but the list grows with the number of updates, not the number of distinct keys
- [ ] Update removes the old pair, so the list never holds two pairs with the same key
- [ ] They require the keys to be ordered
- [ ] They cannot represent the empty dictionary
--- explanation
Old pairs stay in the list but are hidden, because lookup finds the newest pair first. Association lists need only equality on keys, and lookup is a linear search whatever the keys.
:::

::: q numeric d2 id=dtt-21 sec=8 answer=60 tol=0
In the Braun array `arr` holding 10, 20, …, 70 at subscripts 1 to 7, what is `sub (arr, 6)`?
--- explanation
6 is even: go left with $k = 3$. 3 is odd: go right with $k = 1$. Stop: the label there is **60**, which is $10 \times 6$ as expected.
:::

::: q mcq d2 id=dtt-22 sec=8
Which path from the root leads to subscript 13 in a Braun tree?
- [ ] Left, right, left
- [x] Right, left, right
- [ ] Right, right, left
- [ ] Left, left, right
- [ ] Right, left, right, right
--- explanation
13 is odd: right, $k = 6$. 6 is even: left, $k = 3$. 3 is odd: right, $k = 1$: stop. Equivalently, 13 is 1101 in binary; dropping the leading 1 leaves 101, read from the right as 1, 0, 1: right, left, right. Reading the bits from the left gives the tempting wrong answer for other subscripts, so always halve from the right.
:::

::: q mcq d3 id=dtt-23 sec=8 kind=detail
On the seven-element Braun array `arr`, what does `aupdate (arr, 9, 90)` do with the code given in this lesson?
- [ ] It raises `Subscript`, because 9 is more than one past the end
- [x] It succeeds and stores 90 at subscript 9, leaving subscript 8 empty, because the code checks only that the path does not hit a leaf too early
- [ ] It stores 90 at subscript 8
- [ ] It overwrites subscript 1
- [ ] It loops for ever
--- explanation
Subscript 9 is reached by right, left, then a leaf with $k = 1$, so a node is created. Subscript 8's position (left, left, left) is untouched. Keeping the array gap-free is the caller's responsibility unless the size is recorded.
:::

::: q numeric d2 id=dtt-24 sec=8 answer=10 tol=0
A Braun array holds elements at subscripts 1 to 1,000. What is the depth of its tree?
--- explanation
Subscript $k$ sits at depth $\lfloor \log_2 k \rfloor + 1$, the number of binary digits of $k$. The deepest is subscript 512 to 1000, with 10 binary digits, so the depth is **10**.
:::

::: q mcq d2 id=dtt-25 sec=9
An exam question asks you to prove that `count (mirror t) = count t`. Which outline earns full marks?
- [ ] Check the property on three example trees
- [ ] Induction on the depth with a single hypothesis about the left subtree
- [x] Structural induction: base case `Lf`; step for `Br (v, t1, t2)` using hypotheses for both `t1` and `t2`, with each line justified by a defining equation
- [ ] Argue that mirroring does not change the labels, so it cannot change the count
- [ ] Prove it for complete trees using $2^d - 1$
--- explanation
Examples are not a proof; one hypothesis is not enough because both subtrees are recursive; the informal argument is a reason, not a proof; complete trees are a special case.
:::

::: q numeric d2 id=dtt-26 sec=3 answer=12 tol=0
Using `area` from the worked examples, what is `area (Triangle (5.0, 5.0, 6.0))`?
--- explanation
$s = 8$, and $\sqrt{8 \times 3 \times 3 \times 2} = \sqrt{144} =$ **12**.
:::

::: q written d2 id=dtt-27 sec=3 marks=5
Declare an OCaml datatype `prop` for propositional formulas built from named variables (strings), `Not`, `And` and `Or`. Then write `vars : prop -> string list`, returning the variable names in a formula from left to right (repeats allowed), and state its type and the number of recursive calls in each case.
--- markscheme
- B1 Correct datatype with a constructor carrying a string and recursive constructors for `Not` (one formula) and `And`, `Or` (pairs of formulas).
- B1 Correct base case: a variable gives a one-element list.
- B1 `Not` case makes one recursive call.
- B1 `And` and `Or` cases make two recursive calls and join the results with `@` in left-to-right order.
- B1 States the type `prop -> string list` and notes the match is exhaustive.
--- model
```ocaml
type prop =
  | Var of string
  | Not of prop
  | And of prop * prop
  | Or of prop * prop

let rec vars = function
  | Var s -> [s]
  | Not p -> vars p
  | And (p, q) -> vars p @ vars q
  | Or (p, q) -> vars p @ vars q
```
The type is `prop -> string list`. The `Var` case makes no recursive call, `Not` makes one, and `And` and `Or` make two, one per recursive component; every constructor is covered, so the match is exhaustive. For example `vars (And (Var "p", Not (Or (Var "q", Var "p"))))` is `["p"; "q"; "p"]`.
--- explanation
One case per constructor and one recursive call per recursive component is the template for every function on a recursive datatype.
:::

::: q written d3 id=dtt-28 sec=5 marks=5
Prove by structural induction that for every tree `t` of type `'a tree`, $\text{count}(t) \le 2^{\text{depth}(t)} - 1$.
--- markscheme
- B1 States the property $P(t)$ and proves the base case $\text{count}(\texttt{Lf}) = 0 = 2^0 - 1$.
- M1 Assumes $P(t_1)$ and $P(t_2)$ for the inductive step on `Br (v, t1, t2)`.
- M1 Uses $\text{depth}(t_i) \le d - 1$ where $d = 1 + \max(\text{depth}\ t_1, \text{depth}\ t_2)$, and that $2^x$ is increasing, to get $\text{count}(t_i) \le 2^{d-1} - 1$.
- A1 Concludes $1 + \text{count}(t_1) + \text{count}(t_2) \le 1 + 2(2^{d-1} - 1) = 2^d - 1$.
- B1 States the conclusion for all trees by structural induction.
--- model
Let $P(t)$ be $\text{count}(t) \le 2^{\text{depth}(t)} - 1$. Base: $\text{count}(\texttt{Lf}) = 0$ and $2^{\text{depth}(\texttt{Lf})} - 1 = 2^0 - 1 = 0$, so $P(\texttt{Lf})$ holds. Step: assume $P(t_1)$ and $P(t_2)$, and let $d = \text{depth}(\texttt{Br}(v, t_1, t_2)) = 1 + \max(\text{depth}\ t_1, \text{depth}\ t_2)$. Then $\text{depth}(t_i) \le d - 1$, so since $2^x$ is increasing, $\text{count}(t_i) \le 2^{\text{depth}(t_i)} - 1 \le 2^{d-1} - 1$ for $i = 1, 2$. Hence $\text{count}(\texttt{Br}(v, t_1, t_2)) = 1 + \text{count}(t_1) + \text{count}(t_2) \le 1 + 2(2^{d-1} - 1) = 2^d - 1$, which is $P(\texttt{Br}(v, t_1, t_2))$. By structural induction, $P(t)$ holds for every tree. $\blacksquare$
--- explanation
The key move is bounding both subtrees by the same $2^{d-1} - 1$, using the larger of the two depths.
:::

::: q written d3 id=dtt-29 sec=7 marks=6
Write `count_range : 'a -> 'a -> 'a tree -> int` for binary search trees of keys (no values), so that `count_range lo hi t` returns the number of keys $k$ in `t` with `lo <= k <= hi`. Your function must use the ordering invariant to avoid visiting subtrees that cannot contain keys in range. Explain why it is correct and state its cost on a balanced tree when few keys are in range.
--- markscheme
- B1 Base case `Lf -> 0`.
- B1 If the root key is below `lo`, recurse only on the right subtree.
- B1 If the root key is above `hi`, recurse only on the left subtree.
- B1 Otherwise count 1 and recurse on both subtrees.
- B1 Correctness justified by the ordering invariant (all of the left subtree is less than the root, all of the right subtree greater).
- B1 Cost: proportional to the depth plus the number of keys reported, so $O(\log n + m)$ on a balanced tree with $m$ keys in range.
--- model
```ocaml
let rec count_range lo hi = function
  | Lf -> 0
  | Br (k, t1, t2) ->
      if k < lo then count_range lo hi t2
      else if hi < k then count_range lo hi t1
      else 1 + count_range lo hi t1 + count_range lo hi t2
```
If `k < lo`, every key in the left subtree is less than `k`, hence less than `lo`, so none is in range and only the right subtree can contribute; symmetrically if `k > hi`. Otherwise `k` itself is in range and both subtrees may contain keys in range. For the tree built from 5, 3, 8, 4, 7, `count_range 4 7` gives 3 (the keys 4, 5 and 7). The calls that discard a subtree follow at most two root-to-leaf paths (one along the lower boundary, one along the upper), and every other call is made at a key in range or at one of its leaves, so the cost is $O(\text{depth} + m)$ where $m$ is the number of keys in range: $O(\log n + m)$ when the tree is balanced.
--- explanation
Range queries are the classic reason to prefer a search tree to a hash table: the ordering lets you skip whole subtrees.
:::
