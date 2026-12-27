---
id: ocs.1-1-processors-input-output-and-.pipelining
title: Pipelining
version: 1
updated: 2026-12-27
minutes: 100
---
# Objectives
- Explain what pipelining is: overlapping the fetch, decode and execute stages of successive instructions so that several instructions are being processed at once.
- Draw and read a pipeline diagram, cycle by cycle, for a three-stage pipeline.
- Calculate the number of clock cycles needed with and without pipelining, derive the speedup $\dfrac{nk}{k+n-1}$, and explain why it approaches the number of stages.
- Distinguish latency (time for one instruction) from throughput (instructions completed per second), and explain why pipelining improves throughput but not latency.
- Explain why the slowest stage sets the clock, and why stages should be balanced.
- Describe pipeline hazards: structural, data and control hazards, with stalls, operand forwarding and separate instruction and data memories as remedies.
- Explain why a branch causes the pipeline to be flushed, calculate the cost of flushing, and describe how branch prediction reduces it.
- Answer OCR H446 questions on pipelining with precise, mark-earning language.

# Prerequisites
- The CPU components and the fetch-decode-execute cycle, including how a branch overwrites the program counter.
- Processor performance factors: clock speed, clock period, and the performance equation time $=$ instructions $\times$ CPI $\div$ clock speed.
- The Little Man Computer instruction set, especially BRA, BRZ and BRP.

# Why pipelining matters
In the fetch-decode-execute cycle as described so far, the processor finishes one instruction completely before starting the next. While an instruction is being executed, the circuitry that fetches instructions sits idle; while the next one is being fetched, the ALU sits idle. Most of the processor is waiting most of the time.

**Pipelining** removes that waste. While one instruction is being executed, the next is being decoded and the one after that is being fetched. Each part of the processor works on a different instruction at the same time, like workers on an assembly line. Every modern processor, from the chip in a washing machine to the one in a supercomputer, is pipelined. It is one of the biggest single reasons processors became fast, and it is the reason clock speeds could rise so far in the 1990s and early 2000s.

The OCR A-level Computer Science specification (H446) covers this in section 1.1.1 (d), the use of pipelining in a processor to improve efficiency. Questions typically ask you to describe pipelining, explain how it improves performance, and explain why branch instructions reduce its benefit, which means understanding what it means to **flush** the pipeline. This lesson goes further than the specification in places (hazards, forwarding, branch prediction, the speedup formula), because those ideas make the examined points easy to explain and because they are the core of the first university computer architecture courses. Each extension is flagged.

Pause and predict: if one instruction takes three clock cycles (fetch, decode, execute) and the processor overlaps them perfectly, how many cycles do 100 instructions take? Is it 300, 100, or something in between?

# The idea: an assembly line
**The laundry analogy.** Doing laundry has three stages: wash (30 minutes), dry (30 minutes), fold (30 minutes). One load takes 90 minutes. Four loads done one after another take $4 \times 90 = 360$ minutes. But as soon as the first load moves to the dryer, the washer is free, so the second load can start washing. Working this way, a new load finishes every 30 minutes once the first one is through: the four loads take $90 + 3 \times 30 = 180$ minutes, half the time. Nobody washes, dries or folds faster. The gain comes entirely from keeping every machine busy.

A processor pipeline works the same way. The stages are the steps of the fetch-decode-execute cycle, each handled by its own part of the hardware, and each instruction passes through the stages in order. On each clock cycle, every instruction in the pipeline moves on one stage, and a new instruction enters at the start.

**Definition.** **Pipelining** is a technique in which the stages of processing successive instructions are overlapped, so that while one instruction is being executed, the next is being decoded and the one after that is being fetched. The result of each stage is passed to the next stage at the end of every clock cycle.

**Two kinds of speed: latency and throughput.** The analogy shows something important.

- **Latency** is the time to complete **one** instruction from start to finish. In the laundry, one load still takes 90 minutes. In a processor, one instruction still takes three cycles (in fact slightly longer, as we shall see).
- **Throughput** is the number of instructions completed **per unit time**. In the laundry, once running, one load finishes every 30 minutes instead of every 90. In a processor, once the pipeline is full, ideally one instruction finishes every cycle.

Pipelining improves throughput, not latency. This distinction is the key to answering "explain how pipelining improves performance" precisely: it does not make any instruction faster; it means more instructions are completed per second because the stages work simultaneously on different instructions.

**What the hardware needs.** To overlap stages, each stage must have its own hardware, and the result of each stage must be held somewhere while the next stage works on it. Real pipelines place a small **pipeline register** (sometimes called a latch or buffer) between each pair of stages. At the end of every clock cycle, each stage writes its result into the register in front of it, and the next stage reads it at the start of the following cycle. In OCR's register model, you can think of the fetch stage writing the next instruction into a buffer while the CIR holds the one being decoded, and the decode stage passing its decoded opcode and operand on to the execute stage.

# A three-stage pipeline, cycle by cycle
OCR's questions use a three-stage pipeline: **fetch**, **decode**, **execute**. Number the instructions $I_1, I_2, I_3, \ldots$ in the order they appear in the program. A **pipeline diagram** has one row per instruction and one column per clock cycle, and shows which stage each instruction is in during each cycle.

::: viz steps | Four instructions passing through a three-stage pipeline. Step through the cycles and watch the pipeline fill. From cycle 3 onwards, all three stages are busy at once and one instruction completes every cycle. The four instructions finish after 6 cycles instead of 12.
**Cycle 1.** $I_1$ is fetched. The decode and execute hardware have nothing to do yet: the pipeline is **filling**.

| | C1 | C2 | C3 | C4 | C5 | C6 |
|---|---|---|---|---|---|---|
| $I_1$ | **F** | | | | | |
| $I_2$ | | | | | | |
| $I_3$ | | | | | | |
| $I_4$ | | | | | | |
--- step
**Cycle 2.** $I_1$ moves on to decode, and $I_2$ is fetched at the same time. Two stages are busy.

| | C1 | C2 | C3 | C4 | C5 | C6 |
|---|---|---|---|---|---|---|
| $I_1$ | F | **D** | | | | |
| $I_2$ | | **F** | | | | |
| $I_3$ | | | | | | |
| $I_4$ | | | | | | |
--- step
**Cycle 3.** $I_1$ is executed, $I_2$ is decoded and $I_3$ is fetched. The pipeline is **full**: every stage is working on a different instruction. $I_1$ completes at the end of this cycle.

| | C1 | C2 | C3 | C4 | C5 | C6 |
|---|---|---|---|---|---|---|
| $I_1$ | F | D | **E** | | | |
| $I_2$ | | F | **D** | | | |
| $I_3$ | | | **F** | | | |
| $I_4$ | | | | | | |
--- step
**Cycle 4.** $I_2$ executes, $I_3$ decodes, $I_4$ is fetched. $I_2$ completes: one instruction per cycle from now on.

| | C1 | C2 | C3 | C4 | C5 | C6 |
|---|---|---|---|---|---|---|
| $I_1$ | F | D | E | | | |
| $I_2$ | | F | D | **E** | | |
| $I_3$ | | | F | **D** | | |
| $I_4$ | | | | **F** | | |
--- step
**Cycles 5 and 6.** No more instructions to fetch in this example, so the pipeline **drains**: $I_3$ completes in cycle 5 and $I_4$ in cycle 6. Total: **6 cycles** for 4 instructions. Without pipelining, $4 \times 3 = 12$ cycles.

| | C1 | C2 | C3 | C4 | C5 | C6 |
|---|---|---|---|---|---|---|
| $I_1$ | F | D | E | | | |
| $I_2$ | | F | D | E | | |
| $I_3$ | | | F | D | **E** | |
| $I_4$ | | | | F | D | **E** |
:::

