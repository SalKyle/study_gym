---
id: cam1.foundations-of-computer-science-.lists-and-pattern-matching
title: Lists and pattern matching
version: 1
updated: 2026-12-27
minutes: 120
---
# Objectives
- Build OCaml lists with `[]` and `::`, read list types such as `int list`, `'a list` and `(int * char) list`, and explain why every element of a list must have the same type.
- Picture a list as a chain of cons cells in memory, and explain which operations copy cells and which share them.
- Write functions over lists by pattern matching, using `match`, `function`, wildcards, nested patterns and patterns on pairs, and act on the compiler's warnings about non-exhaustive and unused cases.
- Write and compare the naive and accumulator versions of `length` and `rev`, and justify their costs: $O(n)$ against $O(n)$ with constant stack, and $O(n^2)$ against $O(n)$.
- Write `append`, `take`, `drop`, `member`, `zip` and `unzip`, and state the cost of each.
- Prove properties of list functions by structural induction, including statements that need a generalised hypothesis.
- Solve a combinatorial search problem (making change) by recursion over a list of choices.

# Prerequisites
- Expressions, types and recursion in OCaml (the previous lesson in this track): `let`, `let rec`, function types, currying, polymorphic types such as `'a -> 'a`, and accumulators.
- Proof by induction on the natural numbers. Structural induction on lists, introduced here, is the same idea with a different notion of "smaller".

# Why lists come next
After numbers and functions, the Foundations of Computer Science course turns to lists. Lecture 3 of the current course covers basic list operations, append, and efficient against naive versions of length and reverse; lecture 4 continues with take and drop, pattern matching with zip and unzip, polymorphism and the "making change" example. These two lectures are where functional programming starts to feel like programming, because a list is the first data structure that can hold an unbounded amount of information.

Lists matter for three reasons that run through the whole Tripos.

- **They are the simplest recursive data structure.** A list is either empty, or an element followed by a smaller list. That one sentence tells you how to write every function on lists (a case for empty, a case for non-empty that recurses on the smaller list) and how to prove every theorem about them (structural induction). Trees, in a later lecture, follow exactly the same pattern with two smaller pieces instead of one.
- **They introduce pattern matching.** OCaml lets you write a function by describing the *shapes* its input can take, and the compiler checks that you have covered every shape. This is one of the most loved features of ML-family languages, and it is now spreading to Python (`match` statements since 3.10), Java (pattern matching for `switch`) and Rust.
- **They are the first place where cost is subtle.** Reversing a list looks trivial, yet the obvious definition takes time proportional to the *square* of the list's length. Understanding why, and how to fix it, is the bridge from the previous lesson on recursion to the next one on complexity.

In Python you have used lists already, but a Python list is really a resizable array: you can index any position in constant time and overwrite elements in place. An OCaml list is quite different. It is **immutable** (once built it never changes) and **singly linked** (you can only walk it from the front). These are not limitations to put up with; they are what make lists safe to share, easy to reason about, and perfectly suited to recursion. But they mean that some habits from Python, such as `xs[i]` in a loop, are the wrong way to think here.

Pause and predict: if lists can only be walked from the front, which of these do you expect to be cheap and which expensive: getting the first element, getting the last element, adding an element at the front, adding an element at the back?

# Building lists
An OCaml list is written with square brackets and semicolons. The toplevel tells you its type:

```ocaml
# [3; 5; 9];;
- : int list = [3; 5; 9]
# ["a"; "b"];;
- : string list = ["a"; "b"]
# [(1, "one"); (2, "two")];;
- : (int * string) list = [(1, "one"); (2, "two")]
# [[1; 2]; []; [3]];;
- : int list list = [[1; 2]; []; [3]]
```

Every element of a list must have the **same type**. `int list` is read "list of `int`", and the type is written after, as in `int list list` (a list of lists of integers). Trying to mix types is a compile-time error:

```text
# 1 :: ["a"];;
Error: This expression has type string but an expression was expected of type
         int
```

If you need mixed data, you use a list of pairs or, later, a list of values of your own datatype.

**The two constructors.** The bracket notation is only shorthand. Underneath, every list is built from exactly two things:

- `[]`, pronounced "nil", the **empty list**;
- `x :: xs`, pronounced "x cons xs", the list whose **head** is `x` and whose **tail** is the list `xs`.

```ocaml
# 3 :: [5; 9];;
- : int list = [3; 5; 9]
# 1 :: 2 :: 3 :: [];;
- : int list = [1; 2; 3]
# [];;
- : 'a list = []
```

The operator `::` groups to the **right**, so `1 :: 2 :: 3 :: []` means `1 :: (2 :: (3 :: []))`. That is the only sensible reading, because the right operand of `::` must be a list. The notation `[1; 2; 3]` is just a convenient way to write that nested expression.

Notice the type of `[]`: it is `'a list`, a polymorphic type. The empty list can be an empty list of anything, which is why `[]` can end an `int list` and a `string list` alike.

**A trap with commas.** Elements are separated by semicolons. If you write a comma, you build a tuple instead:

```ocaml
# [1, 2];;
- : (int * int) list = [(1, 2)]
```

That is a list with **one** element, the pair `(1, 2)`. Python habits make this the commonest beginner's slip in the first week.

**Lists in memory.** It helps enormously to picture what a list is in the computer. Each `::` creates a small block of memory called a **cons cell**, holding two things: the head value and a pointer to the tail. The empty list is a special constant. So `[1; 2; 3]` is a chain of three cells, the last pointing to `[]`. Getting the head (`List.hd`) or the tail (`List.tl`) of a list just reads one field of the first cell, so it takes constant time, $O(1)$. Putting a new element on the front (`x :: xs`) allocates one new cell pointing at the existing list, also $O(1)$, and **the old list is not copied or changed**: the new list and the old one share all of the old cells.

This sharing is safe precisely because lists are immutable. In Python, if two variables refer to the same list and one of them appends to it, both see the change. In OCaml nothing can ever change a cons cell, so sharing can never cause a surprise.

The answer to the opening prediction follows. Getting the first element and adding at the front are $O(1)$. Getting the last element means walking along the whole chain, $O(n)$. Adding at the back means building a new chain with the extra element, which (as we will see with append) copies all $n$ cells: also $O(n)$.

**Head and tail are partial.** `List.hd` and `List.tl` are defined for non-empty lists only. On `[]` they raise an exception:

```ocaml
# List.hd [3; 5; 9];;
- : int = 3
# List.tl [3; 5; 9];;
- : int list = [5; 9]
# List.hd [];;
Exception: Failure "hd".
```

Functions that fail on some inputs are called **partial**. Good OCaml style rarely calls `List.hd` and `List.tl` directly, because pattern matching (the next section) lets you take a list apart and handle the empty case in the same breath, with the compiler checking that you did.

**Strings are not lists.** In some languages (Haskell, for example) a string is a list of characters. In OCaml, `string` is a separate type, stored compactly as an array of bytes, and `char list` is something else. You can convert between them (`List.init (String.length s) (String.get s)` turns a string into a `char list`), but you should not expect list functions to work on strings directly. The course mentions strings at the end of the lists lecture for exactly this reason.

# Pattern matching
Here is the first function on lists, a test for emptiness:

```ocaml
# let null = function [] -> true | _ :: _ -> false;;
val null : 'a list -> bool = <fun>
# null [];;
- : bool = true
```

The keyword `function` introduces a function defined by cases. Each case has a **pattern** on the left of `->` and an expression on the right. When the function is applied, OCaml tries the patterns **from top to bottom** and uses the first one that matches. A pattern can contain:

- **constructors**, such as `[]` and `::`, which must match the shape of the value;
- **variables**, such as `x` or `xs`, which match anything and give it a name for use on the right-hand side;
- the **wildcard** `_`, which matches anything and gives it no name (use it to say "I do not care what this is");
- **constants** such as `0` or `'a'`, **tuples** such as `(x, y)`, and **nested** patterns such as `x :: y :: rest`.

`function` is shorthand for a one-argument function that immediately matches on its argument. The longer form uses `match … with`, which can match any expression, including a tuple of several values:

```ocaml
let rec sum xs =
  match xs with
  | [] -> 0
  | x :: xs' -> x + sum xs'
```

Both forms are used in the course notes. Use `function` when the function's last argument is the thing you are matching, and `match` when you need to match on something else (several arguments at once, or a computed value). A leading `|` before the first case is optional and conventional.

**Patterns are the shape of the data.** Because a list is either `[]` or `x :: xs`, a function with one case for each covers every possible list. Pattern matching makes this exhaustive case analysis visible and checked. Compare the Python habit:

```python
def total(xs):
    if len(xs) == 0:
        return 0
    return xs[0] + total(xs[1:])
```

The Python version tests a condition, then separately extracts the head and the tail, and nothing checks that the extraction is only done when the list is non-empty. The OCaml pattern does test and extraction in one step, and the compiler checks the cases.

**Exhaustiveness warnings.** If your cases miss a shape, OCaml warns you and even shows you an example of an input you forgot:

```text
# let h = function [] -> 0 | [x] -> x;;
Warning 8 [partial-match]: this pattern-matching is not exhaustive.
Here is an example of a case that is not matched:
_::_::_
val h : int list -> int = <fun>
```

Here `[x]` is a pattern for a list of exactly one element (it is the same as `x :: []`), and the warning says lists of two or more elements, `_::_::_`, are not handled. The function is still accepted, but calling it on such a list raises the exception `Match_failure`. Treat this warning as an error in your own code: either add the missing case, or decide deliberately that the input is impossible and say why.

**Unused-case warnings.** Because patterns are tried in order, a case can be made unreachable by an earlier, more general one:

