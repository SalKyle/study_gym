---
id: ocs.1-1-processors-input-output-and-.ram-rom-and-virtual-storage
title: RAM, ROM and virtual storage
version: 1
updated: 2026-12-27
minutes: 95
---
# Objectives
- State the characteristics of RAM and ROM (volatility, whether they can be written in normal use, typical capacity) and explain what each is used for in a computer system.
- Explain why a computer needs both RAM and ROM, using the boot sequence as the central example.
- Distinguish DRAM from SRAM, and mask ROM, PROM, EPROM, EEPROM and flash, and say where each is used.
- Place RAM, ROM, cache, registers and secondary storage in the memory hierarchy and explain the trade-off between speed, capacity, cost and volatility.
- Define virtual storage as OCR uses it (storage that appears local but is physically elsewhere), distinguish logical from physical storage, and describe network attached storage, storage area networks and cloud storage.
- Evaluate virtual storage for a given scenario, giving benefits and drawbacks that fit the context.
- Distinguish virtual storage from virtual memory, and carry out the calculations that appear in this topic: addressable memory, transfer times and average access times.

# Prerequisites
- The CPU, the buses and the fetch-decode-execute cycle (the lesson on CPU components): especially the idea that the address bus width fixes how many locations can be addressed.
- Binary prefixes and units: bits and bytes, and the difference between $10^9$ (giga) and $2^{30}$ (gibi).
- The lesson on input, output and storage devices is helpful but not essential: magnetic, flash and optical storage are mentioned here only where they explain RAM, ROM or virtual storage.

# Why memory and storage matter
A processor can only work on what it can reach quickly. The fetch-decode-execute cycle fetches every instruction from **main memory**, and most instructions read or write data in main memory too. So the kind of memory a computer has, how much of it there is, how fast it is and what happens to it when the power goes off, shape everything the computer can do.

Two questions organise this whole lesson.

1. **What happens when the power is switched off?** Some memory forgets everything (it is **volatile**); some keeps its contents (it is **non-volatile**). A computer needs both: fast volatile memory to work in, and non-volatile memory so that it knows what to do when it is switched on again.
2. **Where is the data physically?** A file that looks as though it is on "drive S:" might be on a disk in the same box, on a server in the next room, or spread over many disks in a data centre on another continent. The user sees a **logical** view; the hardware is the **physical** reality. Hiding the second behind the first is the idea of **virtual storage**.

OCR's specification (H446, and the AS course H046) places this material in section 1.1.3, input, output and storage, as two short points: **(c) RAM and ROM** and **(d) virtual storage**. Short in the specification does not mean easy in the exam. Questions on this topic are usually worth two to six marks and test whether you can use the vocabulary precisely: "RAM is volatile" earns a mark; "RAM is temporary" usually does not, because it is not clear what is temporary. Longer questions put the ideas into a context ("a small architecture firm is considering moving its files to cloud storage; discuss...") and reward answers that apply each point to that firm rather than reciting a list.

The topic also connects to two later ones. Section 1.2.1 covers **virtual memory**, which is what an operating system does when RAM runs out, and is easily confused with virtual storage. And section 1.3 covers networks, which virtual storage depends on completely. Getting the definitions clean here saves marks in both.

Pause and predict: before reading on, decide which of these must survive the power being switched off: the instructions the processor runs first when you press the power button, the document you are editing, the operating system. What does your answer suggest about where each is kept?

# The memory hierarchy
No single technology is fast, large, cheap and non-volatile all at once. Computer designers therefore use several kinds of memory in layers, called the **memory hierarchy**. Near the top are small, very fast, expensive memories close to the processor; near the bottom are large, slow, cheap ones further away.

::: viz svg | The memory hierarchy. Moving up, each level is faster and costs more per byte, so there is less of it. Moving down, capacity grows and cost per byte falls. Notice where the line between volatile and non-volatile falls: everything above secondary storage forgets its contents when the power goes.
<svg viewBox="0 0 640 330" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif" font-size="13">
<polygon points="320,15 380,75 260,75" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="320" y="62" fill="currentColor" text-anchor="middle" font-weight="600">Registers</text>
<polygon points="260,75 380,75 430,125 210,125" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="320" y="106" fill="currentColor" text-anchor="middle" font-weight="600">Cache (SRAM)</text>
<polygon points="210,125 430,125 480,175 160,175" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="320" y="156" fill="currentColor" text-anchor="middle" font-weight="600">Main memory: RAM (DRAM) and ROM</text>
<line x1="120" y1="195" x2="520" y2="195" stroke="currentColor" stroke-dasharray="6 4"/>
<text x="525" y="199" fill="currentColor" font-size="11">volatile above (except ROM)</text>
<polygon points="160,175 480,175 530,225 110,225" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="320" y="210" fill="currentColor" text-anchor="middle" font-weight="600">Secondary storage: SSD, hard disk</text>
<polygon points="110,225 530,225 590,290 50,290" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="320" y="262" fill="currentColor" text-anchor="middle" font-weight="600">Off-line and remote: optical, tape, network, cloud</text>
<line x1="30" y1="285" x2="30" y2="25" stroke="currentColor" stroke-width="2"/>
<polygon points="30,15 24,27 36,27" fill="currentColor"/>
<text x="40" y="40" fill="currentColor" font-size="11">faster,</text>
<text x="40" y="54" fill="currentColor" font-size="11">dearer per byte</text>
<line x1="610" y1="25" x2="610" y2="285" stroke="currentColor" stroke-width="2"/>
<polygon points="610,295 604,283 616,283" fill="currentColor"/>
<text x="600" y="275" fill="currentColor" font-size="11" text-anchor="end">larger,</text>
<text x="600" y="289" fill="currentColor" font-size="11" text-anchor="end">cheaper per byte</text>
<text x="320" y="318" fill="currentColor" text-anchor="middle" font-size="11">typical access: register under 1 ns, cache 1 to 10 ns, DRAM about 100 ns, SSD about 100 µs, hard disk about 10 ms</text>
</svg>
:::

The numbers at the foot of the diagram are **orders of magnitude**, not specifications of any particular machine, but the ratios are what matter. If reading RAM takes about 100 nanoseconds and reading a hard disk takes about 10 milliseconds, the disk is $10^{-2} / 10^{-7} = 100{,}000$ times slower. A solid state drive at about 100 microseconds is still about $1000$ times slower than RAM. These ratios explain three things you will meet in this lesson and the next: why programs must be copied into RAM before they run, why a computer slows dramatically when RAM runs out, and why storage that is reached over a network feels slower again.

Why not build the whole computer from the fastest memory? Because fast memory costs much more per byte and takes more space and power per bit. Cache memory is built from **SRAM**, which needs several transistors per bit; main memory is built from **DRAM**, which needs one transistor and one tiny capacitor per bit, so many more bits fit on a chip for the same cost. The hierarchy gives the processor most of the speed of the top levels with most of the capacity of the bottom levels, because programs tend to use the same small set of instructions and data repeatedly (the **principle of locality**), so keeping that small set high in the hierarchy pays off.

Main memory, the level this lesson is mostly about, is the level the processor addresses directly. The address bus and data bus connect the CPU to it, and every address the MAR puts on the address bus names a location in main memory. Main memory is made of two kinds of chip: **RAM**, which can be read and written, and **ROM**, which can only be read in normal use. Both are **directly addressable** by the processor; secondary storage is not. To run a program stored on a disk, the operating system must first copy it into RAM.

Pause and predict: a laptop has 16 GB of RAM and a 1 TB SSD. Which of these is part of main memory? If the laptop runs a program from the SSD, where must the program be before the processor can fetch its first instruction?

# RAM: random access memory
**RAM (random access memory)** is the main memory the computer works in. Its defining characteristics, the ones mark schemes look for, are:

- **Volatile**: its contents are lost when the power is switched off.
- **Read and write**: the processor can both read from it and write to it, as often as it likes, during normal operation.
- **Random access**: any location can be read or written directly, in about the same time, whatever its address. (This is the origin of the name. It contrasts with sequential access, as on a tape, where reaching location 1,000,000 means passing everything before it.)
- **Larger than ROM** in a typical general-purpose computer: gigabytes, where the ROM is megabytes.

