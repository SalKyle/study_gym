---
id: cam1.foundations-of-computer-science-.expressions-types-and-recursion-in-ocaml
title: Expressions, types and recursion in OCaml
version: 1
updated: 2026-12-27
minutes: 110
---
# Objectives
- Explain the functional view of programming: a program is an expression, and running it means evaluating it to a value.
- Use OCaml's basic types (`int`, `float`, `bool`, `char`, `string`, `unit`) and explain why OCaml refuses to mix them silently.
- Write `let` declarations, local definitions and functions, and read function types such as `int -> int -> int`, including partial application.
- Explain how OCaml infers types, and what a polymorphic type such as `'a -> 'a` means.
- Write recursive functions with `let rec`, evaluate them by substitution, and justify their correctness by induction.
- Compare the efficiency of recursive functions by counting steps, and rewrite recursion with an accumulator so that it is tail recursive.

# Prerequisites
- Some programming experience in any language (Python is fine).
- Proof by induction (the Further Mathematics lesson), which is exactly how recursive functions are proved correct.
- No previous functional programming is assumed.

# Why Cambridge starts with OCaml
The first programming course in Cambridge's Computer Science Tripos, Foundations of Computer Science, is taught in OCaml, a language from the ML family. The same course was taught for many years in Standard ML, OCaml's close relative, and the lecture notes by Larry Paulson from that era are still an excellent read. The choice is deliberate, and it is worth understanding before you start.

Most students arrive having programmed in Python, Java or C. Those languages are **imperative**: a program is a sequence of commands that change the state of memory (`x = x + 1`, then `print(x)`). OCaml encourages a **functional** style instead: a program is a collection of definitions and expressions, and running it means **evaluating an expression to a value**, as you would simplify an expression in mathematics. Values do not change once made. Loops are replaced by recursion. Functions are values that can be passed around like numbers.

Three things make this a good first course at university.

- **It levels the field.** Very few students have seen OCaml, so prior experience matters less and everyone has to think carefully from the start.
- **It makes reasoning possible.** When expressions have no side effects, you can reason about programs the way you reason about algebra, and prove properties by induction. Correctness becomes something you can demonstrate rather than hope for.
- **Its type system catches mistakes early.** OCaml checks every expression's type before the program runs, and it works most of those types out for you. Whole classes of bugs, such as adding a string to a number, cannot happen in a program that compiles.

These ideas are now everywhere in industry: in Rust's type system, in Java and Python lambdas, in React's immutable state, and in data pipelines built from `map`, `filter` and `reduce`. Learning them in their purest form first makes the rest easier.

All the code in this lesson runs in the OCaml toplevel (the interactive prompt, started with `ocaml` or the friendlier `utop`). In the toplevel, each phrase ends with `;;`, and OCaml replies with the name, type and value of what you entered.

Pause and predict: in Python, `3 / 2` gives `1.5` and `3 + 2.5` gives `5.5`. What do you think OCaml does with `3 / 2` and `3 + 2.5`?

# Expressions and values
Everything you write in OCaml is an **expression**, and every expression has a **value** and a **type**. The toplevel shows you both.

```ocaml
# 2 + 3 * 4;;
- : int = 14
# 17 / 5;;
- : int = 3
# 17 mod 5;;
- : int = 2
# 3.0 /. 2.0;;
- : float = 1.5
# "Foundations" ^ " of CS";;
- : string = "Foundations of CS"
# 3 < 5 && not (2 = 3);;
- : bool = true
```

The `-` means the value has no name; then comes its type, then its value. Integer division `/` truncates (`17 / 5` is 3) and `mod` gives the remainder.

Notice that floating-point arithmetic uses **different operators**: `+.`, `-.`, `*.`, `/.`. In OCaml, `+` works only on integers and `+.` only on floats. That is the answer to the opening prediction: `3 / 2` is `1` (integer division), and `3 + 2.5` is a **type error**, rejected before anything runs:

```text
# 3 + 2.5;;
Error: This expression has type float but an expression was expected of type int
```

To mix them you must convert explicitly with `float_of_int` or `int_of_float`:

```ocaml
# float_of_int 3 +. 2.5;;
- : float = 5.5
# int_of_float 2.7;;
- : int = 2
```

This can feel fussy at first, but it is the price of a guarantee: an OCaml program never converts a value to another type behind your back, so a whole family of subtle numeric bugs disappears.

**Conditionals are expressions too.** In Python, `if` is a statement that chooses which commands to run. In OCaml, `if … then … else …` is an expression with a value, like the conditional operator `? :` in C or Java:

```ocaml
# if 7 mod 2 = 0 then "even" else "odd";;
- : string = "odd"
# 10 + (if 3 > 2 then 1 else 0);;
- : int = 11
```

Because the whole `if` has a value, both branches must have the **same type**, and the `else` branch is required (otherwise what would the value be when the condition is false?).

**Equality** on values is `=` and inequality is `<>`. (There is also `==`, physical equality, which asks whether two values are the same object in memory; you will almost never want it.)

# Types
Every value has exactly one type, and OCaml knows it before the program runs. This is **static typing**. The basic types are:

| Type | Example values | Notes |
|---|---|---|
| `int` | `0`, `42`, `-7`, `1_000_000` | Fixed size: 63 bits on a 64-bit machine. Underscores may be used for readability. |
| `float` | `3.14`, `2.0`, `1e-3` | Double-precision floating point. Must contain a `.` or an exponent. |
| `bool` | `true`, `false` | Operators `&&`, `\|\|`, `not`. |
| `char` | `'a'`, `'Z'`, `'\n'` | Single quotes. |
| `string` | `"hello"` | Double quotes; joined with `^`. |
| `unit` | `()` | The type with exactly one value; used for expressions that are run for their effect, such as printing. |

**Integers have a fixed size.** On a 64-bit machine, `max_int` is $2^{62} - 1 = 4611686018427387903$, and arithmetic **wraps round** on overflow:

```ocaml
# max_int;;
- : int = 4611686018427387903
# max_int + 1 = min_int;;
- : bool = true
```

So OCaml's `int` is not the mathematical integers. Python hides this by switching to arbitrary-precision integers automatically; OCaml does not, and if you need big numbers you use a library (such as `Zarith`). This matters when you prove programs correct: a proof about mathematical integers is only a proof about the program if no value can overflow.

