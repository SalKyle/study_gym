---
id: ds.genomics-data-science.single-cell-normalisation
title: Single-cell normalisation
version: 1
updated: 2026-12-27
minutes: 115
---
# Objectives
- Explain why raw single-cell counts cannot be compared between cells, and name the technical and biological sources of differences in total counts.
- Describe count data statistically: sampling noise, the Poisson and negative binomial mean-variance relationships, overdispersion, and why a variance-stabilising transformation is needed.
- Compute size factors and library-size normalised values by hand, and apply the shifted logarithm $\log(y/s + y_0)$, explaining the role of the target sum $L$ and the pseudo-count $y_0$.
- Explain composition bias and how pooling-based size factors (scran) and median-of-ratios estimators protect against it.
- Compute analytic Pearson residuals by hand and explain what the overdispersion parameter $\theta$ and the clipping value do.
- Choose a normalisation for a given downstream task (dimensionality reduction, clustering, feature selection, differential expression, deep generative models) and justify the choice.
- Normalise a dataset reproducibly in scanpy, keep the raw counts, and check that the result has removed depth effects.

# Prerequisites
- Single-cell quality control: what a filtered AnnData object looks like after removing empty droplets, damaged cells and doublets.
- Logarithms and their laws, and the idea of a variance.
- Basic probability: the Poisson distribution, and what it means for a variance to depend on a mean.
- Python with NumPy and scanpy (`adata.X`, `adata.obs`, `adata.var`, `adata.layers`).

# Why normalisation is needed
After quality control you hold a matrix of counts: for each cell, how many unique molecular identifiers (UMIs) were detected for each gene. It is tempting to read a count of 12 for `CD3E` in one cell and 30 in another as "the second cell expresses two and a half times as much". That reading is almost always wrong, because the two cells were not measured with the same effort.

Each droplet captures only a fraction of the mRNA molecules in its cell, typically well under half of them, and that fraction varies from droplet to droplet. Reverse transcription works better in some droplets than others. The library is then sequenced, and each barcode receives a different share of the reads. The result is that one cell may yield 2,000 UMIs and its identical twin 6,000. Every gene in the second cell will look roughly three times as highly expressed, for purely technical reasons.

Normalisation is the step that removes this unwanted dependence on how deeply each cell was sampled, so that the remaining differences between cells reflect biology. It also has a second job that is easy to miss: it makes the data suitable for the statistical tools that come next. Principal component analysis (PCA), nearest-neighbour graphs and clustering all assume, informally, that a difference of one unit means the same thing everywhere in the data. Raw counts break that assumption badly, because a highly expressed gene has a much larger variance than a lowly expressed one. A good transformation makes variances more comparable across the range of expression. This is called **variance stabilisation**.

So normalisation answers two questions:

1. **Scaling:** how do I make counts comparable between cells sampled at different depths?
2. **Transformation:** how do I make the numbers behave well for PCA, distances and clustering?

Most methods answer both at once. The shifted logarithm answers the first with a size factor and the second with a log. Pearson residuals answer both with a single statistical model.

The *Single-cell Best Practices* book is frank that there is no single best method. Different downstream tasks are served by different choices, and a benchmark by Ahlmann-Eltze and Huber (2023) found that the simplest method, the shifted logarithm followed by PCA, performed as well as or better than more sophisticated alternatives on their benchmarks. Your job is therefore not to memorise one recipe but to understand what each method assumes, so that you can pick and defend one.

Pause and predict: two cells of the same type have total counts 2,000 and 6,000. Without normalisation, what will a PCA of the raw counts mostly separate?

# Where unwanted variation comes from
It helps to list the sources of variation in total counts, because some are technical and some are biological, and normalisation treats them alike.

**Capture efficiency.** Only a fraction of a cell's mRNA is captured on the bead and reverse transcribed. This fraction differs between droplets. It is technical.

**Sequencing depth per cell.** Reads are shared out among barcodes unevenly. A barcode that receives more reads reveals more of its captured molecules. UMIs make this less severe, because duplicated reads from PCR copies of the same molecule collapse to one UMI, but a shallowly sequenced library still misses molecules. This is technical.

**Amplification bias.** Before UMIs, PCR duplicates inflated counts unevenly; a molecule amplified well appeared many times. UMIs correct for this by counting distinct molecules rather than reads. This is why droplet data are counted in UMIs, and why the statistical models below treat counts as samples of molecules.

**Cell size and RNA content.** Large cells and cycling cells contain more mRNA than small or resting cells. A monocyte usually yields more UMIs than a small lymphocyte. This is **biological**, and it is real information.

**Composition.** If one cell expresses a handful of genes at enormous levels (for example immunoglobulin genes in a plasma cell), those genes take a large share of the cell's counts. Every other gene then receives a smaller share. This is biological in origin but distorts any normalisation based on totals, as a later section shows.

Global scaling by total counts removes the first two, which is the goal, but it also removes the fourth, because it cannot tell them apart. After library-size normalisation, a large cell and a small cell of the same type look alike in scale. Usually this is what you want: you are studying which genes a cell uses, not how much RNA it holds. But be aware of it. If total RNA content is part of the biology you study, record total counts as a covariate (it is already in `adata.obs["total_counts"]` from QC) rather than expecting the normalised matrix to keep it.

A useful mental picture: think of each cell as a bag of molecules, and the experiment as drawing a random handful from the bag. Normalisation tries to infer the proportions in the bag from handfuls of different sizes.

# Counts, sampling and the mean-variance relationship
To normalise well you need a model of where counts come from. The simplest is this. Suppose a gene makes up a fraction $p_g$ of the mRNA in cell $c$, and the experiment captures $n_c$ molecules from that cell. If each captured molecule is a random draw, the count of gene $g$ is approximately binomial with $n_c$ trials and probability $p_g$. Because $p_g$ is tiny for almost every gene and $n_c$ is in the thousands, the binomial is very well approximated by a **Poisson** distribution with mean $\mu_{cg} = n_c p_g$:

$$Y_{cg} \sim \text{Poisson}(\mu_{cg}), \qquad \mathbb{E}[Y_{cg}] = \mu_{cg}, \qquad \operatorname{Var}(Y_{cg}) = \mu_{cg}.$$

Three consequences follow, and each one matters for normalisation.

**First, many zeros are sampling zeros.** A gene with expected count 0.5 in a cell is observed as zero with probability $e^{-0.5} \approx 0.607$. The gene is expressed; you simply did not catch a molecule. Data in which 90 to 97% of entries are zero are typical, and most of those zeros are explained by Poisson sampling of lowly expressed genes, not by genes being switched off. (Svensson, 2020, showed that droplet UMI data do not need special "zero-inflated" models for this reason.)

::: viz distribution dist=poisson lambda=0.5 a=0 b=0 | The count of one gene in one cell, under Poisson sampling with mean λ = 0.5. The shaded bar is the chance of observing zero: about 0.607. Raise λ to 5, as if the same cell had been sampled ten times more deeply, and watch the chance of a zero fall to about 0.0067. Zeros in single-cell data are mostly a matter of sampling depth.
:::

**Second, the variance depends on the mean.** Under the Poisson model the variance equals the mean. A gene with mean 100 has standard deviation 10; a gene with mean 1 has standard deviation 1. On the raw scale, highly expressed genes dominate any calculation based on variance, such as PCA, simply because their numbers move more.

**Third, real data are overdispersed.** Genuine biological variation between cells of the "same" type (cell cycle stage, bursts of transcription, subtle states) adds variance on top of sampling. The standard model is the **negative binomial**, also called the gamma-Poisson: the Poisson mean itself varies from cell to cell according to a gamma distribution. Its mean-variance relationship is

$$\operatorname{Var}(Y) = \mu + \alpha \mu^2 = \mu + \frac{\mu^2}{\theta},$$

where $\alpha \ge 0$ is the **overdispersion** and $\theta = 1/\alpha$ is the "inverse overdispersion" or size parameter. When $\alpha = 0$ the model is Poisson. For small means the $\mu$ term dominates and the data look Poisson; for large means the $\alpha\mu^2$ term dominates.

::: viz plot x=0:20 y=0:60 | Variance against mean for count data. The straight line is Poisson (variance = mean). The curve is negative binomial with overdispersion a. Slide a from 0 to 0.1 and notice that at a mean of 20 the variance doubles from 20 to 60; at a mean of 1 it hardly changes. Overdispersion matters most for highly expressed genes.
poisson = x
nb = x + a*x^2
param a = 0.05 [0, 0.3]
:::

**Why the log helps, and why it is not perfect.** A transformation $g$ applied to a random variable $Y$ with mean $\mu$ changes its variance approximately by the square of the slope at $\mu$ (the **delta method**):