What RAM is **used for**: it holds the **parts of the operating system** currently in use, the **programs currently running** (the applications the user has open), and the **data those programs are using** (the open document, the image being edited, the web page being displayed). Everything the processor fetches during normal operation, other than the start-up firmware, comes from RAM or from the caches that hold copies of parts of it.

The phrase "currently in use" matters. RAM does not store "programs" in general; the disk does that. RAM holds what is running now. When you close an application, the operating system frees its part of RAM for other uses. When you switch the computer off, RAM is cleared, which is why unsaved work is lost.

## Why more RAM can make a computer faster
More RAM does not make the processor itself faster. What it does is allow more programs and more data to be held in main memory at once. If there is not enough RAM for everything that is running, the operating system must move some of it out to secondary storage and bring it back when needed (virtual memory, below). Because secondary storage is around a thousand to a hundred thousand times slower than RAM, this moving slows the whole system down. Adding RAM reduces or removes that need, so the computer spends less time waiting for the disk. Once there is enough RAM for the workload, adding more makes little further difference. A good exam answer says exactly this: more RAM helps **if** the computer is currently running short of RAM, because it reduces the use of virtual memory.

## DRAM and SRAM
There are two main kinds of RAM. You will not lose marks for not knowing these, but they explain the memory hierarchy and they often appear in better answers.

| | DRAM (dynamic RAM) | SRAM (static RAM) |
|---|---|---|
| How a bit is stored | Charge on a capacitor, with one transistor | A flip-flop circuit of several transistors (often six) |
| Refreshing | Must be refreshed thousands of times a second, because the charge leaks away | Needs no refreshing while powered |
| Speed | Slower | Faster |
| Density and cost | More bits per chip, cheaper per bit | Fewer bits per chip, dearer per bit |
| Typical use | Main memory | Cache memory inside the processor |

Both are volatile. "Static" does not mean non-volatile: SRAM keeps its contents without refreshing **only while it has power**.

Pause and predict: a games console designer can afford either 16 GB of DRAM or 1 GB of SRAM for the same price. Which should be main memory, and why would choosing the other be a poor trade?

# ROM: read only memory
**ROM (read only memory)** is memory whose contents are fixed in normal operation. Its characteristics are the mirror image of RAM's:

- **Non-volatile**: its contents are kept when the power is switched off.
- **Read only** in normal use: the processor can read it but cannot write to it (or, for modern flash-based ROM, can only rewrite it by a special update process, not by ordinary store instructions).
- **Small**: typically a few megabytes in a PC, because it only needs to hold start-up instructions.
- Like RAM, it is **directly addressable** by the processor: it occupies part of the address space, so the processor can fetch instructions from it.

What ROM is **used for**: it holds the instructions the computer needs **when it is first switched on**, before anything has been loaded into RAM. In a PC these are the **firmware** (traditionally called the **BIOS**, now usually **UEFI**), which includes the **bootstrap loader**: the small program that tests the hardware and then finds the operating system on secondary storage and starts loading it into RAM. ROM is also used to hold the whole program in many **embedded systems**, such as the controller of a washing machine, a microwave or a car's engine management unit, where the program never changes and there may be no disk at all.

Why must start-up code be in non-volatile memory? When the computer is switched on, RAM is empty: whatever it held before was lost when the power went off. But the processor starts the fetch-decode-execute cycle straight away, fetching from a fixed address built into its design. If that address were in RAM, the processor would fetch meaningless values. So the address the processor starts from is in ROM, and the first instructions it runs are whatever the manufacturer stored there.

Why must start-up code be read only? Because if an ordinary program could overwrite it, a bug or a piece of malware could leave the computer unable to start. Making it read only in normal use protects it.

## Kinds of ROM
The name "read only" is historical. Over time, manufacturers have found ways to make ROM rewritable in special circumstances, while keeping it non-volatile.

| Type | How the contents are written | Can they be changed? |
|---|---|---|
| Mask ROM | Built into the chip during manufacture | Never |
| PROM (programmable ROM) | Written once, after manufacture, by a device that blows tiny fuses | No: one time only |
| EPROM (erasable PROM) | Written electrically | Erased all at once by ultraviolet light through a window in the chip, then rewritten |
| EEPROM (electrically erasable PROM) | Written electrically | Erased and rewritten electrically, a byte at a time, without removing the chip |
| Flash memory | Written electrically | Erased electrically in blocks; a type of EEPROM, cheaper and denser |

Modern PC firmware is stored in **flash memory**. This is why you can "update the BIOS": a special update program erases a block of the flash and writes the new firmware. In normal operation the processor treats it as read only. Exam answers should still describe ROM as read only and non-volatile; you can add that modern firmware is held in flash so that it can be updated, which shows understanding.

Notice that flash memory also appears in solid state drives and USB memory sticks, which are **secondary storage**, not ROM. The same technology plays two different roles: in the firmware chip it is directly addressable start-up memory; in an SSD it is behind a storage controller and the processor reaches it only through the operating system's file system. What makes something ROM is its role and its read-only use, not just the chip technology.

Pause and predict: an engineer wants to fix a bug in the firmware of a burglar alarm that has already been installed in thousands of homes. Which kinds of ROM in the table would make that possible without replacing the chip?

# Comparing RAM and ROM, and the boot sequence
The comparison is a favourite short question, so it is worth knowing as a table and as a story.

| | RAM | ROM |
|---|---|---|
| Volatile? | Yes: contents lost when power is off | No: contents kept when power is off |
| Can the processor write to it in normal use? | Yes | No |
| Typical size in a PC | Gigabytes | Megabytes |
| Holds | The operating system, programs and data currently in use | The start-up instructions: firmware (BIOS or UEFI) and the bootstrap loader |
| Directly addressable by the CPU? | Yes | Yes |

A useful property to sort memory by is the pair of yes or no answers to "volatile?" and "writable in normal use?". The interactive diagram below asks you to use it.

::: viz venn | Region A holds memory that is volatile; region B holds memory the processor can write to in normal use. Shade the region for memory that is writable but keeps its contents without power, then check. Flash memory in an SSD and EEPROM are examples that live there; RAM is in A and B; mask ROM is outside both.
A: volatile
B: writable in normal use
check: B and not A
:::

## The boot sequence
The **boot sequence** (or booting, from "pulling yourself up by your bootstraps") is the clearest example of why a computer needs both kinds of memory. Step through it below.

::: viz steps | The boot sequence of a PC. At each step, notice which memory is involved and whether it is volatile. The handover from ROM to RAM is the whole reason a computer needs both.
**1. Power on.** RAM is empty: its contents were lost when the power was last switched off. The processor resets and its program counter is set to a fixed address, built into the processor, that lies in the firmware ROM.
--- step
**2. Firmware runs from ROM.** The processor fetches and executes the firmware (BIOS or UEFI) instructions stored in ROM. Because ROM is non-volatile, these are present even though the machine has just been switched on.
--- step
**3. Power-on self-test (POST).** The firmware checks that essential hardware works: the processor, RAM, the graphics hardware, the keyboard. A fault is reported with an error message or a pattern of beeps.
--- step
**4. Find a boot device.** The firmware looks through the storage devices in a configured order (SSD, USB stick, network) for one that holds an operating system. These settings are themselves kept in non-volatile memory so they survive a power cut.
--- step
**5. Bootstrap loader.** The firmware's bootstrap loader reads a small boot loader program from the chosen device into RAM and jumps to it, by overwriting the program counter with its address.
--- step
**6. Load the operating system.** The boot loader copies the operating system kernel from secondary storage into RAM and passes control to it. From now on, the processor fetches its instructions from RAM.
--- step
**7. Normal operation.** The operating system loads other programs from storage into RAM when the user runs them. ROM is no longer needed until the next time the computer is switched on or restarted.
:::

