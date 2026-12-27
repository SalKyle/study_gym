---
id: ds.genomics-data-science.single-cell-feature-selection
title: Single-cell feature selection
version: 1
updated: 2026-12-27
minutes: 115
---
# Objectives
- Explain why single-cell analyses select a few thousand informative genes before PCA, and what goes wrong without this step.
- Separate technical from biological variation using the mean-variance relationship, and explain why raw variance is a poor ranking.
- Describe and compute the main highly variable gene (HVG) methods: binned normalised dispersion (`seurat` and `cell_ranger` flavours), standardised variance on counts (`seurat_v3`), Pearson residual variance, and binomial deviance.
- Choose how many genes to keep and which genes to exclude, and handle several batches without selecting batch artefacts.
- Evaluate a selection: overlap between methods, recovery of known markers and the separation of cell populations.
- Run feature selection reproducibly in scanpy, keeping the full gene set available for later steps.

# Prerequisites
- Single-cell quality control and normalisation: raw counts in `adata.layers["counts"]`, the shifted logarithm in `adata.X`, and analytic Pearson residuals.
- The Poisson and negative binomial mean-variance relationships, $\operatorname{Var}(Y) = \mu$ and $\operatorname{Var}(Y) = \mu + \mu^2/\theta$.
- Logarithms, means, variances and z-scores.
- Python with NumPy and scanpy.

# Why feature selection matters
A typical droplet dataset measures 20,000 to 35,000 genes, but most of them tell you nothing about how cells differ. Many are not expressed in the tissue at all. Many more are expressed at a near-constant level in every cell (housekeeping genes), so their variation across cells is just sampling noise. Only a few thousand genes, at most, vary because cells are in different types or states.

**Feature selection** chooses those informative genes before dimensionality reduction. In the standard workflow it sits after normalisation and before PCA:

quality control → normalisation → **feature selection** → PCA → neighbour graph → clustering and UMAP.

There are three reasons it matters.

**Noise.** PCA finds directions of large variance. If 18,000 uninformative genes each contribute a little sampling noise, their combined noise competes with the signal of a few hundred markers. The leading principal components then capture less biology and more noise. Feature selection removes the noise genes before they can do this.

**Distance and the curse of dimensionality.** Nearest-neighbour graphs depend on distances between cells. In very high dimensions with mostly noise coordinates, distances between all pairs of cells become similar, and neighbours become less meaningful. Restricting to informative genes makes distances reflect biology.

**Computation.** A matrix of 2,000 genes is ten times cheaper than one of 20,000 for PCA, and it makes dense methods (such as Pearson residuals) practical on large datasets.

Two things feature selection is **not**. It is not a way to delete genes from the dataset: the full matrix stays available, and marker gene analysis and differential expression later use all genes. And it is not a search for "important" genes in a biological sense; it ranks genes by how much they vary between cells beyond what noise would produce. A crucial gene for the biology can be excluded if it is expressed uniformly, and that is fine, because it cannot help separate cells.

The *Single-cell Best Practices* book puts it simply: the goal is to exclude uninformative genes that might not represent meaningful biological variation across samples. Luecken and Theis (2019) note that analyses typically keep somewhere between 1,000 and 5,000 genes, and that downstream results are fairly robust to the exact number within that range.

Pause and predict: you run PCA on all 30,000 genes instead of 2,000 selected ones. Will the cell types be more or less separated in the first 20 components, and why?

# What makes a gene informative
The intuitive rule is "keep the genes that vary most". The problem is that variance depends on the mean. Under Poisson sampling, a gene with mean count 50 has variance 50, while a gene with mean count 0.5 has variance 0.5, even if neither varies biologically. Ranking by raw variance therefore picks the most highly expressed genes, not the most informative ones.

So feature selection always compares a gene's variance with **what its variance would be if it had no biological variation**, at the same mean. The difference, or ratio, is the evidence for biological variation.

Think of the observed variance as a sum:

$$\text{observed variance} = \text{technical variance (expected at this mean)} + \text{biological variance}.$$

The technical part is the sampling noise of counting molecules, which depends on the mean in a known way (equal to the mean for Poisson counts, slightly more for negative binomial counts). The biological part is what we want: genes that are high in some cells and low in others because the cells are different.

There are two broad ways to estimate the technical part.

1. **Empirically, from the other genes.** Most genes do not vary biologically. So at each level of mean expression, the typical variance among genes of that mean is a good estimate of technical variance. A gene far above its neighbours on a mean-variance plot is variable. The `seurat`, `cell_ranger` and `seurat_v3` methods do this, with bins or a smooth curve (a "trend").
2. **From a model.** Assume a count model with no biological variation, compute how far each gene departs from it, and rank by the departure. Pearson residual variance and binomial deviance do this.

::: viz plot x=-2:2 y=-2:4 | Log10 variance against log10 mean for count data. The straight line is pure Poisson noise (variance = mean). The curve adds overdispersion a. Set a = 1 and read the curve at log10 mean = 1 (a mean of 10): the variance is 110, so log10 variance is about 2.04, against 1 for Poisson. Genes sitting well above whichever curve describes technical noise are the candidates for selection; genes on the curve are noise however large their variance.
poisson = x
nb = log(10^x + a*10^(2*x))
param a = 0.1 [0, 1]
:::

A small numerical example shows why the comparison matters. Gene A has mean 9 and variance 9; gene B has mean 1 and variance 3. Raw variance ranks A first. But A's variance is exactly what Poisson sampling predicts at mean 9 (a ratio of 1), while B's is three times the Poisson prediction (a ratio of 3). B is the informative gene. The variance-to-mean ratio, called the **dispersion** or Fano factor, is the simplest correction, and it is where the oldest methods start.

Pause and predict: which gene is more likely to be a cell-type marker: one whose variance is 1.1 times its mean, or one whose variance is 4 times its mean?

# Binned normalised dispersion: the seurat and cell_ranger flavours
The method used in the original Seurat paper (Satija et al., 2015) and in scanpy's default `flavor="seurat"` works on **log-normalised** data and goes like this:

1. Undo the log (`expm1`) to get normalised counts, and compute each gene's mean and variance across cells.
2. Compute the dispersion, variance divided by mean, and take its logarithm. Take $\log(1 + \text{mean})$ as well.
3. Divide genes into bins by mean: scanpy uses `n_bins=20` equal-width bins on the log mean scale.
4. Within each bin, convert each gene's log dispersion to a z-score using the **mean and standard deviation** of the log dispersions in that bin. This is the **normalised dispersion**.
5. Select genes by thresholds or by rank.

Binning is the empirical trend in its simplest form: a gene is compared only with genes of similar mean, so the mean-variance relationship is taken out. If a bin contains a single gene, its standard deviation is undefined, and scanpy sets that gene's normalised dispersion to 1.

**The default cut-offs.** Called without `n_top_genes`, the `seurat` flavour keeps genes with mean between `min_mean=0.0125` and `max_mean=3` and normalised dispersion above `min_disp=0.5`. With `n_top_genes` set, the documentation is explicit: all of these cut-offs are **ignored**, and the top genes by normalised dispersion are taken. This matters, because without the lower mean limit, very lowly expressed genes can rank highly simply because a handful of non-zero counts gives a noisy dispersion. In our simulation (described later), the genes chosen by `seurat` with `n_top_genes=2000` had a median mean count of 0.019, the lowest of any trend-based method.

**The cell_ranger flavour** (Zheng et al., 2017) changes two things. It forms bins from percentiles of the mean (from the 10th to the 100th percentile in steps of 5), so each bin holds a similar number of genes. And it standardises with the **median and MAD** of the bin instead of the mean and standard deviation. Scanpy uses the statsmodels MAD, which divides the raw median absolute deviation by about 0.6745 so that it estimates the standard deviation for normal data. This is the same robustness argument as in quality control: one very variable gene in a bin inflates the standard deviation and hides itself, but barely moves the median and MAD.

A worked case. Five genes in one bin have log dispersions $0.2, 0.4, 0.5, 0.6, 1.8$.

- `seurat`: mean 0.7, standard deviation (with $n - 1$) 0.632, so the last gene scores $(1.8 - 0.7)/0.632 \approx 1.74$.
- `cell_ranger`: median 0.5; absolute deviations $0.3, 0.1, 0, 0.1, 1.3$ have median 0.1; scaled MAD $0.1/0.6745 \approx 0.148$; the last gene scores $(1.8 - 0.5)/0.148 \approx 8.77$.

