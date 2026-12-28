---
id: cam1.object-oriented-programming-java.inheritance-and-polymorphism
title: Inheritance and polymorphism
version: 1
updated: 2026-12-28
minutes: 120
---
# Objectives
- Declare subclasses with `extends`, say exactly what a subclass inherits, and use `super` to call superclass constructors and methods.
- Predict the order in which constructors and field initialisers run in a chain of classes, including the trap of calling an overridable method from a constructor.
- Distinguish an expression's static type from the dynamic type of the object it refers to, and use upcasts, downcasts, `instanceof` and pattern matching safely.
- Explain dynamic dispatch, both as a rule and through the picture of a method table, and apply the rules for legal overriding (`@Override`, covariant returns, visibility, `final`, `static`).
- Resolve any call involving both overloading and overriding by the two-phase rule: the compiler picks the signature from static types, and the run-time system picks the implementation from the receiver's dynamic type.
- Classify polymorphism as subtype, parametric or ad hoc, and compare Java's class hierarchies with OCaml's variant types and polymorphic functions.
- Judge when inheritance is the right design, using the Liskov substitution principle, and when composition is better.

# Prerequisites
- Types, objects and classes in Java: fields, methods, constructors, references.
- Encapsulation and immutability (the previous lesson), especially access modifiers, invariants and why immutable classes are `final`.
- Foundations of Computer Science in OCaml: variant types, pattern matching and polymorphic types such as `'a list -> int`, which this lesson compares with Java.

# Why inheritance and polymorphism matter
Imagine writing a drawing program. You have circles, rectangles and triangles, and you want to keep them all in one list, draw them all, and compute their total area. Without any way of saying "these are all shapes", you would need three separate lists, or one list of a general type and a long `if` chain asking "is this a circle? then do the circle thing". Every new kind of shape would mean editing every such chain in the program.

Object-oriented languages solve this with two linked ideas.

- **Inheritance** lets you define a new class as an extension of an existing one. The subclass gets the superclass's fields and methods for free, adds new ones, and may replace (override) some of the inherited behaviour.
- **Polymorphism** (Greek for "many forms") lets one piece of code work with values of many types. In Java's object-oriented sense, a variable of type `Shape` may refer to a `Circle` or a `Rectangle`, and the call `s.area()` runs the right `area` for whichever object it is. The calling code does not know or care which.

Together they give the most important property of OO design: you can add a new kind of thing (a `Hexagon`) by writing *one new class*, without changing any existing code that works with shapes. Code that is open to extension in this way but closed to modification is the "open-closed principle" from the design-patterns lectures.

Inheritance does two jobs at once, and good designers keep them apart in their heads:

1. **Code reuse**: the subclass reuses the superclass's implementation.
2. **Subtyping**: a subclass object can be used anywhere a superclass object is expected. This is a promise about *behaviour*, not just about code.

Most of the difficulty, and most of the bad designs, come from cases where these two jobs pull in different directions. We will meet the classic examples (a `Square` that extends `Rectangle`, a counting set that extends `HashSet`) and see why.

In the Cambridge Part IA course, the lecture "Inheritance" covers "inheritance, casting, shadowing, overloading, overriding, abstract methods and classes", and the next lecture covers "polymorphism in ML and Java" and multiple inheritance. These are among the most examined topics in Paper 1. The commonest shape of question gives you a few small classes and a `main` method and asks "what does this print, and why?"; to answer it reliably you need the precise two-phase rule in the section on overloading. Interfaces and abstract classes get their own lesson next; here we introduce abstract methods only as far as inheritance needs them.

Pause and predict: class `Dog` extends `Animal` and overrides `speak()`. A variable is declared `Animal a = new Dog("Rex");`. Which `speak()` does `a.speak()` run, and does `a.fetch()` compile if only `Dog` has `fetch()`? Decide now; the next two sections give the answers and the reasons.

# Extending a class
Here is a small hierarchy that we will use throughout.

```java
class Animal {
    protected final String name;
    Animal(String name) { this.name = name; }
    String speak() { return "..."; }
    String describe() { return name + " says " + speak(); }
}

class Dog extends Animal {
    Dog(String name) { super(name); }
    @Override String speak() { return "Woof"; }
    @Override String describe() { return super.describe() + "!"; }
    String fetch() { return name + " fetches"; }
}

class Cat extends Animal {
    Cat(String name) { super(name); }
    @Override String speak() { return "Meow"; }
}
```

`Dog extends Animal` makes `Dog` a **subclass** (or derived class, or child class) of `Animal`, its **superclass** (base class, parent). Java allows exactly one superclass per class: **single inheritance of implementation**. (Multiple inheritance of *types* is possible through interfaces, the subject of the next lesson.) Every class without an `extends` clause implicitly extends `java.lang.Object`, so all classes form one tree with `Object` at the root. That is why every object has `toString`, `equals` and `hashCode`: they are inherited from `Object`.

**What is inherited.** A subclass inherits all the fields and methods of its superclass. Members declared `private` are part of every subclass object (the memory is there), but the subclass's code cannot name them; it must go through the superclass's non-private methods. `protected` members, like `name` here, can be used directly by subclasses. Constructors are **not** inherited: each class declares its own.

**Constructors and `super(...)`.** A subclass object contains a superclass object's worth of state, and that part must be initialised by the superclass's own constructor, which is the only code that knows its invariant. So every constructor begins by calling a superclass constructor, either explicitly with `super(args)` as its first statement, or implicitly: if you write no `super(...)` call, the compiler inserts `super()` with no arguments. If the superclass has no no-argument constructor, that implicit call fails. For example, if `Animal` has only `Animal(String name)` and we write `class Dog extends Animal { Dog() { } }`, the compiler says:

```text
error: constructor Animal in class Animal cannot be applied to given types;
```

**The order of construction.** Constructor calls chain upwards before any body runs, so bodies run from the top of the hierarchy down:

```java
class A0 { A0() { System.out.println("A()"); } }
class B0 extends A0 { B0() { System.out.println("B()"); } }
class C0 extends B0 { C0() { super(); System.out.println("C()"); } }

new C0();   // prints A(), then B(), then C()
```

`C0()` calls `B0()` (explicitly here), which implicitly calls `A0()`, which implicitly calls `Object()`. Then the bodies complete in reverse order of the calls: `A()`, `B()`, `C()`. More precisely, for each class from the top down, Java runs (1) the superclass constructor call, then (2) this class's **field initialisers** (such as `private int size = 5;`) in the order written, then (3) the rest of the constructor body. Keep that three-step order in mind; it explains the trap in the section on overriding.

**`super.method()`.** Inside `Dog`, `super.describe()` calls `Animal`'s version of `describe`, even though `Dog` overrides it. This is how an overriding method can *extend* the inherited behaviour rather than replace it: `Dog.describe()` returns whatever `Animal.describe()` returns, plus `"!"`. A `super` call is never dynamically dispatched; it always goes to the immediate superclass's implementation (or the nearest one above it).

Running the hierarchy on an array:

```java
Animal[] zoo = { new Animal("Generic"), new Dog("Rex"), new Cat("Tom") };
for (Animal a : zoo) System.out.println(a.describe());
```

prints

```text
Generic says ...
Rex says Woof!
Tom says Meow
```

Look closely at the middle line, because it contains the whole lesson in miniature. `Dog.describe()` runs (dispatched on the dynamic type); it calls `super.describe()`, which is `Animal`'s code; that code calls `speak()`, and *that* call is dispatched on the dynamic type again, so it runs `Dog.speak()`, giving `Woof`. Code in the superclass calling an overridable method on `this` gets the subclass's version. That is what makes inheritance powerful, and also what makes it fragile.

Pause and predict: what would `new Cat("Tom").describe()` print if `Cat` did not override `speak()`?

It would print `Tom says ...`, because `Cat` would inherit `Animal.speak()`.

# Static types, dynamic types and casting
Every *expression* in Java has a **static type**, fixed at compile time from the declarations. Every *object* has a **dynamic type** (or run-time type), the class it was created from with `new`, fixed for its whole life. After

```java
Animal a = new Dog("Rex");
```

the static type of `a` is `Animal` and the dynamic type of the object it refers to is `Dog`. These may differ because `Dog` is a **subtype** of `Animal`: every `Dog` is an `Animal`, so a reference to a `Dog` may be stored wherever an `Animal` is expected. This is the **substitution principle** in its type-checking form, and the assignment above is an **upcast** (towards the root of the tree). Upcasts are always safe, so they are implicit.

**The static type decides what you may call.** The compiler checks every method call against the static type, because that is all it knows. `a.speak()` compiles, because `Animal` has `speak()`. `a.fetch()` does not:

```text
error: cannot find symbol
```

even though the object *is* a `Dog` and *has* a `fetch()` method. The compiler cannot know that, in general, because `a` could have been assigned from anywhere. This is the answer to half of the opening prediction.

**The dynamic type decides which code runs.** `a.speak()` runs `Dog.speak()` and returns `"Woof"`. This is the other half, and the next section explains how.

**Downcasts.** To use `Dog`-only methods through `a`, you must assert to the compiler that the object is a `Dog`, with a **cast**: `((Dog) a).fetch()` compiles and returns `"Rex fetches"`. A downcast is checked at run time. If the object is not a `Dog`, the cast throws `ClassCastException`:

```java
Animal c = new Cat("Tom");
Dog d = (Dog) c;   // compiles; throws at run time
```

The message is `class Cat cannot be cast to class Dog (...)`. Notice the division of labour: the compiler accepts the cast because a variable of type `Animal` *might* refer to a `Dog`; it would reject a cast between unrelated classes outright, because that could never succeed: casting a `String` to `Dog` gives `incompatible types: String cannot be converted to Dog`. A cast never changes the object, only the static type through which you view it.

The diagram below shows the set picture of subtyping. The set of `Dog` objects is a subset of the set of `Animal` objects.

