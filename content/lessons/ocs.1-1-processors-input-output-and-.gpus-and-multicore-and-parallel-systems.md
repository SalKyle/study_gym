---
id: ocs.1-1-processors-input-output-and-.gpus-and-multicore-and-parallel-systems
title: GPUs and multicore and parallel systems
version: 2
updated: 2026-12-27
minutes: 105
---
# Objectives
- Define parallel processing, and distinguish it from sequential and concurrent processing.
- Classify systems using Flynn's taxonomy (SISD, SIMD, MISD, MIMD), and recognise SIMD as the idea behind GPUs and vector instructions.
- Describe multicore processors and wider parallel systems (multiprocessors, clusters, supercomputers), including what the operating system and the programmer must do to use them.
- Derive and use Amdahl's law, explain Gustafson's view, and explain the overheads that stop speedup growing with the number of cores.
- Explain race conditions and how locks prevent them.
- Describe the structure of a graphics processing unit, why it suits graphics, and its uses that are not related to graphics, including when a GPU is the wrong tool.
- Write and trace simple parallel algorithms in OCR-style pseudocode, and answer H446 questions on 1.1.2 (b) and (c) with precise language.

# Prerequisites
- The fetch-decode-execute cycle and the registers of the CPU (*CPU components and the fetch-decode-execute cycle*).
- Clock speed, cache and cores as performance factors, and a first look at Amdahl's law (*Processor performance factors*).
- Pipelining (*Pipelining*) helps, because it is another way of doing several things at once.
- Comfort with fractions and simple algebra.

# Why parallel processing matters
For thirty years, from the early 1970s to the early 2000s, programmers got faster software for free. Every couple of years a new processor appeared with a higher clock speed, and the same program simply ran faster on it. That stopped in about 2004. As the *Processor performance factors* lesson explained, pushing the clock higher made chips so hot that they could not be cooled cheaply: the **power wall**. Manufacturers still had more and more transistors to spend (each new generation fitted roughly twice as many on a chip), so they spent them in a different way: instead of one ever-faster processor, they put **several processors, called cores, on one chip**, and they built separate chips with **thousands of small, simple cores** for work that splits into many identical pieces.

This changed what programmers have to do. A quad-core laptop running a program written as one long sequence of instructions uses one core and leaves three idle. To get the benefit, the work must be split into parts that can run **at the same time**, and the parts must be coordinated so that they do not interfere with each other. That is the subject of this lesson.

It matters for you in three ways.

- **The exam.** OCR H446 section 1.1.2 asks for "GPUs and their uses (including those not related to graphics)" and "multicore and parallel systems". Questions range from 2-mark definitions to 9-mark discussions of whether a GPU or a multicore CPU suits a given scenario. Section 2.1.5, *thinking concurrently*, comes back to the same ideas from the programming side.
- **University.** Concurrency is a core strand of every Computer Science degree. At Cambridge it appears in Part IB *Concurrent and Distributed Systems*, and the GPU's way of working underlies almost all of modern machine learning.
- **Your own code.** Python, Java and C all give you ways to run work in parallel. Knowing when it helps, and when it makes things worse, is a practical skill.

Pause and predict: a program takes 100 seconds on one core. You run it on 4 cores. Write down how long you think it will take, and one reason it might not be 25 seconds. By the end of the lesson you will be able to calculate the answer exactly.

# Sequential, concurrent and parallel processing
Start with three words that are easy to blur.

- **Sequential processing**: one instruction is carried out after another, and each finishes before the next begins. The Little Man Computer is purely sequential.
- **Concurrent processing**: several tasks are **in progress** over the same period of time, but not necessarily executing at the same instant. A single-core processor can run a web browser, a music player and a word processor concurrently by switching between them many times a second (time slicing, scheduled by the operating system). At any instant only one of them is executing.
- **Parallel processing**: several instructions or tasks are **executing at the same instant**, on separate processing hardware. This needs more than one processing unit: several cores, several processors, or many arithmetic units working in step.

A useful picture: concurrency is one chef cooking three dishes, stirring one pan, then chopping for another, then checking the oven. Parallelism is three chefs, each cooking at the same moment. Parallel processing is always concurrent, but concurrent processing need not be parallel.

**Two kinds of parallelism.** Work can be split in two different ways.

- **Data parallelism**: the **same operation** is applied to **many pieces of data** at once. Brightening every pixel of a photo, adding two arrays element by element, applying the same formula to every row of a spreadsheet. The pieces are independent, so they can all be done together.
- **Task parallelism**: **different operations** run at the same time, on the same or different data. A game might run physics on one core, sound on another and artificial intelligence on a third.

**Flynn's taxonomy.** In 1966 Michael Flynn classified computers by how many **instruction streams** and **data streams** they handle at once. It gives four categories, and the names appear in OCR's key terms.

| Category | Meaning | Example |
|---|---|---|
| SISD | Single instruction, single data | A classic single-core processor running the fetch-decode-execute cycle; the LMC |
| SIMD | Single instruction, multiple data | One instruction adds eight pairs of numbers at once; GPU cores working in step; vector instructions in modern CPUs |
| MISD | Multiple instruction, single data | Rare: several processors run different checks on the same data, as in some fault-tolerant flight computers |
| MIMD | Multiple instruction, multiple data | A multicore CPU: each core runs its own program on its own data; clusters and supercomputers |

The two you must know well are **SIMD** and **MIMD**. A multicore CPU is MIMD: each core has its own control unit and its own program counter, so it can run a completely different program from its neighbours. A GPU is built for SIMD: a single instruction is broadcast to many simple processing units, each applying it to its own piece of data.

::: viz steps | Adding two arrays of 8 numbers, A + B, first one element at a time (SISD) and then with one SIMD instruction that works on 4 elements at once. Step through and count the instructions issued. SISD needs 8 add instructions; 4-wide SIMD needs 2. Notice that the data must be independent: no element's result depends on another's.
**The task.** A = [3, 1, 4, 1, 5, 9, 2, 6] and B = [2, 7, 1, 8, 2, 8, 1, 8]. Compute C, where C[i] = A[i] + B[i] for i = 0 to 7.
--- step
**SISD, instruction 1.** One ALU adds one pair: C[0] = 3 + 2 = 5. The other seven elements wait.

| i | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| C | **5** | | | | | | | |
--- step
**SISD, after 8 instructions.** Each instruction did one addition, so eight add instructions (plus the loop overhead of incrementing and testing i each time) were needed.

| i | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| C | 5 | 8 | 5 | 9 | 7 | 17 | 3 | 14 |
--- step
**SIMD, instruction 1.** A single instruction is fetched and decoded once, then carried out by 4 arithmetic units at the same time, each on its own lane: elements 0 to 3.

| i | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| C | **5** | **8** | **5** | **9** | | | | |
--- step
**SIMD, instruction 2.** The same instruction for elements 4 to 7. Two instructions in total, a quarter of the fetching and decoding, with identical results.

| i | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| C | 5 | 8 | 5 | 9 | **7** | **17** | **3** | **14** |
:::

Notice what SIMD saves: not just additions, but **fetching and decoding**. One instruction controls many units. That is why a SIMD design can pack in far more arithmetic units per square millimetre of silicon than a design where every unit has its own control unit. Hold on to that idea; it is the whole reason GPUs exist.

# Multicore processors
A **core** is a complete processing unit: its own control unit, ALU, registers (including its own program counter), and usually its own level 1 and level 2 caches. A **multicore processor** is a single chip containing two or more cores. Each core runs its own fetch-decode-execute cycle independently, so a quad-core processor can in principle execute four instruction streams at once.

The cores share some things:

- the **level 3 cache**, on the same chip;
- the connection to **main memory** (RAM), so all cores see one shared memory;
- the chip's **power and heat budget**, which is why the clock speed of a chip often drops a little when all cores are busy.

**Who decides what runs on each core?** The **operating system**. Its scheduler (OCR 1.2.1) assigns **processes** and **threads** to cores. A **process** is a running program with its own memory space; a **thread** is a sequence of instructions within a process, sharing that process's memory with the process's other threads. Two ways a multicore processor helps:

1. **Several independent programs** run truly in parallel: your browser on one core, a virus scan on another, a music player on a third. Nothing in the programs had to change; the operating system simply has more cores to schedule. This is why even ordinary users notice that a multicore computer feels more responsive.
2. **One program split into several threads** runs faster, but only if the programmer (or the compiler, or a library) has divided the work so that threads can proceed independently. A program written as a single thread gains **nothing** from extra cores.

That second point is the single most important fact in this section, and the one examiners test most. **Doubling the cores does not double the speed of a program.** It can only help if the program has been written to use them, and only for the part of the work that can be split.

**Keeping the caches consistent.** Each core has its own L1 cache. If core 1 changes a value that core 2 also has a copy of, core 2's copy is now out of date. Multicore chips use a **cache coherence** mechanism, extra hardware that notices the write and invalidates or updates the other copies. You do not need its details for OCR, but it explains a real cost: when two cores keep writing to the same data, they spend time passing it back and forth, and the program slows down.

**Multicore against a higher clock speed.** Raising the clock speed makes **every** program faster, including single-threaded ones, but runs into the power wall: power rises steeply with clock speed. Adding cores costs roughly proportional power for proportional peak throughput, but helps only parallel work. Modern chips do both in moderation, and many have **asymmetric** cores: a few large, fast "performance" cores for single-threaded work and several small "efficiency" cores for background tasks, as in most current phone processors.