$$\operatorname{Var}\big(g(Y)\big) \approx g'(\mu)^2 \operatorname{Var}(Y).$$

To make the variance constant we want $g'(\mu)^2 \operatorname{Var}(Y) = $ constant, so $g'(\mu) \propto 1/\sqrt{\operatorname{Var}(Y)}$. For Poisson data, $g'(\mu) \propto \mu^{-1/2}$, which integrates to $g(\mu) = 2\sqrt{\mu}$: the square root is the variance-stabilising transformation for Poisson counts. For negative binomial data with large means, $\operatorname{Var}(Y) \approx \alpha\mu^2$, so $g'(\mu) \propto 1/\mu$, which integrates to $\log \mu$. The logarithm is therefore the right shape for highly expressed, overdispersed genes. For genes near zero it is not, because the log of zero is undefined and the log is very steep near zero. The pseudo-count in the shifted logarithm is what deals with this, and the stretch problem derives the exact variance-stabilising transformation for the negative binomial.

We checked this behaviour on simulated data with the shape of the public PBMC 3k dataset (2,700 cells and 32,738 genes, negative binomial counts with $\theta = 100$, four cell types). After normalising and taking `log1p`, the median variance of genes with mean count between 2 and 10 was about 0.28, against about 5.5 on the raw count scale: the log compresses the high end strongly, though it does not make every gene's variance equal.

Pause and predict: on the raw count scale, which genes will dominate the first principal component, and why is that a problem for finding cell types?

# Size factors and library-size scaling
The scaling half of normalisation is done with **size factors**. A size factor $s_c$ is a number for each cell that says how deeply it was sampled, relative to a typical cell. Dividing every count in the cell by $s_c$ puts all cells on a common scale.

The simplest estimate is the cell's total count divided by a target:

$$s_c = \frac{\sum_g y_{cg}}{L}.$$

Then the normalised value of gene $g$ in cell $c$ is $y_{cg}/s_c = L \cdot y_{cg} / \sum_{g'} y_{cg'}$, which is the gene's share of the cell's counts, scaled to a total of $L$. After this step every cell has the same total, $L$.

**Choosing $L$.** Three conventions are common:

- **Counts per million (CPM)**: $L = 10^6$, borrowed from bulk RNA-seq.
- **Counts per 10,000**: $L = 10^4$, the long-standing default in the Seurat and older scanpy tutorials.
- **The median total count** of the dataset, which is what `sc.pp.normalize_total` does when `target_sum=None` (its default). With this choice the typical cell has a size factor near 1, so its counts are barely changed.

On the raw scale, $L$ is just a unit: multiplying every value by 100 changes nothing about the relationships between cells. But once you take a logarithm with a pseudo-count, $L$ is no longer harmless, as the next section shows. That is why the *Single-cell Best Practices* book recommends the median, and why Ahlmann-Eltze and Huber argue that CPM is a poor choice for single-cell data.

**An example.** Four cells have totals 1,500, 3,000, 4,500 and 6,000. The median is 3,750, so their size factors are $0.4, 0.8, 1.2$ and $1.6$. A gene with counts $2, 4, 6, 8$ in these cells has normalised values $5, 5, 5, 5$: its expression is identical once depth is taken into account. The raw counts made it look four times higher in the last cell.

**What library-size scaling assumes.** Dividing by totals assumes that any difference in totals is a difference in sampling, so that the *proportions* of genes are the thing to compare. This is reasonable when cells differ in a minority of genes, and it fails when a few genes take a large and variable share of the counts. The fix for that, composition-robust size factors, comes after the log.

**Excluding very highly expressed genes.** `sc.pp.normalize_total` has an option `exclude_highly_expressed=True`. With it, any gene that makes up more than `max_fraction` (default 0.05, that is 5%) of the counts in at least one cell is left out when computing that cell's total. The normalised values of those genes are still produced; they just do not influence the size factors. This is a cheap partial protection against composition bias from a few dominant transcripts.

# The shifted logarithm
The most widely used normalisation in single-cell analysis is the **shifted logarithm**:

$$f(y) = \log\left(\frac{y}{s} + y_0\right),$$

with $s$ the size factor and $y_0$ the **pseudo-count**. With $y_0 = 1$ this is $\log(1 + y/s)$, which is exactly what `sc.pp.normalize_total` followed by `sc.pp.log1p` computes. The `1p` in `log1p` means "one plus": $\operatorname{log1p}(x) = \log(1 + x)$, computed in a way that is accurate for small $x$. Scanpy uses the natural logarithm by default (`base=None`).

```python
import scanpy as sc

adata.layers["counts"] = adata.X.copy()                 # keep the raw counts
scaled = sc.pp.normalize_total(adata, target_sum=None, inplace=False)
adata.layers["log1p_norm"] = sc.pp.log1p(scaled["X"], copy=True)
```

This is the form used in the *Single-cell Best Practices* chapter on normalisation: the raw counts stay in `adata.X` and in a `counts` layer, and the normalised values go to their own layer. The more common tutorial form normalises `adata.X` in place:

```python
sc.pp.normalize_total(adata)      # target_sum=None: scale every cell to the median total
sc.pp.log1p(adata)
```

**Why a pseudo-count at all?** The logarithm of zero is $-\infty$, and most entries are zero. Adding $y_0$ maps zero to $\log y_0$, which with $y_0 = 1$ is exactly 0. So zeros stay zeros, the matrix stays sparse, and computation is fast.

**Why the size of $y_0$ matters.** The pseudo-count sets how much the transformation spreads out small counts. Near zero, $\log(y + y_0)$ has slope $1/y_0$: a small pseudo-count makes the curve extremely steep there, so the difference between 0 and 1 count becomes huge compared with differences among larger counts. With $y_0 = 0.01$ and $s = 1$, the gap between 0 and 1 count is $\log(1.01) - \log(0.01) \approx 4.6$ units, while the gap between 1 and 50 counts is only $\log(50.01) - \log(1.01) \approx 3.9$ units. A gene that flickers between 0 and 1 by pure sampling would then look like the most variable gene in the dataset.

::: viz plot x=0:50 y=-5:6 | The shifted logarithm ln(y/s + y0) against the raw count y. The second curve is ln(y + 1) for reference. Drag y0 down to 0.01 and see the value at y = 0 fall to about −4.6: the jump from 0 to 1 count is now bigger than the whole climb from 1 to 50. Then set y0 back to 1 and drag s to 4, as for a deeply sequenced cell, and notice how the same raw count maps lower.
f = ln(x/s + y0)
ref = ln(x + 1)
param s = 1 [0.2, 4]
param y0 = 1 [0.01, 2]
:::

**How $L$ and $y_0$ interact.** Write $f(y) = \log(y/s + y_0) = \log\big((y + s y_0)/s\big) = \log(y + s y_0) - \log s$. The $-\log s$ term is a constant shift for the cell, so in raw count units the effective pseudo-count is $s \cdot y_0$. With $y_0 = 1$ and $s = (\text{total})/L$, choosing $L = 10^6$ for a cell with 5,000 counts gives $s = 0.005$: the effective pseudo-count is 0.005 counts, far too small, and the 0-versus-1 problem appears. Choosing $L = 10^4$ gives $s = 0.5$. Choosing the median gives $s \approx 1$ for a typical cell.

Ahlmann-Eltze and Huber (2023) connect the pseudo-count to the overdispersion: the shifted logarithm approximates the exact variance-stabilising transformation for gamma-Poisson data best when

$$y_0 = \frac{1}{4\alpha}.$$

So a pseudo-count of 0.005 implicitly assumes $\alpha = 1/(4 \times 0.005) = 50$, which they note is about two orders of magnitude larger than overdispersions seen in real single-cell data, while $L = 10^4$ (effective $y_0 = 0.5$) corresponds to $\alpha = 0.5$, a much more realistic value. Their practical advice is to think about the pseudo-count in terms of overdispersion rather than to pick $L$ by habit.

**What the log does to depth.** Dividing by size factors equalises totals, but the log does not remove every trace of depth. A deeply sampled cell has fewer zeros than a shallow one, and zeros are left at exactly 0 by `log1p` while non-zero values are shifted. So the *pattern of zeros* still carries depth information. In our PBMC-shaped simulation, the first three principal components of the shifted-log data were essentially uncorrelated with log total counts (absolute correlations of 0.04 or less), but the fourth still had a correlation of 0.76. Before normalisation, one of the top three components had a correlation of 0.83. This is a known limitation and one motivation for the residual-based methods below. In practice, check for it (the section on checking shows how) rather than assume it away.

