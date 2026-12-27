---
id: tmua.paper-2-the-logic-of-arguments.order-of-quantifiers
title: Order of quantifiers
version: 1
updated: 2026-12-27
minutes: 100
---
# Objectives
- Read a statement with two or more quantifiers strictly from left to right, and say exactly what it claims.
- Explain why "for all $x$ there exists $y$" allows $y$ to depend on $x$, while "there exists $y$ such that for all $x$" demands one $y$ that works for every $x$.
- Prove that "there exists $y$ such that for all $x$, P($x$, $y$)" implies "for all $x$ there exists $y$ such that P($x$, $y$)", and give a counterexample to the converse.
- Know when the order does **not** matter: two quantifiers of the same kind can always be swapped.
- Use the game picture (the challenger chooses for "for all", you choose for "there exists") and the grid picture over a finite domain to decide truth quickly.
- Handle parameters, domains and English wordings that hide the order, and apply a reliable method to every TMUA question type on this topic.

# Prerequisites
- The meaning of "for all", "for some" and "there exists" with one variable, and that "for some" means "for at least one" (the lesson *For all, for some, there exists*).
- How to prove a "for all" statement (a general argument) and a "there exists" statement (one checked witness), and how to disprove each.
- Basic facts about real numbers, integers and quadratics: completing the square and the discriminant.

# Why the order of quantifiers matters
Compare these two sentences.

> Every student in the class has a favourite song.
>
> There is a song that is every student's favourite.

They use the same words: "every student", "a song", "favourite". Yet they say completely different things. The first is almost certainly true of any class you have been in. The second would be a remarkable coincidence. The only difference is the **order** in which the two quantities, "every student" and "some song", are introduced.

Mathematics is full of statements with two quantifiers, and the difference between them is exactly this difference. The TMUA *Notes on Logic and Proof* make the point with a pair of statements about square roots:

- **S1**: for all positive real $x$, there exists a real $y$ such that $y^2 = x$.
- **S2**: there exists a real $y$ such that, for all positive real $x$, $y^2 = x$.

S1 is true: whatever positive number you name, it has a square root. S2 is false: it claims there is one single number whose square is 1, and is also 2, and is also 3, and so on, all at once. In the words of the Notes, when "for all" and "there exists" appear together, "the order in which they appear is very important".

This is examined directly. The TMUA specification (Arg3) lists "for all", "for some" and "there exists" as terms you must understand, and Paper 2 regularly sets questions in which the options differ only in the order of their quantifiers. It is also one of the most important ideas you will carry into a Cambridge Computer Science degree: the definition of a limit, of continuity, of an algorithm running in $O(n^2)$ time, and of a function being onto, are all statements with several quantifiers in a definite order. Getting the order wrong changes the meaning entirely.

Pause and predict: is the statement "for every real number $x$ there is a real number $y$ with $y > x$" true? Is "there is a real number $y$ such that for every real number $x$, $y > x$" true? Decide both before reading on.

# Reading left to right: the game
The single most useful rule in this lesson is the one the Notes give: read the statement **from left to right**, and deal with each quantifier in turn. "Only once we have dealt with the first phrase can we then deal with the second phrase."

A vivid way to do this is to treat every quantified statement as a **game between two players**:

- **You** are trying to show the statement is true.
- **The challenger** is trying to show it is false.

Read the quantifiers in order. Each "for all $x$" is a move by the **challenger**, who picks any $x$ in the domain they like, trying to make things hard for you. Each "there exists $y$" is a move by **you**: you pick a $y$, trying to make the final condition hold. When the quantifiers run out, check the condition. If it holds, you win. The statement is **true** exactly when you have a strategy that wins **whatever** the challenger does.

This matches the Notes' own informal reading of the two quantifiers: "for all" means "you can pick ANY $x$ you want ... and then the corresponding statement will be true", while "there exists" is "issuing a challenge: you are challenged to FIND an $x$".

The game makes the importance of order obvious, because in any game it matters who moves first. A later player **sees** the earlier moves and can respond to them. An earlier player must commit without knowing what is coming.

Play the game for the prediction above.

- "For every real $x$ there is a real $y$ with $y > x$." The challenger moves first and names $x$, say $x = 1000$. You see it and reply $y = 1001$. Whatever $x$ they name, you reply $y = x + 1$. You always win, so the statement is **true**.
- "There is a real $y$ such that for every real $x$, $y > x$." Now **you** move first and must commit to a $y$, say $y = 10^{100}$. The challenger sees it and replies $x = y + 1$. Then $y > x$ fails. Whatever $y$ you choose, the challenger beats it with $x = y$ (or anything bigger). The challenger always wins, so the statement is **false**.

Same condition, $y > x$, same two variables, opposite answers. The only change is who moves first.

# For all, then there exists: the answer may depend
Consider the general shape

$$\text{for all } x,\ \text{there exists } y \text{ such that } \mathrm{P}(x, y).$$

Unpack it one quantifier at a time. The outer part says: for each value of $x$, the inner statement "there exists $y$ such that P($x$, $y$)" is true. That inner statement is about one particular $x$. So for each $x$ separately we need some $y$ that works **for that $x$**. Different values of $x$ may need different values of $y$, and that is perfectly allowed.

A helpful way to write this down is to give the choice a name. If the statement is true, then for each $x$ we can pick a suitable $y$, and the choice is a **rule** taking $x$ to $y$. Writing $y = f(x)$ for that rule, the statement says

$$\text{there is a rule } f \text{ such that, for all } x,\ \mathrm{P}(x, f(x)).$$

The rule is your **strategy** in the game. For "for all real $x$ there exists real $y$ with $x + y = 0$", the strategy is $f(x) = -x$: for each $x$, the answer $y = -x$ works, and it is different for different $x$. For S1, the strategy is $f(x) = \sqrt{x}$. In Cambridge Part IB *Logic and Proof* such a rule is called a **Skolem function**; for the TMUA, "$y$ may depend on $x$" is the phrase to remember.

To **prove** a "for all ... there exists" statement, then, you take an arbitrary $x$ and **construct** a $y$, usually by a formula in $x$, and check that it works. To **disprove** it, you find one $x$ for which no $y$ at all works, and you must prove that none does.

For example, "for all real $x$, there exists real $y$ such that $xy = 1$" is false. The challenger plays $x = 0$, and then $xy = 0 \ne 1$ for every $y$. One bad $x$ is enough. But "for all **non-zero** real $x$, there exists real $y$ such that $xy = 1$" is true, with strategy $y = 1/x$. Notice how the domain of $x$ changed the verdict; we will return to domains later.

# There exists, then for all: one answer for everything
Now the reverse shape:

$$\text{there exists } y \text{ such that, for all } x,\ \mathrm{P}(x, y).$$

The outer part says there is some value of $y$ for which the inner statement "for all $x$, P($x$, $y$)" is true. So we need **one fixed** $y$, chosen **before** any $x$ is considered, that works for **every** $x$ simultaneously. Such a $y$ is sometimes called **uniform**: the same answer serves all questions.

To **prove** such a statement, you name the $y$ first and then prove that it works for an arbitrary $x$. To **disprove** it, you must show that **every** $y$ fails, which means that for each $y$ there is an $x$ that breaks it. (That last sentence is itself a "for all ... there exists" statement; this is the negation, which is studied in the lesson on negating quantified statements.)

Some "there exists ... for all" statements are true, and the true ones are usually about a special value:

- "There exists a real $y$ such that for all real $x$, $xy = 0$." True: take $y = 0$.
- "There exists a real $y$ such that for all real $x$, $x + y = x$." True: take $y = 0$, the additive identity.
- "There exists a positive integer $m$ such that for all positive integers $n$, $m \le n$." True: take $m = 1$, the least element.

And many are false because no single value can serve everyone:

- "There exists a real $y$ such that for all real $x$, $x + y = 0$." False: such a $y$ would have to equal $-x$ for every $x$, so it would equal $-1$ and also $-2$.
- S2 from the Notes, for the same reason.

A good habit: when you meet "there exists $y$ such that for all $x$", ask yourself **"what is the special value?"** If you can think of one (0, 1, the smallest element, the largest element), test it. If the condition plainly needs $y$ to change with $x$, the statement is false, and you should find the $x$ that beats each $y$.

# Which order is stronger: a proof
The two orders are not independent. One always implies the other.

> **Theorem.** If "there exists $y$ such that for all $x$, P($x$, $y$)" is true, then "for all $x$ there exists $y$ such that P($x$, $y$)" is true.

The idea is simple. If one $y$ works for everybody, then in particular each $x$ has a $y$ that works for it: the same one.

