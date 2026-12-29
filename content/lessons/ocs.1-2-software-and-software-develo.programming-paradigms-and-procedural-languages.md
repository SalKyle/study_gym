---
id: ocs.1-2-software-and-software-develo.programming-paradigms-and-procedural-languages
title: Programming paradigms and procedural languages
version: 1
updated: 2026-12-29
minutes: 100
---
# Objectives
- Explain what a programming paradigm is, and why a variety of paradigms is needed.
- Distinguish imperative from declarative programming, and place the procedural, object-oriented, functional and logic paradigms in that classification.
- Describe the characteristics of procedural languages: sequence, selection, iteration, subroutines, variables holding state, and structured programming.
- Write and trace short procedural programs in OCR pseudocode and Python, including functions, procedures, parameters passed by value and by reference, and local and global variables.
- Describe the characteristics of the functional paradigm (pure functions, no side effects, immutability, recursion, higher-order functions) and the logic paradigm (facts, rules, queries, backtracking).
- Solve the same problem in more than one paradigm and judge which paradigm suits which kind of problem.
- Answer OCR H446 questions on paradigms with precise, mark-earning language, including extended-response questions.

# Prerequisites
- Basic programming in any language: variables, assignment, `if` statements and loops.
- The idea of a subroutine (a named block of code you can call).
- Helpful but not essential: the lessons on translators and on the stages of compilation in this unit.

# Why paradigms matter
A beginner usually thinks of programming as one activity: telling the computer what to do, step by step. That is one way to program, and it is the one most people learn first, but it is not the only way. Some languages ask you to describe a calculation as a set of mathematical functions. Some ask you to state facts and rules and then pose questions. Some ask you to model the world as objects that send each other messages. Each of these is a **programming paradigm**: a style, or way of thinking, about how a program is structured and how it computes.

Paradigms matter for three reasons.

First, **the choice of paradigm shapes how easy a problem is to solve**. A tax calculation that runs through a list of employees is natural as a sequence of steps. A family tree query ("who are all the descendants of Ada?") is natural as facts and rules. A banking system with thousands of accounts that each behave the same way is natural as objects. Choosing well can turn a hard program into an easy one.

Second, **professional programmers move between paradigms constantly**. Python, JavaScript, C# and Java are all multi-paradigm: you can write procedural loops, define classes and pass functions around as values in the same file. SQL, which you will meet in section 1.3, is declarative. Spreadsheet formulas are close to functional. Knowing the paradigms gives you a vocabulary for what you are already doing.

Third, **it is examined**. The OCR A-level Computer Science specification (H446), section 1.2.4, *Types of programming language*, begins with "the need for and characteristics of a variety of programming paradigms" and "procedural languages". The same section goes on to assembly language and the Little Man Computer, modes of addressing memory, and object-oriented languages, each of which has its own lesson in this unit. Questions on paradigms appear in Paper 1 (Computer systems) as short definitions, comparisons, and occasionally as part of a longer extended-response question about choosing a language for a task. Section 2.2 in Paper 2 then assumes you can write procedural code fluently in OCR's pseudocode.

At Cambridge the ideas go much further: the first-year course *Foundations of Computer Science* is taught entirely in OCaml, a functional language, partly so that students who learned procedural Python at school have to think in a new way. A student who already understands why a pure function has no side effects starts that course with a real advantage.

Pause and predict: you have written loops that add up a list of numbers by keeping a running total. Can you imagine a way of adding up a list that never changes the value of any variable? Hold your guess; the functional section answers it.

# What a programming paradigm is
A **programming paradigm** is a fundamental style of programming: a set of ideas about how a program should be organised, what its basic building blocks are, and how computation happens. The paradigm is a property of the **approach**, not strictly of the language: a language is said to *support* a paradigm if it provides features that make that style natural.

It helps to ask three questions of any paradigm.

1. **What is a program made of?** Procedures and statements? Objects? Functions? Facts and rules?
2. **How does computation happen?** By executing statements that change variables? By sending messages between objects? By evaluating expressions? By searching for a proof that a query follows from the facts?
3. **What does the programmer have to specify?** The exact steps (the *how*), or only the result wanted (the *what*)?

The answers for the four paradigms in the OCR specification are summarised below. You will see each in detail in the sections that follow.

| Paradigm | Program is made of | Computation is | Programmer specifies | Example languages |
|---|---|---|---|---|
| Procedural | Statements grouped into procedures and functions | Executing statements in order, changing the values of variables | How, step by step | C, Pascal, BASIC, Python (used procedurally) |
| Object-oriented | Classes and objects with attributes and methods | Objects calling each other's methods, each object holding its own state | How, organised around objects | Java, C#, C++, Python, Smalltalk |
| Functional | Functions, applied to arguments | Evaluating expressions; no changing state | What the result is, as a function of the input | Haskell, OCaml, Lisp, F#, Erlang |
| Logic | Facts and rules | Searching for answers that make a query true | What is true; the system finds how | Prolog |

Two warnings about this table. Many languages support more than one paradigm, so "Python is procedural" is only half true: Python supports procedural, object-oriented and some functional programming. And the boundaries are not perfectly sharp: object-oriented methods are themselves usually written procedurally, and functional languages such as OCaml allow some changeable state when it is useful. In an exam, give an example language that is clearly associated with the paradigm (C for procedural, Java for object-oriented, Haskell for functional, Prolog for logic) and you will not go wrong.

**Why is a variety of paradigms needed?** The specification asks for "the need for" paradigms, and this is a favourite question. The short answer is that **different problems are best expressed in different ways**, and no single paradigm is best for everything. In more detail:

- Some problems are naturally **sequences of steps** (process a file line by line, control a machine), which suits procedural programming.
- Some problems are naturally about **many interacting things of the same kinds** (a game with many characters, a GUI with many windows and buttons), which suits object-oriented programming, where code for each kind of thing is written once in a class and reused.
- Some problems are naturally **mathematical transformations of data** (compilers, financial calculations, data pipelines), which suit functional programming, whose lack of side effects makes programs easier to reason about, test and run in parallel.
- Some problems are naturally **about relationships and rules** (expert systems, scheduling, language parsing, querying a knowledge base), which suit logic programming, where the programmer states the rules and the language searches for the answers.

A paradigm can also make certain errors impossible, or certain improvements easy. Functional code with no shared changeable state cannot suffer from two threads overwriting the same variable. Object-oriented encapsulation stops other code from putting an object into an invalid state. Choosing a paradigm is choosing which kinds of mistakes you want the language to help you avoid.

# Imperative and declarative: the great divide
The most important division among paradigms is between **imperative** and **declarative** programming.

**Imperative programming** means writing a sequence of **commands** that change the **state** of the program. The *state* is the set of values held in all the variables at a given moment. Each assignment, such as `total = total + m`, changes the state. The program's result is whatever state it ends in (or what it outputs along the way). The word comes from the Latin *imperare*, to command, as in the imperative mood in grammar ("Add this. Store that."). Imperative programs say **how** to compute the result.

**Declarative programming** means describing **what** the result should be, and leaving the language to work out how to compute it. A declarative program states relationships, definitions or constraints. There is no sequence of state changes written by the programmer; the order in which things are worked out is mostly the language's job.

The two sub-families are:

- **Imperative**: procedural and object-oriented.
- **Declarative**: functional and logic (and query languages such as SQL, which you meet in the databases topic).

::: viz svg | The family tree of paradigms in the OCR specification. Imperative paradigms say how, by changing state step by step; declarative paradigms say what, by stating definitions or rules. Notice that object-oriented sits under imperative, and that SQL, though not a general-purpose language, belongs on the declarative side.
<svg viewBox="0 0 640 260" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif" font-size="13">
<rect x="235" y="10" width="170" height="40" rx="10" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="320" y="35" fill="currentColor" text-anchor="middle" font-weight="700">Programming paradigms</text>
<line x1="320" y1="50" x2="165" y2="90" stroke="currentColor" stroke-width="2"/>
<line x1="320" y1="50" x2="475" y2="90" stroke="currentColor" stroke-width="2"/>
<rect x="75" y="90" width="180" height="52" rx="10" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="165" y="112" fill="currentColor" text-anchor="middle" font-weight="700">Imperative</text>
<text x="165" y="131" fill="currentColor" text-anchor="middle" font-size="11">how: commands change state</text>
<rect x="385" y="90" width="180" height="52" rx="10" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="475" y="112" fill="currentColor" text-anchor="middle" font-weight="700">Declarative</text>
<text x="475" y="131" fill="currentColor" text-anchor="middle" font-size="11">what: describe the result</text>
<line x1="165" y1="142" x2="90" y2="180" stroke="currentColor"/>
<line x1="165" y1="142" x2="240" y2="180" stroke="currentColor"/>
<line x1="475" y1="142" x2="395" y2="180" stroke="currentColor"/>
<line x1="475" y1="142" x2="490" y2="180" stroke="currentColor"/>
<line x1="475" y1="142" x2="585" y2="180" stroke="currentColor"/>
<rect x="20" y="180" width="140" height="60" rx="8" fill="none" stroke="currentColor"/>
<text x="90" y="202" fill="currentColor" text-anchor="middle" font-weight="600">Procedural</text>
<text x="90" y="220" fill="currentColor" text-anchor="middle" font-size="11">C, Pascal, BASIC</text>
<rect x="170" y="180" width="140" height="60" rx="8" fill="none" stroke="currentColor"/>
<text x="240" y="202" fill="currentColor" text-anchor="middle" font-weight="600">Object-oriented</text>
<text x="240" y="220" fill="currentColor" text-anchor="middle" font-size="11">Java, C#, C++</text>
<rect x="335" y="180" width="120" height="60" rx="8" fill="none" stroke="currentColor"/>
<text x="395" y="202" fill="currentColor" text-anchor="middle" font-weight="600">Functional</text>
<text x="395" y="220" fill="currentColor" text-anchor="middle" font-size="11">Haskell, OCaml</text>
<rect x="465" y="180" width="60" height="60" rx="8" fill="none" stroke="currentColor"/>
<text x="495" y="202" fill="currentColor" text-anchor="middle" font-weight="600">Logic</text>
<text x="495" y="220" fill="currentColor" text-anchor="middle" font-size="11">Prolog</text>
<rect x="535" y="180" width="95" height="60" rx="8" fill="none" stroke="currentColor" stroke-dasharray="5 4"/>
<text x="582" y="202" fill="currentColor" text-anchor="middle" font-weight="600">Query</text>
<text x="582" y="220" fill="currentColor" text-anchor="middle" font-size="11">SQL</text>
</svg>
:::

