---
id: cam1.object-oriented-programming-java.exceptions
title: Exceptions
version: 1
updated: 2026-12-28
minutes: 120
---
# Objectives
- Classify errors (compile-time, run-time, logic; recoverable and unrecoverable) and explain precisely why return codes and deferred error state are weak ways to report them.
- Trace the control flow of `throw`, `try`, `catch` and `finally` through several method calls, including stack unwinding, the order in which handlers are tried, and what happens to a pending `return`.
- Use `try`-with-resources correctly: what it expands to, the order in which resources are closed, and how suppressed exceptions are recorded.
- State the rules of Java's checked exceptions exactly: which classes are checked, the "catch or declare" rule, unreachable handlers, multi-catch, and the overriding rule.
- Design custom exceptions with useful state, choose between checked and unchecked, chain causes, translate exceptions at layer boundaries, and recognise the standard misuses.
- Use assertions for internal invariants and postconditions, know that they are off by default, and explain why public preconditions are checked with exceptions instead.

# Prerequisites
- Classes, objects, constructors and inheritance in Java, including overriding and the `@Override` annotation (earlier lessons in this course).
- Interfaces, including functional interfaces and lambdas, and generics with bounded type parameters (the lessons on interfaces and on generics and collections).
- The call stack: each method call pushes a frame holding its parameters and local variables (the lecture on pointers, references and memory).
- Exceptions and `option` types in OCaml, from Foundations of Computer Science, are useful for comparison but not essential.

# Why error handling matters
Every interesting program meets situations its author would rather not think about. The file the user named does not exist. The network goes away halfway through a download. Someone types "twelve" into a box that expects a number. A list that "can never be empty" turns out to be empty because of a bug three classes away. A program's quality is decided as much by what it does in these moments as by what it does when all is well: a payroll system that silently writes a half-finished file is worse than one that stops and says why.

Error handling therefore has three jobs, and it is worth keeping them separate in your mind from the start.

1. **Detection.** Some piece of code notices that it cannot do what it was asked. `Integer.parseInt("12x")` notices that `x` is not a digit.
2. **Reporting.** That code tells someone. The important question is *who*: the code that detects a problem is often the code least able to decide what to do about it. `parseInt` has no idea whether its caller is a calculator (which should show an error message), a configuration loader (which should use a default) or a test (which should fail).
3. **Recovery.** Some code, usually further up the chain of calls, decides what to do: retry, ask the user again, fall back to a default, or give up cleanly, releasing whatever it was holding.

Exceptions are a language mechanism for the second job. They let the detecting code hand the problem, as an object, to whichever caller has said it is prepared to deal with that kind of problem, skipping all the code in between. Java adds a fourth idea that most languages do not have: **checked exceptions**, where the compiler insists that certain kinds of failure are either handled or explicitly passed on, so that they cannot be forgotten.

In the Cambridge Part IA Object-Oriented Programming course, this is the lecture "Error Handling": types of errors, the limitations of return values, deferred error handling, exceptions, custom exceptions, checked and unchecked exceptions, the misuse of exceptions, and assertions. Error handling also appears inside other topics, because a well-designed class says how it fails: the `Iterator` contract throws `NoSuchElementException`, an immutable list throws `UnsupportedOperationException`, and resources such as files are closed with `try`-with-resources. Tripos questions typically ask you to trace a fragment with `try`, `catch` and `finally`, to explain the checked and unchecked distinction and argue for or against it, to design an exception class for a given API, or to criticise code that misuses exceptions.

You have met the idea before. In OCaml, `List.assoc 3 [(1, "a")]` raises the exception `Not_found`, and you can declare and handle your own:

```ocaml
# exception Negative of int;;
exception Negative of int
# let safe_sqrt x = if x < 0 then raise (Negative x) else int_of_float (sqrt (float_of_int x));;
val safe_sqrt : int -> int = <fun>
# safe_sqrt 49;;
- : int = 7
# let describe x = try string_of_int (safe_sqrt x) with Negative n -> "negative " ^ string_of_int n;;
val describe : int -> string = <fun>
# describe (-4);;
- : string = "negative -4"
```

Notice the type: `safe_sqrt : int -> int`. Nothing in it says the function can raise `Negative`. Java's checked exceptions put that information into the method's signature, and much of this lesson is about the consequences of doing so.

Pause and predict: `Integer.parseInt` is a library method that cannot know what its caller wants to do with bad input. List three different things it could do when given `"12x"`, and for each, say what could go wrong for the caller.

# Kinds of error and the limits of return values
## Three kinds of error
It helps to sort errors by **when they are found**.

- **Compile-time errors** are found by the compiler before the program runs: type errors, missing semicolons, calling a method that does not exist, and (in Java) failing to handle a checked exception. These are the cheapest errors, because no user ever sees them. A large part of the design of Java's type system, generics and checked exceptions is an effort to move errors into this category.
- **Run-time errors** happen while the program runs: dividing an integer by zero, indexing past the end of an array, following a `null` reference, running out of memory, a missing file. Some are caused by the outside world (the file really is missing) and some by bugs (the index really is wrong).
- **Logic errors** produce wrong answers without any error at all: an off-by-one loop, a wrong formula. No mechanism in the language can detect these directly; tests and assertions are your defence.

A second, equally useful distinction is between **errors the program should expect and recover from** and **errors that indicate a bug**. A missing file, a malformed line in a user's input or a full disk are part of normal life: a good program anticipates them. An index of $-1$ or a `null` where an object was promised means the program itself is wrong, and the right response is usually to stop loudly, close to the bug, so that it gets fixed. Java's checked and unchecked exceptions map onto exactly this distinction, as you will see in the section on checked exceptions.

## Reporting errors through return values
Before exceptions, the standard way to report failure was a special return value. C's `fopen` returns `NULL` if it cannot open a file, `getchar` returns `EOF` (a negative number) at the end of input, and many functions return `-1` for "error". In Java you could write:

```java
// Returns a / b, or -1 if b is zero.
static double divide(double a, double b) {
    if (b == 0.0) return -1;
    return a / b;
}
```

This style has four serious problems, and the Cambridge course lists them all.

1. **The caller can ignore it.** Nothing forces `double r = divide(x, y);` to be followed by a check. The program carries on with $-1$ as if it were a real answer, and the failure surfaces later, somewhere unrelated.
2. **The special value may be a legal answer.** `divide(1, -1)` really is $-1$. When every value of the return type can be a genuine result, there is no value left to mean "error". (Integer `parseInt` has the same problem: every `int` can be the result of parsing some string.)
3. **The caller must remember what each code means.** Is failure `-1`, `0`, `null` or `false`? Different functions in the same library choose differently, and the code that checks is full of magic numbers.
4. **Error handling is tangled with the real logic.** Every call is followed by an `if`, so the normal path of the program is buried. Here is the shape of careful C code that opens a file, reads from it and closes it:

```c
FILE *f = fopen("data.txt", "r");
if (f == NULL) { /* report and give up */ }
if (fread(buf, 1, n, f) < n) {
    if (ferror(f)) { fclose(f); /* report and give up */ }
}
if (fclose(f) != 0) { /* report */ }
```

Three lines of work, and most of the text is about failure. Worse, the cleanup (`fclose`) has to be repeated on every path out.

A fifth problem is about **distance**. Suppose `main` calls `loadConfig`, which calls `readLine`, which calls `parseInt`. If `parseInt` fails, the only code that can decide what to do may be `main` (show a message). With return codes, *every* intermediate method must check the result of the one below and pass a failure code up. Forget once, and the error is lost.

