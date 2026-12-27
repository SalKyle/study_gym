---
id: uni.mathematics-for-cs-mit-6-1200-st.graph-theory
title: Graph theory
version: 1
updated: 2026-12-27
minutes: 150
---
# Objectives
- Define simple graphs, degree, walks, paths, cycles, connectivity, trees, bipartite graphs, colourings, matchings and planar graphs precisely, and recognise the standard families $K_n$, $C_n$, $P_n$, $K_{m,n}$ and the hypercube $Q_d$.
- Prove and apply the handshaking lemma, and use double counting and the pigeonhole principle on graphs.
- Prove that $R(3,3) = 6$ (the friends and strangers theorem).
- Decide whether two graphs are isomorphic, using invariants to prove that they are not.
- Prove that $(A^k)_{ij}$ counts walks of length $k$, and use it to count walks and triangles.
- Prove the equivalent characterisations of trees, including that a tree on $n$ vertices has $n - 1$ edges.
- Prove that a graph is bipartite if and only if it has no odd cycle, and that every graph can be coloured with $\Delta + 1$ colours.
- State and prove Hall's marriage theorem and apply it.
- Prove Euler's theorem on Euler circuits, and contrast it with the Hamiltonian cycle problem.
- Prove Euler's formula $v - e + f = 2$, deduce $e \le 3v - 6$, and show that $K_5$ and $K_{3,3}$ are not planar.

# Prerequisites
- *Proof methods and well-ordering* (this unit): contradiction, the well-ordering principle and induction, all used constantly below.
- Basic set notation, and the binomial coefficient $\binom{n}{2} = \tfrac12 n(n-1)$.
- Matrix multiplication (for the section on adjacency matrices).

# Why graphs are everywhere in computer science
A **graph** is the simplest possible model of a set of things and the connections between them. That is why it turns up in almost every part of computer science. A road network is a graph (junctions and roads), and so is the internet (routers and links), a social network (people and friendships), a program's control flow (basic blocks and jumps), a set of tasks with dependencies, a molecule, a circuit, the states of a game, a database schema and the "who calls whom" structure of a large codebase. When you design an algorithm for any of these, you are really designing an algorithm on a graph, and the theorems in this lesson tell you what is possible before you write a line of code.

Some examples of the payoff:

- **Scheduling exams** so that no student has two at once is colouring a graph: vertices are exams, edges join exams that share a student, and colours are time slots. The minimum number of slots is the chromatic number.
- **Assigning students to projects**, or jobs to machines, is finding a matching in a bipartite graph. Hall's theorem tells you exactly when a complete assignment exists.
- **Routing a delivery van along every street once** is an Euler circuit problem, which is easy; visiting every *house* once is a Hamiltonian cycle problem, which is NP-complete. Recognising which one you have is worth a great deal.
- **Laying out a circuit board** without crossing wires is a planarity question, and Euler's formula gives quick proofs that some layouts are impossible.

In university courses, graph theory is the second big block of discrete mathematics after proof. MIT 6.1200 (the text by Lehman, Leighton and Meyer) devotes Chapter 10 to directed graphs, Chapter 12 to simple graphs and Chapter 13 to planar graphs. Stanford CS103 has a sequence of graph lectures culminating in the pigeonhole principle and Ramsey theory. Cambridge introduces graph algorithms in Part IA Algorithms and builds on the theory in later years; Oxford, Imperial and the leading Chinese, Japanese and German programmes all have an equivalent first-year unit. Graph theory is also the foundation for the algorithms courses (breadth-first search, Dijkstra, minimum spanning trees, network flow), which assume every definition and theorem here.

This lesson is about the **mathematics**: definitions, theorems and proofs. Algorithms appear only where they *are* the proof, as with breadth-first search and bipartiteness. The style of proof matters as much as the facts: graph theory is the best training ground there is for induction on the number of vertices or edges, double counting, extremal arguments ("take a longest path") and contradiction.

# Definitions and the standard families
**Definition.** A **simple graph** $G$ is a pair $(V, E)$ where $V$ is a non-empty set of **vertices** (also called nodes) and $E$ is a set of **edges**, each edge being a set $\{u, v\}$ of two *distinct* vertices. We write the edge as $uv$ or $u$–$v$, say $u$ and $v$ are **adjacent** (or neighbours), and say the edge is **incident** to $u$ and $v$.

The word "simple" rules out two things: **loops** (an edge from a vertex to itself, impossible because the two endpoints must be distinct) and **multiple edges** (two edges joining the same pair, impossible because $E$ is a set). Graphs that allow these are called **multigraphs**. In a **directed graph** (digraph) each edge is an ordered pair $(u, v)$, an arrow from $u$ to $v$; MIT's Chapter 10 treats these, and they are the right model for one-way streets, web links and task dependencies. Unless stated otherwise, "graph" in this lesson means a finite simple undirected graph.

We usually write $n = |V|$ for the number of vertices and $m = |E|$ for the number of edges (MIT writes $|V(G)|$ and $|E(G)|$).

The **degree** of a vertex $v$, written $\deg(v)$, is the number of edges incident to it, which in a simple graph is the number of neighbours. A vertex of degree 0 is **isolated**; a vertex of degree 1 is a **leaf** (or pendant vertex). $\Delta(G)$ and $\delta(G)$ are the maximum and minimum degrees. A graph is **$k$-regular** if every vertex has degree $k$.

**The standard families.** You must know these by name and know their vertex and edge counts instantly.

- The **complete graph** $K_n$: $n$ vertices, every pair adjacent. It has $\binom{n}{2} = \tfrac12 n(n - 1)$ edges and is $(n-1)$-regular. $K_3$ is a triangle.
- The **empty graph** $\overline{K_n}$: $n$ vertices, no edges.
- The **path** $P_n$: vertices $v_1, \ldots, v_n$ with edges $v_1v_2, v_2v_3, \ldots, v_{n-1}v_n$. It has $n - 1$ edges. (Some books index paths by the number of edges instead; always check.)
- The **cycle** $C_n$ ($n \ge 3$): a path plus the edge $v_nv_1$. It has $n$ edges and is 2-regular.
- The **complete bipartite graph** $K_{m,n}$: vertex set split into a part of size $m$ and a part of size $n$, with every vertex in one part adjacent to every vertex in the other and no edges inside a part. It has $mn$ edges.
- The **hypercube** $Q_d$: vertices are the $2^d$ bit strings of length $d$, with two strings adjacent when they differ in exactly one bit. It is $d$-regular, so by the handshaking lemma below it has $d \cdot 2^d / 2 = d\,2^{d-1}$ edges: $Q_3$, the cube, has 8 vertices and 12 edges. Hypercubes are the wiring pattern of some parallel computers and appear in coding theory.
- The **Petersen graph**: 10 vertices, 15 edges, 3-regular. It is the counterexample to a remarkable number of plausible conjectures, and we will meet it several times.

A **subgraph** of $G$ is a graph whose vertices and edges are subsets of $G$'s. An **induced subgraph** on a set $S \subseteq V$ keeps *every* edge of $G$ with both ends in $S$. The **complement** $\overline{G}$ has the same vertices, with $uv$ an edge exactly when it is not an edge of $G$; so $G$ and $\overline{G}$ together have $\binom{n}{2}$ edges.

**How many graphs are there?** On a fixed set of $n$ labelled vertices there are $\binom{n}{2}$ possible edges, and each is either present or absent, so there are $2^{\binom{n}{2}}$ labelled graphs: 8 on 3 vertices, 64 on 4, 1,024 on 5. This is a first taste of the counting lesson, and of how fast graph problems grow: brute force over all graphs on even 10 vertices means $2^{45}$ cases.

**Pause and predict.** How many edges does $K_{4,6}$ have, and how many does $Q_4$ have? (Answer: $4 \times 6 = 24$; and $4 \times 2^3 = 32$.)

# Degrees, the handshaking lemma and the pigeonhole principle
**Handshaking lemma.** In any graph, the sum of the degrees is twice the number of edges:
$$\sum_{v \in V} \deg(v) = 2|E|.$$

*Proof (double counting).* Count the set of pairs $(v, e)$ where $v$ is a vertex and $e$ an edge incident to $v$. Counting by vertices, vertex $v$ is in $\deg(v)$ such pairs, so the total is $\sum_v \deg(v)$. Counting by edges, each edge has exactly two endpoints, so it is in exactly 2 pairs, and the total is $2|E|$. The two counts are of the same set, so they are equal. $\blacksquare$

This style of proof, **double counting** (counting one set in two ways), is one of the most useful in discrete mathematics, and you should reach for it whenever a statement equates two sums.

**Corollary.** Every graph has an even number of vertices of odd degree.

*Proof.* Split the degree sum into the sum over even-degree vertices and the sum over odd-degree vertices. The total is $2|E|$, which is even, and the even-degree part is even, so the odd-degree part is even. A sum of odd numbers is even only if there is an even number of terms. $\blacksquare$

So there is no graph with degrees $3, 3, 3, 3, 3$: five odd degrees. And at a party, the number of people who shook an odd number of hands is even, which is where the lemma gets its name.

**Degree sequences.** The **degree sequence** of a graph lists its degrees in non-increasing order. A sequence is **graphical** if some simple graph has it. The handshaking lemma gives one necessary condition (even sum), and there are others: no degree can exceed $n - 1$, and, for example, $(3, 3, 3, 1)$ has even sum but is not graphical, since the three vertices of degree 3 must each be adjacent to all three other vertices, forcing the fourth vertex to have degree 3, not 1. The **Havel–Hakimi** test decides the question completely: delete the largest degree $d$, subtract 1 from the next $d$ degrees, re-sort and repeat; the sequence is graphical exactly when this ends with all zeros (and never produces a negative number or asks for more vertices than remain).

**The pigeonhole principle** says that if more than $k$ objects are put into $k$ boxes, some box receives at least two. The generalised version: if $N$ objects go into $k$ boxes, some box receives at least $\lceil N/k \rceil$. Stanford's CS103 uses it to prove the following.

**Theorem (the party theorem).** Every graph with at least two vertices has two vertices of the same degree.

*Proof.* Let the graph have $n \ge 2$ vertices. Each degree lies in $\{0, 1, \ldots, n - 1\}$: $n$ possible values for $n$ vertices, so pigeonhole does not yet apply. But the values 0 and $n - 1$ cannot both occur: a vertex of degree $n - 1$ is adjacent to every other vertex, so no vertex is isolated. So the degrees take at most $n - 1$ distinct values, and with $n$ vertices, two share a degree. $\blacksquare$

