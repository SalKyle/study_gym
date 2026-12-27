---
id: ocs.1-1-processors-input-output-and-.cisc-versus-risc
title: CISC versus RISC
version: 1
updated: 2026-12-27
minutes: 100
---
# Objectives
- Explain what an instruction set is, and how the design of the instruction set affects the processor, the compiler and the programs it runs.
- Describe the features of a complex instruction set computer (CISC) and a reduced instruction set computer (RISC), and explain the reasoning behind each design.
- Write the same task in a CISC style and a RISC style, and compare the number of instructions, the clock cycles and the size of the code.
- Use the performance equation, time = instructions × cycles per instruction ÷ clock speed, to explain the CISC and RISC trade-off and to compare processors numerically.
- Explain why RISC processors are easier to pipeline, and why a load/store design with many registers reduces memory traffic.
- Show, with the Little Man Computer, how a complex operation such as multiplication can be built from a small set of simple instructions, and count the instructions it executes.
- Describe the uses of CISC and RISC processors today, including phones, laptops, servers and embedded systems, and explain why modern designs blur the distinction.
- Answer OCR H446 questions on CISC and RISC, including "compare", "explain" and "evaluate" questions, with precise, mark-earning language.

# Prerequisites
- CPU components and the fetch-decode-execute cycle: registers, buses, the control unit, and the Little Man Computer.
- Processor performance factors: clock speed, cycles per instruction and the performance equation.
- Pipelining: the idea of overlapping fetch, decode and execute, and what causes the pipeline to stall or be flushed.
- Von Neumann, Harvard and contemporary architectures: the Von Neumann bottleneck and why memory traffic matters.

# Why instruction sets matter
A processor does not understand Python, Java or even assembly language. It understands only its **instruction set**: the fixed list of machine code instructions that its control unit can decode and execute. Every program, however large, is eventually turned into a sequence of these instructions. So the design of the instruction set shapes everything above it: how compilers work, how large programs are, how fast they run and how much power the processor uses.

There have been two broad philosophies about how to design an instruction set.

- **CISC (complex instruction set computer)**: provide a **large** set of instructions, many of them **powerful and complex**, each of which may do several things (for example, read two values from memory, multiply them and write the result back) and may take many clock cycles. The aim is to do as much as possible per instruction, so that programs need **fewer instructions**.
- **RISC (reduced instruction set computer)**: provide a **small** set of **simple** instructions, each doing one basic thing and designed to complete in **about one clock cycle**. The aim is to make each instruction fast and the hardware simple, accepting that programs need **more instructions**.

