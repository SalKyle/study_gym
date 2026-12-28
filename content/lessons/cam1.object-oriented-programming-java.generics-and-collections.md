---
id: cam1.object-oriented-programming-java.generics-and-collections
title: Generics and collections
version: 1
updated: 2026-12-28
minutes: 130
---
# Objectives
- Write generic classes and generic methods, read their signatures, and explain what the compiler checks and what it infers.
- Explain why `List<Integer>` is not a subtype of `List<Number>` although `Integer[]` is a subtype of `Number[]`, and use the wildcards `? extends` and `? super` correctly (the PECS rule).
- Describe type erasure precisely and derive each of its consequences: no `new T()`, no generic arrays, no `instanceof List<String>`, name clashes, and heap pollution through raw types.
- Choose the right interface and implementation from the Collections framework (`List`, `Set`, `Map`, `Queue`, `Deque` and their main classes) and state the cost of their key operations.
- Iterate safely: for-each, explicit `Iterator` with `remove`, `removeIf`, and explain `ConcurrentModificationException`, including the case where it is not thrown.
- Explain how `ArrayList` grows and how `HashMap` finds a key, and prove that appending is amortised constant time for geometric growth.
- Compare objects correctly in collections: `==` versus `equals`, the `Integer` cache, `hashCode`, and orderings for sorted collections.

# Prerequisites
- Interfaces and abstract classes, including `Comparable`, `Comparator` and lambdas (the previous lesson).
- Overriding `equals` and `hashCode`, and why a mutable key gets lost in a `HashSet` (the lesson on encapsulation and immutability).
- Polymorphic types such as `'a list` in OCaml, from Foundations of Computer Science.
- Big-O notation and the idea of amortised cost.

# Why generics and collections matter
Almost every program keeps collections of things: the modules a student takes, the edges of a graph, the words in a document and how often each occurs. A language needs two things to make this pleasant. It needs a **library** of well-engineered data structures (lists, sets, maps, queues), so that nobody writes their own hash table at two in the morning. And it needs a **type system** that lets that library be written once and used for every element type while still catching mistakes, so that a list of strings cannot quietly acquire an integer.

Java's answer to the first is the **Collections framework**, a set of interfaces (`Collection`, `List`, `Set`, `Map`, `Queue`, `Deque`) with several implementations of each. Its answer to the second is **generics**, added in Java 5 in 2004: classes, interfaces and methods with **type parameters**, written in angle brackets, as in `List<String>` or `Map<String, Integer>`.

Before generics, a `List` held `Object`s. Every read needed a cast, and every mistake surfaced at run time, far from where it was made:

```java
List names = new ArrayList();      // pre-2004 style: a raw list of Object
names.add("Ada");
names.add(42);                     // accepted: 42 is an Object
String s = (String) names.get(1);  // ClassCastException, here, much later
```

With generics the same mistake is a compile-time error at the line that makes it, and the cast disappears:

```java
List<String> names = new ArrayList<>();
names.add("Ada");
names.add(42);                     // error: incompatible types: int cannot be converted to String
String s = names.get(0);           // no cast needed
```

In the Cambridge Part IA Object-Oriented Programming course, generics first appear in the lecture "Designing Classes" (as parameterised types), the Collections framework has its own lecture ("Java Collections and Object Comparison": the `Collection` interface, the key classes, the `Collections` class, iteration and `Iterator`, comparing objects), and generics return in "Language Evolution", which covers how they were added to Java and the **type erasure** that resulted. Tripos questions ask you to write generic code, to explain why some generic code does not compile, to pick a collection and justify it, and to explain erasure and its consequences.

You have met this idea before. In OCaml, `List.map` has type `('a -> 'b) -> 'a list -> 'b list`: one function, every element type, fully checked. Java's generics are the same idea, **parametric polymorphism**, grafted onto a language that already had subtyping. Most of the difficulty in this lesson comes from that graft: the interaction of type parameters with subtyping (wildcards), and with a virtual machine that was designed before generics existed (erasure).

Pause and predict: `Integer` is a subtype of `Number`. Should a `List<Integer>` be usable wherever a `List<Number>` is expected? Think about what the receiving method might do with the list before reading on.

# Generic classes and generic methods
## A generic class
A **generic class** declares one or more **type parameters** after its name. Inside the class, the parameter is used as an ordinary type.

```java
final class Box<T> {
    private final T value;
    Box(T value) { this.value = value; }
    T get() { return value; }
    <R> Box<R> map(Function<? super T, ? extends R> f) { return new Box<>(f.apply(value)); }
}
```

`Box<String>` and `Box<Integer>` are **parameterised types**: `T` is replaced by the **type argument**. The compiler checks every use against it.

```java
Box<String> b = new Box<>("generics");
Box<Integer> n = b.map(String::length);
b.get().toUpperCase() + " " + (n.get() + 1)    // "GENERICS 9"
```

`b.get()` has static type `String`, so `toUpperCase()` is allowed with no cast; `n.get()` has type `Integer`, and `"generics".length()` is 8, so `n.get() + 1` is 9. The `<>` on the right of `new Box<>("generics")` is the **diamond**: the compiler infers the type argument from the context, saving you from writing `new Box<String>("generics")`.

Three rules about type arguments are worth knowing exactly.

1. **Type arguments must be reference types.** `List<int>` fails with `unexpected type; required: reference`. You write `List<Integer>`, and Java **autoboxes** an `int` into an `Integer` object when you add it and **unboxes** it when you read it. This is convenient and occasionally expensive (each element is a separate object on the heap) or surprising (the `Integer` cache, later in this lesson).
2. **A type parameter belongs to instances, not to the class.** `class T<E> { static E shared; }` fails with `non-static type variable E cannot be referenced from a static context`. There is one static field for the whole class, but `E` differs from one `T<...>` to another, so the static field could not have a single type.
3. **A record or interface can be generic too.** `record Pair<A, B>(A first, B second) { }` and `interface Comparable<T> { int compareTo(T o); }` are both generic declarations.

## Generic methods
A method can have its own type parameters, declared in angle brackets **before the return type**:

```java
static <X, Y> Pair<Y, X> swap(Pair<X, Y> p) { return new Pair<>(p.second(), p.first()); }
```

At each call, the compiler **infers** the type arguments from the actual arguments: `swap(new Pair<>("Holy", 18))` has `X = String`, `Y = Integer`, and returns a `Pair<Integer, String>`. Compare the OCaml toplevel, which infers the same type without being told:

```ocaml
# let swap (a, b) = (b, a);;
val swap : 'a * 'b -> 'b * 'a = <fun>
# swap ("Holy", 18);;
- : int * string = (18, "Holy")
# let rec last = function [] -> None | [x] -> Some x | _ :: t -> last t;;
val last : 'a list -> 'a option = <fun>
```

Java's `<X, Y>` is OCaml's `'a` and `'b`, written explicitly. The difference is where the types come from: OCaml infers the type of the whole function, while Java requires you to declare the method's type and infers only the type arguments at each call.

## Bounded type parameters
Sometimes the generic code needs to call a method on the elements. To find the largest element of a list, you must be able to compare elements, so `T` cannot be just anything. A **bound** restricts the type parameter:

```java
static <T extends Comparable<? super T>> T max(List<? extends T> xs) {
    Iterator<? extends T> it = xs.iterator();
    T best = it.next();
    while (it.hasNext()) { T x = it.next(); if (x.compareTo(best) > 0) best = x; }
    return best;
}
```

`T extends Comparable<...>` means "`T` must be a type whose objects can be compared"; inside the method you may therefore call `x.compareTo(best)`. (In a bound, `extends` is used for both classes and interfaces.) `max(List.of(3, 9, 2))` returns `9` and `max(List.of("pear", "apple", "zebra", "fig"))` returns `"zebra"`, while `max(List.of(new Object()))` does not compile, because `Object` is not `Comparable`. Read the signature from left to right: "for any type `T` that can be compared with itself (or with some supertype of itself), given a list of `T`s (or of some subtype of `T`), return a `T`". The two wildcards in it are explained in the next section, and they are what make `max` work for, say, a list of `java.sql.Date`, whose `compareTo` is inherited from its superclass `java.util.Date`.

# Subtyping, variance and wildcards
## Generics are invariant
The opening prediction asked whether a `List<Integer>` should be usable as a `List<Number>`. Java's answer is no:

```java
List<Number> ln = new ArrayList<Integer>();
// error: incompatible types: ArrayList<Integer> cannot be converted to List<Number>
```

To see why, suppose the assignment were allowed:

```java
List<Integer> ints = new ArrayList<>();
List<Number> nums = ints;    // suppose this compiled
nums.add(0.5);               // fine for a List<Number>: a Double is a Number
Integer i = ints.get(0);     // but ints now contains a Double!
```

The method receiving a `List<Number>` is entitled to **add** any `Number` to it, which would break the promise that `ints` holds only `Integer`s. So, even though `Integer` is a subtype of `Number`, there is no subtype relation between `List<Integer>` and `List<Number>` in either direction. This property is called **invariance**. (`ArrayList<Integer>` is still a subtype of `List<Integer>`: subtyping through the *class* works as normal; it is only the *type argument* that must match exactly.)

## Arrays are covariant, and pay for it at run time
Java's arrays, designed in 1995, made the opposite choice: `Integer[]` **is** a subtype of `Number[]`, and `String[]` is a subtype of `Object[]`. This is **covariance**, and it lets exactly the bad program above compile:

```java
Object[] arr = new String[2];
arr[0] = 1;     // compiles; throws ArrayStoreException: java.lang.Integer
```

To stay safe, every array remembers its element type at run time, and every store into an array of references is checked. The error appears at run time rather than compile time. Generics were designed later, with the opposite trade-off: **invariant and checked at compile time** rather than covariant and checked at run time.

## Wildcards: getting flexibility back safely
Invariance is safe but rigid. A method that only **reads** numbers from a list should accept a `List<Integer>`, a `List<Double>` or a `List<Number>`. A **wildcard** says so:

```java
static double sum(List<? extends Number> xs) {
    double s = 0;
    for (Number n : xs) s += n.doubleValue();
    return s;
}
sum(List.of(1, 2.5, 3L))   // 6.5
```

`List<? extends Number>` means "a list of some unknown type that is a subtype of `Number`". Every element can be read as a `Number`, so reading is safe. But **writing is forbidden**: `xs.add(1)` fails with `incompatible types: int cannot be converted to CAP#1`, where `CAP#1` is the compiler's name for "the unknown type" (it is called **capture**). The list might really be a `List<Double>`, and an `Integer` cannot go into that.

