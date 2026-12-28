---
id: alm.algebra-and-functions.composite-and-inverse-functions
title: Composite and inverse functions
version: 1
updated: 2026-12-28
minutes: 150
---
# Objectives
- Use the definition of a function, the notation $f(x)$ and $f: x \mapsto \ldots$, and the words domain, range, one-one and many-one correctly.
- Find the range of a function on a given domain, using completing the square, known graphs and monotonic behaviour, and state it in the notation examiners expect.
- Form composite functions such as $fg(x)$, evaluate them, simplify them, solve equations involving them, and find their domains and ranges.
- Decide whether a function has an inverse, restrict a domain so that it does, find $f^{-1}(x)$ algebraically and state its domain and range.
- Sketch $y = f^{-1}(x)$ as the reflection of $y = f(x)$ in $y = x$, and solve $f(x) = f^{-1}(x)$ correctly, knowing when the solutions must lie on $y = x$.
- Recognise self-inverse functions and the standard inverse pairs ($e^x$ and $\ln x$, $x^n$ and $x^{1/n}$, $\sin x$ and $\arcsin x$).

# Prerequisites
- Completing the square and sketching quadratics (the quadratics lesson).
- Rearranging formulae and solving linear and quadratic equations.
- Algebraic fractions (the algebraic fractions lesson), so that expressions like $\dfrac{3}{4x - 1 + 2}$ can be simplified.
- Graph sketching and transformations, especially reflections and the reciprocal graphs with asymptotes (the previous lesson).

# Why functions, composites and inverses matter
**A function is a machine with a rule.** You put a number in, the rule does something to it, and exactly one number comes out. Up to now you have mostly used functions without naming them: "square it and add 3" is a function, and so is "find the sine". This lesson makes the idea precise and then asks two natural questions:

- **What happens if we feed the output of one machine into another?** That is a **composite** function. It is how every complicated formula is built: $\sqrt{x^2 + 1}$ is "square, add 1, then square root", three simple machines in a chain.
- **Can we run a machine backwards?** That is an **inverse** function. If $f$ turns $2$ into $7$, then $f^{-1}$ turns $7$ back into $2$. Logarithms exist because we wanted to run the exponential machine backwards; $\arcsin$ exists because we wanted to undo $\sin$.

**Why the precision matters.** Running a machine backwards only works if no two inputs give the same output. $x^2$ sends both $3$ and $-3$ to $9$, so "undo squaring" cannot know which one to give back. A large part of this topic, and a large share of the marks, is about **domains** and **ranges**: which inputs are allowed and which outputs can occur. Students who can manipulate the algebra but ignore the domain routinely lose a third of the marks on these questions.

**Where it leads.** Composite functions are the structure behind the **chain rule** in differentiation: to differentiate $\sin(x^2)$ you must see it as a composite. Inverse functions explain why $\dfrac{d}{dx}\ln x = \dfrac1x$, why the graph of $\ln x$ is the reflection of $e^x$, and how $\arcsin$, $\arccos$ and $\arctan$ are defined. In computer science, composition is the central operation of functional programming, and an inverse is exactly what an encoder and decoder pair must satisfy.

**Where it is examined.** The specification statements are:

- AQA 7357 B8: "Understand and use composite functions; inverse functions and their graphs."
- Edexcel 9MA0 2.8: the same wording, with guidance that functions are one-one or many-one mappings, that $fg$ means "do $g$ first, then $f$", that $f^{-1}f(x) = ff^{-1}(x) = x$, and that $y = f^{-1}(x)$ is the reflection of $y = f(x)$ in $y = x$.
- OCR H240 1.02u (functions, mappings, domain and range) and 1.02v (composite and inverse functions and their graphs).

This is Year 2 (A level only) content on all three boards, and it is examined almost every year in a multi-part question worth 8 to 12 marks: "state the range of $f$", "find $fg(x)$", "find $f^{-1}(x)$ and state its domain", "solve $fg(x) = \ldots$", "sketch $y = f(x)$ and $y = f^{-1}(x)$ on the same axes".

Pause and predict: if $f(x) = x + 1$ and $g(x) = 2x$, is "add 1 then double" the same as "double then add 1"? Try $x = 3$ before reading on. (Add then double gives $8$; double then add gives $7$. Order matters, and this is the first big idea of composite functions.)

# Functions, mappings, domain and range
**Mappings.** A **mapping** is any rule that pairs inputs with outputs. Mappings come in four types, named by how many outputs each input has and how many inputs share an output:

- **one-one**: each input has exactly one output, and different inputs give different outputs (for example $x \mapsto 2x + 1$);
- **many-one**: each input has exactly one output, but some outputs come from more than one input (for example $x \mapsto x^2$, where $2$ and $-2$ both give $4$);
- **one-many**: some input has more than one output (for example $x \mapsto \pm\sqrt{x}$);
- **many-many**: both happen (for example the relation $x^2 + y^2 = 25$ read as a rule from $x$ to $y$).

::: viz svg | Read each diagram as "inputs on the left, outputs on the right". Notice that only the first two are functions: a function may let two arrows land on the same output (many-one) but may never send two arrows out of the same input (one-many).
<svg viewBox="0 0 600 200" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" font-family="sans-serif" font-size="13">
<text x="20" y="18" fill="currentColor" stroke="none">one-one</text>
<text x="170" y="18" fill="currentColor" stroke="none">many-one</text>
<text x="320" y="18" fill="currentColor" stroke="none">one-many</text>
<text x="470" y="18" fill="currentColor" stroke="none">many-many</text>
<g><ellipse cx="35" cy="105" rx="22" ry="70"/><ellipse cx="115" cy="105" rx="22" ry="70"/>
<circle cx="35" cy="60" r="3" fill="currentColor"/><circle cx="35" cy="105" r="3" fill="currentColor"/><circle cx="35" cy="150" r="3" fill="currentColor"/>
<circle cx="115" cy="60" r="3" fill="currentColor"/><circle cx="115" cy="105" r="3" fill="currentColor"/><circle cx="115" cy="150" r="3" fill="currentColor"/>
<line x1="38" y1="60" x2="112" y2="60"/><line x1="38" y1="105" x2="112" y2="105"/><line x1="38" y1="150" x2="112" y2="150"/></g>
<g><ellipse cx="185" cy="105" rx="22" ry="70"/><ellipse cx="265" cy="105" rx="22" ry="70"/>
<circle cx="185" cy="60" r="3" fill="currentColor"/><circle cx="185" cy="105" r="3" fill="currentColor"/><circle cx="185" cy="150" r="3" fill="currentColor"/>
<circle cx="265" cy="80" r="3" fill="currentColor"/><circle cx="265" cy="140" r="3" fill="currentColor"/>
<line x1="188" y1="60" x2="262" y2="80"/><line x1="188" y1="105" x2="262" y2="80"/><line x1="188" y1="150" x2="262" y2="140"/></g>
<g><ellipse cx="335" cy="105" rx="22" ry="70"/><ellipse cx="415" cy="105" rx="22" ry="70"/>
<circle cx="335" cy="80" r="3" fill="currentColor"/><circle cx="335" cy="140" r="3" fill="currentColor"/>
<circle cx="415" cy="60" r="3" fill="currentColor"/><circle cx="415" cy="105" r="3" fill="currentColor"/><circle cx="415" cy="150" r="3" fill="currentColor"/>
<line x1="338" y1="80" x2="412" y2="60"/><line x1="338" y1="80" x2="412" y2="105"/><line x1="338" y1="140" x2="412" y2="150"/></g>
<g><ellipse cx="485" cy="105" rx="22" ry="70"/><ellipse cx="565" cy="105" rx="22" ry="70"/>
<circle cx="485" cy="70" r="3" fill="currentColor"/><circle cx="485" cy="140" r="3" fill="currentColor"/>
<circle cx="565" cy="60" r="3" fill="currentColor"/><circle cx="565" cy="105" r="3" fill="currentColor"/><circle cx="565" cy="150" r="3" fill="currentColor"/>
<line x1="488" y1="70" x2="562" y2="60"/><line x1="488" y1="70" x2="562" y2="105"/><line x1="488" y1="140" x2="562" y2="105"/><line x1="488" y1="140" x2="562" y2="150"/></g>
</svg>
:::

**Definition of a function.** A **function** is a mapping in which **every** element of the domain is mapped to **exactly one** output. So one-one and many-one mappings are functions; one-many and many-many mappings are not. "Every" matters too: a rule that gives no output for some allowed input is not a function on that domain. $x \mapsto \dfrac{1}{x}$ is not a function on $\mathbb{R}$, because $0$ has no image; it is a function on $\mathbb{R}$ with $0$ removed.

**The vertical line test.** On a graph, a mapping from $x$ to $y$ is a function exactly when every vertical line through a point of the domain meets the graph **once**. The circle $x^2 + y^2 = 25$ fails (the line $x = 3$ meets it at $y = \pm4$). The parabola $y = x^2$ passes. A **horizontal** line test then decides one-one or many-one: a function is one-one exactly when every horizontal line meets its graph at most once. $y = x^2$ fails this (the line $y = 4$ meets it twice), so it is many-one; $y = x^3$ passes, so it is one-one.

**The vocabulary.**

- The **domain** is the set of inputs you are allowed to use. It is **part of the definition**: the same rule on different domains gives different functions.
- The **image** of $a$ is $f(a)$, the output for input $a$.
- The **range** is the set of all outputs that actually occur, that is all values $f(x)$ as $x$ runs through the domain.
- The **codomain**, which A level rarely needs, is the set the outputs are taken to live in, usually $\mathbb{R}$. The range is the part of the codomain that is actually hit.

**Notation.** Examiners use two notations, and you must read both:
$$f(x) = x^2 + 3,\ x \in \mathbb{R} \qquad\text{and}\qquad f: x \mapsto x^2 + 3,\ x \in \mathbb{R}.$$
The arrow $\mapsto$ is read "maps to". The phrase "$x \in \mathbb{R}$" is the domain. Common domains are $x \in \mathbb{R}$ (all reals), $x > 0$, $x \ge 2$, $x \ne 3$ and $-1 \le x \le 4$. Sometimes $\mathbb{R}^+$ is used for the positive reals.