::: viz venn | Subtypes as subsets: every Dog object is an Animal object. Shade the region of objects for which the cast `(Dog) a` would throw ClassCastException when `a` has static type Animal, then press Check. Notice that an upcast never leaves the outer circle, so it can never fail.
A: Animal objects
B: Dog objects
subset: B in A
check: A and not B
:::

**`instanceof` and pattern matching.** To avoid the exception, test first. `x instanceof Dog` is `true` when `x` refers to an object whose dynamic type is `Dog` or any subclass of `Dog`, and `false` otherwise, including when `x` is `null`. Since Java 16, a **type pattern** combines the test, the cast and a new variable:

```java
for (Animal x : zoo)
    if (x instanceof Dog d) System.out.println("pattern: " + d.fetch());
```

prints `pattern: Rex fetches` once. For the zoo above, `a instanceof Animal` is `true`, `a instanceof Dog` is `true`, `c instanceof Dog` is `false`, and `null instanceof Animal` is `false`.

A long chain of `instanceof` tests is usually a sign of bad design: it is exactly the "is this a circle?" chain that polymorphism was meant to replace. If each branch does "the same job, done differently for each type", that job should be a method overridden in each subclass. Legitimate uses of `instanceof` include `equals` methods (where the argument has static type `Object`) and code at the boundary of a system that receives values of unknown type.

**Arrays are covariant, and pay for it.** Java treats `String[]` as a subtype of `Object[]`. That allows

```java
Object[] objs = new String[2];
objs[0] = 1;        // compiles; throws ArrayStoreException: java.lang.Integer
```

The compiler sees an `Object[]` and allows storing an `Integer`; the array object knows it is really a `String[]` and refuses at run time with `ArrayStoreException`. Every array store therefore carries a hidden run-time type check. Generic collections avoid this by *not* being covariant (`List<String>` is not a subtype of `List<Object>`), a decision you will meet in the lesson on generics.

# Overriding and dynamic dispatch
A subclass **overrides** an inherited instance method by declaring a method with the **same name and the same parameter types**. `Dog.speak()` overrides `Animal.speak()`. When a method is called on an object, the version that runs is chosen at run time from the object's dynamic type: this is **dynamic dispatch** (also called late binding or dynamic binding). It is the mechanism behind subtype polymorphism.

**The rule.** For a call `e.m(args)` where `m` is an instance method, take the dynamic type $D$ of the object that `e` refers to. Look for an implementation of `m` (with the signature chosen at compile time) in $D$; if there is none, look in $D$'s superclass, and so on up the tree. Run the first one found. Since the compiler already checked that the static type has such a method, the search always succeeds.

**The picture: method tables.** The rule can sound like a slow search, but real implementations do no searching. Each class has a **method table** (the "vtable"): an array of pointers to code, one slot per overridable method. A subclass's table starts as a copy of its superclass's table, with the slots for overridden methods replaced and new slots added at the end. Every object holds a pointer to its class's table. A call `a.speak()` compiles to "follow the object's table pointer, take slot 1, jump there". The slot number is fixed at compile time from the static type, and because `Dog`'s table keeps `speak` in the same slot as `Animal`'s, the same compiled code works for every subclass. Dynamic dispatch costs one or two extra memory reads, not a search.

::: viz svg | Method tables for Animal and Dog. Follow the call `a.speak()` where `a` refers to a Dog: the object's header points to Dog's table, slot 1 (fixed at compile time) holds Dog.speak. Notice that Dog's describe reaches Animal's describe only through super, while slot 0 (toString) is still Object's code, and the new method fetch gets a new slot at the end.
<svg viewBox="0 0 540 250" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" fill="currentColor">
<g fill="none" stroke="currentColor" stroke-width="1.4">
<rect x="10" y="90" width="110" height="60"/>
<rect x="190" y="20" width="150" height="100"/>
<rect x="190" y="140" width="150" height="100"/>
<line x1="120" y1="105" x2="190" y2="160"/>
<line x1="340" y1="160" x2="400" y2="160"/><line x1="340" y1="180" x2="400" y2="180"/>
<line x1="340" y1="200" x2="400" y2="200"/><line x1="340" y1="220" x2="400" y2="220"/>
</g>
<text x="18" y="108">Dog object</text>
<text x="18" y="128">header: class Dog</text>
<text x="18" y="144">name = "Rex"</text>
<text x="198" y="36" font-weight="bold">Animal's table</text>
<text x="198" y="56">0 toString: Object</text>
<text x="198" y="74">1 speak: Animal.speak</text>
<text x="198" y="92">2 describe: Animal.describe</text>
<text x="198" y="156" font-weight="bold">Dog's table</text>
<text x="198" y="176">0 toString: Object</text>
<text x="198" y="194">1 speak: Dog.speak</text>
<text x="198" y="212">2 describe: Dog.describe</text>
<text x="198" y="230">3 fetch: Dog.fetch</text>
<text x="405" y="164">Object code</text>
<text x="405" y="184">"Woof"</text>
<text x="405" y="204">super.describe() + "!"</text>
<text x="405" y="224">name + " fetches"</text>
<polygon points="190,160 180,152 178,162"/>
</svg>
:::

**`@Override`.** Writing `@Override` before a method asks the compiler to check that it really overrides something. Without it, a typo in the name or parameter types silently creates a *new* method, and the superclass's version keeps running. The classic case is writing `public boolean equals(Point o)` instead of `equals(Object o)`; with `@Override` the compiler reports `method does not override or implement a method from a supertype`. Always write it.

**The rules for a legal override.** An overriding method must:

- have the same name and parameter types (otherwise it is an overload, not an override: see the next section);
- have the same return type, or a subtype of it (**covariant return types**). `Animal` may declare `Animal reproduce()` and `Dog` may override it as `Dog reproduce()`; a caller holding a `Dog` then gets a `Dog` back without casting. Running `a.reproduce()` on our dog gives an object whose class is `Dog` and whose description is `Rex junior says Woof!`;
- not reduce visibility. Overriding a `public` method with a package-private one is rejected with `attempting to assign weaker access privileges; was public`. The reason is substitution: code that may call the method on an `Animal` must be able to call it on any `Dog`;
- not throw broader checked exceptions than the method it overrides (for the same reason; details in the lesson on exceptions).

And some methods cannot be overridden at all:

- **`final` methods.** `final String id()` in `Animal` makes an override in `Dog` an error: `overridden method is final`. A `final` class (like `String`) cannot be extended at all: `cannot inherit from final Q`.
- **`private` methods** are not inherited, so a method with the same signature in a subclass is a new, unrelated method.
- **`static` methods** belong to the class, not to objects, so they are not dispatched dynamically. A static method with the same signature in a subclass **hides** the superclass one; which runs depends on the static type (next section).

**Fields are not overridden either.** Only instance methods are dispatched dynamically. Field access is resolved entirely from the static type.

**The constructor trap.** Combine the construction order with dynamic dispatch and you get one of the most examined surprises in Java:

```java
class Base {
    Base() { System.out.println("Base constructor"); init(); }
    void init() { System.out.println("Base.init"); }
}
class Derived extends Base {
    private int size = 5; private String label = "set";
    Derived() { super(); System.out.println("Derived constructor: size=" + size + " label=" + label); }
    @Override void init() { System.out.println("Derived.init: size=" + size + " label=" + label); }
}
new Derived();
```

::: viz steps | Constructing a Derived object. At each step, say which fields of the new object have been given their initial values so far, and predict the next line of output before pressing Next.
**Step 1.** `new Derived()` allocates the object. Every field starts at its default value: `size = 0`, `label = null`. No code has run yet.
--- step
**Step 2.** `Derived()` begins with `super()`, so `Base()` runs first. Its body prints `Base constructor`.
--- step
**Step 3.** `Base()` calls `init()`. The call is dispatched on the object's dynamic type, which is already `Derived`, so `Derived.init` runs. But `Derived`'s field initialisers have **not** run yet (they run after the superclass constructor returns), so it prints `Derived.init: size=0 label=null`.
--- step
**Step 4.** `Base()` returns. Now `Derived`'s field initialisers run: `size = 5`, `label = "set"`.
--- step
**Step 5.** The rest of the `Derived()` body runs and prints `Derived constructor: size=5 label=set`. The object is complete, but `init` saw it half-built. The rule: **never call an overridable method from a constructor**; make such helpers `private` or `final`.
:::

Running the code confirms the three lines `Base constructor`, `Derived.init: size=0 label=null`, `Derived constructor: size=5 label=set`. If `label` had been used as `label.length()`, step 3 would have thrown a `NullPointerException`, from inside a superclass constructor that looks perfectly innocent.

# Overloading, overriding and shadowing
**Overloading** is having several methods with the same name but different parameter lists in the same class (or inherited into it). `max(int, int)` and `max(double, double)` are overloads. Overloading and overriding sound similar but are resolved at completely different times, and confusing them is the commonest source of wrong answers on Paper 1.

**The two-phase rule.** For a call `e.m(a1, ..., an)`:

1. **Compile time: choose the signature.** The compiler looks at the *static type* of `e` and the *static types* of the arguments, finds all methods named `m` that are visible in the static type of `e` and applicable to those argument types, and chooses the **most specific** one. The chosen signature (name plus parameter types) is fixed in the compiled code. Dynamic types play no part.
2. **Run time: choose the implementation.** The run-time system takes the *dynamic type* of the object that `e` refers to, and runs the implementation of *that exact signature* found in that class or the nearest superclass, as in the previous section. The arguments' dynamic types play no part.

In short: **overloading is resolved statically on all the arguments; overriding is resolved dynamically on the receiver only.** Java has *single dispatch*: only the object before the dot is examined at run time.

Here is the standard puzzle:

