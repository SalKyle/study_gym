---
id: ocs.1-1-processors-input-output-and-.von-neumann-harvard-and-contemporary-architectures
title: Von Neumann, Harvard and contemporary architectures
version: 1
updated: 2026-12-27
minutes: 100
---
# Objectives
- State the stored program concept and explain why it was the decisive step in the history of computing.
- Describe the Von Neumann architecture: one memory holding both instructions and data, reached through a single set of buses, with a CPU that fetches, decodes and executes one instruction at a time.
- Explain the Von Neumann bottleneck and count, for a short Little Man Computer program, how many memory accesses it causes.
- Describe the Harvard architecture: physically separate memories and buses for instructions and data, and explain why it allows an instruction fetch and a data access to happen at the same time.
- Compare the two architectures on speed, cost, complexity, flexibility and typical uses, including embedded systems and digital signal processors.
- Explain what OCR means by contemporary processor architecture: a modified Harvard design with split level 1 instruction and data caches above a unified Von Neumann main memory, plus features such as pipelining, multiple cores, SIMD instructions and memory protection.
- Answer OCR H446 questions on processor architecture, including "compare", "describe" and "explain why" questions, with precise, mark-earning language.

# Prerequisites
- CPU components and the fetch-decode-execute cycle: the PC, MAR, MDR, CIR and ACC, the address, data and control buses, and the Little Man Computer instruction set.
- Processor performance factors, especially cache memory, hit rates and the memory hierarchy.
- Pipelining is helpful but not essential: the idea that fetching the next instruction can overlap with executing the current one.

# Why architecture matters
Every processor you have met so far in this course does the same thing: it fetches an instruction from memory, decodes it, executes it, and repeats. But that description leaves a question open. **Where do the instructions come from, and where does the data live?** Are they in the same memory, travelling along the same wires, or are they kept apart? The answer is the processor's **architecture** in the sense the OCR specification uses: the way the processor is connected to its memory, and how instructions and data reach it.

There are two classic answers, named after two famous early machines and the people associated with them.

- In the **Von Neumann architecture**, instructions and data share one memory and one set of buses. The processor fetches an instruction, then (if the instruction needs it) reads or writes data, using the same route each time.
- In the **Harvard architecture**, instructions and data sit in physically separate memories, each with its own buses. The processor can fetch an instruction and read or write data in the same moment.

Neither is simply better. The Von Neumann design is simpler, cheaper and more flexible, and it is the reason a general-purpose computer can load any program you like into memory and run it. The Harvard design is faster for a fixed job and is found inside billions of small embedded devices: washing machines, car engine controllers, hearing aids and audio processors. And the processor in your phone or laptop uses **both** at once: a Harvard arrangement next to the core, where speed matters most, and a Von Neumann arrangement further out, where flexibility matters most. This blend is what OCR calls **contemporary processor architecture**.

The topic sits in OCR H446 section 1.1.1 (e), "Von Neumann, Harvard and contemporary processor architecture". It is examined on Paper 1 (Computer Systems), usually in 2 to 6 mark questions: describe one architecture, compare the two, give a use for Harvard, or explain how a modern processor combines them. The marks go to students who can say precisely **what is separate and what is shared**, and **what difference that makes to the fetch-decode-execute cycle**. Vague answers such as "Harvard is faster" score little; "Harvard has separate buses for instructions and data, so the next instruction can be fetched while the current instruction is reading data, which removes the wait caused by sharing one bus" scores well.

There is a further reason to understand this properly. The trade-off at the heart of this lesson, a shared resource that is simple and flexible against separate resources that are fast but rigid, appears all over computer science: shared versus split caches, one network link versus several, a single lock versus many. Learning to reason about it here, with a tiny machine you can count by hand, is good practice for university-level architecture courses.

Pause and predict: an instruction such as `ADD 21` in the Little Man Computer has to be fetched from memory, and then the value at address 21 has to be read from memory. If both live in the same memory, reached by the same data bus, can those two transfers happen at the same time? What would you need to change so that they could?

# The stored program concept
Before 1945, most electronic computing machines were programmed by **physically rewiring** them or by setting switches and plugboards. The ENIAC, completed in the United States in 1945, could perform thousands of additions per second, but changing it from one problem to another meant days of moving cables. The program was part of the hardware.

The breakthrough was the **stored program concept**: **the instructions of a program are stored in main memory, in the same form as data (as binary numbers), and are fetched from memory and executed one after another by the processor.** Changing the program then means changing the contents of memory, which takes seconds, not days.

The idea is usually credited to the team building EDVAC at the University of Pennsylvania. In 1945 the mathematician John von Neumann wrote a report, the *First Draft of a Report on the EDVAC*, describing the design, and because his name was on it, the design became known as the Von Neumann architecture. (Historians point out that J. Presper Eckert and John Mauchly had developed many of the ideas, and that Alan Turing had described a stored program machine in theory in 1936 and in an engineering design, the ACE, in 1945 and 1946. The first stored program computer actually to run a program was the Manchester "Baby" in June 1948, followed by the Cambridge EDSAC in May 1949, which ran the first regular computing service.)

Three consequences of the stored program concept are worth stating precisely, because examiners reward them.

1. **A general-purpose machine.** The same hardware can run a word processor, a game or a compiler, simply by loading different instructions into memory. This is why your computer is not built for one task.
2. **Programs can be treated as data.** Because instructions are just binary numbers in memory, one program can create, read or modify another. A compiler writes machine code as its output data; an operating system loads a program from disk into memory before running it; a virus can copy itself. This is enormously powerful and, as we shall see, a source of security problems.
3. **The processor cannot tell instructions from data by looking at them.** A memory location holding 520 might be the LMC instruction "load from address 20", or it might be the number five hundred and twenty. What makes it an instruction is only that the program counter points at it. If a program accidentally lets the PC run into its data, the processor will happily try to execute the data as instructions.

You have already met the third point in the Little Man Computer. In the LMC, the `DAT` lines at the end of a program sit in the same 100 mailboxes as the instructions. Nothing stops a program from executing a mailbox that was meant as data; the `HLT` before the data is what prevents it.

**The stored program concept is not the same thing as the Von Neumann architecture.** This is a subtle point that strong students get right. The stored program concept says instructions are held in memory and fetched for execution. The Von Neumann architecture adds a particular arrangement: instructions and data in **the same** memory, reached by **the same** buses. A Harvard machine also stores its program in memory (usually non-volatile memory such as flash), so it too uses the stored program concept, but in a separate memory. OCR mark schemes occasionally accept "uses the stored program concept" as a Von Neumann feature, but if you are asked to distinguish the two architectures, the shared memory and shared buses are what matter.

Pause and predict: in a Harvard machine whose program sits in read-only flash memory, can a running program change its own instructions? What does that suggest about security?

# The Von Neumann architecture
The Von Neumann architecture has the following components and features, which together form a standard description that examiners recognise.

- **A single processor (CPU)** containing a **control unit** (which decodes instructions and sends control signals), an **arithmetic logic unit** (which performs calculations and logical comparisons) and **registers**, including the special-purpose registers you know: the **program counter** (PC), the **memory address register** (MAR), the **memory data register** (MDR), the **current instruction register** (CIR) and the **accumulator** (ACC).
- **A single main memory** that holds **both instructions and data**, with every location identified by a unique address. Instructions and data share one **address space**: address 20 means the same location whether you are fetching an instruction from it or reading data from it.
- **A single set of buses** connecting the CPU and memory: one **address bus** carrying addresses from the MAR to memory, one **data bus** carrying instructions and data in both directions between memory and the MDR, and a **control bus** carrying signals such as memory read, memory write and the clock.
- **Sequential execution** of instructions: the processor follows the fetch-decode-execute cycle, one instruction at a time, the PC normally advancing by one after each fetch.

::: viz svg | The Von Neumann architecture. Follow the arrows: every instruction fetch and every data read or write travels over the same address bus and the same data bus to the same memory. That single route is what the rest of this lesson calls the Von Neumann bottleneck.
<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif" font-size="13">
<rect x="30" y="40" width="230" height="220" rx="10" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="145" y="64" fill="currentColor" text-anchor="middle" font-weight="700">CPU</text>
<rect x="50" y="80" width="90" height="50" rx="6" fill="none" stroke="currentColor"/>
<text x="95" y="110" fill="currentColor" text-anchor="middle">Control unit</text>
<rect x="150" y="80" width="90" height="50" rx="6" fill="none" stroke="currentColor"/>
<text x="195" y="110" fill="currentColor" text-anchor="middle">ALU</text>
<rect x="50" y="145" width="190" height="95" rx="6" fill="none" stroke="currentColor"/>
<text x="145" y="168" fill="currentColor" text-anchor="middle">Registers</text>
<text x="145" y="192" fill="currentColor" text-anchor="middle" font-size="12">PC   MAR   MDR</text>
<text x="145" y="214" fill="currentColor" text-anchor="middle" font-size="12">CIR   ACC</text>
<rect x="420" y="40" width="190" height="220" rx="10" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="515" y="64" fill="currentColor" text-anchor="middle" font-weight="700">Main memory</text>
<text x="515" y="110" fill="currentColor" text-anchor="middle">instructions</text>
<text x="515" y="135" fill="currentColor" text-anchor="middle">and</text>
<text x="515" y="160" fill="currentColor" text-anchor="middle">data</text>
<text x="515" y="200" fill="currentColor" text-anchor="middle" font-size="12">(one address space)</text>
<line x1="260" y1="105" x2="420" y2="105" stroke="currentColor" stroke-width="3"/>
<polygon points="410,99 422,105 410,111" fill="currentColor"/>
<text x="340" y="96" fill="currentColor" text-anchor="middle" font-size="12">address bus</text>
<line x1="260" y1="160" x2="420" y2="160" stroke="currentColor" stroke-width="3"/>
<polygon points="410,154 422,160 410,166" fill="currentColor"/>
<polygon points="270,154 258,160 270,166" fill="currentColor"/>
<text x="340" y="151" fill="currentColor" text-anchor="middle" font-size="12">data bus</text>
<line x1="260" y1="215" x2="420" y2="215" stroke="currentColor" stroke-width="2" stroke-dasharray="6 4"/>
<text x="340" y="206" fill="currentColor" text-anchor="middle" font-size="12">control bus</text>
<text x="320" y="285" fill="currentColor" text-anchor="middle" font-size="12">one route for both instructions and data</text>
</svg>
:::

