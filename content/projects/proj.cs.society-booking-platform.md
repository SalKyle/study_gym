---
id: proj.cs.society-booking-platform
title: Major project: build and load-test the society booking platform
kind: major
subject: cs
track: uni
topics: uni.system-design-and-scalability.requirements-capacity-estimation-and-trade-offs, uni.system-design-and-scalability.replication-sharding-and-consistency, uni.system-design-and-scalability.reliability-observability-and-slos, uni.system-design-and-scalability.api-design, uni.databases-and-data-management.transactions-and-concurrency-control, uni.programming-and-software-enginee.testing-debugging-and-verification
hours: 60
github: yes
updated: 2026-12-27
---
# Scenario
Your design from the mini project "System design: event booking for a university society network" has been approved. Now build it. This is a real engineering project with real users in mind: you will ship a working system, prove it meets its targets with measurements rather than claims, and document it well enough that someone else could run it after you leave. It should be the strongest software project on your GitHub.

# Requirements
Functional (must have):
- Sign-in (email magic link or OAuth with a test provider is acceptable).
- Committees create events with capacity, optional waiting list and release time.
- Students browse, book, cancel and join waiting lists; a cancellation offers the ticket to the next person on the waiting list automatically.
- Tickets are signed QR codes; a door-staff page scans and verifies them offline and prevents the same ticket being admitted twice once back online.
- An admin view showing bookings per event and a simple audit log.

Non-functional (must be measured and reported):
- **Correctness under load**: zero oversold tickets across at least 20 load-test runs of a sell-out release.
- **Peak**: 5,000 simulated users attempting to book 600 tickets within 60 seconds; every request completes or fails with a clear message within 3 seconds.
- **Latency**: p95 under 300 ms for browse pages at 50 requests per second sustained.
- **Reliability**: an availability target of 99.5% with a written error budget; the system survives a restart of the application server during a release without losing confirmed bookings.
- **Accessibility**: WCAG 2.2 AA on the student pages, checked with an automated tool plus a manual keyboard-only pass.
- **Security**: no secrets in the repository, input validation on every endpoint, rate limiting on booking, and dependency scanning in CI.

# Constraints and resources
- Budget: £0 to £10 per month. Free tiers only (for example a free Postgres tier, a free container host, GitHub Actions).
- Time: about 60 hours across 6 to 8 weeks.
- Stack: your choice, but you must justify it against at least one alternative.
- Data: synthetic users and events only; never real student data.

# Users
Students on phones with patchy signal, society committees on laptops, door staff on cheap Android phones, and one non-specialist IT officer who has to deploy updates by following your README.

# Deliverables
- A GitHub repository with: the application, automated tests (unit, integration, and a concurrency test that tries to oversell), a CI pipeline that runs tests and security checks on every push, infrastructure or deployment instructions, and a seed script for demo data.
- `DESIGN.md`: the final architecture, what changed from your mini-project design and why.
- `RESULTS.md`: load-test method, raw numbers, graphs of latency percentiles and error rates, and an honest account of every target you met or missed.
- `RUNBOOK.md`: how to deploy, roll back, rotate keys and respond to the three most likely incidents.
- A two-minute screen recording of the system working, linked from the README.
- Paste a summary, the repository link and your RESULTS headline numbers into the project page.

# Milestones
1. Week 1 to 2: data model, booking transaction with a passing oversell test, CI running.
2. Week 3 to 4: full user flows, tickets, waiting list, deployment on free tier.
3. Week 5: load testing, profiling and fixes.
4. Week 6: accessibility, security review, documentation, recording.
5. Weeks 7 to 8: buffer, polish and the written retrospective.

# Success metrics
Every non-functional target above has a number next to it in RESULTS.md, measured by a method a reviewer could repeat. Missing a target honestly, with analysis of why, scores better than claiming one without evidence.

# How you will be critiqued
- Correctness and concurrency: overselling is impossible by construction, proven by tests that genuinely race requests, and the explanation in DESIGN.md is precise.
- Measured performance: load tests are realistic and repeatable, results are reported as percentiles with method, and bottlenecks found were actually diagnosed and fixed.
- Engineering quality: clear code structure, meaningful tests, CI, sensible error handling, and no secrets or dead code in the repository.
- Fit to constraints: the system genuinely runs within the budget and can be operated by the described IT officer.
- Security and accessibility: the listed protections are present and evidenced, not just mentioned.
- Documentation and communication: README, DESIGN, RESULTS and RUNBOOK let a stranger understand, run and maintain the system.
- Reflection: the retrospective identifies real mistakes and what you would do differently.

# Questions a reviewer will ask
- Show me the test that tries to oversell. How confident are you that it would catch a race condition?
- Your p95 latency: measured from where, under what load, with what data volume?
- What was the slowest part of the system before you optimised it, and how did you find out?
- What happens if the free database tier pauses or hits its connection limit during a release?
- If this had 400,000 students instead of 40,000, which three things would break first?

# Hints
- Make the booking a single conditional database statement (or a transaction with a row lock) and test it with many concurrent clients before building anything else.
- Use a load-testing tool such as k6 or Locust, and record the machine and network you tested from.
- Free tiers have connection limits: a connection pool matters more than raw speed.

# Stretch
Add a virtual waiting room that admits users in batches at release time, and show with measurements how it changes error rates and fairness.

# References
- Martin Kleppmann, Designing Data-Intensive Applications.
- Google, Site Reliability Engineering, chapters on SLOs and error budgets.
- W3C, WCAG 2.2 quick reference.
