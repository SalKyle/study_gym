---
id: ocs.1-2-software-and-software-develo.linkers-loaders-and-libraries
title: Linkers, loaders and libraries
version: 1
updated: 2026-12-28
minutes: 95
---
# Objectives
- Explain what a library is, give examples, and evaluate the advantages and disadvantages of using libraries when writing software.
- Describe object code, symbols, external references and relocatable code, and explain why a compiler cannot finish the job of producing a runnable program on its own.
- Explain the two jobs of a linker, symbol resolution and relocation, and trace a linker joining two modules into one executable, using Little Man Computer (LMC) code.
- Compare static and dynamic linking precisely, including their effect on file size, memory use, updates, version problems and portability, and calculate the storage each needs.
- Describe the role of the loader, including relocating a program to its load address and loading dynamically linked libraries, and trace a relocation by hand.
- Answer OCR H446 questions on linkers, loaders and libraries with precise, mark-earning language.

# Prerequisites
- The stages of compilation, and the difference between a compiler, an interpreter and an assembler (the previous two lessons).
- The Little Man Computer instruction set and the idea that an instruction such as `LDA 20` contains an address (the lesson on the CPU and the fetch-decode-execute cycle).
- Subroutines (procedures and functions) as named, reusable blocks of code.
- The idea that the operating system manages memory, from the lesson on memory management, paging and segmentation.

# Why linkers, loaders and libraries matter
When you press "run" on a Python program, or double-click an application, a surprising amount happens before the first instruction of your code executes. The program you wrote is almost never the whole program. It calls `print`, it opens files, it draws windows, it sorts lists, and the code that does all of that was written by somebody else, years ago, and has been used by millions of other programs since. Somehow your code and their code have to be joined into one thing that the processor can run, and that thing has to be placed in memory at an address where it will work.

Three ideas make this possible, and the OCR A-level Computer Science specification (H446) names them together in section 1.2.2, Applications generation, point (f): **linkers and loaders and use of libraries**.

- A **library** is a collection of pre-written, usually pre-compiled, subroutines that programs can use.
- A **linker** is a utility that combines the separately compiled pieces of a program, including any library code it uses, into a single executable file, by resolving references between them.
- A **loader** is the part of the operating system that copies an executable program from secondary storage into main memory, prepares it to run (including any adjustment of addresses and the loading of shared libraries), and starts it.

The order in which these appear in the life of a program is worth fixing in your mind from the start:

1. you write **source code**, perhaps split into several files (modules);
2. a **translator** (compiler or assembler) turns each file into **object code**, which is machine code with gaps and notes in it;
3. the **linker** joins the object code files and the library code they need into one **executable**, filling in the gaps;
4. later, when the program is run, the **loader** places the executable in memory, completes any remaining linking, and passes control to its first instruction.

Steps 1 to 3 happen once, on the developer's computer, at **build time**. Step 4 happens every time the program is run, on the user's computer, at **load time** (and some of it even later, at **run time**). Keeping these two times apart is the key to the whole topic, because the difference between static and dynamic linking is exactly a question of whether library code is joined to your program at build time or at load time.

::: viz svg | The journey from source code to a running process. Follow the arrows from left to right and say, for each box, whether it happens at build time on the developer's machine or at load time on the user's machine. Notice that the library enters in two different places: as object code copied in by the linker (static linking) or as a separate shared file attached by the loader (dynamic linking).
<svg viewBox="0 0 660 330" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif" font-size="12">
<text x="10" y="18" fill="currentColor" font-weight="700">Build time (developer)</text>
<text x="470" y="18" fill="currentColor" font-weight="700">Load time (user)</text>
<line x1="450" y1="8" x2="450" y2="322" stroke="currentColor" stroke-dasharray="4 4"/>
<rect x="10" y="40" width="100" height="40" rx="6" fill="none" stroke="currentColor"/><text x="60" y="58" text-anchor="middle" fill="currentColor">main source</text><text x="60" y="73" text-anchor="middle" fill="currentColor" font-size="10">main.c</text>
<rect x="10" y="110" width="100" height="40" rx="6" fill="none" stroke="currentColor"/><text x="60" y="128" text-anchor="middle" fill="currentColor">module source</text><text x="60" y="143" text-anchor="middle" fill="currentColor" font-size="10">mathlib.c</text>
<rect x="140" y="70" width="80" height="50" rx="6" fill="none" stroke="currentColor" stroke-width="2"/><text x="180" y="99" text-anchor="middle" fill="currentColor" font-weight="600">compiler</text>
<line x1="110" y1="60" x2="140" y2="85" stroke="currentColor"/><line x1="110" y1="130" x2="140" y2="105" stroke="currentColor"/>
<rect x="250" y="40" width="80" height="40" rx="6" fill="none" stroke="currentColor"/><text x="290" y="58" text-anchor="middle" fill="currentColor">object code</text><text x="290" y="73" text-anchor="middle" fill="currentColor" font-size="10">main.o</text>
<rect x="250" y="110" width="80" height="40" rx="6" fill="none" stroke="currentColor"/><text x="290" y="128" text-anchor="middle" fill="currentColor">object code</text><text x="290" y="143" text-anchor="middle" fill="currentColor" font-size="10">mathlib.o</text>
<line x1="220" y1="85" x2="250" y2="60" stroke="currentColor"/><line x1="220" y1="105" x2="250" y2="130" stroke="currentColor"/>
<rect x="250" y="190" width="80" height="44" rx="6" fill="none" stroke="currentColor" stroke-dasharray="5 3"/><text x="290" y="208" text-anchor="middle" fill="currentColor">static library</text><text x="290" y="224" text-anchor="middle" fill="currentColor" font-size="10">libc.a</text>
<rect x="355" y="95" width="80" height="50" rx="6" fill="none" stroke="currentColor" stroke-width="2"/><text x="395" y="124" text-anchor="middle" fill="currentColor" font-weight="600">linker</text>
<line x1="330" y1="60" x2="355" y2="110" stroke="currentColor"/><line x1="330" y1="130" x2="355" y2="125" stroke="currentColor"/><line x1="330" y1="205" x2="370" y2="145" stroke="currentColor" stroke-dasharray="5 3"/>
<text x="300" y="255" text-anchor="middle" fill="currentColor" font-size="10">copied in only if</text><text x="300" y="268" text-anchor="middle" fill="currentColor" font-size="10">statically linked</text>
<rect x="470" y="95" width="80" height="50" rx="6" fill="none" stroke="currentColor"/><text x="510" y="117" text-anchor="middle" fill="currentColor">executable</text><text x="510" y="132" text-anchor="middle" fill="currentColor" font-size="10">on disk</text>
<line x1="435" y1="120" x2="470" y2="120" stroke="currentColor"/><polygon points="470,120 462,115 462,125" fill="currentColor"/>
<rect x="470" y="190" width="80" height="44" rx="6" fill="none" stroke="currentColor"/><text x="510" y="208" text-anchor="middle" fill="currentColor">shared library</text><text x="510" y="224" text-anchor="middle" fill="currentColor" font-size="10">libc.so.6 / .dll</text>
<rect x="575" y="140" width="75" height="50" rx="6" fill="none" stroke="currentColor" stroke-width="2"/><text x="612" y="169" text-anchor="middle" fill="currentColor" font-weight="600">loader</text>
<line x1="550" y1="125" x2="580" y2="145" stroke="currentColor"/><line x1="550" y1="210" x2="580" y2="185" stroke="currentColor"/>
<rect x="575" y="250" width="75" height="60" rx="6" fill="none" stroke="currentColor"/><text x="612" y="275" text-anchor="middle" fill="currentColor">process in</text><text x="612" y="290" text-anchor="middle" fill="currentColor">main memory</text>
<line x1="612" y1="190" x2="612" y2="250" stroke="currentColor"/><polygon points="612,250 607,242 617,242" fill="currentColor"/>
</svg>
:::

Why should a future Cambridge computer scientist care about such plumbing? Three reasons. First, it is examined reliably: questions on static versus dynamic linking, on what a loader does, and on the advantages of libraries appear on H446 Paper 1 in two to six mark chunks, and the answers are predictable if you know the exact points. Second, it explains error messages you will meet constantly. "Undefined reference to `square`", "DLL not found", "ModuleNotFoundError", "symbol lookup error": each is a failure at a precise point in this pipeline, and knowing which point tells you how to fix it. Third, it is a beautiful piece of engineering in its own right. Every university course in systems (Cambridge's Part IA Operating Systems and Part IB Compiler Construction, CMU's 15-213, the free textbook *Operating Systems: Three Easy Pieces*) returns to it, because it sits exactly where compilers, operating systems and hardware meet.

Pause and predict: your program calls a library subroutine called `sqrt`. The compiler translating your program has never seen the code of `sqrt`. What can it put in the machine code where the address of `sqrt` should go? Hold your answer; the next two sections will tell you.

