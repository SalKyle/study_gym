---
id: ocs.1-2-software-and-software-develo.addressing-modes
title: Addressing modes
version: 1
updated: 2026-12-29
minutes: 100
---
# Objectives
- State what an addressing mode is, and explain how the mode tells the processor to interpret the operand of an instruction.
- Define and apply the four modes in the OCR H446 specification: **immediate**, **direct**, **indirect** and **indexed** addressing.
- Work out the **effective address** and the value used by an instruction in each mode, given a table of memory contents and the index register.
- Count the memory accesses each mode needs, and use this to compare their speed.
- Explain why each mode exists: constants, simple variables, pointers and larger address ranges, and arrays.
- Calculate how many locations can be reached from an operand field of a given width, directly and indirectly.
- Relate addressing modes to the Little Man Computer (which uses direct addressing only) and to real processors.
- Answer OCR exam questions on addressing modes with precise, mark-earning language.

# Prerequisites
- The fetch-decode-execute cycle and the registers PC, MAR, MDR, CIR and ACC (lesson: CPU components and the fetch-decode-execute cycle).
- Assembly language and the Little Man Computer, including labels, `DAT`, loops and trace tables (lesson: Assembly language and the Little Man Computer).
- Binary place value, in particular that $n$ bits can represent $2^n$ different values.

# Why addressing modes matter
Every machine code instruction has two parts: an **opcode** that says what to do, and an **operand** that says what to do it to. In the Little Man Computer, `ADD 17` means "add the value stored in mailbox 17 to the accumulator". But that is not the only sensible meaning of "ADD 17". It could mean "add the number 17 itself". It could mean "look in mailbox 17, find another address written there, and add the value stored at *that* address". It could mean "add the value stored 17 places after the address held in a special register". Each of these is a different **addressing mode**, and each one exists because programs need it.

Think about the high-level code you already write. A statement such as `total = total + 1` needs a **constant**, the number 1. A statement such as `total = total + mark` needs the value of a **variable** stored at a fixed memory location. A statement such as `total = total + marks[i]` needs an **array element**, whose location changes as `i` changes. A linked list or any object reference needs a **pointer**: a variable whose value is itself an address. A compiler has to turn all of these into machine code, and addressing modes are the tools it uses. Immediate addressing gives constants, direct addressing gives simple variables, indexed addressing gives arrays, and indirect addressing gives pointers.

Addressing modes are also where the hardware meets efficiency. Some modes need no extra memory access, some need one, and some need two. Because memory is far slower than registers, the choice of mode changes how fast a program runs. This is part of the reason why the same algorithm compiled for two different processors can run at different speeds, and why processor designers argue about which modes to include (you will meet this argument again in CISC versus RISC).

The OCR A-level Computer Science specification (H446), section 1.2.4, *Types of programming language*, lists "modes of addressing memory (immediate, direct, indirect and indexed)" straight after assembly language and the Little Man Computer, and the specification asks you to "understand and apply" them. "Apply" is the key word: exam questions give you a short table of memory contents, an instruction and sometimes the value in the index register, and ask what value would be loaded in each mode. These are reliable marks if you follow a clear method, and this lesson gives you one.

Pause and predict: suppose memory location 20 contains the number 35, and memory location 35 contains the number 14. An instruction says "load 20". Before reading on, write down every value that the accumulator could sensibly end up holding, depending on how "20" is interpreted.

# Instructions, operands and the effective address
A machine code instruction is a pattern of bits divided into **fields**. In a simple design the fields are the opcode and one operand. In most real designs the opcode field also contains a few bits that say which addressing mode to use, so the full picture is:

| Field | Purpose |
|---|---|
| Opcode | The operation: load, add, store, branch, and so on. |
| Mode bits (often counted as part of the opcode) | How to interpret the operand. |
| Operand | A number: a value, or an address, depending on the mode. |

Suppose a processor uses 16-bit instructions: 4 bits of opcode, 2 bits of mode and 10 bits of operand. Two mode bits allow $2^2 = 4$ modes, exactly the four in the specification. The control unit decodes the opcode and the mode bits while the instruction is in the current instruction register (CIR), and the mode decides what the control unit does next with the operand.

The central idea is the **effective address**: the address of the memory location that actually holds the data the instruction uses. Each mode is a rule for working out the effective address from the operand.

- **Immediate**: there is no effective address. The operand *is* the data.
- **Direct**: the effective address is the operand.
- **Indirect**: the effective address is the value stored at the address given by the operand.
- **Indexed**: the effective address is the operand plus the contents of the **index register**.

Once the effective address is known, the processor reads the data from it (for a load or an add) or writes to it (for a store), using the memory address register (MAR) and the memory data register (MDR) exactly as in the fetch-decode-execute cycle.

It helps to keep three questions separate every time you meet an instruction:

1. **What number is written in the operand?** This is just what the instruction says, for example 20.
2. **What is the effective address?** Apply the mode's rule.
3. **What value is used?** Read the effective address, unless the mode is immediate.

Most mistakes in this topic come from merging steps 2 and 3, for example by giving the effective address when the question asked for the value loaded.

## A notation for this lesson
OCR does not fix a symbol for each mode, and exam questions describe the mode in words ("using indirect addressing") or define a notation in the question. To keep examples short this lesson uses a common textbook notation:

| Written | Mode | Meaning of `LDA 20` in that mode |
|---|---|---|
| `LDA #20` | Immediate | Load the number 20. |
| `LDA 20` | Direct | Load the value stored at address 20. |
| `LDA (20)` | Indirect | Load the value stored at the address that is stored at address 20. |
| `LDA 20,X` | Indexed | Load the value stored at address 20 + IX, where IX is the index register. |

The mnemonics follow the Little Man Computer (`LDA`, `ADD`, `SUB`, `STA`, `BRA`, `BRZ`, `BRP`, `OUT`, `HLT`), with two extra instructions for the index register: `LDX` loads the index register and `INX` adds 1 to it. Call this the **lesson machine**. It is the LMC with addressing modes added, and every program in this lesson was run on a simulator of it.