**Where natural domains come from.** If no domain is given, take the largest set of reals for which the rule makes sense. Three things restrict it at A level:

- **division by zero**: $\dfrac{1}{x - 3}$ needs $x \ne 3$;
- **square roots (and other even roots) of negatives**: $\sqrt{x - 2}$ needs $x \ge 2$;
- **logarithms of non-positive numbers**: $\ln(2x - 3)$ needs $2x - 3 > 0$, that is $x > \tfrac32$.

**How to write a range.** The range is a set of **outputs**, so write it in terms of $f(x)$ (or $y$, or $f$), never $x$: "$f(x) \ge 3$", not "$x \ge 3$". This is one of the most common lost marks in the whole topic. Interval notation such as $[3, \infty)$ is also acceptable on all three boards.

Pause and predict: is $f(x) = \sqrt{x}$, $x \ge 0$, one-one or many-one? And what about $g(x) = |x|$, $x \in \mathbb{R}$? (The square root is one-one: different non-negative inputs have different roots. The modulus is many-one: $|-2| = |2|$.)

# Finding the range of a function
The range is often the hardest part of a functions question, because it needs you to see the whole graph, not just compute one value. There are four reliable methods.

**Method 1: complete the square (quadratics).** For $f(x) = x^2 - 4x + 7$, $x \in \mathbb{R}$,
$$f(x) = (x - 2)^2 + 3.$$
Since $(x - 2)^2 \ge 0$ for every real $x$, with equality at $x = 2$, the smallest value of $f(x)$ is $3$ and every value above $3$ is reached. So the range is $f(x) \ge 3$. For a negative leading coefficient you get a maximum instead: $g(x) = 5 - (x + 1)^2$ has range $g(x) \le 5$.

**Method 2: use the known shape of the graph.** Standard graphs carry their ranges with them:

- $e^x$ takes every positive value and nothing else, so $e^x + 2$ has range $f(x) > 2$ (strict: the asymptote $y = 2$ is never reached);
- $\ln x$, $x > 0$, takes every real value;
- $\dfrac{1}{x - 3}$, $x \ne 3$, takes every value except $0$ (the horizontal asymptote), so its range is $f(x) \ne 0$; more generally $\dfrac{a}{x + b} + c$ has range $f(x) \ne c$;
- $\sin x$ and $\cos x$ on $\mathbb{R}$ have range $-1 \le f(x) \le 1$;
- $\sqrt{x}$, $x \ge 0$, has range $f(x) \ge 0$.

**Method 3: increasing or decreasing on an interval.** If $f$ is **increasing** on $a \le x \le b$, its range is simply $f(a) \le f(x) \le f(b)$. So $f(x) = 2x + 1$, $0 \le x \le 4$, has range $1 \le f(x) \le 9$. For a decreasing function the endpoints swap over.

**Method 4: sketch, and look for turning points inside the domain.** This is the method that prevents the classic trap. Take $f(x) = x^2$ on $-1 \le x \le 3$. A careless student evaluates the ends, $f(-1) = 1$ and $f(3) = 9$, and writes $1 \le f(x) \le 9$. But the domain contains $x = 0$, where the parabola has its minimum, so the true range is
$$0 \le f(x) \le 9.$$
The rule: **the ends of the domain only give the range if the function is monotonic in between.** If a turning point lies inside the domain, its $y$-value is an extreme of the range. Sketch first, every time.

**Method 5 (for rational functions): rearrange for $x$.** To find the range of $f(x) = \dfrac{3x + 1}{x - 2}$, $x \ne 2$, ask "for which values of $y$ can $y = \dfrac{3x + 1}{x - 2}$ be solved for $x$?" Rearranging (the next sections show how) gives $x = \dfrac{2y + 1}{y - 3}$, which works for every $y$ except $y = 3$. So the range is $f(x) \ne 3$. This is the same as the horizontal asymptote, as Method 2 predicts, because $\dfrac{3x + 1}{x - 2} = 3 + \dfrac{7}{x - 2}$.

Pause and predict: what is the range of $f(x) = (x - 1)^2 - 4$ on the domain $x \ge 3$? (The vertex is at $x = 1$, outside the domain, and $f$ is increasing for $x \ge 3$, so the range starts at $f(3) = 0$: $f(x) \ge 0$. Not $f(x) \ge -4$.)

# Composite functions
**Definition.** For functions $f$ and $g$, the **composite function** $fg$ is defined by
$$fg(x) = f(g(x)).$$
Read it from the inside out: **apply $g$ first, then apply $f$ to the result.** The function written nearest to $x$ acts first. Some books write $f \circ g$ for $fg$; it means the same thing.

**Evaluating.** Let $f(x) = 2x + 3$ and $g(x) = x^2$, both with domain $\mathbb{R}$. Then
$$fg(2) = f(g(2)) = f(4) = 11, \qquad gf(2) = g(f(2)) = g(7) = 49.$$
Work from the inside: find $g(2)$ first, then put that number into $f$.

**Finding the formula.** Replace the input of the outer function by the whole inner expression:
$$fg(x) = f(x^2) = 2x^2 + 3, \qquad gf(x) = g(2x + 3) = (2x + 3)^2 = 4x^2 + 12x + 9.$$
A safe habit: write the outer function with a bracket, "$f(\ \ ) = 2(\ \ ) + 3$", and put the inner expression in the bracket.

**Order matters.** In general $fg \ne gf$, as the example shows. Composition is **not commutative**. It is, however, **associative**: $f(gh) = (fg)h$, so $fgh(x) = f(g(h(x)))$ is unambiguous, with $h$ acting first.

::: viz plot x=-4:4 y=-3:10 | Here $f(x) = x^2$ and $g(x) = x + c$. The first curve is $fg(x) = (x + c)^2$, "add $c$ then square"; the second is $gf(x) = x^2 + c$, "square then add $c$". Drag c: one curve slides sideways and the other slides up. They coincide only when c = 0, so order matters. This is also why $f(x + a)$ is a horizontal translation and $f(x) + a$ is vertical.
fg(x) = (x + c)^2
gf(x) = x^2 + c
param c = 1 [-3, 3]
:::

**Repeated composition.** $ff(x)$, sometimes written $f^2(x)$, means $f(f(x))$. Careful: $f^2(x)$ here is **not** $[f(x)]^2$. With $f(x) = 3x - 2$,
$$ff(x) = 3(3x - 2) - 2 = 9x - 8.$$
(The exception is trigonometry, where $\sin^2 x$ conventionally means $(\sin x)^2$. Context decides, and A-level function questions always use $ff(x)$ to avoid ambiguity.)

**Solving equations with composites.** Form the composite, then solve as usual. To solve $fg(x) = gf(x)$ for the functions above:
$$2x^2 + 3 = 4x^2 + 12x + 9 \implies 2x^2 + 12x + 6 = 0 \implies x^2 + 6x + 3 = 0,$$
so $x = -3 \pm \sqrt6$, approximately $-0.551$ and $-5.449$.

Sometimes it is quicker **not** to expand. To solve $fg(x) = 13$ with $f(x) = 2x + 3$ and $g(x) = x^2$, work from the outside in: $f(\text{something}) = 13$ means the something is $5$, so $g(x) = 5$, giving $x = \pm\sqrt5$. This "peel the layers" approach is the composite version of solving by inverse operations, and it is exactly what the inverse function will formalise.

**Decomposing.** Being able to split a function into a composite is just as important, especially for the chain rule. For $h(x) = \sqrt{3x - 1}$, write $h = fg$ with $g(x) = 3x - 1$ and $f(x) = \sqrt{x}$. For $h(x) = (x^2 + 1)^5$, take $g(x) = x^2 + 1$ and $f(x) = x^5$. There can be more than one valid decomposition; the examiner wants one that works.

Pause and predict: with $f(x) = x + 4$ and $g(x) = \dfrac{1}{x}$, $x \ne 0$, which is $\dfrac{1}{x + 4}$: $fg(x)$ or $gf(x)$? (It is $gf(x)$: add 4 first, then take the reciprocal. $fg(x) = \dfrac1x + 4$.)

# Domains and ranges of composite functions
**The key condition.** $fg(x)$ is only defined when two things hold:

1. $x$ is in the **domain of $g$** (so that $g(x)$ exists), and
2. $g(x)$ is in the **domain of $f$** (so that $f$ can accept it).

So the domain of $fg$ is the set of $x$ in the domain of $g$ for which $g(x)$ lies in the domain of $f$. In particular, $fg$ exists for every $x$ in the domain of $g$ exactly when **the range of $g$ lies inside the domain of $f$**. Edexcel and OCR questions sometimes ask you to explain why a composite does or does not exist using exactly this sentence.

**Example (a composite that needs a smaller domain).** Let $f(x) = \sqrt{x - 2}$, $x \ge 2$, and $g(x) = x^2 + 1$, $x \in \mathbb{R}$.
$$fg(x) = \sqrt{x^2 + 1 - 2} = \sqrt{x^2 - 1}.$$
The range of $g$ is $g(x) \ge 1$, but $f$ only accepts inputs $\ge 2$. So we need $x^2 + 1 \ge 2$, that is $x^2 \ge 1$, that is $x \le -1$ or $x \ge 1$. The largest possible domain of $fg$ is $|x| \ge 1$. The formula $\sqrt{x^2 - 1}$ "knows" this, since it needs $x^2 \ge 1$, but in general you should derive the domain from the condition, not just from the final formula.

**Example (a formula that hides a restriction).** With the same functions,
$$gf(x) = g\left(\sqrt{x - 2}\right) = \left(\sqrt{x - 2}\right)^2 + 1 = x - 2 + 1 = x - 1.$$
The simplified formula $x - 1$ looks as if it works for all $x$, but $gf$ only exists for $x$ in the domain of $f$, that is $x \ge 2$. So $gf(x) = x - 1$, $x \ge 2$, and its range is $gf(x) \ge 1$, **not** all reals. This is the most important warning in this section: **simplifying a composite can hide the domain, so always carry the domain through from the inner function.**

**Finding the range of a composite.** The range of $fg$ is what $f$ does to the **range of $g$** (restricted to inputs $f$ accepts). So: find the range of the inner function first, then treat that set as the domain of the outer function and find what it maps to.