Read the story as a chain of necessities. RAM is volatile, so at power on it is empty; therefore the first instructions must come from non-volatile memory, ROM. ROM is small and fixed, so it cannot hold the operating system; therefore its job is just to load the operating system from secondary storage into RAM. Secondary storage cannot be addressed directly by the processor; therefore the operating system must be copied into RAM before it runs. Each step is forced by a property of the memory involved.

There is a second way to see the same point, through the address space. Imagine the processor's addresses as a long line from 0 upwards. Part of that line (in a PC, near the top of the address space; in many small systems, starting at address 0) is mapped to ROM chips; most of it is mapped to RAM chips. The processor does not "know" which is which; it simply puts an address on the address bus, and the memory hardware routes the request to the right chip. A write to a ROM address simply has no effect. At reset the program counter holds an address in the ROM part of the line, so the very first fetch comes from ROM. This picture explains why both RAM and ROM count as main memory, and why secondary storage does not: secondary storage is not on the line at all.

# When RAM runs out: virtual memory
This section is a bridge to section 1.2.1 of the specification, where it is covered in full; it is here because examiners like to ask how a computer copes when RAM is full, and because "virtual memory" and "virtual storage" are easily confused.

Suppose the programs a user has open need more memory than the RAM contains. Rather than refusing to open another program, the operating system uses **virtual memory**: it sets aside part of **secondary storage** (a page file or swap area) and treats it as an extension of RAM. Parts of programs that are not being used at the moment are moved out of RAM to this area, freeing RAM for what is being used. When a part that was moved out is needed again, the operating system moves it back into RAM, moving something else out to make room.

To the running programs, it looks as though there is more RAM than there really is. The cost is speed. Every time something must be brought back from secondary storage, the program has to wait for a device about a thousand (SSD) to a hundred thousand (hard disk) times slower than RAM. If memory is very short, the operating system can spend more time moving pages in and out than running programs, a state called **disk thrashing**, and the computer becomes almost unusable.

The size of the slowdown is easy to estimate with a weighted average. Let RAM take $t_m$ to access and let a fraction $p$ of accesses need the disk, taking $t_d$. Then the average access time is
$$t_{\text{avg}} = (1-p)\,t_m + p\,t_d.$$
With $t_m = 100$ ns, $t_d = 10$ ms $= 10{,}000{,}000$ ns and just one access in ten thousand going to disk ($p = 0.0001$):
$$t_{\text{avg}} = 0.9999 \times 100 + 0.0001 \times 10{,}000{,}000 = 99.99 + 1000 = 1099.99 \text{ ns},$$
about eleven times slower than RAM alone, from a tiny fraction of disk accesses. That is why the cure for a slow, thrashing computer is more RAM.

::: viz plot x=0:10 y=0:12 | The average memory access time, in microseconds, as the number of disk accesses per 10,000 memory accesses rises from 0 to 10. RAM takes 0.1 µs. Set d, the disk access time in milliseconds, to 10 (a hard disk) and read off about 1.1 µs at x = 1: eleven times slower than RAM. Then slide d down to 0.1 (an SSD) and see how much less virtual memory hurts.
y = 0.1*(1 - x/10000) + 0.1*d*x
param d = 10 [0.1, 10]
:::

The key distinction to carry into the next section:

- **Virtual memory** uses secondary storage to make **RAM** appear larger than it is. It is about main memory, and it is managed by the operating system.
- **Virtual storage** makes **storage** that is physically elsewhere (or spread over many devices) appear to be a single local drive. It is about secondary storage, and it depends on networks.

A historical warning: IBM's mainframe operating systems used "virtual storage" to mean what we now call virtual memory (one was called MVS, Multiple Virtual Storage). Some textbooks follow that usage. In OCR section 1.1.3(d) the intended meaning is the storage one, and you should answer in those terms; if a question is clearly about RAM running out, it is asking about virtual memory whatever word it uses.

Pause and predict: a student says "my laptop has a 1 TB drive, so it has 1 TB of virtual memory". What is wrong with this, and what would actually happen if the laptop used most of its drive as virtual memory?

# Virtual storage
OCR's teaching materials, and the widely used Craig 'n' Dave course, describe **virtual storage** as **any storage system that appears to be local but is physically located elsewhere**: a network drive, remote storage, or the cloud. The user and their programs see what looks like an ordinary drive or folder; the data actually lives on other devices, reached over a network.

The idea underneath is the separation of **logical storage** from **physical storage**.

- **Physical storage** is the actual hardware: particular disks, in particular machines, in particular rooms.
- **Logical storage** is what the user and the software see: a drive letter, a folder, a volume of a certain size.

Virtual storage puts a layer of software (and sometimes dedicated hardware) between the two. That layer translates every request on the logical storage ("read block 180 of drive S:") into a request on the physical storage ("read block 30 of disk C in server 2"). Because of the layer, the physical storage can be changed (disks added, data moved, a failed disk replaced) without the user noticing, and storage spread over many devices can be presented as one. This is also called **storage virtualisation**.

There are three forms you should be able to describe.

## Network attached storage (NAS)
A **NAS** device is a storage unit, usually a box of several hard disks or SSDs with a small computer inside, connected directly to a local network. Users on the network see its shared folders as network drives. It serves **files**: a computer asks the NAS for a file by name, and the NAS's own operating system finds it on its disks. NAS devices are common in homes and small businesses as shared file stores and backup targets.

## Storage area network (SAN)
A **SAN** is a dedicated, high-speed network that connects servers to a pool of storage devices. It serves **blocks** rather than files: to a server, a portion of the SAN looks exactly like a locally attached disk, which the server formats and uses with its own file system. SANs are used in data centres and large organisations where many servers need fast, flexible access to large amounts of storage. Capacity can be allocated to whichever server needs it, and moved between servers, without anyone touching a cable.

## Cloud storage
**Cloud storage** is storage provided over the internet by a third party, which runs large data centres and keeps each customer's data on its own physical devices (usually with several copies in different places). The customer sees a folder on their device, or a web interface, and pays for the amount of storage used. The customer does not know or need to know which physical disks hold their data. Common examples are personal file-syncing services and the storage services of large cloud providers used by businesses.

All three are virtual storage in OCR's sense: the storage appears local, or at least appears as an ordinary drive or folder, but is physically located elsewhere.

## Benefits and drawbacks
The question "what are the benefits and drawbacks of virtual storage?" is the core of most exam questions on this point. Learn the points, but in an exam always tie each one to the scenario.

**Benefits**

- **Access from anywhere**: data held remotely (especially in the cloud) can be reached from any device with a network connection, which supports remote working and multiple devices.
- **Sharing and collaboration**: several users can work on the same files without copying them around.
- **Scalability**: capacity can be added without buying and installing disks in each computer; with cloud storage, simply by paying for more.
- **Centralised management and backup**: data in one logical store can be backed up, secured and maintained in one place by specialists, rather than on every individual machine.
- **Resilience**: providers and SANs usually keep several copies of the data, often in different locations, so the failure of one disk or even one building need not lose data.
- **Lower up-front cost** (for cloud storage): no need to buy hardware; the cost is spread as a subscription.
- **Better use of capacity**: pooled storage can be allocated where it is needed, instead of some machines having full disks while others have empty ones.

**Drawbacks**

- **Dependence on the network**: if the network or internet connection fails, the data cannot be reached.
- **Speed**: access is limited by network bandwidth and latency, which are usually much worse than a local SSD, especially for large files and for upload.
- **Security and privacy**: data travels over networks and is held by a third party; it must be encrypted and access controlled, and there is a risk of breaches.
- **Legal issues**: data held by a provider may be stored in another country, which matters for data protection law (for example, rules on where personal data may be held).
- **Ongoing cost**: subscriptions continue for as long as the data is stored, and can exceed the cost of owning hardware over several years.
- **Reliance on the provider**: if the provider changes its prices, has an outage or goes out of business, the customer is affected and may find it hard to move large amounts of data elsewhere.