**How the fetch-decode-execute cycle uses the shared buses.** Take the LMC instruction `ADD 21`, stored at address 07, with the value 5 at address 21.

1. **Fetch.** The PC (07) is copied to the MAR and sent along the address bus. Memory places the instruction 121 on the data bus; it arrives in the MDR and is copied to the CIR. The PC becomes 08. *This used the address bus and the data bus.*
2. **Decode.** The control unit splits 121 into opcode 1 (add) and operand 21. *No bus traffic to memory.*
3. **Execute.** The operand 21 is copied to the MAR and sent along the address bus. Memory places the value 5 on the data bus; it arrives in the MDR, and the ALU adds it to the ACC. *This used the address bus and the data bus again.*

So one `ADD` instruction needs **two separate memory transfers on the same buses**: one for the instruction and one for the data. They must happen one after the other, because the bus can carry only one value at a time. Instructions that do not touch memory during execution (`INP`, `OUT`, the branches, `HLT`) need only the fetch.

**Advantages of the Von Neumann architecture.** These are the points examiners look for.

- **Simpler and cheaper to design and build.** One memory, one set of buses and one memory controller. The control unit is simpler because it manages a single memory interface.
- **Flexible use of memory.** Because instructions and data share one memory, the split between them is not fixed. A large program with little data and a small program with a lot of data can each use the whole memory as they need. Nothing is wasted because one memory is full while the other is half empty.
- **Programs can be loaded and changed easily.** Since programs are just data in the shared memory, an operating system can load any program from storage, a compiler can produce code that is then run, and a just-in-time compiler (as used by JavaScript engines and Java) can generate machine code while a program is running. This is essential for a general-purpose computer.
- **One address space** makes programming and compiling simpler: a pointer is just an address, whatever it points to.

**Disadvantages of the Von Neumann architecture.**

- **The Von Neumann bottleneck**: instructions and data compete for the same buses, so an instruction fetch and a data access cannot happen at the same time. The processor spends time waiting for the bus, which limits performance. The next section looks at this carefully.
- **Security and reliability risks**: because instructions and data are indistinguishable in a shared memory, a fault or an attack can cause data to be executed as instructions, or instructions to be overwritten. (Modern processors add protection against this, as we shall see.)

Pause and predict: in the Von Neumann architecture, which uses more memory transfers, the instruction `LDA 20` or the instruction `BRA 20`? Why?

(`LDA 20` needs two: fetch the instruction, then read address 20. `BRA 20` needs only the fetch: its execute stage just copies 20 into the PC, without touching memory.)

# The Von Neumann bottleneck
The term **Von Neumann bottleneck** was coined by the computer scientist John Backus in his 1977 Turing Award lecture. Backus pointed out that, however fast the processor and however large the memory, everything a program does must pass, one word at a time, through the narrow connection between them. He called it a "tube" between the processor and the store.

**The definition you need.** The Von Neumann bottleneck is **the limit on performance caused by instructions and data sharing a single bus (and memory), so that only one transfer can take place at a time, and the processor must wait for memory transfers to finish before it can continue**.

There are really two separate problems hidden in this, and it is worth seeing both.

1. **Contention.** Fetching an instruction and reading or writing data both need the same bus, so they cannot overlap. An instruction that reads data effectively needs two bus cycles in a row.
2. **The speed gap.** Processors are far faster than main memory. A modern core can execute several instructions every nanosecond, while a trip to main memory takes tens of nanoseconds. If every fetch and every data access had to go to main memory over one bus, the processor would spend almost all its time waiting.

The Harvard architecture attacks the first problem directly. Caches (from the previous lesson) attack the second. Contemporary processors use both ideas together.

**Counting the bottleneck in a real program.** The best way to feel the bottleneck is to count memory transfers. Here is a short LMC program that inputs three numbers $a$, $b$ and $c$, stores them, and outputs $a + b - c$:

```
        INP
        STA A
        INP
        STA B
        INP
        STA C
        LDA A
        ADD B
        SUB C
        STA R
        OUT
        HLT
A       DAT
B       DAT
C       DAT
R       DAT
```

Count, instruction by instruction, whether execution needs a data transfer to or from memory.

| Instruction | Fetch transfers | Data transfers |
|---|---|---|
| `INP` (three times) | 3 | 0 (the value comes from the input device into the ACC) |
| `STA A`, `STA B`, `STA C`, `STA R` | 4 | 4 (each writes the ACC to memory) |
| `LDA A`, `ADD B`, `SUB C` | 3 | 3 (each reads a value from memory) |
| `OUT`, `HLT` | 2 | 0 |
| **Total** | **12** | **7** |

On a Von Neumann machine, all 19 transfers use the same bus, one after another, so the program needs **19 memory cycles** of bus time. Running it with inputs 9, 7 and 4 in a simulator outputs 12, as expected, and confirms the counts: 12 instructions fetched and 7 data accesses.

Look at the proportion: 7 of the 19 bus cycles, about 37%, are data transfers that delay the next fetch. For programs that do a lot of arithmetic on values in memory, the proportion is higher. This is the bottleneck in numbers.

**What the bottleneck is not.** It is not that memory is too small, and it is not about the speed of secondary storage. It is about the **rate** at which instructions and data can move between the processor and main memory, given that they share one path. Writing "the bottleneck is when the computer runs out of memory" earns nothing.

**How designers reduce the bottleneck.** You should be able to list these, and each one connects to another part of the specification.

- **Cache memory** close to the processor, so that most fetches and data accesses never need the main memory bus at all.
- **Separate instruction and data caches**, so that a fetch and a data access can be served at the same time (a Harvard idea, inside a Von Neumann machine).
- **Wider data buses**, so each transfer moves more bits (for example, fetching several instructions at once).
- **Pipelining and prefetching**, which fetch upcoming instructions while earlier ones are executing, keeping the bus busy with useful work.
- **More registers**, so that values in use are held inside the CPU rather than repeatedly loaded from memory (a central idea of RISC, in the next lesson).

Pause and predict: the LMC has only one general-purpose register, the accumulator. Suppose it had eight registers, so that $a$, $b$ and $c$ could be kept in registers rather than stored to memory and loaded back. Which of the 7 data transfers in the program above could be avoided?

(The three stores `STA A`, `STA B`, `STA C` and the three reads `LDA A`, `ADD B`, `SUB C` would all become register operations, leaving only `STA R`, if the result must be kept in memory. Six of the seven data transfers would disappear.)

# The Harvard architecture
The Harvard architecture takes its name from the **Harvard Mark I**, an electromechanical calculator built by IBM for Howard Aiken at Harvard University and completed in 1944. The Mark I read its instructions from punched paper tape and held its data in separate electromechanical counters. Instructions and data were physically separate, and the name has stuck to any design with that separation.

**The definition.** The Harvard architecture has **physically separate memories for instructions and for data, each with its own set of buses** (its own address bus and data bus). The processor can therefore fetch an instruction from instruction memory **at the same time** as it reads or writes data in data memory.