**Type errors are caught at compile time.** OCaml refuses to run a program in which any expression's type is inconsistent. Errors that would appear in Python only when a particular line runs, possibly in production months later, appear in OCaml the moment you write them. The trade-off is that you must satisfy the type checker before you can run anything, which beginners sometimes find frustrating and experienced programmers come to rely on.

**Effects and the `unit` type.** Printing is not a value-producing calculation; it is done for its **effect**. In OCaml, functions like `print_endline : string -> unit` return the single value `()` of type `unit`, which tells the type checker "nothing useful comes back". Sequencing several effects uses a semicolon, `print_string "a"; print_string "b"`, which evaluates the left side for its effect, discards its `()`, and returns the value of the right side. The course keeps effects to a minimum at first so that every function can be understood by substitution; when you do print for debugging, remember that the type of the whole expression is the type of its last part. A function whose type ends in `-> unit` is a strong hint that it exists for its effect, just as a function of type `int -> int` is a hint that it is a pure calculation. Reading types this way, as documentation that cannot go out of date, becomes second nature quickly.

**Strong typing, no implicit conversion.** OCaml never turns an `int` into a `float`, a `char` into a `string`, or a number into a `bool`. Conversions are explicit functions: `float_of_int`, `int_of_float`, `string_of_int`, `int_of_string`, `Char.code`, `Char.chr`, `String.make`.

# Names and `let`
A **declaration** gives a name to a value:

```ocaml
# let seconds_per_day = 24 * 60 * 60;;
val seconds_per_day : int = 86400
# let days = 7;;
val days : int = 7
# seconds_per_day * days;;
- : int = 604800
```

The reply now starts with `val` and the name. Crucially, **a name is bound to a value once and for all**. There is no assignment statement that changes it. If you write `let days = 8` later, you create a **new** binding that **shadows** the old one; any function defined earlier still sees the old value. This is a different idea from a variable in Python, which is a box whose contents can be overwritten.

**Local definitions** use `let … in …`, which is itself an expression. The name is visible only inside the expression after `in`:

```ocaml
# let area_of_ring outer inner =
    let pi = 4.0 *. atan 1.0 in
    pi *. (outer *. outer -. inner *. inner);;
val area_of_ring : float -> float -> float = <fun>
```

Here `pi` exists only inside the body of `area_of_ring`. Local definitions keep helper values and helper functions out of the way, and they let you name intermediate results for clarity, which matters more in a language without assignment.

# Functions
A function declaration names the function, its parameters and its body:

```ocaml
# let square x = x * x;;
val square : int -> int = <fun>
# square 12;;
- : int = 144
# square (square 3);;
- : int = 81
```

The type `int -> int` reads "a function from `int` to `int`". OCaml worked it out from the body: `*` works on integers, so `x` must be an `int` and so must the result. The value is printed as `<fun>` because functions cannot be printed.

**Application is by juxtaposition.** You write `square 12`, not `square(12)`. Function application binds more tightly than any operator, so `square 3 + 1` means `(square 3) + 1 = 10`, while `square (3 + 1)` is 16. Brackets are for grouping, not for calling.

**Functions of several arguments.** Here is a function of two arguments, and its type:

```ocaml
# let add x y = x + y;;
val add : int -> int -> int = <fun>
# add 3 4;;
- : int = 7
```

The type `int -> int -> int` should be read with the arrows grouping to the **right**: `int -> (int -> int)`. That is, `add` is a function that takes an `int` and returns **a function** from `int` to `int`. This is called **currying**, after the logician Haskell Curry. It means you can supply fewer arguments than the function expects and get a function back:

```ocaml
# let add_ten = add 10;;
val add_ten : int -> int = <fun>
# add_ten 5;;
- : int = 15
```

This is **partial application**, and it is used constantly: to specialise a general function, or to pass a function with some arguments fixed to another function.

**Anonymous functions** are written with `fun`:

```ocaml
# (fun x -> 2 * x + 1) 20;;
- : int = 41
# let cube = fun x -> x * x * x;;
val cube : int -> int = <fun>
```

`let square x = x * x` is shorthand for `let square = fun x -> x * x`. Functions really are values, just like numbers: they can be named, passed to other functions and returned from them. This idea, **functions as first-class values**, is the heart of functional programming and will dominate later lectures on lists and higher-order functions.

# Type inference and polymorphism
You will have noticed that we never wrote a type. OCaml **infers** them. The algorithm, developed by Roger Hindley and Robin Milner (Milner was the principal designer of ML, at Edinburgh and later Cambridge), works roughly like a detective:

1. Give every unknown a type variable.
2. Read the body and collect constraints. `x * x` says `x : int` and the result is `int`. `x +. 1.0` says `x : float`. `if c then a else b` says `c : bool` and `a`, `b` have the same type.
3. Solve the constraints. If they are inconsistent, report a type error; otherwise the solution is the type.

Try predicting these before reading the replies:

```ocaml
# let average a b = (a +. b) /. 2.0;;
val average : float -> float -> float = <fun>
# let is_positive n = n > 0;;
val is_positive : int -> bool = <fun>
# let choose c a b = if c then a else b;;
val choose : bool -> 'a -> 'a -> 'a = <fun>
```

The last one is interesting. Nothing in the body says what type `a` and `b` have, only that they are the same type (because both are branches of the `if`) and that the result has that type too. OCaml writes the unknown type as `'a` (read "alpha"), a **type variable**. The function is **polymorphic**: it works for any type, as long as both branches agree.

```ocaml
# choose true 1 2;;
- : int = 1
# choose false "yes" "no";;
- : string = "no"
```

The simplest polymorphic function is the identity:

```ocaml
# let id x = x;;
val id : 'a -> 'a = <fun>
```

Its type is a small theorem: whatever goes in, something of the same type comes out. Types like this are not just labels; they constrain what a function can possibly do. A function of type `'a -> 'a` that always terminates and has no side effects can only return its argument, because it knows nothing else about values of an unknown type. This idea, that types tell you about behaviour, runs right through programming language theory.

**Annotations are allowed** when you want to document or force a type: `let square (x : int) : int = x * x`. They are checked, not trusted: a wrong annotation is a type error.