The mirror image is a method that only **writes** integers:

```java
static void addInts(List<? super Integer> dst, int n) { for (int i = 1; i <= n; i++) dst.add(i); }
```

`List<? super Integer>` means "a list of some unknown supertype of `Integer`": `List<Integer>`, `List<Number>` or `List<Object>`. Adding an `Integer` is safe for all three. Reading is restricted: `Integer i = xs.get(0)` fails (`CAP#1 cannot be converted to Integer`), since the list might be a `List<Object>` holding a string; only `Object o = xs.get(0)` is allowed. After `addInts(nums, 3)` on a `List<Number>`, then `nums.add(0.5)`, the list prints `[1, 2, 3, 0.5]`.

The unbounded wildcard `List<?>` is "a list of some unknown type". You can read elements as `Object` and you can add only `null`; `xs.add("a")` fails. It is the right type for code such as `size()` or printing that does not care about the element type.

## PECS: producer extends, consumer super
Joshua Bloch's mnemonic captures the rule: if a parameter **produces** values for you to read, use `? extends T`; if it **consumes** values you write, use `? super T`; if it does both, use plain `T`. The library's own `copy` is the textbook example:

```java
static <T> void copy(List<? super T> dst, List<? extends T> src) { for (T x : src) dst.add(x); }
```

`src` produces `T`s (so `? extends T`), and `dst` consumes them (so `? super T`). Copying a `List<String>` into a `List<Object>` then works, with `T = String`.

Now the `max` signature from the previous section can be read: `List<? extends T>` because the list produces the elements, and `Comparable<? super T>` because the `compareTo` method consumes a `T` as its argument. A `java.sql.Date` implements `Comparable<java.util.Date>` (a comparison it inherited), not `Comparable<java.sql.Date>`, and only the `? super` version accepts it.

Here is the same idea a second way, as sets of types. Write $\mathrm{Sub}(N)$ for the set of types that are subtypes of `Number` (including `Number` itself), and $\mathrm{Sup}(I)$ for the supertypes of `Integer` (including `Integer`). A `List<T>` can be passed as a `List<? extends Number>` exactly when $T \in \mathrm{Sub}(N)$, and as a `List<? super Integer>` exactly when $T \in \mathrm{Sup}(I)$.

::: viz venn | Wildcards as sets of element types. A is the set of types T for which a List of T can be passed to a parameter of type List<? extends Number> (Number and its subtypes); B is the set for which it can be passed to List<? super Integer> (Integer and its supertypes). Shade the types T that can be passed to both, then press Check. Then name them: only Integer and Number lie in both, since Double is in A only and Object in B only.
A: T is Number or a subtype of Number
B: T is Integer or a supertype of Integer
check: A and B
:::

# Type erasure
## What the compiler does
When generics were added in Java 5, there were already millions of compiled classes and a virtual machine that knew nothing about type parameters. The designers chose to implement generics **entirely in the compiler**. The compiler type-checks your generic code, then **erases** the type parameters:

- every type variable is replaced by its **erasure**: its leftmost bound, or `Object` if it has none;
- every parameterised type `List<String>` becomes the **raw type** `List`;
- **casts** are inserted wherever a value of a type-variable type is used at a specific type;
- occasionally, **bridge methods** are generated so that overriding still works after erasure.

You can see the result with the class-file disassembler `javap`. For the `Box<T>` class and a method `use()` that does `String s = new Box<>("hi").get(); return s.length();`, the compiled code is

::: viz steps | From generic source to erased bytecode. At each step, predict what the virtual machine will see, and notice where the type String has gone and where it reappears.
**Step 1. Source.** `class Box<T> { private final T value; T get() { return value; } }`, and in `use()`: `Box<String> b = new Box<>("hi"); String s = b.get();`. The compiler type-checks this: `b.get()` has type `String`, so assigning it to `s` is fine.
--- step
**Step 2. The class is erased.** `T` has no bound, so it becomes `Object`. `javap -s` shows the field `value` with descriptor `Ljava/lang/Object;` and `get()` with descriptor `()Ljava/lang/Object;`. There is one `Box` class at run time, shared by `Box<String>`, `Box<Integer>` and every other parameterisation.
--- step
**Step 3. The call is erased.** In `use()`, the call compiles to `invokevirtual Box.get:()Ljava/lang/Object;`. At this point the virtual machine has an `Object`.
--- step
**Step 4. A cast is inserted.** The very next instruction is `checkcast java/lang/String`, which the compiler added because the source used the result as a `String`. Then `invokevirtual String.length:()I` runs. The type `String` was never stored in the `Box`; it lives only in the cast at the call site.
--- step
**Step 5. Why this is safe.** If the program compiles without unchecked warnings, the compiler has proved that every inserted cast succeeds, so the casts can never throw. The guarantee breaks only when you bypass the checker with raw types or unchecked casts.
:::

The decision bought **migration compatibility**: old code using raw `List` could call new generic code and vice versa, and no virtual machine had to change. The price is a list of things you cannot do, each of which follows from one fact: **at run time, the type arguments do not exist**.

## The consequences, each derived from erasure
1. **All parameterisations share one class.** `new ArrayList<String>().getClass() == new ArrayList<Integer>().getClass()` is `true`.
2. **No `new T()`.** `class T<E> { E make() { return new E(); } }` fails (`unexpected type; required: class`). After erasure the code would have to say `new Object()`, which is not what you meant, and the virtual machine has no other information about `E`. The usual workaround is to pass a factory, such as a `Supplier<E>`.
3. **No generic array creation.** `new E[10]` and `new List<String>[3]` both fail with `generic array creation`. Arrays check their element type at every store (they are covariant), so an array must know its element type at run time; an erased type cannot provide it. Library code such as `ArrayList` stores elements in an `Object[]` and casts on the way out.
4. **No unsafe `instanceof` with type arguments.** `o instanceof List<String>` for an `Object o` fails with `Object cannot be safely cast to List<String>`: at run time a list does not know what it holds. `o instanceof List<?>` (or plain `List`) is fine. Since Java 16 a parameterised `instanceof` is allowed only when the compiler can prove it from the static type, as in `List<String> l; l instanceof ArrayList<String>`.
5. **Overloads can clash.** `void f(List<String> x)` and `void f(List<Integer> x)` in one class fail with `name clash: f(List<Integer>) and f(List<String>) have the same erasure`. After erasure both would be `f(List)`, and a class cannot have two methods with one signature.
6. **Static members cannot use the class's type parameters**, as in the previous section: there is one class at run time, so one static field.
7. **Heap pollution through raw types.** A raw type turns the checker off, with only a warning:

```java
List<String> strs = new ArrayList<>(List.of("a"));
List raw = strs;          // a raw alias of the same list
raw.add(42);              // warning: [unchecked] unchecked call to add(E) as a member of the raw type List
strs.size()               // 2, and strs prints as [a, 42]
String s = strs.get(1);   // ClassCastException: Integer cannot be cast to String
```

The `add` succeeded, because at run time the list is just a list of `Object`. The failure appears at the inserted `checkcast`, one line and possibly a whole program away from the real mistake. This is called **heap pollution**: a variable of a parameterised type refers to an object that does not satisfy its type. The rule for an examination answer and for life: **never ignore an unchecked warning** unless you can prove the cast is safe, and then say so with `@SuppressWarnings("unchecked")` on the smallest possible declaration.

## The other design: reified generics
C# took the opposite approach: its generic types are **reified**, meaning the type arguments exist at run time, so `new T()` (with a constraint), `typeof(List<string>)` and arrays of `T` all work. Java's choice was driven by compatibility rather than by any belief that erasure is better. OCaml, interestingly, also erases types (values carry no type information at run time), but OCaml has no casts and no `instanceof`, so nothing in the language can observe the erased information and the question never arises. Erasure causes trouble in Java because Java has run-time type tests and covariant arrays, which do look at types at run time.

Pause and predict: given that `ArrayList<E>` cannot create an `E[]`, how do you think it stores its elements, and where do the casts happen?

# The Collections framework
## The interfaces
The framework is organised as a hierarchy of generic **interfaces**, each with several implementations, which is exactly the "program to an interface" design from the previous lesson. You declare variables with the interface type (`List<String> names = new ArrayList<>();`) and choose the class only at the `new`.

::: viz svg | The main interfaces of the Collections framework (boxes) and their usual implementations (below each). Notice that Map is not a Collection: it is a separate hierarchy of key-to-value pairs. Trace which interfaces ArrayDeque and LinkedList implement, and notice that LinkedList is both a List and a Deque.
<svg viewBox="0 0 520 300" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12">
  <rect x="60" y="10" width="110" height="30" rx="5" fill="none" stroke="currentColor"/>
  <text x="115" y="30" text-anchor="middle" fill="currentColor">Iterable</text>
  <rect x="60" y="70" width="110" height="30" rx="5" fill="none" stroke="currentColor"/>
  <text x="115" y="90" text-anchor="middle" fill="currentColor">Collection</text>
  <line x1="115" y1="70" x2="115" y2="40" stroke="currentColor"/>
  <rect x="5" y="140" width="80" height="30" rx="5" fill="none" stroke="currentColor"/>
  <text x="45" y="160" text-anchor="middle" fill="currentColor">List</text>
  <rect x="95" y="140" width="80" height="30" rx="5" fill="none" stroke="currentColor"/>
  <text x="135" y="160" text-anchor="middle" fill="currentColor">Set</text>
  <rect x="185" y="140" width="80" height="30" rx="5" fill="none" stroke="currentColor"/>
  <text x="225" y="160" text-anchor="middle" fill="currentColor">Queue</text>
  <line x1="45" y1="140" x2="95" y2="100" stroke="currentColor"/>
  <line x1="135" y1="140" x2="120" y2="100" stroke="currentColor"/>
  <line x1="225" y1="140" x2="150" y2="100" stroke="currentColor"/>
  <rect x="95" y="200" width="80" height="30" rx="5" fill="none" stroke="currentColor"/>
  <text x="135" y="220" text-anchor="middle" fill="currentColor">SortedSet</text>
  <line x1="135" y1="200" x2="135" y2="170" stroke="currentColor"/>
  <rect x="185" y="200" width="80" height="30" rx="5" fill="none" stroke="currentColor"/>
  <text x="225" y="220" text-anchor="middle" fill="currentColor">Deque</text>
  <line x1="225" y1="200" x2="225" y2="170" stroke="currentColor"/>
  <text x="45" y="190" text-anchor="middle" fill="currentColor" font-size="10">ArrayList</text>
  <text x="45" y="203" text-anchor="middle" fill="currentColor" font-size="10">LinkedList</text>
  <text x="135" y="250" text-anchor="middle" fill="currentColor" font-size="10">TreeSet</text>
  <text x="225" y="250" text-anchor="middle" fill="currentColor" font-size="10">ArrayDeque</text>
  <text x="225" y="263" text-anchor="middle" fill="currentColor" font-size="10">LinkedList</text>
  <text x="290" y="220" fill="currentColor" font-size="10">PriorityQueue: a Queue</text>
  <text x="10" y="285" fill="currentColor" font-size="10">Set: HashSet, LinkedHashSet</text>
  <rect x="380" y="70" width="110" height="30" rx="5" fill="none" stroke="currentColor"/>
  <text x="435" y="90" text-anchor="middle" fill="currentColor">Map</text>
  <rect x="380" y="140" width="110" height="30" rx="5" fill="none" stroke="currentColor"/>
  <text x="435" y="160" text-anchor="middle" fill="currentColor">SortedMap</text>
  <line x1="435" y1="140" x2="435" y2="100" stroke="currentColor"/>
  <text x="435" y="120" text-anchor="middle" fill="currentColor" font-size="10">HashMap, LinkedHashMap</text>
  <text x="435" y="190" text-anchor="middle" fill="currentColor" font-size="10">TreeMap</text>
  <text x="435" y="290" text-anchor="middle" fill="currentColor" font-size="11">Map is not a Collection</text>