A concrete comparison makes the divide clear. Suppose you want the names of all students with more than 50 marks.

An imperative (procedural) version says how:

```python
results = []
for s in students:
    if s.mark > 50:
        results.append(s.name)
```

A declarative (SQL) version says what:

```sql
SELECT name FROM Students WHERE mark > 50;
```

The SQL says nothing about loops, an index variable or a list being built up. The database management system decides how to find the rows; it might scan the table, or use an index, or split the work across processors. The programmer does not need to know and cannot easily tell.

There is a helpful analogy. An imperative program is like **giving a taxi driver turn-by-turn directions**: "left at the lights, second right, stop at number 12". A declarative program is like **giving the driver the address**: "12 Mill Road, please", and trusting them to find the route. The address is shorter, harder to get wrong, and lets the driver use a better route if there is one; the directions give you exact control, which you need when the driver does not know the way, or when the route itself matters.

Pause and predict: is a spreadsheet formula such as `=SUM(B2:B10)` imperative or declarative? Decide before reading on.

It is declarative. The formula states what the cell's value *is* (the sum of the range), not the steps to compute it, and the spreadsheet recalculates it automatically whenever an input changes. You never write "now update C1".

# The procedural paradigm
The **procedural paradigm** is the form of imperative programming in which a program is built from a sequence of instructions, grouped into **procedures** (also called subroutines, and in many languages split into procedures and functions). It is the oldest high-level paradigm still in wide use: FORTRAN (1957), COBOL, BASIC, Pascal and C are all procedural, and most school programming in Python is procedural even when Python's other features are available.

The characteristics of procedural languages that OCR expects you to describe are:

1. **A program is a sequence of instructions** executed in order, one after another, from the top down, unless a control structure changes the order.
2. **Variables hold the program's state**, and **assignment statements change it**. The value of a variable can be different at different times.
3. **Programs are built from the three basic control structures**: **sequence**, **selection** and **iteration**. These are the building blocks of *structured programming* (next section).
4. **Code is broken into procedures and functions** (subroutines), which can be called from anywhere, can take **parameters**, and (for functions) **return values**. Breaking a problem into subroutines is called **decomposition** or a **top-down** approach.
5. **Data and the code that acts on it are kept separate**: data is held in variables and data structures (arrays, records), and passed to the procedures that use it. (Contrast object-oriented programming, which bundles them together in objects.)
6. **Variables have scope**: **local** variables exist only inside the subroutine that declares them, while **global** variables are visible throughout the program.
7. **Built-in data types and data structures**: integers, reals, characters, strings, Booleans, arrays and records, with operators to act on them.

Notice how closely procedural programming matches the machine underneath. A processor executes instructions in sequence, holds state in registers and memory, and changes the order with jumps. A procedural language is, roughly, a readable and structured version of the same model: a variable is a named memory location, assignment is a store, a loop is a jump backwards. This closeness is part of why procedural languages compile to efficient machine code, and why C is still used for operating systems and embedded systems.

Here is a short procedural program in OCR pseudocode. It works out the mean of the marks that are at least the pass mark.

```text
function meanOfPasses(marks, passMark)
    total = 0
    count = 0
    for i = 0 to marks.length - 1
        if marks[i] >= passMark then
            total = total + marks[i]
            count = count + 1
        endif
    next i
    if count == 0 then
        return 0
    else
        return total / count
    endif
endfunction

scores = [34, 72, 58, 41, 90]
print(meanOfPasses(scores, 50))
```

And the same program in Python:

```python
def mean_of_passes(marks, pass_mark):
    total = 0
    count = 0
    for m in marks:
        if m >= pass_mark:
            total = total + m
            count = count + 1
    if count == 0:
        return 0
    return total / count

print(mean_of_passes([34, 72, 58, 41, 90], 50))   # 73.33333333333333
```

The marks of at least 50 are 72, 58 and 90, which total 220, so the mean is $220 / 3 = 73.\overline{3}$. Every characteristic in the list is visible: a sequence of statements, variables `total` and `count` whose values change, selection (`if`), iteration (`for`), a function with parameters and a return value, and local variables that exist only inside the function.

The hardest idea in this lesson is **state**: the fact that, in a procedural program, the same variable name means different values at different moments, so to understand the program you must follow time. The trace below shows this. Step through it and watch `total` and `count` change, while the definition of the function never changes.

::: viz steps | A trace of the procedural loop in meanOfPasses with marks 34, 72, 58, 41, 90 and pass mark 50. Step through and notice that the variables total and count change value as time passes: the meaning of the program depends on when you look. That changing state is what makes the paradigm imperative.
**Before the loop.** `total = 0`, `count = 0`.

| i | marks[i] | marks[i] >= 50? | total | count |
|---|---|---|---|---|
| | | | 0 | 0 |
--- step
**i = 0.** 34 is below 50, so the `if` body is skipped. Nothing changes.

| i | marks[i] | marks[i] >= 50? | total | count |
|---|---|---|---|---|
| 0 | 34 | False | 0 | 0 |
--- step
**i = 1.** 72 passes: `total` becomes 72 and `count` becomes 1.

| i | marks[i] | marks[i] >= 50? | total | count |
|---|---|---|---|---|
| 1 | 72 | True | **72** | **1** |
--- step
**i = 2.** 58 passes: `total` becomes $72 + 58 = 130$, `count` becomes 2.

| i | marks[i] | marks[i] >= 50? | total | count |
|---|---|---|---|---|
| 2 | 58 | True | **130** | **2** |
--- step
**i = 3.** 41 fails. No change.

| i | marks[i] | marks[i] >= 50? | total | count |
|---|---|---|---|---|
| 3 | 41 | False | 130 | 2 |
--- step
**i = 4.** 90 passes: `total` becomes 220, `count` becomes 3.

| i | marks[i] | marks[i] >= 50? | total | count |
|---|---|---|---|---|
| 4 | 90 | True | **220** | **3** |
--- step
**After the loop.** `count` is not 0, so the function returns $220 / 3 = 73.33\ldots$ The answer came from the **final state** of the variables.
:::

# Structured programming: sequence, selection and iteration
In the 1960s, many programs were written with unrestricted `GOTO` statements that jumped anywhere in the code. Large programs became tangles that nobody could follow, nicknamed "spaghetti code". In 1966 Corrado Böhm and Giuseppe Jacopini proved that **any computable algorithm can be written using only three control structures**: sequence, selection and iteration. In 1968 Edsger Dijkstra's letter *Go To Statement Considered Harmful* argued that programmers should therefore stop using `GOTO`. The resulting discipline is called **structured programming**, and procedural languages such as Pascal and C were designed to support it. Each structure has **one entry point and one exit point**, so a program is built like nested boxes, and you can understand any box without knowing what jumps into it.

**Sequence** means statements are executed one after another in the order written.

```text
x = input("Enter a number")
y = x * 2
print(y)
```

**Selection** means choosing which statements to execute depending on a condition. OCR pseudocode has `if`...`then`...`elseif`...`else`...`endif` and `switch`...`case`...`default`...`endswitch`.

```text
if mark >= 70 then
    grade = "A"
elseif mark >= 50 then
    grade = "B"
else
    grade = "C"
endif

switch day:
    case "Sat":
        print("Weekend")
    case "Sun":
        print("Weekend")
    default:
        print("Weekday")
endswitch
```

Conditions in selection are Boolean expressions, often built with `AND`, `OR` and `NOT`. Two conditions that look different can mean exactly the same thing, and recognising this lets you simplify code. The truth table below checks one such pair.

::: viz truthtable vars=p,q quiz=yes | Let p be "the mark is at least 50" and q be "the student was absent". Fill in the columns, then compare the last two: if they agree on every row, the two if conditions select exactly the same students, so either can be used. This is De Morgan's law at work inside a selection statement.
p
q
p and not q
not (not p or q)
:::

**Iteration** means repeating statements. OCR pseudocode has three loops, and you must know which is which:

- **Count-controlled**: `for i = 0 to 9` ... `next i`. The number of repetitions is fixed when the loop starts (here 10, because both ends are included).
- **Condition-controlled, tested at the start**: `while condition` ... `endwhile`. The body may run zero times.
- **Condition-controlled, tested at the end**: `do` ... `until condition`. The body always runs at least once, and the loop stops when the condition becomes **true** (the opposite sense to `while`).

```text
total = 0
for i = 1 to 5
    total = total + i
next i
print(total)          // 15

n = 100
while n > 1
    n = n DIV 2
endwhile
print(n)              // 1, after 6 halvings: 50, 25, 12, 6, 3, 1

do
    guess = input("Guess")
until guess == "7"
```

Some descriptions of procedural programming list **recursion** as a fourth structure. Recursion is a subroutine calling itself, and it can always be rewritten with iteration (and vice versa), so strictly it is not needed, but it is supported by all modern procedural languages and is very natural for problems that contain smaller copies of themselves. You will meet it again in the functional section, where it replaces loops entirely.