::: viz svg | How each mode turns the operand 20 into the value that is used, with memory holding 35 at address 20, 61 at address 22 and 14 at address 35, and the index register holding 2. Follow each arrow: immediate stops at the instruction itself, direct makes one trip to memory, indirect makes two, and indexed adds the index register before its one trip.
<svg viewBox="0 0 660 360" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif" font-size="13">
<rect x="470" y="20" width="170" height="320" rx="10" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="555" y="42" fill="currentColor" text-anchor="middle" font-weight="700">Main memory</text>
<text x="490" y="68" fill="currentColor" font-size="12">address | contents</text>
<rect x="485" y="80" width="140" height="30" rx="4" fill="none" stroke="currentColor"/><text x="500" y="100" fill="currentColor" font-family="ui-monospace, monospace">20  |  35</text>
<rect x="485" y="118" width="140" height="30" rx="4" fill="none" stroke="currentColor"/><text x="500" y="138" fill="currentColor" font-family="ui-monospace, monospace">21  |   8</text>
<rect x="485" y="156" width="140" height="30" rx="4" fill="none" stroke="currentColor"/><text x="500" y="176" fill="currentColor" font-family="ui-monospace, monospace">22  |  61</text>
<text x="500" y="210" fill="currentColor" font-family="ui-monospace, monospace">...</text>
<rect x="485" y="226" width="140" height="30" rx="4" fill="none" stroke="currentColor"/><text x="500" y="246" fill="currentColor" font-family="ui-monospace, monospace">35  |  14</text>
<text x="20" y="40" fill="currentColor" font-weight="700">Instruction</text>
<text x="20" y="80" fill="currentColor" font-family="ui-monospace, monospace">LDA #20</text>
<text x="130" y="80" fill="currentColor">immediate: value used = 20 (no memory trip)</text>
<text x="20" y="128" fill="currentColor" font-family="ui-monospace, monospace">LDA 20</text>
<text x="130" y="128" fill="currentColor">direct: EA = 20, value 35</text>
<line x1="330" y1="124" x2="480" y2="96" stroke="currentColor" stroke-width="2"/>
<polygon points="480,96 470,94 473,103" fill="currentColor"/>
<text x="20" y="196" fill="currentColor" font-family="ui-monospace, monospace">LDA (20)</text>
<text x="130" y="196" fill="currentColor">indirect: 20 holds 35,</text>
<text x="130" y="214" fill="currentColor">EA = 35, value 14</text>
<line x1="300" y1="192" x2="480" y2="104" stroke="currentColor" stroke-width="2" stroke-dasharray="6 4"/>
<path d="M 630 96 C 655 140, 655 210, 630 240" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="6 4"/>
<polygon points="630,240 640,232 634,228" fill="currentColor"/>
<text x="20" y="290" fill="currentColor" font-family="ui-monospace, monospace">LDA 20,X</text>
<text x="130" y="290" fill="currentColor">indexed: IX = 2, EA = 20 + 2 = 22,</text>
<text x="130" y="308" fill="currentColor">value 61</text>
<line x1="380" y1="290" x2="480" y2="174" stroke="currentColor" stroke-width="2"/>
<polygon points="480,174 470,176 476,184" fill="currentColor"/>
</svg>
:::

# Immediate addressing
In **immediate addressing** the operand is the actual value to be used. Nothing is looked up in memory: the data arrives inside the instruction itself, as part of the fetch.

`LDA #20` puts 20 into the accumulator. `ADD #1` adds 1 to the accumulator. `SUB #4` subtracts 4.

The word "immediate" describes exactly what happens: the value is available immediately once the instruction has been fetched into the CIR. The control unit routes the operand field straight to the ALU or the accumulator.

**Why it exists.** Programs are full of constants: adding 1 to a counter, comparing with 0, setting a total to 0 at the start, subtracting the size of a step. Without immediate addressing, every constant must be stored somewhere in memory and loaded by address. The Little Man Computer has no immediate mode, which is why LMC programs need lines such as `one DAT 1` and then `ADD one`.

**Advantages.**
- It is the **fastest** mode: after the instruction is fetched, **no further memory access** is needed to get the data.
- It saves memory, because the constant does not need its own storage location.
- It is simple and makes code clearer: `ADD #1` says what it means.

**Disadvantages.**
- The value is **fixed when the program is written** (or assembled). It cannot change while the program runs, so immediate addressing is only for constants.
- The value is **limited by the size of the operand field**. With a 10-bit operand the largest unsigned value is $2^{10} - 1 = 1023$; if the field holds a two's complement number, the range is $-512$ to $511$. A larger constant must be stored in memory and loaded another way.

**Immediate addressing cannot be used with a store.** `STA #20` makes no sense: a store needs an address to write to, and in immediate mode there is no address. Similarly, a branch target is an address, so branches do not use immediate data.

Pause and predict: an instruction `ADD #1` is used inside a loop that runs 1,000 times. Compared with `ADD one`, where `one` is a location holding 1, how many memory reads does immediate addressing save, not counting the instruction fetches?

The answer is 1,000: each `ADD one` needs one read of location `one`, while each `ADD #1` needs none. Small savings like this, inside loops, are where most of a program's time goes.

# Direct addressing
In **direct addressing** the operand is the **address** of the memory location that holds the data. The effective address is simply the operand.

`LDA 20` loads the value stored at address 20. If address 20 holds 35, the accumulator becomes 35. `STA 20` writes the accumulator into address 20.

This is the mode used by every Little Man Computer instruction. When you write `ADD total` in the LMC, the assembler replaces `total` with its address, for example 14, and the instruction `114` adds the contents of mailbox 14.

In register transfer terms, a direct load executes like this after the fetch:

1. The address part of the instruction in the CIR is copied to the MAR.
2. The value at that address is read along the data bus into the MDR.
3. The value is copied from the MDR to the ACC.

**Why it exists.** Simple variables, such as `total`, `count` and `highest`, sit at fixed addresses chosen when the program is assembled or loaded. Direct addressing is the natural way to read and write them.

**Advantages.**
- **Simple**: the address is in the instruction, so no calculation is needed.
- **One memory access** for the data, so it is fast (though slower than immediate).
- The *value* at the address can change while the program runs, so it works for variables, not just constants.

**Disadvantages.**
- The **range of addresses is limited by the operand field**. A 10-bit operand can name only $2^{10} = 1024$ locations (addresses 0 to 1023). On a machine with 65,536 locations, most of memory is out of reach.
- The address is fixed in the instruction. To step through an array you would have to change the instruction itself (self-modifying code), which is error-prone, and impossible if the code is stored in read-only memory.
- Code that uses fixed addresses is harder to relocate: if the program is loaded somewhere else in memory, every address must be adjusted (a job for the loader, as the lesson on linkers and loaders explains).

# Indirect addressing
In **indirect addressing** the operand is the address of a memory location that holds **the address of the data**. The processor has to look up memory twice: once to find the address, and once more to find the data.

`LDA (20)`: look in address 20. Suppose it holds 35. Then 35 is the effective address: look in address 35. Suppose it holds 14. The accumulator becomes 14.

The location at address 20 is acting as a **pointer**: its contents are not a mark or a total, but the address of something else. Indirect addressing is how a processor follows a pointer.

The register transfers for `LDA (20)` after the fetch:

1. The operand (20) is copied from the CIR to the MAR.
2. Memory is read: the contents of address 20 (that is, 35) arrive in the MDR.
3. The contents of the MDR (35) are copied to the MAR. This is now the effective address.
4. Memory is read again: the contents of address 35 (that is, 14) arrive in the MDR.
5. The contents of the MDR (14) are copied to the ACC.

So indirect addressing needs **two memory accesses** for the data, compared with one for direct and none for immediate. It is the slowest of the four.

**Why it exists.** There are two quite different reasons, and an exam answer is stronger if it gives both.

The first reason is **range**. Look again at the 16-bit instruction with a 10-bit operand. Directly, it can name only 1,024 addresses. But a memory location holds a full 16-bit word, so the address stored *in* memory can be any of $2^{16} = 65{,}536$ addresses. Indirect addressing lets a short operand reach the whole of memory: the operand only has to point to a location in the first 1,024 addresses, and that location can hold any address at all.

The second reason is **pointers that change while the program runs**. With direct addressing, the address is frozen into the instruction. With indirect addressing, the address lives in a memory location, which the program can update. A single instruction `LDA (p)` reads a different location each time `p` changes. This is how a linked list is traversed (each node holds the address of the next), how a function can be passed the address of an array or an object (pass by reference), how dynamic data structures created at run time are reached, and how jump tables and operating system vectors work (an interrupt vector table is a list of addresses of interrupt service routines, and the processor jumps indirectly through it).

