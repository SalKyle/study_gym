---
id: cam1.foundations-of-computer-science-.imperative-features-and-references
title: Imperative features and references
version: 1
updated: 2026-12-28
minutes: 120
---
# Objectives
- Explain what separates procedural (imperative) code from pure functional code, and why the loss of referential transparency matters.
- Create, read and update references with `ref`, `!` and `:=`, give the types of all three, and predict the effect of aliasing.
- Use commands, the `unit` type and sequencing `e1; e2`, and write `while` and `for` loops with references, justified by a loop invariant.
- Build functions with private, persistent state by closing over a reference (counters, bank accounts).
- Use OCaml arrays: `Array.make`, `Array.init`, `a.(i)`, `a.(i) <- v`, bounds checking, and the shared-row trap of `Array.make` with a mutable initial value.
- Define mutable records and mutable linked lists (`'a mlist`), and trace destructive operations such as `extend` and `join`, including how cycles arise.
- Distinguish structural equality `=` from physical equality `==`, and explain the weak type variables (`'_weak1`) that the value restriction produces.

# Prerequisites
- Expressions, types and recursion in OCaml, especially tail recursion and accumulators: a tail-recursive function is a loop in disguise, and this lesson shows the loop itself.
- Lists and pattern matching, and datatypes (the `'a mlist` type is an ordinary variant whose tail happens to be a reference).
- Higher-order functions and closures: private state is nothing more than a closure that captures a reference.
- Exceptions (`exception TooMuch of int`, `raise`) at the level used in the course so far.

# Why imperative features matter
Everything in Foundations of Computer Science up to this point has been **pure**. A pure expression has a value and nothing else: evaluating `fact 5` gives 120 today, tomorrow and in every context, and evaluating it twice changes nothing. This property is called **referential transparency**: you may replace any expression by its value without changing the meaning of the program. It is what made substitution traces and proofs by induction work so smoothly in earlier lessons.

Real machines, however, are not pure. Memory is a huge collection of cells whose contents change. Files are written, network packets are sent, a screen is redrawn. Procedural languages such as C, Java and Python expose this directly: a variable is a **box** whose contents you overwrite with assignment, and a program is a sequence of **commands** that change the state of the machine. The final lecture of the course, "Elements of Procedural Programming" (Lecture 11 in the 2025 to 26 notes), shows how OCaml supports this style too, and, crucially, how it keeps the two worlds apart.

OCaml's design is unusual and worth admiring. In C or Python every variable is mutable by default and you must work hard to prove that something does not change. In OCaml every name is immutable by default, and mutation is only possible through a small number of explicit, typed mechanisms:

- **references**, values of type `'a ref`, which are single mutable cells;
- **arrays**, values of type `'a array`, which are fixed-length blocks of mutable cells;
- **mutable record fields**, declared with the keyword `mutable`;
- input and output, such as `print_string`.

Because each of these shows up in the **type**, you can see at a glance which parts of a program might change state. A function of type `int list -> int` might use a reference internally, but it cannot change anything you gave it, since lists are immutable. A function of type `int array -> unit` almost certainly exists to change its argument.

Why would a functional programmer ever want state? There are four honest reasons, and the course returns to each.

1. **Efficiency.** Some algorithms are naturally expressed by updating a table in place: the sieve of Eratosthenes, dynamic programming, hash tables, graph algorithms that mark nodes as visited. A functional version may be possible but slower by a logarithmic factor or more.
2. **Interaction with the world.** A program that reads input and writes output is, by definition, causing effects.
3. **Encapsulated state.** A random number generator, a counter that issues fresh identifiers, or a bank account all need to remember something between calls.
4. **Shared, changing structure.** Doubly linked lists, circular buffers and graphs with cycles are awkward to express without mutable links.

The price is reasoning. Once an expression can change state, its value depends on **when** it is evaluated and on **what else** shares the same cells. Proofs need loop invariants rather than simple induction on the structure of the data, and two names that refer to the same cell (aliasing) can change each other's values behind your back. A good Part IA answer shows that you understand both sides: when imperative features help, and what they cost.

**Where it is examined.** Foundations of Computer Science is examined in Paper 1. Questions on this material typically ask you to trace a short sequence of reference operations and state every value and type, to write a loop or an array algorithm (often with a loop invariant), to write or explain a function with private state, or to work with the mutable list type `'a mlist` from the lecture notes, including destructive operations and their side effects. The final part of such a question often asks you to compare the imperative solution with a functional one.

Pause and predict: in Python, after `a = [1, 2]; b = a; b.append(3)`, what is `a`? Hold on to your answer; OCaml arrays and references behave the same way, and the reason is the heart of this lesson.

# References: creating, reading and updating
A **reference** is a mutable cell holding one value. OCaml gives you exactly three primitives:

| Primitive | Type | Meaning |
|---|---|---|
| `ref e` | `'a -> 'a ref` | Evaluate `e`, allocate a new cell containing its value, return the cell. |
| `!r` | `'a ref -> 'a` | Dereference: return the current contents of cell `r`. |
| `r := e` | `'a ref -> 'a -> unit` | Assignment: evaluate `e`, store its value in cell `r`, return `()`. |

The toplevel confirms the types:

```ocaml
# ref;;
- : 'a -> 'a ref = <fun>
# (!);;
- : 'a ref -> 'a = <fun>
# (:=);;
- : 'a ref -> 'a -> unit = <fun>
```

Read these types carefully, because they tell the whole story. `ref` takes a value of any type and gives back a cell for that type. `!` takes a cell and gives back its contents. `:=` takes a cell and a new value **of the same type** and gives back `unit`: nothing useful, because the point of the operation is its effect.

Now try them:

```ocaml
# let p = ref 5;;
val p : int ref = {contents = 5}
# !p;;
- : int = 5
# p := !p + 1;;
- : unit = ()
# !p;;
- : int = 6
```

Three things to notice.

- **`p` itself never changes.** The name `p` is bound, once and for all, to a cell. What changes is the **contents** of the cell. This is the key distinction between OCaml and a language like Python: in OCaml, names are still immutable; it is the cell that is mutable.
- **You must dereference explicitly.** `p + 1` is a type error, because `p` has type `int ref`, not `int`. You write `!p + 1`. In C or Java the dereference is implicit in most places, which is convenient and also a source of confusion; OCaml makes you say exactly what you mean.
- **A reference is a record.** The toplevel prints `{contents = 5}`. In the standard library, `'a ref` is defined as a record type with one mutable field, `type 'a ref = { mutable contents : 'a }`, and `!r` is just `r.contents`. References are not magic; they are the simplest possible mutable record.

## Aliasing
Now the crucial experiment:

```ocaml
# let q = p;;
val q : int ref = {contents = 6}
# q := 100;;
- : unit = ()
# !p;;
- : int = 100
```

Assigning through `q` changed `!p`. The declaration `let q = p` did **not** copy the cell; it gave a second name to the **same** cell. Two names for one cell are called **aliases**, and the phenomenon is **aliasing**. This is exactly what happened in the Python prediction: `b = a` makes `b` another name for the same list, so `b.append(3)` changes `a` to `[1, 2, 3]`.

::: viz steps | Aliasing, one step at a time. Press Next and watch the boxes: names on the left never change, but the cell they point to does. Notice the moment `q` becomes a second name for `p`'s cell, and the moment `r` gets a brand new cell that merely holds an equal value.
`let p = ref 5`

$$p \longrightarrow [\,5\,]$$

A new cell is allocated and `p` names it.
--- step
`p := !p + 1`

$$p \longrightarrow [\,6\,]$$

Read the contents (5), add 1, write 6 back into the same cell. `p` still names the same cell.
--- step
`let q = p`

$$p \longrightarrow [\,6\,] \longleftarrow q$$

No new cell. `q` is an alias: a second name for the cell `p` names.
--- step
`q := 100`

$$p \longrightarrow [\,100\,] \longleftarrow q$$

One write, seen through both names. `!p` is now 100 although we never mentioned `p`.
--- step
`let r = ref 100`

$$p \longrightarrow [\,100\,] \longleftarrow q \qquad r \longrightarrow [\,100\,]$$

`ref` always allocates a **fresh** cell. `r` holds an equal value in a different cell, so `p = r` is true but `p == r` is false.
:::

## Two kinds of equality
The last step of that visual raises a question: are `p` and `r` equal? They hold the same value, but they are different cells, and a later assignment to one will not affect the other. OCaml provides two equality tests, and here they disagree:

```ocaml
# let r = ref 100;;
val r : int ref = {contents = 100}
# p = r;;
- : bool = true
# p == r;;
- : bool = false
# p == q;;
- : bool = true
```

- **Structural equality** `=` compares contents, recursively. `p = r` is true because both cells contain 100.
- **Physical equality** `==` asks whether two values are the very same object in memory. `p == r` is false because `ref` made two cells; `p == q` is true because they are aliases.

For immutable values the difference never matters to the meaning of a program, which is why earlier lessons told you to ignore `==`. For mutable values it matters a great deal: physical equality is precisely the question "will an update to one be seen through the other?" That is why a cycle detector for mutable lists, in the stretch problem, uses `==`.

## References can hold anything
A reference can contain any type, including lists, functions and other references:

```ocaml
# let x = ref [];;
val x : '_weak1 list ref = {contents = []}
# x := [1];;
- : unit = ()
# x;;
- : int list ref = {contents = [1]}
```

The strange type `'_weak1 list ref` is not a mistake; it is the value restriction at work, and the section on reasoning about state explains it. For now, notice that the toplevel fixed the type to `int list ref` the moment we stored an `int list`, and it will now refuse to store a `string list` in `x`.

# Commands, unit and sequencing
An expression evaluated for its effect rather than its value is called a **command**. In OCaml a command is still an expression, and still has a type, almost always `unit`, whose only value is `()`. Assignment `r := e`, array update `a.(i) <- e`, `print_string s` and loops all have type `unit`.

**Sequencing.** To perform several commands in order, separate them by semicolons:

$$e_1;\; e_2;\; \dots;\; e_n$$

