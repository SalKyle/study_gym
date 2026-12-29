---
id: ocs.1-2-software-and-software-develo.assembly-language-and-lmc
title: Assembly language and the Little Man Computer
version: 1
updated: 2026-12-29
minutes: 110
---
# Objectives
- Explain what assembly language is, how it relates to machine code, and the role of the assembler.
- State the advantages and disadvantages of assembly language compared with high-level languages, and say when it is used.
- Describe the Little Man Computer (LMC) model: 100 mailboxes, the accumulator, the program counter, and the input and output trays.
- Know every LMC instruction (ADD, SUB, STA, LDA, BRA, BRZ, BRP, INP, OUT, HLT, DAT), its machine code, and its exact effect, including how BRP treats zero.
- Assemble an LMC program into machine code by hand, using a symbol table for labels.
- Follow LMC programs with trace tables, and count the fetch-decode-execute cycles they use.
- Write LMC programs that use sequence, selection and iteration, by planning in pseudocode first and translating with standard patterns.

# Prerequisites
- The CPU components and the fetch-decode-execute cycle lesson (registers PC, MAR, MDR, CIR, ACC): this lesson builds directly on it.
- The programming paradigms lesson: sequence, selection and iteration, and the idea of state.
- Denary and negative numbers.

# Why assembly language matters
Every program you have ever run was, in the end, a list of numbers in memory that the processor fetched and obeyed one at a time. A high-level language such as Python hides this completely. Assembly language does not: it is the thinnest possible layer over the machine, one readable line for each machine instruction. Learning it, even on a toy machine, shows you what a loop, an `if` statement and a variable really are underneath: a jump backwards, a jump that depends on a condition, and a named memory location.

There are three reasons to learn it properly.

First, **it explains the rest of the course**. The fetch-decode-execute cycle, addressing modes, the stored program concept, translators, the difference between compiling and interpreting: all of these are easier to understand once you have written a program at the level of individual instructions.

Second, **it is still used**. Device drivers, the start-up code of operating systems, the innermost loops of video codecs and cryptography libraries, and programs for tiny embedded microcontrollers are still written partly in assembly language, because it gives complete control over the hardware and can be the fastest and smallest code possible. Compiler writers must know it, because generating it is a compiler's job. Security researchers read it every day, because malware arrives as machine code.

Third, **it is examined, and reliably so**. The OCR A-level Computer Science specification (H446), section 1.2.4 (c), requires "assembly language (including following and writing simple programs with the Little Man Computer instruction set)". OCR uses the Little Man Computer because it has only ten or so instructions, so you can learn all of it and spend your effort on the thinking. Paper 1 regularly asks you to complete, correct, trace or write an LMC program, and these are high-value questions: a correct program is worth all its marks, and the method can be learned.

Pause and predict: an `if ... else` statement chooses between two blocks of code. A processor can only execute the next instruction or jump to another address. Before reading on, how could you build an `if ... else` out of jumps?

# Machine code, assembly language and the assembler
**Machine code** is the set of binary instructions that a particular processor executes directly. Each instruction is a pattern of bits divided into fields, typically an **opcode** (operation code), which says what to do, and an **operand**, which says what to do it to (often a memory address or a value). Machine code is the only thing a processor understands. It is fast, but for a human it is nearly unreadable: is `0101 0001 0001` an addition or a load?

**Assembly language** is a **low-level language** in which each machine code instruction is written as a short, readable **mnemonic** (such as `LDA` for "load accumulator") followed by its operand, often written as a **label** (a name) rather than a number. Its key characteristics:

- **One-to-one correspondence**: each assembly language instruction translates to exactly one machine code instruction. (Contrast a high-level statement such as `total = total + price * qty`, which becomes several machine instructions.)
- **Processor specific**: an assembly language is designed for one processor family's instruction set (x86, ARM, the LMC). A program written for one family will not run on another.
- **Direct access to the hardware**: it works with the processor's registers and with specific memory addresses.
- **Labels** name memory locations and positions in the program, so the programmer does not have to work out numeric addresses.
- **Directives** (or pseudo-instructions) tell the assembler something rather than becoming a processor instruction. In the LMC, `DAT` is one: it reserves a memory location for data and optionally gives it a starting value.

An **assembler** is the translator that converts assembly language (the **source code**) into machine code (the **object code**). Because of the one-to-one correspondence, assembling is mostly look-up: replace each mnemonic by its opcode and each label by its address. Assemblers usually make **two passes** over the source: the first pass works out the address of every label and records them in a **symbol table**; the second pass uses the table to generate the machine code. Two passes are needed because a label can be used before it is defined, for example a jump forward to the end of the program.

**Advantages of assembly language over a high-level language**

- **Efficiency**: the programmer chooses every instruction, so code can be smaller and faster, which matters on devices with very little memory or where timing is critical.
- **Direct control of hardware**: registers, specific memory addresses and input and output ports can be used directly, as device drivers and embedded systems require.
- **No overhead**: no hidden extra code is added by a compiler or interpreter.

**Disadvantages**

- **Slow to write and hard to read**: many instructions are needed for a simple task, and the meaning is buried in detail, so programs take longer to write, debug and maintain.
- **Not portable**: the program is tied to one processor family and must be rewritten for another.
- **Error-prone**: there are few safeguards. Nothing stops you from running data as an instruction or overwriting your own program.
- **Fewer built-in features**: no ready-made data structures, loops or library functions; everything is built from jumps and memory locations.

In practice, modern optimising compilers produce machine code that is usually as good as a human's, so assembly language is reserved for small, critical parts of programs, embedded systems with tight limits, and code that must use special processor instructions.

# The Little Man Computer model
The **Little Man Computer** (LMC) was devised by Stuart Madnick at MIT in 1965 as a teaching model of a stored program computer. The story behind it helps you remember how it works. A little man sits in a room with:

