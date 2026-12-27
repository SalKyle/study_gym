---
id: ds.genomics-data-science.single-cell-clustering-and-cell-type-annotation
title: Single-cell clustering and cell type annotation
version: 1
updated: 2026-12-27
minutes: 125
---
# Objectives
- Explain what clustering is for in single-cell analysis, and why there is no single "true" number of clusters.
- Build the cell graph used for clustering (k-nearest neighbours, shared neighbours, UMAP connectivities) and compute Jaccard weights by hand.
- Define modularity with a resolution parameter, compute it for small graphs, and find the resolution at which a partition changes.
- Describe the Louvain and Leiden algorithms, and explain why Leiden is preferred.
- Choose a resolution and check clusters: resolution sweeps, stability across seeds, the adjusted Rand index and the silhouette, and the danger of splitting a homogeneous population.
- Find and judge marker genes (Wilcoxon rank-sum, log fold change, detection fractions, AUROC), and explain why their p-values are not valid tests of the clusters they came from.
- Annotate clusters manually from markers and automatically with gene scores, classifiers and reference mapping, including how to recognise a cell type the reference does not contain.
- Run the whole step reproducibly in scanpy and record every choice.

# Prerequisites
- Single-cell dimensionality reduction: principal components, the k-nearest-neighbour graph and UMAP connectivities in `adata.obsp["connectivities"]`.
- Single-cell normalisation and feature selection: log-normalised values in `adata.X` and highly variable genes.
- Graphs: vertices, edges, degrees and weighted edges.
- Ranks, the Mann–Whitney (Wilcoxon rank-sum) test, multiple testing and the false discovery rate.
- Basic blood immunology helps: T, B and NK cells, monocytes and dendritic cells.
- Python with NumPy, pandas and scanpy.

# Why cluster, and what a cluster is
After dimensionality reduction each cell has 30 or so coordinates, and the neighbour graph says which cells are similar. The next question is the one most single-cell studies exist to answer: **what kinds of cell are here, and how many of each?**

Clustering answers the first half by grouping cells with similar profiles. Annotation then gives each group a biological name, usually a cell type ("CD14 monocytes") or a cell state ("cycling T cells", "interferon-responding monocytes"). Together they turn 10,000 anonymous profiles into a table of populations that can be counted, compared between conditions and tested for differential expression.

Three ideas should shape how you think about this step.

**A cluster is a hypothesis, not a fact.** A clustering algorithm will always return clusters, whether or not the cells form distinct groups. Clusters become cell types only when marker genes and biological knowledge support them. The OSCA book puts it well: clustering is like a microscope, "simply a tool to explore the data", and asking for the true number of clusters is like asking for the best magnification without saying what you want to see.

**Granularity is a choice.** Blood contains T cells; T cells contain CD4 and CD8 T cells; CD4 T cells contain naive, memory and regulatory cells; and so on. Each level is real. The right level depends on the question, and a good analysis is explicit about which level each label refers to.

**Types and states mix.** Cells also vary continuously: along differentiation, through the cell cycle, in response to stimulation. Clustering cuts continua into pieces. That is sometimes useful and sometimes misleading, and annotation has to say which.

In the standard workflow:

quality control → normalisation → feature selection → PCA → neighbour graph → **clustering** → **marker genes** → **annotation** → differential expression and composition.

The *Single-cell Best Practices* book recommends Leiden community detection on the kNN graph for clustering, and annotation that combines markers, automated classifiers and reference mapping, always checked by hand.

Pause and predict: you run clustering on cells that are all one type. Will a graph clustering method at its default settings report one cluster?

# From cells to a graph
Single-cell clustering almost always works on a **graph** of cells rather than directly on coordinates.

**Why a graph?** Cell populations are not round blobs of equal size. They can be elongated (a differentiation path), very unequal in size (40 dendritic cells beside 4,000 T cells) and of different densities. Methods that work on coordinates, such as k-means, assume roughly spherical groups of similar spread. A neighbour graph records only *who is near whom*, so a group is simply a set of cells more connected to each other than to the rest, whatever its shape. Graphs also scale well: each cell has only $k$ edges, so the graph for a million cells is sparse.

