---
id: ocs.1-2-software-and-software-develo.applications-utilities-open-and-closed-source
title: Applications, utilities, open and closed source
version: 1
updated: 2026-12-28
minutes: 100
---
# Objectives
- Explain the nature of application software and distinguish it from systems software, using precise categories: general purpose and special purpose, off-the-shelf and bespoke.
- Justify a suitable application for a specific purpose, linking features of the software to the requirements of the scenario.
- Compare the costs of off-the-shelf and bespoke software, including a break-even calculation.
- Describe the purpose of common utilities: compression, encryption, disk defragmentation, backup, anti-malware, firewalls, automatic updating and disk clean-up.
- Explain how key utilities work: run-length encoding, why no lossless compressor can shrink every file, why defragmentation helps hard disks but not SSDs, and full, incremental and differential backups.
- Define open source and closed source software, explain licences (copyleft and permissive), and distinguish open source from freeware.
- Evaluate open source and closed source software for a given user or developer, reaching a justified recommendation.

# Prerequisites
- The difference between hardware and software, and the role of an operating system.
- Secondary storage: hard disk drives (HDDs) and solid state drives (SSDs), from the lesson on input, output and storage devices.
- Basic Python: strings, lists, loops and dictionaries.
- Helpful but not essential: the lesson on BIOS, device drivers and virtual machines, which introduces systems software.

# Why applications, utilities and licences matter
Every organisation that uses computers makes the same three decisions again and again. **Which program will do this job?** A charity choosing between a spreadsheet and a database to track its donors; a hospital choosing a patient records system; a student choosing a tool to write a dissertation. **How will we keep the computers healthy?** Backing up, protecting against malware, keeping storage fast and tidy. **On what terms will we use and share software?** Paying for a licence, using free open source tools, or building something of our own and deciding whether to publish its source code.

These are the three points of OCR H446 section 1.2.2 that this lesson covers: (a) **the nature of applications, justifying suitable applications for a specific purpose**; (b) **utilities**; (c) **open source vs closed source**. The rest of 1.2.2 (translators, the stages of compilation, linkers, loaders and libraries) has its own lessons. These points appear on both the AS (H046) and A-level papers, in Component 01.

Examiners like this material for scenario questions, because it tests judgement rather than recall. "Recommend software for this dental surgery and justify your choice" cannot be answered by learning a list. You have to read the scenario, pick out what the user needs, and match it to features. Marks go to students who **apply** their knowledge, and are lost by students who write generic lists. This lesson therefore teaches a method for each type of question, and every section ends with the kind of judgement the exam rewards.

There is also real computer science underneath. A compression utility rests on a beautiful counting argument that shows no lossless compressor can shrink every file. Defragmentation makes sense only once you know how a hard disk's read head moves. Backup schemes trade storage against restore time in a way you can calculate. And the open source movement is the reason the Linux kernel, Python, the Apache web server and most of the internet's infrastructure exist. Cambridge interviewers often ask candidates what they have built or used; knowing why open source software is licensed as it is will make you a better programmer and a better colleague.

Pause and predict: is a web browser application software or systems software? Is an antivirus program? Decide before reading the next section, and give a reason in each case.

# Application software and its nature
**Application software** is software that performs a task for the user, a task that would be worth doing even if the user knew nothing about computers: writing a letter, editing a photo, managing accounts, playing a game. It contrasts with **systems software**, which runs, manages and maintains the computer itself and provides a platform for applications: the operating system, firmware, device drivers, utilities and translators.

A good test: **would the task exist without the computer?** Writing a letter, calculating a budget and keeping records of customers would. Defragmenting a disk, scanning memory for malware and loading a device driver would not; they exist only to keep the computer working. So a browser is application software (it lets the user read and interact with the web), while an antivirus program is a **utility**, a kind of systems software.

## General purpose and special purpose
- **General purpose** (or **generic**) applications can be used for many different tasks. A word processor writes letters, essays, reports and posters. A spreadsheet handles budgets, marks, timetables and simple models. Other general-purpose applications: databases and database management systems (DBMS), presentation software, desktop publishing (DTP), graphics editors, web browsers and email clients.
- **Special purpose** (or **specific**) applications do one kind of task: payroll software, a school's management information system, a flight booking system, computer-aided design (CAD) for engineers, a satellite navigation program, a video game.

Many general-purpose applications are sold together as an **office suite** (for example word processor, spreadsheet, presentation and database), whose parts share a common interface and can exchange data easily.

## Off-the-shelf and bespoke
- **Off-the-shelf** software is written for a large market and bought (or downloaded, or subscribed to) ready-made. It is usually cheaper per user, available immediately, well tested by many users, and has plenty of documentation, training and online help. But it may contain features the user does not need and lack features they do need, and the organisation must adapt its way of working to the software.
- **Bespoke** (custom) software is written specially for one client to its exact requirements. It fits the organisation's needs precisely and may give a competitive advantage, but it is expensive, takes a long time to develop, may contain more bugs (fewer people have tested it), and depends on its developers for maintenance.

Between the two lies **customised off-the-shelf** software: a general package configured, extended with plug-ins or macros, or tailored by a supplier. Many large systems (finance, customer relationship management) are bought this way.

## Software as a service
Today many applications are not installed at all: they run in a browser and are rented by subscription (**software as a service**, SaaS). The data lives on the supplier's servers. This brings automatic updates, access from any device and collaboration, but needs a reliable internet connection, costs money every year, and raises questions about data protection and dependence on one supplier. These are exactly the trade-offs exam scenarios like to probe.

## Features that distinguish applications
When you compare two applications, think in terms of features a user would notice:

- **Data handling**: a spreadsheet holds a grid of values with formulas; a DBMS holds related tables, enforces data types and validation, and answers queries across thousands or millions of records, often for several users at once.
- **Output**: a word processor produces documents; DTP gives precise control of page layout; presentation software produces slides for an audience.
- **Collaboration**: real-time co-editing, comments, version history.
- **Compatibility**: file formats, operating systems and devices supported.
- **Security**: user accounts, access levels, encryption, audit trails.
- **Usability and support**: training, documentation, a help desk, an active user community.
- **Cost**: purchase, subscription, hardware needs, training and support.

Pause and predict: a sports club wants to store details of 600 members, record which of 40 teams each belongs to, and print mailing labels for members whose subscription is overdue. Spreadsheet or database? Note one feature that decides it.

# Justifying a suitable application
"Justify" means **give reasons that link the choice to the situation**. Examiners award marks only when a feature is connected to a need in the scenario. Compare these two answers about the sports club.

- Weak: "A database is good because it can store lots of data and it is easy to use."
- Strong: "A relational database suits the club because members and teams can be stored in separate linked tables, so a member's address is stored once even though they play in two teams; a query can select members whose subscription date has passed, and a report can print their labels automatically."

The second answer earns marks because every feature is tied to something the club needs.

## A method for justification questions
1. **Read the scenario and underline the needs**: the tasks, the volume of data, the users (how many, how skilled), the budget, the hardware, any legal or security requirement, any need for collaboration or mobile use.
2. **Choose the type of application** that meets the core need (database, spreadsheet, DTP, CAD and so on), and say whether off-the-shelf, customised or bespoke is appropriate.
3. **Make two or three linked points**, each in the form *feature → because → need in the scenario*.
4. **Acknowledge a limitation or alternative** if the question is worth several marks ("a spreadsheet would be cheaper and familiar, but would duplicate member data across sheets and could not easily be shared by the three volunteers at once").
5. **Conclude** with a clear recommendation.

## Matching applications to typical needs
| Need in the scenario | Suitable application | Linking feature |
|---|---|---|
| Calculations, what-if modelling, charts of a few hundred rows | Spreadsheet | Formulas recalculate automatically when values change; charts update |
| Many related records, searching, reports, several users | Database (DBMS) | Linked tables reduce redundancy; queries; validation; multi-user access |
| Letters to many people with personal details | Word processor with mail merge | Merges a template with a data source |
| Leaflets, newsletters, magazines | Desktop publishing | Precise layout of text frames and images |
| Technical drawings of products or buildings | CAD | Accurate scaled drawings, 3D models, measurements |
| Talks to an audience | Presentation software | Slides, speaker notes, transitions |
| Editing photographs | Raster graphics editor | Layers, filters, colour adjustment |
| Logos that must scale to any size | Vector graphics editor | Shapes stored as geometry, not pixels, so no loss when enlarged |

