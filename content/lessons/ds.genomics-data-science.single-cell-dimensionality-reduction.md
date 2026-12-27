---
id: ds.genomics-data-science.single-cell-dimensionality-reduction
title: Single-cell dimensionality reduction
version: 1
updated: 2026-12-27
minutes: 120
---
# Objectives
- Explain the two different jobs dimensionality reduction does in single-cell analysis: summarising cells for computation (PCA) and drawing pictures for people (t-SNE and UMAP).
- Derive principal component analysis from the covariance matrix, compute principal components, scores and variance explained by hand, and connect PCA to the singular value decomposition.
- Decide what matrix goes into PCA (normalised, feature-selected, centred, scaled or not) and recognise components driven by sequencing depth or quality rather than biology.
- Choose the number of principal components with a scree plot, parallel analysis and the Marchenko–Pastur edge, and explain why downstream clustering is usually robust to the exact choice.
- Explain how t-SNE and UMAP build their embeddings, compute perplexities, UMAP neighbour weights and fuzzy unions on small examples, and say what their parameters do.
- Read t-SNE and UMAP plots honestly: what they preserve, what they distort, and how to check a pattern in the high-dimensional data.
- Run the whole step reproducibly in scanpy.

# Prerequisites
- Single-cell quality control, normalisation and feature selection: raw counts in `adata.layers["counts"]`, log-normalised values in `adata.X`, and highly variable genes flagged in `adata.var["highly_variable"]`.
- Vectors, matrices, eigenvalues and eigenvectors of a symmetric $2 \times 2$ matrix.
- Means, variances, covariances and correlation.
- Logarithms, the exponential function and the idea of a probability distribution.
- Python with NumPy and scanpy.

# Why dimensionality reduction matters
After feature selection, each cell is described by about 2,000 numbers: its normalised expression of the selected genes. That is a point in a 2,000-dimensional space. Two cells of the same type should be close in that space and cells of different types far apart, but working directly with 2,000 coordinates has three problems.

**Noise.** Every one of the 2,000 coordinates carries sampling noise. Genes do not vary independently, though: the genes of a T cell programme rise and fall together. If 30 genes move as a block, their average is a far less noisy measurement of "how T-cell-like is this cell?" than any one of them. Dimensionality reduction finds such blocks and replaces many noisy coordinates by a few averaged ones. Noise that is independent across genes largely cancels in the averages.

**Distances in high dimensions.** Clustering, the neighbour graph and trajectory methods all rely on distances between cells. When most coordinates are noise, the noise adds roughly the same amount to every squared distance, and the differences that matter become a small part of the total. Nearest neighbours become less reliable. This is one face of the "curse of dimensionality" (a phrase due to Bellman, 1957).

**Computation.** A nearest-neighbour search among 100,000 cells is much cheaper in 50 dimensions than in 2,000.

It helps to keep two quite different jobs apart, because confusing them causes the most common errors in this topic.

1. **A summary for computation.** Principal component analysis (PCA) gives each cell 10 to 50 coordinates that keep most of the biological signal. The neighbour graph, clustering, trajectory inference and many integration methods run on these. This representation is *linear*, *interpretable* and *used for analysis*.
2. **A picture for people.** t-SNE and UMAP place each cell in two dimensions so that we can look at the data. These maps are *non-linear*, *distorted* in known ways and *used for display*. You do not cluster on them, measure distances on them or draw conclusions from them without checking in the high-dimensional representation.

In the standard workflow:

quality control → normalisation → feature selection → **PCA** → neighbour graph → clustering, **UMAP or t-SNE**.

The *Single-cell Best Practices* book summarises the situation the same way: PCA is the workhorse for analysis, typically keeping the top 10 to 50 components, while t-SNE and UMAP are for visualisation, and "cluster sizes and distances between clusters in t-SNE and UMAP plots carry little meaning".

Pause and predict: a colleague clusters cells by running k-means on the two UMAP coordinates. Name one reason this could give a different answer from clustering on 30 principal components.

# Principal component analysis from first principles
**The idea.** Imagine the cloud of cells in gene space. PCA finds the direction along which the cloud is most spread out. That direction is the first principal component (PC1). Among all directions at right angles to PC1, it then finds the one with the most remaining spread: PC2. And so on. Each cell's position along each direction is its **score** on that component. Keeping the first few scores keeps the directions with the most variation, which, after feature selection, are mostly the directions along which cell types differ.

**Setting up.** Let $X$ be the $n \times p$ matrix of expression values, $n$ cells by $p$ genes. Centre each gene by subtracting its mean, giving $\tilde{X}$. The sample covariance matrix of the genes is

$$C = \frac{1}{n - 1}\tilde{X}^{\mathsf{T}}\tilde{X},$$

a symmetric $p \times p$ matrix whose diagonal holds the gene variances and whose off-diagonal entries hold covariances.

**The variance along a direction.** A direction is a unit vector $w$ ($w^{\mathsf{T}}w = 1$). Each cell's projection onto it is a score, and the vector of scores is $\tilde{X}w$. The scores have mean 0 (because the data are centred), so their variance is

$$\operatorname{Var}(\tilde{X}w) = \frac{1}{n - 1}(\tilde{X}w)^{\mathsf{T}}(\tilde{X}w) = w^{\mathsf{T}}Cw.$$

**Maximising it.** We want the unit vector $w$ that maximises $w^{\mathsf{T}}Cw$. Use a Lagrange multiplier $\lambda$ for the constraint $w^{\mathsf{T}}w = 1$:

$$L(w, \lambda) = w^{\mathsf{T}}Cw - \lambda(w^{\mathsf{T}}w - 1).$$

Differentiating with respect to $w$ (for symmetric $C$, the gradient of $w^{\mathsf{T}}Cw$ is $2Cw$) and setting the result to zero gives

$$2Cw - 2\lambda w = 0 \quad\Longrightarrow\quad Cw = \lambda w.$$

So the best direction is an **eigenvector** of the covariance matrix. Which one? Multiply on the left by $w^{\mathsf{T}}$: $w^{\mathsf{T}}Cw = \lambda w^{\mathsf{T}}w = \lambda$. The variance along an eigenvector *is* its eigenvalue. To maximise the variance, choose the eigenvector with the **largest eigenvalue**. That is PC1, and its eigenvalue $\lambda_1$ is the variance of the PC1 scores.

**The later components.** For PC2, maximise $w^{\mathsf{T}}Cw$ subject to $w^{\mathsf{T}}w = 1$ and $w^{\mathsf{T}}w_1 = 0$. A second multiplier for the second constraint turns out to be zero (multiply the stationarity condition by $w_1^{\mathsf{T}}$ and use $Cw_1 = \lambda_1 w_1$), and the answer is the eigenvector with the second largest eigenvalue. In general, the principal components are the eigenvectors of $C$ in decreasing order of eigenvalue. Because $C$ is symmetric, its eigenvectors can be chosen orthonormal, so the components are at right angles and their scores are uncorrelated.

**Variance explained.** The total variance is the sum of the gene variances, the trace of $C$, which also equals the sum of all eigenvalues. So the fraction of variance explained by component $k$ is

$$\frac{\lambda_k}{\sum_j \lambda_j}.$$

Scanpy stores these fractions in `adata.uns["pca"]["variance_ratio"]` and the eigenvalues in `adata.uns["pca"]["variance"]`.

**Loadings.** The entries of the eigenvector $w_k$ are the **loadings** of component $k$: how much each gene contributes. Scanpy stores them in `adata.varm["PCs"]` (genes by components), and the scores in `adata.obsm["X_pca"]` (cells by components).

**A small example, done by hand.** Four cells have log-expression of two genes A and B: $(1, 3)$, $(3, 1)$, $(5, 7)$ and $(7, 5)$. Both means are 4, so the centred data are $(-3, -1)$, $(-1, -3)$, $(1, 3)$, $(3, 1)$. Then

$$\operatorname{Var}(A) = \frac{9 + 1 + 1 + 9}{3} = \frac{20}{3}, \qquad \operatorname{Var}(B) = \frac{20}{3}, \qquad \operatorname{Cov}(A, B) = \frac{3 + 3 + 3 + 3}{3} = 4.$$

The matrix $\begin{pmatrix} 20/3 & 4 \\ 4 & 20/3 \end{pmatrix}$ has eigenvalues $20/3 \pm 4$, that is $32/3 \approx 10.67$ and $8/3 \approx 2.67$, with eigenvectors $(1, 1)/\sqrt{2}$ and $(1, -1)/\sqrt{2}$. PC1 explains $\frac{32/3}{16/3 + 32/3} = 80\%$ of the variance. Its loadings say "both genes together": it measures a shared programme. The cells' PC1 scores are $(-3 - 1)/\sqrt{2} \approx -2.83$, $-2.83$, $2.83$, $2.83$, and their variance is $4 \times 8/3 = 32/3$, the eigenvalue, as the theory says.

::: viz matrix a=2.5 b=1.5 c=1.5 d=2.5 | This is the covariance matrix of the four-cell example scaled by 3/8, so that it fits the sliders: eigenvalues 4 and 1, in the ratio 80% to 20%. The dashed lines are the eigenvectors, which are the principal component directions. Keep b and c equal (a covariance matrix is symmetric) and drag both towards 0: as the genes stop co-varying, the eigenvectors swing onto the axes and PCA simply picks out each gene. Now set b = c = 1.5 again and lower d to 1: the leading direction tilts towards the more variable gene A.
:::

**The second view: PCA as the best low-rank approximation.** There is another way to see PCA, and it explains why it is the right tool for denoising. Write the singular value decomposition $\tilde{X} = UDV^{\mathsf{T}}$, where $U$ ($n \times r$) and $V$ ($p \times r$) have orthonormal columns and $D$ is diagonal with singular values $d_1 \ge d_2 \ge \dots$. Then

$$C = \frac{1}{n - 1}\tilde{X}^{\mathsf{T}}\tilde{X} = V\frac{D^2}{n - 1}V^{\mathsf{T}},$$

so the columns of $V$ are the principal components and $\lambda_k = d_k^2/(n - 1)$. The scores are $\tilde{X}V = UD$. The Eckart–Young theorem says that keeping the first $k$ singular values gives the rank-$k$ matrix closest to $\tilde{X}$ in total squared error, and the error left over is the sum of the discarded $d_j^2$. So PCA with $k$ components is the best $k$-dimensional linear summary of the cells, in the least-squares sense. In practice scanpy never forms $C$ for thousands of genes; it uses a truncated SVD solver (for example ARPACK, `svd_solver="arpack"`, as the *Single-cell Best Practices* book does), which finds only the first 50 or so components.

