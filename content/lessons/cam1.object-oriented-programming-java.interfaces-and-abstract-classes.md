---
id: cam1.object-oriented-programming-java.interfaces-and-abstract-classes
title: Interfaces and abstract classes
version: 1
updated: 2026-12-28
minutes: 120
---
# Objectives
- Declare abstract methods and abstract classes, and state exactly what the compiler requires of them and of their subclasses.
- Declare and implement interfaces, use an interface as a type, and explain what the members of an interface are implicitly (`public abstract` methods, `public static final` fields).
- Explain why Java allows a class only one superclass but any number of interfaces, using the diamond problem.
- Resolve calls to default methods with Java's three rules (classes win, the more specific interface wins, otherwise the class must choose), including the `X.super.m()` syntax.
- Choose between an abstract class, an interface, or both (a skeletal implementation), and justify the choice in the way a Tripos design question expects.
- Use the library's key interfaces (`Comparable`, `Comparator`, functional interfaces) correctly, including the `compareTo` contract and the subtraction overflow bug.
- Connect sealed interfaces and records to ML datatypes and pattern matching.

# Prerequisites
- Inheritance and polymorphism in Java: `extends`, overriding, dynamic dispatch, static and dynamic types, casting (the previous lesson).
- Encapsulation and access modifiers (`private`, `protected`, `public`, package access).
- ML datatypes and pattern matching from Foundations of Computer Science, for the final comparison.

# Why interfaces and abstract classes matter
The previous lesson showed that `extends` does two jobs at once: it gives the subclass the superclass's **implementation** (fields and method bodies), and it makes the subclass a **subtype** (a `Dog` can be used wherever an `Animal` is expected). Most of the trouble with inheritance comes from bundling those two jobs. This lesson is about the two tools Java gives you for pulling them apart.

- An **abstract class** is a class that is deliberately incomplete. It can hold shared state and shared code, but it leaves some methods without bodies (abstract methods) and so cannot be instantiated. It says: "every kind of shape has an area, and here is the code all shapes share, but I cannot tell you how to compute the area until you tell me which shape".
- An **interface** is, at heart, a pure type: a named set of method signatures with no state. It says: "anything that can be pushed and popped counts as an `IntStack`, whatever it is made of". A class can implement many interfaces, so interfaces give Java multiple inheritance of **type** while keeping single inheritance of **implementation**.

In the Cambridge Part IA Object-Oriented Programming course, abstract methods and classes close the "Inheritance" lecture, and interfaces arrive in the next lecture, "Polymorphism and Multiple Inheritance", as Java's answer to the multiple inheritance problem. Later lectures lean on them constantly: the Java Collections lecture is a tour of interfaces (`Collection`, `List`, `Set`, `Map`, `Iterator`, `Comparable`, `Comparator`), the "Language Evolution" lecture introduces lambdas, which are values of functional interfaces, and almost every design pattern in the final lectures (Strategy, State, Observer, Decorator, Composite) is "program to an interface, then plug in different implementations".

Programmers summarise the lesson in one sentence: **program to an interface, not an implementation**. When a method's parameter type is `List` rather than `ArrayList`, the method works for every list there is or ever will be, and the caller can change representation without changing a line of the method. The same idea runs through all of computer science: an ML signature, a C header file, a network protocol and an instruction set architecture are all interfaces that let two sides of a boundary change independently.

Tripos questions on this material come in three shapes: "what does this code print, or which lines fail to compile, and why?"; "explain the difference between X and Y" (abstract classes versus interfaces; why Java forbids multiple inheritance of classes); and "design classes for this situation, justifying your choices". You will practise all three below.

Pause and predict: an abstract class cannot be instantiated. Can it have a constructor? If so, who could ever call it?

# Abstract methods and abstract classes
## The idea
Suppose every shape in a drawing program must report its area and perimeter, and every shape describes itself in the same format. The description code is the same for all shapes; the area code is different for each. An abstract class captures exactly that split.

```java
abstract class Shape {
    private final String name;
    protected Shape(String name) { this.name = name; System.out.println("Shape(" + name + ")"); }
    abstract double area();
    abstract double perimeter();
    public final String describe() {
        return String.format("%s: area %.3f, perimeter %.3f", name, area(), perimeter());
    }
}
class Circle extends Shape {
    private final double r;
    Circle(double r) { super("circle"); this.r = r; }
    double area() { return Math.PI * r * r; }
    double perimeter() { return 2 * Math.PI * r; }
}
class Rect extends Shape {
    private final double w, h;
    Rect(double w, double h) { super("rect"); this.w = w; this.h = h; }
    double area() { return w * h; }
    double perimeter() { return 2 * (w + h); }
}
```

An **abstract method** is declared with the keyword `abstract` and a semicolon instead of a body. It is a promise: "every concrete kind of `Shape` will supply this". A class that contains (or inherits without implementing) an abstract method must itself be declared `abstract`.

Running `new Circle(1)` and `new Rect(3, 4)` and printing `describe()` for each gives

```text
Shape(circle)
Shape(rect)
circle: area 3.142, perimeter 6.283
rect: area 12.000, perimeter 14.000
```

and the sum of the areas is $\pi + 12 \approx 15.142$. Notice the order: both constructors ran (when the list was built) before either `describe` was called.

## The rules, precisely
These are the facts examiners test. Each one was checked by compiling it with `javac` 21, and the quoted errors are the compiler's own words.

1. **An abstract class cannot be instantiated.** `new Shape()` is rejected: `error: Shape is abstract; cannot be instantiated`. This holds even if the class has no abstract methods at all: `abstract class NoAbstract { }` is legal, and is sometimes used to say "only subclasses of this make sense".
2. **A class with an abstract method must be declared abstract.** Writing `class Shape { abstract double area(); }` gives the slightly odd message `Shape is not abstract and does not override abstract method area() in Shape`.
3. **A concrete subclass must implement every inherited abstract method.** If `Square extends Shape` implements `area()` but not `perimeter()`, the error is `Square is not abstract and does not override abstract method perimeter() in Shape`. The fix is either to implement it or to declare `Square` abstract too, passing the obligation further down.
4. **An abstract method cannot be `private`, `static` or `final`.** Each combination is `illegal combination of modifiers`. The reasons are all the same reason: an abstract method exists to be overridden, and a `private` method is invisible to subclasses, a `static` method is not dispatched dynamically, and a `final` method may not be overridden. Likewise an abstract **class** cannot be `final`.
5. **An abstract class can have everything an ordinary class has**: fields (including `private` and mutable ones), constructors, concrete methods, static members, and any access modifiers.
6. **Its constructors run when a subclass is constructed.** That answers the opening prediction. `Shape`'s constructor is called by `super("circle")` from `Circle`'s constructor, and it does real work: it initialises the `private final` field `name`, which `Circle` cannot even see. Making the constructor `protected` documents that only subclasses should call it.
7. **An abstract class is still a type.** You can declare variables, parameters and lists of type `Shape`; the objects in them are always instances of some concrete subclass. `List<Shape> shapes = List.of(new Circle(1), new Rect(3, 4));` is the normal use.

There is one way to "instantiate" an abstract class that surprises people: an **anonymous class**.

```java
Shape unit = new Shape("unit") { double area() { return 1; } double perimeter() { return 4; } };
System.out.println(unit.describe());              // unit: area 1.000, perimeter 4.000
System.out.println(unit.getClass().getName());    // Main$1
```

This does not break rule 1. The expression declares a new, nameless, concrete subclass of `Shape` (the compiler calls it `Main$1`), and instantiates that.

## The template method
`describe()` is `public final` and calls the abstract `area()` and `perimeter()`. This is the **template method** pattern: the superclass fixes the overall algorithm, and the subclasses fill in the steps. Making the template `final` stops a subclass from breaking the common format, and making the steps abstract means that a subclass cannot forget one. Because `area()` is dispatched on the dynamic type, the call inside `describe()` reaches `Circle.area` when the object is a circle, even though `describe` was written in `Shape` before `Circle` existed.

A design detail worth stating in an exam: `describe()` is called only after construction is complete. Calling `area()` from `Shape`'s constructor would run `Circle.area` before `Circle`'s field `r` had been assigned (it would still be `0.0`), the half-built object problem from the previous lesson. Template methods belong in ordinary methods, never in constructors.

## Abstract classes as a partial implementation
An abstract class does not have to choose between "all code" and "no code". It can implement the parts that are the same for every subclass and leave the rest abstract. A useful mental picture is a form with some boxes already filled in: the subclass's job is to fill in the remaining boxes, and the compiler checks that no box is left empty.

# Interfaces: types without implementation
## Declaring and implementing an interface
An interface declares what a type can do, and nothing about how.

```java
interface IntStack {
    void push(int x);
    int pop();
    boolean isEmpty();
    default int peek() { int x = pop(); push(x); return x; }
}
```

Ignore `peek` for a moment (default methods are the next section but one). The three other methods have no body and no modifiers, but they are **implicitly `public abstract`**. A class promises to provide them with `implements`:

```java
class ArrayIntStack implements IntStack {
    private int[] items = new int[2];
    private int size = 0;
    public void push(int x) {
        if (size == items.length) items = Arrays.copyOf(items, 2 * size);
        items[size++] = x;
    }
    public int pop() {
        if (size == 0) throw new NoSuchElementException("empty");
        return items[--size];
    }
    public boolean isEmpty() { return size == 0; }
}

class LinkedIntStack implements IntStack {
    private static final class Node {
        final int v; final Node next;
        Node(int v, Node n) { this.v = v; next = n; }
    }
    private Node top = null;
    public void push(int x) { top = new Node(x, top); }
    public int pop() {
        if (top == null) throw new NoSuchElementException("empty");
        int v = top.v; top = top.next; return v;
    }
    public boolean isEmpty() { return top == null; }
    @Override public int peek() {
        if (top == null) throw new NoSuchElementException("empty");
        return top.v;
    }
}
```

Two completely different representations, one type. A method written against the interface works for both:

```java
static int total(IntStack s) { int t = 0; while (!s.isEmpty()) t += s.pop(); return t; }
```