</svg>
:::

- **`Collection<E>`**: a group of elements. `add`, `remove`, `contains`, `size`, `isEmpty`, `iterator`, `removeIf`, `stream`. It extends `Iterable<E>`, which is why every collection works in a for-each loop.
- **`List<E>`**: an ordered sequence with positions, allowing duplicates. Adds `get(i)`, `set(i, x)`, `add(i, x)`, `remove(int i)`, `indexOf`, `subList`, `sort`.
- **`Set<E>`**: no duplicates, as decided by `equals` (for hash sets) or `compareTo` (for sorted sets). `SortedSet` (and its extension `NavigableSet`) keeps elements in order and adds `first`, `last`, `headSet`, `ceiling` and friends.
- **`Queue<E>`**: elements waiting to be processed: `offer`, `poll`, `peek`. **`Deque<E>`** (double-ended queue, pronounced "deck") adds operations at both ends and doubles as a stack: `push`, `pop`, `addLast`, `pollLast`.
- **`Map<K, V>`**: a finite function from keys to values: `put`, `get`, `getOrDefault`, `containsKey`, `remove`, `merge`, `keySet`, `values`, `entrySet`. **A `Map` is not a `Collection`**; its three views are.

## The main implementations and their costs
| Class | Implements | Structure | Key costs |
|---|---|---|---|
| `ArrayList` | `List` | resizable array | `get`, `set` $O(1)$; `add` at end amortised $O(1)$; insert or remove at index $i$ $O(n - i)$; `contains` $O(n)$ |
| `LinkedList` | `List`, `Deque` | doubly linked list | add or remove at either end $O(1)$; `get(i)` $O(n)$ |
| `ArrayDeque` | `Deque` | circular resizable array | push, pop, offer, poll at both ends amortised $O(1)$; the usual choice for a stack or queue |
| `HashSet`, `HashMap` | `Set`, `Map` | hash table | `add`, `contains`, `get`, `put` expected $O(1)$; no order |
| `LinkedHashSet`, `LinkedHashMap` | `Set`, `Map` | hash table plus linked list | as above, iterating in insertion order |
| `TreeSet`, `TreeMap` | `SortedSet`, `SortedMap` | red-black tree | $O(\log n)$ operations; iteration in sorted order; range queries |
| `PriorityQueue` | `Queue` | binary heap | `offer`, `poll` $O(\log n)$; `peek` $O(1)$; polls in priority order |

A few runs make the differences concrete. A `PriorityQueue` built from `5, 1, 4, 2, 3` polls out as `12345`. A `TreeMap` of `pear=3, apple=1, fig=2` prints `{apple=1, fig=2, pear=3}`, its `firstKey()` is `apple`, and `headMap("g")` (keys before `"g"`) is `{apple=1, fig=2}`. A `LinkedHashSet` of `c, a, b, a` prints `[c, a, b]`: duplicates removed, insertion order kept. An `ArrayDeque` after `push(1)`, `push(2)`, `addLast(3)` prints `[2, 1, 3]`; `pop()` then returns `2` and `pollLast()` returns `3`.

**Choosing.** Ask what the program does most often. Positional access: `ArrayList`. Membership tests and lookups by key, order irrelevant: `HashSet` or `HashMap`. Sorted order or "smallest key at least $x$": `TreeSet` or `TreeMap`. Stack or queue: `ArrayDeque`. "Always process the most urgent next": `PriorityQueue`. `LinkedList` is rarely the best choice in practice, despite its appeal on paper: its nodes are scattered in memory, and `get(i)` walks the list.

## The `Collections` class and immutable collections
`java.util.Collections` (note the final `s`) is a class of static utility methods: `sort`, `reverse`, `shuffle`, `max`, `min`, `frequency`, `unmodifiableList` and many more. Sorting `[4, 1, 3]` and then reversing it gives `[4, 3, 1]`, `Collections.max` of that is `4`, and `Collections.frequency(List.of(1, 2, 1, 1), 1)` is `3`.

There are three degrees of "you cannot change this list", and examiners like the differences.

- `List.of(1, 2)` (Java 9) is **immutable**: `add` throws `UnsupportedOperationException`, and so does `set`. It also rejects `null` elements: `List.of("a", null)` throws `NullPointerException`.
- `Arrays.asList("a", "b")` is **fixed-size**: it is a view of an array, so `set(0, "z")` works (giving `[z, b]`) but `add` throws `UnsupportedOperationException`.
- `Collections.unmodifiableList(list)` is an **unmodifiable view**: you cannot change it through the view, but changes to the underlying list show through. After `sorted.add(0)`, the view prints `[4, 3, 1, 0]`. A view is a read-only window, not a copy, which matters for the defensive copying you met in the encapsulation lesson.

# Iteration and iterators
## The for-each loop and `Iterator`
The for-each loop `for (String s : names)` works on any object that implements `Iterable<T>`, whose one method `iterator()` returns an `Iterator<T>`:

```java
public interface Iterator<E> {
    boolean hasNext();
    E next();                     // throws NoSuchElementException when there is no next element
    default void remove() { throw new UnsupportedOperationException("remove"); }
}
```

The compiler translates `for (T x : c) body` into

```java
for (Iterator<T> it = c.iterator(); it.hasNext(); ) { T x = it.next(); body }
```

An iterator is an object that remembers a position in a traversal. Separating the traversal from the collection means that one collection can have several traversals in progress at once, and that code such as the for-each loop works for every collection without knowing its structure: a direct application of programming to an interface.

## Writing an `Iterable`
Any class can join in. This `Range` is iterable without storing its elements at all:

```java
final class Range implements Iterable<Integer> {
    private final int lo, hi;
    Range(int lo, int hi) { this.lo = lo; this.hi = hi; }
    public Iterator<Integer> iterator() {
        return new Iterator<>() {
            private int next = lo;
            public boolean hasNext() { return next < hi; }
            public Integer next() { if (!hasNext()) throw new NoSuchElementException(); return next++; }
        };
    }
}
int tot = 0; for (int r : new Range(1, 5)) tot += r * r;   // 1 + 4 + 9 + 16 = 30
```

Each call to `iterator()` returns a **fresh** iterator starting at `lo`, so two loops over the same `Range` do not interfere. The anonymous inner class can read `lo` and `hi` because it is nested inside `Range`.

## Modifying a collection while iterating
The commonest iteration bug is removing elements in a for-each loop:

```java
List<Integer> ys = new ArrayList<>(List.of(1, 2, 3, 4, 5, 6));
for (Integer y : ys) if (y % 2 == 0) ys.remove(y);   // ConcurrentModificationException
```

This throws `ConcurrentModificationException`, and afterwards `ys` is `[1, 3, 4, 5, 6]`: the 2 was removed, and the next step of the loop detected the change. Java's collection iterators are **fail-fast**: each collection counts its structural modifications in a field `modCount`, each iterator remembers the count when it was created, and `next()` throws if the two differ. ("Concurrent" here does not mean threads; it means "during the iteration".)

There are two correct ways:

```java
for (Iterator<Integer> it = zs.iterator(); it.hasNext(); ) if (it.next() % 2 == 0) it.remove();
ws.removeIf(w -> w % 2 == 0);
```

Both give `[1, 3, 5]`. `Iterator.remove()` removes the element most recently returned by `next()` and keeps the iterator's count in step; `removeIf` (Java 8) does the whole job in one call and is usually the clearest.

Fail-fast checking is a **best-effort** debugging aid, not a guarantee, and there is a case where it stays silent. The trace below shows it.

::: viz steps | Why removing the second-to-last element does not throw. An ArrayList iterator keeps a cursor (the index of the next element to return); hasNext() is cursor != size, and only next() checks modCount. Before each Next, predict the cursor, the size and whether the loop continues.
**Start.** `qs = [1, 2, 3, 4, 5, 6]`, size 6. The loop is `for (Integer y : qs) if (y == 5) qs.remove(y);`, where `remove(y)` with an `Integer` removes that **value**.
--- step
**Elements 1 to 4.** Each `next()` returns `qs[cursor]` and adds 1 to the cursor. After returning 4 the cursor is 4. Nothing is removed.
--- step
**Element 5.** `next()` returns `qs[4] = 5`, and the cursor becomes 5. The test `y == 5` is true, so `qs.remove(y)` removes the 5: the list is `[1, 2, 3, 4, 6]`, size 5, and `modCount` has changed.
--- step
**The silent end.** The loop calls `hasNext()`: is the cursor (5) different from the size (5)? No. So the loop ends normally. `next()`, the only method that checks `modCount`, is never called again.
--- step
**Result.** No exception, and the program prints `[1, 2, 3, 4, 6]`. The 6 was never visited. Had the loop been looking for something about the 6, it would silently have missed it. Fail-fast behaviour catches most such bugs but not all, so the rule is simply: never modify a collection structurally during a for-each loop over it.
:::

Running both loops confirms it: removing evens throws, and removing the 5 finishes without complaint, leaving `[1, 2, 3, 4, 6]`.

## A `remove` trap in `List<Integer>`
`List` has two `remove` methods: `remove(int index)` and `remove(Object o)`. With a `List<Integer>`, the argument decides which one runs, by the overloading rules from the inheritance lesson (an exact `int` match is preferred to boxing):