Notice the shape: the obvious count gives $n$ boxes for $n$ pigeons, just failing; a small structural observation removes one box. Many pigeonhole proofs work exactly like this, and the creative step is always choosing the boxes.

# Friends and strangers: a first Ramsey theorem
**Theorem.** In any group of six people, there are three who are mutual friends or three who are mutual strangers.

In graph language: colour every edge of $K_6$ red (friends) or blue (strangers). Then there is a **monochromatic triangle**, a triangle whose three edges have the same colour.

*Proof.* Pick any vertex $v$. It has 5 edges, each red or blue, so by the generalised pigeonhole principle at least $\lceil 5/2 \rceil = 3$ of them have the same colour; say (by symmetry) that $vx$, $vy$, $vz$ are red. Now look at the triangle $xyz$. If any of its edges, say $xy$, is red, then $vxy$ is a red triangle. Otherwise all three of $xy$, $yz$, $zx$ are blue, and $xyz$ is a blue triangle. Either way there is a monochromatic triangle. $\blacksquare$

The phrase "say, by symmetry" is legitimate here because swapping the names of the colours turns the blue case into the red case; you should still state it explicitly, as above.

**Six is the smallest such number.** Colour $K_5$ with the edges of a pentagon (a 5-cycle) red and the edges of the inner pentagram (the other 5-cycle) blue. Each colour class is a 5-cycle, and a 5-cycle contains no triangle, so there is no monochromatic triangle. So five people do not suffice.

The smallest $N$ such that every red/blue colouring of $K_N$ contains a red $K_s$ or a blue $K_t$ is the **Ramsey number** $R(s, t)$; we have just proved $R(3, 3) = 6$. Ramsey's theorem says these numbers always exist, but they are fiendishly hard to compute: $R(4, 4) = 18$ is known, while for $R(5, 5)$ only bounds are known (it lies between 43 and 46). The underlying message, "complete disorder is impossible", reappears in computer science in lower bounds and in the analysis of data structures.

**Pause and predict.** By brute force over all $2^{15} = 32{,}768$ colourings of $K_6$, a computer finds that every colouring has at least **two** monochromatic triangles, not just one. Can you see why one is not the true minimum? (The stretch problem proves it.)

# Isomorphism: when are two graphs the same?
Two drawings can look completely different and yet represent the same graph with the vertices renamed. The formal notion is:

**Definition.** Graphs $G_1 = (V_1, E_1)$ and $G_2 = (V_2, E_2)$ are **isomorphic**, written $G_1 \cong G_2$, if there is a bijection $f : V_1 \to V_2$ such that for all $u, v \in V_1$,
$$uv \in E_1 \iff f(u)f(v) \in E_2.$$
Such an $f$ is an **isomorphism**: it preserves adjacency *and* non-adjacency.

To prove two graphs **are** isomorphic, exhibit the bijection and check every edge (and check that the edge counts match, so that no edge of $G_2$ is missed). To prove they are **not**, find an **invariant**, a property preserved by every isomorphism, on which they differ. Useful invariants:

- the number of vertices and the number of edges;
- the degree sequence;
- the number of triangles, or of cycles of each length;
- connectivity and the number of connected components;
- being bipartite (no odd cycles), being planar, the chromatic number;
- the degrees of the neighbours of each vertex (for example, "the two vertices of degree 3 are adjacent").

Agreement on invariants never proves isomorphism, only disagreement proves non-isomorphism. Two examples show why the degree sequence is not enough:

- $C_6$ and two disjoint triangles, $K_3 + K_3$, are both 2-regular on 6 vertices, but $C_6$ is connected and $K_3 + K_3$ is not.
- $K_{3,3}$ and the **triangular prism** (two triangles with corresponding vertices joined) are both 3-regular on 6 vertices with 9 edges. But the prism contains a triangle and $K_{3,3}$ does not (it is bipartite, and the next sections show bipartite graphs have no odd cycles).

There are 64 labelled graphs on 4 vertices but only **11** isomorphism classes ("unlabelled graphs"); on 5 vertices, 1,024 labelled graphs fall into 34 classes. No efficient algorithm is known that decides isomorphism for all graphs, though in 2015 László Babai announced a quasi-polynomial-time algorithm, a major result; the problem is not believed to be NP-complete.