Pause and predict: a student says "my new 8-core computer runs my Python program, which uses one thread, eight times faster than my old single-core computer at the same clock speed". What is wrong with this claim, and what might the real speedup be?

# Parallel systems beyond a single chip
The same idea scales up. OCR uses **parallel system** for any arrangement in which several processors work on a problem at the same time.

- **Multiprocessor systems**: two or more separate processor chips on one motherboard, sharing main memory. Common in servers.
- **Clusters**: many ordinary computers (nodes), each with its own memory, connected by a fast network and working together. Because memory is not shared, the nodes must **send messages** to share results. Web search engines, large websites and scientific computing centres use clusters of thousands of nodes.
- **Supercomputers and high performance computing (HPC)**: the largest systems, combining tens of thousands of multicore CPUs and GPUs with very fast interconnects, used for weather forecasting, climate modelling, drug discovery, astrophysics and nuclear simulation. Their speed is measured in **FLOPS**, floating-point operations per second. The fastest machines exceed $10^{18}$ FLOPS, an "exaflop".
- **Distributed and grid computing**: volunteers' or organisations' computers, possibly across the world, each working on separate chunks of a huge problem. Projects such as Folding@home, which simulates protein folding, work this way.

Two distinctions organise all of these:

| | Shared memory | Distributed memory |
|---|---|---|
| How processors communicate | Reading and writing the same memory | Sending messages over a network |
| Examples | Multicore chip, multiprocessor server | Cluster, supercomputer between nodes, grid |
| Main difficulty | Two processors changing the same data at once (race conditions) | Communication is slow compared with computation |

A useful rule of thumb: the further apart the processors, the more expensive it is for them to talk, and so the more independent the pieces of work must be for parallelism to pay. Work that splits into pieces needing **no** communication at all, such as rendering separate frames of an animated film, is called **embarrassingly parallel**, and it scales almost perfectly.

# What limits parallel speedup
**Speedup** is the factor by which a program gets faster:

$$S = \frac{\text{time on one processor}}{\text{time on } N \text{ processors}}.$$

**Efficiency** is how well the processors are used: $E = S/N$. Perfect, or **linear**, speedup is $S = N$, with efficiency 1.

**Amdahl's law: the derivation.** Suppose a program takes time $T$ on one core, and a fraction $p$ of that work can be split perfectly among $N$ cores, while the remaining fraction $1 - p$ must run sequentially (reading the input, combining results, any step that depends on the previous one). On $N$ cores:

- the sequential part still takes $(1 - p)T$;
- the parallel part takes $pT / N$, since $N$ cores share it equally.

So the new time is $(1 - p)T + pT/N$, and the speedup is

$$S(N) = \frac{T}{(1-p)T + \dfrac{pT}{N}} = \frac{1}{(1 - p) + \dfrac{p}{N}}.$$

This is **Amdahl's law**, stated by Gene Amdahl in 1967. Now let $N$ grow without limit. The term $p/N$ tends to 0, so

$$\lim_{N \to \infty} S(N) = \frac{1}{1 - p}.$$

However many cores you add, the speedup can never exceed $1/(1-p)$. A program that is 90% parallel can never run more than 10 times faster; one that is 50% parallel, never more than twice as fast. The sequential part, however small it looks, dominates once the parallel part has been shrunk.

**The same idea numerically.** Take $p = 0.8$ and $T = 100$ seconds. The sequential part is 20 seconds and the parallel part 80 seconds.

| Cores $N$ | Sequential (s) | Parallel (s) | Total (s) | Speedup | Efficiency |
|---|---|---|---|---|---|
| 1 | 20 | 80 | 100 | 1 | 1 |
| 4 | 20 | 20 | 40 | 2.5 | 0.625 |
| 16 | 20 | 5 | 25 | 4 | 0.25 |
| $\infty$ | 20 | 0 | 20 | 5 | 0 |

Going from 4 to 16 cores, four times the hardware, takes the time only from 40 to 25 seconds. The 20 sequential seconds never shrink.

**The same idea visually.** Plot speedup against $N$. The ideal line $S = N$ rises forever; Amdahl's curve bends over and flattens towards its ceiling.

::: viz plot x=1:32 y=0:32 | Speedup against the number of cores N. The straight line is ideal speedup N; the curve that flattens is Amdahl's law with parallel fraction p; the other line is Gustafson's scaled speedup. Start with p = 0.9: read off Amdahl's speedup at N = 8 (about 4.7) and N = 32 (about 7.8), approaching the ceiling of 10. Gustafson's line, which assumes the problem grows with the machine, gives 7.3 and 28.9 at the same N. Now drag p down to 0.5 and watch Amdahl's curve collapse towards 2.
y = x
y = 1/((1-p) + p/x)
y = (1-p) + p*x
param p = 0.9 [0, 1]
:::

**Gustafson's view.** Amdahl's law assumes a **fixed problem size**: the same job, done faster. In 1988 John Gustafson pointed out that people with bigger computers usually solve **bigger problems**: a finer weather grid, a larger simulation, more pixels. If the parallel part grows with the machine while the sequential part stays about the same, then on $N$ cores a run that spends fraction $1 - p$ of its time on sequential work and $p$ on parallel work would have taken $(1 - p) + pN$ times as long on one core. This **scaled speedup**

$$S_{\text{scaled}}(N) = (1 - p) + pN$$

grows without limit. Neither law is "right": Amdahl answers "how much faster will **this** job go?", and Gustafson answers "how much **more** work can I do in the same time?". Supercomputers are justified by Gustafson's argument; your laptop's single photo filter is limited by Amdahl's.

**Overheads that the simple law ignores.** In practice the speedup is worse than Amdahl predicts, because splitting work has costs of its own:

- **Communication**: cores or nodes must share inputs and results. Across a network this can take far longer than the computation.
- **Synchronisation**: when one stage needs every core's result, all cores must wait for the slowest. Locks (next section) make threads queue.
- **Load imbalance**: if the work does not split evenly, some cores finish early and sit idle.
- **Splitting and combining**: dividing the data and merging partial results is extra sequential work.
- **Shared resources**: all cores share the memory bus and the L3 cache; if every core is waiting for memory, more cores cannot help.

With enough overhead, adding cores can make a program **slower**. This is why OCR mark schemes reward the phrase "not all problems can be parallelised" together with a reason.

# Race conditions and synchronisation
When threads share memory, a new kind of bug appears. Consider two threads, each running

```text
count = count + 1
```

on a shared variable `count` that starts at 0. You would expect `count` to end at 2. But at the machine level this single line is three steps, exactly the LMC pattern: **load** the value into a register, **add** 1, **store** it back. If the threads' steps interleave in an unlucky order, one update is lost.

::: viz steps | Two threads each increment a shared counter that starts at 0. Each increment is three machine steps: load, add, store. Step through one unlucky interleaving and watch thread B overwrite thread A's work. Of the 20 possible interleavings of the six steps, only 2 give the correct answer 2; the other 18 give 1.
**Start.** Shared memory: count = 0. Each thread has its own register, R_A and R_B.

| Step | Thread | Action | R_A | R_B | count |
|---|---|---|---|---|---|
| 0 | | | | | 0 |
--- step
**Step 1.** Thread A loads count into its register.

| Step | Thread | Action | R_A | R_B | count |
|---|---|---|---|---|---|
| 1 | A | load | **0** | | 0 |
--- step
**Step 2.** Before A can continue, the scheduler runs thread B on another core, and B also loads count. It still reads 0, because A has not stored anything yet.

| Step | Thread | Action | R_A | R_B | count |
|---|---|---|---|---|---|
| 2 | B | load | 0 | **0** | 0 |
--- step
**Steps 3 and 4.** Both threads add 1 to their own registers.

| Step | Thread | Action | R_A | R_B | count |
|---|---|---|---|---|---|
| 3 | A | add | **1** | 0 | 0 |
| 4 | B | add | 1 | **1** | 0 |
--- step
**Steps 5 and 6.** A stores 1. Then B stores 1, overwriting it. Two increments happened, but count is 1. A **lost update**.

| Step | Thread | Action | R_A | R_B | count |
|---|---|---|---|---|---|
| 5 | A | store | 1 | 1 | **1** |
| 6 | B | store | 1 | 1 | **1** |
:::

This is a **race condition**: the result depends on the timing of the threads, which the programmer does not control. Race conditions are notoriously hard to find, because the program usually works: the bad interleaving might happen once in a million runs, and never while you are testing.

**Counting the interleavings.** Each thread's three steps must stay in their own order, but the two sequences can be merged in any way. Choosing which 3 of the 6 time slots belong to thread A gives $\binom{6}{3} = 20$ interleavings. Only the two where one thread finishes all three steps before the other starts (AAABBB or BBBAAA) give 2. The other 18 give 1. (A short program that tries all 20 confirms this.)

**The fix: mutual exclusion.** The three steps form a **critical section**: code that must not be interleaved with another thread's run of the same code. A **lock** (also called a **mutex**, for mutual exclusion) guards it:

```text
acquire(lock)
count = count + 1
release(lock)
```

