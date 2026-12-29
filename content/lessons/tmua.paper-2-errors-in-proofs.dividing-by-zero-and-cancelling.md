---
id: tmua.paper-2-errors-in-proofs.dividing-by-zero-and-cancelling
title: Dividing by zero and cancelling
version: 1
updated: 2026-12-29
minutes: 120
---
# Objectives
- Explain precisely why division by zero is undefined, distinguishing $a/0$ with $a \ne 0$ (no answer exists) from $0/0$ (every number would be an answer).
- State and prove the zero product property and the cancellation law, including the exact condition under which $ab = ac$ implies $b = c$.
- Solve equations by collecting terms and factorising instead of cancelling, and so never lose a solution.
- Spot disguised zeros in purported proofs: factors such as $x - y$, $a - b - c$, $\ln x$, $\sin x$ or $n - 3$ that are zero because of an earlier line.
- Explain why multiplying both sides by an expression that may be zero (for example when clearing fractions) can introduce extra solutions, and check for them.
- Recognise when a division in a proof is fully justified, so that you do not accuse a correct step.
- Answer TMUA Paper 2 questions on this error quickly: "which line is wrong", "which values are lost", "how many solutions".

# Prerequisites
- Identifying errors in purported proofs: the line-by-line audit and the substitution test.
- Implication and the difference between a step that is valid and one that is reversible.
- Factorising polynomials, solving quadratics, and the values of $\sin$ and $\cos$ at standard angles.

# Why dividing by zero matters and where it is examined
The TMUA content specification has a short section on errors in proofs. Item **Err1** is *"Identifying errors in purported proofs."* Item **Err2** asks you to be aware of common mathematical errors in purported proofs, and the first example it gives is claiming that if $ab = ac$ then $b = c$. That single deduction is the subject of this lesson. It looks like ordinary algebra, it is correct most of the time, and it is exactly the kind of step that a careful candidate checks and a careless one waves through.

The official *Notes on Logic and Proof* have a section called "Common errors in proofs", and one of its three headings is dividing or multiplying by zero. The Notes make the point with a tiny example: $7 \times 0 = 5 \times 0$ is true, but you cannot divide both sides by 0 to get $7 = 5$. They then give a longer purported proof that $1 = 0$ in which a division by zero is hidden, and invite you to find it. That is the pattern of real TMUA questions: the zero is never written as "0"; it is an expression that happens to equal zero because of something said three lines earlier.

Why does this one error deserve a whole lesson? Because it appears in three different disguises, and each disguise has its own symptom.

1. **In a proof**, dividing by something that is zero lets you "prove" anything at all, including $2 = 1$. The symptom is a false conclusion from true premises.
2. **In solving an equation**, cancelling a factor that might be zero **loses solutions**. The symptom is an answer that is correct but incomplete, and TMUA loves to ask "how many solutions does this equation have?" precisely because the candidate who cancels gets the wrong count.
3. **In clearing fractions**, multiplying both sides by an expression that might be zero **adds solutions**. The symptom is an answer that does not work in the original equation.

All three come from one fact: multiplication by zero is not reversible. Multiplication by zero throws away all information about the number being multiplied, because every number times zero is zero. Once you understand that sentence, which Section 2 makes precise, the rest of the lesson is a set of applications.

Where it is examined: mainly TMUA Paper 2 (the logic and proof paper), in "which line contains the first error" questions and "which best describes the proof" questions. But it also earns marks in Paper 1, where questions such as "how many real solutions does this equation have in the interval $0 \le x \le 2\pi$?" are routine, and the trap is always a factor that the candidate divides away. In A level papers the same error is penalised in "solve" questions, where a lost solution usually costs the final accuracy mark.

Why it matters beyond the exam: in computer science, division by zero is a runtime error. In integer arithmetic most languages raise an exception; in floating point arithmetic the IEEE 754 standard gives $1/0 = \infty$ and $0/0 = \text{NaN}$ ("not a number"), and NaN then silently spreads through every later calculation. A program that divides by a quantity which "cannot be zero" without checking is the same as a proof that divides by $x - y$ without checking. The habit you build here, asking "could this be zero?" every time you divide, is a defensive-programming habit too.

Pause and predict: is "$ab = ac$ implies $b = c$" true when $a = 3$? Is it true when $a = 0$? Decide before reading on. (When $a = 3$ it is true: divide by 3. When $a = 0$, take $b = 1$ and $c = 2$: then $ab = 0 = ac$ but $b \ne c$.)

# What division means, and why zero is the exception
To see why dividing by zero is not allowed, go back to what division **is**. Division is not a new operation with its own rules; it is defined in terms of multiplication.

**Definition.** For real numbers $a$ and $b$, the quotient $a \div b$ (written $\frac{a}{b}$) is the number $q$ such that $q \times b = a$, provided there is exactly one such number.

So $12 \div 4 = 3$ because $3 \times 4 = 12$, and 3 is the only number with that property. Division asks a question: "what must I multiply $b$ by to get $a$?" The answer is the quotient. Now ask that question with $b = 0$.

**Case 1: $a \ne 0$, say $5 \div 0$.** We need a number $q$ with $q \times 0 = 5$. But $q \times 0 = 0$ for every $q$, and $0 \ne 5$. So **no** number works. The question has no answer, and $5 \div 0$ is undefined.

**Case 2: $a = 0$, that is $0 \div 0$.** We need $q$ with $q \times 0 = 0$. Now **every** number works: $1 \times 0 = 0$, $7 \times 0 = 0$, $-\pi \times 0 = 0$. The question has infinitely many answers, so there is no single number to call "the" quotient, and $0 \div 0$ is undefined too, for the opposite reason.

These two cases are worth remembering separately, because they correspond to the two symptoms in TMUA questions. "No answer" is why $1/0$ is meaningless. "Every number is an answer" is why from $7 \times 0 = 5 \times 0$ you can conclude nothing: both 7 and 5 (and every other number) satisfy $q \times 0 = 0$, so knowing that a number times zero is zero tells you nothing about the number.

**Why $q \times 0 = 0$ for every $q$.** This fact is so familiar that it seems to need no proof, but it follows from the distributive law, and the proof is short and worth seeing once. Since $0 + 0 = 0$, we have
$$q \times 0 = q \times (0 + 0) = q \times 0 + q \times 0.$$
Subtract $q \times 0$ from both sides: $0 = q \times 0$. $\square$

So the fact that "multiplying by zero destroys information" is not an arbitrary convention. It is forced on us by the ordinary rules of algebra. If we tried to define $1/0$ as some new number $\omega$, then $\omega \times 0 = 1$, but we have just proved that anything times 0 is 0, so $1 = 0$, and then every number equals every other number ($x = x \times 1 = x \times 0 = 0$). Arithmetic collapses. That is the real reason division by zero is forbidden: allowing it, while keeping the usual rules, makes all numbers equal.

**A second view: the graph of $y = k/x$.** Look at what happens to $k/x$ as $x$ gets close to 0. For $x = 0.1, 0.01, 0.001$ and $k = 1$ the values are $10, 100, 1000$, growing without bound. For $x = -0.1, -0.01, -0.001$ they are $-10, -100, -1000$. There is no single value the function approaches as $x \to 0$: from the right it goes to $+\infty$ and from the left to $-\infty$. No real number could sensibly be assigned to $1/0$.

::: viz plot x=-4:4 y=-10:10 | The curve is y = k/x. Slide k through positive and negative values. Whatever non-zero k you choose, the curve shoots off to plus or minus infinity as x approaches 0, and from the two sides it heads in opposite directions, so no number could stand for k/0. Now set k as close to 0 as the slider allows: the curve flattens towards y = 0, which is why 0/x = 0 for every non-zero x.
y = k/x
param k = 1 [-3, 3]
:::

**Division by a non-zero number is perfectly reversible.** If $b \ne 0$, then $b$ has a reciprocal $\frac{1}{b}$ with $b \times \frac1b = 1$, and dividing by $b$ is the same as multiplying by $\frac1b$. Multiplying by $b$ and then by $\frac1b$ gets you back where you started. So for $b \ne 0$, the steps "multiply both sides by $b$" and "divide both sides by $b$" undo each other, and
$$x = y \iff bx = by \qquad (b \ne 0).$$
For $b = 0$ the forward direction still holds ($x = y \Rightarrow 0x = 0y$, since both are 0), but the backward direction fails: $0x = 0y$ is true for **all** $x$ and $y$. The double arrow collapses to a single arrow.

That is the formal heart of the lesson:

> Multiplying both sides by $b$ is always valid. It is **reversible** exactly when $b \ne 0$. Dividing both sides by $b$ is allowed exactly when $b \ne 0$.

**Zero divided by something is fine.** Do not over-correct. $0 \div 5 = 0$, because $0 \times 5 = 0$ and 0 is the only number with that property. Students who have been warned about zero sometimes become suspicious of zero in the numerator; there is nothing wrong with it. The danger is zero in the **denominator**, or as the thing you divide by.

Pause and predict: is the expression $\frac{x^2 - 9}{x - 3}$ defined when $x = -3$? When $x = 3$? (At $x = -3$ it is $\frac{0}{-6} = 0$, perfectly defined. At $x = 3$ it is $\frac00$, undefined.)

