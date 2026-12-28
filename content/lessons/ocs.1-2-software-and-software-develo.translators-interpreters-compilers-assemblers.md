---
id: ocs.1-2-software-and-software-develo.translators-interpreters-compilers-assemblers
title: Translators: interpreters, compilers, assemblers
version: 1
updated: 2026-12-28
minutes: 100
---
# Objectives
- Explain why translators are needed, using the terms source code, object code and machine code precisely.
- Describe the relationship between machine code, assembly language and high-level languages, including why assembly translates almost one-to-one and high-level code one-to-many.
- Describe how an assembler works, including the symbol table and the two passes, and assemble a Little Man Computer (LMC) program into machine code by hand.
- Describe how a compiler and an interpreter work, and when each one detects errors.
- Compare compilers and interpreters for development, distribution, speed, portability and protection of source code, including a numerical break-even model.
- Explain intermediate code (bytecode), virtual machines and just-in-time compilation, and why many modern languages combine compiling and interpreting.
- Choose and justify a translator for a given scenario in the style of an OCR H446 Paper 1 question.

# Prerequisites
- The fetch-decode-execute cycle and the idea that a processor only executes machine code instructions held in memory.
- The Little Man Computer instruction set (INP, OUT, LDA, STA, ADD, SUB, BRA, BRZ, BRP, HLT, DAT) and its machine codes.
- Basic programming in a high-level language such as Python.

# Why translators exist
A processor understands exactly one language: the **machine code** of its own **instruction set**. Every instruction it executes is a binary pattern, fetched from memory into the current instruction register, decoded by the control unit and executed. An Intel x86-64 processor and an ARM processor in a phone have different instruction sets, so the same binary pattern means different things to them, or nothing at all.

People do not want to write programs as binary patterns. Machine code is slow to write, almost impossible to read, easy to get wrong and tied to one processor family. So we write programs in languages designed for people: **assembly language**, which replaces each binary instruction with a short word called a **mnemonic**, or a **high-level language** such as Python, Java or C, which lets us write `total = total + price * quantity` without thinking about registers at all.

That creates a gap. The program people write cannot be executed; the program the processor can execute is not one people want to write. A **translator** is a program that closes the gap: it converts a program written in one language into a form the processor can execute. Three kinds of translator are named in the OCR H446 specification (section 1.2.2, Applications generation, point (d)):

- an **assembler** translates assembly language into machine code;
- a **compiler** translates a whole high-level program into machine code (or another low-level form) before the program is run;
- an **interpreter** translates and executes a high-level program one statement at a time, while it is running.

Three terms appear in almost every exam answer on this topic, so fix them now.

- **Source code** is the program as the programmer wrote it, in assembly or a high-level language. It is the *input* to a translator.
- **Object code** is the *output* of a compiler or assembler: machine code (or something close to it) that has not necessarily been linked into a complete program yet. Linking is the subject of the next lesson but one.
- **Machine code** is the binary instructions the processor executes directly.

A translator is itself a program, usually written in a high-level language and then compiled. The Python interpreter you use (CPython) is written in C and compiled to machine code; the C compiler that compiled it was itself compiled by an earlier C compiler. This "translators translating translators" chain is called **bootstrapping**, and it is why the very first assemblers had to be written directly in machine code.

Pause and predict: an interpreter must be present every time an interpreted program runs. Is the same true of a compiler and a compiled program? Decide before reading the section on compilers.

# Machine code, assembly language and high-level languages
Languages are described by their **level**: how close they are to the hardware.

**Machine code** is the lowest level. Each instruction is a binary pattern made of an **opcode** (which operation) and usually an **operand** (what to apply it to, often an address). In the LMC, which uses denary to keep things readable, the instruction 508 means opcode 5 (load) with operand 08 (address 8): copy the value in memory location 8 into the accumulator.

**Assembly language** is one level up. Each machine code instruction gets a mnemonic, and addresses can be given names called **labels**. The instruction 508 becomes `LDA NUM`, where `NUM` is a label standing for address 8. The crucial property is that **one assembly language instruction translates into one machine code instruction**. Assembly is a readable spelling of machine code, not a different way of thinking. That is why assembly, like machine code, is **specific to one processor architecture**: an assembly program for an ARM processor uses ARM mnemonics and ARM registers, and is meaningless to an x86 processor.

**High-level languages** are designed around the problem rather than the processor. They provide variables with names and types, expressions such as `a + b * c`, selection (`if`), iteration (`for`, `while`), subroutines, arrays, records and objects. **One high-level statement usually translates into many machine code instructions.** For example, `x = a + b * c` needs at least: load `b`, multiply by `c`, add `a`, store in `x`. A `for` loop needs instructions to set up a counter, compare it, branch out of the loop, increment it and branch back. High-level languages are also largely **independent of the processor**: the same Python or C source can be translated for many different machines.

| | Machine code | Assembly language | High-level language |
|---|---|---|---|
| Written as | Binary (or denary in the LMC) | Mnemonics and labels | Statements close to English and mathematics |
| Instructions per statement | One | One machine instruction per instruction | Usually many machine instructions per statement |
| Tied to a processor? | Yes | Yes | No (the translator is) |
| Translator needed | None | Assembler | Compiler or interpreter |
| Typical use today | What every program finally becomes | Device drivers, embedded systems, hand-tuned inner loops, boot code | Almost everything else |