Pause and predict: a `while` loop and a `do ... until` loop are both used to keep asking for a password until it is correct. Which one guarantees the user is asked at least once without any code before the loop? Why?

The `do ... until` loop, because its condition is tested at the end, so the body runs before any test. With a `while` loop you would need to ask once before the loop, or set the variable to an invalid value first so that the test fails.

# Subroutines, parameters and scope
Decomposition, the splitting of a problem into subroutines, is the main way procedural programs are organised. A **subroutine** is a named, self-contained block of code that performs a task and can be **called** from elsewhere. OCR distinguishes two kinds:

- A **function** returns a value, so a call can be used inside an expression: `y = square(4) + 1`.
- A **procedure** does not return a value; it carries out an action: `printReport(results)`.

```text
function square(n)
    return n * n
endfunction

procedure greet(name)
    print("Hello " + name)
endprocedure

y = square(4) + 1      // y is 17
greet("Holy")          // prints Hello Holy
```

Subroutines bring clear advantages, which are themselves a common exam question:

- Each subroutine can be **written and tested independently**, then reused.
- Code is **reused** rather than repeated, so a fix in one place fixes every use.
- Programs are **easier to read and maintain**, because each part has a meaningful name.
- Work can be **divided among a team**, each person writing different subroutines.
- Subroutines can be collected into **libraries** and used in other programs.

**Parameters** are the variables listed in a subroutine's definition (`n` in `square(n)`); **arguments** are the actual values passed in a call (`4` in `square(4)`). OCR pseudocode lets you say how each parameter is passed:

- **By value** (`byVal`): a **copy** of the argument's value is passed. Changes to the parameter inside the subroutine do not affect the original variable.
- **By reference** (`byRef`): the **address** of the original variable is passed, so the parameter is another name for the same memory location, and changes inside the subroutine **do** affect the original.

```text
procedure addOneVal(byVal x)
    x = x + 1
endprocedure

procedure addOneRef(byRef x)
    x = x + 1
endprocedure

a = 5
addOneVal(a)
print(a)      // 5: only the copy changed
addOneRef(a)
print(a)      // 6: the original changed
```

If the pseudocode does not say, OCR treats parameters as passed by value. Python does not have this exact distinction: it passes references to objects, so a function can change a list it is given (because lists are mutable) but cannot make the caller's variable refer to a different object. This is a frequent source of confusion, so when an exam question uses `byVal` and `byRef`, answer in terms of OCR's definitions, not Python's behaviour.

**Scope** is the part of a program in which a variable can be used.

- A **local variable** is declared inside a subroutine. It exists only while that subroutine is running and can be used only inside it. Two subroutines can each have a local variable called `count` with no clash.
- A **global variable** is declared in the main program (in OCR pseudocode, with the keyword `global`) and can be used anywhere, including inside subroutines.

Good practice is to use local variables and parameters wherever possible and to avoid globals, because:

- a global can be changed by any part of the program, so a bug that sets it wrongly could be anywhere;
- subroutines that use globals cannot be reused in another program without bringing the globals with them;
- local variables free their memory when the subroutine ends;
- two programmers writing different subroutines cannot accidentally use the same name for different things.

Globals are sometimes justified for values that genuinely belong to the whole program and rarely change, such as a configuration setting, though a constant is better still.

There is a deeper point here that links straight to the next paradigms. A subroutine that uses or changes a global variable, or changes a parameter passed by reference, has a **side effect**: it affects something outside itself, beyond returning a value. Side effects are what make procedural programs powerful (they are how a program does anything to the world: print, save a file, update a record) and also what makes them hard to reason about. The functional paradigm is, in large part, an attempt to control side effects.

# The object-oriented paradigm in outline
The **object-oriented** (OO) paradigm is the other main imperative paradigm. It has its own lesson later in this unit, so here you need only its characteristics and how it differs from procedural programming.

In procedural programming, data and the code that acts on it are separate. In object-oriented programming they are **bundled together**:

- A **class** is a template (blueprint) defining the **attributes** (data) and **methods** (subroutines) that objects of that type have.
- An **object** is an **instance** of a class: a particular thing with its own values for the attributes.
- **Encapsulation**: an object's attributes are kept **private** and can be accessed only through its public methods, so other code cannot put the object into an invalid state.
- **Inheritance**: a class can be defined as a **subclass** of another, inheriting its attributes and methods and adding or changing some.
- **Polymorphism**: objects of different classes can respond to the same method call in their own ways.

```python
class Account:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self.__balance = balance       # private: name-mangled by Python

    def deposit(self, amount):
        if amount > 0:                 # the method protects the data
            self.__balance = self.__balance + amount

    def get_balance(self):
        return self.__balance

a = Account("Holy", 50)
a.deposit(25)
a.deposit(-10)        # ignored: not a valid deposit
print(a.get_balance())   # 75
```

Look inside the methods: they are written procedurally, with assignment and selection. Object-oriented programming does not replace procedural programming; it **organises** it, by putting each piece of state inside the object responsible for it. That is why OO is still classed as imperative: objects hold state, and methods change it.

When is OO the better choice? When a program models **many things of a few kinds** that each have their own state and behaviour: characters in a game, accounts in a bank, widgets in a user interface. Classes can be reused and extended by inheritance, and encapsulation limits how far a bug can spread. When is it worse? For short scripts, or for problems that are really a single calculation, the classes add structure with no benefit.

# The functional paradigm
The **functional paradigm** builds programs from **functions** in the mathematical sense: rules that map inputs to outputs. A functional program is evaluated, not executed: you give it an expression, and it works out its value, much as you simplify an expression in algebra. Haskell, OCaml, F#, Lisp, Clojure and Erlang are functional languages, and many others (Python, JavaScript, C#, Java) have borrowed functional features.

Its characteristics:

1. **Pure functions.** A function's result depends **only** on its arguments, and calling it has **no side effects**: it does not change any variable outside itself, print, or read input. So `f(3)` always gives the same answer, wherever and whenever it is called. This property is called **referential transparency**: any call can be replaced by its value without changing the program's meaning.
2. **Immutability.** Values do not change once created. There is no assignment in the procedural sense: `x = 5` means "x is defined to be 5", permanently. To "change" a list, you build a new list.
3. **No loops; recursion instead.** Without changing variables there can be no loop counter, so repetition is expressed by a function calling itself.
4. **Functions are first-class values.** Functions can be passed as arguments, returned as results and stored in data structures, just like numbers.
5. **Higher-order functions.** Functions that take or return functions, above all **map** (apply a function to every element of a list), **filter** (keep the elements that satisfy a condition) and **fold** or **reduce** (combine the elements into one value).

The difference between pure and impure functions is the heart of the paradigm. Compare:

```python
rate = 0.2
def tax(price):          # impure: depends on a global
    return price * rate

print(tax(100))          # 20.0
rate = 0.25
print(tax(100))          # 25.0: same argument, different answer

def tax_pure(price, rate):   # pure: depends only on its arguments
    return price * rate

print(tax_pure(100, 0.2))    # 20.0, always
```

`tax(100)` gives 20.0 at one moment and 25.0 the next: to know what it does you must know the history of the program. `tax_pure(100, 0.2)` is 20.0 forever. A side effect is just as damaging:

```python
log = []
def add_and_log(a, b):
    log.append((a, b))    # side effect: changes something outside
    return a + b
```

Calling `add_and_log(2, 3)` twice returns 5 both times, but the program is in a different state after each call, because the log has grown. It is not referentially transparent: replacing a call by 5 would lose the logging.

Now return to the question from the start of the lesson: how do you add up a list without changing any variable? With recursion. The sum of an empty list is 0; the sum of any other list is its first element plus the sum of the rest.

$$\text{total}([\,]) = 0, \qquad \text{total}(x :: xs) = x + \text{total}(xs).$$

```python
def total(xs):
    return 0 if xs == [] else xs[0] + total(xs[1:])

print(total([3, 5, 2]))    # 10
```

The functional way to understand this is not to trace changing variables but to **rewrite** the expression, replacing each call by its definition, exactly as in algebra:

$$\text{total}([3,5,2]) = 3 + \text{total}([5,2]) = 3 + (5 + \text{total}([2])) = 3 + (5 + (2 + \text{total}([\,]))) = 3 + (5 + (2 + 0)) = 10.$$

Nothing is ever changed. Each line is simply equal to the one before. This is the second way of seeing the hardest idea of the lesson: a **procedural** program is understood by following **state through time** (the trace in the procedural section), while a **functional** program is understood by **substituting equals for equals**, with no time involved at all.

The same idea in OCaml, the language of Cambridge's first-year course, reads almost like the mathematics:

```ocaml
let rec total xs =
  match xs with
  | [] -> 0
  | x :: rest -> x + total rest

let () = print_int (total [3; 5; 2])   (* 10 *)
```

Higher-order functions remove the need for most explicit recursion. In Python:

```python
from functools import reduce

squares = list(map(lambda x: x * x, [1, 2, 3, 4]))     # [1, 4, 9, 16]
evens = list(filter(lambda x: x % 2 == 0, squares))   # [4, 16]
sum_sq = reduce(lambda a, b: a + b, squares)          # 30
```

And functions can be combined into new functions. **Function composition** builds $f \circ g$, "apply $g$, then $f$":

```python
def compose(f, g):
    return lambda x: f(g(x))

inc = lambda x: x + 1
dbl = lambda x: 2 * x
print(compose(inc, dbl)(5))   # 11: double 5, then add 1
print(compose(dbl, inc)(5))   # 12: add 1, then double
```

The order matters: $(\text{inc} \circ \text{dbl})(5) = 2 \times 5 + 1 = 11$ but $(\text{dbl} \circ \text{inc})(5) = 2 \times (5 + 1) = 12$.

