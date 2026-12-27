---
id: ocs.1-1-processors-input-output-and-.input-output-and-storage-devices
title: Input, output and storage devices
version: 1
updated: 2026-12-27
minutes: 100
---
# Objectives
- Use the vocabulary of devices precisely: input, output, storage, primary and secondary storage, volatile and non-volatile, capacity, access time, transfer rate, cost per gigabyte, portability, durability and reliability.
- Explain how common input devices work (barcode readers, CCD and CMOS image sensors, touchscreens, microphones and sensors, RFID, OMR and OCR, biometric readers) and how common output devices work (LCD, LED and OLED displays, e-ink, laser, inkjet and 3D printers, speakers, actuators).
- Explain how magnetic, flash and optical storage store data, and state the uses, advantages and disadvantages of each.
- Calculate hard disk access times, transfer times, costs per gigabyte, numbers of discs needed and flash endurance.
- Apply a systematic method to choose suitable input, output and storage devices for a described problem, and justify each choice in the way OCR's mark schemes reward.

# Prerequisites
- Binary, and units of data: bit, byte, kilobyte, megabyte, gigabyte, terabyte. This lesson uses decimal units (1 GB = 1000 MB) unless a question says otherwise, because device manufacturers do.
- The idea of the processor and main memory from *CPU components and the fetch-decode-execute cycle*.
- No previous knowledge of physics is needed; the mechanisms are explained from scratch.

# Why devices matter
A processor on its own is useless. Data has to get in, results have to get out, and anything worth keeping has to survive when the power is switched off. **Input devices**, **output devices** and **storage devices** are how a computer meets the world, and choosing the right ones is often the difference between a system that works and one that fails in use. A supermarket checkout that cannot read crumpled labels, a hospital tablet that cannot be cleaned, or a field recorder whose hard disk breaks when dropped are all failures of device choice, not of programming.

OCR H446 section 1.1.3 asks for:

- (a) how different input, output and storage devices can be **applied to the solution of different problems**;
- (b) the **uses of magnetic, flash and optical storage devices**;
- (c) RAM and ROM, and (d) virtual storage, which are the subject of the next lesson.

Notice the word **applied** in (a). OCR rarely asks "what is a barcode reader?". It describes a situation (a library, a farm, a film studio, a hospital ward) and asks you to recommend devices and **justify** them. Marks go to answers that link a property of the device to a need in the scenario: not "an SSD is fast", but "an SSD has no moving parts, so it will not be damaged by vibration in the delivery van". This lesson therefore teaches how each device works, because the way a device works is what explains its strengths and weaknesses, and then teaches a method for applying that knowledge.

This material is mostly AS-level and appears on Paper 1 (Computer Systems). The questions are rarely the hardest on the paper, but they are reliable marks, and extended scenario questions in this area are levels-marked, rewarding exactly the kind of structured justification practised here.

Pause and predict: why do most laptops now use flash storage rather than a hard disk, when a hard disk of the same capacity is cheaper? Write down two reasons before reading on.

# The vocabulary of devices and storage
**Input, output, storage.** An **input device** captures data from the outside world and converts it into a digital form the computer can process: keyboard, microphone, camera, barcode reader, sensor. An **output device** converts digital data from the computer into a form useful outside it: a screen, a printer, a speaker, a motor. A **storage device** holds data so that it can be retrieved later. Some devices do two jobs: a touchscreen is both input and output.

**Primary and secondary storage.** **Primary storage** is memory the processor can access directly: registers, cache, RAM and ROM. It is fast, and RAM is **volatile**. **Secondary storage** is not directly accessed by the processor; data must be loaded from it into RAM first. It is slower but **non-volatile**, larger and cheaper per byte: hard disks, solid state drives, USB flash drives, memory cards, optical discs and tape. This lesson is about secondary storage.

**Volatile and non-volatile.** **Volatile** storage loses its contents when the power is removed (RAM). **Non-volatile** storage keeps them (flash, magnetic, optical, ROM). Every secondary storage device is non-volatile; that is the point of it.

**Three families of secondary storage.** OCR names three, by the physical principle each uses:

| Family | Stores bits as | Examples |
|---|---|---|
| **Magnetic** | The direction of magnetisation of tiny regions of a magnetic coating | Hard disk drive (HDD), magnetic tape |
| **Flash** (solid state) | Electric charge trapped in transistors | Solid state drive (SSD), USB flash drive, SD and microSD cards, phone storage |
| **Optical** | Pits and flat areas (lands), or dark and light marks, read by a laser | CD, DVD, Blu-ray |

**The criteria for comparing devices.** Learn this list; it is the skeleton of every good scenario answer.

- **Capacity**: how much data it holds (GB or TB).
- **Speed**, which has two parts. **Access time** (or latency): how long before the first byte of a requested item arrives. **Transfer rate**: how many bytes per second arrive after that (MB/s). An HDD can have a decent transfer rate for large files but a poor access time for many small ones.
- **Cost**, usually compared as **cost per gigabyte**, and separately the cost of a single unit.
- **Portability**: size, weight and how easily it can be carried or posted.
- **Durability** (robustness): how well it survives being dropped, shaken, heated, scratched or magnetised.
- **Reliability** and **lifespan**: how likely it is to fail in normal use, and how long it will keep data safely (including how many times it can be rewritten).
- **Power consumption**, which matters for battery devices and for large data centres.
- **Access method**: **random** (direct) access to any item, or **sequential** access, reading in order (tape).

Pause and predict: which of these criteria would matter most for (a) a backup kept for 20 years in a vault, (b) storage inside a fitness watch? Different criteria for different problems is the whole of section 1.1.3 (a).

# Input devices
Each device below is described by **how it works**, because that explains what it is good and bad at.

**Barcode readers.** A barcode encodes a number as a pattern of dark bars and light spaces of different widths. A **laser scanner** sweeps a red laser across the code; dark bars absorb light and light spaces reflect it, and a photodiode measures the reflected light, turning the pattern of widths into a sequence of digits. A **camera-based (imager) reader** photographs the code with an image sensor and decodes it in software; this can also read two-dimensional codes such as **QR codes**, which a simple laser scanner cannot. Barcodes are cheap to print, fast and accurate to read, and are used at checkouts, in warehouses and libraries, on parcels and on hospital wristbands. Their weaknesses: they need line of sight, and a damaged, wet or crumpled label may not scan.

Barcodes protect themselves against misreading with a **check digit**. In the common 13-digit EAN-13 code, the first 12 digits are multiplied alternately by 1 and 3, the products are added, and the check digit is the number that brings the total up to a multiple of 10. For the digits 5 9 0 1 2 3 4 1 2 3 4 5:

$$5(1) + 9(3) + 0(1) + 1(3) + 2(1) + 3(3) + 4(1) + 1(3) + 2(1) + 3(3) + 4(1) + 5(3) = 83,$$

so the check digit is $90 - 83 = 7$ and the barcode reads 5901234123457. The reader recomputes the sum, including the check digit with weight 1; if it is not a multiple of 10, the scan is rejected and the checkout beeps for a rescan. (The stretch problem proves exactly which errors this catches.)

**Image sensors: CCD and CMOS.** Digital cameras, phone cameras, webcams, document scanners and many barcode imagers contain an image sensor: a grid of millions of tiny light-sensitive cells (**photosites**), one per pixel. Light falling on each cell frees electric charge in proportion to its brightness; a colour filter over each cell lets it measure red, green or blue. The two designs differ in how the charges are read out.

- A **CCD (charge-coupled device)** passes the charge from cell to cell along each row, like a bucket chain, to a single amplifier and converter at the edge. This gives very uniform, low-noise images, so CCDs were long preferred in high-quality scanners and scientific imaging, but they use more power and are slower to read.
- A **CMOS (complementary metal-oxide-semiconductor) sensor** has an amplifier at every cell and reads cells out directly, like reading a spreadsheet cell by its row and column. It is cheaper to make (it uses the same process as other chips), uses much less power and reads out faster, so it dominates phones, webcams and most cameras today.

A 24-megapixel sensor produces 24 million pixels; stored uncompressed at 3 bytes per pixel, one photo is 72 MB, which is why cameras compress images.

**Touchscreens.** A **resistive** touchscreen has two flexible conductive layers separated by a small gap; pressing brings them into contact at one point, and the device measures where. It works with a gloved finger or any stylus and is cheap and tough, but is less clear and usually detects only one touch: good for industrial controls and older card terminals. A **capacitive** touchscreen has a grid of electrodes holding an electric field; a finger, which conducts, changes the field (the capacitance) where it touches. It supports **multi-touch** gestures, is very clear and responsive, and is sealed behind glass so it is easy to clean, but it does not respond to ordinary gloves or a plastic stylus. Every modern phone and tablet uses capacitive.