Notice the diagonal pattern: each row is the row above shifted one cycle to the right. That shift is the whole idea of pipelining. Notice also the three phases:

- **Filling** (cycles 1 and 2): some stages idle because the first instruction has not reached them yet.
- **Full** (cycles 3 and 4): every stage busy.
- **Draining** (cycles 5 and 6): stages fall idle again as the last instructions pass through.

For a long run of instructions the filling and draining are a small part of the total, so the processor spends almost all its time full, completing one instruction per cycle.

::: viz svg | Without pipelining (top), each instruction occupies all three stages before the next starts, so 4 instructions take 12 cycles. With pipelining (bottom), the instructions overlap and take 6 cycles. Each instruction still takes 3 cycles from start to finish: the latency is unchanged, but the throughput has improved.
<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif" font-size="12">
<text x="10" y="20" fill="currentColor" font-weight="700">Not pipelined: 12 cycles</text>
<g fill="none" stroke="currentColor">
<rect x="60" y="30" width="42" height="22"/><rect x="102" y="30" width="42" height="22"/><rect x="144" y="30" width="42" height="22"/>
<rect x="186" y="56" width="42" height="22"/><rect x="228" y="56" width="42" height="22"/><rect x="270" y="56" width="42" height="22"/>
<rect x="312" y="82" width="42" height="22"/><rect x="354" y="82" width="42" height="22"/><rect x="396" y="82" width="42" height="22"/>
<rect x="438" y="108" width="42" height="22"/><rect x="480" y="108" width="42" height="22"/><rect x="522" y="108" width="42" height="22"/>
</g>
<g fill="currentColor" text-anchor="middle">
<text x="81" y="46">F</text><text x="123" y="46">D</text><text x="165" y="46">E</text>
<text x="207" y="72">F</text><text x="249" y="72">D</text><text x="291" y="72">E</text>
<text x="333" y="98">F</text><text x="375" y="98">D</text><text x="417" y="98">E</text>
<text x="459" y="124">F</text><text x="501" y="124">D</text><text x="543" y="124">E</text>
</g>
<g fill="currentColor"><text x="20" y="46">I1</text><text x="20" y="72">I2</text><text x="20" y="98">I3</text><text x="20" y="124">I4</text></g>
<text x="10" y="170" fill="currentColor" font-weight="700">Pipelined: 6 cycles</text>
<g fill="none" stroke="currentColor">
<rect x="60" y="180" width="42" height="22"/><rect x="102" y="180" width="42" height="22"/><rect x="144" y="180" width="42" height="22"/>
<rect x="102" y="206" width="42" height="22"/><rect x="144" y="206" width="42" height="22"/><rect x="186" y="206" width="42" height="22"/>
<rect x="144" y="232" width="42" height="22"/><rect x="186" y="232" width="42" height="22"/><rect x="228" y="232" width="42" height="22"/>
<rect x="186" y="258" width="42" height="22"/><rect x="228" y="258" width="42" height="22"/><rect x="270" y="258" width="42" height="22"/>
</g>
<g fill="currentColor" text-anchor="middle">
<text x="81" y="196">F</text><text x="123" y="196">D</text><text x="165" y="196">E</text>
<text x="123" y="222">F</text><text x="165" y="222">D</text><text x="207" y="222">E</text>
<text x="165" y="248">F</text><text x="207" y="248">D</text><text x="249" y="248">E</text>
<text x="207" y="274">F</text><text x="249" y="274">D</text><text x="291" y="274">E</text>
</g>
<g fill="currentColor"><text x="20" y="196">I1</text><text x="20" y="222">I2</text><text x="20" y="248">I3</text><text x="20" y="274">I4</text></g>
<line x1="312" y1="175" x2="312" y2="290" stroke="currentColor" stroke-dasharray="4 4"/>
<text x="320" y="230" fill="currentColor">finished after cycle 6</text>
<line x1="564" y1="25" x2="564" y2="140" stroke="currentColor" stroke-dasharray="4 4"/>
<text x="556" y="150" fill="currentColor" text-anchor="end">finished after cycle 12</text>
</svg>
:::

Pause and predict: in the diagram above, during cycle 4, which instruction is in the CIR being decoded, and which instruction's address has just been used by the fetch stage?

($I_3$ is being decoded; $I_4$ is being fetched, so the PC's contents were copied to the MAR for $I_4$'s address, and the PC has already been incremented to point beyond $I_4$. This is why the PC "runs ahead" in a pipelined processor, which matters for branches.)

# How much faster? The speedup formula
**Counting cycles.** Suppose a pipeline has $k$ stages, each taking one clock cycle, and the program executes $n$ instructions with nothing to interrupt the flow.

- **Without pipelining**, each instruction takes $k$ cycles and they run one after another: $nk$ cycles.
- **With pipelining**, the first instruction takes $k$ cycles to come out of the pipeline. After that, one more instruction completes on each cycle, so the remaining $n - 1$ instructions take $n - 1$ more cycles. Total: $k + n - 1$ cycles.

Check with the diagram: $k = 3$, $n = 4$ gives $3 + 4 - 1 = 6$ cycles, against $4 \times 3 = 12$.

**Speedup.** The speedup is the ratio of the times:

$$S = \frac{nk}{k + n - 1}.$$

**The limit.** Divide the top and bottom by $n$:

$$S = \frac{k}{\dfrac{k-1}{n} + 1}.$$

As $n$ grows, $(k-1)/n$ shrinks towards 0, so $S \to k$. **The ideal speedup of a $k$-stage pipeline is $k$**: a three-stage pipeline can approach three times the throughput, a five-stage pipeline five times. The filling and draining cost $k - 1$ cycles once per run, which matters for a handful of instructions and is negligible for millions.

| Stages $k$ | Instructions $n$ | Pipelined cycles $k+n-1$ | Unpipelined $nk$ | Speedup |
|---|---|---|---|---|
| 3 | 1 | 3 | 3 | 1.00 |
| 3 | 4 | 6 | 12 | 2.00 |
| 3 | 6 | 8 | 18 | 2.25 |
| 3 | 100 | 102 | 300 | 2.94 |
| 3 | 1000 | 1002 | 3000 | 2.99 |
| 5 | 100 | 104 | 500 | 4.81 |

A single instruction gains nothing at all: the latency is unchanged. The benefit comes from many instructions flowing through together.

::: viz plot x=1:50 y=0:20 | Speedup of a k-stage pipeline against the number of instructions n, with the ideal speedup k as a horizontal line. With k = 3, the speedup is 2.25 at n = 6 and about 2.88 at n = 50, creeping up towards 3. Drag k to 10 and see that a deeper pipeline promises more, but needs more instructions to get close to its ideal: at n = 50 it reaches only about 8.5.
y = k*x/(k + x - 1)
y2 = k
param k = 3 [1, 20]
:::

**Why the ideal is not reached: unbalanced stages.** The calculation assumed every stage takes exactly one cycle. In a real pipeline, the clock must be slow enough for the **slowest** stage to finish, because all stages move on together at each tick. If the stages take different times, the faster ones finish early and wait. A pipeline register between stages also adds a small delay to every cycle.

For example, suppose fetch takes 1.0 ns, decode 0.8 ns and execute 1.2 ns, and each pipeline register adds 0.1 ns.

- Unpipelined, one instruction takes $1.0 + 0.8 + 1.2 = 3.0$ ns, so 1000 instructions take 3000 ns.
- Pipelined, the clock period must be $1.2 + 0.1 = 1.3$ ns (slowest stage plus register delay). 1000 instructions take $(3 + 999) \times 1.3 = 1302.6$ ns.

