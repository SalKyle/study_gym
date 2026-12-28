---
id: cam1.object-oriented-programming-java.encapsulation-and-immutability
title: Encapsulation and immutability
version: 1
updated: 2026-12-28
minutes: 110
---
# Objectives
- Explain encapsulation as the separation of a class's interface from its representation, and say why it makes programs easier to change, test and reason about.
- Use Java's four access levels (`private`, package-private, `protected`, `public`) correctly, including the rule that privacy is per class, not per object.
- State a class invariant, establish it in every constructor and preserve it in every method, and decide when a setter is a mistake.
- Recognise aliasing and representation exposure, and close the holes with defensive copies on the way in and on the way out.
- Distinguish a `final` reference from an immutable object, and build a genuinely immutable class by following the five rules.
- Use records for immutable value types, with compact constructors for validation and defensive copying, and explain why mutable objects make bad keys in a `HashSet` or `HashMap`.
- Weigh the benefits of immutability (safe sharing, thread safety, easy reasoning) against its costs (allocation, copying) and know the standard remedies such as `StringBuilder`.

# Prerequisites
- Types, objects and classes in Java: fields, methods, constructors, `new`, `static`, and the difference between primitive types and reference types.
- Foundations of Computer Science in OCaml, where values are immutable by default. This lesson repeatedly compares the two, and the comparison is examinable ("polymorphism in ML and Java" and "immutability" both appear in the Part IA syllabus).
- No previous knowledge of records, collections or hashing is assumed; what is needed is explained here.

# Why encapsulation and immutability matter
Every useful program is changed many times after it is first written. Bugs are fixed, features are added, data structures are replaced by faster ones. The central question of object-oriented design is therefore not "does this code work?" but "when I change one part, how much else breaks?". Encapsulation is the main tool Java gives you for keeping that answer small.

The idea is simple to state. A class has two faces:

- its **interface**: the public constructors and methods that other code may call, together with a promise about what they do;
- its **representation** (or **implementation**): the private fields that store the state, and the private helper methods that manipulate them.

**Encapsulation** means bundling the representation together with the only code allowed to touch it, and hiding the representation behind the interface. Outside code can ask the object to do things; it cannot reach in and rearrange the object's insides. The closely related term **information hiding** (David Parnas, 1972) stresses the purpose: each module hides a design decision that is likely to change, so that when the decision changes, only that module changes.

A concrete picture helps. A car exposes a steering wheel, pedals and a fuel cap. You can drive a petrol car, a diesel car and an electric car with the same interface, because the engine is hidden. If cars exposed their fuel injectors and drivers adjusted them directly, every change of engine design would break every driver. Classes are the same: if fifty other classes read and write `account.balance` directly, you can never change how the balance is stored, never add logging, never forbid negative balances, without editing all fifty.

**Immutability** is encapsulation taken to its conclusion. An **immutable object** is one whose observable state cannot change after its constructor finishes. If an object can never change, there is nothing for other code to break: you can share it freely, use it as a key in a hash table, hand it to another thread, and reason about it exactly as you reasoned about OCaml values in Foundations of Computer Science. Java's `String`, `Integer`, `LocalDate` and `BigInteger` are all immutable, and that is not an accident.

The Cambridge Part IA Object-Oriented Programming course (Michaelmas term, lectured by Dr Robert Harle) teaches these ideas in the lecture "Designing Classes", whose syllabus lists "modularity, encapsulation/data hiding, immutability, access modifiers". They come back throughout the rest of the course: in "Pointers, References and Memory" (aliasing and pass-by-value of references), in "Java Collections and Object Comparison" (`equals` and `hashCode`) and in the design-patterns lectures, where almost every pattern is a way of hiding something. Tripos Paper 1 has two OOP questions every year, and a part asking you to "make this class immutable", "identify the flaws in this class's encapsulation" or "explain why this code prints that" is one of the most reliable marks on the paper.

Pause and predict: Java's `String` class has a method `toUpperCase()`. If `s` holds `"cambridge"`, what is in `s` after the statement `s.toUpperCase();` runs on its own? Hold your answer; we check it in the section on immutable classes.

# Access modifiers and information hiding
Java enforces encapsulation through **access modifiers** on fields, methods, constructors and nested classes. There are four levels, from most to least restrictive.

| Modifier | Visible in the same class | Same package | Subclass in another package | Anywhere |
|---|---|---|---|---|
| `private` | yes | no | no | no |
| (none: package-private) | yes | yes | no | no |
| `protected` | yes | yes | yes (through inheritance) | no |
| `public` | yes | yes | yes | yes |

Two details catch people out. First, writing no modifier does **not** mean public; it means **package-private**, visible to every class in the same package. Second, `protected` is *wider* than package-private, not narrower: it adds access from subclasses in other packages on top of package access. Students coming from C++ often assume `protected` means "only subclasses", which is wrong in Java.

Here is the difference encapsulation makes. A class with a public field cannot defend itself:

```java
class LeakyAccount { public int balance; }

LeakyAccount la = new LeakyAccount();
la.balance = -500;                 // nothing can stop this
System.out.println("leaky: " + la.balance);
```

This prints `leaky: -500`. Compare a version in which the field is private and every change goes through a method that checks it:

```java
class Account {
    private int balance;              // invariant: balance >= 0

    public Account(int opening) {
        if (opening < 0) throw new IllegalArgumentException("negative opening balance");
        balance = opening;
    }
    public int getBalance() { return balance; }
    public void deposit(int amount) {
        if (amount <= 0) throw new IllegalArgumentException("deposit must be positive");
        balance += amount;
    }
    public void withdraw(int amount) {
        if (amount <= 0 || amount > balance) throw new IllegalArgumentException("bad withdrawal");
        balance -= amount;
    }
}
```

Now `acc.balance = 5;` written in another class does not even compile. The compiler reports:

```text
error: balance has private access in Account
```

and a call such as `a.withdraw(1000)` on an account holding 150 is refused at run time with an `IllegalArgumentException` whose message is `bad withdrawal`, leaving the balance at 150. The check is in one place, so it is impossible to forget it.

**Privacy is per class, not per object.** A `private` member is visible to all code inside the class, and that code may touch the private fields of *any* object of the class, not only `this`. So the following compiles and is idiomatic:

```java
public boolean richerThan(Account other) { return this.balance > other.balance; }
```

The reasoning is that the person who writes class `Account` is responsible for all accounts' representations at once; the boundary being defended is between *classes* (written by different people, changed at different times), not between objects. Languages such as Ruby and Smalltalk make the other choice, which is why the question "can a method read another object's private field?" is a favourite short Tripos part.

**The default rule of thumb** is: make every field `private`, make every method as private as it can be, and widen access only when there is a reason. Public fields are acceptable only for constants (`public static final double G = 9.81;`), because a constant cannot be changed and so exposes no representation that could be broken.

**Getters are part of the interface, not a window onto a field.** A method `getBalance()` promises "you can ask me for my balance". It does not promise that there is a field called `balance`. A later version of `Account` could store a list of transactions and compute the balance by adding them up; callers of `getBalance()` would never know. That freedom is the whole point, and it disappears the moment the field is public.

**Packages and modules.** Package-private access lets a group of closely cooperating classes share details that the rest of the program must not see, for example a `HashMap` and its internal `Node` class. Since Java 9 the module system adds a further level: a module chooses which of its packages to export at all. For Part IA you need the four modifiers; it is enough to know that modules exist.

Pause and predict: class `Account` has a method `void transferTo(Account other, int amount)` that does `this.balance -= amount; other.balance += amount;` directly. Does it compile? Is it good design?

It compiles, by the per-class rule. Whether it is good design depends on whether it preserves the invariant: written like that it can make `this.balance` negative, so a better version calls `withdraw(amount)` and then `other.deposit(amount)`, reusing the checks.

# Class invariants, constructors and mutators
Hiding fields is necessary but not sufficient. The reason to hide them is so that the class can guarantee something about its state, and that something has a name.

A **class invariant** is a property of an object's fields that is true whenever no method of the object is running: after the constructor finishes, and before and after every public method call. For `Account`, the invariant is $\text{balance} \ge 0$. For a `Fraction` class it might be "the denominator is positive and the numerator and denominator have no common factor". For a sorted list, "the elements are in non-decreasing order".

An invariant is proved by induction over the life of the object, which should feel familiar from Foundations:

- **Base case**: every constructor establishes the invariant (or throws, so no object is created).
- **Inductive step**: every public method, assuming the invariant holds when it starts, leaves it holding when it returns (or throws without having broken anything).

Then, because the fields are private, *no other code can run on them*, so the invariant holds at every moment that outside code can observe the object. Encapsulation is precisely what turns "every method preserves it" into "it is always true". With a public field the induction fails, because there is a step (outside code assigning to the field) that you did not check.

Let us check `Account`. The constructor assigns `balance = opening` only after checking `opening >= 0`, so the base case holds. `deposit` requires `amount > 0` and adds it to a non-negative balance, giving a positive result. `withdraw` requires $0 < \text{amount} \le \text{balance}$, so $\text{balance} - \text{amount} \ge 0$. `getBalance` changes nothing. Every case preserves $\text{balance} \ge 0$. (Strictly, `deposit` could overflow `int` if the balance were near $2^{31} - 1$; a careful answer mentions this, and `Math.addExact` would turn overflow into an exception.)

**Preconditions and postconditions.** A method's **precondition** is what must be true when it is called (for `withdraw`, $0 < \text{amount} \le \text{balance}$); its **postcondition** is what it guarantees on return (the balance has fallen by exactly `amount`). In Java, a public method should check its preconditions and throw `IllegalArgumentException` (bad argument) or `IllegalStateException` (the object is in the wrong state for this call) when they fail. That way the bug is reported where it happens, not three calls later. Private helper methods may instead use `assert`, since only the class's own code calls them.

