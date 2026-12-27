---
id: cam1.foundations-of-computer-science-.sorting-in-functional-style
title: Sorting in functional style
version: 1
updated: 2026-12-27
minutes: 120
---
# Objectives
- Prove that any sorting algorithm that works only by comparing elements needs at least $\lceil \log_2 n! \rceil$ comparisons in the worst case, and that this is about $n \log_2 n - 1.44n$.
- Generate reproducible test data with a pseudo-random number generator written in OCaml.
- Write insertion sort, quicksort (with and without append) and top-down mergesort on OCaml lists, and trace each by hand.
- Count the comparisons each algorithm makes in its best, worst and average cases, set up the recurrences, and solve them.
- Explain why the shape of the input matters (sorted input is the worst case for naive quicksort and the best for insertion sort).
- Sort by any order by passing a comparison function, and explain stability and why it matters.

# Prerequisites
- Lists and pattern matching: `[]`, `::`, `@`, `take`, `drop`, and the cost of append.
- Complexity and big O of recursive functions: recurrences such as $T(n) = 2T(n/2) + n$ and $T(n) = T(n-1) + n$, and their solutions.
- Expressions, types and recursion in OCaml: `let rec`, local definitions, polymorphic types and accumulators.

# Why sorting comes next
Sorting is the first serious algorithm in Foundations of Computer Science, and it arrives at exactly the right moment. You now know how to write recursive functions on lists and how to count what they cost. Sorting puts both skills under pressure, because there are several correct ways to sort and their costs differ enormously. On a list of 10,000 numbers, the insertion sort you will write in this lesson made about 25 million comparisons, while mergesort made about 120 thousand. The program is the same length; the difference is entirely in the idea.

Sorting also matters in its own right. Searching a sorted collection is fast (binary search takes $O(\log n)$ steps instead of $O(n)$). Finding duplicates, computing a median, merging two databases, drawing a scene back to front, and building an index for a book all start by sorting. A large share of the computing time in the world's data centres is still spent on sorting and on operations built from it.

In the Cambridge course, sorting is lecture 5 of Foundations of Computer Science. The syllabus lists: how fast can we sort, a random number generator for test data, insertion sort, quicksort, mergesort, and their efficiency. Exam questions use the same functions (`ins`, `insort`, `quick`, `merge`, `tmergesort`) and ask you to trace them, count their comparisons, modify them (for example to sort in descending order or by a key) and prove facts about them by induction. Later courses (Algorithms 1 in Lent term) return to sorting with arrays, heaps and more careful analysis; everything you learn here carries straight over.

The functional setting changes the way you think about sorting. In Python or Java you usually sort an array **in place**: elements are swapped inside a fixed block of memory. OCaml lists are immutable, so a functional sort cannot swap anything. Instead it **builds a new list** that contains the same elements in order. That turns out to suit the divide-and-conquer algorithms (quicksort, mergesort) very well: you split the list into parts, sort the parts recursively, and combine the results, exactly the pattern of recursion you have been practising.

Pause and predict: before reading on, guess the smallest number of comparisons that can possibly sort every list of 3 distinct numbers. Is it 2, 3 or 6?

# How fast can we sort?
Before writing any sorting function, it is worth asking how good one could possibly be. This is a different kind of question from "how fast is this algorithm?". It is about **every** algorithm, including ones nobody has thought of yet.

**The model.** We count **comparisons**: questions of the form "is $x \le y$?". A comparison sort learns about its input only by asking such questions; everything else it does (building lists, moving elements) depends only on the answers. Insertion sort, quicksort and mergesort are all comparison sorts. Counting comparisons is a good measure of cost because almost all the other work is proportional to it.

**The idea.** Suppose the input is $n$ distinct elements. There are $n!$ possible orders in which they could arrive, and each needs a different rearrangement to put it in order: if two different input orders received the same treatment, at least one of them would come out wrong. So the algorithm must be able to tell all $n!$ cases apart. Each comparison has only two answers. After $k$ comparisons, the algorithm can have followed at most $2^k$ different paths, so it can tell apart at most $2^k$ cases. To distinguish $n!$ cases we need
$$2^k \ge n!, \qquad \text{that is} \qquad k \ge \log_2 n!.$$
Since $k$ is a whole number, the worst case needs at least $\lceil \log_2 n! \rceil$ comparisons.

**A picture: the decision tree.** Draw every possible run of the algorithm as a binary tree. Each internal node is a comparison, its two branches are the answers, and each leaf is a final answer (an ordering). The number of comparisons on the worst input is the **height** of the tree (the length of its longest path from root to leaf). A binary tree of height $h$ has at most $2^h$ leaves, and our tree needs at least $n!$ leaves, so $h \ge \log_2 n!$.

::: viz svg | A decision tree that sorts three distinct values $a, b, c$. Follow any path from the top: each box is one comparison, left is "yes", right is "no". Count the leaves (6, one for each of the $3! = 6$ orders) and the longest path (3 comparisons). Notice that two leaves are reached after only 2 comparisons, but no tree with only 2 levels can have 6 leaves, since $2^2 = 4 < 6$.
<svg viewBox="0 0 600 270" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="13">
<g stroke="currentColor" fill="none" stroke-width="1.5">
<line x1="300" y1="42" x2="150" y2="88"/><line x1="300" y1="42" x2="450" y2="88"/>
<line x1="150" y1="112" x2="75" y2="158"/><line x1="150" y1="112" x2="225" y2="158"/>
<line x1="450" y1="112" x2="375" y2="158"/><line x1="450" y1="112" x2="525" y2="158"/>
<line x1="225" y1="182" x2="180" y2="228"/><line x1="225" y1="182" x2="270" y2="228"/>
<line x1="525" y1="182" x2="480" y2="228"/><line x1="525" y1="182" x2="570" y2="228"/>
<rect x="255" y="18" width="90" height="24" rx="4"/>
<rect x="105" y="88" width="90" height="24" rx="4"/><rect x="405" y="88" width="90" height="24" rx="4"/>
<rect x="180" y="158" width="90" height="24" rx="4"/><rect x="480" y="158" width="90" height="24" rx="4"/>
</g>
<g fill="currentColor" text-anchor="middle">
<text x="300" y="35">a ≤ b ?</text>
<text x="150" y="105">b ≤ c ?</text><text x="450" y="105">a ≤ c ?</text>
<text x="75" y="175" font-weight="bold">a b c</text><text x="225" y="175">a ≤ c ?</text>
<text x="375" y="175" font-weight="bold">b a c</text><text x="525" y="175">b ≤ c ?</text>
<text x="180" y="245" font-weight="bold">a c b</text><text x="270" y="245" font-weight="bold">c a b</text>
<text x="480" y="245" font-weight="bold">b c a</text><text x="570" y="245" font-weight="bold">c b a</text>
<text x="215" y="62" font-size="11">yes</text><text x="385" y="62" font-size="11">no</text>
<text x="100" y="132" font-size="11">yes</text><text x="200" y="132" font-size="11">no</text>
<text x="400" y="132" font-size="11">yes</text><text x="500" y="132" font-size="11">no</text>
</g>
</svg>
:::

This answers the opening prediction: 2 comparisons can never be enough for three elements, and 3 are enough (the tree above does it), so the answer is 3. Notice also that $\lceil \log_2 3! \rceil = \lceil \log_2 6 \rceil = \lceil 2.585 \rceil = 3$.

**How big is $\log_2 n!$?** We want a formula in familiar terms. An upper bound is easy: $n! = 1 \times 2 \times \cdots \times n \le n \times n \times \cdots \times n = n^n$, so $\log_2 n! \le n \log_2 n$. For a lower bound, use logarithms and compare a sum with an integral. Since $\ln$ is increasing, for each $k \ge 2$ we have $\ln k \ge \int_{k-1}^{k} \ln x \, dx$ (the rectangle of height $\ln k$ on $[k-1, k]$ lies above the curve). Adding these for $k = 2, \ldots, n$:
$$\ln n! = \sum_{k=2}^{n} \ln k \ \ge\ \int_1^n \ln x \, dx = \big[x \ln x - x\big]_1^n = n \ln n - n + 1.$$
Dividing by $\ln 2$ to convert to base 2 (and using $\log_2 e = 1/\ln 2 \approx 1.4427$):
$$\log_2 n! \ \ge\ n \log_2 n - 1.4427\,n + 1.4427.$$
So $\log_2 n!$ lies between $n \log_2 n - 1.44n$ and $n \log_2 n$: it is $\Theta(n \log n)$. The course notes quote exactly this, $C(n) \ge \log(n!) \approx n \log n - 1.44n$.

**What the bound means.** No comparison sort can beat $O(n \log n)$ in the worst case. If an algorithm achieves $O(n \log n)$ (mergesort will), it is optimal up to a constant factor. For $n = 10{,}000$ the bound is $\lceil \log_2 10000! \rceil = 118{,}459$ comparisons, and as you will see, mergesort used 120,392 on a random list, within 2% of the bound.

Two remarks keep this honest.
- The bound is about the **worst case**. A clever algorithm can be much faster on some inputs (insertion sort needs only $n - 1$ comparisons on an already sorted list). A related argument shows that even the **average** number of comparisons over all $n!$ orders is at least $\log_2 n!$: a binary tree with $L$ leaves has average leaf depth at least $\log_2 L$. The proof of that fact is beyond the course; the idea is that moving leaves to make the tree more balanced never increases the average depth, and a perfectly balanced tree has every leaf at depth about $\log_2 L$.
- The bound is about **comparison** sorts. If you know more about the keys (for example that they are integers between 0 and 999), you can sort without comparing, by counting how many of each value there are. Such methods (counting sort, radix sort) run in linear time and do not contradict the bound, because they ask questions with more than two answers.

Pause and predict: what is $\lceil \log_2 4! \rceil$? (Answer: $4! = 24$ and $2^4 = 16 < 24 \le 32 = 2^5$, so 5.)

# Test data from a random number generator
To compare sorting algorithms we need test data: long lists in a random order. OCaml has a `Random` module, but the course writes its own generator, for two good reasons. First, it shows that "random" numbers in a computer are usually **pseudo-random**: produced by a completely deterministic formula that merely looks random. Second, it makes experiments **reproducible**: starting from the same seed always gives the same list, so you can rerun a timing and get the same input.

The generator is a **linear congruential generator** of the Park and Miller "minimal standard" kind. Each number is obtained from the previous one, the **seed**, by
$$x_{k+1} = 16807\, x_k \bmod (2^{31} - 1).$$
The modulus $2^{31} - 1 = 2{,}147{,}483{,}647$ is prime, and the multiplier $16807 = 7^5$ is chosen so that every seed from 1 to $2^{31} - 2$ appears exactly once before the sequence repeats. The course computes with floating-point numbers so that the products do not overflow (a double holds whole numbers exactly up to $2^{53}$, and $16807 \times 2^{31}$ is less than that):