::: viz steps | A proof that "there exists ... for all" implies "for all ... there exists". Before each step, predict the next line, and notice where the single value $y_0$ is used.
Assume that there exists $y$ such that for all $x$, P($x$, $y$). Call one such value $y_0$. So for all $x$, P($x$, $y_0$).
--- step
We want to prove "for all $x$ there exists $y$ such that P($x$, $y$)". So let $x$ be **arbitrary**.
--- step
By the assumption, P($x$, $y_0$) holds for this $x$, because it holds for every $x$.
--- step
So there **does** exist a $y$ (namely $y = y_0$) with P($x$, $y$). In game terms: your strategy is to ignore the challenger and always play $y_0$.
--- step
Since $x$ was arbitrary, for all $x$ there exists $y$ such that P($x$, $y$). $\blacksquare$ The converse fails: S1 is true but S2 is false.
:::

The **converse** of the theorem is false in general. To show that, one counterexample is enough: take the domain of both variables to be the real numbers and P($x$, $y$) to be "$y > x$". Then "for all $x$ there exists $y$ with $y > x$" is true, but "there exists $y$ such that for all $x$, $y > x$" is false, as the game showed.

So "there exists ... for all" is the **stronger** statement. In set language: whenever the $\exists\forall$ version is true, the $\forall\exists$ version is true, but not the other way round. It is worth stating the consequences plainly, because TMUA questions test both:

- If you are **told** that a $\exists\forall$ statement is true, you may conclude the corresponding $\forall\exists$ statement is true.
- If you are **told** that a $\forall\exists$ statement is **false**, you may conclude the corresponding $\exists\forall$ statement is false too (this is the contrapositive of the theorem).
- If a $\forall\exists$ statement is true, the $\exists\forall$ statement might be true or false: you must check.

A word on what "corresponding" means. The two statements must quantify the **same** variables over the **same** domains with the **same** condition, and the variable that is under "there exists" in one must be under "there exists" in the other. The theorem moves the "there exists $y$" from the front to the back; it does not swap which variable is which. "There exists $y$ such that for all $x$, P($x$, $y$)" corresponds to "for all $x$ there exists $y$ such that P($x$, $y$)", and **not** to "for all $y$ there exists $x$ such that P($x$, $y$)", which is a different statement altogether.

Pause and predict: suppose you know that "there exists a positive integer $m$ such that for every positive integer $n$, $m$ divides $n$" is true (it is: $m = 1$). What can you conclude about "for every positive integer $n$ there exists a positive integer $m$ such that $m$ divides $n$"? (It is true, by the theorem. Indeed $m = 1$ or $m = n$ both work.)

# Same kind of quantifier: order does not matter
Everything so far concerned a **mixed** pair: one "for all" and one "there exists". When both quantifiers are of the **same kind**, the order does not matter at all.

- "For all $x$, for all $y$, P($x$, $y$)" and "for all $y$, for all $x$, P($x$, $y$)" are equivalent. Both say that P holds for **every pair** $(x, y)$. In the game, the challenger makes both moves, so it does not matter which one they announce first.
- "There exists $x$ such that there exists $y$ with P($x$, $y$)" and "there exists $y$ such that there exists $x$ with P($x$, $y$)" are equivalent. Both say that P holds for **at least one pair**. You make both moves.

Here is a short proof of the first. Suppose "for all $x$, for all $y$, P($x$, $y$)". Take any $y$ and any $x$. By assumption P($x$, $y$) holds. As $y$ and $x$ were arbitrary, "for all $y$, for all $x$, P($x$, $y$)". The reverse direction is identical with the letters swapped. The proof for two "there exists" is similar: a witness pair $(x_0, y_0)$ for one order is a witness pair for the other.

This is why mathematicians happily write "for all real $x$ and $y$" or "there exist integers $m$ and $n$": with quantifiers of one kind, a block of them can be merged and read as a statement about pairs.

The danger is in a **block of mixed** quantifiers. "For all $x$, for all $y$, there exists $z$" may be rearranged as "for all $y$, for all $x$, there exists $z$" (swapping the two "for all"s inside their block), but not as "for all $x$, there exists $z$, for all $y$" (which moves $z$ before $y$, so $z$ may no longer depend on $y$). The safe rule:

> You may reorder quantifiers **within** a run of the same kind. You may **not** move a "there exists" past a "for all" in either direction without changing the meaning.

To be precise about "in either direction": moving a "there exists" to the **left** of a "for all" can only make the statement stronger (by the theorem), and moving it to the right can only make it weaker. Either way, the meaning has in general changed.

# A grid picture over a finite domain
When both variables range over a small finite set, you can **see** the difference between the two orders. Take $x$ and $y$ in $\{1, 2, 3\}$ and draw a 3 by 3 grid: one row for each $x$, one column for each $y$. Put a tick in the square at row $x$, column $y$ whenever P($x$, $y$) is true.

For example, let P($x$, $y$) be "$x + y$ is divisible by 3". The pairs that work are $(1, 2)$, $(2, 1)$ and $(3, 3)$.

::: viz svg | The grid for "$x + y$ is divisible by 3" on $\{1, 2, 3\}$. Every row has a tick, so "for all $x$ there exists $y$" is true. No column is full, so "there exists $y$ such that for all $x$" is false. Notice that each row's tick is in a different column: the $y$ depends on $x$.
<svg viewBox="0 0 360 260" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif" font-size="15">
<text x="200" y="22" fill="currentColor" text-anchor="middle" font-weight="700">y</text>
<text x="20" y="150" fill="currentColor" font-weight="700">x</text>
<text x="140" y="48" fill="currentColor" text-anchor="middle">1</text>
<text x="200" y="48" fill="currentColor" text-anchor="middle">2</text>
<text x="260" y="48" fill="currentColor" text-anchor="middle">3</text>
<text x="92" y="95" fill="currentColor" text-anchor="middle">1</text>
<text x="92" y="155" fill="currentColor" text-anchor="middle">2</text>
<text x="92" y="215" fill="currentColor" text-anchor="middle">3</text>
<g fill="none" stroke="currentColor" stroke-width="1.5">
<rect x="110" y="60" width="60" height="60"/><rect x="170" y="60" width="60" height="60"/><rect x="230" y="60" width="60" height="60"/>
<rect x="110" y="120" width="60" height="60"/><rect x="170" y="120" width="60" height="60"/><rect x="230" y="120" width="60" height="60"/>
<rect x="110" y="180" width="60" height="60"/><rect x="170" y="180" width="60" height="60"/><rect x="230" y="180" width="60" height="60"/>
</g>
<g fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round">
<path d="M185 92 l10 12 l20 -26"/>
<path d="M125 152 l10 12 l20 -26"/>
<path d="M245 212 l10 12 l20 -26"/>
</g>
</svg>
:::

Now read the four statements straight off the grid:

| Statement | What it means on the grid | Here |
|---|---|---|
| for all $x$, for all $y$ | every square is ticked | false |
| there exists $x$, there exists $y$ | at least one square is ticked | true |
| for all $x$, there exists $y$ | **every row** contains a tick | true |
| there exists $y$ such that for all $x$ | **some column** is completely ticked | false |

The grid shows the theorem of the previous section at a glance. If some column is full, then every row has a tick in that column, so every row has a tick. But every row can have a tick without any column being full, exactly as in this grid, where the ticks are spread out along a "diagonal".

There are two more mixed orders, with $x$ and $y$ playing swapped roles: "for all $y$ there exists $x$" (every **column** contains a tick) and "there exists $x$ such that for all $y$" (some **row** is full). With four mixed orders and two variables it is easy to lose track, so the grid is a reliable fallback: draw it, tick it, then read the rows and columns.

You can also see the two statements as long "and"s and "or"s. With $x, y \in \{1, 2\}$, write $p_{12}$ for "P(1, 2) is true", and so on. Then

$$\forall x\, \exists y:\quad (p_{11} \text{ or } p_{12}) \text{ and } (p_{21} \text{ or } p_{22}),$$
$$\exists y\, \forall x:\quad (p_{11} \text{ and } p_{21}) \text{ or } (p_{12} \text{ and } p_{22}).$$

The first is "row 1 has a tick and row 2 has a tick"; the second is "column 1 is full or column 2 is full". (The symbols $\forall$ for "for all" and $\exists$ for "there exists" are not required by the TMUA specification, but they are a convenient shorthand and you will see them in every university course.)