Pause and predict: for a photographer who edits 50 MB raw image files all day in a rural studio with a slow connection, which three drawbacks matter most? Which benefit would you still recommend they use, and how?

# Physical and logical: how storage virtualisation works
The definition "appears local but is physically elsewhere" can sound like a trick of words. It becomes concrete when you see the translation layer at work. The simplest form joins several physical disks into one logical volume, end to end.

Suppose a server has three disks: disk A with 100 blocks, disk B with 50 and disk C with 100. Storage virtualisation presents them as one volume of 250 blocks, numbered 0 to 249. The user's software asks for logical block $b$; the layer works out which disk and which physical block that is.

The rule: the first 100 logical blocks (0 to 99) are disk A's blocks 0 to 99; the next 50 (100 to 149) are disk B's 0 to 49; the last 100 (150 to 249) are disk C's 0 to 99. To find logical block 180: it is past the end of A (blocks 0 to 99) and of B (up to 149), so it is on C, at physical block $180 - 150 = 30$.

The same algorithm in OCR pseudocode:

```text
sizes = [100, 50, 100]
names = ["Disk A", "Disk B", "Disk C"]

function locate(block)
    start = 0
    for i = 0 to 2
        if block < start + sizes[i] then
            return names[i] + " block " + str(block - start)
        endif
        start = start + sizes[i]
    next i
    return "beyond end of volume"
endfunction

print(locate(180))
```

and in Python, which you can run:

```python
# A logical volume built from three physical disks of different sizes.
# The user sees one drive with blocks 0 to 249; the mapping hides which disk holds each block.
disks = [("Disk A", 100), ("Disk B", 50), ("Disk C", 100)]   # (name, number of blocks)

def locate(logical_block):
    """Return (disk name, physical block) for a logical block number."""
    start = 0
    for name, size in disks:
        if logical_block < start + size:
            return name, logical_block - start
        start = start + size
    raise ValueError("block " + str(logical_block) + " is beyond the end of the volume")

total = sum(size for name, size in disks)
print("Logical volume size:", total, "blocks")
for b in [0, 99, 100, 149, 150, 249]:
    print("logical", b, "->", locate(b))
try:
    locate(250)
except ValueError as e:
    print("error:", e)
```

Its output:

```text
Logical volume size: 250 blocks
logical 0 -> ('Disk A', 0)
logical 99 -> ('Disk A', 99)
logical 100 -> ('Disk B', 0)
logical 149 -> ('Disk B', 49)
logical 150 -> ('Disk C', 0)
logical 249 -> ('Disk C', 99)
error: block 250 is beyond the end of the volume
```

Three things follow from this small program, and each is a benefit of virtual storage in miniature.

1. **The user sees one drive.** Programs that use the volume never mention disks A, B or C. They are written against the logical view.
2. **The physical layout can change.** If disk B is replaced by a 200-block disk, only the `disks` table changes; the volume grows to 400 blocks and no user program needs rewriting. This is scalability.
3. **The boundaries are exact.** Block 99 is the last block of disk A and block 100 the first of disk B. Off-by-one errors at these boundaries are the classic bug in any mapping like this, and the classic trap in a trace question.

Real systems use cleverer mappings than joining disks end to end. **Striping** spreads consecutive blocks across disks in turn (block 0 on disk 0, block 1 on disk 1, and so on), so that a large read uses all disks at once and goes faster. **Mirroring** writes each block to two disks, so that one disk can fail without data loss. These are the ideas behind RAID, and the stretch problem below explores striping. Cloud storage does the same thing on a vast scale, with the "table" replaced by a distributed database recording where every copy of every piece of every customer's data is held.

This is also exactly the idea, logical addresses translated to physical ones by a table, that the operating system uses for paging in section 1.2.1. Once you have understood one, you have understood the shape of the other.

# Calculations with memory and storage
Three kinds of calculation turn up around this topic. Each has a method worth practising until it is automatic.

## How much memory can be addressed
If the address bus has $n$ wires, there are $2^n$ different addresses. If each address names one byte (a **byte-addressable** memory), the maximum main memory is $2^n$ bytes. So a 32-bit address bus gives $2^{32} = 4{,}294{,}967{,}296$ bytes, which is exactly 4 GiB ($4 \times 2^{30}$ bytes). This is why older 32-bit systems could not use more than about 4 GB of RAM (and in practice less, because part of the address space is taken by ROM and devices). If each address names a larger word, multiply: $2^{28}$ addresses of 8-byte words give $2^{28} \times 8 = 2^{31}$ bytes, 2 GiB.

Method: write the number of addresses as a power of 2, multiply by the bytes per address, then convert using $2^{10}$ = 1 Ki, $2^{20}$ = 1 Mi, $2^{30}$ = 1 Gi.

## How long a transfer takes
For virtual storage, the bottleneck is usually the network. Network speeds are given in **bits** per second; file sizes in **bytes**. The method:
$$\text{time (s)} = \frac{\text{file size in bits}}{\text{bandwidth in bits per second}}, \qquad \text{bits} = 8 \times \text{bytes}.$$
A 2 GB video file over a 100 Mbit/s connection: $\dfrac{2 \times 8 \times 10^9}{100 \times 10^6} = 160$ s. From a local SSD reading at 500 MB/s: $\dfrac{2 \times 10^9}{500 \times 10^6} = 4$ s, forty times faster. A first cloud backup of 50 GB over a 20 Mbit/s upload: $\dfrac{50 \times 8 \times 10^9}{20 \times 10^6} = 20{,}000$ s, about 5.6 hours. Numbers like these are what turn "virtual storage is slower" from a vague claim into a judgement.

Exam questions normally use decimal prefixes ($10^6$, $10^9$) for network speeds and storage sizes; follow whatever the question states, and if it gives none, say which you are using. These calculations ignore protocol overheads and assume the full bandwidth is available, so real transfers are slower. Saying so shows understanding.

## Average access time
When accesses go to two kinds of memory with different speeds, use the weighted average $t_{\text{avg}} = (1-p)\,t_1 + p\,t_2$, where $p$ is the fraction of accesses that go to the slower kind. You met this above for virtual memory; it is the same formula used for cache hit rates in the processor performance lesson. The key insight is that even a tiny $p$ matters when $t_2$ is enormous compared with $t_1$.

Pause and predict: a 64 MB file is sent over a 16 Mbit/s link. Estimate the time before you calculate it. (The answer is in the questions.)

# How OCR examines this
Questions on RAM, ROM and virtual storage come in four types. Each has a reliable method.

**1. State or describe characteristics (1 to 4 marks).** "State two differences between RAM and ROM." Give each difference as a matched pair, both sides named: "RAM is volatile, whereas ROM is non-volatile"; "RAM can be written to by the processor in normal use, whereas ROM can only be read". One-sided answers ("ROM is non-volatile") often earn the mark only if the other side is clear. Avoid vague words: say "volatile", not "temporary"; say "contents lost when the power is switched off", not "it gets deleted".

**2. Explain the purpose or use (2 to 4 marks).** "Explain why a computer needs ROM." Use the chain: RAM is volatile, so it is empty at power on; the processor needs instructions to start; these are held in ROM because it is non-volatile; they include the bootstrap loader, which loads the operating system from secondary storage into RAM. Each link of the chain is a mark.

**3. Explain what virtual storage is (2 to 3 marks).** Define it ("storage that appears to the user as local but is physically located elsewhere, for example on a network or in the cloud"), mention the logical and physical distinction, and give a named form (NAS, SAN or cloud) as an example.

**4. Discuss or evaluate in context (6 to 9 marks, sometimes with levels of response).** "A school is considering replacing its local file server with cloud storage. Discuss the benefits and drawbacks." The marks go to answers that apply each point to the context ("pupils could reach their coursework from home"), weigh them ("the school's 1 Gbit/s connection means everyday documents will open quickly, but the first upload of the existing 4 TB archive would take many hours"), and reach a justified conclusion ("a hybrid: cloud for documents, a local NAS for large video projects"). A list of generic points with no context earns little at the higher levels.

