---
id: tmua.paper-2-the-logic-of-arguments.true-false-and-statements
title: True, false and statements
version: 1
updated: 2026-12-27
minutes: 90
---
# Objectives
- Say precisely what a mathematical statement is, and sort sentences into statements and non-statements with a reason for each.
- Explain the two ground rules of the logic used in the TMUA: every statement is true or false, and no statement is both.
- Recognise that a statement can be true or false even when nobody yet knows which, and keep "is it a statement?" separate from "is it true?".
- Turn an open sentence (a sentence with a variable) into a statement by substituting a value or by quantifying, and say how the chosen set of values changes the truth value.
- Spot the hidden "for all" and "there exists" in ordinary mathematical sentences.
- Decide whether a statement is true or false by the right method: calculation, proof or counterexample.
- Use truth sets to decide when two statements are equivalent, and answer "must be true", "could be true" and "cannot be true" questions reliably.

# Prerequisites
- Confident GCSE number work: primes, factors, multiples, odd and even, powers and square roots.
- Solving linear and quadratic inequalities, and writing solution sets as intervals.
- No previous logic is needed. This is the first lesson of the Paper 2 logic unit, and every later lesson builds on it.

# Why statements come first
Paper 2 of the TMUA is called *Mathematical Reasoning*, and the first item on its content specification, Arg1, begins with the words "true and false". It looks like the easiest item on the list, and in a sense it is. But every question on Paper 2, without exception, asks you to decide whether something is true. "Which of the following statements is true?" "How many of the following must be true?" "Which of these is a counterexample to the statement?" "Which line of this proof is the first incorrect one?" (A line of a proof is incorrect exactly when the statement it makes is false, or does not follow.) If your idea of what "true" means is fuzzy, every one of those questions becomes a guess.

The official *Notes on Logic and Proof* open with statements for the same reason. Before you can combine statements with **not**, **and**, **or** and **if**, before you can talk about converses, contrapositives, necessary and sufficient conditions or quantifiers, you need to know what kind of object you are combining. A statement is the atom of logic. Everything else in the unit is a way of building bigger statements out of smaller ones, and of working out the truth of the big one from the truth of the small ones.

There is also a habit to build here, and it is the real reason this lesson is long. Strong candidates read a TMUA question and immediately ask three things about every sentence in it: *Is this actually a statement? If it contains a variable, what values is the variable allowed to take? What exactly would make it false?* Weak candidates skip those questions and answer from a general feeling of whether the sentence "sounds right". Most lost marks on Paper 2 come from that feeling. By the end of this lesson the three questions should be automatic.

Pause and predict: is the sentence *"every even number greater than 2 is the sum of two primes"* a statement? Decide before reading on, and note your reason. (We return to it in the section on statements whose truth is unknown.)

# What counts as a statement
The definition used throughout the TMUA is short:

> A **statement** is a sentence that is either definitely true or definitely false. It cannot be both.

Logicians often call a statement a **proposition**, and its truth or falsity its **truth value**. A statement has exactly one of the two truth values, *true* or *false*.

Here are some statements:

- "29 is a prime number." (True.)
- "29 is divisible by 3." (False.)
- "$17 \times 23 = 391$." (True: $17 \times 23 = 340 + 51 = 391$.)
- "There is a largest prime number." (False: Euclid proved there are infinitely many primes.)
- "$\sqrt{2}$ is irrational." (True, and the proof is a classic you will meet in the proof unit.)
- "Every square has four sides of equal length." (True, by the definition of a square.)

Notice that false statements are just as much statements as true ones. "29 is divisible by 3" is a perfectly good statement; it happens to be false. Being a statement is about having a definite truth value, not about having the value *true*.

Here are some sentences that are **not** statements:

- "Find the value of $x$." This is a command. It makes no sense to ask whether a command is true.
- "Is 91 prime?" This is a question. The *answer* to it ("91 is not prime", which is true because $91 = 7 \times 13$) is a statement, but the question itself is not.
- "What a beautiful proof!" An exclamation. It expresses a feeling, not a claim.
- "Chess is more interesting than draughts." This is an opinion. Different reasonable people give different verdicts and there is no fact of the matter that settles it, so it is not *definitely* true or *definitely* false.
- "1000 is a big number." This is vague: "big" has no precise meaning, so the sentence has no definite truth value. Compare "1000 is greater than 999", which is a statement.
- "$x + 3 = 7$." This contains a variable $x$ whose value has not been fixed, so its truth depends on $x$. We will study sentences like this, called **open sentences**, in their own section, because they are the most important non-statements in mathematics.

A quick test you can apply to any sentence: **could you sensibly put "It is true that ..." in front of it?** "It is true that 29 is prime" makes sense. "It is true that find the value of $x$" is nonsense, and "it is true that chess is more interesting than draughts" invites the reply "says who?". If the test produces nonsense or a "says who?", you do not have a statement.

Two further points matter in practice.

**Mathematical language is precise by agreement.** The sentence "1 is a prime number" is a statement, and it is false, because mathematicians have agreed to define a prime as a whole number greater than 1 whose only positive factors are 1 and itself. The sentence is not vague or a matter of opinion; it is settled by the definition. Whenever a word has an agreed mathematical definition (prime, square, integer, rational, factor, multiple, even, odd, positive), a sentence using it is judged by that definition, not by everyday usage. Be careful with the few words where conventions genuinely differ, such as whether the natural numbers include 0. TMUA questions avoid ambiguity by saying "positive integer" or "non-negative integer" explicitly, and you should read those words carefully.

**Form does not decide.** A sentence that looks like a question can be a statement in disguise, and a sentence that looks like a statement can fail to be one. "Isn't 7 prime?" is grammatically a question but, in context, is used to assert that 7 is prime. In the TMUA you never need to worry about rhetorical questions: every claim you are asked about is written as a declarative sentence. But you do need to check that every symbol in it has a definite meaning.

# Exactly one of true and false
The definition contains two separate promises, and logic relies on both.

1. **Every statement is true or false.** There is no third option such as "half true" or "true on Tuesdays". This is called the **law of the excluded middle**: for any statement A, the statement "A or not A" is true.
2. **No statement is both true and false.** This is called the **law of non-contradiction**: for any statement A, the statement "A and not A" is false.

Here **not A**, the **negation** of A, is the statement that is true exactly when A is false. The negation of "29 is prime" is "29 is not prime". You will study **not**, **and** and **or** in detail in the next lesson; for now it is enough to know that "not" swaps true and false, "A and B" is true only when both are true, and "A or B" is true when at least one is true.

::: viz truthtable vars=A quiz=yes | Fill in each column, then press Check. The column "A or not A" is true in every row and "A and not A" is false in every row, whatever A is: these are the two ground rules of logic.
not A
not (not A)
A or not A
A and not A
:::

These two rules sound obvious, but they are exactly what makes two of the most powerful proof methods work.

- **Proof by contradiction** (a later lesson) proves A by showing that "not A" leads to something impossible. Why does that prove A? Because, by the excluded middle, either A or not A is true. We have ruled out not A. So A must be true. Without the excluded middle, ruling out "not A" would leave a gap.
- **Disproof by counterexample** works because of non-contradiction. If you exhibit one even prime (the number 2), then "every prime is odd" cannot also be true: it would make "2 is odd" true and false at once.

There is a third consequence that you will use constantly: **double negation**. "Not (not A)" has the same truth value as A. If it is false that 29 is not prime, then 29 is prime. In English, double negatives are often used for emphasis or understatement ("not unhappy" usually means "fairly happy", not "happy"), but in logic "not not A" is exactly A. When a TMUA option contains two negatives, cancel them before you think about anything else.

A useful way to feel these rules is to imagine every statement as a light that is either on (true) or off (false). The excluded middle says there is no dimmer switch. Non-contradiction says the light cannot be on and off at the same moment. Negation is the switch that flips it.

# Statements whose truth we do not know (yet)
Return to the prediction at the start: *"every even number greater than 2 is the sum of two primes"*. This is **Goldbach's conjecture**, stated in 1742. It has been checked by computer for every even number up to about $4 \times 10^{18}$, and nobody has ever found an even number that fails, yet nobody has proved it either. Is it a statement?

