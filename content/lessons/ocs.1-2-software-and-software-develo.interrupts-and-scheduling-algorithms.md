---
id: ocs.1-2-software-and-software-develo.interrupts-and-scheduling-algorithms
title: Interrupts and scheduling algorithms
version: 1
updated: 2026-12-28
minutes: 110
---
# Objectives
- Explain what an interrupt is, give examples of hardware and software interrupts, and explain why interrupts are better than polling for most devices.
- Describe the role of an interrupt service routine (ISR) and exactly where interrupts are checked in the fetch-decode-execute cycle, including how the contents of the registers are saved on a stack and restored.
- Explain interrupt priorities and how a higher-priority interrupt can interrupt an ISR (nesting), tracing the stack at each point.
- Describe the process states (ready, running, blocked) and the job of the scheduler, and distinguish pre-emptive from non-pre-emptive scheduling.
- Describe and trace the five algorithms named by OCR: first come first served, round robin, shortest job first, shortest remaining time and multi-level feedback queues.
- Calculate waiting time, turnaround time and their averages from a Gantt chart, and use them to compare algorithms.
- Evaluate which algorithm suits a given situation, with precise reasons, in the style of OCR H446 Paper 1.

# Prerequisites
- The fetch-decode-execute cycle and the registers PC, MAR, MDR, CIR and ACC (see the lesson on CPU components).
- The purpose of an operating system and the idea of a process (see the lesson on operating systems and memory management).
- Stacks and queues as abstract data types: push and pop, enqueue and dequeue. A one-line reminder is given where each is used.

# Why interrupts and scheduling matter
Your phone is, at this moment, doing dozens of things at once. It is playing music, checking for messages, tracking your finger on the screen, keeping the clock correct and charging the battery. Yet it may have only a handful of processor cores, and each core can execute only one instruction at a time. Two ideas make this possible, and they are the subject of this lesson.

