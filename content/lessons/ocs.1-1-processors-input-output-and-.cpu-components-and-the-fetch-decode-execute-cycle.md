---
id: ocs.1-1-processors-input-output-and-.cpu-components-and-the-fetch-decode-execute-cycle
title: CPU components and the fetch-decode-execute cycle
version: 1
updated: 2026-12-27
minutes: 100
---
# Objectives
- Describe the purpose of the arithmetic logic unit (ALU), the control unit (CU) and the registers: program counter (PC), memory address register (MAR), memory data register (MDR), current instruction register (CIR) and accumulator (ACC).
- Describe the address bus, data bus and control bus: what each carries, its direction, and how its width affects the system.
- Explain the fetch-decode-execute cycle step by step, including the exact effect of each step on the registers, using register transfer notation.
- Relate the cycle to assembly language programs, using the Little Man Computer (LMC) instruction set and its machine code.
- Trace short LMC programs, including branches, recording register and memory contents after each cycle.
- Answer OCR H446 questions on processor structure and the cycle with precise, mark-earning language.

# Prerequisites
- Binary and denary numbers, and the idea that memory is a numbered list of locations each holding a value.
- The idea of a program as a sequence of instructions.
- No previous assembly language is needed; the Little Man Computer is introduced here.

# Why the processor's structure matters
Every program you write, whether in Python, Java or OCaml, ends up as a sequence of very simple machine instructions: load a value, add a value, store a value, jump somewhere else if a condition holds. The processor carries these out one at a time, billions of times a second, by repeating one short routine: **fetch** the next instruction from memory, **decode** it to work out what it means, and **execute** it. Understanding this cycle explains why programs behave as they do: why a loop is a jump backwards, why accessing memory is slower than using a register, why an infinite loop never stops on its own, and why some changes to hardware make programs faster.

The OCR A-level Computer Science specification (H446) begins its first component with exactly this material. Section 1.1.1, the structure and function of the processor, asks you to know the ALU, the control unit and the registers (PC, ACC, MAR, MDR, CIR), the data, address and control buses, how these relate to assembly language programs, and the fetch-decode-execute cycle including its effects on registers. Later topics in the same section (processor performance, pipelining, and Von Neumann, Harvard and contemporary architectures) build on this lesson, so it is worth getting the details exactly right now.

There is a second reason to learn this carefully: questions on it are among the most reliable marks on Paper 1. The answers are precise and predictable. A student who can write "the contents of the PC are copied into the MAR" earns marks that a student who writes "the computer looks at the next instruction" does not.

Pause and predict: the processor needs to know where the next instruction is. Before reading on, guess what kind of value it stores to keep track of this, and what must happen to that value after each instruction.

# The stored program idea
Modern general-purpose computers follow the **stored program concept**, usually credited to John von Neumann's 1945 report on the EDVAC design. Its key idea is that **instructions and data are both stored in the same main memory**, as numbers, and the processor fetches instructions from memory one at a time and executes them in sequence.

Before this idea, many machines were programmed by physically rewiring them or by setting switches. Storing the program in memory meant a new program could be loaded as easily as new data, and programs could even treat other programs as data (which is what compilers and operating systems do).

The basic picture has three parts.

- **Main memory** (RAM): a large set of numbered locations. Each location has an **address** (its number) and holds a **value** (its contents). The value might be an instruction or a piece of data; memory itself does not know which.
- **The processor** (CPU): reads instructions and data from memory, carries out instructions, and writes results back.
- **Buses**: the sets of parallel wires that connect the processor to memory and to input/output controllers.

::: viz svg | The processor, main memory and the three buses. The address bus carries addresses one way, from the CPU to memory; the data bus carries values both ways; the control bus carries signals such as memory read and memory write in both directions.
<svg viewBox="0 0 640 330" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif" font-size="13">
<rect x="10" y="10" width="330" height="310" rx="12" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="20" y="32" fill="currentColor" font-weight="700">Processor (CPU)</text>
<rect x="25" y="48" width="140" height="58" rx="8" fill="none" stroke="currentColor"/>
<text x="95" y="73" fill="currentColor" text-anchor="middle" font-weight="600">Control unit</text>
<text x="95" y="92" fill="currentColor" text-anchor="middle" font-size="11">decodes, coordinates</text>
<rect x="185" y="48" width="140" height="58" rx="8" fill="none" stroke="currentColor"/>
<text x="255" y="73" fill="currentColor" text-anchor="middle" font-weight="600">ALU</text>
<text x="255" y="92" fill="currentColor" text-anchor="middle" font-size="11">arithmetic, logic</text>
<rect x="25" y="122" width="90" height="34" rx="6" fill="none" stroke="currentColor"/><text x="70" y="144" fill="currentColor" text-anchor="middle">PC</text>
<rect x="125" y="122" width="90" height="34" rx="6" fill="none" stroke="currentColor"/><text x="170" y="144" fill="currentColor" text-anchor="middle">CIR</text>
<rect x="225" y="122" width="100" height="34" rx="6" fill="none" stroke="currentColor"/><text x="275" y="144" fill="currentColor" text-anchor="middle">ACC</text>
<rect x="25" y="200" width="130" height="34" rx="6" fill="none" stroke="currentColor"/><text x="90" y="222" fill="currentColor" text-anchor="middle">MAR</text>
<rect x="25" y="260" width="130" height="34" rx="6" fill="none" stroke="currentColor"/><text x="90" y="282" fill="currentColor" text-anchor="middle">MDR</text>
<text x="180" y="235" fill="currentColor" font-size="11">address out</text>
<text x="180" y="297" fill="currentColor" font-size="11">data in and out</text>
<rect x="470" y="10" width="160" height="310" rx="12" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="550" y="32" fill="currentColor" text-anchor="middle" font-weight="700">Main memory</text>
<text x="490" y="62" fill="currentColor" font-size="12">address | contents</text>
<text x="490" y="88" fill="currentColor" font-family="ui-monospace, monospace">00  |  901</text>
<text x="490" y="110" fill="currentColor" font-family="ui-monospace, monospace">01  |  306</text>
<text x="490" y="132" fill="currentColor" font-family="ui-monospace, monospace">02  |  901</text>
<text x="490" y="154" fill="currentColor" font-family="ui-monospace, monospace">...</text>
<line x1="155" y1="217" x2="468" y2="217" stroke="currentColor" stroke-width="3"/>
<polygon points="468,211 468,223 478,217" fill="currentColor"/>
<text x="380" y="208" fill="currentColor" text-anchor="middle" font-weight="600">address bus</text>
<line x1="165" y1="277" x2="458" y2="277" stroke="currentColor" stroke-width="3"/>
<polygon points="468,277 458,271 458,283" fill="currentColor"/>
<polygon points="155,277 165,271 165,283" fill="currentColor"/>
<text x="380" y="268" fill="currentColor" text-anchor="middle" font-weight="600">data bus</text>
<line x1="350" y1="100" x2="458" y2="100" stroke="currentColor" stroke-width="3" stroke-dasharray="7 5"/>
<polygon points="468,100 458,94 458,106" fill="currentColor"/>
<polygon points="340,100 350,94 350,106" fill="currentColor"/>
<text x="405" y="90" fill="currentColor" text-anchor="middle" font-weight="600">control bus</text>
<text x="405" y="122" fill="currentColor" text-anchor="middle" font-size="11">read, write, clock,</text>
<text x="405" y="137" fill="currentColor" text-anchor="middle" font-size="11">interrupt signals</text>
</svg>
:::