For $f(x) = 2x + 1$ and $g(x) = x^2$, both on $\mathbb{R}$: the range of $g$ is $g(x) \ge 0$; then $f$ maps $[0, \infty)$ to $[1, \infty)$ since $f$ is increasing. So $fg(x) = 2x^2 + 1$ has range $fg(x) \ge 1$. You can check this from the formula: $2x^2 \ge 0$, so $2x^2 + 1 \ge 1$.

**A second way to see it: the conveyor belt.** Picture the domain of $g$ as a heap of numbers on a conveyor belt. Machine $g$ turns them into the set "range of $g$". That set arrives at machine $f$. Anything $f$ cannot accept must be thrown off the belt before $g$ (which shrinks the domain of $fg$). Whatever $f$ produces from what arrives is the range of $fg$. Every domain and range question about composites is a question about this belt.

Pause and predict: with $f(x) = \ln x$, $x > 0$, and $g(x) = 3 - x$, $x \in \mathbb{R}$, what is the largest domain of $fg$? (We need $g(x) > 0$, so $3 - x > 0$: the domain is $x < 3$.)

# Inverse functions
**The idea.** The inverse of $f$, written $f^{-1}$, undoes $f$: if $f(a) = b$ then $f^{-1}(b) = a$. Composing a function with its inverse in either order gets you back where you started:
$$f^{-1}f(x) = x \text{ for every } x \text{ in the domain of } f, \qquad ff^{-1}(x) = x \text{ for every } x \text{ in the domain of } f^{-1}.$$
Warning about notation: $f^{-1}(x)$ is **not** $\dfrac{1}{f(x)}$. The $-1$ means "inverse function", not "reciprocal".

**When does an inverse exist?** For $f^{-1}$ to be a **function**, each output of $f$ must come from exactly one input. That is exactly the condition that $f$ is **one-one**. If $f$ is many-one, say $f(3) = f(-3) = 9$, then "$f^{-1}(9)$" would have to be both $3$ and $-3$, which is one-many and so not a function.

> A function has an inverse if and only if it is one-one (on its domain).

**Restricting the domain.** A many-one function can be given an inverse by **restricting its domain** to a part on which it is one-one. $f(x) = x^2$, $x \in \mathbb{R}$, has no inverse, but $f(x) = x^2$, $x \ge 0$, does: its inverse is $\sqrt{x}$. For a quadratic, the natural restriction is to one side of the vertex: $(x - a)^2 + b$ is one-one on $x \ge a$ (or on $x \le a$). Questions often ask "state the largest domain of the form $x \ge k$ for which $f$ has an inverse": the answer is $k$ equal to the $x$-coordinate of the vertex.

**Domain and range swap.** Because $f^{-1}$ reverses every arrow of $f$:
$$\text{domain of } f^{-1} = \text{range of } f, \qquad \text{range of } f^{-1} = \text{domain of } f.$$
This gives you the domain of an inverse for free, provided you found the range of $f$ correctly. It is the reason questions ask for the range of $f$ in part (a) before asking for $f^{-1}$ in part (b).

**The algebraic method for finding $f^{-1}(x)$.**

1. Write $y = f(x)$.
2. Rearrange to make $x$ the subject.
3. Swap the letters: replace $y$ by $x$ (and $x$ by $f^{-1}(x)$).
4. State the domain of $f^{-1}$: the range of $f$.

Some teachers swap $x$ and $y$ first and then rearrange; both are fine, as long as the final answer is a formula in $x$.

**Example (linear).** $f(x) = \dfrac{x + 5}{3}$. Then $y = \dfrac{x + 5}{3}$ gives $x = 3y - 5$, so $f^{-1}(x) = 3x - 5$. Check: $f^{-1}(f(1)) = f^{-1}(2) = 1$. For a linear function, the inverse simply reverses the operations in reverse order: "add 5 then divide by 3" is undone by "multiply by 3 then subtract 5".

**Example (rational).** $f(x) = \dfrac{3x + 1}{x - 2}$, $x \ne 2$. The key step is to **collect the $x$ terms** on one side and factorise.

::: viz steps | Step through the rearrangement. Notice the moment where every $x$ term is gathered on one side and $x$ is factorised out: that is the step students most often get wrong, and it works for every function of the form $\dfrac{ax + b}{cx + d}$.
Start with $y = \dfrac{3x + 1}{x - 2}$, $x \ne 2$. We want $x$ in terms of $y$.
--- step
Multiply both sides by $(x - 2)$: $$y(x - 2) = 3x + 1.$$
--- step
Expand: $$xy - 2y = 3x + 1.$$
--- step
Collect every term containing $x$ on the left and everything else on the right: $$xy - 3x = 2y + 1.$$
--- step
Factorise out $x$: $$x(y - 3) = 2y + 1 \implies x = \frac{2y + 1}{y - 3}.$$
--- step
Swap letters: $$f^{-1}(x) = \frac{2x + 1}{x - 3}.$$ Its domain is the range of $f$, which is $f(x) \ne 3$ (the division fails at $y = 3$), so $f^{-1}$ has domain $x \ne 3$ and range $f^{-1}(x) \ne 2$.
:::

**Example (quadratic with a restricted domain).** $f(x) = x^2 - 6x + 10$, $x \ge 3$. Complete the square: $f(x) = (x - 3)^2 + 1$, so the range is $f(x) \ge 1$. Then
$$y = (x - 3)^2 + 1 \implies (x - 3)^2 = y - 1 \implies x - 3 = \pm\sqrt{y - 1}.$$
**Choose the sign using the domain**: $x \ge 3$, so $x - 3 \ge 0$, and we take the positive root: $x = 3 + \sqrt{y - 1}$. So
$$f^{-1}(x) = 3 + \sqrt{x - 1}, \quad x \ge 1.$$
If the domain had been $x \le 3$, the inverse would be $3 - \sqrt{x - 1}$. Justifying the sign is worth a mark; "$\pm$" left in the final answer loses it, because $\pm$ gives a one-many rule.

**Checking an inverse.** Compose: $ff^{-1}(x)$ should simplify to $x$. For the rational example,
$$f\left(\frac{2x + 1}{x - 3}\right) = \frac{3\cdot\frac{2x + 1}{x - 3} + 1}{\frac{2x + 1}{x - 3} - 2} = \frac{6x + 3 + x - 3}{2x + 1 - 2x + 6} = \frac{7x}{7} = x. \checkmark$$

Pause and predict: what is the inverse of $f(x) = \sqrt{x - 1} + 2$, $x \ge 1$, and what is its domain? (Range of $f$ is $f(x) \ge 2$. From $y - 2 = \sqrt{x - 1}$, $x = (y - 2)^2 + 1$, so $f^{-1}(x) = (x - 2)^2 + 1$ with domain $x \ge 2$. Without the domain, $(x - 2)^2 + 1$ would be many-one and could not be an inverse.)

# Graphs of inverse functions
**The reflection fact.** The graph of $y = f^{-1}(x)$ is the reflection of the graph of $y = f(x)$ in the line $y = x$.

**Why (proof).** A point $(a, b)$ lies on $y = f(x)$ exactly when $f(a) = b$, which happens exactly when $f^{-1}(b) = a$, that is exactly when $(b, a)$ lies on $y = f^{-1}(x)$. So the inverse graph consists of the points of the original graph with their coordinates swapped. And swapping coordinates is reflection in $y = x$: the midpoint of $(a, b)$ and $(b, a)$ is $\left(\tfrac{a + b}{2}, \tfrac{a + b}{2}\right)$, which lies on $y = x$, and the segment joining them has gradient $\dfrac{a - b}{b - a} = -1$, perpendicular to $y = x$. $\blacksquare$

**What reflects with it.** Everything swaps:

- intercepts: $(0, c)$ on $f$ becomes $(c, 0)$ on $f^{-1}$;
- asymptotes: a horizontal asymptote $y = k$ of $f$ becomes a vertical asymptote $x = k$ of $f^{-1}$, and vice versa;
- endpoints: the domain end $x \ge 3$ with $f(3) = 1$ becomes the start point $(1, 3)$ of $f^{-1}$;
- gradients: at corresponding points, the gradient of $f^{-1}$ is the reciprocal of the gradient of $f$ (this is the idea behind differentiating $\ln x$ and $\arcsin x$).

**Sketching method.** Draw $y = x$ as a dashed line, use equal scales on both axes (otherwise the reflection looks wrong), sketch $f$, then reflect key points and asymptotes and join them with the reflected shape.

::: viz plot x=-2:9 y=-2:9 | The first curve is $f(x) = (x - h)^2 + k$ restricted to $x \ge h$, the second is its inverse $h + \sqrt{x - k}$, and the third is $y = x$. Drag h and k: the inverse always mirrors $f$ in $y = x$, and the start point $(h, k)$ of $f$ appears on the inverse as $(k, h)$. Set h = 3, k = 1 and find where the curves cross: it is $(5, 5)$, on the mirror line.
f(x) = (x - h)^2 + k + 0*sqrt(x - h)
g(x) = h + sqrt(x - k)
y = x
param h = 3 [-1, 5]
param k = 1 [-1, 5]
:::

**Solving $f(x) = f^{-1}(x)$.** Points on both graphs. For an **increasing** function, every intersection of $y = f(x)$ and $y = f^{-1}(x)$ lies on the line $y = x$, so you may solve the much easier equation
$$f(x) = x.$$
Proof: suppose $f(a) = f^{-1}(a) = b$. Then $f(a) = b$ and $f(b) = a$. If $a < b$, then since $f$ is increasing, $f(a) < f(b)$, that is $b < a$, a contradiction. Similarly $a > b$ is impossible. So $a = b$, and the point is on $y = x$. $\blacksquare$

For $f(x) = (x - 3)^2 + 1$, $x \ge 3$ (increasing), solve $x^2 - 6x + 10 = x$: $x^2 - 7x + 10 = 0$, so $x = 2$ or $x = 5$. Reject $x = 2$ because it is outside the domain $x \ge 3$. The graphs meet at $(5, 5)$.