**The third view: numerically, on cells.** On a simulated dataset with the shape of the public PBMC 3k data (2,700 cells, seven blood cell types, described in the scanpy section), PCA on the 2,000 selected genes gave variance ratios of 14.6%, 6.5%, 4.2%, 2.4%, 1.5% and 0.8% for PCs 1 to 6, and then about 0.35% each for PC7 onwards. Seven cell types can be told apart with six directions (just as three points always lie in a plane), and that is exactly where the drop is. The first six components explain only 30% of the total variance, and 50 components 42%: most variance in single-cell data is sampling noise, spread thinly over thousands of directions, and PCA's value is that it puts the structured part first.

Pause and predict: if two genes are perfectly correlated, how many non-zero eigenvalues does their $2 \times 2$ covariance matrix have?

# What goes into PCA: input, centring and scaling
PCA does exactly what it is told: it finds the directions of largest variance in the matrix it is given. So what you give it decides what it finds.

**Normalised, log-transformed values.** Raw counts are dominated by sequencing depth and by the mean-variance relationship: highly expressed genes have huge count variances. The normalisation lesson removes depth (size factors) and stabilises variance (the shifted logarithm, or Pearson residuals). PCA should run on that normalised matrix. The *Single-cell Best Practices* book runs PCA on the shifted logarithm.

**Selected genes.** PCA runs on the highly variable or highly deviant genes from feature selection. In scanpy, `sc.pp.pca` uses `adata.var["highly_variable"]` automatically if it exists, or explicitly through `mask_var="highly_variable"`. The full matrix stays in the object.

**Centring.** PCA is defined on centred data, and `sc.pp.pca` centres by default (`zero_center=True`). With a sparse matrix, scanpy centres implicitly rather than forming a dense centred copy. With `zero_center=False` it computes a truncated SVD of the uncentred data instead, which is a different method: the first component then mostly points towards the overall mean.

**To scale or not to scale.** Scaling (z-scoring) each gene to unit variance before PCA is a choice that tutorials make differently, and it is worth understanding rather than copying.

- **For scaling.** Without it, genes with large variance on the log scale dominate the components. Seurat's standard workflow runs `ScaleData` before `RunPCA`, and the classic scanpy PBMC 3k tutorial scales with `sc.pp.scale(adata, max_value=10)`, clipping scaled values above 10 so that a few extreme cells cannot dominate.
- **Against scaling.** After a variance-stabilising transformation, a gene's variance already measures how informative it is. Scaling gives a barely variable, mostly noisy gene the same weight as a strong marker, which promotes noise. The *Single-cell Best Practices* book deliberately does not z-score before PCA for this reason.

Our simulation shows the cost. Without scaling, the correlation between each of the first six components and log sequencing depth was below 0.12 in absolute value; the depth signal sat in PCs 7 and 8 (correlations 0.35 and 0.44), at the level of the noise components. With `sc.pp.scale(max_value=10)`, PC7 correlated with log depth at 0.77: a clean, separate **depth component**, promoted above the noise. Why? Low-expressed genes have log values that depend on depth (a deeper cell has fewer zeros), each such gene contributes a little, and scaling multiplies the weight of these many lowly expressed genes. Scaling also changed how well the cell types separated: the silhouette score of the true types (higher is better, at most 1) fell from 0.66 to 0.57 with 10 components and from 0.46 to 0.29 with 30.

Neither choice is always right. If you scale, look for components correlated with depth or quality, and know why they appear.

**Unwanted variation shows up as components.** Whatever the input, check what the leading components track. A component correlated with total counts, number of genes, mitochondrial fraction or doublet score is technical; one correlated with cell cycle scores is biological but possibly not the biology you want. On scanpy's bundled `pbmc68k_reduced` dataset (700 real blood cells from the public 10x Genomics 68k PBMC data of Zheng et al., 2017, reduced to 765 genes), PCA on the log-normalised values gave a PC1 with loadings `CD3D`, `IL32` and `LTB` at one end and `LYZ`, `CST3` and `AIF1` at the other: lymphoid against myeloid cells, which is biology. But PC2 correlated with log total counts at $-0.53$. Even in real, filtered data, one of the top components can be partly technical.

Options when that happens: revisit QC and normalisation; regress out the covariate (`sc.pp.regress_out`, used sparingly because it can remove biology correlated with depth); or exclude the component from downstream steps and say so.

Pause and predict: you z-score 2,000 genes including 300 that are almost never detected. Which of them gains the most weight in PCA: a marker gene or one of the 300?