**Why it remains the default.** The shifted logarithm is fast, keeps the data sparse, needs no model fitting, gives values that are easy to interpret (roughly, differences are log fold changes), and, in the Ahlmann-Eltze and Huber benchmark, followed by PCA it recovered the structure of the data as well as or better than the alternatives. The *Single-cell Best Practices* book recommends it as a good default for dimensionality reduction and for differential expression on normalised values.

# Composition bias and pooled size factors
Library-size normalisation has one important failure mode. It assumes that the total count reflects sampling depth. Suppose instead that one cell strongly expresses a few genes. Those genes take a large share of the fixed number of molecules captured, so every other gene receives a smaller share.

**A concrete case.** Two cells each yield 10,000 UMIs. They are identical except that in cell B one gene, X, has been switched on so strongly that it takes half of all molecules. In cell A, a housekeeping gene G receives 20 counts. In cell B, only 5,000 molecules are left for all the other genes, so G receives about 10. Dividing by totals (10,000 each) gives size factors of 1 for both cells, and G appears to be expressed at half the level in cell B. It is not: the true expression of G is the same. Every gene except X now looks down-regulated in B. This is **composition bias**.

The fix is to estimate size factors from genes that are **not** differentially expressed, rather than from the total. If most genes are not differentially expressed between two cells, the ratio of their counts reflects only the difference in sampling. The **median of ratios** estimator, used by DESeq2 for bulk RNA-seq, takes the ratio of each gene's count in cell B to a reference and uses the median of those ratios as the size factor. In the example, the non-DE genes have ratio $10/20 = 0.5$ and gene X has a huge ratio, but the median is 0.5. So cell B's size factor relative to A is 0.5, and after dividing, G is equal in both cells, while X is correctly shown as strongly up.

**Why bulk methods fail on single cells.** The median of ratios needs non-zero counts: a ratio with a zero is 0 or undefined, and in single-cell data most counts are zero, so the median of ratios is often zero. Lun, Bach and Marioni (2016) solved this with **pooling and deconvolution**, implemented in the R package scran as `computeSumFactors`:

::: viz steps | How scran estimates size factors by pooling and deconvolution. Step through and notice that the median-of-ratios idea is applied to pools, where zeros are rare, and then solved back to single cells.
**1. Cluster roughly.** Run a quick preliminary clustering (for example normalise, log, PCA and Leiden), so that pools are built from cells of similar type. Pooling very different cells would itself create composition differences.
--- step
**2. Form pools.** Within each cluster, order cells (by total counts) and arrange them in a ring. Take many overlapping windows of consecutive cells, for example 20 to 100 cells at a time. Each window is a pool.
--- step
**3. Sum each pool.** Add up the counts of the cells in each pool. A pooled profile has far fewer zeros than any single cell, so ratios are well defined.
--- step
**4. Median of ratios per pool.** Compare each pool's summed profile with a reference (an average pseudo-cell) gene by gene, and take the median ratio. This gives a robust size factor for the pool.
--- step
**5. Deconvolve.** A pool's size factor is approximately the sum of its cells' size factors. With many overlapping pools this gives a large system of linear equations, one per pool, with one unknown per cell. Solve it by least squares to get a size factor for every cell.
--- step
**6. Rescale across clusters.** Put the clusters on a common scale by comparing their pooled profiles, then normalise the size factors so that their mean is 1. Use them in place of total-count size factors in the shifted logarithm.
:::

The *Single-cell Best Practices* book runs scran from Python by first computing a quick clustering in scanpy (normalise, log, PCA with 15 components, a neighbour graph and Leiden clustering), then calling `computeSumFactors` in R through rpy2 with the clusters and `min.mean = 0.1`, and finally dividing the raw counts by the size factors and applying `log1p`. scran needs the **raw counts** as input, not normalised or log-transformed data. The book notes that scran has been extensively tested for batch-correction tasks.

**How much does it matter?** For datasets of fairly similar cell types, scran size factors and library-size factors are highly correlated, and the downstream results barely change. Composition bias matters most when populations differ greatly in RNA content or when a few transcripts dominate some cells: plasma cells with immunoglobulin, erythroid cells with haemoglobin, or secretory cells. If you suspect it, compute both and plot one set of size factors against the other: points far from the diagonal are the cells whose normalisation changed.

# Pearson residuals and model-based normalisation
The shifted logarithm normalises with a size factor and then transforms. A different approach fits a statistical model of the counts and reports how far each observed count is from what the model expects. This is the idea behind **sctransform** (Hafemeister and Satija, 2019) and **analytic Pearson residuals** (Lause, Berens and Kobak, 2021).

**The null model.** Assume that, if a gene had no biological variation at all, its count in cell $c$ would follow a negative binomial with mean proportional to the cell's depth:

$$\mu_{cg} = \frac{n_c \, n_g}{n},$$

where $n_c$ is the total count of cell $c$, $n_g$ the total count of gene $g$ across all cells, and $n$ the grand total. This is the familiar "row total times column total over grand total" from a contingency table: it says gene $g$ has the same share of every cell's counts.

**The residual.** The Pearson residual of each entry is the observed count minus the expected count, divided by the standard deviation the model predicts:

$$r_{cg} = \frac{y_{cg} - \mu_{cg}}{\sqrt{\mu_{cg} + \mu_{cg}^2/\theta}}.$$

A residual near 0 means the gene behaves as the null predicts in that cell. A large positive residual means more counts than expected, a negative residual fewer. A gene whose residuals have large variance across cells departs from the null, which is exactly what a biologically variable gene does.

**Two settings.** The overdispersion parameter $\theta$ is fixed for all genes; Lause and colleagues argue that $\theta = 100$ (very mild overdispersion) fits the technical noise of UMI data well, and that fitting it per gene, as sctransform originally did, tends to absorb real biological variation into the "noise". Scanpy's `sc.experimental.pp.normalize_pearson_residuals` uses `theta=100` by default. Residuals are then **clipped** to $[-\sqrt{N}, \sqrt{N}]$, where $N$ is the number of cells (with 2,700 cells, $\sqrt{2700} \approx 51.96$), so that a single huge count cannot dominate.

```python
import scanpy as sc

analytic_pearson = sc.experimental.pp.normalize_pearson_residuals(adata, inplace=False)
adata.layers["analytic_pearson_residuals"] = analytic_pearson["X"]   # dense: one value per cell and gene
```

The function expects **raw counts**. Because almost every entry, including the zeros, becomes non-zero after subtracting $\mu_{cg}$, the result is a dense matrix. On large datasets this is expensive in memory, which is why residuals are usually computed only for a selected set of genes (the feature selection lesson returns to this).

**What residuals do well.** By construction, the expected count already contains the depth $n_c$, so depth is modelled rather than divided out. In our PBMC-shaped simulation, none of the first five principal components of the residuals had a correlation above 0.03 with log total counts, whereas the shifted logarithm left one component at 0.76. Residuals also put lowly and highly expressed genes on a comparable scale, so rare populations defined by a few modestly expressed genes are easier to see. The *Single-cell Best Practices* book suggests Pearson residuals for selecting biologically variable genes and identifying rare cell types.

**What they do less well.** The values are not log fold changes and are harder to interpret; the matrix is dense; and differential expression tests should not be run on residuals, because the model has already removed part of the signal and the values are no longer counts.

**sctransform** fits a regularised negative binomial regression per gene with log depth as a covariate, smooths the fitted parameters across genes, and returns Pearson residuals from that fit. It is the default in many Seurat workflows (`SCTransform`). Analytic Pearson residuals can be seen as a simplified version with fixed slope and fixed $\theta$, which Lause and colleagues showed gives similar results and has a closed form.

Pause and predict: a gene has expected count 4 in a cell and is observed with 10 counts. With $\theta = 100$, is its Pearson residual nearer 1.5, 3 or 6?

# Choosing a method for the task
No method is best for everything. The *Single-cell Best Practices* book and the review by Heumos et al. (2023) organise the choice around what you will do next.

| Downstream task | Good choice | Why |
|---|---|---|
| PCA, neighbour graph, clustering, UMAP | Shifted logarithm (median target, $y_0 = 1$) | Fast, sparse, recovers structure well in benchmarks |
| Selecting variable genes, finding rare populations | Analytic Pearson residuals | Depth is modelled; genes on a comparable scale |
| Batch correction on normalised values | scran size factors with the shifted log | Extensively tested for this task |
| Differential expression between conditions | Raw counts in a count model, ideally pseudobulk | Count models need counts; normalisation is inside the model |
| scVI and other deep generative models | Raw counts | The model learns depth and noise itself |
| Visualising a marker on a UMAP | Shifted logarithm | Interpretable, comparable scale |