**Advantages of the functional paradigm**: pure functions are easy to **test** (same input, same output, no setup of state); programs are easier to **reason about and prove correct**, because equals can be substituted for equals; with no shared changeable state, different parts can be run **in parallel** on different cores safely; and code tends to be short. **Disadvantages**: it can be harder to learn for programmers used to state; programs that are mostly input and output (which are side effects) need special techniques; building new data instead of changing it can use more memory; and deep recursion can be slower than a loop unless the compiler optimises it.

Pause and predict: is `random()` a pure function? What about `len(xs)`?

`random()` is not pure: it takes no argument but returns a different value each call, because it depends on hidden state. `len(xs)` is pure: the same list always has the same length, and computing it changes nothing.

# The logic paradigm
The **logic paradigm** is the most declarative of all. A logic program is a set of **facts** and **rules** about a problem. You run it by asking a **query**, and the language searches for values that make the query true, using the rules. The main logic language is **Prolog** (*programmation en logique*, created by Alain Colmerauer and Philippe Roussel in Marseille in 1972), used in artificial intelligence, expert systems, natural language processing and scheduling.

Here is a small family tree in Prolog. Names starting with a lower-case letter are constants; names starting with a capital letter are variables.

```prolog
parent(ada, ben).
parent(ada, cara).
parent(ben, dev).
parent(cara, eli).
parent(cara, fay).
parent(fay, gus).

grandparent(X, Z) :- parent(X, Y), parent(Y, Z).
sibling(X, Y) :- parent(P, X), parent(P, Y), X \= Y.
```

- The first six lines are **facts**: `parent(ada, ben).` states that Ada is a parent of Ben.
- The last two lines are **rules**. `:-` is read "if", and the comma is read "and". So the grandparent rule says: *X is a grandparent of Z if X is a parent of some Y and Y is a parent of Z.* The sibling rule says: *X and Y are siblings if they share a parent P and are not the same person* (`\=` means "is not equal to").

Notice what is missing: there are no loops, no assignments, and no order of steps for finding a grandparent. The programmer has said what a grandparent **is**. Asking a question is enough:

```prolog
?- grandparent(ada, Who).
Who = dev ;
Who = eli ;
Who = fay.
```

How does Prolog find these answers? It tries to **match** the query against facts and rule heads, working through the program **from top to bottom**, and through each rule's conditions **from left to right**. When a condition fails, it **backtracks**: it goes back to the most recent choice it made and tries the next possibility. This automatic search is the "how" the programmer never writes. Step through the search for `grandparent(ada, Who)` below.

::: viz steps | How Prolog answers ?- grandparent(ada, Who). Step through and notice the backtracking: each time a condition fails or an answer is found, Prolog returns to its most recent choice and tries the next matching fact, top to bottom. You never wrote this search; the language does it.
**The query matches the rule** `grandparent(X, Z) :- parent(X, Y), parent(Y, Z).` with X = ada and Z = Who. Prolog must now prove `parent(ada, Y)` and then `parent(Y, Who)`.
--- step
**First goal, first choice.** Searching facts top to bottom, `parent(ada, ben)` matches, so **Y = ben**. Now prove `parent(ben, Who)`.
--- step
**Second goal.** `parent(ben, dev)` matches: **Who = dev**. First answer found. If you ask for more (`;`), Prolog backtracks to look for another way to prove `parent(ben, Who)`.
--- step
**Backtrack.** No other fact has ben as the parent, so that goal fails. Prolog backtracks further, to the first goal, and tries the next fact for `parent(ada, Y)`: `parent(ada, cara)`, so **Y = cara**.
--- step
**Second goal again.** `parent(cara, eli)` matches: **Who = eli**. Second answer.
--- step
**Backtrack within the second goal.** The next fact `parent(cara, fay)` also matches: **Who = fay**. Third answer.
--- step
**Backtrack again.** No more facts for `parent(cara, Who)`, and no more facts for `parent(ada, Y)`. The search is exhausted: there are exactly **three** answers, dev, eli and fay, found in that order.
:::

Logic programs can be recursive too, and recursion is where they become powerful. An ancestor is a parent, or a parent of an ancestor:

```prolog
ancestor(X, Y) :- parent(X, Y).
ancestor(X, Y) :- parent(X, Z), ancestor(Z, Y).
```

Two lines define the whole idea of ancestry, for a family tree of any depth. The same query can also be run "in either direction": `?- ancestor(ada, D).` finds all Ada's descendants (ben, cara, dev, eli, fay, gus), and `?- ancestor(A, gus).` finds all Gus's ancestors. In a procedural language you would write two different functions.

**Advantages of the logic paradigm**: programs are short and close to the way an expert would state the rules; it is easy to add new facts and rules without rewriting existing code; the built-in search does the hard work; and it is natural for problems about relationships, constraints and knowledge. **Disadvantages**: the automatic search can be very slow (it may explore huge numbers of possibilities), and the order of clauses affects efficiency and can even cause a program never to finish, so the programmer cannot fully ignore "how"; it is poorly suited to numerical calculation and input and output; and fewer programmers know it.

Pause and predict: using the facts above, what does Prolog answer to `?- grandparent(ben, X).`? Why?

It answers `false` (no solutions). Ben's only child is Dev, and Dev is not a parent of anyone, so the second condition of the rule can never be satisfied.

# The same problem in four paradigms
Seeing one task written four ways is the best way to fix the differences in your mind. The task: **find the sum of the squares of the even numbers in a list**, for example $[1, 2, 3, 4, 5, 6]$, where the answer is $2^2 + 4^2 + 6^2 = 4 + 16 + 36 = 56$.

**Procedural** (Python): a loop changes the state of `total` step by step.

```python
def sum_even_squares(nums):
    total = 0
    for n in nums:
        if n % 2 == 0:
            total = total + n * n
    return total

print(sum_even_squares([1, 2, 3, 4, 5, 6]))   # 56
```

**Object-oriented** (Python): the list and the operation live together in an object, and the method is written procedurally inside.

```python
class NumberList:
    def __init__(self, nums):
        self.__nums = list(nums)

    def sum_even_squares(self):
        total = 0
        for n in self.__nums:
            if n % 2 == 0:
                total = total + n * n
        return total

print(NumberList([1, 2, 3, 4, 5, 6]).sum_even_squares())   # 56
```

**Functional** (OCaml): a pipeline of higher-order functions; no variable ever changes.

```ocaml
let sum_even_squares nums =
  nums
  |> List.filter (fun n -> n mod 2 = 0)
  |> List.map (fun n -> n * n)
  |> List.fold_left ( + ) 0

let () = print_int (sum_even_squares [1; 2; 3; 4; 5; 6])   (* 56 *)
```

**Logic** (Prolog): a recursive definition of what the sum is, case by case.

```prolog
sum_even_squares([], 0).
sum_even_squares([N|Rest], S) :-
    N mod 2 =:= 0, !,
    sum_even_squares(Rest, S1),
    S is S1 + N * N.
sum_even_squares([_|Rest], S) :-
    sum_even_squares(Rest, S).

?- sum_even_squares([1,2,3,4,5,6], S).
S = 56.
```

(In the Prolog version, `[N|Rest]` splits a list into its first element and the rest, `=:=` tests numerical equality, `is` evaluates arithmetic, and `!`, the "cut", tells Prolog not to try the third clause once it knows N is even.)

Read across the four and ask the three questions from earlier. In the procedural and OO versions the computation is a sequence of changes to `total`; in the OO version that code belongs to an object holding its own data. In the functional version the result is described as "filter, then map, then fold", with no state at all. In the logic version the result is described by rules saying what the sum of an empty list is and how the sum of a longer list relates to the sum of its tail. Notice also that the logic paradigm is the least natural here: arithmetic over a list is not what Prolog is for, and its version is the longest. Paradigm choice is about fit.

# Choosing a paradigm
OCR can ask you to recommend a paradigm (or a language) for a given situation, with reasons. The method is to match the **shape of the problem** to the **strength of the paradigm**, and always to give a reason tied to the scenario rather than a generic advantage.

| Situation | Good paradigm | Reason tied to the situation |
|---|---|---|
| A short script to rename files in a folder | Procedural | The task is a sequence of steps on a list of files; no need for classes or rules. |
| Firmware for a washing machine | Procedural (C) | Step-by-step control of hardware; compiles to small, fast machine code close to the hardware. |
| A game with many types of enemy | Object-oriented | Each enemy type is a class; shared behaviour is inherited; each enemy object holds its own position and health. |
| A large banking system maintained by many teams | Object-oriented | Encapsulation protects account data; classes divide work among teams and can be reused. |
| Processing a stream of financial transactions on many cores | Functional | Pure functions have no shared state, so work can be split across cores safely; results are reproducible. |
| A compiler | Functional | A compiler is a series of transformations of a tree; pattern matching and recursion express these directly. |
| A medical expert system | Logic | Doctors' knowledge is naturally stated as rules ("if fever and rash then..."); the inference engine finds conclusions. |
| A timetabling system with many constraints | Logic | Constraints are stated declaratively and the built-in search with backtracking finds a timetable that satisfies them. |
| Querying a database | Declarative (SQL) | You say which rows you want; the database chooses the fastest way to find them. |

Remember also the practical reasons that sometimes outweigh the ideal fit: the **skills of the team**, the **libraries available**, the **existing code** the program must work with, and the **platform** (a phone app, a web browser, an embedded chip). A brilliant logic program is no use if nobody can maintain it. A good extended answer mentions both kinds of reason.