# How many principal components
PCA returns as many components as you ask for (scanpy's default is 50). How many should the neighbour graph and clustering use? There is no single correct answer, because "how much variation is interesting" is not a statistical fact, but there are principled guides.

**The scree plot and the elbow.** Plot the variance ratio of each component in order, usually on a log scale (`sc.pl.pca_variance_ratio(adata, log=True)`). The first components stand out; then the curve flattens into a long floor of noise components with almost equal small variances. The **elbow** is where the curve meets the floor. In our simulation the elbow is clearly after PC6 (0.84% then 0.38%).

**Parallel analysis.** Shuffle each gene's values independently across cells. This keeps every gene's distribution and variance but destroys correlations between genes, so the shuffled data contain no shared programmes. Run PCA on the shuffled data. Keep the real components whose eigenvalues exceed the shuffled eigenvalue at the same rank. In the simulation, the real eigenvalues were 10.08, 4.52, 2.91, 1.67, 1.00, 0.58, 0.26, ... and the shuffled ones 1.26, 0.88, 0.84, 0.70, 0.69, 0.68, 0.66, ..., so parallel analysis kept **5** components. It dropped PC6, a genuine cell type direction, because the strong marker genes have large variances that inflate the shuffled eigenvalues. Parallel analysis tends to be conservative when a few genes are very variable.

**The Marchenko–Pastur edge.** Random matrix theory says what pure noise looks like. If an $n \times p$ matrix has independent entries with variance 1, the eigenvalues of its sample covariance matrix fall (for large $n$ and $p$) between $(1 - \sqrt{\gamma})^2$ and $(1 + \sqrt{\gamma})^2$, where $\gamma = p/n$. An eigenvalue above the upper edge is evidence of structure. To use this, the genes need unit variance, so apply it to z-scored data. In the simulation $\gamma = 2{,}000/2{,}700 = 0.741$, so the edge is $(1 + \sqrt{0.741})^2 \approx 3.46$. The z-scored eigenvalues were 31.4, 18.2, 14.5, 8.9, 7.4, 6.0, 3.81, then 3.42, 3.38, ..., so **7** lay above the edge. The seventh was the depth component (correlation 0.69 with log depth): random matrix theory detects structure, not biology.

**Denoising by technical variance.** OSCA's `denoisePCA` (in scran) takes a different route: it estimates the total technical variance from the mean-variance trend fitted in feature selection and discards the later components until the discarded variance equals the technical variance. It needs that trend to be well estimated.

**What the downstream analysis says.** The most reassuring fact about this choice is that graph-based clustering is usually robust to it. In the simulation, Leiden clustering (resolution 0.5) on neighbour graphs built from 5, 10, 20, 30 and 50 components found seven clusters every time, with adjusted Rand index against the true types of 0.998, 1.000, 1.000, 1.000 and 1.000. Extra noise components add a little to every distance but rarely change who is whose nearest neighbour. Too few components is the bigger risk: a small population whose direction is PC12 vanishes if you keep 10.

A silhouette score, by contrast, peaked at 6 components (0.77) and fell steadily to 0.37 at 50, because it uses all distances, not just nearest neighbours, and noise dimensions inflate all distances. The lesson: choose the measure that matches the use.

**Practical guidance.**

- Look at the scree plot; most datasets have an obvious elbow somewhere between 10 and 30.
- Prefer slightly too many components to too few: 30 to 50 is a common, safe choice for complex tissues (the *Single-cell Best Practices* clustering chapter uses 30 for the neighbour graph).
- Check robustness: rerun the neighbour graph and clustering with, say, 20 and 40 components; if conclusions survive, the choice does not matter.
- Record the number used (`sc.pp.neighbors(adata, n_pcs=30)` stores it in `adata.uns["neighbors"]["params"]`).


Pause and predict: the elbow is at PC8, but you keep 40 components. Is the Leiden clustering likely to change much? What about a silhouette score?

# Reading principal components
Components are not just inputs to later steps; they tell you what varies in the data.

**Loadings name the genes.** The genes with the largest positive and negative loadings on a component are the ones that drive it. In the simulation, PC1's most positive loadings were T cell programme genes and its most negative were myeloid programme genes; PC2's positive end included `CD79A`, a B cell gene; PC3 separated cytotoxic cells (CD8 T and NK). On the real `pbmc68k_reduced` data, PC1 ran from `PTPRCAP`, `IL32` and `CD3D` (T cells) to `LYZ`, `CST3` and `HLA-DRA` (monocytes and dendritic cells), and PC2 included `FCGR3A`, `TYROBP` and `FCER1G` at one end and HLA class II genes at the other.

```python
import numpy as np
pc1 = adata.varm["PCs"][:, 0]                      # one row per gene in adata
order = np.argsort(pc1)
print("PC1 negative:", adata.var_names[order[:6]].tolist())
print("PC1 positive:", adata.var_names[order[-6:]].tolist())
```

`adata.varm["PCs"]` has a row for **every** gene in the object, with zeros for the genes that were not selected, so index it with `adata.var_names` as above. A common bug is to sort the loadings of all genes and then look the positions up in the list of selected genes only, which names the wrong genes.

**Scores locate the cells.** Plot cells on PC1 against PC2, coloured by known markers or metadata (`sc.pl.pca(adata, color=["CD3E", "LYZ", "total_counts"])`). In the simulation, the mean PC1 score was $+3.4$ for CD4 T cells and $-4.2$ for CD14 monocytes, with NK and B cells near the middle: PC1 is a lymphoid to myeloid axis.

**Components are sign-free.** An eigenvector and its negative are equally valid, so different software, versions or even runs can flip the sign of a component. Never interpret "positive PC1" without looking at the loadings.

**Correlate components with covariates.** A short table of the correlation of each of the first 10 to 20 components with log total counts, number of genes, mitochondrial fraction, cell cycle scores and batch is one of the best diagnostics there is. It is how the depth components above were found.

**Two dimensions of PCA are rarely enough to see everything.** In the simulation the first two components explained 21% of the variance and separated the major lineages, but CD4 and CD8 T cells overlapped on PCs 1 and 2 and only came apart on PC3. With seven populations, six directions are needed. This is why we do not use a PC1–PC2 plot as the map of the data, and why the non-linear methods exist.

# The neighbour graph
Both UMAP and graph-based clustering start from the same object: the **k-nearest-neighbour (kNN) graph** computed in PC space.

**What it is.** For each cell, find its $k$ nearest cells (Euclidean distance on the first $n_{\text{PC}}$ components). Join each cell to its neighbours with an edge, weighted by how close they are. The graph records the local structure of the data: who is similar to whom. It throws away long-range distances, which in high dimensions are dominated by noise anyway.

**In scanpy.** `sc.pp.neighbors(adata, n_neighbors=15, n_pcs=30)` computes the graph. The default is `n_neighbors=15`; the documentation suggests values between 2 and 100. The result is stored in two sparse matrices:

- `adata.obsp["distances"]`: the distances to each cell's $k - 1$ nearest other cells (the cell itself counts as one of the 15);
- `adata.obsp["connectivities"]`: symmetric edge weights between 0 and 1, computed by default with UMAP's method (`method="umap"`), described in the UMAP section.

::: viz plot x=0:4 y=0:1.1 | The weight a cell gives a neighbour at distance d in UMAP's high-dimensional graph, exp(−(d − ρ)/σ) for d above ρ and 1 below it. Here ρ = 1 is the distance to the cell's nearest neighbour and σ sets how quickly weights fall. Start with σ = 0.889 and read the weights at d = 1.5, 2 and 3: about 0.57, 0.32 and 0.11, which sum with the nearest neighbour's weight of 1 to exactly 2 = log₂(4), as in worked example 3. Now raise ρ to 2, as for a cell in a sparse region: the whole curve slides right, so a lonely cell still gives its nearest neighbours full weight.
w = exp(-(abs(x - r) + x - r)/(2*s))
param r = 1 [0, 3]
param s = 0.889 [0.1, 3]
:::

**What $k$ does.** Small $k$ keeps very local structure: fine subpopulations appear, but the graph is noisier and may break into pieces. Large $k$ connects more distant cells: the picture is smoother and more global, and small populations can merge into larger neighbours. A population with fewer than about $k$ cells cannot be well connected to itself alone, so for a rare population of 20 cells, $k = 15$ is already at the limit.

**Why the graph matters so much.** Because UMAP and Leiden clustering both use it, they share its strengths and weaknesses. If the graph links two cell types (say, through doublets), both the UMAP and the clusters will show them joined. That is why the habit "check the UMAP against the clusters" is a weaker check than it looks: they are not independent. Independent checks use marker genes or the PCs directly.

Pause and predict: you raise `n_neighbors` from 15 to 100. Will a population of 30 cells be more or less likely to form its own island on the UMAP?

# t-SNE
t-distributed stochastic neighbour embedding (t-SNE; van der Maaten and Hinton, 2008) was the standard single-cell picture for years and is still widely used. Its idea is to turn distances into **probabilities of being neighbours**, in the high-dimensional space and in the map, and to move the points in the map until the two sets of probabilities agree.

**High-dimensional similarities.** For cell $i$, the probability that it would pick cell $j$ as a neighbour is

$$p_{j \mid i} = \frac{\exp\left(-\lVert x_i - x_j\rVert^2/2\sigma_i^2\right)}{\sum_{k \ne i}\exp\left(-\lVert x_i - x_k\rVert^2/2\sigma_i^2\right)},$$

a Gaussian centred on cell $i$ with its own width $\sigma_i$. Cells in dense regions get small $\sigma_i$, cells in sparse regions large ones.

**Perplexity sets the widths.** Each $\sigma_i$ is chosen so that the distribution $p_{\cdot \mid i}$ has a given **perplexity**,

$$\text{Perp}(P_i) = 2^{H(P_i)}, \qquad H(P_i) = -\sum_j p_{j \mid i}\log_2 p_{j \mid i}.$$

Perplexity is the effective number of neighbours: if a cell spread its probability evenly over 30 neighbours, $H = \log_2 30$ and the perplexity would be 30. Scanpy's default is `perplexity=30`. Worked example 2 computes a perplexity by hand.

**Symmetrise.** Set $p_{ij} = (p_{j \mid i} + p_{i \mid j})/(2n)$, so the $p_{ij}$ sum to 1 over all pairs.

**Low-dimensional similarities with a heavy tail.** In the two-dimensional map, with positions $y_i$,

$$q_{ij} = \frac{\left(1 + \lVert y_i - y_j\rVert^2\right)^{-1}}{\sum_{k \ne l}\left(1 + \lVert y_k - y_l\rVert^2\right)^{-1}},$$

a Student $t$ distribution with one degree of freedom, which is the "t" in t-SNE.

**Why the heavy tail? The crowding problem.** In 30 dimensions, a cell can have many neighbours all at about the same moderate distance. In two dimensions there is not enough room to place them all at that distance from it and from each other. If the map used a Gaussian too, the only way to keep the moderately distant points was to crush everything together. The $t$ kernel falls off much more slowly: at distance 3 the Gaussian $e^{-x^2/2}$ is 0.011 while $1/(1 + x^2)$ is 0.1, about nine times larger. So moderately dissimilar cells can be placed far apart in the map while still having modest $q_{ij}$. The result is t-SNE's characteristic look: tight, well-separated islands.

**The objective.** Move the $y_i$ to minimise the Kullback–Leibler divergence

$$\mathrm{KL}(P \,\Vert\, Q) = \sum_{i \ne j} p_{ij}\log\frac{p_{ij}}{q_{ij}},$$

by gradient descent. The KL divergence punishes heavily when $p_{ij}$ is large but $q_{ij}$ small (true neighbours placed far apart), and only lightly when $p_{ij}$ is small but $q_{ij}$ large (non-neighbours placed close). So t-SNE works hard to **keep neighbours together** and cares little about anything else. That asymmetry is the root of its distortions.

**Practicalities.** Early in the optimisation the $p_{ij}$ are multiplied by an **early exaggeration** factor (scanpy's default is 12) so that clusters form first and then spread. The learning rate (scanpy's default 1000) affects convergence on large datasets. Scanpy runs t-SNE on the PCs (`sc.tl.tsne(adata, n_pcs=30)`) using scikit-learn, whose current default initialisation is PCA. Kobak and Linderman (2021) showed that initialisation, not the choice of t-SNE or UMAP, explains much of how much global structure a map keeps: initialise from PCA and global arrangement is better preserved; initialise at random and it is largely arbitrary. In the simulation, t-SNE took 17 seconds on 2,700 cells against 6 for UMAP.

::: viz plot x=0:5 y=0:1.1 | Three similarity kernels against distance: the Gaussian used in t-SNE's high-dimensional space, exp(−x²/2); t-SNE's Student t kernel for the map, 1/(1 + x²); and UMAP's map kernel 1/(1 + a·x^(2b)). With a = 0.583 and b = 1.334, the values scanpy uses for its default min_dist = 0.5, read off all three at x = 3: about 0.011, 0.100 and 0.084. Both map kernels have far heavier tails than the Gaussian, which is what lets clusters sit far apart on the page. Now drag b up to 1.9 and a down to 0.12 (the fit for min_dist = 0.99): the UMAP curve stays near 1 for longer, so neighbours are allowed to sit further apart and clusters look puffier.
gaussian = exp(-(x^2)/2)
student = 1/(1 + x^2)
umap = 1/(1 + a*x^(2*b))
param a = 0.583 [0.1, 2]
param b = 1.334 [0.7, 2]
:::

Pause and predict: you lower perplexity from 30 to 5. Do you expect more small islands or fewer?

# UMAP
Uniform manifold approximation and projection (UMAP; McInnes, Healy and Melville, 2018) produces maps that look similar to t-SNE's, runs faster, and in scanpy is the default picture. Its theory is phrased in terms of fuzzy topology, but the algorithm is concrete and has the same two halves: a weighted neighbour graph in high dimensions, and a layout in two dimensions whose own graph is made to match it.

**Step 1: local, directed neighbour weights.** For each cell $i$, take its $k$ nearest neighbours (`n_neighbors`). Let $\rho_i$ be the distance to its nearest neighbour. Give neighbour $j$ the weight

$$w_{i \to j} = \exp\left(-\frac{\max(0,\, d_{ij} - \rho_i)}{\sigma_i}\right),$$

where $\sigma_i$ is chosen so that $\sum_j w_{i \to j} = \log_2 k$. Subtracting $\rho_i$ guarantees every cell is connected to at least its nearest neighbour with weight 1, however sparse its region (the "local connectivity" assumption). Choosing $\sigma_i$ for each cell plays the same role as t-SNE's perplexity: it adapts to local density.

**Step 2: symmetrise with a fuzzy union.** The weights from $i$ to $j$ and from $j$ to $i$ differ. UMAP combines them as

$$w_{ij} = w_{i \to j} + w_{j \to i} - w_{i \to j}\,w_{j \to i},$$

the probability that at least one of two independent events happens, if the weights are read as probabilities. With $w_{i \to j} = 0.6$ and $w_{j \to i} = 0.3$, this gives $0.6 + 0.3 - 0.18 = 0.72$. These symmetric weights are exactly what scanpy stores in `adata.obsp["connectivities"]`, and they are also the graph that Leiden clustering uses.

**Step 3: the map's own similarities.** Points in the map at distance $d$ have similarity

$$v(d) = \frac{1}{1 + a\,d^{2b}},$$

with $a$ and $b$ fitted from the parameters `min_dist` and `spread`. With scanpy's defaults (`min_dist=0.5`, `spread=1.0`) the fit gives $a \approx 0.583$ and $b \approx 1.334$. Note that scanpy's default `min_dist` of 0.5 differs from the umap-learn package's 0.1, so the same data look puffier in scanpy than in umap-learn unless you set it. Smaller `min_dist` packs neighbours more tightly; larger spreads them out.

**Step 4: optimise a cross-entropy.** UMAP moves the points to minimise

$$\sum_{i,j}\left[w_{ij}\log\frac{w_{ij}}{v_{ij}} + (1 - w_{ij})\log\frac{1 - w_{ij}}{1 - v_{ij}}\right].$$

The first term attracts neighbours (large $w_{ij}$ should have large $v_{ij}$). The second term repels non-neighbours (small $w_{ij}$ should have small $v_{ij}$), which t-SNE's KL divergence lacks as an explicit term. The repulsion is estimated by **negative sampling**: for each attractive update, a few random points are pushed away (`negative_sample_rate=5`). This sampling is why UMAP is fast, and it is also why it is not exactly minimising the stated objective; Böhm, Berens and Kobak (2022) showed that t-SNE and UMAP sit on one spectrum of attraction against repulsion, and that UMAP's look comes largely from stronger effective attraction.

**Initialisation.** Scanpy initialises UMAP with a **spectral embedding** of the graph by default (`init_pos="auto"` means spectral in the current compatibility layout), which gives a sensible global arrangement. With `init_pos="random"` the islands can come out in a different arrangement. In the simulation, the fraction of each cell's 15 nearest neighbours in 30-PC space that were also among its 15 nearest neighbours in the map was 0.112 for spectral and 0.116 for random initialisation: local structure was the same, only the global arrangement changed.

::: viz steps | How UMAP turns a neighbour graph into a map. Step through and notice which steps use the high-dimensional data and which only the graph: after step 2, the PCs are never used again.
**1. Neighbours.** For each cell, find its `n_neighbors` nearest cells in PC space (scanpy: 15, counting the cell itself). Record $\rho_i$, the distance to the nearest one.
--- step
**2. Weights.** Give each neighbour the weight $\exp(-(d_{ij} - \rho_i)/\sigma_i)$, choosing $\sigma_i$ so the weights sum to $\log_2 k$. Symmetrise with the fuzzy union $w_{ij} = w_{i \to j} + w_{j \to i} - w_{i \to j}w_{j \to i}$. This is `adata.obsp["connectivities"]`, the graph Leiden also clusters.
--- step
**3. Start the map.** Place the cells in two dimensions with a spectral embedding of the graph (the leading eigenvectors of its Laplacian), so that strongly linked groups start near each other.
--- step
**4. Attract.** Repeatedly pick an edge with probability proportional to its weight and pull its two cells together along the gradient of $\log v(d)$, with $v(d) = 1/(1 + a\,d^{2b})$.
--- step
**5. Repel.** For each attraction, pick a few random cells (5 by default) and push them away from the moved cell. Distant, unlinked cells end up apart, but how far apart is not controlled by any real distance.
--- step
**6. Stop.** After a fixed number of epochs (scanpy chooses 500 for up to 10,000 cells and 200 above that), the layout is returned in `adata.obsm["X_umap"]`. Its axes have no units and no meaning; only who sits next to whom is reliable.
:::

Pause and predict: UMAP is run twice on the same graph with different random seeds. Which is more likely to change: the set of cells in each island, or the position of the islands relative to each other?

# Reading embeddings honestly
t-SNE and UMAP are useful and beautiful, and they mislead people every day. The rules for reading them follow from how they are built.

**What they preserve: local neighbourhoods, partly.** Both methods are built to keep neighbours together. Even so, a two-dimensional map cannot keep all of a 30-dimensional neighbourhood. In the simulation, the fraction of each cell's 15 nearest neighbours (in 30-PC space) that were still among its 15 nearest in the map was 0.235 for t-SNE, 0.112 for UMAP and only 0.053 for the first two principal components. The *Single-cell Best Practices* book reports a very similar pattern on real bone marrow data (0.25, 0.11 and 0.03). On the 700 real cells of `pbmc68k_reduced` the fractions were higher, because there are fewer cells (0.51, 0.44 and 0.25), but the order was the same. So even the best map keeps only a minority of exact neighbours; what it keeps reliably is which broad group a cell belongs to.

**What they do not preserve.**

- **Distances between islands.** Two islands far apart on the page need not be very different; two neighbouring islands need not be similar. In the simulation, the rank correlation between distances of cell type centres in PC space and in the UMAP was 0.61: related, but loosely.
- **Sizes and densities.** t-SNE in particular expands dense clusters and contracts sparse ones, because each cell's $\sigma_i$ adapts to local density. A tight island is not necessarily a homogeneous population, and a large island is not necessarily a large population.
- **Axes.** UMAP 1 and UMAP 2 have no units and no meaning, and the picture can be rotated or reflected freely.
- **Continuity.** A gap between islands may be real, or may be manufactured by repulsion; a thin bridge may be a real transition or a few doublets.

**Rules for honest use.**

1. **Analyse in PC space, display in 2D.** Cluster on the neighbour graph from the PCs, not on the map coordinates. Compute distances, trajectories and statistics in the PCs or the full data.
2. **Colour by everything.** Colour the map by QC metrics (total counts, mitochondrial fraction, doublet score), by sample and batch, and by marker genes. The *Single-cell Best Practices* book notes that cells with high doublet scores group together in its UMAP, which is a sign to revisit QC.
3. **Check patterns in the data, not the picture.** If two islands look related, compare their expression or their PC positions. If a cluster looks split, test whether the split is supported by marker genes.
4. **Vary the parameters.** Rerun with different `n_neighbors`, `min_dist` or perplexity, and with another seed. Structure that survives is more trustworthy.
5. **Do not overclaim.** Chari and Pachter (2023) argue that two-dimensional embeddings distort single-cell data so much that they should not be used for quantitative claims at all. A fair reading is: use them to look, to communicate and to spot problems, but put every conclusion on firmer ground.

Pause and predict: on a UMAP, cluster A sits between clusters B and C. Does that show A is intermediate between B and C?

# Beyond PCA: other representations
PCA is not the only summary worth knowing.

- **Diffusion maps** (`sc.tl.diffmap`, default 15 components) build a random walk on the neighbour graph and use its leading eigenvectors. They emphasise continuous trajectories (differentiation), and diffusion pseudotime is built on them.
- **Force-directed graph layouts** (`sc.tl.draw_graph`) lay out the neighbour graph as a physical system of springs. They are often clearer than UMAP for branching developmental data.
- **PAGA** (`sc.tl.paga`, Wolf et al., 2019) summarises the graph at the level of clusters: which clusters are connected and how strongly. It can initialise UMAP (`init_pos="paga"`) to keep the global arrangement faithful.
- **GLM-PCA** (Townes et al., 2019) does PCA on a count model instead of transformed values, avoiding the pseudo-count. **Pearson residuals followed by PCA** (Lause, Berens and Kobak, 2021) is a close and fast approximation.
- **Learned latent spaces** such as scVI's (Lopez et al., 2018) use a variational autoencoder on raw counts and can correct batch effects at the same time. They replace PCA as the input to the neighbour graph in many integration workflows (the batch correction lesson covers them).
- **PHATE** and other methods aim to preserve both local and global structure for visualisation.

The two-job principle still applies: diffusion maps, PAGA, GLM-PCA and latent spaces are representations for analysis; force-directed layouts, PHATE, t-SNE and UMAP are pictures.

# Dimensionality reduction in scanpy, step by step
Here is a complete pass, starting from QC-filtered raw counts. The public PBMC 3k dataset could not be downloaded in the environment used to check this lesson, so the code simulates data with the same shape: 2,700 cells, 32,738 genes, seven blood cell types (CD4 T, CD8 T, NK, B, CD14 monocytes, FCGR3A monocytes and dendritic cells), built from shared and specific gene programmes, with negative binomial counts ($\theta = 100$) and lognormal sequencing depth with a median of about 2,250 counts. With internet access, start instead from `sc.datasets.pbmc3k()` and your own QC; `sc.datasets.pbmc68k_reduced()` ships with scanpy and works offline.

```python
import numpy as np, pandas as pd, scipy.sparse as sp, anndata as ad
import scanpy as sc

TYPES = {"CD4 T": (0.30, ["T", "CD4"]), "CD8 T": (0.14, ["T", "CYTO", "CD8"]),
         "NK": (0.07, ["CYTO", "NK"]), "B": (0.14, ["B"]),
         "CD14 Mono": (0.24, ["MYELOID", "CD14"]), "FCGR3A Mono": (0.07, ["MYELOID", "FCGR3A"]),
         "DC": (0.04, ["MYELOID", "DC"])}
PROGRAMMES = {"T": (30, ["CD3E", "CD3D", "CD2"]), "CD4": (20, ["IL7R", "CD4"]),
              "CD8": (20, ["CD8A", "CD8B"]), "CYTO": (20, ["NKG7", "GZMA", "CST7"]),
              "NK": (20, ["GNLY", "NCAM1", "KLRF1"]), "B": (40, ["MS4A1", "CD79A", "CD79B"]),
              "MYELOID": (30, ["LYZ", "CST3", "TYROBP"]), "CD14": (20, ["CD14", "S100A8", "S100A9"]),
              "FCGR3A": (20, ["FCGR3A", "MS4A7"]), "DC": (20, ["FCER1A", "CLEC10A"])}

def simulate_pbmc_like(n_cells=2700, n_genes=32738, seed=0, theta=100.0):
    """Simulated counts with the shape of PBMC 3k: seven cell types built from gene programmes."""
    rng = np.random.default_rng(seed)
    names = list(TYPES)
    types = rng.choice(names, size=n_cells, p=[TYPES[t][0] for t in names])
    base = rng.lognormal(mean=0.0, sigma=2.0, size=n_genes)
    genes = [f"gene{j}" for j in range(n_genes)]
    prog_idx, start = {}, 0
    for p, (size, markers) in PROGRAMMES.items():
        prog_idx[p] = np.arange(start, start + size)
        genes[start:start + len(markers)] = markers
        start += size
    base[:start] = np.quantile(base, rng.uniform(0.70, 0.99, size=start))
    fold = np.ones(n_genes)
    fold[:start] = rng.uniform(6, 20, size=start)
    profiles = {}
    for t in names:
        p = base.copy()
        for prog in TYPES[t][1]:
            p[prog_idx[prog]] *= fold[prog_idx[prog]]
        profiles[t] = p / p.sum()
    depth = rng.lognormal(mean=np.log(2300), sigma=0.45, size=n_cells)
    P = np.vstack([profiles[t] for t in types])
    blocks = []
    for j in range(0, n_genes, 4000):
        mu = depth[:, None] * P[:, j:j + 4000]
        blocks.append(sp.csr_matrix(rng.negative_binomial(theta, theta / (theta + mu)).astype(np.float32)))
    adata = ad.AnnData(sp.hstack(blocks).tocsr(),
                       obs=pd.DataFrame({"cell_type": pd.Categorical(types, categories=names)},
                                        index=[f"cell{i}" for i in range(n_cells)]),
                       var=pd.DataFrame(index=genes))
    adata.var["programme_gene"] = np.arange(n_genes) < start
    return adata

adata = simulate_pbmc_like()
sc.pp.filter_genes(adata, min_cells=20)
adata.layers["counts"] = adata.X.copy()
adata.obs["total_counts"] = np.asarray(adata.X.sum(axis=1)).ravel()
sc.pp.normalize_total(adata)
sc.pp.log1p(adata)
sc.pp.highly_variable_genes(adata, flavor="seurat_v3", n_top_genes=2000, layer="counts")

# 1. PCA on the selected genes, centred, not scaled.
sc.pp.pca(adata, n_comps=50, mask_var="highly_variable", svd_solver="arpack")
print(np.round(adata.uns["pca"]["variance_ratio"][:8] * 100, 2))

# 2. Check what the leading components track.
log_depth = np.log10(adata.obs["total_counts"].to_numpy())
r = [np.corrcoef(adata.obsm["X_pca"][:, i], log_depth)[0, 1] for i in range(10)]
print(np.round(r, 2))

# 3. Neighbour graph on 30 PCs, then the pictures.
sc.pp.neighbors(adata, n_neighbors=15, n_pcs=30)
sc.tl.umap(adata)
sc.tl.tsne(adata, n_pcs=30)
adata.uns["dimred_choices"] = {"input": "log1p, seurat_v3 HVGs, unscaled", "n_pcs": 30, "n_neighbors": 15}
```

On the simulation this printed variance ratios `14.59 6.54 4.21 2.42 1.45 0.84 0.38 0.35` and depth correlations `0.03 -0.06 -0.01 -0.04 -0.12 0.02 0.35 0.44 0.06 0.08` (the signs of components are arbitrary, so yours may be flipped).

Plots to make next: `sc.pl.pca_variance_ratio(adata, log=True)` for the scree plot; `sc.pl.pca(adata, color=["CD3E", "LYZ", "total_counts"])`; `sc.pl.umap(adata, color=["cell_type", "total_counts", "MS4A1", "NKG7"])`.

The neighbour-preservation measure used in this lesson takes a few lines:

```python
from sklearn.neighbors import NearestNeighbors

def preserved(high, low, k=15):
    """Mean fraction of each cell's k nearest neighbours in `high` that are also among its k nearest in `low`."""
    a = NearestNeighbors(n_neighbors=k + 1).fit(high).kneighbors(high, return_distance=False)[:, 1:]
    b = NearestNeighbors(n_neighbors=k + 1).fit(low).kneighbors(low, return_distance=False)[:, 1:]
    return np.mean([len(set(a[i]) & set(b[i])) / k for i in range(len(a))])

H = adata.obsm["X_pca"][:, :30]
print(round(preserved(H, H[:, :2]), 3), round(preserved(H, adata.obsm["X_tsne"]), 3), round(preserved(H, adata.obsm["X_umap"]), 3))
```

This printed `0.053 0.235 0.112`.

Three habits to notice.

- **The input is stated and stored.** What went into PCA (layer, genes, scaling) and how many components were used are written to `adata.uns`. `adata.uns["pca"]["params"]` and `adata.uns["neighbors"]["params"]` also record scanpy's own settings: check them, because a stale `highly_variable` column silently changes what PCA uses.
- **Diagnostics come before pictures.** The scree plot and the covariate correlations are looked at before anyone admires a UMAP.
- **Randomness is controlled.** UMAP, t-SNE and ARPACK all involve random starts; scanpy fixes the seed by default (`random_state=0` in version 1, the `rng` argument in newer versions), so record the version and any seed you change.

# How this is assessed, and what good looks like
In university modules and applied single-cell assessments, this topic appears as calculations, short explanations, notebook tasks and critique of other people's analyses.

**Type 1: compute.** Covariance matrices, eigenvalues and variance explained for two or three genes; scores of cells on a component; perplexities from a set of distances; UMAP weights, $\sigma_i$ and fuzzy unions; the Marchenko–Pastur edge. Method: write the definition first, show each intermediate value, and check an internal consistency (eigenvalues sum to the total variance; UMAP weights sum to $\log_2 k$; the variance of PC scores equals the eigenvalue).

**Type 2: explain.** "Why is PCA run before UMAP?", "Why does t-SNE use a heavy-tailed kernel?", "Why does PC2 correlate with total counts?" Method: name the mechanism (noise averaging; crowding; depth-dependent low-expressed genes amplified by scaling), then give a number or example.

**Type 3: choose and justify.** "How many PCs?", "Scale or not?" Method: give a choice, a reason tied to the data, and a check (scree plot and elbow, parallel analysis or the Marchenko–Pastur edge, robustness of clusters to the choice).

**Type 4: critique.** Look for: clustering on UMAP coordinates; claims about distances or sizes of UMAP islands; PCA on raw counts; scaling with no check for depth components; too few PCs for a complex tissue; no colouring by QC metrics or batch; interpretation of the sign of a component; a single UMAP run presented as definitive.

The habit that earns marks: **say what each representation is for, what it preserves, and how you checked it.**

# Worked examples
::: example d1 | PCA by hand for four cells and two genes
Four cells have log-expression values of genes A and B: $(1, 3)$, $(3, 1)$, $(5, 7)$, $(7, 5)$.
(a) Compute the covariance matrix (divide by $n - 1$).
(b) Find its eigenvalues and unit eigenvectors.
(c) Give the proportion of variance explained by PC1 and the cells' PC1 scores.
(d) Check that the variance of the PC1 scores equals the first eigenvalue.
--- solution
(a) Means are $\bar{A} = \bar{B} = 16/4 = 4$. Centred data: $(-3, -1)$, $(-1, -3)$, $(1, 3)$, $(3, 1)$.

$\operatorname{Var}(A) = (9 + 1 + 1 + 9)/3 = 20/3$; $\operatorname{Var}(B) = (1 + 9 + 9 + 1)/3 = 20/3$; $\operatorname{Cov}(A, B) = (3 + 3 + 3 + 3)/3 = 4$.

$$C = \begin{pmatrix} 20/3 & 4 \\ 4 & 20/3 \end{pmatrix}.$$

(b) $\det(C - \lambda I) = (20/3 - \lambda)^2 - 16 = 0$, so $\lambda = 20/3 \pm 4$: $\lambda_1 = 32/3 \approx 10.667$ and $\lambda_2 = 8/3 \approx 2.667$. For $\lambda_1$: $(20/3 - 32/3)a + 4b = 0$ gives $a = b$, so $w_1 = (1, 1)/\sqrt{2}$. For $\lambda_2$: $w_2 = (1, -1)/\sqrt{2}$.

(c) Proportion $= \lambda_1/(\lambda_1 + \lambda_2) = (32/3)/(40/3) = 0.8$, so 80%. Scores $= (\text{centred values}) \cdot w_1$: $(-3 - 1)/\sqrt{2} = -2\sqrt{2} \approx -2.828$; $(-1 - 3)/\sqrt{2} \approx -2.828$; $(1 + 3)/\sqrt{2} \approx 2.828$; $(3 + 1)/\sqrt{2} \approx 2.828$.

(d) Mean score 0; variance $= 4 \times 8/3 = 32/3 = \lambda_1$. ✓ (Checked with NumPy.)

Interpretation: PC1 loads equally on both genes, so it measures a shared programme; cells 3 and 4 have more of it. PC2 contrasts A with B and holds the remaining 20%.
:::

::: example d2 | Perplexity of a t-SNE neighbourhood
In a one-dimensional toy, cell $i$ has four other cells at distances 1, 1, 2 and 3.
(a) With $\sigma_i = 1$, compute the conditional probabilities $p_{j \mid i}$.
(b) Compute the entropy $H$ (in bits) and the perplexity.
(c) Should $\sigma_i$ be increased or decreased to reach a perplexity of 3? Explain.
--- solution
(a) Unnormalised weights $e^{-d^2/2}$: $e^{-0.5} = 0.6065$ (twice), $e^{-2} = 0.1353$, $e^{-4.5} = 0.0111$. Sum $= 1.3595$. So $p = 0.4461, 0.4461, 0.0995, 0.0082$.

(b) $H = -\sum p\log_2 p$. Terms: $-0.4461\log_2 0.4461 = 0.4461 \times 1.1646 = 0.5195$ (twice); $-0.0995\log_2 0.0995 = 0.0995 \times 3.329 = 0.3313$; $-0.0082\log_2 0.0082 = 0.0082 \times 6.93 = 0.0568$. $H \approx 1.427$ bits, perplexity $2^{1.427} \approx 2.69$.

(c) Increase $\sigma_i$. A wider Gaussian spreads probability more evenly over the neighbours, raising the entropy and so the perplexity. Solving numerically gives $\sigma_i \approx 1.187$, with $p = 0.416, 0.416, 0.144, 0.024$. This is the search t-SNE performs for every cell, with a target of 30 by default.
:::

::: example d2 | UMAP weights and the fuzzy union
Cell $i$ has $k = 4$ nearest neighbours at distances 1, 1.5, 2 and 3.
(a) What is $\rho_i$, and what weight does the nearest neighbour get?
(b) Show that $\sigma_i \approx 0.889$ makes the weights sum to $\log_2 4$.
(c) Cell $j$ (at distance 2) gives cell $i$ weight 0.5 in its own neighbourhood. What is the symmetric weight $w_{ij}$ that scanpy stores?
--- solution
(a) $\rho_i = 1$, the nearest distance. The nearest neighbour's weight is $\exp(-(1 - 1)/\sigma_i) = 1$ whatever $\sigma_i$ is.

(b) Target $\log_2 4 = 2$. With $\sigma_i = 0.889$: $\exp(-0.5/0.889) = 0.570$; $\exp(-1/0.889) = 0.325$; $\exp(-2/0.889) = 0.105$. Sum $= 1 + 0.570 + 0.325 + 0.105 = 2.000$. ✓ (Solved numerically: $\sigma_i = 0.8890$.)

(c) $w_{i \to j} = 0.325$ and $w_{j \to i} = 0.5$, so $w_{ij} = 0.325 + 0.5 - 0.325 \times 0.5 = 0.825 - 0.162 = 0.662$ (more precisely 0.6623). The fuzzy union is at least as large as either directed weight, so a link one cell values highly survives symmetrisation.
:::

::: example d3 | How many components, and what is the seventh?
A dataset has 2,700 cells and 2,000 selected genes. After z-scoring the genes, the leading eigenvalues of the covariance matrix are 31.4, 18.2, 14.5, 8.9, 7.4, 6.0, 3.81, 3.42, 3.38, 3.37. On the unscaled data the variance ratios of PCs 1 to 8 are 14.6%, 6.5%, 4.2%, 2.4%, 1.5%, 0.84%, 0.38%, 0.35%. The seventh scaled component correlates with log total counts at 0.69.
(a) Compute the Marchenko–Pastur upper edge and count the eigenvalues above it.
(b) Where is the elbow of the unscaled scree plot?
(c) How many components would you pass to the neighbour graph, and how would you justify it?
--- solution
(a) $\gamma = p/n = 2000/2700 = 0.741$; $\sqrt{\gamma} = 0.861$; edge $= (1 + 0.861)^2 = 3.462$. Seven eigenvalues (31.4 to 3.81) exceed it; 3.42 and below do not.

(b) After PC6: the ratio falls from 0.84% to 0.38% and then stays flat.

(c) Six components carry structure that is not depth; the seventh scaled component is a depth effect, detected as "structure" because random matrix theory tests for any departure from noise, not for biology. A good answer keeps more than six for the neighbour graph, for example 20 to 30 unscaled components, because extra noise components barely change nearest neighbours, while too few could lose a small population. Justify it by showing that clusters are stable across, say, 10, 20 and 30 components (in the simulation these data came from, Leiden clustering gave an adjusted Rand index of 1.000 with the true types for every choice from 10 to 50), and report the depth component rather than hiding it.
:::

::: stretch | PCA minimises reconstruction error, and the variance it throws away
(a) Let $\tilde{X}$ be centred data with covariance $C$ and orthonormal eigenvectors $w_1, \dots, w_p$ (eigenvalues $\lambda_1 \ge \dots \ge \lambda_p$). Each cell $x$ is reconstructed from its first $k$ scores as $\hat{x} = \sum_{j \le k}(x^{\mathsf{T}}w_j)w_j$. Show that the average squared reconstruction error, $\frac{1}{n - 1}\sum_{\text{cells}}\lVert x - \hat{x}\rVert^2$, equals $\sum_{j > k}\lambda_j$.
(b) Verify this for the four cells of worked example 1 with $k = 1$.
(c) A colleague argues that because PCs 7 to 50 each explain only about 0.35% of the variance, but together explain about 11.9%, leaving them out "throws away 12% of the information". Respond, using parts (a) and (b) and the lesson's results on noise and clustering.
--- solution
(a) Because the $w_j$ form an orthonormal basis, $x = \sum_{j=1}^{p}(x^{\mathsf{T}}w_j)w_j$, so $x - \hat{x} = \sum_{j > k}(x^{\mathsf{T}}w_j)w_j$ and, by Pythagoras for orthonormal vectors, $\lVert x - \hat{x}\rVert^2 = \sum_{j > k}(x^{\mathsf{T}}w_j)^2$. Summing over cells and dividing by $n - 1$:

$$\frac{1}{n - 1}\sum_{\text{cells}}\lVert x - \hat{x}\rVert^2 = \sum_{j > k}\frac{1}{n - 1}\sum_{\text{cells}}(x^{\mathsf{T}}w_j)^2 = \sum_{j > k}w_j^{\mathsf{T}}Cw_j = \sum_{j > k}\lambda_j.$$

Since the eigenvalues are in decreasing order, keeping the first $k$ eigenvectors leaves the smallest possible sum: PCA is the best $k$-dimensional linear reconstruction (the Eckart–Young theorem, seen from the covariance side).

(b) With $k = 1$, each cell's PC2 score is $\pm 2/\sqrt{2} = \pm 1.414$, and reconstruction from PC1 alone loses exactly that part. Squared errors are $2, 2, 2, 2$, sum 8, and $8/3 = 2.667 = \lambda_2$. ✓

(c) Part (a) shows the 12% is real variance in the matrix, so it is "lost" from the reconstruction. But in the simulation those later components each have almost the same small variance, the signature of independent sampling noise, and parallel analysis and the Marchenko–Pastur edge place them at or below the noise level. Information about cell identity is not in them: clustering on 10 components already matched the true types perfectly. Discarding them removes mostly noise, which is the point of the method. The honest caveat is that a small population whose direction is weak could sit in those components, which is why we keep a generous number (20 to 50) and check robustness rather than cutting at the elbow.
:::

# Common mistakes
- Clustering, measuring distances or fitting trajectories on UMAP or t-SNE coordinates instead of the PCs or the neighbour graph.
- Reading distances between UMAP islands, or island sizes, as biological facts.
- Running PCA on raw counts, which mostly finds sequencing depth and highly expressed genes.
- Scaling genes without checking for a depth or quality component, or not scaling and then wondering why one very variable gene dominates; either way, not knowing which was done.
- Keeping too few components for a complex tissue, so that a small population's direction is discarded.
- Interpreting the sign of a component, which is arbitrary.
- Reading loadings with the wrong gene index (for example, mixing loadings for selected genes with the names of all genes).
- Treating agreement between the UMAP and the clusters as independent confirmation, when both come from the same neighbour graph.
- Presenting one UMAP run as definitive without varying `n_neighbors`, `min_dist` or the seed.
- Forgetting that scanpy's default `min_dist` is 0.5, not umap-learn's 0.1, when comparing maps across tools.

# Exam technique
- Start explanations by separating the two jobs: PCA for analysis, t-SNE and UMAP for display.
- In PCA calculations, centre first, divide by $n - 1$, and check that the eigenvalues sum to the total variance and that score variances equal eigenvalues.
- For t-SNE and UMAP calculations, state the kernel, the normalising condition (perplexity, or $\sum w = \log_2 k$) and the symmetrisation (average for t-SNE, fuzzy union for UMAP).
- When choosing a number of components, give the number, the evidence (elbow, parallel analysis, Marchenko–Pastur) and a robustness check.
- In critique, list what each plot can and cannot show, and propose a check in the high-dimensional data.
- Key numbers: 10 to 50 PCs; scanpy defaults `n_comps=50`, `n_neighbors=15`, `perplexity=30`, `early_exaggeration=12`, `learning_rate=1000`, `min_dist=0.5`, `spread=1.0`, `negative_sample_rate=5`; Marchenko–Pastur edge $(1 + \sqrt{p/n})^2$; UMAP weights sum to $\log_2 k$.

# Board notes
- This topic belongs to the University Data Science track's genomics unit and to applied single-cell work. It does not appear on A-level or TMUA specifications, although its linear algebra (eigenvectors of symmetric matrices) is Further Mathematics material and its optimisation (Lagrange multipliers) is first-year university mathematics.
- The recommendations follow the *Single-cell Best Practices* chapter on dimensionality reduction (PCA on the shifted logarithm without z-scoring, `svd_solver="arpack"`, t-SNE and UMAP for visualisation only) and Heumos et al. (2023).
- In R and Bioconductor, OSCA computes 50 PCs with `fixedPCA` on the top 2,000 genes, discusses choosing between 10 and 50, and offers `denoisePCA` and other data-driven choices in its advanced chapters; `runTSNE` and `runUMAP` produce the maps.
- In Seurat, the usual order is `ScaleData`, `RunPCA`, `ElbowPlot`, `FindNeighbors(dims = 1:k)` and `RunUMAP(dims = 1:k)`; Seurat scales by default, unlike the *Single-cell Best Practices* book.
- University modules and data science apprenticeships usually examine this through notebooks and written justification rather than timed papers; the PCA derivation also appears in machine learning and linear algebra exams.

# Connections
- Single-cell feature selection: decides which genes PCA can see; noise genes left in become noise components.
- Single-cell normalisation: the shifted logarithm or Pearson residuals are PCA's input; residual depth effects appear as depth-correlated components.
- Single-cell clustering and cell type annotation: Leiden runs on the neighbour graph built here, on the same connectivities UMAP uses.
- Batch correction and data integration: Harmony corrects PCA scores directly, and scVI replaces PCA with a learned latent space.
- Linear algebra: eigenvectors of symmetric matrices, the spectral theorem and the singular value decomposition.
- Machine learning: PCA as unsupervised learning; t-SNE and UMAP as neighbour embeddings; KL divergence and cross-entropy as loss functions.

# Summary
- Dimensionality reduction has two jobs: PCA summarises cells in 10 to 50 coordinates for analysis; t-SNE and UMAP draw two-dimensional pictures for people.
- PCA's components are the eigenvectors of the covariance matrix in order of eigenvalue; an eigenvalue is the variance of its component's scores, and PCA is the best low-rank least-squares approximation (via the SVD).
- Run PCA on normalised, feature-selected, centred data; scaling is a choice with costs, and components correlated with depth or quality must be found and reported.
- Choose the number of components with the scree plot, parallel analysis or the Marchenko–Pastur edge, prefer slightly too many, and check that clustering is robust.
- The kNN graph (`n_neighbors=15` by default) underlies both UMAP and Leiden clustering, so they are not independent checks of each other.
- t-SNE matches Gaussian neighbour probabilities (width set by perplexity, default 30) with heavy-tailed Student $t$ similarities by minimising KL divergence; UMAP matches fuzzy neighbour weights (summing to $\log_2 k$, symmetrised by fuzzy union) with $1/(1 + a\,d^{2b})$ by minimising cross-entropy with negative sampling.
- Embeddings keep only a minority of exact neighbours and distort distances, sizes and axes: analyse in PC space, colour by QC and batch, vary parameters, and check patterns in the data.

# Sources
- Single-cell Best Practices online book (sc-best-practices.org), chapter "Dimensionality reduction": PCA on the shifted logarithm without z-scoring, `sc.pp.pca(adata, svd_solver="arpack", mask_var="highly_variable")`, t-SNE and UMAP with initialisation advice, and the neighbour-preservation comparison.
- Single-cell Best Practices, chapter "Clustering": `sc.pp.neighbors(adata, n_pcs=30)` and the advice not to interpret distances between clusters on UMAP.
- L. Heumos et al., "Best practices for single-cell analysis across modalities", *Nature Reviews Genetics* (2023), sections on dimensionality reduction and visualisation, free on PubMed Central.
- *Orchestrating Single-Cell Analysis with Bioconductor* (OSCA), basic book chapter 4 "Dimensionality reduction" (sections 4.2 to 4.5: PCA, choosing the number of PCs, t-SNE perplexity, UMAP parameters and interpreting the plots).
- Scanpy documentation and source (version 1.13): `sc.pp.pca`, `sc.pp.neighbors`, `sc.tl.umap`, `sc.tl.tsne`, `sc.tl.diffmap` and their defaults; `sc.datasets.pbmc68k_reduced`, a subset of G. X. Y. Zheng et al., *Nature Communications* (2017).
- L. van der Maaten and G. Hinton, "Visualizing data using t-SNE", *Journal of Machine Learning Research* (2008).
- L. McInnes, J. Healy and J. Melville, "UMAP: Uniform Manifold Approximation and Projection for Dimension Reduction", arXiv:1802.03426 (2018).
- D. Kobak and G. C. Linderman, "Initialization is critical for preserving global data structure in both t-SNE and UMAP", *Nature Biotechnology* (2021); D. Kobak and P. Berens, "The art of using t-SNE for single-cell transcriptomics", *Nature Communications* (2019).
- J. N. Böhm, P. Berens and D. Kobak, "Attraction-repulsion spectrum in neighbor embeddings", *Journal of Machine Learning Research* (2022).
- T. Chari and L. Pachter, "The specious art of single-cell genomics", *PLOS Computational Biology* (2023).
- G. Strang, *Linear Algebra and Learning from Data* (MIT 18.065), for the SVD, PCA and the Eckart–Young theorem.

# Retrieval
Q: What are the two jobs of dimensionality reduction in single-cell analysis?
A: Summarising cells for computation (PCA, 10 to 50 components) and drawing pictures for people (t-SNE, UMAP).
Q: What are the principal components, algebraically?
A: The eigenvectors of the covariance matrix, ordered by decreasing eigenvalue.
Q: What is the variance of the PC1 scores?
A: The first eigenvalue, λ₁.
Q: Where does scanpy store PCA scores, loadings and variance ratios?
A: `adata.obsm["X_pca"]`, `adata.varm["PCs"]` and `adata.uns["pca"]["variance_ratio"]`.
Q: Why might scaling genes before PCA create a depth component?
A: It up-weights many lowly expressed genes, whose log values depend on depth, so their shared depth signal becomes a leading component.
Q: State the Marchenko–Pastur upper edge.
A: (1 + √(p/n))² for unit-variance noise.
Q: What does parallel analysis compare?
A: Each real eigenvalue with the eigenvalue of the same rank after shuffling each gene independently across cells.
Q: What is scanpy's default number of neighbours?
A: 15 (`sc.pp.neighbors`, counting the cell itself).
Q: What is perplexity in t-SNE?
A: 2 to the power of the entropy of a cell's neighbour distribution: the effective number of neighbours (default 30).
Q: Why does t-SNE use a Student t kernel in the map?
A: Its heavy tail solves the crowding problem, letting moderately dissimilar cells sit far apart.
Q: What do UMAP's neighbour weights sum to for each cell?
A: log₂ k, with k the number of neighbours.
Q: Write UMAP's fuzzy union of two directed weights.
A: w = a + b − ab.
Q: What are scanpy's UMAP defaults for min_dist and initialisation?
A: min_dist = 0.5 (umap-learn uses 0.1) and spectral initialisation.
Q: Name three things a UMAP plot does not reliably show.
A: Distances between islands, island sizes or densities, and the meaning of the axes.

# Questions
::: q mcq d1 id=scdr-01 sec=1
Which pairing of method and job is correct?
- [ ] UMAP: input to clustering; PCA: pictures for people
- [x] PCA: a summary for computation; UMAP and t-SNE: pictures for people
- [ ] t-SNE: input to differential expression; PCA: visualisation only
- [ ] UMAP: normalisation; PCA: feature selection
- [ ] PCA and UMAP are interchangeable
--- explanation
PCA's 10 to 50 components feed the neighbour graph and clustering; t-SNE and UMAP produce two-dimensional maps for display. Swapping these roles is the most common error in the topic.
:::

::: q mcq d2 id=scdr-02 sec=1
Why does a PCA summary of 30 components usually give better nearest neighbours than the 2,000 normalised genes themselves?
- [ ] PCA removes all biological variation.
- [x] Genes in a programme move together, so components average many noisy genes, and independent noise largely cancels.
- [ ] PCA makes every distance equal.
- [ ] Nearest neighbours cannot be computed in 2,000 dimensions.
- [ ] Components are computed from raw counts.
--- explanation
Averaging correlated genes reduces noise; independent sampling noise spreads thinly across thousands of later components, which are discarded. Distances in the remaining space reflect biology more than noise.
:::

::: q numeric d1 id=scdr-03 sec=2 answer=0.8 tol=0.001
A covariance matrix of two genes has eigenvalues $32/3$ and $8/3$. What proportion of the variance does PC1 explain? Give a decimal.
--- explanation
$(32/3)/(32/3 + 8/3) = 32/40 =$ **0.8**.
:::

::: q mcq d2 id=scdr-04 sec=2
In the derivation of PCA, the Lagrange condition gives $Cw = \lambda w$. What shows that PC1 is the eigenvector with the largest eigenvalue?
- [ ] Eigenvectors are always unit vectors.
- [x] Multiplying by $w^{\mathsf{T}}$ gives $w^{\mathsf{T}}Cw = \lambda$, so the variance along an eigenvector equals its eigenvalue, and the largest variance needs the largest eigenvalue.
- [ ] The covariance matrix is diagonal.
- [ ] The first gene always has the largest variance.
- [ ] Eigenvalues are sorted by the software.
--- explanation
Every stationary point is an eigenvector, and its objective value is its eigenvalue; the maximum is therefore the top eigenvalue.
:::

::: q mcq d2 id=scdr-05 sec=2 kind=detail
If $\tilde{X} = UDV^{\mathsf{T}}$ is the SVD of centred data with $n$ cells, which statement is correct?
- [ ] The scores are $V D$ and the eigenvalues are $d_k$.
- [x] The principal components are the columns of $V$, the scores are $UD$ and the eigenvalues are $d_k^2/(n - 1)$.
- [ ] The principal components are the columns of $U$.
- [ ] The eigenvalues are $d_k/(n - 1)$.
- [ ] The SVD and PCA are unrelated.
--- explanation
$C = \tilde{X}^{\mathsf{T}}\tilde{X}/(n - 1) = VD^2V^{\mathsf{T}}/(n - 1)$, and $\tilde{X}V = UD$. Truncated SVD solvers such as ARPACK use this to find only the first components.
:::

::: q mcq d2 id=scdr-06 sec=3
In the lesson's simulation, what happened when genes were scaled with `sc.pp.scale(max_value=10)` before PCA?
- [ ] Nothing changed.
- [ ] All depth signal disappeared.
- [x] PC7 became a clean depth component, correlating with log total counts at 0.77, and separation of the true types fell.
- [ ] PC1 became the depth component.
- [ ] The number of cell types doubled.
- [ ] Scaling removed the need for feature selection.
--- explanation
Scaling up-weights many lowly expressed, depth-sensitive genes, so their shared depth signal rises above the noise floor. Silhouettes of the true types fell, for example from 0.66 to 0.57 with 10 components.
:::

::: q mcq d2 id=scdr-07 sec=3 kind=detail
What does the *Single-cell Best Practices* book do about z-scoring genes before PCA?
- [ ] It always z-scores with `max_value=10`.
- [x] It deliberately does not z-score, so that a gene's variance after the shifted logarithm keeps its weight.
- [ ] It z-scores only mitochondrial genes.
- [ ] It replaces PCA with UMAP.
- [ ] It scales cells, not genes.
--- explanation
Seurat and the classic scanpy tutorial scale; the book does not. Knowing which choice was made, and checking for depth components, matters more than the choice itself.
:::

::: q mcq d2 id=scdr-08 sec=3
On the real `pbmc68k_reduced` cells, PC2 correlated with log total counts at $-0.53$. What is the most sensible response?
- [ ] Ignore it, because PC2 also carries biology.
- [ ] Delete PC2's genes from the dataset.
- [x] Report it, inspect PC2's loadings and the QC and normalisation, and consider excluding or regressing the effect, checking that clusters do not follow depth.
- [ ] Re-run UMAP with a new seed.
- [ ] Use only PC2 for clustering.
--- explanation
A leading component that tracks depth can drive clusters by quality rather than biology. Find out why, decide, and record the decision.
:::

::: q numeric d2 id=scdr-09 sec=4 answer=3.462 tol=0.005
A dataset has $n = 2{,}700$ cells and $p = 2{,}000$ z-scored genes. Compute the Marchenko–Pastur upper edge $(1 + \sqrt{p/n})^2$ to three decimal places.
--- explanation
$p/n = 0.7407$, $\sqrt{0.7407} = 0.8607$, $(1.8607)^2 =$ **3.462**. Eigenvalues above this indicate structure beyond independent noise.
:::

::: q mcq d2 id=scdr-10 sec=4 kind=detail
In parallel analysis for choosing the number of PCs, how are the null data made?
- [ ] By adding Gaussian noise to every gene
- [x] By shuffling each gene's values independently across cells, keeping each gene's distribution but destroying correlations between genes
- [ ] By shuffling whole cells
- [ ] By removing the top 50 genes
- [ ] By simulating from a Poisson model with the overall mean
--- explanation
Each real eigenvalue is then compared with the shuffled eigenvalue of the same rank. In the lesson's simulation this kept 5 components, one fewer than the 6 true cell type directions.
:::

::: q mcq d3 id=scdr-11 sec=4
In the simulation, Leiden clustering gave an adjusted Rand index of 1.000 with the true types for 10 to 50 PCs, but a silhouette score fell from 0.77 (6 PCs) to 0.37 (50 PCs). What explains the difference?
- [ ] The silhouette score is computed wrongly.
- [x] Graph clustering depends only on who is a nearest neighbour, which extra noise components rarely change; the silhouette uses all distances, which noise inflates.
- [ ] Leiden ignores PCs beyond 10.
- [ ] More PCs make the cell types disappear.
- [ ] The adjusted Rand index ignores labels.
--- explanation
Choose the evaluation that matches the use. For neighbour-graph methods, keeping a generous number of components costs little, while keeping too few can lose a small population.
:::

::: q mcq d1 id=scdr-12 sec=4 kind=detail
Which statement about the number of PCs is closest to standard guidance?
- [ ] Always use exactly 2.
- [ ] Always use the number of genes.
- [x] Usually 10 to 50, chosen from the scree plot or a data-driven rule, with a check that conclusions are robust; err towards slightly too many.
- [ ] Use as many PCs as clusters you want.
- [ ] Use the number of cells divided by 100.
--- explanation
OSCA and the *Single-cell Best Practices* book both describe 10 to 50; the book's clustering chapter uses 30 for the neighbour graph.
:::

::: q mcq d2 id=scdr-13 sec=5
Two runs of PCA on the same data give PC1 loadings with opposite signs. What should you conclude?
- [ ] One run is wrong.
- [ ] The biology changed between runs.
- [x] Nothing: an eigenvector and its negative are equally valid, so signs are arbitrary; interpret components through their loadings.
- [ ] The data must be rescaled.
- [ ] PC1 is a depth component.
--- explanation
Sign flips are expected across software and versions. Statements like "positive PC1 means T cell" only make sense after reading the loadings in that run.
:::

::: q mcq d2 id=scdr-14 sec=5
In the simulation with seven cell types, CD4 and CD8 T cells overlapped on PCs 1 and 2. Why is that expected?
- [x] Seven groups need up to six directions to separate; the first two components capture the largest differences (lymphoid against myeloid, B cells), and the CD4 against CD8 difference appears on PC3.
- [ ] PCA cannot separate T cells.
- [ ] CD4 and CD8 T cells are identical.
- [ ] Only UMAP can separate subtypes.
- [ ] The simulation contained no CD8 markers.
--- explanation
This is why a PC1–PC2 plot is not the map of the data, and why more components go into the neighbour graph.
:::

::: q mcq d2 id=scdr-15 sec=6 kind=detail
Where does scanpy store the symmetric neighbour graph weights used by both UMAP and Leiden?
- [ ] `adata.obsm["X_umap"]`
- [x] `adata.obsp["connectivities"]`
- [ ] `adata.varm["PCs"]`
- [ ] `adata.uns["neighbors"]["distances"]`
- [ ] `adata.layers["graph"]`
--- explanation
`adata.obsp["distances"]` holds the raw neighbour distances; `adata.obsp["connectivities"]` holds the UMAP-style weights between 0 and 1.
:::

::: q mcq d3 id=scdr-16 sec=6
A colleague says: "The Leiden clusters match the UMAP islands perfectly, so the clustering is confirmed." What is the flaw?
- [ ] Leiden clusters are never shown on UMAP.
- [x] Both are built from the same neighbour graph, so their agreement is not independent evidence; check with marker genes or the PCs directly.
- [ ] UMAP is computed from raw counts.
- [ ] Leiden uses a different number of PCs by definition.
- [ ] Agreement proves the clusters are doublets.
--- explanation
Shared input means shared errors. If doublets bridge two types in the graph, both the map and the clusters will show the bridge.
:::

::: q numeric d2 id=scdr-17 sec=7 answer=2.69 tol=0.02
A cell has conditional neighbour probabilities $0.4461, 0.4461, 0.0995, 0.0082$. Compute the perplexity $2^H$, with $H$ the entropy in bits, to two decimal places.
--- explanation
$H = 2(0.4461 \times 1.1646) + 0.0995 \times 3.329 + 0.0082 \times 6.93 \approx 1.427$, so $2^{1.427} \approx$ **2.69**.
:::

::: q mcq d2 id=scdr-18 sec=7
Why does t-SNE use a Student $t$ kernel in the map but a Gaussian in the high-dimensional space?
- [ ] The Student $t$ kernel is faster to compute.
- [x] The heavy tail solves the crowding problem: moderately dissimilar cells can be placed far apart in two dimensions while keeping modest similarity.
- [ ] Gaussians cannot be used in two dimensions.
- [ ] It makes the map preserve global distances exactly.
- [ ] It removes the need for perplexity.
--- explanation
At distance 3, $1/(1 + x^2) = 0.1$ while $e^{-x^2/2} \approx 0.011$, about nine times smaller. That room is what creates t-SNE's well-separated islands.
:::

::: q mcq d2 id=scdr-19 sec=7 kind=detail
What are scanpy's default values for t-SNE's perplexity and early exaggeration?
- [ ] 5 and 4
- [ ] 15 and 1
- [x] 30 and 12
- [ ] 50 and 30
- [ ] 100 and 12
--- explanation
`sc.tl.tsne` defaults to `perplexity=30`, `early_exaggeration=12` and `learning_rate=1000`, using scikit-learn's implementation.
:::

::: q numeric d2 id=scdr-20 sec=8 answer=0.72 tol=0.001
In UMAP, cell $i$ gives cell $j$ weight 0.6 and cell $j$ gives cell $i$ weight 0.3. What is the symmetric weight after the fuzzy union?
--- explanation
$0.6 + 0.3 - 0.6 \times 0.3 =$ **0.72**.
:::

::: q mcq d2 id=scdr-21 sec=8 kind=detail
How is UMAP's $\sigma_i$ chosen for each cell?
- [ ] So that the weights sum to 1
- [ ] So that the perplexity is 30
- [x] So that the weights to its $k$ nearest neighbours, $\exp(-(d - \rho_i)/\sigma_i)$, sum to $\log_2 k$
- [ ] As the distance to the furthest neighbour
- [ ] As the standard deviation of all distances
--- explanation
$\rho_i$, the nearest-neighbour distance, guarantees a weight of 1 to the closest cell; $\sigma_i$ adapts to local density, playing the role of t-SNE's perplexity.
:::

::: q mcq d2 id=scdr-22 sec=8 kind=detail
You compare a UMAP made with scanpy defaults to one made with umap-learn defaults on the same graph, and the scanpy one looks puffier. What default differs?
- [ ] `n_neighbors`: 15 against 30
- [x] `min_dist`: 0.5 in scanpy against 0.1 in umap-learn
- [ ] `spread`: 2 against 1
- [ ] The metric: cosine against Euclidean
- [ ] scanpy uses t-SNE internally
--- explanation
Larger `min_dist` lets neighbours sit further apart. With `min_dist=0.5`, the fitted kernel has $a \approx 0.583$ and $b \approx 1.334$.
:::

::: q mcq d3 id=scdr-23 sec=9
In the simulation, about what fraction of each cell's 15 nearest neighbours in 30-PC space were still among its 15 nearest in the UMAP?
- [ ] 0.95
- [ ] 0.60
- [x] 0.11
- [ ] 0.01
- [ ] Exactly 0.5
--- explanation
UMAP kept 0.112, t-SNE 0.235 and the first two PCs 0.053, close to the book's 0.11, 0.25 and 0.03. Maps keep broad group membership, not exact neighbours.
:::

::: q mcq d2 id=scdr-24 sec=9
On a UMAP, island A lies between islands B and C. What can you conclude?
- [ ] A is a transitional state between B and C.
- [ ] A has expression halfway between B and C.
- [x] Very little by itself: distances between islands are not preserved; compare expression or PC positions to test it.
- [ ] B and C are doublets of A.
- [ ] A is the largest population.
--- explanation
Global arrangement depends on initialisation and repulsion. In the simulation the rank correlation of centre distances between PC space and UMAP was only 0.61.
:::

::: q mcq d2 id=scdr-25 sec=10
Which method is designed for analysis of continuous trajectories rather than just pictures?
- [ ] t-SNE
- [ ] UMAP with `min_dist=0.99`
- [x] Diffusion maps (`sc.tl.diffmap`)
- [ ] A force-directed layout of a random graph
- [ ] A PC1–PC2 scatter plot
--- explanation
Diffusion maps use the eigenvectors of a random walk on the neighbour graph and underlie diffusion pseudotime. Force-directed layouts and UMAP are mainly for display.
:::

::: q mcq d3 id=scdr-26 sec=11
Which line in a notebook is a mistake?
- [ ] `sc.pp.pca(adata, n_comps=50, mask_var="highly_variable", svd_solver="arpack")`
- [ ] `sc.pp.neighbors(adata, n_neighbors=15, n_pcs=30)`
- [x] `sc.tl.leiden(adata, adjacency=kneighbors_graph(adata.obsm["X_umap"], 15))`, clustering on a graph built from UMAP coordinates
- [ ] `sc.pl.umap(adata, color=["total_counts", "MS4A1"])`
- [ ] `adata.uns["dimred_choices"] = {"n_pcs": 30}`
--- explanation
Clustering on UMAP coordinates inherits the map's distortions. Cluster on the graph from the PCs; colour the map by the result.
:::

::: q written d2 id=scdr-27 sec=2 marks=5
Derive the first principal component as the solution of a constrained optimisation problem, and show that the variance it explains is its eigenvalue. Then compute the proportion of variance explained by PC1 for a covariance matrix $\begin{pmatrix} 5 & 2 \\ 2 & 2 \end{pmatrix}$.
--- markscheme
- B1 States the problem: maximise $w^{\mathsf{T}}Cw$ subject to $w^{\mathsf{T}}w = 1$, with $w^{\mathsf{T}}Cw$ the variance of the scores of centred data.
- M1 Forms the Lagrangian and differentiates to obtain $Cw = \lambda w$.
- A1 Shows $w^{\mathsf{T}}Cw = \lambda$, so PC1 is the eigenvector with the largest eigenvalue.
- M1 Finds the eigenvalues from $(5 - \lambda)(2 - \lambda) - 4 = 0$, giving $\lambda = 6$ and $1$.
- A1 Proportion $6/7 \approx 0.857$.
--- model
For centred data $\tilde{X}$ and a unit vector $w$, the scores $\tilde{X}w$ have variance $w^{\mathsf{T}}Cw$ with $C = \tilde{X}^{\mathsf{T}}\tilde{X}/(n - 1)$. We maximise $w^{\mathsf{T}}Cw$ subject to $w^{\mathsf{T}}w = 1$. With $L = w^{\mathsf{T}}Cw - \lambda(w^{\mathsf{T}}w - 1)$, setting $\nabla_w L = 2Cw - 2\lambda w = 0$ gives $Cw = \lambda w$, so $w$ is an eigenvector. Then $w^{\mathsf{T}}Cw = \lambda w^{\mathsf{T}}w = \lambda$: the variance along it is its eigenvalue, and the maximum is attained by the eigenvector with the largest eigenvalue. For the given matrix, $\lambda^2 - 7\lambda + 6 = 0$, so $\lambda = 6$ or $1$. PC1 explains $6/(6 + 1) = 6/7 \approx 85.7\%$ of the variance.
--- explanation
The trace is 7, which equals the sum of the eigenvalues: a quick check worth writing down.
:::

::: q written d3 id=scdr-28 sec=9 marks=5
A report shows a UMAP with two well-separated islands and claims: (i) the islands are two distinct cell types; (ii) the larger island is the more abundant type; (iii) the islands are far apart, so the types are very different. Evaluate each claim and describe three checks you would carry out.
--- markscheme
- B1 (i) Separation may be real but can also be created by repulsion, depth or batch; needs support.
- B1 (ii) Island area is not proportional to cell numbers; t-SNE and UMAP distort densities; count cells instead.
- B1 (iii) Distances between islands are not preserved; the gap does not measure difference.
- M1 Proposes checks in the high-dimensional data, for example clustering on the PC graph, marker gene expression, or distances between cluster centres in PC space.
- A1 Proposes checks for artefacts, for example colouring by total counts, mitochondrial fraction, doublet score and sample, or rerunning with different `n_neighbors`, `min_dist` and seeds.
--- model
(i) Two islands suggest two groups, but a gap in a UMAP can be produced by the method's repulsion, and groups can be driven by depth, quality or batch rather than type. The claim needs support from the data. (ii) Island size reflects the layout, not abundance: neighbour embeddings expand dense regions and compress sparse ones. Count the cells in each cluster instead. (iii) Distances between islands are not preserved, so the gap says little about how different the types are. Checks: cluster on the neighbour graph built from the PCs and confirm two clusters; show differential marker genes that make biological sense; compare the cluster centres in PC space; colour the map by total counts, mitochondrial fraction, doublet score and sample to rule out artefacts; and rerun UMAP with other `n_neighbors`, `min_dist` and seeds to see whether the separation survives.
--- explanation
Every claim made from a picture should be tested in the representation that was actually analysed.
:::

::: q written d2 id=scdr-29 sec=8 marks=4
Cell $i$ has three nearest neighbours at distances 2, 2.5 and 3.5 ($k = 3$). (a) State $\rho_i$ and the weight of the nearest neighbour. (b) Write the equation that determines $\sigma_i$. (c) Explain in one sentence why UMAP subtracts $\rho_i$.
--- markscheme
- B1 $\rho_i = 2$; nearest neighbour weight 1.
- M1 Equation $1 + e^{-0.5/\sigma_i} + e^{-1.5/\sigma_i} = \log_2 3 \approx 1.585$.
- A1 Correct target $\log_2 3$ used (not 3 or 1).
- B1 Subtracting $\rho_i$ guarantees every cell, however isolated, is fully connected to its nearest neighbour (local connectivity), so sparse regions are not cut off.
--- model
(a) $\rho_i = 2$, so the nearest neighbour has weight $\exp(0) = 1$. (b) $\sigma_i$ solves $1 + \exp(-0.5/\sigma_i) + \exp(-1.5/\sigma_i) = \log_2 3 \approx 1.585$ (numerically $\sigma_i \approx 0.67$). (c) Measuring distances from the nearest neighbour means every cell is connected to at least one other with full weight, so cells in sparse regions are not left disconnected from the graph.
--- explanation
The same adaptive idea as t-SNE's perplexity: each cell gets its own length scale.
:::

::: q mcq d2 id=scdr-30 sec=12
An assessment question asks you to justify running UMAP after PCA rather than on all genes. Which answer earns full marks?
- [ ] "UMAP cannot read more than 50 columns."
- [x] "PCA keeps the structured variation in a few components and discards most independent noise, so the neighbour graph that UMAP uses is more reliable and much faster to compute; I checked the number of components with a scree plot and robustness of clusters."
- [ ] "Because the tutorial does it."
- [ ] "PCA makes the UMAP axes interpretable."
- [ ] "UMAP on all genes would be the same."
--- explanation
The strong answer names the mechanism (denoising and computation), connects it to the neighbour graph, and states a check.
:::