```text
# let g = function
  | x :: _ -> x
  | [] -> 0
  | [y] -> y;;
Warning 11 [redundant-case]: this match case is unused.
val g : int list -> int = <fun>
```

The first case already matches every non-empty list, so `[y]` can never be reached. The rule of thumb: **put specific patterns before general ones**.

**Nested patterns** let a function look more than one element ahead. This function adds the first two elements when there are at least two:

```ocaml
# let f = function [] -> 0 | [x] -> x | x :: y :: _ -> x + y;;
val f : int list -> int = <fun>
# f [7];;
- : int = 7
# f [7; 8; 9];;
- : int = 15
```

The three cases, "empty", "exactly one", "two or more", cover every list, so there is no warning.

**Naming a whole pattern with `as`.** Sometimes you want both the pieces and the whole. The pattern `x :: xs as l` matches a non-empty list, names its head `x` and tail `xs`, and names the whole list `l`. This saves rebuilding `x :: xs` on the right-hand side, which would allocate a fresh cell. You will see it in `drop` below, and in this test for a sorted list:

```ocaml
let rec is_sorted = function
  | x :: (y :: _ as rest) -> x <= y && is_sorted rest
  | _ -> true
```

`is_sorted [1; 2; 2; 5]` is `true` and `is_sorted [1; 3; 2]` is `false`. The second case, a wildcard, catches the empty list and the one-element list, both of which are trivially sorted.

**Matching on several values at once.** To recurse over two lists together, match on the pair:

```ocaml
let rec interleave xs ys =
  match xs, ys with
  | [], ys -> ys
  | xs, [] -> xs
  | x :: xs', y :: ys' -> x :: y :: interleave xs' ys'
```

`interleave [1; 3; 5; 7] [2; 4]` is `[1; 2; 3; 4; 5; 7]`. The three cases cover every combination: first list empty, second empty, both non-empty. (When both are empty, the first case catches it.)

Pause and predict: what type does OCaml infer for `null`, and why is it polymorphic? (Answer: `'a list -> bool`, because the function never looks inside an element, so it works for lists of anything.)

# Length, two ways
The length of a list is the first real example of recursion over a list, and the course uses it to repeat the lesson of the previous lecture: the obvious version uses stack space, an accumulator version does not.

**The naive version.**

```ocaml
# let rec nlength = function
    | [] -> 0
    | _ :: xs -> 1 + nlength xs;;
val nlength : 'a list -> int = <fun>
# nlength [10; 20; 30];;
- : int = 3
```

The definition reads like the mathematics: the empty list has length 0; a list with a head and a tail has length one more than the tail. Its type, `'a list -> int`, shows it works for lists of any type, because it never inspects the elements (the wildcard `_` says so).

Evaluate it by substitution:

`nlength [10; 20; 30]` → `1 + nlength [20; 30]` → `1 + (1 + nlength [30])` → `1 + (1 + (1 + nlength []))` → `1 + (1 + (1 + 0))` → `3`.

As with `fact` in the previous lesson, the additions pile up waiting for the recursion to return. The time is proportional to the length $n$ (one call per cell), and so is the stack space. For long lists the stack runs out: in the OCaml 4.14.1 toplevel used to test this lesson, `nlength` of a 100,000-element list worked, but a 1,000,000-element list gave "Stack overflow during evaluation".

**The accumulator version.** Carry the count so far as an extra argument:

```ocaml
# let rec addlen n = function
    | [] -> n
    | _ :: xs -> addlen (n + 1) xs;;
val addlen : int -> 'a list -> int = <fun>
# let length xs = addlen 0 xs;;
val length : 'a list -> int = <fun>
# length ['a'; 'b'; 'c'; 'd'];;
- : int = 4
```

The recursive call is now the last thing `addlen` does, a tail call, so it runs in constant stack space. In the same toplevel, `addlen 0` on a list of ten million elements returned `10000000` at once. The time is still $O(n)$: there is no way to know the length of a linked list without visiting every cell.

The correctness statement for the accumulator version must be generalised, exactly as for `fact_iter`: for every list `xs` and every integer `n`, `addlen n xs = n + nlength xs`. We will prove it in the section on structural induction.

The course's own advice is worth repeating: do not add accumulators by habit. `nlength` is clearer, and for short lists it is perfectly good. The accumulator earns its place when lists may be long, or, as with reversal below, when it changes the complexity class.

# Append and sharing
Joining two lists end to end is called **append**. OCaml provides it as the infix operator `@`, and it is instructive to write it yourself:

```ocaml
# let rec append xs ys =
    match xs with
    | [] -> ys
    | x :: xs' -> x :: append xs' ys;;
val append : 'a list -> 'a list -> 'a list = <fun>
# append [1; 2] [3; 4; 5];;
- : int list = [1; 2; 3; 4; 5]
# [1; 2] @ [3; 4; 5];;
- : int list = [1; 2; 3; 4; 5]
```

The recursion is on the **first** list only. Appending to the empty list gives the second list unchanged. Appending to `x :: xs'` puts `x` on the front of the result of appending `xs'`. The second list `ys` is never taken apart: it is passed down unchanged and becomes the tail at the bottom.

**What it costs.** `append xs ys` makes one call and one cons for each element of `xs`, so its time is $O(n)$ where $n$ is the length of the **first** argument, whatever the length of the second. It is not tail recursive (the cons waits for the recursive call), so it also uses $O(n)$ stack.

**What it copies.** This is the key picture. The result of `xs @ ys` must end with the elements of `ys`, and `ys` cannot be changed, so the result can simply *point at* the existing `ys`. But the elements of `xs` must now be followed by `ys` rather than by `[]`, and the last cell of `xs` cannot be changed to point somewhere else, so every cell of `xs` has to be **copied**. The toplevel can confirm this with physical equality `==`, which asks whether two values are the same block of memory:

```ocaml
# let xs = [1; 2; 3];;
val xs : int list = [1; 2; 3]
# let ys = [4; 5];;
val ys : int list = [4; 5]
# let zs = xs @ ys;;
val zs : int list = [1; 2; 3; 4; 5]
# List.tl (List.tl (List.tl zs)) == ys;;
- : bool = true
# zs == xs;;
- : bool = false
```

After three tails, `zs` *is* `ys`, the very same cells. But `zs` is not `xs`: its first three cells are new copies.

::: viz svg | `zs = xs @ ys` in memory. Follow the arrows: the three cells of `xs` are copied (bottom row, dashed outline) because their last pointer must change, while the cells of `ys` are shared, not copied. Notice that the cost depends only on the length of `xs`.
<svg viewBox="0 0 560 250" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="14">
<defs><marker id="ar" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="currentColor"/></marker></defs>
<text x="10" y="45" fill="currentColor">xs</text>
<line x1="32" y1="40" x2="58" y2="40" stroke="currentColor" marker-end="url(#ar)"/>
<rect x="60" y="25" width="30" height="30" fill="none" stroke="currentColor"/><rect x="90" y="25" width="30" height="30" fill="none" stroke="currentColor"/><text x="70" y="45" fill="currentColor">1</text>
<line x1="105" y1="40" x2="148" y2="40" stroke="currentColor" marker-end="url(#ar)"/>
<rect x="150" y="25" width="30" height="30" fill="none" stroke="currentColor"/><rect x="180" y="25" width="30" height="30" fill="none" stroke="currentColor"/><text x="160" y="45" fill="currentColor">2</text>
<line x1="195" y1="40" x2="238" y2="40" stroke="currentColor" marker-end="url(#ar)"/>
<rect x="240" y="25" width="30" height="30" fill="none" stroke="currentColor"/><rect x="270" y="25" width="30" height="30" fill="none" stroke="currentColor"/><text x="250" y="45" fill="currentColor">3</text>
<line x1="285" y1="40" x2="318" y2="40" stroke="currentColor" marker-end="url(#ar)"/>
<text x="322" y="45" fill="currentColor">[ ]</text>
<text x="380" y="105" fill="currentColor">ys</text>
<line x1="402" y1="115" x2="402" y2="133" stroke="currentColor" marker-end="url(#ar)"/>
<rect x="390" y="135" width="30" height="30" fill="none" stroke="currentColor"/><rect x="420" y="135" width="30" height="30" fill="none" stroke="currentColor"/><text x="400" y="155" fill="currentColor">4</text>
<line x1="435" y1="150" x2="468" y2="150" stroke="currentColor" marker-end="url(#ar)"/>
<rect x="470" y="135" width="30" height="30" fill="none" stroke="currentColor"/><rect x="500" y="135" width="30" height="30" fill="none" stroke="currentColor"/><text x="480" y="155" fill="currentColor">5</text>
<line x1="515" y1="165" x2="515" y2="198" stroke="currentColor" marker-end="url(#ar)"/>
<text x="505" y="215" fill="currentColor">[ ]</text>
<text x="10" y="215" fill="currentColor">zs</text>
<line x1="32" y1="210" x2="58" y2="210" stroke="currentColor" marker-end="url(#ar)"/>
<rect x="60" y="195" width="30" height="30" fill="none" stroke="currentColor" stroke-dasharray="4 3"/><rect x="90" y="195" width="30" height="30" fill="none" stroke="currentColor" stroke-dasharray="4 3"/><text x="70" y="215" fill="currentColor">1</text>
<line x1="105" y1="210" x2="148" y2="210" stroke="currentColor" marker-end="url(#ar)"/>
<rect x="150" y="195" width="30" height="30" fill="none" stroke="currentColor" stroke-dasharray="4 3"/><rect x="180" y="195" width="30" height="30" fill="none" stroke="currentColor" stroke-dasharray="4 3"/><text x="160" y="215" fill="currentColor">2</text>
<line x1="195" y1="210" x2="238" y2="210" stroke="currentColor" marker-end="url(#ar)"/>
<rect x="240" y="195" width="30" height="30" fill="none" stroke="currentColor" stroke-dasharray="4 3"/><rect x="270" y="195" width="30" height="30" fill="none" stroke="currentColor" stroke-dasharray="4 3"/><text x="250" y="215" fill="currentColor">3</text>
<path d="M285,210 C340,210 340,150 388,150" fill="none" stroke="currentColor" marker-end="url(#ar)"/>
<text x="120" y="120" fill="currentColor" font-size="12">copied: 3 new cells</text>
<text x="400" y="235" fill="currentColor" font-size="12">shared: 0 new cells</text>
</svg>
:::