# The control unit and the ALU
Inside the processor, two components do the work and a small set of registers hold the values being worked on.

**The control unit (CU)** directs and coordinates the operation of the processor. It:

- controls the fetch-decode-execute cycle, deciding what happens at each step;
- **decodes** instructions held in the CIR, working out which operation is required and what it applies to;
- sends **control signals** along the control bus and inside the CPU, for example telling memory to read or write, or telling the ALU which operation to perform;
- manages the movement of data between registers, the ALU and memory.

The CU is often described as the part that "tells everything else what to do". It does not perform calculations itself.

**The arithmetic logic unit (ALU)** performs:

- **arithmetic operations**: addition, subtraction, and in many processors multiplication, division, increment and decrement;
- **logical operations**: AND, OR, NOT and XOR on binary values;
- **comparisons**: for example testing whether a value is zero, negative, or equal to another, which set flags that later instructions (branches) use;
- **shifts**: moving the bits of a value left or right.

The ALU takes its inputs from registers (in the simple model used by OCR, usually the accumulator and the MDR) and puts its result into a register (usually the accumulator).

In a real processor the control unit is either **hardwired** (built from fixed logic circuits, which is fast) or **microprogrammed** (each machine instruction is carried out by a short sequence of simpler internal steps stored in a small control memory, which is more flexible). You do not need the details for OCR, but the distinction reappears when RISC and CISC processors are compared.

A useful way to remember the division of labour: the CU **decides**, the ALU **calculates**, the registers **hold**, and the buses **carry**.

# The registers
A **register** is a very small, very fast storage location inside the processor. Registers are faster to access than main memory because they are built into the CPU and are directly wired to the CU and ALU. The OCR specification names five **dedicated** (special-purpose) registers, each with one job in the cycle.

| Register | Full name | What it holds |
|---|---|---|
| PC | Program counter | The **address** of the next instruction to be fetched. |
| MAR | Memory address register | The **address** of the memory location about to be read from or written to. |
| MDR | Memory data register | The **data or instruction** just read from memory, or about to be written to memory. |
| CIR | Current instruction register | The **instruction** currently being decoded and executed. |
| ACC | Accumulator | The **result** of calculations done by the ALU; the main working value. |

Pay attention to whether each register holds an **address** or a **value**. The PC and MAR always hold addresses. The MDR holds whatever value has come from or is going to memory, which might be an instruction or data. The CIR holds an instruction. The ACC holds data.

Some important details:

- **The PC is incremented during the fetch stage**, so that it points to the next instruction while the current one is decoded and executed. This is why, if an instruction is a jump (branch), it works by **overwriting** the PC with a new address.
- **The MAR and MDR are the processor's only doors to memory.** Every memory access goes through them: the address in the MAR goes out on the address bus, and the value travels between memory and the MDR on the data bus. The MDR is sometimes called the **memory buffer register (MBR)**; OCR uses MDR.
- **The CIR** holds a copy of the instruction while it is being decoded and executed. Keeping it in its own register frees the MDR for any memory access the instruction needs during execution.
- **The ACC** is where the ALU puts its results in a simple "accumulator machine" such as the LMC. Real processors have many **general-purpose registers** (for example sixteen in a typical ARM processor) that programs can use freely, as well as a **status register** holding flags such as zero, negative, carry and overflow, which record facts about the last ALU result.

Pause and predict: an instruction says "load the value stored at address 20 into the accumulator". Which registers will hold the number 20 at some point while it runs, and which will hold the value found at address 20?

# The buses
A **bus** is a set of parallel wires connecting components, each wire carrying one bit at a time. The system bus is made of three buses with different jobs.

**The address bus** carries the **address** of the memory location (or input/output port) being accessed, from the processor to memory. It is **unidirectional**: addresses only go out from the CPU (the MAR puts its contents on it). Its **width**, the number of wires, determines how many different locations can be addressed: with $n$ wires there are $2^n$ possible addresses. A 16-bit address bus can address $2^{16} = 65{,}536$ locations; a 32-bit address bus, $2^{32}$ (about 4.3 billion); a 64-bit design far more. Increasing the width of the address bus increases the maximum amount of memory that can be addressed.

**The data bus** carries **data and instructions** between the processor and memory (and input/output devices). It is **bidirectional**: values travel to the CPU when reading and from the CPU when writing. Its **width** determines how many bits can be transferred at once. A wider data bus can transfer a whole word (or more) in one operation, so fewer transfers are needed and performance improves.

**The control bus** carries **control signals** that coordinate the system, in both directions. Examples include:

- **memory read** and **memory write**: telling memory whether to put the contents of the addressed location onto the data bus or to store what is on the data bus;
- the **clock** signal, which synchronises operations;
- **interrupt request** signals from devices that need attention;
- **bus request** and **bus grant**, used when another device (such as a DMA controller) wants to use the buses;
- **reset**.

Each line of the control bus usually carries one particular signal, so the control bus is better described as a collection of separate signal lines than as a value of a certain width.

A summary table is worth memorising, because questions often ask for one fact per bus.

| Bus | Carries | Direction | Effect of greater width |
|---|---|---|---|
| Address | Memory addresses | CPU to memory only | More addressable locations ($2^n$) |
| Data | Data and instructions | Both ways | More bits transferred per operation |
| Control | Control signals (read, write, clock, interrupts) | Both ways | (Individual signal lines) |

# The fetch stage, step by step
Now put the pieces together. The processor repeats the **fetch-decode-execute cycle** for as long as it runs. The fetch stage is the same for every instruction, so learn it exactly.

The notation below is **register transfer notation**: $\text{MAR} \leftarrow [\text{PC}]$ means "the contents of the PC are copied into the MAR". Square brackets mean "the contents of", and $[\text{Memory}[\text{MAR}]]$ means "the contents of the memory location whose address is in the MAR".

::: viz steps | The fetch stage for an instruction at address 00. Step through and watch which register changes at each step. Here memory location 00 holds the instruction 901 (INP in LMC machine code).
**Start.** PC = 00 (the address of the next instruction). MAR, MDR and CIR hold whatever was left from before.