Calculations (addressable memory, transfer times) can appear as parts of any of these. Always show the formula, the substitution with units, and the answer with units.

# Worked examples
::: example d1 | Two differences between RAM and ROM
State two differences between RAM and ROM, and give one use of each in a desktop computer.
--- solution
**Differences** (each written as a matched pair):

1. RAM is **volatile**: its contents are lost when the power is switched off; ROM is **non-volatile**: its contents are kept.
2. RAM can be **read and written** by the processor during normal operation; ROM can **only be read** in normal operation.

(A third acceptable difference: RAM is typically much larger, gigabytes against megabytes.)

**Uses:**

- RAM holds the operating system, the programs currently running and the data they are using.
- ROM holds the start-up firmware (BIOS or UEFI), including the bootstrap loader, which loads the operating system into RAM when the computer is switched on.
:::

::: example d2 | Why the bootstrap loader cannot be in RAM
A student suggests saving money by storing the bootstrap loader in RAM instead of ROM. Explain why this would not work, and why the operating system itself is not stored in ROM either.
--- solution
**Why not RAM.** RAM is volatile, so when the computer is switched off its contents, including any bootstrap loader, are lost. When the computer is switched on again, the processor begins fetching instructions from a fixed start address straight away. If that address were in RAM, it would hold no valid instructions, so the computer could not start. The bootstrap loader must therefore be in non-volatile memory that the processor can address directly: ROM.

**Why the operating system is not in ROM.** The operating system is large (gigabytes), and it is updated frequently with fixes and new versions. ROM is small and cannot be written in normal operation, so storing the OS there would be expensive and would make updates impractical. Instead the OS is kept on secondary storage, which is large, cheap and non-volatile but not directly addressable, and the bootstrap loader in ROM copies it into RAM at start-up.

The answer uses three properties (volatility, writability, size) and the fact that only main memory is directly addressable; that is what a full-mark answer to this kind of question looks like.
:::

::: example d2 | Locating a block in a logical volume
A logical volume is made from three disks: disk A of 100 blocks, then disk B of 50 blocks, then disk C of 100 blocks, joined end to end. (a) Which disk and physical block hold logical block 120? (b) Logical block 180? (c) Disk B is replaced by a disk of 80 blocks. What is the new size of the volume, and where is logical block 180 now?
--- solution
**(a)** Disk A holds logical blocks 0 to 99. Disk B holds 100 to 149. 120 lies in 100 to 149, so it is on **disk B, physical block $120 - 100 = 20$**.

**(b)** Disk C holds 150 to 249. 180 is on **disk C, physical block $180 - 150 = 30$**.

**(c)** New size: $100 + 80 + 100 = 280$ blocks. Disk B now holds 100 to 179, so disk C starts at 180. Logical block 180 is on **disk C, physical block 0**.

Part (c) shows why real systems move the data when they change the layout: the same logical block number now refers to a different physical place, so the virtualisation layer must copy the data so that logical block 180 still holds the same content. Users see none of this; that is the point of separating the logical view from the physical one.
:::

::: example d2 | Addressable memory and transfer time
(a) A processor has a 24-bit address bus and byte-addressable memory. What is the largest amount of main memory it can address? Give your answer in bytes and in MiB. (b) A 1 GB file is copied from cloud storage over a 100 Mbit/s connection. How long does this take, ignoring overheads?
--- solution
**(a)** Number of addresses $= 2^{24} = 16{,}777{,}216$. Each holds one byte, so the maximum is **16,777,216 bytes**. Since $1$ MiB $= 2^{20}$ bytes, this is $2^{24}/2^{20} = 2^4 =$ **16 MiB**.

**(b)** Size in bits $= 1 \times 10^9 \times 8 = 8 \times 10^9$ bits. Bandwidth $= 100 \times 10^6 = 10^8$ bits per second. Time $= 8 \times 10^9 / 10^8 =$ **80 s**.

State that the transfer time ignores protocol overheads and contention, so the real time will be longer.
:::

::: example d3 | Evaluating cloud storage for a small business
A small architecture practice of eight staff keeps all its files (about 3 TB of drawings and documents) on a single computer in the office. The partners are considering moving to cloud storage. The office has a 1 Gbit/s download and 100 Mbit/s upload connection. Discuss the benefits and drawbacks for this practice, and recommend a course of action. (9 marks)
--- solution
**Benefits in context.**
- Staff working at clients' sites or at home could reach drawings from any device, which suits a practice whose staff visit building sites.
- The single office computer is a single point of failure: if its disk fails or the office is burgled, everything is lost. A cloud provider keeps several copies in different data centres, greatly reducing that risk.
- Backup and maintenance become the provider's job, which matters for eight staff with no IT specialist.
- Capacity grows by changing the subscription, so the practice need not predict how many drawings it will have in five years.
- Several staff can work on the same project files without emailing copies.

**Drawbacks in context.**
- Speed. Large drawing files must travel over the internet. At 1 Gbit/s download a 500 MB drawing takes about $500 \times 8 \times 10^6 / 10^9 = 4$ s, acceptable; but saving it back at 100 Mbit/s takes about 40 s. The first upload of the 3 TB archive would take $3 \times 10^{12} \times 8 / 10^8 = 240{,}000$ s, nearly three days of continuous upload.
- If the internet connection fails, no one in the office can open any file.
- Client drawings may be confidential; the practice must check the provider's security and encryption, and where the data is held, for data protection compliance.
- The subscription is an ongoing cost that over several years may exceed the cost of a local NAS.

**Recommendation.** A hybrid is the strongest answer: keep a local NAS for fast access to current large project files in the office, synchronise it to cloud storage overnight so that there is an off-site copy and remote access, and seed the cloud with the archive gradually or by the provider's offline transfer service. This keeps the speed of local storage while removing the single point of failure.

Marks at the top level go to the calculation that turns "slow" into a figure, to points tied to the practice, and to a recommendation that follows from the weighing.
:::

::: stretch | Striping a volume across four disks
A storage system **stripes** a logical volume across $n$ identical disks: logical block $b$ is stored on disk $b \bmod n$, at physical block $b \operatorname{div} n$ (integer division). (a) For $n = 4$, where are logical blocks 37 and 1,000,003? (b) Prove that any $k$ consecutive logical blocks are spread so that no disk holds more than $\lceil k/n \rceil$ of them. (c) Each disk reads 150 MB/s and there is no other bottleneck. How long does reading a 600 MB file of consecutive blocks take with $n = 4$, compared with one disk? (d) Explain one disadvantage of striping that mirroring addresses.
--- solution
**(a)** $37 = 4 \times 9 + 1$, so disk **1**, physical block **9**. $1{,}000{,}003 = 4 \times 250{,}000 + 3$, so disk **3**, physical block **250,000**.

**(b)** Let the blocks be $b, b+1, \dots, b+k-1$. Write $k = qn + r$ with $0 \le r < n$. Any $n$ consecutive integers contain exactly one of each residue modulo $n$, so the first $qn$ blocks place exactly $q$ blocks on each disk. The remaining $r < n$ blocks are consecutive, so they have distinct residues and add at most one block to any disk. So each disk holds at most $q + 1$ blocks if $r > 0$, and exactly $q$ if $r = 0$. In both cases this is $\lceil k/n \rceil$: if $r = 0$, $\lceil k/n \rceil = q$; if $r > 0$, $\lceil k/n \rceil = q + 1$. $\blacksquare$

**(c)** One disk: $600 / 150 = 4$ s. Four disks read in parallel, each holding at most a quarter of the blocks (by part (b), up to rounding), so the combined rate is $4 \times 150 = 600$ MB/s and the read takes about $600/600 = 1$ s, four times faster.

**(d)** With plain striping every file is spread over all $n$ disks, so the failure of **any one** disk destroys part of almost every file: the volume is less reliable than a single disk. Mirroring keeps two copies of every block on different disks, so one disk can fail without loss. Real systems combine the two (striping for speed, mirroring or parity for resilience), which is the idea behind RAID levels such as RAID 10.
:::