Two practical consequences follow.

- **Adding at the back is expensive.** `xs @ [x]` copies all of `xs` to add one element, $O(n)$. Adding at the front, `x :: xs`, is $O(1)$. If you build a list by repeatedly adding at the back, you will pay $1 + 2 + \cdots + n$, which is quadratic. The standard trick is to build the list backwards with `::` and reverse it once at the end.
- **The order of a chain of appends matters.** `(ps @ qs) @ rs` copies `ps` twice (once into the inner result, and that result again in the outer append), while `ps @ (qs @ rs)` copies each of `ps` and `qs` once. OCaml's `@` groups to the right, so `ps @ qs @ rs` means the cheaper `ps @ (qs @ rs)`.

# Reversing a list
Reversal is the course's showpiece example, because the natural definition is surprisingly slow and the fix is beautiful.

**The naive version.** To reverse `x :: xs`, reverse `xs` and put `x` at the end:

```ocaml
# let rec nrev = function
    | [] -> []
    | x :: xs -> nrev xs @ [x];;
val nrev : 'a list -> 'a list = <fun>
# nrev [1; 2; 3; 4];;
- : int list = [4; 3; 2; 1]
```

It is obviously correct. It is also slow. Step through it to see why.

::: viz steps | Evaluating `nrev [1; 2; 3]`. Press Next and count the cons operations at each append: the lists being copied get longer and longer, so the work grows like $1 + 2 + 3 + \cdots$.
$$\texttt{nrev [1; 2; 3]}$$
The list is `1 :: [2; 3]`, so the second case applies: reverse the tail, then append `[1]`.
--- step
$$\texttt{nrev [2; 3] @ [1]}$$
The append must wait until `nrev [2; 3]` is known.
--- step
$$(\texttt{nrev [3] @ [2]})\texttt{ @ [1]}$$
--- step
$$((\texttt{nrev [] @ [3]})\texttt{ @ [2]})\texttt{ @ [1]}$$
Base case reached: `nrev [] = []`.
--- step
$$((\texttt{[] @ [3]})\texttt{ @ [2]})\texttt{ @ [1]}$$
Now the appends run, innermost first. Building the singletons `[3]`, `[2]`, `[1]` cost one cons each: 3 conses so far.
--- step
$$(\texttt{[3] @ [2]})\texttt{ @ [1]}$$
`[] @ [3]` copies nothing: 0 conses.
--- step
$$\texttt{[3; 2] @ [1]}$$
`[3] @ [2]` copies one cell: 1 cons.
--- step
$$\texttt{[3; 2; 1]}$$
`[3; 2] @ [1]` copies two cells: 2 conses. Total: $3 + 0 + 1 + 2 = 6 = \tfrac{3 \times 4}{2}$ conses for a list of length 3.
:::

**Counting the cost exactly.** Let $C(n)$ be the number of conses `nrev` performs on a list of length $n$. The base case does none: $C(0) = 0$. For a list of length $n \ge 1$, `nrev` reverses the tail (cost $C(n-1)$), builds the singleton `[x]` (one cons), and appends a list of length $n - 1$ to it (cost $n - 1$ conses). So

$$C(n) = C(n-1) + 1 + (n - 1) = C(n-1) + n.$$

Unrolling, $C(n) = n + (n - 1) + \cdots + 1 + 0 = \dfrac{n(n+1)}{2}$. For $n = 1{,}000$ that is 500,500 conses, and for a list of a million elements about $5 \times 10^{11}$, which would take many minutes. This is **quadratic** time, $O(n^2)$. (Running an instrumented version that counts every cons in the OCaml toplevel gives 0, 1, 3, 6, 10 for lengths 0 to 4, 55 for length 10, 5,050 for length 100 and 500,500 for length 1,000, exactly as the formula predicts.)

**The efficient version.** The idea is the one you would use to reverse a pile of plates: take plates off the top of one pile and put them on top of another. With lists, take the head off the first list and cons it onto an accumulator:

```ocaml
# let rec rev_app xs ys =
    match xs with
    | [] -> ys
    | x :: xs' -> rev_app xs' (x :: ys);;
val rev_app : 'a list -> 'a list -> 'a list = <fun>
# let rev xs = rev_app xs [];;
val rev : 'a list -> 'a list = <fun>
# rev [1; 2; 3; 4];;
- : int list = [4; 3; 2; 1]
```

Trace it: `rev_app [1; 2; 3] []` → `rev_app [2; 3] [1]` → `rev_app [3] [2; 1]` → `rev_app [] [3; 2; 1]` → `[3; 2; 1]`. Each step does one cons and one tail call. So `rev` on a list of length $n$ makes exactly $n$ conses: **linear** time, $O(n)$, and constant stack space because the recursion is a tail call.

The course notes call this a **reduction in strength**: an expensive operation (append, costing up to $n$ conses) is replaced by a cheap one (cons, costing exactly one). The accumulator here does more than save stack space, as in `length`. It changes the complexity class from quadratic to linear.

The name `rev_app` describes what it computes in general: `rev_app xs ys` is the reverse of `xs` followed by `ys`, that is `nrev xs @ ys`. You will prove this in the stretch problem, and it is the key to proving `rev` correct.

::: viz plot x=0:40 y=0:820 | Conses performed against list length $n$. The curve is naive `nrev`, $n(n+1)/2$; the straight line is `rev`, $n$. Drag $k$ to scale the linear cost by a constant factor and notice that, however large you make $k$, the quadratic curve always overtakes it eventually: find where they cross when $k = 10$ (at $n = 19$).
nrev = x*(x+1)/2
rev = k*x
param k = 1 [1, 20]
:::

Pause and predict: in the plot, with $k = 20$, where does the curve overtake the line? (Solve $n(n+1)/2 = 20n$: $n + 1 = 40$, so $n = 39$.) A constant factor changes where the crossing happens, never whether it happens. That is the central message of the next lesson on $O$-notation.

# Structural induction on lists
To prove that a property holds for every natural number, you prove it for 0 and show that it passes from $k$ to $k + 1$. Lists are built in the same way, from `[]` by repeatedly adding a head with `::`, so the same principle applies.

**Structural induction on lists.** To prove that a property $P(xs)$ holds for every finite list `xs`, prove:

- **base case**: $P([\,])$;
- **inductive step**: for every element `x` and list `xs`, if $P(xs)$ then $P(x :: xs)$.

Why is this valid? Every finite list is either `[]` or `x :: xs` for a strictly shorter list `xs`. So it is ordinary induction on the length of the list, and it matches the shape of every recursive function on lists: a case for `[]`, and a case for `x :: xs` that calls itself on `xs`.

**A first proof: the length of an append.** Claim: for all lists `xs` and `ys`,

$$\texttt{nlength (xs @ ys)} = \texttt{nlength xs} + \texttt{nlength ys}.$$

Fix `ys` and use induction on `xs`, the list `@` recurses on.

*Base case.* `nlength ([] @ ys) = nlength ys = 0 + nlength ys = nlength [] + nlength ys`, using the first case of `append` and then the first case of `nlength`.

*Inductive step.* Assume the claim for `xs`. Then

`nlength ((x :: xs) @ ys)` $=$ `nlength (x :: (xs @ ys))` (second case of append)
$= 1 +$ `nlength (xs @ ys)` (second case of nlength)
$= 1 +$ `nlength xs + nlength ys` (inductive hypothesis)
$=$ `nlength (x :: xs) + nlength ys` (second case of nlength, backwards).

So the claim holds for all `xs`, and since `ys` was arbitrary, for all `ys`. $\blacksquare$

Look at the shape of that proof. Each step is justified by a single equation from a definition or by the hypothesis. That is the standard expected in a Tripos answer: every line has a reason.

**Choosing the variable.** The proof went by induction on `xs`, not `ys`, because `append` is defined by recursion on its first argument. Inducting on `ys` would leave you with `xs @ (y :: ys)`, about which the definition of `append` says nothing directly. A reliable rule: **do induction on the argument the function recurses on.**

**Generalising the hypothesis.** Now prove the accumulator length correct: for all `xs` and all `n`, `addlen n xs = n + nlength xs`.

*Base case.* `addlen n [] = n = n + 0 = n + nlength []`.

*Inductive step.* Assume, for a particular `xs`, that `addlen m xs = m + nlength xs` **for every integer `m`**. Then

`addlen n (x :: xs)` $=$ `addlen (n + 1) xs` (definition)
$= (n + 1) +$ `nlength xs` (hypothesis, with $m = n + 1$)
$= n + (1 +$ `nlength xs`$) = n +$ `nlength (x :: xs)`.

Taking $n = 0$ gives `length xs = nlength xs`. $\blacksquare$