The first is the **interrupt**. A processor cannot afford to keep asking every device whether it needs something: it would spend most of its time asking. Instead, devices (and programs, and the processor's own hardware) send a **signal** that says "I need attention". The processor finishes what it is doing, deals with the request by running a short routine, and then carries on exactly where it left off. Interrupts are how the outside world gets the processor's attention.

The second is **scheduling**. Once many programs are loaded, something has to decide which one runs next and for how long. That something is the **scheduler**, a part of the operating system. Its decisions are the difference between a computer that feels instant and one that freezes every time a large file is saved. The scheduler's tool is, again, an interrupt: a **timer interrupt** fires regularly, hands control back to the operating system, and gives it the chance to switch to a different program.

The OCR A level Computer Science specification (H446), Component 01, section 1.2.1, asks for:

- (c) the need for and role of interrupts and interrupt service routines (ISRs), and their role within the fetch-decode-execute cycle;
- (d) scheduling: round robin, first come first served, multi-level feedback queues, shortest job first and shortest remaining time.

These appear on Paper 1 (Computer systems) as short "describe" and "explain" questions (2 to 4 marks), as traces where you complete a table or a Gantt chart, and inside longer evaluative questions (6 to 9 marks) where you must recommend an algorithm or an operating system design for a scenario. Interrupts also connect back to the processor topics: a question may ask how the fetch-decode-execute cycle changes when an interrupt arrives, and expect the registers by name.

Pause and predict: before reading on, suppose the processor checked for an interrupt in the middle of executing an instruction rather than at the end. What could go wrong?

# Interrupts: signals that demand attention
An **interrupt** is a signal sent to the processor, by hardware or software, indicating that an event needs the processor's attention. The processor may suspend its current task, deal with the event by running an **interrupt service routine**, and then resume the task it suspended.

Three things in that definition matter for marks. It is a **signal**. It comes from **hardware or software**. And it results in the **current task being suspended and later resumed**, not abandoned.

## Where interrupts come from
It helps to sort interrupts by where they come from.

**Hardware interrupts** are raised by devices, which send a signal along the interrupt request lines of the control bus.

- An **input device** has data ready: a key has been pressed, the mouse has moved, a network packet has arrived.
- An **output device** has finished: the printer has run out of paper or finished a page, so the next page of data can be sent.
- A **storage device** has completed a transfer: the disk has finished reading the block that a program asked for.
- A **power supply** warns that power is about to fail, giving the system a few milliseconds to save critical data.

**Timer (clock) interrupts** are raised by a hardware timer inside the computer at regular intervals, for example every 10 milliseconds. They are hardware interrupts, but they deserve their own heading because they are what makes pre-emptive scheduling possible: every tick, control returns to the operating system, which may decide that the current program's time is up.

**Software interrupts** are raised by a program. Some are deliberate: a program asks the operating system to do something on its behalf, such as open a file or print a line (this is called a **system call** and is often implemented with a special "trap" instruction). Others are raised when something goes wrong: an attempt to divide by zero, an attempt to access memory the program does not own, an invalid instruction, or a **page fault** when a page is not in RAM (see the memory management lesson). These error-driven software interrupts are often called **exceptions**.

## Why not just keep asking? Polling versus interrupts
The alternative to interrupts is **polling**: the processor repeatedly checks the status of each device in a loop ("Have you got data? Have you got data? Have you got data?").

Consider a keyboard. A fast typist presses about 10 keys per second. A modern processor executes billions of instructions per second. If the processor polled the keyboard continuously, virtually every check would find nothing, and all that processor time would be wasted. If instead it polled only now and then, a key press might be missed or noticed late.

With interrupts, the processor gets on with useful work and is only disturbed when there is something to do. So the **need for interrupts** can be put in one sentence that earns the mark: interrupts allow the processor to respond to events (often from devices much slower than it) **as soon as they happen**, **without wasting processor time** repeatedly checking devices that do not need attention.

Polling is not always wrong. If a device needs attention almost constantly, or a simple embedded controller has nothing else to do, a polling loop is simpler and has no overhead of saving and restoring registers. But for a general-purpose computer with many slow devices and many programs, interrupts win.

## An analogy, and its limits
A teacher marking books (the processor running a program) is interrupted when a pupil puts a hand up (an interrupt request). The teacher finishes the sentence being written (the current instruction), puts a finger on the place in the book (saves the registers), deals with the pupil (the ISR), then returns to the marked place (restores the registers). If the fire alarm sounds while the teacher is helping the pupil, the alarm wins (a higher-priority interrupt). The analogy fails in one useful way: a teacher can choose to ignore a hand for a long time, but a processor checks for interrupts after **every single instruction**, millions of times a second, so the delay is tiny.

# Interrupts and the fetch-decode-execute cycle
The processor does not stop in the middle of an instruction to deal with an interrupt. It checks for interrupts **at the end of each fetch-decode-execute cycle**, after the execute stage and before the next fetch.

When a device raises an interrupt, a bit is set in a special register, the **interrupt register** (sometimes called the interrupt flag register or interrupt status register); each bit or line corresponds to a type of interrupt. At the end of each cycle the processor examines this register.

- If **no interrupt** is waiting, or every waiting interrupt has a **lower priority** than the task currently running, the processor carries on and fetches the next instruction as normal.
- If an interrupt of **higher priority** than the current task is waiting, the processor services it.

Servicing an interrupt follows a fixed sequence. Learn it in order, because mark schemes award a mark per step.

1. The current instruction **completes** its execute stage.
2. The processor **checks the interrupt register** and finds a waiting interrupt of higher priority than the current task.
3. The **contents of the registers** (the PC, the accumulator, the status register and the other general-purpose registers, which together are called the **volatile environment** or **context**) are **pushed onto a stack** in memory. The PC is the vital one: it already holds the address of the next instruction of the interrupted program, because it was incremented during fetch.
4. The **address of the correct ISR** is loaded into the **PC**. The processor usually finds it in an **interrupt vector table**, a table in memory that holds the start address of the ISR for each type of interrupt.
5. The fetch-decode-execute cycle simply continues, but now it fetches the ISR's instructions, because that is where the PC points. The ISR runs.
6. When the ISR finishes, it checks whether further interrupts of higher priority than the interrupted task are waiting; if so they are serviced in turn.
7. Finally the saved values are **popped off the stack** and loaded back into the registers. The PC once more holds the address of the next instruction of the interrupted program, which carries on **exactly as if nothing had happened**.

Notice that there is nothing magic about step 5. The processor does not "switch into interrupt mode" to run the ISR; it just keeps fetching, decoding and executing, from a new address. Loading the PC with a new address is the same trick a branch instruction uses. The difference is that a branch is chosen by the program, while an interrupt is forced on it from outside, which is why the old register values must be saved first.

## Why a stack?
A **stack** is a last in, first out (LIFO) structure: the most recently pushed item is the first one popped. This is exactly the order needed when interrupts **nest**. If the user program is interrupted by a timer interrupt, and the timer's ISR is itself interrupted by a more urgent disk interrupt, then two sets of register values are saved: first the user program's, then the timer ISR's. When the disk ISR finishes, the processor must return to the timer ISR (the most recently saved), and only when that finishes to the user program. Last saved, first restored: a stack.

## Why save the registers at all?
Explained a second way, in terms of what would go wrong: the ISR uses the same registers as everyone else. If the ISR loads a value into the accumulator, the interrupted program's accumulator value is overwritten. If the ISR changes the PC (it must, to run at all), the processor would have no record of where the program was. Without saving the context, the interrupted program would resume with the wrong values in its registers, or not resume at all. Saving and restoring the registers is what allows the interrupted program to be **resumed** rather than **corrupted**.

Pause and predict: the PC is pushed onto the stack. Does it hold the address of the instruction that was just executed, or of the next one? Use what you know about when the PC is incremented.

## A model in Python
The program below models this precisely. Each routine is a list of instructions; each cycle executes one instruction; at the end of every cycle the model checks the waiting interrupts and services the highest-priority one only if it beats the current priority level (0 for the user program). Running it reproduces the trace in the next section.

```python
# Model of the FDE cycle with an interrupt check at the end of each cycle.
# Each routine is a list of instruction names; the last instruction of an ISR is RETURN.
ROUTINES = {
    'MAIN': ['I1', 'I2', 'I3', 'I4', 'I5', 'I6'],
    'TIMER': ['T1', 'T2', 'RETURN'],
    'DISK': ['D1', 'D2', 'D3', 'RETURN'],
}
PRIORITY = {'TIMER': 2, 'DISK': 3}
ARRIVALS = {1: 'TIMER', 3: 'DISK'}          # cycle number at which a device raises its interrupt

routine, pc, level = 'MAIN', 0, 0           # level 0 = the user program
stack, pending, cycle, log = [], [], 0, []
while True:
    cycle += 1
    instr = ROUTINES[routine][pc]; pc += 1  # fetch (PC incremented), decode, execute
    log.append(f'cycle {cycle}: {routine} executes {instr}')
    if cycle in ARRIVALS:
        pending.append(ARRIVALS[cycle]); log.append(f'          {ARRIVALS[cycle]} interrupt raised')
    if instr == 'RETURN':
        routine, pc, level = stack.pop(); log.append(f'          pop: resume {routine} at instruction {pc + 1}')
    elif routine == 'MAIN' and pc == len(ROUTINES['MAIN']) and not pending:
        break
    # end of cycle: check for an interrupt of higher priority than the current level
    if pending:
        best = max(pending, key=PRIORITY.get)
        if PRIORITY[best] > level:
            pending.remove(best); stack.append((routine, pc, level))
            log.append(f'          push ({routine}, next {pc + 1}); load {best} ISR; stack depth {len(stack)}')
            routine, pc, level = best, 0, PRIORITY[best]
print('\n'.join(log)); print('cycles', cycle)
```

The line `pc += 1` comes before the interrupt check, which is why the value pushed is "next 2" after instruction 1: the saved PC points at the instruction that has **not yet** run.

# Interrupt service routines, priorities and nesting
An **interrupt service routine (ISR)**, also called an interrupt handler, is a short piece of code, usually part of the operating system or a device driver, that deals with one particular type of interrupt. Each type of interrupt has its own ISR: the keyboard ISR reads the key code from the keyboard controller and places it in a buffer; the printer ISR sends the next block of data to the printer; the timer ISR updates the system clock and hands control to the scheduler; the power failure ISR saves critical data.

ISRs are kept **short** on purpose. While an ISR runs, interrupts of equal or lower priority wait, so a long ISR would make the whole system sluggish. A common design is for the ISR to do the urgent minimum (copy the data out of the device before it is overwritten) and leave the rest to an ordinary process that the scheduler runs later.

## Priorities
Not every interrupt is equally urgent. Each type of interrupt is given a **priority**. A typical ordering, from most to least urgent, is:

1. power failure and hardware failure (the system may be about to stop working at all);
2. program errors and exceptions (the program cannot continue until they are dealt with);
3. timer interrupts (the clock and scheduler must keep time);
4. input/output interrupts such as disk, keyboard, mouse and printer.

The exact ordering varies between systems and OCR does not prescribe one; what matters is the **rule**: an interrupt is serviced only if its priority is **higher than that of the task currently being executed**, which may itself be an ISR. An interrupt of equal or lower priority **waits** in the interrupt register (waiting interrupts are often described as being held in priority order, like a priority queue) until the processor is running something of lower priority.

The processor can also **disable** (mask) interrupts below a certain level while it does something critical, such as updating the stack during the save. Some interrupts, typically power failure, are **non-maskable**: they can never be ignored.

## Tracing nested interrupts
The trace below is the output of the Python model in the previous section. The user program (priority 0) is running when a timer interrupt (priority 2) arrives, and while the timer's ISR is running a disk interrupt (priority 3) arrives.

::: viz steps | Nested interrupts. The user program MAIN has priority 0, the timer ISR priority 2 and the disk ISR priority 3. At each step, before revealing it, say what is on top of the stack and which routine the PC points into. Notice that the disk interrupt interrupts the timer's ISR, and that the timer ISR resumes before MAIN does.
**Cycle 1.** MAIN executes I1. During the fetch the PC was incremented, so it now points at I2. The **timer** raises an interrupt: its bit is set in the interrupt register. Stack: empty.
--- step
**End of cycle 1: the check.** Waiting: timer (priority 2). Current level: 0. Since $2 > 0$, service it. **Push** MAIN's registers (PC pointing at I2). **Load the PC** with the timer ISR's start address from the vector table. Stack (top first): MAIN, next I2.
--- step
**Cycles 2 and 3.** The cycle carries on as normal, but fetches T1 and then T2 from the timer ISR. During cycle 3 the **disk** raises an interrupt.
--- step
**End of cycle 3: the check.** Waiting: disk (priority 3). Current level: 2 (the timer ISR). Since $3 > 2$, service it. **Push** the timer ISR's registers (pointing at its third instruction). Stack (top first): TIMER next 3, MAIN next I2. Depth 2.
--- step
**Cycles 4 to 7.** The disk ISR runs D1, D2, D3 and then RETURN. RETURN **pops** the top of the stack: the timer ISR's registers are restored. Stack: MAIN next I2.
--- step
**Cycle 8.** The timer ISR executes its RETURN. **Pop**: MAIN's registers are restored, PC points at I2. Stack: empty.
--- step
**Cycles 9 to 13.** MAIN runs I2 to I6, exactly as if it had never been interrupted. Total: 13 cycles, of which 6 were MAIN's own instructions and 7 were spent in ISRs.
:::

Now change one thing: suppose the second interrupt is a keyboard interrupt with priority **1**, raised in cycle 2, while the timer ISR (priority 2) is running. At the end of cycle 2 the check finds the keyboard waiting, but $1 < 2$, so it is **not** serviced: it waits. The timer ISR finishes (T2 in cycle 3, RETURN in cycle 4), MAIN's registers are popped, and at the end of cycle 4 the check runs again: now the current level is 0 and $1 > 0$, so MAIN's registers are pushed again and the keyboard ISR runs in cycles 5 to 7. MAIN finally executes I2 in **cycle 8**. Running the model with this change confirms every one of those numbers.

Pause and predict: in that second scenario, how many times in total are MAIN's registers pushed onto the stack? (Answer: twice, once for each interrupt, because the keyboard interrupt could not nest inside the timer ISR.)

## Interrupts and the operating system
The connection to scheduling is the timer. Every few milliseconds the timer interrupt fires; its ISR runs as part of the operating system, and the scheduler decides whether the current process should continue or another should take its turn. When the switch happens, the registers of the old process are saved (into its **process control block**, described next) and those of the new process are loaded. That operation, a **context switch**, is the same "save the registers, load new ones" idea as servicing an interrupt, applied to whole processes.

# Processes, states and the scheduler
A **process** is a program that is being executed: the code, together with its data, its allocated memory and the current values of its registers. If you open two copies of the same text editor, that is one program but two processes.

The operating system keeps a **process control block (PCB)** for each process. It records the process's identifier, its state, its priority, the saved values of its registers (including the PC) for when it is not running, the memory allocated to it and the files it has open. The PCB is what lets a process be stopped and later restarted.

## Process states
At any moment each process is in one of a small number of states.

- **Running**: its instructions are being executed by the processor. On a single-core processor, exactly one process is running at a time.
- **Ready**: it could run, and is waiting only for its turn on the processor. The ready processes are held in one or more **ready queues**.
- **Blocked** (also called **waiting** or suspended): it cannot run until some event happens, typically the completion of input or output. A process waiting for a disk read, or for the user to press a key, is blocked. Giving it the processor would be pointless.

There are also the moments of creation (**new**) and finishing (**terminated**).

::: viz svg | The process state diagram. Follow each arrow and name the event that causes it. Notice that a blocked process never goes straight back to running: when its input or output completes (signalled by an interrupt) it joins the ready queue and waits its turn. Notice also that the arrow from running back to ready exists only in pre-emptive scheduling.
<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif" font-size="13">
<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs>
<rect x="20" y="120" width="90" height="44" rx="22" fill="none" stroke="currentColor" stroke-width="2"/><text x="65" y="147" fill="currentColor" text-anchor="middle" font-weight="600">New</text>
<rect x="185" y="120" width="110" height="44" rx="22" fill="none" stroke="currentColor" stroke-width="2"/><text x="240" y="147" fill="currentColor" text-anchor="middle" font-weight="600">Ready</text>
<rect x="400" y="120" width="110" height="44" rx="22" fill="none" stroke="currentColor" stroke-width="2"/><text x="455" y="147" fill="currentColor" text-anchor="middle" font-weight="600">Running</text>
<rect x="290" y="236" width="110" height="44" rx="22" fill="none" stroke="currentColor" stroke-width="2"/><text x="345" y="263" fill="currentColor" text-anchor="middle" font-weight="600">Blocked</text>
<rect x="540" y="20" width="90" height="44" rx="22" fill="none" stroke="currentColor" stroke-width="2"/><text x="585" y="47" fill="currentColor" text-anchor="middle" font-weight="600">Terminated</text>
<line x1="110" y1="142" x2="183" y2="142" stroke="currentColor" stroke-width="2" marker-end="url(#ah)"/><text x="146" y="134" fill="currentColor" text-anchor="middle" font-size="11">admitted</text>
<path d="M295,130 Q347,85 400,130" fill="none" stroke="currentColor" stroke-width="2" marker-end="url(#ah)"/><text x="347" y="90" fill="currentColor" text-anchor="middle" font-size="11">dispatched by scheduler</text>
<path d="M400,156 Q347,196 295,156" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="6 4" marker-end="url(#ah)"/><text x="347" y="204" fill="currentColor" text-anchor="middle" font-size="11">pre-empted (time slice up)</text>
<line x1="470" y1="164" x2="392" y2="240" stroke="currentColor" stroke-width="2" marker-end="url(#ah)"/><text x="490" y="215" fill="currentColor" font-size="11">waits for I/O</text>
<line x1="300" y1="240" x2="250" y2="166" stroke="currentColor" stroke-width="2" marker-end="url(#ah)"/><text x="150" y="215" fill="currentColor" font-size="11">I/O complete (interrupt)</text>
<line x1="490" y1="120" x2="560" y2="66" stroke="currentColor" stroke-width="2" marker-end="url(#ah)"/><text x="470" y="88" fill="currentColor" font-size="11">exits</text>
</svg>
:::

## The scheduler and its aims
The **scheduler** is the part of the operating system that decides which ready process runs next, and (in pre-emptive systems) when the running process should be stopped. The part that actually performs the context switch is sometimes called the **dispatcher**. A good scheduler tries to:

- **maximise throughput**: complete as many jobs as possible in a given time;
- **be fair**: give every process a reasonable share of processor time;
- **minimise response time**: interactive users should see a reaction quickly;
- **avoid starvation**: no process should be left waiting forever;
- **keep the processor busy**: never leave it idle while there is a ready process;
- **respect priorities** where some jobs genuinely matter more.

These aims conflict. Running short jobs first maximises throughput but can starve long jobs. Switching very often gives quick responses but wastes time on context switches. Every algorithm below is a different compromise, and exam questions about choosing an algorithm are really asking which compromise fits the situation.

## Pre-emptive and non-pre-emptive
This distinction organises the five algorithms.

- In **non-pre-emptive** scheduling, once a process has the processor it keeps it until it **finishes** or **voluntarily gives it up** (for example by blocking for input or output). The scheduler cannot take the processor away. **First come first served** and **shortest job first** are non-pre-emptive.
- In **pre-emptive** scheduling, the operating system can **stop** a running process (using the timer interrupt) and move it back to the ready queue, so that another can run. **Round robin**, **shortest remaining time** and **multi-level feedback queues** are pre-emptive.

A memory hook: the two algorithms that are **simplest** to state (first come, shortest job) are the two that never interrupt anybody.

# Measuring a schedule
To compare algorithms we need numbers. For each process we know its **arrival time** (when it joins the ready queue) and its **burst time** (how much processor time it needs; also called its service time or run time). A schedule determines its **completion time**. From these:

$$\text{turnaround time} = \text{completion time} - \text{arrival time}$$

$$\text{waiting time} = \text{turnaround time} - \text{burst time}$$

**Turnaround time** is the total time from arriving to finishing. **Waiting time** is the part of that spent in the ready queue, not running. (Response time, the time from arrival until a process first runs, matters for interactive systems; we will use it when discussing round robin.) In this lesson processes do no input or output, so every moment between arrival and completion is either running or waiting, which is why the second formula holds.

Algorithms are usually compared by **average waiting time** or **average turnaround time** over all the processes. Since turnaround = waiting + burst, and the bursts are fixed whatever the schedule, the average turnaround is always the average waiting time plus the average burst. Any schedule that lowers one lowers the other by the same amount.

## The Gantt chart
A **Gantt chart** is a timeline of which process runs when. It is the single most useful tool for this topic: draw it first, read the completion times off it, then fill in the table. We will use the same four processes throughout, so that the algorithms can be compared fairly.

| Process | Arrival | Burst |
|---|---|---|
| P1 | 0 | 7 |
| P2 | 1 | 4 |
| P3 | 2 | 1 |
| P4 | 3 | 3 |

The total burst is $7 + 4 + 1 + 3 = 15$ units, and since there is never a gap with nothing ready, every algorithm finishes the last process at time 15. What changes is who waits.

Pause and predict: just by looking at the table, which process would you expect to suffer most if the processes were run in order of arrival? Which algorithm would treat P3 best?

## The tie-breaking conventions
Traces depend on small rules about ties, and examiners state them in the question when they matter. In this lesson:

- When two processes arrive at the same time, the one listed first goes first.
- In round robin, if a process arrives at the same moment that another's time slice ends, the **new arrival joins the queue first** and the pre-empted process joins behind it.
- In shortest remaining time, if a newly arrived process's burst **equals** the running process's remaining time, there is no pre-emption.

Always read the question's own conventions and follow them over these.

# First come first served
**First come first served (FCFS)**, also called first in, first out, runs processes **in the order they arrive**, each to completion. The ready queue is an ordinary queue: new processes are enqueued at the back, and the scheduler dequeues from the front. It is non-pre-emptive.

For the four processes: P1 arrives first and runs from 0 to 7. P2, P3 and P4 have all arrived by then and run in arrival order.

| Gantt | P1 | P2 | P3 | P4 |
|---|---|---|---|---|
| from-to | 0-7 | 7-11 | 11-12 | 12-15 |

| Process | Completion | Turnaround | Waiting |
|---|---|---|---|
| P1 | 7 | 7 | 0 |
| P2 | 11 | 10 | 6 |
| P3 | 12 | 10 | 9 |
| P4 | 15 | 12 | 9 |

Average waiting time $= (0 + 6 + 9 + 9) / 4 = 6.0$; average turnaround $= 39/4 = 9.75$.

Look at P3: it needs only 1 unit of processor time, but waits 9. That is the characteristic weakness of FCFS, called the **convoy effect**: short jobs get stuck behind a long one, like cars behind a tractor on a country lane. An extreme case: one job of 100 ms followed by three of 1 ms, all arriving together. Under FCFS they wait 0, 100, 101 and 102 ms: an average of $303/4 = 75.75$ ms. Run the three short jobs first and the waits are 0, 1, 2 and 3 ms, an average of 1.5 ms.

**Advantages**: very simple to implement and understand; very low overhead (no context switches except when a job ends); fair in the everyday sense that nobody can jump the queue; no starvation, because every job eventually reaches the front.

**Disadvantages**: short jobs can wait a long time behind long ones; it ignores priority entirely; it is poor for interactive systems, because one long job makes everyone else unresponsive.

**Suits**: simple batch systems where jobs are similar in length and response time does not matter.

## FCFS in OCR pseudocode
Because FCFS processes jobs strictly in order, its waiting times can be computed in one pass. Here it is in OCR's pseudocode style (arrays indexed from 0, jobs listed in arrival order):

```
procedure fcfsWaits(arrival, burst, n)
    time = 0
    total = 0
    for i = 0 to n - 1
        if time < arrival[i] then
            time = arrival[i]
        endif
        wait = time - arrival[i]
        print("Job " + str(i + 1) + " waits " + str(wait))
        total = total + wait
        time = time + burst[i]
    next i
    print("Average wait " + str(total / n))
endprocedure
```

The `if` handles a processor that is idle because the next job has not yet arrived. Translated directly into Python and run on our four processes, it prints waits 0, 6, 9 and 9 and an average of 6.0, matching the table:

```python
def fcfs_waits(arrival, burst, n):
    time = 0
    total = 0
    for i in range(n):
        if time < arrival[i]:
            time = arrival[i]
        wait = time - arrival[i]
        print("Job " + str(i + 1) + " waits " + str(wait))
        total = total + wait
        time = time + burst[i]
    print("Average wait " + str(total / n))

fcfs_waits([0, 1, 2, 3], [7, 4, 1, 3], 4)
```

# Round robin
**Round robin (RR)** gives each process in turn a fixed amount of processor time called a **time slice** or **quantum**. The ready queue is a circular queue. The scheduler takes the process at the front and runs it:

- if it **finishes** within its time slice, it leaves the system and the next process is taken;
- if its time slice **runs out** first, the timer interrupt fires, the process is **pre-empted**, and it goes to the **back** of the queue to wait for another turn.

Round robin is pre-emptive and is the basis of time-sharing: with a quantum of, say, 10 ms and a handful of processes, each gets the processor many times a second, so they all appear to run at the same time.

Here is round robin on the four processes with a quantum of 2 units, using the conventions above.

::: viz steps | Round robin with a time slice of 2 on P1 (0, 7), P2 (1, 4), P3 (2, 1), P4 (3, 3), written as (arrival, burst). Before each step, say which process is at the front of the queue and how long it will run. Notice at time 2 that the new arrivals P2 and P3 join the queue before the pre-empted P1.
**Time 0.** Only P1 has arrived. Queue: P1. P1 runs **0 to 2**; remaining 5.
--- step
**Time 2.** P2 (arrived at 1) and P3 (arrived at 2) join the queue, then the pre-empted P1 joins behind them. Queue: P2, P3, P1. P2 runs **2 to 4**; remaining 2.
--- step
**Time 4.** P4 (arrived at 3) joins, then P2. Queue: P3, P1, P4, P2. P3 needs only 1, so it runs **4 to 5** and **finishes at 5**.
--- step
**Time 5.** Queue: P1, P4, P2. P1 runs **5 to 7**; remaining 3. Queue becomes P4, P2, P1.
--- step
**Time 7.** P4 runs **7 to 9**; remaining 1. Queue: P2, P1, P4.
--- step
**Time 9.** P2 runs **9 to 11** and **finishes at 11**. Queue: P1, P4.
--- step
**Time 11.** P1 runs **11 to 13**; remaining 1. Queue: P4, P1. P4 runs **13 to 14** and **finishes at 14**.
--- step
**Time 14.** P1 runs **14 to 15** and **finishes at 15**. Waits: P1 $15 - 0 - 7 = 8$, P2 $11 - 1 - 4 = 6$, P3 $5 - 2 - 1 = 2$, P4 $14 - 3 - 3 = 8$. Average waiting time $24/4 = 6.0$.
:::

| Process | Completion | Turnaround | Waiting |
|---|---|---|---|
| P1 | 15 | 15 | 8 |
| P2 | 11 | 10 | 6 |
| P3 | 5 | 3 | 2 |
| P4 | 14 | 11 | 8 |

The average wait is 6.0, the same as FCFS here, but it is **distributed differently**: P3, the shortest job, now waits only 2 instead of 9, while the long job P1 waits 8 instead of 0. Round robin does not, in general, minimise average waiting time; what it gives is a **bounded response time**. With a quantum of 3 instead of 2 the completions are P1 15, P2 14, P3 7, P4 10 and the average wait rises to 6.25, which shows that the choice of quantum changes the outcome.

## Choosing the time slice
The size of the quantum is the key design decision, and a favourite exam point.

- If the quantum is **very large** (longer than any job), no job is ever pre-empted, and round robin becomes **FCFS**, with all of its convoy problems.
- If the quantum is **very small**, the system is very responsive, but each switch costs a **context switch**: saving one process's registers to its PCB and loading another's. That time does no useful work. If a switch takes $s$ ms and the quantum is $q$ ms, then of every $q + s$ ms, $s$ is overhead, so the fraction wasted is

$$\text{overhead} = \frac{s}{q + s}.$$

With $s = 1$ ms, a quantum of 4 ms wastes $1/5 = 20\%$ of the processor; a quantum of 19 ms wastes $1/20 = 5\%$; a quantum of 99 ms wastes $1\%$.

::: viz plot x=0:40 y=0:60 | Percentage of processor time lost to context switching against the time slice q (ms), for a switch time s (ms). With s = 1, read off q = 4 (20%) and q = 19 (5%). Then drag s up to 5 and find the slice needed to bring the waste back down to 20%: q = 20. Notice that the curve falls steeply at first, so a slice slightly bigger than the switch time already helps a lot, while beyond that the gains are small.
y = 100*s/(x+s)
param s = 1 [0.1, 10]
:::

There is also a cost at the other end. If $n$ processes are in the queue, a process that has just had its turn may wait for all the others before running again: up to $(n - 1)(q + s)$. With 10 processes, $q = 20$ ms and $s = 1$ ms, that is $9 \times 21 = 189$ ms, long enough for a user to notice a stutter. So the quantum is a balance: **long enough** that context-switch overhead is small, **short enough** that every process gets a turn frequently. Real systems choose a quantum of a few milliseconds to a few tens of milliseconds.

**Advantages**: every process gets a regular share, so no starvation; good, predictable response times, which suits interactive and multi-user systems; simple to implement with a queue and a timer.

**Disadvantages**: ignores priority; long jobs take much longer to complete than under FCFS, because they keep going to the back; overhead from frequent context switches; performance depends heavily on the choice of quantum.

**Suits**: time-sharing, interactive and multi-user systems where fairness and responsiveness matter.

Pause and predict: what happens under round robin if every process has a burst of exactly one quantum? (It behaves exactly like FCFS, with one context switch per job.)

# Shortest job first
**Shortest job first (SJF)**, also called shortest process next, chooses, whenever the processor becomes free, the ready process with the **smallest burst time**, and runs it **to completion**. The ready queue is ordered by burst time, shortest at the front. It is **non-pre-emptive**: once a job has started, even a much shorter newcomer has to wait.

On the four processes: at time 0 only P1 is ready, so it starts and runs to 7 (non-pre-emptive, so the later arrivals cannot stop it). At time 7, P2 (4), P3 (1) and P4 (3) are ready: the shortest is P3, which runs 7 to 8, then P4 runs 8 to 11, then P2 runs 11 to 15.

| Process | Completion | Turnaround | Waiting |
|---|---|---|---|
| P1 | 7 | 7 | 0 |
| P2 | 15 | 14 | 10 |
| P3 | 8 | 6 | 5 |
| P4 | 11 | 8 | 5 |

Average waiting time $= 20/4 = 5.0$, better than the 6.0 of FCFS and round robin. Average turnaround $= 35/4 = 8.75$.

## Why shortest first is optimal (when all jobs are present)
Here is the hardest idea in the topic, explained three ways.

**Numerically.** Take four jobs that are all waiting at time 0, with bursts 6, 2, 8 and 3. In the given order, the waits are 0, 6, 8 and 16: average $30/4 = 7.5$. In shortest first order (2, 3, 6, 8) the waits are 0, 2, 5 and 11: average $18/4 = 4.5$.

**Algebraically.** Suppose $n$ jobs, all present at time 0, are run in the order with bursts $b_1, b_2, \ldots, b_n$. Job $k$ waits for all the jobs before it, so its wait is $b_1 + b_2 + \cdots + b_{k-1}$. Adding up, burst $b_1$ is counted in the waits of jobs $2$ to $n$, that is $n - 1$ times; $b_2$ is counted $n - 2$ times; and in general

$$\text{total waiting time} = \sum_{k=1}^{n} (n - k)\, b_k.$$

The earliest job's burst is multiplied by the largest weight. To make the total as small as possible, the largest weights must go with the smallest bursts: put the shortest job first. (Check: $3(2) + 2(3) + 1(6) + 0(8) = 18$.)

**By exchange.** Take any order in which a longer job $L$ runs immediately before a shorter job $S$. Swap them. Every other job's wait is unchanged, because the two together still occupy the same stretch of time. $S$ now starts $L$ units earlier, and $L$ starts $S$ units later, so the total wait changes by $S - L < 0$. Every swap of an out-of-order neighbouring pair strictly improves the total, so the best order has no such pairs: it is sorted by burst time, shortest first.

This proof needs all jobs to be present at the start. With different arrival times, non-pre-emptive SJF is no longer guaranteed to be best, as the stretch problem shows.

## The two big problems
SJF has two practical problems, and exam questions nearly always want both.

1. **The burst time must be known in advance.** The operating system cannot see the future. In batch systems, users may be asked to state how long their job will run; in general-purpose systems, the OS can only **estimate** the next burst from the process's past behaviour (for example, a weighted average of its recent bursts). An inaccurate estimate gives an inaccurate schedule.
2. **Starvation.** If short jobs keep arriving, a long job may never reach the front of the queue. It is not refused; it is postponed indefinitely.

**Advantages**: minimises average waiting time (when the bursts are known and the jobs are present); high throughput, because many short jobs finish quickly.

**Disadvantages**: needs burst times in advance; long jobs can starve; non-pre-emptive, so a long job already running holds up urgent short ones.

**Suits**: batch processing systems, where run times are known or can be estimated well, and nobody is waiting interactively.

# Shortest remaining time
**Shortest remaining time (SRT)**, also called shortest remaining time first, is the **pre-emptive** version of SJF. The scheduler always runs the process with the **smallest remaining time** to completion. Whenever a new process arrives, its burst is compared with the **remaining** time of the running process; if the newcomer's is smaller, the running process is pre-empted and returned to the ready queue.

On the four processes:

- Time 0: only P1 (remaining 7). P1 runs.
- Time 1: P2 arrives with 4; P1 has 6 left. $4 < 6$, so **P2 pre-empts P1**.
- Time 2: P3 arrives with 1; P2 has 3 left. $1 < 3$, so **P3 pre-empts P2**, and finishes at 3.
- Time 3: P4 arrives with 3. Ready: P1 (6), P2 (3), P4 (3). The tie between P2 and P4 goes to the earlier arrival, P2, which runs 3 to 6.
- Time 6: P4 (3) beats P1 (6); P4 runs 6 to 9.
- Time 9: P1 runs 9 to 15.

| Gantt | P1 | P2 | P3 | P2 | P4 | P1 |
|---|---|---|---|---|---|---|
| from-to | 0-1 | 1-2 | 2-3 | 3-6 | 6-9 | 9-15 |

| Process | Completion | Turnaround | Waiting |
|---|---|---|---|
| P1 | 15 | 15 | 8 |
| P2 | 6 | 5 | 1 |
| P3 | 3 | 1 | 0 |
| P4 | 9 | 6 | 3 |

Average waiting time $= 12/4 = 3.0$; average turnaround $= 27/4 = 6.75$. This is the best of all the algorithms on this data. In fact, if burst times are known exactly and context switches are free, SRT gives the smallest possible average waiting time of any schedule: the exchange argument from SJF applies at every moment, since at every instant the job with least work left should be the one making progress.

Pause and predict: why is P1, which arrived first, the last to finish under SRT? What would happen to P1 if a new 2-unit job arrived every 2 units forever? (It would never run again: starvation.)

**Advantages**: the best average waiting and turnaround times; short jobs and newly arrived short jobs are dealt with very quickly; good throughput.

**Disadvantages**: needs the remaining time of every process, so needs burst times in advance (estimated in practice); **starvation** of long jobs is even more likely than with SJF, because long jobs can be interrupted repeatedly as well as overtaken; more context switches than SJF, and the overhead of comparing on every arrival.

**Suits**: batch systems where short jobs need fast turnaround and run times can be estimated.

# Multi-level feedback queues
The algorithms so far share a weakness: they need either knowledge we do not have (SJF and SRT need burst times) or they ignore information we could use (FCFS and round robin treat every process the same). **Multi-level feedback queues (MLFQ)** fix this by **learning** about each process from how it behaves, and adjusting its priority accordingly.

There are **several ready queues**, each with a different **priority**. Higher-priority queues usually have **shorter time slices**. The rules (as set out in chapter 8 of *Operating Systems: Three Easy Pieces*) are:

1. If process A is in a higher-priority queue than B, A runs and B does not.
2. Processes in the same queue share the processor round robin, using that queue's time slice.
3. A new process enters the **highest-priority** queue.
4. If a process uses up its whole time slice (allotment) at a level, it **moves down** one queue. A process that gives up the processor early, for example to wait for input, stays where it is.
5. After some fixed period, **all processes are moved back to the top queue** (a "priority boost").

The **feedback** is rule 4: the scheduler watches what each process does. A short or interactive process (one that runs briefly, then waits for the user) never uses its whole slice, so it stays near the top and gets a quick response. A long, processor-heavy process keeps using up its slices and sinks to the lower queues, where it runs when nothing more urgent needs the processor. Without knowing any burst times in advance, MLFQ ends up behaving rather like SJF for short jobs and like round robin for long ones.

Rule 5 deals with **starvation**: if many interactive processes keep the top queues busy, a long job at the bottom could wait forever; the periodic boost guarantees it a turn. It also helps a process whose behaviour changes, such as a long calculation that becomes interactive. Many systems also move a process **up** a level if it has waited a long time, which is called **ageing**.

The OSTEP book points out a trick that rule 4 must prevent: a process could use 99% of its slice, then do a trivial piece of input or output to give up the processor "early", and so stay at the top forever. Counting the total time used at each level, however the process gives up the processor, closes that loophole.

## A worked MLFQ trace
Three queues: Q0 (highest, quantum 2), Q1 (quantum 4) and Q2 (lowest, FCFS: no time limit). A pre-empted process goes to the back of its own queue and gets a fresh quantum at that level next time. Processes A (arrives 0, burst 10), B (0, 3), C (0, 1) and D (arrives 8, burst 2).

- Times 0 to 5, all in Q0. A runs 0 to 2, uses its full quantum, drops to Q1. B runs 2 to 4, drops to Q1. C runs 4 to 5 and finishes.
- Time 5: Q0 empty; Q1 holds A (8 left) then B (1 left). A runs from 5.
- Time 8: D arrives in Q0, which outranks Q1. A has run 3 of its 4 units; it is **pre-empted** and goes to the back of Q1 (behind B). D runs 8 to 10 and finishes.
- Time 10: B runs 10 to 11 and finishes.
- Time 11: A runs a fresh quantum, 11 to 15, uses it all and drops to **Q2** at time 15, then runs 15 to 16 and finishes.

| Process | Completion | Turnaround | Waiting |
|---|---|---|---|
| A | 16 | 16 | 6 |
| B | 11 | 11 | 8 |
| C | 5 | 5 | 4 |
| D | 10 | 2 | 0 |

D, the newly arrived short job, waits **0**: exactly the quick response an interactive process should get, achieved without anyone telling the scheduler that D was short. The average wait is $18/4 = 4.5$.

**Advantages**: favours short and interactive (input/output-bound) processes, giving good response times, without needing burst times in advance; adapts as processes change; can avoid starvation with priority boosting or ageing; very flexible, and widely used in real operating systems (variants appear in BSD Unix, Solaris and Windows).

**Disadvantages**: complex to implement; many settings to tune (number of queues, slice for each, boost period), and poor choices give poor performance; overhead of moving processes between queues; without boosting or ageing, low queues can starve.

**Suits**: general-purpose, interactive operating systems running a mix of short interactive and long processor-heavy jobs.

# Comparing the algorithms
On the same four processes:

| Algorithm | Type | Average wait | Average turnaround | P3's wait |
|---|---|---|---|---|
| FCFS | non-pre-emptive | 6.0 | 9.75 | 9 |
| Round robin, q = 2 | pre-emptive | 6.0 | 9.75 | 2 |
| Round robin, q = 3 | pre-emptive | 6.25 | 10.0 | 4 |
| SJF | non-pre-emptive | 5.0 | 8.75 | 5 |
| SRT | pre-emptive | 3.0 | 6.75 | 0 |

Read this table twice. First, for the averages: SRT is best, SJF next, FCFS and round robin behind. Second, for **who** pays: under SRT, P1 waits 8; under FCFS it waited 0. No algorithm is free; each decides who waits.

| Algorithm | Needs burst times? | Can starve? | Main strength | Main weakness |
|---|---|---|---|---|
| FCFS | No | No | Simple, low overhead | Convoy effect |
| Round robin | No | No | Fair, responsive | Long jobs slow; quantum choice |
| SJF | Yes | Yes (long jobs) | Low average wait | Needs future knowledge |
| SRT | Yes | Yes (long jobs) | Lowest average wait | Starvation, overhead |
| MLFQ | No (learns) | Only without boost or ageing | Adapts, favours interactive jobs | Complex to tune |

## A simulator you can run
The functions below implement FCFS and round robin with the tie-breaking rules used here. They produced the round robin figures in this lesson (the same program, extended with SJF, SRT and MLFQ, produced every other table). Try changing the quantum, or adding a fifth process, and predict the result before you run it.

```python
from collections import deque

def fcfs(procs):
    t, done = 0, {}
    for name, arr, burst in sorted(procs, key=lambda p: p[1]):
        t = max(t, arr) + burst
        done[name] = t
    return done

def round_robin(procs, q):
    procs = sorted(procs, key=lambda p: p[1])
    rem = {name: burst for name, arr, burst in procs}
    t, i, queue, done = 0, 0, deque(), {}
    while len(done) < len(procs):
        while i < len(procs) and procs[i][1] <= t:
            queue.append(procs[i][0]); i += 1
        if not queue:                      # processor idle until the next arrival
            t = procs[i][1]; continue
        name = queue.popleft()
        run = min(q, rem[name])
        t += run; rem[name] -= run
        while i < len(procs) and procs[i][1] <= t:   # arrivals join before the pre-empted job
            queue.append(procs[i][0]); i += 1
        if rem[name] == 0:
            done[name] = t
        else:
            queue.append(name)
    return done

def average_wait(procs, done):
    return sum(done[n] - arr - burst for n, arr, burst in procs) / len(procs)

P = [('P1', 0, 7), ('P2', 1, 4), ('P3', 2, 1), ('P4', 3, 3)]
print(fcfs(P), average_wait(P, fcfs(P)))                       # average 6.0
print(round_robin(P, 2), average_wait(P, round_robin(P, 2)))   # average 6.0
print(round_robin(P, 3), average_wait(P, round_robin(P, 3)))   # average 6.25
```

Pause and predict: what does `round_robin(P, 100)` return? (The same completions as FCFS: 7, 11, 12 and 15.)

# How OCR examines this
Questions on this topic come in four shapes. Each has a method.

**1. Define or describe (1 to 4 marks).** "Describe how the round robin scheduling algorithm works." Give the mechanism in steps, using the key terms: each process is given a fixed **time slice**; processes run in turn from a **queue**; if a process has not finished when its time slice ends it is **pre-empted** and placed at the **back of the queue**; this repeats until all processes complete. One mark per precise point, so aim for one more point than the marks.

**2. Interrupts in the cycle (3 to 6 marks).** "Explain how the processor deals with an interrupt." Use the sequence: check at the **end of the FDE cycle**; compare **priority** with the current task; **push** register contents (including the PC) onto the **stack**; load the **PC with the address of the ISR**; ISR runs; check for further interrupts; **pop** the registers off the stack and resume. Name the registers; never write "it saves its place" without saying what is saved and where.

**3. Trace (3 to 6 marks).** "Complete the table showing the order in which the jobs are processed using shortest remaining time." Draw a Gantt chart in the margin before writing anything. At every arrival and every completion, stop and ask "who should run now?" Write remaining times above each bar. Compute turnaround and waiting from the formulas; do not try to count waiting time directly from the chart.

**4. Evaluate and recommend (4 to 9 marks).** "A school's file server ... Discuss which scheduling algorithm would be most suitable." Name the algorithm, explain **how it works**, then link **each** feature to the scenario ("because staff are using the system interactively, a bounded response time matters, which round robin provides by giving every process a time slice in turn"), give **at least one drawback** and how it might be managed, and finish with a justified conclusion. Generic lists of advantages earn little; applied points earn the marks.

The words that examiners look for: **time slice**, **pre-empt**, **queue**, **priority**, **starvation**, **burst time** (or "time required"), **context switch**, **stack**, **ISR**, **interrupt register**, **program counter**.

# Worked examples
::: example d1 | Polling or interrupts
A computer is connected to a keyboard. Explain why the operating system uses interrupts rather than polling to handle key presses. [3]
--- solution
- **Polling** would mean the processor repeatedly checking the keyboard's status in a loop, whether or not a key had been pressed. (B1)
- Key presses are very infrequent compared with processor speed (about 10 a second against billions of instructions a second), so almost all checks would find nothing, **wasting processor time** that could be used to run other processes. (B1)
- With **interrupts**, the keyboard sends a signal only when a key is pressed, so the processor can do other work and **responds as soon as** the key is pressed, at the end of the current FDE cycle. (B1)

Mark scheme note: a bare "interrupts are faster" earns nothing; the mark is for saying what is wasted and why the response is still prompt.
:::

::: example d2 | Servicing an interrupt
A user program is running when the printer sends an interrupt to say it has finished printing a page. The interrupt has a higher priority than the user program. Describe what the processor does from this point until the user program resumes. [5]
--- solution
1. The processor **completes the current fetch-decode-execute cycle**; at the end of the cycle it **checks the interrupt register** and finds the printer interrupt. (B1)
2. Since the interrupt's **priority is higher** than the current task, it will be serviced. (B1)
3. The **contents of the registers**, including the **program counter** (which holds the address of the next instruction of the user program) and the accumulator, are **pushed onto the stack**. (B1)
4. The **address of the printer's ISR** is loaded into the **program counter**, so the FDE cycle now fetches and executes the ISR, which sends the next page of data to the printer. (B1)
5. When the ISR has finished (and no other higher-priority interrupts are waiting), the saved values are **popped from the stack back into the registers**, so the PC again points at the user program's next instruction and it resumes where it left off. (B1)
:::

::: example d2 | First come first served and shortest job first
Four jobs are all waiting at time 0, in the order J1, J2, J3, J4, with burst times 6, 2, 8 and 3 ms. (a) Find the average waiting time under FCFS. (b) Find the average waiting time under SJF. (c) Explain why SJF is rarely used as it stands in a desktop operating system. [6]
--- solution
**(a)** FCFS runs J1 0 to 6, J2 6 to 8, J3 8 to 16, J4 16 to 19. Waits: 0, 6, 8, 16. Average $= 30/4 =$ **7.5 ms**. (M1 A1)

**(b)** SJF order: J2 (2), J4 (3), J1 (6), J3 (8). J2 runs 0 to 2, J4 2 to 5, J1 5 to 11, J3 11 to 19. Waits: J2 0, J4 2, J1 5, J3 11. Average $= 18/4 =$ **4.5 ms**. (M1 A1)

Check by the formula: $\sum (n - k) b_k = 3(2) + 2(3) + 1(6) + 0(8) = 18$. Both schedules finish at 19; only the waiting differs.

**(c)** SJF needs to know each job's burst time **before** it runs, which a desktop OS cannot know (it can only estimate from past behaviour) (B1); and it is non-pre-emptive, so a long job that has started holds up interactive tasks, and long jobs can **starve** if short ones keep arriving (B1).
:::

::: example d3 | Round robin and shortest remaining time compared
Processes P1 to P4 have (arrival, burst) times (0, 7), (1, 4), (2, 1) and (3, 3). (a) Using round robin with a time slice of 2, where a new arrival joins the queue before a pre-empted process, find each completion time and the average waiting time. (b) Repeat for shortest remaining time. (c) Comment on the results. [9]
--- solution
**(a)** Gantt chart: P1 0-2, P2 2-4, P3 4-5, P1 5-7, P4 7-9, P2 9-11, P1 11-13, P4 13-14, P1 14-15. (M1 for a correct queue order at time 2: P2, P3, P1.)

Completions: P1 15, P2 11, P3 5, P4 14. Waiting $=$ completion $-$ arrival $-$ burst: P1 $15 - 0 - 7 = 8$, P2 $11 - 1 - 4 = 6$, P3 $5 - 2 - 1 = 2$, P4 $14 - 3 - 3 = 8$. Average $= 24/4 =$ **6.0**. (A1 A1)

**(b)** Time 1: P2 (4) pre-empts P1 (6 left). Time 2: P3 (1) pre-empts P2 (3 left); P3 finishes at 3. Time 3: P2 and P4 both have 3; the earlier arrival P2 runs 3 to 6. P4 runs 6 to 9. P1 runs 9 to 15. (M1)

Completions: P1 15, P2 6, P3 3, P4 9. Waits: 8, 1, 0, 3. Average $= 12/4 =$ **3.0**. (A1 A1)

**(c)** SRT halves the average wait (B1), because at every moment it works on the job closest to finishing, so short jobs leave the system quickly. But it needs every burst time in advance, and the long job P1 was pre-empted at time 1 and did not run again until time 9; with a steady stream of short arrivals it could starve. Round robin gives a worse average but guarantees every process a turn every few slices, which is why it suits interactive systems (B1).
:::

::: example d3 | Multi-level feedback queues
An operating system uses three queues: Q0 (highest priority, time slice 2), Q1 (time slice 4) and Q2 (lowest, first come first served). New processes enter Q0; a process that uses a whole slice moves down one queue; a process pre-empted by a higher-priority arrival returns to the back of its own queue. A (arrival 0, burst 10), B (0, 3), C (0, 1) and D (8, 2) arrive. (a) Draw the schedule. (b) At what time does A enter Q2? (c) Explain why D, a short job that arrives late, receives such a good response, and why the designers include a periodic priority boost. [8]
--- solution
**(a)** A 0-2 (Q0, drops), B 2-4 (Q0, drops), C 4-5 (Q0, finishes), A 5-8 (Q1), D arrives at 8 in Q0 and pre-empts A, which goes behind B in Q1; D 8-10 (finishes), B 10-11 (Q1, finishes), A 11-15 (Q1, full slice, drops), A 15-16 (Q2, finishes). (M1 M1 A1)

**(b)** A uses a full slice of 4 in Q1 from 11 to 15, so it enters Q2 at **time 15**. (A1)

Check: A's runs are $2 + 3 + 4 + 1 = 10$, its whole burst.

**(c)** Every new process enters the **highest** queue, which outranks the queues holding the long job A, so D runs at once (wait 0) (B1). It finishes within one slice, so it is never demoted (B1). Long processor-heavy jobs sink to low-priority queues; if high-priority processes kept arriving, those jobs could **starve** (B1). The **boost** periodically moves every process back to the top queue so that each is guaranteed some processor time, and so that a process whose behaviour has changed is reassessed (B1).
:::

::: stretch | When is shortest job first really optimal?
(a) Prove that if $n$ jobs with bursts $b_1, \ldots, b_n$ are all present at time 0, running them in increasing order of burst minimises the total waiting time, among all non-pre-emptive orders.

(b) Job A arrives at time 0 with burst 10; job B arrives at time 1 with burst 1. Find the average waiting time under non-pre-emptive SJF. Then find a non-pre-emptive schedule, in which the processor is deliberately left idle, with a smaller average waiting time. What does this show about part (a)?

(c) Find the average waiting time for (b) under SRT, and explain why it beats every non-pre-emptive schedule here.
--- solution
**(a)** In an order with bursts $b_1, \ldots, b_n$, job $k$ waits $b_1 + \cdots + b_{k-1}$, so the total is $W = \sum_{k=1}^{n} (n-k)\, b_k$. Suppose some neighbouring pair is out of order: $b_k > b_{k+1}$. Swapping them changes only the waits of those two jobs (everyone after them still waits for both). Before the swap the pair contributes $(n-k) b_k + (n-k-1) b_{k+1}$; after, $(n-k) b_{k+1} + (n-k-1) b_k$. The change is $b_{k+1} - b_k < 0$. So any order with an inversion can be strictly improved, and an optimal order (one exists, since there are finitely many orders) has no inversions: it is sorted by burst, shortest first. Where bursts are equal, the order between them does not matter.

**(b)** Non-pre-emptive SJF: at time 0 only A is present, so A runs 0 to 10; B runs 10 to 11. Waits: A 0, B $10 - 1 = 9$. Average **4.5**.

Alternative: leave the processor idle from 0 to 1, run B 1 to 2, then A 2 to 12. Waits: B 0, A 2. Average **1.0**.

So SJF, which chooses only among jobs **already present**, is not optimal when arrivals are spread out; the proof in (a) assumed every job was present at the start. Deliberately idling is not used in practice, because the scheduler does not know that B is about to arrive.

**(c)** SRT: A runs 0 to 1; B arrives with 1 against A's 9 remaining, pre-empts, runs 1 to 2; A runs 2 to 11. Waits: A $11 - 0 - 10 = 1$, B 0. Average **0.5**. Pre-emption lets the processor start useful work immediately (unlike idling) and still serve B the moment it arrives (unlike SJF), so no time is wasted and the short job never waits.
:::

# Common mistakes
- Saying the processor checks for interrupts "constantly" or "during the execute stage". It checks **at the end of each fetch-decode-execute cycle**.
- Writing "the processor saves its place" without saying **what** (the register contents, including the PC) and **where** (on a stack).
- Saying the ISR address is put "in the MAR". It is loaded into the **PC**; the next fetch then copies it to the MAR as usual.
- Forgetting the priority check: an interrupt is serviced only if its priority is **higher** than the current task's, which may itself be an ISR.
- Calling SJF or FCFS pre-emptive, or SRT non-pre-emptive. SRT is to SJF as "pre-emptive" is to "non-pre-emptive".
- Computing waiting time as "start time minus arrival time" under a pre-emptive algorithm. A pre-empted process waits more than once; use waiting $=$ completion $-$ arrival $-$ burst.
- In round robin, putting the pre-empted process back at the **front** of the queue, or forgetting that new arrivals may join before it (follow the question's convention).
- Saying round robin "minimises waiting time". It bounds **response** time and is fair; SRT and SJF are the ones that minimise average waiting.
- Saying SJF "rejects" long jobs. They are postponed, possibly indefinitely: that is **starvation**.
- Describing MLFQ as "several queues with priorities" and stopping. The feedback, moving a process between queues according to its behaviour, is the point and earns the mark.

# Exam technique
- For any trace, draw the Gantt chart first, mark arrival times underneath, and write remaining times as you go. Then check: the chart's total length must equal the sum of the bursts (plus any idle time).
- Check your arithmetic with the identity average turnaround $=$ average waiting $+$ average burst.
- For "describe an algorithm" questions, always state: what order processes are chosen in, whether it is pre-emptive, and what happens when a process cannot finish (if it can be stopped).
- For "evaluate" questions, tie every point to the scenario's users. Real-time or interactive: response time. Batch: throughput. Many users: fairness and no starvation.
- If a question uses "time slice", "quantum" or "time quantum", they mean the same thing; use the question's word.
- Learn the interrupt sequence as seven short steps and write each one as a separate line: examiners mark them one by one.

# Board notes
- **OCR H446** names exactly five algorithms (round robin, first come first served, multi-level feedback queues, shortest job first and shortest remaining time) in 1.2.1 (d), and interrupts and ISRs, including their role in the FDE cycle, in 1.2.1 (c). The interrupt register, the stack and the priority comparison are the points OCR's mark schemes reward.
- **AQA 7517** covers interrupts and ISRs, and the saving of the volatile environment, in its processor section, but does not name these scheduling algorithms; if you see AQA-style questions on interrupts they will use the phrase "volatile environment" more often than "context".
- **Cambridge International 9618** also asks for process states (running, ready, blocked) and the scheduling routines first come first served, shortest job first, round robin and shortest remaining time, with Gantt-chart style questions very like OCR's.
- At university (for example the Cambridge Part IA and IB Operating Systems courses), scheduling is revisited with priority inversion, multiprocessor scheduling and fairness measures; MLFQ and its tuning are discussed in detail in OSTEP chapter 8.

# Connections
- **CPU components and the FDE cycle**: the interrupt check is the extra step at the end of the cycle; the PC and the stack do the saving.
- **Operating systems and memory management**: a page fault is a software interrupt; the context switch saves registers into the process control block.
- **Stacks and queues** (1.4.2): the interrupt stack is LIFO; FCFS and round robin are queues; SJF, SRT and MLFQ use priority queues.
- **Types of operating system** (the next lesson): multi-tasking and multi-user systems rely on pre-emptive scheduling; real-time systems need scheduling that guarantees deadlines, which none of the five algorithms here promises on its own.
- **Algorithms** (2.3): the SJF optimality proof is an exchange argument, the same style of proof used for greedy algorithms.

# Summary
- An **interrupt** is a signal from hardware or software that an event needs the processor's attention. Interrupts avoid the wasted time of **polling** and give prompt responses.
- The processor checks the **interrupt register** at the **end of every FDE cycle**. If a waiting interrupt has **higher priority** than the current task, the registers (including the PC) are **pushed onto a stack**, the **ISR's address is loaded into the PC**, the ISR runs, and the registers are **popped** to resume. The stack allows interrupts to nest.
- Processes are **running**, **ready** or **blocked**. The **scheduler** picks the next ready process; a **context switch** saves and loads registers via the PCB.
- **Non-pre-emptive**: FCFS (arrival order; convoy effect) and SJF (shortest burst first; optimal average wait when all jobs present; needs burst times; starvation).
- **Pre-emptive**: round robin (time slice in turn; fair, responsive; quantum trade-off with overhead $s/(q+s)$), SRT (shortest remaining time; best average wait; starvation) and MLFQ (several priority queues, demotion for using a full slice, boosting to stop starvation).
- Waiting $=$ completion $-$ arrival $-$ burst; turnaround $=$ completion $-$ arrival.

# Sources
- OCR, A level Computer Science specification H446, Component 01, section 1.2.1 (c) interrupts and ISRs, their role within the FDE cycle, and (d) scheduling: round robin, first come first served, multi-level feedback queues, shortest job first and shortest remaining time.
- Craig 'n' Dave, OCR A level (H046-H446) SLR4 video on interrupts and video 016 "Scheduling" (craigndave.org), for OCR's framing of the interrupt sequence and the five algorithms.
- R. Arpaci-Dusseau and A. Arpaci-Dusseau, *Operating Systems: Three Easy Pieces*: chapter 6 (limited direct execution: timer interrupts and context switches), chapter 7 (scheduling: introduction, with FIFO, SJF, STCF, round robin, turnaround and response time) and chapter 8 (the multi-level feedback queue, including the five refined rules and the gaming problem).
- Physics and Maths Tutor, OCR A level Computer Science notes, 1.2.1 Systems Software (advanced), for the interrupt register and the priority check as OCR expects them.
- Isaac Computer Science (now Ada Computer Science), topic pages on operating systems, interrupts and scheduling.
- Every Gantt chart and average in this lesson was produced by the Python simulators shown or described in the lesson, and the interrupt traces by the FDE model.

# Retrieval
Q: When in the fetch-decode-execute cycle does the processor check for interrupts?
A: At the end of each cycle, after execute and before the next fetch.

Q: What is saved when an interrupt is serviced, and where?
A: The contents of the registers (the volatile environment, including the PC and accumulator) are pushed onto a stack.

Q: How does the processor start running the ISR?
A: The address of the ISR (from the interrupt vector table) is loaded into the program counter, so the next fetch comes from the ISR.

Q: Why is a stack used to save registers during interrupts?
A: It is last in, first out, so nested interrupts are returned from in the reverse order they began.

Q: When is a waiting interrupt serviced?
A: Only when its priority is higher than that of the task currently running, which may be another ISR.

Q: What are the three main process states?
A: Running, ready and blocked (waiting).

Q: Which of the five OCR algorithms are pre-emptive?
A: Round robin, shortest remaining time and multi-level feedback queues.

Q: Give the formulas for turnaround time and waiting time.
A: Turnaround = completion − arrival; waiting = turnaround − burst.

Q: What happens to round robin if the time slice is longer than every job?
A: It becomes first come first served.

Q: What two problems limit SJF and SRT?
A: Burst times must be known (estimated) in advance, and long jobs can starve.

Q: What is the feedback in a multi-level feedback queue?
A: A process's queue changes with its behaviour: using a whole time slice moves it down; a periodic boost (or ageing) moves processes up.

Q: What is the convoy effect?
A: Under FCFS, short jobs wait a long time stuck behind a long job.

# Questions
::: q mcq d1 id=isa-01 sec=1
Which part of the computer system decides which process runs next on the processor?
- [ ] The control unit
- [ ] The interrupt service routine
- [x] The scheduler, part of the operating system
- [ ] The memory management unit
--- explanation
The **scheduler** is the operating system module that selects the next ready process. The control unit carries out instructions but does not choose between processes; an ISR handles one event; the MMU translates addresses.
:::

::: q mcq d1 id=isa-02 sec=2
Which of these is a software interrupt?
- [ ] The printer reporting that it is out of paper
- [ ] The hardware timer reaching the end of a time slice
- [x] A program attempting to divide by zero
- [ ] A key being pressed on the keyboard
--- explanation
A division by zero is detected while the program runs and raised as an exception, a **software** interrupt. The printer, the timer and the keyboard are all devices signalling through the control bus: **hardware** interrupts.
:::

::: q mcq d2 id=isa-03 sec=2
Why are interrupts usually preferred to polling for handling a keyboard?
- [ ] Interrupts allow key presses to be processed in the middle of an instruction
- [x] The processor does not waste time repeatedly checking a device that rarely needs attention
- [ ] Polling cannot detect key presses at all
- [ ] Interrupts need no registers to be saved
--- explanation
Polling spends processor time checking whether anything has happened, and nearly always finds nothing. Interrupts are not processed mid-instruction (they wait for the end of the cycle), polling can detect key presses (just wastefully), and interrupts **do** require registers to be saved.
:::

::: q mcq d2 id=isa-04 sec=3
An interrupt of higher priority than the running program is detected. Which happens first?
- [ ] The address of the ISR is loaded into the program counter
- [x] The contents of the registers are pushed onto the stack
- [ ] The ISR is executed
- [ ] The registers are popped from the stack
--- explanation
The registers must be saved **before** the PC is overwritten with the ISR's address; otherwise the address of the interrupted program's next instruction would be lost. The ISR runs next, and popping happens only at the end.
:::

::: q numeric d2 id=isa-05 sec=4 answer=8 tol=0
A user program (priority 0) is running when a timer interrupt (priority 2) is raised in cycle 1. Its ISR has three instructions: T1, T2 and RETURN. In cycle 2 a keyboard interrupt of priority 1 is raised; its ISR is K1, K2 and RETURN. Each instruction takes one cycle and interrupts are checked at the end of each cycle. In which cycle does the user program execute its second instruction?
--- explanation
Cycle 1: I1. Timer serviced. Cycles 2, 3, 4: T1, T2, RETURN (the keyboard waits, since $1 < 2$). End of cycle 4: back at level 0, so the keyboard is serviced. Cycles 5, 6, 7: K1, K2, RETURN. Cycle **8**: I2.
:::

::: q mcq d2 id=isa-06 sec=4
While the ISR for a disk interrupt (priority 3) is running, a timer interrupt (priority 2) is raised. What happens?
- [ ] The disk ISR is abandoned and the timer ISR runs
- [ ] The timer ISR runs at the same time as the disk ISR
- [x] The timer interrupt waits until the disk ISR has finished
- [ ] The timer interrupt is discarded
--- explanation
An interrupt is serviced only if its priority is **higher** than the current task's; $2 < 3$, so it waits in the interrupt register. It is not discarded, ISRs are never abandoned, and one core runs one routine at a time.
:::

::: q mcq d1 id=isa-07 sec=5
A process has requested data from a disk and cannot continue until it arrives. Which state is it in?
- [ ] Running
- [ ] Ready
- [x] Blocked
- [ ] Terminated
--- explanation
A process waiting for an event such as input or output is **blocked**. Ready means it could run now but is waiting for the processor; running means it has the processor.
:::

::: q mcq d2 id=isa-08 sec=5
Which statement about pre-emptive scheduling is correct?
- [ ] A process always runs until it finishes
- [x] The operating system can stop a running process and return it to the ready queue
- [ ] It is only used in batch processing systems
- [ ] First come first served is an example
--- explanation
Pre-emption means the OS can take the processor away, using the timer interrupt. "Runs until it finishes" describes non-pre-emptive scheduling, of which FCFS is an example. Pre-emptive scheduling is mostly used in interactive systems.
:::

::: q numeric d1 id=isa-09 sec=6 answer=9 tol=0
A process arrives at time 4, needs 6 units of processor time, and completes at time 19. What is its waiting time?
--- explanation
Turnaround $= 19 - 4 = 15$; waiting $= 15 - 6 =$ **9**.
:::

::: q numeric d2 id=isa-10 sec=7 answer=7.5 tol=0.01
Four jobs all arrive at time 0 in the order J1, J2, J3, J4, with burst times 6, 2, 8 and 3. What is the average waiting time under first come first served?
--- explanation
Waits: J1 0, J2 6, J3 8, J4 16. Total 30, average **7.5**.
:::

::: q numeric d2 id=isa-11 sec=7 answer=75.75 tol=0.01
One job of 100 ms and then three jobs of 1 ms each arrive together, in that order, and are run first come first served. What is the average waiting time in milliseconds?
--- explanation
Waits: 0, 100, 101, 102. Total 303, average **75.75** ms: the convoy effect.
:::

::: q numeric d2 id=isa-12 sec=8 answer=14 tol=0
Processes P1 (arrival 0, burst 7), P2 (1, 4), P3 (2, 1) and P4 (3, 3) are scheduled by round robin with a time slice of 2. New arrivals join the queue before a pre-empted process. At what time does P4 complete?
--- explanation
P1 0-2, P2 2-4, P3 4-5, P1 5-7, P4 7-9, P2 9-11, P1 11-13, **P4 13-14**, P1 14-15.
:::

::: q numeric d2 id=isa-13 sec=8 answer=5 tol=0.01
A context switch takes 0.5 ms and the time slice is 9.5 ms. What percentage of processor time is lost to context switching?
--- explanation
$0.5 / (9.5 + 0.5) = 0.05 =$ **5%**.
:::

::: q numeric d3 id=isa-14 sec=8 answer=189 tol=0
Under round robin, 10 processes are in the ready queue, the time slice is 20 ms and each context switch takes 1 ms. A process has just finished its turn. What is the longest time, in ms, it can wait before its next turn, assuming every other process uses its full slice?
--- explanation
The other 9 processes each take a slice plus a switch: $9 \times (20 + 1) =$ **189** ms.
:::

::: q numeric d2 id=isa-15 sec=9 answer=4.5 tol=0.01
The four jobs with bursts 6, 2, 8 and 3, all arriving at time 0, are run shortest job first. What is the average waiting time?
--- explanation
Order 2, 3, 6, 8: waits 0, 2, 5, 11. Total 18, average **4.5**. Check: $3(2) + 2(3) + 1(6) + 0(8) = 18$.
:::

::: q mcq d2 id=isa-16 sec=9
Under non-pre-emptive SJF, processes P1 (arrival 0, burst 7), P2 (1, 4), P3 (2, 1) and P4 (3, 3) run. In which order do they complete?
- [ ] P3, P4, P2, P1
- [x] P1, P3, P4, P2
- [ ] P1, P2, P3, P4
- [ ] P3, P2, P4, P1
--- explanation
At time 0 only P1 is ready and SJF cannot pre-empt, so P1 runs to 7. Then the shortest waiting job, P3, then P4 (3), then P2 (4). "P3 first" orders would require pre-emption (that is SRT's behaviour); P1, P2, P3, P4 is FCFS.
:::

::: q numeric d2 id=isa-17 sec=10 answer=6.75 tol=0.01
The same four processes, P1 (0, 7), P2 (1, 4), P3 (2, 1), P4 (3, 3), are scheduled by shortest remaining time. Ties go to the earlier arrival. What is the average turnaround time?
--- explanation
Completions: P3 3, P2 6, P4 9, P1 15. Turnarounds $15, 5, 1, 6$, total 27, average **6.75**. (Average wait $3.0$, and $3.0 + 15/4 = 6.75$.)
:::

::: q numeric d3 id=isa-18 sec=11 answer=15 tol=0
Using the three-queue MLFQ from the lesson (Q0 slice 2, Q1 slice 4, Q2 FCFS; pre-empted processes go to the back of their own queue), A (0, 10), B (0, 3), C (0, 1) and D (8, 2) run. At what time does A move into Q2?
--- explanation
A 0-2 (drops to Q1), B 2-4, C 4-5, A 5-8 then pre-empted by D, D 8-10, B 10-11, A 11-15 uses a full Q1 slice and moves into Q2 at **15**.
:::

::: q mcq d2 id=isa-19 sec=12
A desktop operating system must give quick responses to the user and cannot know how long processes will run. Which algorithm suits it best?
- [ ] Shortest job first
- [ ] Shortest remaining time
- [ ] First come first served
- [x] Multi-level feedback queues
--- explanation
MLFQ learns from behaviour, keeping short interactive processes in high-priority queues without needing burst times. SJF and SRT need burst times in advance; FCFS gives poor responses when a long job is running.
:::

::: q written d2 id=isa-20 sec=8 marks=4
Describe how the round robin scheduling algorithm works, and explain one effect of making the time slice very small.
--- markscheme
- B1 Each process is given a fixed time slice / quantum on the processor in turn.
- B1 Processes are taken from the front of a (circular) queue.
- B1 If a process has not finished when its time slice ends it is pre-empted and moved to the back of the queue.
- B1 A very small time slice means very frequent context switches, so a larger proportion of processor time is wasted on overhead (allow: very responsive, but less useful work done).
--- model
Each process in the ready queue is given the processor for a fixed time slice, in turn. The scheduler takes the process at the front of the queue and runs it; if it finishes within its slice it leaves, and if the slice ends first the timer interrupt pre-empts it and it joins the back of the queue. This continues until every process completes. If the time slice is made very small, the processor switches between processes very often; each switch is a context switch in which registers are saved and loaded, so a greater proportion of processor time is spent on switching rather than on running processes.
--- explanation
The four marks are for the time slice, the queue, the pre-emption to the back, and a correct effect with its reason.
:::

::: q written d3 id=isa-21 sec=3 marks=6
Explain how the processor detects and deals with an interrupt, from the moment it is raised until the interrupted program resumes. Refer to registers and memory in your answer.
--- markscheme
- B1 The interrupt sets a flag / bit in the interrupt register.
- B1 The processor checks the interrupt register at the end of each fetch-decode-execute cycle.
- B1 The priority of the interrupt is compared with that of the current task; it is serviced only if higher.
- B1 The contents of the registers (including the PC) are pushed onto the stack.
- B1 The address of the ISR is loaded into the PC, so the ISR is fetched and executed.
- B1 After the ISR (and any further higher-priority interrupts), the register contents are popped from the stack, restoring the PC so the original program resumes.
--- model
When a device or program raises an interrupt, a bit is set in the interrupt register. At the end of every fetch-decode-execute cycle the processor examines this register. If an interrupt is waiting with a higher priority than the task currently running, the processor services it. It first pushes the contents of its registers, including the program counter, which holds the address of the interrupted program's next instruction, and the accumulator, onto a stack in memory. It then loads the program counter with the start address of the appropriate interrupt service routine, so the following cycles fetch and execute the ISR. When the ISR finishes, the processor checks for further interrupts of higher priority than the interrupted task and services those in the same way. Finally the saved values are popped from the stack back into the registers, so the program counter again points to the interrupted program, which continues from where it stopped.
--- explanation
Six distinct steps for six marks. The priority comparison and naming the PC are most often missed.
:::

::: q written d3 id=isa-22 sec=13 marks=6
A hospital computer runs two kinds of work: short requests from staff looking up patient records at terminals, and long overnight jobs that analyse the day's data. Discuss whether shortest remaining time or multi-level feedback queues would be the better scheduling algorithm for this system.
--- markscheme
- B1 SRT: runs the process with the least time remaining, pre-empting when a shorter one arrives.
- B1 SRT would give the short staff lookups very fast turnaround (lowest average waiting time).
- B1 But SRT needs the remaining time of each process to be known in advance, which is not possible for interactive requests (only estimates).
- B1 Long analysis jobs could starve under SRT while lookups keep arriving.
- B1 MLFQ: multiple queues of different priorities; new processes start at the top, processes that use a whole slice move down.
- B1 Justified conclusion: MLFQ suits better, since it favours short interactive lookups without needing run times and (with priority boosting / ageing) still lets the long jobs progress.
--- model
Shortest remaining time always runs the process with the least processing time left, pre-empting the running process if a shorter one arrives. The staff lookups are short, so they would be served almost immediately, giving the lowest average waiting time. However, SRT requires the remaining time of every process to be known in advance, and the operating system cannot know how long an interactive request will take; it could only estimate. Also, during the day the analysis jobs could be pre-empted again and again by the stream of lookups and might starve. Multi-level feedback queues use several queues of different priority. New processes enter the highest queue, and a process that uses its whole time slice is moved to a lower queue. The short lookups would finish within their first slice and stay at high priority, so staff would get quick responses, while the long analysis jobs would sink to lower queues and run when the terminals are quiet; a periodic priority boost would stop them starving. Because MLFQ achieves the benefit of favouring short jobs without needing their run times in advance, and can prevent starvation, it is the better choice here.
--- explanation
Marks reward explaining each algorithm, applying its strengths and weaknesses to this hospital, and a justified conclusion.
:::

::: q mcq d1 id=isa-23 sec=3 kind=detail
Into which register is the start address of the interrupt service routine loaded?
- [ ] The memory address register
- [ ] The current instruction register
- [x] The program counter
- [ ] The accumulator
--- explanation
Loading the **PC** makes the next fetch come from the ISR. The MAR receives that address only as part of the following fetch; the CIR holds the current instruction; the accumulator holds data.
:::

::: q mcq d1 id=isa-24 sec=4 kind=detail
What name is given to the table in memory that holds the start address of the ISR for each type of interrupt?
- [ ] The page table
- [x] The interrupt vector table
- [ ] The process control block
- [ ] The interrupt register
--- explanation
The **interrupt vector table** maps each interrupt type to its ISR. The interrupt register records which interrupts are waiting; the page table maps pages to frames; the PCB stores a process's saved state.
:::

::: q mcq d2 id=isa-25 sec=5 kind=detail
Which two of the five OCR scheduling algorithms are non-pre-emptive?
- [ ] Round robin and first come first served
- [x] First come first served and shortest job first
- [ ] Shortest job first and shortest remaining time
- [ ] Shortest remaining time and multi-level feedback queues
--- explanation
FCFS and SJF run each job to completion once started. Round robin, SRT and MLFQ all pre-empt.
:::

::: q mcq d2 id=isa-26 sec=7 kind=detail
What is the name of the problem in which short jobs wait a long time behind a long job under first come first served?
- [ ] Starvation
- [ ] Thrashing
- [x] The convoy effect
- [ ] Deadlock
--- explanation
The **convoy effect**. Starvation is indefinite postponement (FCFS does not cause it, since every job reaches the front); thrashing is excessive paging; deadlock is processes waiting on each other.
:::

::: q mcq d2 id=isa-27 sec=10 kind=detail
In the lesson's SRT trace of P1 (0, 7), P2 (1, 4), P3 (2, 1), P4 (3, 3), what is the average waiting time?
- [ ] 5.0
- [ ] 6.0
- [x] 3.0
- [ ] 1.5
--- explanation
Waits P1 8, P2 1, P3 0, P4 3: total 12, average **3.0**. 5.0 is SJF's average and 6.0 is FCFS's (and round robin with a slice of 2).
:::

::: q mcq d2 id=isa-28 sec=11 kind=detail
In a multi-level feedback queue, what is the purpose of periodically moving every process to the top queue?
- [ ] To give new processes a lower priority
- [ ] To reduce the number of context switches
- [x] To prevent starvation of processes in the low-priority queues
- [ ] To sort the processes by burst time
--- explanation
The **priority boost** guarantees every process some processor time, preventing starvation (and lets a process whose behaviour has changed be reassessed). It does not lower new processes' priority, does not reduce switching, and MLFQ never needs burst times.
:::

::: q mcq d2 id=isa-29 sec=9 kind=detail
In a non-pre-emptive schedule of jobs all present at time 0, with bursts $b_1, \ldots, b_n$ in running order, what is the total waiting time?
- [ ] $\sum_{k=1}^{n} k\, b_k$
- [x] $\sum_{k=1}^{n} (n-k)\, b_k$
- [ ] $\sum_{k=1}^{n} (k-1)\, b_k$
- [ ] $n \sum_{k=1}^{n} b_k$
--- explanation
Burst $b_k$ delays every job after it, that is $n - k$ jobs. $(k-1) b_k$ counts the jobs **before** $k$, which is the wrong way round; the others overcount.
:::

::: q mcq d3 id=isa-30 sec=12 kind=detail
Round robin is used with a time slice longer than the longest burst time. Which algorithm does it then behave exactly like?
- [x] First come first served
- [ ] Shortest job first
- [ ] Shortest remaining time
- [ ] Multi-level feedback queues
--- explanation
No process is ever pre-empted, so each runs to completion in queue order: **FCFS**. The simulator confirms that `round_robin(P, 100)` gives completions 7, 11, 12, 15, the same as FCFS.
:::