Notice that the right answer often depends on scale. A spreadsheet is excellent for a teacher's mark book of 30 students, and a poor choice for a hospital's records of 300,000 patients accessed by 500 staff.

# Off-the-shelf or bespoke: counting the cost
Cost is rarely just the price on the box. Organisations compare the **total cost of ownership** over several years: purchase or subscription, development, installation, training, support and maintenance, and hardware.

## A worked model
A company with $n$ users is choosing between:

- an **off-the-shelf** subscription at £12 per user per month; and
- **bespoke** software costing £60,000 to develop, plus £10,000 a year to maintain.

Over 5 years, the subscription costs $12 \times 12 \times 5 = £720$ per user, so $720n$ in total. The bespoke system costs $60{,}000 + 5 \times 10{,}000 = £110{,}000$ whatever the number of users. They cost the same when

$$720 n = 110{,}000 \quad\Rightarrow\quad n = \frac{110{,}000}{720} = 152.7\ldots$$

So for 152 or fewer users the subscription is cheaper over five years, and from 153 users the bespoke system is cheaper. If the subscription rises to £20 per user per month, the five-year cost is $20 \times 60 = £1{,}200$ per user, and break-even falls to $110{,}000/1{,}200 = 91.6\ldots$, so from 92 users bespoke is cheaper.

The model is deliberately simple. It ignores the time taken to develop the bespoke system (perhaps a year without it), the risk that the project overruns its budget (common for bespoke projects), the value of features that fit exactly, and the possibility of the supplier raising prices or going out of business. A full answer weighs these too.

::: viz plot x=0:400 y=0:300 | Five-year cost in thousands of pounds for x users. The rising line is an off-the-shelf subscription at p pounds per user per month; the flat line is a bespoke system at £60,000 plus £10,000 a year. With p = 12, find the crossing near 153 users. Drag p to 20 and watch the break-even point move left to about 92 users. Notice that the bespoke cost does not depend on the number of users at all, which is why large organisations are more likely to commission bespoke software.
y = 0.06*p*x
y = 110
param p = 12 [2, 40]
:::

## When each is the right choice
- **Off-the-shelf** suits common tasks done in the same way by many organisations (word processing, email, standard accounts), small budgets, small numbers of users and a need to start quickly.
- **Bespoke** suits unusual processes, very large numbers of users, a need to integrate tightly with existing systems, or a business advantage from doing something competitors cannot.
- **Customised off-the-shelf** is often the sensible middle: most of the benefit of a tested package, with configuration for the organisation's particular needs.

Pause and predict: an airline needs a system to schedule 4,000 crew members across 600 daily flights, respecting legal limits on working hours that differ by country. Off-the-shelf, bespoke or customised? Give one reason.

(A reasonable answer: bespoke or heavily customised, because the rules are complex and specific to the airline, the number of users is very large, and efficient scheduling saves a great deal of money. Specialist crew-scheduling packages do exist, so customised off-the-shelf is also defensible if justified.)

# Utility software
A **utility** is a piece of systems software designed to help **maintain, analyse, configure or optimise** a computer, usually by doing one specific job. Utilities are not needed to run the computer in the moment (the operating system does that), but without them the computer would gradually become slower, less secure and more vulnerable to data loss.

Some utilities come with the operating system (a disk defragmenter, a backup tool, a firewall, a basic anti-malware scanner); others are installed separately from third parties.

## The utilities OCR expects you to know
| Utility | Purpose |
|---|---|
| **Compression** | Reduces the size of files, to save storage space and to transmit them faster over a network. |
| **Encryption** | Scrambles data with a key so that it cannot be understood by anyone without the key, protecting stored files or whole disks. |
| **Disk defragmentation** | Rearranges the blocks of files on a hard disk so that each file is stored contiguously, reducing read time. |
| **Backup** | Copies data to another storage medium or location, so it can be restored after loss, corruption, theft or ransomware. |
| **Anti-malware (antivirus)** | Detects, quarantines and removes viruses, worms, Trojans, spyware and other malicious software. |
| **Firewall** | Monitors network traffic in and out, blocking connections that break a set of rules. |
| **Automatic updating** | Downloads and installs updates to the operating system and applications, fixing bugs and security holes. |
| **Disk clean-up** | Finds and deletes temporary files, caches and unwanted downloads to free space. |
| **File management** | Lets users copy, move, rename, delete and organise files and folders. |
| **System monitoring** | Shows use of the processor, memory, disk and network; helps diagnose problems. |

You will be asked for the purpose of a named utility, for how it works, or to recommend utilities for a scenario. The next three sections explain the ones with real computer science inside them.

# How compression and encryption utilities work
## Lossless and lossy compression
A **lossless** compression algorithm lets the original data be reconstructed **exactly**. It is essential for text, program files, spreadsheets and anything where a single changed bit matters. ZIP files use lossless compression.

A **lossy** algorithm discards information the user is unlikely to notice, giving much smaller files, but the original cannot be recovered exactly. JPEG images, MP3 and AAC audio and most video use lossy compression. A compression *utility* that archives files must be lossless; lossy compression is used by applications that produce media.

## Run-length encoding
The simplest lossless method is **run-length encoding (RLE)**: replace each run of identical values with a count and the value. A row of a black-and-white image

`WWWWWWWWWWBBBWWWWWWWWWWWWBWWWW`

becomes the pairs (10, W) (3, B) (12, W) (1, B) (4, W).

```python
def rle_encode(text):
    if text == "":
        return []
    runs = []
    current, count = text[0], 1
    for ch in text[1:]:
        if ch == current:
            count += 1
        else:
            runs.append((count, current))
            current, count = ch, 1
    runs.append((count, current))
    return runs

def rle_decode(runs):
    return "".join(ch * count for count, ch in runs)

row = "WWWWWWWWWWBBBWWWWWWWWWWWWBWWWW"
runs = rle_encode(row)
print(runs)
print(len(row), "characters became", len(runs), "pairs")
assert rle_decode(runs) == row
print(rle_encode("ABCD"))
```

This prints the five pairs, then `30 characters became 5 pairs`; the `assert` confirms that decoding restores the row exactly, which is what lossless means. If each count and each character take one byte, 30 bytes have become 10, a compression ratio of 3 to 1.

The last line prints `[(1, 'A'), (1, 'B'), (1, 'C'), (1, 'D')]`: four characters became four pairs, that is **8 bytes instead of 4**. RLE *doubles* data that has no runs. Real compressors (such as the DEFLATE method inside ZIP, which finds repeated sequences, not just repeated single characters) do far better on text, but they too fail on some inputs. That is not bad engineering; it is a theorem.

## No lossless compressor can shrink every file
Here is the argument, which needs only counting.

Suppose a lossless compressor made **every** file of exactly $n$ bits shorter. There are $2^n$ different files of $n$ bits. Every compressed output is shorter than $n$ bits, that is, it has length 0, 1, 2, ..., or $n - 1$. The number of different bit strings of those lengths is

$$2^0 + 2^1 + \cdots + 2^{n-1} = 2^n - 1.$$

So $2^n$ inputs would have to map to at most $2^n - 1$ outputs. By the **pigeonhole principle**, two different inputs would share an output. Then decompression could not tell which input to restore, so the compressor would not be lossless. This contradiction shows that **any lossless compressor that makes some files smaller must make some other files the same size or larger**.

A second way to see it: compression works by exploiting **patterns** (repetition, predictable structure). Already-compressed data and random data have almost no pattern left, so there is nothing to exploit. That is why zipping a folder of JPEG photos barely reduces its size: the JPEG step has already squeezed out the redundancy.

And a third, numerical view: 960 bytes of very repetitive English (the phrase "the cat sat on the mat. " forty times) compresses with Python's `zlib` to 38 bytes, a ratio of about 25 to 1, because the pattern is extreme. Ordinary text typically compresses to between a third and a half of its size. Random bytes do not compress at all.

Pause and predict: a student zips a 50 MB MP4 video and is surprised the archive is still about 50 MB. Explain why in one sentence.

## Encryption utilities
An **encryption utility** transforms data (plaintext) into ciphertext using an algorithm and a **key**; only someone with the correct key can decrypt it. Utilities may encrypt single files, folders or a **whole disk** (for example BitLocker on Windows or FileVault on macOS), so that a stolen laptop's data is unreadable. Encryption does not stop data being deleted or stolen; it stops stolen data being **understood**. The details of symmetric and asymmetric encryption belong to section 1.3.1 and have their own lesson.

