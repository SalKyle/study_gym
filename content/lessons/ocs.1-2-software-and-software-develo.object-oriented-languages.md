---
id: ocs.1-2-software-and-software-develo.object-oriented-languages
title: Object-oriented languages
version: 1
updated: 2026-12-29
minutes: 110
---
# Objectives
- Define **class**, **object**, **attribute** and **method**, and explain instantiation and the role of the constructor.
- Explain **encapsulation**: private attributes, public methods, getters and setters, and why validation inside a setter protects an object.
- Explain **inheritance**: superclasses and subclasses, what a subclass inherits, adding to it, and calling the superclass with `super`.
- Explain **polymorphism**: overriding, and overloading where a language supports it, and how the method that runs is chosen by the object's class.
- Read, trace and write classes in **OCR pseudocode** (`class`, `endclass`, `private`, `public`, `procedure new`, `inherits`, `super.new`, `new`), and translate them into Python.
- Explain what an object variable holds (a **reference**) and predict the effect of copying a reference.
- Evaluate the object-oriented paradigm: its advantages and disadvantages, and when it suits a problem.

# Prerequisites
- Procedural programming: variables, selection, iteration, functions and procedures with parameters (lesson: Programming paradigms and procedural languages).
- The outline of the object-oriented paradigm in that lesson: it sits under imperative programming.
- Useful but not essential: addressing modes, for the section on references (lesson: Addressing modes).

# Why object-oriented programming matters
Imagine writing a game with fifty enemies, each with a position, a health value and a way of moving. In procedural style you might keep fifty-element arrays: `x[ ]`, `y[ ]`, `health[ ]`, `kind[ ]`, and write procedures such as `moveEnemy(i)` that look up element `i` in every array and use a long `if` to decide how each kind of enemy moves. It works, but it is fragile. Any procedure anywhere can change `health[7]` to $-300$. Adding a new kind of enemy means finding every `if kind == ...` in the program and adding a branch. The data for one enemy is scattered across four arrays, held together only by an index.

Object-oriented programming (OOP) reorganises the same program around the **things** in it. You write one **class**, `Enemy`, which says that every enemy has a position and a health value, and which contains the code that moves an enemy and damages it. Then you create fifty **objects** from that class. Each object holds its own data, and the only way to change an enemy's health is to call one of its methods, which can refuse an impossible value. A new kind of enemy is a new class that **inherits** everything from `Enemy` and changes only how it moves; the main loop calls `move()` on every enemy and each one moves in its own way, without a single `if` on the kind. That last trick, one call behaving differently for different objects, is **polymorphism**, and it is the most powerful idea in this lesson.

OOP is the dominant way large software is organised. Java, C#, C++, Python, Swift, Kotlin and JavaScript all support it, and the Android and iOS app frameworks, most game engines and almost every graphical user interface library are built from classes. Even when you write a short Python script, you use objects constantly: a list is an object of class `list`, and `marks.append(7)` calls the `append` method of that object.

The OCR A-level Computer Science specification (H446), section 1.2.4, *Types of programming language*, ends with "object-oriented languages", naming seven terms: **classes, objects, methods, attributes, inheritance, encapsulation and polymorphism**. OCR's guidance says you should be familiar with these and be able to read and write object-oriented code in its pseudocode. Questions appear in Component 01 (definitions, explanations, writing or completing a class) and Component 02, where problem-solving questions often supply a class and ask you to extend it, trace it or use it. Your programming project (the NEA) is also a natural place to use classes.

Pause and predict: in the game above, a new kind of enemy, a `Ghost` that can move through walls, must be added. List the parts of the procedural program you would need to change. Then guess how many parts of the object-oriented version would change.

In the procedural version, every procedure with an `if kind == ...` branch must change. In the object-oriented version, you write one new class and change nothing else. Keep that comparison in mind; it is the heart of the "why OOP" exam answer.

# Classes and objects
A **class** is a **template** (or blueprint) that defines the **attributes** (data) and **methods** (behaviour) that every object of that kind will have. A class does not hold any particular data itself; it describes what each object will hold and do.

An **object** is an **instance** of a class: a particular thing built from the template, with its own values for the attributes. Creating an object is called **instantiation**. One class can be used to create as many objects as needed, and each object's attributes are separate from every other object's.

The classic analogy: a class is like the architect's plan for a house; objects are the houses built from it. Every house built from the plan has a front door, but each door can be painted a different colour, and painting one does not paint the others.

## A first class in OCR pseudocode
OCR's pseudocode writes a class like this.

```text
class Account
    private owner
    private balance

    public procedure new(givenOwner, opening)
        owner = givenOwner
        balance = 0
        if opening > 0 then
            balance = opening
        endif
    endprocedure

    public function getBalance()
        return balance
    endfunction

    public function deposit(amount)
        if amount > 0 then
            balance = balance + amount
            return true
        endif
        return false
    endfunction

    public function withdraw(amount)
        if amount > 0 and amount <= balance then
            balance = balance - amount
            return true
        endif
        return false
    endfunction
endclass
```

The class has two **attributes**, `owner` and `balance`, and four **methods**: `new`, `getBalance`, `deposit` and `withdraw`. The words `private` and `public` control who can use each member; they are the subject of the section on encapsulation.

## The constructor and instantiation
The method called `new` is the **constructor**. It runs automatically, once, when an object is created, and its job is to give the new object's attributes their starting values. In OCR pseudocode an object is created with the keyword `new` followed by the class name and the constructor's arguments:

```text
myAccount = new Account("Holy", 100)
```

This does three things. It allocates memory for a new `Account` object (space for its `owner` and `balance`), runs the constructor with `givenOwner = "Holy"` and `opening = 100`, so `owner` becomes `"Holy"` and `balance` becomes 100, and stores in `myAccount` a **reference** to the new object (more on references later).

A second line creates a completely separate object:

```text
yourAccount = new Account("Sam", 0)
```

Now there are two `Account` objects, each with its own `owner` and `balance`. Depositing into one does not change the other.

## The same class in Python
Python spells the same ideas differently, and you need to translate in both directions.

```python
class Account:
    def __init__(self, givenOwner, opening):   # the constructor
        self.__owner = givenOwner
        self.__balance = 0
        if opening > 0:
            self.__balance = opening

    def getBalance(self):
        return self.__balance

    def deposit(self, amount):
        if amount > 0:
            self.__balance = self.__balance + amount
            return True
        return False

    def withdraw(self, amount):
        if amount > 0 and amount <= self.__balance:
            self.__balance = self.__balance - amount
            return True
        return False

myAccount = Account("Holy", 100)    # no "new" keyword in Python
```

| OCR pseudocode | Python |
|---|---|
| `class Account ... endclass` | `class Account:` and indentation |
| `public procedure new(...)` | `def __init__(self, ...):` |
| `x = new Account(...)` | `x = Account(...)` |
| attribute `balance` inside a method | `self.__balance` (or `self.balance`) |
| `private` | a leading double underscore, a convention rather than a strict rule |
| `class Savings inherits Account` | `class Savings(Account):` |
| `super.new(...)` | `super().__init__(...)` |

Python's `self` is the object the method was called on. OCR pseudocode leaves it out: inside a method, a bare attribute name such as `balance` means "this object's balance". Java and C# use the keyword `this` for the same purpose.

Pause and predict: after `a = new Account("Ana", -20)`, what is `a.getBalance()`? Read the constructor before answering.

It is 0: the constructor sets `balance` to 0 and only replaces it if `opening` is positive. The class refuses to create an account with a negative balance, which is the first hint of why we hide data inside objects.

# Attributes and methods
An **attribute** is a data item that belongs to an object: a variable defined in the class, of which each object has its own copy. Attributes describe the object's **state**. Some books call them properties, fields, member variables or instance variables; OCR uses **attribute**.

A **method** is a subroutine (a procedure or a function) defined in a class, which describes the object's **behaviour**. Methods can read and change the object's own attributes. A method is called on a particular object using dot notation:

```text
myAccount.deposit(50)
print(myAccount.getBalance())
```

