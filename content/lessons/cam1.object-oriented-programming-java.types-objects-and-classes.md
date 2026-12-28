---
id: cam1.object-oriented-programming-java.types-objects-and-classes
title: Types, objects and classes
version: 1
updated: 2026-12-28
minutes: 120
---
# Objectives
- Explain the move from the functional style of Foundations of Computer Science to the imperative, object-oriented style of Java, and say what changes and what does not.
- Use Java's eight primitive types precisely: their sizes and ranges, integer overflow, integer division and remainder, widening and narrowing conversions, and floating-point rounding.
- Write methods with correct signatures, understand overloading and how Java chooses between overloads, and know why deep recursion fails in Java.
- Define a class with fields, methods and constructors, and distinguish a class from its objects (state, behaviour, identity).
- Write constructors that use `this`, chain with `this(...)`, and rely correctly on default field values and the order of initialisation.
- Distinguish primitive types from reference types, predict the effect of aliasing, `null`, `==` and `equals`, and explain why Java is always pass-by-value.
- Use `static` fields and methods correctly, and explain why a static method cannot use instance fields.

# Prerequisites
- Foundations of Computer Science in OCaml, especially the lesson on imperative features and references: OCaml's `ref` cells, aliasing and private state are the stepping stones to Java objects.
- Some experience of any imperative language (Python is fine) helps but is not required.
- Binary representation of integers and two's complement at A-level standard; it is revised briefly where needed.

# Why Java, and from functional to imperative
Object-Oriented Programming is the second programming course of the Cambridge Computer Science Tripos, taught in Java in the Lent term of Part IA, straight after Foundations of Computer Science. Its first lecture, "Types, Objects and Classes", has a precise job: to move you from the functional world of OCaml, where a program is an expression to be evaluated, to the imperative world, where a program is a sequence of statements that change **state**. Everything else in the course (encapsulation, inheritance, polymorphism, interfaces, generics, design patterns) is built on the ideas in this lesson, so precision here pays off for the whole term.

Why change language at all? Three reasons, all of which are examinable as discussion points.

1. **Most software in the world is imperative and object-oriented.** Java, C#, C++, Python, Kotlin and Swift all organise programs around objects that bundle data with the operations on it. You need to read and write that style fluently.
2. **Object orientation is a way of managing complexity.** A large program has thousands of pieces of state. Classes let you group state with the only code allowed to change it, give the group a name and a contract, and reason about each group separately. The previous course showed you a glimpse of this: a closure over a private reference, such as the bank account `make_account`, is an object in all but name.
3. **Java is statically typed, like OCaml.** Every expression has a type known before the program runs, and the compiler rejects type errors. So the discipline you learned in OCaml carries over; what changes is that Java usually makes you **write the types down** rather than inferring them.

Here is the same computation in both styles, the sum of the first $n$ squares:

```ocaml
let rec sumsq n = if n = 0 then 0 else n * n + sumsq (n - 1)
```

```java
static int sumSquares(int n) {
    int total = 0;
    for (int i = 1; i <= n; i++) {
        total += i * i;
    }
    return total;
}
```

The OCaml version is an expression defined by recursion; nothing changes. The Java version declares a **variable** `total`, a named box in memory, and updates it repeatedly with a loop. In OCaml this would need `let total = ref 0` and `total := !total + i * i`; in Java every local variable is mutable by default, and assignment is written with a single `=`. (Equality testing is `==`.) Comparing the two:

| | OCaml (Foundations) | Java (OOP) |
|---|---|---|
| Unit of program | expression, evaluated to a value | statement, executed for its effect |
| Names | immutable by default; mutation via `ref` | mutable by default; `final` forbids reassignment |
| Repetition | recursion (tail recursion as a loop) | `while` and `for` loops; recursion is possible but limited |
| Types | inferred | declared (local `var` inference exists but is limited) |
| Grouping | modules, records, closures | classes and objects |
| Functions | first-class values | methods belong to classes (lambdas came later) |

The lecture's phrase is "functions, methods and procedures". A **function** in the mathematical sense maps arguments to a result with no side effects. A **procedure** is a named sequence of commands that may change state and need not return anything. A Java **method** can be either: `Math.sqrt` behaves as a function, while `System.out.println` is a procedure whose return type is `void`. Good Java code still prefers function-like methods where it can, for all the reasons the Foundations course gave.

**Where it is examined.** Object-Oriented Programming is examined in Paper 1, in two questions alongside the Foundations questions. Questions on this material typically ask you to predict the output of a short program (overflow, integer division, aliasing, parameter passing, static counters), to write a small class with constructors and methods, to explain the difference between a class and an object or between primitive and reference types, and to compare Java with ML. Later lessons in this unit build on every one of these.

Pause and predict: in Java, what does `System.out.println(Integer.MAX_VALUE + 1)` print? Python would print 2147483648. Java does not.

# Values, variables and primitive types
A **variable** in Java is a named location that holds a value of a declared type. You must declare it before use, and the compiler checks every assignment against the declared type:

```java
int count = 0;        // declaration with initialisation
count = count + 1;    // assignment: count now holds 1
double ratio;         // declaration only
ratio = 0.75;
```

A **local** variable (one declared inside a method) has no default value. Reading it before assigning is a compile-time error, not a runtime surprise:

```text
Bad4.java:1: error: variable x might not have been initialized
```

This is Java's version of a guarantee OCaml gave you for free, since an OCaml `let` always binds a value.

## The eight primitive types
Java has exactly eight **primitive types**, whose values are stored directly in the variable, not as objects. Their sizes are fixed by the language specification, the same on every machine, which was one of Java's original selling points over C.

| Type | Size | Range or meaning | Default (for fields) |
|---|---|---|---|
| `byte` | 8 bits | $-128$ to $127$ | `0` |
| `short` | 16 bits | $-32768$ to $32767$ | `0` |
| `int` | 32 bits | $-2^{31}$ to $2^{31} - 1$, that is $-2147483648$ to $2147483647$ | `0` |
| `long` | 64 bits | $-2^{63}$ to $2^{63} - 1$ (about $\pm 9.2 \times 10^{18}$) | `0L` |
| `float` | 32 bits | IEEE 754 single precision, about 7 significant digits | `0.0f` |
| `double` | 64 bits | IEEE 754 double precision, about 15 to 16 significant digits | `0.0` |
| `char` | 16 bits | an unsigned UTF-16 code unit, `'\u0000'` to `'\uffff'` | `'\u0000'` |
| `boolean` | (unspecified) | `true` or `false`, and nothing else | `false` |

The four integer types use **two's complement**: an $n$-bit pattern $b_{n-1} \dots b_1 b_0$ represents

$$-b_{n-1} 2^{n-1} + \sum_{k=0}^{n-2} b_k 2^k,$$

so the top bit has negative weight. That is why the ranges are lopsided: there is one more negative value than positive, because zero takes one of the non-negative patterns.

Unlike C, a `boolean` is not a number: `if (1)` is a type error, and so is `int x = true`. Unlike OCaml, there is no `unit` type; a method that returns nothing has return type `void`, which is not a type of any value.

## Integer arithmetic: overflow, division, remainder
Integer arithmetic in Java is arithmetic **modulo $2^{32}$** for `int` (and $2^{64}$ for `long`), with results interpreted in two's complement. When a result is too big, it **wraps round silently**. No exception is thrown.

```java
System.out.println(Integer.MAX_VALUE);      // 2147483647
System.out.println(Integer.MAX_VALUE + 1);  // -2147483648
System.out.println(1_000_000 * 1_000_000);  // -727379968
System.out.println(1_000_000L * 1_000_000); // 1000000000000
System.out.println(Math.abs(Integer.MIN_VALUE)); // -2147483648
```

The answer to the opening prediction is $-2147483648$: adding 1 to the largest `int` gives the smallest. The product $10^{12}$ does not fit in an `int`, so Java keeps only the low 32 bits: $10^{12} \bmod 2^{32} = 3567587328$, which as a signed 32-bit value is $3567587328 - 2^{32} = -727379968$. Writing `1_000_000L` makes one operand a `long`, so the multiplication is done in 64 bits and the true answer appears. (Underscores in numeric literals are just for readability.) And `Math.abs(Integer.MIN_VALUE)` is negative, because $+2^{31}$ is not representable: a famous trap in hash-table code that uses `Math.abs(hashCode()) % n` as an index.

OCaml's `int` wraps round too (at 63 bits on a 64-bit machine), so this is not a Java peculiarity; Python is the odd one out, quietly switching to arbitrary-precision integers.

**Integer division truncates towards zero**, and the remainder takes the sign of the dividend, so that `(a / b) * b + a % b == a` always holds:

```java
System.out.println(7 / 2);    // 3
System.out.println(-7 / 2);   // -3
System.out.println(-7 % 2);   // -1
System.out.println(7.0 / 2);  // 3.5
```

