---
id: ocs.1-1-processors-input-output-and-.processor-performance-factors
title: Processor performance factors
version: 1
updated: 2026-12-27
minutes: 100
---
# Objectives
- Explain how clock speed, the number of cores and cache memory each affect the performance of a processor, in terms of the fetch-decode-execute cycle.
- Use the performance equation, execution time = instructions × cycles per instruction ÷ clock speed, to compare processors and explain why a higher clock speed does not always mean a faster computer.
- Describe cache memory: why it works (locality of reference), cache hits and misses, the levels L1, L2 and L3, and the trade-off between size and speed.
- Calculate an average memory access time from a hit rate, and explain why a small rise in hit rate can make a large difference.
- Explain why doubling the number of cores rarely doubles performance, using Amdahl's law, and state the conditions under which extra cores help.
- Explain the physical limits on clock speed: heat, power and the end of easy frequency scaling.
- Answer OCR H446 questions on CPU performance with precise, mark-earning language, including "evaluate" and "explain why" questions.

# Prerequisites
- The CPU components and the fetch-decode-execute cycle (the previous lesson): the PC, MAR, MDR, CIR and ACC, the buses, and the steps of fetch.
- Standard form and SI prefixes: kilo ($10^3$), mega ($10^6$), giga ($10^9$), nano ($10^{-9}$).
- Fractions and percentages, and rearranging a simple formula.

# Why processor performance matters
The previous lesson showed that a processor runs every program by repeating one short routine: fetch an instruction, decode it, execute it. This lesson asks the obvious next question: **what makes that routine go faster?**

The answer matters to everyone who uses a computer. A games console, a phone and a data centre server all run the same kind of cycle, but their designers make very different choices about how fast the clock ticks, how many processing units sit on the chip, and how much fast memory they place near those units. Each choice has a cost: in money, in heat, in battery life, and in how hard the software is to write. Understanding the trade-offs is what lets you read a processor specification ("8 cores, 3.6 GHz base, 32 MB L3 cache") and say what it will and will not be good at.

The OCR A-level Computer Science specification (H446) covers this in section 1.1.1 (c), the factors affecting the performance of the CPU, and names three: **clock speed**, **number of cores** and **cache**. Pipelining, section 1.1.1 (d), is a fourth factor with its own lesson. Exam questions on these three appear often on Paper 1 (Computer Systems), frequently as "explain how" or "evaluate" questions, where the marks go to students who explain the **mechanism**, not just the slogan. "More cores make it faster" earns little. "Each core can carry out its own fetch-decode-execute cycle, so with four cores up to four instructions can be processed at the same time, provided the software has been written to be split into independent threads" earns the marks.