**Microphones and sensors.** A **microphone** converts sound waves into a varying electrical voltage (an analogue signal). An **analogue-to-digital converter (ADC)** samples that voltage many times a second and records each sample as a binary number. CD-quality sound takes 44,100 samples per second, 16 bits each, for 2 channels: $44{,}100 \times 16 \times 2 = 1{,}411{,}200$ bits per second, 176,400 bytes per second, so three minutes of uncompressed stereo is about 31.75 MB. **Sensors** do the same for physical quantities: temperature, light, moisture, pressure, motion, humidity, gas concentration, heart rate. They are used in **data logging** (collecting readings automatically, often for long periods in places people cannot stay) and in **control systems**, where the readings decide what an output device should do.

**RFID and NFC.** A **radio-frequency identification (RFID)** tag contains a tiny chip and an antenna. A reader sends out radio waves; a **passive** tag uses that energy to power itself and replies with its stored data. Unlike barcodes, RFID needs **no line of sight**, works through packaging, and many tags can be read at once, so it is used for stock control, contactless payment cards, travel passes, library books, pet microchips and tracking luggage. **Near field communication (NFC)** is a short-range form (a few centimetres) used by phones for payments.

**OMR and OCR.** **Optical mark recognition (OMR)** detects the position of marks in set places on a form: multiple choice answer sheets, lottery slips, ballot papers. It is very fast and accurate for that one job but cannot read handwriting. **Optical character recognition (OCR)** is software that turns an image of text (from a scanner or camera) into editable characters; it is used to digitise documents, read car number plates and post codes, and translate signs through phone cameras. Its accuracy depends on the quality of the text.

**Biometric readers.** Fingerprint, face, iris and voice recognition devices capture a physical characteristic and compare it with a stored template. They are convenient (nothing to remember or lose) and hard to share, which suits phones, building access and border control, but they can be fooled, can fail with injury or poor lighting, and raise privacy concerns because a stolen fingerprint template cannot be changed like a password.

**Keyboards, mice and assistive devices.** Keyboards and mice remain the main general-purpose input devices. For users with disabilities there are alternatives: **voice recognition**, **eye-tracking** systems, **switch** or **puff-suck** devices, large-key keyboards and trackballs. OCR scenarios often include an accessibility requirement; recognising it earns marks.

::: viz steps | How a laser barcode scanner turns stripes into a checked number. Step through and watch where each stage happens: light, then an electrical signal, then digits, then the check digit test that decides whether the till accepts the scan.
**1. Illuminate.** A red laser (or an LED and a camera) lights the code. Dark bars **absorb** most of the light; light spaces **reflect** it.
--- step
**2. Sense.** A photodiode measures the reflected light as the beam sweeps across. Its output is a voltage that is high over spaces and low over bars, an analogue signal whose pattern of widths carries the data.
--- step
**3. Decode.** The reader times the widths of the bars and spaces and converts each group into a digit using the barcode standard. Here: 5 9 0 1 2 3 4 1 2 3 4 5 7.
--- step
**4. Check.** It multiplies the 13 digits by 1, 3, 1, 3, ..., 1 and adds: the first 12 give 83 and the check digit 7 adds $7 \times 1$, total 90. That is a multiple of 10, so the scan is accepted.

| Weighted sum | Multiple of 10? | Result |
|---|---|---|
| 90 | Yes | Beep: accepted |
--- step
**5. Look up.** Only the **number** came from the barcode. The till sends it to the shop's database to find the product's name and price. That is why prices can change without reprinting labels.
:::

# Output devices
**Displays.** Screens are grids of pixels, each made of red, green and blue sub-pixels.

- An **LCD (liquid crystal display)** has a **backlight** behind a layer of liquid crystals. An electric field twists each crystal to let more or less light through polarising filters and coloured filters. Most "LED" monitors and televisions are actually LCDs with an **LED backlight**.
- An **OLED (organic light-emitting diode)** display has no backlight: each sub-pixel emits its own light. Black pixels are simply off, giving perfect black and very high contrast, lower power on dark images, and thin, even flexible screens (folding phones). OLEDs cost more and can suffer **burn-in** if the same image is shown for long periods.
- **E-ink (electronic paper)** moves tiny charged black and white particles to the surface. It uses power **only when the image changes**, is readable in bright sunlight, and so suits e-readers and shelf labels in shops, but it refreshes slowly and is mostly black and white.

The amount of memory needed to hold one screenful, the **frame buffer**, follows from the resolution and colour depth: $1920 \times 1080$ pixels at 24 bits (3 bytes) per pixel is $6{,}220{,}800$ bytes, about 6.2 MB, redrawn 60 or more times a second.

**Printers.**

- A **laser printer** uses static electricity. A rotating **drum** is given an electrostatic charge; a laser removes the charge where the page should be white (or, depending on the design, where it should print), drawing the page as a pattern of charge. Powdered **toner** sticks to the charged areas, is transferred to the paper, and is **fused** onto it by heated rollers. Laser printers are fast, cheap per page and quiet, ideal for offices printing large volumes of text, though they cost more to buy.
- An **inkjet printer** fires tiny droplets of liquid ink through nozzles in a print head that moves across the page, either by heating the ink to form a bubble (thermal) or by flexing a piezoelectric crystal. Inkjets are cheap to buy and good at photographs, but slow, and expensive per page because ink cartridges are costly.
- A **3D printer** builds a solid object layer by layer, usually by melting plastic filament and depositing it through a moving nozzle (fused deposition), or by using a laser or light to harden liquid resin. It is used for prototypes, custom parts, medical models and prosthetics. It is slow, but each object can be different at no extra setup cost.

**Speakers and actuators.** A **digital-to-analogue converter (DAC)** turns binary samples back into a varying voltage, which drives a **speaker**: a coil in a magnetic field moves a cone that pushes the air. An **actuator** is an output device that produces movement or another physical effect: motors, servos, valves, heating elements, relays. Actuators are the outputs of **control systems**: a greenhouse computer reads a temperature sensor and opens a vent with a motor. Other outputs include **haptic** (vibration) feedback in phones and controllers, **Braille displays** with pins that rise and fall for blind users, and **projectors** for large audiences.

Pause and predict: a sports stadium wants a scoreboard that is readable in strong sunlight and on a dark evening. Would you choose LCD, OLED or e-ink, and what property decides it?

# Magnetic storage
**The hard disk drive (HDD).** Inside the sealed case are one or more rigid **platters**, coated in a thin layer of magnetic material, spinning on a spindle at a constant speed: typically 5400 or 7200 revolutions per minute (rpm) in consumer drives, 10,000 or 15,000 rpm in some server drives. Data is stored in tiny regions of the coating whose magnetisation points one way or the other. A **read/write head** for each surface sits on an **actuator arm** that swings across the platter, floating a few nanometres above it on a cushion of air created by the spin. To write, the head's electromagnet sets the direction of magnetisation of the region beneath it; to read, the head senses the changes in direction as they pass.

The surface is organised into concentric rings called **tracks**, each divided into **sectors** (traditionally 512 bytes, now usually 4096 bytes). The same track on every platter forms a **cylinder**, so the heads can read several surfaces without moving.

::: viz svg | One platter of a hard disk seen from above. Data lies on concentric tracks, each divided into sectors. To read the shaded sector, the arm must first swing the head to the right track (the seek time), then wait for the sector to rotate underneath it (the rotational latency).
<svg viewBox="0 0 640 330" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif" font-size="13">
<circle cx="220" cy="165" r="150" fill="none" stroke="currentColor" stroke-width="2"/>
<circle cx="220" cy="165" r="120" fill="none" stroke="currentColor"/>
<circle cx="220" cy="165" r="90" fill="none" stroke="currentColor"/>
<circle cx="220" cy="165" r="60" fill="none" stroke="currentColor"/>
<circle cx="220" cy="165" r="22" fill="currentColor" fill-opacity="0.3" stroke="currentColor"/>
<line x1="220" y1="15" x2="220" y2="105" stroke="currentColor"/>
<line x1="220" y1="225" x2="220" y2="315" stroke="currentColor"/>
<line x1="70" y1="165" x2="160" y2="165" stroke="currentColor"/>
<line x1="280" y1="165" x2="370" y2="165" stroke="currentColor"/>
<line x1="114" y1="59" x2="178" y2="123" stroke="currentColor"/>
<line x1="262" y1="207" x2="326" y2="271" stroke="currentColor"/>
<line x1="326" y1="59" x2="262" y2="123" stroke="currentColor"/>
<line x1="178" y1="207" x2="114" y2="271" stroke="currentColor"/>
<path d="M 220 75 A 90 90 0 0 1 283.6 101.4 L 304.9 80.1 A 120 120 0 0 0 220 45 Z" fill="currentColor" fill-opacity="0.35" stroke="currentColor"/>
<line x1="600" y1="300" x2="300" y2="70" stroke="currentColor" stroke-width="6" stroke-linecap="round"/>
<circle cx="600" cy="300" r="14" fill="none" stroke="currentColor" stroke-width="2"/>
<rect x="290" y="60" width="16" height="16" fill="currentColor"/>
<text x="470" y="120" fill="currentColor" font-size="12">read/write head</text>
<text x="470" y="136" fill="currentColor" font-size="12">on actuator arm</text>
<text x="300" y="30" fill="currentColor" font-size="12">shaded: one sector</text>
<text x="20" y="320" fill="currentColor" font-size="12">tracks: concentric rings</text>
<text x="200" y="170" fill="currentColor" font-size="10">spindle</text>
<path d="M 360 230 A 160 160 0 0 1 330 280" fill="none" stroke="currentColor" stroke-width="2"/>
<polygon points="330,280 330,266 341,272" fill="currentColor"/>
<text x="372" y="262" fill="currentColor" font-size="12">rotation</text>
</svg>
:::

