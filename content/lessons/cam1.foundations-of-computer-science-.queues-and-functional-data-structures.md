---
id: cam1.foundations-of-computer-science-.queues-and-functional-data-structures
title: Queues and functional data structures
version: 1
updated: 2026-12-27
minutes: 115
---
# Objectives
- Explain the difference between depth-first and breadth-first traversal of a tree, and why depth-first search can fail on infinite or very deep search spaces.
- Write breadth-first traversal using list append, and show by counting that it costs $n(n-1)/2$ copying steps on a full tree with $n$ labels.
- Specify a queue as an abstract data type: its operations, their types and the equations they must satisfy, and express the interface as an OCaml signature.
- Implement the efficient functional queue as a pair of lists with the normalisation invariant, and trace its operations exactly.
- Prove that the two-list queue has amortised constant cost per operation, by counting and by a potential argument, and explain when the amortised bound does not apply (real-time deadlines, persistent use).
- Use queues for breadth-first search, compare depth-first, breadth-first and iterative deepening search in time and space, and relate stacks, queues and priority queues to search strategies.
- Explain persistence and structural sharing in functional data structures, and demonstrate sharing with physical equality.

# Prerequisites
- Lists and pattern matching, including the cost of `@` and `List.rev`.
- Complexity and big-O of recursive functions: counting steps and solving simple sums.
- Datatypes and trees: `type 'a tree = Lf | Br of 'a * 'a tree * 'a tree`, preorder traversal, binary search trees.
- Lazy lists and sequences (the previous lesson) helps with the idea of exploring a structure on demand, but is not essential.

# Why queues and functional data structures matter
A **data structure** is a way of organising data so that the operations you need are cheap. In an imperative language you learn arrays, linked lists with pointers you can update, and hash tables that change in place. In a functional language **nothing changes in place**: once a list or tree is built it stays as it is for ever. That might seem to rule out efficient data structures altogether. How can you add an element to the back of a queue without changing the queue?

This lesson answers that question for the most important case, the **queue**, and in doing so introduces three ideas that run through the rest of computer science.

- **Abstract data types.** A queue is defined by what it does (put things in at the back, take them out at the front), not by how it is stored. The user of a queue should not know or care about the representation, and the implementer should be free to change it. OCaml's modules and signatures enforce this separation.
- **Amortised analysis.** The efficient functional queue occasionally does an expensive operation, but these are rare enough that any sequence of $n$ operations costs $O(n)$ in total. Learning to reason about the cost of **sequences** of operations, rather than the worst single one, is essential for understanding real systems, from dynamic arrays in Java and Python to hash table resizing and garbage collectors.
- **Persistence.** Because functional data structures never change, every old version remains valid after an "update". This is both a power (undo for free, safe sharing between threads, backtracking search) and a subtlety (it can break amortised bounds).

The motivating application is **search**. Many problems are solved by exploring a tree of possibilities: the moves in a game, the steps of a puzzle, the routes through a map. The order of exploration matters. Depth-first search is natural to write recursively but can get lost down an infinite branch; breadth-first search finds the shallowest solution but needs a queue, and a naive queue makes it hopelessly slow.

This is Lecture 10, "Queues and search strategies", of Foundations of Computer Science. The syllabus lists depth-first search and its limitations, breadth-first search, implementation with lists, an efficient representation of queues, and the importance of efficient data representation. The recommended reading includes Chris Okasaki's *Purely Functional Data Structures*, the standard text on the subject, whose Chapter 5 analyses exactly this queue. Tripos questions on this lecture typically ask you to implement or trace the two-list queue, analyse its cost, write a breadth-first or iterative deepening search, or compare search strategies.

Pause and predict: a queue is represented as an ordinary OCaml list with the front at the head. What is the cost of adding an element at the back? Of removing the front?

(Adding at the back is `q @ [x]`, which copies the whole list: $O(n)$. Removing the front is pattern matching on `x :: q`: $O(1)$. One operation is cheap and the other is not; the rest of the lesson is about making both cheap.)

# Depth-first and breadth-first traversal
We use the binary tree datatype from the trees lesson:

```ocaml
# type 'a tree = Lf | Br of 'a * 'a tree * 'a tree;;
type 'a tree = Lf | Br of 'a * 'a tree * 'a tree
```

To experiment, here is a function that builds a **full** binary tree of depth `k`, labelling the root `n` and the children of label $m$ with $2m$ and $2m + 1$, so that labels $1$ to $2^k - 1$ appear level by level:

```ocaml
# let rec full k n = if k = 0 then Lf else Br (n, full (k - 1) (2 * n), full (k - 1) (2 * n + 1));;
val full : int -> int -> int tree = <fun>
# let t3 = full 3 1;;
val t3 : int tree =
  Br (1, Br (2, Br (4, Lf, Lf), Br (5, Lf, Lf)),
   Br (3, Br (6, Lf, Lf), Br (7, Lf, Lf)))
```

**Depth-first traversal** visits a node, then the whole of its left subtree, then the whole of its right subtree. This is the **preorder** you met before:

```ocaml
# let rec preorder = function Lf -> [] | Br (v, t, u) -> v :: preorder t @ preorder u;;
val preorder : 'a tree -> 'a list = <fun>
# preorder t3;;
- : int list = [1; 2; 4; 5; 3; 6; 7]
```

It goes as deep as possible before coming back up. **Breadth-first traversal** visits all nodes at depth 0, then all at depth 1, then all at depth 2, and so on: for `t3`, the order 1, 2, 3, 4, 5, 6, 7.

**The pending work is a list of trees.** To see how to program breadth-first traversal, first rewrite depth-first traversal so that it keeps an explicit list of the subtrees still to visit. Visiting `Br (v, t, u)` outputs `v` and then has `t` and `u` to deal with; if we put them at the **front** of the pending list, we finish `t` (and everything below it) before reaching `u`:

```ocaml
# let rec stack_dfs = function
    | [] -> []
    | Lf :: ts -> stack_dfs ts
    | Br (v, t, u) :: ts -> v :: stack_dfs (t :: u :: ts);;
val stack_dfs : 'a tree list -> 'a list = <fun>
# stack_dfs [t3];;
- : int list = [1; 2; 4; 5; 3; 6; 7]
```

The pending list is used as a **stack**: last in, first out. New work goes on top and is done first. That is exactly what the recursion in `preorder` does implicitly, using OCaml's call stack.

Now make one change: put the children at the **back** of the pending list instead of the front. The pending list becomes a **queue**: first in, first out. Nodes are processed in the order in which they were discovered, which is level by level:

```ocaml
# let rec nbreadth = function
    | [] -> []
    | Lf :: ts -> nbreadth ts
    | Br (v, t, u) :: ts -> v :: nbreadth (ts @ [t; u]);;
val nbreadth : 'a tree list -> 'a list = <fun>
# nbreadth [t3];;
- : int list = [1; 2; 3; 4; 5; 6; 7]
```

This is the whole difference between the two searches: **a stack of pending work gives depth-first order, a queue gives breadth-first order.** Step through both on the same tree and watch the pending structure.

::: viz graph algo=bfs start=1 | The tree t3 drawn as a graph. Step through breadth-first search from the root and watch the queue: each visited node's children join the back, so the nodes come out level by level, 1 2 3 4 5 6 7. Before each step, predict which node leaves the queue next. Then compare with the depth-first visualisation in the trees lesson, where a stack gives 1 2 4 5 3 6 7.
1-2
1-3
2-4
2-5
3-6
3-7
:::

**Why depth-first search can fail.** If the tree is finite, both traversals visit every node. But search trees are often **infinite** or astronomically deep: a puzzle in which you can always make another move, or a tree of all strings over an alphabet. Depth-first search commits to the leftmost branch and, if it is infinite, never comes back. Consider the infinite implicit tree in which node $n$ has children $2n$ and $2n + 1$ (the tree `full` would build if it never stopped). Depth-first search from 1 visits $1, 2, 4, 8, 16, \ldots$, powers of 2 for ever, and never reaches 3, let alone 7. Breadth-first search reaches every node at depth $d$ after finitely many steps, because it finishes depth $d - 1$ first. So breadth-first search is **complete**: if a solution exists at finite depth, it finds one, and it finds a **shallowest** one, which is often the best (fewest moves, shortest route). This is the tree version of the fairness issue from the lazy lists lesson: `appendq` on an infinite first sequence is depth-first search in disguise, and `interleave` is a step towards breadth-first.

Pause and predict: in `nbreadth`, when the node labelled 4 in `t3` is visited, what is the pending list `ts` just before it is processed?