Only one thread can hold the lock at a time; any other thread that tries to acquire it waits. The increment becomes effectively **atomic** (indivisible). The cost is that waiting threads do no work, so heavy use of locks turns parallel code back into sequential code, which is exactly the sequential fraction in Amdahl's law.

Locks bring their own danger. If thread A holds lock 1 and waits for lock 2, while thread B holds lock 2 and waits for lock 1, both wait forever: **deadlock**. You will meet deadlock again with operating systems and in Part IB concurrency courses.

The cleanest parallel programs avoid sharing altogether: each core works on **its own** part of the data and writes to **its own** result, and the results are combined once at the end. That is the pattern of the algorithms later in this lesson, and it is the GPU's pattern too.

# The graphics processing unit
A **graphics processing unit (GPU)** is a processor designed to carry out the same operation on very large amounts of data in parallel. It was first built to draw images, and that origin explains its design.

**Why graphics is parallel.** A full HD screen has $1920 \times 1080 = 2{,}073{,}600$ pixels. At 60 frames per second, that is $124{,}416{,}000$ pixels to compute every second. A 4K screen has $3840 \times 2160 = 8{,}294{,}400$ pixels, four times as many. For each pixel the processor must work out its colour from lighting, textures and the surfaces in the scene, often hundreds of arithmetic operations. At 100 operations per pixel, full HD at 60 frames per second needs about $1.24 \times 10^{10}$ operations per second. Crucially, **each pixel's colour can be computed independently of its neighbours**, using the same program (a **shader**) with different data. The same is true of the vertices (corner points) of the millions of triangles that make up a 3D scene: each one is moved, rotated and projected onto the screen by multiplying it by the same transformation matrices. This is data parallelism on a vast scale.

**How a GPU is built for this.** Compare the two kinds of chip.

| | CPU | GPU |
|---|---|---|
| Number of cores | A few (typically 4 to 24 in a desktop) | Thousands of simple cores, grouped into blocks |
| Each core | Large, complex, very fast at one thread: deep pipelines, branch prediction, out-of-order execution | Small and simple: little control logic, executes what it is told |
| Control | Each core has its own control unit (MIMD) | One control unit drives a group of cores in lockstep (SIMD) |
| Cache | Large caches to keep one thread fed with low latency | Smaller caches; hides memory delay by switching between many waiting threads |
| Memory | Shares system RAM | Has its own high-bandwidth memory (VRAM) |
| Designed for | **Latency**: finishing one task as soon as possible | **Throughput**: finishing as many tasks per second as possible |
| Good at | Varied, branching, sequential tasks; running the operating system | Large, regular, independent calculations on arrays of data |

::: viz svg | How the silicon is spent. A CPU (left) devotes much of its area to control logic and cache, so that a few cores each run one thread very quickly. A GPU (right) fills most of its area with simple arithmetic units, with one small control unit and cache shared by each row. Count the arithmetic units: 4 large ones against 64 small ones in this sketch.
<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif" font-size="13">
<text x="150" y="22" fill="currentColor" text-anchor="middle" font-weight="700">CPU: few powerful cores</text>
<rect x="10" y="32" width="280" height="230" rx="10" fill="none" stroke="currentColor" stroke-width="2"/>
<rect x="22" y="44" width="125" height="58" rx="6" fill="none" stroke="currentColor"/><text x="84" y="78" fill="currentColor" text-anchor="middle" font-size="12">Control</text>
<rect x="153" y="44" width="125" height="58" rx="6" fill="none" stroke="currentColor"/><text x="215" y="78" fill="currentColor" text-anchor="middle" font-size="12">Control</text>
<rect x="22" y="108" width="60" height="40" rx="5" fill="currentColor" fill-opacity="0.25" stroke="currentColor"/><text x="52" y="133" fill="currentColor" text-anchor="middle" font-size="12">ALU</text>
<rect x="87" y="108" width="60" height="40" rx="5" fill="currentColor" fill-opacity="0.25" stroke="currentColor"/><text x="117" y="133" fill="currentColor" text-anchor="middle" font-size="12">ALU</text>
<rect x="153" y="108" width="60" height="40" rx="5" fill="currentColor" fill-opacity="0.25" stroke="currentColor"/><text x="183" y="133" fill="currentColor" text-anchor="middle" font-size="12">ALU</text>
<rect x="218" y="108" width="60" height="40" rx="5" fill="currentColor" fill-opacity="0.25" stroke="currentColor"/><text x="248" y="133" fill="currentColor" text-anchor="middle" font-size="12">ALU</text>
<rect x="22" y="156" width="256" height="94" rx="6" fill="none" stroke="currentColor" stroke-dasharray="6 4"/><text x="150" y="208" fill="currentColor" text-anchor="middle">Large cache</text>
<text x="480" y="22" fill="currentColor" text-anchor="middle" font-weight="700">GPU: many simple cores</text>
<rect x="330" y="32" width="300" height="230" rx="10" fill="none" stroke="currentColor" stroke-width="2"/>
<g fill="currentColor" fill-opacity="0.25" stroke="currentColor">
<rect x="380" y="44" width="26" height="22"/><rect x="410" y="44" width="26" height="22"/><rect x="440" y="44" width="26" height="22"/><rect x="470" y="44" width="26" height="22"/><rect x="500" y="44" width="26" height="22"/><rect x="530" y="44" width="26" height="22"/><rect x="560" y="44" width="26" height="22"/><rect x="590" y="44" width="26" height="22"/>
<rect x="380" y="70" width="26" height="22"/><rect x="410" y="70" width="26" height="22"/><rect x="440" y="70" width="26" height="22"/><rect x="470" y="70" width="26" height="22"/><rect x="500" y="70" width="26" height="22"/><rect x="530" y="70" width="26" height="22"/><rect x="560" y="70" width="26" height="22"/><rect x="590" y="70" width="26" height="22"/>
<rect x="380" y="100" width="26" height="22"/><rect x="410" y="100" width="26" height="22"/><rect x="440" y="100" width="26" height="22"/><rect x="470" y="100" width="26" height="22"/><rect x="500" y="100" width="26" height="22"/><rect x="530" y="100" width="26" height="22"/><rect x="560" y="100" width="26" height="22"/><rect x="590" y="100" width="26" height="22"/>
<rect x="380" y="126" width="26" height="22"/><rect x="410" y="126" width="26" height="22"/><rect x="440" y="126" width="26" height="22"/><rect x="470" y="126" width="26" height="22"/><rect x="500" y="126" width="26" height="22"/><rect x="530" y="126" width="26" height="22"/><rect x="560" y="126" width="26" height="22"/><rect x="590" y="126" width="26" height="22"/>
<rect x="380" y="156" width="26" height="22"/><rect x="410" y="156" width="26" height="22"/><rect x="440" y="156" width="26" height="22"/><rect x="470" y="156" width="26" height="22"/><rect x="500" y="156" width="26" height="22"/><rect x="530" y="156" width="26" height="22"/><rect x="560" y="156" width="26" height="22"/><rect x="590" y="156" width="26" height="22"/>
<rect x="380" y="182" width="26" height="22"/><rect x="410" y="182" width="26" height="22"/><rect x="440" y="182" width="26" height="22"/><rect x="470" y="182" width="26" height="22"/><rect x="500" y="182" width="26" height="22"/><rect x="530" y="182" width="26" height="22"/><rect x="560" y="182" width="26" height="22"/><rect x="590" y="182" width="26" height="22"/>
<rect x="380" y="212" width="26" height="22"/><rect x="410" y="212" width="26" height="22"/><rect x="440" y="212" width="26" height="22"/><rect x="470" y="212" width="26" height="22"/><rect x="500" y="212" width="26" height="22"/><rect x="530" y="212" width="26" height="22"/><rect x="560" y="212" width="26" height="22"/><rect x="590" y="212" width="26" height="22"/>
<rect x="380" y="238" width="26" height="18"/><rect x="410" y="238" width="26" height="18"/><rect x="440" y="238" width="26" height="18"/><rect x="470" y="238" width="26" height="18"/><rect x="500" y="238" width="26" height="18"/><rect x="530" y="238" width="26" height="18"/><rect x="560" y="238" width="26" height="18"/><rect x="590" y="238" width="26" height="18"/>
</g>
<rect x="340" y="44" width="34" height="48" rx="3" fill="none" stroke="currentColor"/><text x="357" y="72" fill="currentColor" text-anchor="middle" font-size="9">Ctrl</text>
<rect x="340" y="100" width="34" height="48" rx="3" fill="none" stroke="currentColor"/><text x="357" y="128" fill="currentColor" text-anchor="middle" font-size="9">Ctrl</text>
<rect x="340" y="156" width="34" height="48" rx="3" fill="none" stroke="currentColor"/><text x="357" y="184" fill="currentColor" text-anchor="middle" font-size="9">Ctrl</text>
<rect x="340" y="212" width="34" height="44" rx="3" fill="none" stroke="currentColor"/><text x="357" y="238" fill="currentColor" text-anchor="middle" font-size="9">Ctrl</text>
<text x="150" y="285" fill="currentColor" text-anchor="middle" font-size="12">optimised for latency</text>
<text x="480" y="285" fill="currentColor" text-anchor="middle" font-size="12">optimised for throughput</text>
</svg>
:::