::: viz truthtable vars=p11,p12,p21,p22 | Each row of this table is one possible 2 by 2 grid ($p_{12}$ means the square at $x = 1$, $y = 2$ is ticked). Column 1 is "for all $x$ there exists $y$"; column 2 is "there exists $y$ such that for all $x$". Find the two rows where column 1 is T but column 2 is F, and draw their grids. Then check that no row has column 2 T and column 1 F.
(p11 or p12) and (p21 or p22)
(p11 and p21) or (p12 and p22)
:::

Of the 16 possible grids, 9 make the first statement true (each row can be ticked in 3 non-empty ways, and $3 \times 3 = 9$) and 7 make the second true. The 2 grids that separate them are exactly the two "diagonal" patterns, ticks at $(1, 1)$ and $(2, 2)$ only, or at $(1, 2)$ and $(2, 1)$ only.

# The domain of each variable
With two variables there are two domains, and each is part of the statement. Changing either one can change the verdict, and the effect often depends on the order.

Take the condition "$x \le y$" and the statement

$$\text{there exists } x \text{ such that for all } y,\ x \le y.$$

This says there is a **least element**: a single $x$ that is less than or equal to everything. Its truth depends entirely on the domain (the same set for both variables here):

- Positive integers: **true**, with $x = 1$.
- All integers: **false**, because whatever $x$ you choose, $y = x - 1$ beats it.
- Positive real numbers: **false**, because whatever positive $x$ you choose, $y = x/2$ is positive and smaller.
- Non-negative real numbers: **true**, with $x = 0$.

Now swap the order and make the inequality strict:

$$\text{for all } y,\ \text{there exists } x \text{ such that } x < y.$$

This says "nothing is the smallest": below every element there is a smaller one.

- Positive integers: **false**, because the challenger plays $y = 1$, and no positive integer is less than 1.
- All integers: **true**, with $x = y - 1$.
- Positive real numbers: **true**, with $x = y/2$.
- Non-negative real numbers: **false**, because the challenger plays $y = 0$.

Notice the pattern: the second statement is true exactly when the first is false. That is no accident. "For all $y$ there exists $x$ with $x < y$" is the **negation** of "there exists $x$ such that for all $y$, $x \le y$" (once you swap the names of the two variables). The rule for negating mixed quantifiers is the subject of the next lesson.

Some TMUA questions give the variables **different** domains, for example "for every real number $x$ there exists an integer $n$ such that $n > x$". This is true: take $n = \lfloor x \rfloor + 1$, the integer just above $x$. Its swapped version, "there exists an integer $n$ such that for every real number $x$, $n > x$", is false, since $x = n$ beats any $n$. Always write down the domain of **each** variable separately before you start.

# Parameters: "for all $k$" and "there exists $k$"
Many TMUA questions involve a family of equations or functions with a **parameter**, such as $k$ or $c$, and then quantify over both the parameter and the variable. The parameter is just another variable, and the order rules apply in full.

Take $f(x) = x^2 + cx$, where $c$ and $x$ are real. Consider four statements.

1. **For all $c$ there exists $x$ such that $x^2 + cx < 0$.** For $c \ne 0$, take $x = -c/2$: then $x^2 + cx = \tfrac{c^2}{4} - \tfrac{c^2}{2} = -\tfrac{c^2}{4} < 0$. But the challenger can play $c = 0$, and then $x^2 + cx = x^2 \ge 0$ for every $x$. So the statement is **false**, with $c = 0$ the counterexample.
2. **For all non-zero $c$ there exists $x$ such that $x^2 + cx < 0$.** **True**, by the strategy $x = -c/2$ just found.
3. **There exists $x$ such that for all $c$, $x^2 + cx \ge 0$.** **True**: take $x = 0$, the special value, which gives $0 \ge 0$ for every $c$.
4. **There exists $x$ such that for all $c$, $x^2 + cx < 0$.** **False**: at $x = 0$ the expression is 0, and for $x \ne 0$ the challenger plays $c = 0$ to get $x^2 > 0$.

::: viz plot x=-5:5 y=-6:8 | Move c. For every non-zero c, part of the curve dips below the x-axis, between 0 and $-c$, so some x makes $x^2 + cx < 0$. At c = 0 the dip vanishes. Notice the point (0, 0) never moves: x = 0 is the single value that works for every c in statement 3.
y = x^2 + c*x
param c = 2 [-4, 4]
:::

There is a second, very common kind of parameter question: "**for which values of $k$** is the statement '...' true?" Here $k$ is not quantified inside the statement at all. It is fixed first, from outside, and then the statement is read with that $k$. In game terms, the question setter picks $k$ before the game begins, and you must report every $k$ for which you would win. So "for which $k$ is it true that for all real $x$, $x^2 + kx + 4 > 0$?" means: find all $k$ such that, with $k$ fixed, the "for all $x$" holds. The answer is $-4 < k < 4$, from the discriminant $k^2 - 16 < 0$.

Pause and predict: for which real $k$ is "for all real $x$ there exists real $y$ such that $y^2 = x^2 + k$" true? (Fix $k$. For each $x$ we need $x^2 + k \ge 0$, so that it has a real square root. This holds for all $x$ exactly when $k \ge 0$; if $k < 0$, the challenger plays $x = 0$. So the answer is $k \ge 0$.)

# Order of quantifiers in English
English hides the order of quantifiers in ways mathematics does not, and TMUA questions exploit this. The Notes warn that although "for all" may be placed at the end of a statement, mixing it with "for some" or "there exists" in that way is "very unwise". Here is why.

> There is a positive integer $m$ with $m > n$ for all positive integers $n$.

Does this mean "there exists $m$ such that for all $n$, $m > n$" (false: no integer is bigger than every integer)? Or does it mean "for all $n$ there exists $m$ with $m > n$" (true)? The trailing "for all" makes it genuinely ambiguous. Written mathematics avoids this by putting every quantifier **in front**, in the intended order.

When you translate English, look for these signals.

- "**Every** A has **a** B", "each A has **some** B", "for any A we can find a B": this is $\forall\exists$, and the B may depend on the A. "Every positive number has a square root" is S1.
- "There is **a** B that **every** A ...", "some B works for **all** A", "a **single** B", "one and the **same** B", "a B **independent of** A", "**uniformly**": this is $\exists\forall$. "There is a number that is bigger than every integer" is $\exists\forall$ and false.
- "**Any**" is the most dangerous word in English logic. "There is a number less than any positive integer" naturally means $\exists\forall$ (there is a number $y$ such that for every positive integer $n$, $y < n$; true, with $y = 0$). But "the result holds for any $n$" means "for all $n$". When "any" appears, rewrite the sentence with "for all" and "there exists" in front before deciding.
- A **definite** phrase such as "the same", "a fixed", "a constant" almost always signals that the "there exists" has come first.

A worked translation. "Every positive integer has a prime factor larger than any of its other prime factors." Ignore the word "any" for a moment: this says for every positive integer $n$ (greater than 1) there exists a prime $p$ dividing $n$ such that for every other prime $q$ dividing $n$, $p > q$. The order is $\forall n\, \exists p\, \forall q$. It is true (take $p$ to be the largest prime factor), and $p$ depends on $n$ but not on $q$.

The pair from the start of the lesson, written in standard form:

- "Every student has a favourite song": for all students $s$, there exists a song $t$ such that $t$ is a favourite of $s$.
- "There is a song that is every student's favourite": there exists a song $t$ such that for all students $s$, $t$ is a favourite of $s$.

The first may be true with each student naming a different song. The second needs one song that suits everybody.

# Three quantifiers and beyond
The same left-to-right reading works for any number of quantifiers. Each "there exists" may depend on **every** variable introduced to its **left**, and on nothing to its right.

**Density.** Consider

$$\text{for all real } a \text{ and } b \text{ with } a < b,\ \text{there exists real } c \text{ such that } a < c < b.$$

The challenger picks the pair $a < b$; you then pick $c$, and you may use both. Take $c = \tfrac{a + b}{2}$: since $a < b$, we get $a = \tfrac{a + a}{2} < \tfrac{a + b}{2} < \tfrac{b + b}{2} = b$. So the statement is **true**: between any two different real numbers there is another. Over the **integers** the same statement is false, because the challenger plays $a = 1$, $b = 2$, and no integer lies strictly between. And the version with $c$ first, "there exists $c$ such that for all $a < b$, $a < c < b$", is false over any domain with more than one element, since no single $c$ lies between every pair.

**Eventually always.** Statements of the form

$$\text{there exists } N \text{ such that for all } n > N,\ \mathrm{P}(n)$$