```java
class Shape0 {
    String who(Shape0 s)  { return "Shape.who(Shape)"; }
    String who(Circle0 c) { return "Shape.who(Circle)"; }
}
class Circle0 extends Shape0 {
    @Override String who(Shape0 s) { return "Circle.who(Shape)"; }
}

Shape0 s = new Circle0(), t = new Circle0();
System.out.println(s.who(t));
System.out.println(s.who((Circle0) t));
```

::: viz steps | Resolving two calls with the two-phase rule. For each call, first decide the signature using only static types, then the implementation using only the receiver's dynamic type. Predict each phase before pressing Next.
**Call 1, phase 1 (compile time).** `s.who(t)`. Static type of `s` is `Shape0`, which has `who(Shape0)` and `who(Circle0)`. The static type of `t` is `Shape0`, so only `who(Shape0)` is applicable. Signature chosen: `who(Shape0)`.
--- step
**Call 1, phase 2 (run time).** The receiver `s` refers to a `Circle0`. Does `Circle0` have an implementation of `who(Shape0)`? Yes, it overrides it. Output: `Circle.who(Shape)`. The fact that `t` is really a `Circle0` was never considered.
--- step
**Call 2, phase 1 (compile time).** `s.who((Circle0) t)`. The cast makes the argument's static type `Circle0`. Both overloads are applicable (a `Circle0` is a `Shape0`), and `who(Circle0)` is more specific. Signature chosen: `who(Circle0)`.
--- step
**Call 2, phase 2 (run time).** The receiver is a `Circle0`. Does `Circle0` implement `who(Circle0)`? No: it overrode only `who(Shape0)`. Search upwards: `Shape0` implements it. Output: `Shape.who(Circle)`. So the cast changed the answer, by changing phase 1, even though the object it was applied to was the same.
:::

Running it prints `Circle.who(Shape)` and then `Shape.who(Circle)`. Note the asymmetry that surprises people in the second call: the receiver is a `Circle0` and the argument is a `Circle0`, yet `Shape0`'s code runs, because the overriding happened on a different signature.

**The `equals` trap.** The most common real bug of this kind:

```java
class P {
    int x; P(int x) { this.x = x; }
    public boolean equals(P o) { return o.x == x; }   // overload, not override!
}
Object o = new P(1);
new P(1).equals(new P(1));          // true
new P(1).equals(o);                 // false
List.of(new P(1)).contains(new P(1)); // false
```

`P` now has *two* methods called `equals`: its own `equals(P)` and the inherited `equals(Object)`. When the argument's static type is `P`, phase 1 picks `equals(P)`. When it is `Object`, it picks `equals(Object)`, which `P` never overrode, so `Object`'s identity comparison runs and says `false`. Collections call `equals(Object)`, so `contains` fails. The correct version overrides `equals(Object)` (with `@Override`, which would have caught this) and `hashCode`; with that fix `contains` returns `true`, in both a `List` and a `HashSet`.

**Field shadowing.** If a subclass declares a field with the same name as a superclass field, the subclass object has *both* fields, and which one an expression means is decided by the static type:

```java
class FA { String name = "A"; String getName() { return name; } static String kind() { return "static A"; } }
class FB extends FA { String name = "B"; @Override String getName() { return name; } static String kind() { return "static B"; } }

FA ab = new FB();
ab.name          // "A": field chosen by static type FA
ab.getName()     // "B": method dispatched on dynamic type FB, which reads FB's field
((FB) ab).name   // "B"
```

Shadowing fields is legal but almost always a mistake; encapsulation (private fields, accessed through methods) prevents the confusion entirely, because only the methods are visible from outside and methods *are* dispatched dynamically.

**Static method hiding.** Static methods are resolved like fields, from the static type of the expression (or the class name). `FA.kind()` is `static A` and `FB.kind()` is `static B`; calling `ab.kind()` through a variable of static type `FA` would also give `static A` (and `javac -Xlint:static` warns that a static method should be qualified by its type name, instead of by an expression). Again, nothing is dispatched.

**Most specific, and widening.** Phase 1 also handles primitive conversions. With `max(int, int)` and `max(double, double)`, the call `max(3, 7)` picks the `int` version (giving `7`), `max(2.5, 1.5)` the `double` one (giving `2.5`), and `max(3, 2.5)` must pick `max(double, double)`, since only that one is applicable after widening `3` to `3.0`; it prints `3.0`. If two overloads are applicable and neither is more specific than the other, the call is rejected as **ambiguous**.

# Kinds of polymorphism: Java and ML
"Polymorphism" covers three quite different mechanisms, and the Cambridge syllabus asks you to compare how ML (OCaml) and Java provide them.

**1. Subtype polymorphism (inclusion polymorphism).** One piece of code works on values of a type and all its subtypes, with behaviour chosen by dynamic dispatch. `for (Animal a : zoo) a.describe()` is the example. This is the kind people usually mean in OO languages. OCaml has a version of it in its object system, but the Foundations course does not use it.

**2. Parametric polymorphism.** One piece of code works *uniformly* for every type, because it never looks inside the values. In OCaml:

```ocaml
# let rec length = function [] -> 0 | _ :: t -> 1 + length t;;
val length : 'a list -> int = <fun>
# length [1; 2; 3];;
- : int = 3
# length ["a"; "b"];;
- : int = 2
```

The type variable `'a` says "any type at all". Java's version is **generics**: `static <T> int length(List<T> xs) { return xs.size(); }` gives `2` for `List.of("a", "b")` and `3` for `List.of(1, 2, 3)`. Parametric polymorphism does the *same* thing for every type; subtype polymorphism does a *different* thing for each subtype. Generics get their own lesson.

**3. Ad hoc polymorphism.** One name, several unrelated implementations, chosen by type at compile time: Java's **overloading** (`max(int, int)` and `max(double, double)`) and its built-in operator overloading of `+` for numbers and strings. OCaml deliberately has no overloading: integer addition is `+` and float addition is `+.`, so that type inference always has a unique answer. This is why you met `+.` in Foundations.

**Variants versus class hierarchies.** The deepest comparison is between OCaml's variant types and Java's subclasses. Here is the same "shapes" program both ways.

```ocaml
# type shape = Circle of float | Rect of float * float;;
type shape = Circle of float | Rect of float * float
# let area = function Circle r -> Float.pi *. r *. r | Rect (w, h) -> w *. h;;
val area : shape -> float = <fun>
# List.fold_left (fun acc s -> acc +. area s) 0.0 [Circle 1.0; Rect (3.0, 4.0); Circle 2.0];;
- : float = 27.7079632679489656
```

```java
abstract class Shape {
    abstract double area();
    String describe() { return getClass().getSimpleName() + " of area " + String.format("%.2f", area()); }
}
class Circle extends Shape { final double r; Circle(double r) { this.r = r; }
    @Override double area() { return Math.PI * r * r; } }
class Rect extends Shape { final double w, h; Rect(double w, double h) { this.w = w; this.h = h; }
    @Override double area() { return w * h; } }
```

Summing the areas of `Circle(1)`, `Rect(3, 4)` and `Circle(2)` gives $\pi + 12 + 4\pi = 5\pi + 12 \approx 27.708$ in both languages. (`Shape` is **abstract**: it declares `area()` without a body, so it cannot be instantiated, and every concrete subclass must implement `area()`. The next lesson treats abstract classes fully.)

The two designs organise the same table, *kinds of shape* against *operations*, in opposite directions:

| | Add a new kind of shape | Add a new operation (say, perimeter) |
|---|---|---|
| OCaml variant | Edit the type and **every** function that matches on it (the compiler's exhaustiveness warnings list them) | Write **one** new function |
| Java hierarchy | Write **one** new subclass | Edit the base class and **every** subclass |

This trade-off is called the **expression problem**. Neither design is better in general: a hierarchy suits a world where new kinds of thing arrive often (plug-ins, GUI widgets), a variant suits a world where the kinds are fixed and new operations arrive often (compilers working over a fixed syntax tree). The Visitor pattern is the OO technique for getting the variant-style trade-off in Java, and modern Java's sealed interfaces with records and pattern-matching `switch` are a direct import of ML-style variants.

Pause and predict: in OCaml, a function that matches on `shape` and forgets `Rect` gets a warning at compile time. What is the Java equivalent safety net when a new subclass forgets to implement `area()`?

Making `area()` abstract: a concrete subclass that does not implement it fails to compile. Both languages can turn "forgot a case" into a compile-time error; they just put the cases in different places.

# Designing with inheritance
Inheritance is the strongest coupling between two classes in Java: the subclass depends on the superclass's implementation details, not only on its interface. Used well, it removes duplication and enables polymorphism; used carelessly, it makes both classes fragile.

**Is-a, and the Liskov substitution principle.** The usual test is "is every `Dog` an `Animal`?". A sharper test, due to Barbara Liskov, is behavioural: **objects of a subtype must be usable wherever objects of the supertype are expected, without the program behaving incorrectly**. That means a subclass must honour the superclass's contract: it may accept *more* inputs (weaker preconditions) and promise *more* (stronger postconditions), but never demand more or promise less, and it must preserve the superclass's invariants.

The classic violation is a square that extends a rectangle:

```java
class Rectangle {
    protected int w, h;
    Rectangle(int w, int h) { this.w = w; this.h = h; }
    void setWidth(int w)  { this.w = w; }
    void setHeight(int h) { this.h = h; }
    int area() { return w * h; }
}
class Square extends Rectangle {
    Square(int s) { super(s, s); }
    @Override void setWidth(int s)  { w = s; h = s; }
    @Override void setHeight(int s) { w = s; h = s; }
}

static int stretchTest(Rectangle r) { r.setWidth(5); r.setHeight(4); return r.area(); }
```

`stretchTest(new Rectangle(1, 1))` returns 20, as anyone reading `Rectangle` would expect. `stretchTest(new Square(1))` returns 16. Mathematically a square *is* a rectangle, but a *mutable* `Square` object cannot honour the `Rectangle` contract "setting the width leaves the height unchanged". The is-a test passed; the substitution test failed. Notice the link with the previous lesson: if both classes were **immutable**, with no setters, `Square` would be a perfectly good subtype, because the contract that breaks would not exist.

**The fragile base class problem.** A subclass that overrides some methods depends on how the superclass's *other* methods use them, which is an implementation detail the superclass never promised. The classic demonstration (from Bloch's *Effective Java*) is a set that counts how many elements have been added:

