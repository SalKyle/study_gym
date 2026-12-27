---
id: cam1.foundations-of-computer-science-.higher-order-functions
title: Higher-order functions
version: 1
updated: 2026-12-27
minutes: 120
---
# Objectives
- Treat functions as values: write anonymous functions with `fun` and `function`, store them in data structures, pass them as arguments and return them as results.
- Explain closures: what a function value remembers from the place it was defined, and why later bindings do not change it.
- Use currying and partial application fluently, including `curry`, `uncurry`, argument swapping and operators written as functions such as `(+)`; recognise weak type variables.
- Use and define the standard higher-order list functions `map`, `filter`, `exists`, `for_all`, `fold_left` and `fold_right`, and state their types.
- Express list algorithms (sum, length, reverse, append, matrix product, Horner's rule, partition) with these functions, and judge which fold to use, including stack usage.
- Compose functions and build pipelines with `|>`.
- Prove laws about higher-order functions, such as $\texttt{map}\ f \circ \texttt{map}\ g = \texttt{map}\ (f \circ g)$, by structural induction, and generalise `map` and `fold` to trees.

# Prerequisites
- Expressions, types and recursion in OCaml: currying, partial application and type inference were introduced there.
- Lists and pattern matching: recursion over lists, `@`, accumulators and structural induction on lists.
- Sorting in functional style: insertion sort and merge sort, which this lesson parameterises by an ordering.
- Datatypes and trees: the `'a tree` type and its traversals, used for `map` and `fold` on trees.

# Why functions as values
Look back over the list functions you have written so far. Doubling every element, squaring every element and taking the length of every string in a list all have the same shape: walk down the list and apply something to each element. Keeping the even numbers, keeping the words longer than three letters and keeping the keys present in another list all have another shared shape. Summing a list, multiplying it out and finding its maximum have a third. Writing each of these from scratch repeats the same recursion again and again, with only one small piece changing.

Lecture 8 of Cambridge's Foundations of Computer Science course, "Functions as values", removes that repetition. The idea is to write the recursion once, as a function that takes the changing piece **as an argument**. A function that takes a function as an argument, or returns one as a result, is called a **higher-order function** (or a functional). Three of them, `map`, `filter` and `fold`, cover a surprising fraction of all list processing.

This is not just tidiness.

- **It is how modern code is written.** Python's list comprehensions and `map` and `sorted(key=…)`, Java's streams (`stream().filter(…).map(…).reduce(…)`), JavaScript's array methods and the MapReduce model behind Google's early data processing are all higher-order functions. You will meet them in the Java course this year.
- **It makes reasoning easier.** A proof about `map`, done once, applies to every use of `map`. Laws like "mapping twice is mapping once with the composed function" let you transform programs safely, and compilers use exactly these laws to optimise code.
- **It is the start of abstraction.** Treating behaviour as data is the idea behind callbacks, event handlers, strategy objects in object-oriented design, and the type theory you will study later in the Tripos.

In OCaml, functions are **first-class values**: anything you can do with an integer, you can do with a function, except compare two of them for equality. (OCaml raises an exception if you try, because deciding whether two functions always give the same results is impossible in general.)

Pause and predict: what is the type of a function `map` that takes a function `f` and a list, and applies `f` to every element? Write it with type variables before reading on.

# Anonymous functions and closures
You met anonymous functions in the first lesson. The expression `fun n -> n * 2` is a function value with no name:

```ocaml
# fun n -> n * 2;;
- : int -> int = <fun>
# (fun n -> n * 2) 17;;
- : int = 34
```

The keyword `function` gives an anonymous function defined by cases, matching its argument against patterns:

```ocaml
# let is_zero = function 0 -> true | _ -> false;;
val is_zero : int -> bool = <fun>
```

So `fun` is for a function of named arguments, and `function` is for a function of one argument taken apart by pattern matching. `let f x = e` is shorthand for `let f = fun x -> e`.

Anonymous functions are most useful as arguments, where naming them would be clutter. Here is a list of three functions, each applied to 2:

```ocaml
# List.map (fun f -> f 2) [(fun x -> x + 1); (fun x -> x * x); abs];;
- : int list = [3; 4; 2]
```

The list has type `(int -> int) list`: a list of functions is as ordinary as a list of numbers.

**Closures.** A function can mention names that are not its own parameters. What value do they have?

```ocaml
# let make_adder n = fun x -> x + n;;
val make_adder : int -> int -> int = <fun>
# let add5 = make_adder 5;;
val add5 : int -> int = <fun>
# add5 10;;
- : int = 15
# let n = 100;;
val n : int = 100
# add5 10;;
- : int = 15
```

When `make_adder 5` returns the function `fun x -> x + n`, the parameter `n` has finished its job, yet `add5` still knows that `n` is 5. That is because a function value is really a pair: the code, and the **environment** of bindings in force where the function was created. This pair is called a **closure**. The later top-level `let n = 100` creates a new binding with the same name, but it cannot reach inside the closure, so `add5 10` is still 15.

The same rule, **static scoping** (also called lexical scoping), applies to ordinary top-level definitions:

```ocaml
# let rate = 0.2;;
# let tax x = x *. rate;;
val tax : float -> float = <fun>
# let rate = 0.5;;
# tax 100.0;;
- : float = 20.
```

`tax` was defined when `rate` was 0.2, and it keeps that value. This is the behaviour you want: the meaning of a function is fixed where it is written, so you can understand it by reading its definition, and nothing defined later can change it behind your back. (Some early languages used dynamic scoping, where a name refers to its most recent binding at run time; programs in those languages were much harder to reason about.)

Closures are what make returning functions useful. `make_adder` is a little factory: each call manufactures a new function with its own remembered `n`.

# Currying and partial application revisited
A function of two arguments in OCaml is normally **curried**: it takes the first argument and returns a function waiting for the second. The Cambridge notes illustrate with string prefixes:

```ocaml
# let prefix a b = a ^ b;;
val prefix : string -> string -> string = <fun>
# let promote = prefix "Senior ";;
val promote : string -> string = <fun>
# promote "Professor";;
- : string = "Senior Professor"
```

The definition `let prefix a b = a ^ b` means exactly `let prefix = fun a -> fun b -> a ^ b`; the type `string -> string -> string` groups to the right, `string -> (string -> string)`. Supplying one argument, **partial application**, gives a specialised function. This is a cheap and powerful way to make new functions from old.

**Operators are functions too.** Put an infix operator in brackets and it becomes an ordinary curried function:

```ocaml
# (+);;
- : int -> int -> int = <fun>
# List.map (( * ) 3) [1; 2; 3];;
- : int list = [3; 6; 9]
```

(Write `( * )` with spaces, because `(*` would start a comment.) So `(+) 3 4` is 7, and `( * ) 3` is the "multiply by 3" function.

**Curried and uncurried forms.** A function can instead take its arguments as a single pair, like `let plus_pair (x, y) = x + y` of type `int * int -> int`. The two styles carry the same information, and higher-order functions convert between them:

```ocaml
# let curry f x y = f (x, y);;
val curry : ('a * 'b -> 'c) -> 'a -> 'b -> 'c = <fun>
# let uncurry f (x, y) = f x y;;
val uncurry : ('a -> 'b -> 'c) -> 'a * 'b -> 'c = <fun>
# curry plus_pair 3 4;;
- : int = 7
# uncurry (+) (3, 4);;
- : int = 7
```

The types are worth reading as sentences. `curry` takes a function on pairs and returns a curried function; `uncurry` does the reverse. Since nothing in either definition depends on what the values are, the types are fully polymorphic, and they tell you almost everything about the functions.

**Swapping arguments.** One more small but handy functional:

```ocaml
# let sw f x y = f y x;;
val sw : ('a -> 'b -> 'c) -> 'b -> 'a -> 'c = <fun>
# sw (-) 2 10;;
- : int = 8
```

`sw f` is `f` with its arguments swapped, so `sw (-) 2 10` is `10 - 2 = 8`. This matters because partial application can only fix the **first** argument. If you want "subtract 2" as a function, `(-) 2` is wrong (it is `fun y -> 2 - y`), but `sw (-) 2` is right. It also shows why the order of a function's arguments is a design decision: put first the argument that callers are most likely to fix.

**A trap: weak type variables.** Partial application of a polymorphic function sometimes gives a strange type:

```ocaml
# let ids = List.map (fun x -> x);;
val ids : '_weak1 list -> '_weak1 list = <fun>
# ids [1; 2];;
- : int list = [1; 2]
# ids;;
- : int list -> int list = <fun>
```

The `'_weak1` is a **weak type variable**: it stands for one particular type that OCaml has not worked out yet, and the first use fixes it for ever (here, `int`). This comes from a rule called the **value restriction**: OCaml only generalises the type of a definition to be truly polymorphic if its right-hand side is a syntactic value, such as a `fun`. `List.map (fun x -> x)` is a function application, not a value, so its type is not generalised. The reason is subtle (it keeps the type system sound in the presence of mutable references, which you will meet in the last lectures), but the cure is easy: give the argument a name.

```ocaml
# let ids2 xs = List.map (fun x -> x) xs;;
val ids2 : 'a list -> 'a list = <fun>
```

This is called **eta-expansion**. You will rarely need it, but if a toplevel reply ever shows `'_weak`, this is why.

Pause and predict: what is the type of `sw (-) 2`, and what is `sw (-) 2 5`?

# Functions as arguments: parameterising algorithms
The insertion sort from the sorting lesson only sorted integers into ascending order. To sort into descending order, or to sort strings by length, you would have to copy the code and change one comparison. Instead, pass the comparison in. Here is the version from the Cambridge notes:

```ocaml
# let insort lessequal =
    let rec ins x = function
      | [] -> [x]
      | y :: ys -> if lessequal x y then x :: y :: ys else y :: ins x ys
    in
    let rec sort = function
      | [] -> []
      | x :: xs -> ins x (sort xs)
    in
    sort;;
val insort : ('a -> 'a -> bool) -> 'a list -> 'a list = <fun>
```

The type says it all: give `insort` a relation on `'a`, and it gives back a function that sorts lists of `'a`. Notice the structure: `insort` takes only `lessequal`, defines two local functions that use it, and returns `sort`. The returned `sort` is a closure that remembers `lessequal`.

```ocaml
# insort (<=) [5; 3; 9; 8];;
- : int list = [3; 5; 8; 9]
# insort (>=) [5; 3; 9; 8];;
- : int list = [9; 8; 5; 3]
# insort (<=) ["pear"; "fig"; "apple"];;
- : string list = ["apple"; "fig"; "pear"]
# let by_length a b = String.length a <= String.length b;;
# insort by_length ["kiwi"; "fig"; "banana"; "pear"];;
- : string list = ["fig"; "kiwi"; "pear"; "banana"]
```

The same code sorts ascending, descending, alphabetically and by length. OCaml's `<=` is polymorphic, which is why `insort (<=)` works on strings too. In the last example "kiwi" and "pear" have equal length and stay in their original order: this version of insertion sort is **stable**, because `ins` places a new element before any equal elements, and the elements are inserted from the back of the list forwards.

This is the pattern of the library function `List.sort : ('a -> 'a -> int) -> 'a list -> 'a list`, which takes a comparison returning a negative number, zero or a positive number, like `compare`. Passing the variable part of an algorithm as a function is called **parameterisation**, and in object-oriented language it is the "strategy" pattern. The general lesson: when two functions differ only in one operation, make that operation an argument.

# map: applying a function to every element
The first great functional applies a function to every element of a list:

```ocaml
# let rec map f = function
    | [] -> []
    | x :: xs -> f x :: map f xs;;
val map : ('a -> 'b) -> 'a list -> 'b list = <fun>
```

That is the answer to the opening prediction: `map` takes a function from `'a` to `'b` and turns a list of `'a` into a list of `'b`. The two type variables can differ:

```ocaml
# map (fun x -> x * x) [1; 2; 3; 4];;
- : int list = [1; 4; 9; 16]
# map String.length ["one"; "three"; "four"];;
- : int list = [3; 5; 4]
# map (map (fun x -> x + 1)) [[1; 2]; []; [3]];;
- : int list list = [[2; 3]; []; [4]]
```

The last example deserves a second look. `map (fun x -> x + 1)` is a partial application: it is the function "add one to every element of a list". Mapping **that** over a list of lists adds one to every element of every inner list. Partial application and `map` combine to reach inside nested structures without writing any recursion yourself.

The standard library's version is `List.map`, with the same type. Mapping costs $O(n)$ applications of `f` for a list of length $n$, and it preserves length and order: $\texttt{map}\ f\ [x_1; \ldots; x_n] = [f\,x_1; \ldots; f\,x_n]$.

**Matrices as lists of lists.** The Cambridge notes show how far `map` alone can take you. Represent a matrix as a list of its rows. Transposing it means turning the first elements of all the rows into the first row, and so on:

```ocaml
# let rec transp = function
    | [] :: _ -> []
    | rows -> List.map List.hd rows :: transp (List.map List.tl rows);;
val transp : 'a list list -> 'a list list = <fun>
# transp [[1; 2; 3]; [4; 5; 6]];;
- : int list list = [[1; 4]; [2; 5]; [3; 6]]
```

`List.map List.hd rows` takes the head of every row: the first column. `List.map List.tl rows` removes the first column. When the rows are empty, the transposed matrix has no more rows. (The function assumes every row has the same length; `transp []` would raise `Match_failure`, a case left out to keep the example short.)

Matrix multiplication then needs the dot product of each row of $A$ with each column of $B$:

```ocaml
# let rec dotprod xs ys =
    match xs, ys with
    | [], [] -> 0.0
    | x :: xs, y :: ys -> x *. y +. dotprod xs ys;;
Warning 8 [partial-match]: this pattern-matching is not exhaustive.
Here is an example of a case that is not matched:
([], _::_)
val dotprod : float list -> float list -> float = <fun>
# let matprod arows brows =
    let cols = transp brows in
    List.map (fun row -> List.map (dotprod row) cols) arows;;
val matprod : float list list -> float list list -> float list list = <fun>
# matprod [[1.0; 2.0]; [3.0; 4.0]] [[5.0; 6.0]; [7.0; 8.0]];;
- : float list list = [[19.; 22.]; [43.; 50.]]
```

The warning is deliberate: vectors of different lengths have no dot product, so that case is left to fail. Read `matprod` from the inside: `dotprod row` is a partial application, "the dot product with this row"; mapping it over the columns gives one row of the answer; mapping that over the rows of $A$ gives the whole product. Check the top-left entry by hand: $1 \times 5 + 2 \times 7 = 19$. Two nested `map`s express the two nested loops of the usual algorithm, with no indices and no possibility of an off-by-one error.

# Predicates: filter, exists and for_all
A **predicate** is a function returning `bool`. Three functionals take predicates.

```ocaml
# let rec filter p = function
    | [] -> []
    | x :: xs -> if p x then x :: filter p xs else filter p xs;;
val filter : ('a -> bool) -> 'a list -> 'a list = <fun>
# let rec exists p = function
    | [] -> false
    | x :: xs -> p x || exists p xs;;
val exists : ('a -> bool) -> 'a list -> bool = <fun>
# let rec all p = function
    | [] -> true
    | x :: xs -> p x && all p xs;;
val all : ('a -> bool) -> 'a list -> bool = <fun>
```

`filter p xs` keeps the elements satisfying `p`, in order. `exists p xs` asks whether at least one element satisfies `p`, and `all p xs` whether every element does. In OCaml's library these are `List.filter`, `List.exists` and `List.for_all` (note the name: the Cambridge notes define their own `all`, but the library calls it `for_all`).

```ocaml
# filter (fun x -> x mod 3 = 0) [1; 3; 4; 6; 9; 10];;
- : int list = [3; 6; 9]
# exists (fun x -> x > 8) [1; 3; 9];;
- : bool = true
# all (fun x -> x > 0) [];;
- : bool = true
# exists (fun x -> x > 0) [];;
- : bool = false
```

The empty-list cases are not arbitrary. "Every element of the empty list is positive" is **vacuously true**: there is no element to be a counterexample. "Some element of the empty list is positive" is false: there is no element to be a witness. These match the logic you studied for TMUA ($\forall x \in \emptyset$ is always true, $\exists x \in \emptyset$ always false), and they are forced by wanting the laws `all p (xs @ ys) = all p xs && all p ys` and `exists p (xs @ ys) = exists p xs || exists p ys` to hold when `xs` is empty.

Because `||` and `&&` evaluate their right operand only when needed, `exists` stops at the first element that satisfies `p`, and `all` at the first that fails it. Both recursive calls are in tail position, so both run in constant stack space.

**Building set operations.** With lists standing for finite sets, these functionals give one-line definitions, as in the Cambridge notes:

```ocaml
# let member x xs = exists (fun y -> y = x) xs;;
val member : 'a -> 'a list -> bool = <fun>
# let inter xs ys = filter (fun x -> member x ys) xs;;
val inter : 'a list -> 'a list -> 'a list = <fun>
# let disjoint xs ys = all (fun x -> not (member x ys)) xs;;
val disjoint : 'a list -> 'a list -> bool = <fun>
# inter [1; 2; 3; 4] [4; 2; 6];;
- : int list = [2; 4]
# disjoint [1; 3] [2; 4];;
- : bool = true
```

Each reads like its mathematical definition: $A \cap B = \{x \in A : x \in B\}$, and $A, B$ are disjoint when $\forall x \in A.\ x \notin B$. The cost of `inter` is $O(mn)$ for lists of lengths $m$ and $n$, because every element of `xs` triggers a linear search of `ys`. That is fine for small sets; for large ones, the search trees of the previous lesson do better.

**Predicates as conditions.** A predicate is a condition, so the logic of conditions carries over to filters. If $p(x) \Rightarrow q(x)$ for every $x$, then everything `filter p` keeps, `filter q` keeps too: `filter p xs` is a sub-list of `filter q xs`. And filtering twice is filtering once with the conjunction: `filter p (filter q xs) = filter (fun x -> q x && p x) xs`.

::: viz numberline from=0 to=30 int=yes | Two predicates on the integers 0 to 30: A is `x mod 6 = 0` and B is `x mod 3 = 0`. Drag x along the line and check that whenever A holds, B holds too. So `filter (fun x -> x mod 6 = 0)` keeps a sub-list of what `filter (fun x -> x mod 3 = 0)` keeps. Can you find an x where B holds but A does not?
A: x % 6 = 0
B: x % 3 = 0
:::

# Folds: one recursion to rule them all
`map` and `filter` both produce lists. Many computations instead **combine** the elements into one result: a sum, a length, a maximum, a string. The most general list functional captures this. It comes in two directions.

**fold_left** starts from an initial value, the **accumulator**, and combines it with each element from left to right:

```ocaml
# let rec foldl f acc = function
    | [] -> acc
    | x :: xs -> foldl f (f acc x) xs;;
val foldl : ('a -> 'b -> 'a) -> 'a -> 'b list -> 'a = <fun>
```

**fold_right** combines each element with the result of folding the rest, so the combination happens from right to left:

```ocaml
# let rec foldr f xs acc =
    match xs with
    | [] -> acc
    | x :: xs -> f x (foldr f xs acc);;
val foldr : ('a -> 'b -> 'b) -> 'a list -> 'b -> 'b = <fun>
```

These have exactly the types and argument orders of OCaml's `List.fold_left` and `List.fold_right`:

```ocaml
# List.fold_left;;
- : ('a -> 'b -> 'a) -> 'a -> 'b list -> 'a = <fun>
# List.fold_right;;
- : ('a -> 'b -> 'b) -> 'a list -> 'b -> 'b = <fun>
```

The argument orders are a notorious source of mistakes, but there is a way to remember them: in each, **the accumulator sits on the side it comes from**. In `fold_left` the accumulator is the left argument of `f` and comes before the list; in `fold_right` it is the right argument of `f` and comes after the list.

This is the hardest idea in the lesson, so here it is three ways.

**Algebraically.** Write $\oplus$ for `f` used as an infix operator. Then
$$\texttt{fold\_left}\ (\oplus)\ e\ [x_1; x_2; x_3] = ((e \oplus x_1) \oplus x_2) \oplus x_3,$$
$$\texttt{fold\_right}\ (\oplus)\ [x_1; x_2; x_3]\ e = x_1 \oplus (x_2 \oplus (x_3 \oplus e)).$$
The left fold brackets to the left and the right fold brackets to the right, which is where the names come from.

**Structurally.** The list `[x1; x2; x3]` is really `x1 :: (x2 :: (x3 :: []))`. `fold_right f xs e` **replaces every `::` by `f` and the `[]` by `e`**. That is why `fold_right (fun x acc -> x :: acc) xs []` gives back `xs` unchanged (it replaces `::` by `::`), and `fold_right (fun x acc -> x :: acc) xs ys` appends `ys` (it replaces `[]` by `ys`).

**Numerically.** When $\oplus$ is not associative, the two folds differ. With subtraction:

```ocaml
# List.fold_left (-) 0 [1; 2; 3];;
- : int = -6
# List.fold_right (-) [1; 2; 3] 0;;
- : int = 2
```

The left fold computes $((0 - 1) - 2) - 3 = -6$. The right fold computes $1 - (2 - (3 - 0)) = 1 - (2 - 3) = 1 - (-1) = 2$.

::: viz steps | Evaluating both folds of subtraction on [1; 2; 3] by substitution. Press Next and compare the shapes: the left fold's expression never grows (it carries one number), while the right fold builds a nest of pending subtractions that can only be done once the end of the list is reached.
**fold_left (-) 0 [1; 2; 3]**: the accumulator starts at 0.
$$\texttt{foldl (-) 0 [1; 2; 3]} \to \texttt{foldl (-) (0 - 1) [2; 3]}$$
The subtraction is done **before** the recursive call: the accumulator is now $-1$.
--- step
$$\texttt{foldl (-) (-1) [2; 3]} \to \texttt{foldl (-) (-3) [3]} \to \texttt{foldl (-) (-6) []} \to -6$$
Each step is a tail call, so it runs in constant stack space, like a loop.
--- step
**fold_right (-) [1; 2; 3] 0**:
$$\texttt{foldr (-) [1; 2; 3] 0} \to 1 - \texttt{foldr (-) [2; 3] 0}$$
The subtraction $1 - \ldots$ must **wait** for the rest of the fold.
--- step
$$1 - (2 - (3 - \texttt{foldr (-) [] 0})) \to 1 - (2 - (3 - 0))$$
Three subtractions are pending: one stack frame per element.
--- step
$$1 - (2 - 3) \to 1 - (-1) \to 2$$
The pending work unwinds from the right. The two folds agree only when the operation is associative and the initial value behaves well, as with $+$ and $0$.
:::

**Everything is a fold.** Almost every list function so far can be written with a fold, which is a good test of understanding:

```ocaml
let sum = List.fold_left (+) 0
let length xs = List.fold_left (fun n _ -> n + 1) 0 xs
let rev xs = List.fold_left (fun acc x -> x :: acc) [] xs
let append xs ys = List.fold_right (fun x acc -> x :: acc) xs ys
let map' f xs = List.fold_right (fun x acc -> f x :: acc) xs []
let filter' p xs = List.fold_right (fun x acc -> if p x then x :: acc else acc) xs []
let maximum = function [] -> None | x :: xs -> Some (List.fold_left max x xs)
```

Running them gives `sum [1; 2; 3; 4] = 10`, `length ['a'; 'b'; 'c'] = 3`, `rev [1; 2; 3] = [3; 2; 1]`, `append [1; 2] [3; 4] = [1; 2; 3; 4]`, `map' (fun x -> 10 * x) [1; 2; 3] = [10; 20; 30]` and `maximum [3; 9; 2] = Some 9`. Notice which fold each uses. A left fold that conses reverses the list, because the first element is consed first and ends up last; a right fold that conses preserves order. So `rev` uses `fold_left`, while `append`, `map'` and `filter'` use `fold_right`. `maximum` returns an option because the empty list has no maximum: the fold needs a starting value, and the first element provides one.

**Which fold, and the stack.** `fold_left` is tail recursive: its recursive call is the last thing it does. `fold_right` is not: it must apply `f x` after the recursive call returns. In the OCaml 4.14.1 toplevel used to test this lesson, `List.fold_left (+) 0` summed a list of ten million integers without trouble, while `List.fold_right (+)` on a list of one million raised `Stack_overflow`. The library's `List.map` is not tail recursive in OCaml 4.14 either: mapping over 100,000 elements worked, but 200,000 overflowed the stack. (OCaml 5.1 rewrote `List.map`, `List.filter`, `@` and about a dozen other list functions using a transformation called "tail recursion modulo cons", so in current versions they no longer overflow. `fold_right` cannot be rescued that way, because the work after its recursive call is a call of `f`, not a constructor.)

So the practical rule is: use `fold_left` when the order of combination does not matter or when you want a reversed result, especially on long lists; use `fold_right` when you need to build a list in order and the list is of modest length, or when the operation genuinely associates to the right. When you need an order-preserving result from a very long list, fold left and reverse at the end, which is how `List.rev_map` works.

Pause and predict: what do `List.fold_left (fun acc x -> acc ^ x) "" ["a"; "b"; "c"]` and `List.fold_right (fun x acc -> acc ^ x) ["a"; "b"; "c"] ""` return?

# Composition, pipelines and functions that return functions
If `g` turns an `'a` into a `'b` and `f` turns a `'b` into a `'c`, then doing `g` and then `f` turns an `'a` into a `'c`. That new function is the **composition** $f \circ g$, and it is itself a higher-order function of `f` and `g`:

```ocaml
# let compose f g x = f (g x);;
val compose : ('a -> 'b) -> ('c -> 'a) -> 'c -> 'b = <fun>
# let inc x = x + 1;;
# let dbl x = 2 * x;;
# (compose inc dbl) 5;;
- : int = 11
# (compose dbl inc) 5;;
- : int = 12
```

Read the inferred type carefully: OCaml's letters differ from the ones above, but the shape is the same. The output type of `g` (here `'a`) must be the input type of `f`. And composition is **not commutative**: "double then add one" gives 11, while "add one then double" gives 12. It is associative, though: $f \circ (g \circ h) = (f \circ g) \circ h$, since both send $x$ to $f(g(h(x)))$.

::: viz plot x=-3:3 y=-4:12 | Composition is not commutative. Here f(x) = a x + b and g(x) = x². The curve fog is f applied after g, and gof is g applied after f. Move the sliders: the curves almost never coincide. Try a = 1 and b = 0, where f is the identity, and watch them become equal.
fog = a*x^2 + b
gof = (a*x + b)^2
g = x^2
param a = 2 [-2, 3]
param b = 1 [-3, 3]
:::

You can define composition as an infix operator, as many programmers do: `let ( % ) f g x = f (g x)` gives `(inc % dbl) 5 = 11`.

**Pipelines.** For a chain of operations, OCaml has the reverse application operator `|>`, defined in the standard library as `let ( |> ) x f = f x`. It lets you write the data first and the operations in the order they happen:

```ocaml
# [1; 2; 3; 4; 5]
  |> List.filter (fun x -> x mod 2 = 1)
  |> List.map (fun x -> x * x)
  |> List.fold_left (+) 0;;
- : int = 35
```

This keeps the odd numbers $1, 3, 5$, squares them to get $1, 9, 25$, and sums them: 35. Each stage is a partially applied library function waiting for its list, which is exactly why the library puts the list **last** in `map` and `filter`. This style will look familiar if you have used Unix pipes or Java streams.

**Returning functions.** Higher-order functions can build new functions programmatically. Applying a function $n$ times:

```ocaml
# let rec repeat f n x = if n = 0 then x else repeat f (n - 1) (f x);;
val repeat : ('a -> 'a) -> int -> 'a -> 'a = <fun>
# repeat dbl 10 1;;
- : int = 1024
# let rec iterate f n = if n = 0 then (fun x -> x) else compose f (iterate f (n - 1));;
val iterate : ('a -> 'a) -> int -> 'a -> 'a = <fun>
# (iterate dbl 10) 1;;
- : int = 1024
```

The two compute the same thing in different ways. `repeat` applies `f` step by step to a value. `iterate f n` first **builds** the function $f^n = f \circ f \circ \cdots \circ f$, with the identity for $n = 0$, and only then applies it. Both have the same type: thanks to currying, `('a -> 'a) -> int -> 'a -> 'a` can be read either as "take three arguments" or as "take `f` and `n` and return a function".

A last example to stretch the mind: `let twice f x = f (f x)` has type `('a -> 'a) -> 'a -> 'a`. Then `twice (twice dbl) 1` doubles four times, giving 16, and `twice twice inc 0` gives 4, because `twice twice` is "apply twice, twice", that is, four times. Functions that manipulate functions really are values like any other.

# Reasoning about higher-order functions
Higher-order functions obey laws, and the laws can be proved by structural induction exactly as in earlier lessons. Here are the most useful, with $\circ$ meaning composition.

**Map laws.**
- $\texttt{map}\ (\texttt{fun}\ x \to x)\ xs = xs$ (mapping the identity changes nothing);
- $\texttt{map}\ f\ (\texttt{map}\ g\ xs) = \texttt{map}\ (f \circ g)\ xs$ (map fusion);
- $\texttt{map}\ f\ (xs\ @\ ys) = \texttt{map}\ f\ xs\ @\ \texttt{map}\ f\ ys$.

**Filter laws.**
- $\texttt{filter}\ p\ (\texttt{filter}\ q\ xs) = \texttt{filter}\ (\texttt{fun}\ x \to q\ x\ \&\&\ p\ x)\ xs$;
- $\texttt{filter}\ p\ (\texttt{map}\ f\ xs) = \texttt{map}\ f\ (\texttt{filter}\ (p \circ f)\ xs)$.

**Fold laws.**
- $\texttt{fold\_right}\ (\texttt{fun}\ x\ acc \to x :: acc)\ xs\ [\,] = xs$;
- $\texttt{map}\ f\ xs = \texttt{fold\_right}\ (\texttt{fun}\ x\ acc \to f\ x :: acc)\ xs\ [\,]$.

Here is the proof of map fusion in the style an examiner wants.

**Theorem.** For all functions $f$ and $g$ of suitable types and all lists $xs$, $\texttt{map}\ f\ (\texttt{map}\ g\ xs) = \texttt{map}\ (f \circ g)\ xs$.

*Proof* by structural induction on $xs$. The defining equations of `map` are $\texttt{map}\ h\ [\,] = [\,]$ and $\texttt{map}\ h\ (x :: xs) = h\ x :: \texttt{map}\ h\ xs$.

Base case: $\texttt{map}\ f\ (\texttt{map}\ g\ [\,]) = \texttt{map}\ f\ [\,] = [\,] = \texttt{map}\ (f \circ g)\ [\,]$.

Inductive step: assume $\texttt{map}\ f\ (\texttt{map}\ g\ xs) = \texttt{map}\ (f \circ g)\ xs$. Then
$$\begin{aligned}
\texttt{map}\ f\ (\texttt{map}\ g\ (x :: xs)) &= \texttt{map}\ f\ (g\ x :: \texttt{map}\ g\ xs) && \text{definition of map} \\
&= f\ (g\ x) :: \texttt{map}\ f\ (\texttt{map}\ g\ xs) && \text{definition of map} \\
&= (f \circ g)\ x :: \texttt{map}\ (f \circ g)\ xs && \text{definition of } \circ \text{ and the hypothesis} \\
&= \texttt{map}\ (f \circ g)\ (x :: xs) && \text{definition of map}.
\end{aligned}$$
So the law holds for all lists. $\blacksquare$

Why care? Because the right-hand side walks the list once and builds one list, while the left-hand side walks it twice and builds an intermediate list that is thrown away. A compiler (or a programmer) that knows the law can replace one by the other with no risk of changing the answer. This **program transformation** by proven equations is one of the main payoffs of purity: in a language where `f` and `g` could print or modify memory, the two sides could behave differently (the order of the effects changes), and the law would be false.

Notice too that the proof treats $f$ and $g$ as completely unknown. It holds for every pair of functions, which is why one proof about a higher-order function is worth a thousand proofs about first-order ones.

**Beyond lists.** Every datatype has its own `map` and `fold`. For the trees of the previous lesson:

```ocaml
# let rec map_tree f = function
    | Lf -> Lf
    | Br (v, t1, t2) -> Br (f v, map_tree f t1, map_tree f t2);;
val map_tree : ('a -> 'b) -> 'a tree -> 'b tree = <fun>
# let rec fold_tree f e = function
    | Lf -> e
    | Br (v, t1, t2) -> f v (fold_tree f e t1) (fold_tree f e t2);;
val fold_tree : ('a -> 'b -> 'b -> 'b) -> 'b -> 'a tree -> 'b = <fun>
```

`map_tree` keeps the shape and changes the labels; `fold_tree` replaces every `Lf` by `e` and every `Br` by `f`, just as `fold_right` replaces `[]` and `::`. A worked example below derives `count`, `depth` and `inorder` from `fold_tree`. For options, `Option.map : ('a -> 'b) -> 'a option -> 'b option` applies a function inside a `Some` and leaves `None` alone. Seeing the same pattern on lists, trees and options is the first step towards the general idea of a "functor" that you may meet in later courses.

# How this is assessed
In the first-year Foundations of Computer Science examination, higher-order functions appear in almost every question, because examiners expect idiomatic OCaml. Questions centred on them usually ask for one of the following.

**Type 1: infer types.** Give the type of an expression such as `fun f x -> f (f x)` or `compose`, or of a partial application. Method: give every argument a type variable, read constraints from how each is used (applied to something means it is a function; passed to `+` means `int`), and keep variables distinct unless forced equal.

**Type 2: evaluate.** Work out the value of an expression involving `map`, `filter` and the folds. Method: expand the fold algebraically ($((e \oplus x_1) \oplus x_2) \ldots$), being very careful about the direction and argument order.

**Type 3: write a functional, or use one.** Write `map` for a new datatype, or express a function (count, partition, Horner's rule, matrix operations) with `map`, `filter` or a fold, often with the instruction "without using explicit recursion". Method: decide what the accumulator holds, then what to do with one element and the accumulator.

**Type 4: efficiency.** State whether a function is tail recursive and what stack space it needs, or explain why `fold_left` is preferred for long lists.

**Type 5: prove a law.** Map fusion, `map f (xs @ ys) = map f xs @ map f ys`, `length (map f xs) = length xs`, or a relationship between the two folds. Method: structural induction on the list, quoting the defining equations; generalise over the accumulator for `fold_left`.

The end-of-lecture exercises in the course notes (on argument swapping, combining orderings, mapping over nested lists and over options) are exactly this standard.

# Worked examples
::: example d1 | Inferring the types of higher-order expressions
State the types OCaml infers for: (a) `fun f -> f 3`; (b) `fun f x -> f (f x)`; (c) `fun x y -> y x`; (d) `fun f g -> fun x -> g (f x)`; (e) `List.map (fun x -> x > 0)`.
--- solution
(a) `f` is applied to `3`, so `f : int -> 'a` for some result type `'a`, which is also the result. Type `(int -> 'a) -> 'a`.

(b) `f` is applied to `x`, and then to the result `f x`, so its result type equals its argument type: `f : 'a -> 'a`, and `x : 'a`. Type `('a -> 'a) -> 'a -> 'a`.

(c) `y` is applied to `x`, so if `x : 'a` then `y : 'a -> 'b`. Type `'a -> ('a -> 'b) -> 'b`. (This is reverse application, the `|>` operator.)

(d) `f` is applied first, then `g` to its result: `f : 'a -> 'b`, `g : 'b -> 'c`, `x : 'a`. Type `('a -> 'b) -> ('b -> 'c) -> 'a -> 'c`. This is composition with the arguments in "first `f`, then `g`" order.

(e) `fun x -> x > 0` has type `int -> bool` (the `0` forces `int`), so `List.map` specialised to it has type `int list -> bool list`. Because `int` and `bool` are fixed types, no weak type variable appears.

All five agree with the OCaml 4.14.1 toplevel. The method: one variable per unknown, constraints from each application, and the brackets in a type go round each function argument.
:::

::: example d2 | Horner's rule with a fold
A polynomial $c_0 x^{n} + c_1 x^{n-1} + \cdots + c_n$ is given by its list of coefficients `[c0; c1; …; cn]`, highest power first. Write `horner : int -> int list -> int` using one fold and no explicit recursion, and evaluate $2x^3 - 3x^2 + 5$ at $x = 3$.
--- solution
Horner's rule rewrites the polynomial with nested multiplications: $2x^3 - 3x^2 + 0x + 5 = ((2x - 3)x + 0)x + 5$. The bracketing is to the left, with each step "multiply the result so far by $x$ and add the next coefficient". That is a left fold with accumulator starting at 0:

```ocaml
let horner x coeffs = List.fold_left (fun acc c -> acc * x + c) 0 coeffs
```

Type: `int -> int list -> int`. For $x = 3$ and coefficients `[2; -3; 0; 5]`, the accumulator goes $0 \to 0 \cdot 3 + 2 = 2 \to 2 \cdot 3 - 3 = 3 \to 3 \cdot 3 + 0 = 9 \to 9 \cdot 3 + 5 = 32$. Check directly: $2 \cdot 27 - 3 \cdot 9 + 5 = 54 - 27 + 5 = 32$. The toplevel agrees: `horner 3 [2; -3; 0; 5] = 32`.

Horner's rule uses $n$ multiplications for a polynomial of degree $n$, against about $n^2/2$ if each power is computed separately, and `fold_left` makes it tail recursive.
:::

::: example d2 | Partition with fold_right
Write `partition : ('a -> bool) -> 'a list -> 'a list * 'a list` using `List.fold_right`, so that `partition p xs` returns the elements satisfying `p` and those not satisfying it, each in their original order. Evaluate `partition (fun x -> x mod 2 = 0) [1; 2; 3; 4; 5; 6]`.
--- solution
The accumulator is a pair of lists. Each element is consed onto one of them. To preserve order with consing, fold from the right:

```ocaml
let partition p xs =
  List.fold_right
    (fun x (yes, no) -> if p x then (x :: yes, no) else (yes, x :: no))
    xs ([], [])
```

The anonymous function takes the element and the accumulator pair, taking the pair apart with a pattern in its argument. The result for the example is `([2; 4; 6], [1; 3; 5])`, the same as the library's `List.partition`.

Why not `fold_left`? It would process 1 first and cons it first, leaving it at the end, so both lists would come out reversed. A `fold_left` version would need a final `List.rev` on each list. With `fold_right` the order is right first time, at the cost of stack space proportional to the length of the list.
:::

::: example d2 | Tree functions from fold_tree
Using `fold_tree : ('a -> 'b -> 'b -> 'b) -> 'b -> 'a tree -> 'b` from this lesson, define `count`, `sum`, `depth` and `inorder` without explicit recursion, and evaluate them on `Br (5, Br (3, Lf, Br (4, Lf, Lf)), Br (8, Br (7, Lf, Lf), Lf))`.
--- solution
`fold_tree f e` replaces each `Lf` by `e` and each `Br (v, l, r)` by `f v l' r'`, where `l'` and `r'` are the results for the subtrees. So we choose `e` for the empty tree and `f` for combining a label with the two sub-results:

```ocaml
let count t = fold_tree (fun _ l r -> 1 + l + r) 0 t
let sum t = fold_tree (fun v l r -> v + l + r) 0 t
let depth t = fold_tree (fun _ l r -> 1 + max l r) 0 t
let inorder t = fold_tree (fun v l r -> l @ [v] @ r) [] t
```

On the example tree: count 5, sum $5 + 3 + 4 + 8 + 7 = 27$, depth 3, inorder `[3; 4; 5; 7; 8]`. All four agree with the direct recursive definitions of the previous lesson, as they must: each fold argument is just the right-hand side of the `Br` case, with the recursive calls replaced by `l` and `r`. (The `inorder` here inherits the quadratic worst case of `@`.)
:::

::: example d3 | Relating the two folds
Prove that for every list `xs` of integers, `List.fold_left (+) 0 xs = List.fold_right (+) xs 0`.
--- solution
A direct induction on `xs` fails, because the accumulator of `fold_left` changes from 0 to `0 + x`. We must **generalise**: prove that for every integer $a$ and list $xs$,
$$\texttt{foldl}\ (+)\ a\ xs = a + \texttt{foldr}\ (+)\ xs\ 0, \qquad (\ast)$$
using the definitions `foldl f a [] = a`, `foldl f a (x :: xs) = foldl f (f a x) xs`, `foldr f [] e = e`, `foldr f (x :: xs) e = f x (foldr f xs e)`.

*Proof* by structural induction on $xs$, for all $a$ at once.

Base case: $\texttt{foldl}\ (+)\ a\ [\,] = a = a + 0 = a + \texttt{foldr}\ (+)\ [\,]\ 0$.

Inductive step: assume $(\ast)$ holds for $xs$ and **every** $a$. Then for any $a$,
$$\begin{aligned}
\texttt{foldl}\ (+)\ a\ (x :: xs) &= \texttt{foldl}\ (+)\ (a + x)\ xs && \text{definition of foldl} \\
&= (a + x) + \texttt{foldr}\ (+)\ xs\ 0 && \text{hypothesis with accumulator } a + x \\
&= a + (x + \texttt{foldr}\ (+)\ xs\ 0) && \text{associativity of } + \\
&= a + \texttt{foldr}\ (+)\ (x :: xs)\ 0 && \text{definition of foldr}.
\end{aligned}$$
So $(\ast)$ holds for all lists and all $a$. Taking $a = 0$ gives $\texttt{foldl}\ (+)\ 0\ xs = 0 + \texttt{foldr}\ (+)\ xs\ 0 = \texttt{foldr}\ (+)\ xs\ 0$. $\blacksquare$

The proof used only that $+$ is associative and that $0$ is an identity ($a + 0 = a$ and $0 + b = b$). So the same result holds for any associative operation with an identity, such as `( * )` with 1, `(@)` with `[]`, or `(^)` with `""`. Subtraction is not associative, which is why the folds of `(-)` gave $-6$ and $2$. (Machine integers wrap round on overflow, but addition modulo $2^{63}$ is still associative, so the result holds for OCaml's `int` exactly.)
:::

::: stretch | Numbers made of functions
In the **Church encoding**, the natural number $n$ is represented by the function that applies its first argument $n$ times to its second: $\bar n\ f\ x = f^n(x)$. In OCaml:

```ocaml
let zero f x = x
let succ n f x = f (n f x)
let add m n f x = m f (n f x)
let mul m n f x = m (n f) x
let to_int n = n (fun k -> k + 1) 0
let two f x = succ (succ zero) f x
let three f x = succ two f x
```

(a) Explain why `to_int` turns a Church numeral into the corresponding `int`, and why `two` and `three` are defined with explicit arguments `f` and `x` rather than as `let two = succ (succ zero)`.

(b) Prove that if $\bar m\ f\ x = f^m(x)$ and $\bar n\ f\ x = f^n(x)$ for all $f, x$, then `add` $\bar m\ \bar n\ f\ x = f^{m+n}(x)$ and `mul` $\bar m\ \bar n\ f\ x = f^{mn}(x)$.

(c) What are `to_int (mul two three)` and `to_int (add three three)`? The function `let exp m n = n m` claims to compute $m^n$. What is `to_int (exp two three)`, and why does it work?
--- solution
(a) `to_int n` applies "add one" $n$ times to 0, giving $n$. Written as `let two = succ (succ zero)`, the right-hand side is an application, not a syntactic value, so the value restriction gives it a weak type such as `('_weak1 -> '_weak1) -> '_weak1 -> '_weak1`, which would be fixed to `int` by its first use and then refuse to work with other types of `f`. Eta-expanding to `let two f x = …` makes it a function definition, so its type `('a -> 'a) -> 'a -> 'a` is fully polymorphic.

(b) `add m n f x = m f (n f x)`. By the hypothesis for $\bar n$, `n f x` $= f^n(x)$; then by the hypothesis for $\bar m$ applied to the starting value $f^n(x)$, `m f` $(f^n(x)) = f^m(f^n(x)) = f^{m+n}(x)$.

`mul m n f x = m (n f) x`. By the hypothesis for $\bar n$, `n f` is the function $f^n$ (it sends every $y$ to $f^n(y)$). By the hypothesis for $\bar m$ with the function $f^n$ in place of $f$, `m` $(f^n)\ x = (f^n)^m(x) = f^{mn}(x)$.

(c) `to_int (mul two three) = 6` and `to_int (add three three) = 6`. `exp two three` is `three two`, which applies `two` three times to the argument given to it: so `three two f` $=$ `two (two (two f))` $= ((f^2)^2)^2 = f^{8}$, and `to_int (exp two three) = 8` $= 2^3$. In general, each application of $\bar m$ to a function multiplies its number of applications by $m$, so applying $\bar m$ to $f$ a total of $n$ times gives $f^{m^n}$. All three values were checked in the OCaml 4.14.1 toplevel; `to_int (exp three two)` gives 9.

The moral: with higher-order functions alone, with no numbers built in, you can represent data and arithmetic. This is the starting point of the lambda calculus, which you will meet in Part IB.
:::

# Common mistakes
- Mixing up the argument orders of the folds. `List.fold_left f acc xs` takes the accumulator before the list and `f acc x`; `List.fold_right f xs acc` takes it after and `f x acc`.
- Using `fold_left` with `::` and expecting the original order; it reverses. Use `fold_right`, or reverse at the end.
- Using `fold_right` or (in OCaml 4.14) `List.map` on very long lists and being surprised by `Stack_overflow`.
- Writing `(-) 2` for "subtract 2". It is `fun y -> 2 - y`; you want `fun x -> x - 2` or `sw (-) 2`.
- Writing `(*)` for multiplication as a function: it opens a comment. Write `( * )`.
- Expecting `List.map Some xs`, or a constructor in place of any function, to work; wrap it: `fun x -> Some x`.
- Thinking a later `let` changes a function defined earlier. Closures keep the bindings in force where they were created (static scoping).
- Forgetting that `all p []` is `true` and `exists p []` is `false`.
- Assuming composition is commutative: `compose inc dbl` and `compose dbl inc` differ.
- Seeing `'_weak1` and assuming the code is wrong; it means a partial application was not generalised. Eta-expand by naming the argument.
- Comparing two functions with `=`, which raises an exception at run time.

# Exam technique
- For a type question, write a type variable for each argument, then add constraints one application at a time. A variable applied to something is a function; put brackets round function types used as arguments.
- For a fold question, first write out the algebraic expansion for a three-element list, $((e \oplus x_1) \oplus x_2) \oplus x_3$ or $x_1 \oplus (x_2 \oplus (x_3 \oplus e))$, then substitute. This avoids direction errors.
- When asked to write a function "using a fold", say what the accumulator represents, then give `f` and the initial value; check the empty list and a one-element list.
- State tail recursion and stack use explicitly when choosing a fold: examiners give credit for "`fold_left` is tail recursive, so constant stack space".
- For proofs, quote the defining equations of `map` or the fold you use, and for `fold_left` generalise over the accumulator before starting the induction.
- Use the library names in code (`List.map`, `List.filter`, `List.for_all`, `List.fold_left`) unless the question asks you to define the function yourself.

# Board notes
- University of Cambridge, Computer Science Tripos Part IA, Foundations of Computer Science (Michaelmas, OCaml). The 2026 to 27 syllabus lists Lecture 8, "Functions as values": anonymous functions, currying, functions that return functions, `map`, and predicate functionals such as `filter` and `exists`. This lesson also covers the folds, composition and the laws, which the course uses throughout and the examinations assume.
- The 2025 to 26 course notes give `insort` parameterised by an ordering, `map`, matrix transpose and product with `map`, and `exists`, `all` and `filter` with `member`, `inter` and `disjoint`; the code here follows them and was run in OCaml 4.14.1. The notes' `all` is `List.for_all` in the library.
- Library behaviour differs by version: in OCaml 4.14, `List.map` is not tail recursive; from OCaml 5.1, `List.map`, `List.filter`, `@` and several others use tail recursion modulo cons. `List.fold_right` is not tail recursive in either.
- J. Whitington, *OCaml from the Very Beginning*, the recommended text on the course page and free online, treats this material in chapter 6 ("Functions upon Functions upon Functions") and chapter 9 ("More with Functions").
- OCR A-level Computer Science (H446) names higher-order functions, `map`, `filter` and `fold`/`reduce` under functional programming; Cambridge expects you to define them, state their types and prove laws about them.

# Connections
- Expressions, types and recursion in OCaml: currying, partial application and type inference were introduced there; this lesson puts them to work.
- Lists and pattern matching: `map`, `filter` and the folds are the recursion patterns of that lesson, written once.
- Sorting in functional style: `insort` and `List.sort` parameterised by a comparison; stability depends on how ties are handled.
- Datatypes and trees: `map_tree` and `fold_tree` generalise list functionals; `fold_tree` gives every tree measurement.
- Lazy lists and sequences (next lesson): sequences are built from functions that delay computation, and have their own `map` and `filter`.
- Object-Oriented Programming in Java: lambdas, `Function<A, B>`, streams and the strategy pattern are higher-order functions in another dress.
- Discrete Mathematics and logic: vacuous truth of $\forall$ over the empty set explains `for_all p [] = true`; structural induction proves the laws.
- Data science in Python: `map`, `filter`, `functools.reduce` and pandas' `apply` are the same ideas.

# Summary
- Functions are first-class values: they can be anonymous (`fun`, `function`), stored, passed and returned, but not compared with `=`.
- A function value is a closure: its code plus the environment where it was defined. Static scoping means later bindings do not affect it.
- Curried functions allow partial application; `(+)` makes an operator a function; `curry`, `uncurry` and `sw` convert between forms. Partial applications of polymorphic functions may get weak types; eta-expand to fix.
- Parameterising an algorithm by a function (`insort lessequal`) removes duplicated code.
- `map : ('a -> 'b) -> 'a list -> 'b list`; `filter`, `exists`, `for_all` take predicates; `for_all p [] = true`, `exists p [] = false`.
- `fold_left f e [x1; x2; x3] = f (f (f e x1) x2) x3` is tail recursive; `fold_right f [x1; x2; x3] e = f x1 (f x2 (f x3 e))` replaces `::` by `f` and `[]` by `e`, and uses stack proportional to the length.
- `compose f g x = f (g x)` is associative but not commutative; `|>` builds pipelines.
- Laws such as map fusion are proved by structural induction and justify program transformations; `map` and `fold` exist for every datatype.

# Sources
- University of Cambridge Computer Laboratory, Foundations of Computer Science 2026 to 27 course page and syllabus (Lecture 8, "Functions as values"): https://www.cl.cam.ac.uk/teaching/2627/FoundsCS/
- Foundations of Computer Science course notes, 2025 to 26 edition (OCaml), Lecture 8 "Functions as Values" and its exercises: https://www.cl.cam.ac.uk/teaching/2526/FoundsCS/focs-202526-v1.7.pdf
- M. Clarkson et al., *OCaml Programming: Correct + Efficient + Beautiful* (Cornell CS 3110), Chapter 4 "Higher-Order Programming": sections 4.2 Map, 4.3 Filter, 4.4 Fold, 4.6 Pipelining, 4.7 Currying.
- J. Whitington, *OCaml from the Very Beginning*, chapters 6 and 9 (free online edition).
- OCaml 5.1.0 release notes (tail-recursion-modulo-cons versions of `List.map` and other list functions): https://ocaml.org/changelog/2023-09-14-ocaml-510
- All code in this lesson was run in the OCaml 4.14.1 toplevel, including the stack-overflow thresholds quoted.

# Retrieval
Q: What is a higher-order function?
A: A function that takes a function as an argument or returns one as its result.
Q: What is a closure?
A: A function value together with the environment of bindings in force where it was created.
Q: After let rate = 0.2, let tax x = x *. rate, let rate = 0.5, what is tax 100.0?
A: 20.0, because tax keeps the binding of rate from where it was defined (static scoping).
Q: What are the types of curry and uncurry?
A: curry : ('a * 'b -> 'c) -> 'a -> 'b -> 'c and uncurry : ('a -> 'b -> 'c) -> 'a * 'b -> 'c.
Q: What does sw (-) 2 10 evaluate to?
A: 8, since sw f x y = f y x gives 10 - 2.
Q: What is a weak type variable such as '_weak1, and how do you avoid one?
A: A type not yet determined, fixed by first use, caused by the value restriction on a partial application; eta-expand by naming the argument.
Q: What is the type of map?
A: ('a -> 'b) -> 'a list -> 'b list.
Q: What are for_all p [] and exists p []?
A: true (vacuously) and false.
Q: Give the types of List.fold_left and List.fold_right.
A: ('a -> 'b -> 'a) -> 'a -> 'b list -> 'a and ('a -> 'b -> 'b) -> 'a list -> 'b -> 'b.
Q: What are fold_left (-) 0 [1; 2; 3] and fold_right (-) [1; 2; 3] 0?
A: −6 and 2.
Q: Which fold is tail recursive, and which reverses a list when used with cons?
A: fold_left, on both counts.
Q: What does fold_right f xs e do to the structure of xs?
A: It replaces every :: by f and the final [] by e.
Q: What is the map fusion law?
A: map f (map g xs) = map (compose f g) xs.
Q: What is [1; 2; 3; 4; 5] |> List.filter odd |> List.map square |> List.fold_left (+) 0?
A: 35, that is 1 + 9 + 25.

# Questions
::: q mcq d1 id=hof-01 sec=1
Which is a higher-order function?
- [ ] `let square x = x * x`
- [ ] `let rec length = function [] -> 0 | _ :: xs -> 1 + length xs`
- [x] `let apply_twice f x = f (f x)`
- [ ] `let pair x y = (x, y)`
- [ ] `let first (x, _) = x`
--- explanation
`apply_twice` takes a function `f` as an argument. The others take only ordinary data, even when they are polymorphic.
:::

::: q mcq d1 id=hof-02 sec=1 kind=detail
What happens if you compare two functions with `=` in OCaml, for example `(fun x -> x) = (fun x -> x)`?
- [ ] It returns `true`
- [ ] It returns `false`
- [ ] It is a type error
- [x] It raises an exception at run time, because equality of functions cannot be decided in general
- [ ] It compares their source code
--- explanation
The expression type-checks (both sides have the same type) but polymorphic equality raises `Invalid_argument` when it meets a function value. Functions can be stored and passed, but not compared.
:::

::: q mcq d2 id=hof-03 sec=2
After `let make_adder n = fun x -> x + n`, `let add5 = make_adder 5` and then `let n = 100`, what is `add5 10`?
- [x] 15
- [ ] 110
- [ ] 105
- [ ] A type error
- [ ] It raises an exception
--- explanation
`add5` is a closure that remembers `n = 5` from when it was created. The later top-level `n` is a different binding that the closure cannot see.
:::

::: q mcq d2 id=hof-04 sec=2 kind=detail
What is the name for the rule that a function uses the bindings in force where it was **defined**, not where it is called?
- [ ] Dynamic scoping
- [x] Static (lexical) scoping
- [ ] Currying
- [ ] The value restriction
- [ ] Eta-expansion
--- explanation
OCaml uses static scoping, which is what makes closures behave predictably. Dynamic scoping, used by some early languages, looks up the most recent binding at run time.
:::

::: q mcq d2 id=hof-05 sec=3
Which expression is the function that subtracts 2 from its argument?
- [ ] `(-) 2`
- [x] `sw (-) 2`, where `let sw f x y = f y x`
- [ ] `(-2)`
- [ ] `sw 2 (-)`
- [ ] `(-) (-2)`
--- explanation
`(-) 2` is `fun y -> 2 - y`. `sw (-) 2` is `fun y -> y - 2`. `(-2)` is just the integer minus two, and `(-) (-2)` is `fun y -> -2 - y`.
:::

::: q mcq d2 id=hof-06 sec=3 kind=detail
The toplevel replies `val ids : '_weak1 list -> '_weak1 list` to `let ids = List.map (fun x -> x)`. Why?
- [ ] There is a type error in the definition
- [x] The right-hand side is an application, not a syntactic value, so the value restriction stops OCaml generalising the type
- [ ] `List.map` only works on one type at a time
- [ ] Anonymous functions always get weak types
- [ ] The identity function has no type
--- explanation
The value restriction generalises only values such as `fun` expressions. Writing `let ids xs = List.map (fun x -> x) xs` (eta-expansion) gives the polymorphic type `'a list -> 'a list`.
:::

::: q mcq d2 id=hof-07 sec=3
What type does OCaml infer for `let uncurry f (x, y) = f x y`?
- [ ] `('a * 'b -> 'c) -> 'a -> 'b -> 'c`
- [x] `('a -> 'b -> 'c) -> 'a * 'b -> 'c`
- [ ] `('a -> 'b -> 'c) -> 'a -> 'b -> 'c`
- [ ] `'a -> 'b -> 'c`
- [ ] `('a * 'b) -> ('a -> 'b -> 'c) -> 'c`
--- explanation
`f` is applied to two arguments in curried style, so it has type `'a -> 'b -> 'c`; the second argument is a pair `'a * 'b`. The first option is the type of `curry`.
:::

::: q mcq d2 id=hof-08 sec=4
With the parameterised `insort` from this lesson, what is `insort (>=) [5; 3; 9; 8]`?
- [ ] `[3; 5; 8; 9]`
- [x] `[9; 8; 5; 3]`
- [ ] `[5; 3; 9; 8]`
- [ ] `[8; 9; 3; 5]`
- [ ] A type error, because `(>=)` is not a function
--- explanation
With `(>=)` as the "less or equal" relation, larger elements count as smaller, so the list is sorted into descending order. Operators in brackets are ordinary functions.
:::

::: q mcq d2 id=hof-09 sec=5
What is `List.map (List.map (fun x -> x + 1)) [[1; 2]; []; [3]]`?
- [ ] `[2; 3; 4]`
- [x] `[[2; 3]; []; [4]]`
- [ ] `[[2; 3]; [1]; [4]]`
- [ ] A type error
- [ ] `[[1; 2; 1]; [1]; [3; 1]]`
--- explanation
The inner `List.map (fun x -> x + 1)` is a partial application that adds one to every element of a list; the outer map applies it to each inner list. The empty list stays empty, and the nesting is kept.
:::

::: q numeric d2 id=hof-10 sec=5 answer=50 tol=0
Using `matprod` from this lesson, the product of `[[1.0; 2.0]; [3.0; 4.0]]` and `[[5.0; 6.0]; [7.0; 8.0]]` is computed. What is the bottom-right entry?
--- explanation
Row 2 of $A$ is $(3, 4)$ and column 2 of $B$ is $(6, 8)$, so the entry is $3 \times 6 + 4 \times 8 = 18 + 32 =$ **50**.
:::

::: q mcq d2 id=hof-11 sec=5 kind=detail
Why does OCaml give Warning 8 for the `dotprod` function in this lesson?
- [ ] Because `*.` is not defined on lists
- [ ] Because the function is not tail recursive
- [x] Because the match on the pair of lists has no case for lists of different lengths, such as `([], _::_)`
- [ ] Because floats cannot be pattern-matched
- [ ] Because `0.0` should be `0`
--- explanation
Only the cases `[], []` and `x :: xs, y :: ys` are covered; vectors of unequal length have no dot product, so that case is deliberately left to raise `Match_failure`.
:::

::: q mcq d1 id=hof-12 sec=6
What is `List.for_all (fun x -> x > 100) []`?
- [x] `true`
- [ ] `false`
- [ ] It raises an exception
- [ ] A type error
- [ ] `[]`
--- explanation
There is no element of the empty list that fails the test, so "every element exceeds 100" is vacuously true. `List.exists` on the empty list is `false`.
:::

::: q mcq d2 id=hof-13 sec=6 kind=detail
The Cambridge notes define a predicate functional `all`. What is it called in OCaml's standard library?
- [ ] `List.all`
- [ ] `List.every`
- [x] `List.for_all`
- [ ] `List.forall_true`
- [ ] `List.check`
--- explanation
The library name is `List.for_all : ('a -> bool) -> 'a list -> bool`, alongside `List.exists` and `List.filter`.
:::

::: q mcq d3 id=hof-14 sec=6
For every list `xs` of integers, which of these is always true?
- [ ] `List.filter (fun x -> x mod 3 = 0) xs` is a sub-list of `List.filter (fun x -> x mod 6 = 0) xs`
- [x] `List.filter (fun x -> x mod 6 = 0) xs` is a sub-list of `List.filter (fun x -> x mod 3 = 0) xs`
- [ ] The two filters always give the same list
- [ ] The two filters never share an element
- [ ] Neither is ever a sub-list of the other
--- explanation
A multiple of 6 is a multiple of 3, so the first predicate implies the second, and whatever the stricter filter keeps the weaker one keeps too. The converse fails for 3, 9, 15 and so on.
:::

::: q numeric d2 id=hof-15 sec=7 answer=-6 tol=0
What is `List.fold_left (-) 0 [1; 2; 3]`?
--- explanation
$((0 - 1) - 2) - 3 =$ **−6**.
:::

::: q numeric d2 id=hof-16 sec=7 answer=2 tol=0
What is `List.fold_right (-) [1; 2; 3] 0`?
--- explanation
$1 - (2 - (3 - 0)) = 1 - (-1) =$ **2**.
:::

::: q mcq d2 id=hof-17 sec=7 kind=detail
Which is the type of `List.fold_right` in OCaml?
- [ ] `('a -> 'b -> 'a) -> 'a -> 'b list -> 'a`
- [x] `('a -> 'b -> 'b) -> 'a list -> 'b -> 'b`
- [ ] `('a -> 'b -> 'b) -> 'b -> 'a list -> 'b`
- [ ] `('b -> 'a -> 'b) -> 'a list -> 'b -> 'b`
- [ ] `('a -> 'a -> 'a) -> 'a list -> 'a`
--- explanation
In `fold_right` the accumulator is the right argument of `f` and comes after the list. The first option is `fold_left`. The third has the right `f` but the wrong argument order.
:::

::: q mcq d2 id=hof-18 sec=7
What does `List.fold_left (fun acc x -> x :: acc) [] [1; 2; 3]` return?
- [ ] `[1; 2; 3]`
- [x] `[3; 2; 1]`
- [ ] `[[3]; [2]; [1]]`
- [ ] `[]`
- [ ] A type error
--- explanation
The first element is consed onto the empty accumulator first, so it ends up last: a left fold with cons reverses. The right fold `List.fold_right (fun x acc -> x :: acc) [1; 2; 3] []` returns `[1; 2; 3]`.
:::

::: q mcq d3 id=hof-19 sec=7 kind=detail
In the OCaml 4.14.1 toplevel used for this lesson, which of these raised `Stack_overflow` on a list of one million integers?
- [ ] `List.fold_left (+) 0`
- [x] `List.fold_right (+)` (with initial value 0)
- [ ] `List.length`
- [ ] `List.rev_map`
- [ ] None of them
--- explanation
`fold_right` keeps one pending addition per element on the stack. `fold_left`, `List.length` and `List.rev_map` are tail recursive; `fold_left` even summed ten million. (In 4.14, `List.map` also overflowed, at 200,000 elements.)
:::

::: q mcq d2 id=hof-20 sec=7 kind=detail
Which change did OCaml 5.1 make to the standard library's list functions?
- [ ] It removed `List.fold_right`
- [x] It made `List.map`, `List.filter`, `@` and about a dozen others tail recursive using tail recursion modulo cons
- [ ] It made all list functions lazy
- [ ] It made `List.fold_right` tail recursive by changing its type
- [ ] It replaced lists by arrays
--- explanation
Tail recursion modulo cons handles functions whose remaining work after the recursive call is building a constructor. `fold_right` applies `f` after the call, so it cannot be transformed this way.
:::

::: q numeric d2 id=hof-21 sec=8 answer=11 tol=0
With `let compose f g x = f (g x)`, `let inc x = x + 1` and `let dbl x = 2 * x`, what is `compose inc dbl 5`?
--- explanation
`compose inc dbl` applies `dbl` first, then `inc`: $2 \times 5 + 1 =$ **11**. In the other order it is 12.
:::

::: q numeric d3 id=hof-22 sec=8 answer=4 tol=0
With `let twice f x = f (f x)` and `let inc x = x + 1`, what is `twice twice inc 0`?
--- explanation
`twice twice inc` is `twice (twice inc)`, which applies `twice inc` (add 2) twice: add 4. So the answer is **4**.
:::

::: q mcq d2 id=hof-23 sec=8
What is `[1; 2; 3; 4; 5] |> List.filter (fun x -> x mod 2 = 1) |> List.map (fun x -> x * x) |> List.fold_left (+) 0`?
- [ ] 15
- [ ] 55
- [x] 35
- [ ] 9
- [ ] `[1; 9; 25]`
--- explanation
Keep the odd numbers 1, 3, 5; square them to 1, 9, 25; sum to 35. 55 is the sum of all the squares and 15 the sum of the numbers; the list is the result before the fold.
:::

::: q mcq d3 id=hof-24 sec=9
Which statement about the law `map f (map g xs) = map (compose f g) xs` is correct?
- [ ] It holds only when `f` and `g` have the same type
- [ ] It must be checked separately for each pair of functions
- [x] It is proved once by structural induction on `xs`, for all `f` and `g`, and relies on the functions having no side effects
- [ ] It is false for the empty list
- [ ] It holds only for tail-recursive `map`
--- explanation
The proof treats `f` and `g` as arbitrary, so one proof covers every use. If `f` and `g` printed or changed memory, the two sides would perform the effects in different orders.
:::

::: q numeric d2 id=hof-25 sec=9 answer=27 tol=0
With `fold_tree f e` from this lesson, what is `fold_tree (fun v l r -> v + l + r) 0 (Br (5, Br (3, Lf, Br (4, Lf, Lf)), Br (8, Br (7, Lf, Lf), Lf)))`?
--- explanation
This fold sums the labels: $5 + 3 + 4 + 8 + 7 =$ **27**.
:::

::: q numeric d2 id=hof-26 sec=7 answer=32 tol=0
Using `horner` from the worked examples, what is `horner 3 [2; -3; 0; 5]`?
--- explanation
$((2 \times 3 - 3) \times 3 + 0) \times 3 + 5 = (3 \times 3) \times 3 + 5 =$ **32**, which equals $2 \cdot 27 - 3 \cdot 9 + 5$.
:::

::: q written d2 id=hof-27 sec=7 marks=4
Without using explicit recursion, write `count : ('a -> bool) -> 'a list -> int`, which returns the number of elements of a list satisfying a predicate, using one fold. State which fold you used and why, and give `count (fun s -> String.length s > 3) ["ocaml"; "is"; "fun"; "really"]`.
--- markscheme
- B1 Uses a fold with initial accumulator 0.
- B1 Combining function adds 1 exactly when the predicate holds, with arguments in the right order for the chosen fold.
- B1 Justifies the choice: `fold_left` is tail recursive (constant stack), and order does not matter for counting.
- B1 Correct value 2.
--- model
```ocaml
let count p xs = List.fold_left (fun n x -> if p x then n + 1 else n) 0 xs
```
The accumulator `n` is the number of elements counted so far; each element adds one if it satisfies `p`. I used `fold_left` because it is tail recursive, so it runs in constant stack space even on long lists, and the order of combination does not affect a count. For the example, "ocaml" and "really" have more than three letters, so the answer is 2.
--- explanation
Saying what the accumulator means is the quickest way to write, and to mark, any fold.
:::

::: q written d3 id=hof-28 sec=9 marks=5
Prove by structural induction that for all functions `f` and lists `xs` and `ys`, `map f (xs @ ys) = map f xs @ map f ys`, where `[] @ ys = ys` and `(x :: xs) @ ys = x :: (xs @ ys)`.
--- markscheme
- B1 Induction on `xs` (with `ys` arbitrary) and the defining equations of `map` stated or used.
- B1 Base case: `map f ([] @ ys) = map f ys = [] @ map f ys = map f [] @ map f ys`.
- M1 Inductive step expands `map f ((x :: xs) @ ys)` to `f x :: map f (xs @ ys)` using the definitions of `@` and `map`.
- M1 Applies the induction hypothesis to get `f x :: (map f xs @ map f ys)`.
- A1 Folds back by the definitions of `@` and `map` to `map f (x :: xs) @ map f ys`, and concludes.
--- model
Induction on `xs`, for arbitrary `f` and `ys`. Base: `map f ([] @ ys) = map f ys = [] @ map f ys = map f [] @ map f ys`, using the definitions of `@` (twice) and `map`. Step: assume `map f (xs @ ys) = map f xs @ map f ys`. Then `map f ((x :: xs) @ ys) = map f (x :: (xs @ ys))` (definition of `@`) `= f x :: map f (xs @ ys)` (definition of `map`) `= f x :: (map f xs @ map f ys)` (hypothesis) `= (f x :: map f xs) @ map f ys` (definition of `@`) `= map f (x :: xs) @ map f ys` (definition of `map`). So the law holds for all `xs`. $\blacksquare$
--- explanation
Induct on the list that `@` recurses on, which is the left one; the right list just comes along.
:::

::: q written d3 id=hof-29 sec=5 marks=5
Write `map_opt : ('a -> 'b) -> 'a option -> 'b option` and `map_tree : ('a -> 'b) -> 'a tree -> 'b tree`, where `'a tree = Lf | Br of 'a * 'a tree * 'a tree`. Then state, with a reason, the value of `count (map_tree f t)` in terms of `count t`.
--- markscheme
- B1 `map_opt` returns `None` for `None` and `Some (f x)` for `Some x`.
- B1 `map_tree` returns `Lf` for `Lf`.
- B1 `map_tree` applies `f` to the label and recurses on both subtrees, keeping them in place.
- B1 States `count (map_tree f t) = count t`.
- B1 Reason: `map_tree` preserves the shape (one `Br` for each `Br`), proved by structural induction with both hypotheses.
--- model
```ocaml
let map_opt f = function
  | None -> None
  | Some x -> Some (f x)

let rec map_tree f = function
  | Lf -> Lf
  | Br (v, t1, t2) -> Br (f v, map_tree f t1, map_tree f t2)
```
`map_opt` is the library's `Option.map`. `count (map_tree f t) = count t` for every `f` and `t`, because `map_tree` builds exactly one `Br` for each `Br` and one `Lf` for each `Lf`, changing only labels. Formally, by structural induction: `count (map_tree f Lf) = count Lf = 0`, and `count (map_tree f (Br (v, t1, t2))) = 1 + count (map_tree f t1) + count (map_tree f t2) = 1 + count t1 + count t2 = count (Br (v, t1, t2))` by the two hypotheses.
--- explanation
A `map` for any datatype changes the contents and keeps the shape; that one idea predicts all of its laws.
:::

::: q mcq d2 id=hof-30 sec=10
An examination question says: "Using `List.fold_left` and no explicit recursion, write a function that returns the largest element of a non-empty list." Which first step best follows the method in this lesson?
- [ ] Write a `let rec` with a base case for `[]`
- [ ] Sort the list with `List.sort` and take the last element
- [x] Decide what the accumulator means (the largest element seen so far), then choose the combining function (`max`) and the initial value (the head of the list)
- [ ] Use `List.fold_right`, because it is always more efficient
- [ ] Start the accumulator at 0
--- explanation
The question forbids explicit recursion, sorting does more work than needed, and `fold_right` is not tail recursive. Starting at 0 is wrong for lists of negative numbers; the head of the list is a safe start, giving `List.fold_left max x xs` for `x :: xs`.
:::