| PC | MAR | MDR | CIR | ACC |
|---|---|---|---|---|
| 00 | – | – | – | – |
--- step
**Step 1: $\text{MAR} \leftarrow [\text{PC}]$.** The address of the next instruction is copied from the PC to the MAR. The MAR now puts 00 on the **address bus**.

| PC | MAR | MDR | CIR | ACC |
|---|---|---|---|---|
| 00 | **00** | – | – | – |
--- step
**Step 2: $\text{PC} \leftarrow [\text{PC}] + 1$.** The PC is incremented so it points to the next instruction. (This can happen at the same time as step 3, while memory is being read.)

| PC | MAR | MDR | CIR | ACC |
|---|---|---|---|---|
| **01** | 00 | – | – | – |
--- step
**Step 3: $\text{MDR} \leftarrow [\text{Memory}[\text{MAR}]]$.** The control unit sends a **memory read** signal on the control bus. Memory places the contents of location 00 on the **data bus**, and they are copied into the MDR.

| PC | MAR | MDR | CIR | ACC |
|---|---|---|---|---|
| 01 | 00 | **901** | – | – |
--- step
**Step 4: $\text{CIR} \leftarrow [\text{MDR}]$.** The instruction is copied from the MDR into the CIR, ready to be decoded. The fetch stage is complete.

| PC | MAR | MDR | CIR | ACC |
|---|---|---|---|---|
| 01 | 00 | 901 | **901** | – |
:::

In words, as you would write it in an exam:

1. The contents of the PC (the address of the next instruction) are copied to the MAR.
2. The PC is incremented by 1, so it holds the address of the following instruction.
3. The address in the MAR is sent along the address bus to memory, and a read signal is sent along the control bus. The contents of that memory location are sent along the data bus and copied into the MDR.
4. The contents of the MDR are copied into the CIR.

**Why is the PC incremented so early?** Because once the instruction is in the CIR, the processor no longer needs its address, and incrementing early means the PC is ready for the next fetch. It also means that a branch instruction, executed later, simply overwrites the PC with the branch destination, and the next fetch automatically goes there.

**Why go through the MDR to the CIR?** Because the MDR is the only register connected to the data bus. The instruction must arrive there first. Copying it to the CIR leaves the MDR free for any data the instruction needs to read or write during its execution.

# Decode and execute
**Decode.** The control unit examines the instruction in the CIR and splits it into two parts:

- the **opcode** (operation code), which says what to do: load, add, store, branch, and so on;
- the **operand**, which says what to do it to: usually an address in memory, sometimes a value or a register.

In LMC machine code the instruction 520 has opcode 5 (load) and operand 20 (address 20). The CU then prepares the control signals needed to carry out that operation.

**Execute.** What happens now depends on the opcode. The common patterns, in register transfer notation, are:

| Instruction (LMC) | Meaning | Execute steps |
|---|---|---|
| `LDA 20` | Load the value at address 20 into the ACC | $\text{MAR} \leftarrow 20$; $\text{MDR} \leftarrow [\text{Memory}[\text{MAR}]]$; $\text{ACC} \leftarrow [\text{MDR}]$ |
| `ADD 21` | Add the value at address 21 to the ACC | $\text{MAR} \leftarrow 21$; $\text{MDR} \leftarrow [\text{Memory}[\text{MAR}]]$; $\text{ACC} \leftarrow [\text{ACC}] + [\text{MDR}]$ (ALU) |
| `SUB 21` | Subtract the value at address 21 from the ACC | as `ADD`, with $\text{ACC} \leftarrow [\text{ACC}] - [\text{MDR}]$ |
| `STA 22` | Store the ACC at address 22 | $\text{MAR} \leftarrow 22$; $\text{MDR} \leftarrow [\text{ACC}]$; $\text{Memory}[\text{MAR}] \leftarrow [\text{MDR}]$ (write signal) |
| `BRA 05` | Branch always to address 05 | $\text{PC} \leftarrow 05$ |
| `BRZ 05` | Branch to 05 if the ACC is zero | if $[\text{ACC}] = 0$ then $\text{PC} \leftarrow 05$ |
| `BRP 05` | Branch to 05 if the ACC is zero or positive | if $[\text{ACC}] \ge 0$ then $\text{PC} \leftarrow 05$ |

Look at how memory is accessed during execution: the operand address goes into the MAR, and data travels through the MDR, exactly as in the fetch stage. Every memory access, whether for an instruction or for data, uses the MAR, the MDR and the buses in the same way. Only a store sends a **write** signal; every other access sends a **read** signal.

Look also at the branches. A branch does not access memory at all during execution: it only changes the PC. Because the PC was already incremented during fetch, a branch that is **not taken** leaves the PC pointing to the next instruction in sequence, and a branch that **is** taken overwrites it. This is how loops and if statements work at the machine level.

::: viz numberline from=-5 to=5 int=yes x=0 | Drag the accumulator value. A is "BRZ would branch" (ACC = 0); B is "BRP would branch" (ACC ≥ 0). Whenever BRZ branches, BRP also branches, but not the other way round: at ACC = 3, BRP branches and BRZ does not.
A: x = 0
B: x >= 0
:::

**What the operand means: a first look at addressing modes.** In every LMC instruction above, the operand is an **address**: `ADD 21` adds the value stored **at** address 21, not the number 21. This is called **direct addressing**, and it is the only mode the LMC has. Real instruction sets, and the OCR specification in section 1.4, use several modes, and each one changes the execute stage:

- **Immediate addressing**: the operand **is** the value. "Add 21" would add the number 21 to the accumulator, with no memory access during execution: $\text{ACC} \leftarrow [\text{ACC}] + 21$. It is fast because it skips the MAR and MDR, but the value is fixed in the program.
- **Direct addressing**: the operand is the address of the value, as in the LMC. One memory access is needed during execution.
- **Indirect addressing**: the operand is the address of a location that holds **another address**, where the value is. Two memory accesses are needed: first to fetch the address, then to fetch the value. This lets a program follow pointers.
- **Indexed addressing**: the address used is the operand **plus** the contents of an index register. Incrementing the index register steps through consecutive locations, which is how arrays are processed in a loop.

The fetch stage is identical in every case; only the execute stage differs, and you can always work it out by asking "how many times must the MAR and MDR be used, and what goes into the MAR each time?" That question also explains why some instructions take longer than others to execute: each memory access is a trip along the buses to main memory, which is much slower than moving values between registers.

**How long is a cycle?** Each register transfer, ALU operation or memory access is triggered by the **clock**, a signal on the control bus that ticks at a fixed rate. A simple instruction might need three or four ticks to fetch and one or two to execute; one needing a memory access during execution takes more. A processor with a clock speed of 3 GHz ticks three billion times a second, so even with several ticks per instruction it completes hundreds of millions of instructions per second. The next lesson, on performance factors, develops this.

**After execute**, the cycle starts again with a fetch from the address now in the PC. In real processors the CU also checks for **interrupts** at the end of each cycle; that is covered below.