The step used the hypothesis with a **different** accumulator, $n + 1$ instead of $n$. That only works because the hypothesis was stated "for every `m`". If you try to prove just `addlen 0 xs = nlength xs`, the induction gets stuck, because the step produces `addlen 1 xs`, about which a hypothesis about `addlen 0` says nothing. This is the same lesson as with `fact_iter`, and it appears in almost every proof about an accumulator function: **state the invariant for all values of the accumulator.**

**A caution about overflow and termination.** Structural induction proves properties of finite lists. OCaml lists are always finite (you cannot build an infinite one with `::` alone), so this is no restriction for now. When the course reaches lazy lists, which can be infinite, induction no longer applies directly. And as in the previous lesson, a proof about mathematical integers is only a proof about OCaml's `int` if nothing overflows, which for lengths of lists that fit in memory is never a concern.

# Taking, dropping and searching
The second lists lecture adds functions that cut a list at a position, and a search.

**Take and drop.** `take i xs` returns the first `i` elements of `xs`; `drop i xs` returns what is left after removing them.

```ocaml
# let rec take i = function
    | [] -> []
    | x :: xs -> if i > 0 then x :: take (i - 1) xs else [];;
val take : int -> 'a list -> 'a list = <fun>
# let rec drop i = function
    | [] -> []
    | x :: xs as l -> if i > 0 then drop (i - 1) xs else l;;
val drop : int -> 'a list -> 'a list = <fun>
# take 3 [10; 20; 30; 40; 50];;
- : int list = [10; 20; 30]
# drop 3 [10; 20; 30; 40; 50];;
- : int list = [40; 50]
```

Read the cases carefully, because the boundary behaviour is often examined.

- If the list runs out first, both stop quietly: `take 10 [1; 2]` is `[1; 2]` and `drop 10 [1; 2]` is `[]`. Neither raises an exception.
- If `i` is zero or negative, `take` returns `[]` and `drop` returns the whole list: `take 0 [1; 2]` is `[]` and `drop (-1) [1; 2]` is `[1; 2]`.
- `drop` uses the `as l` pattern so that it can return the remaining list itself, shared, rather than rebuilding `x :: xs`.

**Their costs differ in an instructive way.** `take i xs` copies the first `i` cells (it must, because they now end in `[]`), so it takes $O(i)$ time and $O(i)$ space, and it is not tail recursive: each cons waits for the recursive call. `drop i xs` copies nothing; it simply walks past `i` cells and returns the rest, which is shared with the original. Its recursive call is a tail call, so it takes $O(i)$ time and $O(1)$ space. The course notes describe `drop` as iterative and faster than `take` by a constant factor.

A good sanity check is the identity `take i xs @ drop i xs = xs`, which you will prove in a worked example.

**Membership.** Linear search for an element:

```ocaml
# let rec member x = function
    | [] -> false
    | y :: l -> x = y || member x l;;
val member : 'a -> 'a list -> bool = <fun>
# member 4 [1; 3; 4; 7];;
- : bool = true
```

Two points. First, `||` evaluates its right operand only if the left is false, so the search stops as soon as `x` is found, and the recursive call is in tail position. Second, the type `'a -> 'a list -> bool` relies on OCaml's **polymorphic equality** `=`, which works on any type that does not contain functions. (Comparing two functions with `=` raises an exception at run time, because equality of functions cannot be decided in general.) The cost is $O(n)$ in the worst case, when `x` is absent or last. If you need fast membership tests on large collections, a list is the wrong structure; the course meets binary search trees soon after.

**Getting the $i$-th element.** There is no constant-time indexing on a linked list. To reach position $i$ you must walk $i$ cells, so `List.nth xs i` costs $O(i)$. A loop in the Python style, `for i in range(n): ... List.nth xs i ...`, therefore costs $0 + 1 + \cdots + (n - 1)$, quadratic, for something that pattern matching does in linear time. **Process lists from the front, by recursion, not by index.**

# Zip and unzip
Many problems involve two lists that line up element by element. **Zip** pairs them; **unzip** splits a list of pairs.

```ocaml
# let rec zip xs ys =
    match xs, ys with
    | x :: xs', y :: ys' -> (x, y) :: zip xs' ys'
    | _ -> [];;
val zip : 'a list -> 'b list -> ('a * 'b) list = <fun>
# zip [1; 2; 3] ['a'; 'b'];;
- : (int * char) list = [(1, 'a'); (2, 'b')]
```

The first pattern matches when **both** lists are non-empty; the wildcard catches every other case (either list empty). So surplus elements of the longer list are discarded: the `3` above is lost. Notice the type: the two lists may hold **different** types, `'a` and `'b`, and the result is a list of pairs. That is polymorphism with two type variables, as with `first : 'a -> 'b -> 'a` in the previous lesson.

The order of the cases matters here. If the wildcard came first, it would match everything and `zip` would always return `[]` (and OCaml would warn that the second case is unused).

```ocaml
# let rec unzip = function
    | [] -> ([], [])
    | (x, y) :: pairs ->
        let xs, ys = unzip pairs in
        (x :: xs, y :: ys);;
val unzip : ('a * 'b) list -> 'a list * 'b list = <fun>
# unzip [(1, 'a'); (2, 'b'); (3, 'c')];;
- : int list * char list = ([1; 2; 3], ['a'; 'b'; 'c'])
```

Two features are new. The pattern `(x, y) :: pairs` is **nested**: it takes apart the list *and* the pair at its head in one go. And the line `let xs, ys = unzip pairs in` uses a pattern in a `let`: the recursive call returns a pair, and the pattern names both components at once. Patterns work everywhere a name is bound, not only in `match`.

**An iterative unzip.** `unzip` is not tail recursive. An accumulator version passes two lists along and builds both in reverse:

```ocaml
# let rec rev_unzip = function
    | ([], xs, ys) -> (xs, ys)
    | ((x, y) :: pairs, xs, ys) -> rev_unzip (pairs, x :: xs, y :: ys);;
val rev_unzip : ('a * 'b) list * 'a list * 'b list -> 'a list * 'b list =
  <fun>
# rev_unzip ([(1, 'a'); (2, 'b'); (3, 'c')], [], []);;
- : int list * char list = ([3; 2; 1], ['c'; 'b'; 'a'])
```

The results come out reversed, which is the usual price of building a list with an accumulator. If order matters, reverse each result once at the end ($O(n)$ more), or, if the order does not matter to the caller, simply accept it. This function takes a **triple** as its single argument rather than three curried arguments. Both styles are legal; the course notes use the tupled form here, and you should be able to read either.

# Making change
The second lists lecture ends with a genuine problem, and it is the best example in the early course of how recursion over a list can search a space of possibilities.

**The problem.** Given a list of coin values, `till`, in decreasing order, and an amount `amt`, find every way of making `amt` from those coins, with as many of each coin as you like. For example, with coins 5 and 2, there are two ways to make 16: five plus five plus two plus two plus two, and eight twos.

**The idea.** Look at the first coin `c` in the till. Every way of making `amt` either **uses at least one** `c`, or **uses no** `c` at all. These two groups do not overlap and together cover everything.

- The ways that use at least one `c` are: take a `c`, then make `amt - c` from the same till (you may use `c` again). Put `c` on the front of each of those ways.
- The ways that use no `c` are the ways to make `amt` from the rest of the till.

The base cases: there is exactly **one** way to make 0 (use no coins: the empty list of coins), and **no** way to make a positive amount from an empty till.

```ocaml
# let rec change till amt =
    match till, amt with
    | _, 0 -> [[]]
    | [], _ -> []
    | c :: till', amt ->
        if amt < c then change till' amt
        else
          let rec allc = function
            | [] -> []
            | cs :: css -> (c :: cs) :: allc css
          in
          allc (change till (amt - c)) @ change till' amt;;
val change : int list -> int -> int list list = <fun>
# change [5; 2] 16;;
- : int list list = [[5; 5; 2; 2; 2]; [2; 2; 2; 2; 2; 2; 2; 2]]
```

Study each piece.

- The result type is `int list list`: a list of ways, each way being a list of coins.
- `[[]]` and `[]` are different, and the difference is the whole point of the base cases. `[[]]` is a list containing one way (the empty way): "there is one way to make 0". `[]` is a list containing no ways: "it cannot be done". Confusing them makes every answer come out empty, or makes impossible amounts look possible.
- The order of the cases matters: `_, 0` comes first, so that `change [] 0` gives `[[]]` (one way, using no coins), not `[]`.
- If `amt < c`, the first coin is too big to use, so only the "no `c`" branch remains.
- The local helper `allc` puts `c` on the front of every way in a list of ways. (After the lecture on higher-order functions you would write this as `List.map (fun cs -> c :: cs)`.)

::: viz steps | How `change [2; 1] 4` splits the problem. At each step the first coin is either used (left branch: subtract it, keep the till) or discarded (right branch: keep the amount, drop the coin). Press Next and notice that the leaves reached at amount 0 are exactly the three answers.
$$\texttt{change [2; 1] 4}$$
First coin 2. Split into "use a 2" (make 2 from [2; 1]) and "use no 2" (make 4 from [1]).
--- step
**Use a 2:** `change [2; 1] 2` splits again: use another 2 (make 0 from [2; 1], which gives `[[]]`) or no more 2s (make 2 from [1]).

Making 2 from [1] gives `[[1; 1]]`. So `change [2; 1] 2 = [[2]; [1; 1]]`.
--- step
Put the first 2 on the front of each: `[[2; 2]; [2; 1; 1]]`.
--- step
**Use no 2:** `change [1] 4` can only use 1s: `[[1; 1; 1; 1]]`.
--- step
Append the two groups:
$$\texttt{[[2; 2]; [2; 1; 1]; [1; 1; 1; 1]]}$$
Three ways. Each answer lists its coins in till order, because a coin is only ever followed by coins at or after its position in the till: no way is counted twice.
:::