# Common mistakes
- Writing that RAM is "temporary" or "short-term" instead of **volatile**. Use the technical word and say what it means: contents lost when the power is off.
- Saying ROM holds "the operating system". In a PC it holds the firmware and bootstrap loader; the operating system is on secondary storage and is loaded into RAM.
- Saying RAM "stores programs". It holds the programs and data **currently in use**; programs are stored on secondary storage.
- Saying more RAM makes the processor faster. It reduces the need for virtual memory, so the computer waits less for secondary storage; it does nothing if there is already enough RAM.
- Confusing **virtual memory** (secondary storage used to extend RAM) with **virtual storage** (storage that appears local but is elsewhere).
- Calling an SSD "ROM" because it uses flash memory. An SSD is secondary storage; the technology is shared, the role is not.
- Thinking SRAM is non-volatile because it is "static". It needs no refreshing, but it still loses its contents without power.
- Forgetting to multiply by 8 when converting bytes to bits in transfer calculations, or mixing bits and bytes in the same line.
- In evaluation questions, listing generic benefits and drawbacks without applying them to the scenario, and giving no conclusion.

# Exam technique
- For "differences" questions, write each difference as a matched pair using "whereas".
- For "explain why ROM is needed", tell the boot story as a chain: volatile RAM, empty at power on, start-up code in non-volatile ROM, bootstrap loader loads OS into RAM.
- For virtual storage, open with OCR's definition, then name a form (NAS, SAN, cloud) as an example.
- For discussions, use the structure: point, applied to the context, with a consequence; then weigh; then conclude. One calculated figure (a transfer time) makes a speed point decisive.
- In calculations, show the formula, convert units explicitly (bytes to bits, Mbit to bit), and give units in the answer. Note the assumption of no overheads.
- If you are not sure whether "virtual storage" in a question means virtual memory, read the context: RAM running out means virtual memory; network, cloud or remote means virtual storage. You can add one sentence distinguishing them.

# Board notes
- OCR H446 (A level) and H046 (AS) both contain section 1.1.3(c) RAM and ROM and 1.1.3(d) virtual storage, with identical wording; this lesson covers both. Virtual memory appears separately in 1.2.1(b) memory management, examined on Paper 1 (component 01) at A level.
- OCR's meaning of virtual storage (storage appearing local but physically elsewhere) follows the OCR-endorsed teaching resources. Some older textbooks, following IBM usage, use "virtual storage" for virtual memory; in an OCR answer, give the storage meaning unless the context is clearly RAM running out.
- AQA's A level (7517) covers main memory and secondary storage within its computer organisation section but does not name virtual storage as a point; if you use AQA materials for revision, the RAM and ROM content transfers directly but the virtual storage section will be missing.
- At university level (for example the Cambridge Part IA Operating Systems course) the same ideas reappear as address translation, file systems and distributed storage, where the logical and physical distinction is made precise.

# Connections
- **CPU components and the fetch-decode-execute cycle**: main memory is what the MAR addresses; the address bus width fixes the size of main memory; at reset the PC points into ROM.
- **Processor performance factors**: cache is SRAM at the top of the hierarchy; the average access time formula is the same one used for cache hit rates.
- **Input, output and storage devices**: magnetic, flash and optical secondary storage sit below main memory in the hierarchy; flash appears both as ROM (firmware) and as storage (SSD).
- **Operating systems: memory management** (1.2.1): virtual memory, paging and segmentation use the same logical-to-physical translation idea as storage virtualisation.
- **BIOS, device drivers and virtual machines** (1.2.1): the BIOS is the firmware stored in ROM described here.
- **Networks and the internet** (1.3.3): virtual storage depends on networks; bandwidth and latency fix its speed.
- **Legal, moral and ethical issues** (1.5): data protection law affects where cloud data may be held.

# Summary
- **RAM** is volatile, read and write, random access, and large; it holds the operating system, programs and data currently in use.
- **ROM** is non-volatile, read only in normal use, and small; it holds the firmware and bootstrap loader that start the computer, and the whole program in many embedded systems.
- A computer needs both: RAM is empty at power on, so start-up code must be in ROM; ROM is small and fixed, so it loads the operating system from secondary storage into RAM.
- DRAM (capacitors, refreshed, dense, main memory) and SRAM (flip-flops, fast, cache) are both volatile. Mask ROM, PROM, EPROM, EEPROM and flash are increasingly rewritable kinds of non-volatile memory; modern firmware is in flash so that it can be updated.
- **Virtual memory** uses secondary storage to extend RAM, at a large cost in speed when it is used heavily (disk thrashing).
- **Virtual storage** is storage that appears local but is physically elsewhere: NAS (files over a local network), SAN (blocks over a dedicated network), cloud (over the internet). It separates logical storage from physical storage through a translation layer.
- Its benefits (remote access, sharing, scalability, central backup, resilience) and drawbacks (network dependence, speed, security, legal issues, ongoing cost, provider reliance) must be applied to the context in an exam.
- Addressable memory is $2^n$ locations for an $n$-bit address bus; transfer time is bits divided by bits per second; average access time is $(1-p)t_1 + p\,t_2$.

# Sources
- OCR, A level Computer Science specification H446 (and AS H046), Component 01, section 1.1.3 (c) RAM and ROM and (d) virtual storage, and section 1.2.1 (b) memory management.
- Craig 'n' Dave, OCR A level (H046-H446) SLR3 videos 011 "RAM and ROM" and 012 "Virtual storage" (craigndave.org), for OCR's framing of virtual storage as storage that appears local but is physically elsewhere, and the logical versus physical distinction.
- Isaac Computer Science (now Ada Computer Science), topic pages on primary memory and storage.
- R. Arpaci-Dusseau and A. Arpaci-Dusseau, *Operating Systems: Three Easy Pieces*, chapters 18 to 22 (paging, translation lookaside buffers and swapping), for virtual memory and the cost of going to disk, and chapter 38 (RAID) for striping and mirroring.
- N. Nisan and S. Schocken, *From Nand to Tetris*, chapter 3 (memory) and chapter 5 (computer architecture), for how RAM and ROM sit in the address space and how a computer starts from ROM.

# Retrieval
Q: What does "volatile" mean, and which of RAM and ROM is volatile?
A: Contents are lost when the power is switched off. RAM is volatile; ROM is non-volatile.
Q: What does RAM hold?
A: The parts of the operating system, the programs and the data currently in use.
Q: What does ROM hold in a PC?
A: The firmware (BIOS or UEFI), including the bootstrap loader that loads the operating system into RAM at start-up.
Q: Why must the bootstrap loader be in non-volatile memory?
A: RAM is empty at power on, and the processor starts fetching from a fixed address straight away, so the first instructions must already be present in memory that keeps its contents.
Q: Which kind of RAM is used for cache, and why?
A: SRAM: it is faster and needs no refreshing, though it is dearer per bit.
Q: How is EEPROM different from EPROM?
A: EEPROM is erased electrically, a byte at a time, in place; EPROM is erased all at once by ultraviolet light.
Q: Define virtual storage as OCR uses it.
A: Storage that appears to be local but is physically located elsewhere, for example a network drive or the cloud.
Q: What is the difference between a NAS and a SAN?
A: A NAS serves files over an ordinary local network; a SAN is a dedicated high-speed network providing block-level storage that appears to servers as local disks.
Q: How is virtual memory different from virtual storage?
A: Virtual memory uses secondary storage to extend RAM; virtual storage makes remote or pooled storage appear as a local drive.
Q: How many bytes can a 32-bit address bus address, with byte addressing?
A: 2^32 = 4,294,967,296 bytes, which is 4 GiB.
Q: What is the formula for a transfer time?
A: Time in seconds = size in bits divided by bandwidth in bits per second (bits = 8 × bytes).
Q: When does adding RAM make a computer faster?
A: When it was running short of RAM, because more RAM reduces the use of slow virtual memory.