This sounds like a contest with a winner, and for much of the 1980s and 1990s it was argued like one. The truth is more interesting. Both approaches are trying to reduce the same quantity, the execution time, but they attack different terms of the performance equation. CISC reduces the number of instructions; RISC reduces the cycles per instruction and makes a faster clock and pipelining easier. Today the most widely used CISC family (Intel and AMD's x86) translates its complex instructions into simple, RISC-like operations inside the chip, while RISC families (ARM, RISC-V) have added some more complex instructions. Understanding why tells you a great deal about how real processors work.

The topic is OCR H446 section 1.1.2 (a): "The differences between and uses of CISC and RISC processors." It is A-level only (not in the AS course). Questions on Paper 1 typically ask you to describe one or both, compare them, explain why RISC is suited to pipelining, or say which would suit a given device. Strong answers do two things that weak answers do not: they explain each feature in terms of **what it costs and what it saves**, and they link the choice to the device (power, cost, code size, performance).

Pause and predict: a CISC processor has a single instruction that multiplies two numbers in memory and stores the result. A RISC processor needs four instructions for the same job. Which processor will finish the job sooner? What else would you need to know before answering?

# What an instruction set is
An **instruction set** (or **instruction set architecture**, ISA) is the complete set of machine code instructions that a processor can execute, together with the rules for how they are encoded and what they do. It is the contract between hardware and software: any program written for the instruction set will run on any processor that implements it, whoever made it and however it is built inside.

Each machine code instruction has two parts, as you saw in the LMC.

- The **opcode** says which operation to perform (add, load, branch).
- The **operand** (or operands) says what to perform it on: a register, a memory address, or a value written into the instruction itself. How the operand is interpreted is the **addressing mode**: immediate (the operand is the value), direct (the operand is the address of the value), indirect (the operand is the address of the address), or indexed (the address is the operand plus an index register). Addressing modes are covered fully in section 1.4 of the specification.

An instruction set designer must decide, among other things:

1. **How many instructions** to provide, and how powerful each one is.
2. **Which instructions may access memory.** May an add instruction take one of its operands straight from memory, or must every value first be loaded into a register?
3. **How many addressing modes** to support.
4. **How instructions are encoded**: are all instructions the same length (for example, always 32 bits), or does the length vary with the instruction?
5. **How many registers** the programmer can use.

The LMC gives one answer to each: about ten instructions, arithmetic that reads memory directly (`ADD 21` adds the value at address 21), one addressing mode (direct), every instruction three decimal digits long, and a single register (the accumulator). Real processors answer these questions in two contrasting ways, and those two answers are CISC and RISC.

**A useful distinction: architecture and implementation.** The instruction set is what a programmer or compiler sees. How the processor carries out those instructions (its pipeline, caches, how its control unit works) is the **implementation**, sometimes called the **microarchitecture**. Two processors with the same instruction set can be built in completely different ways: an x86 laptop chip and an x86 server chip run the same programs, but the server chip has many more cores and far more cache. Keeping these two levels apart will help you understand the modern convergence of CISC and RISC later in this lesson.

# CISC: the complex instruction set computer
**The features of CISC.** These are the points to learn, because examiners look for them.

- **A large instruction set**, often hundreds of instructions, including **complex, specialised instructions** that each carry out a multi-step task: for example, copying a whole block of memory, searching a string, or evaluating a polynomial.
- **Instructions can operate directly on memory.** An arithmetic instruction may read an operand from memory, perform the operation and write the result back to memory, all as one instruction.
- **Many addressing modes**, so that an operand can be specified in many different ways.
- **Variable-length instructions**: simple instructions are short and complex ones are long. On x86, an instruction can be anything from 1 to 15 bytes.
- **Instructions take a varying number of clock cycles**, often many, because a complex instruction does several things in sequence.
- **Fewer general-purpose registers** (classic x86 had eight), because values can be used directly from memory.
- **A microprogrammed control unit**: complex instructions are usually carried out by a sequence of simpler internal steps, called **microcode**, stored in a small memory inside the control unit. Decoding a CISC instruction means looking up and running its micro-program.
- **More of the work is done by the hardware**, so the compiler has less to do and programs are **shorter**: fewer instructions and fewer bytes of machine code.

**Why CISC made sense when it was invented.** The leading designs of the 1960s and 1970s (the IBM System/360 family from 1964, the DEC VAX from 1977, the Intel 8086 from 1978) were shaped by three facts of their time.

1. **Memory was expensive and small.** A program that fitted in fewer bytes saved real money. Complex instructions packed a lot of work into a few bytes, so programs were compact.
2. **Memory was slow compared with the processor.** Every instruction had to be fetched. Fewer, more powerful instructions meant fewer fetches.
3. **Much programming was done in assembly language, and compilers were simple.** Instructions that matched high-level operations closely (a "case" instruction, a loop instruction, a polynomial instruction) made assembly programming easier and narrowed what designers called the **semantic gap** between high-level languages and machine code.

**A CISC example you can check.** On x86, the single instruction `rep movsb` copies a whole block of bytes from one place in memory to another, however many bytes there are. It is encoded in just **2 bytes**. Behind those 2 bytes, the processor repeats a load, a store, two address increments and a counter decrement for every byte copied. This is the CISC idea in its purest form: a short instruction that triggers a long sequence of work. The DEC VAX went further still, with an instruction (`POLY`) that evaluated an entire polynomial.

**A more everyday example.** Compiling a C function that adds up an array, with the standard GNU compiler for x86, produces this loop (Intel syntax, with the encoded length of each instruction checked by assembling it):

```
loop:   add  edx, [rax]       ; 2 bytes: add the value in memory at address rax to edx
        add  rax, 4           ; 4 bytes: move to the next 4-byte element
        cmp  rax, rcx         ; 3 bytes: reached the end?
        jne  loop             ; 2 bytes: if not, repeat
```

The first instruction reads memory **and** adds, in one instruction. That memory operand is a typical CISC feature: no separate load is needed.

**The costs of CISC.**

- **Complex hardware.** Decoding hundreds of instructions of varying lengths, with many addressing modes, needs a large and complicated control unit. That takes chip area, design effort and power.
- **Many cycles per instruction**, and different instructions take very different numbers of cycles. This makes **pipelining difficult**, as we shall see: an assembly line works best when every job takes the same time.
- **Underused instructions.** Studies of real programs in the 1970s found that compilers used a small fraction of the available instructions most of the time; many complex instructions were rarely used, yet the hardware to support them was always there, costing area and power and slowing the common case.
- **Higher power consumption**, mainly because of the complex decoding and control logic.

Pause and predict: why might a variable-length instruction set make it harder to fetch the **next** instruction quickly?

(The processor cannot know where the next instruction starts until it has worked out how long the current one is, which requires at least partly decoding it. With fixed-length instructions, the next instruction always starts a fixed number of bytes later.)

# RISC: the reduced instruction set computer
**Where RISC came from.** In the late 1970s and early 1980s, three research projects asked what would happen if the instruction set were made deliberately simple: the **IBM 801**, led by John Cocke from 1975; the **Berkeley RISC** project led by David Patterson (whose RISC I chip appeared in 1982); and the **Stanford MIPS** project led by John Hennessy. Their argument was that by keeping only the simple instructions that programs actually used, and making those very fast, the processor would run real programs faster overall. The idea was so successful that Hennessy and Patterson received the 2017 Turing Award, the highest honour in computer science, for it. The ARM processor, designed at Acorn Computers in Cambridge and first produced in 1985, was one of the earliest commercial RISC designs, and its descendants are now in almost every mobile phone.

**The features of RISC.** Again, these are the points to learn.

- **A small set of simple instructions**, each doing one basic operation.
- **Each instruction is designed to execute in one clock cycle** (more precisely, a pipelined RISC processor aims to complete about one instruction per cycle).
- **A load/store architecture**: only dedicated **load** and **store** instructions access memory. All arithmetic and logic works on values in **registers**. To add a value in memory you must first load it into a register.
- **Many general-purpose registers** (typically 32, as in MIPS and RISC-V, or 31 in 64-bit ARM), so values can be kept in registers instead of being loaded and stored repeatedly.
- **Fixed-length instructions** (typically 32 bits) in a small number of simple **formats**, with fields in the same positions, so decoding is quick.
- **Few, simple addressing modes.**
- **A hardwired control unit**: because the instructions are simple, the control unit can be built directly from logic gates rather than running microcode, which is faster.
- **More work for the compiler**: complex operations must be built from sequences of simple instructions, and the compiler must use the registers well and order instructions to keep the pipeline busy. Programs contain **more instructions** and usually **more bytes** of machine code.
- **Simpler hardware**, which means **less chip area, lower power consumption and lower cost**, and leaves room on the chip for more registers, larger caches or more cores.

::: viz svg | Instruction formats compared. Look at the boundaries: every RISC-V instruction is exactly 32 bits, with the register fields always in the same places, so the decoder can read them before it even knows what the instruction is. An x86 instruction can be anywhere from 1 to 15 bytes, so the processor must work out each instruction's length before it can find the next one.
<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif" font-size="12">
<text x="20" y="28" fill="currentColor" font-weight="700" font-size="13">RISC (RISC-V register format): always 32 bits</text>
<rect x="20" y="40" width="112" height="40" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="76" y="58" fill="currentColor" text-anchor="middle">funct7</text>
<text x="76" y="73" fill="currentColor" text-anchor="middle" font-size="10">7 bits</text>
<rect x="132" y="40" width="80" height="40" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="172" y="58" fill="currentColor" text-anchor="middle">rs2</text>
<text x="172" y="73" fill="currentColor" text-anchor="middle" font-size="10">5 bits</text>
<rect x="212" y="40" width="80" height="40" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="252" y="58" fill="currentColor" text-anchor="middle">rs1</text>
<text x="252" y="73" fill="currentColor" text-anchor="middle" font-size="10">5 bits</text>
<rect x="292" y="40" width="48" height="40" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="316" y="58" fill="currentColor" text-anchor="middle">f3</text>
<text x="316" y="73" fill="currentColor" text-anchor="middle" font-size="10">3</text>
<rect x="340" y="40" width="80" height="40" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="380" y="58" fill="currentColor" text-anchor="middle">rd</text>
<text x="380" y="73" fill="currentColor" text-anchor="middle" font-size="10">5 bits</text>
<rect x="420" y="40" width="112" height="40" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="476" y="58" fill="currentColor" text-anchor="middle">opcode</text>
<text x="476" y="73" fill="currentColor" text-anchor="middle" font-size="10">7 bits</text>
<text x="20" y="102" fill="currentColor" font-size="11">rs1, rs2: source registers; rd: destination register; the next instruction always starts 4 bytes later</text>
<text x="20" y="148" fill="currentColor" font-weight="700" font-size="13">CISC (x86): 1 to 15 bytes</text>
<rect x="20" y="160" width="40" height="34" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="40" y="182" fill="currentColor" text-anchor="middle">1</text>
<text x="75" y="182" fill="currentColor">e.g. a one-byte instruction</text>
<rect x="20" y="204" width="80" height="34" fill="none" stroke="currentColor" stroke-width="2"/>
<line x1="60" y1="204" x2="60" y2="238" stroke="currentColor"/>
<text x="115" y="226" fill="currentColor">add edx, [rax]: 2 bytes</text>
<rect x="20" y="248" width="160" height="34" fill="none" stroke="currentColor" stroke-width="2"/>
<line x1="60" y1="248" x2="60" y2="282" stroke="currentColor"/>
<line x1="100" y1="248" x2="100" y2="282" stroke="currentColor"/>
<line x1="140" y1="248" x2="140" y2="282" stroke="currentColor"/>
<text x="195" y="270" fill="currentColor">add rax, 4: 4 bytes (prefix, opcode, operand byte, value)</text>
<text x="380" y="182" fill="currentColor" font-size="11">longest: 15 bytes</text>
</svg>
:::

**The same array loop, RISC style.** Here is the same "add up an array" loop for RISC-V, a modern open RISC instruction set, again with each instruction's length checked by assembling it:

```
loop:   lw    t1, 0(a0)       # 4 bytes: load the element at address a0 into register t1
        add   t0, t0, t1      # 4 bytes: add it to the running total in t0
        addi  a0, a0, 4       # 4 bytes: move to the next element
        addi  a1, a1, -1      # 4 bytes: one fewer element to go
        bnez  a1, loop        # 4 bytes: repeat if any remain
```

Compare it with the x86 loop. The x86 version adds straight from memory; the RISC version must **load** first and then add, because of the load/store rule. So the RISC loop has **5 instructions per element against 4**, and **20 bytes against 11** (or 10 bytes in a slightly different x86 version that counts down instead of comparing addresses). But each RISC instruction is simple, fixed-length and suited to one cycle in a pipeline.

**Why "reduced"?** The word refers to the **complexity** of each instruction more than to the number of instructions. Some RISC instruction sets have hundreds of instructions today. What makes them RISC is that each instruction is simple, regular and quick to decode, and that only loads and stores touch memory.

**The costs of RISC.**

- **More instructions per program**, so more instruction fetches. Each must be fetched, which puts more load on the instruction cache and memory.
- **Larger machine code** (lower **code density**), which needs more memory and more cache space. This mattered most when memory was expensive; it matters less now, but it still affects how well code fits in the instruction cache. Some RISC designs add a compressed 16-bit form of common instructions (ARM's Thumb, RISC-V's compressed extension) to win back density.
- **More work for the compiler**, which must turn each complex operation into simple steps and allocate registers well. Writing RISC assembly by hand is more laborious.

Pause and predict: the LMC's `ADD 21` reads a value from memory and adds it to the accumulator, in one instruction. Is the LMC a load/store architecture? Is it more like RISC or CISC?

(It is **not** load/store, because an arithmetic instruction reads memory directly, which is a CISC-like feature. But in most other ways the LMC is RISC-like: a very small set of simple instructions, all the same length, one addressing mode. Real machines are often a mixture, which is a useful point to make in an evaluation.)

# The same task both ways
The clearest comparison is one statement written for both styles. Take the statement

$$A \leftarrow A \times B$$

where $A$ and $B$ are variables in memory. The two programs below use a simple, generic assembly notation of the kind found in textbooks and exam questions.

**CISC version.**

```
MULT A, B        ; read A and B from memory, multiply, store the result in A
```

One instruction. It is longer than a simple instruction (it must encode an opcode and two memory addresses), and inside the processor it runs as a sequence of micro-operations: fetch $A$ from memory, fetch $B$ from memory, multiply over several cycles, write the product to $A$. It might take ten or more clock cycles.

**RISC version.**

```
LOAD  R1, A      ; copy A from memory into register R1
LOAD  R2, B      ; copy B from memory into register R2
MUL   R3, R1, R2 ; R3 = R1 * R2 (registers only)
STORE R3, A      ; copy the result back to memory
```

Four instructions, each simple, each fixed length, each intended to take one cycle in the pipeline. (In real processors a multiply usually takes a few cycles even on RISC, and a load can take longer if it misses in the cache; "one cycle" is the design aim for the simple instructions.)

::: viz steps | A = A × B on both machines. Step through and watch where the work happens: on CISC, inside one long instruction run by microcode; on RISC, in four short instructions that overlap in a three-stage pipeline. Notice that the RISC version finishes in 6 cycles only because its instructions overlap.
**CISC: one instruction, many cycles.**

| Cycle | What happens |
|---|---|
| 1 | Fetch `MULT A, B` |
| 2 | Decode: look up the micro-program for `MULT` |
| 3 | Read $A$ from memory |
| 4 | Read $B$ from memory |
| 5 to 9 | Multiply (several internal steps) |
| 10 | Write the product to $A$ |

About **10 cycles** for 1 instruction (the exact figure varies between processors).
--- step
**RISC: four instructions, pipelined (fetch, decode, execute).** Cycles 1 to 3.

| Cycle | Fetch | Decode | Execute |
|---|---|---|---|
| 1 | `LOAD R1, A` | | |
| 2 | `LOAD R2, B` | `LOAD R1, A` | |
| 3 | `MUL R3, R1, R2` | `LOAD R2, B` | `LOAD R1, A` |

The pipeline is filling. In cycle 3 all three stages are busy.
--- step
**RISC, cycles 4 to 6.**

| Cycle | Fetch | Decode | Execute |
|---|---|---|---|
| 4 | `STORE R3, A` | `MUL R3, R1, R2` | `LOAD R2, B` |
| 5 | | `STORE R3, A` | `MUL R3, R1, R2` |
| 6 | | | `STORE R3, A` |

**6 cycles** for 4 instructions ($n + 2$ for $n$ instructions in a three-stage pipeline). Each instruction still passes through all three stages, but they overlap.
--- step
**The comparison.** The CISC program had 1 instruction and about 10 cycles; the RISC program had 4 instructions and 6 cycles. The RISC version used **more instructions but fewer cycles**. If both processors ran at the same clock speed, the RISC version would be faster here. (A real pipeline would also have to handle the fact that `MUL` needs the results of both loads; the pipelining lesson calls this a data hazard.)
:::

**What each version costs and saves.** Put side by side:

| | CISC `MULT A, B` | RISC four instructions |
|---|---|---|
| Instructions | 1 | 4 |
| Instruction fetches | 1 | 4 |
| Cycles (illustrative) | about 10 | 6 when pipelined |
| Work for the compiler | Little: one instruction matches the statement | More: choose registers, order the loads |
| Hardware needed | Complex decoder and microcode | Simple hardwired decoder |
| Memory traffic for data | Read $A$, read $B$, write $A$ | The same three transfers, but by explicit instructions |
| Reuse of values | None: the next use of $A$ must read memory again | $A$, $B$ and the product stay in registers for later use |

The last row is subtle and important. If the program uses $A \times B$ again soon, the RISC version already has it in `R3`, so no memory access is needed. With many registers, a good RISC compiler keeps frequently used values in registers throughout a loop, which cuts memory traffic and eases the Von Neumann bottleneck. This is one of the strongest real arguments for RISC.

# The trade-off in the performance equation
The previous lesson on performance gave the **performance equation**:

$$\text{execution time} = \frac{I \times \text{CPI}}{f},$$

where $I$ is the number of instructions executed, CPI is the average number of clock cycles per instruction, and $f$ is the clock speed. CISC and RISC are two different bets on this equation.

- **CISC reduces $I$**: each instruction does more work, so fewer are needed. But CPI is larger, because complex instructions take many cycles.
- **RISC reduces CPI**: simple instructions, pipelined, complete at close to one per cycle. Simple hardware also tends to allow a higher $f$ (or the same $f$ at lower power). But $I$ is larger, because more instructions are needed.

Neither wins automatically. **What matters is the product $I \times \text{CPI}$** (and the clock speed). RISC is faster for a program exactly when the increase in instruction count is smaller than the decrease in CPI.

**Working it numerically.** Suppose a program compiles to $4 \times 10^8$ instructions on a CISC processor with an average CPI of 4 at 3 GHz, and to $10^9$ instructions (2.5 times as many) on a RISC processor with an average CPI of 1.2 at 2.5 GHz.

$$t_{\text{CISC}} = \frac{4\times10^8 \times 4}{3\times10^9} \approx 0.533 \text{ s}, \qquad t_{\text{RISC}} = \frac{10^9 \times 1.2}{2.5\times10^9} = 0.48 \text{ s}.$$

The RISC processor wins, by a factor of about $0.533/0.48 \approx 1.11$, despite executing 2.5 times as many instructions and running at a slower clock. Its much lower CPI more than compensates.

**The break-even point.** At the same clock speed, let the RISC program need $r$ times as many instructions as the CISC program, and let the CPIs be $c$ (CISC) and $k$ (RISC). Then

$$\frac{t_{\text{RISC}}}{t_{\text{CISC}}} = \frac{r I \times k}{I \times c} = \frac{r k}{c}.$$

RISC is faster when this ratio is less than 1, that is, when $r < c/k$. With $c = 4$ and $k = 1.2$, RISC wins as long as it needs fewer than $4/1.2 \approx 3.33$ times as many instructions. In practice RISC programs usually need between about 1.2 and 2 times as many instructions as CISC ones for the same task, which is why RISC designs have been so competitive.

::: viz plot x=0:5 y=0:3 | RISC time divided by CISC time, at the same clock speed, against r, how many times more instructions the RISC program needs. Below the line y = 1, RISC is faster. Start with CISC CPI c = 4 and RISC CPI k = 1.2 and find where the lines cross (r = 3.33). Then drag k up towards 2, as if the RISC pipeline stalled often, and watch the break-even point move left: RISC then has far less room to need extra instructions.
y = x*k/c
y2 = 1
param c = 4 [1, 8]
param k = 1.2 [0.5, 3]
:::

**The same idea seen as an argument about the common case.** A second way to understand RISC's success is the principle, central to processor design, of **making the common case fast**. Most instructions in real programs are simple: loads, stores, adds, compares and branches. A CISC processor spends hardware on complex instructions that are rarely executed, and that complexity can slow down the simple instructions too (longer decoding, a slower clock). RISC removes the rare complex instructions, makes the common simple ones as fast as possible, and lets the compiler build the rare complex operations from simple pieces. If the rare operations really are rare, the slower handling of them costs little, and the speedup of everything else gains a lot.

Pause and predict: a new compiler for a RISC processor reduces the number of instructions it generates by 20% without changing the CPI. By what factor does it speed up the program? Which term of the performance equation changed?

(The time falls to 0.8 of its value, a speedup of $1/0.8 = 1.25$. It changed $I$, which shows how much RISC performance depends on good compilers.)

# Why RISC suits pipelining
OCR mark schemes often reward the point that **RISC processors are easier to pipeline**, and you should be able to explain exactly why. Recall that a pipeline works like an assembly line: while one instruction executes, the next is decoded and the one after is fetched. It gives its full benefit only when every instruction moves through every stage in the same time, so the line never has to wait.

RISC features each help this.

1. **Each instruction takes one cycle per stage.** So every stage finishes at the same moment and passes its instruction on; the pipeline flows evenly. A CISC instruction that needs ten cycles in the execute stage holds up every instruction behind it.
2. **Fixed-length instructions.** The fetch stage knows that the next instruction starts exactly 4 bytes after this one, so it can fetch it straight away, without waiting for the current instruction to be decoded to find its length.
3. **Simple, regular formats.** The register fields are always in the same bit positions, so the decode stage can read the registers at the same time as it works out the opcode. Decoding takes one short stage.
4. **Load/store architecture.** Only loads and stores access memory, and they do so in one predictable stage. In CISC, an arithmetic instruction might access memory several times, at different points, making it hard to give each stage a fixed job.
5. **Many registers.** With values held in registers, fewer instructions need memory, so fewer instructions are delayed by memory.

**What CISC processors do about this.** Since the mid-1990s (starting with Intel's Pentium Pro in 1995), x86 processors have handled the problem by **translating** each complex instruction, as it is decoded, into one or more simple internal operations called **micro-operations** (micro-ops). These micro-ops are RISC-like: simple, fixed format, register based. The rest of the processor is a fast pipeline that executes micro-ops. In effect, a modern x86 processor is a RISC-style engine with a CISC translator at its front. The translator costs chip area and power, which is one reason x86 chips have historically used more power than comparable ARM chips, but it lets x86 keep running decades of existing software.

**A worked feel for the pipeline argument.** Suppose a three-stage pipeline runs $n$ instructions. If every instruction takes one cycle per stage, the total is $n + 2$ cycles, so for 1,000 instructions, 1,002 cycles: a CPI of almost exactly 1. Now suppose one instruction in ten is a complex instruction that occupies the execute stage for 5 cycles instead of 1. Each such instruction holds the pipeline for 4 extra cycles, adding $100 \times 4 = 400$ cycles, so the total is about 1,402 cycles and the CPI rises to about 1.4. Variable instruction timings are expensive in a pipeline.

Pause and predict: why would a branch instruction be more of a problem in a deeper pipeline (more stages), whichever instruction set is used?

(When a branch is taken unexpectedly, every instruction fetched after it must be thrown away; a deeper pipeline has fetched more of them, so more work is lost. Branch prediction exists to reduce this.)

# Building complex operations from simple instructions
A RISC processor must build complex operations from simple instructions. The Little Man Computer shows this vividly, because it is even more reduced than RISC: it has **no multiply instruction at all**. To multiply, you must write a loop that adds repeatedly. Here is a program that inputs $a$ and $b$ and outputs $a \times b$, written in the LMC assembly language that OCR uses:

```
        INP
        STA A
        INP
        STA B
LOOP    LDA B
        BRZ END
        SUB ONE
        STA B
        LDA RES
        ADD A
        STA RES
        BRA LOOP
END     LDA RES
        OUT
        HLT
A       DAT
B       DAT
RES     DAT 0
ONE     DAT 1
```

**How it works.** `RES` starts at 0. Each pass of the loop checks whether $b$ is zero (if so, the job is done), subtracts 1 from $b$, and adds $a$ to `RES`. After $b$ passes, `RES` holds $a$ added to itself $b$ times, which is $a \times b$.

**Counting the instructions executed.** This is a classic exam skill, and the answer exposes the cost of having only simple instructions.

- The four instructions before the loop run once: **4**.
- Each full pass of the loop runs 8 instructions (`LDA B` to `BRA LOOP`), and there are $b$ passes: **$8b$**.
- The final check, `LDA B` and `BRZ END` with $b = 0$, runs once: **2**.
- The three instructions from `END` run once: **3**.

Total: $4 + 8b + 2 + 3 = 9 + 8b$ instructions. For $6 \times 4$, that is $9 + 32 = 41$ instructions. Running the program in a simulator with inputs 6 and 4 outputs 24 and executes exactly 41 instructions, which confirms the formula; with inputs 7 and 0 it outputs 0 after 9 instructions.

**A design insight from the formula.** The number of instructions depends only on $b$, the second input, not on $a$. So $4 \times 6$ costs $9 + 48 = 57$ instructions while $6 \times 4$ costs 41, for the same answer. A good programmer (or compiler) would put the smaller number in $b$. This is exactly the kind of work that a RISC design hands to software: the hardware stays simple, and the cleverness moves into the code.

::: viz plot x=1:12 y=0:110 | Instructions executed by the LMC multiplication program for a fixed product n = a × b, against the value x placed in b. The line 9 + 8x is the cost with x as the loop counter; the curve 9 + 8n/x is the cost if the two inputs are swapped. With n = 24, compare x = 4 (41 instructions) with the swapped order (57). The two meet at x = √n, about 4.9 here: put the smaller input in b. Drag n and check that the crossing always sits at √n.
y = 9 + 8*x
y2 = 9 + 8*n/x
param n = 24 [4, 100]
:::

**Compare a CISC machine with a multiply instruction.** On a processor with a hardware `MUL`, the multiplication itself is one instruction, taking a fixed handful of cycles whatever the values. The LMC loop takes $9 + 8b$ instructions, so even $25 \times 12$ (with the smaller number in $b$) takes 105 instructions, and with the inputs the other way round, 209. This is the CISC argument in miniature: putting a complex operation into hardware makes programs shorter and faster **for that operation**. Real RISC processors do include a multiply instruction, because multiplication is common enough to be worth the hardware: the principle is to provide simple instructions for **common** operations, not to provide as few instructions as possible.

**Software builds what hardware omits.** The same pattern appears at every level: division on processors without a divide instruction, floating-point arithmetic on small microcontrollers without a floating-point unit, and string handling on RISC processors without string instructions. In each case, a library routine made of simple instructions does the job, more slowly than dedicated hardware would, but with simpler, cheaper hardware.

Pause and predict: how many instructions does the LMC program execute to calculate $10 \times 3$? And $3 \times 10$?

($9 + 8 \times 3 = 33$ and $9 + 8 \times 10 = 89$.)

# Uses of CISC and RISC today
The specification asks for the **uses** of each type as well as the differences, so you need real examples and the reasons behind them.

**CISC: the x86 family.** Intel and AMD processors using the x86 instruction set (and its 64-bit extension, x86-64) are CISC. They are used in:

- most **desktop PCs** and many **laptops**;
- most **servers** in data centres, though ARM servers are growing quickly;
- many games consoles of recent generations.

The main reason x86 dominates these markets is **backward compatibility**. The instruction set has grown since 1978 without removing old instructions, so software written decades ago still runs, and an enormous amount of existing software (operating systems, business applications, games) is compiled for x86. A complete change of instruction set would mean recompiling or emulating all of it. CISC also gives **compact code**, and, at high power budgets with good cooling, x86 processors deliver very high single-thread performance.

**RISC: ARM, RISC-V and others.** RISC processors are used in:

- almost all **smartphones and tablets** (ARM designs);
- **embedded systems**: microcontrollers in cars, appliances, sensors, wearables and network equipment (ARM Cortex-M, RISC-V and others);
- an increasing number of **laptops and desktops**: Apple has used its own ARM-based processors in its Mac computers since 2020;
- an increasing number of **servers** and some of the world's fastest **supercomputers**, chosen for performance per watt;
- many **games consoles** and handheld devices.

The main reasons are **low power consumption and low heat**, which give long battery life and allow devices with no fan; **low cost** and **small chip area**, which matter when a device is sold in millions; and **high performance per watt**, which matters as much in a data centre (where electricity and cooling are major costs) as in a phone. Simple hardware also makes RISC designs easier to customise: ARM licenses its designs to many manufacturers, and RISC-V is an **open** instruction set that anyone can implement without paying a licence fee, which has made it popular for embedded and research processors.

**Energy, not just speed.** For a battery-powered device, the measure that matters is often **energy** per task, power multiplied by time, not speed alone. A processor that uses 2 W and takes 1.5 s for a task uses $2 \times 1.5 = 3$ J; one that uses 15 W and takes 0.5 s uses $15 \times 0.5 = 7.5$ J. The slower processor uses less than half the energy, so the battery lasts more than twice as long for that task. This is why phones use simple, efficient RISC cores, and often combine a few fast cores with several slow, very efficient ones.

**The convergence.** It is no longer accurate to say "CISC is complex inside and RISC is simple inside". Modern designs borrow from each other.

- **CISC processors are RISC inside.** x86 processors translate instructions into micro-ops and execute them in a RISC-like pipeline, as described above.
- **RISC processors have grown.** ARM and RISC-V now include many instructions, including SIMD instructions that process several values at once, cryptography instructions and complex addressing modes such as loading a value and updating the address in one instruction. Some RISC designs also use variable-length (16 and 32-bit) instructions to improve code density.
- **What remains distinctive.** RISC instruction sets keep the load/store principle, a large register file and regular, easily decoded formats. x86 keeps variable-length instructions, memory operands in arithmetic instructions and its huge backward-compatible instruction set.

So a sound modern summary is: **the instruction set a processor presents (CISC or RISC) is now somewhat separate from how it is built inside.** The differences that remain matter most for **power, chip area, decoding complexity and code size**, which is why RISC dominates where power matters most and x86 remains strong where compatibility matters most.

Pause and predict: a company designs a smart thermostat that must run for a year on two small batteries. Which type of processor should it choose, and give two reasons.

(RISC: low power consumption extends battery life, and the simpler, smaller chip is cheaper for a mass-produced device. The thermostat runs its own fixed program, so compatibility with existing PC software does not matter.)

# How OCR examines this
Questions on CISC and RISC appear on Paper 1 and are usually worth 2 to 6 marks, sometimes as part of a longer question about processors.

**Type 1: describe CISC or RISC (2 to 4 marks).** One feature per mark, stated precisely. CISC: large set of complex instructions; instructions may take many cycles; instructions can access memory directly; many addressing modes; variable-length instructions; shorter programs; less work for the compiler. RISC: small set of simple instructions; each executes in one cycle; only load and store access memory; many registers; fixed-length instructions; easier to pipeline; more work for the compiler.

**Type 2: compare (4 to 6 marks).** Each point must name both: "CISC has many complex instructions, whereas RISC has a small set of simple instructions." Then give the consequence: "so CISC programs need fewer instructions but each takes more cycles". A good comparison covers the instruction set, the cycles per instruction, memory access, the hardware, the compiler, and pipelining.

**Type 3: explain an advantage (2 to 3 marks).** For example, "Explain why RISC processors are well suited to pipelining": each instruction takes one cycle, so the stages stay in step; fixed-length instructions so the next can be fetched immediately; simple decoding. Or "Explain one advantage of CISC": fewer instructions, so programs use less memory and the compiler's job is simpler.

**Type 4: uses (2 to 4 marks).** State a device and justify: RISC in phones and embedded systems because of low power, low heat and low cost; CISC in desktops and servers because of compatibility with existing x86 software and high performance where power is plentiful.

**Type 5: scenario or code.** You may be given a short task and asked how many instructions each style would need, or given figures and asked which processor is faster. Write the instructions out, count them, and if there are numbers use the performance equation with units.

**The words that earn marks**: "complex instructions", "multiple clock cycles", "single clock cycle", "load and store", "registers", "addressing modes", "fixed length", "pipelining", "compiler", "microcode", "fewer lines of machine code" or "less RAM", "power consumption", "heat", "battery".

# Worked examples
::: example d1 | Features of RISC
State three features of a RISC processor. [3 marks]
--- solution
Any three of:

- It has a **small set of simple instructions**. (1)
- Each instruction is designed to execute in **a single clock cycle**. (1)
- Only **load and store** instructions access memory; other instructions work on **registers**. (1)
- It has **many general-purpose registers**. (1)
- Instructions are a **fixed length**, in a few simple formats. (1)
- It has **few addressing modes**. (1)
- It is **easy to pipeline**. (1)

Each point is a specific feature. "It is faster" earns nothing, because it is not a feature and is not always true.
:::

::: example d2 | Compare CISC and RISC
Compare CISC and RISC processors. [6 marks]
--- solution
1. CISC has a **large set of complex instructions**, whereas RISC has a **small set of simple instructions**. (1)
2. A CISC instruction may take **many clock cycles**, whereas each RISC instruction is designed to take **one clock cycle**. (1)
3. CISC instructions can **operate directly on memory**, whereas RISC uses a **load/store** approach in which only load and store instructions access memory, and arithmetic uses **registers**; RISC processors therefore have **more registers**. (1)
4. A CISC program needs **fewer instructions**, so it takes **less memory** and the **compiler** has less work, whereas a RISC program needs **more instructions**, so the compiler must do more and the code is larger. (1)
5. CISC needs **more complex hardware** (such as a microprogrammed control unit), using more chip area and **power**, whereas RISC hardware is **simpler**, cheaper and uses less power. (1)
6. RISC is **easier to pipeline**, because instructions are fixed length and take the same time, whereas CISC instructions vary in length and duration, which makes pipelining harder. (1)

Every point names both and states the difference; most add the consequence.
:::

::: example d2 | Which processor is faster?
A program is compiled for two processors. On processor C (CISC) it executes $4 \times 10^8$ instructions with an average of 4 cycles per instruction, at a clock speed of 3 GHz. On processor R (RISC) it executes $10^9$ instructions with an average of 1.2 cycles per instruction, at 2.5 GHz. (a) Calculate the execution time on each processor. (b) Explain why R can be faster despite executing more instructions at a lower clock speed.
--- solution
(a) Time $= I \times \text{CPI} / f$.

C: $\dfrac{4\times10^8 \times 4}{3\times10^9} = \dfrac{1.6\times10^9}{3\times10^9} \approx$ **0.533 s**.

R: $\dfrac{10^9 \times 1.2}{2.5\times10^9} = \dfrac{1.2\times10^9}{2.5\times10^9} =$ **0.48 s**.

R is faster, by a factor of about $0.533 / 0.48 \approx 1.11$.

(b) Execution time depends on the **total number of clock cycles** ($I \times \text{CPI}$) as well as on the clock speed. R needs $1.2 \times 10^9$ cycles against C's $1.6 \times 10^9$, because its simple instructions each take close to one cycle (they are pipelined), while C's complex instructions take 4 cycles on average. R's lower CPI more than makes up for its 2.5 times larger instruction count and its slower clock.
:::

::: example d3 | Counting instructions in a multiplication routine
The LMC multiplication program in this lesson executes $9 + 8b$ instructions when its inputs are $a$ and $b$. (a) Justify the formula by explaining where each term comes from. (b) Calculate the number of instructions executed for inputs $a = 12, b = 25$ and for $a = 25, b = 12$. (c) A processor with a hardware multiply instruction takes 3 cycles for one multiplication, and the LMC-style machine executes one instruction per cycle. For $25 \times 12$ in the better order, how many times as many cycles does the software method need, counting only the work after the inputs have been stored? (d) Explain what this shows about the CISC and RISC approaches.
--- solution
(a) The 4 instructions that input and store $a$ and $b$ run once (4). Each loop pass runs 8 instructions (`LDA B`, `BRZ END`, `SUB ONE`, `STA B`, `LDA RES`, `ADD A`, `STA RES`, `BRA LOOP`) and there are $b$ passes ($8b$). When $b$ reaches 0, `LDA B` and `BRZ END` run once more (2). Then `LDA RES`, `OUT`, `HLT` run once (3). Total $4 + 8b + 2 + 3 = 9 + 8b$.

(b) $b = 25$: $9 + 200 =$ **209** instructions. $b = 12$: $9 + 96 =$ **105** instructions. (A simulation outputs 300 in both cases, with exactly these counts.)

(c) After the inputs are stored, the better order executes $105 - 4 = 101$ instructions, so 101 cycles, against 3 cycles for the hardware multiply: about $101 / 3 \approx$ **34 times** as many cycles. (Strictly, outputting the result is included in the 101, but it would be needed on either machine; the point is the order of magnitude.)

(d) A complex operation provided in hardware (the CISC idea) makes a program shorter and, for that operation, much faster. A machine with only simple instructions must build the operation in software, which costs many more instructions. RISC designers accept this for **rare** operations, because simpler hardware makes the **common** instructions faster and cheaper; but multiplication is common, so real RISC processors include a multiply instruction. The right instruction set depends on which operations programs actually use most.
:::

::: example d3 | Choosing processors for two devices
A company is choosing processors for (i) a fitness tracker worn on the wrist and (ii) a server that must run the company's existing accounting software, compiled for x86 over many years. Evaluate whether a CISC or RISC processor is more suitable for each. Use the information that, for a typical task, a RISC processor uses 2 W for 1.5 s and a CISC processor uses 15 W for 0.5 s. [6 marks]
--- solution
**Energy per task.** Energy $=$ power $\times$ time. RISC: $2 \times 1.5 = 3$ J. CISC: $15 \times 0.5 = 7.5$ J. The CISC processor is three times as fast, but uses $7.5 / 3 = 2.5$ times as much energy per task.

**(i) Fitness tracker: RISC.**
- It runs on a tiny battery, so **energy per task** matters more than raw speed: the RISC processor uses 2.5 times less energy per task, so the battery lasts much longer. (B1)
- Lower power means **less heat**, important for a device worn against the skin with no room for a fan. (B1)
- RISC hardware is **simpler and smaller**, so the chip is cheaper, which matters for a mass-produced device; the tracker runs its own fixed software, so compatibility with existing x86 programs is irrelevant. (B1)

**(ii) Server: CISC (x86).**
- The existing accounting software is compiled for x86; a RISC processor would need it to be **recompiled or emulated**, which may be costly, slow or impossible if the source code is not available. Backward compatibility is decisive. (B1)
- The server has a mains supply and cooling, so the higher power use is acceptable, and its **higher speed** per task (0.5 s against 1.5 s) gives faster responses. (B1)
- However, energy costs in a data centre are significant: if the software could be recompiled, a RISC server might be cheaper to run. A justified conclusion: **CISC for now**, because compatibility outweighs the energy saving, reviewing this if the software is rewritten. (B1)
:::

::: stretch | When does the extra instruction count stop mattering?
A CISC processor runs a program with an average CPI of 5. A pipelined RISC processor at the same clock speed has an ideal CPI of 1, but: 20% of its instructions are branches, 40% of which are mispredicted, each misprediction costing 2 extra cycles; and 25% of its instructions are loads, 30% of which cause a 1-cycle stall because the next instruction needs the loaded value.

(a) Calculate the RISC processor's average CPI.

(b) Find the largest factor $r$ by which the RISC program's instruction count may exceed the CISC program's before the RISC processor becomes slower.

(c) The RISC program actually executes 1.8 times as many instructions. Calculate the speedup of RISC over CISC.

(d) CISC instructions average 3.3 bytes and RISC instructions are 4 bytes. By what factor is the RISC program's **code** larger, assuming its static size scales like its instruction count? Explain one way in which this could reduce the speedup in part (c) on a real machine, and one technique RISC designers use to reduce the problem.
--- solution
(a) Extra cycles per instruction from branches: $0.2 \times 0.4 \times 2 = 0.16$. From load stalls: $0.25 \times 0.3 \times 1 = 0.075$. CPI $= 1 + 0.16 + 0.075 =$ **1.235**.

(b) At the same clock speed, RISC is no slower when $r \times 1.235 \le 5$, so $r \le 5 / 1.235 \approx$ **4.05**. The RISC program may need up to about four times as many instructions.

(c) Time ratio CISC to RISC $= \dfrac{I \times 5}{1.8 I \times 1.235} = \dfrac{5}{2.223} \approx$ **2.25**. RISC is about 2.25 times as fast.

(d) Code size ratio $= \dfrac{1.8 \times 4}{3.3} = \dfrac{7.2}{3.3} \approx$ **2.18**. The RISC code is a little over twice as large.

A larger program fills more of the **instruction cache**, so more instruction fetches may **miss** and wait for main memory, raising the RISC processor's CPI above 1.235 and reducing the speedup. (It also needs more memory, which matters in small embedded systems.)

RISC designers reduce this with **compressed instruction formats**: 16-bit encodings of the most common instructions, such as ARM's Thumb and the RISC-V compressed extension, which can bring code size close to that of CISC while keeping simple decoding. Larger instruction caches are another answer.
:::

# Common mistakes
- Saying RISC means "fewer instructions in a program". It is the reverse: RISC has a **reduced instruction set** (simple instructions), so programs need **more** instructions.
- Saying RISC is "always faster" or CISC is "always faster". Which is faster depends on instruction count, CPI and clock speed together, for the particular program.
- Saying RISC processors "cannot do complex tasks". They can do anything a CISC processor can; complex operations are built from several simple instructions.
- Forgetting the **load/store** feature of RISC, which is one of its most important differences: arithmetic instructions never access memory.
- Claiming that CISC is "older and obsolete". x86 CISC processors are in most PCs and servers today.
- Saying RISC instructions are fast "because there are fewer of them". Each is fast because it is **simple**: it can be decoded quickly and completed in one cycle.
- Missing the compiler point. CISC puts more work in the hardware and less in the compiler; RISC puts more in the compiler.
- Writing "RISC uses less RAM". It is usually the reverse: RISC programs are longer, so they need **more** memory for code; CISC programs are more compact.
- In a "compare" question, giving two separate lists. Each point must contrast the two.
- Describing modern x86 as "pure CISC" in an evaluation without noting that it translates instructions into RISC-like micro-operations internally.

# Exam technique
- Learn a short paired list and use "whereas" in every line: complex/simple, many cycles/one cycle, memory operands/load-store, few/many registers, variable/fixed length, many/few addressing modes, simple/complex compiler, complex/simple hardware, harder/easier to pipeline, more/less power.
- When asked for an advantage, give the **consequence** too: "fixed-length instructions, **so** the next instruction can be fetched without waiting for decoding, **so** pipelining is easier".
- For uses, always pair the device with the reason: phones (battery, heat), embedded (cost, power), desktops and servers (compatibility with x86 software, performance with plentiful power).
- If you are given figures, write the performance equation, substitute with units, compare, and then explain the result in words. For battery-powered devices, consider energy (power × time).
- In longer answers, a sentence on convergence (micro-ops in x86, growing ARM instruction sets) shows understanding beyond the textbook, but do not let it replace the standard comparison points.

# Board notes
- OCR H446, Component 01, 1.1.2 (a): "The differences between and uses of CISC and RISC processors." This point is in the A level only; the AS specification H046 does not include section 1.1.2.
- OCR mark schemes credit: number and complexity of instructions; cycles per instruction; load/store and registers; addressing modes; instruction length; ease of pipelining; compiler complexity; RAM needed for code; power consumption; uses (mobile and embedded for RISC, desktop and server for CISC).
- AQA 7517 section 4.7.3.6 covers RISC and CISC with very similar features and also asks for the advantages and disadvantages of each; the content is essentially the same as OCR's.
- At university (for example in the Cambridge computer architecture courses, and in Hennessy and Patterson's books), the RISC principles appear as the design of a teaching instruction set (MIPS or RISC-V), and the CISC and RISC debate is treated as a historical case study in quantitative design: measure what programs do, then make the common case fast.

# Connections
- CPU components and the fetch-decode-execute cycle: the control unit decodes the instruction set; hardwired and microprogrammed control units correspond to RISC and CISC.
- Processor performance factors: the performance equation is the framework for the whole trade-off.
- Pipelining: RISC's fixed-length, single-cycle instructions are what make simple pipelines work well.
- Von Neumann, Harvard and contemporary architectures: RISC's many registers reduce traffic through the Von Neumann bottleneck; contemporary chips use split caches with both kinds of instruction set.
- GPUs and multicore and parallel systems: simple RISC cores take little area, so many fit on one chip.
- Translators, assemblers and compilers (1.2.2): RISC relies on good compilers to allocate registers and order instructions.
- Assembly language and the LMC (1.2.4): the LMC is a tiny instruction set, and writing programs for it is the experience of programming a reduced instruction set.
- Addressing modes (1.4): CISC provides many; RISC provides few.

# Summary
- An instruction set is the complete set of machine code instructions a processor can execute; it is the interface between hardware and software.
- CISC: many complex instructions; instructions can take many cycles; arithmetic can use memory operands; many addressing modes; variable-length instructions; microcoded control; fewer registers; shorter programs and simpler compilers; complex, power-hungry hardware; harder to pipeline.
- RISC: a small set of simple instructions, each designed for one cycle; load/store architecture; many registers; fixed-length instructions; few addressing modes; hardwired control; longer programs and more work for compilers; simple, low-power, cheap hardware; easy to pipeline.
- In the performance equation, CISC reduces the instruction count and RISC reduces the cycles per instruction. RISC wins when its extra instructions are outweighed by its lower CPI: at equal clock speed, when $r < c/k$.
- Complex operations can always be built from simple instructions; the LMC multiplies with a loop of $9 + 8b$ instructions.
- Uses: CISC (x86) in most desktops, laptops and servers, mainly for backward compatibility; RISC (ARM, RISC-V) in phones, tablets, embedded systems, and increasingly laptops and servers, mainly for low power, low heat and low cost.
- Modern processors blur the line: x86 decodes into RISC-like micro-operations, and RISC instruction sets have added complex instructions.

# Sources
- OCR, A-level Computer Science specification H446, Component 01, section 1.1.2 (a): "The differences between and uses of CISC and RISC processors".
- Craig 'n' Dave, OCR A Level SLR02 videos on types of processor (CISC and RISC), and the free H446 cheat sheet for section 1.1.
- Isaac Computer Science (now Ada Computer Science), topic pages on processor architecture and instruction sets.
- D. A. Patterson and J. L. Hennessy, *Computer Organization and Design: The Hardware/Software Interface, RISC-V Edition*, chapter 2 (instructions: the language of the computer, including the fallacies about powerful instructions) and chapter 4 (the processor and pipelining).
- J. L. Hennessy and D. A. Patterson, *Computer Architecture: A Quantitative Approach*, chapter 1 and appendix A (instruction set principles).
- D. A. Patterson and D. R. Ditzel, "The case for the reduced instruction set computer", ACM SIGARCH Computer Architecture News, 1980.
- The RISC-V Instruction Set Manual, Volume I (base integer instruction formats), for the 32-bit instruction format shown in this lesson.
- Instruction lengths for x86 and RISC-V in this lesson were checked by assembling the code with the GNU assembler and LLVM, and the LMC programs were checked in a simulator.

# Retrieval
Q: What do CISC and RISC stand for?
A: Complex instruction set computer and reduced instruction set computer.
Q: What is an instruction set?
A: The complete set of machine code instructions that a processor can decode and execute.
Q: Give four features of CISC.
A: Many complex instructions; instructions take multiple clock cycles; instructions can access memory directly; many addressing modes (also variable-length instructions, microcode, shorter programs).
Q: Give four features of RISC.
A: A small set of simple instructions; each takes one clock cycle; only load and store access memory; many registers (also fixed-length instructions, few addressing modes, easy to pipeline).
Q: What is a load/store architecture?
A: One in which only load and store instructions access memory; all arithmetic and logic instructions work on registers.
Q: Why are RISC processors easier to pipeline?
A: Instructions are fixed length and take the same number of cycles, so stages stay in step and the next instruction can be fetched without waiting for the current one to be decoded.
Q: In the performance equation, which term does CISC reduce and which does RISC reduce?
A: CISC reduces the number of instructions; RISC reduces the cycles per instruction.
Q: How many instructions does the LMC multiplication program execute for inputs a and b?
A: 9 + 8b, so the smaller number should be the second input.
Q: Where are RISC processors mainly used, and why?
A: Phones, tablets and embedded systems, because they use little power, produce little heat and are cheap.
Q: Why is x86 (CISC) still used in most desktops and servers?
A: Backward compatibility with the huge amount of existing x86 software, and high performance where power and cooling are available.
Q: What are micro-operations?
A: Simple RISC-like internal operations into which a modern x86 processor translates each complex instruction before executing it.

# Questions
::: q mcq d1 id=risc-01 sec=1
What does RISC stand for?
- [ ] Rapid instruction set computer
- [x] Reduced instruction set computer
- [ ] Register instruction storage component
- [ ] Repeated instruction sequence cycle
- [ ] Random instruction set compiler
--- explanation
Reduced instruction set computer: a small set of simple instructions. CISC is complex instruction set computer.
:::

::: q mcq d1 id=risc-02 sec=2
What is a processor's instruction set?
- [ ] The list of programs installed on the computer
- [x] The complete set of machine code instructions the processor can decode and execute
- [ ] The set of registers inside the CPU
- [ ] The high-level languages the processor supports
- [ ] The operating system's commands
--- explanation
The instruction set is the machine-level interface between hardware and software. High-level languages are translated into it.
:::

::: q mcq d2 id=risc-03 sec=2 kind=detail
Which statement about the Little Man Computer's instruction set is correct?
- [ ] It is a load/store architecture, because only LDA and STA access memory.
- [x] It is not load/store, because ADD and SUB read their operand directly from memory, although in other ways (few simple instructions of one length) it resembles RISC.
- [ ] It is a pure CISC design with many addressing modes.
- [ ] It has 32 general-purpose registers.
- [ ] Its instructions have variable lengths.
--- explanation
`ADD 21` reads the value at address 21, a memory operand. The LMC has one register (the accumulator), one addressing mode and fixed-length instructions.
:::

::: q mcq d1 id=risc-04 sec=3
Which is a feature of a CISC processor?
- [ ] Each instruction takes exactly one clock cycle.
- [ ] Only load and store instructions can access memory.
- [x] It has a large set of complex instructions, some of which take many clock cycles.
- [ ] All instructions are the same length.
- [ ] It has very few addressing modes.
--- explanation
The other options are RISC features.
:::

::: q mcq d2 id=risc-05 sec=3 kind=detail
How does a typical CISC control unit carry out a complex instruction?
- [ ] By sending it to the compiler to be split up at run time
- [x] By running a sequence of simpler internal steps (microcode) stored in the control unit
- [ ] By executing it in one clock cycle with hardwired logic
- [ ] By converting it to a high-level language statement
- [ ] By asking the operating system to emulate it
--- explanation
CISC control units are usually microprogrammed. A hardwired, one-cycle control unit is the RISC approach. The compiler works before the program runs, not during execution.
:::

::: q mcq d2 id=risc-06 sec=3
Why did CISC designs make sense in the 1960s and 1970s?
- [ ] Memory was cheap and plentiful, so long programs did not matter.
- [ ] Pipelining was the main performance technique.
- [x] Memory was expensive and slow, so compact programs that needed fewer instruction fetches saved money and time.
- [ ] Compilers were very advanced and could use every instruction.
- [ ] Phones needed low-power processors.
--- explanation
Compact code saved expensive memory and reduced fetches. Compilers were simple, and much code was written in assembly, so powerful instructions helped programmers.
:::

::: q mcq d1 id=risc-07 sec=4
Which is a feature of a RISC processor?
- [x] A small set of simple instructions, each designed to execute in one clock cycle
- [ ] Instructions that read from and write to memory in the same instruction as arithmetic
- [ ] Variable-length instructions from 1 to 15 bytes
- [ ] A small number of registers
- [ ] A microprogrammed control unit for every instruction
--- explanation
RISC has simple single-cycle instructions, load/store memory access, fixed-length instructions, many registers and hardwired control.
:::

::: q mcq d2 id=risc-08 sec=4 kind=detail
In a load/store architecture, how would a processor add a value in memory to a value in register R1?
- [ ] With a single ADD instruction whose operand is the memory address
- [x] By first loading the value from memory into a register, then adding the two registers
- [ ] By storing R1 to memory and adding there
- [ ] It cannot add values that are in memory
- [ ] By using a special memory-add addressing mode
--- explanation
Only load and store instructions access memory. Arithmetic works on registers, so a load comes first.
:::

::: q mcq d2 id=risc-09 sec=4 kind=detail
Which research projects in the late 1970s and early 1980s are credited with developing the RISC approach?
- [ ] The Harvard Mark I and the ENIAC
- [x] The IBM 801, Berkeley RISC and Stanford MIPS
- [ ] The Intel 8086 and the DEC VAX
- [ ] The Manchester Baby and EDSAC
- [ ] The IBM System/360 and the Apple II
--- explanation
John Cocke's IBM 801, Patterson's Berkeley RISC and Hennessy's Stanford MIPS. The 8086 and VAX are classic CISC designs; the others are early stored-program machines or unrelated.
:::

::: q numeric d1 id=risc-10 sec=5 answer=4 tol=0
On a load/store RISC processor, how many instructions are needed for A ← A × B, where A and B are in memory, using separate load, multiply and store instructions?
--- explanation
LOAD R1, A; LOAD R2, B; MUL R3, R1, R2; STORE R3, A: **4** instructions. A CISC processor could do it in one.
:::

::: q mcq d2 id=risc-11 sec=5
After computing A ← A × B, the program uses the product again two instructions later. Why might the RISC version handle this more efficiently than the CISC version?
- [ ] RISC instructions are always shorter in bytes.
- [x] The product is still in a register on the RISC machine, so it can be reused without another memory access.
- [ ] The CISC machine cannot multiply twice.
- [ ] RISC machines have no memory.
- [ ] The CISC product is lost after the instruction ends.
--- explanation
RISC's many registers let values stay in the CPU. The CISC instruction wrote the product to memory, so reusing it needs another memory read.
:::

::: q numeric d2 id=risc-12 sec=6 answer=0.48 tol=0.001
A RISC processor runs a program of $10^9$ instructions with an average CPI of 1.2 at 2.5 GHz. Calculate the execution time in seconds.
--- explanation
Time $= I \times \text{CPI} / f = (10^9 \times 1.2)/(2.5 \times 10^9) =$ **0.48** s.
:::

::: q numeric d3 id=risc-13 sec=6 answer=2.5 tol=0.001
At the same clock speed, a CISC processor averages 3 cycles per instruction and a RISC processor averages 1.2 cycles per instruction. What is the largest factor by which the RISC program's instruction count can exceed the CISC program's while the RISC processor is still at least as fast?
--- explanation
RISC is at least as fast when $r \times 1.2 \le 3$, so $r \le 3/1.2 =$ **2.5**.
:::

::: q mcq d2 id=risc-14 sec=6
Which statement about the performance equation, time = I × CPI ÷ f, is correct?
- [ ] CISC reduces CPI; RISC reduces I.
- [x] CISC reduces I (fewer instructions); RISC reduces CPI (fewer cycles per instruction).
- [ ] Both reduce I equally.
- [ ] Neither affects CPI.
- [ ] RISC always increases the clock speed f by a factor of two.
--- explanation
Complex instructions do more each, so fewer are needed but each takes more cycles. Simple pipelined instructions take about one cycle each but more are needed.
:::

::: q mcq d2 id=risc-15 sec=7
Why are fixed-length instructions helpful in a pipeline?
- [ ] They use less memory than variable-length instructions.
- [x] The next instruction always starts a fixed number of bytes later, so it can be fetched before the current instruction has been decoded.
- [ ] They remove the need for a program counter.
- [ ] They make every instruction take zero cycles.
- [ ] They prevent branches.
--- explanation
With variable-length instructions, the processor must decode the current instruction to find where the next begins. Fixed length usually uses **more** memory, not less.
:::

::: q numeric d3 id=risc-16 sec=7 answer=1.4 tol=0.01
A three-stage pipeline runs 1,000 instructions. Normally each takes one cycle per stage, but one instruction in ten is a complex instruction that occupies the execute stage for 5 cycles instead of 1, holding up the pipeline for the extra cycles. Ignoring the 2 fill cycles, what is the average CPI? Give your answer to 1 decimal place.
--- explanation
Base cycles $\approx 1000$. Extra: $100 \times 4 = 400$. Total about 1,400 (1,402 with fill), so CPI $\approx$ **1.4**.
:::

::: q mcq d2 id=risc-17 sec=7 kind=detail
What do modern x86 processors do with complex instructions?
- [ ] Execute them directly in one cycle each
- [ ] Refuse to run them, for compatibility reasons
- [x] Translate them into simple RISC-like micro-operations, which are then executed in a pipeline
- [ ] Send them to the GPU
- [ ] Convert them into ARM instructions stored on disk
--- explanation
Since the Pentium Pro (1995), x86 decoders produce micro-ops for a RISC-style internal pipeline.
:::

::: q numeric d2 id=risc-18 sec=8 kind=detail answer=41 tol=0
The LMC multiplication program in this lesson executes $9 + 8b$ instructions. How many instructions does it execute for inputs $a = 6$, $b = 4$?
--- explanation
$9 + 8 \times 4 =$ **41**. The output is 24.
:::

::: q numeric d2 id=risc-19 sec=8 answer=89 tol=0
Using the same program, how many instructions are executed for inputs $a = 3$, $b = 10$?
--- explanation
$9 + 8 \times 10 =$ **89**. Swapping the inputs ($a = 10$, $b = 3$) would need only 33.
:::

::: q mcq d2 id=risc-20 sec=8
What does the LMC multiplication program illustrate about instruction set design?
- [ ] That multiplication is impossible without a multiply instruction
- [x] That complex operations can be built from simple instructions, at the cost of executing many more instructions
- [ ] That CISC processors cannot multiply
- [ ] That loops are faster than single instructions
- [ ] That the order of inputs never affects running time
--- explanation
Repeated addition works, but costs $9 + 8b$ instructions; a hardware multiply does it in one. The input order matters because only $b$ controls the loop.
:::

::: q mcq d1 id=risc-21 sec=9
Which device is most likely to use a RISC processor?
- [x] A smartphone
- [ ] A desktop PC running older Windows software compiled for x86
- [ ] A server running legacy x86 accounting software
- [ ] A punched-card tabulator
- [ ] None: RISC processors are no longer made
--- explanation
Phones use ARM RISC processors for low power and heat. Legacy x86 software is a reason to choose CISC.
:::

::: q numeric d2 id=risc-22 sec=9 answer=2.5 tol=0.001
For one task, processor P uses 15 W for 0.5 s and processor Q uses 2 W for 1.5 s. How many times as much energy does P use as Q?
--- explanation
P: $15 \times 0.5 = 7.5$ J. Q: $2 \times 1.5 = 3$ J. Ratio $= 7.5/3 =$ **2.5**. P is faster but uses more energy per task.
:::

::: q mcq d2 id=risc-23 sec=9 kind=detail
Which is the main reason x86 CISC processors remain dominant in desktop PCs and servers?
- [ ] They use less power than any RISC processor.
- [ ] They have fixed-length instructions.
- [x] Backward compatibility with the very large amount of existing software compiled for x86
- [ ] RISC processors cannot run operating systems.
- [ ] They have more general-purpose registers than RISC processors.
--- explanation
Compatibility is decisive. RISC processors run full operating systems (for example, on Apple's ARM-based Macs), and x86 typically uses more power, not less.
:::

::: q mcq d1 id=risc-24 sec=10
A question asks "Explain one reason why RISC processors are suited to mobile phones [2]". Which answer earns both marks?
- [ ] RISC is newer than CISC.
- [ ] RISC processors are faster at everything.
- [x] RISC processors have simpler hardware, so they use less power, which gives longer battery life.
- [ ] RISC processors have more instructions.
- [ ] Phones need complex instructions.
--- explanation
The answer gives a feature (simpler hardware, lower power) and its consequence for the device (battery life). The others are false or unexplained.
:::

::: q written d2 id=risc-25 sec=7 marks=4
Explain why a RISC processor is easier to pipeline than a CISC processor.
--- markscheme
- B1 RISC instructions each take one clock cycle (the same time), so each pipeline stage finishes together and the pipeline flows without waiting.
- B1 RISC instructions are a fixed length, so the next instruction can be fetched straight away without first decoding the current one to find its length.
- B1 RISC instructions are simple with regular formats, so they can be decoded quickly in one stage.
- B1 Only load and store access memory (load/store), so memory access happens at one predictable stage; CISC instructions vary in length and take varying numbers of cycles / may access memory several times, which stalls the pipeline.
--- model
A pipeline works best when every instruction spends the same time in each stage. RISC instructions are designed to take a single clock cycle, so all the stages finish together and pass their instructions on without waiting. They are also all the same length, so the fetch stage knows where the next instruction starts and can fetch it immediately, rather than waiting for the current instruction to be decoded to find its length. Their formats are simple and regular, so decoding fits into one short stage. Finally, only load and store instructions access memory, so memory is used at one predictable stage. CISC instructions, by contrast, vary in length and may take many cycles and access memory several times, so a long instruction holds up all those behind it and the pipeline stalls.
--- explanation
Each mark needs the feature and why it helps the pipeline.
:::

::: q written d3 id=risc-26 sec=6 marks=5
A program executes $3 \times 10^8$ instructions on a CISC processor at 3.2 GHz with an average CPI of 3.5. On a RISC processor at 2.8 GHz it executes $6 \times 10^8$ instructions with an average CPI of 1.4. Calculate the execution time on each, state which is faster and by what factor, and explain the result in terms of the CISC and RISC designs.
--- markscheme
- M1 Uses time $= I \times \text{CPI}/f$.
- A1 CISC: $3\times10^8 \times 3.5 / 3.2\times10^9 = 0.328125$ s (0.328 s).
- A1 RISC: $6\times10^8 \times 1.4 / 2.8\times10^9 = 0.3$ s.
- A1 RISC faster, by a factor of about $0.328/0.3 \approx 1.09$.
- B1 Explanation: RISC executes twice as many instructions (simple instructions, load/store) but its CPI is 2.5 times lower (single-cycle, pipelined instructions), so its total cycles ($8.4\times10^8$ against $1.05\times10^9$) are fewer, outweighing its slower clock.
--- model
Execution time $= I \times \text{CPI} / f$. CISC: $(3\times10^8 \times 3.5)/(3.2\times10^9) = 1.05\times10^9 / 3.2\times10^9 \approx 0.328$ s. RISC: $(6\times10^8 \times 1.4)/(2.8\times10^9) = 8.4\times10^8/2.8\times10^9 = 0.3$ s. The RISC processor is faster by a factor of about $0.328/0.3 \approx 1.09$. The RISC program needs twice as many instructions because each simple instruction does less (for example, values must be loaded into registers before arithmetic). But because its instructions are simple and pipelined, they average only 1.4 cycles, compared with 3.5 for the complex CISC instructions. The RISC processor needs fewer clock cycles in total, which more than makes up for its slower clock.
--- explanation
Credit an equivalent explanation in terms of total cycles; the key insight is that $I \times \text{CPI}$, not $I$ alone, decides the result.
:::

::: q written d3 id=risc-27 sec=9 marks=6
"RISC and CISC are no longer meaningful distinctions." Evaluate this statement with reference to modern processors.
--- markscheme
- B1 Modern x86 (CISC) processors translate complex instructions into RISC-like micro-operations executed in a pipeline, so internally they resemble RISC.
- B1 Modern RISC instruction sets (ARM, RISC-V) have added more complex instructions (SIMD, cryptography, richer addressing modes) and sometimes variable-length/compressed instructions.
- B1 So the internal implementation is now partly separate from the instruction set, supporting the statement.
- B1 However, differences remain in the instruction set itself: load/store and many registers in RISC; memory operands, variable-length instructions and a large backward-compatible set in x86.
- B1 These remaining differences still matter for decoding complexity, chip area and power: x86 needs a translator, which costs power, while RISC dominates phones and embedded systems; x86 remains dominant where software compatibility matters.
- B1 Justified conclusion, for example: the distinction is less sharp internally but still meaningful for power, compatibility and uses.
--- model
There is truth in the statement. Since the mid-1990s, x86 processors, the main CISC family, have decoded each complex instruction into simple micro-operations that are executed by a pipelined, RISC-like core, so inside the chip the two designs look much more alike. At the same time, RISC instruction sets such as ARM and RISC-V have grown, adding SIMD and cryptography instructions and more powerful addressing modes, and some use compressed 16-bit forms of instructions. The way a processor is built is therefore partly independent of the instruction set it presents. However, real differences remain at the level of the instruction set. RISC keeps the load/store principle, a large register file and regular fixed-format instructions, while x86 keeps memory operands, instructions from 1 to 15 bytes and a huge set retained for backward compatibility. These differences still matter: decoding x86 needs extra hardware that costs area and power, which helps explain why RISC dominates phones and embedded systems, while x86 remains dominant in PCs and servers because of existing software. So the distinction is less sharp than it was in the 1980s, but it is still meaningful when choosing a processor for a device.
--- explanation
Levels-style marking: credit balanced arguments with specific examples and a conclusion that follows from them.
:::