**Yes.** Either every even number greater than 2 is a sum of two primes, or there is at least one that is not. One of those two situations is the case, whether or not any human ever finds out which. So the sentence is definitely true or definitely false, and the definition is satisfied. The definition asks whether a truth value *exists*, not whether we *know* it.

This distinction separates two questions that students often run together:

- **Is it a statement?** A question about the sentence: does it have a definite truth value?
- **Is it true?** A question about mathematics: which truth value does it have?

A sentence can be a statement whose truth value is unknown (Goldbach), a statement whose truth value takes real work to find, or a statement whose truth value is obvious. The *Notes on Logic and Proof* make the same point: some statements are obviously true, some are true but you need to think hard to see it, and some are statements whose truth value nobody has yet determined.

Here is a statement whose truth value takes a little work:

$$2^{100} > 10^{30}.$$

You cannot see the answer at a glance, and you cannot use a calculator in the TMUA. But it is certainly a statement, and with one idea you can settle it: $2^{10} = 1024 > 1000 = 10^3$. Raising both sides of an inequality between positive numbers to the tenth power keeps it in the same direction, so $2^{100} = (2^{10})^{10} > (10^3)^{10} = 10^{30}$. The statement is true. (Exact computation confirms it: $2^{100} = 1\,267\,650\,600\,228\,229\,401\,496\,703\,205\,376$, which is about $1.27 \times 10^{30}$.)

::: viz steps | Step through the argument. Notice that we never compute $2^{100}$: one easy comparison, plus one fact about powers, settles the truth value.
**The statement.** Is $2^{100} > 10^{30}$ true or false? It is a statement, because both sides are definite numbers, so it has a definite truth value. We need to find it without a calculator.
--- step
**Find a small comparison.** $2^{10} = 1024$ and $10^{3} = 1000$, so $2^{10} > 10^{3}$.
--- step
**Use a fact about powers.** If $a > b > 0$, then $a^{n} > b^{n}$ for every positive integer $n$. (Multiply the inequality by itself, step by step: $a^2 = a \cdot a > a \cdot b > b \cdot b = b^2$, and so on.)
--- step
**Apply it with $n = 10$.** $2^{100} = (2^{10})^{10} > (10^{3})^{10} = 10^{30}$.
--- step
**Verdict.** The statement is **true**. A statement can be hard to decide and still have a perfectly definite truth value. Deciding it is your job; having it is the statement's.
:::

Why does this matter in an exam? Because TMUA questions are full of statements whose truth you must *work out*, and the most common error is to declare a statement false (or "not a statement") simply because its truth is not obvious. "I can't tell immediately" is a fact about you, not about the statement.

# Open sentences: when a variable is present
Consider the sentence

$$x \text{ is divisible by } 3.$$

It is not a statement, because its truth depends on what $x$ is. If $x = 12$ it is true; if $x = 7$ it is false; if $x$ has not been specified, it has no truth value at all. A sentence like this, containing a variable whose value has not been fixed, is called an **open sentence** (or a **predicate**, or a **propositional function**). We often name it with the variable shown, for example $P(x)$: "$x$ is divisible by 3". Then $P(12)$ is a true statement and $P(7)$ is a false one.

There are exactly two ways to turn an open sentence into a statement.

**1. Substitute a value.** Replace the variable by a specific object: "12 is divisible by 3" (true), "7 is divisible by 3" (false). Each substitution gives a separate statement, possibly with a different truth value.

**2. Quantify the variable.** Say how many values you are talking about:

- "For every integer $x$, $x$ is divisible by 3." This is a statement, and it is false (take $x = 1$).
- "There exists an integer $x$ such that $x$ is divisible by 3." This is a statement, and it is true (take $x = 3$).

The phrases "for every" (also "for all", "for each", "for any") and "there exists" (also "for some", "there is at least one") are called **quantifiers**. They have their own lessons later in this unit. Here the important idea is simply that a quantifier *uses up* the variable: after "for every integer $x$", the sentence is no longer about one unknown $x$, it is about all integers at once, and so it has a single truth value.

::: viz numberline from=-6 to=12 int=yes x=4 | Drag x. Each position turns the open sentence "x is divisible by 3" into a different statement, and the readout gives its truth value. The filled dots form the truth set. Is "for every integer x in this window, x is divisible by 3" true? Is "there exists one" true?
A: x % 3 = 0
:::

A variable that has been quantified (or that is being used inside a definition) is called a **bound** variable; one that is still waiting for a value is **free**. A sentence is a statement only when it has no free variables. You can check this mechanically: for every letter in the sentence, ask "has this letter been given a value, or been governed by a quantifier?". If any letter fails the test, you have an open sentence.

Two common traps:

- **Letters that are actually constants.** "The circumference of a circle of radius $r$ is $2\pi r$" contains the letter $\pi$, but $\pi$ is a fixed number, not a variable. The letter $r$ is a variable, and the sentence quietly means "for every positive number $r$, ...". (More on hidden quantifiers in a moment.)
- **Letters fixed earlier in the question.** If a question says "Let $n = 2^{10} - 1$" and later says "$n$ is divisible by 3", then $n$ is a specific number (1023) and the sentence is a statement. It is true: $1023 = 3 \times 341$. Always check whether a letter has been fixed earlier.

# The domain is part of the statement
When you quantify an open sentence, you must say what kind of object the variable ranges over: integers, positive integers, real numbers, primes, triangles. This set is called the **domain** (or universe) of the variable, and it is part of the statement. Change the domain and you may change the truth value, even though the words after the quantifier are identical.

Look at these four statements, which differ only in their domain:

| Statement | Truth value | Reason |
|---|---|---|
| There exists an integer $x$ with $2x = 1$. | False | $x = \tfrac12$ is the only solution, and it is not an integer. |
| There exists a rational number $x$ with $2x = 1$. | True | $x = \tfrac12$. |
| There exists a rational number $x$ with $x^2 = 2$. | False | The solutions $\pm\sqrt{2}$ are irrational. |
| There exists a real number $x$ with $x^2 = 2$. | True | $x = \sqrt{2}$. |

And with "for every":

| Statement | Truth value | Reason |
|---|---|---|
| For every positive integer $n$, $n^2 \ge n$. | True | $n^2 - n = n(n-1) \ge 0$ when $n \ge 1$. |
| For every real number $x$, $x^2 \ge x$. | False | $x = \tfrac12$ gives $x^2 = \tfrac14 < \tfrac12$. |

In each pair the words are the same and the truth value flips. This is why the reference lesson for this unit tells you to *underline the domain* in every question. The domain can be stated at the start ("where $n$ is a positive integer"), inside the sentence ("for all real $x$"), or once at the top of a group of options ("In this question, $a$ and $b$ are integers"). Wherever it is, find it before you start.

A related danger is **assuming a domain the question did not give you**. Students who have just done several integer questions tend to test only whole numbers. If the domain is the real numbers, the decisive counterexample is often a fraction between 0 and 1, a negative number, or zero. A good habit for "for every real $x$" statements is to test, at a minimum, a large positive number, a number between 0 and 1, zero, and a negative number. Those four tests catch a very large share of false TMUA statements.

# Hidden quantifiers in ordinary mathematical sentences
Mathematicians rarely write "for every" in front of every general fact. They write

$$(a + b)^2 = a^2 + 2ab + b^2$$

and expect you to understand "for all real numbers $a$ and $b$". This is a **hidden universal quantifier**, and the convention is universal in textbooks, in A level and in the TMUA: an identity, a formula or a general rule with letters in it is a claim about **every** allowed value of those letters.

Some examples of sentences with hidden quantifiers, and what they really say:

- "The square of a real number is non-negative." Means: for every real number $x$, $x^2 \ge 0$. (True.)
- "A multiple of 6 is a multiple of 3." Means: for every integer $n$, if $n$ is a multiple of 6 then $n$ is a multiple of 3. (True.)
- "$\sqrt{x^2} = x$." Means: for every real $x$, $\sqrt{x^2} = x$. (False: $x = -3$ gives $\sqrt{9} = 3 \ne -3$. The true identity is $\sqrt{x^2} = |x|$.)
- "Primes are odd." Means: every prime is odd. (False: 2.)

Hidden "there exists" quantifiers occur too, usually signalled by the word "a" or "an" in the sense of "at least one", or by phrases like "has a solution":