The speedup is $3000 / 1302.6 \approx 2.30$, not 3. Even with infinitely many instructions it could only reach $3.0 / 1.3 \approx 2.31$. Notice too that the **latency** of one instruction is now $3 \times 1.3 = 3.9$ ns, longer than the unpipelined 3.0 ns: pipelining can make each instruction slightly slower while making the program much faster. This is why designers work hard to **balance** the stages, splitting slow stages and merging quick ones so that each takes about the same time.

# Hazards: when the pipeline must wait
The smooth diagonal of the pipeline diagram assumes that each instruction can always start the cycle after the one before. Situations where that is impossible are called **hazards**. There are three kinds. The OCR specification itself focuses on the effect of branches (control hazards, in the next section); structural and data hazards go a little beyond it but explain why pipelines are designed the way they are, and they make excellent material for "evaluate" answers.

**Structural hazards: two stages need the same hardware.** In a Von Neumann machine, instructions and data share one memory and one set of buses. Consider `LDA 20` in its execute stage, which must read memory location 20, while a later instruction is in its fetch stage, which must read an instruction from memory, in the same cycle. Both need the memory and the data bus at once. One must wait.

The remedy is to give each stage the hardware it needs. Modern processors have **separate L1 caches for instructions and for data**, so a fetch and a data access can happen in the same cycle. This is a **Harvard-style** arrangement (separate stores and paths for instructions and data), and it is one of the main reasons that contemporary processors use a modified Harvard design at the cache level even though main memory is shared. The architectures lesson develops this.

**Data hazards: an instruction needs a result that is not ready yet.** Consider a processor with several general-purpose registers and a four-stage pipeline: fetch (F), decode and read registers (D), execute (E), and write the result back to a register (W). Two instructions:

```text
I1   ADD R1, R2, R3     ; R1 <- R2 + R3
I2   SUB R4, R1, R5     ; R4 <- R1 - R5   (needs the new R1)
I3   ADD R6, R7, R8     ; independent
```

$I_2$ reads R1 in its decode stage, which would normally be cycle 3. But $I_1$ only writes R1 in its write-back stage, cycle 4. If $I_2$ went ahead, it would read the **old** value of R1 and compute a wrong answer. This is a **read after write** dependency: $I_2$ reads a register that an earlier instruction has not yet written.

There are two standard remedies.

- **Stalling.** The processor holds $I_2$ in the decode stage until R1 has been written, inserting empty cycles (called **bubbles**) into the pipeline. Assuming a register written in one cycle can be read in the next, $I_2$ reads R1 in cycle 5 instead of 3, a delay of **2 cycles**. $I_3$, behind it, is also held up. The three instructions finish in cycle 8 instead of cycle 6.
- **Operand forwarding** (or bypassing). The result of $I_1$ is actually known at the end of its **execute** stage, cycle 3, before it is written back. Extra wiring sends ("forwards") it straight from the output of the ALU to the input of the ALU for $I_2$'s execute stage in cycle 4. No stall is needed and the three instructions finish in cycle 6, exactly as if there were no dependency.

| | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
|---|---|---|---|---|---|---|---|---|
| $I_1$ (stalling) | F | D | E | W | | | | |
| $I_2$ (stalling) | | F | stall | stall | D | E | W | |
| $I_3$ (stalling) | | | F | stall | stall | D | E | W |
| $I_2$ (forwarding) | | F | D | E | W | | | |
| $I_3$ (forwarding) | | | F | D | E | W | | |

A third remedy is in software: a compiler that knows the pipeline can **reorder** instructions, placing independent instructions (like $I_3$) between a result and its use, so that the gap is filled with useful work instead of bubbles. The program means the same thing; only the order of independent instructions changes.

In the accumulator-based Little Man Computer, with all the work of an instruction done in its execute stage, consecutive instructions such as `LDA` then `ADD` both use the ACC in their execute stages, one cycle apart, so the result is always ready in time. That is one reason OCR's three-stage model rarely needs data hazards; the place where the simple model breaks down is the branch.

# Branches and flushing the pipeline
**The problem.** A pipeline fetches instructions in sequence: on every cycle the fetch stage takes the instruction at the address in the PC and the PC is incremented. This is a guess that the program will continue in order. A branch instruction breaks that guess, and the processor does not find out until the branch is executed.

In a three-stage pipeline, consider a branch $I_b$ that is taken. By the time $I_b$ reaches the execute stage and overwrites the PC with the target address, the two instructions after it in memory have **already been fetched and decoded** (one is in decode, one has just been fetched). They are the wrong instructions: the program is not going to run them. The processor must discard them and start fetching again from the branch target. Discarding the partly processed instructions is called **flushing the pipeline**.

::: viz steps | A taken branch in a three-stage pipeline. The program is `BRA 20` at address 10, followed by instructions at 11 and 12, with the branch target at address 20. Step through and see the two instructions fetched after the branch being thrown away, leaving two empty cycles before useful work resumes.
**Cycle 1.** The branch (address 10) is fetched. The fetch stage assumes the program continues in order.

| | C1 | C2 | C3 | C4 | C5 | C6 |
|---|---|---|---|---|---|---|
| 10: BRA 20 | **F** | | | | | |
| 11 | | | | | | |
| 12 | | | | | | |
| 20 (target) | | | | | | |
--- step
**Cycle 2.** The branch is decoded. The instruction at address 11 is fetched, because the PC was incremented to 11.

| | C1 | C2 | C3 | C4 | C5 | C6 |
|---|---|---|---|---|---|---|
| 10: BRA 20 | F | **D** | | | | |
| 11 | | **F** | | | | |
| 12 | | | | | | |
| 20 (target) | | | | | | |
--- step
**Cycle 3.** The branch executes and overwrites the PC with 20. Meanwhile 11 has been decoded and 12 fetched: both are now known to be **wrong**.

| | C1 | C2 | C3 | C4 | C5 | C6 |
|---|---|---|---|---|---|---|
| 10: BRA 20 | F | D | **E** | | | |
| 11 | | F | **D** | | | |
| 12 | | | **F** | | | |
| 20 (target) | | | | | | |
--- step
**Cycle 4: flush.** Instructions 11 and 12 are discarded. The fetch stage starts again at the target, address 20. The decode and execute stages have nothing useful to do: these empty slots are bubbles.

| | C1 | C2 | C3 | C4 | C5 | C6 |
|---|---|---|---|---|---|---|
| 10: BRA 20 | F | D | E | | | |
| 11 | | F | D ✗ | | | |
| 12 | | | F ✗ | | | |
| 20 (target) | | | | **F** | | |
--- step
**Cycles 5 and 6.** The target instruction is decoded in cycle 5 and executed in cycle 6. The next instruction after the branch finishes **3 cycles** after the branch instead of 1: the taken branch has cost **2 cycles**, one for each discarded instruction.

| | C1 | C2 | C3 | C4 | C5 | C6 |
|---|---|---|---|---|---|---|
| 10: BRA 20 | F | D | E | | | |
| 11 | | F | D ✗ | | | |
| 12 | | | F ✗ | | | |
| 20 (target) | | | | F | **D** | **E** |
:::

**The cost of a branch.** In a $k$-stage pipeline where a branch is resolved in the last stage, a taken branch wastes $k - 1$ cycles: every stage before the last holds an instruction that must be thrown away. In a three-stage pipeline that is 2 cycles. A branch that is **not taken** costs nothing: the instructions fetched in order are the right ones.

**Why it matters in practice.** Programs are full of branches: loops branch back on every pass, `if` statements branch around code, and function calls and returns are jumps. As a rough guide, something like one instruction in every five to seven in typical programs is a branch. Every flush is wasted time, so branches are the main reason real pipelines fall short of their ideal speedup.

**A worked trace in LMC.** Recall the countdown program from the CPU lesson:

```text
00      INP
01 loop OUT
02      SUB one
03      BRP loop
04      HLT
05 one  DAT 1
```