**Why each way appears exactly once.** Every way corresponds to one path through the splits: at each step, either the first coin is used again or it is discarded for ever. Because discarded coins never come back, the coins in each answer appear in the same order as in the till, so the same multiset of coins cannot be produced in two different orders. This is the general technique for counting combinations without repetition: **impose an order and only generate the ordered ones**.

**How big can the answer be?** With British coins up to 50p, `change [50; 20; 10; 5; 2; 1] 100` returns a list of 4,562 ways (checked both in the OCaml toplevel and with an independent dynamic-programming count in Python). The search explores every one of them, so the cost grows with the number of answers, which for larger amounts is enormous. If you only need the *number* of ways, a version that returns an `int` instead of a list of lists avoids building them, and dynamic programming (later in the Tripos, in Algorithms) avoids recomputing the same subproblems.

# How this is assessed
Foundations of Computer Science is assessed by ticked exercises during Michaelmas term and by questions in the first-year examination. Lists appear in almost every question, because almost every interesting function uses them. The common question types, and a method for each:

**Type 1: state the type and value.** "What is the type of `[[]]`?" or "What does `zip [1; 2; 3] ["a"]` return?" Method: work out the shape first (how many elements, nested how deeply), then the element type. Remember `[]` and `[[]]` are both polymorphic (`'a list` and `'a list list`), and that `zip` discards surplus elements.

**Type 2: write a function by pattern matching.** "Write `last : 'a list -> 'a`", "Write a function that removes every second element". Method: decide the shapes of input the function must handle (often `[]`, `[x]`, `x :: y :: rest`), write one case per shape with specific patterns first, and check that the cases cover every list. Say what happens on inputs where the function is undefined (raise an exception with `failwith`, or document the precondition).

**Type 3: state and justify the cost.** "What is the time and space complexity of `nrev`, and why?" Method: count the conses or calls as a function of the length, write the recurrence ($C(n) = C(n-1) + n$ for `nrev`), solve it, and say whether the recursion is a tail call (which determines the stack space).

**Type 4: make it efficient.** "Write a linear-time reverse" or "Write a tail-recursive version". Method: introduce an accumulator, explain what it holds ("the reverse of the elements seen so far"), and note any change of order in the output.

**Type 5: prove by structural induction.** "Prove that `nlength (xs @ ys) = nlength xs + nlength ys`" or "Prove that `rev_app xs ys = nrev xs @ ys`". Method: choose the list the function recurses on, state the property (generalised over accumulators, quantified "for all" the other arguments), and justify every line of the base case and step by a definition or the hypothesis.

Examiners reward code that is correct on the boundary cases (empty lists, lists of one element, `i = 0`), explanations of cost that give a reason and not only a symbol, and proofs whose every step is justified.

# Worked examples
::: example d1 | Types and values of list expressions
State the type and value of each expression, or explain why it is rejected.

(a) `[[1; 2]; [3]]` (b) `[] :: []` (c) `[1, 2; 3, 4]` (d) `[1; 2] :: [3]` (e) `"ab" :: ["c"]`
--- solution
(a) `int list list`, value `[[1; 2]; [3]]`: a list of two lists of integers.

(b) `'a list list`, value `[[]]`. The left operand `[]` is the head and the right operand `[]` is an empty list of lists, so the result is a list containing one empty list. Its element type is unknown, so it is polymorphic.

(c) `(int * int) list`, value `[(1, 2); (3, 4)]`. The commas build pairs, the semicolon separates the two elements.

(d) Rejected with a type error. The right operand of `::` must be a list of things of the left operand's type. The left operand is an `int list`, so the right would have to be an `int list list`, but `[3]` is an `int list`. (Writing `[1; 2] :: [[3]]` would give `[[1; 2]; [3]] : int list list`.)

(e) `string list`, value `["ab"; "c"]`.

The method in every case: identify the type of the head, then check that the tail is a list of that type.
:::

::: example d2 | The largest element, and what to do with the empty list
Write `max_list : 'a list -> 'a` returning the largest element of a non-empty list, so that `max_list [3; 9; 2; 7] = 9`. Explain your choice for the empty list, and evaluate the call by substitution.
--- solution
The empty list has no largest element, so the function is necessarily partial. The honest choice is to raise an exception, which documents the precondition in the code.

```ocaml
let rec max_list = function
  | [] -> failwith "max_list"
  | [x] -> x
  | x :: xs -> let m = max_list xs in if x > m then x else m
```

The toplevel infers `max_list : 'a list -> 'a`, using the polymorphic comparison `>`. The case `[x]` must come before `x :: xs`, because `x :: xs` also matches a one-element list (with `xs = []`) and would then call `max_list []`, which fails.

Substitution (writing `max a b` for the `if`):
`max_list [3; 9; 2; 7]` → `max 3 (max_list [9; 2; 7])` → `max 3 (max 9 (max_list [2; 7]))` → `max 3 (max 9 (max 2 (max_list [7])))` → `max 3 (max 9 (max 2 7))` → `max 3 (max 9 7)` → `max 3 9` → `9`.

The cost is $O(n)$ time and, because each comparison waits for the recursive call, $O(n)$ stack. An accumulator version, carrying the largest so far, is tail recursive:

```ocaml
let max_iter = function
  | [] -> failwith "max_iter"
  | x :: xs ->
      let rec go best = function
        | [] -> best
        | y :: ys -> go (if y > best then y else best) ys
      in go x xs
```
:::

::: example d2 | Counting the conses of naive reverse
How many conses does `nrev [1; 2; 3; 4]` perform? How many does `rev [1; 2; 3; 4]` perform? Explain the difference in general.
--- solution
Use $C(0) = 0$ and $C(n) = C(n-1) + n$ (reverse the tail, build `[x]` with one cons, then copy the $n - 1$ reversed elements in the append). So $C(1) = 1$, $C(2) = 3$, $C(3) = 6$, $C(4) = 10$. In closed form, $C(4) = \tfrac{4 \times 5}{2} = 10$.

`rev [1; 2; 3; 4]` = `rev_app [1; 2; 3; 4] []` does one cons per element: 4.

In general `nrev` performs $\tfrac{n(n+1)}{2}$ conses, which is $O(n^2)$, because each append copies the whole of the partly reversed list built so far. `rev_app` replaces each append with a single cons onto an accumulator, so it performs $n$ conses: $O(n)$ time, and constant stack because its recursive call is a tail call. For a list of length 1,000 the counts are 500,500 against 1,000.
:::

::: example d2 | Removing every second element
Write `drop_every_second : 'a list -> 'a list` so that `drop_every_second [1; 2; 3; 4; 5] = [1; 3; 5]`. Check that your cases are exhaustive.
--- solution
The function needs to look two elements ahead: keep the first, skip the second, carry on with the rest.

```ocaml
let rec drop_every_second = function
  | x :: _ :: rest -> x :: drop_every_second rest
  | short -> short
```

The first case matches lists of length at least 2. The second, a variable pattern, matches everything else: the empty list and one-element lists, which are returned unchanged (a single remaining element is in a "keep" position). Since a variable matches anything, the cases are exhaustive, and the specific case comes first, so neither is unused.

Trace: `[1; 2; 3; 4; 5]` → `1 :: drop_every_second [3; 4; 5]` → `1 :: 3 :: drop_every_second [5]` → `1 :: 3 :: [5]` = `[1; 3; 5]`.

Termination: each recursive call is on a list two shorter. Cost: $O(n)$ time, one call per two elements.
:::

::: example d3 | Proving that take and drop split a list
Prove that for every list `xs` and every integer `i`, `take i xs @ drop i xs = xs`.
--- solution
Both functions recurse on the list, with `i` changing at each step, so use structural induction on `xs` with the statement quantified over all `i`:

$P(xs)$: for all integers `i`, `take i xs @ drop i xs = xs`.

**Base case.** For any `i`, `take i [] = []` and `drop i [] = []`, so `take i [] @ drop i [] = [] @ [] = []`.

**Inductive step.** Assume $P(xs)$. Let `i` be any integer, and consider `x :: xs`.

*Case `i > 0`.* By the definitions, `take i (x :: xs) = x :: take (i - 1) xs` and `drop i (x :: xs) = drop (i - 1) xs`. So
`take i (x :: xs) @ drop i (x :: xs)` $=$ `(x :: take (i-1) xs) @ drop (i-1) xs`
$=$ `x :: (take (i-1) xs @ drop (i-1) xs)` (second case of append)
$=$ `x :: xs` (hypothesis, with `i - 1` in place of `i`).

*Case `i <= 0`.* Then `take i (x :: xs) = []` and `drop i (x :: xs) = x :: xs`, so the left side is `[] @ (x :: xs) = x :: xs`.

In both cases $P(x :: xs)$ holds. By structural induction, $P(xs)$ holds for every list. $\blacksquare$

The hypothesis was used with `i - 1`, not `i`, which is why $P$ had to say "for all `i`". This is the same generalisation that accumulator proofs need.
:::

::: stretch | Proving the fast reverse correct
(a) Prove that `@` is associative: for all lists, `(xs @ ys) @ zs = xs @ (ys @ zs)`. Also prove `xs @ [] = xs`.
(b) Prove that for all lists `xs` and `ys`, `rev_app xs ys = nrev xs @ ys`.
(c) Deduce that `rev xs = nrev xs` for every list, and explain in one sentence why (b) could not be proved by induction if it were stated only for `ys = []`.
--- solution
(a) **Associativity**, by induction on `xs` (the list `@` recurses on in both outer appends). Base: `([] @ ys) @ zs = ys @ zs = [] @ (ys @ zs)`. Step: assume it for `xs`. Then
`((x :: xs) @ ys) @ zs` $=$ `(x :: (xs @ ys)) @ zs` $=$ `x :: ((xs @ ys) @ zs)` $=$ `x :: (xs @ (ys @ zs))` (hypothesis) $=$ `(x :: xs) @ (ys @ zs)`.