say that P holds "from some point on". For example, "there exists a positive integer $N$ such that for all integers $n > N$, $2^n > n^3$" is true. Checking small cases, $2^n \le n^3$ for every $n$ from 2 to 9 (at $n = 9$, $512 < 729$), but $2^{10} = 1024 > 1000 = 10^3$. From then on the inequality persists: going from $n$ to $n + 1$ doubles $2^n$, but multiplies $n^3$ by $\left(\tfrac{n+1}{n}\right)^3 \le 1.1^3 = 1.331 < 2$ when $n \ge 10$. So $N = 9$ works, and it is the smallest value that does. This $\exists N\, \forall n$ shape is the skeleton of the definition of a limit, which has three quantifiers: for every $\varepsilon > 0$ there exists $N$ such that for all $n > N$, $|a_n - L| < \varepsilon$. Here $N$ may depend on $\varepsilon$ but not on $n$. You do not need limits for the TMUA, but you will meet this exact sentence in your first term at Cambridge, and the skill you are building now is the skill of reading it.

**Onto functions.** A function $f$ from $A$ to $B$ is **onto** (surjective) if for every $b$ in $B$ there exists $a$ in $A$ with $f(a) = b$. That is $\forall b\, \exists a$. Swapping it to "there exists $a$ such that for all $b$, $f(a) = b$" would say $f$ sends one input to every output at once, which is impossible unless $B$ has only one element. Again the swapped order turns a useful idea into nonsense.

With three or more quantifiers the grid picture stops being practical, but the game always works: list the moves in order, note who makes each, and remember that each player sees all earlier moves.

# How TMUA tests this, and a method for each type
**Type 1: "Which of the following statements is true?"** with options that use the same condition in different quantifier orders. Method: for each option, write the quantifiers in order and label each move "challenger" or "me". For $\forall x\, \exists y$, look for a formula $y = f(x)$, then try to break it with awkward $x$ values (0, negatives, the boundary of the domain). For $\exists y\, \forall x$, ask "what is the special value?" and test it; if none exists, find the $x$ that beats each $y$.

**Type 2: "How many of the following are true?"** Settle each statement with a one-phrase reason ("$y = -x$", "$x = 0$ beats it", "$y = 0$ works for all"), and use the theorem to save time: if a $\exists\forall$ statement is true, its $\forall\exists$ partner is true; if a $\forall\exists$ statement is false, its $\exists\forall$ partner is false.

**Type 3: "Which statement is equivalent to ...?"** or "Which must be true, given ...?" Remember: same-kind quantifiers swap freely; mixed ones do not; $\exists\forall$ implies $\forall\exists$ and not conversely. A "must be true" question often has the $\forall\exists$ version as the right answer when you are given the $\exists\forall$ version, and the $\exists\forall$ version as a tempting wrong answer when you are given the $\forall\exists$ version.

**Type 4: domain questions.** "For which of these sets is the statement true?" Solve the condition, then think about special values: least elements, greatest elements, zero, and whether the set is "dense" (between any two elements lies another). Positive integers have a least element; integers and positive reals do not; non-negative reals do.

**Type 5: parameter questions.** Decide first whether the parameter is quantified inside the statement or fixed from outside ("for which $k$"). If fixed, solve for the set of $k$ and check boundary values in the original wording.

**Type 6: translation.** Rewrite the English with every quantifier at the front in the order the sentence intends, watching for "any", "the same" and a trailing "for all". Then evaluate.

A time-saving tip: on Paper 2 you are not asked to write proofs, but you must be sure. One concrete strategy (for $\forall\exists$) or one concrete counter-move (for the challenger) is usually all the certainty you need, and it takes seconds once you have the game habit.

# Worked examples
::: example d1 | Four quick verdicts
Decide whether each statement about real numbers $x$ and $y$ is true or false.

(a) For all $x$ there exists $y$ such that $x + y = 0$.
(b) There exists $y$ such that for all $x$, $x + y = 0$.
(c) There exists $x$ such that for all $y$, $xy = 0$.
(d) There exists $x$ such that for all $y$, $xy = y$.
--- solution
(a) **True.** Given any $x$, take $y = -x$; then $x + y = 0$. Here $y$ depends on $x$, which the order allows.

(b) **False.** Suppose some $y$ worked for every $x$. Then $0 + y = 0$ (taking $x = 0$) gives $y = 0$, and $1 + y = 0$ (taking $x = 1$) gives $y = -1$. A single number cannot be both, so no such $y$ exists.

(c) **True.** Take $x = 0$. Then $xy = 0$ for every $y$.

(d) **True.** Take $x = 1$. Then $xy = y$ for every $y$.

Notice that (c) and (d) are both $\exists\forall$ statements that are true because of a special value (0 and 1). By the theorem, their $\forall\exists$ partners, "for all $y$ there exists $x$ with $xy = 0$" and "for all $y$ there exists $x$ with $xy = y$", are true too, with no further work.
:::

::: example d2 | The domain decides
For each of the domains (i) positive integers, (ii) all integers, (iii) positive real numbers, decide whether each statement is true, where both variables range over the given domain.

P: For all $x$ there exists $y$ such that $y < x$.
Q: There exists $y$ such that for all $x$, $y \le x$.
--- solution
P says "nothing is the smallest". Q says "there is a smallest element".

(i) Positive integers. P is **false**: the challenger plays $x = 1$, and no positive integer is less than 1. Q is **true**: $y = 1$ satisfies $1 \le x$ for every positive integer $x$.

(ii) Integers. P is **true**: take $y = x - 1$. Q is **false**: for any integer $y$, the challenger plays $x = y - 1$, and $y \le y - 1$ fails.

(iii) Positive reals. P is **true**: take $y = x/2$, which is positive and less than $x$. Q is **false**: for any positive $y$, the challenger plays $x = y/2$.

In every domain exactly one of P and Q is true. That is because P is the negation of Q (rename the variables and push the "not" through: "not (there exists $y$ such that for all $x$, $y \le x$)" becomes "for all $y$ there exists $x$ such that $y > x$", which is P with the letters swapped). This is a useful self-check: if you find a statement and its negation both true, you have made an error.
:::

::: example d2 | Translating and judging
Write each sentence in standard form with the quantifiers at the front, and decide whether it is true.

(a) Every positive integer is smaller than some prime.
(b) Some prime is larger than every positive integer.
(c) There is a prime that divides every even number.
--- solution
(a) For all positive integers $n$, there exists a prime $p$ such that $n < p$. **True.** Given $n$, let $p$ be any prime factor of $n! + 1$ (which exists, as $n! + 1 \ge 2$). Every integer $k$ from 2 to $n$ divides $n!$, so leaves remainder 1 when dividing $n! + 1$; hence $p$ is not any of $2, 3, \dots, n$, so $p > n$. This is Euclid's argument that there are infinitely many primes, and the prime found depends on $n$.

(b) There exists a prime $p$ such that for all positive integers $n$, $n < p$. **False.** For any prime $p$, the challenger plays $n = p$, and $p < p$ fails.

(c) There exists a prime $p$ such that for all even numbers $m$, $p$ divides $m$. **True**, with $p = 2$: every even number is $2k$ for some integer $k$.

Statement (b) is (a) with the quantifiers swapped, and the swap turns a theorem into a falsehood. Statement (c) is a true $\exists\forall$ statement because of the special value 2.
:::

::: example d3 | A parameter in both orders
Let $c$ and $x$ be real. Which of these statements are true?

(1) For all $c$ there exists $x$ such that $x^2 + cx + 1 < 0$.
(2) There exists $c$ such that for all $x$, $x^2 + cx + 1 > 0$.
(3) There exists $x$ such that for all $c$, $x^2 + cx + 1 > 0$.
(4) For all $x$ there exists $c$ such that $x^2 + cx + 1 < 0$.
--- solution
(1) For fixed $c$, the quadratic $x^2 + cx + 1$ takes negative values exactly when it has two distinct real roots, that is, when $c^2 - 4 > 0$, so $|c| > 2$. The challenger plays $c = 0$: then $x^2 + 1 \ge 1 > 0$ for all $x$. **False.**

(2) We need one $c$ for which $x^2 + cx + 1 > 0$ for all $x$, that is, $c^2 - 4 < 0$. Take $c = 0$: $x^2 + 1 > 0$ for all $x$. **True.**

(3) Special value: $x = 0$ gives $0 + 0 + 1 = 1 > 0$ for every $c$. **True.**

(4) The challenger plays $x = 0$, and then the expression is $1$ for every $c$, which is not less than 0. **False.** (For every non-zero $x$ a suitable $c$ does exist: rearranging $x^2 + cx + 1 < 0$ gives $cx < -(x^2 + 1)$, so take $c = -\tfrac{x^2 + 2}{x}$, giving $x^2 - (x^2 + 2) + 1 = -1 < 0$. The single value $x = 0$ spoils it.)