# Walks, paths, connectivity and adjacency matrices
**Definitions.** A **walk** of length $k$ from $u$ to $v$ is a sequence of vertices $u = v_0, v_1, \ldots, v_k = v$ in which each consecutive pair $v_{i-1}v_i$ is an edge. The length counts edges, not vertices. A walk may repeat vertices and edges. A **path** is a walk with no repeated vertex. A walk is **closed** if $v_0 = v_k$. A **cycle** is a closed walk of length at least 3 whose vertices $v_0, \ldots, v_{k-1}$ are distinct (MIT's book counts cycles as the same up to the starting point and direction). A **trail** is a walk with no repeated *edge*.

**Lemma (walks contain paths).** If there is a walk from $u$ to $v$, there is a path from $u$ to $v$, and the shortest walk from $u$ to $v$ is a path.

*Proof by well-ordering.* The set of lengths of walks from $u$ to $v$ is a non-empty set of non-negative integers, so it has a least element; let $W = v_0 \ldots v_k$ be a walk of that minimum length. If $W$ repeated a vertex, $v_i = v_j$ with $i < j$, we could cut out the section between them to get $v_0 \ldots v_i v_{j+1} \ldots v_k$, a walk from $u$ to $v$ of length $k - (j - i) < k$, contradicting minimality. So $W$ has no repeated vertex: it is a path. $\blacksquare$

This "cut out the loop" argument is one to remember; it will be used again for odd cycles.

**Connectivity.** Vertices $u$ and $v$ are **connected** if there is a walk (equivalently, a path) between them. "Is connected to" is an equivalence relation (reflexive via the walk of length 0, symmetric by reversing, transitive by joining walks), and its equivalence classes are the **connected components**. A graph is **connected** if it has exactly one component. The **distance** $d(u, v)$ is the length of a shortest path.

**Lemma.** A graph with $n$ vertices and $m$ edges has at least $n - m$ components. In particular a connected graph on $n$ vertices has at least $n - 1$ edges.

*Proof.* Start with the $n$ vertices and no edges: $n$ components. Add the edges one at a time. Each edge either joins two different components into one (reducing the count by one) or lies inside one component (no change). So after $m$ edges there are at least $n - m$ components. $\blacksquare$

**Adjacency matrices.** Number the vertices $1, \ldots, n$. The **adjacency matrix** $A$ is the $n \times n$ matrix with $A_{ij} = 1$ if $ij$ is an edge and 0 otherwise. For a simple undirected graph it is symmetric with zeros on the diagonal, and row $i$ sums to $\deg(i)$.

**Theorem.** For every $k \ge 1$, $(A^k)_{ij}$ is the number of walks of length $k$ from $i$ to $j$.

*Proof by induction on $k$.* For $k = 1$, a walk of length 1 from $i$ to $j$ is just an edge, and there is one exactly when $A_{ij} = 1$. Suppose the claim holds for $k$. A walk of length $k + 1$ from $i$ to $j$ consists of a walk of length $k$ from $i$ to some vertex $l$, followed by an edge $lj$. For each $l$ there are $(A^k)_{il}$ choices of the first part and $A_{lj}$ (0 or 1) choices of the final edge, so the number of such walks is
$$\sum_{l = 1}^{n} (A^k)_{il} A_{lj} = (A^k A)_{ij} = (A^{k+1})_{ij},$$
which is the definition of matrix multiplication. $\blacksquare$

**Worked numerically.** Take the "paw" graph: a triangle on vertices 1, 2, 3 with a pendant vertex 4 joined to 3. Then
$$A = \begin{pmatrix} 0&1&1&0\\ 1&0&1&0\\ 1&1&0&1\\ 0&0&1&0 \end{pmatrix}, \quad A^2 = \begin{pmatrix} 2&1&1&1\\ 1&2&1&1\\ 1&1&3&0\\ 1&1&0&1 \end{pmatrix}, \quad A^3 = \begin{pmatrix} 2&3&4&1\\ 3&2&4&1\\ 4&4&2&3\\ 1&1&3&0 \end{pmatrix}.$$
The diagonal of $A^2$ is the degree sequence (a closed walk of length 2 goes out along an edge and straight back), and $(A^2)_{34} = 0$ because 3 and 4 have no common neighbour. Each triangle gives 6 closed walks of length 3 (3 starting points, 2 directions), so the number of triangles is $\operatorname{tr}(A^3)/6 = (2 + 2 + 2 + 0)/6 = 1$. The same calculation for $K_4$ gives $\operatorname{tr}(A^3) = 24$, so $K_4$ has 4 triangles, one for each choice of 3 of its 4 vertices.

You can check such calculations in Python:

```python
import numpy as np

A = np.array([[0, 1, 1, 0],
              [1, 0, 1, 0],
              [1, 1, 0, 1],
              [0, 0, 1, 0]])
A3 = np.linalg.matrix_power(A, 3)
print(A3)
print("triangles:", np.trace(A3) // 6)   # 1
```

The theorem also gives a test for connectivity: $i$ and $j$ are connected exactly when $(I + A)^{n-1}$ has a non-zero $(i, j)$ entry, since any path has length at most $n - 1$. In practice breadth-first search, below, is far faster.

# Trees
**Definition.** A graph is **acyclic** if it has no cycle. A **tree** is a connected acyclic graph. A **forest** is an acyclic graph, so its components are trees. A **spanning tree** of a connected graph $G$ is a subgraph that is a tree and contains every vertex of $G$.

Trees are the most important graphs in computer science: file systems, parse trees, search trees, heaps, decision trees, the tree of recursive calls of a program, and the shortest-path trees found by BFS and Dijkstra are all trees.

**Lemma (leaves).** Every tree with at least two vertices has at least two leaves.

*Proof (extremal argument).* Let $P = v_0 v_1 \ldots v_k$ be a longest path in the tree $T$ (one exists because $T$ is finite, and $k \ge 1$ because $T$ is connected with at least two vertices, so has an edge). Suppose $v_0$ had a neighbour $w$ other than $v_1$. If $w$ is on $P$, say $w = v_i$ with $i \ge 2$, then $v_0 v_1 \ldots v_i v_0$ is a cycle, impossible in a tree. If $w$ is not on $P$, then $w v_0 v_1 \ldots v_k$ is a longer path, contradicting the choice of $P$. So $\deg(v_0) = 1$, and by the same argument $\deg(v_k) = 1$. These are two different leaves. $\blacksquare$

**Theorem.** A tree with $n$ vertices has exactly $n - 1$ edges.

*Proof by induction on $n$.* A tree with 1 vertex has 0 edges. Suppose every tree with $n$ vertices has $n - 1$ edges, and let $T$ be a tree with $n + 1 \ge 2$ vertices. By the lemma, $T$ has a leaf $v$. Removing $v$ and its one edge leaves a graph $T'$ that is still acyclic (removing things cannot create a cycle) and still connected (a path between two other vertices never passes through a leaf, since entering and leaving a vertex needs two edges). So $T'$ is a tree with $n$ vertices and, by hypothesis, $n - 1$ edges. Hence $T$ has $n$ edges. $\blacksquare$

**Theorem (characterisations of trees).** For a graph $T$ with $n$ vertices, the following are equivalent:
1. $T$ is connected and acyclic (a tree);
2. $T$ is connected and has $n - 1$ edges;
3. $T$ is acyclic and has $n - 1$ edges;
4. between every two vertices of $T$ there is exactly one path;
5. $T$ is connected, but removing any edge disconnects it ("minimally connected");
6. $T$ is acyclic, but adding any new edge creates a cycle ("maximally acyclic").

*Proof of the key implications.* (1 ⇒ 2) is the theorem above. (2 ⇒ 1): if a connected graph with $n - 1$ edges had a cycle, removing an edge of the cycle would keep it connected (any path using that edge can go round the rest of the cycle instead), giving a connected graph with $n - 2$ edges, contradicting the lemma that a connected graph needs at least $n - 1$ edges. (3 ⇒ 1): an acyclic graph with $c$ components is a forest of $c$ trees with $n_1, \ldots, n_c$ vertices, so it has $\sum (n_i - 1) = n - c$ edges; with $n - 1$ edges, $c = 1$. (1 ⇔ 4): existence of a path is connectivity; if there were two different paths between $u$ and $v$, following one out and the other back (and cutting out repeated sections, as in the walks lemma) would produce a cycle, and conversely a cycle gives two paths between any two of its vertices. (5) and (6) follow similarly and are left for practice. $\blacksquare$

The counting fact behind (3 ⇒ 1) is worth remembering in its own right: **a forest with $n$ vertices and $c$ components has $n - c$ edges.**

**Every connected graph has a spanning tree.** Take a connected subgraph containing every vertex with the *fewest* edges (well-ordering again). If it had a cycle, removing a cycle edge would keep it connected with fewer edges. So it is acyclic: a spanning tree. Algorithmically, breadth-first or depth-first search from any vertex builds one, using the edge along which each vertex is first discovered.

::: viz graph algo=dfs start=A | Depth-first search on a connected graph with 8 vertices and 10 edges. Step through and keep a tally of the edge along which each new vertex is first reached. You will collect exactly 7 such edges, $n - 1$ for $n = 8$: they form a spanning tree, and the 3 edges never used are the ones that would close cycles.
A-B
A-C
B-D
C-D
B-E
D-F
E-F
E-G
F-H
G-H
:::

**How many spanning trees?** **Cayley's formula** says $K_n$ has $n^{n-2}$ spanning trees (equivalently, there are $n^{n-2}$ labelled trees on $n$ vertices): 3 for $n = 3$, 16 for $n = 4$, 125 for $n = 5$. The cleanest proof is a bijection with sequences of length $n - 2$ from $\{1, \ldots, n\}$ (**Prüfer codes**): repeatedly remove the leaf with the smallest label and record its neighbour. The general tool, Kirchhoff's **matrix-tree theorem**, counts spanning trees of any graph as a determinant; it belongs to a later course.

**Pause and predict.** A forest has 20 vertices and 16 edges. How many components does it have? (Answer: $20 - 16 = 4$.)

# Bipartite graphs and colouring
**Definition.** A graph is **bipartite** if its vertices can be split into two sets $L$ and $R$ (the **parts**) so that every edge has one end in $L$ and one in $R$. Examples: $K_{m,n}$; every tree; every even cycle; every hypercube $Q_d$ (split by the parity of the number of 1s: changing one bit changes the parity). Bipartite graphs model two kinds of thing, such as students and projects, jobs and machines, or users and films.

**Theorem (König).** A graph is bipartite if and only if it has no cycle of odd length.

This is the hardest idea in the lesson, so here it is two ways: first as a proof, then as an algorithm you can watch.

*Proof.* (⇒) Suppose $G$ is bipartite with parts $L$ and $R$, and let $v_0 v_1 \ldots v_{k-1} v_0$ be a cycle. Each edge switches side, so the vertices alternate $L, R, L, R, \ldots$; returning to $v_0$ after $k$ steps means switching side an even number of times, so $k$ is even.

(⇐) Suppose $G$ has no odd cycle. It is enough to two-colour each connected component separately, so assume $G$ is connected. Fix a vertex $r$ and let
$$L = \{v : d(r, v) \text{ is even}\}, \qquad R = \{v : d(r, v) \text{ is odd}\}.$$
Suppose, for contradiction, that some edge $uw$ has both ends on the same side, so $d(r, u)$ and $d(r, w)$ have the same parity. Take a shortest path from $r$ to $u$, the edge $uw$, and a shortest path from $w$ back to $r$. This is a closed walk of length $d(r, u) + 1 + d(r, w)$, which is odd (same parity plus same parity is even, plus 1 is odd). Now use the lemma below: every closed walk of odd length contains an odd cycle. This contradicts the assumption. So every edge goes between $L$ and $R$, and $G$ is bipartite. $\blacksquare$

**Lemma.** Every closed walk of odd length contains (uses the vertices and edges of) an odd cycle.

*Proof by strong induction on the length $k$.* A closed walk of length 1 is impossible in a simple graph, and a closed walk of length 3 is a triangle. Let $W = v_0 v_1 \ldots v_k$ with $v_k = v_0$ and $k$ odd. If no vertex repeats except $v_0 = v_k$, then $W$ is itself an odd cycle. Otherwise some $v_i = v_j$ with $0 \le i < j \le k$ and $(i, j) \ne (0, k)$. Split $W$ at that vertex into two closed walks, $v_i \ldots v_j$ of length $j - i$ and the rest, of length $k - (j - i)$. Their lengths add to the odd number $k$, so one of them is odd, and it is shorter than $k$; by the induction hypothesis it contains an odd cycle. $\blacksquare$

**The algorithm (breadth-first search).** The proof is an algorithm. Run BFS from $r$: it discovers vertices in layers, layer $i$ being the vertices at distance $i$. Colour even layers one colour and odd layers the other. Every edge joins two vertices whose layers differ by at most 1 (if $u$ is in layer $i$, its neighbours are reached by layer $i + 1$). An edge between consecutive layers is fine; an edge **inside** a layer joins two vertices of the same colour and reveals an odd cycle. So BFS decides bipartiteness in time linear in the size of the graph.

::: viz graph algo=bfs start=A | Breadth-first search from A. Step through and write down each vertex's layer: A is in layer 0, B and C in layer 1, D and E in layer 2, F and G in layer 3, H in layer 4. Now check every edge: each joins consecutive layers, so even layers {A, D, E, H} and odd layers {B, C, F, G} form the two parts. Then imagine adding the edge C-F: F would join layer 2, the edges D-F and E-F would sit inside layer 2, and A-B-D-F-C-A is a 5-cycle.
A-B
A-C
B-D
C-D
B-E
D-F
E-F
E-G
F-H
G-H
:::

Here is the same idea in Python. It returns a two-colouring or an edge inside a layer.

```python
from collections import deque

def two_colour(adj, root):
    colour = {root: 0}
    queue = deque([root])
    while queue:
        u = queue.popleft()
        for w in adj[u]:
            if w not in colour:
                colour[w] = 1 - colour[u]
                queue.append(w)
            elif colour[w] == colour[u]:
                return None, (u, w)       # odd cycle through this edge
    return colour, None

edges = "AB AC BD CD BE DF EF EG FH GH".split()
adj = {}
for u, w in edges:
    adj.setdefault(u, []).append(w)
    adj.setdefault(w, []).append(u)
print(two_colour(adj, "A"))   # a valid colouring: A, D, E, H get 0
adj["C"].append("F"); adj["F"].append("C")
print(two_colour(adj, "A"))   # (None, an edge inside a layer)
```

**Colouring.** A **proper $k$-colouring** assigns one of $k$ colours to each vertex so that adjacent vertices get different colours. The **chromatic number** $\chi(G)$ is the least $k$ for which one exists. So $G$ is bipartite exactly when $\chi(G) \le 2$. Some values: $\chi(K_n) = n$; $\chi(C_n)$ is 2 for even $n$ and 3 for odd $n$; the Petersen graph has $\chi = 3$; the wheel with a hub joined to a 5-cycle has $\chi = 4$ (the rim needs 3 colours and the hub, adjacent to all of them, a fourth).

Lower bounds come from structure: if $G$ contains $K_k$ then $\chi(G) \ge k$, and if $G$ contains an odd cycle then $\chi(G) \ge 3$. Upper bounds come from constructions:

**Theorem.** Every graph satisfies $\chi(G) \le \Delta(G) + 1$.

*Proof (greedy colouring).* List the vertices in any order and colour them one at a time, giving each the smallest colour not already used by its neighbours. When vertex $v$ is coloured, at most $\deg(v) \le \Delta$ of its neighbours have colours, so at least one of the colours $1, \ldots, \Delta + 1$ is free. $\blacksquare$

Greedy colouring can be very bad if the order is unlucky. Take $K_{4,4}$ minus a perfect matching (vertices $a_1, \ldots, a_4$ and $b_1, \ldots, b_4$, with $a_i b_j$ an edge exactly when $i \ne j$). It is bipartite, so $\chi = 2$, but greedy colouring in the order $a_1, b_1, a_2, b_2, \ldots$ uses 4 colours. Deciding whether $\chi(G) \le 3$ is NP-complete, so no efficient exact algorithm is expected; the scheduling and register-allocation problems that reduce to colouring are solved in practice with heuristics.

# Matchings and Hall's theorem
**Definition.** A **matching** in a graph is a set of edges no two of which share a vertex. A matching **covers** (or saturates) the vertices it touches. A **perfect matching** covers every vertex.

In a bipartite graph with parts $L$ and $R$, we often want a matching that covers all of $L$: every student gets a distinct project, every job a distinct machine. For a set $S \subseteq L$, write $N(S)$ for the set of vertices in $R$ adjacent to at least one vertex of $S$.

**An obvious obstacle.** If some set $S$ of students is interested, between them, in fewer than $|S|$ projects, the students in $S$ cannot all be given distinct projects. For example, with $L = \{a, b, c, d\}$, $R = \{1, 2, 3, 4\}$ and acceptable pairs $a$: 1, 2; $b$: 1; $c$: 1, 2; $d$: 2, 3, 4, the set $S = \{a, b, c\}$ has $N(S) = \{1, 2\}$, only 2 projects for 3 students. So there is no matching covering $L$; the best possible matching has size 3 (for example $a2$, $b1$, $d3$).

The remarkable fact is that this obvious obstacle is the *only* one.

**Hall's marriage theorem.** A bipartite graph with parts $L$ and $R$ has a matching covering $L$ if and only if
$$|N(S)| \ge |S| \quad \text{for every } S \subseteq L. \qquad \text{(Hall's condition)}$$

*Proof.* (⇒) If a matching covers $L$, the vertices of $S$ are matched to $|S|$ distinct vertices, all in $N(S)$, so $|N(S)| \ge |S|$.

(⇐) By strong induction on $|L|$. If $|L| = 1$, Hall's condition says the single vertex has a neighbour; match it. Now let $|L| = k \ge 2$ and assume the theorem for all smaller $L$. There are two cases.

*Case 1: there is slack everywhere.* Suppose $|N(S)| \ge |S| + 1$ for every non-empty proper subset $S \subsetneq L$. Pick any edge $xy$ with $x \in L$ (one exists by Hall's condition for $\{x\}$), match $x$ to $y$, and delete both. In the remaining graph, any non-empty $S \subseteq L \setminus \{x\}$ has lost at most one neighbour (namely $y$), so it still has at least $|S| + 1 - 1 = |S|$ neighbours. By the induction hypothesis the remaining $k - 1$ vertices of $L$ can be matched, and adding $xy$ covers $L$.

*Case 2: some set is tight.* Suppose some non-empty proper subset $S_0 \subsetneq L$ has $|N(S_0)| = |S_0|$. The subgraph on $S_0 \cup N(S_0)$ satisfies Hall's condition (subsets of $S_0$ have all their neighbours in $N(S_0)$), and $|S_0| < k$, so by induction $S_0$ can be matched into $N(S_0)$, using all of $N(S_0)$. Now consider the graph on $(L \setminus S_0) \cup (R \setminus N(S_0))$. For $T \subseteq L \setminus S_0$, let $N'(T)$ be its neighbours outside $N(S_0)$. Then
$$|N'(T)| + |N(S_0)| = |N(T \cup S_0)| \ge |T| + |S_0|,$$
using Hall's condition for $T \cup S_0$ in the original graph. Since $|N(S_0)| = |S_0|$, this gives $|N'(T)| \ge |T|$: Hall's condition holds in the second graph. It has fewer than $k$ vertices on the left, so by induction $L \setminus S_0$ can be matched into $R \setminus N(S_0)$. The two matchings use disjoint vertices, and together they cover $L$. $\blacksquare$

**Another way to see it.** The proof above is short but non-constructive in feel. The algorithmic view: start with any matching and look for an **augmenting path**, a path that starts at an unmatched vertex of $L$, ends at an unmatched vertex of $R$, and alternates between non-matching and matching edges. Swapping the edges along it increases the matching by one. If no augmenting path exists from an unmatched $x \in L$, the set $S$ of vertices of $L$ reachable from $x$ by alternating paths turns out to violate Hall's condition: every vertex of $N(S)$ is matched to a vertex of $S \setminus \{x\}$, so $|N(S)| = |S| - 1$. This is the idea behind the Hopcroft–Karp algorithm and, more generally, network flow, both met in the algorithms courses.

**A classic application.** *Every $d$-regular bipartite graph with $d \ge 1$ has a perfect matching.* This is Worked example 5.

MIT's Chapter 12 also presents the **stable matching** problem (Gale–Shapley), where the question is not whether a matching exists but whether one exists that no pair would both prefer to abandon. That is treated with the algorithms in the Algorithms unit.

# Euler circuits and Hamiltonian cycles
In 1736 Euler solved the problem of the seven bridges of Königsberg: can you walk through the city crossing each bridge exactly once and return to your start? Modelled as a multigraph with the four land masses as vertices and the bridges as edges, the degrees are 5, 3, 3 and 3. Euler showed the walk is impossible, and his argument founded graph theory.

**Definitions.** An **Euler trail** is a trail (no repeated edge) that uses every edge exactly once. An **Euler circuit** is a closed Euler trail. A graph with an Euler circuit is **Eulerian**.

**Theorem (Euler).** A connected graph has an Euler circuit if and only if every vertex has even degree.

*Proof.* (⇒) Follow the circuit. Each time it passes through a vertex it uses two edges at that vertex, one in and one out, and the start and end at the same vertex also pair up. Every edge is used exactly once, so every degree is a sum of 2s, hence even.

(⇐) Suppose $G$ is connected with every degree even (and has at least one edge). Let $W$ be a **longest** trail in $G$ (trails have length at most $|E|$, so one exists).

*Step 1: $W$ is closed.* Suppose $W$ starts at $u$ and ends at $v \ne u$. Each time $W$ passes through $v$ in the middle it uses 2 edges at $v$, and it ends at $v$ using 1 more, so $W$ uses an odd number of the edges at $v$. Since $\deg(v)$ is even, some edge at $v$ is unused, and appending it gives a longer trail, a contradiction. So $u = v$.

*Step 2: $W$ uses every edge.* Suppose some edge is not in $W$. Since $G$ is connected, some unused edge $xy$ has an endpoint $x$ on $W$ (otherwise the vertices of $W$ and the rest would be disconnected). Because $W$ is closed, we can rotate it to start and end at $x$, and then follow it by the edge $xy$. This is a trail longer than $W$, a contradiction. So $W$ is an Euler circuit. $\blacksquare$

**Corollary.** A connected graph has an Euler trail that is not closed if and only if it has exactly two vertices of odd degree, and the trail must start at one and end at the other. (Add an edge, or a new vertex adjacent to both, between the two odd vertices, apply the theorem, then remove it.)

So Königsberg, with four odd vertices, has neither an Euler circuit nor an Euler trail. $K_n$ is Eulerian exactly when $n$ is odd (degree $n - 1$ even), $K_{m,n}$ exactly when $m$ and $n$ are both even, and $Q_d$ exactly when $d$ is even. The proof gives a linear-time algorithm (Hierholzer's): walk until stuck, then splice in detours from vertices with unused edges.

**Hamiltonian cycles.** A **Hamiltonian cycle** visits every *vertex* exactly once and returns to the start. The definitions look symmetrical, but the theory is not. There is no known simple criterion; deciding whether a graph is Hamiltonian is NP-complete, and the travelling salesman problem builds on it. There are useful sufficient conditions, such as **Dirac's theorem**: a graph on $n \ge 3$ vertices in which every vertex has degree at least $n/2$ is Hamiltonian. And the Petersen graph, though 3-regular, connected and highly symmetric, has no Hamiltonian cycle (it does have a Hamiltonian path).

This contrast is one of the first places students meet the boundary between easy and hard problems: change "every edge once" to "every vertex once" and a linear-time problem becomes one for which no polynomial algorithm is known.

# Planar graphs and Euler's formula
A graph is **planar** if it can be drawn in the plane with no two edges crossing (edges drawn as curves meeting only at shared endpoints). A planar drawing (a **plane graph**) divides the plane into regions called **faces**, one of which, the **outer face**, is unbounded. A cube drawn flat has 6 faces: 5 bounded quadrilaterals and the outer one.

**Euler's formula.** For any connected plane graph with $v$ vertices, $e$ edges and $f$ faces,
$$v - e + f = 2.$$

::: viz steps | A proof of Euler's formula by induction on the number of edges. Step through, and notice that the only two moves are "the graph is a tree" and "delete an edge on a cycle".
**Set-up.** We prove, by strong induction on $e$, that every connected plane graph with $e$ edges satisfies $v - e + f = 2$. Fix $e$ and assume the result for every connected plane graph with fewer edges.
--- step
**Case 1: the graph is a tree.** A tree has $e = v - 1$ edges and, having no cycle, encloses no region: only the outer face, so $f = 1$. Then $v - e + f = v - (v - 1) + 1 = 2$. (This includes the base case, a single vertex with $v = 1$, $e = 0$, $f = 1$.)
--- step
**Case 2: the graph has a cycle.** Pick an edge $xy$ on a cycle. A cycle drawn in the plane is a closed curve, which separates the plane into an inside and an outside (the Jordan curve theorem), so the faces on the two sides of $xy$ are **different** faces.
--- step
**Delete the edge.** Removing $xy$ keeps the graph connected (the rest of the cycle still joins $x$ to $y$) and merges the two faces on either side of $xy$ into one. So the new plane graph has $v' = v$, $e' = e - 1$ and $f' = f - 1$.
--- step
**Apply the hypothesis.** The new graph has fewer edges, so $v' - e' + f' = 2$, that is $v - (e - 1) + (f - 1) = 2$, which simplifies to $v - e + f = 2$. $\blacksquare$
--- step
**Check numerically.** The cube: $8 - 12 + 6 = 2$. The octahedron: $6 - 12 + 8 = 2$. A single cycle $C_n$: $n - n + 2 = 2$ (inside and outside). If the graph has $c$ components, the same proof gives $v - e + f = 1 + c$.
:::

**Bounding the edges.** Suppose $G$ is a connected simple plane graph with $v \ge 3$ vertices. Walk around the boundary of each face and count edges; call the count the **degree** of the face. Each edge borders at most two faces, and is counted twice in total (once from each side, or twice from the same face if it sticks into a face, as a tree edge does), so the face degrees sum to $2e$. In a simple graph with $v \ge 3$, every face has degree at least 3 (a face bounded by 1 or 2 edges would need a loop or a double edge). So
$$3f \le 2e.$$
Substituting $f = 2 - v + e$ from Euler's formula: $3(2 - v + e) \le 2e$, which gives
$$e \le 3v - 6.$$
The bound holds for disconnected planar graphs too (add edges to connect them first; that only increases $e$).

**$K_5$ is not planar.** It has $v = 5$ and $e = 10$, but $3v - 6 = 9 < 10$.

**$K_{3,3}$ is not planar.** Here $e = 9 \le 3 \cdot 6 - 6 = 12$, so the first bound does not help. But $K_{3,3}$ is bipartite, so it has no odd cycle, and in particular no triangle: every face has degree at least 4. Then $4f \le 2e$, and substituting as before,
$$e \le 2v - 4 \quad \text{for triangle-free planar graphs with } v \ge 3,$$
while $K_{3,3}$ has $e = 9 > 2 \cdot 6 - 4 = 8$. This is the "three utilities" puzzle: three houses cannot each be joined to gas, water and electricity without crossings.

::: viz plot x=0:12 y=0:60 | Compare the number of edges of the complete graph $K_n$ (the curve) with the planar maximum $3n - 6$ (the line). Move along the n axis: at n = 4 they are equal (K4 is planar, with 6 edges), and from n = 5 the curve is above the line (10 > 9), so no complete graph on 5 or more vertices is planar. Drag the girth slider g (it snaps to whole numbers) from 3 to 5 to see the stronger bound g(n - 2)/(g - 2) for graphs with no cycle shorter than g: with g = 5 and n = 10 the line gives about 13.3, below the Petersen graph's 15 edges.
y = x*(x - 1)/2
y = 3*x - 6
y = floor(g)*(x - 2)/(floor(g) - 2)
param g = 3 [3, 6.9]
:::

The general version is: if every cycle has length at least $g$ (the **girth** is at least $g$), then $g f \le 2e$, and so $e \le \dfrac{g}{g - 2}(v - 2)$. With $g = 3$ this is $3v - 6$, with $g = 4$ it is $2v - 4$, and with $g = 5$ it shows the Petersen graph is not planar (Worked example 4).

**Kuratowski's theorem** (stated, not proved here) says these two are the only obstacles: a graph is planar if and only if it contains no subdivision of $K_5$ or $K_{3,3}$ (a subdivision replaces edges by paths). Linear-time planarity tests exist.

**Colouring planar graphs.** Since $e \le 3v - 6$, the average degree $2e/v$ is less than 6, so **every planar graph has a vertex of degree at most 5**. This gives the **six colour theorem** by induction on $v$: remove a vertex $x$ of degree at most 5, six-colour the rest by the induction hypothesis (a subgraph of a planar graph is planar), and give $x$ a colour not used by its at most 5 neighbours. A cleverer recolouring argument (Kempe chains, as fixed by Heawood in 1890) improves this to five colours. The **four colour theorem**, that every planar graph is 4-colourable, was proved by Appel and Haken in 1976 with extensive computer checking, and formally verified in the proof assistant Coq by Gonthier in 2005: one of the first major theorems whose proof needed a computer, and a landmark for formal verification in computer science.

**Pause and predict.** A connected planar graph is 3-regular with 10 vertices. How many edges and faces does any planar drawing of it have? (Answer: $e = 3 \cdot 10 / 2 = 15$ and $f = 2 - 10 + 15 = 7$. The Petersen graph has these numbers but is not planar; the count does not contradict anything, but its girth does.)

# How graph theory is assessed at university
University problem sets and exams on graph theory (MIT 6.1200 problem sets and exams, Stanford CS103 problem sets, Cambridge and Oxford examination papers) ask a small number of recurring question types. A method for each:

- **"Prove that every graph with property P has property Q."** Decide what to induct on: the number of vertices (remove a well-chosen vertex, such as a leaf or a vertex of small degree) or the number of edges (remove an edge on a cycle). State the induction hypothesis for **all** graphs of the smaller size, then start from an arbitrary graph of size $n + 1$ and shrink it. The classic error is to build up: take a graph of size $n$, add a vertex, and claim every graph of size $n + 1$ arises this way. It may not, and "build-up error" is a named trap in MIT's notes.
- **Extremal arguments.** "Take a longest path", "take a vertex of maximum degree", "take a minimal counterexample". Then show that if the conclusion failed you could extend the path, or find a smaller counterexample. Leaves, Euler circuits and many Tripos questions yield to this.
- **Double counting.** When a statement relates two sums, count one set of pairs (vertex, edge), (vertex, face) or (edge, face) two ways. The handshaking lemma and $3f \le 2e$ are examples.
- **Isomorphism questions.** For "isomorphic": give the bijection explicitly, then check edges. For "not isomorphic": give one invariant that differs, and say why it is an invariant.
- **Non-existence questions** ("there is no graph with...", "G is not planar", "G is not bipartite"): find a counting obstruction (degree sum parity, $e \le 3v - 6$) or a forbidden structure (an odd cycle, a triangle).
- **Existence via a named theorem.** To show a matching exists, check Hall's condition; for an Euler circuit, check connectivity and even degrees; for a colouring, give it explicitly.

Two habits make graph proofs gradeable: draw a small example before you start, and say exactly which object you are removing or choosing and why it exists.

# Worked examples
::: example d1 | Degree sequences and the handshaking lemma
(a) Is there a graph whose degree sequence is $(3, 3, 3, 3, 3)$? (b) A graph has degree sequence $(4, 3, 3, 2, 2, 1, 1)$. How many edges does it have, and is the sequence actually graphical? (c) Is $(5, 5, 4, 3, 2, 1)$ graphical?
--- solution
(a) No. There are five vertices of odd degree, but every graph has an even number of odd-degree vertices (equivalently, the degree sum 15 is odd, but it must equal $2|E|$).

(b) The degree sum is $4 + 3 + 3 + 2 + 2 + 1 + 1 = 16$, so $|E| = 16 / 2 = 8$. Havel–Hakimi: remove 4 and subtract 1 from the next four terms: $(3, 3, 2, 2, 1, 1) \to (2, 2, 1, 1, 1, 1)$. Remove 2: $(1, 0, 1, 1, 1) \to$ sorted $(1, 1, 1, 1, 0)$. Remove 1: $(0, 1, 1, 0) \to (1, 1, 0, 0)$. Remove 1: $(0, 0, 0)$. All zeros, so the sequence is graphical.

(c) The degree sum is 20, which is even, but the graph would have 6 vertices, and the two vertices of degree 5 would each be adjacent to all other five vertices. Then every vertex has degree at least 2, contradicting the vertex of degree 1. So it is not graphical.

**Comment.** Even sum is necessary, not sufficient. Part (c) shows the typical second obstruction: high-degree vertices force minimum degrees elsewhere.
:::

::: example d2 | Proving two graphs are not isomorphic
$G$ is the triangular prism: vertices $a_1, a_2, a_3, b_1, b_2, b_3$, with triangles $a_1a_2a_3$ and $b_1b_2b_3$ and edges $a_ib_i$ for $i = 1, 2, 3$. $H = K_{3,3}$. Show that both are 3-regular with 6 vertices and 9 edges, and that they are not isomorphic.
--- solution
**Counts.** In $G$ each $a_i$ is adjacent to the other two $a_j$ and to $b_i$, so it has degree 3, and similarly for each $b_i$; there are $3 + 3 + 3 = 9$ edges. In $K_{3,3}$ every vertex is adjacent to the 3 vertices of the other part, and there are $3 \times 3 = 9$ edges.

**Invariant.** $G$ contains a triangle, $a_1a_2a_3$. $K_{3,3}$ is bipartite, so every cycle has even length, and it contains no triangle. An isomorphism $f$ maps a triangle $xyz$ to three vertices $f(x), f(y), f(z)$ that are pairwise adjacent, again a triangle, so "contains a triangle" is preserved by isomorphism. Hence $G \not\cong H$.

**Comment.** The degree sequence, vertex count and edge count all agree, so a different invariant was needed. A second proof: $K_{3,3}$ is not planar, while the prism is (draw one triangle inside the other).
:::

::: example d2 | Counting leaves in a tree
A tree has exactly two vertices of degree 4, three vertices of degree 3, and every other vertex is a leaf. How many leaves does it have, and how many vertices in total?
--- solution
Let $L$ be the number of leaves. Then the tree has $n = 2 + 3 + L = 5 + L$ vertices and therefore $n - 1 = 4 + L$ edges. By the handshaking lemma,
$$2 \cdot 4 + 3 \cdot 3 + L \cdot 1 = 2(4 + L),$$
that is $17 + L = 8 + 2L$, so $L = 9$. The tree has **9 leaves** and $5 + 9 = $ **14 vertices** (and 13 edges).

**Check.** Degree sum $8 + 9 + 9 = 26 = 2 \times 13$. ✓

**Comment.** Two facts did all the work: a tree on $n$ vertices has $n - 1$ edges, and degrees sum to twice the edges. In general, for a tree, $\sum_v (\deg(v) - 2) = -2$, so leaves balance high-degree vertices: here $2 \times 2 + 3 \times 1 - 9 = -2$.
:::

::: example d3 | The Petersen graph is not planar
The Petersen graph $P$ has 10 vertices, 15 edges and girth 5 (its shortest cycle has length 5). Prove that $P$ is not planar. Explain why the bound $e \le 3v - 6$ alone is not enough.
--- solution
First, $3v - 6 = 24 \ge 15$ and $2v - 4 = 16 \ge 15$, so neither the triangle bound nor the triangle-free bound rules out planarity.

Suppose, for contradiction, that $P$ has a planar drawing with $f$ faces. $P$ is connected, so Euler's formula gives $f = 2 - v + e = 2 - 10 + 15 = 7$. Every face is bounded by a closed walk containing a cycle, so every face has degree at least the girth, 5. Summing face degrees counts each edge twice, so
$$5f \le 2e = 30, \quad \text{so } f \le 6.$$
This contradicts $f = 7$. Hence $P$ is not planar. $\blacksquare$

**Comment.** Equivalently, the general bound $e \le \frac{g}{g-2}(v - 2)$ with $g = 5$ gives $e \le \frac{5}{3} \times 8 \approx 13.3 < 15$. When the basic bound fails, use more structure: here, the girth.
:::

::: example d3 | Regular bipartite graphs have perfect matchings
Let $G$ be a bipartite graph with parts $L$ and $R$ in which every vertex has degree $d \ge 1$. Prove that $|L| = |R|$ and that $G$ has a perfect matching.
--- solution
**Equal parts.** Every edge has exactly one end in $L$, so counting edges from the $L$ side gives $|E| = d|L|$, and from the $R$ side $|E| = d|R|$. Since $d \ge 1$, $|L| = |R|$.

**Hall's condition.** Let $S \subseteq L$, and let $E_S$ be the set of edges with an end in $S$. Then $|E_S| = d|S|$. Every edge in $E_S$ has its other end in $N(S)$, and the vertices of $N(S)$ have $d|N(S)|$ edges at them in total, which include all of $E_S$. So
$$d|S| = |E_S| \le d|N(S)|,$$
and dividing by $d \ge 1$ gives $|N(S)| \ge |S|$.

By Hall's theorem there is a matching covering $L$. It has $|L| = |R|$ edges, so it also covers $R$: it is a perfect matching. $\blacksquare$

**Comment.** Applying this repeatedly (remove a perfect matching; the rest is $(d-1)$-regular) splits the edges of a $d$-regular bipartite graph into $d$ perfect matchings. That is the basis of scheduling results such as timetabling $d$ rounds in which every pair meets exactly once.
:::

::: stretch | At least two monochromatic triangles
Prove that every red/blue colouring of the edges of $K_6$ contains at least **two** monochromatic triangles. (Hint: call a pair of edges meeting at a vertex a *bichromatic angle* if they have different colours. Count bichromatic angles at each vertex, and count how many each non-monochromatic triangle contains.)
--- solution
At a vertex with $r$ red and $5 - r$ blue edges there are $r(5 - r)$ bichromatic angles, which is at most 6 (the values for $r = 0, \ldots, 5$ are $0, 4, 6, 6, 4, 0$). So the total number of bichromatic angles is at most $6 \times 6 = 36$.

A monochromatic triangle contains no bichromatic angle. A non-monochromatic triangle has two edges of one colour and one of the other, so exactly **two** of its three angles are bichromatic. Each bichromatic angle lies in exactly one triangle (the two edges determine the third vertex). So the number of non-monochromatic triangles is (number of bichromatic angles)/2 $\le 18$.

$K_6$ has $\binom{6}{3} = 20$ triangles, so at least $20 - 18 = 2$ are monochromatic. $\blacksquare$

**Remark.** A computer check of all $2^{15} = 32{,}768$ colourings confirms the minimum is exactly 2. This counting method (Goodman, 1959) generalises to give the minimum number of monochromatic triangles in any $K_n$.
:::

# Common mistakes
- **Build-up error in induction.** Proving a statement for graphs with $n + 1$ vertices by adding a vertex to an arbitrary $n$-vertex graph. Not every $(n+1)$-vertex graph with the property arises from an $n$-vertex graph with the property. Always start from an arbitrary large graph and remove something.
- **Confusing walks, trails, paths and cycles.** A walk may repeat anything, a trail no edge, a path no vertex. Lengths count edges.
- **Treating matching invariants as proof of isomorphism.** Equal degree sequences do not imply isomorphism ($C_6$ versus two triangles).
- **Forgetting connectivity in Euler's theorem.** A graph made of two disjoint triangles has every degree even but no Euler circuit.
- **Applying $e \le 3v - 6$ the wrong way round.** The inequality is necessary for planarity, not sufficient: $K_{3,3}$ and the Petersen graph satisfy it and are still not planar.
- **Forgetting $v \ge 3$** in $e \le 3v - 6$: $K_2$ has $e = 1 > 0 = 3 \cdot 2 - 6$.
- **Claiming greedy colouring is optimal.** It guarantees $\Delta + 1$ colours, but the order matters, and it can use far more than $\chi(G)$.
- **Checking Hall's condition only for single vertices.** Every vertex having a neighbour is not enough; the condition is for every subset $S$.
- **Confusing Euler circuits with Hamiltonian cycles.** One is about edges and is easy; the other is about vertices and is NP-complete.

# Exam technique
- Draw small cases first ($n = 3, 4, 5$) to see the pattern and to find counterexamples to your own conjectures.
- In an induction on graphs, write the hypothesis as "for every graph with $n$ vertices (or edges)..." and say explicitly which vertex or edge you remove and why it exists ("by the leaf lemma, $T$ has a leaf $v$").
- For "not planar", try $e \le 3v - 6$, then $e \le 2v - 4$ if there are no triangles, then the girth bound, and only then look for a Kuratowski subgraph.
- For "not isomorphic", one well-chosen invariant is a complete answer; state the invariant and the values for both graphs.
- When a question says "hence", use the previous part: often a counting identity (handshaking) or the leaf lemma.
- When asked for a counterexample in graph theory, the usual suspects are $K_4$, $K_{3,3}$, $C_5$, two disjoint triangles, a star, and the Petersen graph.

# Board notes
- **MIT 6.1200 (6.042J)**: *Mathematics for Computer Science*, Chapter 10 (directed graphs and partial orders, including adjacency matrices and walk counting), Chapter 12 (simple graphs: degrees, isomorphism, bipartite graphs and matchings including Hall's theorem and stable matching, colouring, walks, connectivity, trees) and Chapter 13 (planar graphs, Euler's formula, $K_5$ and $K_{3,3}$, colouring planar graphs).
- **Stanford CS103**: graph lectures covering definitions, connectivity, independent sets and cliques, the pigeonhole principle, the party theorem and the friends and strangers theorem with Ramsey numbers; bipartite graphs appear in problem sets.
- **Cambridge**: graph definitions and traversal (BFS, DFS), spanning trees and shortest paths in Part IA Algorithms; deeper graph theory appears in later mathematics and theory courses.
- **Other leading programmes** (Oxford, Imperial, Edinburgh, Tsinghua, Tokyo, TU Munich) cover the same core in first-year discrete mathematics, typically with Euler's formula, Hall's theorem and colouring.
- **A-level Further Maths Decision options** (and the AFM track in this app) use graph vocabulary and algorithms (Kruskal, Prim, Dijkstra, route inspection) without the proofs; this lesson supplies the proofs.

# Connections
- *Proof methods and well-ordering* (this unit): every proof here uses well-ordering, induction, contradiction or an extremal choice.
- *Counting and generating functions* (next): $2^{\binom{n}{2}}$ labelled graphs, Cayley's $n^{n-2}$ trees, double counting and the pigeonhole principle.
- *Probability for computer science*: random graphs, and the probabilistic method for Ramsey lower bounds.
- *Linear algebra*: adjacency and Laplacian matrices, eigenvalues of graphs, PageRank.
- *Algorithms*: BFS, DFS, topological sort, Dijkstra, minimum spanning trees, network flow (which generalises Hall's theorem), and NP-completeness of colouring and Hamiltonian cycle.
- *Graph theory* in the Further Maths Decision option: the route inspection (Chinese postman) algorithm is Euler's theorem in action.

# Summary
- A simple graph has vertices and unordered edges between distinct vertices. Know $K_n$ ($\binom n2$ edges), $C_n$, $P_n$, $K_{m,n}$ ($mn$ edges), $Q_d$ ($2^d$ vertices, $d2^{d-1}$ edges) and the Petersen graph.
- Handshaking: $\sum \deg(v) = 2|E|$; the number of odd-degree vertices is even. Every graph with at least two vertices has two vertices of equal degree.
- $R(3, 3) = 6$: every 2-colouring of $K_6$ has a monochromatic triangle; the pentagon and pentagram colouring of $K_5$ has none.
- Isomorphism is a bijection preserving adjacency; prove non-isomorphism with an invariant.
- $(A^k)_{ij}$ counts walks of length $k$; triangles $= \operatorname{tr}(A^3)/6$.
- Trees: connected and acyclic; equivalently connected with $n - 1$ edges, acyclic with $n - 1$ edges, or a unique path between each pair. Trees with $n \ge 2$ have at least two leaves. A forest has $n - c$ edges. $K_n$ has $n^{n-2}$ spanning trees.
- Bipartite if and only if no odd cycle, decided by BFS layers. $\chi(G) \le \Delta + 1$ by greedy colouring.
- Hall: a matching covering $L$ exists if and only if $|N(S)| \ge |S|$ for all $S \subseteq L$. Regular bipartite graphs have perfect matchings.
- Euler: a connected graph has an Euler circuit if and only if all degrees are even; a non-closed Euler trail if and only if exactly two are odd. Hamiltonian cycle is NP-complete.
- Planar: $v - e + f = 2$; $e \le 3v - 6$; $e \le 2v - 4$ without triangles; $K_5$, $K_{3,3}$ and Petersen are not planar; planar graphs are 4-colourable.

# Sources
- E. Lehman, F. T. Leighton and A. R. Meyer, *Mathematics for Computer Science* (MIT 6.042J; revised edition of 2017, free PDF linked from MIT OpenCourseWare): Chapter 10 (directed graphs, Sections 10.2 to 10.4 on walks and adjacency matrices), Chapter 12 (simple graphs: 12.1 degrees, 12.3 common graphs, 12.4 isomorphism, 12.5 bipartite graphs and matchings, 12.6 colouring, 12.7 simple walks, 12.8 connectivity, 12.9 forests and trees) and Chapter 13 (planar graphs: 13.3 Euler's formula, 13.4 bounding the number of edges, 13.5 $K_5$ and $K_{3,3}$, 13.6 colouring planar graphs).
- MIT OpenCourseWare 6.042J (Spring 2015): lecture videos and in-class problems for the graph theory sessions.
- Stanford CS103 (Mathematical Foundations of Computing), lecture slides "Graphs II" and the later graph lectures: the pigeonhole principle, the party theorem, friends and strangers and Ramsey numbers.
- Richard Hammack, *Book of Proof* (3rd edition), Chapters 4 to 6 and 10, for the proof techniques (direct, contradiction, induction) used throughout.
- A. W. Goodman, "On sets of acquaintances and strangers at any party", *American Mathematical Monthly* 66 (1959), for the counting method in the stretch problem.
- Every numerical claim in this lesson (degree sequences, walk counts, isomorphism class counts 11 and 34, spanning tree counts, chromatic numbers, the Petersen graph's properties and the minimum of 2 monochromatic triangles in $K_6$) was checked by running Python with the networkx library.

# Retrieval
Q: State the handshaking lemma.
A: The sum of the degrees of all vertices equals twice the number of edges.
Q: How many edges do $K_n$, $K_{m,n}$ and $Q_d$ have?
A: $\binom{n}{2}$, $mn$ and $d \cdot 2^{d-1}$.
Q: What is $R(3,3)$, and which colouring shows it is greater than 5?
A: 6; colour a pentagon red and the inner pentagram blue in $K_5$.
Q: How do you prove two graphs are not isomorphic?
A: Find an invariant (edge count, degree sequence, triangles, connectivity, bipartiteness) on which they differ.
Q: What does $(A^k)_{ij}$ count?
A: The number of walks of length $k$ from vertex $i$ to vertex $j$.
Q: How many edges does a forest with $n$ vertices and $c$ components have?
A: $n - c$ (so a tree has $n - 1$).
Q: Why does every tree with at least two vertices have two leaves?
A: The two ends of a longest path must be leaves: another neighbour would give a cycle or a longer path.
Q: When is a graph bipartite?
A: If and only if it has no cycle of odd length (test with BFS layers).
Q: State Hall's condition.
A: For every subset $S$ of $L$, $|N(S)| \ge |S|$.
Q: When does a connected graph have an Euler circuit?
A: When every vertex has even degree.
Q: State Euler's formula and the edge bound it gives.
A: $v - e + f = 2$ for connected plane graphs; so $e \le 3v - 6$ when $v \ge 3$ (and $e \le 2v - 4$ with no triangles).
Q: Why is every planar graph 6-colourable?
A: It has a vertex of degree at most 5; remove it, colour the rest by induction, then give it a free colour.

# Questions
::: q mcq d1 id=gt-01 sec=1
An exam timetable must give every exam a slot so that no student has two exams in the same slot. In the graph whose vertices are exams and whose edges join exams sharing a student, what is the minimum number of slots?
- [ ] The maximum degree $\Delta$
- [ ] The number of edges
- [x] The chromatic number $\chi$
- [ ] The size of a maximum matching
- [ ] The number of connected components
--- explanation
Slots are colours and clashing exams must get different colours, so the minimum is $\chi$. $\Delta + 1$ is an upper bound on $\chi$, not its value; matchings and components answer different questions.
:::

::: q numeric d1 id=gt-02 sec=2 answer=24 tol=0
How many edges does the complete bipartite graph $K_{4,6}$ have?
--- explanation
Each of the 4 vertices in one part is adjacent to each of the 6 in the other: $4 \times 6 = $ **24**.
:::

::: q numeric d2 id=gt-03 sec=2 answer=80 tol=0
How many edges does the hypercube $Q_5$ have?
--- explanation
$Q_5$ has $2^5 = 32$ vertices, each of degree 5, so it has $5 \times 32 / 2 = 5 \times 2^4 = $ **80** edges.
:::

::: q mcq d2 id=gt-04 sec=3
Which of these degree sequences belongs to some simple graph?
- [ ] $(3, 3, 3, 3, 3)$
- [ ] $(3, 3, 3, 1)$
- [x] $(3, 3, 2, 2, 2)$
- [ ] $(5, 5, 4, 3, 2, 1)$
- [ ] $(4, 4, 4, 1, 1)$
--- explanation
$(3, 3, 2, 2, 2)$ works: Havel–Hakimi gives $(2, 1, 1, 2) \to (2, 2, 1, 1) \to (1, 0, 1) \to (1, 1, 0) \to (0, 0)$. The first has odd sum. In $(3, 3, 3, 1)$ the three degree-3 vertices force the last vertex to degree 3. In $(5, 5, 4, 3, 2, 1)$ the two degree-5 vertices force every degree to be at least 2. In $(4, 4, 4, 1, 1)$ the three degree-4 vertices are adjacent to everything, forcing the last two to degree at least 3.
:::

::: q mcq d2 id=gt-05 sec=3
In the proof that every graph with $n \ge 2$ vertices has two vertices of equal degree, what is the key observation?
- [ ] The degree sum is even.
- [x] Degrees 0 and $n - 1$ cannot both occur, so at most $n - 1$ values are available for $n$ vertices.
- [ ] Every graph has a vertex of degree at most 5.
- [ ] The number of odd-degree vertices is even.
- [ ] Every graph has a spanning tree.
--- explanation
Degrees lie in $\{0, \ldots, n-1\}$, which is $n$ values for $n$ vertices, so pigeonhole needs one value removed. A vertex adjacent to all others rules out an isolated vertex.
:::

::: q mcq d2 id=gt-06 sec=4
In the proof that any red/blue colouring of $K_6$ has a monochromatic triangle, why does a vertex $v$ have at least three edges of the same colour?
- [ ] Because $K_6$ has 15 edges.
- [ ] Because every vertex has even degree.
- [x] Because $v$ has 5 edges and two colours, so by pigeonhole one colour has at least $\lceil 5/2 \rceil = 3$.
- [ ] Because $R(3,3) = 6$.
- [ ] Because the colouring is symmetric.
--- explanation
Five edges into two colour classes forces a class of size at least 3. Citing $R(3,3) = 6$ would be circular: it is what is being proved.
:::

::: q mcq d2 id=gt-07 sec=5
$G$ is a 6-cycle $C_6$ and $H$ is two disjoint triangles. Which statement is correct?
- [ ] $G \cong H$ because they have the same degree sequence.
- [ ] $G \cong H$ because both have 6 vertices and 6 edges.
- [x] $G \not\cong H$ because $G$ is connected and $H$ is not.
- [ ] $G \not\cong H$ because they have different numbers of edges.
- [ ] Isomorphism cannot be decided without a computer.
--- explanation
Both are 2-regular with 6 vertices and 6 edges, but connectivity is an invariant and differs. Equal degree sequences never prove isomorphism.
:::

::: q numeric d2 id=gt-08 sec=6 answer=4 tol=0
In the "paw" graph (a triangle on vertices 1, 2, 3 and a pendant vertex 4 adjacent to 3), how many walks of length 3 are there from vertex 1 to vertex 3?
--- explanation
$(A^3)_{13} = 4$. Listing them: 1-2-1-3, 1-3-1-3, 1-3-2-3, 1-3-4-3. Four walks.
:::

::: q mcq d3 id=gt-09 sec=6
For a simple graph with adjacency matrix $A$, which expression gives the number of triangles?
- [ ] $\operatorname{tr}(A^2)/2$
- [ ] $\operatorname{tr}(A^3)/3$
- [x] $\operatorname{tr}(A^3)/6$
- [ ] The sum of all entries of $A^3$, divided by 6
- [ ] $\det(A)$
--- explanation
$\operatorname{tr}(A^3)$ counts closed walks of length 3; each triangle gives 6 (3 starting vertices times 2 directions). $\operatorname{tr}(A^2)/2$ is the number of edges. Summing all entries of $A^3$ counts all walks of length 3, not just closed ones.
:::

::: q numeric d1 id=gt-10 sec=7 answer=4 tol=0
A forest has 20 vertices and 16 edges. How many connected components does it have?
--- explanation
A forest with $n$ vertices and $c$ components has $n - c$ edges, so $c = 20 - 16 = $ **4**.
:::

::: q numeric d2 id=gt-11 sec=7 answer=125 tol=0
How many spanning trees does $K_5$ have?
--- explanation
Cayley's formula: $n^{n-2} = 5^3 = $ **125**.
:::

::: q mcq d2 id=gt-12 sec=8
Which of these graphs is **not** bipartite?
- [ ] The hypercube $Q_4$
- [ ] Any tree
- [ ] $C_8$
- [x] The Petersen graph
- [ ] $K_{2,5}$
--- explanation
The Petersen graph contains 5-cycles (its girth is 5), so it is not bipartite. $Q_4$ splits by parity of the number of 1s; trees have no cycles; $C_8$ is even; $K_{2,5}$ is bipartite by definition.
:::

::: q mcq d3 id=gt-13 sec=8
Breadth-first search from $r$ on a connected graph finds an edge $uw$ with $d(r, u) = d(r, w) = 3$. What can you conclude?
- [ ] Nothing: such edges are always present.
- [ ] The graph has a cycle of length 6.
- [x] The graph has an odd cycle, so it is not bipartite.
- [ ] The graph is a tree.
- [ ] The graph has an Euler circuit.
--- explanation
Shortest paths to $u$ and $w$ plus the edge $uw$ form a closed walk of length $3 + 3 + 1 = 7$, which is odd and so contains an odd cycle. The cycle need not have length 6 or 7 (the two paths may share vertices), but it is odd.
:::

::: q numeric d2 id=gt-14 sec=8 answer=4 tol=0
What is the chromatic number of the wheel formed by a hub vertex joined to every vertex of a 5-cycle?
--- explanation
The rim $C_5$ is an odd cycle, so needs 3 colours, and the hub is adjacent to every rim vertex, so it needs a fourth: $\chi = $ **4**.
:::

::: q mcq d2 id=gt-15 sec=9
Students $a, b, c, d$ list acceptable projects: $a$: 1, 2; $b$: 1; $c$: 1, 2; $d$: 2, 3, 4. Which statement is correct?
- [ ] Every student can get a distinct project, because each lists at least one.
- [x] No assignment of distinct projects exists, because $\{a, b, c\}$ list only 2 projects between them.
- [ ] No assignment exists, because $d$ lists too many projects.
- [ ] An assignment exists because there are as many projects as students.
- [ ] Hall's theorem does not apply because the numbers of projects listed differ.
--- explanation
$S = \{a, b, c\}$ has $N(S) = \{1, 2\}$, so $|N(S)| = 2 < 3$ and Hall's condition fails. Checking single students only is the classic mistake.
:::

::: q mcq d2 id=gt-16 sec=10
For which $n$ does $K_n$ have an Euler circuit?
- [ ] Every $n \ge 3$
- [ ] Even $n$ only
- [x] Odd $n$ only
- [ ] Prime $n$ only
- [ ] No $n$
--- explanation
$K_n$ is connected and $(n-1)$-regular, and $n - 1$ is even exactly when $n$ is odd.
:::

::: q mcq d2 id=gt-17 sec=10
Which statement about Euler circuits and Hamiltonian cycles is correct?
- [ ] Both can be decided by checking degrees.
- [x] Euler circuits can be decided in linear time; deciding whether a Hamiltonian cycle exists is NP-complete.
- [ ] Every Eulerian graph is Hamiltonian.
- [ ] Every 3-regular connected graph is Hamiltonian.
- [ ] Hamiltonian cycles use every edge exactly once.
--- explanation
Euler: connected with even degrees. Hamilton: no such criterion is known. The Petersen graph is 3-regular, connected and non-Hamiltonian. Two triangles sharing a vertex form an Eulerian graph that is not Hamiltonian.
:::

::: q numeric d2 id=gt-18 sec=11 answer=7 tol=0
A connected planar graph has 10 vertices, each of degree 3. How many faces does any planar drawing of it have?
--- explanation
$e = 3 \times 10 / 2 = 15$, and Euler's formula gives $f = 2 - v + e = 2 - 10 + 15 = $ **7**.
:::

::: q numeric d2 id=gt-19 sec=11 answer=16 tol=0
What is the largest number of edges a triangle-free planar simple graph on 10 vertices can have, according to the bound derived from Euler's formula?
--- explanation
$e \le 2v - 4 = 20 - 4 = $ **16**.
:::

::: q mcq d3 id=gt-20 sec=11
Which argument correctly shows that $K_{3,3}$ is not planar?
- [ ] $e = 9 > 3v - 6 = 12$
- [x] It has no triangles, so every face has degree at least 4, giving $e \le 2v - 4 = 8 < 9$
- [ ] It has an odd cycle
- [ ] It is 3-regular, and 3-regular graphs are never planar
- [ ] It has 6 vertices, and planar graphs have at most 5
--- explanation
$9 \le 12$, so the first bound does not help. $K_{3,3}$ is bipartite (no odd cycles at all). The cube is a 3-regular planar graph, and planar graphs can have any number of vertices.
:::

::: q mcq d2 id=gt-21 sec=12
A student proves a statement about all graphs with $n + 1$ vertices by taking an arbitrary graph with $n$ vertices satisfying the hypothesis and adding a vertex. What is the flaw?
- [ ] There is no flaw: this is standard induction.
- [x] Build-up error: not every $(n+1)$-vertex graph with the property need arise this way, so the argument should start from an arbitrary $(n+1)$-vertex graph and remove a vertex.
- [ ] Induction cannot be used on graphs.
- [ ] The base case must be $n = 0$.
- [ ] Adding a vertex always creates a cycle.
--- explanation
The correct shape is "shrink, then apply the hypothesis", so that every large graph is covered.
:::

::: q mcq d1 id=gt-22 sec=2 kind=detail
What is the difference between a walk, a trail and a path?
- [ ] They are synonyms.
- [ ] A walk repeats no edge, a trail no vertex, a path anything.
- [x] A walk may repeat vertices and edges, a trail repeats no edge, a path repeats no vertex.
- [ ] A path is always closed.
- [ ] A trail must visit every vertex.
--- explanation
These are the standard definitions (MIT Section 12.7). Lengths count edges in all three.
:::

::: q mcq d2 id=gt-23 sec=4 kind=detail
Which value is currently known exactly?
- [ ] $R(5, 5)$
- [x] $R(4, 4) = 18$
- [ ] $R(6, 6)$
- [ ] $R(5, 5) = 43$
- [ ] None of the Ramsey numbers beyond $R(3,3)$
--- explanation
$R(4,4) = 18$ is known; $R(5,5)$ is only bounded (between 43 and 46), and larger diagonal values are wider open.
:::

::: q numeric d1 id=gt-24 sec=5 kind=detail answer=11 tol=0
How many isomorphism classes of simple graphs are there on 4 vertices?
--- explanation
There are $2^6 = 64$ labelled graphs on 4 vertices, falling into **11** isomorphism classes.
:::

::: q mcq d2 id=gt-25 sec=9 kind=detail
In Case 2 of the proof of Hall's theorem, what is a "tight" set?
- [ ] A set $S$ with $N(S) = \emptyset$
- [x] A non-empty proper subset $S_0 \subsetneq L$ with $|N(S_0)| = |S_0|$
- [ ] A set with $|N(S)| > |S|$
- [ ] A matching that covers $R$
- [ ] A set of vertices of degree 1
--- explanation
When a tight set exists, the proof matches $S_0$ onto $N(S_0)$ and the rest separately, then checks Hall's condition for the rest.
:::

::: q mcq d2 id=gt-26 sec=10 kind=detail
What are the vertex degrees in Euler's multigraph model of the Königsberg bridges?
- [ ] 2, 2, 2, 2
- [ ] 4, 3, 3, 4
- [x] 5, 3, 3, 3
- [ ] 7, 7, 0, 0
- [ ] 3, 3, 2, 2
--- explanation
Seven bridges give degree sum 14 = 5 + 3 + 3 + 3. Four odd vertices rule out both an Euler circuit and an Euler trail.
:::

::: q mcq d2 id=gt-27 sec=11 kind=detail
Who proved the four colour theorem, and what was distinctive about the proof?
- [ ] Euler, 1736, using his formula
- [ ] Kempe, 1879, by recolouring chains
- [x] Appel and Haken, 1976, with extensive computer checking (later formally verified in Coq by Gonthier)
- [ ] Heawood, 1890, by hand
- [ ] Kuratowski, 1930, by forbidden subgraphs
--- explanation
Kempe's 1879 proof was flawed; Heawood found the flaw and proved the five colour theorem instead. Appel and Haken's 1976 proof was computer-assisted.
:::

::: q mcq d3 id=gt-28 sec=8 kind=detail
Greedy colouring of $K_{4,4}$ minus a perfect matching, in the order $a_1, b_1, a_2, b_2, a_3, b_3, a_4, b_4$, uses how many colours, compared with the chromatic number?
- [ ] 2 colours; $\chi = 2$
- [ ] 3 colours; $\chi = 3$
- [x] 4 colours; $\chi = 2$
- [ ] 8 colours; $\chi = 4$
- [ ] 5 colours; $\chi = 2$
--- explanation
$a_i$ and $b_i$ are non-adjacent, so each pair takes the next new colour: 4 colours. The graph is bipartite, so $\chi = 2$. Greedy colouring only guarantees $\Delta + 1 = 4$.
:::

::: q written d2 id=gt-29 sec=3 marks=4
Prove that every graph has an even number of vertices of odd degree.
--- markscheme
- B1 States the handshaking lemma, $\sum_v \deg(v) = 2|E|$ (or proves it by double counting).
- M1 Splits the sum into even-degree and odd-degree vertices.
- A1 Deduces the odd-degree sum is even (total even minus even part).
- A1 Concludes: a sum of odd numbers is even only if the number of terms is even.
--- model
By the handshaking lemma, $\sum_v \deg(v) = 2|E|$, which is even. Write the sum as $\sum_{\deg v \text{ even}} \deg(v) + \sum_{\deg v \text{ odd}} \deg(v)$. The first sum is a sum of even numbers, so it is even; hence the second sum is even minus even, which is even. The second sum is a sum of odd numbers, one for each odd-degree vertex, and a sum of $k$ odd numbers has the same parity as $k$. So the number of odd-degree vertices is even. $\blacksquare$
--- explanation
The parity fact (a sum of $k$ odd numbers has parity $k$) is the step most often left unjustified.
:::

::: q written d3 id=gt-30 sec=7 marks=6
Prove that every tree with $n \ge 1$ vertices has exactly $n - 1$ edges. You may assume that every tree with at least two vertices has a leaf.
--- markscheme
- B1 Base case: $n = 1$ gives 0 edges.
- B1 Induction hypothesis stated for all trees with $n$ vertices.
- M1 Starts from an arbitrary tree $T$ with $n + 1$ vertices and removes a leaf $v$ with its edge (avoiding build-up error).
- A1 Shows $T - v$ is acyclic.
- A1 Shows $T - v$ is connected (a path between other vertices cannot pass through a vertex of degree 1).
- A1 Concludes $T$ has $(n - 1) + 1 = n$ edges.
--- model
By induction on $n$. A tree with one vertex has no edges, so the claim holds for $n = 1$. Assume every tree with $n$ vertices has $n - 1$ edges, and let $T$ be any tree with $n + 1 \ge 2$ vertices. $T$ has a leaf $v$; let $T'$ be $T$ with $v$ and its single edge removed. $T'$ is acyclic, since removing a vertex and an edge cannot create a cycle. $T'$ is connected: for vertices $x, y \ne v$, the path from $x$ to $y$ in $T$ cannot pass through $v$, because an internal vertex of a path uses two of its edges and $v$ has only one. So $T'$ is a tree with $n$ vertices, which by hypothesis has $n - 1$ edges, and $T$ has $(n - 1) + 1 = n$ edges. $\blacksquare$
--- explanation
The connectivity of $T'$ is the step markers look for: without it, the induction hypothesis cannot be applied.
:::

::: q written d3 id=gt-31 sec=11 marks=6
(a) Use Euler's formula to prove that a simple connected planar graph with $v \ge 3$ vertices has at most $3v - 6$ edges. (b) Deduce that every simple planar graph has a vertex of degree at most 5.
--- markscheme
- B1 States Euler's formula $v - e + f = 2$.
- M1 Argues each face has degree at least 3 (simple graph, $v \ge 3$) and face degrees sum to $2e$.
- A1 Obtains $3f \le 2e$ and substitutes to get $e \le 3v - 6$.
- M1 For (b), supposes every degree is at least 6 and uses handshaking: $2e \ge 6v$.
- A1 Derives $e \ge 3v > 3v - 6$, a contradiction (for $v \ge 3$).
- B1 Handles $v \le 2$ (degrees at most 1) and disconnected graphs (apply to a component, or note the bound holds).
--- model
(a) Fix a planar drawing with $f$ faces; by Euler's formula $v - e + f = 2$. Since the graph is simple with $v \ge 3$, every face is bounded by at least 3 edges, and summing the face degrees counts each edge exactly twice, so $3f \le 2e$. Then $3(2 - v + e) \le 2e$, so $e \le 3v - 6$.

(b) If $v \le 2$, every degree is at most 1. Otherwise apply (a) to a component with at least 3 vertices, or to the graph made connected by adding edges, which keeps it planar. Suppose every vertex had degree at least 6. Then $2e = \sum \deg(v) \ge 6v$, so $e \ge 3v > 3v - 6$, contradicting (a). Hence some vertex has degree at most 5. $\blacksquare$
--- explanation
Part (b) is the first step of the six (and five) colour theorem.
:::