# Libraries
## What a library is
A **library** is a collection of pre-written, pre-tested subroutines (and sometimes constants, types and data) that can be used by other programs. A program that uses a library does not contain the source code of the routines it calls; it simply calls them by name, and the linker or loader makes sure the calls reach the right code.

Almost every program you have ever written has used libraries:

- in Python, `print`, `len` and `sorted` come from the built-in library, and `import math`, `import random` or `import csv` bring in modules from the **standard library**;
- in C, `printf` and `malloc` come from the C standard library, `libc`;
- in Java, `ArrayList` and `Scanner` come from the Java class library;
- operating systems provide huge libraries for windows, files, networks and graphics (the Windows API is supplied in files such as `kernel32.dll` and `user32.dll`);
- specialist libraries cover almost any field: numerical computing (NumPy, LAPACK), cryptography (OpenSSL), image processing, game physics, machine learning.

Libraries come in two broad forms, and it helps to keep them apart.

- **Source libraries** or **modules** are distributed as source code that is translated together with your program. Many Python modules are like this, as are "header-only" libraries in C++.
- **Pre-compiled libraries** are distributed as object code, already translated into machine code. This is the sense OCR usually means. They come as **static libraries** (files such as `libm.a` on Linux or `.lib` on Windows), whose code is copied into your program by the linker, or as **dynamic** (shared) libraries (`.so` files on Linux, `.dll` files on Windows, `.dylib` on macOS), which stay as separate files and are attached when the program is loaded.

Because a pre-compiled library is already machine code, it has two practical consequences. It does not need to be compiled again every time your program is built, which saves time. And its source code need not be given to you at all, which is how closed source libraries are sold: you get the machine code and a description of how to call each routine (its **interface** or **API**), but not the source.

## Advantages of using libraries
These are the points mark schemes look for. Learn each with its reason, because "saves time" alone rarely earns a mark.

1. **Saves development time.** The routines are already written, so the programmer does not have to write them. A team can concentrate on the parts of the problem that are unique to their program.
2. **Already tested, so more reliable.** Library routines have been tested by their authors and used in many other programs, so most errors have already been found and fixed. Using them reduces testing time and the number of bugs in the final program.
3. **Expertise.** Libraries let programmers use code written by specialists in areas they are not experts in, for example mathematics, graphics, encryption or networking. A programmer who writes their own encryption routine will almost certainly make it insecure; a well-known cryptography library has been studied by experts.
4. **Reuse.** The same library can be used by many programs, and within one program from many places, so code is written once and used many times. This is one of the main benefits of modular programming.
5. **Pre-compiled.** Library code does not need to be compiled again with every build, so building a large program is faster. (This applies to compiled libraries, not to source modules.)
6. **Consistency.** Programs that share a library behave consistently, for example all programs on one operating system drawing the same style of dialog box.

## Disadvantages and risks
Libraries are not free of cost, and a good answer to an "evaluate" question needs these too.

1. **Dependence on others.** If the library has a bug or a security vulnerability, every program using it inherits it, and the programmer may not be able to fix it themselves (especially if it is closed source). A famous example is the Heartbleed bug in OpenSSL in 2014, which affected a large share of secure web servers at once.
2. **May not do exactly what is needed.** A general-purpose routine may be slower, larger or less suitable than one written for the specific job, and the programmer must work within its interface.
3. **Larger programs.** Linking in a large library to use one routine can increase the size of the executable (this depends on the linking method, as you will see).
4. **Compatibility and versions.** The program depends on a particular version of the library. If a new version changes how a routine behaves, or a dynamic library is missing or the wrong version on the user's computer, the program may fail.
5. **Licensing.** Libraries come with licences. Some open source licences (such as the GNU GPL) require that programs which include the library are also released as open source; commercial libraries may cost money. This links directly to the open and closed source topic in 1.2.2.
6. **Trust.** Code from an unknown source could be malicious. Attacks that slip harmful code into popular libraries, or publish libraries with names one letter away from popular ones, are a real and growing problem known as software **supply chain** attacks.

Pause and predict: a games company wants to add realistic physics to its new game. Give one reason it should use a physics library and one reason it might write its own. (Use: time, testing and expertise, against speed for their specific game, control over the code, and licence costs.)

## Libraries and the stages of compilation
How does the compiler know that `sqrt` exists, if it has not seen its code? The library comes with a description of each routine's name, parameters and return type: a **header file** in C (`math.h`), a **module interface** in other languages. The compiler uses this during syntax and semantic analysis to check that you called the routine correctly (right number and type of arguments). But the body of the routine is not compiled with your program. In the object code the compiler produces, the call to `sqrt` is left with a gap where the address should be, and a note saying "fill this in with the address of `sqrt`". That note is what the linker reads. This answers the earlier prediction: the compiler cannot put the address in, because it does not know it, so it records the name instead.

# Object code, symbols and relocation
To understand what a linker does, you need to know what it is given. The output of a compiler or assembler is not usually a finished program but an **object file** (or object module), containing **object code**. Object code is machine code, but incomplete in two ways.

## Problem 1: references to things in other modules
A large program is split into modules that are compiled **separately**. When the compiler translates `main.c`, it sees a call to `square`, but `square` is defined in `mathlib.c`, which is compiled at a different moment and may not even exist yet. The compiler knows the **name** `square` but not its **address**.

Names of subroutines and global variables are called **symbols**. Each object file contains a **symbol table** listing:

- the symbols it **defines** and makes available to other modules (its **exports**, sometimes called public or global symbols), with the position of each inside the module;
- the symbols it **uses but does not define** (its **imports**, or **external references**), with every place in the code where each one is used.

A reference to a symbol that is defined in another module is called an **external reference**. Resolving external references, by finding which module defines each symbol and putting the right address into every place that uses it, is the first job of the linker.

## Problem 2: the code does not know where it will be
The compiler translates each module as if it will start at address 0, because it has no idea where the module will end up in the final program. But machine code is full of addresses: every `LDA`, `STA`, `ADD` and `BRA` in LMC contains one. If a module is placed at address 5 instead of 0, every address in it that refers to a location inside the module must have 5 added to it, or the instructions will point at the wrong places.

Code that can be moved like this, because the places holding addresses are recorded, is called **relocatable code**. Adjusting those addresses for the actual position of the code is called **relocation**. The object file contains a **relocation table**: a list of the positions in the code that hold an address relative to the start of the module.

So an object file has, in summary:

| Part | Contents |
|---|---|
| Code | Machine code, assembled as if the module starts at address 0, with gaps for external addresses |
| Exports | Symbols this module defines, with their offsets from the start of the module |
| Imports | Symbols this module uses but does not define, with each position that uses them |
| Relocation table | Positions holding addresses inside this module, to be adjusted when the module is moved |

## An LMC example of object code
LMC has no call and return instructions, so to show linking in its simplest form, imagine an LMC program split into two modules. Module `MAIN` reads a number, stores it, and jumps to a subroutine `DOUBLE` in another module; `DOUBLE` prints twice the number and jumps back to a label `BACK` in `MAIN`.

```
; module MAIN                ; module DOUBLE
        INP                  DOUBLE  LDA NUM
        STA NUM                      ADD NUM
        BRA DOUBLE                   OUT
BACK    HLT                          BRA BACK
NUM     DAT 0
```