# Disk and backup utilities
## Fragmentation and defragmentation
A hard disk drive stores data in blocks on spinning platters, read by a head on a moving arm. When a file is saved, the operating system puts its blocks in free spaces. Over time, as files are created, deleted and enlarged, free space becomes scattered, and new files are split into many separate pieces (**fragments**) across the disk.

Reading a fragmented file is slow because the head must **seek** (move to a new track) and wait for the platter to rotate to the right place for every fragment. Each seek takes a few milliseconds, which is an eternity for a processor.

A **disk defragmenter** rearranges the blocks so that each file's blocks are **contiguous** (next to each other), and gathers the free space together. A file can then be read in one smooth sweep with few seeks, and new files can be saved in one piece.

Here is a small simulation. Each character is one block: A, B and C are files, and a dot is a free block.

```python
def fragments(disk):
    """Count runs of consecutive blocks belonging to each file."""
    counts = {}
    previous = None
    for block in disk:
        if block != "." and block != previous:
            counts[block] = counts.get(block, 0) + 1
        previous = block
    return counts

def defragment(disk):
    files = [b for b in disk if b != "."]
    order = []
    for b in files:
        if b not in order:
            order.append(b)
    packed = []
    for f in order:
        packed += [f] * files.count(f)
    return packed + ["."] * (len(disk) - len(packed))

disk = list("AAB.CA.BBC..AC.B")
print("".join(disk), fragments(disk), sum(fragments(disk).values()))
tidy = defragment(disk)
print("".join(tidy), fragments(tidy), sum(fragments(tidy).values()))
```

The output is

```
AAB.CA.BBC..AC.B {'A': 3, 'B': 3, 'C': 3} 9
AAAABBBBCCC..... {'A': 1, 'B': 1, 'C': 1} 3
```

Before defragmenting, each file is in 3 pieces, 9 in total, so reading all three files needs about 9 seeks. Afterwards each file is a single run, 3 in total, and the 5 free blocks form one large space.

::: viz steps | Defragmenting a 16-block disk. A, B and C are files and dots are free blocks. At each step, predict which blocks move, and count the fragments before revealing the answer. Notice that the total amount of data never changes: defragmentation only moves blocks, and its benefit is fewer seeks and one large free space.
**Start.** `AAB.CA.BBC..AC.B`. A is in blocks 0-1, 5 and 12; B in 2, 7-8 and 15; C in 4, 9 and 13. **9 fragments**; free space in 5 separate gaps.
--- step
**Gather file A.** Move A's blocks from 5 and 12 so that A occupies blocks 0-3: `AAAA` then the rest. A is now **1 fragment**.
--- step
**Gather file B.** B's four blocks now fill 4-7: `AAAABBBB`. B is **1 fragment**.
--- step
**Gather file C.** C's three blocks fill 8-10: `AAAABBBBCCC`. C is **1 fragment**.
--- step
**Finish.** `AAAABBBBCCC.....`: **3 fragments** in total, and the 5 free blocks form one contiguous space at the end, so the next file can be saved in one piece.
:::

## Why SSDs should not be defragmented
A **solid state drive** has no moving parts: any block can be read in the same tiny time, whatever its position, so fragmentation causes almost no slowdown. Defragmenting would gain nothing, and it would **wear the drive**, because flash memory cells survive only a limited number of write cycles and defragmenting rewrites large amounts of data. Modern operating systems therefore do not defragment SSDs; instead they send **TRIM** commands telling the drive which blocks are no longer in use, so that it can manage its flash cells efficiently. This is a favourite "explain" question.

## Backup
A **backup** utility copies data so that it can be **restored** if the original is lost through hardware failure, accidental deletion, theft, fire, flood, corruption or ransomware. Good backup practice:

- keep copies on a **different device**, and at least one **off-site** or in the cloud, so that one disaster cannot destroy both (a common rule of thumb is "3-2-1": three copies, on two different kinds of media, one off-site);
- schedule backups **automatically**, so that they are not forgotten;
- keep several **generations** (older versions), so that a file corrupted last week can still be restored from before the corruption;
- **test restores** regularly: a backup that cannot be restored is worthless.

## Full, incremental and differential backups
- A **full backup** copies every selected file. It is simple to restore from but takes the most time and space.
- An **incremental backup** copies only the files changed **since the last backup of any kind**. Each one is small and quick, but restoring needs the last full backup **plus every incremental since**, in order.
- A **differential backup** copies all files changed **since the last full backup**. Each one grows day by day, but restoring needs only the last full backup **plus the latest differential**.

A worked comparison: a full backup of 200 GB is taken on Sunday. Each day from Monday to Saturday, 5 GB of *different* files change (an assumption that keeps the arithmetic clean). Then:

| Day | Incremental copies | Total stored (incremental) | Differential copies | Total stored (differential) |
|---|---|---|---|---|
| Sun | full 200 | 200 | full 200 | 200 |
| Mon | 5 | 205 | 5 | 205 |
| Tue | 5 | 210 | 10 | 215 |
| Wed | 5 | 215 | 15 | 230 |
| Thu | 5 | 220 | 20 | 250 |
| Fri | 5 | 225 | 25 | 275 |
| Sat | 5 | 230 | 30 | 305 |