**Access time, derived.** Reading a sector at random takes three separate delays:

1. **Seek time**: moving the head to the correct track, typically 4 to 10 ms on average.
2. **Rotational latency**: waiting for the sector to come round. On average the head waits **half a revolution**. At $R$ rpm one revolution takes $60/R$ seconds, so the average latency is
$$\frac{1}{2} \times \frac{60}{R} \text{ s} = \frac{30\,000}{R} \text{ ms}.$$
At 7200 rpm that is $30\,000 / 7200 \approx 4.17$ ms; at 5400 rpm, 5.56 ms; at 15,000 rpm, 2 ms.
3. **Transfer time**: reading the data once it is under the head, (size) ÷ (transfer rate). For one 4 KB sector at 160 MB/s this is only $4 / 160\,000$ s $= 0.025$ ms.

So a random read on a 7200 rpm drive with 8.5 ms average seek takes about $8.5 + 4.17 + 0.025 \approx 12.7$ ms, and the drive can manage only about 79 random reads per second. The mechanical delays, not the transfer, dominate. This is the single most important fact about hard disks: they are **good at long sequential transfers** (a film, a backup) and **poor at many small random accesses** (starting an operating system, loading a program made of thousands of small files). It is also why **fragmentation**, a file scattered across the disk in pieces, slows an HDD, and why defragmentation utilities (OCR 1.2.1) help it.

::: viz plot x=3000:16000 y=0:25 | Average random access time in milliseconds against spindle speed in rpm, ignoring the tiny transfer time: seek time s plus half a revolution, 30000/R. With s = 8.5, read off 12.7 ms at 7200 rpm and 11.5 ms at 10,000 rpm. Now drag s down to 3 and notice that at high speeds the seek time, not the rotation, is most of the delay; then compare any point with an SSD at about 0.1 ms, which would sit almost on the axis.
y = s + 30000/x
y = 30000/x
param s = 8.5 [0, 15]
:::

**HDD strengths and weaknesses.**

| Strengths | Weaknesses |
|---|---|
| Large capacities (many terabytes) at a low cost per GB | Moving parts: can be damaged by being dropped while running (a **head crash** can destroy data) |
| Fast enough sequential transfer for media and backups | Slow random access because of seek and rotational latency |
| Many rewrites without wearing out | Heavier, larger and uses more power than flash; noisy; produces heat |
| Mature, well understood technology | Can be damaged by strong magnetic fields |

**Uses of HDDs today**: bulk storage in desktop computers, network-attached storage at home, servers and data centres storing large volumes of data that is not accessed constantly, CCTV recorders, and external backup drives.

**Magnetic tape.** Tape stores data magnetically on a long plastic ribbon wound in a cartridge. To find an item, the drive must wind through everything before it: **sequential access**, which can take minutes. But tape has a very large capacity (a modern LTO-9 cartridge holds 18 TB uncompressed), the **lowest cost per GB**, a long shelf life (often quoted as around 30 years) and uses no power when stored. Cartridges can be removed and kept off-site, so they are safe from ransomware that attacks connected drives. Tape is used for **archives and backups** by banks, broadcasters, research institutions and cloud providers: data that must be kept but is rarely read.

# Flash storage
**How a flash cell stores a bit.** Flash memory is built from special transistors with an extra **floating gate** (or, in newer designs, a charge-trap layer) surrounded by insulating material. Applying a high voltage forces electrons through the insulation onto the floating gate, where they are trapped. The trapped charge changes how much voltage is needed to switch the transistor on, so by testing it the drive can read whether the cell is charged. Because the charge stays put with no power, flash is **non-volatile**, and because there are no moving parts, it is **solid state**. Cells can store one bit (SLC), or by distinguishing several levels of charge, two (MLC), three (TLC) or four (QLC) bits: more bits per cell gives more capacity for the cost, but each cell wears out sooner and is slower.

**Pages and blocks: why flash wears out.** In NAND flash (the type used for storage), data is read and written in **pages** (typically a few KB to 16 KB), but can only be **erased in blocks** of many pages (often hundreds). A page cannot be overwritten in place; it must be erased first, and erasing means erasing its whole block. Each erase stresses the insulating layer, so each cell survives only a limited number of **program/erase (P/E) cycles**: roughly a thousand to a few thousand for typical consumer TLC flash, far more for SLC.

**The controller and wear levelling.** Every SSD and USB drive contains a **controller**, a small processor that hides these complications. When the computer asks to overwrite a page, the controller writes the new data to a fresh, already-erased page elsewhere, updates a map from logical addresses to physical pages, and marks the old page as stale. Later, **garbage collection** copies any live pages out of a mostly stale block and erases it. **Wear levelling** spreads writes evenly over all the blocks, so no block wears out early while others are barely used. The operating system helps with the **TRIM** command, which tells the drive which pages belong to deleted files.

::: viz steps | Updating one page of a file on flash, and how wear levelling spreads the damage. Each block has 4 pages and an erase count. Step through and see that the controller never overwrites in place: it writes elsewhere, then later erases whole blocks, choosing the least-worn ones.
**Start.** Block X holds pages A, B, C, D of a file. Block Y is empty (already erased). Erase counts: X has been erased 120 times, Y 35 times.

| Block | Page 0 | Page 1 | Page 2 | Page 3 | Erases |
|---|---|---|---|---|---|
| X | A | B | C | D | 120 |
| Y | free | free | free | free | 35 |
--- step
**The computer changes page B.** Flash cannot rewrite B where it is. The controller writes the new version, B′, to a free page in block Y (the less-worn block), updates its map so that the file's second page now points to Y, and marks the old B as **stale**.

| Block | Page 0 | Page 1 | Page 2 | Page 3 | Erases |
|---|---|---|---|---|---|
| X | A | ~~B~~ stale | C | D | 120 |
| Y | **B′** | free | free | free | 35 |
--- step
**Garbage collection.** Later, when the drive is idle, the controller copies the live pages A, C and D into block Y and erases block X, so all four pages of X become free again. X's erase count rises to 121.

| Block | Page 0 | Page 1 | Page 2 | Page 3 | Erases |
|---|---|---|---|---|---|
| X | free | free | free | free | **121** |
| Y | B′ | A | C | D | 35 |
--- step
**Wear levelling.** When it next needs a fresh block, the controller prefers blocks with low erase counts, and occasionally moves rarely changed data out of little-worn blocks so they can share the work. Over the drive's life all blocks wear at about the same rate. Notice the cost: changing one page caused four page writes and an erase. Writing more to the flash than the computer asked for is called **write amplification**.
:::

**Endurance, worked numerically.** Manufacturers state SSD endurance as **terabytes written (TBW)**. A drive rated at 600 TBW, written at 50 GB a day, lasts $600\,000 / 50 = 12\,000$ days, about 32.9 years. If write amplification doubles the real writes, it is about 16.4 years. For ordinary users, wear is not a practical limit; for a database server writing terabytes a day, it is a serious design consideration.

**Forms of flash storage.**

- **Solid state drives (SSDs)**: inside laptops, desktops and servers, connected by SATA (up to about 550 MB/s) or the much faster NVMe over PCI Express (several thousand MB/s).
- **USB flash drives** ("memory sticks"): small, cheap, portable, for moving files between computers.
- **Memory cards** (SD, microSD): in cameras, phones, drones, games consoles and dashcams.
- **Embedded flash** (eMMC and UFS): soldered into phones, tablets, smart TVs and cars.

**Flash strengths and weaknesses.**

| Strengths | Weaknesses |
|---|---|
| Very fast random access (around 0.1 ms or less), so systems boot and load programs quickly | Higher cost per GB than an HDD |
| No moving parts: robust against drops and vibration, silent | Limited number of write/erase cycles (managed by wear levelling) |
| Small, light, and low power, so long battery life | Data can slowly leak away if left unpowered for years, so not ideal for very long-term archives |
| Not affected by magnetic fields | Recovering data from a failed drive is harder |

**Uses**: almost all portable devices (phones, tablets, laptops, watches, cameras), the operating system drive of desktops, servers that need fast access (databases, websites), and moving files around.