Two principles sit behind the table.

**Keep the raw counts.** Every method above either needs raw counts or is computed from them. Store them in `adata.layers["counts"]` before you change `adata.X`, and many later steps (pseudobulk differential expression, scVI, scran, Pearson residuals) will want them back.

**Normalise once, for a purpose.** It is fine, and common, to hold several normalisations in different layers, each for a different downstream use. It is not fine to apply one normalisation on top of another (for example to compute Pearson residuals from log-normalised data), because each method's assumptions are about raw counts.

A third principle is to **validate on your task**. The benchmark results are averages over datasets. For your data, check whether clusters, marker genes and the depth diagnostics look sensible under the method you chose, and if a conclusion depends on the choice of normalisation, say so.

# Normalisation in scanpy, step by step
Here is a complete, reproducible normalisation pass. It starts from a QC-filtered AnnData with raw counts in `adata.X`. The public PBMC 3k dataset loads with `sc.datasets.pbmc3k()`. The checking environment used to write this lesson could not download it, so every code block here was verified on simulated data with the same shape (2,700 cells × 32,738 genes), made by the function below. Use it yourself if you are offline; the numbers you see will be close to those quoted, not identical to real PBMC 3k.

```python
import numpy as np, pandas as pd, scipy.sparse as sp, anndata as ad

def simulate_pbmc_like(n_cells=2700, n_genes=32738, seed=0, theta=100.0):
    """Negative binomial counts with the shape of PBMC 3k: four cell types,
    lognormal sequencing depth, 60 marker genes per type (genes 0 to 239)."""
    rng = np.random.default_rng(seed)
    types = rng.choice(["T", "Mono", "B", "NK"], size=n_cells, p=[0.45, 0.30, 0.15, 0.10])
    base = rng.lognormal(mean=0.0, sigma=2.0, size=n_genes)
    base[:240] = np.quantile(base, rng.uniform(0.70, 0.99, size=240))   # markers are moderately expressed
    profiles = {}
    for i, t in enumerate(["T", "Mono", "B", "NK"]):
        p = base.copy()
        p[i * 60:(i + 1) * 60] *= rng.uniform(8, 30, size=60)
        profiles[t] = p / p.sum()
    depth = rng.lognormal(mean=np.log(2300), sigma=0.45, size=n_cells)
    P = np.vstack([profiles[t] for t in types])
    blocks = []
    for j in range(0, n_genes, 4000):                                   # build in chunks to save memory
        mu = depth[:, None] * P[:, j:j + 4000]
        blocks.append(sp.csr_matrix(rng.negative_binomial(theta, theta / (theta + mu)).astype(np.float32)))
    adata = ad.AnnData(sp.hstack(blocks).tocsr(),
                       obs=pd.DataFrame({"cell_type": types}, index=[f"cell{i}" for i in range(n_cells)]),
                       var=pd.DataFrame(index=[f"gene{j}" for j in range(n_genes)]))
    adata.var["is_marker"] = np.arange(n_genes) < 240
    return adata
```

The normalisation pass itself:

```python
import scanpy as sc

adata = simulate_pbmc_like()             # or: adata = sc.datasets.pbmc3k(), followed by your QC
sc.pp.filter_genes(adata, min_cells=3)

# 1. Keep the raw counts and the depth.
adata.layers["counts"] = adata.X.copy()
adata.obs["total_counts"] = np.asarray(adata.X.sum(axis=1)).ravel()

# 2. Shifted logarithm with the median as target.
scaled = sc.pp.normalize_total(adata, target_sum=None, inplace=False)
adata.layers["log1p_norm"] = sc.pp.log1p(scaled["X"], copy=True)

# 3. Analytic Pearson residuals (dense; fine at this size).
adata.layers["pearson"] = sc.experimental.pp.normalize_pearson_residuals(adata, inplace=False)["X"]

# 4. Choose what adata.X holds for the next steps, and record it.
adata.X = adata.layers["log1p_norm"].copy()
adata.uns["normalisation"] = {"method": "shifted log", "target_sum": "median", "pseudo_count": 1}
print(np.median(adata.obs["total_counts"]), np.asarray(scaled["X"].sum(axis=1)).ravel()[:3])
```

On the simulation, the median total was 2,283.5 counts after filtering genes, and every cell's normalised total was 2,283.5, as it should be: `normalize_total` scales each cell to the median.

Notice the order. Raw counts are saved first. Each normalisation is computed from raw counts and stored in its own layer. `adata.X` is then set deliberately, and the choice is written into `adata.uns`, so the notebook records what was done. Normalising `adata.X` in place without a copy of the counts is the most common irreversible mistake at this stage.

# Checking that normalisation worked
Never assume a normalisation has worked: check it. Three quick checks catch most problems.

**1. Totals.** After `normalize_total`, every cell's total should equal the target. If they do not, the function was applied to the wrong matrix or a later step altered it.

**2. Depth in the principal components.** Run PCA on the normalised data and correlate each of the first components with log total counts. If one of the top components is strongly correlated with depth, depth is still driving structure. Compare with the same check on unnormalised data.

```python
import numpy as np

def depth_correlation(adata, layer, n_pcs=5):
    X = adata.layers[layer]
    X = X.toarray() if hasattr(X, "toarray") else np.asarray(X)
    X = X - X.mean(axis=0)
    U, S, _ = np.linalg.svd(X[:, :3000], full_matrices=False)      # first 3,000 genes keep this quick
    pcs = U[:, :n_pcs] * S[:n_pcs]
    depth = np.log(adata.obs["total_counts"].to_numpy())
    return [round(abs(np.corrcoef(pcs[:, k], depth)[0, 1]), 2) for k in range(n_pcs)]

print("shifted log", depth_correlation(adata, "log1p_norm"))
print("pearson    ", depth_correlation(adata, "pearson"))
```

On the simulation this printed `[0.04, 0.01, 0.02, 0.76, 0.06]` for the shifted logarithm and values of 0.03 or less for the Pearson residuals; `log1p` of the raw counts, without size factors, gave 0.83 on its third component. Real data will differ, but the comparison is the habit to learn.

**3. Biology survives.** Known markers should still separate known populations, and cells of one type sampled at different depths should not split into separate clusters. On the simulation, the silhouette score of the four true cell types on 20 principal components (computed from the first 3,000 genes, which include all the markers) was 0.66 for the shifted logarithm, 0.57 for the Pearson residuals and 0.53 for `log1p` without size factors. Higher means the cell types are better separated. Treat these as illustrations of the method of checking, not as a verdict on the methods: on this toy simulation the gene set was not chosen by feature selection, which is where residuals usually show their advantage.

A fourth check applies when you use scran or suspect composition bias: plot scran size factors against library-size factors. Most points should lie near a straight line; cells far off it belong to populations whose normalisation changed, and you should look at which populations those are.

# How this is assessed, and what good looks like
In university modules and applied single-cell assessments, normalisation is examined through notebooks, short calculations and critique.

**Type 1: compute.** Size factors from totals, normalised counts, `log1p` values, the effective pseudo-count for a given $L$, negative binomial variances, Poisson zero probabilities and Pearson residuals. Method: write the formula, substitute, and state units (counts, log units). Show intermediate values.

**Type 2: explain a choice.** "Which normalisation would you use before clustering, and why?" Method: name the method, state its assumption, connect it to the downstream task, and mention one limitation (for the shifted log, residual depth effects; for residuals, a dense matrix and no use for differential expression).

**Type 3: diagnose.** "PC1 is correlated 0.9 with total counts", or "every gene except a few looks down-regulated in one cluster". Method: identify the cause (no normalisation or a failed one; composition bias) and propose the check and the fix.

**Type 4: critique code.** Look for: no raw counts kept; `log1p` applied twice; normalisation on already-normalised data; CPM with $y_0 = 1$; residuals computed from log data; differential expression run on residuals; the target sum not recorded.

The habit that earns marks is the same as in quality control: say **what the method assumes, why that suits this task, and how you checked**.

# Worked examples
::: example d1 | Library-size scaling and the log by hand
For the gene `CD3E`, cell A has 12 counts out of a total of 2,000, and cell B has 30 counts out of a total of 6,000. Normalise both to a target sum of $L = 10{,}000$ and then apply $\log(1 + x)$ with natural logs. Compare the ratio of raw counts with the ratio after scaling.
--- solution
Size factors: $s_A = 2000/10000 = 0.2$ and $s_B = 6000/10000 = 0.6$.

Scaled values: $12/0.2 = 60$ and $30/0.6 = 50$.