**Why procedural programming is still so widely used**, despite its weaknesses: it is the paradigm most programmers learn first, so it is easy to find people who can maintain the code; it maps closely to how the processor works, so it is efficient and predictable; it is well suited to the very large class of problems that genuinely are sequences of steps; and it is supported by almost every language. **Its weaknesses** grow with program size: shared and global state lets bugs spread; data and code are separate, so nothing stops one part of the program from corrupting data another part relies on; and reuse is harder than with classes.

# How paradigms are examined
Questions on this topic in OCR Paper 1 come in a few predictable types. For each there is a reliable method.

**1. "State what is meant by a programming paradigm" (1 to 2 marks).** Give the definition: a style or approach to programming, which determines how programs are structured and how computation is expressed. Add an example for the second mark ("for example procedural, where a program is a sequence of instructions").

**2. "Describe the characteristics of procedural languages" (2 to 4 marks).** One mark per precise characteristic: a sequence of instructions executed in order; uses sequence, selection and iteration; built from procedures and functions (subroutines) that can take parameters; uses variables whose values change (state); local and global variables; data separate from the code that processes it. Do not just write "uses procedures": that earns a mark only if you add what a procedure is or does.

**3. "Explain the need for a variety of paradigms" (2 to 4 marks).** Different problems suit different approaches; give two contrasting examples with the paradigm that fits each and why. For example: "logic programming suits expert systems because knowledge can be expressed as rules; procedural suits tasks that are a sequence of steps".

**4. "Compare" or "Explain the difference between" two paradigms (4 to 6 marks).** Make points in pairs, each pair contrasting the same feature: what a program is made of, how computation happens, whether state changes, how repetition is done, and a typical use and language. Avoid writing two separate descriptions and leaving the examiner to compare them.

**5. Code-reading questions.** You may be shown code and asked which paradigm it uses or to identify a feature, such as a parameter passed by reference, a local variable, a side effect or a recursive call. Look for the giveaways: `class` and methods mean OO; facts and `:-` mean logic; no assignment and lots of function application mean functional; loops and changing variables mean procedural.

**6. Extended response (9 or 12 marks).** These are marked by levels, judged on knowledge, application to the scenario, and a supported conclusion. A structure that works: introduce the paradigms relevant to the scenario; for each, give its characteristics and apply them to the situation (strengths and weaknesses for *this* task); then give a justified recommendation that weighs the points, including practical factors such as team skills and existing code. Generic lists of advantages that never mention the scenario cannot reach the top level.

Precise vocabulary earns marks. Use: *paradigm*, *imperative*, *declarative*, *state*, *sequence*, *selection*, *iteration*, *subroutine*, *parameter*, *local* and *global*, *side effect*, *pure function*, *immutable*, *recursion*, *higher-order function*, *fact*, *rule*, *query*, *backtracking*.

# Worked examples
::: example d1 | Identifying the paradigm from code
State the paradigm each fragment is written in, and give one feature of the fragment that shows it.

(a) `ancestor(X, Y) :- parent(X, Y).`

(b)
```text
total = 0
for i = 1 to 10
    total = total + i
next i
```

(c) `let rec len xs = match xs with [] -> 0 | _ :: t -> 1 + len t`

(d)
```python
class Dog(Animal):
    def speak(self):
        return "Woof"
```
--- solution
- (a) **Logic.** It is a **rule** (`:-` means "if") stating when one person is an ancestor of another; it gives no steps for finding one.
- (b) **Procedural.** A **count-controlled loop** repeatedly **changes the state** of the variable `total` by assignment.
- (c) **Functional.** Repetition is done by **recursion** (`let rec len ... 1 + len t`), and no variable is ever changed.
- (d) **Object-oriented.** A **class** `Dog` **inherits** from `Animal` and defines a **method** `speak`, which could override the parent's version (polymorphism).

In each case the mark comes from naming the paradigm **and** pointing to a specific feature in the code, not from a general description.
:::

::: example d2 | Tracing parameters and scope
Trace the OCR pseudocode below and state what is printed. Explain each value.

```text
global count = 0

procedure tally(byVal n, byRef best)
    count = count + 1
    if n > best then
        best = n
    endif
    n = 0
endprocedure

top = 4
x = 9
tally(x, top)
tally(3, top)
print(x, top, count)
```
--- solution
**First call, `tally(x, top)`.** `n` receives a **copy** of `x`, so `n = 9`. `best` is passed **by reference**, so it is another name for `top`. `count` is global and becomes 1. Since $9 > 4$, `best = 9`, which sets `top` to 9. Then `n = 0` changes only the copy; `x` is still 9.

**Second call, `tally(3, top)`.** `n = 3`, `best` refers to `top` (now 9). `count` becomes 2. Since $3 > 9$ is false, nothing else changes.

**Output:** `9 9 2`.

- `x` is **9** because it was passed by value, so setting `n = 0` inside the procedure did not affect it.
- `top` is **9** because it was passed by reference, so the assignment to `best` changed `top` itself.
- `count` is **2** because it is a global variable, changed by each of the two calls.