# Questions
::: q mcq d1 id=rrv-01 sec=1
Which property of RAM explains why unsaved work is lost in a power cut?
- [ ] It is random access
- [x] It is volatile
- [ ] It is read and write
- [ ] It is directly addressable
--- explanation
**Volatile** means the contents are lost without power. Random access describes how locations are reached, read and write describes what the processor may do, and direct addressability describes how the CPU reaches it; none of these explains the loss on power failure.
:::

::: q mcq d1 id=rrv-02 sec=2
Which list places these in order from fastest to slowest access?
- [ ] Cache, registers, RAM, SSD
- [x] Registers, cache, RAM, SSD
- [ ] Registers, RAM, cache, SSD
- [ ] RAM, cache, registers, SSD
--- explanation
Registers are inside the processor and fastest; cache (SRAM) next; main memory (DRAM) next; secondary storage (SSD) slowest. Putting cache above registers, or RAM above cache, reverses levels of the hierarchy.
:::

::: q mcq d2 id=rrv-03 sec=2
Why is main memory not built entirely from SRAM?
- [ ] SRAM is non-volatile, so it cannot be cleared
- [ ] SRAM is slower than DRAM
- [x] SRAM needs more transistors per bit, so it is much dearer per byte and less dense
- [ ] SRAM cannot be addressed by the processor
--- explanation
SRAM stores each bit in a flip-flop of several transistors, so it costs much more per byte and fits fewer bits per chip. It is volatile (not non-volatile), faster (not slower) than DRAM, and is addressable (it is used as cache).
:::

::: q mcq d1 id=rrv-04 sec=3
Which of these is held in RAM while a user edits a document in a word processor?
- [ ] Only the document
- [ ] Only the word processor
- [ ] The bootstrap loader
- [x] The parts of the operating system in use, the word processor and the document
--- explanation
RAM holds the operating system, programs and data **currently in use**. The bootstrap loader is in ROM and is not needed once the OS is running. Choosing only one of the program or the data misses that both must be in main memory.
:::

::: q mcq d2 id=rrv-05 sec=3
A computer with 8 GB of RAM is upgraded to 16 GB, but it runs no faster. Which explanation is most likely?
- [ ] More RAM never affects speed
- [x] The workload already fitted in 8 GB, so virtual memory was not being used
- [ ] The new RAM is non-volatile
- [ ] The processor cannot use RAM above 8 GB because RAM is random access
--- explanation
Extra RAM helps only by reducing the use of virtual memory. If the programs and data already fitted, there is nothing to gain. "Never affects speed" is false (it helps when RAM is short); RAM is volatile; random access has nothing to do with capacity limits.
:::

::: q mcq d2 id=rrv-06 sec=4
Why is the start-up firmware of a PC stored in non-volatile memory?
- [ ] Because non-volatile memory is faster than RAM
- [ ] Because the operating system is too small to fill RAM
- [x] Because RAM is empty when the computer is switched on, and the processor needs instructions to run straight away
- [ ] Because the firmware must be changed every time the computer starts
--- explanation
At power on RAM holds nothing useful, but the processor begins fetching from a fixed address, so that address must be in memory that kept its contents: ROM. ROM is not faster than RAM, the OS size is irrelevant, and firmware is not changed at each start.
:::

::: q mcq d2 id=rrv-07 sec=4
A manufacturer wants to update the firmware of devices already sold, without opening them. Which kind of memory should hold the firmware?
- [ ] Mask ROM
- [ ] PROM
- [ ] EPROM
- [x] Flash memory (a type of EEPROM)
--- explanation
Flash can be erased and rewritten electrically in place. Mask ROM is fixed at manufacture; PROM can be written only once; EPROM needs ultraviolet light through a window, so the chip must be removed or exposed.
:::

::: q mcq d2 id=rrv-08 sec=5
In the boot sequence, what does the bootstrap loader do?
- [ ] Tests the RAM for faults and then halts
- [x] Loads the operating system (or a boot loader for it) from secondary storage into RAM and passes control to it
- [ ] Copies the contents of RAM into ROM so they survive power off
- [ ] Runs the operating system directly from ROM
--- explanation
The bootstrap loader's job is to load the OS into RAM and start it. Hardware testing is the POST, which precedes it; nothing is copied into ROM in normal operation; and the OS runs from RAM, not ROM.
:::

::: q mcq d2 id=rrv-09 sec=6
Which statement describes virtual memory?
- [x] Part of secondary storage used by the operating system as an extension of RAM when RAM is full
- [ ] Storage that appears local but is physically located in the cloud
- [ ] RAM that keeps its contents when the power is switched off
- [ ] ROM that can be rewritten electrically
--- explanation
Virtual memory extends RAM using secondary storage. The second option is virtual storage; the third would be non-volatile memory, not RAM; the fourth describes EEPROM.
:::

::: q numeric d2 id=rrv-10 sec=6 answer=10099.9 tol=0.5
RAM takes 100 ns per access. A hard disk used for virtual memory takes 10 ms. One access in every thousand must go to the disk. What is the average access time, in nanoseconds?
--- explanation
$t_{\text{avg}} = 0.999 \times 100 + 0.001 \times 10{,}000{,}000 = 99.9 + 10{,}000 =$ **10,099.9 ns**, about a hundred times slower than RAM alone.
:::

::: q mcq d1 id=rrv-11 sec=7
Which is the best description of virtual storage, as used in OCR section 1.1.3?
- [ ] Using the hard disk when RAM is full
- [x] Storage that appears to be local to the user but is physically located elsewhere
- [ ] Storage held in ROM so that it is never lost
- [ ] Storage that exists only while a program is running
--- explanation
OCR's meaning is storage appearing local but physically elsewhere (network drive, NAS, SAN, cloud). Using the disk when RAM is full is virtual memory; the other two options describe ROM and temporary variables, not virtual storage.
:::

::: q mcq d2 id=rrv-12 sec=7
A storage system appears to each server as a locally attached disk, but is a pool of devices reached over a dedicated high-speed network. What is it?
- [ ] Network attached storage
- [x] A storage area network
- [ ] Virtual memory
- [ ] Cloud storage
--- explanation
Block-level storage over a dedicated network that appears as local disks is a **SAN**. A NAS serves files over the ordinary local network; virtual memory extends RAM; cloud storage is provided by a third party over the internet.
:::

::: q mcq d2 id=rrv-13 sec=8
Using the volume in the lesson (disk A 100 blocks, disk B 50, disk C 100, joined end to end), where is logical block 150?
- [ ] Disk B, physical block 50
- [ ] Disk B, physical block 49
- [x] Disk C, physical block 0
- [ ] Disk C, physical block 1
--- explanation
Disk B holds logical blocks 100 to 149, so 150 is the **first block of disk C**, physical block $150 - 150 = 0$. Disk B has no block 50 (its blocks are 0 to 49); 149 would be disk B block 49; block 1 of disk C is logical 151.
:::

::: q numeric d1 id=rrv-14 sec=9 answer=16777216 tol=0
A processor has a 24-bit address bus and byte-addressable memory. How many bytes can it address?
--- explanation
$2^{24} =$ **16,777,216** bytes (16 MiB).
:::

::: q numeric d2 id=rrv-15 sec=9 answer=32 tol=0
How many seconds does it take to send a 64 MB file over a 16 Mbit/s link, ignoring overheads? (Use 1 MB = 10^6 bytes and 1 Mbit = 10^6 bits.)
--- explanation
Bits $= 64 \times 10^6 \times 8 = 512 \times 10^6$. Time $= 512 \times 10^6 / (16 \times 10^6) =$ **32 s**. Forgetting the factor of 8 gives 4 s.
:::

::: q numeric d3 id=rrv-16 sec=9 answer=2 tol=0
A processor has a 28-bit address bus. Each address refers to an 8-byte word. What is the maximum main memory, in GiB?
--- explanation
$2^{28} \times 8 = 2^{28} \times 2^3 = 2^{31}$ bytes. $2^{31} / 2^{30} =$ **2 GiB**.
:::