**Lockstep and branches.** In the SIMD style, a group of cores (NVIDIA calls a group of 32 threads that execute together a **warp**) runs the same instruction at the same time. What happens with an `if` statement, when some pixels take one branch and some take the other? The group must run **both** branches one after the other, with the cores that did not take a branch switched off while the other branch runs. This is called **divergence**, and it wastes work. GPUs therefore suit code with few data-dependent branches, which is one reason they are poor at general-purpose tasks.

**Latency against throughput, explained a second way.** Think of a sports car and a bus. The sports car (a CPU core) takes one passenger from A to B very quickly. The bus (a GPU) is slower to make the trip but carries sixty people. If you need one person delivered urgently, use the car. If you need to move a stadium crowd, the bus wins by a huge margin. A GPU often takes **longer** than a CPU core to finish any single small calculation, but finishes vastly more of them per second.

**Where the GPU sits.** A GPU is a **co-processor**: the CPU runs the operating system and the main program, and hands suitable work to the GPU. A **dedicated** (discrete) GPU is a separate card with its own memory, connected by a bus such as PCI Express; data must be **copied** to it before processing and back afterwards. An **integrated** GPU shares the CPU's chip and its main memory, which avoids the copy but has less power. Phones and many laptops use integrated GPUs.

Pause and predict: a GPU can do fifty times as many calculations per second as the CPU, but the data has to be copied across a bus first. For what kind of job might the CPU still finish first?

# GPUs beyond graphics
In the mid-2000s programmers noticed that anything that looks like "the same arithmetic on a huge array" could run on a GPU, even if it had nothing to do with pictures. At first they disguised their data as images to trick the graphics hardware. Then manufacturers released general-purpose programming platforms, most famously NVIDIA's **CUDA** (2007), followed by the open standard **OpenCL**. Using a GPU for non-graphical work is called **general-purpose computing on GPUs (GPGPU)**. The specification asks specifically for these uses, so learn several, each with the reason it suits a GPU.

| Use | Why it suits a GPU |
|---|---|
| **Machine learning**, especially training neural networks | Training is dominated by **matrix multiplication**: millions of independent multiply-and-add operations. A breakthrough image-recognition network in 2012 (AlexNet) was trained on two gaming GPUs; modern AI models are trained on thousands of GPUs. |
| **Scientific modelling and simulation**: weather, climate, fluid flow, molecular dynamics, astrophysics | The same physical equations are applied to every cell of a grid or every particle at each time step. |
| **Image and video processing**: filters, video encoding, medical imaging (CT and MRI reconstruction) | Every pixel or block of pixels is processed with the same operation. |
| **Financial modelling** | Monte Carlo methods run the same simulation of a market thousands or millions of times with different random inputs. |
| **Cryptocurrency mining** | Repeatedly computing a hash function with different inputs until one meets a target. Each attempt is independent. |
| **Password cracking and cryptanalysis** | Trying vast numbers of candidate passwords against a stored hash, each independently. This is why password storage uses deliberately slow hash functions, and why long passwords matter. |
| **Genomics and bioinformatics** | Comparing a DNA sequence against millions of others, each comparison independent. |
| **Big data and databases** | Filtering, sorting and aggregating very large tables in parallel. |

The common pattern, which is what an examiner wants to see: the task involves **a very large amount of data**, the **same operation** is applied to each item, and the items can be processed **independently**. If you can say those three things about a scenario, a GPU is a sensible choice.

**When a GPU is the wrong tool.** The opposite conditions make a GPU slow or useless:

- the task is **sequential**: each step needs the result of the previous one (for example, many parts of compiling a program, or following a linked list);
- the code has **many branches** that differ from item to item, causing divergence;
- the data set is **small**, so the time spent copying data to and from the GPU and starting the job outweighs the time saved;
- the task needs **frequent communication** between items.

**The copying cost, worked numerically.** Suppose a CPU processes 200 million elements a second ($5 \times 10^{-9}$ s each). A GPU processes 50 billion a second ($2 \times 10^{-11}$ s each), 250 times faster, but each element (8 bytes) must cross a 16 GB/s bus in both directions, which costs $16 / (16 \times 10^9) = 10^{-9}$ s per element, and launching the job costs a fixed 20 µs. Per element, the GPU route costs $10^{-9} + 2 \times 10^{-11} = 1.02 \times 10^{-9}$ s, about 4.9 times cheaper than the CPU's $5 \times 10^{-9}$ s, not 250 times: the bus, not the arithmetic, is now the bottleneck. And the fixed 20 µs means the GPU wins only once

$$5 \times 10^{-9}\, n > 20 \times 10^{-6} + 1.02 \times 10^{-9}\, n \quad\Longleftrightarrow\quad n > \frac{20 \times 10^{-6}}{3.98 \times 10^{-9}} \approx 5025.$$

::: viz plot x=0:20 y=0:100 | Time in microseconds against the number of elements, in thousands, for the CPU (the steeper line, c microseconds per thousand elements) and the GPU (a fixed launch overhead L plus 1.02 microseconds per thousand for copying and computing). With c = 5 and L = 20 the lines cross at about 5 thousand elements: below that, the CPU finishes first. Drag L up to 60 and watch the crossing move right to about 15 thousand; drag c down to 2 (a faster CPU) and see how much larger the job must be before offloading pays.
y = c*x
y = L + 1.02*x
param c = 5 [1, 10]
param L = 20 [0, 100]
:::

This is why real systems keep data on the GPU across many operations rather than copying it back and forth, and why integrated GPUs and newer designs with shared memory are attractive.

# Writing parallel algorithms
OCR does not have special pseudocode for parallelism, but questions sometimes ask you to describe how an algorithm could be split between processors. The standard pattern is **divide, compute independently, combine**.

**Pattern 1: split the data, then combine (a parallel sum).** To add up $n$ numbers on $c$ cores, give each core a contiguous block of $n/c$ numbers. Each core sums its own block into its **own** variable (no sharing, so no race condition). Then the partial sums are combined.

```text
// runs on core k, for k = 0 to cores - 1, all at the same time
function partialSum(data, k, cores)
    size = data.length DIV cores
    total = 0
    for i = k * size to (k + 1) * size - 1
        total = total + data[i]
    next i
    return total
endfunction

// runs once, after every core has finished
function combine(partials, cores)
    sum = 0
    for k = 0 to cores - 1
        sum = sum + partials[k]
    next k
    return sum
endfunction
```

With the numbers 1 to 100 and 4 cores, the blocks are 1 to 25, 26 to 50, 51 to 75 and 76 to 100, with partial sums 325, 950, 1575 and 2200, combined to 5050, matching $\tfrac{100 \times 101}{2}$. (This assumes $n$ divides exactly by the number of cores; otherwise the last core takes the remainder.) Notice the Amdahl structure: the partial sums are parallel, and `combine` is sequential. Notice also that the parallel part is **embarrassingly parallel**: the blocks never interact.

Here is the same algorithm in Python, with the four "cores" simulated by an ordinary loop so you can run it anywhere:

```python
def partial_sum(data, k, cores):
    size = len(data) // cores
    return sum(data[k * size:(k + 1) * size])

def combine(partials):
    return sum(partials)

data = list(range(1, 101))
partials = [partial_sum(data, k, 4) for k in range(4)]
print(partials, combine(partials))   # [325, 950, 1575, 2200] 5050
```

In real Python you would hand `partial_sum` to a pool of worker processes (the `multiprocessing` module) so that the four calls genuinely run on four cores.

**Pattern 2: a reduction tree.** If there are many cores, the sequential `combine` becomes the bottleneck. Instead, combine in pairs: core 0 adds core 1's partial sum to its own, core 2 adds core 3's, and so on; then repeat with half as many. With $c$ partial sums this takes $\log_2 c$ rounds instead of $c - 1$ additions. Summing 8 numbers on 8 cores, for instance, takes 3 rounds: 8 numbers become 4, then 2, then 1. This is how GPUs add up large arrays.

**Pattern 3: map, then reduce.** The general shape of patterns 1 and 2 is: **map** an independent operation over every item (in parallel), then **reduce** the results to one answer (with a tree). This is the idea behind Google's MapReduce system for clusters, and behind most GPU programs. You will meet `map` and `reduce` (`fold`) again as higher-order functions in functional programming (OCR 1.2.4), where the absence of shared changing state is exactly what makes them easy to parallelise.

**What can be split, and what cannot.** Ask of each step: "does it need the result of another step that has not finished?" If not, it can run in parallel. Brightening each pixel: independent. Computing each term of the Fibonacci sequence: each needs the previous two, so the obvious method is sequential. Searching an unsorted list for a value: each core can search its own block, independent. Binary search: each step depends on the last comparison, so it is essentially sequential.

# How OCR examines this
Questions on 1.1.2 (b) and (c) appear on Paper 1 (Computer Systems). The common types:

**Type 1: define or describe (1 to 3 marks).** "What is meant by a multicore processor?" "State what is meant by parallel processing." Give the precise definition: "more than one core on a single chip, each able to execute instructions independently"; "two or more processors or cores executing instructions at the same time".

**Type 2: GPU uses (2 to 4 marks).** "Give two uses of a GPU other than graphics, explaining why a GPU is suitable." Name the use **and** link it to the GPU's design: "training machine learning models, because this involves large numbers of independent matrix calculations that can be carried out in parallel across the GPU's many cores".