Pause and predict: a security camera records video continuously, overwriting the oldest footage. Thinking about P/E cycles and cost per GB, which family of storage would you put in a building's 24-hour recorder, and why?

# Optical storage
**How optical discs store data.** A CD, DVD or Blu-ray disc is a plastic disc with a reflective metal layer. Data is stored along a single **spiral track** that runs from the centre outwards, as a sequence of tiny **pits** (depressions) and **lands** (flat areas). A laser shines on the track as the disc spins, and a photodiode measures the reflection. Light reflected from a land returns strongly, but at the **edge** between a pit and a land the reflection changes sharply. In the usual encoding, a **change** in reflection represents a 1 and no change represents a 0.

**Why Blu-ray holds more.** The size of the spot a laser can focus on depends on its **wavelength**: a shorter wavelength gives a smaller spot, so the pits can be smaller and the track tighter, fitting more data in the same area.

| Disc | Laser | Typical capacity |
|---|---|---|
| CD | Infrared, about 780 nm | 700 MB |
| DVD | Red, about 650 nm | 4.7 GB single layer, 8.5 GB dual layer |
| Blu-ray (BD) | Blue-violet, 405 nm | 25 GB per layer (50 GB dual layer, more for multi-layer) |

**Read-only, recordable and rewritable.**

- **ROM** discs (CD-ROM, DVD-ROM, BD-ROM) are **pressed** in a factory from a master, with the pits physically moulded in. They are cheap to make in large numbers: films, games, software, music.
- **Recordable** discs (CD-R, DVD-R, BD-R) have a layer of **dye**. A more powerful writing laser heats spots to make them darker, imitating pits. They can be written once (**write once, read many**, WORM).
- **Rewritable** discs (CD-RW, DVD-RW, BD-RE) have a **phase-change** alloy layer that the laser can switch between a crystalline (reflective) and an amorphous (dull) state, so they can be erased and rewritten, though only a limited number of times.

**Optical strengths and weaknesses.**

| Strengths | Weaknesses |
|---|---|
| Very cheap per disc, especially when pressed in bulk | Low capacity compared with flash and magnetic storage |
| Light, thin and easy to post: good for distributing software, films and games | Slow to access and write compared with an SSD |
| Pressed and recordable discs cannot be changed accidentally or by malware | Easily scratched; affected by heat and sunlight; recordable dye discs degrade over years |
| Do not need power to keep data; immune to magnetic fields | Needs a drive, which many modern computers no longer have |

**Uses today**: distributing films (Blu-ray for high quality), console games, archives where data must be shown to be unaltered (WORM discs for legal records or medical images), and posting large data cheaply. For general use, optical storage has mostly been replaced by flash drives, downloads and cloud storage.

**A second way to see the trade-offs.** Think of the three families as three ways of writing on a material. Magnetic storage is like writing in pencil on a spinning record: you can rub out and rewrite forever, but finding a spot means moving the arm and waiting. Flash is like a grid of tiny sealed jars that hold or do not hold a charge: instant to check, nothing moves, but each jar can be emptied and refilled only so many times. Optical storage is like a stamped coin: the pattern is physically pressed in, cheap to mass-produce and hard to alter, but you cannot fit much on one coin.

# Comparing storage devices
Here is the comparison an examiner expects you to be able to reproduce and reason with. Prices change constantly, so the figures are **illustrative**, rounded and in pounds; what matters is the order of magnitude and the ranking.

| | HDD | SSD (flash) | USB flash drive | Blu-ray (BD-R) | Magnetic tape |
|---|---|---|---|---|---|
| Typical capacity | 1 to 20+ TB | 0.25 to 8 TB | 16 GB to 1 TB | 25 to 100 GB | 10 to 20+ TB |
| Random access time | about 5 to 15 ms | about 0.1 ms or less | about 0.1 to 1 ms | about 100 ms or more | seconds to minutes (sequential) |
| Transfer rate | 100 to 250 MB/s | 500 to 7000 MB/s | 20 to 400 MB/s | 10 to 50 MB/s | 300 to 400 MB/s once positioned |
| Illustrative cost per GB | £0.02 | £0.06 | £0.10 | £0.04 | £0.005 |
| Moving parts | Yes | No | No | Yes (in the drive) | Yes (in the drive) |
| Portability | Moderate | Good | Excellent | Excellent | Good (cartridges) |
| Durability | Poor if dropped while running | Very good | Very good | Scratches easily | Good if stored well |

The illustrative costs come from sample prices: a 4 TB HDD at £80 is $80 / 4000 = £0.02$ per GB; a 2 TB SSD at £120 is £0.06 per GB; an 18 TB tape cartridge at £90 is £0.005 per GB; a 25 GB BD-R disc at £1 is £0.04 per GB.

**Transfer time.** Time = size ÷ transfer rate, in consistent units. Copying a 20 GB file (20,000 MB):

- from an HDD at 150 MB/s: $20\,000 / 150 \approx 133$ s;
- from a SATA SSD at 550 MB/s: $\approx 36$ s;
- from an NVMe SSD at 3000 MB/s: $\approx 6.7$ s;
- over an old USB 2.0 connection achieving 35 MB/s: $\approx 571$ s, nearly 10 minutes.

Notice the last line: the **connection** can be the bottleneck rather than the device. A fast SSD in a USB 2.0 enclosure is no faster than the USB 2.0 link allows.

::: viz plot x=0:50 y=0:700 | Time in seconds to copy a file of x gigabytes at transfer rates a and b in MB/s. Start with a = 150 (an HDD) and b = 550 (a SATA SSD), and read off the times for a 20 GB file: about 133 s and 36 s. Then drag b to 35, as if the SSD were plugged into a USB 2.0 port, and watch it become the slower of the two: the connection, not the storage, now sets the speed.
y = x*1000/a
y = x*1000/b
param a = 150 [10, 1000]
param b = 550 [10, 3000]
:::

**How many discs?** Backing up 1 TB (1000 GB) needs $\lceil 1000 / 4.7 \rceil = 213$ single-layer DVDs, or $\lceil 1000 / 25 \rceil = 40$ single-layer Blu-ray discs, or 1429 CDs: one reason optical backup has largely disappeared.

# Applying devices to problems
Section 1.1.3 (a) is examined through scenarios. Use the same method every time.

1. **Identify the requirements** in the scenario. Underline every clue: what data, how much, how often, where (outdoors, moving, wet, dusty), who (expert, public, disabled users), how long it must be kept, how many copies, what budget, any need for security or portability.
2. **Choose the criteria** from the list in section 2 that those clues make important.
3. **Recommend a specific device** for each need. Be precise: "a capacitive touchscreen", not "a screen"; "a portable SSD", not "storage".
4. **Justify with a linked reason**: device property → benefit **in this scenario**. "Because it has no moving parts, it will not be damaged by the vibration of the tractor."
5. **Acknowledge a drawback or alternative** when the question says "discuss" or "evaluate", and say why your choice still wins.

**A model of the reasoning, in three short scenarios.**

*A school library.* Each book has a barcode, or better, an **RFID tag**: RFID needs no line of sight, so a pile of books can be checked out at once on a self-service pad, and gates at the door can detect unissued books. Borrowers' cards could be barcodes. The catalogue lives on the school's server, on **SSDs** for fast searching, with nightly **backups** to an external **HDD** (cheap, large) taken off-site.

*A wildlife researcher's camera trap left in a forest for three months.* Input: a **CMOS image sensor**, because it uses little power, so the batteries last, with an **infrared motion sensor** to trigger it. Storage: a **high-capacity SD card** (flash): small, light, no moving parts, so it survives being knocked or frozen, low power, and easily swapped. An HDD would be bulky, power hungry and vulnerable to shocks; optical storage cannot be written by such a small device.

*A national film archive keeping master copies for decades.* **Magnetic tape**: the lowest cost per GB for petabytes of data, a long shelf life, no power when stored, and cartridges can be kept in a separate building. The slow sequential access does not matter because the archive is rarely read; frequently requested films can be kept on **HDDs** or **SSDs** as well.

Pause and predict: a delivery driver uses a handheld device to record signatures on the doorstep in all weathers. Choose its input device for the signature and its storage, and give one linked reason for each, before reading the worked examples.

# How OCR examines this
Questions on 1.1.3 (a) and (b) appear on Paper 1 (Computer Systems), usually as AS-style short answers and scenario questions.

**Type 1: state a suitable device (1 to 2 marks).** "State a suitable input device for ..." Name a specific device and, for the second mark, a reason linked to the scenario.

**Type 2: describe how a device works (2 to 4 marks).** "Describe how a hard disk drive stores data." Use the technical nouns in sequence: platters, magnetic coating, read/write head, actuator arm, tracks, sectors, magnetised regions representing 0s and 1s.

**Type 3: compare two storage technologies (4 to 6 marks).** Use the criteria list, and for each point make a **comparison**, not two separate descriptions: "an SSD has a much faster access time than an HDD because it has no moving parts to position".

