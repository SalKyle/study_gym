---
id: cam1.foundations-of-computer-science-.lazy-lists-and-sequences
title: Lazy lists and sequences
version: 1
updated: 2026-12-27
minutes: 110
---
# Objectives
- Explain the difference between strict (call-by-value) and non-strict evaluation, and between call-by-name and call-by-need.
- Explain why OCaml cannot write a lazy `if` as an ordinary function, and how wrapping an expression in `fun () -> ...` delays it.
- Define the type `'a seq = Nil | Cons of 'a * (unit -> 'a seq)` and write `head`, `tail`, `from` and `get`, tracing their evaluation step by step.
- Join sequences with `appendq` and `interleave`, and explain why only `interleave` is fair when the first sequence is infinite.
- Write the functionals `mapq`, `filterq` and `iterates`, and use them to build pipelines, including a sieve of primes.
- Use an infinite sequence of approximations with `within` to compute square roots by Newton-Raphson, and explain why separating producer from consumer is good design.
- Explain the cost of recomputation in this representation, and how OCaml's `Lazy` module and standard `Seq` module address it.
- Prove simple properties of sequence functions by induction on the number of elements taken.

# Prerequisites
- Expressions, types and recursion in OCaml: evaluation by substitution, `let rec`, the type `unit`.
- Lists and pattern matching: `x :: xs`, `match`, recursion over lists.
- Datatypes and trees: declaring a datatype with constructors that carry values.
- Higher-order functions: functions as values, closures, `map` and `filter` on lists.

# Why lazy lists matter
An ordinary OCaml list is **finite and complete**: when you have the list `[1; 2; 3]`, every element already exists in memory. That is usually exactly what you want. But many problems are naturally about **sequences with no end**: all the natural numbers, all the primes, the successive approximations of an iterative numerical method, the moves in a game tree, the stream of keystrokes a program will receive, the lines of a file too large to load. You cannot build such a thing as a list, because building it would never finish.

A **lazy list** (also called a **stream** or a **sequence**) solves this by computing its elements **only when someone asks for them**. It is a list whose tail is not yet a list but a **promise to compute the rest on demand**. Holding the sequence of all primes costs almost nothing; asking for the first ten primes does exactly the work needed to find ten primes and no more.

This changes how you can structure programs. Think about computing $\sqrt{2}$ by Newton's method. The usual imperative program mixes two concerns in one loop: **producing** better and better approximations, and **deciding when to stop**. With lazy lists you separate them. One function produces the infinite sequence of approximations $1, 1.5, 1.4167, 1.41421568, \ldots$ and knows nothing about stopping. Another function consumes any sequence of numbers and stops when two successive ones are close enough, knowing nothing about where they came from. Each piece is simple, reusable and testable on its own, and you can swap either one without touching the other. The Cambridge course notes put it as a **pipeline**: a producer, possibly some transformers in the middle, and a consumer at the end that **drives** the whole thing by asking for elements.

This is Lecture 9, "Sequences, or Lazy Lists", of Foundations of Computer Science. Its syllabus entry names non-strict functions such as a lazy `IF`, the difference between call-by-need and call-by-name, lazy lists and their implementation in OCaml, and applications including Newton-Raphson square roots. Lecture 10, on queues and search, then uses the same idea of demand-driven computation when it explores trees too large to build. Exam questions on this topic typically ask you to write a sequence function (a variant of `mapq`, `filterq` or a merge), to trace a short evaluation, to explain why some definition loops or fails to be fair, or to explain the cost of the representation.

The idea is also everywhere outside the course. Python generators and `yield`, Java's `Stream` API, C#'s LINQ, Unix pipes (`cat file | grep x | head -5` stops reading the file once `head` has five lines), Haskell's entire evaluation strategy, and OCaml's own standard `Seq` module are all versions of what you will build here from nothing but functions.

Pause and predict: suppose `primes` were somehow the infinite list of all primes. What would `List.length primes` do? What would "the first ten elements of `primes`" need, if it is to finish?