Pushing $1, 4, 9, 16, 25$ onto either stack, then printing `s.peek() + " " + total(s)`, prints `25 55` for both ($1+4+9+16+25 = 55$). `total` has no idea which representation it was given, and does not need one.

## What an interface may contain
- **Abstract methods**: implicitly `public abstract`. An implementing class must make its version `public`. Leaving the modifier off (package access) is an error: `push(int) in T cannot implement push(int) in IntStack; attempting to assign weaker access privileges; was public`. This is the single commonest compile error in interface code, because the interface itself never wrote `public`.
- **Constants**: every field is implicitly `public static final`, so it must be initialised. `interface Limits { int MAX = 10; }` declares a constant; `Limits.MAX = 11;` fails with `cannot assign a value to static final variable MAX`, and `interface X { int v; }` fails because a final field needs a value. Interfaces have **no instance state**.
- **Default methods** (Java 8): instance methods with a body, marked `default`, which implementing classes inherit unless they override them.
- **Static methods** (Java 8): utility methods called as `X.util()`. They are **not inherited**: inside a class that implements `X`, a bare call `util()` fails with `cannot find symbol`. You must write `X.util()`.
- **Private methods** (Java 9): helpers shared by default methods, invisible outside the interface.
- **No constructors.** There is nothing to construct.

The private helper is worth seeing once, because it shows that default methods are ordinary code that can call the abstract methods:

```java
interface IntStack {
    void push(int x); int pop(); boolean isEmpty();
    default void pushAll(int... xs) { for (int x : xs) checkedPush(x); }
    private void checkedPush(int x) {
        if (x < 0) throw new IllegalArgumentException("negative");
        push(x);
    }
}
```

On a stack holding 3, 1 and 4 with the 4 then popped (size 2), `pushAll(2, -1, 7)` pushes the 2, then throws on the −1 and never reaches the 7, leaving size 3. A default method is not a transaction: an exception part way through leaves the effects so far in place.

## Implementing several interfaces
A class has exactly one superclass but may implement any number of interfaces, and an interface may **extend** any number of other interfaces:

```java
interface Flyer   { default String move() { return "fly"; }  int altitude(); }
interface Swimmer { default String move() { return "swim"; } }
class Duck implements Flyer, Swimmer {
    public int altitude() { return 30; }
    public String move() { return Flyer.super.move() + " and " + Swimmer.super.move(); }
}
```

A `Duck` is a `Flyer`, a `Swimmer` and an `Object` all at once: `d instanceof Flyer` and `d instanceof Swimmer` are both `true`, and `d instanceof Runnable` is `false`. `new Duck().move()` prints `fly and swim` (why `Duck` had to override `move` is the subject of the section on default methods). A variable `Flyer f = new Duck();` can call `f.altitude()` and `f.move()` but not anything that only `Swimmer` declares: the static type decides what you may call, exactly as with classes.

The full form of a class header is therefore `class C extends S implements I1, I2, ...`, with at most one name after `extends`. Writing `class T extends A, B` is not even parsed: the compiler stops with `'{' expected` after `A`.

::: viz venn | Types as sets of objects. A is the set of objects that are Flyers and B the set that are Swimmers; every Duck lies in both. Shade the region that contains every Duck object, then press Check. Then ask yourself which of the two static types, Flyer or Swimmer, would let you call altitude().
A: objects of type Flyer
B: objects of type Swimmer
check: A and B
:::

## Casting to an interface type
Casts to interface types follow a rule that surprises people. `(Runnable) new Object()` **compiles**, and fails only at run time with `ClassCastException: class java.lang.Object cannot be cast to class java.lang.Runnable`. Yet `(Runnable) "hi"` does **not** compile: `incompatible types: String cannot be converted to Runnable`. Why the difference?

The compiler rejects a cast only when it can prove the cast must fail. An object whose static type is `Object`, or `ArrayList`, might really be an instance of some subclass that implements `Runnable`, so the cast might succeed and the compiler lets it through to be checked at run time. But `String` and `Integer` are `final` classes: no subclass can exist, neither implements `Runnable`, so no `String` can ever be a `Runnable`, and the compiler says so. The same argument explains why `(Runnable) new ArrayList<String>()` compiles while `(Runnable) i` for an `Integer i` does not.

## How an interface call finds its code
In the previous lesson, a call to a class method compiled to "look in slot $k$ of the object's method table", where the slot number was fixed throughout the class hierarchy because each class extends exactly one superclass. Interfaces break that trick. `Duck` might put `move` in slot 5 while some unrelated class `Submarine implements Swimmer` puts it in slot 2; the two classes have nothing in common except the interface, so no single slot number can work for every implementer. The Java virtual machine therefore treats interface calls (the `invokeinterface` instruction) differently from class calls (`invokevirtual`).

::: viz steps | How a call through an interface type finds its code. Before each Next, predict what the virtual machine looks at, and notice which piece of information is fixed at compile time and which is found at run time.
**Step 1.** The source line is `Swimmer s = ...; s.move();`. The compiler checks only that `Swimmer` declares `move()`, and emits an `invokeinterface Swimmer.move` instruction. It does not know, and cannot know, which class the object will belong to.
--- step
**Step 2.** At run time the object's header points to its class, say `Duck`. For a class call, the machine would now index a fixed slot. For an interface call there is no slot number common to all implementers, because `Duck` and an unrelated `Submarine` laid out their method tables independently.
--- step
**Step 3.** Each class keeps, alongside its method table, a small table for each interface it implements (an "itable"): for `Duck`, an entry for `Flyer` and one for `Swimmer`, each mapping that interface's methods to `Duck`'s code. The machine finds the `Swimmer` entry for `Duck`.
--- step
**Step 4.** Inside that entry, `move` is at a fixed position (its position within `Swimmer`), and it points to `Duck.move`. The call runs `Duck.move`, which prints `fly and swim`.
--- step
**Step 5.** The extra search costs a little, so real virtual machines remember the answer at each call site ("inline caching"): if the next object at this line is also a `Duck`, the lookup is skipped. The rule you reason with is unchanged: **the implementation is chosen by the dynamic type of the receiver**, exactly as for class methods.
:::

You will not be asked to describe itables in detail, but the idea answers a question that does appear: "why is multiple inheritance of interfaces cheap to implement, when multiple inheritance of classes is not?" Interfaces add a lookup table per interface; they never change where an object's **fields** live, because interfaces have no fields.

# Multiple inheritance and the diamond problem
## Why not let a class have two superclasses?
Real-world categories overlap. A teaching assistant is both a student and a member of staff; an amphibious vehicle is both a car and a boat. Languages such as C++ allow a class to extend several classes directly. Java's designers chose not to, and the reason is the **diamond problem**.

Suppose `Person` has a field `name` and a method `greet()`, and both `Student` and `Staff` extend `Person`, each overriding `greet()`. Now let `TA` extend both `Student` and `Staff`. Two questions have no good answer.

1. **Duplicated state.** A `TA` object inherits a `Person` part through `Student` and another through `Staff`. Does it contain **one** `name` field or **two**? If two, which one does `getName()` return, and what happens when they disagree? If one, whose constructor initialises it, and in what order?
2. **Ambiguous behaviour.** `ta.greet()` could mean `Student.greet` or `Staff.greet`. Neither is more specific than the other.

C++ answers these with extra machinery: by default a `TA` holds **two** copies of the `Person` part, and the programmer must mark the inheritance `virtual` to share one, and must qualify ambiguous calls explicitly. It works, but it is a famous source of subtle bugs, and every class's memory layout becomes harder to compute.

::: viz svg | The diamond. Follow the two paths from TA up to Person. Notice that if each path carried its own copy of Person's field name, a TA object would contain two names; Java avoids this by allowing the dashed arrows (implements) to be many but the solid arrow (extends a class) to be one, and interfaces carry no fields to duplicate.
<svg viewBox="0 0 420 260" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="13">
  <rect x="150" y="12" width="120" height="44" rx="6" fill="none" stroke="currentColor"/>
  <text x="210" y="31" text-anchor="middle" fill="currentColor">Person</text>
  <text x="210" y="48" text-anchor="middle" fill="currentColor" font-size="11">name, greet()</text>
  <rect x="30" y="104" width="120" height="44" rx="6" fill="none" stroke="currentColor"/>
  <text x="90" y="123" text-anchor="middle" fill="currentColor">Student</text>
  <text x="90" y="140" text-anchor="middle" fill="currentColor" font-size="11">greet() overridden</text>
  <rect x="270" y="104" width="120" height="44" rx="6" fill="none" stroke="currentColor"/>
  <text x="330" y="123" text-anchor="middle" fill="currentColor">Staff</text>
  <text x="330" y="140" text-anchor="middle" fill="currentColor" font-size="11">greet() overridden</text>
  <rect x="150" y="200" width="120" height="44" rx="6" fill="none" stroke="currentColor"/>
  <text x="210" y="219" text-anchor="middle" fill="currentColor">TA</text>
  <text x="210" y="236" text-anchor="middle" fill="currentColor" font-size="11">one name or two?</text>
  <line x1="90" y1="104" x2="180" y2="56" stroke="currentColor" stroke-width="2"/>
  <line x1="330" y1="104" x2="240" y2="56" stroke="currentColor" stroke-width="2"/>
  <line x1="180" y1="200" x2="100" y2="148" stroke="currentColor" stroke-width="2"/>
  <line x1="240" y1="200" x2="320" y2="148" stroke="currentColor" stroke-width="2" stroke-dasharray="6 4"/>
  <text x="300" y="186" fill="currentColor" font-size="11">Java: Staff must be</text>
  <text x="300" y="200" fill="currentColor" font-size="11">an interface</text>
</svg>
:::

## Java's compromise
Java separates the two things a superclass provides.

- **Multiple inheritance of type** is allowed: a class may implement many interfaces, so a `TA` can be both a `StudentRole` and a `StaffRole` for the purposes of the type checker.
- **Single inheritance of state and implementation**: a class has one superclass, so there is exactly one path from any class up to `Object` along which fields are inherited, and every field exists exactly once.