# Recursion
OCaml has no `for` or `while` in the style you will use in this course (they exist, but the course avoids them at first). Repetition is expressed by **recursion**: a function defined in terms of itself on a smaller input. A recursive function must be declared with `let rec`, which makes the name visible inside its own body.

```ocaml
# let rec fact n =
    if n = 0 then 1
    else n * fact (n - 1);;
val fact : int -> int = <fun>
# fact 5;;
- : int = 120
```

Every recursive definition has the same two parts, and they match the two parts of an induction proof:

- a **base case** that is answered directly (`fact 0 = 1`);
- a **recursive case** that reduces the problem to a smaller instance (`fact n = n * fact (n - 1)`).

**Evaluation by substitution.** To understand what a functional program does, evaluate it by hand, replacing each function call by its body with the argument substituted, exactly like simplifying algebra.

::: viz steps | Evaluating `fact 3` by substitution. Each step replaces one call by the function's body. Notice how the multiplications pile up, waiting, until the base case is reached.
$$\texttt{fact 3}$$
Substitute 3 for `n` in the body: since `3 = 0` is false, take the `else` branch.
--- step
$$3 \times \texttt{fact 2}$$
The multiplication by 3 cannot happen yet: it must wait for `fact 2`.
--- step
$$3 \times (2 \times \texttt{fact 1})$$
--- step
$$3 \times (2 \times (1 \times \texttt{fact 0}))$$
The expression has grown. Each pending multiplication is a frame on the **call stack**.
--- step
$$3 \times (2 \times (1 \times 1))$$
Base case: `fact 0 = 1`. Now the waiting multiplications can be done, innermost first.
--- step
$$3 \times (2 \times 1) \;\to\; 3 \times 2 \;\to\; 6$$
The value is 6. The expression grew to depth 4 before shrinking; computing `fact n` this way needs memory proportional to $n$.
:::

**Correctness by induction.** Why does `fact n` compute $n!$ for every $n \ge 0$? Exactly by the structure of the definition. Base case: `fact 0` returns 1, which is $0!$. Inductive step: assume `fact k` returns $k!$; then `fact (k + 1)` returns `(k + 1) * fact k` $= (k + 1) \times k! = (k + 1)!$. So by induction it is correct for all $n \ge 0$ (ignoring overflow, which for `fact` happens at $n = 21$ on a 64-bit machine). This is not a coincidence: recursion and induction are two views of the same idea, one for computing and one for proving.

**Termination.** A recursive function must make progress towards its base case. `fact (-1)` calls `fact (-2)`, then `fact (-3)`, and never reaches 0; it runs until the stack overflows. Either document the precondition (`n >= 0`) or guard against it. A useful habit is to identify, for every recursive function, a quantity that decreases on each call and cannot decrease forever.

**Pattern matching** gives another way to write the cases, often clearer than nested `if`s:

```ocaml
# let rec fib n =
    match n with
    | 0 -> 0
    | 1 -> 1
    | n -> fib (n - 1) + fib (n - 2);;
val fib : int -> int = <fun>
# fib 10;;
- : int = 55
```

The patterns are tried from top to bottom; the last one, a variable, matches anything and names it. OCaml warns you if a `match` does not cover every possible value, which catches forgotten cases at compile time.

# Efficiency: counting the work
Two functions can compute the same value with wildly different costs. At Cambridge you will learn to measure cost precisely (with $O$-notation, in this course and in Algorithms), but the starting point is simply to count steps.

**Powers, the slow way.** Compute $x^n$ by multiplying $n$ times:

```ocaml
# let rec npower x n =
    if n = 0 then 1
    else x * npower x (n - 1);;
val npower : int -> int -> int = <fun>
```

This makes $n$ recursive calls and $n$ multiplications.

**Powers, the fast way.** Use the identities $x^{2m} = (x^2)^m$ and $x^{2m+1} = x \cdot (x^2)^m$:

```ocaml
# let rec power x n =
    if n = 0 then 1
    else if n mod 2 = 0 then power (x * x) (n / 2)
    else x * power (x * x) (n / 2);;
val power : int -> int -> int = <fun>
# power 2 10;;
- : int = 1024
# power 3 5;;
- : int = 243
```

Each call halves $n$, so the number of calls is about $\log_2 n$, plus one. For $n = 1{,}000{,}000$, `npower` makes a million calls and `power` about 21. This is the difference between **linear** and **logarithmic** time, and it is the first example in most algorithms courses of a clever recursion beating a direct one.

(Both overflow for large results, of course: `power 2 62` returns `min_int`, because $2^{62}$ is one more than `max_int`. The algorithmic point survives: with arbitrary-precision numbers, or modular arithmetic as in cryptography, fast exponentiation is essential.)

**Fibonacci, the exponential way.** The `fib` function above looks innocent, but `fib n` calls `fib (n-1)` and `fib (n-2)`, which call their own two, and so on: the same values are recomputed over and over. The number of calls made by `fib n` is $2F_{n+1} - 1$, where $F_k$ is the $k$th Fibonacci number. For `fib 30` that is 2,692,537 calls to compute 832,040. The count grows roughly like $1.618^n$, the golden ratio to the power $n$.

::: viz plot x=1:30 y=0:32 | Number of recursive calls, against n. Linear `npower` (n calls) against logarithmic `power` (about $\log_2 n + 1$ calls); the third curve is $\log_{10}$ of the calls made by naive `fib`, which rises in a straight line because the true count grows exponentially (by about $\times 1.618$ per step).
npower = x
power = log(x)/log(2) + 1
log10_fib_calls = x*log(1.618) / log(10) + 0.2
:::

The fix for Fibonacci is to compute each value once, carrying the last two along:

```ocaml
# let fib_fast n =
    let rec go a b k = if k = 0 then a else go b (a + b) (k - 1) in
    go 0 1 n;;
val fib_fast : int -> int = <fun>
# fib_fast 30;;
- : int = 832040
```

This makes $n + 1$ calls of `go`. The helper `go` holds two consecutive Fibonacci numbers `a` and `b` and a counter `k`; each call shifts them along by one. That pattern, passing the work done so far as extra arguments, leads to the most important idea in this lesson.

# Tail recursion and accumulators
Look again at the evaluation of `fact 3`. The expression grew, because each call had to wait for a later call before doing its multiplication. Each waiting computation occupies a **stack frame**. For large $n$ the stack runs out.