# The Little Man Computer
The **Little Man Computer** (LMC), created by Stuart Madnick at MIT in 1965, is a simplified model computer used by OCR to teach assembly language and the cycle. It is an accumulator machine with:

- **100 memory locations** ("mailboxes"), addresses 00 to 99, each holding a three-digit number;
- an **accumulator**, a **program counter**, an **input** and an **output**;
- a set of instructions, each written as a three-digit number in memory.

Its instruction set is small enough to learn completely.

| Mnemonic | Machine code | Meaning |
|---|---|---|
| `ADD xx` | 1xx | Add the value at address xx to the ACC |
| `SUB xx` | 2xx | Subtract the value at address xx from the ACC |
| `STA xx` | 3xx | Store the ACC at address xx |
| `LDA xx` | 5xx | Load the value at address xx into the ACC |
| `BRA xx` | 6xx | Branch always to address xx |
| `BRZ xx` | 7xx | Branch to xx if the ACC is zero |
| `BRP xx` | 8xx | Branch to xx if the ACC is zero or positive |
| `INP` | 901 | Input a value into the ACC |
| `OUT` | 902 | Output the value in the ACC |
| `HLT` | 000 | Stop |
| `DAT` | (the data value) | Not an instruction: reserves a memory location, optionally with an initial value |

So the first digit of each machine code instruction is the **opcode** and the last two digits are the **operand** (an address). `LDA 15` is stored as 515; `BRZ 07` as 707. Opcode 4 is unused in the standard set.

**Assembly language and labels.** Programs are written in **assembly language** using mnemonics and **labels**, symbolic names for addresses. An **assembler** translates them into machine code, working out the address of each label. For example:

```text
        INP
        STA first
        INP
        ADD first
        OUT
        HLT
first   DAT
```

The assembler places these in addresses 00 to 06, so `first` means address 06, and the machine code is 901, 306, 901, 106, 902, 000, 000. This is the "relationship to assembly language programs" the specification asks for: each mnemonic corresponds to one machine instruction, and each instruction is carried out by one fetch-decode-execute cycle.

**A note on negative numbers.** Memory locations in the classic LMC hold values from 000 to 999. Most LMC simulators let the accumulator hold values from −999 to 999 so that `SUB` can produce negative results and `BRP` can test them. If a question depends on this, it will say so.

# Tracing programs
A **trace table** records the state of the processor after each instruction. Tracing is the best way to check that you understand both the cycle and the program, and OCR questions frequently ask you to complete one.

::: viz steps | A trace of the adding program with inputs 7 and 5. Each step is one complete fetch-decode-execute cycle. The PC column shows the value after the fetch has incremented it.
**The program in memory.**

| Address | 00 | 01 | 02 | 03 | 04 | 05 | 06 |
|---|---|---|---|---|---|---|---|
| Contents | 901 | 306 | 901 | 106 | 902 | 000 | 000 |
| Assembly | INP | STA first | INP | ADD first | OUT | HLT | first DAT |
--- step
**Cycle 1: INP (address 00).** Fetch: MAR ← 00, PC ← 01, MDR ← 901, CIR ← 901. Execute: the input 7 is placed in the ACC.

| PC | CIR | ACC | Memory[06] | Output |
|---|---|---|---|---|
| 01 | 901 | 7 | 0 | |
--- step
**Cycle 2: STA 06 (address 01).** Execute: MAR ← 06, MDR ← 7, Memory[06] ← 7 (write signal).

| PC | CIR | ACC | Memory[06] | Output |
|---|---|---|---|---|
| 02 | 306 | 7 | **7** | |
--- step
**Cycle 3: INP (address 02).** Execute: the input 5 is placed in the ACC, replacing 7.

| PC | CIR | ACC | Memory[06] | Output |
|---|---|---|---|---|
| 03 | 901 | **5** | 7 | |
--- step
**Cycle 4: ADD 06 (address 03).** Execute: MAR ← 06, MDR ← 7, ACC ← 5 + 7 (ALU).

| PC | CIR | ACC | Memory[06] | Output |
|---|---|---|---|---|
| 04 | 106 | **12** | 7 | |
--- step
**Cycle 5: OUT (address 04).** Execute: the ACC is sent to the output.

| PC | CIR | ACC | Memory[06] | Output |
|---|---|---|---|---|
| 05 | 902 | 12 | 7 | **12** |
--- step
**Cycle 6: HLT (address 05).** Execute: the processor stops. Six cycles in total; the program printed 12.

| PC | CIR | ACC | Memory[06] | Output |
|---|---|---|---|---|
| 06 | 000 | 12 | 7 | 12 |
:::

**A loop.** Branching instructions make loops. This program counts down from an input value to zero:

```text
        INP
loop    OUT
        SUB one
        BRP loop
        HLT
one     DAT 1
```

The assembler places `loop` at address 01 and `one` at address 05. With input 3: the ACC is 3, output 3, subtract 1 to get 2, `BRP` sees 2 ≥ 0 and sets the PC to 01; output 2; subtract to 1, branch; output 1; subtract to 0, branch (0 counts as positive for `BRP`); output 0; subtract to −1, `BRP` does not branch, so the PC stays at 04 (it was incremented during fetch); `HLT`. The outputs are 3, 2, 1, 0: four values.

This is a `while` loop written by hand. A high-level `while n >= 0: print(n); n -= 1` compiles into essentially this pattern: a body, an update, and a conditional branch back to the start.

**Tracing tips.**

- Record the PC **after** the fetch increments it, unless the question's table says otherwise. A taken branch then overwrites it during execute.
- Track memory locations that are written by `STA`, because later `LDA` and `ADD` instructions read them.
- Remember that `INP` and `LDA` **replace** the ACC, while `ADD` and `SUB` **modify** it.
- `DAT` lines are data, not instructions. A program that runs into its `DAT` area without halting will try to execute the data as instructions, which is a classic bug.

# Interrupts and the wider cycle
Real processors must also respond to events outside the program: a key press, a disk transfer finishing, a timer expiring, an error. These raise an **interrupt**, a signal (often on the control bus) that asks the processor for attention.

The control unit checks for interrupts **at the end of each fetch-decode-execute cycle**, after the current instruction has finished. If an interrupt of high enough priority is waiting, the processor:

1. saves the contents of its registers (including the PC) onto a **stack** in memory, so the current program can be resumed later;
2. loads the PC with the address of the appropriate **interrupt service routine** (ISR);
3. runs the ISR using the normal fetch-decode-execute cycle;
4. restores the saved register contents and continues the interrupted program from exactly where it left off.

Checking only between instructions means no instruction is left half done. Interrupts and their handling are covered in more depth with operating systems (OCR 1.2.1), but they belong here because they explain why the cycle has a fourth, often unspoken, step: "check for interrupts".