So the Java design for the teaching assistant is: `class Person`, interfaces `StudentRole` and `StaffRole`, and `class TA extends Person implements StudentRole, StaffRole`. Problem 1 disappears entirely, because interfaces have no instance fields. Before Java 8, problem 2 disappeared too, because interfaces had no method bodies: if both interfaces declared `greet()`, the class simply had to implement it once, and that one implementation satisfied both promises. There was nothing to be ambiguous about.

Explained a second way: think of an interface as a **set of obligations** and a class as a **provider of code**. Inheriting two sets of obligations is easy (you take their union, and an obligation listed twice is still one obligation). Inheriting two providers of code is hard (two different answers to the same question). Java 1.0 allowed only the easy kind of multiplicity.

## What you lose, and how to get it back
Forbidding multiple class inheritance means you cannot reuse two implementations by inheritance. The standard remedy is **composition with delegation**: the `TA` holds a `StudentRecord` object and a `StaffRecord` object in private fields and forwards calls to them. This is more typing, but each piece stays independent, and the wrapper decides explicitly what to do when the two pieces would conflict. The Decorator pattern later in the course is this technique made systematic.

Pause and predict: Java 8 added default methods, which give interfaces method bodies. Has that brought problem 2 back? What should happen if a class implements two interfaces that both supply a default `greet()`?

# Default methods and how conflicts are resolved
## Why default methods were added
Before Java 8, adding a method to a published interface broke every class that implemented it, because those classes did not implement the new method. When Java 8 wanted to add methods such as `forEach` to `Iterable` and `sort` to `List`, millions of existing classes would have stopped compiling. **Default methods** solved this **interface evolution** problem: a new method arrives with a body, and every old implementation inherits that body until it chooses to override it. `IntStack.peek()` above is a default method written entirely in terms of the abstract methods: pop the top, push it back, return it.

A default method is a reasonable fallback, not necessarily the best implementation. `LinkedIntStack` overrides `peek` with a direct read of `top.v`, which avoids a pop and a push (and an allocation of a new node). This is the normal relationship: the interface supplies something correct, implementations supply something fast.

## The three resolution rules
Default methods do bring a mild form of problem 2 back, because a class can now inherit two bodies for the same signature. Java resolves every case with three rules, applied in order (JLS §8.4.8 and §9.4.1).

1. **Classes win.** A method declared in the class, or inherited from **any superclass**, takes priority over every interface default. Example: `class P { public String hello() { return "P"; } }`, `interface X { default String hello() { return "X"; } }`, `class Q extends P implements X { }`. Then `new Q().hello()` returns `"P"`. This rule means that adding a default method to an interface can never change the behaviour of a class that already had that method from its superclass.
2. **The more specific interface wins.** If `B extends A` and both supply a default `hello()`, then `B`'s default overrides `A`'s, and a class implementing `B` (possibly also `A`, directly or indirectly) gets `B`'s. Example: `A` returns `"A"`, `B extends A` returns `"B"`, `C extends A` adds nothing, and `class D implements B, C { }`. `D` sees `A.hello` (through `C`) and `B.hello`; `B` is a subinterface of `A`, so `B` is more specific, and `new D().hello()` returns `"B"`.
3. **Otherwise the class must choose.** If two unrelated interfaces supply defaults for the same signature, the class does not compile until it overrides the method itself: `types X and Y are incompatible; class T inherits unrelated defaults for hello() from types X and Y`. Inside the override, it can call either inherited default with the special syntax `X.super.hello()`. `Duck` above does exactly this, combining both.

Two further details complete the picture.

- **Re-abstraction.** An interface can redeclare an inherited default as abstract: `interface W extends X { String hello(); }`. Then a class implementing `W` must implement `hello()` itself (`T is not abstract and does not override abstract method hello() in W`). Rule 2 explains it: `W`'s abstract declaration is more specific than `X`'s default and so overrides it.
- **No defaults for `Object`'s methods.** An interface may not supply a default `equals`, `hashCode` or `toString`: `default method equals in interface X overrides a member of java.lang.Object`. Rule 1 would make such a default useless anyway, since every class inherits these from its superclass chain, ending at `Object`, and classes win.