The same gene looks five times more exceptional under the robust version, because in the `seurat` version it has inflated the spread it is measured against.

```python
import scanpy as sc

# adata.X holds log-normalised values (normalize_total then log1p)
sc.pp.highly_variable_genes(adata, flavor="seurat")                       # default cut-offs
sc.pp.highly_variable_genes(adata, flavor="cell_ranger", n_top_genes=2000)
adata.var[["means", "dispersions", "dispersions_norm", "highly_variable"]].head()
```

Both flavours expect log-normalised data in `adata.X`. Running them on raw counts gives misleading dispersions.

# Standardised variance on counts: the seurat_v3 flavour
Stuart et al. (2019), in Seurat version 3, replaced binning with a smooth trend fitted to the **raw counts**, and scanpy implements it as `flavor="seurat_v3"`. It needs `n_top_genes`, and it expects counts, usually through `layer="counts"`.

::: viz steps | How the seurat_v3 flavour ranks genes. Step through and notice that each gene is judged against a fitted curve, not a bin, and that single extreme counts are capped before the variance is computed.
**1. Mean and variance on counts.** For each gene, compute the mean $\bar{x}_g$ and variance $v_g$ of its raw counts across cells.
--- step
**2. Fit the trend.** Fit a loess curve (a local quadratic regression, with `span=0.3`, meaning each local fit uses 30% of the genes) of $\log_{10} v_g$ against $\log_{10} \bar{x}_g$. The fitted value gives an expected variance $\hat{v}_g$ for a gene of that mean; its square root $\hat{\sigma}_g$ is the expected standard deviation.
--- step
**3. Standardise.** For every cell, compute $z_{cg} = (x_{cg} - \bar{x}_g)/\hat{\sigma}_g$: how many expected standard deviations the count lies from the gene's mean.
--- step
**4. Clip.** Cap each count at $\bar{x}_g + \hat{\sigma}_g\sqrt{N}$, with $N$ the number of cells, so that no standardised value exceeds $\sqrt{N}$. One cell with an enormous count can no longer make a gene look variable.
--- step
**5. Standardised variance.** Compute $\sum_c z_{cg}^2/(N - 1)$ using the clipped values. A gene that behaves like the trend scores about 1; a variable gene scores well above 1.
--- step
**6. Rank.** Sort genes by standardised variance and keep the top `n_top_genes`. With several batches, steps 1 to 5 are done per batch. Scanpy's `seurat_v3` then ranks genes by their median rank over the batches in which they are among the top genes, breaking ties by the number of such batches; the `seurat_v3_paper` flavour reverses the priority, as Seurat itself does.
:::

The standardised variance is close in spirit to the dispersion ratio, but with two improvements: the trend is a smooth function rather than a set of bins, and clipping prevents single outlying counts from dominating. Because it works on counts, it does not depend on the choice of normalisation or pseudo-count.

