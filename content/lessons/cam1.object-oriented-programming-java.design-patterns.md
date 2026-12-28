---
id: cam1.object-oriented-programming-java.design-patterns
title: Design patterns
version: 1
updated: 2026-12-28
minutes: 140
---
# Objectives
- Explain what a design pattern is (and is not), where the idea came from, and the three families of the classic catalogue.
- State the open-closed principle, recognise code that violates it, and refactor it using an interface and composition.
- For each of Strategy, Singleton, Decorator, Composite, State and Observer: state the problem it solves, draw its structure, write it in Java, give an example from the Java library, and state its costs.
- Implement a thread-safe Singleton three ways and explain why the naive lazy version fails, and why many designers regard Singleton as an anti-pattern.
- Trace calls through a chain of decorators and a tree of composites, and predict results when decorators do not commute.
- Distinguish State from Strategy, which have the same shape but a different intent, and choose the right pattern for a described problem.

# Prerequisites
- Interfaces and abstract classes, polymorphism and dynamic dispatch (earlier lessons in this course).
- Encapsulation, `private` constructors and `static` members.
- Lambdas and method references, since a functional interface is often the lightest way to write a Strategy or an Observer.
- Iterators and `ConcurrentModificationException` from the lesson on generics and collections, and `IllegalStateException` from the lesson on exceptions.
- Recursion over trees, from Foundations of Computer Science.

# Why design patterns matter
By now you can write classes, interfaces and inheritance hierarchies. The difficult question is no longer "how do I write this in Java?" but "which classes should exist, and how should they talk to each other?". Two programs with identical behaviour can differ enormously in how easy they are to change, and almost all real software spends most of its life being changed.

Experienced designers do not solve each design problem from scratch. They recognise that a problem has the same **shape** as one they have met before, and reuse the shape of the solution. A **design pattern** is a named, general, reusable solution to a commonly occurring problem in software design. It is not a piece of code you can import. It is a description of classes, interfaces and the relationships between them, together with the problem it solves, the situations in which it applies, and the trade-offs it brings.

The idea came from architecture: Christopher Alexander's *A Pattern Language* (1977) catalogued recurring solutions in the design of towns and buildings, each with a name. Erich Gamma's 1991 PhD thesis applied the idea to software, and in 1994 Gamma, Richard Helm, Ralph Johnson and John Vlissides (the "Gang of Four") published *Design Patterns: Elements of Reusable Object-Oriented Software*, describing **23 patterns** in three families:

- **creational** patterns, about how objects are created (5 patterns, including **Singleton**);
- **structural** patterns, about how classes and objects are composed into larger structures (7, including **Decorator** and **Composite**);
- **behavioural** patterns, about how objects divide responsibilities and communicate (11, including **Strategy**, **State** and **Observer**).

Patterns give you three things. First, **solutions**: proven designs whose pitfalls are already known. Second, **vocabulary**: saying "the renderers are strategies and the shapes form a composite" communicates a whole design in a sentence. Third, **a way to evaluate designs**: each pattern is justified by principles such as the open-closed principle, and learning why it works teaches you to design well even when no pattern fits.

In the Cambridge Part IA Object-Oriented Programming course, the last two lectures are "Design Patterns": the open-closed principle and examples of Singleton, Decorator, State, Composite, Strategy and Observer. Those are exactly the patterns in this lesson. The lecture notes present each in the same way, as an *abstract problem*, an *example problem*, and the pattern *in general*, and this lesson does the same, with its own examples. Tripos questions ask you to name and justify the pattern for a scenario, to draw its class diagram, to implement it in Java, to explain what goes wrong without it, and to discuss its disadvantages.

A warning before starting. Patterns are a means, not an end. Code that uses a pattern where a simple `if` would do is worse, not better: every pattern adds classes and indirection. Use a pattern when you can name the change it protects you against.

Pause and predict: you have used at least two of these six patterns already in this course without being told their names. Which library classes might they be? (Look again at `Comparator`, and at `Collections.unmodifiableList`.)

# The open-closed principle
## The principle
Bertrand Meyer stated it in 1988: **software entities (classes, modules, functions) should be open for extension, but closed for modification.** "Open for extension" means you can make the entity do new things. "Closed for modification" means you can do so **without editing its source code**. The point is safety: code that has been written, tested, reviewed and used by others should not need to be reopened every time a new requirement arrives, because every edit risks breaking what already worked, and every class that depends on it must be recompiled and retested.

This sounds paradoxical: how can you change what something does without changing it? The answer is **abstraction and polymorphism**. If a class depends on an interface rather than on concrete classes, new behaviour can be added by writing a **new class** that implements the interface, and the original class runs the new code without being touched.

## A violation and its repair
Here is a report class that can export its rows in several formats:

```java
final class Report {
    String publish(List<String> rows, String format) {
        if (format.equals("csv")) return String.join(",", rows);
        else if (format.equals("html")) {
            StringBuilder sb = new StringBuilder("<ul>");
            for (String r : rows) sb.append("<li>").append(r).append("</li>");
            return sb.append("</ul>").toString();
        }
        else throw new IllegalArgumentException("unknown format " + format);
    }
}
```

It works, but every new format (JSON, Markdown, PDF) means editing `publish`, which is **not closed for modification**. The `if` chain grows; the class knows about every format; a mistake while adding JSON can break CSV; and a typo in the format string is found only at run time.

The repair is to identify **what varies** (the export format) and **encapsulate it behind an interface**:

```java
interface Exporter { String export(List<String> rows); }

final class CsvExporter implements Exporter {
    public String export(List<String> rows) { return String.join(",", rows); }
}
final class HtmlExporter implements Exporter {
    public String export(List<String> rows) {
        StringBuilder sb = new StringBuilder("<ul>");
        for (String r : rows) sb.append("<li>").append(r).append("</li>");
        return sb.append("</ul>").toString();
    }
}
final class Report {
    private final Exporter exporter;
    Report(Exporter exporter) { this.exporter = exporter; }
    String publish(List<String> rows) { return exporter.export(rows); }
}
```

With `rows = List.of("Ada", "Alan")`, `new Report(new CsvExporter()).publish(rows)` gives `Ada,Alan`, and the HTML exporter gives `<ul><li>Ada</li><li>Alan</li></ul>`. Adding a new format now means adding a class, and `Report` never changes. Since `Exporter` has one abstract method, it is a functional interface, so a format can even be a lambda: `new Report(r -> String.join(";", r)).publish(rows)` gives `Ada;Alan`. (All three outputs were produced by running this code on OpenJDK 21.)

## The general lessons
Three design rules come out of this example. They are the reasons almost every pattern in this lesson works.

1. **Encapsulate what varies.** Find the part of the design most likely to change and put it behind an interface.
2. **Program to an interface, not an implementation.** `Report` holds an `Exporter`, not a `CsvExporter`.
3. **Favour composition over inheritance.** `Report` *has* an exporter, chosen when it is constructed, rather than having subclasses `CsvReport` and `HtmlReport`. Inheritance fixes the choice at compile time and allows only one axis of variation per hierarchy; composition allows the choice to be made, and even changed, at run time, and allows several independent axes (format, sort order, destination) without a subclass for every combination.

The Cambridge notes use another example worth knowing: an `Order` class that must support discounts. Editing `Order` to add discount logic violates the principle; adding a `Discount` interface and a subclass or a wrapper that applies it does not. Note the honest limit of the principle: **no class is closed against every change**. You choose which changes to protect against, usually the ones you have already seen happen once. A class that tries to be open to everything becomes an unreadable web of interfaces.

# Strategy
## The problem
**Abstract problem:** a class needs to perform some task, there are several algorithms for it, and you want to choose (or change) the algorithm at run time without the class knowing the details of any of them.

**Example problem:** a till must give change. The obvious algorithm is **greedy**: repeatedly give the largest coin that fits. For UK coins (1p, 2p, 5p, 10p, 20p, 50p, £1, £2) greedy is optimal: change for 388p is `[200, 100, 50, 20, 10, 5, 2, 1]`, 8 coins, the minimum. But for some coin systems greedy is not optimal. With coins $\{1, 3, 4\}$ and amount 6, greedy gives $4 + 1 + 1$ (3 coins) while $3 + 3$ uses 2. A shop that sells to a market with unusual coinage needs a different algorithm, and the till should not be rewritten to switch between them.

## The pattern
**Strategy** defines a family of algorithms, encapsulates each one in its own class behind a common interface, and makes them interchangeable. The class that uses them (the **context**) holds a reference to a strategy object and delegates to it.

```java
interface ChangeMaker { List<Integer> change(int amount, int[] coins); }

final class Greedy implements ChangeMaker {
    public List<Integer> change(int amount, int[] coins) {
        int[] cs = coins.clone();
        Arrays.sort(cs);
        List<Integer> out = new ArrayList<>();
        for (int i = cs.length - 1; i >= 0; i--)
            while (amount >= cs[i]) { out.add(cs[i]); amount -= cs[i]; }
        if (amount != 0) throw new IllegalArgumentException("cannot make amount");
        return out;
    }
}

final class Optimal implements ChangeMaker {     // dynamic programming
    public List<Integer> change(int amount, int[] coins) {
        int[] best = new int[amount + 1], last = new int[amount + 1];
        Arrays.fill(best, Integer.MAX_VALUE);
        best[0] = 0;
        for (int a = 1; a <= amount; a++)
            for (int c : coins)
                if (c <= a && best[a - c] != Integer.MAX_VALUE && best[a - c] + 1 < best[a]) {
                    best[a] = best[a - c] + 1; last[a] = c;
                }
        if (best[amount] == Integer.MAX_VALUE) throw new IllegalArgumentException("cannot make amount");
        List<Integer> out = new ArrayList<>();
        for (int a = amount; a > 0; a -= last[a]) out.add(last[a]);
        return out;
    }
}

final class Till {
    private ChangeMaker maker;
    Till(ChangeMaker maker) { this.maker = maker; }
    void setChangeMaker(ChangeMaker maker) { this.maker = maker; }
    List<Integer> giveChange(int amount, int[] coins) { return maker.change(amount, coins); }
}
```

With coins `{1, 3, 4}`: a `Till` built with `new Greedy()` gives `[4, 1, 1]` for 6; after `setChangeMaker(new Optimal())` it gives `[3, 3]`. Checking every amount from 1 to 20 by running both strategies, greedy uses more coins than necessary at exactly 6, 10, 14 and 18. (`Optimal` works by building up the fewest coins for every amount from 0 upwards: `best[a]` is one more than the best of `best[a - c]` over the coins $c$. You will meet this technique, dynamic programming, properly in Algorithms.)