(After 1, 2 and 3 have been visited, the queue holds the subtrees rooted at 4, 5, 6, 7 in that order. Processing 4 leaves `ts` = the trees at 5, 6, 7, then appends 4's two leaves.)

# The cost of breadth-first search with append
`nbreadth` gives the right answer, but `ts @ [t; u]` copies the entire pending list every time a node is visited, because `@` copies its first argument. How bad is that?

**Counting exactly.** Take a full binary tree with $n$ labels. It has $n$ `Br` nodes and $n + 1$ leaves `Lf`, $2n + 1$ trees in all, and breadth-first order lists all $n$ `Br` nodes before any leaf (every leaf is at the bottom level). Number the `Br` nodes $1, \ldots, n$ in the order they are processed. Before processing the $i$th one, the queue has received the root plus two children for each of the $i - 1$ earlier `Br` nodes, $2i - 1$ trees in all, and $i - 1$ of those have already been removed (the earlier `Br` nodes). Removing the $i$th leaves $ts$ with

$$(2i - 1) - (i - 1) - 1 = i - 1$$

trees, all of which `@` copies. The total copying is therefore

$$\sum_{i=1}^{n} (i - 1) = 0 + 1 + \cdots + (n - 1) = \frac{n(n-1)}{2}.$$

So breadth-first traversal with append is **quadratic**: $O(n^2)$, against $O(n)$ for depth-first traversal. Counting in OCaml confirms the formula. Instrumenting `nbreadth` to add `List.length ts` to a counter at each `Br` gives 522,753 for the full tree of depth 10 ($n = 1023$) and 8,382,465 for depth 12 ($n = 4095$), which are exactly $1023 \times 1022 / 2$ and $4095 \times 4094 / 2$. Quadrupling $n$ multiplied the work by about 16.

In time: on the machine used to check this lesson, in the bytecode toplevel, breadth-first traversal of the full tree of depth 14 ($n = 16{,}383$) took about 8 seconds with `nbreadth`, and about 0.01 seconds with the queue-based version we are about to build. The course notes report a similar contrast (30 seconds against 0.15 seconds on a depth-12 tree on older hardware). The difference grows without limit as the tree grows: this is the "importance of efficient data representation" that the syllabus refers to. Nothing about the algorithm changed; only the representation of the queue.

::: viz plot x=0:60 y=0:600 | The cost of n queue operations. The steep curve is n(n-1)/2, the copying done by breadth-first search with append; the straight line is 2n, the total work for the two-list queue built below. Slide c to change the constant on the linear cost and notice that for any c, the quadratic eventually overtakes it: at n = 60 the append version has done 1770 steps against 120.
append = x*(x - 1)/2
twolist = c*x
param c = 2 [1, 10]
:::

Pause and predict: on a full tree with 7 labels, how many list cells does `nbreadth` copy in total?

($7 \times 6 / 2 = 21$: the pending lists have lengths 0, 1, 2, 3, 4, 5, 6 at the seven `Br` nodes.)

# Queues as an abstract data type
Before building a better queue, say precisely what a queue **is**, independently of any representation. That is what an **abstract data type** (ADT) does: it names a type and its operations, and states the laws they obey. Here are the operations, with the names used in the course notes:

| Operation | Type | Meaning |
|---|---|---|
| `qempty` | `'a queue` | The empty queue |
| `qnull` | `'a queue -> bool` | Is the queue empty? |
| `enq` | `'a queue -> 'a -> 'a queue` | Add an element at the **rear** |
| `qhd` | `'a queue -> 'a` | The element at the **front** (error if empty) |
| `deq` | `'a queue -> 'a queue` | Remove the front element (error if empty) |

Notice that `enq` and `deq` **return a new queue**; they do not change the old one. That is the functional style.

The meaning can be pinned down by equations relating the operations, in the style of **algebraic specification**. For all queues `q` and elements `x`:

- `qnull qempty = true` and `qnull (enq q x) = false`;
- `qhd (enq q x) = x` if `qnull q`, and `qhd (enq q x) = qhd q` otherwise;
- `deq (enq q x) = qempty` if `qnull q`, and `deq (enq q x) = enq (deq q) x` otherwise.

Every queue is built from `qempty` by `enq`, so these equations determine the result of every operation, and any implementation satisfying them **is** a queue. The last equation is the interesting one: removing the front from a non-empty queue with `x` at the back is the same as removing the front first and then adding `x`. These laws say "first in, first out" without mentioning lists at all.

**Signatures enforce abstraction.** OCaml lets you write the interface as a **module type** (a signature), in which the type is **abstract**: its definition is hidden.

```ocaml
# module type QUEUE = sig
    type 'a t
    exception Empty
    val empty : 'a t
    val is_empty : 'a t -> bool
    val enq : 'a t -> 'a -> 'a t
    val deq : 'a t -> 'a t
    val hd : 'a t -> 'a
  end;;
module type QUEUE =
  sig
    type 'a t
    exception Empty
    val empty : 'a t
    val is_empty : 'a t -> bool
    val enq : 'a t -> 'a -> 'a t
    val deq : 'a t -> 'a t
    val hd : 'a t -> 'a
  end
```

Any module that provides these with the right types can be **sealed** with this signature, written `module M : QUEUE = struct ... end`. Code outside `M` can then use only `M.empty`, `M.enq` and so on; it cannot look inside an `'a M.t` or build one by hand. The benefits are the ones that make large programs possible: the implementer can change the representation without breaking any client, and can rely on **invariants** (properties of the representation, as we will need shortly) that clients cannot violate. We will build the efficient queue first with plain functions, as the course notes do, and seal it in a module at the end of the next section.

**Simple representations and their costs.** A queue as a single list, front first: `qhd` and `deq` are $O(1)$, but `enq q x = q @ [x]` is $O(n)$. A single list rear first: `enq` is $O(1)$ (cons), but `qhd` and `deq` must walk to the end, $O(n)$. Either way, $n$ operations can cost $O(n^2)$. We want both to be cheap.

Pause and predict: using only the equations, simplify `qhd (deq (enq (enq (enq qempty 1) 2) 3))`.

(`deq (enq (enq (enq qempty 1) 2) 3) = enq (deq (enq (enq qempty 1) 2)) 3 = enq (enq (deq (enq qempty 1)) 2) 3 = enq (enq qempty 2) 3`. Its head is `qhd (enq qempty 2) = 2`.)

# Efficient functional queues: two lists
**The idea.** Keep the queue in **two** lists: a **front** list, in order, from which elements are removed, and a **rear** list, in **reverse** order, to which elements are added. Adding at the back is then a cons onto the rear list, $O(1)$. Removing from the front is pattern matching on the front list, $O(1)$. When the front list runs out, reverse the rear list to become the new front. The queue containing $1, 2, 3, 4, 5$ (front to back) might be stored as front `[1; 2]` and rear `[5; 4; 3]`.

**The abstraction function.** The pair `Q (front, rear)` represents the queue

$$\texttt{front @ List.rev rear}.$$

Many different pairs represent the same queue: `Q ([1; 2; 3], [])`, `Q ([1], [3; 2])` and `Q ([], [3; 2; 1])` all represent 1, 2, 3.

**The invariant.** To make `qhd` and `qnull` simple, we insist that **if the front list is empty, then so is the rear list**. Then the front element, if there is one, is always at the head of the front list, and the queue is empty exactly when the front list is. The function `norm` restores the invariant after each operation:

```ocaml
# type 'a queue = Q of 'a list * 'a list;;
type 'a queue = Q of 'a list * 'a list
# exception Empty;;
exception Empty
# let norm = function
    | Q ([], tls) -> Q (List.rev tls, [])
    | q -> q;;
val norm : 'a queue -> 'a queue = <fun>
# let qempty = Q ([], []);;
val qempty : 'a queue = Q ([], [])
# let qnull = function Q ([], []) -> true | _ -> false;;
val qnull : 'a queue -> bool = <fun>
# let enq (Q (hds, tls)) x = norm (Q (hds, x :: tls));;
val enq : 'a queue -> 'a -> 'a queue = <fun>
# let deq = function
    | Q (_ :: hds, tls) -> norm (Q (hds, tls))
    | _ -> raise Empty;;
val deq : 'a queue -> 'a queue = <fun>
# let qhd = function
    | Q (x :: _, _) -> x
    | _ -> raise Empty;;
val qhd : 'a queue -> 'a = <fun>
```

Read each function against the invariant.

- `enq` conses `x` onto the rear. If the front was non-empty, `norm` does nothing. If the front was empty, the invariant says the rear was too, so the queue was empty; `norm` turns `Q ([], [x])` into `Q ([x], [])`, a reversal of a one-element list.
- `deq` drops the head of the front list. If the front list is now empty, `norm` reverses the whole rear list into the front. This is the only expensive step.
- `qhd` and `qnull` look only at the front list, which is correct **because of the invariant**: if the front is empty, the whole queue is.

Here is a trace. The toplevel shows the actual pairs.

```ocaml
# let q1 = enq (enq (enq qempty 1) 2) 3;;
val q1 : int queue = Q ([1], [3; 2])
# let q2 = deq q1;;
val q2 : int queue = Q ([2; 3], [])
# let q3 = enq q2 4;;
val q3 : int queue = Q ([2; 3], [4])
# let q4 = deq q3;;
val q4 : int queue = Q ([3], [4])
# let q5 = deq q4;;
val q5 : int queue = Q ([4], [])
# qhd q5;;
- : int = 4
```

::: viz steps | The two-list queue in action, one operation per step. Press Next and, before each reveal, predict the new front and rear lists. Watch for the two moments when the front list empties and `norm` reverses the rear: that reversal is the only work that is not constant.
**Start:** `qempty = Q ([], [])`.
`enq qempty 1`: cons onto the rear gives `Q ([], [1])`; the front is empty, so `norm` reverses: `Q ([1], [])`.
--- step
`enq _ 2` gives `Q ([1], [2])`. The front is non-empty, so `norm` does nothing. Then `enq _ 3` gives `q1 = Q ([1], [3; 2])`. The queue is $1, 2, 3$: front `[1]` followed by the reverse of `[3; 2]`.
--- step
`q2 = deq q1`: drop 1, leaving `Q ([], [3; 2])`. The front is empty, so `norm` reverses the rear: `Q ([2; 3], [])`. This step did work proportional to the rear's length, 2.
--- step
`q3 = enq q2 4 = Q ([2; 3], [4])`, then `q4 = deq q3 = Q ([3], [4])`. Both constant time.
--- step
`q5 = deq q4`: drop 3, leaving `Q ([], [4])`, which `norm` reverses to `Q ([4], [])`. Now `qhd q5 = 4`, the element added last, because it is the only one left.
:::

**Breadth-first search with the queue.** Replace the list in `nbreadth` by the queue:

```ocaml
# let rec breadth q =
    if qnull q then []
    else match qhd q with
      | Lf -> breadth (deq q)
      | Br (v, t, u) -> v :: breadth (enq (enq (deq q) t) u);;
val breadth : 'a tree queue -> 'a list = <fun>
# breadth (enq qempty t3);;
- : int list = [1; 2; 3; 4; 5; 6; 7]
```

Same output, but now each tree is added to the queue once and moved from the rear list to the front list at most once. Counting every cons made by `enq` and every cell reversed by `norm` on the full tree of depth 12 gives exactly 16,382: there are $2 \times 4095 + 1 = 8191$ trees, each consed onto the rear once and reversed once, $2 \times 8191 = 16{,}382$. Compare 8,382,465 for `nbreadth`.

**Sealing it.** As a module with the signature from the previous section, the same code reads:

```ocaml
# module BQ : QUEUE = struct
    type 'a t = 'a list * 'a list
    exception Empty
    let empty = ([], [])
    let is_empty = function ([], []) -> true | _ -> false
    let norm = function ([], r) -> (List.rev r, []) | q -> q
    let enq (f, r) x = norm (f, x :: r)
    let deq = function (_ :: f, r) -> norm (f, r) | ([], _) -> raise Empty
    let hd = function (x :: _, _) -> x | ([], _) -> raise Empty
  end;;
module BQ : QUEUE
# let q = BQ.enq (BQ.enq BQ.empty "a") "b";;
val q : string BQ.t = <abstr>
# BQ.hd (BQ.deq q);;
- : string = "b"
```

The toplevel shows the queue as `<abstr>`: outside the module nobody can see, or break, the pair. In particular, no client can build `([], [x])`, which would violate the invariant and make `is_empty` and `hd` wrong. `norm` is not in the signature, so it is private. This is the practical value of abstraction: **the invariant is protected by the type system.**

Pause and predict: what pair represents `enq (deq (enq (enq qempty 'x') 'y')) 'z'`?

(`enq qempty 'x' = Q (['x'], [])`; `enq _ 'y' = Q (['x'], ['y'])`; `deq` gives `Q ([], ['y'])`, normalised to `Q (['y'], [])`; `enq _ 'z' = Q (['y'], ['z'])`. The queue is y, z.)

# Amortised analysis
A single `deq` can be expensive: if the rear list holds $m$ elements when the front empties, `norm` reverses all $m$ of them. So the **worst case** of one operation is $O(n)$, no better than the naive queue. Yet the depth-12 experiment did only two units of work per element. The explanation is that expensive operations are **rare**, and each one is "paid for" by the cheap operations before it. **Amortised analysis** makes this precise: instead of bounding each operation separately, it bounds the total cost of any **sequence** of operations.

**Cost model.** Count one unit for each list cell created: `enq` creates one cell (the cons), and reversing a list of length $m$ creates $m$ cells. Pattern matching costs nothing extra. (Any reasonable cost model gives the same big-O answer.)

**First proof: follow each element.** Consider any sequence of operations starting from `qempty`, in which each operation is applied to the queue produced by the previous one. Each element enters the queue by `enq`, which costs one unit, onto the rear list. Afterwards it can move from the rear list to the front list at most **once**, during a reversal, costing one more unit; once in the front list it never goes back. Removing it costs nothing extra. So every element costs at most 2 units in total, and a sequence containing $e$ enqueues costs at most $2e \le 2n$ units, where $n$ is the number of operations. Hence the **amortised cost per operation is $O(1)$**, in fact at most 2 units. This matches the experiment exactly: 8191 enqueues, 16,382 units.

**Second proof: a potential function.** The **potential method** gives a proof that works one operation at a time, and is the standard technique for harder structures. Define the **potential** of a queue as the length of its rear list:

$$\Phi(\texttt{Q (f, r)}) = |r|.$$

Think of it as money saved in a bank: each element in the rear list carries one unit, saved for the day it is reversed. Define the **amortised cost** of an operation as its actual cost plus the change in potential, $a = c + \Delta\Phi$. Now check each case.

- `enq` when the front is non-empty: actual cost 1, the rear grows by one, $\Delta\Phi = +1$, amortised cost 2.
- `enq` when the queue is empty: actual cost 2 (one cons, then reversing a one-element list), the rear ends empty, $\Delta\Phi = 0$, amortised cost 2.
- `deq` when the front has at least two elements: actual cost 0, $\Delta\Phi = 0$, amortised cost 0.
- `deq` when the front has one element and the rear has $m$: actual cost $m$ (the reversal), the rear goes from $m$ to 0, $\Delta\Phi = -m$, amortised cost 0.

So every operation has amortised cost at most 2. Summing over a sequence of $n$ operations, the changes in potential **telescope**:

$$\sum_{i=1}^{n} c_i = \sum_{i=1}^{n} (a_i - \Delta\Phi_i) = \sum_{i=1}^{n} a_i - (\Phi_n - \Phi_0) \le 2n - \Phi_n + \Phi_0 \le 2n,$$

because the queue starts empty ($\Phi_0 = 0$) and the potential is never negative ($\Phi_n \ge 0$). The two conditions, starting at zero and never going negative, are what make a potential function valid: they guarantee that the "savings" are never overdrawn. A random experiment agrees: over 200 random sequences of 1000 operations, the worst average cost per operation was 1.078 units, comfortably within 2.

**What amortised bounds do not promise.** There are two important limitations, and examiners like both.

1. **No bound on a single operation.** An individual `deq` can take $O(n)$ time. In a **real-time** system with a deadline on every operation (an audio buffer, a controller), an occasional long pause is unacceptable even if the average is excellent. The course notes make exactly this point. Okasaki's book shows how to build functional queues with $O(1)$ **worst-case** time (real-time queues) by doing the reversal a little at a time, using lazy evaluation.
2. **Persistence can break the argument.** The proof assumed each operation is applied to the **latest** version of the queue. In a functional language you can keep an old version and use it again. Take a queue `qbig` whose front list holds one element and whose rear list holds 1000. Each `deq qbig` reverses those 1000 elements, and nothing is saved, because `qbig` itself is unchanged; the next `deq qbig` does it all again. In OCaml, 100 calls of `deq qbig` cost 100,000 units, not 200. The "savings" in the rear list were spent many times over. The bound holds for **single-threaded** use, which is how breadth-first search uses the queue. Okasaki shows that combining the two-list idea with **lazy evaluation and memoisation** (the `Lazy` module from the previous lesson) restores amortised bounds even under persistent use, because a reversal, once performed, is shared by every version.

Amortised analysis appears everywhere. A Java `ArrayList` or Python `list` doubles its storage when full: one append occasionally copies everything, but $n$ appends cost $O(n)$. The same potential argument proves it.

Pause and predict: starting from `qempty`, perform 10 `enq`s and then 10 `deq`s. What is the total cost in the cost model above?

(The first `enq` costs 2; each of the other nine costs 1, leaving front `[1]` and a rear of 9 elements. The first `deq` reverses 9 cells; the other nine cost 0. Total $2 + 9 + 9 = 20 = 2 \times 10$, exactly two per element.)

# Breadth-first search, iterative deepening and the search methods
**Searching rather than traversing.** A search looks for a node satisfying a test, and usually works on an **implicit** tree: a function that produces the children of a node, so that the tree never has to be built (and may be infinite). Here node $n$ has children $2n$ and $2n + 1$, and we search for the first node satisfying `p`, breadth first:

```ocaml
# let rec bfs_find p q =
    let n = qhd q in
    if p n then n else bfs_find p (enq (enq (deq q) (2 * n)) (2 * n + 1));;
val bfs_find : (int -> bool) -> int queue -> int = <fun>
# bfs_find (fun n -> n = 7) (enq qempty 1);;
- : int = 7
# bfs_find (fun n -> n mod 7 = 0 && n mod 5 = 0) (enq qempty 1);;
- : int = 35
```

In this numbering the breadth-first order is just $1, 2, 3, \ldots$, so breadth-first search finds the smallest label satisfying `p`. Depth-first search from 1 would wander down $1, 2, 4, 8, \ldots$ and never return a multiple of 35 or reach 7.

**The price of breadth-first search is space.** If every node has $b$ children (the **branching factor**) and the shallowest solution is at depth $d$, breadth-first search visits up to

$$1 + b + b^2 + \cdots + b^d = \frac{b^{d+1} - 1}{b - 1} = O(b^d)$$

nodes, and when it reaches depth $d$ the queue holds a whole level, about $b^d$ nodes. For $b = 10$ and $d = 10$, that is ten billion nodes in memory. Depth-first search, by contrast, stores only the current path and the pending siblings along it: $O(bd)$ space, or $O(d)$ if children are generated one at a time. But depth-first search is incomplete.

**Iterative deepening** combines the two. Run a depth-first search that refuses to go below depth $k$, for $k = 0, 1, 2, \ldots$ in turn, until a solution is found:

```ocaml
# let rec find_lim p k n =
    if p n then Some n
    else if k = 0 then None
    else match find_lim p (k - 1) (2 * n) with
      | Some x -> Some x
      | None -> find_lim p (k - 1) (2 * n + 1);;
val find_lim : (int -> bool) -> int -> int -> int option = <fun>
# let rec iter_deep p k =
    match find_lim p k 1 with
    | Some x -> (k, x)
    | None -> iter_deep p (k + 1);;
val iter_deep : (int -> bool) -> int -> int * int = <fun>
# iter_deep (fun n -> n = 7) 0;;
- : int * int = (2, 7)
# iter_deep (fun n -> n mod 7 = 0 && n mod 5 = 0) 0;;
- : int * int = (5, 35)
```

7 is found on round $k = 2$ (it is at depth 2), and 35, whose depth is 5 (it lies between $2^5 = 32$ and $2^6 - 1 = 63$), on round 5. Each round is a depth-first search, so the space needed is only $O(d)$, and because each round is bounded, the search cannot get lost down an infinite branch: it is complete, and finds a shallowest solution, like breadth-first search.

**But doesn't it repeat work?** Yes: round $k$ revisits everything that rounds $0, \ldots, k-1$ visited. Surprisingly, this costs little. With branching factor $b$, round $k$ visits $N(k) = (b^{k+1} - 1)/(b - 1)$ nodes. The deepest round dominates, because each level has $b$ times as many nodes as the one above. Summing,

$$\sum_{k=0}^{d} N(k) = \sum_{k=0}^{d} \frac{b^{k+1} - 1}{b - 1} \approx \frac{b}{b - 1} N(d),$$

since $\sum_{k \le d} b^{k+1} = b^{d+1} (1 + 1/b + 1/b^2 + \cdots) \approx b^{d+1} \cdot \frac{b}{b-1}$. So iterative deepening does about $b/(b-1)$ times the work of breadth-first search, the factor quoted in the course notes. For $b = 10$, $d = 5$: breadth-first visits 111,111 nodes and iterative deepening 123,456, a factor of 1.11. For $b = 2$, $d = 10$: 2047 against 4083, a factor of about 2. Iterative deepening is the method of choice when the tree is large and the branching factor is not tiny; when $b$ is close to 1 the repeated work is significant (a course-notes exercise asks what to do then).

**Stacks, queues and priority queues.** The three classic search methods differ only in the data structure that holds pending nodes:

| Method | Pending nodes kept in | Complete? | Space | Finds |
|---|---|---|---|---|
| Depth-first | a **stack** (last in, first out) | No, on infinite trees | $O(bd)$ | some solution |
| Breadth-first | a **queue** (first in, first out) | Yes | $O(b^d)$ | a shallowest solution |
| Iterative deepening | a stack, depth-bounded, repeated | Yes | $O(bd)$ | a shallowest solution |
| Best-first | a **priority queue** (smallest estimated cost first) | Depends on the estimate | up to $O(b^d)$ | a solution judged best by the estimate |

A **stack** is just a list in a functional language: `push x s = x :: s`, `top` is the head, `pop` the tail, all $O(1)$. That is why depth-first search is so easy to write with recursion: the call stack is a stack. Best-first search, which leads to Dijkstra's algorithm and A* search, needs a priority queue, typically a heap, which Part IA Algorithms treats in detail.

Pause and predict: in the implicit tree, at what depth is node 100, and on which round does `iter_deep (fun n -> n = 100) 0` succeed?

(Depth $d$ holds labels $2^d$ to $2^{d+1} - 1$, and $64 \le 100 \le 127$, so depth 6: round 6.)

# Persistence and sharing
Every data structure in this lesson is **persistent**: an operation produces a new version and leaves the old one intact and usable. In the trace earlier, `q2`, `q3`, `q4` and `q5` are all still valid queues after later operations. Imperative data structures are usually **ephemeral**: an update destroys the old version.

**Persistence is cheap because of sharing.** Persistence does not mean copying everything. When `enq q2 4` builds `q3`, it conses 4 onto `q2`'s rear list and pairs the result with `q2`'s front list, **the same list in memory**, not a copy. OCaml's **physical equality** `==` (which asks whether two values are the same object, not merely equal) confirms it:

```ocaml
# let q2 = deq (enq (enq (enq qempty 1) 2) 3);;
val q2 : int queue = Q ([2; 3], [])
# let q3 = enq q2 4;;
val q3 : int queue = Q ([2; 3], [4])
# (match q2, q3 with Q (f2, _), Q (f3, _) -> f2 == f3);;
- : bool = true
```

Sharing is safe precisely because nothing is ever modified: if `q2`'s front list could be changed in place, changing it would silently change `q3` too. Immutability turns sharing from a source of bugs into a free optimisation.

::: viz svg | Structural sharing between two versions of a queue. q2 and q3 both point to the same front list [2; 3]; q3 adds only one new cell, holding 4, for its rear list. Nothing was copied, and q2 is still a perfectly good queue. Notice which cells could be garbage collected if q2 were dropped: none, because q3 still uses them.
<svg viewBox="0 0 560 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="14" fill="none" stroke="currentColor">
<text x="20" y="40" fill="currentColor" stroke="none">q2 = Q (</text>
<rect x="90" y="22" width="60" height="28"/><line x1="120" y1="22" x2="120" y2="50"/>
<text x="98" y="41" fill="currentColor" stroke="none">f</text><text x="128" y="41" fill="currentColor" stroke="none">r</text>
<text x="20" y="160" fill="currentColor" stroke="none">q3 = Q (</text>
<rect x="90" y="142" width="60" height="28"/><line x1="120" y1="142" x2="120" y2="170"/>
<text x="98" y="161" fill="currentColor" stroke="none">f</text><text x="128" y="161" fill="currentColor" stroke="none">r</text>
<rect x="260" y="82" width="60" height="28"/><line x1="290" y1="82" x2="290" y2="110"/>
<text x="270" y="101" fill="currentColor" stroke="none">2</text>
<rect x="360" y="82" width="60" height="28"/><line x1="390" y1="82" x2="390" y2="110"/>
<text x="370" y="101" fill="currentColor" stroke="none">3</text>
<text x="440" y="101" fill="currentColor" stroke="none">[]</text>
<line x1="305" y1="96" x2="354" y2="96"/><polygon points="354,91 360,96 354,101" fill="currentColor"/>
<line x1="405" y1="96" x2="434" y2="96"/>
<line x1="105" y1="50" x2="255" y2="90"/><polygon points="250,85 258,92 249,94" fill="currentColor"/>
<line x1="105" y1="142" x2="255" y2="106"/><polygon points="249,102 258,104 251,111" fill="currentColor"/>
<text x="150" y="40" fill="currentColor" stroke="none">)   r = []</text>
<rect x="260" y="150" width="60" height="28"/><line x1="290" y1="150" x2="290" y2="178"/>
<text x="270" y="169" fill="currentColor" stroke="none">4</text><text x="330" y="169" fill="currentColor" stroke="none">[]   (new cell)</text>
<line x1="135" y1="166" x2="254" y2="164"/><polygon points="254,159 260,164 254,169" fill="currentColor"/>
<text x="230" y="70" fill="currentColor" stroke="none" font-size="12">shared front list, built once</text>
</svg>
:::

**Path copying in trees.** The same principle makes functional trees efficient. Inserting into a binary search tree copies only the nodes on the path from the root to the insertion point; every subtree off that path is shared with the old tree:

```ocaml
# let left = function Lf -> Lf | Br (_, l, _) -> l;;
val left : 'a tree -> 'a tree = <fun>
# let right = function Lf -> Lf | Br (_, _, r) -> r;;
val right : 'a tree -> 'a tree = <fun>
# let rec insert x = function
    | Lf -> Br (x, Lf, Lf)
    | Br (v, l, r) as t ->
        if x < v then Br (v, insert x l, r)
        else if x > v then Br (v, l, insert x r)
        else t;;
val insert : 'a -> 'a tree -> 'a tree = <fun>
# let t1 = List.fold_left (fun t x -> insert x t) Lf [50; 30; 70; 20; 40; 60; 80];;
val t1 : int tree =
  Br (50, Br (30, Br (20, Lf, Lf), Br (40, Lf, Lf)),
   Br (70, Br (60, Lf, Lf), Br (80, Lf, Lf)))
# let t2 = insert 65 t1;;
val t2 : int tree =
  Br (50, Br (30, Br (20, Lf, Lf), Br (40, Lf, Lf)),
   Br (70, Br (60, Lf, Br (65, Lf, Lf)), Br (80, Lf, Lf)))
# left t1 == left t2;;
- : bool = true
# right t1 == right t2;;
- : bool = false
# right (right t1) == right (right t2);;
- : bool = true
```

Inserting 65 creates four new nodes (copies of 50, 70 and 60 along the path, plus the new 65) and shares the rest: the whole subtree under 30, and the subtree under 80. In a balanced tree of $n$ nodes the path has length $O(\log n)$, so each insertion costs $O(\log n)$ time **and** $O(\log n)$ new memory, while keeping the old version intact. This is how persistent maps and sets in OCaml's `Map` and `Set` modules work, and how version-control systems such as Git store successive snapshots of a directory tree.

**When persistence is worth having.** Persistence makes backtracking trivial (keep the old state and return to it), makes **undo** free, and makes data safe to share between threads with no locking, since nobody can change it. Its costs are some extra allocation (work for the garbage collector) and, as the amortisation section showed, the need for care when an analysis assumes single-threaded use. OCaml also offers imperative structures when you want them: the standard library's `Queue` module is a mutable queue in which `Queue.add` changes the queue in place. The final lecture of the course, on imperative features and references, explains how.

Pause and predict: in a balanced binary search tree with 1023 nodes (depth 10), roughly how many nodes does a persistent insertion create, and how many are shared with the old version?

(About 10 new nodes, one per level on the path, plus the new node itself: about 11 new nodes, while the other 1013 or so are shared.)

# How this is examined
Tripos questions on this lecture mix programming, tracing and analysis. Here is a method for each common kind.

- *Implement the two-list queue.* Write the type, state the abstraction function (`front @ List.rev rear`) and the invariant (front empty implies rear empty), then `norm`, `enq`, `deq`, `qhd`, `qnull`. Say which functions rely on the invariant (`qhd`, `qnull`) and which restore it (`norm`, called by `enq` and `deq`).
- *Trace operations.* Write the pair after every operation, applying `norm` explicitly. Most errors come from forgetting that `enq` on an empty queue also normalises, or from reversing the rear in the wrong direction.
- *Analyse cost.* Give the worst case of a single operation ($O(n)$ for `deq`), then the amortised cost ($O(1)$) with a proof: either "each element is consed once and reversed at most once", or the potential $\Phi = |\text{rear}|$ with the four cases and the telescoping sum. State the single-threaded assumption.
- *Breadth-first versus depth-first.* Use the stack-or-queue observation, and give completeness and space: breadth-first is complete with $O(b^d)$ space; depth-first uses $O(bd)$ space but can fail on infinite trees; iterative deepening gets both, at a time factor of about $b/(b-1)$.
- *Cost of naive breadth-first search.* Count the lengths of the lists copied by `@`; on a full tree they are $0, 1, \ldots, n - 1$, total $n(n-1)/2$.
- *Specification.* Write the algebraic equations for the ADT and use them to simplify an expression without reference to the representation.

Pause and predict: an examiner writes "`deq` is $O(1)$". Is that correct for the two-list queue?

(Only in the amortised sense, for single-threaded use. A single `deq` can cost $O(n)$, and repeated `deq` on one persistent version can cost $O(n)$ every time.)

# Worked examples
::: example d1 | Tracing a two-list queue
Starting from `qempty`, perform `enq 'a'`, `enq 'b'`, `deq`, `enq 'c'`, `enq 'd'`, `deq`, `deq`. Give the pair after each operation and the element at the front at the end.
--- solution
Apply `norm` after each operation.

1. `enq qempty 'a'`: `Q ([], ['a'])` normalises to `Q (['a'], [])`.
2. `enq _ 'b'`: `Q (['a'], ['b'])`; the front is non-empty, so no change.
3. `deq`: drop `'a'` to get `Q ([], ['b'])`, which normalises to `Q (['b'], [])`.
4. `enq _ 'c'`: `Q (['b'], ['c'])`.
5. `enq _ 'd'`: `Q (['b'], ['d'; 'c'])`. The rear is in reverse order: `'d'` is newest.
6. `deq`: drop `'b'` to get `Q ([], ['d'; 'c'])`, which normalises to `Q (['c'; 'd'], [])`. This is the expensive step, reversing two cells.
7. `deq`: drop `'c'` to get `Q (['d'], [])`.

The front element is `'d'`. Check with the abstraction function: `['d'] @ List.rev [] = ['d']`, and indeed 'a', 'b' and 'c' have left in the order they arrived. The OCaml toplevel gives exactly these seven pairs.
:::

::: example d2 | The exact cost of breadth-first search with append
Show that `nbreadth [full k 1]` copies $n(n-1)/2$ list cells, where $n = 2^k - 1$, and evaluate it for $k = 3$ and $k = 12$.
--- solution
In `nbreadth`, the cost is in `ts @ [t; u]`, which copies `ts`, at each `Br` node. In a full tree all $n$ `Br` nodes precede all $n + 1$ leaves in breadth-first order. When the $i$th `Br` node reaches the front of the queue, the queue has received $1 + 2(i - 1) = 2i - 1$ trees (the root plus two children for each earlier `Br`), and $i - 1$ have been removed. Taking off the $i$th node itself leaves $ts$ of length $(2i - 1) - (i - 1) - 1 = i - 1$.

Total copying: $\sum_{i=1}^{n} (i - 1) = \frac{n(n-1)}{2}$.

For $k = 3$, $n = 7$: $7 \times 6/2 = 21$. For $k = 12$, $n = 4095$: $4095 \times 4094/2 = 8{,}382{,}465$, which is exactly the count an instrumented `nbreadth` reports. The queue version does $2(2n + 1) = 16{,}382$ units on the same tree, about 500 times less, and the ratio grows linearly with $n$.
:::

::: example d2 | Amortised cost by the potential method
Using $\Phi(\texttt{Q (f, r)}) = |r|$ and the cost model "one unit per list cell created", find the actual and amortised cost of each operation in the sequence: `enq 1`, `enq 2`, `enq 3`, `enq 4`, `deq`, `deq`, starting from `qempty`. Check that the total actual cost is at most twice the number of operations.
--- solution
| Operation | Pair afterwards | Actual $c$ | $\Phi$ after | $\Delta\Phi$ | Amortised $c + \Delta\Phi$ |
|---|---|---|---|---|---|
| `enq 1` | `Q ([1], [])` | 2 (cons, reverse of 1) | 0 | 0 | 2 |
| `enq 2` | `Q ([1], [2])` | 1 | 1 | +1 | 2 |
| `enq 3` | `Q ([1], [3; 2])` | 1 | 2 | +1 | 2 |
| `enq 4` | `Q ([1], [4; 3; 2])` | 1 | 3 | +1 | 2 |
| `deq` | `Q ([2; 3; 4], [])` | 3 (reverse of 3) | 0 | $-3$ | 0 |
| `deq` | `Q ([3; 4], [])` | 0 | 0 | 0 | 0 |

Total actual cost $2 + 1 + 1 + 1 + 3 + 0 = 8$; total amortised cost $2 + 2 + 2 + 2 + 0 + 0 = 8$, equal because $\Phi$ starts and ends at 0. With 6 operations, $8 \le 2 \times 6 = 12$. The expensive `deq` (actual cost 3) was paid for by the three units saved by the three preceding `enq`s.
:::

::: example d2 | Iterative deepening against breadth-first search
A search tree has branching factor $b = 10$ and the shallowest solution is at depth 5. In the worst case (the solution is the last node examined at its depth), how many node visits do breadth-first search and iterative deepening make? What is the ratio, and how does it compare with $b/(b-1)$? How much memory does each need?
--- solution
Breadth-first search visits every node to depth 5: $1 + 10 + 100 + 1000 + 10^4 + 10^5 = 111{,}111$.

Iterative deepening's round $k$ visits all nodes to depth $k$: $N(0) = 1$, $N(1) = 11$, $N(2) = 111$, $N(3) = 1111$, $N(4) = 11{,}111$, $N(5) = 111{,}111$. Total: $1 + 11 + 111 + 1111 + 11{,}111 + 111{,}111 = 123{,}456$.

Ratio $123{,}456 / 111{,}111 \approx 1.111$, which agrees with $b/(b-1) = 10/9 \approx 1.111$.

Memory: breadth-first search's queue holds up to a whole level, about $10^5$ nodes. Iterative deepening holds one path with the pending siblings, at most about $bd = 50$ nodes. So iterative deepening costs 11% more time and uses about two thousand times less memory.
:::

::: example d3 | Proving enq correct
Let $\mathrm{abs}(\texttt{Q (f, r)}) = \texttt{f @ List.rev r}$. Prove that for every queue `q` satisfying the invariant and every `x`, $\mathrm{abs}(\texttt{enq q x}) = \mathrm{abs}(\texttt{q}) \mathbin{@} \texttt{[x]}$, and that `enq q x` satisfies the invariant.
--- solution
First a lemma: `norm` preserves the abstraction, $\mathrm{abs}(\texttt{norm q}) = \mathrm{abs}(\texttt{q})$ for **every** pair. If `q = Q ([], r)`, then `norm q = Q (List.rev r, [])` and $\mathrm{abs} = \texttt{List.rev r @ []} = \texttt{List.rev r} = \texttt{[] @ List.rev r}$. Otherwise `norm q = q`. Also, `norm` always establishes the invariant: in the first case the rear becomes `[]`; in the second the front is non-empty.

Now let `q = Q (f, r)`. Then `enq q x = norm (Q (f, x :: r))`, so
$$\mathrm{abs}(\texttt{enq q x}) = \mathrm{abs}(\texttt{Q (f, x :: r)}) = \texttt{f @ List.rev (x :: r)} = \texttt{f @ (List.rev r @ [x])} = \texttt{(f @ List.rev r) @ [x]},$$
using the lemma, the fact `List.rev (x :: r) = List.rev r @ [x]` and the associativity of `@` (both proved by induction in the lists lesson). The last expression is $\mathrm{abs}(\texttt{q}) \mathbin{@} \texttt{[x]}$. The invariant holds because the result is produced by `norm`. $\blacksquare$

The same method proves `deq` correct: for non-empty `q`, $\mathrm{abs}(\texttt{deq q})$ is the tail of $\mathrm{abs}(\texttt{q})$, which needs the invariant (to know that the front of a non-empty queue is non-empty).
:::

::: stretch | Breadth-first numbering
Write `bfnum : 'a tree -> int tree`, which returns a tree of the **same shape** in which the labels are replaced by $1, 2, 3, \ldots$ in breadth-first order. For example, the tree with root a, left child b (which has only a right child d) and right child c (with children e and f) must become root 1, children 2 and 3, and then 4 (under 2), 5 and 6 (under 3). Your function should run in time linear in the size of the tree. (Okasaki has written that many good functional programmers find this problem surprisingly hard. Why is it harder than breadth-first traversal?)
--- solution
Traversal only has to **output** labels in breadth-first order; numbering has to put the numbers back **into the shape**, and the shape is naturally rebuilt depth first. The trick is to work level by level. Given the list of trees at one level, left to right, and the first number $i$ to use:

1. count the `Br` nodes at this level, say $k$; they get numbers $i, \ldots, i + k - 1$;
2. collect their children, in order, as the next level, and number that level recursively starting at $i + k$;
3. rebuild this level, giving each `Br` its number and taking its two numbered children, in order, from the result of step 2.

```ocaml
let rec bfnum_level i ts =
  let k = List.length (List.filter (function Br _ -> true | Lf -> false) ts) in
  let kids = List.concat_map (function Br (_, l, r) -> [l; r] | Lf -> []) ts in
  let nkids = match kids with [] -> [] | _ -> bfnum_level (i + k) kids in
  let rec rebuild j ts nk = match ts, nk with
    | [], _ -> []
    | Lf :: ts', _ -> Lf :: rebuild j ts' nk
    | Br _ :: ts', l :: r :: nk' -> Br (j, l, r) :: rebuild (j + 1) ts' nk'
    | Br _ :: _, _ -> failwith "impossible" in
  rebuild i ts nkids

let bfnum t = List.hd (bfnum_level 1 [t])
```

The last case of `rebuild` cannot happen, because step 2 returns exactly two trees for each `Br`. On the example the toplevel gives `Br (1, Br (2, Lf, Br (4, Lf, Lf)), Br (3, Br (5, Lf, Lf), Br (6, Lf, Lf)))`, and `bfnum Lf = Lf`.

Cost: each level's list is walked a constant number of times (filter, `concat_map`, rebuild), and every tree appears in exactly one level's list, so the total work is linear in the number of trees, $O(n)$. Okasaki's own solution instead uses the two-list queue twice, once for input trees and once for output, relying on the fact that a queue processed in breadth-first order hands results back in the order needed. Both are worth understanding: the level-by-level method shows that "queue" can sometimes be replaced by "one list per level", which is how many breadth-first algorithms on graphs are written in practice.
:::

# Common mistakes
- Forgetting `norm` in `enq`: `enq (Q ([], [])) x = Q ([], [x])` violates the invariant, and then `qhd` raises `Empty` on a non-empty queue.
- Reversing the wrong list, or forgetting that the rear list is stored newest first, so that a trace puts elements in the wrong order.
- Saying `deq` is $O(1)$ without qualification. It is $O(1)$ amortised for single-threaded use; a single call can be $O(n)$.
- Using the amortised bound for a persistent queue that is dequeued repeatedly from an old version: each such call can redo the whole reversal.
- Writing breadth-first search with `ts @ [t; u]` and believing it is linear. It is $n(n-1)/2$ on a full tree.
- Thinking depth-first search is always fine because it visits every node of a finite tree. On an infinite or very deep tree it can miss shallow solutions entirely.
- Believing iterative deepening is expensive because it repeats work. The repetition costs only a factor of about $b/(b-1)$.
- Confusing `=` (structural equality) with `==` (physical equality, the same object in memory) when discussing sharing.
- Exposing the representation of an ADT so that clients can build pairs that break the invariant. Seal the module with a signature.

# Exam technique
- Always state the abstraction function and the invariant before writing queue code; examiners award marks for both, and they make the code easy to check.
- In traces, write `norm` steps explicitly: "`Q ([], [d; c])` normalises to `Q ([c; d], [])`".
- For amortised proofs, define the cost model in one line, name the potential, check it starts at 0 and stays non-negative, do each case, then write the telescoping sum. Finish by stating the single-threaded assumption.
- When comparing search strategies, give time, space and completeness for each, and the reason (stack, queue, depth bound).
- For iterative deepening, quote $b/(b-1)$ with a one-line justification: the last level dominates the geometric sum.
- When asked for a specification, give equations relating operations (`qhd (enq q x) = ...`) rather than describing a representation.

# Board notes
- University of Cambridge, Computer Science Tripos Part IA, Foundations of Computer Science (Michaelmas, OCaml). The 2026 to 27 syllabus lists Lecture 10, "Queues and search strategies": depth-first search and its limitations, breadth-first search, implementation using lists, an efficient representation of queues, and the importance of efficient data representation. Recommended reading includes C. Okasaki, *Purely Functional Data Structures* (Cambridge University Press, 1998).
- The 2025 to 26 course notes, Lecture 10, cover breadth-first versus depth-first traversal, breadth-first traversal using append, the queue ADT, efficient functional queues (idea and code), breadth-first traversal using queues, iterative deepening, stacks, and a survey of search methods. They note that amortised constant time does not suit real-time deadlines, and give iterative deepening's time factor as $b/(b-1)$. The code here follows the notes' names (`norm`, `enq`, `deq`, `qhd`, `qnull`, `nbreadth`, `breadth`) and was run in OCaml 4.14.1. Their exercises compare queues based on balanced trees and circular arrays with the two-list queue; try them after this lesson.
- Okasaki, Chapter 5 ("Fundamentals of Amortization") analyses this queue by the banker's and physicist's (potential) methods; Chapter 6 shows how laziness restores amortised bounds under persistence.
- OCR A-level Computer Science (H446) covers stacks, queues (linear, circular, priority), and depth-first and breadth-first traversal of graphs, all in imperative form. Cambridge expects functional implementations and amortised analysis.

# Connections
- Lists and pattern matching: the cost of `@` and `List.rev` is the whole story of this lesson.
- Complexity and big-O: $n(n-1)/2$ and the geometric sum for iterative deepening are standard sums; amortised analysis extends worst-case analysis to sequences.
- Datatypes and trees: preorder is depth-first traversal; binary search tree insertion shows path copying.
- Lazy lists and sequences: fairness in `interleave` is completeness in search; lazy evaluation is the key to Okasaki's persistent amortised queues.
- Imperative features and references (next lesson): the standard library's mutable `Queue`, and arrays for circular-buffer queues.
- Part IA Algorithms: breadth-first search on graphs (with a visited set), Dijkstra's algorithm and priority queues (heaps), and amortised analysis of dynamic arrays.
- Artificial intelligence (Part IB): uninformed search (breadth-first, depth-first, iterative deepening) and A*.

# Summary
- A stack of pending nodes gives depth-first order; a queue gives breadth-first order.
- Depth-first search can fail on infinite trees; breadth-first search is complete and finds a shallowest solution, at a space cost of $O(b^d)$.
- Breadth-first search with `ts @ [t; u]` copies $n(n-1)/2$ cells on a full tree: quadratic.
- A queue ADT: `qempty`, `qnull`, `enq`, `qhd`, `deq`, specified by equations; a signature hides the representation and protects invariants.
- The two-list queue `Q (front, rear)` represents `front @ List.rev rear`, with the invariant that an empty front means an empty rear; `norm` reverses the rear when the front empties.
- Every element is consed once and reversed at most once, so $n$ operations cost at most $2n$: amortised $O(1)$. The potential $\Phi = |\text{rear}|$ proves it case by case.
- Amortised bounds do not limit a single operation (real-time) and assume single-threaded use (persistence can break them).
- Iterative deepening: depth-bounded depth-first search for $k = 0, 1, \ldots$; complete, $O(bd)$ space, about $b/(b-1)$ times breadth-first's time.
- Functional data structures are persistent and share structure; physical equality `==` shows sharing; tree insertion copies only the $O(\log n)$ path.

# Sources
- University of Cambridge Computer Laboratory, Foundations of Computer Science 2026 to 27 course page and syllabus (Lecture 10, "Queues and search strategies"; recommended reading Okasaki): https://www.cl.cam.ac.uk/teaching/2627/FoundsCS/
- Foundations of Computer Science course notes, 2025 to 26 edition (OCaml), Lecture 10 "Queues and Search Strategies" and its exercises 10.1 to 10.5: https://www.cl.cam.ac.uk/teaching/2526/FoundsCS/focs-202526-v1.7.pdf
- L. C. Paulson, Foundations of Computer Science course notes (Standard ML), Lecture "Queues and Search Strategies": https://www.cl.cam.ac.uk/teaching/0708/FoundsCS/
- C. Okasaki, *Purely Functional Data Structures* (Cambridge University Press, 1998), Chapter 5 "Fundamentals of Amortization" (queues, banker's and physicist's methods) and Chapter 6 (persistence and laziness).
- M. Clarkson et al., *OCaml Programming: Correct + Efficient + Beautiful* (Cornell CS 3110), Chapter 5 "Modules" (sections on functional data structures and two-list queues) and Chapter 9 section "Amortized Analysis".
- All code in this lesson was run in the OCaml 4.14.1 toplevel, including the copy counts (522,753 and 8,382,465), the queue work count (16,382), the persistence experiment (100,000) and the random-sequence bound (1.078).

# Retrieval
Q: What data structure of pending nodes gives depth-first order, and which gives breadth-first order?
A: A stack (last in, first out) gives depth-first; a queue (first in, first out) gives breadth-first.
Q: Why can depth-first search fail where breadth-first search succeeds?
A: On an infinite (or very deep) branch, depth-first search never returns to try other branches; breadth-first search finishes each depth before the next, so it is complete.
Q: How many cells does nbreadth copy on a full tree with n labels?
A: n(n−1)/2, because the pending lists copied have lengths 0, 1, ..., n−1.
Q: What does Q (front, rear) represent?
A: The queue front @ List.rev rear.
Q: What is the invariant of the two-list queue, and which function restores it?
A: If the front list is empty then the rear list is empty too; norm restores it by reversing the rear into the front.
Q: What is the worst-case cost of one deq, and its amortised cost?
A: O(n) worst case for a single call; O(1) amortised over a single-threaded sequence.
Q: What potential function proves the two-list queue's amortised bound?
A: Φ = length of the rear list; every operation then has amortised cost at most 2.
Q: Give two situations where the amortised bound is not good enough or does not hold.
A: Real-time systems with a deadline on every operation; persistent use, where an old version is dequeued repeatedly.
Q: What is iterative deepening, and what is its time overhead?
A: Depth-first search to depth 0, 1, 2, ... until a solution is found; about b/(b−1) times breadth-first search's time, with O(bd) space.
Q: For b = 10 and d = 5, how many nodes do breadth-first search and iterative deepening visit?
A: 111,111 and 123,456.
Q: What does physical equality == test?
A: Whether two values are the same object in memory, as opposed to structurally equal.
Q: How much does a persistent insertion into a balanced BST of n nodes copy?
A: Only the path from the root: O(log n) nodes; all other subtrees are shared.

# Questions
::: q mcq d1 id=queue-01 sec=1
Why is building an efficient queue harder in a purely functional language than in an imperative one?
- [ ] Functional languages have no lists
- [x] Data cannot be changed in place, so adding at the back cannot simply update a pointer at the end
- [ ] Functional languages do not allow recursion over lists
- [ ] OCaml lists cannot hold more than a fixed number of elements
- [ ] Queues are not needed in functional programs
--- explanation
Imperative queues keep a pointer to the last cell and update it. Immutable lists can only be extended cheaply at the front, so a new idea is needed.
:::

::: q mcq d1 id=queue-02 sec=1 kind=detail
What name is given to a data structure whose old versions remain valid and usable after an update?
- [ ] Ephemeral
- [ ] Amortised
- [x] Persistent
- [ ] Abstract
- [ ] Normalised
--- explanation
Persistent data structures keep every version; imperative structures that destroy the old version are called ephemeral. Abstract describes hiding the representation, a different idea.
:::

::: q mcq d1 id=queue-03 sec=2
In `stack_dfs`, the children `t` and `u` of a visited node are placed at the front of the pending list. What changes if they are placed at the back instead?
- [ ] Nothing: the order is the same
- [x] The traversal becomes breadth first, because the pending list is now used as a queue
- [ ] The traversal visits only the leaves
- [ ] The traversal becomes inorder
- [ ] It no longer terminates on finite trees
--- explanation
Front of the list means last in, first out (a stack): depth first. Back means first in, first out (a queue): breadth first. That is exactly `nbreadth`.
:::

::: q mcq d2 id=queue-04 sec=2
In the implicit infinite tree where node $n$ has children $2n$ and $2n + 1$, what does depth-first search from 1, always taking the left child first, visit?
- [ ] 1, 2, 3, 4, 5, ... (every node in turn)
- [x] 1, 2, 4, 8, 16, ... (only powers of 2, never reaching 3)
- [ ] 1, 3, 7, 15, ...
- [ ] 1, 2, 3, then it stops
- [ ] Nothing, because the tree is infinite
--- explanation
The leftmost branch is infinite, so depth-first search goes down it for ever. Breadth-first search visits $1, 2, 3, 4, \ldots$ in order.
:::

::: q numeric d2 id=queue-05 sec=3 answer=21 kind=detail
How many list cells does `nbreadth` copy in total (through `@`) on the full binary tree with 7 labels?
--- explanation
The pending lists copied at the seven `Br` nodes have lengths 0, 1, 2, 3, 4, 5, 6, so the total is $7 \times 6 / 2 = 21$.
:::

::: q mcq d2 id=queue-06 sec=3
Breadth-first traversal with `ts @ [t; u]` on a full tree of $n$ labels costs $n(n-1)/2$ copying steps. If $n$ is multiplied by 4, the copying is multiplied by about
- [ ] 2
- [ ] 4
- [ ] 8
- [x] 16
- [ ] 64
--- explanation
The cost is quadratic, so multiplying $n$ by 4 multiplies it by about $4^2 = 16$. The measured counts, 522,753 for $n = 1023$ and 8,382,465 for $n = 4095$, have ratio about 16.03.
:::

::: q mcq d2 id=queue-07 sec=4 kind=detail
Which equation is part of the algebraic specification of a queue, for a non-empty queue `q`?
- [ ] `qhd (enq q x) = x`
- [x] `deq (enq q x) = enq (deq q) x`
- [ ] `deq (enq q x) = q`
- [ ] `enq (deq q) x = deq q`
- [ ] `qhd (deq q) = qhd q`
--- explanation
For non-empty `q`, removing the front after adding `x` at the back is the same as removing the front first and then adding `x`. The first option holds only when `q` is empty; `deq (enq q x) = q` is the stack law, not the queue law.
:::

::: q mcq d2 id=queue-08 sec=4
After `module BQ : QUEUE = struct ... end`, why does the toplevel print `val q : string BQ.t = <abstr>`?
- [ ] The queue is empty
- [ ] The module failed to compile
- [x] The signature makes the type abstract, so its representation is hidden from code outside the module
- [ ] Strings cannot be printed inside queues
- [ ] `q` has not been evaluated yet
--- explanation
Sealing with a signature hides the definition of `'a t`. This prevents clients from building pairs that would break the invariant, and lets the implementer change the representation.
:::

::: q mcq d2 id=queue-09 sec=4
Using only the specification equations, what is `qhd (deq (enq (enq (enq qempty 1) 2) 3))`?
- [ ] 1
- [x] 2
- [ ] 3
- [ ] It raises `Empty`
- [ ] It cannot be determined without a representation
--- explanation
Removing the front of the queue 1, 2, 3 leaves 2, 3, whose head is 2. The equations derive this without mentioning lists, which is the point of an algebraic specification.
:::

::: q mcq d1 id=queue-10 sec=5 kind=detail
What is the invariant of the two-list queue `Q (front, rear)`?
- [ ] The rear list is always empty
- [ ] The two lists always have equal length
- [x] If the front list is empty, the rear list is empty too
- [ ] The front list is sorted
- [ ] The rear list is never empty
--- explanation
This invariant means a non-empty queue always has its first element at the head of the front list, so `qhd` and `qnull` only need to look at the front list.
:::

::: q mcq d2 id=queue-11 sec=5
What pair does `enq (enq (enq qempty 1) 2) 3` produce?
- [ ] `Q ([1; 2; 3], [])`
- [x] `Q ([1], [3; 2])`
- [ ] `Q ([], [3; 2; 1])`
- [ ] `Q ([1], [2; 3])`
- [ ] `Q ([3; 2; 1], [])`
--- explanation
The first `enq` normalises `Q ([], [1])` to `Q ([1], [])`. After that the front is non-empty, so 2 and 3 are consed onto the rear, newest first. `Q ([], [3; 2; 1])` represents the same queue but violates the invariant.
:::

::: q mcq d2 id=queue-12 sec=5
`q4 = Q ([3], [4])`. What is `deq q4`?
- [ ] `Q ([], [4])`
- [x] `Q ([4], [])`
- [ ] `Q ([3], [])`
- [ ] `Q ([4; 3], [])`
- [ ] It raises `Empty`
--- explanation
Removing 3 leaves `Q ([], [4])`, which breaks the invariant, so `norm` reverses the rear into the front: `Q ([4], [])`.
:::

::: q mcq d3 id=queue-13 sec=5 kind=detail
Someone deletes the call to `norm` from `enq`, writing `let enq (Q (hds, tls)) x = Q (hds, x :: tls)`. What goes wrong?
- [ ] Nothing: `deq` still normalises
- [ ] `enq` becomes $O(n)$
- [x] `enq qempty 5` gives `Q ([], [5])`, on which `qnull` returns `false` but `qhd` raises `Empty`
- [ ] The queue becomes a stack
- [ ] It is a type error
--- explanation
Without `norm`, enqueueing onto an empty queue leaves the element in the rear with an empty front, violating the invariant. `qhd` looks only at the front list and fails. `qnull` happens to give the right answer here because it checks both lists, but `qhd` does not.
:::

::: q numeric d2 id=queue-14 sec=6 answer=20
Starting from `qempty`, perform 10 `enq`s and then 10 `deq`s. Counting one unit per list cell created (one per cons, and $m$ for reversing a list of length $m$), what is the total cost?
--- explanation
The first `enq` costs 2 (cons, and a reversal of one cell); the other nine cost 1 each, leaving front `[1]` and a rear of 9. The first `deq` reverses 9 cells; the remaining nine cost 0. Total $2 + 9 + 9 = 20$, exactly 2 per element.
:::

::: q mcq d2 id=queue-15 sec=6 kind=detail
In the potential-method proof for the two-list queue, what is the potential of `Q (f, r)`?
- [ ] The length of `f`
- [x] The length of `r`
- [ ] The total number of elements
- [ ] The number of operations performed so far
- [ ] The cost of the next `deq`
--- explanation
$\Phi = |r|$: each element in the rear list holds one saved unit, which pays for its eventual reversal. Then `enq` has amortised cost 2 and `deq` amortised cost 0.
:::

::: q mcq d2 id=queue-16 sec=6
Which two properties must a potential function have for $\sum c_i \le \sum a_i$ to follow from the telescoping sum?
- [ ] It must be increasing and bounded
- [x] It must start at 0 (or at its initial value, subtracted) and never become negative
- [ ] It must equal the actual cost of each operation
- [ ] It must be a whole number and even
- [ ] It must decrease on every operation
--- explanation
$\sum c_i = \sum a_i - (\Phi_n - \Phi_0)$, so if $\Phi_0 = 0$ and $\Phi_n \ge 0$, the actual total is at most the amortised total.
:::

::: q mcq d3 id=queue-17 sec=6
A persistent queue `qbig` has front `[0]` and a rear list of 1000 elements. A program evaluates `deq qbig` 100 times (each time on `qbig` itself). Roughly how many cells are reversed in total?
- [ ] 1,000
- [ ] 2,000
- [x] 100,000
- [ ] 200
- [ ] 1,100
--- explanation
Each `deq qbig` empties the front list and reverses all 1000 rear elements, and `qbig` itself is unchanged, so the next call does it again: $100 \times 1000 = 100{,}000$. The amortised argument assumed single-threaded use and does not apply.
:::

::: q mcq d2 id=queue-18 sec=7
Which search method is complete on infinite trees and uses only $O(bd)$ space?
- [ ] Depth-first search
- [ ] Breadth-first search
- [x] Iterative deepening
- [ ] Breadth-first search with append
- [ ] None of them
--- explanation
Iterative deepening runs depth-bounded depth-first searches with increasing bounds, so it cannot get lost down an infinite branch and stores only a path. Breadth-first search is complete but needs $O(b^d)$ space; depth-first search is not complete.
:::

::: q numeric d2 id=queue-19 sec=7 answer=123456 kind=detail
A tree has branching factor 10 and the search goes to depth 5. In the worst case, how many node visits does iterative deepening make in total, over rounds $k = 0$ to 5?
--- explanation
Round $k$ visits $(10^{k+1} - 1)/9$ nodes: 1, 11, 111, 1111, 11111, 111111. The sum is 123,456, against 111,111 for breadth-first search, a factor of about $10/9$.
:::

::: q mcq d2 id=queue-20 sec=7
On which round does `iter_deep (fun n -> n = 100) 0` succeed in the implicit tree where node $n$ has children $2n$ and $2n + 1$?
- [ ] 5
- [x] 6
- [ ] 7
- [ ] 100
- [ ] 50
--- explanation
Depth $d$ holds the labels $2^d$ to $2^{d+1} - 1$. Since $64 \le 100 \le 127$, node 100 is at depth 6, so the depth-6 round is the first to reach it.
:::

::: q mcq d1 id=queue-21 sec=7 kind=detail
Which pending-node structure does best-first search use?
- [ ] A stack
- [ ] A queue
- [x] A priority queue ordered by estimated cost
- [ ] A list sorted by depth
- [ ] No structure: it is recursive
--- explanation
Best-first search always expands the most promising pending node, which needs a priority queue (usually a heap). It leads to Dijkstra's algorithm and A* search.
:::

::: q mcq d2 id=queue-22 sec=8
After `let q3 = enq q2 4` where `q2 = Q ([2; 3], [])`, what does `(match q2, q3 with Q (f2, _), Q (f3, _) -> f2 == f3)` return, and why?
- [ ] `false`, because `enq` copies the queue
- [x] `true`, because `q3` shares `q2`'s front list in memory
- [ ] `false`, because the queues are different
- [ ] A type error, because `==` cannot compare lists
- [ ] `true`, but only because the lists are structurally equal
--- explanation
`enq` pairs the old front list with a new rear list; it does not copy the front. Physical equality `==` tests identity in memory, so it confirms the sharing. The last option confuses `==` with `=`.
:::

::: q numeric d2 id=queue-23 sec=8 answer=4
Inserting 65 into the BST built from 50, 30, 70, 20, 40, 60, 80 (in that order) with the persistent `insert`, how many new `Br` nodes are created?
--- explanation
The path from the root to the insertion point is 50, 70, 60; each node on it is copied, and a new node holds 65: 4 new nodes. The subtrees under 30 and 80 are shared with the old tree.
:::

::: q mcq d2 id=queue-24 sec=9
An examiner asks: "Is `deq` a constant-time operation on the two-list queue?" Which answer earns full marks?
- [ ] Yes, always
- [ ] No, it is always linear
- [x] Not in the worst case: one call can reverse the whole rear list, $O(n)$; but over any single-threaded sequence of $n$ operations from empty the total cost is $O(n)$, so it is $O(1)$ amortised
- [ ] Yes, because `norm` is constant time
- [ ] It depends only on the size of the front list
--- explanation
The complete answer distinguishes worst-case from amortised cost and states the single-threaded assumption. `norm` is not constant time: it reverses the rear.
:::

::: q written d2 id=queue-25 sec=5 marks=5
Define the two-list queue type and the functions `norm`, `enq`, `deq` and `qhd`. State the abstraction function and the invariant, and say which functions rely on the invariant and which restore it.
--- markscheme
- B1 `type 'a queue = Q of 'a list * 'a list` and the abstraction function `front @ List.rev rear`.
- B1 Invariant stated: front empty implies rear empty.
- B1 `norm` reverses the rear into the front exactly when the front is empty.
- B1 `enq` conses onto the rear and normalises; `deq` removes the head of the front and normalises (raising an exception when empty).
- B1 `qhd` (and `qnull`) rely on the invariant; `norm`, via `enq` and `deq`, restores it.
--- model
```ocaml
type 'a queue = Q of 'a list * 'a list
exception Empty
let norm = function
  | Q ([], tls) -> Q (List.rev tls, [])
  | q -> q
let enq (Q (hds, tls)) x = norm (Q (hds, x :: tls))
let deq = function
  | Q (_ :: hds, tls) -> norm (Q (hds, tls))
  | _ -> raise Empty
let qhd = function
  | Q (x :: _, _) -> x
  | _ -> raise Empty
```
`Q (f, r)` represents `f @ List.rev r`. Invariant: if `f = []` then `r = []`. `qhd` (and `qnull`, which can test `f = []`) rely on it, since they look only at the front list. `norm` restores it, and every function that builds a queue (`enq`, `deq`) ends with `norm`.
--- explanation
Writing the abstraction function and invariant first makes each function a one-line check.
:::

::: q written d3 id=queue-26 sec=6 marks=6
Prove that any sequence of $n$ queue operations, starting from the empty two-list queue and each applied to the result of the previous one, creates at most $2n$ list cells. Use the potential $\Phi(\texttt{Q (f, r)}) = |r|$. Then explain, with an example, why the bound fails if old versions of the queue are reused.
--- markscheme
- B1 Cost model stated (one unit per cell created) and amortised cost defined as $a = c + \Delta\Phi$.
- B1 `enq`: amortised cost 2 in both cases (non-empty front: $1 + 1$; empty queue: $2 + 0$).
- B1 `deq`: amortised cost 0 in both cases (no reversal: $0 + 0$; reversal of $m$: $m - m$).
- M1 Telescoping sum $\sum c_i = \sum a_i - \Phi_n + \Phi_0$.
- A1 Uses $\Phi_0 = 0$, $\Phi_n \ge 0$ to conclude $\sum c_i \le 2n$.
- B1 Persistence example: repeated `deq` on one version with a long rear list redoes the reversal each time, so the savings are spent repeatedly.
--- model
Count one unit per list cell created and let $a_i = c_i + \Phi_i - \Phi_{i-1}$. Cases: `enq` with non-empty front: $c = 1$, $\Delta\Phi = 1$, $a = 2$. `enq` on the empty queue: $c = 2$ (a cons, then `norm` reverses one cell), $\Delta\Phi = 0$, $a = 2$. `deq` leaving a non-empty front: $c = 0$, $\Delta\Phi = 0$, $a = 0$. `deq` emptying the front with rear length $m$: $c = m$, $\Delta\Phi = -m$, $a = 0$. So $a_i \le 2$ for every operation. Summing, $\sum c_i = \sum a_i - (\Phi_n - \Phi_0) \le 2n - \Phi_n + 0 \le 2n$, since $\Phi_0 = 0$ and $\Phi_n \ge 0$.

The proof assumed each operation acts on the newest queue. If `q = Q ([0], r)` with $|r| = 1000$ is kept, each `deq q` reverses all 1000 cells and `q` is unchanged, so $k$ such calls cost $1000k$, not $O(k)$: the saved potential of `q` is spent again and again.
--- explanation
This is Okasaki's physicist's method; the banker's method (one credit per rear element) is the same argument in other words.
:::

::: q written d3 id=queue-27 sec=7 marks=5
(a) Explain why depth-first search may fail to find a solution that breadth-first search finds. (b) A search tree has branching factor $b$ and the shallowest solution is at depth $d$. Give the space needed by breadth-first search and by depth-first search. (c) Describe iterative deepening and show that its total time is about $b/(b-1)$ times that of breadth-first search.
--- markscheme
- B1 (a) Depth-first search can descend an infinite (or extremely deep) branch and never return; breadth-first search explores all of depth $k$ before depth $k + 1$, so reaches depth $d$.
- B1 (b) Breadth-first $O(b^d)$ (the queue holds a level); depth-first $O(bd)$ (a path with siblings).
- B1 (c) Depth-first search with depth limit $k$ for $k = 0, 1, 2, \ldots$ until success.
- M1 (c) Round $k$ visits $N(k) = (b^{k+1} - 1)/(b-1)$ nodes; total $\sum_{k \le d} N(k)$.
- A1 (c) The sum is dominated by the last terms: $\sum_k b^{k+1} \approx b^{d+1} \cdot b/(b-1)$, so the total is about $\frac{b}{b-1} N(d)$.
--- model
(a) Depth-first search follows one branch to its end before trying another. If that branch is infinite (as the leftmost branch $1, 2, 4, 8, \ldots$ of the implicit tree with children $2n$, $2n+1$ is), it never returns, and a solution elsewhere at small depth is never found. Breadth-first search visits nodes in order of depth, so it reaches any node at depth $d$ after finitely many steps.

(b) Breadth-first search keeps a whole frontier level in its queue: $O(b^d)$. Depth-first search keeps the current path and the unexplored siblings along it: $O(bd)$.

(c) Iterative deepening runs a depth-first search limited to depth 0, then 1, then 2, and so on, stopping at the first round that finds a solution. Round $k$ visits $N(k) = 1 + b + \cdots + b^k = (b^{k+1} - 1)/(b - 1)$ nodes. Then $\sum_{k=0}^{d} N(k) \approx \frac{1}{b-1} \sum_{k=0}^{d} b^{k+1} = \frac{b^{d+1}}{b-1}(1 + b^{-1} + b^{-2} + \cdots) \approx \frac{b^{d+1}}{b-1} \cdot \frac{b}{b-1} \approx \frac{b}{b-1} N(d)$. For $b = 10$, $d = 5$: 123,456 visits against 111,111.
--- explanation
The geometric growth of levels is what makes repetition cheap: almost all the work is in the last round.
:::