Log values: $\ln 61 \approx 4.111$ and $\ln 51 \approx 3.932$.

The raw ratio B/A is $30/12 = 2.5$, suggesting B expresses more. After scaling, the ratio is $50/60 \approx 0.83$: B actually has a slightly *smaller* share of its counts in `CD3E`. The apparent difference was depth.
:::

::: example d2 | Median-target size factors
Four cells have totals 1,500, 3,000, 4,500 and 6,000. A gene has counts $2, 4, 6, 8$ in them, and a second gene has counts $0, 4, 0, 8$.
(a) Compute the size factors used by `sc.pp.normalize_total(adata, target_sum=None)`.
(b) Compute the shifted-log values $\log(y/s + 1)$ for both genes.
(c) What does the result say about each gene?
--- solution
(a) The target is the median total: $(3000 + 4500)/2 = 3750$. The size factors are $1500/3750 = 0.4$, $0.8$, $1.2$ and $1.6$.

(b) First gene: $y/s = 2/0.4, 4/0.8, 6/1.2, 8/1.6 = 5, 5, 5, 5$, so every value is $\ln 6 \approx 1.792$.

Second gene: $y/s = 0, 5, 0, 5$, giving $0, 1.792, 0, 1.792$.

(c) The first gene is expressed identically in all four cells once depth is accounted for; its raw counts rose only because depth rose. The second gene is detected in two of four cells at the same normalised level. Its zeros may be real absence or sampling zeros; with an expected normalised count of about 5 in the cells that have it, zeros in cells sampled at similar depth would be unlikely by Poisson chance ($e^{-5} \approx 0.007$), so this gene probably does differ between the cells.
:::

::: example d2 | Composition bias and the median of ratios
Two cells each have 10,000 UMIs. Cell B is identical to cell A except that gene X takes half of B's counts. Five genes are shown below (counts in A, counts in B):

| Gene | A | B |
|---|---|---|
| G1 | 20 | 10 |
| G2 | 20 | 10 |
| G3 | 20 | 10 |
| G4 | 20 | 10 |
| X | 20 | 5,000 |

(a) What do library-size factors say about G1 to G4?
(b) Compute a median-of-ratios size factor for B relative to A from these five genes, and redo the comparison.
--- solution
(a) Both totals are 10,000, so both size factors are 1. G1 to G4 appear to be expressed at half the level in B, a false two-fold down-regulation of every gene other than X.

(b) The ratios B/A are $0.5, 0.5, 0.5, 0.5$ and $250$. Their median is $0.5$. With size factor 0.5 for B (relative to 1 for A), G1 to G4 have normalised counts $10/0.5 = 20$ in B, equal to A: no change, which is correct. Gene X has $5000/0.5 = 10000$ against 20, a 500-fold increase, which is the real signal.

The median works because most genes are not differentially expressed, so the typical ratio reflects sampling alone. scran applies the same idea to pools of cells, because single cells have too many zeros for ratios to work.
:::

::: example d3 | Analytic Pearson residuals by hand
Three cells and three genes have counts

$$Y = \begin{pmatrix} 8 & 2 & 0 \\ 4 & 4 & 2 \\ 0 & 2 & 18 \end{pmatrix}$$

(rows are cells, columns are genes). Using $\theta = 100$:
(a) compute the expected counts $\mu_{cg} = n_c n_g / n$;
(b) compute the residuals for cell 1 gene 1, cell 3 gene 1 and cell 3 gene 3;
(c) say what scanpy would report for these three entries, given its default clipping.
--- solution
(a) Cell totals $n_c$: 10, 10, 20. Gene totals $n_g$: 12, 8, 20. Grand total $n = 40$. Then

$$\mu = \begin{pmatrix} 3 & 2 & 5 \\ 3 & 2 & 5 \\ 6 & 4 & 10 \end{pmatrix}.$$

(b) Cell 1, gene 1: $(8 - 3)/\sqrt{3 + 9/100} = 5/\sqrt{3.09} \approx 2.844$.

Cell 3, gene 1: $(0 - 6)/\sqrt{6 + 36/100} = -6/\sqrt{6.36} \approx -2.379$.

Cell 3, gene 3: $(18 - 10)/\sqrt{10 + 100/100} = 8/\sqrt{11} \approx 2.412$.

(c) Scanpy clips residuals to $\pm\sqrt{N}$ with $N$ the number of cells: $\sqrt{3} \approx 1.732$. So it reports $1.732$, $-1.732$ and $1.732$. With only three cells the clip bites hard; with 2,700 cells it would be about 51.96 and would affect only extreme entries. (These values were checked with `sc.experimental.pp.normalize_pearson_residuals` on this matrix; with `clip=np.inf` it returns the unclipped values in (b).)

Interpretation: gene 1 is over-represented in cell 1 and absent from cell 3, where 6 counts were expected; gene 3 is over-represented in cell 3. A gene with large residual variance across cells, like genes 1 and 3 here, is a candidate variable gene.
:::

::: stretch | The exact variance-stabilising transformation for gamma-Poisson counts
Counts follow a negative binomial (gamma-Poisson) distribution with mean $\mu$ and variance $\mu + \alpha\mu^2$, $\alpha > 0$.

(a) Use the delta method to show that a transformation with constant variance must satisfy $g'(\mu) \propto (\mu + \alpha\mu^2)^{-1/2}$, and that $g(\mu) = \frac{1}{\sqrt{\alpha}} \operatorname{arcosh}(2\alpha\mu + 1)$ works.
(b) Show that for large $\mu$, $g(\mu) \approx \frac{1}{\sqrt{\alpha}}\big(\log \mu + \log(4\alpha)\big)$, so the transformation behaves like a scaled logarithm.
(c) For a cell with 5,000 counts and $y_0 = 1$, find the effective pseudo-count in count units when $L = 10^6$ and when $L = 10^4$, and the overdispersion each implies under the rule $y_0 = 1/(4\alpha)$.
--- solution
(a) By the delta method, $\operatorname{Var}(g(Y)) \approx g'(\mu)^2(\mu + \alpha\mu^2)$. Setting this equal to a constant $k^2$ gives $g'(\mu) = k(\mu + \alpha\mu^2)^{-1/2}$.

Differentiate the proposed $g$. With $u = 2\alpha\mu + 1$, $\frac{d}{d\mu}\operatorname{arcosh}(u) = \frac{2\alpha}{\sqrt{u^2 - 1}}$. Now $u^2 - 1 = 4\alpha^2\mu^2 + 4\alpha\mu = 4\alpha(\alpha\mu^2 + \mu)$, so $\sqrt{u^2 - 1} = 2\sqrt{\alpha}\sqrt{\mu + \alpha\mu^2}$. Hence

$$g'(\mu) = \frac{1}{\sqrt{\alpha}} \cdot \frac{2\alpha}{2\sqrt{\alpha}\sqrt{\mu + \alpha\mu^2}} = \frac{1}{\sqrt{\mu + \alpha\mu^2}},$$

which is the required form with $k = 1$. So $\operatorname{Var}(g(Y)) \approx 1$ whatever the mean.

(b) $\operatorname{arcosh}(u) = \log\big(u + \sqrt{u^2 - 1}\big)$. For large $\mu$, $u \approx 2\alpha\mu$ and $\sqrt{u^2-1} \approx u$, so $\operatorname{arcosh}(u) \approx \log(2u) \approx \log(4\alpha\mu) = \log\mu + \log(4\alpha)$. Dividing by $\sqrt{\alpha}$ gives the result: up to a constant and a scale, the exact transformation is the logarithm for highly expressed genes. The two differ near zero, which is where the pseudo-count does its work. Ahlmann-Eltze and Huber show the shifted logarithm $\log(\mu + y_0)$ matches the arcosh transformation best with $y_0 = 1/(4\alpha)$. (A numerical check for $\alpha = 0.05$ over counts from 0 to 200, allowing for the constant offset: the largest gap was about 1.0 for $y_0 = 1/(4\alpha) = 5$, against about 3.0 or more for $y_0 = 2.5$, 10 or 20.)

(c) The effective pseudo-count is $s \cdot y_0 = s$, with $s = 5000/L$.

For $L = 10^6$: $s = 0.005$, so $\alpha = 1/(4 \times 0.005) = 50$.

For $L = 10^4$: $s = 0.5$, so $\alpha = 1/(4 \times 0.5) = 0.5$.

Real single-cell overdispersions are much nearer the second value, so CPM followed by $\log(1 + x)$ implicitly assumes a wildly overdispersed model and exaggerates differences between 0 and small counts.
:::