With input 2, the processor executes 11 instructions (INP, then OUT, SUB, BRP three times, then HLT). The BRP is taken twice (after values 1 and 0) and not taken once (after −1).

- **Without pipelining**: $11 \times 3 = 33$ cycles.
- **With an ideal pipeline and no branch cost**: $3 + 11 - 1 = 13$ cycles.
- **With flushing**: each taken branch adds 2 cycles, so $13 + 2 \times 2 = 17$ cycles.

The pipeline still nearly halves the time, but the two flushes cost 4 of the 17 cycles. In a tight loop, where a branch comes every few instructions, flushing is the single largest loss.

**What flushing means for the registers.** When the pipeline is flushed, the discarded instructions must have had **no lasting effect**: they must not have changed the ACC, memory or any register the program can see. In a simple pipeline this is automatic, because instructions only change visible state in the execute (or write-back) stage, and the discarded ones never reached it. This is a design rule: stages before the last may prepare work, but must not commit it.

# Branch prediction
If the processor must guess what comes after a branch, it can at least guess well. **Branch prediction** means predicting whether a branch will be taken, and fetching from the predicted address. If the prediction is right, no cycles are lost. If it is wrong, the pipeline is flushed exactly as before. Branch prediction is beyond the strict wording of the OCR specification, but it is the natural answer to "how can the effect of branches on a pipeline be reduced?", and it earns credit in evaluation answers.

**Static prediction** uses a fixed rule.

- *Predict not taken*: always keep fetching in order. This is what the simple pipeline above does, and it is right for every branch that is not taken.
- *Predict backward branches taken, forward branches not taken*: a branch to an earlier address is usually the end of a loop, which is taken on every pass except the last; a forward branch often skips rarely used code. For the countdown loop, BRP branches backwards from 03 to 01, so this rule predicts "taken" and is right two times out of three with input 2, and right on all but the final pass for a long loop.

**Dynamic prediction** uses the branch's own history, recorded in a small table in the processor indexed by the branch's address. The simplest scheme remembers whether each branch was taken last time and predicts the same again. A slightly better scheme uses a **two-bit counter** for each branch, which must be wrong twice in a row before it changes its prediction, so that the single "not taken" at the end of each loop does not spoil the prediction for the next time the loop runs. Modern processors use far more elaborate predictors and achieve accuracies well above 90% on typical programs.

**Measuring the effect.** Let $b$ be the fraction of instructions that are branches, $m$ the fraction of branches that are mispredicted, and $P$ the penalty in cycles for each misprediction. In an otherwise ideal pipeline, the average cycles per instruction is

$$\text{CPI} = 1 + b \times m \times P.$$

With $b = 0.2$ and a three-stage pipeline ($P = 2$):

- with "predict not taken" and 60% of branches taken, $m = 0.6$ and $\text{CPI} = 1 + 0.2 \times 0.6 \times 2 = 1.24$;
- with a predictor that is 90% accurate, $m = 0.1$ and $\text{CPI} = 1 + 0.2 \times 0.1 \times 2 = 1.04$.

The predictor recovers most of the loss. In a deep pipeline with a penalty of a dozen or more cycles, a good predictor is not optional: without one, the pipeline would spend most of its time flushing.

**Speculative execution.** Fetching and starting to execute predicted instructions before the branch is resolved is called **speculative execution**. If the guess was wrong, the speculative work is discarded. Speculation has had serious security consequences: the Spectre and Meltdown attacks, revealed in 2018, showed that discarded speculative work can leave traces in the cache that a malicious program can measure. This is a good example of a performance technique creating a security problem, and it links to the cache material in the performance lesson.

Pause and predict: why is a loop that runs 1000 times better for a "predict the same as last time" predictor than a branch inside the loop that is taken on alternate passes?

(The loop branch is taken 999 times running, so the prediction is wrong only once or twice. The alternating branch changes every time, so "same as last time" is wrong on every pass.)

# Pipelining in real processors and beyond
**Deeper pipelines.** OCR uses three stages, but real processors divide the work more finely. The classic teaching design, used in many university courses, has five stages: fetch, decode (and read registers), execute, memory access, and write back. Commercial processors have used pipelines of roughly 10 to 20 stages, and some designs in the early 2000s pushed past 30. Splitting work into more, shorter stages lets the clock run faster, since each stage has less to do. But a deeper pipeline has two costs: the branch penalty grows (more stages to flush), and each extra pipeline register adds delay. Very deep pipelines also used more power, which, with the power wall described in the performance lesson, is why designers moved back to more moderate depths.

**Superscalar processors.** A further step is to have **several** pipelines side by side, so that two, four or more instructions can be fetched, decoded and executed in each cycle. This is called a **superscalar** design, and it allows the average CPI to fall **below** 1. It needs the processor to find instructions that do not depend on each other, and it makes hazards more frequent, so it is usually combined with reordering instructions in hardware (**out-of-order execution**).

**Pipelining and the instruction set.** RISC processors (a later lesson) use simple instructions of a fixed length, each taking about the same time to execute. That makes pipelining much easier: every instruction fits neatly into the same stages. CISC instructions vary in length and complexity, which makes the stages hard to balance; modern CISC processors (such as x86 designs) translate each complex instruction internally into simpler RISC-like operations and pipeline those. Ease of pipelining is one of the strongest arguments for RISC.

**Pipelining as a general idea.** The assembly-line idea appears throughout computing, and OCR returns to it in Component 02 as a way of thinking about problems concurrently. Examples include:

- **Unix pipes**: in a command such as `cat log.txt | grep error | sort`, each program processes its input and passes its output to the next, and all three run at the same time on different parts of the data.
- **Graphics pipelines**: a GPU passes each piece of a scene through stages (transform, rasterise, shade), with many pieces in flight at once.
- **Instruction pipelines inside a single stage**: for example, a floating-point multiplier may itself be pipelined over several cycles.

The same questions apply everywhere: are the stages balanced, what happens when one stage waits for another, and how much does filling and draining cost?

# How OCR examines this
Questions on pipelining appear on Paper 1, usually worth 2 to 6 marks.

**Type 1: describe pipelining (2 to 3 marks).** Say that while one instruction is being executed, the next is being decoded and the one after that fetched; that the stages of different instructions are overlapped, so different parts of the processor work at the same time; and that the result of each stage is passed to the next at each clock cycle.

**Type 2: explain how pipelining improves performance (2 to 3 marks).** Say that the processor's components are not left idle; that more instructions are completed per unit time (throughput increases) because once the pipeline is full one instruction can complete every cycle; and, for a top-band answer, that the time for each individual instruction is not reduced.

**Type 3: explain why a branch reduces the benefit of pipelining (2 to 4 marks).** Say that the instructions after the branch have already been fetched (and decoded) in sequence; that if the branch is taken, these are the wrong instructions; that the pipeline must be **flushed** and refilled from the branch target; and that the cycles spent on the discarded instructions are wasted. Add branch prediction as a way of reducing the effect if the question asks how it can be minimised.

**Type 4: complete or draw a pipeline diagram.** One row per instruction, one column per cycle, each row shifted one cycle right of the row above, with a branch causing a gap. Count cycles carefully: $k + n - 1$ for an unbroken run.

**Type 5: compare or evaluate.** For example, why pipelining suits RISC processors, or the effect of a deeper pipeline. Weigh the gain in throughput against the branch penalty, hazards and stage imbalance.

**Words that earn marks**: "simultaneously", "overlapped", "while one instruction is being executed the next is being decoded", "throughput", "idle", "flushed", "refilled", "branch prediction".