**Type 4: justify a choice of storage for a scenario (4 to 6 marks).** Each mark is usually a point linked to the scenario. Name the device, then give properties tied to the needs: portability, durability, capacity, cost, speed.

**Type 5: extended discussion (6 to 12 marks, levels-marked).** "Discuss the input, output and storage devices that could be used for ..." The top level needs a range of devices, accurate technical detail, clear application to the scenario and reasoned judgements.

**Type 6: calculations.** Capacity needed (number of files × size), number of discs, transfer time, cost per GB. Show the units at each step.

The phrases that earn marks are **linked reasons**: "because ..., so ...". Unlinked lists ("it is cheap, fast and reliable") earn little, because they do not show why those properties matter here.

# Worked examples
::: example d1 | Devices for a self-service checkout
A supermarket is installing self-service checkouts. Suggest a suitable input device for identifying products, an input device for weighing loose fruit, and an output device for guiding customers, giving a reason for each.
--- solution
- **Barcode reader** (an imager type, which also reads QR codes from phone apps): it reads the product number quickly and accurately without typing, and the check digit catches misreads, so customers cannot accidentally be charged for the wrong item.
- **Weight sensor** (electronic scales) under the bagging area: fruit is priced by weight, and the same sensor can check that the weight of the bag matches the scanned items, deterring theft.
- **Capacitive touchscreen** as both output and input: it can show prices, totals and instructions with pictures, and lets customers choose items without barcodes (loose bread, for example). It is sealed behind glass, so it is easy to clean in a busy shop. **Speakers** add spoken instructions, which helps customers with poor eyesight.
:::

::: example d2 | Hard disk access time
A hard disk spins at 5400 rpm and has an average seek time of 10 ms. Its transfer rate is 120 MB/s. (a) Calculate the average rotational latency. (b) Estimate the average time to read one randomly placed 4 KB block. (c) An SSD reads the same block in 0.1 ms. How many times faster is it, and what explains the difference?
--- solution
(a) One revolution takes $60 / 5400 = 0.01111$ s $= 11.11$ ms. On average the sector is half a revolution away: $11.11 / 2 \approx$ **5.56 ms**.

(b) Transfer time $= 4 \text{ KB} / 120 \text{ MB/s} = 4 / 120\,000$ s $\approx 0.033$ ms. Total $\approx 10 + 5.56 + 0.033 = $ **15.6 ms**.

(c) $15.6 / 0.1 \approx$ **156 times faster**. Almost all of the HDD's time is mechanical: moving the arm (seek) and waiting for the platter to turn (latency). The SSD has no moving parts; its controller selects the flash page electronically. For large sequential files the gap is much smaller, because the mechanical delay is paid once and then the transfer rate dominates.
:::

::: example d2 | Choosing a backup medium
A small design company must back up 1.2 TB of project files every week and keep each weekly backup for a year. Compare Blu-ray discs (25 GB, £1 each), external HDDs (4 TB, £80 each) and tape (18 TB cartridges, £90 each, plus a tape drive costing about £3000) for this task, and recommend one.
--- solution
**Blu-ray**: $\lceil 1200 / 25 \rceil = 48$ discs a week, £48 a week, $52 \times 48 = 2496$ discs and £2496 a year. Writing 48 discs a week by hand is slow and error-prone. Rejected.

**External HDDs**: each 4 TB drive holds three weekly backups ($3 \times 1.2 = 3.6$ TB), so 52 weeks need $\lceil 52 / 3 \rceil = 18$ drives, £1440. Backups are fast, random access makes restoring one file quick, and drives can be taken off-site. Drawback: moving parts, so a dropped drive may lose that backup.

**Tape**: one 18 TB cartridge holds 15 weeks ($15 \times 1.2 = 18$ TB), so 4 cartridges a year (£360), but the drive costs about £3000, total about £3360 in the first year. Tape is cheapest per GB and has the longest shelf life, which pays off at much larger volumes.

**Recommendation**: external **HDDs**, rotated off-site, because at this volume they are the cheapest overall, fast to write and restore, and need no special equipment. If the company's data grew to tens of terabytes a week, tape would become the better choice, because its low cost per cartridge would soon repay the drive.
:::

::: example d3 | Will the SSD wear out?
A video editor's SSD is rated at 1200 TBW. She writes 400 GB of footage and render files to it on each of 250 working days a year. The drive's write amplification is 1.5. (a) How many years before the rating is reached? (b) The same drive in a home laptop sees 20 GB a day, every day of the year, with the same write amplification. How long then? (c) Explain what the drive does to make the rating achievable, and what she should do about it.
--- solution
(a) Actual flash writes per year: $400 \times 250 \times 1.5 = 150\,000$ GB $= 150$ TB. Years $= 1200 / 150 = $ **8 years**.

(b) $20 \times 365 \times 1.5 = 10\,950$ GB $\approx 10.95$ TB a year, so $1200 / 10.95 \approx$ **110 years**: wear is irrelevant for the laptop.

(c) The controller uses **wear levelling**, spreading writes over all blocks so that no block reaches its P/E limit early, and writes updates to fresh pages rather than erasing in place, which limits write amplification. Eight years is longer than most editing computers are kept, but heavy writing is the main risk, so she should monitor the drive's health reports and, as always, keep **backups** on separate storage, because any device can fail without warning.
:::

::: example d3 | A full scenario answer
A mountain rescue team wants a rugged handheld device for use on the hillside. Rescuers must record a casualty's details while wearing thick gloves, take photographs of injuries, show a map, and store several days of records until they return to base, possibly in rain and freezing temperatures. Recommend input, output and storage devices and justify them.
--- solution
**Requirements.** Outdoors in rain and cold; gloved users; photographs; maps; several days of data; must survive drops; battery powered; possibly no network.

**Input.** A **resistive touchscreen** (or a capacitive screen designed for gloves), because rescuers wear thick gloves and a standard capacitive screen responds only to a bare, conductive finger; a resistive screen responds to pressure from anything. Large **physical buttons** as a backup, as they work when the screen is wet. A **CMOS camera**, low power, so the battery lasts, to photograph injuries for the hospital. **GPS** receiver to record the casualty's location automatically, avoiding errors in typing grid references. A **microphone** for voice notes when writing is impractical.

**Output.** A **bright, high-contrast display** readable in daylight (an OLED or transflective LCD); e-ink would save power but refreshes too slowly for maps. A **speaker** or **vibration** for alerts that can be noticed when the device is in a pocket.

**Storage.** **Flash** (built-in storage plus an SD card): no moving parts, so it survives being dropped on rock and the vibration of a helicopter; it works across a wide temperature range; it is small, light and low-power. Several days of records and photographs need only a few GB, well within a cheap card's capacity, and the card can be removed at base if the device breaks. An **HDD** would be unsuitable: its moving parts are vulnerable to shocks, it uses more power, and it is heavier.

**Drawback acknowledged.** Flash costs more per GB than an HDD, but the quantity of data is small, so the extra cost is trivial compared with the benefit of robustness.
:::