# The cancellation law and the zero product property
The deduction in Err2, from $ab = ac$ to $b = c$, is called **cancellation**. Here is the correct version, with its proof. Everything else in the lesson rests on two results, and you should be able to prove both.

**The zero product property.** For real numbers $p$ and $q$: if $pq = 0$, then $p = 0$ or $q = 0$.

*Proof.* Suppose $pq = 0$. Either $p = 0$, in which case we are done, or $p \ne 0$. In the second case $p$ has a reciprocal, so multiply both sides of $pq = 0$ by $\frac1p$:
$$q = \tfrac1p \times p \times q = \tfrac1p \times 0 = 0.$$
So $q = 0$. In either case $p = 0$ or $q = 0$. $\square$

Notice the shape of that proof: it is a proof by cases, and in the case $p \ne 0$ it divides by $p$ legitimately, because that case gives us exactly the condition division needs. This is the model for every correct use of division in a proof: **divide only inside a case, or after a line, that guarantees the divisor is non-zero.**

The converse is also true and needs only the fact from Section 2: if $p = 0$ or $q = 0$ then $pq = 0$. So
$$pq = 0 \iff (p = 0 \text{ or } q = 0).$$
This is the engine of solving equations by factorising. It is also why factorising beats cancelling: factorising turns one equation into an "or" of simpler equations, keeping every solution, while cancelling quietly throws one branch of the "or" away.

**The cancellation law.** For real numbers $a$, $b$, $c$: if $ab = ac$, then $a = 0$ or $b = c$. In particular, if $ab = ac$ and $a \ne 0$, then $b = c$.

*Proof.* From $ab = ac$, subtract $ac$: $ab - ac = 0$. Factorise: $a(b - c) = 0$. By the zero product property, $a = 0$ or $b - c = 0$, that is $a = 0$ or $b = c$. If also $a \ne 0$, the first option is ruled out, so $b = c$. $\square$

Read the statement again: the honest conclusion from $ab = ac$ is not "$b = c$" but "$a = 0$ **or** $b = c$". The false version in Err2 simply drops the first option. Every error in this lesson is a way of dropping that option without noticing.

There are three ways to say the same thing, and it is worth having all three ready, because different questions trigger different ones.

- **Algebraically**: $ab = ac \iff a(b - c) = 0 \iff (a = 0 \text{ or } b = c)$.
- **As information**: knowing that $a \times b$ equals $a \times c$ tells you that $b$ and $c$ agree, unless $a$ is 0, in which case both products are 0 and you have learnt nothing about $b$ and $c$.
- **As a test case**: whenever you see $ab = ac \Rightarrow b = c$, try $a = 0$, $b = 1$, $c = 2$. The premise is $0 = 0$, true; the conclusion is $1 = 2$, false. One substitution exposes the error.

**The same idea with fractions.** Cancelling in a fraction, $\frac{ab}{ac} = \frac{b}{c}$, is also cancellation. It is valid exactly when $a \ne 0$ (and $c \ne 0$, so that the right side exists). If the left side is written as a function of $x$, the cancelled version may be defined at places where the original was not. Section 5 returns to this.

**Valid, but not reversible.** One more distinction will save you from accusing correct proofs. The step "$b = c$, so $ab = ac$" is **always valid**, whatever $a$ is: multiplying equal things by the same number gives equal results. It is the step in the other direction that needs $a \ne 0$. So when you audit a proof, multiplying both sides by something is never the error in itself; the error comes later, if the proof then treats that step as if it could be undone, or claims an "if and only if".

Pause and predict: from $x^2 = 3x$, a student writes "so $x = 3$". From $x^2 = 3x$ and the extra information $x > 0$, another student writes the same. Who is right? (The second. The first has lost $x = 0$. The second has a line, $x > 0$, that guarantees $x \ne 0$, so dividing by $x$ is justified.)

# Cancelling in equations: how solutions go missing
In solving an equation, the error rarely produces nonsense. It produces an answer that is right but incomplete, which is why it is so easy to miss. Take the equation
$$x(x - 4) = 3(x - 4).$$
**The cancelling route.** "Divide both sides by $x - 4$: $x = 3$." The answer $x = 3$ is genuinely a solution: $3 \times (-1) = 3 \times (-1)$. But it is not the only one. When $x = 4$, both sides are $0$, so $x = 4$ is also a solution, and the cancelling route never sees it, because it divided by $x - 4$, which is exactly zero there.

**The factorising route.** Collect everything on one side and factorise:
$$x(x - 4) - 3(x - 4) = 0 \quad\Longrightarrow\quad (x - 4)(x - 3) = 0 \quad\Longrightarrow\quad x = 4 \text{ or } x = 3.$$
Every step here is reversible (subtracting, factorising, and the zero product property all work in both directions), so the solution set is exactly $\{3, 4\}$. Nothing is lost and nothing is added.

The general rule: **when dividing by a factor, you lose exactly the solutions at which that factor is zero** (if they solve the original equation, which they always do when the factor appears on both sides). So there are two correct ways to proceed.

1. **Factorise instead** (the safe default): bring everything to one side, take out the common factor, and use the zero product property.
2. **Split into cases** (equally valid): "If $x - 4 = 0$, then $x = 4$, and checking, this satisfies the equation. If $x - 4 \ne 0$, we may divide by it, giving $x = 3$." The two cases together give the full solution set.

Both routes are acceptable in a proof; what is never acceptable is dividing without mentioning the case where the divisor is zero.

The plot below shows the equation $x(x - 4) = c(x - 4)$ as two graphs meeting. The parabola is the left side, the straight line is the right side, and solutions are where they cross.

::: viz plot x=-6:8 y=-12:24 | The parabola is y = x(x - 4) and the line is y = c(x - 4). Slide c. However you set it, the two graphs always cross at x = 4, the solution that cancelling throws away; the other crossing is at x = c. Set c = 4 and the two crossings merge: the line becomes a tangent and the equation has the single solution x = 4.
y = x*(x - 4)
y = c*(x - 4)
param c = 3 [-6, 7]
:::

This picture is a second way to understand the error. The factor $(x - 4)$ appears on both sides, so both graphs pass through the point $(4, 0)$ whatever the other factor is. Cancelling $(x - 4)$ is like deleting that shared point from the picture.

**The same trap with powers.** Equations like $x^3 = 4x$ invite division by $x$. The cancelling route gives $x^2 = 4$, so $x = \pm 2$, and loses $x = 0$. The factorising route gives $x(x^2 - 4) = 0$, so $x(x - 2)(x + 2) = 0$, and $x \in \{-2, 0, 2\}$: three solutions, not two. If a TMUA question asks "how many real solutions", the candidate who divided by $x$ answers 2 and is wrong.

**The same trap with trigonometry.** Trigonometric equations are where this error lives in Paper 1. Consider $\sin x \cos x = \tfrac12 \sin x$ for $0 \le x \le 2\pi$. Dividing by $\sin x$ gives $\cos x = \tfrac12$, so $x = \frac{\pi}{3}$ or $x = \frac{5\pi}{3}$: two solutions. But $\sin x = 0$ at $x = 0$, $\pi$ and $2\pi$, and each of those satisfies the original equation (both sides are 0). The correct method:
$$\sin x \cos x - \tfrac12 \sin x = 0 \;\Longrightarrow\; \sin x\left(\cos x - \tfrac12\right) = 0 \;\Longrightarrow\; \sin x = 0 \text{ or } \cos x = \tfrac12,$$
giving $x \in \{0, \frac{\pi}{3}, \pi, \frac{5\pi}{3}, 2\pi\}$: **five** solutions. The cancelling route found two. The difference, three solutions, is exactly the number of zeros of the cancelled factor $\sin x$ in the interval.

**When the branches overlap.** Factorising gives an "or", and the solution set is the **union** of the branches. If a value lies in both branches, count it once. For example, $\cos x \sin x = \cos x$ on $0 \le x \le 2\pi$ factorises as $\cos x(\sin x - 1) = 0$. The branch $\cos x = 0$ gives $\frac{\pi}{2}$ and $\frac{3\pi}{2}$; the branch $\sin x = 1$ gives $\frac{\pi}{2}$, which is already counted. So there are two solutions, not three. A candidate who cancels $\cos x$ finds only $\frac{\pi}{2}$, and a candidate who factorises but adds the counts without thinking finds three. Worked Example 2 sets this out in full.

**A check you can always run.** After cancelling a factor $f(x)$, ask: "where is $f(x) = 0$, and do those values solve the original?" If you are short of time, this single question repairs the cancelling route.

Pause and predict: how many real solutions does $x^2(x - 5) = 9(x - 5)$ have? (Factorise: $(x - 5)(x^2 - 9) = 0$, so $x = 5$, $3$ or $-3$: three solutions. Cancelling $x - 5$ gives only $\pm 3$.)

# Disguised zeros
In a solving question the factor you might cancel is usually visible: $x - 4$, $\sin x$, $x$. In a purported proof the dangerous divisor is disguised. It is an expression that is zero **because of an earlier line**, and the proof gives no hint. The skill here is to keep a running list of what you know is zero, and check every division against it.