**A note on register indirect addressing.** Many real processors, and some revision guides, describe a version in which the operand names a **register** that holds the address of the data, rather than a memory location. For example, ARM's `LDR R0, [R1]` loads the value at the address held in R1. This saves one memory access, because the pointer is in a fast register. The idea is the same: the operand leads to an address, not to the data. In an OCR answer, the safe definition is "the operand gives the address of a location which holds the address of the data", and you can mention that the location may be a register.

**Advantages.**
- Can reach a **much larger range of addresses** than the operand field alone allows.
- The address can be **changed at run time**, so it supports pointers, linked structures and passing data by reference.

**Disadvantages.**
- **Slower**: two memory accesses for the data (one if the pointer is in a register).
- Programs are harder to follow, and a pointer that holds the wrong address makes the program read or overwrite the wrong data, a classic source of hard-to-find bugs.

::: viz steps | One memory table, four readings of LDA 20, with the index register holding 2. Step through and, before each reveal, say the effective address and the value aloud. Notice that indirect and indexed both end up somewhere other than address 20, but for completely different reasons: one follows a stored address, the other adds a register.
**The memory and registers.** Addresses 20, 21, 22 and 35 hold 35, 8, 61 and 14. Address 8 holds 3 and address 61 holds 40. The index register IX holds 2. The instruction is `LDA` with operand 20.

| Address | 8 | 20 | 21 | 22 | 35 | 61 |
|---|---|---|---|---|---|---|
| Contents | 3 | 35 | 8 | 61 | 14 | 40 |
--- step
**Immediate, `LDA #20`.** The operand is the value. There is no effective address and no memory access for the data. **ACC = 20.**
--- step
**Direct, `LDA 20`.** The operand is the effective address. Read address 20: it holds 35. One memory access. **ACC = 35.**
--- step
**Indirect, `LDA (20)`.** Read address 20: it holds 35, which is an address. The effective address is **35**. Read address 35: it holds 14. Two memory accesses. **ACC = 14.**
--- step
**Indexed, `LDA 20,X`.** The effective address is $20 + \text{IX} = 20 + 2 = $ **22**. Read address 22: it holds 61. One memory access, plus an addition. **ACC = 61.**
--- step
**The trap.** Two distractors sit in the table on purpose. Address 21 holds 8 and address 8 holds 3. Someone who adds the index register *after* the indirection, or who adds 1 instead of IX, lands on these. Always apply the rule for the mode exactly: indirect means "the contents of the operand's address is the address"; indexed means "operand plus IX is the address".
:::

# Indexed addressing
In **indexed addressing** the effective address is found by **adding the operand to the contents of the index register** (IR or IX). The operand is usually the **base address** of an array, and the index register holds how far along the array to go.

$$\text{effective address} = \text{operand} + \text{contents of the index register}$$

`LDA 80,X` with IX = 0 loads the value at address 80. With IX = 3 it loads the value at address 83. The *same instruction*, executed again after the index register has been incremented, reads the next element.

The **index register** is a special-purpose register inside the processor. Programs set it with an instruction (`LDX #0` in the lesson machine) and change it, typically by adding 1 each time round a loop (`INX`). Because it is a register, reading it costs no memory access; the ALU adds it to the operand during the execute stage. So indexed addressing needs **one memory access** for the data, like direct addressing, plus an addition.

**Why it exists.** Arrays. An array is stored in **contiguous** (consecutive) memory locations, so element $i$ of an array starting at address $b$ is at address $b + i$ (when each element fills one location). A loop that processes an array needs to read $b + 0$, then $b + 1$, then $b + 2$ and so on. Indexed addressing does this with one fixed instruction and a changing register, which is exactly what `for i = 0 to n - 1` compiles into.

If each element occupies more than one location, for example 4 bytes on a byte-addressed machine, then element $i$ is at $b + 4i$. Some processors scale the index automatically; otherwise the program adds 4 to the index register each time round the loop.

Here is the lesson machine summing the four-element array at addresses 80 to 83, which holds 4, 9, 2 and 7.

```text
      LDX #0        ; index register = 0 (immediate)
      LDA #4        ; number of elements (immediate)
      STA count     ; (direct)
loop  LDA total     ; (direct)
      ADD 80,X      ; add element at 80 + IX (indexed)
      STA total
      INX           ; next element
      LDA count
      SUB #1        ; one fewer element to go (immediate)
      STA count
      BRZ done
      BRA loop
done  LDA total
      OUT           ; outputs 22
      HLT
total DAT 0
count DAT 0
```

The program outputs **22**, which is $4 + 9 + 2 + 7$, and it executes **41** instructions: 3 to set up, 9 on each of the first three passes of the loop (8 instructions then `BRA loop`), 8 on the last pass (it leaves at `BRZ done`), and 3 to finish. Notice that one program uses three modes: immediate for the constants 0, 4 and 1, direct for the variables `total` and `count`, and indexed for the array.

**Advantages.**
- Ideal for **arrays and other contiguous data**: one instruction reaches every element as the index changes.
- **No self-modifying code** is needed, so the program can be stored in read-only memory and is easier to debug.
- Only **one memory access** for the data, because the index is held in a register.

**Disadvantages.**
- Needs an **extra register** and an addition for every access (a small cost, done by the ALU or address hardware).
- The program must manage the index register correctly: an index that runs past the end of the array reads or overwrites whatever is stored next, with no warning. (High-level languages such as Python check array bounds for you; machine code does not.)

::: viz steps | A trace of the indexed array sum, with the array 4, 9, 2, 7 at addresses 80 to 83. Step through one pass of the loop at a time. Watch the effective address of ADD 80,X move from 80 to 83 while the instruction itself never changes: only the index register does.
**Before the loop.** `LDX #0` sets IX = 0. `LDA #4` and `STA count` set count = 4. total = 0.
--- step
**Pass 1.** `ADD 80,X`: effective address $80 + 0 = 80$, value 4. total = 0 + 4 = **4**. `INX`: IX = 1. count becomes 3, not zero, so `BRA loop`.
--- step
**Pass 2.** Effective address $80 + 1 = 81$, value 9. total = 4 + 9 = **13**. IX = 2. count = 2.
--- step
**Pass 3.** Effective address $80 + 2 = 82$, value 2. total = 13 + 2 = **15**. IX = 3. count = 1.
--- step
**Pass 4.** Effective address $80 + 3 = 83$, value 7. total = 15 + 7 = **22**. IX = 4. count = 0, so `BRZ done` branches.
--- step
**Finish.** `LDA total`, `OUT` outputs **22**, `HLT`. In all, 41 instructions were executed. The instruction `ADD 80,X` was fetched four times and was the same bit pattern every time.
:::

# Comparing the four modes
The hardest idea in this topic is keeping the four rules apart under exam pressure, especially indirect against indexed, because both send the processor somewhere other than the operand's own address. Here are three different ways to hold them in your head.

## Way 1: as a formula
Write $M[a]$ for "the contents of memory location $a$", $n$ for the operand and $X$ for the index register. Then the value used is:

| Mode | Effective address | Value used | Memory accesses for the data |
|---|---|---|---|
| Immediate | none | $n$ | 0 |
| Direct | $n$ | $M[n]$ | 1 |
| Indirect | $M[n]$ | $M[M[n]]$ | 2 |
| Indexed | $n + X$ | $M[n + X]$ | 1 |