- **100 mailboxes**, numbered **00 to 99**. Each holds a three-digit number. These are the **memory**: each mailbox number is an **address**, and the number inside is the **contents**. The same mailboxes hold the program's instructions and its data, exactly as in the stored program (Von Neumann) model.
- A **calculator**: the **accumulator** (ACC), which holds one number, the result of the last calculation, load or input. In the simulator OCR recommends (Peter Higginson's), the accumulator holds three digits and a sign, so values from **$-999$ to $999$**.
- A **counter**: the **program counter** (PC), two digits, holding the address of the **next** instruction to fetch.
- An **in tray** (input) and an **out tray** (output).

The little man repeats the fetch-decode-execute cycle forever, until told to stop: he looks at the PC to see which mailbox to go to, reads the instruction there, adds one to the PC, and then does what the instruction says.

::: viz svg | The Little Man Computer. The mailboxes are memory, holding both instructions and data; the accumulator is the only place calculations happen; the program counter holds the address of the next instruction. Notice that every value travels through the accumulator: there is no way to add two mailboxes directly.
<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif" font-size="13">
<rect x="10" y="10" width="250" height="280" rx="12" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="135" y="34" fill="currentColor" text-anchor="middle" font-weight="700">Processor</text>
<rect x="30" y="50" width="210" height="50" rx="8" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="135" y="72" fill="currentColor" text-anchor="middle" font-weight="600">Accumulator (ACC)</text>
<text x="135" y="90" fill="currentColor" text-anchor="middle" font-size="11">one value, -999 to 999</text>
<rect x="30" y="115" width="210" height="50" rx="8" fill="none" stroke="currentColor"/>
<text x="135" y="137" fill="currentColor" text-anchor="middle" font-weight="600">Program counter (PC)</text>
<text x="135" y="155" fill="currentColor" text-anchor="middle" font-size="11">address of next instruction, 00 to 99</text>
<rect x="30" y="185" width="95" height="50" rx="8" fill="none" stroke="currentColor"/>
<text x="77" y="207" fill="currentColor" text-anchor="middle" font-weight="600">In tray</text>
<text x="77" y="224" fill="currentColor" text-anchor="middle" font-size="11">INP (901)</text>
<rect x="145" y="185" width="95" height="50" rx="8" fill="none" stroke="currentColor"/>
<text x="192" y="207" fill="currentColor" text-anchor="middle" font-weight="600">Out tray</text>
<text x="192" y="224" fill="currentColor" text-anchor="middle" font-size="11">OUT (902)</text>
<text x="135" y="265" fill="currentColor" text-anchor="middle" font-size="11">fetch, add 1 to PC, decode, execute</text>
<rect x="330" y="10" width="300" height="280" rx="12" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="480" y="34" fill="currentColor" text-anchor="middle" font-weight="700">100 mailboxes (memory)</text>
<g font-family="ui-monospace, monospace" font-size="12">
<rect x="345" y="50" width="62" height="40" rx="4" fill="none" stroke="currentColor"/><text x="350" y="64" fill="currentColor" font-size="10">00</text><text x="376" y="82" fill="currentColor" text-anchor="middle">901</text>
<rect x="415" y="50" width="62" height="40" rx="4" fill="none" stroke="currentColor"/><text x="420" y="64" fill="currentColor" font-size="10">01</text><text x="446" y="82" fill="currentColor" text-anchor="middle">306</text>
<rect x="485" y="50" width="62" height="40" rx="4" fill="none" stroke="currentColor"/><text x="490" y="64" fill="currentColor" font-size="10">02</text><text x="516" y="82" fill="currentColor" text-anchor="middle">901</text>
<rect x="555" y="50" width="62" height="40" rx="4" fill="none" stroke="currentColor"/><text x="560" y="64" fill="currentColor" font-size="10">03</text><text x="586" y="82" fill="currentColor" text-anchor="middle">106</text>
<rect x="345" y="100" width="62" height="40" rx="4" fill="none" stroke="currentColor"/><text x="350" y="114" fill="currentColor" font-size="10">04</text><text x="376" y="132" fill="currentColor" text-anchor="middle">902</text>
<rect x="415" y="100" width="62" height="40" rx="4" fill="none" stroke="currentColor"/><text x="420" y="114" fill="currentColor" font-size="10">05</text><text x="446" y="132" fill="currentColor" text-anchor="middle">000</text>
<rect x="485" y="100" width="62" height="40" rx="4" fill="none" stroke="currentColor" stroke-dasharray="4 3"/><text x="490" y="114" fill="currentColor" font-size="10">06</text><text x="516" y="132" fill="currentColor" text-anchor="middle">data</text>
<rect x="555" y="100" width="62" height="40" rx="4" fill="none" stroke="currentColor"/><text x="560" y="114" fill="currentColor" font-size="10">07</text><text x="586" y="132" fill="currentColor" text-anchor="middle">000</text>
</g>
<text x="480" y="170" fill="currentColor" text-anchor="middle" font-size="12">... up to mailbox 99</text>
<text x="480" y="200" fill="currentColor" text-anchor="middle" font-size="11">00 to 05: the adding program (instructions)</text>
<text x="480" y="218" fill="currentColor" text-anchor="middle" font-size="11">06: its data location (DAT)</text>
<text x="480" y="250" fill="currentColor" text-anchor="middle" font-size="11">first digit = opcode, last two = address</text>
<line x1="262" y1="75" x2="328" y2="75" stroke="currentColor" stroke-width="3"/>
<polygon points="328,69 328,81 338,75" fill="currentColor"/>
<polygon points="262,69 262,81 252,75" fill="currentColor"/>
<text x="295" y="65" fill="currentColor" text-anchor="middle" font-size="11">LDA</text>
<text x="295" y="95" fill="currentColor" text-anchor="middle" font-size="11">STA</text>
</svg>
:::

Two features of this design shape every LMC program.

1. **There is only one working register.** Every calculation goes through the accumulator. To add two numbers stored in mailboxes, you must load one into the accumulator, add the other, and store the result. You cannot add one mailbox to another directly.
2. **Memory does not know what it holds.** The number 512 in a mailbox is "load from address 12" if the PC ever points at it, and the number five hundred and twelve if a program loads it as data. If your program runs off the end of its instructions into its data, the little man will happily execute the data. This is the stored program concept, and also why every LMC program must end with `HLT` before its data.

# The LMC instruction set
OCR's specification lists the LMC instruction set by mnemonic. The machine code numbers below are those used by the standard LMC simulators, including Peter Higginson's, which is the one most OCR centres use. In each three-digit machine code instruction the **first digit is the opcode** and the **last two digits are the address** (shown as xx).

| Mnemonic | Machine code | Name | Effect |
|---|---|---|---|
| `ADD` | 1xx | Add | ACC $\leftarrow$ ACC + contents of mailbox xx |
| `SUB` | 2xx | Subtract | ACC $\leftarrow$ ACC $-$ contents of mailbox xx |
| `STA` | 3xx | Store | Mailbox xx $\leftarrow$ ACC (the ACC is unchanged) |
| `LDA` | 5xx | Load | ACC $\leftarrow$ contents of mailbox xx (the mailbox is unchanged) |
| `BRA` | 6xx | Branch always | PC $\leftarrow$ xx |
| `BRZ` | 7xx | Branch if zero | If ACC = 0 then PC $\leftarrow$ xx |
| `BRP` | 8xx | Branch if zero or positive | If ACC $\geq$ 0 then PC $\leftarrow$ xx |
| `INP` | 901 | Input | ACC $\leftarrow$ the next value from the in tray |
| `OUT` | 902 | Output | Copy ACC to the out tray (the ACC is unchanged) |
| `HLT` | 000 | Halt | Stop the program |
| `DAT` | (none) | Data | Not an instruction: reserves a mailbox for data, with an optional starting value |

Some details here are tested again and again, so learn them exactly.

- **Opcode 4 is unused.** There is no 4xx instruction; in Higginson's simulator it gives an error.
- **`STA` and `LDA` copy; they do not move.** After `STA x`, the value is in both the accumulator and mailbox x. After `LDA x`, it is in both mailbox x and the accumulator.
- **`OUT` does not empty the accumulator.** You can output a value and go on calculating with it.
- **`INP` overwrites the accumulator.** Anything there before is lost unless you stored it.
- **`BRP` branches when the accumulator is zero or positive.** The name says "positive", but zero counts. This matters in every comparison: after `SUB`, BRP branches if the first value was **greater than or equal to** the second.
- **`BRZ` branches only when the accumulator is exactly zero.**
- **A branch changes only the PC.** It works by **overwriting** the program counter, which already holds the address of the next instruction because the fetch stage incremented it. If the condition is false, the PC is left alone, so the next instruction in sequence runs.
- **`HLT` is 000**, and so is an empty mailbox. A `DAT` with no value also assembles to 000.
- **Labels are written in the first column**, before the mnemonic; the operand is usually a label. `DAT 1` puts the value 1 in that mailbox when the program is loaded; a bare `DAT` puts 0.

In the original LMC the accumulator held only 0 to 999, with a separate flag for negative results, and different simulators handle values beyond the range in different ways. Exam questions avoid these edge cases, and you should too: write programs whose values stay within $-999$ to $999$.

Pause and predict: the accumulator holds 0. Which of `BRA`, `BRZ` and `BRP` would branch? What if it held $-4$?

With 0, all three branch: `BRA` always does, `BRZ` because the value is zero, `BRP` because zero counts as "zero or positive". With $-4$, only `BRA` branches.

# Assembling an LMC program by hand
You may be asked to convert an LMC program into machine code, or to say what is held in a particular mailbox after loading. The method is the assembler's two passes.

**Pass 1: build the symbol table.** Number the lines of the program from 00, one mailbox per line (blank lines and comments do not count). Every line, including each `DAT`, takes one mailbox. For each line that starts with a label, write the label and its address in the symbol table.

**Pass 2: generate the machine code.** For each line, replace the mnemonic by its opcode digit and the label by its two-digit address from the symbol table. `INP`, `OUT` and `HLT` have fixed codes (901, 902, 000). Each `DAT` becomes its starting value (000 if none).

Here is the program that inputs two numbers and outputs the larger, which is the standard example of selection in the LMC.

```text
        INP
        STA a
        INP
        STA b
        SUB a
        BRP bbig
        LDA a
        OUT
        HLT
bbig    LDA b
        OUT
        HLT
a       DAT
b       DAT
```

Step through the two passes below.

::: viz steps | Two-pass assembly of the "larger of two" program. Step through and notice that the first pass only collects addresses; no machine code can be written for BRP bbig until the address of bbig (09) is known, because the label is defined after it is used.
**The program, numbered.** Each line takes one mailbox, starting at 00.

| Address | Label | Instruction |
|---|---|---|
| 00 | | INP |
| 01 | | STA a |
| 02 | | INP |
| 03 | | STA b |
| 04 | | SUB a |
| 05 | | BRP bbig |
| 06 | | LDA a |
| 07 | | OUT |
| 08 | | HLT |
| 09 | bbig | LDA b |
| 10 | | OUT |
| 11 | | HLT |
| 12 | a | DAT |
| 13 | b | DAT |
--- step
**Pass 1: the symbol table.** Read down the label column and record each label's address.

| Label | Address |
|---|---|
| bbig | 09 |
| a | 12 |
| b | 13 |
--- step
**Pass 2, lines 00 to 05.** Opcode digit, then the label's address.

| Address | Instruction | Machine code |
|---|---|---|
| 00 | INP | 901 |
| 01 | STA a | 3 and 12: **312** |
| 02 | INP | 901 |
| 03 | STA b | 3 and 13: **313** |
| 04 | SUB a | 2 and 12: **212** |
| 05 | BRP bbig | 8 and 09: **809** |
--- step
**Pass 2, lines 06 to 13.**

| Address | Instruction | Machine code |
|---|---|---|
| 06 | LDA a | **512** |
| 07 | OUT | 902 |
| 08 | HLT | 000 |
| 09 | LDA b | **513** |
| 10 | OUT | 902 |
| 11 | HLT | 000 |
| 12 | DAT | 000 |
| 13 | DAT | 000 |
--- step
**The loaded memory.** Mailboxes 00 to 13 hold: 901 312 901 313 212 809 512 902 000 513 902 000 000 000. Mailboxes 08, 11, 12 and 13 all hold 000, but 08 and 11 are halt instructions and 12 and 13 are data. Only the program's flow decides which is which.
:::

The machine code also lets you go the other way: given a mailbox holding 809, the first digit 8 means BRP and the address is 09, so it is `BRP 09`. Disassembling is as mechanical as assembling, provided you remember that opcode 9 needs the whole number (901 is INP, 902 is OUT).

# Following LMC programs with trace tables
To **follow** (trace) an LMC program, you simulate the little man exactly. The tool is a **trace table** with a column for each thing that can change: usually the PC (or the line being executed), the accumulator, each data mailbox, and the output. Fill in one row per instruction executed, and change only what that instruction changes.

The rules for each row:

1. Find the instruction at the address in the PC. (When you are tracing on paper, you can use line labels rather than numbers.)
2. The PC moves on to the next address, unless the instruction is a branch whose condition is true, in which case the PC becomes the branch's address.
3. Update only the accumulator, mailbox or output that the instruction affects.

Here is the "larger of two" program traced with inputs 8 then 13. The value in each data mailbox starts at 0 because `DAT` without a value assembles to 0.

| Address | Instruction | ACC | a | b | Output | Note |
|---|---|---|---|---|---|---|
| 00 | INP | 8 | 0 | 0 | | |
| 01 | STA a | 8 | 8 | 0 | | |
| 02 | INP | 13 | 8 | 0 | | |
| 03 | STA b | 13 | 8 | 13 | | |
| 04 | SUB a | 5 | 8 | 13 | | $13 - 8 = 5$ |
| 05 | BRP bbig | 5 | 8 | 13 | | 5 $\geq$ 0, so PC $\leftarrow$ 09 |
| 09 | LDA b | 13 | 8 | 13 | | |
| 10 | OUT | 13 | 8 | 13 | 13 | |
| 11 | HLT | 13 | 8 | 13 | 13 | stop |

The program executes **9** instructions, so 9 fetch-decode-execute cycles. With inputs 13 then 8, `SUB a` gives $8 - 13 = -5$, BRP does not branch, and the path through 06, 07 and 08 outputs 13: also 9 cycles. With equal inputs such as 9 and 9, `SUB a` gives 0, BRP branches (zero counts), and the program outputs b, which equals a, so the output is 9 and still correct.

That last check is the habit that separates good LMC programmers from the rest: **always test the boundary case** where a comparison is exactly zero. It is where most LMC bugs hide.

**Counting cycles.** A question may ask how many instructions are executed, or how many fetch-decode-execute cycles. Each executed instruction is one cycle; `DAT` lines are never executed in a correct program. For a loop, count the instructions on one pass, multiply by the number of passes, and add the instructions before and after the loop. Then check your formula against a small case traced by hand.

# Selection in the LMC
High-level selection (`if ... then ... else`) becomes **a test followed by a conditional branch** in assembly language. The LMC has only two tests: is the accumulator zero (BRZ), and is it zero or positive (BRP). Every comparison must be turned into one of these, by subtraction.

To compare $x$ and $y$, compute $x - y$ in the accumulator. Then:

| You want to test | Compute | Branch to the "true" code with | Because |
|---|---|---|---|
| $x = y$ | $x - y$ | BRZ | $x - y = 0$ exactly when $x = y$ |
| $x \geq y$ | $x - y$ | BRP | $x - y \geq 0$ exactly when $x \geq y$ |
| $x > y$ | $y - x$ | BRP to the **false** code | $y - x \geq 0$ means $y \geq x$, which is "not $x > y$" |
| $x \neq y$ | $x - y$ | BRZ to the **false** code | zero means equal, so the fall-through path is "not equal" |
| $x < y$ | $x - y$ | BRP to the **false** code | $x - y \geq 0$ means $x \geq y$, which is "not $x < y$" |

The strict comparisons are where students lose marks. BRP cannot test "greater than" directly, because it branches on zero as well. The trick is to test the **opposite** condition and branch away when it holds, letting the "true" case fall through. Use the number line below to see the difference.

::: viz numberline from=-6 to=6 int=yes x=0 | Let x be the value left in the accumulator after computing b - a. A shows when BRP branches (x ≥ 0, that is b ≥ a). B shows the strict test b > a (x > 0). Drag x to 0: BRP branches but b > a is false. That single point is why BRP alone cannot test "greater than".
A: x >= 0
B: x > 0
:::

The general shape of an `if ... else` in LMC is:

```text
        (compute the test value in ACC)
        BRP thenpart      // or BRZ
        (else code)
        BRA endif
thenpart (then code)
endif   (rest of program)
```

Notice the `BRA endif` at the end of the else code: without it, the program would fall straight through into the then code as well. In the "larger of two" program each branch ends with its own `HLT`, which avoids the need for the `BRA`; that is fine when both paths finish the program, but in a longer program you need the `BRA` to rejoin.

Translating from pseudocode makes this mechanical. For example:

```text
if mark - pass >= 0 then
    print(1)
else
    print(0)
endif
```

becomes

```text
        LDA mark
        SUB pass
        BRP passed
        LDA zero
        OUT
        BRA endif
passed  LDA one
        OUT
endif   HLT
mark    DAT 64
pass    DAT 50
zero    DAT 0
one     DAT 1
```

With mark 64 and pass 50, $64 - 50 = 14 \geq 0$, so it outputs 1. With mark 49 it would output 0, and with mark exactly 50 it would output 1, as "at least the pass mark" requires.

# Iteration in the LMC
High-level loops become **a branch backwards** in assembly language. Every loop has the same ingredients as in a high-level language: a variable that changes each time round, a test, and a branch back to the start of the loop body. The choice of test decides which kind of loop you have built.

**A condition-controlled loop with a sentinel.** This program adds up the numbers input until a 0 is entered, then outputs the total. In pseudocode:

```text
total = 0
x = input()
while x != 0
    total = total + x
    x = input()
endwhile
print(total)
```

In LMC:

```text
loop    INP
        BRZ done
        ADD total
        STA total
        BRA loop
done    LDA total
        OUT
        HLT
total   DAT 0
```

The test comes immediately after the input (`BRZ done`), so the loop exits before a 0 is added. `ADD total` then `STA total` is the LMC idiom for "total = total + x": the new value x is already in the accumulator, so add the old total and store the result back. With inputs 4, 9, 6, 0 the output is 19, using 20 cycles: 5 instructions on each of the 3 passes that add a number, then 5 more (`INP`, `BRZ`, `LDA`, `OUT`, `HLT`) for the final 0. In general, $5k + 5$ cycles for $k$ non-zero inputs.

**A count-controlled loop.** This program inputs $n$ and outputs $1, 2, \ldots, n$. The counter `i` counts up, and the test asks whether it has reached $n$.

```text
        INP
        STA n
loop    LDA i
        ADD one
        STA i
        OUT
        SUB n
        BRZ done
        BRA loop
done    HLT
n       DAT
i       DAT 0
one     DAT 1
```

Each pass loads the counter, adds one, stores it, outputs it, and then computes $i - n$: when that is zero the loop has output $n$ and stops. For $n = 3$ the output is 1, 2, 3, and the program uses 23 cycles. The formula is $7n + 2$: two instructions before the loop, seven on each of the first $n - 1$ passes, six on the last pass (it branches out at `BRZ` instead of reaching `BRA`), and the `HLT`: $2 + 7(n-1) + 6 + 1 = 7n + 2$.

There is a hidden bug. If the user enters 0, the counter starts at 1 and is never equal to 0, so the loop runs until the accumulator goes beyond 999. The fix is to test before the loop (an input of 0 should branch straight to `HLT`), or to restrict the input. Spotting this kind of boundary failure is exactly what "identify the problem with this program" questions want.

**The hardest idea, seen twice: a loop that counts by subtraction.** The LMC has no division instruction. To divide $num$ by $den$, subtract $den$ repeatedly, counting how many times you can do so before the result would go negative. The count is the quotient and what is left is the remainder. In pseudocode:

```text
q = 0
while num - den >= 0
    num = num - den
    q = q + 1
endwhile
print(q)       // quotient
print(num)     // remainder
```

Numerically, for $17 \div 5$: $17 - 5 = 12$ (q = 1), $12 - 5 = 7$ (q = 2), $7 - 5 = 2$ (q = 3), and $2 - 5 = -3$ is negative, so stop. Quotient 3, remainder 2, and indeed $17 = 3 \times 5 + 2$.

In LMC:

```text
        INP
        STA num
        INP
        STA den
loop    LDA num
        SUB den
        BRP more
        LDA q
        OUT
        LDA num
        OUT
        HLT
more    STA num
        LDA q
        ADD one
        STA q
        BRA loop
num     DAT
den     DAT
q       DAT 0
one     DAT 1
```

Notice the clever part: after `SUB den`, the accumulator already holds $num - den$, which is both the value being tested **and** the new value of num if the test passes. So `more` begins with `STA num`, storing the result of the subtraction only once we know it is not negative. If the test fails, num is left unchanged and still holds the remainder. Step through the trace below.

::: viz steps | A trace of the division program with inputs 17 and 5. Step through one loop pass at a time and watch num fall by 5 and q rise by 1, until the subtraction goes negative. Notice that the failed subtraction is never stored, so num is left holding the remainder.
**Set-up (4 cycles).** INP, STA num, INP, STA den.

| Pass | ACC after SUB den | BRP branches? | num | q | Output |
|---|---|---|---|---|---|
| start | | | 17 | 0 | |
--- step
**Pass 1 (8 cycles).** LDA num gives 17; SUB den gives 12; $12 \geq 0$ so branch to `more`: STA num, then q = q + 1.

| Pass | ACC after SUB den | BRP branches? | num | q | Output |
|---|---|---|---|---|---|
| 1 | 12 | yes | **12** | **1** | |
--- step
**Pass 2 (8 cycles).** 12 - 5 = 7.

| Pass | ACC after SUB den | BRP branches? | num | q | Output |
|---|---|---|---|---|---|
| 2 | 7 | yes | **7** | **2** | |
--- step
**Pass 3 (8 cycles).** 7 - 5 = 2.

| Pass | ACC after SUB den | BRP branches? | num | q | Output |
|---|---|---|---|---|---|
| 3 | 2 | yes | **2** | **3** | |
--- step
**Pass 4 (8 cycles).** LDA num gives 2; SUB den gives $-3$. BRP does **not** branch, so STA num is skipped. LDA q, OUT, LDA num, OUT, HLT.

| Pass | ACC after SUB den | BRP branches? | num | q | Output |
|---|---|---|---|---|---|
| 4 | -3 | no | 2 | 3 | **3, 2** |
--- step
**Total.** $4 + 3 \times 8 + 8 = 36$ cycles. In general, $12 + 8q$ cycles for quotient $q$: the cost grows with the size of the answer, which is why real processors have a hardware divide instruction.
:::

Two more points about this program. First, if the denominator is 0, then $num - 0 \geq 0$ for ever and the program never stops; a careful program would test `den` with `BRZ` first. Second, it only works for non-negative inputs, which is fine for the usual exam context, but worth stating if you write it.

# Writing LMC programs: a method
Writing an LMC program from a description is the hardest LMC skill, and the most valuable in the exam. Do not start with mnemonics. Follow these steps.

**Step 1: write the algorithm in pseudocode**, using only operations the LMC can do: input, output, add, subtract, compare with zero, and repeat by jumping. Name every variable.

**Step 2: list the data locations.** Every variable becomes a labelled `DAT`. Every constant the program needs (such as 1 for counting) also becomes a `DAT` with that value, because the LMC has no way to write a number directly in an instruction (it has only direct addressing). Put all `DAT` lines **after** the final `HLT`.

**Step 3: translate each line with a standard pattern.**

| Pseudocode | LMC pattern |
|---|---|
| `x = input()` | `INP` then `STA x` |
| `print(x)` | `LDA x` then `OUT` |
| `x = y` | `LDA y` then `STA x` |
| `x = x + y` | `LDA x`, `ADD y`, `STA x` |
| `x = x - 1` | `LDA x`, `SUB one`, `STA x` (with `one DAT 1`) |
| `if x == y` | `LDA x`, `SUB y`, `BRZ` (to the true code) |
| `if x >= y` | `LDA x`, `SUB y`, `BRP` (to the true code) |
| `while` loop | label at the test; branch out when the condition fails; `BRA` back to the label at the end of the body |
| end of program | `HLT`, then the `DAT` lines |

**Step 4: remove unnecessary loads and stores.** If the value you need is already in the accumulator (for example straight after `INP`, or after `STA x`, which leaves x in the accumulator), you do not need to load it again. This makes programs shorter, which sometimes matters for marks ("using no more than ten instructions").

**Step 5: trace it with test data**, including the boundary cases: zero, equal values, the smallest and largest inputs allowed. Check the cycle count if asked.

A short example of the method: **input three numbers and output their total.**

Pseudocode: `a = input()`, `b = input()`, `c = input()`, `print(a + b + c)`.

A direct translation would store all three, then load and add. Applying step 4, you only need to store values you will use later:

```text
        INP
        STA total
        INP
        ADD total
        STA total
        INP
        ADD total
        OUT
        HLT
total   DAT 0
```

With inputs 4, 10 and 25 it outputs 39, in 9 cycles. Each input is added to the running total as soon as it arrives, so only one data location is needed.

Pause and predict: a student's program for "output the larger of two numbers" uses `SUB` and `BRZ` instead of `SUB` and `BRP`. For which inputs does it still give the right answer?

With BRZ, the program branches to output b only when $b - a = 0$; for every other input it falls through and outputs a. So it is right whenever $a \geq b$ (for example 13 then 8 gives 13, and 9 then 9 gives 9) and wrong whenever $a < b$ (8 then 13 gives 8). BRZ tests equality, not order. A test with only one ordering of the inputs could miss this bug, which is why you should always try both orders and an equal pair.

# The limits of the LMC, and of assembly language
The LMC is deliberately tiny, and its limits explain features of real processors that you will meet in the next lesson on addressing modes.

**Only direct addressing.** Every operand in the LMC is an address: `ADD 21` adds the value **at** 21. There is no **immediate** addressing (using the operand as a value), so constants such as 1 must be stored with `DAT`. There is no **indirect** or **indexed** addressing, so there is no direct way to step through a list stored in memory: to read element $i$ you would need an address that changes.

**Arrays by self-modifying code.** Because instructions are just numbers in mailboxes, a program can change its own instructions: load an instruction such as `LDA list` (machine code 517), add 1 to make it 518 (`LDA list+1`), and store it back. This is how the stretch problem sums a list. It works because of the stored program concept, but it is **considered bad practice** in real programs: such code is hard to read and debug, cannot be run twice without reloading, and is incompatible with memory protection and with modern processors' caches and pipelines. Real processors provide indexed addressing instead, which is the clean way to do the same thing.

**No subroutines, stack or multiply.** The LMC has no `CALL` and `RETURN` instructions, so there are no procedures; no stack; no multiplication or division instructions (these must be built from loops, as in the division program); and only one register. Real instruction sets (ARM, x86) have many general-purpose registers, a stack pointer, subroutine call instructions, and dozens of arithmetic and logical operations, including the AND, OR, XOR and shift operations that section 1.4.3 of the specification covers.

**What carries over to real assembly languages.** Despite all this, the structure of LMC programs is exactly that of real assembly: mnemonics with operands, labels, a symbol table, data declared in memory, comparisons by subtraction and flags, branches for selection and iteration. In ARM assembly, for example, "larger of two" is written with a compare instruction, `CMP`, which subtracts one register from another purely to set the status flags, followed by a conditional branch such as `BGE` (branch if greater than or equal). That is the LMC's `SUB` then `BRP`, with registers in place of mailboxes and a richer choice of branch conditions, including a true "greater than" (`BGT`) that the LMC lacks.

# How assembly language and LMC are examined
OCR's LMC questions fall into a few types, and each has a reliable method.

**1. Describe assembly language, or compare it with a high-level language (2 to 6 marks).** Use the key terms: low level, mnemonics, one-to-one with machine code, processor specific, translated by an assembler. For comparisons, make paired points: efficiency and hardware control versus portability, readability and speed of development.

**2. State what an instruction does (1 to 2 marks).** Give the precise effect on the accumulator, a mailbox or the PC. "BRP 09: if the value in the accumulator is zero or positive, the program counter is set to 9 (so the next instruction is fetched from mailbox 09)."

**3. Trace a program (3 to 6 marks).** Draw a trace table with the PC or line, the accumulator, each data label and the output. Change only what each instruction changes. State the final output clearly.

**4. Complete or correct a program (2 to 4 marks).** Usually a missing branch, a wrong branch instruction (BRZ instead of BRP), a missing `STA`, a missing `BRA` back to the loop, or a missing `HLT` before the data. Trace the given code with a simple input to find where it goes wrong.

**5. Write a program (4 to 8 marks).** Marks are given for each part of the algorithm: correct input and storage, a correctly placed loop or comparison, correct use of the branch instructions, output, `HLT`, and `DAT` declarations. Use the method above: pseudocode, data locations, patterns, then trace. Use meaningful labels, keep one instruction per line, and put `DAT` lines last. Partial programs earn partial marks, so write something for every part.

**6. Count cycles or instructions (1 to 2 marks).** Count the executed instructions, not the lines of the program; for loops, count one pass and multiply.

Precise vocabulary earns marks: *mnemonic*, *opcode*, *operand*, *label*, *assembler*, *symbol table*, *accumulator*, *program counter*, *mailbox*, *direct addressing*, *branch*, *conditional branch*, *unconditional branch*.

# Worked examples
::: example d1 | Machine code for single instructions
Using the LMC instruction set, (a) give the machine code for `STA 07`, `SUB 15`, `BRZ 40` and `OUT`; (b) state the instruction stored as 523, 812 and 600; (c) the accumulator holds 30 and mailbox 15 holds 12. State the accumulator and mailbox 15 after `SUB 15`, and after `STA 15` instead.
--- solution
**(a)** Opcode digit then the two-digit address: `STA 07` is **307**; `SUB 15` is **215**; `BRZ 40` is **740**; `OUT` is **902** (a fixed code).

**(b)** 523: opcode 5 is LDA, so **`LDA 23`**. 812: opcode 8 is BRP, so **`BRP 12`**. 600: opcode 6 is BRA, so **`BRA 00`**, a jump back to the first instruction.

**(c)** `SUB 15`: ACC $= 30 - 12 =$ **18**, mailbox 15 unchanged at **12**. `STA 15`: mailbox 15 becomes **30** and the accumulator is still **30**, because storing copies the value rather than moving it.
:::

::: example d2 | Tracing a sentinel loop
Trace the program below with the inputs 4, 9, 6, 0. State the output and the number of instructions executed.

```text
loop    INP
        BRZ done
        ADD total
        STA total
        BRA loop
done    LDA total
        OUT
        HLT
total   DAT 0
```
--- solution
| Instruction | ACC | total | Output | Note |
|---|---|---|---|---|
| INP | 4 | 0 | | |
| BRZ done | 4 | 0 | | not zero: no branch |
| ADD total | 4 | 0 | | $4 + 0$ |
| STA total | 4 | 4 | | |
| BRA loop | 4 | 4 | | |
| INP | 9 | 4 | | |
| BRZ done | 9 | 4 | | no branch |
| ADD total | 13 | 4 | | $9 + 4$ |
| STA total | 13 | 13 | | |
| BRA loop | 13 | 13 | | |
| INP | 6 | 13 | | |
| BRZ done | 6 | 13 | | no branch |
| ADD total | 19 | 13 | | $6 + 13$ |
| STA total | 19 | 19 | | |
| BRA loop | 19 | 19 | | |
| INP | 0 | 19 | | |
| BRZ done | 0 | 19 | | zero: branch to done |
| LDA total | 19 | 19 | | |
| OUT | 19 | 19 | **19** | |
| HLT | 19 | 19 | 19 | stop |

Output **19**, after **20** instructions ($5 \times 3$ passes plus 5). Notice that `INP` overwrites the accumulator each time, which is why the running total must be stored in `total` before the next input.
:::

::: example d2 | Writing a comparison program
Write an LMC program that inputs two numbers and outputs 1 if they are equal and 0 if they are not. Then trace it with 6, 6 and with 6, 2.
--- solution
Pseudocode: `a = input()`, `b = input()`, `if a - b == 0 then print(1) else print(0)`.

```text
        INP
        STA a
        INP
        SUB a
        BRZ same
        LDA zero
        OUT
        HLT
same    LDA one
        OUT
        HLT
a       DAT
zero    DAT 0
one     DAT 1
```

The second input is already in the accumulator, so there is no need to store it: `SUB a` computes $b - a$ directly. BRZ tests for equality.

- Inputs 6, 6: ACC $= 6 - 6 = 0$, BRZ branches to `same`, output **1**.
- Inputs 6, 2: ACC $= 2 - 6 = -4$, no branch, output **0**.

Both paths execute 8 instructions. Constants 0 and 1 are stored with `DAT` because the LMC uses only direct addressing.
:::

::: example d3 | Division with quotient and remainder
Write an LMC program that inputs a non-negative number $num$ and a positive number $den$, and outputs the quotient and then the remainder of $num \div den$. Trace it for 17 and 5, find a formula for the number of cycles in terms of the quotient $q$, and state what happens if $den = 0$.
--- solution
Pseudocode: `q = 0; while num - den >= 0: num = num - den; q = q + 1; endwhile; print(q); print(num)`.

```text
        INP
        STA num
        INP
        STA den
loop    LDA num
        SUB den
        BRP more
        LDA q
        OUT
        LDA num
        OUT
        HLT
more    STA num
        LDA q
        ADD one
        STA q
        BRA loop
num     DAT
den     DAT
q       DAT 0
one     DAT 1
```

**Trace for 17 and 5.**

| Pass | num before | ACC after SUB den | Branch? | num after | q after |
|---|---|---|---|---|---|
| 1 | 17 | 12 | yes | 12 | 1 |
| 2 | 12 | 7 | yes | 7 | 2 |
| 3 | 7 | 2 | yes | 2 | 3 |
| 4 | 2 | -3 | no | 2 | 3 |

Output: **3** then **2**. Check: $3 \times 5 + 2 = 17$.

**Cycles.** 4 set-up instructions; 8 on each successful pass (LDA, SUB, BRP, STA, LDA, ADD, STA, BRA); 8 on the final pass (LDA, SUB, BRP, LDA, OUT, LDA, OUT, HLT). Total $4 + 8q + 8 = 12 + 8q$. For $q = 3$: $12 + 24 = 36$ cycles, which matches the simulation. For $4 \div 5$, $q = 0$ and the program takes 12 cycles, outputting 0 and 4.

**If den = 0**, then $num - 0 = num \geq 0$ on every pass, so BRP always branches, num never changes, and q increases without end: the program never halts (until the accumulator goes out of range). A guard such as `LDA den`, `BRZ error` before the loop would prevent this.
:::

::: stretch | Summing a list with self-modifying code
Four numbers, 12, 7, 30 and 5, are stored in consecutive mailboxes starting at the label `list`. The LMC has no indexed addressing, so a loop cannot simply say "load element i". Study the program below, which changes one of its own instructions as it runs.

```text
loop    LDA count
        BRZ done
        SUB one
        STA count
instr   LDA list
        ADD total
        STA total
        LDA instr
        ADD one
        STA instr
        BRA loop
done    LDA total
        OUT
        HLT
total   DAT 0
one     DAT 1
count   DAT 4
list    DAT 12
        DAT 7
        DAT 30
        DAT 5
```

(a) Assemble the instruction at `instr` and explain what `LDA instr`, `ADD one`, `STA instr` do to it. (b) State the output and the number of instructions executed. (c) State the contents of mailbox `instr` when the program halts, and explain why the program gives a different result if it is run a second time without being reloaded. (d) Explain why this technique is avoided on real processors, and what feature they provide instead.
--- solution
**(a)** Numbering the lines from 00, `instr` is at address 04, `total` at 14, `one` at 15, `count` at 16 and `list` at 17. So `instr LDA list` assembles to **517**. `LDA instr` loads the number 517 into the accumulator as **data**; `ADD one` makes it 518; `STA instr` writes it back. Mailbox 04 now holds 518, which is the instruction `LDA 18`: next time round, the loop loads the **next** element of the list. The program treats its own instruction as a number, which is possible only because instructions and data share the same memory (the stored program concept).

**(b)** The loop adds 12, 7, 30 and 5: output **54**. Each pass executes 11 instructions (LDA, BRZ, SUB, STA, LDA, ADD, STA, LDA, ADD, STA, BRA); there are 4 passes; then LDA count, BRZ, LDA total, OUT, HLT add 5. Total $11 \times 4 + 5 =$ **49** instructions.

**(c)** The instruction was incremented four times, from 517 to **521** (`LDA 21`). Also `count` is now 0 and `total` is 54. Run again without reloading, and the loop exits at once (count is 0), outputting 54; and if count were reset, the loop would start loading from mailbox 21 onwards, the wrong elements, while total would start at 54. Self-modifying programs are not **re-runnable**: their code has changed.

**(d)** Self-modifying code is hard to read, test and debug, because the program on the page is not the program that runs. It also conflicts with features of real systems: memory protection often marks code as read-only, and processors cache and pipeline instructions, so a changed instruction may not be seen. Real processors instead provide **indexed addressing**, where the effective address is the operand plus the contents of an index register, so a loop increments the register rather than the instruction. Addressing modes are the subject of the next lesson.
:::

# Common mistakes
- **Forgetting that BRP branches on zero.** After `SUB`, BRP tests $\geq$, not $>$. Check the equal case every time.
- **Writing `ADD 1` to add one.** In the LMC, `ADD 1` adds the contents of **mailbox 1**. Store the constant: `one DAT 1`, then `ADD one`.
- **Losing a value to `INP` or `LDA`.** Both overwrite the accumulator. Store anything you need later first.
- **Missing `BRA` at the end of a loop body or an else block**, so the program falls through into the wrong code.
- **Missing `HLT` before the data**, so the program runs on and executes its `DAT` values as instructions.
- **Putting `DAT` lines in the middle of the code.** The little man would try to execute them. Always put data after the last `HLT`.
- **Thinking `STA` empties the accumulator or `OUT` clears it.** Neither does: both copy.
- **Counting lines instead of executed instructions** when asked for the number of cycles; loops execute some lines many times and some lines not at all.
- **Assuming the LMC has a 4xx instruction**, or confusing LDA (5) with STA (3).
- **Testing the condition in the wrong place in a sentinel loop**, so the sentinel value (often 0) is processed as if it were real data.

# Exam technique
- **Plan in pseudocode first**, in the margin. Then translate line by line with the patterns; it is much faster than inventing LMC directly.
- **Label everything meaningfully** (`total`, `count`, `loop`, `done`), and write one instruction per line, labels in the first column.
- **Trace your own program** with the example input and with a boundary case before moving on.
- **For "what does this program do" questions**, trace with two or three different inputs, then describe the purpose in words ("outputs the larger of two numbers"), not a list of instructions.
- **For trace tables, change only what changes.** If an instruction does not change the accumulator, copy the old value or leave the cell blank, as the question's table shows.
- **State what BRZ and BRP test exactly** when describing them: "branches if the accumulator is zero or positive".
- **Show the cycle-count arithmetic** (instructions per pass times passes, plus the rest), so a slip still earns method marks.

# Board notes
- **OCR H446 and H046** use the Little Man Computer instruction set in section 1.2.4 (c): "following and writing simple programs". You must know the mnemonics and their effects; the machine code numbers are the standard ones used by the simulators and appear in exam questions on assembling. Addressing modes (immediate, direct, indirect, indexed) are section 1.2.4 (d), the next lesson.
- **AQA 7517** uses its own assembly language (with `LDR`, `STR`, `ADD`, `SUB`, `CMP`, `B`, `BEQ`, `BNE`, `BGT`, `BLT`, `AND`, `ORR`, `EOR`, `MVN`, `LSL`, `LSR`, `HALT` and registers R0 to R12), closer to ARM, and supports immediate operands written with `#`. The ideas transfer directly, but the mnemonics do not: in an OCR exam, use only LMC mnemonics.
- **Edexcel** (9CP0) does not examine LMC programming in the same way.
- **Beyond A level.** Cambridge Part IA and *From Nand to Tetris* (projects 4 and 6) have you write in a small real assembly language and then build the assembler, using exactly the two-pass method with a symbol table described here.

# Connections
- **CPU components and the fetch-decode-execute cycle** (1.1.1): every LMC instruction is one cycle; LDA and ADD use the MAR and MDR in the execute stage; branches overwrite the PC.
- **Translators** (1.2.2): the assembler is one of the three kinds of translator, alongside compilers and interpreters.
- **Addressing modes** (1.2.4 d, next lesson): immediate, direct, indirect and indexed addressing, and how indexed addressing replaces self-modifying code.
- **Programming paradigms** (1.2.4 a and b): assembly language is the lowest level of imperative programming, where selection and iteration become branches.
- **Data representation** (1.4.1): binary, two's complement and the range of values a fixed number of digits can hold.
- **Boolean algebra and bitwise operations** (1.4.3): AND, OR, XOR and shifts, which real instruction sets include and the LMC lacks.

# Summary
- **Assembly language** is low level: mnemonics, one-to-one with machine code, processor specific, translated by an **assembler** (two passes, with a symbol table of labels).
- **Advantages**: efficient, small, direct hardware control. **Disadvantages**: slow to write, hard to read and debug, not portable.
- **The LMC**: 100 mailboxes (00 to 99) holding instructions and data; one accumulator ($-999$ to $999$); a program counter; in and out trays.
- **Instructions**: ADD 1xx, SUB 2xx, STA 3xx, LDA 5xx, BRA 6xx, BRZ 7xx, BRP 8xx (branch if zero **or** positive), INP 901, OUT 902, HLT 000, DAT (data). Opcode 4 is unused. STA, LDA and OUT copy.
- **Selection**: compute a difference, then BRZ (equal) or BRP ($\geq$); for strict tests, branch on the opposite condition.
- **Iteration**: a label at the loop's start, a test, and BRA back; sentinel and count-controlled loops follow standard patterns.
- **Method for writing**: pseudocode, data locations (constants as DAT), translate with patterns, remove unnecessary loads, trace with boundary cases.
- **Cycle counts**: instructions per pass times passes, plus the rest; check against a hand trace.

# Sources
- OCR, A-level Computer Science specification H446, Component 01, section 1.2.4 (c) assembly language, including following and writing simple programs with the Little Man Computer instruction set, and (d) modes of addressing memory.
- P. Higginson, *Little Man Computer* simulator and help page (peterhigginson.co.uk/lmc/help.html), for the instruction codes, the accumulator range ($-999$ to $999$), BRP branching on zero or positive, and the unused opcode 4.
- Physics and Maths Tutor, OCR Computer Science notes, *1.2.4 Types of Programming Language* (Advanced), assembly language and LMC section.
- Craig 'n' Dave, OCR A-level Computer Science videos and free cheat sheet for 1.2.4 (assembly language; Little Man Computer).
- Isaac Computer Science (now Ada Computer Science), topic pages on assembly language and the Little Man Computer.
- N. Nisan and S. Schocken, *From Nand to Tetris*, project 4 (machine language) and project 6 (the assembler), for two-pass assembly with a symbol table.
- S. Madnick, the Little Man Computer model (MIT, 1965).
- Every LMC program in this lesson was assembled and run in a Python LMC simulator following Higginson's rules; the outputs, machine code and cycle counts shown are the ones it produced.

# Retrieval
Q: What is assembly language?
A: A low-level language in which each machine code instruction is written as a mnemonic with an operand; it is processor specific and translated into machine code by an assembler.
Q: Why do assemblers usually make two passes?
A: The first pass builds a symbol table of label addresses; the second uses it to produce machine code, so labels can be used before they are defined.
Q: How many mailboxes does the LMC have, and what are their addresses?
A: 100 mailboxes, addresses 00 to 99, holding both instructions and data.
Q: Give the machine code opcodes for ADD, SUB, STA, LDA, BRA, BRZ and BRP.
A: ADD 1, SUB 2, STA 3, LDA 5, BRA 6, BRZ 7, BRP 8 (each followed by a two-digit address). Opcode 4 is unused.
Q: What are the machine codes for INP, OUT and HLT?
A: INP 901, OUT 902, HLT 000.
Q: When does BRP branch?
A: When the accumulator is zero or positive.
Q: What does DAT do?
A: It is not an instruction: it reserves a mailbox for data, with an optional starting value (0 if none), usually named by a label.
Q: How do you add 1 to a counter in LMC?
A: Store the constant with one DAT 1, then LDA count, ADD one, STA count.
Q: How do you test whether x > y in LMC?
A: Compute y - x and use BRP to branch to the "false" code (y - x >= 0 means not x > y); the "true" code falls through.
Q: Give two advantages and two disadvantages of assembly language compared with high-level languages.
A: Advantages: efficient (fast, small) code and direct control of hardware. Disadvantages: slow to write and hard to debug, and not portable between processors.

# Questions
::: q mcq d1 id=lmc-01 sec=1
Which is a typical modern use of assembly language?
- [ ] Writing a large web application quickly
- [x] Writing time-critical parts of a device driver or code for a small embedded microcontroller
- [ ] Writing database queries
- [ ] Designing a website's layout
- [ ] Writing an expert system's rules
--- explanation
Assembly language gives direct hardware control and very efficient code, which matters for drivers and tiny embedded devices. Large applications, queries, layouts and rule bases are written far more productively in high-level or declarative languages.
:::

::: q mcq d1 id=lmc-02 sec=2
What does "one-to-one correspondence" mean for assembly language?
- [ ] Each program runs on exactly one computer.
- [x] Each assembly language instruction translates into exactly one machine code instruction.
- [ ] Each variable is stored in one register.
- [ ] Each line of high-level code becomes one line of assembly.
- [ ] Each mnemonic has one letter.
--- explanation
An assembler replaces each mnemonic and operand by one machine instruction. A high-level statement usually becomes several instructions, so the fourth option is false; the others are not what the phrase means.
:::

::: q mcq d2 id=lmc-03 sec=2
Why is an assembly language program not portable?
- [ ] Because it must be interpreted.
- [ ] Because it cannot use labels.
- [x] Because it is written for one processor family's instruction set and will not run on a processor with a different one.
- [ ] Because it is always longer than the machine code.
- [ ] Because assemblers are expensive.
--- explanation
Assembly language is processor specific. Assembly is translated by an assembler, not interpreted; it can and does use labels; length and cost have nothing to do with portability.
:::

::: q mcq d2 id=lmc-04 sec=2 kind=detail
What does an assembler's first pass produce?
- [ ] The finished machine code
- [x] A symbol table giving the address of every label
- [ ] An executable file linked with libraries
- [ ] A list of syntax errors only
- [ ] A trace table
--- explanation
The first pass records label addresses; the second pass uses them to generate machine code, which allows forward references such as a branch to a label defined later. Linking is a separate stage; trace tables are a human tool.
:::

::: q mcq d1 id=lmc-05 sec=3 kind=detail
How many mailboxes does the Little Man Computer have?
- [ ] 10
- [ ] 99
- [x] 100, numbered 00 to 99
- [ ] 999
- [ ] 1000
--- explanation
Two-digit addresses give 100 mailboxes, 00 to 99. 99 forgets mailbox 00; 999 and 1000 confuse the three-digit contents with the two-digit addresses.
:::

::: q mcq d2 id=lmc-06 sec=3
Why does every LMC program need `HLT` before its `DAT` lines?
- [ ] DAT lines cannot be assembled without it.
- [x] Otherwise the program counter would reach the data, and the little man would execute the data values as instructions.
- [ ] HLT saves the data to disk.
- [ ] HLT resets the accumulator to zero for the data.
- [ ] HLT is needed to make the labels work.
--- explanation
Memory does not know whether a value is an instruction or data; only the PC decides. HLT (000) stops the cycle before the data is reached. It does not save, reset, or affect labels.
:::

::: q mcq d1 id=lmc-07 sec=4
What is the machine code for `LDA 23`?
- [ ] 323
- [x] 523
- [ ] 123
- [ ] 423
- [ ] 230
--- explanation
LDA has opcode 5, followed by the address 23. 323 is STA 23; 123 is ADD 23; opcode 4 is unused; 230 would be SUB 30.
:::

::: q mcq d2 id=lmc-08 sec=4 kind=detail
The accumulator holds 0. Which of these instructions would change the program counter to their operand?
- [ ] BRA only
- [ ] BRZ only
- [ ] BRA and BRZ only
- [x] BRA, BRZ and BRP
- [ ] BRP only
--- explanation
BRA always branches; BRZ branches because the value is zero; BRP branches on zero **or** positive. Missing BRP is the classic error.
:::

::: q mcq d2 id=lmc-09 sec=4 kind=detail
Which statement is correct?
- [ ] OUT empties the accumulator.
- [ ] STA moves the value from the accumulator to memory, leaving the accumulator at 0.
- [x] STA copies the accumulator into a mailbox, and the accumulator keeps its value.
- [ ] LDA clears the mailbox it loads from.
- [ ] INP adds the input to the accumulator.
--- explanation
STA, LDA and OUT all copy. INP **replaces** the accumulator's contents; it does not add.
:::

::: q mcq d2 id=lmc-10 sec=4 kind=detail
What happens in Peter Higginson's LMC simulator if the instruction 412 is fetched?
- [ ] It loads from mailbox 12.
- [ ] It stores to mailbox 12.
- [x] An error: opcode 4 is not used.
- [ ] It halts normally.
- [ ] It outputs 12.
--- explanation
There is no instruction with opcode 4; the simulator reports an error. Load is 5xx, store is 3xx, halt is 000 and output is 902.
:::

::: q numeric d1 id=lmc-11 sec=5 answer=809 tol=0
In the "larger of two" program, `bbig` is at address 09. What is the machine code for the instruction `BRP bbig`?
--- explanation
BRP has opcode 8 and bbig's address is 09: **809**.
:::

::: q mcq d2 id=lmc-12 sec=5
A program has 9 lines of instructions (addresses 00 to 08) followed by `total DAT 0` and `one DAT 1`. What address does `one` have, and what does mailbox `one` hold when the program is loaded?
- [ ] Address 09, holding 1
- [x] Address 10, holding 1
- [ ] Address 10, holding 0
- [ ] Address 11, holding 1
- [ ] It has no address because DAT is not an instruction.
--- explanation
The instructions take 00 to 08, `total` takes 09 and `one` takes 10, holding its starting value 1. DAT is not executed, but it still takes a mailbox, so it does have an address.
:::

::: q numeric d2 id=lmc-13 sec=6 answer=9 tol=0
How many instructions does the "larger of two" program execute, from the first INP to HLT, for inputs 8 and 13?
--- explanation
INP, STA a, INP, STA b, SUB a, BRP bbig (branches), LDA b, OUT, HLT: **9**. The other path (06 to 08) also uses 9.
:::

::: q mcq d2 id=lmc-14 sec=6
In the "larger of two" program, the inputs are 9 and 9. What is output and why?
- [ ] Nothing, because the program crashes on equal values.
- [ ] 0, because SUB gives 0.
- [x] 9, because SUB gives 0, BRP branches (zero counts) and b, which equals a, is output.
- [ ] 18, because both are added.
- [ ] 9 twice, because both paths run.
--- explanation
$9 - 9 = 0$ and BRP branches on zero, so the program loads and outputs b = 9. Only one path runs; the accumulator value 0 is not output.
:::

::: q mcq d3 id=lmc-15 sec=7
A program must output 1 if x is strictly greater than y, and 0 otherwise. After loading x and y into mailboxes, which is a correct start?
- [ ] `LDA x`, `SUB y`, `BRP yes` (output 1 at yes)
- [x] `LDA y`, `SUB x`, `BRP no` (output 0 at no; output 1 on the fall-through path)
- [ ] `LDA x`, `SUB y`, `BRZ yes`
- [ ] `LDA y`, `SUB x`, `BRP yes`
- [ ] `LDA x`, `ADD y`, `BRP yes`
--- explanation
$y - x \geq 0$ means $y \geq x$, which is exactly "not x > y", so branching to the 0 output there is correct, and the fall-through is x > y. The first option also outputs 1 when x = y; BRZ tests equality; the fourth branches to "yes" when y ≥ x, the wrong way round; adding does not compare.
:::

::: q mcq d2 id=lmc-16 sec=7
In an LMC `if ... else`, why is a `BRA` usually needed at the end of the else code?
- [x] To jump over the then code, so the program does not fall through and execute both parts.
- [ ] To make the comparison.
- [ ] To store the result.
- [ ] To halt the program.
- [ ] To return to the start of the program.
--- explanation
Instructions run in sequence unless a branch intervenes, so without the BRA the else code would run straight into the then code. The comparison is done by SUB and BRZ or BRP before it.
:::

::: q numeric d2 id=lmc-17 sec=8 answer=37 tol=0
The count-up program in the lesson (inputs n, outputs 1 to n) uses $7n + 2$ instructions. How many does it execute for $n = 5$?
--- explanation
$7 \times 5 + 2 =$ **37**. (Simulated: output 1, 2, 3, 4, 5 in 37 cycles.)
:::

::: q mcq d2 id=lmc-18 sec=8
What happens if 0 is input to the count-up program?
- [ ] It outputs nothing and halts.
- [ ] It outputs 0 and halts.
- [x] The counter starts at 1 and never equals 0, so the loop does not stop until the accumulator goes beyond its range.
- [ ] It outputs 1 and halts.
- [ ] The assembler rejects it.
--- explanation
The test `SUB n`, `BRZ done` only succeeds when i equals n, and i is 1, 2, 3, ... so it never equals 0. Input values are not checked by the assembler, which only translates the code.
:::

::: q numeric d3 id=lmc-19 sec=8 answer=52 tol=0
The division program uses $12 + 8q$ cycles, where $q$ is the quotient. How many cycles does it use for inputs 23 and 4?
--- explanation
$23 \div 4$ has quotient 5 (remainder 3), so $12 + 8 \times 5 =$ **52** cycles. Simulated: output 5 then 3, in 52 cycles.
:::

::: q mcq d2 id=lmc-20 sec=9
Why must a constant such as 1 be stored with `DAT` in the LMC rather than written in the instruction?
- [ ] Because the LMC cannot store numbers below 10.
- [x] Because the LMC uses only direct addressing: every operand is an address, so `ADD 1` would add the contents of mailbox 1.
- [ ] Because DAT values are faster to add.
- [ ] Because instructions cannot contain digits.
- [ ] Because constants must be input.
--- explanation
There is no immediate addressing in the LMC. The operand of ADD is always a mailbox address, so the constant must be in a mailbox. The other reasons are false.
:::

::: q numeric d2 id=lmc-21 sec=9 answer=39 tol=0
The lesson's three-number total program is run with inputs 4, 10 and 25. What does it output?
--- explanation
$4 + 10 + 25 =$ **39**, in 9 cycles.
:::

::: q mcq d3 id=lmc-22 sec=10
In the self-modifying list program, mailbox `instr` (address 04) initially holds 517. Why does the program add 1 to it each pass?
- [ ] To count how many times the loop runs.
- [x] So that it becomes LDA 18, LDA 19, and so on, loading the next element of the list on each pass.
- [ ] To add 1 to every element of the list.
- [ ] To move the program to a new address.
- [ ] To make the program halt.
--- explanation
The instruction is changed as data: 517 to 518 changes the address part, so the same instruction reads the next mailbox. The counter is the separate `count` location, and the list values themselves are never changed.
:::

::: q mcq d2 id=lmc-23 sec=10 kind=detail
Which addressing mode does every LMC instruction with an operand use?
- [ ] Immediate
- [x] Direct
- [ ] Indirect
- [ ] Indexed
- [ ] Relative
--- explanation
In the LMC the operand is always the address of the data. Immediate (operand is the value), indirect (operand is the address of the address) and indexed (operand plus index register) do not exist in the LMC, which is why self-modifying code is needed for lists.
:::

::: q mcq d2 id=lmc-24 sec=11
An exam question gives an LMC program and asks what it does. What is the best method?
- [ ] Describe each instruction in turn.
- [x] Trace it with two or three inputs, including a boundary case, then state its purpose in words.
- [ ] Count the lines.
- [ ] Rewrite it in machine code.
- [ ] Guess from the labels.
--- explanation
A description of purpose ("outputs the larger of two numbers") is what earns the mark, and tracing with several inputs reveals it reliably. Line-by-line narration does not state the purpose, and labels can mislead.
:::

::: q written d2 id=lmc-25 sec=2 marks=4
Compare assembly language with high-level languages, giving two advantages and two disadvantages of assembly language.
--- markscheme
- B1 Advantage: produces efficient code (faster or smaller), because the programmer controls every instruction.
- B1 Advantage: gives direct control of the hardware, such as registers and specific memory locations (suited to drivers and embedded systems).
- B1 Disadvantage: slower to write, harder to read, debug and maintain, as each instruction does very little.
- B1 Disadvantage: processor specific, so not portable to a different processor family.
- (Also accept: no built-in data structures or library functions; more error-prone.)
--- model
Assembly language can produce very efficient code, because each mnemonic corresponds to exactly one machine instruction chosen by the programmer, so programs can be smaller and faster than compiled high-level code. It also gives direct access to the processor's registers and to specific memory addresses, which is needed for device drivers and embedded systems. However, it takes much longer to write, because each instruction does very little, and the resulting programs are hard to read, debug and maintain. It is also specific to one processor family, so the program must be rewritten to run on a different processor, whereas a high-level program can simply be recompiled.
--- explanation
Each sentence carries one point and its reason, which is what "compare" questions reward.
:::

::: q written d2 id=lmc-26 sec=6 marks=4
Trace this program with inputs 7 then 3, and state what it outputs. Then describe its purpose.
```text
        INP
        STA x
        INP
        STA y
        LDA x
        SUB y
        OUT
        HLT
x       DAT
y       DAT
```
--- markscheme
- B1 After the first INP and STA, x = 7.
- B1 After the second INP and STA, y = 3.
- B1 LDA x, SUB y leaves 4 in the accumulator; output 4.
- B1 Purpose: inputs two numbers and outputs the first minus the second.
--- model
| Instruction | ACC | x | y | Output |
|---|---|---|---|---|
| INP | 7 | 0 | 0 | |
| STA x | 7 | 7 | 0 | |
| INP | 3 | 7 | 0 | |
| STA y | 3 | 7 | 3 | |
| LDA x | 7 | 7 | 3 | |
| SUB y | 4 | 7 | 3 | |
| OUT | 4 | 7 | 3 | 4 |
| HLT | 4 | 7 | 3 | 4 |

The program outputs **4**. Its purpose is to input two numbers and output the difference: the first number minus the second.
--- explanation
The purpose must be stated in words, not as a list of instructions. Note that STA y is not strictly necessary for the calculation, but it is part of the given program.
:::

::: q written d3 id=lmc-27 sec=9 marks=6
Write an LMC program that inputs numbers until a 0 is input, and then outputs how many non-zero numbers were input. Use labels and DAT where needed.
--- markscheme
- B1 A loop starting with INP, labelled.
- B1 BRZ immediately after INP, branching out of the loop when 0 is input.
- B1 A counter incremented each pass: LDA count, ADD one, STA count.
- B1 BRA back to the start of the loop.
- B1 After the loop: LDA count, OUT, HLT.
- B1 DAT declarations after HLT: count DAT 0 and one DAT 1.
--- model
```text
loop    INP
        BRZ done
        LDA count
        ADD one
        STA count
        BRA loop
done    LDA count
        OUT
        HLT
count   DAT 0
one     DAT 1
```
With inputs 5, 8, 2, 0 the program outputs 3.
--- explanation
The sentinel test comes straight after INP so that 0 is never counted. The input value itself is not needed after the test, so it is safe for LDA count to overwrite it.
:::

::: q written d3 id=lmc-28 sec=7 marks=5
A student writes this program to output the smaller of two numbers. Identify the error, explain its effect using the inputs 6 and 4, and give a corrected version.
```text
        INP
        STA a
        INP
        STA b
        SUB a
        BRZ asmall
        LDA b
        OUT
        HLT
asmall  LDA a
        OUT
        HLT
a       DAT
b       DAT
```
--- markscheme
- B1 The error is BRZ: it tests whether b - a is zero (equality), not whether a is smaller.
- B1 With 6 and 4: b - a = 4 - 6 = -2, no branch, outputs b = 4 (correct here by chance).
- B1 With inputs 4 and 6: b - a = 2, BRZ does not branch, outputs b = 6, which is wrong (any case with a smaller shows the error).
- B1 Correction: replace BRZ asmall with BRP asmall (b - a >= 0 means a <= b, so a is the smaller or equal).
- B1 Correct handling of equal values explained (either value can be output).
--- model
The error is the use of `BRZ`, which only tests whether $b - a = 0$, that is whether the inputs are equal. With 6 then 4, $b - a = -2$, BRZ does not branch and the program outputs b = 4, which happens to be correct. But with 4 then 6, $b - a = 2$, BRZ again does not branch and the program outputs 6, the larger number. The fix is to replace `BRZ asmall` with `BRP asmall`: then whenever $b - a \geq 0$, that is $a \leq b$, the program outputs a, and otherwise b. When the inputs are equal, BRP branches and outputs a, which equals b, so the output is still correct.
--- explanation
Testing with only the given inputs would hide the bug: always try the inputs the other way round, and an equal pair.
:::