**Type 3: why more cores does not mean proportionally faster (2 to 4 marks).** Reasons: software must be written to use multiple cores; some tasks are sequential and cannot be split; overheads of communication and synchronisation between cores; cores share resources such as memory and cache. Amdahl's law is not named in the specification, but using it correctly shows understanding.

**Type 4: compare CPU and GPU (4 to 6 marks).** Number and complexity of cores; SIMD against MIMD; throughput against latency; general-purpose against specialised; the copying cost.

**Type 5: extended scenario (6 to 12 marks).** "A research team wants to model ... Discuss whether they should use a multicore CPU, a GPU, or a cluster." These are levels-marked: the top band needs knowledge, application to **this** scenario and a justified conclusion. Structure: identify what the task involves (data size, independence, branching), match it to each option's strengths and weaknesses, then conclude.

**Type 6: thinking concurrently (from 2.1.5, often combined).** Identify which parts of a described algorithm could run in parallel, or explain a benefit and a drawback of concurrent processing.

The words that earn marks: "simultaneously", "independent", "same instruction on multiple data (SIMD)", "many simple cores", "throughput", "not all tasks can be parallelised", "overhead of coordinating cores", "software must be written to take advantage".

# Worked examples
::: example d1 | SIMD or MIMD, and does it suit a GPU?
For each task, state whether it is best described as SIMD or MIMD, and whether a GPU would be a good choice. (a) Applying a blur filter to every pixel of a 24-megapixel photograph. (b) Running a web browser, an email client and an antivirus scan at the same time. (c) Training a neural network. (d) Parsing and compiling a program's source code.
--- solution
(a) **SIMD**: the same blur calculation is applied to every pixel, independently. **Good GPU task**: 24 million independent items.

(b) **MIMD**: three different programs, each with its own instructions and data. **Not a GPU task**: this is what a multicore CPU and the operating system's scheduler are for.

(c) **SIMD** in its inner workings: training is dominated by matrix multiplication, the same multiply-and-add on huge arrays. **Good GPU task**, and in practice the main use of GPUs today.

(d) Largely **sequential**: parsing reads the source in order, and each step depends on what came before, with many branches. **Poor GPU task**. (Separate files can be compiled in parallel on a multicore CPU, which is MIMD.)
:::

::: example d2 | Amdahl's law for a photo editor
A photo-editing program spends 80% of its running time on a filter that can be split perfectly between cores, and 20% on loading and saving the file, which cannot. On one core an edit takes 10 seconds. (a) How long does it take on 4 cores, and what is the speedup? (b) On 16 cores? (c) What is the greatest speedup possible, and why?
--- solution
(a) Sequential part: $0.2 \times 10 = 2$ s. Parallel part: $0.8 \times 10 = 8$ s, shared between 4 cores: $8/4 = 2$ s. Total **4 s**. Speedup $10/4 = $ **2.5**, which matches $1/(0.2 + 0.8/4) = 1/0.4 = 2.5$.

(b) Parallel part $8/16 = 0.5$ s, total $2.5$ s, speedup $10/2.5 = $ **4**. Four times the hardware has improved the speedup by a factor of only $4/2.5 = 1.6$, and the efficiency has fallen from $2.5/4 = 0.625$ to $4/16 = 0.25$.

(c) As the number of cores grows, the parallel part tends to 0 s, but the 2 s of loading and saving remains, so the time can never fall below 2 s. Maximum speedup $= 10/2 = 1/(1 - 0.8) = $ **5**. To do better, the developers must reduce the sequential part, for example by overlapping loading with filtering.
:::

::: example d2 | How much work does a frame need?
A game runs at 3840 × 2160 resolution and 60 frames per second, and the shader for each pixel performs 100 arithmetic operations. (a) How many arithmetic operations per second does this need? (b) A CPU has 8 cores, each managing $4 \times 10^9$ simple operations per second at best. Could it keep up? (c) Explain why a GPU can.
--- solution
(a) Pixels per frame: $3840 \times 2160 = 8{,}294{,}400$. Per second: $8{,}294{,}400 \times 60 = 497{,}664{,}000$. Operations: $497{,}664{,}000 \times 100 \approx$ **$4.98 \times 10^{10}$** per second.

(b) The CPU's best case is $8 \times 4 \times 10^9 = 3.2 \times 10^{10}$ operations per second, less than required, even before the CPU spends any time on the game's logic, physics and operating system. **No.**

(c) Each pixel's calculation is independent and uses the same shader program, so it is perfect SIMD work. A GPU has thousands of simple cores that run the shader on thousands of pixels at once, giving a throughput far above the CPU's, even though each GPU core is individually slower.
:::

::: example d3 | Is it worth sending the job to the GPU?
A CPU processes data at $5 \times 10^{-9}$ seconds per element. A GPU computes at $2 \times 10^{-11}$ seconds per element, but each element must be copied to the GPU and back, costing $10^{-9}$ seconds per element in total, and each job has a fixed start-up cost of 20 µs. (a) For a job of $10^6$ elements, which is faster and by what factor? (b) Find the smallest job size for which the GPU is faster. (c) Explain why the speedup in (a) is so much less than the ratio of the computation speeds.
--- solution
(a) CPU: $10^6 \times 5 \times 10^{-9} = 5 \times 10^{-3}$ s $= 5$ ms. GPU: $20 \times 10^{-6} + 10^6 \times (10^{-9} + 2 \times 10^{-11}) = 20 \times 10^{-6} + 1.02 \times 10^{-3} = 1.04 \times 10^{-3}$ s $= 1.04$ ms. The **GPU** is faster by a factor of $5 / 1.04 \approx$ **4.8**.

(b) The GPU is faster when $5 \times 10^{-9}\, n > 20 \times 10^{-6} + 1.02 \times 10^{-9}\, n$, that is $3.98 \times 10^{-9}\, n > 2 \times 10^{-5}$, so $n > 5025.1$. The smallest job is **5026 elements**. (Check: at $n = 1000$ the CPU takes 5 µs and the GPU 21.02 µs; at $n = 10{,}000$ the CPU takes 50 µs and the GPU 30.2 µs.)

(c) The computation alone is $5 \times 10^{-9} / 2 \times 10^{-11} = 250$ times faster on the GPU, but the copying costs 50 times as much as the computation per element. The transfer across the bus, not the arithmetic, dominates. This is an Amdahl-style effect: the part that is not accelerated (the copying) limits the overall gain. Keeping data on the GPU between operations, so it is copied only once, is how real programs avoid this.
:::

::: example d3 | Choosing a system for a research group
A university team simulates the spread of a pollutant across a city. The city is divided into a grid of 50 million cells, and at each time step every cell's concentration is updated from its own value and its four neighbours' values using the same formula. Between steps, the program writes a summary to a file and checks whether the simulation has converged. Evaluate whether a high-end multicore CPU or a GPU is more suitable.
--- solution
**What the task involves.** A very large data set (50 million cells); the same formula applied to every cell (SIMD); each cell's update in a time step depends only on the previous step's values, so all cells in one step can be computed **independently and simultaneously**. Little branching. The summary, the file write and the convergence check are sequential and happen once per step.

**GPU.** Thousands of simple cores can update thousands of cells at once, giving far greater throughput than a CPU; this is exactly the data-parallel pattern GPUs are designed for. The grid can be kept in the GPU's memory for the whole run, so the cost of copying across the bus is paid once at the start, plus a small summary each step. The convergence check is a reduction (for example the largest change), which GPUs can do with a reduction tree.

**Multicore CPU.** Its cores are individually faster and better at the sequential and branching parts (file writes, control of the run), but with perhaps 16 cores it can update only 16 cells at a time, so the main computation would be far slower.

**Conclusion.** Use the **GPU** for the cell updates, with the **CPU** controlling the run and doing the file output: the GPU acts as a co-processor. By Amdahl's law, the sequential per-step work must be kept small (write summaries only occasionally), or it will limit the overall speedup. If the grid were too large for one GPU's memory, a cluster of GPU nodes would be needed, with the cost of exchanging boundary cells between nodes each step.
:::

::: stretch | How many processors should a reduction use?
You must add $n = 1024$ numbers using $p$ processors, where $p$ is a power of 2 and $p \le n$. Each processor first adds its own block of $n/p$ numbers sequentially, which takes $n/p - 1$ addition steps. The $p$ partial sums are then combined with a reduction tree in $\log_2 p$ steps, each step one addition done in parallel by the processors still active. (a) Show that the total time is $T(p) = \frac{n}{p} - 1 + \log_2 p$ steps and compute $T(1)$, $T(32)$, $T(512)$ and $T(1024)$. (b) Find the smallest $p$ that minimises $T$, and the speedup and efficiency there. (c) Treating $p$ as a continuous variable, show that the minimum of $\frac{n}{p} + \log_2 p$ is at $p = n \ln 2$, and explain what this says about using as many processors as there are items.
--- solution
(a) The block phase takes $n/p - 1$ steps (adding $n/p$ numbers takes one fewer addition than there are numbers), and the tree halves the number of partial sums each step, from $p$ to 1, taking $\log_2 p$ steps. So $T(p) = n/p - 1 + \log_2 p$.

- $T(1) = 1024 - 1 + 0 = 1023$ (the sequential algorithm).
- $T(32) = 32 - 1 + 5 = 36$.
- $T(512) = 2 - 1 + 9 = 10$.
- $T(1024) = 1 - 1 + 10 = 10$.