::: viz steps | Two strategies for the same request: change for 6 with coins 1, 3 and 4. Before each step, predict the next coin or table entry. Notice that the Till's code is identical in both runs; only the strategy object differs.
**Greedy, step 1.** Amount 6. The largest coin that fits is 4. Give 4; remaining 2.
--- step
**Greedy, steps 2 and 3.** 4 and 3 no longer fit. Give 1; remaining 1. Give 1; remaining 0. Result `[4, 1, 1]`: **3 coins**. Greedy never reconsiders its first choice.
--- step
**Optimal, building the table.** `best[0] = 0`. `best[1] = 1` (1). `best[2] = 2` (1+1). `best[3] = 1` (3). `best[4] = 1` (4). `best[5] = 2` (4+1, or 1+4).
--- step
**Optimal, the answer.** `best[6]` is 1 more than the smallest of `best[5] = 2` (coin 1), `best[3] = 1` (coin 3) and `best[2] = 2` (coin 4). The minimum comes from coin 3, so `best[6] = 2`, and following `last` back gives `[3, 3]`: **2 coins**.
--- step
**What the pattern bought.** `Till.giveChange` is one line that delegates. Switching from greedy to optimal was `setChangeMaker(new Optimal())`, at run time, with no edit to `Till`: open for extension, closed for modification.
:::

## Strategy in the Java library
You have already used Strategy: **`Comparator<T>`** is a strategy for comparing, and `List.sort` is the context. With `names = [Grace, Al, Barbara]`, `names.sort(Comparator.comparing(String::length))` gives `[Al, Grace, Barbara]` and `names.sort(Comparator.naturalOrder())` gives `[Al, Barbara, Grace]`: the sorting algorithm is the same, and only the strategy changes. The same shape appears in `ThreadPoolExecutor` (a rejection policy) and in layout managers in Swing.

Since Java 8, a strategy with one method is usually written as a lambda or method reference rather than a named class. That is still the Strategy pattern: the pattern is the *structure* (a context delegating to an interchangeable object behind an interface), not the syntax.

## Costs
Clients must know that strategies exist and choose one. There are more objects. If the strategies need different data, the interface must pass all of it, or the context must expose itself to the strategy. And if there are only two algorithms and there will only ever be two, an `if` may honestly be clearer.

# Singleton
## The problem
**Abstract problem:** ensure a class has **exactly one instance**, and provide a global point of access to it.

**Example problem:** an application keeps its configuration settings in memory, loaded once at start-up from a file. Every part of the program must see the same settings: if one part changes the theme to "dark", everything else must see "dark". Or (the Cambridge example) a class that manages the single permitted network connection to a database: creating a second instance would open a second connection.

## The basic pattern
The technique has three parts: make the constructor **private** so that no other class can call `new`; hold the one instance in a **private static final** field; and provide a **public static method** that returns it.

```java
final class Registry {
    private static final Registry INSTANCE = new Registry();
    private final Map<String, String> settings = new HashMap<>();
    private Registry() { }                         // no one else can construct
    static Registry getInstance() { return INSTANCE; }
    String get(String key) { return settings.get(key); }
    void put(String key, String value) { settings.put(key, value); }
}
```

After `Registry.getInstance().put("theme", "dark")`, the call `Registry.getInstance().get("theme")` anywhere in the program returns `"dark"`, and `Registry.getInstance() == Registry.getInstance()` is `true`. The class is `final` so that no subclass can add a second way to create instances. This version is **eager**: the instance is created when the class is initialised. Since the Java virtual machine guarantees that class initialisation happens once, even if several threads trigger it at the same time, this version is thread-safe.

## The naive lazy version, and why it fails
Sometimes the instance is expensive and might not be needed, so it is tempting to create it only on the first call:

```java
static Lazy getInstance() {
    if (instance == null) instance = new Lazy();    // check, then act
    return instance;
}
```

On one thread this is fine. On two it is a **race condition**: thread 1 tests `instance == null` (true) and starts constructing; before it assigns `instance`, thread 2 tests `instance == null` (still true) and constructs another. I made the race certain by having the constructor sleep for 50 milliseconds and count its calls; two threads calling `getInstance` at the same time created **2** instances. The pattern's single promise was broken.

There are three standard repairs.

1. **`synchronized`**: declare `static synchronized Lazy getInstance()`, so only one thread at a time can run it. Correct, but every call pays for the lock, even after the instance exists.
2. **The holder idiom** (initialisation-on-demand holder): put the instance in a private nested class.

```java
final class Holder {
    private Holder() { System.out.println("Holder constructed"); }
    private static final class H { static final Holder INSTANCE = new Holder(); }
    static Holder getInstance() { return H.INSTANCE; }
    static void hello() { System.out.println("static hello"); }
}
```

The nested class `H` is initialised only when `getInstance` first touches `H.INSTANCE`, and class initialisation is thread-safe, so this is lazy, correct and lock-free. Running `Holder.hello(); System.out.println("before getInstance"); Holder.getInstance(); Holder.getInstance();` prints `static hello`, `before getInstance`, `Holder constructed`: the instance was not created by the unrelated static call, and was created exactly once.

3. **An `enum` with one constant**: `enum Config { INSTANCE; int timeout = 30; }`. The language guarantees exactly one `Config.INSTANCE`, created thread-safely, and it also survives two attacks that break the class versions. Reflection can call a private constructor: `Registry.class.getDeclaredConstructor()` followed by `setAccessible(true)` and `newInstance()` produced a second, distinct `Registry` on OpenJDK 21. The same attack on the enum throws `IllegalArgumentException: Cannot reflectively create enum objects`. (Serialisation, which can also manufacture copies of an ordinary class, is likewise handled for enums.) Bloch's *Effective Java* recommends the enum form for this reason.

## Why many designers distrust Singleton
Singleton is the most famous pattern and the most criticised. Its problems all come from the phrase "global point of access".

- **It is global state.** Any code anywhere can read and change the `Registry`, so a change in one part of the program can affect behaviour in any other, which makes bugs hard to trace.
- **It hides dependencies.** A method that calls `Registry.getInstance()` inside its body depends on the registry, but its signature does not say so. You cannot tell what a class needs by reading its constructor.
- **It makes testing hard.** Tests cannot easily substitute a fake registry or database connection, and state left behind by one test leaks into the next.
- **It conflates two responsibilities**: what the class does, and controlling how many instances exist.
- **"Exactly one" often stops being true.** Today there is one database; next year there are two, or one per tenant, and every call site must change.