- "The equation $x^2 - 5x + 6 = 0$ has a root greater than 2." Means: there exists a real $x > 2$ with $x^2 - 5x + 6 = 0$. (True: $x = 3$.)
- "Some prime is even." Means: there exists a prime that is even. (True: 2.)

The English word "a" is ambiguous, and you must use the context to decide which quantifier it hides. "A square has four equal sides" means *every* square does. "A solution of this equation is positive" usually means *some* solution is. When the TMUA wants no ambiguity, it writes "for all" or "there exists" explicitly, and from Paper 2's point of view you should do the same in your own working: rewrite every sentence with its quantifiers visible before deciding whether it is true.

Here is why this matters so much. **A sentence with a hidden "for all" is false as soon as one allowed value fails.** If you mistake "$\sqrt{x^2} = x$" for a claim about one nice value (say $x = 3$, where it works), you will call it true. Read correctly, it is a claim about every real number, and $x = -3$ kills it. The difference between "it works for the example I tried" and "it works for every allowed value" is the difference between an open sentence with one substitution and a universally quantified statement.

# Deciding truth: calculation, proof and counterexample
Once you have a genuine statement, with every variable fixed or quantified and every domain identified, how do you decide its truth value? There are three tools, and the shape of the statement tells you which to use.

**Statements about specific objects: calculate.** "$1001$ is prime" is about one number. Test it directly: $1001 = 7 \times 143 = 7 \times 11 \times 13$, so the statement is false. "The tenth prime is 29": list them, $2, 3, 5, 7, 11, 13, 17, 19, 23, 29$, so the statement is true. The only skill here is careful arithmetic and, often, a clever shortcut like the $2^{10} > 10^3$ trick.

**"For every" statements: to show true, prove; to show false, find one counterexample.**

- To show "for every $x$ in the domain, $P(x)$" is **true**, you need an argument that works for an arbitrary $x$. Checking examples never suffices, because the domain is usually infinite.
- To show it is **false**, you need one value $x$ in the domain for which $P(x)$ is false. One is enough.

The warning about examples deserves a concrete case. Consider the claim "for every positive integer $n$, $n^2 - n + 11$ is prime". Try $n = 1, 2, \dots, 10$: you get $11, 13, 17, 23, 31, 41, 53, 67, 83, 101$, and all ten are prime. It is tempting to believe the claim. But at $n = 11$ the value is $121 - 11 + 11 = 121 = 11^2$, which is not prime. Ten confirmations proved nothing; one failure settled the matter. In fact you could have predicted the failure: at $n = 11$ every term is a multiple of 11, so the value must be divisible by 11.

**"There exists" statements: the mirror image.**

- To show "there exists $x$ in the domain with $P(x)$" is **true**, exhibit one such $x$ and check it. One example is enough.
- To show it is **false**, you must show that **no** $x$ in the domain works, which needs an argument covering every case.

So "for all" and "there exists" are opposite in difficulty: a "for all" is easy to destroy and hard to establish; a "there exists" is easy to establish and hard to destroy. Keeping this table in your head tells you, before you start, what kind of work a question needs.

| Shape of statement | To show it is true | To show it is false |
|---|---|---|
| About a specific object | Calculate | Calculate |
| For every $x$, $P(x)$ | General argument (proof) | One counterexample |
| There exists $x$ with $P(x)$ | One example | General argument that none works |

One more tool deserves a mention because it is so common in multiple-choice questions: **elimination by special cases**. If an option claims "for every real $x$, ..." and the claim fails at $x = 0$, the option is false and you need not think about it further. Five seconds of testing simple values ($0$, $1$, $-1$, $\tfrac12$, $2$) eliminates a large share of false options. It can never prove a "for all" option true, but in a question with exactly one correct answer, eliminating the others is often all you need.

# Equivalent statements and truth sets
Two statements are **logically equivalent** when they always have the same truth value. For statements without variables this is not very interesting: "29 is prime" and "$2 + 2 = 4$" are both true, but nobody would call them equivalent in any useful sense. The idea comes alive for open sentences.

Given an open sentence $P(x)$ and a domain $D$, the **truth set** of $P$ is the set of all $x$ in $D$ for which $P(x)$ is true. For example, over the real numbers:

- the truth set of "$x^2 < 4$" is the interval $(-2, 2)$;
- the truth set of "$|x| < 2$" is also $(-2, 2)$;
- the truth set of "$x < 2$" is $(-\infty, 2)$.

Two open sentences are **equivalent over a domain** when they have the same truth set: they are true for exactly the same values. So "$x^2 < 4$" and "$|x| < 2$" are equivalent over the reals, but "$x^2 < 4$" and "$x < 2$" are not: $x = -3$ makes the second true and the first false.

::: viz numberline from=-5 to=5 int=no x=1 | Drag x across the whole line. A and B always light up together: their truth sets are identical, so they are equivalent. C's band is longer. Find a value where C is true but A is false; that single value shows A and C are not equivalent.
A: x^2 < 4
B: abs(x) < 2
C: x < 2
:::

Truth sets give you a second way to see the domain effect from earlier. Over the **integers**, the truth set of "$x^2 < 4$" is $\{-1, 0, 1\}$, which is also the truth set of "$-1 \le x \le 1$". So over the integers, "$x^2 < 4$" is equivalent to "$-1 \le x \le 1$", while over the reals it is not ($x = 1.5$ satisfies the first but not the second). Same words, different domain, different conclusion.

Here is the hardest idea in this lesson, said three ways, because it underpins the rest of the unit.

**In words.** Two statements are equivalent when there is no possible situation in which one is true and the other false. It is not enough that they happen to agree in the situation in front of you.

**In sets.** Two open sentences are equivalent over a domain when their truth sets are the same set. Agreement for one value of $x$ means the value lies in both truth sets or in neither; equivalence means *every* value does.

**Numerically.** "$n$ is even" and "$n^2$ is even" (over the integers): test $n = 1, 2, 3, 4, 5, 6$ and you get (false, false), (true, true), (false, false), (true, true), (false, false), (true, true). They agree every time. That is evidence, not proof. The proof: if $n$ is even, $n = 2k$ and $n^2 = 4k^2$ is even; if $n$ is odd, $n = 2k + 1$ and $n^2 = 4k^2 + 4k + 1$ is odd. So the truth sets are identical and the sentences really are equivalent. By contrast, "$n$ is a multiple of 4" and "$n^2$ is a multiple of 4" agree at $n = 1, 3, 4, 5, 7, 8$ but disagree at $n = 2$, so they are not equivalent.

Equivalence is what allows you to **replace** a statement with a simpler one. Solving an inequality is exactly a chain of equivalent statements: "$2x + 3 > 7$" is equivalent to "$2x > 4$", which is equivalent to "$x > 2$". Each step must be reversible. When a step is not reversible (squaring both sides, multiplying by an expression that might be negative or zero), the new statement may have a different truth set, and that is where errors in proofs come from.

# Must, could and cannot
Many TMUA questions give you some information and then ask which statements **must** be true, which **could** be true, or which **cannot** be true. These words are not about the statements in isolation; they are about the statements *relative to the information*. Here is the precise meaning.

Imagine every situation that fits the information given. (In a number question these are the values of the variable allowed by the conditions; in a puzzle they are the arrangements consistent with the clues.) Then, for a statement S:

- S **must be true** if S is true in **every** situation that fits the information.
- S **could be true** (is possible) if S is true in **at least one** situation that fits.
- S **cannot be true** (must be false) if S is false in **every** situation that fits.

Notice that "must be true" and "cannot be true" are not opposites. The opposite of "S must be true" is "S could be false". A statement can be neither "must" nor "cannot": that is exactly the case where it is true in some fitting situations and false in others.

Example. Suppose all you know is that $n$ is a positive integer with $n^2 < 10$. The fitting situations are $n = 1, 2, 3$.

- "$n < 4$" **must** be true (true for 1, 2 and 3).
- "$n$ is odd" **could** be true (true for 1 and 3) but need not be (false for 2).
- "$n$ is a multiple of 4" **cannot** be true (false for 1, 2 and 3).

::: viz venn | Circle A is every situation that fits the information; circle B is every situation in which the claim S is true. Shade the region that shows S need not be true, then press Check. If that region is empty, S must be true; if A and B do not overlap at all, S cannot be true.
A: situations that fit the information
B: situations where the claim S is true
check: A and not B
:::