```java
List<Integer> xs = new ArrayList<>(List.of(1, 2, 3));
xs.remove(1);                   // remove(int): removes index 1, giving [1, 3]
xs.remove(Integer.valueOf(1));  // remove(Object): removes the value 1, giving [3]
```

In the loop above, `y` was an `Integer`, so `remove(y)` removed by value; had it been an `int`, it would have removed by position.

# Inside ArrayList and HashMap
## How ArrayList grows
An `ArrayList` keeps its elements in an `Object[]` (the answer to the last prediction: erasure forbids an `E[]`, so it stores `Object`s and its `get` casts to `E`, unchecked but provably safe). The array is usually larger than the list; its length is the **capacity**. When an `add` finds the array full, the list allocates a bigger one and copies every element across.

In OpenJDK 21, a list made with `new ArrayList<>()` starts with an empty shared array, grows to capacity 10 on the first `add`, and thereafter grows by half its current capacity (new capacity = old + old/2, rounding down). Reading the capacities by reflection while adding 1,000 elements gives

$$10, 15, 22, 33, 49, 73, 109, 163, 244, 366, 549, 823, 1234,$$

and the number of element copies made during all the resizes is $10 + 15 + 22 + \dots + 823 = 2456$, under 2.5 copies per element added.

Why does growth by a constant **factor** matter? Compare growing by a constant **amount**. If the capacity went up by 10 each time, then adding 1,000 elements would copy $10 + 20 + \dots + 990 = 49500$ elements, about 50 per add, and the cost per add would keep rising as the list grew. In general, growing by $k$ copies about $n^2/(2k)$ elements in total (quadratic), while growing by a factor $g > 1$ copies at most about $gn/(g-1)$ (linear). The plot compares the two.

::: viz plot x=0:1000 y=0:6000 | Total element copies made while appending n elements. The straight line is the bound g*n/(g-1) for growth by a factor g; the parabola is n^2/(2*k) for growth by a fixed k. Start at g = 1.5 and k = 10 and find where they cross (n = 60). Then drag k up to 100: the parabola is flatter, but it still overtakes the line eventually. Drag g towards 1 and watch the constant factor blow up.
y = g*x/(g-1)
y = x^2/(2*k)
param g = 1.5 [1.1, 3]
param k = 10 [1, 100]
:::

**The proof, for factor $g$.** While $n$ elements are appended, the resizes copy full arrays of sizes $c_1 < c_2 < \dots < c_m$. The last of these was full while the list held fewer than $n$ elements, so $c_m < n$. Each capacity is about $g$ times the previous one, so $c_{m-j} \le c_m / g^j$, and

$$\text{total copies} = \sum_{j=0}^{m-1} c_{m-j} \le c_m \sum_{j=0}^{\infty} g^{-j} = c_m \cdot \frac{1}{1 - 1/g} = c_m \cdot \frac{g}{g-1} < \frac{g}{g-1}\, n.$$

For $g = 2$ the bound is $2n$; for Java's $g = 1.5$ it is $3n$. Each `add` also does one ordinary store, so the total work for $n$ appends is $O(n)$ and the **amortised** cost per append is $O(1)$, even though an individual append that triggers a resize costs $O(n)$. The measured 2456 copies for 1,000 adds sits under the bound of 3000. (Rounding down in "old + old/2" makes the real factor slightly less than 1.5 for small capacities, which is why the argument says "about".)

Explained a second way, by **accounting**: charge each append 4 units of work instead of 1. One unit pays for the store and the other 3 are saved in a bank. Take the moment a full array of capacity $c$ must be copied. The previous resize produced capacity $2c/3$ (growth by 1.5), and that array was copied when it was created, so exactly $c - 2c/3 = c/3$ elements have been appended since then, and they have saved $3 \cdot c/3 = c$ units: exactly enough to pay for copying all $c$ elements. The bank never goes negative. Either way, a constant charge per append covers all the copying, which is precisely what "amortised $O(1)$" means.

## How HashMap finds a key
A `HashMap` is an array of **buckets**. To find the bucket for a key, it computes `key.hashCode()`, mixes the high bits into the low bits (`h ^ (h >>> 16)`), and keeps the low bits by masking with `capacity - 1` (the capacity is always a power of two). Each bucket holds the entries whose keys landed there; a lookup checks each with `equals`. If the keys' hash codes are well spread, buckets hold one or two entries and lookups are expected $O(1)$.

The table starts empty and is allocated at capacity 16 on the first `put`. The **load factor** is 0.75, so when the number of entries exceeds $16 \times 0.75 = 12$, the table doubles. Reading the table length by reflection: 16 after 1 entry, still 16 after 12, and 32 after the 13th. Doubling a hash table rehashes every entry, costing $O(n)$, and by exactly the argument above the cost per `put` is amortised $O(1)$. Since Java 8, a bucket that collects many entries (8, once the table has at least 64 buckets) is converted from a linked list into a small balanced tree, so even a badly behaved `hashCode` gives $O(\log n)$ lookups rather than $O(n)$.

This explains the rules from the encapsulation lesson. Equal keys must have equal hash codes, or the lookup would search the wrong bucket. And a key whose hash code changes after insertion is lost, because it sits in the bucket for its old hash code.

# Comparing objects in collections
## `==` versus `equals`
For references, `==` asks whether two variables refer to **the same object**; `equals` asks whether two objects are **equal in value**, as defined by the class. Collections use `equals` (and `hashCode`, or `compareTo` for sorted collections), never `==`. `contains`, `indexOf`, `remove(Object)`, `HashMap.get` all call `equals`.

Autoboxing makes `==` especially treacherous for wrapper types:

```java
Integer i1 = 127, i2 = 127, i3 = 128, i4 = 128;
i1 == i2        // true
i3 == i4        // false
i3.equals(i4)   // true
```

Boxing an `int` calls `Integer.valueOf`, which returns **cached** objects for values from $-128$ to $127$ (the language specification requires this range to be cached), so both 127s are the same object. For 128 it creates two different objects, and `==` compares identities. The program appears to work in testing with small numbers and fails in use with large ones. Always compare boxed values with `equals`, or unbox them first.

## Equality for keys and orderings for sorted collections
- A **hash-based** collection (`HashSet`, `HashMap`) needs `equals` and `hashCode` overridden consistently: equal objects must have equal hash codes. Records generate both correctly from their components.
- A **sorted** collection (`TreeSet`, `TreeMap`, `PriorityQueue`) needs an ordering: either the elements implement `Comparable<T>`, or you pass a `Comparator<T>` to the constructor. It uses that ordering, not `equals`, to decide duplicates, which is why the previous lesson's contract recommends that `compareTo` be consistent with `equals`.
- Comparators compose: `Comparator.comparingInt(Student::year).reversed().thenComparing(Student::name)` sorts by year descending, then by name.

## Why there is no operator overloading
In C++ or Python you could define `<` and `==` on your own classes. Java deliberately does not allow **operator overloading** (the course lists this point in the Collections lecture): `==` on objects always means identity, `<` works only on primitives, and value comparisons are always method calls (`equals`, `compareTo`). The designers judged that code is easier to read when an operator always means one thing; the cost is verbosity, and the trap that `==` compiles on objects but probably does not do what a beginner expects. (String concatenation with `+` is the one built-in exception.)

# How this is assessed
Generics and collections appear in Paper 1 both on their own and as the toolkit for larger design questions. The common question types:

**1. "Does this compile? If not, why not?" with generic code.** Method: for each assignment or call, write down the static types with their type arguments. Remember that type arguments must match exactly unless a wildcard intervenes; `? extends` allows reading as the bound but no adding (except `null`); `? super` allows adding but reading only as `Object`. For anything involving `new T()`, `new T[]`, `instanceof` with type arguments, overloads differing only in type arguments, or a static use of `T`, the answer is "erasure", with the specific consequence.

**2. "Explain type erasure and its consequences" (4 to 8 marks).** Method: define it (type checking at compile time, type variables replaced by their bounds, casts inserted, one class at run time); say why it was chosen (migration compatibility with pre-generic code and virtual machines); then list consequences each with a one-line reason; finish with raw types and heap pollution. Contrasting with Java arrays (covariant, reified, checked at run time) earns extra credit.

**3. "Choose a collection and justify it."** Method: name the interface first (what operations are needed), then the class (which costs matter), with the complexity of the dominant operations, and any ordering or uniqueness requirement. Mention `equals` and `hashCode` (or `Comparable`) for the element type when you choose a hash or tree structure.

**4. "Write a generic class or method", often an iterable container.** Method: declare the type parameters, use wildcards on parameters by PECS, store elements in an `Object[]` with one documented unchecked cast if you need an array, implement `Iterable<T>` with an inner iterator class, and throw `NoSuchElementException` from `next()` at the end.

**5. "What does this loop print?"** with iteration and modification. Method: trace the iterator's cursor and the collection's size explicitly, and remember that `hasNext()` does not check for modification.

# Worked examples
::: example d1 | A generic pair
Using `record Pair<A, B>(A first, B second)` with an instance method `<C> Pair<A, C> withSecond(C c)` and a static method `static <X, Y> Pair<Y, X> swap(Pair<X, Y> p)`, let `Pair<String, Integer> p = new Pair<>("Holy", 18)`. (a) State the static types of `Pair.swap(p)` and `p.withSecond(true)`. (b) What does `Pair.swap(p).first() + 1` evaluate to? (c) Which of these compile: `Pair<Object, Object> o = p;` and `Pair<?, ?> w = p;`?
--- solution
(a) `Pair.swap(p)` infers `X = String`, `Y = Integer`, so its type is `Pair<Integer, String>`. `p.withSecond(true)` infers `C = Boolean` (the `true` is boxed), so its type is `Pair<String, Boolean>`.

(b) `Pair.swap(p).first()` has static type `Integer` and value 18; `+ 1` unboxes it, giving the `int` 19. Printed, the three pairs are `Pair[first=Holy, second=18]`, `Pair[first=18, second=Holy]`, `Pair[first=Holy, second=true]`, and the sum is `19`.

(c) `Pair<Object, Object> o = p;` does **not** compile: generics are invariant, so `Pair<String, Integer>` is not a `Pair<Object, Object>`, even though `String` and `Integer` are `Object`s. (If it were allowed, `o` could not do any damage here because records are immutable, but the compiler does not know that; the rule is uniform.) `Pair<?, ?> w = p;` compiles: `Pair<?, ?>` is a supertype of every parameterisation of `Pair`.
:::