OCaml evaluates $e_1$, throws away its value, evaluates $e_2$, and so on, and the value of the whole sequence is the value of $e_n$. So the sequence has the type of its **last** expression:

```ocaml
# print_string "a"; print_string "b"; 3 * 7;;
ab- : int = 21
# let seq_val = (print_endline "side"; 42);;
side
val seq_val : int = 42
```

In the first line, `ab` is printed (with no newline, so the toplevel's reply follows it directly) and the whole expression has value 21. In the second, the effect happens while the declaration is evaluated, and `seq_val` is bound to 42. OCaml warns you if a non-final expression in a sequence has a type other than `unit`, since throwing away a useful value is usually a bug; if you really mean it, write `ignore e`.

**Brackets and `begin ... end`.** The semicolon binds very loosely, more loosely than `if`, so this is a classic trap:

```text
if !balance >= amt then balance := !balance - amt; print_endline "done"
```

The `if` (with no `else`) covers only `balance := !balance - amt`; the `print_endline` happens whatever the condition. To put a sequence inside a branch, bracket it with `( ... )` or, more readably, `begin ... end`. The bank account below does exactly this.

**`if` without `else`.** In pure code an `if` needs an `else`, because the expression must have a value either way. When the `then` branch has type `unit`, OCaml lets you omit the `else`, and supplies `else ()` for you:

```ocaml
# if !u > 0 then print_endline "positive";;
positive
- : unit = ()
```

(Here `u` was a reference holding 2.) If the `then` branch had any other type, omitting the `else` would be a type error.

**Evaluation order matters now.** In a pure program it makes no difference in which order the two arguments of `+` are evaluated. Once expressions have effects, it does. Consider a function that increments a counter and returns its new value:

```ocaml
# let n = ref 0 in let f () = n := !n + 1; !n in f () * 10 + f ();;
- : int = 21
```

If OCaml evaluated left to right, the first call would give 1 and the second 2, so the result would be $1 \times 10 + 2 = 12$. The actual answer is 21: the compiler evaluated the **right-hand** `f ()` first (getting 1), then the left-hand one (getting 2), giving $2 \times 10 + 1$. The OCaml manual deliberately leaves the order of evaluation of operands **unspecified**, and the standard implementation happens to work right to left. The lesson is not to memorise that fact but to **never write code whose meaning depends on it**. If order matters, make it explicit with `let`:

```ocaml
# let c = ref 0 in let a = incr_and_get c in let b = incr_and_get c in (a, b);;
- : int * int = (1, 2)
```

Here `incr_and_get` is `let incr_and_get c = c := !c + 1; !c`, of type `int ref -> int`. A `let ... in` always evaluates its definition before its body, so the order is guaranteed.

Pause and predict: what is the type of `let r = ref 3 in r := 4`? (Answer: `unit`, the type of the final expression `r := 4`; the value 4 is stored but not returned.)

# Iteration: while and for
With references we can write loops. OCaml has two loop forms, both commands of type `unit`.

**The `while` loop.** `while c do body done` evaluates the condition `c`; if it is `true`, it evaluates the body (which should have type `unit`) and repeats; if `false`, it stops and returns `()`. A `while` loop can only terminate if something in the body changes a reference that the condition reads. Here is list length written procedurally, the example from the lecture:

```ocaml
# let length xs =
    let lp = ref xs and np = ref 0 in
    while !lp <> [] do
      lp := List.tl !lp;
      np := 1 + !np
    done;
    !np;;
val length : 'a list -> int = <fun>
# length [10; 20; 30; 40];;
- : int = 4
```

Compare it with the tail-recursive version from the first lesson:

```text
let rec addlen (n, l) = match l with [] -> n | _ :: t -> addlen (n + 1, t)
```

They are the same algorithm. The accumulator argument `n` has become the reference `np`; the list argument `l` has become `lp`; the tail call has become the next iteration of the loop. This is the deep connection you should be able to state in an exam: **a tail-recursive function is a loop, and its arguments are the loop's variables.** The OCaml compiler in fact turns tail calls into jumps, so the two versions run in the same constant stack space.

Notice also that the type is still `'a list -> int`. The references are created inside the function and never escape, so from the outside `length` is as pure as any other function: same argument, same answer. Imperative implementation does not have to mean imperative interface.

## Loop invariants
How do you know a loop is correct? Induction on the list worked for recursion; for a loop the corresponding tool is a **loop invariant**: a statement about the references that is

1. **true before the loop starts** (initialisation),
2. **preserved by one execution of the body** whenever the condition is true (maintenance), and
3. **useful when the loop stops**: together with the negated condition, it gives the result you want (termination plus the postcondition).

For `length xs`, the invariant is

$$\texttt{!np} + \text{len}(\texttt{!lp}) = \text{len}(\texttt{xs}).$$

- Initially `!np = 0` and `!lp = xs`, so the left side is $0 + \text{len}(xs)$. True.
- If the condition holds, `!lp` is non-empty, say $h :: t$. The body sets `lp` to $t$ (length one less) and adds 1 to `np`, so the sum is unchanged. Preserved.
- When the loop stops, `!lp = []`, so $\text{len}(\texttt{!lp}) = 0$ and the invariant says `!np` $= \text{len}(xs)$. Exactly the answer.

Termination needs a separate argument: a **variant**, a natural number that strictly decreases each time round. Here it is $\text{len}(\texttt{!lp})$. You met this idea as the termination measure for recursion; it is the same idea.

::: viz steps | Tracing `length [10; 20; 30]`. At each step check that the invariant `!np + len !lp = 3` still holds, and watch the variant `len !lp` fall by one until the condition fails.
Before the loop: `!lp = [10; 20; 30]`, `!np = 0`.

Invariant: $0 + 3 = 3$. Variant: 3.
--- step
Condition `!lp <> []` is true. Body: `lp := [20; 30]`, `np := 1`.

Invariant: $1 + 2 = 3$. Variant: 2.
--- step
Condition true. Body: `lp := [30]`, `np := 2`.

Invariant: $2 + 1 = 3$. Variant: 1.
--- step
Condition true. Body: `lp := []`, `np := 3`.

Invariant: $3 + 0 = 3$. Variant: 0.
--- step
Condition `[] <> []` is false, so the loop stops and returns `()`. The sequence continues with `!np`.

Invariant plus `!lp = []` gives `!np = 3`, the length. A variant of 0 cannot decrease further, which is why the loop had to stop.
:::

**The `for` loop.** When the number of iterations is known in advance, `for i = a to b do body done` runs the body with `i` bound to $a, a+1, \dots, b$ (no iterations if $a > b$), and `for i = a downto b` counts down. The loop variable `i` is an ordinary immutable name, rebound each time round; you cannot assign to it.

```ocaml
# let fact_loop n =
    let acc = ref 1 in
    for i = 1 to n do acc := !acc * i done;
    !acc;;
val fact_loop : int -> int = <fun>
# fact_loop 10;;
- : int = 3628800
```

The invariant: after the iteration with loop variable $i$, `!acc` $= i!$. Before the loop it is $0! = 1$, which is the initial value.

A `for` loop shines in Fibonacci, where two references hold consecutive values:

```ocaml
# let fib_loop n =
    let a = ref 0 and b = ref 1 in
    for _ = 1 to n do
      let t = !a + !b in
      a := !b; b := t
    done;
    !a;;
val fib_loop : int -> int = <fun>
# fib_loop 10;;
- : int = 55
# fib_loop 50;;
- : int = 12586269025
```

Invariant: after $k$ iterations, `!a` $= F_k$ and `!b` $= F_{k+1}$. The temporary `t` is essential: writing `a := !b; b := !a + !b` would use the **new** `!a` in the second assignment, and you would compute powers of two instead. When updating several references "simultaneously", always compute the new values first, then assign.

Pause and predict: what does `let r = ref 0 in for i = 5 downto 1 do r := !r * 10 + i done; !r` return? (Each iteration appends a digit, so the answer is 54321.)

# Private, persistent state
The most elegant use of references in OCaml combines them with closures. A function defined inside the scope of a reference captures that reference, and the reference lives as long as the function does, even after the definition that created it has finished. Nobody else can reach it. This gives **private, persistent state**.

```ocaml
# let make_counter () =
    let count = ref 0 in
    fun () -> count := !count + 1; !count;;
val make_counter : unit -> unit -> int = <fun>
# let tick = make_counter ();;
val tick : unit -> int = <fun>
# tick ();;
- : int = 1
# tick ();;
- : int = 2
# tick ();;
- : int = 3
# let tock = make_counter ();;
val tock : unit -> int = <fun>
# tock ();;
- : int = 1
# tick ();;
- : int = 4
```

Each call of `make_counter ()` evaluates `ref 0` afresh and so creates a **new** cell, which the returned function captures. `tick` and `tock` therefore have independent counters. No code anywhere else can read or reset `tick`'s cell, because the name `count` is in scope only inside `make_counter`'s body. This is **encapsulation**, achieved with nothing but scope, and it is exactly the idea that object-oriented languages package as private fields and methods (the next course, Object-Oriented Programming in Java, starts from here).

Look closely at the type `unit -> unit -> int`. Where the reference is created matters enormously. Compare:

```ocaml
# let bad_counter () = let count = ref 0 in count := !count + 1; !count;;
val bad_counter : unit -> int = <fun>
# bad_counter ();;
- : int = 1
# bad_counter ();;
- : int = 1
# let shared = let count = ref 0 in fun () -> count := !count + 1; !count;;
val shared : unit -> int = <fun>
# shared ();;
- : int = 1
# shared ();;
- : int = 2
```

- In `bad_counter` the `ref 0` is inside the function body, so it runs on **every call**: a new cell each time, always reaching 1. Nothing persists.
- In `shared` the `ref 0` runs **once**, when `shared` is defined, and the `fun` captures it. One counter, shared by every call.
- In `make_counter` the `ref 0` runs once **per call of `make_counter`**, giving a factory of independent counters.

The rule: a `ref` expression allocates a cell each time it is evaluated, and it is evaluated whenever the code around it runs. Ask "how many times does this `ref` run?" and the behaviour follows.

## Bank accounts
The lecture notes make the same point with a bank account that raises an exception rather than going overdrawn:

```ocaml
# exception TooMuch of int;;
exception TooMuch of int
# let make_account initial =
    let balance = ref initial in
    fun amt ->
      if amt > !balance then raise (TooMuch (amt - !balance))
      else begin balance := !balance - amt; !balance end;;
val make_account : int -> int -> int = <fun>
# let student = make_account 500;;
val student : int -> int = <fun>
# let parent = make_account 2000;;
val parent : int -> int = <fun>
# student 150;;
- : int = 350
# student 200;;
- : int = 150
# parent (-300);;
- : int = 2300
# student 400;;
Exception: TooMuch 250.
# student 150;;
- : int = 0
```

The function returned is a "withdraw" operation: it takes an amount and returns the new balance. A negative amount is a deposit. The exception carries the shortfall: with 150 in the account, a request for 400 is 250 too much. Because the exception is raised **before** any assignment, a failed withdrawal leaves the balance untouched, which is why the final withdrawal of 150 still succeeds and leaves 0. The two accounts are independent for the same reason the counters were: each call of `make_account` makes a fresh `balance` cell.

Notice the `begin ... end` around the `else` branch. Here it happens not to be essential: without it, the code parses as `(if amt > !balance then raise ... else balance := !balance - amt); !balance`, and because the `then` branch raises, the final `!balance` is reached only after a successful withdrawal, so it still works (try it in the toplevel). But the moment the `then` branch does anything other than raise, say returning `-1` as an error code, the unbracketed version stops type-checking or runs `!balance` in both cases. Bracketing the sequence states your intention and removes the question entirely; examiners expect it.

To offer several operations on one private state, return several closures that share the cell, for example as a pair or a record:

```ocaml
# let make_counter2 () =
    let n = ref 0 in
    ((fun () -> incr n; !n), (fun () -> n := 0));;
val make_counter2 : unit -> (unit -> int) * (unit -> unit) = <fun>
```

Here `incr n` is the library's shorthand for `n := !n + 1` (and `decr` subtracts 1). Both closures capture the same `n`, so `reset` really does reset the counter that `next` advances. This "record of closures over shared state" is an object in all but name.

# Arrays
A reference is one mutable cell; an **array** is a fixed number of mutable cells in a contiguous block of memory, indexed from 0. The point of an array is **constant-time access to any element by its index**, which lists cannot offer (getting the $i$-th element of a list takes $i$ steps).

| Operation | Type | Meaning |
|---|---|---|
| `Array.make n x` | `int -> 'a -> 'a array` | New array of `n` cells, each holding `x`. |
| `Array.init n f` | `int -> (int -> 'a) -> 'a array` | New array whose cell `i` holds `f i`. |
| `a.(i)` or `Array.get a i` | `'a array -> int -> 'a` | Contents of cell `i`. |
| `a.(i) <- x` or `Array.set a i x` | `'a array -> int -> 'a -> unit` | Store `x` in cell `i`. |
| `Array.length a` | `'a array -> int` | Number of cells (fixed when created). |

Array literals are written `[| 1; 2; 3 |]`.

```ocaml
# let a = Array.make 5 0;;
val a : int array = [|0; 0; 0; 0; 0|]
# a.(2) <- 7;;
- : unit = ()
# a;;
- : int array = [|0; 0; 7; 0; 0|]
# Array.set a 0 9;;
- : unit = ()
# a;;
- : int array = [|9; 0; 7; 0; 0|]
# Array.init 6 (fun i -> i * i);;
- : int array = [|0; 1; 4; 9; 16; 25|]
# a.(5);;
Exception: Invalid_argument "index out of bounds".
```

**Bounds checking.** The valid indices of an array of length $n$ are $0$ to $n - 1$. OCaml checks every access and raises `Invalid_argument "index out of bounds"` for anything else, so `a.(5)` on a five-element array fails safely. C does not check, and an out-of-range write in C silently corrupts whatever happens to sit next to the array in memory: one of the oldest and most dangerous classes of security bug. Off-by-one errors in loop bounds (`for i = 0 to n` instead of `n - 1`) are the commonest source of this exception.

**Arrays are mutable, so they alias.** An array variable names the block, not a copy of it:

```ocaml
# let a1 = [|1; 2; 3|];;
val a1 : int array = [|1; 2; 3|]
# let a2 = a1;;
val a2 : int array = [|1; 2; 3|]
# let a3 = Array.copy a1;;
val a3 : int array = [|1; 2; 3|]
# a2.(0) <- 99;;
- : unit = ()
# (a1, a3);;
- : int array * int array = ([|99; 2; 3|], [|1; 2; 3|])
```

`a2` is an alias of `a1`, so the write is visible through `a1`; `Array.copy` made a genuinely new block, so `a3` is unaffected.

## The shared-row trap
Here is the mistake that catches almost everyone once. To make a 3 by 3 grid of zeros, you might write:

```ocaml
# let grid = Array.make 3 (Array.make 3 0);;
val grid : int array array = [|[|0; 0; 0|]; [|0; 0; 0|]; [|0; 0; 0|]|]
# grid.(0).(0) <- 1;;
- : unit = ()
# grid;;
- : int array array = [|[|1; 0; 0|]; [|1; 0; 0|]; [|1; 0; 0|]|]
```

One write changed **all three rows**. Why? `Array.make 3 x` evaluates `x` **once** and stores that one value in all three cells. Here `x` is an array, so all three cells hold the same row: the rows are aliases. The fix is to create each row separately, with `Array.init 3 (fun _ -> Array.make 3 0)` or the library function `Array.make_matrix`:

```ocaml
# let grid2 = Array.make_matrix 3 3 0;;
val grid2 : int array array = [|[|0; 0; 0|]; [|0; 0; 0|]; [|0; 0; 0|]|]
# grid2.(0).(0) <- 1;;
- : unit = ()
# grid2;;
- : int array array = [|[|1; 0; 0|]; [|0; 0; 0|]; [|0; 0; 0|]|]
```

This is the same rule as for `ref` in the counter examples: an expression that allocates mutable state allocates it **each time it is evaluated, and only then**. `Array.make 3 (Array.make 3 0)` evaluates the inner `Array.make` once; `Array.init 3 (fun _ -> ...)` calls the function, and so evaluates its body, three times. With an immutable initial value such as `0` the sharing is harmless, which is why the trap only appears with mutable contents.

## Algorithms in place
Arrays make **in-place** algorithms possible: the input is rearranged inside its own memory, using only a constant amount of extra space. Reversing an array swaps the ends and works inwards:

```ocaml
# let reverse_in_place a =
    let n = Array.length a in
    for i = 0 to n / 2 - 1 do
      let t = a.(i) in
      a.(i) <- a.(n - 1 - i);
      a.(n - 1 - i) <- t
    done;;
val reverse_in_place : 'a array -> unit = <fun>
# let v = [| 1; 2; 3; 4; 5 |];;
val v : int array = [|1; 2; 3; 4; 5|]
# reverse_in_place v;;
- : unit = ()
# v;;
- : int array = [|5; 4; 3; 2; 1|]
```

The type `'a array -> unit` announces that the function works by effect. The loop runs $\lfloor n/2 \rfloor$ times; for $n = 5$ that is twice, and the middle element stays put. Contrast the functional `List.rev`, which builds a new list of $n$ cells and leaves the old one intact: the imperative version saves memory but destroys its input, so any other part of the program holding the array sees it reversed.

Selection sort is the classic in-place sort. For each position $i$ it finds the smallest element in positions $i$ to $n - 1$ and swaps it into position $i$:

```ocaml
# let selection_sort a =
    let n = Array.length a in
    for i = 0 to n - 2 do
      let m = ref i in
      for j = i + 1 to n - 1 do
        if a.(j) < a.(!m) then m := j
      done;
      let t = a.(i) in
      a.(i) <- a.(!m);
      a.(!m) <- t
    done;;
val selection_sort : 'a array -> unit = <fun>
# let d = [| 6; 3; 8; 1; 5 |];;
val d : int array = [|6; 3; 8; 1; 5|]
# selection_sort d;;
- : unit = ()
# d;;
- : int array = [|1; 3; 5; 6; 8|]
```

Its invariant: after the iteration for position $i$, positions $0$ to $i$ hold the $i + 1$ smallest elements in sorted order. It makes $(n-1) + (n-2) + \dots + 1 = n(n-1)/2$ comparisons whatever the input, so it is $O(n^2)$, but it does at most $n - 1$ swaps, which can matter when writing to memory is expensive.

::: viz sort algo=selection data=6,3,8,1,5 | Selection sort working in place on the array from the text. Step through and notice that nothing is ever copied: each frame is the same five cells, rearranged by one swap at the end of each pass. Count the comparisons: 4 + 3 + 2 + 1 = 10 for five elements.
:::

The **sieve of Eratosthenes** is the standard example of an algorithm that wants a mutable table. Start with every number from 2 to $n$ marked prime; for each $i$ still marked, with $i^2 \le n$, cross out $i^2, i^2 + i, i^2 + 2i, \dots$:

```ocaml
# let sieve n =
    let prime = Array.make (n + 1) true in
    prime.(0) <- false; prime.(1) <- false;
    for i = 2 to n do
      if prime.(i) && i * i <= n then begin
        let j = ref (i * i) in
        while !j <= n do prime.(!j) <- false; j := !j + i done
      end
    done;
    List.filter (fun i -> prime.(i)) (List.init (n + 1) Fun.id);;
val sieve : int -> int list = <fun>
# sieve 50;;
- : int list = [2; 3; 5; 7; 11; 13; 17; 19; 23; 29; 31; 37; 41; 43; 47]
# List.length (sieve 100);;
- : int = 25
```

Crossing out from $i^2$ rather than $2i$ is correct because every smaller multiple $k i$ with $k < i$ has a prime factor less than $i$ and was crossed out already. Each crossing-out is a constant-time array write. Compare the lazy-list sieve from the earlier lesson, which is beautiful but performs a division test for every candidate against every earlier prime.

Pause and predict: why can the sieve stop crossing out once $i^2 > n$? (Any composite $m \le n$ has a prime factor $p \le \sqrt{m} \le \sqrt{n}$, so it was crossed out when $i = p$.)

# Mutable data structures
## Mutable record fields
Any field of a record can be declared `mutable`, and then updated in place with `<-`:

```ocaml
# type point = { mutable px : int; mutable py : int };;
type point = { mutable px : int; mutable py : int; }
# let pt = { px = 1; py = 2 };;
val pt : point = {px = 1; py = 2}
# pt.px <- 10;;
- : unit = ()
# pt;;
- : point = {px = 10; py = 2}
```

As we saw, `'a ref` is exactly a record with one mutable field called `contents`. Mutable records are how OCaml programmers build imperative structures such as queues with a pointer to the back, or the nodes of a graph with "visited" marks.

## Mutable linked lists
The lecture notes build a list whose **tails are references**:

```ocaml
# type 'a mlist = Nil | Cons of 'a * 'a mlist ref;;
type 'a mlist = Nil | Cons of 'a * 'a mlist ref
```

The heads are ordinary values, but each tail is a cell that can be redirected to point somewhere else. Converting to and from ordinary lists is routine recursion:

```ocaml
# let rec mlistOf = function
    | [] -> Nil
    | x :: l -> Cons (x, ref (mlistOf l));;
val mlistOf : 'a list -> 'a mlist = <fun>
# let rec listOf = function
    | Nil -> []
    | Cons (x, r) -> x :: listOf !r;;
val listOf : 'a mlist -> 'a list = <fun>
```

With mutable tails we can append to the end **without copying**. The function `extend` walks along the cells until it finds a tail containing `Nil`, then overwrites that tail with a new one-element list:

```ocaml
# let rec extend mlp x =
    match !mlp with
    | Nil -> mlp := Cons (x, ref Nil)
    | Cons (_, mlp1) -> extend mlp1 x;;
val extend : 'a mlist ref -> 'a -> unit = <fun>
# let ml = ref (mlistOf [3; 5]);;
val ml : int mlist ref =
  {contents = Cons (3, {contents = Cons (5, {contents = Nil})})}
# extend ml 9;;
- : unit = ()
# listOf !ml;;
- : int list = [3; 5; 9]
```

Why does `extend` take an `'a mlist ref` rather than an `'a mlist`? Because if the list is empty, there is no cell whose tail could be changed: the only thing that can be updated is a reference that **holds** the list. Passing the reference handles the empty case uniformly with the rest.

**Destructive concatenation.** The functional `@` copies its first argument. The mutable version, `join`, finds the last tail of the first list and points it at the second list:

```ocaml
# let rec joining mlp ml2 =
    match !mlp with
    | Nil -> mlp := ml2
    | Cons (_, mlp1) -> joining mlp1 ml2;;
val joining : 'a mlist ref -> 'a mlist -> unit = <fun>
# let join ml1 ml2 =
    let mlp = ref ml1 in
    joining mlp ml2;
    !mlp;;
val join : 'a mlist -> 'a mlist -> 'a mlist = <fun>
# let ml1 = mlistOf ["a"];;
val ml1 : string mlist = Cons ("a", {contents = Nil})
# let ml2 = mlistOf ["b"; "c"];;
val ml2 : string mlist =
  Cons ("b", {contents = Cons ("c", {contents = Nil})})
# join ml1 ml2;;
- : string mlist =
Cons ("a",
 {contents = Cons ("b", {contents = Cons ("c", {contents = Nil})})})
# ml1;;
- : string mlist =
Cons ("a",
 {contents = Cons ("b", {contents = Cons ("c", {contents = Nil})})})
```

The result is correct, but look at the last line: **`ml1` itself has changed.** It used to be `["a"]`; now, without ever being reassigned, it is `["a"; "b"; "c"]`. This is a **side effect** on the argument, and it is exactly the question the lecture ends on: what does `join` do to its arguments, and what does it return? It costs $O(\text{len } ml_1)$ time and no new cells, against $O(\text{len } ml_1)$ new cells for `@`, but anyone who still holds `ml1` sees the change.

The empty case is subtle. If `ml1` is `Nil`, there is no cell to modify; `joining` updates only the local reference `mlp`, and `join` returns `ml2`:

```ocaml
# let e = mlistOf [];;
val e : '_weak2 mlist = Nil
# let j = join e ml2;;
val j : string mlist = Cons ("b", {contents = Cons ("c", {contents = Nil})})
# e;;
- : string mlist = Nil
```

So `join` modifies its first argument **unless it is empty**. That asymmetry is why `join` returns `!mlp` rather than `ml1`: the returned value is always the joined list, whereas `ml1` is only the joined list when it was non-empty. Notice too that `e` now has the fixed type `string mlist`: using it with `ml2` resolved its weak type variable, which the next section explains.

::: viz svg | The heap before and after `join ml1 ml2`. Each box is a `Cons` cell: its left half is the head, its right half is the tail reference. Follow the dashed arrow: one write into ml1's last tail reference links the two lists, so ml1 now reaches b and c without a single cell being copied.
<svg viewBox="0 0 520 210" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="14" fill="none" stroke="currentColor">
<text x="10" y="20" fill="currentColor" stroke="none">Before</text>
<text x="10" y="62" fill="currentColor" stroke="none">ml1</text>
<line x1="45" y1="57" x2="78" y2="57" marker-end="url(#ah)"/>
<rect x="80" y="40" width="40" height="34"/><rect x="120" y="40" width="40" height="34"/>
<text x="95" y="62" fill="currentColor" stroke="none">a</text><text x="128" y="62" fill="currentColor" stroke="none">Nil</text>
<text x="230" y="62" fill="currentColor" stroke="none">ml2</text>
<line x1="265" y1="57" x2="298" y2="57" marker-end="url(#ah)"/>
<rect x="300" y="40" width="40" height="34"/><rect x="340" y="40" width="40" height="34"/>
<text x="315" y="62" fill="currentColor" stroke="none">b</text>
<line x1="360" y1="57" x2="398" y2="57" marker-end="url(#ah)"/>
<rect x="400" y="40" width="40" height="34"/><rect x="440" y="40" width="40" height="34"/>
<text x="415" y="62" fill="currentColor" stroke="none">c</text><text x="448" y="62" fill="currentColor" stroke="none">Nil</text>
<text x="10" y="120" fill="currentColor" stroke="none">After</text>
<text x="10" y="162" fill="currentColor" stroke="none">ml1</text>
<line x1="45" y1="157" x2="78" y2="157" marker-end="url(#ah)"/>
<rect x="80" y="140" width="40" height="34"/><rect x="120" y="140" width="40" height="34"/>
<text x="95" y="162" fill="currentColor" stroke="none">a</text>
<path d="M140 174 C 160 205, 270 205, 300 175" stroke-dasharray="5 4" marker-end="url(#ah)"/>
<text x="230" y="140" fill="currentColor" stroke="none">ml2</text>
<line x1="265" y1="135" x2="298" y2="150" marker-end="url(#ah)"/>
<rect x="300" y="140" width="40" height="34"/><rect x="340" y="140" width="40" height="34"/>
<text x="315" y="162" fill="currentColor" stroke="none">b</text>
<line x1="360" y1="157" x2="398" y2="157" marker-end="url(#ah)"/>
<rect x="400" y="140" width="40" height="34"/><rect x="440" y="140" width="40" height="34"/>
<text x="415" y="162" fill="currentColor" stroke="none">c</text><text x="448" y="162" fill="currentColor" stroke="none">Nil</text>
<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="currentColor" stroke="none"/></marker></defs>
</svg>
:::

**Cycles.** With mutable tails, a list can point back into itself. If you `join` a non-empty list to itself, its last tail is pointed at its own first cell:

```ocaml
# let c = mlistOf [1; 2; 3];;
val c : int mlist =
  Cons (1, {contents = Cons (2, {contents = Cons (3, {contents = Nil})})})
# let c2 = join c c;;
val c2 : int mlist =
  Cons (1,
   {contents = Cons (2, {contents = Cons (3, {contents = <cycle>})})})
```

The toplevel is clever enough to print `<cycle>`, but your own functions are not: `listOf c2` would recurse for ever, consuming stack until OCaml raises `Stack_overflow`. An immutable list can never be cyclic, because a cell must exist before anything can point to it, and once made it cannot be changed to point to a later cell. Cycles are a power and a danger that only mutation brings.

# Reasoning about state
## What we lose
With pure code, the substitution model was enough: replace a name by its value, replace a function call by its body. With state, that model breaks. `!p` is not a value you can substitute once; it means "the contents of `p` **at this moment**". The expression `!p + !p` and the expression `let v = !p in v + v` mean the same, but `f () + f ()` and `let v = f () in v + v` do not, when `f` updates a reference. Every reasoning step must now track a **store**: a mapping from cells to their current contents. The formal semantics courses in Part IB do exactly this.

Aliasing makes it harder still, because a write through one name changes the value seen through another. Consider:

```ocaml
# let swap a b = let t = !a in a := !b; b := t;;
val swap : 'a ref -> 'a ref -> unit = <fun>
# let u = ref 1 and u2 = ref 2;;
val u : int ref = {contents = 1}
val u2 : int ref = {contents = 2}
# swap u u2;;
- : unit = ()
# (!u, !u2);;
- : int * int = (2, 1)
# swap u u;;
- : unit = ()
# !u;;
- : int = 2
```

`swap u u` is safe here because of the temporary: `t` gets 2, then `u := !u` writes 2, then `u := t` writes 2. But the famous "swap without a temporary" trick, `a := !a + !b; b := !a - !b; a := !a - !b`, sets the cell to 0 when `a` and `b` are aliases: the first line doubles it, and the second line subtracts the cell from itself. Code that is correct for distinct references can be wrong for aliased ones, and nothing in the type `'a ref -> 'a ref -> unit` warns you. Whenever you prove an imperative function correct, state whether its arguments may be aliases.

## What we keep
OCaml limits the damage in three ways, and you should be able to name them.

1. **Names are still immutable.** `let x = 3` can never change. Only cells change, and every cell is visible in a type.
2. **State can be hidden.** A function like `length` above uses references internally but has a pure interface; the counter's cell is reachable only through the closure. Most of a program can stay pure, with state confined to small, well-understood places.
3. **The type checker still works**, and it has to be careful. That is the value restriction.

## The value restriction and weak type variables
Why did the toplevel print `val x : '_weak1 list ref` rather than `'a list ref`? Suppose OCaml had given `x = ref []` the fully polymorphic type `'a list ref`, meaning "for every type `'a`, a cell holding an `'a list`". Then this would type-check:

```text
let x = ref [] in
x := [1];                (* use x at type int list ref *)
"hello" ^ List.hd !x     (* use x at type string list ref *)
```

Both uses would be legal, since `'a` could be instantiated differently at each, and the program would treat the integer 1 as a string and crash. Polymorphism and mutable cells together break type safety.

The solution, used by OCaml and Standard ML, is the **value restriction**: a `let`-bound name gets a truly polymorphic type only if its definition is a **syntactic value**, such as a constant, a variable, a constructor applied to values, or a `fun`. `ref []` is not a value; it is a function application that allocates a cell. So its type variable is made **weak**: `'_weak1` stands for "one particular type, not yet known". The first use fixes it for ever:

```ocaml
# let w = ref [];;
val w : '_weak2 list ref = {contents = []}
# w := ["hi"];;
- : unit = ()
```

After this, `w` has type `string list ref`, and `w := [3]` is rejected with "This expression has type int but an expression was expected of type string". The same restriction applies to any non-value definition, which is why `let e = mlistOf []` above also got a weak type. A function definition is a value, so `let f = fun () -> ref []` receives the ordinary polymorphic type `unit -> 'a list ref`: each call makes a new cell, so there is nothing to share and nothing to go wrong. (OCaml actually uses a slightly relaxed version of the restriction, but the idea and the examples here are exactly the course's.)

Pause and predict: does `let id_ref = ref (fun x -> x)` get type `('a -> 'a) ref`? (No: `ref (...)` is an application, so the type is `('_weak1 -> '_weak1) ref`. If it were polymorphic you could store `fun x -> x + 1` and then apply the contents to a string.)

## When to choose state
The course's message is balanced. Use pure code by default, because it is easier to test, to reason about and to share safely between parts of a program. Reach for state when it buys something real: an asymptotically faster algorithm (the sieve, memoisation, hash tables), a natural model of something that changes (a bank account, a simulation), or interaction with the outside world. And when you do, **encapsulate** it: keep the references local, expose a pure or narrow interface, and document whether arguments are modified. Memoisation shows the ideal: an array used as a private table inside a function that is pure from outside.

```ocaml
# let memo_fib n =
    let table = Array.make (n + 1) (-1) in
    let rec f k =
      if table.(k) >= 0 then table.(k)
      else begin
        let v = if k < 2 then k else f (k - 1) + f (k - 2) in
        table.(k) <- v; v
      end in
    f n;;
val memo_fib : int -> int = <fun>
# memo_fib 80;;
- : int = 23416728348467685
```

The naive `fib` would make $2F_{81} - 1 \approx 7.6 \times 10^{16}$ calls for $n = 80$; this version computes each value once, in $O(n)$ time, and nobody calling `memo_fib` can tell that it used an array.

# How this is examined
Questions on imperative features in Paper 1 are usually one part of a longer question, and they reward precision. Here is a method for each type.

**1. "State the type and value of each expression."** Keep a written **store table** with one row per cell, and update it after every line. Write each name with an arrow to its cell, so aliases are obvious. For each expression give the type first, then the value: assignments and loops are `unit`; `!r` has the content type; `ref e` has type `t ref`. Watch for weak types after `ref []`, and for `=` versus `==`.

**2. "Write a function using a loop."** Choose your references, write the loop, then **state the loop invariant and the variant** even if not asked: it is usually where the marks for justification are. Check the boundary cases (empty list, $n = 0$, a one-element array) by hand, and check that every array index lies between 0 and length minus 1.

**3. "Write a function with private state."** Decide how many times the `ref` must run: once per object (inside a factory function, outside the returned `fun`) or once in total. Write the type you expect, such as `unit -> unit -> int`, and check that your code has it. Use `begin ... end` around any sequence inside an `if` branch.

**4. "Mutable lists" (`'a mlist`).** Draw the cells as boxes with their tail references as arrows, before and after. For any destructive function, say explicitly which arguments are modified, what is returned, and what happens in the empty case. If a question asks about joining a list to itself or to an overlapping list, look for a cycle.

**5. "Compare with a functional solution."** Name the trade-off in both directions: the imperative version may save time or memory (no copying, constant-time indexing), but it loses referential transparency, makes reasoning need invariants and alias analysis, and can destroy data other parts of the program depend on.

Examiners in this course care about correctness of OCaml syntax as well as ideas. The common slips are forgetting `!`, using `=` for assignment (it is comparison), writing `a.[i]` (that indexes a **string**; arrays use `a.(i)`), and putting a sequence in an `if` branch without brackets.

# Worked examples
::: example d1 | A store table
Give the type and value of each line, in order.

```text
let a = ref 3;;
let b = a;;
let c = ref !a;;
b := !b * 4;;
c := !a + !c;;
(!a, !b, !c);;
a == b;;
a = c;;
```
--- solution
Keep a store: one row per cell.

| Line | Store after | Toplevel reply |
|---|---|---|
| `let a = ref 3` | cell 1 = 3; `a` names cell 1 | `val a : int ref = {contents = 3}` |
| `let b = a` | `b` also names cell 1 | `val b : int ref = {contents = 3}` |
| `let c = ref !a` | cell 2 = 3; `c` names cell 2 | `val c : int ref = {contents = 3}` |
| `b := !b * 4` | cell 1 = 12 | `- : unit = ()` |
| `c := !a + !c` | cell 2 = 12 + 3 = 15 | `- : unit = ()` |
| `(!a, !b, !c)` | unchanged | `- : int * int * int = (12, 12, 15)` |
| `a == b` | | `- : bool = true` (same cell) |
| `a = c` | | `- : bool = false` (contents 12 and 15) |

The key moves: `let b = a` makes an alias, so the update through `b` changes `!a`; `ref !a` copies the **value** 3 into a fresh cell, so `c` is independent. Assignments have type `unit`.
:::

::: example d2 | Summing a list with a while loop, with its invariant
Write `sum_list : int list -> int` using a `while` loop and two references, and prove it correct with a loop invariant.
--- solution
```ocaml
# let sum_list xs =
    let total = ref 0 and rest = ref xs in
    while !rest <> [] do
      total := !total + List.hd !rest;
      rest := List.tl !rest
    done;
    !total;;
val sum_list : int list -> int = <fun>
# sum_list [4; 8; 15; 16; 23; 42];;
- : int = 108
```

**Invariant:** `!total` $+ \operatorname{sum}(\texttt{!rest}) = \operatorname{sum}(xs)$.

- *Initialisation:* `!total = 0` and `!rest = xs`, so $0 + \operatorname{sum}(xs) = \operatorname{sum}(xs)$.
- *Maintenance:* if the condition holds, `!rest` $= h :: t$ with $\operatorname{sum}(h :: t) = h + \operatorname{sum}(t)$. The body adds $h$ to `total` and sets `rest` to $t$, so the left side becomes $(\texttt{!total} + h) + \operatorname{sum}(t)$, which equals the old left side.
- *Termination and result:* the variant $\operatorname{len}(\texttt{!rest})$ is a natural number that decreases by 1 each iteration, so the loop stops; then `!rest = []`, $\operatorname{sum}([]) = 0$, and the invariant gives `!total` $= \operatorname{sum}(xs)$.

The order of the two assignments matters: `List.hd !rest` must be read before `rest` is advanced.
:::

::: example d2 | A counter with reset
Write `make_counter2 : unit -> (unit -> int) * (unit -> unit)` returning a pair `(next, reset)`: `next ()` returns 1, 2, 3, ... on successive calls and `reset ()` makes the next call of `next ()` return 1 again. Two calls of `make_counter2` must give independent counters. Show a session.
--- solution
Both closures must share **one** cell, and each call of `make_counter2` must make a **new** cell, so the `ref` goes inside the body of `make_counter2` but outside both closures.

```ocaml
# let make_counter2 () =
    let n = ref 0 in
    ((fun () -> incr n; !n), (fun () -> n := 0));;
val make_counter2 : unit -> (unit -> int) * (unit -> unit) = <fun>
# let (next, reset) = make_counter2 ();;
val next : unit -> int = <fun>
val reset : unit -> unit = <fun>
# next ();;
- : int = 1
# next ();;
- : int = 2
# reset ();;
- : unit = ()
# next ();;
- : int = 1
```

If the `ref 0` were inside the first closure, `next` would always return 1; if it were at top level, outside `make_counter2`, all counters would share it. The cell is unreachable except through these two closures, so the state is private.
:::

::: example d2 | Binary search on a sorted array
Write `bsearch : 'a array -> 'a -> int` which, for an array sorted into increasing order, returns the smallest index `i` such that `a.(i) >= x` (or `Array.length a` if there is none), using a `while` loop. Give the invariant, and the results on `[| 2; 3; 5; 7; 11; 13; 17 |]` for $x = 11, 12, 1, 20$.
--- solution
```ocaml
# let bsearch a x =
    let lo = ref 0 and hi = ref (Array.length a) in
    while !lo < !hi do
      let mid = (!lo + !hi) / 2 in
      if a.(mid) < x then lo := mid + 1 else hi := mid
    done;
    !lo;;
val bsearch : 'a array -> 'a -> int = <fun>
```

**Invariant:** every index below `!lo` holds a value $< x$, and every index from `!hi` up to the end holds a value $\ge x$. Initially both ranges are empty, so it holds trivially. If `a.(mid) < x`, then by sortedness everything up to `mid` is $< x$, so `lo := mid + 1` preserves it; otherwise everything from `mid` on is $\ge x$, so `hi := mid` preserves it. Since `!lo <= mid < !hi`, the gap `!hi - !lo` strictly decreases (the variant), and every index used lies in range. When `!lo = !hi`, the invariant says exactly that `!lo` is the first index holding a value $\ge x$.

Results (run in the toplevel): `bsearch sorted 11` is 4, `bsearch sorted 12` is 5, `bsearch sorted 1` is 0 and `bsearch sorted 20` is 7, which is `Array.length sorted`. Each call takes $O(\log n)$ iterations, which is only possible because array indexing is constant time.
:::

::: example d3 | Reversing a mutable list in place
Using `type 'a mlist = Nil | Cons of 'a * 'a mlist ref`, write `rev_in_place : 'a mlist -> 'a mlist` that reverses a list by redirecting tail references, allocating no new `Cons` cells. Explain what the original name refers to afterwards.
--- solution
Walk along the list, remembering the previous cell. For each cell, save its old tail, point its tail back at the previous cell, and move on.

```ocaml
# let rev_in_place ml =
    let rec go prev = function
      | Nil -> prev
      | Cons (_, r) as cell ->
          let next = !r in
          r := prev;
          go cell next
    in
    go Nil ml;;
val rev_in_place : 'a mlist -> 'a mlist = <fun>
# let m = mlistOf [1; 2; 3; 4];;
# let m' = rev_in_place m;;
# listOf m';;
- : int list = [4; 3; 2; 1]
# listOf m;;
- : int list = [1]
```

(The replies to the two declarations are long and omitted.) **Invariant of `go prev rest`:** `prev` is the reversal of the cells already visited, and `rest` is the unvisited remainder, still in original order. Saving `next = !r` **before** the assignment is essential; afterwards the link forward is lost. Each cell is visited once, so the cost is $O(n)$ time and $O(1)$ extra cells, and `go` is tail recursive.

After the call, `m` still names the cell holding 1, which is now the **last** cell of the reversed list, so `listOf m` is `[1]`. This is the destructive-update hazard in its purest form: the function returns the right answer, and quietly changes what every other holder of the list sees.
:::

::: stretch | Detecting a cycle with a tortoise and a hare
Joining a non-empty mutable list to itself creates a cycle, and then `listOf` never terminates. Write `has_cycle : 'a mlist -> bool` that always terminates and uses only a constant number of extra values. Explain why you need physical equality, and why your function terminates on cyclic and acyclic lists.
--- solution
Use Floyd's algorithm: move a "tortoise" one cell at a time and a "hare" two cells at a time. On an acyclic list the hare reaches `Nil`. On a cyclic list both eventually enter the cycle, and then the gap between them, measured round the cycle, shrinks by one cell per step, so they meet.

```ocaml
# let step = function Nil -> Nil | Cons (_, r) -> !r;;
val step : 'a mlist -> 'a mlist = <fun>
# let has_cycle ml =
    let rec race slow fast =
      match fast with
      | Nil -> false
      | Cons (_, r) ->
          (match !r with
           | Nil -> false
           | Cons (_, r2) ->
               let slow' = step slow and fast' = !r2 in
               slow' == fast' || race slow' fast')
    in
    race ml ml;;
val has_cycle : 'a mlist -> bool = <fun>
# has_cycle (mlistOf [1; 2; 3]);;
- : bool = false
# let c = mlistOf [1; 2; 3];;
# has_cycle (join c c);;
- : bool = true
```

It also returns `false` for `Nil` and for a one-element list, and `true` for a one-element list joined to itself (all checked in the toplevel).

**Why `==`:** we need to know whether the two pointers reach **the same cell**, not whether two cells hold equal contents. Structural equality `=` would be wrong twice over: two different cells holding the same head would compare equal, and on a cyclic structure `=` may itself loop for ever, since it compares recursively.

**Termination:** if the list is acyclic with $n$ cells, the hare moves two cells per call and reaches `Nil` within about $n/2$ calls. If it is cyclic, with a tail of $\mu$ cells before a cycle of length $\lambda$, the tortoise enters the cycle after $\mu$ steps; at that moment the hare is somewhere in the cycle, $d < \lambda$ cells ahead. Each further step increases the hare's lead by 1 modulo $\lambda$, so after at most $\lambda - d$ more steps the lead is a multiple of $\lambda$ and they are on the same cell. So the number of calls is at most about $\mu + \lambda$: linear time, and only two pointers of extra space, which beats keeping a list of visited cells.
:::

# Common mistakes
- **Forgetting to dereference.** `p + 1` where `p : int ref` is a type error; write `!p + 1`. Conversely `!x` where `x` is not a reference is also an error.
- **Using `=` for assignment.** `p = 5` compares `p` with 5 (and is a type error for `p : int ref`); assignment is `p := 5`, and array update is `a.(i) <- 5`.
- **Believing `let q = p` copies.** It makes an alias. To copy a reference's value into a new cell, write `ref !p`; to copy an array, `Array.copy`.
- **The shared-row trap.** `Array.make n (Array.make m 0)` gives $n$ aliases of one row. Use `Array.make_matrix` or `Array.init n (fun _ -> Array.make m 0)`.
- **Putting `ref` in the wrong place.** Inside the returned function, it resets on every call; outside the factory function, it is shared by every object.
- **Unbracketed sequences in `if`.** `if c then e1; e2` runs `e2` unconditionally. Use `begin ... end`.
- **Simultaneous updates without a temporary.** `a := !b; b := !a + !b` uses the new `!a`. Compute new values first.
- **Depending on evaluation order** of operands, such as `f () * 10 + f ()`. OCaml does not specify it, and the standard implementation goes right to left. Use `let` to fix the order.
- **Off-by-one bounds.** `for i = 0 to Array.length a do` reads one cell too many and raises `Invalid_argument "index out of bounds"`.
- **Using `=` on cyclic structures**, which may not terminate. Use `==` to compare cells.
- **Reading `'_weak1` as an error.** It is a weak type variable from the value restriction; the first use fixes it.

# Exam technique
- For tracing questions, draw a store table and arrows from names to cells; write both type and value for every line.
- State invariants and variants for every loop you write. Three lines of justification often carry as many marks as the code.
- For any function that mutates, say in one sentence what it modifies, what it returns, and what happens on the empty input.
- When asked to compare styles, give at least one advantage on each side and tie them to the example: "the sieve's array gives constant-time marking; but `join` changes `ml1` for every other holder".
- Check types at the end: a `while` loop has type `unit`; a function that returns `!r` after a loop has the content type. If your type does not match the one asked for, the code is wrong somewhere.
- Use the library names the course uses (`Array.make`, `Array.init`, `Array.length`, `incr`, `ignore`) rather than inventing others, and avoid features not in the course unless you explain them.

# Board notes
This lesson follows the Cambridge Computer Science Tripos Part IA course Foundations of Computer Science, whose final lecture, "Elements of Procedural Programming", covers references, commands, `while`, private persistent references, bank accounts, arrays and a comparison with conventional languages, together with the mutable list type `'a mlist`. Older versions of the course, taught in Standard ML, use the same ideas with slightly different syntax: SML writes `r := e` and `!r` identically, but arrays use `Array.sub` and `Array.update`, and SML's `while` loop is the same shape. If you read Paulson's SML notes, translate `fun` to `let rec` and `val` to `let`. The A-level specifications (AQA 7517, OCR H446) mention assignment and iteration but never separate state from expressions as OCaml does; that separation is the Tripos idea to take away. The `for` loop, `Array.make_matrix`, `incr` and `ignore` are standard OCaml beyond the bare minimum the slides use, and are safe to use in answers.

# Connections
- **Expressions, types and recursion:** tail recursion with an accumulator is the functional form of a loop; this lesson shows the loop itself and the invariant that replaces induction.
- **Lazy lists:** the sieve appears in both lessons, functional and lazy there, array-based and imperative here. Comparing them is a fine revision exercise.
- **Queues and functional data structures:** the two-list queue gives amortised constant time without mutation; an imperative queue with a pointer to its last cell gives worst-case constant time but loses persistence.
- **Object-Oriented Programming (Java):** a closure over private references is an object with private fields. The next course begins with Java classes, where fields are mutable by default and `final` must be requested, the opposite of OCaml.
- **Algorithms 1:** arrays, in-place sorting, binary search, hash tables and dynamic programming all rely on constant-time indexed update, and loop invariants are the standard proof tool there.
- **Semantics of Programming Languages (Part IB):** formalises stores, references and aliasing, and proves type safety for a language with references, which needs exactly the care the value restriction takes.

# Summary
- OCaml names are immutable; mutation happens only in cells: references, arrays and mutable record fields, all visible in types.
- `ref : 'a -> 'a ref` allocates, `(!) : 'a ref -> 'a` reads, `(:=) : 'a ref -> 'a -> unit` writes. `let q = p` makes an alias; `ref !p` makes a copy.
- `=` compares contents; `==` asks whether two values are the same object. For mutable data, `==` answers "will an update to one be seen in the other?"
- Commands have type `unit`; `e1; e2` returns the value of `e2`; bracket sequences inside `if` with `begin ... end`; never rely on operand evaluation order.
- `while` and `for` loops are justified by an invariant (true initially, preserved, gives the result) and a variant (a decreasing natural number).
- Private, persistent state is a closure over a reference; where `ref` runs decides whether state is per call, per object or global.
- Arrays give constant-time indexed access with bounds checking; `Array.make` shares its initial value, so build mutable rows with `Array.init` or `Array.make_matrix`.
- Mutable lists (`'a mlist`) allow appending and joining without copying, but destructive operations change their arguments and can create cycles.
- The value restriction gives non-value definitions such as `ref []` weak types (`'_weak1`), which keeps references type safe.
- Use state where it buys efficiency or models change, and encapsulate it behind a pure interface.

# Sources
- University of Cambridge Department of Computer Science and Technology, Foundations of Computer Science 2025 to 26 course notes (J. Ludlam, OCaml edition), Lecture 11 "Elements of Procedural Programming", sections 11.1 to 11.10 (references, commands, `while`, private persistent references, two bank accounts, arrays, OCaml versus conventional languages): https://www.cl.cam.ac.uk/teaching/2526/FoundsCS/focs-202526-v1.7.pdf
- A. Madhavapeddy, Foundations of Computer Science 2022 to 23, Lecture 11 slides "Procedural Programming" (references and aliasing, `makeAccount`, arrays, the mutable list type with `extend` and `join`): https://www.cl.cam.ac.uk/teaching/2223/FoundsCS/slides/FoCS-202223-11.pdf
- Foundations of Computer Science course page and syllabus: https://www.cl.cam.ac.uk/teaching/2526/FoundsCS/
- L. C. Paulson, Foundations of Computer Science course notes (Standard ML), the lecture on procedural programming: https://www.cl.cam.ac.uk/teaching/0708/FoundsCS/
- M. Clarkson et al., *OCaml Programming: Correct + Efficient + Beautiful* (Cornell CS 3110), Chapter 7 "Mutability" (refs, aliasing, physical equality, mutable fields, arrays and loops, and the value restriction): https://cs3110.github.io/textbook/cover.html
- All OCaml in this lesson was run in the OCaml 4.14.1 toplevel; every type, value, error message and number quoted (including 21, 12586269025, 23416728348467685, the sieve counts and the binary search results) comes from those runs.

# Retrieval
Q: What are the types of `ref`, `!` and `:=`?
A: `'a -> 'a ref`, `'a ref -> 'a`, and `'a ref -> 'a -> unit`.

Q: After `let q = p` where `p : int ref`, how many cells are there?
A: One. `q` is an alias for `p`'s cell, so an assignment through either is seen through both.

Q: What is the difference between `=` and `==`?
A: `=` is structural equality (compares contents recursively); `==` is physical equality (the same object in memory).

Q: What is the value and type of `e1; e2`?
A: The value and type of `e2`; `e1` is evaluated first for its effect and its value discarded.

Q: State the three parts of a loop invariant argument.
A: True before the loop; preserved by each execution of the body while the condition holds; together with the negated condition it gives the required result. Termination needs a variant.

Q: Why does `Array.make 3 (Array.make 3 0)` misbehave?
A: The inner array is evaluated once, so all three rows are the same array; use `Array.make_matrix 3 3 0` or `Array.init`.

Q: What exception does an out-of-range array access raise?
A: `Invalid_argument "index out of bounds"`.

Q: Why does `extend` take an `'a mlist ref`?
A: So that it can update the empty list, which has no cell whose tail could be changed.

Q: What does `join ml1 ml2` do to `ml1`?
A: If `ml1` is non-empty, its last tail is redirected to `ml2`, so `ml1` itself now denotes the joined list; if `ml1` is `Nil` it is unchanged and `ml2` is returned.

Q: What does `'_weak1` mean?
A: A weak type variable: one unknown type, fixed by the first use, produced by the value restriction for non-value definitions such as `ref []`.

Q: Where must the `ref` go in a counter factory `make_counter`?
A: Inside `make_counter`'s body but outside the returned `fun`, so each call of the factory makes one new cell shared by that counter's calls.

# Questions
::: q mcq d1 id=imp-01 sec=2
After `let p = ref 4;; let q = p;; q := !q + 3;;`, what is `!p`?
- [ ] 4
- [x] 7
- [ ] 3
- [ ] It is a type error
--- explanation
`let q = p` makes `q` an alias for the same cell, so the update to 7 is seen through `p`. 4 would be right only if `q` were a copy (`ref !p`); 3 confuses the cell's contents with the increment; and every line type-checks.
:::

::: q mcq d1 id=imp-02 sec=2 kind=detail
What is the type of `(:=)`?
- [ ] `'a -> 'a ref`
- [ ] `'a ref -> 'a`
- [x] `'a ref -> 'a -> unit`
- [ ] `'a ref -> 'a -> 'a ref`
--- explanation
Assignment takes a cell and a new value of the content type and returns `()`. The first option is `ref`, the second is `!`, and the last would return the cell, which OCaml's assignment does not.
:::

::: q mcq d2 id=imp-03 sec=2 kind=detail
After `let a = ref 1;; let b = ref 1;;`, what are `a = b` and `a == b`?
- [x] `true` and `false`
- [ ] `true` and `true`
- [ ] `false` and `false`
- [ ] `false` and `true`
--- explanation
The contents are equal, so structural equality gives `true`; but each `ref` allocated a different cell, so physical equality gives `false`. `true, true` would need an alias; `false, false` forgets that `=` compares contents; and `==` true with `=` false is impossible.
:::

::: q numeric d1 id=imp-04 sec=3 answer=21 tol=0
In the OCaml toplevel, what integer value does `print_string "a"; print_string "b"; 3 * 7` have?
--- explanation
A sequence has the value of its last expression; the two prints happen first for their effect, so the value is 21.
:::

::: q mcq d2 id=imp-05 sec=3
What is printed by `let c = ref 0 in if !c > 5 then c := 1; print_string "x"`?
- [ ] Nothing, because the condition is false
- [x] `x`, because the semicolon ends the `if`
- [ ] It is a type error, because the `if` has no `else`
- [ ] `x1`
--- explanation
The semicolon binds more loosely than `if`, so the `if` covers only `c := 1` and `print_string "x"` runs regardless. An `if` without `else` is legal because the `then` branch has type `unit`. Nothing prints `1`.
:::

::: q mcq d3 id=imp-06 sec=3 kind=detail
In the standard OCaml implementation, `let n = ref 0 in let f () = n := !n + 1; !n in f () * 10 + f ()` evaluates to 21, not 12. What is the right conclusion?
- [ ] OCaml always evaluates operands right to left, so you may rely on it
- [ ] The toplevel has a bug
- [x] Operand evaluation order is unspecified, so code with effects should fix the order explicitly with `let`
- [ ] `*` binds less tightly than `+`
--- explanation
The manual leaves the order unspecified; this implementation happens to evaluate the right operand first. Relying on that is fragile. Precedence is normal (`*` before `+`), and nothing is wrong with the toplevel.
:::

::: q numeric d1 id=imp-07 sec=4 answer=54321 tol=0
What does `let r = ref 0 in for i = 5 downto 1 do r := !r * 10 + i done; !r` return?
--- explanation
The loop appends the digits 5, 4, 3, 2, 1 in that order, giving 54321.
:::

::: q numeric d2 id=imp-08 sec=4 answer=127 tol=0
What does `let r = ref 0 in let i = ref 1 in while !i <= 100 do r := !r + !i; i := 2 * !i done; !r` return?
--- explanation
It adds the powers of two 1, 2, 4, 8, 16, 32, 64 (the next, 128, exceeds 100), giving 127.
:::

::: q mcq d2 id=imp-09 sec=4 kind=detail
Which statement is a loop invariant for the `while` loop in `length xs` (with references `lp` and `np`) that lets you prove it returns the length?
- [ ] `!np <= len xs`
- [x] `!np + len !lp = len xs`
- [ ] `!lp <> []`
- [ ] `!np = len !lp`
--- explanation
The sum stays equal to the original length and, with `!lp = []` at the end, gives `!np = len xs`. The first is true but too weak to give the result; the third is the loop condition, false at exit; the fourth is false initially unless `xs` is empty.
:::

::: q mcq d2 id=imp-10 sec=4
A student writes a Fibonacci loop body as `a := !b; b := !a + !b` (with `a` starting at 0 and `b` at 1). What goes wrong?
- [ ] Nothing; it computes Fibonacci numbers
- [x] The second assignment reads the new `!a`, so `b` doubles each time and it computes powers of two
- [ ] It raises an exception
- [ ] It does not type-check because `b` is used twice
--- explanation
After `a := !b`, `!a` equals `!b`, so `b := !a + !b` doubles `b`. Simultaneous updates need a temporary computed first. There is no exception or type error.
:::

::: q mcq d2 id=imp-11 sec=5
`let bad () = let count = ref 0 in count := !count + 1; !count` is called three times. What do the calls return?
- [ ] 1, 2, 3
- [x] 1, 1, 1
- [ ] 0, 0, 0
- [ ] 3, 3, 3
--- explanation
The `ref 0` is inside the function body, so it runs on every call and creates a fresh cell; each call increments a new cell from 0 to 1. To persist, the cell must be created outside the code that runs per call.
:::

::: q mcq d2 id=imp-12 sec=5 kind=detail
What is the type of `let make_counter () = let count = ref 0 in fun () -> count := !count + 1; !count`?
- [ ] `unit -> int`
- [x] `unit -> unit -> int`
- [ ] `int ref -> int`
- [ ] `unit -> int ref`
--- explanation
`make_counter` takes `()` and returns a function of type `unit -> int`. The reference never escapes, so `int ref` does not appear in the type.
:::

::: q numeric d2 id=imp-13 sec=5 answer=250 tol=0 kind=detail
With `make_account` from the lesson, an account is created with 500, then withdrawals of 150 and 200 succeed. The next withdrawal of 400 raises `TooMuch n`. What is `n`?
--- explanation
The balance is 500 minus 150 minus 200, which is 150, and the shortfall is 400 minus 150, which is 250.
:::

::: q mcq d1 id=imp-14 sec=6 kind=detail
What happens when you evaluate `a.(5)` for `a = Array.make 5 0`?
- [ ] It returns 0
- [ ] It returns garbage from memory, as in C
- [x] It raises `Invalid_argument "index out of bounds"`
- [ ] It is a compile-time type error
--- explanation
Valid indices are 0 to 4; OCaml checks bounds at run time and raises `Invalid_argument`. It never reads outside the array (unlike C), and the type is fine, so nothing is caught at compile time.
:::

::: q mcq d2 id=imp-15 sec=6
After `let g = Array.make 2 (Array.make 2 0);; g.(1).(0) <- 5;;`, what is `g`?
- [ ] `[|[|0; 0|]; [|5; 0|]|]`
- [x] `[|[|5; 0|]; [|5; 0|]|]`
- [ ] `[|[|0; 5|]; [|0; 5|]|]`
- [ ] `[|[|5; 5|]; [|0; 0|]|]`
--- explanation
`Array.make` evaluates its initial value once, so both rows are the same array, and the write to row 1, column 0 appears in both. The first answer is what `Array.make_matrix 2 2 0` would give; the others put the 5 in the wrong column or row.
:::

::: q numeric d2 id=imp-16 sec=6 answer=10 tol=0
How many comparisons does selection sort (as written in the lesson) make on an array of 5 elements?
--- explanation
It compares 4, 3, 2, then 1 times for positions 0 to 3: $5 \times 4 / 2 = 10$, whatever the input order.
:::

::: q numeric d1 id=imp-17 sec=6 answer=25 tol=0 kind=detail
How many primes does `sieve 100` return?
--- explanation
There are 25 primes up to 100, from 2 to 97; the lesson's run confirms `List.length (sieve 100)` is 25.
:::

::: q mcq d2 id=imp-18 sec=7
With the lesson's `join`, after `let ml1 = mlistOf [1];; let ml2 = mlistOf [2; 3];; let r = join ml1 ml2;;`, what is `listOf ml1`?
- [ ] `[1]`
- [x] `[1; 2; 3]`
- [ ] `[2; 3]`
- [ ] `[]`
--- explanation
`ml1` is non-empty, so `join` overwrites its last tail reference to point at `ml2`; `ml1` itself now reaches 2 and 3. `[1]` would be true of the functional `@`, which copies; `[2; 3]` is what `join` returns only when `ml1` is empty.
:::

::: q mcq d3 id=imp-19 sec=7 kind=detail
Why does `extend` have type `'a mlist ref -> 'a -> unit` rather than `'a mlist -> 'a -> unit`?
- [ ] Because OCaml forbids pattern matching on `'a mlist`
- [ ] Because a reference is faster to pass than a list
- [x] Because an empty list has no cell to modify, so the function needs a reference that holds the list in order to change it
- [ ] Because it returns the extended list
--- explanation
If the list is `Nil`, the only thing that can be updated is a reference containing it. Pattern matching on `'a mlist` is fine, speed is not the issue, and `extend` returns `()`.
:::

::: q mcq d2 id=imp-20 sec=8 kind=detail
What type does the toplevel give `let w = ref []`?
- [ ] `'a list ref`
- [x] `'_weak1 list ref`
- [ ] `unit list ref`
- [ ] It is rejected as ambiguous
--- explanation
`ref []` is an application, not a syntactic value, so the value restriction makes its type variable weak: one unknown type, fixed by the first use. A fully polymorphic `'a list ref` would let you store integers and read them as strings.
:::

::: q mcq d3 id=imp-21 sec=8
The trick `a := !a + !b; b := !a - !b; a := !a - !b` swaps two integer references. What happens if it is called with `a` and `b` aliased to one cell holding 6?
- [ ] The cell still holds 6
- [x] The cell ends up holding 0
- [ ] The cell ends up holding 12
- [ ] It raises an exception
--- explanation
The first line makes the cell 12; the second computes 12 minus 12, so the cell becomes 0; the third computes 0 minus 0. Code correct for distinct cells can fail for aliases, and the type does not warn you. The version with a temporary leaves 6.
:::

::: q mcq d2 id=imp-22 sec=9
An exam asks for the type and value of each line in a sequence of reference operations. Which approach is most reliable?
- [ ] Substitute each name by its initial value throughout
- [x] Keep a store table, with arrows from names to cells, updated after every line
- [ ] Assume every `let` makes a copy
- [ ] Only track the final values
--- explanation
With mutation, substitution of initial values is wrong, `let q = p` aliases rather than copies, and intermediate types and values are what is asked. A store table tracks aliasing and current contents line by line.
:::

::: q written d2 id=imp-23 sec=4 marks=5
Write a function `count_if : ('a -> bool) -> 'a array -> int` that counts the elements of an array satisfying a predicate, using a `for` loop and a reference. State a loop invariant and use it to justify your answer.
--- markscheme
- B1 Reference initialised to 0 outside the loop.
- B1 `for i = 0 to Array.length a - 1` (correct bounds, no off-by-one).
- B1 Body increments the counter exactly when `p a.(i)` is true; returns `!count` after the loop.
- M1 Invariant stated: after the iteration for index $i$, `!count` is the number of indices $j \le i$ with `p a.(j)` true (or equivalently, before iteration $i$, the count for indices $< i$).
- A1 Concludes that after the last iteration the counter holds the count for the whole array, including the empty-array case.
--- model
```ocaml
let count_if p a =
  let count = ref 0 in
  for i = 0 to Array.length a - 1 do
    if p a.(i) then incr count
  done;
  !count
```
Invariant: just before the iteration with index $i$, `!count` equals the number of $j < i$ with `p a.(j)` true. Initially $i = 0$, there are no such $j$, and `!count = 0`. The body adds 1 exactly when `p a.(i)` holds, so afterwards `!count` counts $j < i + 1$. After the last iteration ($i = n - 1$), `!count` counts all $j < n$. If $n = 0$, the loop runs no times and 0 is returned, which is correct. For example `count_if (fun x -> x mod 2 = 0) [|3; 4; 6; 7|]` is 2.
--- explanation
Writing `Array.length a` rather than `Array.length a - 1` as the upper bound raises `Invalid_argument "index out of bounds"`.
:::

::: q written d3 id=imp-24 sec=5 marks=6
Write `make_stack : unit -> ('a -> unit) * (unit -> 'a)` returning a pair `(push, pop)` that share a private stack, where `pop` raises `Failure "empty"` on an empty stack. Explain why two stacks made by separate calls are independent, and why the stack cannot be corrupted by other code.
--- markscheme
- B1 A reference holding a list, created inside `make_stack`'s body.
- B1 `push x` sets the reference to `x :: !s`.
- B1 `pop ()` matches on `!s`: raises on `[]`, otherwise stores the tail and returns the head.
- B1 Both closures returned in a pair, so they share the same cell.
- B1 Independence: each call of `make_stack` evaluates `ref []` again, creating a fresh cell.
- B1 Privacy: the reference's name is in scope only inside `make_stack`, so it is reachable only through the two closures.
--- model
```ocaml
let make_stack () =
  let s = ref [] in
  let push x = s := x :: !s in
  let pop () = match !s with
    | [] -> failwith "empty"
    | h :: t -> s := t; h in
  (push, pop)
```
The `ref []` is evaluated each time `make_stack ()` is called, so each call creates a new cell captured by that call's `push` and `pop` only. Nothing outside the body can name `s`, so the only operations on the stack are the two closures: no other code can, for instance, empty it or insert into the middle. For example, after pushing 1, 2 and 3, `pop ()` returns 3 and the stack holds `[2; 1]`. (Because `make_stack` is a function, its type is fully polymorphic; a top-level `let s = ref []` would instead get a weak type.)
--- explanation
This is an abstract data type built from closures, the same idea as a class with private fields.
:::

::: q written d3 id=imp-25 sec=7 marks=6
Using `type 'a mlist = Nil | Cons of 'a * 'a mlist ref` and the lesson's `join`, let `c = mlistOf [1; 2; 3]`. (a) Describe the structure of `join c c`, drawing or describing the cells. (b) What happens if you evaluate `listOf (join c c)`, and why? (c) Explain why no list of the ordinary type `int list` can have this structure.
--- markscheme
- B1 (a) `joining` walks to the last cell (holding 3) and sets its tail reference to `c`.
- B1 (a) The result is a cycle 1, 2, 3, 1, 2, 3, ... with no `Nil`; `c` itself is now this cyclic list.
- B1 (b) `listOf` never reaches the `Nil` base case.
- B1 (b) It recurses without end, using stack until `Stack_overflow` is raised (it does not return).
- M1 (c) Ordinary list cells are immutable: a cell's tail is fixed when the cell is built.
- A1 (c) A cell can only point to cells that already exist, so following tails always reaches strictly older cells and eventually `[]`; a cycle is impossible.
--- model
(a) The cells are 1 to 2 to 3, and `join` overwrites the tail reference of the cell holding 3 (which held `Nil`) with `c`, the cell holding 1. The result, and `c` itself, is a cycle of three cells with no `Nil`; the toplevel prints the third tail as `<cycle>`. (b) `listOf` recurses on the tail of each cell and stops only at `Nil`, which it never finds, so it recurses without bound until the stack is exhausted and OCaml raises `Stack_overflow`. (c) An ordinary `::` cell's tail is given when the cell is created and can never change. So a cell can point only to cells built before it; following tails visits ever older cells, and since there are finitely many, the walk must end at `[]`. Mutation is what allows a cell to be redirected to point at a later or the same cell.
--- explanation
The stretch problem shows how to detect such cycles with physical equality in constant space.
:::

::: q mcq d1 id=imp-26 sec=1
Which of these is **not** one of OCaml's explicit mechanisms for mutable state?
- [ ] References of type `'a ref`
- [ ] Arrays of type `'a array`
- [ ] Record fields declared `mutable`
- [x] Rebinding a name with a second `let`
--- explanation
A second `let x = ...` creates a new binding that shadows the old one; the old binding is unchanged, and functions defined earlier still see it. References, arrays and mutable fields are genuine mutable cells, and each shows up in a type.
:::

::: q mcq d2 id=imp-27 sec=1 kind=detail
What is referential transparency?
- [ ] The ability to see the contents of a reference in the toplevel
- [x] The property that any expression may be replaced by its value without changing the meaning of the program
- [ ] The guarantee that references are bounds checked
- [ ] The rule that `=` and `==` agree on references
--- explanation
Pure code has it; code with effects loses it, because `f ()` may give different values on different calls. It has nothing to do with printing, bounds checking or equality on cells.
:::