**The decreasing trap.** For a **decreasing** function, $f$ and $f^{-1}$ can meet off the line $y = x$. Take $f(x) = -x^3$, whose inverse is $f^{-1}(x) = -\sqrt[3]{x}$. Then $f(1) = -1$ and $f^{-1}(1) = -1$, so $(1, -1)$ lies on both graphs, but not on $y = x$. Solving only $f(x) = x$ would give just $x = 0$ and miss $(1, -1)$ and $(-1, 1)$. Another example: for $f(x) = \dfrac1x$ the two graphs are identical, so they meet everywhere. If $f$ is decreasing, solve $f(x) = f^{-1}(x)$ directly, or equivalently $f(f(x)) = x$.

Pause and predict: the point $(2, 7)$ lies on $y = f(x)$. Which point must lie on $y = f^{-1}(x)$, and what is $f^{-1}(7)$? ($(7, 2)$, and $f^{-1}(7) = 2$.)

# Self-inverse functions and equations involving inverses
**Self-inverse functions.** A function is **self-inverse** if $f^{-1} = f$, equivalently $ff(x) = x$ for every $x$ in the domain. Its graph is its own reflection in $y = x$, so it is **symmetric in the line $y = x$**. Standard examples:

- $f(x) = k - x$ (a line of gradient $-1$): $f(f(x)) = k - (k - x) = x$;
- $f(x) = \dfrac{k}{x}$, $x \ne 0$: $f(f(x)) = \dfrac{k}{k/x} = x$;
- $f(x) = \dfrac{ax + b}{cx - a}$, for example $\dfrac{2x + 3}{x - 2}$ or $\dfrac{3x + 1}{x - 3}$. The stretch problem proves that $\dfrac{ax + b}{cx + d}$ is self-inverse exactly when $d = -a$ (apart from the identity).

**Spotting self-inverse functions from the graph.** For $\dfrac{2x + 3}{x - 2} = 2 + \dfrac{7}{x - 2}$ the asymptotes are $x = 2$ and $y = 2$, which meet at $(2, 2)$ on the line $y = x$. A reciprocal curve centred on $y = x$ with branches in the "top right and bottom left" quadrants is symmetric in $y = x$, so it is self-inverse.

**Equations of the form $f^{-1}(x) = k$.** You do not need the formula for $f^{-1}$: $f^{-1}(x) = k$ just means $x = f(k)$. And to find $f^{-1}(1)$ for $f(x) = \dfrac{2x - 1}{x + 3}$, solve $f(x) = 1$: $2x - 1 = x + 3$, so $f^{-1}(1) = 4$.

**Equations of the form $fg(x) = k$ using inverses.** If $f$ is one-one, then $f(g(x)) = k \iff g(x) = f^{-1}(k)$. This is the "peel the layers" method of the composite section, now with a name. For $f(x) = 3x - 2$ and $ff(x) = 19$: $f(f(x)) = 19 \iff f(x) = f^{-1}(19) = 7 \iff x = f^{-1}(7) = 3$. Expanding instead gives $9x - 8 = 19$, the same answer.

**Inverse of a composite.** To undo "put on socks, then shoes", you take off the shoes first. In symbols:
$$(fg)^{-1} = g^{-1}f^{-1}.$$
Check: $(g^{-1}f^{-1})(fg)(x) = g^{-1}(f^{-1}(f(g(x)))) = g^{-1}(g(x)) = x$. This is a useful check on harder questions and a favourite TMUA and MAT idea.

Pause and predict: is $f(x) = 6 - x$ self-inverse? Is $g(x) = \dfrac{3x + 1}{x + 3}$? (Yes for $f$. For $g$, $d = 3 \ne -a = -3$, so no: in fact $gg(x) = \dfrac{5x + 3}{3x + 5}$.)

# Standard inverse pairs
Many functions you will meet later are defined as inverses, and seeing them this way makes their graphs and properties obvious.

**Exponential and logarithm.** $f(x) = e^x$, $x \in \mathbb{R}$, has range $f(x) > 0$ and is one-one. Its inverse is $f^{-1}(x) = \ln x$, $x > 0$, with range all reals. So
$$\ln(e^x) = x \text{ for all real } x, \qquad e^{\ln x} = x \text{ for } x > 0.$$
The graph of $\ln x$ is the reflection of $e^x$ in $y = x$: the $y$-intercept $(0, 1)$ of $e^x$ becomes the $x$-intercept $(1, 0)$ of $\ln x$, and the horizontal asymptote $y = 0$ becomes the vertical asymptote $x = 0$. The same holds for any base: $a^x$ and $\log_a x$ are inverses.

::: viz plot x=-4:6 y=-4:6 | The curves are $y = e^{ax}$, its inverse $y = \frac{1}{a}\ln x$, and the mirror line $y = x$. Drag a and watch the pair stay mirror images. Notice the asymptote $y = 0$ of the exponential turning into the asymptote $x = 0$ of the logarithm, and find the value of a (about 0.37) at which the two curves just touch the line $y = x$.
y = exp(a*x)
g(x) = ln(x)/a
m = x
param a = 1 [0.2, 2]
:::

Inverses of exponential functions combine the method with the log laws. For $f(x) = e^x + 3$, $x \in \mathbb{R}$ (range $f(x) > 3$): $y - 3 = e^x$, so $x = \ln(y - 3)$, and $f^{-1}(x) = \ln(x - 3)$, $x > 3$.

**Powers and roots.** $x^3$ and $\sqrt[3]{x}$ are inverses on all of $\mathbb{R}$, since the cube is one-one. $x^2$ and $\sqrt{x}$ are inverses only once $x^2$ is restricted to $x \ge 0$; this is why $\sqrt{x^2} = |x|$ and not $x$.

**Trigonometric functions.** $\sin x$ is many-one on $\mathbb{R}$ (it repeats every $2\pi$), so to define $\arcsin$ we restrict $\sin$ to the interval $-\tfrac{\pi}{2} \le x \le \tfrac{\pi}{2}$, on which it is increasing and takes every value from $-1$ to $1$ exactly once. Therefore
$$\arcsin x \text{ has domain } -1 \le x \le 1 \text{ and range } -\tfrac{\pi}{2} \le \arcsin x \le \tfrac{\pi}{2}.$$
Similarly $\arccos$ has domain $[-1, 1]$ and range $[0, \pi]$ (from restricting $\cos$ to $0 \le x \le \pi$), and $\arctan$ has domain $\mathbb{R}$ and range $-\tfrac{\pi}{2} < \arctan x < \tfrac{\pi}{2}$. These are the "principal values" your calculator gives, and they come straight from the rule "restrict to make it one-one". The trigonometry lesson develops them; for now, notice that $\arcsin(\sin x) = x$ only for $x$ in $\left[-\tfrac{\pi}{2}, \tfrac{\pi}{2}\right]$: $\arcsin(\sin \pi) = \arcsin 0 = 0$, not $\pi$.

**Modulus.** $|x|$ is many-one on $\mathbb{R}$, so it has no inverse there; restricted to $x \ge 0$ it is just $x$.

Pause and predict: why does $\arccos$ use the interval $0 \le x \le \pi$ rather than $-\tfrac{\pi}{2} \le x \le \tfrac{\pi}{2}$? (Cosine is not one-one on $\left[-\tfrac{\pi}{2}, \tfrac{\pi}{2}\right]$, since $\cos(-x) = \cos x$, and it never takes negative values there. On $[0, \pi]$ it decreases from $1$ to $-1$, taking each value once.)

# How composite and inverse functions are examined
Functions questions are among the most predictable on the paper. Learn the method for each part.

**"State the range of $f$."** (1 to 2 marks.) Sketch the graph on the given domain. Complete the square for a quadratic; use asymptotes for exponentials and reciprocals; check for a turning point inside the domain. Write the answer in terms of $f(x)$, with the correct strict or non-strict inequality: $f(x) > 2$ for $e^x + 2$ (never reached), $f(x) \ge 3$ for $(x - 2)^2 + 3$ (reached at $x = 2$).

**"Find $fg(3)$" or "find $gf(x)$".** (1 to 3 marks.) Inside first. For the formula, substitute the whole inner expression into the outer function with brackets, then simplify. Algebraic fractions often appear: $\dfrac{3}{(4x - 1) + 2} = \dfrac{3}{4x + 1}$.

**"Solve $fg(x) = k$".** (3 to 4 marks.) Either form the composite and solve, or peel the layers using $f^{-1}$. Check every solution is in the domain of the inner function. Reject any that are not, and say why.

**"Explain why $f$ has an inverse" or "does not have an inverse".** (1 mark.) Use the word **one-one** (or many-one), ideally with a reason: "$f$ is one-one (it is increasing on its domain), so it has an inverse", or "$f(1) = f(-1)$, so $f$ is many-one and has no inverse".

**"Find $f^{-1}(x)$ and state its domain."** (3 to 4 marks.) $y = f(x)$, rearrange, swap, justify any $\pm$ choice from the domain of $f$, then domain of $f^{-1}$ = range of $f$. The domain mark is separate and frequently lost.

**"Sketch $y = f(x)$ and $y = f^{-1}(x)$ on the same axes."** (3 marks.) Draw $y = x$, reflect key points and asymptotes, and label endpoints and intercepts with coordinates.

**"Solve $f(x) = f^{-1}(x)$".** (3 to 4 marks.) If $f$ is increasing, solve $f(x) = x$ and reject roots outside the domain; say that you are using the fact that the graphs meet on $y = x$. If $f$ is decreasing, solve $f(f(x)) = x$ or $f(x) = f^{-1}(x)$ directly.

**"Show that $fg(x) = \ldots$" and "find the domain of $fg$".** Use the condition "range of $g$ inside domain of $f$", and carry the domain of $g$ through, even if the formula simplifies.

Pause and predict: a student writes "the range of $f$ is $x \ge 3$". How many of the available marks do you expect them to lose? (Usually the mark for the range, because the range is a set of values of $f(x)$, not $x$. Some schemes are lenient on this, but you should never rely on it.)

# Worked examples
::: example d1 | Evaluating and forming composites
The functions $f$ and $g$ are defined by $f(x) = 4x - 1$, $x \in \mathbb{R}$, and $g(x) = \dfrac{3}{x + 2}$, $x \ne -2$.
(a) Find $fg(1)$.
(b) Find $gf(x)$ in its simplest form, stating any value of $x$ for which it is undefined.
(c) Solve $gf(x) = 1$.
--- solution
(a) Inside first: $g(1) = \dfrac{3}{1 + 2} = 1$, so $fg(1) = f(1) = 4(1) - 1 = 3$.