```ocaml
# let rec sum n = if n = 0 then 0 else n + sum (n - 1);;
val sum : int -> int = <fun>
# sum 100_000;;
- : int = 5000050000
```

In the OCaml 4.14 toplevel used to test this lesson, `sum 200_000` worked but `sum 500_000` raised the exception `Stack_overflow`. (OCaml 5 allows much deeper stacks by default, but there is still a limit, and every waiting frame still costs memory.)

The cure is to make the recursive call the **last thing the function does**, with nothing left waiting. Such a call is a **tail call**, and a function whose recursive calls are all tail calls is **tail recursive**. OCaml compiles tail calls into jumps that reuse the current stack frame, so a tail-recursive function runs in constant stack space, like a loop.

The technique is to add an **accumulator** argument that carries the result built so far:

```ocaml
# let rec sum_acc acc n =
    if n = 0 then acc
    else sum_acc (acc + n) (n - 1);;
val sum_acc : int -> int -> int = <fun>
# sum_acc 0 100_000_000;;
- : int = 5000000050000000
```

This sums the first hundred million integers without any trouble.

::: viz steps | Evaluating `sum_acc 0 3`. Compare with `fact 3` above: nothing waits, so the expression never grows. Each step simply replaces one call with the next.
$$\texttt{sum\_acc 0 3}$$
`3 = 0` is false, so the result is `sum_acc (0 + 3) (3 - 1)`. The addition happens **before** the call.
--- step
$$\texttt{sum\_acc 3 2}$$
--- step
$$\texttt{sum\_acc 5 1}$$
--- step
$$\texttt{sum\_acc 6 0}$$
--- step
$$6$$
The base case returns the accumulator. At every step the expression was a single call: constant space. This is exactly a loop, `acc = acc + n; n = n - 1`, written without assignment.
:::

Users should not have to supply the initial accumulator, so it is usual to hide the helper inside a wrapper:

```ocaml
# let fact_iter n =
    let rec go acc n = if n = 0 then acc else go (acc * n) (n - 1) in
    go 1 n;;
val fact_iter : int -> int = <fun>
# fact_iter 10;;
- : int = 3628800
```

**Proving accumulator functions correct.** The induction needs a stronger statement than "it computes $n!$", because the accumulator changes. The right **invariant** is: for all $n \ge 0$ and all `acc`, `go acc n` returns `acc` $\times n!$. Base case: `go acc 0 = acc = acc` $\times 0!$. Step: `go acc (k + 1) = go (acc * (k + 1)) k`, which by the hypothesis (applied with the new accumulator) is `acc` $\times (k+1) \times k! =$ `acc` $\times (k+1)!$. Then `fact_iter n = go 1 n = n!`. Generalising the statement so that the induction goes through is a skill you will use throughout the course.

**Is tail recursion always better?** It saves stack space, and for simple numeric recursion it is the natural choice. But it can make code harder to read, and for some problems (building lists in order, for example) the accumulator version produces results reversed and needs an extra step. Write the clear version first; switch to an accumulator when the input may be large.

# How this is assessed
At Cambridge, Foundations of Computer Science is assessed by exercises ("ticks") completed during the term and by questions in the first-year examination papers. Exam questions typically ask you to:

**Type 1: predict types and values.** Given a few declarations, state the type OCaml infers for each, or the value of an expression. This tests whether you understand inference, currying and integer versus float arithmetic.

**Type 2: write a recursive function.** For example, a function to compute the sum of the digits of a number, or the greatest common divisor, with a clear base case and recursive case.

**Type 3: analyse efficiency.** Count the operations a function performs, or say whether it is tail recursive and how much stack it uses.

**Type 4: make it tail recursive.** Rewrite a function with an accumulator and explain why the new version uses constant stack space.

**Type 5: prove correctness.** Prove by induction that a function computes what it claims, often needing a generalised statement for accumulator versions.

Supervisions (small-group teaching) set similar questions, and the standard expected is the same: code that type-checks, handles the base case, terminates, and is justified, not just tested. Preparing now by writing small functions, predicting their types before the toplevel tells you, and proving them correct by induction is the best possible use of time before arriving.

# Worked examples
::: example d1 | Predicting types
State the type OCaml infers for each declaration.

```ocaml
let double x = 2 * x
let halve x = x /. 2.0
let greet name = "Hello, " ^ name
let both p q = p && q
let first a b = a
```
--- solution
- `double : int -> int`, because `*` with the integer `2` forces `x : int`.
- `halve : float -> float`, because `/.` is float division.
- `greet : string -> string`, because `^` joins strings.
- `both : bool -> bool -> bool`, because `&&` takes booleans; the result is a curried function of two booleans.
- `first : 'a -> 'b -> 'a`. Nothing constrains `a` or `b`, and they need not be the same type, so they get two different type variables; the result has `a`'s type.

The last one shows that type variables are not all the same: `'a -> 'b -> 'a` says "two arguments of possibly different types, and the result has the type of the first".
:::

::: example d2 | Sum of digits, recursively
Write a function `digit_sum : int -> int` that returns the sum of the decimal digits of a non-negative integer, so that `digit_sum 4096 = 19`. Then evaluate `digit_sum 4096` by substitution.
--- solution
The last digit of `n` is `n mod 10`, and the remaining digits form `n / 10`.

```ocaml
let rec digit_sum n =
  if n < 10 then n
  else n mod 10 + digit_sum (n / 10)
```

Base case: a single digit is its own digit sum. Recursive case: last digit plus the digit sum of the rest.

Substitution:
`digit_sum 4096` → `6 + digit_sum 409` → `6 + (9 + digit_sum 40)` → `6 + (9 + (0 + digit_sum 4))` → `6 + (9 + (0 + 4))` → `19`.

The recursion terminates because `n / 10 < n` for every `n >= 10`, so the argument decreases until it is a single digit.
:::

::: example d2 | Greatest common divisor
Euclid's algorithm uses the fact that $\gcd(a, 0) = a$ and $\gcd(a, b) = \gcd(b, a \bmod b)$ for $b > 0$. Write `gcd` in OCaml, say whether it is tail recursive, and evaluate `gcd 252 105`.
--- solution
```ocaml
let rec gcd a b =
  if b = 0 then a
  else gcd b (a mod b)
```