::: stretch | What a check digit can and cannot catch
An EAN-13 barcode has digits $d_1, d_2, \ldots, d_{13}$, and is valid when $S = d_1 + 3d_2 + d_3 + 3d_4 + \cdots + 3d_{12} + d_{13}$ is a multiple of 10. (a) Prove that the check detects **every** error in which a single digit is misread. (b) Two **adjacent** digits $a$ and $b$, with $a \ne b$, are swapped. Show that the error goes undetected if and only if $|a - b| = 5$. (c) What fraction of ordered pairs $(a, b)$ with $a \ne b$ give an undetected adjacent swap? (d) Explain why weights 1 and 2 would be a worse choice for (a).
--- solution
(a) Suppose digit $d_i$, with weight $w \in \{1, 3\}$, is misread as $d_i'$. Then $S$ changes by $w(d_i' - d_i)$, where $1 \le |d_i' - d_i| \le 9$. The error goes undetected only if this change is a multiple of 10. If $w = 1$, the change is between 1 and 9 in size, never a multiple of 10. If $w = 3$, then $10 \mid 3(d_i' - d_i)$ would need $10 \mid (d_i' - d_i)$, because 3 and 10 share no common factor; that is impossible for a nonzero difference of size at most 9. So **every** single-digit error changes $S$ by a non-multiple of 10 and is detected. (A program trying all 117 single-digit errors on 5901234123457 confirms that none passes.)

(b) Adjacent positions have weights 1 and 3 in some order. Before the swap they contribute $a + 3b$ (or $3a + b$); after, $b + 3a$ (or $3b + a$). Either way the change is $\pm 2(a - b)$. It is undetected if and only if $10 \mid 2(a - b)$, that is $5 \mid (a - b)$. With $a \ne b$ and both digits between 0 and 9, this means $|a - b| = 5$.

(c) The ordered pairs with $|a - b| = 5$ are $(0,5), (1,6), (2,7), (3,8), (4,9)$ and their reverses: 10 pairs out of the $10 \times 9 = 90$ ordered pairs with $a \ne b$. So $10/90 =$ **$1/9$** of adjacent swaps go undetected; the other $8/9$ are caught.

(d) With weights 1 and 2, a misread digit in a weight-2 position changes $S$ by $2(d_i' - d_i)$, which is a multiple of 10 whenever $|d_i' - d_i| = 5$. For example, a 0 misread as a 5 would pass. Weight 3 works for every single error because 3 is **coprime** to 10; any weight sharing a factor with 10 (2, 4, 5, 6, 8) fails. Choosing the modulus and weights to be coprime is the same idea used in ISBN-10, which uses modulus 11 (a prime) and so also catches every adjacent swap.
:::

# Common mistakes
- Calling RAM "storage" in a question about secondary storage, or forgetting that secondary storage must be non-volatile.
- Saying an SSD is "faster" without saying faster at what and why: its **access time** is far shorter because it has no moving parts.
- Saying flash "wears out quickly". It has a **limited** number of write cycles, but wear levelling makes this irrelevant for most users; say "limited write/erase cycles, managed by wear levelling".
- Describing a hard disk as storing data "on a magnetic disk" with no detail. Name the platters, read/write heads, actuator arm, tracks and sectors, and say that the direction of magnetisation represents the bits.
- Mixing up CCD and CMOS, or saying a barcode stores the price. A barcode stores only a number; the price is looked up in a database.
- Saying optical discs store data "with a laser". The data is in pits and lands (or dye marks); the laser reads them by reflection.
- Forgetting that a capacitive touchscreen needs a conductive finger, so it fails with ordinary gloves.
- Recommending devices without linking a property to the scenario. "Cheap and reliable" earns nothing unless it says why that matters here.
- In calculations, mixing bits and bytes, or MB and GB, without converting. State the units at each step.

# Exam technique
- Learn the comparison criteria list and use it as a checklist in every storage question: capacity, speed (access time and transfer rate), cost per GB, portability, durability, reliability, power.
- Write **linked reasons**: property, then consequence, then relevance. "An SSD has no moving parts, **so** it is not damaged by being dropped, **which matters because** the laptop is carried between sites every day."
- In "compare" questions, write comparative sentences ("faster than", "cheaper per GB than"), one criterion per sentence.
- In "describe how it works" questions, give the mechanism in order, using the technical nouns.
- In extended scenarios, organise your answer under headings (input, output, storage), cover each requirement in the scenario, and finish each section with a justified recommendation. Mention a drawback and why it does not outweigh the benefit.
- In calculations, show the formula, the substituted values with units, and the answer with units. Round only at the end.

# Board notes
- OCR H446 Component 01, section 1.1.3 Input, output and storage: (a) how different input, output and storage devices can be applied to the solution of different problems; (b) the uses of magnetic, flash and optical storage devices. Parts (c) RAM and ROM and (d) virtual storage are the next lesson. Both are AS content and appear on the AS paper H046 as well as the A-level.
- The standard key terms for 1.1.3 include barcode reader, CCD, CMOS, input device, output device, storage device, flash storage, magnetic storage, optical storage, volatile and non-volatile, primary and secondary storage.
- AQA 7517 section 4.7.4 (external hardware devices) covers a similar range in more mechanistic detail, naming barcode readers, digital cameras, laser printers and RFID explicitly, and the principles of operation of hard disks, optical discs and SSDs. OCR places more weight on **applying** devices to scenarios.
- Device figures such as capacities and prices change quickly. OCR will give any figures needed in a calculation; what you must know is the ranking and the reasons for it.

# Connections
- *RAM, ROM and virtual storage*: the primary storage side of 1.1.3, and how secondary storage is used to extend RAM.
- *Processor performance factors*: the memory hierarchy, from registers and cache down to secondary storage, each level larger, slower and cheaper per byte.
- Operating systems and utilities (OCR 1.2.1): device drivers, defragmentation for HDDs, backup utilities, and the BIOS loading the operating system from secondary storage.
- Data representation (OCR 1.4.1): sampling rate and bit depth for sound, resolution and colour depth for images, which set how much storage a file needs.
- Compression (OCR 1.3.1): why cameras and phones compress the images and sound their sensors capture.
- Legal, moral and ethical issues (OCR 1.5): biometric data, RFID tracking and CCTV raise privacy questions.
- Number theory and modular arithmetic: check digits are a first error-detecting code; parity and checksums (OCR 1.3.4) and the error-correcting codes in every SSD and optical disc develop the same idea.

# Summary
- Input devices capture data and convert it to digital form; output devices convert digital data into a useful form; storage devices keep data for later. Secondary storage is non-volatile.
- Barcode readers read bar widths by reflection and verify a check digit; CCD and CMOS sensors convert light to charge, with CMOS cheaper, lower-power and dominant; resistive touchscreens respond to pressure, capacitive to a conductive finger; RFID needs no line of sight; ADCs digitise analogue signals from microphones and sensors.
- LCDs need a backlight, OLEDs emit their own light, e-ink uses power only when the image changes; laser printers use static charge and toner, inkjets spray droplets, 3D printers build in layers; actuators produce movement in control systems.
- Magnetic: HDDs store bits as magnetised regions on spinning platters in tracks and sectors; access time = seek + rotational latency (half a revolution, 30,000/R ms) + transfer; cheap per GB, large, but moving parts make them fragile and slow at random access. Tape is sequential, cheapest per GB and used for archives.
- Flash: charge trapped in floating-gate cells; written in pages, erased in blocks; limited P/E cycles managed by wear levelling; fast random access, robust, low power, but dearer per GB.
- Optical: pits and lands on a spiral track read by laser reflection; shorter wavelength means higher capacity (CD 700 MB, DVD 4.7 GB, Blu-ray 25 GB per layer); cheap to distribute, but low capacity and easily scratched.
- Choose devices by identifying the scenario's requirements, selecting the criteria that matter, recommending specific devices and giving linked reasons.

# Sources
- OCR, A-level Computer Science specification H446 (and AS H046), Component 01 section 1.1.3 (a) and (b), with the standard key terms for 1.1.3 (as collected in the withcode.uk OCR A-level keyword lists).
- Craig 'n' Dave, OCR A-level (H446) SLR3 videos for 1.1.3 (input, output and storage devices; magnetic, flash and optical storage), and the free H446 cheat sheets.
- Isaac Computer Science (now Ada Computer Science), topic pages on secondary storage and on input and output devices.
- R. and A. Arpaci-Dusseau, *Operating Systems: Three Easy Pieces*, chapter 37 (Hard disk drives: seek, rotation and transfer) and chapter 44 (Flash-based SSDs: pages, blocks, the flash translation layer, garbage collection and wear levelling).
- GS1 General Specifications, the check digit calculation for GTIN-13 (EAN-13) barcodes.
- All calculations in this lesson (latencies, access times, transfer times, costs per GB, disc counts, endurance figures, check digits and the counts of undetected errors) were checked by running Python.

# Retrieval
Q: What is the difference between primary and secondary storage?
A: Primary storage (registers, cache, RAM, ROM) is accessed directly by the CPU; secondary storage is non-volatile, larger and slower, and its data must be loaded into RAM first.
Q: Name the three families of secondary storage and the physical principle of each.
A: Magnetic (direction of magnetisation), flash (trapped electric charge), optical (pits and lands read by laser reflection).
Q: What are the three parts of a hard disk's access time?
A: Seek time, rotational latency (on average half a revolution) and transfer time.
Q: What is the average rotational latency of a 7200 rpm disk?
A: 30,000/7200 ≈ 4.17 ms.
Q: Why does flash wear out, and what reduces the problem?
A: Each erase stresses the cell's insulation, allowing only a limited number of program/erase cycles; wear levelling spreads writes evenly across blocks.
Q: Why does a Blu-ray disc hold more than a DVD?
A: Its blue-violet laser has a shorter wavelength (405 nm), giving a smaller spot, so pits and track spacing can be smaller.
Q: How does a capacitive touchscreen detect a touch?
A: A conductive finger changes the electric field (capacitance) at the point of contact; it supports multi-touch but not ordinary gloves.
Q: Give one advantage of CMOS over CCD image sensors.
A: Lower power consumption (also cheaper and faster readout).
Q: What does a barcode store?
A: Only a number (with a check digit); the product details and price are looked up in a database.
Q: What is magnetic tape used for, and why?
A: Archives and backups: very high capacity, lowest cost per GB, long shelf life; its sequential access does not matter for rarely read data.
Q: What does an ADC do?
A: Converts an analogue signal (for example from a microphone or sensor) into digital values by sampling it.
Q: What is an actuator?
A: An output device that produces movement or another physical effect, such as a motor or valve, in a control system.

# Questions
::: q mcq d1 id=ios-01 sec=1
Which phrase in specification point 1.1.3 (a) tells you how OCR mostly examines input, output and storage devices?
- [ ] "the history of"
- [x] "applied to the solution of different problems"
- [ ] "the internal circuits of"
- [ ] "the programming of"
- [ ] "the manufacture of"
--- explanation
Most questions give a scenario and ask you to choose and justify devices for it, so answers must link device properties to the scenario's needs.
:::

::: q mcq d1 id=ios-02 sec=2
Which statement about secondary storage is correct?
- [ ] It is volatile, so it loses data when switched off.
- [x] It is non-volatile and is not accessed directly by the processor; data must be loaded into RAM first.
- [ ] It includes registers and cache.
- [ ] It is always faster than RAM.
- [ ] It is always removable.
--- explanation
Secondary storage keeps data without power and is slower than primary storage. Registers and cache are primary. Many secondary devices (an internal SSD, for example) are not removable.
:::

::: q mcq d2 id=ios-03 sec=2 kind=detail
A storage device delivers large files at 200 MB/s but takes 12 ms before the first byte of each requested item arrives. Which two terms describe these figures?
- [ ] Capacity and cost per GB
- [x] Transfer rate (200 MB/s) and access time (12 ms)
- [ ] Access time (200 MB/s) and transfer rate (12 ms)
- [ ] Durability and reliability
- [ ] Bandwidth and capacity
--- explanation
200 MB/s is the transfer rate; 12 ms is the access time (latency). The third option swaps them: an access time is measured in seconds, not bytes per second.
:::

::: q mcq d2 id=ios-04 sec=3
Which input technology should a library use so that a stack of books can be issued at once without each being scanned individually?
- [ ] A laser barcode scanner
- [ ] Optical mark recognition
- [x] RFID tags with a reader
- [ ] A CCD flatbed scanner
- [ ] A biometric fingerprint reader
--- explanation
RFID needs no line of sight and many tags can be read together, even through covers. Barcodes must each be scanned in view of the reader. OMR reads marks on forms.
:::

::: q numeric d2 id=ios-05 sec=3 answer=7 tol=0
The first 12 digits of an EAN-13 barcode are 5 9 0 1 2 3 4 1 2 3 4 5. Using weights 1, 3, 1, 3, ... from the left, what is the check digit?
--- explanation
Weighted sum $= 5 + 27 + 0 + 3 + 2 + 9 + 4 + 3 + 2 + 9 + 4 + 15 = 83$. The check digit brings this to the next multiple of 10: $90 - 83 =$ **7**.
:::

::: q mcq d2 id=ios-06 sec=3 kind=detail
Why do almost all phone cameras use CMOS rather than CCD sensors?
- [ ] CMOS sensors have no pixels.
- [x] CMOS sensors use less power, are cheaper to make and read out faster.
- [ ] CCD sensors cannot record colour.
- [ ] CCD sensors are volatile.
- [ ] CMOS sensors do not need light.
--- explanation
Each CMOS photosite has its own amplifier and is read directly, using the same manufacturing process as other chips. CCDs shift charge along rows to one converter, giving low noise but using more power. Both record colour using filters.
:::

::: q mcq d2 id=ios-07 sec=3 kind=detail
A factory worker wears thick protective gloves. Which touchscreen technology will respond to their touch?
- [ ] Capacitive, because it detects heat
- [x] Resistive, because it detects pressure bringing two layers into contact
- [ ] Capacitive, because it detects pressure
- [ ] Neither, because all touchscreens need a bare finger
- [ ] OLED, because it emits its own light
--- explanation
A resistive screen responds to pressure from any object. A capacitive screen needs a conductive object such as a bare finger to change its electric field. OLED is a display technology, not a touch technology.
:::

::: q numeric d2 id=ios-08 sec=3 answer=31.752 tol=0.01
A microphone's signal is sampled at 44,100 Hz with 16 bits per sample in stereo (2 channels). How many megabytes (1 MB = 1,000,000 bytes) does 3 minutes of uncompressed audio occupy?
--- explanation
$44{,}100 \times 16 \times 2 = 1{,}411{,}200$ bits/s $= 176{,}400$ bytes/s. Over 180 s: $31{,}752{,}000$ bytes $=$ **31.752 MB**.
:::

::: q mcq d2 id=ios-09 sec=4
A company wants electronic shelf labels that show prices, can be changed remotely and run for years on a small battery. Which display technology suits best?
- [ ] LCD with LED backlight
- [ ] OLED
- [x] E-ink
- [ ] A projector
- [ ] A CRT
--- explanation
E-ink uses power only when the image changes, so a label that changes occasionally runs for years. LCD needs a constantly powered backlight; OLED pixels use power whenever lit.
:::

::: q mcq d2 id=ios-10 sec=4 kind=detail
In a laser printer, what makes the toner stick to the right places on the drum?
- [ ] Heat from the laser melting the toner
- [x] A pattern of electrostatic charge on the drum, drawn by the laser
- [ ] Magnetism from the paper
- [ ] Liquid ink sprayed by nozzles
- [ ] Suction through tiny holes in the drum
--- explanation
The laser alters the drum's static charge to draw the page; charged toner powder is attracted to the pattern, transferred to the paper and then fused by heated rollers. Nozzles spraying ink describe an inkjet.
:::

::: q mcq d2 id=ios-11 sec=5 kind=detail
On a hard disk platter, what are tracks and sectors?
- [ ] Tracks are the platters; sectors are the heads.
- [x] Tracks are concentric rings of data; each track is divided into sectors, the smallest units the drive reads or writes.
- [ ] Tracks run in a single spiral from the centre outwards; sectors are pits.
- [ ] Sectors are the same track on every platter.
- [ ] Tracks are the gaps between files.
--- explanation
The single spiral describes an optical disc. The same track on every platter is a cylinder.
:::

::: q numeric d1 id=ios-12 sec=5 kind=detail answer=2 tol=0.001
What is the average rotational latency, in milliseconds, of a hard disk spinning at 15,000 rpm?
--- explanation
One revolution takes $60/15{,}000 = 0.004$ s $= 4$ ms. On average the head waits half a revolution: **2 ms**, which is $30{,}000/15{,}000$.
:::

::: q numeric d3 id=ios-13 sec=5 answer=15.6 tol=0.05
A hard disk spins at 5400 rpm, has an average seek time of 10 ms and transfers data at 120 MB/s (1 MB = 1000 KB). Estimate the average time, in milliseconds, to read one randomly placed 4 KB block, to 1 decimal place.
--- explanation
Latency $= 30{,}000/5400 = 5.556$ ms. Transfer $= 4/120{,}000$ s $= 0.033$ ms. Total $= 10 + 5.556 + 0.033 = 15.589 \approx$ **15.6 ms**.
:::

::: q mcq d2 id=ios-14 sec=5
Why is magnetic tape still used by large organisations?
- [ ] It has the fastest random access of any medium.
- [x] It has a very low cost per GB, a high capacity and a long shelf life, which suits archives that are rarely read.
- [ ] It has no moving parts.
- [ ] It is volatile, so data is secure.
- [ ] It is the only medium that can store video.
--- explanation
Tape's sequential access makes it slow to find data, but for archives and backups that is acceptable. Tape drives have moving parts, and tape is non-volatile.
:::

::: q mcq d2 id=ios-15 sec=6
Why can a page of flash memory not simply be overwritten in place?
- [ ] Flash is read-only.
- [x] Flash must be erased before it is rewritten, and erasing works only on whole blocks of many pages.
- [ ] The read/write head cannot move back.
- [ ] Overwriting would need a laser.
- [ ] Pages are volatile.
--- explanation
NAND flash is written in pages but erased in blocks, so the controller writes the new data to a free page elsewhere and erases the old block later during garbage collection.
:::

::: q mcq d2 id=ios-16 sec=6 kind=detail
What is wear levelling?
- [ ] Defragmenting a hard disk so files are stored contiguously
- [x] A technique by which a flash controller spreads writes and erases evenly across all blocks so no block wears out early
- [ ] Slowing a disk's spin to reduce wear on the heads
- [ ] Encrypting data before it is written
- [ ] Compressing files to reduce the number of writes
--- explanation
Each flash block survives a limited number of program/erase cycles. Wear levelling makes all blocks age together. Defragmentation is for hard disks, and is unnecessary and slightly harmful for SSDs.
:::

::: q numeric d2 id=ios-17 sec=6 answer=8 tol=0.001
An SSD is rated at 1200 TBW. Its owner writes 400 GB on each of 250 days a year, and the write amplification is 1.5. After how many years is the rating reached?
--- explanation
$400 \times 250 \times 1.5 = 150{,}000$ GB $= 150$ TB a year. $1200 / 150 =$ **8** years.
:::

::: q mcq d2 id=ios-18 sec=7 kind=detail
On an optical disc, what is typically read as a binary 1?
- [ ] A pit
- [ ] A land
- [x] A transition between a pit and a land, where the reflection changes
- [ ] A scratch
- [ ] A magnetised region
--- explanation
In the usual encoding, a change in reflection (the edge of a pit) represents 1 and no change represents 0. Neither a pit nor a land on its own is a 1.
:::

::: q mcq d2 id=ios-19 sec=7
Why can a Blu-ray disc store far more than a CD of the same size?
- [ ] It spins faster.
- [ ] It is made of a magnetic material.
- [x] Its laser has a shorter wavelength, so it focuses to a smaller spot and the pits and tracks can be smaller and closer together.
- [ ] It uses flash memory inside the disc.
- [ ] It stores data on both the pits and the edges.
--- explanation
CD uses about 780 nm infrared light; Blu-ray uses 405 nm blue-violet light. A smaller spot allows a higher density of pits.
:::

::: q numeric d1 id=ios-20 sec=8 answer=40 tol=0
How many 25 GB single-layer Blu-ray discs are needed to back up 1 TB (1000 GB)?
--- explanation
$1000 / 25 =$ **40** discs exactly.
:::

::: q numeric d2 id=ios-21 sec=8 kind=detail answer=571 tol=1
To the nearest second, how long does it take to copy a 20 GB (20,000 MB) file over a connection that achieves 35 MB/s?
--- explanation
$20{,}000 / 35 = 571.4$, so about **571 s**, nearly 10 minutes. The connection, not the drive, is the bottleneck.
:::

::: q mcq d2 id=ios-22 sec=9
A courier company equips its drivers with handheld devices that are dropped often and used in vans. Which storage is most suitable, and why?
- [ ] An HDD, because it is cheapest per GB
- [x] Flash storage, because it has no moving parts, so it is robust against drops and vibration, and it is small and low-power
- [ ] Optical discs, because they cannot be changed
- [ ] Magnetic tape, because it has a long shelf life
- [ ] RAM, because it is fastest
--- explanation
Durability and portability are the deciding criteria here, and the quantity of data is small, so flash's higher cost per GB does not matter. RAM is volatile, so it is not storage in this sense.
:::

::: q mcq d1 id=ios-23 sec=10
Which answer to "Explain why an SSD is suitable for a student's laptop" (2 marks) would earn both marks?
- [ ] It is fast and good.
- [ ] SSDs are the newest technology.
- [x] It has no moving parts, so it will not be damaged if the laptop is knocked while being carried to lessons.
- [ ] It holds a lot of data and is cheap per GB.
- [ ] It is volatile, so it saves battery.
--- explanation
The credited answer gives a property and links it to the scenario. "Cheap per GB" is wrong for SSDs compared with HDDs, and SSDs are not volatile.
:::

::: q written d2 id=ios-24 sec=5 marks=4
Describe how data is stored on and read from a hard disk drive.
--- markscheme
- B1 Data is stored on platters coated with a magnetic material, which spin at high speed.
- B1 Bits are represented by the direction of magnetisation of tiny regions of the surface.
- B1 A read/write head on an actuator arm moves across the platter to the required track; the platter rotates the required sector under it.
- B1 To write, the head magnetises regions; to read, it detects the changes in magnetisation as they pass.
--- model
A hard disk contains one or more rigid platters coated with a magnetic material, spinning at a constant speed such as 7200 rpm. The surface is divided into concentric tracks, each split into sectors. Each bit is stored as a tiny region magnetised in one of two directions. A read/write head mounted on an actuator arm moves across the platter to the correct track, then waits for the required sector to rotate underneath it. When writing, the head's electromagnet sets the direction of magnetisation of each region; when reading, it senses the changes in direction as the regions pass beneath it, and these are converted back into binary.
:::

::: q written d3 id=ios-25 sec=8 marks=6
A photographer stores her work on an external HDD and is considering replacing it with an external SSD. Compare the two technologies under at least three criteria, and recommend which she should buy.
--- markscheme
- B1 Speed: the SSD has a much shorter access time (no moving parts to position) and usually a higher transfer rate, so browsing and copying many photos is faster.
- B1 Durability: the SSD has no moving parts, so it is far less likely to be damaged if dropped or knocked while being carried; an HDD can suffer a head crash.
- B1 Cost: the HDD is cheaper per GB, so she can buy more capacity for the same money.
- B1 Capacity: HDDs are available in larger capacities, useful for very large photo libraries.
- B1 Other valid comparative point: SSD is lighter, smaller, silent, lower power (useful if powered from a laptop); SSD has limited write cycles but wear levelling makes this unimportant for her use.
- B1 Justified recommendation linked to her needs (for example SSD if she travels with it; HDD if it stays at home and capacity per pound matters; or SSD for current work and HDD for backup).
--- model
An external SSD would have a far shorter access time than her HDD, because an HDD must move its head and wait for the platter to rotate, whereas the SSD selects flash pages electronically; opening and copying thousands of photos would be much quicker. The SSD has no moving parts, so it is much more robust if she drops it or carries it on shoots, whereas a dropped HDD can suffer a head crash and lose data. However, the HDD is cheaper per gigabyte and is available in larger capacities, so for the same budget it stores far more photos. The SSD's limited number of write cycles is not a concern, because wear levelling spreads writes evenly and she writes far less than its rated endurance. Since she carries her work between shoots, I recommend the SSD for her working files, and keeping the existing HDD at home as a cheap, large backup.
--- explanation
Comparative sentences and a recommendation tied to her situation are what earn the marks; listing features of each device separately earns fewer.
:::

::: q written d3 id=ios-26 sec=9 marks=9
A new hospital wants a system for patients' bedside care. Nurses must identify patients and medicines reliably, record observations at the bedside, and display results for doctors on the ward. Records must be kept for many years, backed up securely, and some must be provably unaltered for legal reasons. Discuss suitable input, output and storage devices for this system.
--- markscheme
Levels-marked. Indicative content:
- Input: barcode (or RFID) wristbands and barcodes on medicine packs scanned with a handheld reader, reducing identification errors (check digit, no typing); capacitive touchscreen tablets sealed behind glass, easy to disinfect, for recording observations; sensors (heart rate, temperature, blood oxygen) logging automatically to avoid transcription errors; possibly biometric login for staff, with privacy considerations.
- Output: large LCD or OLED displays on the ward for results and alerts; tablet screens; speakers or haptic alerts for alarms; printers (laser for volume) for discharge letters; actuators such as infusion pumps controlled by the system (with safeguards).
- Storage: SSDs in servers for fast access to current records by many users; HDD arrays for large volumes of older records and scans at low cost per GB; magnetic tape for long-term backups and archives, kept off-site, low cost and long shelf life; WORM optical discs (or write-once storage) for records that must be provably unaltered; flash storage in handheld devices for robustness.
- Evaluation: links each device to a requirement (hygiene, reliability, speed, long retention, legal integrity, cost); acknowledges drawbacks (barcodes need line of sight, RFID cost, tape slow to restore, SSD cost per GB) and justifies choices.
- Level 3 (7 to 9 marks): a range of well-chosen devices across input, output and storage, accurate technical detail, consistently linked to the scenario, with reasoned judgements. Level 2 (4 to 6): several suitable devices with some justification. Level 1 (1 to 3): a few devices named with little justification.
--- model
**Input.** Each patient should wear a wristband with a barcode, and each medicine pack should carry a barcode, read by a handheld imager. Scanning both before giving a medicine identifies patient and drug without typing, and the check digit rejects misreads, reducing dangerous errors. RFID wristbands would avoid the need for line of sight, so a sleeping patient need not be disturbed, but cost more. Observations should be entered on tablets with capacitive touchscreens: the screen is sealed behind glass, so it can be disinfected between patients, which matters for infection control. Where possible, bedside sensors (heart rate, blood oxygen, temperature) should send readings automatically, which removes transcription errors and allows continuous monitoring.

**Output.** Large LCD screens on the ward can show results and alerts to doctors; tablets show each patient's record at the bedside; speakers and vibration provide alarms that staff notice even when busy. A laser printer is suitable for printed discharge letters, because it is fast and cheap per page for text.

**Storage.** Current records should be held on SSDs in the hospital's servers, because their short access time lets many staff search and update records at once. Older records and large scans can move to HDD storage, which is much cheaper per GB. Backups should go to magnetic tape taken off-site: tape has the lowest cost per GB and a long shelf life, and an offline cartridge cannot be encrypted by ransomware; its slow sequential access is acceptable because backups are rarely restored. Records that must be provably unaltered should be written to write-once media such as recordable optical discs, which cannot be changed after writing, although their low capacity means they are suited to selected records only. The handheld scanners and tablets should use flash storage, which has no moving parts and survives being dropped.

Overall, the system combines fast flash storage for current work with cheaper magnetic storage for volume and backup, and barcode identification with touchscreens chosen for hygiene, so each requirement in the brief is met by a device whose properties suit it.
:::