A small example makes the clipping concrete. Nine cells have counts $0, 1, 2, 7, 0, 2, 1, 3, 2$ for a gene, so the mean is 2. Suppose the trend gives an expected variance of 2.5, so $\hat{\sigma} = \sqrt{2.5} \approx 1.581$. The count of 7 has $z = 5/1.581 \approx 3.16$, which exceeds $\sqrt{9} = 3$, so it is capped at $2 + 1.581 \times 3 \approx 6.74$. The squared deviations from the mean are then $4, 1, 0, 22.5, 4, 0, 1, 1, 0$, which sum to 33.5, and the standardised variance is $33.5/(8 \times 2.5) \approx 1.675$. Without clipping it would be $36/20 = 1.8$. (This follows the formula in scanpy's implementation; the fitted variance of 2.5 is given rather than computed, because a loess fit needs many genes.)

```python
sc.pp.highly_variable_genes(adata, flavor="seurat_v3", n_top_genes=2000, layer="counts")
adata.var[["means", "variances", "variances_norm", "highly_variable_rank", "highly_variable"]].head()
```

The `seurat_v3` flavour needs the `scikit-misc` package for the loess fit (`pip install scikit-misc`).

# Pearson residual variance
The normalisation lesson introduced analytic Pearson residuals (Lause, Berens and Kobak, 2021):

$$r_{cg} = \frac{y_{cg} - \mu_{cg}}{\sqrt{\mu_{cg} + \mu_{cg}^2/\theta}}, \qquad \mu_{cg} = \frac{n_c n_g}{n},$$

with $\theta = 100$ and clipping at $\pm\sqrt{N}$. If a gene has no biological variation, its residuals have mean about 0 and variance about 1 across cells, whatever its mean expression, because the model already accounts for both depth and the mean-variance relationship. A gene whose residual variance is much larger than 1 departs from the null: it is more concentrated in some cells than a constant share would predict.

So feature selection is immediate: compute the residuals, take each gene's variance across cells, and rank.

```python
sc.experimental.pp.highly_variable_genes(
    adata, flavor="pearson_residuals", n_top_genes=2000, layer="counts"
)
adata.var[["residual_variances", "highly_variable_rank", "highly_variable"]].head()
```

Scanpy computes the residuals in chunks (`chunksize=1000` genes at a time), so the full dense matrix is never held in memory. Two properties make this method attractive.

- **No trend to fit.** The null model is the trend, so there are no bins or loess spans to choose.
- **Lowly expressed markers are not swamped.** Residuals put genes on a common scale, so a modestly expressed gene that marks a small population can rank highly. Lause and colleagues show that this helps with rare populations, and the *Single-cell Best Practices* book recommends Pearson residuals for selecting biologically variable genes.

A common workflow is to select genes with residual variance and then compute Pearson residuals only for those genes as the input to PCA. Scanpy wraps this as `sc.experimental.pp.recipe_pearson_residuals`.

# Deviance-based selection
The *Single-cell Best Practices* book recommends **binomial deviance** (Townes et al., 2019), following a benchmark by Germain, Sonrel and Robinson (2020). It works directly on raw counts and needs no normalisation choice at all.

**The null model.** Suppose gene $g$ takes the same fraction $\pi_g$ of every cell's counts. A cell with total $n_c$ would then have a binomial count $y_{cg} \sim \text{Bin}(n_c, \pi_g)$, with the best estimate $\hat{\pi}_g = \sum_c y_{cg} / \sum_c n_c$, and expected count $\mu_{cg} = n_c\hat{\pi}_g$.

**The deviance.** The deviance is twice the gap in log-likelihood between a "saturated" model, which fits every count exactly, and the null model. For the binomial it is

$$D_g = 2\sum_c \left[ y_{cg}\log\frac{y_{cg}}{n_c\hat{\pi}_g} + (n_c - y_{cg})\log\frac{n_c - y_{cg}}{n_c(1 - \hat{\pi}_g)} \right],$$

with the convention $0 \log 0 = 0$. Each term compares the observed count with the expected one. If the gene's share is truly constant, $D_g$ is small; if the gene is concentrated in some cells, $D_g$ is large. Genes are ranked by $D_g$ and the top ones kept: the book keeps the top **4,000**.

**Why it is attractive.** There are no pseudo-counts and no normalisation to choose, which removes a source of arbitrariness. It is a closed-form computation, so it is fast. And because it is a likelihood-based measure, it is the natural companion to the generalised linear model view of count data, which Townes and colleagues extend to a dimensionality reduction method (GLM-PCA).

**How the book computes it.** The R package scry provides `devianceFeatureSelection`, which the book calls through rpy2 (with a `batch` argument when there are several batches). The same quantity is easy to compute in Python. The function below was checked against a direct, cell-by-cell evaluation of the formula on a small random matrix, and the two agreed to within $3 \times 10^{-14}$.

```python
import numpy as np
import scipy.sparse as sp

def binomial_deviance(X):
    """Binomial deviance per gene (Townes et al. 2019) for a cells x genes matrix of raw counts."""
    X = sp.csc_matrix(X, dtype=np.float64)
    n = np.asarray(X.sum(axis=1)).ravel()              # counts per cell
    pi = np.asarray(X.sum(axis=0)).ravel() / n.sum()   # null share of each gene
    dev = -np.log1p(-pi) * n.sum()                     # contribution if every count were zero
    for g in range(X.shape[1]):                        # correct the cells where the gene is non-zero
        lo, hi = X.indptr[g], X.indptr[g + 1]
        y, nc = X.data[lo:hi], n[X.indices[lo:hi]]
        dev[g] += np.sum(y * np.log(y / (nc * pi[g])) + (nc - y) * np.log1p(-y / nc) + y * np.log1p(-pi[g]))
    return 2 * dev

adata.var["binomial_deviance"] = binomial_deviance(adata.layers["counts"])
top = np.argsort(adata.var["binomial_deviance"].to_numpy())[-4000:]
adata.var["highly_deviant"] = False
adata.var.iloc[top, adata.var.columns.get_loc("highly_deviant")] = True
```

The trick that keeps it fast on sparse data: a zero count contributes $n_c\log\frac{1}{1 - \hat{\pi}_g} = -n_c\log(1 - \hat{\pi}_g)$, so the sum over all cells as if every count were zero is $-\log(1 - \hat{\pi}_g)\sum_c n_c$, and only the non-zero entries need correcting.

**What deviance is sensitive to.** The deviance and the sum of squared Pearson residuals are close relatives (the stretch problem shows that each deviance term is approximately a squared Pearson residual under a model with no overdispersion). Because the null has no overdispersion at all, any departure from a constant share counts, and departures in highly expressed genes involve many molecules, so they produce large deviances. The book notes that highly expressed genes tend to be selected as highly deviant, in agreement with Townes and colleagues. Whether that is good depends on whether those departures are biological. The comparison section below shows a case where it matters.

::: viz plot x=0:12 y=0:40 | One cell's contribution to two measures of departure from the expected count m, plotted against the observed count y: the Poisson deviance term 2(y ln(y/m) − (y − m)) and the squared Pearson residual (y − m)²/m. Both are zero at y = m. With m = 2, read off y = 10: the deviance term is about 16.2 while the squared residual is 32. Now look near y = 0: the deviance term approaches 2m = 4, twice the squared residual's value of 2. Deviance is gentler on single high counts and harsher on missing counts.
deviance = 2*(x*ln(x/m) - (x - m))
pearson = (x - m)^2/m
param m = 2 [0.5, 8]
:::

Pause and predict: a gene has the same share of counts in every cell, and its expected counts are large. Would its deviance be large or small?

# How many genes, and which to leave out
**How many.** There is no correct number, but there are good habits. Common choices are 2,000 genes (Seurat's long-standing default and a common scanpy choice) and 4,000 (the *Single-cell Best Practices* book's choice with deviance). Luecken and Theis report that results are fairly robust between about 1,000 and 5,000. In our simulation, using the `seurat_v3` flavour and measuring how well the four true cell types separated (the silhouette score on 20 principal components, where higher is better), 250, 500, 1,000, 2,000, 4,000 and 8,000 genes gave 0.737, 0.737, 0.734, 0.729, 0.714 and 0.686. Too few genes risks losing the markers of small populations (with 250 genes, 235 of the 240 simulated markers were kept; from 1,000 upwards all 240 were); too many reintroduces noise.

Practical guidance:

- If the dataset is complex (many cell types, a whole organ, a developmental series), lean towards more genes, because more populations need more markers.
- If you are interested in a rare population, check that its known markers are in the selected set, and increase the number or change method if not.
- Check robustness: rerun clustering with, say, 2,000 and 4,000 genes, and see whether the conclusions change.

**Which genes to leave out.** Some genes vary for reasons you do not want to drive the analysis.

- **Mitochondrial genes** can dominate when cells differ in quality. Many analyses exclude them from the selection (not from the dataset) after QC.
- **Ribosomal protein genes** are highly expressed and vary with cell size and state. Some analyses exclude them; others keep them because they carry biology. Decide, and record the decision.
- **Cell cycle genes** vary between cycling and resting cells. If the cell cycle is not of interest and splits populations, some analyses regress it out or exclude the genes; often it is better to keep them and annotate cycling cells.
- **Sex-linked genes** (for example `XIST` and Y-chromosome genes) separate donors by sex rather than cell type; exclude them if they create donor-driven structure.
- **Immunoglobulin and T cell receptor variable genes** vary clone by clone, which can split one B or T cell population into many small clusters. Immunology analyses often exclude them from the selection.

The general principle is that you exclude a gene from feature selection when its variation is real but not the variation you are trying to describe.

# Batches and feature selection
When cells come from several samples or batches, some genes vary **between** batches for technical reasons: a slightly different chemistry, ambient RNA that differs by sample, or a dissociation stress response in one sample. Pooled across batches, such a gene looks highly variable. Selected, it pushes the PCA and clustering to split cells by batch.

Scanpy's `batch_key` argument guards against this. The selection is done **within** each batch, and the per-batch results are combined. For `seurat` and `cell_ranger`, genes are ranked by the number of batches in which they are selected, with ties broken by normalised dispersion. For `seurat_v3`, scanpy ranks by the median rank over the batches in which a gene is among the top genes, then by the number of such batches (`seurat_v3_paper` puts the number of batches first). A gene that is variable only because its mean differs between batches is not variable within any batch, so it is no longer chosen.

```python
sc.pp.highly_variable_genes(adata, flavor="seurat_v3", n_top_genes=2000, layer="counts", batch_key="sample")
adata.var[["highly_variable_nbatches", "highly_variable"]].head()
```

We tested this on the simulation by splitting cells at random into two batches and giving 100 ordinary (non-marker) genes about one extra count per cell in the second batch only, a pure batch artefact. Without `batch_key`, the `seurat` flavour selected 95 of the 100 artefact genes and `seurat_v3` selected 91. With `batch_key`, each selected 6. Most markers were kept throughout (208 to 240 of 240, the lowest being `seurat` without `batch_key`, where artefact genes took up places in the top 2,000).

Two cautions. First, batch-aware selection helps but does not replace integration: if batches differ, you will still need an integration method later. Second, if a cell type exists in only one batch, its markers are variable in only that batch; flavours that rank first by the number of batches can push them down. Check that markers of batch-specific populations survive.

For deviance, scry's `devianceFeatureSelection` has a `batch` argument that fits the null share separately within each batch, so batch differences in mean do not make genes look deviant.

# Do the methods agree? Evaluating a selection
Different methods often choose quite different genes. That sounds alarming, but what matters is whether the selection supports the downstream analysis. Here is what a comparison looks like on simulated data.

**The simulation.** The public PBMC 3k dataset could not be downloaded in the environment used to check this lesson, so we simulated data with the same shape: 2,700 cells and 32,738 genes, four cell types in proportions 45%, 30%, 15% and 10%, negative binomial counts with $\theta = 100$, lognormal sequencing depth with a median of about 2,300 counts, and 60 marker genes per cell type (240 in all). Genes detected in fewer than 20 cells were removed, leaving 18,559. Each method selected 2,000 genes (the deviance column uses the top 2,000 so that the comparison is fair).

| Method | Markers recovered (of 240) | Median mean count of selected genes | Silhouette of true types |
|---|---|---|---|
| `seurat` (`n_top_genes=2000`) | 224 | 0.019 | 0.731 |
| `cell_ranger` | 239 | 0.030 | 0.727 |
| `seurat_v3` | 240 | 0.028 | 0.729 |
| Pearson residuals | 239 | 0.017 | 0.725 |
| Binomial deviance | 193 | 0.464 | 0.559 |
| Raw variance of log values (no trend) | 174 | 0.463 | 0.556 |
| All 18,559 genes | 240 | | 0.536 |
| 2,000 random genes | | | 0.298 |

The Jaccard overlap (genes in both selections divided by genes in either) was 0.52 to 0.57 among `seurat`, `cell_ranger` and Pearson residuals, only 0.16 to 0.20 between `seurat_v3` and those three, and 0.05 to 0.06 between deviance and any of the others.

What to take from this:

- **Strong markers are found by every trend-based method.** The methods disagree mostly about the large set of weakly variable genes near the cut-off, which matter little.
- **Any selection beats none, and a random selection is far worse than either.** All genes gave 0.536; 2,000 random genes gave 0.298, because most random genes are noise and many markers are left out.
- **Deviance behaved like an untrended variance here.** It preferred highly expressed genes (median mean count 0.46) and recovered fewer markers. The reason is a feature of the simulation: each cell type's markers take up a share of its counts, so every other gene's share shifts by a few per cent between types. That shift is real in proportion terms, and deviance, having no overdispersion in its null, counts it heavily for genes with many molecules. Benchmarks on real data (Germain and colleagues, 2020) found deviance performed well, and real highly expressed genes do often carry cell-type signal. The honest lesson is not "deviance is bad" but that **conclusions from one simulation depend on its assumptions, and your selection should be checked on your data.**

**How to check a selection on real data.**

1. **Known markers.** List canonical markers for the tissue (for blood, for example `CD3E`, `MS4A1`, `CD14`, `NKG7`, `PPBP`) and check that they are selected.
2. **Mean-variance plot.** Plot dispersion or variance against mean, coloured by selection. The selected genes should lie above the trend across the range of means, not be bunched at one end.
3. **Stability.** Compare clusterings from two methods or two gene numbers (for example with the adjusted Rand index). Conclusions that survive both are safer.
4. **Unwanted genes.** Check whether mitochondrial, ribosomal, sex-linked or batch-associated genes dominate the top of the list.

Pause and predict: two methods share only 20% of their selected genes, but both recover every known marker and give the same clusters. Should you worry?

# Feature selection in scanpy, step by step
Here is a complete pass, starting from QC-filtered raw counts. The simulation function is the one used throughout this lesson and the normalisation lesson; with internet access, start instead from `sc.datasets.pbmc3k()` and your QC.

```python
import numpy as np, pandas as pd, scipy.sparse as sp, anndata as ad
import scanpy as sc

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
    for j in range(0, n_genes, 4000):
        mu = depth[:, None] * P[:, j:j + 4000]
        blocks.append(sp.csr_matrix(rng.negative_binomial(theta, theta / (theta + mu)).astype(np.float32)))
    adata = ad.AnnData(sp.hstack(blocks).tocsr(),
                       obs=pd.DataFrame({"cell_type": types}, index=[f"cell{i}" for i in range(n_cells)]),
                       var=pd.DataFrame(index=[f"gene{j}" for j in range(n_genes)]))
    adata.var["is_marker"] = np.arange(n_genes) < 240
    return adata

adata = simulate_pbmc_like()
sc.pp.filter_genes(adata, min_cells=20)
adata.layers["counts"] = adata.X.copy()
sc.pp.normalize_total(adata)
sc.pp.log1p(adata)

# Select on counts with seurat_v3, keep every gene in the object.
sc.pp.highly_variable_genes(adata, flavor="seurat_v3", n_top_genes=2000, layer="counts")
print(adata.var["highly_variable"].sum(), (adata.var["highly_variable"] & adata.var["is_marker"]).sum())

# PCA on the selected genes only; adata still holds all genes.
sc.pp.pca(adata, n_comps=30, mask_var="highly_variable")
adata.uns["feature_selection"] = {"flavor": "seurat_v3", "n_top_genes": 2000, "layer": "counts"}
```

On the simulation this printed `2000 240`: 2,000 genes selected, all 240 markers among them.

Notice three habits.

- **Selection flags genes; it does not delete them.** The result is a boolean column `adata.var["highly_variable"]`. PCA uses it through `mask_var` (in older code, `use_highly_variable=True`). You can subset with `adata[:, adata.var.highly_variable]` for speed, but keep the full object, or store the full normalised matrix in `adata.raw` first, because marker genes and differential expression need all genes.
- **The input matches the method.** `seurat` and `cell_ranger` read log-normalised `adata.X`; `seurat_v3`, Pearson residuals and deviance read raw counts.
- **The choice is recorded.** The method, number and input layer go into `adata.uns`, so the analysis can be reproduced.

A comparison of methods, as in the table above, takes a few lines:

```python
from sklearn.metrics import silhouette_score

def evaluate(mask, label):
    sub = adata[:, mask].copy()
    sub.var = sub.var.drop(columns="highly_variable", errors="ignore")   # use every gene in the subset
    sc.pp.pca(sub, n_comps=30)
    sil = silhouette_score(sub.obsm["X_pca"][:, :20], sub.obs["cell_type"])
    print(f"{label:18s} markers={int((mask & adata.var['is_marker'].to_numpy()).sum()):3d}  silhouette={sil:.3f}")

hv_seurat = sc.pp.highly_variable_genes(adata, flavor="seurat", n_top_genes=2000, inplace=False)
hv_pearson = sc.experimental.pp.highly_variable_genes(
    adata, flavor="pearson_residuals", n_top_genes=2000, layer="counts", inplace=False)
evaluate(adata.var["highly_variable"].to_numpy(), "seurat_v3")
evaluate(hv_seurat["highly_variable"].to_numpy(), "seurat")
evaluate(hv_pearson["highly_variable"].to_numpy(), "pearson_residuals")
```

One trap is worth knowing, because it caught us while checking this lesson: if `adata.var` has a `highly_variable` column, `sc.pp.pca` uses it by default, so a subset made from another method's genes is silently restricted to the overlap with the earlier selection. In scanpy 1.13, even passing `mask_var=None` explicitly did not stop this (only 546 of 2,000 genes were used), which is why the function above drops the column from the subset. After any PCA, `adata.uns["pca"]["params"]` shows which mask was used: check it. On real data you will not have true labels, so replace the silhouette of true types with the checks in the previous section: known markers, the mean-variance plot and stability of clusters.

# How this is assessed, and what good looks like
In university modules and applied single-cell assessments, feature selection appears in notebooks, short calculations and critique.

**Type 1: compute.** Dispersions and variance-to-mean ratios, bin z-scores with mean and standard deviation or with median and MAD, standardised variances with clipping, Pearson residuals and binomial deviances on tiny matrices. Method: write the formula, compute expected values first, then each term, and state what a "no biological variation" gene would score (about 1 for standardised or residual variance, near 0 for deviance).

**Type 2: explain.** "Why not rank genes by variance?" Method: state the mean-variance relationship, give a two-gene numerical example, and say how a trend or a null model fixes it.

**Type 3: choose and justify.** "Which method and how many genes for this dataset?" Method: name the method and its input, give the number and a reason tied to the dataset (complexity, rare populations, batches), and say how you would check it.

**Type 4: critique.** Look for: `seurat_v3` run on log data; `seurat` run on raw counts; `n_top_genes` assumed to respect `min_mean`; no `batch_key` with several samples; genes deleted from the object instead of flagged; markers of a rare population missing from the selection; mitochondrial or ribosomal genes dominating without comment.

The habit that earns marks: **say what the method compares each gene with, what input it needs, and how you checked the selection.**

# Worked examples
::: example d1 | Why raw variance misleads
Three genes have (mean, variance) of their raw counts across cells: A $(9, 9)$, B $(1, 3)$, C $(0.2, 0.22)$.
(a) Rank them by variance.
(b) Compute each gene's variance-to-mean ratio and rank again.
(c) Which gene is most likely to mark a cell population, and why?
--- solution
(a) By variance: A (9), then B (3), then C (0.22).

(b) Ratios: A $9/9 = 1$, B $3/1 = 3$, C $0.22/0.2 = 1.1$. Ranking: B, then C, then A.

(c) Gene B. Poisson sampling alone gives a ratio of 1, which is what gene A shows despite its large variance: A is a highly expressed gene with only sampling noise. Gene C is barely above 1. Gene B has three times the variance sampling would produce, so some cells must have much more of it than others, which is what a marker does.
:::

::: example d2 | Normalised dispersion in a bin: seurat against cell_ranger
Five genes fall into the same mean bin with log dispersions $0.2, 0.4, 0.5, 0.6, 1.8$.
(a) Compute the `seurat` normalised dispersion of the last gene (bin mean and standard deviation with $n - 1$).
(b) Compute the `cell_ranger` normalised dispersion of the last gene (bin median and MAD scaled by $1/0.6745$).
(c) Explain the difference.
--- solution
(a) Mean $= 3.5/5 = 0.7$. Deviations $-0.5, -0.3, -0.2, -0.1, 1.1$; squares sum to $0.25 + 0.09 + 0.04 + 0.01 + 1.21 = 1.6$; variance $1.6/4 = 0.4$; standard deviation $\approx 0.632$. Normalised dispersion $(1.8 - 0.7)/0.632 \approx 1.74$.

(b) Median $= 0.5$. Absolute deviations $0.3, 0.1, 0, 0.1, 1.3$, with median $0.1$. Scaled MAD $= 0.1/0.6745 \approx 0.148$. Normalised dispersion $(1.8 - 0.5)/0.148 \approx 8.77$.

(c) The variable gene inflates the bin's mean and, much more, its standard deviation, so under `seurat` it is measured against a spread it created and scores only 1.74 (still above the default `min_disp` of 0.5). The median and MAD are barely affected by one extreme value, so `cell_ranger` shows how exceptional the gene really is. These values were checked with pandas and the statsmodels MAD that scanpy uses.
:::

::: example d2 | Standardised variance with clipping
A gene's raw counts in nine cells are $0, 1, 2, 7, 0, 2, 1, 3, 2$. The loess trend gives an expected variance of 2.5 for its mean. Following the `seurat_v3` method:
(a) compute the standardised value of the count 7, and the clipping cap;
(b) compute the standardised variance with and without clipping;
(c) interpret the result.
--- solution
(a) The mean is $18/9 = 2$ and $\hat{\sigma} = \sqrt{2.5} \approx 1.581$. The count 7 has $z = (7 - 2)/1.581 \approx 3.16$. The cap is $\bar{x} + \hat{\sigma}\sqrt{N} = 2 + 1.581 \times 3 \approx 6.743$, so 7 is replaced by 6.743.

(b) With clipping, squared deviations from the mean are $4, 1, 0, 4.743^2 \approx 22.5, 4, 0, 1, 1, 0$, summing to about 33.5. Standardised variance $= 33.5/(8 \times 2.5) \approx 1.675$. Without clipping, the fourth term is 25, the sum 36, and the value $36/20 = 1.8$.

(c) Values near 1 mean "as variable as the trend predicts". This gene is somewhat more variable, and a good part of that comes from one cell; clipping trims that cell's influence. On thousands of cells the cap is much higher ($\sqrt{2700} \approx 52$ standard deviations) and only truly extreme single counts are affected.
:::

::: example d3 | Binomial deviance by hand
Two cells have totals $n_1 = 10$ and $n_2 = 30$. Gene P has counts $(1, 9)$ and gene Q has counts $(5, 5)$.
(a) For each gene compute $\hat{\pi}$ and the expected counts.
(b) Compute the binomial deviance of each gene (natural logs).
(c) Which gene is more deviant, and why does that make sense?
--- solution
(a) Both genes have 10 counts out of 40, so $\hat{\pi} = 0.25$ and the expected counts are $\mu_1 = 2.5$ and $\mu_2 = 7.5$ for both.

(b) Gene P, cell 1: $1\ln(1/2.5) + 9\ln(9/7.5) = -0.916 + 9(0.182) = -0.916 + 1.641 = 0.725$.

Gene P, cell 2: $9\ln(9/7.5) + 21\ln(21/22.5) = 1.641 + 21(-0.069) = 1.641 - 1.449 = 0.192$.

$D_P = 2(0.725 + 0.192) \approx 1.833$.

Gene Q, cell 1: $5\ln(5/2.5) + 5\ln(5/7.5) = 3.466 - 2.027 = 1.438$.

Gene Q, cell 2: $5\ln(5/7.5) + 25\ln(25/22.5) = -2.027 + 2.634 = 0.607$.

$D_Q = 2(1.438 + 0.607) \approx 4.090$.

(These match a direct computation in Python: 1.8333 and 4.0902.)

(c) Gene Q is more deviant. Under the null, each cell should hold a quarter of its counts in the gene: 2.5 and 7.5. Gene P is off by 1.5 counts in each cell (shares 0.1 and 0.3), while Q is off by 2.5 counts in each (shares 0.5 and about 0.17). Q's share is further from constant, so it departs more from the null. Note that deviance measures departure in counts, which is why genes with many molecules can build up large deviances from small changes in share.
:::

::: stretch | Deviance, Pearson residuals and why the null's overdispersion matters
(a) For a Poisson model with mean $\mu$, the deviance term for one observation is $d(y) = 2\big(y\log(y/\mu) - (y - \mu)\big)$. Show by a Taylor expansion about $y = \mu$ that $d(y) \approx (y - \mu)^2/\mu$, the squared Pearson residual.
(b) Using the counts in worked example 4, compute the Pearson chi-squared statistic $\sum (y - \mu)^2/\mu$ for each gene and compare with the deviances.
(c) A gene's share of counts is 10% higher than average in half the cells and 10% lower in the other half, so its expected count is $\mu(1 \pm 0.1)$. Find its expected excess contribution per cell, scaled by the Poisson variance and by the negative binomial variance with $\theta = 100$, for $\mu = 5$, 50 and 500. What does this say about which genes deviance favours compared with Pearson residual variance?
--- solution
(a) Let $y = \mu + \delta$. Then $y\log(y/\mu) = (\mu + \delta)\log(1 + \delta/\mu)$. Using $\log(1 + t) = t - t^2/2 + O(t^3)$ with $t = \delta/\mu$:

$$(\mu + \delta)\left(\frac{\delta}{\mu} - \frac{\delta^2}{2\mu^2}\right) = \delta + \frac{\delta^2}{\mu} - \frac{\delta^2}{2\mu} + O(\delta^3) = \delta + \frac{\delta^2}{2\mu} + O(\delta^3).$$

Subtracting $(y - \mu) = \delta$ and doubling gives $d(y) \approx \delta^2/\mu = (y - \mu)^2/\mu$. So near the expected value the deviance and the squared Pearson residual (with no overdispersion) agree; they differ for counts far from $\mu$, as the plot of the two curves shows.

(b) Gene P: $(1 - 2.5)^2/2.5 + (9 - 7.5)^2/7.5 = 0.9 + 0.3 = 1.2$. Gene Q: $(2.5)^2/2.5 + (2.5)^2/7.5 = 2.5 + 0.833 = 3.333$. The deviances were 1.833 and 4.090. Both measures rank Q above P. They differ in size because these counts are small and far from expected in relative terms, so the quadratic approximation is rough; and the binomial adds a factor for the "other genes" part of each cell (dividing by $\mu(1 - \hat{\pi})$ instead of $\mu$ gives 1.6 and 4.44, closer to the deviances).

(c) The expected squared deviation from the overall mean, beyond sampling, is $(0.1\mu)^2 = 0.01\mu^2$ per cell.

Scaled by the Poisson variance $\mu$: $0.01\mu$, which is $0.05$, $0.5$ and $5$ for $\mu = 5$, 50 and 500. It grows without limit.

Scaled by the negative binomial variance $\mu + \mu^2/100$: $0.01\mu^2/(\mu + 0.01\mu^2)$, which is about $0.048$, $0.333$ and $0.833$. It levels off below 1.

So with a null that has no overdispersion (deviance, or Pearson residuals with $\theta = \infty$), a small proportional change in a highly expressed gene earns an ever larger score as expression rises, and such genes rise to the top. With $\theta = 100$, as in scanpy's Pearson residuals, the null already allows variance to grow like $\mu^2/100$, so the same proportional change earns a bounded score, and lowly expressed genes with large relative changes can compete. This is exactly the difference seen in the simulation, where deviance chose genes with a median mean count of 0.46 and Pearson residuals 0.017.
:::

# Common mistakes
- Ranking genes by raw variance, which selects the most highly expressed genes rather than the most variable relative to noise.
- Running `flavor="seurat_v3"` on log-normalised data, or `flavor="seurat"` on raw counts; each flavour expects a specific input.
- Assuming the `min_mean` and `min_disp` cut-offs still apply when `n_top_genes` is given; they are ignored.
- Deleting unselected genes from the object, so that marker detection and differential expression later have only 2,000 genes.
- Running selection on several pooled samples without `batch_key`, so that genes differing between batches are selected and drive clusters apart.
- Keeping too few genes for a complex tissue, so that markers of small populations are lost.
- Letting mitochondrial, ribosomal, sex-linked or immunoglobulin variable genes drive the selection without deciding whether that is wanted.
- Treating disagreement between methods as failure, instead of checking markers and cluster stability.
- Not recording the method, number of genes and input layer.

# Exam technique
- Start any explanation with the mean-variance relationship; it is the reason every method exists.
- For calculations, compute expected values first (bin statistics, trend variance, $\mu = n_c n_g/n$ or $n_c\hat{\pi}$), then each term; give the "no-signal" benchmark (about 1 for standardised or residual variance, near 0 for deviance).
- Name the input each method needs: log-normalised for `seurat` and `cell_ranger`; counts for `seurat_v3`, Pearson residuals and deviance.
- When choosing a number of genes, give a number, a reason tied to the data and a check.
- In critique questions, look for: wrong input, `n_top_genes` with cut-offs, missing `batch_key`, deleted genes, missing markers.
- Key numbers: `n_bins=20`; `min_mean=0.0125`, `max_mean=3`, `min_disp=0.5`; `span=0.3`; clipping at $\sqrt{N}$; $\theta = 100$; typical selections of 2,000 or 4,000 genes; 1,000 to 5,000 as a robust range.

# Board notes
- This topic belongs to the University Data Science track's genomics unit and to applied single-cell work. It does not appear on A-level or TMUA specifications.
- The recommendations follow the *Single-cell Best Practices* chapter on feature selection (deviance with the top 4,000 genes) and Heumos et al. (2023); scanpy's flavours and defaults are from the scanpy documentation and source (version 1.13).
- In R and Bioconductor, OSCA's feature selection chapters model the variance of log-expression with a fitted trend (`scran::modelGeneVar`) or a Poisson-based technical trend (`modelGeneVarByPoisson`), and choose genes with `getTopHVGs`; scry provides `devianceFeatureSelection`.
- In Seurat, `FindVariableFeatures` uses the `vst` method (the basis of scanpy's `seurat_v3`) with 2,000 features by default; `SCTransform` selects genes by residual variance.
- University modules and data science apprenticeships usually examine this through notebooks and written justification rather than timed papers.

# Connections
- Single-cell normalisation: Pearson residuals and the shifted logarithm feed the methods here; the mean-variance relationship is the same idea.
- Single-cell dimensionality reduction: PCA runs on the selected genes; feature selection decides what the principal components can see.
- Single-cell clustering and annotation: cluster structure and marker detection depend on the selection; markers are then found using all genes.
- Single-cell quality control: mitochondrial and ribosomal fractions computed there inform which genes to exclude from selection.
- Data integration: batch-aware selection is the first defence against batch effects, not a substitute for integration.
- Statistics foundations: z-scores, robust statistics (median and MAD), likelihood, deviance and generalised linear models.

# Summary
- Feature selection keeps a few thousand informative genes for PCA and clustering, reducing noise and computation; the full gene set stays available.
- Variance rises with the mean, so a gene must be compared with the variance expected from noise at its own mean.
- `seurat` and `cell_ranger` z-score log dispersions within mean bins (mean and standard deviation, or median and MAD); with `n_top_genes`, cut-offs are ignored.
- `seurat_v3` fits a loess trend of variance against mean on counts, standardises, clips at $\sqrt{N}$ and ranks by standardised variance.
- Pearson residual variance ranks genes by departure from a negative binomial null with $\theta = 100$; it needs no trend and helps rare populations.
- Binomial deviance compares each gene with a constant-share null, needs only counts, and is the *Single-cell Best Practices* recommendation (top 4,000); with no overdispersion in its null, it favours highly expressed genes.
- Keep roughly 1,000 to 5,000 genes, use `batch_key` with several samples, decide about mitochondrial, ribosomal and other confounding genes, and check markers and stability.

# Sources
- Single-cell Best Practices online book (sc-best-practices.org), chapter "Feature selection": deviance computed with scry's `devianceFeatureSelection`, the top 4,000 genes stored as `highly_deviant`, and the `batch` argument for multiple batches.
- L. Heumos et al., "Best practices for single-cell analysis across modalities", *Nature Reviews Genetics* (2023), section on feature selection, free on PubMed Central.
- F. W. Townes, S. C. Hicks, M. J. Aryee and R. A. Irizarry, "Feature selection and dimension reduction for single-cell RNA-Seq based on a multinomial model", *Genome Biology* (2019).
- P.-L. Germain, A. Sonrel and M. D. Robinson, "pipeComp, a general framework for the evaluation of computational pipelines, reveals performant single cell RNA-seq preprocessing tools", *Genome Biology* (2020).
- J. Lause, P. Berens and D. Kobak, "Analytic Pearson residuals for normalization of single-cell RNA-seq UMI data", *Genome Biology* (2021).
- T. Stuart et al., "Comprehensive integration of single-cell data", *Cell* (2019), the variance-stabilising (vst) selection behind `seurat_v3`.
- R. Satija et al., "Spatial reconstruction of single-cell gene expression data", *Nature Biotechnology* (2015), and G. X. Y. Zheng et al., "Massively parallel digital transcriptional profiling of single cells", *Nature Communications* (2017), for the binned dispersion methods.
- Scanpy documentation and source (version 1.13): `sc.pp.highly_variable_genes` (flavours, `n_bins`, cut-offs, `span`, `batch_key`) and `sc.experimental.pp.highly_variable_genes`.
- *Orchestrating Single-Cell Analysis with Bioconductor* (OSCA), basic book chapter "Feature selection" and advanced book chapter "Feature selection, redux".
- M. D. Luecken and F. J. Theis, "Current best practices in single-cell RNA-seq analysis: a tutorial", *Molecular Systems Biology* (2019), section on feature selection.

# Retrieval
Q: Why is raw variance a poor way to rank genes?
A: Variance rises with the mean under sampling noise, so raw variance picks highly expressed genes rather than biologically variable ones.
Q: What is the dispersion of a gene?
A: Its variance divided by its mean (the Fano factor); 1 for pure Poisson noise.
Q: How does the seurat flavour normalise dispersions?
A: It z-scores log dispersions within 20 equal-width mean bins, using the bin's mean and standard deviation.
Q: How does cell_ranger differ from seurat?
A: Percentile-based bins and the median and MAD instead of the mean and standard deviation.
Q: What happens to min_mean and min_disp when n_top_genes is given?
A: They are ignored; the top genes by normalised dispersion are taken.
Q: Which input does seurat_v3 need, and what does it fit?
A: Raw counts; a loess trend (span 0.3) of log variance against log mean.
Q: At what value does seurat_v3 clip standardised counts?
A: √N, with N the number of cells.
Q: What does a gene with no biological variation score in Pearson residual variance?
A: About 1.
Q: Write the binomial deviance null model.
A: Each cell's count is Bin(n_c, π_g) with a constant share π_g = Σy / Σn.
Q: How many genes does the Single-cell Best Practices book keep with deviance?
A: The top 4,000.
Q: What does batch_key do in highly_variable_genes?
A: Selects genes within each batch and combines the results (by number of batches selecting a gene, or by median rank for seurat_v3), so batch-only differences are not selected.
Q: Name three kinds of gene often excluded from selection.
A: Mitochondrial, ribosomal protein, and sex-linked genes (also cell cycle, immunoglobulin or T cell receptor variable genes).

# Questions
::: q mcq d1 id=scfs-01 sec=1
Where does feature selection usually sit in a standard single-cell workflow?
- [ ] Before quality control
- [ ] Between quality control and normalisation
- [x] After normalisation and before PCA
- [ ] After clustering and before UMAP
- [ ] After differential expression
--- explanation
Genes are selected on normalised data (or counts, for count-based methods) so that PCA, the neighbour graph and clustering see informative genes only.
:::

::: q mcq d2 id=scfs-02 sec=1
Why does running PCA on all 30,000 genes usually separate cell types less well than running it on 2,000 selected genes?
- [ ] PCA cannot handle more than 2,000 genes.
- [x] The many uninformative genes add sampling noise that competes with the signal of a few hundred markers.
- [ ] Selected genes have larger means.
- [ ] Unselected genes are all mitochondrial.
- [ ] PCA on all genes removes cell types.
--- explanation
PCA follows variance, and thousands of noise genes together contribute a lot of it. In the lesson's simulation the silhouette fell from about 0.73 with 2,000 selected genes to 0.536 with all genes.
:::

::: q mcq d2 id=scfs-03 sec=1
After feature selection, which statement is correct?
- [ ] Unselected genes should be deleted from the AnnData object.
- [ ] Marker genes must be chosen from the selected genes only.
- [x] Selected genes are flagged in `adata.var`, and the full gene set remains available for marker detection and differential expression.
- [ ] Selection decides which genes are biologically important.
- [ ] Selection must be repeated before every plot.
--- explanation
Selection is for dimensionality reduction. Later steps use all genes, so flag rather than delete (or keep a full copy in `adata.raw`).
:::

::: q numeric d1 id=scfs-04 sec=2 answer=3 tol=0.001
A gene has mean count 1 and variance 3 across cells. What is its variance-to-mean ratio?
--- explanation
$3/1 =$ **3**, three times what Poisson sampling alone would give.
:::

::: q mcq d2 id=scfs-05 sec=2
Gene A has mean 9 and variance 9; gene B has mean 1 and variance 3. Which statement is correct?
- [ ] A is more informative because its variance is larger.
- [x] B is more informative: A's variance is exactly what Poisson noise predicts at its mean, while B's is three times that.
- [ ] Both are equally informative.
- [ ] Neither can be judged without a UMAP.
- [ ] A is more informative because its mean is larger.
--- explanation
Feature selection compares each gene's variance with the variance expected from noise at its own mean.
:::

::: q mcq d2 id=scfs-06 sec=3 kind=detail
How many mean bins does scanpy's `flavor="seurat"` use by default, and how are they formed?
- [ ] 10 bins from percentiles
- [x] 20 bins of equal width on the mean scale
- [ ] 50 bins of equal size
- [ ] 20 bins from percentiles
- [ ] One bin per cell type
--- explanation
`n_bins=20`, equal width. The `cell_ranger` flavour uses percentile-based bins instead.
:::

::: q mcq d2 id=scfs-07 sec=3 kind=detail
You call `sc.pp.highly_variable_genes(adata, flavor="seurat", n_top_genes=2000)`. What happens to `min_mean=0.0125`, `max_mean=3` and `min_disp=0.5`?
- [ ] They are applied before ranking.
- [ ] Only `min_mean` is applied.
- [x] They are all ignored; the top 2,000 genes by normalised dispersion are taken.
- [ ] They are doubled.
- [ ] An error is raised.
--- explanation
The documentation states that with `n_top_genes` set, the mean and dispersion cut-offs are ignored, so very lowly expressed genes can be ranked highly.
:::

::: q numeric d2 id=scfs-08 sec=3 answer=1.74 tol=0.01
Five genes in one bin have log dispersions $0.2, 0.4, 0.5, 0.6, 1.8$. Using the bin mean and standard deviation (with $n - 1$), what is the normalised dispersion of the gene with 1.8? Two decimal places.
--- explanation
Mean 0.7, variance $1.6/4 = 0.4$, standard deviation 0.632, so $(1.8 - 0.7)/0.632 \approx$ **1.74**.
:::

::: q mcq d2 id=scfs-09 sec=3
Why does the `cell_ranger` flavour use the median and MAD within each bin?
- [ ] They are faster to compute.
- [x] A very variable gene inflates the bin's standard deviation and hides itself; the median and MAD are barely affected.
- [ ] They work on raw counts.
- [ ] They remove batch effects.
- [ ] They select more genes.
--- explanation
In the lesson's example the same gene scored 1.74 with mean and standard deviation but 8.77 with median and scaled MAD.
:::

::: q mcq d1 id=scfs-10 sec=4 kind=detail
Which input and argument does `flavor="seurat_v3"` require in scanpy?
- [ ] Log-normalised data; no further argument
- [x] Raw counts (usually `layer="counts"`) and `n_top_genes`
- [ ] Pearson residuals and `theta`
- [ ] Scaled data and `n_bins`
- [ ] Raw counts and `min_disp`
--- explanation
It fits its trend to raw counts and ranks genes, so `n_top_genes` is mandatory. It also needs the scikit-misc package for the loess fit.
:::

::: q numeric d2 id=scfs-11 sec=4 answer=1.675 tol=0.005
Nine cells have counts $0, 1, 2, 7, 0, 2, 1, 3, 2$ for a gene, and the trend gives expected variance 2.5. With clipping at $\bar{x} + \hat{\sigma}\sqrt{N}$, what is the standardised variance $\sum z^2/(N - 1)$? Three decimal places.
--- explanation
Mean 2, $\hat{\sigma} \approx 1.581$, cap $\approx 6.743$, so 7 becomes 6.743. Squared deviations sum to about 33.5, and $33.5/(8 \times 2.5) \approx$ **1.675**.
:::

::: q mcq d2 id=scfs-12 sec=4
What is the purpose of clipping in the `seurat_v3` method?
- [ ] To remove zeros
- [ ] To make the data sparse
- [x] To stop a single cell with an extreme count from making a gene look highly variable
- [ ] To remove batch effects
- [ ] To select exactly 2,000 genes
--- explanation
Each count is capped so its standardised value is at most $\sqrt{N}$; the variance then reflects many cells, not one.
:::

::: q mcq d2 id=scfs-13 sec=5
Under the analytic Pearson residual model, what residual variance does a gene with no biological variation have, approximately?
- [ ] 0
- [x] 1
- [ ] Its mean
- [ ] $\theta$
- [ ] $\sqrt{N}$
--- explanation
Residuals are standardised by the model's standard deviation, so a gene that follows the null has residual variance near 1 whatever its mean.
:::

::: q mcq d2 id=scfs-14 sec=5 kind=detail
Which function selects genes by Pearson residual variance in scanpy?
- [ ] `sc.pp.highly_variable_genes(adata, flavor="pearson")`
- [x] `sc.experimental.pp.highly_variable_genes(adata, flavor="pearson_residuals", layer="counts")`
- [ ] `sc.pp.normalize_total(adata, flavor="pearson")`
- [ ] `sc.tl.pca(adata, residuals=True)`
- [ ] `sc.experimental.pp.normalize_pearson_residuals(adata, n_top_genes=2000)`
--- explanation
It lives in the experimental module, reads raw counts, and stores `residual_variances` in `adata.var`.
:::

::: q numeric d3 id=scfs-15 sec=6 answer=4.09 tol=0.01
Two cells have totals 10 and 30. A gene has counts 5 and 5. Compute its binomial deviance (natural logs) to two decimal places.
--- explanation
$\hat{\pi} = 10/40 = 0.25$, expected 2.5 and 7.5. Cell 1: $5\ln 2 + 5\ln(5/7.5) \approx 1.438$; cell 2: $5\ln(5/7.5) + 25\ln(25/22.5) \approx 0.607$. Deviance $2(1.438 + 0.607) \approx$ **4.09**.
:::

::: q mcq d2 id=scfs-16 sec=6 kind=detail
How many genes does the *Single-cell Best Practices* book keep with deviance-based selection, and which package computes the deviance?
- [ ] 2,000; scanpy
- [x] 4,000; scry (`devianceFeatureSelection`)
- [ ] 1,000; Seurat
- [ ] 5,000; scran
- [ ] 3,000; DESeq2
--- explanation
The book flags the top 4,000 as `highly_deviant`, computing deviance in R with scry.
:::

::: q mcq d3 id=scfs-17 sec=6
Why does binomial deviance tend to favour highly expressed genes?
- [ ] It is computed on log-normalised data.
- [ ] It ignores lowly expressed genes by design.
- [x] Its null has no overdispersion, so a small proportional change in a gene with many molecules produces a large departure in counts.
- [ ] It divides by the gene's mean.
- [ ] It uses a pseudo-count of 1.
--- explanation
The stretch problem shows that the Poisson-scaled excess from a 10% change in share grows like $0.01\mu$, without limit, whereas with $\theta = 100$ it levels off.
:::

::: q mcq d2 id=scfs-18 sec=7
You expect a rare population of about 40 cells in a complex tissue with many cell types. Which plan is best?
- [ ] Keep 250 genes to reduce noise.
- [x] Keep a generous number (for example 3,000 to 4,000), check that known markers of the rare population are selected, and compare results with another number.
- [ ] Skip feature selection.
- [ ] Select only mitochondrial genes.
- [ ] Use raw variance.
--- explanation
More populations need more markers, and a rare population's markers must survive the cut. Checking robustness across numbers is good practice.
:::

::: q mcq d2 id=scfs-19 sec=7 kind=detail
Which kind of gene is commonly excluded from feature selection in immunology analyses because it splits one population into many clone-specific clusters?
- [ ] Housekeeping genes
- [ ] Haemoglobin genes
- [x] Immunoglobulin and T cell receptor variable genes
- [ ] Long non-coding RNAs
- [ ] Transcription factors
--- explanation
These vary clone by clone. Mitochondrial, ribosomal, sex-linked and cell cycle genes are other common candidates, each excluded only when their variation is not what you want to describe.
:::

::: q mcq d2 id=scfs-20 sec=8
In the lesson's batch test, 100 genes received extra counts in one batch only. What did `batch_key` change?
- [ ] Nothing; all 100 were still selected.
- [ ] It removed all markers.
- [x] The number of artefact genes selected fell from 95 (seurat) and 91 (seurat_v3) to 6 with either flavour.
- [ ] It doubled the number of selected genes.
- [ ] It selected only genes present in one batch.
--- explanation
Within each batch the artefact genes are not variable, so batch-aware ranking no longer picks them. Most markers were kept in every run.
:::

::: q mcq d3 id=scfs-21 sec=8
A cell type is present in only one of four batches. What risk does batch-aware selection carry for it?
- [ ] Its cells are removed.
- [x] Its markers are variable in only one batch, so ranking first by the number of batches selecting a gene (as `seurat` and `cell_ranger` do) can push them below the cut.
- [ ] Its markers are counted four times.
- [ ] It becomes a doublet cluster.
- [ ] None; batch-aware selection always helps.
--- explanation
Check that markers of batch-specific populations survive, and consider more genes or a different approach if they do not.
:::

::: q mcq d2 id=scfs-22 sec=9
Two selection methods share only 20% of their genes, but both include every known marker and give the same clusters. What is the best conclusion?
- [ ] One method must be wrong.
- [x] The disagreement is mostly among weakly variable genes near the cut-off, which matter little; the analysis is robust to the choice.
- [ ] Both methods failed.
- [ ] The dataset has no structure.
- [ ] Use the union of both selections, always.
--- explanation
In the lesson's simulation, overlaps were often low while marker recovery and separation were similar. Judge selections by markers and stability.
:::

::: q mcq d2 id=scfs-23 sec=9
In the lesson's simulation, how did 2,000 random genes compare with all genes and with a trend-based selection?
- [x] Random 2,000 separated cell types worst (0.298), all genes did better (0.536), and selected genes best (about 0.73).
- [ ] Random genes did best.
- [ ] All three were equal.
- [ ] All genes did worst.
- [ ] Random and selected genes were equal.
--- explanation
Random genes are mostly noise and miss many markers; all genes include the markers but also the noise; selection keeps markers and drops noise.
:::

::: q mcq d3 id=scfs-24 sec=10
Which line in a notebook is wrong?
- [ ] `adata.layers["counts"] = adata.X.copy()` before normalising
- [ ] `sc.pp.highly_variable_genes(adata, flavor="cell_ranger", n_top_genes=2000)` on log-normalised `adata.X`
- [x] `sc.pp.highly_variable_genes(adata, flavor="seurat_v3", n_top_genes=2000)` run after `sc.pp.log1p(adata)` with no `layer` argument
- [ ] `sc.pp.pca(adata, mask_var="highly_variable")`
- [ ] `adata.uns["feature_selection"] = {"flavor": "seurat_v3"}`
--- explanation
`seurat_v3` expects counts; without `layer="counts"` it reads the log-normalised `adata.X`. The other lines are correct practice.
:::

::: q written d2 id=scfs-25 sec=2 marks=4
Explain why single-cell feature selection cannot simply keep the genes with the largest variance. Use a numerical example with two genes, and describe two ways that methods estimate the variance expected from noise.
--- markscheme
- B1 States that under sampling noise variance rises with the mean (Poisson variance equals the mean).
- M1 Gives a two-gene example where the higher-variance gene has a variance-to-mean ratio near 1 and the other a ratio well above 1.
- A1 Concludes the second gene is more informative.
- B1 Describes empirical trends from other genes (bins or loess) and model-based nulls (Pearson residuals or deviance).
--- model
Counting molecules introduces sampling noise whose variance grows with the mean: for Poisson counts it equals the mean. So a highly expressed gene with no biological variation can have a larger variance than a lowly expressed marker. For example, gene A with mean 9 and variance 9 has a ratio of 1, exactly what noise predicts, while gene B with mean 1 and variance 3 has a ratio of 3, so B varies beyond noise and is the informative one, although raw variance ranks A first. Methods estimate the noise variance either empirically, by comparing each gene with genes of similar mean (`seurat` and `cell_ranger` use bins; `seurat_v3` fits a loess trend), or from a model with no biological variation (analytic Pearson residuals with $\theta = 100$, or binomial deviance with a constant-share null), ranking genes by their departure.
--- explanation
Every method in this lesson is a different answer to "variable compared with what?".
:::

::: q written d3 id=scfs-26 sec=8 marks=5
You have six samples from three donors, processed on two days. Describe a feature selection procedure, including the method, input, number of genes, handling of samples, genes you would consider excluding, and two checks you would carry out.
--- markscheme
- B1 Names a method with the correct input (for example `seurat_v3` on raw counts, Pearson residuals on counts, or deviance on counts).
- B1 Gives a number of genes with a reason (for example 2,000 to 4,000, more for a complex tissue).
- M1 Uses `batch_key` (sample or day) so batch-only differences are not selected, and notes the risk for batch-specific populations.
- B1 Discusses excluding mitochondrial, ribosomal or sex-linked genes (donors of different sex), with a reason.
- A1 Gives two checks: known markers present, mean-variance plot, or cluster stability across methods or gene numbers.
--- model
Keep raw counts in a layer and normalise with the shifted logarithm. Select 3,000 genes with `flavor="seurat_v3"` on `layer="counts"` with `batch_key="sample"`, so that genes are judged within each sample and genes differing only between samples or days are not chosen. Because donors may differ in sex, exclude `XIST` and Y-chromosome genes from the selection, and exclude mitochondrial genes so that residual quality differences do not drive components; record these choices. Flag rather than delete genes, and run PCA with `mask_var="highly_variable"`. Check that canonical markers for the tissue's expected populations are selected (in particular any population present in only one sample), and compare clusters with a 2,000-gene or Pearson residual selection using the adjusted Rand index; if conclusions change, report it.
--- explanation
Strong answers connect each decision to a property of the data: batches, donors, complexity, and the populations of interest.
:::

::: q written d3 id=scfs-27 sec=6 marks=4
Compute the binomial deviance of a gene with counts $(1, 9)$ in two cells with totals 10 and 30, showing each term. Then explain in one or two sentences what a deviance near zero would mean.
--- markscheme
- B1 $\hat{\pi} = 0.25$, expected counts 2.5 and 7.5.
- M1 Writes the four terms $1\ln(1/2.5)$, $9\ln(9/7.5)$, $9\ln(9/7.5)$, $21\ln(21/22.5)$.
- A1 Deviance $\approx 1.83$.
- B1 A deviance near zero means the gene keeps an almost constant share of each cell's counts, so it carries no information to separate cells.
--- model
$\hat{\pi} = 10/40 = 0.25$, so expected counts are 2.5 and 7.5. Cell 1: $1\ln(1/2.5) + 9\ln(9/7.5) = -0.916 + 1.641 = 0.725$. Cell 2: $9\ln(9/7.5) + 21\ln(21/22.5) = 1.641 - 1.449 = 0.192$. Deviance $= 2(0.725 + 0.192) \approx 1.83$. A deviance near zero means the observed counts are close to those expected if the gene took the same share of every cell's counts: its variation is consistent with sampling, so it would not be selected.
--- explanation
The convention $0 \log 0 = 0$ handles zero counts; the second part of each term accounts for the cell's other counts.
:::

::: q mcq d2 id=scfs-28 sec=11
In a calculation question you are asked to state the "no-signal benchmark" for your answer. Which pair is correct for a gene with no biological variation?
- [ ] Standardised variance about 0; binomial deviance about 1
- [x] Standardised (or Pearson residual) variance about 1; binomial deviance near 0
- [ ] Standardised variance equal to the mean; deviance equal to the mean
- [ ] Both about $\sqrt{N}$
- [ ] Both exactly 0
--- explanation
Standardised and residual variances are scaled by the noise expected at the gene's mean, so noise alone gives about 1. Deviance measures departure from a constant share, so a gene that follows the null scores near 0. Stating the benchmark shows the examiner you understand what the number means.
:::