**Pattern 1: the hypothesis makes a difference zero.** The classic is "let $a = b$", followed a few lines later by a division by $a - b$. The fact that $a - b = 0$ is stated at line 1 in the form "$a = b$", and the division happens at line 5 in the form "divide by $a - b$". The reader has to connect them. Variants: "let $x = y + 1$" and then divide by $x - y - 1$; "let $c = a + b$" and then divide by $a + b - c$. The rule: **whenever a proof sets up an equation between letters, rewrite it as "something $= 0$", and watch for that something as a divisor.**

**Pattern 2: a function with a known zero.** Dividing by $\ln x$ is fine unless $x = 1$; dividing by $\sin x$ is fine unless $x$ is a multiple of $\pi$; dividing by $x^2 - 1$ is fine unless $x = \pm1$; dividing by $2^x - 1$ is fine unless $x = 0$. For example, to solve $x \ln x = 2 \ln x$ for $x > 0$, dividing by $\ln x$ gives $x = 2$ and loses $x = 1$ (where $\ln 1 = 0$ and both sides are 0). The full solution is $x \in \{1, 2\}$.

**Pattern 3: an integer expression that can be zero.** In number theory proofs, dividing by $n - 3$ or $n^2 - n$ is fine for most integers and fails for particular ones ($n = 3$; $n = 0$ or $1$). A proof of a statement "for all positive integers $n$" that divides by $n - 1$ has, at best, left out $n = 1$.

**Pattern 4: a quantity that is zero in one case of a case split.** A proof may divide by $p$ inside a section that is supposed to handle "all cases", when $p = 0$ is a possible case. The fix is to handle $p = 0$ separately. The zero product property proof in Section 3 is the model of doing this correctly.

**Pattern 5: cancelling in a fraction changes the domain.** Consider
$$f(x) = \frac{x^2 - 1}{x - 1} \qquad\text{and}\qquad g(x) = x + 1.$$
Since $x^2 - 1 = (x - 1)(x + 1)$, cancelling gives $f(x) = x + 1$ **for every $x \ne 1$**. But $f(1)$ is undefined (it is $\frac00$) and $g(1) = 2$. So $f$ and $g$ are not the same function; they agree everywhere except at the single point $x = 1$, where $f$ has a hole. A purported proof that says "$f(x) = x + 1$, so $f(1) = 2$" has made a division-by-zero error, just as surely as one that divides both sides of an equation by $x - 1$. In calculus you will see that $\lim_{x \to 1} f(x) = 2$, but a limit is a statement about values near 1, not at 1; it does not make $f(1)$ exist.

**Pattern 6: a ratio that might be $\frac00$.** Some proofs say "let $t = \frac{y}{x}$" or "divide through by $x^2$" when homogenising an equation. This is a fine technique, but only after the case $x = 0$ has been dealt with. For example, to solve $x^2 - 3xy + 2y^2 = 0$, dividing by $y^2$ gives $t^2 - 3t + 2 = 0$ with $t = \frac{x}{y}$, so $x = y$ or $x = 2y$. The case $y = 0$ must be checked separately: then $x^2 = 0$, so $x = 0$, and the point $(0, 0)$ is already included in "$x = y$". Here nothing was lost, but you only know that because you checked.

**How to hunt for a disguised zero, as a routine.**

1. As you read the proof, write down every equation it establishes between letters, rearranged as "expression $= 0$".
2. At each division or cancellation, compare the divisor with your list. Factorise the divisor if necessary: $a^2 - b^2$ is zero if $a = b$, because it contains the factor $a - b$.
3. Run the substitution test: pick values satisfying the hypotheses (for "let $a = b$", take $a = b = 1$) and evaluate each line. The line where both sides were 0 and then suddenly differ sits just after the division by zero.

Step 3 is mechanical and catches every case. The tell-tale sign is a line of the form $0 = 0$ (often written as something like $3 \times 0 = 1 \times 0$) followed by a line that is false.

Pause and predict: a proof begins "let $x$ and $y$ be real with $x + y = 0$" and later divides by $x^2 - y^2$. Is the division safe? (No. $x^2 - y^2 = (x - y)(x + y)$, and $x + y = 0$, so the divisor is 0.)

# Multiplying by zero, clearing fractions and extra solutions
Dividing by zero is forbidden. Multiplying by zero is allowed, but it destroys information, and the *Notes on Logic and Proof* list both under the same heading for a reason. They are the same irreversibility seen from the two directions.

**Multiplying by zero makes a false equation look true.** Start from the false equation $3 = 5$. Multiply both sides by 0: $0 = 0$, which is true. The step was valid (equal things times 0 are equal, and the hypothesis was "3 equals 5", from which anything validly follows), but it took us from false to true. This is why a proof that works backwards from what it wants to prove, and multiplies by something that may be zero on the way, proves nothing: arriving at a true statement says nothing about where you started.

**Multiplying by an expression that may be zero adds solutions.** This is the version that appears in solving. When you clear fractions, you multiply both sides by the denominator, and the denominator might be zero for some value of $x$. The new equation may have that value as a solution even though the original equation is not even defined there.

Consider
$$\frac{x}{x - 3} + 2 = \frac{3}{x - 3}.$$
The original is defined only for $x \ne 3$. Multiply both sides by $x - 3$:
$$x + 2(x - 3) = 3 \;\Longrightarrow\; 3x - 6 = 3 \;\Longrightarrow\; x = 3.$$
But $x = 3$ is the one value the original excludes. So the original equation has **no** solutions. The multiplying step was valid in the forward direction ("if $x$ solves the original, then $x$ solves the new equation"), so every solution of the original is among $\{3\}$; and checking shows that 3 is not one. The solution set is empty.

The logic of this is worth setting out carefully, because it is the logic of every "extra solutions" question, including the squaring lesson that comes next.

- A **forward-only** step $P \Rightarrow Q$ guarantees: every solution of $P$ is a solution of $Q$. So solving $Q$ gives a list of **candidates**; the true solutions are among them.
- It does **not** guarantee the reverse: some candidates may fail $P$. Such candidates are called **extraneous** (extra) solutions.
- So after a forward-only step, you **must check** each candidate in the original equation, or in the original's domain.

Multiplying by an expression $m(x)$ is reversible at every $x$ where $m(x) \ne 0$. So the only possible extraneous solutions are the zeros of $m(x)$. That makes the check quick: you only need to look at the values where the multiplier vanishes.

The plot below shows a family of equations where the extra solution appears every time.

::: viz plot x=-6:6 y=-12:12 | The curves are y = x^2/(x - a) and y = a^2/(x - a), for a non-zero a. Slide a. They meet only at x = -a. Multiplying both sides by x - a turns the equation into x^2 = a^2, with candidates x = a and x = -a; at x = a neither curve is defined, so that candidate is the extra solution created by multiplying by zero.
y = x^2/(x - a)
y = a^2/(x - a)
param a = 2 [1, 4]
:::

Check the claim numerically for $a = 2$: the equation $\frac{x^2}{x - 2} = \frac{4}{x - 2}$ gives $x^2 = 4$, so $x = \pm 2$. At $x = -2$: both sides are $\frac{4}{-4} = -1$. At $x = 2$: undefined. So the only solution is $x = -2$.

**Clearing fractions in an identity-style equation.** Sometimes clearing fractions leads to an equation that is true for every $x$, and you must remember the excluded values. For example, $\frac{x}{x - 2} - 1 = \frac{2}{x - 2}$ becomes $x - (x - 2) = 2$, that is $2 = 2$, which holds for all $x$. The original therefore holds for every real $x$ except $x = 2$. A purported answer of "all real $x$" is wrong by one point.

**Multiplying an inequality by an expression of unknown sign.** This is a related but different error. Multiplying an inequality by a negative number reverses it, so multiplying by an expression like $x - 3$ is not allowed without splitting into the cases $x > 3$ and $x < 3$, and the case $x = 3$ is excluded from the domain. The lesson on inequalities treats this fully. For now, note that it is also a "conditions on the multiplier" error: for equations the only bad value is zero; for inequalities, negative values are bad too.

**The two directions side by side.**

| Step | Valid? | Reversible? | What goes wrong if you treat it as an "if and only if" |
|---|---|---|---|
| Divide both sides by $m$ | only if $m \ne 0$ | yes, when valid | used where $m = 0$: lose solutions, or "prove" a falsehood |
| Multiply both sides by $m$ | always | only if $m \ne 0$ | candidates where $m = 0$ may be extraneous |

Pause and predict: solve $\frac{1}{x - 1} + \frac{1}{x + 1} = \frac{2}{x^2 - 1}$. (Multiplying by $x^2 - 1$ gives $(x + 1) + (x - 1) = 2$, so $x = 1$. But $x = 1$ makes the original undefined, so there are no solutions.)

# Classic fallacies and cancellation beyond the real numbers
The best-known "proofs" that $2 = 1$ all hide a division by zero. Working through one in detail trains the substitution test until it is automatic. Step through the proof below, substituting $a = b = 1$ at every line before revealing the comment.