Why would anyone still write assembly? Because it gives complete control: the programmer chooses exactly which instructions run and which registers hold what. That matters when memory is tiny (a microcontroller in a washing machine), when timing must be exact, when a piece of code runs billions of times and every cycle counts, or when the code must touch hardware directly (part of an operating system's start-up code). The cost is that it is slow to write, hard to maintain and not portable.

Pause and predict: the LMC instruction `DAT 1` appears in assembly programs. Does it translate into an instruction that the processor executes? Think about what it does before the next section answers it.

# Assemblers
An **assembler** translates assembly language source code into machine code. Because each assembly instruction corresponds to one machine instruction, the core of the job is a lookup: replace each mnemonic with its opcode and each operand with an address. The only real difficulty is **labels**.

## The LMC instruction set
Here are the LMC mnemonics and the machine codes an assembler produces for them, where `xx` is a two-digit address.

| Mnemonic | Machine code | Meaning |
|---|---|---|
| ADD | 1xx | Add the value at address xx to the accumulator |
| SUB | 2xx | Subtract the value at address xx from the accumulator |
| STA | 3xx | Store the accumulator at address xx |
| LDA | 5xx | Load the value at address xx into the accumulator |
| BRA | 6xx | Branch always: set the program counter to xx |
| BRZ | 7xx | Branch to xx if the accumulator is zero |
| BRP | 8xx | Branch to xx if the accumulator is zero or positive |
| INP | 901 | Input a value into the accumulator |
| OUT | 902 | Output the value in the accumulator |
| HLT | 000 | Stop |
| DAT | (the value itself) | Not an instruction: reserve this memory location and fill it with a value |

`DAT` is called an **assembler directive**: it is an instruction *to the assembler*, not to the processor. `DAT 1` tells the assembler "put the value 1 in this location", and the label in front of it (`ONE DAT 1`) names that location so the program can refer to it. The processor never executes a `DAT` line; if it ever tried to, it would treat the stored value as an instruction, which is a classic LMC bug when a program forgets its `HLT`.

## The problem of forward references
Here is a program that inputs a number and counts down to zero, outputting each value.

```
        INP
        STA NUM
LOOP    LDA NUM
        OUT
        SUB ONE
        STA NUM
        BRP LOOP
        HLT
NUM     DAT
ONE     DAT 1
```

Each line occupies one memory location, starting at address 0. To translate the second line, `STA NUM`, the assembler needs the address of `NUM`. But `NUM` is not defined until the ninth line. When the assembler reads line 2 from the top, it has not seen line 9 yet. A use of a label before its definition is called a **forward reference**, and nearly every program has them, because data is conventionally placed after the code.

## The two-pass solution
The standard answer is to read the source **twice**.

**Pass 1** reads every line and builds a **symbol table**: a list of every label with the address it stands for. To do this the assembler keeps a **location counter**, starting at 0 and increasing by 1 for each line that occupies memory. When a line has a label, the label is recorded with the current value of the location counter. Pass 1 translates nothing.

For the countdown program, pass 1 gives:

| Label | Address |
|---|---|
| LOOP | 2 |
| NUM | 8 |
| ONE | 9 |

**Pass 2** reads every line again and translates it: the mnemonic is looked up in the **opcode table** (the fixed table above), and a label operand is looked up in the symbol table. `STA NUM` becomes $300 + 8 = 308$. `BRP LOOP` becomes $800 + 2 = 802$. `NUM DAT` becomes 000 and `ONE DAT 1` becomes 001.

The full result, address by address, is:

| Address | Source | Machine code |
|---|---|---|
| 0 | INP | 901 |
| 1 | STA NUM | 308 |
| 2 | LOOP LDA NUM | 508 |
| 3 | OUT | 902 |
| 4 | SUB ONE | 209 |
| 5 | STA NUM | 308 |
| 6 | BRP LOOP | 802 |
| 7 | HLT | 000 |
| 8 | NUM DAT | 000 |
| 9 | ONE DAT 1 | 001 |

Pass 2 is also where most errors are reported: an **unknown mnemonic** (a typing slip such as `LDS`), or an **undefined label** (an operand that never appears in the symbol table). Pass 1 can report a label defined twice.

::: viz steps | Two-pass assembly of the countdown program. Before each step, say what the location counter is and whether anything is written to the symbol table or the output. Notice that pass 1 produces no machine code at all, and that every operand in pass 2 can be resolved because the whole symbol table already exists.
**Pass 1, lines 0 to 1.** Location counter 0: `INP` has no label, so nothing is recorded; the counter goes to 1. `STA NUM` has no label either; the counter goes to 2. The assembler does not yet know where `NUM` is, and it does not need to.
--- step
**Pass 1, line 2.** `LOOP LDA NUM` has the label `LOOP`, so the symbol table gets **LOOP = 2**. The counter continues 3, 4, 5, 6, 7 through `OUT`, `SUB ONE`, `STA NUM`, `BRP LOOP`, `HLT`.
--- step
**Pass 1, lines 8 and 9.** `NUM DAT` records **NUM = 8** and `ONE DAT 1` records **ONE = 9**. Pass 1 ends with a complete symbol table: LOOP 2, NUM 8, ONE 9. No machine code has been written.
--- step
**Pass 2, lines 0 to 2.** `INP` becomes **901**. `STA NUM`: opcode 3, `NUM` is 8 in the symbol table, so **308**. `LDA NUM`: opcode 5, so **508**.
--- step
**Pass 2, lines 3 to 7.** `OUT` **902**; `SUB ONE` is $200 + 9$ = **209**; `STA NUM` **308**; `BRP LOOP` is $800 + 2$ = **802**; `HLT` **000**.
--- step
**Pass 2, lines 8 and 9.** The directives produce data, not instructions: `NUM DAT` gives **000** and `ONE DAT 1` gives **001**. The object code is 901 308 508 902 209 308 802 000 000 001. Loaded into memory and run with input 3, it outputs 3, 2, 1, 0.
:::

## An assembler you can run
The whole of a two-pass LMC assembler fits in a page of Python. Read it as a precise statement of the algorithm; every line corresponds to something described above.

```python
OPCODES = {"ADD": 100, "SUB": 200, "STA": 300, "LDA": 500,
           "BRA": 600, "BRZ": 700, "BRP": 800}
NO_OPERAND = {"INP": 901, "OUT": 902, "HLT": 0}

def split_line(line):
    """Return (label, mnemonic, operand) for one line of LMC source."""
    words = line.split("//")[0].split()        # drop comments, split on spaces
    if not words:
        return None
    if words[0] in OPCODES or words[0] in NO_OPERAND or words[0] == "DAT":
        words = [None] + words                 # no label on this line
    words += [None] * (3 - len(words))
    return words[0], words[1], words[2]

def assemble(source):
    lines = [p for p in map(split_line, source.splitlines()) if p]
    # Pass 1: give every label the address of its line
    symbols = {}
    for address, (label, _, _) in enumerate(lines):
        if label is not None:
            if label in symbols:
                raise ValueError("label defined twice: " + label)
            symbols[label] = address
    # Pass 2: translate each line, looking operands up in the symbol table
    code = []
    for label, mnemonic, operand in lines:
        if mnemonic in NO_OPERAND:
            code.append(NO_OPERAND[mnemonic])
        elif mnemonic == "DAT":
            code.append(int(operand) if operand else 0)
        elif mnemonic in OPCODES:
            if operand in symbols:
                address = symbols[operand]
            elif operand is not None and operand.isdigit():
                address = int(operand)
            else:
                raise ValueError("undefined label: " + str(operand))
            code.append(OPCODES[mnemonic] + address)
        else:
            raise ValueError("unknown mnemonic: " + str(mnemonic))
    return symbols, code
```

Running `assemble` on the countdown program returns the symbol table `{'LOOP': 2, 'NUM': 8, 'ONE': 9}` and the codes 901, 308, 508, 902, 209, 308, 802, 0, 0, 1, exactly as worked out by hand. Two details are worth noticing. First, the address of a line is simply its position in the list, because every LMC line occupies exactly one location; in a real assembler, instructions have different lengths, so the location counter goes up by the length of each instruction. Second, the assembler never runs the program. It cannot tell you that a loop never ends or that you subtracted the wrong value; it only checks that each line is a valid instruction with a defined operand.

Real assemblers do more than this: they handle **macros** (a named group of instructions expanded wherever it is used, which breaks the strict one-to-one rule), directives to reserve blocks of memory and to set the start address, and output in an object file format that a linker can combine with other files. But the two passes and the symbol table are the heart of every one of them.

Pause and predict: a label that is only ever used *after* its definition (a backward reference, such as `BRP LOOP` above) could be resolved in a single pass. Why can a one-pass assembler still not translate `STA NUM` on line 1 immediately? The stretch problem shows how a one-pass assembler gets round this.

# Compilers
A **compiler** translates the **whole** of a high-level source program into **object code** before any of it is run. It reads the entire program, analyses it, reports any errors it finds, and only if there are none produces an output file. That file, once linked, is an **executable**: a program the operating system can load and run directly, with no translator present.

The key properties all follow from "translate everything first, run later".

- **Translation happens once.** After compilation, the executable can be run any number of times without being translated again. Each run is fast, because the processor executes machine code directly; nothing is being analysed while the program runs.
- **Errors are reported together, before running.** The compiler checks the whole program and produces a list of errors (with line numbers). No executable is produced until every error that the compiler can detect is fixed. A program with a syntax error on its last line does not run at all, not even its first line.
- **The compiler is not needed to run the program.** A user receives the executable, not the source code, and does not need the compiler installed.
- **The source code is not distributed.** Distributing only the executable keeps the source code private, which protects a company's intellectual property and makes it harder (though not impossible) for others to copy or tamper with the program.
- **The executable is platform specific.** Machine code is specific to one instruction set, and an executable also depends on the operating system it calls for input, output and memory. A program compiled for Windows on x86-64 will not run on macOS on ARM; it must be recompiled for each target platform. (The *source* is portable; the *output* is not.)
- **Compilation takes time.** Compiling a large program can take minutes or longer, and every change to the source means recompiling (modern tools only recompile the files that changed, but the principle stands). During development, when a programmer changes one line and wants to see the effect, this delay is a real cost.
- **Compilers can optimise.** Because the compiler sees the whole program at once, it can rearrange and simplify it to run faster or use less memory: removing code that can never run, calculating constant expressions in advance, keeping frequently used variables in registers. The next lesson, on the stages of compilation, describes how.

A compiler normally produces output for the machine it runs on, but it does not have to. A **cross-compiler** runs on one platform and produces machine code for a different one. Software for a games console, a microcontroller or a phone is usually built by a cross-compiler on a desktop computer, because the target device is too small or too locked down to run a compiler itself.

Languages that are usually compiled straight to machine code include C, C++, Rust, Go, Fortran and Swift.

Pause and predict: a compiled program is given to a customer, who finds that it crashes when they type a letter where a number is expected. Did the compiler fail to find this error? Decide what kind of error it is before the section on errors.

# Interpreters
An **interpreter** translates and executes a high-level program **one statement at a time**, while the program is running. It never produces a complete machine code version of the program. Instead it repeats a simple loop:

1. take the next statement of the source code;
2. analyse it (check it is valid and work out what it means);
3. carry it out immediately, by calling the interpreter's own pre-compiled routines (to add, to print, to store a variable);
4. move on to the next statement (which might be elsewhere, for a loop or a subroutine call).

In OCR pseudocode the idea looks like this.

```
procedure interpret(program)
    variables = new Dictionary()
    lineNumber = 1
    while lineNumber <= program.length
        statement = analyse(program[lineNumber])
        if statement == ERROR then
            print("Error on line " + str(lineNumber))
            return
        endif
        execute(statement, variables)
        lineNumber = lineNumber + 1
    endwhile
endprocedure
```

(A real interpreter changes `lineNumber` when it executes a loop or a jump, rather than always adding 1; the shape of the loop is the same.)

The key properties follow from "translate and run as you go".

- **The program starts running immediately.** There is no separate compilation step, so a programmer can change a line and run the program again at once. This makes interpreters well suited to development, testing, teaching and experimenting.
- **Execution stops at the first error.** The interpreter only discovers a faulty statement when it reaches it. Statements before it have already run and produced their output. This makes the location of the error obvious, which helps debugging, but an error in a rarely used branch can lurk unnoticed for a long time, because the interpreter never analyses a statement it never reaches.
- **The program runs more slowly.** Each statement is analysed every time it is executed. A statement inside a loop that runs a million times is analysed a million times. On top of that, the interpreter's own code runs between every statement. Interpreted programs are typically many times slower than compiled ones.
- **The interpreter must be present on every machine that runs the program.** The user needs the interpreter installed, as well as the program.
- **The source code is distributed.** To run the program, the user must have its source. Anyone can read, copy or change it. (Code can be **obfuscated**, made deliberately hard to read, but it is still there.)
- **Interpreted programs are portable.** The same source runs on any platform for which an interpreter exists. The interpreter is platform specific; the program is not. One Python script runs on Windows, macOS, Linux and a Raspberry Pi without change.
- **No optimisation of the whole program.** Because the interpreter looks at one statement at a time, it cannot easily make whole-program improvements.

Languages traditionally run by an interpreter include Python, JavaScript, Ruby, PHP and BASIC, although, as a later section shows, most of these are now run by a combination of compiling and interpreting.

## Seeing the difference in code
Here is a tiny language with two statements, `LET name = a + b + ...` and `PRINT a + b + ...`, where each operand is a whole number or a variable name. The functions below implement both approaches for it: `interpret` translates and executes one line at a time, while `compile_program` translates every line and reports every syntax error before anything runs.

```python
def translate(line):
    """Check one line and turn it into a ("LET", name, operands) or ("PRINT", operands) tuple."""
    words = line.split()
    if len(words) >= 4 and words[0] == "LET" and words[2] == "=":
        operands = words[3:]
        if len(operands) % 2 == 1 and all(op == "+" for op in operands[1::2]):
            return ("LET", words[1], operands[0::2])
    if len(words) >= 2 and words[0] == "PRINT" and len(words) % 2 == 0:
        if all(op == "+" for op in words[2::2]):
            return ("PRINT", words[1::2])
    raise SyntaxError("cannot understand: " + line)

def value(operands, variables):
    total = 0
    for x in operands:
        total += int(x) if x.isdigit() else variables[x]   # KeyError if undefined
    return total

def execute(statement, variables, output):
    if statement[0] == "LET":
        variables[statement[1]] = value(statement[2], variables)
    else:
        output.append(value(statement[1], variables))

def interpret(program):
    """Translate and execute one line at a time; stop at the first error."""
    variables, output = {}, []
    for number, line in enumerate(program, start=1):
        try:
            execute(translate(line), variables, output)
        except (SyntaxError, KeyError) as e:
            return output, f"error on line {number}: {e}"
    return output, "finished"

def compile_program(program):
    """Translate every line first and report every syntax error; run nothing."""
    code, errors = [], []
    for number, line in enumerate(program, start=1):
        try:
            code.append(translate(line))
        except SyntaxError as e:
            errors.append(f"line {number}: {e}")
    return code, errors

def run_compiled(code):
    variables, output = {}, []
    for statement in code:
        execute(statement, variables, output)
    return output
```

Give both of them this six-line program, which has mistakes on lines 4 and 6:

```
LET a = 5
PRINT a
LET b = a + 3
PRINT b +
PRINT a + b
LET = 7
```

`interpret` returns the output `[5]` and the message `error on line 4: cannot understand: PRINT b +`. Line 2 has already printed 5; line 6 has never been looked at. `compile_program` returns the error list `line 4: ...` and `line 6: ...`, and nothing is run. With the mistakes fixed (lines 1, 2, 3 and `PRINT a + b`), `compile_program` reports no errors, and `run_compiled` can run the translated code again and again, giving `[5, 13]` each time, without calling `translate` again. That last point is the whole speed argument in miniature: the compiled version did the translation work once, the interpreted version would do it on every run.

::: viz steps | The six-line program through each translator. At each step, predict what the translator does next, and keep a running list of the output. Notice that the interpreter has already produced output when it meets the first error, whereas the compiler reports both errors and produces no output at all.
**Interpreter, line 1.** `LET a = 5` is translated and executed: the variable `a` now holds 5. Output so far: nothing.
--- step
**Interpreter, line 2.** `PRINT a` is translated and executed. Output so far: **5**.
--- step
**Interpreter, line 3.** `LET b = a + 3` is translated and executed: `b` holds 8.
--- step
**Interpreter, line 4.** `PRINT b +` cannot be translated: an operator with nothing after it. The interpreter **stops** with "error on line 4". Lines 5 and 6 were never examined, so the mistake on line 6 is still undiscovered. Final output: **5**.
--- step
**Compiler, the whole program.** Every line is translated in turn. Lines 1, 2, 3 and 5 are fine; line 4 and line 6 are recorded as errors. The compiler finishes the whole program and reports **both** errors. Because there were errors, nothing is executed and no object code is produced. Output: **none**.
--- step
**Compiler, after the fixes.** With lines 4 and 6 removed, the program compiles with no errors. The translated code is kept, so it can be run many times with no further translation: each run outputs **5, 13**.
:::

# Errors and when translators find them
Exam questions often ask what happens to errors, so it pays to be precise about the kinds of error and which translator notices them, and when.

A **syntax error** breaks the rules of the language's grammar: a missing bracket, a misspelt keyword, an operator with nothing to operate on. Syntax errors can be found by looking at the source code without running it.

- A compiler finds syntax errors **during compilation**, reports all of them (or as many as it can before getting confused) with line numbers, and produces no executable until they are fixed.
- An interpreter finds a syntax error **only when it reaches that statement**, and stops there, after running everything before it.

A **logic error** means the program is valid and runs, but does the wrong thing: `total = total - price` where `+` was meant, or a loop that runs one time too few. **No translator can find a logic error**, because the translator does not know what the program is meant to do. Logic errors are found by testing.

A **runtime error** happens while the program is running, when an operation cannot be carried out: dividing by zero, reading past the end of an array, opening a file that does not exist, converting the text "abc" into an integer. Whether such an error happens usually depends on the data, so neither translator can detect it in advance in general. With a compiled program, the runtime error occurs when the executable is run (perhaps on the customer's machine); with an interpreted program, it occurs when the interpreter reaches that statement with that data. The crash in the earlier "Pause and predict" was a runtime error, not a failure of the compiler.

Some languages also have **semantic** checks done at compile time: using a variable that was never declared, or assigning text to a variable declared as an integer. Statically typed compiled languages such as Java and C find these before the program runs; dynamically typed interpreted languages such as Python typically find them only when the line is executed.

## A twist: Python is not purely interpreted
Try this experiment yourself. Save this as a Python file and run it:

```python
print("one")
print("two")
print(total)
print("four")
```

The output is `one`, `two`, then a `NameError: name 'total' is not defined` reported on line 3. That is classic interpreter behaviour: the first two lines ran, and the error was found when line 3 was reached.

Now change line 3 to `print("three"` (a missing bracket) and run it again. This time **nothing at all is printed**: Python reports `SyntaxError: '(' was never closed` on line 3 before running line 1. Why? Because the standard Python implementation (CPython) first **compiles the whole file into bytecode**, checking its syntax as it does so, and only then runs the bytecode. A syntax error anywhere stops the compile, so nothing runs. A `NameError`, though, is only discovered when the bytecode for line 3 is executed. So Python behaves like a compiler for syntax errors and like an interpreter for everything else. The section on bytecode explains why.

Pause and predict: in a program run by a pure line-by-line interpreter, a statement inside an `if` branch has a syntax error, and the condition is false every time the program is tested. Will the testers ever see the error?

# Comparing compilers and interpreters
The comparison is the most examined part of this topic. Learn it as pairs of opposites, each with its reason.

| | Compiler | Interpreter |
|---|---|---|
| How it translates | The whole program, before running | One statement at a time, while running |
| Output | Object code, then an executable | No object code; the program is executed directly |
| Speed of execution | Fast: machine code runs directly, translated once | Slow: each statement is re-analysed every time it runs |
| Time before the program first runs | Long: the whole program must be compiled | Short: it starts at once |
| Errors | All syntax errors reported after translation; nothing runs until they are fixed | Stops at the first error it reaches; everything before it has run |
| Needed to run the program? | No: the executable runs alone | Yes: the interpreter must be on every machine |
| What is distributed | The executable; source code stays private | The source code; anyone can read and change it |
| Portability | Executable tied to one processor and operating system; recompile for each | Source runs anywhere an interpreter exists |
| Best for | Distributing finished software; programs where speed matters | Development, debugging, teaching, scripts, cross-platform code |

## When does compiling pay off? A numerical model
"Compiled programs run faster" and "interpreted programs start sooner" pull in opposite directions, so it is worth putting numbers on the trade-off. Suppose:

- compiling the program takes $C$ seconds, once;
- each run of the compiled program takes $r_c$ seconds;
- each run under an interpreter takes $r_i$ seconds, where $r_i > r_c$.

For $n$ runs, the total time with compiling is $T_c = C + n r_c$, and the total time with interpreting is $T_i = n r_i$. Compiling is quicker overall when $T_c < T_i$:

$$C + n r_c < n r_i \iff C < n (r_i - r_c) \iff n > \frac{C}{r_i - r_c}.$$

The **break-even** number of runs is $n^* = \dfrac{C}{r_i - r_c}$. Each run saves $r_i - r_c$ seconds, and the compile time $C$ is paid back after $C / (r_i - r_c)$ runs.

With $C = 40$, $r_c = 2$ and $r_i = 10$: $n^* = 40 / 8 = 5$. At exactly 5 runs both total 50 seconds; for 6 or more runs compiling wins; for 4 or fewer, interpreting wins.

This model explains the real-world pattern. A programmer in the middle of development runs each version of the program once or twice before changing it again: $n$ is tiny, so the instant start of an interpreter wins. A finished product runs millions of times on customers' machines: $n$ is enormous, and the compile time is negligible beside the savings. That is the reason for the common advice "interpret while developing, compile to distribute".

::: viz plot x=0:12 y=0:120 | Total time against the number of runs n (along the x-axis), for compiling (straight line starting at C) and interpreting (straight line through the origin). With the starting values, find where the lines cross: n = 5, at 50 seconds. Then drag C up to 80 and see the break-even move to 10. Finally drag ri down towards rc and notice that the break-even runs away to the right: if the interpreter is barely slower, compiling hardly ever pays.
compiled = C + rc*x
interpreted = ri*x
param C = 40 [0, 100]
param rc = 2 [0.5, 10]
param ri = 10 [1, 20]
:::

The model ignores some real effects (every change during development costs another compile; an interpreter's slowdown depends on what the program does), but its message is right, and examiners reward answers that show you understand *why* each translator suits each stage.

# Bytecode, virtual machines and just-in-time compilation
The neat division into "compiled languages" and "interpreted languages" is mostly a teaching convenience. Many important modern languages use **both** approaches, to get some of the advantages of each.

## Intermediate code
In a **hybrid** approach, a compiler translates the source code not into machine code for a real processor but into **intermediate code**, a compact low-level form designed to be quick to execute and independent of any particular processor. Intermediate code for a virtual machine is usually called **bytecode**, because its instructions are typically encoded in one byte each (plus operands). The bytecode is then run by a **virtual machine** (VM): a program that behaves like a processor whose machine code is the bytecode. The OCR specification meets this idea in section 1.2.1, where virtual machines are described as software that takes the function of a machine, for example to execute intermediate code.

**Java** is the classic example. The Java compiler (`javac`) compiles `.java` source files into `.class` files containing Java bytecode. Those class files are distributed. Any device with a **Java Virtual Machine** (JVM) can run them, whatever its processor and operating system: "write once, run anywhere". The C# language works the same way, compiling to Common Intermediate Language run by the .NET runtime.

**Python** does it too, less visibly. CPython compiles each source file to Python bytecode before running it (and caches the bytecode of imported modules in `.pyc` files in a `__pycache__` folder, so it need not recompile them next time). The Python virtual machine then interprets that bytecode. You can see it with the standard `dis` module:

```python
import dis

def area(w, h):
    return w * h + 2

dis.dis(area)
```

On Python 3.13 the bytecode for the body is `LOAD_FAST_LOAD_FAST (w, h)`, `BINARY_OP (*)`, `LOAD_CONST (2)`, `BINARY_OP (+)`, `RETURN_VALUE` (plus a `RESUME` instruction at the start). The exact instruction names change between Python versions, which is itself a sign that bytecode is designed for one virtual machine, not for real hardware. Notice how close this is in spirit to LMC assembly: load the operands, do the arithmetic in order, hand back the result.

Why not interpret the source directly? Because the expensive work (checking the syntax, working out the structure of each expression, looking up which operation `*` means) is done **once**, by the compiler, rather than every time a statement runs. Interpreting bytecode is much faster than interpreting source text, while keeping the portability of an interpreter.

## Just-in-time compilation
A **just-in-time (JIT) compiler** goes one step further. While the bytecode is running, the virtual machine watches which parts are executed most often (the "hot" loops and functions). It compiles those parts into **native machine code** for the processor it is running on, at run time, and from then on executes the machine code instead of interpreting them. Code that runs rarely is just interpreted, so no time is wasted compiling it.

The JVM's HotSpot engine, the .NET runtime, and the JavaScript engines in web browsers all use JIT compilation. It is the reason JavaScript, once a slow scripting language, can now run games and spreadsheets in a browser. A JIT can even beat an ordinary compiler sometimes, because it can optimise for the exact processor and for the way the program is actually behaving with real data.

::: viz svg | Three routes from source code to execution. Trace each route and name where translation happens: before distribution (compiler), during every run (interpreter), or partly before and partly during (bytecode with a virtual machine). Notice what is shipped to the user on each route: an executable, source code, or bytecode.
<svg viewBox="0 0 660 330" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif" font-size="13">
<text x="10" y="22" fill="currentColor" font-weight="700">1. Compiled</text>
<rect x="10" y="34" width="110" height="44" rx="8" fill="none" stroke="currentColor"/><text x="65" y="60" fill="currentColor" text-anchor="middle">Source code</text>
<line x1="120" y1="56" x2="168" y2="56" stroke="currentColor" stroke-width="2"/><polygon points="168,50 168,62 178,56" fill="currentColor"/>
<rect x="180" y="34" width="110" height="44" rx="8" fill="none" stroke="currentColor" stroke-width="2"/><text x="235" y="60" fill="currentColor" text-anchor="middle" font-weight="600">Compiler</text>
<line x1="290" y1="56" x2="338" y2="56" stroke="currentColor" stroke-width="2"/><polygon points="338,50 338,62 348,56" fill="currentColor"/>
<rect x="350" y="34" width="140" height="44" rx="8" fill="none" stroke="currentColor"/><text x="420" y="54" fill="currentColor" text-anchor="middle">Executable</text><text x="420" y="70" fill="currentColor" text-anchor="middle" font-size="11">(shipped to user)</text>
<line x1="490" y1="56" x2="538" y2="56" stroke="currentColor" stroke-width="2"/><polygon points="538,50 538,62 548,56" fill="currentColor"/>
<rect x="550" y="34" width="100" height="44" rx="8" fill="none" stroke="currentColor"/><text x="600" y="60" fill="currentColor" text-anchor="middle">CPU runs it</text>
<text x="10" y="122" fill="currentColor" font-weight="700">2. Interpreted</text>
<rect x="10" y="134" width="140" height="44" rx="8" fill="none" stroke="currentColor"/><text x="80" y="154" fill="currentColor" text-anchor="middle">Source code</text><text x="80" y="170" fill="currentColor" text-anchor="middle" font-size="11">(shipped to user)</text>
<line x1="150" y1="156" x2="338" y2="156" stroke="currentColor" stroke-width="2"/><polygon points="338,150 338,162 348,156" fill="currentColor"/>
<rect x="350" y="134" width="300" height="44" rx="8" fill="none" stroke="currentColor" stroke-width="2"/><text x="500" y="154" fill="currentColor" text-anchor="middle" font-weight="600">Interpreter on user's machine</text><text x="500" y="170" fill="currentColor" text-anchor="middle" font-size="11">translates and executes each statement, every run</text>
<text x="10" y="222" fill="currentColor" font-weight="700">3. Bytecode and a virtual machine</text>
<rect x="10" y="234" width="110" height="44" rx="8" fill="none" stroke="currentColor"/><text x="65" y="260" fill="currentColor" text-anchor="middle">Source code</text>
<line x1="120" y1="256" x2="168" y2="256" stroke="currentColor" stroke-width="2"/><polygon points="168,250 168,262 178,256" fill="currentColor"/>
<rect x="180" y="234" width="110" height="44" rx="8" fill="none" stroke="currentColor" stroke-width="2"/><text x="235" y="260" fill="currentColor" text-anchor="middle" font-weight="600">Compiler</text>
<line x1="290" y1="256" x2="338" y2="256" stroke="currentColor" stroke-width="2"/><polygon points="338,250 338,262 348,256" fill="currentColor"/>
<rect x="350" y="234" width="120" height="44" rx="8" fill="none" stroke="currentColor"/><text x="410" y="254" fill="currentColor" text-anchor="middle">Bytecode</text><text x="410" y="270" fill="currentColor" text-anchor="middle" font-size="11">(shipped to user)</text>
<line x1="470" y1="256" x2="498" y2="256" stroke="currentColor" stroke-width="2"/><polygon points="498,250 498,262 508,256" fill="currentColor"/>
<rect x="510" y="234" width="140" height="44" rx="8" fill="none" stroke="currentColor" stroke-width="2"/><text x="580" y="254" fill="currentColor" text-anchor="middle" font-weight="600">Virtual machine</text><text x="580" y="270" fill="currentColor" text-anchor="middle" font-size="11">interprets; JIT compiles hot code</text>
<text x="10" y="312" fill="currentColor" font-size="12">Routes 1 and 3 translate before shipping; routes 2 and 3 need software on the user's machine.</text>
</svg>
:::

## The trade-offs of the hybrid approach
Bytecode with a virtual machine gives:

- **portability**: one bytecode file runs on every platform that has the virtual machine, so a company builds and tests one version instead of one per platform;
- **some protection of source code**: users receive bytecode rather than source (although bytecode can be **decompiled** back into readable code fairly easily, more easily than native machine code, so it is weaker protection than a native executable);
- **faster execution than pure interpretation**, and with a JIT, close to compiled speed for long-running programs;
- **a check before shipping**: the compile step finds syntax and (in Java) type errors before distribution.

Against that:

- the **virtual machine must be installed** on every user's device (or bundled with the program, which makes it larger);
- programs **start more slowly**, because the virtual machine must load, and a JIT spends time compiling at the start;
- a virtual machine and JIT use **more memory** than a native executable;
- for the very fastest code (operating system kernels, game engines, scientific simulations), native compilation is still usually preferred.

# Choosing a translator: a method
OCR questions often describe a situation and ask which translator should be used, or ask you to justify a choice. Use this three-step method.

1. **Identify the stage and the audience.** Is the program being developed and tested by its programmers, or distributed to users? Who will run it, and on what?
2. **Pick out the requirements that matter in the scenario.** Look for clues: "speed is important" (compiled), "many different devices" (interpreted or bytecode), "the company does not want competitors to see its code" (compiled), "students are learning to program" (interpreted), "the program is for a tiny embedded device" (compiled, perhaps assembled), "the programmer must control exact timing or registers" (assembly language and an assembler).
3. **Match each requirement to a property and say why.** Every point should name the property *and* the reason: "A compiler should be used, because the executable runs faster as it is already machine code and does not need translating each time it runs" earns marks; "a compiler is faster" does not, because it does not say what is faster or why.

Some standard pairings:

| Scenario clue | Choice | Reason to give |
|---|---|---|
| Programmer debugging a new feature | Interpreter | Runs immediately after each change; stops at the error, showing where it is |
| Selling a finished app | Compiler | No translator needed by users; source code kept secret; fast execution |
| App for Windows, macOS, Linux and phones from one code base | Bytecode and virtual machine (or an interpreter) | One version runs on every platform with the VM |
| Code for a microcontroller with 2 KB of memory | Compiler or assembler | Small, fast machine code; no room for an interpreter |
| Writing part of a device driver that must use particular registers | Assembler | Direct control of the hardware and the instructions used |
| Teaching beginners | Interpreter | Instant feedback, errors reported where they occur |

Remember that an answer can recommend **both**: use an interpreter during development and a compiler for the final release. Many real development environments offer exactly that.

# How OCR examines this
This topic sits in Component 01 (Computer systems), specification section 1.2.2(d). Questions take a few standard forms.

- **Describe a translator** (2 to 3 marks): give what it takes as input, what it produces, and how it works. For a compiler: "translates the whole program into machine code/object code in one go; produces an executable; reports errors after translating; the executable runs without the compiler." For an interpreter: "translates and executes one line/statement at a time; stops when it reaches an error; must be present each time the program runs; no object code is produced." For an assembler: "translates assembly language into machine code; each mnemonic becomes one machine code instruction; labels are replaced by addresses using a symbol table."
- **Give an advantage or disadvantage** (1 to 2 marks each): every advantage needs its reason. "Interpreter: easier to debug because it stops at the line with the error" is two linked points.
- **Compare or discuss** (4 to 9 marks): a balanced answer covering speed, error reporting, distribution and source code, portability, and the stage of development, with a conclusion that fits the scenario. The longest questions are levels-marked: the top band needs knowledge, application to the scenario and a justified conclusion.
- **Explain why a translator is needed** (2 marks): the processor can only execute machine code; programs are written in high-level or assembly language, which must be converted.
- **Assembly and the LMC** (in this section or in section 1.2.4): convert mnemonics to machine code, or explain the role of labels.

Watch the vocabulary. Say **machine code** or **object code**, not "binary" alone. Say an interpreter **translates and executes** statement by statement; saying it "runs line by line" without mentioning translation loses the point. Say a compiled program is **platform specific** or **processor specific**, and that interpreted *source* is portable *because the interpreter* is the platform-specific part.

Links: the next lesson in this unit, on the **stages of compilation**, opens up the compiler and shows lexical analysis, syntax analysis, code generation and optimisation. The lesson after it, on **linkers, loaders and libraries**, follows the object code to an executable in memory. Virtual machines appear again in section 1.2.1, and assembly language and the LMC in section 1.2.4.

# Worked examples
::: example d1 | Choosing a translator
A software house is writing a photo-editing program. (a) While developing a new filter, a programmer wants to test each small change quickly. (b) The finished program will be sold to customers running Windows on standard PCs. State, with a reason, which translator suits each stage.
--- solution
(a) **An interpreter.** The program can be run immediately after each change, with no wait for the whole program to be compiled, and if there is an error the interpreter stops at the statement containing it, so the programmer can see where it is.

(b) **A compiler.** The compiled executable runs faster, which matters for image processing, because it is already machine code and does not need to be translated each time it runs. Customers do not need a translator installed, and the company distributes only the executable, so its source code stays private.

A strong answer could add that the company only needs to compile for one platform (Windows on x86-64), so the usual disadvantage of compiled code, being platform specific, does not matter here.
:::

::: example d2 | Assembling a program by hand
This LMC program inputs two numbers and outputs the larger.

```
        INP
        STA FIRST
        INP
        STA SECOND
        SUB FIRST
        BRP SECBIG
        LDA FIRST
        OUT
        HLT
SECBIG  LDA SECOND
        OUT
        HLT
FIRST   DAT
SECOND  DAT
```

(a) Give the symbol table produced by the first pass of a two-pass assembler. (b) Give the machine code for the whole program. (c) Explain why the assembler cannot translate line 2 correctly if it translates each line as soon as it reads it.
--- solution
(a) Counting addresses from 0, one per line: `SECBIG` labels line 9 and `FIRST` and `SECOND` label lines 12 and 13.

| Label | Address |
|---|---|
| SECBIG | 9 |
| FIRST | 12 |
| SECOND | 13 |

(b) Using STA = 3xx, SUB = 2xx, BRP = 8xx, LDA = 5xx:

| Address | Source | Code |
|---|---|---|
| 0 | INP | 901 |
| 1 | STA FIRST | 312 |
| 2 | INP | 901 |
| 3 | STA SECOND | 313 |
| 4 | SUB FIRST | 212 |
| 5 | BRP SECBIG | 809 |
| 6 | LDA FIRST | 512 |
| 7 | OUT | 902 |
| 8 | HLT | 000 |
| 9 | SECBIG LDA SECOND | 513 |
| 10 | OUT | 902 |
| 11 | HLT | 000 |
| 12 | FIRST DAT | 000 |
| 13 | SECOND DAT | 000 |

(c) Line 2, `STA FIRST`, refers to the label `FIRST`, which is not defined until line 13. This is a **forward reference**: when line 2 is read, `FIRST` is not yet in the symbol table, so its address is unknown. A two-pass assembler solves this by building the complete symbol table in pass 1 and translating in pass 2.

Check by running: assembled and executed in a simulator, inputs 4 then 9 output 9; inputs 9 then 4 output 9; inputs 5 then 5 output 5 (the subtraction gives 0, which counts as positive for BRP, so the second value is output, which is equally correct).
:::

::: example d2 | When does compiling pay?
A program takes 90 seconds to compile. The compiled program takes 3 seconds per run; under an interpreter it takes 12 seconds per run. (a) Find the number of runs at which the two approaches take the same total time. (b) Find the total time for each approach for 25 runs. (c) Explain what this suggests about when each translator should be used.
--- solution
(a) Compiling: $T_c = 90 + 3n$. Interpreting: $T_i = 12n$. Setting them equal: $90 + 3n = 12n$, so $9n = 90$ and $n = 10$. Each run saves $12 - 3 = 9$ seconds, and the 90 seconds of compiling is repaid after $90 / 9 = 10$ runs.

(b) For $n = 25$: $T_c = 90 + 3 \times 25 = 165$ seconds, and $T_i = 12 \times 25 = 300$ seconds. Compiling saves 135 seconds.

(c) A program that is run only a few times between changes (as during development) is quicker to interpret, because the compile time is never repaid. A program run many times without changing (as after release) is quicker compiled. This supports interpreting while developing and compiling the final version.
:::

::: example d3 | Errors under each translator
A program in the tiny `LET`/`PRINT` language of this lesson is

```
LET x = 2
LET y = x + x
PRINT y
PRINT x + y
LET z = y +
PRINT z
PRINT q
```

(a) State the output and the message when it is run by the line-by-line interpreter. (b) State what the compiler reports. (c) After line 5 is corrected to `LET z = y + 1`, the program compiles without errors. Explain why it still fails when run, and what kind of error this is.
--- solution
(a) Lines 1 and 2 set $x = 2$ and $y = 4$; line 3 outputs **4**; line 4 outputs $2 + 4 =$ **6**; line 5 cannot be translated (an operator with nothing after it), so the interpreter stops with "error on line 5". Output: 4, 6.

(b) The compiler translates every line. Only line 5 breaks the grammar, so it reports **one** error, on line 5, and runs nothing. Lines 6 and 7 are grammatically correct statements, so the compiler accepts them.

(c) Line 7 uses a variable `q` that has never been given a value. Each line is grammatically valid, so the translation succeeds, but when line 7 is executed, the value of `q` cannot be found and the program fails. This is a **runtime error**: it only appears when the program runs. (In a language that requires variables to be declared, a compiler would report this as a semantic error at compile time.) Running the corrected program outputs 4, 6, 5 and then fails on line 7.
:::

::: example d3 | Evaluating bytecode
A start-up is writing a note-taking app that must run on Windows, macOS, Linux, Android and iOS. Its lead developer proposes writing it in a language that is compiled to bytecode and run by a virtual machine with a just-in-time compiler. Evaluate this proposal. [6 marks]
--- solution
**For.** The source is compiled once to bytecode, and the same bytecode runs on every platform with the virtual machine, so the start-up builds and tests one version rather than five, saving development time and money. Users receive bytecode, not source code, giving some protection of the company's code. The compile step catches syntax errors (and in many such languages type errors) before release. The JIT compiler converts frequently used parts to native machine code at run time, so performance is close to that of a compiled program, which is ample for a note-taking app.

**Against.** Every device needs the virtual machine, which must be installed or bundled with the app, making it larger; some platforms restrict JIT compilation, which may reduce performance there. Start-up is slower than a native executable, as the VM must load. Bytecode can be decompiled more easily than native code, so protection of the source is weaker than with a native compiler. A native app per platform could look and behave more like other apps on each system.

**Conclusion.** For a small company targeting five platforms with an app whose speed requirements are modest, the portability gain outweighs the costs, so the proposal is a good one; a compiler to native code would be preferred only if performance or start-up time were critical.
:::

::: stretch | A one-pass assembler
The two-pass assembler reads the source twice. Design an assembler that reads the LMC source **once**, but still handles forward references, and prove that it produces the same machine code. Then count how much extra bookkeeping it needs for the countdown and larger-of-two programs.
--- solution
**Idea: backpatching.** Translate each line immediately. When an operand is a label already in the symbol table (a backward reference), its address is known, so the instruction is complete. When it is not yet known (a forward reference), write the instruction with the address part left as 00, and record a **fix-up**: the address of the incomplete instruction and the label it needs. When the end of the source is reached, every label has been defined, so go through the fix-up list and add each label's address into its instruction.

```python
def assemble_one_pass(source):
    code, symbols, fixups = [], {}, []      # fixups: (address to patch, label wanted)
    for label, mnemonic, operand in filter(None, map(split_line, source.splitlines())):
        if label is not None:
            symbols[label] = len(code)
        if mnemonic in NO_OPERAND:
            code.append(NO_OPERAND[mnemonic])
        elif mnemonic == "DAT":
            code.append(int(operand) if operand else 0)
        elif operand in symbols:                     # backward reference: known already
            code.append(OPCODES[mnemonic] + symbols[operand])
        else:                                        # forward reference: patch it later
            fixups.append((len(code), operand))
            code.append(OPCODES[mnemonic])
    for address, label in fixups:
        code[address] += symbols[label]
    return code, fixups
```

(It reuses `split_line`, `OPCODES` and `NO_OPERAND` from the two-pass assembler. For brevity it handles labels only, not numeric addresses or undefined-label errors.)

**Why it gives the same code.** Every instruction with an operand is $\text{opcode} + \text{address}$. For a backward reference the address is added at once; for a forward reference it is added at the end; either way the final value is $\text{opcode} + \text{symbols[label]}$, and the symbol table is identical to pass 1's because labels get the same location counter values in the same order. Instructions without operands and `DAT` values do not depend on labels at all. So each memory location ends with the same value as in the two-pass assembler. Running both assemblers on the two programs confirms this.

**Bookkeeping.** In the countdown program, the fix-ups are addresses 1, 2 and 5 (needing `NUM`) and 4 (needing `ONE`): **4** fix-ups, while `BRP LOOP` at address 6 is a backward reference resolved immediately. In the larger-of-two program, addresses 1, 3, 4, 5, 6 and 9 all refer forwards (to `FIRST`, `SECOND` or `SECBIG`): **6** fix-ups, every operand in the program.

**Trade-off.** A one-pass assembler reads the source only once, which mattered when source code was on punched cards or tape, but it must keep the incomplete object code in memory until the end. Real one-pass assemblers and linkers use exactly this backpatching idea; linkers use it to fill in addresses of subroutines in other files.
:::

# Common mistakes
- Saying an interpreter "produces machine code" or "an executable". It does not: it executes each statement directly using its own routines, and nothing is saved.
- Saying a compiler "runs the program line by line" or "checks each line and runs it". That is an interpreter. A compiler translates the whole program first.
- Writing "compiled code is faster" without the reason: it is already machine code, so no translation happens while it runs.
- Saying compiled code is portable. The source code is; the executable is tied to a processor and operating system.
- Saying interpreted programs need no software to run. They need the interpreter on every machine.
- Saying a compiler finds all errors. It finds syntax (and some semantic) errors; it cannot find logic errors, and runtime errors depend on the data.
- Calling `DAT` an instruction the processor executes. It is an assembler directive that reserves and fills a memory location.
- Forgetting that assembly language is also processor specific, because it corresponds one-to-one with that processor's machine code.
- Confusing **object code** (the translator's output) with **source code** (its input).

# Exam technique
- For "describe" questions, give three things: input, output, and process. "A compiler takes high-level source code, translates the whole program at once, and outputs object code/an executable."
- Every advantage or disadvantage needs a "because". Practise writing them as linked pairs.
- In a comparison, line up the points: speed, errors, distribution of source code, the need for the translator, portability. Writing "whereas" between the two halves of each point makes the comparison explicit.
- In a scenario question, quote the scenario. If it says "the program will run on many different devices", your answer should use the words "many different devices".
- For extended answers (6 to 9 marks), finish with a conclusion that makes a choice and justifies it from the scenario, perhaps recommending an interpreter for development and a compiler for release.
- For LMC assembly, write out the addresses down the side first. Most errors in hand assembly come from miscounting lines.

# Board notes
- **OCR H446** names interpreters, compilers and assemblers in 1.2.2(d) and the stages of compilation in 1.2.2(e); intermediate code appears with virtual machines in 1.2.1(h), and assembly language with the LMC in 1.2.4(c). The LMC instruction set is given in the specification's appendix.
- **AQA 7517** covers the same three translators in section 4.6.4 and explicitly asks about bytecode as an intermediate language, with Java as the example. AQA uses its own assembly language rather than the LMC.
- **Cambridge International 9618** also covers compilers and interpreters and additionally asks about integrated development environments (IDEs) and their debugging features.
- OCR mark schemes accept "machine code" or "object code" for a compiler's output, and accept "statement" or "line" for an interpreter's unit of work.

# Connections
- **CPU components and the fetch-decode-execute cycle**: the machine code produced by an assembler or compiler is exactly what the processor fetches and executes.
- **Stages of compilation**: lexical analysis, syntax analysis, code generation and optimisation, the inside of a compiler.
- **Linkers, loaders and libraries**: how object code becomes a runnable program in memory.
- **BIOS, device drivers and virtual machines**: virtual machines running intermediate code.
- **Types of programming language**: assembly language, the LMC and addressing modes; programming paradigms.
- **At university**: Cambridge's Part IB Compiler Construction course builds full compilers and interpreters, starting from exactly the comparison in this lesson.

# Summary
- A processor executes only machine code, so programs in assembly or high-level languages must be translated.
- An **assembler** translates assembly language into machine code, one instruction for one instruction, using a symbol table built in a first pass to resolve labels (including forward references) in a second pass.
- A **compiler** translates the whole program before it runs, reports syntax errors together, and produces object code and then an executable that runs quickly without the compiler, keeps the source private, but is platform specific and must be recompiled after changes.
- An **interpreter** translates and executes one statement at a time, starts at once, stops at the first error it reaches, needs to be present on every machine, exposes the source, runs more slowly, and makes the source portable.
- The break-even number of runs is $C / (r_i - r_c)$: interpret while developing, compile to distribute.
- Many languages are **hybrid**: compiled to **bytecode** run by a **virtual machine**, often with a **just-in-time compiler** for hot code, combining portability with good speed.
- No translator can find logic errors; runtime errors depend on the data.

# Sources
- OCR, A Level Computer Science H446 specification, section 1.2.2 Applications generation, points (d) and (e); section 1.2.1(h) on virtual machines; section 1.2.4(c) and the LMC appendix.
- Physics and Maths Tutor, OCR A level Computer Science notes, 1.2.2 Applications Generation (advanced notes).
- Isaac Computer Science (now Ada Computer Science), topic pages on translators and the Little Man Computer.
- Craig 'n' Dave, OCR A level H446 videos and free cheat sheets, section 1.2.2.
- Robert Nystrom, *Crafting Interpreters* (free online), Chapter 2 "A Map of the Territory", on compilers, interpreters, bytecode and JIT compilation.
- Python documentation, the `dis` module (bytecode disassembler); the bytecode quoted is from Python 3.13.
- CS50x, Week 2 (Arrays) notes, section on compiling: preprocessing, compiling, assembling and linking C programs.

# Retrieval
Q: Why is a translator needed?
A: The processor can only execute machine code, so source code written in assembly or a high-level language must be converted into machine code.

Q: What is the difference between source code and object code?
A: Source code is the program as written by the programmer, the input to a translator; object code is the translated output of a compiler or assembler.

Q: Why does assembly language translate one-to-one into machine code?
A: Each assembly instruction is a mnemonic (and label) standing for exactly one machine code instruction.

Q: What does pass 1 of a two-pass assembler do, and why is it needed?
A: It builds the symbol table, recording the address of every label, so that forward references can be resolved in pass 2.

Q: What is DAT in the LMC?
A: An assembler directive, not an instruction: it reserves a memory location and fills it with a value (0 if none is given).

Q: Give four properties of a compiler.
A: Translates the whole program before running; reports errors after translating; produces an executable that runs fast without the compiler; executable is platform specific and source stays private.

Q: Give four properties of an interpreter.
A: Translates and executes one statement at a time; stops at the first error; must be present every time the program runs; source is distributed but portable.

Q: What is the break-even number of runs between compiling and interpreting?
A: $C / (r_i - r_c)$: the compile time divided by the time saved per run.

Q: What is bytecode?
A: Intermediate code produced by a compiler for a virtual machine rather than a real processor, so it runs on any platform with that virtual machine.

Q: What does a just-in-time compiler do?
A: While bytecode runs, it compiles frequently executed parts into native machine code for the actual processor, so they run faster.

Q: Which errors can no translator detect?
A: Logic errors; and runtime errors in general, since they depend on the data.

Q: What is a cross-compiler?
A: A compiler that runs on one platform and produces machine code for a different one, such as a microcontroller or a console.

# Questions
::: q mcq d1 id=tra-01 sec=1
Why must a program written in Python be translated before a processor can carry it out?
- [ ] Python programs are too long to fit in main memory.
- [x] The processor can only execute machine code instructions from its own instruction set.
- [ ] The processor can only execute assembly language.
- [ ] Translation compresses the program so that it runs faster.
--- explanation
A processor decodes and executes only its own machine code. It does not execute assembly language either: assembly must itself be assembled. Translation is not compression, and program size is not the reason.
:::

::: q mcq d1 id=tra-02 sec=1 kind=detail
Which statement uses the terms correctly?
- [ ] A compiler takes object code as input and produces source code.
- [ ] Source code is the machine code a processor executes.
- [x] A compiler takes source code as input and produces object code.
- [ ] An interpreter produces object code that is saved to disk.
--- explanation
Source code is what the programmer writes (the translator's input); object code is the compiler's or assembler's output. An interpreter produces no object code.
:::

::: q mcq d1 id=tra-03 sec=2
How does one assembly language instruction relate to machine code?
- [x] It translates into exactly one machine code instruction.
- [ ] It translates into many machine code instructions.
- [ ] It is executed directly by the processor without translation.
- [ ] It translates into one high-level statement.
--- explanation
Assembly is a readable spelling of machine code: one mnemonic for one instruction (macros aside). A high-level statement is the one that usually becomes many instructions. Assembly still needs an assembler.
:::

::: q mcq d2 id=tra-04 sec=2 kind=detail
Which of these is true of assembly language but not of a high-level language?
- [ ] It must be translated before it can be executed.
- [x] It is specific to one processor architecture.
- [ ] It allows names to be used instead of addresses.
- [ ] It can be written in a text editor.
--- explanation
Assembly corresponds directly to one processor's instruction set, so it is architecture specific, whereas high-level source can be translated for many processors. Both must be translated; both use names (labels, variables); both are typed in editors.
:::

::: q numeric d1 id=tra-05 sec=3 answer=9 tol=0
In the countdown program of this lesson (INP, STA NUM, LOOP LDA NUM, OUT, SUB ONE, STA NUM, BRP LOOP, HLT, NUM DAT, ONE DAT 1), what address does the assembler record for the label ONE?
--- explanation
Counting from address 0, one location per line: INP 0, STA 1, LDA 2, OUT 3, SUB 4, STA 5, BRP 6, HLT 7, NUM 8, ONE 9.
:::

::: q numeric d2 id=tra-06 sec=3 answer=802 tol=0
In the same countdown program, what machine code does the assembler produce for BRP LOOP?
--- explanation
BRP has opcode 8xx and LOOP labels address 2, so the code is $800 + 2 = 802$.
:::

::: q mcq d2 id=tra-07 sec=3 kind=detail
Why does a simple assembler make two passes through the source code?
- [ ] The first pass finds syntax errors and the second pass finds logic errors.
- [ ] The first pass translates the instructions and the second pass translates the data.
- [x] A label may be used before the line that defines it, so all label addresses must be known before translating.
- [ ] Each instruction is too long to translate in one go.
--- explanation
Forward references (such as STA NUM before NUM DAT) need the address of a label not yet seen. Pass 1 builds the symbol table; pass 2 translates. No assembler finds logic errors, and data and instructions are both translated in pass 2.
:::

::: q mcq d2 id=tra-08 sec=3 kind=detail
What is the LMC line `ONE DAT 1`?
- [ ] An instruction that loads the value 1 into the accumulator.
- [ ] An instruction that outputs the value 1.
- [x] An assembler directive that reserves a memory location named ONE holding the value 1.
- [ ] A comment that the assembler ignores.
--- explanation
DAT is a directive to the assembler, not a processor instruction. The label ONE names the location so other instructions (such as SUB ONE) can refer to it. Loading 1 would need LDA ONE.
:::

::: q numeric d2 id=tra-09 sec=3 answer=3 tol=0
How many entries are in the symbol table for the larger-of-two program in the worked examples (labels SECBIG, FIRST and SECOND, with 14 lines in all)?
--- explanation
Only lines that carry a label get an entry: SECBIG (9), FIRST (12) and SECOND (13). Lines without labels add nothing to the symbol table.
:::

::: q mcq d1 id=tra-10 sec=4
Which is a property of a compiled program once it has been compiled?
- [ ] The compiler must be installed on each machine that runs it.
- [x] It can be run many times without being translated again.
- [ ] It runs on any processor and operating system.
- [ ] It is translated again each time it runs.
--- explanation
Translation happens once; the executable then runs directly. It does not need the compiler, but it is tied to one processor and operating system.
:::

::: q mcq d2 id=tra-11 sec=4 kind=detail
A company has compiled its program for Windows on x86-64 processors. It now wants to sell the program for Linux on ARM processors. What must it do?
- [ ] Nothing: compiled programs run on any platform.
- [ ] Give customers the source code and a compiler.
- [x] Recompile the source code for the new platform (for example with a suitable compiler or cross-compiler).
- [ ] Install an interpreter for the executable on the new platform.
--- explanation
Executables are specific to an instruction set and operating system. The portable thing is the source code, which must be compiled again for the new target. Interpreters run source code, not foreign executables.
:::

::: q mcq d1 id=tra-12 sec=5
A pure interpreter reaches a statement containing a syntax error halfway through a program. What happens?
- [ ] It reports the error and also every other error in the program.
- [ ] It skips the statement and continues.
- [x] It stops at that statement; the statements before it have already been executed.
- [ ] It refuses to start the program at all.
--- explanation
An interpreter translates and executes one statement at a time, so it only discovers the error on reaching it and stops there. Refusing to start is compiler behaviour.
:::

::: q mcq d2 id=tra-13 sec=5 kind=detail
Why does an interpreted program usually run more slowly than the same program compiled?
- [ ] Interpreters run on slower processors.
- [x] Each statement is translated every time it is executed, including every time round a loop.
- [ ] Interpreters execute the program twice to check it.
- [ ] Interpreted programs are stored on disk rather than in memory.
--- explanation
The analysis work is repeated on every execution of a statement, plus the interpreter's own overhead between statements. A compiled program did that work once, before it ran.
:::

::: q numeric d2 id=tra-14 sec=6 answer=2 tol=0
The seven-line program LET x = 2, LET y = x + x, PRINT y, PRINT x + y, LET z = y +, PRINT z, PRINT q is run by the line-by-line interpreter of this lesson. How many values are output before it stops?
--- explanation
Line 3 outputs 4 and line 4 outputs 6; line 5 has a syntax error, so the interpreter stops there. Two values are output.
:::

::: q mcq d2 id=tra-15 sec=6 kind=detail
A Python file has four print statements, and the third has a missing closing bracket. When it is run with the standard Python implementation, what is output?
- [ ] The first two lines' output, then a syntax error.
- [x] Only a syntax error: nothing from the first two lines is printed.
- [ ] All four lines' output, with a warning.
- [ ] The output of lines 1, 2 and 4.
--- explanation
CPython compiles the whole file to bytecode before running it, and a syntax error stops the compilation, so nothing runs. An error such as an undefined name, by contrast, is only found when that line executes, after the earlier lines have run.
:::

::: q mcq d2 id=tra-16 sec=6
A program compiles without errors, but a customer finds that it divides by zero and crashes when a particular value is entered. What kind of error is this?
- [ ] A syntax error the compiler failed to detect.
- [ ] A lexical error.
- [x] A runtime error, which depends on the data and occurs while the program runs.
- [ ] An error in the assembler.
--- explanation
The program is grammatically valid, so it compiles. Division by zero only happens with particular data at run time, so in general no translator can detect it in advance.
:::

::: q numeric d2 id=tra-17 sec=7 answer=20 tol=0
A program takes 120 seconds to compile. Each compiled run takes 4 seconds, and each interpreted run takes 10 seconds. At how many runs do the two approaches take the same total time?
--- explanation
$120 + 4n = 10n$ gives $6n = 120$, so $n = 20$.
:::

::: q numeric d3 id=tra-18 sec=7 answer=180 tol=0
For the same program (compile 120 s, compiled run 4 s, interpreted run 10 s), how many seconds does compiling save in total over 50 runs?
--- explanation
Interpreting: $50 \times 10 = 500$ s. Compiling: $120 + 50 \times 4 = 320$ s. Saving: $500 - 320 = 180$ s.
:::

::: q mcq d2 id=tra-19 sec=8
Why does Java compile source code to bytecode rather than to native machine code?
- [ ] Bytecode cannot be decompiled.
- [ ] Bytecode runs without any further software.
- [x] The same bytecode can run on any platform that has a Java Virtual Machine.
- [ ] Bytecode is always faster than native machine code.
--- explanation
Bytecode targets a virtual machine, so one compiled version runs wherever the JVM exists. It needs the JVM, can be decompiled fairly easily, and is not faster than native code (a JIT brings it close).
:::

::: q mcq d2 id=tra-20 sec=8 kind=detail
What does a just-in-time (JIT) compiler do?
- [ ] Compiles the whole program to machine code just before it is distributed.
- [x] While the program runs, compiles frequently executed bytecode into native machine code for the processor in use.
- [ ] Translates assembly language into machine code at run time.
- [ ] Checks the program for errors just before it runs, then interprets it.
--- explanation
A JIT works during execution, on the hot parts of the program, producing native code for the actual machine. Compiling before distribution is ordinary (ahead-of-time) compilation.
:::

::: q mcq d3 id=tra-21 sec=8 kind=detail
A games studio develops on desktop PCs but its game runs on a handheld console with a different processor. The compiler it uses runs on the PCs and produces machine code for the console. What is this kind of compiler called?
- [ ] A just-in-time compiler.
- [ ] An interpreter.
- [x] A cross-compiler.
- [ ] A virtual machine.
--- explanation
A cross-compiler runs on one platform and produces code for another. A JIT compiles during execution on the same machine; a virtual machine runs intermediate code; an interpreter produces no machine code.
:::

::: q mcq d2 id=tra-22 sec=9
A teacher wants a language and translator for a class of beginners who will write many short programs and make many mistakes. Which choice is best, and why?
- [ ] A compiler, because it produces fast executables.
- [ ] An assembler, because it gives direct control of the hardware.
- [x] An interpreter, because programs run immediately and stop at the statement with the error, which helps beginners find it.
- [ ] A cross-compiler, because it works on many devices.
--- explanation
For short programs changed often, the instant start and clear error location of an interpreter matter most. Execution speed and hardware control are irrelevant to the scenario.
:::

::: q mcq d2 id=tra-23 sec=10 kind=detail
Which answer to "Describe how an interpreter works" would earn the most marks?
- [ ] It runs the program line by line.
- [ ] It turns the program into binary.
- [x] It translates and executes the source code one statement at a time, stopping when it reaches an error, without producing object code.
- [ ] It is like a compiler but slower.
--- explanation
The best answer says what happens (translate and execute), the unit (statement by statement), the error behaviour and the absence of object code. "Runs line by line" omits translation; "binary" is vague.
:::

::: q written d2 id=tra-24 sec=7 marks=4
A developer is writing a large simulation program. Explain one advantage of using an interpreter while developing it and one advantage of using a compiler when it is released to scientists.
--- markscheme
- Interpreter: program can be run immediately after each change / no wait to compile the whole program (B1)
- ...so testing and debugging are quicker, and the interpreter stops at the line with the error, showing where it is (B1)
- Compiler: the executable runs faster because it is already machine code / not translated each time it runs (B1)
- ...which matters for a large simulation that may run for a long time; OR scientists do not need the compiler/translator installed; OR source code is not distributed (B1)
--- model
While developing, an interpreter lets the developer run the program as soon as a change has been made, because there is no need to wait for the whole program to compile. If there is an error, the interpreter stops at the statement containing it, so the developer can see where it is. On release, a compiler should be used because the executable is already machine code and does not need translating each time it runs, so it executes faster, which is important for a large simulation that may run for hours.
--- explanation
Each mark pairs a property with its reason or its relevance to the scenario. "Compilers are faster" alone earns nothing, because it does not say what is faster or why.
:::

::: q written d3 id=tra-25 sec=3 marks=6
Describe how a two-pass assembler translates an assembly language program containing labels into machine code. Refer to the symbol table and explain why two passes are needed.
--- markscheme
- Assembler translates each mnemonic into its opcode / one assembly instruction to one machine code instruction (B1)
- Pass 1 reads through the whole program keeping a location counter / address for each line (B1)
- Pass 1 records each label and its address in a symbol table (B1)
- Pass 2 reads the program again, replacing each mnemonic with its opcode (from an opcode table) (B1)
- ...and each label operand with its address from the symbol table (B1)
- Two passes needed because of forward references: a label can be used before it is defined, so its address is not known when first met (B1)
- Errors such as undefined labels or invalid mnemonics reported (in pass 2) (B1, max 6 overall)
--- model
An assembler translates each assembly language instruction into one machine code instruction. In the first pass it reads the whole program, keeping a location counter that gives the address of each line, and whenever a line has a label it stores the label and its address in a symbol table. No translation happens in this pass. In the second pass it reads the program again and translates each line: the mnemonic is replaced by its opcode, and any label used as an operand is replaced by the address found in the symbol table. Two passes are needed because a label can be used before the line that defines it (a forward reference, such as STA NUM before NUM DAT); on a single pass its address would not yet be known. Errors such as an undefined label or an unknown mnemonic are reported during the second pass.
--- explanation
The key marks are the symbol table, what each pass does, and forward references as the reason. Saying "pass 1 finds errors and pass 2 translates" misses the symbol table, which is the point of pass 1.
:::

::: q written d3 id=tra-26 sec=8 marks=6
A company is deciding whether to distribute its new accounting program as a native executable produced by a compiler, or as bytecode run by a virtual machine. Discuss the advantages and disadvantages of each approach and make a recommendation.
--- markscheme
- Native executable runs fast as it is machine code for the processor (B1)
- Native executable needs no extra software / VM on the user's machine (B1)
- Native executable gives stronger protection of source code, since machine code is hard to decompile (B1)
- But native executable must be compiled (and tested) separately for each platform (B1)
- Bytecode runs on any platform with the virtual machine, so one version serves all (B1)
- Bytecode needs the VM installed or bundled; slower start-up; JIT can bring speed close to native (B1)
- Bytecode can be decompiled more easily, weaker protection of the code (B1)
- Justified recommendation linked to the scenario (for example: bytecode if customers use many platforms; native if all use one platform or speed is critical) (B1, max 6 overall)
--- model
A native executable is already machine code for the target processor, so it runs quickly and starts at once, and customers need no extra software. Machine code is hard to turn back into readable source, so the company's code is well protected. However, it only runs on one processor and operating system, so the company must compile and test a separate version for each platform its customers use. Bytecode is compiled once and runs on any platform with the virtual machine, saving development and testing effort, and a just-in-time compiler can make frequently used code nearly as fast as native code. On the other hand, the virtual machine must be installed or bundled, start-up is slower and memory use higher, and bytecode is easier to decompile, so the code is less well protected. An accounting program is not usually performance critical, so if its customers use a mixture of Windows and macOS computers, bytecode is the better choice; if they all use Windows, a native executable would be simpler and better protected.
--- explanation
The conclusion must follow from the points made and from the scenario. A recommendation with no reason, or one that ignores who the customers are, does not reach the top marks.
:::