::: q written d2 id=rrv-17 sec=5 marks=4
Explain why a desktop computer needs both RAM and ROM.
--- markscheme
- B1 RAM is volatile, so its contents are lost when power is off and it is empty when the computer is switched on.
- B1 The instructions needed at start-up (firmware / bootstrap loader) must therefore be held in ROM, which is non-volatile.
- B1 The bootstrap loader in ROM loads the operating system from secondary storage into RAM.
- B1 RAM is needed because it can be written to, and is large enough to hold the OS, programs and data in use; ROM is small and read only, so cannot do this.
--- model
RAM is volatile, so when the computer is switched on it holds nothing. The processor needs instructions as soon as it starts, so the start-up firmware, including the bootstrap loader, is stored in ROM, which is non-volatile and keeps its contents without power. The bootstrap loader then copies the operating system from secondary storage into RAM. RAM is needed as well because programs and data in use must be changed constantly and there are gigabytes of them; ROM is small and cannot be written to in normal use, so it could not hold them.
--- explanation
Each mark is one link in the chain: volatility, start-up code in ROM, loading the OS, why RAM is still needed.
:::

::: q written d2 id=rrv-18 sec=7 marks=4
Explain what is meant by virtual storage, and describe one example of it.
--- markscheme
- B1 Storage that appears to the user / software as local (an ordinary drive or folder)...
- B1 ...but is physically located elsewhere / on other devices (over a network).
- B1 The logical view is separated from the physical devices by software that translates requests.
- B1 A correctly described example: e.g. cloud storage provided over the internet by a third party; or NAS serving files over a local network; or SAN giving block storage over a dedicated network.
--- model
Virtual storage is storage that appears to the user and their programs to be local, such as a drive letter or a folder, but is physically located elsewhere. Software translates requests on the logical drive into requests on the physical devices that actually hold the data, so the user does not need to know where it is. An example is cloud storage: a company rents storage from a provider over the internet; staff see a folder on their computers, but the files are stored, with several copies, on disks in the provider's data centres.
--- explanation
A definition alone gets two marks; the logical and physical point and a described example get the rest.
:::

::: q written d3 id=rrv-19 sec=10 marks=9
A secondary school stores all pupils' and staff work on a file server in its server room. The head teacher proposes replacing it with cloud storage. The school has a 1 Gbit/s internet connection and its media department regularly edits video files of several gigabytes. Discuss the proposal and make a recommendation.
--- markscheme
- Level 3 (7 to 9): a range of benefits and drawbacks, each applied to the school; at least one quantified point (e.g. transfer time of a video file); a weighed, justified recommendation (e.g. hybrid).
- Level 2 (4 to 6): several relevant points, mostly applied to the school; some weighing; a recommendation that is stated but only partly justified.
- Level 1 (1 to 3): generic points about cloud storage, little or no application, no real conclusion.
- Indicative benefits: pupils and staff can reach work from home; provider handles backup and keeps off-site copies (server room fire or theft); scalable without buying disks; less technician time; sharing across classes.
- Indicative drawbacks: loss of internet stops all access to work; video files are slow to move (e.g. a 4 GB file at 1 Gbit/s takes at least 32 s each way, shared between many users); pupils' personal data must be protected under data protection law and its storage location checked; ongoing subscription; dependence on provider.
--- model
Moving to cloud storage would let pupils reach their coursework from home and let staff prepare lessons anywhere, and it would remove the school's single point of failure: a fire or theft in the server room would no longer lose everyone's work, because the provider keeps several copies in different data centres. It would also save technician time on backups and disk upgrades, since capacity can be added by changing the subscription. However, the whole school would depend on its internet connection; if it failed during a lesson, no one could open their work. The media department's video files are a particular problem: a 4 GB file is 32 billion bits, which takes at least 32 seconds at 1 Gbit/s even if one user has the whole connection, and far longer when a class of thirty all open files at once. Pupils' work and data are personal data, so the school must check the provider's security and where the data is held. Weighing these, I recommend a hybrid: move documents and general coursework to the cloud, where remote access and resilience matter most and the files are small, but keep a local server or NAS for the media department's video projects, backed up to the cloud overnight.
--- explanation
The quantified video point and the hybrid conclusion lift the answer to the top level.
:::

::: q mcq d1 id=rrv-20 sec=3 kind=detail
Why is it called random access memory?
- [ ] Data is stored in random locations
- [x] Any location can be accessed directly, in about the same time, whatever its address
- [ ] Its contents are random when the power is switched on
- [ ] The processor chooses which location to use at random
--- explanation
"Random access" contrasts with sequential access: any address can be reached directly. The other options misread "random"; data is placed at chosen addresses, and the power-on contents, though meaningless, are not what the name refers to.
:::

::: q mcq d2 id=rrv-21 sec=3 kind=detail
Which kind of RAM must be refreshed thousands of times a second?
- [x] DRAM, because the charge on its capacitors leaks away
- [ ] SRAM, because its flip-flops lose their state
- [ ] Both, because both are volatile
- [ ] Neither; refreshing applies only to ROM
--- explanation
DRAM stores bits as charge on capacitors, which leaks. SRAM's flip-flops hold their state while powered without refreshing. Volatility (loss without power) is a different property from needing refresh.
:::

::: q mcq d2 id=rrv-22 sec=4 kind=detail
How is an EPROM erased?
- [ ] Electrically, one byte at a time
- [ ] It cannot be erased
- [x] By exposing the chip to ultraviolet light, which erases it all at once
- [ ] By blowing fuses
--- explanation
EPROM is erased by ultraviolet light through a window in the chip. Electrical byte-wise erasure is EEPROM; mask ROM and PROM cannot be erased; blowing fuses is how a PROM is programmed.
:::

::: q mcq d2 id=rrv-23 sec=5 kind=detail
What is the first thing the firmware does after the processor starts running it at power on?
- [ ] Loads the operating system kernel
- [x] Runs the power-on self-test (POST) of the essential hardware
- [ ] Asks the user which programs to open
- [ ] Copies RAM into the page file
--- explanation
The firmware first tests the hardware (POST), then finds a boot device and runs the bootstrap loader, which loads the OS. Opening programs and paging come much later, under the OS.
:::

::: q mcq d2 id=rrv-24 sec=7 kind=detail
What does a NAS device serve to the computers on a network?
- [x] Files, through shared folders
- [ ] Raw blocks that each computer formats with its own file system
- [ ] Extra RAM
- [ ] Firmware updates
--- explanation
A NAS serves **files**; serving raw blocks that appear as local disks is what a SAN does. Neither provides RAM, and firmware updates are unrelated.
:::

::: q numeric d2 id=rrv-25 sec=9 kind=detail answer=160 tol=0
In the lesson, how many seconds does a 2 GB file take over a 100 Mbit/s connection, ignoring overheads?
--- explanation
$2 \times 10^9 \times 8 / 10^8 =$ **160 s**, compared with 4 s from a local SSD at 500 MB/s.
:::

::: q mcq d3 id=rrv-26 sec=8 kind=detail
In a striped volume across 4 disks (logical block b on disk b mod 4, physical block b div 4), where is logical block 37?
- [ ] Disk 9, physical block 1
- [x] Disk 1, physical block 9
- [ ] Disk 3, physical block 7
- [ ] Disk 1, physical block 10
--- explanation
$37 = 4 \times 9 + 1$: disk $37 \bmod 4 = 1$, physical block $37 \operatorname{div} 4 = 9$. Swapping the two gives "disk 9"; rounding the quotient up gives block 10.
:::

::: q mcq d2 id=rrv-27 sec=10
In a 9-mark discussion of cloud storage for a business, which addition is most likely to move an answer from the middle to the top level?
- [ ] Listing three more generic benefits
- [ ] Defining RAM and ROM
- [x] Applying points to the business with a calculated transfer time, and reaching a justified recommendation
- [ ] Explaining how DRAM is refreshed
--- explanation
Top-level answers apply, weigh and conclude. More generic points add little; RAM, ROM and DRAM are off the question.
:::