# Worked examples
::: example d1 | Counting cycles with and without pipelining
A processor has a three-stage pipeline (fetch, decode, execute), each stage taking one clock cycle. A sequence of 6 instructions with no branches is executed. (a) How many cycles does it take without pipelining? (b) How many with pipelining? (c) During which cycle does the 4th instruction complete?
--- solution
(a) Each instruction takes 3 cycles in turn: $6 \times 3 = 18$ cycles.

(b) The first instruction completes after 3 cycles; each of the other 5 completes one cycle after the previous: $3 + 6 - 1 = 8$ cycles.

(c) Instruction $I_j$ is fetched in cycle $j$ and executed in cycle $j + 2$, so $I_4$ completes in **cycle 6**.

| | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
|---|---|---|---|---|---|---|---|---|
| $I_1$ | F | D | E | | | | | |
| $I_2$ | | F | D | E | | | | |
| $I_3$ | | | F | D | E | | | |
| $I_4$ | | | | F | D | E | | |
| $I_5$ | | | | | F | D | E | |
| $I_6$ | | | | | | F | D | E |

Speedup $= 18/8 = 2.25$.
:::

::: example d2 | The slowest stage sets the clock
In an unpipelined processor, fetch takes 1.0 ns, decode 0.8 ns and execute 1.2 ns. The processor is redesigned as a three-stage pipeline; each pipeline register adds 0.1 ns to every stage. (a) What is the clock period of the pipelined processor? (b) Calculate the time to execute 1000 instructions with and without pipelining, and the speedup. (c) What is the latency of one instruction in the pipelined processor, and why is it longer than before?
--- solution
(a) All stages advance together, so the period must fit the slowest stage plus the register delay: $1.2 + 0.1 = 1.3$ ns.

(b) Unpipelined: $1000 \times (1.0 + 0.8 + 1.2) = 1000 \times 3.0 = 3000$ ns. Pipelined: $(3 + 1000 - 1) \times 1.3 = 1002 \times 1.3 = 1302.6$ ns. Speedup $= 3000 / 1302.6 \approx 2.30$.

(c) Each instruction passes through 3 stages of 1.3 ns: $3 \times 1.3 = 3.9$ ns, compared with 3.0 ns before. It is longer because the fast stages (fetch and decode) must wait for the slow one at each tick, and because of the register delays. Pipelining has increased throughput (about one instruction every 1.3 ns instead of every 3.0 ns) at the cost of slightly worse latency.
:::

::: example d2 | The cost of flushing in a loop
The LMC countdown program (INP, then a loop of OUT, SUB one, BRP loop, then HLT) is run with input 3 on a processor with a three-stage pipeline in which branches are resolved in the execute stage and taken branches flush the pipeline. (a) How many instructions are executed, and how many branches are taken? (b) How many cycles does the program take without pipelining, with an ideal pipeline, and with flushing? (c) What percentage of the pipelined cycles are lost to flushing?
--- solution
(a) INP (1), then the loop body runs for the values 3, 2, 1, 0: 4 passes of 3 instructions (12), then HLT (1): **14 instructions**. BRP is taken after values 2, 1 and 0 (all $\ge 0$) and not taken after −1: **3 taken branches**.

(b) Without pipelining: $14 \times 3 = 42$ cycles. Ideal pipeline: $3 + 14 - 1 = 16$ cycles. With flushing, each taken branch discards 2 instructions: $16 + 3 \times 2 = 22$ cycles.

(c) $6 / 22 \approx 0.273$, so about **27%** of the cycles are wasted. The outputs are 3, 2, 1, 0 as before: flushing costs time but never changes the result.
:::

::: example d3 | A data hazard: stalling against forwarding
A processor has a four-stage pipeline: fetch (F), decode and read registers (D), execute (E), write back (W). A register written in a W stage can be read by a D stage in the following cycle. The instructions are:

```text
I1   ADD R1, R2, R3
I2   SUB R4, R1, R5
I3   ADD R6, R7, R8
```

(a) Identify the hazard. (b) Draw the pipeline diagram if the processor stalls until the value is available, and state the total number of cycles. (c) Repeat with operand forwarding from the end of E to the next E. (d) Suggest how a compiler could help if forwarding were not available.
--- solution
(a) $I_2$ reads R1, which $I_1$ writes. This is a **data hazard** (read after write): without precautions $I_2$ would read the old value of R1.

(b) $I_1$ writes R1 in its W stage, cycle 4, so $I_2$ can read it in cycle 5. $I_2$ waits in decode for two cycles, and $I_3$ waits behind it.

| | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
|---|---|---|---|---|---|---|---|---|
| $I_1$ | F | D | E | W | | | | |
| $I_2$ | | F | stall | stall | D | E | W | |
| $I_3$ | | | F | stall | stall | D | E | W |

Total: **8 cycles** (2 stall cycles).

(c) R1's new value exists at the end of $I_1$'s execute stage (cycle 3) and is forwarded to the ALU for $I_2$'s execute stage in cycle 4. No stalls.

| | C1 | C2 | C3 | C4 | C5 | C6 |
|---|---|---|---|---|---|---|
| $I_1$ | F | D | E | W | | |
| $I_2$ | | F | D | E | W | |
| $I_3$ | | | F | D | E | W |

Total: **6 cycles**, the same as $4 + 3 - 1$ for three independent instructions.

(d) The compiler could reorder the instructions so that independent work sits between $I_1$ and $I_2$: for example $I_1$, $I_3$, $I_2$. $I_3$ does not use R1 or R4, so the program's meaning is unchanged, and the gap before $I_2$ needs to read R1 is partly filled with useful work instead of a bubble. (With one independent instruction available, one stall cycle remains; with two, none would.)
:::

::: example d3 | How many instructions to get close to the ideal?
(a) Show that a $k$-stage pipeline running $n$ instructions with no hazards reaches at least 90% of its ideal speedup $k$ exactly when $n \ge 9(k - 1)$. (b) Find the smallest $n$ for $k = 3$ and $k = 5$, and check one of them numerically. (c) What does this suggest about deep pipelines and short sequences of instructions between branches?
--- solution
(a) We need $\dfrac{nk}{k + n - 1} \ge 0.9k$. Divide by $k > 0$: $\dfrac{n}{k + n - 1} \ge 0.9$. The denominator is positive, so multiply: $n \ge 0.9(k + n - 1) = 0.9n + 0.9(k-1)$. Subtract $0.9n$: $0.1n \ge 0.9(k-1)$, so $n \ge 9(k-1)$.

(b) $k = 3$: $n \ge 18$. $k = 5$: $n \ge 36$. Check $k = 5$, $n = 36$: $\dfrac{36 \times 5}{5 + 36 - 1} = \dfrac{180}{40} = 4.5 = 0.9 \times 5$. With $n = 35$, the speedup is $175/39 \approx 4.49$, just below.

(c) The deeper the pipeline, the more instructions it needs in an unbroken run to approach its ideal speedup. A taken branch forces a refill, so each run between taken branches behaves like a fresh start. If branches arrive every 5 to 7 instructions and are not predicted well, a deep pipeline spends much of its time filling, which is why deep pipelines depend on accurate branch prediction.
:::

::: stretch | Is a deeper pipeline worth it?
A shallow design has a 3-stage pipeline: a misprediction costs 2 cycles. A deep design splits the same work into 15 stages: a misprediction costs 14 cycles, but its clock runs 1.6 times faster. In both, 20% of instructions are branches, and apart from mispredictions each completes one instruction per cycle. Let $m$ be the misprediction rate (the same for both). (a) Write the average time per instruction for each design, in units of the shallow design's clock period. (b) Compare them for $m = 0.1$. (c) Find the value of $m$ at which the two designs are equally fast, and state the branch prediction accuracy the deep design needs in order to be worthwhile. (d) Give two further reasons, beyond this model, why the deep design might be worse.
--- solution
(a) Using $\text{CPI} = 1 + b\,m\,P$ with $b = 0.2$:

- shallow: $1 + 0.2 \times m \times 2 = 1 + 0.4m$ periods per instruction;
- deep: CPI $= 1 + 0.2 \times m \times 14 = 1 + 2.8m$ of its own cycles, each $1/1.6$ of a shallow period, so $\dfrac{1 + 2.8m}{1.6}$ shallow periods per instruction.

(b) $m = 0.1$: shallow $1 + 0.04 = 1.04$; deep $\dfrac{1 + 0.28}{1.6} = \dfrac{1.28}{1.6} = 0.80$. The deep design is faster, by $1.04 / 0.80 = 1.3$ times.

(c) Set them equal: $1 + 0.4m = \dfrac{1 + 2.8m}{1.6}$. Multiply by 1.6: $1.6 + 0.64m = 1 + 2.8m$, so $0.6 = 2.16m$ and $m = 0.6/2.16 \approx 0.278$. The deep design is faster only when fewer than about 27.8% of branches are mispredicted, that is, when prediction accuracy exceeds about **72.2%**. (Check $m = 0.25$: shallow 1.10, deep $1.70/1.6 = 1.0625$, deep faster. $m = 0.3$: shallow 1.12, deep $1.84/1.6 = 1.15$, shallow faster.)

(d) Any two of: the extra pipeline registers add delay to every stage, so the clock is unlikely to be the full ratio faster; deeper pipelines mean more data hazards and longer stalls when results are needed soon after they are produced; the faster clock raises power and heat (the power wall); the stages become harder to balance; and memory does not speed up, so cache misses cost even more cycles.
:::

# Common mistakes
- Saying pipelining "makes each instruction run faster". It does not: each instruction still passes through every stage. It increases the number of instructions completed per second.
- Saying a three-stage pipeline makes programs "three times faster". That is the ideal limit, approached only for long runs with no branches or hazards, and never exceeded.
- Counting pipelined cycles as $n$ or $nk/k$ instead of $k + n - 1$, forgetting that the pipeline must fill.
- Drawing pipeline diagrams with two instructions in the same stage in the same cycle, or forgetting to shift each row one cycle right.
- Writing that a branch "stops the pipeline". The precise point is that the instructions fetched after the branch are the wrong ones, so the pipeline must be **flushed** and refilled from the branch target.
- Thinking every branch causes a flush. Only a branch that goes somewhere other than where the pipeline guessed does; with "predict not taken", a branch that is not taken costs nothing.
- Forgetting that discarded instructions must not have changed any register or memory location.
- Confusing pipelining (overlapping stages of one instruction stream on one core) with multiple cores (several instruction streams at once).

# Exam technique
- Define pipelining with the "while" sentence: "while one instruction is being executed, the next is being decoded and the one after that is being fetched."
- For "how does it improve performance", use the words **throughput** and **idle**, and say what does **not** improve (the time for each instruction).
- For branches, give the chain: instructions fetched in sequence, branch taken, those instructions wrong, pipeline flushed, refetch from the target, cycles wasted. Each link is usually a mark.
- In diagrams, label columns as clock cycles and rows as instructions, and show a flush as crossed-out or empty cells.
- In calculations, state $k + n - 1$ before substituting, and add $(k-1)$ for each taken branch in a pipeline that resolves branches in its last stage.
- If asked how the effect of branches can be reduced, name branch prediction and explain it in one sentence: the processor guesses whether the branch will be taken and fetches from the predicted address, so that a correct guess loses no cycles.

# Board notes
- OCR H446 A-level Computer Science, Component 01 (Computer Systems), 1.1.1 (d): the use of pipelining in a processor to improve efficiency. OCR's questions use a three-stage fetch, decode, execute pipeline and focus on overlapping, throughput, and flushing on branches.
- Data and structural hazards, forwarding, the speedup formula and branch prediction go beyond the specification wording. They are included because they make the examined points precise and are what university courses begin with.
- OCR returns to pipelining in Component 02 as a computational method (a way of thinking concurrently about problems), so the general idea of an assembly line of stages can be examined there too.
- AQA 7517 also covers pipelining, in its section on the processor and its components, in a similar three-stage form.
- At university, the Cambridge Part IA computer architecture course and Patterson and Hennessy's textbook build a five-stage pipeline in detail, with hazards, forwarding and branch prediction.

# Connections
- CPU components and the fetch-decode-execute cycle: pipelining overlaps exactly these stages, and the PC runs ahead of the instruction being executed.
- Processor performance factors: pipelining reduces the average cycles per instruction towards 1, and deeper pipelines allow a faster clock at the cost of larger branch penalties and more power.
- Von Neumann, Harvard and contemporary architectures: separate instruction and data paths remove the structural hazard between fetch and data access.
- CISC versus RISC: fixed-length, simple RISC instructions are much easier to pipeline.
- GPUs and parallel systems: superscalar pipelines, out-of-order execution and multiple cores are further ways of doing several things at once.
- Assembly language and the LMC: loops and `if` statements compile to branches, which are what cause flushes.
- Thinking concurrently (Component 02): pipelines of processes, such as Unix pipes, follow the same rules.

# Summary
- Pipelining overlaps the fetch, decode and execute stages of successive instructions, so different parts of the processor work on different instructions at the same time.
- It increases **throughput** (instructions per second), not latency: once full, a pipeline ideally completes one instruction every cycle.
- A $k$-stage pipeline runs $n$ instructions in $k + n - 1$ cycles instead of $nk$; the speedup $\dfrac{nk}{k+n-1}$ approaches $k$ as $n$ grows.
- The clock period is set by the slowest stage plus register delay, so stages should be balanced.
- Hazards stop the pipeline flowing: structural (shared hardware, solved by separate instruction and data caches), data (a result not ready, solved by stalling, forwarding or reordering) and control (branches).
- A taken branch means the instructions already fetched are wrong, so the pipeline is **flushed** and refilled from the target; in a three-stage pipeline this wastes 2 cycles.
- Branch prediction guesses the outcome of branches; with good prediction, CPI $= 1 + b\,m\,P$ stays close to 1.

# Sources
- OCR, A-level Computer Science specification H446, Component 01, section 1.1.1 (d) (the use of pipelining in a processor to improve efficiency).
- Craig 'n' Dave, OCR A Level SLR01, "1.1 Pipelining" video, and the free H446 cheat sheet for 1.1.
- Isaac Computer Science (now Ada Computer Science), topic page on pipelining.
- Cornell CS 3410, lecture notes "Pipelining and Performance" (the laundry analogy, the five-stage pipeline, latency against throughput).
- D. A. Patterson and J. L. Hennessy, *Computer Organization and Design*, chapter 4, sections on pipelining, data hazards and forwarding, control hazards and branch prediction.
- N. Nisan and S. Schocken, *From Nand to Tetris*, for the clocked registers that hold each stage's result.
- P. Kocher and others, "Spectre attacks: exploiting speculative execution" (2018), for the security consequences of speculative execution.

# Retrieval
Q: What is pipelining?
A: Overlapping the stages of successive instructions: while one is executed, the next is decoded and the one after that fetched.
Q: Does pipelining reduce the time taken by each instruction?
A: No. It increases throughput (instructions completed per second); latency stays the same or rises slightly.
Q: How many cycles does a k-stage pipeline take for n instructions with no hazards?
A: k + n − 1.
Q: What is the ideal speedup of a k-stage pipeline?
A: k, approached as the number of instructions grows.
Q: What sets the clock period of a pipeline?
A: The slowest stage, plus the delay of the pipeline register.
Q: What does it mean to flush the pipeline?
A: To discard the partly processed instructions in the pipeline, because a taken branch means they were the wrong ones, and refill from the branch target.
Q: How many cycles does a taken branch waste in a three-stage pipeline that resolves branches in execute?
A: 2 (one for each discarded instruction).
Q: Name the three kinds of pipeline hazard.
A: Structural, data and control (branch) hazards.
Q: What is operand forwarding?
A: Sending an ALU result directly to the next instruction's execute stage, before it is written back, to avoid a stall.
Q: What is branch prediction?
A: Guessing whether a branch will be taken and fetching from the predicted address; a correct guess loses no cycles.
Q: Why does a structural hazard arise in a Von Neumann machine, and how is it avoided?
A: Fetch and data access both need the single memory; separate instruction and data caches let both happen at once.
Q: Write the CPI formula for a pipeline with branch mispredictions.
A: CPI = 1 + b × m × P (branch fraction × misprediction rate × penalty).