# Common mistakes
- Normalising `adata.X` in place without first saving the raw counts in a layer, so that count-based methods later have nothing to work from.
- Applying `log1p` twice (for example re-running a notebook cell), which compresses the data again and silently changes every downstream result.
- Using CPM ($L = 10^6$) with a pseudo-count of 1, which makes the effective pseudo-count tiny and exaggerates 0-versus-1 differences.
- Computing Pearson residuals, scran size factors or scVI inputs from log-normalised data instead of raw counts.
- Running differential expression tests on Pearson residuals, or on values that were scaled to unit variance.
- Assuming that dividing by total counts removes all depth effects; the pattern of zeros still carries depth after `log1p`.
- Ignoring composition bias when a few transcripts dominate some cells (immunoglobulin, haemoglobin), so that every other gene appears down-regulated.
- Forgetting that library-size normalisation also removes real differences in total RNA content.
- Not recording the target sum and pseudo-count, so that the analysis cannot be reproduced.

# Exam technique
- For calculations, write the formula first ($s_c = \text{total}_c / L$; $\log(y/s + y_0)$; $r = (y - \mu)/\sqrt{\mu + \mu^2/\theta}$), then substitute; method marks survive arithmetic slips.
- State the logarithm base: scanpy's `log1p` uses natural logs.
- When choosing a method, link it to the downstream task, and name one limitation.
- For composition bias, use a two-cell example with numbers; it makes the explanation unanswerable.
- In code critique, scan for: raw counts kept, single application of the log, input type for each method (counts or normalised), target sum recorded, and what `adata.X` holds at each point.
- Remember the key numbers: `target_sum=None` means the median; `theta=100`; clipping at $\sqrt{N}$; `max_fraction=0.05`; $y_0 = 1/(4\alpha)$.

# Board notes
- This topic belongs to the University Data Science track's genomics unit and to applied single-cell work. It does not appear on A-level or TMUA specifications.
- The methods and recommendations follow the *Single-cell Best Practices* chapter on normalisation and Heumos et al. (2023). The Luecken and Theis (2019) tutorial gives an earlier overview that is still useful for intuition.
- In R and Bioconductor, the same ideas appear as `scuttle::logNormCounts` (library-size or supplied size factors, then log), `scran::computeSumFactors` (pooling and deconvolution) and `transformGamPoi` (the transformations compared by Ahlmann-Eltze and Huber). OSCA's chapters on normalisation explain them in depth.
- In Seurat, `NormalizeData` uses $L = 10^4$ and $\log(1 + x)$ by default ("LogNormalize"), and `SCTransform` computes regularised negative binomial residuals.
- Assessments in university modules and data science apprenticeships usually examine this through notebooks and short written justifications rather than timed papers.

# Connections
- Single-cell quality control: comes before, and makes the assumption "totals reflect sampling depth" more reasonable by removing damaged cells and doublets.
- Single-cell feature selection: comes next; Pearson residual variance and deviance are feature-selection methods built on the same count models.
- Single-cell dimensionality reduction: PCA is run on the normalised (and usually feature-selected) matrix; residual depth effects show up as depth-correlated components.
- Single-cell differential expression and pseudobulk: uses raw counts and count models, with size factors inside the model.
- Statistics foundations: Poisson and negative binomial distributions, the delta method, robust estimators such as the median of ratios.
- Bulk RNA-seq: DESeq2's median-of-ratios normalisation is the ancestor of scran's approach.

# Summary
- Raw counts differ between cells for technical reasons (capture, depth) and biological ones (RNA content, composition); normalisation removes depth effects and stabilises variance.
- UMI counts are approximately Poisson with mild overdispersion: $\operatorname{Var}(Y) = \mu + \alpha\mu^2$. Most zeros are sampling zeros.
- Size factors $s_c = \text{total}_c / L$ put cells on a common scale; `normalize_total` with `target_sum=None` uses the median total.
- The shifted logarithm $\log(y/s + y_0)$ is the default for PCA and clustering. The effective pseudo-count in count units is $s \cdot y_0$, and $y_0 = 1/(4\alpha)$ links it to overdispersion; CPM with $y_0 = 1$ is a poor choice.
- Composition bias makes library-size factors wrong when a few genes dominate; median-of-ratios on pools (scran) fixes it.
- Analytic Pearson residuals $r = (y - \mu)/\sqrt{\mu + \mu^2/\theta}$ with $\mu = n_c n_g / n$, $\theta = 100$ and clipping at $\sqrt{N}$ model depth directly and suit feature selection and rare populations; they give a dense matrix and are not for differential expression.
- Keep raw counts in a layer, hold each normalisation in its own layer, record the choice, and check depth correlations and marker separation afterwards.

# Sources
- Single-cell Best Practices online book (sc-best-practices.org), chapter "Normalization": shifted logarithm with `normalize_total(target_sum=None)` and `log1p`, scran pooling with a preliminary Leiden clustering and `computeSumFactors(..., min.mean = 0.1)`, analytic Pearson residuals with `sc.experimental.pp.normalize_pearson_residuals`, and the task-based recommendations.
- L. Heumos et al., "Best practices for single-cell analysis across modalities", *Nature Reviews Genetics* (2023), section on normalisation, free on PubMed Central.
- C. Ahlmann-Eltze and W. Huber, "Comparison of transformations for single-cell RNA-seq data", *Nature Methods* 20 (2023) 665 to 672: the arcosh transformation, $y_0 = 1/(4\alpha)$, the CPM and $L = 10^4$ comparison, and the benchmark result for the shifted logarithm followed by PCA.
- A. T. L. Lun, K. Bach and J. C. Marioni, "Pooling across cells to normalize single-cell RNA sequencing data with many zero counts", *Genome Biology* (2016).
- J. Lause, P. Berens and D. Kobak, "Analytic Pearson residuals for normalization of single-cell RNA-seq UMI data", *Genome Biology* (2021).
- C. Hafemeister and R. Satija, "Normalization and variance stabilization of single-cell RNA-seq data using regularized negative binomial regression", *Genome Biology* (2019).
- V. Svensson, "Droplet scRNA-seq is not zero-inflated", *Nature Biotechnology* (2020).
- *Orchestrating Single-Cell Analysis with Bioconductor* (OSCA), basic book chapter "Normalization" and advanced book chapter "Normalization, redux".
- Scanpy documentation (version 1.13): `sc.pp.normalize_total`, `sc.pp.log1p`, `sc.experimental.pp.normalize_pearson_residuals`, and the PBMC 3k tutorial.
- M. D. Luecken and F. J. Theis, "Current best practices in single-cell RNA-seq analysis: a tutorial", *Molecular Systems Biology* (2019), section on normalisation.

# Retrieval
Q: What are the two jobs of normalisation?
A: Remove the dependence on sampling depth (scaling), and make the data behave well for PCA and distances (variance stabilisation).
Q: Write the formula for the shifted logarithm.
A: log(y/s + y0), with s the size factor and y0 the pseudo-count; with y0 = 1 it is log1p(y/s).
Q: What does `sc.pp.normalize_total(adata, target_sum=None)` scale each cell to?
A: The median total count across cells.
Q: What is the mean-variance relationship of the negative binomial?
A: Var(Y) = μ + αμ² = μ + μ²/θ.
Q: What is the effective pseudo-count, in count units, of log(y/s + y0)?
A: s × y0.
Q: Which pseudo-count matches overdispersion α, according to Ahlmann-Eltze and Huber?
A: y0 = 1/(4α).
Q: What is composition bias?
A: When a few genes take a large share of a cell's counts, every other gene gets a smaller share, so library-size normalisation makes them look down-regulated.
Q: How does scran avoid the zeros problem of median-of-ratios?
A: It sums cells into pools, computes median-of-ratios size factors for pools, then deconvolves them into per-cell factors by solving a linear system.
Q: Write the analytic Pearson residual.
A: r = (y − μ)/√(μ + μ²/θ), with μ = n_c n_g / n.
Q: What are scanpy's defaults for Pearson residuals?
A: θ = 100 and clipping at ±√N, N the number of cells.
Q: Which input does every count-based method need?
A: Raw counts, so keep them in adata.layers["counts"].
Q: Name one task where the shifted log is recommended and one where Pearson residuals are.
A: Shifted log for PCA, clustering and visualisation; Pearson residuals for selecting variable genes and finding rare cell types.

# Questions
::: q mcq d1 id=scnorm-01 sec=1
Two cells of the same type have identical true expression, but cell B yielded three times as many UMIs as cell A. Without normalisation, what will a comparison of their raw counts show?
- [ ] Identical values for every gene
- [x] Most genes appearing about three times higher in cell B
- [ ] Only highly variable genes differing
- [ ] Cell B having more zeros
- [ ] Only mitochondrial genes differing
--- explanation
More UMIs means each gene is sampled more, so nearly every gene looks proportionally higher. B will in fact have fewer zeros, not more. Normalisation removes this depth effect.
:::