So (2) and (3) are true. Notice that (3) being true is consistent with the theorem: its partner "for all $c$ there exists $x$ with $x^2 + cx + 1 > 0$" must also be true, and it is ($x = 0$ again).
:::

::: example d3 | Eventually always
Let S be the statement: "there exists a positive integer $N$ such that for all integers $n > N$, $2^n > n^3$."

(a) Explain why S is true, and find the smallest $N$ for which "for all integers $n > N$, $2^n > n^3$" holds.
(b) Let T be: "for all integers $n > 1$ there exists a positive integer $N$ such that $2^N > N^3$ and $N > n$." Is T true? How does T differ from S?
--- solution
(a) Compute: $2^n \le n^3$ for $n = 2, 3, \dots, 9$ (for example $2^9 = 512 \le 729 = 9^3$), and $2^{10} = 1024 > 1000 = 10^3$. For $n \ge 10$, if $2^n > n^3$ then

$$2^{n+1} = 2 \cdot 2^n > 2n^3 > \left(\tfrac{n+1}{n}\right)^3 n^3 = (n + 1)^3,$$

because $\left(\tfrac{n+1}{n}\right)^3 \le \left(\tfrac{11}{10}\right)^3 = 1.331 < 2$. So by induction $2^n > n^3$ for all $n \ge 10$, which means $N = 9$ works. $N = 8$ does not, since $n = 9 > 8$ fails. So the smallest $N$ is **9**.

(b) T is **true**: given $n > 1$, take $N = \max(n + 1, 10)$, which exceeds $n$ and satisfies $2^N > N^3$ by part (a). T says only that the inequality holds for arbitrarily large $N$ ("infinitely often"), and each $N$ may depend on $n$. S is stronger: it says the inequality holds for **every** $n$ beyond one fixed point ("eventually always"). A statement like "$n$ is even" holds infinitely often but not eventually always, which shows the two ideas really differ.
:::

::: stretch | A curve and a fixed point
Consider the equation $a^2 + ab + b^2 = 1$, where $a$ and $b$ are real.

(a) Show that the statement "for all real $a$ there exists real $b$ such that $a^2 + ab + b^2 = 1$" is false.
(b) Find the largest $k > 0$ for which "for all $a$ with $-k \le a \le k$, there exists real $b$ such that $a^2 + ab + b^2 = 1$" is true.
(c) Show that, for this $k$, the statement "there exists real $b$ such that for all $a$ with $-k \le a \le k$, $a^2 + ab + b^2 = 1$" is false. Does your argument work for every $k > 0$?
--- solution
(a) Fix $a$ and regard the equation as a quadratic in $b$: $b^2 + ab + (a^2 - 1) = 0$. It has a real solution exactly when the discriminant is non-negative:

$$a^2 - 4(a^2 - 1) = 4 - 3a^2 \ge 0, \quad\text{that is,}\quad a^2 \le \tfrac43.$$

The challenger plays $a = 2$: the discriminant is $4 - 12 = -8 < 0$, so no real $b$ exists. The statement is false.

(b) The "for all $a$ in $[-k, k]$" holds exactly when every $a$ in the interval satisfies $a^2 \le \tfrac43$, that is, when $k \le \tfrac{2}{\sqrt3}$. So the largest such $k$ is $\tfrac{2}{\sqrt3} = \tfrac{2\sqrt3}{3} \approx 1.155$. At the endpoint $a = \tfrac{2}{\sqrt3}$ the discriminant is exactly 0, giving the single value $b = -\tfrac{a}{2} = -\tfrac{1}{\sqrt3}$, so the endpoint is included.

(c) Suppose a single $b$ worked for every $a$ in $[-k, k]$. Then, with $b$ fixed, $a^2 + ba + (b^2 - 1) = 0$ is a quadratic equation in $a$ with leading coefficient 1, so it has **at most two** real solutions $a$. But the interval $[-k, k]$ contains infinitely many values of $a$ (for example, three different values $-k$, $0$, $k$ already suffice). So no single $b$ works, and the statement is false. The argument uses only that $k > 0$, so it works for every $k > 0$: the $\exists\forall$ version fails on every interval, even where the $\forall\exists$ version holds.

The moral: in (b) the value of $b$ is allowed to depend on $a$ (it is $b = \tfrac{-a \pm \sqrt{4 - 3a^2}}{2}$), and that dependence is essential.
:::

# Common mistakes
- **Swapping the order without noticing.** Reading "there exists $y$ such that for all $x$" as if it were "for all $x$ there exists $y$". Always write the quantifiers down in order before judging.
- **Letting an early "there exists" depend on a later variable.** In "there exists $y$ such that for all $x$, $y > x$", you cannot choose $y = x + 1$: $x$ has not been chosen when $y$ is fixed. A formula for $y$ in terms of $x$ is legal only when $x$ comes first.
- **Thinking the theorem works both ways.** "There exists ... for all" implies "for all ... there exists", never the reverse in general.
- **Swapping which variable is quantified.** "There exists $y$ for all $x$" corresponds to "for all $x$ there exists $y$", not to "for all $y$ there exists $x$".
- **Believing every reordering changes the meaning.** Two quantifiers of the same kind can always be swapped.
- **Forgetting the domain of each variable**, or assuming both variables share a domain when the question gives them different ones.
- **Being misled by English**, especially by "any" and by a "for all" placed at the end of a sentence.
- **Disproving a $\forall\exists$ statement with a single pair.** To disprove "for all $x$ there exists $y$", you need one $x$ for which **no** $y$ works, which needs an argument about all $y$, not just a few you tried.

# Exam technique
- Label each quantifier "challenger" (for all) or "me" (there exists), then play the game in order. This takes seconds and prevents almost every error.
- For $\forall\exists$, look for a formula for the "there exists" variable in terms of the earlier ones, then test it against awkward values: 0, negative numbers, endpoints of the domain.
- For $\exists\forall$, ask "what is the special value?" and try 0, 1, the least element or the greatest element.
- Use the theorem to cut work in "how many are true" questions: one verdict often settles its partner.
- If you are unsure, shrink the domain in your head to two or three elements and draw the grid.
- A statement and its negation can never both be true. If two options in a question are negations of each other, exactly one of them is true; use that as a check.

# Board notes
- **TMUA**: order of quantifiers falls under Arg3 ("for all", "for some", "there exists") in the content specification, and the *Notes on Logic and Proof* treat it explicitly with the square-root example. Symbolic notation ($\forall$, $\exists$) is not required, and the Notes call the symbolic summary "off-specification", but the ideas are tested frequently on Paper 2.
- **A level (AQA, Edexcel, OCR)**: there is no explicit treatment of quantifier order in any of the A level Mathematics specifications. Proof and disproof by counterexample are required, and A level Further Mathematics proofs by induction implicitly use "for all $n$". So this topic is a genuine step beyond A level, and one where well-prepared TMUA candidates gain an edge.
- **MAT and STEP** do not test logic directly in this way, but their questions are full of "for all $x$ there exists ..." conditions, and misreading one is a common way to lose marks.

# Connections
- *For all, for some, there exists*: the one-variable foundations this lesson builds on.
- *Negating quantified statements*: the next lesson. The negation of "for all $x$ there exists $y$ such that P" is "there exists $x$ such that for all $y$, not P", which swaps the kinds as well as negating the condition.
- *If A then B*: "for all $x$, if A($x$) then B($x$)" is a single quantifier wrapped round an implication; many two-quantifier statements have an implication inside, as in the density example.
- *Necessary and sufficient conditions* and parameter questions: "for which $k$ does the equation have a solution for every ...?" combines both topics.
- Cambridge Part IA *Discrete Mathematics* and Part IB *Logic and Proof*: quantifier order, Skolem functions, and the formal definitions of limits, continuity, injective and surjective functions, and big-O notation ($f$ is $O(g)$ if there exist $C$ and $N$ such that for all $n > N$, $|f(n)| \le C|g(n)|$).

# Summary
- Read quantifiers strictly left to right. Each "there exists" may depend on every variable to its left and on none to its right.
- Game picture: "for all" is the challenger's move, "there exists" is yours; the statement is true when you can always win.
- "For all $x$ there exists $y$": $y$ may change with $x$. "There exists $y$ such that for all $x$": one $y$ for every $x$.
- $\exists y\,\forall x$ implies $\forall x\,\exists y$; the converse fails (for example, with "$y > x$" on the reals).
- Quantifiers of the same kind commute; mixed ones do not.
- On a finite grid: $\forall x\,\exists y$ means every row has a tick; $\exists y\,\forall x$ means some column is full.
- The domain of each variable is part of the statement; least elements and special values decide many $\exists\forall$ questions.
- Put every quantifier at the front, in order, before judging an English sentence.