(b) $gf(x) = g(4x - 1) = \dfrac{3}{(4x - 1) + 2} = \dfrac{3}{4x + 1}$.

It is undefined when $4x + 1 = 0$, that is $x = -\tfrac14$ (this is the $x$ for which $f(x) = -2$, the value $g$ cannot accept).

(c) $\dfrac{3}{4x + 1} = 1 \implies 4x + 1 = 3 \implies x = \tfrac12$.

Check: $f\left(\tfrac12\right) = 1$ and $g(1) = 1$. $\checkmark$
:::

::: example d2 | Inverse of a rational function
The function $f$ is defined by $f(x) = \dfrac{3x + 1}{x - 2}$, $x \in \mathbb{R}$, $x \ne 2$.
(a) Find the range of $f$.
(b) Find $f^{-1}(x)$, stating its domain.
(c) Verify that $ff^{-1}(x) = x$.
--- solution
(a) Write $\dfrac{3x + 1}{x - 2} = \dfrac{3(x - 2) + 7}{x - 2} = 3 + \dfrac{7}{x - 2}$. Since $\dfrac{7}{x - 2}$ takes every real value except $0$, the range is $f(x) \in \mathbb{R}$, $f(x) \ne 3$.

(b) Let $y = \dfrac{3x + 1}{x - 2}$. Then
$$y(x - 2) = 3x + 1 \implies xy - 2y = 3x + 1 \implies xy - 3x = 2y + 1 \implies x(y - 3) = 2y + 1,$$
so $x = \dfrac{2y + 1}{y - 3}$. Hence
$$f^{-1}(x) = \frac{2x + 1}{x - 3}, \quad x \in \mathbb{R},\ x \ne 3.$$
The domain is the range of $f$.

(c) $ff^{-1}(x) = \dfrac{3\left(\frac{2x + 1}{x - 3}\right) + 1}{\frac{2x + 1}{x - 3} - 2}$. Multiply numerator and denominator by $(x - 3)$:
$$= \frac{3(2x + 1) + (x - 3)}{(2x + 1) - 2(x - 3)} = \frac{7x}{7} = x. \checkmark$$
:::

::: example d2 | Restricted quadratic: inverse, sketch and intersection
The function $f$ is defined by $f(x) = x^2 - 6x + 10$, $x \ge 3$.
(a) Find the range of $f$.
(b) Find $f^{-1}(x)$ and state its domain.
(c) Describe the graphs of $y = f(x)$ and $y = f^{-1}(x)$ on the same axes.
(d) Solve $f(x) = f^{-1}(x)$.
--- solution
(a) $f(x) = (x - 3)^2 + 1$. On $x \ge 3$, $(x - 3)^2 \ge 0$, with equality at $x = 3$, and $f$ is increasing, so the range is $f(x) \ge 1$.

(b) $y = (x - 3)^2 + 1 \implies x - 3 = \pm\sqrt{y - 1}$. Since $x \ge 3$, $x - 3 \ge 0$, so take the positive root: $x = 3 + \sqrt{y - 1}$. Hence
$$f^{-1}(x) = 3 + \sqrt{x - 1}, \quad x \ge 1.$$

(c) $y = f(x)$ is the right half of a parabola starting at $(3, 1)$ and rising to the right, through $(4, 2)$ and $(5, 5)$. $y = f^{-1}(x)$ is its reflection in $y = x$: it starts at $(1, 3)$ and rises ever more slowly, through $(2, 4)$ and $(5, 5)$. Draw $y = x$ dashed and use equal scales.

(d) $f$ is increasing, so the graphs meet on $y = x$. Solve $f(x) = x$:
$$x^2 - 6x + 10 = x \implies x^2 - 7x + 10 = 0 \implies (x - 2)(x - 5) = 0.$$
$x = 2$ is rejected because the domain of $f$ is $x \ge 3$. So $x = 5$, and the graphs meet at $(5, 5)$.

Check: $f(5) = 25 - 30 + 10 = 5$ and $f^{-1}(5) = 3 + \sqrt4 = 5$. $\checkmark$
:::

::: example d2 | Domains and ranges of composites
The functions $f$ and $g$ are defined by $f(x) = \sqrt{x - 2}$, $x \ge 2$, and $g(x) = x^2 + 1$, $x \in \mathbb{R}$.
(a) Find $fg(x)$ and the largest possible domain for $fg$.
(b) Find $gf(x)$ in its simplest form and state its range.
--- solution
(a) $fg(x) = f(x^2 + 1) = \sqrt{x^2 + 1 - 2} = \sqrt{x^2 - 1}$.

$fg(x)$ needs $g(x)$ in the domain of $f$: $x^2 + 1 \ge 2$, so $x^2 \ge 1$. The largest domain is $x \le -1$ or $x \ge 1$, that is $|x| \ge 1$.

(b) $gf(x) = \left(\sqrt{x - 2}\right)^2 + 1 = x - 1$, but only for $x$ in the domain of $f$, so $gf(x) = x - 1$, $x \ge 2$.

On $x \ge 2$, $x - 1$ is increasing with $gf(2) = 1$, so the range is $gf(x) \ge 1$.

(The simplified formula alone would suggest a range of all reals; the domain inherited from $f$ is what limits it.)
:::

::: example d3 | Exponential and logarithmic composites
The functions $f$ and $g$ are defined by $f(x) = e^x$, $x \in \mathbb{R}$, and $g(x) = \ln(2x - 3)$, $x > \tfrac32$.
(a) Find $fg(x)$, simplifying fully, and state its domain and range.
(b) Find $gf(x)$ and the largest domain on which it is defined.
(c) Solve $gf(x) = 0$, giving an exact answer.
--- solution
(a) $fg(x) = e^{\ln(2x - 3)} = 2x - 3$, valid for $x > \tfrac32$ (the domain of $g$). On this domain $2x - 3$ is increasing from $0$ (not reached), so the range is $fg(x) > 0$.

(b) $gf(x) = \ln(2e^x - 3)$. This needs $f(x)$ in the domain of $g$: $e^x > \tfrac32$, that is $x > \ln \tfrac32$.

(c) $\ln(2e^x - 3) = 0 \implies 2e^x - 3 = 1 \implies e^x = 2 \implies x = \ln 2$.

Check the domain: $\ln 2 \approx 0.693 > \ln 1.5 \approx 0.405$, so $x = \ln 2$ is valid.
:::

::: stretch | Möbius functions that undo themselves
A function of the form $f(x) = \dfrac{ax + b}{cx + d}$ (with $ad - bc \ne 0$) is called a Möbius function.
(a) Prove that $ff(x) = x$ for all $x$ in the domain if and only if either $d = -a$, or $f$ is the identity ($b = c = 0$, $a = d$).
(b) Let $g(x) = \dfrac{x - 3}{x + 1}$, $x \ne -1$. Show that $ggg(x) = x$ (wherever it is defined), and hence write down $g^{-1}(x)$ and the function obtained by applying $g$ to $x$ a total of $2027$ times.
--- solution
(a) Compute $ff(x)$: multiplying numerator and denominator by $cx + d$,
$$ff(x) = \frac{a(ax + b) + b(cx + d)}{c(ax + b) + d(cx + d)} = \frac{(a^2 + bc)x + b(a + d)}{c(a + d)x + (bc + d^2)}.$$
$ff(x) = x$ for all $x$ means $(a^2 + bc)x + b(a + d) = c(a + d)x^2 + (bc + d^2)x$ identically. Rearranged, this is
$$(a + d)\left(cx^2 + (d - a)x - b\right) = 0 \text{ for all } x.$$
(Expand to check: $(a + d)(d - a) = d^2 - a^2$, which matches the $x$ coefficients $bc + d^2 - a^2 - bc$.) So either $a + d = 0$, or $cx^2 + (d - a)x - b$ is identically zero, which needs $c = 0$, $d = a$, $b = 0$: then $f(x) = \dfrac{ax}{a} = x$, the identity. Conversely, if $d = -a$ the bracket identity holds, so $ff(x) = x$. $\blacksquare$

(b) Using the formula from (a) with $a = 1, b = -3, c = 1, d = 1$:
$$gg(x) = \frac{(1 - 3)x + (-3)(2)}{(1)(2)x + (-3 + 1)} = \frac{-2x - 6}{2x - 2} = \frac{x + 3}{1 - x}.$$
Then
$$ggg(x) = g\left(\frac{x + 3}{1 - x}\right) = \frac{\frac{x + 3}{1 - x} - 3}{\frac{x + 3}{1 - x} + 1} = \frac{x + 3 - 3 + 3x}{x + 3 + 1 - x} = \frac{4x}{4} = x.$$
Since $g(gg(x)) = x$ and $gg(g(x)) = x$, the function $gg$ undoes $g$: $g^{-1}(x) = gg(x) = \dfrac{x + 3}{1 - x}$, $x \ne 1$. (Check by rearranging $y = \dfrac{x - 3}{x + 1}$: $x = \dfrac{y + 3}{1 - y}$.)

Applying $g$ three times returns every input, so applications repeat in cycles of 3. As $2027 = 3 \times 675 + 2$, applying $g$ $2027$ times is the same as applying it twice: the result is $\dfrac{x + 3}{1 - x}$.

(Insight: the coefficients behave like the matrix $\begin{pmatrix}1 & -3\\ 1 & 1\end{pmatrix}$, whose cube is $-8I$, a multiple of the identity. Composition of Möbius functions corresponds to matrix multiplication, a link to the matrices topic in Further Mathematics.)
:::