```ocaml
# let nextrandom seed =
    let a = 16807.0 and m = 2147483647.0 in
    let t = a *. seed in
    t -. m *. floor (t /. m);;
val nextrandom : float -> float = <fun>
# nextrandom 1.0;;
- : float = 16807.
# nextrandom (nextrandom 1.0);;
- : float = 282475249.
```

The expression `t -. m *. floor (t /. m)` is the remainder of `t` on division by `m`, written with floats. From seed 1 the next value is $16807$, and the one after that is $16807^2 = 282{,}475{,}249$, still smaller than $m$, so no reduction is needed yet. After that the reduction kicks in and the values jump about.

To make a list of $n$ numbers, we thread the seed through a recursion with an accumulator:

```ocaml
# let rec randlist n seed acc =
    if n = 0 then acc
    else randlist (n - 1) (nextrandom seed) (seed :: acc);;
val randlist : int -> float -> float list -> float list = <fun>
# randlist 3 1.0 [];;
- : float list = [282475249.; 16807.; 1.]
# let rs = randlist 10000 1.0 [];;
val rs : float list =
  [1484786315.; 925166085.; 1614852353.; 721631166.; 173942219.; ...]
```

(The toplevel prints far more of `rs`; it is cut short here.) Notice three things. The function is tail recursive, so it can build a list of 10,000 or 10 million elements without using up the stack. The numbers come out in reverse order of generation, because each is consed onto the front of the accumulator; for test data that does not matter. And the whole thing is a **pure function**: no hidden state changes, so `randlist 10000 1.0 []` always produces the same list. Imperative generators (like Python's `random.random()`) hide the seed in a global variable instead; you will meet that style when the course reaches references.

Throughout this lesson, `rs` is the test list: 10,000 floats in random order. Every comparison count quoted for `rs` was measured by running the functions in this lesson with a counter added to each comparison.

# Insertion sort
**The idea.** Insertion sort is the way most people sort a hand of cards: take the cards one at a time and slide each into its correct place among the cards already sorted. The key operation is inserting one element into a list that is already sorted.

```ocaml
# let rec ins x = function
    | [] -> [x]
    | y :: ys -> if x <= y then x :: y :: ys
                 else y :: ins x ys;;
val ins : 'a -> 'a list -> 'a list = <fun>
# ins 5 [1; 3; 7; 9];;
- : int list = [1; 3; 5; 7; 9]
```

Read `ins` as a definition by cases. Inserting into the empty list gives the one-element list. Otherwise compare `x` with the head `y`: if `x` belongs first, put it on the front (and stop, because the rest `y :: ys` is already sorted and every element in it is at least `y`, hence at least `x`); otherwise `y` stays at the front and we insert `x` into the tail.

Sorting is then a single recursion: sort the tail, then insert the head.

```ocaml
# let rec insort = function
    | [] -> []
    | x :: xs -> ins x (insort xs);;
val insort : 'a list -> 'a list = <fun>
# insort [6; 3; 8; 1; 5];;
- : int list = [1; 3; 5; 6; 8]
# insort ["pear"; "fig"; "apple"];;
- : string list = ["apple"; "fig"; "pear"]
```

The type `'a list -> 'a list` says `insort` is polymorphic: it sorts lists of anything that `<=` can compare. OCaml's `<=` is **polymorphic comparison**, which works on integers, floats, strings (in dictionary order by character code), tuples (compared component by component from the left) and lists. That convenience has a price that you will meet in a later section.

Notice the order of work. `insort [6; 3; 8; 1; 5]` first sorts `[3; 8; 1; 5]`, which first sorts `[8; 1; 5]`, and so on, so the elements are actually inserted **from the back of the list**: first 5, then 1, then 8, then 3, then 6.

**Correctness.** Two facts, each proved by structural induction, make insertion sort correct.
1. *If `ys` is sorted, then `ins x ys` is sorted and contains exactly the elements of `ys` plus `x`.* Base case: `ins x [] = [x]`, sorted. Step: for `y :: ys` sorted, if `x <= y` the result `x :: y :: ys` is sorted because `x <= y` and `y :: ys` is sorted. If `x > y`, the result is `y :: ins x ys`; by the hypothesis `ins x ys` is sorted, and its first element is either `x` (which is greater than `y`) or the first element of `ys` (which is at least `y`), so putting `y` in front keeps it sorted.
2. *For every list `xs`, `insort xs` is sorted and is a rearrangement of `xs`.* Base case: `insort [] = []`. Step: `insort (x :: xs) = ins x (insort xs)`, and by the hypothesis `insort xs` is sorted, so fact 1 applies.

**Counting comparisons.** Inserting `x` into a sorted list of length $k$ compares `x` with elements from the front until it finds one at least as large, or runs out. So it uses between 1 and $k$ comparisons (and 0 if $k = 0$).
- **Best case.** If the input is already in increasing order, each element inserted (from the back) is smaller than everything already sorted, so each `ins` stops after 1 comparison. With $n$ elements there are $n - 1$ insertions into non-empty lists: $n - 1$ comparisons in total, which is $O(n)$.
- **Worst case.** If the input is in decreasing order, each element inserted is larger than everything already sorted, so it walks to the end: $0 + 1 + 2 + \cdots + (n - 1) = \frac{n(n-1)}{2}$ comparisons, which is $O(n^2)$. The recurrence is $C(n) = C(n-1) + (n-1)$ with $C(1) = 0$.
- **Average case.** On a random order, an element inserted into $k$ sorted elements travels about halfway on average, so the total is about $\frac{1}{2} \cdot \frac{n(n-1)}{2} \approx \frac{n^2}{4}$. Still $O(n^2)$.

The measured counts agree. On `[1; 2; …; 1000]` insertion sort made 999 comparisons; on the same list reversed it made 499,500 $= \frac{1000 \times 999}{2}$; and on the 10,000 random numbers `rs` it made 25,146,194, close to $\frac{10000^2}{4} = 25{,}000{,}000$.

A precise way to see the average is through **inversions**. An inversion is a pair of elements that are in the wrong order relative to each other: a pair of positions $i < j$ with $x_i > x_j$. Each comparison in insertion sort that does not stop the walk ("`x` is bigger, keep going") corresponds to exactly one inversion being removed, and each `ins` call adds at most one more comparison that stops it. So insertion sort's cost is the number of inversions plus at most $n - 1$. A random order has on average half of its $\binom{n}{2}$ pairs inverted, which gives $\frac{n(n-1)}{4}$, matching the estimate above. A list that is nearly sorted has few inversions, so insertion sort is fast on it, a fact that matters in practice.

::: viz sort algo=insertion data=6,3,8,1,5,9,2,7 | Insertion sort on 6, 3, 8, 1, 5, 9, 2, 7. Press ▶ to step and watch each new element slide left past the larger ones into the sorted part. Count the "shift" steps: there are 13, one for each inversion in the input. The animation inserts from the left of an array, so its total (18 comparisons) differs slightly from `insort`'s 19 on the same list, which inserts from the back; both equal the 13 inversions plus at most $n - 1 = 7$.
:::

**Space.** `ins x ys` copies the cells of `ys` in front of the insertion point and shares the rest, and it is not tail recursive, so it needs stack proportional to how far it walks. `insort` itself recurses to depth $n$ before doing any inserting, so it uses $O(n)$ stack.

Pause and predict: what does `insort` do with a list containing two equal elements, such as `[2; 1; 2]`? Which of the two 2s ends up first? (Hold the thought until the section on stability.)

# Quicksort
**The idea.** Quicksort, invented by Tony Hoare in 1959 while he was a visiting student in Moscow, is the classic divide-and-conquer sort. Choose one element, the **pivot**. Split the remaining elements into those that are at most the pivot and those that are greater. Sort each part recursively, and put the pivot between them. Because everything in the left part is at most the pivot and everything in the right part is greater, the combined list is sorted.

On lists the natural pivot is the head, because it is free to reach.

```ocaml
# let rec quick = function
    | [] -> []
    | [x] -> [x]
    | a :: bs ->
        let rec part l r = function
          | [] -> quick l @ (a :: quick r)
          | x :: xs ->
              if x <= a then part (x :: l) r xs
              else part l (x :: r) xs
        in
        part [] [] bs;;
val quick : 'a list -> 'a list = <fun>
# quick [6; 3; 8; 1; 5; 9; 2; 7];;
- : int list = [1; 2; 3; 5; 6; 7; 8; 9]
```

The local function `part l r xs` walks along the remaining elements `xs`, adding each to `l` (if it is at most the pivot `a`) or to `r` (if it is greater). When it reaches the end, it sorts the two parts and joins them with the pivot in the middle. `part` is tail recursive: the partitioning itself uses constant stack.

**A trace.** For `quick [6; 3; 8; 1; 5; 9; 2; 7]` the pivot is 6. Partitioning the other seven elements takes 7 comparisons and gives `l = [2; 5; 1; 3]` and `r = [7; 9; 8]`. (The parts come out reversed because elements are consed onto the front, which does not matter since they are about to be sorted.) Then:
- `quick [2; 5; 1; 3]`: pivot 2, 3 comparisons, `l = [1]`, `r = [3; 5]`; then `quick [3; 5]` takes 1 more comparison.
- `quick [7; 9; 8]`: pivot 7, 2 comparisons, `l = []`, `r = [8; 9]`; then `quick [8; 9]` takes 1 more.

Total: $7 + 3 + 1 + 2 + 1 = 14$ comparisons, which matches the measured count.

**Correctness** is by strong induction on the length of the list: assume `quick` sorts every list shorter than $n$; for a list of length $n \ge 2$ with head `a`, both parts are shorter than $n$ (the pivot is in neither), so they come back sorted; every element of `quick l` is at most `a` and every element of `quick r` is greater, so `quick l @ (a :: quick r)` is sorted, and it contains exactly the original elements. Notice that ordinary structural induction (from `xs` to `x :: xs`) is not enough here, because the recursive calls are on `l` and `r`, not on the tail. Strong induction on length handles any recursive call on a shorter list.

**The cost depends on the pivot.** Partitioning a list of $n$ elements costs $n - 1$ comparisons (the pivot is compared with each of the others). What happens next depends on how evenly the pivot splits the list.

- **Best case: even splits.** If the pivot is always the median, each part has about $n/2$ elements, and the cost satisfies $T(n) = 2T(n/2) + n$, whose solution (from the complexity lesson) is $T(n) = O(n \log n)$. The recursion tree has $\log_2 n$ levels and each level does about $n$ comparisons in total.
- **Worst case: lopsided splits.** If the pivot is always the smallest (or largest) element, one part is empty and the other has $n - 1$ elements. Then $T(n) = T(n-1) + (n - 1)$, so $T(n) = (n-1) + (n-2) + \cdots + 1 = \frac{n(n-1)}{2}$, which is $O(n^2)$. This happens when the head is always the smallest: on input that is **already sorted**. The same happens on input sorted backwards. The course notes write this recurrence as $T(n+1) = T(n) + n$.
- **Average case.** On a random order, every element is equally likely to be the pivot, and the expected cost is $O(n \log n)$, as the derivation below shows.

::: viz sort algo=quick data=1,2,3,4,5,6,7,8 | Quicksort on input that is already sorted. Press Play and watch the pivot (the animation uses the last element of each range, and here that is always the largest). Every partition removes only the pivot, so the ranges shrink by one each time. Check the total at the end: 28 comparisons, which is $\frac{8 \times 7}{2}$, the worst case. Then imagine the same data shuffled: an even split would need only about half as many.
:::

On the measured data: `quick` used 499,500 comparisons to sort `[1; 2; …; 1000]` (the worst case, $\frac{1000 \times 999}{2}$, exactly the same as insertion sort's worst case), but only 158,058 on the 10,000 random numbers, against insertion sort's 25 million. And the recursion depth on sorted input is $n$, so on a sorted list of a million elements naive quicksort would also run out of stack.

**The average case, done properly.** Let $C(n)$ be the expected number of comparisons on a random order of $n$ distinct elements. The pivot is compared with the other $n - 1$ elements. Its rank is equally likely to be any of $1, \ldots, n$; if it has rank $k + 1$, the parts have sizes $k$ and $n - 1 - k$, and each part is itself in random order (partitioning only reverses the order of the elements it collects, and a reversed random order is still random). So
$$C(n) = (n - 1) + \frac{1}{n}\sum_{k=0}^{n-1}\big(C(k) + C(n-1-k)\big) = (n-1) + \frac{2}{n}\sum_{k=0}^{n-1} C(k),$$
with $C(0) = C(1) = 0$. Multiply by $n$: $nC(n) = n(n-1) + 2\sum_{k=0}^{n-1} C(k)$. Write the same equation for $n - 1$ and subtract to remove the sum:
$$nC(n) - (n-1)C(n-1) = 2(n-1) + 2C(n-1), \quad\text{so}\quad nC(n) = (n+1)C(n-1) + 2(n-1).$$
Divide by $n(n+1)$:
$$\frac{C(n)}{n+1} = \frac{C(n-1)}{n} + \frac{2(n-1)}{n(n+1)}.$$
This telescopes. Using partial fractions, $\frac{2(k-1)}{k(k+1)} = \frac{4}{k+1} - \frac{2}{k}$, so
$$\frac{C(n)}{n+1} = \sum_{k=1}^{n}\left(\frac{4}{k+1} - \frac{2}{k}\right) = 2H_n + \frac{4}{n+1} - 4,$$
where $H_n = 1 + \frac12 + \cdots + \frac1n$ is the $n$-th harmonic number. Hence
$$C(n) = 2(n+1)H_n - 4n.$$
Check small cases: $C(2) = 2 \cdot 3 \cdot \frac32 - 8 = 1$ (one comparison sorts two elements) and $C(3) = 2 \cdot 4 \cdot \frac{11}{6} - 12 = \frac{8}{3}$ (with probability $\frac13$ the pivot is the middle element and 2 comparisons suffice; otherwise 3 are needed: $\frac13 \cdot 2 + \frac23 \cdot 3 = \frac83$). Since $H_n \approx \ln n + 0.577$, we get $C(n) \approx 2n \ln n \approx 1.39\, n\log_2 n$. So on average quicksort makes about 39% more comparisons than the lower bound. For $n = 10{,}000$ the formula gives about 155,772, and the measured 158,058 on `rs` is within 1.5% of it.

**Avoiding the worst case.** Real quicksorts protect themselves against sorted input by choosing the pivot more carefully: a random element, or the median of the first, middle and last elements. With a random pivot, the expected cost is $O(n \log n)$ on **every** input, because the randomness is now in the algorithm rather than in the data. On lists, though, reaching the middle element costs $O(n)$, which is one reason functional programmers often prefer mergesort.

# Quicksort without append
Look again at the line `quick l @ (a :: quick r)`. The append copies the whole of `quick l`, so at each level of recursion the appends copy about $n$ cells in total. That does not change the $O(n \log n)$ average, but it is wasted work: those cells are built by `quick l` only to be copied immediately.

The cure is the same one that turned naive reverse into `rev_app`: add an accumulator. Define `quik (xs, sorted)` to mean "sort `xs` and put the result **in front of** `sorted`". In symbols, the intended specification is
$$\texttt{quik}\,(xs, \mathit{sorted}) = \texttt{quick}\ xs \mathbin{@} \mathit{sorted}.$$

```ocaml
# let rec quik = function
    | ([], sorted) -> sorted
    | ([x], sorted) -> x :: sorted
    | (a :: bs, sorted) ->
        let rec part = function
          | (l, r, []) -> quik (l, a :: quik (r, sorted))
          | (l, r, x :: xs) ->
              if x <= a then part (x :: l, r, xs)
              else part (l, x :: r, xs)
        in
        part ([], [], bs);;
val quik : 'a list * 'a list -> 'a list = <fun>
# quik ([6; 3; 8; 1; 5; 9; 2; 7], []);;
- : int list = [1; 2; 3; 5; 6; 7; 8; 9]
```

The crucial line is `quik (l, a :: quik (r, sorted))`. Read it from the inside out: first sort `r` in front of `sorted`, then put the pivot `a` in front of that, then sort `l` in front of the result. Everything in `l` is at most `a`, which is less than everything in `r`, which comes before `sorted`, so the result is in order, and **no list is ever appended**. To sort a list, call `quik (xs, [])`.

Why does the specification hold? Unfold it in the recursive case:
$$\texttt{quick}\,(a :: bs) \mathbin{@} s = \big(\texttt{quick}\ l \mathbin{@} (a :: \texttt{quick}\ r)\big) \mathbin{@} s = \texttt{quick}\ l \mathbin{@} \big(a :: (\texttt{quick}\ r \mathbin{@} s)\big),$$
using the associativity of append and $(a :: u) \mathbin{@} s = a :: (u \mathbin{@} s)$. By the induction hypothesis (strong induction on length, as before) $\texttt{quick}\ r \mathbin{@} s = \texttt{quik}\,(r, s)$ and then $\texttt{quick}\ l \mathbin{@} t = \texttt{quik}\,(l, t)$. That is exactly what the code computes.

The comparisons are the same as `quick` (the partitioning is identical); only the allocation of cells is reduced. In the course's measurements this is a modest constant-factor gain, which is the right expectation: removing an append that costs $O(n)$ per level from an algorithm that already does $O(n)$ comparisons per level saves a constant factor, not a complexity class. The lesson is the **technique**: an accumulator that holds "everything that will come after this", so results can be consed on rather than appended.

Pause and predict: in `quik`, why must `quik (r, sorted)` be evaluated before the outer `quik (l, …)` can do its work? (Because the outer call needs the list to put its result in front of. OCaml evaluates the argument first, which is exactly right here.)

# Merging and mergesort
**Merging.** Merging takes two lists that are each already sorted and produces one sorted list containing all their elements. It is easy because the smallest remaining element of the result must be the smaller of the two heads.

```ocaml
# let rec merge = function
    | ([], ys) -> ys
    | (xs, []) -> xs
    | (x :: xs, y :: ys) ->
        if x <= y then x :: merge (xs, y :: ys)
        else y :: merge (x :: xs, ys);;
val merge : 'a list * 'a list -> 'a list = <fun>
# merge ([1; 4; 9], [2; 3; 10; 12]);;
- : int list = [1; 2; 3; 4; 9; 10; 12]
```

Each comparison outputs one element and removes it from its list. When one list runs out, the other is returned whole without any more comparisons. So merging lists of lengths $m$ and $n$ takes:
- at most $m + n - 1$ comparisons (if the lists interleave until only one element remains, as in `merge ([1; 3; 5; 7], [2; 4; 6])`, which takes 6);
- at least $\min(m, n)$ comparisons (if every element of the shorter list is output first, as in `merge ([1; 2; 3], [4; 5; 6; 7])`, which takes 3).

For `merge ([1; 4; 9], [2; 3; 10; 12])` above: 1 vs 2, 4 vs 2, 4 vs 3, 4 vs 10, 9 vs 10, then `[]` is reached: 5 comparisons.

`merge` is not tail recursive (the cons waits for the recursive call), so it uses stack proportional to the length of its result. In the course this is accepted for clarity.

**Top-down mergesort.** To sort a list, split it into two halves, sort each half recursively, and merge the results.

```ocaml
# let rec tmergesort = function
    | [] -> []
    | [x] -> [x]
    | xs ->
        let k = List.length xs / 2 in
        let l = tmergesort (take k xs) in
        let r = tmergesort (drop k xs) in
        merge (l, r);;
val tmergesort : 'a list -> 'a list = <fun>
# tmergesort [6; 3; 8; 1; 5; 9; 2; 7];;
- : int list = [1; 2; 3; 5; 6; 7; 8; 9]
```

Here `take` and `drop` are the functions from the lists lesson: `take k xs` is the first `k` elements and `drop k xs` is the rest. The case `[x]` is essential. Without it, a one-element list would give `k = 0`, so `take 0 [x] = []` and `drop 0 [x] = [x]`, and `tmergesort [x]` would call `tmergesort [x]` again for ever.

::: viz steps | Tracing `tmergesort [6; 3; 8; 1; 5; 9; 2; 7]`. Press Next to go down the splits and back up the merges, keeping a running count of comparisons. Notice that the splitting does no comparisons at all: all the work is in the merges, and each level of merging handles all 8 elements.
**Split.** $n = 8$, so $k = 4$: sort `[6; 3; 8; 1]` and `[5; 9; 2; 7]` separately. Splitting uses `List.length`, `take` and `drop`, but no comparisons. Running total: 0.
--- step
**Split again, down to single elements.** `[6; 3; 8; 1]` becomes `[6; 3]` and `[8; 1]`, then `[6]`, `[3]`, `[8]`, `[1]`. Likewise `[5; 9; 2; 7]` becomes `[5]`, `[9]`, `[2]`, `[7]`. A one-element list is already sorted. Running total: 0.
--- step
**Merge pairs (level 1).** `merge ([6], [3])` gives `[3; 6]` (1 comparison). `merge ([8], [1])` gives `[1; 8]` (1). `merge ([5], [9])` gives `[5; 9]` (1). `merge ([2], [7])` gives `[2; 7]` (1). Running total: 4.
--- step
**Merge pairs (level 2).** `merge ([3; 6], [1; 8])`: 3 vs 1 outputs 1, 3 vs 8 outputs 3, 6 vs 8 outputs 6, then `[8]` is left: 3 comparisons, giving `[1; 3; 6; 8]`. `merge ([5; 9], [2; 7])`: 5 vs 2, 5 vs 7, 9 vs 7, then `[9]` is left: 3 comparisons, giving `[2; 5; 7; 9]`. Running total: 10.
--- step
**Final merge (level 3).** `merge ([1; 3; 6; 8], [2; 5; 7; 9])`: the heads alternate, 1, 2, 3, 5, 6, 7, 8, and then `[9]` is left. That is 7 comparisons, the maximum $4 + 4 - 1$. Result `[1; 2; 3; 5; 6; 7; 8; 9]`. Running total: **17**.
--- step
**Compare with the bound.** $\lceil \log_2 8! \rceil = \lceil \log_2 40320 \rceil = 16$, so this run used just one comparison more than the theoretical minimum for the worst case. Three levels, each costing at most 8 comparisons: never more than $8 \times 3 = 24$.
:::

**Cost.** Let $W(n)$ be the worst-case number of comparisons. Sorting the halves costs $W(\lfloor n/2 \rfloor) + W(\lceil n/2 \rceil)$, and merging them costs at most $n - 1$:
$$W(1) = 0, \qquad W(n) = W(\lfloor n/2 \rfloor) + W(\lceil n/2 \rceil) + (n - 1).$$
For $n$ a power of 2 this solves exactly to $W(n) = n \log_2 n - n + 1$ (proved in a worked example below), so mergesort is $O(n \log n)$ **in the worst case**, matching the lower bound up to a constant factor close to 1. Unlike quicksort, it has no bad inputs: the split is always even, whatever the data. On `[1; …; 1000]` it made 4,932 comparisons, on the same list reversed 5,044, and on `rs` 120,392 (the worst-case formula for $n = 10{,}000$ gives 123,617 and the lower bound is 118,459).

The other work is also $O(n \log n)$: at each of the $\log_2 n$ levels, `List.length`, `take` and `drop` together walk over every element a constant number of times. The recursion depth of `tmergesort` itself is only about $\log_2 n$, but `merge` is not tail recursive and needs stack proportional to the length of the lists it merges, up to $n$ at the top level.

**Bottom-up mergesort.** A second way to organise the same idea avoids splitting altogether: turn the list into $n$ one-element lists, merge them in pairs to get $n/2$ lists of length 2, merge those in pairs, and so on until one list remains. It does the same comparisons as the top-down version on lengths that are powers of two, and it does not need `List.length`, `take` or `drop`. Some textbooks call this a "bottom-up" or "straight" merge sort. Exercises sometimes ask you to write it; the key helper is a function that merges adjacent pairs in a list of lists.

# Comparing the algorithms
Here are the three algorithms side by side, with the counts measured on the test data in this lesson.

| | Insertion sort | Quicksort | Mergesort |
|---|---|---|---|
| Best case | $n - 1$ (sorted input) | about $n \log_2 n$ (even splits) | about $\frac12 n \log_2 n$ |
| Average case | about $n^2/4$ | about $1.39\,n \log_2 n$ | about $n \log_2 n$ |
| Worst case | $n(n-1)/2$ (reversed input) | $n(n-1)/2$ (sorted input) | about $n \log_2 n - n + 1$ |
| `[1..1000]` | 999 | 499,500 | 4,932 |
| `rs` (10,000 random) | 25,146,194 | 158,058 | 120,392 |
| Stable? | yes | no (as written) | yes |

Three lessons stand out.

1. **The class matters more than the constant.** On random data quicksort made about 31% more comparisons than mergesort, but both were over 150 times better than insertion sort. Timed in the OCaml bytecode toplevel on the machine used to check this lesson, insertion sort took 1.33 seconds on `rs`, against about 0.011 seconds for quicksort and 0.015 seconds for mergesort. The course notes report similar ratios from older machines on which insertion sort took minutes.
2. **The input matters.** Insertion sort is the fastest of the three on sorted or nearly sorted data, and naive quicksort is the slowest. "Average case" assumes a random order, and real data is often far from random (it may be the output of a previous sort with a few new items added).
3. **Comparisons are not everything.** Quicksort makes more comparisons than mergesort on average, yet in-place array quicksort is often the fastest sort in practice because its inner loop is tiny and it uses memory efficiently. On lists the difference is smaller, and mergesort's guaranteed $O(n \log n)$ makes it the standard choice: OCaml's own `List.sort` is a mergesort.

::: viz plot x=2:64 y=0:2100 | Comparisons against $n$: the steep curve is insertion sort's or quicksort's worst case $n(n-1)/2$, the middle curve is insertion sort's average $c \cdot n(n-1)/4$ with $c = 1$, and the lowest is $n \log_2 n$. Find where the average insertion sort curve crosses $n \log_2 n$: just below $n = 18$, so for very short lists insertion sort is competitive. Now drag $c$ down to 0.5, as if insertion sort ran twice as fast per comparison, and notice that the quadratic still overtakes $n \log_2 n$, now near $n = 45$. However small you make $c$, the crossing only moves to the right; it never disappears.
y = x*(x - 1)/2
y = c*x*(x - 1)/4
y = x*ln(x)/ln(2)
param c = 1 [0.1, 2]
:::

That last point is why practical library sorts are **hybrids**: they use mergesort or quicksort for large lists, and switch to insertion sort for very short pieces (often below 10 to 30 elements), where its low overhead wins.

Pause and predict: you are given a list of 100,000 exam scores that is already sorted except that 20 new scores have been added at the front. Which of the three algorithms in this lesson would you use, and why? (Insertion sort: each new score is inserted with at most 100,000 comparisons, and the already sorted part costs about one comparison per element, so roughly $20 \times 10^5 + 10^5 \approx 2 \times 10^6$ in the worst case, and much less if the new scores are small. Naive quicksort would be close to its quadratic worst case on such nearly sorted data.)

# Sorting by any order, and stability
**Polymorphic comparison and its limits.** All the sorts above use `<=`, which OCaml defines on almost every type. It compares integers and floats numerically, strings in dictionary order by character code, and tuples and lists from the left:

```ocaml
# compare (2, "b") (2, "a");;
- : int = 1
# (3, 1) < (3, 2);;
- : bool = true
# compare "Zebra" "apple";;
- : int = -1
```

The built-in function `compare x y` returns a negative integer if `x` is less, zero if equal, and a positive integer if greater. Notice the last example: `"Zebra"` comes before `"apple"`, because all capital letters have smaller character codes than all lower-case ones. Polymorphic comparison is a fixed, structural order. It is not always the order you want, and it raises an exception on values it cannot compare, such as functions.

**Passing the order as an argument.** The functional answer is to make the order a **parameter**: a function `le` that says when one element should come no later than another. Here is insertion sort rewritten that way.

```ocaml
# let rec insort_by le =
    let rec ins x = function
      | [] -> [x]
      | y :: ys -> if le x y then x :: y :: ys else y :: ins x ys
    in
    function
    | [] -> []
    | x :: xs -> ins x (insort_by le xs);;
val insort_by : ('a -> 'a -> bool) -> 'a list -> 'a list = <fun>
# insort_by (fun x y -> x >= y) [6; 3; 8; 1; 5];;
- : int list = [8; 6; 5; 3; 1]
```

The type now reads: give me an ordering on `'a` and a list of `'a`, and I will give you a sorted list of `'a`. Passing `(fun x y -> x >= y)` sorts into **descending** order, with no change to the algorithm. A function that takes another function as an argument is called **higher order**; this is a preview of the next topic but one, where it becomes the main idea.

OCaml's library does the same: `List.sort` takes a comparison function in the style of `compare` (returning an integer), so `List.sort compare xs` sorts ascending and `List.sort (fun x y -> compare y x) xs` sorts descending:

```ocaml
# List.sort compare [3; 1; 2];;
- : int list = [1; 2; 3]
# List.sort (fun x y -> compare y x) [3; 1; 2];;
- : int list = [3; 2; 1]
```

**Sorting records by a key.** Suppose we have names with marks and want them in decreasing order of mark. The order looks only at the second component:

```ocaml
# let by_mark (_, m1) (_, m2) = m1 >= m2;;
val by_mark : 'a * 'b -> 'c * 'b -> bool = <fun>
# insort_by by_mark [("Ana", 62); ("Ben", 71); ("Cal", 62); ("Dee", 80)];;
- : (string * int) list =
[("Dee", 80); ("Ben", 71); ("Ana", 62); ("Cal", 62)]
```

(The type of `by_mark` is very general because the names are ignored; OCaml only insists that the two marks have the same type.)

**Stability.** Ana and Cal both have 62. In the input Ana came first, and in the output Ana still comes first. A sort is **stable** if elements that are equal under the ordering keep their original relative order. Stability matters whenever you sort by one key after another. If you first sort by name and then stably sort by mark, people with the same mark remain in alphabetical order; with an unstable sort that work is lost.

Which of our sorts are stable?
- **Insertion sort is stable.** `insort` inserts elements from the back, so when `ins x` is called, every element already sorted came **after** `x` in the input. Since `ins` puts `x` in front of the first `y` with `le x y`, it goes in front of any equal elements, which is exactly where it was originally.
- **Mergesort is stable**, because `merge` takes from the left list when the heads are equal (`x <= y`), and the left list holds the elements that came first.
- **Quicksort as written is not stable.** The partition conses elements onto the front of `l` and `r`, reversing their order, and the pivot is placed after every element equal to it:

```ocaml
# quick_by by_mark [("Ana", 62); ("Ben", 71); ("Cal", 62); ("Dee", 80)];;
- : (string * int) list =
[("Dee", 80); ("Ben", 71); ("Cal", 62); ("Ana", 62)]
```

Here `quick_by` is `quick` with `<=` replaced by a parameter `le`, exactly as for `insort_by`. Cal now comes before Ana. OCaml's library provides `List.stable_sort` when you need the guarantee (in the current library `List.sort` happens to be the same mergesort, but only `stable_sort` promises stability).

**Two kinds of comparison function.** Be careful to distinguish a **boolean** ordering `le : 'a -> 'a -> bool` (as in `insort_by`, meaning "may come first") from an **integer-valued** comparison `cmp : 'a -> 'a -> int` (as in `List.sort`, negative, zero or positive). Exam questions use both; read the type in the question.

# How this is assessed
Sorting appears in Foundations of Computer Science exercises and examination questions in a few recurring forms. Here is a method for each.

**Type 1: trace an algorithm.** "Show the steps of `quick [4; 7; 1; 6; 3]`" or "How many comparisons does `merge` make on these lists?". Method: write each call on its own line with its arguments, keep the pivot or the heads visible, and count comparisons as you go. For `quick`, remember that the partitioned parts come out reversed. For `insort`, remember that elements are inserted from the back.

**Type 2: best, worst and average cases.** "For which inputs does `insort` take $O(n)$ time?" or "Give an input of length 6 on which `quick` makes the most comparisons." Method: identify what controls the cost (how far `ins` walks; how evenly the pivot splits), describe the input that makes it cheapest or most expensive, then write and solve the recurrence: $C(n) = C(n-1) + (n-1)$ for lopsided splits and walks to the end; $T(n) = 2T(n/2) + n$ for even splits.

**Type 3: write or modify a sort.** "Write selection sort", "Make `merge` sort into decreasing order", "Make `tmergesort` take a comparison function". Method: decide the base cases first (`[]` and usually `[x]`), make sure every recursive call is on a smaller list, and change only the comparison when the order changes. Selection sort and bubble sort appear as exercises in the course notes; both are $O(n^2)$ in every case if written straightforwardly.

**Type 4: prove something.** "Prove that `ins x ys` is sorted when `ys` is sorted", "Prove that `W(n) = n log2 n - n + 1` for powers of two", or "Prove that any comparison sort needs at least $\log_2 n!$ comparisons". Method: state the claim precisely, choose the induction (structural for `ins`, strong on length for `quick`, on $k$ where $n = 2^k$ for mergesort recurrences), and justify each line. For the lower bound, the decision-tree argument is the expected answer: $n!$ leaves, at most $2^h$ leaves at height $h$.

**Type 5: compare and recommend.** "Which sort would you use for data that is nearly sorted? For a list of a million random records? When equal keys must keep their order?" Method: name the algorithm, give its cost on that kind of input with a reason, and mention stability or stack depth if relevant.

Examiners reward precise counts (not just "it is $O(n^2)$" but "$\frac{n(n-1)}{2}$ comparisons, because the $k$-th insertion walks past all $k$ elements"), correct boundary cases (the empty list, a single element), and clear statements of what is assumed (distinct elements, random order).

# Worked examples
::: example d1 | Tracing insertion sort and counting comparisons
Trace `insort [3; 1; 2]`, showing every call of `ins`, and count the comparisons made.
--- solution
`insort` sorts the tail first, so the calls unwind like this:

`insort [3; 1; 2]`
`= ins 3 (insort [1; 2])`
`= ins 3 (ins 1 (insort [2]))`
`= ins 3 (ins 1 (ins 2 (insort [])))`
`= ins 3 (ins 1 (ins 2 []))`
`= ins 3 (ins 1 [2])` (inserting into `[]`: 0 comparisons)
`= ins 3 [1; 2]` (compare 1 with 2: `1 <= 2`, so 1 goes in front: 1 comparison)
`= 1 :: ins 3 [2]` (compare 3 with 1: `3 <= 1` is false: 1 comparison)
`= 1 :: 2 :: ins 3 []` (compare 3 with 2: false: 1 comparison)
`= 1 :: 2 :: [3] = [1; 2; 3]`

Total: **3 comparisons**. The element 3 was the largest and was inserted last, so it walked past both other elements. This agrees with the general picture: the input has 2 inversions (3 before 1, and 3 before 2), and the walks past them cost 2 comparisons; the one remaining comparison is the one that stopped the insertion of 1.
:::

::: example d2 | The cost of merging
(a) How many comparisons does `merge ([1; 3; 5; 7], [2; 4; 6])` make? (b) And `merge ([1; 2; 3], [4; 5; 6; 7])`? (c) Prove that merging sorted lists of lengths $m \ge 1$ and $n \ge 1$ takes at most $m + n - 1$ and at least $\min(m, n)$ comparisons.
--- solution
(a) The heads alternate: 1 vs 2 (output 1), 3 vs 2 (output 2), 3 vs 4 (output 3), 5 vs 4 (output 4), 5 vs 6 (output 5), 7 vs 6 (output 6). Now the second list is empty and `[7]` is returned with no comparison. **6 comparisons**, which is $4 + 3 - 1$.

(b) 1 vs 4, 2 vs 4, 3 vs 4 each output an element of the first list; then the first list is empty and `[4; 5; 6; 7]` is returned whole. **3 comparisons**, which is $\min(3, 4)$.

(c) Each comparison outputs exactly one element. Comparisons happen only while both lists are non-empty.

*Upper bound.* When the merging stops, at least one element remains (the last element of the non-exhausted list, which is output without comparison), since the last comparison removes an element from just one list and the other must still be non-empty. So at most $m + n - 1$ elements are output by comparisons, hence at most $m + n - 1$ comparisons.

*Lower bound.* Comparisons continue until one list is empty. While both lists are non-empty, an element leaves a list only by being output after a comparison. So for the first list to become empty, all $m$ of its elements must have been output by comparisons, and for the second, all $n$ of its elements. Whichever empties first, at least $\min(m, n)$ comparisons have been made. Both bounds are achieved, by (a) and (b).
:::

::: example d2 | The worst case of quicksort
(a) How many comparisons does `quick [1; 2; 3; …; n]` make? Set up and solve the recurrence. (b) Evaluate it for $n = 1000$. (c) Name another input of length 5 that is equally bad, and say how the stack depth behaves.
--- solution
(a) The pivot is the head, 1, which is the smallest element. Partitioning compares it with the other $n - 1$ elements and puts them all in `r`; `l` is empty. So `quick l` costs nothing and `quick r` sorts `[2; 3; …; n]`, which has the same form with $n - 1$ elements. Writing $C(n)$ for the cost,
$$C(1) = 0, \qquad C(n) = C(n - 1) + (n - 1).$$
Unrolling, $C(n) = (n-1) + (n-2) + \cdots + 1 + 0 = \frac{n(n-1)}{2}$, which is $O(n^2)$.

(b) $C(1000) = \frac{1000 \times 999}{2} = 499{,}500$ comparisons, which matches the measured count.

(c) The reversed list `[5; 4; 3; 2; 1]` is equally bad: the head is always the largest, so every element goes into `l` and `r` is empty, giving the same recurrence and $\frac{5 \times 4}{2} = 10$ comparisons. In both cases the recursion goes $n$ calls deep before reaching a base case, so the stack depth is $O(n)$, compared with about $\log_2 n$ for even splits.
:::

::: example d2 | The lower bound for five elements
Show that every comparison sort needs at least 7 comparisons, in the worst case, to sort 5 distinct elements. Does `tmergesort` achieve this?
--- solution
There are $5! = 120$ possible input orders, and a correct algorithm must reach a different leaf of its decision tree for each, so the tree has at least 120 leaves. A binary tree of height $h$ has at most $2^h$ leaves. Since $2^6 = 64 < 120$, height 6 is not enough, and since $2^7 = 128 \ge 120$, height 7 is not ruled out. So at least **7 comparisons** are needed in the worst case: $\lceil \log_2 120 \rceil = \lceil 6.907 \rceil = 7$.

For `tmergesort` on 5 elements, the split is into 2 and 3 elements. Using the worst-case recurrence $W(n) = W(\lfloor n/2 \rfloor) + W(\lceil n/2 \rceil) + n - 1$: $W(1) = 0$, $W(2) = 1$, $W(3) = W(1) + W(2) + 2 = 3$, $W(5) = W(2) + W(3) + 4 = 1 + 3 + 4 = 8$. So mergesort can need **8**, one more than the bound. It is known that 7 comparisons do suffice for 5 elements (by a cleverer method called merge insertion), so the bound is achieved, but not by mergesort.
:::

::: example d3 | Solving the mergesort recurrence exactly
Let $W(1) = 0$ and $W(n) = 2W(n/2) + n - 1$ for $n$ a power of 2 with $n \ge 2$. Prove that $W(n) = n \log_2 n - n + 1$, and use it to state the worst-case number of comparisons made by `tmergesort` on 8 and on 1024 elements.
--- solution
Write $n = 2^k$ and prove $P(k)$: $W(2^k) = k\,2^k - 2^k + 1$, by induction on $k \ge 0$.

*Base case* $k = 0$: $W(1) = 0$ and $0 \cdot 1 - 1 + 1 = 0$. True.

*Inductive step.* Assume $P(k)$. Then
$$W(2^{k+1}) = 2W(2^k) + 2^{k+1} - 1 \quad\text{(recurrence)}$$
$$= 2\big(k\,2^k - 2^k + 1\big) + 2^{k+1} - 1 \quad\text{(hypothesis)}$$
$$= k\,2^{k+1} - 2^{k+1} + 2 + 2^{k+1} - 1 = k\,2^{k+1} + 1.$$
The target is $(k+1)2^{k+1} - 2^{k+1} + 1 = k\,2^{k+1} + 1$. These agree, so $P(k+1)$ holds, and by induction $P(k)$ holds for all $k \ge 0$. Since $k = \log_2 n$, $W(n) = n \log_2 n - n + 1$. $\blacksquare$

For $n = 8$: $8 \times 3 - 8 + 1 = 17$, which is exactly the count in the trace of `tmergesort [6; 3; 8; 1; 5; 9; 2; 7]`. For $n = 1024$: $1024 \times 10 - 1024 + 1 = 9217$. Compare the lower bound $\lceil \log_2 1024! \rceil$, which is 8,770 (and the estimate $1024 \times 10 - 1.44 \times 1024 \approx 8763$ is close): mergesort is within about 5% of optimal.
:::

::: stretch | Counting inversions in O(n log n)
An **inversion** in a list is a pair of positions $i < j$ whose elements satisfy $x_i > x_j$. (a) Show that a list of $n$ elements has at most $\binom{n}{2}$ inversions, and say which list achieves it. (b) Explain why insertion sort cannot count inversions faster than $O(n^2)$ in the worst case if it removes them one at a time. (c) Modify mergesort so that it returns the sorted list **and** the number of inversions, in $O(n \log n)$ time. Check that `[6; 3; 8; 1; 5; 9; 2; 7]` has 13 inversions.
--- solution
(a) There are $\binom{n}{2} = \frac{n(n-1)}{2}$ pairs of positions, and each is either an inversion or not, so there are at most $\binom{n}{2}$ inversions. A strictly decreasing list has every pair inverted, so it achieves the maximum.

(b) Each step of insertion sort's walk (moving `x` past a smaller element `y` that came after it) removes exactly one inversion. A decreasing list has $\binom{n}{2}$ inversions, so any method that removes them one per step takes $\Omega(n^2)$ steps on it.

(c) The key observation: when merging sorted halves `l` and `r`, the inversions **between** the halves are pairs $(x, y)$ with $x$ in `l`, $y$ in `r`, and $x > y$. When `merge` outputs an element $y$ of `r` because $y < x$ for the current head $x$ of `l`, then $y$ is also smaller than every element remaining in `l` (they are all at least $x$). So $y$ forms an inversion with **every** element still in `l`, and we can count them all at once by adding the number of elements remaining in `l`. To avoid recomputing that length, pass it as an argument `n`:

```ocaml
let rec merge_inv n xs ys =
  match (xs, ys) with
  | ([], ys) -> (ys, 0)
  | (xs, []) -> (xs, 0)
  | (x :: xs', y :: ys') ->
      if x <= y then
        let (m, k) = merge_inv (n - 1) xs' ys in (x :: m, k)
      else
        let (m, k) = merge_inv n xs ys' in (y :: m, k + n)

let rec sort_inv = function
  | [] -> ([], 0)
  | [x] -> ([x], 0)
  | xs ->
      let k = List.length xs / 2 in
      let (l, a) = sort_inv (take k xs) in
      let (r, b) = sort_inv (drop k xs) in
      let (m, c) = merge_inv k l r in
      (m, a + b + c)
```

In the toplevel:

```text
# sort_inv [6; 3; 8; 1; 5; 9; 2; 7];;
- : int list * int = ([1; 2; 3; 5; 6; 7; 8; 9], 13)
# merge_inv 3 [3; 6; 8] [1; 2; 5];;
- : int list * int = ([1; 2; 3; 5; 6; 8], 8)
```

The total is inversions inside the left half ($a$) plus inside the right half ($b$) plus between them ($c$), and every inversion is of exactly one of these kinds. `merge_inv` does $O(1)$ work per element output, so the cost satisfies the mergesort recurrence and is $O(n \log n)$. (A first attempt that calls `List.length xs` inside `merge_inv` every time an element of `r` is output gives the right answer but can cost $O(n^2)$, which defeats the purpose.) The answer 13 can be checked by hand: 6 is inverted with 3, 1, 5, 2; 3 with 1, 2; 8 with 1, 5, 2, 7; 5 with 2; 9 with 2, 7: $4 + 2 + 4 + 1 + 2 = 13$.
:::

# Common mistakes
- Forgetting the `[x]` case in `tmergesort`. With only `[]` and the general case, a one-element list splits into `[]` and `[x]` and the function loops for ever.
- Thinking `insort` inserts elements from the front. It sorts the tail first, so it inserts the **last** element first; this changes traces and is why it is stable.
- Saying quicksort is $O(n \log n)$ without qualification. It is $O(n \log n)$ on average and $O(n^2)$ in the worst case, which for a head pivot is **sorted** (or reverse sorted) input.
- Saying insertion sort is always $O(n^2)$. Its best case, on sorted input, is $n - 1$ comparisons.
- Claiming the $n \log n$ lower bound applies to all sorting methods. It applies to comparison sorts; counting and radix sorts use extra knowledge of the keys.
- Using $\log_2 n!$ without the ceiling when asked for a whole number of comparisons, or confusing $\log_2 n!$ with $(\log_2 n)!$.
- Writing `merge` with the cases in an order that makes `merge ([], [])` fail, or forgetting that when one list is empty the other is returned without comparisons.
- Reversing the inequality in `ins` or `part` (`<` versus `<=`) and not noticing that it changes stability, or using `x < y` in `merge` (which takes from the right list on ties and breaks stability).
- Believing `quik` reduces the number of comparisons. It removes appends; the partitioning, and so the comparisons, are unchanged.
- Confusing a boolean ordering `'a -> 'a -> bool` with an integer comparison `'a -> 'a -> int` such as `compare`.

# Exam technique
- When tracing, write one call per line, keep the comparison count in the margin, and remember that `part` produces its two parts in reverse order.
- For any cost question, say what you are counting (comparisons, calls, conses), give the recurrence, solve it, and state the class. Precise answers ($\frac{n(n-1)}{2}$, $n \log_2 n - n + 1$) beat bare $O$-classes.
- Always name the input that gives the best or worst case, with a one-line reason ("the head is always the smallest, so one part is empty").
- For the lower bound, the decision-tree argument in four sentences is the expected answer: $n!$ orders, each needs its own leaf, a tree of height $h$ has at most $2^h$ leaves, so $h \ge \log_2 n!$.
- When asked to modify a sort, change as little as possible (often only the comparison) and say so; then check the base cases still work.
- Mention stability whenever a question involves sorting records by a key, and say which of your sorts has it.
- Check small cases (the empty list, one element, two equal elements) before writing your final answer.

# Board notes
- University of Cambridge, Computer Science Tripos Part IA, Foundations of Computer Science (Michaelmas term, OCaml). In the 2025–26 syllabus, lecture 5 is "Sorting": a random number generator, insertion sort, mergesort, quicksort, and their efficiency. The course notes (sections 5.1 to 5.8) use the names `nextrandom`, `ins`, `insort`, `quick`, `quik`, `merge` and `tmergesort`, as this lesson does; the notes' exercises ask for selection sort and bubble sort with their complexities.
- The course notes state the lower bound as $C(n) \ge \log(n!) \approx n \log n - 1.44n$, quicksort's average recurrence as $T(n) = 2T(n/2) + n$ and its worst case as $T(n+1) = T(n) + n$, and mergesort as $O(n \log n)$ comparisons in the worst case. The exact average $2(n+1)H_n - 4n$ for quicksort is a standard result (in Knuth and in most algorithms texts) that goes slightly beyond the notes.
- Paulson's older Standard ML notes cover the same lecture with the same function names; SML writes `fun` where OCaml writes `let rec`, and uses `real` for floats.
- Part IA Algorithms 1 (Lent term) revisits sorting on arrays: in-place quicksort with partitioning, heapsort, and linear-time sorts. OCR A level H446 expects bubble, insertion, merge and quick sort to be traced but not analysed this precisely, and never on immutable lists.

# Connections
- Lists and pattern matching: `take`, `drop`, append and its cost, and accumulators (the step from `quick` to `quik` is the step from `nrev` to `rev_app`).
- Complexity and big O of recursive functions: the recurrences $T(n) = 2T(n/2) + n$ and $T(n) = T(n-1) + n$ solved there are exactly mergesort's and quicksort's.
- Datatypes and trees (next lesson): quicksort's recursion tree is a binary tree, and building a binary search tree by repeated insertion does the same comparisons as quicksort with head pivots.
- Higher-order functions: `insort_by` and `List.sort cmp` take functions as arguments, which that lesson makes systematic.
- Proof methods and induction: structural induction proves `ins` and `insort` correct; strong induction on length handles `quick`; induction on $k$ solves recurrences for $n = 2^k$.
- Discrete Mathematics and probability: the average case of quicksort is an expectation over random orders, and $\log_2 n!$ is estimated with Stirling's formula or an integral.

# Summary
- Any comparison sort needs at least $\lceil \log_2 n! \rceil$ comparisons in the worst case, by the decision-tree argument; $\log_2 n! \approx n \log_2 n - 1.44n$, so the bound is $\Theta(n \log n)$. For 3 elements it is 3, for 5 it is 7, for 10,000 it is 118,459.
- `nextrandom` is a linear congruential generator, $x \mapsto 16807x \bmod (2^{31} - 1)$, computed in floats; `randlist` threads the seed through an accumulator, so test data is reproducible.
- Insertion sort (`ins`, `insort`): best $n - 1$ (sorted input), worst $\frac{n(n-1)}{2}$ (reversed input), average about $\frac{n^2}{4}$; cost is the number of inversions plus at most $n - 1$; stable.
- Quicksort (`quick`): partition around the head, sort the parts, join with `@`. Average $2(n+1)H_n - 4n \approx 1.39\, n\log_2 n$; worst $\frac{n(n-1)}{2}$ on sorted input, with stack depth $n$. Not stable as written.
- `quik (xs, sorted) = quick xs @ sorted` removes the appends with an accumulator; same comparisons, fewer cells.
- `merge` takes between $\min(m, n)$ and $m + n - 1$ comparisons; `tmergesort` splits with `take` and `drop` and needs the `[x]` case. Worst case $n \log_2 n - n + 1$ for powers of two: $O(n \log n)$ on every input; stable.
- Measured on 10,000 random numbers: insertion sort 25,146,194 comparisons, quicksort 158,058, mergesort 120,392.
- Pass the order as a function to sort by any key or direction; `List.sort` takes an integer-valued `compare`-style function; stability keeps equal elements in their original order.

# Sources
- University of Cambridge Computer Laboratory, Foundations of Computer Science 2025–26 course page (syllabus, lecture 5 "Sorting") and course notes focs-202526 v1.7, sections 5.1 to 5.8 (How Fast Can We Sort?, Insertion Sort, Quicksort: The Idea and The Code, Append-Free Quicksort, Merging Two Lists, Top-down Merge sort, Summary of Sorting Algorithms) and exercises 5.1 to 5.4: https://www.cl.cam.ac.uk/teaching/2526/FoundsCS/
- L. C. Paulson, Foundations of Computer Science course notes (2007–08, Standard ML), lecture on sorting, from the catalogue entry `cam-founds-old`.
- M. Clarkson et al., *OCaml Programming: Correct + Efficient + Beautiful* (catalogue entry `cs3110`), the chapters on lists and higher-order functions (for `List.sort` and comparison functions) and on efficiency.
- J. Erickson, *Algorithms* (catalogue entry `erickson`), chapter 1 "Recursion", sections on mergesort and quicksort, for the analysis of the recurrences.
- MIT 6.006 Spring 2020 (catalogue entry `mit-6006`), lecture 3 notes "Sorting" and lecture 5 notes "Linear Sorting", for the comparison model, the decision-tree lower bound and counting sort.
- All OCaml code in this lesson was run in the OCaml 4.14.1 toplevel, and every type and value shown was copied from it. The comparison counts and timings were measured by running the same functions with a counter added to each comparison; $\log_2 n!$, the quicksort average formula and the mergesort recurrence values were computed independently in Python.

# Retrieval
Q: What is the lower bound on the worst-case number of comparisons for sorting n distinct elements by comparisons, and why?
A: ⌈log₂ n!⌉, because there are n! orders, each needs its own leaf of the decision tree, and a binary tree of height h has at most 2^h leaves.
Q: Roughly how large is log₂ n!?
A: About n log₂ n − 1.44n, so the bound is Θ(n log n).
Q: How does nextrandom compute the next seed?
A: x ↦ 16807x mod (2³¹ − 1), computed with floats as t −. m *. floor (t /. m).
Q: Best and worst inputs for insort, and the comparison counts?
A: Sorted input: n − 1 comparisons. Reversed input: n(n−1)/2 comparisons.
Q: In which order does insort insert the elements of its input?
A: From the back: it sorts the tail first, so the last element is inserted first.
Q: What is the worst case for quick with the head as pivot, and its cost?
A: Already sorted (or reverse sorted) input: n(n−1)/2 comparisons and recursion depth n.
Q: What is the exact average number of comparisons of quicksort on n distinct elements?
A: 2(n+1)H_n − 4n, about 1.39 n log₂ n.
Q: What does quik (xs, sorted) compute, and what does it save?
A: quick xs @ sorted; it removes the appends but makes the same comparisons.
Q: Minimum and maximum comparisons for merging sorted lists of lengths m and n?
A: At least min(m, n), at most m + n − 1.
Q: Why does tmergesort need the [x] case?
A: Otherwise a one-element list splits into [] and [x], and tmergesort [x] calls itself for ever.
Q: Worst-case comparisons of mergesort for n a power of 2?
A: n log₂ n − n + 1 (17 for n = 8).
Q: What is a stable sort, and which of insort, quick and tmergesort are stable?
A: One that keeps equal elements in their original order; insort and tmergesort are stable, quick as written is not.

# Questions
::: q mcq d1 id=srt-01 sec=1
Why does a functional sort on OCaml lists build a new list rather than swapping elements?
- [ ] Because swapping is slower than consing
- [x] Because OCaml lists are immutable, so their cells cannot be changed
- [ ] Because OCaml has no comparison operators on lists
- [ ] Because recursion cannot be used to swap elements
- [ ] Because sorted lists must be stored in reverse
--- explanation
List cells cannot be modified once made, so a sort returns a new list with the same elements in order (sharing cells where it can). Swapping is not "slower"; it is impossible on immutable lists. Comparisons are available on lists, and recursion is perfectly able to express sorting.
:::

::: q mcq d2 id=srt-02 sec=2
A comparison sort is run on 6 distinct elements. What is the smallest number of comparisons that its worst case can possibly use?
- [ ] 6
- [ ] 9
- [x] 10
- [ ] 15
- [ ] 720
--- explanation
$6! = 720$ orders must reach different leaves, so the decision tree needs height $h$ with $2^h \ge 720$. Since $2^9 = 512 < 720 \le 1024 = 2^{10}$, the answer is $\lceil \log_2 720 \rceil = 10$. 15 is $\binom{6}{2}$, the maximum for insertion sort, not a lower bound; 720 confuses the number of leaves with the height.
:::

::: q numeric d2 id=srt-03 sec=2 kind=detail answer=22 tol=0
What is $\lceil \log_2 10! \rceil$, the lower bound on the worst-case number of comparisons needed to sort 10 distinct elements?
--- explanation
$10! = 3{,}628{,}800$, and $2^{21} = 2{,}097{,}152 < 3{,}628{,}800 \le 4{,}194{,}304 = 2^{22}$, so $\log_2 10! \approx 21.79$ and the bound is 22.
:::

::: q mcq d2 id=srt-04 sec=2 kind=detail
Which statement about the $n \log n$ lower bound is correct?
- [ ] It applies to every sorting algorithm, including counting sort
- [ ] It applies only to the average case, not the worst case
- [x] It applies to algorithms that learn about the input only by two-way comparisons
- [ ] It shows that quicksort is optimal in the worst case
- [ ] It shows that no algorithm can sort a sorted list in fewer than $n \log n$ steps
--- explanation
The decision-tree argument counts yes/no comparisons, so it covers comparison sorts only; counting sort uses extra knowledge of the keys and runs in linear time. It is a worst-case bound (an average-case version also holds), and it says nothing about particular easy inputs: insertion sort sorts a sorted list in $n - 1$ comparisons. Quicksort's worst case is quadratic, far above the bound.
:::

::: q mcq d2 id=srt-05 sec=3
Why does the course compute `nextrandom` with floating-point numbers?
- [ ] Because random numbers must be fractions between 0 and 1
- [x] So that $16807 \times$ seed does not overflow, since a double holds whole numbers exactly up to $2^{53}$
- [ ] Because `mod` is not defined on integers in OCaml
- [ ] Because floats are faster than integers
- [ ] So that the sequence is truly random rather than pseudo-random
--- explanation
The product of 16807 and a seed below $2^{31}$ is below $2^{46}$, which a double represents exactly, so the remainder `t -. m *. floor (t /. m)` is exact. The values produced are whole numbers, not fractions; integer `mod` exists; and the sequence is still completely deterministic.
:::

::: q numeric d1 id=srt-06 sec=3 kind=detail answer=282475249 tol=0
What is `nextrandom (nextrandom 1.0)`? Give the whole number.
--- explanation
`nextrandom 1.0` is $16807$, and $16807 \times 16807 = 282{,}475{,}249$, which is less than $2^{31} - 1$, so no reduction happens.
:::

::: q mcq d2 id=srt-07 sec=4
On which input does `insort` make exactly $n - 1$ comparisons?
- [x] A list already in increasing order
- [ ] A list in decreasing order
- [ ] A list whose elements are all distinct
- [ ] A list in random order
- [ ] No input: it always makes $\frac{n(n-1)}{2}$
--- explanation
`insort` inserts from the back. On increasing input each newly inserted element is smaller than everything already sorted, so each `ins` stops after one comparison: $n - 1$ in all. Decreasing input is the worst case, $\frac{n(n-1)}{2}$.
:::

::: q numeric d2 id=srt-08 sec=4 answer=45 tol=0
How many comparisons does `insort` make on `[10; 9; 8; 7; 6; 5; 4; 3; 2; 1]`?
--- explanation
Decreasing input is the worst case: each inserted element walks past every element already sorted, $0 + 1 + \cdots + 9 = 45 = \frac{10 \times 9}{2}$.
:::

::: q mcq d2 id=srt-09 sec=4 kind=detail
`insort [6; 3; 8; 1; 5]` is evaluated. Which element is the first to be passed to `ins` with a non-empty list?
- [ ] 6
- [ ] 3
- [x] 1
- [ ] 5
- [ ] 8
--- explanation
`insort` sorts the tail first, so the innermost call is `ins 5 []` (an empty list, no comparisons), then `ins 1 [5]`, then `ins 8 …`, `ins 3 …` and finally `ins 6 …`. The first insertion into a non-empty list is of 1.
:::

::: q mcq d2 id=srt-10 sec=5
What are the two lists produced by partitioning in `quick [5; 2; 8; 1; 9; 3]`?
- [ ] `l = [2; 1; 3]`, `r = [8; 9]`
- [x] `l = [3; 1; 2]`, `r = [9; 8]`
- [ ] `l = [1; 2; 3]`, `r = [8; 9]`
- [ ] `l = [2; 1; 3; 5]`, `r = [8; 9]`
- [ ] `l = [3; 1; 2]`, `r = [8; 9]`
--- explanation
The pivot is 5. `part` walks 2, 8, 1, 9, 3, consing each onto `l` (if at most 5) or `r`, so the parts come out reversed: `l = [3; 1; 2]` and `r = [9; 8]`. The pivot itself is in neither part. The options with increasing parts forget the reversal.
:::

::: q numeric d2 id=srt-11 sec=5 answer=14 tol=0
How many comparisons does `quick [6; 3; 8; 1; 5; 9; 2; 7]` make?
--- explanation
Partition around 6: 7 comparisons, giving `[2; 5; 1; 3]` and `[7; 9; 8]`. Then `quick [2; 5; 1; 3]` takes 3, and its call `quick [3; 5]` takes 1; `quick [7; 9; 8]` takes 2, and its call `quick [8; 9]` takes 1. Total $7 + 3 + 1 + 2 + 1 = 14$.
:::

::: q mcq d3 id=srt-12 sec=5 kind=detail
What is the exact expected number of comparisons made by quicksort on a random order of 3 distinct elements?
- [ ] 2
- [ ] $\frac52$
- [x] $\frac83$
- [ ] 3
- [ ] $3 \log_2 3$
--- explanation
The pivot is compared with the other 2 elements. With probability $\frac13$ it is the middle value, the parts have one element each, and nothing more is needed: 2 comparisons. Otherwise one part has 2 elements and needs 1 more: 3 comparisons. The expectation is $\frac13 \cdot 2 + \frac23 \cdot 3 = \frac83$, which agrees with $2(n+1)H_n - 4n = 8 \cdot \frac{11}{6} - 12$.
:::

::: q mcq d2 id=srt-13 sec=5
Why does proving `quick` correct need strong induction on the length of the list rather than ordinary structural induction?
- [ ] Because `quick` is not tail recursive
- [x] Because the recursive calls are on the parts `l` and `r`, not on the tail of the list
- [ ] Because quicksort can take $O(n^2)$ time
- [ ] Because `part` uses an accumulator
- [ ] Because lists of length 1 are a special case
--- explanation
Structural induction gives a hypothesis only for the tail `bs`. The recursive calls are on `l` and `r`, which are shorter than the input but are not its tail, so we assume the result for every shorter list. Tail recursion and running time are irrelevant to the choice of induction.
:::

::: q mcq d2 id=srt-14 sec=6
Which equation describes what `quik` computes?
- [ ] `quik (xs, sorted) = sorted @ quick xs`
- [x] `quik (xs, sorted) = quick xs @ sorted`
- [ ] `quik (xs, sorted) = quick (xs @ sorted)`
- [ ] `quik (xs, sorted) = merge (quick xs, sorted)`
- [ ] `quik (xs, sorted) = rev (quick xs) @ sorted`
--- explanation
`quik` sorts `xs` and puts the result in front of the accumulator, which is why `quik (l, a :: quik (r, sorted))` is correct: `r` sorted goes in front of `sorted`, `a` in front of that, and `l` sorted in front of everything. It does not sort `sorted` itself or merge with it.
:::

::: q mcq d2 id=srt-15 sec=6 kind=detail
Compared with `quick`, what does `quik` change?
- [ ] It reduces the worst case to $O(n \log n)$
- [ ] It makes fewer comparisons on random input
- [x] It makes the same comparisons but performs no appends
- [ ] It becomes stable
- [ ] It becomes tail recursive throughout
--- explanation
The partitioning is identical, so the comparisons are the same and sorted input is still quadratic. Only the copying done by `@` is removed. The partition still reverses elements, so it is not stable, and the nested `quik` calls are not tail calls.
:::

::: q numeric d1 id=srt-16 sec=7 kind=detail answer=5 tol=0
How many comparisons does `merge ([1; 4; 9], [2; 3; 10; 12])` make?
--- explanation
1 vs 2, 4 vs 2, 4 vs 3, 4 vs 10, 9 vs 10: five comparisons output 1, 2, 3, 4, 9. The first list is then empty, so `[10; 12]` is returned without comparisons.
:::

::: q mcq d2 id=srt-17 sec=7
What goes wrong if the case `[x] -> [x]` is removed from `tmergesort`?
- [ ] The result is no longer sorted
- [ ] It raises a `Match_failure` exception
- [x] It never terminates on any list with at least one element
- [ ] It becomes quadratic
- [ ] Nothing: the general case handles it
--- explanation
For a one-element list `k = 1 / 2 = 0`, so `take 0 xs = []` and `drop 0 xs = xs`, and `tmergesort [x]` calls `tmergesort [x]` again for ever. Every longer list eventually splits down to one-element lists, so every non-empty input loops. The general case `xs` matches everything, so there is no match failure.
:::

::: q numeric d2 id=srt-18 sec=7 kind=detail answer=17 tol=0
Using $W(n) = n\log_2 n - n + 1$, what is the worst-case number of comparisons made by `tmergesort` on 8 elements?
--- explanation
$8 \times 3 - 8 + 1 = 17$. The trace of `tmergesort [6; 3; 8; 1; 5; 9; 2; 7]` reaches exactly this: 4 + 6 + 7.
:::

::: q mcq d2 id=srt-19 sec=8
A list of 50,000 records is already sorted. Which sort from this lesson makes the most comparisons on it?
- [ ] `insort`
- [x] `quick` with the head as pivot
- [ ] `tmergesort`
- [ ] They all make the same number
- [ ] It depends only on the record size
--- explanation
Sorted input is naive quicksort's worst case, $\frac{n(n-1)}{2} \approx 1.25 \times 10^9$ comparisons. It is insertion sort's best case ($n - 1$), and mergesort makes about $\frac12 n \log_2 n$ on it.
:::

::: q mcq d2 id=srt-20 sec=8
Why do practical library sorts often switch to insertion sort for very short sublists?
- [ ] Insertion sort has a better worst case than mergesort
- [x] For small $n$ the low overhead of insertion sort beats the $n \log n$ methods, whose advantage only shows for larger $n$
- [ ] Insertion sort is the only stable sort
- [ ] Mergesort cannot sort lists shorter than 10
- [ ] Insertion sort makes fewer than $\log_2 n!$ comparisons
--- explanation
$n(n-1)/4$ is below $n \log_2 n$ until about $n = 18$, and insertion sort's constant factors are small, so it wins on short pieces. Its worst case is worse, mergesort is also stable, and no comparison sort beats $\lceil \log_2 n! \rceil$ in the worst case.
:::

::: q mcq d2 id=srt-21 sec=9 kind=detail
What is the value of `compare "Zebra" "apple"` in OCaml?
- [x] A negative integer, because capital letters have smaller character codes than lower-case letters
- [ ] A positive integer, because "Z" comes after "a" in the alphabet
- [ ] 0, because comparison ignores case
- [ ] A type error, because `compare` needs integers
- [ ] An exception, because the strings have different lengths
--- explanation
Polymorphic comparison on strings uses character codes, and every capital letter (65 to 90) is below every lower-case letter (97 to 122), so "Zebra" is less than "apple" and the result is $-1$. `compare` is polymorphic, and strings of different lengths compare without any problem.
:::

::: q mcq d2 id=srt-22 sec=9
`insort_by le` sorts according to the boolean ordering `le`. Which argument makes it sort a list of integers into decreasing order?
- [ ] `compare`
- [ ] `(fun x y -> compare y x)`
- [x] `(fun x y -> x >= y)`
- [ ] `(fun x y -> x <= y)`
- [ ] `(fun x -> -x)`
--- explanation
`insort_by` expects `le : 'a -> 'a -> bool`, meaning "x may come before y". For decreasing order that is `x >= y`. The two `compare` options return integers, which is the style `List.sort` wants, not `insort_by`; `x <= y` gives increasing order; `fun x -> -x` has the wrong type.
:::

::: q mcq d3 id=srt-23 sec=9 kind=detail
`merge` is changed so that its test is `if x < y` instead of `if x <= y`. What happens to `tmergesort`?
- [ ] It no longer sorts correctly
- [ ] It becomes quadratic
- [x] It still sorts correctly but is no longer stable
- [ ] It becomes stable when it was not before
- [ ] It loops on lists with equal elements
--- explanation
On equal heads the new version takes from the right list first, so equal elements from the right half overtake those from the left half: the order of equal elements is no longer preserved. The output is still sorted and the cost is unchanged.
:::

::: q mcq d2 id=srt-24 sec=10
An exam question asks you to "state, with justification, the worst-case time complexity of `insort`". Which answer earns full marks?
- [ ] "$O(n^2)$."
- [ ] "$O(n \log n)$, because it is a comparison sort."
- [x] "$O(n^2)$: on decreasing input each `ins` walks to the end, so the comparisons are $0 + 1 + \cdots + (n-1) = \frac{n(n-1)}{2}$."
- [ ] "$O(n)$, because each element is inserted once."
- [ ] "$O(n^2)$, because it uses two recursive functions."
--- explanation
A justification names the worst input, explains what it costs and sums the costs. A bare class gets little credit, and "two recursive functions" is not a reason (nested recursion can be linear). $O(n \log n)$ is the lower bound, not insertion sort's cost; $O(n)$ is its best case.
:::

::: q written d2 id=srt-25 sec=4 marks=4
Prove by structural induction on `ys` that if `ys` is sorted then `ins x ys` is sorted. You may assume `ins x ys` contains the elements of `ys` together with `x`.
--- markscheme
- B1 Base case: `ins x [] = [x]`, which is sorted.
- M1 Step, case `x <= y`: result `x :: y :: ys` is sorted since `x <= y` and `y :: ys` is sorted.
- M1 Step, case `x > y`: result `y :: ins x ys`; by the hypothesis `ins x ys` is sorted (since `ys` is sorted, being a tail of a sorted list).
- A1 Argues that the head of `ins x ys` is `x` or the head of `ys`, both at least `y`, so `y :: ins x ys` is sorted; concludes.
--- model
Let $P(ys)$ be: if `ys` is sorted, then `ins x ys` is sorted (for every `x`).

*Base case.* `ins x [] = [x]`, and a one-element list is sorted.

*Step.* Assume $P(ys)$ and suppose `y :: ys` is sorted; then `ys` is sorted and every element of `ys` is at least `y`.
- If `x <= y`, then `ins x (y :: ys) = x :: y :: ys`. This is sorted because `x <= y` and `y :: ys` is sorted.
- If `x > y`, then `ins x (y :: ys) = y :: ins x ys`. By $P(ys)$, `ins x ys` is sorted. Its first element is either `x` (and `x > y`) or the first element of `ys` (which is at least `y`). So `y` is at most the first element of a sorted list, and `y :: ins x ys` is sorted.

So $P(y :: ys)$ holds, and by structural induction $P(ys)$ holds for every list. $\blacksquare$
--- explanation
The delicate point is the second case: you must say why putting `y` in front of `ins x ys` keeps it sorted, which needs the fact that the head of `ins x ys` is one of two things, both at least `y`.
:::

::: q written d3 id=srt-26 sec=5 marks=5
(a) Explain why `quick` with the head as pivot takes $O(n^2)$ comparisons on sorted input, giving and solving a recurrence. (b) Describe a change to the choice of pivot that makes the expected cost $O(n \log n)$ on every input, and explain the cost of making that change on a list.
--- markscheme
- B1 On sorted input the head is the smallest element, so `l` is empty and `r` has the other $n - 1$ elements.
- M1 Recurrence $C(n) = C(n-1) + (n-1)$, $C(1) = 0$.
- A1 Solution $\frac{n(n-1)}{2}$, so $O(n^2)$; also notes stack depth $n$.
- B1 Choose the pivot at random (or as the median of three), so no fixed input is bad and the expected cost is $O(n \log n)$ for every input.
- B1 Notes that on a list, reaching a random or middle element costs $O(n)$, which adds $O(n)$ per call (affordable, since partitioning already costs $O(n)$) but complicates the code.
--- model
(a) If the list is sorted, its head is its smallest element, so every other element is greater and goes into `r`; `l` is empty. Partitioning costs $n - 1$ comparisons, and then `quick r` sorts a sorted list of $n - 1$ elements. So $C(1) = 0$ and $C(n) = C(n - 1) + (n - 1)$, giving $C(n) = (n-1) + (n-2) + \cdots + 1 = \frac{n(n-1)}{2}$, which is $O(n^2)$. The recursion is also $n$ calls deep.

(b) Choose the pivot uniformly at random from the list (or take the median of the first, middle and last elements). With a random pivot, every rank is equally likely whatever the input, so the analysis of the average case applies to each input separately: the expected cost is $2(n+1)H_n - 4n = O(n\log n)$. On a list, finding the $k$-th element costs $O(k)$, so selecting the pivot adds $O(n)$ work per call; since partitioning already costs $O(n)$ per call, the class is unchanged, but the constant grows and the code is less neat, which is one reason functional programmers prefer mergesort.
--- explanation
The point of randomising is to move the randomness from the data, which an adversary or a habit may control, into the algorithm.
:::

::: q written d3 id=srt-27 sec=7 marks=5
Write a function `merge_desc : int list * int list -> int list` that merges two lists sorted in **decreasing** order into one list sorted in decreasing order, and use it to describe how `tmergesort` would be changed to sort into decreasing order. State the maximum number of comparisons `merge_desc` makes on lists of lengths 4 and 5, and give an example input that needs that many.
--- markscheme
- B1 Base cases `([], ys) -> ys` and `(xs, []) -> xs`.
- B1 Recursive case outputs the larger head first, with `x >= y` taking from the left (stable).
- B1 `tmergesort` changed only by calling `merge_desc` in place of `merge`.
- B1 Maximum $4 + 5 - 1 = 8$ comparisons.
- B1 A correct interleaving example, such as `([8; 6; 4; 2], [9; 7; 5; 3; 1])`, or another input whose merge leaves only one element uncompared.
--- model
```ocaml
let rec merge_desc = function
  | ([], ys) -> ys
  | (xs, []) -> xs
  | (x :: xs, y :: ys) ->
      if x >= y then x :: merge_desc (xs, y :: ys)
      else y :: merge_desc (x :: xs, ys)
```
To sort into decreasing order, `tmergesort` is unchanged except that its last line becomes `merge_desc (l, r)`: the halves come back in decreasing order and are merged so. Each comparison outputs one element, and at least one element is output without comparison at the end, so at most $4 + 5 - 1 = 8$ comparisons are made. For example `merge_desc ([8; 6; 4; 2], [9; 7; 5; 3; 1])` compares 8/9, 8/7, 6/7, 6/5, 4/5, 4/3, 2/3, 2/1, outputting 9, 8, 7, 6, 5, 4, 3, 2, and returns `[1]` without a comparison: 8 comparisons.
--- explanation
Only the direction of the test changes. Using `>=` rather than `>` keeps the merge stable, for the same reason that `<=` does in `merge`.
:::