## Deferred error handling
A variation is to record the error in some state and let the caller check it later. C sets the global variable `errno`; C++ streams set a flag that you test with `file.good()`; IEEE floating point produces `NaN` (and Java's `10.0 / 0` is `Infinity` and `0.0 / 0.0` is `NaN`, with no error at all). This is called **deferred error handling**. It lets you write several operations in a row and check once at the end, which is tidier, but it has the same weaknesses: the check can be forgotten, it is not clear which operation failed, and the program may do a lot of pointless work in an error state before anyone notices.

## Types that make failure visible
There is one honest way to use return values, and you know it from OCaml: make failure part of the **type**. `safe_div : int -> int -> int option` returns `Some 3` for `safe_div 7 2` and `None` for `safe_div 7 0`. The caller cannot use the result as an `int` without a `match`, so it cannot forget the failure case. Java has `Optional<T>` for the same purpose, used by library methods such as `Stream.findFirst()`. An `Optional` is the right tool when "no answer" is an ordinary, expected outcome (looking up a key that may be absent); it is a poor tool when you need to say *why* something failed, or when the failure must travel up through several layers of calls. That is the job of exceptions.

Pause and predict: what is the result of `Integer.parseInt("12x")`, given that every `int` could be a genuine answer? (It cannot return a special value. It must do something else.)

# Throwing, catching and propagation
## An exception is an object
An **exception** is an event that interrupts the normal flow of a program, and in Java it is represented by an **object** of a class that extends `Throwable`. Because it is an object, it can carry information: a message, the **stack trace** (the chain of method calls that were active when it was created), a **cause** (another exception that led to this one), and any extra fields you add yourself.

You **throw** an exception with the `throw` statement, giving it an object, usually created on the spot:

```java
static double divide(double a, double b) {
    if (b == 0.0) throw new IllegalArgumentException("divisor is zero");
    return a / b;
}
```

`throw` is like `return` in that it leaves the method immediately, but it does not return to the caller's next statement. Instead the virtual machine looks for a **handler**.

## try and catch
A handler is a `catch` clause attached to a `try` block:

```java
try {
    double r = divide(x, y);
    System.out.println("result " + r);
} catch (IllegalArgumentException e) {
    System.out.println("could not divide: " + e.getMessage());
}
System.out.println("carry on");
```

The rules are these.

1. Statements in the `try` block run in order. If none throws, every `catch` is skipped, and execution continues after the whole statement.
2. If a statement throws, the **rest of the `try` block is skipped**. Here, if `divide` throws, "result" is never printed.
3. The `catch` clauses are examined **in order, top to bottom**. The first whose parameter type is the class of the exception, or a superclass of it, is chosen. Its parameter `e` refers to the exception object, and its block runs.
4. After the handler finishes, execution continues **after the whole `try` statement** ("carry on"), not back inside the `try` block. Java's exceptions are not resumable: the code that threw never gets control back.
5. If no clause matches, the exception continues outwards, as if the `try` statement itself had thrown it.

## Propagation and stack unwinding
If a method does not catch an exception, the method ends abruptly and the exception arrives in its caller, at the point of the call. The search for a handler then continues in the caller, then in the caller's caller, and so on down the call stack. Each method that ends this way has its stack frame discarded, together with its local variables. This is called **stack unwinding**. If the exception reaches the bottom of the stack (`main`, or the start of a thread) without being caught, the thread dies and the default handler prints the exception and its stack trace.

Here is a small program, run on OpenJDK 21, that shows all of this.

```java
static void c(int n) {
    System.out.println("c start");
    if (n < 0) throw new IllegalArgumentException("negative: " + n);
    System.out.println("c end");
}
static void b(int n) {
    try { System.out.println("b start"); c(n); System.out.println("b after c"); }
    finally { System.out.println("b finally"); }
    System.out.println("b end");
}
static void a(int n) {
    try { b(n); System.out.println("a after b"); }
    catch (IllegalArgumentException e) { System.out.println("a caught " + e.getMessage()); }
    System.out.println("a end");
}
```

`a(-3)` prints `b start`, `c start`, `b finally`, `a caught negative: -3`, `a end`. `a(2)` prints `b start`, `c start`, `c end`, `b after c`, `b finally`, `b end`, `a after b`, `a end`. (`finally` is explained in the next section: it runs however the `try` block ends.)

::: viz steps | Stack unwinding for a(-3). At each step, predict which frames are still on the stack and which line prints next. Notice that b has no catch clause, so it cannot stop the exception, but its finally block still runs on the way out; and notice that "b end" and "a after b" are never printed.
**Step 1. The calls.** `main` calls `a(-3)`, which enters its `try` block and calls `b(-3)`. `b` enters its `try` block, prints **b start**, and calls `c(-3)`. The stack, from the bottom: `main`, `a`, `b`, `c`.
--- step
**Step 2. The throw.** `c` prints **c start**. The test `n < 0` is true, so `c` creates an `IllegalArgumentException` with message `"negative: -3"` and throws it. "c end" is skipped. `c` has no `try`, so its frame is discarded. Stack: `main`, `a`, `b`.
--- step
**Step 3. Inside b.** The exception arrives at the call `c(n)` inside `b`'s `try` block. The rest of that block ("b after c") is skipped. `b`'s `try` has no `catch` clauses, only a `finally`, so no handler is found here, but the `finally` block runs: it prints **b finally**.
--- step
**Step 4. Leaving b.** When the `finally` block ends normally, the exception carries on. "b end" is skipped, and `b`'s frame is discarded. Stack: `main`, `a`.
--- step
**Step 5. Caught in a.** The exception arrives at the call `b(n)` in `a`'s `try` block; "a after b" is skipped. The catch clause for `IllegalArgumentException` matches, so it runs and prints **a caught negative: -3**.
--- step
**Step 6. Normal flow resumes.** After the handler, execution continues after `a`'s whole `try` statement, which prints **a end**, and `a` returns normally to `main`. The exception object is now garbage.
:::

The key idea, worth saying twice in different words: **an exception travels from the code that detects a problem to the nearest code that has declared it can deal with that kind of problem, passing silently through everything in between.** The methods in between need no error-checking code at all. Compare the five-layer return-code chain in the previous section, where every layer had to check and pass on. With exceptions, the "passing on" is automatic and cannot be forgotten.

## Several handlers, and their order
A `try` may have several `catch` clauses. Since the first matching clause wins, a clause for a subclass must come **before** a clause for its superclass. If you put them the other way round, the subclass clause can never run, and Java treats that as a compile-time error:

```java
try { new FileReader("x.txt"); }
catch (IOException e) { }
catch (FileNotFoundException e) { }
// error: exception FileNotFoundException has already been caught
```

(`FileNotFoundException` extends `IOException`.) The same error appears for `catch (Exception e)` followed by `catch (RuntimeException e)`.

## Multi-catch
Since Java 7, one clause can handle several unrelated exception types, separated by `|`:

```java
catch (IllegalArgumentException | InsufficientFundsException e) { log(e); }
```

The alternatives must not be related by subclassing: `catch (FileNotFoundException | IOException e)` fails with `Alternatives in a multi-catch statement cannot be related by subclassing`, because the first alternative adds nothing. The parameter of a multi-catch clause is implicitly `final`; assigning to it gives `multi-catch parameter e may not be assigned`. (The parameter of an ordinary single-type catch may be assigned, although doing so is rarely a good idea.)

## Rethrowing
A handler can do some work and then throw the same exception again with `throw e;`, or throw a different one. Rethrowing is common when a method wants to log or clean up but cannot genuinely recover. Since Java 7 the compiler is clever about this: in

```java
void m() throws IOException {
    try { new FileReader("x"); }
    catch (Exception e) { throw e; }
}
```

the compiler knows that the only checked exception the `try` block can throw is a `FileNotFoundException`, so rethrowing `e` (declared as `Exception`) needs only `throws IOException`. This is called **precise rethrow**, and it compiles without error.

## Reading a stack trace
When an exception escapes `main`, Java prints its class, its message, and one line per stack frame, innermost first, followed by `Caused by:` sections for any chained causes. Read it from the top: the first line tells you what happened, the first frame in *your* code tells you where to look. Since Java 14 (and by default since Java 15), a `NullPointerException` has a "helpful" message. On OpenJDK 21, unboxing a null `Integer` called `count` gives `Cannot invoke "java.lang.Integer.intValue()" because "count" is null` (the variable name appears when the class is compiled with `-g`, otherwise you see `"<local1>"`). The standard run-time exceptions are worth recognising on sight:

| Code | Exception and message (OpenJDK 21) |
|---|---|
| `Integer.parseInt("12x")` | `NumberFormatException: For input string: "12x"` |
| `int[] arr = new int[3]; arr[3] = 1;` | `ArrayIndexOutOfBoundsException: Index 3 out of bounds for length 3` |
| `System.out.println(10 / 0)` | `ArithmeticException: / by zero` |
| `(Integer) (Object) "s"` | `ClassCastException: class java.lang.String cannot be cast to class java.lang.Integer` |
| `new ArrayList<Integer>().iterator().next()` | `NoSuchElementException` |
| `List.of(1).add(2)` | `UnsupportedOperationException` |
| infinite recursion | `StackOverflowError` |

Note the asymmetry with floating point: `10 / 0` throws, but `10.0 / 0` is `Infinity` and `0.0 / 0.0` is `NaN`, with no exception. Integer division by zero has no sensible answer; IEEE floating point chose deferred error values instead.

# finally and try-with-resources
## The finally clause
A `try` statement may end with a `finally` block, which runs **however the `try` block (and any handler) is left**: by falling off the end, by `return`, by `break` or `continue`, or by an exception, caught or not. Its purpose is cleanup that must happen on every path: closing a file, releasing a lock, restoring a setting.

```java
BufferedReader br = new BufferedReader(new FileReader(path));
try {
    return br.readLine();
} finally {
    br.close();
}
```

Whether `readLine` returns a line or throws an `IOException`, `close()` runs. The only ways to skip a `finally` block are to stop the virtual machine (for instance `System.exit(0)` inside the `try`, which on OpenJDK 21 prints "in try" and never "finally") or for the thread to be killed or the machine to fail.

## finally and return
The subtle part is what happens when the `try` block is already leaving with a value or an exception and the `finally` block runs. Java's rule is simple once stated: **the `try` block's outcome (a value to return, or an exception to throw) is decided first and remembered; then `finally` runs; if `finally` completes normally, the remembered outcome proceeds; if `finally` itself returns or throws, that new outcome replaces the remembered one.**

Run on OpenJDK 21:

```java
static int f1() { try { return 1; } finally { return 2; } }           // returns 2
static int f2() { int x = 1; try { return x; } finally { x = 2; } }   // returns 1
static int f3() { int[] a = {1}; try { return a[0]; } finally { a[0] = 5; } }  // returns 1
static int f4() { try { throw new RuntimeException("lost"); } finally { return 3; } }  // returns 3
```

- `f1` returns 2: the `return 1` is remembered, but the `finally` block's own `return 2` replaces it.
- `f2` returns 1: `return x` evaluates `x` (giving 1) and remembers the **value**. Changing the variable afterwards does not change the remembered value.
- `f3` returns 1 for the same reason: `a[0]` was evaluated before `finally` ran. (If the method returned the array `a` itself, the caller would see the change, because the remembered value is a reference to the same array.)
- `f4` returns 3, and the exception vanishes without trace. This is why `return` inside `finally` is dangerous; `javac -Xlint` warns `finally clause cannot complete normally`. Never return from a `finally` block.

The second way to see this rule is to imagine the compiler's translation. `try { return e; } finally { F }` behaves like:

```java
int tmp = e;      // the outcome is decided
F                 // cleanup runs
return tmp;       // the remembered outcome proceeds, unless F returned or threw
```

Pause and predict: `int g() { int x = 10; try { x++; return x * 2; } finally { x = 100; } }`. What does `g()` return? (The remembered value is computed when the `return` runs, so the answer is 22.)

## try-with-resources
Writing `finally { br.close(); }` correctly is harder than it looks. If the reader's constructor throws, `br` was never assigned, so the `finally` must not close it. If both the body and `close()` throw, the second exception replaces the first, and the original cause of the failure is lost. With two resources the code becomes a nest of `try` blocks. Java 7 added **`try`-with-resources** to do this right once and for all:

```java
try (BufferedReader br = new BufferedReader(new FileReader(path))) {
    return br.readLine();
}
```

The rules:

1. Each resource is declared in the parentheses, separated by semicolons. A resource's class must implement `AutoCloseable` (whose only method is `void close() throws Exception`) or its subinterface `Closeable` (whose `close` throws `IOException`).
2. Resources are opened left to right, and **closed automatically in the reverse order**, as soon as the body ends, by any route. Reverse order matters: a later resource may depend on an earlier one (a reader built on a stream), so it must be closed first.
3. A resource that failed to open is not closed (it does not exist), but the resources opened before it are.
4. If the body throws an exception and then a `close()` also throws, the exception from `close()` is **suppressed**: it is attached to the body's exception, which is the one that propagates. You can retrieve it with `getSuppressed()`. The original cause is never lost.
5. If the body succeeds but a `close()` throws, that exception propagates normally.
6. Any `catch` and `finally` clauses on a `try`-with-resources statement run **after** the resources have been closed.
7. The implicit `close()` call counts for checked-exception purposes. `try (Reader r = new StringReader("a")) { r.read(); }` without a handler gives two errors, one for `read()` and one marked `exception thrown from implicit call to close() on resource variable 'r'`.

::: viz steps | Try-with-resources with two resources whose close() methods both throw. Before each step, predict the next line of output, and notice in step 5 which exception wins and where the other two went.
**The code.** `R` is an `AutoCloseable` that prints "open" in its constructor and "close" in `close()`, and here every `close()` throws `IllegalStateException("close <name> failed")`.
`try (R x = new R("x", true); R y = new R("y", true)) { System.out.println("body"); throw new RuntimeException("body failed"); } catch (RuntimeException e) { ... print e and its suppressed exceptions ... } finally { System.out.println("finally"); }`
--- step
**Step 1. Open, left to right.** The output is **open x**, then **open y**.
--- step
**Step 2. The body.** It prints **body** and throws `RuntimeException("body failed")`. This is now the primary exception.
--- step
**Step 3. Close, right to left.** `y` is closed first: **close y**, and its `close()` throws. Since an exception is already propagating, the new one is added to the primary exception's suppressed list rather than replacing it.
--- step
**Step 4. Close x.** **close x**, and that `close()` throws too: suppressed again. Both resources have been closed even though every close failed.
--- step
**Step 5. The catch runs, after closing.** The handler receives the primary exception: **caught body failed**, with suppressed exceptions **close y failed** and **close x failed**, in that order. Then the `finally` block prints **finally**. Had the body succeeded, "close y failed" would have been the propagating exception, with "close x failed" suppressed inside it.
:::

That trace was produced by running the code on OpenJDK 21; the second variant (body succeeds, only `y`'s close fails) prints `open x`, `open y`, `body ok`, `close y`, `close x`, then `caught close y failed` with 0 suppressed exceptions.

# Checked and unchecked exceptions
## The hierarchy
Every exception class descends from `java.lang.Throwable`, which has two direct subclasses.

- **`Error`**: serious problems in the virtual machine or environment, outside the program's control and not normally caught: `OutOfMemoryError`, `StackOverflowError`, and `AssertionError` (thrown by a failed `assert`).
- **`Exception`**: conditions a program might reasonably want to catch. One of its subclasses is special: **`RuntimeException`**, the root of the exceptions that usually signal programming errors: `NullPointerException`, `IllegalArgumentException` (and its subclass `NumberFormatException`), `IllegalStateException`, `IndexOutOfBoundsException`, `ArithmeticException`, `ClassCastException`, `UnsupportedOperationException`, `ConcurrentModificationException`, `NoSuchElementException`.

The other subclasses of `Exception`, such as `IOException` (with `FileNotFoundException` below it), `InterruptedException` and `java.sql.SQLException`, are the ordinary **checked** exceptions.

::: viz svg | The Throwable hierarchy. Solid boxes are checked; dashed boxes are unchecked. Trace upwards from FileNotFoundException and from NumberFormatException: the first reaches Exception without passing RuntimeException, so it is checked; the second passes through RuntimeException, so it is not. Notice also that UncheckedIOException wraps an IOException but sits under RuntimeException.
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12">
  <rect x="220" y="10" width="120" height="28" rx="5" fill="none" stroke="currentColor"/>
  <text x="280" y="29" text-anchor="middle" fill="currentColor">Throwable</text>
  <rect x="70" y="80" width="120" height="28" rx="5" fill="none" stroke="currentColor" stroke-dasharray="5,4"/>
  <text x="130" y="99" text-anchor="middle" fill="currentColor">Error</text>
  <rect x="370" y="80" width="120" height="28" rx="5" fill="none" stroke="currentColor"/>
  <text x="430" y="99" text-anchor="middle" fill="currentColor">Exception</text>
  <line x1="280" y1="38" x2="130" y2="80" stroke="currentColor"/>
  <line x1="280" y1="38" x2="430" y2="80" stroke="currentColor"/>
  <rect x="5" y="150" width="125" height="28" rx="5" fill="none" stroke="currentColor" stroke-dasharray="5,4"/>
  <text x="67" y="169" text-anchor="middle" fill="currentColor">OutOfMemoryError</text>
  <rect x="140" y="150" width="125" height="28" rx="5" fill="none" stroke="currentColor" stroke-dasharray="5,4"/>
  <text x="202" y="169" text-anchor="middle" fill="currentColor">StackOverflowError</text>
  <line x1="130" y1="108" x2="67" y2="150" stroke="currentColor"/>
  <line x1="130" y1="108" x2="202" y2="150" stroke="currentColor"/>
  <rect x="285" y="150" width="125" height="28" rx="5" fill="none" stroke="currentColor"/>
  <text x="347" y="169" text-anchor="middle" fill="currentColor">IOException</text>
  <rect x="425" y="150" width="130" height="28" rx="5" fill="none" stroke="currentColor" stroke-dasharray="5,4"/>
  <text x="490" y="169" text-anchor="middle" fill="currentColor">RuntimeException</text>
  <line x1="430" y1="108" x2="347" y2="150" stroke="currentColor"/>
  <line x1="430" y1="108" x2="490" y2="150" stroke="currentColor"/>
  <rect x="270" y="225" width="150" height="28" rx="5" fill="none" stroke="currentColor"/>
  <text x="345" y="244" text-anchor="middle" fill="currentColor">FileNotFoundException</text>
  <line x1="347" y1="178" x2="345" y2="225" stroke="currentColor"/>
  <rect x="430" y="210" width="125" height="24" rx="5" fill="none" stroke="currentColor" stroke-dasharray="5,4"/>
  <text x="492" y="227" text-anchor="middle" fill="currentColor" font-size="11">IllegalArgumentException</text>
  <rect x="430" y="262" width="125" height="24" rx="5" fill="none" stroke="currentColor" stroke-dasharray="5,4"/>
  <text x="492" y="279" text-anchor="middle" fill="currentColor" font-size="11">NumberFormatException</text>
  <line x1="490" y1="178" x2="492" y2="210" stroke="currentColor"/>
  <line x1="492" y1="234" x2="492" y2="262" stroke="currentColor"/>
  <rect x="150" y="262" width="150" height="24" rx="5" fill="none" stroke="currentColor" stroke-dasharray="5,4"/>
  <text x="225" y="279" text-anchor="middle" fill="currentColor" font-size="11">UncheckedIOException</text>
  <line x1="300" y1="274" x2="440" y2="178" stroke="currentColor" stroke-dasharray="2,3"/>
</svg>
:::

(The faint dotted line from `UncheckedIOException` stands for "extends `RuntimeException`"; on OpenJDK 21 its superclass is indeed `RuntimeException`.)

## The definition, exactly
The Java Language Specification (§11.1.1) defines the **unchecked** exception classes as `RuntimeException` and its subclasses, together with `Error` and its subclasses. **Every other** subclass of `Throwable` is **checked**, and so is `Throwable` itself: `throw new Throwable();` in a method without a `throws` clause fails with `unreported exception Throwable; must be caught or declared to be thrown`. A common slip is to say "checked exceptions are the subclasses of `Exception`": that wrongly includes `RuntimeException` and wrongly excludes `Throwable`.

::: viz venn | Checked exceptions as a region. A is the set of exception classes that are Exception or a subclass of it; B is the set that are RuntimeException or a subclass of it, and B sits inside A. Shade the region of classes in A that the compiler forces you to catch or declare, then press Check. Then place IOException, NumberFormatException and StackOverflowError: the first is in the shaded region, the second is in B, and the third is outside A altogether (it is an Error, unchecked).
A: Exception or a subclass of Exception
B: RuntimeException or a subclass of RuntimeException
subset: B in A
check: A and not B
:::

## Catch or declare
The rule the compiler enforces (JLS §11.2) is: **if a method body can throw a checked exception, the method must either catch it or declare it** in a `throws` clause.

```java
void load() { new FileReader("x.txt"); }
// error: unreported exception FileNotFoundException; must be caught or declared to be thrown

void load() throws FileNotFoundException { new FileReader("x.txt"); }   // declared: fine
void load() { try { new FileReader("x.txt"); } catch (FileNotFoundException e) { ... } }  // caught: fine
```

Declaring passes the obligation to every caller: anyone calling `load()` must now catch or declare `FileNotFoundException` in turn. The `throws` clause is part of the method's contract, and the compiler checks the contract at both ends. Unchecked exceptions may be declared (it is good documentation), but the compiler neither requires it nor checks it.

The compiler also refuses a `catch` clause for a checked exception that the `try` block cannot throw:

```java
try { int x = 1; } catch (IOException e) { }
// error: exception IOException is never thrown in body of corresponding try statement
```

A handler for an exception that cannot happen is almost certainly a mistake. This rule does not apply to `Exception`, `Throwable` or unchecked classes, since some unchecked exception might always occur: `try { int x = 1; } catch (Exception e) { }` compiles.

## Checked exceptions and overriding
A subclass object must be usable wherever its superclass is expected (substitutability). So an overriding method **may not throw checked exceptions that the overridden method does not allow**: callers who wrote code against the superclass's `throws` clause would be ambushed by a new checked exception they never handled.

```java
class A6 { void m() { } }
class E6 extends A6 { @Override void m() throws Exception { } }
// error: m() in E6 cannot override m() in A6
//   overridden method does not throw Exception
```

An overriding method may declare **fewer** checked exceptions, **narrower** ones (subclasses), or none at all, and it may throw any unchecked exception. If `A7.m()` declares `throws IOException`, all three of `m() throws FileNotFoundException`, `m()` and `m() throws IllegalStateException` compile as overrides. The same rule applies when a class implements an interface method. It explains a famous annoyance: the functional interfaces in `java.util.function` declare no checked exceptions, so a lambda passed to `forEach` cannot throw one. `fs.forEach(f -> new FileReader(f));` fails with `unreported exception FileNotFoundException`, and the lambda must catch it inside.

## Which to use, and the argument about checked exceptions
The design guideline, from the Java documentation and from Bloch's *Effective Java*: **use checked exceptions for conditions from which the caller can reasonably be expected to recover, and unchecked exceptions for programming errors.**

- A file that does not exist, a network that times out, a withdrawal larger than the balance: the caller can do something sensible, and forgetting to think about it is a real risk. Checked.
- A `null` argument where an object was required, an index out of range, calling `next()` on an exhausted iterator: the caller broke the contract, and the fix is to correct the calling code, not to add a handler. Unchecked. (If every array access could throw a checked exception, every method would need a `throws` clause, and the clause would carry no information.)

The case **for** checked exceptions: the failure modes of a method are documented in its signature, in a form the compiler enforces, so they cannot be forgotten or go out of date. The case **against**: they spread. Adding a checked exception to a low-level method forces changes to every method above it, so programmers under pressure write empty `catch` blocks to make the compiler quiet, which is worse than no checking at all. They also interact badly with lambdas and generic code, as the `forEach` example showed. Most languages designed since Java, including C#, Kotlin and Scala, have no checked exceptions, while OCaml and Rust take a third route by putting failure into the result type (`option`, `result`). A strong exam answer states both sides and then a reasoned position: checked exceptions are valuable at a small number of well-chosen boundaries (file and network I/O, genuinely recoverable business conditions), and harmful when used for programming errors.

Pause and predict: an interface method is declared `void save() throws IOException`. Which of these may an implementing class write: `void save()`, `void save() throws FileNotFoundException`, `void save() throws Exception`, `void save() throws NullPointerException`? (All but the third.)

# Designing with exceptions
## Custom exceptions
When none of the standard exceptions describes your situation, define your own by extending `Exception` (checked) or `RuntimeException` (unchecked). Good form is to pass a **detail message** to the superclass constructor and to add **fields** for any information a handler might need, so it does not have to parse the message.

```java
class InsufficientFundsException extends Exception {
    private final long shortfall;
    InsufficientFundsException(long balance, long amount) {
        super("cannot withdraw " + amount + " from balance " + balance);
        this.shortfall = amount - balance;
    }
    long shortfall() { return shortfall; }
}
```

A handler can now show the message to a user *and* offer to transfer exactly `e.shortfall()` from savings. Exception classes are ordinary classes, so you can build **hierarchies**: if `DivByZero` and `InfiniteResult` both extend `MathException`, a handler for `MathException` deals with both, while a handler for `DivByZero` deals with just one. Design the hierarchy around how callers will want to **handle** failures, not around how the implementation detects them.

Prefer a standard exception when one fits, because every Java programmer already knows what it means: `IllegalArgumentException` for a bad argument, `IllegalStateException` when an object is in the wrong state for the call (reading from a closed stream), `NullPointerException` for a forbidden `null` (`Objects.requireNonNull(x, "x")` throws it with a message), `UnsupportedOperationException` for an operation the object does not support, `IndexOutOfBoundsException` for a bad index.

## Chaining and translation
Often an exception at a low level means something different at a higher level. A `UserStore` that saves to a database might catch `SQLException`, but its callers should not have to know that there is a database at all: if the store moved to files, every caller catching `SQLException` would break. The fix is **exception translation**: catch the low-level exception and throw one that makes sense at your level of abstraction, passing the original as the **cause**.

```java
static void save(User u) {
    try { writeToDisk(u); }
    catch (IOException e) { throw new UncheckedIOException("could not save " + u.name(), e); }
}
```

The cause is kept, so nothing is lost: in a test run on OpenJDK 21 with the message "could not save", the caught exception printed as `java.io.UncheckedIOException: could not save` with `getCause()` returning `java.io.IOException: disk gone`, and a stack trace would show both, the second under `Caused by:`. Every standard exception class has a constructor taking `(String message, Throwable cause)` for this purpose, and you should give your own exception classes one too. Translation is also the standard way to turn a checked exception that cannot be handled at this level into an unchecked one (as `UncheckedIOException` does), which the Cambridge course recommends instead of ignoring it.

## The misuses
The Cambridge course lists several, and they are a favourite of examiners because each is easy to spot in code once you know it.

1. **Swallowing an exception.** `catch (IOException e) { }` throws away the only evidence that something went wrong. The program continues in a state its author never imagined, and the bug shows up later, far away. If you genuinely cannot handle it, rethrow, or translate it into an unchecked exception. If ignoring really is correct, say why in a comment and name the variable `ignored`.
2. **Catching too broadly.** `catch (Exception e)` catches every checked exception *and* every `RuntimeException`, including the `NullPointerException` from a bug you have not found yet, which is then treated as if it were the expected I/O failure. Catch the specific types you can handle. (`catch (Throwable t)` is worse, catching `OutOfMemoryError` too.)
3. **Leaking implementation details.** A `UserStore` whose methods declare `throws SQLException` exposes its implementation; translate to something like `UserNotFoundException` or a general `StorageException`.
4. **Using exceptions for ordinary control flow.** Here is a loop that ends by catching an exception:

```java
try {
    Iterator<String> it = names.iterator();
    while (true) System.out.println(it.next());
} catch (NoSuchElementException e) { }   // "the loop is over"
```

The Cambridge notes call this "just evil", for good reasons: it hides the loop's real exit condition (`hasNext()`), it would also silently swallow a `NoSuchElementException` thrown by a genuine bug inside the loop, and exceptions are slow, because creating one records the whole stack trace. Exceptions are for exceptional situations.

5. **Not documenting.** Every exception a public method can throw, checked or not, belongs in its Javadoc with `@throws ExceptionType when ...`.

## Exception safety
A last design idea separates good answers from excellent ones. When a method throws partway through, what state does it leave its object in? Consider a bank transfer:

```java
static void transfer(Account from, Account to, long amt) throws InsufficientFundsException {
    from.withdraw(amt);    // may throw: nothing has changed yet
    to.deposit(amt);
}
```

Because the step that can fail comes first, a failure leaves both accounts unchanged: run with balances 1000 and 0, `transfer(x, y, 1500)` throws and the balances are still 1000 and 0, while `transfer(x, y, 600)` leaves 400 and 600. This is the **strong guarantee**: either the operation completes or the state is as if it had never started. Written the other way round (deposit first), a failure would create money from nothing. Ordering the operations so that everything that can fail happens before anything that changes state, or working on a copy and swapping it in at the end, is how you achieve it. An immutable object (from the lesson on immutability) gets this guarantee for free.

# Assertions
## What an assertion is
An **assertion** is a statement that something must be true at a particular point in the program, if the program is correct:

```java
assert result >= 0 : "sqrt returned a negative number";
```

If the condition is true, nothing happens. If it is false, the virtual machine throws an `AssertionError` (an `Error`, so unchecked) with the message after the colon. Running `java -ea T4` with `assert a.length > 5 : "need six args";` and no arguments gives `java.lang.AssertionError: need six args`.

## They are off by default
This is the fact most often forgotten. **Assertions are disabled unless you start the virtual machine with `-ea`** (or `-enableassertions`); `-da` disables them explicitly. When they are disabled, the condition is **not evaluated at all**. A neat way to see this: the program

```java
boolean on = false;
assert on = true;     // an assignment, deliberately
System.out.println("assertions enabled: " + on);
```

prints `assertions enabled: false` when run as `java Trace` and `assertions enabled: true` when run as `java -ea Trace` (both checked on OpenJDK 21). Two rules follow directly.

1. **An assertion must have no side effects** that the program relies on. `assert list.remove(x);` removes `x` only when assertions are on, so the program behaves differently in testing and in production.
2. **An assertion cannot be relied on to protect anything**, because in production it is probably not running.

## What assertions are for, and what they are not for
Assertions document and check **internal** facts that the programmer believes are guaranteed by the code itself: an invariant of a data structure ("the heap property holds"), a **postcondition** ("the result of my `sqrt` is non-negative"), the impossibility of a branch (`default: assert false : "unknown state " + s;`), or a precondition of a **private** method, whose callers are all in the same class and under the author's control. They are a debugging tool: a cheap way to stop the program at the first sign of an inconsistency, during development and testing.

They are **not** for checking the arguments of **public** methods. A public method's precondition is a promise made to callers you do not control; it must be checked every time, whether or not `-ea` is set, and violations must be reported with a proper exception that is part of the method's documented contract:

```java
public static double sqrt(double x) {
    if (x < 0) throw new IllegalArgumentException("negative input: " + x);   // public precondition
    double r = Math.sqrt(x);
    assert r >= 0 : r;                                                      // postcondition
    return r;
}
```

Assertions are also pointless for things that cannot be false (`int a = 10; assert a == 10;`), and expensive checks such as `assert isSorted(xs);` are acceptable precisely because they disappear in production.

## Errors, exceptions and assertions together
It helps to place the three mechanisms side by side, as the Tripos sometimes asks you to.

| Situation | Mechanism | Example |
|---|---|---|
| Expected, recoverable failure from outside the program | checked exception | file missing: `FileNotFoundException` |
| Caller broke a public method's contract | unchecked exception | negative argument: `IllegalArgumentException` |
| An internal belief about the code itself | assertion | postcondition, invariant, impossible branch |
| The virtual machine cannot continue | `Error` (thrown for you) | `OutOfMemoryError`, `StackOverflowError` |
| "No answer" is a normal outcome | return type | `Optional<T>`, OCaml `option` |

# How this is assessed
Tripos questions on this topic (Paper 1, Object-Oriented Programming) come in five recognisable shapes. Each has a method.

1. **Trace the output.** You are given a fragment with nested `try`, `catch` and `finally`, possibly across several methods, and asked what it prints or returns. Method: keep a written stack of active methods; when an exception is thrown, skip to the end of the innermost `try` block, test its `catch` clauses top to bottom, run its `finally`, and if still unhandled, pop the frame and repeat in the caller. For a `return` inside `try`, evaluate and remember the value *before* running `finally`, then check whether `finally` overrides it.
2. **Which compile?** Fragments that may break the catch-or-declare rule, the subclass-before-superclass order, multi-catch alternatives, the overriding rule, or unreachable handlers. Method: for each, list the checked exceptions the body can throw (including an implicit `close()`), then check each rule in turn. Name the rule when you say a fragment does not compile.
3. **Design.** "Design an API for ... including how it reports errors." Method: list the failure modes; sort them into recoverable (checked, custom class with useful fields) and contract violations (standard unchecked exceptions); give the `throws` clauses and a Javadoc `@throws` line for each; show one caller handling the checked case.
4. **Critique.** A fragment containing misuses: an empty handler, `catch (Exception e)`, exceptions as control flow, a leaked `SQLException`, an assertion used for a public precondition or with a side effect, cleanup in the wrong place instead of `try`-with-resources. Method: name each misuse, say what goes wrong, and give the corrected code.
5. **Discuss.** "Compare checked and unchecked exceptions", or "Compare exceptions with return codes". Method: define both precisely, give the strongest argument for each, illustrate with a concrete example, and finish with a reasoned recommendation. Marks go to precision (the exact definition of checked) and balance.

In all of them, precise vocabulary earns marks: *propagate*, *stack unwinding*, *handler*, *checked*, *catch or declare*, *suppressed*, *cause*, *exception translation*, *strong guarantee*, *postcondition*.

# Worked examples
::: example d1 | Tracing try, catch and finally
What does `classify(s)` return for each of `"5"`, `"1"`, `"0"` and `"x"`?

```java
static String classify(String s) {
    StringBuilder log = new StringBuilder();
    try {
        log.append("A");
        int n = Integer.parseInt(s);
        log.append("B");
        if (n == 0) return log.append("Z").toString();
        log.append(100 / (n - 1));
    } catch (NumberFormatException e) {
        log.append("N");
    } catch (ArithmeticException e) {
        log.append("D");
    } finally {
        log.append("F");
    }
    return log.append("E").toString();
}
```
--- solution
Work through each input, writing the log as it grows.

- `"5"`: `A`, parse gives 5, `B`, $n \ne 0$, $100/(5-1) = 25$ is appended. The `try` block ends normally, no handler runs, `finally` appends `F`, then the final line appends `E`. **Result `"AB25FE"`.**
- `"1"`: `A`, parse gives 1, `B`, then $100/0$ on integers throws `ArithmeticException`. The rest of the `try` block is skipped. The first clause (`NumberFormatException`) does not match; the second does, appending `D`. Then `finally` appends `F`, and execution continues after the `try` statement, appending `E`. **Result `"ABDFE"`.**
- `"0"`: `A`, `B`, then `n == 0`, so `log.append("Z").toString()` is evaluated: the string `"ABZ"` is created and remembered as the return value. Then `finally` runs and appends `F` to the **builder**, but the remembered value is a separate `String` object that was built before `F` was added. **Result `"ABZ"`.** (The builder now holds `ABZF`, but nobody sees it.)
- `"x"`: `A`, then `parseInt` throws `NumberFormatException` before `B`. The first clause matches: `N`. Then `F`, then `E`. **Result `"ANFE"`.**

All four results were confirmed by running the method on OpenJDK 21. The `"0"` case is the one that catches people: `finally` runs after the return value is decided, and a `String` is immutable, so later changes to the builder cannot reach it.
:::

::: example d2 | Which of these compile?
For each fragment, say whether it compiles. If not, name the rule broken. Assume `import java.io.*;`.

(a) `void m() { new FileReader("x.txt"); }`

(b) `class A7 { void m() throws IOException { } }` and `class E7 extends A7 { @Override void m() throws FileNotFoundException { } }`

(c) `void m() { try { new FileReader("x"); } catch (FileNotFoundException | IOException e) { } }`

(d) `void m() throws IOException { try { new FileReader("x"); } catch (Exception e) { throw e; } }`

(e) `void m() { try { int x = 1; } catch (IOException e) { } }`
--- solution
(a) **Does not compile.** The `FileReader(String)` constructor declares `throws FileNotFoundException`, a checked exception, and `m` neither catches nor declares it. The catch-or-declare rule is broken: `unreported exception FileNotFoundException; must be caught or declared to be thrown`.

(b) **Compiles.** An overriding method may declare a narrower checked exception: `FileNotFoundException` is a subclass of `IOException`, so every caller prepared for `A7.m()` is prepared for `E7.m()`.

(c) **Does not compile.** The alternatives of a multi-catch clause must not be related by subclassing, and `FileNotFoundException` extends `IOException`: `Alternatives in a multi-catch statement cannot be related by subclassing`. Writing `catch (IOException e)` alone is the fix.

(d) **Compiles**, by precise rethrow (Java 7 onwards). The parameter `e` is declared as `Exception`, but it is not assigned in the handler, so the compiler knows the only checked exception it can hold is the `FileNotFoundException` from the `try` block, which `throws IOException` covers.

(e) **Does not compile.** `IOException` is checked and the `try` block cannot throw it: `exception IOException is never thrown in body of corresponding try statement`. (With `catch (Exception e)` instead, it would compile, since an unchecked exception is always possible.)

Each verdict and message was checked with `javac` from OpenJDK 21.
:::

::: example d2 | Designing a checked exception
A bank account holds a balance in pence. Design `withdraw` so that a withdrawal larger than the balance is reported in a way the caller cannot ignore and which tells the caller by how much the account is short, while a non-positive amount is treated as a programming error. Show a caller that withdraws 2000 and then 4000 from an account opened with 5000, and give the output.
--- solution
**Classify the failures.** An insufficient balance is a normal, recoverable business condition: the caller can show a message or offer a transfer. So it gets a **checked** custom exception, carrying the shortfall as a field. A non-positive amount means the calling code is wrong, so it gets the standard **unchecked** `IllegalArgumentException`.

```java
class InsufficientFundsException extends Exception {
    private final long shortfall;
    InsufficientFundsException(long balance, long amount) {
        super("cannot withdraw " + amount + " from balance " + balance);
        this.shortfall = amount - balance;
    }
    long shortfall() { return shortfall; }
}

final class Account {
    private long balance;   // in pence
    Account(long balance) { this.balance = balance; }
    long balance() { return balance; }
    /** @throws InsufficientFundsException if amount exceeds the balance
     *  @throws IllegalArgumentException if amount is not positive */
    void withdraw(long amount) throws InsufficientFundsException {
        if (amount <= 0) throw new IllegalArgumentException("amount must be positive: " + amount);
        if (amount > balance) throw new InsufficientFundsException(balance, amount);
        balance -= amount;
    }
}
```

**The caller.**

```java
Account acc = new Account(5000);
try {
    acc.withdraw(2000);
    acc.withdraw(4000);
    System.out.println("not reached");
} catch (InsufficientFundsException e) {
    System.out.println(e.getMessage() + "; short by " + e.shortfall() + "; balance " + acc.balance());
}
```

The first withdrawal leaves 3000. The second finds $4000 > 3000$, throws before changing the balance (the strong guarantee), and skips "not reached". **Output: `cannot withdraw 4000 from balance 3000; short by 1000; balance 3000`**, as confirmed on OpenJDK 21. Note the checks come before the state change, so a failed call leaves the account exactly as it was. Without the `try` (or a `throws` clause on the calling method), the caller would not compile, which is the point of making the exception checked.
:::

::: example d3 | Try-with-resources when a resource fails to open
`Res` is an `AutoCloseable` whose constructor either adds `"open <name>"` to a log or, if asked to fail, throws `IllegalStateException("open <name>")` before logging. Its `close()` adds `"close <name>"`. Give the log after each call `we4(false)` and `we4(true)`, and explain the second.

```java
static List<String> we4(boolean failB) {
    List<String> log = new ArrayList<>();
    try (Res a = new Res("a", log, false); Res b = new Res("b", log, failB); Res c = new Res("c", log, false)) {
        log.add("body");
    } catch (IllegalStateException e) {
        log.add("caught " + e.getMessage());
    } finally { log.add("finally"); }
    return log;
}
```
--- solution
**`we4(false)`.** All three resources open left to right, the body runs, and the resources close in reverse order before the (unused) handler and the `finally`:
`[open a, open b, open c, body, close c, close b, close a, finally]`.

**`we4(true)`.** `a` opens. Constructing `b` throws, so `b` was never created and `c` is never even attempted. The statement must still clean up what it has opened, so `a` is closed. Only then does the `catch` clause run, and finally the `finally` block:
`[open a, close a, caught open b, finally]`.

Three rules are at work: resources are initialised left to right; only successfully initialised resources are closed, in reverse order; and `catch` and `finally` clauses of a `try`-with-resources statement run after all closing is done. Both logs were produced by running the code on OpenJDK 21. The hand-written equivalent with nested `try`/`finally` blocks needs three levels of nesting to get this right, which is exactly why the construct exists.
:::

::: example d3 | Critique and repair
Identify every problem in this method, then rewrite it.

```java
static int total(String path) {
    int sum = 0;
    try {
        BufferedReader r = new BufferedReader(new FileReader(path));
        try { while (true) sum += Integer.parseInt(r.readLine().trim()); }
        catch (NullPointerException e) { }   // end of file
        r.close();
    } catch (Exception e) { }
    return sum;
}
```
--- solution
It compiles, which is part of the problem. The faults:

1. **Exception as control flow.** At end of file `readLine()` returns `null`, so `.trim()` throws `NullPointerException`, which ends the loop. The loop's real exit condition is hidden, and a genuine `NullPointerException` from a bug would be silently treated as end of file.
2. **Catching too broadly and swallowing.** `catch (Exception e) { }` silently catches the `FileNotFoundException` for a missing file and the `NumberFormatException` for a bad line. In both cases the method returns a sum (perhaps 0) that looks like a real answer: the caller cannot tell success from failure. This is the return-code problem, recreated.
3. **Leaked resource.** If `parseInt` throws, control jumps past `r.close()`, so the file stays open.
4. **No information.** Nothing says which line was bad.

**Repair.** Loop on the real condition, close with `try`-with-resources, let I/O failures propagate as checked exceptions, and translate a bad line into a checked exception that says where it was, keeping the cause.

```java
static class BadDataException extends Exception {
    BadDataException(String message, Throwable cause) { super(message, cause); }
}

static int total(Path path) throws IOException, BadDataException {
    int sum = 0;
    try (BufferedReader r = Files.newBufferedReader(path)) {
        String line;
        int lineNo = 0;
        while ((line = r.readLine()) != null) {
            lineNo++;
            try { sum += Integer.parseInt(line.trim()); }
            catch (NumberFormatException e) {
                throw new BadDataException("line " + lineNo + " is not a number: " + line, e);
            }
        }
    }
    return sum;
}
```

Run on OpenJDK 21: a file containing `3`, `4` and ` 5 ` on three lines gives 12; a file containing `3` and `x` throws `BadDataException` with message `line 2 is not a number: x` and cause `java.lang.NumberFormatException: For input string: "x"`; a missing file throws `java.nio.file.NoSuchFileException` (a subclass of `IOException`; note that `Files.newBufferedReader` does not use `FileNotFoundException`). The file is closed on every path.
:::

::: stretch | A retry combinator with a generic exception type
Many operations (network calls, say) fail transiently and succeed if tried again. Write a static generic method `retry(attempts, action)` which calls `action` up to `attempts` times and returns its first successful result. Requirements:

1. `action` may throw a **checked** exception, and the type of that exception must flow through to `retry`'s own `throws` clause, so that a caller of `retry` with an action that throws `IOException` must handle `IOException`, and a caller with an action that throws nothing checked need not handle anything.
2. Unchecked exceptions from `action` are programming errors: rethrow them at once, without retrying.
3. If every attempt fails, throw the last failure, with all the earlier failures attached as **suppressed** exceptions so that no evidence is lost.
4. `attempts < 1` is a programming error.

Then explain why `String r = retry(3, () -> "plain");` compiles with no `try` and no `throws` clause.
--- solution
**The functional interface.** `java.util.function.Supplier` cannot throw checked exceptions, so define one with the exception type as a type parameter:

```java
@FunctionalInterface
interface ThrowingSupplier<T, X extends Exception> { T get() throws X; }
```

A type variable may appear in a `throws` clause provided its bound is a subclass of `Throwable`.

**The method.**

```java
static <T, X extends Exception> T retry(int attempts, ThrowingSupplier<? extends T, ? extends X> action) throws X {
    if (attempts < 1) throw new IllegalArgumentException("attempts must be at least 1");
    X last = null;
    for (int i = 1; i <= attempts; i++) {
        try { return action.get(); }
        catch (Exception e) {
            if (e instanceof RuntimeException r) throw r;    // requirement 2
            @SuppressWarnings("unchecked") X x = (X) e;      // only X can arrive here
            if (last != null) x.addSuppressed(last);        // requirement 3
            last = x;
        }
    }
    throw last;
}
```

The catch has to name `Exception`, because Java does not allow `catch (X e)` for a type variable (erasure again: the run-time test would need the class of `X`). Within the rules of the type system, the only checked exceptions `action.get()` can throw are `X` and its subclasses, so after unchecked exceptions are rethrown, the cast to `X` is safe; that is why the warning is suppressed, and the comment records the reason. The `PECS` wildcards (`? extends T`, `? extends X`) let an action producing a subtype, or throwing a narrower exception, be passed.

**Testing it** (OpenJDK 21). An action `flaky()` that throws `IOException("attempt 1")`, then `IOException("attempt 2")`, then returns `"ok after 3"`: `retry(5, W::flaky)` returns `"ok after 3"`. Reset it and call `retry(2, W::flaky)`: it throws `IOException("attempt 2")` whose suppressed list contains the exception with message `attempt 1`. The caller of these calls must catch or declare `IOException`, because `X` was inferred as `IOException`.

**Why `retry(3, () -> "plain")` needs no handler.** The lambda throws no checked exception, so nothing constrains `X` except its bound. Java's inference has a special rule for exactly this case (JLS §18.4): a type variable that appears in a `throws` clause and has no other constraint is inferred to be `RuntimeException`. So `retry` is instantiated with `X = RuntimeException`, its `throws X` clause becomes `throws RuntimeException`, and an unchecked exception imposes no catch-or-declare obligation. This is how generic code can be "exception-transparent": it throws exactly what its argument throws.
:::

# Common mistakes
- **Saying "checked exceptions are subclasses of `Exception`".** `RuntimeException` is a subclass of `Exception` and is unchecked; `Throwable` is not a subclass of `Exception` and is checked. The exact rule: unchecked means `RuntimeException`, `Error` or a subclass of either; everything else is checked.
- **Thinking execution returns to the `try` block after a handler.** It continues after the whole `try` statement.
- **Putting a superclass handler before a subclass handler.** It is a compile-time error, not merely dead code.
- **Believing `finally` can change a returned value by assigning to a variable.** The value is evaluated and remembered before `finally` runs; only a `return` (or `throw`) inside `finally` changes the outcome, and that should never be written.
- **Forgetting that `finally` runs when an exception is not caught.** It runs on every exit route except stopping the virtual machine.
- **Closing resources by hand in the `try` block.** An exception skips the `close()`. Use `try`-with-resources.
- **Expecting resources to close in the order they were opened.** They close in reverse order.
- **Empty `catch` blocks and `catch (Exception e)`.** The first loses information; the second catches bugs as well as the failures you meant.
- **Using an assertion to check a public method's argument.** Assertions are off by default; use `IllegalArgumentException` or `NullPointerException` (via `Objects.requireNonNull`).
- **Assertions with side effects.** The side effect happens only with `-ea`.
- **Expecting `10.0 / 0` to throw.** Floating-point division by zero gives `Infinity` (or `NaN` for `0.0 / 0.0`); only integer division throws `ArithmeticException`.

# Exam technique
- For a trace question, write the call stack down the side of your answer and update it at every `throw`. Write each line of output as you produce it, and mark the point where each `return` value is fixed.
- When you say a fragment does not compile, name the rule (catch or declare, unreachable handler, multi-catch relation, overriding) and the exception involved. "It doesn't compile because of the exception" earns little.
- In design questions, justify every checked-versus-unchecked choice in one sentence using the recoverable-versus-programming-error criterion, and give each custom exception a constructor taking a message and one taking a cause.
- In discussion questions, define the terms precisely before arguing, and end with a position. "It depends" is a conclusion only if you say on what.
- When repairing code, show the corrected code, not just a description; examiners reward the exact form of `try`-with-resources.

# Board notes
- **Cambridge versus A level.** OCR H446 and AQA 7517 mention exception handling only briefly, as `try`/`except` in pseudocode or Python. The Tripos expects Java's full model: checked and unchecked, `finally`, `try`-with-resources, custom hierarchies and the overriding rule.
- **Python.** Python's `try`/`except`/`else`/`finally` works like Java's (`else` runs when no exception occurred), and `with` is its `try`-with-resources. Python has no checked exceptions, and its culture is the opposite of Java's on control flow: "it is easier to ask forgiveness than permission" encourages catching `KeyError` rather than testing first, and loops end internally by `StopIteration`.
- **OCaml.** Exceptions are declared with `exception`, raised with `raise` and handled with `try ... with`; they do not appear in types. For expected failures, idiomatic OCaml returns `option` or `result` instead.
- **Versions of Java.** Multi-catch, precise rethrow and `try`-with-resources arrived in Java 7, effectively final variables as resources in Java 9, helpful `NullPointerException` messages in Java 14 (on by default from 15). All code in this lesson was compiled and run on OpenJDK 21.

# Connections
- **Inheritance and polymorphism**: exception classes form a hierarchy, handlers match by subtyping, and the overriding rule for `throws` clauses is substitutability applied to failure.
- **Generics and collections** (previous lesson): `NoSuchElementException`, `ConcurrentModificationException` and `UnsupportedOperationException` are the collection framework's contract violations; erasure is why you cannot write `catch (X e)` for a type variable.
- **Encapsulation and immutability**: an immutable object gets the strong exception guarantee for free, and defensive checks in constructors throw `IllegalArgumentException`.
- **Design patterns** (next lesson): `try`-with-resources and `AutoCloseable` are a disciplined form of resource management; the Decorator pattern explains why closing the outer `BufferedReader` closes the `FileReader` inside it.
- **Foundations of Computer Science**: OCaml exceptions and `option`; the comparison between exceptions and types that make failure visible.
- **Software and Security Engineering** (later): swallowing errors and leaking internal details in error messages are classic sources of security failures.

# Summary
- Error handling has three jobs: detection, reporting and recovery. Exceptions handle reporting, carrying the problem as an object from the detecting code to the nearest willing handler.
- Return codes can be ignored, can collide with real answers, need conventions and tangle the logic; deferred error state has the same weaknesses. `Optional` or `option` is right when "no answer" is ordinary.
- `throw` ends the method; the rest of the `try` block is skipped; `catch` clauses are tried in order (subclass first); after a handler, execution continues after the `try` statement; uncaught exceptions unwind the stack.
- `finally` runs on every exit route except stopping the virtual machine. A pending return value is fixed before `finally` runs; a `return` in `finally` replaces it (never do this).
- `try`-with-resources opens left to right, closes in reverse, closes only what was opened, runs `catch` and `finally` afterwards, and records close failures as suppressed exceptions.
- Unchecked exceptions are `RuntimeException`, `Error` and their subclasses; everything else under `Throwable` is checked and must be caught or declared. Overrides may not add checked exceptions.
- Use checked exceptions for recoverable conditions and unchecked for programming errors. Give custom exceptions messages, causes and useful fields; translate at layer boundaries; never swallow, over-catch, leak internals or use exceptions for control flow.
- Assertions check internal beliefs (postconditions, invariants), are off unless `-ea` is given, must have no side effects, and never replace argument checks in public methods.

# Sources
- University of Cambridge Department of Computer Science and Technology, Object-Oriented Programming course page and syllabus, 2026 to 27 (lecture "Error Handling": types of errors, limitations of return values, deferred error handling, exceptions, custom exceptions, checked and unchecked exceptions, misuse, assertions; principal lecturer R. Harle): https://www.cl.cam.ac.uk/teaching/2627/OOProg/
- R. Harle, Object-Oriented Programming lecture notes 2025 to 26, topic "Coupling, Errors and Exceptions" (return codes, deferred error handling, `finally`, `try`-with-resources, custom exceptions and hierarchies, the guidelines on misuse, assertions): https://www.cl.cam.ac.uk/teaching/2526/OOProg/OOP_notes_2526.pdf
- Computer Laboratory past exam papers for Object-Oriented Programming, Paper 1: https://www.cl.cam.ac.uk/teaching/exams/pastpapers/t-Object-OrientedProgramming.html
- D. J. Eck, *Introduction to Programming Using Java*, Javanotes 9, Chapter 8 "Correctness, Robustness, Efficiency", especially 8.3 "Exceptions and try..catch" and 8.4 "Assertions and Annotations", free online: https://pressbooks.nvcc.edu/itp220/chapter/javanotes-9-0-section-8-3-exceptions-and-try-catch
- J. Gosling et al., *The Java Language Specification, Java SE 21 Edition*, Chapter 11 (§11.1.1 kinds of exceptions, §11.2 compile-time checking), §14.20 (`try`, including §14.20.3 `try`-with-resources), §14.10 (`assert`) and §18.4 (inference of thrown type variables): https://docs.oracle.com/javase/specs/jls/se21/html/index.html
- J. Bloch, *Effective Java* (3rd edition), Items 69 to 77 on exceptions (use exceptions only for exceptional conditions; checked for recoverable conditions, runtime for programming errors; favour standard exceptions; throw exceptions appropriate to the abstraction; strive for failure atomicity; don't ignore exceptions). Not free; cited for these ideas.
- M. Clarkson et al., *OCaml Programming: Correct + Efficient + Beautiful* (Cornell CS 3110), section on exceptions and options, for the ML comparison: https://cs3110.github.io/textbook/cover.html
- All Java code in this lesson was compiled and run with OpenJDK 21.0.13, and the OCaml snippets in the OCaml 4.14.1 toplevel; every output, return value and compiler message quoted comes from those runs.

# Retrieval
Q: What are the three jobs of error handling, and which do exceptions perform?
A: Detection, reporting and recovery; exceptions are a reporting mechanism that carries the problem to code able to recover.

Q: Give four weaknesses of reporting errors by return codes.
A: The caller can ignore them; the special value may be a legal result; callers must remember the conventions; error checks tangle the main logic (and every intermediate layer must pass failures up).

Q: After a `catch` block finishes, where does execution continue?
A: After the whole `try` statement (after any `finally`), never back inside the `try` block.

Q: What is stack unwinding?
A: When an exception is not caught in a method, that method ends abruptly, its frame is discarded, and the search for a handler continues in its caller, and so on down the stack.

Q: Exactly which exception classes are unchecked?
A: `RuntimeException`, `Error`, and their subclasses. Every other `Throwable`, including `Throwable` itself, is checked.

Q: State the catch-or-declare rule.
A: If a method body can throw a checked exception, the method must catch it or list it (or a superclass) in its `throws` clause.

Q: What may an overriding method's `throws` clause contain?
A: The same checked exceptions, fewer, narrower subclasses, or none, plus any unchecked exceptions; never a new or broader checked exception.

Q: What does `try { return 1; } finally { return 2; }` return, and why is it bad style?
A: 2: the `finally` block's return replaces the pending one. It is bad because it also silently discards any exception from the `try` block.

Q: In what order does `try`-with-resources close its resources, and when do its `catch` blocks run?
A: Reverse order of opening, only those successfully opened; `catch` and `finally` run after all resources are closed.

Q: What happens if the body and a `close()` both throw in `try`-with-resources?
A: The body's exception propagates; the `close()` exception is attached to it as a suppressed exception (`getSuppressed()`).

Q: When are assertions checked, and what follows from it?
A: Only when the JVM runs with `-ea`; so assertions must have no side effects and must not guard public preconditions.

Q: What is exception translation?
A: Catching a low-level exception and throwing one appropriate to the current abstraction, passing the original as the cause.

# Questions
::: q mcq d1 id=ex-01 sec=1
Of the three jobs of error handling (detection, reporting, recovery), which is the one exceptions are designed to perform, and why is it hard without them?
- [ ] Detection, because without exceptions a program cannot notice that a file is missing.
- [x] Reporting, because the code that detects a problem is often not the code that knows what to do, and the problem must travel to a caller that does.
- [ ] Recovery, because a `catch` block automatically repairs the state of the program.
- [ ] All three equally, since a `throw` statement detects, reports and recovers in one step.
--- explanation
Exceptions carry a problem from the detecting code to a willing handler. Detection is done by ordinary tests (`if (b == 0)`) with or without exceptions. Recovery is whatever code the programmer writes in the handler; nothing is repaired automatically. A `throw` only reports.
:::

::: q mcq d2 id=ex-02 sec=1 kind=detail
In OCaml, `exception Negative of int` is declared and `safe_sqrt` raises `Negative x` for negative `x`. What type does the toplevel give `safe_sqrt`?
- [ ] `int -> int option`
- [x] `int -> int`
- [ ] `int -> int raises Negative`
- [ ] `int -> exn`
--- explanation
OCaml exceptions do not appear in types: the toplevel prints `val safe_sqrt : int -> int = <fun>`. An `option` type would appear only if the function returned `Some` or `None`, which it does not. There is no `raises` annotation in OCaml types, and `exn` is the type of exception values, not of the function. Java's checked exceptions are the contrast: they put failure into the signature.
:::

::: q mcq d1 id=ex-03 sec=2
`static double divide(double a, double b)` returns `-1` when `b` is zero. Which is the most fundamental objection to this design?
- [ ] Returning a `double` is slower than throwing an exception.
- [x] $-1$ is a genuine result (for example `divide(1, -1)`), so the caller cannot distinguish failure from a real answer.
- [ ] The compiler rejects methods that return negative constants.
- [ ] It forces every caller to write a `try` block.
--- explanation
When every value of the return type can be a real result, no value is free to mean "error". (Ignorability and tangled checks are also problems.) Returning is not slower than throwing; in fact throwing is the expensive one. The compiler has no such rule. And return codes force nothing on the caller, which is the other half of the problem.
:::

::: q mcq d2 id=ex-04 sec=2 kind=detail
Which of these is an example of **deferred** error handling?
- [ ] `Integer.parseInt("12x")` throwing `NumberFormatException`.
- [ ] A method returning `Optional.empty()` when a key is missing.
- [x] C++ streams setting an error flag that the program tests later with `file.good()`.
- [ ] A `throws IOException` clause on a method.
--- explanation
Deferred error handling records an error in some state (a flag, C's `errno`, a `NaN`) to be checked later, possibly after several more operations. Throwing is immediate reporting. `Optional` is a return value whose type shows failure. A `throws` clause is a declaration for checked exceptions.
:::

::: q mcq d2 id=ex-05 sec=2
What does `System.out.println(10.0 / 0 + " " + (0.0 / 0.0));` print in Java?
- [ ] It throws `ArithmeticException: / by zero`.
- [x] `Infinity NaN`
- [ ] `0.0 NaN`
- [ ] `Infinity Infinity`
--- explanation
Floating-point division by zero follows IEEE 754 and produces special values (a deferred error), not an exception: $10.0/0$ is `Infinity` and $0.0/0.0$ is `NaN`. Only integer division by zero throws `ArithmeticException`. The value is not 0.0, and $0/0$ has no sensible sign or size, so it is `NaN` rather than infinite.
:::

::: q mcq d1 id=ex-06 sec=3
A `try` block's second statement throws an exception that the first `catch` clause handles. After the `catch` block finishes (there is no `finally`), what runs next?
- [ ] The third statement of the `try` block.
- [ ] The second statement of the `try` block, again.
- [x] The first statement after the whole `try` statement.
- [ ] The next `catch` clause.
--- explanation
Java exceptions are not resumable: the rest of the `try` block is abandoned when the exception is thrown, and after the handler control passes to whatever follows the `try` statement. It does not retry the failing statement or carry on inside the block, and only one `catch` clause runs.
:::

::: q mcq d2 id=ex-07 sec=3
In the lesson's program, `a` calls `b` inside a `try` with a handler for `IllegalArgumentException`; `b` calls `c` inside a `try` with only a `finally` that prints "b finally"; `c` throws `IllegalArgumentException` for negative input. Which line is printed by `a(-3)`?
- [ ] `b end`
- [ ] `a after b`
- [x] `b finally`
- [ ] `c end`
--- explanation
The output is `b start`, `c start`, `b finally`, `a caught negative: -3`, `a end`. `c end` is skipped by the throw; `b` has no handler, so its `finally` runs and then `b end` is skipped as the exception leaves `b`; in `a`, `a after b` is skipped because the call to `b` threw.
:::

::: q mcq d2 id=ex-08 sec=3 kind=detail
`try { new FileReader("x.txt"); } catch (IOException e) { } catch (FileNotFoundException e) { }` is compiled. What happens?
- [ ] It compiles, and the second handler is simply never used.
- [ ] It compiles with a warning about unreachable code.
- [x] Compile-time error: `exception FileNotFoundException has already been caught`.
- [ ] Compile-time error: `unreported exception FileNotFoundException`.
--- explanation
Handlers are tried in order and `FileNotFoundException` is a subclass of `IOException`, so the second clause is unreachable, which Java makes an error, not a warning. The exception is caught (by the first clause), so it is not unreported. The fix is to put the subclass first.
:::

::: q mcq d2 id=ex-09 sec=3 kind=detail
Which multi-catch clause is legal, given that `FileNotFoundException` extends `IOException` and the `try` block can throw `FileNotFoundException`?
- [ ] `catch (FileNotFoundException | IOException e)`
- [ ] `catch (IOException | Exception e)`
- [x] `catch (FileNotFoundException | SecurityException e)`
- [ ] `catch (FileNotFoundException e | IOException f)`
--- explanation
The alternatives in a multi-catch must not be related by subclassing (`Alternatives in a multi-catch statement cannot be related by subclassing`), which rules out the first two. `FileNotFoundException` and `SecurityException` are unrelated, so the third is fine (its parameter is implicitly final). The last is not valid syntax: a multi-catch has one parameter name.
:::

::: q numeric d1 id=ex-10 sec=4 answer=1 tol=0 kind=detail
What does `static int f2() { int x = 1; try { return x; } finally { x = 2; } }` return?
--- explanation
`return x` evaluates `x` (1) and remembers the value before `finally` runs. Assigning 2 to the variable afterwards does not change the remembered value. Only a `return` or `throw` inside `finally` would change the outcome.
:::

::: q numeric d2 id=ex-11 sec=4 answer=13 tol=0
What does this method return? `static int h() { int x = 3; try { x *= 4; return x + 1; } finally { x = 0; } }`
--- explanation
`x *= 4` makes `x` 12; `return x + 1` evaluates 13 and remembers it; `finally` sets the variable to 0, which does not affect the remembered value. Confirmed on OpenJDK 21.
:::

::: q mcq d2 id=ex-12 sec=4 kind=detail
`try (A a = new A(); B b = new B(); C c = new C()) { body(); }` runs with every constructor and `body()` succeeding. In what order are the resources closed?
- [ ] `a`, `b`, `c`
- [x] `c`, `b`, `a`
- [ ] In an unspecified order chosen by the garbage collector.
- [ ] Only `c` is closed explicitly; closing it closes the others.
--- explanation
Resources are closed in reverse order of initialisation, because later resources may depend on earlier ones. Closing is deterministic and immediate, not left to the garbage collector, and every resource is closed by the statement, not just the last.
:::

::: q numeric d2 id=ex-13 sec=4 answer=2 tol=0
In `try (R x = ...; R y = ...) { throw new RuntimeException("body failed"); }`, both `close()` methods also throw. How many suppressed exceptions does the propagating exception carry?
--- explanation
The body's exception is primary. Closing `y` and then `x` each throws, and each of those is added to the primary exception's suppressed list: 2 (`close y failed`, then `close x failed`), as the run on OpenJDK 21 showed.
:::

::: q mcq d3 id=ex-14 sec=4
Same two resources, both of whose `close()` methods throw, but now the body completes normally. What propagates?
- [ ] Nothing: close failures are always suppressed.
- [ ] `close x failed`, with `close y failed` suppressed.
- [x] `close y failed`, with `close x failed` suppressed inside it.
- [ ] Both, as two separate exceptions caught one after the other.
--- explanation
With no body exception, the first close failure becomes the primary exception. Closing is in reverse order, so `y` fails first; `x` is still closed, and its failure is suppressed into the `y` exception. Close failures are suppressed only when an exception is already propagating, and Java can only propagate one exception at a time. Checked on OpenJDK 21.
:::

::: q mcq d1 id=ex-15 sec=5
Which of these is a checked exception?
- [ ] `NumberFormatException`
- [ ] `StackOverflowError`
- [x] `FileNotFoundException`
- [ ] `UncheckedIOException`
--- explanation
`FileNotFoundException` extends `IOException`, which extends `Exception` without passing through `RuntimeException`. `NumberFormatException` is under `IllegalArgumentException`, a `RuntimeException`; `StackOverflowError` is an `Error`; `UncheckedIOException` extends `RuntimeException` (that is its purpose).
:::

::: q mcq d2 id=ex-16 sec=5 kind=detail
`void m() { throw new Throwable(); }` is compiled. What happens?
- [ ] It compiles, because `Throwable` is not a subclass of `Exception` and so is unchecked.
- [x] It fails: `unreported exception Throwable; must be caught or declared to be thrown`.
- [ ] It fails because `Throwable` is abstract.
- [ ] It compiles but throws `IllegalStateException` at run time.
--- explanation
Checked means "not `RuntimeException`, `Error` or a subclass of either", and `Throwable` itself is none of these, so it is checked. The first option uses the common wrong definition. `Throwable` is a concrete class. The code never gets to run.
:::

::: q mcq d2 id=ex-17 sec=5
`interface Store { void save() throws IOException; }`. Which implementation fails to compile?
- [ ] `public void save() { }`
- [ ] `public void save() throws FileNotFoundException { }`
- [x] `public void save() throws Exception { }`
- [ ] `public void save() throws IllegalStateException { }`
--- explanation
An implementation may not throw a checked exception the interface method does not allow; `Exception` is broader than `IOException`, so a caller written against `Store` could be ambushed. Throwing nothing, or a narrower checked exception, or any unchecked exception, is allowed.
:::

::: q mcq d2 id=ex-18 sec=5
What does `javac` say about `try { int x = 1; } catch (IOException e) { }`?
- [ ] Nothing; it compiles.
- [x] `exception IOException is never thrown in body of corresponding try statement`
- [ ] `unreported exception IOException`
- [ ] It compiles with a warning, because the handler is unreachable.
--- explanation
A handler for a checked exception that the `try` block cannot throw is a compile-time error. The rule does not apply to `Exception`, `Throwable` or unchecked classes: `catch (Exception e)` would compile. Nothing is unreported, since nothing is thrown.
:::

::: q mcq d3 id=ex-19 sec=5
Why does `files.forEach(f -> new FileReader(f));` (with `files` a `List<String>`) fail to compile?
- [ ] Lambdas cannot create objects.
- [ ] `forEach` requires a lambda that returns a value.
- [x] The lambda implements `Consumer.accept`, which declares no checked exceptions, so the lambda body may not throw `FileNotFoundException`.
- [ ] `FileReader` cannot be constructed from a `String`.
--- explanation
A lambda's body must obey the `throws` clause of the functional interface's method, just as an overriding method must; `Consumer.accept` throws nothing checked, so `javac` reports `unreported exception FileNotFoundException`. Lambdas may create objects, `forEach` takes a `Consumer` (which returns `void`, and an expression statement is allowed), and `FileReader(String)` exists.
:::

::: q mcq d2 id=ex-20 sec=6
A method contains `try { config = load(path); } catch (Exception e) { config = Config.DEFAULT; }`, meant to fall back to defaults when the file is missing. What is the main problem?
- [ ] It does not compile, because `Exception` is too general to catch.
- [x] It also catches every `RuntimeException`, so a bug inside `load` (say a `NullPointerException`) is silently treated as "file missing".
- [ ] It will catch `OutOfMemoryError` and hide it.
- [ ] Nothing: catching `Exception` is the recommended style for fallbacks.
--- explanation
Over-catching treats programming errors as expected failures and hides them. Catching `Exception` compiles. It does not catch `Error`s such as `OutOfMemoryError` (only `Throwable` would). The fix is to catch the specific exception, such as `NoSuchFileException` or `FileNotFoundException`.
:::

::: q mcq d2 id=ex-21 sec=6
A `UserStore` backed by a database catches `SQLException` and throws `StorageException("could not load user 42", e)`. What is this technique called, and what does passing `e` achieve?
- [ ] Exception suppression; it hides the `SQLException` from logs.
- [x] Exception translation; it keeps the original as the cause, so the stack trace shows both under `Caused by:`.
- [ ] Precise rethrow; it lets the compiler infer the thrown type.
- [ ] Exception swallowing; `e` is discarded after construction.
--- explanation
Translation throws an exception suited to the current abstraction, so callers need not know there is a database, while chaining the cause keeps the evidence. Suppression is the `try`-with-resources mechanism; precise rethrow is rethrowing the same caught parameter; swallowing means catching and doing nothing.
:::

::: q mcq d3 id=ex-22 sec=6
`badTransfer(from, to, amt)` calls `to.deposit(amt)` and then `from.withdraw(amt)`, where `withdraw` throws if `amt` exceeds the balance. Accounts start at 1000 (from) and 0 (to). What are the balances after `badTransfer(from, to, 1500)` throws?
- [ ] 1000 and 0
- [x] 1000 and 1500
- [ ] $-500$ and 1500
- [ ] 0 and 1000
--- explanation
The deposit happens first and succeeds, then the withdrawal throws without changing `from`, so 1500 has been created from nothing (confirmed by running it). Putting the operation that can fail first gives the strong guarantee: both balances unchanged, 1000 and 0. Withdraw checks before subtracting, so $-500$ cannot occur.
:::

::: q mcq d1 id=ex-23 sec=7 kind=detail
A program contains `assert balance >= 0 : "negative balance";` and is run with `java Bank`. The balance becomes negative. What happens at the assertion?
- [x] Nothing: assertions are disabled unless the JVM is started with `-ea`, and the condition is not even evaluated.
- [ ] An `AssertionError` with message "negative balance" is thrown.
- [ ] An `IllegalStateException` is thrown.
- [ ] The program fails to start, because assertions require `-ea` at compile time.
--- explanation
Assertions are off by default at run time. With `java -ea Bank`, an `AssertionError` (an `Error`) would be thrown. No `IllegalStateException` is involved, and `javac` needs no flag.
:::

::: q mcq d2 id=ex-24 sec=7
Why is `assert queue.remove(job);` a bug?
- [ ] `assert` cannot call methods.
- [x] The removal happens only when assertions are enabled, so the program behaves differently in testing and in production.
- [ ] `remove` returns `void`, so it cannot be asserted.
- [ ] It removes the job twice when assertions are enabled.
--- explanation
An assertion's condition is skipped entirely when assertions are off, so it must have no side effects. Assertions may call methods (`assert isSorted(xs)` is fine). `Collection.remove(Object)` returns a `boolean`. It runs once, not twice, when enabled.
:::

::: q mcq d2 id=ex-25 sec=7
A public method `sqrt(double x)` must reject negative input. How should it check this?
- [ ] `assert x >= 0;`
- [x] `if (x < 0) throw new IllegalArgumentException("negative input: " + x);`
- [ ] Return `-1` when `x < 0`.
- [ ] Declare `throws Exception` and let the caller decide.
--- explanation
A public precondition is a promise to callers the author does not control, so it must always be checked and reported with a documented exception; a programming error by the caller is unchecked. An assertion would be disabled in production. $-1$ is a return code with all its problems. A vague `throws Exception` forces every caller to catch something meaningless.
:::

::: q mcq d2 id=ex-26 sec=8
In a "trace the output" question, a `try` block contains `return compute();` and the `finally` block prints a line and modifies a field used by `compute`. What is the correct order of events to write down?
- [ ] Run `finally`, then call `compute()`, then return its value.
- [x] Call `compute()` and remember its value, run `finally` (printing), then return the remembered value.
- [ ] Return the value immediately; `finally` does not run after a `return`.
- [ ] Call `compute()`, run `finally`, then call `compute()` again to get the up-to-date value.
--- explanation
The outcome of the `try` block is decided first, then `finally` runs, then the remembered outcome proceeds (unless `finally` itself returns or throws). `finally` does run after `return`, and nothing is re-evaluated.
:::

::: q written d2 id=ex-27 sec=5 marks=6
Define checked and unchecked exceptions in Java precisely, state the rule the compiler enforces for checked exceptions, and give one argument for and one against having checked exceptions in a language, each with an example.
--- markscheme
- B1 Unchecked: `RuntimeException`, `Error` and their subclasses.
- B1 Checked: every other subclass of `Throwable`, including `Throwable` itself (or a clear statement that `Exception` subclasses other than `RuntimeException` are checked, with `Throwable` noted).
- B1 Catch or declare: a method whose body can throw a checked exception must catch it or list it in its `throws` clause.
- B1 Argument for, e.g. failure modes are documented in the signature and enforced, so a recoverable failure such as a missing file cannot be forgotten.
- B1 Argument against, e.g. they propagate through every layer, encouraging empty handlers; or they clash with lambdas (`forEach` with a `FileReader`).
- B1 A concrete example attached to one argument, or a reasoned conclusion (checked for recoverable conditions, unchecked for programming errors).
--- model
An exception class is **unchecked** if it is `RuntimeException`, `Error`, or a subclass of either; every other class descending from `Throwable`, including `Throwable` itself, is **checked**. For checked exceptions the compiler enforces the catch-or-declare rule: if a method's body can throw a checked exception, the method must either catch it in a `try` statement or declare it (or a superclass) in its `throws` clause, which passes the same obligation to its callers. Unchecked exceptions carry no such obligation.

For: the possible failures of a method become part of its type, checked by the compiler at both ends. A caller of `new FileReader(name)` cannot forget that the file may be missing, because the code will not compile until `FileNotFoundException` is handled or declared, and the documentation can never go out of date.

Against: the obligation spreads. Adding a checked exception to a low-level method forces every method above it to change, and programmers under pressure write `catch (IOException e) { }` to silence the compiler, which is worse than no check. They also fit badly with lambdas: `files.forEach(f -> new FileReader(f))` does not compile, because `Consumer.accept` declares no checked exceptions.

Conclusion: checked exceptions are worth having for genuinely recoverable conditions at clear boundaries such as I/O, and should not be used for programming errors such as bad arguments, which are unchecked.
--- explanation
Most lost marks come from the definition: saying "checked means a subclass of `Exception`" is wrong twice. The arguments must be specific and illustrated.
:::

::: q written d3 id=ex-28 sec=6 marks=6
A library system has a method `Loan borrow(Member m, Book b)`. It can fail because the book is already on loan, because the member has reached their limit of 5 loans, or because `m` or `b` is `null`. Design the error handling: give the exception classes (with fields), the method's signature, and a caller that handles the recoverable cases. Justify each checked or unchecked choice.
--- markscheme
- B1 Book on loan and limit reached identified as recoverable conditions, given checked exceptions.
- B1 Sensible hierarchy, e.g. both extend a common `LoanException extends Exception`, so callers can handle them together or separately.
- B1 Useful fields, e.g. the due date for a book on loan, or the current loan count, plus a detail message passed to `super`.
- B1 `null` arguments treated as programming errors: unchecked, e.g. `Objects.requireNonNull` throwing `NullPointerException`, or `IllegalArgumentException`.
- B1 Correct signature `Loan borrow(Member m, Book b) throws BookOnLoanException, LoanLimitException` (or `throws LoanException`), with `@throws` documentation.
- B1 Caller with handlers in a sensible order (specific before general) using the fields, e.g. offering a reservation using the due date.
--- model
The two business failures are expected and recoverable (the user can reserve the book or return another), so they get checked exceptions under a common parent:

```java
class LoanException extends Exception {
    LoanException(String message) { super(message); }
}
class BookOnLoanException extends LoanException {
    private final LocalDate due;
    BookOnLoanException(Book b, LocalDate due) { super(b.title() + " is on loan until " + due); this.due = due; }
    LocalDate due() { return due; }
}
class LoanLimitException extends LoanException {
    private final int current;
    LoanLimitException(int current) { super("member already has " + current + " loans"); this.current = current; }
    int current() { return current; }
}
```

A `null` member or book means the calling code is wrong, so it is unchecked: the method starts with `Objects.requireNonNull(m, "m"); Objects.requireNonNull(b, "b");`.

```java
/** @throws BookOnLoanException if b is already on loan
 *  @throws LoanLimitException if m already has 5 loans
 *  @throws NullPointerException if m or b is null */
Loan borrow(Member m, Book b) throws BookOnLoanException, LoanLimitException { ... }
```

A caller:

```java
try {
    Loan l = library.borrow(member, book);
    show("Due back " + l.due());
} catch (BookOnLoanException e) {
    offerReservation(book, e.due());
} catch (LoanLimitException e) {
    show("You have " + e.current() + " loans; please return one first.");
}
```

The hierarchy lets a caller that does not care which failure occurred write a single `catch (LoanException e)`.
--- explanation
Strong answers justify each choice with the recoverable-versus-programming-error criterion and give the exceptions fields a handler actually uses.
:::

::: q written d3 id=ex-29 sec=4 marks=5
Explain what `try (BufferedReader r = new BufferedReader(new FileReader(p))) { return r.readLine(); }` guarantees, and why writing the same thing with `finally { r.close(); }` correctly is harder.
--- markscheme
- B1 `r` is closed on every exit from the body, normal return or exception; the `FileReader` inside is closed with it.
- B1 If the resource fails to initialise, it is not closed (nothing to close), but earlier resources are; resources close in reverse order.
- B1 If the body throws and `close()` also throws, the body's exception propagates and the close exception is suppressed, so the original cause is not lost.
- B1 With `finally`, the variable must be declared outside the `try` and tested for `null` (or the `try` nested), since the constructor may throw.
- B1 With `finally`, an exception from `close()` replaces the body's exception, losing the original cause, unless extra nesting is written.
--- model
`try`-with-resources guarantees that `r` is closed as soon as the body ends, whether `readLine()` returns a line or throws, and closing the `BufferedReader` closes the `FileReader` it wraps. If constructing a resource throws, that resource is not closed (it does not exist), but any resources declared before it are closed, in reverse order. If the body throws and then `close()` throws, the body's exception is the one that propagates, with the close failure attached as a suppressed exception, so nothing is lost. Any `catch` or `finally` on the statement runs after closing.

Writing it by hand is harder. The reader must be declared before the `try` so that `finally` can see it; if the constructor throws, it is unassigned, so the `finally` needs a `null` test or the code must be restructured. And if `readLine()` throws and then `close()` throws in `finally`, the second exception replaces the first: the real cause of the failure disappears. Fixing that needs another `try` inside the `finally` and manual use of `addSuppressed`, and with two resources the nesting doubles. The construct does all of this correctly by default.
--- explanation
The suppressed-exception point is the one most answers miss, and it is the main reason the construct exists.
:::