So `-7 % 2` is $-1$, not 1. Testing for oddness with `n % 2 == 1` therefore fails for negative odd numbers; write `n % 2 != 0`. Python, by contrast, rounds division down (towards minus infinity), so `-7 // 2` is $-4$ there and `-7 % 2` is 1. Translating code between the two languages is a well-known source of bugs.

**Shifts** use only the low 5 bits of the shift distance for an `int` (6 for a `long`), so `1 << 40` is `1 << 8`, which is 256, while `1L << 40` is 1099511627776. The operator `>>` shifts right preserving the sign; `>>>` shifts right filling with zeros, which the stretch problem puts to good use.

## Floating point
`double` and `float` follow the IEEE 754 standard. They represent numbers as binary fractions with a fixed number of significant bits, so most decimal fractions, including 0.1, are **not representable exactly**:

```java
System.out.println(0.1 + 0.2);         // 0.30000000000000004
System.out.println(0.1 + 0.2 == 0.3);  // false
System.out.println(1 / 0.0);           // Infinity
System.out.println(0.0 / 0.0);         // NaN
```

Adding 0.1 ten times gives 0.9999999999999999, not 1. Never compare floating-point results with `==`; test whether they are within a small tolerance, and never use `double` for money (use `long` pence, or `BigDecimal`). Floating-point division by zero does not throw; it gives an infinity or NaN ("not a number"). Integer division by zero, in contrast, throws `ArithmeticException`.

## Conversions: widening and narrowing
Java converts automatically in the direction that cannot lose magnitude, called **widening**:

$$\texttt{byte} \to \texttt{short} \to \texttt{int} \to \texttt{long} \to \texttt{float} \to \texttt{double}, \qquad \texttt{char} \to \texttt{int}.$$

So `double d = 3;` is fine, and in `7.0 / 2` the `2` is widened to `2.0`. (Widening `int` or `long` to `float`, or `long` to `double`, keeps the magnitude but may lose low-order digits.)

The other direction, **narrowing**, needs an explicit **cast**, because it can lose information, and the compiler wants you to say that you accept the loss:

```java
System.out.println((int) 3.99);   // 3   (truncates towards zero)
System.out.println((int) -3.99);  // -3
System.out.println((byte) 200);   // -56
System.out.println((byte) 300);   // 44
System.out.println((short) 40000);// -25536
```

Casting a `double` to an `int` truncates towards zero. Casting between integer types keeps only the low bits: 200 in binary is `11001000`, which as a signed byte is $200 - 256 = -56$; 300 is $256 + 44$, and the 256 falls off the top. In general, casting an `int` $x$ to `byte` gives the unique value $y \in [-128, 127]$ with $y \equiv x \pmod{256}$, which is

$$y = x - 256 \left\lfloor \frac{x + 128}{256} \right\rfloor.$$

::: viz plot x=-300:300 y=-140:140 | The value of `(byte) x` for every integer x from -300 to 300. Trace along the curve to x = 200 and x = 300 and read off -56 and 44. Notice the sawtooth: the output climbs with x until it reaches 127, then jumps down by 256 to -128. Narrowing is arithmetic modulo 256, not clamping.
y = x - 256*floor((x + 128)/256)
:::

A subtle point: compound assignment operators such as `+=` include a hidden cast. `b = b + 300` does not compile when `b` is a `byte` (the right side is an `int`), but `b += 300` does, meaning `b = (byte) (b + 300)`. With `b` starting at 10, the result is `(byte) 310`, which is 54.

**Characters are numbers.** A `char` widens to `int`, so arithmetic on characters gives integers:

```java
char c = 'A';
System.out.println(c + 1);          // 66
System.out.println((char) (c + 1)); // B
System.out.println('a' + 'b');      // 195
System.out.println("" + 'a' + 'b'); // ab
```

The last two lines show how `+` decides what it means: it is string concatenation if **either** operand is a `String`, otherwise numeric addition, and it is evaluated left to right. So `"" + 1 + 2` is `"12"` but `1 + 2 + ""` is `"3"`.

Pause and predict: what does `(int) 1e10` give? (Casting a `double` that is too large for `int` gives the nearest representable value, `Integer.MAX_VALUE`, 2147483647; and `(int) Double.NaN` is 0. Floating-to-integer casts saturate; integer-to-integer casts wrap. Examiners like this contrast.)

# Control flow and methods
Java's control flow will look familiar from any imperative language; the points worth being exact about are the ones where Java differs from what you might expect.

- **`if (cond) stmt else stmt`** is a statement, not an expression. The condition must be a `boolean`. For a conditional **expression**, like OCaml's `if`, use `cond ? e1 : e2`.
- **`while (cond) body`** and **`do body while (cond);`** (which runs the body at least once).
- **`for (init; cond; update) body`**: the classic counting loop. Its variable, declared in `init`, is in scope only inside the loop.
- **Enhanced `for`**: `for (int x : arr) total += x;` visits each element of an array or collection.
- **`switch`**: chooses among cases. Modern Java's arrow form, `case 1 -> ...`, does not fall through; the old colon form does unless you write `break`. Pattern matching in `switch` (Java 21) is the nearest thing to OCaml's `match`.
- **`break`** leaves the innermost loop; **`continue`** skips to its next iteration; **`return`** leaves the method.

Increment operators deserve one warning. `i++` increments `i` and evaluates to the **old** value; `++i` increments and evaluates to the **new** value. Combining them in one expression is legal and confusing: with `x = 5`, the statement `x = x++ + ++x;` sets `x` to $5 + 7 = 12$ (the left operand reads 5 and bumps `x` to 6; the right bumps it to 7 and reads 7; then the assignment overwrites everything). Java, unlike C, defines this exactly (strictly left to right), but nobody should write it.

## Methods
A **method** is Java's unit of behaviour. Its **signature** is its name with the types of its parameters; its declaration also gives a return type and modifiers:

```java
static int gcd(int a, int b) {
    while (b != 0) {
        int t = a % b;
        a = b;
        b = t;
    }
    return a;
}
```

Every method lives inside a class. The keyword `static` (explained fully below) means this method belongs to the class itself and is called as `gcd(12, 18)` or `ClassName.gcd(12, 18)`, without needing an object. The return type `int` is checked: every path must `return` an `int`. A method with return type `void` returns nothing and is called for its effect.

Parameters behave like local variables initialised with copies of the arguments. In `gcd`, assigning to `a` and `b` changes only the method's own copies; the caller's variables are untouched. This is the first glimpse of **pass-by-value**, which section 6 explores properly for objects.

## Overloading
Java allows several methods with the **same name but different parameter types**. This is **overloading**, and the compiler chooses which one to call from the **static types** of the arguments:

```java
static void f(int x)    { System.out.println("int"); }
static void f(long x)   { System.out.println("long"); }
static void f(double x) { System.out.println("double"); }

f(3);     // int
f(3L);    // long
f(3.0f);  // double   (float widens to double)
f('x');   // int      (char widens to int)
```

When there is no exact match, Java picks the overload that needs the "smallest" widening: a `char` argument goes to `f(int)` because `char` widens to `int` before `long` or `double`, and a `float` goes to `f(double)` because there is no `f(float)`. The choice is made at **compile time**. Overloading is a convenience for offering one operation on several types (`Math.abs` has four overloads), and it is quite different from **overriding**, the run-time mechanism in the inheritance lesson.

The return type is not part of the signature: two methods that differ only in return type are a compile-time error, because a call such as `g(3);` would be ambiguous.

## Recursion in Java
Java methods may call themselves, and recursion is the natural way to write tree algorithms in any language:

```java
static long fact(int n) { return n == 0 ? 1 : n * fact(n - 1); }
// fact(20) = 2432902008176640000
// fact(21) = -4249290049419214848   (overflowed)
```

Two differences from OCaml matter. First, overflow: $20! \approx 2.4 \times 10^{18}$ fits in a `long`, but $21! \approx 5.1 \times 10^{19}$ does not, so `fact(21)` silently returns a negative number. Second, **Java does not guarantee tail-call optimisation**. Every call pushes a stack frame, even a call in tail position, and recursion a few thousand levels deep (the exact limit depends on the stack size and the frame size) throws `StackOverflowError`. The OCaml lesson's advice, "make it tail recursive and it runs in constant space", does not transfer: in Java, iterate with a loop when the depth can be large.

# Classes as custom types
Primitive types describe single numbers, characters and truth values. Real programs need richer data: a point in the plane, a library book, a bank account. A **class** is a user-defined type that bundles

- **fields** (also called instance variables): the data each value of the type carries, and
- **methods**: the operations on that data,

behind one name. Here is a class for points in the plane:

```java
public class Point {
    double x, y;

    Point(double x, double y) {
        this.x = x;
        this.y = y;
    }

    Point() {
        this(0.0, 0.0);
    }

    double distanceTo(Point other) {
        double dx = x - other.x, dy = y - other.y;
        return Math.sqrt(dx * dx + dy * dy);
    }

    void translate(double dx, double dy) {
        x += dx;
        y += dy;
    }

    public String toString() {
        return "(" + x + ", " + y + ")";
    }
}
```

