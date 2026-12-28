---
id: ocs.1-2-software-and-software-develo.bios-device-drivers-virtual-machines
title: BIOS, device drivers and virtual machines
version: 1
updated: 2026-12-28
minutes: 100
---
# Objectives
- Describe the purpose and function of the BIOS: the power-on self-test (POST), initialising hardware, finding a boot device and loading the bootstrap loader, and explain why it is stored in non-volatile memory.
- Explain how the BIOS hands control to the operating system, and how UEFI improves on the classic BIOS.
- Explain what a device driver is, why an operating system needs one for each device, and why drivers are specific to both the device and the operating system.
- Describe how a driver communicates with hardware using status, command and data registers, polling and interrupts.
- Define a virtual machine in the words of the OCR specification: any instance where software is used to take on the function of a machine.
- Explain the two uses OCR names: running an operating system within another, and executing intermediate code; and evaluate the advantages and disadvantages of each.
- Trace programs on small virtual machines, including a Little Man Computer written in Python, and calculate simple trade-offs such as server consolidation and just-in-time compilation break-even points.

# Prerequisites
- The fetch-decode-execute cycle and the registers PC, MAR, MDR, CIR and ACC (from the lesson on CPU components).
- RAM, ROM and flash memory, and the meaning of volatile and non-volatile storage.
- The function of an operating system and the idea of an interrupt.
- Basic Python: functions, lists, loops and classes.

# Why these three topics matter
Press the power button on a laptop. A few seconds later you are looking at a login screen, your mouse works, the screen is at the right resolution and the Wi-Fi has connected. Between the button and the login screen, three kinds of software did the work this lesson is about.

First, a small program stored on a chip on the motherboard ran before anything else existed in memory. It checked that the hardware worked and then found and started the operating system. That program is the **BIOS** (or its modern replacement, **UEFI**). Without it, the processor would switch on with empty RAM and nothing to fetch.

Second, the operating system needed to talk to a graphics chip, a touchpad, a wireless card and a storage drive, each made by a different manufacturer and each controlled in its own way. It did this through **device drivers**: small programs, usually written by the hardware maker, that translate the operating system's general requests into the exact commands a particular device understands.

Third, the browser you then open almost certainly runs JavaScript inside a **virtual machine**, and if you are a developer you may run a whole second operating system in a window. A virtual machine is software pretending to be hardware. It is one of the most powerful ideas in computing: it is how cloud providers rent out "servers" that do not physically exist as separate boxes, how Java programs run unchanged on phones and supercomputers, and how security researchers open malware safely.

In the OCR A-level Computer Science specification (H446) these are points 1.2.1 (f) BIOS, (g) device drivers and (h) virtual machines, which OCR describes as "any instance where software is used to take on the function of a machine, including executing intermediate code or running an operating system within another". They are part of Component 01 (Computer systems) and appear on the AS paper (H046) too. Questions are usually short and descriptive (2 to 4 marks), but virtual machines in particular can appear in longer "discuss" or "evaluate" questions, where you must weigh advantages and disadvantages in a given scenario.

These ideas also matter far beyond the exam. Cambridge's Part IA and Part IB courses on operating systems and computer architecture return to booting, device drivers and virtualisation in depth, and interviewers like questions such as "how could you run a program written for one processor on a different one?" because the answer reveals whether you understand what a machine really is.

Pause and predict: when a computer is switched on, RAM is empty because it is volatile. Where must the very first instructions the processor fetches be stored, and what property must that storage have?

# Where they sit: systems software and the layers of a computer
Software is often split into two broad kinds.

- **Application software** does a job for the user: a word processor, a game, a web browser.
- **Systems software** runs and manages the computer itself, providing a platform for applications. It includes the operating system, the BIOS or other firmware, device drivers, utilities, translators (compilers, interpreters, assemblers) and virtual machines.

A helpful picture is a stack of layers, each one hiding the messy details of the layer below and offering a simpler interface to the layer above. This idea, **abstraction through layering**, is the single most useful way to understand this lesson.

::: viz svg | The layers of a computer system. Read from the bottom up: each layer uses only the services of the layer directly below it and hides that layer's detail from the layer above. Notice where the three topics of this lesson sit: firmware at the very bottom, drivers between the kernel and the hardware, and a virtual machine as a layer that pretends to be hardware for the software above it.
<svg viewBox="0 0 620 340" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif" font-size="13">
<rect x="20" y="15" width="380" height="44" rx="8" fill="none" stroke="currentColor"/>
<text x="210" y="42" fill="currentColor" text-anchor="middle" font-weight="600">Applications (browser, game, editor)</text>
<rect x="20" y="69" width="380" height="44" rx="8" fill="none" stroke="currentColor" stroke-dasharray="6 4"/>
<text x="210" y="96" fill="currentColor" text-anchor="middle" font-weight="600">Process virtual machine (JVM, Python VM)</text>
<rect x="20" y="123" width="380" height="44" rx="8" fill="none" stroke="currentColor"/>
<text x="210" y="150" fill="currentColor" text-anchor="middle" font-weight="600">Operating system kernel</text>
<rect x="20" y="177" width="380" height="44" rx="8" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="210" y="204" fill="currentColor" text-anchor="middle" font-weight="600">Device drivers (one per device type)</text>
<rect x="20" y="231" width="380" height="44" rx="8" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="210" y="258" fill="currentColor" text-anchor="middle" font-weight="600">Firmware: BIOS or UEFI (in flash or ROM)</text>
<rect x="20" y="285" width="380" height="44" rx="8" fill="none" stroke="currentColor"/>
<text x="210" y="312" fill="currentColor" text-anchor="middle" font-weight="600">Hardware: CPU, RAM, disk, GPU, network card</text>
<text x="420" y="96" fill="currentColor" font-size="12">runs intermediate code</text>
<text x="420" y="150" fill="currentColor" font-size="12">manages resources</text>
<text x="420" y="198" fill="currentColor" font-size="12">translates general requests</text>
<text x="420" y="214" fill="currentColor" font-size="12">into device commands</text>
<text x="420" y="252" fill="currentColor" font-size="12">first code run at power on;</text>
<text x="420" y="268" fill="currentColor" font-size="12">tests and boots</text>
<text x="420" y="312" fill="currentColor" font-size="12">does the physical work</text>
</svg>
:::

Each of our three topics is a boundary in this stack.

- The **BIOS** sits right on top of the hardware and is the only software that exists when the power comes on. Its job is to get the next layer, the operating system, into memory and running.
- **Device drivers** sit between the operating system and individual pieces of hardware. The operating system says "write these 4,096 bytes to block 1,000"; the driver knows which registers on that particular storage controller to set, in what order.
- A **virtual machine** is a layer that *imitates* a machine. Software above it believes it is talking to hardware (a processor with an instruction set, memory, devices), but it is really talking to a program.

Notice that these three are all examples of the same design principle. A user does not want to know how a disk works; an application does not want to know which disk is fitted; the operating system does not want to know the exact commands of every disk ever made. Each layer keeps a promise to the layer above (an **interface**) while being free to change how it keeps that promise. This is why a new graphics card can be fitted without rewriting the operating system (only a new driver is needed), and why a Java program does not need to be rewritten for a new phone (only a new virtual machine is needed).

The word **firmware** describes software that is stored permanently on a hardware device, usually in ROM or flash memory, and that is closely tied to that hardware. The BIOS is firmware. So is the small program inside a keyboard, a hard disk controller or a washing machine.

# The BIOS and the boot sequence
**BIOS** stands for **Basic Input/Output System**. It is the first program that runs when a computer is switched on. Its purpose is to prepare the hardware and to start the operating system.

## Why it must be in non-volatile memory
When power is first applied, RAM contains nothing useful: it is volatile, so everything was lost when the computer was last switched off. Yet the processor's fetch-decode-execute cycle starts immediately, fetching from whatever address its program counter is set to on reset. So there must be instructions at that address that survive without power. The BIOS is therefore stored in **non-volatile memory** on the motherboard. In early PCs this was true **ROM** (read-only memory). In modern computers it is **flash memory** (a kind of EEPROM, electrically erasable programmable ROM), which keeps its contents without power but can be rewritten, so the firmware can be updated to fix bugs or support new processors.

An exam phrase worth remembering: the BIOS is stored in ROM or flash memory **so that it is not lost when the power is switched off and is available immediately when the computer starts**.

## What the BIOS does, step by step
The sequence below is the classic one examined by OCR.

1. **Power on and reset.** The processor starts executing at a fixed address that maps to the BIOS chip.
2. **Power-on self-test (POST).** The BIOS checks that the essential hardware is present and working: the processor, RAM (checking that it can be written to and read back), the graphics adapter, the keyboard and storage controllers. If something essential fails, the BIOS cannot use the screen reliably, so it reports the fault as a pattern of **beep codes** or flashing lights.
3. **Initialise hardware.** The BIOS sets devices to a known starting state, configures the memory controller and identifies the devices attached.
4. **Read settings.** The BIOS applies stored configuration: the date and time, the **boot order** (which devices to try first), and hardware settings such as processor clock speed. Historically these were held in a small amount of **CMOS RAM** kept alive by a coin battery on the motherboard, which also powers the real-time clock. This is why an old PC with a flat motherboard battery forgets the date.
5. **Find a boot device.** Following the boot order, the BIOS looks for a device holding a bootable operating system: an internal drive, a USB stick, an optical disc or the network.
6. **Load the bootstrap loader.** The BIOS reads the first sector of the boot device, the **master boot record (MBR)**, into RAM and jumps to it. That sector holds a tiny program, the **bootstrap loader** (or **boot loader**), which finds the operating system's kernel on the disk, loads it into RAM and passes control to it.
7. **The operating system takes over.** The kernel starts, loads its device drivers, starts system services and finally shows a login screen.