The next visual shows the inductive step for a tiny class. A `BoundedCounter` has invariant $0 \le \text{count} \le 10$ and an `increment()` method whose precondition is $\text{count} \le 9$.

::: viz numberline from=-3 to=13 int=yes | A is the precondition of increment (count between 0 and 9); B says the invariant holds after adding 1. Slide the test value across the line and check that every value satisfying A also satisfies B, so increment preserves the invariant. Then find the one value of count that satisfies the invariant but not A: that is exactly the case increment must refuse.
A: x >= 0 and x <= 9
B: x + 1 >= 0 and x + 1 <= 10
:::

The value you should find is 10: the invariant allows it, but incrementing it would give 11, so `increment()` must throw `IllegalStateException` when the count is already 10.

**Why setters are often a mistake.** Many beginners write a getter and a setter for every field, by reflex:

```java
public void setBalance(int b) { balance = b; }   // undoes the whole point
```

A setter like this is a public field with extra typing. It lets any caller break the invariant, and it exposes the representation just as surely, because its name and type promise there is an `int` balance that can be set to anything. Ask instead what *operations* make sense in the problem domain: a bank account is deposited into and withdrawn from; its balance is never "set". The slogan is **tell, don't ask**: rather than asking an object for its data, computing with it, and setting it back, tell the object what you want done and let it do it, so that the logic lives next to the data it protects.

Sometimes a setter is right, for example a `setVolume(int v)` on a media player. Even then it should validate (`0 <= v <= 100`) rather than blindly assign. A good test: if you cannot state a check the setter would make, or the field has no invariant at all, think hard about whether the class is really an object or just a bundle of data (in which case a record, below, may be what you want).

**Constructors must establish the invariant completely.** Two common faults are constructors that leave fields at their default values (`0`, `false`, `null`) and rely on the caller to "finish off" the object with setters, and constructors that check some arguments but not others. If an object can exist in a half-built state, every method has to cope with it, and the invariant is weaker than it looks. A useful alternative to a public constructor is a **static factory method**, such as `Time24.of(h, m)` in the worked examples, which can validate, normalise, choose a subclass or return a cached object, and has a descriptive name.

**Do not let `this` escape during construction.** If a constructor passes `this` to other code (registering itself as a listener, say, or storing itself in a static list) before it has finished assigning its fields, that other code can see the object before the invariant holds. Finish construction first, then publish the object.

# References, aliasing and representation exposure
This is the section most students find hardest, because it depends on an accurate picture of memory. Get the picture right and the rest follows.

In Java, a variable of a class type does not hold an object; it holds a **reference** to an object on the heap. Assignment copies the reference, not the object. After

```java
List<String> names = new ArrayList<>(List.of("Ada", "Alan"));
List<String> other = names;
```