The cycle also explains the factors covered in the next lessons:

- **Clock speed**: each step of the cycle takes one or more clock ticks, so a faster clock completes more cycles per second.
- **Cache**: fetching from main memory through the MAR and MDR is slow compared with the CPU; a cache close to the processor holds recently used instructions and data so many fetches are faster.
- **Pipelining**: while one instruction is being executed, the next can be decoded and the one after fetched, overlapping the stages.
- **Multiple cores**: several complete processors, each running its own cycle.

# How OCR examines this
Questions on this topic appear on Paper 1 (Computer Systems), usually as a group of short-answer parts worth 1 to 6 marks each.

**Type 1: state the purpose of a component.** "State the purpose of the program counter." Answer with the precise content: "it holds the address of the next instruction to be fetched". One clear sentence per mark.

**Type 2: describe the fetch stage.** Usually 4 marks. Give each register transfer in order, naming the registers and, where relevant, the buses. "The address is copied from the PC to the MAR. The PC is incremented. The instruction at the address in the MAR is copied into the MDR via the data bus. The contents of the MDR are copied to the CIR."

**Type 3: buses.** "Describe the function of the address bus" or "explain the effect of increasing the width of the data bus". Mention what is carried, the direction and the effect of width.

**Type 4: execute a given instruction.** "Describe how the instruction `ADD 21` is executed." Include the MAR, MDR, ALU and ACC, in order.

**Type 5: LMC programs.** Write a short program, complete a trace table, or explain what a program does. Labels, branches and `DAT` lines must be correct.

**Type 6: relate to performance or architecture.** For example, why the PC is incremented during fetch, or how a branch affects the next fetch.

The marks reward **precise nouns**: "address", "contents", "copied", "incremented", "data bus", "memory read signal". Vague descriptions ("the CPU gets the instruction") earn little.