There is a deeper reason to learn this well if you are aiming for a university Computer Science course. The ideas here (locality, the memory hierarchy, Amdahl's law, the power wall) are the foundations of computer architecture courses at Cambridge and elsewhere. A student who already thinks in terms of "where does the time actually go?" is ahead.

Pause and predict: a manufacturer doubles a processor's clock speed but changes nothing else. Before reading on, guess whether a typical program will run twice as fast. What might stop it?

# Measuring performance: the performance equation
Before comparing factors, we need to be precise about what "faster" means. The most honest measure is **execution time**: how long a particular program takes to run from start to finish. A processor is faster for that program if it finishes sooner.

Three quantities determine execution time.

- The **instruction count** $I$: the number of machine instructions the program actually executes (not the number of lines in the code; a loop that runs a million times executes its body a million times).
- The **cycles per instruction** (CPI): the average number of clock cycles each instruction needs. In the previous lesson, a fetch took several register transfers, each triggered by a clock tick, and an instruction that reads memory during execute needs more ticks than one that does not. So CPI is an average over the mix of instructions in the program.
- The **clock speed** $f$: the number of clock cycles per second, measured in hertz (Hz). A 3 GHz clock ticks $3 \times 10^9$ times per second. Its reciprocal is the **clock period** $T = 1/f$, the length of one tick: at 3 GHz, $T = 1/(3\times 10^9)\ \text{s} \approx 0.333$ ns.

Putting them together:

$$\text{execution time} = I \times \text{CPI} \times T = \frac{I \times \text{CPI}}{f}.$$

**Derivation.** The program executes $I$ instructions. On average each takes CPI cycles, so the total number of cycles is $I \times \text{CPI}$. Each cycle lasts $T$ seconds, so the total time is $I \times \text{CPI} \times T$. Since $T = 1/f$, this is $I \times \text{CPI} / f$. Every factor in this lesson works by reducing one of the three terms.

This equation is sometimes called the "iron law" of processor performance, and it explains the pause-and-predict question. Doubling $f$ halves the time **only if** $I$ and CPI stay the same. In practice, CPI often rises when the clock gets faster, because main memory does not speed up with the processor: a memory access that took 50 cycles at the old clock speed takes about 100 cycles at the new one, since it still takes the same number of nanoseconds. So doubling the clock speed usually gives less than double the performance.

**A quick numerical feel.** A program executes $2 \times 10^9$ instructions with an average CPI of 1.5 on a 3 GHz processor. Execution time $= (2\times10^9 \times 1.5)/(3\times10^9) = 1.0$ s. The processor completes $3\times10^9 / 1.5 = 2\times 10^9$ instructions per second, or 2,000 MIPS (millions of instructions per second).

**Why clock speed alone is a poor comparison.** Two processors with different designs can have very different CPIs for the same program. A design that does more work per cycle (lower CPI) can beat a design with a faster clock. Manufacturers have known this for decades: in the early 2000s, processors with very high clock speeds were sometimes beaten by rivals with lower clock speeds but more work done per cycle. This is why serious comparisons use **benchmarks**: standard programs, run on each processor, with the execution times compared. A benchmark measures the whole system, including memory and cache, on real work.

The three terms also map onto the three OCR factors, which is a good way to organise your thinking:

| Factor | Which term it changes | How |
|---|---|---|
| Clock speed | $T = 1/f$ | Each cycle is shorter, so each step of the cycle finishes sooner |
| Cache | CPI | Fewer cycles are spent waiting for memory |
| Number of cores | Effectively divides the work | Several instruction streams run at once, so the wall-clock time falls if the work can be shared |

Pause and predict: which of the three terms could a better **compiler** reduce, without any change to the hardware?

(It can reduce $I$, by producing fewer instructions for the same task, and can reduce CPI by choosing faster instructions and arranging them so that they use the cache well.)

# Clock speed
**The clock** is a signal, carried on the control bus, that switches between high and low at a fixed rate. Every operation inside the processor, a register transfer, an ALU operation, the start of a memory access, is triggered by a tick of this clock. The clock keeps every component in step: the control unit knows that by the next tick, the value it asked for will be in place.

**Clock speed** (or clock rate, or frequency) is the number of clock cycles per second. It is measured in hertz: 1 Hz is one cycle per second, so a 3.5 GHz processor has $3.5 \times 10^9$ cycles per second.

**How clock speed affects performance.** If each step of the fetch-decode-execute cycle needs a fixed number of ticks, then a faster clock makes each step finish sooner, so more instructions are completed per second. Going from 2 GHz to 3 GHz shortens each tick from 0.5 ns to about 0.333 ns, so, all else equal, each instruction finishes in two-thirds of the time.

**Why the clock cannot be made arbitrarily fast.** Within one tick, signals must travel through the logic gates of the slowest step and settle to their final values before the next tick reads them. If the clock ticks before the slowest path has settled, the processor reads a wrong value and fails. So the maximum clock speed is set by the **slowest path** through the circuit, which is why chip designers work hard to shorten it (and why pipelining, in the next lesson, splits work into shorter stages).

**Overclocking and underclocking.** Many processors can be run faster than their rated speed (**overclocking**). This can improve performance, but it produces more heat, needs better cooling, may require a higher voltage, and risks instability (wrong results or crashes) and a shorter life for the chip. **Underclocking** does the reverse: it saves power and reduces heat, which is why laptops and phones lower their clock speed when they are idle or running on battery. Modern processors adjust their clock speed automatically many times a second, raising it ("boost" or "turbo") when there is work and cooling capacity, and lowering it otherwise. This is called **dynamic frequency scaling**.

**The memory wall.** Raising the clock speed makes the processor faster but does nothing for main memory. A RAM access takes, very roughly, 50 to 100 nanoseconds. At 1 GHz that is 50 to 100 cycles of waiting; at 5 GHz it is 250 to 500 cycles. The faster the processor, the more of its time it would spend waiting for memory if nothing else were done. This growing gap is the main reason caches exist, and it is the clearest example of why a clock speed increase gives less than proportional improvement.

# The limits of clock speed: heat and the power wall
From the 1970s until the early 2000s, clock speeds rose enormously, from a few megahertz to over 3 gigahertz. Then, around 2004 to 2005, the rise largely stopped. Desktop processors today typically run at base speeds of 3 to 4 GHz with short boosts somewhat above 5 GHz, not the tens of gigahertz that the earlier trend predicted. Understanding why is important, because it is the reason multi-core processors exist.

**Power and heat.** Every time a transistor switches, a tiny amount of electrical energy is turned into heat. The power used by switching (the **dynamic power**) is approximately

$$P \approx C V^2 f,$$

where $C$ is the total capacitance being switched (roughly, how much circuitry is switching), $V$ is the supply voltage and $f$ is the clock frequency. You do not need this formula for OCR, but it explains the qualitative point you do need: **power, and therefore heat, rises with clock speed**. Worse, running a circuit faster often needs a higher voltage to switch reliably, and power rises with the **square** of the voltage. So pushing frequency up raises power by much more than the frequency increase alone.

For many years, each new generation of smaller transistors allowed the voltage to fall, which kept power under control even as frequency rose (a trend known as Dennard scaling). By the mid-2000s, voltages could not be reduced much further without transistors leaking too much current, and the heat produced by a chip running at higher speeds became impossible to remove with ordinary cooling. This is the **power wall**.

**The industry's response** was to stop chasing frequency and instead use the extra transistors that each generation still provided to build **more cores** on each chip, and **bigger caches**. Two cores at a moderate clock speed can do more total work than one core at a much higher speed, for less power, as long as the work can be shared between them. This is the single most important reason modern processors look the way they do, and it is why the OCR specification lists cores and cache alongside clock speed.

**A worked feel for the trade-off.** Suppose (as an illustration) that running a core 20% faster needs about 20% more voltage. Power scales as $V^2 f$, so it rises by a factor of $1.2^2 \times 1.2 = 1.728$, about 73% more power for 20% more speed at best. Spending the same power budget on a second core running at the original speed would, for work that splits perfectly, nearly double the throughput. The numbers are illustrative, but the shape of the argument is exactly the one the industry made.

Pause and predict: a phone and a desktop PC both have 8 cores. Which would you expect to have the higher clock speed, and why?

(The desktop: it has a larger power supply and much better cooling, so it can afford the heat of a higher clock speed. The phone must save battery and has no fan.)

# Cache memory
**Cache memory** is a small amount of very fast memory, built on the processor chip (or very close to it), that holds copies of the instructions and data the processor has used recently or is likely to use soon. When the processor needs a value, it checks the cache first.

- If the value is in the cache, this is a **cache hit**: the value is returned in a few cycles.
- If it is not, this is a **cache miss**: the value must be fetched from main memory (RAM), which takes far longer, and a copy is placed in the cache so that the next use will hit.

**Why cache is fast and why it is small.** Cache is built from **static RAM** (SRAM), which stores each bit in a small circuit of about six transistors that holds its value as long as power is on. Main memory uses **dynamic RAM** (DRAM), which stores each bit as charge on a tiny capacitor with a single transistor. SRAM is much faster but takes more space on the chip and costs much more per bit, so caches are small. Physical distance matters too: the closer the memory is to the core, the shorter the wires and the faster the signal arrives.

**Why a small cache works at all: locality of reference.** A cache holding a few tens of kilobytes serves a program using gigabytes of memory, yet typically more than 90% of accesses hit. This works because programs do not access memory at random. They show **locality of reference**:

- **Temporal locality**: a location that has been used recently is likely to be used again soon. The instructions in a loop body are fetched again on every pass; a loop counter is read and written on every pass.
- **Spatial locality**: locations near a recently used location are likely to be used soon. Instructions are usually fetched in sequence (the PC is incremented by one each time); array elements are processed in order.

Caches exploit spatial locality by copying a whole **block** (or **line**) of neighbouring locations from memory on each miss, typically 64 bytes, not just the one value requested. They exploit temporal locality simply by keeping what was recently used.

**Connecting to the fetch-decode-execute cycle.** In the previous lesson, every fetch sent an address from the MAR to main memory and waited for the instruction to arrive in the MDR. With a cache, the request is checked against the cache first. A hit means the instruction arrives in the MDR after a few cycles instead of a hundred or more. Because every instruction must be fetched, and many also read or write data, the cache affects almost every cycle the processor executes.

**Levels of cache.** Modern processors have a hierarchy of caches, from smallest and fastest to largest and slowest.

| Level | Typical size (order of magnitude) | Typical speed | Shared? |
|---|---|---|---|
| L1 | tens of kilobytes per core, often split into an instruction cache and a data cache | a few cycles | Private to each core |
| L2 | hundreds of kilobytes to a few megabytes per core | around ten cycles | Usually private to each core |
| L3 | several to tens of megabytes | tens of cycles | Shared by all cores |
| Main memory (RAM) | gigabytes | hundreds of cycles | Shared |

The numbers vary between processors, so treat them as orders of magnitude. The pattern is what matters: **each level is larger, slower and cheaper per bit than the one above it**. A request that misses in L1 is tried in L2, then L3, then RAM. This arrangement, together with RAM and secondary storage below it, is called the **memory hierarchy**.

::: viz svg | The memory hierarchy. Moving down, each level is larger, slower and cheaper per byte. Notice that L1 and L2 belong to one core while L3 is shared, which is why the L3 cache helps cores that are working on the same data.
<svg viewBox="0 0 640 330" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif" font-size="13">
<polygon points="320,15 380,75 260,75" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="320" y="62" fill="currentColor" text-anchor="middle" font-weight="700">Registers</text>
<polygon points="260,80 380,80 420,125 220,125" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="320" y="108" fill="currentColor" text-anchor="middle" font-weight="700">L1 cache (per core)</text>
<polygon points="220,130 420,130 460,175 180,175" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="320" y="158" fill="currentColor" text-anchor="middle" font-weight="700">L2 cache (per core)</text>
<polygon points="180,180 460,180 500,225 140,225" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="320" y="208" fill="currentColor" text-anchor="middle" font-weight="700">L3 cache (shared)</text>
<polygon points="140,230 500,230 540,275 100,275" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="320" y="258" fill="currentColor" text-anchor="middle" font-weight="700">Main memory (RAM)</text>
<polygon points="100,280 540,280 580,322 60,322" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="320" y="306" fill="currentColor" text-anchor="middle" font-weight="700">Secondary storage (SSD, hard disk)</text>
<line x1="30" y1="25" x2="30" y2="310" stroke="currentColor" stroke-width="2"/>
<polygon points="24,300 36,300 30,314" fill="currentColor"/>
<text x="40" y="40" fill="currentColor" font-size="11">faster,</text>
<text x="40" y="54" fill="currentColor" font-size="11">smaller</text>
<text x="40" y="285" fill="currentColor" font-size="11">slower,</text>
<text x="40" y="299" fill="currentColor" font-size="11">larger</text>
<line x1="610" y1="25" x2="610" y2="310" stroke="currentColor" stroke-width="2"/>
<polygon points="604,300 616,300 610,314" fill="currentColor"/>
<text x="600" y="40" fill="currentColor" font-size="11" text-anchor="end">cost per byte</text>
<text x="600" y="54" fill="currentColor" font-size="11" text-anchor="end">highest</text>
<text x="600" y="299" fill="currentColor" font-size="11" text-anchor="end">lowest</text>
</svg>
:::

**Is a bigger cache always better?** More cache means more of the working data fits, so the hit rate rises and performance improves, up to a point. But a larger cache takes longer to search (more lines to look through, longer wires), costs more, and takes chip area that could be used for something else. Once the cache is big enough to hold a program's working set (the data it uses repeatedly), extra cache gives little benefit. This is why there are several levels rather than one enormous L1: a small L1 keeps the common case very fast, and the larger levels below catch most of what L1 misses.

**What happens when the cache is full?** A new block must replace an old one. A common policy is **least recently used** (LRU): evict the block that has gone longest without being used, which is a direct bet on temporal locality. Some caches also restrict where each block may be placed, which can cause misses even when the cache is not full, as the next visual shows.

::: viz steps | A tiny cache with 4 lines, where address a may only be stored in line a mod 4 (a "direct-mapped" cache). Step through the accesses 8, 9, 10, 8, 9, 10, 12, 8 and count the hits. Notice that 12 and 8 compete for line 0, so the final access misses even though the cache has empty space.
**Start.** All four lines are empty.

| Line 0 | Line 1 | Line 2 | Line 3 |
|---|---|---|---|
| empty | empty | empty | empty |
--- step
**Access 8.** $8 \bmod 4 = 0$. Line 0 is empty: **miss**. Address 8 is copied into line 0.

| Line 0 | Line 1 | Line 2 | Line 3 |
|---|---|---|---|
| **8** | empty | empty | empty |
--- step
**Access 9, then 10.** They map to lines 1 and 2. Both **miss** and are loaded. Three accesses, three misses: every first use must miss (a "compulsory" miss).

| Line 0 | Line 1 | Line 2 | Line 3 |
|---|---|---|---|
| 8 | **9** | **10** | empty |
--- step
**Access 8, 9, 10 again.** Each is found in its line: three **hits**. This is temporal locality at work, as in a loop running a second time.

| Line 0 | Line 1 | Line 2 | Line 3 |
|---|---|---|---|
| 8 ✓ | 9 ✓ | 10 ✓ | empty |
--- step
**Access 12.** $12 \bmod 4 = 0$, so it must go in line 0, which holds 8: **miss**, and 8 is evicted.

| Line 0 | Line 1 | Line 2 | Line 3 |
|---|---|---|---|
| **12** | 9 | 10 | empty |
--- step
**Access 8.** Line 0 now holds 12: **miss**, and 12 is evicted. Total: **3 hits out of 8 accesses**, a hit rate of 37.5%. A cache that allowed any block in any line (with LRU) would have kept both 8 and 12 and scored 4 hits, which is why real caches let each block go in one of several lines.

| Line 0 | Line 1 | Line 2 | Line 3 |
|---|---|---|---|
| **8** | 9 | 10 | empty |
:::

# Average memory access time
How much does the cache actually help? The clearest way to see it is to calculate the **average memory access time** (AMAT): the average time each memory request takes, taking hits and misses together.

Let the **hit rate** $h$ be the fraction of accesses that hit in the cache, so the **miss rate** is $1 - h$. Every access first checks the cache, which takes the **hit time** $t_{\text{hit}}$. A miss then costs an extra **miss penalty** $t_{\text{miss}}$, the time to fetch from main memory. So

$$\text{AMAT} = t_{\text{hit}} + (1-h)\,t_{\text{miss}}.$$

**Derivation.** Out of $N$ accesses, all $N$ pay the hit time, and $(1-h)N$ also pay the miss penalty. Total time is $N t_{\text{hit}} + (1-h)N t_{\text{miss}}$; divide by $N$ for the average.

**Worked numerically.** Take $t_{\text{hit}} = 1$ ns and $t_{\text{miss}} = 60$ ns.

| Hit rate $h$ | Miss rate | AMAT (ns) |
|---|---|---|
| 0 (no useful cache) | 1 | $1 + 60 = 61$ |
| 0.90 | 0.10 | $1 + 6 = 7$ |
| 0.95 | 0.05 | $1 + 3 = 4$ |
| 0.98 | 0.02 | $1 + 1.2 = 2.2$ |

Look at the last three rows. Raising the hit rate from 95% to 98% looks like a small change, three percentage points, but it cuts the average access time from 4 ns to 2.2 ns, almost halving it. The reason is that the **miss rate** fell from 5% to 2%, a factor of 2.5, and the misses are where nearly all the time goes. This is the hardest idea in the topic, and it is worth seeing three ways.

- **Algebraically**: AMAT depends on $1-h$, not on $h$. Halving the miss rate halves the miss term, however close $h$ already is to 1.
- **By counting**: in 100 accesses at 95%, 5 miss, costing $5 \times 60 = 300$ ns, against $100 \times 1 = 100$ ns for all the cache checks. The misses are three quarters of the time. At 98%, only 2 miss, costing 120 ns.
- **Visually**: the graph below. AMAT is a straight line in $h$, falling to $t_{\text{hit}}$ at $h = 1$, and when the miss penalty is large the line is steep, so every percentage point near the top still matters.

::: viz plot x=0.5:1 y=0:40 | AMAT in nanoseconds against hit rate h, for hit time t and miss penalty m. Start with t = 1 and m = 60: read off AMAT at h = 0.95 (4 ns) and h = 0.98 (2.2 ns). Then drag m up to 200, as if the processor were faster relative to memory, and see how much steeper the line becomes, so the same hit rate now costs far more.
y = t + (1-x)*m
param t = 1 [0.5, 5]
param m = 60 [10, 200]
:::

**The point for exam answers.** This is why "more cache improves performance" is true: a larger cache raises the hit rate, which cuts the number of slow trips to main memory, so the processor spends fewer cycles waiting. It is also why the benefit eventually levels off: once almost everything the program uses repeatedly is in the cache, the hit rate cannot rise much further.

**More than one level.** The same reasoning extends to several levels: the "miss penalty" of L1 is itself the average access time of L2. For example, with an L1 hit time of 1 ns and hit rate 90%, an L2 hit time of 10 ns with 80% of L1's misses hitting in L2, and memory at 100 ns, the AMAT is $1 + 0.1 \times (10 + 0.2 \times 100) = 1 + 0.1 \times 30 = 4$ ns. Without L2, it would be $1 + 0.1 \times 100 = 11$ ns.

Pause and predict: a program processes a huge array once, from start to end, never returning to an element. Will the cache help? Which kind of locality does it have, and which does it lack?

(It has spatial locality but no temporal locality. The cache still helps, because each miss loads a whole block, so the next several elements hit. If the block holds 16 elements, only 1 access in 16 misses.)

# Number of cores
A **core** is a complete processing unit: its own control unit, ALU and registers, able to carry out its own fetch-decode-execute cycle independently. A **multi-core processor** has two or more cores on a single chip. Dual-core (2), quad-core (4) and octa-core (8) processors are common; server processors have dozens.

**How more cores improve performance.** Each core runs its own instruction stream. With four cores, up to four instructions can be processed at the same moment, one per core. This helps in two different situations.

1. **Several programs at once.** A computer is usually running many processes: a browser, a music player, the operating system's own tasks. The operating system's scheduler can place different processes on different cores, so they genuinely run at the same time instead of taking turns on one core.
2. **One program split into parts.** A single program can be written as several **threads** that run in parallel, each on its own core. Video encoding, image processing, scientific simulation and 3D rendering split naturally into many independent pieces of work.

**Why more cores is not the same as a faster core.** Doubling the number of cores does **not** double the speed of a typical program. The reasons are exactly the points examiners look for:

- **Software must be written for it.** A program written as a single sequence of instructions (a single thread) can only use one core, however many there are. Splitting a program into threads is the programmer's job, and many programs, or parts of programs, are hard or impossible to split.
- **Some tasks are inherently sequential.** If each step needs the result of the step before (as in many calculations), the steps cannot be done at the same time. Only the parts that are independent can run in parallel.
- **Coordination costs time.** Threads must share out work, combine results and wait for each other. Communication between cores, and ensuring two cores do not update the same data at once, adds overhead.
- **Shared resources become bottlenecks.** Cores share the L3 cache, the memory buses and main memory. If all cores need memory at once, they queue for it.

**Cores versus clock speed.** For a single-threaded program, one fast core beats several slow ones, because only one core is used. For highly parallel work, many slower cores can beat one fast core. This is why a gaming PC (where many games still rely heavily on one or two main threads) values high clock speed, while a rendering workstation or a server values core count. It is also why a **GPU** (a later lesson) has thousands of simple cores: graphics work splits into millions of independent pixel calculations.

Pause and predict: a program has a part that takes 1 second and cannot be split, followed by a part that takes 9 seconds and splits perfectly. What is the fastest it could possibly run, with as many cores as you like?

# Amdahl's law
The pause-and-predict question has an answer that surprises most people: **1 second**, however many cores you add. Even with a million cores, the sequential part still takes its full second, so the 10-second program can never run more than 10 times faster. This is **Amdahl's law**, named after the computer architect Gene Amdahl, who set out the argument in 1967.

**Statement.** Suppose a fraction $p$ of a program's running time (on one core) can be split perfectly across cores, and the remaining fraction $1-p$ is sequential. With $N$ cores, the **speedup** (old time divided by new time) is

$$S(N) = \frac{1}{(1-p) + \dfrac{p}{N}}.$$

**Derivation.** Let the one-core time be 1 unit. The sequential part takes $1-p$ units and is unchanged by extra cores. The parallel part takes $p$ units on one core and, split evenly across $N$ cores, takes $p/N$ units. The new time is $(1-p) + p/N$, and speedup is old time over new time, $1 / \left((1-p) + p/N\right)$.

**The limit.** As $N$ grows, $p/N$ shrinks towards 0, so

$$S(N) \to \frac{1}{1-p}.$$

The sequential fraction sets a ceiling. With $p = 0.9$ (90% parallel), no number of cores gives a speedup above $1/0.1 = 10$. With $p = 0.5$, the ceiling is 2.

**Worked numerically, for $p = 0.9$.**

| Cores $N$ | New time $(0.1 + 0.9/N)$ | Speedup |
|---|---|---|
| 1 | 1 | 1 |
| 2 | 0.55 | 1.82 |
| 4 | 0.325 | 3.08 |
| 8 | 0.2125 | 4.71 |
| 16 | 0.15625 | 6.40 |
| 32 | 0.128125 | 7.80 |
| unlimited | 0.1 | 10 |

Each doubling of cores gives less than the one before. Going from 1 to 2 cores gains 82%; going from 16 to 32 gains about 22%. This is called **diminishing returns**, and it is exactly the phrase to use in an evaluation answer.

**Seen another way.** Think of a team of decorators painting a house, where one person must first spend a day moving the furniture (sequential) and the painting itself (parallel) takes nine person-days. One decorator takes 10 days. Nine decorators paint in one day, but the furniture still takes a day: 2 days in all, a speedup of 5, not 9. A thousand decorators still need at least the furniture day.

::: viz plot x=1:32 y=0:20 | Amdahl's law: speedup against the number of cores N, for parallel fraction p. The straight line is the ideal speedup N. Start at p = 0.9 and read off the speedup at 8 cores (about 4.7) and at 32 cores (about 7.8); the curve flattens towards the ceiling 1/(1-p) = 10. Then drag p to 0.5 and see the ceiling drop to 2, and to 0.99 to see what a highly parallel program can achieve.
y = 1/((1-p) + p/x)
y2 = x
param p = 0.9 [0, 1]
:::

**What Amdahl's law assumes.** It assumes the parallel part splits perfectly, with no coordination overhead and no shared bottlenecks. Real programs do worse than the formula. It also assumes the problem size stays fixed. In practice, people with more cores often solve bigger problems (higher resolution, more data), and the parallel part grows while the sequential part stays about the same, so more cores remain worth having. That observation is called **Gustafson's law**; you do not need it for OCR, but it is a good "evaluate" point at university level.

**Why this matters for the exam.** When a question asks you to explain why doubling the number of cores does not double performance, the mark-earning ideas are: not all of a program can be run in parallel; the sequential part still takes the same time; coordination between cores takes time; and software must be written to use multiple cores. Amdahl's law is the quantitative version of all four.

# Putting the factors together
Real performance comes from all three factors interacting, plus several others. A good answer to an "evaluate" question weighs them against the **workload**.

**The three OCR factors, side by side.**

| Factor | Why it helps | Why the gain is limited |
|---|---|---|
| Clock speed | More cycles per second, so each step of the cycle completes sooner | Heat and power rise steeply; memory does not get faster, so more cycles are spent waiting |
| Cache | Fewer slow trips to RAM, so fewer cycles waiting for instructions and data | Larger caches are slower and costly; once the working set fits, extra cache adds little |
| Number of cores | Several instruction streams processed at the same time | Software must be parallel; sequential parts set a ceiling (Amdahl); cores compete for shared memory |

**How they interact.** More cores put more pressure on memory, so they need more cache (especially a shared L3) to be useful. A faster clock makes each cache miss cost more cycles, so it also increases the value of cache. Cache is the factor that makes the other two pay off, which is why modern chips devote a large share of their area to it.

**Other factors** that are worth a sentence in an answer, though the OCR specification focuses on the three above:

- **Pipelining** (next lesson): overlapping the fetch, decode and execute of successive instructions, so that ideally one instruction completes every cycle even though each takes several.
- **Word length and data bus width**: a 64-bit processor processes 64 bits in one operation and transfers more per bus cycle than a 32-bit one.
- **Address bus width**: sets the maximum addressable memory, which matters if a program needs more RAM than a narrow bus allows.
- **Amount of RAM**: if RAM is too small, the operating system uses **virtual memory** on secondary storage, which is far slower, and performance falls sharply. More RAM helps only up to the point where everything fits.
- **The instruction set** (RISC or CISC, a later lesson): affects both the instruction count and the CPI.
- **Specialised processors**: a GPU or other co-processor for work that suits it.

**A judgement, not a slogan.** "Which processor is better?" has no answer without "for what?". A single-threaded program benefits from clock speed and cache, not cores. A video editor exporting a film benefits from cores. A database server benefits from a large shared cache and many cores. Good evaluation answers name the workload and say which factor matters for it, and why.

Pause and predict: a student upgrades from a 4-core to an 8-core processor at the same clock speed and finds that their favourite old game runs no faster. Give the most likely explanation.

(The game is mostly single-threaded, or its main thread is the bottleneck, so the extra cores sit idle. This is Amdahl's law with a small $p$.)

# How OCR examines this
Questions on performance factors appear on Paper 1, usually worth 2 to 9 marks, and come in a few predictable types.

**Type 1: explain how a factor affects performance (2 to 3 marks).** "Explain how increasing the clock speed can improve the performance of the CPU." Give the mechanism: the clock speed is the number of cycles per second; each step of the fetch-decode-execute cycle is triggered by a clock tick; so a faster clock means more instructions are processed per second. One idea per mark.

**Type 2: describe cache (2 to 4 marks).** Define it (small, fast memory on or near the CPU), say what it holds (frequently or recently used instructions and data), explain why it helps (faster to access than RAM, so less time waiting), and mention levels if asked (L1 smallest and fastest, L3 largest and shared).

**Type 3: why doubling a factor does not double performance (2 to 4 marks).** For cores: software must be written to use them; some tasks are sequential; cores must communicate and share resources. For clock speed: memory and other components do not get faster; heat limits sustained speed.

**Type 4: evaluate a choice of processor (6 to 9 marks, extended response).** You are given a scenario (for example, a company choosing between two processors for video editing, or a student choosing a laptop) and asked to evaluate. A strong answer:

1. explains what each factor does, in terms of the cycle;
2. applies each factor to the scenario (is the software multi-threaded? is the workload memory-heavy?);
3. weighs drawbacks (cost, heat, battery life, diminishing returns);
4. reaches a justified conclusion that follows from the points made.

**Type 5: calculations.** Less common at A level but entirely fair: execution time from instructions, CPI and clock speed; clock period from frequency; or reasoning about speedup. Show the formula, substitute, and give units.

**The words that earn marks**: "cycles per second", "fetch-decode-execute cycle", "instructions processed per second", "recently or frequently used", "faster to access than RAM", "independent threads", "processed simultaneously", "cannot be split", "diminishing returns", "overheating".

# Worked examples
::: example d1 | Execution time from clock speed and CPI
A program executes $2 \times 10^9$ instructions with an average of 1.5 clock cycles per instruction on a 3 GHz processor. (a) Calculate the execution time. (b) The clock speed is increased to 4 GHz and nothing else changes. Calculate the new execution time. (c) State one reason why, in practice, the improvement would be smaller than your calculation suggests.
--- solution
(a) Total cycles $= I \times \text{CPI} = 2\times10^9 \times 1.5 = 3\times10^9$ cycles. Time $= \dfrac{3\times10^9}{3\times10^9\ \text{Hz}} = 1.0$ s.

(b) Time $= \dfrac{3\times10^9}{4\times10^9\ \text{Hz}} = 0.75$ s. The program would run in three quarters of the time.

(c) Main memory does not get faster when the clock does. Each memory access still takes the same number of nanoseconds, which is now more clock cycles, so the average CPI rises and the time falls by less than 25%. (Alternatively: the processor may not sustain 4 GHz because of heat, and reduce its speed to stay cool.)
:::

::: example d2 | A higher clock speed is not always faster
Processor A runs at 4 GHz and, for a certain program, averages 2.0 cycles per instruction. Processor B runs at 3 GHz and averages 1.2 cycles per instruction on the same program, which executes $1.2 \times 10^{10}$ instructions. Which processor runs the program faster, and by what factor? Explain why the processor with the lower clock speed can win.
--- solution
Processor A: time $= \dfrac{1.2\times10^{10} \times 2.0}{4\times10^9} = \dfrac{2.4\times10^{10}}{4\times10^{9}} = 6.0$ s.

Processor B: time $= \dfrac{1.2\times10^{10} \times 1.2}{3\times10^9} = \dfrac{1.44\times10^{10}}{3\times10^{9}} = 4.8$ s.

**B is faster**, by a factor of $6.0 / 4.8 = 1.25$.

Explanation: execution time depends on the number of cycles needed as well as the length of each cycle. B does more work per cycle (lower CPI), for example because of a better cache, so fewer cycles are spent waiting for memory, or because of a design that completes instructions in fewer steps. Its lower CPI more than makes up for its slower clock. This is why processors should be compared by benchmarks, not by clock speed alone.
:::

::: example d2 | Average memory access time
A processor's L1 cache has a hit time of 1 ns. A miss costs an extra 60 ns to fetch from main memory. (a) Calculate the average memory access time when the hit rate is 95%. (b) A larger cache raises the hit rate to 98%. Calculate the new average access time and the percentage reduction. (c) Explain why such a small change in hit rate makes so large a difference.
--- solution
(a) $\text{AMAT} = t_{\text{hit}} + (1-h)\,t_{\text{miss}} = 1 + 0.05 \times 60 = 1 + 3 = 4$ ns.

(b) $\text{AMAT} = 1 + 0.02 \times 60 = 1 + 1.2 = 2.2$ ns. The reduction is $(4 - 2.2)/4 = 1.8/4 = 0.45$, a **45%** reduction.

(c) The time is dominated by misses, because each miss costs 60 times as much as a hit. What matters is the **miss rate**, which fell from 5% to 2%, so the number of slow trips to main memory fell by a factor of 2.5. A hit rate that looks "already high" can still hide most of the waiting time.
:::

::: example d3 | Amdahl's law for an upgrade decision
A video encoding program spends 80% of its single-core running time in work that can be split across cores, and 20% in work that cannot. (a) Calculate the speedup on 4 cores and on 8 cores. (b) What is the greatest speedup possible with any number of cores? (c) A manager says "going from 4 to 8 cores will halve the encoding time". Evaluate this claim.
--- solution
Amdahl's law with $p = 0.8$: $S(N) = \dfrac{1}{0.2 + 0.8/N}$.

(a) $N = 4$: $S = \dfrac{1}{0.2 + 0.2} = \dfrac{1}{0.4} = 2.5$. $N = 8$: $S = \dfrac{1}{0.2 + 0.1} = \dfrac{1}{0.3} \approx 3.33$.

(b) As $N \to \infty$, $S \to \dfrac{1}{0.2} = 5$. No number of cores can make it more than 5 times faster.

(c) On 4 cores the time is 0.4 of the single-core time; on 8 cores it is 0.3. The time falls by a quarter, $(0.4 - 0.3)/0.4 = 25\%$, not by half. The claim is wrong because the sequential 20% takes the same time however many cores are used; only the parallel part gets faster, and on 4 cores it was already only half of the remaining time. In practice the gain would be even smaller, because the cores must coordinate and share memory bandwidth. The manager's claim would only be close for a program with almost no sequential part.
:::

::: example d3 | Cores or clock speed? It depends on the software
A company can buy either processor X (4 cores at 3.0 GHz) or processor Y (2 cores at 4.0 GHz). Assume the two have the same CPI and that a program's parallel part splits perfectly across cores. For a program whose single-core running time at 1 GHz would be $T$, compare the running times on X and Y when (a) 90% of the work is parallel, (b) 50% of the work is parallel. Recommend a processor for each case.
--- solution
On one core at frequency $f$ GHz the time is $T/f$. With $N$ cores and parallel fraction $p$, the time is $\dfrac{T}{f}\left((1-p) + \dfrac{p}{N}\right)$.

(a) $p = 0.9$.
X: $\dfrac{T}{3}(0.1 + 0.9/4) = \dfrac{T}{3} \times 0.325 \approx 0.1083\,T$.
Y: $\dfrac{T}{4}(0.1 + 0.9/2) = \dfrac{T}{4} \times 0.55 = 0.1375\,T$.
**X is faster**: the program is highly parallel, so four cores beat a faster clock.

(b) $p = 0.5$.
X: $\dfrac{T}{3}(0.5 + 0.125) = \dfrac{T}{3} \times 0.625 \approx 0.2083\,T$.
Y: $\dfrac{T}{4}(0.5 + 0.25) = \dfrac{T}{4} \times 0.75 = 0.1875\,T$.
**Y is faster**: half the work is sequential, and the faster clock speeds up that half, which extra cores cannot.

Recommendation: X for highly parallel workloads such as rendering or encoding; Y for workloads dominated by sequential work. The general lesson is that the right choice depends on the software, which is exactly what "evaluate" questions test.
:::

::: stretch | How many cores are worth having?
(a) Starting from Amdahl's law, show that to reach at least 90% of the maximum possible speedup, a program with parallel fraction $p$ needs at least $N = \dfrac{9p}{1-p}$ cores. (b) Find this number for $p = 0.9$, $p = 0.95$ and $p = 0.99$, and the speedup achieved in each case. (c) Use your answers to explain why chip designers do not simply put hundreds of cores on a desktop processor, and why GPUs, which do have thousands of cores, are used for graphics.
--- solution
(a) The maximum speedup is $\dfrac{1}{1-p}$. We need

$$\frac{1}{(1-p) + p/N} \ge \frac{0.9}{1-p}.$$

Both sides are positive, so take reciprocals and reverse the inequality:

$$(1-p) + \frac{p}{N} \le \frac{1-p}{0.9}.$$

Subtract $1-p$:

$$\frac{p}{N} \le (1-p)\left(\frac{1}{0.9} - 1\right) = \frac{1-p}{9}.$$

Rearrange (both $N$ and $1-p$ are positive): $N \ge \dfrac{9p}{1-p}$.

(b)
- $p = 0.9$: $N \ge \dfrac{8.1}{0.1} = 81$ cores, speedup $0.9 \times 10 = 9$.
- $p = 0.95$: $N \ge \dfrac{8.55}{0.05} = 171$ cores, speedup $0.9 \times 20 = 18$.
- $p = 0.99$: $N \ge \dfrac{8.91}{0.01} = 891$ cores, speedup $0.9 \times 100 = 90$.

(Check for $p = 0.95$, $N = 171$: $0.05 + 0.95/171 = 0.05 + 0.005556 = 0.055556$, and $1/0.055556 = 18.0$.)

(c) Even a program that is 90% parallel, which is very good for everyday software, needs 81 cores to get close to its ceiling of 10, and most of those cores would be idle most of the time while the sequential part runs. Each core costs chip area and power, so for typical desktop workloads the area is better spent on fewer, faster cores and a larger cache. Graphics is different: each pixel can be computed independently, so $p$ is extremely close to 1 and the ceiling is enormous. Only then are thousands of (simple) cores worth having, which is the design idea behind the GPU.
:::

# Common mistakes
- Writing "clock speed is how fast the computer is". Clock speed is the number of clock **cycles per second**; it is one factor in speed, not speed itself.
- Saying a faster clock processes "more data" rather than "more instructions per second".
- Claiming that doubling the number of cores doubles performance. It does so only for perfectly parallel work, which almost never exists.
- Forgetting that software must be written (as multiple threads) to use several cores.
- Describing cache as "extra RAM" or "storage". It is a small amount of fast memory on or near the CPU holding copies of frequently or recently used instructions and data.
- Saying cache is faster because it is "smaller". It is faster because it is built from faster memory (SRAM) and is physically closer to the core; its small size is a consequence of its cost.
- Thinking a 95% hit rate means the cache problem is solved. With a large miss penalty, the 5% of misses can still be most of the waiting time.
- Saying "more cache is always better". Beyond the working set, extra cache gives diminishing returns, costs more and can be slower to search.
- Mixing up a core (a complete processing unit) with a thread (a sequence of instructions that can be scheduled on a core).
- Leaving out units in calculations, or confusing GHz ($10^9$) with MHz ($10^6$).

# Exam technique
- Tie every factor to the **fetch-decode-execute cycle**: "each core can carry out its own fetch-decode-execute cycle", "a faster clock means more cycles per second, so more instructions are fetched, decoded and executed per second".
- For every "explain why it helps", give a matching "but" when the question allows: cost, heat, diminishing returns, software limits.
- In 9-mark evaluation questions, use the scenario. Name the software, say whether it is likely to be parallel or memory-heavy, and let your conclusion follow from that. A conclusion that could have been written without reading the scenario scores poorly.
- Use comparative language precisely: L1 is "smaller and faster" than L2; L3 is "larger, slower and shared between cores".
- In calculations, write the formula first, substitute with units, and state the answer with units: "time $= I \times \text{CPI} / f = \ldots = 1.0$ s".
- If asked for one factor, give one factor fully explained rather than three listed.

# Board notes
- OCR H446 A-level Computer Science, Component 01 (Computer Systems), 1.1.1 (c): the factors affecting the performance of the CPU: clock speed, number of cores, cache. Section 1.1.1 (d), pipelining, is the next lesson; 1.1.2 (GPUs, multicore and parallel systems) develops cores further.
- OCR does not require the performance equation, AMAT or Amdahl's law by name, but they are the precise form of the explanations the mark schemes reward, and they give you an immediate way to check any claim about speedup.
- OCR's GCSE (J277) covers the same three factors more briefly; A-level answers are expected to explain the mechanism and the limitations, not just name the factor.
- AQA 7517 section 4.7.3.4 covers the same factors (multiple cores, cache memory, clock speed, word length, address bus width, data bus width) and names the bus and word-length factors explicitly.
- At university (for example the Cambridge Part IA and IB computer architecture courses, and the textbook by Hennessy and Patterson), the performance equation, the memory hierarchy and Amdahl's law are the starting points of the subject.

# Connections
- CPU components and the fetch-decode-execute cycle: every factor here speeds up some part of that cycle.
- Pipelining: overlaps the stages of the cycle to reduce the average CPI towards 1.
- Von Neumann and Harvard architectures: separate instruction and data caches (a "modified Harvard" design) let an instruction be fetched while data is read.
- CISC and RISC: a trade-off between instruction count and cycles per instruction in the performance equation.
- GPUs and multicore and parallel systems: Amdahl's law explains which problems suit massive parallelism.
- RAM, ROM and virtual storage: the levels below cache in the memory hierarchy, and the cost of running out of RAM.
- Thinking concurrently (OCR 2.1.5): the software side of using several cores, and why some problems cannot be split.

# Summary
- Execution time $= I \times \text{CPI} / f$: instruction count, cycles per instruction and clock speed together set performance.
- Clock speed is the number of clock cycles per second (Hz). A faster clock completes each step of the cycle sooner, but raises heat and power and makes memory waits cost more cycles.
- Clock speeds stopped rising rapidly around the mid-2000s because of heat (the power wall); designers used extra transistors for more cores and bigger caches instead.
- Cache is small, fast SRAM on or near the CPU holding copies of recently or frequently used instructions and data. It works because of temporal and spatial locality. L1 is smallest and fastest; L3 is largest and shared.
- AMAT $= t_{\text{hit}} + (1-h)\,t_{\text{miss}}$. What matters is the miss rate: 95% to 98% hit rate can almost halve the average access time.
- Each core runs its own fetch-decode-execute cycle. More cores help only if software is written as parallel threads, and only for the parallel part.
- Amdahl's law: $S(N) = 1/\left((1-p) + p/N\right)$, with ceiling $1/(1-p)$; extra cores give diminishing returns.
- The best processor depends on the workload: name it, and weigh the factors against it.

# Sources
- OCR, A-level Computer Science specification H446, Component 01, section 1.1.1 (c) (factors affecting the performance of the CPU: clock speed, number of cores, cache) and (d) (pipelining).
- Craig 'n' Dave, OCR A Level SLR01, "1.1 Performance of the CPU" video and the free H446 cheat sheet for 1.1.
- Isaac Computer Science (now Ada Computer Science), topic pages on processor performance and cache memory.
- J. L. Hennessy and D. A. Patterson, *Computer Architecture: A Quantitative Approach*, chapter 1 (the performance equation, the end of Dennard scaling, Amdahl's law) and chapter 2 (the memory hierarchy, average memory access time).
- Cornell CS 3410, lecture notes on pipelining and performance, for the "iron law" form of the performance equation.
- G. M. Amdahl, "Validity of the single processor approach to achieving large scale computing capabilities", AFIPS Conference Proceedings, 1967.
- N. Nisan and S. Schocken, *From Nand to Tetris*, for the clock and the sequential logic behind each cycle.

# Retrieval
Q: What is clock speed, and what unit is it measured in?
A: The number of clock cycles per second, measured in hertz (for example 3 GHz is 3 billion cycles per second).
Q: Write the performance equation for execution time.
A: Time = instructions × cycles per instruction ÷ clock speed (or × clock period).
Q: Why does doubling clock speed rarely double performance?
A: Main memory does not get faster, so memory waits take more cycles; and heat limits how long the higher speed can be sustained.
Q: What is cache memory?
A: A small amount of very fast memory (SRAM) on or near the CPU that holds copies of recently or frequently used instructions and data.
Q: Name the two kinds of locality of reference.
A: Temporal (recently used locations are reused soon) and spatial (nearby locations are used soon).
Q: Give the formula for average memory access time.
A: AMAT = hit time + miss rate × miss penalty.
Q: Compare the L1, L2 and L3 caches.
A: L1 is smallest and fastest and private to a core; L2 is larger and slower; L3 is largest, slowest of the three and shared by all cores.
Q: What is a core?
A: A complete processing unit (CU, ALU, registers) that can carry out its own fetch-decode-execute cycle independently.
Q: State Amdahl's law.
A: Speedup with N cores = 1 / ((1 − p) + p/N), where p is the parallel fraction; the speedup can never exceed 1/(1 − p).
Q: Give two reasons doubling the cores does not double performance.
A: Software must be written to use multiple cores, and some parts of a task are sequential; also cores must coordinate and share memory.
Q: What is the power wall?
A: The limit, reached in the mid-2000s, where raising clock speed made chips too hot to cool, because power rises steeply with frequency and voltage.
Q: What is overclocking, and what is its main risk?
A: Running a processor faster than its rated clock speed; it produces more heat and can cause instability or damage.

# Questions
::: q mcq d1 id=perf-01 sec=1
Which three factors affecting CPU performance does the OCR H446 specification name in section 1.1.1 (c)?
- [ ] RAM size, hard disk speed and screen resolution
- [x] Clock speed, number of cores and cache
- [ ] Word length, bus width and pipelining
- [ ] Clock speed, RAM size and the operating system
- [ ] Cache, virtual memory and the GPU
--- explanation
The specification names clock speed, number of cores and cache. Pipelining is a separate point, 1.1.1 (d). RAM size and word length affect performance but are not the three named factors.
:::

::: q numeric d1 id=perf-02 sec=2 answer=4 tol=0.001
A program executes $6 \times 10^9$ instructions with an average of 2 cycles per instruction on a 3 GHz processor. Calculate the execution time in seconds.
--- explanation
Time $= I \times \text{CPI} / f = (6\times10^9 \times 2)/(3\times10^9) =$ **4** s.
:::

::: q mcq d2 id=perf-03 sec=2
Processor P has a higher clock speed than processor Q, yet Q runs a benchmark faster. Which explanation is consistent with the performance equation?
- [ ] Q must have a wider address bus.
- [x] Q needs fewer clock cycles per instruction on average for that program, for example because more of its memory accesses hit in cache.
- [ ] The benchmark must have executed fewer instructions on P.
- [ ] Clock speed has no effect on execution time.
- [ ] P must have fewer cores.
--- explanation
Time $= I \times \text{CPI}/f$. With the same program, a lower CPI on Q can outweigh P's higher $f$. If P executed fewer instructions it would be faster, not slower. A wider address bus changes addressable memory, not speed. Core count matters only for parallel work and is not required to explain the result.
:::

::: q numeric d1 id=perf-04 sec=3 answer=0.4 tol=0.001
What is the clock period, in nanoseconds, of a 2.5 GHz processor?
--- explanation
$T = 1/f = 1/(2.5\times10^9)\ \text{s} = 0.4\times10^{-9}$ s $=$ **0.4** ns.
:::

::: q mcq d2 id=perf-05 sec=3
Which is the best explanation of why a faster clock speed improves performance?
- [ ] It makes main memory respond more quickly.
- [ ] It increases the number of instructions in the program.
- [x] Each step of the fetch-decode-execute cycle is triggered by a clock tick, so more ticks per second means more instructions are processed per second.
- [ ] It allows more cores to be used.
- [ ] It increases the size of the cache.
--- explanation
The clock synchronises each step of the cycle. A faster clock does not speed up main memory, which is exactly why the gain is less than proportional.
:::

::: q mcq d2 id=perf-06 sec=4
Why did processor clock speeds stop rising rapidly in the mid-2000s?
- [ ] Software could not use speeds above 4 GHz.
- [x] The power used and heat produced rise steeply with clock speed (and the voltage it needs), and the chips could no longer be cooled effectively.
- [ ] The speed of light limits all processors to 4 GHz.
- [ ] Manufacturers ran out of transistors.
- [ ] Cache made higher clock speeds unnecessary.
--- explanation
This is the power wall. Manufacturers still gained transistors each generation and used them for more cores and larger caches. There is no fixed 4 GHz limit; some processors boost above 5 GHz briefly.
:::

::: q mcq d2 id=perf-07 sec=4 kind=detail
In the approximate formula for dynamic power $P \approx C V^2 f$, which quantity has the strongest effect on power for a given percentage change?
- [ ] The capacitance $C$
- [x] The voltage $V$
- [ ] The frequency $f$
- [ ] They all have exactly the same effect
- [ ] None: power does not depend on any of them
--- explanation
Power depends on the square of the voltage, so a 10% rise in voltage raises power by about 21%, while a 10% rise in $f$ or $C$ raises it by 10%.
:::

::: q mcq d1 id=perf-08 sec=5
What is cache memory?
- [ ] Part of the hard disk used when RAM is full
- [ ] The main memory of the computer
- [x] A small amount of fast memory on or near the CPU that holds copies of recently or frequently used instructions and data
- [ ] A register that holds the next instruction
- [ ] Read-only memory holding the start-up program
--- explanation
Part of the disk used when RAM is full is virtual memory. Cache holds copies, so the original stays in RAM.
:::

::: q mcq d2 id=perf-09 sec=5 kind=detail
A program loops over the same 20 instructions thousands of times. Which property of programs makes caching these instructions effective?
- [x] Temporal locality
- [ ] Spatial locality only
- [ ] Virtual memory
- [ ] Direct addressing
- [ ] Dynamic frequency scaling
--- explanation
The same locations are used again and again within a short time: temporal locality. Spatial locality (nearby addresses) also helps when the loop is first loaded, but repetition is the defining feature here.
:::

::: q mcq d2 id=perf-10 sec=5 kind=detail
Which statement about the levels of cache is correct?
- [ ] L3 is the smallest and fastest cache.
- [ ] L1 is shared between all the cores.
- [x] L1 is the smallest and fastest; L3 is the largest and is usually shared between cores.
- [ ] All levels are the same size but different speeds.
- [ ] L2 is faster than L1 because it is larger.
--- explanation
Each level down is larger and slower. L1 (and usually L2) is private to a core; L3 is shared.
:::

::: q mcq d2 id=perf-11 sec=5 kind=detail
Why is cache memory built from SRAM rather than DRAM?
- [ ] SRAM is cheaper per bit.
- [ ] SRAM keeps its contents when the power is off.
- [x] SRAM is much faster to access, although it costs more per bit and takes more chip area.
- [ ] DRAM cannot store instructions.
- [ ] SRAM holds more data in the same space.
--- explanation
SRAM uses several transistors per bit and does not need refreshing, so it is fast but large and expensive per bit. Both are volatile. DRAM is denser and cheaper, which is why it is used for main memory.
:::

::: q numeric d2 id=perf-12 sec=6 answer=12 tol=0.01
A cache has a hit time of 2 ns and a hit rate of 90%. A miss costs an extra 100 ns. Calculate the average memory access time in nanoseconds.
--- explanation
AMAT $= 2 + 0.1 \times 100 = 2 + 10 =$ **12** ns.
:::

::: q numeric d3 id=perf-13 sec=6 answer=0.975 tol=0.0005
A cache has a hit time of 1 ns and a miss penalty of 80 ns. What hit rate (as a decimal) is needed for an average memory access time of exactly 3 ns?
--- explanation
$3 = 1 + (1-h) \times 80$, so $1 - h = 2/80 = 0.025$ and $h =$ **0.975** (97.5%).
:::

::: q mcq d3 id=perf-14 sec=6 kind=detail
With a hit time of 1 ns and a miss penalty of 60 ns, raising the hit rate from 95% to 98% changes the average access time from 4 ns to what?
- [ ] 3.8 ns
- [ ] 3.0 ns
- [x] 2.2 ns
- [ ] 1.6 ns
- [ ] 1.0 ns
--- explanation
$1 + 0.02 \times 60 = 2.2$ ns. The miss rate fell from 5% to 2%, which is why the time almost halves. 3.8 ns would follow from wrongly scaling by the hit rate; 1.0 ns is the hit time alone.
:::

::: q mcq d2 id=perf-15 sec=7
A single-threaded program is moved from a 2-core processor to an 8-core processor with the same clock speed and cache. What is the most likely effect on its running time?
- [ ] It runs about 4 times faster.
- [ ] It runs about twice as fast.
- [x] It runs at about the same speed, because a single thread can only use one core.
- [ ] It runs more slowly, because the cores compete.
- [ ] It cannot run on more than two cores.
--- explanation
A single thread is one instruction stream, executed by one core. Extra cores may help other programs running at the same time, but not this one.
:::

::: q mcq d2 id=perf-16 sec=7 kind=detail
What is a core?
- [ ] A single register inside the ALU
- [ ] One level of the cache
- [x] A complete processing unit, with its own control unit, ALU and registers, that can run its own fetch-decode-execute cycle
- [ ] A thread of a program
- [ ] The part of the CPU that generates the clock signal
--- explanation
A core is a complete processor on a chip. A thread is a sequence of instructions that the operating system can schedule on a core.
:::

::: q numeric d2 id=perf-17 sec=8 answer=2 tol=0.001
A program is 75% parallel. Using Amdahl's law, what speedup does it achieve on 3 cores?
--- explanation
$S = 1/(0.25 + 0.75/3) = 1/(0.25 + 0.25) = 1/0.5 =$ **2**.
:::

::: q numeric d2 id=perf-18 sec=8 kind=detail answer=10 tol=0.001
According to Amdahl's law, what is the maximum possible speedup, with unlimited cores, for a program that is 90% parallel?
--- explanation
The ceiling is $1/(1-p) = 1/0.1 =$ **10**.
:::

::: q mcq d3 id=perf-19 sec=8
A program is 60% parallel. A student says "4 cores will make it 4 times faster". What does Amdahl's law give for 4 cores?
- [ ] 4.0
- [ ] 2.5
- [x] about 1.82
- [ ] 1.6
- [ ] 1.25
--- explanation
$S = 1/(0.4 + 0.6/4) = 1/(0.4 + 0.15) = 1/0.55 \approx 1.82$. 2.5 is the ceiling $1/0.4$, reached only with unlimited cores. 1.6 comes from wrongly multiplying $0.4 \times 4$.
:::

::: q mcq d2 id=perf-20 sec=9
A film studio renders animations with software that splits each frame into thousands of independent tiles. Which upgrade is likely to give the largest improvement?
- [ ] A higher clock speed on a single-core processor
- [x] A processor with many more cores
- [ ] A wider address bus
- [ ] A larger hard disk
- [ ] A faster keyboard and mouse
--- explanation
The work is highly parallel ($p$ close to 1), so Amdahl's ceiling is very high and extra cores are used fully. Clock speed helps too, but much less than multiplying the number of cores for this workload.
:::

::: q mcq d2 id=perf-21 sec=9 kind=detail
Which statement about how the factors interact is correct?
- [ ] A faster clock makes cache misses cost fewer cycles.
- [x] A faster clock makes each cache miss cost more cycles, so it increases the value of cache.
- [ ] More cores reduce the need for cache.
- [ ] Cache only helps single-core processors.
- [ ] Cache and clock speed are independent: changing one never affects the benefit of the other.
--- explanation
A memory access takes a fixed number of nanoseconds; at a higher clock speed that is more cycles. More cores also increase the demand on memory, so they increase the value of cache too.
:::

::: q mcq d2 id=perf-22 sec=10
A 3-mark question asks: "Explain how increasing the number of cores can improve the performance of a computer." Which answer would earn full marks?
- [ ] More cores make the computer faster because there are more of them.
- [ ] Cores store more data, so the computer can hold more programs.
- [x] Each core can carry out its own fetch-decode-execute cycle, so several instructions can be processed at the same time; this helps when software is written to split tasks into threads, or when several programs run at once.
- [ ] Cores increase the clock speed, so instructions are fetched more quickly.
- [ ] More cores mean a larger cache, so fewer misses occur.
--- explanation
The answer gives the mechanism (independent cycles), the effect (simultaneous processing) and the condition (parallel software or multiple programs). The other answers are vague or confuse cores with storage, clock speed or cache.
:::

::: q written d2 id=perf-23 sec=5 marks=4
Describe what cache memory is and explain how it improves the performance of a processor.
--- markscheme
- B1 Cache is a small amount of fast memory on (or very close to) the CPU.
- B1 It holds copies of frequently or recently used instructions and data.
- B1 Accessing cache is much faster than accessing RAM, so when the data is found in cache (a hit) the processor waits less.
- B1 Because of locality of reference / programs reuse instructions and data, most accesses hit, so the average time per fetch is reduced and more instructions are executed per second.
--- model
Cache memory is a small amount of very fast memory built onto the processor chip. It holds copies of the instructions and data that the processor has used recently or uses frequently. When the processor needs an instruction or data item, it checks the cache first; if it is there (a cache hit), it can be read far more quickly than from main memory, so the processor spends less time waiting during the fetch and execute stages. Because programs tend to reuse the same instructions and data, for example in loops, most accesses are hits, so on average each instruction completes in fewer cycles and more instructions are processed per second.
--- explanation
The fourth mark goes to explaining why caching works (locality or reuse), not just that it is fast.
:::

::: q written d3 id=perf-24 sec=8 marks=4
A games company replaces its quad-core build server with an octa-core server at the same clock speed. The time to compile its game falls from 40 minutes to 30 minutes, not to 20 minutes. Explain why doubling the cores did not halve the time, and use Amdahl's law to estimate the fraction of the compilation that runs in parallel.
--- markscheme
- B1 Part of the compilation is sequential / cannot be split across cores, and takes the same time however many cores are used.
- B1 Further reason: coordination/communication between cores or shared memory/bus bottlenecks, or the software not using all cores.
- M1 Sets up the equation: on 4 cores time $= s + q/4$ and on 8 cores $= s + q/8$ (with $s$ and $q$ the sequential and parallel times on one core), so $s + q/4 = 40$ and $s + q/8 = 30$.
- A1 Solves: $q/8 = 10$ so $q = 80$, $s = 20$; parallel fraction $= 80/100 = 0.8$ (80%).
--- model
Only part of the work can be shared among cores. The sequential part, for example linking the final program, takes the same time on any number of cores, so doubling the cores only halves the parallel part; in addition, cores must coordinate and share memory, which adds overhead. Let $s$ minutes be the sequential time and $q$ minutes the parallel work on one core. On 4 cores, $s + q/4 = 40$; on 8 cores, $s + q/8 = 30$. Subtracting, $q/8 = 10$, so $q = 80$ and $s = 20$. The single-core time would be 100 minutes, of which 80% is parallel. (Check: on 4 cores $20 + 20 = 40$; on 8 cores $20 + 10 = 30$.)
--- explanation
This treats the observed times as obeying Amdahl's law exactly; real overheads mean the true parallel fraction would be slightly higher than this estimate.
:::

::: q written d3 id=perf-25 sec=9 marks=6
A college is choosing laptops for students who mainly write essays, browse the web and occasionally edit short videos. Option A has 4 cores at 3.8 GHz with 8 MB of cache. Option B has 12 cores at 2.4 GHz with 18 MB of cache and costs more. Evaluate which option is more suitable.
--- markscheme
- B1 Explains clock speed: cycles per second, so A processes more instructions per second on each core.
- B1 Explains cores: each core runs its own cycle; extra cores only help if software is multi-threaded or many programs run at once.
- B1 Applies to the scenario: essays and browsing are light and largely single-threaded, so A's higher clock speed matters more for responsiveness.
- B1 Video editing is parallel, so B would be faster for that, but it is only occasional.
- B1 Cache: B's larger cache raises the hit rate, but for light workloads A's 8 MB is likely sufficient (diminishing returns).
- B1 Justified conclusion, for example A, because it suits the main use, costs less and (with fewer cores at similar power) is likely to give longer battery life; B only if video editing became the main use.
--- model
Clock speed is the number of cycles per second, so each of A's cores completes more instructions per second than each of B's. Essay writing and web browsing mostly depend on one or two threads, so for the students' main tasks A's faster cores will feel more responsive, and B's extra cores would usually be idle. Each core can run its own fetch-decode-execute cycle, so B's 12 cores would be much faster when the software splits work into threads, as video export does; but video editing is only occasional. B's larger cache would raise the hit rate, but light tasks have small working sets that fit comfortably in 8 MB, so the benefit is small. Option A also costs less and, with fewer cores, is likely to use less power, helping battery life. I would recommend option A, because its strengths match the students' main workload; option B would only be the better choice if video editing became a major part of the course.
--- explanation
Credit any well-justified conclusion that follows from the points made. The marks are for applying each factor to the stated workload.
:::

::: q mcq d1 id=perf-26 sec=3 kind=detail
What does overclocking a processor mean?
- [ ] Adding more cores to the chip
- [ ] Increasing the cache size
- [x] Running the processor at a higher clock speed than its rated speed
- [ ] Synchronising the clock with main memory
- [ ] Reducing the clock speed to save power
--- explanation
Overclocking raises the clock speed above the rated value, producing more heat and risking instability. Reducing it is underclocking.
:::