there is one list and two references to it. `names` and `other` are **aliases**. A change made through one is visible through the other, because there is only one thing to change. Arguments are passed the same way: Java is **pass by value**, and the value of a reference-typed argument is the reference, so the method receives a copy of the reference and can change the object it refers to (though it cannot make the caller's variable refer to a different object).

Aliasing is harmless when objects are immutable. When they are mutable, it is the commonest way for encapsulation to fail without any field being public. Consider this class:

```java
class Team {
    private final List<String> members;
    public Team(List<String> members) { this.members = members; }   // no copy
    public List<String> getMembers() { return members; }            // leaks
    public int size() { return members.size(); }
}
```

The field is `private` and `final`, and there is no setter. It looks safe. Now watch:

```java
List<String> names = new ArrayList<>(List.of("Ada", "Alan"));
Team t = new Team(names);
names.add("Grace");               // change through the caller's alias
t.getMembers().add("Eve");        // change through the getter's alias
System.out.println("Team size " + t.size() + " " + t.getMembers());
```

This prints `Team size 4 [Ada, Alan, Grace, Eve]`. The team has gained two members without any method of `Team` being asked. If `Team` had an invariant such as "at most 3 members" or "no duplicates", it would now be broken, and no amount of checking inside `Team` could have prevented it. This failure is called **representation exposure**: the private field refers to a mutable object that outside code also holds a reference to.

The diagram shows the memory after the constructor call.

::: viz svg | Memory after `new Team(names)` without a defensive copy. Notice that two arrows, one from the caller's variable and one from the Team's private field, end at the same ArrayList. Any change through either arrow is a change to the team.
<svg viewBox="0 0 520 230" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="13" fill="currentColor">
<text x="20" y="20" font-weight="bold">Stack</text>
<text x="230" y="20" font-weight="bold">Heap</text>
<g fill="none" stroke="currentColor" stroke-width="1.5">
<rect x="20" y="40" width="150" height="34"/>
<rect x="20" y="100" width="150" height="34"/>
<rect x="230" y="90" width="120" height="60"/>
<rect x="390" y="150" width="120" height="60"/>
<line x1="150" y1="57" x2="390" y2="165"/>
<line x1="150" y1="117" x2="230" y2="117"/>
<line x1="330" y1="130" x2="390" y2="185"/>
</g>
<text x="30" y="62">names</text><circle cx="150" cy="57" r="4"/>
<text x="30" y="122">t</text><circle cx="150" cy="117" r="4"/>
<text x="240" y="110">Team object</text>
<text x="240" y="134">members</text><circle cx="330" cy="130" r="4"/>
<text x="400" y="172">ArrayList</text>
<text x="400" y="196">Ada, Alan</text>
<polygon points="390,165 380,156 378,166"/>
<polygon points="390,185 380,175 379,186"/>
<polygon points="230,117 220,112 220,122"/>
</svg>
:::

There are two holes, and each needs its own repair.

**Defensive copy on the way in.** The constructor must copy the argument, so that the caller's reference and the field refer to different objects. **Defensive copy (or read-only view) on the way out.** The getter must not hand out the field's own reference to a mutable object. A clean fix for both is `List.copyOf`, which returns an **unmodifiable** list holding the same elements:

```java
class SafeTeam {
    private final List<String> members;
    public SafeTeam(List<String> members) { this.members = List.copyOf(members); }
    public List<String> getMembers() { return members; }    // safe: unmodifiable
    public int size() { return members.size(); }
}
```

Run the same attack: after `names2.add("Grace")` the team's size is still 2, and `st.getMembers().add("Eve")` throws `UnsupportedOperationException`. Because the stored list is itself unmodifiable, the getter may return it directly; with an ordinary `ArrayList` field you would instead return `new ArrayList<>(members)` (a copy) or `Collections.unmodifiableList(members)` (a view).

Step through the attack and the repair to fix the picture in your mind.

::: viz steps | The two ways a private field can be changed from outside. At each step, predict how many members the team reports before pressing Next, and decide which arrow (caller's alias or getter's alias) made the change.
**Step 1.** `names` refers to a new ArrayList `[Ada, Alan]`. `new Team(names)` stores the *same reference* in `members`. One list, two arrows. `t.size()` is 2.
--- step
**Step 2.** The caller runs `names.add("Grace")`. No `Team` method is called, but the team's list is the caller's list, so `t.size()` is now 3. This is the hole that a **copy on the way in** closes.
--- step
**Step 3.** The caller runs `t.getMembers().add("Eve")`. The getter returned the field's own reference, so the caller has a second alias. `t.size()` is 4 and the output is `[Ada, Alan, Grace, Eve]`. This is the hole that a **copy or read-only view on the way out** closes.
--- step
**Step 4: the repair.** `SafeTeam` stores `List.copyOf(names2)`, a fresh unmodifiable list. Now `names2.add("Grace")` changes only the caller's list (size stays 2), and `getMembers().add("Eve")` throws `UnsupportedOperationException`. Every arrow into the team's state now starts inside the class.
:::

**View versus copy.** `Collections.unmodifiableList(backing)` does not copy: it wraps the original list in an object whose mutator methods throw. Changes made to `backing` are still visible through the view. `List.copyOf(backing)` makes an independent snapshot. The code

```java
List<String> backing = new ArrayList<>(List.of("x"));
List<String> view = Collections.unmodifiableList(backing);
List<String> copy = List.copyOf(backing);
backing.add("y");
System.out.println("view " + view + " copy " + copy);
```

prints `view [x, y] copy [x]`. So a view protects the class from *callers* changing its state, but if the class keeps changing the backing list itself, callers holding an old view will see it move. Choose the copy when callers must get a stable snapshot, the view when you want them to see live changes cheaply.

**Arrays are always mutable.** An `int[]` field returned from a getter is the classic exposure, because arrays have no unmodifiable form. The repair is `clone()` (or `Arrays.copyOf`) both in the constructor and in the getter, as in the `Polygon` worked example. Every copy costs time and memory proportional to the array's length, which is one reason to prefer immutable collections in the first place.

**Copy, then check.** When a constructor both copies and validates its argument, it must copy *first* and validate the copy. If it validates the caller's object and then copies it, another thread could change the object between the check and the copy, and the class would store something it never checked. This ordering is a famous point in Joshua Bloch's *Effective Java*, and it is exactly the kind of detail an examiner uses to separate a first from a 2:1.

**Shallow and deep.** `List.copyOf` copies the list, not the elements. If the elements are themselves mutable (a `List<int[]>`, say), outside code that kept references to the elements can still change them. A copy is enough only when the elements are immutable (strings, integers, records of immutable things); otherwise you need a **deep copy**, copying each element too. This is the same distinction as the difference between copying the spine of an OCaml list and copying the things in it, except that in OCaml the things are usually immutable, so the question rarely arises.

# Immutable classes
Now we can answer the opening prediction. `String` is immutable, so `s.toUpperCase()` cannot change `s`. It *returns a new string* `"CAMBRIDGE"`, which the statement then throws away:

```java
String str = "cambridge"; str.toUpperCase(); System.out.println(str);   // cambridge
String up = str.toUpperCase(); System.out.println(up);                  // CAMBRIDGE
```

Similarly, after `String s1 = "ab", s2 = s1; s1 = s1 + "c";` the variables hold `abc` and `ab`. The `+` built a new string and `s1` was made to refer to it; the old string `"ab"`, still referred to by `s2`, was never touched. Contrast this with the `ArrayList` aliasing above: aliases of an immutable object can never disagree.

**`final` is not immutability.** This is the single most important distinction in the lesson. The keyword `final` on a variable or field means *the reference cannot be reassigned*. It says nothing about whether the object referred to can change.

```java
final List<String> fl = new ArrayList<>();
fl.add("still mutable");                  // fine: the list changes
final int[] arr = {1, 2, 3}; arr[0] = 99; // fine: the array changes
fl = new ArrayList<>();                   // compile error
```

The first two lines run and print `[still mutable]` and `[99, 2, 3]`. Only the last is rejected, with `error: cannot assign a value to final variable fl`. A `final` field of a mutable type is a fixed arrow to a changeable object. Immutability is a property of the *object's whole reachable state*, and `final` is just one of the tools for achieving it.

**The five rules.** A class is immutable if:

1. **No mutators.** It provides no method that changes its observable state. Operations that "change" the value return a new object instead.
2. **The class cannot be extended.** Declare it `final` (or make every constructor private and provide static factories). Otherwise a subclass can add mutable state or override methods to behave as if the state changed, and code holding a reference of the immutable type would be fooled. The stretch problem shows this attack.
3. **All fields are `private` and `final`.** `private` hides them; `final` makes the compiler check that each is assigned exactly once, in the constructor, and (as a bonus from the Java memory model) guarantees that other threads see the fully constructed values without synchronisation.
4. **Exclusive access to mutable components.** If any field refers to a mutable object (an array, a list, a `java.util.Date`), the class makes defensive copies on the way in and never hands out the reference on the way out.
5. **The constructor establishes the invariant fully,** and `this` does not escape during construction.

Here is a model immutable class, written the way an examiner would like to see it:

```java
final class Fraction {
    private final long num, den;      // invariant: den > 0, gcd(|num|, den) = 1

    public Fraction(long num, long den) {
        if (den == 0) throw new ArithmeticException("zero denominator");
        if (den < 0) { num = -num; den = -den; }
        long g = gcd(Math.abs(num), den);
        this.num = num / g; this.den = den / g;
    }
    private static long gcd(long a, long b) { return b == 0 ? a : gcd(b, a % b); }

    public Fraction plus(Fraction o)  { return new Fraction(num * o.den + o.num * den, den * o.den); }
    public Fraction times(Fraction o) { return new Fraction(num * o.num, den * o.den); }

    @Override public boolean equals(Object o) {
        return o instanceof Fraction f && f.num == num && f.den == den;
    }
    @Override public int hashCode() { return Objects.hash(num, den); }
    @Override public String toString() { return num + "/" + den; }
}
```

Running it: `1/2 plus 1/3` is `5/6`, `1/2 times 1/3` is `1/6`, `new Fraction(-3, -6)` prints `1/2` and `new Fraction(6, -4)` prints `-3/2`. Notice how the invariant does real work. Because every `Fraction` is stored in lowest terms with a positive denominator, two fractions are equal as numbers exactly when their fields are equal, so `equals` can simply compare fields: `new Fraction(2, 4).equals(new Fraction(1, 2))` is `true`. (`==` on the same pair is `false`, because `==` on references asks whether they are the *same object*, and these are two different objects.) And because `equals` and `hashCode` agree, a `HashSet` containing `1/2`, `2/4` and `3/6` has size 1.

The `gcd` helper is the Euclidean algorithm you met in Foundations, written recursively; it is `private static` because it belongs to the class's implementation and needs no object.

Here is a short demonstration of the functional style that immutability encourages. Adding $\frac{1}{k(k+1)}$ for $k = 1, \dots, 4$:

```java
Fraction s = new Fraction(0, 1);
for (int k = 1; k <= 4; k++) s = s.plus(new Fraction(1, (long) k * (k + 1)));
System.out.println(s);   // 4/5
```

The loop variable `s` is reassigned, but no `Fraction` is ever changed: each iteration builds a new one. The answer agrees with the telescoping sum $\sum_{k=1}^{n} \frac{1}{k(k+1)} = 1 - \frac{1}{n+1}$, which is $\frac{4}{5}$ for $n = 4$.

**Methods that return modified copies** are often named `withX`, `plusY` or `minusZ` in the Java library (`LocalDate.plusDays`, `BigInteger.add`). The name signals "this returns a new object"; the classic bug is to call one and ignore the result, exactly as with `str.toUpperCase();` above. Many IDEs and static checkers warn when the result of such a method is discarded.

**The OCaml comparison.** In OCaml, records are immutable unless you say otherwise, and "changing" a record means building a new one with `with`:

```ocaml
# type point = { x : int; y : int };;
type point = { x : int; y : int; }
# let p = { x = 1; y = 2 };;
val p : point = {x = 1; y = 2}
# let q = { p with x = 7 };;
val q : point = {x = 7; y = 2}
# p;;
- : point = {x = 1; y = 2}
# type counter = { mutable count : int };;
type counter = { mutable count : int; }
# let c = { count = 0 };;
val c : counter = {count = 0}
# c.count <- c.count + 1;;
- : unit = ()
# c;;
- : counter = {count = 1}
```

OCaml makes immutability the default and mutability the explicitly marked exception (`mutable`, `ref`); Java makes mutability the default and immutability something you must build by following rules. The designs you write in Java are better if you think in OCaml: start immutable, and add mutation only where you can say why it is needed.

# Records and value objects
Writing `Fraction` by hand took constructor, accessors, `equals`, `hashCode` and `toString`. For classes that are simply "a fixed tuple of values", Java 16 and later provide **records**, which generate all of that from a one-line declaration:

```java
record Point(int x, int y) {
    Point withX(int nx) { return new Point(nx, y); }
}
```

A record declaration gives you, automatically:

- a `private final` field for each **component** (`x`, `y`);
- a **canonical constructor** taking the components in order;
- a public **accessor** method for each component, named after it with no `get` prefix (`p.x()`, not `p.getX()`);
- `equals` and `hashCode` based on all components, and a `toString` in the form `Point[x=1, y=2]`.

A record class is implicitly `final` and cannot extend another class (it already extends `java.lang.Record`), though it may implement interfaces and declare extra methods, such as `withX`. Running

```java
Point q = new Point(1, 2);
System.out.println(q + " " + q.withX(7) + " " + q + " " + q.equals(new Point(1, 2)) + " " + q.x());
```

prints `Point[x=1, y=2] Point[x=7, y=2] Point[x=1, y=2] true 1`. The record's fields are `final`, so an instance method that tries `x = 3;` fails to compile with `cannot assign a value to final variable x`.

**Compact constructors** let a record validate or normalise its components without repeating the parameter list:

```java
record Range(int lo, int hi) {
    Range {
        if (lo > hi) throw new IllegalArgumentException("lo > hi: " + lo + " > " + hi);
    }
    int length() { return hi - lo; }
}
```

The compact constructor runs *before* the fields are assigned; inside it, `lo` and `hi` are the parameters, and you may reassign them, and the fields are set from their final values afterwards. `new Range(3, 8).length()` is 5, and `new Range(8, 3)` throws with the message `lo > hi: 8 > 3`.

**Records are shallowly immutable.** A record's fields are final, but if a component's type is mutable, the record has exactly the representation-exposure problem of `Team`:

```java
record LeakySquad(String name, List<String> players) {}
record Squad(String name, List<String> players) {
    Squad { players = List.copyOf(players); }
}

List<String> pl = new ArrayList<>(List.of("Kane"));
LeakySquad ls = new LeakySquad("E", pl); Squad sq = new Squad("E", pl);
pl.add("Saka");
System.out.println(ls.players() + " " + sq.players());   // [Kane, Saka] [Kane]
```

The compact constructor reassigns the parameter `players` to an unmodifiable copy, and the field is then set from that, closing both holes at once (the generated accessor returns the unmodifiable list). This one line is the record version of rule 4.

**Value objects and identity.** A **value object** is one whose identity does not matter, only its contents: two `Point(1, 2)` objects are interchangeable. Money amounts, dates, coordinates, colours and fractions are value objects; bank accounts, players in a game and open files are **entity** objects, whose identity matters even when their contents coincide (two accounts each holding 150 are still two accounts). Value objects should almost always be immutable, and records are the natural way to write them. Entities are often mutable, and then encapsulation and invariants matter most.

**Why `equals` and `hashCode` must agree.** A `HashSet` or `HashMap` finds an object by first computing its `hashCode()` to choose a **bucket**, then using `equals` to compare with the objects in that bucket. The contract in `java.lang.Object` is that equal objects must have equal hash codes. If you override `equals` without `hashCode`, two equal objects will usually land in different buckets and the set will hold both. Records and `Objects.hash` save you from this mistake; hand-written classes must get it right.

**Mutable keys break hash tables.** This is the other half of the contract, and the best argument for immutable keys. Suppose a mutable point class has `equals` and `hashCode` computed from its fields, with `hashCode() = 31 * x + y`:

```java
MPoint p = new MPoint(1, 2);
Set<MPoint> set = new HashSet<>(); set.add(p);
System.out.println(set.contains(p));                 // true
p.x = 5;
System.out.println(set.contains(p));                 // false
System.out.println(set.contains(new MPoint(1, 2)));  // false
System.out.println(set.size());                      // 1
```

The point is still in the set, but neither the changed object nor a fresh copy of its old value can find it. The next visual explains why.

::: viz steps | Why a mutated key gets lost. A new HashSet has 16 buckets, and for small hash codes the bucket is the hash code mod 16. At each step, compute the bucket yourself before pressing Next.
**Insert.** `p = MPoint(1, 2)` has `hashCode = 31*1 + 2 = 33`. $33 \bmod 16 = 1$, so `p` is stored in bucket 1. `contains(p)` recomputes 33, looks in bucket 1, finds `p`, and `equals` succeeds: `true`.
--- step
**Mutate.** `p.x = 5`. The object in bucket 1 is now `(5, 2)`, but nothing told the set, so it stays in bucket 1. Its hash code is now $31 \times 5 + 2 = 157$.
--- step
**Search for the changed object.** `contains(p)` computes 157 and $157 \bmod 16 = 13$. Bucket 13 is empty, so the answer is `false`, even though `p` is in the set.
--- step
**Search for the old value.** `contains(new MPoint(1, 2))` computes 33 and looks in bucket 1. It finds `p`, but `equals` compares `(1, 2)` with `(5, 2)` and fails: `false`. The object is unreachable by any search, though `size()` still reports 1. With an immutable key this cannot happen.
:::

The Java documentation for `Map` says the behaviour of a map is not specified if a key is changed in a way that affects `equals` while it is in the map. In practice it means silent data loss. The rule: keys of hash-based collections should be immutable, or at least must never be changed while they are in the collection.

# What immutability buys and what it costs
Immutability is not a fashion; it pays for itself in concrete ways, and it has concrete costs that a good designer manages.

**Benefits.**

- **Reasoning.** An immutable object has one state for its whole life, so its invariant needs only the base case: the constructor. There is no inductive step, because there are no mutators. You can reason about code that uses it by substitution, as in Foundations.
- **Free sharing.** Aliases of an immutable object cannot disagree, so you never need defensive copies of it. A class can return its immutable fields directly from getters, and many objects can share one instance. `String` literals are shared this way across a whole program (the "string pool"), and `Integer.valueOf` caches the small integers from $-128$ to $127$.
- **Thread safety.** Two threads can read the same immutable object at once with no locking, because neither can change it. Bugs caused by one thread seeing another's half-finished update are impossible. This matters in the Part IB course Concurrent and Distributed Systems, for which this course is a prerequisite.
- **Safe keys and set elements.** As the previous section showed, immutable objects keep their hash codes, so they never get lost in a `HashMap`.
- **Failure atomicity.** If an operation on an immutable object throws halfway, no object has been left half-changed, because the operation was only ever building a new object.
- **Structure sharing.** Immutable linked structures can share parts. The persistent stack in the worked examples shares its tail between versions, exactly as OCaml lists do: `x :: xs` does not copy `xs`.

**Costs.**

- **Allocation.** Every "change" makes a new object. For small value objects this is cheap, because the Java garbage collector is very good at short-lived objects. For large objects, copying the whole thing for a small change is expensive: changing one element of an immutable array of a million elements by copying costs a million steps.
- **Repeated building.** The classic trap is building a string with `+` in a loop. Each `s = s + "x"` copies all the characters so far into a new string. After $n$ appends of one character, the total number of characters copied is $1 + 2 + \dots + n = \frac{n(n+1)}{2}$, which is 500,500 for $n = 1000$: quadratic work for a linear job.

The standard remedy is a **mutable companion** used privately during construction, then converted to the immutable form. For strings that is `StringBuilder`:

```java
StringBuilder sb = new StringBuilder();
for (int i = 0; i < 5; i++) sb.append(i);
System.out.println(sb.toString());   // 01234
```

`append` changes the builder in place (amortised constant time per character, since the builder's internal array roughly doubles in size whenever it fills), and `toString()` produces the immutable result once. The same idea appears as the **Builder pattern** for objects with many optional fields: a mutable builder collects the settings, and a `build()` method validates them and constructs the immutable object in one step. Because the builder is a local variable that never escapes, its mutability does no harm. (Modern Java compilers turn a *single* expression such as `a + b + c` into efficient code automatically; the problem is specifically repeated reassignment in a loop.)

**When to choose mutability.** Make a class mutable when it models an entity whose identity persists while its state changes (a bank account, a game board in progress, a network connection) or when performance genuinely demands in-place update of a large structure. Even then, apply encapsulation strictly, keep the number of mutable fields small, and make the parts that can be immutable immutable. Bloch's advice is worth memorising: "Classes should be immutable unless there's a very good reason to make them mutable", and if a class cannot be immutable, "limit its mutability as much as possible".

Pause and predict: an immutable `Polynomial` class stores its coefficients in a private `int[]`. A colleague says "it has no setters, so the getter can return the array directly". What is wrong, and what are two acceptable fixes?

The caller could write into the returned array and change the polynomial, so the class is not immutable. Fixes: return `coeffs.clone()`, or store an unmodifiable `List<Integer>` and return that, or provide `coefficient(int i)` instead of exposing any array at all. The last is the most encapsulated, because it hides even the fact that an array is used.

# How this is assessed
In Part IA, Object-Oriented Programming is examined in Paper 1, which carries two OOP questions each year (questions 3 and 4 in recent papers, available on the department's past-papers page from 2014 to 2026). The course is also assessed through the Java practical exercises, where code is tested automatically and inspected for good design. Encapsulation and immutability appear in four recognisable shapes.

**1. "Explain" or "define" parts (2 to 4 marks).** Typical prompts: define encapsulation; explain the difference between `final` and immutable; state the access levels; explain why privacy in Java is per class. Method: one precise definition sentence, then one short code illustration or consequence. For `final` versus immutable, always give a `final` reference to a mutable object as the counterexample.

**2. "Make this class immutable" (4 to 8 marks).** You are given a class with some mix of public fields, setters, a mutable field and a non-final class declaration. Method: walk through the five rules in order and fix each violation explicitly: (1) remove or replace mutators with methods returning new objects; (2) `final class`; (3) `private final` fields; (4) defensive copies in and out for each mutable component, copy before validating; (5) the constructor checks everything. Say *why* each change is needed, because marks are often given for the reason, not the keyword.

**3. "Find the flaw" (3 to 6 marks).** A class looks encapsulated, but a getter returns an internal array, or the constructor stores the caller's list, or a subclass can override an accessor. Method: draw the references. For every field of reference type, ask "who else could hold a reference to this object, and is it mutable?". Then write the two to four lines of client code that exploit the hole, and the repair. Examiners reward a concrete exploit over a vague "it could be modified".

**4. "Predict the output" (2 to 5 marks).** Code mixing aliasing, `final`, strings and `==` versus `equals`. Method: draw boxes and arrows for every `new`, and update the picture line by line. Remember that `String` methods return new strings, that `==` compares references, and that a mutated key gets lost in a `HashSet`.

Longer design questions ("design classes for a library system, paying attention to encapsulation") reward stating invariants explicitly, choosing operations from the problem domain rather than setters, using records for value types and immutable collections for exposed data, and explaining each decision in a sentence.

**Connections inside the course.** "Pointers, References and Memory" supplies the stack and heap picture used here; "Java Collections and Object Comparison" builds on `equals` and `hashCode`; "Lifecycle of an Object" explains what happens to the many short-lived objects immutability creates (garbage collection); and the State, Decorator and Builder-like patterns in "Design Patterns" all rely on hiding representation.

# Worked examples
::: example d1 | A bounded counter with an invariant
Write a class `BoundedCounter` with a maximum of 10. It should start at 0 and offer `count()`, `increment()` and `reset()`. State its invariant, enforce it, and prove that every method preserves it. What happens on the eleventh call of `increment()` after construction?
--- solution
```java
class BoundedCounter {
    public static final int MAX = 10;
    private int count;                 // invariant: 0 <= count <= MAX

    public BoundedCounter() { count = 0; }
    public int count() { return count; }
    public void increment() {
        if (count >= MAX) throw new IllegalStateException("counter full");
        count++;
    }
    public void reset() { count = 0; }
}
```

**Invariant**: $0 \le \text{count} \le 10$.

- **Constructor**: sets `count` to 0, and $0 \le 0 \le 10$. Base case holds.
- **`count()`**: changes nothing, so preserves the invariant.
- **`increment()`**: if `count >= MAX` it throws *before* changing anything, so the state is unchanged. Otherwise $0 \le \text{count} \le 9$, so after `count++` we have $1 \le \text{count} \le 10$, which satisfies the invariant.
- **`reset()`**: sets `count` to 0. Preserved.

Since `count` is `private`, no other code can change it, so the invariant holds whenever a client can observe the object.

Ten calls take the count from 0 to 10. The eleventh finds `count >= MAX` and throws `IllegalStateException` with the message `counter full`; running it confirms `count()` is still 10 afterwards. `IllegalStateException` (not `IllegalArgumentException`) is right because no argument was wrong: the object was in the wrong state for the call.

Points the examiner looks for: the invariant written down explicitly; `private` field; the check placed before the change (failure atomicity); the right exception type; `MAX` as a `public static final` constant, the one kind of public field that is acceptable.
:::

::: example d2 | An immutable time of day
Design an immutable class `Time24` for times of day to the minute. Provide a static factory `of(h, m)` that rejects invalid times, a method `plusMinutes(int d)` that may be given any integer (including negative ones and values over a day), and `toString` in the form `HH:MM`. Evaluate `of(23, 45).plusMinutes(30)`, `of(10, 0).plusMinutes(1500)` and `of(0, 10).plusMinutes(-25)`.
--- solution
Choose the representation first. Storing hours and minutes separately makes every operation handle carries; storing **minutes since midnight** in one `int` makes arithmetic simple. Because the representation is private, the choice is invisible to clients and could be changed later.

```java
final class Time24 {
    private final int minutesSinceMidnight;   // invariant: 0 <= m < 1440

    private Time24(int m) { minutesSinceMidnight = m; }

    public static Time24 of(int h, int min) {
        if (h < 0 || h > 23 || min < 0 || min > 59)
            throw new IllegalArgumentException("bad time " + h + ":" + min);
        return new Time24(60 * h + min);
    }
    public Time24 plusMinutes(int d) {
        return new Time24(Math.floorMod(minutesSinceMidnight + d, 1440));
    }
    public int hour()   { return minutesSinceMidnight / 60; }
    public int minute() { return minutesSinceMidnight % 60; }
    @Override public String toString() { return String.format("%02d:%02d", hour(), minute()); }
}
```

The five rules: `final class`; one `private final` field; no mutators (`plusMinutes` returns a new object); no mutable components; the private constructor is called only with values already in range, and `of` checks its arguments.

Why `Math.floorMod` and not `%`? In Java, `%` takes the sign of the left operand, so `(10 - 25) % 1440` is $-15$, which breaks the invariant. `Math.floorMod(-15, 1440)` is $1425$, which is 23:45.

- `of(23, 45)` stores $1425$; adding 30 gives $1455$, and $1455 \bmod 1440 = 15$: **00:15**.
- `of(10, 0)` stores $600$; adding 1500 gives $2100$, and $2100 - 1440 = 660$: **11:00** (25 hours later, so one hour on).
- `of(0, 10)` stores $10$; $10 - 25 = -15$, and `floorMod` gives $1425$: **23:45**.

Running the code prints `00:15 11:00 23:45`, and the original `of(23, 45)` still prints `23:45` afterwards, because nothing changed it. `Time24.of(24, 0)` throws with the message `bad time 24:0`.

Points the examiner looks for: the representation decision justified; the invariant stated; the negative-remainder pitfall handled; a factory or constructor that validates; no setters.
:::

::: example d2 | Closing representation exposure with arrays
A `Polygon` stores its vertices in two `int[]` arrays `xs` and `ys`. Write a constructor and a getter `getXs()` that keep the class's state private, and a method `twiceArea()` using the shoelace formula. Show the attack that your version defeats, and give the result for the rectangle with corners $(0, 0), (4, 0), (4, 3), (0, 3)$.
--- solution
```java
class Polygon {
    private final int[] xs, ys;

    public Polygon(int[] xs, int[] ys) {
        if (xs.length != ys.length || xs.length < 3)
            throw new IllegalArgumentException("need 3+ matching vertices");
        this.xs = xs.clone(); this.ys = ys.clone();
    }
    public int[] getXs() { return xs.clone(); }
    public int vertices() { return xs.length; }
    public long twiceArea() {
        long s = 0;
        for (int i = 0; i < xs.length; i++) {
            int j = (i + 1) % xs.length;
            s += (long) xs[i] * ys[j] - (long) xs[j] * ys[i];
        }
        return Math.abs(s);
    }
}
```

The attack, in two lines:

```java
int[] xs = {0, 4, 4, 0}, ys = {0, 0, 3, 3};
Polygon p = new Polygon(xs, ys);
xs[1] = 100;           // try to change the polygon through the caller's array
p.getXs()[2] = 100;    // try to change it through the getter's array
```

With the clones, both writes change only copies, and `p.twiceArea()` returns **24** (the rectangle has area $4 \times 3 = 12$). Without the clone in the constructor, the first write would move a vertex; without the clone in the getter, the second would.

Shoelace check: the terms $x_i y_{i+1} - x_{i+1} y_i$ are $0 \cdot 0 - 4 \cdot 0 = 0$, $4 \cdot 3 - 4 \cdot 0 = 12$, $4 \cdot 3 - 0 \cdot 3 = 12$ and $0 \cdot 0 - 0 \cdot 3 = 0$, summing to 24.

A subtle point: the length check reads `xs.length` of the caller's array before cloning. That is safe here, because an array's length can never change, but a check on the *contents* (say, "no repeated vertex") must be made on the clones, after copying, for the reason given in the section on representation exposure. The `(long)` casts stop the products overflowing `int` for large coordinates.

Points the examiner looks for: `clone()` in both places, with a reason for each; a concrete exploit; the copy-then-check order for content checks.
:::

::: example d3 | A persistent stack that shares structure
Implement an immutable stack of `int` in Java in which `push` and `pop` take constant time and old versions remain usable, by sharing nodes as OCaml lists do. Starting from the empty stack, compute `s1 = push(push(EMPTY, 1), 2)`, `s2 = push(s1, 3)` and `s3 = push(pop(s1), 9)`. List the contents of all three and count how many nodes were allocated in total. Why is sharing safe here but not in a mutable linked list?
--- solution
Each node holds a value and a reference to the rest of the stack; the empty stack is `null`. The node class is immutable (`final` class, `private final` fields, no mutators), so sharing a tail between several stacks can never cause one stack to change another.

```java
final class PStack {
    private static int allocated = 0;          // instrumentation only
    private final int top; private final PStack rest;
    private PStack(int top, PStack rest) { this.top = top; this.rest = rest; allocated++; }

    public static final PStack EMPTY = null;
    public static PStack push(PStack s, int v) { return new PStack(v, s); }
    public static int top(PStack s) {
        if (s == null) throw new NoSuchElementException(); return s.top;
    }
    public static PStack pop(PStack s) {
        if (s == null) throw new NoSuchElementException(); return s.rest;
    }
}
```

(The methods are static so that the empty stack can be `null`; a design with a separate `Empty` object is equally good.)

- `push(EMPTY, 1)` allocates node A $= (1, \text{null})$; `push(A, 2)` allocates node B $= (2, A)$. So `s1` $= [2, 1]$: 2 nodes so far.
- `s2 = push(s1, 3)` allocates C $= (3, B)$: `s2` $= [3, 2, 1]$, sharing B and A. 3 nodes.
- `pop(s1)` returns A without allocating; `push(A, 9)` allocates D $= (9, A)$: `s3` $= [9, 1]$. 4 nodes.

Running the instrumented code prints `[2, 1] [3, 2, 1] [9, 1] allocated 4`. Three stacks with 7 elements between them use only 4 nodes, and `s1` is unchanged by the later operations. This is exactly OCaml's `let s2 = 3 :: s1`, which shares `s1` rather than copying it.

In a *mutable* linked list, sharing would be a disaster: if `s2` and `s3` shared node A and someone changed A's value through `s3`, `s1` and `s2` would change too, the representation exposure problem in another form. Immutability is what makes structure sharing safe, and structure sharing is what makes immutability cheap here: `push` is $O(1)$ instead of the $O(n)$ copy a naive immutable array stack would need.

Points the examiner looks for: immutable nodes; constant-time operations without copying; a correct node count with the shared nodes identified; the link to OCaml lists and to persistence.
:::

::: stretch | Breaking an "immutable" interval
A colleague's class is meant to represent a fixed closed interval of integers:

```java
class Interval {
    protected int lo, hi;
    public Interval(int lo, int hi) {
        if (lo > hi) throw new IllegalArgumentException();
        this.lo = lo; this.hi = hi;
    }
    public int lo() { return lo; }
    public int hi() { return hi; }
    public boolean contains(int v) { return lo <= v && v <= hi; }
}
```

There are no setters, and the colleague says it is immutable. (a) Write a subclass and client code, using only a variable of static type `Interval`, that makes an "interval" whose accessors report `lo() > hi()`, and that makes `contains` change its answer over time. (b) Identify every rule of immutability the class breaks. (c) Rewrite it as a record that is genuinely immutable, and explain why each of your attacks now fails to compile.
--- solution
**(a)** The class is not `final` and its fields are `protected`, so a subclass can both add a mutator and override an accessor:

```java
class SneakyInterval extends Interval {
    public SneakyInterval(int lo, int hi) { super(lo, hi); }
    public void stretch(int d) { hi += d; }
    @Override public int lo() { return hi + 1; }
}

Interval i = new SneakyInterval(1, 5);
System.out.println(i.contains(5) + " " + i.lo() + " " + i.hi());   // true 6 5
((SneakyInterval) i).stretch(10);
System.out.println(i.contains(12) + " " + i.hi());                 // true 15
```

Running it prints `true 6 5` and then `true 15`. Code holding `i` as an `Interval` sees `lo() = 6 > hi() = 5`, which the constructor was supposed to make impossible, and sees `contains(12)` become true after construction. Any code that trusted `Interval` to be immutable (say, by using it as a `HashMap` key, or by checking `contains` once and relying on the answer) is now wrong.

**(b)** It breaks rule 2 (the class can be extended), rule 3 (fields are `protected`, not `private`, and not `final`), and in consequence rule 1 (a subclass supplies mutators). Overridable accessors also mean the class's own invariant cannot be trusted by its clients, even when its fields have not changed.

**(c)**

```java
record Interval(int lo, int hi) {
    Interval {
        if (lo > hi) throw new IllegalArgumentException("lo > hi");
    }
    boolean contains(int v) { return lo <= v && v <= hi; }
}
```

A record is implicitly `final`, so `class SneakyInterval extends Interval` is a compile error; its fields are `private final`, so `hi += d` could not compile even inside the record; and the generated accessors cannot be overridden by anyone else. The compact constructor establishes the invariant, and since there are no mutators the invariant then holds for ever. The general lesson, which carries straight into the next lesson on inheritance: **every non-final class is a promise to its subclasses**, and a class that wants guarantees about its behaviour must either forbid extension or design carefully for it.
:::

# Common mistakes
- Thinking `final` means immutable. A `final` field holding an `ArrayList` or an array is a fixed reference to a changeable object.
- Believing a missing modifier means public. It means package-private.
- Thinking `protected` is narrower than package-private. In Java it is wider: package access plus subclasses elsewhere.
- Writing a getter and setter for every field by reflex. A setter with no validation is a public field in disguise; prefer domain operations.
- Storing a caller's mutable object without copying it, or returning a private mutable field from a getter. Both are representation exposure.
- Validating an argument and then copying it. Copy first, then validate the copy.
- Assuming `Collections.unmodifiableList` copies. It is a read-only view; changes to the backing list show through.
- Forgetting that copies are shallow: copying a `List<int[]>` still shares the arrays.
- Calling `s.toUpperCase();` or `date.plusDays(1);` and ignoring the result. Methods on immutable objects return new objects.
- Comparing objects with `==`. It compares references; use `equals` for values.
- Overriding `equals` without `hashCode`, or using a mutable object as a `HashMap` key and then changing it.
- Leaving an "immutable" class non-final, so that a subclass can add state or override accessors.
- Using `%` for wrap-around arithmetic with possibly negative values; use `Math.floorMod`.

# Exam technique
- When asked to define encapsulation, name both halves: bundling data with the code that operates on it, and hiding the representation behind an interface. Then give the payoff: invariants can be enforced, and the representation can change without breaking clients.
- For "make this immutable", go through the five rules in order and label each change with the rule it satisfies. Examiners award marks for reasons.
- For "find the flaw", draw boxes and arrows, and write the exploit as real client code. Then write the repair. "It could be changed" earns little; "`t.getMembers().add("Eve")` adds a member without calling any `Team` method" earns the marks.
- When writing any class in an answer, write the invariant as a comment next to the fields. It shows you know what the methods must preserve, and it guides your own checks.
- Choose exception types precisely: `IllegalArgumentException` for a bad argument, `IllegalStateException` for a call the object's current state forbids, `UnsupportedOperationException` for a mutator on an unmodifiable collection.
- For output-prediction questions involving strings, remember every `String` method returns a new string; for collections, track which variables are aliases of which objects.
- Mention the OCaml contrast when it is relevant: it shows the examiner you see immutability as a design principle, not a Java keyword.

# Board notes
- University of Cambridge, Computer Science Tripos Part IA, Object-Oriented Programming (Michaelmas, 12 lectures, Dr R. Harle). The 2024 to 25 course page lists, under "Designing Classes": identifying classes, UML class diagrams, modularity, encapsulation/data hiding, immutability, access modifiers. "Pointers, References and Memory" covers references, the stack and heap, and pass-by-value. This lesson covers the encapsulation and immutability parts of both.
- The course is examined in Paper 1 (two OOP questions a year; past papers from 2014 to 2026 are on the department's past-papers page) and through the Java practical exercises.
- The recommended reading on the course page (Urma et al., *Real-World Software Development*; *Modern Java in Action*; Deitel, *Java How to Program*) is not free. Free alternatives: David Eck, *Introduction to Programming Using Java* (Javanotes 9), Chapter 5, and the Java Language Specification for exact rules on access, `final` and records.
- Records became a standard feature in Java 16; code in this lesson was run on OpenJDK 21. Some older past papers predate records, and their model answers write the class out in full; both are acceptable, but you must know the hand-written form.
- OCR A-level Computer Science (H446) mentions encapsulation as one of the features of object-oriented languages, usually as "private attributes with public methods". Cambridge expects much more: invariants, aliasing, defensive copying and the precise meaning of immutability.

# Connections
- Types, objects and classes: the previous lesson's classes, fields and constructors are what encapsulation organises.
- Inheritance and polymorphism (next): subclassing is the main threat to an immutable class's guarantees, which is why immutable classes are `final`; `protected` is the access level designed for subclasses.
- Interfaces and abstract classes: an interface is pure "public face" with no representation at all, encapsulation in its strongest form.
- Generics and collections: `List.of`, `List.copyOf` and the unmodifiable collections, and the `equals`/`hashCode` contract that hash-based collections rely on.
- Design patterns: Builder (a mutable helper that produces an immutable object), State, Decorator and Strategy all depend on hiding representation behind an interface.
- Foundations of Computer Science: OCaml values and records are immutable by default; persistent data structures such as functional queues and trees share structure exactly like the persistent stack.
- Concurrent and Distributed Systems (Part IB): immutable objects are safe to share between threads without locks.

# Summary
- Encapsulation hides a class's representation behind its interface. Make fields `private`, expose operations from the problem domain, and widen access only for a reason. Privacy is per class, not per object.
- A class invariant is established by every constructor and preserved by every public method; `private` fields are what make that induction a proof.
- Assignment and argument passing copy references, creating aliases. A private field that refers to a mutable object shared with outside code is representation exposure: fix it with defensive copies on the way in (copy, then check) and copies or unmodifiable views on the way out.
- `final` fixes a reference, not an object. An immutable class has no mutators, is `final`, has `private final` fields, has exclusive access to any mutable components, and is fully initialised by its constructor.
- Records give immutable value classes with accessors, `equals`, `hashCode` and `toString`; they are only shallowly immutable, so copy mutable components in a compact constructor.
- Immutable objects are easy to reason about, freely shareable, thread-safe and safe as hash keys; their cost is allocation, handled with structure sharing and mutable builders such as `StringBuilder`.

# Sources
- University of Cambridge Department of Computer Science and Technology, Object-Oriented Programming course page and syllabus, 2024 to 25 (lectures "Designing Classes" and "Pointers, References and Memory"): https://www.cl.cam.ac.uk/teaching/2425/OOProg/
- Computer Laboratory past exam papers for Object-Oriented Programming, Paper 1 Questions 3 and 4, 2014 to 2026: https://www.cl.cam.ac.uk/teaching/exams/pastpapers/t-Object-OrientedProgramming.html
- D. J. Eck, *Introduction to Programming Using Java*, Javanotes 9, Chapter 5 "Programming in the Large II: Objects and Classes" (free online): https://math.hws.edu/javanotes-swing/c5/index.html
- J. Gosling et al., *The Java Language Specification, Java SE 21 Edition*, §6.6 Access Control, §8.3.1.2 final Fields, §8.10 Record Classes: https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html
- J. Bloch, *Effective Java* (3rd edition), Items 15 to 17 (minimise accessibility, accessor methods, minimise mutability) and Item 50 (defensive copies). Not free; cited for the copy-then-check rule and the quoted advice.
- Foundations of Computer Science (OCaml) lessons in this app, for the comparison with OCaml records and persistent lists.
- All Java code in this lesson was compiled and run with OpenJDK 21; the OCaml snippets were run in the OCaml 4.14.1 toplevel; every output and count quoted was produced by those runs.

# Retrieval
Q: What are the two faces of a class that encapsulation separates?
A: The interface (public constructors and methods with their promised behaviour) and the representation (private fields and helpers).

Q: What does a member with no access modifier mean in Java?
A: Package-private: visible to all classes in the same package, and nowhere else.

Q: Can a method of class `Account` read the private field of another `Account` object?
A: Yes. Privacy in Java is per class, not per object.

Q: What is a class invariant, and how is it proved?
A: A property of the fields true whenever no method is running; proved by showing every constructor establishes it and every public method preserves it, with private fields ensuring nothing else can break it.

Q: What is representation exposure?
A: A private field referring to a mutable object that outside code also holds a reference to, so the object's state can be changed without calling its methods.

Q: In which order should a constructor copy and validate a mutable argument?
A: Copy first, then validate the copy, so the checked object is the stored one.

Q: What does `final` on a field guarantee?
A: That the field is assigned exactly once and the reference never changes; not that the referenced object cannot change.

Q: State the five rules for an immutable class.
A: No mutators; class cannot be extended; all fields private and final; exclusive access to mutable components (defensive copies); constructor fully establishes the state without letting `this` escape.

Q: What does a record generate automatically?
A: Private final fields, a canonical constructor, accessors named after the components, and `equals`, `hashCode` and `toString` based on all components.

Q: Why is a mutable object a dangerous `HashSet` element?
A: Changing it changes its hash code, so it sits in the wrong bucket and cannot be found by `contains`, though it is still in the set.

Q: What is the difference between `List.copyOf(xs)` and `Collections.unmodifiableList(xs)`?
A: `copyOf` makes an independent unmodifiable snapshot; `unmodifiableList` is a read-only view, so later changes to `xs` show through.

Q: How many characters are copied in total by appending one character to a string with `+` 1000 times?
A: $1 + 2 + \dots + 1000 = 500{,}500$; use `StringBuilder` instead.

# Questions
::: q mcq d1 id=enc-01 sec=1
Which statement best describes encapsulation?
- [ ] Every field has a getter and a setter, so that other classes can use it safely.
- [x] A class bundles its data with the code that operates on it and hides the representation behind a public interface.
- [ ] All the classes of a program are kept in one package so that they can see one another.
- [ ] Every object is immutable once its constructor has finished.
--- explanation
Encapsulation is bundling plus hiding: outside code uses the interface and cannot depend on the representation. Getters and setters for every field expose the representation rather than hiding it. Packages are a separate (coarser) tool. Immutability is a stronger property that encapsulation helps you achieve, not the definition of encapsulation.
:::

::: q mcq d1 id=enc-02 sec=2 kind=detail
A field is declared `int size;` with no access modifier. Where can it be accessed?
- [ ] Anywhere in the program.
- [x] Only in classes in the same package.
- [ ] Only in the same class.
- [ ] Only in the same class and its subclasses, wherever they are.
--- explanation
No modifier means package-private. It is not public (a common assumption from other languages), not private, and it is not `protected`, which would add subclasses in other packages.
:::

::: q mcq d2 id=enc-03 sec=2 kind=detail
Class `A` in package `p` declares `protected int k;`. Which of these classes can read `k` directly from an `A` object it has created?
- [ ] Only subclasses of `A`, in any package.
- [ ] Only classes in package `p` that are subclasses of `A`.
- [x] Any class in package `p`, whether or not it is a subclass.
- [ ] No class except `A` itself.
--- explanation
`protected` means package access plus access from subclasses in other packages, so any class in `p` can read it. The first option ignores the package part; the second wrongly requires both conditions. (A subclass in another package has the extra restriction that it may use `k` only through references of its own type, a subtlety beyond Part IA.)
:::

::: q mcq d2 id=enc-04 sec=2
Inside class `Account`, whose field `balance` is `private`, a method reads `other.balance` where `other` is a parameter of type `Account`. What happens?
- [ ] Compile error: `balance has private access in Account`.
- [ ] It compiles, but throws an `IllegalAccessError` at run time.
- [x] It compiles and runs: privacy in Java is per class, so code in `Account` can access the private fields of any `Account`.
- [ ] It compiles only if `other == this`.
--- explanation
Access is checked statically, by class. That error message appears only when the access is written in a *different* class. There is no run-time check of this kind, and Java has no notion of "private to this object".
:::

::: q mcq d2 id=enc-05 sec=3
An invariant of class `C` is proved by showing that every constructor establishes it and every public method preserves it. Why is it essential that the fields involved are `private`?
- [ ] Because private fields are faster to access.
- [ ] Because the compiler checks invariants on private fields automatically.
- [x] Because otherwise outside code could change the fields directly, a step the proof never checked, so the induction would not cover every change.
- [ ] Because private fields cannot be changed at all after construction.
--- explanation
The proof is an induction over every operation that can change the state. Private fields guarantee that the only such operations are the class's own methods. Java does not check invariants for you, private fields can certainly change (through the class's methods), and speed is irrelevant.
:::

::: q numeric d1 id=enc-06 sec=3 answer=13 tol=0
A class `Basket` has invariant $0 \le \text{items} \le 50$ and a method `add(int k)` whose precondition is $k \ge 1$ and $\text{items} + k \le 50$. If a basket currently holds 37 items, what is the largest `k` that `add` may accept?
--- explanation
The precondition requires $37 + k \le 50$, so $k \le 13$. Accepting 14 would make the count 51 and break the invariant.
:::

::: q mcq d2 id=enc-07 sec=3
A student adds `public void setBalance(int b) { balance = b; }` to the `Account` class from the lesson, whose invariant is $\text{balance} \ge 0$. What is the main design problem?
- [ ] It does not compile because `balance` is private.
- [x] Any caller can now break the invariant, and the method exposes the representation; domain operations such as `deposit` and `withdraw` should be used instead.
- [ ] It makes `Account` immutable.
- [ ] Setters must be `static`.
--- explanation
The method is inside the class, so it compiles. It assigns without checking, so `setBalance(-500)` breaks the invariant, and it fixes the representation into the interface. It does the opposite of making the class immutable. Setters are instance methods.
:::

::: q numeric d2 id=enc-08 sec=4 answer=4 tol=0
Using the leaky `Team` class from the lesson (constructor stores the list it is given; `getMembers()` returns the field), what does `t.size()` return after this code?

```java
List<String> names = new ArrayList<>(List.of("A", "B", "C"));
Team t = new Team(names);
names.add("D");
t.getMembers().add("E");
names.remove(0);
```
--- explanation
There is only one list. It starts with 3 elements, `names.add` makes 4, the getter's alias adds a fifth, and `names.remove(0)` takes one away: 4. Running the code confirms 4.
:::

::: q mcq d2 id=enc-09 sec=4 kind=detail
What does this print?

```java
List<String> b = new ArrayList<>(List.of("p"));
List<String> v = Collections.unmodifiableList(b);
List<String> c = List.copyOf(b);
b.add("q");
b.remove("p");
System.out.println(v + " " + c);
```
- [ ] `[p] [p]`
- [x] `[q] [p]`
- [ ] `[q] [q]`
- [ ] It throws `UnsupportedOperationException`.
--- explanation
`v` is a read-only *view* of `b`, so it shows `b`'s current contents, `[q]`. `c` is an independent snapshot taken when `b` was `[p]`. Nothing throws, because the mutators were called on `b`, which is an ordinary `ArrayList`; only calls through `v` or `c` would throw.
:::

::: q mcq d3 id=enc-10 sec=4 kind=detail
A constructor receives a mutable `List<String>` argument, checks that it has no duplicates, then stores `List.copyOf(arg)`. Why is the order "check, then copy" a flaw?
- [ ] `List.copyOf` removes duplicates, so the check is pointless.
- [ ] The check must be made on the caller's list for efficiency.
- [x] Another thread could change the caller's list between the check and the copy, so the stored list might never have been checked; copy first and check the copy.
- [ ] Constructors may not call methods on their arguments.
--- explanation
This is the time-of-check to time-of-use problem. Checking the copy guarantees that the stored object is the one checked, because nobody else holds a reference to it. `List.copyOf` keeps duplicates, efficiency is not the issue, and constructors may call methods freely.
:::

::: q mcq d3 id=enc-11 sec=4
A class stores `private final List<int[]> rows = List.copyOf(arg);` and returns `rows` from a getter. Which statement is true?
- [ ] The class's state is now fully protected, because the list is unmodifiable.
- [x] Callers cannot add or remove rows, but anyone holding one of the original arrays (or getting it from the list) can still change its elements, because the copy is shallow.
- [ ] `List.copyOf` copies each array, so the class is immutable.
- [ ] It does not compile, because arrays cannot be stored in lists.
--- explanation
`List.copyOf` copies references to the elements, not the elements. Arrays are mutable, so a deep copy (cloning each array in and out) is needed. Arrays are objects and can be stored in lists.
:::

::: q mcq d1 id=enc-12 sec=5 kind=detail
Which one of these lines fails to compile, given `final List<String> fl = new ArrayList<>();` and `final int[] arr = {1, 2, 3};`?
- [ ] `fl.add("x");`
- [ ] `arr[0] = 99;`
- [x] `fl = new ArrayList<>();`
- [ ] `fl.clear();`
--- explanation
`final` forbids reassigning the reference, so only the third line is rejected (`cannot assign a value to final variable fl`). The objects referred to remain mutable, so adding, clearing and writing array elements are all allowed.
:::

::: q mcq d2 id=enc-13 sec=5
What does this print?

```java
String s = "ox";
String u = s;
s.concat("ford");
u = u + "en";
System.out.println(s + " " + u);
```
- [ ] `oxford oxforden`
- [ ] `oxford oxen`
- [x] `ox oxen`
- [ ] `oxen oxen`
--- explanation
`concat` returns a new string, which is discarded, so `s` is still `ox`. `u + "en"` builds a new string `oxen` and `u` is made to refer to it; `s` still refers to the original `ox`. The last option wrongly assumes `s` and `u` are aliases of a changeable object.
:::

::: q mcq d2 id=enc-14 sec=5
An immutable class has only `private final` fields and no mutators, but it is not declared `final`. What is the danger?
- [ ] Its fields could be reassigned by other classes in the package.
- [x] A subclass can add mutable state or override its methods, so code holding a reference of the immutable type may see behaviour change over time.
- [ ] Its `equals` method will stop working.
- [ ] Nothing: `private final` fields are enough for immutability.
--- explanation
Rule 2 exists because of subclassing: an object of the subclass *is* an object of the supposedly immutable type, and it can behave mutably (the stretch problem shows this). Private fields cannot be reassigned from outside, and `equals` is unaffected unless overridden.
:::

::: q numeric d1 id=enc-15 sec=5 answer=-3 tol=0
Using the lesson's `Fraction` constructor (which makes the denominator positive and divides by the gcd), what is the stored numerator of `new Fraction(18, -24)`?
--- explanation
The denominator is negative, so both signs flip: $-18 / 24$. Then $\gcd(18, 24) = 6$, giving $-3/4$. The numerator is $-3$.
:::

::: q mcq d1 id=enc-16 sec=6 kind=detail
Given `record Point(int x, int y) {}` and `Point p = new Point(1, 2);`, which is correct?
- [ ] `p.getX()` returns 1 and `p.toString()` is `(1, 2)`.
- [x] `p.x()` returns 1 and `p.toString()` is `Point[x=1, y=2]`.
- [ ] `p.x` can be assigned from outside because record fields are public.
- [ ] `p.x()` returns 1 and `p.toString()` is `Point@1b6d3586`.
--- explanation
Record accessors are named after the components with no `get` prefix, and the generated `toString` has the form `Point[x=1, y=2]`. Record fields are `private final`. The `ClassName@hash` form is `Object`'s default `toString`, which records override.
:::

::: q mcq d2 id=enc-17 sec=6
In a record's compact constructor `Squad { players = List.copyOf(players); }`, what does the assignment change?
- [ ] The field `players`, after it has been set to the caller's list.
- [x] The constructor parameter `players`; the field is assigned from the parameter's final value after the compact constructor body finishes.
- [ ] Nothing: assignments in compact constructors are ignored.
- [ ] It is a compile error, because record fields are final.
--- explanation
In a compact constructor the names refer to the parameters, which may be reassigned; the fields are then assigned automatically from them. That is why this one line closes the representation-exposure hole. Assigning to `this.players` inside a compact constructor *would* be an error.
:::

::: q numeric d2 id=enc-18 sec=6 answer=5 tol=0 kind=detail
A mutable point class has `hashCode() = 31 * x + y`, and a new `HashSet` has 16 buckets, the bucket being the hash code mod 16 for small hash codes. Into which bucket is `new MPoint(2, 7)` placed?
--- explanation
$31 \times 2 + 7 = 69$ and $69 \bmod 16 = 5$. If `x` were then changed to 3, the hash code would become 100, bucket 4, and the object would be lost to `contains`, as in the lesson.
:::

::: q mcq d2 id=enc-19 sec=6
A class overrides `equals` to compare its single field `x`, but does not override `hashCode`. Two objects with `x = 1` are added to a new `HashSet`. What is the size of the set, in practice?
- [ ] 1, because `equals` says they are equal.
- [x] 2, because they almost certainly have different identity hash codes, land in different buckets, and are never compared with `equals`.
- [ ] 0, because the add fails.
- [ ] It does not compile.
--- explanation
`HashSet` uses `hashCode` first to choose a bucket, and `Object`'s `hashCode` is based on identity. Running this gives size 2. The contract "equal objects have equal hash codes" is broken, and this is the symptom. It compiles without complaint.
:::

::: q numeric d2 id=enc-20 sec=7 answer=15150 tol=0
A loop runs `s = s + "abc";` 100 times, starting from the empty string. Assuming each `+` copies all characters of the new string, how many characters are copied in total?
--- explanation
After iteration $i$ the string has $3i$ characters, so the total is $3(1 + 2 + \dots + 100) = 3 \times 5050 = 15{,}150$. The work grows quadratically; a `StringBuilder` would do it in about 300 character copies plus occasional resizing.
:::

::: q mcq d2 id=enc-21 sec=7
Which of these is **not** a benefit of making a class immutable?
- [ ] Instances can be shared between threads without locking.
- [ ] Instances can be returned from getters without defensive copies.
- [x] Changing one field of a large instance is cheaper, because only that field is copied.
- [ ] Instances are safe to use as `HashMap` keys.
--- explanation
The reverse is true: a "change" to an immutable object builds a new object, which can mean copying a large structure. That cost is the main drawback, managed by structure sharing or mutable builders. The other three are standard benefits.
:::

::: q mcq d2 id=enc-22 sec=8
An exam question shows a class with a private array field and a getter returning it, and asks you to "explain the flaw". Which answer earns the most marks?
- [ ] "The array is not final."
- [ ] "Arrays should not be used in classes."
- [x] "The getter returns the field's own reference, so a caller can write `obj.getData()[0] = -1;` and change the object without calling its methods; return `data.clone()` instead (and clone in the constructor too)."
- [ ] "The class should implement `Cloneable`."
--- explanation
The method from the lesson: name the alias, write the concrete exploit, then give the repair in both directions. Making the field `final` would not stop element writes; avoiding arrays is not an explanation; implementing `Cloneable` concerns cloning the whole object, not protecting its field.
:::

::: q numeric d2 id=enc-23 sec=5 answer=20 tol=0 kind=detail
Using the worked example's `Time24`, which stores minutes since midnight and uses `Math.floorMod(m + d, 1440)`, what hour does `Time24.of(21, 40).plusMinutes(-1500)` show?
--- explanation
$21 \times 60 + 40 = 1300$, and $1300 - 1500 = -200$. `Math.floorMod(-200, 1440)` is $1240$, which is 20:40, so the hour is 20 (25 hours earlier is one hour earlier on the clock). With `%` instead, the result would be $-200$, breaking the invariant.
:::

::: q mcq d3 id=enc-24 sec=7 kind=detail
With the worked example's persistent stack, starting with no nodes allocated, the code runs `e = push(push(push(EMPTY, 4), 5), 6)`, then `f = push(pop(e), 7)`, then `g = push(pop(pop(e)), 8)`. How many nodes have been allocated, and what is `g`?
- [ ] 9 nodes; `g` is `[8, 4]`.
- [x] 5 nodes; `g` is `[8, 4]`.
- [ ] 5 nodes; `g` is `[8, 6, 5, 4]`.
- [ ] 3 nodes; `g` is `[8, 4]`.
--- explanation
`e` allocates 3 nodes, `[6, 5, 4]`. `pop` allocates nothing, so `f` adds one node on top of the shared `[5, 4]`, and `g` adds one on top of the shared `[4]`: 5 nodes in all. Running the instrumented code prints `5`. Nine would be the count if each stack were copied; `[8, 6, 5, 4]` forgets the two pops.
:::

::: q written d2 id=enc-25 sec=5 marks=6
This class is meant to be immutable. Identify every way it fails, then rewrite it so that it is genuinely immutable, explaining each change.

```java
public class Student {
    public String name;
    private int[] marks;
    public Student(String name, int[] marks) { this.name = name; this.marks = marks; }
    public int[] getMarks() { return marks; }
    public void setName(String n) { name = n; }
}
```
--- markscheme
- B1 Identifies that `name` is public and non-final, and `setName` is a mutator.
- B1 Identifies that the constructor stores the caller's array (exposure on the way in).
- B1 Identifies that `getMarks` returns the internal array (exposure on the way out).
- B1 Identifies that the class is not `final`, so a subclass could add mutable behaviour.
- B1 Rewrite: `final class`, `private final` fields, no setter, `marks.clone()` in the constructor and in the getter (or an unmodifiable list).
- B1 Gives a reason for each change, linked to the rules of immutability.
--- model
Faults: (1) `name` is `public` and not `final`, so anyone can reassign it; (2) `setName` is a mutator; (3) the constructor stores the caller's array, so `m[0] = 0` in the caller changes the student; (4) `getMarks` returns the internal array, so `s.getMarks()[0] = 100` changes the student; (5) the class is not `final`, so a subclass could add state or override `getMarks`. (`String` is immutable, so `name` needs no copy.)

```java
public final class Student {
    private final String name;
    private final int[] marks;
    public Student(String name, int[] marks) {
        this.name = Objects.requireNonNull(name);
        this.marks = marks.clone();          // copy in
    }
    public String name() { return name; }
    public int[] getMarks() { return marks.clone(); }   // copy out
}
```

Each change: `final class` stops subclasses (rule 2); `private final` fields hide the representation and fix each reference (rule 3); removing `setName` removes the only mutator (rule 1); the two clones give the class exclusive access to its array (rule 4); the constructor assigns every field (rule 5). Any validation of `marks` (for example, that each mark is between 0 and 100) should be done on the clone.
--- explanation
The array holes are the ones most candidates miss: no setter for `marks` exists, but the object can still be changed through the two aliases.
:::

::: q written d3 id=enc-26 sec=4 marks=5
A `Playlist` class keeps `private final ArrayList<String> songs;`, has a constructor `Playlist(ArrayList<String> s) { songs = s; }`, a method `add(String t)` that refuses to add a song already present, and a getter `getSongs()` that returns `songs`. The invariant is "no song appears twice". Write client code that breaks the invariant in two different ways, then repair the class so that it keeps the invariant while still allowing `add`.
--- markscheme
- B1 First exploit through the constructor alias: keep the list passed in and add a duplicate to it.
- B1 Second exploit through the getter alias: `p.getSongs().add(x)` where `x` is already present.
- B1 Constructor repair: copy the argument into a new `ArrayList` and then check it for duplicates (copy, then check).
- B1 Getter repair: return an unmodifiable view or a copy, with the trade-off stated.
- B1 Explains why the field must stay private and why `final` alone did not help.
--- model
Exploits:

```java
ArrayList<String> mine = new ArrayList<>(List.of("Alpha"));
Playlist p = new Playlist(mine);
mine.add("Alpha");                  // 1: through the constructor alias
p.getSongs().add("Alpha");          // 2: through the getter alias
```

Each adds a duplicate without calling `p.add`, so the duplicate check never runs.

Repair:

```java
class Playlist {
    private final ArrayList<String> songs;        // invariant: no duplicates
    public Playlist(List<String> s) {
        songs = new ArrayList<>(s);                // copy first
        if (new HashSet<>(songs).size() != songs.size())
            throw new IllegalArgumentException("duplicate song");   // then check the copy
    }
    public void add(String t) {
        if (songs.contains(t)) throw new IllegalArgumentException("already present");
        songs.add(t);
    }
    public List<String> getSongs() { return Collections.unmodifiableList(songs); }
}
```

The getter returns a read-only view: cheap, and callers see later additions, but cannot add. Returning `new ArrayList<>(songs)` would also be correct and gives a stable snapshot at the cost of a copy each time. `final` on the field did not help, because the attacks never reassigned the field; they changed the list it refers to.
--- explanation
Because the class must stay mutable (it has `add`), a fully unmodifiable list cannot be stored; the copy is made into a fresh `ArrayList` that only the class can reach.
:::

::: q written d2 id=enc-27 sec=3 marks=5
A `Thermostat` has a private field `target` with intended invariant $5 \le \text{target} \le 30$. Its methods are: a constructor setting `target = 20`; `up()`, which does `if (target < 30) target++;`; `down()`, which does `if (target > 5) target--;`; and `setTarget(int t) { target = t; }`. State the proof obligations, show which methods meet them, and fix the one that does not, justifying your choice of exception.
--- markscheme
- B1 States the obligations: every constructor establishes the invariant; every public method preserves it, assuming it holds on entry.
- B1 Constructor: 20 lies in $[5, 30]$.
- B1 `up` and `down`: correct case analysis (for `up`, if $\text{target} < 30$ then $\text{target} + 1 \le 30$ and the lower bound still holds; otherwise unchanged; `down` symmetric).
- B1 Identifies `setTarget` as breaking the invariant, for example `setTarget(100)`.
- B1 Fix: check $5 \le t \le 30$ before assigning and throw `IllegalArgumentException` (the argument is at fault, not the object's state).
--- model
Obligations: the constructor must establish $5 \le \text{target} \le 30$, and each public method, started in a state satisfying it, must end in one satisfying it. Because `target` is private, these are the only ways it changes.

The constructor sets 20, and $5 \le 20 \le 30$. For `up()`: if $\text{target} < 30$, then since `target` is an integer, $\text{target} \le 29$, so after incrementing $6 \le \text{target} \le 30$; otherwise nothing changes. `down()` is symmetric: if $\text{target} > 5$ then $\text{target} \ge 6$ and after decrementing $5 \le \text{target} \le 29$. `setTarget(100)` sets 100, breaking the invariant.

```java
public void setTarget(int t) {
    if (t < 5 || t > 30) throw new IllegalArgumentException("target out of range: " + t);
    target = t;
}
```

`IllegalArgumentException` is right because the problem is the caller's argument; `IllegalStateException` would suggest the thermostat itself was in a state that forbade the call, which it was not. (This is a case where a validating setter is reasonable: setting a target is a genuine domain operation.)
--- explanation
Note the silent saturation in `up` and `down` (they do nothing at the limits). That is a design choice that preserves the invariant; throwing would also be acceptable if documented.
:::