(b) Computing all powers of 2: $T = 1023, 512, 257, 130, 67, 36, 21, 14, 11, 10, 10$ for $p = 1, 2, 4, \ldots, 1024$. The minimum is 10, first reached at **$p = 512$**. Speedup $= 1023/10 = 102.3$; efficiency $= 102.3/512 \approx 0.20$. Doubling to 1024 processors gains nothing at all, because the block phase saves one step and the tree adds one.

(c) Let $f(p) = n/p + \log_2 p = n/p + \ln p / \ln 2$. Then $f'(p) = -n/p^2 + 1/(p \ln 2)$. Setting $f'(p) = 0$ gives $1/(p \ln 2) = n/p^2$, so $p = n \ln 2$. Since $f''(p) = 2n/p^3 - 1/(p^2 \ln 2)$, which at $p = n \ln 2$ equals $\frac{1}{p^2}\left(\frac{2n}{n \ln 2} - \frac{1}{\ln 2}\right) = \frac{1}{p^2 \ln 2} > 0$, this is a minimum. For $n = 1024$, $p = 1024 \ln 2 \approx 710$, between 512 and 1024, consistent with (b).

**Interpretation.** Beyond about $0.7n$ processors, adding more cannot help, because the combining phase, which is inherently sequential in depth, takes over. Even at the best $p$, four in five processors are idle on average. The general lesson is the same as Amdahl's: the structure of the algorithm, not the amount of hardware, sets the limit. Parallel algorithm design (a Part II and graduate topic) is largely about reducing the **depth** of this dependency chain.
:::

# Common mistakes
- Saying that doubling the number of cores doubles the speed. It does so only for perfectly parallel work written to use the cores, and never for the sequential part.
- Confusing **concurrent** with **parallel**. A single core can run tasks concurrently by switching between them; parallel means at the same instant on separate hardware.
- Describing a GPU as "a faster CPU". It is a different design: many simple cores optimised for throughput on data-parallel work, and individually slower and less flexible than CPU cores.
- Giving a non-graphics use of a GPU without saying **why** it suits a GPU (large data, same operation, independent items).
- Saying a GPU is good for any big task. Sequential and heavily branching tasks, and small data sets where copying dominates, run better on a CPU.
- Thinking a single-threaded program speeds up on a multicore processor. It runs on one core; the others can only run other programs.
- Writing a parallel algorithm in which every core updates the same shared variable without a lock: a race condition.
- Mixing up SIMD (one instruction stream, many data items: GPUs) and MIMD (several independent instruction streams: multicore CPUs, clusters).
- In Amdahl calculations, dividing the whole time by $N$ instead of only the parallel part.

# Exam technique
- For "describe" questions, give a definition **and** a consequence: "a multicore processor has two or more independent cores on one chip, so it can execute several instruction streams simultaneously, provided the software is written to use them".
- For GPU-use questions, use the three-part justification: large volume of data, same operation on each item, items independent so they can be processed simultaneously by many cores.
- For "why not proportionally faster", give at least two distinct reasons, each with its explanation. "Some parts are sequential" and "coordination overhead between cores" are different points; "software not written for it" is a third.
- In extended scenarios, analyse the task first (size, independence, branching, communication), then evaluate each option against those features, then conclude with a choice and a reason. A conclusion that combines CPU and GPU (co-processor) is often the strongest answer.
- When you use Amdahl's law, show the sequential and parallel times separately before combining them; method marks are awarded for the split.
- Use the key terms from the specification: SIMD, parallelisation, high performance computing, multicore, parallel processing.

# Board notes
- OCR H446 Component 01, section 1.1.2 Types of processor: (b) GPUs and their uses (including those not related to graphics); (c) multicore and parallel systems. Section 1.1.2 (a), CISC and RISC, is a separate lesson. Section 2.1.5 (thinking concurrently) in Component 02 covers determining which parts of a problem can be tackled at the same time and the benefits and trade-offs of concurrent processing; this lesson's algorithms section prepares you for it.
- The standard key terms for 1.1.2 include GPU, high performance computing (HPC), parallelisation, multicore, parallel processing and SIMD.
- AQA 7517 treats multiple cores mainly as one of the factors affecting processor performance (section 4.7.3) and has no separate specification point on GPU uses; OCR's explicit requirement to know non-graphical GPU uses is distinctive.
- Amdahl's and Gustafson's laws and Flynn's taxonomy go beyond the minimum OCR requirement but are standard in first-year university courses, and using them precisely strengthens extended answers.
- Cambridge Part IA *Introduction to Computer Architecture* and Part IB *Concurrent and Distributed Systems* develop these ideas: hardware parallelism in the first, locks, deadlock and distributed coordination in the second.

# Connections
- *Processor performance factors*: the power wall that made multicore necessary, and the first look at Amdahl's law.
- *Pipelining*: parallelism within one core, overlapping the stages of successive instructions.
- *CISC versus RISC*: small, simple RISC cores take little silicon, so many fit on a chip; GPU cores take this to the extreme.
- *Von Neumann, Harvard and contemporary architectures*: all cores share one memory, so the Von Neumann bottleneck is shared too.
- Operating systems and scheduling (OCR 1.2.1): how the OS assigns processes and threads to cores.
- Thinking concurrently (OCR 2.1.5) and functional programming (OCR 1.2.4): map and reduce, and why the absence of shared state makes parallelism safe.
- Matrices (Further Mathematics): the transformations a GPU applies to every vertex, and the matrix products at the heart of machine learning.

# Summary
- Sequential: one instruction after another. Concurrent: several tasks in progress, possibly by switching. Parallel: several instructions executing at the same instant on separate hardware.
- Flynn's taxonomy: SISD, SIMD, MISD, MIMD. GPUs are built for SIMD; multicore CPUs and clusters are MIMD.
- A multicore processor has several independent cores on one chip sharing the L3 cache and main memory. Only software written for several threads, or several separate programs, benefits.
- Parallel systems range from multiprocessor servers (shared memory) to clusters and supercomputers (distributed memory, message passing).
- Amdahl's law: $S = 1/((1-p) + p/N)$, with ceiling $1/(1-p)$. Gustafson: scaled speedup $(1-p) + pN$ when the problem grows. Communication, synchronisation, load imbalance and shared resources reduce speedup further.
- Race conditions occur when threads interleave updates to shared data; locks make critical sections mutually exclusive, at the cost of waiting, and can cause deadlock.
- A GPU has thousands of simple cores optimised for throughput on data-parallel work, its own high-bandwidth memory, and acts as a co-processor to the CPU.
- Non-graphics GPU uses: machine learning, scientific simulation, image and video processing, financial modelling, cryptocurrency mining, password cracking, genomics. The common thread: large data, same operation, independent items.
- GPUs are poor at sequential, branching or small tasks, where copying data and start-up overheads dominate.

# Sources
- OCR, A-level Computer Science specification H446, Component 01 section 1.1.2 (b) and (c), and Component 02 section 2.1.5 (thinking concurrently); key terms for 1.1.2 as collected in the withcode.uk OCR A-level keyword lists.
- Craig 'n' Dave, OCR A-level (H446) SLR2 videos "1.1 GPUs and their uses" and "1.1 Multicore and parallel systems", and the free H446 cheat sheets.
- Isaac Computer Science (now Ada Computer Science), topic pages on types of processor and on parallel processing.
- R. and A. Arpaci-Dusseau, *Operating Systems: Three Easy Pieces*, chapters 26 (Concurrency: an introduction) and 28 (Locks), for race conditions, critical sections and mutual exclusion.
- G. Amdahl, "Validity of the single processor approach to achieving large scale computing capabilities" (1967), and J. Gustafson, "Reevaluating Amdahl's law", *Communications of the ACM* (1988).
- M. Flynn, "Very high-speed computing systems", *Proceedings of the IEEE* (1966), for the taxonomy.
- NVIDIA, *CUDA C++ Programming Guide*, introduction and programming model chapters, for the SIMT model, warps and divergence.
- All numerical results in this lesson (Amdahl and Gustafson values, pixel counts, the GPU break-even point, the 20 interleavings and the reduction times) were checked by running Python.

# Retrieval
Q: What is the difference between concurrent and parallel processing?
A: Concurrent: several tasks in progress over the same period, possibly by switching on one core. Parallel: executing at the same instant on separate processing hardware.
Q: What do SIMD and MIMD stand for, and which describes a GPU?
A: Single instruction, multiple data; multiple instruction, multiple data. A GPU is built for SIMD; a multicore CPU is MIMD.
Q: State Amdahl's law.
A: Speedup S = 1 / ((1 − p) + p/N), where p is the parallel fraction and N the number of processors; the limit is 1/(1 − p).
Q: A program is 75% parallel. What is its maximum possible speedup?
A: 1/(1 − 0.75) = 4.
Q: Why might a single-threaded program not run faster on a quad-core processor?
A: It can only run on one core at a time; the other cores can run other programs but cannot share its work.
Q: What is a race condition?
A: A bug where the result depends on the timing of threads that access shared data, such as two interleaved increments losing an update.
Q: How does a lock (mutex) prevent a race condition?
A: Only one thread can hold it at a time, so the critical section it guards cannot be interleaved with another thread's run of it.
Q: Give three features of a task that make it suitable for a GPU.
A: A large volume of data, the same operation applied to each item, and items that can be processed independently.
Q: Name four uses of GPUs not related to graphics.
A: Machine learning, scientific simulation, cryptocurrency mining, financial (Monte Carlo) modelling; also video processing, password cracking, genomics.
Q: Why can a GPU be slower than a CPU for a small job?
A: The data must be copied to and from the GPU and the job started, and these overheads outweigh the time saved on a small amount of data.
Q: What is divergence on a GPU?
A: When threads in a lockstep group take different branches, so the group runs both branches in turn with some cores idle.
Q: What does embarrassingly parallel mean?
A: Work that splits into pieces needing no communication with each other, such as rendering separate frames, so it scales almost perfectly.