The first line runs `deposit` with `amount = 50` *on the object `myAccount`*, so it is `myAccount`'s balance that changes. The second line calls `getBalance` on the same object and prints the result.

A method that returns a value is written as a `function` in OCR pseudocode; a method that only does something is a `procedure`. The constructor `new` is always a procedure.

## The state of an object changes over time
Tracing a sequence of method calls is a common exam task. Using the `Account` class:

| Call | Returned | `balance` afterwards |
|---|---|---|
| `a = new Account("Holy", 100)` | (an object) | 100 |
| `a.deposit(50)` | true | 150 |
| `a.withdraw(200)` | false | 150 |
| `a.withdraw(30)` | true | 120 |
| `a.deposit(-5)` | false | 120 |

The withdrawal of 200 is refused because it exceeds the balance; the negative deposit is refused because the amount is not positive. Every one of these values was checked by running the Python version.

## Getters and setters
Methods that only read or write a single attribute have names:

- A **getter** (accessor) returns the value of an attribute, for example `getBalance()`.
- A **setter** (mutator) changes the value of an attribute, usually after checking that the new value is valid.

Here is a class whose setter validates its input. A thermostat's target temperature must be between 5 and 30 degrees inclusive.

```text
class Thermostat
    private room
    private target

    public procedure new(givenRoom)
        room = givenRoom
        target = 18
    endprocedure

    public function getTarget()
        return target
    endfunction

    public function setTarget(t)
        if t >= 5 and t <= 30 then
            target = t
            return true
        else
            return false
        endif
    endfunction
endclass
```

With `th = new Thermostat("Kitchen")`, the calls `th.setTarget(21)`, `th.setTarget(35)`, `th.setTarget(5)`, `th.setTarget(4.5)` and `th.setTarget(30)` return true, false, true, false, true, and the target after each is 21, 21, 5, 5, 30. The boundary values 5 and 30 are accepted because the test uses `>=` and `<=`.

Not every attribute needs a getter or a setter. An account's balance has a getter, but no `setBalance`: the only ways to change it are `deposit` and `withdraw`, which keep the account's rules. Choosing which methods to provide is part of designing a class.

# Encapsulation
**Encapsulation** has two parts, and a full answer mentions both.

1. **Bundling**: the attributes and the methods that act on them are kept together in one unit, the class.
2. **Information hiding**: the attributes are made **private**, so they can only be accessed or changed through the object's **public** methods.

A **private** member can be used only by code inside the class. A **public** member can be used by any code that has the object. In OCR pseudocode, attributes are normally `private` and methods normally `public`. A private method (a helper used only inside the class) is also possible.

So, outside the class,

```text
myAccount.balance = 1000000
```