::: q mcq d2 id=scnorm-02 sec=2
A colleague says: "Normalising by total counts only removes technical noise." What is wrong with this?
- [ ] Nothing; total counts are purely technical.
- [x] Total counts also reflect real differences in RNA content (such as cell size or cycling), and library-size normalisation removes those too.
- [ ] Normalising by total counts adds technical noise.
- [ ] Total counts only reflect PCR duplicates.
- [ ] Library-size normalisation removes cell-type differences.
--- explanation
Capture efficiency and depth are technical, but large and cycling cells really contain more RNA. Scaling by totals cannot tell these apart, so it removes both. Cell-type differences in proportions survive.
:::

::: q mcq d1 id=scnorm-03 sec=2 kind=detail
Why are droplet single-cell data counted in UMIs rather than reads?
- [ ] UMIs remove ambient RNA.
- [ ] UMIs identify the cell of origin.
- [x] UMIs collapse PCR copies of the same molecule, removing amplification bias.
- [ ] UMIs make the data zero-inflated.
- [ ] UMIs normalise for cell size.
--- explanation
The cell barcode identifies the cell; the UMI identifies the original molecule, so reads that are PCR duplicates of one molecule count once.
:::

::: q numeric d1 id=scnorm-04 sec=3 answer=0.607 tol=0.002
A gene has an expected count of 0.5 in a cell under Poisson sampling. What is the probability that it is observed as zero? Give three decimal places.
--- explanation
$P(Y = 0) = e^{-0.5} \approx$ **0.607**. Most zeros in single-cell data are sampling zeros like this one.
:::

::: q numeric d2 id=scnorm-05 sec=3 answer=40 tol=0.01
A gene follows a negative binomial distribution with mean 20 and overdispersion $\alpha = 0.05$. What is its variance?
--- explanation
$\mu + \alpha\mu^2 = 20 + 0.05 \times 400 =$ **40**, twice the Poisson variance of 20.
:::

::: q mcq d2 id=scnorm-06 sec=3
By the delta method, which transformation stabilises the variance of Poisson counts?
- [ ] $\log y$
- [x] $2\sqrt{y}$
- [ ] $y^2$
- [ ] $1/y$
- [ ] $e^y$
--- explanation
Constant variance needs $g'(\mu) \propto 1/\sqrt{\operatorname{Var}} = \mu^{-1/2}$, which integrates to $2\sqrt{\mu}$. The log is the right shape only when variance grows like $\mu^2$, as for highly expressed overdispersed genes.
:::

::: q numeric d1 id=scnorm-07 sec=4 answer=14 tol=0.01
A cell has a total of 1,800 counts and the dataset median total is 3,600. Using the median as the target, what is the normalised value of a gene with 7 counts in this cell?
--- explanation
Size factor $1800/3600 = 0.5$, so $7/0.5 =$ **14**.
:::

::: q mcq d1 id=scnorm-08 sec=4 kind=detail
What target does `sc.pp.normalize_total` use when `target_sum=None`?
- [ ] 10,000 counts
- [ ] 1,000,000 counts
- [x] The median of the cells' total counts
- [ ] The mean of the cells' total counts
- [ ] The largest total count
--- explanation
The median is the default, giving a typical cell a size factor near 1. Ten thousand is Seurat's default; a million is CPM.
:::

::: q mcq d2 id=scnorm-09 sec=4 kind=detail
With `exclude_highly_expressed=True`, what does `normalize_total` leave out when computing a cell's size factor?
- [ ] Mitochondrial genes
- [x] Genes making up more than `max_fraction` (default 5%) of the counts in at least one cell
- [ ] The 5% of cells with the highest totals
- [ ] Genes detected in fewer than 3 cells
- [ ] Marker genes chosen by the user
--- explanation
Very dominant genes are excluded from the totals so that they do not drive size factors. Their normalised values are still produced.
:::

::: q numeric d1 id=scnorm-10 sec=5 answer=2.3026 tol=0.001
After scaling, a gene has normalised value 9 in a cell. What value does `sc.pp.log1p` give? (Four decimal places.)
--- explanation
$\ln(1 + 9) = \ln 10 \approx$ **2.3026**. Scanpy's `log1p` uses the natural log by default.
:::

::: q numeric d2 id=scnorm-11 sec=5 kind=detail answer=0.5 tol=0.001
Using the relation $y_0 = 1/(4\alpha)$, what overdispersion $\alpha$ corresponds to an effective pseudo-count of 0.5?
--- explanation
$\alpha = 1/(4 \times 0.5) =$ **0.5**. This is the case of $L = 10^4$ for a cell with 5,000 counts, which Ahlmann-Eltze and Huber describe as much closer to real data than CPM.
:::

::: q mcq d3 id=scnorm-12 sec=5
An analyst normalises to counts per million ($L = 10^6$) and then applies $\log(1 + x)$. Cells have about 5,000 counts. What is the main problem?
- [ ] The values will be negative.
- [ ] The matrix will become dense.
- [x] The effective pseudo-count is about 0.005 counts, so differences between 0 and 1 count are exaggerated relative to differences among larger counts.
- [ ] CPM removes cell-type differences.
- [ ] The log of a million is undefined.
--- explanation
$s = 5000/10^6 = 0.005$, and the effective pseudo-count is $s y_0 = 0.005$. The curve is then very steep near zero. The matrix stays sparse because $\log(1 + 0) = 0$, and values are non-negative.
:::