# Worked examples
::: example d1 | Registers that hold addresses and registers that hold values
For each of the PC, MAR, MDR, CIR and ACC, say whether it holds an address, an instruction, data, or more than one of these, and give its purpose.
--- solution
- **PC**: an **address**, the address of the next instruction to be fetched.
- **MAR**: an **address**, the address of the memory location about to be read from or written to (an instruction's address during fetch, a data address during execute).
- **MDR**: an **instruction or data**, whichever has just been read from memory or is about to be written to it.
- **CIR**: an **instruction**, the one currently being decoded and executed.
- **ACC**: **data**, the result of the most recent ALU operation or the value most recently loaded or input.

The two "address" registers are the PC and the MAR; mixing these up with the MDR is the most common error.
:::

::: example d2 | Executing a store instruction
The CIR holds the LMC instruction 314 and the ACC holds 42. Describe the execute stage in terms of the registers and buses, and state what changes in memory.
--- solution
Decode: opcode 3 is `STA`; operand 14 is the address.

Execute:
1. The operand 14 is copied into the MAR: $\text{MAR} \leftarrow 14$. The MAR places 14 on the address bus.
2. The contents of the ACC are copied into the MDR: $\text{MDR} \leftarrow [\text{ACC}] = 42$.
3. A **memory write** signal is sent on the control bus, and the contents of the MDR are sent along the data bus to memory location 14: $\text{Memory}[14] \leftarrow 42$.

Memory location 14 now holds 42, replacing whatever it held before. The ACC still holds 42 (storing copies the value, it does not remove it). The PC is unchanged by the execute stage; it was already incremented during fetch.
:::

::: example d2 | Address bus width
A processor has a 24-bit address bus and each memory location holds one byte. (a) How many locations can it address? (b) What is the maximum memory size in MiB? (c) The manufacturer widens the data bus from 16 to 32 bits. What changes, and what does not?
--- solution
(a) $2^{24} = 16{,}777{,}216$ locations.

(b) Each location is one byte, so the maximum is $2^{24}$ bytes. Since $1\ \text{MiB} = 2^{20}$ bytes, this is $2^{24} / 2^{20} = 2^4 = 16$ MiB.

(c) A wider **data** bus means 32 bits can be transferred in one operation instead of 16, so fewer transfers are needed to move the same amount of data, and performance can improve. It does **not** change the number of addressable locations, which depends only on the **address** bus width.
:::

::: example d2 | Writing an LMC program with a branch
Write an LMC program that inputs two numbers and outputs the larger one.
--- solution
Idea: compute first − second. If the result is zero or positive, the first is at least as large; otherwise the second is larger.

```text
        INP
        STA first
        INP
        STA second
        LDA first
        SUB second
        BRP firstbig
        LDA second
        OUT
        HLT
firstbig LDA first
        OUT
        HLT
first   DAT
second  DAT
```

**Trace with inputs 4 and 9.** After `SUB second`, the ACC is $4 - 9 = -5$, so `BRP` does not branch; the program loads 9 and outputs it. **With inputs 9 and 4**, the ACC is 5, `BRP` branches to `firstbig`, which loads 9 and outputs it. With equal inputs the ACC is 0, `BRP` branches (zero counts as positive), and the first value is output, which is correct.

The program uses each `HLT` to stop at the end of each branch, so that execution never runs into the other branch or into the `DAT` locations.
:::

::: example d3 | Tracing a loop and counting cycles
Trace the countdown program below with input 2, giving the outputs and the total number of fetch-decode-execute cycles until it halts.

```text
00      INP
01 loop OUT
02      SUB one
03      BRP loop
04      HLT
05 one  DAT 1
```
--- solution
| Cycle | Address | Instruction | ACC after | PC after | Output |
|---|---|---|---|---|---|
| 1 | 00 | INP | 2 | 01 | |
| 2 | 01 | OUT | 2 | 02 | 2 |
| 3 | 02 | SUB 05 | 1 | 03 | |
| 4 | 03 | BRP 01 | 1 | **01** (branch taken) | |
| 5 | 01 | OUT | 1 | 02 | 1 |
| 6 | 02 | SUB 05 | 0 | 03 | |
| 7 | 03 | BRP 01 | 0 | **01** (taken: 0 ≥ 0) | |
| 8 | 01 | OUT | 0 | 02 | 0 |
| 9 | 02 | SUB 05 | −1 | 03 | |
| 10 | 03 | BRP 01 | −1 | 04 (not taken) | |
| 11 | 04 | HLT | −1 | 05 | |

Outputs: 2, 1, 0. **Eleven cycles.** In general, with input $n \ge 0$, the loop body (OUT, SUB, BRP) runs $n + 1$ times, giving $1 + 3(n + 1) + 1 = 3n + 5$ cycles; for $n = 2$ that is 11.
:::

::: stretch | Multiplication without a multiply instruction
The LMC has no multiply instruction. Write an LMC program that inputs two non-negative integers $a$ and $b$ and outputs $a \times b$ by repeated addition. Then give a formula for the number of fetch-decode-execute cycles your program uses, in terms of $b$, and explain what this suggests about why real processors include hardware multiplication.
--- solution
One solution adds $a$ to a running total $b$ times, counting $b$ down to zero.

```text
        INP
        STA a
        INP
        STA b
loop    LDA b
        BRZ done
        SUB one
        STA b
        LDA total
        ADD a
        STA total
        BRA loop
done    LDA total
        OUT
        HLT
a       DAT
b       DAT
total   DAT 0
one     DAT 1
```

**Cycle count.** The four input-and-store instructions take 4 cycles. Each pass through the loop when $b > 0$ executes `LDA b`, `BRZ`, `SUB one`, `STA b`, `LDA total`, `ADD a`, `STA total`, `BRA loop`: 8 cycles, and this happens $b$ times. The final check when $b = 0$ executes `LDA b` and `BRZ` (2 cycles), then `LDA total`, `OUT`, `HLT` (3 cycles). Total: $4 + 8b + 2 + 3 = 8b + 9$ cycles.

**Check.** With $a = 6$, $b = 3$: the total becomes 6, 12, 18, and the program outputs 18 after $8 \times 3 + 9 = 33$ cycles.

**Interpretation.** The time grows in proportion to $b$, so multiplying by 900 would take more than 7,000 cycles. Real processors include multiplier circuits in the ALU that compute a product in a few clock cycles regardless of the values, which is why instruction sets include multiply instructions even though multiplication can be built from addition. This is also a first glimpse of the RISC versus CISC trade-off: fewer, simpler instructions against more, more powerful ones.
:::

# Common mistakes
- Saying the PC holds "the next instruction" rather than "the **address** of the next instruction".
- Confusing the MAR (an address) with the MDR (the data or instruction at that address).
- Leaving out the PC increment, or putting it after the execute stage.
- Copying directly from memory into the CIR, skipping the MDR.
- Calling the address bus bidirectional. Addresses go one way, from the CPU.
- Saying a wider data bus allows more memory to be addressed; that is the address bus.
- Saying the ALU decodes instructions; decoding is done by the control unit.
- In LMC traces, forgetting that `BRP` branches when the ACC is zero, or that a branch not taken leaves the PC at the next instruction.
- Letting an LMC program run into its `DAT` locations because a `HLT` is missing.

# Exam technique
- Use the exact register names and full names on first use: "the program counter (PC)".
- In fetch-stage answers, write one register transfer per sentence, in order, and mention the address bus, data bus and a read signal where they are used.
- Always distinguish **address** from **contents**: "the address held in the PC is copied to the MAR", "the contents of the location are copied into the MDR".
- For bus questions, give three facts: what it carries, its direction, the effect of its width.
- In LMC questions, write labels on the left, use `DAT` for every variable, and check every path ends in `HLT`.
- Complete trace tables one cycle per row, and only fill a cell when its value changes, unless the table says otherwise.
- If asked "why", give the reason, not just the fact: "the PC is incremented during fetch so that it holds the address of the next instruction while the current one executes".

# Board notes
- OCR H446 A-level Computer Science, Component 01 (Computer Systems), 1.1.1 Structure and function of the processor: (a) the ALU, control unit and registers (PC, ACC, MAR, MDR, CIR), buses (data, address, control), and how this relates to assembly language programs; (b) the fetch-decode-execute cycle, including its effects on registers. Further points in 1.1.1 (performance factors, pipelining, architectures) are separate lessons.
- OCR uses the Little Man Computer instruction set in 1.2.4 (types of programming language: assembly language) and in examination questions; the mnemonics are ADD, SUB, STA, LDA, BRA, BRZ, BRP, INP, OUT, HLT and DAT.
- AQA 7517 covers the same processor components and cycle in section 4.7 (Fundamentals of computer organisation and architecture), with its own assembly language rather than the LMC.
- Cambridge Part IA's Digital Electronics and Introduction to Computer Architecture courses build the same ideas from logic gates upwards, and the Nand2Tetris course does so as a sequence of projects.

# Connections
- Processor performance factors: clock speed, cores and cache, explained in terms of the cycle.
- Pipelining: overlapping fetch, decode and execute of successive instructions.
- Von Neumann, Harvard and contemporary architectures: whether instructions and data share memory and buses.
- CISC versus RISC: how complex each instruction is, and how many cycles it takes.
- Assembly language and addressing modes (OCR 1.4): immediate, direct, indirect and indexed addressing change how the operand is used during execution.
- Operating systems and interrupts (OCR 1.2.1): the interrupt check at the end of each cycle.
- Programming: loops and if statements compile to conditional branches; a loop invariant (Further Maths, *Proof by induction*) is what makes such a loop provably correct.

# Summary
- The CU decodes instructions and coordinates the processor with control signals; the ALU performs arithmetic, logic and comparisons.
- PC: address of the next instruction. MAR: address being accessed. MDR: data or instruction read from or written to memory. CIR: current instruction. ACC: results.
- Address bus: addresses, CPU to memory, width sets addressable memory ($2^n$). Data bus: data and instructions, both ways, width sets bits per transfer. Control bus: control signals such as read, write, clock and interrupts.
- Fetch: MAR ← [PC]; PC ← [PC] + 1; MDR ← [Memory[MAR]]; CIR ← [MDR].
- Decode: the CU splits the instruction into opcode and operand.
- Execute: depends on the opcode; memory accesses go through MAR and MDR; branches overwrite the PC.
- The LMC has 100 locations and the instructions ADD 1xx, SUB 2xx, STA 3xx, LDA 5xx, BRA 6xx, BRZ 7xx, BRP 8xx, INP 901, OUT 902, HLT 000, plus DAT.
- Interrupts are checked at the end of each cycle; registers are saved, the ISR runs, and the program resumes.

# Sources
- OCR, A-level Computer Science specification H446, Component 01, section 1.1.1 (structure and function of the processor) and section 1.2.4 (assembly language, Little Man Computer).
- Craig 'n' Dave, OCR A-level Computer Science videos for 1.1.1 (processor components, registers, buses, fetch-decode-execute cycle) and the free H446 cheat sheets.
- Isaac Computer Science (now Ada Computer Science), topic pages on processor components and the fetch-execute cycle.
- N. Nisan and S. Schocken, *From Nand to Tetris*, project 5 (the CPU and computer), for the register-level view of the cycle.
- J. von Neumann, *First Draft of a Report on the EDVAC* (1945), for the stored program concept.
- S. Madnick, the Little Man Computer model (MIT, 1965), as used in OCR teaching materials.

# Retrieval
Q: What does the program counter hold?
A: The address of the next instruction to be fetched.
Q: What is the difference between the MAR and the MDR?
A: The MAR holds the address of the memory location being accessed; the MDR holds the data or instruction read from or written to that location.
Q: List the four steps of the fetch stage.
A: MAR ← [PC]; PC ← [PC] + 1; MDR ← [Memory[MAR]]; CIR ← [MDR].
Q: Which bus is unidirectional, and in which direction?
A: The address bus, from the CPU to memory.
Q: What does the width of the address bus determine?
A: The number of addressable memory locations: 2^n for n wires.
Q: What does the control unit do?
A: Decodes instructions and coordinates the processor by sending control signals, controlling the fetch-decode-execute cycle.
Q: How does a branch instruction work?
A: It overwrites the PC with the branch destination, so the next fetch comes from there.
Q: What is the LMC machine code for STA 14?
A: 314.
Q: When does BRP branch?
A: When the accumulator is zero or positive.
Q: What is in the CIR, and why is it separate from the MDR?
A: The instruction being decoded and executed; keeping it separate frees the MDR for data accesses during execution.
Q: When are interrupts checked?
A: At the end of each fetch-decode-execute cycle.
Q: What does a DAT line do in LMC?
A: Reserves a memory location for data, optionally with an initial value; it is not an instruction.

# Questions
::: q mcq d1 id=cpu-01 sec=1
Which component of the processor decodes instructions?
- [ ] The arithmetic logic unit
- [x] The control unit
- [ ] The memory data register
- [ ] The address bus
- [ ] The accumulator
--- explanation
The control unit decodes the instruction in the CIR and sends the control signals needed to execute it. The ALU performs the calculations.
:::

::: q mcq d1 id=cpu-02 sec=2
What is the key idea of the stored program concept?
- [ ] Programs are stored on punched cards.
- [x] Instructions and data are both stored in the same main memory, and instructions are fetched and executed one at a time.
- [ ] Each program has its own processor.
- [ ] Data is stored in registers and programs in ROM.
- [ ] Programs are wired into the processor.
--- explanation
Storing instructions in memory alongside data means a new program can be loaded like data. This is the Von Neumann model.
:::

::: q mcq d2 id=cpu-03 sec=3
Which operation is performed by the ALU?
- [ ] Copying the PC to the MAR
- [ ] Sending a memory read signal
- [x] Comparing the accumulator with zero
- [ ] Splitting an instruction into opcode and operand
- [ ] Incrementing the memory address bus
--- explanation
Comparisons are ALU operations that set flags used by branches. Copying registers and sending control signals are directed by the CU; splitting the instruction is decoding.
:::

::: q mcq d1 id=cpu-04 sec=4
Which register holds the address of the memory location about to be accessed?
- [ ] PC
- [x] MAR
- [ ] MDR
- [ ] CIR
- [ ] ACC
--- explanation
The memory address register. The PC holds the address of the next **instruction**; during execution the MAR may hold a data address instead.
:::

::: q mcq d2 id=cpu-05 sec=4
During the execution of `LDA 20`, which register holds the value found at address 20 immediately after it has been read from memory?
- [ ] PC
- [ ] MAR
- [x] MDR
- [ ] CIR
- [ ] The address bus
--- explanation
The value travels along the data bus into the MDR, and is then copied into the ACC. The MAR holds the address 20, not the value.
:::

::: q mcq d2 id=cpu-06 sec=5
What is the effect of increasing the width of the address bus from 16 bits to 32 bits?
- [ ] Each data transfer carries twice as many bits.
- [x] The number of addressable memory locations increases from $2^{16}$ to $2^{32}$.
- [ ] The clock speed doubles.
- [ ] Addresses can travel in both directions.
- [ ] The processor can decode more instructions.
--- explanation
An $n$-bit address bus can carry $2^n$ different addresses. Transfer size depends on the data bus.
:::

::: q mcq d2 id=cpu-07 sec=5
Which statement about the buses is correct?
- [ ] The data bus is unidirectional and the address bus is bidirectional.
- [x] The address bus is unidirectional and the data bus is bidirectional.
- [ ] Both are unidirectional.
- [ ] The control bus carries memory addresses.
- [ ] The data bus carries only data, never instructions.
--- explanation
Addresses only go from the CPU to memory. Data and instructions travel both ways on the data bus (instructions are read from memory on it).
:::

::: q mcq d2 id=cpu-08 sec=6
What is the correct order of the fetch stage?
- [ ] MDR ← [PC]; CIR ← [MDR]; PC ← [PC] + 1; MAR ← [CIR]
- [x] MAR ← [PC]; PC ← [PC] + 1; MDR ← [Memory[MAR]]; CIR ← [MDR]
- [ ] CIR ← [PC]; MAR ← [CIR]; MDR ← [Memory[MAR]]; PC ← [PC] + 1
- [ ] MAR ← [PC]; CIR ← [Memory[MAR]]; PC ← [PC] + 1
- [ ] PC ← [PC] + 1; MAR ← [PC]; MDR ← [Memory[MAR]]; CIR ← [MDR]
--- explanation
The address goes from PC to MAR first. Incrementing the PC before copying it (the last option) would fetch the wrong instruction. The instruction must pass through the MDR.
:::

::: q mcq d2 id=cpu-09 sec=7
The CIR holds `BRZ 08` and the ACC holds 5. What happens during execute?
- [ ] The PC is set to 08.
- [x] Nothing changes: the ACC is not zero, so the PC keeps the value it was given during fetch.
- [ ] The ACC is set to 0.
- [ ] The value at address 08 is loaded into the ACC.
- [ ] The processor halts.
--- explanation
`BRZ` branches only if the ACC is zero. The PC already points to the next instruction, so the program continues in sequence.
:::

::: q mcq d2 id=cpu-10 sec=8
What is the LMC machine code for `LDA 15`?
- [ ] 115
- [ ] 315
- [ ] 415
- [x] 515
- [ ] 615
--- explanation
`LDA` has opcode 5, and the operand is the address 15.
:::

::: q mcq d3 id=cpu-11 sec=9
In the countdown program, input 0 is given. Which outputs are produced?
- [ ] None
- [x] 0 only
- [ ] 0 and −1
- [ ] 1 and 0
- [ ] The program never halts
--- explanation
OUT prints 0; SUB makes −1; BRP does not branch on a negative value; HLT. Only 0 is output.
:::

::: q mcq d2 id=cpu-12 sec=10
When does the control unit check for interrupts?
- [ ] Before each fetch stage begins, in the middle of decoding
- [ ] Only when the program halts
- [x] At the end of each fetch-decode-execute cycle
- [ ] During the execute stage of every ADD instruction
- [ ] Only when the PC overflows
--- explanation
Checking after an instruction completes means no instruction is left half finished; registers can then be saved and the ISR run.
:::

::: q mcq d2 id=cpu-13 sec=11
An exam question says "Describe the role of the program counter in the fetch-decode-execute cycle" (2 marks). Which answer is best?
- [ ] It counts the programs that are running.
- [ ] It stores the next instruction.
- [x] It holds the address of the next instruction to be fetched; its contents are copied to the MAR and it is then incremented.
- [ ] It decodes the instruction in the CIR.
- [ ] It sends the program to memory.
--- explanation
The answer gives the content (an address), its use (copied to MAR) and the increment, for two marks. "Stores the next instruction" confuses address with contents.
:::

::: q numeric d1 id=cpu-14 sec=5 answer=65536 tol=0
How many different memory locations can be addressed with a 16-bit address bus?
--- explanation
$2^{16} =$ **65,536**.
:::

::: q numeric d2 id=cpu-15 sec=9 answer=6 tol=0
How many fetch-decode-execute cycles does the adding program (INP, STA first, INP, ADD first, OUT, HLT, first DAT) use from start to halt?
--- explanation
Six instructions are executed: INP, STA, INP, ADD, OUT, HLT. The DAT location is never executed. **6** cycles.
:::

::: q numeric d3 id=cpu-16 sec=9 answer=20 tol=0
Using the countdown program, how many fetch-decode-execute cycles are executed (including HLT) when the input is 5? (Each loop pass is OUT, SUB, BRP.)
--- explanation
The formula is $3n + 5$ for input $n$: $3 \times 5 + 5 =$ **20**. Check: INP (1), six passes of the loop for values 5 down to 0 (18), HLT (1).
:::

::: q written d2 id=cpu-17 sec=6 marks=4
Describe the fetch stage of the fetch-decode-execute cycle, referring to the registers and buses involved.
--- markscheme
- B1 The contents of the PC (the address of the next instruction) are copied to the MAR.
- B1 The PC is incremented (by 1) to point to the next instruction.
- B1 The address in the MAR is sent on the address bus and a read signal on the control bus; the contents of that location are sent along the data bus into the MDR.
- B1 The contents of the MDR are copied into the CIR.
--- model
The address held in the program counter is copied into the memory address register. The program counter is then incremented so that it holds the address of the following instruction. The address in the MAR is placed on the address bus, the control unit sends a memory read signal on the control bus, and the instruction stored at that address is sent along the data bus and copied into the memory data register. Finally the contents of the MDR are copied into the current instruction register, ready to be decoded.
--- explanation
Each sentence carries one register transfer, in order, with the buses named where they are used.
:::

::: q written d2 id=cpu-18 sec=7 marks=4
The CIR holds `ADD 21`. Memory location 21 holds 15 and the ACC holds 10. Describe how the instruction is executed, and state the final contents of the ACC, MAR and MDR.
--- markscheme
- B1 The operand (address 21) is copied into the MAR.
- B1 The contents of location 21 are read (via the data bus) into the MDR.
- B1 The ALU adds the contents of the MDR to the ACC and the result is stored in the ACC.
- B1 Final values: ACC = 25, MAR = 21, MDR = 15.
--- model
After decoding, the control unit copies the operand, address 21, into the MAR. A read signal is sent and the value 15 at address 21 travels along the data bus into the MDR. The ALU adds the contents of the MDR to the contents of the accumulator, $10 + 15$, and the result is placed in the accumulator. Finally the ACC holds 25, the MAR holds 21 and the MDR holds 15.
--- explanation
The MAR keeps the last address used and the MDR the last value transferred.
:::

::: q written d3 id=cpu-19 sec=8 marks=6
Write an LMC program that inputs numbers repeatedly and outputs each one, stopping (without outputting it) when the number 0 is input. Use labels and DAT where needed, and explain how the program uses the branch instructions.
--- markscheme
- B1 Uses INP inside a loop with a label at the start of the loop.
- B1 Uses BRZ to branch to a halting section when the input is zero.
- B1 Outputs each non-zero input with OUT.
- B1 Uses BRA to return to the start of the loop.
- B1 Ends with HLT on the exit path.
- B1 Explanation that BRZ tests the ACC and overwrites the PC when it is zero; BRA always overwrites the PC.
--- model
```text
start   INP
        BRZ end
        OUT
        BRA start
end     HLT
```
The program inputs a value into the accumulator. `BRZ end` tests the accumulator: if it is zero, it overwrites the program counter with the address of `end`, so the next instruction fetched is `HLT` and the program stops without outputting. Otherwise the PC keeps the address of the next instruction, `OUT`, which outputs the value. `BRA start` always overwrites the PC with the address of `start`, so the loop repeats.
--- explanation
No DAT is needed because no value is stored. This is the machine-level form of a `while` loop with a sentinel value.
:::

::: q mcq d1 id=cpu-20 sec=4 kind=detail
What alternative name is sometimes used for the memory data register?
- [ ] Memory address buffer
- [x] Memory buffer register (MBR)
- [ ] Main data register
- [ ] Current data register
- [ ] Instruction buffer
--- explanation
The MDR is also called the memory buffer register; OCR uses MDR.
:::

::: q mcq d2 id=cpu-21 sec=8 kind=detail
Who created the Little Man Computer, and where?
- [ ] Alan Turing, at Manchester
- [x] Stuart Madnick, at MIT
- [ ] John von Neumann, at Princeton
- [ ] Maurice Wilkes, at Cambridge
- [ ] Grace Hopper, at Harvard
--- explanation
Stuart Madnick introduced the LMC at MIT in 1965 as a teaching model.
:::

::: q mcq d2 id=cpu-22 sec=8 kind=detail
Which opcode digit is unused in the standard LMC instruction set?
- [ ] 1
- [ ] 3
- [x] 4
- [ ] 6
- [ ] 9
--- explanation
ADD 1, SUB 2, STA 3, LDA 5, BRA 6, BRZ 7, BRP 8, I/O 9, HLT 0. Opcode 4 is not used.
:::

::: q mcq d2 id=cpu-23 sec=5 kind=detail
Which of these is a signal carried by the control bus?
- [ ] The address of the next instruction
- [ ] The value being stored
- [x] Memory write
- [ ] The opcode of the instruction
- [ ] The contents of the accumulator
--- explanation
Memory read, memory write, clock, interrupt request and bus request are control signals. Addresses go on the address bus and values on the data bus.
:::

::: q numeric d2 id=cpu-24 sec=5 kind=detail answer=16 tol=0
A processor has a 24-bit address bus and byte-addressable memory. What is the maximum memory it can address, in MiB?
--- explanation
$2^{24}$ bytes $= 2^{24}/2^{20}$ MiB $=$ **16** MiB.
:::

::: q mcq d3 id=cpu-25 sec=10 kind=detail
When an interrupt is serviced, why are the processor's registers saved onto a stack first?
- [ ] To clear memory for the interrupt service routine
- [x] So that the interrupted program can resume exactly where it left off once the ISR has finished
- [ ] To speed up the ISR
- [ ] Because the stack is faster than registers
- [ ] So that the ISR can be decoded by the ALU
--- explanation
The PC and other registers record the interrupted program's state; restoring them lets it continue as if nothing had happened.
:::