::: viz svg | The Harvard architecture. Compare it with the Von Neumann diagram: there are now two memories and two separate pairs of buses. Notice that the instruction route needs only one direction on its data bus in a typical embedded system, because the running program reads instructions but does not write them.
<svg viewBox="0 0 640 340" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif" font-size="13">
<rect x="225" y="100" width="190" height="140" rx="10" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="320" y="125" fill="currentColor" text-anchor="middle" font-weight="700">CPU</text>
<text x="320" y="150" fill="currentColor" text-anchor="middle" font-size="12">control unit, ALU</text>
<text x="320" y="170" fill="currentColor" text-anchor="middle" font-size="12">PC, CIR, ACC</text>
<text x="320" y="190" fill="currentColor" text-anchor="middle" font-size="12">instruction MAR/MDR</text>
<text x="320" y="210" fill="currentColor" text-anchor="middle" font-size="12">data MAR/MDR</text>
<rect x="20" y="110" width="140" height="120" rx="10" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="90" y="150" fill="currentColor" text-anchor="middle" font-weight="700">Instruction</text>
<text x="90" y="170" fill="currentColor" text-anchor="middle" font-weight="700">memory</text>
<text x="90" y="195" fill="currentColor" text-anchor="middle" font-size="12">often ROM or flash</text>
<rect x="480" y="110" width="140" height="120" rx="10" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="550" y="150" fill="currentColor" text-anchor="middle" font-weight="700">Data</text>
<text x="550" y="170" fill="currentColor" text-anchor="middle" font-weight="700">memory</text>
<text x="550" y="195" fill="currentColor" text-anchor="middle" font-size="12">RAM</text>
<line x1="225" y1="140" x2="160" y2="140" stroke="currentColor" stroke-width="3"/>
<polygon points="170,134 158,140 170,146" fill="currentColor"/>
<text x="192" y="132" fill="currentColor" text-anchor="middle" font-size="11">address</text>
<line x1="160" y1="200" x2="225" y2="200" stroke="currentColor" stroke-width="3"/>
<polygon points="215,194 227,200 215,206" fill="currentColor"/>
<text x="192" y="222" fill="currentColor" text-anchor="middle" font-size="11">instructions</text>
<line x1="415" y1="140" x2="480" y2="140" stroke="currentColor" stroke-width="3"/>
<polygon points="470,134 482,140 470,146" fill="currentColor"/>
<text x="448" y="132" fill="currentColor" text-anchor="middle" font-size="11">address</text>
<line x1="415" y1="200" x2="480" y2="200" stroke="currentColor" stroke-width="3"/>
<polygon points="470,194 482,200 470,206" fill="currentColor"/>
<polygon points="425,194 413,200 425,206" fill="currentColor"/>
<text x="448" y="222" fill="currentColor" text-anchor="middle" font-size="11">data</text>
<text x="90" y="260" fill="currentColor" text-anchor="middle" font-size="12">instruction buses</text>
<text x="550" y="260" fill="currentColor" text-anchor="middle" font-size="12">data buses</text>
<text x="320" y="300" fill="currentColor" text-anchor="middle" font-size="12">a fetch (left) and a data access (right) can happen in the same cycle</text>
</svg>
:::

**Features and consequences of the separation.**

- **Two address spaces.** Address 20 in instruction memory and address 20 in data memory are different locations. An instruction must say (or the processor must know from the opcode) which memory it means.
- **Simultaneous access.** While the current instruction reads or writes data, the next instruction can be fetched along the instruction buses. The two transfers no longer compete, so the bottleneck caused by contention disappears.
- **The two memories can be different.** This is an advantage that students often miss. Instruction memory is frequently **read-only** (ROM or flash), because the program in an embedded device is fixed, while data memory is read-write RAM. The two memories can also have **different sizes** and **different word lengths**, each suited to its job. The buses can be different widths too.
- **The program cannot easily overwrite itself**, because the data buses cannot normally write to instruction memory. This makes the system more robust and more secure against a class of faults and attacks.

**A real example: the microcontroller in an Arduino Uno.** The Arduino Uno uses a microcontroller from the AVR family (the ATmega328P), which has a Harvard architecture. Its program is held in **32 KB of flash memory**, its working data in **2 KB of SRAM**, and some settings in 1 KB of EEPROM. Its instructions are **16 bits** wide (a few are 32 bits), while its data memory is organised in **8-bit** bytes. The two memories have different technologies, different sizes and different widths, which is exactly the flexibility the Harvard separation allows. A single shared memory would have to suit both jobs at once.

**Advantages of the Harvard architecture.**

- **Faster execution** for the same memory speed, because an instruction fetch and a data access can happen in parallel; the processor does not wait for one transfer to finish before starting the other.
- **Each memory and bus can be optimised for its purpose**: different sizes, word lengths and technologies (for example, non-volatile flash for the program and fast RAM for data).
- **Greater security and reliability**, since data cannot easily be executed and the program is not easily overwritten by accident or by an attacker.
- **Predictable timing**, because fetches never have to wait for data accesses. This matters in real-time embedded systems and in digital signal processing, where a calculation must finish within a fixed time.

**Disadvantages of the Harvard architecture.**

- **More complex and more expensive**: two memories, two sets of buses and a control unit that manages both.
- **Memory cannot be shared flexibly.** If the data memory is full, the spare space in instruction memory cannot be used for data, and the reverse. Memory may be wasted, or a program may not fit even though there is enough memory in total.
- **Less suited to general-purpose computing**: loading a new program, or generating code while running (as a compiler or a just-in-time compiler does), is awkward, because the program must be written into instruction memory, which the data path cannot normally reach. Embedded systems usually need special hardware and procedures to update their flash memory.

**Where the Harvard architecture is used.** Mainly in **embedded systems** and **digital signal processors** (DSPs):

- **Microcontrollers** in appliances, toys, car electronics, remote controls and sensors, where the program is fixed, the data is small and the cost per unit must be low.
- **Digital signal processors** in audio equipment, mobile phone radios, hearing aids, and image and video processing. A DSP repeatedly multiplies a stream of samples by a fixed set of coefficients and adds up the results. It needs to fetch an instruction, a sample and a coefficient every cycle, so some DSPs have more than one data memory as well as an instruction memory.
- Inside **every modern CPU**, in the form of separate level 1 instruction and data caches, which is the subject of the section on contemporary architecture.

Pause and predict: a manufacturer of electric toothbrushes wants a cheap controller with a program that never changes. Would a Von Neumann or a Harvard design suit it better, and which advantage of that design is most relevant?

(Harvard, as used in most microcontrollers: the fixed program can sit in flash while a tiny RAM holds the changing data, and the predictable timing suits a controller. In practice cost is decided by the whole microcontroller design, and both kinds exist, but this is the expected answer.)

# Comparing the two, cycle by cycle
The difference between the architectures is easiest to see by following the buses cycle by cycle. To keep the counting fair, make a simple model and state it clearly, as you would in an exam.

**The model.**
- Each memory transfer, whether an instruction fetch or a data access, takes **one memory cycle**.
- On the **Von Neumann** machine there is one bus, so there is one transfer per cycle.
- On the **Harvard** machine there are two sets of buses, so in one cycle the instruction memory can deliver a fetch **and** the data memory can perform a data access.
- On the Harvard machine, the data access of an instruction happens in the cycle **after** its fetch, overlapping the fetch of the next instruction. (This is the simplest possible overlap: a two-stage pipeline.) We assume the address of the next instruction is known in time, which is true for straight-line code. Branches complicate this, as the pipelining lesson explains.

::: viz steps | The first six instructions of the adding program on both machines, one memory cycle at a time. Step through and count the cycles. On the Von Neumann machine each STA forces an extra cycle in which no instruction can be fetched; on the Harvard machine the write happens alongside the next fetch, so the only extra cycle is at the very end.
**The instructions.** `INP`, `STA A`, `INP`, `STA B`, `INP`, `STA C`. Three of them (the stores) need a data transfer during execution; the three inputs do not touch memory.
--- step
**Von Neumann, cycles 1 to 3.**

| Cycle | Shared bus |
|---|---|
| 1 | fetch `INP` |
| 2 | fetch `STA A` |
| 3 | write A (data) |

The fetch of the next `INP` must wait until cycle 4, because the bus is busy writing A.
--- step
**Von Neumann, cycles 4 to 9.**

| Cycle | Shared bus |
|---|---|
| 4 | fetch `INP` |
| 5 | fetch `STA B` |
| 6 | write B (data) |
| 7 | fetch `INP` |
| 8 | fetch `STA C` |
| 9 | write C (data) |

**Total: 9 cycles** for 6 instructions: 6 fetches plus 3 data transfers, one after another.
--- step
**Harvard, cycles 1 to 4.**

| Cycle | Instruction bus | Data bus |
|---|---|---|
| 1 | fetch `INP` | idle |
| 2 | fetch `STA A` | idle (`INP` has no data transfer) |
| 3 | fetch `INP` | write A (for `STA A`) |
| 4 | fetch `STA B` | idle |

In cycle 3 the write and the next fetch happen **at the same time**.
--- step
**Harvard, cycles 5 to 7.**

| Cycle | Instruction bus | Data bus |
|---|---|---|
| 5 | fetch `INP` | write B |
| 6 | fetch `STA C` | idle |
| 7 | (nothing left to fetch) | write C |

**Total: 7 cycles** for the same 6 instructions: one cycle per fetch, plus one at the end for the final store. The saving grows with every data transfer that can be hidden behind a fetch.
:::

**The whole program.** Applying the same model to all 12 instructions of the adding program: the Von Neumann machine needs $12 + 7 = 19$ cycles. The Harvard machine needs 12 cycles, one per fetch, because every data transfer overlaps the next fetch and the final instruction, `HLT`, has no data transfer. The Harvard machine is faster by a factor of

$$\frac{19}{12} \approx 1.58.$$

**A formula, and a second way to see it.** Let $n$ be the number of instructions executed and let $d$ be the **average number of data transfers per instruction** (here $d = 7/12$). In this model:

- Von Neumann time $= n(1 + d)$ memory cycles, because every fetch and every data transfer takes its own cycle.
- Harvard time $\approx n$ memory cycles (for $d \le 1$), because the data transfers hide behind the fetches.

So the speedup of Harvard over Von Neumann is about $1 + d$. For the adding program, $1 + 7/12 = 19/12 \approx 1.58$, the same answer as counting cycle by cycle. A program in which every instruction touches data ($d = 1$) would run about twice as fast on the Harvard machine; a program that never touches data memory ($d = 0$) would gain nothing.

::: viz plot x=0:1 y=0:25 | Time per instruction, in nanoseconds, against d, the average number of data transfers per instruction, when each memory transfer takes m nanoseconds. The rising line is Von Neumann, m(1 + d); the flat line is Harvard, m. Find d = 0.58 on the horizontal axis (the adding program) and compare the heights of the two lines: the ratio is about 1.58. Then drag m from 10 down to 1, as if a fast cache sat in front of memory, and notice that the gap in nanoseconds shrinks even though the ratio stays the same.
y = m*(1+x)
y2 = m
param m = 10 [1, 12]
:::