::: example d2 | Counting words
Write code to count how often each word occurs in `"the cat and the hat and the bat"`, print the counts in alphabetical order, and print the three most frequent words, ties broken alphabetically. Justify the collection choices.
--- solution
```java
String text = "the cat and the hat and the bat";
Map<String, Integer> freq = new TreeMap<>();
for (String w : text.split(" ")) freq.merge(w, 1, Integer::sum);
System.out.println(freq);    // {and=2, bat=1, cat=1, hat=1, the=3}

List<Map.Entry<String, Integer>> es = new ArrayList<>(freq.entrySet());
es.sort(Map.Entry.<String, Integer>comparingByValue().reversed()
                 .thenComparing(Map.Entry.comparingByKey()));
System.out.println(es.subList(0, 3));   // [the=3, and=2, bat=1]
```

- **`Map<String, Integer>`**: the problem is a function from words to counts. `merge(w, 1, Integer::sum)` puts 1 if `w` is absent, and otherwise replaces the old count $c$ with `Integer.sum(c, 1)`.
- **`TreeMap`** rather than `HashMap` because alphabetical output was required; each `merge` costs $O(\log n)$ in the number of distinct words. A `HashMap` would give expected $O(1)$ per word and arbitrary order; with `getOrDefault` it computes the same counts, and `hm.equals(freq)` is `true` (map equality compares the key-value pairs, not the classes). Note that `hm.get("dog")` returns `null` for a missing key, which would throw a `NullPointerException` if unboxed into an `int`; `getOrDefault("dog", 0)` returns 0.
- **Top three**: copy the entries into an `ArrayList` (so they can be sorted) and sort with a composed comparator: count descending, then word ascending. `the` has 3, `and` has 2, and the three words with count 1 tie; alphabetically `bat` comes first. The explicit type witness `Map.Entry.<String, Integer>comparingByValue()` is needed because the compiler cannot infer the type arguments through the following `.reversed()` call.
:::

::: example d2 | Which calls compile?
With `static double sum(List<? extends Number> xs)`, `static void addInts(List<? super Integer> dst, int n)` and `static <T> void copy(List<? super T> dst, List<? extends T> src)` as in the lesson, and `List<Integer> li`, `List<Double> ld`, `List<Number> ln`, `List<Object> lo`, `List<String> ls`, say which calls compile, with reasons: (i) `sum(ld)`; (ii) `sum(lo)`; (iii) `addInts(ln, 3)`; (iv) `addInts(ld, 3)`; (v) `copy(lo, ls)`; (vi) `copy(li, ln)`.
--- solution
- (i) **Compiles.** `Double` is a subtype of `Number`, so `List<Double>` matches `List<? extends Number>`.
- (ii) **Does not compile.** `Object` is not a subtype of `Number`; a `List<Object>` might contain strings, which `sum` could not read as numbers.
- (iii) **Compiles.** `Number` is a supertype of `Integer`, so adding `Integer`s to a `List<Number>` is safe.
- (iv) **Does not compile.** `Double` is not a supertype of `Integer`; adding integers to a list of doubles would pollute it.
- (v) **Compiles**, with `T = String`: `List<Object>` is a `List<? super String>` and `List<String>` is a `List<? extends String>`.
- (vi) **Does not compile.** We need a `T` with `Integer` a supertype of `T` (from `dst`) and `Number` a subtype of `T` (from `src`), so $\mathrm{Number} \le T \le \mathrm{Integer}$, which is impossible since `Number` is not a subtype of `Integer`. Informally: you cannot copy arbitrary numbers into a list of integers.

The pattern: `? extends` parameters are sources (read), `? super` parameters are sinks (write). PECS.
:::

::: example d3 | A generic iterable stack with a fail-fast iterator
Implement `ArrayStack<T> implements Iterable<T>` backed by an array, with `push`, `pop` (throwing `NoSuchElementException` when empty) and `size`, whose iterator visits elements from top to bottom and is fail-fast. Explain the one unchecked cast. State the output of pushing `a, b, c, d, e` and iterating, and what happens if the loop body pushes `"x"` on seeing `"d"`.
--- solution
```java
final class ArrayStack<T> implements Iterable<T> {
    private T[] items;
    private int size = 0;
    private int modCount = 0;

    @SuppressWarnings("unchecked")   // safe: items is private and only ever holds Ts
    ArrayStack() { items = (T[]) new Object[4]; }

    void push(T x) {
        if (size == items.length) items = Arrays.copyOf(items, 2 * size);
        items[size++] = x; modCount++;
    }
    T pop() {
        if (size == 0) throw new NoSuchElementException("empty");
        T x = items[--size]; items[size] = null; modCount++;
        return x;
    }
    int size() { return size; }

    public Iterator<T> iterator() {
        return new Iterator<T>() {
            private int i = size - 1;
            private final int expected = modCount;
            public boolean hasNext() { return i >= 0; }
            public T next() {
                if (modCount != expected) throw new ConcurrentModificationException();
                if (i < 0) throw new NoSuchElementException();
                return items[i--];
            }
        };
    }
}
```

**The unchecked cast.** `new T[4]` is illegal (generic array creation), because erasure leaves no run-time element type. So we create an `Object[]` and cast it to `T[]`. After erasure `T[]` is `Object[]`, so the cast does nothing at run time, which is why it is "unchecked". It is safe because the array never escapes the class (it is `private` and never returned) and `push` only ever stores `T`s. If a method returned `items` to a caller expecting a `String[]`, the caller's inserted cast would throw `ClassCastException`, so that must never happen.

**Other marks.** `pop` sets the vacated slot to `null` so that the stack does not keep the popped object alive (a memory leak that the garbage collector cannot fix); capacity doubles, so `push` is amortised $O(1)$; every structural change increments `modCount`.

**Output.** Pushing `a` to `e` and iterating prints `edcba` (top first), and `size()` is 5. In the second loop the iterator yields `e`, then `d`; the body pushes `"x"`, so `modCount` changes; the next call to `next()` sees the mismatch and throws `ConcurrentModificationException`. The stack now has size 6, because the push itself succeeded. Pushing `1` to `10` onto an `ArrayStack<Integer>` and summing with for-each gives 55. All three results were confirmed by running the code.
:::

::: stretch | How much does growth really cost?
(a) A dynamic array starts at capacity 1 and doubles whenever it is full. Show that appending $n = 1000$ elements makes exactly 1023 element copies, and prove that for any $n \ge 2$ the total is less than $2n$. (b) Show that growing by a fixed amount $k$ instead makes $\Theta(n^2/k)$ copies, and compute the total for $k = 10$, $n = 1000$, starting from capacity 10. (c) Explain why a growth factor closer to 1, such as Java's 1.5, might be preferred to 2 despite the larger constant, and why the factor must be strictly greater than 1.
--- solution
(a) Resizes happen when the list is full at sizes $1, 2, 4, \dots$; the last resize before 1,000 elements happens at size 512 (the next would be at 1,024). So the copies are $1 + 2 + 4 + \dots + 512 = 2^{10} - 1 = 1023$, confirmed by simulation, and the final capacity is 1024. In general, if $2^m$ is the largest power of two below $n$ (so $2^m < n$), the copies are $\sum_{j=0}^{m} 2^j = 2^{m+1} - 1 < 2 \cdot 2^m < 2n$.

(b) With capacities $k, 2k, 3k, \dots$, the resizes happen at sizes $k, 2k, \dots, qk$ where $qk < n$, so the copies are $k(1 + 2 + \dots + q) = k\,q(q+1)/2$. With $q \approx n/k$ this is about $n^2/(2k)$, which is $\Theta(n^2/k)$: quadratic in $n$, so the amortised cost per append is $\Theta(n/k)$, growing without bound. For $k = 10$, $n = 1000$: resizes at $10, 20, \dots, 990$, so $q = 99$ and the copies are $10 \cdot 99 \cdot 100 / 2 = 49500$ (confirmed by simulation), against 2456 for Java's real policy.

(c) The bound $gn/(g-1)$ is $3n$ for $g = 1.5$ against $2n$ for $g = 2$, so 1.5 copies a little more. In exchange, it wastes less memory: just after a resize at most a third of a 1.5-grown array is unused, against half for doubling, and for large lists that unused memory is significant. There is also a subtler argument from memory allocators: with $g = 2$, the new array is always larger than all previous arrays combined ($1 + 2 + \dots + 2^m < 2^{m+1}$), so the freed blocks can never be reused for the next allocation, whereas with a factor below the golden ratio, about 1.618, they eventually can. The factor must exceed 1 because the geometric series $\sum g^{-j}$ converges only for $g > 1$; at $g = 1$ there is no growth at all, and as $g \to 1^+$ the constant $g/(g-1)$ tends to infinity, as the plot in the lesson shows.
:::

# Common mistakes
- **Assuming `List<Integer>` is a `List<Number>`.** Generics are invariant; use `List<? extends Number>` for a parameter you only read from.
- **Trying to add to a `List<? extends T>`.** Only `null` can be added; the list might hold a narrower type.
- **Writing `new T()` or `new T[n]`.** Both are impossible after erasure; pass a `Supplier<T>`, or use an `Object[]` with a justified unchecked cast.
- **Using raw types** (`List` without `<...>`), which switches off checking and leads to heap pollution. Raw types exist only for compatibility with pre-2004 code.
- **Comparing boxed numbers with `==`**, which works up to 127 and fails from 128.
- **Calling `remove(i)` on a `List<Integer>` meaning the value `i`.** An `int` argument selects `remove(int index)`.
- **Removing in a for-each loop.** Use `Iterator.remove()` or `removeIf`.
- **Using `HashMap.get` on a missing key and unboxing the `null`.** Use `getOrDefault` or check `containsKey`.
- **Thinking `Collections.unmodifiableList` copies the list.** It is a view; changes to the original show through.
- **Choosing `LinkedList` for random access**, where `get(i)` is $O(n)$.

# Exam technique
- In "does it compile" questions, write the type arguments explicitly next to each variable before reasoning. Most errors come from forgetting that `<Integer>` and `<Number>` must match exactly.
- When asked about erasure, always pair each consequence with the reason "because at run time the type argument does not exist", made specific to the case (arrays need their element type; `instanceof` needs a run-time type; overloads need distinct erased signatures).
- When choosing a collection, state the interface, the class, and the complexity of the operation that dominates the workload, in that order.
- In code-writing questions, use the interface type for variables and parameters (`List<String> xs`), wildcards on parameters by PECS, and `Integer.compare` or `Comparator` combinators in orderings.
- For iteration traces, draw the cursor and size in a little table: it is the fastest way to get the "silently skips" cases right.