# Questions
::: q mcq d1 id=pipe-01 sec=1
Which statement best describes pipelining in a processor?
- [ ] Running several programs on different cores at the same time
- [x] Overlapping the stages of successive instructions, so that while one instruction is executed the next is decoded and another fetched
- [ ] Storing frequently used instructions in cache
- [ ] Increasing the clock speed so each stage finishes sooner
- [ ] Executing each instruction twice to check the result
--- explanation
Pipelining overlaps the fetch, decode and execute of different instructions on one processor. Multiple cores, cache and clock speed are separate performance factors.
:::

::: q mcq d2 id=pipe-02 sec=2
How does pipelining improve the performance of a processor?
- [ ] Each instruction is completed in fewer clock cycles.
- [x] Components are not left idle, so more instructions are completed per unit time.
- [ ] Main memory is accessed less often.
- [ ] Fewer instructions need to be executed.
- [ ] The clock speed is automatically doubled.
--- explanation
Pipelining increases throughput by keeping every stage busy. Each individual instruction still passes through every stage, so its latency is not reduced.
:::

::: q mcq d2 id=pipe-03 sec=2 kind=detail
In the laundry analogy with wash, dry and fold each taking 30 minutes, how long do four loads take when the stages are overlapped?
- [ ] 90 minutes
- [ ] 120 minutes
- [x] 180 minutes
- [ ] 270 minutes
- [ ] 360 minutes
--- explanation
The first load takes 90 minutes; each of the other three finishes 30 minutes after the previous: $90 + 3 \times 30 = 180$. 360 minutes is the time without overlapping.
:::

::: q mcq d1 id=pipe-04 sec=3
In a three-stage pipeline, during the cycle in which instruction $I_5$ is being decoded, which instruction is being executed and which is being fetched?
- [ ] $I_5$ is executed and $I_6$ is fetched
- [x] $I_4$ is executed and $I_6$ is fetched
- [ ] $I_3$ is executed and $I_4$ is fetched
- [ ] $I_6$ is executed and $I_4$ is fetched
- [ ] $I_4$ is executed and $I_5$ is fetched
--- explanation
Each instruction is one stage behind the one before it: the earlier instruction $I_4$ is a stage ahead (execute) and the later instruction $I_6$ a stage behind (fetch).
:::

::: q mcq d2 id=pipe-05 sec=3 kind=detail
What name is given to the cycles at the start of a run when some pipeline stages have no instruction yet?
- [ ] Flushing
- [ ] Stalling
- [x] Filling
- [ ] Forwarding
- [ ] Draining
--- explanation
At the start the pipeline is filling; at the end, as the last instructions pass through, it drains. Flushing discards instructions after a taken branch.
:::

::: q numeric d1 id=pipe-06 sec=4 answer=11 tol=0
How many clock cycles does a three-stage pipeline take to execute 9 instructions with no branches or hazards?
--- explanation
$k + n - 1 = 3 + 9 - 1 =$ **11**.
:::

::: q numeric d2 id=pipe-07 sec=4 answer=2.5 tol=0.001
A three-stage pipeline executes 10 instructions with no hazards. What is the speedup compared with the same processor without pipelining?
--- explanation
Unpipelined $10 \times 3 = 30$ cycles; pipelined $3 + 10 - 1 = 12$ cycles; speedup $30/12 =$ **2.5**.
:::

::: q mcq d2 id=pipe-08 sec=4 kind=detail
A pipeline's stages take 2 ns, 3 ns and 2 ns, and each pipeline register adds 0.2 ns. What is the clock period?
- [ ] 2.2 ns
- [ ] 2.33 ns
- [x] 3.2 ns
- [ ] 7 ns
- [ ] 7.6 ns
--- explanation
The clock must fit the slowest stage plus the register delay: $3 + 0.2 = 3.2$ ns. 7 ns is the unpipelined time for one instruction; 2.33 ns is the average stage time, which would leave the slowest stage unfinished.
:::

::: q mcq d3 id=pipe-09 sec=4
A single instruction is run on its own through a pipelined processor. Compared with the unpipelined processor, it takes
- [ ] about $1/k$ of the time
- [ ] about half the time
- [x] the same time or slightly longer, because of pipeline register delays and unbalanced stages
- [ ] exactly $k$ times as long
- [ ] no time, because it is fetched in advance
--- explanation
With $n = 1$, the speedup formula gives $k/k = 1$. In a real design the period is set by the slowest stage plus register delay, so one instruction's latency can be longer than before.
:::

::: q mcq d2 id=pipe-10 sec=5
Which situation is a data hazard?
- [ ] Two instructions both need the memory in the same cycle.
- [ ] A branch is taken, so the instructions fetched after it are wrong.
- [x] An instruction needs a register value that an earlier instruction has not yet written back.
- [ ] The clock speed is too high for the slowest stage.
- [ ] The cache does not contain the next instruction.
--- explanation
A read-after-write dependency between instructions is a data hazard. The first option is a structural hazard and the second a control hazard.
:::

::: q mcq d2 id=pipe-11 sec=5 kind=detail
What is operand forwarding?
- [ ] Fetching the next instruction before the current one finishes
- [x] Passing a result directly from the output of the ALU to the execute stage of a later instruction, before it is written back to the register
- [ ] Moving the operand of an instruction into the MAR
- [ ] Predicting the outcome of a branch
- [ ] Reordering instructions in the compiler
--- explanation
Forwarding (bypassing) avoids stalls on data hazards by using a result as soon as the ALU has produced it. Reordering is a separate, software remedy.
:::

::: q mcq d2 id=pipe-12 sec=5 kind=detail
How do modern processors avoid the structural hazard between fetching an instruction and reading data from memory in the same cycle?
- [ ] By using a single larger cache
- [ ] By increasing the clock speed
- [x] By having separate L1 caches for instructions and for data
- [ ] By flushing the pipeline every cycle
- [ ] By using only immediate addressing
--- explanation
Separate instruction and data caches (a Harvard-style arrangement) let both accesses happen at once.
:::

::: q numeric d3 id=pipe-13 sec=5 answer=2 tol=0
In the four-stage pipeline (F, D, E, W) of the lesson, without forwarding, $I_2$ needs the register that $I_1$ (immediately before it) writes. A register written in W can be read by D in the next cycle. How many stall cycles does $I_2$ suffer?
--- explanation
$I_1$ writes in cycle 4, so $I_2$ decodes in cycle 5 instead of cycle 3: **2** stall cycles.
:::

::: q mcq d2 id=pipe-14 sec=6
Why must the pipeline be flushed when a branch is taken?
- [ ] Because the ALU must be reset before every branch
- [ ] Because branches cannot be decoded
- [x] Because the instructions after the branch were fetched in sequence, and since the branch is taken they are the wrong instructions and must be discarded
- [ ] Because the program counter is cleared to zero
- [ ] Because the cache must be emptied
--- explanation
The fetch stage assumes the program continues in order. A taken branch changes the PC, so the instructions already in the pipeline are not the ones the program will run.
:::