# Questions
::: q mcq d1 id=gpu-01 sec=1
Why did processor manufacturers move to multicore designs in the mid-2000s?
- [ ] Single cores could no longer run operating systems.
- [x] Raising the clock speed further produced too much heat and used too much power, so extra transistors were used for more cores instead.
- [ ] Memory became too slow for one core.
- [ ] Software had become fully parallel, so it needed many cores.
- [ ] Multicore chips need fewer transistors than single-core chips.
--- explanation
The power wall stopped clock speeds rising cheaply, while transistor counts kept growing. Software was mostly **not** parallel, which is exactly the difficulty; and multicore chips use more transistors, not fewer.
:::

::: q mcq d1 id=gpu-02 sec=2
A single-core computer plays music while the user types a document, by switching rapidly between the two tasks. This is best described as:
- [ ] Parallel processing
- [x] Concurrent processing
- [ ] SIMD processing
- [ ] Distributed processing
- [ ] Pipelined processing
--- explanation
Both tasks are in progress over the same period, but only one executes at any instant on the single core, so this is concurrency without parallelism. SIMD and distributed processing need several processing units; pipelining overlaps the stages of instructions within one program.
:::

::: q mcq d2 id=gpu-03 sec=2 kind=detail
In Flynn's taxonomy, which category describes a multicore CPU in which each core runs its own program on its own data?
- [ ] SISD
- [ ] SIMD
- [ ] MISD
- [x] MIMD
- [ ] SIMT
--- explanation
Each core has its own control unit and program counter, so there are multiple instruction streams on multiple data streams. SIMD (one instruction stream on many data items) describes GPUs and vector units; SIMT is NVIDIA's name for its GPU variant of SIMD, not one of Flynn's four categories.
:::

::: q mcq d2 id=gpu-04 sec=2 kind=detail
What does SIMD save compared with doing the same additions one at a time?
- [ ] Main memory, because the data is not stored
- [x] Fetching and decoding, because one instruction controls many arithmetic units
- [ ] Arithmetic, because the additions are not carried out
- [ ] Bus width, because less data is transferred
- [ ] Cache, because SIMD processors have none
--- explanation
Every addition still happens, and the data still has to be read. What is shared is the instruction: it is fetched and decoded once and applied to several data items in separate lanes.
:::

::: q mcq d2 id=gpu-05 sec=3
A program uses one thread. It is moved from a single-core processor to an 8-core processor with the same clock speed and per-core design. What is the most likely effect on that program's running time?
- [ ] It runs about 8 times faster.
- [ ] It runs about 4 times faster.
- [x] It runs at about the same speed, because a single thread can only execute on one core at a time.
- [ ] It runs 8 times slower because of the overhead of the other cores.
- [ ] It cannot run, because it was not written for multicore.
--- explanation
A single-threaded program cannot be split across cores by the hardware. It may benefit slightly because other programs move to the other cores, but its own work is not divided.
:::

::: q mcq d2 id=gpu-06 sec=3 kind=detail
Which of these is normally shared by all the cores of a multicore processor?
- [ ] The program counter
- [ ] The current instruction register
- [ ] The level 1 instruction cache
- [x] The level 3 cache
- [ ] The control unit
--- explanation
Each core has its own control unit, registers (including the PC and CIR) and L1 cache. The L3 cache, the memory connection and main memory are shared.
:::

::: q mcq d2 id=gpu-07 sec=4 kind=detail
In a cluster, how do the nodes share results with one another?
- [ ] By reading and writing a shared level 3 cache
- [x] By sending messages over a network, because each node has its own memory
- [ ] Through a shared program counter
- [ ] By writing to one shared hard disk only
- [ ] They never share results.
--- explanation
A cluster is a distributed-memory system: each node has its own memory, so communication happens by message passing. Shared memory and shared caches belong to multicore chips and multiprocessor servers.
:::

::: q mcq d1 id=gpu-08 sec=4
Which job is the best example of an embarrassingly parallel task?
- [ ] Computing the 1000th Fibonacci number by repeated addition
- [x] Rendering the separate frames of an animated film
- [ ] Following a linked list from its head to its tail
- [ ] Carrying out a binary search
- [ ] Compiling a single source file
--- explanation
Each frame can be rendered independently with no communication. The other tasks each need the result of the previous step, so they are essentially sequential.
:::

::: q numeric d2 id=gpu-09 sec=5 answer=2.5 tol=0.001
A program is 80% parallelisable. Using Amdahl's law, what is its speedup on 4 cores?
--- explanation
$S = 1/(0.2 + 0.8/4) = 1/(0.2 + 0.2) = 1/0.4 =$ **2.5**.
:::

::: q numeric d2 id=gpu-10 sec=5 answer=20 tol=0.001
A program is 95% parallelisable. What is the greatest speedup Amdahl's law allows, however many cores are used?
--- explanation
The limit is $1/(1 - p) = 1/0.05 =$ **20**.
:::

::: q numeric d3 id=gpu-11 sec=5 answer=6 tol=0.001
A program is 90% parallelisable. How many cores are needed for a speedup of exactly 4, according to Amdahl's law?
--- explanation
$1/(0.1 + 0.9/N) = 4$ gives $0.1 + 0.9/N = 0.25$, so $0.9/N = 0.15$ and $N =$ **6**.
:::

::: q mcq d2 id=gpu-12 sec=5 kind=detail
How does Gustafson's view of parallel speedup differ from Amdahl's?
- [ ] Gustafson ignores the sequential part entirely.
- [x] Gustafson assumes the problem size grows with the number of processors, so the scaled speedup (1 − p) + pN keeps growing.
- [ ] Gustafson shows that speedup can never exceed 2.
- [ ] Gustafson's law applies only to GPUs.
- [ ] Gustafson assumes a fixed problem size, as Amdahl does.
--- explanation
Amdahl fixes the job and asks how much faster it goes; Gustafson lets the job grow with the machine and asks how much more work fits in the same time. The sequential fraction still appears in Gustafson's formula.
:::

::: q numeric d1 id=gpu-13 sec=6 answer=20 tol=0
Two threads each execute the three steps load, add, store on a shared counter. In how many different ways can the six steps be interleaved, if each thread's own steps stay in order?
--- explanation
Choose which 3 of the 6 time slots belong to the first thread: $\binom{6}{3} =$ **20**. Only 2 of these (one thread entirely before the other) give the correct final value.
:::

::: q mcq d2 id=gpu-14 sec=6 kind=detail
Thread A holds lock 1 and is waiting for lock 2. Thread B holds lock 2 and is waiting for lock 1. What is this situation called?
- [ ] A race condition
- [x] Deadlock
- [ ] Divergence
- [ ] Load imbalance
- [ ] A lost update
--- explanation
Each thread waits for a resource the other holds, so neither can ever proceed: deadlock. A race condition (and its lost update) is a timing-dependent wrong result, which locks are meant to prevent; divergence is a GPU branching effect.
:::

::: q mcq d2 id=gpu-15 sec=7
Which statement best describes how a GPU differs from a CPU?
- [ ] A GPU has a few very fast cores optimised for single-thread latency.
- [x] A GPU has a large number of simple cores that apply the same instruction to many data items, optimised for throughput.
- [ ] A GPU runs the operating system, and the CPU draws the screen.
- [ ] A GPU has no memory of its own and no cores.
- [ ] A GPU is a CPU with a higher clock speed.
--- explanation
The first option describes a CPU. GPU cores are simple and individually slower, but there are thousands of them working in step on independent data, which gives very high throughput.
:::

::: q mcq d2 id=gpu-16 sec=7 kind=detail
On a GPU, some threads in a lockstep group take one branch of an `if` statement and the rest take the other. What happens?
- [ ] Each thread runs its own branch at the same moment, at no cost.
- [x] The group runs both branches in turn, with the threads not on the current branch idle, so work is wasted.
- [ ] The GPU passes the `if` statement to the CPU.
- [ ] The threads that took the minority branch are cancelled.
- [ ] The program crashes.
--- explanation
This is divergence. Because the group shares one instruction stream, it must issue the instructions of both branches, masking off the threads that did not take each one.
:::

::: q numeric d1 id=gpu-17 sec=7 kind=detail answer=124416000 tol=0
How many pixels must be computed per second to display 1920 × 1080 resolution at 60 frames per second?
--- explanation
$1920 \times 1080 = 2{,}073{,}600$ pixels per frame; $\times 60 =$ **124,416,000** per second.
:::