`MAIN` defines `BACK` and `NUM` (and uses them in `DOUBLE`'s code, so it must export them) and uses `DOUBLE`, which it does not define. `DOUBLE` defines `DOUBLE` and uses `NUM` and `BACK`, which it does not define.

Assembling each module separately, from address 0, gives this object code. Recall the LMC opcodes: `INP` is 901, `OUT` is 902, `HLT` is 000, `ADD` is 1xx, `STA` is 3xx, `LDA` is 5xx, `BRA` is 6xx.

| Module | Offset | Source | Object code | Note |
|---|---|---|---|---|
| MAIN | 0 | `INP` | 901 | |
| MAIN | 1 | `STA NUM` | 304 | local address: relocate |
| MAIN | 2 | `BRA DOUBLE` | 600 | external: gap for `DOUBLE` |
| MAIN | 3 | `BACK HLT` | 000 | exports `BACK` = offset 3 |
| MAIN | 4 | `NUM DAT 0` | 000 | exports `NUM` = offset 4 |
| DOUBLE | 0 | `DOUBLE LDA NUM` | 500 | exports `DOUBLE` = offset 0; external `NUM` |
| DOUBLE | 1 | `ADD NUM` | 100 | external `NUM` |
| DOUBLE | 2 | `OUT` | 902 | |
| DOUBLE | 3 | `BRA BACK` | 600 | external `BACK` |

Look at the entries 600, 500 and 100. The assembler has written the opcode but left the address part as 00, because it cannot know it. These are the gaps. Look also at 304: the assembler knew `NUM` was at offset 4 within `MAIN`, but that is only correct if `MAIN` starts at address 0, so position 1 goes into `MAIN`'s relocation table.

Pause and predict: if `MAIN` is placed at address 0 and `DOUBLE` straight after it, at what address does `DOUBLE` start? What will the instruction at `MAIN`'s offset 2 become?

# What the linker does
A **linker** (sometimes called a link editor) takes a set of object files, plus any libraries they need, and produces a single **executable file**. It does two jobs, which are worth naming exactly.

1. **Symbol resolution.** For every external reference, find the module that defines that symbol, and fill in its address at every place it is used. If no module defines it, report an **unresolved external reference** (on Linux, "undefined reference to ..."). If two modules both define it, report a **duplicate** (or "multiple definition") error.
2. **Relocation.** Decide where each module goes in the combined program, give it a **base address**, and add that base address to every local address recorded in its relocation table, so every instruction points at the right place in the combined program.

A typical linker works in two passes.

- **Pass 1.** Place the modules one after another, giving each a base address (the first at 0, the next at the length of the first, and so on). Build a **global symbol table** by adding each module's base address to the offsets of the symbols it exports.
- **Pass 2.** Go through each module's code. Add the module's base address to every position in its relocation table. Add the global address of the symbol to every position in its imports list. Write the result into the executable.

The linker also records the program's **entry point**, the address where execution must begin, and (for a dynamically linked program) a list of the shared libraries the program needs.

## Linking the LMC example
Here is the whole process for `MAIN` and `DOUBLE`, placed in that order. Step through it, predicting each line before you reveal it.

::: viz steps | Linking MAIN (5 locations) and DOUBLE (4 locations) in that order. At each step, before revealing it, say which job the linker is doing (placing, building the symbol table, relocating or resolving) and what the affected memory location will contain. Notice that MAIN's own addresses need no change because its base is 0, but DOUBLE's code is full of gaps that only the global symbol table can fill.
**Pass 1, placing.** `MAIN` has 5 locations, so it gets base address **0** and occupies 0 to 4. `DOUBLE` has 4 locations, so it gets base address **5** and occupies 5 to 8.
--- step
**Pass 1, global symbol table.** Add each module's base to its exported offsets: `BACK` = 0 + 3 = **3**, `NUM` = 0 + 4 = **4**, `DOUBLE` = 5 + 0 = **5**.
--- step
**Pass 2, MAIN.** Relocation table: position 1 holds 304. Add base 0: still **304**. Imports: position 2 needs `DOUBLE` = 5, so 600 becomes **605**.
--- step
**Pass 2, DOUBLE.** Relocation table empty. Imports: position 0 needs `NUM` = 4, so 500 becomes **504**; position 1 needs `NUM`, so 100 becomes **104**; position 3 needs `BACK` = 3, so 600 becomes **603**.
--- step
**Executable image.** Addresses 0 to 8: `901 304 605 000 000 504 104 902 603`. Entry point 0. Running it with input 21: `INP` gives 21, `STA 4` stores it, `BRA 5` jumps into `DOUBLE`, `LDA 4` and `ADD 4` make 42, `OUT` prints **42**, `BRA 3` returns to `HLT`.
:::

The result was checked by running a small linker and an LMC simulator written in Python. The linker below follows the two passes exactly; you can run it yourself and change the order of the modules.

```python
MAIN = {"code": [901, 304, 600, 0, 0],
        "exports": {"BACK": 3, "NUM": 4},
        "relocate": [1],
        "imports": {2: "DOUBLE"}}
DOUBLE = {"code": [500, 100, 902, 600],
          "exports": {"DOUBLE": 0},
          "relocate": [],
          "imports": {0: "NUM", 1: "NUM", 3: "BACK"}}

def link(objects):
    base, symbols, image = 0, {}, []
    for obj in objects:                      # pass 1: place modules, collect symbols
        obj["base"] = base
        for name, offset in obj["exports"].items():
            if name in symbols:
                raise ValueError("duplicate symbol " + name)
            symbols[name] = base + offset
        base += len(obj["code"])
    for obj in objects:                      # pass 2: relocate and resolve
        code = obj["code"][:]
        for i in obj["relocate"]:
            code[i] += obj["base"]
        for i, name in obj["imports"].items():
            if name not in symbols:
                raise ValueError("unresolved external reference " + name)
            code[i] += symbols[name]
        image += code
    return image, symbols

print(link([MAIN, DOUBLE]))
# ([901, 304, 605, 0, 0, 504, 104, 902, 603], {'BACK': 3, 'NUM': 4, 'DOUBLE': 5})
```

Adding the address to the instruction works because an LMC instruction is the opcode times 100 plus the address, and the gap is 00. Real linkers do the same thing with binary fields inside instructions.

## Linker errors
The two classic linker errors follow directly from symbol resolution.

- **Unresolved external reference.** `link([MAIN])` on its own fails with "unresolved external reference DOUBLE", because nothing defines `DOUBLE`. In C this is "undefined reference to `square`", and it usually means you forgot to include a module or library when linking. Note that the program **compiled** without error: the compiler only needed to know that `square` existed and how to call it.
- **Duplicate symbol.** If two modules both export `NUM`, the linker cannot know which one is meant, and stops. In C this is "multiple definition of ...".

These are neither syntax errors nor logic errors. They are found after compilation, at link time, which is a fact examiners like: an error in a program can be reported by the compiler, by the linker, by the loader or at run time, and knowing which one tells you what went wrong.

## Why not just compile everything together?
A fair question: if all the source were compiled at once, the compiler would know every address and no linker would be needed. Separate compilation and linking win for several reasons.

- **Speed of building.** In a program of thousands of files, changing one file means recompiling only that file and relinking, not recompiling everything. Linking is far quicker than compiling.
- **Libraries without source.** Pre-compiled and closed source libraries can be used, because only their object code is needed.
- **Teams.** Different programmers can compile and test their own modules independently.
- **Mixing languages.** Modules written in different languages (C, assembly, Fortran) can be linked together, provided they agree on how subroutines are called, because the linker only sees object code.

# Static and dynamic linking
The most examined part of this topic is the difference between the two ways of joining library code to a program.

## Static linking
In **static linking**, the linker **copies** the object code of every library routine the program uses **into the executable file** at build time. All external references are resolved before the program is ever run. The executable is self-contained.

Consequences:

- **Larger executable.** The library code is inside the file. If ten programs use the same library, there are ten copies of it on disk, and if they run at the same time, ten copies in memory.
- **No dependency problems.** The program will run on any compatible computer without needing the library to be installed there, and a different version of the library on the user's machine cannot break it.
- **Version is fixed.** The program keeps the version of the library it was built with. That is good for predictability, and bad when the library has a bug or security flaw: the program must be **relinked and redistributed** to get the fix.
- **Slightly faster start and calls.** No time is spent finding and attaching libraries at load time, and calls go straight to the code.

## Dynamic linking
In **dynamic linking**, the library code is **not copied** into the executable. The linker instead records **which shared library** each external symbol comes from and leaves a reference (a stub, or an entry in a table of addresses). When the program is **loaded** (or when a routine is first called), the **loader** finds the shared library file, loads it into memory if it is not already there, and fills in the actual addresses.

Consequences:

- **Smaller executable.** Only references to the library are stored in the file.
- **One copy shared.** A shared library in memory can be used by many running programs at once, because the operating system maps the same physical pages of library code into each process (the paging you met in memory management makes this cheap). This saves both disk space and RAM.
- **Updates reach every program.** Fix a bug or close a security hole in the shared library, and every program that uses it benefits the next time it runs, without being recompiled or redistributed.
- **Dependency risk.** The program needs the right library to be present on the user's computer. If it is missing, the program will not start ("The program can't start because ... .dll is missing"). If an update changes the library's behaviour or interface, programs that relied on the old behaviour may break. On early versions of Windows, installers that overwrote shared DLLs with incompatible versions caused so many failures that the problem was nicknamed **DLL hell**. Modern systems reduce it with version numbers in library names (`libc.so.6`), side-by-side installation of several versions, and package managers.
- **Slight time overhead.** Libraries must be found and attached at load time, and calls usually go through a table of addresses, which costs a little time.
- **Security risk of substitution.** If an attacker can place a malicious library where the loader looks first, the program will load it. This is called DLL hijacking or library injection.

## Side by side
| | Static linking | Dynamic linking |
|---|---|---|
| When library code is joined | Build time, by the linker | Load time or run time, by the loader |
| Where the library code lives | Inside the executable | In a separate shared library file |
| Executable size | Larger | Smaller |
| Copies on disk and in RAM for many programs | One per program | One shared by all |
| Library missing on user's machine | No problem | Program will not run |
| Bug fix in library | Program must be relinked and redistributed | Every program gets it automatically |
| Risk from a library update | None, version fixed | New version may break the program |
| Speed | Slightly faster to load and call | Small overhead at load and on calls |

## How much space? A calculation
Suppose $n$ programs each have $p$ megabytes of their own code and each use the same library of size $L$ megabytes, and ignore the small extra data that dynamic linking needs.

- Statically linked, each executable contains its own code and the library, so the total is
$$S(n) = n(p + L).$$
- Dynamically linked, each executable contains only its own code, and one copy of the library is stored, so the total is
$$D(n) = np + L.$$

The saving is $S(n) - D(n) = nL - L = (n - 1)L$. For one program there is no saving, which makes sense: one copy of the library is needed either way. Every extra program that shares the library saves another $L$.

With $p = 0.2$ MB, $L = 1.5$ MB and $n = 10$ programs: $S = 10 \times 1.7 = 17$ MB and $D = 10 \times 0.2 + 1.5 = 3.5$ MB, a saving of $9 \times 1.5 = 13.5$ MB.

The same reasoning applies to memory when the programs run at the same time, because the shared library's code pages are loaded once and shared.

::: viz plot x=0:20 y=0:40 | Total storage in MB against the number of programs n (along the x-axis) that use the same library. With the starting values, read off n = 10: static 17 MB, dynamic 3.5 MB. Drag L (the library size) up and watch the static line steepen while the dynamic line only rises; drag p (each program's own code) and notice that it moves both lines equally, so it never changes the saving. Notice that the lines meet at n = 1, where the saving (n - 1)L is zero.
static = x*(p + L)
dynamic = x*p + L
param p = 0.2 [0, 2]
param L = 1.5 [0, 5]
:::

## Which to choose?
Neither method is always better, and examiners reward answers that match the choice to the situation.

- **Static linking suits** programs that must run on machines where you cannot control what is installed (embedded systems, a tool distributed as one file, a program for a small device with no operating system to load libraries), programs that must behave identically for years (safety-critical or scientific software, where a library update changing a result would be unacceptable), and small programs using little library code.
- **Dynamic linking suits** operating systems and desktop systems where many programs share large libraries (the graphical interface, the C library), software that needs security fixes quickly, and plug-in systems where code is added while the program runs.

In practice most programs on a desktop operating system are dynamically linked against the system libraries, while some modern languages (Go and Rust, for example) link their own libraries statically by default to make programs easy to distribute.

Pause and predict: a hospital runs a program that calculates drug doses, built against version 2.1 of a maths library. A new version of the library rounds some results differently. Which linking method protects the hospital, and what does it cost them?

# What the loader does
The executable now sits on disk. Running it is the job of the **loader**, a part of the operating system.

## The loader's jobs
When you ask the operating system to run a program, the loader:

1. **reads the executable's header** to find out how large the program is, where its code and data go, which shared libraries it needs, and its entry point;
2. **allocates memory** for the program (working with the memory manager: in a paged system it sets up the process's page table);
3. **copies the program's code and data from secondary storage into main memory** (in a modern system, it maps them so that pages are copied in when first used);
4. **relocates** the program if it is loaded at an address different from the one it was linked for, by adding the load address to every address recorded as relocatable;
5. **loads and links shared libraries** for a dynamically linked program: finds each library file, loads it into memory unless it is already there, and fills in the addresses of the routines the program uses;
6. sets up the **stack** and the program's arguments, and finally sets the **program counter** to the program's **entry point**, so the first instruction is fetched.

OCR-based mark schemes summarise this as: the loader is part of the operating system; it copies the program from secondary storage into main memory, ready to be executed; it handles relocation of addresses; and with dynamic linking it loads the required libraries into memory and links them.

## Relocation at load time
Why would a program be loaded at an address other than the one it was linked for? In a multitasking system, several programs are in memory at once, and the operating system decides at load time where there is free space. A program linked to start at 0 might be given locations 40 onwards.

The executable therefore keeps a relocation table, just as object files do. Take our linked LMC image and suppose the operating system loads it at **base address 40**. The positions holding addresses are 1, 2, 5, 6 and 8 (`STA 4`, `BRA 5`, `LDA 4`, `ADD 4`, `BRA 3`). The loader adds 40 to each.

| Address in file | Linked value | Holds an address? | Loaded at | Loaded value |
|---|---|---|---|---|
| 0 | 901 | no | 40 | 901 |
| 1 | 304 | yes | 41 | 344 |
| 2 | 605 | yes | 42 | 645 |
| 3 | 000 | no | 43 | 000 |
| 4 | 000 | no (data) | 44 | 000 |
| 5 | 504 | yes | 45 | 544 |
| 6 | 104 | yes | 46 | 144 |
| 7 | 902 | no | 47 | 902 |
| 8 | 603 | yes | 48 | 643 |

The loader then sets the PC to 40, the relocated entry point. Simulating this image from address 40 with input 21 again outputs 42, which confirms that every address was adjusted. Notice that `901`, `902` and `000` were left alone: `INP`, `OUT` and `HLT` contain no address, and the 000 at address 44 is data. Adding 40 to them would wreck the program, which is exactly why the relocation table lists only positions that hold addresses.

::: viz steps | A relocating loader placing the linked image at base address 40. At each step, before revealing it, decide whether the location holds an address and so whether it changes. Notice that the loader never has to understand the program: it simply adds 40 at the positions listed in the relocation table.
**Header.** Size 9 locations, entry point 0, relocation table: positions 1, 2, 5, 6, 8. The operating system finds free memory starting at **40**.
--- step
**Copy.** Locations 0 to 8 of the file are copied into memory locations 40 to 48 unchanged.
--- step
**Relocate positions 1 and 2.** 304 (`STA 4`) becomes **344**; 605 (`BRA 5`) becomes **645**.
--- step
**Relocate positions 5, 6 and 8.** 504 becomes **544**; 104 becomes **144**; 603 becomes **643**. Positions 0, 3, 4 and 7 are not in the table and are left alone.
--- step
**Start.** The PC is set to the relocated entry point, 0 + 40 = **40**. With input 21 the program outputs 42, exactly as before.
:::

There is a second way to achieve the same effect. Instead of changing the program, the hardware can add a **base register** to every address as the program runs (the program uses addresses from 0, and the processor adds the base, 40, to each one). And in a modern system with **virtual memory**, each process has its own virtual address space, so the program can be loaded at the same virtual address every time and the page table maps it to whatever physical frames are free. Relocation still matters for shared libraries, though, because a library may be loaded at different addresses in different processes. Modern libraries are therefore compiled as **position-independent code**, which uses addresses relative to the current instruction instead of absolute ones, so it works wherever it is placed. Operating systems also deliberately load programs and libraries at random addresses each time (**address space layout randomisation**), which makes many attacks harder.

## Dynamic loading during a run
Some programs load libraries not at the start but while they are running, when a feature is first needed: plug-ins, drivers and Python's `import` statement all work like this. The program asks the operating system to load the library (`dlopen` on Linux, `LoadLibrary` on Windows) and then looks up the address of a routine by its name. Many systems also use **lazy binding**: the address of a dynamically linked routine is filled in only the first time it is called, which makes programs start faster because unused routines are never looked up.

## Linker and loader compared
Students often blur the two. Hold them apart like this:

| | Linker | Loader |
|---|---|---|
| Is a | Utility program (part of the development tools) | Part of the operating system |
| Runs | Once, when the program is built | Every time the program is run |
| Input | Object files and libraries | Executable file on secondary storage |
| Output | Executable file | A program in main memory, ready to run |
| Main jobs | Resolve external references; relocate modules; copy in static library code | Copy into memory; relocate to load address; load and link shared libraries; set PC to entry point |

Pause and predict: a program runs perfectly on your computer but, on a friend's, fails before its first instruction with a message that `libfoo.so.3` cannot be found. Which of the two, linker or loader, reported the error, and what does that tell you about how the program was linked?

# Seeing it on a real system
Everything above can be watched happening with free tools on any Linux computer (or on Windows using the Windows Subsystem for Linux). The commands and outputs below were run on Ubuntu 24.04 with the GCC 13.3 compiler. You do not need to memorise them, but seeing a real symbol table makes the ideas solid.

Two C source files: `main.c` calls `square`, which is defined in `mathlib.c`, and `printf`, which comes from the C library.

```c
/* main.c */
#include <stdio.h>
int square(int x);
int main(void) {
    printf("%d\n", square(12));
    return 0;
}
```

```c
/* mathlib.c */
int square(int x) {
    return x * x;
}
```

Compile each file to object code only (`-c` means "compile, do not link"), then list the symbols with `nm`:

```
$ gcc -c main.c mathlib.c
$ nm main.o
0000000000000000 T main
                 U printf
                 U square
$ nm mathlib.o
0000000000000000 T square
```

`T` means "defined in the code (text) section of this file" and `U` means **undefined**: an external reference. `main.o` defines `main` and has two external references, `square` and `printf`. Its relocation table, shown by `readelf -r main.o`, lists the exact byte positions where the addresses of `square` and `printf` must be filled in (offsets 0xe and 0x24 in this build).

Now try to link `main.o` on its own:

```
$ gcc main.o -o prog
/usr/bin/ld: main.o: in function `main':
main.c:(.text+0xe): undefined reference to `square'
collect2: error: ld returned 1 exit status
```

This is the unresolved external reference, reported by `ld`, the linker, not by the compiler. Notice it points at offset 0xe, the very position in the relocation table. Linking both object files works, and we can do it both ways:

```
$ gcc main.o mathlib.o -o prog_dyn             # dynamic linking (the default)
$ gcc -static main.o mathlib.o -o prog_static  # static linking
$ ./prog_dyn
144
$ ls -l prog_dyn prog_static
  16024 prog_dyn
 785344 prog_static
$ ldd prog_dyn
        linux-vdso.so.1
        libc.so.6 => /lib/x86_64-linux-gnu/libc.so.6
        /lib64/ld-linux-x86-64.so.2
$ ldd prog_static
        not a dynamic executable
```

(The `ls` and `ldd` output is trimmed to the relevant columns.) Both print 144. The statically linked file is 785,344 bytes against 16,024, about 49 times larger, because it contains a copy of every part of the C library that `printf` needs. `ldd` lists the shared libraries the dynamic version depends on. The last of them, `ld-linux-x86-64.so.2`, is the **dynamic loader** itself: the kernel loads the program and this small program, which then finds and attaches `libc.so.6` before jumping to `main`. Exact sizes vary with compiler and library versions, but the ratio is always large for a small program.

Python shows dynamic loading at run time. The line `import math` asks the interpreter, while the program is running, to find the `math` module and load it; on many systems this module is itself a compiled shared library. If the module cannot be found, you get `ModuleNotFoundError` at the moment the `import` runs, which is the Python cousin of "DLL not found".

# How OCR examines this
Questions on 1.2.2(f) appear on Paper 1 (Computer systems). They are usually short and definitional, sometimes set in a scenario, and occasionally fold into a longer question about translators. The common types, with a method for each:

- **"Explain what is meant by a library" or "Describe the purpose of a linker / loader" (2 to 3 marks).** Give a definition with its purpose and one precise detail. Library: pre-written, pre-compiled, tested subroutines that can be used in other programs. Linker: combines object code from separately compiled modules and libraries into one executable, resolving references (addresses) between them. Loader: part of the operating system that copies the program from secondary storage into main memory, ready to run, and loads any dynamically linked libraries.
- **"Give two advantages of using libraries" (2 to 4 marks).** Each point needs its reason: saves time because already written; reliable because already tested; uses experts' code; reusable across programs; pre-compiled so not recompiled.
- **"Compare static and dynamic linking" or "Explain the difference" (4 marks).** Make paired points, each one about both methods: where the code goes (copied into executable versus referenced and loaded at run time), file size, sharing of one copy, effect of library updates, dependence on the library being present. Use "whereas" to make each pair explicit.
- **"Evaluate" or "Discuss" in a scenario (6 to 9 marks).** Apply each point to the scenario (a games company, an embedded device, a bank), weigh them, and reach a justified conclusion. A point that is true but not applied gains less.
- **Process questions.** Put compilation, linking and loading in order and say what each produces.

The words that earn marks: *pre-compiled*, *pre-tested*, *subroutines*, *object code*, *external references*, *resolve*, *executable*, *copied into*, *at run time*, *shared*, *secondary storage*, *main memory*, *part of the operating system*, *relocate*, *addresses*.

::: example d1 | Defining the three terms
State the purpose of each of the following: (a) a library, (b) a linker, (c) a loader. [6 marks]
--- solution
(a) A library is a collection of **pre-written, pre-compiled and tested subroutines** (B1) that can be **used by other programs**, so the programmer does not have to write that code themselves (B1).

(b) A linker **combines the object code** of separately compiled modules and the library routines they use **into a single executable file** (B1), by **resolving the external references** between them, putting the correct address in place of each reference to a subroutine or variable in another module (B1).

(c) A loader is **part of the operating system** (B1) that **copies the executable program from secondary storage into main memory** so it can be executed, adjusting addresses where necessary and, for a dynamically linked program, **loading the required shared libraries** (B1).

Each part has one mark for what it is and one for a precise detail of what it does. "The loader loads the program" earns nothing: say from where to where.
:::

::: example d2 | Static or dynamic?
A small company sells a stock control program that uses a large reporting library of 40 MB. The program's own code is 5 MB. Customers install it on office computers that already run several other programs using the same library.

(a) Calculate the total disk space used by the reporting library and three such programs (this one and two others, each with 5 MB of its own code) if all are statically linked, and if all are dynamically linked. [2 marks]

(b) The library's developers release a security fix. Explain how this affects the company if its program is (i) statically linked, (ii) dynamically linked. [4 marks]
--- solution
(a) Statically linked, each program contains its own copy: $3 \times (5 + 40) = 135$ MB (B1). Dynamically linked, one shared copy: $3 \times 5 + 40 = 55$ MB (B1). The saving is $(3 - 1) \times 40 = 80$ MB, as the formula $(n-1)L$ predicts.

(b)(i) Statically linked: the old, vulnerable library code is **inside the company's executable** (B1), so the company must **relink the program with the new library and send a new version** to every customer before they are protected (B1).

(ii) Dynamically linked: the program **uses the shared library file on the customer's computer at run time** (B1), so once the library is updated on that computer the program is protected the next time it runs, **with no new version of the program** needed (B1). (A further mark-worthy point: the company should test that the new library version does not change behaviour the program relies on.)

All three totals were checked by computation.
:::

::: example d2 | Tracing a link
Two LMC modules are assembled separately, each from address 0.

```
; module A                   ; module B
        LDA X                ADDONE  ADD ONE
        BRA ADDONE                   STA X
DONE    OUT                          BRA DONE
        HLT                  ONE     DAT 1
X       DAT 7
```

Module A exports `DONE` and `X` and imports `ADDONE`; module B exports `ADDONE` and imports `X` and `DONE`. The linker places A first.

(a) Give the base address of B and the global symbol table. [2 marks]
(b) Give the linked machine code at every address. [3 marks]
(c) State the output when the program runs. [1 mark]
--- solution
(a) A has 5 locations (0 to 4), so B's base is **5** (B1). Global symbol table: `DONE` = 2, `X` = 4, `ADDONE` = 5 + 0 = 5 (B1). `ONE` is local to B and not exported, so it is not in the global table: B's reference to it is in B's relocation table and becomes 5 + 3 = 8.

(b) A: `LDA X` = 504, `BRA ADDONE` = 605, `DONE OUT` = 902, `HLT` = 000, `X DAT 7` = 007. B: `ADD ONE` was assembled as 103 (offset 3) and relocated by 5 to **108**; `STA X` = **304**; `BRA DONE` = **602**; `ONE DAT 1` = 001. Full image: `504 605 902 000 007 108 304 602 001` (B1 for A, B1 for relocating `ADD ONE`, B1 for resolving `X` and `DONE`).

(c) LDA 4 loads 7; BRA 5 jumps to B; ADD 8 adds 1, giving 8; STA 4 stores it; BRA 2 returns; OUT prints **8** (B1).

The image and output were checked with the Python linker and LMC simulator from this lesson.
:::

::: example d3 | Order matters: relocation and the entry point
The modules `MAIN` and `DOUBLE` from this lesson are linked in the opposite order, `DOUBLE` first.

(a) Give the base address of each module and the global symbol table. [2 marks]
(b) Give the linked image. [3 marks]
(c) Explain why the program will not work if execution starts at address 0, and how the linker deals with this. [2 marks]
--- solution
(a) `DOUBLE` has 4 locations, so its base is 0; `MAIN` gets base **4** (B1). Symbols: `DOUBLE` = 0, `BACK` = 4 + 3 = **7**, `NUM` = 4 + 4 = **8** (B1).

(b) `DOUBLE`: `LDA NUM` 500 + 8 = **508**; `ADD NUM` **108**; `OUT` 902; `BRA BACK` 600 + 7 = **607**. `MAIN`: `INP` 901; `STA NUM`, in the relocation table, 304 + 4 = **308**; `BRA DOUBLE` 600 + 0 = **600**; `HLT` 000; `NUM` 000 (B1 each for the symbols, the relocation of `STA NUM`, and the resolved branches). Image: `508 108 902 607 901 308 600 000 000`.

(c) Address 0 now holds `DOUBLE`'s first instruction, `LDA 8`, so starting there would skip `INP` and print 0 + 0 = 0 before jumping to `HLT` (B1). The linker records the program's **entry point**, address 4, the relocated position of `MAIN`'s first instruction, in the executable's header; the loader sets the PC to the entry point instead of assuming 0 (B1).

Simulating from address 4 with input 21 outputs 42; simulating from address 0 outputs 0. Both checked by running.
:::

::: example d3 | Relocating loader
A linked program image, linked to run from address 0, is:

| Address | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| Contents | 901 | 205 | 803 | 902 | 000 | 010 |

The relocation table lists positions 1 and 2. The loader places the program at base address 60.

(a) Write the contents of memory locations 60 to 65 after loading. [2 marks]
(b) Explain why position 5 is not in the relocation table even though its contents, 010, look like an address. [1 mark]
(c) Describe the program's behaviour with input 25, and with input 3. [2 marks]
--- solution
(a) 60: 901; 61: 205 + 60 = **265**; 62: 803 + 60 = **863**; 63: 902; 64: 000; 65: 010 (B1 for 265 and 863, B1 for leaving the others alone).

(b) Location 5 is **data** (the constant 10), not an instruction containing an address, so adding 60 would change the value the program uses (B1). Only the assembler and linker know which numbers are addresses, which is why they record them for the loader.

(c) The program reads a number, subtracts the 10 stored at 65, and branches to 63 if the result is zero or positive. With 25: 25 - 10 = 15 is positive, so it jumps to `OUT`, printing **15**, then halts (B1). With 3: 3 - 10 is negative, so it does not branch; it falls through to address 63 anyway, which is `OUT`. In LMC, after a subtraction that goes negative the accumulator's value is unreliable, and in the simulator used here it prints 993 (the result modulo 1000) (B1). The branch target and the next instruction are the same location, so the branch makes no difference: a point worth noticing when tracing.

Checked with the LMC simulator: inputs 25 and 3 give outputs 15 and 993.
:::

::: stretch | Two programs, one library, three linking plans
A school's IT system runs 8 programs. Each has 12 MB of its own code. Five of them use library P (60 MB) and all eight use library Q (25 MB). At peak time, 6 of the programs run at once, including 4 of the five that use P. Assume that a dynamically linked library is stored once on disk and loaded once into memory however many running programs use it, that a statically linked program contains a full copy of each library it uses, and that a running program occupies memory equal to its file size (plus shared libraries, if dynamic).

(a) Find the total disk space for the 8 programs and any shared libraries if (i) everything is statically linked, (ii) everything is dynamically linked.

(b) Find the memory used at peak time under each plan.

(c) A third plan links Q statically and P dynamically. Find the disk space and the peak memory, and give one reason, unrelated to space, why someone might choose this mixed plan.

(d) Show that, for a library of size $L$ used by $k$ programs of which $r \geq 1$ run at once, dynamic linking saves $(k-1)L$ on disk and $(r-1)L$ in memory, and explain why the memory saving can be zero even when the disk saving is large.
--- solution
(a)(i) Static: programs using P contain 12 + 60 + 25 = 97 MB each; the other three contain 12 + 25 = 37 MB. Total $5 \times 97 + 3 \times 37 = 485 + 111 = 596$ MB.

(ii) Dynamic: $8 \times 12 = 96$ MB of programs, plus one copy of P (60) and one of Q (25): $96 + 85 = 181$ MB.

(b) Static: 4 running programs use P (97 MB each) and 2 do not (37 MB each): $4 \times 97 + 2 \times 37 = 388 + 74 = 462$ MB. Dynamic: $6 \times 12 = 72$ MB, plus P once and Q once: $72 + 60 + 25 = 157$ MB.

(c) Mixed: every program contains Q, so the five P programs are 12 + 25 = 37 MB and the other three are also 37 MB; all eight are 37 MB, giving $8 \times 37 = 296$ MB, plus one shared copy of P: **356** MB on disk. Peak memory: $6 \times 37 = 222$ MB plus P once: **282** MB. A reason: Q might be a library whose behaviour must not change (for example one that computes exam grades, where an update could change results), so fixing its version by static linking is worth the space, while P (say, a printing library) benefits from receiving updates automatically.

(d) On disk, static stores $k$ copies and dynamic one, so the saving is $kL - L = (k-1)L$. In memory, static has $r$ copies loaded and dynamic one, saving $(r-1)L$. If only one of the $k$ programs runs at a time, $r = 1$ and the memory saving is zero, however large $k$ is: sharing in memory only helps when programs that use the library run at the same time. Check with P: $k = 5$, $r = 4$, disk saving $4 \times 60 = 240$ MB and memory saving $3 \times 60 = 180$ MB; and indeed the totals in (a) and (b) for P alone differ by these amounts (the Q savings, $7 \times 25 = 175$ and $5 \times 25 = 125$, make up the rest: $240 + 175 = 415 = 596 - 181$ and $180 + 125 = 305 = 462 - 157$).

All figures were checked by computation.
:::

# Common mistakes
- **Saying the compiler links the program.** The compiler produces object code; the linker joins it. (Commands such as `gcc` run both, which hides the difference.)
- **Saying "the loader loads the program" without saying where from and where to.** Write: from secondary storage into main memory.
- **Forgetting that the loader is part of the operating system.** The linker is a development utility; the loader belongs to the operating system.
- **Saying dynamic linking puts the library "in" the program.** It puts only a reference to the library in the executable; the code stays in a separate shared file.
- **Getting the update point backwards.** Static: the program keeps the old version and must be relinked. Dynamic: the program gets the new version automatically, which can fix it or break it.
- **Claiming dynamic linking always saves memory.** It saves memory only when programs sharing the library run at the same time; it always saves disk space when more than one program uses the library.
- **Adding the base address to every location when relocating.** Only locations that hold addresses are adjusted, as listed in the relocation table; instructions with no address and data are left alone.
- **Calling a missing library a syntax error.** An unresolved reference is reported by the linker; a missing shared library is reported by the loader when the program starts.
- **Listing library advantages without reasons.** "Saves time" earns more with "because the code is already written and tested".

# Exam technique
- For "describe" questions, use the two-part pattern: what it is, then what it does in precise terms.
- For "compare" questions, write paired sentences with "whereas" so each mark point covers both methods. Four marks means four distinct pairs: location of library code, executable size, effect of updates, dependency on the library being present (or sharing between programs).
- In scenario questions, name the scenario in every point ("the company's customers would ...").
- When asked for advantages of libraries, give a benefit and its cause each time. Pre-written, pre-tested, written by experts, reusable, pre-compiled: five different reasons, so five different marks.
- In a trace, show the base addresses and symbol table before the final code, so method marks are available even if one value slips.
- Never confuse linking (build time) with loading (each run).

# Board notes
- **OCR H446** 1.2.2(f) names linkers, loaders and the use of libraries, alongside translators and the stages of compilation in 1.2.2(d) and (e). Static and dynamic linking and the advantages of libraries are the most common question focus. The AS course (H046) contains the same point.
- **AQA 7517** covers libraries in its programming content and the role of translators, but does not ask about linkers and loaders by name in the same detail.
- **Cambridge International 9618** covers program libraries, including the benefits of library routines and dynamic link library (DLL) files, in its software section.
- University courses (for example CMU 15-213, chapter 7 of *Computer Systems: A Programmer's Perspective*, and the OSTEP chapters on address spaces and relocation) go further into object file formats, the procedure linkage table used for lazy binding, and position-independent code.

# Connections
- **Translators and stages of compilation (1.2.2(d) and (e)).** The compiler's output, object code with a symbol table, is the linker's input. An assembler produces relocatable object code in the same way.
- **Memory management, paging and segmentation (1.2.1).** The loader allocates memory, and paging is what lets one copy of a shared library appear in many processes.
- **Operating systems and utilities (1.2.1, 1.2.2).** The loader is an operating system function; the linker is a utility.
- **Open and closed source (1.2.2).** Pre-compiled libraries are how closed source code is distributed; library licences decide what you may do with a program that uses them.
- **The CPU and the fetch-decode-execute cycle (1.1.1).** The loader's last act is to set the program counter to the entry point, starting the first fetch.
- **Modular programming and subroutines (2.2).** Libraries are modular design at the scale of whole programs and teams.
- **Security (1.3).** Library hijacking, supply chain attacks and address space layout randomisation connect this topic to network security and threats.

# Summary
- A **library** is a collection of pre-written, pre-compiled, tested subroutines that programs can use. Advantages: saves time, reliable, written by experts, reusable, already compiled. Disadvantages: dependence on others' bugs, may not fit exactly, size, version problems, licences, trust.
- Object code contains machine code assembled from address 0, a **symbol table** of exports and imports (external references), and a **relocation table**.
- A **linker** combines object files and libraries into one executable. Its two jobs are **symbol resolution** (filling in addresses of external references; errors: unresolved and duplicate symbols) and **relocation** (adding each module's base address to its local addresses). It records the entry point.
- **Static linking** copies library code into the executable at build time: larger files, one copy per program, self-contained, version fixed, must relink for fixes.
- **Dynamic linking** stores references; the loader attaches a shared library at load or run time: smaller files, one shared copy, automatic updates, but the library must be present and a new version can break the program. Saving on disk is $(n-1)L$.
- A **loader**, part of the operating system, copies the program from secondary storage into main memory, relocates it to its load address, loads and links shared libraries, and sets the PC to the entry point.

# Sources
- OCR, A Level Computer Science H446 specification, section 1.2.2 Applications generation, point (f): linkers and loaders and use of libraries (as listed in the 101computing.net index of H446/01 section 1.2).
- Physics and Maths Tutor, OCR A level Computer Science notes, 1.2.2 Applications Generation (advanced notes), section on libraries, linkers and loaders.
- Craig 'n' Dave, OCR A level H446 video SLR5, "Linkers, loaders and libraries", and the free H446 resources page.
- Isaac Computer Science (now Ada Computer Science), topic pages on translators and libraries.
- Remzi and Andrea Arpaci-Dusseau, *Operating Systems: Three Easy Pieces*, chapters 13 to 15 (the abstraction of address spaces, the memory API, and address translation with base and bounds registers, which is hardware relocation).
- Harvard CS50x, week 1 and week 2 notes on compiling, which describe the preprocessing, compiling, assembling and linking steps that `clang` carries out.
- GNU Binutils documentation for `nm`, `readelf` and `ld`; all command output quoted was produced on Ubuntu 24.04 with GCC 13.3.

# Retrieval
Q: What is a library?
A: A collection of pre-written, pre-compiled and tested subroutines that can be used by other programs.

Q: What are the two jobs of a linker?
A: Symbol resolution (filling in the addresses of external references) and relocation (adjusting each module's local addresses for its base address).

Q: What is an external reference?
A: A use, in one module, of a symbol (subroutine or variable) that is defined in a different module.

Q: In static linking, where does the library code end up?
A: Copied into the executable file by the linker at build time.

Q: In dynamic linking, what does the executable contain instead of the library code?
A: A reference to the shared library and the symbols needed; the loader attaches the library at load or run time.

Q: State three things a loader does.
A: Copies the program from secondary storage into main memory; relocates addresses to the load address; loads and links any shared libraries (and sets the PC to the entry point).

Q: Which locations does a relocating loader change?
A: Only those listed in the relocation table, that is the ones holding addresses; data and instructions without addresses are left alone.

Q: Give the disk saving from dynamic linking when n programs share a library of size L.
A: (n - 1)L.

Q: Which error is reported when a module calls a subroutine that no linked module defines?
A: An unresolved external reference ("undefined reference"), reported by the linker.

Q: What was "DLL hell"?
A: Failures on early Windows systems when installers replaced shared libraries with incompatible versions, breaking other programs that relied on them.

# Questions
::: q mcq d1 id=lll-01 sec=1
Which sequence correctly describes the life of a compiled program?
- [ ] Source code is loaded, then linked, then compiled
- [ ] Source code is compiled into an executable, which the linker copies into memory
- [x] Source code is compiled into object code, which is linked into an executable, which is loaded into memory
- [ ] Source code is linked into object code, which is compiled into an executable, which is loaded into memory
--- explanation
Compilation produces object code; linking joins object code and libraries into an executable; loading copies the executable into memory each time it runs. The linker never copies anything into memory: that is the loader's job. Linking cannot happen before compilation, because the linker works on object code.
:::

::: q mcq d1 id=lll-02 sec=2
Which of the following is the best description of a library?
- [ ] A program that translates source code into machine code
- [x] A collection of pre-written, pre-compiled, tested subroutines that other programs can use
- [ ] A part of the operating system that copies programs into memory
- [ ] A file containing the documentation for a programming language
--- explanation
The first describes a compiler and the third a loader. Documentation describes how to call library routines, but it is not the library itself.
:::

::: q mcq d2 id=lll-03 sec=2
A student says: "Using a library saves time." Which addition turns this into the strongest mark-earning point?
- [ ] "because libraries are free"
- [ ] "because libraries are smaller than your own code"
- [x] "because the routines are already written and tested, so the programmer does not have to write or test them"
- [ ] "because libraries run faster than any other code"
--- explanation
The reason must explain the time saving. Libraries are not always free (some are commercial), are not necessarily smaller, and a general-purpose routine is not always faster than one written for a specific job.
:::

::: q mcq d2 id=lll-04 sec=2 kind=detail
Which is a genuine disadvantage of using a third-party library?
- [ ] It must be recompiled every time your program is compiled
- [ ] It cannot be used by more than one program
- [x] A bug or security vulnerability in it affects every program that uses it, and you may not be able to fix it yourself
- [ ] It can only be linked statically
--- explanation
Pre-compiled libraries do not need recompiling, they are designed to be reused by many programs, and they may be linked statically or dynamically. Inherited bugs, such as Heartbleed in OpenSSL in 2014, are a real cost of depending on others' code.
:::

::: q mcq d2 id=lll-05 sec=3
Why does a compiler leave a gap where the address of a subroutine in another module should go?
- [ ] Because addresses are always filled in by the processor during execution
- [x] Because the module is compiled separately and the compiler does not know where the other module's subroutine will be
- [ ] Because the subroutine has a syntax error
- [ ] Because only interpreters can call subroutines
--- explanation
Separate compilation means the compiler sees only one module. It records the name of the external symbol and each place it is used, for the linker to fill in. The processor does not fill in addresses, and there is no error involved.
:::

::: q mcq d2 id=lll-06 sec=3 kind=detail
In an object file, what does the relocation table list?
- [ ] The names of all the libraries on the computer
- [ ] Every instruction in the module
- [x] The positions in the code that hold addresses relative to the start of the module
- [ ] The order in which modules must be loaded
--- explanation
The relocation table records exactly which locations hold module-relative addresses, so that the linker (or loader) can add the base address to those locations and no others.
:::

::: q numeric d1 id=lll-07 sec=3 kind=detail answer=3 tol=0
In the lesson's LMC module `DOUBLE` (`LDA NUM`, `ADD NUM`, `OUT`, `BRA BACK`), how many positions in the code need an external symbol to be filled in?
--- explanation
Positions 0 (`NUM`), 1 (`NUM`) and 3 (`BACK`). `OUT` at position 2 contains no address. `NUM` is used twice, and each use is a separate position to fill.
:::

::: q mcq d1 id=lll-08 sec=4
Which two tasks are carried out by a linker?
- [ ] Lexical analysis and code generation
- [x] Resolving external references and relocating modules
- [ ] Copying the program into memory and setting the program counter
- [ ] Scheduling processes and handling interrupts
--- explanation
Lexical analysis and code generation are compiler stages; copying into memory and setting the PC are loader jobs; scheduling and interrupts belong to the operating system kernel.
:::

::: q numeric d2 id=lll-09 sec=4 answer=611 tol=0
Module A occupies 11 locations and is placed first, at base 0. Module B is placed straight after it. B's first instruction, at offset 0 in B, is labelled `START`. In module A, the instruction `BRA START` was assembled as 600. What is it after linking?
--- explanation
B's base address is 11 (A occupies 0 to 10), so `START` = 11 + 0 = 11, and 600 + 11 = 611.
:::

::: q mcq d2 id=lll-10 sec=4 kind=detail
A C program compiles without errors, but building it fails with "undefined reference to `report`". What has gone wrong?
- [ ] There is a syntax error in the call to `report`
- [ ] The loader could not find enough memory
- [x] No object file or library given to the linker defines `report`, so the external reference is unresolved
- [ ] `report` is defined twice
--- explanation
The compiler only needed a declaration of `report` to check the call, so compilation succeeded. The linker then found no definition. A syntax error would stop compilation, memory is the loader's concern when running, and a double definition gives a "multiple definition" error instead.
:::

::: q mcq d2 id=lll-11 sec=4
Which is a reason for compiling modules separately and linking them, rather than compiling all the source together?
- [ ] Linking makes the program's algorithms more efficient
- [x] After a change to one module, only that module needs recompiling before relinking, which is much faster for large programs
- [ ] Separately compiled modules never contain errors
- [ ] It removes the need for a loader
--- explanation
Faster rebuilding, the use of pre-compiled or closed source libraries, independent work by teams and mixing languages are the real reasons. Linking does not change algorithms, does not prevent errors, and a loader is still needed to run the program.
:::

::: q mcq d1 id=lll-12 sec=5
In static linking, the library routines a program uses are:
- [x] copied into the executable file by the linker
- [ ] loaded from a shared library file each time the program runs
- [ ] interpreted line by line at run time
- [ ] downloaded from the internet when first called
--- explanation
Static linking makes the executable self-contained. Loading a shared file at run time describes dynamic linking; interpretation and downloading are not linking methods.
:::

::: q mcq d2 id=lll-13 sec=5 kind=detail
A security flaw is found and fixed in a shared library. Which statement is correct?
- [ ] Statically linked programs receive the fix automatically
- [x] Dynamically linked programs receive the fix the next time they run, without being recompiled
- [ ] Both kinds must be recompiled
- [ ] Neither kind can ever receive the fix
--- explanation
A dynamically linked program uses whatever version of the shared library is installed when it runs. A statically linked program contains its own old copy and must be relinked and redistributed.
:::

::: q numeric d2 id=lll-14 sec=5 answer=16500 tol=0
Twelve programs each have 200 KB of their own code and each use the same 1,500 KB library. How many KB of disk space does dynamic linking save compared with static linking? (Ignore any extra data for dynamic linking.)
--- explanation
Static: 12 × (200 + 1500) = 20,400 KB. Dynamic: 12 × 200 + 1500 = 3,900 KB. Saving: 20,400 - 3,900 = 16,500 KB, which equals (12 - 1) × 1500.
:::

::: q mcq d2 id=lll-15 sec=5
Which situation most strongly favours static linking?
- [ ] An operating system's graphical interface library used by hundreds of programs
- [x] A program for an embedded controller with no operating system to load libraries, which must behave identically for years
- [ ] A web browser that needs frequent security updates to its networking library
- [ ] A text editor that loads plug-ins while it runs
--- explanation
With no loader available and a need for fixed behaviour, a self-contained executable is best. The other three benefit from sharing, automatic updates or loading code at run time, all strengths of dynamic linking.
:::

::: q mcq d3 id=lll-16 sec=5 kind=detail
Four programs use the same 30 MB shared library, but users only ever run one of them at a time. Compared with static linking, dynamic linking:
- [ ] saves 90 MB of disk space and 90 MB of memory
- [x] saves 90 MB of disk space but no memory
- [ ] saves no disk space but 90 MB of memory
- [ ] saves 120 MB of disk space and 30 MB of memory
--- explanation
Disk: four copies against one, saving (4 - 1) × 30 = 90 MB. Memory: with one program running, there is one copy of the library in memory either way, so the saving is (1 - 1) × 30 = 0. Sharing in memory only helps when programs using the library run at the same time.
:::

::: q mcq d1 id=lll-17 sec=6
Where does the loader copy an executable from and to?
- [ ] From main memory to secondary storage
- [x] From secondary storage to main memory
- [ ] From cache to registers
- [ ] From the compiler to the linker
--- explanation
The executable is stored on secondary storage (disk or flash) and must be in main memory (RAM) for the processor to fetch its instructions.
:::

::: q numeric d2 id=lll-18 sec=6 answer=537 tol=0
A program linked to run from address 0 contains the instruction 517 (`LDA 17`) at a position listed in its relocation table. The loader places it at base address 20. What is the instruction in memory after loading?
--- explanation
The address part 17 becomes 17 + 20 = 37, so the instruction is 500 + 37 = 537.
:::

::: q mcq d2 id=lll-19 sec=6 kind=detail
A relocating loader places a program at base address 40. A location in the program holds 902 (`OUT`). What does the loader do with it?
- [ ] Changes it to 942
- [x] Leaves it as 902, because `OUT` contains no address and is not in the relocation table
- [ ] Changes it to 862
- [ ] Deletes it
--- explanation
Only locations that hold addresses are relocated. 902 is a complete instruction with no address field; changing it to 942 would produce a meaningless instruction.
:::

::: q mcq d2 id=lll-20 sec=6
On a friend's computer, a program fails before running its first instruction with "libfoo.so.3 not found". What does this tell you?
- [ ] The program was statically linked and the linker failed
- [x] The program was dynamically linked, and the loader could not find a shared library it needs
- [ ] The program has a syntax error
- [ ] The processor does not support the program's instructions
--- explanation
A missing shared library at start-up is a load-time failure, which only happens with dynamic linking. A statically linked program contains its library code, and the linker ran long ago on the developer's machine.
:::

::: q mcq d3 id=lll-21 sec=6 kind=detail
Why are shared libraries on modern systems usually compiled as position-independent code?
- [ ] So that they can be interpreted instead of compiled
- [x] So that the same library code works correctly wherever it is placed in each process's address space, without its instructions being changed
- [ ] So that they never need to be loaded into memory
- [ ] So that they can only be linked statically
--- explanation
Position-independent code uses addresses relative to the current instruction, so one copy of the library's code pages can be shared by processes that map it at different addresses, including under address space layout randomisation.
:::

::: q mcq d1 id=lll-22 sec=7
In the output of `nm main.o`, the line `U square` means:
- [ ] `square` is defined in `main.o`
- [x] `square` is used in `main.o` but not defined there: it is an external reference
- [ ] `square` has been deleted by the linker
- [ ] `square` is a syntax error
--- explanation
`U` stands for undefined in this file. `T` marks a symbol defined in the file's code. The linker must find `square` in another object file or library.
:::

::: q numeric d2 id=lll-23 sec=7 answer=49 tol=1
In the lesson's real experiment, the dynamically linked program was 16,024 bytes and the statically linked one 785,344 bytes. To the nearest whole number, how many times larger was the static version?
--- explanation
785,344 / 16,024 = 49.01, so about 49 times. The difference is the copy of C library code needed by `printf`.
:::

::: q mcq d2 id=lll-24 sec=8
An exam asks for four marks comparing static and dynamic linking. Which answer plan is best?
- [ ] Four facts about static linking, then four about dynamic linking
- [x] Four paired points, each saying how both methods differ on one feature, joined with "whereas"
- [ ] A definition of a linker and a definition of a loader
- [ ] A list of four libraries
--- explanation
Comparison marks are awarded for differences. A paired point (static copies code into the executable, whereas dynamic stores a reference and loads the shared library at run time) earns a mark; an unpaired fact may not.
:::

::: q written d2 id=lll-25 sec=6 marks=3
Describe the role of a loader.
--- markscheme
- Part of the operating system (B1)
- Copies / loads the executable program from secondary storage into main memory (RAM) so it can be executed (B1)
- Relocates addresses / adjusts addresses so the program works at the location it is loaded (B1)
- For dynamic linking, loads the required shared libraries into memory and links / fills in their addresses (B1)
- Sets the program counter to the program's entry point / starts execution (B1, max 3)
--- model
The loader is part of the operating system. When a program is run, it copies the executable from secondary storage into main memory, adjusting any addresses that depend on where the program has been placed. If the program is dynamically linked, the loader also finds the shared libraries it needs, loads them into memory if they are not already there, and fills in the addresses of the routines the program calls, before setting the program counter to the program's first instruction.
:::

::: q written d2 id=lll-26 sec=5 marks=4
Compare static linking and dynamic linking.
--- markscheme
- Static: library code is copied into the executable (at compile / build time) whereas dynamic: only a reference is stored and the library is loaded / linked at run time (B1)
- Static executables are larger whereas dynamic executables are smaller (B1)
- Dynamic: one copy of the library can be shared by many programs (in memory and on disk) whereas static: each program has its own copy (B1)
- Static: updates to the library need the program to be relinked / redistributed whereas dynamic: programs automatically use the updated library (B1)
- Static: program does not depend on the library being present on the target computer / no version problems, whereas dynamic: program fails if the library is missing or an incompatible version (B1, max 4)
--- model
In static linking the linker copies the code of the library routines into the executable when the program is built, whereas in dynamic linking the executable only contains a reference and the library is loaded and linked when the program runs. Statically linked executables are therefore larger, whereas dynamically linked ones are smaller and one copy of a shared library can be used by many programs at once. If the library is updated, a statically linked program keeps its old copy and must be relinked, whereas a dynamically linked program uses the new version automatically. However, a statically linked program runs without the library installed, whereas a dynamically linked program fails if the library is missing or an incompatible version.
:::

::: q written d3 id=lll-27 sec=2 marks=6
A small team is writing software to control a hospital's patient monitors. Discuss the use of libraries in this project, including whether any libraries should be linked statically or dynamically.
--- markscheme
- Libraries save development time, as routines are already written, allowing the small team to focus on monitor-specific code (B1)
- Library routines are pre-tested / widely used, so likely to be reliable, important in a safety-critical system (B1)
- Specialist expertise, e.g. signal processing or graphing written by experts, which the team may lack (B1)
- But a bug in a library would affect the monitors, and the team may not be able to inspect or fix closed source code; libraries must be chosen and tested carefully / licence checked (B1)
- Static linking fixes the library version, so behaviour cannot change unexpectedly after testing / works on devices without the library installed (B1)
- Dynamic linking allows security fixes to be applied without rebuilding, but an update might change behaviour of a certified system (B1)
- Justified conclusion, e.g. use well-established libraries, linked statically, with updates applied only as tested new releases (B1, max 6)
--- model
Libraries would let the small team avoid writing common routines such as graph drawing, signal filtering and communications, saving a great deal of time and letting them concentrate on the monitor's own logic. Because established libraries have been tested and used in many other programs, they are likely to be more reliable than new code written by the team, and they bring in expertise, for example in signal processing, that the team may not have. However, any bug or vulnerability in a library would be inherited by the monitors, and if the library is closed source the team could not fix it, so libraries must be chosen carefully, tested within the system and checked for licence conditions.

For linking, static linking means the exact library version that was tested is built into the monitor software, so its behaviour cannot change unexpectedly, and the software does not depend on libraries being present on the device. Dynamic linking would let security fixes reach the monitors without rebuilding, but an automatic update could change behaviour in a system that must be validated. On balance, for safety-critical monitors I would use well-established libraries linked statically, and release library updates only as new, fully tested versions of the whole program.
:::