The term **bootstrapping** (shortened to **booting**) comes from the phrase "pulling yourself up by your bootstraps": a small program loads a bigger one, which loads a bigger one still, until the whole operating system is running.

::: viz steps | The classic BIOS boot sequence, one stage at a time. Before revealing each step, say which piece of software is in control and what is in RAM. Notice that control passes three times: from firmware to boot loader, from boot loader to kernel, and from kernel to the rest of the operating system.
**Power on.** RAM is empty. The CPU resets and its program counter points to an address mapped to the BIOS chip (flash or ROM). **In control: BIOS firmware.**
--- step
**POST.** The BIOS tests the CPU, RAM, graphics adapter, keyboard and storage controllers. A failure here is reported with **beep codes**, because the screen may not work yet. **In control: BIOS.**
--- step
**Initialise and configure.** Devices are reset to known states; stored settings (time, **boot order**, clock speeds) are read from CMOS or flash. **In control: BIOS.**
--- step
**Find a boot device.** Trying each device in boot order, the BIOS finds one whose first sector ends in the boot signature. **In control: BIOS.**
--- step
**Load the bootstrap loader.** The 512-byte first sector (the MBR) is copied into RAM and the BIOS jumps to it. **In control: the boot loader**, a tiny program now in RAM.
--- step
**Load the kernel.** The boot loader reads the operating system kernel from the disk into RAM and jumps to its first instruction. **In control: the operating system kernel.**
--- step
**Operating system start-up.** The kernel loads device drivers, starts services and the user interface. The BIOS has finished its main job. **In control: the operating system.**
:::

## A closer look at the master boot record
The MBR is a single 512-byte sector at the start of the disk. It contains three parts:

- up to **446 bytes** of boot loader code;
- a **64-byte partition table**, with four 16-byte entries describing where each partition starts and how big it is;
- a **2-byte boot signature**, the hexadecimal bytes 55 AA, which tells the BIOS that this sector is meant to be booted.

Check the arithmetic: $446 + 64 + 2 = 512$, and $4 \times 16 = 64$. The space for code is tiny, which is why the MBR loader usually just loads a second, larger loader (a **two-stage boot loader**) rather than the whole operating system.

The partition table stores sector addresses as **32-bit** numbers. With 512-byte sectors, the largest disk it can describe is

$$2^{32} \times 512 \text{ bytes} = 2^{32} \times 2^{9} = 2^{41} \text{ bytes} = 2{,}199{,}023{,}255{,}552 \text{ bytes},$$

which is $2$ TiB (tebibytes) or about $2.2$ TB in the decimal units drive makers use. That limit, set in the 1980s, became a real problem once 3 TB drives went on sale, and it is one reason the classic BIOS was replaced.

## Limits of the classic BIOS
The original PC BIOS dates from 1981. Its design shows its age:

- it starts the processor in **16-bit real mode**, able to address only 1 MB of memory directly;
- it relies on the MBR partition scheme, with its 2 TiB limit and only four primary partitions;
- its boot process has **no security check**: any code in the MBR is run, so malware that rewrites the MBR (a "bootkit") runs before the operating system and its antivirus software;
- its text-based configuration screen and fixed design were hard to extend.

Pause and predict: if malware replaces the boot loader in the MBR, why can antivirus software that runs inside the operating system struggle to detect it?

(Answer: the malware runs *before* the operating system loads, so it can hide itself or alter the operating system as it loads; by the time the antivirus starts, the malware is already in control of the layer beneath it.)

# Beyond the classic BIOS: firmware settings, flash and UEFI
Almost every PC sold today uses **UEFI**, the **Unified Extensible Firmware Interface**, instead of a classic BIOS. Many people, and many exam questions, still say "BIOS" for both, and OCR's specification uses the word BIOS. You should know the classic BIOS sequence thoroughly, and be able to say briefly how UEFI improves on it.

## What UEFI keeps
UEFI does the same essential jobs: it is firmware stored in flash memory on the motherboard, it runs first, it tests and initialises hardware, it holds settings such as the boot order, and it loads a boot loader that starts the operating system. So every statement about the purpose of the BIOS remains true of UEFI.

## What UEFI changes
- **GPT partitions.** UEFI uses the **GUID partition table**, which stores sector addresses as **64-bit** numbers. With 512-byte sectors that is $2^{64} \times 2^{9} = 2^{73}$ bytes, or 8 ZiB (zebibytes), far beyond any disk built. GPT also allows 128 partitions by default and keeps a backup copy of the table at the end of the disk.
- **Boot loaders as files.** Instead of running whatever code sits in sector 0, UEFI reads boot loader programs as ordinary files from a small FAT-formatted **EFI system partition**. Several operating systems can each install their own loader file side by side.
- **Secure Boot.** UEFI can check the **digital signature** of a boot loader before running it, and refuse to run one that has not been signed by a trusted key. This defends against bootkits, because altered boot code no longer matches its signature.
- **Modern environment.** UEFI runs in 32-bit or 64-bit mode, can use all of memory, can have graphical, mouse-driven settings screens, can include network drivers for booting over a network, and can be extended with modules.
- **Faster start-up**, because initialisation is more efficient and can skip unneeded checks.

## Updating firmware
Because modern firmware lives in flash memory, it can be **flashed** (rewritten) with a newer version, usually supplied by the motherboard or laptop manufacturer. Updates fix security holes, add support for new processors or fix bugs. Flashing carries a risk: if the power fails part-way through, the firmware may be left incomplete and the computer cannot start, because the very first program it needs is damaged. Many motherboards now keep a second backup copy of the firmware for this reason.

## Firmware beyond PCs
Every computer needs some first program. A smartphone runs code burnt into a **boot ROM** inside the processor chip, which checks and loads a boot loader, which loads the operating system (each stage checking the signature of the next, a **chain of trust**). An embedded system, such as a microwave controller, may never load a separate operating system at all: its firmware *is* the whole program. Consoles, routers and smart televisions all follow the same pattern of a small permanent first stage.

Pause and predict: a user wants to boot a laptop from a USB stick to reinstall the operating system, but the laptop keeps starting the old system from its internal drive. Which BIOS or UEFI setting should they change?