# Board notes
- **Cambridge versus A level.** OCR H446 and AQA 7517 discuss abstract data types (stacks, queues, lists, hash tables, trees) and their implementations, and the complexity of their operations, without language-specific generics. The Tripos expects you to use Java's actual library, to write generic code that compiles, and to explain erasure.
- **Versions of Java.** Generics, autoboxing and for-each arrived in Java 5; the diamond `<>` in Java 7; `removeIf`, `merge` and lambdas in Java 8; `List.of` and `Map.of` in Java 9; `var` in Java 10. All code here was run on OpenJDK 21. Capacities and thresholds quoted for `ArrayList` and `HashMap` are those of OpenJDK 21's implementation; the specification promises only the amortised costs.
- **Python and OCaml.** Python lists hold anything, and type hints such as `list[int]` are not checked when the program runs. OCaml has parametric polymorphism with full inference and no subtyping between type instances, so the wildcard machinery is unnecessary there.

# Connections
- **Interfaces and abstract classes** (previous lesson): the framework is interfaces with skeletal abstract classes (`AbstractList`, `AbstractMap`) behind them; `Comparable<T>` and `Comparator<T>` are generic interfaces.
- **Encapsulation and immutability**: defensive copies, unmodifiable views, and why mutable keys break hash collections.
- **Exceptions** (next lesson): `NoSuchElementException`, `ConcurrentModificationException`, `UnsupportedOperationException` and `ClassCastException` are all unchecked exceptions, and you will see why.
- **Design patterns**: `Iterator` is itself a design pattern; collections built from other collections (views, decorators such as `unmodifiableList`) are the Decorator pattern.
- **Algorithms 1 and 2**: the cost table is a summary of dynamic arrays, hash tables, red-black trees and binary heaps, all of which you will analyse there; the amortised argument for `ArrayList` is your first amortised analysis.
- **Foundations of Computer Science**: `'a list` and polymorphic functions are parametric polymorphism without subtyping.

# Summary
- Generics add type parameters to classes, interfaces and methods; the compiler checks every use and inserts the casts, so mistakes appear at compile time.
- Type arguments are reference types (with autoboxing for primitives); type parameters cannot be used in static contexts.
- Generics are invariant: `List<Integer>` is not a `List<Number>`. Arrays are covariant and checked at run time (`ArrayStoreException`).
- Wildcards restore flexibility safely: `? extends T` for producers (read), `? super T` for consumers (write): PECS.
- Erasure: type variables become their bounds, one class serves all parameterisations, and casts are inserted. Hence no `new T()`, no generic arrays, no `instanceof List<String>`, erasure name clashes, and heap pollution through raw types.
- The framework: `List`, `Set`, `Queue`, `Deque` (all `Collection`s) and `Map` (not a `Collection`), with implementations chosen by cost: `ArrayList`, `ArrayDeque`, `HashMap`, `TreeMap`, `PriorityQueue`.
- Iterators are fail-fast on a best-effort basis; remove with `Iterator.remove()` or `removeIf`.
- Geometric growth makes appends amortised $O(1)$ (at most $gn/(g-1)$ copies); additive growth makes them $O(n)$ each.
- Compare objects with `equals`, never `==` (the `Integer` cache covers only $-128$ to $127$); Java has no operator overloading.

# Sources
- University of Cambridge Department of Computer Science and Technology, Object-Oriented Programming course page and syllabus, 2026 to 27 (lectures "Designing Classes", "Java Collections and Object Comparison" and "Language Evolution"; principal lecturer R. Harle): https://www.cl.cam.ac.uk/teaching/2627/OOProg/
- Computer Laboratory past exam papers for Object-Oriented Programming, Paper 1: https://www.cl.cam.ac.uk/teaching/exams/pastpapers/t-Object-OrientedProgramming.html
- D. J. Eck, *Introduction to Programming Using Java*, Javanotes 9, Chapter 10 "Generic Programming and Collection Classes" (10.1 generic programming, 10.2 lists and sets, 10.3 maps, 10.5 writing generic classes and methods), free online; an open copy of the chapter is at https://pressbooks.nvcc.edu/itp220/chapter/javanotes-9-0-chapter-10-generic-programming-and-collection-classes
- J. Gosling et al., *The Java Language Specification, Java SE 21 Edition*, §4.5 (parameterised types), §4.6 (type erasure), §4.10.2 (subtyping among generic types), §4.12.2 (heap pollution) and §5.1.7 (boxing conversion and the cached range $-128$ to $127$): https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html
- Java SE 21 API documentation for `java.util.Collection`, `List`, `Map`, `ArrayList`, `HashMap`, `Iterator` and `Collections`.
- J. Bloch, *Effective Java* (3rd edition), Items 26 to 31 on generics ("Don't use raw types", "Use bounded wildcards to increase API flexibility", the PECS mnemonic). Not free; cited for these ideas.
- M. Clarkson et al., *OCaml Programming: Correct + Efficient + Beautiful* (Cornell CS 3110), Chapter 3 on parametric polymorphism, for the ML comparison: https://cs3110.github.io/textbook/cover.html
- All Java code in this lesson was compiled and run with OpenJDK 21 (capacities and table sizes read by reflection, bytecode with `javap`), and the OCaml snippets in the OCaml 4.14.1 toplevel; every output, count and compiler message quoted comes from those runs.

# Retrieval
Q: What problem did generics (Java 5) solve?
A: Collections held `Object`, so reads needed casts and type mistakes appeared at run time; generics move the check to compile time and remove the casts.

Q: Why is `List<Integer>` not a subtype of `List<Number>`?
A: A method given a `List<Number>` may add any `Number` (say a `Double`), which would corrupt a list that must hold only `Integer`s. Generics are invariant.

Q: What happens at run time with `Object[] arr = new String[2]; arr[0] = 1;`?
A: It compiles (arrays are covariant) and throws `ArrayStoreException`, because arrays check every store against their run-time element type.

Q: State PECS.
A: Producer `extends`, consumer `super`: use `? extends T` for a parameter you read from, `? super T` for one you write to, plain `T` for both.

Q: What does type erasure do to `class Box<T> { T get(); }`?
A: `T` becomes `Object` (its bound), there is one `Box` class at run time, and callers get an inserted `checkcast` to the type they used.

Q: Name four things erasure forbids.
A: `new T()`, generic array creation (`new T[n]`), `instanceof List<String>` on an `Object`, and two overloads with the same erasure (also static use of `T`).

Q: What is heap pollution, and how does it usually happen?
A: A variable of a parameterised type refers to an object that does not satisfy it, typically after adding through a raw-type alias; the failure appears later at an inserted cast.

Q: Which interface in the framework is not a `Collection`?
A: `Map`; its `keySet`, `values` and `entrySet` views are collections.

Q: When is a fail-fast iterator's `ConcurrentModificationException` not thrown after a removal?
A: When the removal makes `hasNext()` false (cursor equals the new size), as when removing the second-to-last element of an `ArrayList`: the loop just ends, skipping the last element.

Q: How does an OpenJDK 21 `ArrayList` grow, and why is append amortised $O(1)$?
A: To 10 on the first add, then by half (old + old/2). Geometric growth makes total copies at most $gn/(g-1)$, which is $3n$ for $g = 1.5$.

Q: When does a default `HashMap` first resize?
A: When the 13th entry is added: capacity 16 times load factor 0.75 is 12, so the table doubles to 32.

Q: Why is `Integer a = 128, b = 128; a == b` false while the same with 127 is true?
A: Boxing uses `Integer.valueOf`, which caches $-128$ to $127$; 128 produces two distinct objects and `==` compares identity.

# Questions
::: q mcq d1 id=gc-01 sec=1
Before Java 5, `List names = new ArrayList(); names.add(42); String s = (String) names.get(0);` compiled. When was the mistake detected, and what changed with generics?
- [ ] At compile time then, and generics only removed the cast.
- [x] At run time, with a `ClassCastException` at the cast; with `List<String>`, the `add(42)` itself is a compile-time error.
- [ ] Never: the string would be `"42"`.
- [ ] At run time, and generics also detect it only at run time.
--- explanation
A raw list holds `Object`, so any object can be added and the error surfaces at the cast, possibly far from the mistake. Generics check `add` against the type argument at compile time. There is no automatic conversion to a string.
:::

::: q mcq d1 id=gc-02 sec=2 kind=detail
Which declaration compiles?
- [ ] `List<int> xs = new ArrayList<>();`
- [x] `List<Integer> xs = new ArrayList<>();`
- [ ] `class C<E> { static E shared; }`
- [ ] `class C<E> { E make() { return new E(); } }`
--- explanation
Type arguments must be reference types (`int` gives "unexpected type; required: reference"), a type parameter cannot be used in a static context, and `new E()` is impossible after erasure. The diamond `<>` infers `Integer`.
:::

::: q numeric d1 id=gc-03 sec=2 answer=9 tol=0
With the lesson's `Box<T>` and its `map`, `Box<Integer> n = new Box<>("generics").map(String::length);`. What is `n.get() + 1`?
--- explanation
`"generics"` has 8 characters, so `map` produces a `Box<Integer>` holding 8, and unboxing gives $8 + 1 = 9$.
:::

::: q mcq d2 id=gc-04 sec=2
Why does `max(List.of(new Object()))` fail to compile for `static <T extends Comparable<? super T>> T max(List<? extends T> xs)`?
- [ ] Because `List.of` cannot hold `Object`s.
- [x] Because the only candidate for `T` is `Object`, which does not satisfy the bound `Comparable<? super T>`.
- [ ] Because generic methods cannot be called with a single element.
- [ ] It compiles, and throws `ClassCastException` at run time.
--- explanation
The bound requires that `T`'s objects be comparable; `Object` does not implement `Comparable`, so inference fails at compile time ("cannot be applied to given types"). `List.of` can hold any non-null objects.
:::

::: q mcq d2 id=gc-05 sec=3
`List<Number> ln = new ArrayList<Integer>();`. What happens?
- [ ] It compiles, since `Integer` is a subtype of `Number`.
- [ ] It compiles with an unchecked warning.
- [x] Compile error: `ArrayList<Integer>` cannot be converted to `List<Number>`.
- [ ] It compiles, but adding a `Double` later throws `ArrayStoreException`.
--- explanation
Generics are invariant: the type arguments must match exactly. Allowing it would let `ln.add(0.5)` put a `Double` into a list of `Integer`s. `ArrayStoreException` is the array mechanism, not the generic one.
:::