::: viz steps | A purported proof that 2 = 1. Before revealing each comment, substitute a = b = 1 into the line and decide whether it is true. Look for the moment a true line of the form 0 = 0 is followed by a false line: the step between them is the division by zero.
**Line 1.** Let $a$ and $b$ be real numbers with $a = b$.
With $a = b = 1$: $1 = 1$. True.
--- step
**Line 2.** Multiply both sides by $a$: $a^2 = ab$.
With $a = b = 1$: $1 = 1$. True. (Multiplying is always valid.)
--- step
**Line 3.** Subtract $b^2$ from both sides: $a^2 - b^2 = ab - b^2$.
With $a = b = 1$: $0 = 0$. True.
--- step
**Line 4.** Factorise both sides: $(a + b)(a - b) = b(a - b)$.
With $a = b = 1$: $2 \times 0 = 1 \times 0$, that is $0 = 0$. True.
--- step
**Line 5.** Cancel $a - b$: $a + b = b$.
With $a = b = 1$: $2 = 1$. **False.**
--- step
**Line 6.** Since $a = b$, this says $2b = b$, and dividing by $b$ gives $2 = 1$.
This line divides by $b$, which is fine if $b \ne 0$, but it does not matter: the damage was done at Line 5.
--- step
**Diagnosis.** The first false line is Line 5, so the faulty step is from Line 4 to Line 5. It cancels the factor $a - b$, which is 0 because of Line 1. Line 4 is a true statement of the form $p \times 0 = q \times 0$, from which nothing about $p$ and $q$ follows. The correct deduction from Line 4 is "$a - b = 0$ or $a + b = b$", and the first option is the one that holds.
:::

Three lessons from this fallacy.

1. **Lines 2 to 4 are all correct.** In an exam, do not choose "Line 2 is wrong because you cannot multiply by $a$". Multiplying is always valid.
2. **Line 6 contains a second division** (by $b$). It is not the *first* error, and it could be justified (if $b = 0$ then $a = 0$ too, and Line 5 says $0 = 0$, not $2 = 1$; this is part of why the proof is careful to say "$2b = b$" first). TMUA asks for the first error.
3. **The substitution test located the error without any insight.** It also pointed straight to the cause: the line before the failure was "$2 \times 0 = 1 \times 0$".

**A fallacy where the division is innocent.** Not every division in a suspicious proof is the error. Consider this argument. "Let $x$ be a real number with $x^2 + x + 1 = 0$. Then $x \ne 0$ (since $0^2 + 0 + 1 = 1 \ne 0$), so we may divide by $x$: $x + 1 + \frac1x = 0$. From the original equation, $x + 1 = -x^2$, so $-x^2 + \frac1x = 0$, giving $x^3 = 1$, so $x = 1$. Substituting into the original: $1 + 1 + 1 = 0$, so $3 = 0$." Here the division by $x$ is fully justified: the proof showed $x \ne 0$ first. The real problem is that the starting equation has **no real solutions** (its discriminant is $1 - 4 = -3 < 0$). Every step from "$x^2 + x + 1 = 0$" to "$x = 1$" is a valid forward implication, so the argument proves "if $x$ is a real solution then $x = 1$", which is true vacuously. The error is the final step, which treats $x = 1$ as if it were a solution and substitutes back. Worked Example 4 sets this out. The moral: check whether a division is justified before you accuse it.

**Cancellation in modular arithmetic.** Computer scientists work constantly with arithmetic modulo $n$, the remainders $0, 1, \ldots, n - 1$ with addition and multiplication done "mod $n$". Here cancellation fails in a new way: you can have $ab \equiv ac \pmod n$ with $a \not\equiv 0$ and still $b \not\equiv c$. For example, modulo 6:
$$2 \times 4 = 8 \equiv 2 \pmod 6 \qquad\text{and}\qquad 2 \times 1 = 2 \equiv 2 \pmod 6,$$
so $2 \times 4 \equiv 2 \times 1 \pmod 6$, yet $4 \not\equiv 1 \pmod 6$. The number 2 is not zero mod 6, but it behaves like a "partial zero": $2 \times 3 = 6 \equiv 0$. Such numbers are called **zero divisors**, and the zero product property fails for them ($2 \times 3 \equiv 0$ with neither factor $\equiv 0$).