## Class versus object
The single most important distinction in the course:

- A **class** is a **description**: a blueprint or template saying what fields every instance has and what methods can be applied to it. There is one `Point` class.
- An **object** is an **instance** of a class: a region of memory, created at run time, holding its own values of the fields. There can be any number of `Point` objects.

An analogy: the class is the architect's drawing; each object is a house built from it. Every house has its own front door colour (field values), but they all share the same design (methods), and repainting one door does not change the others.

Every object has three things, and examiners like you to name them:

1. **State**: the current values of its fields, such as `x = 3.0, y = 4.0`.
2. **Behaviour**: what its methods do, defined once in the class.
3. **Identity**: it is a distinct object even if another object has the same state. Two `Point` objects both at $(4, 5)$ are two objects.

Objects are created with the keyword **`new`**, which allocates memory for the fields on the **heap**, runs a constructor to initialise them, and returns a **reference** to the new object:

```java
Point p = new Point(3, 4);
Point o = new Point();
System.out.println(p + " " + o + " " + p.distanceTo(o));
// (3.0, 4.0) (0.0, 0.0) 5.0
```

The `int` arguments 3 and 4 are widened to `double`. String concatenation calls each object's `toString` method automatically. And `p.distanceTo(o)` **sends a message** to `p`: inside `distanceTo`, the bare names `x` and `y` mean `p`'s fields, while `other.x` means `o`'s. That is the essence of an **instance method**: it always runs on behalf of a particular object, the **receiver**, available inside the method as `this`.

Compare OCaml. A record type `type point = { x : float; y : float }` plus separate functions `distance : point -> point -> float` gives the same data and operations, but they are not tied together: any code anywhere may build or take apart a `point`. A class makes the data and its operations a single unit, and (as the next lesson on encapsulation shows) lets the class decide who may touch the fields. The "closure over private references" from the imperative features lesson was the functional programmer's way to get the same effect.

## Methods that change state and methods that do not
`distanceTo` is a **query**: it computes a result and changes nothing, like a pure function. `translate` is a **command**: it returns `void` and changes the receiver's fields. Keeping the two kinds separate (a method either answers a question or changes state, not both) is a design principle called **command-query separation**, and it makes code much easier to reason about. Some classes have no commands at all; their objects can never change after construction. Those **immutable** classes, such as `String`, are the subject of the next lesson.

Pause and predict: after `Point q = p; q.translate(1, 1);`, what is `p`? (Answer in section 6: `p` and `q` name the same object.)

# Constructors and initialisation
A **constructor** is a special method-like block that initialises a new object. It has the **same name as the class** and **no return type** (not even `void`). It runs exactly once per object, as part of `new`.

## `this`
Inside a constructor or instance method, **`this`** is a reference to the object being constructed or acted on. It is needed when a parameter has the same name as a field:

```java
Point(double x, double y) {
    this.x = x;   // field x  :=  parameter x
    this.y = y;
}
```

Without `this.`, the statement `x = x;` would assign the parameter to itself (the parameter **shadows** the field) and leave the field at its default value. Compilers do not reject this, and it is a classic bug.

## Default constructor and overloading
If a class declares **no** constructor at all, Java supplies a **default constructor** with no parameters that leaves every field at its default value. As soon as you write **any** constructor, the default one disappears. So with

```java
class Cell { int v; Cell(int v) { this.v = v; } }
```

the expression `new Cell()` is a compile-time error:

```text
error: constructor Cell in class Cell cannot be applied to given types;
  required: int
  found:    no arguments
```

Constructors can be **overloaded** like methods, with different parameter lists. `Point` has two. A call `new Point(1)` matches neither, and the compiler says so ("no suitable constructor found for Point(int)").

## Chaining with `this(...)`
One constructor can call another of the same class with `this(arguments)`, which must be the **first statement** of the constructor. `Point()` delegates to `Point(double, double)` with `this(0.0, 0.0)`. Chaining keeps all the initialisation logic, and any checks, in one place: if you later add validation to the two-argument constructor, the no-argument one gets it automatically.

## Default values and the order of initialisation
Fields, unlike local variables, are **always initialised**. Before any of your code runs, every field is set to its default: `0` for numeric types, `false` for `boolean`, `'\u0000'` for `char`, and `null` for every reference type. A class with fields of types `int`, `double`, `boolean`, `char`, `String` and `int[]` and no constructor prints `0 0.0 false 0 null null` for them.

When `new C(args)` runs, the order is:

1. Memory is allocated and every field is set to its default value.
2. The chosen constructor starts. If its first statement is `this(...)`, that other constructor runs first, by these same rules.
3. In the constructor that does **not** begin with `this(...)`, the superclass constructor runs (implicitly `super()`; the inheritance lesson explains), and then **the field initialisers** (such as `int a = 10;`) run, in the order written.
4. Then the rest of that constructor's body runs, and control returns to any constructor that delegated to it, which finishes its own body.

The following program makes the order visible, and is exactly the kind of thing a Tripos question asks you to trace:

```java
public class Order {
    static int created = 0;
    int a = 10;
    int b;

    Order() {
        this(5);
        System.out.println("Order() a=" + a + " b=" + b);
    }

    Order(int b) {
        System.out.println("Order(int) before: a=" + a + " b=" + this.b);
        this.b = b + a;
        created++;
        System.out.println("Order(int) after: b=" + this.b + " created=" + created);
    }

    public static void main(String[] args) {
        Order x = new Order();
        Order y = new Order(1);
        System.out.println(x.b + y.b + created);
    }
}
```

::: viz steps | Tracing `new Order()` then `new Order(1)`. Press Next and, at each step, say which constructor is running and what the fields hold. Notice that the field initialiser `a = 10` has already run when `Order(int)` starts, and that `Order()`'s own body runs last.
`new Order()`: memory allocated, fields defaulted: `a = 0`, `b = 0`.

`Order()` begins with `this(5)`, so control passes straight to `Order(int)` with parameter `b = 5`.
--- step
`Order(int)` does not start with `this(...)`, so the field initialisers run now: `a = 10`.

It prints `Order(int) before: a=10 b=0`. Note `this.b` (the field) is still 0; the parameter `b` is 5.
--- step
`this.b = b + a` stores $5 + 10 = 15$ in the field. The **static** field `created` goes from 0 to 1.

It prints `Order(int) after: b=15 created=1`.
--- step
Back in `Order()`, which finishes its body: prints `Order() a=10 b=15`.

The object `x` now has `a = 10`, `b = 15`.
--- step
`new Order(1)`: fresh object, defaults, then initialiser `a = 10`. Prints `Order(int) before: a=10 b=0`.

`this.b = 1 + 10 = 11`; `created` becomes 2 (it is shared by all objects). Prints `Order(int) after: b=11 created=2`.
--- step
Finally `x.b + y.b + created` is $15 + 11 + 2 = 28$, and all three operands are `int`, so `28` is printed (numeric addition, not concatenation).
:::

## What a constructor is for
A constructor's real purpose is to put the object into a **valid state**, so that every method can rely on it. For a fraction class, the constructor should reject a zero denominator and store the fraction in lowest terms with a positive denominator. Then equality of fractions is just equality of fields, and no method ever needs to worry about $\frac{2}{-4}$. Worked example 3 builds this class. The property "every object of this class is always in a valid state" is a **class invariant**, and the next lesson makes it the centre of class design.

# References, null and pass-by-value
## Primitive types and reference types
Every Java type is either one of the eight **primitive types** or a **reference type**: every class (including `String`), every array type, every interface. The difference is what a variable holds.

- A variable of primitive type holds the **value itself**: `int n = 7;` puts the bits of 7 in `n`.
- A variable of reference type holds a **reference** to an object on the heap, or the special value `null`. `Point p = new Point(3, 4);` puts the object's fields on the heap and, in `p`, a reference (in practice, something like an address) through which the object is reached.