::: q mcq d2 id=gpu-18 sec=8
Which task is least suited to a GPU?
- [ ] Training a neural network on millions of images
- [ ] Computing a hash for billions of candidate inputs in cryptocurrency mining
- [ ] Applying a sharpening filter to a high-resolution video
- [x] Processing a short list of 50 customer records, where each step depends on the result of the previous one
- [ ] Running a Monte Carlo simulation one million times with different random inputs
--- explanation
The last task is small and sequential: there is nothing to do in parallel, and copying the data to the GPU would cost more than it saves. The others all involve huge numbers of independent, identical calculations.
:::

::: q mcq d2 id=gpu-19 sec=8 kind=detail
What is the name of NVIDIA's platform, introduced in 2007, for writing general-purpose programs that run on its GPUs?
- [ ] OpenGL
- [x] CUDA
- [ ] DirectX
- [ ] Vulkan
- [ ] MapReduce
--- explanation
CUDA made GPGPU programming practical; OpenCL is the open alternative. OpenGL, DirectX and Vulkan are graphics interfaces, and MapReduce is a framework for clusters.
:::

::: q numeric d3 id=gpu-20 sec=8 answer=4.8 tol=0.05
A CPU takes $5 \times 10^{-9}$ s per element. A GPU route takes a fixed 20 µs plus $1.02 \times 10^{-9}$ s per element (copying and computing). For a job of $10^6$ elements, by what factor is the GPU faster? Give your answer to 1 decimal place.
--- explanation
CPU: $5 \times 10^{-3}$ s. GPU: $2 \times 10^{-5} + 1.02 \times 10^{-3} = 1.04 \times 10^{-3}$ s. Ratio $5/1.04 = 4.807\ldots \approx$ **4.8**.
:::

::: q numeric d2 id=gpu-21 sec=9 answer=1575 tol=0
The numbers 1 to 100 are summed on 4 cores, each core taking a block of 25 consecutive numbers. What partial sum does core 2 (the third core, counting from 0) compute?
--- explanation
Core 2 takes 51 to 75: $\tfrac{25(51 + 75)}{2} = 25 \times 63 =$ **1575**. The four partial sums are 325, 950, 1575 and 2200, totalling 5050.
:::

::: q numeric d2 id=gpu-22 sec=9 kind=detail answer=5 tol=0
Using a reduction tree, how many rounds are needed to combine 32 partial sums into one?
--- explanation
Each round halves the number of values: $32 \to 16 \to 8 \to 4 \to 2 \to 1$, which is $\log_2 32 =$ **5** rounds, against 31 additions if combined sequentially.
:::

::: q mcq d2 id=gpu-23 sec=9
Which of these algorithms is hardest to parallelise?
- [ ] Linear search of an unsorted array, each core searching its own block
- [ ] Converting every pixel of an image to greyscale
- [x] Binary search of a sorted array
- [ ] Adding two arrays element by element
- [ ] Counting how many values in a large array exceed a threshold
--- explanation
Each step of binary search depends on the result of the previous comparison, so the steps form a chain. The others split into independent pieces (with a simple combine for the search and the count).
:::

::: q mcq d1 id=gpu-24 sec=10
An exam question asks for two reasons why a quad-core processor may not run a program four times as fast as a single-core processor. Which pair would earn both marks?
- [ ] The cores are smaller; the cores are cheaper.
- [x] Parts of the program must run sequentially and cannot be split; time is spent coordinating and communicating between the cores.
- [ ] The clock is four times slower; there are four times as many registers.
- [ ] The GPU is busy; the RAM is volatile.
- [ ] Each core is a RISC core; the program is stored in ROM.
--- explanation
The two credited reasons are distinct and each is explained. Others that would score: software not written to use several cores; cores contending for shared memory and cache.
:::

::: q written d2 id=gpu-25 sec=8 marks=4
State two uses of graphics processing units that are not related to graphics. For each, explain why a GPU is suitable.
--- markscheme
- B1 First valid use (for example training machine learning models).
- B1 Explanation linked to GPU design (for example large numbers of independent matrix multiply-and-add operations processed simultaneously by many cores; same instruction applied to many data items).
- B1 Second valid use (for example scientific simulation such as weather modelling, cryptocurrency mining, financial Monte Carlo modelling, password cracking, video encoding, genomics).
- B1 Explanation linked to GPU design (for example the same calculation applied to every grid cell or every input independently, so it can be split across thousands of cores).
--- model
One use is training machine learning models such as neural networks. Training consists largely of matrix multiplications, which involve millions of independent multiply-and-add operations; a GPU's thousands of simple cores can apply the same instruction to many of these values at once (SIMD), giving far higher throughput than a CPU. A second use is weather modelling. The atmosphere is divided into a grid, and at each time step the same equations are applied to every cell using the previous step's values, so the cells can be updated independently and simultaneously across the GPU's cores.
--- explanation
A use without an explanation earns only the first mark of each pair. The explanation must connect a feature of the task (large data, identical operation, independence) to the GPU's design.
:::

::: q written d3 id=gpu-26 sec=5 marks=5
A video-editing program takes 60 seconds to export a film on a single core. 15 seconds of this is spent on steps that must be carried out sequentially; the rest can be shared perfectly between cores. (a) Calculate the export time on 6 cores. (b) Calculate the greatest possible speedup. (c) Explain two reasons why the real time on 6 cores is likely to be longer than your answer to (a).
--- markscheme
- M1 Splits the time into sequential 15 s and parallel 45 s, and divides only the parallel part: $45/6 = 7.5$ s.
- A1 Total $15 + 7.5 = 22.5$ s.
- B1 Greatest speedup $60/15 = 4$ (or $1/(1 - 0.75)$).
- B1 Reason 1 with explanation: overhead of dividing the work and combining results, or communication and synchronisation between cores, adds time not in the model.
- B1 Reason 2 with explanation: load imbalance (some cores finish early and wait), or cores contending for shared memory, bus or L3 cache, or the clock reducing when all cores are busy.
--- model
(a) The sequential part is 15 s and the parallel part 45 s. On 6 cores the parallel part takes $45/6 = 7.5$ s, so the export takes $15 + 7.5 = 22.5$ s. (b) Even with unlimited cores the 15 s of sequential work remains, so the greatest speedup is $60/15 = 4$. (c) First, the program must divide the film between the cores and then combine their output, and the cores must synchronise, which takes extra time the calculation ignores. Second, the cores share main memory and the L3 cache, so when all six are reading video data at once they compete for memory bandwidth and wait, so each core works more slowly than it would alone.
--- explanation
The most common error is $60/6 = 10$ s, which wrongly divides the sequential part too.
:::

::: q written d3 id=gpu-27 sec=10 marks=9
A hospital wants to speed up two pieces of software. System A reconstructs 3D images from MRI scans: for each of about 100 million points in the volume, the same calculation is performed using the raw scan data. System B manages patient appointments: it handles a few hundred requests a minute, each involving database look-ups, many decisions depending on the patient's records, and messages to staff. Discuss whether each system would benefit more from a GPU or from a multicore CPU, and justify your recommendation.
--- markscheme
Levels-marked. Indicative content:
- AO1 knowledge: GPU has many simple cores, SIMD, high throughput, own memory, copying cost; multicore CPU has a few powerful independent cores (MIMD), good at branching and sequential work, OS schedules threads or processes across cores; not all tasks parallelise; overheads.
- AO2 application to A: very large data volume; same calculation per point; points independent; little branching; so ideal data-parallel GPU work; data copied to GPU once, so transfer overhead small relative to work.
- AO2 application to B: small, varied tasks; heavy branching on patient data; database access and messaging are I/O-bound and sequential within each request; requests are independent of each other, so a multicore CPU can serve several at once (task parallelism); GPU divergence and copying would waste its advantages.
- AO3 evaluation: justified conclusion, for example GPU as co-processor for A with CPU controlling it; multicore CPU for B; note that both still have sequential parts (Amdahl) and need software written to use the hardware.
- Level 3 (7 to 9 marks): thorough knowledge, clear application to both systems, well-reasoned conclusion. Level 2 (4 to 6): good knowledge, some application, a conclusion with partial justification. Level 1 (1 to 3): basic knowledge, little application.
--- model
System A is a strongly data-parallel task. About 100 million points must each be processed with the same calculation, and each point's result depends only on the raw scan data, not on other points, so they can all be computed simultaneously. A GPU's thousands of simple cores apply the same instruction to many data items at once, so its throughput on this task would be far higher than a CPU's handful of cores. The scan data would need to be copied to the GPU's memory, but this happens once per scan and is small compared with the computation. There is little branching, so divergence would not waste much work. The CPU would still run the program, control the GPU and display the result, so the GPU acts as a co-processor.

System B is quite different. Each request involves database look-ups, decisions that depend on the individual patient's record, and sending messages, so it is varied and branching, and much of its time is spent waiting for the database and network rather than calculating. A GPU would gain nothing: there is no large array of identical calculations, branches would diverge, and copying data to the GPU would add delay. However, different requests are independent of one another, so a multicore CPU can handle several at once, with the operating system scheduling a thread or process for each request on a different core. Each core is powerful and good at sequential, branching code.

I recommend a GPU for System A and a multicore CPU for System B. In both cases the software must be written to use the hardware (threads for B, GPU code for A), and any sequential parts, such as writing results to the patient database, will limit the overall speedup.
:::