**Right identity**, by induction on `xs`. Base: `[] @ [] = []`. Step: `(x :: xs) @ [] = x :: (xs @ []) = x :: xs` by the hypothesis.

(b) Induction on `xs`, with the statement $P(xs)$: for all `ys`, `rev_app xs ys = nrev xs @ ys`.

Base: `rev_app [] ys = ys = [] @ ys = nrev [] @ ys`.

Step: assume $P(xs)$. For any `ys`,
`rev_app (x :: xs) ys` $=$ `rev_app xs (x :: ys)` (definition)
$=$ `nrev xs @ (x :: ys)` (hypothesis, with `x :: ys` in place of `ys`)
$=$ `nrev xs @ ([x] @ ys)` (since `[x] @ ys = x :: ([] @ ys) = x :: ys`)
$=$ `(nrev xs @ [x]) @ ys` (associativity, part (a))
$=$ `nrev (x :: xs) @ ys` (definition of `nrev`).

(c) `rev xs = rev_app xs [] = nrev xs @ [] = nrev xs`, by (b) with `ys = []` and the right identity. If $P$ were stated only for `ys = []`, the inductive step would need the hypothesis for the accumulator `x :: []`, which a statement about `[]` alone does not provide, so the induction would get stuck.

This is a Tripos-style proof: it needs two lemmas, a generalised hypothesis, and a reason for every line. The same three ingredients appear in proofs about trees and about functions in later courses.
:::

# Common mistakes
- Writing `[1, 2, 3]` for a list of three integers. Commas make tuples; this is a one-element list of a triple. Use semicolons.
- Confusing `::` and `@`. `x :: xs` puts one **element** on the front; `xs @ ys` joins two **lists**. `xs @ x` and `xs :: x` are both type errors when `x` is an element.
- Confusing `[]` with `[[]]`. One means "no ways", the other "one way, the empty one". In `change`, the base case for amount 0 must be `[[]]`.
- Putting a general pattern before a specific one, so the specific case is never reached. OCaml warns "this match case is unused": read the warning.
- Ignoring a "pattern-matching is not exhaustive" warning. The function will raise `Match_failure` on the missing shape at run time.
- Using `List.hd` and `List.tl` where a pattern would be safer and clearer.
- Indexing a list in a loop with `List.nth`, giving quadratic time for a linear job.
- Building a list by repeated `xs @ [x]`, which is quadratic; build it backwards with `::` and reverse once.
- Believing that `@` copies both lists. It copies the first and shares the second, so its cost depends only on the length of the first.
- Inducting on the wrong list in a proof (use the one the function recurses on), or stating an accumulator property only for the initial accumulator.
- Forgetting that accumulator versions such as `rev_unzip` produce their results reversed.

# Exam technique
- For a type question, find the type of one element first, then count the levels of list nesting. Check every `::` has an element on the left and a list of such elements on the right.
- For a "write a function" question, list the input shapes before coding. For lists the usual sets are `[]` and `x :: xs`, or `[]`, `[x]` and `x :: y :: rest`. Write specific cases first.
- Always say what your function does on the empty list, even if the answer is "raises an exception, because the result is undefined".
- For cost, write the recurrence from the code, solve it, and give time and space separately. Say explicitly whether the recursive call is a tail call.
- In an induction proof, write the statement $P(xs)$ with all its quantifiers before starting, name the list you induct on, and annotate each line with "by definition of …" or "by the hypothesis".
- When you introduce an accumulator, describe its invariant in words ("`acc` holds the reverse of the elements already visited") and then as an equation.
- Test small cases (the empty list, one element, two elements) by hand in rough work; boundary errors lose the most marks.