::: q mcq d2 id=gc-06 sec=3 kind=detail
Inside `void f(List<? extends Number> xs)`, which statement compiles?
- [ ] `xs.add(1);`
- [ ] `xs.add(Double.valueOf(1));`
- [x] `Number n = xs.get(0);`
- [ ] `Integer i = xs.get(0);`
--- explanation
The list holds some unknown subtype of `Number`, so elements can be read as `Number` but nothing except `null` can be added (it might be a `List<Double>`, or a `List<Integer>`). Reading as `Integer` is not safe either, since it might be a `List<Double>`.
:::

::: q mcq d2 id=gc-07 sec=3 kind=detail
Inside `void g(List<? super Integer> xs)`, which statement does **not** compile?
- [ ] `xs.add(7);`
- [ ] `Object o = xs.get(0);`
- [x] `Integer i = xs.get(0);`
- [ ] `xs.add(null);`
--- explanation
The list holds some supertype of `Integer`, so adding an `Integer` (or `null`) is safe, but an element read back might be any `Object` (if it is a `List<Object>`), so it can only be read as `Object`.
:::

::: q mcq d3 id=gc-08 sec=3
For `static <T> void copy(List<? super T> dst, List<? extends T> src)`, which call compiles?
- [x] `copy(new ArrayList<Number>(), List.of(1, 2))`
- [ ] `copy(new ArrayList<Integer>(), List.<Number>of(1, 2))`
- [ ] `copy(new ArrayList<String>(), List.of(1, 2))`
- [ ] `copy(new ArrayList<String>(), new ArrayList<Object>())`
--- explanation
With `T = Integer` (or `Number`), a `List<Number>` consumes integers and a `List<Integer>` produces them. Option 2 would need `Number` to be a subtype of something that is a subtype of `Integer`, which is impossible. Options 3 and 4 have no suitable `T`: a list of strings cannot consume integers, nor arbitrary objects.
:::

::: q mcq d2 id=gc-09 sec=4 kind=detail
`new ArrayList<String>().getClass() == new ArrayList<Integer>().getClass()` evaluates to
- [x] `true`, because after erasure there is one `ArrayList` class
- [ ] `false`, because the type arguments differ
- [ ] a compile error, because the types are incomparable
- [ ] `true` only if both lists are empty
--- explanation
Type arguments do not exist at run time, so every parameterisation shares the single class `java.util.ArrayList`. Contents are irrelevant.
:::

::: q mcq d2 id=gc-10 sec=4
Why does `class C { void f(List<String> x) {} void f(List<Integer> x) {} }` fail to compile?
- [ ] Overloading is not allowed for generic parameters.
- [x] Both methods erase to `f(List)`, giving two methods with the same signature (a name clash).
- [ ] `List<Integer>` is not a valid type.
- [ ] The compiler cannot choose between them at a call with `null`.
--- explanation
The message is "name clash: f(List<Integer>) and f(List<String>) have the same erasure". Overloading on genuinely different erased types (say `List` and `Set`) is fine. The ambiguity with `null` is a separate issue that would arise only at a call.
:::

::: q mcq d3 id=gc-11 sec=4
```java
List<String> strs = new ArrayList<>(List.of("a"));
List raw = strs;
raw.add(42);
String s = strs.get(1);
```
What happens, and where?
- [ ] Compile error at `raw.add(42)`.
- [ ] `ArrayStoreException` at `raw.add(42)`.
- [x] An unchecked warning at compile time; at run time `add` succeeds and `ClassCastException` is thrown at `strs.get(1)`.
- [ ] It runs without error and `s` is `"42"`.
--- explanation
The raw type turns checking off (only a warning). At run time the list is a list of `Object`, so 42 goes in: heap pollution. The compiler inserted a `checkcast String` at the `get`, which fails there. Arrays, not lists, throw `ArrayStoreException`.
:::

::: q mcq d2 id=gc-12 sec=4 kind=detail
Which line compiles (in Java 21, with `Object o` and `List<String> l`)?
- [ ] `boolean b = o instanceof List<String>;`
- [ ] `String[] arr = new T[3];` inside `class Gen<T>`
- [x] `boolean b = l instanceof ArrayList<String>;`
- [ ] `List<String>[] lists = new List<String>[2];`
--- explanation
A parameterised `instanceof` is allowed only when it is provably safe from the static type: a `List<String>` that is an `ArrayList` must be an `ArrayList<String>`. From `Object` it is "cannot be safely cast". Generic array creation is always an error.
:::

::: q mcq d1 id=gc-13 sec=5
Which statement about the Collections framework is true?
- [ ] `Map<K, V>` extends `Collection<K>`.
- [x] `List`, `Set` and `Queue` extend `Collection`, which extends `Iterable`; `Map` is a separate hierarchy.
- [ ] `ArrayDeque` implements `List`.
- [ ] `TreeSet` implements `Map`.
--- explanation
A map is a function from keys to values, not a group of elements; its views (`keySet`, `values`, `entrySet`) are collections. `ArrayDeque` is a `Deque`, and `TreeSet` a `SortedSet`.
:::

::: q mcq d2 id=gc-14 sec=5
A program repeatedly needs "the smallest booking time at or after $t$" from a changing set of times. Which is the best choice?
- [ ] `HashSet<Integer>`, for $O(1)$ lookups.
- [ ] `ArrayList<Integer>`, sorted after every insertion.
- [x] `TreeSet<Integer>`, using `ceiling(t)` in $O(\log n)$.
- [ ] `PriorityQueue<Integer>`, using `peek()`.
--- explanation
A sorted set answers successor queries directly with `ceiling`. A hash set has no order; re-sorting a list costs $O(n \log n)$ per insertion; a priority queue gives only the overall minimum, not the minimum at least $t$.
:::

::: q mcq d2 id=gc-15 sec=5 kind=detail
Which call throws `UnsupportedOperationException`?
- [ ] `Arrays.asList("a", "b").set(0, "z")`
- [x] `Arrays.asList("a", "b").add("c")`
- [ ] `new ArrayList<>(List.of("a")).add("c")`
- [ ] `Collections.unmodifiableList(xs)` itself, when created
--- explanation
`Arrays.asList` is a fixed-size view of an array: `set` works, `add` cannot change the size. Copying into a new `ArrayList` gives a fully modifiable list. Creating an unmodifiable view is fine; only modifying through it throws.
:::

::: q mcq d2 id=gc-16 sec=5
`List<Integer> sorted = new ArrayList<>(List.of(4, 3, 1)); List<Integer> view = Collections.unmodifiableList(sorted); sorted.add(0);`. What does `view` print?
- [ ] `[4, 3, 1]`
- [x] `[4, 3, 1, 0]`
- [ ] It throws `UnsupportedOperationException` at `sorted.add(0)`.
- [ ] It throws `ConcurrentModificationException` when printed.
--- explanation
An unmodifiable view is a read-only window onto the original list, not a copy, so changes made through `sorted` show through. Only changes through `view` are refused. For a snapshot, use `List.copyOf(sorted)`.
:::

::: q numeric d1 id=gc-17 sec=6 answer=18 tol=0
Using the lesson's `Range` class, what is the value of `t` after `int t = 0; for (int r : new Range(3, 7)) t += r;`?
--- explanation
`Range(3, 7)` yields 3, 4, 5, 6 (the upper bound is excluded, since `hasNext` is `next < hi`), and $3 + 4 + 5 + 6 = 18$.
:::

::: q mcq d2 id=gc-18 sec=6 kind=detail
`List<Integer> xs = new ArrayList<>(List.of(1, 2, 3)); xs.remove(1);`. What is `xs` now?
- [ ] `[2, 3]`
- [x] `[1, 3]`
- [ ] `[1, 2, 3]`, since 1 is an `int`, not an `Integer`
- [ ] A compile error: `remove` is ambiguous.
--- explanation
The `int` argument exactly matches `remove(int index)`, which is preferred to boxing for `remove(Object)`. Index 1 holds 2. To remove the value 1, write `xs.remove(Integer.valueOf(1))`.
:::

::: q mcq d3 id=gc-19 sec=6
`List<Integer> qs = new ArrayList<>(List.of(1, 2, 3, 4, 5, 6)); for (Integer y : qs) if (y == 5) qs.remove(y);`. What happens?
- [ ] `ConcurrentModificationException`.
- [ ] `qs` becomes `[1, 2, 3, 4, 6]` and every element was visited.
- [x] No exception; `qs` becomes `[1, 2, 3, 4, 6]` and the 6 is never visited.
- [ ] Index 5 is removed, giving `[1, 2, 3, 4, 5]`.
--- explanation
After 5 is returned the cursor is 5; removing it makes the size 5, so `hasNext()` (cursor != size) is false and the loop ends without calling `next()`, the only method that checks `modCount`. `y` is an `Integer`, so `remove(Object)` removes the value 5, not index 5.
:::

::: q mcq d2 id=gc-20 sec=6
Which code correctly removes every even number from a `List<Integer> zs`?
- [ ] `for (Integer z : zs) if (z % 2 == 0) zs.remove(z);`
- [ ] `for (int i = 0; i < zs.size(); i++) if (zs.get(i) % 2 == 0) zs.remove(i);` on `[2, 4, 5]`
- [x] `zs.removeIf(z -> z % 2 == 0);`
- [ ] `for (Iterator<Integer> it = zs.iterator(); it.hasNext(); ) if (it.next() % 2 == 0) zs.remove(0);`
--- explanation
`removeIf` (or `Iterator.remove()`) is correct. The for-each version throws `ConcurrentModificationException`. The index loop skips the element after each removal (on `[2, 4, 5]` it removes the 2, then checks index 1, which is now 5, leaving `[4, 5]`). The last removes through the list, not the iterator, and removes the wrong element.
:::

::: q numeric d2 id=gc-21 sec=7 answer=129 tol=0 kind=detail
A new OpenJDK 21 `ArrayList` (default constructor) grows to 10 on its first `add`, then to old + old/2 (rounded down) whenever full. How many element copies are made by resizes while adding 50 elements?
--- explanation
The capacities are 10, 15, 22, 33, 49, 73: the 50th add finds the capacity-49 array full. Copies are made from the full arrays of sizes 10, 15, 22, 33 and 49, so $10 + 15 + 22 + 33 + 49 = 129$ (the first growth, from the empty array, copies nothing). Confirmed by simulation.
:::