```java
class CountingSet<E> extends HashSet<E> {
    private int addCount = 0;
    @Override public boolean add(E e) { addCount++; return super.add(e); }
    @Override public boolean addAll(Collection<? extends E> c) { addCount += c.size(); return super.addAll(c); }
    int getAddCount() { return addCount; }
}
```

After `s.addAll(List.of("a", "b", "c"))`, the set has size 3 but `getAddCount()` is **6**. `HashSet`'s inherited `addAll` is implemented by calling `add` for each element, and those calls are dynamically dispatched to `CountingSet.add`, so each element is counted twice. Nothing in `HashSet`'s public specification promised that; a future version of the library could change it and silently "fix" or break the subclass again.

**Composition over inheritance.** The robust alternative is to *have* a set rather than *be* one:

```java
class CountingSet2<E> {
    private final Set<E> inner = new HashSet<>();
    private int addCount = 0;
    boolean add(E e) { addCount++; return inner.add(e); }
    boolean addAll(Collection<? extends E> c) { addCount += c.size(); return inner.addAll(c); }
    int getAddCount() { return addCount; }
}
```

Now `addAll` of three elements gives a count of 3, because `inner.addAll` calls `inner`'s own `add`, not ours. The wrapper depends only on `Set`'s public interface. (With the `Set` interface from the next lesson, the wrapper can also *be* a `Set` without extending `HashSet`: that is the Decorator pattern.) The rule of thumb: **use inheritance when there is a genuine, stable is-a relationship in which the subclass honours the superclass's whole contract, and the superclass was designed for extension; otherwise use composition.**

**Designing a class for extension.** If you do intend a class to be subclassed, then: document which overridable methods call which others ("self-use"); never call overridable methods from constructors; make fields `private` and provide `protected` methods only where subclasses genuinely need a hook; and mark everything that must not change `final`. A useful structure is the **template method**: a `final` method in the superclass fixes the overall algorithm and calls `protected abstract` steps that subclasses fill in. `Shape.describe()` above is a small example: it fixes the format and calls the abstract `area()`.

**If not designed for it, forbid it.** Following Bloch: "design and document for inheritance or else prohibit it". Declaring a class `final` is the prohibition, and it is why `String`, `Integer` and all records are final. The stretch problem of the previous lesson showed what goes wrong when an "immutable" class forgets this.

# How this is assessed
Object-Oriented Programming has two questions in Paper 1 each year (questions 3 and 4 in the papers from 2014 to 2026), and inheritance or polymorphism appears in a part of most of them. The Java practical exercises also require you to design small hierarchies. The question shapes are predictable.

**1. "What does this print, and why?" (3 to 8 marks).** A few classes with overloaded and overridden methods, perhaps a shadowed field, a static method and a constructor that calls a method. Method:

- Write down the static type and dynamic type of every variable.
- For each call, do **phase 1** using only static types: list the applicable overloads in the static type of the receiver, pick the most specific, and write the chosen signature down.
- Then do **phase 2** using only the receiver's dynamic type: find that signature's implementation in the dynamic class or nearest superclass.
- Fields and static methods: use the static type only. `super.m()`: no dispatch.
- Constructors: superclass constructor first, then this class's field initialisers, then the body; and calls made from a constructor are dispatched on the final dynamic type.

The "why" is where most marks are; a correct output with no justification rarely gets full credit.

**2. "Explain" parts (2 to 4 marks).** Define overloading versus overriding; static versus dynamic type; explain dynamic dispatch (the method-table picture is a good answer); explain what `final` does on a method or class; explain the difference between a cast that fails at compile time and one that fails at run time; compare polymorphism in ML and Java. For comparisons, a two-column table with a code fragment on each side is efficient and clear.

**3. Design (5 to 10 marks).** "Design classes for ..., using inheritance where appropriate." Method: identify the is-a relationships and test each with the substitution principle; put shared state and behaviour in the superclass, with `private` fields and `protected` or abstract hooks; make the base class abstract if it should never be instantiated; mention composition where the relationship is has-a; and state why each decision was made.

**4. Critique (3 to 6 marks).** "What is wrong with this hierarchy?" Usual answers: a Liskov violation (the square), a fragile base class dependency (the counting set), an overridable method called from a constructor, an `instanceof` chain that should be dynamic dispatch, or an `equals` overload.

**Connections inside the course.** The "Polymorphism and Multiple Inheritance" lecture continues straight from here into interfaces; "Lifecycle of an Object" revisits constructor chaining; "Java Collections and Object Comparison" depends on overriding `equals` and `hashCode` correctly; and the design-patterns lectures (Decorator, Composite, State, Strategy) are mostly clever uses of subtype polymorphism together with composition.

# Worked examples
::: example d1 | A payroll with super calls
An `Employee` has a private name and salary and a method `pay()` returning the salary. A `Manager` is an employee who also receives a bonus. Write `Manager` so that it reuses `Employee`'s code, then compute the total of `pay()` over a list holding an employee on 30,000, a manager on 50,000 with a bonus of 8,000, and an employee on 25,000.
--- solution
```java
class Employee {
    private final String name; private final int salary;
    Employee(String name, int salary) { this.name = name; this.salary = salary; }
    int pay() { return salary; }
    String name() { return name; }
}
class Manager extends Employee {
    private final int bonus;
    Manager(String name, int salary, int bonus) { super(name, salary); this.bonus = bonus; }
    @Override int pay() { return super.pay() + bonus; }
}

List<Employee> staff = List.of(new Employee("Ann", 30000),
                               new Manager("Bo", 50000, 8000),
                               new Employee("Cy", 25000));
int total = 0;
for (Employee e : staff) total += e.pay();
```

- `super(name, salary)` must be the first statement of `Manager`'s constructor: `Employee` has no no-argument constructor, and only `Employee` may initialise its private fields.
- `Manager.pay()` cannot read `salary` directly (it is private), so it calls `super.pay()`. This also means that if `Employee.pay()` later changes (say, to deduct something), managers get the change automatically.
- In the loop, `e` has static type `Employee`; for the second element its dynamic type is `Manager`, so `Manager.pay()` runs and returns $58{,}000$.

Total: $30{,}000 + 58{,}000 + 25{,}000 = 113{,}000$. Running the code prints `payroll 113000`.

Points the examiner looks for: `super(...)` first; private fields kept private, with `super.pay()` used instead of `protected` fields; `@Override`; and the loop written against the superclass type, so that it works unchanged for any future kind of employee.
:::

::: example d2 | Construction order with an overridden method
Predict, with reasons, the output of `new Bike();`:

```java
class Vehicle {
    protected int wheels = 4;
    Vehicle() { System.out.println("Vehicle: " + describe()); }
    String describe() { return "vehicle with " + wheels + " wheels"; }
}
class Bike extends Vehicle {
    private int gears = 21;
    Bike() { wheels = 2; System.out.println("Bike: " + describe()); }
    @Override String describe() { return "bike with " + wheels + " wheels and " + gears + " gears"; }
}
```
--- solution
Follow the three-step order for each class from the top down: superclass constructor, then field initialisers, then constructor body.

