---
id: ocs.1-2-software-and-software-develo.software-development-methodologies
title: Software development methodologies
version: 1
updated: 2026-12-28
minutes: 100
---
# Objectives
- Describe the stages of software development (analysis, design, development, testing, implementation, evaluation and maintenance) and what is produced at each.
- Describe the waterfall lifecycle, agile methodologies, extreme programming, the spiral model and rapid application development, using the terms in the OCR H446 specification.
- Explain the relative merits and drawbacks of each methodology, and justify which is most suitable for a given project.
- Explain the ideas that separate the methodologies: sequential versus iterative development, prototyping, user involvement, documentation and risk management.
- Calculate simple planning and risk figures: sprints needed for a backlog, and risk exposure as probability times loss.
- Write and follow algorithms in OCR pseudocode, including checking them against valid, invalid and boundary inputs.
- Answer OCR H446 questions on methodologies, including extended "evaluate" questions, with precise, applied language.

# Prerequisites
- Some experience of writing programs of more than a few lines, and of finding that they do not work first time.
- The idea of testing a program with test data (normal, boundary and erroneous) from GCSE.
- OCR pseudocode for selection, iteration, arrays and functions (used in the final teaching section).

# Why methodologies matter
Writing a twenty-line program for yourself needs no method. You know what you want, you write it, you fix it. Writing software for other people is a different activity. The people who want the software (the **client** and the **end users**) often cannot say exactly what they want; what they say they want changes as they see the software take shape; the work is shared among many programmers who must not tread on each other's toes; and money and time are limited. Large software projects have a long and well-documented history of running late, over budget, or being abandoned altogether.

A **software development methodology** is a structured approach to building software: it says which activities happen, in what order, who is involved, what is produced at each point, and how changes are handled. Different methodologies make different bets about the world. Some assume the requirements can be fixed at the start and then built carefully, one stage at a time. Others assume the requirements will change, and so build the software in small pieces, showing each piece to users and adjusting as they go. Some put the identification and reduction of **risk** at the centre of everything.

The OCR A-level Computer Science specification (H446) covers this in section 1.2.3, Software development:

- (a) understand the **waterfall lifecycle**, **agile methodologies**, **extreme programming**, the **spiral model** and **rapid application development**;
- (b) the **relative merits and drawbacks** of different methodologies and **when they might be used**;
- (c) **writing and following algorithms**.

The same content is in the AS specification (H046). Questions range from two-mark descriptions ("describe one feature of extreme programming") to six to nine mark extended responses ("evaluate the suitability of the spiral model for this project"). Point (b) is where the marks are: you must not only know each method but be able to argue, for a specific scenario, why one fits better than another.

There is a second reason to care. In your non-examined assessment (NEA) programming project, you will follow a development process and write it up. Understanding iterative development, prototyping and testing at each stage will make that project better and the write-up more convincing. And if you go on to study computer science at university, group software projects (such as the Cambridge Part IB group project) are run with exactly these methods.

Pause and predict: think of a piece of software where it would be catastrophic to discover halfway through that the requirements were wrong (say, the control software for a railway signal), and one where the requirements are bound to change once users try it (say, a social media app). Would you build them the same way? Keep your answer in mind as you read.

# The stages every project passes through
Whatever methodology is used, the same kinds of activity have to happen. What differs is their **order**, how many **times** they are repeated, how **long** each takes, and how much **users** are involved. Learn these stages first: they are the vocabulary of every methodology question.

1. **Analysis** (requirements). Find out what the software must do. The analyst talks to the client and users (interviews, questionnaires, observation, examining existing documents and systems), studies the current system and its problems, and records the **requirements**: what the system must do (functional requirements, such as "the system must let staff book a room") and qualities it must have (non-functional requirements, such as "a page must load within two seconds"). Often a **feasibility study** is done first, asking whether the project is worth doing and possible. A common checklist is **TELOS**: technically feasible, economically feasible (benefits outweigh costs), legally feasible, operationally feasible (will it work for the organisation and its staff) and schedule feasible (can it be finished in time). The output is a **requirements specification**, agreed with the client.
2. **Design.** Decide how the software will meet the requirements: its overall structure and modules, algorithms, data structures and file or database design, user interface, inputs and outputs, security and the hardware and software it needs. A **test plan** is often written here too, because the requirements tell you what to test. The output is a **design specification**.
3. **Development** (implementation in the programming sense, or coding). Write the code, usually split into modules shared among programmers, following the design.
4. **Testing.** Check that the software works and meets the requirements. Testing happens at several levels: individual modules (unit testing), modules working together (integration testing), the whole system (system testing) and finally the client checking it meets their needs (**acceptance testing**). Two terms from OCR: **alpha testing** is done in-house by the developers' own team, usually on an unfinished version; **beta testing** is done by a selection of real users outside the company, on a nearly finished version, who report faults and feedback. Testing can be **black box** (testing inputs against expected outputs without looking at the code) or **white box** (designing tests using knowledge of the code, for example to make every path through it execute).
5. **Implementation** (installation, deployment). Install the software on the client's systems, transfer existing data, train users, and switch over from the old system. (Be aware that "implementation" is used by some books for coding; in OCR methodology questions it usually means putting the system into use.)
6. **Evaluation.** Judge the finished system against the original requirements: does it do what was asked, is it reliable, robust, usable, maintainable?
7. **Maintenance.** Keep the system working after it is delivered: **corrective** maintenance fixes bugs that users find, **adaptive** maintenance changes the system to cope with a changed environment (a new operating system, a new law), and **perfective** maintenance improves it (faster, new features). Over a system's life, maintenance often costs more than the original development.

Notice that each stage produces something the next one uses: requirements feed design, design feeds code, requirements and design feed testing. That chain of dependencies is what the waterfall model takes as its starting point.

# The waterfall lifecycle
## How it works
In the **waterfall lifecycle**, the stages are carried out **one after another, in a fixed order**. Each stage is completed, documented and signed off before the next begins, and its output is the input to the next stage, like water falling down a series of steps. If a problem is found, the team can go back up, but only to the **previous stage**, step by step, and then must come down through every stage again.

::: viz svg | The waterfall lifecycle. Read down the steps and name the document each stage hands to the next. Then follow the dashed arrows: notice that they only go back one stage, so a problem found in testing that comes from a misunderstood requirement means climbing back through development and design to analysis, and then redoing every stage below it.
<svg viewBox="0 0 600 340" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif" font-size="13">
<rect x="10" y="10" width="140" height="38" rx="6" fill="none" stroke="currentColor" stroke-width="2"/><text x="80" y="34" text-anchor="middle" fill="currentColor" font-weight="600">Analysis</text>
<rect x="85" y="62" width="140" height="38" rx="6" fill="none" stroke="currentColor" stroke-width="2"/><text x="155" y="86" text-anchor="middle" fill="currentColor" font-weight="600">Design</text>
<rect x="160" y="114" width="140" height="38" rx="6" fill="none" stroke="currentColor" stroke-width="2"/><text x="230" y="138" text-anchor="middle" fill="currentColor" font-weight="600">Development</text>
<rect x="235" y="166" width="140" height="38" rx="6" fill="none" stroke="currentColor" stroke-width="2"/><text x="305" y="190" text-anchor="middle" fill="currentColor" font-weight="600">Testing</text>
<rect x="310" y="218" width="140" height="38" rx="6" fill="none" stroke="currentColor" stroke-width="2"/><text x="380" y="242" text-anchor="middle" fill="currentColor" font-weight="600">Implementation</text>
<rect x="385" y="270" width="140" height="38" rx="6" fill="none" stroke="currentColor" stroke-width="2"/><text x="455" y="294" text-anchor="middle" fill="currentColor" font-weight="600">Maintenance</text>
<path d="M150 29 H175 V62" fill="none" stroke="currentColor"/><polygon points="175,62 170,54 180,54" fill="currentColor"/>
<path d="M225 81 H250 V114" fill="none" stroke="currentColor"/><polygon points="250,114 245,106 255,106" fill="currentColor"/>
<path d="M300 133 H325 V166" fill="none" stroke="currentColor"/><polygon points="325,166 320,158 330,158" fill="currentColor"/>
<path d="M375 185 H400 V218" fill="none" stroke="currentColor"/><polygon points="400,218 395,210 405,210" fill="currentColor"/>
<path d="M450 237 H475 V270" fill="none" stroke="currentColor"/><polygon points="475,270 470,262 480,262" fill="currentColor"/>
<path d="M110 62 V50" fill="none" stroke="currentColor" stroke-dasharray="4 3"/><polygon points="110,48 105,56 115,56" fill="currentColor"/>
<path d="M185 114 V102" fill="none" stroke="currentColor" stroke-dasharray="4 3"/><polygon points="185,100 180,108 190,108" fill="currentColor"/>
<path d="M260 166 V154" fill="none" stroke="currentColor" stroke-dasharray="4 3"/><polygon points="260,152 255,160 265,160" fill="currentColor"/>
<path d="M335 218 V206" fill="none" stroke="currentColor" stroke-dasharray="4 3"/><polygon points="335,204 330,212 340,212" fill="currentColor"/>
<text x="250" y="30" fill="currentColor" font-size="11">requirements specification</text>
<text x="330" y="82" fill="currentColor" font-size="11">design specification, test plan</text>
<text x="405" y="134" fill="currentColor" font-size="11">tested modules</text>
<text x="20" y="200" fill="currentColor" font-size="11">dashed: return to the</text>
<text x="20" y="215" fill="currentColor" font-size="11">previous stage only</text>
<text x="20" y="300" fill="currentColor" font-size="11">users involved mainly at the</text>
<text x="20" y="315" fill="currentColor" font-size="11">start (analysis) and the end</text>
</svg>
:::

