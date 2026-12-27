---
id: ocs.1-2-software-and-software-develo.operating-systems-memory-management-paging-segmentation
title: Operating systems: memory management, paging, segmentation
version: 1
updated: 2026-12-27
minutes: 105
---
# Objectives
- Explain the need for, function and purpose of an operating system, and describe its main functions.
- Explain why main memory must be managed: allocation, protection, relocation and sharing in a multitasking system.
- Distinguish logical (virtual) addresses from physical addresses.
- Describe paging: fixed-size pages and frames, the page table, and the translation of a logical address into a page number and offset; identify internal fragmentation.
- Describe segmentation: variable-size logical segments, the segment table of bases and limits, protection by the limit check; identify external fragmentation.
- Compare paging and segmentation precisely.
- Explain virtual memory, page faults and disk thrashing, and calculate the effect of page faults on the average access time.
- Trace FIFO and LRU page replacement, and answer OCR H446 questions on memory management with precise, mark-earning language.

# Prerequisites
- RAM, ROM and virtual storage: RAM is volatile main memory; secondary storage is much slower; the idea of a logical view translated to physical locations.
- CPU components and the fetch-decode-execute cycle: the MAR holds the address being accessed; the address bus width fixes the size of the address space.
- Binary and hexadecimal, and powers of two up to $2^{32}$.

# Why operating systems exist
Imagine a computer with no operating system. Every program would have to contain its own code to read the keyboard, draw on the screen, find files on the disk, send data across the network and drive the printer, written for that exact model of each device. Only one program could run at a time, because nothing would stop two programs writing over each other's memory. Each program would have to decide for itself where in memory to live. Writing software would be slow, error-prone and tied to one machine.

An **operating system (OS)** is the system software that solves this. Its purpose is twofold.

1. **It manages the computer's hardware resources**: processor time, main memory, storage, and input and output devices, sharing them safely and efficiently among the programs that want them.
2. **It provides a platform for applications and an interface for the user**: it hides the details of the hardware behind simpler, uniform services (open a file, allocate memory, draw a window), so that programs can be written once and run on many different machines, and so that the user can control the computer without knowing how it works.

OCR's specification places this in section 1.2.1, systems software: (a) the need for, function and purpose of operating systems; (b) memory management (paging, segmentation and virtual memory). Later points in the same section cover interrupts, scheduling, types of operating system, and the BIOS, device drivers and virtual machines; each has its own lesson. This lesson concentrates on memory management, which is the most technical of them and the source of the most precise exam questions, after setting out what an operating system does as a whole.

There are two ways to picture an operating system, and both are useful.

- **The OS as a government**: it owns the resources and allocates them by rules. A program that wants memory, processor time or a file must ask, and the OS decides. It also enforces the rules: one program may not read another's memory.
- **The OS as an extended machine**: it turns the bare hardware, which only understands reading and writing numbered locations, into a friendlier "virtual machine" with files, windows, processes and network connections. Programs talk to this virtual machine, not to the hardware.

Memory management shows both pictures at once: the OS allocates and protects memory (government), and it gives each program the illusion of its own large, private memory starting at address 0 (extended machine).

Pause and predict: two programs are running. Both were compiled to use the memory address 1000 for a variable. What has to happen for both to work at once without interfering?

# What an operating system does
OCR expects you to describe the main functions of an operating system. Learn each with a sentence of explanation, because "states a function" earns less than "states and explains".

- **Memory management**: allocating main memory to programs when they start and freeing it when they finish; keeping each program's memory separate (protection); using paging, segmentation and virtual memory so that more programs can run than would otherwise fit. This is the subject of most of this lesson.
- **Processor scheduling (process management)**: deciding which program, or process, uses the processor and for how long, so that many programs appear to run at once (multitasking) and the processor is kept busy. Scheduling algorithms such as round robin have their own lesson.
- **Interrupt handling**: responding to signals from hardware and software (a key press, a disk transfer finishing, a timer) by suspending the current process, running the right interrupt service routine, and resuming.
- **Input and output and device management**: communicating with peripherals through **device drivers**, which translate the OS's general commands into the specific commands each device understands, and managing buffers and queues for devices such as printers.
- **File management**: organising secondary storage into files and directories (folders), recording where each file is physically stored, and controlling who may read or change it.
- **Security**: user accounts, passwords and access rights; preventing processes from interfering with each other or with the OS itself.
- **Providing a user interface**: a graphical user interface (windows, icons, menus, pointer), a command-line interface, or a touch or voice interface, through which the user controls the computer.
- **Providing services to applications**: an application programming interface (API) of system calls that programs use to request the OS's services, so programmers need not write hardware-level code.

A compact way to remember the resource-management functions is to name the resources: **processor** (scheduling), **memory** (memory management), **devices** (drivers, I/O), **storage** (files), with **security**, **interrupts** and the **interface** around them.