::: viz steps | Resolving `obj.hello()` when several bodies are inherited. For each class (Q, D and T from the text), apply the rules in order. Before each Next, say which rule decides the case and what the call returns, or whether the code compiles at all.
**The question.** Which body runs for `hello()`? Collect every inherited body, then apply rule 1, rule 2 and rule 3 in that order, stopping at the first that decides.
--- step
**Class Q extends P implements X.** Bodies: `P.hello` (from the superclass) and `X.hello` (a default). Rule 1: a superclass method beats any default. Answer: `"P"`.
--- step
**Class D implements B, C, where B extends A and C extends A.** No class bodies, so rule 1 does not decide. Bodies: `B.hello` and `A.hello` (reached through `C`). Rule 2: `B` is a subinterface of `A`, so `B.hello` overrides `A.hello`. Answer: `"B"`.
--- step
**Class T implements X, Y, unrelated.** No class bodies; `X` and `Y` are not related by `extends`, so rule 2 does not decide. Rule 3: compile error, "inherits unrelated defaults for hello() from types X and Y".
--- step
**The fix for T.** Override in the class: `public String hello() { return X.super.hello(); }`. Now rule 1 applies (the class's own method wins) and the call returns `"X"`. The `X.super` syntax may name only a **direct** superinterface of the class.
:::

Explained a second way, in one sentence each: **code in a class is never overruled by code in an interface; more specific code beats more general code; and when two pieces of code are equally specific, Java refuses to guess.** These are the same principles as overriding in a single class hierarchy (a subclass's method beats its superclass's), extended to a hierarchy that is now a directed acyclic graph rather than a tree. The diamond's problem 2 does come back, but the compiler turns every ambiguous case into a compile-time error rather than a run-time surprise, and the state problem (problem 1) never returns, because interfaces still have no instance fields.

# Choosing between an abstract class and an interface
## The comparison
| | Abstract class | Interface |
|---|---|---|
| How many per class | One (`extends`) | Any number (`implements`) |
| Instance fields | Yes, any access | No; only `public static final` constants |
| Constructors | Yes, run by subclass constructors | No |
| Method bodies | Yes, any access | `default`, `static` and `private` methods only |
| Abstract methods | Must be marked `abstract`; any access except `private` | Implicitly `public abstract` |
| Implementations must be | at least as accessible as declared | `public` |
| Can be instantiated | No (except via an anonymous subclass) | No (except via an anonymous class or a lambda) |
| Typical meaning | "is a kind of", with shared state and code | "can do", a capability or role |

## A decision method
Ask these questions in order.

1. **Do the related classes share state (fields) or constructor logic?** If yes, that state belongs in a class, and an abstract class is the natural home for it. Interfaces cannot hold it.
2. **Might a class need this type in addition to some other superclass?** If yes, it must be an interface, because the class's one `extends` slot may already be taken. `Comparable`, `Runnable` and `Iterable` are interfaces for exactly this reason: a `String`, a `Thread` subclass and a `TreeMap` view all need them, and they extend different classes.
3. **Is this a capability rather than an identity?** "Can be compared", "can be renewed", "can be drawn" are capabilities, and capabilities are interfaces. "Is a shape", "is an account" are identities, and identities with shared code are often abstract classes.
4. **Will the type be published to code you do not control?** Interfaces are easier to evolve (default methods) and easier to implement in tests (a fake implementation, or a lambda for a functional interface).

## Use both: the skeletal implementation
In practice the best designs often use both, as the Java Collections library does. The **interface** defines the type, and a companion **abstract class** implements most of it in terms of a few abstract methods, so that writing a new implementation is easy. `List` is an interface; `AbstractList` is an abstract class that implements `List` and needs only `get` and `size` from you; `ArrayList` extends `AbstractList`. Clients program against `List`, so they are not tied to the abstract class, and implementers who can extend `AbstractList` save a great deal of work. Those who cannot (because their `extends` slot is taken) still implement `List` directly.

An abstract class that implements an interface does not have to implement the interface's methods; it may leave some abstract for its subclasses:

```java
abstract class AbstractIntStack implements IntStack {
    protected int size;
    public boolean isEmpty() { return size == 0; }   // push and pop left to subclasses
}
class Tiny extends AbstractIntStack {
    private int[] a = new int[8];
    public void push(int x) { a[size++] = x; }
    public int pop() { return a[--size]; }
}
```

This compiles and runs: `Tiny` gets `isEmpty` and the `size` field from the skeleton, and the default `pushAll` from the interface.

## Default methods do not make interfaces into abstract classes
Since Java 8 an interface can contain code, and students sometimes conclude that the distinction has gone. It has not. An interface still has no instance state and no constructors, so its default methods can only work through other methods of the interface (as `peek` works through `pop` and `push`). An abstract class can maintain invariants over private fields, which an interface never can. Default methods are for evolution and convenience, not for building class hierarchies out of interfaces.

# Interfaces the library is built on
## Comparable: a natural ordering
`java.lang.Comparable<T>` has one method, `int compareTo(T other)`, which returns a negative number, zero or a positive number as `this` is less than, equal to or greater than `other`. Implementing it gives a class a **natural ordering**, which `Collections.sort`, `TreeSet` and `TreeMap` use. (The `<T>` is a generic type parameter; the next lesson explains generics fully. For now read `Comparable<Version>` as "comparable with other versions".)

The contract, from the Java documentation, has three conditions and a recommendation. Writing $\operatorname{sgn}$ for the sign of a number:

- **Antisymmetry**: $\operatorname{sgn}(x.\mathtt{compareTo}(y)) = -\operatorname{sgn}(y.\mathtt{compareTo}(x))$ for all $x, y$.
- **Transitivity**: if $x.\mathtt{compareTo}(y) > 0$ and $y.\mathtt{compareTo}(z) > 0$ then $x.\mathtt{compareTo}(z) > 0$.
- **Substitutability of equals**: if $x.\mathtt{compareTo}(y) = 0$ then $\operatorname{sgn}(x.\mathtt{compareTo}(z)) = \operatorname{sgn}(y.\mathtt{compareTo}(z))$ for every $z$.
- **Recommended, not required: consistency with `equals`**: $x.\mathtt{compareTo}(y) = 0$ exactly when `x.equals(y)`. If this fails, a `TreeSet` (which uses `compareTo`) and a `HashSet` (which uses `equals` and `hashCode`) can disagree about how many distinct elements a collection holds.

These are the axioms of a total preorder written in Java, and the sorting algorithms rely on them: a comparator that breaks them can produce a wrongly sorted list, or make the library throw `IllegalArgumentException: Comparison method violates its general contract!`.

## The subtraction bug
A tempting shortcut for integers is `(x, y) -> x - y`. It is wrong, because `int` subtraction overflows. With `x = Integer.MIN_VALUE` $= -2^{31}$ and `y = 1`, the true difference $-2^{31} - 1$ does not fit in 32 bits and wraps round to $2^{31} - 1 = 2147483647$, a positive number, so the comparator claims that the most negative integer is larger than 1. Running it:

```java
Comparator<Integer> bad = (x, y) -> x - y;
bad.compare(Integer.MIN_VALUE, 1)        // 2147483647, claims MIN_VALUE > 1
Integer.compare(Integer.MIN_VALUE, 1)    // -1, correct
```

Sorting `[5, MIN_VALUE, 3, MAX_VALUE, -2]` with `bad` gave `[3, 5, 2147483647, -2147483648, -2]`, which is not sorted; with `Integer::compare` it gave `[-2147483648, -2, 3, 5, 2147483647]`. Always use `Integer.compare`, `Long.compare` or `Double.compare`.

## Comparator: an ordering from outside
`java.util.Comparator<T>` has the abstract method `int compare(T a, T b)` and obeys the same contract. The difference is where the ordering lives: `Comparable` is implemented **by the class itself** and gives one natural ordering; a `Comparator` is a **separate object**, so you can have as many orderings as you like (by name, by age, by name then age) without touching the class, and even for classes you cannot edit. This is the Strategy pattern in miniature: the sorting algorithm is fixed, and the comparison strategy is plugged in through an interface.

## Functional interfaces and lambdas
An interface with exactly one abstract method is a **functional interface**, and Java lets you create an instance of one with a **lambda expression** instead of writing a class.

```java
@FunctionalInterface interface IntOp { int apply(int a, int b); }
IntOp add = (a, b) -> a + b;
IntOp pow = (a, b) -> { int r = 1; for (int i = 0; i < b; i++) r *= a; return r; };
add.apply(3, 4)   // 7
pow.apply(2, 10)  // 1024
```

The compiler converts the lambda into an object of some class that implements `IntOp`, whose `apply` runs the lambda's body. The optional `@FunctionalInterface` annotation asks the compiler to check the "exactly one abstract method" condition: on an interface with two abstract methods it reports `Unexpected @FunctionalInterface annotation; Two is not a functional interface`. Default and static methods do not count towards the one. `Comparator`, `Runnable`, `Comparable` and the `java.util.function` family (`Function`, `Predicate`, `Supplier`, `Consumer`) are all functional interfaces, which is why you can write `xs.sort((p, q) -> Integer.compare(p.age(), q.age()))` or pass a method reference such as `Integer::compare` or `String::toUpperCase`.

This is the meeting point of the course's two halves. In OCaml a function is a value of type `int -> int -> int`; in Java it is an object of a functional interface type such as `IntOp`. The interface is the Java way of naming a function type.

# Sealed interfaces and the ML connection
The previous lesson ended with the **expression problem**: a class hierarchy makes it easy to add new kinds of thing (a new subclass) and hard to add new operations (a new method in every class), while an ML datatype is the other way round. Modern Java (17 onwards for sealed types, 21 for pattern-matching `switch`) gives you the ML trade-off directly, using an interface.

```java
sealed interface Expr permits Num, Add, Mul { }
record Num(int v) implements Expr { }
record Add(Expr l, Expr r) implements Expr { }
record Mul(Expr l, Expr r) implements Expr { }

static int eval(Expr e) {
    return switch (e) {
        case Num n -> n.v();
        case Add a -> eval(a.l()) + eval(a.r());
        case Mul m -> eval(m.l()) * eval(m.r());
    };
}
```

- `sealed ... permits Num, Add, Mul` says that **only** these three types may implement `Expr`. The set of cases is closed, exactly like the constructors of an ML datatype.
- A `record` is a concise immutable class: its fields are `private final`, and the constructor, accessors (`l()`, `r()`), `equals`, `hashCode` and `toString` are generated.
- Because the cases are known, the compiler checks the `switch` for **exhaustiveness**, as OCaml checks a `match`. Leaving out the `Mul` and `Add` cases gives `the switch expression does not cover all possible input values`.

`eval(new Add(new Num(2), new Mul(new Num(3), new Num(4))))` returns $2 + 3 \times 4 = 14$, and the generated `toString` prints `Add[l=Num[v=2], r=Mul[l=Num[v=3], r=Num[v=4]]]`. Compare the OCaml version, `type expr = Num of int | Add of expr * expr | Mul of expr * expr`, with `eval` written by pattern matching: it is the same program. A sealed interface is a use of interfaces as **sum types** ("an `Expr` is one of these"), whereas everything earlier in this lesson used interfaces as **open contracts** ("anything that can do these things is one"). Both are legitimate; choose by asking whether new kinds or new operations will arrive more often.

# How this is assessed
Object-oriented programming is examined in Paper 1, and abstract classes and interfaces appear in a large share of its questions, usually as one part of a longer question. The question types, with a method for each:

**1. "Which lines fail to compile, and why?" or "What is printed?"** Method: for each class, list what it inherits (fields, concrete methods, abstract methods, defaults). Check that every concrete class implements every abstract method, with `public` access for interface methods. Check every `new` (never of an abstract class or interface, except anonymously). For casts, ask whether the compiler can prove failure (a `final` class that does not implement the interface) or must leave it to run time. For calls to methods with several inherited bodies, apply the three resolution rules in order. Quote the reason in one clause for each line.

**2. "Explain the difference between ..." (2 to 6 marks).** Method: give the comparison in terms of **state** (fields), **construction**, **multiplicity** (one superclass, many interfaces) and **meaning** (is-a versus can-do), with a one-line example of each. For "why does Java not support multiple inheritance?", describe the diamond, name both problems (duplicated state and ambiguous behaviour), and say precisely how interfaces avoid each, mentioning that default methods reintroduce only the second, which the compiler resolves or rejects.

**3. "Design classes for ..." (6 to 10 marks).** Method: identify shared state (abstract class), capabilities and roles (interfaces), and closed sets of cases (sealed interface with records). Show method signatures and the key fields, mark the template method `final`, and keep fields `private`. Justify every `abstract`, `interface` and `final` in a sentence. Examiners reward a reason more than a keyword.

**4. "Implement Comparable (or a Comparator) for ..."** Method: compare the most significant field first with `Integer.compare` or `compareTo`, return as soon as a field differs, and then argue that the three contract conditions hold, including consistency with `equals`.

# Worked examples
::: example d1 | Which lines compile?
Using `Shape`, `Circle` and `Rect` from the lesson (with `Shape` abstract, declaring `abstract double area()` and `abstract double perimeter()`), say which of these lines compile, and give the reason for each that does not.

```java
Shape a = new Circle(2);                 // line 1
Shape b = new Shape("blob");             // line 2
Circle c = a;                            // line 3
Shape d = new Shape("unit") { double area() { return 1; } double perimeter() { return 4; } };  // line 4
class Square extends Shape { Square() { super("square"); } double area() { return 1; } }      // line 5
abstract class Polygon extends Shape { Polygon() { super("poly"); } abstract int sides(); }   // line 6
```
--- solution
- **Line 1 compiles.** `Circle` is a concrete subclass, and an upcast from `Circle` to `Shape` is always allowed.
- **Line 2 fails**: `Shape is abstract; cannot be instantiated`. Abstract classes are never instantiated directly, even though `Shape` has a constructor.
- **Line 3 fails**: `incompatible types: Shape cannot be converted to Circle`. The static type of `a` is `Shape`, and a downcast needs an explicit `(Circle) a`. (It would succeed at run time, since the object really is a `Circle`, but the compiler checks static types only.)
- **Line 4 compiles.** It declares an anonymous concrete subclass of `Shape` implementing both abstract methods and instantiates that subclass; `d.describe()` prints `unit: area 1.000, perimeter 4.000`.
- **Line 5 fails**: `Square is not abstract and does not override abstract method perimeter() in Shape`. Every inherited abstract method must be implemented by a concrete class.
- **Line 6 compiles.** `Polygon` is declared abstract, so it may leave `area()` and `perimeter()` unimplemented and add a new abstract method `sides()`; its concrete subclasses must implement all three.

Mark-scheme style: one mark per line, awarded only with the correct reason.
:::

::: example d2 | One interface, two representations
(a) Write an interface `IntStack` with `push`, `pop`, `isEmpty` and a default `peek`. (b) Give array-based and linked implementations. (c) Write `total(IntStack s)`, which pops and sums every element, and state the output of pushing $1^2, 2^2, \dots, 5^2$ onto each implementation and printing `s.peek() + " " + total(s)`. (d) Explain why `LinkedIntStack` overrides `peek` although it need not.
--- solution
(a) and (b) are the `IntStack`, `ArrayIntStack` and `LinkedIntStack` code in the section on interfaces. The points a marker checks:
- the interface methods carry no `public` keyword (it is implicit), but every implementing method is declared `public`;
- `pop` on an empty stack throws `NoSuchElementException` rather than returning a magic value such as $-1$ (which would be a legitimate element);
- the array version doubles its capacity when full (`Arrays.copyOf(items, 2 * size)`), so each `push` costs amortised constant time.

(c) `total` uses only interface methods:

```java
static int total(IntStack s) { int t = 0; while (!s.isEmpty()) t += s.pop(); return t; }
```

The pushes are $1, 4, 9, 16, 25$, so the top is $25$ and the sum is $1 + 4 + 9 + 16 + 25 = 55$. Both implementations print `25 55`. Note that the string concatenation evaluates `s.peek()` before `total(s)` (Java evaluates operands left to right), so `peek` sees the full stack; written the other way round, `total(s) + " " + s.peek()` would empty the stack first and `peek` would throw.

(d) The default `peek` pops and re-pushes. For the linked stack that discards one node and allocates a new one on every peek; the override reads `top.v` directly in constant time with no allocation. The default is correct for every implementation; the override is faster for this one. This is the intended use of default methods.
:::

::: example d2 | Resolving inherited defaults
Given

```java
interface A { default String hello() { return "A"; } }
interface B extends A { default String hello() { return "B"; } }
interface C extends A { }
class D implements B, C { }
class P { public String hello() { return "P"; } }
interface X { default String hello() { return "X"; } }
interface Y { default String hello() { return "Y"; } }
class Q extends P implements X { }
class T implements X, Y { }
```

state, with reasons, the result of `new D().hello()` and `new Q().hello()`, say what is wrong with `T`, and correct it so that `new T().hello()` returns `"XY"`.
--- solution
- `new D().hello()` returns `"B"`. No class in `D`'s superclass chain declares `hello`, so rule 1 does not apply. The candidate defaults are `B.hello` and `A.hello` (via `C`). `B` extends `A`, so `B`'s default is more specific and overrides `A`'s (rule 2).
- `new Q().hello()` returns `"P"`. `Q` inherits `hello` from its superclass `P`, and a class method always beats an interface default (rule 1), even though `P` knows nothing about `X`.
- `T` does not compile: `types X and Y are incompatible; class T inherits unrelated defaults for hello() from types X and Y`. Neither interface extends the other, so rule 2 cannot choose, and Java refuses to guess (rule 3).
- Correction:

```java
class T implements X, Y {
    public String hello() { return X.super.hello() + Y.super.hello(); }
}
```

The override is the class's own method, so rule 1 now decides; `X.super.hello()` and `Y.super.hello()` call the two defaults explicitly, giving `"XY"`. The override must be `public`, since interface methods are public.
:::

::: example d3 | A design question: library loans
A university library lends books, DVDs and laptops. Every item has a catalogue id, a loan period and a daily fine for late return, with the fine capped (£10 by default, £15 for DVDs and £50 for laptops). Books and laptops can be renewed, up to 3 times and 0 times respectively; DVDs cannot. Design the classes, justifying your use of abstract classes and interfaces, and compute the fines for a book 5 days late (20p a day), a DVD 30 days late (£1 a day) and a laptop 3 days late (£5 a day).
--- solution
**Analysis.** Every item has an id and a fine calculation that follows the same rule (days late times daily rate, capped): shared state and a shared algorithm, so an abstract class `LibraryItem`. Renewal is a capability that some items have and others lack, and it is independent of the item hierarchy: an interface `Renewable`.

```java
interface Renewable {
    int maxRenewals();
    default boolean canRenew(int renewalsSoFar) { return renewalsSoFar < maxRenewals(); }
}
abstract class LibraryItem {
    private final String id;
    protected LibraryItem(String id) {
        if (id == null || id.isEmpty()) throw new IllegalArgumentException("id");
        this.id = id;
    }
    public final String id() { return id; }
    protected abstract int loanDays();
    protected abstract int dailyFinePence();
    protected int maxFinePence() { return 1000; }
    public final int finePence(int daysLate) {
        if (daysLate <= 0) return 0;
        return Math.min(daysLate * dailyFinePence(), maxFinePence());
    }
}
final class Book extends LibraryItem implements Renewable {
    Book(String id) { super(id); }
    protected int loanDays() { return 21; }
    protected int dailyFinePence() { return 20; }
    public int maxRenewals() { return 3; }
}
final class Dvd extends LibraryItem {
    Dvd(String id) { super(id); }
    protected int loanDays() { return 7; }
    protected int dailyFinePence() { return 100; }
    @Override protected int maxFinePence() { return 1500; }
}
final class Laptop extends LibraryItem implements Renewable {
    Laptop(String id) { super(id); }
    protected int loanDays() { return 1; }
    protected int dailyFinePence() { return 500; }
    @Override protected int maxFinePence() { return 5000; }
    public int maxRenewals() { return 0; }
}
```

**Justification, point by point.**
- `LibraryItem` is abstract because there is no such thing as a plain "item", and it holds the `private final id` with validation in its constructor: state, so it cannot be an interface.
- `finePence` is a `final` template method: the capping rule is fixed for all items, and only the rates vary. Money is held in integer pence, never in `double`, to avoid rounding errors.
- `maxFinePence` is a concrete hook with a default of 1000p, overridden only where the policy differs. Not every step of a template has to be abstract.
- `Renewable` is an interface because renewal is a role that cuts across the hierarchy, and it may later apply to things that are not `LibraryItem`s at all (a room booking, say). Its default `canRenew` is written purely in terms of `maxRenewals`.
- The concrete classes are `final`, since nothing is designed to extend them.

**Fines.** Book: $5 \times 20 = 100$p, under the 1000p cap, so £1.00. DVD: $30 \times 100 = 3000$p, capped at 1500p, so £15.00. Laptop: $3 \times 500 = 1500$p, under the 5000p cap, so £15.00. Total 3100p, £31.00. A client uses the capability with a type test: `if (item instanceof Renewable r && r.canRenew(2)) ...` gives `true` for the book (2 < 3) and `false` for the laptop (2 is not less than 0), and the DVD is not `Renewable`. Running the code confirms each figure.
:::

::: stretch | Ordering software versions
Version numbers such as `1.2`, `1.10` and `1.9.9` must be sorted numerically part by part, so that `1.9.9 < 1.10`, and versions differing only by trailing zeros (`1.2` and `1.2.0`) are equal.

(a) Explain why sorting the strings gives the wrong answer for `0.99, 1.10, 1.2, 1.2.0, 1.9.9, 2, 1.10.0.1`. (b) Write an immutable class `Version implements Comparable<Version>` with `equals` and `hashCode` consistent with `compareTo`. (c) Prove that your `compareTo` satisfies antisymmetry and transitivity. (d) Show what goes wrong if trailing zeros are not removed.
--- solution
(a) Strings compare character by character, so `"1.10"` < `"1.2"` because `'1'` < `'2'` at the third character. Sorting the strings gives `[0.99, 1.10, 1.10.0.1, 1.2, 1.2.0, 1.9.9, 2]`, which puts 1.10 before 1.2, and treats `1.2` and `1.2.0` as different.

(b)

```java
public final class Version implements Comparable<Version> {
    private final int[] parts;
    public Version(String s) {
        String[] bits = s.split("\\.");
        int n = bits.length;
        while (n > 1 && Integer.parseInt(bits[n - 1]) == 0) n--;   // drop trailing zeros
        parts = new int[n];
        for (int i = 0; i < n; i++) {
            parts[i] = Integer.parseInt(bits[i]);
            if (parts[i] < 0) throw new IllegalArgumentException(s);
        }
    }
    @Override public int compareTo(Version o) {
        int n = Math.min(parts.length, o.parts.length);
        for (int i = 0; i < n; i++) {
            int c = Integer.compare(parts[i], o.parts[i]);
            if (c != 0) return c;
        }
        return Integer.compare(parts.length, o.parts.length);
    }
    @Override public boolean equals(Object o) { return o instanceof Version v && Arrays.equals(parts, v.parts); }
    @Override public int hashCode() { return Arrays.hashCode(parts); }
}
```

Sorting the seven versions gives `[0.99], [1.2], [1.2], [1.9.9], [1.10], [1.10.0.1], [2]` (printed as part arrays), and `new Version("1.2").compareTo(new Version("1.2.0"))` is `0` while `equals` is `true`. A `TreeSet` and a `HashSet` of the seven both have size 6, as consistency requires.

(c) The method is the **lexicographic order** on sequences of integers: compare at the first position where the sequences differ, and if one is a prefix of the other, the shorter is smaller. Let $x = (x_1, \dots, x_m)$, $y = (y_1, \dots, y_n)$.

*Antisymmetry.* Let $k$ be the first index with $x_k \ne y_k$, if any. Then `x.compareTo(y)` is the sign of `Integer.compare(x_k, y_k)`, and `y.compareTo(x)` finds the same first index $k$ (the condition $x_i = y_i$ is symmetric) and returns `Integer.compare(y_k, x_k)`, which has the opposite sign, because `Integer.compare` is antisymmetric on integers. If no such $k$ exists, both calls compare $m$ with $n$, again with opposite signs (or both zero when $m = n$).

*Transitivity.* Suppose $x > y$ and $y > z$. Let $k$ be where $x$ and $y$ first differ (or, if $y$ is a proper prefix of $x$, let $k = n + 1$, treating the missing $y_{k}$ as "smaller than anything"), and $j$ likewise for $y$ and $z$. If $k < j$, then $x$ and $z$ agree below $k$, and at $k$ we have $x_k > y_k = z_k$ (or $z$ has ended), so $x > z$. If $j < k$, they agree below $j$ and $x_j = y_j > z_j$, so $x > z$. If $j = k$, then $x_k > y_k > z_k$ by transitivity of integer order, so $x > z$. The prefix cases fit the same pattern because "has ended" behaves as a value below every integer. The third contract condition follows similarly, since `compareTo` returns 0 only when the normalised arrays are identical.

(d) Without normalisation, `1.2` is the array `[1, 2]` and `1.2.0` is `[1, 2, 0]`; the first is a prefix of the second, so `compareTo` returns a negative number and says $1.2 < 1.2.0$. If `equals` were written to treat them as equal, `compareTo` would be inconsistent with `equals` and a `TreeSet` would keep both while a `HashSet` kept one. If `equals` compared raw arrays, the two would be consistent with each other but would contradict the stated requirement. Normalising in the constructor keeps a single canonical form, so every method agrees, and the class is immutable, so the canonical form can never be broken afterwards.
:::

# Common mistakes
- **Forgetting `public` when implementing an interface method.** Interface methods are implicitly public; leaving the modifier off in the class is "attempting to assign weaker access privileges".
- **Believing an abstract class cannot have a constructor.** It can and usually should, to initialise its own private fields; subclass constructors call it with `super(...)`.
- **Thinking `new Shape(...) { ... }` instantiates an abstract class.** It instantiates an anonymous concrete subclass.
- **Thinking interfaces can hold instance variables.** Every interface field is `public static final`, a shared constant.
- **Calling an interface's static method without the interface name.** Static interface methods are not inherited; write `X.util()`.
- **Assuming default methods beat superclass methods.** Classes always win (rule 1).
- **Saying a class implementing two interfaces with the same default "gets the first one listed".** Order in the `implements` clause is irrelevant; unrelated conflicting defaults are a compile error until the class overrides.
- **Comparing with subtraction.** `x - y` overflows; use `Integer.compare`.
- **Saying "Java has no multiple inheritance".** It has multiple inheritance of type (interfaces) and single inheritance of implementation and state.
- **Calling abstract methods from a constructor**, which runs subclass code on a half-built object.

# Exam technique
- For "what is printed / does it compile" questions, annotate each class with what it inherits before reading `main`. Most marks are lost by missing one inherited abstract method or one missing `public`.
- When asked to "explain", always pair a rule with its reason: "an abstract method cannot be `final` *because* it exists to be overridden".
- In design answers, write signatures, not full bodies, unless asked; spend the words on justification. One sentence per design decision is the target.
- When you use an interface, say what it buys: "any class, whatever it extends, can be renewable".
- If a question mentions "adding a method later without breaking existing code", the expected answer is a default method.

# Board notes
- **Cambridge versus A level.** OCR H446 and AQA 7517 expect you to recognise classes, inheritance and polymorphism, and pseudocode for them; neither tests abstract classes, interface default methods or resolution rules in detail. The Tripos expects precise Java semantics, including compiler error reasons.
- **Versions of Java.** Default and static interface methods arrived in Java 8, private interface methods in Java 9, records in Java 16, sealed types in Java 17 and pattern-matching `switch` in Java 21. Older past papers predate some of these; their questions remain valid, but a modern answer may use the newer features where they genuinely help. All code here was run on Java 21.
- **C++ and Python.** C++ allows multiple class inheritance, with `virtual` inheritance to share the diamond's top; Python allows it too and resolves methods with a linearisation (the method resolution order). Java's interfaces are a deliberate middle path.

# Connections
- **Previous lesson, inheritance and polymorphism**: abstract methods complete the template method idea, and dynamic dispatch explains why `describe()` reaches `Circle.area`.
- **Next lesson, generics and collections**: the whole Collections framework is interfaces (`Collection`, `List`, `Set`, `Map`, `Iterator`) with skeletal abstract classes behind them, and `Comparable<T>` and `Comparator<T>` are generic interfaces.
- **Exceptions**: interface methods can declare checked exceptions, and an implementation may throw fewer, never more.
- **Design patterns**: Strategy (a `Comparator`), Observer (a listener interface), State, Composite and Decorator are all "program to an interface".
- **Foundations of Computer Science**: functional interfaces are Java's function types, and sealed interfaces with records are ML datatypes.

# Summary
- An abstract class is an incomplete class: it may have fields, constructors and code, cannot be instantiated, and obliges concrete subclasses to implement its abstract methods. Abstract methods cannot be `private`, `static` or `final`.
- An interface is a type made of `public abstract` methods and `public static final` constants, plus (since Java 8 and 9) default, static and private methods. It has no instance state and no constructors.
- A class extends one class and implements many interfaces: multiple inheritance of type, single inheritance of state and implementation. This avoids the diamond's duplicated state.
- Conflicting defaults are resolved by: classes win; the more specific interface wins; otherwise the class must override, and may call `X.super.m()`.
- Use an abstract class for shared state and code, an interface for a capability or role, and both together (a skeletal implementation) for a library type.
- `Comparable` and `Comparator` must obey antisymmetry, transitivity and substitutability; never compare by subtraction.
- Functional interfaces are function types, filled in by lambdas; sealed interfaces with records are ML datatypes.

# Sources
- University of Cambridge Department of Computer Science and Technology, Object-Oriented Programming course page and syllabus, 2026 to 27 (lectures "Inheritance" and "Polymorphism and Multiple Inheritance"; principal lecturer R. Harle): https://www.cl.cam.ac.uk/teaching/2627/OOProg/
- Computer Laboratory past exam papers for Object-Oriented Programming, Paper 1: https://www.cl.cam.ac.uk/teaching/exams/pastpapers/t-Object-OrientedProgramming.html
- D. J. Eck, *Introduction to Programming Using Java*, Javanotes 9, Section 5.5 on abstract classes and Section 5.7 "Interfaces" (5.7.1 defining and implementing, 5.7.2 default methods, 5.7.3 interfaces as types), free online: https://math.hws.edu/javanotes-swing/c5/s7.html
- J. Gosling et al., *The Java Language Specification, Java SE 21 Edition*, Chapter 8 (§8.1.1.1 abstract classes, §8.4.8 inheritance and overriding) and Chapter 9 (interfaces, §9.4.1 inheritance of default methods): https://docs.oracle.com/javase/specs/jls/se21/html/jls-9.html
- Java SE 21 API documentation for `java.lang.Comparable` (the contract quoted in the section on library interfaces).
- J. Bloch, *Effective Java* (3rd edition), Item 20 "Prefer interfaces to abstract classes" (skeletal implementations) and Item 14 "Consider implementing Comparable". Not free; cited for these two ideas.
- All Java code in this lesson was compiled and run with OpenJDK 21; every output and compiler message quoted comes from those runs.

# Retrieval
Q: Can an abstract class have a constructor, and who calls it?
A: Yes. Subclass constructors call it with `super(...)`; it usually initialises the abstract class's own private fields.

Q: Which three modifiers can never be combined with `abstract` on a method?
A: `private`, `static` and `final`, because each prevents the method from being overridden by dynamic dispatch.

Q: What are interface methods without a body, and interface fields, implicitly?
A: Methods are `public abstract`; fields are `public static final` constants and must be initialised.

Q: What does `new Shape("unit") { ... }` create when `Shape` is abstract?
A: An object of a new anonymous concrete subclass of `Shape` (named something like `Main$1`).

Q: Name the two problems of the diamond.
A: Duplicated state (one copy of the top class's fields or two?) and ambiguous behaviour (whose overriding method runs?).

Q: State the three rules for resolving inherited default methods.
A: Classes win (including superclass methods); otherwise the more specific interface wins; otherwise the class must override, optionally calling `X.super.m()`.

Q: Why were default methods added in Java 8?
A: Interface evolution: to add methods such as `forEach` and `sort` to existing interfaces without breaking every implementing class.

Q: Why does `(Runnable) "hi"` fail to compile when `(Runnable) new Object()` compiles?
A: `String` is final and does not implement `Runnable`, so the cast provably fails; an `Object` might be a subclass instance that implements it, so that check is left to run time.

Q: Why is `(x, y) -> x - y` a broken comparator?
A: Integer subtraction overflows: `MIN_VALUE - 1` wraps to `2147483647`, so the sign is wrong. Use `Integer.compare`.

Q: What is a functional interface?
A: An interface with exactly one abstract method (defaults and statics do not count); its instances can be written as lambdas.

Q: What does `sealed interface Expr permits Num, Add, Mul` buy you?
A: A closed set of implementing types, like ML constructors, so a pattern-matching `switch` can be checked for exhaustiveness.

# Questions
::: q mcq d1 id=ia-01 sec=1
Which statement best describes how Java separates the two jobs that `extends` does?
- [ ] Abstract classes provide subtyping only, and interfaces provide implementation only.
- [x] Interfaces give a class extra types (any number of them), while implementation and state are inherited from exactly one superclass.
- [ ] Interfaces give implementation from many sources, while abstract classes give a single type.
- [ ] `implements` and `extends` are interchangeable; the choice is a matter of style.
--- explanation
A class may implement many interfaces (multiple inheritance of type) but extends one class (single inheritance of state and code). The first and third options reverse or mix up the roles; abstract classes give both a type and implementation. The last is false: `class T implements Shape` with `Shape` a class, or `extends` with an interface, does not compile.
:::

::: q mcq d1 id=ia-02 sec=2 kind=detail
Which declaration inside `abstract class Shape` compiles?
- [ ] `private abstract double area();`
- [ ] `static abstract double area();`
- [ ] `final abstract double area();`
- [x] `protected abstract double area();`
--- explanation
An abstract method must be overridable, so it may have any access except `private`, and it cannot be `static` (not dynamically dispatched) or `final` (may not be overridden). Each of the first three gives "illegal combination of modifiers". `protected abstract` is the usual choice for a template method's steps.
:::

::: q mcq d2 id=ia-03 sec=2
`abstract class Registry { private final List<String> names = new ArrayList<>(); public void add(String n) { names.add(n); } }` has no abstract methods. Which is true?
- [ ] It does not compile: an abstract class must declare at least one abstract method.
- [x] It compiles, but `new Registry()` is rejected; only subclasses (including anonymous ones) can be instantiated.
- [ ] It compiles, and `new Registry()` is allowed because there is nothing left unimplemented.
- [ ] It compiles only if the field is made `protected`.
--- explanation
`abstract` on a class means "cannot be instantiated directly", whether or not it has abstract methods. Option 1 confuses this with the converse rule (a class *with* an abstract method must be abstract). Option 3 ignores the keyword. Private fields are fine in an abstract class.
:::

::: q mcq d2 id=ia-04 sec=2 kind=detail
With `Shape` abstract, the line `Shape u = new Shape("unit") { double area() { return 1; } double perimeter() { return 4; } };` appears in `class Main`. What does `u.getClass().getName()` return?
- [ ] `Shape`
- [x] `Main$1`
- [ ] Nothing: the line does not compile because `Shape` is abstract.
- [ ] `Shape$1`
--- explanation
The expression declares an anonymous concrete subclass of `Shape`, which the compiler names after the enclosing class with a number: `Main$1`. `getClass()` reports the dynamic type, so not `Shape`. It compiles because the anonymous class implements both abstract methods.
:::

::: q numeric d1 id=ia-05 sec=2 answer=12.566 tol=0.001
Using the lesson's `Shape` and `Circle`, `new Circle(2).describe()` prints `circle: area A, perimeter 12.566`. What number appears as A (to 3 decimal places)?
--- explanation
`Circle.area` returns $\pi r^2 = 4\pi \approx 12.566$; `describe` is the template method in `Shape`, and its call to `area()` is dispatched to `Circle.area`. (The perimeter $2\pi r = 4\pi$ happens to be the same number when $r = 2$.)
:::

::: q mcq d1 id=ia-06 sec=3 kind=detail
In `interface Limits { int MAX = 10; }`, the field `MAX` is implicitly
- [ ] `private final`
- [ ] `public` but not `static`, so each implementing object has its own copy
- [x] `public static final`
- [ ] `protected static`
--- explanation
Interfaces have no instance state, so every field is a shared constant: `public static final`, and it must be initialised. Assigning to it gives "cannot assign a value to static final variable MAX".
:::

::: q mcq d1 id=ia-07 sec=3 kind=detail
`interface IntStack { void push(int x); }` and `class T implements IntStack { void push(int x) { } }`. What happens?
- [ ] It compiles: `push` is implemented with the same signature.
- [x] Compile error: `push` in `T` would have weaker access than the interface's `public` method.
- [ ] Compile error: interface methods must be declared `abstract` explicitly.
- [ ] It compiles, but calling `push` through an `IntStack` variable throws at run time.
--- explanation
Interface methods are implicitly `public`, and an implementation cannot reduce access ("attempting to assign weaker access privileges; was public"). Writing `abstract` in the interface is optional, and Java reports this at compile time, not run time.
:::

::: q mcq d2 id=ia-08 sec=3
Which of these lines compiles? (Assume `java.util.*` is imported.)
- [ ] `Runnable r = (Runnable) "hi";`
- [ ] `Runnable r = (Runnable) Integer.valueOf(3);`
- [x] `Runnable r = (Runnable) new ArrayList<String>();`
- [ ] None of them: you cannot cast to an interface type.
--- explanation
The compiler rejects a cast only if it can prove it must fail. `String` and `Integer` are `final` and do not implement `Runnable`, so those casts are rejected. `ArrayList` is not final, so a subclass might implement `Runnable`; the cast compiles and throws `ClassCastException` at run time. Casts to interfaces are allowed in general.
:::

::: q mcq d2 id=ia-09 sec=3
`interface X { static String util() { return "u"; } }` and `class T implements X { String g() { return util(); } }`. What happens?
- [ ] `g()` returns `"u"`.
- [x] Compile error: `cannot find symbol`, because static interface methods are not inherited; write `X.util()`.
- [ ] Compile error: interfaces cannot have static methods.
- [ ] It compiles, but `g()` throws `AbstractMethodError`.
--- explanation
Since Java 8 interfaces may have static methods, but unlike static methods of a superclass they are not inherited by implementing classes, so the unqualified name is not in scope. The fix is `X.util()`.
:::

::: q numeric d2 id=ia-10 sec=3 answer=2 tol=0
An empty stack implements the lesson's `IntStack` with the default `pushAll`, which calls the private `checkedPush` on each argument in turn (throwing `IllegalArgumentException` on a negative). After `pushAll(5, 8, -3, 2)` throws, how many elements does the stack hold?
--- explanation
5 and 8 are pushed; `checkedPush(-3)` throws before pushing, and the loop never reaches 2. A default method is ordinary code, not a transaction, so the two pushes remain: size 2 (confirmed by running it).
:::

::: q mcq d2 id=ia-11 sec=4
`TA` would extend both `Student` and `Staff`, each of which extends `Person` (with a field `name`) and overrides `greet()`. Which pair of problems is the diamond problem?
- [ ] `TA` cannot have a constructor, and `greet` cannot be public.
- [x] Whether a `TA` holds one copy of `Person`'s fields or two, and which overriding `greet` a call on a `TA` should run.
- [ ] `TA` objects would be too large, and casting to `Person` would be slow.
- [ ] `Person` would have to be abstract, and `name` would have to be static.
--- explanation
The two problems are duplicated state and ambiguous behaviour. The other options name invented or minor issues; size and speed are implementation costs, not the conceptual problem.
:::

::: q mcq d2 id=ia-12 sec=4
Why does multiple inheritance of interfaces not suffer from the diamond's duplicated-state problem?
- [ ] Because the compiler copies interface fields into each class only once.
- [x] Because interfaces have no instance fields, so there is no state to duplicate.
- [ ] Because a class may implement at most two interfaces.
- [ ] Because interfaces are always declared `final`.
--- explanation
Interface fields are `public static final` constants that belong to the interface, not to objects, so a class implementing many interfaces still has exactly one path along which instance fields are inherited. There is no limit on the number of interfaces, and interfaces cannot be `final`.
:::

::: q mcq d2 id=ia-13 sec=5 kind=detail
`class P { public String hello() { return "P"; } }`, `interface X { default String hello() { return "X"; } }`, `class Q extends P implements X { }`. What does `new Q().hello()` return?
- [x] `"P"`
- [ ] `"X"`
- [ ] Nothing: compile error, conflicting `hello` methods.
- [ ] `"PX"`
--- explanation
Rule 1: a method inherited from a superclass beats any interface default. There is no conflict to report, and Java never combines two bodies automatically.
:::

::: q mcq d2 id=ia-14 sec=5
`A` has default `hello()` returning `"A"`; `B extends A` overrides it to return `"B"`; `C extends A` adds nothing; `class D implements C, B { }`. What does `new D().hello()` return?
- [ ] `"A"`, because `C` is listed first.
- [x] `"B"`, because `B` is more specific than `A`.
- [ ] Compile error: `D` inherits two defaults.
- [ ] `"A"`, because `A` is the common superinterface.
--- explanation
The order in the `implements` clause is irrelevant. The candidates are `A.hello` (via `C`) and `B.hello`; since `B` extends `A`, `B`'s default overrides `A`'s (rule 2), so there is no conflict.
:::

::: q mcq d3 id=ia-15 sec=5 kind=detail
`interface X2 { default String hello() { return "X"; } }`, `interface Y2 extends X2 { }`, `class Z2 implements Y2 { public String hello() { return X2.super.hello(); } }`. What happens?
- [ ] It compiles, and `new Z2().hello()` returns `"X"`.
- [x] Compile error: `X2.super` may name only a direct superinterface of `Z2`, and `X2` is not one (javac says "not an enclosing class: X2").
- [ ] It compiles, but the call recurses forever.
- [ ] Compile error: `Z2` must also implement `X2` explicitly, as well as `Y2`, to inherit its default.
--- explanation
The `I.super.m()` form names a direct superinterface. Here the direct superinterface is `Y2`, so `Y2.super.hello()` works (and reaches `X2`'s default by inheritance). Option 4 is wrong: `Z2` inherits `X2`'s default through `Y2` without listing it. There is no recursion because `X2.super` would not call `Z2.hello`.
:::

::: q mcq d2 id=ia-16 sec=5
Why does `interface Named { default boolean equals(Object o) { return true; } }` fail to compile?
- [ ] Interfaces may not declare methods with the name `equals`.
- [x] A default method may not override a public method of `Object`; and since classes win, it could never be used anyway.
- [ ] Default methods must be `static`.
- [ ] `equals` must be declared `final` in an interface.
--- explanation
The message is "default method equals in interface X overrides a member of java.lang.Object". An interface *may* declare `boolean equals(Object o);` abstractly (as `Comparator` does, to document it), so option 1 is false. Every class inherits `equals` from its superclass chain, and rule 1 would always pick that over a default.
:::

::: q mcq d1 id=ia-17 sec=5
What problem were default methods introduced to solve?
- [ ] Allowing interfaces to hold instance state.
- [ ] Making lambdas faster.
- [x] Adding methods to published interfaces (such as `forEach` on `Iterable`) without breaking existing implementations.
- [ ] Letting a class extend two classes.
--- explanation
Before Java 8, a new interface method broke every implementing class. A default body is inherited by old classes automatically. Interfaces still have no state, and classes still have one superclass.
:::

::: q mcq d2 id=ia-18 sec=6
In which situation must you use an interface rather than an abstract class?
- [ ] The related classes share a validated `private final` field.
- [ ] You need a constructor that checks its argument.
- [x] Classes that already extend different superclasses (for example `Thread` subclasses and GUI components) must all be usable as the new type.
- [ ] You want subclasses to inherit a `final` template method that uses private state.
--- explanation
A class has one `extends` slot; if it is already taken, the new type can only be added through `implements`. The other three all need state or constructors, which only a class can provide.
:::

::: q mcq d2 id=ia-19 sec=6
What role does `AbstractList` play in the Collections library?
- [ ] It is the type clients should declare their variables with.
- [x] A skeletal implementation: it implements most of the `List` interface in terms of a few abstract methods (such as `get` and `size`), so new list classes are easy to write.
- [ ] It is a final class that all lists must extend.
- [ ] It replaces the `List` interface for performance.
--- explanation
Clients program to the interface `List`; implementers may extend `AbstractList` to save work, or implement `List` directly if their superclass slot is taken. It is abstract, not final, and it does not replace the interface.
:::

::: q numeric d2 id=ia-20 sec=7 answer=2147483647 tol=0 kind=detail
`Comparator<Integer> bad = (x, y) -> x - y;`. What does `bad.compare(Integer.MIN_VALUE, 1)` return?
--- explanation
$-2^{31} - 1$ does not fit in an `int`; it wraps round by $2^{32}$ to $2^{31} - 1 = 2147483647$. The positive result wrongly claims that `MIN_VALUE` is greater than 1, while `Integer.compare(Integer.MIN_VALUE, 1)` correctly returns $-1$.
:::

::: q mcq d2 id=ia-21 sec=7
Which interface is a functional interface?
- [ ] `interface Shape2 { double area(); double perimeter(); }`
- [x] `interface Pred { boolean test(int x); default Pred negate() { return x -> !test(x); } static Pred always() { return x -> true; } }`
- [ ] `interface Empty { }`
- [ ] `interface Consts { int A = 1; int B = 2; }`
--- explanation
A functional interface has exactly one abstract method; default and static methods do not count, so `Pred` qualifies and can be written as a lambda. `Shape2` has two abstract methods; `Empty` and `Consts` have none.
:::

::: q mcq d3 id=ia-22 sec=7
A class `Name` has `compareTo` that ignores case, but `equals` that is case-sensitive. You add `"Holy"` and `"holy"` to a `TreeSet<Name>` and to a `HashSet<Name>` (with `hashCode` consistent with `equals`). What sizes do you get?
- [ ] 2 and 2
- [ ] 1 and 1
- [x] 1 and 2
- [ ] 2 and 1
--- explanation
A `TreeSet` decides duplicates with `compareTo`, which returns 0, so it keeps one; a `HashSet` uses `equals`, which says they differ, so it keeps two. This is why the contract recommends that `compareTo` be consistent with `equals`. The reverse combination (2 and 1) would need the opposite inconsistency.
:::

::: q numeric d2 id=ia-23 sec=8 answer=21 tol=0
With the lesson's sealed `Expr` and its `eval`, what does `eval(new Mul(new Add(new Num(1), new Num(2)), new Add(new Num(3), new Num(4))))` return?
--- explanation
$(1 + 2) \times (3 + 4) = 3 \times 7 = 21$. The `switch` dispatches on the record type, exactly as an OCaml `match` dispatches on constructors.
:::

::: q mcq d2 id=ia-24 sec=8
`sealed interface Expr permits Num, Add { }` with two records, and `switch (e) { case Num n -> n.v(); }` used as an expression returning `int`. What happens?
- [ ] It compiles; an `Add` at run time returns 0.
- [ ] It compiles; an `Add` at run time throws `MatchException`.
- [x] Compile error: the switch expression does not cover all possible input values.
- [ ] Compile error: records cannot implement interfaces.
--- explanation
Because the interface is sealed, the compiler knows the cases are exactly `Num` and `Add`, and it checks a switch expression for exhaustiveness, like OCaml's match. Records may implement interfaces (they cannot extend classes).
:::

::: q mcq d2 id=ia-25 sec=9
An exam part asks "Explain why an abstract method cannot be declared `final` (1 mark)". Which answer earns the mark?
- [ ] "Because the compiler says illegal combination of modifiers."
- [x] "An abstract method has no body and exists to be overridden in subclasses, but a `final` method may not be overridden, so no class could ever implement it."
- [ ] "Because final methods are faster."
- [ ] "Because abstract classes cannot have final methods."
--- explanation
Examiners want the reason, not the error message. Option 4 is false: abstract classes often have `final` concrete methods (the template method). Speed is irrelevant.
:::

::: q written d2 id=ia-26 sec=4 marks=6
Explain why Java allows a class to implement many interfaces but extend only one class. Your answer should describe the diamond problem, state how interfaces avoided it before Java 8, and explain what default methods changed and how Java deals with it.
--- markscheme
- B1 Describes the diamond: a class inheriting from two classes that share a common superclass.
- B1 Problem 1: duplicated state (one or two copies of the common superclass's fields; who constructs them).
- B1 Problem 2: ambiguous behaviour (which overriding method runs).
- B1 Interfaces (pre-Java 8) have no instance fields and no method bodies, so neither problem can arise; a repeated abstract method is one obligation, met by one implementation.
- B1 Default methods (Java 8) reintroduce problem 2 only, since interfaces still have no fields.
- B1 Resolution: classes win; more specific interface wins; otherwise compile error until the class overrides (using `X.super.m()` if wanted).
--- model
A diamond arises when a class `TA` inherits from `Student` and `Staff`, both of which extend `Person`. Two questions then have no natural answer. First, state: does a `TA` contain one copy of `Person`'s fields or two, and which constructor initialises them? Second, behaviour: if both `Student` and `Staff` override `greet()`, which runs for `ta.greet()`? Languages with multiple class inheritance need extra machinery for both (C++ uses virtual inheritance and explicit qualification).

Java allows only one superclass, so instance fields are inherited along exactly one path and exist exactly once. It allows many interfaces because, before Java 8, an interface contained only abstract methods and constants: no instance fields (so no duplicated state) and no bodies (so nothing ambiguous; if two interfaces declare the same method, the class's single implementation satisfies both).

Java 8's default methods gave interfaces bodies, which reintroduces the behaviour problem but not the state problem. Java resolves it at compile time: a method in the class or a superclass always beats a default; otherwise a default in a more specific interface beats one in a superinterface; otherwise the class must override the method itself, and may call a chosen default with `X.super.m()`.
--- explanation
The commonest lost mark is saying "interfaces solve the diamond" without saying *which* of the two problems, and why default methods leave the state problem solved.
:::

::: q written d3 id=ia-27 sec=6 marks=8
A smart-home system controls devices. Every device has an id and a rated power in watts, and reports its current power draw. Lamps are dimmable (level 0 to 100, drawing rated power times level / 100); cameras always draw their rated power. More dimmable devices (fans, heaters) will be added later, some of which may come from a third-party library whose classes already extend a vendor base class. (a) Design the types, giving signatures and key fields. (b) Justify each use of an abstract class, an interface and `final`. (c) A lamp rated 60 W is set to level 25; with a 5 W camera and a second 60 W lamp at full level, what is the total draw?
--- markscheme
- B1 Abstract class `Device` with `private final` id and rated watts, set in a `protected` constructor.
- B1 Abstract method `currentWatts()` in `Device`.
- B1 Interface `Dimmable` with `setLevel(int)` and `level()` (and a constant or documented range 0 to 100).
- B1 `Lamp extends Device implements Dimmable`; `Camera extends Device`.
- B1 Justifies `Device` as abstract class: shared state and constructor validation; no plain device exists.
- B1 Justifies `Dimmable` as interface: a capability, and third-party classes whose `extends` slot is taken can still implement it.
- B1 Justifies `final` on the concrete classes or on `id()`, and validation in `setLevel`.
- A1 Total 80 W (15 + 5 + 60).
--- model
(a)

```java
interface Dimmable { int MAX_LEVEL = 100; void setLevel(int level); int level(); }
abstract class Device {
    private final String id; private final int ratedWatts;
    protected Device(String id, int ratedWatts) { this.id = id; this.ratedWatts = ratedWatts; }
    public final String id() { return id; }
    protected int ratedWatts() { return ratedWatts; }
    public abstract int currentWatts();
}
final class Lamp extends Device implements Dimmable {
    private int level = 100;
    Lamp(String id) { super(id, 60); }
    public void setLevel(int l) { if (l < 0 || l > MAX_LEVEL) throw new IllegalArgumentException(); level = l; }
    public int level() { return level; }
    public int currentWatts() { return ratedWatts() * level / MAX_LEVEL; }
}
final class Camera extends Device { Camera(String id) { super(id, 5); } public int currentWatts() { return ratedWatts(); } }
```

(b) `Device` is abstract because every device shares an id and a rating (state that must be initialised once, in a constructor) but there is no such thing as a generic device, and `currentWatts` depends on the kind. `Dimmable` is an interface because dimming is a capability, not an identity: fans and heaters will have it, cameras will not, and the third-party classes already extend a vendor class, so they could not extend another abstract class but can still `implements Dimmable`. `id()` is `final` so subclasses cannot change identity; the concrete classes are `final` because they are not designed for extension; `setLevel` validates its range to keep the invariant.

(c) The dimmed lamp draws $60 \times 25 / 100 = 15$ W, the camera 5 W, the full lamp 60 W: total 80 W (confirmed by running the code).
--- explanation
Strong answers separate "what a device is" (abstract class with state) from "what some devices can do" (interface), and use the third-party constraint as the decisive reason for an interface.
:::

::: q written d2 id=ia-28 sec=7 marks=5
`record Student(String name, int year) { }`. Write a `Comparator<Student>` that orders students by year, highest first, and then by name alphabetically. State the result of sorting Zara (1), Amir (2), Bea (1), Cal (2), Ade (3), and explain why `(a, b) -> b.year() - a.year()` would be a poor way to compare years in general.
--- markscheme
- B1 A correct comparator, e.g. `Comparator.comparingInt(Student::year).reversed().thenComparing(Student::name)`, or a lambda comparing years with `Integer.compare(b.year(), a.year())` and then names with `compareTo`.
- B1 Returns at the first field that differs (name compared only when years are equal).
- A1 Order: Ade (3), Amir (2), Cal (2), Bea (1), Zara (1).
- B1 Subtraction can overflow for large-magnitude ints, giving the wrong sign.
- B1 Notes that a comparator must satisfy the contract (antisymmetry, transitivity), which overflow can break.
--- model
```java
Comparator<Student> byYearDescThenName =
    Comparator.comparingInt(Student::year).reversed().thenComparing(Student::name);
```

or explicitly

```java
(a, b) -> { int c = Integer.compare(b.year(), a.year()); return c != 0 ? c : a.name().compareTo(b.name()); }
```

Sorting gives Ade (3), Amir (2), Cal (2), Bea (1), Zara (1): the years in descending order, and within years 2 and 1 the names alphabetically (confirmed by running it). Subtraction works for small years but overflows when the values are far apart (for instance `Integer.MAX_VALUE - (-1)` wraps to `-2147483648`), which reverses the sign and breaks antisymmetry and transitivity; library sorts can then produce unsorted output or throw "Comparison method violates its general contract!". `Integer.compare` never overflows.
--- explanation
Note that `.reversed()` applies to everything built so far, so `.thenComparing(Student::name)` must come after it, not before, or the names would be reversed too.
:::