# Common mistakes
- **Doing composites in the wrong order.** $fg(x)$ means $g$ first. Read from the inside out, nearest to $x$ first.
- **Writing $f^{-1}(x) = \dfrac{1}{f(x)}$.** The inverse undoes $f$; it is not the reciprocal.
- **Stating the range in terms of $x$.** Write $f(x) \ge 3$, not $x \ge 3$.
- **Finding a range from the endpoints when a turning point lies inside the domain.** $x^2$ on $-1 \le x \le 3$ has range $0 \le f(x) \le 9$, not $1 \le f(x) \le 9$.
- **Strict versus non-strict inequalities.** $e^x + 2 > 2$ (asymptote never reached); $(x - 2)^2 + 3 \ge 3$ (minimum reached).
- **Forgetting the domain of $f^{-1}$**, or giving the domain of $f$ instead. Domain of $f^{-1}$ is the range of $f$.
- **Leaving $\pm$ in an inverse.** Use the domain of $f$ to choose the sign, and say why.
- **Losing the inherited domain when a composite simplifies.** $\left(\sqrt{x - 2}\right)^2 + 1 = x - 1$ only for $x \ge 2$.
- **Solving $f(x) = x$ for a decreasing function** and missing intersections off the line $y = x$.
- **Not rejecting solutions outside the domain**, such as $x = 2$ in the restricted quadratic example.

# Exam technique
- On every functions question, **sketch first**: it gives ranges, shows whether a function is one-one and tells you how many solutions to expect.
- Write the domain or range on its own line with the function name, for example "$f^{-1}(x) = 3 + \sqrt{x - 1}$, $x \ge 1$". A separate mark often sits on it.
- When you reject a root, say why in a few words ("$x = 2$ is not in the domain $x \ge 3$").
- When using $f(x) = x$ to solve $f(x) = f^{-1}(x)$, state the reason ("$f$ is increasing, so the curves meet on $y = x$").
- Show the "collect $x$ terms and factorise" step explicitly when finding inverses of rational functions; it carries the method mark.
- Check an inverse with one number: if $f(1) = 4$ then your $f^{-1}(4)$ must be $1$. It takes ten seconds and catches most errors.
- For "explain" questions about inverses, the key words are **one-one** and **many-one**.

# Board notes
- **AQA (7357)**: B8, in Papers 1 and 2. AQA likes $f: x \mapsto$ notation less than Edexcel, usually writing $f(x) = \ldots$ with the domain stated. Questions often combine functions with graph sketching (B9) or with exponentials and logarithms.
- **Edexcel (9MA0)**: 2.8, in Papers 1 and 2. The guidance explicitly expects one-one and many-one, "$fg$ means do $g$ first", $f^{-1}f(x) = ff^{-1}(x) = x$, and reflection in $y = x$. Edexcel functions questions are frequently 10-mark multi-part questions with modulus graphs or exponentials, and they often say "state the range" for 1 mark.
- **OCR (H240)**: 1.02u (definition of a function, domain and range, mappings) and 1.02v (composite and inverse functions and their graphs). OCR expects the vocabulary of mappings, including one-many and many-many, and sometimes asks you to explain why a composite cannot be formed.
- **All boards**: inverse trigonometric functions ($\arcsin$, $\arccos$, $\arctan$) with their restricted domains and ranges appear in the trigonometry content (AQA E, Edexcel 5, OCR 1.05), and $\ln x$ as the inverse of $e^x$ in the exponentials content.
- **TMUA and MAT**: composites and inverses appear as multiple choice on functional equations, self-inverse functions and counting solutions of $f(f(x)) = k$; the stretch problem is in this style.

# Connections
- **Graph transformations** (previous lesson): $f(x + a)$ and $f(x) + a$ are composites with a translation, in different orders, as the composite visual shows.
- **Exponentials and logarithms**: $\ln$ is defined as the inverse of $e^x$; the log laws come from the index laws through this inverse relationship.
- **Trigonometry**: $\arcsin$, $\arccos$ and $\arctan$ are inverses on restricted domains, giving principal values.
- **Differentiation**: the chain rule differentiates composites, and the derivative of an inverse is the reciprocal of the original derivative, $\dfrac{dx}{dy} = 1\Big/\dfrac{dy}{dx}$.
- **Modelling with functions** (next lesson): inverse functions answer "when will the model reach this value?" questions, and domains express where a model is valid.
- **Further Mathematics and computer science**: composition of linear maps is matrix multiplication; invertible maps are bijections; composition is the basic operation of functional programming.

# Summary
- A function maps every element of its domain to exactly one output. One-one and many-one mappings are functions; one-many and many-many are not.
- The range is the set of outputs; write it in terms of $f(x)$. Find it by completing the square, from known graphs, from monotonic behaviour, and always check for turning points inside the domain.
- $fg(x) = f(g(x))$: $g$ first. $fg$ needs $g(x)$ in the domain of $f$. Order matters.
- $f^{-1}$ exists exactly when $f$ is one-one; restrict the domain if necessary. Domain of $f^{-1}$ = range of $f$.
- Find $f^{-1}$ by $y = f(x)$, rearrange, swap. Choose $\pm$ from the domain.
- $y = f^{-1}(x)$ is the reflection of $y = f(x)$ in $y = x$. For increasing $f$, $f(x) = f^{-1}(x)$ reduces to $f(x) = x$.
- Self-inverse: $ff(x) = x$; the graph is symmetric in $y = x$.
- $\ln$ and $e^x$, $\sqrt{x}$ and $x^2$ ($x \ge 0$), $\arcsin$ and $\sin$ (restricted) are inverse pairs.

# Sources
- AQA, A-level Mathematics specification 7357, Section 3.3 B: Algebra and functions, statement B8 (composite functions; inverse functions and their graphs). https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7357/specification/subject-content/b-algebra-and-functions
- Pearson Edexcel, A level Mathematics specification 9MA0, Issue 4, Topic 2: 2.8 (composite and inverse functions) with guidance on one-one and many-one mappings and the reflection in $y = x$.
- OCR, A Level Mathematics A specification H240, section 1.02, references 1.02u (functions, mappings, domain and range) and 1.02v (composite and inverse functions).
- TLMaths, A-level Maths, Year 2 Pure, section on functions (domain, range, composite and inverse functions). https://sites.google.com/view/tlmaths/home/a-level-maths
- ExamSolutions, A-level Maths: functions, composite functions and inverse functions. https://examsolutions.net/a-level-maths
- Underground Mathematics, resources on functions and their inverses, used for the style of the self-inverse and Möbius problems. https://undergroundmathematics.org/
- Physics and Maths Tutor, A-level Maths past papers by board, for multi-part functions questions. https://www.physicsandmathstutor.com/past-papers/a-level-maths-papers

# Retrieval
Q: What does $fg(x)$ mean, and which function acts first?
A: $fg(x) = f(g(x))$: $g$ acts first, then $f$.
Q: When does a function have an inverse?
A: Exactly when it is one-one on its domain.
Q: How are the domain and range of $f^{-1}$ related to those of $f$?
A: Domain of $f^{-1}$ = range of $f$; range of $f^{-1}$ = domain of $f$.
Q: What geometric transformation maps $y = f(x)$ to $y = f^{-1}(x)$?
A: Reflection in the line $y = x$.
Q: What condition must hold for $fg(x)$ to be defined for every $x$ in the domain of $g$?
A: The range of $g$ must lie inside the domain of $f$.
Q: What is the range of $f(x) = x^2$ on $-1 \le x \le 3$?
A: $0 \le f(x) \le 9$ (the minimum at $x = 0$ lies inside the domain).
Q: What is the inverse of $f(x) = \dfrac{3x + 1}{x - 2}$, $x \ne 2$?
A: $f^{-1}(x) = \dfrac{2x + 1}{x - 3}$, $x \ne 3$.
Q: For which functions can $f(x) = f^{-1}(x)$ be replaced by $f(x) = x$?
A: Increasing functions; a decreasing function can meet its inverse off $y = x$, as $-x^3$ does at $(1, -1)$.
Q: What is a self-inverse function, and what does its graph look like?
A: One with $ff(x) = x$; its graph is symmetric in $y = x$.
Q: State the domain and range of $\arcsin x$.
A: Domain $-1 \le x \le 1$; range $-\tfrac{\pi}{2} \le \arcsin x \le \tfrac{\pi}{2}$.
Q: What is $(fg)^{-1}$ in terms of $f^{-1}$ and $g^{-1}$?
A: $g^{-1}f^{-1}$ (undo the last operation first).

# Questions
::: q mcq d1 id=cif-01 sec=1
The functions $f$ and $g$ are defined on $\mathbb{R}$. What does $fg(x)$ mean?
- [ ] Apply $f$ first, then $g$.
- [x] Apply $g$ first, then apply $f$ to the result.
- [ ] Multiply $f(x)$ by $g(x)$.
- [ ] Apply whichever function gives the larger value first.
- [ ] Apply $f$ and $g$ to $x$ separately and add the results.
--- explanation
$fg(x) = f(g(x))$: the function nearest $x$ acts first. "$f$ first" describes $gf$. The product $f(x)g(x)$ is a different object, usually written with a dot or brackets, and neither size nor addition is involved.
:::

::: q mcq d1 id=cif-02 sec=2 kind=detail
Which of these mappings, each from the stated domain to $\mathbb{R}$, is **not** a function?
- [ ] $x \mapsto x^2$, $x \in \mathbb{R}$
- [ ] $x \mapsto \sqrt{x}$, $x \ge 0$
- [x] $x \mapsto \pm\sqrt{x}$, $x \ge 0$
- [ ] $x \mapsto \dfrac{1}{x}$, $x \ne 0$
- [ ] $x \mapsto 7$, $x \in \mathbb{R}$
--- explanation
$\pm\sqrt{x}$ sends $4$ to both $2$ and $-2$: it is one-many, so not a function. $x^2$ is many-one (still a function), $\sqrt{x}$ is one-one, $\dfrac1x$ is a function once $0$ is excluded, and the constant mapping is many-one but a function.
:::

::: q mcq d2 id=cif-03 sec=2 kind=detail
The function $f(x) = x^2$ has domain $x \ge -1$. Which statement is true?
- [ ] $f$ is one-one, because its domain is restricted.
- [x] $f$ is many-one, because, for example, $f(-1) = f(1)$.
- [ ] $f$ is one-many, because the parabola has two halves.
- [ ] $f$ is not a function, because the domain is not all of $\mathbb{R}$.
- [ ] $f$ is one-one, because $x^2 \ge 0$.
--- explanation
The restriction $x \ge -1$ still includes the inputs $-1$ and $1$ (and every pair $\pm a$ with $0 < a \le 1$), which share outputs, so $f$ is many-one. A restriction only makes $x^2$ one-one if it lies entirely on one side of $0$. Any domain is allowed for a function, and one-many is impossible for $x^2$ since each input has one square.
:::

