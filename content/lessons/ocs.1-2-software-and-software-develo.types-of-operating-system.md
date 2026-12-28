---
id: ocs.1-2-software-and-software-develo.types-of-operating-system
title: Types of operating system
version: 1
updated: 2026-12-28
minutes: 100
---
# Objectives
- Describe the characteristics of the five types of operating system named by OCR: distributed, embedded, multi-tasking, multi-user and real time.
- Explain how each type achieves its aims, including time slicing, user accounts and permissions, deadlines and guaranteed response times, dedicated hardware, and sharing work across networked computers.
- Distinguish hard, firm and soft real-time systems, and check a simple set of periodic tasks against their deadlines.
- Explain why the speed-up from a distributed system is limited by communication, using a simple model.
- Identify the types that apply to a given real system (a smartphone, a car's engine controller, a university server, a render farm) and justify each one.
- Answer OCR H446 questions that ask you to identify, describe, compare or recommend a type of operating system for a scenario.

# Prerequisites
- The purpose and functions of an operating system, and memory management (see the lesson on operating systems and memory management).
- Interrupts and scheduling algorithms, especially round robin and the idea of pre-emption (see the previous lesson).
- A rough idea of what a network is: computers connected so that they can send each other messages.

# Why the type of operating system matters
The computer in a washing machine and the computers behind a search engine both run operating systems, but they could hardly be more different. The washing machine's controller runs one program forever, on a cheap chip with a few kilobytes of memory, and must open the drain valve at exactly the right moment. The search engine runs on thousands of machines in a data centre, serves millions of users at once, and must keep working when some of those machines fail. Their operating systems are designed around completely different priorities.

This is the central idea of the topic: **an operating system is designed for the job it has to do**, and the type of an operating system is a statement of its main design priorities. Is it shared by many people? Does it run many programs at once? Must it respond within a guaranteed time? Is it built into a device with one purpose? Is it spread across many computers? Each "yes" is a type, and one real system can be several types at once.

The OCR A level Computer Science specification (H446), Component 01, section 1.2.1 (e), lists the types you must know: **distributed, embedded, multi-tasking, multi-user and real time**. The same section asks for the purpose and functions of an operating system, memory management, interrupts and scheduling, BIOS, device drivers and virtual machines, and questions often combine them: "explain why a real-time operating system would not use first come first served scheduling" draws on both this lesson and the last.

On Paper 1 these appear in three ways: short definitions (1 to 3 marks: "describe what is meant by an embedded operating system"), identification with justification ("state, with a reason, two types of operating system that would be used in a self-driving car"), and longer discussion questions where you recommend or evaluate a design for a scenario. In every case the marks go to **characteristics linked to the scenario**, not to lists of examples.

Pause and predict: think of the computer in a car's anti-lock braking system. Before reading on, write down three requirements its operating system must meet that a laptop's operating system does not.

# Classifying operating systems
Every operating system, whatever its type, does the same basic jobs: it manages the processor (scheduling), memory, input and output devices and files; it provides security; and it gives programs and users an interface. The types differ in **which of these jobs are hardest** and **what is traded away** to do them well.

The five OCR types are best understood as answers to five independent questions.

| Question | If yes, the OS is | Main challenge it must solve |
|---|---|---|
| Does it run several tasks apparently at the same time? | Multi-tasking | Sharing one processor between processes fairly and quickly |
| Is it used by several users at the same time? | Multi-user | Fairness, security and separation between users |
| Must it respond to events within a guaranteed time? | Real time | Predictable, bounded response times |
| Is it built into a device with a dedicated purpose? | Embedded | Small size, low power, reliability, limited hardware |
| Does it run across several networked computers as if they were one? | Distributed | Coordinating machines, communication, failures |

Because the questions are independent, the types **overlap**. A modern car contains embedded, real-time, multi-tasking operating systems. A university web server cluster is distributed and multi-user. Your laptop is multi-tasking but, at any moment, usually single-user. When an exam question asks you to identify the type of operating system for a device, there is often more than one correct answer, and the marks are for the **justification**.

Two other words you may meet: a **single-user, single-tasking** operating system runs one program for one user at a time (early MS-DOS is the usual example, and very simple embedded systems still work like this). A **batch** operating system runs jobs one after another with no interaction. Neither is on the OCR list, but both make useful contrasts.

# Multi-tasking operating systems
A **multi-tasking operating system** allows **more than one program (process) to be run apparently at the same time** on a computer. On a single-core processor only one process can execute at any instant, so the effect is created by **time slicing**: the operating system gives each process a short time slice on the processor in turn, switching between them so quickly (many times a second) that they all appear to run simultaneously.

The word "apparently" matters. On a machine with one core, multi-tasking is an **illusion of simultaneity**. On a multi-core processor some processes really do run at the same time, one per core, but there are nearly always more processes than cores, so time slicing is still needed on each core.

## How it works
Multi-tasking depends on everything in the previous lesson.

- Several processes are held in **main memory** at once, so the OS must manage memory (paging or segmentation) and **protect** each process's memory from the others.
- A **scheduler** decides which ready process runs next, usually using a **pre-emptive** algorithm such as round robin or multi-level feedback queues.
- A **timer interrupt** returns control to the OS at the end of each time slice, so that no process can keep the processor for ever.
- A **context switch** saves the registers of the outgoing process into its process control block and loads those of the incoming one.

Early versions of Windows and the classic Mac OS used **co-operative multi-tasking**: each program was trusted to hand the processor back voluntarily. A single badly written program that went into an infinite loop froze the whole computer. Modern operating systems use **pre-emptive multi-tasking**, where the OS takes the processor back using the timer interrupt, whatever the program is doing. Pre-emption is what makes a modern machine robust against one misbehaving program.

## Why multi-task at all?
There are two benefits, and it is worth being able to state both.

**Convenience.** A user can listen to music, download a file and write an essay at the same time.

**Efficiency.** Most processes spend much of their time **blocked**, waiting for input or output: a disk read, a network packet, a key press. While one process waits, another can use the processor. Without multi-tasking, the processor would sit idle during every wait. A simple calculation shows how large this effect can be: if a process spends 80% of its time waiting for input and output, a single-tasking system keeps the processor busy only 20% of the time. With several such processes loaded and their waits overlapping, the processor can be kept busy most of the time.

## The cost
Multi-tasking is not free. Each context switch is time when no process does useful work (the previous lesson's overhead $s/(q+s)$). Each process needs memory, so more processes means more paging and, eventually, **disk thrashing**. And each process gets only a share of the processor: if four processor-heavy processes share one core equally, each progresses at about a quarter of full speed, so a job that would take 2 seconds alone takes about 8 seconds when all four run to the end together. Multi-tasking improves overall use of the processor, not the speed of any single process.

Pause and predict: you run one long calculation on a laptop, then open twenty browser tabs. Why might the calculation slow down even though you are not "using" the tabs?

## Multi-tasking and multi-user compared
A frequent confusion is between multi-tasking and multi-user. A **multi-tasking** system runs many **processes**; a **multi-user** system serves many **people**. Your laptop runs hundreds of processes for one person: it is multi-tasking but (in normal use) single-user. A system that serves several people at the same time must run at least one process for each of them, so a multi-user system of the kind OCR describes is also multi-tasking. The diagram below shows that relationship.

::: viz venn | A is the set of multi-tasking operating systems and B the set of multi-user ones. B sits inside A, because serving several users at once means running several processes at once. Shade the region where a personal laptop, used by one person but running many programs, belongs, then check. Then decide where a university's shared timetabling server belongs.
A: multi-tasking (many processes at once)
B: multi-user (many people at once)
subset: B in A
check: A and not B
:::

# Multi-user operating systems
A **multi-user operating system** allows **several users to use the same computer's resources at the same time**, usually from separate terminals or over a network. Each user appears to have the machine to themselves.

The historical examples are **mainframes** and **minicomputers** of the 1960s and 1970s, where dozens of users at terminals shared one expensive computer; Unix was designed as a multi-user system from the start. Today the same idea appears in servers: a university's student records system, a bank's central computer, a school's file server, or a remote desktop server that many staff log into. Some revision notes give a supercomputer as the example; mainframes and servers are the commoner examples, but the idea is the same.

## The problems a multi-user OS must solve
Sharing one computer between many people creates three problems that a single-user system barely has.

**1. Fair sharing of the processor.** Every user expects a quick response. A multi-user OS uses a **scheduling algorithm** that shares processor time fairly, typically round robin or multi-level feedback queues, so that no user's processes **starve**. Some systems schedule fairly **between users** rather than between processes, so that a user who starts fifty processes does not get fifty times the share of a user who starts one.

The arithmetic is simple and shows why response time matters. If 50 users each have one process in a round robin queue with a time slice of 8 ms (ignoring switching time), a user who has just had a turn may wait $49 \times 8 = 392$ ms for the next: nearly half a second, which users notice. A multi-user system must have a fast enough processor, a small enough time slice and, often, several processors.

**2. Security and separation.** Users must not be able to read, change or delete each other's files, or interfere with each other's processes. The OS provides:

- **user accounts** with **authentication** (usernames and passwords, or other credentials) so that it knows who each user is;
- **access rights** (permissions) on files and folders: read, write and execute, set for the owner, a group and everyone else;
- **memory protection**, so that one user's process cannot access the memory allocated to another's;
- different **levels of privilege**, so that only administrators can change the system itself.

**3. Sharing other resources.** Disk space, printers and network bandwidth are shared too. A multi-user OS may impose **quotas** (a maximum amount of storage for each user), queue print jobs from many users (**spooling**), and log each user's usage.

## Advantages and disadvantages
Multi-user systems make efficient use of expensive hardware and centralise data: there is one copy of the records, one place to back up and one place to install software. But the single computer is a **single point of failure** (if it goes down, every user is affected), it must be powerful enough for the peak number of users, and security is harder because many people have access to the same machine.

Pause and predict: in a multi-user system, which OS function from the previous lesson protects one user's running program from being overwritten by another's? (Memory management, through each process's own page table or segment limits.)

# Real-time operating systems
A **real-time operating system (RTOS)** is designed to **respond to inputs and complete tasks within a guaranteed time**. Its defining property is not speed but **predictability**: the time from an event to the system's response must be **bounded**, and the bound must be known in advance.

This is the most misunderstood type, so start with what it is **not**. "Real time" in this sense does not mean "fast". A laptop can play a game at high frame rates, but it does not **guarantee** anything: if it decides to install an update, the game may stutter for half a second. A real-time system may be slower on average than a laptop, but it promises that a response will **never** take longer than its deadline.

## Where real-time systems are used
Real-time systems are used wherever a late answer is a wrong answer, often where safety is involved:

- **vehicle control**: anti-lock brakes, airbags, engine management, and the control systems of self-driving cars;
- **aircraft**: fly-by-wire flight control and autopilots;
- **industrial and medical control**: robots on production lines, pacemakers, infusion pumps, control rods in a nuclear reactor;
- **live systems where lateness spoils the result**: audio and video streaming, video calls, games consoles, stock trading systems.

## Hard, firm and soft real time
Not all deadlines matter equally, and the distinction earns marks in discussion questions.

- A **hard real-time** system must **always** meet its deadlines: a missed deadline is a **system failure**, possibly a dangerous one. An airbag that inflates 200 ms after the crash is useless. Pacemakers, anti-lock brakes and flight control are hard real time.
- A **firm real-time** system can tolerate an occasional missed deadline, but a result that arrives late is **worthless** and is thrown away. A frame in a video call that arrives too late is simply skipped.
- A **soft real-time** system should meet its deadlines, and missing them **degrades** quality, but a late result still has some value. A streaming service that buffers briefly is annoying but not catastrophic.

## How an RTOS achieves predictable response
An RTOS is built so that the **worst case** can be calculated. Its main features are:

- **Pre-emptive priority-based scheduling.** Every task has a priority, and the highest-priority ready task **always** runs, pre-empting anything less important immediately. Algorithms like FCFS, which can leave an urgent task waiting behind a long one, and SJF, which cannot pre-empt, are unsuitable: they cannot guarantee a response time.
- **Fast, prioritised interrupt handling.** Sensors signal events by interrupts; the time from interrupt to the start of the ISR (the **interrupt latency**) is kept small and, crucially, bounded.
- **Deterministic operations.** Every OS operation (allocating memory, switching tasks, sending a message between tasks) takes a known maximum time. Features with unpredictable timing, such as virtual memory paging to disk, are avoided, because a page fault could take milliseconds at an unpredictable moment.
- **Redundancy and fail-safes.** Safety-critical systems often duplicate sensors and processors and are designed to **fail safe**, for example by returning to a known safe state if a component stops responding.
- **Spare capacity.** The system is designed so that it is never fully loaded; if the processor is busy 100% of the time, any extra event would be late.

## Checking a deadline: the worst case
Real-time design works with **worst-case** times. Suppose an airbag controller must fire the airbag within 15 ms of a crash. In the worst case, the crash happens just after a sensor reading, so it is not detected until the next reading 1 ms later; the ISR and the decision take at most 3 ms; and the igniter takes at most 10 ms to fire. The worst-case response is $1 + 3 + 10 = 14$ ms, within the 15 ms deadline, with 1 ms to spare. Note that the **average** time is irrelevant: the system is judged by its worst case.

## Scheduling periodic tasks
Many real-time tasks are **periodic**: read the wheel speed sensor every 4 ms, update the display every 12 ms. Each task has a **period** $T$ (how often it must run, which is usually also its deadline) and an **execution time** $C$ (its worst-case processor time). The fraction of the processor it needs is its **utilisation** $C/T$, and the total utilisation is

$$U = \sum_i \frac{C_i}{T_i}.$$

If $U > 1$, the tasks need more than the whole processor and some deadline **must** be missed, whatever the scheduler does. If $U \le 1$, whether every deadline is met depends on the scheduler.

A classic real-time scheduler, **rate monotonic scheduling**, gives a fixed priority to each task: the **shorter the period, the higher the priority** (the task that must run most often is most urgent). Here it is on three tasks: T1 (period 4, execution 1), T2 (period 6, execution 2) and T3 (period 12, execution 3). The total utilisation is $\tfrac{1}{4} + \tfrac{2}{6} + \tfrac{3}{12} = \tfrac{5}{6} \approx 0.833$.

::: viz steps | Rate monotonic scheduling of T1 (period 4, execution 1), T2 (period 6, execution 2) and T3 (period 12, execution 3). T1 has the highest priority, T3 the lowest. Each task must finish before its next release. At each step, predict which task runs next before revealing it, and check every deadline.
**Time 0.** All three tasks are released. Deadlines: T1 at 4, T2 at 6, T3 at 12. T1 has the highest priority and runs **0 to 1**. T1 done, 3 units early.
--- step
**Time 1.** T2 (priority 2) runs **1 to 3** and finishes, 3 units before its deadline at 6.
--- step
**Time 3.** Only T3 is ready. It runs **3 to 4**: 1 of its 3 units done.
--- step
**Time 4.** T1 is released again (deadline 8) and **pre-empts** T3 at once. T1 runs **4 to 5**. T3 resumes **5 to 6**: 2 of 3 done.
--- step
**Time 6.** T2 is released (deadline 12) and pre-empts T3. T2 runs **6 to 8**.
--- step
**Time 8.** T1 is released (deadline 12) and runs **8 to 9**. T3 then runs **9 to 10** and **finishes at 10**, 2 units before its deadline at 12.
--- step
**Time 10 to 12.** Nothing is ready: the processor is idle for 2 units, which is $12 \times (1 - 5/6) = 2$, the spare capacity. At time 12 the whole pattern repeats. **Every deadline is met.**
:::

The pattern repeats every 12 units (the lowest common multiple of the periods), so checking one 12-unit cycle checks the system for ever. That is the kind of guarantee a hard real-time system needs: not "it usually works", but "it provably always works". The stretch problem takes this further.

Pause and predict: if T3's execution time were 5 instead of 3, what would $U$ be, and could any scheduler meet every deadline? (Then $U = \tfrac14 + \tfrac13 + \tfrac{5}{12} = 1$; the processor would never be idle. Tracing it shows that rate monotonic still just copes, with T3 finishing exactly at 12, but the stretch problem gives a pair of tasks with $U = 1$ where rate monotonic fails.)

## The cost of being real time
Real-time systems are more expensive to design and test, must be built for the worst case (so their hardware is often underused on average), and usually give up general-purpose features such as virtual memory. They are used where the guarantee is worth that cost.

# Embedded operating systems
An **embedded system** is a computer **built into a larger device** to control it, with a **dedicated function**. An **embedded operating system** is the operating system for such a computer: it is designed to run a **small, fixed set of specific tasks** on **limited hardware**, reliably, often for years without being restarted.

Embedded systems are everywhere: washing machines, microwaves, central heating controllers, digital cameras, smart meters, routers, traffic lights, lifts, car engine management units, satellites, medical monitors and toys. There are far more embedded computers in the world than general-purpose ones; a modern car alone contains dozens.

::: viz svg | A typical embedded system: a central heating controller. Notice that the computer is one small part of a larger device, that its inputs are sensors and buttons rather than a keyboard, its outputs are actuators rather than a screen, and its program is held in ROM or flash memory so that it runs the moment power is applied.
<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif" font-size="13">
<defs><marker id="eh" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs>
<rect x="10" y="10" width="620" height="280" rx="14" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="8 5"/>
<text x="24" y="32" fill="currentColor" font-weight="700">The device: a central heating boiler</text>
<rect x="215" y="70" width="210" height="170" rx="10" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="320" y="92" fill="currentColor" text-anchor="middle" font-weight="700">Microcontroller</text>
<rect x="230" y="104" width="85" height="40" rx="6" fill="none" stroke="currentColor"/><text x="272" y="129" fill="currentColor" text-anchor="middle" font-size="12">processor</text>
<rect x="325" y="104" width="85" height="40" rx="6" fill="none" stroke="currentColor"/><text x="367" y="122" fill="currentColor" text-anchor="middle" font-size="12">ROM / flash</text><text x="367" y="137" fill="currentColor" text-anchor="middle" font-size="11">OS + program</text>
<rect x="230" y="154" width="85" height="40" rx="6" fill="none" stroke="currentColor"/><text x="272" y="179" fill="currentColor" text-anchor="middle" font-size="12">small RAM</text>
<rect x="325" y="154" width="85" height="40" rx="6" fill="none" stroke="currentColor"/><text x="367" y="179" fill="currentColor" text-anchor="middle" font-size="12">timer</text>
<text x="320" y="222" fill="currentColor" text-anchor="middle" font-size="11">one chip, low power, no disk</text>
<rect x="30" y="80" width="140" height="36" rx="6" fill="none" stroke="currentColor"/><text x="100" y="103" fill="currentColor" text-anchor="middle" font-size="12">temperature sensor</text>
<rect x="30" y="136" width="140" height="36" rx="6" fill="none" stroke="currentColor"/><text x="100" y="159" fill="currentColor" text-anchor="middle" font-size="12">buttons and dial</text>
<rect x="30" y="192" width="140" height="36" rx="6" fill="none" stroke="currentColor"/><text x="100" y="215" fill="currentColor" text-anchor="middle" font-size="12">water pressure sensor</text>
<line x1="170" y1="98" x2="213" y2="120" stroke="currentColor" stroke-width="2" marker-end="url(#eh)"/>
<line x1="170" y1="154" x2="213" y2="154" stroke="currentColor" stroke-width="2" marker-end="url(#eh)"/>
<line x1="170" y1="210" x2="213" y2="190" stroke="currentColor" stroke-width="2" marker-end="url(#eh)"/>
<text x="100" y="68" fill="currentColor" text-anchor="middle" font-weight="600">inputs</text>
<rect x="470" y="80" width="140" height="36" rx="6" fill="none" stroke="currentColor"/><text x="540" y="103" fill="currentColor" text-anchor="middle" font-size="12">gas valve</text>
<rect x="470" y="136" width="140" height="36" rx="6" fill="none" stroke="currentColor"/><text x="540" y="159" fill="currentColor" text-anchor="middle" font-size="12">pump</text>
<rect x="470" y="192" width="140" height="36" rx="6" fill="none" stroke="currentColor"/><text x="540" y="215" fill="currentColor" text-anchor="middle" font-size="12">small display, LEDs</text>
<line x1="425" y1="120" x2="468" y2="98" stroke="currentColor" stroke-width="2" marker-end="url(#eh)"/>
<line x1="425" y1="154" x2="468" y2="154" stroke="currentColor" stroke-width="2" marker-end="url(#eh)"/>
<line x1="425" y1="190" x2="468" y2="210" stroke="currentColor" stroke-width="2" marker-end="url(#eh)"/>
<text x="540" y="68" fill="currentColor" text-anchor="middle" font-weight="600">outputs (actuators)</text>
</svg>
:::

## Characteristics of an embedded OS
- **Dedicated purpose.** It does a small number of specific tasks. There is no general way for the user to install new applications.
- **Limited hardware.** The processor is usually a cheap, low-power **microcontroller**, with small amounts of RAM (sometimes only kilobytes) and the program held in **ROM or flash memory**. So the OS must be **small** and efficient, using little memory and processing power.
- **Low power consumption.** Many embedded devices run on batteries or must not get hot, so the OS puts the processor to sleep whenever it can.
- **Reliability.** Embedded systems may run for years without a restart, often with nobody to restart them, so they must be very stable. Because the tasks are fixed, they can be tested thoroughly.
- **Limited user interface.** Often only buttons, a dial, LEDs or a small display; sometimes none at all.
- **Hard to update.** The software is often fixed when the device is made (**firmware**). Some modern devices can be updated over the network, but many never are.
- **Often real time.** Many embedded systems control physical processes and must respond within fixed times, so their operating systems are frequently also real-time operating systems.

## A tiny embedded program
The simplest embedded systems have hardly any operating system at all: the program is a loop that reads sensors, decides and sets outputs, for ever. Here is the core of a thermostat in OCR pseudocode. It switches the heater on below $19.5^\circ$C and off above $20.5^\circ$C; between the two it leaves the heater as it is, which stops the heater clicking on and off every second (this gap is called **hysteresis**).

```
target = 20
heaterOn = false
while true
    temp = readSensor()
    if temp < target - 0.5 then
        heaterOn = true
    elseif temp > target + 0.5 then
        heaterOn = false
    endif
    setHeater(heaterOn)
    wait(1000)
endwhile
```

This is **polling**: the program checks the sensor once a second. In the previous lesson polling was described as wasteful, but here it is perfectly sensible: the device has only one job, there is nothing else for the processor to do, and checking a room temperature once a second is more than often enough. Translated into Python, with the sensor replaced by a list of simulated readings so that it ends, it shows the hysteresis at work:

```python
def thermostat(readings, target=20):
    heater_on = False
    states = []
    for temp in readings:                 # one pass of the loop per second
        if temp < target - 0.5:
            heater_on = True
        elif temp > target + 0.5:
            heater_on = False
        states.append('ON' if heater_on else 'off')
    return states

readings = [19.0, 19.4, 19.8, 20.2, 20.6, 20.4, 20.0, 19.6, 19.4, 19.7]
print(list(zip(readings, thermostat(readings))))
```

The heater comes on at 19.0, **stays on** at 19.4, 19.8 and 20.2 (inside the band), goes off at 20.6, **stays off** at 20.4, 20.0 and 19.6, and comes back on only at 19.4. A larger embedded system (a car's engine controller, a router) runs a proper embedded RTOS with several tasks and interrupt handling, but the principle of a small, dedicated, reliable system is the same.

## Advantages and disadvantages
Embedded systems are cheap to mass-produce, small, power-efficient and very reliable for their task. But they are inflexible (they cannot do anything else), hard or impossible to update, and their limited resources make them a security risk when connected to the internet: many "smart" devices have been taken over by attackers because their software was never patched.

Pause and predict: is a smartphone an embedded system? (Give your answer and reason now; it is discussed in the section on real systems.)

# Distributed operating systems
A **distributed operating system** runs across **several separate computers connected by a network**, and makes them **appear to the user as a single computer**. Work is divided between the machines, so a task can use the processing power, memory and storage of all of them. OCR's wording is that it spreads the **load of a task across several processors** on multiple devices.

The key idea is **transparency**: the user (and ideally the programmer) does not need to know which machine is doing which part of the work, or where a file is physically stored. The system presents one set of files, one set of processes and one login, even though the hardware is many computers. This is sometimes called a **single system image**.

## Where distributed systems are used
- **Large-scale computation**: weather forecasting, climate modelling and scientific simulations, split across the nodes of a cluster or supercomputer.
- **Render farms**: the frames of an animated film are rendered by hundreds of machines at once.
- **Web services and search**: a request to a large website is handled by whichever of thousands of servers is least busy; data is stored on many machines.
- **Volunteer computing**: projects such as Folding@home split a huge problem into small pieces processed on volunteers' computers.

Strictly, many of these use **distributed systems** built from ordinary operating systems plus middleware (software that coordinates the machines) rather than a single "distributed operating system", but at A level the term is used for the whole arrangement in which tasks are shared across networked computers and coordinated as one system.

## How it works
To spread a task across machines the system must:

- **divide the task** into parts that can be done at the same time (just as in parallel processing on a multi-core processor);
- **allocate** the parts to machines, ideally to whichever is least busy (**load balancing**);
- **communicate**: send data and instructions to each machine over the network and collect results;
- **combine** the partial results into the final answer;
- **cope with failure**: if one machine stops responding, its part is given to another.

Here is the pattern in miniature: counting words in a large text by giving each "node" a share of the lines, letting each count its share, and combining the counts. The nodes are simulated as function calls, but the structure (split, work in parallel, combine) is exactly what a real distributed system does.

```python
from collections import Counter

def node_count(lines):                     # the work done on one machine
    c = Counter()
    for line in lines:
        c.update(line.lower().split())
    return c

def distributed_count(lines, nodes):
    shares = [lines[i::nodes] for i in range(nodes)]   # divide the task
    partials = [node_count(s) for s in shares]          # each node works on its share
    total = Counter()
    for p in partials:                                  # combine the results
        total.update(p)
    return total

text = ["the cat sat on the mat", "the dog sat on the log",
        "a cat and a dog", "the end"]
print(distributed_count(text, 3).most_common(3))       # [('the', 5), ('cat', 2), ('sat', 2)]
```

## Why more machines is not always faster
The hardest idea in this section is that adding machines has diminishing, and eventually negative, returns. Here it is explained two ways.

**In words.** Dividing the work among $n$ machines cuts the computing time per machine, but every extra machine adds **communication**: data must be sent to it, results collected from it, and its work coordinated with the others. At first the saving outweighs the cost; eventually each machine has so little work that the time spent talking dominates.

**With a model.** Suppose a task takes $W$ seconds on one machine and coordinating $n$ machines costs $c$ seconds per machine. Then the time on $n$ machines is about

$$T(n) = \frac{W}{n} + c\,n, \qquad \text{speed-up } S(n) = \frac{W}{T(n)}.$$

With $W = 100$ and $c = 1$: on 5 machines, $T = 20 + 5 = 25$ and the speed-up is 4. On 10 machines, $T = 10 + 10 = 20$, speed-up 5. On 20 machines, $T = 5 + 20 = 25$: the speed-up has fallen **back to 4**, and the extra 10 machines have made things worse. Setting the derivative $-W/n^2 + c$ to zero gives the best number of machines, $n = \sqrt{W/c}$, and the best speed-up, $\tfrac12\sqrt{W/c}$. Halving the communication cost (better networks, smarter division of work) helps more than buying machines.

::: viz plot x=1:40 y=0:12 | Speed-up of a 100-second task on x machines when each machine adds c seconds of communication. With c = 1, find the peak (x = 10, speed-up 5) and check that x = 5 and x = 20 both give a speed-up of 4. Then drag c down to 0.25 and watch the peak move to x = 20 with a speed-up of 10. Notice that the curve never comes close to the ideal straight line y = x.
y = 100/(100/x + c*x)
param c = 1 [0.1, 4]
:::

The same limit appears for multi-core processors (in the lesson on GPUs and multicore and parallel systems): some work cannot be divided, and dividing work has a cost.

## Advantages and disadvantages
**Advantages**: enormous combined processing power and storage, often from cheap ordinary computers; **scalability**, since machines can be added as demand grows; **fault tolerance**, since the failure of one machine need not stop the system, and data can be copied (replicated) on several machines; resources such as files and printers can be shared across sites.

**Disadvantages**: the network is a bottleneck and a single point of weakness; communication overhead limits the speed-up; programs must be written so that the work can be divided; keeping data consistent across machines is hard; security is harder, because data travels across a network and many machines must be protected; the whole system is more complex to build, manage and debug.

Pause and predict: what is the difference between a distributed system and a multi-user system? (A multi-user system shares **one** computer among **many people**; a distributed system shares **one task** among **many computers**.)

# Real systems combine the types
Real devices nearly always combine several types. Being able to identify each type **and justify it** is the most common exam skill in this topic. Here are five worked identifications.

**A smartphone.** **Multi-tasking**: it runs many apps and background services apparently at once, using pre-emptive scheduling. **Single-user** in practice: one person uses it at a time (though it does keep the apps separated from each other as if they were different users, for security). Usually described as **not embedded**: although its OS is designed for one family of hardware, it is a general-purpose computer on which the user installs any application. Some of its components, such as the modem controller, run their own embedded real-time operating systems. Its OS is **soft real time** for audio and video.

**A car's engine management unit.** **Embedded**: built into the car with the dedicated job of controlling fuel injection and ignition, on a microcontroller with its program in flash memory. **Real time** (hard): the spark must fire at a precise point in each engine cycle, thousands of times a minute. **Multi-tasking**: it runs several periodic tasks (reading sensors, calculating timing, monitoring faults) under a priority-based scheduler. Not multi-user, not distributed (though the car's many controllers do communicate over a network).

**A university's student records server.** **Multi-user**: hundreds of staff and students access it at the same time, each with an account and permissions. Therefore **multi-tasking**. If the service runs across several servers with the load shared between them, it is also **distributed**.

**A film studio's render farm.** **Distributed**: the frames are divided between hundreds of networked machines, coordinated as one system, with failed frames reassigned. Each machine's own OS is multi-tasking.

**A pacemaker.** **Embedded** (built into a medical device with one function, minimal power use since the battery must last years) and **hard real time** (a missed beat could be fatal). Its tasks are fixed and tested exhaustively.

In each case the method is the same: for each of the five questions in the classification table, decide yes or no, and give the **feature of the system** that makes it so.

# How OCR examines this
Questions on types of operating system come in four shapes.

**1. Describe a type (1 to 3 marks).** "Describe what is meant by a real-time operating system." Give the defining property, then a supporting characteristic, then (if there is a mark left) an example: "An OS that guarantees to respond to inputs / complete processing within a set time frame (B1); used where a delay could be dangerous, so it uses priority-based pre-emptive scheduling and fast interrupt handling (B1); for example, an aircraft's flight control system (B1)."

**2. Identify and justify (2 to 4 marks).** "State two types of operating system that would be used in a self-driving car, justifying each." One mark for each type, one for each **justification tied to the car**: "real time, because the car must respond to an obstacle within a guaranteed time to brake safely; embedded, because the computer is built into the car with the dedicated purpose of controlling it." An example by itself is never a justification.

**3. Compare (2 to 4 marks).** "Explain the difference between a multi-tasking and a multi-user operating system." Make the comparison explicit, with both sides: processes versus people; one person running many programs versus many people sharing a computer.

**4. Discuss or recommend (6 to 9 marks).** "A hospital is choosing operating systems for its patient monitors and its records system. Discuss..." Organise by device. For each, identify the types, explain the characteristics needed, link them to the scenario (patient safety, many staff, confidentiality), and weigh at least one drawback or cost. Finish with a justified conclusion. Good answers use precise vocabulary: **guaranteed response time**, **deadline**, **time slice**, **access rights**, **dedicated function**, **limited resources**, **load balancing**, **transparency**, **fault tolerance**.

The trap in every question type is a description that would fit any operating system ("it manages memory and runs programs"). Each sentence should say something that is true of **this** type and not of the others.

# Worked examples
::: example d1 | Describing an embedded operating system
Describe **three** characteristics of an embedded operating system. [3]
--- solution
Any three of the following, each with its reason, for B1 each:

- It is designed for a **dedicated, specific purpose** inside a larger device (for example a washing machine), so it runs a small fixed set of tasks and the user cannot install other applications.
- It runs on **limited hardware** (a low-power microcontroller with little RAM, program in ROM or flash), so the OS must be **small and efficient**.
- It is designed for **low power consumption**, because many embedded devices run on batteries or must not overheat.
- It must be **very reliable**, often running for years without a restart; its fixed tasks allow thorough testing.
- It is often **difficult or impossible to update** once the device is made.
- It often has a **limited or no user interface** (buttons, LEDs, a small display).

A bare list ("small, cheap, reliable") would score at most one mark: each characteristic needs to be stated clearly enough to show what it means.
:::

::: example d2 | Multi-tasking versus multi-user
(a) Explain the difference between a multi-tasking operating system and a multi-user operating system. (b) Explain why a multi-user operating system must also be multi-tasking. (c) Describe two features a multi-user operating system needs that a single-user one does not. [7]
--- solution
**(a)** A multi-tasking OS runs **several programs (processes) apparently at the same time**, by giving each a time slice on the processor in turn (B1). A multi-user OS allows **several users to use the same computer at the same time**, for example from separate terminals (B1). So multi-tasking is about many processes; multi-user is about many people: a personal laptop is multi-tasking but single-user (B1).

**(b)** Each user needs at least one process running for them, and they are all being served at the same time, so the OS must run several processes concurrently, sharing the processor using time slicing: that is multi-tasking (B1 B1).

**(c)** Any two, B1 each: **user accounts and authentication**, so the OS knows who each user is; **access rights / permissions** on files so that users cannot read or change each other's data; **memory protection** between different users' processes; a **scheduling algorithm that is fair between users** so that no user's processes starve; **quotas** on disk space.
:::

::: example d2 | Checking a real-time deadline
A car's anti-lock braking controller samples each wheel's speed sensor every 2 ms. When it detects a wheel locking it must reduce the brake pressure within 10 ms. The ISR and calculation take at most 3 ms and the valve takes at most 4 ms to open. (a) Find the worst-case response time and decide whether the deadline is always met. (b) Explain why the **average** response time is not the right measure. (c) Explain why the controller's OS would not use round robin scheduling for these tasks. [6]
--- solution
**(a)** Worst case: the wheel starts to lock just after a sample, so detection waits up to 2 ms for the next sample (M1). Then up to 3 ms for the ISR and calculation and up to 4 ms for the valve. Worst case $= 2 + 3 + 4 = 9$ ms (A1), which is within the 10 ms deadline, so the deadline is **always** met, with 1 ms to spare (A1).

**(b)** This is a **hard** real-time system: a single missed deadline could cause a crash, so what matters is that **every** response is within the deadline, which is guaranteed only by the worst case (B1). An average of, say, 6 ms would allow some responses to be well over 10 ms.

**(c)** Round robin gives every task a turn in a fixed order regardless of urgency, so the braking task might have to wait for the time slices of every other task in the queue (B1); a real-time OS needs **priority-based pre-emptive** scheduling, so that the braking task runs **immediately** when it becomes ready (B1).
:::

::: example d3 | The limits of a distributed system
A data analysis job takes 400 seconds on one computer. On a distributed system of $n$ computers, the time is modelled as $T(n) = \dfrac{400}{n} + 4n$ seconds. (a) Find the time and the speed-up on 4 computers and on 25 computers. (b) Find the number of computers that minimises $T(n)$, and the best speed-up. (c) Give two reasons, other than communication, why the real speed-up might be lower than the model predicts. [8]
--- solution
**(a)** $T(4) = 100 + 16 = 116$ s; speed-up $400/116 \approx 3.45$ (M1 A1). $T(25) = 16 + 100 = 116$ s; speed-up also $\approx 3.45$ (A1). Six times as many machines give exactly the same time.

**(b)** $T'(n) = -400/n^2 + 4 = 0$ gives $n^2 = 100$, $n = 10$ (M1). $T(10) = 40 + 40 = 80$ s, a speed-up of $400/80 = 5$ (A1). (Check with the general result: $\tfrac12\sqrt{W/c} = \tfrac12\sqrt{400/4} = 5$.)

**(c)** Any two, B1 each: some of the job **cannot be divided** and must run on one machine (for example reading the input or combining the results); the machines may not be equally fast or equally loaded, so everyone waits for the **slowest**; a machine may **fail**, and its share has to be redone; machines may compete for a shared resource such as the network or a central database.
:::

::: example d3 | Recommending operating systems for a scenario
A hospital uses (i) bedside monitors that track each patient's heart rate and sound an alarm within one second of a dangerous change, and (ii) a records system used by 300 staff at once across the hospital. Discuss the types of operating system that suit each. [9]
--- solution
A strong answer is organised by device and ties every point to the scenario.

**Bedside monitors.** They are **embedded** systems: the computer is built into the monitor with the single dedicated purpose of monitoring and alarming, running on limited hardware with its software in flash memory, so the OS should be small, efficient and extremely reliable, since it may run for months without a restart (B1 B1). The OS must be **real time**, and **hard** real time, because the alarm **must** sound within one second of a dangerous change; a late alarm could cost a life (B1). So it would use priority-based pre-emptive scheduling, with the alarm task at the highest priority, fast interrupt handling from the sensors, and no features with unpredictable timing such as paging to disk (B1). A drawback is that the monitors are hard to update, so any software fault must be found by thorough testing before release (B1).

**Records system.** It is **multi-user**: 300 staff use it at the same time, so it needs user accounts with authentication and access rights, so that, for example, only clinical staff can see medical notes, which matters because the data is confidential (B1). It is therefore **multi-tasking**, with a fair scheduler (such as MLFQ or round robin) so that every member of staff gets a quick response and no one's request starves (B1). It could be **distributed** across several servers, sharing the load and providing fault tolerance so that the records are still available if one server fails; but that adds cost, complexity and network security risks (B1).

**Conclusion.** The two devices need opposite priorities: the monitors need guaranteed timing and reliability on minimal hardware (embedded, hard real time), while the records system needs fairness, security and availability for many users (multi-user and multi-tasking, ideally distributed for fault tolerance) (B1).
:::

::: stretch | Rate monotonic scheduling and its limit
Periodic tasks each have a period $T_i$ (also the deadline) and execution time $C_i$. Rate monotonic (RM) scheduling gives higher fixed priority to shorter periods. Earliest deadline first (EDF) always runs the ready task whose current deadline is soonest. Liu and Layland (1973) proved that RM meets every deadline if the total utilisation satisfies $U \le n\left(2^{1/n} - 1\right)$, where $n$ is the number of tasks, and that EDF meets every deadline whenever $U \le 1$.

(a) Evaluate the RM bound for $n = 1, 2, 3$ and its limit as $n \to \infty$.

(b) The tasks in the lesson, T1 (4, 1), T2 (6, 2), T3 (12, 3), have $U = 5/6$. Is the RM test passed? What does the lesson's trace show, and what does that tell you about the test?

(c) Tasks A (period 4, execution 2) and B (period 6, execution 3). Find $U$. Trace RM over 0 to 12 and show that B misses a deadline. Then trace EDF (ties go to the job released earlier) and show that every deadline is met.
--- solution
**(a)** $n = 1$: $1(2 - 1) = 1$. $n = 2$: $2(\sqrt2 - 1) \approx 0.828$. $n = 3$: $3(2^{1/3} - 1) \approx 0.780$. As $n \to \infty$, write $2^{1/n} = e^{(\ln 2)/n} = 1 + \frac{\ln 2}{n} + O(1/n^2)$, so $n(2^{1/n} - 1) \to \ln 2 \approx 0.693$.

**(b)** $U = 0.833 > 0.780$, so the test is **not** passed. Yet the trace showed every deadline met. So the test is **sufficient but not necessary**: passing it guarantees success; failing it means only that you must check another way (for example by tracing one full cycle of length equal to the lowest common multiple of the periods, here 12).

**(c)** $U = \tfrac24 + \tfrac36 = 1$. (Above even the $n = 2$ RM bound of 0.828.)

RM: A has the shorter period, so the higher priority. Time 0: A runs 0 to 2. B runs 2 to 4 (2 of its 3 units). Time 4: A is released and pre-empts B; A runs 4 to 6. At time 6, B's deadline arrives with 1 unit still to do: **B misses its deadline at 6**.

EDF: Time 0: A (deadline 4) before B (deadline 6): A runs 0 to 2, B runs 2 to 4. Time 4: A's new job has deadline 8 and B's has deadline 6, so **B continues**, 4 to 5, finishing at 5 before its deadline of 6. A runs 5 to 7 (deadline 8, met). Time 6: B's second job (deadline 12) runs 7 to 8. Time 8: A's third job (deadline 12) and B (deadline 12) tie; the earlier release, B, runs 8 to 10, finishing before 12. A runs 10 to 12, finishing at 12, exactly on its deadline. All deadlines met, and the processor is never idle, as $U = 1$ requires.

The lesson: fixed priorities are simple and predictable, but at high utilisation a dynamic policy that looks at actual deadlines can succeed where they fail. Real RTOSs offer both, and designers keep $U$ well below 1 to leave a safety margin.
:::

# Common mistakes
- Defining a real-time OS as "fast" or "responds instantly". It **guarantees** a response within a **set time**; predictability, not raw speed.
- Saying a multi-tasking OS runs programs "at the same time" without "apparently" or "by time slicing" on a single core.
- Confusing multi-tasking (many processes) with multi-user (many people). A laptop is multi-tasking and single-user.
- Confusing distributed (one task, many computers) with multi-user (one computer, many people), or with simply being on a network.
- Giving an example as a justification. "Embedded, because it is a washing machine" earns nothing; "embedded, because the computer is built into the washing machine with the dedicated function of controlling the wash cycle" does.
- Claiming an embedded system has no operating system at all, or that it "has no processor". Very simple ones may have only a control loop, but larger ones run full embedded RTOSs; all have a processor.
- Saying that adding computers to a distributed system always makes it faster. Communication overhead limits, and can reverse, the speed-up.
- Describing generic OS functions ("manages memory, provides an interface") when asked about a specific type.

# Exam technique
- Learn a one-sentence definition of each type, built around its key phrase: **time slicing** (multi-tasking), **several users at the same time** (multi-user), **guaranteed time frame** (real time), **dedicated function in a larger device** (embedded), **task spread across networked computers appearing as one** (distributed).
- For identification questions, write "Type, because feature of the scenario". One sentence per type.
- In discussion questions, use the scenario's own words (patients, staff, users, sensors, deadlines), and include at least one drawback.
- If a device clearly fits two types, say so: examiners usually accept any justified type, and naming the overlap (embedded and real time) shows understanding.
- When a question mentions safety, think **hard real time**; when it mentions many people, think **multi-user** and **security**; when it mentions limited power or a built-in computer, think **embedded**; when it mentions huge computation or many servers, think **distributed**.

# Board notes
- **OCR H446** lists exactly five types in 1.2.1 (e): distributed, embedded, multi-tasking, multi-user and real time. Hard, firm and soft real time, and the scheduling theory in the stretch problem, go beyond the specification but help with discussion questions.
- **AQA 7517** does not list types of operating system in the same way; it covers the role of the operating system, so this list of five types is mainly an OCR requirement.
- **Cambridge International 9618** covers multi-tasking through process management (process states and scheduling routines) rather than through a list of operating system types.
- At university, distributed systems become a course of their own (for example the Cambridge Part IB Concurrent and Distributed Systems course), where consistency, consensus and failure are studied rigorously; real-time scheduling, including Liu and Layland's result, appears in embedded systems courses.

# Connections
- **Interrupts and scheduling algorithms** (the previous lesson): multi-tasking and multi-user systems depend on pre-emptive scheduling; real-time systems need priority-based scheduling with guaranteed responses.
- **Operating systems and memory management**: multi-tasking needs memory protection and virtual memory; real-time systems avoid paging because of its unpredictable timing.
- **GPUs, multicore and parallel systems** (1.1.2): distributed systems are parallel processing across machines, with the same limit that not all work can be divided and that coordination costs time.
- **BIOS, device drivers and virtual machines** (1.2.1 (f) to (h)): embedded systems are where firmware matters most, and virtual machines let one server act as several, each with its own operating system.
- **Networks** (1.3.3): distributed systems rely on network protocols; client-server and peer-to-peer models are close relatives.

# Summary
- The type of an OS states its main design priorities, and one real system is often several types.
- **Multi-tasking**: several processes apparently at the same time, by **time slicing** with pre-emptive scheduling; improves processor use, but each process gets only a share.
- **Multi-user**: several **users** share one computer at the same time; needs fair scheduling (no starvation), **user accounts**, **access rights**, memory protection and quotas. Multi-user implies multi-tasking.
- **Real time**: responses within a **guaranteed time**; predictability via priority-based pre-emptive scheduling, fast bounded interrupt handling, no unpredictable features, redundancy. **Hard** (missed deadline is failure), **firm** (late result worthless), **soft** (late result degraded). Judge by the **worst case**.
- **Embedded**: built into a larger device for a **dedicated function**; limited hardware, small and efficient, low power, very reliable, hard to update, often also real time.
- **Distributed**: one task spread across **several networked computers** that appear as one; scalable and fault tolerant, but limited by communication: $T(n) = W/n + cn$, best at $n = \sqrt{W/c}$.

# Sources
- OCR, A level Computer Science specification H446, Component 01, section 1.2.1 (e): distributed, embedded, multi-tasking, multi-user and real time operating systems.
- Physics and Maths Tutor, OCR A level Computer Science notes, 1.2.1 Systems Software (advanced), section on types of operating system, for OCR's framing of each type (including the reactor control rods and self-driving car examples of real time).
- Craig 'n' Dave, OCR A level (H046-H446) SLR4 video series on systems software (craigndave.org).
- R. Arpaci-Dusseau and A. Arpaci-Dusseau, *Operating Systems: Three Easy Pieces*: chapter 7 (scheduling: introduction) for time sharing and response time, and the chapter "Distributed Systems" (chapter 48) for communication, failure and why distributed systems are hard.
- C. L. Liu and J. W. Layland, "Scheduling algorithms for multiprogramming in a hard-real-time environment", *Journal of the ACM* 20(1), 1973, for rate monotonic and earliest deadline first scheduling and the utilisation bound.
- Isaac Computer Science (now Ada Computer Science), topic pages on operating systems.
- Every schedule, utilisation, bound and speed-up in this lesson was computed with Python simulations, and the programs shown were run.

# Retrieval
Q: What is a multi-tasking operating system?
A: One that runs several processes apparently at the same time by giving each a time slice on the processor in turn.

Q: What is a multi-user operating system?
A: One that allows several users to use the same computer's resources at the same time, each appearing to have it to themselves.

Q: Name three features a multi-user OS needs for security.
A: User accounts with authentication, access rights (permissions) on files, and memory protection between processes.

Q: What is the defining property of a real-time operating system?
A: It guarantees to respond to inputs, or complete tasks, within a set time frame (a bounded, predictable response).

Q: Distinguish hard and soft real time.
A: Hard: a missed deadline is a system failure. Soft: missing a deadline degrades quality, but the late result still has some value.

Q: Give four characteristics of an embedded OS.
A: Dedicated function in a larger device; limited hardware so small and efficient; low power; very reliable and hard to update.

Q: What is a distributed operating system?
A: One that spreads a task across several networked computers and makes them appear to the user as a single computer.

Q: Why does adding machines to a distributed system eventually stop helping?
A: Each machine adds communication and coordination overhead, which eventually outweighs the saving in computation per machine.

Q: Why does a real-time OS avoid virtual memory paging?
A: A page fault takes an unpredictable time, which would make response times impossible to guarantee.

Q: In the model T(n) = W/n + cn, what number of machines is best?
A: n = √(W/c), giving a speed-up of ½√(W/c).

# Questions
::: q mcq d1 id=tos-01 sec=1
Which best describes what the "type" of an operating system tells you?
- [ ] The make of processor it runs on
- [x] The main design priorities it has been built around, such as guaranteed timing or many users
- [ ] Which programming language it was written in
- [ ] Whether it has a graphical user interface
--- explanation
Types (multi-user, real time, embedded and so on) describe what the OS is **designed to achieve**. The processor make, the implementation language and the style of interface are not what the OCR types classify.
:::

::: q mcq d2 id=tos-02 sec=2
A school's file server is used by 200 pupils at once, and its work is shared across three linked servers that appear as one. Which pair of types describes it best?
- [ ] Embedded and real time
- [x] Multi-user and distributed
- [ ] Real time and multi-user
- [ ] Embedded and distributed
--- explanation
Many people at once: **multi-user**. One system spread across several networked machines: **distributed**. Nothing suggests guaranteed timing (real time) or a dedicated device (embedded).
:::

::: q mcq d1 id=tos-03 sec=3
How does a multi-tasking operating system on a single-core processor appear to run several programs at once?
- [ ] It runs each program on a separate processor
- [ ] It runs every program at the same instant using the ALU
- [x] It gives each process a short time slice in turn, switching very quickly
- [ ] It runs the programs one after another, each to completion
--- explanation
**Time slicing** creates the illusion of simultaneity. A single core executes one process at a time; running each to completion is single-tasking batch processing.
:::

::: q numeric d2 id=tos-04 sec=3 answer=8 tol=0
Four processor-heavy jobs, each needing 2 seconds of processor time, are started together on one core under round robin with a very small time slice. Ignoring switching time, after about how many seconds do they all finish?
--- explanation
Each gets a quarter of the processor, so each takes about $4 \times 2 =$ **8** seconds; the total work is 8 seconds and none finishes much before the end.
:::

::: q mcq d2 id=tos-05 sec=3
Why can multi-tasking make better use of the processor even for one user?
- [ ] Each process runs faster when others are present
- [x] While one process is blocked waiting for input or output, another can use the processor
- [ ] It removes the need for context switches
- [ ] It doubles the clock speed
--- explanation
Processes spend much of their time **blocked**; multi-tasking fills those gaps. Individual processes do not speed up (each gets only a share), and multi-tasking **adds** context switches.
:::

::: q numeric d2 id=tos-06 sec=4 answer=392 tol=0
A multi-user system has 50 users, each with one process in a round robin queue with an 8 ms time slice. Ignoring switching time, what is the longest a user may wait, in ms, between one turn and the next?
--- explanation
The other 49 processes each have a slice: $49 \times 8 =$ **392** ms.
:::

::: q mcq d2 id=tos-07 sec=4
Which of these is needed in a multi-user operating system but not in a single-user one?
- [ ] A scheduler
- [ ] Device drivers
- [x] Access rights that stop users reading or changing each other's files
- [ ] An interrupt service routine for the keyboard
--- explanation
**Access rights** (with accounts and authentication) separate users. Schedulers, drivers and ISRs are needed by any modern OS, single-user or not.
:::

::: q mcq d1 id=tos-08 sec=5
Which statement best describes a real-time operating system?
- [ ] It runs faster than any other type of operating system
- [ ] It always uses first come first served scheduling
- [x] It guarantees to respond to inputs within a set time
- [ ] It can only run on supercomputers
--- explanation
The key property is a **guaranteed, bounded** response time. Real time is about predictability rather than speed; FCFS cannot guarantee response times; RTOSs often run on small microcontrollers.
:::

::: q numeric d2 id=tos-09 sec=5 answer=14 tol=0
An airbag controller detects a crash at its next sensor reading (taken every 1 ms), then needs at most 3 ms for its ISR and decision, and the igniter needs at most 10 ms. What is the worst-case response time in ms?
--- explanation
$1 + 3 + 10 =$ **14** ms. The worst case assumes the crash happens just after a reading.
:::

::: q numeric d3 id=tos-10 sec=5 answer=0.833 tol=0.002
Three periodic tasks have (period, execution time) of (4, 1), (6, 2) and (12, 3). What is their total processor utilisation, to 3 decimal places?
--- explanation
$U = 1/4 + 2/6 + 3/12 = 5/6 \approx$ **0.833**. Over each 12-unit cycle the processor is idle for 2 units.
:::

::: q mcq d2 id=tos-11 sec=6
Which feature is typical of an embedded operating system?
- [ ] It allows users to install any application they choose
- [x] It is small and efficient because it runs on limited hardware with a dedicated function
- [ ] It requires a large hard disk for virtual memory
- [ ] It is designed for many users at once
--- explanation
Embedded OSs are **small**, run on **limited hardware**, and serve a **dedicated** purpose. User-installed apps, large disks and many users are features of general-purpose systems.
:::

::: q mcq d3 id=tos-12 sec=6
The thermostat program in the lesson switches the heater on below 19.5 and off above 20.5. Readings 19.0, 19.8, 20.6, 20.0, 19.4 arrive one per second. What is the heater's state after each reading?
- [ ] ON, off, off, off, ON
- [x] ON, ON, off, off, ON
- [ ] ON, ON, off, ON, ON
- [ ] off, ON, off, off, ON
--- explanation
19.0 is below 19.5: **ON**. 19.8 is in the band: stays **ON**. 20.6 is above 20.5: **off**. 20.0 is in the band: stays **off**. 19.4 is below 19.5: **ON**. The first option forgets that the band keeps the previous state.
:::

::: q mcq d2 id=tos-13 sec=7
What does "transparency" mean in a distributed operating system?
- [ ] All data is encrypted so it cannot be read in transit
- [x] Users do not need to know which machine is doing the work or where data is stored
- [ ] Every machine's screen shows the same output
- [ ] The source code is open for anyone to read
--- explanation
Transparency means the many machines **appear as one system**. Encryption, shared screens and open source are unrelated ideas.
:::

::: q numeric d2 id=tos-14 sec=7 answer=4 tol=0.01
A task takes 100 s on one machine. On $n$ machines it takes $100/n + n$ seconds. What is the speed-up on 20 machines?
--- explanation
$T(20) = 5 + 20 = 25$ s; speed-up $= 100/25 =$ **4**, the same as on 5 machines, and below the best of 5 at $n = 10$.
:::

::: q numeric d3 id=tos-15 sec=7 answer=20 tol=0
In the model $T(n) = W/n + cn$ with $W = 400$ and $c = 1$, how many machines minimise the time?
--- explanation
$n = \sqrt{W/c} = \sqrt{400} =$ **20**. Then $T = 20 + 20 = 40$ s, a speed-up of 10.
:::

::: q mcq d2 id=tos-16 sec=8
A car's engine management unit controls ignition timing using a microcontroller with its program in flash memory. Which pair of types fits best?
- [ ] Multi-user and distributed
- [ ] Distributed and real time
- [x] Embedded and real time
- [ ] Multi-user and embedded
--- explanation
Built into the car with a dedicated function on limited hardware: **embedded**. The spark must fire at a precise moment every cycle: **real time**. It has no users logging in and is not one task spread across networked computers.
:::

::: q written d2 id=tos-17 sec=3 marks=4
Explain the difference between a multi-tasking operating system and a multi-user operating system, giving an example of a system that is multi-tasking but not multi-user.
--- markscheme
- B1 Multi-tasking: runs several processes / programs apparently at the same time.
- B1 by time slicing: each process is given processor time in turn, switching quickly.
- B1 Multi-user: several users can use the same computer / its resources at the same time (e.g. from different terminals).
- B1 Example with reason: a personal laptop / desktop / smartphone used by one person running several applications.
--- model
A multi-tasking operating system allows several processes to run apparently at the same time: the scheduler gives each process a short time slice on the processor in turn and switches so quickly that they all seem to run at once. A multi-user operating system allows several users to use the same computer and its resources at the same time, for example many staff logged in to one server from their own terminals, each appearing to have the machine to themselves. A personal laptop used by one person who is running a browser, a music player and a word processor at once is multi-tasking but not multi-user.
--- explanation
Both definitions must be distinct, and the example needs its reason (one user, many programs).
:::

::: q written d3 id=tos-18 sec=5 marks=6
A company is designing the control system for a self-driving car. Explain why the car needs a real-time operating system, and describe features the operating system must have to meet this need.
--- markscheme
- B1 The car must respond to events (an obstacle, a pedestrian, a change in traffic lights) within a guaranteed time...
- B1 ...because a late response could cause a collision / injury: it is a hard real-time (safety-critical) system.
- B1 Priority-based pre-emptive scheduling, so the most urgent task (e.g. braking) runs immediately.
- B1 Fast, bounded interrupt handling for sensor inputs.
- B1 Deterministic operations / known worst-case times; avoids features with unpredictable timing such as paging to disk.
- B1 Redundancy / fail-safe design, e.g. duplicated sensors and processors, spare processing capacity.
--- model
A self-driving car must react to events such as a pedestrian stepping into the road within a guaranteed time; if the response is late the car may not stop in time, so a missed deadline could cause injury or death. This makes it a hard real-time system. Its operating system must schedule tasks by priority and pre-emptively, so that a high-priority task such as emergency braking runs the instant it is needed, interrupting anything less urgent. It must handle interrupts from the cameras and sensors quickly and within a known maximum time. Every OS operation must have a known worst-case time, so features with unpredictable timing, such as paging to disk, are avoided. Finally it should include redundancy, such as duplicated sensors and processors, and spare processing capacity, so that a failure or a sudden burst of events does not cause a deadline to be missed.
--- explanation
Two marks for the need (guaranteed time, and why lateness matters here), four for distinct features.
:::

::: q written d3 id=tos-19 sec=9 marks=6
A film studio renders each film on a distributed system of 500 computers. Discuss the advantages and disadvantages of using a distributed system for this task.
--- markscheme
- B1 The frames can be divided between machines and rendered at the same time, so the film is rendered far faster than on one computer.
- B1 Scalable: more machines can be added for bigger projects / deadlines.
- B1 Fault tolerant: if one machine fails its frames can be reassigned to another, so the job continues.
- B1 Communication / coordination overhead: data must be sent to and results collected from each machine, so speed-up is less than 500 times / network can become a bottleneck.
- B1 Complexity / cost: harder to set up, manage, debug and secure many machines; power and space costs.
- B1 Justified conclusion: rendering divides naturally into independent frames, so communication is small relative to computation and a distributed system is well suited.
--- model
Rendering divides naturally into frames that do not depend on each other, so a distributed system can give different frames to different machines and render hundreds at once, completing the film far faster than one computer could. The system is scalable, since more machines can be added when a project is larger or a deadline is tight, and fault tolerant: if a machine fails, the frames it was working on can simply be reassigned. However, the scene data must be sent to every machine and the finished frames collected, and this communication means the speed-up is less than 500 times; the network can become a bottleneck. Five hundred machines are also costly to buy, power, cool, manage and secure, and a fault in the coordination software can be hard to find. Overall, because each frame is a large, independent piece of work, the computation is large compared with the communication, so the advantages clearly outweigh the disadvantages for this task.
--- explanation
Marks need both sides tied to rendering, and a conclusion that uses the independence of the frames.
:::

::: q mcq d1 id=tos-20 sec=5 kind=detail
In which kind of real-time system is a result that arrives after its deadline worthless, but an occasional miss is tolerated?
- [ ] Hard
- [x] Firm
- [ ] Soft
- [ ] Batch
--- explanation
**Firm**: late results are discarded but occasional misses are survivable (a skipped video-call frame). Hard: any miss is a failure. Soft: late results still have some value. Batch is not real time.
:::

::: q mcq d2 id=tos-21 sec=5 kind=detail
In rate monotonic scheduling, which task is given the highest priority?
- [ ] The task with the longest execution time
- [x] The task with the shortest period
- [ ] The task that arrived first
- [ ] The task with the latest deadline
--- explanation
Rate monotonic: **shorter period, higher priority**, fixed in advance. "Soonest current deadline" would describe earliest deadline first, which is dynamic.
:::

::: q mcq d2 id=tos-22 sec=6 kind=detail
What is the name for the gap between the switch-on and switch-off temperatures in the thermostat program, which stops the heater switching rapidly?
- [ ] Latency
- [ ] Quantum
- [x] Hysteresis
- [ ] Jitter
--- explanation
**Hysteresis**. Latency is a delay before a response; a quantum is a time slice; jitter is variation in timing.
:::

::: q mcq d2 id=tos-23 sec=3 kind=detail
Which type of multi-tasking did early versions of Windows and the classic Mac OS use, in which one program in an infinite loop could freeze the whole computer?
- [ ] Pre-emptive multi-tasking
- [x] Co-operative multi-tasking
- [ ] Distributed multi-tasking
- [ ] Real-time multi-tasking
--- explanation
In **co-operative** multi-tasking each program must give the processor back voluntarily. Pre-emptive multi-tasking uses the timer interrupt to take it back, which prevents the freeze.
:::

::: q numeric d2 id=tos-24 sec=7 kind=detail answer=5 tol=0.01
In the lesson's model $T(n) = 100/n + n$, what is the best speed-up that can be achieved?
--- explanation
At $n = \sqrt{100/1} = 10$: $T = 10 + 10 = 20$, speed-up $100/20 =$ **5**, which equals $\tfrac12\sqrt{W/c}$.
:::

::: q mcq d2 id=tos-25 sec=8 kind=detail
Why is a smartphone usually described as multi-tasking but not multi-user?
- [ ] It cannot run more than one app at a time
- [x] It runs many apps and services apparently at once, but is used by one person at a time
- [ ] It has no scheduler
- [ ] It is a distributed system
--- explanation
Many processes at once for **one** person: multi-tasking, single-user. Phones certainly run many apps and have schedulers; being networked does not make a phone a distributed OS.
:::

::: q mcq d3 id=tos-26 sec=5 kind=detail
The Liu and Layland bound for rate monotonic scheduling of $n$ tasks is $n(2^{1/n} - 1)$. What value does it approach as $n$ grows very large?
- [ ] 0.5
- [x] about 0.693 ($\ln 2$)
- [ ] 0.828
- [ ] 1
--- explanation
$n(2^{1/n} - 1) \to \ln 2 \approx 0.693$. 0.828 is the value for $n = 2$; 1 is the bound for $n = 1$ and the EDF bound.
:::