The set picture makes the three words precise. "Must be true" means the A circle sits inside the B circle. "Could be true" means the circles overlap. "Cannot be true" means they are disjoint. When a question asks which statement *must* hold, you are looking for an option whose truth set contains every fitting situation; when it asks which *could* hold, any overlap will do.

The commonest errors are:

- Answering "must" questions with something that is merely possible, because it is true in the first case you thought of.
- Answering "cannot" questions with something that is merely unlikely, or false in the case you thought of.
- Forgetting a fitting situation (for example, forgetting $n = 1$, or forgetting negative values when the domain is the integers). The fix is to **list the fitting situations completely** before judging any option.

# Sentences that look like statements but are not
Mathematics needs the rule that a statement cannot be both true and false, and there are sentences that would break it if we let them in. The most famous is the **liar sentence**:

> This sentence is false.

Suppose it is true. Then what it says holds, so it is false. Suppose it is false. Then what it says fails, so it is not false, that is, it is true. Either assumption contradicts itself. The sentence cannot consistently be given either truth value, so by our definition **it is not a statement**. The definition was designed to exclude exactly this kind of thing.

This is not just a curiosity. Self-reference is one of the deepest ideas in mathematics and computer science. It drives Russell's paradox in set theory, Gödel's incompleteness theorems, and Turing's proof that no program can decide whether every other program halts, which you will meet in a Cambridge Computer Science degree. But you do not need any of that for the TMUA. What you do need is the reflex it builds: when a puzzle contains sentences that talk about their own truth or about each other's truth ("exactly one of these statements is true"), you cannot simply read off a truth value. You must look for an **assignment** of truth values that is consistent: one where each sentence's truth value agrees with what it says. There may be exactly one such assignment, several, or none. If there is none, the sentences are not well-behaved statements at all.

The **knights and knaves** puzzles that appear in logic competitions (and in TMUA-style questions) are a tamer version of the same idea. Knights always make true statements; knaves always make false ones. When a knave says something, what he says is false. When a knight says something, it is true. To solve the puzzle you consider each possible assignment of "knight" and "knave" and keep only those in which every speaker's statement has the right truth value. There is a worked example of this below, and the stretch problem pushes the idea to its limit.

A tamer but very common source of non-statements in the TMUA is **undefined expressions**. "$\frac{1}{x - 2} > 0$ when $x = 2$" is not true and not false; it is meaningless, because $\frac{1}{0}$ is not a number. Similarly "$\sqrt{-4} = 2i$" is fine in the complex numbers but meaningless in a question that works only with real numbers. When an open sentence involves division, square roots or logarithms, its truth set can only include values at which every expression is defined. Questions often hide a trap at exactly the excluded value.

# How TMUA tests this, and a method for each type
The specification says candidates will not be asked to use symbolic notation or to complete formal truth tables, and you will not be asked "is this a statement?" as a philosophy question. Instead, the ideas in this lesson are tested inside larger questions. Here are the forms, and a method for each.

**Type 1: "Which of the following is true?"** with five to eight options, each a statement, often with hidden quantifiers. Method: rewrite each option with its quantifier and domain visible. For "for all" options, hunt for a counterexample using the special values ($0$, $1$, $-1$, $\tfrac12$, a large number). For "there exists" options, hunt for an example. Discard options as soon as they fail. Only then spend time proving the survivor if you need certainty.

**Type 2: "How many of the following statements are true?"** Method: decide each statement independently and keep a tally in the margin. These questions punish one careless verdict, so check each with a second method where you can (a calculation and a sketch, or two different test values).

**Type 3: "Which must be true / could be true / cannot be true?"** Method: list every situation that fits the information, completely, before reading the options. Then test each option against the whole list. "Must" means every row; "could" means at least one row; "cannot" means no row.

**Type 4: domain-sensitive statements.** The same equation or inequality appears with different domains. Method: underline the domain, solve over the reals first, then intersect with the domain.

**Type 5: self-referential or knights-and-knaves puzzles.** Method: list all possible truth assignments (for three people there are $2^3 = 8$), and for each check whether every sentence's truth value matches what it says. Keep the consistent assignments. Then answer from those. Often a quicker route is to assume one person is a knight, follow the consequences until you reach a contradiction or a consistent picture, and then do the same assuming they are a knave.

Across every type, the master habit is the one from the first section: *Is this actually a statement? What is the domain? What exactly would make it false?*

# Worked examples
::: example d1 | Statement or not?
For each sentence, say whether it is a statement. If it is, give its truth value with a reason. If it is not, explain why.

(a) $91$ is a prime number.
(b) Simplify $\frac{6}{8}$.
(c) $x^2 - 9 = 0$.
(d) There is a real number $x$ such that $x^2 - 9 = 0$.
(e) Every odd number greater than 1 is prime.
(f) Mathematics is the best subject.
--- solution
(a) **Statement, false.** $91 = 7 \times 13$, so 91 has a factor other than 1 and itself.

(b) **Not a statement.** It is a command; it cannot be true or false.

(c) **Not a statement.** It is an open sentence: $x$ is free, and the truth value depends on $x$ (true for $x = 3$ or $x = -3$, false otherwise).

(d) **Statement, true.** The quantifier "there is" binds $x$. Exhibit an example: $x = 3$ gives $9 - 9 = 0$.

(e) **Statement, false.** It has a hidden "for every". One counterexample is enough: $9$ is odd, greater than 1 and equal to $3 \times 3$, so not prime.

(f) **Not a statement.** It is an opinion: there is no agreed fact that settles it.

Notice how (c) and (d) differ by a single phrase. Adding the quantifier turned an open sentence into a true statement.
:::

::: example d2 | Truth values that need work
Decide whether each statement is true or false. Do not use a calculator.

(a) $2^{100} > 10^{30}$.
(b) For every positive integer $n$, $n^2 - n + 11$ is prime.
(c) There exists a positive integer $n$ with $1 \le n \le 30$ such that $n^2 + 1$ is divisible by 5.
(d) Exactly 12 of the integers $n$ with $1 \le n \le 30$ have $n^2 + 1$ divisible by 5.
--- solution
(a) **True.** $2^{10} = 1024 > 1000 = 10^3$. Since both sides are positive, raising to the tenth power preserves the inequality: $2^{100} = (2^{10})^{10} > (10^3)^{10} = 10^{30}$.

(b) **False.** This is a "for every" statement, so one counterexample suffices. At $n = 11$ each term is a multiple of 11: $11^2 - 11 + 11 = 121 = 11 \times 11$, which is not prime. (The values for $n = 1$ to $10$ are all prime, which is why the statement is tempting.)

(c) **True.** A "there exists" statement needs one example: $n = 2$ gives $5$, which is divisible by 5.

(d) **True.** Whether $5$ divides $n^2 + 1$ depends only on the remainder of $n$ on division by 5. Check the five remainders:

| $n$ mod 5 | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| $n^2 + 1$ mod 5 | 1 | 2 | 0 | 0 | 2 |

So $5 \mid n^2 + 1$ exactly when $n$ leaves remainder 2 or 3. Between 1 and 30 there are six complete blocks of five, each containing one number with remainder 2 and one with remainder 3. That gives $6 \times 2 = 12$ values ($2, 3, 7, 8, \dots, 27, 28$), so the statement is true.

Part (d) shows a common TMUA move: a statement about a long range of integers becomes easy once you notice that only the remainder matters.
:::

::: example d2 | The same words, different domains
Consider the sentence "$x^2 < 2x$".

(a) Find its truth set over the real numbers.
(b) Find its truth set over the integers.
(c) Decide whether each of these statements is true or false:
 (i) For every integer $x$ with $0 < x < 2$, $x^2 < 2x$.
 (ii) For every real $x$ with $0 < x < 2$, $x^2 < 2x$.
 (iii) There exists an integer $x$ with $x^2 < 2x$ and $x \ne 1$.
--- solution
(a) $x^2 < 2x \iff x^2 - 2x < 0 \iff x(x - 2) < 0$. A product of two factors is negative exactly when they have opposite signs, which happens for $0 < x < 2$. So the truth set over the reals is the open interval $(0, 2)$.