The recursive call is the last thing the function does (nothing is waiting to be done with its result), so **it is tail recursive** and runs in constant stack space.

`gcd 252 105` → `gcd 105 42` (since $252 = 2 \times 105 + 42$) → `gcd 42 21` (since $105 = 2 \times 42 + 21$) → `gcd 21 0` → `21`.

Termination: the second argument strictly decreases ($a \bmod b < b$) and stays non-negative, so it reaches 0.
:::

::: example d2 | Currying in action
Given `let add x y = x + y`, what are the types and values of `add 5`, `(add 5) 6`, and `add 5 6`? Then define `increment` using partial application.
--- solution
- `add 5` has type `int -> int`: it is a function that adds 5 to its argument.
- `(add 5) 6` applies that function to 6, giving `11 : int`.
- `add 5 6` is the same as `(add 5) 6`, because application groups to the **left**: `11 : int`.

Arrows in **types** group to the right (`int -> int -> int` means `int -> (int -> int)`), and **application** groups to the left (`add 5 6` means `(add 5) 6`). These two conventions fit together so that a curried function can be applied to all its arguments at once or one at a time.

`let increment = add 1` has type `int -> int`, and `increment 41 = 42`.
:::

::: example d3 | Making a function tail recursive and proving it correct
The function below computes $\sum_{i=1}^{n} i^2$. Rewrite it in tail-recursive form, then prove your version correct.

```ocaml
let rec sumsq n = if n = 0 then 0 else n * n + sumsq (n - 1)
```
--- solution
**Tail-recursive version.**

```ocaml
let sumsq_iter n =
  let rec go acc n = if n = 0 then acc else go (acc + n * n) (n - 1) in
  go 0 n
```

**Specification.** Let $S(n) = \sum_{i=1}^{n} i^2$. Claim: for all $n \ge 0$ and all integers `acc`, `go acc n` $=$ `acc` $+ S(n)$.

**Proof by induction on $n$.** Base case: `go acc 0 = acc = acc` $+ S(0)$, since $S(0) = 0$. Inductive step: assume `go acc k = acc` $+ S(k)$ for all `acc`. Then
`go acc (k + 1) = go (acc + (k + 1) * (k + 1)) k`, which by the hypothesis (with accumulator `acc + (k+1)^2`) equals `acc` $+ (k+1)^2 + S(k) =$ `acc` $+ S(k+1)$. So the claim holds for all $n \ge 0$.

Hence `sumsq_iter n = go 0 n = S(n)`. $\blacksquare$

**Why the "for all acc" matters.** In the inductive step the accumulator changes, from `acc` to `acc + (k+1)^2`. If the hypothesis were only about one particular accumulator, it could not be applied. Generalising over the accumulator is the standard way to prove accumulator functions correct.
:::

::: stretch | Counting the calls of naive Fibonacci
Let $C(n)$ be the number of calls (including the first) made when evaluating `fib n` with the naive definition (`fib 0 = 0`, `fib 1 = 1`, `fib n = fib (n-1) + fib (n-2)`).

(a) Explain why $C(0) = C(1) = 1$ and $C(n) = 1 + C(n-1) + C(n-2)$ for $n \ge 2$.
(b) Prove by strong induction that $C(n) = 2F_{n+1} - 1$, where $F_0 = 0$, $F_1 = 1$ and $F_{k} = F_{k-1} + F_{k-2}$.
(c) Hence explain why `fib 30` makes 2,692,537 calls, and why the fast version needs only 31 calls of its helper.
--- solution
(a) `fib 0` and `fib 1` return immediately: one call each. For $n \ge 2$, the call `fib n` itself counts once, and it makes the calls needed for `fib (n-1)` and for `fib (n-2)`, giving $1 + C(n-1) + C(n-2)$.

(b) **Base cases.** $C(0) = 1 = 2F_1 - 1 = 2 - 1$. $C(1) = 1 = 2F_2 - 1 = 2 - 1$ (since $F_2 = 1$). **Step.** For $n \ge 2$, assume the formula for $n - 1$ and $n - 2$. Then
$$C(n) = 1 + (2F_n - 1) + (2F_{n-1} - 1) = 2(F_n + F_{n-1}) - 1 = 2F_{n+1} - 1.$$
Since the step uses the two previous values, two base cases are needed (strong induction, as with Fibonacci in the induction lesson). So $C(n) = 2F_{n+1} - 1$ for all $n \ge 0$. $\blacksquare$

(c) $F_{31} = 1{,}346{,}269$, so $C(30) = 2 \times 1{,}346{,}269 - 1 = 2{,}692{,}537$. The fast version calls `go` with `k` equal to $30, 29, \ldots, 0$: 31 calls. Since $F_n$ grows like $\varphi^n/\sqrt5$ with $\varphi \approx 1.618$, the naive version is exponential and the fast one linear. (Running the naive version with a call counter in the OCaml 4.14 toplevel gives exactly 2,692,537 for `fib 30`.)
:::

# Common mistakes
- Using `+` with floats, or `+.` with integers. They are different operators for different types.
- Expecting implicit conversion between `int` and `float`; use `float_of_int` and `int_of_float`.
- Writing `f(x, y)` for a curried function. `f (x, y)` passes a single pair; a curried function is applied as `f x y`.
- Forgetting `rec` in a recursive definition, which makes the name unknown inside its own body (or, worse, refers to an older function of the same name).
- Writing `square 3 + 1` and expecting 16; application binds tighter than `+`.
- An `if` without `else`, or with branches of different types.
- Treating `let x = …` as assignment. A later `let` shadows; it does not change earlier uses.
- Recursion with no base case, or with a base case the recursion never reaches (for example a negative argument).
- Assuming `int` is unbounded: `fact 21` and `power 2 62` overflow and wrap round.
- Believing a function is tail recursive when it does work after the recursive call (`n + sum (n - 1)` is not a tail call).

# Exam technique
- When asked for a type, derive it from the operators: `+`, `*`, `mod` give `int`; `+.`, `/.` give `float`; `^` gives `string`; `&&`, comparisons give `bool`. If nothing constrains a value, use a type variable, and use different variables for values that need not share a type.
- Write every recursive function with the base case first, and state the measure that decreases on each call.
- To show evaluation, use substitution steps, one call replaced per line.
- To judge tail recursion, ask: "after the recursive call returns, is there anything left to do?" If yes, it is not a tail call.
- For efficiency, count calls or operations as a function of the input, then simplify (linear, logarithmic, exponential).
- For correctness proofs of accumulator functions, state the generalised invariant ("for all acc, …") before starting the induction.
- Test small cases in the toplevel during practice, but in written answers justify, do not just list outputs.