**A third view: counting a loop.** Consider a countdown program that inputs $n$ and outputs $n, n-1, \ldots, 0$:

```
        INP
LOOP    OUT
        SUB ONE
        BRP LOOP
        HLT
ONE     DAT 1
```

The loop body (`OUT`, `SUB ONE`, `BRP LOOP`) runs $n + 1$ times, so the program executes $1 + 3(n+1) + 1 = 3n + 5$ instructions, with one data transfer (the read of `ONE`) per pass, $n + 1$ in all. For $n = 3$, that is 14 instructions and 4 data transfers: 18 cycles on Von Neumann and 14 on Harvard (in our model, ignoring the branch delay). Simulating the program for $n = 3$ gives the outputs 3, 2, 1, 0 and confirms both counts. Here $d = 4/14$, so the gain is smaller: about 1.29. A program's mix of instructions decides how much the Harvard design helps.

**The summary comparison table.** This is the table to be able to reproduce in an exam.

| Feature | Von Neumann | Harvard |
|---|---|---|
| Memory for instructions and data | One shared memory | Two physically separate memories |
| Buses | One set (address, data, control) shared by both | Separate sets for instructions and for data |
| Address space | One | Two |
| Fetch and data access at the same time? | No: they take turns on the bus | Yes |
| Speed | Limited by the bottleneck | Faster for the same memory speed |
| Cost and complexity | Simpler and cheaper | More complex and expensive |
| Use of memory | Flexible: any split between program and data | Fixed: spare space in one memory cannot be used by the other |
| Memories can differ in size, width, technology? | No | Yes |
| Typical use | General-purpose computers (main memory of PCs, laptops, servers, phones) | Embedded systems, microcontrollers, DSPs; level 1 caches of modern CPUs |

Pause and predict: in the model above, why does the Harvard machine need one extra cycle at the end of a program whose last instruction is `STA R`, but not one whose last instruction is `HLT`?

(The data transfer of an instruction happens in the cycle after its fetch. If the last instruction writes data, that write needs one more cycle after the last fetch. `HLT` has no data transfer.)

# Contemporary processor architecture
If Harvard is faster, why do laptops and phones not simply use Harvard main memory? And if Von Neumann is flexible, why do they not use it throughout? Modern processors answer both questions at once by using **each architecture where it is strongest**. This combined design is usually called a **modified Harvard architecture**, and it is what the OCR specification means by contemporary processor architecture.

**The structure.**

- **Main memory (RAM) is Von Neumann.** There is one main memory, holding both programs and data in one address space, connected to the processor chip through one memory interface. This keeps the flexibility of a general-purpose computer: the operating system can load any program into any free part of RAM, programs can be generated while running, and memory is shared freely between code and data.
- **The level 1 cache is Harvard.** Each core has **two** separate level 1 caches: an **instruction cache** (L1i) and a **data cache** (L1d), each with its own connection to the core. In a single cycle the core can fetch instructions from the L1i and read or write data in the L1d. This removes the contention at the point where it matters most, closest to the core, where accesses happen every cycle.
- **The level 2 and level 3 caches are usually unified** (Von Neumann style): they hold both instructions and data, so their capacity is shared flexibly between them.

::: viz svg | Contemporary (modified Harvard) architecture. Read it from the core outwards: the Harvard split exists only at level 1, where a fetch and a data access are needed every cycle; below that, instructions and data share the L2 cache, the L3 cache and main memory, as in Von Neumann.
<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif" font-size="13">
<rect x="230" y="15" width="180" height="55" rx="8" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="320" y="40" fill="currentColor" text-anchor="middle" font-weight="700">Core</text>
<text x="320" y="58" fill="currentColor" text-anchor="middle" font-size="11">CU, ALU, registers</text>
<rect x="140" y="105" width="150" height="50" rx="8" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="215" y="127" fill="currentColor" text-anchor="middle" font-weight="700">L1 instruction</text>
<text x="215" y="145" fill="currentColor" text-anchor="middle" font-size="11">cache (L1i)</text>
<rect x="350" y="105" width="150" height="50" rx="8" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="425" y="127" fill="currentColor" text-anchor="middle" font-weight="700">L1 data</text>
<text x="425" y="145" fill="currentColor" text-anchor="middle" font-size="11">cache (L1d)</text>
<line x1="270" y1="70" x2="230" y2="105" stroke="currentColor" stroke-width="2"/>
<line x1="370" y1="70" x2="410" y2="105" stroke="currentColor" stroke-width="2"/>
<text x="215" y="90" fill="currentColor" text-anchor="middle" font-size="11">fetch</text>
<text x="430" y="90" fill="currentColor" text-anchor="middle" font-size="11">load/store</text>
<text x="565" y="135" fill="currentColor" text-anchor="middle" font-size="12" font-weight="700">Harvard</text>
<line x1="215" y1="155" x2="290" y2="190" stroke="currentColor" stroke-width="2"/>
<line x1="425" y1="155" x2="350" y2="190" stroke="currentColor" stroke-width="2"/>
<rect x="200" y="190" width="240" height="40" rx="8" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="320" y="215" fill="currentColor" text-anchor="middle" font-weight="700">L2 cache (unified)</text>
<line x1="320" y1="230" x2="320" y2="250" stroke="currentColor" stroke-width="2"/>
<rect x="170" y="250" width="300" height="40" rx="8" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="320" y="275" fill="currentColor" text-anchor="middle" font-weight="700">L3 cache (unified, shared by cores)</text>
<line x1="320" y1="290" x2="320" y2="310" stroke="currentColor" stroke-width="2"/>
<rect x="140" y="310" width="360" height="40" rx="8" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="320" y="335" fill="currentColor" text-anchor="middle" font-weight="700">Main memory: instructions and data together</text>
<text x="565" y="275" fill="currentColor" text-anchor="middle" font-size="12" font-weight="700">Von Neumann</text>
</svg>
:::

**Why this combination works.** It helps to see the reasoning in two different ways.

*In terms of the bottleneck.* The bottleneck has two parts: contention for one path, and the speed gap between processor and memory. The split L1 caches remove the contention where accesses are most frequent: almost every cycle needs an instruction fetch, and roughly a third of instructions in typical programs also access data. The cache hierarchy removes most of the speed gap, because most accesses hit in a cache and never reach main memory. What remains, the occasional miss that goes all the way to main memory over one shared interface, is rare enough to be acceptable, and the unified memory keeps all the Von Neumann flexibility.

*In terms of what each level needs.* Close to the core, the priority is **speed every cycle**, which a split gives. Further out, the priority is **capacity used efficiently**, which sharing gives: a program with a large, loop-heavy code section can use more of the L2 for instructions, and a data-heavy program can use more for data. A fixed split at L2 or L3 would waste space for one kind of program or the other.

**How the "modification" shows itself.** In a pure Harvard machine, the data path cannot reach instruction memory at all. In a modified Harvard machine, instructions and data are separate only in the L1 caches; underneath, they live in the same main memory. So a program can write bytes as data (for example, a just-in-time compiler writing newly generated machine code) and then execute them as instructions. The processor must make sure the instruction cache does not hold an out-of-date copy of those bytes, which is why such programs, on some processors, must explicitly synchronise the caches before jumping to new code. That small inconvenience is the price of having Harvard speed at the top and Von Neumann flexibility underneath.

**Is it Von Neumann or Harvard, then?** Both, and you should say so. A good exam sentence is: "Contemporary processors use a modified Harvard architecture: main memory is shared by instructions and data, as in Von Neumann, but the level 1 cache is split into separate instruction and data caches, as in Harvard, so that an instruction can be fetched at the same time as data is accessed." Examiners also accept the phrase "a combination of Von Neumann and Harvard architectures" when it is explained in this way.

Pause and predict: a core has a single, unified L1 cache that can handle only one access per cycle. About a third of instructions access data. Roughly what fraction of cycles would be lost compared with a split L1 cache, if the core otherwise completed one instruction per cycle?

(Each data access delays a fetch by one cycle, so about $n(1 + 1/3)$ cycles are needed instead of $n$: a quarter of the time, $\frac{1/3}{4/3} = \frac14$, is spent on the extra accesses. This is exactly why every modern core splits its L1 cache.)

# Other contemporary features
The specification's keyword "contemporary" invites more than the cache arrangement. Modern processors add many features to the basic Von Neumann design, each aimed at **performance** or at **security**. You will not be asked to describe all of them in detail, but naming two or three and explaining what they do is a common way to earn marks in "describe a feature of a contemporary processor" questions.

**Pipelining.** Instead of completing one instruction before starting the next, the processor overlaps the stages: while one instruction executes, the next is decoded and the one after is fetched. This makes the most of the split L1 caches, since the fetch stage and the memory stage of different instructions need the instruction cache and the data cache in the same cycle. (See the pipelining lesson.)

**Multiple cores.** Several complete processing units on one chip, each with its own L1 caches (instruction and data) and usually its own L2, sharing an L3 cache and the main memory. A multicore chip is a set of modified Harvard cores sharing one Von Neumann memory. (See the GPUs, multicore and parallel systems lesson.)

**Branch prediction.** Because pipelines fetch instructions before the previous instructions have finished, the processor must guess which way a branch will go. Modern predictors guess correctly in the large majority of cases, keeping the pipeline full.