The correct rule: modulo $n$, you may cancel $a$ from $ab \equiv ac$ exactly when $\gcd(a, n) = 1$. The idea of the proof: $ab \equiv ac$ means $n$ divides $a(b - c)$; if $a$ and $n$ share no factor, then $n$ must divide $b - c$ (this uses Euclid's lemma in its general form, which you meet in number theory). Modulo 12, for instance, the numbers you may safely cancel are $1, 5, 7, 11$. This is the reason cryptographic systems such as RSA are built on numbers coprime to the modulus, and why "modulo a prime $p$" is so convenient: every non-zero number is coprime to $p$, so cancellation works for every non-zero $a$, just as for real numbers. TMUA will not test modular arithmetic in depth, but a question may use remainders, and this example shows that "non-zero" is the condition for real numbers, not a universal law.

Pause and predict: modulo 10, does $4x \equiv 8$ have exactly one solution among $x = 0, 1, \ldots, 9$? (No. $x = 2$ gives $8$ and $x = 7$ gives $28 \equiv 8$. Cancelling 4 would wrongly give the single answer $x = 2$, because $\gcd(4, 10) = 2 \ne 1$.)

# How TMUA tests this, and a method for each type
Questions on dividing by zero and cancelling come in four main forms. For each, here is the method.

**Type 1: "Which line contains the first error?"** A purported proof of a false (often absurd) conclusion, with numbered lines.

*Method.* (a) Write down what each hypothesis says in the form "something $= 0$". (b) Choose values satisfying the hypotheses, preferably small ones like 1. (c) Evaluate each line. (d) The first false line is just after the faulty step; check that the step divides or cancels by something that is 0 for your values. (e) If the faulty step is not a division, read it again: it may be a different error (squaring, a sign slip, a wrong factorisation), and the question may be testing whether you jump to the wrong conclusion.

**Type 2: "Which of the following best describes the argument?"** Options describe errors: "the step from line 4 to line 5 is invalid because it divides by zero", "the argument is correct", "the argument only proves the converse", and so on.

*Method.* Find the error as in Type 1, then read each option slowly. A good option names both the **location** and the **reason**. Beware options that name the right line with the wrong reason (for instance "line 5 is wrong because it divides by $b$" when the problem is dividing by $a - b$), and options that blame a valid step such as multiplying.

**Type 3: "How many solutions?" or "Which solutions are missing?"** An equation, sometimes with a student's working, in which a factor appears on both sides.

*Method.* Never cancel. Bring everything to one side, factorise fully, list the solutions of each factor within the given interval, and take the union (remove repeats). If a student's working is given, the missing solutions are the zeros of whatever they divided by.

**Type 4: "Which values must be rejected?"** An equation with fractions, cleared by multiplying.

*Method.* Note the excluded values (zeros of every denominator) before you start. Clear fractions, solve, and then reject any candidate that is an excluded value. Check each surviving candidate in the original if there is time.

**A quick reference of safe and unsafe steps.**

| Step | Safe when |
|---|---|
| Divide both sides by $m$ | $m \ne 0$ is known at that point |
| Cancel a factor in an equation | you have separately handled the case where it is 0 |
| Cancel a factor in a fraction | you state the excluded values; the function changes domain otherwise |
| Multiply both sides by $m$ | always valid; reversible only where $m \ne 0$, so check candidates where $m = 0$ |
| Conclude $b = c$ from $ab = ac$ | $a \ne 0$ |
| Conclude $p = 0$ or $q = 0$ from $pq = 0$ | always (real numbers); fails modulo a composite $n$ |

**Timing.** TMUA gives about 90 seconds per question. The substitution test takes about 30 seconds for a five-line proof and is almost never wrong, so use it whenever the conclusion is visibly false. For "how many solutions" questions, factorising takes the same time as cancelling and is always right.

Pause and predict: a student's working says "$x(x + 2) = 5x$, so $x + 2 = 5$, so $x = 3$." In a Type 3 question asking for the number of solutions, what answer should you give? (Two: $x(x + 2 - 5) = 0$, so $x = 0$ or $x = 3$.)

# Worked examples

::: example d1 | Losing a root
A student solves $x^2 = 5x$ as follows. "Divide both sides by $x$: $x = 5$. So the only solution is $x = 5$." Identify the error and give the complete solution.
--- solution
**Error.** The step divides by $x$ without knowing that $x \ne 0$. Dividing by an expression loses exactly the solutions at which it is zero, here $x = 0$. Check: $0^2 = 0 = 5 \times 0$, so $x = 0$ is a solution that has been lost.

**Correct solution.** Bring everything to one side and factorise:
$$x^2 - 5x = 0 \;\Longrightarrow\; x(x - 5) = 0 \;\Longrightarrow\; x = 0 \text{ or } x = 5.$$
Each step is reversible, so the solution set is exactly $\{0, 5\}$.

**Alternative (cases).** If $x = 0$: the equation reads $0 = 0$, true, so 0 is a solution. If $x \ne 0$: divide by $x$ to get $x = 5$, which checks. Together: $x = 0$ or $x = 5$.
:::

::: example d2 | A trigonometric count with an overlap
Find the number of solutions of $\cos x \sin x = \cos x$ in the interval $0 \le x \le 2\pi$.
--- solution
**Do not divide by $\cos x$**: it is zero at $x = \frac{\pi}{2}$ and $x = \frac{3\pi}{2}$, which lie in the interval.

Bring everything to one side and factorise:
$$\cos x \sin x - \cos x = 0 \;\Longrightarrow\; \cos x\,(\sin x - 1) = 0.$$
By the zero product property, $\cos x = 0$ or $\sin x = 1$.

- $\cos x = 0$ on $[0, 2\pi]$: $x = \frac{\pi}{2}$ or $x = \frac{3\pi}{2}$.
- $\sin x = 1$ on $[0, 2\pi]$: $x = \frac{\pi}{2}$ only.

The solution set is the union $\{\frac{\pi}{2}, \frac{3\pi}{2}\}$, since $\frac{\pi}{2}$ appears in both branches and is counted once. **Answer: 2 solutions.**

Check $x = \frac{3\pi}{2}$: $\cos x = 0$, so both sides are 0. Correct. Note the two classic wrong answers: dividing by $\cos x$ gives $\sin x = 1$ and only **1** solution; factorising but adding the branch counts gives **3**.
:::

::: example d2 | Clearing fractions and an empty answer
Solve $\dfrac{x}{x - 3} + 2 = \dfrac{3}{x - 3}$.
--- solution
**Excluded value.** The denominators vanish at $x = 3$, so the equation is defined only for $x \ne 3$.

**Clear fractions.** Multiply both sides by $x - 3$ (valid, and reversible wherever $x \ne 3$):
$$x + 2(x - 3) = 3 \;\Longrightarrow\; 3x - 6 = 3 \;\Longrightarrow\; x = 3.$$
**Check.** The only candidate is $x = 3$, which is the excluded value. Since multiplying by $x - 3$ can only introduce extra solutions where $x - 3 = 0$, and every genuine solution must be among the candidates, there are **no solutions**.

**Written explanation for a mark scheme.** "Multiplying by $x - 3$ gives $x = 3$; but $x = 3$ makes the denominators zero, so it is not in the domain of the original equation. Hence the equation has no real solutions."
:::

::: example d3 | A division that is not the error
A purported proof reads:

(1) Let $x$ be a real number with $x^2 + x + 1 = 0$.
(2) Then $x \ne 0$, since $0^2 + 0 + 1 = 1$.
(3) Dividing (1) by $x$: $x + 1 + \frac1x = 0$.
(4) From (1), $x + 1 = -x^2$. Substituting into (3): $-x^2 + \frac1x = 0$.
(5) Multiplying by $x$: $x^3 = 1$, so $x = 1$.
(6) Substituting $x = 1$ into (1): $1 + 1 + 1 = 0$, that is $3 = 0$.

Which line contains the first error?
--- solution
**Audit the divisions first.** Line (3) divides by $x$, but line (2) has just proved $x \ne 0$ (if $x$ satisfies (1)). So line (3) is justified. Line (5) multiplies by $x$, which is always valid. Over the real numbers, $x^3 = 1$ does imply $x = 1$ (since $x^3 - 1 = (x - 1)(x^2 + x + 1)$ and the cube function is increasing). So lines (2) to (5) are valid forward deductions: **if** $x$ satisfies (1), **then** $x = 1$.

**Find the flaw.** Line (6) treats $x = 1$ as a solution of (1) and substitutes it back. But (5) only says that any solution must equal 1; it does not say 1 is a solution. In fact (1) has no real solutions: its discriminant is $1^2 - 4 \times 1 \times 1 = -3 < 0$. So the chain "if $x$ satisfies (1) then $x = 1$" is vacuously true, and line (6) wrongly reverses it. **The first error is line (6).** (Alternatively: the argument shows that assuming a real solution exists leads to $3 = 0$, which is a correct proof by contradiction that there is no real solution.)

**Lesson.** A division that has been justified, as in line (3), is not an error. Before accusing a division, check whether the proof has already established that the divisor is non-zero.
:::

::: example d3 | Counting solutions of a factored equation
How many real solutions does $(x^2 - 4)(x^2 - 3) = 2x(x^2 - 4)$ have?
--- solution
A candidate who cancels $x^2 - 4$ gets $x^2 - 3 = 2x$, so $x^2 - 2x - 3 = 0$, $(x - 3)(x + 1) = 0$, and $x = 3$ or $x = -1$: 2 solutions. This loses the zeros of $x^2 - 4$.

**Correct method.** Bring everything to one side:
$$(x^2 - 4)(x^2 - 3) - 2x(x^2 - 4) = 0 \;\Longrightarrow\; (x^2 - 4)(x^2 - 2x - 3) = 0 \;\Longrightarrow\; (x - 2)(x + 2)(x - 3)(x + 1) = 0.$$
So $x \in \{-2, -1, 2, 3\}$. These four values are distinct. **Answer: 4 solutions.**

Check $x = 2$: left side $0 \times 1 = 0$; right side $4 \times 0 = 0$. Correct.
:::

::: stretch | The disguised zero, and cancellation modulo n
(a) A purported proof reads:

(1) Let $a$ and $b$ be positive reals with $a > b$, and let $c = a - b$.
(2) Then $a = b + c$.
(3) Multiplying both sides by $a - b$: $a^2 - ab = ab + ac - b^2 - bc$.
(4) Rearranging: $a^2 - ab - ac = ab - b^2 - bc$.
(5) Factorising: $a(a - b - c) = b(a - b - c)$.
(6) Dividing by $a - b - c$: $a = b$.
(7) This contradicts $a > b$, so no such $a$, $b$ exist.

Find the first error and explain it. Use the values $a = 3$, $b = 1$ to confirm.

(b) Show that the purported deduction "$6x \equiv 6y \pmod{15}$, so $x \equiv y \pmod{15}$" is invalid, and find how many $x \in \{0, 1, \ldots, 14\}$ satisfy $6x \equiv 6 \pmod{15}$.
--- solution
**(a)** From line (1), $c = a - b$, so $a - b - c = 0$. Lines (2) to (5) are valid: (3) multiplies both sides of (2) by $a - b$ and expands ($a(a - b) = a^2 - ab$ and $(b + c)(a - b) = ab - b^2 + ac - bc$); (4) subtracts $ac$ from both sides and moves terms; (5) factorises correctly, since $a^2 - ab - ac = a(a - b - c)$ and $ab - b^2 - bc = b(a - b - c)$. **The first error is line (6)**, which divides by $a - b - c = 0$.

Check with $a = 3$, $b = 1$, so $c = 2$: line (2) gives $3 = 3$; line (3) gives $9 - 3 = 3 + 6 - 1 - 2$, that is $6 = 6$; line (4) gives $9 - 3 - 6 = 3 - 1 - 2$, that is $0 = 0$; line (5) gives $3 \times 0 = 1 \times 0$; line (6) gives $3 = 1$, false. The first false line is (6), confirming the diagnosis. The correct conclusion from (5) is "$a - b - c = 0$ or $a = b$", and the first alternative holds.

**(b)** Counterexample: $x = 1$, $y = 6$. Then $6 \times 1 = 6$ and $6 \times 6 = 36 = 2 \times 15 + 6$, so $6x \equiv 6y \pmod{15}$, but $1 \not\equiv 6 \pmod{15}$. The cancellation fails because $\gcd(6, 15) = 3 \ne 1$.

$6x \equiv 6 \pmod{15}$ means $15 \mid 6(x - 1)$, that is $5 \mid 2(x - 1)$, and since $\gcd(2, 5) = 1$, $5 \mid x - 1$. So $x \equiv 1 \pmod 5$, giving $x \in \{1, 6, 11\}$: **3 values**. In general the number of solutions is $\gcd(6, 15) = 3$, and cancelling 6 would wrongly give the single answer $x = 1$.
:::

# Common mistakes
- **Dividing by a factor that might be zero.** From $x(x - 4) = 3(x - 4)$, writing $x = 3$ loses $x = 4$. Fix: collect on one side and factorise, or split into the cases "factor $= 0$" and "factor $\ne 0$".
- **Writing $ab = ac \Rightarrow b = c$ with no condition.** The correct statement is $ab = ac \Rightarrow (a = 0 \text{ or } b = c)$.
- **Missing a disguised zero.** "Let $a = b$" at line 1 makes $a - b$, $a^2 - b^2$ and $a^3 - b^3$ all zero at line 5. Rewrite every hypothesis as "something $= 0$".
- **Blaming a valid step.** Multiplying both sides by anything, even 0, is valid. Dividing by something the proof has already shown to be non-zero is valid. Do not choose an option that accuses these.
- **Forgetting the excluded values after clearing fractions.** A candidate that makes a denominator zero is never a solution.
- **Treating $\frac{x^2 - 1}{x - 1}$ and $x + 1$ as the same function.** They differ at $x = 1$, where the first is undefined.
- **Double counting when branches overlap.** In $\cos x(\sin x - 1) = 0$, the value $\frac{\pi}{2}$ comes from both branches but is one solution.
- **Thinking $0 \div 5$ is a problem.** It is 0. Only division **by** zero is undefined.
- **Assuming cancellation works in every number system.** Modulo a composite $n$, cancelling $a$ needs $\gcd(a, n) = 1$, not just $a \not\equiv 0$.

# Exam technique
- **When a proof reaches an absurd conclusion, substitute.** Pick values that satisfy the hypotheses and evaluate each line; look for "$0 = 0$" followed by a false line.
- **When an equation has a factor on both sides, factorise instead of cancelling.** This takes no longer and never loses solutions. For "how many solutions", list each branch within the interval and take the union.
- **When clearing fractions, write the excluded values first.** Then reject any candidate that matches one.
- **Name location and reason.** "Line 5 is wrong because it divides by $a - b$, which is 0 since $a = b$" is the shape of the right option.
- **Check the division is not already justified.** If an earlier line establishes the divisor is non-zero (or the case being handled is "$m \ne 0$"), the error is elsewhere.
- **Use test values at the zeros of the divisor.** If a student divided by $\sin x$, test $x = 0$ and $x = \pi$ in the original equation.

# Board notes
- **TMUA**: Err2 names "$ab = ac$, so $b = c$" as a standard error, and the *Notes on Logic and Proof* list "dividing or multiplying by zero" under common errors. Expect it in Paper 2 "first error" questions, often disguised as division by $x - y$ or similar, and in Paper 1 solution-counting questions, especially trigonometric equations on a given interval.
- **A level (AQA 7357, Edexcel 9MA0, OCR H240)**: the same error loses the final accuracy mark in "solve" questions (for example cancelling $\sin\theta$ in a trigonometric equation), and "identify the error in this student's working" questions are part of the proof and argument themes in all three specifications. Mark schemes often require the lost solution to be stated explicitly.
- **MAT and STEP**: no separate error section, but solutions that divide without checking for zero are marked as incomplete. STEP mark schemes in particular reward explicitly treating the zero case.

# Connections
- **Identifying errors in purported proofs**: the general audit and substitution test applied here.
- **Squaring equations and extra solutions** (next lesson): the same "forward-only step, so check candidates" logic, with squaring in place of multiplying by zero.
- **Inequalities: multiplying, squaring, applying functions**: multiplying by an expression of unknown sign, the inequality version of this error.
- **Invalid deductions with trig and inverse functions**: $\sin A = \sin B \not\Rightarrow A = B$, the other Err2 example, also a non-reversible step.
- **Proof by cases**: the correct way to divide when the divisor might be zero.
- **Number theory and computer science**: zero divisors modulo $n$, modular inverses (which exist exactly when $\gcd(a, n) = 1$), RSA, and division-by-zero runtime errors and NaN in IEEE 754 floating point.

# Summary
- $a \div b$ is the unique $q$ with $qb = a$. For $b = 0$: no $q$ works if $a \ne 0$, and every $q$ works if $a = 0$. Either way the quotient is undefined.
- $q \times 0 = 0$ for every $q$ (from the distributive law), so multiplying by 0 destroys information.
- Zero product property: $pq = 0 \iff (p = 0 \text{ or } q = 0)$.
- Cancellation law: $ab = ac \Rightarrow (a = 0 \text{ or } b = c)$; only with $a \ne 0$ may you conclude $b = c$.
- Dividing by a factor loses the solutions where it is zero; factorise instead.
- Multiplying by an expression is valid but reversible only where it is non-zero; check candidates at its zeros (clearing fractions).
- Disguised zeros come from hypotheses ($a = b$ makes $a - b = 0$) or from known zeros of functions ($\ln 1$, $\sin \pi$).
- Modulo $n$, cancel $a$ only when $\gcd(a, n) = 1$.

# Sources
- UAT-UK, *TMUA Content Specification*, Paper 2, errors in proofs: Err1 "Identifying errors in purported proofs" and Err2 on common errors, with the example of claiming that if $ab = ac$ then $b = c$, as reproduced in the *TMUA Notes on Logic and Proof* (2021), "The relevant part of the specification", read via the STEP Support copy at maths.org.
- UAT-UK, *TMUA Notes on Logic and Proof* (2021), section "Common errors in proofs", subsection on dividing or multiplying by zero (the example $7 \times 0 = 5 \times 0$ and a purported proof that $1 = 0$), and the subsection on square roots and squaring equations for the logic of extra solutions.
- Richard Hammack, *Book of Proof* (3rd edition), Chapter 4 "Direct Proof" (4.5 "Using Cases") for proof by cases as the correct way to handle a divisor that might be zero, and Chapter 5 "Contrapositive Proof" (5.2 "Congruence of Integers") for arithmetic modulo $n$.
- Lehman, Leighton and Meyer, *Mathematics for Computer Science* (MIT 6.042J), Chapter 1 "What is a Proof?" (bogus proofs), and Chapter 9 "Number Theory" on modular arithmetic, cancellation and the condition $\gcd(a, n) = 1$.
- Wikipedia, "Mathematical fallacy", section on division by zero, for the history of the classic $2 = 1$ fallacy.
- Every solution set, count and modular calculation in this lesson was checked by computation in Python (SymPy `solveset` and direct enumeration).

# Retrieval
Q: What is the correct conclusion from $ab = ac$?
A: $a = 0$ or $b = c$.
Q: Why is $5 \div 0$ undefined?
A: No number $q$ satisfies $q \times 0 = 5$, since $q \times 0 = 0$ for every $q$.
Q: Why is $0 \div 0$ undefined?
A: Every number $q$ satisfies $q \times 0 = 0$, so there is no unique quotient.
Q: State the zero product property.
A: For reals, $pq = 0$ if and only if $p = 0$ or $q = 0$.
Q: Cancelling a factor $f(x)$ from both sides of an equation does what to the solution set?
A: It can lose the solutions where $f(x) = 0$.
Q: Multiplying both sides by $m(x)$ when clearing fractions can do what?
A: Introduce extraneous solutions, but only at zeros of $m(x)$; check those.
Q: How many solutions has $\sin x \cos x = \frac12 \sin x$ on $0 \le x \le 2\pi$?
A: Five: $0, \frac{\pi}{3}, \pi, \frac{5\pi}{3}, 2\pi$.
Q: In the substitution test, what pattern signals a division by zero?
A: A true line of the form $p \times 0 = q \times 0$ (that is $0 = 0$) followed by a false line.
Q: When may you cancel $a$ from $ab \equiv ac \pmod n$?
A: When $\gcd(a, n) = 1$.
Q: Are $\frac{x^2 - 1}{x - 1}$ and $x + 1$ the same function?
A: No: they agree except at $x = 1$, where the first is undefined.

# Questions
::: q mcq d1 id=dbz-01 sec=1 kind=detail
Which deduction does TMUA specification item Err2 give as an example of a common error in purported proofs?
- [ ] If $a^2 = b^2$ then $a = b$.
- [x] If $ab = ac$ then $b = c$.
- [ ] If $a < b$ then $\frac1a > \frac1b$.
- [ ] If $\frac{a}{b} = \frac{c}{d}$ then $ad = bc$.
- [ ] If $a + b = a + c$ then $b = c$.
--- explanation
Err2 names "$ab = ac$, so $b = c$" (and "$\sin A = \sin B$, so $A = B$"). The squaring and reciprocal errors are real errors but are not the Err2 wording. The last option is always valid (subtract $a$), and the fourth is valid whenever the fractions exist.
:::

::: q mcq d1 id=dbz-02 sec=1 kind=detail
The *TMUA Notes on Logic and Proof* illustrate the error of dividing by zero with which simple example?
- [ ] $0 \div 7 = 0$, so $7 = 0$.
- [ ] $7 = 5 + 2$, so $7 - 5 = 2$.
- [x] $7 \times 0 = 5 \times 0$ is true, but dividing by 0 to get $7 = 5$ is invalid.
- [ ] $\sqrt{25} = \pm 5$.
- [ ] $-5 < 4$, so $25 < 16$.
--- explanation
The Notes use $7 \times 0 = 5 \times 0$. The square root and inequality examples belong to the other two parts of the "Common errors" section, and the first option is not an example from the Notes (and $0 \div 7 = 0$ is true).
:::

::: q mcq d1 id=dbz-03 sec=2 kind=detail
Which statement correctly explains why $0 \div 0$ is undefined?
- [ ] No number $q$ satisfies $q \times 0 = 0$.
- [x] Every number $q$ satisfies $q \times 0 = 0$, so there is no unique quotient.
- [ ] $0 \div 0 = 1$, but only by convention.
- [ ] It is defined and equals 0, because $0 \div$ anything is 0.
- [ ] It is undefined only because calculators give an error.
--- explanation
Division $a \div b$ asks for the unique $q$ with $qb = a$. For $0 \div 0$ every $q$ works, so uniqueness fails. "No number works" is the reason for $a \div 0$ with $a \ne 0$. "$0 \div$ anything is 0" holds only for non-zero divisors.
:::

::: q mcq d1 id=dbz-04 sec=2
Which of these expressions is defined (a real number) when $x = 2$?
- [ ] $\dfrac{x + 2}{x - 2}$
- [ ] $\dfrac{x^2 - 4}{x - 2}$
- [x] $\dfrac{x - 2}{x + 2}$
- [ ] $\dfrac{1}{x^2 - 3x + 2}$
- [ ] $\dfrac{x}{x^2 - 4}$
--- explanation
At $x = 2$: $\frac{0}{4} = 0$, defined. All the others have a denominator that is zero at $x = 2$: $x - 2$, $x - 2$ again (giving $\frac00$, still undefined), $x^2 - 3x + 2 = (x - 1)(x - 2)$, and $x^2 - 4$. Zero in the numerator is not a problem.
:::

::: q mcq d1 id=dbz-05 sec=3 kind=detail
Real numbers $a$, $b$, $c$ satisfy $ab = ac$. Which of the following must be true?
- [ ] $b = c$
- [ ] $a = 0$
- [ ] $a = 0$ and $b = c$
- [x] $a = 0$ or $b = c$
- [ ] $a \ne 0$ and $b = c$
--- explanation
$ab = ac \Rightarrow a(b - c) = 0 \Rightarrow a = 0$ or $b = c$. Counterexamples to the others: $a = 0, b = 1, c = 2$ breaks "$b = c$" and "$a \ne 0$ and $b = c$"; $a = 1, b = c = 2$ breaks "$a = 0$" and "$a = 0$ and $b = c$".
:::

::: q mcq d2 id=dbz-06 sec=3
In the proof of the zero product property ("if $pq = 0$ then $p = 0$ or $q = 0$"), what justifies multiplying $pq = 0$ by $\frac1p$?
- [ ] Multiplying by any number is reversible.
- [x] The proof is in the case $p \ne 0$, so $\frac1p$ exists.
- [ ] $\frac1p$ exists for every real $p$.
- [ ] It is assumed that $q \ne 0$.
- [ ] The step is not justified; the zero product property cannot be proved.
--- explanation
The proof splits into the cases $p = 0$ (done) and $p \ne 0$, and only in the second case does it use $\frac1p$. $\frac1p$ does not exist when $p = 0$. Multiplying is reversible only by a non-zero number. Assuming $q \ne 0$ would be assuming part of what is to be shown.
:::

::: q mcq d2 id=dbz-07 sec=4
How many real solutions does $x^2(x - 5) = 9(x - 5)$ have?
- [ ] 0
- [ ] 1
- [ ] 2
- [x] 3
- [ ] 4
- [ ] infinitely many
--- explanation
$(x - 5)(x^2 - 9) = 0$, so $(x - 5)(x - 3)(x + 3) = 0$ and $x \in \{-3, 3, 5\}$. Cancelling $x - 5$ gives 2 solutions and loses $x = 5$.
:::

::: q mcq d2 id=dbz-08 sec=4
A student solves $(x + 1)(x - 2) = 4(x + 1)$ by cancelling $x + 1$ and obtains $x = 6$. Which statement is correct?
- [ ] The student's answer is complete.
- [ ] $x = 6$ is not a solution.
- [x] $x = 6$ is a solution, and $x = -1$ has been lost.
- [ ] $x = 2$ has been lost.
- [ ] $x = 6$ is a solution, and $x = 1$ has been lost.
--- explanation
$(x + 1)(x - 2 - 4) = 0$ gives $x = -1$ or $x = 6$. Cancelling loses the zero of the cancelled factor, $x = -1$. $x = 2$ makes the left side 0 but the right side 12, so it is not a solution.
:::

::: q mcq d2 id=dbz-09 sec=4
How many solutions does $\sin^2 x = \sin x$ have in $0 \le x < 2\pi$?
- [ ] 1
- [ ] 2
- [x] 3
- [ ] 4
- [ ] 5
--- explanation
$\sin x(\sin x - 1) = 0$, so $\sin x = 0$ ($x = 0$ or $\pi$; $2\pi$ is excluded by the strict inequality) or $\sin x = 1$ ($x = \frac{\pi}{2}$). Three solutions. Dividing by $\sin x$ gives only 1. Answering 4 includes $2\pi$, which is outside the interval.
:::

::: q mcq d1 id=dbz-10 sec=5 kind=detail
Which statement about $f(x) = \dfrac{x^2 - 1}{x - 1}$ is true?
- [ ] $f(x) = x + 1$ for every real $x$.
- [x] $f(x) = x + 1$ for every real $x \ne 1$, and $f(1)$ is undefined.
- [ ] $f(1) = 2$.
- [ ] $f(1) = 0$.
- [ ] $f(x)$ is undefined at $x = -1$.
--- explanation
Cancelling $x - 1$ is valid only where $x - 1 \ne 0$. At $x = 1$, $f$ is $\frac00$, undefined (the limit is 2, but that is not a value of $f$). At $x = -1$, $f(-1) = \frac{0}{-2} = 0$, defined.
:::

::: q mcq d2 id=dbz-11 sec=5
A purported proof begins "Let $x$ and $y$ be real numbers with $x + y = 0$ and $x \ne 0$." Later it divides by one of the expressions below. Which division is certainly by zero?
- [ ] $x - y$
- [ ] $x$
- [x] $x^2 - y^2$
- [ ] $x^2 + y^2$
- [ ] $xy$
--- explanation
$x^2 - y^2 = (x - y)(x + y)$ and $x + y = 0$. The others: $x - y = 2x \ne 0$; $x \ne 0$ by hypothesis; $x^2 + y^2 = 2x^2 > 0$; $xy = -x^2 \ne 0$. So those divisions are justified.
:::

::: q mcq d2 id=dbz-12 sec=5
How many solutions does $x \ln x = 2 \ln x$ have for $x > 0$?
- [ ] 0
- [ ] 1
- [x] 2
- [ ] 3
- [ ] 4
--- explanation
$\ln x\,(x - 2) = 0$, so $\ln x = 0$ ($x = 1$) or $x = 2$. Dividing by $\ln x$ gives only $x = 2$, losing $x = 1$, where both sides are 0.
:::

::: q mcq d1 id=dbz-13 sec=6 kind=detail
When you multiply both sides of an equation by an expression $m(x)$, which statement is correct?
- [ ] The step is invalid unless $m(x) \ne 0$ for all $x$.
- [ ] The step can lose solutions where $m(x) = 0$.
- [x] The step is valid, but extra solutions may appear where $m(x) = 0$.
- [ ] The step is reversible for every $x$.
- [ ] The step can introduce extra solutions anywhere.
--- explanation
Multiplying equal things by the same quantity gives equal things, so the step is valid and loses nothing. It is reversible wherever $m(x) \ne 0$, so any extraneous candidates must be zeros of $m(x)$. Losing solutions is the effect of dividing, not multiplying.
:::

::: q mcq d2 id=dbz-14 sec=6
How many real solutions does $\dfrac{x + 2}{x - 1} = \dfrac{3}{x - 1}$ have?
- [x] 0
- [ ] 1
- [ ] 2
- [ ] infinitely many
- [ ] It depends on whether $x > 1$.
--- explanation
Multiplying by $x - 1$ gives $x + 2 = 3$, so $x = 1$. But $x = 1$ makes both denominators zero, so it is excluded. The only candidate fails, so there are no solutions. Answering 1 forgets the excluded value.
:::

::: q mcq d2 id=dbz-15 sec=6
Solve $\dfrac{x^2}{x + 2} = \dfrac{4}{x + 2}$.
- [ ] $x = 2$ or $x = -2$
- [x] $x = 2$ only
- [ ] $x = -2$ only
- [ ] no solutions
- [ ] every real $x$ except $-2$
--- explanation
Clearing fractions gives $x^2 = 4$, so the candidates are $\pm 2$. At $x = -2$ the denominators vanish, so reject it. At $x = 2$: $\frac{4}{4} = \frac{4}{4}$. So $x = 2$ only.
:::

::: q mcq d2 id=dbz-16 sec=7
In the purported proof: (1) $a = b$; (2) $a^2 = ab$; (3) $a^2 - b^2 = ab - b^2$; (4) $(a + b)(a - b) = b(a - b)$; (5) $a + b = b$; (6) $2b = b$; (7) $2 = 1$. Which is the first invalid step?
- [ ] From (1) to (2), because it multiplies by $a$, which may be zero.
- [ ] From (3) to (4), because the factorisation is wrong.
- [x] From (4) to (5), because it divides by $a - b$, which is zero.
- [ ] From (6) to (7), because it divides by $b$, which may be zero.
- [ ] There is no invalid step.
--- explanation
Line (1) makes $a - b = 0$, and the step from (4) to (5) divides by it. Multiplying by $a$ is always valid, the factorisation in (4) is correct, and the step (6) to (7) is a later division, not the first error. The conclusion is false, so there must be an error.
:::

::: q mcq d1 id=dbz-17 sec=7 kind=detail
Modulo 12, for which value of $a$ is it valid to conclude $b \equiv c \pmod{12}$ from $ab \equiv ac \pmod{12}$?
- [ ] $a = 2$
- [ ] $a = 3$
- [ ] $a = 4$
- [x] $a = 7$
- [ ] $a = 6$
--- explanation
Cancellation modulo $n$ needs $\gcd(a, n) = 1$. Only $\gcd(7, 12) = 1$. For example $2 \times 6 \equiv 2 \times 0 \pmod{12}$ with $6 \not\equiv 0$, and similarly $3 \times 4 \equiv 3 \times 0$, $4 \times 3 \equiv 4 \times 0$, $6 \times 2 \equiv 6 \times 0$.
:::

::: q mcq d2 id=dbz-18 sec=7
How many $x \in \{0, 1, 2, \ldots, 9\}$ satisfy $4x \equiv 8 \pmod{10}$?
- [ ] 0
- [ ] 1
- [x] 2
- [ ] 4
- [ ] 10
--- explanation
$x = 2$ gives $8$ and $x = 7$ gives $28 \equiv 8$; no other value works (check all ten). Cancelling the 4 would give the single answer $x = 2$, but $\gcd(4, 10) = 2$, so cancellation is invalid and there are $\gcd(4, 10) = 2$ solutions.
:::

::: q mcq d2 id=dbz-19 sec=8
A purported proof reads: (1) Let $n$ be an integer with $n > 2$. (2) Then $n - 2 > 0$. (3) $n(n - 2) = n^2 - 2n$. (4) Dividing (3) by $n - 2$: $n = \frac{n^2 - 2n}{n - 2}$. Which best describes line (4)?
- [ ] It is invalid because $n - 2$ might be zero.
- [x] It is valid, because line (2) shows $n - 2 \ne 0$.
- [ ] It is invalid because you may only divide by constants.
- [ ] It is invalid because $n^2 - 2n$ might be zero.
- [ ] It is valid only if $n$ is even.
--- explanation
Line (2) establishes $n - 2 > 0$, so the division is justified. A zero numerator is not a problem (and $n^2 - 2n = n(n - 2) > 0$ here anyway). Do not accuse a division that the proof has already justified.
:::

::: q mcq d2 id=dbz-20 sec=8
A student writes: "$\sin x \cos x = \sin x$, so $\cos x = 1$, so on $0 \le x \le 2\pi$ the solutions are $x = 0$ and $x = 2\pi$." Which best describes the student's work?
- [ ] Correct and complete.
- [ ] Wrong: $\cos x = 1$ has no solutions in the interval.
- [x] Incomplete: dividing by $\sin x$ loses $x = \pi$, so there are 3 solutions.
- [ ] Incomplete: it loses $x = \frac{\pi}{2}$ and $x = \frac{3\pi}{2}$.
- [ ] Wrong: $x = 0$ is not a solution.
--- explanation
$\sin x(\cos x - 1) = 0$, so $\sin x = 0$ ($0, \pi, 2\pi$) or $\cos x = 1$ ($0, 2\pi$). The union is $\{0, \pi, 2\pi\}$: 3 solutions. The only lost value is $\pi$, which is a zero of $\sin x$ not already in the other branch. $\frac{\pi}{2}$ and $\frac{3\pi}{2}$ are zeros of $\cos x$, irrelevant here.
:::

::: q mcq d3 id=dbz-21 sec=4
How many solutions does $x(x - 1)(x - 2) = 6(x - 1)(x - 2)$ have, and how many would a student find by cancelling $(x - 1)(x - 2)$?
- [ ] 3 solutions; the student finds 3
- [ ] 2 solutions; the student finds 1
- [x] 3 solutions; the student finds 1
- [ ] 1 solution; the student finds 1
- [ ] 4 solutions; the student finds 2
--- explanation
$(x - 1)(x - 2)(x - 6) = 0$, so $x \in \{1, 2, 6\}$: 3 solutions. Cancelling leaves $x = 6$ only. Each cancelled linear factor loses one solution.
:::

::: q mcq d2 id=dbz-22 sec=2 kind=detail
Which fact, proved from the distributive law, is the underlying reason that dividing by zero cannot be given a sensible value?
- [ ] $q + 0 = q$ for every $q$.
- [x] $q \times 0 = 0$ for every $q$.
- [ ] $q \times 1 = q$ for every $q$.
- [ ] $0 - q = -q$ for every $q$.
- [ ] $q^0 = 1$ for every non-zero $q$.
--- explanation
Since $q \times 0 = q \times (0 + 0) = q \times 0 + q \times 0$, we get $q \times 0 = 0$. So no number times 0 gives a non-zero answer, and every number times 0 gives 0. Defining $1/0$ as a number $\omega$ would force $\omega \times 0 = 1$ and so $1 = 0$. The other facts are true but irrelevant.
:::

::: q written d2 id=dbz-23 sec=4 marks=4
Find all solutions of $\sin 2x = \sin x$ in the interval $0 \le x \le 2\pi$, and explain why the method "divide both sides by $\sin x$" gives the wrong number of solutions.
--- markscheme
- M1: Uses $\sin 2x = 2\sin x \cos x$ and collects on one side: $\sin x(2\cos x - 1) = 0$.
- A1: $\sin x = 0$ gives $x = 0, \pi, 2\pi$.
- A1: $\cos x = \frac12$ gives $x = \frac{\pi}{3}, \frac{5\pi}{3}$; total five solutions.
- B1: Explains that dividing by $\sin x$ loses the solutions where $\sin x = 0$, giving only 2.
--- model
$\sin 2x = \sin x \iff 2\sin x\cos x - \sin x = 0 \iff \sin x(2\cos x - 1) = 0$. So $\sin x = 0$ or $\cos x = \frac12$. On $[0, 2\pi]$, $\sin x = 0$ at $x = 0, \pi, 2\pi$, and $\cos x = \frac12$ at $x = \frac{\pi}{3}, \frac{5\pi}{3}$. These are distinct, so the solutions are $x \in \{0, \frac{\pi}{3}, \pi, \frac{5\pi}{3}, 2\pi\}$, five in all. Dividing by $\sin x$ is only valid where $\sin x \ne 0$; it leaves $\cos x = \frac12$ and so misses the three values $0, \pi, 2\pi$, where both sides are 0.
--- explanation
The number of solutions lost equals the number of zeros of the cancelled factor in the interval (that are not also in the other branch).
:::

::: q written d2 id=dbz-24 sec=5 marks=4
*Purported proof that $2 = 1$.* (1) Let $x = 1$. (2) Then $x^2 = x$. (3) So $x^2 - 1 = x - 1$. (4) So $(x + 1)(x - 1) = x - 1$. (5) So $x + 1 = 1$. (6) Since $x = 1$, this gives $2 = 1$.

(a) Use the substitution $x = 1$ to find the first false line. (b) Explain precisely what is wrong with the step leading to it. (c) State the correct conclusion that can be drawn from line (4).
--- markscheme
- M1: Substitutes $x = 1$ into each line: (2) $1 = 1$, (3) $0 = 0$, (4) $2 \times 0 = 0$, (5) $2 = 1$.
- A1: Identifies line (5) as the first false line, so the step (4) to (5) is faulty.
- B1: The step divides both sides by $x - 1$, which is 0 since $x = 1$.
- B1: From (4), $(x - 1)(x + 1 - 1) = 0$, so $x = 1$ or $x = 0$ (equivalently, $x - 1 = 0$ or $x + 1 = 1$).
--- model
(a) With $x = 1$: line (2) reads $1 = 1$; line (3) reads $0 = 0$; line (4) reads $2 \times 0 = 0$, that is $0 = 0$; line (5) reads $2 = 1$, false. So line (5) is the first false line. (b) The step from (4) to (5) cancels the factor $x - 1$ from both sides. By line (1), $x - 1 = 0$, so this is division by zero; from $2 \times 0 = 1 \times 0$ nothing follows about 2 and 1. (c) Line (4) gives $(x - 1)(x + 1) - (x - 1) = 0$, so $(x - 1)\,x = 0$, hence $x = 1$ or $x = 0$. This is consistent with line (1).
--- explanation
Writing the right side of (4) as $1 \times (x - 1)$ makes the cancellation look natural, which is why this version is effective.
:::

::: q written d3 id=dbz-25 sec=6 marks=4
Solve $\dfrac{1}{x - 1} + \dfrac{1}{x + 1} = \dfrac{2}{x^2 - 1}$, explaining each step and why your conclusion is correct.
--- markscheme
- B1: States the excluded values $x = 1$ and $x = -1$.
- M1: Multiplies by $x^2 - 1 = (x - 1)(x + 1)$ to get $(x + 1) + (x - 1) = 2$.
- A1: Obtains $2x = 2$, so the only candidate is $x = 1$.
- A1: Rejects $x = 1$ because it is an excluded value, and concludes there are no solutions, noting that every solution of the original must be a candidate.
--- model
The equation is defined only for $x \ne \pm1$, since $x - 1$, $x + 1$ and $x^2 - 1$ must be non-zero. For such $x$, multiply both sides by $x^2 - 1 = (x - 1)(x + 1)$: $(x + 1) + (x - 1) = 2$, so $2x = 2$ and $x = 1$. Multiplying is a valid step, so every solution of the original equation is a solution of $2x = 2$; the only candidate is therefore $x = 1$. But $x = 1$ is excluded. Hence the equation has no real solutions.
--- explanation
The extra solution appeared exactly at a zero of the multiplier $x^2 - 1$, as the theory predicts.
:::