# Sources
- UAT-UK, *TMUA Content Specification*, section on the logic of arguments: Arg3 ("for all", "for some", "there exists") and Arg4 (negation). Via esat-tmua.ac.uk/prepare.
- UAT-UK, *Notes on Logic and Proof* (June 2025), Logic of Arguments pages 56 to 63: "for all" and "there exists", the section on combining the two (statements S1 and S2, "the order in which they appear is very important", the warning about a trailing "for all"), Exercise N, and the off-specification remark that $\forall\ldots\exists$ is not generally the same as $\exists\ldots\forall$.
- Richard Hammack, *Book of Proof* (3rd edition, free online), Chapter 2, section 2.7 (quantifiers), including the discussion of statements with two quantifiers and the effect of their order.
- MIT 6.042J, *Mathematics for Computer Science* (Lehman, Leighton and Meyer), Chapter 3, section on predicate formulas: order of quantifiers.
- Cambridge Computer Science Part IB *Logic and Proof* lecture notes (Paulson), for quantifier dependence and Skolem functions.

# Retrieval
Q: In what direction do you read a statement with several quantifiers?
A: Left to right, dealing with each quantifier in turn; each "there exists" may depend on the variables to its left.
Q: In the game picture, who chooses the value for "for all x"?
A: The challenger, who tries to make the statement false.
Q: What does "for all x there exists y" allow that "there exists y such that for all x" does not?
A: It allows y to depend on x (a different y for each x).
Q: Which implication always holds between the two mixed orders?
A: "There exists y such that for all x, P(x, y)" implies "for all x there exists y such that P(x, y)".
Q: Give a counterexample to the converse.
A: On the reals with P(x, y): y > x. "For all x there exists y with y > x" is true, but "there exists y with y > x for all x" is false.
Q: When can two quantifiers be swapped without changing the meaning?
A: When they are of the same kind (both "for all" or both "there exists").
Q: On a grid with rows x and columns y, what does "there exists y such that for all x" mean?
A: Some column is completely ticked.
Q: Is "there exists x such that for all y, x ≤ y" true over the positive integers? Over the positive reals?
A: True over positive integers (x = 1); false over positive reals (y = x/2 beats any x).
Q: Which official TMUA example shows quantifier order?
A: The square-root pair: "for all positive real x there exists real y with y² = x" (true) and "there exists real y such that for all positive real x, y² = x" (false).
Q: What is the smallest N such that 2ⁿ > n³ for all integers n > N?
A: N = 9 (2¹⁰ = 1024 > 1000, and 2⁹ = 512 ≤ 729).

# Questions
::: q mcq d1 id=ooq-01 sec=1 kind=detail
The TMUA *Notes on Logic and Proof* compare S1: "for all positive real $x$, there exists a real $y$ such that $y^2 = x$" and S2: "there exists a real $y$ such that, for all positive real $x$, $y^2 = x$". Which is correct?
- [ ] Both are true, because every positive real has a square root.
- [x] S1 is true and S2 is false.
- [ ] S1 is false and S2 is true.
- [ ] Both are false, because negative numbers have no real square root.
- [ ] They are equivalent, because they use the same words.
--- explanation
S1 lets $y$ depend on $x$ ($y = \sqrt{x}$ works), so it is true. S2 needs one $y$ whose square equals every positive number at once, for instance both 1 and 2, which is impossible. The domain of $x$ is positive reals in both, so negative numbers are irrelevant, and the statements are not equivalent because the order differs.
:::

::: q mcq d1 id=ooq-02 sec=2 kind=detail
In the "game" reading of a quantified statement, which of the following is correct?
- [ ] You choose the value of every variable.
- [ ] The challenger chooses the values for "there exists"; you choose the values for "for all".
- [x] The challenger chooses the values for "for all"; you choose the values for "there exists"; each player sees all earlier choices.
- [ ] The players choose in any order they like.
- [ ] Each player chooses without seeing the other's choices.
--- explanation
"For all" means the statement must survive any choice, so an opponent makes it. "There exists" means you need only find one value, so you make it. The moves happen in the order the quantifiers are written, and a later move can respond to earlier ones: that is exactly why order matters.
:::

::: q mcq d2 id=ooq-03 sec=3
Which of the following statements about real numbers is true?
- [ ] For all $x$ there exists $y$ such that $xy = 1$.
- [ ] For all $x$ there exists $y$ such that $y^2 = x$.
- [x] For all $x$ there exists $y$ such that $y^3 = x$.
- [ ] For all $x$ there exists $y$ such that $y^2 = x - 1$.
- [ ] For all $x$ there exists $y$ such that $\dfrac{1}{y} = x$.
--- explanation
Every real number has a real cube root, so $y = \sqrt[3]{x}$ works for every $x$. The others each fail at a specific $x$: $x = 0$ for $xy = 1$ and for $1/y = x$ (no $y$ has $1/y = 0$); $x = -1$ for $y^2 = x$; $x = 0$ for $y^2 = x - 1 = -1$.
:::

::: q mcq d2 id=ooq-04 sec=4
Which of the following statements about real numbers is true?
- [ ] There exists $y$ such that for all $x$, $x + y > x^2$.
- [ ] There exists $y$ such that for all $x$, $xy = x + 1$.
- [x] There exists $y$ such that for all $x$, $x^2 + y \ge 0$.
- [ ] There exists $y$ such that for all $x$, $y > x$.
- [ ] There exists $y$ such that for all $x$, $y \ne x$.
--- explanation
Take $y = 0$ (or any non-negative $y$): $x^2 + y \ge 0$ for every $x$. For $x + y > x^2$, any fixed $y$ fails for large $x$ (for example $x = |y| + 3$ gives $x^2 - x = x(x - 1) \ge 2x > x \ge |y| + 3 > y$). For $xy = x + 1$, $x = 0$ would need $0 = 1$. For $y > x$, the challenger plays $x = y$. For $y \ne x$, the challenger also plays $x = y$.
:::

::: q mcq d2 id=ooq-05 sec=5 kind=detail
For every condition P($x$, $y$) and all domains, which of these implications is always valid?
- [ ] "For all $x$ there exists $y$ with P($x$, $y$)" implies "there exists $y$ such that for all $x$, P($x$, $y$)".
- [x] "There exists $y$ such that for all $x$, P($x$, $y$)" implies "for all $x$ there exists $y$ with P($x$, $y$)".
- [ ] "For all $x$ there exists $y$ with P($x$, $y$)" implies "for all $y$ there exists $x$ with P($x$, $y$)".
- [ ] "There exists $x$ such that there exists $y$ with P($x$, $y$)" implies "for all $x$ there exists $y$ with P($x$, $y$)".
- [ ] None of these is always valid.
--- explanation
If a single $y_0$ works for every $x$, then each $x$ has a working $y$, namely $y_0$. The reverse fails (for example $y > x$ on the reals). The third option swaps which variable is quantified, and fails for "$y = x^2$" on the reals: every $x$ has $y = x^2$, but $y = -1$ has no $x$. The fourth fails whenever P holds for one pair but some $x$ has no partner.
:::

::: q mcq d2 id=ooq-06 sec=5
It is known that the statement "for all $x$ in $A$, there exists $y$ in $B$ such that Q($x$, $y$)" is **false**. Which of the following must also be false?
- [ ] There exists $x$ in $A$ and there exists $y$ in $B$ such that Q($x$, $y$).
- [ ] For all $y$ in $B$, there exists $x$ in $A$ such that Q($x$, $y$).
- [x] There exists $y$ in $B$ such that for all $x$ in $A$, Q($x$, $y$).
- [ ] There exists $x$ in $A$ such that for all $y$ in $B$, Q($x$, $y$).
- [ ] For all $x$ in $A$ there exists $y$ in $B$ such that not Q($x$, $y$).
--- explanation
If "there exists $y$ such that for all $x$, Q" were true, the theorem would make "for all $x$ there exists $y$, Q" true, which it is not. So it must be false (the contrapositive of the theorem). The other options can be true: the given statement fails if just one $x$ has no partner, while other pairs may still satisfy Q.
:::

