---
id: proj.maths.planar-graphs
title: Major project: Euler's formula, planarity and colouring, written up as a paper
kind: major
subject: maths
track: uni
topics: uni.mathematics-for-cs-mit-6-1200-st.graph-theory, uni.mathematics-for-cs-mit-6-1200-st.proof-methods-and-well-ordering, afm.proof.proof-by-induction, cam1.discrete-mathematics.proof-techniques-induction-and-strong-induction
hours: 30
github: yes
updated: 2026-12-27
---
# Scenario
Euler's formula $V - E + F = 2$ for connected planar graphs is one of the most beautiful results in mathematics, and it leads quickly to deep consequences: that $K_5$ and $K_{3,3}$ cannot be drawn without crossings, that every planar graph has a vertex of degree at most 5, and that every planar map can be coloured with five colours. Your task is to replicate this body of results as a short mathematical paper, proving everything yourself to the standard of a good undergraduate dissertation, and publishing it on GitHub as a LaTeX document with a companion program.

# Background you need
A graph is planar if it can be drawn in the plane with no edges crossing; a particular crossing-free drawing is a plane embedding, and it divides the plane into regions called faces, including one unbounded outer face. Euler's formula links the counts of vertices, edges and faces of any connected plane graph, and the striking fact is that the answer does not depend on how the graph is drawn. From that single identity, a counting argument about how many edges can surround each face gives an upper bound on the number of edges a planar graph can have, and that bound is strong enough to rule out $K_5$ and $K_{3,3}$ and to force a vertex of small degree. The small-degree vertex is the engine of every colouring proof in this project: remove it, colour the rest by induction, and put it back. The four colour theorem needs far more than this, which is why its proof required a computer.

# Requirements
1. Definitions: give precise definitions of graph, connected, planar graph, plane embedding, face and degree. State clearly which facts you take as given (for example the Jordan curve theorem) and why.
2. Prove Euler's formula for connected plane graphs, by induction on the number of edges. Then give a second, different proof (for example via spanning trees and the dual graph) and compare the two.
3. Derive $E \le 3V - 6$ for simple planar graphs with $V \ge 3$, and $E \le 2V - 4$ when there are no triangles. Use these to prove that $K_5$ and $K_{3,3}$ are not planar.
4. Prove that every simple planar graph has a vertex of degree at most 5.
5. Prove the six colour theorem, then the five colour theorem (Kempe chains). Explain precisely why Kempe's argument fails for four colours, with reference to Heawood's 1890 counterexample to Kempe's proof.
6. Write a program (Python) that takes a planar graph, checks Euler's formula on a given embedding, and colours it with at most five colours using the algorithm implicit in your proof. Test it on at least ten graphs, including polyhedra and random planar graphs.
7. A final section on what lies beyond: the four colour theorem and its computer-assisted proof, Kuratowski's theorem, and one open question you find interesting, each described accurately with references.

# Constraints and resources
LaTeX (Overleaf is fine), Python with NetworkX for the companion program, and the library lessons on proof and graph theory. Sources must be cited; proofs must be your own words and your own arguments, not copied.

# Users
The reader is a Cambridge Director of Studies or an admissions tutor reading your portfolio: expert, busy, and looking for rigour and clarity.

# Deliverables
- A public or private GitHub repository containing `paper.tex`, the compiled `paper.pdf` (8 to 15 pages), the Python package with tests, and a README explaining how to build and run everything.
- A one-page abstract and summary pasted into the project page, with the repository link.

# Milestones
1. Week 1: definitions and both proofs of Euler's formula drafted.
2. Week 2: inequalities, non-planarity of $K_5$ and $K_{3,3}$, degree lemma.
3. Week 3: six and five colour theorems; the Kempe error explained.
4. Week 4: program, tests, final section, editing and LaTeX polish.

# Success metrics
- Every theorem stated precisely and proved completely, with dependencies clear.
- The program's output agrees with the theory on every test case.
- A specialist reading the paper finds no mathematical errors.

# How you will be critiqued
- Mathematical correctness: every proof is valid, complete and free of hidden assumptions; induction is set up properly with the right hypothesis.
- Precision of definitions and statements: terms are defined before use and theorems state their hypotheses exactly (for example "simple", "connected", $V \ge 3$).
- Depth and insight: the two proofs of Euler's formula are genuinely compared, and the account of why Kempe's argument fails shows understanding, not just citation.
- Exposition and structure: the paper reads like real mathematics, with motivation, clear structure, good notation and correct LaTeX.
- Software and reproducibility: the program is correct, tested, documented and connects clearly to the proofs.
- Scholarship: sources are cited accurately and the "beyond" section is factually correct.

# Questions a reviewer will ask
- In your inductive proof of Euler's formula, what happens when the edge you remove is a bridge? How did you handle it?
- Where exactly does your proof of $E \le 3V - 6$ use the fact that the graph is simple?
- Why does the five colour proof need Kempe chains while the six colour proof does not?
- What does your program do if it is given a non-planar graph?
- What did you take as given without proof, and could your argument be made fully rigorous?

# Hints
- Count face-edge incidences: each face has at least 3 edges on its boundary, and each edge borders at most 2 faces.
- For the five colour theorem, remove a vertex of degree at most 5 and argue about its neighbours' colours.

# Stretch
Prove Euler's formula for graphs embedded on a torus ($V - E + F = 0$) for a family of examples, and use it to show that $K_7$ embeds on the torus but $K_8$ does not.

# References
- Diestel, Graph Theory, chapter 4 (planar graphs).
- Wilson, Four Colours Suffice.
- MIT 6.1200 Mathematics for Computer Science, chapters on graphs.