The usual alternative is **dependency injection**: create one object at start-up and pass it to the constructors of the classes that need it. There is still only one instance, but the dependency is visible and a test can pass a different one. Use the Singleton pattern when "exactly one" is a real property of the problem (the JVM's `Runtime.getRuntime()` is a genuine singleton, since there is one running virtual machine) and not merely a convenience.

Pause and predict: why must the constructor be `private` rather than merely undocumented? (Because "please don't call `new`" is a request, and `private` is a guarantee enforced by the compiler.)

# Decorator
## The problem
**Abstract problem:** add state or behaviour to **individual objects** at run time, in any combination, without changing their class and without a subclass for every combination.

**Example problem:** a train booking system has a base fare. Passengers may add a first-class upgrade (+£25), a seat reservation (+£4) and a railcard (a third off the price so far). With inheritance you would need `Fare`, `FirstClassFare`, `ReservedFare`, `RailcardFare`, `FirstClassReservedFare`, `FirstClassRailcardFare`, and so on. With $n$ optional features, one subclass per combination means $2^n$ classes: 8 for three features, 32 for five, 1024 for ten. Worse, the combination is fixed when the object is created, and adding one feature doubles the number of classes.

::: viz plot x=0:8 y=0:100 | Classes needed for n optional features. The steep curve is one subclass per combination, 2^n; the straight line is the Decorator design, n decorator classes plus one base class. Move along the x axis: at n = 3 it is 8 against 4, at n = 5 it is 32 against 6, and the subclass count doubles with every new feature while the decorator count grows by one.
subclasses = 2^x
decorators = x + 1
:::

## The pattern
A **decorator** is an object that implements the same interface as the object it wraps, holds a reference to it, and forwards each call to it, adding its own behaviour before or after. Because a decorator *is* a component, it can wrap another decorator, so features stack.

```java
interface Ticket { int price(); String describe(); }     // price in pence

final class BaseFare implements Ticket {
    private final int pence;
    BaseFare(int pence) { this.pence = pence; }
    public int price() { return pence; }
    public String describe() { return "fare"; }
}

abstract class TicketDecorator implements Ticket {
    protected final Ticket inner;
    TicketDecorator(Ticket inner) { this.inner = Objects.requireNonNull(inner); }
}

final class FirstClass extends TicketDecorator {
    FirstClass(Ticket t) { super(t); }
    public int price() { return inner.price() + 2500; }
    public String describe() { return inner.describe() + " + first class"; }
}
final class Reservation extends TicketDecorator {
    Reservation(Ticket t) { super(t); }
    public int price() { return inner.price() + 400; }
    public String describe() { return inner.describe() + " + seat"; }
}
final class Railcard extends TicketDecorator {
    Railcard(Ticket t) { super(t); }
    public int price() { int p = inner.price(); return p - p / 3; }
    public String describe() { return inner.describe() + " + railcard"; }
}
```

A client builds whatever combination it needs, at run time, by nesting constructors: `Ticket t = new Reservation(new Railcard(new FirstClass(new BaseFare(6000))));`. The client sees only a `Ticket`, and does not know or care how many layers there are.

::: viz svg | The structure of Decorator. Every decorator is a Ticket (the inheritance arrow) and has a Ticket (the inner reference), which is why decorators can wrap each other. Trace a call to price() on the outermost object: it goes down the has-a arrows until it reaches BaseFare, then the results come back up.
<svg viewBox="0 0 540 290" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12">
  <rect x="200" y="10" width="140" height="46" rx="5" fill="none" stroke="currentColor"/>
  <text x="270" y="28" text-anchor="middle" fill="currentColor">«interface» Ticket</text>
  <text x="270" y="46" text-anchor="middle" fill="currentColor" font-size="11">price(), describe()</text>
  <rect x="40" y="120" width="130" height="40" rx="5" fill="none" stroke="currentColor"/>
  <text x="105" y="145" text-anchor="middle" fill="currentColor">BaseFare</text>
  <rect x="330" y="120" width="170" height="40" rx="5" fill="none" stroke="currentColor"/>
  <text x="415" y="137" text-anchor="middle" fill="currentColor">«abstract» TicketDecorator</text>
  <text x="415" y="153" text-anchor="middle" fill="currentColor" font-size="11">inner : Ticket</text>
  <line x1="105" y1="120" x2="240" y2="64" stroke="currentColor"/>
  <polygon points="240,56 232,68 246,68" fill="none" stroke="currentColor"/>
  <line x1="415" y1="120" x2="300" y2="64" stroke="currentColor"/>
  <polygon points="300,56 294,68 308,68" fill="none" stroke="currentColor"/>
  <line x1="500" y1="135" x2="520" y2="135" stroke="currentColor"/>
  <line x1="520" y1="135" x2="520" y2="33" stroke="currentColor"/>
  <line x1="520" y1="33" x2="348" y2="33" stroke="currentColor"/>
  <polygon points="340,33 350,28 350,38" fill="currentColor"/>
  <text x="525" y="90" fill="currentColor" font-size="11" transform="rotate(90 525 90)">has a</text>
  <rect x="250" y="230" width="90" height="34" rx="5" fill="none" stroke="currentColor"/>
  <text x="295" y="252" text-anchor="middle" fill="currentColor">FirstClass</text>
  <rect x="350" y="230" width="90" height="34" rx="5" fill="none" stroke="currentColor"/>
  <text x="395" y="252" text-anchor="middle" fill="currentColor">Reservation</text>
  <rect x="450" y="230" width="85" height="34" rx="5" fill="none" stroke="currentColor"/>
  <text x="492" y="252" text-anchor="middle" fill="currentColor">Railcard</text>
  <line x1="295" y1="230" x2="400" y2="168" stroke="currentColor"/>
  <line x1="395" y1="230" x2="410" y2="168" stroke="currentColor"/>
  <line x1="492" y1="230" x2="425" y2="168" stroke="currentColor"/>
  <polygon points="415,160 408,172 422,172" fill="none" stroke="currentColor"/>
</svg>
:::

## Tracing a chain, and why order can matter
A call on the outermost decorator travels inwards to the base object, and the results are combined on the way back out, like a recursive function on a linked list. For `new Railcard(new FirstClass(new BaseFare(6000)))`: `Railcard.price()` calls `FirstClass.price()`, which calls `BaseFare.price()` = 6000, adds 2500 to give 8500, and returns; `Railcard` then computes $8500 - \lfloor 8500/3 \rfloor = 8500 - 2833 = 5667$.

Now swap the two decorators: `new FirstClass(new Railcard(new BaseFare(6000)))` gives $6000 - 2000 = 4000$, then $4000 + 2500 = 6500$. **Decorators that do not commute give different results in different orders.** Adding a reservation outside the first chain gives $5667 + 400 = 6067$, and the same decorator can even be applied twice: `new Reservation(new Reservation(new BaseFare(6000)))` is 6800, two seats. All of these prices were produced by running the classes above on OpenJDK 21:

| Object | `describe()` | `price()` |
|---|---|---|
| `BaseFare(6000)` | fare | 6000 |
| `FirstClass(base)` | fare + first class | 8500 |
| `Railcard(FirstClass(base))` | fare + first class + railcard | 5667 |
| `FirstClass(Railcard(base))` | fare + railcard + first class | 6500 |
| `Reservation(Railcard(FirstClass(base)))` | fare + first class + railcard + seat | 6067 |
| `Reservation(Reservation(base))` | fare + seat + seat | 6800 |

Whether order-dependence is a feature or a bug depends on the domain. Here the rules of the railway decide whether the railcard discount applies to the upgrade; the design must enforce that rule (for example, by applying discounts last in a factory method), because the decorator structure itself allows either.

## Decorator in the Java library
The `java.io` library is built from decorators. `new BufferedReader(new InputStreamReader(new FileInputStream("data.txt")))` is a chain: `FileInputStream` reads bytes from a file, `InputStreamReader` decorates a byte stream to produce characters, and `BufferedReader` decorates a reader to add buffering and `readLine()`. You could insert `new GZIPInputStream(...)` to decompress on the fly. Each class does one thing, and you combine them as needed. This explains the fact from the exceptions lesson that closing the outer `BufferedReader` closes everything: each decorator's `close()` forwards to the object it wraps.

`Collections.unmodifiableList(list)` is a decorator too: it returns an object of class `java.util.Collections$UnmodifiableRandomAccessList` that implements `List`, forwards reads to the original list, and throws `UnsupportedOperationException` from `add`, `remove` and `set`.

## Costs
Many small objects, which can make debugging awkward (a stack trace passes through every layer). **Object identity** is lost: the decorated ticket is not `==` to the base fare, and `instanceof FirstClass` is true only for the outermost layer. Decorators must implement every method of the interface, even those they merely forward (the abstract decorator class helps). And as you saw, the order of wrapping can matter.

Pause and predict: a passenger has a railcard and buys a first-class upgrade. Is it cheaper for them if the railcard discount is applied last (to the upgraded price) or first (to the base fare only)? (Last: 5667 against 6500, because the discount then also applies to the upgrade.)

# Composite
## The problem
**Abstract problem:** objects form a **part-whole hierarchy** (a tree), and clients should be able to treat a single object and a group of objects **uniformly**.

**Example problem:** a file system has files, which have sizes, and directories, which contain files and other directories. A program that asks "how big is this?" should not need one piece of code for files and another for directories, nested to every possible depth. (The Cambridge notes use a shop that sells DVDs singly and in box sets, where a box set is priced from its contents with a discount; the structure is the same.)

## The pattern
Define a **component** interface for everything in the tree. **Leaves** implement it directly. A **composite** implements it too, holds a list of children of the component type, and implements each operation by delegating to its children and combining the results.

```java
interface Node { String name(); long size(); int fileCount(); }

record FileNode(String name, long size) implements Node {
    public int fileCount() { return 1; }
}

final class Dir implements Node {
    private final String name;
    private final List<Node> children = new ArrayList<>();
    Dir(String name) { this.name = name; }
    Dir add(Node n) { children.add(n); return this; }
    public String name() { return name; }
    public long size() { long s = 0; for (Node c : children) s += c.size(); return s; }
    public int fileCount() { int k = 0; for (Node c : children) k += c.fileCount(); return k; }
}
```

Build a small tree:

```java
Dir root = new Dir("project")
    .add(new FileNode("notes.txt", 120))
    .add(new Dir("src").add(new FileNode("Main.java", 300)).add(new FileNode("Util.java", 80)))
    .add(new Dir("img").add(new FileNode("logo.png", 2000)).add(new Dir("empty")));
```

`root.size()` is $120 + (300 + 80) + (2000 + 0) = 2500$ and `root.fileCount()` is 4 (the empty directory contributes 0 to both), as the run confirmed. The client calls `size()` on `root` exactly as it would on a single file. Notice that `Dir.size()` never asks whether a child is a file or a directory: dynamic dispatch picks the right `size()` for each child, and the recursion ends at the leaves. This is structural recursion over a tree, exactly as in OCaml, where you would write `type node = File of string * int | Dir of string * node list` and a recursive function with one case per constructor. The object-oriented version spreads the cases across classes instead of across match arms.

::: viz graph algo=dfs start=project directed=yes | The file tree as a graph. Step through the depth-first search from project and write down the order in which nodes become dark: project, notes, src, Main, Util, img, logo, empty. That is exactly the order in which root.size() first calls size() on each node. A directory's call cannot finish until all of its children's calls have finished, so its size is known only when the search leaves it.
project-notes
project-src
src-Main
src-Util
project-img
img-logo
img-empty
:::

## Transparency against safety
Where should `add` be declared? There are two choices, and the Gang of Four discuss both.

- **Transparency:** declare `add` and `remove` in the `Node` interface, so clients can treat every node identically. But a file cannot have children, so `FileNode.add` must throw `UnsupportedOperationException`, and a mistake is found only at run time.
- **Safety:** declare `add` only in `Dir`, as above. Adding a child to a file is then a compile-time error, but a client holding a `Node` must check its type (or keep a `Dir` reference) before adding.

In Java, the usual choice is safety, with operations that make sense for every node (`size`, `name`, `print`) in the interface.

## Composite in the Java library
In Swing and AWT, `java.awt.Container` extends `java.awt.Component` and contains a list of `Component`s. A window is a container of panels, each of which is a container of buttons and labels, and calling `paint` or `getPreferredSize` on the window works recursively through the tree. Document object models (HTML elements containing elements) and the abstract syntax trees in a compiler are composites too.

## Costs
It can be too general: the type system can no longer stop you from putting a directory inside a file-only container if the interface allows any `Node`. Operations that need to know the kind of node (render directories in bold) push you towards type tests or the Visitor pattern. And a tree whose children list is shared must avoid cycles (a directory inside itself would make `size()` recurse for ever and end in a `StackOverflowError`).

# State
## The problem
**Abstract problem:** an object's behaviour depends on its internal state, and it must change its behaviour when its state changes. Written naively, every method contains a `switch` on the current state.

**Example problem:** an online order moves through a lifecycle: Placed, then Paid, then Shipped, then Delivered, and it may be Cancelled while Placed or Paid but not once Shipped. Each operation (`pay`, `ship`, `deliver`, `cancel`) is legal in some states and illegal in others. (The Cambridge notes use an academic moving through ranks, where the behaviour of each rank differs; the structure is the same.)

The naive version keeps an `enum` field and writes:

```java
void ship() {
    switch (state) {
        case PAID -> state = Status.SHIPPED;
        case PLACED -> throw new IllegalStateException("cannot ship an unpaid order");
        default -> throw new IllegalStateException("already shipped or finished");
    }
}
```

and three more methods like it. The rules for any one state are scattered across four methods, and adding a state (say "Returned") means editing every method: a violation of the open-closed principle.

## The pattern
Make each state an **object** of a class implementing a common **state interface**, with one method per operation. The **context** (the `Order`) holds a reference to its current state object and delegates every operation to it. Each state's method does what is right for that state and **returns the next state**.

```java
interface OrderState { OrderState pay(); OrderState ship(); OrderState deliver(); OrderState cancel(); String name(); }

final class Placed implements OrderState {
    public OrderState pay() { return new Paid(); }
    public OrderState ship() { throw new IllegalStateException("cannot ship an unpaid order"); }
    public OrderState deliver() { throw new IllegalStateException("not shipped"); }
    public OrderState cancel() { return new Cancelled(); }
    public String name() { return "Placed"; }
}
final class Paid implements OrderState {
    public OrderState pay() { throw new IllegalStateException("already paid"); }
    public OrderState ship() { return new Shipped(); }
    public OrderState deliver() { throw new IllegalStateException("not shipped"); }
    public OrderState cancel() { return new Cancelled(); }
    public String name() { return "Paid"; }
}
final class Shipped implements OrderState {
    public OrderState pay() { throw new IllegalStateException("already paid"); }
    public OrderState ship() { throw new IllegalStateException("already shipped"); }
    public OrderState deliver() { return new Delivered(); }
    public OrderState cancel() { throw new IllegalStateException("too late to cancel"); }
    public String name() { return "Shipped"; }
}
// Delivered and Cancelled throw IllegalStateException from every transition
// (Cancelled.cancel() returns this, since cancelling twice is harmless).

final class Order {
    private OrderState state = new Placed();
    void pay() { state = state.pay(); }
    void ship() { state = state.ship(); }
    void deliver() { state = state.deliver(); }
    void cancel() { state = state.cancel(); }
    String status() { return state.name(); }
}
```

Running it: after `pay()` and `ship()`, calling `cancel()` throws `IllegalStateException: too late to cancel`, and `status()` is still `Shipped`, because the exception was thrown before the assignment `state = ...` could happen (the strong guarantee from the exceptions lesson, for free). Then `deliver()` gives `Delivered`. A fresh order on which `ship()` is called first throws `cannot ship an unpaid order`, stays `Placed`, and can then be cancelled.

Now each state's rules live together in one class; adding a "Returned" state means adding a class and changing only the states that can lead to it (`Delivered.returnItem()`); and illegal transitions are reported by the standard exception for "wrong state for this call". Since these state classes have no fields, each could be a single shared instance (or the constants of an `enum` with a body per constant), avoiding a new object on each transition.

## State against Strategy
State and Strategy have **the same class diagram**: a context holding a reference to an interface, with several implementations, and delegating to it. The difference is **intent and who changes the object**.

- In **Strategy**, the client chooses the algorithm, usually once, and the strategies do not know about each other. Changing from greedy to optimal change-making is the till owner's decision.
- In **State**, the state objects themselves decide the next state as the context is used, and they know about each other (Placed knows that paying leads to Paid). The client never chooses a state; it just calls `pay()`.

A good exam answer to "compare State and Strategy" draws one diagram, then explains this difference with an example of each.

## Costs
More classes, one per state. Transitions are distributed across the state classes, so to see the whole state machine you must read all of them (a state diagram in the documentation helps). For a machine with two states and one operation, an `enum` and an `if` is simpler.

# Observer
## The problem
**Abstract problem:** one object (the **subject**) changes state, and an unknown number of other objects (**observers**) need to react, without the subject depending on their concrete classes.

**Example problem:** a temperature sensor produces readings. A display shows the latest reading, a logger writes each one to a file, and an alarm sounds above 30 °C. New consumers will be added later (a phone notification, a chart). If the sensor class called `display.show(t); logger.write(t); alarm.check(t);` directly, it would have to change for every new consumer, and it would depend on all of them. (The Cambridge notes use apps on a phone reacting to accelerometer events.)

## The pattern
The subject keeps a list of observers, all implementing a small **listener interface**. Observers **subscribe** (register) and **unsubscribe**. When the subject changes, it **notifies** every subscribed observer by calling the interface method.

```java
interface TemperatureListener { void onReading(double celsius); }

final class Sensor {
    private final List<TemperatureListener> listeners = new ArrayList<>();
    void subscribe(TemperatureListener l) { listeners.add(l); }
    void unsubscribe(TemperatureListener l) { listeners.remove(l); }
    void publish(double celsius) {
        for (TemperatureListener l : listeners) l.onReading(celsius);
    }
}
```

The sensor depends only on the interface. A display is `sensor.subscribe(c -> label.setText(c + " °C"))`; adding a chart later is another `subscribe` call, with no change to `Sensor`. Subject and observers are **loosely coupled**: each can change independently, and the relationship is set up at run time. This is the open-closed principle again, and the same pattern sits at the heart of every graphical user interface (Swing's `addActionListener`), of event-driven systems, and of the model-view-controller architecture, where views observe the model.

## Push and pull
In the **push** model, the subject sends the changed data with the notification, as `onReading(celsius)` does. In the **pull** model, the notification carries only the subject (`onChange(Sensor s)`), and each observer asks for what it needs (`s.latest()`). Push is simpler; pull suits subjects with lots of state of which each observer wants a different part.

## A real bug: unsubscribing during notification
Observers sometimes want to stop listening from inside their own callback, for example a "notify me once" alert. Look at what happens. Three listeners A, B and C are subscribed in that order to the `Sensor` above, each records its name and the reading, and one of them unsubscribes itself during its first notification. The sensor publishes 21.5 and then 22.0. Run on OpenJDK 21:

| Who unsubscribes | Log |
|---|---|
| A (first) | `A 21.5`, then `ConcurrentModificationException` |
| B (middle) | `A 21.5`, `B 21.5`, `A 22.0`, `C 22.0` |
| C (last) | `A 21.5`, `B 21.5`, `C 21.5`, then `ConcurrentModificationException` |

The middle case is the dangerous one. There is no exception, but **C never received the first reading**. This is the fail-fast iterator behaviour from the lesson on generics and collections.

::: viz steps | Why B unsubscribing makes C miss a reading. The for-each loop uses an ArrayList iterator with a cursor (the index of the next element); hasNext() is cursor != size, and only next() checks for modification. Before each step, predict the cursor and the size.
**Start.** `listeners = [A, B, C]`, size 3. `publish(21.5)` starts a for-each loop: cursor 0.
--- step
**A.** `next()` returns A; cursor 1. A records `A 21.5`.
--- step
**B.** `next()` returns B; cursor 2. B records `B 21.5` and calls `unsubscribe(B)`: the list becomes `[A, C]`, size 2, and C has shifted from index 2 to index 1.
--- step
**The loop test.** `hasNext()` checks cursor 2 against size 2: equal, so the loop ends **normally**. `next()` is never called, so the modification is never detected, and C is skipped without any error.
--- step
**The next reading.** `publish(22.0)` iterates over `[A, C]`: `A 22.0`, `C 22.0`. Compare A unsubscribing: cursor 1, size 2, so `hasNext()` is true and the next `next()` detects the change and throws. And C unsubscribing: cursor 3, size 2, `hasNext()` is true (3 is not 2), and `next()` throws.
--- step
**The fix.** Iterate over a snapshot: either store listeners in a `java.util.concurrent.CopyOnWriteArrayList`, whose iterators see the list as it was when iteration began, or loop over `List.copyOf(listeners)`. With `CopyOnWriteArrayList`, all three cases give every listener the first reading, and only the remaining two the second, with no exception.
:::

## Other costs of Observer
- **Lapsed listeners.** The subject holds references to its observers, so an observer that is no longer needed but never unsubscribed cannot be garbage collected, and keeps receiving events: a memory leak, the commonest bug in GUI programs.
- **Unpredictable order and cascades.** Observers are notified in an order clients should not rely on, and an observer that changes the subject during a notification triggers further notifications.
- **Hidden control flow.** A call to `publish` runs code the sensor's author has never seen; an exception thrown by one observer stops the others being notified unless the subject guards each call.

Java once provided `java.util.Observable` and `java.util.Observer`. They have been **deprecated since Java 9**, partly because `Observable` is a class (so your subject must extend it, using up its one superclass) and its notification model was weak. Modern code defines its own listener interface, as above, or uses `java.util.concurrent.Flow` for reactive streams.

Pause and predict: in the table above, why does A unsubscribing throw, when B unsubscribing does not? (After A, the cursor is 1 and the new size is 2, so the loop continues and the next `next()` detects the modification.)

# Choosing patterns and how this is assessed
## A table of the six
| Pattern | Family | Problem in one line | Key structure | Java library example |
|---|---|---|---|---|
| Strategy | behavioural | choose an algorithm at run time | context has an interchangeable algorithm object | `Comparator` with `List.sort` |
| Singleton | creational | exactly one instance, globally available | private constructor, static instance, static accessor | `Runtime.getRuntime()` |
| Decorator | structural | add behaviour to individual objects in any combination | wrapper is-a and has-a component | `BufferedReader`, `Collections.unmodifiableList` |
| Composite | structural | treat parts and wholes uniformly | composite is-a component and has many components | `java.awt.Container` |
| State | behavioural | behaviour changes with internal state | context delegates to a state object that returns the next state | (none standard; enums with bodies) |
| Observer | behavioural | notify many dependents of a change | subject keeps a list of listener interfaces | Swing listeners; `Flow` |

## Telling the structural ones apart
Decorator and Composite both use "is-a and has-a the same interface", and students mix them up. The difference: a decorator has **exactly one** inner component and exists to **add behaviour** to it; a composite has **many** children and exists to **aggregate** them into a whole. A decorator chain is a linked list; a composite is a tree. Both rely on recursion through the shared interface. They combine naturally: a `Discount` decorator can wrap a bundle that is a composite of products.

## How this is assessed
Tripos questions on design patterns (Paper 1, Object-Oriented Programming) take four main forms, each with a method.

1. **Identify and justify.** "Which design pattern would you use for ...? Justify your choice." Method: restate the problem in the pattern's abstract terms ("we need to add behaviour to individual objects in any combination at run time"), name the pattern, say which principle it serves (open-closed, composition over inheritance), and say why an alternative would be worse (inheritance would need $2^n$ subclasses).
2. **Draw the class diagram.** Method: show the interface, the concrete classes, inheritance arrows (hollow triangles) and associations with multiplicities. The has-a arrow from decorator to component with multiplicity 1, or from composite to component with multiplicity many, is what examiners look for.
3. **Implement.** Method: write the interface first, then the concrete classes, then a few lines of client code that build and use the structure. Keep fields `private final` where possible and say what each class's responsibility is.
4. **Evaluate.** "Discuss the disadvantages of ...", "Is Singleton an anti-pattern?", "Compare State and Strategy." Method: give the costs from this lesson with a concrete consequence for each, and end with a judgement about when the pattern is worth using.

Throughout, the open-closed principle is the yardstick. If you can say "this change can now be made by adding a class rather than editing one", you have explained why the pattern helps.

# Worked examples
::: example d1 | Name the pattern
For each requirement, name the most suitable pattern from this lesson and give a one-sentence justification.

(a) A route planner can find the fastest, the shortest or the cheapest route, and the user picks one from a menu.

(b) A spreadsheet's charts must redraw whenever the cells they show change; charts are added and removed by the user.

(c) A drawing program has shapes and groups of shapes; moving a group moves everything in it, and groups can contain groups.

(d) A text stream may be compressed, encrypted, buffered, or any combination of these, chosen when it is opened.

(e) A media player responds to the play button differently when stopped, playing or paused.

(f) A program must log through one shared logging service configured once at start-up.
--- solution
(a) **Strategy**: the routing algorithms are interchangeable implementations of one `RouteFinder` interface, chosen at run time; the planner delegates to whichever is selected.

(b) **Observer**: the cells (subject) notify an unknown, changing set of charts (observers) through a listener interface, without depending on chart classes.

(c) **Composite**: a `Group` is a `Shape` that contains `Shape`s, so `move` on a group forwards to its children recursively, and clients treat single shapes and groups uniformly.

(d) **Decorator**: each feature is a wrapper implementing the stream interface and forwarding to the stream inside, so any combination can be built at run time from $n$ classes instead of $2^n$ subclasses. This is exactly `java.io`.

(e) **State**: each mode is a state object implementing `play()`, `pause()` and `stop()`, returning the next state, so the player's behaviour changes with its state without a `switch` in every method.

(f) **Singleton**, with the caveat that it is global state; passing one logger object to the classes that need it (dependency injection) gives the same single instance with visible dependencies and easier testing. A good answer mentions both.
:::

::: example d2 | Strategy in action
Using the `Greedy` and `Optimal` change-making strategies from the lesson, with coins $\{1, 3, 4\}$, give the change produced for the amounts 7 and 10 by each strategy, and explain why the `Till` class satisfies the open-closed principle. Then write a third strategy as a lambda that always refuses to give change for amounts over 500, delegating to `Optimal` otherwise.
--- solution
**Greedy.** For 7: give 4 (remaining 3), then 3 (remaining 0): `[4, 3]`, 2 coins. For 10: 4, 4 (remaining 2), then 1, 1: `[4, 4, 1, 1]`, 4 coins.

**Optimal.** For 7: the fewest coins is 2, and following the table back gives `[3, 4]`. For 10: `best[10] = 3`, giving `[3, 3, 4]`, 3 coins. So greedy is optimal for 7 but not for 10. (All four results were produced by running the classes; the list order reflects how each algorithm builds its answer.)

**Open-closed.** `Till` depends only on the `ChangeMaker` interface. A new algorithm is a new class (or lambda) passed to the constructor or to `setChangeMaker`; `Till` is never edited, so it is closed for modification while its behaviour is open for extension.

**A lambda strategy.** `ChangeMaker` has one abstract method, so:

```java
ChangeMaker optimal = new Optimal();
ChangeMaker capped = (amount, coins) -> {
    if (amount > 500) throw new IllegalArgumentException("change over 500 refused: " + amount);
    return optimal.change(amount, coins);
};
till.setChangeMaker(capped);
```

This strategy is itself built from another strategy, a small decorator: it adds a rule and forwards the call. Patterns combine.
:::

::: example d2 | Decorator prices and order
With the `Ticket` decorators from the lesson and a base fare of 4800p, compute the prices of (i) `new Railcard(new FirstClass(new BaseFare(4800)))`, (ii) `new FirstClass(new Railcard(new BaseFare(4800)))`, (iii) `new Reservation(new Reservation(new Railcard(new BaseFare(4800))))`. Then explain how many classes an inheritance-only design would need to offer every combination of the three features, each used at most once.
--- solution
Work from the inside out, since each decorator calls the one inside it first.

(i) `BaseFare` gives 4800. `FirstClass` adds 2500: 7300. `Railcard` takes off a third, rounding the discount down: $7300 - \lfloor 7300/3 \rfloor = 7300 - 2433 = $ **4867**.

(ii) `Railcard` first: $4800 - 1600 = 3200$. Then `FirstClass`: $3200 + 2500 = $ **5700**. Different from (i), because a percentage discount does not commute with a fixed addition.

(iii) $4800 - 1600 = 3200$, then two reservations: $3200 + 400 + 400 = $ **4000**. The same decorator twice is legal, and here means two seats.

All three were confirmed by running the classes on OpenJDK 21.

**Inheritance only.** One subclass for each subset of the three features: $2^3 = 8$ classes (including the plain fare), and the classes still could not express two reservations, or a choice of order. The decorator design uses $3 + 1 = 4$ concrete classes (plus the interface and the abstract decorator), and every combination, order and repetition is available at run time.
:::

::: example d3 | A composite with a decorator inside it
A shop sells products, bundles and gift wrapping. A `Bundle` contains any items (products or bundles) and costs the sum of their prices less 10%, the discount rounded down to a whole penny. `GiftWrap` adds 200p to whatever it wraps. Products: book 1200p, pen 300p, mug 800p.

1. Write the `Item` interface, `Product`, `Bundle` and `GiftWrap`, and say which pattern each of `Bundle` and `GiftWrap` is.
2. Price: `studySet = Bundle(book, pen)`, `GiftWrap(studySet)`, `Bundle(GiftWrap(book), mug)` and `Bundle(studySet, mug)`.
3. Comment on the last price.
--- solution
**1. Code.**

```java
interface Item { int price(); String label(); }

record Product(String label, int price) implements Item { }

final class Bundle implements Item {
    private final List<Item> items = new ArrayList<>();
    private final String label;
    Bundle(String label, Item... xs) { this.label = label; items.addAll(List.of(xs)); }
    public int price() { int s = 0; for (Item i : items) s += i.price(); return s - s / 10; }
    public String label() { return label; }
}

final class GiftWrap implements Item {
    private final Item inner;
    GiftWrap(Item inner) { this.inner = inner; }
    public int price() { return inner.price() + 200; }
    public String label() { return inner.label() + " (wrapped)"; }
}
```

`Bundle` is a **Composite**: it is an `Item` and has many `Item`s, and aggregates them. `GiftWrap` is a **Decorator**: it is an `Item` and has exactly one `Item`, and adds to it. Both work because they share the interface, so either can contain the other.

**2. Prices** (from the inside out; confirmed by running).
- `studySet`: $1200 + 300 = 1500$, less 150: **1350**.
- `GiftWrap(studySet)`: $1350 + 200 = $ **1550**, with label `study set (wrapped)`.
- `Bundle(GiftWrap(book), mug)`: $(1200 + 200) + 800 = 2200$, less 220: **1980**. The wrapping is inside the bundle, so it is discounted too.
- `Bundle(studySet, mug)`: $1350 + 800 = 2150$, less 215: **1935**.

**3. Comment.** In the last bundle, the book and pen are discounted **twice** (once in `studySet`, once in the outer bundle): $1500 \times 0.9 \times 0.9 = 1215$ in effect, rather than 1350. Uniform treatment, the strength of Composite, means the rule applies at every level, whether or not the shop intended it. If discounts should not compound, the rule must be stated and enforced, for example by computing a bundle's price from the undiscounted prices of the products it contains. Design patterns give structure; the business rules still need thought.
:::

::: example d3 | Refactoring a switch into State, and testing the result
A ticket barrier has two states. When **locked**, inserting a valid ticket unlocks it, and pushing does nothing except count an attempted push. When **unlocked**, pushing lets one person through and locks it again, and inserting another ticket is rejected with an exception (one ticket, one person). Write it with the State pattern, then trace: insert, push, push, insert, insert.
--- solution
**Design.** The state interface has one method per input, each returning the next state. The context (`Barrier`) holds the current state and the counters, and passes itself to the state so the state can update them.

```java
interface BarrierState { BarrierState insert(Barrier b); BarrierState push(Barrier b); String label(); }

enum Locked implements BarrierState {
    INSTANCE;
    public BarrierState insert(Barrier b) { return Unlocked.INSTANCE; }
    public BarrierState push(Barrier b) { b.blockedPushes++; return this; }
    public String label() { return "Locked"; }
}
enum Unlocked implements BarrierState {
    INSTANCE;
    public BarrierState insert(Barrier b) { throw new IllegalStateException("already unlocked"); }
    public BarrierState push(Barrier b) { b.passed++; return Locked.INSTANCE; }
    public String label() { return "Unlocked"; }
}

final class Barrier {
    private BarrierState state = Locked.INSTANCE;
    int passed = 0, blockedPushes = 0;
    void insert() { state = state.insert(this); }
    void push() { state = state.push(this); }
    String status() { return state.label() + " passed=" + passed + " blocked=" + blockedPushes; }
}
```

The states have no fields of their own, so each is a single-constant `enum`: one shared instance per state, created safely by the language (the enum Singleton from this lesson). The display method is called `label()`, not `name()`, because every enum inherits a `final` method `name()` (here it would return `"INSTANCE"`), and `javac` rejects an attempt to override it with `overridden method is final`.

**Trace.** Start `Locked passed=0 blocked=0`.
1. insert: `Locked.insert` returns `Unlocked`. Status `Unlocked passed=0 blocked=0`.
2. push: `Unlocked.push` counts one person and returns `Locked`: `Locked passed=1 blocked=0`.
3. push: `Locked.push` counts a blocked push and stays: `Locked passed=1 blocked=1`.
4. insert: `Unlocked`: `Unlocked passed=1 blocked=1`.
5. insert: `Unlocked.insert` throws `IllegalStateException: already unlocked`. The assignment `state = ...` never happens, so the barrier stays `Unlocked passed=1 blocked=1`.

This trace was confirmed by running the code. Adding a third state, such as "out of service", means adding one enum and changing only the transitions that lead to it.
:::

::: stretch | How many different tickets?
Return to the `Ticket` decorators with base fare 6000p: `FirstClass` (+2500), `Reservation` (+400) and `Railcard` ($p - \lfloor p/3 \rfloor$).

1. If each of the three decorators is used at most once, in any order (including not at all), how many different wrapping sequences are there? Generalise to $n$ decorators.
2. How many **different prices** do those sequences produce? Explain the count without listing every sequence, then generalise to $m$ additive decorators and one discount, assuming no accidental coincidences.
3. What does this suggest about testing a class designed with decorators?
--- solution
**1. Sequences.** A sequence is an ordered selection of $k$ distinct decorators from $n$, for some $k$ from 0 to $n$. The number of ordered selections of $k$ from $n$ is $n!/(n-k)!$, so the total is
$$S(n) = \sum_{k=0}^{n} \frac{n!}{(n-k)!}.$$
For $n = 3$: $1 + 3 + 6 + 6 = 16$. For $n = 4$: $1 + 4 + 12 + 24 + 24 = 65$; for $n = 5$, 326.

**2. Prices.** The two additive decorators commute with each other: adding 2500 then 400 is the same as adding 400 then 2500. So a price is determined not by the full order but by **where each additive decorator sits relative to the railcard**.
- Sequences **without** the railcard: each additive decorator is present or absent, giving $2^2 = 4$ prices (6000, 6400, 8500, 8900).
- Sequences **with** the railcard: each additive decorator is before it (and discounted), after it (not discounted), or absent: $3^2 = 9$ possibilities.

That is $4 + 9 = 13$ prices from 16 sequences. Enumerating all 16 sequences by program gives exactly 13 distinct prices: 4000, 4267, 4400, 5667, 5934, 6000, 6067, 6400, 6500, 6767, 6900, 8500 and 8900. (The three coincidences are the pairs of orders that differ only in the order of the two additive decorators on the same side of the railcard.) In general, with $m$ additive decorators and one discount, the count is $2^m + 3^m$, provided no two configurations happen to give the same number.

**3. Testing.** Decorators make combinations cheap to *build*, but not cheap to *verify*: the number of behaviours grows exponentially with the number of decorators, so you cannot test every combination. Instead, test each decorator on its own (against a simple stub component), test that the forwarding is correct, and pin down the order-sensitive rules (here, where the railcard may go) with specific tests, or enforce them in one place, such as a factory method that always applies the discount last.
:::

# Common mistakes
- **Treating a pattern as code to copy.** A pattern is a structure with a purpose. Applying one where nothing varies adds classes and indirection for no benefit.
- **Saying the open-closed principle means "never change code".** It means new behaviour should be addable by adding code, at the points where change is expected; no design is closed against every change.
- **A Singleton with a public or default constructor.** Then anyone can call `new`, and there is no guarantee. The constructor must be `private`.
- **The unsynchronised lazy Singleton.** Two threads can both see `null` and create two instances. Use eager initialisation, the holder idiom or an `enum`.
- **Confusing Decorator and Composite.** A decorator wraps one component and adds behaviour; a composite holds many and aggregates them.
- **Confusing State and Strategy.** Same diagram; in State the states choose the next state, in Strategy the client chooses the algorithm.
- **Forgetting that decorators may not commute.** Wrapping order is part of the object's meaning.
- **Decorators that lose methods.** A decorator must implement and forward every interface method, or callers through the interface will see the wrong behaviour.
- **Observers that never unsubscribe**, causing memory leaks, and subjects that iterate over a live list while observers unsubscribe, causing skipped notifications or `ConcurrentModificationException`.
- **Writing `extends Observable`.** It is deprecated since Java 9 and uses up the class's only superclass.

# Exam technique
- Start every "which pattern" answer with the abstract problem in one sentence; the pattern name then follows naturally and the justification writes itself.
- Draw class diagrams with the interface at the top, inheritance with hollow triangles, and the crucial association (decorator has 1 component, composite has many) labelled with its multiplicity.
- When implementing, write the interface first and keep each class small. Examiners give marks for structure, not for elaborate method bodies.
- For "disadvantages" questions, give at least three costs, each with a concrete consequence, and finish with when the pattern is still worth it.
- Use the Java library examples (`Comparator`, `BufferedReader`, `Container`, listeners, `Runtime`) as evidence: they show the pattern is real, not invented for the exam.

# Board notes
- **Cambridge versus A level.** OCR H446 and AQA 7517 teach object-oriented techniques (classes, inheritance, encapsulation, polymorphism, composition and aggregation) but do not require named design patterns. The Tripos syllabus names six: Singleton, Decorator, State, Composite, Strategy and Observer, with the open-closed principle.
- **Python and OCaml.** In Python, many patterns shrink: a strategy is just a function, decorators (`@functools.cache`) are built into the language (a related but not identical idea, wrapping functions rather than objects), and a module is already a singleton. In OCaml, a strategy is a higher-order function argument, and a composite is a recursive variant type with a recursive function over it. Patterns are partly a response to what a language lacks.
- **Versions of Java.** Lambdas (Java 8) make one-method strategies and observers short; `java.util.Observable` was deprecated in Java 9; records (Java 16) make leaf classes such as `FileNode` concise; switch expressions with `->` arrived in Java 14. All code in this lesson was compiled and run on OpenJDK 21.

# Connections
- **Interfaces and abstract classes**: every pattern here is built on an interface, and the abstract decorator is a skeletal implementation.
- **Inheritance and polymorphism**: dynamic dispatch is what makes a composite's recursion and a decorator's forwarding work; the patterns show when to prefer composition to inheritance.
- **Generics and collections**: `Comparator` is Strategy, `Collections.unmodifiableList` is Decorator, `Iterator` is itself a Gang of Four pattern, and fail-fast iterators explain the Observer bug.
- **Exceptions**: illegal state transitions throw `IllegalStateException`; the `java.io` decorators explain why closing the outermost stream closes the rest.
- **Foundations of Computer Science**: Composite is structural recursion over a tree; Strategy is a higher-order function.
- **Software and Interface Design and Further Java** (later Part IA and IB courses): model-view-controller is built from Observer, Strategy and Composite, and concurrency revisits the lazy Singleton race.

# Summary
- A design pattern is a named, reusable solution to a recurring design problem: a structure with a purpose and known costs, not library code. The 1994 Gang of Four book has 23, in creational, structural and behavioural families.
- Open-closed principle: open for extension, closed for modification. Achieved by encapsulating what varies behind an interface and favouring composition over inheritance.
- **Strategy**: a context delegates to an interchangeable algorithm object chosen at run time (`Comparator`).
- **Singleton**: private constructor, one static instance, static accessor. Eager, holder idiom or `enum` for thread safety; the naive lazy version races. Distrusted as hidden global state; dependency injection is the usual alternative.
- **Decorator**: a wrapper that is-a and has-a component, adding behaviour; stacks in any combination ($n + 1$ classes instead of $2^n$); order can matter (`java.io`).
- **Composite**: a component that contains components, so parts and wholes are treated uniformly and operations recurse over the tree (`Container`).
- **State**: the context delegates to a state object whose methods return the next state; same diagram as Strategy, different intent.
- **Observer**: a subject notifies registered listeners through an interface; loose coupling, with risks of lapsed listeners and modification during notification.

# Sources
- University of Cambridge Department of Computer Science and Technology, Object-Oriented Programming course page and syllabus, 2026 to 27 (lectures "Design Patterns": the open-closed principle; Singleton, Decorator, State, Composite, Strategy and Observer; principal lecturer R. Harle): https://www.cl.cam.ac.uk/teaching/2627/OOProg/
- R. Harle, Object-Oriented Programming lecture notes 2025 to 26, topic "Design Patterns" (the open-closed principle with the `Order` and discount example; each pattern as abstract problem, example problem and general form): https://www.cl.cam.ac.uk/teaching/2526/OOProg/OOP_notes_2526.pdf
- Computer Laboratory past exam papers for Object-Oriented Programming, Paper 1: https://www.cl.cam.ac.uk/teaching/exams/pastpapers/t-Object-OrientedProgramming.html
- E. Gamma, R. Helm, R. Johnson and J. Vlissides, *Design Patterns: Elements of Reusable Object-Oriented Software* (1994), the chapters on Singleton, Composite, Decorator, Observer, State and Strategy, including the transparency and safety discussion for Composite. Not free; cited for the catalogue and terminology.
- B. Meyer, *Object-Oriented Software Construction* (1988), for the open-closed principle. Not free.
- J. Bloch, *Effective Java* (3rd edition), Item 3 (enforce the singleton property with a private constructor or an enum type) and Item 18 (favour composition over inheritance). Not free; cited for these ideas.
- D. J. Eck, *Introduction to Programming Using Java*, Javanotes 9, Chapter 10 on collections and Chapter 6 on GUI events and listeners, free online, for the library examples (`Comparator`, listeners).
- Java SE 21 API documentation for `java.util.Comparator`, `java.io.BufferedReader`, `java.util.Collections`, `java.awt.Container`, `java.util.Observable` (deprecated since 9) and `java.util.concurrent.CopyOnWriteArrayList`.
- All Java code in this lesson was compiled and run with OpenJDK 21.0.13; every output, price, count and exception message quoted comes from those runs, and the counts in the stretch problem were checked by enumerating every sequence in Python.

# Retrieval
Q: What is a design pattern?
A: A named, general, reusable solution to a commonly occurring software design problem: a structure of classes and relationships with a purpose and known trade-offs, not code to import.

Q: Name the three families of Gang of Four patterns and place the six Tripos patterns in them.
A: Creational (Singleton), structural (Decorator, Composite), behavioural (Strategy, State, Observer).

Q: State the open-closed principle.
A: Software entities should be open for extension but closed for modification: new behaviour is added by writing new code (usually a new class implementing an interface), not by editing tested code.

Q: What are the three parts of a basic Singleton?
A: A private constructor, a private static (final) field holding the one instance, and a public static method returning it.

Q: Why is the naive lazy Singleton unsafe, and name two fixes.
A: Two threads can both see `null` and each construct an instance. Fixes: a synchronised accessor, eager initialisation, the holder idiom, or a single-constant `enum`.

Q: What does a decorator have in common with the object it wraps, and what does it add?
A: It implements the same interface and holds a reference to it, forwarding calls; it adds behaviour before or after forwarding.

Q: How many classes for $n$ optional features with one subclass per combination, and with decorators?
A: $2^n$ subclasses against $n + 1$ concrete classes (n decorators and the base).

Q: Give the price of `Railcard(FirstClass(BaseFare(6000)))` and of the reverse order.
A: 5667 and 6500: decorators that do not commute give different results.

Q: What is the difference between Decorator and Composite?
A: A decorator wraps exactly one component and adds behaviour (a chain); a composite contains many components and aggregates them (a tree).

Q: State and Strategy share a class diagram. What is the difference?
A: In Strategy the client chooses the algorithm; in State the state objects choose the next state themselves as the context is used.

Q: Give the push and pull models of Observer.
A: Push: the subject sends the changed data with the notification. Pull: it sends only itself, and observers query what they need.

Q: With listeners [A, B, C] in an `ArrayList`, what happens if B unsubscribes itself during notification?
A: No exception, but C is skipped: after B the cursor is 2 and the size is 2, so the loop ends. Fix with `CopyOnWriteArrayList` or a copy.

# Questions
::: q mcq d1 id=dp-01 sec=1 kind=detail
In the Gang of Four catalogue, which family does each of Observer and Decorator belong to?
- [ ] Both creational.
- [x] Observer is behavioural; Decorator is structural.
- [ ] Observer is structural; Decorator is behavioural.
- [ ] Both behavioural.
--- explanation
Behavioural patterns are about how objects communicate and share responsibility (Observer, Strategy, State); structural patterns are about composing objects into larger structures (Decorator, Composite); creational patterns are about object creation (Singleton). Swapping the two families is the common slip.
:::

::: q mcq d1 id=dp-02 sec=1
Which statement best describes a design pattern?
- [ ] A library class that implements a common algorithm, such as `ArrayList`.
- [x] A named, reusable description of how to structure classes to solve a recurring design problem, with its trade-offs.
- [ ] A rule that every class must follow, enforced by the compiler.
- [ ] A template file from which an IDE generates code.
--- explanation
A pattern is a design idea, independent of any particular code: you implement it afresh each time. Library classes may *use* patterns but are not patterns. Nothing enforces patterns, and they are applied only where they help.
:::

::: q mcq d1 id=dp-03 sec=2
"Open for extension, closed for modification" means:
- [ ] Classes must be declared `final`.
- [ ] Fields should be `public` so that others can extend the class.
- [x] New behaviour should be addable by writing new code, without editing code that already works.
- [ ] Source code should be published openly but be read-only.
--- explanation
The open-closed principle protects tested code from edits by letting new behaviour arrive as new classes behind an existing interface. `final` prevents extension by inheritance (the opposite), public fields break encapsulation, and the principle is not about licensing.
:::

::: q mcq d2 id=dp-04 sec=2
A `PaymentProcessor.process(String method)` method contains `if (method.equals("card")) ... else if (method.equals("paypal")) ...`. A new payment method must be added. Which change best follows the open-closed principle?
- [ ] Add another `else if` branch for the new method.
- [ ] Copy `PaymentProcessor` into `PaymentProcessor2` with the new branch.
- [x] Introduce a `PaymentMethod` interface with one implementation per method, and have the processor call the interface.
- [ ] Replace the strings with integer codes to make the comparison faster.
--- explanation
After the refactoring, each future method is a new class and the processor is never edited again. Adding a branch modifies the class every time. Copying duplicates the code and still modifies a class. Integer codes change nothing structurally and make the code less readable.
:::

::: q mcq d1 id=dp-05 sec=3
`names.sort(Comparator.comparing(String::length))` is an example of which pattern?
- [x] Strategy: the comparison algorithm is an interchangeable object passed to the sort.
- [ ] Observer: the list is notified when the comparator changes.
- [ ] Decorator: the comparator wraps the list.
- [ ] Singleton: there is only one comparator.
--- explanation
`List.sort` is the context and the `Comparator` is the strategy; changing the comparator changes the order without changing the sort. Nothing is notified, the comparator does not implement `List`, and many comparators exist.
:::

::: q numeric d2 id=dp-06 sec=3 answer=4 tol=0
With coins $\{1, 3, 4\}$, how many coins does the greedy strategy give as change for 10?
--- explanation
Greedy takes 4, 4 (remaining 2), then 1, 1: `[4, 4, 1, 1]`, 4 coins. The optimal strategy gives 3 coins (`[3, 3, 4]`), which is why a till might switch strategies. Confirmed by running both.
:::

::: q numeric d2 id=dp-07 sec=3 answer=6 tol=0 kind=detail
With coins $\{1, 3, 4\}$, what is the smallest amount for which the greedy strategy uses more coins than necessary?
--- explanation
Checking every amount by running both strategies, greedy first fails at 6 ($4+1+1$ against $3+3$), and between 1 and 20 it fails at 6, 10, 14 and 18. For 1 to 5 greedy is optimal: for example 5 is $4 + 1$, two coins, and no single coin is 5.
:::

::: q mcq d1 id=dp-08 sec=4 kind=detail
Why must a Singleton's constructor be `private`?
- [ ] So that the instance is created lazily.
- [x] So that no other class can call `new` and create a second instance; the compiler enforces it.
- [ ] Because static methods cannot call public constructors.
- [ ] To make the class thread-safe.
--- explanation
The private constructor is what turns "please use `getInstance`" into a guarantee. It has nothing to do with laziness (an eager singleton also has one), static methods can call any constructor, and thread safety depends on how the instance is initialised.
:::

::: q mcq d2 id=dp-09 sec=4
`static Lazy getInstance() { if (instance == null) instance = new Lazy(); return instance; }` is called by two threads at the same moment for the first time. What can happen?
- [ ] Nothing unusual: the JVM runs static methods on one thread at a time.
- [x] Both threads can see `null` and each create an instance, so two instances exist.
- [ ] The second thread gets a `NullPointerException`.
- [ ] A deadlock.
--- explanation
This is a check-then-act race. With a sleep in the constructor to make the window wide, two threads created 2 instances on OpenJDK 21. Static methods are not automatically synchronised, no `null` is dereferenced, and there are no locks to deadlock on. Use eager initialisation, the holder idiom, `synchronized` or an `enum`.
:::

::: q mcq d2 id=dp-10 sec=4 kind=detail
What happens on OpenJDK 21 when reflection is used to call the private constructor of a single-constant `enum` used as a Singleton?
- [ ] A second instance is created, exactly as for a class with a private constructor.
- [x] `IllegalArgumentException: Cannot reflectively create enum objects`.
- [ ] It compiles but returns the existing `INSTANCE`.
- [ ] `SecurityException`, because enums are in a sealed module.
--- explanation
The reflection API refuses to construct enum constants, which is one reason Bloch recommends the enum form. For an ordinary class, `setAccessible(true)` plus `newInstance()` does create a second, distinct instance, as the lesson's run showed. No existing instance is returned, and the exception is not a `SecurityException`.
:::

::: q mcq d2 id=dp-11 sec=4
Which is the strongest criticism of Singleton?
- [ ] It uses more memory than other patterns.
- [ ] It cannot be written in Java without reflection.
- [x] It is hidden global state: classes that call `getInstance()` have dependencies their signatures do not show, and tests cannot easily substitute a fake.
- [ ] It forces every method of the class to be static.
--- explanation
The global access point is the source of the problems: coupling, hidden dependencies and difficult testing. A singleton uses one object's memory; it needs no reflection; and its methods are instance methods on the single object (which is what distinguishes it from a class of static methods).
:::

::: q numeric d1 id=dp-12 sec=5 answer=5667 tol=0
What is `new Railcard(new FirstClass(new BaseFare(6000))).price()`, in pence, with `FirstClass` adding 2500 and `Railcard` computing `p - p / 3` (integer division)?
--- explanation
Inside out: 6000, then $6000 + 2500 = 8500$, then $8500 - \lfloor 8500/3 \rfloor = 8500 - 2833 = 5667$. Confirmed by running.
:::

::: q numeric d2 id=dp-13 sec=5 answer=6500 tol=0
And `new FirstClass(new Railcard(new BaseFare(6000))).price()`?
--- explanation
The railcard acts first: $6000 - 2000 = 4000$; then first class: $4000 + 2500 = 6500$. The two decorators do not commute, so the price depends on the wrapping order.
:::

::: q numeric d1 id=dp-14 sec=5 answer=32 tol=0 kind=detail
A class has 5 independent optional features. How many classes would an inheritance-only design need to provide one class for every combination (including the plain one)?
--- explanation
Each feature is present or absent, giving $2^5 = 32$ combinations. The decorator design needs $5 + 1 = 6$ concrete classes.
:::

::: q mcq d2 id=dp-15 sec=5
`new BufferedReader(new InputStreamReader(new FileInputStream(name)))` illustrates which pattern, and why?
- [ ] Composite: the reader contains a list of streams.
- [x] Decorator: each object wraps exactly one object of a compatible type and adds behaviour (character decoding, buffering).
- [ ] Strategy: the reader chooses an algorithm at run time.
- [ ] Singleton: there is only one input stream per file.
--- explanation
Each layer wraps one inner stream or reader and forwards to it, adding a feature; layers can be combined freely. A composite would hold many children. No algorithm is being selected, and you may open as many streams on a file as you like.
:::

::: q numeric d1 id=dp-16 sec=6 answer=2500 tol=0
In the lesson's file tree, `project` contains `notes.txt` (120), directory `src` with `Main.java` (300) and `Util.java` (80), and directory `img` with `logo.png` (2000) and an empty directory. What does `root.size()` return?
--- explanation
$120 + (300 + 80) + (2000 + 0) = 2500$. Each directory sums its children's sizes, the empty directory contributes 0, and the recursion ends at files. Confirmed by running.
:::

::: q mcq d2 id=dp-17 sec=6
In a Composite, declaring `add(Node child)` in the `Node` interface rather than only in `Dir` is the "transparent" design. What is its main drawback?
- [ ] Clients must test whether each node is a directory before calling `size()`.
- [x] Leaves must implement `add` too, usually by throwing `UnsupportedOperationException`, so adding a child to a file is caught only at run time.
- [ ] It makes `size()` impossible to implement recursively.
- [ ] It prevents directories from containing directories.
--- explanation
Transparency buys uniform treatment at the cost of type safety. Clients never need to test before `size()` in either design. Recursion and nesting are unaffected. The "safe" design puts `add` only in `Dir`, so the mistake is a compile-time error.
:::

::: q mcq d1 id=dp-18 sec=6 kind=detail
Which Java library class is a standard example of Composite?
- [ ] `java.lang.Runtime`
- [ ] `java.util.Comparator`
- [x] `java.awt.Container`, which is a `Component` and contains `Component`s.
- [ ] `java.io.BufferedReader`
--- explanation
A container (a window, a panel) is itself a component and holds a list of components, so painting and layout recurse through the tree. `Runtime` is a Singleton, `Comparator` a Strategy and `BufferedReader` a Decorator.
:::

::: q mcq d2 id=dp-19 sec=7
State and Strategy have the same class diagram. What distinguishes them?
- [ ] State uses an abstract class; Strategy uses an interface.
- [x] In State the state objects decide the next state as the context is used; in Strategy the client chooses the algorithm and the strategies are independent of each other.
- [ ] Strategy objects must be singletons; state objects must not.
- [ ] State can only be used with enums.
--- explanation
The intent and the direction of control differ: `Placed.pay()` returns `Paid` itself, while a till's owner chooses `Optimal`. Either can use interfaces or abstract classes, either may use shared instances, and enums are one convenient way to write states, not a requirement.
:::

::: q mcq d2 id=dp-20 sec=7
Using the lesson's State-pattern `Order`, the calls `pay()`, `ship()`, `cancel()` are made. What happens at `cancel()`, and what is `status()` afterwards?
- [ ] The order is cancelled; status `Cancelled`.
- [x] `IllegalStateException: too late to cancel`; status still `Shipped`.
- [ ] Nothing happens; status `Shipped`.
- [ ] `IllegalStateException`, and the status becomes `Cancelled` anyway.
--- explanation
`Shipped.cancel()` throws before `Order.cancel()` can assign a new state, so the order is unchanged (the strong guarantee). Cancelling is allowed only while Placed or Paid. The state cannot change, since the assignment never runs. Confirmed by running.
:::

::: q mcq d3 id=dp-21 sec=8
Listeners A, B and C (in that order, in an `ArrayList`) are notified with a for-each loop. During the first notification, B unsubscribes itself. What happens during that first notification?
- [ ] All three receive it, then `ConcurrentModificationException` is thrown.
- [x] A and B receive it; C does not, and no exception is thrown.
- [ ] `ConcurrentModificationException` is thrown immediately after B.
- [ ] A, B and C receive it, and no exception is thrown.
--- explanation
After B the iterator's cursor is 2 and the list's size has dropped to 2, so `hasNext()` is false and the loop ends normally, skipping C, which has moved to index 1. Only `next()` checks for modification, and it is never called. If A unsubscribes, `hasNext()` is still true and `next()` throws. Run on OpenJDK 21.
:::

::: q mcq d2 id=dp-22 sec=8 kind=detail
What is the status of `java.util.Observable` in current Java?
- [ ] It is the recommended way to implement Observer.
- [x] It has been deprecated since Java 9; programs define their own listener interfaces instead (or use `java.util.concurrent.Flow`).
- [ ] It was removed in Java 8 when lambdas arrived.
- [ ] It was renamed `java.util.Subject`.
--- explanation
`Observable` is a class, so a subject had to extend it, using up its only superclass, and its notification model was limited; it was deprecated in Java 9 but not removed. There is no `java.util.Subject`.
:::

::: q mcq d2 id=dp-23 sec=8
A stock ticker notifies observers by calling `onChange(Ticker t)`, and each observer then calls `t.price("ACME")` for the shares it cares about. Which model is this?
- [ ] Push.
- [x] Pull.
- [ ] Composite.
- [ ] Publish-and-forget.
--- explanation
In the pull model, the notification carries only the subject and each observer fetches what it needs. Push would send the changed data (the prices) in the call. Composite is an unrelated pattern, and "publish-and-forget" is not a model of Observer.
:::

::: q mcq d2 id=dp-24 sec=9
A data source must optionally log every read, cache results, and retry failed reads, in any combination chosen at run time. Which pattern fits best?
- [ ] Singleton
- [ ] Composite
- [x] Decorator
- [ ] State
--- explanation
Each feature wraps one data source, implements the same interface and adds behaviour, and features stack in any combination. Singleton is about instance counts; Composite aggregates many children; State changes behaviour as an internal state changes, which is not described here.
:::

::: q mcq d2 id=dp-25 sec=9
A menu system has menu items and submenus; a submenu can contain items and further submenus, and `render()` must work on any of them. Which pattern fits best?
- [ ] Decorator, because a submenu wraps an item.
- [x] Composite, because a submenu is a menu component that contains many menu components.
- [ ] Observer, because items notify the menu.
- [ ] Strategy, because rendering is an algorithm.
--- explanation
Part-whole hierarchies treated uniformly are the Composite's problem. A decorator wraps exactly one object, which a submenu does not. Nothing here needs notification, and although rendering could use a strategy, it does not address the nesting.
:::

::: q written d2 id=dp-26 sec=5 marks=6
Explain the Decorator pattern using a coffee shop where drinks may have extra shots, syrup and oat milk. Give the class structure, Java code for the interface, the abstract decorator and one concrete decorator, and one advantage and one disadvantage compared with subclassing.
--- markscheme
- B1 A `Drink` interface (e.g. `cost()`, `describe()`) implemented by concrete drinks such as `Espresso`.
- B1 An abstract decorator implementing `Drink` and holding a `Drink` reference, set in its constructor.
- B1 A concrete decorator (e.g. `ExtraShot`) whose methods call the inner drink and add to the result.
- B1 Client code showing nesting, e.g. `new OatMilk(new ExtraShot(new Espresso()))`.
- B1 Advantage: combinations built at run time from $n + 1$ classes rather than $2^n$ subclasses; features can repeat; open-closed.
- B1 Disadvantage, e.g. many small objects; order may matter; identity and `instanceof` tests no longer work; every interface method must be forwarded.
--- model
Every drink and every extra implements one interface, `Drink`, so an extra can wrap a drink or another extra.

```java
interface Drink { int cost(); String describe(); }

final class Espresso implements Drink {
    public int cost() { return 250; }
    public String describe() { return "espresso"; }
}

abstract class DrinkDecorator implements Drink {
    protected final Drink inner;
    DrinkDecorator(Drink inner) { this.inner = inner; }
}

final class ExtraShot extends DrinkDecorator {
    ExtraShot(Drink d) { super(d); }
    public int cost() { return inner.cost() + 60; }
    public String describe() { return inner.describe() + " + shot"; }
}
```

`Syrup` and `OatMilk` follow the same form. A customer's order is built at run time: `Drink d = new OatMilk(new ExtraShot(new ExtraShot(new Espresso())));`, and `d.cost()` forwards inwards to the espresso and adds each extra on the way out.

Advantage: with three extras, subclassing needs one class per combination, $2^3 = 8$, and still cannot express a double shot; decorators need one class per extra plus the base drinks, and any combination or repetition is possible without editing existing classes (open-closed).

Disadvantage: the drink is now a chain of small objects, so `d instanceof Espresso` is false although the drink is an espresso, debugging passes through every layer, and if an extra applied a percentage (a loyalty discount) the order of wrapping would change the price.
--- explanation
The abstract decorator's has-a reference to the interface is the heart of the answer; without it the decorators cannot stack.
:::

::: q written d3 id=dp-27 sec=4 marks=6
"The Singleton pattern is an anti-pattern." Discuss, giving a thread-safe Java implementation of a Singleton and at least two arguments on each side.
--- markscheme
- B1 Correct thread-safe implementation: private constructor plus eager static final instance, holder idiom, or single-constant enum.
- B1 Explanation of why it is thread-safe (class initialisation happens once, or enum guarantees) or why the naive lazy version is not.
- B1 For: some things genuinely exist once (the running JVM's `Runtime`), and a singleton guarantees it and avoids repeated expensive set-up.
- B1 Against: hidden global state and dependencies not visible in signatures.
- B1 Against: hard to test (cannot substitute a fake; state leaks between tests) or "exactly one" stops being true later.
- B1 Reasoned conclusion, e.g. prefer creating one instance and passing it in (dependency injection); use Singleton only where uniqueness is a real property.
--- model
A thread-safe implementation using the holder idiom:

```java
final class Settings {
    private Settings() { }
    private static final class Holder { static final Settings INSTANCE = new Settings(); }
    static Settings getInstance() { return Holder.INSTANCE; }
}
```

The JVM initialises `Holder` exactly once, the first time `getInstance` reads `Holder.INSTANCE`, and class initialisation is thread-safe, so there is no race; the naive `if (instance == null) instance = new Settings();` can create two instances when two threads both see `null`. An `enum Settings { INSTANCE; }` is simpler still and also resists reflection.

In favour: some objects really should exist exactly once (there is one running virtual machine, hence `Runtime.getRuntime()`), and a Singleton enforces that in the type system rather than by convention; it also gives lazy, one-time initialisation of something expensive.

Against: the global access point makes it global state, so any code can change it and affect any other; classes that call `getInstance()` inside their methods have dependencies that their constructors do not reveal; tests cannot replace it with a fake, and state left by one test affects the next; and requirements change, so "exactly one database" becomes "one per customer" and every call site must be rewritten. It also mixes two responsibilities: the class's job and controlling its own instance count.

Conclusion: the pattern is not wrong, but it is overused. Usually the better design is to create one instance at start-up and pass it to the objects that need it, which keeps the single instance while making dependencies explicit and testable. Reserve Singleton for cases where uniqueness is a genuine property of the problem.
--- explanation
"Discuss" needs both sides and a judgement; an implementation without the thread-safety argument loses a mark.
:::

::: q written d3 id=dp-28 sec=7 marks=6
A document has states Draft, Review and Published. `submit()` moves Draft to Review; `approve()` moves Review to Published; `reject()` moves Review back to Draft; any other operation in any state is an error. Implement this with the State pattern, and explain why it is better than a `switch` on an `enum` field in each method.
--- markscheme
- B1 A state interface with one method per operation (`submit`, `approve`, `reject`), each returning the next state.
- B1 A context class holding the current state and delegating, e.g. `void submit() { state = state.submit(); }`.
- B1 Correct transitions for Draft, Review and Published.
- B1 Illegal operations throw `IllegalStateException` (leaving the state unchanged).
- B1 Advantage: each state's rules are in one class, so adding a state means adding a class rather than editing every method (open-closed).
- B1 Further point, e.g. no scattered `switch` statements to keep consistent; state classes without fields can be shared instances (enum constants); or a fair cost (more classes).
--- model
```java
interface DocState { DocState submit(); DocState approve(); DocState reject(); }

enum Draft implements DocState {
    INSTANCE;
    public DocState submit() { return Review.INSTANCE; }
    public DocState approve() { throw new IllegalStateException("draft not submitted"); }
    public DocState reject() { throw new IllegalStateException("draft not submitted"); }
}
enum Review implements DocState {
    INSTANCE;
    public DocState submit() { throw new IllegalStateException("already in review"); }
    public DocState approve() { return Published.INSTANCE; }
    public DocState reject() { return Draft.INSTANCE; }
}
enum Published implements DocState {
    INSTANCE;
    public DocState submit() { throw new IllegalStateException("published"); }
    public DocState approve() { throw new IllegalStateException("published"); }
    public DocState reject() { throw new IllegalStateException("published"); }
}

final class Document {
    private DocState state = Draft.INSTANCE;
    void submit() { state = state.submit(); }
    void approve() { state = state.approve(); }
    void reject() { state = state.reject(); }
}
```

Each operation is delegated to the current state, which either returns the next state or throws `IllegalStateException`; because the exception is thrown before the assignment, an illegal call leaves the document unchanged.

With a `switch` in every method, the rules for one state are scattered across three methods, and adding a state such as Archived means editing every `switch` and risking a missed case. With the State pattern, each state's behaviour is together in one place; adding Archived means one new class and one changed transition (`Published.archive()`), so the design is open for extension and closed for modification. The cost is more classes, which is worth paying once the machine has more than a couple of states.
--- explanation
The best answers make the transition methods return the next state, so the states, not the context, own the state machine.
:::