By Saturday the incremental scheme has stored 230 GB and the differential scheme 305 GB. But to restore on Saturday evening, the incremental scheme needs **7** backup sets (Sunday's full and six incrementals, all intact and applied in order), while the differential scheme needs only **2** (Sunday's full and Saturday's differential). On day $k$ after the full backup, with $c$ GB changing per day, the totals are

$$\text{incremental: } F + c k, \qquad \text{differential: } F + c\,\frac{k(k+1)}{2},$$

since the differentials store $c + 2c + \cdots + kc = c\,k(k+1)/2$. Incremental storage grows linearly; differential storage grows quadratically. That is the trade-off in one line: **incremental saves space and backup time; differential saves restore time and risk**.

::: viz plot x=0:6 y=150:400 | Total storage used k days after a 200 GB full backup, when c GB of different files change each day. The straighter curve is the incremental scheme and the steeper one the differential scheme. With c = 5, read off 230 GB and 305 GB at k = 6. Drag c up to 10 and see the gap widen to 260 GB against 410 GB (above the top of the chart), because differential storage grows with the square of the number of days. Then remember the other side of the trade: restoring takes 2 sets for differential but k + 1 for incremental.
y = 200 + c*x
y = 200 + c*x*(x+1)/2
param c = 5 [1, 12]
:::

# Security utilities
## Anti-malware
**Anti-malware** (often still called antivirus) software protects a computer from malicious software. It works in several ways at once.

- **Signature-based detection.** The utility keeps a database of **signatures**: patterns of bytes, or cryptographic hashes, of known malware. It scans files (and memory, downloads and email attachments) and compares them with the database. The database must be **updated frequently**, because new malware appears every day.
- **Heuristic and behavioural detection.** To catch new or disguised malware that has no signature yet, the utility looks for suspicious **characteristics** in code (heuristics), or watches what programs **do** while running (for example, encrypting thousands of files rapidly, which looks like ransomware) and stops them.
- **Sandboxing.** Suspicious programs may be run in an isolated environment (often a virtual machine) to see what they do before they are allowed onto the system.
- **Quarantine.** Infected files are moved to a secure area where they cannot run, so that the user can delete or, if it was a false alarm, restore them.

A tiny model of hash-based signature matching:

```python
import hashlib

known_bad = {
    hashlib.sha256(b"pretend malware sample v1").hexdigest(),
}

def scan(file_bytes):
    digest = hashlib.sha256(file_bytes).hexdigest()
    return "QUARANTINE" if digest in known_bad else "clean"

print(scan(b"pretend malware sample v1"))
print(scan(b"pretend malware sample v2"))
```

It prints `QUARANTINE` then `clean`. Notice the weakness this exposes: changing **one character** of the "malware" produces a completely different hash, so an exact-hash signature misses it. Real malware exploits this by changing its own code each time it spreads (**polymorphic** malware). That is why signature databases use patterns rather than only whole-file hashes, and why heuristic and behavioural detection are needed alongside them.

## Firewalls
A **firewall** examines network traffic passing between a computer (or a whole network) and the outside, and allows or blocks it according to **rules**: for example, allow web traffic out, block incoming connections to any port not in use, block a particular program from the internet. Firewalls can be software utilities on one computer or dedicated hardware protecting a network. They are covered in more depth in section 1.3.3 on networks and security.

## Automatic updating
An **automatic update** utility checks for, downloads and installs updates (patches) to the operating system and applications. Updates fix bugs, add features and above all close **security vulnerabilities**: attackers often exploit holes for which a patch already exists but has not been installed. Automating updates means users do not have to remember. The cost is occasional disruption (a restart) and the small risk that an update itself causes a problem, which is why organisations often test updates before rolling them out to every machine.

Pause and predict: a utility detects a program that is encrypting hundreds of a user's files per second, although the program matches no known signature. Which detection method has caught it, and what should the utility do next?

(Answer: behavioural detection; it should stop the process and quarantine the program, and the user should restore the affected files from a backup taken before the attack.)

# Open source and closed source
## Definitions
- **Open source** software is distributed **with its source code**, under a licence that allows anyone to **view, modify and redistribute** it (including modified versions). Examples: the Linux kernel, the Firefox browser, LibreOffice, Python, the Apache and nginx web servers, VLC media player, the GIMP image editor.
- **Closed source** (or **proprietary**) software is distributed only as compiled, executable code. The source code is kept secret by its owner, and the **licence restricts** what users may do: typically they may use the program on a set number of devices, but may not copy, modify, reverse-engineer or redistribute it. Examples: Microsoft Office, Adobe Photoshop, most commercial games.

In both cases the user is given a **licence**: permission to use software that remains the intellectual property of its authors, protected by **copyright**. Open source is not "uncopyrighted"; it is copyrighted software whose owners grant generous permissions.

## What counts as open source
The **Open Source Initiative** publishes the **Open Source Definition**, ten criteria a licence must meet. The most important for you:

1. **Free redistribution**: the licence may not stop anyone selling or giving away the software, and may not demand a royalty for doing so.
2. **Source code**: it must be included or easily obtainable, in the form a programmer would actually modify (not deliberately obscured).
3. **Derived works**: modifications must be allowed, and may be distributed under the same terms.
5 and 6. **No discrimination** against any person or group, or against any field of use (business, research and so on).

The Free Software Foundation describes **free software** in terms of four freedoms: to **run** the program for any purpose (freedom 0), to **study and change** it (freedom 1, which needs the source code), to **redistribute copies** (freedom 2) and to **distribute modified versions** (freedom 3). "Free" here means freedom, not price: "free as in free speech, not free beer". In practice the two definitions cover almost the same licences, and the phrase "free and open source software" (FOSS) is common.

## Copyleft and permissive licences
Open source licences come in two broad families.

- **Copyleft** licences, such as the **GNU General Public Licence (GPL)**, require that if you distribute a modified version, or a program built from GPL code, you must release it **under the same licence, with its source code**. The freedoms are passed on and cannot be removed. The Linux kernel uses GPL version 2.
- **Permissive** licences, such as **MIT**, **BSD** and **Apache 2.0**, let you do almost anything with the code, including using it in closed source products, provided you keep the copyright notice (and, for Apache, follow a few further conditions). Much of the Python ecosystem and the Android Open Source Project use permissive licences.

The choice matters to a company. A developer building a closed source product can use an MIT-licensed library freely, but if they build GPL code into a product they distribute, they must release their own source code under the GPL too. Reading the licence before using a library is part of professional programming.

## Open source is not the same as freeware
Two separate questions are often confused: **can I see and change the source?** and **does it cost money?**

- **Freeware** is closed source software given away at no charge, such as many free mobile apps and some free utilities. You may use it but not see or change its code.
- **Shareware** is closed source software you may try free for a limited time or with limited features, then pay for.
- **Open source software may be sold.** The Open Source Definition explicitly allows selling it. Companies such as Red Hat build businesses on selling **support, services and certified versions** of open source software.

::: viz venn | A is the set of open source programs (source code available, licence allows modification and redistribution) and B the set of programs available free of charge. Shade the region where closed source freeware, such as a free proprietary mobile game, belongs, then check. Then place three more: Linux (A and B), a paid closed source office suite (neither), and an open source program sold with paid support and certified builds (A, and not necessarily B).
A: open source
B: free of charge
check: B and not A
:::

## Open source in the real world
Open source is not a fringe. Linux runs the great majority of web servers and supercomputers and, as the kernel of Android, most of the world's phones. The internet's core runs on open source web servers, databases and encryption libraries. Most programming languages and their tools are open source. Large companies pay many of the developers who maintain these projects, because they depend on them.

Pause and predict: a company sells a closed source app. A developer finds a GPL-licensed library that would save months of work, and wants to build it into the app. What must the company accept if it does?

(Answer: if it distributes the app with the GPL library built in, it must release the app's source code under the GPL, so its code would no longer be closed. It could choose a permissively licensed library instead, or obtain a different licence from the library's owner, which some projects offer for a fee.)

# Choosing between open and closed source
Exam questions ask you to compare the two from the point of view of **users** (an individual, a school, a business) and of **developers** (the people who write the software). Learn the points in pairs, then apply them.

## For users
**Advantages of open source**

- Usually **free of charge** to obtain, which matters for a school or charity with many computers.
- **Can be modified** to suit the organisation's needs, by its own programmers or contractors.
- **Transparency**: anyone can inspect the code for security holes or hidden behaviour (such as tracking). Bugs can be found and fixed by the community.
- **No lock-in** to one supplier: if the original developers stop, someone else can continue the project; data formats are usually open.
- Large projects have active **communities** offering forums, documentation and frequent updates.

**Disadvantages of open source**

- **No guaranteed support** unless paid for separately; help depends on community forums, which may be slow.
- Some projects have **less polished interfaces** and less documentation, so **training** costs may be higher; staff may be unfamiliar with it.
- **Compatibility** problems: some file formats or specialist hardware may work better with the market-leading closed product.
- Small projects may be **abandoned** or poorly maintained, leaving security holes unpatched.
- Free to obtain is **not** free to own: installation, migration, training and support still cost money.

**Advantages of closed source**

- **Professional support**, often with guaranteed response times, and regular, tested updates.
- Usually **polished and well documented**; widely used products have abundant training, and staff may already know them.
- Industry-standard **compatibility**, for example the file formats clients expect.
- A company is **accountable** under its licence agreement.

**Disadvantages of closed source**

- **Licence fees**, often per user or per year, which grow with the organisation.
- **Cannot be modified**; users must wait for the company to fix bugs or add features.
- The code **cannot be inspected**, so users must trust the company about security and privacy.
- **Lock-in**: if the company raises prices, changes the product or stops supporting it, users have little choice.

## For developers and companies
- Closed source lets a company **protect its intellectual property** and earn money from licences, funding development.
- Open source lets a developer **build on existing work** instead of writing everything from scratch, attract contributors, build a reputation and earn money from support and services. It also obliges them to follow licence terms (copyleft) and to accept that competitors can use their code.

## Security: the strongest argument both ways
Supporters of open source quote Eric Raymond's "given enough eyeballs, all bugs are shallow": if anyone can read the code, flaws are found and fixed quickly. Supporters of closed source argue that secrecy makes flaws harder for attackers to find. Real history shows both sides are incomplete.

- In 2014 the **Heartbleed** bug was found in OpenSSL, an open source encryption library used by a large share of web servers. It had been present for about two years. Many people *could* have read the code, but very few were *paid* to check it: being open does not guarantee being reviewed.
- In 2024 a backdoor was discovered hidden in **xz Utils**, a compression library included in many Linux systems, inserted by a contributor who had gained the project's trust over a long period. It was found by an engineer who noticed a small slowdown and could read the source code to investigate, something that would have been impossible in closed software.
- Closed source products also suffer serious vulnerabilities; their users depend entirely on the vendor to find and fix them.

The fair conclusion: security comes from **active review and maintenance**, which open source makes *possible* and closed source makes the vendor's *responsibility*. A strong exam answer says this rather than claiming either model is automatically more secure.

## A method for recommendation questions
1. Identify the **user** and their **constraints**: budget, technical skill, need for support, need to modify, compatibility with others, security.
2. Give two or three **advantages** of the option you favour, each linked to the scenario.
3. Give one or two **disadvantages** and say how they could be managed (for example, "the school's IT technician can provide support, and paid support contracts exist").
4. **Conclude** clearly.

# How OCR examines this topic
**"State the purpose of [utility]" (1 to 2 marks).** One precise sentence of purpose, plus a benefit: "A defragmenter rearranges file blocks on a hard disk so each file is stored contiguously, so the read head moves less and files load faster."

**"Explain how [utility] works" (2 to 4 marks).** Give the mechanism step by step. For compression, name lossless or lossy and give a method (RLE, or replacing repeated patterns with references); for anti-malware, signatures, heuristics and quarantine; for backup, schedule, medium, location and type (full, incremental, differential).

**"Explain why defragmenting an SSD is not recommended" (2 to 3 marks).** No moving read head, so access time does not depend on block position and there is little benefit; defragmenting causes many writes, and flash memory has a limited number of write cycles, so it shortens the drive's life.

**"Justify a suitable application for [scenario]" (2 to 6 marks).** Use the justification method: the type of software, then feature → because → need, two or three times, then a conclusion. Mark schemes reward specific features (queries, mail merge, formulas, layers) linked to the scenario.

**"Compare open source and closed source for [user]" or "Discuss whether [organisation] should use open source software" (4 to 9 marks).** Both sides, applied to the user, and a conclusion. Longer answers are levels-marked: a top-level response is balanced, uses technical vocabulary correctly (licence, source code, copyleft, support, lock-in) and makes a justified judgement.

**Definitions (1 to 2 marks).** Open source: source code is made available and users may modify and redistribute it under the licence. Closed source: source code is not available; the licence restricts use, and users cannot modify it. If the question is about cost, remember open source can be sold and closed source can be free (freeware).

Watch command words: **state** (a fact), **describe** (what it is or does), **explain** (how or why, with "because"), **justify** (reasons tied to the scenario), **discuss** and **evaluate** (both sides and a judgement).

# Worked examples
::: example d1 | Applications or utilities?
Classify each as application software or a utility, and state its purpose in one sentence: (a) a disk clean-up tool; (b) a desktop publishing program; (c) a backup program; (d) a payroll program.
--- solution
**(a) Utility.** It finds and deletes temporary files, caches and other unneeded files to free storage space.

**(b) Application (general purpose).** It lets the user design page layouts such as newsletters and leaflets, positioning text and images precisely.

**(c) Utility.** It copies data to another medium or location, usually on a schedule, so that it can be restored after loss or corruption.

**(d) Application (special purpose).** It calculates employees' pay, tax and deductions and produces payslips.

The test used: the clean-up and backup tasks exist only because there is a computer to maintain; laying out a newsletter and paying staff are tasks that would exist anyway.
:::

::: example d2 | Justifying an application for a scenario
A dog-walking business has 4 staff, 180 customers and 230 dogs (some customers have more than one dog). It needs to record each dog's walking schedule and vet details, find which dogs are due a walk on a given day, and send personalised reminder emails to customers. Justify a suitable type of application. [4 marks]
--- solution
**Recommendation: a relational database (DBMS)**, off-the-shelf or a customised package, rather than a spreadsheet.

- Customers and dogs can be held in **separate linked tables**, so a customer with three dogs has their contact details stored **once**, avoiding redundant data and inconsistent addresses.
- A **query** can select the dogs whose schedule includes a given day, producing each walker's list automatically.
- **Validation** (for example, that a vet's phone number has the right format, or that a walk day is a real day) keeps the 230 records accurate.
- The database can be **shared by all 4 staff at once** and can export customer details to a mail merge or email tool to send personalised reminders.

A spreadsheet would be cheaper and familiar, but storing several dogs per customer would duplicate data, and searching and sharing would be clumsier, so the database is the better fit.
:::

::: example d2 | Choosing a backup scheme
A design studio stores 400 GB of files. It takes a full backup every Sunday. On each weekday (Monday to Friday) about 8 GB of different files change; nothing changes at weekends.

(a) Calculate the total storage used by Friday night under incremental and under differential backups.

(b) State how many backup sets must be used to restore on Friday night under each scheme.

(c) Recommend a scheme for the studio, which values fast recovery because clients wait for files.
--- solution
**(a)** Incremental: each weekday copies only that day's 8 GB, so $400 + 5 \times 8 = 440$ GB. Differential: day $k$ copies everything changed since Sunday, $8k$ GB, so the total is $400 + 8(1 + 2 + 3 + 4 + 5) = 400 + 8 \times 15 = 520$ GB. (Using the formula, $F + c\,k(k+1)/2 = 400 + 8 \times 5 \times 6 / 2 = 520$.)

**(b)** Incremental: Sunday's full backup plus all five incrementals, **6 sets**, applied in order. Differential: Sunday's full backup plus Friday's differential, **2 sets**.

**(c)** **Differential.** It uses 80 GB more storage by the end of the week, which is cheap, but a restore needs only two sets, so it is faster and there is less risk that one missing or damaged incremental breaks the chain. Because clients are waiting during a recovery, restore speed matters more than storage. The backups should be automatic, and at least one copy should be kept off-site or in the cloud.
:::

::: example d3 | Off-the-shelf or bespoke, with numbers
A college with 250 staff needs a timetabling system. Option 1 is an off-the-shelf package at £9 per user per month. Option 2 is bespoke software costing £80,000 to develop and £12,000 a year to maintain.

(a) Calculate the cost of each option over 5 years and the break-even number of users.

(b) Discuss which option the college should choose. [6 marks]
--- solution
**(a)** Off-the-shelf: $9 \times 12 \times 5 = £540$ per user over 5 years, so $540 \times 250 = £135{,}000$. Bespoke: $80{,}000 + 5 \times 12{,}000 = £140{,}000$. Break-even: $540n = 140{,}000$, so $n = 259.2\ldots$; off-the-shelf is cheaper for 259 users or fewer, bespoke from 260 users. With 250 staff, off-the-shelf is £5,000 cheaper over five years.

**(b)** On cost alone the two options are close, with off-the-shelf slightly cheaper. Off-the-shelf can be **used immediately**, has been **tested by many colleges**, and comes with **support and training**; timetabling is a common task, so a mature package probably meets most needs. Bespoke would fit the college's **exact rules** (for example unusual course structures) and its cost would **not rise if staff numbers grow**, but it would take months to build, could **overrun** its budget, and would depend on one developer for maintenance. If the college expects to grow beyond about 260 staff, the bespoke option's fixed cost becomes an advantage. **Conclusion:** choose off-the-shelf (possibly customised), because it is cheaper at the current size, lower risk and available now, unless the college has requirements the packages genuinely cannot meet.
:::

::: example d3 | Open source for a school and for a start-up
(a) A secondary school with 600 computers and two IT technicians is considering replacing its paid office suite with an open source one. Discuss whether it should. [6 marks]

(b) A start-up is writing a closed source app for sale and wants to use a library licensed under the GPL. Explain the consequence and suggest an alternative.
--- solution
**(a)** **For:** the open source suite is free to obtain, so the school saves licence fees on 600 machines, money it could spend on teaching. Its source code can be inspected and modified, and there is no lock-in to one supplier. It can read and write the common document formats, and the large user community provides documentation and updates. **Against:** staff and students are used to the closed source suite, so there are training costs and possible resistance; some documents with complex formatting or macros may not convert perfectly, causing problems when exchanging files with exam boards or parents; there is no guaranteed vendor support, so the two technicians carry the burden, although paid support can be bought. **Conclusion:** it is a reasonable choice if a pilot in one department shows that compatibility is acceptable and the saving outweighs the training cost; the school should migrate gradually and keep a few licences of the closed suite for files that need it.

**(b)** The GPL is a **copyleft** licence: if the start-up distributes an app that includes the GPL library, it must release the whole app's source code under the GPL, so the app could not remain closed source and anyone could share it. Alternatives: use a library with a **permissive** licence (MIT, BSD or Apache 2.0), which allows use in closed products if the copyright notice is kept; buy a commercial licence if the library's owners offer one (some projects are dual-licensed); or write the functionality themselves.
:::

::: stretch | How bad can compression get?
(a) Using the pigeonhole argument, show that for any lossless compressor and any $n \ge 1$, at least one file of exactly $n$ bits is **not** made shorter.

(b) The run-length encoder in this lesson stores each run as a 1-byte count and a 1-byte character, with runs of up to 255. For a file of $m$ bytes, find the largest and smallest possible encoded sizes, and give a file that achieves each. Hence find the encoded size range for $m = 1000$.

(c) A cleverer scheme adds one flag bit to every output: 0 means "the rest is stored uncompressed", 1 means "the rest is RLE-encoded", and the encoder picks whichever is shorter. Show that no $m$-byte file then grows by more than one bit, and explain why this does not contradict part (a).
--- solution
**(a)** There are $2^n$ files of exactly $n$ bits. Suppose all were made shorter. Outputs would then be strings of length $0$ to $n - 1$, of which there are $\sum_{k=0}^{n-1} 2^k = 2^n - 1$. Mapping $2^n$ inputs into $2^n - 1$ outputs forces two inputs to share an output (pigeonhole principle), so decompression could not recover both, contradicting losslessness. Hence at least one $n$-bit file is not shortened.

**(b)** **Largest:** no two adjacent bytes equal, so every run has length 1 and each byte becomes 2 bytes: $2m$ bytes, for example `ABAB...` or `ABCD...`. **Smallest:** all $m$ bytes the same, giving $\lceil m/255 \rceil$ runs and $2\lceil m/255 \rceil$ bytes. For $m = 1000$: largest $2000$ bytes; smallest $\lceil 1000/255 \rceil = 4$ runs (255, 255, 255, 235), so $8$ bytes. The range is 8 to 2,000 bytes.

**(c)** For any file, the "uncompressed" choice costs the original $8m$ bits plus 1 flag bit, and the encoder only chooses RLE when that is shorter still. So every output is at most $8m + 1$ bits: no file grows by more than one bit. This does not contradict (a): (a) says some files must **fail to shrink**, and that is still true; it does not say they must grow a lot. The flag scheme makes the unavoidable cost of incompressible files as small as possible, which is exactly what real archive formats do when they "store" a file that will not compress.
:::

# Common mistakes
- **Calling a browser or a game "systems software".** They perform tasks for the user, so they are applications. Utilities and operating systems are systems software.
- **"Justifying" with generic praise.** "It is easy to use and has lots of features" earns nothing. Link each feature to a need in the scenario.
- **Saying open source means free of charge**, or closed source means paid. Open source can be sold; freeware is closed source and free. The defining difference is access to, and the right to modify, the **source code**.
- **Saying open source has no licence or no copyright.** It is copyrighted and distributed under a licence that grants permissions.
- **Ignoring copyleft.** Using GPL code in a distributed product obliges you to release your source under the GPL.
- **Recommending defragmentation for an SSD.** It brings no speed benefit and causes wear from extra writes.
- **Confusing incremental and differential backups.** Incremental: changes since the last backup of any kind (restore needs the full and every incremental). Differential: changes since the last full (restore needs the full and the latest differential).
- **Thinking compression always makes files smaller.** No lossless method can shrink every file; already-compressed or random data does not shrink.
- **Claiming one model is automatically more secure.** Security depends on active review and maintenance.
- **Forgetting that a backup must be stored separately**, and that untested backups may not restore.

# Exam technique
- For "purpose of a utility", give **what it does** and **why it helps** in one or two sentences.
- For "how it works", give **steps**: for anti-malware, compare with signatures, use heuristics or behaviour monitoring, quarantine, update the database.
- For backup questions, mention **type, frequency, medium, location** (off-site or cloud) and **testing**.
- For application justification, use **feature → because → need** two or three times and conclude.
- For open versus closed source, write **for and against, applied to the user**, then a **judgement**. Use vocabulary: source code, licence, modify, redistribute, support, copyleft, lock-in, total cost of ownership.
- In cost questions, show the formula and the substitution, state the break-even point, and then interpret it ("so with 250 users, off-the-shelf is cheaper by £5,000").
- In a long answer, one sentence of conclusion that **answers the question asked** ("the school should adopt it gradually because ...") lifts an answer into the top level.

# Board notes
- **OCR H446 and H046**, section 1.2.2 (a) to (c): the nature of applications and justifying suitable applications for a specific purpose; utilities; open source versus closed source. OCR does not prescribe a fixed list of utilities, so be ready for any common one.
- **AQA 7517** lists utility programs among systems software and covers classification of software (system and application), but places less emphasis on licensing; OCR explicitly examines open versus closed source.
- **Cambridge International 9618** covers utility software (including defragmentation, backup, compression and virus checkers) and open source versus closed source in a similar way.
- Defragmentation and SSDs, backup types and compression all link to other parts of OCR's specification (storage in 1.1.3, compression in 1.3.1, security in 1.3.3), so expect questions that mix these points.

# Connections
- **BIOS, device drivers and virtual machines**: the rest of systems software; anti-malware sandboxes often use virtual machines.
- **Input, output and storage devices**: how HDDs and SSDs work explains why fragmentation matters for one and not the other.
- **Compression, encryption and hashing (1.3.1)**: lossy and lossless compression, run-length and dictionary coding, symmetric and asymmetric encryption, and hashing in depth.
- **Network security and threats (1.3.3)**: firewalls, malware types and how they spread.
- **Translators and libraries (1.2.2)**: libraries are often open source, and their licences decide how you may use them.
- **Legal, moral and ethical issues (1.5)**: the Copyright, Designs and Patents Act 1988, software licensing and the ethics of open source.
- **Software development methodologies (1.2.3)**: bespoke software is built through a development life cycle, which explains its cost and risk.
- **Databases (1.3.2)**: the justification for a DBMS over a spreadsheet rests on relational design.

# Summary
- **Application software** does a task for the user; **systems software** runs and maintains the computer. Applications are **general purpose** or **special purpose**, and **off-the-shelf**, **customised** or **bespoke**.
- To **justify** an application, link features to needs in the scenario (feature → because → need) and conclude.
- Off-the-shelf costs grow with users; bespoke has a large fixed cost. Break-even: users $= \dfrac{\text{bespoke total}}{\text{per-user cost over the period}}$; with £12 per month for 5 years against £110,000, about 153 users.
- **Utilities** maintain, analyse, configure or optimise the computer: compression, encryption, defragmentation, backup, anti-malware, firewall, automatic updates, clean-up.
- **Lossless** compression restores data exactly (RLE, ZIP); **lossy** discards detail (JPEG, MP3). By the **pigeonhole principle** no lossless compressor shrinks every file.
- **Defragmentation** makes files contiguous on an **HDD** to reduce seeks; it is pointless and harmful on an **SSD** (no seek time, limited write cycles; TRIM instead).
- **Incremental** backups store changes since the last backup (less space, restore needs every set); **differential** store changes since the last full (more space, restore needs two sets).
- **Open source**: source code available, licence allows modification and redistribution (copyleft GPL or permissive MIT, BSD, Apache). **Closed source**: compiled code only, restrictive licence. Open source can be sold; freeware is closed source and free.
- Choose between them by weighing cost, support, ability to modify, compatibility, lock-in and security for the particular user.

# Sources
- OCR, *A Level Computer Science H446 specification*, section 1.2.2 Applications Generation, points (a) the nature of applications, (b) utilities, (c) open source vs closed source.
- Open Source Initiative, *The Open Source Definition* (the ten criteria). https://opensource.org/osd
- GNU Project, *What is Free Software?* (the four freedoms and copyleft). https://www.gnu.org/p/free-sw
- Arpaci-Dusseau and Arpaci-Dusseau, *Operating Systems: Three Easy Pieces*, Chapter 37 "Hard Disk Drives" (seek time and rotational delay, which explain fragmentation) and Chapter 44 "Flash-based SSDs" (write wear and TRIM). https://pages.cs.wisc.edu/~remzi/OSTEP/
- Craig 'n' Dave, OCR A Level (H046-H446) SLR4 videos on applications, utilities and open versus closed source. https://www.youtube.com/@CraigDave
- Isaac Computer Science (now Ada Computer Science), topic pages on software classification and utilities.
- Python documentation for `hashlib` and `zlib`; all code in this lesson was run on Python 3.13.

# Retrieval
Q: What is the difference between application software and systems software?
A: Application software performs a task for the user; systems software runs, manages and maintains the computer and provides a platform for applications.

Q: Bespoke versus off-the-shelf software?
A: Bespoke is written for one client's exact needs (fits precisely, but expensive, slow and less tested); off-the-shelf is ready-made for a wide market (cheaper, immediate, well supported, but may not fit exactly).

Q: Define a utility.
A: Systems software that helps maintain, analyse, configure or optimise a computer, usually doing one specific job.

Q: Lossless versus lossy compression?
A: Lossless lets the original be restored exactly (RLE, ZIP); lossy discards detail for smaller files and cannot be reversed exactly (JPEG, MP3).

Q: Why can no lossless compressor shrink every file?
A: There are 2^n files of n bits but only 2^n - 1 shorter strings, so by the pigeonhole principle two files would share an output and could not both be restored.

Q: What does a defragmenter do, and why not use it on an SSD?
A: It moves file blocks on an HDD so each file is contiguous, reducing seek time; an SSD has no seek time, and the extra writes would wear its flash cells.

Q: Incremental versus differential backup?
A: Incremental copies changes since the last backup of any kind (restore needs full plus every incremental); differential copies changes since the last full (restore needs full plus the latest differential).

Q: How does signature-based anti-malware work, and its weakness?
A: It compares files with a database of patterns or hashes of known malware; it misses new or polymorphic malware, so heuristic and behavioural detection are also needed.

Q: Define open source and closed source.
A: Open source: source code available, licence lets anyone modify and redistribute it. Closed source: only compiled code, source kept secret, licence restricts use and forbids modification.

Q: Copyleft versus permissive licence?
A: Copyleft (GPL) requires distributed derived works to use the same licence with source; permissive (MIT, BSD, Apache) allows use in closed products if the notice is kept.

Q: Is open source the same as freeware?
A: No. Freeware is closed source and free of charge; open source may be sold, and its defining feature is access to and the right to modify the source.

# Questions
::: q mcq d1 id=auo-01 sec=1
Which points of OCR H446 section 1.2.2 does this lesson cover?
- [ ] Translators and the stages of compilation
- [x] The nature of applications, utilities, and open source versus closed source
- [ ] Linkers, loaders and libraries
- [ ] Paging, segmentation and virtual memory
--- explanation
This lesson covers 1.2.2 (a) to (c). Translators, compilation stages, linkers, loaders and libraries are 1.2.2 (d) to (f), and memory management is 1.2.1 (b).
:::

::: q mcq d1 id=auo-02 sec=2
Which of these is application software?
- [ ] A disk defragmenter
- [ ] A device driver
- [x] A computer-aided design (CAD) program
- [ ] A firewall
--- explanation
CAD performs a task for the user (technical drawing), so it is an application. Defragmenters and firewalls are utilities and drivers are systems software; all exist to run or maintain the computer.
:::

::: q mcq d2 id=auo-03 sec=2 kind=detail
Which statement about bespoke software is correct?
- [ ] It is always cheaper than off-the-shelf software
- [x] It is written for one client's specific requirements, so it fits exactly but is usually expensive and slow to develop
- [ ] It must be open source
- [ ] It has always been tested by thousands of users before release
--- explanation
Bespoke software is custom-built. It is usually expensive and slow to develop, it may be open or closed source, and it is tested by far fewer users than mass-market software.
:::

::: q mcq d2 id=auo-04 sec=3
A vet's practice must store records of 5,000 animals and their owners, let 6 staff search them at once, and print appointment reminders. Which is the best justified choice?
- [ ] A spreadsheet, because it can draw charts
- [ ] A word processor, because it can print letters
- [x] A database, because linked tables avoid storing an owner's details repeatedly and queries can find animals due for appointments
- [ ] Desktop publishing software, because it lays out pages precisely
--- explanation
The database answer links features (linked tables, queries) to needs (owners with several animals, finding appointments). Charts, letters and page layout do not meet the core need of searchable, multi-user records.
:::

::: q mcq d2 id=auo-05 sec=3 kind=detail
A designer needs a logo that will be printed on business cards and on a 10-metre banner without losing quality. Which type of application should be justified?
- [ ] A raster (bitmap) graphics editor, because it edits pixels individually
- [x] A vector graphics editor, because shapes are stored as geometry and can be scaled to any size without becoming blocky
- [ ] A spreadsheet, because it can resize cells
- [ ] A presentation program, because it has slide transitions
--- explanation
Vector images store shapes mathematically, so they scale without loss. A raster image enlarged to banner size becomes pixelated. The other options are not graphics tools.
:::

::: q numeric d2 id=auo-06 sec=4 answer=153 tol=0
Off-the-shelf software costs £12 per user per month. Bespoke software costs £110,000 over 5 years in total. What is the smallest number of users for which bespoke is cheaper over 5 years?
--- explanation
Off-the-shelf costs $12 \times 60 = £720$ per user over five years. $110{,}000 / 720 = 152.7\ldots$, so bespoke is cheaper from 153 users (at 152 users the subscription costs £109,440, less than £110,000; at 153 it costs £110,160).
:::

::: q numeric d3 id=auo-07 sec=4 answer=260 tol=0
Off-the-shelf software costs £9 per user per month. Bespoke software costs £80,000 to develop plus £12,000 a year. Over 5 years, from how many users is bespoke cheaper?
--- explanation
Per user: $9 \times 60 = £540$. Bespoke: $80{,}000 + 60{,}000 = £140{,}000$. $140{,}000/540 = 259.2\ldots$, so from 260 users bespoke is cheaper.
:::

::: q mcq d1 id=auo-08 sec=5
What is the purpose of a utility program?
- [ ] To perform a specific task for the user, such as writing a letter
- [x] To help maintain, analyse, configure or optimise the computer
- [ ] To translate source code into machine code
- [ ] To start the computer when it is switched on
--- explanation
Utilities maintain and optimise the computer. Writing letters is an application's job, translation is a translator's, and starting the computer is the BIOS's.
:::

::: q mcq d2 id=auo-09 sec=5 kind=detail
Which utility closes known security vulnerabilities in the operating system without the user having to remember to act?
- [ ] Disk clean-up
- [ ] Defragmenter
- [x] Automatic updating
- [ ] Compression
--- explanation
Automatic update utilities download and install patches that fix vulnerabilities. Clean-up frees space, defragmentation speeds up HDD access and compression reduces file sizes.
:::

::: q numeric d2 id=auo-10 sec=6 answer=8 tol=0
Using the run-length encoder in this lesson, with each run stored as a 1-byte count and a 1-byte character, how many bytes does the string `AAAAAAAABBBBBBCCCCDDDD` (8 A, 6 B, 4 C, 4 D) encode to?
--- explanation
There are 4 runs: (8, A), (6, B), (4, C), (4, D). Each run takes 2 bytes, so $4 \times 2 = 8$ bytes, down from 22.
:::

::: q mcq d2 id=auo-11 sec=6 kind=detail
Why does zipping a folder of JPEG photographs barely reduce its size?
- [ ] ZIP uses lossy compression, which cannot be applied twice
- [x] JPEG has already removed most redundancy, so little pattern is left for the lossless compressor to exploit
- [ ] Photographs are stored as text
- [ ] ZIP only works on files smaller than 1 MB
--- explanation
Compression exploits patterns; already-compressed data has little left. ZIP is lossless, not lossy; photographs are binary data; ZIP has no such size limit.
:::

::: q numeric d3 id=auo-12 sec=6 kind=detail answer=255 tol=0
Every lossless compressor must fail to shrink some files. How many distinct bit strings are there of length 0 to 7 bits inclusive (the possible outputs shorter than 8 bits)?
--- explanation
$2^0 + 2^1 + \cdots + 2^7 = 2^8 - 1 = 255$. There are $2^8 = 256$ files of 8 bits, so they cannot all be mapped to distinct shorter outputs.
:::

::: q mcq d2 id=auo-13 sec=7
Why should a solid state drive not be defragmented?
- [ ] SSDs cannot store files in fragments
- [x] SSD access time does not depend on block position, so there is little benefit, and the extra writes wear the flash memory
- [ ] Defragmentation deletes files on an SSD
- [ ] SSDs are always full, so there is no space to move blocks
--- explanation
An SSD has no moving head, so fragmentation hardly slows it, while defragmenting causes many writes, and flash cells survive a limited number of writes. Files can be fragmented on an SSD; defragmenting does not delete files; SSDs are not always full.
:::

::: q numeric d2 id=auo-14 sec=7 answer=520 tol=0
A 400 GB full backup is taken on Sunday. On each of Monday to Friday, 8 GB of different files change. With differential backups each night, how many GB in total are stored by Friday night?
--- explanation
Differentials store $8, 16, 24, 32, 40$ GB, totalling $8 \times 15 = 120$ GB. Total $400 + 120 = 520$ GB.
:::

::: q numeric d2 id=auo-15 sec=7 kind=detail answer=7 tol=0
A full backup is taken on Sunday and an incremental backup every night from Monday to Saturday. How many backup sets are needed to restore everything on Saturday night?
--- explanation
The Sunday full backup plus all six incrementals (Monday to Saturday): $1 + 6 = 7$ sets. A differential scheme would need only 2.
:::

::: q numeric d2 id=auo-16 sec=7 answer=3 tol=0
The disk `AB.AAC.CBA` (each character a block, dots free) is analysed with the `fragments` function from this lesson. How many fragments does file A have?
--- explanation
A occupies block 0, blocks 3 and 4, and block 9: three separate runs, so **3** fragments. (B and C have 2 each, so the disk has 7 fragments in total; after defragmenting it would have 3.)
:::

::: q mcq d2 id=auo-17 sec=8
How does behavioural (heuristic) detection improve on signature-based anti-malware?
- [ ] It runs faster because it does not need to scan files
- [x] It can detect new or disguised malware that has no known signature, by its suspicious characteristics or actions
- [ ] It never produces false alarms
- [ ] It removes the need to update the anti-malware software
--- explanation
Heuristics and behaviour monitoring catch malware that signatures miss, such as polymorphic code. They can raise false alarms, and the software still needs updating.
:::

::: q mcq d2 id=auo-18 sec=8 kind=detail
A malware writer changes one byte of a known virus. An anti-malware program that only compares whole-file SHA-256 hashes against its database will:
- [ ] still detect it, because the hash changes by only one character
- [x] fail to detect it, because changing one byte produces a completely different hash
- [ ] delete every file on the disk
- [ ] detect it, but only on an SSD
--- explanation
A cryptographic hash changes completely when any byte changes, so the altered file no longer matches. This is why polymorphic malware defeats exact-hash signatures and why pattern and behavioural detection are used.
:::

::: q mcq d1 id=auo-19 sec=9
Which statement correctly defines open source software?
- [ ] Software that is always free of charge
- [ ] Software that has no copyright
- [x] Software distributed with its source code under a licence allowing users to modify and redistribute it
- [ ] Software that can only run on Linux
--- explanation
The defining features are available source code and permission to modify and redistribute. Open source can be sold, is copyrighted, and runs on many operating systems.
:::

::: q mcq d2 id=auo-20 sec=9 kind=detail
A developer includes code licensed under the GNU GPL in a program they distribute. What must they do?
- [ ] Nothing; GPL code can be used in any way without conditions
- [ ] Pay a royalty to the Free Software Foundation
- [x] Release the program's source code under the GPL too, because the GPL is a copyleft licence
- [ ] Remove the copyright notice from the GPL code
--- explanation
Copyleft requires distributed derived works to carry the same licence and source code. There is no royalty, and the copyright notice must be kept. Permissive licences such as MIT would not impose this.
:::

::: q mcq d2 id=auo-21 sec=9
A free mobile game is distributed without its source code, and its licence forbids modification. It is best described as:
- [x] closed source freeware
- [ ] open source software
- [ ] copyleft software
- [ ] bespoke software
--- explanation
No source and no right to modify means closed source; no charge means freeware. Price does not make software open source; copyleft is an open source licence type; bespoke means written for one client.
:::

::: q mcq d3 id=auo-22 sec=10
Which is the most accurate statement about the security of open source software?
- [ ] It is always more secure, because anyone can read the code
- [ ] It is always less secure, because attackers can read the code
- [x] Openness allows independent review, but security depends on the code actually being reviewed and maintained, as Heartbleed showed
- [ ] Security is the same for all software, so licensing is irrelevant
--- explanation
Heartbleed sat in widely used open source code for about two years because few people were reviewing it, while the xz Utils backdoor was found partly because the source could be read. Neither "always" statement holds; licensing does affect who can review and fix code.
:::

::: q mcq d2 id=auo-23 sec=10 kind=detail
Which of these is a disadvantage of closed source software for a business user?
- [ ] There is no professional support
- [x] The business is locked in to the vendor and cannot fix bugs or add features itself
- [ ] It is always incompatible with common file formats
- [ ] It cannot be updated
--- explanation
Closed source users cannot modify the code and depend on the vendor's prices and plans. Closed source usually does have professional support, is often the compatibility standard, and receives vendor updates.
:::

::: q mcq d2 id=auo-24 sec=11
A 2-mark question says: "State the purpose of a disk defragmenter." Which answer earns both marks?
- [ ] "It makes the computer faster."
- [ ] "It cleans the disk."
- [x] "It rearranges the blocks of files on a hard disk so each file is stored contiguously, so the read head moves less and files are read faster."
- [ ] "It compresses files so they use less space."
--- explanation
The full answer states what it does (makes files contiguous on an HDD) and why it helps (less head movement). "Faster" alone is too vague, cleaning is disk clean-up, and compression is a different utility.
:::

::: q written d2 id=auo-25 sec=7 marks=4
Explain the difference between incremental and differential backups, and state one advantage of each.
--- markscheme
- B1 Incremental: copies only the files changed since the last backup (of any type).
- B1 Differential: copies all files changed since the last full backup.
- B1 Advantage of incremental: each backup is smaller / quicker / uses less storage.
- B1 Advantage of differential: restoring is quicker / needs only the full backup and the latest differential (less risk of a broken chain).
--- model
An incremental backup copies only the files that have changed since the last backup of any kind, whereas a differential backup copies all the files that have changed since the last full backup, so each differential grows until the next full backup. Incremental backups are therefore smaller and quicker to make and use less storage. Differential backups are quicker and safer to restore from, because only the last full backup and the most recent differential are needed, rather than the full backup and every incremental since.
--- explanation
The definitions must state what each backup is measured from: the last backup, or the last full backup.
:::

::: q written d3 id=auo-26 sec=10 marks=6
A small charity with 15 volunteers and no IT staff is choosing between a closed source office suite with an annual subscription and an open source office suite. Discuss which it should choose.
--- markscheme
- B1 Open source: no licence fee, so money saved for the charity's work (applied to limited budget).
- B1 Open source: can be modified / no lock-in / transparent code (any valid advantage, applied).
- B1 Open source drawback: no guaranteed support, and the charity has no IT staff to solve problems.
- B1 Closed source: professional support and familiar interface, so volunteers need little training.
- B1 Closed source drawback: annual cost per user, growing with volunteers; compatibility or lock-in point.
- B1 Justified conclusion that weighs the charity's situation (e.g. open source if needs are basic and community help suffices; or closed source if support matters most / charity discounts available).
--- model
An open source suite would cost nothing to obtain, which matters to a charity whose money should go to its cause, and its licence would let it install the suite on every volunteer's computer without counting seats. It also avoids lock-in to one vendor. However, the charity has no IT staff, and open source suites come with no guaranteed support; if a volunteer cannot open a document from a funder, the charity must rely on community forums. The closed source suite comes with professional support and is probably already familiar to most volunteers, so little training is needed and documents exchange smoothly with funders. Its drawback is the annual subscription for 15 users, a recurring cost that rises if more volunteers join. On balance, because the charity's needs (letters, simple spreadsheets) are basic and volunteers can manage common tasks without help, the open source suite is a sensible choice, provided the charity checks that documents exchange correctly with its main funders; if it finds compatibility problems, a discounted charity licence for the closed suite would be the fallback.
--- explanation
Levels-marked: credit both sides applied to a charity with no IT staff and a reasoned conclusion. Either conclusion can score full marks if justified.
:::

::: q written d2 id=auo-27 sec=8 marks=3
Describe how anti-malware software protects a computer.
--- markscheme
- B1 Scans files / memory / downloads and compares them with a database of signatures of known malware.
- B1 Uses heuristic / behavioural analysis to detect new or unknown malware by suspicious code or actions.
- B1 Quarantines or deletes infected files, and its signature database is updated regularly.
--- model
Anti-malware software scans files, memory and downloads and compares them with a database of signatures of known malware. Because new and disguised malware has no signature, it also uses heuristic and behavioural analysis, flagging code with suspicious features or programs acting suspiciously, such as encrypting many files at once. Detected files are quarantined so they cannot run, and can then be deleted, and the signature database is updated frequently so that newly discovered malware is recognised.
--- explanation
Three distinct mechanisms: signatures, heuristics or behaviour, quarantine and updates.
:::