(b) Intersect with the integers: the only integer strictly between 0 and 2 is 1. So the truth set over the integers is $\{1\}$. (Check: $x = 0$ gives $0 < 0$, false; $x = 2$ gives $4 < 4$, false.)

(c)(i) **True.** The only integer with $0 < x < 2$ is $x = 1$, and $1 < 2$.

(c)(ii) **True.** Every real $x$ in $(0, 2)$ lies in the truth set found in (a).

(c)(iii) **False.** The truth set over the integers is $\{1\}$, so no integer other than 1 satisfies the inequality. Note that to show a "there exists" statement is false we needed the complete truth set, not just a few trials.

A common slip here is to divide both sides of $x^2 < 2x$ by $x$ to get $x < 2$. That step is only valid for $x > 0$; for negative $x$ it reverses the inequality, and at $x = 0$ it is undefined. The truth set of "$x < 2$" is far bigger than the truth set of the original, so the two sentences are not equivalent.
:::

::: example d3 | Knights and knaves
On an island, every inhabitant is either a knight, who only makes true statements, or a knave, who only makes false statements. You meet three inhabitants, Pip, Quin and Rua, who say:

- Pip: "Quin is a knave."
- Quin: "Rua is a knave."
- Rua: "Pip and Quin are both knaves."

Determine, with justification, what each of them is.
--- solution
The key fact: a person's statement is true exactly when that person is a knight.

**Start with Rua.** Suppose Rua is a knight. Then Rua's statement is true, so Pip and Quin are both knaves. But Pip is a knave, so Pip's statement "Quin is a knave" must be false, which means Quin is a knight. That contradicts "Quin is a knave". So Rua is **not** a knight: **Rua is a knave**.

**Now Quin.** Quin says "Rua is a knave", and we have just shown this is true. A knave cannot make a true statement, so **Quin is a knight**.

**Now Pip.** Pip says "Quin is a knave". This is false, since Quin is a knight. So **Pip is a knave**.

**Check the whole assignment.** Pip (knave) says something false: correct. Quin (knight) says "Rua is a knave", which is true: correct. Rua (knave) says "Pip and Quin are both knaves", which is false because Quin is a knight: correct. Every statement has the right truth value, so the assignment is consistent.

Answer: Pip is a knave, Quin is a knight, Rua is a knave. Checking all $2^3 = 8$ possible assignments confirms that this is the only consistent one.

Method summary: make an assumption about one person, follow its consequences, and either reach a contradiction (so the opposite holds) or reach a full assignment, which you then check against every statement.
:::

::: example d3 | Must, could, cannot
The positive integers $a$ and $b$ satisfy $a + b = 10$ and $ab > 16$. Which of the following must be true, which could be true but need not be, and which cannot be true?

I. $a \ge 2$.
II. $a = b$.
III. $ab = 24$.
IV. $a$ and $b$ are both odd.
V. $|a - b| \ge 8$.
--- solution
**List every fitting situation first.** With $a + b = 10$ and $a, b$ positive integers, the pairs are $(1, 9), (2, 8), (3, 7), (4, 6), (5, 5), (6, 4), (7, 3), (8, 2), (9, 1)$ with products $9, 16, 21, 24, 25, 24, 21, 16, 9$. The condition $ab > 16$ keeps only

$$(3, 7),\ (4, 6),\ (5, 5),\ (6, 4),\ (7, 3).$$

**Now test each statement against all five.**

- I. $a \ge 2$: true in all five. **Must be true.**
- II. $a = b$: true for $(5, 5)$ only. **Could be true**, need not be.
- III. $ab = 24$: true for $(4, 6)$ and $(6, 4)$. **Could be true**, need not be.
- IV. Both odd: true for $(3, 7)$, $(5, 5)$, $(7, 3)$. **Could be true**, need not be.
- V. $|a - b| \ge 8$: the differences are $4, 2, 0, 2, 4$, so this is false in every case. **Cannot be true.**

Notice that I is true for a reason that has nothing to do with the inequality being "tight": it is simply true in every fitting row. And notice how easily a careless solver would call II "must" (thinking of the most symmetric case) or V merely "unlikely". Listing the fitting situations completely is what makes the verdicts certain.
:::

::: stretch | Sentences about their own truth
A list contains $n$ sentences, numbered $1$ to $n$. For each $k$, sentence $k$ says: *"At least $k$ of the sentences in this list are false."*

(a) Show that when $n = 5$ there is no way to assign truth values to the five sentences so that every sentence's truth value agrees with what it says.

(b) Find the unique consistent assignment when $n = 6$.

(c) For which $n$ does a consistent assignment exist? Describe it, and prove that it is the only one.
--- solution
Let $F$ be the number of false sentences in a consistent assignment, so $0 \le F \le n$.

**The key observation.** Sentence $k$ is true exactly when $F \ge k$. So the true sentences are precisely sentences $1, 2, \dots, F$ (those with $k \le F$), and the false ones are sentences $F + 1, \dots, n$. That means the number of **true** sentences is $F$ and the number of **false** sentences is $n - F$. But $F$ was defined as the number of false sentences. So consistency requires

$$F = n - F, \qquad\text{that is,}\qquad n = 2F.$$

(a) For $n = 5$ we would need $5 = 2F$, which has no integer solution. So no consistent assignment exists: the five sentences cannot all be statements with well-defined truth values. This is a finite cousin of the liar sentence.

(b) For $n = 6$, $F = 3$. Sentences 1, 2, 3 are true and sentences 4, 5, 6 are false. Check: exactly three sentences are false, so "at least 1", "at least 2" and "at least 3 are false" are true, while "at least 4", "at least 5" and "at least 6 are false" are false. Consistent.

(c) A consistent assignment exists **exactly when $n$ is even**. It is: sentences $1$ to $\tfrac{n}{2}$ true, sentences $\tfrac{n}{2} + 1$ to $n$ false.

*Uniqueness.* The key observation shows that in any consistent assignment the true sentences are exactly $1, \dots, F$, and that $F = \tfrac{n}{2}$ is forced. So the set of true sentences is completely determined, and there is only one consistent assignment. *Existence* for even $n$ is the check in (b) carried out in general: with $F = \tfrac{n}{2}$ false sentences, sentence $k$ claims $F \ge k$, which is true for $k \le \tfrac{n}{2}$ and false for $k > \tfrac{n}{2}$, matching the assignment.

(A computer search over all $2^n$ assignments for $n = 1$ to $10$ confirms this pattern: one consistent assignment for each even $n$, none for each odd $n$.)
:::