**The kNN graph.** Join each cell to its $k$ nearest cells in PC space (scanpy's default $k = 15$, counting the cell itself). The graph is built once in `sc.pp.neighbors` and reused by clustering and UMAP.

**Weighting the edges.** Three common choices:

- **UMAP connectivities**, scanpy's default: each cell weights its neighbours by $\exp(-(d - \rho)/\sigma)$, with $\rho$ the nearest-neighbour distance and $\sigma$ chosen so the weights sum to $\log_2 k$, then the two directions are combined by the fuzzy union $a + b - ab$. Leiden in scanpy uses these weights (`use_weights=True`).
- **Shared nearest neighbours with Jaccard weights**, Seurat's choice: the weight between cells $i$ and $j$ is $|N(i) \cap N(j)| / |N(i) \cup N(j)|$, where $N(i)$ is $i$'s neighbour set. Two cells that share most of their neighbours are firmly in the same region; a pair that are close but share few neighbours probably sits at a boundary.
- **Rank-based shared neighbours**, scran's default in OSCA (`k=10`, `type="rank"`): the weight depends on how highly the shared neighbours rank for both cells.

A small example of the Jaccard weight. With $k = 5$, cell $i$'s neighbours are $\{a, b, c, d, e\}$ and cell $j$'s are $\{a, b, c, f, g\}$. They share 3; the union has 7 cells; the weight is $3/7 \approx 0.43$.

**What $k$ does to clustering.** A larger $k$ connects each cell to cells further away, so groups merge: OSCA's PBMC example gives 23 clusters with $k = 5$ and 9 with $k = 50$. A smaller $k$ fragments the graph. And a population smaller than about $k$ cells cannot be densely connected within itself alone, so very rare populations need smaller $k$ (or a targeted analysis).

Pause and predict: two cells are each other's nearest neighbours but share none of their other neighbours. What would their Jaccard weight be, and what does that suggest about where they sit?

# Modularity and the resolution parameter
Graph clustering needs a score that says how good a partition of the cells into groups is. The standard score is **modularity** (Newman and Girvan, 2004).

**The idea.** A good community has many more edges inside it than you would expect by chance. "By chance" means in a random graph in which every cell keeps its degree (its total edge weight), but edges are rewired at random. In such a graph, the expected weight of edges between cells $i$ and $j$ is $k_ik_j/2m$, where $k_i$ is the degree of $i$ and $m$ the total edge weight.

**The formula.** For a partition with community $c_i$ for each cell,

$$Q = \frac{1}{2m}\sum_{i,j}\left(A_{ij} - \gamma\frac{k_ik_j}{2m}\right)\delta(c_i, c_j),$$

where $A_{ij}$ is the edge weight, $\delta(c_i, c_j) = 1$ if the cells are in the same community and 0 otherwise, and $\gamma$ is the **resolution parameter** (Reichardt and Bornholdt, 2006). Grouping the sum by community gives a form that is easier to compute by hand:

$$Q = \sum_c\left[\frac{L_c}{m} - \gamma\left(\frac{d_c}{2m}\right)^2\right],$$

with $L_c$ the total weight of edges inside community $c$ and $d_c$ the sum of the degrees of its cells. The first term rewards edges inside communities; the second is the expected share under random rewiring, multiplied by $\gamma$.

**What $\gamma$ does.** The penalty $\gamma(d_c/2m)^2$ grows with the square of a community's size. A larger $\gamma$ makes big communities expensive, so the best partition has more, smaller communities. A smaller $\gamma$ allows larger communities. Scanpy's Leiden uses this quality (the `RBConfigurationVertexPartition` of the leidenalg package, or igraph's modularity with a resolution) with default `resolution=1`.

**A worked case, done by hand.** Take two triangles joined by one edge: cells 0, 1, 2 form a triangle, cells 3, 4, 5 form another, and an edge joins 2 and 3. There are $m = 7$ edges. Cells 2 and 3 have degree 3; the others have degree 2.

- **Split** into the two triangles: each has $L_c = 3$ and $d_c = 2 + 2 + 3 = 7$, so $Q = 2\left[\frac{3}{7} - \gamma\left(\frac{7}{14}\right)^2\right] = \frac{6}{7} - \frac{\gamma}{2}$.
- **Merged** into one community: $L_c = 7$, $d_c = 14$, so $Q = 1 - \gamma$.

The split is better when $\frac{6}{7} - \frac{\gamma}{2} > 1 - \gamma$, that is when $\gamma > \frac{2}{7} \approx 0.286$. At the default $\gamma = 1$, the split scores $0.357$ against $0$ for the merged graph. (Leiden on this graph returns the two triangles at $\gamma = 1$ and one community at $\gamma = 0.2$; igraph's modularity function gives the same values.)

::: viz plot x=0:2 y=-1:1 | Modularity of two triangles joined by a bridge of weight w, against the resolution γ (horizontal axis): "merged" is one community, "split" is the two triangles. With w = 1 the lines cross at γ = 2/7 ≈ 0.29, so any resolution above that splits the graph. Now drag w up to 6, a bridge as heavy as the two triangles' own edges together: the crossing moves to γ = 2w/(6 + w) = 1, so at scanpy's default resolution the two groups are only just kept apart. Strong links between groups need higher resolution to separate them.
merged = 1 - x
split = 6/(6 + w) - x/2
param w = 1 [0, 6]
:::

The general lesson of this example: whether two groups are reported separately depends on how strongly they are linked *relative to the resolution*. There is no resolution-free answer to "are these one population or two?".

**Two known limits of modularity.** First, the **resolution limit** (Fortunato and Barthélemy, 2007): at a fixed $\gamma$, communities smaller than a scale set by the size of the whole graph can be merged even if they are clearly distinct, so a small population in a big dataset can vanish into a neighbour. Raising the resolution or sub-clustering helps. Second, modularity has many near-optimal partitions, so the exact result depends on the algorithm's random choices.

Pause and predict: you double the number of cells in a dataset by adding a large, unrelated population. Could a small cluster that was separate before now merge with its neighbour at the same resolution?

# The Louvain and Leiden algorithms
Finding the partition with the highest modularity exactly is computationally infeasible for large graphs (it is NP-hard), so fast heuristics are used.

**Louvain** (Blondel et al., 2008) repeats two phases.

1. **Local moving.** Start with every cell in its own community. Visit cells in turn; move each to the neighbouring community that increases $Q$ the most (or leave it). Repeat until no move helps.
2. **Aggregation.** Collapse each community into a single node, with edge weights summed, and repeat local moving on the smaller graph.

It is fast and was the single-cell standard for years. But Traag, Waltman and van Eck (2019) showed a serious flaw: Louvain can produce communities that are **badly connected, or even disconnected**. A cell that bridged two parts of a community can be moved out during local moving, leaving the remainder in two pieces that are still called one community. In their experiments, up to 25% of communities were badly connected and up to 16% disconnected.

**Leiden** (Traag, Waltman and van Eck, 2019) adds a third phase and speeds up the first.

::: viz steps | One iteration of the Leiden algorithm. Step through and notice what the refinement phase adds: communities are only ever aggregated from well-connected pieces, which is why Leiden cannot return a disconnected community.
**1. Start.** Each cell is in its own community (or, on later iterations, in the community found previously).
--- step
**2. Fast local moving.** Put all cells in a queue. Take a cell, move it to the neighbouring community that most increases the quality (modularity with resolution $\gamma$), and add its neighbours that are not in that community back to the queue. Stop when the queue is empty. Only cells whose neighbourhood changed are revisited, which is what makes this fast.
--- step
**3. Refinement.** Within each community from step 2, start again from single cells and merge them only into sub-communities that are well connected to the rest of their community, with some randomness in the choice. A community that was really two loosely joined pieces is refined into those pieces.
--- step
**4. Aggregation.** Collapse each *refined* sub-community into one node, but start the aggregated graph with the communities from step 2. Repeat steps 2 to 4 on the smaller graph until nothing changes.
--- step
**5. Iterate.** Run the whole procedure again from the result. Scanpy's `n_iterations=-1` repeats until the partition stops changing; `n_iterations=2`, used in the *Single-cell Best Practices* book and the default in the underlying packages, is much faster and usually enough.
:::

The guarantees: every community Leiden returns is connected, and with iteration it converges to partitions in which every subset of every community is locally optimally assigned. It is also faster than Louvain. Because Louvain's main implementation is no longer maintained, the *Single-cell Best Practices* book recommends Leiden.

**In scanpy.** `sc.tl.leiden(adata, resolution=1.0, flavor="igraph", n_iterations=2, key_added="leiden")`. The default `flavor` in scanpy 1.x is `"leidenalg"` (the original package), and scanpy has announced that it will change in version 2; `flavor="igraph"` is the faster implementation in igraph, and the book uses it. The labels go to `adata.obs[key_added]` as strings `"0"`, `"1"`, and so on.

**Randomness.** Both algorithms visit cells in random order and break ties at random, so results can depend on the seed (`random_state`, default 0; the `rng` argument in newer scanpy). On well-separated data this rarely matters; at high resolution it can.

Pause and predict: Leiden returns a cluster that looks like two separate islands on the UMAP. Is that cluster disconnected in the graph?

# Choosing a resolution and checking clusters
Every clustering result depends on choices: $k$, the number of PCs, the resolution and the seed. The aim is not to find the one right setting but to find the structure that **does not depend much on the setting**, and to report the level of detail you chose.

**Sweep the resolution.** Run Leiden at several resolutions and save each under its own key, as the *Single-cell Best Practices* book does (0.25, 0.5 and 1.0). On scanpy's bundled `pbmc68k_reduced` data (700 real blood cells from the public 10x Genomics data of Zheng et al., 2017, reduced to 765 genes), resolutions 0.25, 0.5, 1.0 and 2.0 gave 7, 8, 10 and 15 clusters. Look at how clusters split as the resolution rises. A cluster that splits cleanly into two groups with distinct markers is evidence of real substructure; a cluster that shatters into many pieces with no distinct markers is a sign of over-clustering.

**Compare clusterings with the adjusted Rand index.** The Rand index is the fraction of pairs of cells on which two clusterings agree (both together, or both apart). The **adjusted** Rand index (ARI) corrects it for chance: 1 for identical partitions, about 0 for unrelated ones. With a contingency table $n_{ij}$ (cells in cluster $i$ of the first clustering and $j$ of the second), row sums $a_i$, column sums $b_j$ and $n$ cells,

$$\text{ARI} = \frac{\sum_{ij}\binom{n_{ij}}{2} - E}{\frac{1}{2}\left[\sum_i\binom{a_i}{2} + \sum_j\binom{b_j}{2}\right] - E}, \qquad E = \frac{\sum_i\binom{a_i}{2}\sum_j\binom{b_j}{2}}{\binom{n}{2}}.$$

Worked example 2 computes one by hand. The ARI is invariant to relabelling, so it compares partitions, not names.

**Check stability across seeds.** At resolution 1.0 on `pbmc68k_reduced`, five seeds gave ARIs against the first of 1.000, 0.995, 1.000 and 1.000: stable. On the simulated seven-type data of the dimensionality reduction lesson, resolutions from 0.1 to 1.5 all returned the seven true types exactly (ARI 1.000). At resolution 2.0, the 814 CD4 T cells, a population with **no** substructure in the simulation, were split into pieces of 345, 339 and 130 cells, and different seeds split them differently (ARIs between seeds of 0.83 to 0.87). Instability across seeds is a warning that the splits are not supported by the data.

**Beware splitting a homogeneous population.** The extreme case makes the point. We simulated 800 cells that all draw counts from the same expression profile: one population with no structure at all. At resolutions 0.1, 0.25 and 0.5, Leiden returned one cluster. At the default resolution of 1.0 it returned **13**. Every one of those clusters would get "markers" if you asked (the marker section shows what goes wrong). At the default settings, a graph clustering method will divide even a perfectly uniform population.

**Internal measures.** The **silhouette** of a cell compares its mean distance to its own cluster ($a$) with its mean distance to the nearest other cluster ($b$): $s = (b - a)/\max(a, b)$, between $-1$ and 1. A high mean silhouette means compact, well-separated clusters. It is useful for comparing settings on the same data, but it favours round clusters and is computed in PC space, where noise dimensions shrink all values. Modularity itself is not a good guide to resolution, because it is defined relative to $\gamma$.

**Agreement with external labels.** When some labels exist (for example sorted populations, or a reference annotation), the ARI with them can guide the choice. On `pbmc68k_reduced`, the ARI with the provided `bulk_labels` (assigned in the original study by correlating cells with sorted bulk profiles) was 0.447, 0.494, 0.498 and 0.350 at resolutions 0.25, 0.5, 1.0 and 2.0. The labels themselves are imperfect, so a moderate ARI does not mean the clustering is wrong.

**Sub-clustering.** Rather than raising the resolution everywhere, you can re-cluster one cluster on its own: select its cells, reselect variable genes, recompute PCA and the graph, and cluster again (`sc.tl.leiden(adata, restrict_to=("leiden", ["2"]))` does a quick version on the existing graph). This finds finer structure where you expect it (for example T cell subsets) without fragmenting everything else. The *Single-cell Best Practices* book warns that sub-clustering "can also lead to patterns that are only due to noise", so every sub-cluster needs its own marker evidence.

**A practical procedure.**

1. Cluster at three to five resolutions.
2. Check which clusters are stable across resolutions and seeds.
3. Pick the resolution that separates the populations your question needs, and no finer.
4. Merge clusters that have no distinct markers; sub-cluster where a known distinction is hidden.
5. Record the resolution, seed, $k$ and number of PCs.

Pause and predict: at resolution 0.5 a cluster contains 200 cells; at 1.0 it splits into three clusters of 70, 68 and 62 that have no genes distinguishing them. What should you report?

# Other clustering methods
Graph-based community detection is the default, but other methods are worth knowing, both because they are used and because their failures teach what the graph methods avoid.

**k-means.** Choose $k$ centres, assign each cell to its nearest centre, move each centre to the mean of its cells, and repeat until nothing changes. Each step can only lower the within-cluster sum of squares, so the algorithm always converges, but only to a **local** optimum that depends on the starting centres. On the simulated seven-type data (30 PCs), k-means with $k = 7$ and the best of 10 random starts recovered the types exactly (ARI 1.000). With a single random start, ten different seeds gave ARIs from 0.80 to 1.00: two starts found the true partition and eight merged or split populations. With $k = 10$, the ARI fell to 0.709, because k-means must produce exactly $k$ clusters and so cuts real populations. k-means also favours round clusters of similar size. OSCA uses it mainly for **vector quantisation**: run it with a large $k$ (say 1,000 centres) to compress the data, then cluster the centres with a graph method.

::: viz kmeans k=3 clusters=4 seed=11 | k-means on four true groups with k = 3. Press Step repeatedly until no point changes cluster: two true groups must share a centre, because k-means has to return exactly k clusters. Set k to 4 and press New start several times, stepping to convergence each time: depending on the start, k-means may find the four groups, or it may settle with one centre covering two groups while two centres share one. This dependence on the start is why software runs many starts and keeps the best.
:::

**Hierarchical clustering.** Agglomerative methods merge the two closest clusters repeatedly, building a tree (dendrogram) that can be cut at any height. Ward's linkage, which merges the pair that least increases the within-cluster sum of squares, is OSCA's choice and gave ARI 1.000 on the simulation with seven clusters. The tree is attractive because it shows nested granularity, but the cost grows with the square of the number of cells, so it is practical only for small data or as a second step on k-means centres or on cluster means. In scanpy, `sc.tl.dendrogram(adata, groupby="leiden")` builds a tree of **clusters** (from their mean PCs, Pearson correlation and complete linkage by default) to order plots.

**Never cluster on UMAP coordinates.** k-means on the two UMAP coordinates of the simulation happened to recover the types (ARI 1.000) because the types are well separated. That is luck, not method: the dimensionality reduction lesson shows that UMAP keeps only about one in nine of each cell's nearest neighbours and distorts sizes and distances. Cluster on the graph from the PCs and use UMAP to display the result.

# Marker genes
Once you have clusters, you need to know what distinguishes them. **Marker genes** are genes expressed much more in one cluster than in the others. They serve two purposes: annotating clusters (a cluster with high `CD79A` and `MS4A1` is B cells) and checking them (a cluster without any distinctive genes may not be a real population).

**Ranking genes for a cluster.** Scanpy's `sc.tl.rank_genes_groups(adata, groupby="leiden", method="wilcoxon")` compares each cluster with all other cells (`reference="rest"`), gene by gene. The Wilcoxon rank-sum (Mann–Whitney) test ranks all cells' values of a gene and asks whether the cluster's cells have systematically higher ranks. It is the method the *Single-cell Best Practices* book uses. Note that scanpy 1.x defaults to `method="t-test"` (a Welch $t$-test), and has announced a change in version 2, so always set the method explicitly.

For each gene and cluster, scanpy reports a score, a log fold change (`logfoldchanges`, a log2 ratio of mean expression), p-values with Benjamini–Hochberg adjustment (`pvals_adj`) and, with `pts=True`, the fraction of cells in the cluster and in the rest with non-zero expression (`pct_nz_group`, `pct_nz_reference`). `sc.get.rank_genes_groups_df(adata, group="3")` returns them as a table.

**What makes a good marker.** A good marker is **specific** as well as strong: high in the cluster, low or absent elsewhere. Three numbers capture this together:

- a large log fold change;
- a high detection fraction in the cluster (say above 0.25);
- a low detection fraction in the rest (say below 0.5, or much lower for a crisp marker).

`sc.tl.filter_rank_genes_groups` applies exactly these filters, with defaults `min_in_group_fraction=0.25`, `min_fold_change=1` and `max_out_group_fraction=0.5` (the *Single-cell Best Practices* book tightens the last to 0.2). On `pbmc68k_reduced`, cluster 3's top gene was `FCER1A`, detected in 96% of the cluster's cells and 2% of the rest with a log2 fold change of 9.3: a superb marker. Cluster 0's top gene, `FTL`, was detected in 100% of cells both inside and outside the cluster: higher on average, but useless for identifying the cluster. Ranking by score alone would mislead; reading the detection fractions does not.

**The AUROC view.** A marker's quality can also be expressed as the area under the ROC curve for classifying cluster cells against the rest by that one gene. It equals the probability that a random cluster cell has a higher value than a random other cell (ties count one half), and it is the Mann–Whitney statistic divided by the number of pairs. For example, if four cluster cells have values $3, 4, 5, 0$ and five other cells $0, 0, 1, 2, 0$: each of 3, 4 and 5 beats all five others (15 wins), and 0 ties with three others (1.5), so $\text{AUROC} = 16.5/20 = 0.825$. A value of 1 is a perfect marker, 0.5 useless. OSCA's `scoreMarkers` reports AUROC and Cohen's $d$ for exactly this reason.

**Why marker p-values are not evidence for the clusters: double dipping.** The clusters were found *because* their cells differ in expression. Testing whether the same cells differ in expression between those clusters uses the data twice, so the p-values are far too small. Even with no real groups, they come out "significant". We showed this on the homogeneous simulation of 800 identical cells: Leiden at resolution 1.0 made 13 clusters, and the Wilcoxon test then reported **12** genes with adjusted p-value below 0.05, although there were no real differences at all.

**Count splitting** (Neufeld et al., 2022) is one fix. Split each count into two independent halves by binomial thinning: for a count $Y$, draw $Y^{(1)} \sim \text{Bin}(Y, 0.5)$ and set $Y^{(2)} = Y - Y^{(1)}$. For Poisson counts the halves are independent (for negative binomial counts, approximately so). Cluster on the first half, test on the second. On the same homogeneous cells, clustering the first half gave 14 clusters, and testing on the second half found **0** significant genes, as it should.

So in practice: **use marker genes to rank and describe, not to prove** that clusters are distinct. Real differential expression between conditions is a separate step, done with pseudobulk methods on samples (the next lesson in this unit).

Pause and predict: a cluster's top marker has log2 fold change 6, is detected in 30% of the cluster and 1% of other cells. Is it a good marker, and what does the 30% tell you?

# Manual annotation with markers
Manual annotation means naming clusters by the known markers they express. It remains the most trusted method, and every other method is checked against it.

**Two directions.** Start from **known markers** and see where they are expressed (a dot plot of a marker list across clusters). Or start from each cluster's **top-ranked genes** and recognise what they mean. Good annotation uses both.

**Canonical markers for blood (PBMCs).** These are the markers of the classic scanpy and Seurat PBMC 3k tutorials and much of the literature:

| Population | Positive markers |
|---|---|
| T cells (all) | `CD3E`, `CD3D` |
| CD4 T cells | `IL7R`, `CD4` |
| CD8 T cells | `CD8A`, `CD8B` |
| NK cells | `GNLY`, `NKG7` (also `KLRF1`, `NCAM1`), without `CD3E` |
| B cells | `MS4A1`, `CD79A` |
| Plasma cells | `MZB1`, `JCHAIN` (formerly `IGJ`), `TNFRSF17` |
| CD14 monocytes | `CD14`, `LYZ`, `S100A8` |
| FCGR3A monocytes | `FCGR3A`, `MS4A7` |
| Dendritic cells | `FCER1A`, `CST3`, `CLEC10A` (cDC2) |
| Plasmacytoid dendritic cells | `LILRA4`, `CLEC4C`, `IL3RA` |
| Platelets | `PPBP` |
| Progenitors | `CD34` |

**Negative markers matter as much as positive ones.** NK cells and CD8 T cells share cytotoxic genes (`NKG7`, `GZMA`, `CST7`); what separates them is that NK cells lack `CD3E`. Monocytes and dendritic cells share `LYZ` and `CST3`. The *Single-cell Best Practices* marker table includes explicit negative markers for this reason.

::: viz venn | Gene logic for lymphocytes. A: cells expressing CD3E (the T cell receptor complex). B: cells expressing NKG7 (cytotoxic granules). Shade the region that should be NK cells, then press Check. Notice that NKG7 alone cannot tell NK cells from cytotoxic CD8 T cells (A and B); the negative marker does the work.
A: CD3E+
B: NKG7+
check: B and not A
preset: A and B | Cytotoxic T cells
preset: A and not B | Other T cells
:::

**Annotate clusters, not single cells.** In sparse data a marker is often missing from a cell that does express it. In the seven-type simulation, `CD8A` was detected in only 72.7% of CD8 T cells and `MS4A1` in 59.1% of B cells. Assigning each cell to the type with the highest marker score (`sc.tl.score_genes`) labelled only 77.4% of cells correctly, while assigning each **cluster** by its mean score labelled 100% correctly. Clusters pool evidence across cells; that is why the book recommends cluster-level annotation, with cell-level labels used carefully.

**A real annotation.** Here is how the eight clusters of `pbmc68k_reduced` at resolution 0.5 read, from their top-ranked genes and the canonical table (cluster sizes 180, 37, 171, 157, 33, 74, 35 and 13).

- **0: Monocytes.** `LST1`, `AIF1`, `FCGR3A` (detected in 99% against 8%), `FCER1G`, `TYROBP`. The provided labels put 123 CD14 monocytes and 52 "dendritic" cells here; the 765-gene subset lacks `CD14`, so the CD14 and FCGR3A monocyte split cannot be made cleanly at this level.
- **1: NK cells (mostly).** `NKG7`, `GNLY`, `CTSW`, `GZMB`. `CD3E` is detected in 54% of these cells, against 92% in the T cell cluster but also about 25% in monocytes and B cells in this dataset, so it is reduced rather than absent; 7 of the 37 cells carry the provided CD8+ cytotoxic T label. Sub-clustering would be needed to separate NK cells from cytotoxic T cells cleanly.
- **2: T cells.** `CD3D`, `IL32`, `CD3E`. CD4 and CD8 subsets are mixed at this resolution and would need sub-clustering.
- **3: Dendritic cells (FCER1A+).** `FCER1A` (96% against 2%), `CLEC10A` (82% against 1%), HLA class II genes: a cDC2-like population.
- **4: Plasma cells.** `MZB1`, `IGJ`, `TNFRSF17` (97% against 1%). The provided labels call 30 of these 33 cells "CD19+ B", because the original labels came from correlation with sorted B cells, which include no plasma cells. Markers can correct reference labels.
- **5: B cells.** `CD79A`, `CD79B`, `MS4A1`.
- **6: Dendritic cells (IRF8+), unresolved.** `IRF8`, `CPVL`, HLA class II. High `IRF8` fits either plasmacytoid or type 1 conventional dendritic cells, and the subset contains none of the genes (`LILRA4`, `CLEC4C`, `CLEC9A`) that would decide. The honest label says so.
- **7: CD34+ progenitors.** All 13 cells carry the provided CD34+ label; top genes include `PRSS57` and `NFE2`, which fit haematopoietic progenitors, although `CD34` itself is not in the 765 genes.

**Habits of good manual annotation.**

- Use a dot plot (`sc.pl.dotplot(adata, markers, groupby="leiden")`): dot size shows detection fraction, colour shows mean expression.
- Name the level of each label (lineage, type, subtype, state).
- Prefer "unresolved" or "unknown" to a guess.
- Merge clusters that receive the same label and share markers; keep the clustering key so the merge is traceable.
- Use Cell Ontology terms where possible, so labels can be compared across studies.

# Automated annotation and reference mapping
Manual annotation is slow, subjective and hard to scale to large atlases. Automated methods help, and the *Single-cell Best Practices* book is clear about their status: "It is very important to check the automated annotation manually before simply taking them!"

**Gene set scores.** `sc.tl.score_genes(adata, gene_list)` gives each cell the mean expression of a marker set minus the mean of a control set: by default 50 control genes per marker gene (`ctrl_size=50`), sampled from the same expression bins (25 bins, `n_bins=25`), so that a set of highly expressed genes does not score highly just for being highly expressed. Scores are a quick first pass and work best averaged over clusters.

**Marker-based classifiers.** Garnett and CellAssign use a small predefined marker list per type and a statistical model to assign cells.

**Classifiers trained on reference atlases.** CellTypist (Conde et al., 2022) trains regularised logistic regression on thousands of genes from large annotated immune atlases and ships pre-trained models (for example `Immune_All_Low.pkl` for fine labels and `Immune_All_High.pkl` for coarse ones). Its **majority voting** option over-clusters the query and gives every cell in a small cluster the most common prediction, combining the classifier with the cluster-level principle above. Clustifyr correlates cluster profiles with reference profiles.

**Reference mapping and label transfer.** Project the query cells into a reference's space and let each query cell take the labels of its nearest reference cells. Scanpy's `sc.tl.ingest` projects onto the reference PCA (and UMAP) and transfers labels by kNN; Symphony, Azimuth and scArches (Lotfollahi et al., 2022) do the same with integrated or learned reference spaces, the last by fine-tuning a reference scVI model on the query.

**A demonstration.** We split the 700 annotated `pbmc68k_reduced` cells at random into a reference of 350 and a query of 350, and transferred the labels of the previous section.

- kNN transfer (15 neighbours in the reference's 30-component PCA): 94.3% agreement with the manual labels.
- Logistic regression on all 765 genes, in the spirit of CellTypist: 98.3% agreement.

(Scanpy's own `sc.tl.ingest` was also tried, on the seven-type simulation. In the environment used to check this lesson, with scanpy 1.13.1 and umap-learn 0.6.1, its UMAP step failed. With `embedding_method="pca"` its projection of the query matched a direct computation exactly, yet its transferred labels agreed with the true types for only 88.6% of query cells, while a plain 15-nearest-neighbour classifier on the same projection was 100% correct. That is why the demonstration does the kNN step explicitly. Check any tool's output against a simple baseline.)

**The most important failure: a type the reference does not contain.** A classifier can only output labels it was trained on. We removed plasma cells from the reference and classified the query again. Of the 15 query plasma cells, 11 were called B cells, 3 T cells and 1 a monocyte: every one was confidently given a wrong label. Their median top probability was 0.913 against 0.998 for other cells, so confidence was lower, but a cut-off at 0.9 flagged only 7 of the 15, while also flagging 26 of the 335 correctly labelled cells.

The lessons:

- Use a reference that matches your tissue, species and technology, and ideally contains every population you expect.
- Treat low confidence as a reason to look, not as a reliable detector of novel types.
- Check automated labels against markers, cluster by cluster: plasma cells have `MZB1` and `TNFRSF17`, which B cells lack, whatever the classifier says.
- Cross-tabulate automated labels against your clusters; a cluster split between several labels, or a label spread over several clusters, needs attention.

**Language models.** Large language models can suggest a label from a cluster's top genes. The book treats this as at most a first pass and is particularly cautious for novel states; the same checks apply.

Pause and predict: an automated method labels a cluster "CD14 monocytes" with high confidence, but the cluster has high `PPBP` and few detected genes. What would you check?

# When clusters mislead
Some clusters are not cell types at all. Recognising them is part of annotation.

- **Doublets.** Two cells in one droplet express markers of both, for example `CD3E` and `LYZ`, and often have high total counts. Doublets can form their own small cluster between two populations, or bridge them on the UMAP. Check doublet scores from QC; a cluster expressing two unrelated programmes is suspicious.
- **Low-quality cells.** Damaged cells with high mitochondrial fractions and few genes can cluster together, with "markers" that are mitochondrial or ribosomal genes. Colour clusters by QC metrics.
- **Ambient RNA.** Highly expressed genes from abundant types (haemoglobin, `LYZ`) leak into every droplet, making weak, broad "expression" that can blur annotation.
- **Batch or sample.** If a cluster contains cells from only one sample, it may be a batch effect rather than a population. Cross-tabulate clusters against samples; integration may be needed.
- **Cell cycle.** Cycling cells of several types can cluster together on proliferation genes (`MKI67`, `TOP2A`). That is a state, not a type: annotate it as such, or regress cell cycle scores if it hides the types.
- **Over-clustering.** As the homogeneous simulation showed, a uniform population splits at high resolution. Splits with no distinct markers and no stability across seeds should be merged.
- **Continua.** A differentiation path cut into clusters gives "types" that are really positions along a trajectory. Trajectory methods (diffusion pseudotime, PAGA) describe these better.

On `pbmc68k_reduced`, cluster 7's top-ranked genes at first glance look like housekeeping genes (`HNRNPA1`, `NPM1`, `RPS24`), which might suggest a low-quality cluster. Reading further down the list (`PRSS57`, detected in 85% against 1%; `NFE2`) and checking the provided labels (all 13 cells CD34+) shows a genuine, rare progenitor population. Read beyond the top few genes before deciding.

# Clustering and annotation in scanpy, step by step
Here is a complete pass on scanpy's bundled `pbmc68k_reduced` data, which needs no download. (The public PBMC 3k dataset could not be downloaded in the environment used to check this lesson; with internet access, run the same steps after QC, normalisation, feature selection and PCA on `sc.datasets.pbmc3k()`.)

```python
import numpy as np, pandas as pd, scanpy as sc
from sklearn.metrics import adjusted_rand_score

pbmc = sc.datasets.pbmc68k_reduced()            # 700 real PBMCs, ships with scanpy
adata = pbmc.raw.to_adata()                     # log-normalised values for 765 genes
adata.obs = pbmc.obs.copy()

sc.pp.pca(adata, n_comps=50, svd_solver="arpack")
sc.pp.neighbors(adata, n_neighbors=15, n_pcs=30)

# 1. A resolution sweep, each result under its own key.
for res in (0.25, 0.5, 1.0, 2.0):
    sc.tl.leiden(adata, resolution=res, flavor="igraph", n_iterations=2,
                 key_added=f"leiden_{res}", random_state=0)
    print(res, adata.obs[f"leiden_{res}"].nunique())

# 2. Stability across random seeds at one resolution.
runs = []
for seed in range(5):
    sc.tl.leiden(adata, resolution=1.0, flavor="igraph", n_iterations=2, key_added="tmp", random_state=seed)
    runs.append(adata.obs["tmp"].to_numpy())
print([round(adjusted_rand_score(runs[0], r), 3) for r in runs[1:]])

# 3. Marker genes for the chosen clustering.
key = "leiden_0.5"
sc.tl.rank_genes_groups(adata, groupby=key, method="wilcoxon", pts=True, key_added="markers")
top = sc.get.rank_genes_groups_df(adata, group=None, key="markers")
print(top.groupby("group").head(4)[["group", "names", "logfoldchanges", "pct_nz_group", "pct_nz_reference"]].round(2).to_string())
```

This printed 7, 8, 10 and 15 clusters for the four resolutions, seed ARIs of `[1.0, 0.995, 1.0, 1.0]`, and the marker table read in the manual annotation section (for example `FCER1A` in cluster 3 with log2 fold change 9.34 and detection 0.96 against 0.02).

Annotation is then a dictionary from cluster to label, applied and recorded:

```python
annotation = {"0": "Monocytes", "1": "NK cells", "2": "T cells", "3": "Dendritic cells (FCER1A+)",
              "4": "Plasma cells", "5": "B cells", "6": "Dendritic cells (IRF8+, unresolved)", "7": "CD34+ progenitors"}
adata.obs["cell_type"] = adata.obs[key].map(annotation).astype("category")
print(pd.crosstab(adata.obs["cell_type"], adata.obs["bulk_labels"]).to_string())
adata.uns["annotation"] = {"clustering": key, "resolution": 0.5, "n_pcs": 30, "n_neighbors": 15,
                           "markers": "wilcoxon on log-normalised values", "labels": annotation}
```

Label transfer and the unseen-type test:

```python
from sklearn.decomposition import PCA
from sklearn.neighbors import KNeighborsClassifier
from sklearn.linear_model import LogisticRegression

rng = np.random.default_rng(0)
order = rng.permutation(adata.n_obs)
ref, qry = adata[order[:350]], adata[order[350:]]
Xr, Xq = ref.X.toarray(), qry.X.toarray()
yr, yq = ref.obs["cell_type"].astype(str).to_numpy(), qry.obs["cell_type"].astype(str).to_numpy()

pca = PCA(n_components=30, svd_solver="arpack", random_state=0).fit(Xr)   # reference space
knn = KNeighborsClassifier(n_neighbors=15).fit(pca.transform(Xr), yr)      # kNN label transfer
lr = LogisticRegression(max_iter=5000).fit(Xr, yr)                         # a CellTypist-style classifier
print("kNN agreement", round((knn.predict(pca.transform(Xq)) == yq).mean(), 3))
print("logistic agreement", round((lr.predict(Xq) == yq).mean(), 3))

# A type the reference has never seen: drop plasma cells from the reference.
keep = yr != "Plasma cells"
lr_np = LogisticRegression(max_iter=5000).fit(Xr[keep], yr[keep])
conf = lr_np.predict_proba(Xq).max(axis=1)
is_pc = yq == "Plasma cells"
print("plasma cells called", pd.Series(lr_np.predict(Xq)[is_pc]).value_counts().to_dict())
print("median confidence: plasma", round(float(np.median(conf[is_pc])), 3), "others", round(float(np.median(conf[~is_pc])), 3))
print("below 0.9: plasma", int((conf[is_pc] < 0.9).sum()), "of", int(is_pc.sum()), "; others", int((conf[~is_pc] < 0.9).sum()), "of", int((~is_pc).sum()))
```

This printed agreements of 0.943 and 0.983; plasma cells called `{'B cells': 11, 'T cells': 3, 'Monocytes': 1}`; median confidences 0.913 and 0.998; and 7 of 15 plasma cells against 26 of 335 others below 0.9.

Finally, over-clustering and count splitting on a simulated homogeneous population:

```python
import anndata as ad, scipy.sparse as sp

def homogeneous_counts(n_cells=800, n_genes=5000, seed=0, theta=100.0):
    """One cell type: every cell draws from the same expression profile."""
    rng = np.random.default_rng(seed)
    profile = rng.lognormal(0.0, 2.0, n_genes); profile /= profile.sum()
    depth = rng.lognormal(np.log(2300), 0.45, n_cells)
    mu = depth[:, None] * profile[None, :]
    return rng.negative_binomial(theta, theta / (theta + mu)).astype(np.int64)

def cluster(counts, resolution=1.0):
    a = ad.AnnData(sp.csr_matrix(counts.astype(np.float32)))
    a.layers["counts"] = a.X.copy()
    sc.pp.normalize_total(a); sc.pp.log1p(a)
    sc.pp.highly_variable_genes(a, flavor="seurat_v3", n_top_genes=1000, layer="counts")
    sc.pp.pca(a, n_comps=30, mask_var="highly_variable"); sc.pp.neighbors(a, n_neighbors=15)
    sc.tl.leiden(a, resolution=resolution, flavor="igraph", n_iterations=2, random_state=0)
    return a

def n_significant(a):
    sc.tl.rank_genes_groups(a, "leiden", method="wilcoxon")
    return sum(int((sc.get.rank_genes_groups_df(a, group=g)["pvals_adj"] < 0.05).sum())
               for g in a.obs["leiden"].cat.categories)

Y = homogeneous_counts()
same = cluster(Y)
print("clusters in one homogeneous population:", same.obs["leiden"].nunique())
for res in (0.1, 0.25, 0.5):
    print(res, cluster(Y, res).obs["leiden"].nunique())
print("'markers' when testing on the same data:", n_significant(same))

train = np.random.default_rng(1).binomial(Y, 0.5)   # count splitting: thin each count in two
test = Y - train
split = cluster(train)
b = ad.AnnData(sp.csr_matrix(test.astype(np.float32))); sc.pp.normalize_total(b); sc.pp.log1p(b)
b.obs["leiden"] = pd.Categorical(split.obs["leiden"].to_numpy())
print("clusters from the training half:", split.obs["leiden"].nunique(), "; 'markers' in the test half:", n_significant(b))
```

This printed 13 clusters at resolution 1.0 and one at 0.1, 0.25 and 0.5; 12 "markers" on the same data; and 14 training clusters with 0 markers in the test half.

Habits to notice: every clustering is kept under a key that names its resolution; the method of `rank_genes_groups` is set explicitly; the annotation is a dictionary stored in `adata.uns`; automated labels are compared with a baseline and with markers; and the unseen-type test is run deliberately, not discovered by accident.

# How this is assessed, and what good looks like
In university modules and applied single-cell assessments, this topic appears as calculations, interpretation of marker tables and plots, notebook tasks and critique.

**Type 1: compute.** Modularity of small partitions with a resolution; the resolution at which a partition changes; Jaccard weights; the adjusted Rand index from a contingency table; AUROC of a marker; a gene set score. Method: write the formula, list the quantities ($m$, $L_c$, $d_c$; or $n_{ij}$, $a_i$, $b_j$), and check a limiting case (one community, identical partitions, a perfect marker).

**Type 2: interpret.** A marker table or dot plot: name each cluster, give the markers that support it (positive and negative), and flag clusters that are doublets, low quality or unresolved. Method: go cluster by cluster, quote detection fractions, and give the level of each label.

**Type 3: choose and justify.** "Which resolution?", "Manual or automated annotation?" Method: state the choice, the evidence (stability across resolutions and seeds, markers for each split), and the check (marker agreement, cross-tabulation with a reference).

**Type 4: critique.** Look for: one resolution with no sweep; clusters with no distinct markers reported as new types; marker p-values used as proof that clusters differ; annotation of single cells from one marker; automated labels accepted without checking; a reference that lacks expected types; clusters made of one sample; clustering on UMAP coordinates; no record of resolution, seed and $k$.

The habit that earns marks: **every cluster label comes with its evidence, its level of detail, and a statement of how it was checked.**

# Worked examples
::: example d1 | Jaccard weights in a shared-neighbour graph
With $k = 5$, cell P's neighbours are $\{a, b, c, d, e\}$, cell Q's are $\{a, b, c, f, g\}$ and cell R's are $\{f, g, h, i, j\}$.
(a) Compute the Jaccard weights P–Q, P–R and Q–R.
(b) Which pair is most firmly in the same region, and which pair is most likely to be in different populations?
--- solution
(a) P–Q: shared $\{a, b, c\}$, 3; union $\{a, b, c, d, e, f, g\}$, 7; weight $3/7 \approx 0.429$. P–R: shared none; weight $0$. Q–R: shared $\{f, g\}$, 2; union $\{a, b, c, f, g, h, i, j\}$, 8; weight $2/8 = 0.25$.

(b) P and Q share most neighbours, so they are firmly in the same region. P and R share none: in the shared-neighbour graph they are not linked at all, and they probably belong to different populations. Q sits between them, sharing some neighbours with each: a boundary cell, or a cell in a transition.
:::

::: example d2 | The adjusted Rand index from a contingency table
Six cells are clustered twice. Clustering A gives $\{1, 1, 1, 2, 2, 2\}$ and clustering B gives $\{1, 1, 2, 2, 2, 2\}$ for cells 1 to 6.
(a) Write the contingency table.
(b) Compute the ARI.
(c) Interpret it.
--- solution
(a) Rows are A's clusters, columns B's. A1 contains cells 1, 2, 3: two are in B1 and one in B2. A2 contains cells 4, 5, 6: all three in B2.

| | B1 | B2 | row sum |
|---|---|---|---|
| A1 | 2 | 1 | 3 |
| A2 | 0 | 3 | 3 |
| column sum | 2 | 4 | 6 |

(b) $\sum\binom{n_{ij}}{2} = \binom{2}{2} + \binom{1}{2} + \binom{0}{2} + \binom{3}{2} = 1 + 0 + 0 + 3 = 4$.
$\sum\binom{a_i}{2} = 3 + 3 = 6$; $\sum\binom{b_j}{2} = 1 + 6 = 7$; $\binom{6}{2} = 15$.
Expected index $E = 6 \times 7/15 = 2.8$. Maximum $= \frac{1}{2}(6 + 7) = 6.5$.
$\text{ARI} = (4 - 2.8)/(6.5 - 2.8) = 1.2/3.7 \approx 0.324$. (scikit-learn's `adjusted_rand_score` gives 0.3243.)

(c) One cell of six changed cluster, yet the ARI is only 0.32. The ARI counts pairs, and with so few cells one move changes many pairs. On thousands of cells, an ARI of 0.32 would mean the clusterings substantially disagree; here it reflects the small size. Always read an ARI alongside the contingency table.
:::

::: example d2 | Modularity and the resolution at which a graph splits
Two triangles (cells 0, 1, 2 and cells 3, 4, 5) are joined by one edge between cells 2 and 3. All edges have weight 1.
(a) Compute the modularity, with resolution $\gamma$, of the partition into the two triangles and of the single community.
(b) Find the resolution above which the split is preferred.
(c) Compute the modularity of the partition into six singletons at $\gamma = 1$, and explain why it is negative.
--- solution
(a) $m = 7$. Degrees: cells 2 and 3 have 3, the others 2; total $2m = 14$.
Split: each triangle has $L_c = 3$, $d_c = 7$. $Q = 2[3/7 - \gamma(7/14)^2] = 6/7 - \gamma/2$.
Merged: $L_c = 7$, $d_c = 14$. $Q = 7/7 - \gamma(14/14)^2 = 1 - \gamma$.

(b) Split preferred when $6/7 - \gamma/2 > 1 - \gamma$, i.e. $\gamma/2 > 1/7$, i.e. $\gamma > 2/7 \approx 0.286$. At $\gamma = 1$: split $0.357$, merged $0$.

(c) Singletons have no internal edges, so $Q = -\gamma\sum_i(k_i/14)^2 = -(4 \times 4 + 2 \times 9)/196 = -34/196 \approx -0.173$. Every term is a penalty with no reward: a partition with no internal edges is worse than random. (These values match igraph's `modularity` with the same resolutions.)
:::

::: example d3 | Annotating clusters from a marker table, and spotting the problems
A PBMC dataset has five clusters. For each, the top genes with (detection in cluster, detection in rest) are:
- Cluster A: `CD3E` (0.95, 0.30), `IL7R` (0.70, 0.20), `LTB` (0.90, 0.50).
- Cluster B: `NKG7` (0.98, 0.20), `GNLY` (0.95, 0.15), `CD3E` (0.05, 0.60).
- Cluster C: `LYZ` (1.00, 0.40), `CD14` (0.92, 0.05), `S100A8` (0.98, 0.20).
- Cluster D: `CD3E` (0.80, 0.40), `LYZ` (0.85, 0.40), `CD14` (0.60, 0.10); total counts twice the dataset median.
- Cluster E: `MT-CO1` (1.00, 0.95), `MT-ND4` (1.00, 0.90), few genes detected per cell.
(a) Annotate A, B and C, citing positive and negative markers.
(b) What are D and E likely to be, and what would you check?
(c) A classifier trained on a reference without NK cells labels cluster B "CD8 T cells". How do your markers settle this?
--- solution
(a) A: CD4 T cells, on `CD3E` (T lineage) and `IL7R`; `LTB` is broad (0.50 in the rest) and adds little. B: NK cells, on `NKG7` and `GNLY` with **absent** `CD3E` (0.05 in the cluster against 0.60 elsewhere). C: CD14 monocytes, on `CD14` (0.92 against 0.05), `LYZ` and `S100A8`.

(b) D expresses a T cell programme and a monocyte programme at once, with twice the usual counts: likely T cell and monocyte doublets. Check doublet scores (for example scDblFinder), whether D lies between A and C on the graph, and whether it disappears after doublet removal. E has only mitochondrial "markers", detected almost everywhere, and few genes: likely damaged cells. Check mitochondrial fraction and genes per cell against the QC thresholds, and whether E survives stricter QC.

(c) The classifier can only output labels it knows. Cluster B lacks `CD3E`, which every T cell expresses, so it cannot be CD8 T cells, whatever the classifier's confidence; it is NK cells, a type missing from the reference. Report the correction and the reason.
:::

::: stretch | Why the resolution limit hides small populations
Consider a graph made of $r$ identical communities in a ring. Each community has internal edge weight $\ell$ and is joined to each of its two neighbours in the ring by a single edge of weight 1. So the total edge weight is $m = r(\ell + 1)$.
(a) Show that each community has total degree $d = 2\ell + 2$.
(b) Using $Q = \sum_c[L_c/m - \gamma(d_c/2m)^2]$, compute the change in modularity $\Delta Q$ when two neighbouring communities are merged.
(c) Show that with $\gamma = 1$, merging increases modularity when $\ell < \frac{r}{2} - 1$, so for a large enough graph, clearly separated communities are merged.
(d) Interpret this for single-cell data, and say what you would do about it.
--- solution
(a) Each community's degree sum counts every internal edge twice ($2\ell$) and each of its two external edges once ($2$): $d = 2\ell + 2$.

(b) Before merging, the two communities contribute $2[\ell/m - \gamma(d/2m)^2]$. After merging, the new community has internal weight $2\ell + 1$ (the edge between them becomes internal) and degree $2d$, contributing $(2\ell + 1)/m - \gamma(2d/2m)^2$. So

$$\Delta Q = \frac{2\ell + 1}{m} - \frac{2\ell}{m} - \gamma\left[\frac{4d^2}{4m^2} - \frac{2d^2}{4m^2}\right] = \frac{1}{m} - \frac{\gamma d^2}{2m^2}.$$

(c) With $\gamma = 1$, $\Delta Q > 0$ when $\frac{1}{m} > \frac{d^2}{2m^2}$, i.e. $2m > d^2$. Substituting $m = r(\ell + 1)$ and $d = 2(\ell + 1)$: $2r(\ell + 1) > 4(\ell + 1)^2$, i.e. $r > 2(\ell + 1)$, i.e. $\ell < \frac{r}{2} - 1$. For example, communities with $\ell = 10$ internal edge weight and only one edge to each neighbour (surely distinct) are merged in pairs once $r > 22$.

(d) The scale at which modularity can resolve a community depends on the size of the whole graph ($m$), not only on the community itself. In single-cell terms, a small, distinct population (rare dendritic cells, progenitors) can be absorbed into a neighbour in a large dataset at a resolution that would separate it in a small one. Remedies: increase the resolution (equivalent to raising $\gamma$, which makes the merge condition $2m > \gamma d^2$ harder to meet), sub-cluster the parent population on its own (which shrinks $m$), or use a quality function without this limit, such as the constant Potts model that leidenalg also offers. And check known markers of rare populations explicitly, so that their absence from the cluster list is noticed.
:::

# Common mistakes
- Reporting one clustering at one resolution as "the" cell types, without a resolution sweep or stability check.
- Treating every cluster as a cell type, including over-split pieces of a homogeneous population with no distinct markers.
- Using marker p-values from the same data as evidence that clusters are distinct (double dipping).
- Ranking markers by score or fold change alone, without detection fractions, so that broadly expressed genes such as `FTL` are taken as markers.
- Annotating single cells from one marker, when sparse detection means many true cells lack it.
- Ignoring negative markers, so that NK cells are called CD8 T cells or dendritic cells monocytes.
- Accepting automated labels without checking them, or using a reference that lacks populations present in the query.
- Missing doublet, low-quality, batch-driven and cycling clusters.
- Clustering on UMAP coordinates.
- Forgetting that scanpy 1.x defaults to `method="t-test"` in `rank_genes_groups` and `flavor="leidenalg"` in `leiden`; set both explicitly.
- Not recording resolution, seed, $k$, number of PCs and the annotation dictionary.

# Exam technique
- Begin explanations of clustering with "clusters are hypotheses": say what evidence turns them into cell types.
- For modularity, write $Q = \sum_c[L_c/m - \gamma(d_c/2m)^2]$, list $m$, $L_c$ and $d_c$, and check a limit (one community gives $1 - \gamma$).
- For the ARI, draw the contingency table first; for AUROC, count wins and half-ties over all pairs.
- When annotating, give each cluster a label, its positive and negative markers with detection fractions, and its level of detail; say "unresolved" when the genes cannot decide.
- In critique, look for: no sweep, no stability check, double dipping, single-marker or single-cell annotation, unchecked automated labels, missing reference types, artefact clusters.
- Key numbers: `n_neighbors=15`; `resolution=1`; `n_iterations=2` with `flavor="igraph"` in the book; `filter_rank_genes_groups` defaults 0.25, 1 and 0.5; `score_genes` with `ctrl_size=50` and `n_bins=25`; Louvain up to 25% badly connected and 16% disconnected communities.

# Board notes
- This topic belongs to the University Data Science track's genomics unit and to applied single-cell work. It does not appear on A-level or TMUA specifications; graph theory and modularity also appear in network science and discrete mathematics courses.
- The recommendations follow the *Single-cell Best Practices* chapters on clustering (Leiden on the kNN graph, `flavor="igraph"`, `n_iterations=2`, resolutions 0.25, 0.5 and 1.0) and annotation (manual markers, CellTypist with majority voting, reference mapping with scArches, manual checking), and Heumos et al. (2023).
- In R and Bioconductor, OSCA's clustering chapter uses `clusterCells` with a shared-neighbour graph (`k=10`, rank weights, Walktrap), and discusses k-means, hierarchical and two-step clustering and sub-clustering; `scoreMarkers` gives AUROC and Cohen's $d$; SingleR annotates by correlation with references.
- In Seurat, `FindNeighbors` builds a Jaccard shared-neighbour graph, `FindClusters` runs Louvain by default (Leiden as an option), `FindAllMarkers` uses the Wilcoxon test, and Azimuth does reference mapping.
- University modules and data science apprenticeships usually examine this through notebooks, annotated figures and written justification rather than timed papers.

# Connections
- Single-cell dimensionality reduction: the PCs and the kNN graph built there are what clustering uses; UMAP displays the result.
- Single-cell quality control: doublet scores and QC metrics explain artefact clusters.
- Single-cell differential expression and pseudobulk: valid tests between conditions use samples, not cells, and avoid the double dipping of marker p-values.
- Batch correction and data integration: clusters made of one sample may be batch effects; integrated spaces change the graph.
- Graph theory and network science: degrees, the configuration model, modularity and community detection.
- Statistics: rank tests, AUROC, multiple testing, selective inference and sample splitting.
- Machine learning: k-means, hierarchical clustering, classification with logistic regression and kNN, and the problem of classes unseen in training.

# Summary
- Clustering groups cells on the kNN graph from the PCs; clusters are hypotheses that markers and knowledge turn into cell types or states, and granularity is a choice.
- Modularity $Q = \sum_c[L_c/m - \gamma(d_c/2m)^2]$ rewards edges inside communities beyond chance; the resolution $\gamma$ sets how fine the partition is, and whether two groups separate depends on their link strength relative to $\gamma$.
- Leiden improves Louvain with a refinement phase that guarantees connected communities; in scanpy use `flavor="igraph"`, `n_iterations=2`, and set the resolution and seed.
- Sweep resolutions, check stability across seeds with the ARI, merge splits without markers, and sub-cluster where needed; at default settings even a homogeneous population splits.
- Good markers combine fold change with high detection in the cluster and low detection elsewhere; marker p-values on the clusters they came from are invalid, and count splitting shows it.
- Annotate clusters, not single cells, with positive and negative markers, and label unresolved populations honestly.
- Automated annotation (gene scores, CellTypist, kNN label transfer, scArches) is a starting point: check it against markers, and remember a classifier cannot recognise a type its reference lacks.

# Sources
- Single-cell Best Practices online book (sc-best-practices.org), chapter "Clustering": Leiden on the kNN graph, `sc.pp.neighbors(adata, n_pcs=30)`, `sc.tl.leiden(adata, flavor="igraph", n_iterations=2)` at resolutions 0.25, 0.5 and 1, and the cautions on sub-clustering and UMAP distances.
- Single-cell Best Practices, chapter "Annotation": manual marker annotation with positive and negative markers, `rank_genes_groups` with Wilcoxon and `filter_rank_genes_groups`, CellTypist models and majority voting, reference mapping with scArches, and the instruction to check automated labels manually.
- L. Heumos et al., "Best practices for single-cell analysis across modalities", *Nature Reviews Genetics* (2023), sections on clustering and annotation, free on PubMed Central.
- *Orchestrating Single-Cell Analysis with Bioconductor* (OSCA), basic book chapter 5 "Clustering" (graph-based clustering with `k=10` and rank weights, k-means and vector quantisation, hierarchical clustering, sub-clustering).
- V. A. Traag, L. Waltman and N. J. van Eck, "From Louvain to Leiden: guaranteeing well-connected communities", *Scientific Reports* (2019), arXiv:1810.08473.
- V. D. Blondel et al., "Fast unfolding of communities in large networks", *Journal of Statistical Mechanics* (2008); M. E. J. Newman and M. Girvan, *Physical Review E* (2004); J. Reichardt and S. Bornholdt, *Physical Review E* (2006); S. Fortunato and M. Barthélemy, "Resolution limit in community detection", *PNAS* (2007).
- A. Neufeld et al., "Inference after latent variable estimation for single-cell RNA sequencing data", *Biostatistics* (2022), for count splitting.
- C. Domínguez Conde et al., "Cross-tissue immune cell analysis reveals tissue-specific features in humans", *Science* (2022), for CellTypist; M. Lotfollahi et al., "Mapping single-cell data to reference atlases by transfer learning", *Nature Biotechnology* (2022), for scArches.
- Scanpy documentation and source (version 1.13): `sc.tl.leiden`, `sc.tl.rank_genes_groups`, `sc.tl.filter_rank_genes_groups`, `sc.tl.score_genes`, `sc.tl.ingest`, `sc.tl.dendrogram` and their defaults; `sc.datasets.pbmc68k_reduced`, a subset of G. X. Y. Zheng et al., *Nature Communications* (2017).
- Scanpy "Preprocessing and clustering" tutorial (scverse tutorials), for the PBMC marker genes.

# Retrieval
Q: Why is a cluster a hypothesis rather than a fact?
A: Clustering algorithms always return clusters; only marker genes and biological knowledge make them cell types or states.
Q: Write modularity with a resolution parameter, in community form.
A: Q = Σ_c [L_c/m − γ(d_c/2m)²].
Q: What does increasing the resolution do?
A: Makes large communities more costly, giving more, smaller clusters.
Q: What flaw of Louvain does Leiden fix, and how?
A: Badly connected or disconnected communities; a refinement phase builds aggregates only from well-connected sub-communities.
Q: What settings does the Single-cell Best Practices book use for Leiden?
A: flavor="igraph", n_iterations=2, and a sweep of resolutions such as 0.25, 0.5 and 1.0.
Q: What does the adjusted Rand index measure?
A: Agreement between two partitions over pairs of cells, corrected for chance: 1 identical, about 0 unrelated.
Q: How many clusters did Leiden at resolution 1.0 find in 800 simulated identical cells?
A: 13 (one at resolutions 0.1 to 0.5).
Q: What three numbers make a good marker?
A: A large fold change, high detection in the cluster, low detection in the rest.
Q: What is double dipping in marker testing?
A: Testing for differences between clusters on the same data used to define them, which makes p-values far too small.
Q: How does count splitting work?
A: Thin each count Y into Bin(Y, 0.5) and the remainder; cluster on one half, test on the other.
Q: Which negative marker separates NK cells from CD8 T cells?
A: CD3E: NK cells lack it.
Q: Why annotate clusters rather than single cells?
A: Sparse detection means many cells lack a marker they express; clusters pool evidence.
Q: What does CellTypist's majority voting do?
A: Over-clusters the query and gives each small cluster its most common predicted label.
Q: What happens when a reference lacks a cell type present in the query?
A: The classifier assigns those cells to the nearest known type, often confidently.

# Questions
::: q mcq d1 id=sccl-01 sec=1
Which statement best describes a cluster in single-cell analysis?
- [ ] A cell type, by definition
- [x] A group of similar cells that becomes a cell type or state only when marker genes and knowledge support it
- [ ] A group of cells from one sample
- [ ] An island on a UMAP plot
- [ ] A set of genes with similar expression
--- explanation
Clustering always returns groups. Annotation, backed by markers, decides what they are, and some clusters are artefacts.
:::

::: q mcq d2 id=sccl-02 sec=1
A reviewer asks for "the true number of clusters" in your dataset. Which response is best?
- [ ] Report the number at resolution 1.0, since that is the default.
- [ ] Report the number of UMAP islands.
- [x] Explain that the number depends on the level of detail needed, show which clusters are stable across resolutions and seeds, and justify the level you chose for the question.
- [ ] Choose the resolution that maximises modularity.
- [ ] Report the number of genes divided by 100.
--- explanation
Granularity is a choice; the defensible answer is a level with evidence. Modularity is defined relative to the resolution, so maximising it does not pick a resolution.
:::

::: q numeric d1 id=sccl-03 sec=2 answer=0.4286 tol=0.001
With $k = 5$, cell P's neighbours are $\{a, b, c, d, e\}$ and cell Q's are $\{a, b, c, f, g\}$. What is their Jaccard weight? Four decimal places.
--- explanation
Shared 3, union 7: $3/7 \approx$ **0.4286**.
:::

::: q mcq d2 id=sccl-04 sec=2
Why do single-cell methods cluster a neighbour graph rather than run k-means on the PCs?
- [ ] k-means cannot run on 30 dimensions.
- [x] Populations differ in shape, size and density; a graph groups cells by who is near whom, without assuming round clusters of similar spread, and it scales sparsely.
- [ ] Graphs remove batch effects.
- [ ] k-means needs raw counts.
- [ ] Graph clustering always finds the true types.
--- explanation
k-means assumes roughly spherical groups and needs $k$ in advance; graph community detection adapts to the data's local structure.
:::

::: q mcq d2 id=sccl-05 sec=2 kind=detail
Which edge weighting does Seurat's `FindNeighbors` use for clustering, and which does scanpy's Leiden use by default?
- [ ] Both use unweighted kNN edges.
- [x] Seurat: Jaccard shared-neighbour weights; scanpy: UMAP connectivities from `adata.obsp["connectivities"]`.
- [ ] Seurat: UMAP connectivities; scanpy: Jaccard weights.
- [ ] Both use Euclidean distances directly.
- [ ] Seurat: rank weights with $k = 10$; scanpy: Walktrap.
--- explanation
Rank-based shared neighbours with $k = 10$ and Walktrap are OSCA's (scran's) defaults.
:::

::: q numeric d2 id=sccl-06 sec=3 answer=0.2857 tol=0.001
Two triangles are joined by one edge (7 edges in all). The split into triangles has modularity $6/7 - \gamma/2$ and the single community $1 - \gamma$. Above what resolution $\gamma$ is the split preferred? Four decimal places.
--- explanation
$6/7 - \gamma/2 > 1 - \gamma \iff \gamma > 2/7 \approx$ **0.2857**.
:::

::: q mcq d2 id=sccl-07 sec=3
In $Q = \sum_c[L_c/m - \gamma(d_c/2m)^2]$, why does a larger $\gamma$ give more, smaller clusters?
- [ ] It increases the weight of edges inside communities.
- [x] The penalty grows with the square of a community's degree sum, so a larger $\gamma$ makes large communities more costly than splitting them.
- [ ] It removes edges between communities.
- [ ] It changes the number of neighbours.
- [ ] It adds random noise to the partition.
--- explanation
Splitting a community into two halves roughly halves the summed squared penalty while losing only the edges between the halves; at large $\gamma$ that trade is worth it.
:::

::: q mcq d3 id=sccl-08 sec=3 kind=detail
What is the resolution limit of modularity?
- [ ] Modularity cannot exceed 1.
- [ ] Leiden cannot use resolutions above 2.
- [x] At a fixed resolution, communities below a scale set by the size of the whole graph can be merged even when clearly distinct, so small populations can vanish in large datasets.
- [ ] Modularity cannot be computed for weighted graphs.
- [ ] The number of clusters cannot exceed the number of PCs.
--- explanation
The stretch problem shows merging helps when $2m > \gamma d^2$: the whole graph's size $m$ enters. Sub-clustering or higher resolution helps.
:::

::: q mcq d2 id=sccl-09 sec=4
What does the Leiden algorithm add to Louvain to guarantee connected communities?
- [ ] A larger number of neighbours
- [ ] A final k-means step
- [x] A refinement phase, so that aggregation uses well-connected sub-communities
- [ ] A different quality function that ignores resolution
- [ ] Running on UMAP coordinates
--- explanation
Louvain can move a bridging cell out of a community and leave it disconnected; Leiden's refinement prevents aggregating such pieces as one.
:::

::: q mcq d2 id=sccl-10 sec=4 kind=detail
According to Traag, Waltman and van Eck (2019), up to what share of Louvain's communities were badly connected, and up to what share disconnected, in their experiments?
- [ ] 5% and 1%
- [ ] 10% and 2%
- [x] 25% and 16%
- [ ] 50% and 25%
- [ ] 90% and 50%
--- explanation
These figures, from the paper's abstract, are the reason the *Single-cell Best Practices* book prefers Leiden.
:::

::: q mcq d2 id=sccl-11 sec=4 kind=detail
Which call matches the *Single-cell Best Practices* book's Leiden settings?
- [ ] `sc.tl.leiden(adata)` with all defaults
- [x] `sc.tl.leiden(adata, resolution=0.5, flavor="igraph", n_iterations=2, key_added="leiden_res0_5")`
- [ ] `sc.tl.leiden(adata, resolution=0.5, n_iterations=-1, flavor="louvain")`
- [ ] `sc.tl.louvain(adata, resolution=0.5)`
- [ ] `sc.tl.leiden(adata, adjacency=umap_coordinates)`
--- explanation
The book uses the igraph implementation with two iterations and names each result after its resolution. Scanpy 1.x's own defaults are `flavor="leidenalg"` and `n_iterations=-1`.
:::

::: q mcq d2 id=sccl-12 sec=5
On the seven-type simulation, resolution 2.0 split 814 CD4 T cells (with no substructure) into pieces of 345, 339 and 130, and seeds disagreed (ARIs 0.83 to 0.87). What should you conclude?
- [ ] CD4 T cells contain three subtypes.
- [x] The splits are over-clustering: unsupported by markers and unstable across seeds, so they should be merged.
- [ ] Resolution 2.0 is the best choice.
- [ ] The seed should be fixed at 0 and the result reported.
- [ ] The simulation is wrong.
--- explanation
Real substructure is stable and has distinct markers. Fixing the seed would hide the instability rather than fix it.
:::

::: q numeric d2 id=sccl-13 sec=5 answer=0.324 tol=0.002
Clustering A is $\{1, 1, 1, 2, 2, 2\}$ and clustering B is $\{1, 1, 2, 2, 2, 2\}$ for six cells. Compute the adjusted Rand index to three decimal places.
--- explanation
$\sum\binom{n_{ij}}{2} = 4$, $\sum\binom{a_i}{2} = 6$, $\sum\binom{b_j}{2} = 7$, $\binom{6}{2} = 15$, $E = 2.8$, maximum 6.5. ARI $= 1.2/3.7 \approx$ **0.324**.
:::

::: q mcq d2 id=sccl-14 sec=5 kind=detail
How many clusters did Leiden (resolution 1.0) return for 800 simulated cells drawn from one identical expression profile, and how many at resolutions 0.1 to 0.5?
- [ ] 1 and 1
- [ ] 7 and 3
- [x] 13 and 1
- [ ] 2 and 2
- [ ] 30 and 13
--- explanation
At its default resolution, graph clustering divides even a perfectly uniform population. Stability checks and markers are what reveal it.
:::

::: q mcq d2 id=sccl-15 sec=6
k-means with $k = 7$ and a single random start was run with ten seeds on the seven-type simulation. Why did the ARI with the true types range from 0.80 to 1.00?
- [ ] k-means does not converge.
- [x] k-means converges only to a local optimum that depends on the starting centres, so some starts merge or split populations.
- [ ] The number of PCs changed between runs.
- [ ] k-means ignores the data.
- [ ] The ARI is random.
--- explanation
Software therefore runs many starts and keeps the one with the lowest within-cluster sum of squares; with 10 starts the ARI was 1.000.
:::

::: q mcq d2 id=sccl-16 sec=6 kind=detail
What is OSCA's main use of k-means in single-cell analysis?
- [ ] Final cell type calls with $k$ equal to the expected number of types
- [x] Vector quantisation: many centres (for example 1,000) to compress the data, then a graph method clusters the centres
- [ ] Choosing the number of PCs
- [ ] Normalising counts
- [ ] Removing doublets
--- explanation
Two-step clustering combines k-means' speed with the graph method's flexibility.
:::

::: q mcq d2 id=sccl-17 sec=7
Cluster 0 of `pbmc68k_reduced` has `FTL` as its top-ranked gene, detected in 100% of its cells and 100% of other cells. Cluster 3 has `FCER1A`, detected in 96% against 2%. Which statement is correct?
- [ ] `FTL` is the better marker because it is ranked first.
- [x] `FCER1A` is an excellent marker; `FTL` is higher on average but detected everywhere, so it cannot identify the cluster.
- [ ] Both are equally good markers.
- [ ] Neither can be used because p-values are invalid.
- [ ] Detection fractions are irrelevant to markers.
--- explanation
Specificity needs low detection outside the cluster. `filter_rank_genes_groups` encodes this with `max_out_group_fraction`.
:::

::: q numeric d2 id=sccl-18 sec=7 answer=0.825 tol=0.001
Four cluster cells have values $3, 4, 5, 0$ of a gene and five other cells have $0, 0, 1, 2, 0$. Compute the AUROC of the gene as a marker (ties count one half).
--- explanation
3, 4 and 5 each beat all five others (15); 0 ties with three zeros (1.5). $16.5/20 =$ **0.825**.
:::

::: q mcq d3 id=sccl-19 sec=7
Why are the Wilcoxon p-values from `rank_genes_groups` not valid evidence that the clusters are different populations?
- [ ] The Wilcoxon test assumes normality.
- [x] The clusters were defined from the same expression data, so testing for differences between them uses the data twice and gives p-values that are far too small (double dipping).
- [ ] Benjamini–Hochberg adjustment is not applied.
- [ ] p-values are always valid for single cells.
- [ ] Wilcoxon cannot handle zeros.
--- explanation
On 800 identical simulated cells, testing on the same data gave 12 "significant markers"; with count splitting, 0.
:::

::: q mcq d2 id=sccl-20 sec=7 kind=detail
What are the defaults of `sc.tl.filter_rank_genes_groups`?
- [ ] `min_in_group_fraction=0.5`, `min_fold_change=2`, `max_out_group_fraction=0.1`
- [x] `min_in_group_fraction=0.25`, `min_fold_change=1`, `max_out_group_fraction=0.5`
- [ ] `min_in_group_fraction=0.1`, `min_fold_change=0.5`, `max_out_group_fraction=0.9`
- [ ] It has no defaults.
- [ ] `min_in_group_fraction=0.2`, `min_fold_change=1`, `max_out_group_fraction=0.2`
--- explanation
The last option is what the *Single-cell Best Practices* book passes explicitly, a stricter out-group limit than scanpy's default.
:::

::: q mcq d2 id=sccl-21 sec=8
A cluster expresses `NKG7`, `GNLY` and `GZMB` strongly. What single extra observation best distinguishes NK cells from cytotoxic CD8 T cells?
- [ ] High `LYZ`
- [x] Absent `CD3E` (and `CD8A`)
- [ ] High total counts
- [ ] High mitochondrial fraction
- [ ] High `MS4A1`
--- explanation
Cytotoxic genes are shared; the T cell receptor complex is not. Negative markers often decide annotations.
:::

::: q mcq d2 id=sccl-22 sec=8
In the seven-type simulation, labelling each cell by its highest marker score was 77.4% correct, but labelling each cluster by its mean score was 100% correct. Why?
- [ ] Cluster labels are always correct.
- [x] Markers are often undetected in single cells (for example `MS4A1` in only 59.1% of B cells), and clusters pool evidence across many cells.
- [ ] Gene scores only work on clusters.
- [ ] The simulation has no markers.
- [ ] Single cells have too many genes.
--- explanation
This is why the *Single-cell Best Practices* book prefers cluster-level annotation.
:::

::: q mcq d3 id=sccl-23 sec=8
On `pbmc68k_reduced`, 30 of the 33 cells of a cluster with high `MZB1`, `IGJ` and `TNFRSF17` carry the provided label "CD19+ B". What is the best annotation?
- [ ] B cells, because the provided labels say so
- [x] Plasma cells: the markers are characteristic of plasma cells, and the provided labels came from correlation with sorted B cells, which include no plasma cells
- [ ] Doublets of B and T cells
- [ ] Low-quality cells
- [ ] Unresolved, because the labels disagree
--- explanation
Markers can correct reference labels when the reference lacks a population. State the evidence and the reason for the disagreement.
:::

::: q mcq d2 id=sccl-24 sec=9 kind=detail
How does `sc.tl.score_genes` make a score fair to gene sets of different expression levels?
- [ ] It divides by the number of genes in the set.
- [x] It subtracts the mean of control genes sampled from the same expression bins (by default 50 per gene, from 25 bins).
- [ ] It uses raw counts.
- [ ] It z-scores each cell.
- [ ] It takes the maximum gene in the set.
--- explanation
Without matched controls, a set of highly expressed genes would score highly in every cell simply for being highly expressed.
:::

::: q mcq d3 id=sccl-25 sec=9
A logistic regression trained on a reference without plasma cells labelled 15 query plasma cells: 11 as B cells, 3 as T cells, 1 as a monocyte. Their median top probability was 0.913 against 0.998 for others, and a 0.9 cut-off flagged 7 of 15 (and 26 of 335 other cells). What is the main lesson?
- [ ] Logistic regression should never be used.
- [ ] A 0.9 cut-off reliably finds novel types.
- [x] A classifier can only output labels it was trained on; confidence helps only partly, so labels must be checked against markers and the reference must contain the expected types.
- [ ] Plasma cells cannot be identified in scRNA-seq.
- [ ] The query should be re-normalised.
--- explanation
Plasma cells express `MZB1` and `TNFRSF17`, which B cells lack: a marker check catches what confidence misses.
:::

::: q mcq d2 id=sccl-26 sec=10
A small cluster expresses both `CD3E` and `LYZ`, has twice the median total counts, and sits between the T cell and monocyte clusters. What is it most likely to be?
- [ ] A new hybrid cell type
- [x] Doublets of T cells and monocytes
- [ ] Low-quality cells
- [ ] Cycling cells
- [ ] Plasma cells
--- explanation
Two unrelated programmes plus high counts is the doublet signature. Check doublet scores and whether the cluster survives doublet removal.
:::

::: q mcq d2 id=sccl-27 sec=10
A cluster's top-ranked genes are `HNRNPA1`, `NPM1` and `RPS24`. Before calling it low quality, what should you do?
- [ ] Delete it immediately.
- [x] Read further down its marker list and check detection fractions and QC metrics; on `pbmc68k_reduced` such a cluster had specific genes (`PRSS57`, 85% against 1%) and was a rare CD34+ progenitor population.
- [ ] Raise the resolution.
- [ ] Rename it "ribosomal cells".
- [ ] Re-run UMAP.
--- explanation
Broad genes can top a list for a genuine population. Specific markers and QC metrics decide.
:::

::: q mcq d3 id=sccl-28 sec=11
Which line in an annotation notebook is the weakest practice?
- [ ] `sc.tl.rank_genes_groups(adata, groupby="leiden_0.5", method="wilcoxon", pts=True)`
- [ ] `adata.uns["annotation"] = {"resolution": 0.5, "labels": annotation}`
- [x] `adata.obs["cell_type"] = np.where(adata[:, "MS4A1"].X.toarray().ravel() > 0, "B cell", "other")`
- [ ] `pd.crosstab(adata.obs["cell_type"], adata.obs["sample"])`
- [ ] `sc.tl.leiden(adata, resolution=0.5, flavor="igraph", n_iterations=2, key_added="leiden_0.5")`
--- explanation
Annotating single cells by one marker's detection mislabels the many B cells in which `MS4A1` is not detected, and labels any cell with ambient `MS4A1` a B cell.
:::

::: q written d2 id=sccl-29 sec=3 marks=5
For two triangles joined by a single edge, derive the modularity (with resolution $\gamma$) of the split into the two triangles and of the single community, find the resolution at which they are equal, and explain what this shows about choosing a resolution.
--- markscheme
- B1 States $m = 7$ and the degrees (two cells of degree 3, four of degree 2).
- M1 Uses $Q = \sum_c[L_c/m - \gamma(d_c/2m)^2]$ with $L_c = 3$, $d_c = 7$ for each triangle.
- A1 Split $Q = 6/7 - \gamma/2$ and merged $Q = 1 - \gamma$.
- A1 Equal at $\gamma = 2/7$.
- B1 Explains that whether two groups are separated depends on their linkage relative to the resolution, so the number of clusters is a choice of granularity rather than a fixed property.
--- model
There are $m = 7$ edges; cells 2 and 3 have degree 3 and the rest degree 2. For the split, each triangle has internal weight $L_c = 3$ and degree sum $d_c = 7$, so $Q = 2[3/7 - \gamma(7/14)^2] = 6/7 - \gamma/2$. For one community, $L_c = 7$ and $d_c = 14$, so $Q = 1 - \gamma$. They are equal when $6/7 - \gamma/2 = 1 - \gamma$, that is $\gamma = 2/7 \approx 0.286$; above it the split wins. So the same graph is "one population" at low resolution and "two" at higher resolution. The resolution expresses how fine a partition we want; it does not discover a single correct answer, which is why we sweep resolutions and judge splits by markers and stability.
--- explanation
The interactive plot shows the crossing move to $2w/(6 + w)$ when the bridge has weight $w$.
:::

::: q written d3 id=sccl-30 sec=7 marks=5
A study clusters cells at resolution 2, finds 25 clusters, and reports that "all 25 are distinct populations, since each has marker genes with adjusted p-values below $10^{-10}$". Critique this claim and describe how you would assess which clusters are real.
--- markscheme
- B1 Identifies double dipping: clusters were defined from the same data used for testing, so p-values are invalid as evidence of distinctness.
- B1 Notes that graph clustering splits even homogeneous populations at high resolution (for example 13 clusters from identical simulated cells).
- M1 Proposes a resolution sweep and stability across seeds (ARI), merging unstable splits.
- M1 Proposes judging markers by fold change and detection fractions (specificity), with known biology, rather than p-values.
- A1 Proposes count splitting (or held-out data) for valid testing, and checking artefacts (doublets, QC, batch).
--- model
The p-values do not support the claim. The clusters were chosen because their cells differ, so testing the same cells for differences between those clusters uses the data twice: even with no real structure the p-values come out tiny. In a simulation of 800 identical cells, Leiden at resolution 1 made 13 clusters with 12 "significant markers". To assess the 25 clusters: sweep resolutions (for example 0.25 to 2) and see which clusters persist, check stability across seeds with the adjusted Rand index, and merge splits that are unstable. For each remaining cluster, look for specific markers, with high detection inside and low outside, that make biological sense, and merge clusters that share markers. If formal testing is wanted, use count splitting: cluster on one thinned half of the counts and test on the other, where false markers disappear (0 in the simulation). Finally rule out artefacts: doublet scores, QC metrics and sample composition of each cluster.
--- explanation
Markers describe clusters; they do not prove them.
:::

::: q written d2 id=sccl-31 sec=9 marks=4
Explain why automated annotation with a pre-trained classifier should be checked manually, giving two specific failure modes and one check for each.
--- markscheme
- B1 Failure 1: the query contains a type absent from the reference, which the classifier assigns to a known type (for example plasma cells called B cells).
- B1 Check 1: specific markers of each labelled cluster (for example `MZB1`, `TNFRSF17` absent from B cells), and low or mixed confidence.
- B1 Failure 2: mismatch of tissue, species, technology or level of detail, or cell-level noise giving scattered labels.
- B1 Check 2: cross-tabulate labels against clusters (or use majority voting) and compare with a dot plot of canonical markers.
--- model
A classifier can only output the labels in its training data and learns the reference's tissue, technology and level of detail. First, a population absent from the reference is forced into the closest known label: removing plasma cells from a reference led a logistic regression to call 11 of 15 plasma cells B cells. Check each labelled cluster for its own specific markers (plasma cells express `MZB1` and `TNFRSF17`, B cells do not) and look at confidence, remembering that confidence catches only some cases (a 0.9 cut-off flagged 7 of 15). Second, a reference from another tissue or technology, or cell-by-cell prediction in sparse data, gives labels that scatter across clusters or are at the wrong granularity. Cross-tabulate predicted labels against your clusters (or use majority voting over an over-clustering) and confirm each with a dot plot of canonical markers.
--- explanation
The *Single-cell Best Practices* book: automated labels are a starting point, not an end point.
:::

::: q mcq d2 id=sccl-32 sec=12
An assessment asks you to justify an annotation. Which answer earns full marks?
- [ ] "The classifier gave these labels with high confidence."
- [ ] "These are the clusters at the default resolution."
- [x] "At resolution 0.5, stable across seeds (ARI ≥ 0.995), cluster 3 is FCER1A+ dendritic cells: FCER1A detected in 96% against 2%, CLEC10A 82% against 1%, with HLA class II genes; cluster 6 is IRF8-high dendritic cells left unresolved because the genes that separate pDC from cDC1 are absent."
- [ ] "The UMAP islands match the labels."
- [ ] "All markers have adjusted p-values below 0.05."
--- explanation
The strong answer gives the clustering choice and its stability, specific markers with detection fractions, the level of each label, and honest uncertainty.
:::