::: q numeric d1 id=cif-04 sec=3 answer=3 tol=0.001
The function $f(x) = 2x^2 - 8x + 11$ has domain $\mathbb{R}$. Its range is $f(x) \ge k$. Find $k$.
--- explanation
$2x^2 - 8x + 11 = 2(x^2 - 4x) + 11 = 2(x - 2)^2 - 8 + 11 = 2(x - 2)^2 + 3$. The minimum, at $x = 2$, is $3$, so $k = 3$.
:::

::: q mcq d2 id=cif-05 sec=3 kind=detail
What is the range of $f(x) = x^2$ on the domain $-1 \le x \le 3$?
- [ ] $1 \le f(x) \le 9$
- [x] $0 \le f(x) \le 9$
- [ ] $-1 \le f(x) \le 3$
- [ ] $f(x) \ge 0$
- [ ] $0 < f(x) < 9$
--- explanation
The minimum of the parabola, at $x = 0$, lies inside the domain, so the smallest output is $0$, not $f(-1) = 1$. The largest is $f(3) = 9$. Both are reached, so the inequalities are non-strict. $-1 \le f(x) \le 3$ confuses the range with the domain, and $f(x) \ge 0$ ignores the upper end of the domain.
:::

::: q mcq d2 id=cif-06 sec=3
What is the range of $f(x) = 5 - e^{x}$, $x \in \mathbb{R}$?
- [ ] $f(x) \le 5$
- [x] $f(x) < 5$
- [ ] $f(x) > 5$
- [ ] $f(x) \ge 4$
- [ ] all real numbers
--- explanation
$e^x$ takes every positive value, so $-e^x$ takes every negative value and $5 - e^x$ takes every value below $5$. The value $5$ itself would need $e^x = 0$, which never happens, so the inequality is strict. $f(x) \ge 4$ comes from wrongly using $x = 0$ as a minimum.
:::

::: q numeric d1 id=cif-07 sec=4 answer=17 tol=0.001
Given $f(x) = 3x - 1$ and $g(x) = x^2 + 2$, both on $\mathbb{R}$, find $fg(2)$.
--- explanation
$g(2) = 6$, then $f(6) = 17$.
:::

::: q numeric d1 id=cif-08 sec=4 answer=27 tol=0.001
With the same $f(x) = 3x - 1$ and $g(x) = x^2 + 2$, find $gf(2)$.
--- explanation
$f(2) = 5$, then $g(5) = 25 + 2 = 27$. Compare with $fg(2) = 17$: order matters.
:::

::: q mcq d1 id=cif-09 sec=4
Let $f(x) = x + 4$ and $g(x) = \dfrac{1}{x}$, $x \ne 0$. Which expression is $fg(x)$?
- [ ] $\dfrac{1}{x + 4}$
- [x] $\dfrac{1}{x} + 4$
- [ ] $\dfrac{x + 4}{x}$
- [ ] $x + \dfrac14$
- [ ] $\dfrac{4}{x}$
--- explanation
$g$ first gives $\dfrac1x$; then $f$ adds 4. $\dfrac{1}{x + 4}$ is $gf(x)$. $\dfrac{x + 4}{x}$ is the product $f(x)g(x)$, which equals $1 + \dfrac4x$, not $\dfrac1x + 4$.
:::

::: q numeric d2 id=cif-10 sec=4 answer=-0.551 tol=0.001
With $f(x) = 2x + 3$ and $g(x) = x^2$ on $\mathbb{R}$, the equation $fg(x) = gf(x)$ has two real roots. Find the larger root, correct to 3 decimal places.
--- explanation
$2x^2 + 3 = (2x + 3)^2 = 4x^2 + 12x + 9$, so $2x^2 + 12x + 6 = 0$, that is $x^2 + 6x + 3 = 0$, giving $x = -3 \pm \sqrt6$. The larger root is $-3 + \sqrt6 \approx -0.551$.
:::

::: q mcq d2 id=cif-11 sec=5 kind=detail
Let $f(x) = \ln x$, $x > 0$, and $g(x) = 3 - x$, $x \in \mathbb{R}$. What is the largest possible domain of $fg$?
- [ ] $x > 0$
- [x] $x < 3$
- [ ] $x > 3$
- [ ] $x \in \mathbb{R}$
- [ ] $0 < x < 3$
--- explanation
$fg(x) = \ln(3 - x)$ needs $g(x)$ in the domain of $f$: $3 - x > 0$, so $x < 3$. Taking "$x > 0$" uses the domain of $f$ for the wrong variable; $0 < x < 3$ wrongly imposes it as well. Negative $x$ is fine: $\ln(3 - (-5)) = \ln 8$.
:::

::: q mcq d2 id=cif-12 sec=5
Let $f(x) = x^2$ and $g(x) = 2x + 1$, both on $\mathbb{R}$. What is the range of $gf$?
- [ ] all real numbers
- [ ] $gf(x) \ge 0$
- [x] $gf(x) \ge 1$
- [ ] $gf(x) > 1$
- [ ] $gf(x) \ge \tfrac12$
--- explanation
$f$ first: its range is $[0, \infty)$. Then $g$, which is increasing, maps this to $[1, \infty)$. So $gf(x) = 2x^2 + 1 \ge 1$, with equality at $x = 0$. "All reals" is the range of $g$ alone; $gf(x) \ge 0$ is the range of $f$ alone.
:::

::: q mcq d1 id=cif-13 sec=6 kind=detail
Which condition is necessary and sufficient for a function $f$ to have an inverse function?
- [ ] $f$ is defined for all real $x$.
- [ ] $f$ is continuous.
- [x] $f$ is one-one on its domain.
- [ ] $f$ is many-one on its domain.
- [ ] $f(x) \ne 0$ for every $x$.
--- explanation
An inverse must send each output back to a single input, which is possible exactly when no two inputs share an output: $f$ is one-one. Domains can be restricted ($\sqrt{x}$ has an inverse on $x \ge 0$), continuity is not required (for example $\dfrac1x$ has an inverse), many-one is the condition for **no** inverse, and zeros of $f$ are irrelevant.
:::

::: q mcq d1 id=cif-14 sec=6
What is the inverse of $f(x) = \dfrac{x + 5}{3}$, $x \in \mathbb{R}$?
- [ ] $f^{-1}(x) = \dfrac{3}{x + 5}$
- [ ] $f^{-1}(x) = \dfrac{x - 5}{3}$
- [x] $f^{-1}(x) = 3x - 5$
- [ ] $f^{-1}(x) = 3x + 5$
- [ ] $f^{-1}(x) = 3(x - 5)$
--- explanation
$y = \dfrac{x + 5}{3} \implies x = 3y - 5$. Undo "add 5, then divide by 3" with "multiply by 3, then subtract 5". $\dfrac{3}{x + 5}$ is the reciprocal, not the inverse. $3(x - 5)$ undoes the operations in the wrong order.
:::

::: q mcq d2 id=cif-15 sec=6 kind=detail
The function $f(x) = \sqrt{x - 1} + 2$ has domain $x \ge 1$. What is the domain of $f^{-1}$?
- [ ] $x \ge 1$
- [x] $x \ge 2$
- [ ] $x \in \mathbb{R}$
- [ ] $x \ge 0$
- [ ] $x > 2$
--- explanation
The domain of $f^{-1}$ is the range of $f$. $\sqrt{x - 1} \ge 0$, with equality at $x = 1$, so $f(x) \ge 2$. Hence $f^{-1}(x) = (x - 2)^2 + 1$ with domain $x \ge 2$. $x \ge 1$ is the domain of $f$ itself. The value $2$ is reached, so the inequality is not strict.
:::

::: q numeric d2 id=cif-16 sec=8 answer=4 tol=0.001
The function $f(x) = \dfrac{2x - 1}{x + 3}$, $x \ne -3$, is one-one. Find $f^{-1}(1)$.
--- explanation
$f^{-1}(1)$ is the input that $f$ sends to $1$: solve $\dfrac{2x - 1}{x + 3} = 1$, so $2x - 1 = x + 3$ and $x = 4$. No formula for $f^{-1}$ is needed.
:::

::: q mcq d1 id=cif-17 sec=7
The point $(2, 7)$ lies on the curve $y = f(x)$, where $f$ is one-one. Which point must lie on $y = f^{-1}(x)$?
- [ ] $(2, 7)$
- [x] $(7, 2)$
- [ ] $(-2, -7)$
- [ ] $\left(2, \tfrac17\right)$
- [ ] $(-7, -2)$
--- explanation
$f(2) = 7$ means $f^{-1}(7) = 2$, so $(7, 2)$ is on the inverse graph: the coordinates swap (reflection in $y = x$). Negating coordinates is a reflection in the axes or the origin, and $\tfrac17$ confuses the inverse with the reciprocal.
:::

::: q mcq d3 id=cif-18 sec=7 kind=detail
Let $f(x) = -x^3$, $x \in \mathbb{R}$. Which of these points lies on both $y = f(x)$ and $y = f^{-1}(x)$ but **not** on $y = x$?
- [ ] $(0, 0)$
- [x] $(1, -1)$
- [ ] $(1, 1)$
- [ ] $(2, -8)$
- [ ] There is no such point, because the graphs always meet on $y = x$.
--- explanation
$f^{-1}(x) = -\sqrt[3]{x}$. At $x = 1$: $f(1) = -1$ and $f^{-1}(1) = -1$, so $(1, -1)$ is on both. $(0, 0)$ is on both but also on $y = x$. $(1, 1)$ is on neither. $(2, -8)$ is on $f$ only, since $f^{-1}(2) \approx -1.26$. The claim that the graphs always meet on $y = x$ is true only for increasing functions; $-x^3$ is decreasing.
:::

::: q numeric d2 id=cif-19 sec=7 answer=2 tol=0.001
The function $f(x) = x^2 - 2$ has domain $x \ge 0$. The curves $y = f(x)$ and $y = f^{-1}(x)$ meet at a single point. Find its $x$-coordinate.
--- explanation
$f$ is increasing on $x \ge 0$, so the curves meet on $y = x$: $x^2 - 2 = x$, so $x^2 - x - 2 = 0$ and $(x - 2)(x + 1) = 0$. Reject $x = -1$ as outside the domain. So $x = 2$ (the point $(2, 2)$).
:::