# Board notes
- University of Cambridge, Computer Science Tripos Part IA: Foundations of Computer Science, taught in OCaml in Michaelmas term. The opening lectures cover expressions, types, declarations, functions and recursion, followed by recursion efficiency and lists. Assessment combines ticked exercises with first-year examination questions.
- Earlier versions of the course (for example Larry Paulson's 2007–08 notes) used Standard ML; the ideas and many exercises are the same, and the notes remain a good companion.
- Cornell's CS 3110 textbook, *OCaml Programming: Correct + Efficient + Beautiful*, covers the same ground in more detail with short videos, and is the best free self-study text.
- A-level Computer Science (OCR H446) introduces recursion and functional programming concepts briefly; this lesson goes well beyond it. TMUA does not examine programming.

# Connections
- Proof by induction (Further Mathematics): every recursive function is proved correct by induction on its argument; Fibonacci needs strong induction.
- Proof methods and well-ordering (University CS): termination arguments use a decreasing measure, which is well-ordering in action.
- Algorithms: fast exponentiation is the first example of divide and conquer; naive Fibonacci motivates dynamic programming and memoisation.
- CPU and the fetch-decode-execute cycle (OCR CS): a tail call compiles to a jump, the same way a loop is a branch back; non-tail calls push frames onto the stack.
- Lists and higher-order functions (next lessons in this track): recursion over lists, and functions such as `map` and `fold` that take functions as arguments.
- Data science in Python: `map`, `filter`, `reduce`, lambda functions and immutable data frames are functional ideas.

# Summary
- In OCaml, a program is an expression; evaluation reduces it to a value. Every expression has a type known before running.
- Basic types: `int` (fixed size, wraps on overflow), `float` (separate operators `+.` etc.), `bool`, `char`, `string`, `unit`. No implicit conversions.
- `let` binds a name to a value permanently; later bindings shadow. `let … in …` makes local definitions.
- Functions are values. `int -> int -> int` means `int -> (int -> int)`: functions are curried, so partial application works. Application is by juxtaposition and groups to the left.
- OCaml infers types (Hindley–Milner); unconstrained types become type variables like `'a`, giving polymorphic functions.
- Recursive functions use `let rec`, with a base case and a recursive case; they are understood by substitution and proved correct by induction.
- Efficiency differs hugely between definitions: `power` is logarithmic, `npower` linear, naive `fib` exponential.
- A tail call is the last action of a function; tail-recursive functions use constant stack space. Accumulators turn many recursions into tail recursion, and their proofs need a generalised invariant.

# Sources
- University of Cambridge Computer Laboratory, Foundations of Computer Science course pages, including L. C. Paulson's course notes (2007–08, Standard ML), lectures on introduction to programming and recursion and efficiency.
- M. Clarkson et al., *OCaml Programming: Correct + Efficient + Beautiful* (Cornell CS 3110 textbook), chapters on basics (expressions, values, types, functions) and on recursion and tail recursion.
- The OCaml manual, sections on the core language and the toplevel; all code in this lesson was run in the OCaml 4.14.1 toplevel.
- R. Milner, "A theory of type polymorphism in programming", *Journal of Computer and System Sciences* 17 (1978).
- Lehman, Leighton and Meyer, *Mathematics for Computer Science* (MIT 6.042J), chapters on induction and recursive definitions.

# Retrieval
Q: What does it mean to say a functional program is evaluated rather than executed?
A: The program is an expression, and running it means reducing that expression to a value, with no changes to state.
Q: Why does 3 + 2.5 fail in OCaml?
A: + works only on ints and 2.5 is a float; OCaml never converts types implicitly. Use float_of_int 3 +. 2.5.
Q: What is max_int on a 64-bit machine, and what is max_int + 1?
A: 2^62 − 1; adding 1 wraps round to min_int.
Q: How should int -> int -> int be read?
A: int -> (int -> int): a function that takes an int and returns a function from int to int.
Q: What is partial application?
A: Supplying fewer arguments than a curried function expects, which returns a function of the rest, e.g. add 10.
Q: What type does OCaml infer for let id x = x?
A: 'a -> 'a, a polymorphic type.
Q: What keyword is needed for a recursive definition?
A: let rec.
Q: What are the two parts of every recursive definition?
A: A base case answered directly and a recursive case on a smaller input.
Q: What is a tail call?
A: A call that is the last thing a function does, with no work left waiting for its result.
Q: Why does a tail-recursive function use constant stack space?
A: OCaml compiles the tail call into a jump that reuses the current stack frame.
Q: How many calls does naive fib n make?
A: 2F(n+1) − 1, which is 2,692,537 for n = 30.
Q: What invariant proves go acc n = acc × n! for the accumulator factorial?
A: For all n ≥ 0 and all acc, go acc n returns acc × n!, proved by induction on n.

# Questions
::: q mcq d1 id=ocml-01 sec=2
What is the value of `17 / 5` in OCaml?
- [ ] 3.4
- [x] 3
- [ ] 2
- [ ] 4
- [ ] A type error
--- explanation
`/` on integers is integer division, which truncates. `17 mod 5` would give 2.
:::

::: q mcq d2 id=ocml-02 sec=2
Which expression is accepted by OCaml and evaluates to 5.5?
- [ ] `3 + 2.5`
- [ ] `3 +. 2.5`
- [x] `float_of_int 3 +. 2.5`
- [ ] `3.0 + 2.5`
- [ ] `(float) 3 + 2.5`
--- explanation
Float addition is `+.` and both operands must be floats; the integer 3 must be converted explicitly.
:::

::: q mcq d2 id=ocml-03 sec=2
Why must an OCaml `if` expression have an `else` branch?
- [ ] Because OCaml has no `else if`
- [x] Because the `if` is an expression with a value, and there must be a value when the condition is false
- [ ] Because the type checker cannot read `if` without `else`
- [ ] Because `then` branches may not return integers
- [ ] It does not need one
--- explanation
An `if` returns a value, so both branches must exist and have the same type. (An `if` whose `then` branch has type `unit` may omit `else`, a special case for code run for its effects.)
:::

::: q mcq d2 id=ocml-04 sec=3
What is `max_int + 1 = min_int` on a 64-bit OCaml system?
- [x] `true`
- [ ] `false`
- [ ] A type error
- [ ] An overflow exception
- [ ] It depends on the toplevel
--- explanation
OCaml's `int` arithmetic wraps round silently on overflow, so `max_int + 1` is `min_int`.
:::

::: q mcq d2 id=ocml-05 sec=4
After `let x = 5`, then `let f y = x + y`, then `let x = 100`, what is `f 1`?
- [ ] 101
- [x] 6
- [ ] A type error
- [ ] 100
- [ ] It depends on the order of evaluation
--- explanation
`f` was defined when `x` was bound to 5. The later `let x = 100` creates a new binding that shadows the old name but does not change the value `f` refers to.
:::

::: q mcq d2 id=ocml-06 sec=5
What is the value of `square 3 + 1`, where `let square x = x * x`?
- [ ] 16
- [x] 10
- [ ] 7
- [ ] A type error
- [ ] 12
--- explanation
Function application binds more tightly than `+`, so this is `(square 3) + 1 = 9 + 1`.
:::

::: q mcq d2 id=ocml-07 sec=5
Given `let add x y = x + y`, what is the type of `add 5`?
- [ ] `int`
- [x] `int -> int`
- [ ] `int -> int -> int`
- [ ] `unit`
- [ ] It is a type error because `add` needs two arguments
--- explanation
`add` is curried, so supplying one argument returns a function waiting for the other: partial application.
:::

::: q mcq d2 id=ocml-08 sec=6
What type does OCaml infer for `let choose c a b = if c then a else b`?
- [ ] `bool -> int -> int -> int`
- [ ] `'a -> 'b -> 'c -> 'd`
- [x] `bool -> 'a -> 'a -> 'a`
- [ ] `bool -> 'a -> 'b -> 'a`
- [ ] `'a -> 'a -> 'a -> bool`
--- explanation
`c` is the condition, so `bool`. Both branches must have the same (unconstrained) type `'a`, which is also the result type.
:::

::: q mcq d3 id=ocml-09 sec=6
What type does OCaml infer for `let first a b = a`?
- [ ] `'a -> 'a -> 'a`
- [x] `'a -> 'b -> 'a`
- [ ] `'a -> 'b -> 'b`
- [ ] `int -> int -> int`
- [ ] `'a * 'b -> 'a`
--- explanation
Nothing relates the types of `a` and `b`, so they get different type variables. The result has `a`'s type. The last option is the type of a function taking a pair, which is different.
:::

::: q mcq d2 id=ocml-10 sec=7
What happens when `let rec fact n = if n = 0 then 1 else n * fact (n - 1)` is called with `fact (-1)`?
- [ ] It returns 1.
- [ ] It returns 0.
- [ ] It returns −1.
- [x] It never reaches the base case and eventually raises `Stack_overflow`.
- [ ] It is a type error.
--- explanation
The argument goes −1, −2, −3, … and never equals 0. A recursion must make progress towards its base case.
:::

::: q mcq d3 id=ocml-11 sec=7
Which induction statement proves that `fact n` returns $n!$?
- [ ] For $n = 0, 1, 2, 3$, `fact n` returns the right value.
- [x] Base case `fact 0 = 1 = 0!`; and if `fact k = k!` then `fact (k+1) = (k+1) × k! = (k+1)!`.
- [ ] If `fact (k+1)` is correct then `fact k` is correct.
- [ ] `fact` is correct because it terminates.
- [ ] `fact` is correct because OCaml checks its type.
--- explanation
The recursive structure matches induction: base case plus inductive step. Testing small values is not a proof, and type correctness does not imply functional correctness.
:::

::: q mcq d2 id=ocml-12 sec=8
Roughly how many recursive calls does the fast `power x n` (halving `n` each time) make when $n = 1{,}000{,}000$?
- [ ] About 1,000,000
- [ ] About 1,000
- [x] About 20
- [ ] About 500,000
- [ ] Exactly 2
--- explanation
Each call halves $n$, so there are about $\log_2 n + 1 \approx 21$ calls.
:::

::: q mcq d2 id=ocml-13 sec=9
Which of these functions is tail recursive?
- [ ] `let rec sum n = if n = 0 then 0 else n + sum (n - 1)`
- [ ] `let rec fact n = if n = 0 then 1 else n * fact (n - 1)`
- [x] `let rec loop acc n = if n = 0 then acc else loop (acc + n) (n - 1)`
- [ ] `let rec fib n = if n < 2 then n else fib (n - 1) + fib (n - 2)`
- [ ] `let rec len n = if n < 10 then 1 else 1 + len (n / 10)`
--- explanation
Only `loop` makes its recursive call as the very last action. The others add or multiply after the call returns.
:::

::: q mcq d2 id=ocml-14 sec=10
In a Cambridge exam question asking you to make a function tail recursive, which explanation should accompany your code?
- [ ] That the new version is shorter
- [x] That the recursive call is now the last action, so no work waits on the stack and OCaml reuses the frame, giving constant stack space
- [ ] That the new version avoids type inference
- [ ] That tail recursion is always faster in every case
- [ ] That the new version uses `for` loops internally
--- explanation
Examiners want the reason: nothing pending after the call, frame reused, constant space.
:::

::: q numeric d1 id=ocml-15 sec=5 answer=41 tol=0
What is the value of `(fun x -> 2 * x + 1) 20`?
--- explanation
$2 \times 20 + 1 =$ **41**.
:::

::: q numeric d2 id=ocml-16 sec=7 answer=19 tol=0
Using `digit_sum` from the worked examples, what is `digit_sum 4096`?
--- explanation
$4 + 0 + 9 + 6 =$ **19**.
:::

::: q numeric d3 id=ocml-17 sec=8 answer=177 tol=0
How many calls (including the first) does the naive `fib` make when evaluating `fib 10`? Use $C(n) = 2F_{n+1} - 1$, with $F_{11} = 89$.
--- explanation
$2 \times 89 - 1 =$ **177**.
:::

::: q written d2 id=ocml-18 sec=7 marks=4
Write an OCaml function `count_down : int -> int` that returns the number of times you can subtract 3 from a non-negative integer `n` before the result is less than 3 (so `count_down 10 = 3`). Identify its base case, recursive case and a measure that shows it terminates.
--- markscheme
- B1 Correct `let rec` definition with a base case returning 0 when `n < 3`.
- B1 Recursive case `1 + count_down (n - 3)`.
- B1 Base and recursive cases identified correctly.
- B1 Termination measure: `n` decreases by 3 each call and the recursion stops once `n < 3`, which must happen for non-negative `n`.
--- model
```ocaml
let rec count_down n =
  if n < 3 then 0
  else 1 + count_down (n - 3)
```
Base case: if `n < 3` no subtraction is possible, so the answer is 0. Recursive case: one subtraction, plus however many are possible from `n - 3`. Termination: each call decreases `n` by 3, and a non-negative integer cannot decrease by 3 forever without dropping below 3, where the base case applies. (In fact `count_down n = n / 3`.)
--- explanation
Stating the measure is what turns "it seems to stop" into an argument.
:::

::: q written d3 id=ocml-19 sec=9 marks=5
The function `let rec sumto n = if n = 0 then 0 else n + sumto (n - 1)` raises `Stack_overflow` for large `n`. Rewrite it as a tail-recursive function `sumto_iter`, using a local helper so that callers do not supply an accumulator, and prove that your helper computes the right value.
--- markscheme
- B1 Correct helper with accumulator, recursive call in tail position.
- B1 Wrapper calls the helper with initial accumulator 0.
- B1 States the generalised invariant: for all `acc` and `n ≥ 0`, `go acc n = acc + n(n+1)/2` (or `acc + sumto n`).
- M1 Base case and inductive step using the hypothesis with the updated accumulator.
- A1 Concludes `sumto_iter n = n(n+1)/2`.
--- model
```ocaml
let sumto_iter n =
  let rec go acc n = if n = 0 then acc else go (acc + n) (n - 1) in
  go 0 n
```
Claim: for all $n \ge 0$ and all `acc`, `go acc n = acc` $+ \tfrac12 n(n+1)$. Base case: `go acc 0 = acc = acc + 0`. Step: assume the claim for $k$ and all accumulators. Then `go acc (k+1) = go (acc + (k+1)) k = acc + (k + 1) + \tfrac12 k(k+1) = acc + \tfrac12 (k+1)(k+2)`, which is the claim for $k + 1$. So `sumto_iter n = go 0 n = \tfrac12 n(n+1)$. The recursive call is the last action of `go`, so it is a tail call and the function runs in constant stack space.
--- explanation
The invariant must quantify over all accumulators, because the step changes the accumulator.
:::

::: q written d3 id=ocml-20 sec=6 marks=4
Explain how OCaml infers the type of `let average a b = (a +. b) /. 2.0`, and explain why replacing `2.0` by `2` would make the declaration fail.
--- markscheme
- B1 `+.` requires both operands to be floats, so `a : float` and `b : float`.
- B1 `/.` requires floats and returns a float, so the result is `float`; type `float -> float -> float`.
- B1 `2` has type `int`.
- B1 `/.` requires a float on the right, and OCaml does not convert `int` to `float` implicitly, so a type error is reported.
--- model
OCaml gives `a` and `b` unknown types, then reads the body. The operator `+.` requires two floats and returns a float, so `a` and `b` must both be `float`. The operator `/.` also requires two floats and returns a float, and `2.0` is a float, so the whole body is `float`. The inferred type is `float -> float -> float`. With `2` instead of `2.0`, the right operand of `/.` has type `int`; OCaml never converts an `int` to a `float` automatically, so the constraints are inconsistent and the declaration is rejected with a type error.
--- explanation
Inference collects constraints from operators and solves them; an inconsistent set is a type error.
:::

::: q mcq d1 id=ocml-21 sec=1 kind=detail
In which language were earlier versions of Cambridge's Foundations of Computer Science taught, before OCaml?
- [ ] Java
- [ ] Python
- [x] Standard ML
- [ ] C
- [ ] Haskell
--- explanation
Standard ML, OCaml's close relative in the ML family. Paulson's notes from that era are still useful.
:::

::: q mcq d2 id=ocml-22 sec=6 kind=detail
Which two people are associated with the type inference algorithm used by ML-family languages?
- [ ] Turing and Church
- [x] Hindley and Milner
- [ ] Curry and Howard
- [ ] Knuth and Dijkstra
- [ ] Backus and Naur
--- explanation
Hindley–Milner type inference; Robin Milner designed ML. Curry gave his name to currying.
:::

::: q mcq d2 id=ocml-23 sec=5 kind=detail
After which logician is the technique of writing multi-argument functions as functions returning functions named?
- [ ] Alonzo Church
- [x] Haskell Curry
- [ ] Kurt Gödel
- [ ] Robin Milner
- [ ] Bertrand Russell
--- explanation
Currying is named after Haskell Curry.
:::

::: q numeric d2 id=ocml-24 sec=9 kind=detail answer=500000 tol=0
In the OCaml 4.14 toplevel used to test this lesson, `sum 200_000` worked with the non-tail-recursive `sum`. For which of these inputs did it first raise `Stack_overflow` among the values tried: 10,000; 100,000; 200,000; 500,000?
--- explanation
**500,000**. The accumulator version summed 100,000,000 without trouble. OCaml 5 allows deeper stacks, but the limit still exists.
:::

::: q mcq d2 id=ocml-25 sec=3 kind=detail
What is the value of type `unit`?
- [ ] `0`
- [ ] `null`
- [x] `()`
- [ ] `None`
- [ ] `""`
--- explanation
`unit` has exactly one value, written `()`, used for expressions run for their effect, such as printing.
:::

::: q mcq d2 id=ocml-26 sec=8 kind=detail
What does `power 2 62` return on a 64-bit OCaml system, and why?
- [ ] 4611686018427387904, because OCaml integers are unbounded
- [x] `min_int`, because $2^{62}$ is one more than `max_int` and integer arithmetic wraps round
- [ ] An overflow exception
- [ ] 0, because the recursion stops early
- [ ] A type error
--- explanation
`max_int` is $2^{62} - 1$, so $2^{62}$ wraps to `min_int` $= -2^{62}$. The algorithm is correct; the integer type is bounded.
:::