The model is usually traced to a 1970 paper by Winston Royce, "Managing the Development of Large Software Systems". There is an irony here worth knowing: Royce drew the strictly sequential diagram in order to criticise it. He wrote that the simple version was "risky and invites failure", and recommended doing the work twice (building a pilot version first) and involving the customer throughout. The name "waterfall" came later, and the simple sequential version became standard practice in many organisations anyway, partly because it fits neatly with contracts and government procurement: each stage ends in a document that can be signed and paid for.

## Merits
- **Simple to understand and manage.** Each stage has a clear start, end and deliverable, so progress is easy to measure ("design is complete") and the project is easy to plan and staff.
- **Thorough documentation.** Every stage produces a document. This helps new team members, helps maintenance years later, and provides evidence that the system was built and tested properly, which matters for safety-critical and regulated systems.
- **Requirements are fixed early,** so the client knows what they are getting and what it will cost, and the developers have a stable target.
- **Suits large teams and contracts** where work can be divided by stage and handed between groups.

## Drawbacks
- **Inflexible.** Changing the requirements once the project has moved on is difficult and expensive, because every stage after the change must be redone.
- **Users see working software only at the end.** The client is heavily involved in analysis and then often not again until acceptance testing. If the requirements were misunderstood, nobody finds out until the system is nearly finished, which is the most expensive time to find out.
- **No working product until late.** Nothing usable exists until the whole system is complete, so if the money or time runs out, there may be nothing to show.
- **No explicit risk analysis.** The model does not include a step for identifying and reducing risks, so a fatal problem (a technology that cannot do the job) may be discovered only when the code is written.
- **Testing comes late,** so errors made in analysis or design survive for a long time before being found.

## When to use it
Waterfall is suitable when the requirements are **clear, well understood and unlikely to change**, the technology is familiar, and there is a need for extensive documentation and formal sign-off: for example, a payroll system replacing a well-understood old one, software built to a fixed legal or contractual specification, or safety-critical systems where every requirement must be traceable to a design element and a test. Variants such as the **V-model**, which pairs each development stage with its matching testing stage (requirements with acceptance testing, design with integration testing), are widely used in aerospace, rail and medical devices.

Pause and predict: in a waterfall project, user testing reveals that the booking screen needs an extra field that the analyst never recorded. Which stages must now be revisited?

# Why iterate? The cost of change and the value of feedback
Every other methodology in the specification is a reaction to the drawbacks of waterfall, and they share two ideas. Understanding the ideas is better than memorising four lists.

## Idea 1: errors found late cost more
An error in the requirements that is found during analysis costs little to fix: change a sentence. The same error found after the code is written means changing the design, the code and the tests. Found after the system is installed, it may mean changing data, retraining users and issuing an update. Engineers have long argued that the cost of fixing a defect **multiplies** with every stage it survives.

Here is a simple model. Number the stages 1 (analysis) to 6 (maintenance), and suppose the cost of fixing an error found at stage $s$ is $r^{s-1}$ times the cost of fixing it at stage 1, for some factor $r$. With $r = 3$, an error that would cost 1 unit to fix in analysis costs 3 in design, 9 in development, 27 in testing, 81 at implementation and 243 in maintenance.

::: viz plot x=1:6 y=0:300 | Relative cost of fixing an error against the stage at which it is found (1 = analysis, 6 = maintenance), in a model where the cost multiplies by r at each stage. With r = 3, read off stage 5: 81 times the cost at stage 1. Drag r down to 1 and watch the curve go flat: if change cost the same at every stage, there would be no reason to find errors early. Notice how quickly the curve rises for larger r, which is the case for showing users working software early and testing from the start.
cost = r^(x - 1)
param r = 3 [1, 4]
:::

Be careful with this model: it is a model, not a law. Figures such as "a hundred times more expensive in maintenance" are quoted widely in textbooks, but the original studies were of particular large projects in the 1970s and 1980s, and later writers (for example Laurent Bossavit in *The Leprechauns of Software Engineering*) have shown how weak the evidence behind the precise numbers is. The **direction** is well supported, though: an error that has been built upon is harder to fix than one caught early. Modern practices such as automated testing and continuous integration aim to make the curve flatter, which is part of what makes agile development possible.

## Idea 2: users learn what they want by seeing it
Users are rarely able to state complete, correct requirements in advance. They know their work, not software. Once they see a screen, they say "that is not how we do it" or "could it also do this?". This is not a failure of the users; it is how people think. So the second idea is **feedback**: build something small, show it to users, learn, and adjust.

## Iterative, incremental and prototyping
Three related terms describe how the alternatives use these ideas.

- **Iterative development** repeats a cycle of activities (plan, design, build, test, review) several times, improving the software with each **iteration**.
- **Incremental development** delivers the system in pieces (**increments**), each adding working features to the last, so users get useful software early.
- A **prototype** is an early, incomplete version of the system (or a part of it) built so that users can try it and give feedback. A **throwaway** prototype is built only to learn from and is then discarded; an **evolutionary** prototype is refined repeatedly until it becomes the final system.

Waterfall is **sequential**: one pass through the stages. RAD, spiral, agile and XP are all **iterative**, but they put the emphasis in different places: RAD on prototypes and speed, spiral on risk, agile on responding to change and working software, XP on code quality and the customer's constant involvement.

# Rapid application development
## How it works
**Rapid application development (RAD)** is an iterative methodology that replaces most of the up-front design with **repeated prototyping**. The term was popularised by James Martin's 1991 book *Rapid Application Development*. The process:

1. **Gather requirements briefly**, often in **focus groups** or workshops where users and developers meet together (sometimes called joint application development), rather than through long written specifications. The aim is a rough, prioritised list of what is needed, not a complete specification.
2. **Build a prototype** quickly: a partially working version that concentrates on the most important features and the user interface.
3. **Users evaluate the prototype**, trying it and giving feedback.
4. **Refine:** the feedback is used to build the next, improved prototype, and steps 3 and 4 repeat.
5. When the prototype meets the requirements, it is finished off and becomes the **final product** (so RAD's prototypes are usually evolutionary).

RAD work is usually **timeboxed**: each prototype cycle has a fixed deadline, and if everything cannot be done in the time, the least important features are dropped rather than the deadline moved. Requirements are prioritised to decide what goes first, often with **MoSCoW**: Must have, Should have, Could have, Won't have this time. RAD often uses tools that make building interfaces fast (graphical form designers, code generators, reusable components), because speed of prototyping is the whole point.

## Merits
- **Requirements can change and be discovered** through the prototypes, so it copes well when the client is unsure what they want at the start.
- **Users are involved throughout,** so the final system is likely to be **highly usable** and to meet their real needs.
- **Fast delivery:** concentrating on the core features and reusing components shortens development, and users have a working version early.
- **Problems with the interface or requirements show up early,** when they are cheap to fix.

## Drawbacks
- **Needs users to be available** for frequent feedback sessions. If the client cannot commit their staff's time, RAD fails.
- **Code quality and efficiency may suffer,** because the emphasis is on speed and on what users can see, rather than on the structure behind it. Prototypes patched repeatedly can become hard to maintain.
- **Less documentation,** making maintenance harder.
- **Poorly suited to large or complex systems,** where the structure underneath matters more than the interface, and to systems where performance or safety must be designed in from the start.
- **Scope can creep:** each round of feedback can add new wishes unless priorities are firmly managed.

## When to use it
RAD suits **small to medium projects** with a **short deadline**, where the **requirements are unclear or likely to change**, the **user interface is central**, and users are willing and able to be involved: for example, an internal booking or stock system for a business, or a front end to an existing database.

# The spiral model
## How it works
The **spiral model** was described by Barry Boehm in 1986 ("A Spiral Model of Software Development and Enhancement"). Its distinguishing idea is that **risk drives the process**. A risk is anything that could cause the project to fail or overrun: a technology that might not work, requirements that might be misunderstood, a supplier that might not deliver, a key programmer who might leave.

The project goes round a spiral of repeated **loops**. Each loop passes through four **quadrants**:

1. **Determine objectives**, alternatives and constraints for this loop: what is to be achieved (analyse requirements for this part).
2. **Identify and resolve risks**: evaluate the alternatives, identify the biggest risks, and reduce them, often by building a **prototype**, running a simulation or doing research. This is the quadrant that makes the spiral different.
3. **Develop and test** the next level of the product: a concept, then a prototype, then a design, then code, depending on how far round the spiral the project is.
4. **Plan the next loop**: review the results with the client, evaluate, and decide whether and how to continue.

Each loop goes further out: the distance from the centre represents the **cumulative cost** so far, and early loops are cheap (a paper concept, a small prototype) while later loops are expensive (full development). At the end of each loop, the project can be **stopped** if the risks are too great, before the expensive outer loops are reached. OCR-based notes summarise the four stages as: analyse requirements; identify and mitigate risks; develop, test and implement; evaluate to inform the next iteration.

::: viz steps | A project going round the spiral: a bank's new mobile app that will use a new fingerprint-login technology. At each step, before revealing it, say which quadrant the team is in and what the biggest risk is. Notice that the riskiest question (does the new technology work?) is tackled first, in the cheapest loop, and that the project could be stopped after loop 1 for a small fraction of the full cost.
**Loop 1, objectives.** Goal: can the app log customers in by fingerprint securely on most phones? Constraint: budget for this loop is small.
--- step
**Loop 1, risks.** Biggest risk: the fingerprint library may not work on older phones. The team builds a **throwaway prototype** that only logs in, and tests it on 30 phone models.
--- step
**Loop 1, develop and plan.** The prototype works on 27 of the 30 models. Review with the bank: acceptable, with a password fallback for the rest. **Decision: continue.** Spent so far: a small fraction of the budget.
--- step
**Loop 2, objectives and risks.** Goal: balance and payments screens. Biggest risk now: customers may find the payment flow confusing. Risk resolved with a clickable mock-up tested on 12 customers.
--- step
**Loop 2, develop and plan.** Design the screens from the feedback; build and test them. Review: approved. Plan loop 3: full development of the remaining features, security testing and release.
--- step
**Loop 3 onwards.** Each loop is more expensive, but the biggest risks have already been removed. Had the fingerprint prototype failed in loop 1, the project could have been redesigned or cancelled before the expensive loops.
:::

## Risk exposure
How does a team decide which risk is "biggest"? Boehm suggested measuring **risk exposure**:
$$\text{risk exposure} = \text{probability of the problem happening} \times \text{loss if it happens}.$$
A risk with a 40% chance of costing £50,000 has exposure $0.4 \times 50{,}000 = £20{,}000$; one with a 5% chance of costing £200,000 has exposure £10,000. The first should be tackled first, even though its worst case is smaller. A risk-reduction activity (a prototype, say) is worth doing if it reduces the exposure by more than it costs. This is not on the OCR specification by name, but it makes "identify and resolve risks" concrete, and using it in an extended answer shows real understanding.

## Merits
- **Risk is identified and managed in every loop,** so serious problems are found early, when they are cheap to deal with, and the project can be stopped before too much money is spent.
- **Copes with changing requirements,** because each loop revisits the objectives.
- **Prototypes and partial products are produced throughout,** so users see progress and give feedback.
- **Suits very large projects** that can be split into stages.

## Drawbacks
- **Expensive:** risk analysis needs skilled, experienced people, and repeated prototyping costs money. For a small project the overhead outweighs the benefit.
- **Success depends on the risk analysis.** If a major risk is missed, the model gives little protection.
- **Complex to manage,** and the number of loops (and so the end date and cost) is hard to predict at the start.
- **Code efficiency may be neglected** in the focus on risk and prototypes, according to some notes; more importantly, documentation for many prototypes can become heavy.

## When to use it
The spiral model suits **large, expensive, high-risk projects**, especially ones using **new or unproven technology**, with a **large budget** and where failure would be very costly: defence and aerospace systems, a bank's core systems, a new kind of medical device.

# Agile methodologies
## The Agile Manifesto
**Agile** is not one methodology but a **family** of methods (Scrum, extreme programming, Kanban and others) that share a set of values. In 2001, seventeen developers met at Snowbird, Utah, and wrote the *Manifesto for Agile Software Development*. Its four values say that the authors have come to value:

- **individuals and interactions** over processes and tools;
- **working software** over comprehensive documentation;
- **customer collaboration** over contract negotiation;
- **responding to change** over following a plan.

The manifesto adds that there is value in the items on the right, but the items on the left are valued more. That qualification matters: agile does not mean no documentation and no planning, but less of both, and only what is useful.

## How agile development works
In an agile project:

- the problem is broken into **small pieces of functionality**, each of which delivers something of value to the user, often written as **user stories** ("As a student, I want to see my timetable for the week, so that I know where to go");
- these are kept in a prioritised list, the **product backlog**;
- work happens in short, fixed-length iterations, typically one to four weeks long, called **sprints** in Scrum;
- at the end of each iteration there is **working software**, which is shown to the client, whose feedback can change the priorities for the next iteration;
- design, coding and testing for different parts happen **in parallel and overlap**, rather than in separate stages for the whole system;
- the team is small, works closely together and meets frequently; the client or their representative is involved throughout.

## Scrum, the most common agile framework
Scrum gives agile a simple structure, as set out in the official Scrum Guide by Ken Schwaber and Jeff Sutherland.

- **Roles:** the **product owner** represents the client and decides the order of the product backlog; the **developers** build the software; the **Scrum master** helps the team follow the process and removes obstacles.
- **Events:** each **sprint** (one month or less, often two weeks) starts with **sprint planning**, where the team chooses backlog items it can complete; during the sprint there is a **daily scrum**, a fifteen-minute meeting to coordinate; the sprint ends with a **sprint review** (showing the working software to the client) and a **retrospective** (the team discussing how to work better).
- **Measuring progress:** many teams estimate each story in **story points** (a relative measure of effort) and track their **velocity**, the number of points completed per sprint, to forecast how long the backlog will take. A backlog of 120 points and a velocity of 18 points per sprint needs $\lceil 120 / 18 \rceil = 7$ sprints, which is 14 weeks with two-week sprints.

## Merits
- **Flexible: copes very well with changing requirements,** because priorities are revisited every iteration.
- **Working software is delivered early and regularly,** so the client gets value soon and the project always has something usable.
- **Regular feedback from the client** means the product is more likely to meet their real needs, and problems are found early.
- **Code quality is often high,** because testing happens continuously within each iteration.
- **Progress is visible** at every review.

## Drawbacks
- **Less documentation,** which makes maintenance and handover to a new team harder, and is a problem where regulators require it.
- **Needs constant client involvement** and good communication; if the client is unavailable, the method breaks down.
- **Hard to fix a total cost or end date at the start,** because the scope is allowed to change. This makes fixed-price contracts difficult.
- **Less suited to large teams** or teams spread across many locations, and to systems whose architecture must be designed fully up front (safety-critical systems, or ones with strict performance needs).
- **The final product can drift** from the original aims if priorities change too often.

## When to use it
Agile suits **small to medium projects** where the **requirements are unclear or likely to change**, the client is available and willing to be involved, and early delivery of working features is valuable: most web and mobile applications, start-up products, and internal business systems.

# Extreme programming
## What it is
**Extreme programming (XP)** is an **agile methodology** developed by Kent Beck in the late 1990s, first on a payroll project at Chrysler, and described in his book *Extreme Programming Explained* (1999). The name comes from taking good practices to the extreme: if code review is good, review all code all the time (pair programming); if testing is good, write the tests before the code; if feedback from the customer is good, have the customer sit with the team.

XP is built on five values: **communication**, **simplicity**, **feedback**, **courage** and **respect** (the last added in the second edition in 2004).

## Its practices
These are what examiners mean by "features of extreme programming". Each is worth knowing with its reason.

- **Pair programming.** Two programmers work at one computer. One, the **driver**, writes the code; the other, the **navigator**, reviews each line as it is written, thinks about the overall direction and spots errors. They swap roles frequently. Reason: continuous review gives higher-quality code with fewer errors, and knowledge spreads through the team.
- **User stories and an on-site customer.** Requirements are written as short user stories, and a **representative of the client (the end user) is part of the team**, available every day to answer questions and decide priorities. Reason: requirements are clarified as they are needed, and usability is high.
- **Test-driven development (TDD).** For each small piece of functionality, the programmer first writes an automated **test** that fails, then writes the **simplest code** that makes it pass, then **refactors** (improves the structure without changing behaviour) while keeping all tests passing: "red, green, refactor". Reason: every feature is tested, and the growing set of tests catches any change that breaks old features (regression testing).
- **Small, frequent releases.** Each iteration (typically one to two weeks) ends in a working version of the program that could be released, and is delivered to the customer.
- **Continuous integration.** Code is merged into the shared version many times a day, and all tests are run each time, so conflicts and errors are found immediately.
- **Refactoring.** Code is continuously tidied to keep it simple and maintainable.
- **Simple design.** Build only what is needed now ("you aren't gonna need it"), in the simplest way that works.
- **Collective code ownership and coding standards.** Anyone can change any part of the code, and everyone follows the same style, so the code reads as if one person wrote it.
- **Sustainable pace.** Working hours are limited, traditionally to **40 hours a week**, with no overtime two weeks running, because tired programmers make errors.

::: viz steps | One cycle of test-driven development in extreme programming, adding a function `isLeap(year)`. At each step, before revealing it, predict whether the tests pass (green) or fail (red). Notice that the test for 1900 is written before any code exists that could pass it, and that the final refactor changes the code's shape but not a single test result.
**Red 1.** Write the test first: `isLeap(2024)` should be `true`. There is no `isLeap` yet, so running the tests gives **red** (fail).
--- step
**Green 1.** Write the simplest code that passes: `return year MOD 4 == 0`. Tests: **green**.
--- step
**Red 2.** The customer says 1900 was not a leap year. Add the test `isLeap(1900)` should be `false`. Running: `1900 MOD 4 == 0` gives `true`, so **red**.
--- step
**Green 2.** Change to `return year MOD 4 == 0 AND year MOD 100 != 0`. Tests for 2024 and 1900: **green**.
--- step
**Red 3.** Add `isLeap(2000)` should be `true`. The current code gives `false` because 2000 is divisible by 100: **red**.
--- step
**Green 3 and refactor.** `return (year MOD 4 == 0 AND year MOD 100 != 0) OR year MOD 400 == 0`. All three tests **green**. Refactor: give the condition a clear comment and run the tests again; still green. Three small cycles, and every rule is now protected by a test.
:::

The rules in the last step were checked by running the three versions in Python against 1900, 2000 and 2024.

## Merits
- **Very high code quality,** from pair programming, test-driven development, continuous integration and refactoring.
- **High usability and fit to requirements,** because the customer is part of the team and gives constant feedback.
- **Copes with change,** like all agile methods: short iterations and a large test suite make changes safe.
- **Working software after every iteration.**

## Drawbacks
- **Expensive in programmer time:** two programmers on one task looks like paying twice for the same code (supporters argue the fewer errors repay this, but it is a real cost).
- **Needs a customer representative available full time,** which many clients cannot provide.
- **Little documentation,** with the code and tests treated as the documentation, so handover and maintenance by other teams is harder.
- **Requires a skilled, disciplined, communicative team** that is willing to work in pairs and share code; it does not suit everyone.
- **Hard to scale** to large teams or to fixed-price, fixed-scope contracts.

## When to use it
XP suits **small to medium projects** with **unclear or changing requirements** where **code quality and usability are especially important**, the customer can commit a representative, and the team is co-located (or at least closely connected).

Pause and predict: XP is a kind of agile methodology. Name two features of XP that are not required by agile in general.

# Choosing a methodology
Point (b) of the specification asks for the relative merits and drawbacks and **when each might be used**. The decision depends on a handful of questions about the project. Learn the questions, and you can answer any scenario.

1. **How clear and stable are the requirements?** Clear and fixed favours waterfall; unclear or changing favours agile, XP or RAD.
2. **How large and complex is the system?** Very large favours spiral or waterfall (or agile scaled up with extra structure); small to medium favours agile, XP or RAD.
3. **How risky is it?** New technology, high cost of failure or uncertain feasibility favours spiral.
4. **How available is the client?** Agile, XP and RAD all need frequent client or user involvement; waterfall needs it mainly at the start and end.
5. **How important is documentation?** Regulated, safety-critical or long-lived systems that will be maintained by others favour waterfall (or spiral).
6. **What are the budget and deadline?** A tight deadline with a small budget favours RAD; a large budget can afford spiral's risk analysis.
7. **How important are usability and code quality?** Usability is a strength of RAD and XP; code quality a strength of XP.

| Methodology | Sequential or iterative | User involvement | Main strength | Main weakness | Typical use |
|---|---|---|---|---|---|
| Waterfall | Sequential | Start and end | Simple to manage, well documented | Inflexible; problems found late | Clear, stable requirements; regulated systems |
| RAD | Iterative (prototypes) | Throughout, via prototypes | Fast; highly usable; handles unclear requirements | Code quality, documentation; needs users' time | Small to medium, short deadline, interface-heavy |
| Spiral | Iterative (loops) | Each loop's review | Manages risk; can stop early | Expensive; needs expert risk analysts | Large, high-risk, high-budget projects |
| Agile | Iterative and incremental | Throughout | Responds to change; early working software | Less documentation; needs client available | Small to medium, changing requirements |
| Extreme programming | Iterative and incremental | Customer in the team | Very high code quality and usability | Pairing costly; customer full time | Small to medium, quality and usability critical |

Real projects often mix methods: a waterfall-style overall plan with agile sprints inside it, or a spiral project whose loops are run as agile iterations. Recognising that the methodologies are tools, chosen to fit the project, earns credit in a conclusion.

Pause and predict: for the railway signalling software and the social media app from the first section, which methodology would you now choose for each, and why?

# Writing and following algorithms
Point (c) of section 1.2.3 is **writing and following algorithms**. It appears here because every methodology turns requirements into algorithms at some point, and because you will be asked to write and trace algorithms in OCR pseudocode throughout both papers. The methods and conventions are covered fully in the algorithms and programming lessons; here is how they connect to software development, with one worked algorithm.

## What makes a good algorithm
An **algorithm** is a precise sequence of steps for solving a problem. A good algorithm, as OCR-based notes put it:

- has clearly defined **inputs**, including which are valid and which are invalid;
- always produces the **correct output** for every valid input;
- **handles invalid inputs** sensibly (rejecting them or reporting an error) rather than producing nonsense;
- always **terminates** (reaches a stopping condition);
- is **clearly written and commented**, using meaningful names, so that others can understand and maintain it.

**Following** (tracing) an algorithm means working through it by hand with given inputs, recording the value of each variable after each step, usually in a **trace table**. Tracing is how you test an algorithm before it is coded, and how you find out what an unfamiliar algorithm does.

## An algorithm from agile planning
A team wants to know how many sprints its backlog will take if stories are taken **in priority order**, a story is never split, and a sprint can hold at most `velocity` story points. In OCR pseudocode:

```
function sprintsNeeded(points, velocity)
    // points: array of story sizes, in priority order
    sprints = 1
    used = 0
    for i = 0 to points.length - 1
        if used + points[i] > velocity then
            sprints = sprints + 1
            used = 0
        endif
        used = used + points[i]
    next i
    return sprints
endfunction
```

Trace it with `points = [5, 3, 8, 2, 13, 5, 3]` and `velocity = 15`:

| i | points[i] | used + points[i] > 15? | sprints | used (after) |
|---|---|---|---|---|
| 0 | 5 | 5: no | 1 | 5 |
| 1 | 3 | 8: no | 1 | 8 |
| 2 | 8 | 16: yes | 2 | 8 |
| 3 | 2 | 10: no | 2 | 10 |
| 4 | 13 | 23: yes | 3 | 13 |
| 5 | 5 | 18: yes | 4 | 5 |
| 6 | 3 | 8: no | 4 | 8 |

It returns **4**. Notice that the total is 39 points, and $\lceil 39/15 \rceil = 3$, yet the answer is 4: keeping the priority order and never splitting stories wastes some capacity in each sprint. The simple division gives only a lower bound.

## Testing it against invalid and boundary inputs
Now apply the "good algorithm" checklist. A translation of the algorithm into Python, run on several inputs, reveals two faults.

- `points = [20, 3]` returns **3**. On the first story, `0 + 20 > 15`, so `sprints` becomes 2 before anything is in sprint 1: an empty sprint is counted, and then sprint 2 holds 20 points, over the velocity.
- `points = [3, 20]` returns **2**, with sprint 2 holding 20 points, again over the limit.
- `points = []` returns **1**, but an empty backlog needs no sprints.

A story bigger than the velocity is **invalid input** (in agile practice it must be split before planning), and the algorithm should reject it. An improved version:

```
function sprintsNeeded(points, velocity)
    if points.length == 0 then
        return 0
    endif
    sprints = 1
    used = 0
    for i = 0 to points.length - 1
        if points[i] > velocity OR points[i] <= 0 then
            return -1          // invalid story size: must be split or corrected
        endif
        if used + points[i] > velocity then
            sprints = sprints + 1
            used = 0
        endif
        used = used + points[i]
    next i
    return sprints
endfunction
```

Running the Python translation: `[5, 3, 8, 2, 13, 5, 3]` still gives 4; `[20, 3]` and `[3, 20]` give -1; `[]` gives 0; the boundary case `[15, 15]` gives 2 (each story exactly fills a sprint). This is test-driven thinking: the tests (normal, boundary and invalid) defined what correct meant, and the algorithm was changed until it met them.

# How OCR examines this
Questions on 1.2.3 appear on Paper 1 (and on the AS paper). The common types, with a method for each:

- **"Describe the waterfall lifecycle / spiral model / RAD" (2 to 4 marks).** Give its defining structure and one or two key features. Waterfall: stages in sequence, each completed before the next, can only return to the previous stage. Spiral: repeated loops through objectives, risk analysis, development and evaluation, focus on risk, can be stopped. RAD: requirements gathered quickly, prototypes refined from user feedback until the prototype becomes the final product.
- **"Describe two features of extreme programming" (4 marks).** Name the feature and give its effect: pair programming (one codes, one reviews, so higher quality), customer representative in the team (requirements clarified, usability), test-driven development, short iterations producing working versions, 40-hour week.
- **"Explain one advantage and one disadvantage of [methodology] for [scenario]" (4 marks).** Each point must be about the scenario, not general.
- **"Evaluate / discuss the suitability of [methodology] for [scenario]" or "which methodology would you recommend" (6 to 9 marks).** These are levels-marked. The top band needs knowledge of the methodologies, **application to the scenario's details** (size, how clear the requirements are, risk, budget, client availability, deadline), a balanced argument, and a **justified conclusion**. A good structure: identify the scenario's key features; for the suggested method, give merits applied to them and drawbacks applied to them; compare with at least one alternative; conclude with a recommendation and its main reason.
- **Algorithm questions (any size).** Write pseudocode for a stated task, trace an algorithm with a trace table, or identify what it does and how to improve it. Show every variable change.

Words that earn marks: *sequential*, *iterative*, *incremental*, *prototype*, *user feedback*, *requirements change*, *risk analysis*, *stakeholders*, *documentation*, *pair programming*, *user stories*, *timebox*, *working version*, *sprint*.

::: example d1 | Describing waterfall and spotting its problem
(a) Describe the waterfall lifecycle. [3 marks]
(b) During acceptance testing of a waterfall project, the client realises that the system must also handle refunds, which was never recorded. Explain why this is a problem for this methodology. [2 marks]
--- solution
(a) The stages (analysis, design, development, testing, implementation, maintenance) are carried out **in sequence** (B1). Each stage is **completed and signed off before the next begins**, and its output is the input to the next (B1). It is possible to return only to the **previous stage**, so a change means working back up and then repeating the stages below (B1). (Also creditable: users involved mainly at the start and end; heavy documentation at each stage.)

(b) Refunds are a new **requirement**, so the project must go back to **analysis**, then redo design, development and testing for the change (B1). Because this is discovered at the end, the change is **expensive and delays delivery**, and the client only found out because users see working software so late in the waterfall model (B1).
:::

::: example d2 | Matching methodologies to projects
For each project, recommend a methodology from waterfall, RAD, spiral, agile and extreme programming, with a reason linked to the project. [8 marks]

(i) A government department replaces its benefits payment system. The rules are set by law and fully documented, the system will be maintained for twenty years, and auditors require evidence for every requirement.

(ii) A start-up is building a fitness app; the founders are unsure which features users will want and have a small team who can talk to them every day.

(iii) A defence contractor is building navigation software for an unmanned aircraft that will use a sensor that has never been flown before. Budget is large.

(iv) A school wants a simple room-booking system within six weeks; staff are keen to try versions as they are built.
--- solution
(i) **Waterfall** (B1): the requirements are fixed by law and well understood, so the inflexibility costs little, and its documentation at every stage provides the audit evidence and supports twenty years of maintenance (B1).

(ii) **Agile** (or **XP**) (B1): requirements are unclear and will change as users react, so short iterations with working software and feedback suit it; the small team and close contact with the founders provide the client involvement agile needs (B1). XP is a good answer if justified by code quality and the founders acting as on-site customer.

(iii) **Spiral** (B1): the untested sensor is a major risk, and the spiral model identifies and reduces risks in each loop, for example by prototyping the sensor software early, and the project can be stopped or redesigned before the expensive loops; the large budget can pay for expert risk analysis (B1).

(iv) **RAD** (B1): a short deadline, a small system centred on its interface, and staff willing to test prototypes; repeated prototypes refined from their feedback will produce a usable system quickly, with timeboxing to protect the six-week deadline (B1).
:::

::: example d2 | Sprint planning: following an algorithm
A team's backlog, in priority order, has stories of 8, 5, 5, 3, 8, 2 and 6 points, and its velocity is 16.

(a) Trace the first version of `sprintsNeeded` from this lesson with these inputs and state the value returned. [3 marks]
(b) Compare your answer with the total points divided by the velocity, and explain the difference. [2 marks]
--- solution
(a)

| i | points[i] | used + points[i] > 16? | sprints | used (after) |
|---|---|---|---|---|
| 0 | 8 | 8: no | 1 | 8 |
| 1 | 5 | 13: no | 1 | 13 |
| 2 | 5 | 18: yes | 2 | 5 |
| 3 | 3 | 8: no | 2 | 8 |
| 4 | 8 | 16: no | 2 | 16 |
| 5 | 2 | 18: yes | 3 | 2 |
| 6 | 6 | 8: no | 3 | 8 |

Returns **3** (B1 for the first three rows, B1 for the boundary at i = 4, where 16 is not greater than 16, B1 for the result).

(b) The total is 37 points, and $37/16 = 2.3125$, so at least $\lceil 2.3125 \rceil = 3$ sprints are needed (B1). Here the order-preserving plan achieves that lower bound, but it need not in general, because stories are never split and must be taken in priority order, so a sprint may be left partly empty (B1). The trace and both figures were checked by running the Python translation.
:::

::: example d3 | Risk exposure in the spiral model
In loop 1 of a spiral project, the team lists three risks:

| Risk | Probability | Loss if it happens |
|---|---|---|
| A: payment provider's interface cannot do what is needed | 0.4 | £50,000 |
| B: users find the interface confusing | 0.3 | £20,000 |
| C: the main server supplier goes out of business | 0.05 | £200,000 |

A £6,000 prototype of the payment link would reduce A's probability to 0.05. A £4,000 mock-up tested on users would reduce B's probability to 0.1.

(a) Calculate the risk exposure of each risk and rank them. [3 marks]
(b) Decide, with calculations, whether each risk-reduction activity is worth doing. [3 marks]
(c) Explain how this reflects the purpose of the spiral model. [2 marks]
--- solution
(a) Exposure = probability times loss. A: $0.4 \times 50{,}000 = £20{,}000$. B: $0.3 \times 20{,}000 = £6{,}000$. C: $0.05 \times 200{,}000 = £10{,}000$ (B2 for all three, B1 for one or two). Ranking: **A, C, B** (B1). Notice that C has the largest possible loss but not the largest exposure.

(b) Prototype for A: new exposure $0.05 \times 50{,}000 = £2{,}500$, a reduction of £17,500 for a cost of £6,000, so **worth doing**: it returns about 2.9 times its cost (B1). Mock-up for B: new exposure $0.1 \times 20{,}000 = £2{,}000$, a reduction of £4,000 for a cost of £4,000, so it **only breaks even** on these figures (B1); it might still be justified by benefits not counted here, such as better usability, but it is not justified by risk alone (B1).

(c) The spiral model puts risk analysis at the centre of each loop: the biggest risks are identified and reduced first, often by prototyping, while the project is cheap, so the team spends money where it removes the most risk and can stop the project early if a risk cannot be reduced (B1, B1).

All figures were checked by computation.
:::

::: example d3 | Evaluating a methodology (extended response)
A charity wants an online system for volunteers to sign up for shifts. The charity's manager has only a vague idea of what is needed, volunteers vary greatly in their computer skills, the budget is small, and the system must be running before a fundraising event in three months. A developer suggests the waterfall lifecycle.

Evaluate the suitability of the waterfall lifecycle for this project, and recommend a methodology. [9 marks]
--- solution
A strong answer (levels-marked; this would reach the top band):

The waterfall lifecycle completes each stage before the next, starting with a full requirements specification. This would give the charity clear documentation and a fixed plan, which helps a small organisation that may need a different developer to maintain the system later, and the staged structure would make the cost easy to agree in advance, important on a small budget.

However, the manager has only a vague idea of what is needed. Waterfall depends on getting the requirements right at the start; with vague requirements, the specification is likely to be wrong or incomplete, and because users see working software only at the end, the errors would be found during acceptance testing, close to the event. Changes then mean returning to analysis and repeating the stages, which the three-month deadline and small budget cannot absorb. Volunteers' varied computer skills make usability critical, but waterfall gives users little chance to try the interface before it is finished.

An iterative alternative fits better. Rapid application development would gather rough requirements in a short workshop with the manager and some volunteers, then build a prototype sign-up page within weeks; volunteers of different abilities could try it, and their feedback would shape each new prototype until it is good enough. Timeboxing would protect the event deadline by dropping lower-priority features (such as reminders) rather than moving the date. The drawbacks of RAD, weaker documentation and code that may be less efficient, matter less for a small system, and the charity would need to make volunteers available for feedback sessions, which is realistic for a charity with engaged volunteers.

Agile would also be reasonable, delivering a working sign-up system in the first sprints and adding features later, but its strengths overlap with RAD's here and RAD's focus on the interface suits the varied users best.

Conclusion: waterfall is unsuitable, mainly because the requirements are vague and usability is critical, so problems would surface too late to fix before the event. I recommend RAD, because repeated prototypes tested by volunteers will produce a usable system within the deadline, with the developer keeping a short written record of the final design to reduce the maintenance risk.

Marking: knowledge of waterfall's features and of an alternative; application to vagueness, users' skills, budget and deadline; a balanced evaluation with points on both sides; a justified recommendation.
:::

::: stretch | When should a spiral project stop?
At the end of loop 2 of a spiral project, the team estimates that completing the project will cost a further £120,000. If it succeeds, it will bring benefits worth £200,000; the team judges the chance of success to be 0.5, and if it fails the £120,000 is lost with no benefit. Money already spent cannot be recovered whatever is decided.

(a) Using expected values, should the team continue or stop now?

(b) For £10,000, the team can build a prototype in loop 3 that will reveal, before the £120,000 is spent, whether the project will succeed. Should it build the prototype? Calculate the expected value of the best plan.

(c) What is the most the team should be willing to pay for such a prototype?

(d) Explain why the money already spent plays no part in these calculations, and link your answers to the spiral model's claim that a project "can be stopped at the end of any loop".
--- solution
(a) Continuing: expected value $0.5 \times 200{,}000 - 120{,}000 = -£20{,}000$. Stopping: £0. Stopping is better on expected value, so without more information the team should stop.

(b) With the prototype, the team pays £10,000 and then learns the outcome. With probability 0.5 it learns the project will succeed and continues, gaining $200{,}000 - 120{,}000 = £80{,}000$; with probability 0.5 it learns it will fail and stops, gaining 0. Expected value: $0.5 \times 80{,}000 + 0.5 \times 0 - 10{,}000 = £30{,}000$. This beats both continuing blind (-£20,000) and stopping (£0), so the team should **build the prototype**.

(c) Without the prototype, the best plan is worth £0 (stop). With a free perfect prototype it is worth $0.5 \times 80{,}000 = £40{,}000$. So information is worth up to **£40,000**; any prototype costing less than that is worth building. (This is the expected value of perfect information.)

(d) The money already spent is a **sunk cost**: it is lost whether the team continues or stops, so it is the same in every option and cannot change which option is best. Including it ("we have spent too much to stop now") is a classic error in project management. The spiral model's value comes from exactly this kind of decision: each loop ends with a review in which the remaining cost, the chance of success and the benefit are re-estimated, and a cheap risk-reducing step (here, the prototype) can turn a project that should be stopped into one with positive value, or show that it should be stopped before the expensive loops.

All values were checked by computation.
:::

# Common mistakes
- **Describing waterfall as "you can never go back".** You can return, but only to the previous stage, and then must redo the stages below it.
- **Treating agile and extreme programming as rivals.** XP is one agile methodology; agile is the family.
- **Saying agile has no documentation or no planning.** It has less, and plans in short cycles; the manifesto values working software more than comprehensive documentation, not instead of all documentation.
- **Describing the spiral model without the word risk.** Risk analysis in every loop is its defining feature.
- **Confusing RAD prototypes with throwaway prototypes.** In RAD the prototype is refined until it becomes the final product.
- **Describing pair programming as "two people working together".** Say what each does: one writes the code, the other reviews it as it is written and they swap; the benefit is higher-quality code.
- **Writing generic advantages in a scenario question.** "Agile is flexible" earns little; "the charity's vague requirements can be refined after each sprint" earns the mark.
- **Missing the conclusion in an evaluate question.** The top band needs a justified recommendation.
- **Forgetting the client in agile and XP drawbacks.** Both depend on the client being available throughout.

# Exam technique
- **Learn each methodology as four lines**: how it works, two merits, two drawbacks, typical project. Then you can answer any short question and build any long one.
- **In scenario questions, underline the clues**: size, how clear the requirements are, risk, budget, deadline, client availability, documentation needs, importance of usability. Each clue points to a method, and each one you use is application.
- **For evaluate questions**, write: features of the scenario, merits of the method applied, drawbacks applied, comparison with an alternative, justified conclusion. Use the scenario's own words.
- **Name features precisely**: "user stories", "pair programming", "timeboxing", "sprint", "risk analysis", "prototype", "working version".
- **For algorithm traces**, draw a trace table with a column for each variable and a row for each change, and check boundary comparisons carefully (is it `>` or `>=`?).

# Board notes
- **OCR H446 and H046** 1.2.3(a) to (c): waterfall, agile methodologies, extreme programming, spiral model and rapid application development; their merits, drawbacks and when to use them; writing and following algorithms. Extended "evaluate" questions on a scenario are common.
- **AQA 7517** does not examine named methodologies in this way; it covers the stages of systems development (analysis, design, implementation, testing, evaluation) mainly through the NEA project, and mentions prototyping and agile approaches in that context.
- **Cambridge International 9618** covers the program development lifecycle with waterfall, iterative and rapid application development models, and their benefits and drawbacks.
- **University courses** (for example Cambridge Part IA Software and Security Engineering, and the Part IB group project) study these methods through real team projects, and add topics such as requirements engineering, the economics of software and how large projects fail.

# Connections
- **Testing (2.2 and the NEA).** Alpha, beta, black box and white box testing, test data, and test-driven development link directly to how each methodology tests.
- **Programming techniques and modular design (2.2).** Decomposing a problem into modules is what makes incremental delivery and team working possible.
- **Computational thinking (2.1).** Thinking ahead, abstraction and decomposition are exactly what the analysis and design stages do.
- **Linkers, loaders and libraries (1.2.2).** Separate compilation lets teams build and test modules independently, which every methodology relies on.
- **Legal, moral, cultural and ethical issues (1.5).** Feasibility studies include legal feasibility, and safety-critical systems raise ethical questions about how much testing and documentation is enough.
- **Algorithms (2.3).** Writing and following algorithms, trace tables and the properties of good algorithms continue there.

# Summary
- Every project involves **analysis, design, development, testing, implementation, evaluation and maintenance**; methodologies differ in order, repetition, user involvement and documentation.
- **Waterfall**: stages in sequence, each completed before the next, return only to the previous stage. Simple to manage, well documented; inflexible, users see software late, no risk analysis. Use when requirements are clear and stable, or documentation is essential.
- **RAD**: quick requirements from focus groups, prototypes refined by user feedback until one becomes the product, timeboxed. Fast, usable; weaker code quality and documentation, needs users' time. Small to medium, short deadline, interface-heavy.
- **Spiral**: repeated loops of objectives, **risk analysis**, development and planning; can stop at any loop. Manages risk; expensive, needs experts. Large, high-risk, high-budget.
- **Agile**: small increments of working software in short iterations, with continuous client feedback. Flexible; less documentation, needs client involvement. Small to medium with changing requirements.
- **Extreme programming**: agile with pair programming, an on-site customer, user stories, test-driven development, continuous integration, small releases and a 40-hour week. Very high quality and usability; costly pairing, needs a customer full time.
- Choose by: clarity of requirements, size, risk, client availability, documentation needs, budget and deadline.
- Good algorithms have defined valid and invalid inputs, correct outputs, handle invalid inputs, terminate and are clearly written; trace them with trace tables and test them with normal, boundary and invalid data.

# Sources
- OCR, A Level Computer Science H446 specification, section 1.2.3 Software development, points (a) to (c) (wording as listed in the 101computing.net index of H446/01 section 1.2).
- Physics and Maths Tutor, OCR A level Computer Science notes, 1.2.3 Software Development (advanced notes): stages, the five methodologies, the comparison table and the properties of good algorithms.
- Craig 'n' Dave, OCR A level H446 videos SLR6 "Development methodologies" parts 1 and 2, and the free H446 resources page.
- Isaac Computer Science (now Ada Computer Science), topic pages on software development methodologies.
- Winston W. Royce, "Managing the Development of Large Software Systems", Proceedings of IEEE WESCON, 1970.
- Barry W. Boehm, "A Spiral Model of Software Development and Enhancement", ACM SIGSOFT Software Engineering Notes, 1986 (and IEEE Computer, 1988), including risk exposure.
- *Manifesto for Agile Software Development*, agilemanifesto.org, 2001.
- Ken Schwaber and Jeff Sutherland, *The Scrum Guide*, 2020 edition (sprints of one month or less, the fifteen-minute daily scrum, the three roles).
- Kent Beck, *Extreme Programming Explained*, 1999 and second edition 2004 (values and practices).
- Laurent Bossavit, *The Leprechauns of Software Engineering*, 2015, chapters on the cost of defects.
- Harvard CS50x, notes on testing and debugging (for the habits behind test-driven development).

# Retrieval
Q: Describe the waterfall lifecycle in one sentence.
A: The stages are done in sequence, each completed and signed off before the next begins, with a return possible only to the previous stage.

Q: What does TELOS stand for in a feasibility study?
A: Technical, economic, legal, operational and schedule feasibility.

Q: What is the difference between alpha and beta testing?
A: Alpha testing is done in-house by the developers' team; beta testing is done by real users outside the company on a nearly finished version.

Q: What is the defining feature of the spiral model?
A: Risk analysis: in every loop, risks are identified and reduced (often by prototyping), and the project can be stopped at the end of any loop.

Q: How does RAD gather requirements and reach the final product?
A: Requirements are gathered quickly in focus groups; prototypes are refined from user feedback until the prototype becomes the final product.

Q: State the four values of the Agile Manifesto.
A: Individuals and interactions over processes and tools; working software over comprehensive documentation; customer collaboration over contract negotiation; responding to change over following a plan.

Q: In pair programming, what do the two programmers do?
A: The driver writes the code while the navigator reviews each line as it is written and thinks ahead; they swap roles frequently.

Q: What is the red, green, refactor cycle?
A: Test-driven development: write a failing test, write the simplest code that passes it, then improve the code's structure while keeping the tests passing.

Q: What is risk exposure?
A: The probability of a problem happening times the loss if it happens.

Q: Which methodology suits a large, high-budget project using unproven technology?
A: The spiral model.

Q: Give four properties of a good algorithm.
A: Defined valid and invalid inputs; correct output for every valid input; handles invalid input; always terminates (and clearly written and commented).

# Questions
::: q mcq d1 id=sdm-01 sec=1
What is a software development methodology?
- [ ] A programming language designed for large projects
- [x] A structured approach that defines the activities of a project, their order, who is involved and how change is handled
- [ ] A list of the bugs found during testing
- [ ] A program that automatically generates code from requirements
--- explanation
A methodology is a way of organising the work, not a language, a tool or a bug list. Code generators are sometimes used within RAD, but they are not a methodology.
:::

::: q mcq d1 id=sdm-02 sec=2 kind=detail
Which form of testing is carried out by a selection of real users outside the developing company, on a nearly finished version?
- [ ] Alpha testing
- [x] Beta testing
- [ ] White box testing
- [ ] Unit testing
--- explanation
Alpha testing is in-house. White box testing describes how tests are designed (using knowledge of the code), and unit testing tests individual modules, usually by developers.
:::

::: q mcq d2 id=sdm-03 sec=2 kind=detail
In a feasibility study using TELOS, what does the "O" stand for?
- [ ] Objective
- [ ] Output
- [x] Operational
- [ ] Optimisation
--- explanation
TELOS is technical, economic, legal, operational and schedule. Operational feasibility asks whether the system will work in practice for the organisation and its staff.
:::

::: q mcq d2 id=sdm-04 sec=2
Updating a stock system because a new tax law changes how VAT is calculated is an example of:
- [ ] corrective maintenance
- [x] adaptive maintenance
- [ ] perfective maintenance
- [ ] acceptance testing
--- explanation
Adaptive maintenance changes the system to cope with a changed environment, such as a new law. Corrective maintenance fixes bugs, perfective maintenance improves the system, and acceptance testing happens before handover.
:::

::: q mcq d1 id=sdm-05 sec=3
In the waterfall lifecycle, when a problem is found, the team:
- [ ] can never go back to an earlier stage
- [x] can return to the previous stage, then must work through the following stages again
- [ ] can jump straight to any stage and continue from there
- [ ] restarts the whole project with a new team
--- explanation
The waterfall model allows a return to the previous stage. A problem rooted further back means stepping back stage by stage, then redoing each stage below.
:::

::: q mcq d2 id=sdm-06 sec=3
Which project is best suited to the waterfall lifecycle?
- [ ] A new social app whose features will be decided by what users like
- [x] Replacing a well-understood payroll system whose rules are fixed and must be fully documented
- [ ] A prototype game to test whether an idea is fun
- [ ] A start-up product with a two-person team and daily customer contact
--- explanation
Waterfall suits clear, stable requirements and a need for documentation. The others have uncertain or changing requirements, where iterative methods are better.
:::

::: q mcq d2 id=sdm-07 sec=3 kind=detail
Why is there an irony in tracing the waterfall model to Winston Royce's 1970 paper?
- [ ] Royce invented agile methods in the same paper
- [x] Royce drew the strictly sequential model in order to criticise it, recommending iteration and customer involvement
- [ ] Royce's paper was about hardware, not software
- [ ] Royce called it the spiral model
--- explanation
Royce described the simple sequential version as risky and recommended building a pilot version and involving the customer. The name "waterfall" came later.
:::

::: q numeric d2 id=sdm-08 sec=4 answer=81 tol=0
In the lesson's model, the cost of fixing an error multiplies by 3 for each stage it survives. An error costs 1 unit to fix at stage 1 (analysis). How many units does it cost to fix if found at stage 5?
--- explanation
Cost at stage s is 3^(s - 1), so at stage 5 it is 3^4 = 81 units.
:::

::: q mcq d2 id=sdm-09 sec=4 kind=detail
What is the difference between an evolutionary prototype and a throwaway prototype?
- [ ] An evolutionary prototype is built on paper; a throwaway prototype is coded
- [x] An evolutionary prototype is refined until it becomes the final system; a throwaway prototype is discarded after it has been used to learn
- [ ] They are the same thing
- [ ] A throwaway prototype is used only in waterfall
--- explanation
Both can be coded. RAD typically uses evolutionary prototypes; the spiral model often uses throwaway prototypes to resolve risks.
:::

::: q mcq d1 id=sdm-10 sec=5
In rapid application development, the final product is usually:
- [ ] written from scratch after all the prototypes are thrown away
- [x] the last prototype, refined repeatedly from user feedback until it meets the requirements
- [ ] produced by a separate team that never sees the prototypes
- [ ] delivered only after a full written specification is signed off
--- explanation
RAD's prototypes are evolutionary: feedback shapes each new version until it is good enough to become the product.
:::

::: q mcq d2 id=sdm-11 sec=5 kind=detail
In RAD, what does "timeboxing" mean?
- [ ] Recording how long each programmer works
- [x] Giving each cycle a fixed deadline, and dropping lower-priority features rather than moving the deadline
- [ ] Testing how fast the program runs
- [ ] Limiting the working week to 40 hours
--- explanation
Timeboxing fixes the time and lets scope flex, often using MoSCoW priorities. The 40-hour week is an XP practice.
:::

::: q mcq d2 id=sdm-12 sec=6
What happens in the risk quadrant of each loop of the spiral model?
- [ ] The code is written and tested
- [ ] The users are trained
- [x] Alternatives are evaluated and the main risks are identified and reduced, often by prototyping
- [ ] The documentation is printed
--- explanation
Identifying and resolving risks is what distinguishes the spiral model. Development and testing happen in the third quadrant.
:::

::: q numeric d2 id=sdm-13 sec=6 answer=15000 tol=0
A risk has a probability of 0.25 of happening and would cost £60,000 if it did. What is its risk exposure in pounds?
--- explanation
Risk exposure = probability × loss = 0.25 × 60,000 = £15,000.
:::

::: q mcq d3 id=sdm-14 sec=6 kind=detail
A £5,000 prototype would reduce a risk's probability from 0.3 to 0.1. The loss if the risk happens is £20,000. On risk exposure alone, is the prototype worth building?
- [ ] Yes, it reduces exposure by £6,000
- [x] No, it reduces exposure by £4,000, which is less than its £5,000 cost
- [ ] Yes, because any reduction in risk is worth paying for
- [ ] No, because the exposure increases
--- explanation
Exposure falls from 0.3 × 20,000 = £6,000 to 0.1 × 20,000 = £2,000, a reduction of £4,000. That is less than the £5,000 cost. £6,000 is the original exposure, not the reduction.
:::

::: q mcq d1 id=sdm-15 sec=7
Which is one of the four values of the Agile Manifesto?
- [ ] Comprehensive documentation over working software
- [x] Responding to change over following a plan
- [ ] Contract negotiation over customer collaboration
- [ ] Processes and tools over individuals and interactions
--- explanation
The other three options reverse the manifesto's values. It values individuals and interactions, working software, customer collaboration and responding to change more than their counterparts.
:::

::: q numeric d2 id=sdm-16 sec=7 answer=9 tol=0
A Scrum team has a product backlog of 130 story points and a velocity of 16 points per sprint. Assuming its velocity stays constant, how many whole sprints will it need to finish the backlog?
--- explanation
130 / 16 = 8.125, and a part sprint still has to be run, so 9 sprints.
:::

::: q mcq d2 id=sdm-17 sec=7 kind=detail
In Scrum, who decides the order of the items in the product backlog?
- [ ] The Scrum master
- [x] The product owner
- [ ] The most senior developer
- [ ] The users, by vote at the daily scrum
--- explanation
The product owner represents the client and orders the backlog. The Scrum master supports the process; the daily scrum is a fifteen-minute coordination meeting for the developers.
:::

::: q mcq d1 id=sdm-18 sec=8
In extreme programming, pair programming means:
- [ ] two programmers write the same code separately and the better version is kept
- [x] two programmers share one computer: one writes the code while the other reviews it as it is written, swapping roles frequently
- [ ] a programmer works with a tester who writes tests afterwards
- [ ] programmers work in pairs of shifts so the work continues day and night
--- explanation
Pair programming is continuous review at one computer. XP also limits working hours, so round-the-clock shifts are the opposite of its sustainable pace.
:::

::: q mcq d2 id=sdm-19 sec=8 kind=detail
In test-driven development, what is written first for each new piece of functionality?
- [ ] The documentation
- [ ] The code, followed by tests
- [x] An automated test that fails, before the code that makes it pass
- [ ] The user manual
--- explanation
Red, green, refactor: first a failing test, then the simplest passing code, then an improvement to its structure with the tests still passing.
:::

::: q mcq d2 id=sdm-20 sec=8
Which is a genuine drawback of extreme programming?
- [ ] It produces low-quality code
- [ ] Users are never consulted
- [x] It needs a customer representative available throughout and pays two programmers for each task
- [ ] It cannot respond to changing requirements
--- explanation
XP's code quality and customer involvement are strengths, and it handles change well. Its costs are the paired programmers and the full-time customer representative.
:::

::: q mcq d2 id=sdm-21 sec=9
A small charity needs a simple website within four weeks; its staff are unsure what it should look like but are happy to try versions. Which methodology fits best?
- [ ] Waterfall, because documentation is essential
- [ ] Spiral, because the project is high risk with a large budget
- [x] RAD, because a short deadline, unclear requirements and willing users suit quick prototypes refined by feedback
- [ ] None, because methodologies are only for large projects
--- explanation
Nothing suggests heavy documentation needs or high risk with a large budget. Small projects benefit from a methodology too.
:::

::: q mcq d3 id=sdm-22 sec=9
Which pairing of project feature and methodology is NOT a good match?
- [ ] Requirements fixed by law and extensive audit needs: waterfall
- [ ] Untested technology, large budget: spiral
- [x] Client unavailable after the first meeting: extreme programming
- [ ] Changing requirements, client available: agile
--- explanation
XP needs a customer representative in the team throughout, so an unavailable client is a strong reason not to use it. The other three are textbook matches.
:::

::: q numeric d2 id=sdm-23 sec=10 answer=5 tol=0
Using the first version of `sprintsNeeded` from the lesson, what value is returned for `points = [6, 6, 6, 6, 6]` and `velocity = 11`?
--- explanation
Each time a second story is tried, used + 6 = 12 > 11, so a new sprint starts. Each sprint holds one story of 6 points, giving 5 sprints. (With a velocity of 13, two stories fit per sprint and the answer would be 3.) Checked by running the Python translation.
:::

::: q mcq d2 id=sdm-24 sec=10 kind=detail
The first version of `sprintsNeeded` returns 3 for `points = [20, 3]` with `velocity = 15`. What is the fault?
- [ ] The loop never terminates
- [x] It counts an empty first sprint and allows a story larger than the velocity, which is invalid input it should reject
- [ ] It returns the total points instead of sprints
- [ ] Nothing: 3 is correct
--- explanation
On the first story, 0 + 20 > 15 increments `sprints` before anything is in sprint 1, and the 20-point story then overfills sprint 2. The improved version returns -1 for any story larger than the velocity.
:::

::: q mcq d2 id=sdm-25 sec=11
In a nine-mark "evaluate the suitability of this methodology" question, what does the top mark band require that a list of general advantages lacks?
- [ ] More advantages
- [x] Application to the scenario's details, a balanced argument and a justified conclusion
- [ ] A diagram of the methodology
- [ ] Definitions of every methodology in the specification
--- explanation
Levels-marked questions reward knowledge applied to the scenario, weighed on both sides, ending in a supported recommendation. Extra unapplied points or definitions add little.
:::

::: q written d2 id=sdm-26 sec=8 marks=4
Describe two features of extreme programming and explain how each benefits the project.
--- markscheme
- Pair programming: one programmer writes code while the other reviews it as it is written (B1) so errors are caught immediately / higher-quality code / knowledge shared (B1)
- Customer representative / end user is part of the team (B1) so requirements are clarified as needed / high usability (B1)
- Test-driven development: tests written before code (B1) so every feature is tested / regression errors caught (B1)
- Short iterations / small frequent releases producing a working version (B1) so feedback is frequent and the customer always has usable software (B1)
- 40-hour week / sustainable pace (B1) so programmers are not tired and make fewer errors (B1)
- Requirements as user stories; continuous integration; refactoring (B1 each with benefit, max 4)
--- model
One feature is pair programming: two programmers work at one computer, one writing the code and the other reviewing each line as it is written, swapping roles often. This means errors are spotted immediately, so the code is of higher quality. A second feature is that a representative of the customer works as part of the team, writing user stories and answering questions every day. This means requirements are clarified as soon as they are needed, so the software matches what users actually want and has high usability.
:::

::: q written d2 id=sdm-27 sec=6 marks=4
Describe the spiral model and explain one situation where it would be appropriate.
--- markscheme
- Iterative: the project goes through repeated loops / cycles (B1)
- Each loop includes determining objectives / analysing requirements, identifying and resolving risks, development and testing, and evaluation / planning the next loop (B1)
- Focus on risk analysis / risks reduced often by prototyping, and the project can be stopped at the end of a loop if risks are too great (B1)
- Appropriate for large, high-risk / expensive projects / using new technology / large budget, with a justified example (B1)
--- model
In the spiral model the project goes round a series of loops. In each loop the team determines the objectives for that loop, identifies the main risks and reduces them, for example by building a prototype, develops and tests the next part of the product, and then evaluates it and plans the next loop. Because risks are analysed in every loop, the project can be stopped early if a risk cannot be reduced. It would be appropriate for a large, expensive project using new technology, such as control software for a new type of medical scanner, where failure would be very costly and the budget can pay for expert risk analysis.
:::

::: q written d3 id=sdm-28 sec=9 marks=6
A university is commissioning a new student records system. It must follow strict data protection laws, will be used for at least fifteen years, and must link to several existing systems. Different departments disagree about some of the features they want. Discuss whether the university should use an agile methodology or the waterfall lifecycle.
--- markscheme
- Agile: copes with changing / disputed requirements, as priorities can be revisited each iteration and departments can see working software (B1)
- Agile: early working increments let departments give feedback and resolve disagreements with real software (B1)
- Agile drawback: less documentation, a problem for a fifteen-year system and for demonstrating legal compliance (B1)
- Agile drawback: needs constant client involvement, hard with many departments; cost and end date harder to fix (B1)
- Waterfall: documentation and sign-off support legal compliance, long-term maintenance and the integration design (B1)
- Waterfall drawback: disputed requirements must be settled up front, and errors found late are expensive (B1)
- Justified conclusion, e.g. a hybrid: thorough up-front analysis and design of compliance and integration, then agile iterations for departmental features (B1, max 6)
--- model
The departments' disagreement suggests the requirements are not settled, which favours agile: features can be built in short iterations and shown to the departments, so disputes are resolved by trying real software, and priorities can be changed between sprints. However, agile produces less documentation, which is a serious drawback for a system that must be maintained for fifteen years and must show compliance with data protection law, and it needs constant involvement from the client, which is hard to arrange across many departments.

The waterfall lifecycle would produce full documentation and formal sign-off at each stage, supporting legal compliance, the careful design of links to existing systems and long-term maintenance. But it requires the departments to agree all requirements at the start, and any misunderstanding would only be found when the system is nearly finished, when changes are expensive.

On balance, I would recommend a hybrid: a waterfall-style analysis and design of the parts that must be fixed and documented (data protection, the data model and the integration with existing systems), followed by agile iterations to build and refine the departmental features with regular feedback. This gives the documentation and legal assurance the university needs while still handling the disputed requirements.
:::