::: viz svg | Stack and heap after `int n = 7; Point p = new Point(3, 4); Point q = p; Point r = new Point(3, 4);`. The stack frame holds the variables; the heap holds the objects. Notice that p and q hold the same arrow, while r points at a different object with equal fields: p == q is true, p == r is false.
<svg viewBox="0 0 520 230" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="14" fill="none" stroke="currentColor">
<defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="currentColor" stroke="none"/></marker></defs>
<text x="40" y="20" fill="currentColor" stroke="none">Stack (main's frame)</text>
<text x="320" y="20" fill="currentColor" stroke="none">Heap</text>
<rect x="20" y="35" width="170" height="180"/>
<text x="35" y="65" fill="currentColor" stroke="none">n</text><rect x="70" y="47" width="90" height="28"/><text x="110" y="66" fill="currentColor" stroke="none">7</text>
<text x="35" y="110" fill="currentColor" stroke="none">p</text><rect x="70" y="92" width="90" height="28"/><circle cx="115" cy="106" r="3" fill="currentColor"/>
<text x="35" y="150" fill="currentColor" stroke="none">q</text><rect x="70" y="132" width="90" height="28"/><circle cx="115" cy="146" r="3" fill="currentColor"/>
<text x="35" y="190" fill="currentColor" stroke="none">r</text><rect x="70" y="172" width="90" height="28"/><circle cx="115" cy="186" r="3" fill="currentColor"/>
<rect x="300" y="70" width="150" height="60"/><text x="310" y="90" fill="currentColor" stroke="none">Point</text><text x="310" y="115" fill="currentColor" stroke="none">x = 3.0   y = 4.0</text>
<rect x="300" y="160" width="150" height="60"/><text x="310" y="180" fill="currentColor" stroke="none">Point</text><text x="310" y="205" fill="currentColor" stroke="none">x = 3.0   y = 4.0</text>
<line x1="118" y1="106" x2="298" y2="95" marker-end="url(#ar)"/>
<line x1="118" y1="146" x2="298" y2="110" marker-end="url(#ar)"/>
<line x1="118" y1="186" x2="298" y2="190" marker-end="url(#ar)"/>
</svg>
:::

## Aliasing
Assignment copies what the variable holds. For a primitive, that is the value, so the two variables are independent afterwards. For a reference, it is the **reference**, so both variables now lead to the **same object**:

```java
Point q = p;
q.translate(1, 1);
System.out.println(p);   // (4.0, 5.0)
```

This is aliasing, exactly as with OCaml's `let q = p` for a `ref` cell. Arrays are objects too, so `int[] arr2 = arr; arr2[0] = 99;` changes `arr[0]` to 99. To get an independent copy you must create a new object (with a constructor, a copy method or `arr.clone()`).

## `==` versus `equals`
For references, **`==` compares references**: it is true only if both sides refer to the same object (identity, like OCaml's `==`). To compare **contents** you call the method **`equals`**, which each class may define (like OCaml's `=`):

```java
Point r = new Point(4, 5);
System.out.println((p == r) + " " + (p == q) + " " + p.equals(r));
// false true false
```

Why is `p.equals(r)` false, when both are at $(4, 5)$? Because `Point` does not define `equals`, it inherits the default from `Object`, which is just `==`. A class that wants equality of contents must override `equals` (and `hashCode`), a topic for the inheritance and collections lessons. For `String`, `equals` is already defined to compare characters, and you must always use it:

```java
String s1 = "hi", s2 = "hi", s3 = new String("hi");
System.out.println((s1 == s2) + " " + (s1 == s3) + " " + s1.equals(s3));
// true false true
```

`s1 == s2` happens to be true because identical string literals are **interned**: the compiler stores one shared copy. `new String("hi")` forces a new object, so `==` is false. Code that compares strings with `==` therefore works in simple tests and fails on strings read from input, which is why it is a classic exam trap. The **wrapper classes** (`Integer`, `Double` and so on, which box a primitive as an object) have the same trap: `Integer i1 = 127, i2 = 127;` gives `i1 == i2` true, because Java caches the boxes for $-128$ to $127$, but with 128 the same test gives false. Use `equals`, or unbox to `int`.

## `null`
A reference variable may hold **`null`**, meaning "refers to no object". It is the default value of every reference field. Using a null reference to reach a field or call a method throws `NullPointerException`; modern Java even explains which reference was null:

```text
Cannot read field "x" because "n" is null
```

Tony Hoare, who introduced null references in 1965, later called them his "billion-dollar mistake". OCaml has no null at all: a value that might be absent has type `'a option` and the compiler forces you to handle `None`. Java's closest equivalent is the `Optional` class.

## Java is always pass-by-value
When you call a method, each argument expression is evaluated and its **value is copied** into the parameter. That is **pass-by-value**, and Java has no other mechanism. The confusion comes from what is copied when the argument has a reference type: the **reference**, not the object. So:

```java
static void swap(int a, int b)   { int t = a; a = b; b = t; }
static void shift(Point p)       { p.translate(1, 0); }
static void replace(Point p)     { p = new Point(9, 9); }
```

- `swap(a, b)` swaps the method's own copies; the caller's `a` and `b` keep their values (`1 2` is printed afterwards).
- `shift(p)` receives a copy of the reference, which leads to the **same object**, so translating it is visible to the caller: `(4.0, 5.0)` becomes `(5.0, 5.0)`.
- `replace(p)` points its **own copy** of the reference at a new object. The caller's variable still refers to the old object, which is unchanged: `p` is still `(5.0, 5.0)`.

The precise slogan is: **Java passes references by value.** A method can change the object you pass it, but it can never make your variable refer to a different object. In a true pass-by-reference language (C++ with `&` parameters, or Pascal's `var`), `replace` would change the caller's variable and `swap` would work.

::: viz steps | Tracing `int r = bump(n, b);` with `int n = 1; Box b = new Box(1);` and `static int bump(int n, Box b) { n++; b.v++; b = new Box(100); b.v++; return n; }`. At each step, decide which changes the caller will see. The program prints `1 2 2`.
Call: the value of `n` (1) is copied into parameter `n`; the value of `b` (a reference to the box holding 1) is copied into parameter `b`.

Caller: `n = 1`, `b` refers to box A with `v = 1`.
--- step
`n++`: the parameter becomes 2. The caller's `n` is a different variable and stays 1.
--- step
`b.v++`: follow the copied reference to box A and increment its field: A now has `v = 2`. The caller shares box A, so the caller **will** see this.
--- step
`b = new Box(100)`: the parameter now refers to a new box B. The caller's `b` still refers to A.
--- step
`b.v++`: B's field becomes 101. Nobody outside the method can reach B, so this change is invisible and B becomes garbage when the method returns.
--- step
`return n` returns 2. The caller prints `n`, `b.v`, `r`: **1 2 2**.
:::

# Static data and methods
Fields and methods are normally **instance members**: each object has its own copy of each field, and each instance method runs on behalf of a receiver. The keyword **`static`** makes a member belong to the **class itself** instead.

- A **static field** exists **once**, however many objects there are (even zero). All objects share it. It is created when the class is loaded.
- A **static method** has **no receiver**: there is no `this`. It is called through the class name, `Math.max(3, 8)`, and can use only its parameters, local variables and other static members.

A typical use is a counter that issues each object a unique identifier:

```java
public class Book {
    private static int nextId = 1;
    private final int id;
    private final String title;
    private int loans;

    public Book(String title) {
        this.title = title;
        this.id = nextId;
        nextId++;
    }

    public void lend() { loans++; }
    public int getId() { return id; }
    public int getLoans() { return loans; }
    public static int booksCreated() { return nextId - 1; }
    public String toString() { return "#" + id + " " + title + " (" + loans + " loans)"; }
}
```

Creating three books and lending the second twice and the third once prints

```text
#1 SICP (0 loans); #2 CLRS (2 loans); #3 TAPL (1 loans); created 3
```

Each book has its own `id`, `title` and `loans` (instance fields), but there is one `nextId`, which every constructor call reads and advances. The method `booksCreated` is static because it is a question about the class, not about any one book. The `final` on `id` and `title` means they must be assigned exactly once, in the constructor, and never again; it is Java's way of asking for OCaml's default.

Compare with OCaml: a static field is like a top-level `let counter = ref 0` that the class's code shares (the `shared` counter from the imperative features lesson), while each object's instance fields are like the private `ref` cells created afresh by each call of a factory such as `make_account`.

**Why a static method cannot use instance fields.** A static method runs without a receiver, so a bare field name such as `count` would have to mean "the `count` of which object?", and there is no answer. The compiler rejects it:

```text
Bad.java:3: error: non-static variable count cannot be referenced from a static context
  static void inc() { count++; }
                      ^
```

The fix is either to make the method an instance method, or to pass the object as a parameter and write `obj.count++`. Conversely, an instance method **can** use static members freely, since they exist independently of any object.

**`main`.** Every Java program starts at `public static void main(String[] args)`. It must be static because when the program starts, no objects exist yet: the JVM calls `main` through the class. A common beginner's pattern, writing everything as static methods called from `main`, is really procedural programming in Java syntax; it works, but it is not object-oriented design, and the course will push you away from it.

**When to use static.** Use static methods for operations that do not depend on any object's state: mathematical functions (`Math.sqrt`), factory methods, utilities. Use static fields for genuine class-wide data: counters, constants (`static final double G = 9.81;`), caches. Mutable static fields are global variables in disguise, with all their problems: any code can change them, tests interfere with each other, and they are shared by every thread. Use them sparingly.

Pause and predict: if you create 1000 `Book` objects, how many `nextId` variables exist, and how many `loans` variables? (One, and 1000.)

# How this is examined
Questions on this lecture appear as parts of the Object-Oriented Programming questions in Paper 1. Here is a method for each common type.

**1. "What does this program print?"** Work line by line, keeping two columns: the **stack** (each variable and its current value, with references drawn as arrows) and the **heap** (each object with its fields). For arithmetic, decide the type of every subexpression first: `int` or `long`, integer or floating, numeric or string `+`. Check for overflow, integer division, narrowing casts and the sign of `%`. For method calls, copy the argument values into the parameters and remember that reassigning a parameter never affects the caller.

**2. "Write a class to represent ..."** Decide the fields (and make them `private`, as the next lesson explains), write constructors that establish a valid state (validate arguments, normalise representation, chain with `this(...)`), then queries and commands. Give a `toString`. State the class invariant in a comment. Use `static` only for genuinely class-wide data.

**3. "Explain the difference between ..."** The standard pairs are: class and object; primitive and reference types; `==` and `equals`; static and instance members; overloading and overriding; pass-by-value and pass-by-reference. For each, give a one-sentence definition of both, then a tiny example that shows the difference, such as the `swap` and `shift` methods.

**4. "Compare Java with ML."** Organise your answer around the table in section 1: mutability by default, statements versus expressions, declared versus inferred types, null versus option, tail calls, and closures versus objects. Give a concrete code fragment for at least one point.

Precision is rewarded. "Java passes objects by reference" is a common answer and it is **wrong**; "Java passes everything by value, and for objects the value passed is a reference" earns the mark.

# Worked examples
::: example d1 | Predicting primitive arithmetic
State what each line prints, with a reason.

```java
System.out.println(17 / 5 + 17 % 5);
System.out.println(-17 / 5 + " " + -17 % 5);
System.out.println(Integer.MAX_VALUE * 2);
System.out.println((byte) 130);
System.out.println(1 + 2 + "3" + 4 + 5);
System.out.println((int) 'a' + (char) 98);
```
--- solution
1. `17 / 5` is 3 (integer division) and `17 % 5` is 2, so it prints **5**.
2. Division truncates towards zero, so `-17 / 5` is $-3$, and the remainder has the dividend's sign, so `-17 % 5` is $-2$ (check: $-3 \times 5 + (-2) = -17$). It prints **-3 -2**.
3. $2 \times (2^{31} - 1) = 2^{32} - 2$, which wraps to $-2$. It prints **-2**.
4. 130 is $256 - 126$, so the low 8 bits as a signed byte give $130 - 256 = -126$. It prints **-126**.
5. Left to right: `1 + 2` is the `int` 3; `3 + "3"` is `"33"`; then `"334"`, then `"3345"`. It prints **3345**.
6. `(int) 'a'` is 97 and `(char) 98` is `'b'`, but `int + char` is numeric addition, so the `char` widens back to 98: it prints **195**.

All six were checked by compiling and running them with OpenJDK 21.
:::

::: example d2 | Tracing pass-by-value
What does this program print? Explain each value.

```java
static class Box { int v; Box(int v) { this.v = v; } }
static int bump(int n, Box b) { n++; b.v++; b = new Box(100); b.v++; return n; }

int n = 1; Box b = new Box(1);
int r = bump(n, b);
System.out.println(n + " " + b.v + " " + r);
Box c = b; c.v = c.v * 10;
System.out.println(b.v);
```
--- solution
First line: **1 2 2**.

- `n` is 1: the method incremented its own copy of `n`.
- `b.v` is 2: the method received a copy of the reference to the caller's box and incremented that box's field. Reassigning the parameter to a new box afterwards does not affect the caller's variable, and the increment to 101 happened in a box the caller cannot reach.
- `r` is 2: the method returned its incremented copy.

Second line: **20**. `c = b` copies the reference, so `c` and `b` are aliases for one box; setting `c.v` to $2 \times 10$ is seen through `b`.

The general rule: a method can change an object it is given, but cannot change which object the caller's variable refers to.
:::

::: example d2 | A fraction class with a valid-state constructor
Write a class `Fraction` with `long` fields for numerator and denominator. Constructors: `Fraction(long num, long den)`, which rejects a zero denominator with `IllegalArgumentException` and stores the fraction in lowest terms with a positive denominator; and `Fraction(long whole)`. Methods: `plus`, `times` (returning new fractions) and `toString` (printing `3` rather than `3/1`). Show the output for $-6/8$, $5/12$ and $3$.
--- solution
```java
public class Fraction {
    private final long num, den;

    public Fraction(long num, long den) {
        if (den == 0) throw new IllegalArgumentException("zero denominator");
        if (den < 0) { num = -num; den = -den; }
        long g = gcd(Math.abs(num), den);
        this.num = num / g;
        this.den = den / g;
    }

    public Fraction(long whole) { this(whole, 1); }

    private static long gcd(long a, long b) { return b == 0 ? a : gcd(b, a % b); }

    public Fraction times(Fraction o) { return new Fraction(num * o.num, den * o.den); }
    public Fraction plus(Fraction o) {
        return new Fraction(num * o.den + o.num * den, den * o.den);
    }

    public String toString() { return den == 1 ? "" + num : num + "/" + den; }
}
```

Design points to state in an answer:

- **The constructor establishes the invariant** "`den > 0` and `gcd(|num|, den) = 1`". Every other method can rely on it, and `plus` and `times` preserve it automatically because they build their results with the same constructor.
- `Fraction(long)` **chains** with `this(whole, 1)` so the logic exists once.
- `gcd` is **static and private**: it uses no object state, and it is a helper, not part of the interface. Note `gcd(0, d) = d`, so zero is stored as $0/1$.
- Fields are `final`, and the methods return new objects rather than changing the receiver, so fractions are immutable.

With `a = new Fraction(6, -8)`, `b = new Fraction(5, 12)` and `c = new Fraction(3)`, printing `a`, `b`, `c` gives `-3/4 5/12 3`. Then `a.plus(b)` is $-\frac{9}{12} + \frac{5}{12} = -\frac{1}{3}$, `a.times(b)` is $-\frac{15}{48} = -\frac{5}{16}$, and `a.times(c).plus(new Fraction(9, 4))` is $-\frac{9}{4} + \frac{9}{4}$, printed as `0`. (All output from a run.) One limitation worth mentioning: the products in `plus` and `times` can overflow `long` for large numerators; a production class would use `BigInteger`.
:::

::: example d2 | Static versus instance
In the `Book` class from the lesson, three books are created and the second is lent twice and the third once. (a) Give the output of printing them and `Book.booksCreated()`. (b) Explain what would go wrong if `nextId` were an instance field. (c) Why is `booksCreated` static, and could `lend` be static?
--- solution
(a) `#1 SICP (0 loans); #2 CLRS (2 loans); #3 TAPL (1 loans); created 3`. Each constructor call copies the current shared `nextId` into the new book's own `id`, then advances the shared counter.

(b) Each new object would get its own `nextId`, initialised to 1 by its field initialiser, so every book would receive id 1 and the counter would never advance across objects. The whole point is that there is **one** counter for the class.

(c) `booksCreated` answers a question about the class, needing no particular book, so it is static and is called as `Book.booksCreated()`. `lend` changes one particular book's `loans`; as a static method it would have no receiver, so `loans++` would be rejected with "non-static variable loans cannot be referenced from a static context". It must be an instance method.
:::

::: example d3 | The order of initialisation
For the class `Order` in section 5, give the exact output of `main` and explain why the field initialiser `a = 10` has already taken effect when `Order(int)` prints its first line, but `this.b` is still 0.
--- solution
Output (from a run):

```text
Order(int) before: a=10 b=0
Order(int) after: b=15 created=1
Order() a=10 b=15
Order(int) before: a=10 b=0
Order(int) after: b=11 created=2
28
```

Explanation. `new Order()` allocates an object with all fields at their defaults (`a = 0`, `b = 0`). The constructor `Order()` begins with `this(5)`, so it hands over immediately to `Order(int)`. That constructor does not begin with `this(...)`, so after the implicit `super()` call it runs the **field initialisers**, setting `a` to 10, and only then executes its body. So the first print sees `a = 10`; but `b` has no initialiser, so the field is still at its default 0 (the expression `this.b` reads the field; plain `b` would be the parameter, 5). The body sets the field to $5 + 10 = 15$ and increments the static `created` to 1. Control returns to `Order()`, whose body prints its line. The second object goes through the same steps with parameter 1, giving `b = 11`, and `created` becomes 2 because it is shared. The final expression is `int + int + int`, so it prints $15 + 11 + 2 = 28$. If any operand had been a `String` the result would have been a concatenation instead.

The rule to quote: initialisers run exactly once per object, in the constructor that does not delegate with `this(...)`, after the superclass constructor and before the rest of the body.
:::

::: stretch | The midpoint that overflows
A Java binary search computes `int mid = (lo + hi) / 2;` where `0 <= lo <= hi <= Integer.MAX_VALUE` are array indices. (a) Show that this fails for `lo = 1500000000`, `hi = 2000000000`, giving the value computed. (b) Prove that `lo + (hi - lo) / 2` always gives $\lfloor (lo + hi)/2 \rfloor$ without overflow. (c) Explain why `(lo + hi) >>> 1` also works, even though `lo + hi` overflows.
--- solution
(a) The true sum is $3.5 \times 10^9$, which exceeds $2^{31} - 1 = 2147483647$. In 32-bit two's complement it wraps to $3500000000 - 2^{32} = -794967296$, and dividing by 2 (truncating towards zero) gives **-397483648**, a negative index. The array access would throw `ArrayIndexOutOfBoundsException`. This bug sat in the binary search of the Java standard library for about nine years before it was reported in 2006, because nobody tested arrays with more than $2^{30}$ elements.

(b) Since $0 \le lo \le hi \le 2^{31} - 1$, the difference $hi - lo$ lies in $[0, 2^{31} - 1]$, so it does not overflow. Then $(hi - lo)/2$ is $\lfloor (hi - lo)/2 \rfloor$ (truncation equals floor for non-negative values), at most $hi - lo$, so $lo + \lfloor (hi-lo)/2 \rfloor \le hi$ is representable. Finally $lo + \lfloor (hi - lo)/2 \rfloor = \lfloor (2 lo + hi - lo)/2 \rfloor = \lfloor (lo + hi)/2 \rfloor$, because adding the integer $lo$ commutes with the floor. For the example it gives **1750000000**.

(c) Both operands are non-negative and below $2^{31}$, so the **mathematical** sum $s = lo + hi$ lies in $[0, 2^{32} - 2]$: it fits in 32 bits as an **unsigned** number. Java's `int` addition produces exactly those 32 bits (it only reads them as signed). The operator `>>>` shifts right by one, inserting a 0 at the top, which computes $\lfloor s/2 \rfloor$ of the unsigned value; the result is at most $2^{31} - 1$, so its top bit is 0 and it reads correctly as a non-negative `int`. For the example: also **1750000000**. A randomised test of ten million pairs found no disagreement between either fix and the exact answer computed in `long`. The lesson: the type `int` is not the integers, and a correctness proof must check that intermediate values stay in range.
:::

# Common mistakes
- **Assuming integers never overflow.** `int` arithmetic wraps modulo $2^{32}$ silently. Use `long` (with an `L` on a literal) or check ranges.
- **Forgetting integer division.** `1 / 2` is 0, so `double half = 1 / 2;` stores 0.0. Write `1.0 / 2`.
- **Testing oddness with `n % 2 == 1`.** It fails for negative `n`, where the remainder is $-1$.
- **Comparing doubles with `==`.** `0.1 + 0.2 == 0.3` is false.
- **Confusing narrowing rules.** Integer-to-integer casts keep the low bits and wrap; `double`-to-`int` casts truncate towards zero and saturate at the range ends.
- **Writing `x = x;` in a constructor.** The parameter shadows the field; write `this.x = x;`.
- **Expecting the default constructor after writing another constructor.** It disappears as soon as you declare any constructor.
- **Comparing strings with `==`.** It compares references; use `equals`.
- **Saying "Java passes objects by reference".** Java passes everything by value; for objects the value is a reference. A method cannot make the caller's variable refer to a different object.
- **Using instance fields in a static method**, including `main`. There is no `this` in a static context.
- **Thinking a class and an object are the same thing.** The class is the template; objects are instances created with `new`, each with its own state and identity.
- **Relying on deep recursion.** Java does not optimise tail calls; deep recursion throws `StackOverflowError`.

# Exam technique
- For output questions, write down the **type** of each subexpression before its value. Most traps (overflow, integer division, string `+`, `char` arithmetic) are decided by types.
- Draw stack and heap boxes for any question with objects. Aliasing and pass-by-value questions become mechanical.
- When writing a class, start by stating the invariant in a comment, then make every constructor establish it. Examiners give credit for explicit reasoning about validity.
- Use the exact terms: instance variable or field, method, constructor, receiver, `this`, static, reference, `null`, overloading, primitive type, reference type.
- When asked to compare with ML, give both sides: what Java gains (familiar loops, efficient in-place update, objects) and what it loses (default mutability, null, no tail calls, more type annotations).
- Keep code short and compilable. A missing semicolon is rarely penalised; a wrong type or a missing `return` on some path may be.

# Board notes
This lesson follows the first lecture of the Cambridge Computer Science Tripos Part IA course Object-Oriented Programming, "Types, Objects and Classes": moving from functional to imperative, functions, methods and procedures, control flow, values, variables and types, primitive types, classes as custom types, objects versus classes, class definition, constructors, and static data and methods. The course's third lecture, "Pointers, References and Memory", treats reference types, pass-by-value and the stack and heap in more depth; this app has no separate lesson for it, so the essentials are included here, and the encapsulation lesson continues with aliasing and defensive copying. The course uses a recent long-term-support Java; everything here works in Java 17 and Java 21, and all code was run on OpenJDK 21. A-level Computer Science (AQA 7517, OCR H446) covers classes, objects and instantiation in pseudocode or a language of the centre's choice; the Tripos demands much more precision about types, conversions and parameter passing, and expects comparison with ML.

# Connections
- **Imperative features and references (Foundations):** OCaml `ref` cells, aliasing, `=` versus `==`, and closures over private state are the direct ancestors of Java fields, references, `equals` versus `==`, and objects.
- **Encapsulation and immutability:** the next lesson makes fields `private`, states class invariants formally, and shows how aliasing breaks encapsulation unless you copy defensively.
- **Inheritance and polymorphism:** constructors chain to superclass constructors with `super(...)`; overriding (run-time choice) contrasts with overloading (compile-time choice) from this lesson.
- **Generics and collections:** primitive types cannot be type arguments, which is why `List<Integer>` boxes values, and why the `Integer` cache and `==` trap matter.
- **Digital Electronics and Computer Architecture:** two's complement, fixed-width arithmetic and IEEE 754 floating point are implemented in hardware; Java exposes their behaviour exactly.
- **Algorithms 1:** binary search and the overflow-safe midpoint from the stretch problem.

# Summary
- Java is imperative and object-oriented: programs are statements that change state, variables are mutable by default, and types are declared and checked statically.
- The eight primitive types have fixed sizes; `int` and `long` arithmetic wraps modulo $2^{32}$ and $2^{64}$; integer division truncates towards zero and `%` takes the sign of the dividend; floating point is inexact.
- Widening is automatic; narrowing needs a cast. Integer narrowing keeps the low bits; floating-to-integer narrowing truncates and saturates. `+=` hides a cast.
- Methods have signatures; overloading picks a method at compile time from the static argument types; the return type is not part of the signature; Java does not optimise tail calls.
- A class is a template of fields and methods; an object is an instance with state, behaviour and identity, created with `new`.
- Constructors have the class's name and no return type; `this` names the current object; `this(...)` chains; the default constructor exists only if you write none; fields get default values, and initialisers run before the body of the non-delegating constructor.
- Primitive variables hold values; reference variables hold references or `null`. Assignment of a reference creates an alias. `==` tests identity; `equals` tests contents.
- Java is always pass-by-value; for objects the value passed is a reference, so methods can change the object but not the caller's variable.
- Static fields exist once per class; static methods have no receiver and cannot use instance members; `main` is static.

# Sources
- University of Cambridge Department of Computer Science and Technology, Object-Oriented Programming course page and syllabus, 2024 to 25, Lecture 1 "Types, Objects and Classes" and Lecture 3 "Pointers, References and Memory": https://www.cl.cam.ac.uk/teaching/2425/OOProg/
- R. Harle, *Object Oriented Programming* lecture notes, Part IA, 2013 to 14, chapters on types, objects and classes, and on pointers, references and memory: https://www.cl.cam.ac.uk/teaching/1314/OOProg/Files/OOP1314.pdf
- Computer Laboratory past exam papers for Object-Oriented Programming (Paper 1): https://www.cl.cam.ac.uk/teaching/exams/pastpapers/t-Object-OrientedProgramming.html
- J. Gosling et al., *The Java Language Specification, Java SE 21 Edition*: Chapter 4 (types and values, integer and floating-point operations), Chapter 5 (widening and narrowing conversions), Chapter 8 (§8.3 fields, §8.8 constructors, §8.8.7 explicit constructor invocations, §8.8.9 default constructor): https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html
- D. J. Eck, *Introduction to Programming Using Java* (Javanotes 9, free online at math.hws.edu), Chapter 2 "Programming in the Small I: Names and Things" and Sections 5.1 to 5.2 on objects, instance methods and constructors.
- J. Bloch, "Extra, Extra: Read All About It: Nearly All Binary Searches and Mergesorts are Broken", Google Research blog, 2006, for the midpoint overflow in the stretch problem.
- All Java code in this lesson was compiled and run with OpenJDK 21; every output and compiler message quoted (including -727379968, -56, 44, 54, 195, 12, 28, the `Book` and `Fraction` output and the midpoint values) comes from those runs.

# Retrieval
Q: Name Java's eight primitive types.
A: `byte`, `short`, `int`, `long`, `float`, `double`, `char`, `boolean`.

Q: What does `Integer.MAX_VALUE + 1` evaluate to?
A: `Integer.MIN_VALUE`, that is $-2147483648$: `int` arithmetic wraps silently.

Q: What are `-7 / 2` and `-7 % 2` in Java?
A: $-3$ and $-1$: division truncates towards zero and the remainder takes the dividend's sign.

Q: What is `(byte) 200`?
A: $-56$: only the low 8 bits are kept, and $200 - 256 = -56$.

Q: What three things does every object have?
A: State (its field values), behaviour (its methods) and identity (it is distinct from every other object).

Q: When does Java supply a default constructor?
A: Only when the class declares no constructor at all.

Q: What must be true of a `this(...)` call in a constructor?
A: It must be the first statement, and it calls another constructor of the same class.

Q: What does `==` compare for reference types?
A: Whether the two references refer to the same object (identity), not whether the contents are equal.

Q: Is Java pass-by-value or pass-by-reference?
A: Always pass-by-value; for objects the value copied is a reference, so a method can change the object but not the caller's variable.

Q: Why can a static method not use an instance field?
A: It has no receiver (`this`), so there is no object whose field could be meant.

Q: What default value does a reference field get?
A: `null`.

# Questions
::: q mcq d1 id=toc-01 sec=1
Which statement best describes the shift from Foundations of Computer Science (OCaml) to Object-Oriented Programming (Java)?
- [ ] From statically typed to dynamically typed
- [x] From evaluating expressions to executing statements that change state, with names mutable by default
- [ ] From imperative to functional
- [ ] From compiled to interpreted
--- explanation
Both languages are statically typed and both are compiled, so the first and last options are wrong; the move is from functional to imperative, not the reverse. In Java, local variables are mutable unless declared `final`.
:::

::: q mcq d1 id=toc-02 sec=1 kind=detail
What is the return type of a Java method that is called only for its effect and returns nothing?
- [ ] `unit`
- [ ] `null`
- [x] `void`
- [ ] `Object`
--- explanation
Java uses `void`. `unit` is OCaml's type with the single value `()`; `null` is a value, not a type; and `Object` would require returning something.
:::

::: q numeric d1 id=toc-03 sec=2 answer=-2147483648 tol=0
What does `System.out.println(Integer.MAX_VALUE + 1);` print?
--- explanation
`int` arithmetic is modulo $2^{32}$ in two's complement, so $2^{31} - 1 + 1$ wraps to $-2^{31} = -2147483648$. No exception is thrown.
:::

::: q mcq d2 id=toc-04 sec=2 kind=detail
What are the values of `-7 / 2` and `-7 % 2` in Java?
- [ ] $-4$ and $1$
- [x] $-3$ and $-1$
- [ ] $-3$ and $1$
- [ ] $-4$ and $-1$
--- explanation
Java truncates towards zero, and the remainder satisfies `(a / b) * b + a % b == a`, so it has the sign of the dividend: $-3 \times 2 + (-1) = -7$. The first option is Python's floor division; the others break the identity.
:::

::: q numeric d2 id=toc-05 sec=2 answer=-56 tol=0 kind=detail
What is the value of `(byte) 200`?
--- explanation
Only the low 8 bits are kept. 200 is `11001000` in binary; read as a signed byte that is $200 - 256 = -56$.
:::

::: q numeric d2 id=toc-06 sec=2 answer=54 tol=0
After `byte b = 10; b += 300;`, what is `b`?
--- explanation
Compound assignment includes a cast: `b = (byte) (b + 300) = (byte) 310`. Since $310 - 256 = 54$ lies in the byte range, the result is 54. (Writing `b = b + 300;` would not compile.)
:::

::: q mcq d2 id=toc-07 sec=2
What does `System.out.println(1 + 2 + "3" + 4 + 5);` print?
- [ ] `15`
- [ ] `12345`
- [x] `3345`
- [ ] `339`
--- explanation
`+` is evaluated left to right: `1 + 2` is the `int` 3, then `3 + "3"` is the string `"33"`, and from then on every `+` is concatenation, giving `"3345"`. `15` treats everything as numbers; `12345` treats everything as strings; `339` adds 4 and 5 numerically after the string has appeared, which Java does not do.
:::

::: q mcq d2 id=toc-08 sec=2 kind=detail
What are `(int) 1e10` and `(byte) 300`?
- [x] 2147483647 and 44
- [ ] 1410065408 and 44
- [ ] 2147483647 and 127
- [ ] It throws an exception for `1e10`
--- explanation
Floating-to-integer casts saturate at the range ends, so `(int) 1e10` is `Integer.MAX_VALUE`. Integer-to-integer casts wrap, so `(byte) 300` is $300 - 256 = 44$. The second option wraps the double (wrong rule); the third saturates the byte (wrong rule); no exception is thrown.
:::

::: q mcq d2 id=toc-09 sec=3
Given overloads `f(int)`, `f(long)` and `f(double)`, which one does `f('x')` call?
- [ ] `f(long)`
- [ ] `f(double)`
- [x] `f(int)`
- [ ] It is a compile-time error: no `f(char)` exists
--- explanation
A `char` widens to `int` most directly, so `f(int)` is the most specific applicable overload. Widening to `long` or `double` is also possible but less specific. No error occurs because widening makes several overloads applicable and Java picks the closest.
:::

::: q mcq d2 id=toc-10 sec=3 kind=detail
Why might a tail-recursive Java method that recurses 100000 times fail where the OCaml equivalent succeeds?
- [ ] Java does not allow recursion in static methods
- [x] Java does not guarantee tail-call optimisation, so each call uses a stack frame and the stack overflows
- [ ] Java limits recursion depth to 1000 by law of the language
- [ ] Java's `int` cannot count beyond 32767
--- explanation
The JVM keeps a frame per call, so deep recursion throws `StackOverflowError`; OCaml compiles tail calls as jumps. Static methods may recurse; there is no fixed depth rule in the language (the limit depends on stack size); and `int` goes to over two billion.
:::

::: q numeric d2 id=toc-11 sec=3 answer=12 tol=0
After `int x = 5; x = x++ + ++x;`, what is `x`?
--- explanation
Left to right: `x++` yields 5 and sets `x` to 6; `++x` sets `x` to 7 and yields 7; the sum 12 is then assigned to `x`, overwriting the increments.
:::

::: q mcq d1 id=toc-12 sec=4
Which statement about classes and objects is correct?
- [ ] A class is created at run time with `new`
- [x] A class is a template; each object created from it with `new` has its own state and identity
- [ ] There can only be one object of each class
- [ ] Two objects with equal field values are the same object
--- explanation
`new` creates objects, not classes; a class can have any number of instances; and equal state does not mean equal identity (two objects at the same point are still two objects).
:::

::: q mcq d2 id=toc-13 sec=4 kind=detail
What is the name for a method, such as `translate`, that returns `void` and changes the receiver's fields, as opposed to one that only computes a result?
- [x] A command (as opposed to a query)
- [ ] An overloaded method
- [ ] A static method
- [ ] A constructor
--- explanation
Command-query separation distinguishes commands (change state) from queries (return information without changing state). Overloading is about shared names; `translate` is an instance method, not static; and constructors initialise new objects.
:::

::: q mcq d2 id=toc-14 sec=5 kind=detail
A class `Cell` declares only the constructor `Cell(int v)`. What does `new Cell()` do?
- [ ] Creates a `Cell` with `v = 0`
- [ ] Creates a `Cell` with `v = null`
- [x] Fails to compile, because the default constructor is supplied only when no constructor is declared
- [ ] Throws `NullPointerException` at run time
--- explanation
Declaring any constructor removes the implicit no-argument one, so the compiler reports that the constructor cannot be applied to no arguments. The first option is what would happen with no constructors declared; `null` is not an `int`; nothing happens at run time because it never compiles.
:::

::: q mcq d2 id=toc-15 sec=5
In a constructor `Point(double x, double y) { x = x; y = y; }`, what happens?
- [ ] The fields are set to the arguments
- [ ] It fails to compile
- [x] Each parameter is assigned to itself, and the fields keep their default value 0.0
- [ ] It throws an exception
--- explanation
The parameters shadow the fields, so `x = x` refers to the parameter on both sides. It compiles and runs, leaving the fields at 0.0. The fix is `this.x = x`.
:::

::: q numeric d3 id=toc-16 sec=5 answer=28 tol=0
For the `Order` class in the lesson, what is the last line printed by `main`?
--- explanation
The first object gets `b = 5 + 10 = 15`, the second `b = 1 + 10 = 11`, and the shared static `created` is 2. The expression `x.b + y.b + created` is numeric, giving $15 + 11 + 2 = 28$.
:::

::: q mcq d2 id=toc-17 sec=6
After `Point p = new Point(3, 4); Point q = p; q.translate(1, 1);`, what is `p`?
- [ ] `(3.0, 4.0)`
- [x] `(4.0, 5.0)`
- [ ] `(1.0, 1.0)`
- [ ] It depends on whether `Point` defines `equals`
--- explanation
`q = p` copies the reference, so both name one object, and translating through `q` moves that object. `(3.0, 4.0)` would need a copy; `(1.0, 1.0)` confuses the translation with the new position; `equals` is irrelevant to assignment.
:::

::: q mcq d2 id=toc-18 sec=6 kind=detail
With `String s1 = "hi"; String s3 = new String("hi");`, what are `s1 == s3` and `s1.equals(s3)`?
- [ ] `true` and `true`
- [x] `false` and `true`
- [ ] `true` and `false`
- [ ] `false` and `false`
--- explanation
`new String` forces a distinct object, so the references differ; `String.equals` compares characters, so the contents are equal. Only identical literals share one interned object, which is why `==` can seem to work in small tests.
:::

::: q mcq d3 id=toc-19 sec=6
A method `static void replace(Point p) { p = new Point(9, 9); }` is called as `replace(a)`. What happens to `a`?
- [ ] `a` now refers to a new point at $(9, 9)$
- [ ] The object `a` refers to has its fields set to 9
- [x] Nothing: the method reassigned its own copy of the reference
- [ ] It fails to compile because parameters are final
--- explanation
Java passes references by value. Reassigning the parameter changes only the method's copy; the caller's variable still refers to the original, unchanged object. Parameters are not final unless declared so.
:::

::: q mcq d2 id=toc-20 sec=6 kind=detail
With `Integer i3 = 128, i4 = 128;`, what is `i3 == i4`, and why?
- [x] `false`, because 128 is outside the cached range $-128$ to $127$, so two different `Integer` objects are created
- [ ] `true`, because the values are equal
- [ ] `true`, because all `Integer` objects are cached
- [ ] It fails to compile
--- explanation
`==` on wrapper objects compares references. Boxing reuses cached objects only for $-128$ to $127$, so 127 would give `true` but 128 gives `false`. Use `equals` or compare `int` values.
:::

::: q mcq d2 id=toc-21 sec=7
In the `Book` class, if 1000 books are created, how many `nextId` and `loans` variables exist?
- [ ] 1000 and 1000
- [x] 1 and 1000
- [ ] 1 and 1
- [ ] 1000 and 1
--- explanation
`nextId` is static, so there is one shared by the class; `loans` is an instance field, so each object has its own.
:::

::: q mcq d2 id=toc-22 sec=7 kind=detail
Why must `main` be declared `static`?
- [ ] So that it can be overloaded
- [ ] Because static methods run faster
- [x] Because no object exists when the program starts, so the JVM must call it through the class without a receiver
- [ ] Because only static methods may print
--- explanation
The program's entry point is invoked before any object has been created, so it cannot be an instance method. Speed, printing and overloading are irrelevant.
:::

::: q mcq d2 id=toc-23 sec=8
An examiner asks whether Java passes objects by reference. Which answer earns the mark?
- [ ] Yes, objects are passed by reference and primitives by value
- [x] No: Java passes all arguments by value, and for objects the value passed is a reference, so the method can change the object but not the caller's variable
- [ ] Yes, because methods can change objects passed to them
- [ ] No, Java copies the whole object into the method
--- explanation
The precise statement distinguishes changing the object (possible) from rebinding the caller's variable (impossible), which is what true pass-by-reference would allow. Java never copies the object itself.
:::

::: q written d2 id=toc-24 sec=5 marks=6
Write a class `Rectangle` with `double` fields `width` and `height`, a constructor `Rectangle(double width, double height)` that throws `IllegalArgumentException` unless both are positive, a constructor `Rectangle(double side)` for a square that chains to the first, and methods `area()` and `scale(double k)`, where `scale` returns a new rectangle. State the class invariant.
--- markscheme
- B1 Fields declared; constructor named `Rectangle` with no return type.
- B1 Uses `this.width = width` (or equivalent) to avoid shadowing.
- B1 Validation throws `IllegalArgumentException` when either dimension is not positive.
- B1 Square constructor chains with `this(side, side)` as its first statement.
- B1 `area` returns `width * height`; `scale` returns `new Rectangle(width * k, height * k)` (so invalid `k` is rejected by the constructor).
- B1 Invariant stated: `width > 0` and `height > 0` for every object.
--- model
```java
public class Rectangle {
    private final double width, height;   // invariant: width > 0 && height > 0

    public Rectangle(double width, double height) {
        if (!(width > 0 && height > 0))
            throw new IllegalArgumentException("dimensions must be positive");
        this.width = width;
        this.height = height;
    }

    public Rectangle(double side) { this(side, side); }

    public double area() { return width * height; }

    public Rectangle scale(double k) { return new Rectangle(width * k, height * k); }
}
```
Every object is built by the two-argument constructor (directly or through chaining), which refuses non-positive dimensions, and no method changes the fields, so the invariant holds for the object's whole life. `scale` reuses the constructor, so a call such as `scale(-1)` is rejected rather than producing an invalid rectangle. Writing the test as `!(width > 0 && height > 0)` also rejects NaN, for which every comparison is false. For example `new Rectangle(3).scale(2).area()` is 36.0.
--- explanation
Routing all construction through one validating constructor is what makes the invariant easy to prove.
:::

::: q written d3 id=toc-25 sec=6 marks=6
Explain the difference between primitive types and reference types in Java, covering what a variable holds, the effect of assignment, the meaning of `==`, default values of fields, and what happens when each is passed to a method. Illustrate with a short example.
--- markscheme
- B1 A primitive variable holds the value itself; a reference variable holds a reference to a heap object or `null`.
- B1 Assigning a primitive copies the value (independent afterwards); assigning a reference copies the reference (aliases).
- B1 `==` compares values for primitives and identity for references; `equals` compares contents.
- B1 Field defaults: 0, 0.0, `false` or `'\u0000'` for primitives; `null` for references.
- B1 Passing: always by value; for references the callee can change the object but not the caller's variable.
- B1 A correct illustrative example (for instance `swap(int, int)` having no effect while `shift(Point)` changes the point).
--- model
A variable of one of the eight primitive types stores the value directly, for example the 32 bits of an `int`. A variable of a reference type (any class, array or interface) stores a reference to an object on the heap, or `null`. Assignment copies whatever the variable holds: for `int a = b;` the two are independent afterwards, but for `Point q = p;` both refer to the same object, so `q.translate(1, 1)` is visible through `p`. Consequently `==` compares values for primitives but identity for references; contents are compared with `equals` (for example `new String("hi") == "hi"` is false while `equals` is true). Fields default to 0, 0.0, `false` or `'\u0000'` for primitives and to `null` for references. Java passes every argument by value: `static void swap(int a, int b)` swaps only its copies, so the caller sees no change; `static void shift(Point p) { p.translate(1, 0); }` receives a copy of the reference and so changes the caller's object; but `p = new Point(9, 9)` inside a method would change only the method's copy.
--- explanation
The key insight is that the same rule (copy the variable's contents) explains assignment, `==` and parameter passing for both kinds of type.
:::

::: q written d3 id=toc-26 sec=7 marks=5
A class `Ticket` must give every ticket a unique serial number, starting at 1000 and increasing by 1, and must provide a way to find how many tickets have been issued. Write the class, and explain why the serial counter must be static but each ticket's serial must not be, and why the method reporting the count should be static.
--- markscheme
- B1 A `private static` counter (initialised so the first ticket gets 1000).
- B1 An instance field (preferably `final`) for the serial, assigned from the counter in the constructor.
- B1 Counter advanced in the constructor, exactly once per object.
- B1 Static method returning the number issued, consistent with the counter.
- B1 Explanation: one shared counter for the class versus one serial per object; the count is a property of the class, needs no receiver.
--- model
```java
public class Ticket {
    private static int next = 1000;
    private final int serial;

    public Ticket() {
        serial = next;
        next++;
    }

    public int getSerial() { return serial; }

    public static int issued() { return next - 1000; }
}
```
The counter must exist once for the whole class, so that every constructor call sees the value left by the previous one; as an instance field each ticket would have its own counter starting at 1000, and every serial would be 1000. Each serial, by contrast, belongs to one ticket and must not change when later tickets are made, so it is an instance field, and `final` documents that it is fixed at construction. The count of tickets issued is a question about the class, answerable with no particular ticket (even before any exist), so `issued()` is static and is called as `Ticket.issued()`. After three tickets are created, their serials are 1000, 1001 and 1002 and `issued()` returns 3.
--- explanation
This is the same pattern as `Book`, and the same reasoning about how many copies of each variable exist.
:::