::: q mcq d1 id=ooq-07 sec=6 kind=detail
Which pair of statements is equivalent for every condition P($x$, $y$)?
- [ ] "For all $x$ there exists $y$, P" and "there exists $y$ such that for all $x$, P".
- [ ] "For all $x$ there exists $y$, P" and "for all $y$ there exists $x$, P".
- [x] "For all $x$, for all $y$, P" and "for all $y$, for all $x$, P".
- [ ] "There exists $x$ such that for all $y$, P" and "for all $y$ there exists $x$, P".
- [ ] "For all $x$, for all $y$, P" and "there exists $x$, there exists $y$, P".
--- explanation
Two quantifiers of the same kind can always be swapped: both versions say P holds for every pair. Every other pair involves moving a "there exists" past a "for all" or changing the kind of a quantifier, which changes the meaning in general.
:::

::: q mcq d2 id=ooq-08 sec=7
Let $x$ and $y$ range over $\{1, 2, 3\}$ and let P($x$, $y$) be "$x < y$". How many of the following are true?

(I) For all $x$ there exists $y$ such that $x < y$.
(II) For all $y$ there exists $x$ such that $x < y$.
(III) There exists $x$ such that for all $y \ne x$, $x < y$.
(IV) There exists $x$ such that there exists $y$ with $x < y$.
- [ ] 0
- [ ] 1
- [x] 2
- [ ] 3
- [ ] 4
--- explanation
(I) is false: $x = 3$ has no larger $y$ (row 3 of the grid is empty). (II) is false: $y = 1$ has no smaller $x$ (column 1 is empty). (III) is true: $x = 1$ is less than both 2 and 3. (IV) is true: $x = 1$, $y = 2$. So exactly 2 are true.
:::

::: q numeric d2 id=ooq-09 sec=7 kind=detail answer=9 tol=0
Let $x$ and $y$ range over $\{1, 2\}$. A condition P($x$, $y$) is any choice of which of the four pairs $(x, y)$ make it true. For how many of the 16 possible conditions is "for all $x$ there exists $y$ such that P($x$, $y$)" true?
--- explanation
The statement needs each of the two rows of the grid to contain at least one tick. A row of two squares can be ticked in $2^2 - 1 = 3$ non-empty ways, and the rows are independent, so there are $3 \times 3 = 9$ conditions. (By comparison, "there exists $y$ such that for all $x$" holds for only 7.)
:::

::: q mcq d2 id=ooq-10 sec=8
For which of these domains (the same for both variables) is "there exists $m$ such that for all $n$, $m \le n$" true?
- [ ] All integers
- [ ] All positive real numbers
- [ ] All rational numbers
- [x] All non-negative real numbers
- [ ] All negative integers
--- explanation
The statement claims a least element. The non-negative reals have one, 0. The integers, rationals and negative integers have no least element (subtract 1 from any candidate), and the positive reals have none either (halve any candidate).
:::

::: q mcq d1 id=ooq-11 sec=8 kind=detail
The statement "for all $y$ there exists $x$ such that $x < y$" is false over the positive integers. Which value of $y$ shows this?
- [ ] $y = 0$
- [x] $y = 1$
- [ ] $y = 2$
- [ ] Every positive integer $y$
- [ ] No single value; it needs infinitely many.
--- explanation
The challenger plays $y = 1$, and no positive integer $x$ satisfies $x < 1$. $y = 0$ is not in the domain. For $y = 2$, the value $x = 1$ works, so 2 does not break the statement. One bad $y$ is enough to make a "for all" false.
:::

::: q mcq d3 id=ooq-12 sec=9
Let $c$ and $x$ be real. Which of the following is true?
- [ ] For all $c$ there exists $x$ such that $x^2 + cx < 0$.
- [ ] There exists $x$ such that for all $c$, $x^2 + cx < 0$.
- [ ] For all $x$ there exists $c$ such that $x^2 + cx < 0$.
- [x] There exists $x$ such that for all $c$, $x^2 + cx \ge 0$.
- [ ] There exists $c$ such that for all $x$, $x^2 + cx > 0$.
--- explanation
$x = 0$ gives $0 \ge 0$ for every $c$. The first fails at $c = 0$ (then $x^2 \ge 0$). The second fails: at $x = 0$ the expression is 0, and for $x \ne 0$ the challenger plays $c = 0$. The third fails at $x = 0$, where the expression is 0 for every $c$. The last fails because $x = 0$ always gives 0, which is not greater than 0.
:::

::: q mcq d2 id=ooq-13 sec=9
For which real values of $k$ is the statement "for all real $x$ there exists real $y$ such that $y^2 = x^2 + k$" true?
- [ ] $k > 0$ only
- [x] $k \ge 0$
- [ ] $k \le 0$
- [ ] All real $k$
- [ ] No real $k$
--- explanation
With $k$ fixed, a real $y$ exists exactly when $x^2 + k \ge 0$. This holds for every $x$ exactly when it holds at the minimum, $x = 0$, that is, $k \ge 0$. At $k = 0$ the choice $y = x$ works, so $k = 0$ is included. If $k < 0$, the challenger plays $x = 0$.
:::

::: q mcq d2 id=ooq-14 sec=10
Which statement says the same as "Every lock in the building can be opened by some key on this ring"?
- [x] For every lock $L$ there exists a key $K$ on the ring such that $K$ opens $L$.
- [ ] There exists a key $K$ on the ring such that for every lock $L$, $K$ opens $L$.
- [ ] For every key $K$ on the ring there exists a lock $L$ such that $K$ opens $L$.
- [ ] There exists a lock $L$ such that every key on the ring opens $L$.
- [ ] There exist a lock $L$ and a key $K$ such that $K$ opens $L$.
--- explanation
"Every lock ... some key" is $\forall L\, \exists K$: each lock has its own key, which may differ from lock to lock. The second option describes a master key, which is a much stronger claim. The third and fourth swap the roles of locks and keys, and the last says only that one lock can be opened.
:::

::: q mcq d2 id=ooq-15 sec=10 kind=detail
Which of these English wordings signals the order "there exists ... for all"?
- [ ] "Each number has a number larger than it."
- [ ] "For any $x$ we can find a $y$ with $y > x$."
- [x] "There is a single number that is larger than every integer."
- [ ] "Every positive real has a square root."
- [ ] "Whatever $x$ is chosen, some $y$ satisfies $y > x$."
--- explanation
"A single number ... every integer" fixes the number first, then quantifies over all integers: $\exists\forall$ (and false). The other four all have the pattern "for each $x$, some $y$", which is $\forall\exists$, with $y$ allowed to depend on $x$.
:::

::: q mcq d2 id=ooq-16 sec=11
Consider D: "for all $a$ and $b$ with $a < b$, there exists $c$ such that $a < c < b$". For which domain (the same for all three variables) is D **false**?
- [ ] The real numbers
- [ ] The rational numbers
- [x] The integers
- [ ] The positive real numbers
- [ ] The real numbers between 0 and 1
--- explanation
Over the integers, $a = 1$, $b = 2$ has nothing strictly between them. In the other domains, $c = \frac{a + b}{2}$ works: it lies strictly between $a$ and $b$, and it stays in the domain (the average of two rationals is rational; of two positive reals is positive; of two numbers between 0 and 1 is between 0 and 1).
:::

::: q numeric d2 id=ooq-17 sec=11 kind=detail answer=9 tol=0
What is the smallest positive integer $N$ such that $2^n > n^3$ for all integers $n > N$?
--- explanation
$2^n \le n^3$ for every $n$ from 2 to 9 ($2^9 = 512 \le 729 = 9^3$), and $2^{10} = 1024 > 1000$. From $n = 10$ on the inequality persists, because doubling beats multiplying by $\left(\frac{n+1}{n}\right)^3 \le 1.331$. So $N = 9$; $N = 8$ fails because of $n = 9$.
:::

::: q mcq d3 id=ooq-18 sec=12
Let $x$ and $y$ be integers. How many of the following statements are true?

(I) For all $x$ there exists $y$ such that $x + y$ is even.
(II) There exists $y$ such that for all $x$, $x + y$ is even.
(III) For all $x$ there exists $y$ such that $xy$ is even.
(IV) There exists $y$ such that for all $x$, $xy$ is even.
- [ ] 0
- [ ] 1
- [ ] 2
- [x] 3
- [ ] 4
--- explanation
(I) True: take $y = x$, since $2x$ is even. (II) False: if $y$ is even, $x = 1$ makes $x + y$ odd; if $y$ is odd, $x = 0$ does. (III) True: take $y = 2$ (or $y = 0$). (IV) True: $y = 2$ makes $xy = 2x$ even for every $x$. So (I), (III) and (IV) are true. Note that (IV) being true makes (III) true by the theorem.
:::

