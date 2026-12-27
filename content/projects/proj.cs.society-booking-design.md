---
id: proj.cs.society-booking-design
title: System design: event booking for a university society network
kind: mini
subject: cs
track: uni
topics: uni.system-design-and-scalability.requirements-capacity-estimation-and-trade-offs, uni.system-design-and-scalability.caching-load-balancing-and-cdns, uni.system-design-and-scalability.replication-sharding-and-consistency, uni.system-design-and-scalability.api-design
hours: 5
github: no
updated: 2026-12-27
---
# Scenario
The students' union of a large university wants one booking system for all 400 of its societies. Most of the year traffic is quiet, but a few events (the freshers' ball, the African-Caribbean Society's annual show, the careers fair) sell out in minutes, and last year's system crashed and double-sold 300 tickets. You have been asked to produce the design before anyone writes code.

# Requirements
Functional:
- Students sign in with their university account, browse events, and book or cancel tickets.
- Society committees create events with a capacity, price (free or paid) and optional waiting list.
- No event may ever be oversold, including under heavy concurrent demand.
- Booked students receive a ticket with a QR code that door staff scan offline.

Non-functional:
- 40,000 students; about 2,000 bookings on a normal day.
- Peak: 8,000 students trying to book a 600-ticket event in the first 60 seconds of release.
- p95 page load under 500 ms on normal days; the booking request must complete or fail clearly within 3 seconds at peak.
- Availability target: 99.5% per month, and no data loss for confirmed bookings.

# Constraints and resources
- Budget: under £150 per month of cloud spend outside peaks, with short peaks allowed to cost more.
- Team: three student developers who know Python or JavaScript, part time.
- Payments go through an external provider; you never store card details.
- UK GDPR applies to student data.

# Users
Students on phones (most traffic), society committees on laptops, door staff on cheap phones with poor signal, and the union's one IT officer who must be able to run the system.

# Deliverables
A design document of 1,500 to 2,500 words containing: back-of-the-envelope capacity estimates with working; an architecture diagram (hand drawn is fine) with every component explained; the data model; the API for booking and cancellation; how you prevent overselling, with the exact mechanism; how peaks are handled; failure modes and what the user sees in each; and a short section of trade-offs you deliberately accepted. Paste the document into the project page.

# Success metrics
- Overselling is impossible under your design, and you can explain why under concurrent requests.
- Capacity estimates are within a sensible order of magnitude and drive real decisions.
- The design fits the budget and the team, rather than a large company's.

# How you will be critiqued
- Requirements and estimates: the design starts from the numbers, states assumptions, and shows the arithmetic for request rates, storage and peak load.
- Correctness under concurrency: the oversell-prevention mechanism is precise (for example a conditional update, row lock or reservation with expiry) and survives retries, timeouts and double clicks.
- Appropriateness: components are justified by the requirements, and the design is not over-engineered for a three-person team and a £150 budget.
- Failure handling: every external dependency has a failure story, including payments, the database and poor signal at the door.
- Trade-off reasoning: alternatives are named and the choices are defended, not just listed.
- Communication: the document and diagram could be handed to a new developer.

# Questions a reviewer will ask
- Walk me through two students clicking "book" for the last ticket at the same millisecond. What happens, step by step?
- What happens if the payment provider confirms payment but your server crashes before recording it?
- Why did you choose that database, and what would make you change your mind?
- How does the door scanner work with no signal, and how do you stop a screenshot of a ticket being used twice?
- Which part of your design would you cut first if the budget halved?

# Hints
- Separate "reserve a ticket for 10 minutes" from "confirm after payment".
- A queue or virtual waiting room in front of a hot event turns a stampede into a line.
- Signed QR codes can be verified offline with a public key.

# Stretch
Add a fair lottery mode for oversubscribed events, and explain how you would prove to a sceptical student that it is fair.

# References
- Martin Kleppmann, Designing Data-Intensive Applications, chapters on transactions and replication.
- Cambridge Part IB Concurrent and Distributed Systems course materials.