::: q numeric d2 id=pipe-15 sec=6 answer=2 tol=0
In a three-stage pipeline in which branches are resolved in the execute stage, how many cycles are wasted by each taken branch?
--- explanation
The instructions in the fetch and decode stages, **2**, are discarded.
:::

::: q numeric d3 id=pipe-16 sec=6 answer=32 tol=0
The LMC countdown program (INP; loop OUT, SUB one, BRP loop; HLT) is run with input 5 on a three-stage pipeline where each taken branch costs 2 cycles. How many cycles does it take?
--- explanation
Instructions: $1 + 3 \times 6 + 1 = 20$; taken branches: 5 (after 4, 3, 2, 1, 0). Cycles $= 3 + 20 - 1 + 5 \times 2 = 22 + 10 =$ **32**.
:::

::: q mcq d2 id=pipe-17 sec=6 kind=detail
Which statement about a branch that is **not** taken, in a pipeline that keeps fetching in sequence, is correct?
- [ ] It always causes a flush.
- [x] It causes no flush, because the instructions fetched in sequence are the correct ones.
- [ ] It causes a flush only if the ACC is zero.
- [ ] It doubles the time of the next instruction.
- [ ] It must be executed twice.
--- explanation
Fetching in sequence is effectively a "predict not taken" strategy. Only a branch that changes the flow of control makes the fetched instructions wrong.
:::

::: q mcq d2 id=pipe-18 sec=7
Which of these reduces the performance cost of branches in a pipeline?
- [ ] Making the pipeline deeper
- [ ] Removing the cache
- [x] Branch prediction: guessing whether each branch will be taken and fetching from the predicted address
- [ ] Executing each branch twice
- [ ] Increasing the width of the address bus
--- explanation
A correct prediction loses no cycles. A deeper pipeline makes each misprediction more expensive, not less.
:::

::: q numeric d2 id=pipe-19 sec=7 answer=1.06 tol=0.001
In a pipeline, 15% of instructions are branches, 10% of branches are mispredicted, and each misprediction costs 4 cycles. What is the average CPI, assuming one instruction per cycle otherwise?
--- explanation
CPI $= 1 + 0.15 \times 0.1 \times 4 = 1 + 0.06 =$ **1.06**.
:::

::: q mcq d3 id=pipe-20 sec=8
Why are RISC processors generally easier to pipeline than CISC processors?
- [ ] RISC processors have no branches.
- [ ] RISC processors use more memory.
- [x] RISC instructions are simple and of fixed length, so each takes about the same time in each stage and the stages can be balanced.
- [ ] CISC processors cannot fetch instructions.
- [ ] RISC processors have a slower clock.
--- explanation
Variable-length, complex CISC instructions make it hard to divide work into equal stages. Modern CISC processors translate their instructions into simpler internal operations to pipeline them.
:::

::: q mcq d2 id=pipe-21 sec=8 kind=detail
What is a superscalar processor?
- [ ] A processor with a very large cache
- [x] A processor with several pipelines, able to issue more than one instruction per cycle
- [ ] A processor that runs above its rated clock speed
- [ ] A processor with only one pipeline stage
- [ ] A GPU
--- explanation
Several pipelines side by side allow CPI below 1. Running above the rated clock speed is overclocking.
:::

::: q mcq d2 id=pipe-22 sec=9
A 2-mark question asks: "Explain why the presence of branch instructions reduces the effectiveness of pipelining." Which answer earns both marks?
- [ ] Branches take longer to execute than other instructions.
- [ ] Branches use the ALU, so other instructions must wait.
- [x] The instructions after a branch have already been fetched and decoded in sequence; if the branch is taken they are not needed, so the pipeline is flushed and refilled, wasting cycles.
- [ ] Branches are stored in a different part of memory.
- [ ] Branches cause the processor to overheat.
--- explanation
The marks are for the instructions already being in the pipeline, and for the flush (discarding them and refilling), with the wasted cycles.
:::

::: q written d2 id=pipe-23 sec=2 marks=3
Describe pipelining and explain how it improves the performance of a processor.
--- markscheme
- B1 Stages of successive instructions are overlapped / while one instruction is being executed, the next is being decoded and the one after that fetched.
- B1 Different parts of the processor work simultaneously on different instructions, so components are not idle.
- B1 More instructions are completed per unit time (increased throughput); once the pipeline is full, ideally one instruction completes every clock cycle.
--- model
Pipelining overlaps the stages of the fetch-decode-execute cycle for successive instructions: while one instruction is being executed, the next is being decoded and the one after that is being fetched. This means the fetch, decode and execute hardware all work at the same time on different instructions, instead of waiting idle. Although each instruction still takes the same time to pass through all the stages, more instructions are completed per second; once the pipeline is full, one instruction can be completed on every clock cycle.
--- explanation
A fourth idea, not needed for 3 marks, is that latency is not reduced.
:::

::: q written d3 id=pipe-24 sec=6 marks=4
A program contains a loop that ends with a conditional branch back to the start of the loop. Explain the effect of this branch on a pipelined processor each time the loop repeats, and describe one technique that reduces this effect.
--- markscheme
- B1 The instructions following the branch in memory are fetched (and decoded) before the branch is executed / while the branch is in the pipeline.
- B1 When the branch is taken, the program counter is changed to the start of the loop, so those instructions are not needed.
- B1 The pipeline is flushed (they are discarded) and must be refilled from the branch target, wasting cycles on every repetition.
- B1 Branch prediction: the processor predicts the branch will be taken (for example because backward branches usually are, or from its history) and fetches from the loop start, so no cycles are lost when the prediction is correct.
--- model
While the branch at the end of the loop is being decoded and executed, the pipeline continues to fetch the instructions that follow it in memory, assuming the program carries on in order. When the branch is executed and taken, the program counter is overwritten with the address of the start of the loop, so the instructions already fetched and decoded are the wrong ones. The pipeline must be flushed, discarding them, and refilled starting from the start of the loop, so cycles are wasted each time the loop repeats. Branch prediction reduces this: the processor predicts whether the branch will be taken, for example by assuming that backward branches are taken or by recording what the branch did last time, and fetches from the predicted address. If the prediction is correct, the right instructions are already in the pipeline and no cycles are lost.
--- explanation
Credit any valid technique for the last mark, such as reordering or delayed branches, if explained.
:::

::: q written d3 id=pipe-25 sec=4 marks=4
A processor has a four-stage pipeline in which every stage takes one clock cycle. (a) Calculate the number of cycles needed for 20 instructions with and without pipelining, and the speedup. (b) Explain why the speedup of a real four-stage pipeline would be lower than your answer.
--- markscheme
- M1 Unpipelined: $20 \times 4 = 80$ cycles; pipelined uses $k + n - 1$.
- A1 Pipelined: $4 + 20 - 1 = 23$ cycles; speedup $80/23 \approx 3.48$.
- B1 Branches cause the pipeline to be flushed and refilled, wasting cycles / data hazards cause stalls.
- B1 The stages are not perfectly balanced and pipeline registers add delay, so the clock period must fit the slowest stage, making it longer than a quarter of the unpipelined instruction time.
--- model
(a) Without pipelining, each instruction takes 4 cycles: $20 \times 4 = 80$ cycles. With pipelining, the first instruction takes 4 cycles and each further instruction one more: $4 + 20 - 1 = 23$ cycles. The speedup is $80/23 \approx 3.48$. (b) In a real program, taken branches force the pipeline to be flushed and refilled, and instructions that depend on results not yet available must stall, so some cycles complete no instruction. Also, the clock period must be long enough for the slowest stage plus the pipeline register delay, so a pipelined cycle is longer than a quarter of the time an unpipelined instruction takes.
--- explanation
The ideal speedup for long runs would approach 4; 20 instructions reach about 3.48 even with no hazards.
:::