::: q mcq d2 id=scnorm-13 sec=6
In one cluster, almost every gene appears about 30% lower than in other clusters after library-size normalisation, except for a handful of immunoglobulin genes that are enormously high. What is the most likely explanation?
- [ ] The cluster is made of damaged cells.
- [ ] The cluster is a doublet population.
- [x] Composition bias: the immunoglobulin genes take a large share of each cell's counts, so other genes receive a smaller share.
- [ ] The pseudo-count is too large.
- [ ] Pearson residuals were used.
--- explanation
This is the plasma-cell case. A median-of-ratios size factor (scran's pooled version) would correct the other genes. Damaged cells would show high mitochondrial fraction; doublets would show markers of two types.
:::

::: q mcq d2 id=scnorm-14 sec=6 kind=detail
Which input does scran's `computeSumFactors` require, and what does the *Single-cell Best Practices* book compute first?
- [ ] Log-normalised data, after scaling to unit variance
- [ ] Pearson residuals, after selecting 2,000 genes
- [x] Raw counts, after a quick preliminary clustering to define groups of similar cells
- [ ] Raw counts, after doublet removal by Scrublet only
- [ ] Normalised counts, after UMAP
--- explanation
scran works on raw counts and pools within preliminary clusters (the book uses a quick Leiden clustering on a 15-component PCA) so that pools contain similar cells.
:::

::: q numeric d2 id=scnorm-15 sec=6 answer=0.5 tol=0.001
Five genes have counts in cells A and B of (20, 10), (20, 10), (20, 10), (20, 10) and (20, 5000). What is the median-of-ratios size factor for B relative to A?
--- explanation
Ratios B/A are 0.5, 0.5, 0.5, 0.5 and 250, with median **0.5**. The dominant gene cannot move the median.
:::

::: q numeric d2 id=scnorm-16 sec=7 answer=2.942 tol=0.005
A gene has expected count $\mu = 4$ in a cell and observed count 10. With $\theta = 100$, compute its analytic Pearson residual to three decimal places.
--- explanation
$(10 - 4)/\sqrt{4 + 16/100} = 6/\sqrt{4.16} \approx$ **2.942**.
:::

::: q mcq d2 id=scnorm-17 sec=7 kind=detail
What are scanpy's defaults in `sc.experimental.pp.normalize_pearson_residuals`?
- [ ] $\theta = 1$, no clipping
- [ ] $\theta$ fitted per gene, clipping at 10
- [x] $\theta = 100$, clipping at $\pm\sqrt{N}$ where $N$ is the number of cells
- [ ] $\theta = 100$, clipping at $\pm 3$
- [ ] $\theta = 10$, clipping at the 99th percentile
--- explanation
A fixed $\theta = 100$ describes the mild technical overdispersion of UMI data; clipping at $\sqrt{N}$ (about 51.96 for 2,700 cells) stops single extreme counts dominating.
:::

::: q mcq d2 id=scnorm-18 sec=7
A gene's Pearson residual in a cell is $-2.4$. What does that mean?
- [ ] The gene was not detected in that cell.
- [x] The cell has fewer counts of this gene than the null model expects, by 2.4 model standard deviations.
- [ ] The gene is down-regulated 2.4-fold.
- [ ] The cell is a low-quality cell.
- [ ] The residual was clipped.
--- explanation
Residuals are in standard-deviation units relative to the null model's expected count, not fold changes. A zero count gives a negative residual, but a negative residual does not require a zero.
:::

::: q mcq d2 id=scnorm-19 sec=8
You plan to train scVI and to run a pseudobulk differential expression test. What should you give each method?
- [ ] Log-normalised data for both
- [ ] Pearson residuals for both
- [x] Raw counts for both
- [ ] Log-normalised data for scVI and Pearson residuals for the test
- [ ] Scaled data with unit variance for both
--- explanation
Both are count models that handle depth internally. This is why raw counts must be kept in a layer.
:::

::: q mcq d2 id=scnorm-20 sec=8
According to the *Single-cell Best Practices* book, which normalisation suits identifying rare cell types and selecting biologically variable genes?
- [ ] Counts per million without a log
- [ ] The shifted logarithm with $L = 10^6$
- [x] Analytic Pearson residuals
- [ ] scran size factors alone
- [ ] No normalisation
--- explanation
Residuals model depth and put genes on a comparable scale, helping modest markers of small populations to stand out. The shifted log is recommended for dimensionality reduction and differential expression on normalised data; scran for batch correction.
:::

::: q mcq d2 id=scnorm-21 sec=9
In a reproducible scanpy notebook, why is `adata.layers["counts"] = adata.X.copy()` run before normalising?
- [ ] It makes normalisation faster.
- [x] So that raw counts remain available for count-based methods (residuals, scran, scVI, pseudobulk) after `adata.X` is changed.
- [ ] Because `normalize_total` reads from the counts layer by default.
- [ ] To delete the raw counts from memory.
- [ ] Because `log1p` requires a layer.
--- explanation
In-place normalisation overwrites `adata.X`. Without a copy, the raw counts are gone. `.copy()` matters: without it the layer would point to the same data.
:::

::: q mcq d2 id=scnorm-22 sec=10
After shifted-log normalisation, PC2 is correlated 0.85 with log total counts. What is the best next step?
- [ ] Conclude that normalisation is always useless.
- [ ] Drop PC2 without looking at it.
- [x] Check whether the component reflects depth or real biology (for example a population with high RNA content), then consider residual-based normalisation or including depth as a covariate if it is technical.
- [ ] Apply `log1p` again.
- [ ] Increase the pseudo-count to 1,000.
--- explanation
Depth can survive the shifted log through the pattern of zeros, but RNA content can also be biological. Investigate first; Pearson residuals usually leave much less depth in the components.
:::

::: q mcq d3 id=scnorm-23 sec=11
Which notebook line causes the most serious error?
- [ ] `adata.layers["counts"] = adata.X.copy()`
- [ ] `sc.pp.normalize_total(adata)`
- [x] `sc.experimental.pp.normalize_pearson_residuals(adata)` run after `sc.pp.log1p(adata)`
- [ ] `adata.uns["normalisation"] = {"method": "shifted log"}`
- [ ] `sc.pp.filter_genes(adata, min_cells=3)`
--- explanation
Pearson residuals assume raw counts; computing them on log-normalised values breaks the model. The other lines are good practice.
:::

::: q written d2 id=scnorm-24 sec=5 marks=4
Explain why the choice of target sum $L$ matters for the shifted logarithm $\log(y/s + 1)$ even though it is "just a unit" on the raw scale. Use a cell with 5,000 counts and compare $L = 10^6$ with the median target (assume a median of 5,000).
--- markscheme
- B1 Rewrites $\log(y/s + y_0) = \log(y + s y_0) - \log s$, so the effective pseudo-count in counts is $s y_0$.
- M1 Computes $s = 0.005$ for $L = 10^6$ and $s = 1$ for the median target.
- A1 Concludes that CPM gives an effective pseudo-count of 0.005, exaggerating the gap between 0 and 1 count, while the median gives about 1.
- B1 Links to overdispersion: $y_0 = 1/(4\alpha)$, so 0.005 implies $\alpha = 50$, far larger than real data.
--- model
Writing the shifted log as $\log(y + s y_0) - \log s$ shows that, apart from a constant per cell, it is the log of the raw count plus an effective pseudo-count $s y_0$. With $y_0 = 1$, $s = 5000/L$. For CPM, $s = 0.005$: zero maps to $\log 0.005$ while one count maps to $\log 1.005$, a gap of about 5.3 natural-log units, much larger than differences among larger counts, so sampling flicker between 0 and 1 looks like strong variation. With the median target, $s = 1$, the effective pseudo-count is 1 and the gap is $\log 2 \approx 0.69$. Using $y_0 = 1/(4\alpha)$, an effective pseudo-count of 0.005 corresponds to $\alpha = 50$, about two orders of magnitude above typical single-cell overdispersion.
--- explanation
The unit only stops mattering when no pseudo-count is added. Once a log with an additive constant is applied, $L$ and $y_0$ act together.
:::

::: q written d3 id=scnorm-25 sec=6 marks=5
A dataset contains plasma cells, in which immunoglobulin transcripts make up about 40% of each cell's counts, alongside other immune cells. Explain how library-size normalisation will distort comparisons of other genes between plasma cells and the rest, give a numerical illustration, and describe how scran's approach avoids the problem.
--- markscheme
- B1 Explains that dominant genes take a large share of a fixed number of captured molecules, so other genes receive a smaller share.
- M1 Gives a numerical example (for example equal totals, a non-DE gene with 20 counts in one cell and 12 in the plasma cell).
- A1 Shows that library-size factors make that gene look down-regulated by the same factor (here 0.6).
- B1 Describes median of ratios: most genes are not DE, so the median ratio reflects sampling only.
- B1 Explains that scran pools cells within preliminary clusters to avoid zeros, computes pool size factors and deconvolves them into cell size factors.
--- model
A cell captures a limited number of molecules. In plasma cells, immunoglobulin takes about 40%, leaving 60% for all other genes. If a plasma cell and a T cell each have 10,000 UMIs, a housekeeping gene with 20 counts in the T cell might have only about 12 in the plasma cell even though its true expression is equal. Library-size factors are 1 for both, so the gene appears down-regulated by a factor of 0.6, and the same false change affects nearly every gene. Median of ratios uses the fact that most genes are not differentially expressed: their ratios cluster around 0.6, so the median gives the plasma cell a size factor of 0.6 relative to the T cell, removing the false change. Single cells have too many zeros for gene-wise ratios, so scran sums cells into overlapping pools within preliminary clusters, computes a median-of-ratios factor for each pool against a reference, and solves the linear system linking pool factors to cell factors to obtain a size factor for each cell.
--- explanation
The key insight is that a total is not the same as depth when composition changes. Pooling makes the robust estimator usable on sparse data.
:::

::: q written d3 id=scnorm-26 sec=8 marks=4
You must choose normalisations for three tasks on the same dataset: (i) a UMAP for a figure, (ii) selecting genes that may mark a rare population of about 40 cells, (iii) testing for differences between two conditions across donors. Recommend a method for each, with one reason and one caveat each.
--- markscheme
- B1 (i) Shifted log (median target, $y_0 = 1$): fast, sparse, recovers structure well; caveat: check for residual depth effects.
- B1 (ii) Analytic Pearson residuals: depth is modelled, modest markers stand out; caveat: dense matrix, compute on counts only.
- B1 (iii) Raw counts in a count model, ideally pseudobulk per donor: normalisation is inside the model; caveat: do not use residuals or log values as if they were counts.
- B1 States that raw counts are kept in a layer and each normalisation is stored separately and recorded.
--- model
(i) The shifted log with the median target and pseudo-count 1, followed by PCA and UMAP: it is fast and recovers structure as well as the alternatives in benchmarks; check that no top principal component is driven by depth. (ii) Analytic Pearson residuals ($\theta = 100$, clipped at $\sqrt{N}$) for selecting variable genes: depth is part of the model and lowly expressed markers of a 40-cell population are not swamped; the result is dense and must be computed from raw counts. (iii) Pseudobulk counts per donor and condition in a negative binomial model such as edgeR or DESeq2, with size factors estimated inside the model; never test on residuals. Throughout, raw counts stay in `adata.layers["counts"]`, each normalisation goes in its own layer, and the choices are recorded.
--- explanation
Normalisation is chosen for a purpose. Holding several normalisations in layers is normal practice; stacking one on another is not.
:::