(Answer: the **boot order**, so that the USB device is tried before the internal drive; on UEFI systems with Secure Boot, the USB stick's loader must also be signed, or Secure Boot must be adjusted.)

# Device drivers
A **device driver** is a piece of software that allows the operating system to communicate with, and control, a particular hardware device. It **translates** the general instructions of the operating system into the specific commands that the device understands, and translates the device's responses and signals back into a form the operating system can use.

## Why drivers are needed
There are thousands of models of printer, graphics card, network card, webcam and storage controller. Each one is controlled differently: different command codes, different registers, different timing, different features. If the operating system had to contain code for every one of them, it would be enormous, and it could never support a device invented after it was written.

Drivers solve this by **separating the general from the specific**.

- The operating system defines a **standard interface** for each kind of device: "print this page", "read this block", "send this network packet", "draw this rectangle".
- Each device's **driver** implements that interface for one particular device, using that device's own commands.
- Applications talk only to the operating system, never to the device directly.

So a word processor prints by asking the operating system to print a document. The operating system passes the request to whichever printer driver is installed. The driver turns it into the precise language that printer speaks (perhaps PostScript, PCL or a maker's private format) and sends it. If you change printer, you change driver; the word processor and the operating system stay exactly the same.

## Why a driver is specific to the device and to the operating system
A driver is written for **one device (or family of devices)** because it must know that device's commands. It is also written for **one operating system** (and processor architecture) because it must fit the operating system's driver interface, use its services (for memory, interrupts, timers) and be compiled to the right machine code. A Windows driver for a printer will not work on macOS or Linux, even for the same printer, because the operating system interfaces differ. This is why a hardware box often says "drivers available for Windows 11 and macOS", and why an old device may stop working after an operating system upgrade if the manufacturer never wrote a new driver.

## Where drivers come from
- **Supplied by the manufacturer**, on a website or bundled with the device, because the manufacturer knows how its hardware works.
- **Included with the operating system** for common devices. Operating systems ship with thousands of drivers and can download more automatically.
- **Generic or class drivers** for devices that follow a published standard. Any USB memory stick obeys the USB **mass storage class** specification, so one generic driver supports almost all of them; keyboards and mice follow the **human interface device (HID)** class. This is why plugging in a new USB keyboard usually "just works".

**Plug and play** is the ability of an operating system to detect a newly connected device, identify it (devices report vendor and product identification numbers) and load or fetch a suitable driver automatically.

## Drivers run with great privilege
Most drivers run in **kernel mode** (also called supervisor or privileged mode): they are effectively part of the operating system, with full access to memory and hardware. This is necessary, because they must touch hardware registers and handle interrupts, but it is also dangerous. A bug in a driver can crash the whole computer, not just one program. A widely cited study of Linux, quoted in *Operating Systems: Three Easy Pieces* (chapter 36), found that over 70% of operating system code is in device drivers, and that drivers are a major source of operating system errors.

A dramatic real example came in July 2024, when a faulty content update for a security product that runs as a kernel-level driver on Windows caused about 8.5 million computers (Microsoft's estimate) to crash at start-up, grounding flights and disrupting hospitals and banks. The machines could not even boot normally, because the faulty driver loaded during start-up. The lesson for a computer scientist: code that runs in kernel mode must be tested with extreme care, which is why operating systems now require drivers to be **digitally signed**, and why some drivers (for printers and USB gadgets, for example) are increasingly moved to run in **user mode**, where a crash only stops the driver.

Pause and predict: an operating system is upgraded and a user's old scanner stops working, although the scanner itself is undamaged. Give the most likely reason.

(Answer: there is no driver for that scanner that works with the new version of the operating system; the old driver was written for the old operating system's driver interface.)

# How a driver talks to hardware
"The driver translates the request" is the exam answer. A strong student should also know what that translation looks like. *Operating Systems: Three Easy Pieces* (chapter 36, I/O devices) describes a **canonical device**: a simplified model that real devices resemble.

## The canonical device
A device presents three **registers** to the processor:

- a **status register**, which the processor reads to find out whether the device is busy or ready;
- a **command register**, to which the processor writes to tell the device what to do;
- a **data register**, through which data is passed to or from the device.

Behind these registers the device has its own internals, often its own small processor running its own firmware, its own memory and its own physical mechanism. The registers are the device's interface; the internals are hidden.

## The protocol: polling
The simplest driver follows four steps for each request:

1. **Poll** the status register repeatedly until the device is not busy.
2. Write the data to the data register.
3. Write the command to the command register, which starts the device working.
4. Poll the status register until the device has finished.

Here is that protocol in Python, with the hardware simulated by a class so that it can be run. The `PrinterDriver` is the driver: it knows the device's protocol. Code that uses it just calls `print_line`.

```python
class SimulatedPrinter:
    """Pretends to be hardware: three registers, as in a real device."""
    def __init__(self, busy_for):
        self.status = "BUSY"
        self.data = None
        self.command = None
        self.busy_for = busy_for          # how many status reads it stays busy
        self.paper = []

    def read_status(self):
        if self.busy_for > 0:
            self.busy_for -= 1
            return "BUSY"
        return "READY"

    def write_data(self, value):
        self.data = value

    def write_command(self, value):
        if value == "PRINT":
            self.paper.append(self.data)
            self.busy_for = 2             # busy while printing


class PrinterDriver:
    """The driver: turns a general request into the device's own protocol."""
    def __init__(self, device):
        self.device = device
        self.polls = 0

    def print_line(self, text):
        while self.device.read_status() == "BUSY":   # poll until ready
            self.polls += 1
        self.device.write_data(text)
        self.device.write_command("PRINT")


printer = SimulatedPrinter(busy_for=3)
driver = PrinterDriver(printer)
for line in ["Hello,", "world."]:
    driver.print_line(line)
print(printer.paper, driver.polls)
```

Running it prints `['Hello,', 'world.'] 5`. The printer was busy for 3 status reads before the first line and 2 before the second, so the driver wasted $3 + 2 = 5$ polls, each one a moment in which the processor did no useful work.

## The better protocol: interrupts
Polling wastes processor time when devices are slow. A disk might take milliseconds to respond, during which a processor could execute millions of instructions. So real drivers usually issue a command and then let the operating system run another process. When the device finishes, it sends an **interrupt** along the control bus. The processor finishes its current instruction, saves its state, and runs the driver's **interrupt service routine (ISR)**, which collects the result and wakes the waiting process. (The lesson on interrupts and scheduling covers this mechanism in detail.)

For large transfers, a **direct memory access (DMA)** controller copies data between the device and RAM without the processor copying each word, and interrupts the processor once when the whole block is done.

Polling is still sometimes better: for a very fast device, checking once or twice costs less than the overhead of handling an interrupt. Good drivers may poll briefly and then switch to waiting for an interrupt.

## Seeing the abstraction work
Imagine two printers with completely different internal protocols, each with its own driver class that has a `print_line` method. A program written as `driver.print_line("Hello")` works with either, without change. In programming terms the drivers share an **interface**; in object-oriented terms this is **polymorphism**. This is exactly the role drivers play in an operating system, and it is why the same idea appears in the lessons on object-oriented programming.

# Virtual machines: software that takes on the function of a machine
The OCR specification defines a **virtual machine** broadly: "any instance where software is used to take on the function of a machine". Learn that phrase. A virtual machine (VM) is a program that behaves like a computer: it accepts instructions, keeps state (registers, memory, devices) and carries out the instructions as real hardware would, but it is implemented in software running on some real **host** machine.

## Intuition: a machine is defined by what it does
What makes something a computer? Not silicon. A machine is defined by its **interface**: the instructions it accepts and the effect each has on its state. The Little Man Computer, for example, is defined entirely by its instruction set: 100 mailboxes, an accumulator, a program counter, and instructions such as `ADD`, `STA` and `BRZ`. Anything that carries out those instructions with those effects *is* a Little Man Computer, whether it is made of transistors, a person with paper slips, or a Python program. That is the whole idea of a virtual machine.

This links to a deep result: any general-purpose computer can **simulate** any other, given enough memory and time. Alan Turing showed in 1936 that a single "universal" machine can imitate any other machine whose description it is given. Every virtual machine is a practical example of that universality.

## Two main kinds
Virtual machines are usually divided into two kinds, and OCR names one use of each.

- **System virtual machines** imitate a complete computer, so that a whole operating system can run on them. This is "running an operating system within another". Examples: VirtualBox, VMware, Hyper-V, Parallels, and the virtual servers rented out by cloud providers.
- **Process virtual machines** (also called **language** or **application** virtual machines) imitate a made-up machine designed to run one program at a time, usually one written in a particular language and compiled to **intermediate code**. Examples: the **Java Virtual Machine (JVM)**, the Python virtual machine, the .NET Common Language Runtime and the WebAssembly engines in web browsers.

A third, closely related idea is the **emulator**: software that imitates a machine with a *different* processor architecture from the host. A games console emulator on a laptop imitates the console's processor and graphics hardware; QEMU can run software built for an ARM processor on an x86 computer by translating each instruction. Every emulator is a virtual machine in OCR's sense.

## The vocabulary
- **Host**: the real machine (and its operating system) on which the virtual machine runs.
- **Guest**: the software running inside the virtual machine, for example a guest operating system.
- **Hypervisor** or **virtual machine monitor (VMM)**: the software that creates and runs system virtual machines, sharing the host's real resources among the guests.

Pause and predict: you open a website and its JavaScript runs inside your browser. Is the browser acting as a virtual machine in OCR's sense? Which kind?

(Answer: yes. The browser's JavaScript or WebAssembly engine is a process virtual machine: software taking on the function of a machine that runs the page's code, whatever processor and operating system you have.)

::: viz venn | A is the set of system virtual machines (they run a whole guest operating system) and B the set of process virtual machines (they run one program's intermediate code). Shade the region where the Java Virtual Machine belongs and check. Then decide where VirtualBox running Linux on a Windows laptop belongs, and notice that no common example sits in the overlap, because the two kinds imitate different things.
A: system VM (whole guest operating system)
B: process VM (one program's intermediate code)
check: B and not A
:::

# Running an operating system within another
A **system virtual machine** lets one physical computer behave as several separate computers, each running its own operating system. The hypervisor gives each guest a **virtual processor**, a portion of RAM, a virtual disk (usually a large file on the host's disk) and virtual devices such as a network card and a graphics adapter. The guest operating system boots as if it were on real hardware: it even sees a virtual BIOS or UEFI.

## Two types of hypervisor
- A **type 1** or **bare-metal** hypervisor runs directly on the hardware, with no host operating system beneath it. It is itself a small, specialised operating system whose only job is running guests. Examples: VMware ESXi, Microsoft Hyper-V, Xen and Linux's KVM. These run the data centres behind cloud computing, because they are efficient and secure.
- A **type 2** or **hosted** hypervisor runs as an application on an ordinary operating system. Examples: Oracle VirtualBox, VMware Workstation and Parallels Desktop. These suit a single user who wants to run, say, Linux in a window on a Windows laptop.

## How guests run so fast
A naive virtual machine would interpret every guest instruction in software, which is slow. When guest and host use the **same instruction set**, the hypervisor can instead let most guest instructions run **directly on the real processor**. Only **privileged** instructions (those that control the hardware, such as switching off interrupts or changing memory mappings) are stopped. The processor runs the guest in a less privileged mode, so these instructions cause a trap to the hypervisor, which then performs a safe, imitated version for that guest: **trap and emulate**. Modern processors include hardware support for virtualisation (Intel VT-x and AMD-V), which makes this efficient. So a well-configured virtual machine typically runs most code at close to native speed, while an emulator for a *different* architecture must translate every instruction and is much slower.

## Uses and advantages
- **Running software for a different operating system**, for example running a Windows-only program on a Mac, or testing a website on several operating systems from one computer.
- **Testing and development.** Developers test software on many operating system versions without owning many computers. A test can be run on a fresh, known state every time.
- **Snapshots.** The entire state of a virtual machine can be saved and restored. A tester can try something risky and roll back in seconds.
- **Sandboxing and security.** A guest is isolated from the host and from other guests. Security analysts run suspected malware inside a virtual machine so that, if it does damage, only the disposable virtual machine is harmed.
- **Legacy software.** An old program that only runs on an obsolete operating system can keep running inside a virtual machine on new hardware, after the original hardware has failed or is no longer made.
- **Server consolidation.** Many physical servers in an organisation are lightly used, often running at a small fraction of capacity. Running many virtual servers on a few powerful hosts cuts the cost of hardware, electricity, cooling and floor space.
- **Flexibility and recovery.** Virtual machines are files, so they can be copied, backed up, moved to another host (sometimes while running) and created in minutes. Cloud providers rent virtual machines by the hour.

## Disadvantages
- **Performance overhead.** Some work is lost to the hypervisor, and devices (especially graphics) are often slower when shared or imitated. Emulating a different architecture is much slower again.
- **Resources are shared.** The host must have enough RAM, storage and processor capacity for all guests at once; guests competing for one host can slow each other down.
- **Single point of failure.** If one host fails, every virtual machine on it fails too, unless they are moved or duplicated elsewhere.
- **Complexity, cost and licensing.** Hypervisors, management tools and guest operating system licences may cost money, and staff need new skills.
- **Hardware access.** Some software needs direct access to particular hardware, which a virtual machine may not provide.

## Counting the saving
Suppose each physical server runs at an average utilisation of $u$ per cent of a typical host's capacity, and a virtualisation host is loaded to at most 70% to leave headroom for peaks. Then $n$ servers need at least

$$\text{hosts} = \left\lceil \frac{n \times u}{70} \right\rceil.$$

For $n = 40$ servers at $u = 10\%$, $\frac{40 \times 10}{70} = 5.71\ldots$, so 6 hosts are needed instead of 40. This model counts processor load only; real planning must also check memory, storage and network capacity, which is often the true limit.

::: viz plot x=0:40 y=0:30 | Hosts needed to consolidate x lightly used servers, each at u per cent utilisation, onto hosts loaded to at most 70%. With u = 10, check that 40 servers need only 6 hosts. Drag u up to 30 and see that 20 servers now need 9 hosts, then compare with the straight line y = x, the number of machines without virtualisation.
y = -floor(-x*u/70)
y = x
param u = 10 [2, 60]
:::

# Intermediate code and process virtual machines
The second use named by OCR is **executing intermediate code**.

## What intermediate code is
A compiler normally translates source code into **machine code** for one particular processor. Machine code for an x86 processor will not run on an ARM processor, and even on the same processor it may depend on the operating system. So a compiled program must be compiled separately for every platform.

An alternative is to compile the source code into **intermediate code** (often called **bytecode**): instructions for an imaginary, idealised machine that no real processor runs directly. The intermediate code is then run by a **virtual machine** on each real platform, which either **interprets** it (reads each bytecode instruction and carries it out) or **compiles it further** into native machine code as it runs.

The classic example is Java. The Java compiler turns `Program.java` into `Program.class`, a file of Java bytecode. The same `.class` file runs on any device with a Java Virtual Machine: Windows, macOS, Linux, a phone or a server. This is the "**write once, run anywhere**" idea. Python works similarly: when you run a Python program, it is first compiled to Python bytecode (cached in `.pyc` files in a `__pycache__` folder), which the Python virtual machine then interprets. Microsoft's .NET languages compile to Common Intermediate Language, run by the Common Language Runtime.

## Seeing real bytecode
Python's standard `dis` module shows the bytecode the Python virtual machine executes. For this function:

```python
import dis

def area(w, h):
    return w * h + 1

dis.dis(area)
```

Python 3.13 shows (ignoring the line numbers):

```
RESUME                   0
LOAD_FAST_LOAD_FAST      1 (w, h)
BINARY_OP                5 (*)
LOAD_CONST               1 (1)
BINARY_OP                0 (+)
RETURN_VALUE
```

Notice the design: the virtual machine is a **stack machine**. `LOAD_FAST_LOAD_FAST` pushes the values of `w` and `h`; `BINARY_OP (*)` pops two values and pushes their product; `LOAD_CONST` pushes 1; `BINARY_OP (+)` adds; `RETURN_VALUE` returns the top of the stack. The exact instructions change between Python versions (older versions show two separate `LOAD_FAST` instructions and `BINARY_MULTIPLY`), which is a reminder that bytecode is an internal design that the virtual machine's authors can change, as long as source code keeps working.

## A complete process virtual machine in fifteen lines
The idea is simple enough to build. Here is a tiny stack-based virtual machine with five instructions, written in Python. The `run` function plays the part of the processor: it has a program counter `pc`, it fetches an instruction, decodes it with `if` and `elif`, and executes it.

```python
def run(bytecode):
    stack = []
    pc = 0
    while pc < len(bytecode):
        op = bytecode[pc]
        pc += 1
        if op == "PUSH":
            stack.append(bytecode[pc])
            pc += 1
        elif op == "ADD":
            b = stack.pop(); a = stack.pop(); stack.append(a + b)
        elif op == "SUB":
            b = stack.pop(); a = stack.pop(); stack.append(a - b)
        elif op == "MUL":
            b = stack.pop(); a = stack.pop(); stack.append(a * b)
        elif op == "PRINT":
            print(stack.pop())
        else:
            raise ValueError("Unknown opcode " + op)

program = ["PUSH", 7, "PUSH", 5, "ADD", "PUSH", 3, "MUL", "PUSH", 4, "SUB", "PRINT"]
run(program)
```

This bytecode computes $(7 + 5) \times 3 - 4$ and prints `32`. Pay attention to `SUB`: it pops `b` first (the top value) and then `a`, and computes `a - b`, so the order in which values were pushed decides the sign. A bytecode file containing that list could be run by *any* computer with this little `run` function, which is the whole point.

## Advantages of intermediate code
- **Portability.** Compile once; the same intermediate code runs on every platform that has a virtual machine. Developers need not produce and test a separate executable for each processor and operating system. Only the virtual machine itself has to be written for each platform.
- **Security and safety.** The virtual machine can check code before and while running it (for example, Java checks bytecode is well formed and stops a program reading outside its arrays), and can **sandbox** it, controlling what files and network connections it can use. This is why browsers can safely run code from websites.
- **Smaller distribution.** Bytecode is usually compact, which helped Java applets and helps web code download quickly.
- **Source code is not shipped**, although bytecode can often be decompiled fairly readably.

## Disadvantages
- **Speed.** Interpreting bytecode is slower than running native machine code, because each bytecode instruction takes many real instructions to fetch, decode and execute in software.
- **A virtual machine must be installed** (or bundled) on every target computer, and it uses memory and start-up time.
- **Less direct hardware access**, so it is less suitable for drivers, operating systems or the most performance-critical code.

## Just-in-time compilation
To recover speed, many virtual machines use **just-in-time (JIT) compilation**: while the program runs, the virtual machine notices which parts are used often ("hot" code) and compiles those parts into native machine code, which then runs at full speed. Code used rarely is just interpreted, because compiling it would cost more than it saves.

When is compiling worth it? Suppose interpreting a method costs $i$ microseconds per call, compiling it costs $C$ microseconds once, and the compiled method costs $c$ microseconds per call. After $n$ calls,

$$\text{interpreted time} = i n, \qquad \text{JIT time} = C + c n.$$

These are equal when $i n = C + c n$, that is, at the **break-even point**

$$n = \frac{C}{i - c}.$$

With $i = 20$, $C = 2000$ and $c = 2$, $n = \frac{2000}{18} = 111.1\ldots$, so compiling pays off from the 112th call onwards: at 111 calls interpreting costs 2,220 µs against 2,222 µs for JIT, but at 112 calls interpreting costs 2,240 µs against 2,224 µs. This is why JIT compilers wait to see which code is hot before compiling it.

::: viz plot x=0:300 y=0:6000 | Total time in microseconds for n calls of a method: the steeper line is pure interpretation at 20 µs per call; the other is JIT compilation costing C µs once plus 2 µs per call. With C = 2000, find the crossing point near n = 111. Drag C up to 4000 and watch the break-even point move right to about 222 calls: the dearer the compilation, the hotter code must be before it is worth compiling.
y = 20*x
y = C + 2*x
param C = 2000 [500, 5000]
:::

## Intermediate code versus the other translators
In the lesson on translators you meet compilers (translate the whole program into machine code before it runs), interpreters (translate and execute one statement at a time) and assemblers (translate assembly language into machine code). Intermediate code combines the first two: a **compiler** produces bytecode, and a virtual machine **interprets** (or JIT compiles) the bytecode. Exam questions about Java or Python often hinge on spotting both stages.

# Building a virtual machine: the Little Man Computer in software
You have already met the Little Man Computer (LMC) as a model of a processor. Here it is as a real virtual machine. The function below is software that takes on the function of the LMC: given LMC machine code, it fetches, decodes and executes it exactly as the hardware model would, register by register.

```python
def run_lmc(program, inputs):
    memory = program + [0] * (100 - len(program))   # 100 mailboxes
    pc, acc, negative = 0, 0, False
    outputs, cycles = [], 0
    inputs = list(inputs)
    while True:
        # fetch
        mar = pc
        mdr = memory[mar]
        cir = mdr
        pc = pc + 1
        cycles += 1
        # decode
        opcode, address = cir // 100, cir % 100
        # execute
        if cir == 0:                      # HLT
            break
        elif opcode == 1:                 # ADD
            acc = (acc + memory[address]) % 1000
            negative = False
        elif opcode == 2:                 # SUB
            result = acc - memory[address]
            negative = result < 0
            acc = result % 1000
        elif opcode == 3:                 # STA
            memory[address] = acc
        elif opcode == 5:                 # LDA
            acc = memory[address]
            negative = False
        elif opcode == 6:                 # BRA
            pc = address
        elif opcode == 7:                 # BRZ
            if acc == 0 and not negative:
                pc = address
        elif opcode == 8:                 # BRP
            if not negative:
                pc = address
        elif cir == 901:                  # INP
            acc = inputs.pop(0)
            negative = False
        elif cir == 902:                  # OUT
            outputs.append(acc)
        else:
            raise ValueError("Unknown instruction " + str(cir))
    return outputs, cycles
```

Compare the fetch stage with register transfer notation from the CPU lesson: `MAR ← [PC]`, `MDR ← [Memory[MAR]]`, `CIR ← [MDR]`, `PC ← [PC] + 1`. The Python lines say exactly the same thing. The `negative` flag imitates the LMC's negative flag, set when a subtraction goes below zero, which `BRZ` and `BRP` test.

Now a program to run on it, a countdown:

| Address | Assembly | Machine code |
|---|---|---|
| 00 | `INP` | 901 |
| 01 | `STA 20` | 320 |
| 02 | `LDA 20` | 520 |
| 03 | `OUT` | 902 |
| 04 | `BRZ 08` | 708 |
| 05 | `SUB 21` | 221 |
| 06 | `STA 20` | 320 |
| 07 | `BRA 02` | 602 |
| 08 | `HLT` | 000 |
| 21 | `DAT 1` | 001 |

```python
countdown = [901, 320, 520, 902, 708, 221, 320, 602, 0] + [0] * 12 + [1]
print(run_lmc(countdown, [3]))
```

This prints `([3, 2, 1, 0], 24)`: the outputs 3, 2, 1, 0, after 24 fetch-decode-execute cycles. Check the count by reasoning: the instructions at 00 and 01 run once (2 cycles); each pass through the loop for a non-zero value runs 02 to 07 (6 cycles), and there are 3 such passes; the final pass for 0 runs 02, 03, 04 and then the `HLT` at 08 (4 cycles). Total $2 + 3 \times 6 + 4 = 24$. In general an input of $n$ takes $6n + 6$ cycles, which matches the simulator's 36 cycles for $n = 5$ and 6 cycles for $n = 0$.

Three lessons hide in this small program.

1. **The machine is the interface, not the material.** The LMC program does not know or care that it runs on Python on some real processor. It behaves exactly as it would on any correct LMC.
2. **Layers stack.** This LMC runs on the Python virtual machine, which runs on an operating system, which may itself be a guest of a hypervisor. Software can be virtual machines all the way down until real hardware is reached.
3. **The cost of imitation.** Every one of the LMC's 24 cycles took hundreds of real machine instructions, because Python had to fetch the instruction from a list, divide, compare and branch in software. That is the speed price of interpretation, and it is why JIT compilation and hardware-assisted virtualisation exist.

Pause and predict: what would `run_lmc` do if a program contained the value 404, which is not an LMC instruction? What does a real processor do with an invalid opcode?

(Answer: the simulator raises an error. A real processor raises an exception (a kind of interrupt) for an illegal instruction, and the operating system usually stops the program.)

# How OCR examines this topic
Questions on 1.2.1 (f) to (h) fall into a small number of types. Here is a method for each.

**"State the purpose of the BIOS" or "Describe what happens when a computer is switched on" (2 to 4 marks).** Give the points in order, one mark each: first program run when switched on; carries out the POST to check hardware is working; loads the bootstrap loader, which loads the operating system into RAM; stored in ROM or flash so that it is not lost when power is off. Avoid vague answers such as "it starts the computer": say what it checks and what it loads.

**"Explain why a device driver is needed" (2 to 3 marks).** The marks are for: the operating system communicates with hardware through the driver; the driver translates general operating system instructions into device-specific commands; each device works differently, so the operating system cannot contain code for every device; a driver is specific to a device and to an operating system. Mentioning that it allows new devices to be added without changing the operating system is a strong extra point.

**"Explain what is meant by a virtual machine" (2 marks).** Use the specification's words: software that takes on the function of (imitates, emulates) a machine; then give an example, such as running one operating system inside another, or a virtual machine running intermediate code such as Java bytecode.

**"Explain how intermediate code is used" (3 to 4 marks).** Source code is compiled into intermediate code (bytecode); the bytecode is run by a virtual machine on the target computer, which interprets (or JIT compiles) it; the same bytecode runs on any platform with a virtual machine, so it is portable; but it runs more slowly than native machine code.

**Scenario "discuss" or "evaluate" questions (6 to 9 marks).** For example: a company is deciding whether to virtualise its servers, or a developer is deciding whether to distribute an app as intermediate code. These are marked by levels of response. Top-level answers (a) apply each point to the scenario rather than listing generic facts, (b) give both advantages and disadvantages, and (c) reach a justified conclusion. A good structure is: explain the technology in one or two sentences, two or three advantages each linked to the scenario, two or three disadvantages each linked to the scenario, then a conclusion that weighs them ("on balance, because ... , virtualisation is suitable, provided that ...").

**Calculation and trace questions.** OCR rarely asks for calculations on this exact topic, but questions that connect it to the LMC (tracing a program) or to storage (the MBR limit) test the same thinking. Show working: write the formula, substitute, give units.

Command words matter. "State" asks for a fact with no explanation. "Describe" asks for features or steps. "Explain" asks for reasons ("because", "so that"). "Discuss" and "evaluate" ask for both sides and a judgement.

# Worked examples
::: example d1 | The purpose of the BIOS
Describe the purpose of the BIOS when a computer is switched on. [4 marks]
--- solution
A four-mark answer needs four distinct, precise points.

1. The BIOS is the **first program that runs** when the computer is switched on, because RAM is empty and the processor must fetch its first instructions from non-volatile memory.
2. It carries out the **power-on self-test (POST)**, checking that essential hardware such as the processor, RAM and graphics card is present and working, and reporting faults (for example with beep codes).
3. It **initialises the hardware** and applies stored settings, such as the boot order and the system clock.
4. It finds a boot device using the **boot order** and **loads the bootstrap loader**, which loads the **operating system into RAM** and hands control to it.

A fifth creditable point: the BIOS is stored in **ROM or flash memory** so that it is not lost when power is removed. Notice that every point says *what* is checked or loaded, never just "it starts the computer".
:::

::: example d2 | Why a driver is needed, and why it is not portable
A school buys a new label printer. When it is connected to a Windows computer, it works. When it is connected to a Linux computer, the operating system recognises that a device is attached but cannot print to it. Explain what a device driver is, and why the printer does not work on the Linux computer. [4 marks]
--- solution
**What a driver is.** A device driver is software that allows the operating system to communicate with and control a hardware device. It translates the operating system's general requests (such as "print this page") into the specific commands that this model of printer understands, and passes the printer's status and errors back to the operating system.

**Why it fails on Linux.** A driver is specific to the **device**, because each printer's command set is different, and specific to the **operating system**, because it must fit that operating system's driver interface and be compiled for it. The manufacturer has supplied a Windows driver, so Windows can print. Linux has detected the device (it can read its identification over USB), but it has no driver for this model, so it does not know what commands to send. The Windows driver cannot simply be copied across, because it is written for Windows' interfaces.

**Fix.** Install a Linux driver for the printer from the manufacturer or the Linux distribution, or use a generic driver if the printer supports a standard printing language.
:::

::: example d2 | The MBR size limit
A classic BIOS partition table stores sector addresses as 32-bit unsigned integers, and each sector holds 512 bytes.

(a) Calculate the largest disk size this scheme can address, in bytes and in TiB.

(b) Some newer drives use 4,096-byte sectors. Calculate the new limit in TiB.

(c) Explain why this limit led to the adoption of UEFI with GPT.
--- solution
**(a)** A 32-bit address can take $2^{32}$ different values, so $2^{32}$ sectors can be addressed. Capacity $= 2^{32} \times 512 = 2^{32} \times 2^{9} = 2^{41}$ bytes $= 2{,}199{,}023{,}255{,}552$ bytes. Since $1$ TiB $= 2^{40}$ bytes, this is $2^{41} / 2^{40} = 2$ TiB (about 2.2 TB in decimal units).

**(b)** $2^{32} \times 4096 = 2^{32} \times 2^{12} = 2^{44}$ bytes $= 2^{44}/2^{40} = 16$ TiB.

**(c)** Drives larger than 2 TiB became common, and the MBR scheme could not describe the space beyond the limit, so it was wasted. GPT, used by UEFI, stores sector addresses as 64-bit numbers, allowing $2^{64}$ sectors ($2^{73}$ bytes with 512-byte sectors), which removes the limit for any foreseeable disk. UEFI also adds Secure Boot, which checks boot loaders' digital signatures, another reason to move away from the classic BIOS.
:::

::: example d3 | Tracing a stack virtual machine
The tiny virtual machine in this lesson runs this bytecode:

`PUSH 10, PUSH 4, SUB, PUSH 2, PUSH 3, ADD, MUL, PRINT`

(a) Show the contents of the stack after each instruction and state what is printed.

(b) Write bytecode for the same machine that computes $6 - 2 \times 9$ and state its output.
--- solution
**(a)** Write the stack with the top on the right.

| Instruction | Stack after |
|---|---|
| PUSH 10 | 10 |
| PUSH 4 | 10, 4 |
| SUB | 6 (pops b = 4, then a = 10; pushes a - b) |
| PUSH 2 | 6, 2 |
| PUSH 3 | 6, 2, 3 |
| ADD | 6, 5 |
| MUL | 30 |
| PRINT | empty; prints **30** |

The program computes $(10 - 4) \times (2 + 3) = 30$, which running the Python virtual machine confirms.

**(b)** Multiplication must happen before subtraction, so push 6, then compute $2 \times 9$, then subtract:

`PUSH 6, PUSH 2, PUSH 9, MUL, SUB, PRINT`

Stack: 6; 6, 2; 6, 2, 9; 6, 18; then SUB pops b = 18 and a = 6 and pushes $6 - 18 = -12$. Output **-12**. A common error is to write `PUSH 2, PUSH 9, MUL, PUSH 6, SUB`, which computes $18 - 6 = 12$: in a stack machine the order of operands for `SUB` matters.
:::

::: example d3 | Evaluating virtualisation for a business
A small company runs 12 physical servers. Each runs at about 8% of a modern server's capacity. One of them runs an essential accounts program that works only on an operating system that is no longer supported, and its hardware is failing. Discuss whether the company should move to virtual machines. Use a target of at most 70% load per host. [9 marks]
--- solution
**The technology.** A hypervisor allows one physical server (a host) to run several virtual machines, each a software imitation of a complete computer running its own operating system.

**Consolidation.** The total load is $12 \times 8\% = 96\%$ of one server. At 70% per host, $\lceil 96 / 70 \rceil = \lceil 1.37 \rceil = 2$ hosts are needed. Using two hosts rather than twelve servers would cut hardware, electricity, cooling and maintenance costs considerably, provided the hosts also have enough RAM and storage for all twelve guests.

**The legacy program.** The old operating system can be installed in a virtual machine, so the accounts program keeps working after its failing hardware is retired. The virtual machine is a file, so it can be backed up and restored easily, and **snapshots** allow rollback if an update goes wrong. The guest is **isolated**, which limits the damage if the unsupported, unpatched operating system is attacked, although it should still be kept off the open network.

**Disadvantages.** With only two hosts, each is a **single point of failure** for many services; the company would need both hosts able to carry all the work, or a backup plan. There is a **performance overhead**, though small at these loads. The company must pay for a hypervisor (or learn a free one), and staff need new skills. Licensing for twelve guest operating systems must still be paid.

**Conclusion.** Virtualisation is clearly suitable here: the very low utilisation makes consolidation onto two hosts realistic, and it solves the urgent problem of the failing legacy server. It should be done with the two hosts sized so that either can run every guest if the other fails, and with regular backups of the virtual machine files. Longer term, the company should still plan to replace the unsupported accounts program.
:::

::: stretch | Which instruction sets can be virtualised?
In 1974 Gerald Popek and Robert Goldberg gave a condition for a processor to support efficient trap-and-emulate virtualisation. Call an instruction **privileged** if it causes a trap when run in user mode, and **sensitive** if it reads or changes the machine's control state (for example, which mode the processor is in, the interrupt settings or the memory mapping). Their theorem says: a virtual machine monitor can be built by trap and emulate if **every sensitive instruction is privileged**.

(a) Explain why the condition is needed. Consider what happens if a guest operating system, running in user mode, executes a sensitive instruction that is *not* privileged.

(b) A made-up processor has these instructions. Decide whether it can be virtualised by trap and emulate, and justify your answer.

| Instruction | What it does | Traps in user mode? |
|---|---|---|
| ADD | adds two registers | no |
| SETMAP | changes the memory mapping | yes |
| READMODE | copies the current mode (user or kernel) into a register | no |
| DISINT | disables interrupts | yes |

(c) Before 2005, the x86 instruction set broke the condition: an instruction that changed the interrupt flag simply did nothing in user mode, without trapping. Suggest how VMware nevertheless built fast x86 virtual machines in 1999, and how processor makers fixed the problem later.
--- solution
**(a)** The hypervisor runs the guest operating system in user mode, so that it cannot take real control of the machine, while the guest *believes* it is in kernel mode. Whenever the guest does something that depends on or alters control state, the hypervisor must step in and imitate the correct effect *for that guest's virtual machine*. It can only step in if the instruction traps. A sensitive instruction that does not trap runs directly on the real hardware: it either acts on the real control state (breaking isolation) or, if it only reads state, it returns the *real* value instead of the virtual one, so the guest sees something different from what real hardware would show it. Either way the virtual machine no longer behaves exactly like a real machine.

**(b)** ADD is neither sensitive nor privileged: fine, it runs directly. SETMAP and DISINT are sensitive and privileged: they trap, and the hypervisor emulates them. READMODE is **sensitive** (it reads the processor mode) but **not privileged**. A guest kernel running READMODE would read "user mode" from the real processor, although on a real machine it would be in kernel mode. So the condition fails and this processor **cannot** be virtualised by pure trap and emulate.

**(c)** VMware used **binary translation**: before running guest kernel code, it scanned it and replaced the problem instructions with safe code that called the hypervisor, while letting ordinary instructions run directly. (A study by Robin and Irvine in 2000 identified seventeen x86 instructions that broke the condition.) Intel and AMD later added hardware virtualisation extensions (Intel VT-x and AMD-V, around 2005 and 2006), which provide a new processor mode for hypervisors so that sensitive guest operations trap reliably. This is a fine example of hardware and software design influencing each other.
:::

# Common mistakes
- **"The BIOS is the operating system."** It is not. It is firmware that runs before the operating system, tests the hardware and loads the operating system's boot loader.
- **Saying the BIOS is stored in RAM.** It is stored in **ROM or flash**, which is non-volatile; it may be *copied* into RAM for speed, but it must live in non-volatile memory.
- **Confusing POST with the whole boot.** POST is one step (testing the hardware). Booting also includes initialising devices, choosing a boot device and loading the boot loader and operating system.
- **"A driver makes the device work."** Too vague. A driver allows the **operating system** to communicate with the device by **translating** general instructions into device-specific ones.
- **Thinking one driver works on every operating system.** A driver is specific to the device **and** to the operating system (and architecture).
- **Defining a virtual machine only as "running Windows on a Mac".** That is one use. OCR's definition is broader: any software that takes on the function of a machine, including virtual machines that run intermediate code.
- **Saying intermediate code is "faster".** Interpreting bytecode is usually *slower* than native machine code; its advantage is portability (and safety), and JIT compilation narrows the gap.
- **Mixing up host and guest.** The host is the real machine; the guest runs inside the virtual machine.
- **Forgetting the downside of consolidation.** Many virtual machines on one host make that host a single point of failure.
- **Stack order in bytecode traces.** For `SUB` and similar instructions, the value pushed *second* is the one subtracted.

# Exam technique
- For BIOS questions, give the **sequence** in order: first program, POST, initialise, boot order, bootstrap loader, operating system into RAM. Add "stored in ROM or flash so it is not lost when power is off" for the storage mark.
- For driver questions, use the words **translate**, **specific** and **communicate**. Say who supplies it (the manufacturer) if asked for detail.
- For virtual machine definitions, quote the specification: **software that takes on the function of a machine**. Then give one example of each OCR use.
- In evaluation questions, every advantage or disadvantage must be **applied to the scenario**: not "virtual machines save money" but "the twelve servers at 8% load could run on two hosts, saving hardware and power".
- When asked about intermediate code, mention **both** stages: compiled to bytecode, then interpreted (or JIT compiled) by a virtual machine on the target platform.
- For calculations, show the formula first. Examiners credit method even if an arithmetic slip follows.
- Keep "state" answers short. Spend words on "explain" and "discuss" answers, where reasons earn the marks.

# Board notes
- **OCR H446 and H046** list BIOS, device drivers and virtual machines explicitly (1.2.1 f, g and h). The virtual machine wording, "any instance where software is used to take on the function of a machine, including executing intermediate code or running an operating system within another", is OCR's own and worth quoting.
- **AQA 7517** covers systems software (operating systems, utilities, libraries and translators) and the role of the operating system in hiding hardware complexity, but does not list the BIOS or virtual machines by name in the same way. If you are comparing courses, OCR goes further here.
- **Cambridge International 9618** also teaches virtual machines, with a similar emphasis on running a guest operating system and on Java-style intermediate code.
- **University courses** go much deeper: Cambridge's Part IA Operating Systems course and Part IB courses discuss boot processes, the structure of drivers and interrupts, and virtualisation (including the Popek and Goldberg conditions from the stretch problem).

# Connections
- **CPU components and the fetch-decode-execute cycle**: the BIOS is where the first fetch comes from; the LMC simulator in this lesson is that cycle written as software.
- **RAM, ROM and virtual storage**: why the BIOS must be in non-volatile memory; flash memory; virtual storage is another case of software and hardware creating an illusion.
- **Interrupts and scheduling algorithms**: drivers use interrupts and interrupt service routines; DMA raises an interrupt when a transfer is complete.
- **Operating systems and memory management**: hypervisors manage memory for guests just as an operating system does for processes.
- **Translators: compilers, interpreters and assemblers** (1.2.2): intermediate code combines compiling and interpreting.
- **Applications, utilities, open and closed source**: drivers and firmware are systems software; many drivers are closed source, which affects who can fix them.
- **Object-oriented programming**: drivers implementing a common interface are polymorphism in action.
- **Computational thinking: abstraction**: every layer in this lesson is an abstraction hiding detail from the layer above.

# Summary
- The **BIOS** is firmware, stored in **ROM or flash**, that runs first when the computer is switched on. It performs the **POST**, initialises hardware, applies settings such as the **boot order**, and loads the **bootstrap loader**, which loads the **operating system into RAM**.
- The classic BIOS uses the **MBR**: 446 bytes of code, a 64-byte partition table and the 55 AA signature; 32-bit sector addresses limit disks to $2^{41}$ bytes (2 TiB). **UEFI** replaces it with GPT (64-bit addresses), boot loader files, **Secure Boot** and a modern environment.
- A **device driver** lets the operating system communicate with a device by **translating** general instructions into device-specific commands. Drivers are specific to the **device** and the **operating system**, usually come from the manufacturer, and usually run in **kernel mode**, so a faulty driver can crash the whole system.
- Drivers talk to devices through **status, command and data registers**, by **polling** or, better for slow devices, by **interrupts**, with **DMA** for bulk transfers.
- A **virtual machine** is any instance where **software takes on the function of a machine**. **System VMs** (type 1 bare-metal or type 2 hosted hypervisors) run an operating system within another; **process VMs** (the JVM, Python's VM) execute **intermediate code**. Emulators imitate a different architecture.
- System VMs give isolation, snapshots, legacy support, testing on many platforms and server consolidation; they cost performance and shared resources and create single points of failure.
- Intermediate code gives **portability** (compile once, run anywhere with a VM) and safety, at the cost of speed, which **JIT compilation** recovers for hot code; break-even at $n = C/(i - c)$ calls.

# Sources
- OCR, *A Level Computer Science H446 specification*, section 1.2.1 Systems Software, points (f) BIOS, (g) device drivers, (h) virtual machines; and section 1.2.2 for translators.
- Arpaci-Dusseau and Arpaci-Dusseau, *Operating Systems: Three Easy Pieces*, Chapter 36 "I/O Devices": the canonical device, polling, interrupts, DMA and section 36.7 "Fitting into the OS: the device driver" (including the Chou et al. finding that over 70% of OS code is in drivers). https://pages.cs.wisc.edu/~remzi/OSFEP/file-devices.pdf
- *Operating Systems: Three Easy Pieces*, introduction chapter, for virtualisation as the central idea of operating systems.
- Craig 'n' Dave, OCR A Level (H046-H446) SLR4 1.2 Virtual machines video. https://craigndave.org/videos/ocr-alevel-slr04-virtual-machines/
- Isaac Computer Science (now Ada Computer Science), topic pages on systems software and the boot process.
- Cambridge International, *Topic 3.4.2 Virtual machine* (9608 teaching support), for a second treatment of system and process virtual machines. https://cambridgeinternational.org/images/285026-topic-3.4.2-virtual-machine-9608-.pdf
- G. Popek and R. Goldberg, "Formal requirements for virtualizable third generation architectures", Communications of the ACM, 1974 (the stretch problem's theorem).
- Python documentation for the `dis` module; all code in this lesson was run on Python 3.13.

# Retrieval
Q: What does BIOS stand for, and where is it stored?
A: Basic Input/Output System; stored in ROM or flash memory on the motherboard, which is non-volatile, so it is available as soon as power is applied.

Q: What is the POST?
A: The power-on self-test: the BIOS checks that essential hardware (processor, RAM, graphics, keyboard, storage controllers) is present and working, reporting faults with beep codes.

Q: What does the bootstrap loader do?
A: It is a small program, loaded from the boot device by the BIOS, that loads the operating system kernel into RAM and passes control to it.

Q: What are the three parts of the 512-byte MBR?
A: Up to 446 bytes of boot code, a 64-byte partition table (four 16-byte entries) and a 2-byte boot signature (55 AA).

Q: Name three improvements UEFI makes over the classic BIOS.
A: GPT partitions with 64-bit addresses (no 2 TiB limit), Secure Boot checking boot loader signatures, and a modern 32/64-bit environment (graphical settings, network boot, boot loaders as files).

Q: Define a device driver.
A: Software that allows the operating system to communicate with and control a hardware device, translating general instructions into device-specific commands.

Q: Why is a driver specific to an operating system?
A: It must fit that operating system's driver interface and services and be compiled for it, so a Windows driver will not work on Linux or macOS.

Q: What three registers does the canonical device present?
A: A status register, a command register and a data register.

Q: Give OCR's definition of a virtual machine.
A: Any instance where software is used to take on the function of a machine, including executing intermediate code or running an operating system within another.

Q: Type 1 versus type 2 hypervisor?
A: Type 1 (bare metal) runs directly on the hardware, e.g. ESXi, Hyper-V; type 2 (hosted) runs as an application on a host operating system, e.g. VirtualBox.

Q: What is intermediate code, and its main advantage and disadvantage?
A: Code (bytecode) for an idealised machine, produced by a compiler and run by a virtual machine; it is portable across platforms but slower than native machine code.

Q: What is the JIT break-even point for interpretation cost i, compile cost C and compiled cost c per call?
A: n = C/(i - c) calls; with i = 20, C = 2000, c = 2 it is about 111, so compiling pays from the 112th call.

# Questions
::: q mcq d1 id=bdv-01 sec=1
Which piece of software runs first when a desktop computer is switched on?
- [ ] The operating system kernel
- [ ] The device driver for the keyboard
- [x] The BIOS (or UEFI firmware)
- [ ] The bootstrap loader
--- explanation
The BIOS or UEFI firmware runs first, from non-volatile memory, because RAM is empty at power on. The bootstrap loader runs next (loaded by the BIOS), then the kernel, which then loads drivers such as the keyboard driver.
:::

::: q mcq d1 id=bdv-02 sec=2
Which of these is application software rather than systems software?
- [ ] A printer driver
- [ ] A hypervisor
- [x] A spreadsheet program
- [ ] UEFI firmware
--- explanation
A spreadsheet does a task for the user, so it is application software. Drivers, hypervisors and firmware all run or manage the computer itself, so they are systems software.
:::

::: q mcq d2 id=bdv-03 sec=2 kind=detail
What is meant by firmware?
- [ ] Software that is free and open source
- [x] Software stored permanently on a hardware device, usually in ROM or flash, and closely tied to that hardware
- [ ] Any program that runs in kernel mode
- [ ] The part of an operating system that manages files
--- explanation
Firmware is software held in non-volatile memory on a device, such as the BIOS on a motherboard or the program in a keyboard. Licensing has nothing to do with it; many kernel-mode programs (such as drivers loaded from disk) are not firmware; file management is part of the operating system.
:::

::: q mcq d1 id=bdv-04 sec=3
Why is the BIOS stored in ROM or flash memory rather than in RAM?
- [ ] ROM is faster than RAM
- [x] ROM and flash are non-volatile, so the BIOS is still there when the power is switched on
- [ ] RAM is too small to hold the BIOS
- [ ] The BIOS must be changed every time the computer starts
--- explanation
At power on RAM is empty, because it is volatile. The first instructions must come from memory that keeps its contents without power. ROM is generally *slower* than RAM, RAM is far larger than the BIOS, and the BIOS does not change at each start.
:::

::: q mcq d2 id=bdv-05 sec=3 kind=detail
During the POST, a computer cannot initialise its graphics adapter. How is the fault most likely to be reported?
- [ ] An error message in the operating system's event log
- [x] A pattern of beep codes (or indicator lights)
- [ ] An email to the manufacturer
- [ ] A message on the login screen
--- explanation
If the graphics adapter fails during the POST, the screen cannot be relied on and the operating system has not loaded, so the BIOS reports the fault as beep codes or lights. The other options all need the operating system or the display to be working.
:::

::: q numeric d2 id=bdv-06 sec=3 kind=detail answer=446 tol=0
A master boot record is 512 bytes. It contains a 64-byte partition table and a 2-byte boot signature. How many bytes are left for boot loader code?
--- explanation
$512 - 64 - 2 = 446$ bytes. The partition table holds four 16-byte entries ($4 \times 16 = 64$).
:::

::: q numeric d2 id=bdv-07 sec=4 answer=16 tol=0
An MBR partition table stores sector addresses as 32-bit unsigned integers. If each sector is 4,096 bytes, what is the largest disk the scheme can address, in TiB (where 1 TiB = $2^{40}$ bytes)?
--- explanation
$2^{32} \times 4096 = 2^{32} \times 2^{12} = 2^{44}$ bytes, and $2^{44} / 2^{40} = 2^4 = 16$ TiB.
:::

::: q mcq d2 id=bdv-08 sec=4
What does UEFI Secure Boot do?
- [ ] It encrypts the whole disk so that it cannot be read if stolen
- [ ] It runs the POST twice to make sure the hardware is working
- [x] It checks the digital signature of a boot loader before running it, refusing unsigned or altered code
- [ ] It prevents the user from changing the boot order
--- explanation
Secure Boot verifies signatures so that tampered boot code (a bootkit) is not run. Disk encryption is a separate feature; POST is unrelated; the boot order can still be changed in the settings.
:::

::: q mcq d2 id=bdv-09 sec=4 kind=detail
Why is it risky for the power to fail while a motherboard's firmware is being updated (flashed)?
- [ ] The update makes the RAM permanently faulty
- [x] The firmware may be left incomplete, so the computer cannot run its first program and will not start
- [ ] The operating system will be deleted from the disk
- [ ] The CMOS battery will be drained
--- explanation
The firmware is the very first program the processor runs. A half-written copy may not run at all, so the computer cannot boot (which is why some boards keep a backup copy). RAM and the disk are unaffected, and flashing does not drain the battery.
:::

::: q mcq d1 id=bdv-10 sec=5
What is the main job of a device driver?
- [ ] To supply electrical power to a device
- [ ] To test the device when the computer starts
- [x] To translate the operating system's general instructions into commands the specific device understands
- [ ] To compress data before it is sent to the device
--- explanation
A driver lets the operating system communicate with a device by translating requests. Power comes from the hardware, testing at start-up is the POST, and compression is not a driver's purpose.
:::

::: q mcq d2 id=bdv-11 sec=5 kind=detail
Why can a new USB keyboard usually be used immediately without installing the manufacturer's driver?
- [ ] Keyboards do not need drivers
- [ ] The BIOS permanently contains drivers for every keyboard ever made
- [x] It follows the standard USB human interface device (HID) class, so the operating system's generic class driver can control it
- [ ] The keyboard sends its driver to the computer as part of every keypress
--- explanation
Devices that follow a published class standard (HID for keyboards and mice, mass storage for memory sticks) can be controlled by one generic driver included with the operating system. Every device needs some driver; the BIOS does not contain every driver; keypresses carry key codes, not drivers.
:::

::: q mcq d3 id=bdv-12 sec=5
Most device drivers run in kernel mode. Which statement best explains the consequence?
- [ ] Drivers are safer than applications because the kernel checks every instruction they run
- [x] A bug in a driver can crash or compromise the whole operating system, not just one program
- [ ] Drivers cannot use interrupts
- [ ] Drivers must be written in an interpreted language
--- explanation
Kernel mode gives full access to memory and hardware, which drivers need, but means a fault can bring down the whole system (as in the July 2024 kernel driver failure). The kernel does not check each instruction; drivers do use interrupts; drivers are usually compiled, often in C.
:::

::: q numeric d2 id=bdv-13 sec=6 answer=7 tol=0
A driver uses polling. Before each of three requests the device reports BUSY for 4, 0 and 3 status reads respectively, then READY. How many wasted (BUSY) polls are there in total?
--- explanation
$4 + 0 + 3 = 7$ wasted polls. Each is a check in which the processor does no useful work, which is why slow devices are better handled with interrupts.
:::

::: q mcq d2 id=bdv-14 sec=6 kind=detail
In the canonical device model, which register does a driver write to in order to start the device working?
- [ ] The status register
- [x] The command register
- [ ] The data register
- [ ] The program counter
--- explanation
The driver polls the status register, writes data to the data register, and then writes to the command register to start the operation. The program counter belongs to the processor, not the device.
:::

::: q mcq d2 id=bdv-15 sec=7
Which of these best matches OCR's definition of a virtual machine?
- [ ] A computer that is switched off but kept ready in memory
- [x] Any instance where software is used to take on the function of a machine
- [ ] A computer accessed remotely over the internet
- [ ] A program that uses virtual memory
--- explanation
OCR's definition is "any instance where software is used to take on the function of a machine". A remote computer may be real hardware; virtual memory is a memory management technique, not a virtual machine.
:::

::: q mcq d2 id=bdv-16 sec=7 kind=detail
A laptop with an x86 processor runs an emulator to play games written for a console with a completely different processor. Compared with a virtual machine running an x86 guest on the same laptop, the emulator is likely to be:
- [ ] faster, because consoles are simpler than PCs
- [x] much slower, because every guest instruction must be translated into host instructions
- [ ] the same speed, because both are virtual machines
- [ ] unable to work, because a virtual machine must use the same instruction set as its host
--- explanation
When guest and host share an instruction set, most guest instructions run directly on the processor. An emulator for a different architecture must translate every instruction, so it is much slower. Emulators do work (so the last option is wrong), and being a virtual machine says nothing about speed.
:::

::: q mcq d2 id=bdv-17 sec=8
A developer runs VirtualBox on Windows 11 to test her program on Linux. Which statement is correct?
- [ ] Linux is the host and Windows is the guest
- [ ] VirtualBox is a type 1 (bare-metal) hypervisor
- [x] VirtualBox is a type 2 (hosted) hypervisor, Windows is the host and Linux is the guest
- [ ] The Linux guest can only run programs compiled to intermediate code
--- explanation
VirtualBox runs as an application on a host operating system (Windows), so it is a type 2 hypervisor and Linux is the guest. The guest is a full operating system and runs ordinary native programs.
:::

::: q numeric d2 id=bdv-18 sec=8 answer=9 tol=0
Twenty physical servers each run at an average of 30% of a host's capacity. Virtualisation hosts are loaded to at most 70%. Using hosts = $\lceil n u / 70 \rceil$, how many hosts are needed?
--- explanation
$20 \times 30 / 70 = 600/70 = 8.57\ldots$, and rounding up gives 9 hosts. Rounding down to 8 would load the hosts above 70%.
:::

::: q mcq d3 id=bdv-19 sec=8 kind=detail
What is the key reason a guest operating system running inside a hardware-assisted virtual machine runs at close to native speed?
- [ ] The hypervisor compiles the guest into intermediate code first
- [x] Most guest instructions run directly on the real processor; only privileged ones trap to the hypervisor to be emulated
- [ ] The guest is given more RAM than the host
- [ ] The guest's device drivers are removed
--- explanation
Trap and emulate lets ordinary instructions run natively, with the hypervisor stepping in only for privileged, sensitive operations. Guests are not turned into bytecode, cannot have more RAM than the host has, and still use (virtual) device drivers.
:::

::: q mcq d2 id=bdv-20 sec=9
A Java program is compiled once and the same file runs on Windows, macOS and Android devices. Which statement explains this?
- [ ] Java is compiled directly into machine code that all processors share
- [x] Java is compiled into bytecode, which a Java Virtual Machine on each device interprets or JIT compiles
- [ ] Each device recompiles the Java source code every time it is run
- [ ] Java programs run without any translation
--- explanation
Java source is compiled to bytecode (intermediate code); each platform has a JVM that runs it. Different processors have different machine code; the source code is not shipped or recompiled each run; translation is always needed.
:::

::: q numeric d3 id=bdv-21 sec=9 answer=222 tol=1
A virtual machine interprets a method at 20 µs per call. JIT compiling it costs 4,000 µs once, after which each call costs 2 µs. Find the break-even number of calls, $n = C/(i - c)$, to the nearest whole number.
--- explanation
$n = 4000 / (20 - 2) = 4000/18 = 222.2\ldots$, so about 222 calls. Beyond this, JIT compilation saves time overall.
:::

::: q numeric d2 id=bdv-22 sec=9 answer=-12 tol=0
The stack virtual machine in this lesson runs `PUSH 6, PUSH 2, PUSH 9, MUL, SUB, PRINT`. What is printed?
--- explanation
After `MUL` the stack holds 6, 18. `SUB` pops b = 18 then a = 6 and pushes $a - b = 6 - 18 = -12$, which is printed.
:::

::: q numeric d2 id=bdv-23 sec=10 kind=detail answer=36 tol=0
The LMC countdown program in this lesson takes $6n + 6$ fetch-decode-execute cycles for an input of $n$. How many cycles does it take for an input of 5?
--- explanation
$6 \times 5 + 6 = 36$, which matches the simulator's output `([5, 4, 3, 2, 1, 0], 36)`.
:::

::: q mcq d2 id=bdv-24 sec=10
In the Python LMC simulator, the lines `mar = pc`, `mdr = memory[mar]`, `cir = mdr` and `pc = pc + 1` implement which stage of the cycle?
- [x] Fetch
- [ ] Decode
- [ ] Execute
- [ ] Interrupt check
--- explanation
These lines copy the PC to the MAR, read memory into the MDR, copy the instruction to the CIR and increment the PC: the fetch stage. Decoding is the split into opcode and address; executing is the `if` and `elif` chain.
:::

::: q mcq d2 id=bdv-25 sec=11
A question says "Discuss whether a hospital should use virtual machines for its servers" for 9 marks. Which approach best fits the mark scheme?
- [ ] List as many facts about virtual machines as possible
- [ ] Give only advantages, because the question does not ask for disadvantages
- [x] Explain briefly, give advantages and disadvantages applied to the hospital, then reach a justified conclusion
- [ ] Write a single sentence giving your opinion
--- explanation
"Discuss" questions are marked by levels: the top level needs points applied to the scenario, both sides, and a reasoned conclusion. Generic lists and one-sided answers stay in the lower levels.
:::

::: q written d2 id=bdv-26 sec=3 marks=4
Describe the role of the BIOS from the moment a computer is switched on until the operating system is running.
--- markscheme
- B1 It is the first program to run when the computer is switched on (stored in ROM/flash, non-volatile).
- B1 It carries out the POST, checking that hardware such as the CPU, RAM and graphics card is working.
- B1 It initialises hardware / reads settings such as the boot order from CMOS or flash.
- B1 It finds the boot device and loads the bootstrap loader, which loads the operating system into RAM and hands over control.
--- model
When the computer is switched on, the BIOS is the first program to run, because it is stored in non-volatile ROM or flash memory while RAM is still empty. It carries out the power-on self-test, checking that essential hardware such as the processor, RAM and graphics adapter is present and working. It then initialises the hardware and reads its stored settings, including the boot order. Following the boot order it finds a bootable device and loads the bootstrap loader from it into RAM; the bootstrap loader then loads the operating system kernel into RAM and passes control to it.
--- explanation
Each mark needs a specific action. "It starts the computer" earns nothing on its own.
:::

::: q written d2 id=bdv-27 sec=5 marks=3
Explain why an operating system needs device drivers, rather than containing the code to control every device itself.
--- markscheme
- B1 There are very many devices, each controlled with different commands / in a different way.
- B1 The driver translates the operating system's general instructions into the specific commands for the device (and passes responses back).
- B1 New devices can be supported by installing a new driver without changing the operating system (and the OS stays smaller).
--- model
There are thousands of different devices, and each is controlled in its own way, with its own commands and registers, so an operating system cannot contain code for all of them, including devices invented after it was written. Instead the operating system issues general instructions, such as "print this page", and the device's driver translates them into the specific commands that model understands, returning its responses. A new device can then be supported simply by installing its driver, without changing the operating system.
--- explanation
The key ideas are variety of devices, translation, and extensibility.
:::

::: q written d3 id=bdv-28 sec=9 marks=6
A software company writes a game in a language that compiles to intermediate code run by a virtual machine. Explain how the game is run on a player's computer, and discuss the advantages and disadvantages to the company and the players of using intermediate code rather than compiling directly to machine code.
--- markscheme
- B1 Source code is compiled (once, by the company) into intermediate code / bytecode.
- B1 The player's computer runs the bytecode on a virtual machine, which interprets it or JIT compiles it into machine code.
- B1 Advantage: portable, the same bytecode runs on any platform with the VM, so the company builds and tests one version.
- B1 Advantage: the VM can sandbox / check the code, improving security for players; source code is not distributed.
- B1 Disadvantage: slower than native machine code because of interpretation, which matters for a game (frame rates).
- B1 Disadvantage: players need the virtual machine installed (or it must be bundled), using memory/storage; JIT reduces but does not remove the speed gap.
--- model
The company compiles the game's source code once into intermediate code, or bytecode, for an imaginary machine. On a player's computer, a virtual machine runs that bytecode, either interpreting each instruction or JIT compiling frequently used parts into the computer's own machine code. The main advantage is portability: the same bytecode runs on Windows, macOS and Linux, so the company produces and tests one build instead of one per platform, saving time and money. The virtual machine can also check and sandbox the code, which protects players, and the company does not ship its source code. However, interpreted bytecode runs more slowly than native machine code, which matters for a game, where a low frame rate spoils play; JIT compilation narrows the gap but adds start-up time and memory use. Players must also have the virtual machine installed, or the company must bundle it, making the download larger. On balance intermediate code suits a game that is not performance-critical and must reach many platforms, while a graphically demanding game is better compiled to native code.
--- explanation
Top answers explain both stages, apply points to a game (speed matters) and conclude.
:::