Pause and predict: which of these functions is used when you press a key in a word processor? Try to name at least three before reading the next sentence. (Interrupt handling responds to the keyboard's signal; the device driver reads the key code; scheduling lets the word processor run to handle it; and the user interface draws the character.)

# The memory management problem
In a modern computer many processes are in main memory at once: the OS itself, a browser, a music player, a word processor, background services. Main memory is a single sequence of numbered byte locations, the **physical address space**, whose size is fixed by how much RAM is installed. The OS must share it among all those processes. This raises four problems, and the techniques in the rest of this lesson are answers to them.

1. **Allocation**: when a process starts, the OS must find enough free memory for it; when it ends, the OS must reclaim that memory. Processes start and end in an unpredictable order, so free memory becomes scattered.
2. **Protection**: a process must not be able to read or change memory belonging to another process or to the OS. Without protection, one buggy program could crash all the others, and a malicious one could steal passwords from them.
3. **Relocation**: a program cannot know in advance where in physical memory it will be loaded, because that depends on what else is running. It must work wherever it is put, and the OS may even want to move it later.
4. **Sharing**: sometimes processes should share memory deliberately, for example several programs using one copy of a library, rather than each holding its own copy.

There is also a fifth pressure: **capacity**. The programs a user wants to run may need more memory, in total, than the RAM installed. The OS would like to run them anyway.

The simplest scheme, giving each process one **contiguous** block of physical memory, fails on several counts. As processes start and finish, the free memory becomes a scattering of holes of different sizes, and a new process may not fit in any one hole even though the total free memory is plenty; this is **external fragmentation**. Every program must be relocated to its block's address. And a process larger than the largest free hole, or larger than RAM itself, cannot run at all.

The modern answer to all five pressures begins with one idea: **separate the addresses a program uses from the addresses of the RAM chips**.

# Logical and physical addresses
A **physical address** is the actual location of a byte in RAM: the number that goes out on the address bus to the memory chips.

A **logical address** (also called a **virtual address**) is an address as the program sees it. Each process is given its own logical address space, typically starting at 0. When the program says "load the value at address 1000", 1000 is a logical address.

Between the two sits a **translation**, carried out on every single memory access by hardware in the processor called the **memory management unit (MMU)**, using tables that the operating system sets up for each process. The program generates a logical address; the MMU converts it to a physical address; only the physical address reaches the address bus.

This one idea answers the four problems.

- **Relocation** is automatic: the program always uses its own logical addresses; the OS simply sets the translation so that they map to wherever the process actually is. It can even move the process and update the table.
- **Protection** is automatic: a process's tables map only to its own physical memory, so there is no logical address it can generate that reaches another process's memory. An address outside its tables causes the hardware to stop the access and hand control to the OS.
- **Sharing** is easy: two processes' tables can deliberately map some of their logical addresses to the same physical memory.
- **Allocation** becomes flexible: as you will see, the process's memory need not be one contiguous physical block.

Back to the prediction at the start: two programs can both use address 1000 because each 1000 is a logical address in its own address space; the MMU translates the first to, say, physical 9192 and the second to physical 41960.

There are two classic ways to organise the translation: **paging**, which divides memory into equal-sized pieces, and **segmentation**, which divides it into logically meaningful pieces of different sizes.

# Paging
In **paging**, the operating system divides:

- each process's **logical** address space into fixed-size blocks called **pages**, and
- **physical** memory into blocks of exactly the same size called **page frames** (or just **frames**).

Any page can be placed in any free frame. The pages of one process can therefore be scattered all over physical memory, in any order, and need not be next to each other. The OS records, for each process, which frame holds each page, in a **page table**: entry $p$ of the table gives the frame number for page $p$, together with a few flag bits, such as whether the page is currently in RAM (the **valid** or **present** bit) and whether it may be written.

Page sizes are always a power of two: 4 KiB ($2^{12} = 4096$ bytes) is the usual size on PCs and phones. Pages are physical divisions of a fixed size; they take no notice of what the program is doing. A page might hold the end of one function and the start of the next, or half of a large array.

::: viz svg | Paging. Process A's logical pages 0 to 4 are placed in scattered physical frames, recorded in its page table. Notice that page 2 is not in RAM at all (its valid bit is 0): it is held on disk, so accessing it will cause a page fault. Frames 1 and 4 belong to other processes, which can never be reached through A's table.
<svg viewBox="0 0 640 330" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif" font-size="12">
<text x="70" y="22" fill="currentColor" text-anchor="middle" font-weight="700">Logical pages (A)</text>
<g fill="none" stroke="currentColor">
<rect x="20" y="35" width="100" height="40"/><rect x="20" y="75" width="100" height="40"/><rect x="20" y="115" width="100" height="40"/><rect x="20" y="155" width="100" height="40"/><rect x="20" y="195" width="100" height="40"/>
</g>
<text x="70" y="60" fill="currentColor" text-anchor="middle">page 0</text><text x="70" y="100" fill="currentColor" text-anchor="middle">page 1</text><text x="70" y="140" fill="currentColor" text-anchor="middle">page 2</text><text x="70" y="180" fill="currentColor" text-anchor="middle">page 3</text><text x="70" y="220" fill="currentColor" text-anchor="middle">page 4</text>
<text x="275" y="22" fill="currentColor" text-anchor="middle" font-weight="700">Page table (A)</text>
<g fill="none" stroke="currentColor">
<rect x="205" y="35" width="140" height="40"/><rect x="205" y="75" width="140" height="40"/><rect x="205" y="115" width="140" height="40"/><rect x="205" y="155" width="140" height="40"/><rect x="205" y="195" width="140" height="40"/>
</g>
<text x="215" y="50" fill="currentColor" font-size="10">page | frame | valid</text>
<text x="275" y="67" fill="currentColor" text-anchor="middle" font-family="ui-monospace, monospace">0 | 2 | 1</text>
<text x="275" y="100" fill="currentColor" text-anchor="middle" font-family="ui-monospace, monospace">1 | 9 | 1</text>
<text x="275" y="140" fill="currentColor" text-anchor="middle" font-family="ui-monospace, monospace">2 | - | 0</text>
<text x="275" y="180" fill="currentColor" text-anchor="middle" font-family="ui-monospace, monospace">3 | 0 | 1</text>
<text x="275" y="220" fill="currentColor" text-anchor="middle" font-family="ui-monospace, monospace">4 | 7 | 1</text>
<text x="545" y="22" fill="currentColor" text-anchor="middle" font-weight="700">Physical frames (RAM)</text>
<g fill="none" stroke="currentColor">
<rect x="480" y="30" width="130" height="28"/><rect x="480" y="58" width="130" height="28"/><rect x="480" y="86" width="130" height="28"/><rect x="480" y="114" width="130" height="28"/><rect x="480" y="142" width="130" height="28"/><rect x="480" y="170" width="130" height="28"/><rect x="480" y="198" width="130" height="28"/><rect x="480" y="226" width="130" height="28"/><rect x="480" y="254" width="130" height="28"/><rect x="480" y="282" width="130" height="28"/>
</g>
<text x="545" y="49" fill="currentColor" text-anchor="middle">0: A page 3</text><text x="545" y="77" fill="currentColor" text-anchor="middle">1: other process</text><text x="545" y="105" fill="currentColor" text-anchor="middle">2: A page 0</text><text x="545" y="133" fill="currentColor" text-anchor="middle">3: free</text><text x="545" y="161" fill="currentColor" text-anchor="middle">4: other process</text><text x="545" y="189" fill="currentColor" text-anchor="middle">5: free</text><text x="545" y="217" fill="currentColor" text-anchor="middle">6: free</text><text x="545" y="245" fill="currentColor" text-anchor="middle">7: A page 4</text><text x="545" y="273" fill="currentColor" text-anchor="middle">8: free</text><text x="545" y="301" fill="currentColor" text-anchor="middle">9: A page 1</text>
<line x1="345" y1="62" x2="478" y2="100" stroke="currentColor"/>
<line x1="345" y1="96" x2="478" y2="296" stroke="currentColor"/>
<line x1="345" y1="176" x2="478" y2="44" stroke="currentColor"/>
<line x1="345" y1="216" x2="478" y2="240" stroke="currentColor"/>
<line x1="345" y1="136" x2="420" y2="290" stroke="currentColor" stroke-dasharray="5 4"/>
<text x="400" y="310" fill="currentColor" text-anchor="middle" font-size="11">page 2: on disk</text>
</svg>
:::

## Translating a logical address
Because pages are all the same size, any logical address splits neatly into two parts:

- the **page number**: which page the address is in, $p = \text{address} \operatorname{div} \text{page size}$;
- the **offset**: how far into that page it is, $d = \text{address} \bmod \text{page size}$.

The MMU looks up page $p$ in the page table to find its frame $f$, and the physical address is
$$\text{physical} = f \times \text{page size} + d.$$
The offset is unchanged by translation, because a page is copied into a frame byte for byte: the tenth byte of the page is the tenth byte of the frame.

Here is the same idea three ways.

**Numerically.** Page size 1024 bytes; page table as in the diagram. Logical address 5000: $5000 \operatorname{div} 1024 = 4$ and $5000 \bmod 1024 = 904$ (since $4 \times 1024 = 4096$ and $5000 - 4096 = 904$). Page 4 is in frame 7. Physical address $= 7 \times 1024 + 904 = 8072$.

**In binary.** Because the page size is a power of two, $2^k$, the division and remainder need no arithmetic at all: the low $k$ bits of the address are the offset, and the remaining high bits are the page number. Translation just replaces the page-number bits with the frame-number bits. With 256-byte pages ($k = 8$) and 16-bit addresses, the logical address $\texttt{1A3F}_{16}$ has page number $\texttt{1A}_{16} = 26$ and offset $\texttt{3F}_{16} = 63$. If page 26 is in frame 5, the physical address is $\texttt{053F}_{16}$, which is $5 \times 256 + 63 = 1343$. This is why hardware can translate every access in a fraction of a nanosecond.

**As a picture.** A page is a box of a fixed number of slots, the offset is which slot, and the page table says which shelf (frame) the box sits on. Translation never looks inside the box; it only finds the shelf.

::: viz steps | Translating logical address 5000 with 1024-byte pages, using the page table in the diagram above. Step through, and before each step predict the number that will appear.
**Start.** The program issues logical address **5000**. Page size is **1024** bytes.
--- step
**Split off the page number.** $5000 \operatorname{div} 1024 = 4$, because $4 \times 1024 = 4096 \le 5000 < 5120 = 5 \times 1024$. Page number $p = 4$.
--- step
**Split off the offset.** $5000 \bmod 1024 = 5000 - 4096 = 904$. Offset $d = 904$.
--- step
**Look up the page table.** Entry 4: frame **7**, valid bit **1**, so the page is in RAM.
--- step
**Form the physical address.** $7 \times 1024 + 904 = 7168 + 904 = 8072$. The offset is carried across unchanged.
--- step
**Access memory.** Physical address **8072** goes into the address bus. Had the valid bit been 0 (as for page 2), the MMU would instead raise a **page fault** interrupt and the OS would fetch the page from disk.
:::

The same algorithm in OCR pseudocode, with `NULL` marking a page not in RAM:

```text
const PAGE_SIZE = 1024
pageTable = [2, 9, NULL, 0, 7]

function translate(logical)
    page = logical DIV PAGE_SIZE
    offset = logical MOD PAGE_SIZE
    if page >= pageTable.length then
        return "invalid page"
    elseif pageTable[page] == NULL then
        return "page fault"
    else
        return pageTable[page] * PAGE_SIZE + offset
    endif
endfunction
```

and in Python, which you can run:

```python
PAGE_SIZE = 1024                       # bytes per page and per frame
page_table = {0: 2, 1: 9, 2: None, 3: 0, 4: 7}   # page -> frame (None: not in RAM)

def translate(logical):
    page = logical // PAGE_SIZE        # which page the address is in
    offset = logical % PAGE_SIZE       # how far into that page
    frame = page_table.get(page, "invalid")
    if frame == "invalid":
        return "address " + str(logical) + ": invalid page " + str(page)
    if frame is None:
        return "address " + str(logical) + ": page fault on page " + str(page)
    return "address " + str(logical) + " = page " + str(page) + ", offset " + str(offset) + " -> frame " + str(frame) + " -> physical " + str(frame * PAGE_SIZE + offset)

for a in [5000, 100, 1500, 2100, 6000]:
    print(translate(a))
```

Output:

```text
address 5000 = page 4, offset 904 -> frame 7 -> physical 8072
address 100 = page 0, offset 100 -> frame 2 -> physical 2148
address 1500 = page 1, offset 476 -> frame 9 -> physical 9692
address 2100: page fault on page 2
address 6000: invalid page 5
```

The last line is protection at work: page 5 does not belong to this process, so the access is refused. (A real OS would end the process, which you may have seen as a "segmentation fault" or "access violation".)

## Internal fragmentation and table size
Paging removes external fragmentation completely: every frame is the same size, so any free frame will do for any page, and there are never holes too small to use. But it has a small waste of its own. A process rarely needs an exact multiple of the page size, so its **last page is partly empty**. A process of 10,000 bytes with 4096-byte pages needs $\lceil 10000/4096 \rceil = 3$ pages, 12,288 bytes, wasting $12{,}288 - 10{,}000 = 2288$ bytes inside its last page. This waste inside allocated blocks is **internal fragmentation**. On average it is about half a page per process (or per segment of a process), which is why pages are kept fairly small.

But small pages mean many pages, and so large page tables. A 32-bit logical address space with 4 KiB pages has a 12-bit offset and a $32 - 12 = 20$-bit page number, so $2^{20} = 1{,}048{,}576$ possible pages per process. Real systems keep page tables compact with multi-level tables, and avoid looking up the table in RAM on every access by caching recent translations in a small, fast **translation lookaside buffer (TLB)** in the MMU. These refinements are beyond the OCR specification, but they explain why paging is fast in practice.

Pause and predict: with 4 KiB pages, what is the offset of logical address 8195, and which page is it on? (8195 = 2 × 4096 + 3, so page 2, offset 3.)

# Segmentation
**Segmentation** divides a program's memory not into equal pieces, but into **logical units that mean something to the program**: for example the code (the instructions), the global data, the stack, the heap, or one segment per module, function library or large array. Segments are therefore of **different sizes**, each as large as its content needs.

Each segment is stored in one contiguous block of physical memory. The OS keeps, for each process, a **segment table**: for each segment, its **base** (the physical address where it starts) and its **limit** (its length), plus access rights (for example, code segments may be read and executed but not written).

A logical address under segmentation is a pair: **(segment number, offset)**. The MMU:

1. looks up the segment's base and limit;
2. checks that $0 \le \text{offset} < \text{limit}$, and if not, refuses the access (a **segmentation fault**) and passes control to the OS;
3. otherwise forms $\text{physical} = \text{base} + \text{offset}$.

Notice the difference from paging: the physical address is base **plus** offset, not frame **times** page size plus offset, because segments start anywhere and have no fixed size. And the limit check is essential, because without a fixed size the hardware has no other way to know where a segment ends.

Take a segment table with segment 0 at base 2000, limit 600; segment 1 at base 6500, limit 1200; segment 2 at base 4000, limit 300. Then (1, 750) is at $6500 + 750 = 7250$; (2, 299) is at 4299, the last byte of segment 2; and (2, 350) is refused, because $350 \ge 300$.

```python
segment_table = [(2000, 600), (6500, 1200), (4000, 300)]   # (base, limit) for segments 0, 1, 2

def translate(segment, offset):
    base, limit = segment_table[segment]
    if offset < 0 or offset >= limit:
        return "(" + str(segment) + ", " + str(offset) + "): segmentation fault, offset beyond limit " + str(limit)
    return "(" + str(segment) + ", " + str(offset) + ") -> physical " + str(base + offset)

for s, o in [(1, 750), (0, 0), (2, 299), (2, 350)]:
    print(translate(s, o))
```

Output:

```text
(1, 750) -> physical 7250
(0, 0) -> physical 2000
(2, 299) -> physical 4299
(2, 350): segmentation fault, offset beyond limit 300
```

::: viz numberline from=0 to=1400 int=yes x=750 | Drag the offset within segment 1 (base 6500, limit 1200). A is the hardware's limit check. Find the smallest offset that is refused, and notice that offset 1199, the last valid byte, maps to physical 7699 while offset 1200 would run into whatever lies beyond the segment.
A: x >= 0 and x < 1200
:::

**Advantages of segmentation.** Because segments match the program's own structure, it is natural to protect and share them: the code segment can be marked read-only and shared by everyone running the same program; a library can be one shared segment; the stack can grow as one unit. Errors such as running off the end of an array can be caught by the limit check.

**Disadvantage: external fragmentation.** Because segments are of different sizes and each must be contiguous, as segments are loaded and removed the free memory breaks into holes of assorted sizes. A new segment may not fit in any hole even though the total free memory is enough. The OS can **compact** memory, moving segments together to merge the holes, but that takes time. Finding a hole that fits (first fit, best fit) also takes work.

Pause and predict: free memory has holes of 300, 500 and 200 bytes, 1000 bytes in all. Can a segment of 600 bytes be loaded without compaction? Could 600 bytes of pages (1024-byte pages, 1 page) be loaded if there were three free frames scattered around? (No, because no single hole is 600 bytes; yes, because one free frame is enough for one page, wherever it is.)

# Paging and segmentation compared
This comparison is one of the most frequently asked questions on the topic. Make sure you can give each difference as a pair.

| | Paging | Segmentation |
|---|---|---|
| Size of the blocks | Fixed: every page is the same size | Variable: each segment is as big as its content |
| Basis of the division | Physical: memory is cut at regular intervals, regardless of content | Logical: divisions follow the program's structure (code, data, stack, modules) |
| Visible to the programmer? | No: done entirely by the OS and hardware | Yes, in principle: the program's logical units are the segments |
| Logical address | A single number, split by the hardware into page number and offset | A pair: segment number and offset |
| Physical address | frame × page size + offset | base + offset, after a limit check |
| Table | Page table: page to frame (and valid bit) | Segment table: base, limit and rights for each segment |
| Fragmentation | Internal (wasted space in the last page) but no external | External (unusable holes between segments) but little internal |
| Protection and sharing | Per page, which may cut across logical units | Per segment, matching logical units naturally |
| Allocation | Easy: any free frame will do | Harder: need a contiguous hole large enough |

There are two ways to hold the contrast in your head.

**As a metaphor.** Paging is like storing a book by photocopying it onto identical index cards and filing each card in any free slot of a card cabinet; a list tells you which slot holds card 37. The cuts fall wherever a card fills, often mid-sentence. Segmentation is like storing the book chapter by chapter, each chapter bound as one booklet of its own thickness, shelved wherever there is a gap wide enough; a list gives each chapter's position and length.

**As a design choice.** Paging is designed for the convenience of the **memory system**: uniform blocks make allocation and swapping simple. Segmentation is designed for the convenience of the **program**: blocks match its structure, which suits protection and sharing. Real systems historically combined them: the Intel x86 architecture supported segments made of pages, so each logical segment could be paged. Modern 64-bit operating systems rely almost entirely on paging, and represent the logical regions (code, stack, heap) as ranges of pages with their own permissions, getting most of the benefits of both.

# Virtual memory
**Virtual memory** is the technique of using part of **secondary storage** as if it were an extension of main memory, so that the processes running can together use more memory than the RAM installed.

Paging makes it natural. Not every page of a process needs to be in RAM at once: a program typically uses a small set of its pages at a time (the **principle of locality**; for example the loop it is running and the data that loop uses). So the OS keeps only the pages currently needed in RAM, and the rest in a **swap area** or **page file** on disk. The page table's valid bit records which pages are where.

When a process accesses a page that is not in RAM:

1. The MMU finds the valid bit is 0 and raises a **page fault**, a kind of interrupt.
2. The OS suspends the process (and schedules another while it waits).
3. The OS finds a free frame; if there is none, it chooses a **victim** page in RAM to remove, writing it to disk first if it has been changed since it was loaded.
4. The OS reads the needed page from disk into the frame, and updates the page table (frame number, valid bit 1). The victim's entry is marked invalid.
5. The process is resumed, and the instruction that caused the fault is run again; this time it succeeds.

Moving pages between RAM and disk in this way is called **swapping** or paging in and out. Segmentation can support virtual memory too, by swapping whole segments, but because segments are of varying size this is clumsier.

**Benefits of virtual memory.** More programs can be open at once than would fit in RAM; a single program can be larger than RAM; and since only the needed pages are loaded, programs start faster and RAM is used efficiently.

**The cost.** A page fault means waiting for secondary storage. If RAM takes 100 ns and handling a page fault takes 8 ms (8,000,000 ns, typical of a hard disk), then with page-fault probability $p$ the average memory access time is
$$t_{\text{avg}} = (1-p) \times 100 + p \times 8{,}000{,}000 \text{ ns}.$$
For $p = 0.00001$, just one access in a hundred thousand,
$$t_{\text{avg}} = 0.99999 \times 100 + 0.00001 \times 8{,}000{,}000 = 99.999 + 80 \approx 180 \text{ ns},$$
so the computer runs memory-bound code at little more than half speed. Virtual memory works well only when page faults are extremely rare.

::: viz plot x=0:20 y=0:300 | Average memory access time in nanoseconds against page faults per million accesses, with RAM at 100 ns. Set s, the time to handle a page fault in milliseconds, to 8 (a hard disk) and read the value at x = 10: about 180 ns. Then drag s to 0.1 (a fast SSD) and see the line flatten. Notice that x = 20, two faults in a million accesses, already makes a hard disk system 2.6 times slower.
y = 100*(1 - x/1000000) + s*x
param s = 8 [0.1, 10]
:::

The formula is the one you met in the RAM, ROM and virtual storage lesson; the plot makes its message visible. Each page fault costs as much as tens of thousands of RAM accesses, so even a tiny fault rate dominates.

Pause and predict: why does the OS run another process while one waits for a page fault, rather than letting the processor sit idle? What would happen to the processor's usefulness if every process were waiting for page faults at once?

# Page replacement and disk thrashing
When a page fault occurs and RAM is full, the OS must choose which page to remove. A good choice removes a page that will not be needed soon; a bad one removes a page that is needed again immediately, causing another fault. The choice is made by a **page replacement algorithm**. OCR does not require named algorithms, but tracing two of them makes the idea of thrashing concrete, and they reappear in university operating systems courses.

- **FIFO (first in, first out)**: remove the page that has been in RAM longest. Simple, but it may remove a page in constant use just because it was loaded early.
- **LRU (least recently used)**: remove the page whose last use was longest ago. It uses the principle of locality: a page used recently will probably be used again soon. It is better in practice, but exact LRU is costly to implement, so real systems approximate it.

Consider a process with 3 frames and the page reference string 1, 2, 3, 1, 4, 1, 2, 5, 1, 2.

::: viz steps | FIFO and LRU with 3 frames on the reference string 1, 2, 3, 1, 4, 1, 2, 5, 1, 2. At each step, predict which page will be removed before revealing it. Notice step 4: FIFO throws out page 1, which is needed again at once.
**Steps 1 to 3: 1, 2, 3.** RAM starts empty, so each is a fault. Both algorithms hold {1, 2, 3}. Faults so far: FIFO 3, LRU 3.
--- step
**Reference 1.** A hit for both. FIFO's order of arrival is still 1, 2, 3 (a hit does not change arrival). LRU's order of use becomes 2, 3, 1 (1 is now most recent).
--- step
**Reference 4.** A fault for both. FIFO removes the oldest arrival, **page 1**, holding {2, 3, 4}. LRU removes the least recently used, **page 2**, holding {3, 1, 4}. Faults: FIFO 4, LRU 4.
--- step
**Reference 1.** FIFO has just thrown page 1 out: **fault**, removing page 2, holding {3, 4, 1}. LRU still has it: **hit**. Faults: FIFO 5, LRU 4.
--- step
**Reference 2.** A fault for both. FIFO removes 3, holding {4, 1, 2}. LRU removes 3 (least recently used), holding {4, 1, 2}. Faults: FIFO 6, LRU 5.
--- step
**Reference 5.** A fault for both. Both remove 4, holding {1, 2, 5}. Faults: FIFO 7, LRU 6.
--- step
**References 1, 2.** Hits for both. **Final totals: FIFO 7 faults, LRU 6.** LRU's one saving came from keeping page 1, which was in constant use.
:::

A Python simulation, which also checks a famous oddity explored in the stretch problem:

```python
def simulate(refs, frames, policy):
    memory = []                        # pages in RAM; front of list = next to be replaced
    faults = 0
    for page in refs:
        if page in memory:
            if policy == "LRU":        # a hit makes this page the most recently used
                memory.remove(page)
                memory.append(page)
        else:
            faults = faults + 1
            if len(memory) == frames:
                memory.pop(0)          # FIFO: oldest arrival; LRU: least recently used
            memory.append(page)
    return faults

refs = [1, 2, 3, 1, 4, 1, 2, 5, 1, 2]
for policy in ["FIFO", "LRU"]:
    print(policy, "3 frames:", simulate(refs, 3, policy), "faults")
belady = [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5]
for f in [3, 4]:
    print("Belady string, FIFO,", f, "frames:", simulate(belady, f, "FIFO"), "  LRU:", simulate(belady, f, "LRU"))
```

Output:

```text
FIFO 3 frames: 7 faults
LRU 3 frames: 6 faults
Belady string, FIFO, 3 frames: 9   LRU: 10
Belady string, FIFO, 4 frames: 10   LRU: 8
```

The trick in the code is that one list serves both policies: for FIFO, the list is kept in order of arrival; for LRU, every hit moves the page to the back, so the list is in order of last use. Either way the page to remove is at the front.

## Disk thrashing
Now suppose there are too many processes, or one process is too big, for the RAM. Each process has fewer frames than the set of pages it is actively using (its **working set**). Then almost every page brought in pushes out a page that is needed again almost at once. The next access faults, which pushes out another needed page, and so on.

**Disk thrashing** is the state in which the computer spends most of its time swapping pages between RAM and secondary storage, and very little doing useful work. Its symptoms are dramatic: the computer becomes extremely slow, the disk is constantly busy (on a hard disk you can hear it), and programs barely respond.

Thrashing feeds itself. Because processes are waiting for page faults, the processor is idle; a naive system that tries to use the idle processor by starting more processes makes the shortage worse. The causes and cures follow directly:

- **Cause**: too little RAM for the working sets of the processes running.
- **Cures**: close programs or suspend processes to free frames; **add more RAM**; use a faster swap device (an SSD rather than a hard disk reduces the cost of each fault, though it does not remove the cause).

Pause and predict: a user with 8 GB of RAM opens forty browser tabs and an image editor, and the laptop slows to a crawl with the disk activity light permanently on. Name the state, explain its cause in one sentence, and give the best long-term cure.

# How OCR examines this
Questions on this topic are mostly short and precise, with occasional longer explanations. Each type has a method.

**1. Functions of an operating system (2 to 6 marks).** "Describe two functions of an operating system." Name each function and explain it in a sentence that says what the OS does: "Memory management: the OS allocates main memory to processes and keeps each process's memory separate so that one cannot overwrite another." Avoid listing more functions than asked; give depth to the ones asked for.

**2. Define and describe paging or segmentation (2 to 4 marks).** Use the key words. Paging: memory split into **fixed-size** pages, mapped to frames of the same size by a **page table**; physical division, regardless of content. Segmentation: memory split into **variable-sized**, **logical** segments, each a complete unit such as a module or the stack, recorded in a segment table.

**3. Compare paging and segmentation (2 to 4 marks).** Give each difference as a matched pair: "Pages are a fixed size, whereas segments vary in size"; "pages are physical divisions, whereas segments are logical divisions that correspond to parts of the program". Fragmentation (internal versus external) is a strong third point.

**4. Explain virtual memory and disk thrashing (3 to 6 marks).** Virtual memory: when RAM is full, part of **secondary storage** is used as if it were RAM; pages not currently needed are moved out to it and swapped back when needed. Disk thrashing: so much swapping that the computer spends more time moving pages than running programs, so performance falls sharply; caused by too little RAM for the processes running. Always state **why** it slows down: secondary storage is far slower than RAM.

**5. Calculations and traces (2 to 4 marks).** Split an address into page number and offset, translate it with a given table, check a segment limit, or count page faults. Show each step: the division, the remainder, the table look-up, the final formula.

Words to avoid: "memory is split into pages" without "fixed-size"; "virtual memory is the hard drive" (it is a part of secondary storage used to extend RAM); "thrashing is when the disk breaks" (it is when performance collapses through excessive swapping).

# Worked examples
::: example d1 | Three functions of an operating system
Describe three functions of an operating system.
--- solution
- **Memory management.** The OS allocates main memory to each process when it starts and reclaims it when the process ends. It keeps each process's memory separate, so one process cannot read or overwrite another's, and uses paging and virtual memory so that more processes can run than would otherwise fit in RAM.
- **Processor scheduling.** The OS decides which process uses the processor and for how long, switching between processes so quickly that they appear to run at the same time, and keeping the processor busy.
- **Device management.** The OS communicates with peripherals such as printers and keyboards through device drivers, which translate its general commands into the specific commands each device needs, and handles the interrupts the devices send.

Each bullet names a function and then says what the OS actually does; that second part is where the "describe" marks are.
:::

::: example d2 | Translating an address under paging
A system uses 1024-byte pages. A process's page table maps page 0 to frame 2, page 1 to frame 9, page 3 to frame 0 and page 4 to frame 7; page 2 is not in RAM. Translate the logical addresses (a) 1500 and (b) 2100, showing your working.
--- solution
**(a)** Page number $= 1500 \operatorname{div} 1024 = 1$. Offset $= 1500 \bmod 1024 = 1500 - 1024 = 476$. Page 1 is in frame 9. Physical address $= 9 \times 1024 + 476 = 9216 + 476 =$ **9692**.

**(b)** Page number $= 2100 \operatorname{div} 1024 = 2$. Offset $= 2100 - 2048 = 52$. Page 2 is **not in RAM** (its valid bit is 0), so the MMU raises a **page fault**. The OS loads page 2 from secondary storage into a free frame (removing a victim page if RAM is full), updates the page table, and the access is retried. The physical address depends on which frame the OS chooses.

Checked by running the translation program in the lesson, which prints 9692 for 1500 and a page fault for 2100.
:::

::: example d2 | Paging versus segmentation
Explain two differences between paging and segmentation, and state one advantage of each.
--- solution
**Differences.**

1. Pages are all the **same fixed size**, whereas segments are of **different sizes**, each as large as the part of the program it holds.
2. Paging divides memory **physically**, at regular intervals, regardless of the program's structure, whereas segmentation divides it **logically**, into meaningful units such as the code, the data, the stack or a module.

(A third: paging suffers internal fragmentation (unused space in the last page) whereas segmentation suffers external fragmentation (unusable holes between segments).)

**Advantage of paging.** Any page fits any free frame, so allocation is simple and there is no external fragmentation; this also makes swapping pages to and from disk for virtual memory straightforward.

**Advantage of segmentation.** Because segments match logical units, they can be protected and shared as units: for example a code segment can be marked read-only and shared by every process running that program.
:::

::: example d2 | Fragmentation and address bits
(a) A process needs 10,000 bytes and the page size is 4096 bytes. How many pages does it need, and how many bytes are lost to internal fragmentation? (b) A system has 32-bit logical addresses and 4 KiB pages. How many bits are used for the offset and for the page number, and how many pages can a process's address space hold?
--- solution
**(a)** Pages needed $= \lceil 10000 / 4096 \rceil = 3$ (two pages give only 8192 bytes). Allocated $= 3 \times 4096 = 12{,}288$ bytes. Internal fragmentation $= 12{,}288 - 10{,}000 =$ **2288 bytes**, all in the last page.

**(b)** $4 \text{ KiB} = 4096 = 2^{12}$ bytes, so the offset needs **12 bits**. The page number uses the remaining $32 - 12 =$ **20 bits**, so there are $2^{20} =$ **1,048,576** pages in the address space.
:::

::: example d3 | Thrashing explained with numbers
A computer's RAM access time is 100 ns and handling a page fault takes 8 ms. (a) Calculate the average memory access time when one access in 100,000 causes a page fault. (b) The user opens several more large programs and the fault rate rises a hundredfold. Calculate the new average access time, name the state the computer is in, and explain why it occurs and how it could be cured. (6 marks)
--- solution
**(a)** $p = 10^{-5}$. $t_{\text{avg}} = (1 - 10^{-5}) \times 100 + 10^{-5} \times 8{,}000{,}000 = 99.999 + 80 = 179.999 \approx$ **180 ns**.

**(b)** $p = 10^{-3}$. $t_{\text{avg}} = 0.999 \times 100 + 0.001 \times 8{,}000{,}000 = 99.9 + 8000 =$ **8099.9 ns**, about 81 times slower than RAM alone.

The computer is **thrashing**. The programs open now need more pages than the RAM can hold, so the operating system keeps moving pages to secondary storage to make room, and those pages are needed again almost immediately, causing further page faults. Because secondary storage is tens of thousands of times slower than RAM, the computer spends most of its time swapping pages rather than executing instructions. It can be cured in the short term by closing programs, freeing frames, and in the long term by installing more RAM so that the working sets of the programs fit; a faster SSD swap area reduces the cost of each fault but does not remove the cause.
:::

::: stretch | Belady's anomaly
With the reference string 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5: (a) count the page faults under FIFO with 3 frames and with 4 frames. (b) Explain why the result is surprising. (c) Prove that LRU can never behave this way: for any reference string, LRU with $k + 1$ frames never causes more faults than LRU with $k$ frames.
--- solution
**(a)** FIFO, 3 frames: 1, 2, 3 fault (3); 4 faults removing 1; 1 faults removing 2; 2 faults removing 3; 5 faults removing 4 (7); 1 and 2 hit; 3 faults removing 1; 4 faults removing 2; 5 hits. **9 faults.**

FIFO, 4 frames: 1, 2, 3, 4 fault (4); 1 and 2 hit; 5 faults removing 1; 1 faults removing 2; 2 faults removing 3; 3 faults removing 4; 4 faults removing 5; 5 faults removing 1. **10 faults.** (Both confirmed by the simulation in the lesson.)

**(b)** Giving the process **more** memory produced **more** page faults. Intuition says more frames can only help; FIFO breaks that intuition. This is **Belady's anomaly**, discovered by László Bélády and colleagues in 1969.

**(c)** At any moment, the pages LRU holds in RAM with $k$ frames are exactly the $k$ most recently used distinct pages (or all pages used so far, if fewer than $k$). This is true at the start (empty) and is preserved by every step: a hit moves the page to most recent; a fault adds the new page as most recent and removes the least recent, which keeps the $k$ most recent. Similarly with $k + 1$ frames, RAM holds the $k + 1$ most recently used distinct pages. The $k$ most recent are a subset of the $k + 1$ most recent, so at every step the contents with $k$ frames are a subset of the contents with $k + 1$ frames (the **inclusion property**). Hence any reference that is a hit with $k$ frames is in the larger set too, so is also a hit with $k + 1$ frames. Every fault with $k + 1$ frames is therefore also a fault with $k$ frames, and LRU with $k + 1$ frames never has more faults. $\blacksquare$

FIFO fails because what it holds depends on arrival times, which change with the number of frames, so its contents with $k$ frames need not be a subset of its contents with $k + 1$ frames. (In the simulation, LRU on the same string gave 10 faults with 3 frames and 8 with 4, falling as the proof requires.)
:::

# Common mistakes
- Describing paging as "dividing memory into pages" without saying the pages are a **fixed size** and of the same size as the frames.
- Describing segments as "smaller pages". Segments are **variable-sized logical** units; pages are **fixed-size physical** ones.
- Writing that virtual memory is "the hard drive" or "extra RAM". It is part of **secondary storage** used as an extension of RAM, with pages swapped between them.
- Saying thrashing is a hardware fault, or that it damages the disk. It is a performance collapse caused by excessive swapping.
- Forgetting **why** virtual memory is slow: secondary storage is far slower than RAM, so each page fault is very costly.
- In translation questions, changing the offset. The offset is the same in the logical and physical address; only the page number is replaced by the frame number.
- Getting fragmentation the wrong way round: paging causes **internal** fragmentation; segmentation causes **external** fragmentation.
- For segmentation, forgetting the limit check, or using $\le$ instead of $<$: with limit 300, offset 300 is already outside the segment.
- Naming OS functions without describing them ("memory management, file management") when the question says "describe".

# Exam technique
- Learn the definitions with their key adjectives: paging is **fixed-size** and **physical**; segmentation is **variable-size** and **logical**; virtual memory uses **secondary storage**; thrashing means **more time swapping than processing**.
- For comparisons, use "whereas" and keep the two sides parallel.
- For virtual memory, tell it as a sequence: RAM full; pages not in use moved to secondary storage; page needed again causes a page fault; it is swapped back in and another page swapped out.
- In address translation, write $p = a \operatorname{div} s$, $d = a \bmod s$, look up $f$, then $f \times s + d$. With power-of-two sizes in binary, split the bits.
- For "describe a function of the OS", say what resource is managed and how, in one or two sentences, and give an example.
- If asked how to improve a thrashing system, "add more RAM" is the expected answer; explain that it allows more pages to stay in main memory, so fewer page faults occur.

# Board notes
- OCR H446 (A level) and H046 (AS) both include 1.2.1 (a) the need for, function and purpose of operating systems and (b) memory management (paging, segmentation and virtual memory), examined on component 01. Named page replacement algorithms (FIFO, LRU), TLBs and Belady's anomaly are beyond OCR and are included here to deepen understanding and for university preparation.
- AQA (7517) covers the role of the operating system in managing resources but does not go into paging and segmentation in the same detail; OCR's treatment is more technical.
- The Cambridge Part IA Operating Systems course covers exactly these ideas with more precision: address translation, page tables, TLBs, page replacement (including LRU approximations such as the clock algorithm) and working sets. This lesson's stretch problem is in its spirit.

# Connections
- **RAM, ROM and virtual storage** (1.1.3): RAM is the physical memory being managed; the logical and physical translation is the same idea as storage virtualisation; virtual memory is distinguished there from virtual storage.
- **CPU components and the fetch-decode-execute cycle** (1.1.1): every fetch puts an address in the MAR; with an MMU that address is logical and is translated before it reaches the address bus.
- **Interrupts and scheduling algorithms** (1.2.1): a page fault is an interrupt; while one process waits for its page, the scheduler runs another.
- **BIOS, device drivers and virtual machines** (1.2.1): device drivers carry out the OS's device-management function; virtual machines extend the "extended machine" view of the OS.
- **Data structures** (1.4.2): the page table is an array indexed by page number; the FIFO replacement list is a queue.
- **Processor performance factors**: the average access time formula is the same as for cache hit rates.

# Summary
- An operating system manages the hardware resources (processor, memory, devices, storage) and provides a platform for applications and an interface for the user. Its functions include memory management, scheduling, interrupt handling, device management through drivers, file management, security and the user interface.
- Memory management solves allocation, protection, relocation and sharing, by separating **logical** addresses (used by programs) from **physical** addresses (in RAM), with the MMU translating every access using tables set up by the OS.
- **Paging**: fixed-size pages map to same-size frames through a page table; physical address $= f \times \text{page size} + d$; no external fragmentation, but internal fragmentation in the last page.
- **Segmentation**: variable-size logical segments, each with a base and limit; physical address $=$ base $+$ offset after the check offset $<$ limit; natural protection and sharing, but external fragmentation.
- **Virtual memory** uses secondary storage to extend RAM: pages not in use are swapped out; accessing one causes a page fault and it is swapped back in.
- Page faults are hugely expensive, so the average access time $(1-p)t_m + p\,t_f$ is dominated by even tiny fault rates. When RAM is too small for the working sets, the system **thrashes**: it spends more time swapping than processing. The cure is more RAM.
- FIFO and LRU are two page replacement policies; LRU uses locality and never suffers Belady's anomaly.

# Sources
- OCR, A level Computer Science specification H446 (and AS H046), Component 01, section 1.2.1 (a) the need for, function and purpose of operating systems and (b) memory management (paging, segmentation and virtual memory).
- Craig 'n' Dave, OCR A level (H046-H446) SLR4 video 014 "Paging, segmentation and virtual memory" (craigndave.org), for OCR's framing: paging, segmentation, paging versus segmentation, and how a computer copes with running out of memory.
- R. Arpaci-Dusseau and A. Arpaci-Dusseau, *Operating Systems: Three Easy Pieces*: chapter 16 (segmentation), chapter 17 (free-space management), chapter 18 (paging: introduction), chapter 19 (translation lookaside buffers), chapters 21 and 22 (swapping: mechanisms and policies, including FIFO, LRU and Belady's anomaly).
- CS50x, week 4 notes (memory), for the programmer's view of addresses.
- Isaac Computer Science (now Ada Computer Science), topic pages on operating systems and memory management.
- L. A. Bélády, R. A. Nelson and G. S. Shedler, "An anomaly in space-time characteristics of certain programs running in a paging machine", *Communications of the ACM* 12(6), 1969.

# Retrieval
Q: Give the two broad purposes of an operating system.
A: To manage the hardware resources (processor, memory, devices, storage), and to provide a platform for applications and an interface for the user.
Q: What is the difference between a logical and a physical address?
A: A logical address is the address a program uses in its own address space; a physical address is the actual location in RAM. The MMU translates logical to physical.
Q: Define paging.
A: Dividing a process's logical memory into fixed-size pages, placed in physical frames of the same size, with a page table mapping each page to its frame.
Q: Define segmentation.
A: Dividing a program's memory into variable-sized logical segments (e.g. code, data, stack, modules), each with a base and limit in a segment table.
Q: How is a physical address formed under paging?
A: Frame number × page size + offset, where page = address div page size and offset = address mod page size.
Q: How is a physical address formed under segmentation?
A: Base + offset, after checking that offset < limit; otherwise a segmentation fault.
Q: Which kind of fragmentation does each scheme suffer?
A: Paging: internal (unused space in the last page). Segmentation: external (unusable holes between segments).
Q: What is virtual memory?
A: Using part of secondary storage as an extension of RAM, swapping pages not currently needed out to it and back when they are needed.
Q: What is a page fault?
A: An interrupt raised when a process accesses a page that is not in RAM, so the OS must load it from secondary storage.
Q: What is disk thrashing, and what is the cure?
A: When the computer spends more time swapping pages between RAM and disk than doing useful work, because RAM is too small; the cure is more RAM (or running fewer programs).
Q: How many bits of offset do 4 KiB pages need?
A: 12, since 4096 = 2^12.
Q: Which page does LRU replace?
A: The page whose most recent use was longest ago.

# Questions
::: q mcq d1 id=mmp-01 sec=1
Which is the best statement of the purpose of an operating system?
- [ ] To translate high-level programs into machine code
- [x] To manage the computer's hardware resources and provide a platform for applications and an interface for the user
- [ ] To store the start-up instructions in ROM
- [ ] To protect the computer from viruses
--- explanation
The OS manages resources and provides a platform and interface. Translation is done by compilers and interpreters; start-up instructions are firmware in ROM; anti-virus software is a utility, and security is only one OS function among many.
:::

::: q mcq d2 id=mmp-02 sec=2
A printer is connected to a computer. Which OS function translates the OS's general print commands into commands this model of printer understands?
- [ ] Memory management
- [ ] Processor scheduling
- [x] Device management through a device driver
- [ ] File management
--- explanation
Device drivers translate between the OS and specific hardware. Memory management, scheduling and file management deal with RAM, processor time and secondary storage organisation respectively.
:::

::: q mcq d2 id=mmp-03 sec=3
Why is protection a necessary part of memory management?
- [ ] So that RAM keeps its contents when the power is off
- [x] So that one process cannot read or overwrite the memory of another process or of the OS
- [ ] So that programs run faster
- [ ] So that pages are the same size as frames
--- explanation
Protection keeps processes' memory separate, preventing crashes and theft of data. Volatility is a property of RAM; speed is not the purpose of protection; page and frame sizes are a design feature of paging.
:::

::: q mcq d2 id=mmp-04 sec=4
Two processes both use logical address 1000. What happens?
- [ ] One process must be stopped, because they would use the same byte of RAM
- [ ] The second process is given address 1001 instead
- [x] Each logical address is translated to a different physical address using that process's own tables
- [ ] Both read the same value, which is how processes share data
--- explanation
Each process has its own logical address space, translated by the MMU through its own tables, so the same logical address maps to different physical locations. Nothing needs stopping or renumbering, and sharing happens only if the OS deliberately maps both to the same memory.
:::

::: q numeric d1 id=mmp-05 sec=5 answer=8072 tol=0
Pages are 1024 bytes and page 4 of a process is in frame 7. What physical address does logical address 5000 translate to?
--- explanation
Page $= 5000 \operatorname{div} 1024 = 4$, offset $= 904$. Physical $= 7 \times 1024 + 904 =$ **8072**.
:::

::: q numeric d2 id=mmp-06 sec=5 answer=1343 tol=0
A system has 16-bit addresses and 256-byte pages. Logical address 1A3F (hexadecimal) is in a page held in frame 5. What is the physical address, in denary?
--- explanation
The low 8 bits, $\texttt{3F} = 63$, are the offset; the page number is $\texttt{1A} = 26$. Physical $= 5 \times 256 + 63 =$ **1343** ($\texttt{053F}$ in hexadecimal).
:::

::: q numeric d2 id=mmp-07 sec=5 answer=2288 tol=0
A process needs 10,000 bytes and pages are 4096 bytes. How many bytes are lost to internal fragmentation?
--- explanation
Three pages are needed: $3 \times 4096 = 12{,}288$. Waste $= 12{,}288 - 10{,}000 =$ **2288** bytes.
:::

::: q mcq d2 id=mmp-08 sec=6
Segment 1 has base 6500 and limit 1200. What happens to the logical address (1, 750)?
- [ ] It is refused, because 750 is less than 1200
- [x] It translates to physical address 7250
- [ ] It translates to physical address 750
- [ ] It translates to physical address 6500 × 750
--- explanation
$750 < 1200$, so the access is allowed and the physical address is base $+$ offset $= 6500 + 750 = 7250$. Being less than the limit means valid, not refused; the offset alone ignores the base; and segmentation adds the base, it does not multiply.
:::

::: q mcq d2 id=mmp-09 sec=6
Which problem is caused by segmentation but not by paging?
- [x] External fragmentation: free memory split into holes too small for a new segment
- [ ] Internal fragmentation in the last page
- [ ] Page faults
- [ ] The need for a page table
--- explanation
Variable-sized contiguous segments leave holes between them: external fragmentation. Internal fragmentation and page tables belong to paging; page faults belong to paged virtual memory.
:::

::: q mcq d2 id=mmp-10 sec=7
Which statement correctly contrasts paging and segmentation?
- [ ] Pages are logical divisions, whereas segments are physical divisions
- [x] Pages are fixed-size physical divisions, whereas segments are variable-size logical divisions
- [ ] Both divide memory into blocks of the same size
- [ ] Segments are always smaller than pages
--- explanation
Pages are fixed-size and physical; segments are variable-size and logical. The first option swaps the two; segments are not the same size; and segments may be larger or smaller than a page.
:::

::: q mcq d1 id=mmp-11 sec=8
What is virtual memory?
- [ ] Memory inside the processor that is faster than RAM
- [ ] Storage that appears local but is located in the cloud
- [x] Part of secondary storage used as an extension of RAM, with pages swapped between them
- [ ] The ROM that holds the bootstrap loader
--- explanation
Virtual memory extends RAM using secondary storage. Fast memory in the processor is cache or registers; cloud-backed apparent local storage is virtual storage; ROM holds the firmware.
:::

::: q numeric d2 id=mmp-12 sec=8 answer=180 tol=0.5
RAM takes 100 ns and a page fault takes 8 ms to handle. One access in 100,000 causes a page fault. What is the average access time, in nanoseconds, to the nearest nanosecond?
--- explanation
$0.99999 \times 100 + 0.00001 \times 8{,}000{,}000 = 99.999 + 80 = 179.999 \approx$ **180 ns**.
:::

::: q numeric d2 id=mmp-13 sec=9 answer=7 tol=0
How many page faults does FIFO cause with 3 frames, starting empty, on the reference string 1, 2, 3, 1, 4, 1, 2, 5, 1, 2?
--- explanation
Faults on 1, 2, 3, then 4 (removing 1), 1 (removing 2), 2 (removing 3), 5 (removing 4): **7** faults. The second 1 and the final 1 and 2 are hits.
:::

::: q mcq d2 id=mmp-14 sec=9
What is disk thrashing?
- [ ] Physical damage to a hard disk caused by heavy use
- [ ] Defragmenting a disk to speed it up
- [x] The computer spending more time swapping pages between RAM and secondary storage than executing programs
- [ ] Moving files to cloud storage
--- explanation
Thrashing is a performance collapse from excessive swapping. It is not physical damage, not defragmentation, and unrelated to cloud storage.
:::

::: q mcq d2 id=mmp-15 sec=10
A question asks: "State two differences between paging and segmentation." Which answer earns both marks most reliably?
- [ ] "Paging uses pages and segmentation uses segments. Paging is better."
- [x] "Pages are fixed in size whereas segments vary in size. Pages are physical divisions whereas segments are logical divisions of the program."
- [ ] "Paging is used in virtual memory. Segmentation is older."
- [ ] "Paging is faster. Segmentation is slower."
--- explanation
Matched pairs using the key adjectives (fixed versus variable, physical versus logical) earn the marks. The others restate names, make unsupported judgements or vague claims.
:::

::: q written d2 id=mmp-16 sec=8 marks=4
Explain what is meant by virtual memory and why it is needed.
--- markscheme
- B1 When RAM is full / insufficient, part of secondary storage is used as if it were RAM.
- B1 Pages (or segments) not currently needed are moved (swapped) from RAM to secondary storage...
- B1 ...and moved back into RAM when they are needed (page fault), with another page swapped out.
- B1 Needed so that more programs / larger programs can run than would fit in the RAM available.
--- model
Virtual memory is a technique in which the operating system uses part of secondary storage as an extension of main memory when RAM is full. Pages of processes that are not currently being used are moved out of RAM to this area, freeing frames for other pages. When a page that has been moved out is needed again, a page fault occurs and the OS swaps it back into RAM, moving another page out if necessary. It is needed because the programs a user runs may together need more memory than the RAM installed; virtual memory allows them to run anyway.
--- explanation
The swap in, swap out sequence and the reason it is needed carry the marks.
:::

::: q written d3 id=mmp-17 sec=9 marks=5
A user's computer becomes very slow when many large programs are open, and the disk is constantly active. Explain what is happening and suggest how the problem could be solved.
--- markscheme
- B1 Identifies disk thrashing.
- B1 RAM is too small for the pages the open programs are using, so virtual memory is in heavy use.
- B1 Pages are swapped out to secondary storage and are needed again almost immediately, causing repeated page faults.
- B1 Secondary storage is much slower than RAM, so the computer spends more time swapping than executing instructions.
- B1 Solution: install more RAM (or close programs); a faster SSD reduces but does not remove the problem.
--- model
The computer is thrashing. The open programs need more pages than the RAM can hold, so the operating system is using virtual memory heavily. Pages are swapped out to secondary storage to make room, but they are needed again almost immediately, so page faults keep occurring and more pages must be swapped. Because secondary storage is many thousands of times slower than RAM, the computer spends most of its time moving pages rather than executing programs, which is why it is slow and the disk is always busy. The best solution is to install more RAM so that the pages the programs need can stay in main memory; in the short term, closing some programs frees frames.
--- explanation
Name it, explain the mechanism, explain why it is slow, and cure it: one mark each, plus the RAM solution.
:::

::: q written d3 id=mmp-18 sec=7 marks=6
Compare paging and segmentation as methods of memory management. Your answer should refer to how memory is divided, how addresses are translated, and fragmentation.
--- markscheme
- B1 Paging divides memory into fixed-size pages / frames of equal size...
- B1 ...whereas segmentation divides it into variable-sized segments.
- B1 Pages are physical divisions regardless of content, whereas segments are logical units of the program (e.g. code, data, stack, modules).
- B1 Paging translates via a page table: frame number × page size + offset (offset unchanged).
- B1 Segmentation translates via a segment table: base + offset, with a check that offset < limit.
- B1 Paging suffers internal fragmentation but no external; segmentation suffers external fragmentation (holes between segments).
--- model
Paging divides a process's memory into pages of a fixed size, placed in physical frames of exactly the same size, whereas segmentation divides it into segments of varying sizes. Pages are physical divisions made at regular intervals regardless of what the program contains, whereas segments are logical units that correspond to parts of the program, such as its code, its data, its stack or a module. Under paging, a logical address is split into a page number and an offset; the page table gives the frame number, and the physical address is the frame number times the page size plus the offset. Under segmentation, the address is a segment number and an offset; the segment table gives the segment's base and limit, the hardware checks that the offset is less than the limit, and the physical address is the base plus the offset. Paging wastes some space inside the last page of each process (internal fragmentation) but, because any page fits any frame, it has no external fragmentation. Segmentation has little internal waste, but because segments vary in size and must be contiguous, free memory breaks up into holes that may be too small to use (external fragmentation).
--- explanation
Each of the three required aspects contributes two marks when both sides are given.
:::

::: q mcq d1 id=mmp-19 sec=5 kind=detail
What is the name of the hardware that translates logical addresses into physical addresses?
- [ ] The arithmetic logic unit
- [x] The memory management unit (MMU)
- [ ] The memory data register
- [ ] The page file
--- explanation
The MMU translates addresses using the OS's tables. The ALU does arithmetic and logic; the MDR holds data being transferred; the page file is the swap area on disk.
:::

::: q mcq d2 id=mmp-20 sec=5 kind=detail
With 4 KiB pages and 32-bit logical addresses, how many bits form the page number?
- [ ] 12
- [ ] 32
- [x] 20
- [ ] 4
--- explanation
4 KiB $= 2^{12}$, so 12 bits are the offset and $32 - 12 = 20$ bits the page number. 12 is the offset, 32 the whole address, and 4 confuses KiB with bits.
:::

::: q mcq d2 id=mmp-21 sec=6 kind=detail
A segment has limit 300. Which offset is the last valid one?
- [ ] 300
- [x] 299
- [ ] 301
- [ ] 0
--- explanation
Valid offsets satisfy $0 \le d < 300$, so the last is **299**. Offset 300 is the first one outside the segment; 0 is the first valid one, not the last.
:::

::: q mcq d2 id=mmp-22 sec=8 kind=detail
What does the valid (present) bit in a page table entry record?
- [x] Whether the page is currently in RAM
- [ ] Whether the page has been checked for viruses
- [ ] Whether the offset is less than the limit
- [ ] Whether the page belongs to the operating system
--- explanation
The valid bit says whether the page is in a frame; if it is 0, an access causes a page fault. The limit check belongs to segmentation; virus checking and ownership are not what this bit records.
:::

::: q mcq d2 id=mmp-23 sec=9 kind=detail
Which page does LRU choose to replace?
- [ ] The page that arrived in RAM first
- [x] The page whose most recent use was longest ago
- [ ] The page used least often in total
- [ ] A page chosen at random
--- explanation
LRU replaces the least **recently** used page. The page that arrived first is FIFO's choice; least often used in total is a different policy (LFU); random is another.
:::

::: q numeric d3 id=mmp-24 sec=9 kind=detail answer=10 tol=0
In the stretch problem's string 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5, how many faults does FIFO cause with 4 frames?
--- explanation
**10**, one more than the 9 faults with 3 frames: Belady's anomaly.
:::

::: q mcq d2 id=mmp-25 sec=2 kind=detail
Which OS function responds to a signal from the keyboard by suspending the current process and running a service routine?
- [ ] File management
- [x] Interrupt handling
- [ ] Memory management
- [ ] Providing a user interface
--- explanation
Responding to hardware signals by running an interrupt service routine is interrupt handling. The user interface may then display the key, but the response to the signal itself is the interrupt mechanism.
:::

::: q mcq d3 id=mmp-26 sec=10
A 6-mark question asks: "Explain how virtual memory allows a computer to run more programs than will fit in RAM, and why this can reduce performance." Which plan is best?
- [ ] Define RAM and ROM, then list OS functions
- [ ] Describe segmentation in detail, then say virtual memory is slow
- [x] Explain swapping pages between RAM and secondary storage and page faults, then explain that secondary storage is much slower, leading to thrashing when RAM is too small
- [ ] Explain how a NAS stores files
--- explanation
The plan answers both halves: the mechanism (swapping, page faults) and the cost (slow secondary storage, thrashing). The others are off the question or address only one half.
:::