::: q mcq d2 id=cif-20 sec=8 kind=detail
Which of these functions is self-inverse?
- [x] $f(x) = \dfrac{3x + 1}{x - 3}$, $x \ne 3$
- [ ] $f(x) = \dfrac{3x + 1}{x + 3}$, $x \ne -3$
- [ ] $f(x) = \dfrac{2}{x} + 1$, $x \ne 0$
- [ ] $f(x) = x^3$, $x \in \mathbb{R}$
- [ ] $f(x) = 2x - 1$, $x \in \mathbb{R}$
--- explanation
For $\dfrac{ax + b}{cx + d}$, self-inverse needs $d = -a$: here $a = 3$, $d = -3$. Directly, $ff(x) = x$. For the second, $ff(x) = \dfrac{5x + 3}{3x + 5}$. For the third, $ff(x) = \dfrac{3x + 2}{x + 2}$. $x^3$ composed with itself is $x^9$, and $2x - 1$ gives $4x - 3$.
:::

::: q numeric d1 id=cif-21 sec=8 answer=3 tol=0.001
Given $f(x) = 3x - 2$, $x \in \mathbb{R}$, solve $ff(x) = 19$.
--- explanation
$ff(x) = 3(3x - 2) - 2 = 9x - 8 = 19$, so $x = 3$. Peeling layers instead: $f(f(x)) = 19 \implies f(x) = f^{-1}(19) = 7 \implies x = f^{-1}(7) = 3$.
:::

::: q mcq d2 id=cif-22 sec=9 kind=detail
State the domain and range of $\arcsin x$.
- [x] Domain $-1 \le x \le 1$; range $-\tfrac{\pi}{2} \le \arcsin x \le \tfrac{\pi}{2}$
- [ ] Domain $-\tfrac{\pi}{2} \le x \le \tfrac{\pi}{2}$; range $-1 \le \arcsin x \le 1$
- [ ] Domain $-1 \le x \le 1$; range $0 \le \arcsin x \le \pi$
- [ ] Domain $\mathbb{R}$; range $-\tfrac{\pi}{2} < \arcsin x < \tfrac{\pi}{2}$
- [ ] Domain $-1 \le x \le 1$; range $\mathbb{R}$
--- explanation
$\arcsin$ inverts $\sin$ restricted to $\left[-\tfrac{\pi}{2}, \tfrac{\pi}{2}\right]$, whose range is $[-1, 1]$. Domain and range swap. The second option is the restricted sine itself, the third is $\arccos$, and the fourth is $\arctan$.
:::

::: q mcq d2 id=cif-23 sec=9
Find the inverse of $f(x) = e^{x} + 3$, $x \in \mathbb{R}$.
- [ ] $f^{-1}(x) = \ln x - 3$, $x > 0$
- [x] $f^{-1}(x) = \ln(x - 3)$, $x > 3$
- [ ] $f^{-1}(x) = \ln(x + 3)$, $x > -3$
- [ ] $f^{-1}(x) = \dfrac{1}{e^x + 3}$, $x \in \mathbb{R}$
- [ ] $f^{-1}(x) = \ln(x - 3)$, $x \in \mathbb{R}$
--- explanation
$y = e^x + 3 \implies e^x = y - 3 \implies x = \ln(y - 3)$. The range of $f$ is $f(x) > 3$, which becomes the domain of $f^{-1}$. $\ln x - 3$ reverses the operations in the wrong order, $\ln(x + 3)$ has the wrong sign, the reciprocal is not the inverse, and $\ln(x - 3)$ cannot have domain $\mathbb{R}$.
:::

::: q mcq d1 id=cif-24 sec=10 kind=detail
A question says "State the range of $f$", where $f(x) = (x - 2)^2 + 3$, $x \in \mathbb{R}$. Which answer earns the mark?
- [ ] $x \ge 3$
- [ ] $f(x) > 3$
- [x] $f(x) \ge 3$
- [ ] $x \ge 2$
- [ ] $f(x) \ge 2$
--- explanation
The range is a set of values of $f(x)$, and the minimum $3$ is reached at $x = 2$, so $f(x) \ge 3$. "$x \ge 3$" uses the wrong letter, "$f(x) > 3$" wrongly excludes the minimum, and the options involving $2$ use the $x$-coordinate of the vertex.
:::

::: q written d2 id=cif-25 sec=10 marks=7
The functions $f$ and $g$ are defined by
$$f(x) = x^2 + 4x, \ x \ge -2, \qquad g(x) = 3x - 1, \ x \in \mathbb{R}.$$
(a) Find the range of $f$.
(b) Explain why $f$ has an inverse, find $f^{-1}(x)$ and state its domain.
(c) Solve $gf(x) = 11$, giving your answer in exact form.
--- markscheme
- M1 Completes the square: $f(x) = (x + 2)^2 - 4$.
- A1 Range $f(x) \ge -4$.
- B1 $f$ is one-one on $x \ge -2$ (it is increasing there), so it has an inverse.
- M1 Rearranges $y = (x + 2)^2 - 4$ to $x = -2 \pm \sqrt{y + 4}$ and chooses the positive root, justified by $x \ge -2$.
- A1 $f^{-1}(x) = -2 + \sqrt{x + 4}$, $x \ge -4$.
- M1 Forms $3(x^2 + 4x) - 1 = 11$ and solves the quadratic $x^2 + 4x - 4 = 0$.
- A1 $x = -2 + 2\sqrt2$ only, rejecting $-2 - 2\sqrt2$ as outside the domain.
--- model
(a) $f(x) = (x + 2)^2 - 4$. For $x \ge -2$, $(x + 2)^2 \ge 0$ with equality at $x = -2$, so the range is $f(x) \ge -4$.

(b) On $x \ge -2$, $f$ is increasing, so it is one-one and has an inverse. Let $y = (x + 2)^2 - 4$. Then $(x + 2)^2 = y + 4$ and $x + 2 = \pm\sqrt{y + 4}$. Since $x \ge -2$, $x + 2 \ge 0$, so $x = -2 + \sqrt{y + 4}$. Hence $f^{-1}(x) = -2 + \sqrt{x + 4}$, with domain $x \ge -4$ (the range of $f$).

(c) $gf(x) = 3(x^2 + 4x) - 1 = 11 \implies x^2 + 4x - 4 = 0 \implies x = \dfrac{-4 \pm \sqrt{32}}{2} = -2 \pm 2\sqrt2$. The domain of $f$ is $x \ge -2$, so reject $-2 - 2\sqrt2$. The solution is $x = -2 + 2\sqrt2$.
--- explanation
Check: $-2 + 2\sqrt2 \approx 0.828$; $f(0.828) = 0.686 + 3.314 = 4$ and $g(4) = 11$. The rejected root, about $-4.83$, is outside the domain of $f$, so $gf$ is not defined there.
:::

::: q written d2 id=cif-26 sec=6 marks=5
The function $g$ is defined by $g(x) = \dfrac{4x - 3}{2x + 1}$, $x \in \mathbb{R}$, $x \ne -\tfrac12$.
(a) Find $g^{-1}(x)$, stating its domain.
(b) Verify that $gg^{-1}(x) = x$.
--- markscheme
- M1 Sets $y = \dfrac{4x - 3}{2x + 1}$ and multiplies out: $2xy + y = 4x - 3$.
- M1 Collects $x$ terms and factorises: $x(2y - 4) = -3 - y$.
- A1 $g^{-1}(x) = \dfrac{x + 3}{4 - 2x}$ (or equivalent).
- B1 Domain $x \in \mathbb{R}$, $x \ne 2$.
- B1 Correct verification simplifying to $x$.
--- model
(a) $y(2x + 1) = 4x - 3 \implies 2xy + y = 4x - 3 \implies 2xy - 4x = -3 - y \implies x(2y - 4) = -(y + 3)$, so $x = \dfrac{y + 3}{4 - 2y}$. Hence $g^{-1}(x) = \dfrac{x + 3}{4 - 2x}$. Since $g(x) = 2 - \dfrac{5}{2x + 1}$, the range of $g$ is $g(x) \ne 2$, so $g^{-1}$ has domain $x \ne 2$.

(b) $g\left(\dfrac{x + 3}{4 - 2x}\right) = \dfrac{4\cdot\frac{x + 3}{4 - 2x} - 3}{2\cdot\frac{x + 3}{4 - 2x} + 1}$. Multiply through by $4 - 2x$: $\dfrac{4x + 12 - 12 + 6x}{2x + 6 + 4 - 2x} = \dfrac{10x}{10} = x$.
--- explanation
The excluded value $2$ is the horizontal asymptote of $g$, and $-\tfrac12$ (excluded from the domain of $g$) becomes the excluded value of the range of $g^{-1}$, as the domain and range swap.
:::

::: q written d3 id=cif-27 sec=5 marks=5
The functions $f$ and $g$ are defined by $f(x) = \sqrt{x - 3}$, $x \ge 3$, and $g(x) = x^2 - 1$, $x \in \mathbb{R}$.
(a) Find $fg(x)$ and its largest possible domain.
(b) Find $gf(x)$ in its simplest form and state its domain and range.
--- markscheme
- B1 $fg(x) = \sqrt{x^2 - 4}$.
- M1 Requires $g(x) \ge 3$, that is $x^2 \ge 4$.
- A1 Domain $x \le -2$ or $x \ge 2$.
- B1 $gf(x) = x - 4$ with domain $x \ge 3$.
- B1 Range $gf(x) \ge -1$.
--- model
(a) $fg(x) = f(x^2 - 1) = \sqrt{x^2 - 1 - 3} = \sqrt{x^2 - 4}$. We need $g(x)$ in the domain of $f$: $x^2 - 1 \ge 3$, so $x^2 \ge 4$, giving $x \le -2$ or $x \ge 2$.

(b) $gf(x) = \left(\sqrt{x - 3}\right)^2 - 1 = x - 4$, defined only for $x \ge 3$ (the domain of $f$). It is increasing with $gf(3) = -1$, so the range is $gf(x) \ge -1$.
--- explanation
The trap is in (b): $x - 4$ looks as if it has range $\mathbb{R}$, but the domain $x \ge 3$ is inherited from the inner function $f$.
:::