**SIMD instructions.** **Single instruction, multiple data**: one instruction performs the same operation on several data items at once, held side by side in a wide register. For example, a 256-bit register can hold eight 32-bit floating-point numbers, and one SIMD add instruction adds eight pairs at once. Adding two arrays of 1,024 such numbers then needs $1024 / 8 = 128$ add instructions instead of 1,024. SIMD was first added to desktop processors for multimedia work (Intel's **MMX** extensions in 1997, later SSE and AVX), because sound, images and video involve doing the same arithmetic to many samples or pixels. ARM processors have an equivalent called NEON. SIMD reduces the number of instructions that must be fetched, which also eases the bottleneck: one fetch now does eight pieces of work.

**Specialised units.** Contemporary chips often include units for particular jobs: floating-point units, encryption instructions (for example for the AES cipher), graphics processing units on the same chip, and neural processing units for machine learning. Each takes work that would need many general instructions and does it with few.

**Memory protection and the no-execute bit.** This is where the security side of the Von Neumann problem is addressed. In a pure Von Neumann machine, any memory location can be executed. A long-standing class of attacks works by tricking a program into storing attacker-supplied bytes in a data area (for example, by sending more input than a buffer was designed to hold) and then making the processor jump to those bytes and execute them as instructions. Modern processors let the operating system mark each **page** of memory with permissions. A page holding data can be marked **non-executable** (the "NX" or "execute disable" bit, sometimes called the XD or XN bit), so that if the PC ever points into it, the processor raises an error instead of running the data. Operating systems also follow a rule often written **W^X**, "write XOR execute": a page may be writable or executable, but not both. In effect, this restores a Harvard-style separation of code and data **logically**, within one physical Von Neumann memory. It is a neat example of the contemporary blend: Von Neumann hardware, with Harvard-like protection enforced by permissions.

**Virtual memory and memory management units.** Each program sees its own address space, translated to physical addresses by hardware. This is covered in the operating systems topic, but it is part of the same story: the single shared memory of Von Neumann is divided, protected and organised by extra hardware.

Pause and predict: which two contemporary features both reduce the number of instruction fetches needed to do a given amount of work? (Think about what changes in the performance equation.)

(SIMD, because one instruction does several operations, and specialised instructions such as AES or the multimedia extensions, for the same reason. Both reduce the instruction count $I$. Pipelining does not reduce the number of fetches; it overlaps them.)

**Putting the contemporary design into one sentence.** A contemporary processor is a Von Neumann machine at the level of main memory, made fast by a hierarchy of caches whose top level is split Harvard-style, by pipelining and branch prediction, by several cores, and by SIMD and specialised instructions, and made safer by memory protection that keeps code and data apart.

# How OCR examines this
Questions on this topic appear on Paper 1 and are usually short: 1 to 6 marks. They fall into a few predictable types.

**Type 1: describe an architecture (2 to 3 marks).** "Describe the Von Neumann architecture." Give the defining features, one per mark: a single memory holds both instructions and data; a single set of buses (one data bus, one address bus) is shared; instructions are fetched and executed one at a time (the stored program concept, fetch-decode-execute). For Harvard: separate memories for instructions and data; separate buses for each; instructions and data can be accessed at the same time.

**Type 2: compare the architectures (3 to 4 marks).** Make each point a **direct comparison**, naming both architectures: "Von Neumann uses one shared memory for instructions and data, whereas Harvard uses separate memories." Then follow through to the consequence: "so Harvard can fetch an instruction while accessing data, whereas Von Neumann must wait." A list of Harvard facts with no mention of Von Neumann is not a comparison.

**Type 3: give a use and justify it (2 marks).** "State one situation where the Harvard architecture would be used and explain why." Embedded systems or DSPs, then the reason that fits: fixed program in ROM or flash; memories sized to purpose; faster, predictable execution for real-time signal processing.

**Type 4: contemporary architecture (2 to 4 marks).** "Explain how contemporary processors make use of both architectures." Main memory shared (Von Neumann); separate L1 instruction and data caches (Harvard); so instruction fetch and data access in parallel near the core, flexibility in RAM. For extra marks, name further contemporary features: pipelining, multiple cores, SIMD, branch prediction.

**Type 5: the bottleneck (2 to 3 marks).** Define it (instructions and data share the bus, so only one can be transferred at a time; the processor waits), and give a way to reduce it (cache, split caches, Harvard, wider buses, more registers, pipelining).

**Type 6: application questions.** You are given a short program or scenario and asked how many memory accesses it needs, or why a given device uses one architecture. Count fetches and data transfers separately, as in this lesson, and state any assumptions.

**The words that earn marks**: "shared memory", "same bus", "stored program", "separate memories", "separate buses", "simultaneously" or "at the same time", "instruction cache and data cache", "embedded", "digital signal processing", "fixed program", "memory can be optimised", "bottleneck".

# Worked examples
::: example d1 | Describe the Von Neumann architecture
Describe two features of the Von Neumann architecture. [2 marks]
--- solution
Any two of the following, each a precise feature:

- A **single memory** stores both the **program instructions and the data**, using one address space. (1 mark)
- A **single set of buses** (one address bus and one data bus) is used to transfer both instructions and data between the CPU and memory, so only one transfer can happen at a time. (1 mark)
- Instructions are fetched from memory and executed **one at a time, in sequence**, using the fetch-decode-execute cycle, controlled by a single control unit. (1 mark)

Note how each point says what is shared. "It has a CPU and memory" would not earn a mark, because every architecture has both.
:::

::: example d2 | Compare Von Neumann and Harvard
Compare the Von Neumann and Harvard architectures. [4 marks]
--- solution
1. Von Neumann uses **one shared memory** for instructions and data, whereas Harvard has **physically separate memories** for instructions and for data. (1 mark)
2. Von Neumann has **one set of buses** shared by instructions and data, whereas Harvard has **separate buses** for each. (1 mark)
3. As a result, Harvard can **fetch an instruction at the same time as** reading or writing data, whereas Von Neumann must do these one after the other, so Harvard avoids the Von Neumann bottleneck and can execute programs faster. (1 mark)
4. Von Neumann is **simpler and cheaper** and can share memory flexibly between program and data, whereas in Harvard the two memories can be **different sizes, word lengths and types** (for example, flash for the program and RAM for data) but unused space in one cannot be used by the other. (1 mark)

Each point names both architectures and says how they differ, which is what "compare" requires.
:::

::: example d2 | Counting memory accesses
An LMC program executes the following instructions in order: `INP`, `STA 50`, `INP`, `ADD 50`, `STA 51`, `LDA 51`, `ADD 51`, `OUT`, `HLT`.

(a) How many memory transfers does it need on a Von Neumann machine? (b) Using the model in this lesson (one transfer per bus per cycle; each data transfer overlaps the next fetch), how many memory cycles does it need on a Harvard machine? (c) Calculate the speedup and explain where it comes from.
--- solution
(a) There are 9 instructions, so **9 fetches**. Data transfers: `STA 50` (write), `ADD 50` (read), `STA 51` (write), `LDA 51` (read), `ADD 51` (read): **5**. `INP`, `OUT` and `HLT` have no data transfer. Total on Von Neumann: $9 + 5 =$ **14** memory cycles.

(b) On Harvard, each data transfer happens on the data bus in the cycle after its instruction's fetch, at the same time as the next fetch. The last instruction is `HLT`, which has no data transfer, so no extra cycle is needed at the end: **9** memory cycles.

(c) Speedup $= 14 / 9 \approx$ **1.56**. Using the formula, $d = 5/9$ and $1 + d = 14/9$. The gain comes entirely from the five data transfers that, on the Von Neumann machine, each occupied the single bus and delayed the next fetch. On the Harvard machine they travel on the separate data bus while the instruction bus fetches the next instruction.

(A simulator running this sequence with inputs 4 and 6 outputs 20: it stores 4, adds 6 to give 10, stores 10, then loads and doubles it. It confirms 9 fetches and 5 data accesses.)
:::

::: example d3 | Choosing an architecture for two products
A company makes two products. Product A is a digital hearing aid, which continuously filters incoming sound samples with a fixed program. Product B is a tablet computer on which users install and run apps. For each product, explain which architecture (Von Neumann, Harvard or modified Harvard) is most suitable. [6 marks]
--- solution
**Product A, the hearing aid: Harvard.**
- Its program is fixed, so it can be held in a separate **non-volatile instruction memory** (flash or ROM), while the changing sound samples sit in a small **data RAM**. Each memory can be sized and built for its job, saving cost, space and power, which matter in a tiny battery-powered device. (B1)
- Filtering sound means repeatedly fetching an instruction and reading samples and coefficients; separate buses let the instruction fetch and the data accesses happen **at the same time**, so each sample is processed faster. (B1)
- The device must keep up with sound in **real time**; because fetches never wait for data transfers, the timing is **predictable**. Its program also cannot easily be overwritten by the data path, improving reliability. (B1)

**Product B, the tablet: modified Harvard (contemporary).**
- Users install new apps, so programs must be **loaded into memory as data** and then executed. This needs a shared main memory in which code and data can be placed flexibly, as in **Von Neumann**. A pure Harvard design, with a fixed instruction memory, would make this impractical. (B1)
- Different apps need very different amounts of space for code and for data; a shared memory lets the operating system allocate it flexibly without waste. (B1)
- For speed, the processor's level 1 cache is **split into instruction and data caches** (Harvard style), so the core can fetch instructions and access data at the same time, reducing the Von Neumann bottleneck, while main memory stays shared. (B1)

The marks go to linking each choice to a feature of the product, not to describing the architectures in general.
:::

::: example d3 | Why the L1 cache is split
A processor core can complete one instruction per cycle when it is not waiting. In a certain program, 30% of instructions read or write data. The designer compares (i) a single unified L1 cache that can perform one access per cycle with (ii) separate L1 instruction and data caches, each performing one access per cycle. Assume every access hits in the L1 cache. Calculate the number of cycles needed for $10^6$ instructions in each case, and the percentage of time saved by the split design.
--- solution
**(i) Unified, one access per cycle.** Each instruction needs one fetch, and 30% also need a data access. All accesses take turns: total accesses $= 10^6 \times (1 + 0.3) = 1.3 \times 10^6$, so about **1,300,000 cycles**.

**(ii) Split.** Fetches use the L1i and data accesses the L1d, in parallel. The core is limited by the one fetch per cycle: about **1,000,000 cycles** (plus one at the end, which is negligible).

**Saving.** $(1.3 - 1.0)/1.3 = 0.3/1.3 \approx 0.231$, so the split design saves about **23%** of the time; equivalently it is $1.3$ times as fast.

This is the Harvard advantage, applied inside a contemporary processor. Real cores go further: they have several pipelines and can fetch several instructions per cycle, which makes the split even more important.
:::

::: stretch | When does Harvard stop helping?
In the model of this lesson, a Harvard machine has one instruction memory and one data memory, each able to perform one transfer per cycle, and the data transfers of an instruction overlap later fetches.

(a) Explain why, for a long program with $n$ instructions and an average of $d$ data transfers per instruction, the Harvard time is approximately $n \times \max(1, d)$ cycles, and the Von Neumann time is $n(1 + d)$ cycles.

(b) Hence show that the speedup of Harvard over Von Neumann is $1 + d$ when $d \le 1$ and $1 + 1/d$ when $d \ge 1$, and find the largest possible speedup and the value of $d$ at which it occurs.

(c) Some DSPs have one instruction memory and **two** data memories. A filter loop needs, per instruction, on average 2 data transfers, which can be spread evenly over the two data memories. Compare the cycles per instruction on a Von Neumann machine, a Harvard machine with one data memory, and the DSP.
--- solution
(a) Over a long program, the instruction memory must perform $n$ fetches, one per cycle, so it is busy for at least $n$ cycles. The data memory must perform $nd$ transfers, one per cycle, so it is busy for at least $nd$ cycles. They work in parallel, so the time is set by whichever is busier: about $\max(n, nd) = n\max(1, d)$ cycles (ignoring a few cycles at the start and end). On Von Neumann, all $n + nd$ transfers share one bus, giving $n(1 + d)$.

(b) If $d \le 1$: speedup $= \dfrac{n(1+d)}{n} = 1 + d$. If $d \ge 1$: speedup $= \dfrac{n(1+d)}{nd} = \dfrac{1+d}{d} = 1 + \dfrac1d$. The first expression increases with $d$ and the second decreases, and both equal 2 at $d = 1$. So the largest speedup is **2**, when **$d = 1$**: exactly one data transfer per instruction keeps both memories busy every cycle. With fewer data transfers, the data memory is sometimes idle; with more, the data memory becomes the new bottleneck.

(c) Per instruction: Von Neumann needs $1 + 2 = 3$ cycles. Harvard with one data memory needs $\max(1, 2) = 2$ cycles, because the data memory must do two transfers. The DSP spreads the two transfers over two data memories, one each, so each memory does one transfer per instruction, and the time is $\max(1, 1, 1) = 1$ cycle. The DSP is 3 times as fast as Von Neumann and twice as fast as plain Harvard for this loop, which is exactly why some DSPs are built with more than one data memory: their workload, multiplying a sample by a coefficient and adding, needs two data values per instruction.
:::

# Common mistakes
- Saying the Von Neumann architecture "has one memory for instructions and another for data". That is Harvard. Von Neumann **shares** one memory.
- Confusing the stored program concept with the Von Neumann architecture. Both architectures store programs in memory; Von Neumann's distinctive feature is that instructions and data share the **same** memory and buses.
- Describing the Von Neumann bottleneck as "running out of memory" or "slow storage". It is the limit caused by instructions and data sharing one bus, so they cannot be transferred at the same time, and the processor waits.
- Writing "Harvard is faster" without saying **why**: separate buses allow an instruction fetch and a data access at the same time.
- Forgetting the Harvard advantage that the two memories can have **different sizes, widths and technologies**.
- Claiming that modern PCs use the Harvard architecture, or that they use pure Von Neumann. They use a **modified Harvard** design: split L1 caches, shared main memory and lower caches.
- Saying the L2 or L3 cache is split into instruction and data caches. Normally only L1 is split; L2 and L3 are unified.
- In a "compare" question, describing only one architecture. Every point must say how the two differ.
- Saying Harvard is used in "computers" with no further detail. Give the specific use: embedded systems, microcontrollers, digital signal processors.
- Counting a memory transfer for `INP`, `OUT` or a branch. In the LMC, these do not read or write data memory during execution.

# Exam technique
- **Describe** questions: one feature per mark, each stated precisely (what is shared or separate, and which buses).
- **Compare** questions: use "whereas" or "but" in every point, naming both architectures; follow each difference with its consequence.
- **Explain why** questions about Harvard speed: mention separate buses, simultaneous fetch and data access, and no waiting.
- For contemporary architecture, the strongest one-sentence answer is: "modified Harvard: shared main memory as in Von Neumann, but separate L1 instruction and data caches as in Harvard, so instructions and data can be accessed simultaneously near the core". Then add a further feature if the marks allow.
- Uses of Harvard: always give a reason that fits the use (fixed program, real-time, small dedicated memories).
- If a question gives a program and asks about memory accesses, list fetches and data transfers in two columns. State your model ("assuming one transfer per bus per cycle") before giving a number.
- Avoid "better" and "worse" without a criterion: better at what? Speed, cost, flexibility, security.

# Board notes
- OCR H446, Component 01, 1.1.1 (e): "Von Neumann, Harvard and contemporary processor architecture." This lesson covers all three. The AS specification H046 has the same content.
- OCR expects contemporary architecture to mean the combination of the two (split instruction and data caches with a shared main memory) and also accepts further features of modern processors such as pipelining, multiple cores and SIMD.
- AQA 7517 section 4.7.3.2 covers the stored program concept and the Von Neumann and Harvard architectures, and AQA asks specifically about Harvard in embedded systems and DSPs. AQA does not use the phrase "contemporary architecture", but the content overlaps.
- OCR GCSE J277 covers only the Von Neumann architecture and its registers; the Harvard comparison and the contemporary blend are A-level content.
- At university, the same ideas reappear as the "memory wall", split L1 caches, cache coherence between instruction and data caches, and the distinction between architecture (the instruction set the programmer sees) and microarchitecture (how it is built). Note that "architecture" in university courses usually means the instruction set architecture, a slightly different sense from OCR's.

# Connections
- CPU components and the fetch-decode-execute cycle: the registers and buses that the two architectures arrange differently.
- Processor performance factors: cache memory and the memory hierarchy, which are the main defence against the Von Neumann bottleneck.
- Pipelining: overlaps fetch with execute, which needs simultaneous instruction and data access, the Harvard idea.
- CISC versus RISC: RISC's large register file and load/store design reduce data traffic on the bus, another attack on the bottleneck.
- GPUs and multicore and parallel systems: SIMD and many cores, as contemporary features.
- RAM, ROM and virtual storage: why embedded instruction memories are often ROM or flash.
- Operating systems: memory management, paging and protection, which give a Von Neumann memory Harvard-like separation of code and data.

# Summary
- The stored program concept: instructions are stored in memory as binary, like data, and fetched and executed in turn. It made general-purpose computers possible.
- Von Neumann: one memory holds instructions and data; one set of buses carries both; instructions executed in sequence. Simple, cheap, flexible.
- The Von Neumann bottleneck: instructions and data share one bus, so they cannot be transferred at the same time, and the processor waits; made worse by memory being slower than the processor.
- Harvard: separate memories and separate buses for instructions and data, so a fetch and a data access happen simultaneously. Faster and more predictable; the memories can differ in size, width and type; but more complex, less flexible, and memory cannot be shared.
- Harvard is used in embedded systems, microcontrollers and digital signal processors.
- In the simple model of this lesson, Harvard's speedup over Von Neumann is $1 + d$ for $d$ data transfers per instruction ($d \le 1$), at most 2.
- Contemporary processors use a modified Harvard architecture: split L1 instruction and data caches, unified L2 and L3 caches and a shared main memory. They add pipelining, multiple cores, branch prediction, SIMD and memory protection such as the no-execute bit.

# Sources
- OCR, A-level Computer Science specification H446, Component 01, section 1.1.1 (e): "Von Neumann, Harvard and contemporary processor architecture".
- Physics and Maths Tutor, OCR Computer Science A level notes, 1.1.1 "Structure and Function of the Processor" (advanced notes), section on Von Neumann, Harvard and contemporary processor architecture.
- Craig 'n' Dave, OCR A Level SLR01 videos on processor architecture, and the free H446 cheat sheet for section 1.1.
- Isaac Computer Science (now Ada Computer Science), topic pages on computer architecture and the Von Neumann model.
- J. von Neumann, *First Draft of a Report on the EDVAC*, 1945; J. Backus, "Can programming be liberated from the von Neumann style?", Turing Award lecture, Communications of the ACM, 1978 (the origin of the term "Von Neumann bottleneck").
- J. L. Hennessy and D. A. Patterson, *Computer Architecture: A Quantitative Approach*, chapter 2 and appendix B (split instruction and data caches, the memory hierarchy).
- Microchip, ATmega328P datasheet, memory organisation chapter (flash program memory, SRAM data memory, Harvard architecture), for the Arduino Uno example.
- N. Nisan and S. Schocken, *From Nand to Tetris*, chapter 5 (the Hack computer, a Harvard design with separate instruction and data memories).

# Retrieval
Q: State the stored program concept.
A: Program instructions are stored in main memory, in binary like data, and are fetched and executed one at a time by the processor.
Q: What is the defining feature of the Von Neumann architecture?
A: Instructions and data are stored in the same memory and travel over the same set of buses.
Q: What is the defining feature of the Harvard architecture?
A: Instructions and data are stored in physically separate memories, each with its own buses.
Q: Define the Von Neumann bottleneck.
A: The performance limit caused by instructions and data sharing one bus, so only one can be transferred at a time and the processor must wait.
Q: Give two advantages of the Harvard architecture.
A: An instruction can be fetched at the same time as data is accessed, so execution is faster; and each memory can be a different size, width and type, suited to its job.
Q: Give two advantages of the Von Neumann architecture.
A: It is simpler and cheaper; and memory is shared flexibly between program and data, so new programs can be loaded easily.
Q: Where is the Harvard architecture typically used?
A: Embedded systems and microcontrollers, and digital signal processors.
Q: What is contemporary (modified Harvard) architecture?
A: Main memory and the L2 and L3 caches are shared by instructions and data, as in Von Neumann, but the L1 cache is split into instruction and data caches, as in Harvard.
Q: What does SIMD stand for, and what does it do?
A: Single instruction, multiple data: one instruction performs the same operation on several data items at once.
Q: What does the no-execute (NX) bit do?
A: It marks a page of memory as data that must not be executed, so the processor raises an error if the program counter points into it.
Q: In this lesson's model, what is the greatest possible speedup of Harvard over Von Neumann, and when?
A: 2, when there is exactly one data transfer per instruction.

# Questions
::: q mcq d1 id=arch-01 sec=1
In the sense used by the OCR specification, what does a processor's architecture (Von Neumann or Harvard) describe?
- [ ] The number of cores on the chip
- [ ] The clock speed and cache size
- [x] How instructions and data are stored in memory and transferred to and from the processor
- [ ] The programming language the processor runs
- [ ] Whether the processor uses RISC or CISC instructions
--- explanation
Von Neumann and Harvard differ in whether instructions and data share memory and buses. Cores, clock speed and cache size are performance factors; RISC and CISC describe the instruction set, a different topic.
:::

::: q mcq d1 id=arch-02 sec=2
Which statement best describes the stored program concept?
- [ ] Programs are stored permanently on the hard disk and never loaded into memory.
- [x] Program instructions are held in main memory, in binary like data, and are fetched and executed in sequence.
- [ ] Programs are stored by physically rewiring the processor.
- [ ] Data is stored in the processor's registers and programs in the cache.
- [ ] Each program has its own dedicated processor.
--- explanation
The stored program concept replaced rewiring: the program is just binary in memory. Programs on disk must be loaded into memory before they run.
:::

::: q mcq d2 id=arch-03 sec=2 kind=detail
Which statement about the stored program concept and the two architectures is correct?
- [ ] Only the Von Neumann architecture uses the stored program concept.
- [ ] Only the Harvard architecture uses the stored program concept.
- [x] Both store their programs in memory; Von Neumann's distinctive feature is that program and data share the same memory and buses.
- [ ] Neither stores programs in memory; programs are held in registers.
- [ ] The stored program concept means data cannot be changed while a program runs.
--- explanation
A Harvard machine stores its program in (separate) instruction memory, so it too uses stored programs. The difference is sharing versus separation.
:::

::: q mcq d1 id=arch-04 sec=3
In the Von Neumann architecture, which of these is shared between instructions and data?
- [ ] Only the control unit
- [ ] Only the ALU
- [x] The main memory and the buses that connect it to the CPU
- [ ] Nothing: instructions and data are kept completely separate
- [ ] Only the cache
--- explanation
One memory and one set of buses (address and data) serve both instructions and data. Keeping them completely separate is Harvard.
:::

::: q numeric d1 id=arch-05 sec=3 kind=detail answer=2 tol=0
On a Von Neumann machine, how many separate memory transfers are needed to fetch and execute the LMC instruction `ADD 30`?
--- explanation
**2**: one to fetch the instruction 130, and one during execution to read the value at address 30. They use the same buses, one after the other.
:::

::: q mcq d2 id=arch-06 sec=3
Which is an advantage of the Von Neumann architecture over the Harvard architecture?
- [ ] Instructions and data can be fetched at the same time.
- [ ] The instruction memory can be read-only.
- [x] Memory can be allocated flexibly between programs and data, and new programs can be loaded easily.
- [ ] It avoids the bottleneck between processor and memory.
- [ ] Each memory can have a different word length.
--- explanation
Shared memory means no fixed split, and loading a program is just writing data. The other options describe Harvard advantages, or the reverse of Von Neumann's main drawback.
:::

::: q mcq d2 id=arch-07 sec=4
Which is the best definition of the Von Neumann bottleneck?
- [ ] The processor has too few registers to hold a program.
- [ ] Secondary storage is too slow to load programs quickly.
- [x] Instructions and data share one bus, so they cannot be transferred at the same time, and the processor must wait for memory transfers.
- [ ] Main memory is too small to hold both instructions and data.
- [ ] The control unit can decode only one instruction at a time.
--- explanation
The bottleneck is about the rate of transfer over the shared route, not about memory size or storage speed.
:::

::: q numeric d2 id=arch-08 sec=4 answer=19 tol=0
The adding program in this lesson (`INP`, `STA A`, `INP`, `STA B`, `INP`, `STA C`, `LDA A`, `ADD B`, `SUB C`, `STA R`, `OUT`, `HLT`) is run on a Von Neumann machine. How many memory transfers (fetches plus data transfers) does it make?
--- explanation
12 fetches plus 7 data transfers (four stores and three reads) $=$ **19**.
:::

::: q mcq d2 id=arch-09 sec=4 kind=detail
Who coined the term "Von Neumann bottleneck", and in what context?
- [ ] John von Neumann, in the EDVAC report of 1945
- [ ] Alan Turing, in his 1936 paper on computable numbers
- [x] John Backus, in his 1977 Turing Award lecture
- [ ] Howard Aiken, when designing the Harvard Mark I
- [ ] Gene Amdahl, in his 1967 paper on parallel computing
--- explanation
Backus, the creator of FORTRAN, used the phrase in his Turing Award lecture. Von Neumann described the architecture; Amdahl is known for his law on parallel speedup.
:::

::: q mcq d2 id=arch-10 sec=4
Which of these does **not** reduce the effect of the Von Neumann bottleneck?
- [ ] Adding cache memory close to the processor
- [ ] Splitting the level 1 cache into instruction and data caches
- [ ] Giving the processor more registers so fewer values are loaded from memory
- [x] Increasing the capacity of the hard disk
- [ ] Widening the data bus
--- explanation
Disk capacity has nothing to do with the processor-memory route. The others either avoid trips to main memory or move more per transfer.
:::

::: q mcq d1 id=arch-11 sec=5
What is the defining feature of the Harvard architecture?
- [ ] It has more than one core.
- [x] It has physically separate memories and buses for instructions and for data.
- [ ] It stores programs on punched tape.
- [ ] It uses a single memory with a very wide bus.
- [ ] It cannot run stored programs.
--- explanation
Separate memories with their own buses. The Harvard Mark I happened to use punched tape, but that is not what defines the architecture today.
:::

::: q mcq d2 id=arch-12 sec=5 kind=detail
Which advantage of the Harvard architecture is shown by a microcontroller that has 32 KB of flash for its program and 2 KB of SRAM for its data?
- [ ] Instructions can be changed easily by the running program.
- [x] The two memories can have different sizes and technologies, each suited to its job.
- [ ] Program and data can share spare memory flexibly.
- [ ] It uses only one address space.
- [ ] It has no need for a program counter.
--- explanation
Different sizes and technologies (non-volatile flash for code, fast RAM for data) are possible only because the memories are separate. Flexible sharing and one address space are Von Neumann features.
:::

::: q mcq d2 id=arch-13 sec=5
Which is a disadvantage of the Harvard architecture?
- [ ] It suffers more from the bottleneck than Von Neumann.
- [ ] It cannot fetch and access data in the same cycle.
- [x] Unused space in the instruction memory cannot be used for data, and the design is more complex and costly.
- [ ] Its program memory must be volatile.
- [ ] It cannot be used in embedded systems.
--- explanation
Separate memories are fixed in size and need two sets of buses. Harvard is widely used in embedded systems, and its program memory is often non-volatile.
:::

::: q mcq d2 id=arch-14 sec=5 kind=detail
Why are digital signal processors commonly built with a Harvard architecture?
- [ ] Because they need to install new apps frequently
- [ ] Because a shared memory is cheaper
- [x] Because they repeatedly fetch instructions while reading samples and coefficients, and separate buses let these transfers happen at the same time, with predictable timing
- [ ] Because they have no data to process
- [ ] Because Harvard machines do not need a clock
--- explanation
Signal processing loops need an instruction and data every cycle, in real time. Installing apps is a reason to prefer a shared memory.
:::

::: q numeric d2 id=arch-15 sec=6 answer=12 tol=0
Using this lesson's model (one transfer per bus per cycle; each data transfer overlaps the next fetch), how many memory cycles does the 12-instruction adding program need on a Harvard machine?
--- explanation
One cycle per fetch, with all 7 data transfers hidden behind later fetches, and no extra cycle at the end because the last instruction, `HLT`, has no data transfer: **12**.
:::

::: q numeric d3 id=arch-16 sec=6 answer=1.25 tol=0.001
A program executes 800 instructions, of which 200 each make one data transfer and the rest make none. Using this lesson's model, what is the speedup of a Harvard machine over a Von Neumann machine? (Ignore any cycle at the end.)
--- explanation
$d = 200/800 = 0.25$. Von Neumann needs $800 + 200 = 1000$ cycles; Harvard about 800. Speedup $= 1000/800 = 1 + d =$ **1.25**.
:::

::: q mcq d3 id=arch-17 sec=6 kind=detail
In this lesson's model, a Harvard machine needs one extra memory cycle at the end of a program when:
- [ ] the program contains a branch
- [ ] the program has more than 10 instructions
- [x] the last instruction executed makes a data transfer
- [ ] the first instruction is `INP`
- [ ] there are more data transfers than fetches in the first three cycles
--- explanation
An instruction's data transfer happens in the cycle after its fetch. If the last instruction writes or reads data, that needs one more cycle with nothing left to fetch.
:::

::: q mcq d2 id=arch-18 sec=7
How do contemporary processors combine the two architectures?
- [ ] They use Harvard main memory and a Von Neumann L1 cache.
- [x] Main memory is shared by instructions and data (Von Neumann), but the L1 cache is split into instruction and data caches (Harvard).
- [ ] They switch between the two depending on the program.
- [ ] Each core uses a different architecture.
- [ ] They use pure Harvard throughout, with separate RAM chips for code.
--- explanation
This is the modified Harvard design. The split is at the top of the hierarchy, where speed matters; the sharing is in RAM, where flexibility matters.
:::

::: q mcq d2 id=arch-19 sec=7 kind=detail
In a typical contemporary processor, which caches are split into separate instruction and data caches?
- [x] Only the level 1 cache
- [ ] Only the level 3 cache
- [ ] Levels 2 and 3 but not level 1
- [ ] All levels
- [ ] None
--- explanation
L1 is split (L1i and L1d). L2 and L3 are normally unified, so their capacity can be shared between code and data.
:::

::: q numeric d3 id=arch-20 sec=7 answer=23.1 tol=0.2
A core completes one instruction per cycle when not waiting. 30% of instructions access data, and all accesses hit in L1. What percentage of time does a split L1 cache save compared with a unified L1 cache that handles one access per cycle? Give your answer to 1 decimal place.
--- explanation
Unified: $1.3$ cycles per instruction. Split: 1 cycle. Saving $= 0.3/1.3 \approx 0.2308$, so **23.1%**.
:::

::: q numeric d2 id=arch-21 sec=8 answer=128 tol=0
A SIMD add instruction adds eight pairs of 32-bit numbers at once. How many such instructions are needed to add two arrays of 1,024 numbers element by element?
--- explanation
$1024 / 8 =$ **128**, instead of 1,024 ordinary add instructions.
:::

::: q mcq d2 id=arch-22 sec=8
What is the purpose of marking a page of memory as non-executable (the NX bit)?
- [ ] To make the page load faster from disk
- [ ] To stop the page being read
- [x] To stop data in that page being executed as instructions, giving Harvard-like protection inside a shared Von Neumann memory
- [ ] To split the page between the L1 instruction and data caches
- [ ] To prevent the page being written to
--- explanation
NX stops execution, not reading or writing. Together with "write XOR execute" it keeps code and data logically apart, defending against attacks that place instructions in data areas.
:::

::: q mcq d1 id=arch-23 sec=9
An exam question says "Compare the Von Neumann and Harvard architectures [4]". Which answer style is most likely to earn full marks?
- [ ] A detailed description of the Harvard architecture only
- [ ] A labelled diagram of the CPU with no explanation
- [x] Four points, each stating how the two differ (for example "Von Neumann shares one memory, whereas Harvard has separate memories") and its consequence
- [ ] A list of the registers in the CPU
- [ ] A history of John von Neumann's life
--- explanation
"Compare" requires each point to address both architectures. Describing one only, or listing registers, does not compare.
:::

::: q written d2 id=arch-24 sec=5 marks=4
Describe the Harvard architecture and give one situation in which it is used, explaining why it is suitable.
--- markscheme
- B1 Instructions and data are stored in physically separate memories.
- B1 Separate buses (address and data) are used for instructions and for data.
- B1 So an instruction can be fetched at the same time as data is read or written, making execution faster.
- B1 A suitable use with a matching reason, for example embedded systems / microcontrollers, because the program is fixed and can be held in its own ROM or flash while data uses a small RAM; or DSPs, because real-time processing needs an instruction and data every cycle.
--- model
In the Harvard architecture, the program instructions and the data are held in physically separate memories, each connected to the processor by its own address and data buses. Because the routes are separate, the processor can fetch the next instruction while the current instruction reads or writes data, so it does not wait for a single shared bus, and programs execute faster. It is used in embedded systems such as the microcontroller in a washing machine: the program never changes, so it can be stored in its own flash memory, while the small amount of changing data is stored in a separate RAM, each memory sized for its purpose.
--- explanation
The use must come with a reason connected to a feature of Harvard; "used in embedded systems" alone earns no more than half of that mark.
:::

::: q written d3 id=arch-25 sec=7 marks=5
Explain how a contemporary processor combines features of the Von Neumann and Harvard architectures, and why this combination gives better overall performance and flexibility than either architecture alone.
--- markscheme
- B1 Main memory (RAM) stores both instructions and data and is reached through a shared interface, as in Von Neumann.
- B1 The level 1 cache is split into a separate instruction cache and data cache, as in Harvard (L2/L3 usually unified).
- B1 The split L1 caches allow an instruction fetch and a data access in the same cycle, reducing the Von Neumann bottleneck where accesses are most frequent.
- B1 The shared main memory keeps flexibility: programs can be loaded or generated as data and memory is allocated freely between code and data; a pure Harvard design could not do this easily.
- B1 Most accesses hit in the caches, so the rare trips to the shared main memory have little effect on performance / further contemporary features (pipelining, multiple cores, SIMD) build on this.
--- model
A contemporary processor uses a modified Harvard architecture. Its main memory is a single shared store holding both programs and data, as in the Von Neumann architecture, but each core's level 1 cache is split into an instruction cache and a data cache, as in the Harvard architecture, while the L2 and L3 caches are unified. Close to the core, an instruction is needed almost every cycle and data often, so the split L1 caches let the core fetch an instruction and access data at the same time, removing the contention for one bus at the point where it would hurt most. Further from the core, the shared memory keeps Von Neumann's flexibility: the operating system can load any program into memory as data and then run it, and space is shared between code and data as each program needs. Because most accesses hit in the caches, the occasional access to the shared main memory costs little, so the processor gets close to Harvard speed with Von Neumann flexibility. Pipelining and multiple cores build on this, since each pipeline stage and each core can use its own instruction and data caches.
--- explanation
The fourth and fifth marks are for explaining why the combination is better, not just describing it.
:::

::: q written d3 id=arch-26 sec=6 marks=4
A program executes 10 LMC instructions: `INP`, `STA 40`, `INP`, `STA 41`, `LDA 40`, `ADD 41`, `ADD 41`, `STA 42`, `OUT`, `HLT`. Calculate the number of memory cycles it needs on a Von Neumann machine and on a Harvard machine, using the model that each bus carries one transfer per cycle and each data transfer overlaps the next fetch. Hence state the speedup and explain the difference.
--- markscheme
- M1 Counts 10 fetches and 6 data transfers (`STA 40`, `STA 41`, `LDA 40`, `ADD 41`, `ADD 41`, `STA 42`).
- A1 Von Neumann $= 10 + 6 = 16$ cycles.
- A1 Harvard $= 10$ cycles (last instruction `HLT` has no data transfer, so no extra cycle); speedup $16/10 = 1.6$.
- B1 Explanation: on Von Neumann each data transfer uses the shared bus and delays the next fetch; on Harvard data transfers use the separate data bus at the same time as fetches.
--- model
There are 10 instructions, so 10 fetches. The data transfers are the three stores and the three reads (`LDA 40`, `ADD 41` twice), six in all; `INP`, `OUT` and `HLT` make none. On a Von Neumann machine every transfer uses the same bus in turn: $10 + 6 = 16$ cycles. On a Harvard machine each data transfer takes place on the data bus in the cycle after its fetch, while the instruction bus fetches the next instruction, so the time is one cycle per fetch, 10 cycles, with no extra cycle at the end because `HLT` has no data transfer. The speedup is $16 / 10 = 1.6$, because the six data transfers no longer hold up the instruction fetches. (Simulated with inputs 3 and 5, the program outputs 13 and makes exactly 10 fetches and 6 data transfers.)
--- explanation
Credit an answer of 11 Harvard cycles only if the student explicitly assumes a fill cycle at the start and states it; the model in the question gives 10.
:::