# Board notes
- University of Cambridge, Computer Science Tripos Part IA, Foundations of Computer Science (Michaelmas term, OCaml). In the 2025–26 syllabus, lecture 3 is "Lists" (basic list operations, append, naive versus efficient length and reverse, strings) and lecture 4 is "More on lists" (take and drop, pattern matching with zip and unzip, polymorphism, making change).
- The function names in this lesson (`nlength`, `addlen`, `nrev`, `rev_app`, `take`, `drop`, `member`, `zip`, `unzip`, `change`) follow the course notes, so an examiner's question using them will look familiar. The OCaml standard library has its own `List.length`, `List.rev`, `List.rev_append`, `List.mem` and `List.combine`; you should be able to write each from scratch.
- Earlier Standard ML versions of the course (Paulson's notes) cover the same material with the same examples; SML writes `x :: xs` identically, uses `fn` for `function`, and calls the efficient reverse `revApp`.
- A-level Computer Science (OCR H446) mentions lists and recursion but never linked lists' costs or structural induction; this lesson goes well beyond it. Python's `match` statement (3.10 onwards) gives a feel for pattern matching but does not check exhaustiveness.

# Connections
- Expressions, types and recursion in OCaml (previous lesson): accumulators, tail calls and generalised induction hypotheses reappear here on lists.
- Complexity and big O of recursive functions (next lesson): the recurrence $C(n) = C(n-1) + n$ for `nrev` is solved there in general, and $O(n^2)$ against $O(n)$ is made precise.
- Sorting in functional style: insertion sort, mergesort and quicksort are all written by pattern matching on lists, and mergesort uses `take` and `drop` to split.
- Datatypes and trees: user-defined datatypes generalise `[]` and `::`; pattern matching and structural induction carry over unchanged.
- Higher-order functions: `allc` in `change` becomes `List.map`, and `nlength`, `sum` and `rev_app` become instances of `fold`.
- Proof by induction (Further Mathematics) and proof methods (University CS): structural induction is induction on the length of a list.
- Algorithms: making change is the classic first example of dynamic programming when you want to count rather than list the ways.

# Summary
- A list is `[]` or `x :: xs`; `[a; b; c]` is shorthand for `a :: b :: c :: []`, and `::` groups to the right. All elements share one type: `int list`, `'a list`, `(int * char) list`.
- In memory a list is a chain of immutable cons cells. Head, tail and cons are $O(1)$; reaching the end or position $i$ costs $O(n)$ or $O(i)$. Immutability makes sharing safe.
- Pattern matching (`match`, `function`) tries cases top to bottom. Patterns combine constructors, variables, wildcards, constants, tuples and `as`. OCaml warns about missing and unused cases.
- `nlength` is $O(n)$ time and $O(n)$ stack; `addlen`/`length` is $O(n)$ time and constant stack.
- `xs @ ys` copies `xs` and shares `ys`: $O(n)$ in the length of the first list.
- `nrev` performs $n(n+1)/2$ conses, $O(n^2)$; `rev` via `rev_app` performs $n$, $O(n)$: a reduction in strength.
- `take i` is $O(i)$ time and space; `drop i` is $O(i)$ time, constant space, and shares the rest. `member` is linear search with polymorphic equality. `zip` discards surplus elements; `unzip` uses a pattern in a `let`; `rev_unzip` returns reversed lists.
- `change` finds every way to make an amount by splitting on "use the first coin" or "never use it"; `[[]]` is one way, `[]` is none. There are 4,562 ways to make £1 from coins up to 50p.
- Structural induction: prove $P([\,])$ and $P(xs) \Rightarrow P(x :: xs)$. Induct on the list the function recurses on, and generalise over accumulators and other changing arguments.

# Sources
- University of Cambridge Computer Laboratory, Foundations of Computer Science 2025–26 course page (syllabus: lecture 3 "Lists", lecture 4 "More on lists") and the course notes (focs-202526 v1.7), sections on lists, append, efficient reversal, take and drop, zip and unzip, and making change: https://www.cl.cam.ac.uk/teaching/2526/FoundsCS/
- L. C. Paulson, Foundations of Computer Science course notes (2007–08, Standard ML), lectures 3 and 4 on lists, from the catalogue entry `cam-founds-old`.
- M. Clarkson et al., *OCaml Programming: Correct + Efficient + Beautiful* (Cornell CS 3110 textbook, catalogue entry `cs3110`), the chapter on data and types (lists, pattern matching, tail recursion) and the chapter on correctness (structural induction on lists).
- J. Whitington, *OCaml from the Very Beginning*, chapters on lists and pattern matching (the course's recommended reading).
- The OCaml manual, section on patterns and the warnings for non-exhaustive and unused match cases. All code in this lesson was run in the OCaml 4.14.1 toplevel, and every type, value and warning shown was copied from it; the count of 4,562 ways to make 100 was also checked with an independent Python calculation.

# Retrieval
Q: What are the two constructors from which every OCaml list is built?
A: [] (nil, the empty list) and :: (cons), where x :: xs has head x and tail xs.
Q: What is the type and value of [1, 2]?
A: (int * int) list, the one-element list [(1, 2)]: commas build a tuple.
Q: Which operations on a list are O(1), and which are O(n)?
A: Head, tail and cons are O(1); finding the last element, the length, or adding at the back are O(n).
Q: What does xs @ ys copy, and what does it share?
A: It copies every cell of xs and shares ys unchanged, so its cost is linear in the length of xs only.
Q: How many conses does nrev perform on a list of length n?
A: n(n+1)/2, from C(n) = C(n−1) + n, so O(n²).
Q: What does rev_app xs ys compute in general?
A: The reverse of xs followed by ys, that is nrev xs @ ys, in linear time.
Q: In what order does OCaml try the cases of a match, and what follows for writing patterns?
A: Top to bottom, first match wins, so put specific patterns before general ones.
Q: What do the two pattern-matching warnings mean?
A: "Not exhaustive" means some input shape has no case (it raises Match_failure); "unused" means an earlier case already catches everything this one would.
Q: What are the costs of take i and drop i?
A: take: O(i) time and O(i) space, copying cells; drop: O(i) time, O(1) space, sharing the rest.
Q: What does zip do with lists of different lengths?
A: It stops at the end of the shorter list and discards the surplus elements of the longer one.
Q: In change, what is the difference between [[]] and []?
A: [[]] means one way (using no coins), the answer for amount 0; [] means no ways at all.
Q: What is the principle of structural induction on lists?
A: Prove P([]) and, for all x and xs, P(xs) implies P(x :: xs); then P holds for every finite list.

# Questions
::: q mcq d1 id=lst-01 sec=2
What is the value of `1 :: 2 :: [3; 4]`?
- [ ] `[[1; 2]; [3; 4]]`
- [x] `[1; 2; 3; 4]`
- [ ] `[1; 2; [3; 4]]`
- [ ] A type error, because `::` needs a list on the left
- [ ] `[(1, 2); 3; 4]`
--- explanation
`::` groups to the right, so this is `1 :: (2 :: [3; 4])`, which is `[1; 2; 3; 4]`. A list cannot hold both integers and lists, so `[1; 2; [3; 4]]` is not even a valid value, and `::` needs an element, not a list, on its left.
:::

::: q mcq d2 id=lst-02 sec=2
What type does OCaml give to `[[]]`?
- [ ] `'a list`
- [x] `'a list list`
- [ ] `unit list`
- [ ] `int list list`
- [ ] It is rejected because the inner list is empty
--- explanation
It is a list whose one element is an empty list, so it is a list of lists. Nothing says what the inner elements are, so the type is polymorphic: `'a list list`. `'a list` would be the type of `[]` itself.
:::

::: q mcq d2 id=lst-03 sec=2 kind=detail
What does `List.hd []` do in OCaml?
- [ ] Returns `[]`
- [ ] Returns `0`
- [ ] Returns `None`
- [x] Raises the exception `Failure "hd"`
- [ ] Is rejected at compile time
--- explanation
`List.hd` is partial: it is undefined on the empty list and raises an exception at run time. The type checker cannot know that the list will be empty, so it is not a compile-time error. Pattern matching avoids the problem by making the empty case explicit.
:::

::: q mcq d2 id=lst-04 sec=3
Which definition gives a warning that a match case is **unused**?
- [ ] `function [] -> 0 | x :: _ -> x`
- [x] `function _ :: _ -> 1 | [] -> 0 | [_] -> 2`
- [ ] `function [] -> 0 | [x] -> x | x :: y :: _ -> x + y`
- [ ] `function _ :: (_ :: _ as r) -> r | l -> l`
- [ ] `function [] -> 0 | _ -> 1`
--- explanation
In the second option, `_ :: _` already matches every non-empty list, so `[_]` (a one-element list) can never be reached. The other options are exhaustive and every case can be reached.
:::

::: q mcq d2 id=lst-05 sec=3 kind=detail
What warning does OCaml give for `let h = function [] -> 0 | [x] -> x`, and what example does it show?
- [ ] "This match case is unused", example `[]`
- [x] "This pattern-matching is not exhaustive", example `_::_::_`
- [ ] "This pattern-matching is not exhaustive", example `[]`
- [ ] No warning: the cases are complete
- [ ] A type error, because `[x]` is not a pattern
--- explanation
Lists of two or more elements are not covered, and OCaml shows one such shape, `_::_::_`. The function is accepted but raises `Match_failure` on those inputs. `[x]` is a perfectly good pattern for a one-element list.
:::

::: q mcq d2 id=lst-06 sec=4
Why does `nlength` use stack space proportional to the length of the list, while `addlen` does not?
- [ ] `nlength` copies the list and `addlen` does not
- [x] In `nlength` the addition `1 + …` waits for the recursive call to return; in `addlen` the recursive call is the last action, a tail call
- [ ] `addlen` uses a loop internally
- [ ] `nlength` has two base cases
- [ ] `addlen` only visits half the cells
--- explanation
Both visit every cell, so both take linear time. The difference is pending work: each `1 + …` in `nlength` needs a stack frame until the recursion returns, whereas `addlen` passes the count forward and has nothing to do afterwards, so OCaml reuses the frame.
:::

::: q mcq d2 id=lst-07 sec=5
What is the time cost of `xs @ ys`, where `xs` has length $m$ and `ys` has length $n$?
- [ ] $O(n)$
- [x] $O(m)$
- [ ] $O(m + n)$, because both lists are copied
- [ ] $O(mn)$
- [ ] $O(1)$
--- explanation
`append` recurses on its first argument only, copying its $m$ cells, and the result ends by pointing at `ys` itself, which is shared. The length of `ys` does not affect the cost. Thinking both lists are copied is the common error.
:::

::: q mcq d3 id=lst-08 sec=5
Let `ps`, `qs` and `rs` each have length $k$. How many conses do `(ps @ qs) @ rs` and `ps @ (qs @ rs)` perform?
- [ ] Both $2k$
- [x] $3k$ and $2k$ respectively
- [ ] $2k$ and $3k$ respectively
- [ ] Both $3k$
- [ ] $k$ and $2k$ respectively
--- explanation
`(ps @ qs) @ rs`: the inner append copies `ps` ($k$ conses), then the outer copies the $2k$-element result ($2k$ conses), $3k$ in all. `ps @ (qs @ rs)`: the inner copies `qs` ($k$), the outer copies `ps` ($k$), $2k$. OCaml's `@` groups to the right, giving the cheaper form.
:::

::: q numeric d2 id=lst-09 sec=6 answer=55 tol=0
How many conses does `nrev` perform on a list of length 10?
--- explanation
$C(n) = n(n+1)/2$, so $C(10) = 10 \times 11 / 2 =$ **55**. An instrumented run in the toplevel gives exactly 55.
:::

::: q mcq d2 id=lst-10 sec=6 kind=detail
What do the course notes call the change from `nrev` (using append) to `rev_app` (using cons)?
- [ ] Tail-call elimination
- [ ] Memoisation
- [x] Reduction in strength
- [ ] Deforestation
- [ ] Loop unrolling
--- explanation
An expensive operation (append, costing up to $n$ conses) is replaced by a cheap one (a single cons). It also happens to make the function tail recursive, but the name refers to the cheaper operation, which changes the cost from $O(n^2)$ to $O(n)$.
:::

::: q numeric d2 id=lst-11 sec=6 kind=detail answer=500500 tol=0
How many conses does `nrev` perform on a list of 1,000 elements?
--- explanation
$1000 \times 1001 / 2 =$ **500,500**, against 1,000 for `rev`. This value was confirmed by an instrumented run.
:::

::: q mcq d3 id=lst-12 sec=7
To prove `nlength (xs @ ys) = nlength xs + nlength ys` by structural induction, which is the best choice?
- [x] Induction on `xs`, because `@` recurses on its first argument
- [ ] Induction on `ys`, because it is the list added on
- [ ] Induction on `nlength xs`, treating it as a number with no reference to the lists
- [ ] No induction is needed; it follows from the types
- [ ] Induction on both lists at once
--- explanation
The definitions of `@` and `nlength` only tell you how to simplify when the first list of the append is `[]` or `x :: xs`, so induction on `xs` lets each step be justified by a definition. Inducting on `ys` leaves `xs @ (y :: ys)`, which the definition of append does not simplify.
:::

::: q mcq d3 id=lst-13 sec=7
A student tries to prove `addlen 0 xs = nlength xs` by induction on `xs` and gets stuck in the step. Why?
- [ ] `addlen` is not recursive
- [ ] The base case is false
- [x] The step produces `addlen 1 xs`, but the hypothesis only speaks about `addlen 0 xs`; the statement must be generalised to all accumulators
- [ ] Structural induction does not apply to accumulator functions
- [ ] `nlength` overflows
--- explanation
`addlen 0 (x :: xs) = addlen 1 xs`. To use the hypothesis you need it for accumulator 1. Proving "for all `n`, `addlen n xs = n + nlength xs`" makes the induction go through.
:::

::: q mcq d2 id=lst-14 sec=8
What is the value of `take 10 [1; 2] @ drop 10 [1; 2]`?
- [ ] An exception, because the list has fewer than 10 elements
- [x] `[1; 2]`
- [ ] `[]`
- [ ] `[1; 2; 1; 2]`
- [ ] `[2]`
--- explanation
When the list runs out, `take` returns what it has (`[1; 2]`) and `drop` returns `[]`. Neither raises an exception. Their append is `[1; 2]`, as the identity `take i xs @ drop i xs = xs` predicts.
:::

::: q mcq d2 id=lst-15 sec=8 kind=detail
Which statement about `take i xs` and `drop i xs` (as defined in the course) is correct?
- [ ] Both are tail recursive and use constant space
- [ ] `take` shares the first `i` cells; `drop` copies the rest
- [x] `take` copies the first `i` cells and is not tail recursive; `drop` copies nothing and is tail recursive
- [ ] Both copy the whole list
- [ ] Both raise an exception when `i` is negative
--- explanation
The first `i` cells must end in `[]` in the result of `take`, so they are copied, and each cons waits for the recursive call. `drop` only walks past cells and returns the remainder, shared, by a tail call. With negative `i`, `take` gives `[]` and `drop` gives the whole list.
:::

::: q mcq d2 id=lst-16 sec=8 kind=detail
What is the type of `member`, as defined in the lesson, and what makes it possible?
- [ ] `int -> int list -> bool`, because `=` works only on integers
- [x] `'a -> 'a list -> bool`, because OCaml's `=` is polymorphic
- [ ] `'a -> 'b list -> bool`, because the element and list are unrelated
- [ ] `'a list -> bool`
- [ ] `'a -> 'a list -> 'a`
--- explanation
Polymorphic equality works on any type without functions, so `member` works on lists of any such type. The element and the list elements must be the same type to be compared, so it is `'a` in both places.
:::

::: q mcq d2 id=lst-17 sec=9
What does `zip [1; 2; 3] ["x"]` return?
- [ ] An exception, because the lists differ in length
- [ ] `[(1, "x"); (2, ""); (3, "")]`
- [x] `[(1, "x")]`
- [ ] `[(1, "x"); 2; 3]`
- [ ] `([1; 2; 3], ["x"])`
--- explanation
`zip` pairs elements while both lists are non-empty and discards the surplus of the longer list. A list cannot mix pairs and integers, and `zip` never pads.
:::

::: q mcq d2 id=lst-18 sec=9 kind=detail
What does `rev_unzip ([(1, 'a'); (2, 'b')], [], [])` return?
- [ ] `([1; 2], ['a'; 'b'])`
- [x] `([2; 1], ['b'; 'a'])`
- [ ] `[(2, 'b'); (1, 'a')]`
- [ ] `([1; 2], ['b'; 'a'])`
- [ ] A type error, because `rev_unzip` takes three curried arguments
--- explanation
The accumulator version conses each component onto its accumulator, so both results come out reversed. It takes one argument, a triple, which is what the call supplies.
:::

::: q numeric d2 id=lst-19 sec=10 answer=3 tol=0
How many ways does `change [2; 1] 4` return?
--- explanation
`[[2; 2]; [2; 1; 1]; [1; 1; 1; 1]]`: **3** ways, each with its coins in till order.
:::

::: q numeric d3 id=lst-20 sec=10 answer=10 tol=0
How many ways are there to make 10 from coins of 5, 2 and 1 (as many of each as you like), that is, what is `List.length (change [5; 2; 1] 10)`?
--- explanation
With two 5s: 1 way. With one 5, make 5 from 2s and 1s: 0, 1 or 2 twos, 3 ways. With no 5, make 10 from 2s and 1s: 0 to 5 twos, 6 ways. Total $1 + 3 + 6 =$ **10**, confirmed by running `change` in the toplevel and by an independent count in Python.
:::

::: q mcq d2 id=lst-21 sec=10 kind=detail
In `change`, why must the case `_, 0 -> [[]]` come before `[], _ -> []`?
- [ ] Otherwise the function would not type-check
- [x] So that `change [] 0` returns one way (the empty one) rather than no ways
- [ ] Because OCaml requires the wildcard case to come first
- [ ] To make the function tail recursive
- [ ] It makes no difference
--- explanation
Both patterns match `([], 0)`. If `[], _` came first, the answer would be `[]`, "impossible", and every successful path that runs out of coins exactly at 0 would vanish. Amount 0 always has exactly one way.
:::

::: q numeric d1 id=lst-22 sec=10 kind=detail answer=4562 tol=0
How many ways are there to make 100p from coins of 50p, 20p, 10p, 5p, 2p and 1p, as computed by `change` in the lesson?
--- explanation
**4,562**, computed by `List.length (change [50; 20; 10; 5; 2; 1] 100)` in the toplevel and checked with a dynamic-programming count in Python.
:::

::: q mcq d2 id=lst-23 sec=1
Why is an OCaml list described as better suited to recursion than a Python list?
- [ ] OCaml lists can be indexed in constant time
- [x] An OCaml list is immutable and is either empty or a head followed by a smaller list, which is exactly the shape of a recursive function and an induction proof
- [ ] OCaml lists have no length limit
- [ ] Python lists cannot be recursive
- [ ] OCaml lists are stored as arrays
--- explanation
The two-case structure, `[]` or `x :: xs`, gives one case per constructor in a function and one case per constructor in a proof. Constant-time indexing belongs to Python's array-backed lists, not OCaml's linked ones.
:::

::: q mcq d2 id=lst-24 sec=11
An exam question asks for the cost of `nrev`. Which answer earns full marks?
- [ ] "It is slow because it uses append."
- [ ] "$O(n)$, because it visits each element once."
- [x] "The recurrence is $C(0) = 0$, $C(n) = C(n-1) + n$, since each step reverses the tail and appends it to a singleton, copying $n - 1$ cells; so $C(n) = n(n+1)/2$, which is $O(n^2)$ time, with $O(n)$ stack because the append waits for the recursive call."
- [ ] "$O(n^2)$."
- [ ] "$O(\log n)$, because it halves the list."
--- explanation
Examiners want the recurrence from the code, its solution, and separate time and space with a reason. A bare symbol earns little, and "visits each element once" ignores the cost of each append.
:::

::: q written d2 id=lst-25 sec=3 marks=4
Write a function `last : 'a list -> 'a` that returns the last element of a non-empty list, so that `last [4; 8; 15] = 15`. Explain the order of your cases, what happens on the empty list, and the cost.
--- markscheme
- B1 A case for the one-element list `[x] -> x`.
- B1 A recursive case `_ :: xs -> last xs`, placed after `[x]`.
- B1 The empty list handled explicitly (for example `failwith "last"`) with a reason: there is no last element.
- B1 Cost $O(n)$ time; the recursive call is a tail call, so constant stack; explanation of why `[x]` must come before `_ :: xs`.
--- model
```ocaml
let rec last = function
  | [] -> failwith "last"
  | [x] -> x
  | _ :: xs -> last xs
```
The empty list has no last element, so the function raises an exception there rather than returning a made-up value. The case `[x]` must come before `_ :: xs`, because `_ :: xs` also matches a one-element list (with `xs = []`); placed first, it would call `last []` and fail. The function walks the whole list once, so it takes $O(n)$ time, and since `last xs` is the final action of each call it is a tail call, using constant stack space.
--- explanation
Order of cases, behaviour on the boundary, and cost with a reason are the three things a marker looks for.
:::

::: q written d3 id=lst-26 sec=7 marks=5
Define `let rec sum = function [] -> 0 | x :: xs -> x + sum xs` and `let rec go acc = function [] -> acc | x :: xs -> go (acc + x) xs`. Prove by structural induction that `go 0 xs = sum xs` for every integer list `xs`, stating clearly the generalised statement you prove.
--- markscheme
- B1 States the generalised claim: for all `xs` and all integers `a`, `go a xs = a + sum xs`.
- B1 Base case: `go a [] = a = a + 0 = a + sum []`.
- M1 Inductive step uses the definition: `go a (x :: xs) = go (a + x) xs`.
- M1 Applies the hypothesis with accumulator `a + x`, giving `(a + x) + sum xs`.
- A1 Rearranges to `a + (x + sum xs) = a + sum (x :: xs)` and concludes with `a = 0`.
--- model
Claim: for all lists `xs` and all integers `a`, `go a xs = a + sum xs`. Induction on `xs`.

Base case: `go a [] = a` (definition of `go`) `= a + 0 = a + sum []` (definition of `sum`).

Step: assume that for a particular `xs`, `go b xs = b + sum xs` for every integer `b`. Then for any `a` and `x`,
`go a (x :: xs) = go (a + x) xs` (definition of `go`)
`= (a + x) + sum xs` (hypothesis with `b = a + x`)
`= a + (x + sum xs)` (associativity of integer addition)
`= a + sum (x :: xs)` (definition of `sum`).

So the claim holds for all `xs`. Taking `a = 0` gives `go 0 xs = sum xs`. $\blacksquare$
--- explanation
The hypothesis is used with a different accumulator, `a + x`, so it must be stated for every accumulator.
:::

::: q written d3 id=lst-27 sec=6 marks=5
A program builds a list of $n$ results by starting from `[]` and, for each new result `r`, replacing the list `acc` by `acc @ [r]`. (a) How many conses does this perform in total, as a function of $n$? (b) Rewrite the idea to use $O(n)$ conses, and say what must change at the end. (c) Name the general technique.
--- markscheme
- M1 Appending to a list of length $k$ copies $k$ cells plus one for `[r]`, so the $k$-th step (for $k = 0, \ldots, n-1$) costs $k + 1$.
- A1 Total $1 + 2 + \cdots + n = n(n+1)/2$, which is $O(n^2)$.
- B1 Build with `r :: acc` instead, one cons each, $n$ conses.
- B1 The list is then in reverse order, so reverse it once at the end with `rev`, $n$ more conses, $O(n)$ in total.
- B1 Names reduction in strength (replacing append by cons), as in `nrev` against `rev_app`.
--- model
(a) When the list has $k$ elements, `acc @ [r]` builds `[r]` (one cons) and copies the $k$ cells of `acc` (k conses). Summing over $k = 0, 1, \ldots, n-1$ gives $\sum_{k=0}^{n-1}(k + 1) = \tfrac{n(n+1)}{2}$ conses, quadratic.

(b) Replace `acc @ [r]` by `r :: acc`, which costs one cons, so $n$ conses in total. The results are then in reverse order of production, so finish with a single `rev`, costing $n$ more conses: $2n$ in all, which is $O(n)$.

(c) This is reduction in strength, replacing an expensive operation (append) with a cheap one (cons), exactly the step from `nrev` to `rev_app`.
--- explanation
The pattern "cons onto an accumulator, reverse once at the end" is one of the most useful in functional programming.
:::