This procedure has **two side effects** (it changes the global `count` and the caller's `top`), which is exactly what a pure function would not do.
:::

::: example d2 | From a loop to a pure recursive function
Here is a procedural function that counts how many times a target value appears in a list.

```text
function countOf(xs, target)
    c = 0
    for i = 0 to xs.length - 1
        if xs[i] == target then
            c = c + 1
        endif
    next i
    return c
endfunction
```

Rewrite it as a pure recursive function with no assignment, and show by substitution that it returns 2 for the list [4, 7, 4, 1] and target 4.
--- solution
The recursive definition has a **base case** (an empty list contains the target 0 times) and a **recursive case** (count the first element if it matches, plus the count in the rest).

```python
def count_of(xs, target):
    if xs == []:
        return 0
    first = 1 if xs[0] == target else 0
    return first + count_of(xs[1:], target)

print(count_of([4, 7, 4, 1], 4))   # 2
```

(`first` is defined once and never changed, so this is a definition, not an assignment that alters state.)

Substitution, writing $c(xs)$ for `count_of(xs, 4)`:

$$c([4,7,4,1]) = 1 + c([7,4,1]) = 1 + (0 + c([4,1])) = 1 + (0 + (1 + c([1]))) = 1 + (0 + (1 + (0 + c([\,])))) = 1 + 0 + 1 + 0 + 0 = 2.$$

The function is **pure**: its result depends only on its arguments and it changes nothing outside itself, so `count_of([4, 7, 4, 1], 4)` is 2 whenever and wherever it is called.
:::

::: example d3 | Following a Prolog search
A small medical knowledge base contains:

```prolog
symptom(ali, fever).
symptom(ali, rash).
symptom(bea, fever).
symptom(cal, rash).
symptom(cal, fever).

has(P, measles) :- symptom(P, fever), symptom(P, rash).
```

(a) State the answers to `?- has(Who, measles).` in the order Prolog finds them, explaining the search. (b) If the two conditions of the rule were written in the other order, would the answers or their order change?
--- solution
**(a)** Prolog matches the query with the rule, so it must prove `symptom(P, fever)` and then `symptom(P, rash)`.

1. First goal: searching top to bottom, `symptom(ali, fever)` matches, P = ali. Second goal: `symptom(ali, rash)` is a fact. **Who = ali.**
2. Backtrack to the first goal: the next match is `symptom(bea, fever)`, P = bea. Second goal: there is no fact `symptom(bea, rash)`, so this fails.
3. Backtrack again: the next match for the first goal is `symptom(cal, fever)`, P = cal. Second goal: `symptom(cal, rash)` is a fact. **Who = cal.**
4. No more matches for the first goal: the search ends.

Answers: **ali, then cal**.

**(b)** With the rule `has(P, measles) :- symptom(P, rash), symptom(P, fever).` the first goal finds the people with a rash in order: ali, then cal. Both have a fever, so the answers are again **ali, then cal**: the same answers in the same order. Bea is never tried at all, because she has no rash, so this order does less work (it checks two people rather than three). The **answers** of a logic program depend only on the facts and rules; the **order and efficiency** of the search depend on how the clauses and conditions are arranged.
:::

::: example d3 | A recommendation for a scenario
A hospital wants software that suggests possible diagnoses from a patient's symptoms, using rules supplied by consultants. Consultants will add new rules regularly. Discuss whether a logic or a procedural language would be more suitable, and make a recommendation. (Plan a 9-mark answer.)
--- solution
A strong answer applies each paradigm to **this** scenario and reaches a justified conclusion.

**Logic paradigm.** The consultants' knowledge is naturally expressed as **rules** ("a patient may have measles if they have a fever and a rash") and the patient's data as **facts**. The programmer does not write the search: Prolog's built-in **backtracking** finds every diagnosis that the rules support, and can explain which rules led to it. **New rules can be added** without changing existing code, which suits consultants adding rules regularly. However, the search can be **slow** with very many rules, the order of clauses affects efficiency, and fewer developers know Prolog, which may make maintenance harder.

**Procedural paradigm.** The diagnosis would be a long sequence of `if` statements written by programmers. Procedural languages are **familiar** and efficient, and are good for the parts of the system that are sequences of steps (reading records, displaying results). But every new rule means **changing and retesting the code**, the logic of the rules is buried among control statements, and it is easy to introduce errors when the rules interact.

**Recommendation.** Use a **logic** language (or a logic-based rules engine) for the diagnosis core, because the problem is fundamentally about rules and relationships, and the regular addition of rules by consultants favours a system where rules are data rather than code. The user interface and record handling could be written procedurally or in an object-oriented language, and the two parts connected. This conclusion weighs the logic paradigm's fit against its weaker performance and smaller developer pool, and judges the fit more important here because correctness and easy updating of medical rules matter most.
:::

::: stretch | The order of clauses in a recursive rule
Using the family facts in the lesson (Ada is the parent of Ben and Cara; Ben of Dev; Cara of Eli and Fay; Fay of Gus) and the rules

```prolog
ancestor(X, Y) :- parent(X, Y).
ancestor(X, Y) :- parent(X, Z), ancestor(Z, Y).
```

(a) Find the answers to `?- ancestor(A, gus).` in the order Prolog gives them, and explain why Ada appears before Cara even though Cara is the closer ancestor.

(b) A student rewrites the rules as

```prolog
ancestor(X, Y) :- ancestor(Z, Y), parent(X, Z).
ancestor(X, Y) :- parent(X, Y).
```

arguing that, logically, nothing has changed. Explain what happens when the same query is run, and what this shows about the claim that logic programs say only "what" and never "how".
--- solution
**(a)** The answers are **fay, ada, cara**.

- The first clause tries `parent(A, gus)`: the only match is `parent(fay, gus)`, giving **A = fay**.
- Backtracking into the second clause, Prolog tries `parent(A, Z)` against the facts **in order**, and for each it tries to prove `ancestor(Z, gus)`:
  - `parent(ada, ben)`: is Ben an ancestor of Gus? Ben's only child is Dev, who has no children, so no.
  - `parent(ada, cara)`: is Cara an ancestor of Gus? Yes (Cara is a parent of Fay, who is a parent of Gus). So **A = ada**.
  - `parent(ben, dev)`: Dev is not an ancestor of Gus. No.
  - `parent(cara, eli)`: Eli is not. No.
  - `parent(cara, fay)`: Fay is a parent of Gus. So **A = cara**.
  - `parent(fay, gus)`: Gus is not an ancestor of himself. No.

Ada comes before Cara because the search goes through the **facts in the order they are written**, and the fact `parent(ada, cara)` comes before `parent(cara, fay)`. The order of answers reflects the order of the program, not closeness in the family.

**(b)** Prolog never finds an answer: it recurses forever (SWI-Prolog stops it with a stack or infinite recursion error). To prove `ancestor(A, gus)` it first tries to prove `ancestor(Z, gus)` with a new variable Z, which uses the same clause again, needing `ancestor(Z2, gus)`, and so on, without ever reaching a fact. This is called **left recursion**.

Logically, the two programs are equivalent: as statements in logic they say the same thing. But Prolog's fixed search strategy (clauses top to bottom, conditions left to right, depth first) means the programmer must still think about **how** the search will run. The logic paradigm moves most of the "how" into the language, but not all of it: clause order affects the order of answers, efficiency and even termination.
:::

# Common mistakes
- **Saying "Python is a procedural language" as if that were the whole story.** Python is multi-paradigm. Use C or Pascal as the clear procedural example.
- **Putting object-oriented under declarative.** Object-oriented is **imperative**: objects hold state and methods change it.
- **Confusing procedural with "uses procedures".** Many paradigms have something like procedures. The defining features are a sequence of instructions, changing state, and the three control structures.
- **Describing a paradigm with only advantages.** Comparison and evaluation questions need disadvantages too, and the best answers tie both to the scenario.
- **Mixing up `while` and `do ... until`.** A `while` loop tests at the start and runs while the condition is true; a `do ... until` loop tests at the end and stops when the condition becomes true.
- **Getting byVal and byRef the wrong way round.** By value passes a copy (the original cannot change); by reference passes the address (the original can change).
- **Thinking a function is pure because it returns a value.** It must also depend only on its arguments and have no side effects. A function that reads a global or prints is impure.
- **Writing "functional programming uses functions".** So does everything. Say: pure functions without side effects, immutable data, recursion instead of loops, higher-order functions.
- **Thinking logic programs give answers in order of importance.** Prolog finds answers in the order its depth-first search meets them, which follows the order of the facts and rules.

# Exam technique
- **Define, then exemplify.** For any "what is meant by" question, give the definition and then a concrete example (a language, or a line of code).
- **Pair your comparisons.** "In procedural programming, repetition uses loops that change a counter, **whereas** in functional programming repetition uses recursion and no variable changes." One feature, both sides, one sentence.
- **Name the structure precisely.** Say "count-controlled iteration" or "condition-controlled iteration", not just "a loop".
- **Use the scenario.** In a "suggest a paradigm" question, every reason should mention something in the scenario (the rules, the many objects, the need for parallel processing, the team's skills).
- **In 9 and 12 mark questions, conclude.** Level 3 answers reach a supported judgement that weighs the points, not a list that stops.
- **When tracing pseudocode,** keep a table of every variable and update it line by line, noting which parameters are by value and which by reference before you start.

# Board notes
- **OCR H446 and H046.** Section 1.2.4 asks for the need for and characteristics of a variety of paradigms, and for procedural languages. You are not expected to write functional or logic programs, but you must describe and compare them. Procedural programming is assessed in practice throughout Paper 2 (section 2.2), using OCR's pseudocode conventions (`procedure`/`endprocedure`, `function`/`endfunction`, `byVal`, `byRef`, `global`, `for`/`next`, `while`/`endwhile`, `do`/`until`, `switch`/`case`).
- **AQA 7517** goes further on the functional paradigm: section 4.12 requires writing functional programs (in a language such as Haskell), with function application, partial application, composition, map, filter and fold, and lists as head and tail. A student who follows the functional section here and the OCaml snippets is well placed for that.
- **Edexcel** (9CP0) bases its programming on Python and treats paradigms more lightly.
- **Beyond A level.** Cambridge's first-year *Foundations of Computer Science* is taught in OCaml, a functional language; logic programming and Prolog appear later in the Tripos. MIT's 6.1010 and Berkeley's CS 61A (whose textbook is *Composing Programs*) mix procedural, functional and object-oriented styles in Python.

# Connections
- **Translators and compilation** (this unit): procedural languages compile to efficient machine code because they mirror the processor's model of state and jumps.
- **Assembly language and the LMC** (next lesson): the lowest-level imperative programming, where state is the accumulator and memory, and iteration is a branch backwards.
- **Object-oriented languages** (later in 1.2.4): classes, objects, inheritance, encapsulation and polymorphism in full.
- **Databases and SQL** (1.3.2): the most common declarative language you will use.
- **Recursion and computational thinking** (2.1 and 2.2): recursion, decomposition and abstraction, all central to the functional paradigm.
- **Artificial intelligence** (1.5 and 2.1): expert systems and knowledge bases are the classic home of logic programming.

# Summary
- A **programming paradigm** is a style of programming that determines how programs are structured and how computation is expressed. Different problems suit different paradigms, so a variety is needed.
- **Imperative** paradigms (procedural, object-oriented) say **how**, with commands that change **state**. **Declarative** paradigms (functional, logic, and SQL) say **what** the result is.
- **Procedural** languages: a sequence of instructions; variables holding changing state; **sequence, selection and iteration**; programs decomposed into procedures and functions with parameters; local and global scope; data separate from code. Examples: C, Pascal.
- **Parameters** may be passed **by value** (a copy) or **by reference** (the address, so the original can change). **Local** variables exist only in their subroutine; **globals** everywhere.
- **Object-oriented**: classes and objects bundle attributes with methods; encapsulation, inheritance, polymorphism.
- **Functional**: **pure** functions with **no side effects** (referential transparency), **immutable** data, **recursion** instead of loops, **higher-order** functions (map, filter, fold). Examples: Haskell, OCaml.
- **Logic**: **facts**, **rules** and **queries**; the language finds answers by matching and **backtracking**. Example: Prolog.
- The hardest idea, two ways: a procedural program is understood by following **state through time**; a functional program by **substituting equals for equals**.

# Sources
- OCR, A-level Computer Science specification H446, Component 01, section 1.2.4 *Types of programming language*, points (a) need for and characteristics of a variety of programming paradigms and (b) procedural languages; and section 2.2 with the OCR pseudocode guide in the specification's appendix.
- Physics and Maths Tutor, OCR Computer Science notes, *1.2.4 Types of Programming Language* (Advanced), for the summary of paradigms and procedural features.
- Craig 'n' Dave, OCR A-level Computer Science videos and free cheat sheet for 1.2.4 (programming paradigms; procedural languages).
- Isaac Computer Science (now Ada Computer Science), topic pages on programming paradigms and procedural programming.
- J. DeNero, *Composing Programs*, Chapter 1.6 (higher-order functions) and Chapter 2.4 (mutable data and side effects).
- Harvard CS50x 2024, Week 1 notes (C), for a procedural language in practice.
- E. W. Dijkstra, "Go To Statement Considered Harmful", *Communications of the ACM* 11(3), 1968; C. Böhm and G. Jacopini, "Flow diagrams, Turing machines and languages with only two formation rules", *Communications of the ACM* 9(5), 1966.
- All Python, OCaml and Prolog code in this lesson was run (Python 3.13, OCaml toplevel, SWI-Prolog) and the outputs shown are the ones produced.

# Retrieval
Q: What is a programming paradigm?
A: A style or approach to programming that determines how programs are structured and how computation is expressed.
Q: What is the difference between imperative and declarative programming?
A: Imperative programs give a sequence of commands that change the program's state (how); declarative programs describe what the result should be and leave the language to work out how.
Q: Name the two imperative and the two declarative paradigms in the OCR specification.
A: Imperative: procedural and object-oriented. Declarative: functional and logic.
Q: What are the three control structures of structured programming?
A: Sequence, selection and iteration.
Q: What is the difference between passing a parameter by value and by reference?
A: By value passes a copy, so the original cannot be changed; by reference passes the address, so changes inside the subroutine affect the original.
Q: What is a pure function?
A: One whose result depends only on its arguments and which has no side effects, so the same arguments always give the same result.
Q: What is a side effect?
A: Any effect of a subroutine beyond returning a value, such as changing a global variable or a by-reference parameter, printing, or writing a file.
Q: What are map, filter and fold?
A: Higher-order functions: map applies a function to every element of a list, filter keeps elements meeting a condition, fold combines all elements into one value.
Q: What are the three parts of a logic program and its use?
A: Facts and rules make up the program; a query asks a question, which the language answers by matching and backtracking.
Q: What is backtracking in Prolog?
A: When a goal fails or more answers are wanted, Prolog returns to its most recent choice point and tries the next matching clause.
Q: Give a clear example language for each paradigm.
A: Procedural: C or Pascal. Object-oriented: Java. Functional: Haskell or OCaml. Logic: Prolog.
Q: Which OCR loop always runs its body at least once?
A: The do ... until loop, because its condition is tested at the end.

# Questions
::: q mcq d1 id=par-01 sec=1
Which statement best describes why a computer scientist should know several programming paradigms?
- [ ] Every program must be written in at least two paradigms.
- [x] Different problems are best expressed in different ways, and most modern languages support several paradigms.
- [ ] Procedural programming is obsolete and has been replaced.
- [ ] Paradigms only matter for compiled languages.
- [ ] Each paradigm runs on a different kind of processor.
--- explanation
The choice of paradigm shapes how easily a problem can be solved, and languages such as Python, C# and Java support more than one. Procedural programming is far from obsolete, programs need only one paradigm, and paradigms are about how programs are written, not the processor or the type of translator.
:::

::: q mcq d1 id=par-02 sec=2
What is a programming paradigm?
- [ ] A particular programming language.
- [ ] A program that translates source code into machine code.
- [x] A style or approach to programming that determines how programs are structured and how computation is expressed.
- [ ] The set of reserved words in a language.
- [ ] A diagram showing the structure of a program.
--- explanation
A paradigm is a style, not a language: one language can support several paradigms. A translator is a compiler or interpreter; reserved words are part of a language's syntax; a structure diagram is a design tool.
:::

::: q mcq d2 id=par-03 sec=2
A team is writing an expert system in which specialists will regularly add new rules. Which paradigm is the most natural fit, and why?
- [ ] Procedural, because rules can be written as if statements.
- [ ] Functional, because pure functions run in parallel.
- [x] Logic, because knowledge can be stated as facts and rules, and the built-in search finds conclusions.
- [ ] Object-oriented, because every rule must be a class.
- [ ] Assembly language, because it is the fastest.
--- explanation
Rules and facts are exactly what logic programs are made of, and new rules can be added without rewriting the search. If statements can express rules but every change means editing control flow; parallelism is not the point here; rules do not need to be classes; assembly language would be slow to write and hard to maintain.
:::

::: q mcq d1 id=par-04 sec=3
Which pair are both declarative paradigms?
- [ ] Procedural and object-oriented
- [ ] Procedural and functional
- [x] Functional and logic
- [ ] Object-oriented and logic
- [ ] Object-oriented and functional
--- explanation
Functional and logic programs describe what the result is rather than giving state-changing commands. Procedural and object-oriented are both imperative, so any option containing one of them is wrong.
:::

::: q mcq d2 id=par-05 sec=3
Which of these is declarative?
- [ ] `for i = 1 to 10: total = total + i`
- [x] `SELECT name FROM Pupils WHERE year = 13;`
- [ ] `x = x + 1`
- [ ] `while not found: i = i + 1`
- [ ] `do guess = input() until guess == answer`
--- explanation
The SQL statement says which rows are wanted and leaves the database to decide how to find them. Every other option is a command that changes the value of a variable, which is imperative.
:::

::: q mcq d1 id=par-06 sec=4
Which is a characteristic of procedural languages?
- [ ] Programs are made of facts and rules.
- [ ] Variables can never change value once defined.
- [x] Programs are sequences of instructions that change the values of variables, organised into procedures and functions.
- [ ] Data and methods are always bundled into objects.
- [ ] The language searches for the answer itself.
--- explanation
Procedural programs execute instructions in order and hold state in variables that assignments change. Facts, rules and built-in search describe logic programming; unchangeable values describe functional programming; bundling data with methods describes object-oriented programming.
:::

::: q numeric d1 id=par-07 sec=4 answer=220 tol=0
In the lesson's `meanOfPasses` trace, with marks 34, 72, 58, 41, 90 and pass mark 50, what is the value of `total` when the loop ends?
--- explanation
Only 72, 58 and 90 reach 50: $72 + 58 + 90 =$ **220**. The function then returns $220 / 3 \approx 73.33$.
:::

::: q mcq d2 id=par-08 sec=5
In OCR pseudocode, how many times does the body of `for i = 0 to 9 ... next i` execute?
- [ ] 9
- [x] 10
- [ ] 11
- [ ] It depends on a condition tested each time.
- [ ] 0, because the condition is tested first.
--- explanation
OCR `for` loops include both ends, so i takes the values 0, 1, ..., 9: **10** times. 9 forgets that 0 is included; 11 adds one too many; the number of repetitions is fixed when the loop starts, so it is not condition-controlled.
:::

::: q numeric d2 id=par-09 sec=5 answer=5 tol=0
How many times does the body of this loop run?
```text
n = 37
while n > 1
    n = n DIV 2
endwhile
```
--- explanation
n takes the values 18, 9, 4, 2, 1, so the body runs **5** times; after the fifth, $n = 1$ and the condition $n > 1$ is false.
:::

::: q mcq d2 id=par-10 sec=5 kind=detail
Which statement about OCR's `do ... until` loop is correct?
- [ ] It tests its condition at the start and may run zero times.
- [ ] It repeats while the condition is true.
- [x] It tests its condition at the end, so the body always runs at least once, and it stops when the condition becomes true.
- [ ] It is a count-controlled loop.
- [ ] It must contain a `next` statement.
--- explanation
`do ... until` is condition-controlled and tests at the end, repeating **until** the condition is true. Testing at the start and repeating while true describe `while`; count-controlled loops and `next` belong to `for`.
:::

::: q mcq d2 id=par-11 sec=5 kind=detail
Who proved in 1966 that any algorithm can be written using only sequence, selection and iteration?
- [ ] Edsger Dijkstra
- [x] Corrado Böhm and Giuseppe Jacopini
- [ ] John von Neumann
- [ ] Alan Turing
- [ ] Alain Colmerauer
--- explanation
Böhm and Jacopini proved the structured programming theorem in 1966. Dijkstra wrote *Go To Statement Considered Harmful* (1968), arguing from it against `GOTO`; von Neumann is associated with the stored program; Turing with computability in general; Colmerauer created Prolog.
:::

::: q mcq d2 id=par-12 sec=6
After this code runs, what are the values of `a` and `b`?
```text
procedure change(byVal x, byRef y)
    x = x * 2
    y = y * 2
endprocedure
a = 3
b = 5
change(a, b)
```
- [ ] a = 6, b = 10
- [x] a = 3, b = 10
- [ ] a = 6, b = 5
- [ ] a = 3, b = 5
- [ ] a = 10, b = 6
--- explanation
`x` is a copy of `a`, so doubling it leaves `a` at 3. `y` is passed by reference, so doubling it doubles `b` to 10. The other options either treat both as one kind or swap the two.
:::

::: q mcq d2 id=par-13 sec=6 kind=detail
If OCR pseudocode does not state how a parameter is passed, how is it treated?
- [x] By value
- [ ] By reference
- [ ] As a global variable
- [ ] As a constant that cannot be read
- [ ] It is a syntax error
--- explanation
OCR's convention is that parameters are passed **by value** unless `byRef` is written. A parameter is never treated as a global, and leaving out the keyword is not an error.
:::

::: q mcq d2 id=par-14 sec=6
Which is the best reason to prefer local variables to global variables?
- [ ] Local variables are faster to type.
- [ ] Global variables cannot hold strings.
- [x] A local variable can be changed only inside its own subroutine, so bugs are easier to locate and subroutines can be reused without clashes.
- [ ] Local variables are kept after the program ends.
- [ ] Global variables can only be used in functions.
--- explanation
Restricting where a variable can be changed limits the spread of errors and lets subroutines be reused in other programs. Locals are discarded when their subroutine ends, not kept; globals can hold any type and can be used anywhere.
:::

::: q mcq d2 id=par-15 sec=7
Why is object-oriented programming classed as an imperative paradigm?
- [ ] Because it has no variables.
- [x] Because objects hold state in their attributes, and methods change that state with commands.
- [ ] Because it was invented before procedural programming.
- [ ] Because classes are written as facts and rules.
- [ ] Because methods must be pure functions.
--- explanation
Objects have attributes whose values change when methods run, and those methods are written as sequences of commands. OO came after procedural languages, does not use facts and rules, and does not require pure methods.
:::

::: q mcq d2 id=par-16 sec=8
Which function is pure?
- [ ] One that returns the current time.
- [ ] One that adds its argument to a global running total and returns the total.
- [x] One that returns the length of the list it is given.
- [ ] One that prints its argument and returns it.
- [ ] One that returns a random number between its two arguments.
--- explanation
The length of a list depends only on the list and computing it changes nothing. The time and random-number functions depend on hidden state; the running total changes a global; printing is a side effect.
:::

::: q numeric d2 id=par-17 sec=8 answer=16 tol=0
With `inc(x) = x + 1` and `dbl(x) = 2x`, and `compose(f, g)(x) = f(g(x))`, what is `compose(dbl, inc)(7)`?
--- explanation
`compose(dbl, inc)` applies `inc` first, then `dbl`: $\text{dbl}(\text{inc}(7)) = 2 \times 8 =$ **16**. (The other order gives $2 \times 7 + 1 = 15$.)
:::

::: q mcq d2 id=par-18 sec=8 kind=detail
What is the name of the property that a function call can always be replaced by its value without changing the program's meaning?
- [ ] Encapsulation
- [ ] Polymorphism
- [x] Referential transparency
- [ ] Backtracking
- [ ] Recursion
--- explanation
Referential transparency is the key property of pure functions. Encapsulation and polymorphism are object-oriented ideas; backtracking belongs to logic programming; recursion is a technique, not this property.
:::

::: q mcq d2 id=par-19 sec=8 kind=detail
Which higher-order function combines all the elements of a list into a single value, such as their sum?
- [ ] map
- [ ] filter
- [x] fold (also called reduce)
- [ ] compose
- [ ] append
--- explanation
fold (reduce) combines elements one at a time with a function and a starting value. map transforms each element and returns a list of the same length; filter keeps some elements; compose joins two functions; append joins lists.
:::

::: q numeric d2 id=par-20 sec=9 answer=4 tol=0
Using the lesson's family facts (Ada parent of Ben and Cara; Ben of Dev; Cara of Eli and Fay; Fay of Gus) and the rule `sibling(X, Y) :- parent(P, X), parent(P, Y), X \= Y.`, how many answers does `?- sibling(X, Y).` give?
--- explanation
The sibling pairs are Ben and Cara, and Eli and Fay. Each pair is found in both orders, (ben, cara), (cara, ben), (eli, fay), (fay, eli), giving **4** answers. The condition `X \= Y` removes pairs like (ben, ben).
:::

::: q mcq d2 id=par-21 sec=9 kind=detail
In Prolog, what does `:-` mean in a rule?
- [ ] and
- [ ] or
- [x] if
- [ ] not
- [ ] is assigned
--- explanation
`head :- body` reads "head is true **if** body is true". The comma means "and" (and the semicolon "or"); `\+` is negation; Prolog has no assignment, and `is` evaluates arithmetic.
:::

::: q mcq d3 id=par-22 sec=9
Using the family facts and the two-clause `ancestor` rule from the lesson, in what order does `?- ancestor(A, gus).` give its answers?
- [ ] cara, fay, ada
- [ ] ada, cara, fay
- [x] fay, ada, cara
- [ ] fay, cara, ada
- [ ] fay only
--- explanation
The first clause finds the parent, fay. The second clause then tries the parent facts in order: `parent(ada, cara)` comes before `parent(cara, fay)`, so ada is found before cara. Ordering by closeness (fay, cara, ada) is the tempting wrong answer: Prolog orders by the program, not by the family.
:::

::: q mcq d2 id=par-23 sec=10
In the lesson's four versions of "sum the squares of the even numbers", which statement is true?
- [ ] The functional version changes the value of a total at each step.
- [ ] The object-oriented version uses no assignment.
- [x] The procedural and object-oriented versions both update a total variable inside a loop.
- [ ] The logic version uses a count-controlled loop.
- [ ] All four give different answers for [1, 2, 3, 4, 5, 6].
--- explanation
Both imperative versions loop and update `total`; the OO version simply puts that code in a method. The functional version filters, maps and folds without changing any variable; the logic version uses recursive clauses, not loops; all four give 56.
:::

::: q mcq d2 id=par-24 sec=11
A company is writing software to process millions of independent sensor readings in parallel across many cores, and needs results that are easy to test and reproduce. Which paradigm is most suitable?
- [ ] Logic, because it searches for answers.
- [x] Functional, because pure functions share no changeable state, so work can be split across cores safely and tested easily.
- [ ] Procedural with global variables, because every core can see them.
- [ ] Object-oriented, because inheritance makes programs parallel.
- [ ] Assembly language, because it is low level.
--- explanation
No shared state means no two cores can interfere, and pure functions always give the same output for the same input. Global variables shared between cores are a source of errors; inheritance has nothing to do with parallelism; logic search is not suited to bulk numerical processing.
:::

::: q mcq d1 id=par-25 sec=12
A question asks you to "compare" the procedural and functional paradigms. Which approach earns most credit?
- [ ] Describe procedural programming fully, then describe functional programming fully.
- [x] Make paired points, each contrasting the same feature in both, for example how repetition is done or whether state changes.
- [ ] List as many languages as possible for each.
- [ ] Explain only the advantages of the functional paradigm.
- [ ] Write the same program in both and give no explanation.
--- explanation
A comparison needs contrasting points on the same feature. Two separate descriptions leave the examiner to do the comparing; lists of languages and one-sided advantages do not compare.
:::

::: q written d2 id=par-26 sec=4 marks=4
Describe **four** characteristics of procedural programming languages.
--- markscheme
- B1 A program is a sequence of instructions executed in order (step by step).
- B1 Uses the control structures sequence, selection and iteration.
- B1 Code is broken into subroutines (procedures and functions), which can take parameters and (for functions) return values.
- B1 Variables hold the program's state, and their values are changed by assignment.
- B1 Variables have local or global scope.
- B1 Data is held separately from the subroutines that process it (in variables and data structures).
- (Max 4.)
--- model
In a procedural language a program is a sequence of instructions that are executed one after another. It is built using the three control structures sequence, selection and iteration. The code is broken down into procedures and functions, which can be called with parameters and, in the case of functions, return a value. Data is held in variables whose values are changed by assignment statements as the program runs, and these variables can be local to a subroutine or global to the whole program.
--- explanation
Each sentence carries one distinct characteristic. "It uses procedures" alone is too vague for a mark; say what they are or do.
:::

::: q written d3 id=par-27 sec=8 marks=6
Compare the procedural and functional paradigms. In your answer refer to state, repetition, and the effect on testing and parallel processing.
--- markscheme
- B1 Procedural programs change the program's state through assignment to variables; functional programs have no changeable state (immutable data).
- B1 Procedural functions may have side effects (for example changing globals); functional programs use pure functions with no side effects.
- B1 Procedural repetition uses loops (iteration) with changing counters; functional repetition uses recursion (and higher-order functions such as map and fold).
- B1 Pure functions always give the same output for the same input (referential transparency), so they are easier to test and reason about.
- B1 With no shared changeable state, functional code can be run in parallel safely; procedural code with shared state needs care to avoid interference.
- B1 A valid point in favour of procedural: closer to how the processor works, often more efficient or familiar, natural for step-by-step tasks and input/output.
--- model
In the procedural paradigm a program changes its state by assigning new values to variables, whereas in the functional paradigm data is immutable and nothing is ever changed. Procedural subroutines can have side effects, such as altering a global variable, whereas functional programs are built from pure functions whose only effect is to return a value. Repetition in a procedural program uses loops whose counters change each time, whereas functional programs repeat by recursion or by higher-order functions such as map and fold. Because a pure function always returns the same result for the same arguments, functional code is easier to test and to reason about, and because there is no shared changeable state it can be split across several cores without one part interfering with another. On the other hand, procedural programming is closer to the way the processor actually works, is often more efficient and familiar to programmers, and is natural for tasks that really are sequences of steps or involve a lot of input and output.
--- explanation
The model makes paired points with "whereas", covering each feature the question names, and gives a point for each side.
:::

::: q written d3 id=par-28 sec=11 marks=9
A games company is choosing a paradigm for a new adventure game with many kinds of character, each with its own position, health and behaviour. Some characters' decisions follow sets of rules ("attack if the player is near and health is above half"). Evaluate the suitability of the object-oriented, procedural and logic paradigms for this game, and recommend an approach.
--- markscheme
- Level 3 (7 to 9 marks): thorough knowledge of all three paradigms, applied consistently to the game (characters, state, rules); weighs strengths and weaknesses; reaches a well-supported recommendation, which may combine paradigms.
- Level 2 (4 to 6 marks): sound knowledge of at least two paradigms with some application to the game; some evaluation; a recommendation with limited justification.
- Level 1 (1 to 3 marks): basic points about paradigms, largely generic; little or no application; recommendation absent or unsupported.
- Indicative content: OO: each kind of character as a class with attributes (position, health) and methods (move, attack); inheritance for shared behaviour (a base Character class); polymorphism so each type responds to the same call in its own way; encapsulation protects health from invalid changes; widely used for games, many developers know it.
- Procedural: simple, efficient, close to hardware; good for the main game loop; but with many characters, shared and global state becomes hard to manage and code is harder to reuse.
- Logic: character decision rules could be stated as facts and rules and the search finds an action; easy to add rules; but slow for real-time games, unsuited to graphics and input, few developers know it.
- Recommendation: OO for the structure of the game; decision rules perhaps in a rules engine or as data; justified by the many similar objects with their own state.
--- model
The game contains many characters of a few kinds, each with its own state, which suits the object-oriented paradigm well. Each kind of character could be a class with attributes such as position and health and methods such as move and attack. A base Character class could hold what all characters share, with subclasses inheriting from it, and polymorphism would let the game call the same method, such as takeTurn, on every character while each type behaves in its own way. Encapsulation would stop other code from setting a character's health to an invalid value. Object-oriented languages such as C# and C++ are widely used for games, so developers and libraries are easy to find.

A procedural approach would be simple and efficient, and the main game loop is naturally a sequence of steps. However, with many characters the program would rely on large shared data structures and possibly global variables, which any part of the code could change, making bugs hard to find. Adding a new type of character would mean editing many procedures rather than adding one class.

The logic paradigm fits the characters' decision rules: "attack if the player is near and health is above half" is naturally a rule, and new rules could be added without changing the search. But Prolog's search can be slow, which matters in a real-time game, and it is poorly suited to graphics, input and the rest of the game, and few games programmers know it.

I recommend the object-oriented paradigm for the game as a whole, because the problem is dominated by many interacting objects with their own state, which is exactly what classes, inheritance and encapsulation handle. The decision rules could be stored as data and evaluated by a small rules component inside the OO program, gaining the ease of adding rules without the performance cost of a full logic language.
--- explanation
Levels-marked answers reward application and judgement. Every paragraph of the model refers to the game, and the conclusion weighs the paradigms instead of listing them.
:::