::: q numeric d2 id=gc-22 sec=7 answer=900 tol=0
A dynamic array starts at capacity 20 and grows by 20 whenever full. How many element copies are made while appending 200 elements?
--- explanation
Resizes happen when an append finds the array full, at sizes 20, 40, ..., 180, copying that many elements each time. The array of capacity 200 is never full before an append (the 200th element fills its last slot), so it is never copied. The total is $20(1 + 2 + \dots + 9) = 20 \cdot 45 = 900$. Growth by a constant amount is quadratic overall, roughly $n^2/(2k) = 1000$ here.
:::

::: q mcq d2 id=gc-23 sec=7 kind=detail
A `HashMap` created with `new HashMap<>()` (default capacity 16, load factor 0.75) receives distinct keys one by one. After which `put` does the table first grow to 32 buckets?
- [ ] The 16th
- [ ] The 12th
- [x] The 13th
- [ ] The 17th
--- explanation
The threshold is $16 \times 0.75 = 12$: the table resizes when the size exceeds 12, that is, on the 13th entry. Reading the table length by reflection gives 16 after 12 entries and 32 after 13.
:::

::: q mcq d3 id=gc-24 sec=7
Which statement about the amortised cost of `ArrayList.add` at the end is correct?
- [ ] Every `add` costs $O(1)$, because arrays have constant-time access.
- [x] A single `add` can cost $O(n)$ (a resize), but $n$ adds cost $O(n)$ in total because the capacity grows by a constant factor.
- [ ] It is $O(1)$ amortised for any growth rule, including adding 10 slots each time.
- [ ] It is $O(\log n)$ amortised, because the number of resizes is logarithmic.
--- explanation
Geometric growth bounds total copies by $gn/(g-1)$. Additive growth gives $\Theta(n^2/k)$ in total, so $\Theta(n/k)$ per add. The number of resizes is logarithmic, but the copies, not the resizes, dominate, and they sum to $O(n)$.
:::

::: q mcq d1 id=gc-25 sec=8 kind=detail
`Integer a = 127, b = 127, c = 128, d = 128;`. What are `a == b` and `c == d`?
- [ ] `true` and `true`
- [x] `true` and `false`
- [ ] `false` and `false`
- [ ] `false` and `true`
--- explanation
Autoboxing calls `Integer.valueOf`, which returns cached objects for $-128$ to $127$, so `a` and `b` are the same object; 128 creates two objects, and `==` on references compares identity. `c.equals(d)` is `true`.
:::

::: q mcq d2 id=gc-26 sec=8
A `TreeSet<Point>` is created with no comparator, where `record Point(int x, int y)` does not implement `Comparable`. What happens when the first point is added?
- [ ] It works, using `equals` and `hashCode` generated by the record.
- [x] It throws `ClassCastException`, because a sorted set needs `Comparable` elements or a `Comparator`.
- [ ] It does not compile.
- [ ] It works but iterates in insertion order.
--- explanation
A `TreeSet` orders its elements with `compareTo` or a supplied comparator; it never uses `hashCode`. Because of erasure the constructor cannot check this at compile time, so the first `add` tries to cast the element to `Comparable` and fails. Pass `Comparator.comparingInt(Point::x).thenComparingInt(Point::y)` to fix it.
:::

::: q mcq d2 id=gc-27 sec=9
An exam part says "Explain why `new T[10]` is illegal in a generic class (2 marks)". Which answer is complete?
- [ ] "Because the compiler reports generic array creation."
- [ ] "Because arrays of objects are not allowed in generic classes."
- [x] "Arrays check every store against their element type at run time, so an array must know that type; under erasure `T` does not exist at run time, so the array's element type cannot be determined."
- [ ] "Because `T` might be a primitive type."
--- explanation
The two marks are for the array's need for a run-time element type and erasure's removal of it. Arrays of `Object` are allowed (and used, with an unchecked cast). `T` cannot be primitive, so option 4 is false.
:::

::: q written d2 id=gc-28 sec=4 marks=6
Explain type erasure in Java: what the compiler does, why the designers chose it, and three consequences for the programmer, each with its reason.
--- markscheme
- B1 Type checking happens at compile time; then type parameters are replaced by their bounds (`Object` if unbounded) and parameterised types by raw types.
- B1 Casts are inserted where values of type-variable type are used at specific types (and bridge methods where needed); one class exists at run time.
- B1 Reason: migration compatibility with pre-generic code and the existing virtual machine.
- B1 Consequence with reason, e.g. no `new T()`: the run-time type of `T` is unknown.
- B1 Consequence with reason, e.g. no generic array creation: arrays need their run-time element type for store checks.
- B1 Consequence with reason, e.g. no `instanceof List<String>`, overload name clashes, raw types allowing heap pollution caught only at a later cast.
--- model
Generic code is fully type-checked at compile time. The compiler then erases the generic information: each type variable is replaced by its leftmost bound (or `Object`), each parameterised type such as `List<String>` by the raw type `List`, and casts are inserted at the points where a value is used at a specific type; so `String s = box.get()` compiles to a call returning `Object` followed by `checkcast String`. At run time there is a single class for all parameterisations: `new ArrayList<String>().getClass() == new ArrayList<Integer>().getClass()` is true.

The designers chose erasure for migration compatibility: when generics arrived in Java 5, existing libraries and programs using raw collections had to keep working alongside new generic code, without changing the virtual machine.

Consequences: (1) `new T()` is illegal, because at run time there is no information about which class `T` is. (2) `new T[n]` and `new List<String>[n]` are illegal, because arrays record their element type and check every store against it, which is impossible for an erased type. (3) `o instanceof List<String>` is illegal for an arbitrary `o`, because the list object does not know its type argument; only `instanceof List<?>` can be checked. (Also: overloads that differ only in type arguments clash, since they erase to the same signature, and a raw-type alias can add a wrong-typed element, which goes undetected until a later inserted cast throws `ClassCastException`.)
--- explanation
Many answers list consequences without the reasons; each consequence mark needs the "because at run time..." clause.
:::

::: q written d3 id=gc-29 sec=3 marks=6
(a) Explain, with an example, why Java's generic types are invariant. (b) Contrast this with Java arrays. (c) Write the signature of a static method `addAll` that adds every element of one collection to another, as flexibly as possible, and justify each wildcard.
--- markscheme
- B1 Example showing that if `List<Integer>` were a `List<Number>`, adding a `Double` through the `List<Number>` reference would corrupt the integer list.
- B1 Concludes that no subtype relation holds between different parameterisations (invariance), checked at compile time.
- B1 Arrays are covariant: `String[]` is a subtype of `Object[]`.
- B1 Arrays pay with a run-time check on every store (`ArrayStoreException`).
- B1 Signature `static <T> void addAll(Collection<? super T> dst, Collection<? extends T> src)`.
- B1 Justification by PECS: `src` produces elements (read as `T`), `dst` consumes them (accepts `T`).
--- model
(a) Suppose `List<Integer>` were a subtype of `List<Number>`. Then `List<Integer> ints = new ArrayList<>(); List<Number> nums = ints; nums.add(0.5);` would compile, since a `List<Number>` may hold any `Number`, and `ints` would now contain a `Double`, so `Integer i = ints.get(0)` would fail. To prevent this, Java makes generic types invariant: `List<A>` and `List<B>` are unrelated unless `A` and `B` are the same type, and the error is caught at compile time at the assignment.

(b) Arrays are covariant: `Object[] arr = new String[2];` compiles. The equivalent corruption `arr[0] = 1;` also compiles, and Java catches it at run time instead: each array records its element type, and each store is checked, throwing `ArrayStoreException`. Generics trade some flexibility for compile-time safety; arrays trade run-time cost and late errors for flexibility.

(c) `static <T> void addAll(Collection<? super T> dst, Collection<? extends T> src)`. The source only produces elements that we read as `T`, so it may be a collection of any subtype of `T` (`? extends T`); the destination only consumes `T`s, so it may be a collection of any supertype of `T` (`? super T`). This lets us add a `List<Integer>` into a `Set<Number>` or a `List<Object>`, which the signature with plain `Collection<T>` on both would forbid.
--- explanation
The library's own `Collections.addAll` uses `Collection<? super T>` for the destination, which is the same reasoning.
:::

::: q written d3 id=gc-30 sec=5 marks=6
A university system must store, for each of about 20,000 students, the set of modules they take, and must answer: (i) does student $s$ take module $m$? (ii) list a student's modules in alphabetical order; (iii) list all students in order of their identifier. Choose collections (interfaces and classes) for the data, give the declaration, state the cost of each query, and say what the key types must provide.
--- markscheme
- B1 An outer `Map` from student identifier to that student's modules.
- B1 `TreeMap` for the outer map, justified by query (iii) (sorted iteration), or `HashMap` plus sorting with a stated cost.
- B1 Inner `Set` of modules; `TreeSet` justified by query (ii), or `HashSet` with sorting on demand.
- B1 Costs: (i) $O(\log n + \log k)$ with tree structures (expected $O(1)$ with hash structures); (ii) $O(k)$ to iterate a `TreeSet`; (iii) $O(n)$ iteration of the `TreeMap`.
- B1 Declaration using interface types, e.g. `SortedMap<String, SortedSet<String>> modulesOf = new TreeMap<>();`.
- B1 Keys must have consistent `compareTo` (natural order of `String` is fine) or `equals` and `hashCode` for hash structures, and must not be mutated while in the collection.
--- model
Use a map from student identifier to the set of that student's modules:

```java
SortedMap<String, SortedSet<String>> modulesOf = new TreeMap<>();
modulesOf.computeIfAbsent("abc123", k -> new TreeSet<>()).add("Object-Oriented Programming");
```

(i) `modulesOf.getOrDefault(s, Collections.emptySortedSet()).contains(m)` costs $O(\log n)$ for the student lookup ($n \approx 20000$, so about 15 comparisons) plus $O(\log k)$ in the student's $k$ modules. (ii) Iterating the student's `TreeSet` yields modules in alphabetical order in $O(k)$ after the $O(\log n)$ lookup. (iii) Iterating `modulesOf.keySet()` yields students in identifier order in $O(n)$.

A `TreeMap` is chosen over a `HashMap` because query (iii) needs sorted order; with a `HashMap`, (i) would be expected $O(1)$ but (iii) would need an $O(n \log n)$ sort each time. Similarly for the inner sets. Since keys are `String`s, their natural ordering is consistent with `equals`, and strings are immutable, so keys cannot be changed while stored. If identifiers were a custom class, it would need a `compareTo` consistent with `equals` (or a `Comparator`), or `equals` and `hashCode` for hash structures, and should be immutable.
--- explanation
The examiner rewards linking each choice to a specific query. Declaring with `SortedMap` and `SortedSet` documents the ordering requirement in the type.
:::