is not allowed: `balance` is private. The only way to change the balance is to call `deposit` or `withdraw`, which apply the rules. In Python, trying to read `myAccount.__balance` from outside the class raises an `AttributeError` (Python renames double-underscore attributes, a mechanism called name mangling, though a determined programmer can still reach them; Python relies on convention, while Java and C# enforce `private` in the compiler).

## Why hide data?
- **Validity (integrity)**: the object can never be put into an invalid state, because every change goes through a method that checks it. A thermostat target can never be 35; a balance can never be negative.
- **Reduced coupling**: other code depends only on the public methods (the class's **interface**), not on how the data is stored. The class's author can change the inside, for example storing the balance in pence instead of pounds, without breaking any other code, as long as the methods behave the same.
- **Easier testing and debugging**: if an attribute has a wrong value, the bug must be in one of the class's own methods, a small, known set of places to look.
- **Teamwork**: a programmer can use a class written by someone else knowing only its public methods, without reading or understanding its insides. Large projects divide work this way.

A useful picture is a vending machine. You can press buttons and insert coins (its public methods), but you cannot reach in and take a can or change the price (its private state). The machine's rules always apply, and the engineer can redesign the mechanism inside without changing the buttons.

Pause and predict: a class `Student` has a public attribute `age`. Give one way a program could misuse it, and the change to the class that prevents it.

Any code could write `s.age = -4`. Make `age` private and give a setter that refuses values outside a sensible range (or no setter at all, with the age set once in the constructor).

# Inheritance
**Inheritance** is a relationship between two classes in which a **subclass** (child class, derived class) takes on all the attributes and methods of a **superclass** (parent class, base class), and can then **add** its own attributes and methods and **override** (redefine) inherited methods.

Inheritance models an **"is a"** relationship. A savings account *is an* account; a dog *is an* animal; a circle *is a* shape. If the sentence "every X is a Y" is true, X can sensibly inherit from Y.

## Inheritance in OCR pseudocode
OCR writes inheritance with the keyword `inherits`, and calls the superclass's version of a method with `super.`:

```text
class SavingsAccount inherits Account
    private rate

    public procedure new(givenOwner, opening, givenRate)
        super.new(givenOwner, opening)
        rate = givenRate
    endprocedure

    public procedure addInterest()
        deposit(getBalance() * rate)
    endprocedure

    public function withdraw(amount)
        if getBalance() - amount < 50 then
            return false
        endif
        return super.withdraw(amount)
    endfunction
endclass
```

Read it line by line.

- `class SavingsAccount inherits Account`: every `SavingsAccount` object has everything an `Account` has (`owner`, `balance`, `getBalance`, `deposit`, `withdraw`).
- It **adds** an attribute, `rate`, and a method, `addInterest`.
- Its constructor first calls **`super.new(givenOwner, opening)`**, which runs `Account`'s constructor to set up the inherited attributes, then sets the new attribute. This is the standard pattern: let the superclass initialise what it owns.
- It **overrides** `withdraw`: a savings account refuses any withdrawal that would leave less than 50. If the withdrawal is allowed, it calls `super.withdraw(amount)`, reusing the superclass's checks and its update of the balance rather than copying them.

Notice that `SavingsAccount`'s methods use `getBalance()` and `deposit(...)` rather than touching `balance`. That is because `balance` is **private to `Account`**: even a subclass cannot access it directly. (Some languages provide a third level, **protected**, which allows subclasses in; OCR pseudocode uses only `public` and `private`.)

Tracing `s = new SavingsAccount("Sam", 120, 0.02)`:

| Call | Effect | Balance |
|---|---|---|
| `new SavingsAccount("Sam", 120, 0.02)` | `super.new` sets balance 120; rate 0.02 | 120 |
| `s.addInterest()` | deposits $120 \times 0.02 = 2.4$ | 122.4 |
| `s.withdraw(80)` | $122.4 - 80 = 42.4 < 50$, so returns false | 122.4 |
| `s.withdraw(70)` | $122.4 - 70 = 52.4 \geq 50$, so `super.withdraw(70)` returns true | 52.4 |

## Class diagrams
Inheritance is drawn in a **class diagram** with an arrow (an open triangle head in the UML standard) from the subclass to the superclass. Each class box has three parts: the class name, the attributes, the methods. A minus sign marks private members and a plus sign public ones.

::: viz svg | A class diagram for the account classes. Read the arrows as "is a": a SavingsAccount is an Account, and so is a CurrentAccount. Notice what each subclass box lists: only what it adds or overrides. Everything else (owner, balance, deposit) is inherited and not repeated.
<svg viewBox="0 0 640 380" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif" font-size="13">
<rect x="200" y="10" width="240" height="160" rx="6" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="320" y="32" fill="currentColor" text-anchor="middle" font-weight="700">Account</text>
<line x1="200" y1="42" x2="440" y2="42" stroke="currentColor"/>
<text x="212" y="62" fill="currentColor" font-family="ui-monospace, monospace" font-size="12">- owner</text>
<text x="212" y="80" fill="currentColor" font-family="ui-monospace, monospace" font-size="12">- balance</text>
<line x1="200" y1="90" x2="440" y2="90" stroke="currentColor"/>
<text x="212" y="108" fill="currentColor" font-family="ui-monospace, monospace" font-size="12">+ new(givenOwner, opening)</text>
<text x="212" y="125" fill="currentColor" font-family="ui-monospace, monospace" font-size="12">+ getBalance()</text>
<text x="212" y="142" fill="currentColor" font-family="ui-monospace, monospace" font-size="12">+ deposit(amount)</text>
<text x="212" y="159" fill="currentColor" font-family="ui-monospace, monospace" font-size="12">+ withdraw(amount)</text>
<rect x="20" y="230" width="270" height="140" rx="6" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="155" y="252" fill="currentColor" text-anchor="middle" font-weight="700">SavingsAccount</text>
<line x1="20" y1="262" x2="290" y2="262" stroke="currentColor"/>
<text x="32" y="282" fill="currentColor" font-family="ui-monospace, monospace" font-size="12">- rate</text>
<line x1="20" y1="292" x2="290" y2="292" stroke="currentColor"/>
<text x="32" y="310" fill="currentColor" font-family="ui-monospace, monospace" font-size="12">+ new(givenOwner, opening, givenRate)</text>
<text x="32" y="328" fill="currentColor" font-family="ui-monospace, monospace" font-size="12">+ addInterest()</text>
<text x="32" y="346" fill="currentColor" font-family="ui-monospace, monospace" font-size="12">+ withdraw(amount)  overrides</text>
<rect x="350" y="230" width="270" height="140" rx="6" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="485" y="252" fill="currentColor" text-anchor="middle" font-weight="700">CurrentAccount</text>
<line x1="350" y1="262" x2="620" y2="262" stroke="currentColor"/>
<text x="362" y="282" fill="currentColor" font-family="ui-monospace, monospace" font-size="12">- overdraftLimit</text>
<line x1="350" y1="292" x2="620" y2="292" stroke="currentColor"/>
<text x="362" y="310" fill="currentColor" font-family="ui-monospace, monospace" font-size="12">+ new(givenOwner, opening, limit)</text>
<text x="362" y="328" fill="currentColor" font-family="ui-monospace, monospace" font-size="12">+ withdraw(amount)  overrides</text>
<line x1="155" y1="230" x2="290" y2="182" stroke="currentColor" stroke-width="2"/>
<polygon points="300,172 280,176 290,190" fill="none" stroke="currentColor" stroke-width="2"/>
<line x1="485" y1="230" x2="350" y2="182" stroke="currentColor" stroke-width="2"/>
<polygon points="340,172 350,190 360,176" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="320" y="210" fill="currentColor" text-anchor="middle" font-size="12">inherits ("is a")</text>
</svg>
:::

## "Is a" as sets
Another way to see inheritance: think of each class as the **set of all its objects**. Every `SavingsAccount` object is also an `Account` object, so the set of savings accounts sits inside the set of accounts. That is why a `SavingsAccount` can be used anywhere an `Account` is expected: it has every method an `Account` has. The reverse is false: an ordinary `Account` has no `addInterest`.

::: viz venn | A is the set of SavingsAccount objects and B is the set of all Account objects. Because SavingsAccount inherits from Account, A sits inside B. Shade the region of accounts that are not savings accounts, the objects that cannot be sent addInterest(), then check your answer.
A: SavingsAccount objects
B: Account objects
subset: A in B
check: B and not A
:::

## Advantages of inheritance
- **Reuse**: code written once in the superclass is used by every subclass, so there is less code to write, test and maintain.
- **Consistency**: a fix in the superclass fixes every subclass at once.
- **Extension without modification**: new behaviour is added in a new subclass, without editing (and risking breaking) the tested superclass.
- **Hierarchies model the problem**: shapes, vehicles, accounts and user-interface widgets naturally form families.

## Its limits
- A deep hierarchy is hard to follow: to know what a method does you may have to read several classes.
- A change to a superclass can unexpectedly break subclasses (the "fragile base class" problem).
- Inheritance is only right for "is a". If the relationship is "**has a**" (a car *has an* engine), the right design is for one object to hold another as an attribute. This is called **aggregation** or **composition**, and it is often preferred to inheritance; it is not named in the specification, but a strong design answer may mention it.

# Polymorphism
**Polymorphism** ("many forms") means that the **same method call can behave differently depending on the class of the object it is called on**. Code written in terms of a superclass works with objects of any subclass, and each object responds in its own way.

## Overriding
The main mechanism is **overriding**: a subclass provides its own version of a method it has inherited, with the **same name and parameters**. When the method is called, the version that runs is chosen by the **class of the actual object**, not by the type of the variable that refers to it, and this choice is made while the program runs. This is called **dynamic binding** (or dynamic dispatch, or late binding).

Here is the standard example.

```text
class Shape
    private name
    public procedure new(givenName)
        name = givenName
    endprocedure
    public function getName()
        return name
    endfunction
    public function area()
        return 0
    endfunction
endclass

class Circle inherits Shape
    private r
    public procedure new(givenR)
        super.new("circle")
        r = givenR
    endprocedure
    public function area()
        return 3.14159265 * r * r
    endfunction
endclass

class Rectangle inherits Shape
    private w
    private h
    public procedure new(givenW, givenH)
        super.new("rectangle")
        w = givenW
        h = givenH
    endprocedure
    public function area()
        return w * h
    endfunction
endclass

class Triangle inherits Shape
    private b
    private h
    public procedure new(givenB, givenH)
        super.new("triangle")
        b = givenB
        h = givenH
    endprocedure
    public function area()
        return 0.5 * b * h
    endfunction
endclass
```

Now the main program:

```text
array shapes[3]
shapes[0] = new Circle(2)
shapes[1] = new Rectangle(3, 4)
shapes[2] = new Triangle(6, 5)
total = 0
for i = 0 to 2
    total = total + shapes[i].area()
next i
print(total)
```

The loop calls `shapes[i].area()` three times, the **same line of code**, and three different `area` methods run. It prints about **39.566** ($4\pi + 12 + 15$, using $\pi \approx 3.14159265$). The loop does not know or care what kind of shape each element is. Add a `Hexagon` class tomorrow and the loop is unchanged.

::: viz steps | The polymorphic loop, one call at a time. At each step, predict which area method runs before revealing. Notice that the line of code never changes; the object decides.
**Setup.** `shapes[0]` refers to a Circle with r = 2, `shapes[1]` to a Rectangle 3 by 4, `shapes[2]` to a Triangle with base 6 and height 5. total = 0.
--- step
**i = 0.** `shapes[0].area()`. The object is a **Circle**, so Circle's `area` runs: $\pi \times 2^2 = 4\pi \approx 12.566$. total $\approx$ 12.566.
--- step
**i = 1.** `shapes[1].area()`. The object is a **Rectangle**, so Rectangle's `area` runs: $3 \times 4 = 12$. total $\approx$ 24.566.
--- step
**i = 2.** `shapes[2].area()`. The object is a **Triangle**, so Triangle's `area` runs: $0.5 \times 6 \times 5 = 15$. total $\approx$ 39.566.
--- step
**What if a class does not override?** Suppose a `Point` class inherits from Shape and does not define `area`. Then `area()` on a Point runs the **inherited** Shape version and returns 0. The search for a method starts at the object's own class and moves up the hierarchy until it finds one.
--- step
**The procedural alternative** would be `if kind == "circle" then ... elseif kind == "rectangle" then ...` inside the loop, repeated in every place that needs an area. Polymorphism replaces all those `if` statements with one call.
:::

## Two ways to see the hardest idea
The difficult step is accepting that **the object, not the code that calls it, chooses the method**. Here it is twice more.

*As a rule for tracing.* To work out which method runs for `x.m()`:
1. Find the class of the object that `x` currently refers to (the class named after `new` when it was created).
2. Look for `m` in that class. If it is there, that version runs.
3. If not, look in its superclass, then that class's superclass, and so on.
4. Inside the method, a call to another method of the same object (written `m2()` in pseudocode, `self.m2()` in Python) **starts the search again from the object's class**. A call written `super.m2()` starts the search one level above the class *in which that line is written*.

*As a numerical check.* With the ticket classes in the worked examples, `cost(10)` called on a `Ticket`, a `ConcessionTicket` and a `GroupTicket`, each priced 12, gives 120, 60 and 100. Same call, same argument, three answers, all from the objects' classes.

## Overloading
**Overloading** means defining **several methods with the same name but different parameter lists** (a different number or type of parameters) in the same class. The method that runs is chosen by the arguments at the call, and this choice is made **when the program is compiled**. Java supports it:

```java
public class Over {
    static int area(int side) { return side * side; }
    static int area(int width, int height) { return width * height; }
    static double area(double radius) { return Math.PI * radius * radius; }
    public static void main(String[] args) {
        System.out.println(area(5));          // 25
        System.out.println(area(3, 4));       // 12
        System.out.printf("%.2f%n", area(2.0)); // 12.57
    }
}
```

Python does not support overloading in this way: a second `def area` in the same class simply replaces the first. Python programmers get a similar effect with default parameter values. OCR pseudocode does not use overloading either, so exam questions on polymorphism concentrate on overriding; you should still be able to define overloading and contrast it with overriding.

| | Overriding | Overloading |
|---|---|---|
| Where | A subclass redefines an inherited method | Several methods in the same class (or scope) |
| Name | Same | Same |
| Parameters | Same | Different number or types |
| Chosen by | The class of the object, at run time | The arguments at the call, at compile time |

## Why polymorphism matters
- Code can be written in terms of a general superclass and still work for every subclass, including ones written later.
- It removes chains of `if` statements that test an object's type, which are long, repetitive and easy to forget to update.
- New kinds of object can be added by writing a new subclass, without changing existing, tested code.

Pause and predict: a variable `s` refers to a `SavingsAccount` holding 60. What does `s.withdraw(20)` return, and which classes' code runs?

$60 - 20 = 40 < 50$, so `SavingsAccount`'s overriding `withdraw` returns false straight away; `Account`'s `withdraw` never runs. With 100 in the account, both would run: the override first, then `super.withdraw(20)`.

# Objects in memory: references
What does a variable such as `myAccount` actually hold? In Java, C#, Python and OCR pseudocode it holds a **reference** to the object: in effect, the **address** in memory where the object's attributes are stored. The object itself lives in an area of memory called the **heap**, where space is allocated when `new` runs.

This has a consequence that catches out many students:

```text
p = new Account("Ana", 40)
q = p
q.deposit(10)
print(p.getBalance())
```

This prints **50**, not 40. The line `q = p` copies the **reference**, not the object: `p` and `q` now refer to **the same object**. Depositing through `q` changes the one object that both names refer to. Two variables referring to the same object are called **aliases**. To get an independent copy you must create a new object (`q = new Account("Ana", 40)`) or call a method written to copy one.

The same is true of parameters. If an object is passed to a procedure, the procedure receives a copy of the reference, so it can call the object's methods and change its state, and the caller sees the change. But if the procedure assigns a new object to its parameter, it only changes its own local copy of the reference; the caller's variable still refers to the original object. In this lesson's tests, after a procedure that called `acc.deposit(5)` on an account holding 50, and a second procedure that did `acc = new Account("Zed", 999)`, the original account held **55** and still belonged to **Ana**.

::: viz steps | References and aliasing. Step through the code and keep track of arrows, not boxes: variables hold arrows (references) to objects. Notice that q = p copies the arrow, so there is still only one object.
**Line 1:** `p = new Account("Ana", 40)`. A new Account object is created on the heap with balance 40. The variable `p` holds a reference to it.
--- step
**Line 2:** `q = p`. The reference is copied. `p` and `q` now point at the **same** object. There is still only one Account.
--- step
**Line 3:** `q.deposit(10)`. The method runs on the object `q` refers to, the only object, so its balance becomes 50.
--- step
**Line 4:** `print(p.getBalance())` prints **50**. `p` sees the change because it refers to the same object.
--- step
**Contrast:** `r = new Account("Ana", 40)` creates a second, separate object. Now `r.getBalance()` is 40 and changing `r` does not affect `p`. Two objects with equal attribute values are still two objects.
:::

This links to the **addressing modes** lesson. Following a reference to reach an object's attribute is exactly what indirect (or register indirect) addressing does in the machine code a compiler produces: the variable holds an address, and the processor uses it to find the data. The attributes of one object are stored next to each other, so a particular attribute is found at the object's address plus a fixed offset, which is indexed (or base plus offset) addressing.

When no variable refers to an object any more, it can never be used again. Languages such as Java, C# and Python have a **garbage collector** that finds such objects and frees their memory automatically. In C++ the programmer must free it, and forgetting causes a memory leak.

# Designing with classes
Exam questions often describe a scenario and ask you to design or complete classes. A reliable method:

1. **Find the nouns.** The main things in the scenario are candidate classes: a library has books, members, loans.
2. **Find what each must remember.** These are attributes: a book has a title, an author, an ISBN, whether it is on loan.
3. **Find what each must do, or have done to it.** These are methods: a book can be lent and returned; a member can borrow.
4. **Look for "is a".** If two classes share most of their attributes and methods and one is a special kind of the other (a reference book *is a* book that cannot be lent), use inheritance, and override what differs.
5. **Look for "has a".** If one thing contains or uses another (a loan *has a* book and *has a* member), give it an attribute that refers to the other object.
6. **Make attributes private** and decide which getters, setters and other methods are public. Put validation in the setters and the constructor.

Worked through for a small school sports system: classes `Student` (name, year group, house), `Team` (sport, a list of `Student` objects), and `Fixture` (two teams, date, result). `Team` *has* students, so it holds them in an attribute; a `Student` is not a kind of `Team`, so there is no inheritance there. If the scenario then adds "captains, who are students with extra responsibilities", that is "is a": `Captain inherits Student`.

A common design mistake is inheritance for "has a": `class Car inherits Engine` is wrong because a car is not an engine. Another is making everything public "to keep it simple", which throws away the protection encapsulation gives.

# Strengths and weaknesses of OOP
Questions often ask you to "discuss" or "evaluate" the object-oriented paradigm. Organise your points under the three main ideas.

**Advantages**
- **Encapsulation** protects data from accidental or invalid change and lets the inside of a class be changed without affecting other code.
- **Inheritance** reuses code, reducing duplication and making maintenance easier.
- **Polymorphism** lets general code work with new subclasses unchanged, so programs are easy to extend.
- **Modularity**: each class is a self-contained unit that can be written, tested and debugged separately, and shared among a team or reused in other programs through class libraries.
- **Modelling**: programs about many interacting things of a few kinds (games, simulations, GUIs, business systems) map naturally onto classes, which makes them easier to understand.

**Disadvantages**
- **Overhead**: it takes more planning, and more code, to set up classes for a small task that a few lines of procedural code would do.
- **Learning curve**: the ideas, especially dynamic binding, take time to understand, and badly designed hierarchies are hard to follow.
- **Performance**: method calls, dynamic dispatch and objects scattered on the heap can be slower and use more memory than simple procedural code with arrays (usually unimportant, sometimes critical in games and embedded systems).
- **Not every problem is about objects**: a numerical calculation or a data-processing pipeline may be clearer in procedural or functional style.

OOP is an **imperative** paradigm: methods change the state of objects step by step, and the bodies of methods are usually written in procedural style. Most modern languages are multi-paradigm, and good programmers mix styles.

# How object-oriented programming is examined
OCR questions on this topic take five main shapes.

**1. Define a term (1 to 2 marks).** Learn the precise definitions:
- Class: a template defining the attributes and methods of objects.
- Object: an instance of a class.
- Attribute: a data item (variable) belonging to an object or class.
- Method: a subroutine (procedure or function) belonging to a class, defining behaviour.
- Encapsulation: bundling data with the methods that act on it, and making attributes private so they can only be accessed through public methods.
- Inheritance: a subclass takes on the attributes and methods of a superclass and can add its own or override them.
- Polymorphism: the same method call behaves differently depending on the class of the object (through overriding).

**2. Identify parts of given code (1 mark each).** Name a class, an attribute, a method, the constructor, a line showing inheritance, a line that instantiates an object, a private attribute. Quote the exact identifier.

**3. Write or complete code (3 to 8 marks).** Marks are given for: the class header (`class X inherits Y`), private attributes, a constructor `public procedure new(...)` that sets them, calling `super.new(...)` in a subclass, getters that return and setters that validate, and correct `endclass`, `endprocedure` and `endfunction`. Use OCR pseudocode or a real language consistently.

**4. Trace (2 to 6 marks).** Keep a table of each object's attributes. For every call, decide which class's method runs using the rule in the polymorphism section, then apply it.

**5. Explain or evaluate (4 to 9 marks).** Use the pattern *feature, what it does, why it helps in this scenario*: "Encapsulation: making balance private means it can only be changed by deposit and withdraw, which validate the amount, so an account can never be given a negative balance by another part of the program." For longer evaluations, include disadvantages and a justified conclusion.

# Worked examples
These rise in difficulty; each is set out as a mark scheme rewards.

::: example d1 | Identifying the parts
Using the `Thermostat` class from the section on attributes and methods, and the line `th = new Thermostat("Kitchen")`, identify (a) the class name, (b) two attributes, (c) the constructor, (d) a getter, (e) a setter, (f) the line that creates an object, (g) the value of `target` immediately after that line. Then (h) state the target after `th.setTarget(35)` followed by `th.setTarget(30)`.
--- solution
**(a)** `Thermostat`. **(b)** `room` and `target`. **(c)** `new` (the procedure `new(givenRoom)`). **(d)** `getTarget()`. **(e)** `setTarget(t)`. **(f)** `th = new Thermostat("Kitchen")`. **(g)** **18**, set by the constructor.

**(h)** `setTarget(35)` fails the test $t \leq 30$, returns false and leaves the target at 18. `setTarget(30)` passes, because the test is inclusive, so the target becomes **30**.
:::

::: example d2 | Writing a class with encapsulation
Write a class `Locker` in OCR pseudocode. A locker has a number (set when it is created and never changed) and a four-digit code, initially 0000 written as the integer 0. A method `setCode(newCode)` changes the code only if `newCode` is between 0 and 9999 inclusive, returning whether it succeeded. A method `open(attempt)` returns true only if the attempt matches the code. The code must not be readable from outside the class.
--- solution
```text
class Locker
    private number
    private code

    public procedure new(givenNumber)
        number = givenNumber
        code = 0
    endprocedure

    public function getNumber()
        return number
    endfunction

    public function setCode(newCode)
        if newCode >= 0 and newCode <= 9999 then
            code = newCode
            return true
        endif
        return false
    endfunction

    public function open(attempt)
        return attempt == code
    endfunction
endclass
```

Marking points: the class header and `endclass`; both attributes **private**; a constructor that sets the number and the initial code; validation in `setCode` with an inclusive range and a Boolean return; `open` comparing with the code. There is deliberately **no `getCode`** and **no `setNumber`**: the specification says the code must not be readable and the number never changes, so providing them would break encapsulation. With `L = new Locker(14)`, the calls `L.setCode(4071)`, `L.open(4071)`, `L.setCode(12345)`, `L.open(12345)` return true, true, false, false (the Python translation was run to confirm).
:::

::: example d2 | Inheritance and super
A cinema has tickets. Using the classes below, state the value returned by each of `t1.cost(3)`, `t2.cost(3)`, `t3.cost(12)` and `t3.cost(4)`, where `t1 = new Ticket(12)`, `t2 = new ConcessionTicket(12)` and `t3 = new GroupTicket(12)`.

```text
class Ticket
    private price
    public procedure new(givenPrice)
        price = givenPrice
    endprocedure
    public function getPrice()
        return price
    endfunction
    public function cost(quantity)
        return getPrice() * quantity
    endfunction
endclass

class ConcessionTicket inherits Ticket
    public procedure new(givenPrice)
        super.new(givenPrice)
    endprocedure
    public function getPrice()
        return super.getPrice() / 2
    endfunction
endclass

class GroupTicket inherits Ticket
    public procedure new(givenPrice)
        super.new(givenPrice)
    endprocedure
    public function cost(quantity)
        if quantity >= 10 then
            return super.cost(quantity) - 20
        else
            return super.cost(quantity)
        endif
    endfunction
endclass
```
--- solution
**`t1.cost(3)`**: `t1` is a `Ticket`. `cost` multiplies `getPrice()` (12) by 3: **36**.

**`t2.cost(3)`**: `t2` is a `ConcessionTicket`, which does not define `cost`, so `Ticket`'s `cost` runs. Inside it, `getPrice()` is a call on the same object, so the search starts again from `ConcessionTicket`, whose overriding `getPrice` returns $12 / 2 = 6$. The result is $6 \times 3 =$ **18**. This is the key step: an inherited method calling an overridden one uses the override.

**`t3.cost(12)`**: `GroupTicket` overrides `cost`. $12 \geq 10$, so it returns `super.cost(12) - 20`. `super.cost(12)` is `Ticket`'s cost: $12 \times 12 = 144$. Result $144 - 20 =$ **124**.

**`t3.cost(4)`**: $4 < 10$, so `super.cost(4)` $= 12 \times 4 =$ **48**.

The values 36, 18, 124 and 48 were confirmed by running a Python translation.
:::

::: example d3 | Evaluating OOP for a scenario
A games studio is writing a tower-defence game with many kinds of enemy (walkers, fliers, armoured units) and many kinds of tower. New kinds of enemy will be added in updates. Explain how inheritance, polymorphism and encapsulation could be used, and give one drawback of the object-oriented approach here. (6 marks)
--- solution
**Inheritance.** A superclass `Enemy` holds what all enemies share: position, health, speed, and methods such as `takeDamage(amount)` and `move()`. Subclasses `Walker`, `Flier` and `Armoured` inherit all of this and add only what differs, for example `Armoured` adds an `armour` attribute. Shared code is written and tested once, and a bug fixed in `Enemy` is fixed for every kind.

**Polymorphism.** Each subclass overrides `move()` (a flier ignores the path) and `Armoured` overrides `takeDamage` to reduce damage by its armour. The main game loop holds every enemy in one list and calls `e.move()` and `e.takeDamage(d)` on each; the right version runs for each object. When an update adds a new enemy, the programmers write one new subclass and the game loop does not change, so tested code is not put at risk.

**Encapsulation.** Health is private and can only be changed through `takeDamage`, which can prevent it going below 0 and can trigger the enemy's removal when it reaches 0. No other part of the program can set health to an invalid value, so a whole class of bugs is prevented, and programmers working on towers need only know `Enemy`'s public methods.

**Drawback.** Dynamic dispatch and many small objects on the heap add some overhead; with thousands of enemies on screen, a game may need careful design (or a data-oriented layout with arrays) to keep the frame rate up. Designing the hierarchy also takes time up front, and a badly chosen hierarchy is hard to change later.

Each paragraph names the feature, says what it does, and links it to this game, which is what the higher marks require.
:::

::: stretch | Which method runs?
Trace the program and write its exact output. Then answer the questions below.

```text
class Greeter
    public function greeting()
        return "Hello"
    endfunction
    public procedure greet(name)
        print(greeting() + ", " + name)
    endprocedure
endclass

class LoudGreeter inherits Greeter
    public function greeting()
        return "HEY"
    endfunction
    public procedure greet(name)
        super.greet(name)
        print("!!!")
    endprocedure
endclass

array gs[3]
gs[0] = new Greeter()
gs[1] = new LoudGreeter()
gs[2] = new Greeter()
for i = 0 to 2
    gs[i].greet("Sam")
next i
```

(a) Write the output. (b) In `LoudGreeter`'s `greet`, the call `super.greet(name)` runs `Greeter`'s `greet`. Inside that, `greeting()` is called. Explain carefully why it returns "HEY" and not "Hello". (c) How many lines does the program print in total? (d) If `LoudGreeter`'s `greet` were deleted, what would `gs[1].greet("Sam")` print?
--- solution
**(a)**
```text
Hello, Sam
HEY, Sam
!!!
Hello, Sam
```

**(b)** `super.greet(name)` chooses *which* `greet` to run: the one in the superclass of `LoudGreeter`, where the line is written. But the object it runs on is still `gs[1]`, a `LoudGreeter`. Inside `Greeter`'s `greet`, the call `greeting()` is a call on that same object, so the method search starts again from the **object's** class, `LoudGreeter`, which overrides `greeting` to return "HEY". `super` changes where the search for one method starts; it does not change what the object is. (In Python the call is written `self.greeting()`, which makes this explicit; the Python translation prints exactly the four lines above.)

**(c)** **4** lines: one for each plain `Greeter` and two for the `LoudGreeter`.

**(d)** `LoudGreeter` would inherit `Greeter`'s `greet`, which calls `greeting()` on a `LoudGreeter`, so it prints **`HEY, Sam`** and no "!!!". This pattern, a superclass method that calls methods subclasses override, is called the *template method* pattern: the superclass fixes the outline of an algorithm and subclasses fill in steps.
:::

# Common mistakes
- **Confusing class and object.** The class is the template; objects are instances made from it. "The class `Dog` has the name Rex" is wrong: an object of class `Dog` does.
- **Defining encapsulation as only "keeping things together".** Include information hiding: attributes private, accessed through public methods, so that data is protected.
- **Accessing a superclass's private attribute in a subclass.** Private means private to the class that declares it. Use the superclass's getters, setters and other methods, or `super.` calls.
- **Forgetting `super.new(...)`** in a subclass constructor, leaving inherited attributes unset.
- **Mixing up overriding and overloading.** Overriding: same name and parameters, in a subclass, chosen at run time by the object's class. Overloading: same name, different parameters, chosen by the arguments.
- **Deciding the method by the variable rather than the object.** The class named after `new` when the object was created decides, even inside an inherited method.
- **Thinking `q = p` copies an object.** It copies the reference; `p` and `q` are aliases for one object.
- **Using inheritance for "has a".** A car has an engine; it should hold an `Engine` object as an attribute, not inherit from `Engine`.
- **Setters with no validation, or getters for everything.** A setter that accepts anything, or a getter for a secret, defeats the purpose of encapsulation.

# Exam technique
- Learn the seven definitions word-perfect; they are quick marks.
- When writing code, set out the class skeleton first: header, private attributes, constructor with `super.new` if it inherits, then methods with their `end` keywords. Many marks come from the skeleton alone.
- In a trace, keep a column per attribute per object, and write the class of each object at the top of its column.
- In "explain" and "evaluate" answers, tie every feature to the scenario. Generic lists of advantages earn few marks in a 9-mark question.
- If the question uses OCR pseudocode, answer in OCR pseudocode; if it allows any language, a clear Python or Java class is fine, but do not mix the two in one answer.

# Board notes
- **OCR H446** section 1.2.4 (e): object-oriented languages, with classes, objects, methods, attributes, inheritance, encapsulation and polymorphism. OCR's pseudocode guide gives the syntax used here: `class ... endclass`, `private` and `public`, `public procedure new(...)` as the constructor, `class X inherits Y`, `super.new(...)` and `super.methodName(...)`, and `objectName = new ClassName(...)`. Component 02 questions may also give a class and ask you to use it in an algorithm.
- **OCR AS H046** does not include object-oriented languages; it is A level only.
- **AQA 7517** covers OOP in more depth under "programming paradigms": it adds aggregation and composition, abstract, virtual and static methods, the design principles "encapsulate what varies", "favour composition over inheritance" and "program to interfaces", and class diagrams. If you use AQA resources for practice, the extra material is useful but not required for OCR.
- **Beyond A level.** The Cambridge Part IA course *Object-Oriented Programming* (in Java) begins exactly here and goes on to interfaces, abstract classes, generics and design patterns; the template method in the stretch problem is one of those patterns.

# Connections
- **Programming paradigms and procedural languages**: OOP is imperative, and method bodies are procedural.
- **Addressing modes**: object variables hold references (addresses); reaching an attribute uses indirect and base plus offset addressing in machine code.
- **Data structures (section 1.4.2)**: stacks, queues, linked lists, trees and graphs are naturally written as classes, with a `Node` class holding a value and a reference to the next node.
- **Thinking abstractly (section 2.1)**: a class's public methods are an abstraction that hides its implementation.
- **Software development (section 1.2.3) and the NEA**: classes divide a project into modules that can be developed and tested separately.
- **Passing parameters by value and by reference (section 2.2)**: passing an object passes a copy of its reference, so the object can be changed by the subroutine.

# Summary
- A **class** is a template defining **attributes** (data) and **methods** (behaviour); an **object** is an instance of a class, created by **instantiation**, which runs the **constructor** (`new` in OCR pseudocode).
- **Encapsulation** bundles data with its methods and hides the data: attributes are **private**, accessed through **public** methods such as **getters** and **setters**, which can validate changes.
- **Inheritance** lets a **subclass** take on a **superclass**'s attributes and methods, add more, and override some; in OCR pseudocode `class X inherits Y` and `super.new(...)`. Use it for "is a" relationships.
- **Polymorphism** lets one method call behave differently depending on the object's class, mainly through **overriding**, chosen at run time; **overloading** (same name, different parameters) is chosen by the arguments.
- Object variables hold **references**: copying one creates an alias, not a new object.
- OOP gives protection, reuse and easy extension, at the cost of planning effort, complexity and some performance.

# Sources
- OCR, A-level Computer Science specification H446, Component 01, section 1.2.4 (e), object-oriented languages: classes, objects, methods, attributes, inheritance, encapsulation and polymorphism; and the OCR pseudocode guide in the specification for class, inheritance and constructor syntax.
- Physics and Maths Tutor, OCR Computer Science notes, *1.2.4 Types of Programming Language* (Advanced), object-oriented languages section (class `Book`, subclass `Biography`, constructor `new`, getters and setters, overriding and overloading).
- Craig 'n' Dave, OCR A-level Computer Science videos and free cheat sheet for 1.2.4 (object-oriented languages).
- Isaac Computer Science (now Ada Computer Science), topic pages on object-oriented programming: classes and objects, inheritance, polymorphism.
- Harvard CS50x (2024), week 6 notes (Python), for Python's class syntax.
- University of Cambridge, Part IA *Object-Oriented Programming* course page, for the direction the topic takes beyond A level.
- Every program in this lesson was translated into Python and run, and the Java overloading example was compiled and run with javac; all outputs and traced values given are the ones produced.

# Retrieval
Q: What is a class?
A: A template (blueprint) that defines the attributes and methods that objects of that class will have.
Q: What is an object?
A: An instance of a class, with its own values for the class's attributes.
Q: What is instantiation, and what runs during it?
A: Creating an object from a class; the constructor runs to set the object's starting attribute values.
Q: What is the constructor called in OCR pseudocode, and how is an object created?
A: `public procedure new(...)`; an object is created with `x = new ClassName(arguments)`.
Q: Define encapsulation.
A: Bundling attributes with the methods that act on them, and making attributes private so they can only be accessed and changed through public methods.
Q: What are getters and setters?
A: Public methods that return (getter) or change (setter) the value of a private attribute; setters can validate the new value.
Q: Define inheritance.
A: A subclass takes on the attributes and methods of a superclass, and can add its own and override inherited methods.
Q: How does a subclass constructor set up inherited attributes in OCR pseudocode?
A: It calls `super.new(...)` with the superclass constructor's arguments.
Q: Define polymorphism.
A: The same method call behaves differently depending on the class of the object it is called on, usually through overriding.
Q: Overriding versus overloading?
A: Overriding: a subclass redefines an inherited method with the same name and parameters, chosen at run time by the object's class. Overloading: methods with the same name but different parameters, chosen by the arguments.
Q: After `q = p` where p refers to an object, how many objects are there?
A: One: q and p hold the same reference (they are aliases).
Q: When should you use inheritance rather than an attribute?
A: Inheritance for "is a" (a savings account is an account); an attribute holding another object for "has a" (a car has an engine).

# Questions
::: q mcq d1 id=oop-01 sec=1
Which statement best describes how object-oriented programming organises a program?
- [ ] Around a single main procedure that calls others in sequence
- [x] Around objects, each combining data (attributes) with the methods that act on it
- [ ] Around facts and rules from which answers are deduced
- [ ] Around pure functions with no changing state
- [ ] Around the hardware registers of the processor
--- explanation
OOP bundles data and behaviour into objects made from classes. A main procedure calling others is procedural; facts and rules are logic programming; pure functions are functional; registers are assembly-level.
:::

::: q mcq d2 id=oop-02 sec=1
A game must support new kinds of enemy in future updates. Why does the object-oriented design need fewer changes than a procedural one with `if kind == ...` branches?
- [ ] Objects run faster than procedures
- [x] Each new kind is a new subclass with its own versions of methods, so existing code that calls those methods does not change
- [ ] Object-oriented programs have no selection statements
- [ ] Procedural languages cannot store several enemies
- [ ] Classes are compiled while procedures are interpreted
--- explanation
Polymorphism lets the game loop call `move()` on any enemy; a new subclass supplies its own `move`. Speed, compilation and storage are not the reason, and OO programs still use selection inside methods.
:::

::: q mcq d1 id=oop-03 sec=2 kind=detail
In OCR pseudocode, what is the name of the constructor method?
- [ ] `constructor`
- [ ] `init`
- [x] `new`
- [ ] The same as the class name
- [ ] `create`
--- explanation
OCR writes `public procedure new(...)`. Python uses `__init__`, and Java and C# name the constructor after the class, but in OCR pseudocode it is `new`.
:::

::: q mcq d1 id=oop-04 sec=2
`a = new Account("Ana", -20)` is executed using the Account class in this lesson. What is `a.getBalance()`?
- [ ] -20
- [x] 0
- [ ] 20
- [ ] An error occurs
- [ ] 100
--- explanation
The constructor sets the balance to 0 and replaces it only if the opening amount is positive. -20 is not positive, so the balance stays 0.
:::

::: q mcq d1 id=oop-05 sec=3 kind=detail
What is the difference between an attribute and a method?
- [x] An attribute is a data item belonging to an object; a method is a subroutine defining the object's behaviour
- [ ] An attribute is public and a method is private
- [ ] An attribute belongs to the class only; a method belongs to each object only
- [ ] They are two names for the same thing
- [ ] A method is a variable that holds a function's result
--- explanation
Attributes hold state; methods are procedures or functions in the class. Their visibility can be either, and each object has its own attribute values while methods are defined once in the class.
:::

::: q numeric d2 id=oop-06 sec=3 answer=120 tol=0
Using the Account class, `a = new Account("Holy", 100)` is followed by `a.deposit(50)`, `a.withdraw(200)`, `a.withdraw(30)` and `a.deposit(-5)`. What is the balance at the end?
--- explanation
100 + 50 = 150. The withdrawal of 200 is refused (more than the balance). 150 - 30 = 120. The deposit of -5 is refused (not positive). Final balance 120.
:::

::: q mcq d2 id=oop-07 sec=3 kind=detail
`th = new Thermostat("Hall")`, then `th.setTarget(4.5)` and `th.setTarget(30)`. What is the target afterwards?
- [ ] 4.5
- [ ] 18
- [x] 30
- [ ] 5
- [ ] 34.5
--- explanation
4.5 is below 5, so it is refused and the target stays at the constructor's 18. 30 is allowed because the test is inclusive ($t \leq 30$), so the target becomes 30.
:::

::: q mcq d2 id=oop-08 sec=4
Which is the best description of encapsulation?
- [ ] Putting all of a program's code in one file
- [ ] Making every attribute public so it is easy to use
- [x] Bundling attributes with the methods that act on them, and making the attributes private so they can only be changed through public methods
- [ ] Creating a subclass from a superclass
- [ ] Using the same method name in different classes
--- explanation
Encapsulation is bundling plus information hiding. Subclassing is inheritance; same method name in different classes is polymorphism; public attributes are the opposite of encapsulation.
:::

::: q mcq d2 id=oop-09 sec=4 kind=detail
In Python, what happens when code outside the class tries to read `myAccount.__balance`, where `__balance` was set inside the class?
- [ ] It returns the balance
- [x] An AttributeError is raised, because Python renames double-underscore attributes (name mangling)
- [ ] The program will not compile
- [ ] It returns 0
- [ ] It creates a new public attribute
--- explanation
Python mangles the name, so the outside lookup fails with AttributeError, as this lesson's test showed. Python enforces privacy by convention and mangling, not with a compiler check like Java's.
:::

::: q mcq d2 id=oop-10 sec=4
Why does the Account class provide `deposit` and `withdraw` but no `setBalance`?
- [ ] Because setters are not allowed in OCR pseudocode
- [x] So that every change to the balance goes through methods that enforce the account's rules
- [ ] Because a balance can never change
- [ ] Because getters and setters must come in pairs
- [ ] To make the program run faster
--- explanation
A `setBalance` could set any value, bypassing the checks. Providing only rule-enforcing methods keeps the object valid. Setters are allowed; balances do change; there is no pairing rule.
:::

::: q mcq d1 id=oop-11 sec=5 kind=detail
How is inheritance written in OCR pseudocode?
- [ ] `class SavingsAccount extends Account`
- [ ] `class SavingsAccount(Account)`
- [x] `class SavingsAccount inherits Account`
- [ ] `class SavingsAccount : Account`
- [ ] `SavingsAccount = new Account`
--- explanation
OCR uses `inherits`. `extends` is Java, the brackets are Python and the colon is C# or C++. The last option creates an object, not a class.
:::

::: q numeric d2 id=oop-12 sec=5 answer=52.4 tol=0.001
`s = new SavingsAccount("Sam", 120, 0.02)`, then `s.addInterest()`, `s.withdraw(80)` and `s.withdraw(70)`. What is the final balance?
--- explanation
Interest: $120 \times 0.02 = 2.4$, giving 122.4. Withdrawing 80 would leave 42.4, below 50, so it is refused. Withdrawing 70 leaves 52.4, which is allowed. Final balance 52.4.
:::

::: q mcq d2 id=oop-13 sec=5
In `SavingsAccount`, why does `addInterest` call `getBalance()` and `deposit(...)` instead of using `balance` directly?
- [ ] Because methods cannot use attributes
- [x] Because `balance` is private to `Account`, so even a subclass cannot access it directly
- [ ] Because `getBalance` is faster
- [ ] Because `balance` is not inherited
- [ ] Because OCR pseudocode forbids arithmetic on attributes
--- explanation
Private members are accessible only inside the class that declares them. The subclass object does have a balance (it is inherited as part of the object's state), but must reach it through public methods. A third level, protected, exists in some languages but not in OCR pseudocode.
:::

::: q mcq d2 id=oop-14 sec=5 kind=detail
Which relationship should be modelled with inheritance?
- [ ] A car and its engine
- [ ] A team and its players
- [x] A reference book and a book
- [ ] A loan and the member who borrowed
- [ ] A school and its classrooms
--- explanation
A reference book *is a* book, so inheritance fits. The others are "has a" relationships, modelled by one object holding another as an attribute (aggregation or composition).
:::

::: q numeric d2 id=oop-15 sec=6 answer=39.566 tol=0.001
A loop sums `area()` over a Circle of radius 2, a Rectangle 3 by 4 and a Triangle with base 6 and height 5, each class overriding `area`. Give the total to 3 decimal places (use $\pi$).
--- explanation
$4\pi + 12 + 15 = 12.566 + 27 = 39.566$ to 3 decimal places. Each call runs the `area` of the object's own class.
:::

::: q mcq d2 id=oop-16 sec=6 kind=detail
Which statement about overloading is correct?
- [ ] It is a subclass redefining an inherited method with the same parameters
- [x] It is several methods with the same name but different parameter lists, chosen by the arguments
- [ ] It is supported in Python by writing two `def` lines with the same name
- [ ] It is required by OCR pseudocode
- [ ] It happens when a class has too many methods
--- explanation
Overloading means same name, different parameters. The first option is overriding. In Python a second `def` replaces the first, so Python does not support overloading this way, and OCR pseudocode does not use it.
:::

::: q mcq d3 id=oop-17 sec=6
A `Point` class inherits from `Shape` (whose `area` returns 0) and does not define `area`. What does `new Point().area()` return?
- [ ] An error, because Point has no area method
- [x] 0, from the inherited Shape method
- [ ] The area of the last shape created
- [ ] Nothing, because Point is abstract
- [ ] 1
--- explanation
The method search starts at the object's class, Point, finds no `area`, and moves up to Shape, whose version returns 0.
:::

::: q mcq d2 id=oop-18 sec=7
After `p = new Account("Ana", 40)`, `q = p` and `q.deposit(10)`, what does `p.getBalance()` return?
- [ ] 40
- [x] 50
- [ ] 10
- [ ] 0
- [ ] An error, because p and q are different variables
--- explanation
`q = p` copies the reference, so both refer to one object. The deposit through q changes that object, so p sees 50.
:::

::: q mcq d3 id=oop-19 sec=7 kind=detail
A procedure receives an Account object as parameter `acc` and executes `acc = new Account("Zed", 999)`. What happens to the caller's variable?
- [ ] It now refers to the new Zed account
- [x] Nothing: it still refers to the original account, because only the procedure's copy of the reference was changed
- [ ] The original account's balance becomes 999
- [ ] The original account is deleted
- [ ] An error occurs
--- explanation
The parameter holds a copy of the reference. Assigning a new object to it changes only that local copy. Calling a method such as `acc.deposit(5)` would change the shared object, but reassignment does not.
:::

::: q mcq d2 id=oop-20 sec=8
A library system has books, members and loans. A loan records which member borrowed which book. Which design is best?
- [ ] `Loan inherits Book` and `Loan inherits Member`
- [x] A `Loan` class with attributes that refer to a `Book` object and a `Member` object
- [ ] One class `Library` with every attribute public
- [ ] `Member inherits Loan`
- [ ] No classes; a two-dimensional array instead
--- explanation
A loan *has a* book and *has a* member, which is aggregation, not inheritance. A single class with public attributes loses encapsulation, and the array design abandons the paradigm the question is about.
:::

::: q mcq d2 id=oop-21 sec=9
Which is a genuine disadvantage of the object-oriented paradigm?
- [ ] It cannot represent data
- [ ] It cannot be used for large programs
- [x] For a small task it needs more design and code than a simple procedural program
- [ ] Objects cannot be tested separately
- [ ] It does not allow code reuse
--- explanation
The set-up overhead of classes can outweigh the benefits for small tasks. The other options are false: OOP represents data, scales to very large programs, supports separate testing and promotes reuse.
:::

::: q mcq d3 id=oop-22 sec=11 kind=detail
In the worked example on tickets, why does `t2.cost(3)` return 18 for a ConcessionTicket priced 12?
- [ ] ConcessionTicket overrides `cost` to halve the result
- [x] The inherited `cost` calls `getPrice()`, which runs ConcessionTicket's override returning 6, and $6 \times 3 = 18$
- [ ] The constructor halves the price when it stores it
- [ ] `super.cost` subtracts 18
- [ ] Concession tickets are always 18
--- explanation
ConcessionTicket does not define `cost`; it overrides only `getPrice`. The inherited `cost` calls `getPrice()` on the same object, so the override runs. The constructor stores the full price 12.
:::

::: q written d2 id=oop-23 sec=10 marks=4
Define the terms class, object, inheritance and polymorphism.
--- markscheme
- B1 Class: a template/blueprint defining the attributes and methods of objects.
- B1 Object: an instance of a class (with its own attribute values).
- B1 Inheritance: a subclass takes on the attributes and methods of a superclass, and can add its own or override them.
- B1 Polymorphism: the same method call behaves differently depending on the class of the object (for example through overriding).
--- model
A class is a template that defines the attributes and methods that objects of that class will have. An object is an instance of a class, created from that template with its own values for the attributes. Inheritance is a relationship in which a subclass takes on all the attributes and methods of its superclass and can add new ones or override inherited methods. Polymorphism means that the same method call can behave differently depending on the class of the object it is called on, usually because subclasses override the method.
--- explanation
One precise sentence per term. "Polymorphism means many forms" alone does not earn the mark: say what behaves differently and why.
:::

::: q written d3 id=oop-24 sec=5 marks=6
Write, in OCR pseudocode, a class `Dog` that inherits from a class `Pet`. `Pet` has a private attribute `name`, a constructor `new(givenName)`, and a public function `getName()`. `Dog` must add a private attribute `breed`, set by its constructor, a getter for `breed`, and a public function `describe()` returning the name followed by " is a " and the breed.
--- markscheme
- B1 `class Dog inherits Pet` ... `endclass`.
- B1 `private breed`.
- B1 Constructor `public procedure new(givenName, givenBreed)`.
- B1 `super.new(givenName)` called in the constructor, and `breed = givenBreed`.
- B1 `public function getBreed()` returning breed.
- B1 `describe()` returns `getName() + " is a " + breed` (uses getName, not the private name).
--- model
```text
class Dog inherits Pet
    private breed

    public procedure new(givenName, givenBreed)
        super.new(givenName)
        breed = givenBreed
    endprocedure

    public function getBreed()
        return breed
    endfunction

    public function describe()
        return getName() + " is a " + breed
    endfunction
endclass
```
--- explanation
`name` is private to `Pet`, so `describe` must use `getName()`. With `d = new Dog("Rex", "beagle")`, `d.describe()` returns "Rex is a beagle" (checked by running a Python translation). Forgetting `super.new` leaves the name unset.
:::

::: q written d3 id=oop-25 sec=4 marks=6
A hospital system stores each patient's temperature in a `Patient` object. Explain how encapsulation would be used in the `Patient` class and why it would benefit the developers and the reliability of the system.
--- markscheme
- B1 The temperature (and other data) would be private attributes of Patient.
- B1 Access only through public methods, such as a getter `getTemperature()` and a setter `setTemperature(t)`.
- B1 The setter validates the value (for example rejects temperatures outside a plausible range), so invalid data cannot be stored.
- B1 Other parts of the system cannot change the data accidentally/directly, protecting integrity.
- B1 The internal representation can be changed (for example Celsius to tenths of a degree) without changing other code, as long as the public methods behave the same.
- B1 Developers only need to know the public interface; bugs in the data must lie inside the class, so testing and debugging are easier; work can be divided among a team.
--- model
In the Patient class, the temperature would be a private attribute, so no code outside the class could read or change it directly. Instead the class would provide public methods: a getter, `getTemperature()`, and a setter, `setTemperature(t)`, which checks that the value is plausible, for example between 30 and 45 degrees Celsius, before storing it. This means a typing error or a bug elsewhere cannot place an impossible temperature in a patient's record, which matters for safety. Because other parts of the system depend only on these public methods, the developers could later change how the temperature is stored, for instance as an integer number of tenths of a degree, without changing any other code. It also helps the team: a programmer writing the ward display needs to know only the public methods, and if a temperature is ever wrong, the fault must be in one of Patient's own methods, which narrows down debugging and testing.
--- explanation
The top marks need both parts of encapsulation (private data, public methods), validation, and benefits linked to this scenario.
:::

::: q mcq d3 id=oop-26 sec=6
Using the stretch problem's classes, what does `new LoudGreeter().greet("Ali")` print?
- [ ] `Hello, Ali` then `!!!`
- [x] `HEY, Ali` then `!!!`
- [ ] `HEY, Ali` only
- [ ] `Hello, Ali` only
- [ ] `!!!` then `HEY, Ali`
--- explanation
LoudGreeter's `greet` calls `super.greet`, which runs Greeter's `greet` on the same LoudGreeter object; its `greeting()` call therefore runs LoudGreeter's override, giving "HEY". Then "!!!" is printed.
:::