(`List.length` would never finish, because it must walk to the end and there is no end. Taking the first ten finishes only if the list's elements are produced on demand, ten of them and then no more. That is exactly what a lazy list provides.)

# Strict and non-strict evaluation
To understand lazy lists, you first need to be precise about **when** OCaml evaluates things.

**OCaml is strict.** When OCaml evaluates a function application `f e`, it first evaluates the argument `e` to a value, and only then substitutes that value into the body of `f`. This is called **call-by-value**, or **strict** evaluation. A function is called **strict** if it needs its argument: in particular, if the argument's evaluation never terminates, neither does the call. Under call-by-value, every function behaves strictly, because the argument is always evaluated first, needed or not.

Most of the time this is what you want: it is simple, efficient and predictable, and it makes the cost of a program easy to see. But it has a consequence that becomes obvious as soon as you try to write your own conditional.

**A lazy IF cannot be an ordinary function.** OCaml's `if c then a else b` evaluates `c`, and then evaluates **only one** of `a` and `b`. That is what lets a recursive definition such as factorial stop. Suppose we tried to define our own conditional as a function:

```ocaml
# let ifun c a b = if c then a else b;;
val ifun : bool -> 'a -> 'a -> 'a = <fun>
```

It has the right type and works on simple arguments. Now use it in factorial:

```ocaml
# let rec badfact n = ifun (n = 0) 1 (n * badfact (n - 1));;
val badfact : int -> int = <fun>
```

```text
# badfact 3;;
Stack overflow during evaluation (looping recursion?).
```

Why? To evaluate `badfact 0`, OCaml must first evaluate **all three** arguments of `ifun`, including `0 * badfact (-1)`, which needs `badfact (-1)`, which needs `badfact (-2)`, and so on for ever. The built-in `if` is **non-strict** in its branches: it evaluates a branch only if it is chosen. No ordinary function in a call-by-value language can be non-strict, because its arguments are always evaluated before the call.

**Three evaluation strategies.** There are three standard answers to "when is the argument evaluated?":

| Strategy | Rule | Who uses it |
|---|---|---|
| Call-by-value (strict) | Evaluate the argument once, **before** the call | OCaml, Standard ML, Java, Python, C |
| Call-by-name | Substitute the **unevaluated** argument expression; evaluate it **each time** it is used | Algol 60; Scala's `=> T` parameters |
| Call-by-need (lazy) | Like call-by-name, but evaluate the argument **at most once**, the first time it is needed, and remember the result | Haskell |

Both call-by-name and call-by-need are **non-strict**: an argument that is never used is never evaluated, so `ifun (n = 0) 1 (n * badfact (n - 1))` would work under either of them. They differ in efficiency. Consider `let double x = x + x` applied to an expensive expression `e`. Call-by-value evaluates `e` once, before the call. Call-by-name evaluates `e` twice, once for each `x` in the body. Call-by-need evaluates it once, the first time `x` is needed, and the second `x` reuses the stored value. Call-by-need is sometimes summarised as "call-by-name plus **memoisation**" (storing the result to avoid recomputing it).

Here is the key fact for this lesson. **A call-by-value language can simulate call-by-name by passing a function instead of a value.** The expression `fun () -> e` is already a value (a function is a value, a closure), so evaluating it does nothing to `e`. The expression `e` runs only when somebody applies the function to `()`. A function of type `unit -> t` used like this is called a **thunk**, or a **delayed** expression. Applying it to `()` is called **forcing** it.

```ocaml
# let lazy_if c a b = if c then a () else b ();;
val lazy_if : bool -> (unit -> 'a) -> (unit -> 'a) -> 'a = <fun>
# let rec fact n = lazy_if (n = 0) (fun () -> 1) (fun () -> n * fact (n - 1));;
val fact : int -> int = <fun>
# fact 5;;
- : int = 120
```

Now each branch is passed as a thunk, and `lazy_if` forces only the chosen one. Read the type carefully: the branches have type `unit -> 'a`, not `'a`. The type system records that they are delayed.

Notice what kind of laziness this is. Every time a thunk is forced, its body is evaluated afresh; the result is not remembered. So thunks give us **call-by-name**, not call-by-need. The course notes make exactly this point: OCaml's delayed evaluation is weaker than true lazy evaluation, because a lazy language stores the first result, whereas in OCaml we would need references (mutable state) to do the same. We will see the cost of this, and OCaml's remedy, later in the lesson.

Pause and predict: if `e` is an expression that takes one second to evaluate, and `twice f = f () + f ()`, how long does `twice (fun () -> e)` take? How long would it take in Haskell, written with a lazy argument?

(Two seconds, because the thunk is forced twice and nothing is remembered. In Haskell, call-by-need computes `e` once and shares the result: one second.)

# Lazy lists in OCaml: delaying with functions
Now apply the thunk idea to lists. An ordinary list is either empty or an element followed by a list. A **lazy list** is either empty or an element followed by a **delayed** lazy list:

```ocaml
# type 'a seq = Nil | Cons of 'a * (unit -> 'a seq);;
type 'a seq = Nil | Cons of 'a * (unit -> 'a seq)
```

Compare it with a home-made ordinary list, `type 'a mylist = Nil | Cons of 'a * 'a mylist`. The only change is that the tail has type `unit -> 'a seq` instead of `'a seq`. That one change is enough to allow infinite sequences, because building a `Cons` no longer requires the rest of the sequence to exist: it only requires a function that **could** build the rest.

The **head** of a sequence is its first element, available immediately. The **tail** is obtained by forcing the thunk:

```ocaml
# let head = function Nil -> failwith "head" | Cons (x, _) -> x;;
val head : 'a seq -> 'a = <fun>
# let tail = function Nil -> failwith "tail" | Cons (_, xf) -> xf ();;
val tail : 'a seq -> 'a seq = <fun>
```

A naming convention helps: `xf` for "the function that gives the rest", as opposed to `xs` for an actual list.

**The infinite sequence k, k+1, k+2, ...** Here is the simplest infinite sequence, the integers from `k` upwards:

```ocaml
# let rec from k = Cons (k, fun () -> from (k + 1));;
val from : int -> int seq = <fun>
# let it = from 5;;
val it : int seq = Cons (5, <fun>)
# tail it;;
- : int seq = Cons (6, <fun>)
```

Study why `from 5` terminates. Evaluating `from 5` builds `Cons (5, fun () -> from 6)`. The recursive call `from (k + 1)` is **inside the body of a `fun`**, so it is not evaluated when the closure is made. The toplevel shows the tail as `<fun>`: a closure that has not been run. Only `tail it` forces it, producing `Cons (6, fun () -> from 7)`, and again the recursion stops at the next `fun`. A recursive definition of an infinite structure is safe as long as every recursive call is **guarded** by a `fun () ->`.

Compare an attempt with ordinary lists: `let rec upfrom k = k :: upfrom (k + 1)` type-checks, but any call runs for ever (until the stack overflows), because the recursive call is evaluated before `::` can be applied.

Here is a picture of what is actually in memory after evaluating `it` and then `tail it`.

::: viz svg | What `from 5` and `tail (from 5)` really are. Each `Cons` cell holds a value and a closure (drawn as a cloud). Nothing to the right of a closure exists until the closure is forced. Notice that `tail` builds a brand new cell for 6: the closure is not replaced by its result, so forcing it again would build another one.
<svg viewBox="0 0 560 190" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="14" fill="none" stroke="currentColor">
<text x="10" y="30" fill="currentColor" stroke="none">it = from 5</text>
<rect x="120" y="12" width="60" height="30"/><line x1="150" y1="12" x2="150" y2="42"/>
<text x="130" y="32" fill="currentColor" stroke="none">5</text>
<line x1="165" y1="27" x2="215" y2="27"/><polygon points="215,22 225,27 215,32" fill="currentColor"/>
<ellipse cx="300" cy="27" rx="72" ry="20" stroke-dasharray="4 3"/>
<text x="243" y="32" fill="currentColor" stroke="none">fun () -&gt; from 6</text>
<text x="390" y="32" fill="currentColor" stroke="none">(not yet run)</text>
<text x="10" y="120" fill="currentColor" stroke="none">tail it</text>
<rect x="120" y="102" width="60" height="30"/><line x1="150" y1="102" x2="150" y2="132"/>
<text x="130" y="122" fill="currentColor" stroke="none">6</text>
<line x1="165" y1="117" x2="215" y2="117"/><polygon points="215,112 225,117 215,122" fill="currentColor"/>
<ellipse cx="300" cy="117" rx="72" ry="20" stroke-dasharray="4 3"/>
<text x="243" y="122" fill="currentColor" stroke="none">fun () -&gt; from 7</text>
<line x1="300" y1="47" x2="300" y2="70" stroke-dasharray="2 2"/>
<line x1="300" y1="70" x2="150" y2="70" stroke-dasharray="2 2"/>
<line x1="150" y1="70" x2="150" y2="96" stroke-dasharray="2 2"/><polygon points="145,96 150,102 155,96" fill="currentColor"/>
<text x="310" y="75" fill="currentColor" stroke="none" font-size="12">forcing with () builds a new cell</text>
<text x="10" y="175" fill="currentColor" stroke="none" font-size="12">Solid box: a Cons cell (head | tail). Dashed cloud: a closure, i.e. a delayed computation.</text>
</svg>
:::

**Why `unit -> 'a seq` and not just a function of something else?** Any argument type would delay evaluation, but `unit` has exactly one value, `()`, so the argument carries no information. It is a pure "go" signal. Using `unit` makes the intent clear and the type self-documenting: `unit -> 'a seq` reads as "a computation that will produce a sequence".

**Finite sequences are sequences too.** `Cons (1, fun () -> Cons (2, fun () -> Nil))` is the finite sequence 1, 2. Every sequence function must therefore handle `Nil`, even if most of the interesting sequences are infinite.

Pause and predict: what is the type of `fun () -> from 0`, and what is the type of `from`? Which of `Cons (0, from 1)` and `Cons (0, fun () -> from 1)` is well typed?

(`fun () -> from 0 : unit -> int seq`, and `from : int -> int seq`. Only the second is well typed: `from 1` has type `int seq`, but the tail must be a function `unit -> int seq`.)

# Consuming a sequence
A producer like `from` does nothing until a **consumer** asks for elements. The standard consumer turns the first `n` elements into an ordinary list:

```ocaml
# let rec get n s = match n, s with
    | 0, _ -> []
    | _, Nil -> []
    | n, Cons (x, xf) -> x :: get (n - 1) (xf ());;
val get : int -> 'a seq -> 'a list = <fun>
# get 4 (from 5);;
- : int list = [5; 6; 7; 8]
```

The first case stops after `n` elements, which is what makes `get` terminate on an infinite sequence. The second handles a finite sequence that runs out early, returning what there is. The third keeps the head and forces the tail to continue.

**Sample evaluation.** Tracing `get 2 (from 5)` by substitution shows exactly when each thunk is forced. Step through it before reading on.

::: viz steps | Evaluating `get 2 (from 5)` by substitution. Press Next and, at each step, say which closure is forced and why. Count the forcings: how many does `get` perform to return two elements, and how many did it actually need?
$$\texttt{get 2 (from 5)} \to \texttt{get 2 (Cons (5, fun () -> from 6))}$$
`from 5` runs to its first `fun`, building one cell. The tail is not touched.
--- step
$$\to \texttt{5 :: get 1 ((fun () -> from 6) ())}$$
The third case of `get` matches. Because OCaml is call-by-value, the argument `(fun () -> from 6) ()` is evaluated **before** the recursive call. This is forcing number 1.
--- step
$$\to \texttt{5 :: get 1 (Cons (6, fun () -> from 7))}$$
--- step
$$\to \texttt{5 :: 6 :: get 0 ((fun () -> from 7) ())}$$
Again the argument is evaluated first: forcing number 2. But `get 0` is about to ignore its second argument.
--- step
$$\to \texttt{5 :: 6 :: get 0 (Cons (7, fun () -> from 8))} \to \texttt{5 :: 6 :: []} = \texttt{[5; 6]}$$
Two forcings for two elements, but only one was necessary: the cell for 7 was built and thrown away.
:::

That last observation is a real, if small, defect, and the course notes mention it: this `get` is **slightly too eager**. Because the recursive call `get (n - 1) (xf ())` evaluates its argument before `get` looks at `n`, the tail after the last element taken is always computed. For `from` that costs one addition. For a sequence whose next element is expensive (the next prime, the next node of a huge search) it could cost a great deal, and if computing the next element **diverges**, it would make `get` hang even though it already has all it needs.

We can see the extra forcing directly by counting, using a reference (a mutable cell, which you will meet properly in the lesson on imperative features) purely as an instrument:

```ocaml
# let count = ref 0;;
val count : int ref = {contents = 0}
# let rec slowfrom k = Cons (k, fun () -> incr count; slowfrom (k + 1));;
val slowfrom : int -> int seq = <fun>
# let s5 = slowfrom 0;;
val s5 : int seq = Cons (0, <fun>)
# get 5 s5;;
- : int list = [0; 1; 2; 3; 4]
# !count;;
- : int = 5
```

Five elements, five forcings, although four suffice: the elements 1, 2, 3 and 4 each need one forcing, and the fifth forcing builds the cell for 5, which nobody uses. A version that tests `n` **before** forcing the tail fixes it:

```ocaml
# let rec getx n s =
    if n = 0 then [] else
    match s with
    | Nil -> []
    | Cons (x, xf) -> x :: (if n = 1 then [] else getx (n - 1) (xf ()));;
val getx : int -> 'a seq -> 'a list = <fun>
# count := 0;;
- : unit = ()
# getx 5 s5;;
- : int list = [0; 1; 2; 3; 4]
# !count;;
- : int = 4
```

**Each consumer re-runs the producer.** Now ask for the same five elements twice:

```ocaml
# count := 0;;
- : unit = ()
# get 5 s5;;
- : int list = [0; 1; 2; 3; 4]
# get 5 s5;;
- : int list = [0; 1; 2; 3; 4]
# !count;;
- : int = 10
```

The second `get` did all the work again. The value `s5` is just `Cons (0, <fun>)`; forcing the closure does not change it, so nothing is remembered between uses. This is the call-by-name behaviour from the previous section, now visible as a cost. For `from` the cost is trivial; for a sequence of primes or of search states it is not. We return to this in the section on memoisation.

**Other consumers.** Two more consumers are worth knowing. `nth s n` returns element number `n`, counting from 0, by forcing `n` tails. And a consumer can stop on a **condition** rather than a count, which is what `within` will do in the numerical section. A consumer that never stops, such as converting an infinite sequence to a list, never terminates:

```ocaml
# let rec tolist = function Nil -> [] | Cons (x, xf) -> x :: tolist (xf ());;
val tolist : 'a seq -> 'a list = <fun>
```

`tolist` is fine on a finite sequence but loops on `from 0`. Whether a sequence program terminates always depends on the consumer.

Pause and predict: how many times is a closure forced by `get 0 (from 1)`? By `get 3 (from 1)`? By `getx 3 (from 1)`?

(None, three, and two.)

# Joining two sequences
For ordinary lists, `xs @ ys` puts `ys` after `xs`. The sequence version is a straightforward imitation:

```ocaml
# let rec appendq xq yq = match xq with
    | Nil -> yq
    | Cons (x, xf) -> Cons (x, fun () -> appendq (xf ()) yq);;
val appendq : 'a seq -> 'a seq -> 'a seq = <fun>
```

Note how the recursive call is wrapped in `fun () ->`: `appendq` returns a cell at once and promises to append the rest later. On a finite first argument it behaves just like `@`:

```ocaml
# let fin = Cons (1, fun () -> Cons (2, fun () -> Nil));;
val fin : int seq = Cons (1, <fun>)
# get 5 (appendq fin (from 10));;
- : int list = [1; 2; 10; 11; 12]
```

But if the first sequence is infinite, the second is **never reached**:

```ocaml
# get 6 (appendq (from 0) (from 100));;
- : int list = [0; 1; 2; 3; 4; 5]
```

However many elements you take, they all come from `from 0`. Mathematically, the sequence "all of $0, 1, 2, \ldots$ followed by all of $100, 101, \ldots$" has elements (like 100) at no finite position, so a sequence, in which every element is at some finite position, cannot represent it.

**Interleaving is fair.** The fix is to alternate. `interleave` takes the head of the first sequence, then **swaps the arguments** for the rest:

```ocaml
# let rec interleave xq yq = match xq with
    | Nil -> yq
    | Cons (x, xf) -> Cons (x, fun () -> interleave yq (xf ()));;
val interleave : 'a seq -> 'a seq -> 'a seq = <fun>
# get 6 (interleave (from 0) (from 100));;
- : int list = [0; 100; 1; 101; 2; 102]
```

The swap `interleave yq (xf ())` is the whole trick: after taking one element from the first sequence, the second sequence becomes the first, so the two take turns. Every element of either sequence now appears at some finite position: element $i$ of `xq` at position $2i$ and element $i$ of `yq` at position $2i + 1$ (counting from 0), as long as both are infinite. A merging operation with this property, that no element of any input waits for ever, is called **fair**.

When one sequence is finite, `interleave` alternates until it runs out, then continues with the other:

```ocaml
# get 5 (interleave fin (from 10));;
- : int list = [1; 10; 2; 11; 12]
```

**Interleaving more than two sequences.** Nesting `interleave` is fair, but not evenly so:

```ocaml
# get 7 (interleave (interleave (from 0) (from 100)) (from 1000));;
- : int list = [0; 1000; 100; 1001; 1; 1002; 101]
```

Half of the output comes from `from 1000`, and the other half is shared between `from 0` and `from 100`, a quarter each. Every element still appears eventually, which is all fairness requires.

**Why fairness matters.** Fairness is not a nicety. When sequences represent the solutions to a search problem, an unfair combination can miss solutions entirely: if you search one infinite branch "first", you never search the others. This is the same issue that makes depth-first search incomplete on infinite trees and motivates breadth-first search in the next lesson. A fair enumeration also gives a constructive way to list an infinite set built from infinite pieces, which is exactly the idea behind the proof that $\mathbb{N} \times \mathbb{N}$ is countable. Worked example 4 below lists every pair of natural numbers in a single sequence.

Pause and predict: in `interleave (from 0) (from 100)`, at which position (counting from 0) does 117 appear? At which position does 9 appear?

(117 is element 17 of the second sequence, so position $2 \times 17 + 1 = 35$. 9 is element 9 of the first, so position 18.)

# Functionals for lazy lists
The higher-order functions you know for lists have sequence versions, and they are what turn sequences into pipelines.

**mapq** applies a function to every element, lazily:

```ocaml
# let rec mapq f = function
    | Nil -> Nil
    | Cons (x, xf) -> Cons (f x, fun () -> mapq f (xf ()));;
val mapq : ('a -> 'b) -> 'a seq -> 'b seq = <fun>
# get 5 (mapq (fun x -> x * x) (from 1));;
- : int list = [1; 4; 9; 16; 25]
```

The function `f` is applied to the head straight away, but the rest of the mapping is delayed. Mapping over an infinite sequence is therefore instant; the work is done one element at a time as the consumer asks.

**filterq** keeps the elements that satisfy a predicate:

```ocaml
# let rec filterq p = function
    | Nil -> Nil
    | Cons (x, xf) ->
        if p x then Cons (x, fun () -> filterq p (xf ()))
        else filterq p (xf ());;
val filterq : ('a -> bool) -> 'a seq -> 'a seq = <fun>
# get 6 (filterq (fun n -> n mod 7 = 3) (from 0));;
- : int list = [3; 10; 17; 24; 31; 38]
```

Look closely at the `else` branch: `filterq p (xf ())` is **not** delayed. If the head fails the test, `filterq` immediately forces the tail and keeps looking, because it must return a sequence whose head satisfies `p`, and it does not yet have one. This has an important consequence. `filterq (fun x -> x < 0) (from 0)` **never returns**: it keeps forcing tails, looking for a negative number in $0, 1, 2, \ldots$ that does not exist. It loops not when you consume it but the moment you build it. In general, `filterq p s` terminates exactly when `s` has an element satisfying `p` (or is finite), and each element taken from the result may take unboundedly long if the matches are sparse.

**iterates** produces $x, f(x), f(f(x)), \ldots$:

```ocaml
# let rec iterates f x = Cons (x, fun () -> iterates f (f x));;
val iterates : ('a -> 'a) -> 'a -> 'a seq = <fun>
# get 6 (iterates (fun x -> 2 * x) 1);;
- : int list = [1; 2; 4; 8; 16; 32]
```

`from k` is just `iterates (fun x -> x + 1) k`. Any recurrence $x_{n+1} = f(x_n)$ is an `iterates`.

**Pipelines.** Combine them. The squares of the odd numbers:

```ocaml
# let odd_squares = mapq (fun x -> x * x) (filterq (fun x -> x mod 2 = 1) (from 1));;
val odd_squares : int seq = Cons (1, <fun>)
# List.fold_left (+) 0 (get 5 odd_squares);;
- : int = 165
```

Read it from the inside out: a producer (`from 1`), a filter, a transformer, and a consumer (`get 5`, then an ordinary fold). No stage knows how many elements will be wanted; the consumer decides. The order of operations is interleaved at run time: `get` asks `mapq` for an element, `mapq` asks `filterq`, `filterq` asks `from` repeatedly until it finds an odd number, and the square flows back. This **demand-driven** control flow is what "the consumer drives the pipeline" means.

**The sieve of Eratosthenes.** The most famous sequence program finds primes. Start with $2, 3, 4, \ldots$. The head, 2, is prime. Remove every multiple of 2 from the rest, and repeat on what remains:

```ocaml
# let rec sieve = function
    | Nil -> Nil
    | Cons (p, nf) -> Cons (p, fun () -> sieve (filterq (fun n -> n mod p <> 0) (nf ())));;
val sieve : int seq -> int seq = <fun>
# get 10 (sieve (from 2));;
- : int list = [2; 3; 5; 7; 11; 13; 17; 19; 23; 29]
```

Why is the head always prime? Each element that reaches the head has survived a filter for every smaller prime, so it has no prime factor smaller than itself, and is therefore prime. Each new prime adds one more filter to the chain, so the $k$th prime has to pass through $k - 1$ filters; the sieve is elegant rather than fast (strictly, it is trial division by all earlier primes, not the array sieve of Eratosthenes, which is far quicker). But it is a striking demonstration: a structure that is "all the primes", built in three lines.

::: viz numberline from=2 to=50 int=yes | After the sieve has used the primes 2 and 3, the survivors are the numbers in A: not divisible by 2 and not divisible by 3. Drag x along the line and check that A holds exactly when B does, so the survivors are the numbers of the form 6k ± 1. Then find the first survivor that is not prime: it is 25, which the filter for 5 removes next.
A: x % 2 != 0 and x % 3 != 0
B: x % 6 = 1 or x % 6 = 5
:::

**More functionals.** In the same style you can write `takewhile p s`, which stops at the first element failing `p`; `zipwith f s t`, which combines two sequences element by element; and a merge of two increasing sequences, which the stretch problem uses. Each follows the same rule: **produce a cell, and wrap every recursive call that builds the rest in `fun () ->`**, except where you genuinely must look further before you can produce anything (as in `filterq`'s `else`).

```ocaml
# let rec takewhile p = function
    | Nil -> Nil
    | Cons (x, xf) -> if p x then Cons (x, fun () -> takewhile p (xf ())) else Nil;;
val takewhile : ('a -> bool) -> 'a seq -> 'a seq = <fun>
# tolist (takewhile (fun x -> x < 50) (mapq (fun x -> x * x) (from 1)));;
- : int list = [1; 4; 9; 16; 25; 36; 49]
```

`takewhile` turns an infinite sequence into a finite one, which is why `tolist` is safe here. It relies on the sequence being increasing; `takewhile` on a sequence that dips below 50 again later would still stop at the first failure.

Pause and predict: does `get 3 (mapq (fun x -> 100 / x) (from 0))` succeed?

(No. `mapq` applies `f` to the head immediately, and the head is 0, so building the first cell raises `Division_by_zero`. Laziness delays the tail, not the head.)

# Numerical computations on infinite sequences
Now the application that the syllabus singles out. To find $\sqrt{a}$, Newton-Raphson applied to $f(x) = x^2 - a$ gives the iteration

$$x_{n+1} = x_n - \frac{x_n^2 - a}{2x_n} = \frac{1}{2}\left(x_n + \frac{a}{x_n}\right).$$

You should be able to derive this. Newton's method replaces a curve by its tangent at $x_n$ and takes the tangent's root as the next guess: $x_{n+1} = x_n - f(x_n)/f'(x_n)$. With $f(x) = x^2 - a$ and $f'(x) = 2x$, that is $x_n - (x_n^2 - a)/(2x_n) = (2x_n^2 - x_n^2 + a)/(2x_n) = (x_n^2 + a)/(2x_n)$, which is the average of $x_n$ and $a/x_n$. There is also a direct way to see why it works: if $x_n$ is too big, then $a/x_n$ is too small (their product is $a$), and their average lies between them, closer to $\sqrt{a}$.

In OCaml, one step is a function, and the infinite sequence of approximations is an `iterates`:

```ocaml
# let next a x = (a /. x +. x) /. 2.0;;
val next : float -> float -> float = <fun>
# get 6 (iterates (next 2.0) 1.0);;
- : float list =
[1.; 1.5; 1.41666666666666652; 1.41421568627450966; 1.41421356237468987;
 1.41421356237309492]
```

The number of correct digits roughly doubles at each step (1, 3, 6, 12, then all 16 or so that a float can hold). This is **quadratic convergence**: if the error is $e_n$, then $e_{n+1} = e_n^2/(2x_n)$. To see why, write $x_n = \sqrt{a} + e_n$; then $x_{n+1} - \sqrt{a} = \frac{x_n^2 + a - 2\sqrt{a}\,x_n}{2x_n} = \frac{(x_n - \sqrt{a})^2}{2x_n}$. Since the right-hand side is a square divided by a positive number, every iterate after the first is at least $\sqrt{a}$, and the errors shrink very fast once they are small.

::: viz plot x=0:4 y=0:4 | The Newton step for square roots as a curve. g is the step x ↦ (x + a/x)/2 and the line is y = x; they cross exactly at x = √a. Start at x = 1 with a = 2: g(1) = 1.5, then read g(1.5) ≈ 1.4167 off the curve, and so on into the crossing. Change a and notice that g has a minimum exactly at the crossing, which is why every guess after the first lands at or above √a, and why the curve is so flat there that convergence is quadratic.
g = (x + a/x)/2
line = x
param a = 2 [0.5, 10]
:::

**The consumer: within.** Now write the stopping rule as a separate function that works on **any** sequence of floats. A good rule is to stop when two successive approximations agree to within a **relative** tolerance $\varepsilon$, that is when $|x - y| \le \varepsilon\,|y|$:

```ocaml
# let rec within eps = function
    | Cons (x, xf) ->
        (match xf () with
         | Cons (y, _) as s -> if abs_float (x -. y) <= eps *. abs_float y then y else within eps s
         | Nil -> x)
    | Nil -> failwith "within";;
val within : float -> float seq -> float = <fun>
# let root a = within 1e-6 (iterates (next a) 1.0);;
val root : float -> float = <fun>
# root 2.0;;
- : float = 1.41421356237309492
# root 10.0;;
- : float = 3.16227766016837908
```

For $a = 2$, the successive differences are about 0.5, 0.083, 0.0025, $2.1 \times 10^{-6}$ and $1.6 \times 10^{-12}$. The fourth difference, $2.1 \times 10^{-6}$, still exceeds $10^{-6} \times 1.414$, so `within` carries on; the fifth is far below, so it returns $x_5$, after five Newton steps. For $a = 10$ it takes six steps, and for $a = 10^6$, starting badly at 1.0, it takes fourteen: the early steps only halve the guess until it is near 1000, and then quadratic convergence takes over. (`root 1e6` returns `1000.00000000001182`, accurate to about 16 significant figures.)

Why a relative test? An absolute test $|x - y| \le \varepsilon$ is too strict for huge numbers (floats near $10^{20}$ cannot even differ by less than $10^{-6}$, so it might never stop) and too lax for tiny ones (for $\sqrt{10^{-14}} = 10^{-7}$, any two guesses below $10^{-6}$ would "agree"). A relative test asks for a fixed number of significant figures, which is what floating-point arithmetic actually provides.

**Why this structure is good.** Compare it with a loop that computes and tests in one place. Here, `iterates (next a) 1.0` knows nothing about stopping; `within` knows nothing about square roots. You can reuse `within` for any convergent method (cube roots, numerical integration with halving step sizes, the series for $e$), and reuse the sequence with another consumer (print the first ten approximations, or stop on an absolute test, or count the steps). This separation of **generation** from **termination** is the main software-engineering lesson of lazy lists, and an argument that appeared in John Hughes's famous essay "Why Functional Programming Matters", which used exactly this Newton-Raphson example.

Pause and predict: what does `get 4 (iterates (next 9.0) 1.0)` give?

(`[1.; 5.; 3.4; 3.0235294117647058]`: $\frac{1}{2}(1 + 9) = 5$, $\frac{1}{2}(5 + 1.8) = 3.4$, $\frac{1}{2}(3.4 + 9/3.4) \approx 3.0235$, closing in on 3.)

# Memoisation: Lazy and the standard Seq
Our sequences recompute everything each time they are consumed, as the counting experiment showed. For most uses in this course that is acceptable, but it can turn a fast algorithm into a slow one when a sequence is defined in terms of **itself** and consumed several times over. The stretch problem shows a dramatic case.

**OCaml's `Lazy` module** provides genuine call-by-need. The expression `lazy e` creates a **suspension** of type `t Lazy.t` (also written `t lazy_t`) without evaluating `e`. `Lazy.force` evaluates it the first time and **stores the result**; later forcings return the stored value at once:

```ocaml
# let x = lazy (print_endline "working"; 6 * 7);;
val x : int lazy_t = <lazy>
# Lazy.force x;;
working
- : int = 42
# Lazy.force x;;
- : int = 42
```

"working" is printed only once. Internally, a suspension is a mutable cell that is overwritten with its value after the first forcing; this is the reference that the course notes say we would otherwise have to program ourselves.

A memoised lazy list simply uses `Lazy.t` for the tail:

```ocaml
# type 'a lseq = LNil | LCons of 'a * 'a lseq Lazy.t;;
type 'a lseq = LNil | LCons of 'a * 'a lseq Lazy.t
# let rec lfrom k = LCons (k, lazy (incr count; lfrom (k + 1)));;
val lfrom : int -> int lseq = <fun>
# let rec lget n s = match n, s with
    | 0, _ -> []
    | _, LNil -> []
    | n, LCons (x, xf) -> x :: lget (n - 1) (Lazy.force xf);;
val lget : int -> 'a lseq -> 'a list = <fun>
# count := 0;;
- : unit = ()
# let ls = lfrom 0;;
val ls : int lseq = LCons (0, <lazy>)
# lget 5 ls;;
- : int list = [0; 1; 2; 3; 4]
# !count;;
- : int = 5
# lget 5 ls;;
- : int list = [0; 1; 2; 3; 4]
# !count;;
- : int = 5
```

The second `lget` did no new work: the count stays at 5, whereas with the `unit ->` version it went from 5 to 10. (The first `lget` still forced one cell too many, for the same reason as `get`.)

**The trade-off.** Memoisation costs memory: every forced cell stays alive as long as the head of the sequence is reachable, so holding on to `ls` while consuming a million elements keeps a million cells in memory. The `unit ->` version keeps nothing, so a consumer that walks along an enormous sequence once uses constant space. Neither is better in general: memoise when elements are expensive and reused; do not when the sequence is walked once and is huge.

**The standard `Seq` module.** Since OCaml 4.07 the standard library has a type of sequences in exactly the style of this lesson, with a slight change of shape:

```text
type 'a Seq.t = unit -> 'a Seq.node
and 'a node = Nil | Cons of 'a * 'a Seq.t
```

Here the **whole** sequence is a thunk, including its first element, so even the head is not computed until forced. So mapping `fun x -> 100 / x` over a `Seq.t` that starts at 0 does not fail when the mapped sequence is built, as it did with `mapq`; it fails only when a consumer demands that first element. `Seq` is not memoised. (`Seq.memoize` exists from OCaml 4.14 if you want memoisation.) Its functions have the familiar names:

```ocaml
# let s = Seq.ints 1 |> Seq.map (fun x -> x * x) |> Seq.filter (fun x -> x mod 2 = 1) |> Seq.take 4 |> List.of_seq;;
val s : int list = [1; 9; 25; 49]
```

You will be expected to write the course's own `seq` functions in an exam, not to call `Seq`, but it is worth knowing that what you have built is how the real library works. Most OCaml data structures (`List`, `Array`, `Hashtbl`, `Map`) have `to_seq` and `of_seq` functions, so `Seq` is the common currency for passing streams of data between them without building intermediate lists.

**The costs of laziness.** Lazy lists are not free. Every element costs a closure allocation as well as a cell; every access goes through an indirect function call; and the order in which work happens is less obvious, which makes time and space harder to predict. The course notes warn that lazy lists have high overheads. Use them when the problem is naturally infinite or demand-driven, or when separating producer from consumer simplifies the program; use ordinary lists otherwise.

Pause and predict: in the `Seq.t` representation, how many elements of `Seq.ints 1` does `Seq.take 4` force by itself, before anything consumes its result?

(None. `Seq.take 4 s` returns a thunk immediately. Only `List.of_seq` forces it, element by element.)

# Reasoning about sequences and how this is examined
**Proving properties.** Infinite sequences cannot be handled by ordinary structural induction, because there is no base case at the "end". But almost every property you need is about **finite prefixes**, and those can be proved by **induction on the number of elements taken**. For example, to show that `mapq` really is `map` on sequences, prove that for all $n \ge 0$, all `f` and all sequences `s`,

$$\texttt{get } n \texttt{ (mapq f s)} = \texttt{List.map f (get } n\ \texttt{s)}.$$

The proof, by induction on $n$ for arbitrary `s`, is worked example 5. The pattern is always the same: case-split on `s` being `Nil` or `Cons (x, xf)`, unfold one step of each definition, and apply the hypothesis to the tail `xf ()`. (More advanced courses use **coinduction** to reason about infinite objects directly; Part IA does not need it.)

**Termination arguments** are usually informal but must be precise. To argue that `get n s` terminates, observe that each recursive call decreases `n`, and that each forcing terminates provided the producer is **productive**: every forcing returns a cell after finite work. `from`, `iterates` and `mapq` of a productive sequence are productive. `filterq p s` is productive only if every tail of `s` contains a further element satisfying `p`. `appendq s t` is productive whenever `s` and `t` are, but if `s` is infinite it never shows `t`.

**What examiners ask, and a method for each.**

- *Write a sequence function* (a variant of `mapq`, `filterq`, a merge, `zipwith`, a sequence of all lists or all trees). Method: copy the shape of the list version; return a `Cons` cell at once; wrap every recursive call that produces the rest in `fun () ->`; handle `Nil`; check the type you would expect, such as `('a -> 'b) -> 'a seq -> 'b seq`.
- *Trace an evaluation.* Method: substitute one step at a time, as in the `get 2 (from 5)` trace, writing closures as `fun () -> ...` and saying when each is forced. Remember call-by-value: arguments are evaluated before the call.
- *Explain why something loops or misses elements.* Method: find the recursive call that is not guarded by `fun () ->` (an ordinary list), or the `filterq` searching for a non-existent element, or the `appendq` whose first argument is infinite. State the precise element that is never reached.
- *Evaluation strategies.* Method: define call-by-value, call-by-name and call-by-need in one sentence each; use a function that uses its argument zero times (shows non-strictness) and one that uses it twice (shows the difference between name and need).
- *Costs.* Method: count forcings; note that the `unit ->` representation recomputes on every consumption, that `Lazy` memoises at the cost of memory, and that closures add overhead.

Past Tripos questions on this lecture (see the Foundations of Computer Science past paper list) have asked for sequences of all finite lists over an alphabet, lazy trees and their enumeration, merging ordered sequences, and explanations of why a given definition is or is not fair. The worked examples and questions below practise each kind.

Pause and predict: is the function `fun s -> get 3 (filterq (fun x -> x mod 2 = 0) s)` total on infinite integer sequences? Give an input on which it fails to terminate.

(No. On `mapq (fun x -> 2 * x + 1) (from 0)`, the odd numbers, `filterq` searches for an even number for ever.)

# Worked examples
::: example d1 | Tracing a pipeline and counting forcings
Evaluate `get 3 (mapq (fun x -> 10 * x) (from 1))`. How many times is a tail closure created by `from` forced?
--- solution
`from 1 = Cons (1, fun () -> from 2)`, so `mapq` returns `Cons (10, fun () -> mapq f (from 2))`, where `f` is `fun x -> 10 * x`, and the inner closure forces `from`'s closure when it is itself forced.

`get 3` takes 10, then forces the `mapq` tail, which forces `from`'s tail to get `from 2` and returns `Cons (20, ...)`. It takes 20, forces again to get `Cons (30, ...)`, takes 30, and, being the slightly eager `get`, forces once more to produce `Cons (40, ...)`, which `get 0` discards.

Result: `[10; 20; 30]`, which OCaml confirms. The closures of `from` are forced 3 times (to make 2, 3 and 4), one of them unnecessarily; with `getx` it would be 2.
:::

::: example d2 | A finite answer from an infinite pipeline
Using only `from`, `filterq`, `mapq`, `get` and `List.fold_left`, compute the sum of the squares of the first five odd numbers. Explain why the definition of the pipeline terminates even though it mentions all the natural numbers.
--- solution
```ocaml
let odd_squares = mapq (fun x -> x * x) (filterq (fun x -> x mod 2 = 1) (from 1))
let answer = List.fold_left (+) 0 (get 5 odd_squares)
```
The answer is $1 + 9 + 25 + 49 + 81 = 165$, confirmed in the toplevel.

Termination: `from 1` returns one cell. `filterq` checks the head 1, which is odd, so it returns a cell at once with its recursion delayed. `mapq` squares the head and delays the rest. So `odd_squares` is built in a constant number of steps. Then `get 5` forces exactly as many tails as it needs: each forcing of `filterq`'s tail forces `from` at most twice (it skips one even number) before finding the next odd number, so the whole computation is finite. The consumer, `get 5`, is what bounds the work.
:::

::: example d2 | Positions in an interleaving
Let `s = interleave (interleave (from 0) (from 100)) (from 1000)`. (a) Write down the first seven elements. (b) At which position (from 0) does 1005 appear? (c) At which position does 3 appear? Justify.
--- solution
(a) The outer `interleave` alternates between the inner interleaving $u = 0, 100, 1, 101, 2, 102, \ldots$ and $v = 1000, 1001, \ldots$, so $s = 0, 1000, 100, 1001, 1, 1002, 101, \ldots$, matching the toplevel's `[0; 1000; 100; 1001; 1; 1002; 101]`.

(b) Element $i$ of the second argument of an interleaving of two infinite sequences is at position $2i + 1$. 1005 is element 5 of $v$, so its position is $2 \times 5 + 1 = 11$.

(c) 3 is element 3 of `from 0`, so it is at position $2 \times 3 = 6$ of $u$. Element 6 of the first argument is at position $2 \times 6 = 12$ of $s$. So 3 is at position 12. In general element $i$ of `from 0` is at position $4i$, element $i$ of `from 100` at $4i + 2$, and element $i$ of `from 1000` at $2i + 1$: the third sequence gets half of the places.
:::

::: example d2 | Enumerating every pair of naturals
Write a sequence `diag 0 0` containing every pair $(a, b)$ of natural numbers exactly once, and find the position of $(a, b)$.
--- solution
Appending "all pairs with $a = 0$", then "all with $a = 1$", and so on would never leave the first block. Instead list the pairs by **diagonals** $a + b = n$, each of which is finite:

```ocaml
let rec diag n k =
  if k > n then diag (n + 1) 0
  else Cons ((k, n - k), fun () -> diag n (k + 1))
```

Here `n` is the current diagonal and `k` runs from 0 to `n`. The recursive call `diag (n + 1) 0` in the first branch is not guarded, but it is safe: it happens only when `k > n`, and it immediately produces a cell because then $k = 0 \le n + 1$. The toplevel gives `get 10 (diag 0 0) = [(0, 0); (0, 1); (1, 0); (0, 2); (1, 1); (2, 0); (0, 3); (1, 2); (2, 1); (3, 0)]`.

Position: the diagonals $0, 1, \ldots, s - 1$, where $s = a + b$, contain $1 + 2 + \cdots + s = s(s + 1)/2$ pairs, and $(a, b)$ is number $a$ (from 0) on its diagonal. So its position is $\frac{(a + b)(a + b + 1)}{2} + a$. Check: $(2, 1)$ has $s = 3$, position $6 + 2 = 8$, and it is indeed element 8 in the list above. Every pair has a finite position, which is the sense in which $\mathbb{N} \times \mathbb{N}$ is countable.
:::

::: example d3 | Proving mapq correct on prefixes
Prove that for all $n \ge 0$, all functions `f` and all sequences `s`, `get n (mapq f s) = List.map f (get n s)`.
--- solution
By induction on $n$, for arbitrary `f` and `s`. Use the defining equations: `get 0 s = []`; `get n Nil = []`; `get n (Cons (x, xf)) = x :: get (n-1) (xf ())` for $n > 0$; `mapq f Nil = Nil`; `mapq f (Cons (x, xf)) = Cons (f x, fun () -> mapq f (xf ()))`; and `List.map f [] = []`, `List.map f (x :: xs) = f x :: List.map f xs`.

**Base case $n = 0$.** `get 0 (mapq f s) = [] = List.map f [] = List.map f (get 0 s)`.

**Step.** Assume the claim for $n - 1$ and **all** sequences (the hypothesis must be general in `s`, because we will apply it to a tail). Let $n > 0$. Case `s = Nil`: `get n (mapq f Nil) = get n Nil = [] = List.map f [] = List.map f (get n Nil)`. Case `s = Cons (x, xf)`:

`get n (mapq f (Cons (x, xf)))`
`= get n (Cons (f x, fun () -> mapq f (xf ())))` (definition of `mapq`)
`= f x :: get (n-1) (mapq f (xf ()))` (definition of `get`, forcing the closure)
`= f x :: List.map f (get (n-1) (xf ()))` (induction hypothesis, with the sequence `xf ()`)
`= List.map f (x :: get (n-1) (xf ()))` (definition of `List.map`)
`= List.map f (get n (Cons (x, xf)))` (definition of `get`).

So the claim holds for all $n$. $\blacksquare$

The proof is valid for infinite sequences because it only ever looks at $n$ elements. It assumes the forcings `xf ()` terminate, that is, that `s` is productive; for a sequence whose tail diverges, both sides diverge.
:::

::: stretch | Hamming numbers, and the price of forgetting
The Hamming numbers are the positive integers whose only prime factors are 2, 3 and 5: $1, 2, 3, 4, 5, 6, 8, 9, 10, 12, 15, \ldots$ (a) Write `merge : 'a seq -> 'a seq -> 'a seq`, which merges two increasing sequences into one increasing sequence without duplicates. (b) Observe that the Hamming sequence $h$ is 1 followed by the merge of $2h$, $3h$ and $5h$, and write it. (c) Explain why your definition does far more work than necessary, and fix it.
--- solution
(a)
```ocaml
let rec merge xq yq = match xq, yq with
  | Nil, q | q, Nil -> q
  | Cons (x, xf), Cons (y, yf) ->
      if x < y then Cons (x, fun () -> merge (xf ()) yq)
      else if y < x then Cons (y, fun () -> merge xq (yf ()))
      else Cons (x, fun () -> merge (xf ()) (yf ()))
```
When the heads are equal, one copy is kept and both sequences advance, which removes duplicates such as 6 (from $2 \times 3$ and $3 \times 2$).

(b) A Hamming number greater than 1 is 2, 3 or 5 times a smaller Hamming number, and conversely. So
```ocaml
let rec h = Cons (1, fun () ->
    merge (mapq (fun x -> 2 * x) h)
      (merge (mapq (fun x -> 3 * x) h) (mapq (fun x -> 5 * x) h)))
```
OCaml accepts this recursive definition of a value because the right-hand side is a constructor and `h` is mentioned only inside a `fun`, so nothing needs `h` while it is being built. `get 15 h` gives `[1; 2; 3; 4; 5; 6; 8; 9; 10; 12; 15; 16; 18; 20; 24]`.

(c) Each of the three scaled sequences walks along `h` **separately**, and every time one of them asks for the tail of `h`, the closure is run afresh, which builds three new scaled sequences, each of which walks `h` again, and so on. Nothing computed for one walk is shared with another. Counting the forcings of `h`'s closure with a reference shows the waste: 27 forcings to get 15 elements, 92 for 30 and 168 for 40, growing much faster than the number of elements.

The cure is memoisation, so that `h`'s tail is computed **once** and its cells are shared by the three consumers:
```ocaml
type 'a lseq = LNil | LCons of 'a * 'a lseq Lazy.t
let rec lmap f = function
  | LNil -> LNil
  | LCons (x, xf) -> LCons (f x, lazy (lmap f (Lazy.force xf)))
let rec lmerge xq yq = match xq, yq with
  | LNil, q | q, LNil -> q
  | LCons (x, xf), LCons (y, yf) ->
      if x < y then LCons (x, lazy (lmerge (Lazy.force xf) yq))
      else if y < x then LCons (y, lazy (lmerge xq (Lazy.force yf)))
      else LCons (x, lazy (lmerge (Lazy.force xf) (Lazy.force yf)))
let rec ham = LCons (1, lazy (lmerge (lmap (fun x -> 2 * x) ham)
                               (lmerge (lmap (fun x -> 3 * x) ham)
                                       (lmap (fun x -> 5 * x) ham))))
```
Now `ham`'s suspension is forced exactly once, and every later cell is likewise computed once and then shared, so the work is proportional to the number of elements taken. `lget 15 ham` gives the same fifteen numbers, and the 1000th Hamming number, 51200000 ($= 2^{14} \cdot 5^5$), arrives almost instantly. This is the clearest example in the course of why call-by-need, not just call-by-name, matters.
:::

# Common mistakes
- Forgetting to wrap the recursive call in `fun () ->`, so that a "lazy" definition such as `Cons (k, from (k + 1))` is a type error, or an ordinary list `k :: upfrom (k + 1)` loops for ever.
- Thinking that laziness delays the head: in `'a seq`, the head of a `Cons` is evaluated when the cell is built, so `mapq (fun x -> 100 / x) (from 0)` fails at once.
- Believing `filterq` always returns quickly. Its `else` branch is not delayed, so `filterq p s` loops if no later element of `s` satisfies `p`.
- Using `appendq` to combine infinite sequences and expecting to see the second one. Use `interleave` when fairness matters.
- Forgetting the swap in `interleave`: `Cons (x, fun () -> interleave (xf ()) yq)` is just `appendq` in disguise and is not fair.
- Assuming a forced thunk is remembered. With `unit -> 'a seq`, every consumption recomputes; only `Lazy.t` memoises.
- Confusing call-by-name with call-by-need: both are non-strict, but only call-by-need evaluates an argument at most once.
- Using an absolute tolerance in `within`, which can fail to stop for large values and stop too early for tiny ones.
- Calling `tolist` (or any consumer that walks to the end) on an infinite sequence.

# Exam technique
- When writing a sequence function, say in one line what the thunk delays ("the recursive call is under `fun () ->`, so the rest is computed only on demand"). It shows the examiner you know why it terminates.
- Give the type of each function you define, such as `interleave : 'a seq -> 'a seq -> 'a seq`; it catches errors in which a tail is a sequence rather than a function.
- For traces, write closures explicitly (`fun () -> from 7`) and mark each forcing. Remember that call-by-value evaluates `xf ()` in an argument position before the call.
- For fairness questions, name an element and its position: "100 never appears in `appendq (from 0) (from 100)`, but appears at position 1 of the interleaving".
- In evaluation-strategy questions, use a function that ignores its argument and one that uses it twice; together they separate all three strategies.
- For proofs, induct on the number of elements taken, generalise over the sequence, and case-split on `Nil` and `Cons`.

# Board notes
- University of Cambridge, Computer Science Tripos Part IA, Foundations of Computer Science (Michaelmas, OCaml). The 2026 to 27 syllabus lists Lecture 9, "Sequences, or lazy lists": non-strict functions such as IF, call-by-need versus call-by-name, lazy lists and their implementation in OCaml, and applications including Newton-Raphson square roots.
- The 2025 to 26 course notes, Lecture 9, cover a pipeline, lazy lists in OCaml, the sequence $k, k+1, \ldots$, consuming a sequence, a sample evaluation, joining two sequences, functionals for lazy lists and numerical computations on infinite sequences. They note that their `get` is slightly too eager and that delayed evaluation is weaker than lazy evaluation. Their exercises include a sequence `map`, a sequence version of `concat`, lazy change-making, lazy binary trees, and lazy lists of all 0-1 lists and of palindromes; try them after this lesson.
- The notes' names differ slightly from library names: the course writes `get`, `appendq`, `filterq`, `iterates`, while the standard library's `Seq` has `take`, `append`, `filter`, `iterate`, and represents a sequence as a thunk of a node.
- OCR A-level Computer Science (H446) does not name lazy evaluation in its specification; Python generators are the nearest familiar idea.

# Connections
- Higher-order functions: `mapq` and `filterq` are `map` and `filter` for a new datatype, and every thunk is a closure.
- Datatypes and trees: `'a seq` is a recursive datatype whose recursion goes through a function type; lazy trees are a Lecture 9 exercise.
- Queues and functional data structures (next lesson): breadth-first search explores possibly infinite trees on demand, and fairness reappears as completeness of search.
- Imperative features and references: references were used here to count forcings, and they are how `Lazy` memoises under the hood.
- Discrete Mathematics: the diagonal enumeration shows $\mathbb{N} \times \mathbb{N}$ is countable; fair interleaving is the constructive version of "a countable union of countable sets is countable".
- Numerical methods: Newton-Raphson, quadratic convergence and relative error tolerances.
- Semantics of Programming Languages (Part IB): call-by-value, call-by-name and call-by-need are defined there formally.

# Summary
- OCaml is strict (call-by-value): arguments are evaluated before the call, so an ordinary function cannot be a lazy `if`.
- Call-by-name substitutes an argument unevaluated and evaluates it at each use; call-by-need evaluates it at most once and remembers it. Both are non-strict.
- `fun () -> e` delays `e`; applying it to `()` forces it. This gives call-by-name.
- `type 'a seq = Nil | Cons of 'a * (unit -> 'a seq)`; `from k = Cons (k, fun () -> from (k + 1))` is infinite but builds one cell at a time.
- `get n s` takes `n` elements (forcing one tail more than needed); the consumer drives the pipeline.
- `appendq` never reaches its second argument if the first is infinite; `interleave` swaps its arguments and is fair.
- `mapq`, `filterq`, `iterates` build pipelines; `filterq`'s `else` branch searches eagerly and can loop. The sieve is three lines.
- `root a = within eps (iterates (next a) 1.0)` separates producing approximations from deciding when to stop; `next a x = (a/x + x)/2` converges quadratically.
- The `unit ->` representation recomputes on every use; `Lazy.t` memoises at the cost of memory; the standard `Seq.t = unit -> 'a node` delays the head too.
- Properties of sequences are proved by induction on the number of elements taken.

# Sources
- University of Cambridge Computer Laboratory, Foundations of Computer Science 2026 to 27 course page and syllabus (Lecture 9, "Sequences, or lazy lists"): https://www.cl.cam.ac.uk/teaching/2627/FoundsCS/
- Foundations of Computer Science course notes, 2025 to 26 edition (OCaml), Lecture 9 "Sequences, or Lazy Lists" and its exercises 9.1 to 9.6: https://www.cl.cam.ac.uk/teaching/2526/FoundsCS/focs-202526-v1.7.pdf
- L. C. Paulson, Foundations of Computer Science course notes (Standard ML), Lecture "Sequences, or Lazy Lists": https://www.cl.cam.ac.uk/teaching/0708/FoundsCS/
- M. Clarkson et al., *OCaml Programming: Correct + Efficient + Beautiful* (Cornell CS 3110), Chapter 8 section "Sequences" and "Laziness".
- J. Hughes, "Why Functional Programming Matters" (1989), for the Newton-Raphson separation of producer and consumer.
- All code in this lesson was run in the OCaml 4.14.1 toplevel, including the forcing counts (5, 4, 10, 5) and the Hamming forcing counts (27, 92, 168).

# Retrieval
Q: What does call-by-value mean?
A: Every argument is evaluated to a value before the function is called; OCaml works this way.
Q: What is the difference between call-by-name and call-by-need?
A: Both pass arguments unevaluated; call-by-name evaluates an argument each time it is used, call-by-need at most once, remembering the result.
Q: Why can't a lazy if be an ordinary OCaml function?
A: OCaml evaluates all arguments before the call, so both branches would be evaluated, and a recursive branch would loop.
Q: What is a thunk?
A: A function of type unit -> t used to delay an expression; applying it to () forces the expression.
Q: Give the course's type of lazy lists.
A: type 'a seq = Nil | Cons of 'a * (unit -> 'a seq).
Q: Why does from 5 terminate?
A: The recursive call from (k + 1) is inside fun () -> ..., so it is not evaluated until the tail is forced.
Q: In what way is the course's get slightly too eager?
A: It forces the tail after the last element it takes, because the argument xf () is evaluated before get checks n = 0.
Q: Why is appendq unfair, and what fixes it?
A: If its first sequence is infinite the second is never reached; interleave, which swaps its arguments at each step, is fair.
Q: When does filterq p s fail to return?
A: When no element of s satisfies p, because its else branch forces the tail at once to keep searching.
Q: What are the Newton step and the stopping rule for square roots?
A: next a x = (a /. x +. x) /. 2.0; within eps stops when |x - y| ≤ eps |y| for successive x, y.
Q: How many Newton steps does root 2.0 take with eps = 1e-6 from 1.0?
A: Five; it returns 1.41421356237309492.
Q: What does Lazy.force do the second time on the same suspension?
A: Returns the stored value without recomputing it (call-by-need).
Q: How does the standard Seq.t differ from the course's seq?
A: Seq.t = unit -> 'a node delays the whole sequence, head included; it is also not memoised.

# Questions
::: q mcq d1 id=lazy-01 sec=1
Which statement best describes what a lazy list provides?
- [ ] A list stored on disk rather than in memory
- [x] A list whose elements are computed only when a consumer asks for them, so it may be infinite
- [ ] A list that is sorted only when it is first read
- [ ] A list whose elements can be changed after it is built
- [ ] A faster replacement for ordinary lists in every program
--- explanation
The point of a lazy list is demand-driven computation, which allows infinite sequences. It is not about storage or mutability, and it is usually slower than an ordinary list because of the closures.
:::

::: q mcq d1 id=lazy-02 sec=1
In the pipeline `get 5 (mapq sq (filterq odd (from 1)))`, which part decides how much work is done?
- [ ] `from 1`, because it produces the elements
- [ ] `filterq odd`, because it discards half of them
- [ ] `mapq sq`, because it is applied last
- [x] `get 5`, the consumer, which drives the pipeline by asking for elements
- [ ] None of them: the work is unbounded
--- explanation
Producers and transformers do nothing until asked. The consumer `get 5` requests five elements, and that request determines how far `from` and `filterq` must run.
:::

::: q mcq d2 id=lazy-03 sec=2
Given `let ifun c a b = if c then a else b`, why does `let rec badfact n = ifun (n = 0) 1 (n * badfact (n - 1))` fail on every argument?
- [ ] `ifun` has the wrong type
- [ ] OCaml does not allow `if` inside a function
- [x] OCaml evaluates all three arguments before calling `ifun`, so `badfact (n - 1)` is always evaluated and the recursion never stops
- [ ] Integer overflow occurs at `n = 0`
- [ ] `badfact` is not declared with `let rec`
--- explanation
Under call-by-value, the third argument is evaluated even when `n = 0`, leading to `badfact (-1)` and so on, until the stack overflows. The built-in `if` is special because it evaluates only the chosen branch.
:::

::: q mcq d2 id=lazy-04 sec=2 kind=detail
Which strategy evaluates an argument at most once, the first time it is needed, and stores the result?
- [ ] Call-by-value
- [ ] Call-by-name
- [x] Call-by-need
- [ ] Call-by-reference
- [ ] Tail recursion
--- explanation
Call-by-need is call-by-name with memoisation; Haskell uses it. Call-by-value evaluates once but always, even if unused; call-by-name evaluates at every use; call-by-reference is about passing addresses, a different question.
:::

::: q numeric d2 id=lazy-05 sec=2 answer=3
Let `let thrice f = f () + f () + f ()`, and suppose `e` prints a line each time it is evaluated. How many lines are printed by `thrice (fun () -> e)` in OCaml?
--- explanation
The thunk is forced three times and nothing is remembered, so `e` is evaluated, and prints, three times. This is call-by-name behaviour. Under call-by-need it would be once.
:::

::: q mcq d1 id=lazy-06 sec=3
Which expression is well typed, given `type 'a seq = Nil | Cons of 'a * (unit -> 'a seq)` and `from : int -> int seq`?
- [ ] `Cons (0, from 1)`
- [x] `Cons (0, fun () -> from 1)`
- [ ] `Cons (fun () -> 0, from 1)`
- [ ] `0 :: from 1`
- [ ] `Cons (0, fun x -> x)`
--- explanation
The tail must have type `unit -> int seq`. `from 1` is an `int seq`, not a function; `fun x -> x` has type `'a -> 'a`, which would need `'a` to be both `unit` and `int seq`; `::` builds ordinary lists.
:::

::: q mcq d2 id=lazy-07 sec=3 kind=detail
What does the toplevel print for `from 5`?
- [ ] `[5; 6; 7; ...]`
- [ ] It never prints anything because `from 5` is infinite
- [x] `- : int seq = Cons (5, <fun>)`
- [ ] `- : int seq = Cons (5, Cons (6, <fun>))`
- [ ] `- : unit -> int seq = <fun>`
--- explanation
`from 5` builds a single cell whose tail is an unforced closure, shown as `<fun>`. It does not build the cell for 6 until the tail is forced.
:::

::: q mcq d2 id=lazy-08 sec=3
What happens on evaluating `let rec upfrom k = k :: upfrom (k + 1)` and then `upfrom 0`?
- [ ] It returns an infinite list instantly
- [ ] The definition is a type error
- [x] The definition is accepted, but `upfrom 0` never returns a list: the recursive call is evaluated before `::`, so it recurses until the stack overflows
- [ ] It returns `[0]`
- [ ] It returns `Cons (0, <fun>)`
--- explanation
Ordinary lists are strict. Without a `fun () ->` guarding the recursive call, the whole list must be built first, which never ends.
:::

::: q numeric d2 id=lazy-09 sec=4 answer=5 kind=detail
A sequence counts every forcing of its tail closures. After a fresh count, the course's `get 5` is applied to it once. How many forcings are recorded?
--- explanation
Five. The four elements after the first each need one forcing, and `get` then forces one more tail (building a sixth cell) before `get 0` discards it, because the argument `xf ()` is evaluated before the recursive call examines `n`.
:::

::: q mcq d2 id=lazy-10 sec=4
Applying the course's `get 5` twice to the same `unit ->` sequence value `s5` (built by `slowfrom 0`, which counts forcings) gives a total of 10 forcings. Why?
- [ ] `get` has a bug that doubles its work
- [x] Forcing a closure does not replace it with its result, so the second `get` recomputes every tail
- [ ] OCaml's garbage collector discarded the first result
- [ ] `s5` was rebuilt from scratch by the toplevel
- [ ] The counter was incremented twice per forcing
--- explanation
The value `s5` is `Cons (0, <fun>)` and stays so. Nothing remembers what the closure returned. This is call-by-name; only `Lazy.t` memoises.
:::

::: q mcq d2 id=lazy-11 sec=5
What is `get 6 (appendq (from 0) (from 100))`?
- [x] `[0; 1; 2; 3; 4; 5]`
- [ ] `[0; 100; 1; 101; 2; 102]`
- [ ] `[100; 101; 102; 103; 104; 105]`
- [ ] It loops for ever
- [ ] `[0; 1; 2; 100; 101; 102]`
--- explanation
`appendq` gives every element of its first argument before any of its second; the first is infinite, so `from 100` is never reached. The interleaving would be the second option. It does not loop because `appendq` delays its recursion.
:::

::: q mcq d2 id=lazy-12 sec=5 kind=detail
Which line makes `interleave` fair?
- [ ] `| Nil -> yq`
- [ ] `Cons (x, fun () -> interleave (xf ()) yq)`
- [x] `Cons (x, fun () -> interleave yq (xf ()))`
- [ ] `Cons (x, fun () -> appendq yq (xf ()))`
- [ ] `Cons (x, xf)`
--- explanation
Swapping the arguments makes the second sequence supply the next element, so the two alternate. The second option never swaps and is just `appendq`. The fourth would put all of `yq` before the rest of `xq`, unfair again.
:::

::: q numeric d2 id=lazy-13 sec=5 answer=35
At which position, counting from 0, does 117 appear in `interleave (from 0) (from 100)`?
--- explanation
117 is element 17 of the second sequence. Elements of the second argument sit at odd positions $2i + 1$, so the position is $2 \times 17 + 1 = 35$.
:::

::: q mcq d2 id=lazy-14 sec=6 kind=detail
What happens when OCaml evaluates `filterq (fun x -> x < 0) (from 0)`?
- [ ] It returns `Nil`
- [ ] It returns `Cons (0, <fun>)`
- [ ] It returns a sequence that loops only when consumed
- [x] It never returns, because `filterq` forces tails immediately while searching for an element that satisfies the predicate
- [ ] It raises `Failure "filterq"`
--- explanation
The `else` branch `filterq p (xf ())` is not delayed. `filterq` cannot return until it has a head satisfying `p`, and there is no negative number in $0, 1, 2, \ldots$ It loops when built, not just when consumed.
:::

::: q mcq d2 id=lazy-15 sec=6
What does `get 3 (mapq (fun x -> 100 / x) (from 0))` do?
- [ ] Returns `[100; 50; 33]`
- [x] Raises `Division_by_zero`, because `mapq` applies the function to the head as soon as it builds the first cell
- [ ] Returns `[0; 100; 50]`
- [ ] Loops for ever
- [ ] Skips the 0 and returns `[100; 50; 33]`
--- explanation
In `'a seq` only the tail is delayed. `mapq f (Cons (0, ...))` computes `f 0 = 100 / 0` straight away. `Seq.t`, which delays the head too, would not fail until the first element was demanded, and then would fail.
:::

::: q mcq d2 id=lazy-16 sec=6
Why is the head of `sieve (from 2)`, and of every sequence that `sieve` is applied to, a prime?
- [ ] Because `filterq` sorts its input
- [x] Because each candidate has passed a filter for every smaller prime, so it has no prime factor smaller than itself
- [ ] Because `from 2` contains only primes
- [ ] Because `mod` returns only primes
- [ ] Because the head is tested for primality explicitly
--- explanation
Every number reaching the head has been checked against all earlier primes. A number at least 2 with no smaller prime factor is prime.
:::

::: q mcq d1 id=lazy-17 sec=6 kind=detail
What is the type of `iterates`, defined by `let rec iterates f x = Cons (x, fun () -> iterates f (f x))`?
- [ ] `('a -> 'b) -> 'a -> 'b seq`
- [x] `('a -> 'a) -> 'a -> 'a seq`
- [ ] `('a -> 'a) -> 'a seq -> 'a seq`
- [ ] `'a -> ('a -> 'a) -> 'a seq`
- [ ] `('a -> 'a seq) -> 'a -> 'a seq`
--- explanation
`x` is the head, so the sequence holds `'a`s; `f x` is passed back as the next `x`, so `f` must return the same type it takes. The first option fails because `f x` is used where an `'a` is needed.
:::

::: q mcq d2 id=lazy-18 sec=7
The Newton step for $\sqrt{a}$ is $x \mapsto \frac{1}{2}(x + a/x)$. Starting from 1.0 with $a = 9$, what are the next three approximations?
- [ ] 4.5, 2.25, 3
- [x] 5, 3.4, approximately 3.0235
- [ ] 5, 3, 3
- [ ] 9, 5, 3.4
- [ ] 1.5, 1.4167, 1.4142
--- explanation
$\frac{1}{2}(1 + 9) = 5$, $\frac{1}{2}(5 + 1.8) = 3.4$, $\frac{1}{2}(3.4 + 9/3.4) \approx 3.0235$ (the toplevel gives 3.0235294117647058). The last option is the sequence for $a = 2$.
:::

::: q numeric d2 id=lazy-19 sec=7 answer=5 kind=detail
How many Newton steps does `root 2.0 = within 1e-6 (iterates (next 2.0) 1.0)` perform before returning?
--- explanation
The successive differences are about 0.5, 0.083, 0.0025, $2.1 \times 10^{-6}$ and $1.6 \times 10^{-12}$. The fourth is still above $10^{-6} \times 1.414$; the fifth is below, so `within` returns $x_5 = 1.41421356237309492$ after five steps.
:::

::: q mcq d2 id=lazy-20 sec=7
Why does `within` use the relative test $|x - y| \le \varepsilon |y|$ rather than $|x - y| \le \varepsilon$?
- [ ] It is faster to compute
- [ ] An absolute test would never stop for small numbers
- [x] Floating-point numbers carry a fixed number of significant figures, so an absolute test can be impossible to satisfy for huge values and far too lax for tiny ones
- [ ] The relative test guarantees the answer is exact
- [ ] OCaml does not have `abs_float` for absolute tests
--- explanation
Near $10^{20}$, adjacent floats differ by much more than $10^{-6}$, so an absolute test might never succeed; near $10^{-7}$, any two small guesses pass it. A relative test asks for a fixed number of correct significant figures.
:::

::: q mcq d2 id=lazy-21 sec=8 kind=detail
After `let x = lazy (print_endline "working"; 6 * 7)`, the user evaluates `Lazy.force x` twice. What is printed?
- [ ] "working" twice
- [x] "working" once, and 42 is returned both times
- [ ] Nothing, because `lazy` discards side effects
- [ ] "working" when `x` is defined, and then nothing
- [ ] A type error, because `x` is not a function
--- explanation
`lazy` delays the expression; the first `Lazy.force` evaluates it, printing once, and stores 42; the second returns the stored value. This is call-by-need.
:::

::: q mcq d2 id=lazy-22 sec=8
Which is a genuine disadvantage of memoising a long sequence with `Lazy.t`?
- [ ] It changes the elements of the sequence
- [ ] It makes the sequence finite
- [x] Every forced cell is kept while the head is still reachable, so walking a huge sequence once can use a lot of memory
- [ ] It forces the whole sequence at once
- [ ] It cannot be used with `filterq`
--- explanation
Memoisation trades memory for time. The `unit ->` version keeps nothing and can stream in constant space; the memoised version keeps every cell it has computed while the sequence is referenced.
:::

::: q mcq d2 id=lazy-23 sec=8 kind=detail
In OCaml's standard library, `type 'a Seq.t = unit -> 'a Seq.node`. What does this representation delay that the course's `'a seq` does not?
- [x] The head of the sequence: even the first element is not computed until the sequence is forced
- [ ] Nothing: they are identical
- [ ] The type checking of the elements
- [ ] Memoisation of the tail
- [ ] The garbage collection of used cells
--- explanation
A `Seq.t` is itself a thunk, so nothing at all is computed until it is applied to `()`. Neither representation memoises.
:::

::: q mcq d3 id=lazy-24 sec=9
Which input makes `fun s -> get 3 (filterq (fun x -> x mod 2 = 0) s)` fail to terminate?
- [ ] `from 0`
- [ ] `mapq (fun x -> 2 * x) (from 0)`
- [x] `mapq (fun x -> 2 * x + 1) (from 0)`
- [ ] `Cons (1, fun () -> Nil)`
- [ ] `interleave (from 0) (from 1)`
--- explanation
The odd numbers contain no even element, so `filterq` searches for ever. On the finite sequence `Cons (1, fun () -> Nil)`, `filterq` reaches `Nil` and returns `Nil`, so `get` returns `[]`. The others contain plenty of even numbers.
:::

::: q written d2 id=lazy-25 sec=6 marks=4
Write `zipwith : ('a -> 'b -> 'c) -> 'a seq -> 'b seq -> 'c seq`, which combines two sequences element by element and stops when either runs out. Then use it with `from` to define the sequence $1 \cdot 2, 2 \cdot 3, 3 \cdot 4, \ldots$ and give its first four elements.
--- markscheme
- B1 Returns `Nil` if either argument is `Nil`.
- B1 On two `Cons` cells, the head is `f x y`.
- B1 The recursive call on both tails is wrapped in `fun () ->`, forcing both tails only when needed.
- B1 `zipwith ( * ) (from 1) (from 2)` (or equivalent), with first four elements 2, 6, 12, 20.
--- model
```ocaml
let rec zipwith f a b = match a, b with
  | Cons (x, xf), Cons (y, yf) -> Cons (f x y, fun () -> zipwith f (xf ()) (yf ()))
  | _ -> Nil
```
The recursive call is under `fun () ->`, so only one cell is built until the consumer asks for more. `zipwith ( * ) (from 1) (from 2)` gives $1 \cdot 2, 2 \cdot 3, \ldots$, and `get 4` of it is `[2; 6; 12; 20]`.
--- explanation
Note the spaces in `( * )`: without them, `(*` opens a comment.
:::

::: q written d3 id=lazy-26 sec=9 marks=5
Prove by induction that for all $n \ge 0$, all integers $k$, `get n (from k) = [k; k+1; ...; k+n-1]` (the empty list when $n = 0$). State clearly what the induction is over and why the hypothesis must hold for all $k$.
--- markscheme
- B1 Induction on $n$, with the statement for all $k$.
- B1 Base case: `get 0 (from k) = []` by the first equation of `get`.
- M1 Step: unfolds `from k = Cons (k, fun () -> from (k+1))` and the third equation of `get` to `k :: get (n-1) (from (k+1))`.
- M1 Applies the hypothesis at $k + 1$ (not $k$) to get `k :: [k+1; ...; k+n-1]`.
- A1 Concludes `[k; ...; k+n-1]`, and explains that the hypothesis is used at a different $k$, so it must be general in $k$.
--- model
Induction on $n$; the claim $P(n)$ is: for all $k$, `get n (from k) = [k; ...; k+n-1]`. Base: `get 0 (from k) = []`, the empty list, as required. Step: assume $P(n-1)$ and let $n > 0$. Then `get n (from k) = get n (Cons (k, fun () -> from (k+1))) = k :: get (n-1) (from (k+1))`, by the definitions of `from` and `get` (forcing the closure gives `from (k+1)`). By $P(n-1)$ applied with $k + 1$ in place of $k$, `get (n-1) (from (k+1)) = [k+1; ...; k+n-1]`. Hence `get n (from k) = [k; k+1; ...; k+n-1]`. The hypothesis was used at $k + 1$, so $P$ had to be stated for all $k$. $\blacksquare$
--- explanation
This is the standard shape of a proof about a sequence: induct on how many elements you take, and generalise everything that changes in the recursive call.
:::

::: q written d3 id=lazy-27 sec=5 marks=5
(a) Explain, naming a specific element, why `appendq (from 0) (from 100)` cannot be used to enumerate the union of the two sets of numbers. (b) Define `interleave` and state where (from position 0) element $i$ of each argument appears when both are infinite. (c) Define a sequence containing every integer, positive, negative and zero, exactly once.
--- markscheme
- B1 (a) 100 (or any element of `from 100`) appears at no finite position, because `appendq` must exhaust the infinite first sequence first.
- B1 (b) Correct code with the swap `interleave yq (xf ())`, and `Nil -> yq`.
- B1 (b) Element $i$ of the first argument at $2i$, of the second at $2i + 1$.
- M1 (c) Interleaves the non-negatives with the negatives.
- A1 (c) Correct sequence such as `interleave (from 0) (mapq (fun n -> -n) (from 1))`, giving $0, -1, 1, -2, 2, \ldots$, with no integer repeated.
--- model
(a) `appendq` produces every element of its first argument before any of its second. Since `from 0` never ends, 100 is never produced: there is no $n$ for which `get n` returns a list containing 100.

(b)
```ocaml
let rec interleave xq yq = match xq with
  | Nil -> yq
  | Cons (x, xf) -> Cons (x, fun () -> interleave yq (xf ()))
```
For two infinite arguments, element $i$ of the first is at position $2i$ and element $i$ of the second at $2i + 1$.

(c) `interleave (from 0) (mapq (fun n -> -n) (from 1))` gives $0, -1, 1, -2, 2, -3, \ldots$: every non-negative integer comes from the first sequence and every negative one from the second, each exactly once.
--- explanation
This is the constructive form of the fact that $\mathbb{Z}$ is countable.
:::