Each step to the right in the "value used" column wraps one more $M[\ ]$ around the operand. Immediate has none, direct has one, indirect has two. Indexed has one $M[\ ]$, but changes what is inside it.

## Way 2: as an everyday analogy
Imagine a set of numbered lockers, and an instruction that says "17".

- **Immediate**: "The answer is 17." You do not go to any locker.
- **Direct**: "The answer is in locker 17." You open locker 17 and read it.
- **Indirect**: "Locker 17 holds a note telling you which locker the answer is in." You open locker 17, read the note (say, "locker 52"), then open locker 52. This is a treasure hunt with one clue.
- **Indexed**: "The answer is in locker 17 plus the number on your hand." Your hand says 3, so you open locker 20. Next time your hand says 4, and the same instruction sends you to locker 21.

## Way 3: by what each mode is for
| Mode | High-level code it implements | Example |
|---|---|---|
| Immediate | A constant | `count = count + 1` |
| Direct | A simple variable at a fixed address | `total = total + mark` |
| Indirect | A pointer or a reference | following `node.next` in a linked list |
| Indexed | An array element | `total = total + marks[i]` |

If you can say *why* a mode exists, you can usually reconstruct *how* it works.

## Speed and flexibility trade off
Ordering by speed (fewest memory accesses for the data first): immediate, then direct and indexed together, then indirect. Ordering by flexibility tends to run the other way. Immediate is fixed when the program is written; direct can read a changing value but at a fixed place; indexed can move through a range of places; indirect can go anywhere in memory and the place itself can be computed at run time. This trade-off, speed against flexibility, is the shape of most "compare" answers.

## How far can each mode reach?
The width of the operand field limits immediate and direct addressing; indirect and indexed addressing escape the limit, because the address they finally use is built from a full memory word or a full register.

::: viz plot x=0:16 y=0:70000 | The rising curve is 2^n, the number of locations direct addressing can reach with an n-bit operand. The flat line is 2^w, what indirect addressing can reach when memory words (and so stored addresses) are w bits wide. Set w = 16 and read off n = 10: direct reaches 1,024 locations but indirect reaches 65,536. Then find the n where the curve meets the line: direct only catches up when the operand is as wide as a whole word.
y = 2^x
y = 2^w
param w = 16 [8, 16]
:::

For the 16-bit instruction with a 10-bit operand:

- **Immediate**: values 0 to 1023 unsigned (or $-512$ to $511$ in two's complement).
- **Direct**: addresses 0 to 1023, so $2^{10} = 1024$ locations.
- **Indirect**: the pointer must be in the first 1,024 locations, but the address stored there is a 16-bit word, so any of $2^{16} = 65{,}536$ locations can be reached.
- **Indexed**: the operand (0 to 1023) is added to a 16-bit index register, so the effective address can also be anywhere in a 65,536-location memory.

# Addressing modes in the LMC and in real processors
## The Little Man Computer uses direct addressing only
Every LMC instruction with an operand (`ADD`, `SUB`, `STA`, `LDA`, `BRA`, `BRZ`, `BRP`) treats the two-digit operand as a mailbox address. That is direct addressing. The LMC has no immediate mode, no indirect mode and no index register. This has two consequences you have already met.

**Constants must be stored.** To add 1, an LMC program needs `one DAT 1` and `ADD one`. Each use costs a memory read that immediate addressing would avoid.

**Arrays need self-modifying code.** To sum a list in the LMC, the program must change its own `ADD` instruction so that it points one mailbox further on each time round the loop. This works because LMC instructions are just numbers in mailboxes: `ADD 17` is stored as 117, and adding 1 to it gives 118, which is `ADD 18`.

```text
loop  LDA total
inst  ADD arr       ; this instruction is rewritten on each pass
      STA total
      LDA inst      ; load the instruction itself as a number
      ADD one
      STA inst      ; now it adds the next mailbox
      LDA count
      SUB one
      STA count
      BRZ done
      BRA loop
done  LDA total
      OUT
      HLT
total DAT 0
count DAT 4
one   DAT 1
arr   DAT 4
      DAT 9
      DAT 2
      DAT 7
```

Assembled, `arr` is mailbox 17, so the instruction at `inst` (mailbox 01) starts as **117**. The program outputs **22** after executing **46** instructions, and when it halts mailbox 01 holds **121**, an `ADD 21` that no longer points into the array at all. Run it a second time without reloading and it gives a wrong answer. Compare the lesson machine's indexed version: 41 instructions, no constants in memory for the step of 1, and a program that never changes. That comparison is the clearest possible answer to "why do processors provide indexed addressing?"

## Real processors
Real instruction sets provide all four ideas, often in richer forms.

- **x86** (most PCs) has immediate operands (`mov eax, 5`), direct memory operands (`mov eax, [1000h]`), register indirect operands (`mov eax, [ebx]`) and a very general indexed form, `mov eax, [ebx + esi*4 + 8]`, which adds a base register, an index register scaled by 1, 2, 4 or 8, and a constant. That one form handles arrays of 4-byte integers directly.
- **ARM** (most phones), a RISC design, has immediate operands written with `#` (`ADD R0, R0, #1`), register indirect (`LDR R0, [R1]`), and base plus offset or base plus index (`LDR R0, [R1, #4]`, `LDR R0, [R1, R2]`). It has no memory-indirect mode: following a pointer stored in memory takes two load instructions.

Many processors also offer **relative addressing**, in which the effective address is the operand added to the program counter. Branches use it so that a program works wherever it is loaded in memory (position-independent code). Relative addressing is not in the OCR specification, but it is worth recognising, because it is indexed addressing with the PC playing the part of the index register.

The debate about how many modes to provide is part of the CISC and RISC story. CISC processors offer many modes, so one instruction can do a lot of address arithmetic; RISC processors offer few, so every instruction is simple and fast, and the compiler builds complex addressing from several simple instructions.

Pause and predict: an operating system loads the same program at address 5000 one day and at address 9000 the next. Which mode makes the program's branches work without changing a single instruction: direct or relative? Why?

Relative: a branch "back 6 instructions" means the same thing wherever the program sits, whereas "branch to address 5012" is only right for the first load.

## Links to the fetch-decode-execute cycle
Addressing modes live in the **decode** and **execute** stages. Fetch is identical for every instruction: PC to MAR, memory to MDR, MDR to CIR, PC incremented. During decode, the control unit reads the opcode and the mode bits. During execute, the mode decides how many further memory cycles happen: none for immediate, one for direct and indexed, two for indirect. So a question that asks "explain why indirect addressing is slower" is really a question about extra trips round the MAR, address bus, memory, data bus and MDR.

# How addressing modes are examined
Questions on this topic in OCR Component 01 come in four main shapes. Here is a method for each.

**1. Define or describe a mode (1 to 2 marks each).** Give the rule for the operand precisely, using the word "address" carefully.
- Immediate: "the operand is the actual value (data) to be used."
- Direct: "the operand is the address of the location holding the data."
- Indirect: "the operand is the address of a location which holds the address of the data."
- Indexed: "the address of the data is found by adding the operand to the contents of the index register."
A second mark usually comes from a use or a consequence: "used for constants", "used for arrays", "allows a larger range of addresses", "requires two memory accesses".

**2. Given memory and an instruction, state the value loaded (1 mark per mode).** Copy the memory table into your answer space if it helps. For each mode, write the effective address, then the value. Show the working: "indexed: 20 + 2 = 22, location 22 holds 61, so 61 is loaded." If the instruction is `ADD` rather than `LDA`, remember to add to what is already in the accumulator.

**3. Explain why a mode would be used, or compare two (2 to 6 marks).** Use the pattern *mode, what it does, why that helps here*. "Indexed addressing would be used to process the array, because the same instruction can access each element in turn by incrementing the index register, rather than needing a separate instruction (or self-modifying code) for each element."

**4. Trace or write a short program that uses the modes (3 to 6 marks).** Keep a trace table with columns for the accumulator, the index register and each variable. Work out the effective address afresh on every pass, because the index register changes.

Command words matter. "State" needs a short fact. "Describe" needs the rule. "Explain" needs a reason ("because..."). "Compare" needs both sides, in matching points.

# Worked examples
These examples rise in difficulty. Each solution is set out the way a mark scheme rewards: rule, effective address, value.

::: example d1 | Four modes, one table
A processor has an accumulator and an index register. The index register holds 3. Part of memory holds:

| Address | 40 | 41 | 42 | 43 | 44 | 57 |
|---|---|---|---|---|---|---|
| Contents | 57 | 12 | 44 | 90 | 6 | 25 |

State the value in the accumulator after the instruction `LDA 40` is executed using (a) immediate, (b) direct, (c) indirect and (d) indexed addressing.
--- solution
**(a) Immediate.** The operand is the value: **40**.

**(b) Direct.** The operand is the address. Location 40 holds **57**.

**(c) Indirect.** Location 40 holds 57, which is the address of the data. Location 57 holds **25**.

**(d) Indexed.** Effective address $= 40 + 3 = 43$. Location 43 holds **90**.

Check the traps: 44 (at address 42) and 6 (at address 44) are not answers to anything here. A student who used index 2, or followed location 42 as a pointer, would land on them.
:::

::: example d2 | Operand width and reach
A processor uses 24-bit instructions: an 8-bit opcode (which includes the mode bits) and a 16-bit operand. Memory words are 24 bits wide.

(a) Give the range of unsigned values that can be used with immediate addressing.
(b) How many memory locations can be reached by direct addressing?
(c) How many can be reached by indirect addressing? Explain.
(d) Two of the opcode bits select the mode. How many different operations can the remaining bits encode?
--- solution
**(a)** A 16-bit operand holds unsigned values from **0 to 65,535** ($2^{16} - 1$).

**(b)** Direct addressing uses the operand as the address, so $2^{16} =$ **65,536** locations (addresses 0 to 65,535).

**(c)** With indirect addressing, the operand names a location whose *contents* are the address. That location holds a 24-bit word, so the address can be any of $2^{24} =$ **16,777,216** locations. The pointer itself must be within the first 65,536 locations, but the data can be anywhere.

**(d)** $8 - 2 = 6$ bits remain, so $2^6 =$ **64** operations, each of which can be combined with any of the $2^2 = 4$ modes.
:::

::: example d2 | A trace with indexed and immediate addressing
The index register is initially 0. Memory holds 6, 1, 8 at addresses 70, 71, 72 and the value 0 at the location labelled `best`. Trace the program and state the output.

```text
      LDX #0
loop  LDA 70,X
      SUB best
      BRP bigger
      BRA next
bigger LDA 70,X
      STA best
next  INX
      LDA 70,X
      BRZ done
      BRA loop
done  LDA best
      OUT
      HLT
best  DAT 0
```

Address 73 holds 0, which marks the end of the list.
--- solution
The program keeps the largest value seen so far in `best`. On each pass, `LDA 70,X` reads element IX; `SUB best` and `BRP bigger` test whether it is at least `best`.

| Pass | IX | Element (address) | Element $-$ best | Branch to bigger? | best after |
|---|---|---|---|---|---|
| 1 | 0 | 6 (70) | $6 - 0 = 6$ | yes | 6 |
| 2 | 1 | 1 (71) | $1 - 6 = -5$ | no | 6 |
| 3 | 2 | 8 (72) | $8 - 6 = 2$ | yes | 8 |

After pass 3, `INX` makes IX = 3 and `LDA 70,X` reads address 73, which holds 0, so `BRZ done` branches. The program outputs **8**, the maximum. It uses three modes: immediate (`LDX #0`), indexed (`LDA 70,X`), and direct (`SUB best`, `STA best`, `LDA best`).

Note the sentinel test reads the *next* element before deciding to continue, so a list containing a genuine 0 would stop early; that is a limitation of using 0 as the end marker.
:::

::: example d3 | Deducing the mode
A program executes the single instruction `LDA 30` four times, each time with a different addressing mode, and records the accumulator: 30, 52, 18 and 9. Memory holds 52 at address 30, 18 at address 34 and 9 at address 52. The index register holds a value $k$ that is not 0.

(a) Match each result to its mode.
(b) Find $k$.
(c) Explain why indirect addressing produced a different result from indexed addressing, even though both "moved away" from address 30.
--- solution
**(a)** Immediate gives the operand itself: **30**. Direct gives the contents of address 30: **52**. Indirect takes the contents of address 30 (52) as an address and reads address 52: **9**. That leaves **18** for indexed.

**(b)** Indexed read address $30 + k$ and found 18. The only listed location holding 18 is address 34, so $30 + k = 34$ and **$k = 4$**.

**(c)** Indirect addressing used the **contents** of address 30 as the new address (52), so where it went depended on what was stored in memory. Indexed addressing added the **index register** to the operand (30 + 4 = 34), so where it went depended on a register, and did not read address 30 at all. Indirect needed two memory accesses; indexed needed one.
:::

::: stretch | Walking a linked list
A linked list stores each node in two consecutive locations: the value, then the address of the next node (0 means the end). The address of the first node (the head) is stored at address 50. Memory holds:

| Address | 50 | 60 | 61 | 64 | 65 | 70 | 71 |
|---|---|---|---|---|---|---|---|
| Contents | 60 | 7 | 70 | 5 | 0 | 12 | 64 |

(a) Write the list's values in order.
(b) Write a lesson-machine program that outputs the sum of the values, using variables `p` (the current node's address), `q` and `total`. Say which mode each memory-reading instruction uses.
(c) How many instructions does your program execute? How many memory reads for data are made by indirect instructions alone?
(d) Explain why indexed addressing could not replace indirect addressing here.
--- solution
**(a)** Head at 60: value 7, next 70. Node 70: value 12, next 64. Node 64: value 5, next 0, the end. The list is **7, 12, 5**.

**(b)** One correct program:

```text
      LDA 50        ; direct: the head address
      STA p
loop  LDA p         ; direct
      BRZ done      ; p = 0 means the end
      LDA (p)       ; indirect: the value in the node p points to
      ADD total     ; direct
      STA total
      LDA p
      ADD #1        ; immediate: the next field is one after the value
      STA q
      LDA (q)       ; indirect: the address of the next node
      STA p
      BRA loop
done  LDA total
      OUT           ; outputs 24
      HLT
p     DAT 0
q     DAT 0
total DAT 0
```

It outputs **24** ($7 + 12 + 5$).

**(c)** Two set-up instructions; 11 instructions for each of the 3 nodes ($33$); then `LDA p` and `BRZ done` once more when $p = 0$ (2); and 3 to finish. Total $2 + 33 + 2 + 3 =$ **40** instructions. Each node uses two indirect loads, each making two data reads, so the indirect instructions make $3 \times 2 \times 2 =$ **12** data reads.

**(d)** Indexed addressing needs the elements at a regular spacing from a fixed base: $b, b+1, b+2, \ldots$. The nodes of a linked list are wherever they happened to be placed (60, then 70, then 64), and the only way to find the next one is to read the address stored in the current one. That is exactly what indirect addressing does: it uses a value **read from memory** as the address. This is why pointers and linked structures need indirect (or register indirect) addressing, while arrays are best served by indexed addressing.
:::

# Common mistakes
- **Giving the address instead of the value.** If the question asks what is loaded, give the value. Say the effective address only as working.
- **Indirect done as "one more than".** Indirect means the contents of the operand's location is the address. It has nothing to do with adding 1.
- **Indexed done through memory.** Indexed adds the *index register* to the operand. It does not read the operand's location first. Indexed and indirect are different.
- **Forgetting the accumulator for ADD.** `ADD 40` in direct mode adds the contents of 40 to the accumulator; it does not replace the accumulator.
- **Saying immediate needs a memory access for the data.** It needs none beyond the instruction fetch. That is why it is fastest.
- **Saying the LMC uses immediate addressing.** It uses direct addressing only; constants must be stored with `DAT`.
- **Vague definitions.** "Indirect is when it points somewhere else" earns nothing. "The operand is the address of a location that holds the address of the data" earns the mark.
- **Thinking indexed needs two memory reads.** The index is in a register, so there is only one memory read for the data.

# Exam technique
- For value questions, always write three things per mode: the rule (one phrase), the effective address, the value. Even if you slip on the value, the working can earn credit, and it stops you merging steps.
- For "why use" questions, link the mode to its purpose: immediate for constants, direct for simple variables, indirect for pointers and a larger range, indexed for arrays.
- For speed questions, count memory accesses: 0, 1, 2, 1 for immediate, direct, indirect, indexed.
- For range questions, compute $2^n$ for the operand field and $2^w$ for the word size, and say which applies to which mode.
- If the question defines its own notation, use it exactly; if it does not, describe the mode in words rather than inventing symbols.
- When tracing, recompute the effective address on every pass of a loop; the index register is the thing that changes.

# Board notes
- **OCR H446** section 1.2.4 (d): "modes of addressing memory (immediate, direct, indirect and indexed)", to be understood and applied. Questions are in Component 01, often next to LMC questions. The LMC itself (1.2.4 (c)) uses direct addressing only.
- **AQA 7517** names only immediate and direct addressing in its assembly language section, and writes immediate operands with `#` (for example `ADD R1, R2, #5`). Indirect and indexed addressing are not in the AQA list, so OCR asks more here.
- **OCR AS H046** includes the same four modes.
- **Beyond A level.** Cambridge Part IA and *From Nand to Tetris* use real or realistic instruction sets in which a register holds an address (register indirect) and offsets are added to it (base plus offset). The ideas in this lesson are the foundation of how compilers lay out arrays, structures and objects in memory.

# Connections
- **CPU components and the fetch-decode-execute cycle**: the extra memory accesses in each mode are extra trips through the MAR and MDR during execute.
- **Assembly language and the LMC**: the LMC's direct-only addressing explains why it needs `DAT` constants and self-modifying code for lists.
- **CISC versus RISC**: CISC offers many complex modes; RISC offers few, simple ones.
- **Linkers, loaders and libraries**: fixed (direct) addresses must be adjusted when code is relocated; relative addressing avoids this.
- **Arrays, records and linked lists (section 1.4.2)**: arrays are reached by indexed addressing, linked lists by following pointers, which is indirect addressing.
- **Object-oriented languages**: an object variable usually holds a reference (an address) to the object, so using an object involves indirect addressing in the machine code a compiler produces.
- **Passing parameters by value and by reference (section 2.2)**: by reference means passing an address, which the subroutine then uses indirectly.

# Summary
- An **addressing mode** says how to interpret the operand of an instruction; the mode bits are usually part of the opcode.
- **Immediate**: the operand is the value. No memory access for the data; fastest; only for constants; range limited by the operand field.
- **Direct**: the operand is the address of the data. One memory access; simple; address range limited by the operand field. The LMC uses only this mode.
- **Indirect**: the operand is the address of a location holding the address of the data. Two memory accesses; slowest; reaches a larger range of memory and supports pointers that change at run time.
- **Indexed**: the address of the data is the operand plus the index register. One memory access; ideal for arrays, since incrementing the index register steps through consecutive locations without changing the instruction.
- Method for value questions: rule, effective address, value, for each mode.

# Sources
- OCR, A-level Computer Science specification H446, Component 01, section 1.2.4 (d), modes of addressing memory: immediate, direct, indirect and indexed; and 1.2.4 (c) for the Little Man Computer.
- Physics and Maths Tutor, OCR Computer Science notes, *1.2.4 Types of Programming Language* (Advanced), section on modes of addressing memory.
- Craig 'n' Dave, OCR A-level Computer Science videos and free cheat sheet for 1.2.4 (modes of addressing).
- Isaac Computer Science (now Ada Computer Science), topic page on addressing modes.
- N. Nisan and S. Schocken, *From Nand to Tetris*, project 4 (machine language), for how a real small machine uses a register as a pointer.
- Every program in this lesson was run on a Python simulator of the lesson machine (the LMC instruction set with immediate, direct, indirect and indexed modes and an index register), and the LMC program on a simulator following the standard LMC instruction codes; the outputs, instruction counts and memory-access counts given are the ones the simulators produced.

# Retrieval
Q: What is an addressing mode?
A: The rule, given by bits in the instruction (usually part of the opcode), for how the operand is interpreted: as a value, or as an address from which the address of the data is found.
Q: Define immediate addressing.
A: The operand is the actual value to be used; no memory access is needed for the data.
Q: Define direct addressing.
A: The operand is the address of the memory location that holds the data.
Q: Define indirect addressing.
A: The operand is the address of a location which holds the address of the data.
Q: Define indexed addressing.
A: The address of the data is the operand plus the contents of the index register.
Q: How many memory accesses does each mode need for the data?
A: Immediate 0, direct 1, indirect 2, indexed 1.
Q: Which addressing mode does the LMC use?
A: Direct addressing only.
Q: What is each mode typically used for?
A: Immediate: constants. Direct: simple variables. Indirect: pointers and reaching a larger range of memory. Indexed: arrays.
Q: Memory location 20 holds 35 and location 35 holds 14. What does LDA 20 load in indirect mode?
A: 14 (location 20 gives the address 35, which holds 14).
Q: With a 10-bit operand and 16-bit memory words, how many locations can direct and indirect addressing reach?
A: Direct 2^10 = 1,024; indirect 2^16 = 65,536.

# Questions
::: q mcq d1 id=am-01 sec=1
Which high-level construct is most naturally implemented using indexed addressing?
- [ ] A constant such as 1 in `count = count + 1`
- [ ] A single variable such as `total`
- [x] An array element such as `marks[i]` inside a loop
- [ ] A comment
- [ ] A function name
--- explanation
Indexed addressing adds an index register to a base address, so incrementing the register steps through consecutive array elements. Constants use immediate addressing and single variables use direct addressing. Comments and names produce no data accesses at run time.
:::

::: q mcq d1 id=am-02 sec=2 kind=detail
What is the "effective address" of an instruction?
- [ ] The address of the instruction itself, held in the PC
- [x] The address of the memory location that actually holds the data the instruction uses
- [ ] The operand, whatever the mode
- [ ] The address held in the MAR during the fetch stage
- [ ] The largest address the processor can reach
--- explanation
The effective address is the result of applying the mode's rule to the operand. It equals the operand only in direct mode. The PC and the fetch-stage MAR hold the instruction's address, not the data's.
:::

::: q mcq d1 id=am-03 sec=3
Location 15 holds 72. What is in the accumulator after `LDA 15` using immediate addressing?
- [x] 15
- [ ] 72
- [ ] The value stored at address 72
- [ ] 16
- [ ] 0
--- explanation
In immediate addressing the operand is the value itself, so 15 is loaded and memory is not read. 72 would be direct addressing, and the value at address 72 would be indirect.
:::

::: q mcq d2 id=am-04 sec=3 kind=detail
Why can immediate addressing not be used with a store instruction such as `STA`?
- [ ] Because stores are always slower than loads
- [x] Because a store needs an address to write to, and in immediate mode the operand is a value, not an address
- [ ] Because the accumulator cannot be copied
- [ ] Because immediate values are negative
- [ ] Because the index register would be overwritten
--- explanation
A store writes the accumulator into a memory location, so it must have an effective address. Immediate addressing has no effective address. Nothing about speed, sign or the index register is involved.
:::

::: q numeric d2 id=am-05 sec=3 answer=511 tol=0
An instruction has a 10-bit operand field that holds a two's complement number in immediate mode. What is the largest value that can be used?
--- explanation
Ten bits in two's complement represent $-2^9$ to $2^9 - 1$, that is $-512$ to $511$. So the largest is 511.
:::

::: q mcq d1 id=am-06 sec=4
Location 40 holds 57 and location 57 holds 25. What does `LDA 40` load in direct mode?
- [ ] 40
- [x] 57
- [ ] 25
- [ ] 97
- [ ] 82
--- explanation
In direct addressing the operand 40 is the address of the data, and location 40 holds 57. 40 would be immediate, 25 indirect, and 97 or 82 come from adding values together, which no mode does here.
:::

::: q mcq d2 id=am-07 sec=4 kind=detail
Which is a disadvantage of direct addressing?
- [ ] It needs two memory accesses for the data
- [ ] It can only be used for constants
- [x] The range of addresses it can reach is limited by the number of bits in the operand field
- [ ] It requires an index register
- [ ] It cannot be used by the LMC
--- explanation
The address is the operand, so an $n$-bit operand reaches only $2^n$ locations. Direct needs one access (indirect needs two), handles variables (not just constants), needs no index register, and is the only mode the LMC uses.
:::

::: q numeric d2 id=am-08 sec=5 answer=12 tol=0
Location 9 holds 30, location 30 holds 12 and location 12 holds 5. What value is loaded by `LDA 9` using indirect addressing?
--- explanation
Location 9 holds 30, which is the address of the data. Location 30 holds 12, so 12 is loaded. Indirect addressing follows the pointer once only; it does not continue to location 12.
:::

::: q mcq d2 id=am-09 sec=5 kind=detail
How many memory accesses does an indirect load need for its data, after the instruction has been fetched, when the pointer is held in memory?
- [ ] 0
- [ ] 1
- [x] 2
- [ ] 3
- [ ] It depends on the index register
--- explanation
One access reads the pointer (the address of the data) and a second reads the data. Immediate needs 0 and direct or indexed need 1. If the pointer were in a register (register indirect), only 1 would be needed.
:::

::: q mcq d2 id=am-10 sec=5
Which of these is a reason for providing indirect addressing?
- [ ] It is the fastest mode
- [ ] It removes the need for a memory address register
- [x] It lets a short operand reach any location in memory, and lets the address be changed while the program runs
- [ ] It stores constants inside instructions
- [ ] It prevents programs from reading the wrong memory location
--- explanation
The stored address is a full memory word, so it can exceed the operand's range, and the program can update it, which supports pointers. It is the slowest mode, still uses the MAR, does not hold constants, and a wrong pointer is a classic source of bugs, not a protection against them.
:::

::: q numeric d1 id=am-11 sec=6 answer=85 tol=0
The index register holds 5. Location 80 holds 70 and location 85 holds 63. What is the effective address of `LDA 80,X` using indexed addressing?
--- explanation
Indexed: effective address $=$ operand $+$ index register $= 80 + 5 = 85$. The question asks for the address, not the value, so 63 (the value loaded) is not the answer, and 70 (the contents of location 80) plays no part in indexed addressing.
:::

::: q mcq d2 id=am-12 sec=6 kind=detail
Where is the value that is added to the operand in indexed addressing held?
- [ ] In the memory location named by the operand
- [x] In the index register, a special register inside the processor
- [ ] In the program counter
- [ ] In the MDR
- [ ] In the accumulator
--- explanation
Indexed addressing uses the index register, which is why it needs only one memory access. Reading the operand's location first would be indirect addressing. Adding the PC is relative addressing, which is not one of the four OCR modes.
:::

::: q mcq d2 id=am-13 sec=6
An array of 4-byte integers starts at byte address 1000 on a byte-addressed machine. At what address does element 6 (counting from 0) start?
- [ ] 1006
- [ ] 1004
- [x] 1024
- [ ] 1060
- [ ] 1028
--- explanation
Each element takes 4 bytes, so element $i$ starts at $1000 + 4i = 1000 + 24 = 1024$. 1006 forgets the element size; 1028 is element 7; 1004 is element 1.
:::

::: q mcq d2 id=am-14 sec=7
Location 20 holds 35, location 22 holds 61, location 35 holds 14 and the index register holds 2. Which pairing of mode and value loaded by `LDA 20` is wrong?
- [ ] Immediate: 20
- [ ] Direct: 35
- [x] Indirect: 61
- [ ] Indexed: 61
- [ ] Indirect: 14
--- explanation
Indirect reads location 20 (35) and then location 35, so it loads 14, not 61. 61 comes from indexed addressing, $20 + 2 = 22$. The other pairings are all correct.
:::

::: q mcq d2 id=am-15 sec=7 kind=detail
Which ordering lists the modes from fastest to slowest, by memory accesses for the data?
- [x] Immediate, then direct and indexed (equal), then indirect
- [ ] Direct, immediate, indexed, indirect
- [ ] Indirect, indexed, direct, immediate
- [ ] Immediate, indirect, direct, indexed
- [ ] All four take the same time
--- explanation
The access counts are 0, 1, 1 and 2 for immediate, direct, indexed and indirect. Indexed adds a register addition, which is much cheaper than a memory access.
:::

::: q numeric d2 id=am-16 sec=7 answer=65536 tol=0
A processor has 16-bit memory words and instructions with a 10-bit operand. How many different memory locations can be reached using indirect addressing (assuming memory is large enough)?
--- explanation
The address used is the 16-bit value stored at the operand's location, so $2^{16} = 65{,}536$ locations. Direct addressing would reach only $2^{10} = 1{,}024$.
:::

::: q mcq d1 id=am-17 sec=8 kind=detail
Which addressing mode does the Little Man Computer use?
- [ ] Immediate only
- [x] Direct only
- [ ] Indirect and indexed
- [ ] All four
- [ ] Relative only
--- explanation
Every LMC operand is a mailbox address. That is why constants must be stored with `DAT` and lists need self-modifying code. The LMC has no immediate mode, no indirect mode and no index register.
:::

::: q mcq d3 id=am-18 sec=8
An LMC program sums a list by repeatedly adding 1 to its own `ADD` instruction. Which statement is true?
- [ ] This is indexed addressing
- [x] It works because instructions are stored as numbers in memory, but it changes the program, so the program cannot be safely rerun without reloading
- [ ] It needs immediate addressing to work
- [ ] It is faster than indexed addressing because it needs no index register
- [ ] It could be stored in ROM
--- explanation
Self-modifying code relies on the stored program idea: `ADD 17` is the number 117, and adding 1 makes `ADD 18`. After running, the instruction no longer points to the start of the list, so a rerun is wrong. In this lesson's comparison it took 46 instructions against 41 for the indexed version, and code that rewrites itself cannot live in ROM.
:::

::: q mcq d2 id=am-19 sec=8
In relative addressing the effective address is the operand added to the program counter. Why is it useful for branches?
- [ ] It makes branches faster than any other instruction
- [x] The branch works wherever the program is loaded in memory, because it says "how far", not "where"
- [ ] It removes the need for a fetch stage
- [ ] It lets branches reach any location in memory
- [ ] It is required by the OCR specification
--- explanation
A relative branch jumps a fixed distance from the current position, so moving the whole program does not break it (position-independent code). It does not change speed much, does not remove fetch, has a limited range, and is not one of the four OCR modes.
:::

::: q numeric d2 id=am-20 sec=9 answer=49 tol=0
The index register holds 4. Location 30 holds 52, location 34 holds 18 and location 52 holds 9. The accumulator holds 40. What is in the accumulator after `ADD 30` using indirect addressing?
--- explanation
Indirect: location 30 holds 52, the address of the data; location 52 holds 9. ADD adds this to the accumulator: $40 + 9 = 49$. Answering 9 forgets that ADD adds rather than loads.
:::

::: q mcq d3 id=am-21 sec=10 kind=detail
In the worked example "Deducing the mode", `LDA 30` gave 18 in indexed mode and location 34 held 18. What was the index register?
- [ ] 2
- [x] 4
- [ ] 18
- [ ] 22
- [ ] 52
--- explanation
Indexed reads location $30 + k$; it found 18, which is at address 34, so $k = 4$. 52 is the contents of location 30, used by direct and indirect, not indexed.
:::

::: q written d2 id=am-22 sec=2 marks=4
Describe immediate addressing and direct addressing, and give one advantage of each.
--- markscheme
- B1 Immediate: the operand is the actual value (data) to be used.
- B1 Advantage of immediate: no memory access is needed for the data, so it is the fastest mode (or: saves storing constants in memory).
- B1 Direct: the operand is the address of the memory location holding the data.
- B1 Advantage of direct: simple, needs no address calculation, and the value at the address can change at run time so it works for variables (only one memory access).
--- model
In immediate addressing the operand is the actual value to be used, for example `ADD #1` adds the number 1. Its advantage is speed: once the instruction has been fetched no further memory access is needed to get the data, and constants do not need their own memory locations. In direct addressing the operand is the address of the memory location that holds the data, for example `ADD 20` adds the contents of location 20. Its advantage is simplicity: the address is given in the instruction, so no calculation is needed and only one memory access is made, and because the value stored there can change while the program runs, it can be used for variables.
--- explanation
Each mode needs a precise rule and a separate advantage. "Immediate is quick" alone is too vague; say why (no memory access for the data).
:::

::: q written d3 id=am-23 sec=5 marks=5
Explain how indirect addressing works, with reference to the registers used, and explain why it is slower than direct addressing but still useful.
--- markscheme
- B1 The operand is the address of a location which holds the address of the data.
- B1 The operand is copied to the MAR and the location is read; its contents (an address) arrive in the MDR.
- B1 The contents of the MDR are copied to the MAR and memory is read again; the data arrives in the MDR (and is then copied to the ACC).
- B1 Slower: two memory accesses are needed for the data, against one for direct.
- B1 Useful: a stored address is a full word, so a larger range of memory can be reached than the operand field allows; and/or the address can be changed at run time, supporting pointers/linked lists/passing by reference.
--- model
In indirect addressing the operand does not give the data or even its address; it gives the address of a location that holds the address of the data. During execution the operand is copied from the CIR to the MAR and memory is read, so the contents of that location, which is an address, arrive in the MDR. That address is copied from the MDR to the MAR and memory is read again, so the data itself arrives in the MDR, from where it is copied to the accumulator. Because two memory accesses are needed for the data, compared with one for direct addressing, it is slower. It is still useful because the stored address occupies a whole memory word, so it can refer to a much larger range of memory than the operand field could address directly, and because the program can change the stored address while it runs, which is how pointers, linked lists and passing parameters by reference are implemented.
--- explanation
The marks come from the precise rule, the two MAR and MDR round trips, the count of accesses and a genuine reason for use.
:::

::: q written d3 id=am-24 sec=6 marks=6
A program must find the total of 500 numbers stored in consecutive memory locations. Explain why indexed addressing is suitable, and compare it with the approach a programmer must use on the Little Man Computer.
--- markscheme
- B1 Indexed: the effective address is the operand (the base/start address of the list) plus the index register.
- B1 The same instruction is used for every element; the index register is incremented each time round the loop.
- B1 Only one memory access for each element (the index is in a register), so it is efficient.
- B1 The LMC has only direct addressing, so the address in an instruction is fixed.
- B1 The LMC program must use self-modifying code: add 1 to the stored ADD instruction each pass (possible because instructions are stored as numbers).
- B1 Self-modifying code is harder to write and debug, changes the program so it cannot be rerun without reloading, and cannot be held in ROM; indexed code is unchanged by running.
--- model
Indexed addressing finds the effective address by adding the operand, here the start address of the list, to the contents of the index register. The loop can therefore use one fixed instruction such as `ADD base,X` for every element: each time round, the index register is incremented, so the instruction reaches the next consecutive location. Only one memory access is needed per element because the index is held in a register. The Little Man Computer has only direct addressing, so the address in each instruction is fixed when the program is written. To step through 500 locations an LMC programmer must either write 500 separate ADD instructions or use self-modifying code, loading the ADD instruction as a number, adding 1 and storing it back so that it refers to the next mailbox. This works because instructions are stored as numbers, but it is harder to write and debug, the program is left changed so it gives wrong results if rerun without reloading, and it could not be stored in read-only memory. Indexed addressing gives the same result with code that never changes.
--- explanation
A six-mark compare needs both sides: how indexed addressing works and why it suits arrays, then what the LMC forces instead and its drawbacks.
:::

::: q mcq d1 id=am-25 sec=9
A question asks you to "state the value loaded" using each of four modes. What is the best way to set out each answer?
- [ ] Give only the final values, as working wastes time
- [x] Give the rule or effective address as working, then the value
- [ ] Draw the full fetch-decode-execute cycle for each mode
- [ ] Give the address for each mode instead of the value
- [ ] Describe the advantages of each mode
--- explanation
Brief working (for example "20 + 2 = 22, location 22 holds 61") stops you merging the address and the value, and can earn credit if a value slips. Full cycles and advantages answer a different question.
:::