::: q mcq d1 id=ooq-19 sec=3 kind=detail
"For all real $x$ there exists real $y$ such that $x + 2y = 6$" is true. Which rule $y = f(x)$ is a valid strategy?
- [ ] $f(x) = 6 - x$
- [x] $f(x) = \dfrac{6 - x}{2}$
- [ ] $f(x) = 3$
- [ ] $f(x) = 2x - 6$
- [ ] No rule is needed, because one $y$ works for all $x$.
--- explanation
We need $x + 2f(x) = 6$, so $f(x) = \frac{6 - x}{2}$. Check: $x + (6 - x) = 6$. The constant 3 works only when $x = 0$, so there is no single $y$ for all $x$: the answer genuinely depends on $x$.
:::

::: q mcq d2 id=ooq-20 sec=4
Which statement about positive integers is **false**?
- [ ] There exists $m$ such that for all $n$, $m$ divides $n$.
- [ ] There exists $m$ such that for all $n$, $m \le n$.
- [x] There exists $m$ such that for all $n$, $n$ divides $m$.
- [ ] There exists $m$ such that for all $n$, $mn \ge n$.
- [ ] There exists $m$ such that for all $n$, $m + n > n$.
--- explanation
If every positive integer $n$ divided $m$, then $n = m + 1$ would divide $m$, impossible since $m + 1 > m > 0$. The others are true with $m = 1$: 1 divides everything; $1 \le n$; $1 \cdot n \ge n$; $1 + n > n$.
:::

::: q written d2 id=ooq-21 sec=5 marks=4
(a) Prove that for any condition P($x$, $y$), if "there exists $y$ such that for all $x$, P($x$, $y$)" is true, then "for all $x$ there exists $y$ such that P($x$, $y$)" is true.
(b) By choosing a domain and a condition, show that the converse of (a) is false.
--- markscheme
- M1 (a) Names a fixed value $y_0$ from the assumption, with P($x$, $y_0$) for all $x$.
- A1 (a) Takes an arbitrary $x$ and concludes that $y = y_0$ is a $y$ with P($x$, $y$); hence true for all $x$.
- B1 (b) Gives a valid example, for example reals with P($x$, $y$): $y > x$, and shows the $\forall\exists$ version is true (for example $y = x + 1$).
- B1 (b) Shows the $\exists\forall$ version is false for the same example (for any $y$, $x = y$ fails).
--- model
(a) Suppose there is a $y$ such that P($x$, $y$) holds for every $x$; call it $y_0$. Let $x$ be arbitrary. Then P($x$, $y_0$) holds, so there exists a $y$ (namely $y_0$) with P($x$, $y$). Since $x$ was arbitrary, for all $x$ there exists $y$ with P($x$, $y$).
(b) Let both variables range over the real numbers and P($x$, $y$) be "$y > x$". For any $x$, $y = x + 1$ satisfies $y > x$, so "for all $x$ there exists $y$ with $y > x$" is true. But for any $y$, taking $x = y$ gives $y > y$, which is false, so "there exists $y$ such that for all $x$, $y > x$" is false. So the $\forall\exists$ statement does not imply the $\exists\forall$ statement.
--- explanation
The proof in (a) is the "ignore the challenger" strategy: one universal answer is in particular an answer for each question.
:::

::: q written d3 id=ooq-22 sec=9 marks=5
Let $k$, $x$ and $y$ be real numbers.
(a) Find all $k$ for which "for all $x$ there exists $y$ such that $y^2 = x^2 + k$" is true.
(b) Show that for every $k$, the statement "there exists $y$ such that for all $x$, $x^2 + kx + y \ge 0$" is true, giving a suitable $y$ in terms of $k$.
(c) Explain why the $y$ in (b) may depend on $k$ but may not depend on $x$.
--- markscheme
- M1 (a) With $k$ fixed, needs $x^2 + k \ge 0$ for every $x$.
- A1 (a) Concludes $k \ge 0$, including $k = 0$, with $x = 0$ as the counter-move when $k < 0$.
- M1 (b) Completes the square: $x^2 + kx + y = \left(x + \frac{k}{2}\right)^2 + y - \frac{k^2}{4}$.
- A1 (b) Takes $y = \frac{k^2}{4}$ (or any $y \ge \frac{k^2}{4}$) and concludes the expression is $\left(x + \frac k2\right)^2 \ge 0$ for all $x$.
- B1 (c) Explains that $k$ is fixed before $y$ is chosen, while "for all $x$" comes after "there exists $y$", so $y$ must be chosen before $x$.
--- model
(a) Fix $k$. A real $y$ with $y^2 = x^2 + k$ exists exactly when $x^2 + k \ge 0$. If $k \ge 0$ this holds for every $x$, so the statement is true. If $k < 0$, then at $x = 0$ we would need $y^2 = k < 0$, impossible. So the statement is true exactly when $k \ge 0$.
(b) Completing the square, $x^2 + kx + y = \left(x + \frac k2\right)^2 + y - \frac{k^2}{4}$. Take $y = \frac{k^2}{4}$. Then the expression equals $\left(x + \frac k2\right)^2 \ge 0$ for every real $x$.
(c) In (b), $k$ is given first, so the choice of $y$ may use it. But "there exists $y$" comes before "for all $x$", so $y$ is fixed before any $x$ is considered: one value must work for every $x$, and a formula involving $x$ is not allowed.
--- explanation
This question combines an outside parameter with both quantifier orders. The rule is always: a variable may depend only on what is to its left.
:::

::: q written d3 id=ooq-23 sec=11 marks=4
(a) Prove that for all real $a$ and $b$ with $a < b$, there exists a real $c$ with $a < c < b$.
(b) Show that the same statement is false when $a$, $b$ and $c$ range over the integers.
(c) Show that "there exists a real $c$ such that for all real $a$ and $b$ with $a < b$, $a < c < b$" is false.
--- markscheme
- M1 (a) Chooses $c$ in terms of $a$ and $b$, for example $c = \frac{a + b}{2}$.
- A1 (a) Shows $a < c < b$ from $a < b$ (for example $\frac{a+a}{2} < \frac{a+b}{2} < \frac{b+b}{2}$).
- B1 (b) Gives integers $a < b$ with no integer strictly between, for example $a = 1$, $b = 2$.
- B1 (c) For an arbitrary $c$, gives a pair that fails, for example $a = c$, $b = c + 1$ (then $a < c$ fails).
--- model
(a) Let $a < b$ be real and let $c = \frac{a+b}{2}$. Adding $a$ to both sides of $a < b$ gives $2a < a + b$, so $a < c$; adding $b$ gives $a + b < 2b$, so $c < b$. Hence $a < c < b$.
(b) Take $a = 1$ and $b = 2$. There is no integer $c$ with $1 < c < 2$, so the statement fails.
(c) Let $c$ be any real number. Take $a = c$ and $b = c + 1$. Then $a < b$, but $a < c$ is false. So no single $c$ works for all pairs, and the statement is false.
--- explanation
Part (a) is $\forall\forall\exists$, so $c$ may depend on both $a$ and $b$. Part (c) moves $c$ to the front, and the challenger then places the pair to avoid it.
:::

::: q mcq d3 id=ooq-24 sec=12
A function $f$ from the real numbers to the real numbers is called *bounded above* if there exists $M$ such that for all $x$, $f(x) \le M$. Which of the following statements is true of **every** function $f$ from the reals to the reals, and is therefore a different (weaker) property?
- [ ] There exists $x$ such that for all $M$, $f(x) \le M$.
- [x] For all $x$ there exists $M$ such that $f(x) \le M$.
- [ ] For all $M$ there exists $x$ such that $f(x) \le M$.
- [ ] For all $M$ and all $x$, $f(x) \le M$.
- [ ] There exists $M$ such that for all $x$, $f(x) \ge M$.
--- explanation
Swapping the order gives "for all $x$ there exists $M$ with $f(x) \le M$", and $M = f(x)$ always works, so it holds for every function, bounded or not (for example $f(x) = x$). The first option needs one $x$ with $f(x)$ below every $M$, impossible. The third fails for $f(x) = x^2$ with $M = -1$. The fourth is false for every function. The fifth is "bounded below", which fails for $f(x) = x$.
:::

::: q mcq d1 id=ooq-25 sec=2
In "for all real $x$ there exists real $y$ such that $y > x^2$", which value of $y$ would you choose if the challenger picks $x = 3$?
- [ ] $y = 3$
- [ ] $y = 9$
- [x] $y = 10$
- [ ] $y = -10$
- [ ] You must choose $y$ before seeing $x$.
--- explanation
"There exists $y$" comes after "for all $x$", so you see $x = 3$ and respond. You need $y > 9$; $y = 10$ works (in general $y = x^2 + 1$). $y = 9$ fails because the inequality is strict, and $y = 3$ and $y = -10$ are too small.
:::