# Common mistakes
- Thinking a false sentence is "not a statement". False statements are statements; what matters is having a definite truth value.
- Thinking a sentence whose truth is unknown (such as Goldbach's conjecture) is not a statement. It is a statement; we just do not know its value.
- Treating an open sentence such as "$x + 3 = 7$" as if it were true or false. Until $x$ is fixed or quantified, it has no truth value.
- Ignoring or changing the domain: testing only integers in a statement about reals, or forgetting negative numbers, zero and fractions between 0 and 1.
- Missing a hidden "for all": accepting "$\sqrt{x^2} = x$" because it works for $x = 3$.
- Trying to prove a "for all" statement with examples, or trying to disprove a "there exists" statement with a few failed attempts.
- Calling two statements equivalent because they agree in one case. Equivalence means the same truth value in every case, that is, identical truth sets.
- Confusing "must be true" with "could be true", or "cannot be true" with "need not be true".
- Dividing by a variable, or squaring both sides, and assuming the new sentence has the same truth set as the old one.

# Exam technique
- For every option, ask the three questions: Is it a statement? What is the domain? What exactly would make it false?
- Rewrite sentences with hidden quantifiers explicitly in the margin: "for all real $x$, ...", "there is an integer $n$ with ...".
- For "for all" options, test the special values $0$, $1$, $-1$, $\tfrac12$ and a large number first. One failure eliminates the option.
- For "must / could / cannot" questions, list every fitting case before reading the options, and tick or cross each option against every case.
- In "how many are true?" questions, write T or F beside each statement as you go, and recheck the borderline ones before counting.
- For knights-and-knaves and self-referential puzzles, assume one value, follow the consequences, and always check the final assignment against every sentence.
- There is no negative marking in the TMUA: if you are short of time, eliminate the options you can and choose among the rest.

# Board notes
- TMUA: Arg1 lists "true and false" first. The specification says you will not be asked to use symbolic notation or complete formal truth tables, so all questions are in words, but the ideas behind truth tables are essential.
- A level Mathematics (AQA 7357, Edexcel 9MA0, OCR H240): the proof strand assumes this material, especially disproof by counterexample and the use of correct mathematical language. Mark schemes expect a counterexample to be checked explicitly.
- OCR Computer Science H446: Boolean values (TRUE and FALSE) and the Boolean data type are the same idea in code. A Boolean expression with no free variables evaluates to exactly one of the two values.
- Cambridge Part IA Discrete Mathematics: the course starts from propositions and predicates exactly as here, with the domain of quantification made explicit.

# Connections
- Not, and, or (inclusive or): the next lesson, which builds compound statements from the atoms defined here.
- If A then B: an implication with a variable carries a hidden "for all", and its falsity needs one counterexample.
- For all, for some, there exists: the full treatment of the quantifiers introduced here.
- Negating quantified statements: the negation of "for all $x$, $P(x)$" is "there exists $x$ with not $P(x)$", which is why one counterexample is enough.
- Proof by contradiction: relies on the law of the excluded middle.
- Computer science: Boolean types, truth values of conditions, and (much later) the halting problem, which is a descendant of the liar sentence.

# Summary
- A statement is a sentence that is definitely true or definitely false, never both.
- Commands, questions, opinions, vague sentences and open sentences are not statements.
- A statement can have an unknown truth value; being a statement is about having a truth value, not about knowing it.
- Every statement is true or false (excluded middle) and none is both (non-contradiction); "not not A" is A.
- An open sentence becomes a statement when its variable is given a value or quantified, and the domain is part of the statement.
- To show "for all" is false, give one counterexample; to show "there exists" is true, give one example. The other two verdicts need a general argument.
- Two statements are equivalent when they have the same truth value in every situation; for open sentences, when their truth sets are equal.
- "Must be true" means true in every fitting situation; "could be true" means in at least one; "cannot be true" means in none.

# Sources
- UAT-UK, *Notes on Logic and Proof*, opening sections on statements and on making new statements; the 2021 edition is hosted at https://maths.org/step/sites/maths.org.step/files/TMUA%20Notes%20on%20Logic%20and%20Proof%202021.pdf
- UAT-UK, *TMUA Content Specification*, Paper 2 Section 2, Arg1 (true and false; and, or, not) and the note on symbolic notation and truth tables.
- Richard Hammack, *Book of Proof* (3rd edition), Chapter 2, sections 2.1 (Statements) and 2.7 (Quantifiers), free online.
- Cambridge Computer Science Part IA Discrete Mathematics course pages (propositions and predicates).

# Retrieval
Q: What is a statement?
A: A sentence that is either definitely true or definitely false, and not both.
Q: Is Goldbach's conjecture a statement, given that nobody knows whether it is true?
A: Yes. It has a definite truth value; we just do not know it yet.
Q: Name the rule that says every statement is true or false.
A: The law of the excluded middle ("A or not A" is always true).
Q: Name the rule that says no statement is both true and false.
A: The law of non-contradiction ("A and not A" is always false).
Q: What is an open sentence, and how do you turn one into a statement?
A: A sentence with a free variable. Substitute a value for the variable, or quantify it ("for all", "there exists").
Q: What hidden quantifier does an identity such as $(a + b)^2 = a^2 + 2ab + b^2$ carry?
A: "For all": it claims the equation for every allowed value of $a$ and $b$.
Q: How do you show a "for all" statement is false?
A: Give one value in the domain for which it fails: a counterexample.
Q: How do you show a "there exists" statement is false?
A: Give a general argument that no value in the domain works.
Q: When are two open sentences equivalent over a domain?
A: When they have the same truth set: true for exactly the same values.
Q: What does "must be true" mean, given some information?
A: True in every situation that fits the information.
Q: Why is "This sentence is false" not a statement?
A: Assuming it is true makes it false, and assuming it is false makes it true, so it cannot have a consistent truth value.
Q: What is the first integer $n$ for which $n^2 - n + 11$ is not prime, and why?
A: $n = 11$, giving $121 = 11^2$; every term is a multiple of 11.

# Questions
::: q mcq d1 id=stmt-01 sec=2
Which of the following is a statement?
- [ ] Find all the factors of 36.
- [ ] Is 51 a prime number?
- [x] 51 is a prime number.
- [ ] $x$ is a factor of 36.
- [ ] Prime numbers are fascinating.
--- explanation
"51 is a prime number" is definitely true or definitely false (it is false, since $51 = 3 \times 17$), so it is a statement. Being false does not stop it being a statement. The first option is a command and the second a question. "$x$ is a factor of 36" is an open sentence, since $x$ is free. The last is an opinion.
:::

::: q mcq d1 id=stmt-02 sec=4
Which of the following best describes the sentence "Every even number greater than 2 is the sum of two primes"?
- [ ] It is not a statement, because nobody knows whether it is true.
- [x] It is a statement, because it is definitely true or definitely false, even though its truth value is not known.
- [ ] It is a statement, and it is true, because it has been checked by computer for very large numbers.
- [ ] It is not a statement, because it contains a hidden quantifier.
- [ ] It is a statement only for even numbers below $4 \times 10^{18}$.
--- explanation
This is Goldbach's conjecture. Either every even number greater than 2 is a sum of two primes or some even number is not, so it has a definite truth value: it is a statement. Computer checks up to a bound do not prove a "for all" claim about infinitely many numbers, so we cannot say it is true. Hidden quantifiers do not stop a sentence being a statement; they are what make it one.
:::

::: q mcq d1 id=stmt-03 sec=3 kind=detail
The law of the excluded middle says that, for any statement A:
- [x] "A or not A" is true.
- [ ] "A and not A" is false.
- [ ] "Not not A" is the same as A.
- [ ] A is true.
- [ ] A is either true or unknown.
--- explanation
The excluded middle says there is no third truth value, so at least one of A and not A holds: "A or not A" is always true. The second option is the law of non-contradiction, a different rule. The third is double negation, which follows from the two laws together. "Unknown" is not a truth value: it describes what we know, not the statement.
:::

::: q mcq d2 id=stmt-04 sec=5
Let $P(n)$ be the open sentence "$n^2 + n$ is divisible by 4". Which of the following is a **true statement**?
- [ ] $P(n)$
- [ ] $P(1)$
- [x] $P(3)$
- [ ] For every positive integer $n$, $P(n)$.
- [ ] There is no positive integer $n$ for which $P(n)$ is false.
--- explanation
$P(n)$ on its own is an open sentence, not a statement. $P(1)$ says $2$ is divisible by 4: false. $P(3)$ says $12$ is divisible by 4: true. The "for every" statement is false, with counterexample $n = 1$. The last option says the same as the "for every" statement, so it is also false.
:::

::: q mcq d2 id=stmt-05 sec=6
In which of the following sets does the equation $3x = 2$ have a solution?
- [ ] The positive integers only.
- [ ] The integers but not the rationals.
- [x] The rationals and the reals, but not the integers.
- [ ] The reals but not the rationals.
- [ ] None of these sets.
--- explanation
The only solution is $x = \tfrac23$, which is rational (and so real) but not an integer. So "there exists $x$ with $3x = 2$" is false over the integers and true over the rationals and the reals. The domain is part of the statement.
:::

::: q mcq d2 id=stmt-06 sec=7
Which of the following, read with the usual hidden "for all real $x$", is **true**?
- [ ] $\sqrt{x^2} = x$
- [ ] $x^2 \ge x$
- [x] $\sqrt{x^2} = |x|$
- [ ] $\frac{x^2}{x} = x$
- [ ] $(x + 1)^2 = x^2 + 1$
--- explanation
$\sqrt{x^2}$ is the non-negative square root of $x^2$, which is $|x|$ for every real $x$. The first fails at $x = -1$. The second fails at $x = \tfrac12$. The fourth is undefined at $x = 0$, so it is not true for every real $x$. The last fails at $x = 1$ ($4 \ne 2$).
:::

::: q mcq d2 id=stmt-07 sec=8
To show that the statement "for every positive integer $n$, $n^2 + n + 1$ is prime" is false, it is enough to:
- [ ] Check that it holds for $n = 1, 2, 3$.
- [x] Find one positive integer $n$ for which $n^2 + n + 1$ is not prime.
- [ ] Show that $n^2 + n + 1$ is odd for every $n$.
- [ ] Find one positive integer $n$ for which $n^2 + n + 1$ is prime.
- [ ] Prove that it fails for every positive integer $n$.
--- explanation
A "for all" statement is false as soon as one value in the domain fails. For example $n = 4$ gives $21 = 3 \times 7$. Confirming cases never proves or disproves it, and you do not need it to fail for every $n$, just one.
:::

::: q numeric d2 id=stmt-08 sec=8 answer=6 tol=0
For how many integers $n$ with $1 \le n \le 10$ is $n^2 + n + 1$ prime?
--- explanation
The values are $3, 7, 13, 21, 31, 43, 57, 73, 91, 111$. Four are composite: $21 = 3 \times 7$, $57 = 3 \times 19$, $91 = 7 \times 13$ and $111 = 3 \times 37$. The other six ($3, 7, 13, 31, 43, 73$) are prime, so the answer is **6**. Watch for $91$ and $57$: both look prime and neither is.
:::

::: q mcq d2 id=stmt-09 sec=9
Over the real numbers, which of the following open sentences is equivalent to "$x^2 > 9$"?
- [ ] $x > 3$
- [ ] $x > 3$ and $x < -3$
- [x] $|x| > 3$
- [ ] $x \ge 3$ or $x \le -3$
- [ ] $x > \pm 3$
--- explanation
The truth set of $x^2 > 9$ is $(-\infty, -3) \cup (3, \infty)$, which is exactly the truth set of $|x| > 3$. "$x > 3$" misses the negative part (counterexample $x = -4$). "$x > 3$ and $x < -3$" has an empty truth set. The fourth option includes $\pm 3$, where $x^2 = 9$ is not greater than 9. "$x > \pm 3$" has no precise meaning.
:::

::: q mcq d2 id=stmt-10 sec=10
The integer $n$ satisfies $n^2 < 20$. Which of the following **must** be true?
- [ ] $n > 0$
- [ ] $n \le 4$ and $n \ne 0$
- [x] $-4 \le n \le 4$
- [ ] $n$ is even
- [ ] $n^2 \le 9$
--- explanation
The integers with $n^2 < 20$ are $-4, -3, \dots, 3, 4$ (since $4^2 = 16 < 20$ but $5^2 = 25$). So $-4 \le n \le 4$ holds in every case. $n > 0$ and $n \ne 0$ fail at $n = 0$ (and negatives). "$n$ is even" fails at $n = 1$. "$n^2 \le 9$" fails at $n = 4$. Forgetting the negative integers is the most common error here.
:::

::: q mcq d3 id=stmt-11 sec=10
The positive integers $p$ and $q$ satisfy $p + q = 12$ and $pq \ge 32$. How many of the following statements **must** be true?

I. $p \ge 4$
II. $p$ and $q$ are both even
III. $pq \le 36$
IV. $p \ne q$
- [ ] 0
- [ ] 1
- [x] 2
- [ ] 3
- [ ] 4
--- explanation
The pairs with $p + q = 12$ and $pq \ge 32$ are $(4, 8), (5, 7), (6, 6), (7, 5), (8, 4)$, with products $32, 35, 36, 35, 32$. I holds in every case. II fails for $(5, 7)$. III holds in every case (the largest product is $36$). IV fails for $(6, 6)$. So exactly **2** (I and III) must be true.
:::

::: q mcq d3 id=stmt-12 sec=11
Each of Ash, Bea and Cal is a knight (always tells the truth) or a knave (always lies). Ash says: "Bea is a knight." Bea says: "Ash and I are different types." Cal says: "Bea is a knave." What are they?
- [ ] Ash knight, Bea knight, Cal knave
- [x] Ash knave, Bea knave, Cal knight
- [ ] Ash knight, Bea knave, Cal knight
- [ ] Ash knave, Bea knight, Cal knave
- [ ] There is more than one consistent possibility.
- [ ] There is no consistent possibility.
--- explanation
If Bea were a knight, her statement would be true, so Ash would be a knave; but then Ash's "Bea is a knight" would be true, which a knave cannot say. So Bea is a knave. Then Ash's statement "Bea is a knight" is false, so Ash is a knave. Bea's statement "Ash and I are different types" is then false (both knaves), which is right for a knave. Cal's statement "Bea is a knave" is true, so Cal is a knight. Checking all 8 assignments confirms this is the only consistent one.
:::

::: q mcq d1 id=stmt-13 sec=11 kind=detail
Why is the sentence "This sentence is false" not a statement?
- [ ] Because it is an opinion.
- [ ] Because it contains a variable.
- [x] Because assuming it is true makes it false, and assuming it is false makes it true.
- [ ] Because its truth value is unknown.
- [ ] Because it is a command.
--- explanation
This is the liar sentence. Neither truth value can be consistently assigned to it, so it fails the definition of a statement. An unknown truth value (option 4) would not disqualify it: Goldbach's conjecture is a statement.
:::

::: q mcq d2 id=stmt-14 sec=1 kind=detail
According to this lesson, which three questions should you ask about every sentence in a TMUA Paper 2 question?
- [ ] Is it long? Is it in symbols? Is it the first option?
- [x] Is it actually a statement? What is the domain of any variable? What exactly would make it false?
- [ ] Is it true for one example? Is it true for two examples? Is it true for three examples?
- [ ] Is it a definition? Is it a theorem? Is it a conjecture?
- [ ] Does it sound right? Is it familiar? Is it the simplest option?
--- explanation
These three questions replace the "does it sound right?" feeling, which is where most Paper 2 marks are lost. Testing a few examples can disprove a "for all" claim but never proves one.
:::

::: q mcq d1 id=stmt-15 sec=5 kind=detail
A question says "Let $n = 2^{10} - 1$." Later it says "$n$ is divisible by 3." This second sentence is:
- [ ] an open sentence, because it contains the letter $n$.
- [x] a true statement, because $n$ is the fixed number 1023, which is $3 \times 341$.
- [ ] a false statement, because $2^{10} - 1$ is odd.
- [ ] not a statement, because $n$ is not quantified.
- [ ] a statement whose truth value cannot be found without a calculator.
--- explanation
A letter that has been fixed earlier in the question is a constant, not a free variable, so the sentence is a statement. $2^{10} - 1 = 1023 = 3 \times 341$, so it is true. Being odd does not stop a number being divisible by 3.
:::

::: q numeric d1 id=stmt-16 sec=8 kind=detail answer=11 tol=0
The lesson shows that the claim "for every positive integer $n$, $n^2 - n + 11$ is prime" is false. What is the smallest counterexample $n$?
--- explanation
The values for $n = 1, \dots, 10$ are $11, 13, 17, 23, 31, 41, 53, 67, 83, 101$, all prime. At $n = 11$ the value is $121 = 11^2$, not prime. So the smallest counterexample is **11**.
:::

::: q mcq d1 id=stmt-17 sec=8 kind=detail
Which tool does the lesson say is needed to show that a "there exists" statement is **false**?
- [ ] One example where it fails.
- [ ] Several examples where it fails.
- [x] A general argument that no value in the domain works.
- [ ] A single counterexample, as for "for all" statements.
- [ ] Nothing: "there exists" statements are always true.
--- explanation
A "there exists" claim is true if just one value works, so to show it is false you must rule out every value. Failed attempts, however many, prove nothing. A single counterexample is the tool for disproving a "for all" statement.
:::

::: q mcq d2 id=stmt-18 sec=9 kind=detail
Over the integers, "$n$ is even" and "$n^2$ is even" are equivalent. Which pair below is **not** equivalent over the integers?
- [ ] "$n$ is odd" and "$n^2$ is odd"
- [x] "$n$ is a multiple of 4" and "$n^2$ is a multiple of 4"
- [ ] "$n$ is a multiple of 3" and "$n^2$ is a multiple of 3"
- [ ] "$n = 0$" and "$n^2 = 0$"
- [ ] "$n^2 < 4$" and "$-1 \le n \le 1$"
--- explanation
At $n = 2$, $n^2 = 4$ is a multiple of 4 but $n$ is not, so the truth sets differ. The others are equivalent: odd squares are odd and even squares even; a prime 3 dividing $n^2$ divides $n$; $n^2 = 0$ only for $n = 0$; and the integers with $n^2 < 4$ are exactly $-1, 0, 1$.
:::

::: q numeric d2 id=stmt-19 sec=8 kind=detail answer=12 tol=0
In the worked example, how many integers $n$ with $1 \le n \le 30$ have $n^2 + 1$ divisible by 5?
--- explanation
$5 \mid n^2 + 1$ exactly when $n$ leaves remainder 2 or 3 on division by 5. Each of the six blocks of five numbers from 1 to 30 contains one of each, so there are $6 \times 2 = $ **12** such $n$.
:::

::: q mcq d2 id=stmt-20 sec=12
A TMUA option reads: "For every real number $x$, $x^3 \ge x^2$." Using the special-values method, which single test value shows it is false most quickly?
- [ ] $x = 0$
- [ ] $x = 1$
- [x] $x = \tfrac12$
- [ ] $x = 2$
- [ ] $x = 10$
--- explanation
At $x = \tfrac12$, $x^3 = \tfrac18 < \tfrac14 = x^2$, so the claim fails. At $0$ and $1$ both sides are equal (so the claim holds), and at $2$ and $10$ the cube is bigger. Any negative value would also work, but $\tfrac12$ is in the list. This is why a number between 0 and 1 belongs in every special-values check.
:::

::: q mcq d3 id=stmt-21 sec=12
How many of the following statements are true?

I. There exists a rational number $x$ with $x^2 = 9$.
II. For every integer $n$, $n^2 \ge n$.
III. For every real $x$, $x^2 \ge x$.
IV. There exists an integer $n$ with $2n + 1 = 6$.
V. $3^{20} > 10^{9}$.
- [ ] 1
- [ ] 2
- [x] 3
- [ ] 4
- [ ] 5
--- explanation
I: true ($x = 3$). II: true, since for $n \ge 1$, $n(n - 1) \ge 0$, and for $n \le 0$, $n^2 \ge 0 \ge n$. III: false at $x = \tfrac12$. IV: false, since $n = \tfrac52$ is not an integer. V: true, since $3^2 = 9$ and $3^{20} = 9^{10} = 3\,486\,784\,401 > 10^9$. (Without a calculator: $3^{20} = (3^5)^4 = 243^4 > 200^4 = 1.6 \times 10^9$.) So 3 are true.
:::

::: q written d2 id=stmt-22 sec=8 marks=4
(a) Show that the statement "for every positive integer $n$, $2^n > n^2$" is false.
(b) Show that the statement "there exists a positive integer $n$ with $n \ge 2$ and $2^n = n^2$" is true.
(c) Explain why your answer to (a) does not depend on how many values of $n$ satisfy $2^n > n^2$.
--- markscheme
- B1 Gives a counterexample from the domain, such as $n = 2$ ($4 > 4$ false), $n = 3$ ($8 > 9$ false) or $n = 4$ ($16 > 16$ false), with both sides evaluated.
- B1 States that one counterexample is enough to make a "for every" statement false.
- B1 Gives an example such as $n = 2$ or $n = 4$, checking $2^2 = 4 = 2^2$ or $2^4 = 16 = 4^2$.
- B1 Explains that a "for all" statement needs every value to work, so a single failure makes it false regardless of how many values succeed.
--- model
(a) Take $n = 3$, which is a positive integer. Then $2^3 = 8$ and $3^2 = 9$, and $8 > 9$ is false. A "for every" statement is false if a single value in the domain fails, so the statement is false.
(b) Take $n = 4$. Then $n \ge 2$ and $2^4 = 16 = 4^2$. One example establishes a "there exists" statement, so it is true.
(c) The statement claims $2^n > n^2$ for every positive integer. It is true for $n = 1$ and for every $n \ge 5$, which is infinitely many values, but that is irrelevant: "for every" requires no exceptions, and $n = 3$ is an exception.
--- explanation
Notice the asymmetry: (a) and (b) each need only one value, but of opposite kinds. One failure destroys a "for all"; one success establishes a "there exists".
:::

::: q written d3 id=stmt-23 sec=9 marks=5
Over the real numbers, consider the open sentences $P(x)$: "$x^2 \le 4x$" and $Q(x)$: "$x \le 4$".
(a) Find the truth set of $P$.
(b) A student says: "Dividing both sides of $x^2 \le 4x$ by $x$ gives $x \le 4$, so $P$ and $Q$ are equivalent." Show that the student is wrong.
(c) Find an open sentence of the form "$a \le x \le b$" that is equivalent to $P(x)$, and justify your answer.
--- markscheme
- M1 Rearranges to $x(x - 4) \le 0$ or equivalent.
- A1 Obtains the truth set $[0, 4]$, that is, $0 \le x \le 4$.
- B1 Gives a value in the truth set of $Q$ but not of $P$, such as $x = -1$: $-1 \le 4$ is true but $1 \le -4$ is false.
- B1 Explains that dividing by $x$ is only valid for $x > 0$ (it reverses the inequality for $x < 0$ and is undefined at $x = 0$).
- B1 States $0 \le x \le 4$ and justifies equivalence by equal truth sets.
--- model
(a) $x^2 \le 4x \iff x^2 - 4x \le 0 \iff x(x - 4) \le 0$. The product of the factors is negative when they have opposite signs ($0 < x < 4$) and zero at $x = 0$ or $x = 4$. So the truth set is $[0, 4]$.
(b) Take $x = -1$. Then $Q(-1)$ says $-1 \le 4$, which is true, but $P(-1)$ says $1 \le -4$, which is false. So $P$ and $Q$ have different truth sets and are not equivalent. The error is dividing by $x$: for negative $x$ the inequality reverses, and for $x = 0$ the division is undefined.
(c) "$0 \le x \le 4$" has truth set $[0, 4]$, the same as $P$ by (a), so the two are equivalent over the reals.
--- explanation
Two open sentences are equivalent exactly when their truth sets are equal. Steps that are not reversible, like dividing by a quantity of unknown sign, change the truth set.
:::

::: q written d3 id=stmt-24 sec=11 marks=4
Four sentences are written on a card:

1. "Exactly one sentence on this card is false."
2. "Exactly two sentences on this card are false."
3. "Exactly three sentences on this card are false."
4. "Exactly four sentences on this card are false."

Find, with justification, every consistent assignment of truth values to the four sentences.
--- markscheme
- M1 Notes that the sentences make incompatible claims, so at most one of them can be true.
- M1 Considers the case where none is true and shows it is inconsistent (then four are false, making sentence 4 true).
- A1 Considers the case where exactly one is true, so exactly three are false, and identifies sentence 3 as the true one.
- A1 Checks the assignment (1, 2, 4 false; 3 true) is consistent and states it is the only one.
--- model
The sentences claim different exact numbers of false sentences, so at most one of them can be true.
If none is true, all four are false, but then sentence 4 ("exactly four are false") would be true, a contradiction.
So exactly one is true, and therefore exactly three are false. The sentence that says "exactly three are false" is sentence 3, so sentence 3 is the true one and sentences 1, 2 and 4 are false.
Check: three sentences (1, 2, 4) are false, so sentence 3 is true; sentences 1, 2 and 4 claim one, two and four false sentences, which are all wrong, so they are false. Consistent, and the argument shows it is the only consistent assignment.
--- explanation
Self-referential sentences need a consistent assignment, not a direct reading. Here exactly one assignment works; the stretch problem shows a family where sometimes none works.
:::

::: q mcq d2 id=stmt-25 sec=3
For a particular statement A, a student writes "A is false and not A is false." What can you say?
- [ ] This is possible if A is a hard statement.
- [x] This is impossible, by the law of the excluded middle.
- [ ] This is possible if A is an open sentence.
- [ ] This is impossible, by double negation only.
- [ ] This is true whenever A is unknown.
--- explanation
If A is false then not A is true, so they cannot both be false. That is the excluded middle: one of A and not A is true. (An open sentence is not a statement, so it is not "false" at all.) Difficulty or our ignorance does not create a third truth value.
:::