1. `new Bike()` allocates the object with all fields at their defaults: `wheels = 0`, `gears = 0`.
2. `Bike()` starts with an implicit `super()`, so `Vehicle`'s part is built first. `Vehicle`'s field initialiser runs: `wheels = 4`.
3. `Vehicle()`'s body calls `describe()`. The object's dynamic type is `Bike`, so `Bike.describe()` runs. At this moment `wheels` is 4 (just set by `Vehicle`) and `gears` is still 0 (`Bike`'s initialisers have not run). Output: `Vehicle: bike with 4 wheels and 0 gears`.
4. `Vehicle()` returns. `Bike`'s field initialiser runs: `gears = 21`.
5. `Bike()`'s body sets `wheels = 2` and calls `describe()`: `Bike: bike with 2 wheels and 21 gears`.

Running it prints exactly those two lines. The first line is the bug: a superclass constructor observed a half-built subclass object. The fix is to make `describe` `final` or `private` in `Vehicle` if the constructor needs it, or better, not to call it from the constructor at all.

Points the examiner looks for: default values first; superclass field initialisers before the superclass body; dynamic dispatch during construction; subclass initialisers only after the superclass constructor returns.
:::

::: example d2 | A table of overloading and overriding
Given

```java
class X { String f(X o) { return "X.f(X)"; }  String f(Y o) { return "X.f(Y)"; } }
class Y extends X { @Override String f(X o) { return "Y.f(X)"; } }

X xx = new X(); X xy = new Y(); Y yy = new Y();
```

give the result of `xy.f(xy)`, `xy.f(yy)`, `yy.f(xy)`, `xx.f(yy)`, `yy.f(yy)` and `xx.f(xy)`, justifying each with the two-phase rule.
--- solution
First record the types:

| Variable | Static type | Dynamic type |
|---|---|---|
| `xx` | `X` | `X` |
| `xy` | `X` | `Y` |
| `yy` | `Y` | `Y` |

`Y` inherits `f(Y)` from `X` and overrides `f(X)`. So `X`'s table has `f(X) → X.f(X)`, `f(Y) → X.f(Y)`, and `Y`'s has `f(X) → Y.f(X)`, `f(Y) → X.f(Y)`.

| Call | Phase 1: argument's static type, signature | Phase 2: receiver's dynamic type | Result |
|---|---|---|---|
| `xy.f(xy)` | `X`, so `f(X)` | `Y` | `Y.f(X)` |
| `xy.f(yy)` | `Y`, so `f(Y)` (more specific) | `Y`, which inherits it | `X.f(Y)` |
| `yy.f(xy)` | `X`, so `f(X)` | `Y` | `Y.f(X)` |
| `xx.f(yy)` | `Y`, so `f(Y)` | `X` | `X.f(Y)` |
| `yy.f(yy)` | `Y`, so `f(Y)` | `Y`, which inherits it | `X.f(Y)` |
| `xx.f(xy)` | `X`, so `f(X)` | `X` | `X.f(X)` |

Running the code prints `Y.f(X) X.f(Y) Y.f(X) X.f(Y) X.f(Y) X.f(X)`.

The instructive pair is `xy.f(xy)` against `xy.f(yy)`: the receiver and argument objects are both `Y`s in each case, yet the answers differ, because the argument's *static* type chose a different signature at compile time. And `xx.f(xy)` gives `X.f(X)` even though the argument is really a `Y`: arguments are never dispatched on.

Points the examiner looks for: the type table first; both phases named for every call; the observation that `Y.f(Y)` does not exist, so `f(Y)` always runs `X`'s code.
:::

::: example d3 | Replacing a type switch with polymorphism, and the expression problem
A program represents shapes with one class `Fig` holding an `int kind` (0 for circle, 1 for rectangle) and fields `r`, `w`, `h`, and computes area with `if (kind == 0) ... else if (kind == 1) ...`. Redesign it with inheritance, compute the total area of a circle of radius 1, a 3 by 4 rectangle and a circle of radius 2, and compare your design with the OCaml version. Which change is easy in each design: adding a triangle, or adding a perimeter operation?
--- solution
The type code is a hand-made dynamic type, and the `if` chain is hand-made dynamic dispatch. Replace both with the real thing: an abstract superclass with one subclass per kind, each holding only the fields it needs.

```java
abstract class Shape {
    abstract double area();
    String describe() { return getClass().getSimpleName() + " of area " + String.format("%.2f", area()); }
}
class Circle extends Shape { final double r; Circle(double r) { this.r = r; }
    @Override double area() { return Math.PI * r * r; } }
class Rect extends Shape { final double w, h; Rect(double w, double h) { this.w = w; this.h = h; }
    @Override double area() { return w * h; } }

Shape[] shapes = { new Circle(1), new Rect(3, 4), new Circle(2) };
double total = 0;
for (Shape s : shapes) total += s.area();
```

Output of `describe()` for each: `Circle of area 3.14`, `Rect of area 12.00`, `Circle of area 12.57`. The total is $\pi \cdot 1^2 + 3 \cdot 4 + \pi \cdot 2^2 = 5\pi + 12 \approx 27.7080$, and the code prints `total 27.7080`. The OCaml fold in the teaching section gives `27.7079632679489656`, the same value.

Improvements over the type-code design: no impossible states (a circle can no longer have a stray `w`); no forgotten branch (an abstract `area()` must be implemented by every concrete subclass, or it does not compile); each shape's fields can be `final` and validated in its own constructor.

**The trade-off.**

- *Add a triangle.* Java: write one new class `Triangle extends Shape` with its own `area()`; no existing code changes, and the loop handles triangles at once. OCaml: add `Triangle of float * float * float` to the type, then fix every `match` on `shape` (the compiler warns about each non-exhaustive one).
- *Add perimeter.* Java: add `abstract double perimeter()` to `Shape` and implement it in **every** subclass. OCaml: write **one** new function `perimeter` with one case per constructor.

This is the expression problem: hierarchies make new kinds cheap and new operations expensive; variants the reverse. Choose by which kind of change you expect more often.

Points the examiner looks for: the type code recognised as a design smell; abstract method rather than a default that returns 0; the total computed correctly; a clear two-by-two comparison with ML.
:::

::: stretch | Double dispatch for collisions
In a game, an `Asteroid` hitting a `Ship` destroys the ship, two asteroids merge, and two ships dock. Collisions are detected between two references of static type `Thing`. (a) A colleague writes two static overloads, `collide(Thing, Thing)` returning `"unknown"` and `collide(Asteroid, Ship)` returning `"ship destroyed by asteroid"`, and calls `collide(t1, t2)` with `Thing t1 = new Asteroid(), t2 = new Ship();`. What is printed, and why? (b) Design a solution, using only overriding, in which the behaviour depends on the dynamic types of *both* objects, and trace `t1.collideWith(t2)`.
--- solution
**(a)** It prints `unknown`. Overloads are chosen in phase 1 from the arguments' static types, which are both `Thing`, so only `collide(Thing, Thing)` is applicable; the dynamic types are never consulted. (`collide(new Asteroid(), new Ship())`, with static types `Asteroid` and `Ship`, would print `ship destroyed by asteroid`, but collision code never has those static types.) Java dispatches dynamically on the receiver only: single dispatch.

**(b)** Use **two** dynamic dispatches in a row, one on each object. The first call discovers the receiver's type; that object then calls back a method on the other object whose *name* records the first type:

```java
abstract class Thing {
    abstract String collideWith(Thing other);
    abstract String hitByAsteroid(Asteroid a);
    abstract String hitByShip(Ship s);
}
class Asteroid extends Thing {
    String collideWith(Thing other) { return other.hitByAsteroid(this); }
    String hitByAsteroid(Asteroid a) { return "asteroids merge"; }
    String hitByShip(Ship s) { return "ship destroyed by asteroid"; }
}
class Ship extends Thing {
    String collideWith(Thing other) { return other.hitByShip(this); }
    String hitByAsteroid(Asteroid a) { return "ship destroyed by asteroid"; }
    String hitByShip(Ship s) { return "ships dock"; }
}
```

Trace of `t1.collideWith(t2)`: phase 1 picks `collideWith(Thing)`; phase 2 dispatches on `t1`'s dynamic type, `Asteroid`, so `Asteroid.collideWith` runs. Inside it, `this` has static type `Asteroid`, and it calls `other.hitByAsteroid(this)`. That call dispatches on `other`'s dynamic type, `Ship`, so `Ship.hitByAsteroid` runs: `ship destroyed by asteroid`. The first dispatch fixed "the first object is an asteroid" in the method name; the second fixed "the second is a ship" by choosing the class.

Running all four combinations gives `ship destroyed by asteroid`, `ships dock`, `asteroids merge` and `ship destroyed by asteroid` (for `t2.collideWith(t1)`), so the result is symmetric as required.

The cost: with $n$ kinds of thing you need $n$ `hitBy...` methods in every class, $n^2$ in all, and adding a new kind means editing every existing class (the expression problem again). This technique is **double dispatch**, the mechanism behind the Visitor pattern. Languages with **multiple dispatch** (such as Common Lisp's CLOS or Julia) choose the implementation from all the arguments' dynamic types directly; in OCaml you would simply match on the pair, `match (a, b) with (Asteroid, Ship) | (Ship, Asteroid) -> ...`.
:::

# Common mistakes
- Thinking the dynamic type decides which methods you may *call*. The compiler checks calls against the static type; `a.fetch()` fails to compile for `Animal a`, whatever `a` refers to.
- Thinking a cast converts an object. It only changes the static type; a wrong downcast throws `ClassCastException` at run time.
- Confusing overloading with overriding. A method with different parameter types is an overload, chosen at compile time; only the same signature overrides.
- Expecting arguments to be dispatched dynamically. Java is single dispatch: only the receiver's dynamic type matters at run time.
- Writing `equals(MyClass o)` instead of `equals(Object o)`. It overloads, so collections never call it. Use `@Override` to catch this.
- Expecting fields or static methods to behave polymorphically. Both are chosen by the static type.
- Calling an overridable method from a constructor. The subclass's version runs before the subclass's fields are initialised.
- Forgetting that a subclass constructor must call a superclass constructor first, and that the implicit `super()` needs a no-argument constructor.
- Reducing the visibility of an overriding method, or trying to override a `final` or `private` method.
- Treating "is-a in real life" as enough for inheritance. Test with the Liskov substitution principle: `Square extends Rectangle` fails it when the classes are mutable.
- Extending a library class to change one method, without knowing how its other methods use it (the counting set). Prefer composition.
- Using chains of `instanceof` where an overridden method would do.

# Exam technique
- For every output question, build the two-column table of static and dynamic types first, then apply the two phases to each call in writing. The working is where the marks are.
- When a constructor calls a method, write down the field values at that moment, including the defaults `0`, `false` and `null` for fields whose initialisers have not run.
- If an answer involves overloads, write out the candidate signatures and say which is most specific; if none is, say the call is ambiguous and does not compile.
- When asked to "explain dynamic dispatch", give the rule (dynamic type of the receiver, search upwards for the chosen signature) and the method-table picture (slot fixed at compile time, table chosen by the object).
- For "compare polymorphism in ML and Java", name all three kinds (subtype, parametric, ad hoc), give a one-line example of each in each language, and mention variants against hierarchies (the expression problem).
- In design questions, justify each `extends` with the substitution principle and each `final` with "not designed for extension"; mention composition for has-a relationships.
- Use the precise vocabulary: override, overload, hide (static methods), shadow (fields), static type, dynamic type, upcast, downcast, dynamic dispatch.

# Board notes
- University of Cambridge, Computer Science Tripos Part IA, Object-Oriented Programming (Michaelmas, 12 lectures, Dr R. Harle). The 2024 to 25 course page lists the lecture "Inheritance" (inheritance, casting, shadowing, overloading, overriding, abstract methods and classes) and "Polymorphism and Multiple Inheritance" (polymorphism in ML and Java, multiple inheritance, Java interfaces). This lesson covers the first fully and the polymorphism part of the second; interfaces and multiple inheritance follow in the next lesson.
- Examined in Paper 1 (two OOP questions a year; past papers 2014 to 2026 on the department's site) and in the Java practical exercises.
- Free reading: D. J. Eck, *Introduction to Programming Using Java* (Javanotes 9), Section 5.5 "Inheritance, Polymorphism, and Abstract Classes". Exact rules: Java Language Specification, §8.4.8 (inheritance, overriding and hiding) and §15.12 (method invocation, including choosing the most specific method).
- Type patterns in `instanceof` (`x instanceof Dog d`) are standard from Java 16; older past papers use an explicit cast after the test. Code here was run on OpenJDK 21 and OCaml 4.14.1.
- OCR A-level Computer Science (H446) expects inheritance and polymorphism at the level of "a subclass inherits from a superclass and can override methods". Cambridge goes much further: static against dynamic types, the two-phase resolution of overloads and overrides, construction order, substitutability and the comparison with ML.

# Connections
- Encapsulation and immutability (previous lesson): `protected` access, why immutable classes are `final`, and how a subclass can break a class's guarantees.
- Interfaces and abstract classes (next): abstract methods, interfaces as pure types, and multiple inheritance of type.
- Generics and collections: parametric polymorphism in Java, and why `List<String>` is not a subtype of `List<Object>` although `String[]` is a subtype of `Object[]`.
- Design patterns: Template Method, Decorator (composition plus subtyping), Composite, Strategy, State and Visitor (double dispatch) all build on dynamic dispatch.
- Foundations of Computer Science: OCaml's polymorphic types (`'a list -> int`) are parametric polymorphism; its variant types organise cases the opposite way to class hierarchies.
- Compiler Construction (Part IB): how method tables and dynamic dispatch are implemented.
- Semantics of Programming Languages and Concepts in Programming Languages (Part IB): subtyping rules, covariance and contravariance, and multiple dispatch.

# Summary
- `class B extends A` makes `B` inherit `A`'s fields and methods (private ones exist but are inaccessible) and become a subtype of `A`. Java has single inheritance of classes, rooted at `Object`.
- Every constructor first calls a superclass constructor (implicitly `super()` if not written); then field initialisers run; then the body. Bodies therefore complete from the top of the hierarchy down.
- Static type (of the expression, known at compile time) decides what may be called; dynamic type (of the object) decides which implementation runs. Upcasts are implicit and safe; downcasts are checked at run time; `instanceof` and type patterns test first.
- Overriding needs the same signature, a covariant or equal return type, no weaker visibility, and a non-final, non-private, non-static method. `@Override` makes the compiler check. Dynamic dispatch works through per-class method tables.
- Two-phase rule: compile time picks the most specific signature from all static types; run time picks the implementation from the receiver's dynamic type only. Fields and static methods use static types throughout.
- Polymorphism comes in three kinds: subtype (dispatch), parametric (OCaml `'a`, Java generics) and ad hoc (overloading, absent from OCaml). Hierarchies and variants trade off adding kinds against adding operations.
- Use inheritance for genuine substitutable is-a relationships with base classes designed for extension; otherwise prefer composition, and make classes `final` when they are not designed to be extended.

# Sources
- University of Cambridge Department of Computer Science and Technology, Object-Oriented Programming course page and syllabus, 2024 to 25 (lectures "Inheritance" and "Polymorphism and Multiple Inheritance"): https://www.cl.cam.ac.uk/teaching/2425/OOProg/
- Computer Laboratory past exam papers for Object-Oriented Programming, Paper 1 Questions 3 and 4, 2014 to 2026: https://www.cl.cam.ac.uk/teaching/exams/pastpapers/t-Object-OrientedProgramming.html
- D. J. Eck, *Introduction to Programming Using Java*, Javanotes 9, Section 5.5 "Inheritance, Polymorphism, and Abstract Classes" (free online): https://math.hws.edu/javanotes-swing/c5/s5.html
- J. Gosling et al., *The Java Language Specification, Java SE 21 Edition*, Chapter 8 (§8.4.8 Inheritance, Overriding, and Hiding; §8.8.7 constructor bodies and explicit constructor invocations): https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html
- J. Bloch, *Effective Java* (3rd edition), Item 18 "Favor composition over inheritance" (the counting-set example) and Item 19 "Design and document for inheritance or else prohibit it". Not free; cited for these two examples.
- M. Clarkson et al., *OCaml Programming: Correct + Efficient + Beautiful* (Cornell CS 3110), Chapter 3 on variants and parametric polymorphism, for the ML side of the comparison: https://cs3110.github.io/textbook/cover.html
- All Java code in this lesson was compiled and run with OpenJDK 21 and the OCaml snippets in the OCaml 4.14.1 toplevel; every output, error message and count quoted comes from those runs.

# Retrieval
Q: What does a subclass inherit from its superclass?
A: All fields and methods (private ones exist in the object but cannot be named in the subclass); not constructors.

Q: In what order do constructor bodies run for `new C()` where `C extends B extends A`?
A: A's, then B's, then C's: each constructor first calls its superclass constructor, then runs its field initialisers, then its body.

Q: What decides which methods a call may name, and what decides which code runs?
A: The static type of the receiver expression decides what may be called; the dynamic type of the object decides which implementation runs.

Q: What happens when a downcast is wrong?
A: It compiles (if the types are related) but throws `ClassCastException` at run time.

Q: State the two-phase rule for method calls.
A: Compile time: choose the most specific applicable signature from the static types of receiver and arguments. Run time: run that signature's implementation from the receiver's dynamic class or nearest superclass.

Q: Why does `equals(Point o)` not work with collections?
A: It overloads rather than overrides `equals(Object)`; collections call `equals(Object)`, which still uses identity.

Q: Are fields and static methods dispatched dynamically?
A: No. Both are chosen by the static type; fields are shadowed and static methods hidden, not overridden.

Q: What does a superclass constructor see if it calls a method overridden in the subclass?
A: The subclass's method runs, but the subclass's fields still hold their default values (0, false, null).

Q: Name the three kinds of polymorphism with a Java example of each.
A: Subtype (overridden `area()` on a `Shape`), parametric (generic `<T> int length(List<T>)`), ad hoc (overloaded `max(int,int)` and `max(double,double)`).

Q: State the Liskov substitution principle.
A: Objects of a subtype must be usable wherever objects of the supertype are expected without making the program incorrect.

Q: What is the expression problem?
A: Class hierarchies make adding kinds easy and adding operations hard; variant types make adding operations easy and adding kinds hard.

Q: Why does the counting set that extends `HashSet` report 6 after adding 3 elements with `addAll`?
A: `HashSet.addAll` calls `add` for each element, which dispatches to the overriding `add`, so each element is counted twice.

# Questions
::: q mcq d1 id=inh-01 sec=1
Inheritance in Java does two jobs at once. Which pair?
- [ ] Encapsulation and garbage collection.
- [x] Reuse of the superclass's implementation, and subtyping (a subclass object can be used where a superclass object is expected).
- [ ] Overloading and generics.
- [ ] Making fields private and methods public.
--- explanation
`extends` gives the subclass the superclass's code and makes it a subtype. Keeping the two apart matters because a class can reuse code without honouring the contract (the counting set), or honour a contract without needing the code. The other options are unrelated features.
:::

::: q mcq d1 id=inh-02 sec=2 kind=detail
`class P { P() { System.out.print("P"); } }`, `class Q extends P { Q() { System.out.print("Q"); } }`, `class R extends Q { R() { System.out.print("R"); } }`. What does `new R();` print?
- [ ] `R`
- [ ] `RQP`
- [x] `PQR`
- [ ] `QR`
--- explanation
Each constructor implicitly calls `super()` first, so the calls go R to Q to P (to `Object`), and the bodies complete in the reverse order: P, Q, R. `RQP` mixes up the order of calls with the order of bodies; the constructors are not skipped.
:::

::: q mcq d2 id=inh-03 sec=2 kind=detail
`Animal` has one constructor, `Animal(String name)`. A student writes `class Dog extends Animal { Dog() { System.out.println("woof"); } }`. What happens?
- [ ] It compiles; `name` is left as `null`.
- [ ] It compiles, but throws at run time when a `Dog` is created.
- [x] Compile error: the implicit `super()` call has no matching no-argument constructor in `Animal`.
- [ ] It compiles, because constructors are inherited, so `Dog` gets `Dog(String)` automatically.
--- explanation
If a constructor does not start with `super(...)` or `this(...)`, the compiler inserts `super()`, which needs `Animal()`. The error is `constructor Animal in class Animal cannot be applied to given types`. Constructors are never inherited.
:::

::: q mcq d2 id=inh-04 sec=2
`Employee` has `private int salary;`. Which statement about a subclass `Manager` is true?
- [ ] `Manager` objects do not contain a `salary` field.
- [x] `Manager` objects contain the `salary` field, but `Manager`'s code cannot name it; it must use `Employee`'s non-private methods such as `pay()` or `super.pay()`.
- [ ] `Manager`'s code can read `salary` but not write it.
- [ ] `Manager` can access `salary` if it is in the same package.
--- explanation
Private members are part of every subclass object (the superclass's methods use them) but are visible only inside `Employee`. Package membership does not matter for `private`; it would for package-private or `protected`.
:::

::: q mcq d1 id=inh-05 sec=3
Given `Animal a = new Dog("Rex");` where only `Dog` declares `fetch()`, what happens with `a.fetch();`?
- [ ] It runs `Dog.fetch()`, because the object is a `Dog`.
- [x] Compile error `cannot find symbol`: calls are checked against the static type `Animal`.
- [ ] It throws `ClassCastException` at run time.
- [ ] It returns `null`.
--- explanation
The compiler knows only the static type. To call `fetch`, write `((Dog) a).fetch()` (checked at run time) or `if (a instanceof Dog d) d.fetch();`. Nothing is run, because the program does not compile.
:::

::: q mcq d2 id=inh-06 sec=3 kind=detail
`Animal c = new Cat("Tom"); Dog d = (Dog) c;` with `Cat` and `Dog` both subclasses of `Animal`. What happens?
- [ ] Compile error: a `Cat` can never be a `Dog`.
- [x] It compiles, and throws `ClassCastException` when the cast runs.
- [ ] It compiles and runs, and `d` refers to a `Dog` copy of the cat.
- [ ] It compiles and `d` is `null`.
--- explanation
The compiler sees a cast from `Animal` to `Dog`, which might succeed, so it allows it. At run time the object is a `Cat`, so the check fails. A cast never converts or copies an object. A compile error arises only for unrelated types, such as `String` to `Dog`.
:::

::: q mcq d1 id=inh-07 sec=3 kind=detail
What is the value of `null instanceof Animal`?
- [ ] `true`, because `null` can be assigned to any reference type.
- [x] `false`.
- [ ] It throws `NullPointerException`.
- [ ] It does not compile.
--- explanation
`instanceof` is `false` for `null`, which is why `x instanceof T` is a safe guard before a cast. Assignability of `null` is a different question; there is no exception, and the expression compiles.
:::

::: q mcq d2 id=inh-08 sec=3 kind=detail
What happens when this runs: `Object[] objs = new String[2]; objs[0] = 1;`?
- [ ] Compile error, because `1` is not a `String`.
- [ ] It runs, and `objs[0]` holds an `Integer` inside a string array.
- [x] It compiles, and throws `ArrayStoreException` at run time.
- [ ] It throws `ClassCastException`.
--- explanation
Arrays are covariant (`String[]` is a subtype of `Object[]`), so the compiler allows the store, and the array checks the element's type at run time: `ArrayStoreException: java.lang.Integer`. The exception is not a `ClassCastException`.
:::

::: q mcq d2 id=inh-09 sec=4
With the lesson's classes, where `Dog.describe()` returns `super.describe() + "!"` and `Animal.describe()` returns `name + " says " + speak()`, what does `new Dog("Rex").describe()` return?
- [ ] `Rex says ...!`
- [x] `Rex says Woof!`
- [ ] `Rex says Woof`
- [ ] `Rex says ...`
--- explanation
`super.describe()` runs `Animal`'s code, but its call to `speak()` is dispatched on the dynamic type `Dog`, so it gets `Woof`; then `Dog.describe` appends `!`. The first option wrongly assumes `super` also changes later dispatch.
:::

::: q mcq d2 id=inh-10 sec=4 kind=detail
`Animal` declares `public String speak()`. `Dog` declares `String speak()` (no modifier). What happens?
- [ ] It compiles; `Dog`'s version is package-private.
- [x] Compile error: an override may not have weaker access than the method it overrides.
- [ ] It compiles, but `Dog.speak()` is treated as an overload.
- [ ] It compiles and calls through an `Animal` reference run `Animal.speak()`.
--- explanation
The error is `attempting to assign weaker access privileges; was public`. Substitution demands it: any code allowed to call `speak()` on an `Animal` must be allowed to call it on a `Dog`. Same signature means it is an override, not an overload.
:::

::: q mcq d3 id=inh-11 sec=4 kind=detail
`Base()` calls `init()`, which `Derived` overrides to print its field `label`, declared as `private String label = "set";`. What does `new Derived()` print from `init`?
- [ ] `set`
- [x] `null`
- [ ] Nothing, because `Base.init` runs during `Base`'s constructor.
- [ ] Compile error: constructors may not call overridable methods.
--- explanation
The call dispatches on the dynamic type, already `Derived`, but `Derived`'s field initialisers run only after `Base()` returns, so `label` still has its default `null`. Java allows the call (it is legal but dangerous), so there is no compile error.
:::

::: q numeric d2 id=inh-12 sec=4 answer=124000 tol=0
Using the worked example's `Employee` and `Manager` (a manager's `pay()` is `super.pay()` plus the bonus), what is the total `pay()` of an employee on 28,000, a manager on 40,000 with a bonus of 6,000, and a manager on 45,000 with a bonus of 5,000?
--- explanation
$28{,}000 + (40{,}000 + 6{,}000) + (45{,}000 + 5{,}000) = 124{,}000$. Each manager's `pay()` is chosen by dynamic dispatch, even though the loop variable has static type `Employee`. Running the code gives 124000.
:::

::: q mcq d2 id=inh-13 sec=5
In the lesson's puzzle, `Shape0` has `who(Shape0)` and `who(Circle0)`, and `Circle0` overrides only `who(Shape0)`. With `Shape0 s = new Circle0(); Circle0 c = new Circle0();`, what does `s.who(c)` return?
- [ ] `Circle.who(Shape)`
- [x] `Shape.who(Circle)`
- [ ] `Circle.who(Circle)`
- [ ] It is ambiguous and does not compile.
--- explanation
Phase 1: the argument's static type is `Circle0`, so `who(Circle0)` is the most specific. Phase 2: the receiver is a `Circle0`, which does not implement `who(Circle0)`, so `Shape0`'s runs. `Circle.who(Circle)` does not exist, and the call is not ambiguous because `who(Circle0)` is more specific than `who(Shape0)`.
:::

::: q mcq d2 id=inh-14 sec=5
With the worked example's `X` (methods `f(X)` and `f(Y)`) and `Y extends X` (overriding only `f(X)`), and `X xx = new X(); X xy = new Y();`, what does `xx.f(xy)` return?
- [x] `X.f(X)`
- [ ] `X.f(Y)`
- [ ] `Y.f(X)`
- [ ] `Y.f(Y)`
--- explanation
The argument's static type is `X`, so phase 1 picks `f(X)`; the receiver's dynamic type is `X`, so `X.f(X)` runs. The argument really being a `Y` is irrelevant: Java never dispatches on arguments. `Y.f(Y)` does not exist.
:::

::: q mcq d2 id=inh-15 sec=5 kind=detail
A class `P` declares `public boolean equals(P o)` comparing fields, and no other `equals`. Which is true?
- [ ] `List.of(new P(1)).contains(new P(1))` is `true`.
- [x] `List.of(new P(1)).contains(new P(1))` is `false`, because `contains` calls `equals(Object)`, which `P` did not override.
- [ ] The class does not compile without `@Override`.
- [ ] `new P(1).equals((Object) new P(1))` is `true`.
--- explanation
`equals(P)` is an overload. Collections and any call with an argument of static type `Object` use the inherited `Object.equals`, which compares identity. `@Override` is optional, but if it were written here it would cause a compile error, which is exactly why it is recommended.
:::

::: q mcq d2 id=inh-16 sec=5 kind=detail
`class FA { String name = "A"; String getName() { return name; } }` and `class FB extends FA { String name = "B"; @Override String getName() { return name; } }`. With `FA ab = new FB();`, what are `ab.name` and `ab.getName()`?
- [ ] `B` and `B`
- [x] `A` and `B`
- [ ] `A` and `A`
- [ ] `B` and `A`
--- explanation
Field access uses the static type `FA`, giving `A`. The method call is dispatched on the dynamic type `FB`, and `FB.getName` reads `FB`'s own field, giving `B`. The object has both fields: `FB.name` shadows `FA.name`.
:::

::: q mcq d2 id=inh-17 sec=5 kind=detail
`FA` and `FB extends FA` each declare `static String kind()`, returning `"static A"` and `"static B"`. With `FA ab = new FB();`, what does `ab.kind()` return?
- [x] `"static A"`, because static methods are chosen by the static type (FB's version hides FA's but does not override it).
- [ ] `"static B"`, by dynamic dispatch.
- [ ] Compile error: static methods cannot be called through a variable.
- [ ] It throws, because `ab` is not a class.
--- explanation
Static methods are not dispatched dynamically. Calling one through a variable is legal (`javac -Xlint:static` warns about it), and the variable's static type decides. Running it prints `static A`.
:::

::: q mcq d2 id=inh-18 sec=5
Why is `@Override` recommended on every overriding method?
- [ ] It makes dynamic dispatch faster.
- [ ] Without it, the method is treated as static.
- [x] The compiler then checks that the method really overrides a supertype method, catching typos and wrong parameter types that would otherwise silently create an overload.
- [ ] It prevents subclasses from overriding the method again.
--- explanation
`@Override` is a compile-time check only; it changes neither speed nor dispatch. Preventing further overriding is what `final` does.
:::

::: q mcq d2 id=inh-19 sec=6
Which matching of examples to kinds of polymorphism is correct?
- [x] OCaml `length : 'a list -> int` is parametric; Java overloads of `max` are ad hoc; overridden `area()` on a `Shape` is subtype polymorphism.
- [ ] OCaml `length` is ad hoc; overloads of `max` are parametric; overridden `area()` is subtype.
- [ ] All three are subtype polymorphism.
- [ ] OCaml `length` is subtype; overloads of `max` are ad hoc; overridden `area()` is parametric.
--- explanation
Parametric code works uniformly for every type (`'a`, generics). Ad hoc polymorphism is one name with separate implementations chosen by type at compile time (overloading). Subtype polymorphism chooses behaviour by the dynamic type of an object of a subtype.
:::

::: q mcq d2 id=inh-20 sec=6
A shape library must gain a new operation, `perimeter`. Which design needs fewer existing definitions edited?
- [ ] The Java class hierarchy: add one new class.
- [x] The OCaml variant type: write one new function with a case per constructor, while Java needs an abstract method in the base class and an implementation in every subclass.
- [ ] Both need exactly one edit.
- [ ] Neither can support a new operation.
--- explanation
This is the expression problem: variants make new operations cheap, hierarchies make new kinds cheap. Adding a new *kind* of shape would reverse the answer. A new class adds a kind, not an operation.
:::

::: q mcq d2 id=inh-21 sec=5 kind=detail
With only `static int max(int a, int b)` and `static double max(double a, double b)` declared, what does `System.out.println(max(3, 2.5));` print?
- [ ] `3`
- [x] `3.0`
- [ ] `2.5`
- [ ] Compile error: ambiguous call.
--- explanation
Only `max(double, double)` is applicable, since `2.5` cannot become an `int`; `3` is widened to `3.0`, and the larger value is printed as a `double`. The call is not ambiguous because only one overload applies. Running it prints `3.0`.
:::

::: q numeric d2 id=inh-22 sec=7 answer=16 tol=0
With the lesson's `Rectangle` and `Square` (whose setters set both sides), what does `stretchTest(new Square(1))` return, where `stretchTest` calls `setWidth(5)`, then `setHeight(4)`, then returns `area()`?
--- explanation
`setWidth(5)` makes the square 5 by 5; `setHeight(4)` makes it 4 by 4; the area is 16. A real `Rectangle` would give 20, so `Square` breaks the contract that code written for `Rectangle` relies on: a Liskov violation.
:::

::: q mcq d2 id=inh-23 sec=7
Which statement is the Liskov substitution principle?
- [ ] A subclass must override every method of its superclass.
- [ ] A class may have at most one superclass.
- [x] Objects of a subtype must be usable wherever objects of the supertype are expected, without making the program incorrect.
- [ ] Subclasses should be declared `final`.
--- explanation
It is a behavioural condition: honour the supertype's contract (preconditions no stronger, postconditions no weaker, invariants preserved). Single inheritance is a Java language rule, not the principle, and overriding everything or making subclasses `final` is not required.
:::

::: q mcq d3 id=inh-24 sec=7
A `CountingSet` extends `HashSet`, overriding `add` to increment a counter and `addAll` to add `c.size()` to it before calling `super.addAll(c)`. After `addAll(List.of("a", "b", "c"))` on a new set, what are `size()` and the counter, and why?
- [ ] 3 and 3, because each element is counted once in `addAll`.
- [x] 3 and 6, because `HashSet`'s inherited `addAll` calls `add` for each element, which dispatches to the overriding `add` and counts again.
- [ ] 6 and 6, because each element is added twice.
- [ ] 3 and 0, because `super.addAll` bypasses the subclass.
--- explanation
The set holds three elements, but `HashSet.addAll`'s self-use of `add` is dynamically dispatched to the subclass. This is the fragile base class problem; the composition version gives 3. Running both confirms 6 and 3.
:::

::: q mcq d2 id=inh-25 sec=8
In a "what does this print" question with overloaded and overridden methods, what is the best first step?
- [ ] Run each call on the dynamic types of all the objects involved.
- [x] Write down the static and dynamic type of every variable, then for each call pick the signature from static types before choosing the implementation from the receiver's dynamic type.
- [ ] Assume the most recently declared method runs.
- [ ] Look only at the subclass's methods.
--- explanation
The two-phase rule, applied in writing, gets both the answer and the explanation marks. Dispatching on all dynamic types is multiple dispatch, which Java does not do.
:::

::: q written d2 id=inh-26 sec=4 marks=5
Explain dynamic dispatch in Java, both as a rule and in terms of how it is implemented, and use your explanation to justify the output of `a.speak()` and `a.toString().startsWith("Dog@")` when `Animal a = new Dog("Rex")`, where `Dog` overrides `speak()` but neither class overrides `toString()`.
--- markscheme
- B1 Rule: for an instance method call, the implementation is chosen at run time from the dynamic type of the receiver, searching up the superclass chain for the signature chosen at compile time.
- B1 States that the signature is fixed at compile time from the static types.
- B1 Implementation: each class has a method table with one slot per overridable method; subclass tables copy the superclass's, replacing overridden slots; objects point to their class's table; a call indexes a fixed slot.
- B1 `a.speak()` gives `"Woof"`: the object's table is `Dog`'s, whose `speak` slot holds `Dog.speak`.
- B1 `toString()` is inherited from `Object` in both tables, so `Object.toString` runs and returns the class name `Dog` followed by `@` and a hash, so the result is `true`.
--- model
For a call `e.m(args)` on an instance method, the compiler first fixes the signature of `m` using the static types. At run time, the Java virtual machine takes the dynamic type of the object `e` refers to and runs the implementation of that signature found in that class, or in the nearest superclass if the class does not declare one. This is dynamic dispatch.

It is implemented with per-class method tables. Each class has an array of code pointers with one slot for each overridable method; a subclass's table starts as a copy of its superclass's, with overridden slots replaced and new methods appended, so a method keeps the same slot number throughout the hierarchy. Each object stores a pointer to its class's table, and a call compiles to "load the table from the object, load the slot for `m`, jump".

For `Animal a = new Dog("Rex")`, `a.speak()` compiles against `Animal` (which has `speak`), and at run time loads `Dog`'s table, whose `speak` slot holds `Dog.speak`, giving `"Woof"`. Neither class overrides `toString`, so the slot in both tables still points to `Object.toString`, which returns the dynamic class name, `@`, and a hexadecimal hash code. The name is `Dog`, so `startsWith("Dog@")` is `true` (confirmed by running it).
--- explanation
A common slip is to say that `toString` prints `Animal@...` because of the static type. `Object.toString` uses `getClass()`, which is the dynamic type.
:::

::: q written d3 id=inh-27 sec=5 marks=6
Consider

```java
class M { String g(M m) { return "M.g(M)"; } }
class N extends M {
    String g(N n) { return "N.g(N)"; }
    @Override String g(M m) { return "N.g(M)"; }
}
M mn = new N(); N nn = new N();
```

Give the result of `mn.g(nn)`, `nn.g(mn)` and `nn.g(nn)`, justifying each by the two-phase rule. Then explain why a student who expects `mn.g(nn)` to return `"N.g(N)"` is wrong.
--- markscheme
- B1 Type table: `mn` static `M`, dynamic `N`; `nn` static `N`, dynamic `N`.
- M1 `mn.g(nn)`: phase 1 looks only in `M`, which has only `g(M)`; chosen signature `g(M)`.
- A1 Phase 2 on dynamic `N` runs `N.g(M)`: result `"N.g(M)"`.
- B1 `nn.g(mn)`: static types `N` and `M`, only `g(M)` applicable, runs `N.g(M)`: `"N.g(M)"`.
- B1 `nn.g(nn)`: static type `N` has `g(N)` and `g(M)`, most specific `g(N)`: `"N.g(N)"`.
- B1 Explanation: `g(N)` is not visible through static type `M`, and Java does not dispatch on argument types, so `g(N)` can never be chosen for `mn.g(...)`.
--- model
Types: `mn` has static type `M` and dynamic type `N`; `nn` has static and dynamic type `N`.

- `mn.g(nn)`: phase 1 searches the static type `M`, which declares only `g(M)`. A `N` argument is applicable to it, so the signature is `g(M)`. Phase 2: the receiver is an `N`, which overrides `g(M)`, so the result is `"N.g(M)"`.
- `nn.g(mn)`: phase 1 searches `N`, which has `g(N)` and `g(M)`; the argument's static type is `M`, so only `g(M)` applies. Phase 2 on `N` gives `"N.g(M)"`.
- `nn.g(nn)`: both overloads apply and `g(N)` is more specific, so the signature is `g(N)`; phase 2 on `N` gives `"N.g(N)"`.

The student's error is to think that because both objects are `N`s, `N.g(N)` must run. But `g(N)` is a *new overload* declared only in `N`; it is not in `M`'s table, so it is invisible through a receiver of static type `M`, and phase 1 can only choose `g(M)`. Phase 2 then dispatches on the receiver alone, never on the argument, so the argument's dynamic type `N` cannot redirect the call to `g(N)`.
--- explanation
Running the code gives `N.g(M)`, `N.g(M)`, `N.g(N)`. The key fact is that phase 1 searches only the receiver's static type.
:::

::: q written d3 id=inh-28 sec=7 marks=6
A geometry library has a mutable class `Rectangle` with `setWidth`, `setHeight` and `area`, and a subclass `Square` whose setters change both sides. (a) Show with a short method and concrete numbers that `Square` violates the Liskov substitution principle. (b) Give two different redesigns that remove the violation, and state one advantage of each.
--- markscheme
- B1 A client method written against `Rectangle`, for example set width 5 and height 4 then return the area.
- B1 Concrete results: 20 for a `Rectangle`, 16 for a `Square`, so the subclass breaks the postcondition that `setHeight` leaves the width unchanged.
- B1 States the principle and identifies the broken contract.
- B1 Redesign 1: make the shapes immutable (no setters, methods returning new objects); then `Square` can safely be a subtype.
- B1 Redesign 2: no inheritance between them; both extend an abstract `Shape` (or implement an interface) with `area()`; or composition.
- B1 One advantage for each (for example, immutable keeps the natural is-a and makes sharing safe; siblings make each class's contract independent and allow independent setters).
--- model
(a)

```java
static int stretchTest(Rectangle r) { r.setWidth(5); r.setHeight(4); return r.area(); }
```

`stretchTest(new Rectangle(1, 1))` returns 20, but `stretchTest(new Square(1))` returns 16. Code written for `Rectangle` relies on the contract "`setHeight` changes the height and leaves the width alone", which `Square` cannot keep. The Liskov substitution principle says a subtype must be usable wherever its supertype is expected without breaking the program, so `Square` is not a proper subtype of this mutable `Rectangle`.

(b) Redesign 1: make both classes immutable, with no setters; "resizing" returns a new object (`withWidth(5)` on a square returns a `Rectangle`). Then `Rectangle`'s contract contains nothing a square cannot honour, so `Square extends Rectangle` is safe. Advantage: it keeps the mathematical is-a relationship, and immutable shapes can be shared freely.

Redesign 2: make `Square` and `Rectangle` siblings, both extending an abstract class `Shape` with an abstract `area()` (or implementing a `Shape` interface). `Square` has `setSide`, and `Rectangle` has `setWidth` and `setHeight`. Advantage: each class has its own honest contract, and code that needs only `area()` still works polymorphically on both.
--- explanation
The deep point is that substitutability is about behaviour (contracts), not about what is true of the mathematical objects; mutability is what creates the conflicting promise.
:::
