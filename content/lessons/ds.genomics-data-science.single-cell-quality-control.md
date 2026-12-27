---
id: ds.genomics-data-science.single-cell-quality-control
title: Single-cell quality control
version: 1
updated: 2026-12-27
minutes: 110
---
# Objectives
- Explain what can go wrong inside a droplet (empty droplets, ambient RNA, damaged cells, doublets) and how each problem shows up in the data.
- Compute and interpret the core quality metrics: total counts, number of genes detected, mitochondrial fraction, and the supporting metrics (ribosomal and haemoglobin fractions, top-gene concentration).
- Read the standard QC plots: the barcode rank ("knee") plot, metric distributions, and the counts-versus-genes scatter coloured by mitochondrial fraction.
- Choose thresholds deliberately, comparing fixed cut-offs with adaptive median absolute deviation (MAD) rules, and explain the trade-off between keeping noise and losing real biology.
- Describe how doublets and ambient RNA are detected and corrected, and where these steps sit in the workflow.
- Write a reproducible QC pass in scanpy on public data, and report what was removed and why.

# Prerequisites
- What an AnnData object is: a cells × genes count matrix (`adata.X`) with per-cell annotations (`adata.obs`) and per-gene annotations (`adata.var`).
- Basic Python with pandas and NumPy, and the idea of a median and a percentile.
- An outline of droplet-based single-cell RNA sequencing: cells are captured in droplets with a barcoded bead, transcripts are tagged with a cell barcode and a unique molecular identifier (UMI), and reads are counted per gene per barcode.

# Why quality control comes first
Every later step of a single-cell analysis assumes that each column of the count matrix is one healthy cell. Normalisation assumes differences in total counts reflect sampling depth, not damage. Feature selection assumes variable genes reflect biology, not leaked mitochondrial transcripts. Clustering assumes groups of cells share a state, not a shared artefact. If low-quality barcodes stay in, they break every one of these assumptions, and they do it quietly: damaged cells and doublets form clusters of their own that look exactly like new cell types.

So quality control (QC) is not housekeeping. It is the first analytical decision, and it changes what you will find. Two analysts who filter the same data differently can report different numbers of clusters, different marker genes and different conclusions. That is why good papers report their QC thresholds, and why reviewers ask about them.

There is also a cost in the other direction. Filtering too hard throws away real biology. Some genuine cell types have low RNA content (neutrophils, for example), some have naturally high mitochondrial activity (cardiomyocytes and other metabolically active cells), and stressed or dying cells can be the very thing a study is about. A threshold copied from a tutorial on blood cells can remove an entire population from a tissue sample.

The working principle used by the *Single-cell Best Practices* book and most current pipelines is therefore:

> Be **permissive** at first, remove only what is clearly not a usable cell, and revisit the filtering once you can see clusters.

This lesson teaches you to recognise the failure modes, measure them, choose thresholds with reasons, and record what you did so that someone else can reproduce it. All examples use public data or simulation.

Pause and predict: a cluster appears in your UMAP whose top marker genes are almost all mitochondrial (names starting `MT-`). Is it more likely to be a new cell type or an artefact? What would you check first?

# What can go wrong inside a droplet
Droplet methods load cells so that most droplets contain no cell, a few contain one, and very few contain two. This keeps doublets rare, but it means most barcodes are empty. Each barcode in the raw output falls into one of these groups.

**Empty droplets.** A droplet with a bead but no cell still captures some RNA: free-floating transcripts in the suspension, released by cells that lysed during preparation. This background is called **ambient RNA** or the "soup". An empty droplet therefore has a small number of counts, with a profile that looks like an average of the cells in the sample. Raw matrices contain hundreds of thousands of such barcodes.

**Healthy single cells.** One intact cell, lysed inside the droplet, contributes thousands of UMIs spread over hundreds to thousands of genes, plus a small amount of ambient RNA.

**Damaged or dying cells.** If the cell membrane was broken before capture, cytoplasmic mRNA leaks out into the soup, while transcripts inside mitochondria (which have their own membranes) tend to be retained. The barcode then shows **low total counts**, **few genes**, and a **high fraction of mitochondrial reads**. This combination is the classic signature of a broken cell.

**Doublets (and multiplets).** Two cells in one droplet share a barcode. Their transcripts are added together, so a doublet tends to show **higher than usual counts and genes**, and, if the two cells are of different types, **marker genes of both types at once**. A doublet of a T cell and a monocyte expresses both `CD3E` and `CD14`, which no real cell does.

**Cells contaminated by ambient RNA.** Every real cell also picks up some soup. When the soup is dominated by a very abundant transcript (haemoglobin from lysed red blood cells is the classic case), cells of every type appear to express it at a low level. This blurs marker genes and can create false "intermediate" states.

The QC problem is to separate the second group from the others, and to clean the second group of soup.

| Barcode type | Total counts | Genes detected | Mitochondrial fraction | Other signs |
|---|---|---|---|---|
| Empty droplet | very low | very low | variable | profile resembles the average soup |
| Healthy cell | typical | typical | low to moderate | coherent marker genes |
| Damaged cell | low | low | **high** | few cytoplasmic transcripts |
| Doublet | **high** | **high** | typical | markers of two types |

Notice that no single metric separates all groups. Low counts flag both empty droplets and damaged cells; high counts flag doublets but also large, transcriptionally active cells. This is why QC always looks at metrics **jointly**.

# The core QC metrics
Three numbers per cell do most of the work. In scanpy they are computed by `sc.pp.calculate_qc_metrics` and stored in `adata.obs`.

**Total counts** (`total_counts`): the number of UMIs detected for the barcode, summed over all genes. It measures how much RNA was captured. Because the distribution is strongly right-skewed, it is usually examined on a log scale (`log1p_total_counts`).

**Number of genes detected** (`n_genes_by_counts`): how many genes have at least one count. It measures the complexity of the library. Counts and genes are strongly correlated, because capturing more molecules tends to reveal more genes; a barcode far from the usual relationship is suspicious.

**Mitochondrial fraction** (`pct_counts_mt`): the percentage of the barcode's counts that come from genes encoded in the mitochondrial genome. In human data these genes have names beginning `MT-` (for example `MT-CO1`, `MT-ND4`); in mouse data the prefix is `mt-`. A high value suggests cytoplasmic RNA was lost, which is the signature of a damaged cell.

For a cell with total counts $T$ and mitochondrial counts $M$, the fraction is $100 \times M / T$. A cell with 3,000 UMIs of which 450 are mitochondrial has a fraction of 15%.

Three supporting metrics are commonly added.

- **Ribosomal fraction** (genes starting `RPS` or `RPL` in human). Ribosomal protein genes are highly expressed in almost every cell. Their fraction varies with cell type and state, so it is more often used to understand clusters than to filter.
- **Haemoglobin fraction** (genes such as `HBA1`, `HBA2`, `HBB`). In tissues and blood, a haemoglobin signal in non-erythroid cells points to red blood cell contamination or ambient haemoglobin RNA.
- **Top-gene concentration** (`pct_counts_in_top_20_genes`): the percentage of the cell's counts taken by its 20 most expressed genes. A very high value means the library is dominated by a few transcripts, which suggests low complexity.

Here is the scanpy code that adds all of these to the public PBMC 3k dataset. It follows the *Single-cell Best Practices* chapter on quality control.

```python
import numpy as np
import pandas as pd
import scanpy as sc

adata = sc.datasets.pbmc3k()          # public 10x Genomics data, about 2,700 cells
adata.var_names_make_unique()

adata.var["mt"] = adata.var_names.str.startswith("MT-")
adata.var["ribo"] = adata.var_names.str.startswith(("RPS", "RPL"))
adata.var["hb"] = adata.var_names.str.contains("^HB[^(P)]")   # haemoglobin genes, excluding HBP

sc.pp.calculate_qc_metrics(
    adata, qc_vars=["mt", "ribo", "hb"], percent_top=[20], log1p=True, inplace=True
)
adata.obs[["total_counts", "n_genes_by_counts", "pct_counts_mt", "pct_counts_in_top_20_genes"]].describe()
```

The `qc_vars` argument tells scanpy which boolean columns of `adata.var` define gene groups; it then adds `pct_counts_mt`, `pct_counts_ribo` and `pct_counts_hb` to `adata.obs`. The regular expression `^HB[^(P)]` matches names starting with `HB` whose third character is not `P` or a bracket, so it keeps haemoglobin genes and excludes `HBP1`, which is unrelated.

Before choosing any thresholds, always check what the gene names look like. If the matrix uses Ensembl identifiers (`ENSG…`) instead of symbols, `startswith("MT-")` will match nothing and every cell will show a mitochondrial fraction of zero, which silently disables the filter.

# Reading the QC plots
Numbers become decisions through plots. Four views are standard.

**The barcode rank plot.** Sort all barcodes by total counts, from highest to lowest, and plot $\log_{10}$(counts) against $\log_{10}$(rank). Real cells form a high plateau on the left; empty droplets form a long low tail on the right; between them is a steep drop called the **knee** (or cliff). The number of barcodes before the drop is a rough estimate of how many cells were captured. Cell-calling algorithms (Cell Ranger's, or `EmptyDrops` from the DropletUtils package) start from this picture but go further, as the section on ambient RNA explains.

::: viz plot x=0:5 y=0:5 | A sketch of a barcode rank plot: $\log_{10}$ UMIs against $\log_{10}$ rank. Move t, the counts threshold (in $\log_{10}$ UMIs). Where the horizontal line crosses the curve is where cells stop being kept. A threshold on the cliff is defensible; one on the plateau throws away real cells, and one in the tail keeps empty droplets.
y = 3.9 - 2.4/(1 + exp(-7*(x - 3.45))) - 0.15*x
cut = t
param t = 2.6 [1, 4.5]
:::

**Distributions of each metric.** Histograms or violin plots of `log1p_total_counts`, `log1p_n_genes_by_counts` and `pct_counts_mt`, drawn **per sample**. A healthy sample shows a single main peak for counts and genes, often with a small low shoulder of poor barcodes, and a mitochondrial distribution with a long right tail. Two clear peaks in counts can mean a mixture of cell types with very different RNA content, which is biology, not a reason to cut between them.

**Counts versus genes, coloured by mitochondrial fraction.** This joint plot is the most informative single view. Healthy cells lie along a tight curving band. Damaged cells sit at the bottom left, with low counts, low genes and bright colour (high mitochondrial fraction). Doublets tend to sit at the top right. Points that lie well below the band (many counts but few genes) are dominated by a handful of transcripts.

```python
sc.pl.violin(adata, ["n_genes_by_counts", "total_counts", "pct_counts_mt"], jitter=0.4, multi_panel=True)
sc.pl.scatter(adata, "total_counts", "n_genes_by_counts", color="pct_counts_mt")
```

**Metrics on the embedding.** After a first clustering, colour the UMAP by each QC metric. A cluster that lights up for mitochondrial fraction, or that has unusually low counts, or that sits between two large clusters with a high doublet score, is a candidate artefact. This is the "revisit" step of permissive QC.

A good habit is to write one sentence per plot describing what you see before deciding anything: "Sample 2 has a second peak at low counts with high mitochondrial fraction; sample 1 does not." That sentence becomes the justification in your methods.

# Choosing thresholds: fixed cut-offs and MAD rules
There are two families of rule, and both are in common use.

**Fixed thresholds** apply the same numbers to every cell. The classic scanpy and Seurat PBMC 3k tutorials remove cells with fewer than 200 genes, cells with 2,500 or more genes (as likely doublets), and cells with 5% or more mitochondrial counts, and they drop genes detected in fewer than 3 cells. These numbers were chosen by looking at that dataset. They are reasonable for those peripheral blood cells and can be wrong elsewhere: a tissue with large, active cells may have most healthy cells above 2,500 genes, and a heart or kidney sample can have healthy cells with mitochondrial fractions well above 5%.

**Adaptive thresholds** let each sample define its own cut-offs from its distribution. The robust choice is the **median absolute deviation (MAD)**:

$$\text{MAD} = \operatorname{median}\big(|x_i - \operatorname{median}(x)|\big).$$

A cell is flagged as an outlier on a metric if it lies more than $k$ MADs from the median, on either side or on the side that matters. The median and MAD are used rather than the mean and standard deviation because they are barely moved by the outliers you are trying to find: a few doublets with enormous counts would inflate a standard deviation and hide themselves, but they hardly change a median.

A worked example. Suppose seven cells have mitochondrial fractions $2, 3, 3, 4, 5, 8, 20$ (percent). The median is 4. The absolute deviations are $2, 1, 1, 0, 1, 4, 16$; sorted, $0, 1, 1, 1, 2, 4, 16$, with median 1. So MAD $= 1$. With $k = 3$ the upper limit is $4 + 3 = 7$, and the cells at 8% and 20% are flagged. The mean of the same values is about 6.4 and the standard deviation about 6.3, so a "mean plus 3 standard deviations" rule would flag nothing at all: the 20% cell has inflated the spread enough to hide itself.

The *Single-cell Best Practices* book uses this approach as a permissive default:

- flag cells more than **5 MADs** from the median on `log1p_total_counts`, `log1p_n_genes_by_counts` or `pct_counts_in_top_20_genes`;
- flag cells more than **3 MADs** above the median on `pct_counts_mt`, **or** with `pct_counts_mt` above **8%**;
- remove cells flagged by either rule.

```python
from scipy.stats import median_abs_deviation

def is_outlier(adata, metric: str, nmads: int):
    M = adata.obs[metric]
    med, mad = np.median(M), median_abs_deviation(M)
    return (M < med - nmads * mad) | (M > med + nmads * mad)

adata.obs["outlier"] = (
    is_outlier(adata, "log1p_total_counts", 5)
    | is_outlier(adata, "log1p_n_genes_by_counts", 5)
    | is_outlier(adata, "pct_counts_in_top_20_genes", 5)
)
adata.obs["mt_outlier"] = is_outlier(adata, "pct_counts_mt", 3) | (adata.obs["pct_counts_mt"] > 8)
print(adata.obs[["outlier", "mt_outlier"]].value_counts())

adata = adata[(~adata.obs.outlier) & (~adata.obs.mt_outlier)].copy()
```

Two details make this work. First, the count metrics are tested on the **log** scale, where their distributions are roughly symmetric, so "5 MADs either side" is sensible. Second, the mitochondrial rule only removes cells on the **high** side in spirit: a symmetric test can flag cells with unusually low mitochondrial fraction too, which is usually harmless, and the fixed 8% cap catches samples where the whole distribution has drifted upwards.

How strict is "5 MADs"? For a normally distributed metric, the MAD is about $0.6745\sigma$, so 5 MADs is about $3.4\sigma$ and 3 MADs is about $2.0\sigma$. On a perfectly normal metric, a 5-MAD rule flags well under 0.1% of cells and a 3-MAD rule about 4%. Real metrics have heavier tails than this, which is exactly the point: the flagged cells are the ones in the tails.

::: viz distribution dist=normal mu=0 sigma=1 a=-3.37 b=3.37 | A normally distributed QC metric in units of its standard deviation. The shaded range is median ± 5 MADs ≈ ±3.37σ. Change a and b to ±2.02 to see a 3-MAD rule, and compare how much is kept.
:::

**Apply thresholds per sample.** Different samples, lanes or donors differ in sequencing depth and quality. A single threshold across a combined dataset will cut too much from a shallow sample and too little from a deep one. Compute MAD rules within each sample, then combine.

**Record everything.** Keep the flags as columns in `adata.obs` before subsetting, and save the counts removed per sample per rule. A table like "sample 1: 2,741 barcodes, 63 removed for counts or genes, 41 for mitochondrial fraction, 2,637 kept" belongs in every report.

# Doublets
Doublets are a different kind of problem from damaged cells. They are not low quality in the usual sense: they often have excellent counts. They are simply not single cells, and they can masquerade as transitional states or rare types between two real populations.

**How common are they?** The doublet rate grows with the number of cells loaded, roughly in proportion. 10x Genomics guidance for its Chromium chips is on the order of 0.8% per 1,000 cells recovered, so a channel that recovers 10,000 cells has several per cent doublets. Experiments that super-load channels to save cost accept many more.

**Homotypic and heterotypic.** A doublet of two cells of the same type (homotypic) looks like a single larger cell of that type and is almost impossible to detect, but it also does little harm. A doublet of two different types (heterotypic) is the dangerous kind, and it is the kind detection methods find. If cells of two types are present in proportions $p$ and $1 - p$ and doublets form at random, the fraction of doublets that are heterotypic is $1 - p^2 - (1-p)^2 = 2p(1-p)$. With proportions 0.3 and 0.7 that is $0.42$: fewer than half of the doublets are even detectable in principle.

**Why count thresholds are not enough.** An upper limit on counts or genes (like the tutorial's 2,500 genes) removes some doublets, but doublets of two small cells may have ordinary counts, and large single cells may exceed the limit. Dedicated methods do better.

**Simulation-based detection.** Tools such as Scrublet, scDblFinder and DoubletFinder all use the same idea:

1. Create **artificial doublets** by adding together the profiles of randomly chosen pairs of real barcodes.
2. Embed real and artificial profiles together (after normalisation and PCA).
3. For each real cell, measure how many of its nearest neighbours are artificial doublets. A cell that lives among simulated doublets is probably a doublet itself; this gives a **doublet score**.
4. Choose a score threshold, either automatically or by the expected doublet rate.

```python
sc.pp.scrublet(adata, batch_key="sample")   # adds obs["doublet_score"] and obs["predicted_doublet"]
adata.obs["predicted_doublet"].value_counts()
```

Run doublet detection **per sample** (that is what `batch_key` does), because doublets can only form between cells captured in the same channel. Then check: predicted doublets should be scattered between clusters or form small clusters co-expressing markers of two large populations. If a whole biological cluster is flagged, look harder before removing it.

Experimental designs can also catch doublets directly. When cells from several donors are pooled in one channel, droplets containing genotypes from two donors are certainly doublets; demultiplexing tools based on genetic variants or on hashtag antibodies use this.

# Ambient RNA and empty droplets
**Calling cells.** The simplest cell call is a counts threshold at the knee of the barcode rank plot. Its weakness is that small cells, or cells with little RNA, can fall below the knee and be lost. `EmptyDrops` (Lun and colleagues, 2019) improves on this: it estimates the ambient profile from barcodes with very low counts, then tests each remaining barcode for whether its expression profile differs significantly from the ambient one. A barcode that is low in counts but clearly not soup is kept. Cell Ranger's current cell-calling step uses a similar idea. In practice you usually start from the filtered matrix produced by the pipeline, but it is worth knowing that the raw matrix exists and contains the information needed to estimate the soup.

**Correcting contamination.** Even after cell calling, every cell contains some ambient RNA. Three widely used tools estimate and remove it:

- **SoupX** estimates the soup profile from empty droplets and the contamination fraction from genes that should be absent in certain cells (for example haemoglobin genes in non-erythroid cells), then subtracts the expected contamination.
- **DecontX** (in the celda package) models each cell as a mixture of its own population's profile and contamination from other populations, without needing empty droplets.
- **CellBender** uses a deep generative model on the raw matrix to separate cell signal from background noise and to call cells at the same time.

When is correction worth it? Look for signs: marker genes of an abundant population (such as haemoglobin, or immunoglobulin genes from plasma cells) detected at low levels in every cluster; high `pct_counts_hb` in non-erythroid clusters; or "intermediate" clusters that disappear when the dominant transcripts are removed. Ambient correction changes the count matrix, so it is done before normalisation, and the original counts should be kept in a layer.

**Order of operations.** A typical order is: cell calling (from the pipeline or EmptyDrops), ambient correction if needed, QC metric filtering, doublet detection, then normalisation. Doublet detection needs reasonably clean cells to simulate from, so it comes after removing obvious low-quality barcodes, but its results should be reviewed together with the clusters.

# Filtering genes
QC also removes genes that carry no information. A gene detected in only one or two cells in the whole dataset cannot contribute to clustering or differential expression, but it does add noise and memory.

The common rule is to keep genes detected in at least a small number of cells, for example `sc.pp.filter_genes(adata, min_cells=3)` in the PBMC 3k tutorial. The *Single-cell Best Practices* chapter uses a threshold of 20 cells, and suggests setting it with the smallest cluster you care about in mind: a gene that marks a population of 30 cells should survive the filter.

Mitochondrial genes are sometimes removed from the matrix **after** filtering cells, so that they do not dominate highly variable gene selection. Ribosomal genes are usually kept, because their levels carry biological meaning, but some analyses exclude them from feature selection. These choices belong to the next lessons (normalisation and feature selection); at the QC stage you only need to compute their fractions.

Pause and predict: a study wants to find a rare cell population expected to make up 0.5% of 6,000 cells. What minimum-cells threshold for gene filtering would be dangerous, and why?

# When biology looks like bad quality
The hardest part of QC is not computing metrics but recognising when a "bad-looking" cell is real. Here are the common traps.

**High mitochondrial fraction can be biological.** Cardiomyocytes, hepatocytes, kidney tubule cells and other metabolically active cells carry many mitochondria and can have healthy mitochondrial fractions far above 5% or even 8%. In such tissues, use adaptive thresholds per sample and inspect which clusters the removed cells come from. If a whole cell type disappears after filtering, the threshold is wrong, not the cells.

**Low counts can be biological.** Neutrophils, some granulocytes and resting lymphocytes have little RNA. Platelets are tiny. These cells sit near the low end of the counts distribution and are easily lost to a fixed lower cut-off.

**High counts can be biological.** Large cells, cycling cells (which roughly double their contents before dividing) and very active secretory cells can exceed an upper limit set for small blood cells. A fixed "fewer than 2,500 genes" rule can remove most of the dividing cells in a tissue.

**Stress and dissociation signatures.** Enzymatic dissociation at 37 °C induces immediate early genes such as `FOS`, `JUN` and heat-shock genes. Cells showing this signature are not damaged in the QC sense; they are responding to the protocol. This is usually handled by noting it, comparing samples prepared the same way, or using cold dissociation protocols, rather than by filtering.

**Dying cells as the subject.** In a study of apoptosis or tissue injury, cells with rising mitochondrial fraction may be the biology of interest. Then QC should remove only clearly empty or broken barcodes and leave the gradient intact.

The safeguard against all of these is the same: **after filtering, check which clusters lost cells**. If the losses are spread thinly across all clusters, the filter removed noise. If they are concentrated in one population, ask whether that population is real.

```python
# Before subsetting: how many flagged cells does each cluster lose?
adata.obs["qc_fail"] = adata.obs.outlier | adata.obs.mt_outlier
pd.crosstab(adata.obs["leiden"], adata.obs["qc_fail"], normalize="index")
```

(This needs a provisional clustering computed on all cells, which is exactly the permissive workflow: cluster first, inspect, then filter with knowledge.)

# A reproducible QC workflow
Here is the whole procedure in order, as you would run it on a new public dataset.

::: viz steps | The QC workflow, step by step. Each step names what you compute and what you decide.
**1. Load and check identifiers.** Load the filtered matrix (or the raw one if you will call cells yourself). Check that gene names are symbols, make them unique, and confirm the mitochondrial prefix (`MT-` human, `mt-` mouse).
--- step
**2. Compute metrics.** Flag mitochondrial, ribosomal and haemoglobin genes in `adata.var`, then run `sc.pp.calculate_qc_metrics(..., qc_vars=[...], percent_top=[20], log1p=True)`.
--- step
**3. Plot, per sample.** Violin plots of counts, genes and mitochondrial fraction; the counts-versus-genes scatter coloured by mitochondrial fraction; the barcode rank plot if you have the raw matrix. Write one sentence per plot.
--- step
**4. Flag outliers, do not delete yet.** Add boolean columns: 5-MAD outliers on log counts, log genes and top-20 concentration; 3-MAD or above-8% mitochondrial outliers. Compute them within each sample.
--- step
**5. Detect doublets per sample.** Run Scrublet or scDblFinder with the sample as the batch, and store the score and the call.
--- step
**6. Provisional clustering and review.** Normalise, select features, cluster and embed all cells. Colour by every QC flag. Check which clusters lose cells and whether any cluster is defined by mitochondrial genes or by two sets of markers.
--- step
**7. Filter and record.** Remove flagged cells (adjusting thresholds if step 6 showed real biology being lost), filter genes detected in too few cells, and save a table of what was removed per sample per rule. Keep raw counts in a layer.
:::

The most common reproducibility failure in QC is not a wrong threshold but an unrecorded one. Put every threshold in one place at the top of the notebook, as named constants, and print the removal table at the end.

```python
QC = dict(nmads_counts=5, nmads_mt=3, mt_cap=8.0, min_cells_per_gene=20)

before = adata.obs.groupby("sample").size()
# ... flagging as above, using QC[...] ...
after = adata.obs.loc[~adata.obs.qc_fail].groupby("sample").size()
print(pd.DataFrame({"before": before, "after": after, "removed": before - after}))
```

# Reporting QC and judging someone else's
A methods section should let a reader repeat your filtering exactly. It should state:

- the starting matrix (filtered or raw, and the cell-calling method);
- the metrics used and how gene groups were defined (prefixes, gene lists);
- every threshold, whether it was fixed or adaptive, and whether it was applied per sample;
- the doublet method and its settings;
- any ambient RNA correction;
- how many cells were removed by each rule, per sample, and how many remained.

When you read a paper or review a colleague's analysis, ask the reverse questions. Were thresholds copied from a tutorial on a different tissue? Was the mitochondrial filter applied with the right prefix for the species? Were doublets detected per channel? Did any reported "novel" population coincide with high mitochondrial fraction, low counts, or high doublet scores? Did the authors check which clusters lost cells?

These questions are not pedantry. Several published "new cell states" have later been explained as damaged cells or doublets, and the cheapest time to catch that is at QC.

# How this is assessed, and what good looks like
In a university module or an apprenticeship assessment on single-cell analysis, QC is usually assessed through a notebook or report rather than an exam, and the marks go to judgement, not code.

**Type 1: justify a threshold.** You are given QC plots and asked to choose and defend thresholds. Strong answers refer to the plots, compare fixed and adaptive options, and say what biology could be lost.

**Type 2: diagnose a suspicious cluster.** You are shown a UMAP and marker list. Strong answers check mitochondrial fraction, counts, doublet scores and co-expression of incompatible markers before calling a cluster novel.

**Type 3: critique a pipeline.** You are given someone's QC code. Strong answers spot missing per-sample handling, wrong species prefixes, thresholds on the raw rather than log scale, filtering before recording, or doublet detection run on the combined data.

**Type 4: compute.** Short calculations of mitochondrial fraction, MAD-based limits, expected doublet rates and heterotypic fractions, as in this lesson's questions.

The habit that earns marks throughout is to state **what you saw, what you decided, and what it might cost**.

# Worked examples
::: example d1 | Computing a mitochondrial fraction and applying a fixed rule
A barcode has 4,200 total UMIs, of which 630 come from genes whose names start with `MT-`, and 1,150 genes are detected. Using the PBMC 3k tutorial rules (keep cells with at least 200 genes, fewer than 2,500 genes, and mitochondrial fraction below 5%), is it kept?
--- solution
Mitochondrial fraction $= 100 \times 630 / 4200 = 15\%$. Genes: 1,150, which is between 200 and 2,500, so the gene rules pass. The mitochondrial rule fails, because $15\% \ge 5\%$. **The cell is removed.**

Interpretation: 15% is high for a peripheral blood mononuclear cell, and with a moderate gene count this barcode may be a cell whose cytoplasmic RNA partly leaked. In a heart sample, the same number would not on its own justify removal.
:::

::: example d2 | An adaptive MAD threshold by hand
Ten cells from one sample have total counts
$$1200,\ 1800,\ 2100,\ 2300,\ 2500,\ 2600,\ 2900,\ 3100,\ 3400,\ 15000.$$
(a) Compute $\log_{10}$ of each, then the median and MAD of the log values.
(b) Which cells are more than 3 MADs from the median on the log scale?
--- solution
(a) The $\log_{10}$ values, to three decimal places, are
$$3.079,\ 3.255,\ 3.322,\ 3.362,\ 3.398,\ 3.415,\ 3.462,\ 3.491,\ 3.531,\ 4.176.$$
With ten values the median is the mean of the 5th and 6th: $(3.398 + 3.415)/2 = 3.4065$.
Absolute deviations from 3.4065, sorted: $0.009, 0.009, 0.045, 0.056, 0.084, 0.085, 0.125, 0.151, 0.327, 0.770$. Their median is $(0.084 + 0.085)/2 \approx 0.085$. So MAD $\approx 0.085$.

(b) The limits are $3.4065 \pm 3 \times 0.085$, that is, from about $3.15$ to $3.66$. The cell at $\log_{10} = 3.079$ (1,200 counts) is below the lower limit and the cell at $4.176$ (15,000 counts) is above the upper limit. **Two cells are flagged**: a possible damaged cell or empty-ish barcode, and a possible doublet.

Comment: on the raw scale the mean is 3,690 and the standard deviation about 4,000, so "mean ± 3 SD" would flag nothing, and the 15,000-count barcode would hide itself by inflating the spread. The log transform and the robust MAD together expose both tails. In practice the PBMC-scale rule would be 5 MADs on many more cells; this small example uses 3 to make the arithmetic visible.
:::

::: example d2 | Diagnosing a suspicious cluster
After a first clustering of a lung dataset, cluster 9 (about 4% of cells) has these properties: median total counts 900 against a dataset median of 3,500; median mitochondrial fraction 22% against 4%; top markers `MT-CO1`, `MT-ND4`, `MT-ATP6` and `MALAT1`; no clear cell-type markers. Is this a new population? What should you do?
--- solution
Every sign points to damaged cells: low counts, very high mitochondrial fraction, markers that are mitochondrial or nuclear-retained transcripts (`MALAT1` is a nuclear long non-coding RNA that stays behind when cytoplasm leaks), and no coherent identity. **It is almost certainly an artefact, not a new population.**

Action: check that these cells are flagged by the mitochondrial and count rules; if the current thresholds missed them, tighten the rules for this sample (or use the MAD rules per sample). Check that no recognised population lost a large share of its cells in the process. Remove the cells, recompute features and clusters, and note in the report that a low-quality cluster was identified and removed, with the numbers.
:::

::: example d3 | Expected doublets and what detection can find
A 10x channel recovers 8,000 cells from a sample that is 60% T cells, 30% monocytes and 10% B cells. Assume a doublet rate of about 6%, with doublets formed from random pairs of cells.
(a) About how many doublets are expected?
(b) What fraction of doublets are heterotypic?
(c) Why might a doublet detector report fewer doublets than (a)?
--- solution
(a) $0.06 \times 8000 = 480$ doublets, approximately.

(b) The probability that a random pair is of the same type is $0.6^2 + 0.3^2 + 0.1^2 = 0.36 + 0.09 + 0.01 = 0.46$. So the heterotypic fraction is $1 - 0.46 = 0.54$, about 260 of the 480.

(c) Simulation-based detectors find doublets whose profiles look like mixtures of distinct populations, so they mostly detect the heterotypic ones. The roughly 220 homotypic doublets (mostly T cell with T cell) look like single T cells with more RNA and are largely invisible. This is acceptable because homotypic doublets distort the analysis much less. A detector reporting about 250 to 300 doublets is therefore consistent with an overall rate near 6%.
:::

::: stretch | Why the median, not the mean: a breakdown argument
A QC metric is measured on $n$ cells. A fraction $\varepsilon$ of the barcodes are artefacts whose values can be arbitrarily large.

(a) Show that the sample mean can be made as large as you like by a single artefact, whatever $n$ is.
(b) Explain why the sample median stays within the range of the genuine cells' values as long as fewer than half of the barcodes are artefacts.
(c) The MAD is the median of absolute deviations from the median. Argue that it also stays bounded if fewer than half the barcodes are artefacts, and explain what this means for using "median ± k MAD" as a filter.
--- solution
(a) If one value is $x_1 = A$ and the others are fixed, the mean is $(A + \sum_{i \ge 2} x_i)/n$, which tends to infinity as $A$ does. So one artefact can move the mean anywhere: its **breakdown point** is $1/n$, which tends to 0.

(b) Sort the values. If fewer than half are artefacts, then more than half are genuine, so the middle-ranked value must have genuine values on both sides of it in the ordering or be genuine itself. More precisely: the median has at least half the values at or below it and at least half at or above it. If the median were larger than every genuine value, all the values at or above it would be artefacts, which is at least half of them, a contradiction. The same argument works below. So the median lies between the smallest and largest genuine values, however extreme the artefacts are. Its breakdown point is 50%, the highest possible.

(c) Apply the same argument to the absolute deviations $|x_i - m|$, where $m$ is the median and is bounded by (b). For genuine cells these deviations are bounded (by the genuine range); artefacts may have huge deviations. Since fewer than half the deviations come from artefacts, the median of the deviations lies within the range of the genuine deviations and so is bounded. Hence "median ± k MAD" is fixed by the genuine cells, and the artefacts cannot widen the window to hide themselves. A mean ± k SD window has no such protection, which is why it can fail to flag the very outliers that inflate it, as in worked example 2.
:::

# Common mistakes
- Copying the PBMC 3k thresholds (200 genes, 2,500 genes, 5% mitochondrial) to a different tissue or species without looking at the data.
- Using the wrong mitochondrial prefix (`MT-` for human, `mt-` for mouse) or Ensembl identifiers, so the mitochondrial fraction is zero everywhere and the filter does nothing.
- Applying one threshold to all samples combined, instead of per sample.
- Using mean and standard deviation to define outliers, which lets extreme outliers hide by inflating the spread.
- Testing count metrics on the raw scale, where the distribution is skewed, instead of the log scale.
- Running doublet detection on several channels pooled together, so that impossible cross-channel doublets are simulated.
- Deleting cells before recording which rule removed them, so the report cannot say what happened.
- Calling a cluster novel without checking its mitochondrial fraction, counts and doublet scores.
- Removing a whole real population (neutrophils, cardiomyocytes, cycling cells) because it differs from the average cell.

# Exam technique
- In written answers, name the metric, the threshold, whether it is fixed or adaptive, and why it suits **this** data.
- When asked to interpret plots, describe first and decide second: "a low-count, high-mitochondrial shoulder in sample 2" then "so I apply a 3-MAD mitochondrial rule per sample".
- Always mention the cost of filtering: which real cells might be lost.
- For a suspicious cluster, list the checks in order: mitochondrial fraction, counts and genes, doublet score, incompatible markers, then biology.
- Show calculations of percentages, medians and MADs with each step, because method marks are given even if arithmetic slips.
- In code critique, look for: species prefix, per-sample handling, log scale, recorded flags, doublets per channel, raw counts kept.

# Board notes
- This topic belongs to the University Data Science track's genomics unit and to applied single-cell work. It is not on A-level or TMUA specifications.
- The workflow and default thresholds follow the *Single-cell Best Practices* book (Theis lab and consortium) and the review by Heumos et al. (2023), which supersedes much of Luecken and Theis (2019).
- The fixed thresholds quoted are from the scanpy and Seurat PBMC 3k tutorials, which analyse the public 10x Genomics PBMC 3k dataset.
- Equivalent steps exist in R: `scater::perCellQCMetrics` and `scuttle::isOutlier` (MAD-based) in Bioconductor, described in *Orchestrating Single-Cell Analysis with Bioconductor* (OSCA), and `PercentageFeatureSet` with subsetting in Seurat.
- Assessments in data science apprenticeships and university modules usually examine QC through notebooks and reports: justification of thresholds, documentation and reproducibility.

# Connections
- Single-cell normalisation: comes next and assumes that remaining differences in total counts reflect sampling depth, which QC tries to make true.
- Single-cell feature selection: mitochondrial and ribosomal genes can dominate variable-gene lists if not handled.
- Single-cell clustering and annotation: provisional clusters are used to review QC decisions; doublets and damaged cells form fake clusters.
- Statistics foundations: medians, MADs and robust statistics; breakdown points.
- Converse of a statement (TMUA): "damaged cells have high mitochondrial fraction" does not give "high mitochondrial fraction, so damaged"; metabolically active cells are a counterexample.
- Experimental design: cell loading density sets the doublet rate; sample multiplexing allows genetic doublet detection.

# Summary
- QC decides which barcodes are healthy single cells. It shapes every downstream result, so it must be deliberate and recorded.
- Empty droplets have very low counts; damaged cells have low counts, few genes and high mitochondrial fraction; doublets have high counts and markers of two types; ambient RNA contaminates every cell.
- The core metrics are total counts, genes detected and mitochondrial fraction, supported by ribosomal, haemoglobin and top-20 concentration metrics, computed with `sc.pp.calculate_qc_metrics`.
- Fixed thresholds are simple but dataset-specific; MAD rules adapt per sample and resist being distorted by outliers. A permissive default is 5 MADs on log counts, log genes and top-20 concentration, and 3 MADs or above 8% for mitochondrial fraction.
- Doublets are found by simulating artificial doublets and scoring each cell by its neighbourhood; detection finds heterotypic doublets, and must run per channel.
- Ambient RNA can be estimated from empty droplets (SoupX, EmptyDrops) or modelled (DecontX, CellBender).
- Biology can look like poor quality: check which clusters lose cells before accepting any filter.

# Sources
- Single-cell Best Practices online book (sc-best-practices.org), chapter "Quality Control": metric definitions, the MAD-based outlier function and the default 5-MAD, 3-MAD and 8% thresholds, doublet detection and ambient RNA correction.
- L. Heumos et al., "Best practices for single-cell analysis across modalities", *Nature Reviews Genetics* (2023), free on PubMed Central.
- M. D. Luecken and F. J. Theis, "Current best practices in single-cell RNA-seq analysis: a tutorial", *Molecular Systems Biology* (2019), section on quality control.
- Scanpy documentation and the PBMC 3k preprocessing and clustering tutorial (`calculate_qc_metrics`, `filter_cells`, `filter_genes`, `scrublet`).
- *Orchestrating Single-Cell Analysis with Bioconductor* (OSCA), chapters on quality control and doublet detection.
- A. T. L. Lun et al., "EmptyDrops: distinguishing cells from empty droplets in droplet-based single-cell RNA sequencing data", *Genome Biology* (2019).
- Harvard Chan Bioinformatics Core, single-cell RNA-seq workshop, lesson on quality control metrics.

# Retrieval
Q: What three metrics do most of the work in single-cell QC?
A: Total counts (UMIs), number of genes detected, and mitochondrial fraction.
Q: What is the QC signature of a damaged cell?
A: Low total counts, few genes and a high mitochondrial fraction, because cytoplasmic mRNA leaked out while mitochondrial transcripts were retained.
Q: What is the QC signature of a heterotypic doublet?
A: Higher than usual counts and genes, and marker genes of two different cell types.
Q: Define the median absolute deviation.
A: The median of |x_i − median(x)|.
Q: Why use median and MAD rather than mean and standard deviation for outliers?
A: They are robust: outliers barely move them, whereas outliers inflate the SD and can hide themselves.
Q: What default MAD thresholds does the Single-cell Best Practices book use?
A: 5 MADs on log total counts, log genes and top-20 concentration; 3 MADs or above 8% for mitochondrial fraction.
Q: What mitochondrial gene prefix is used in human data, and in mouse data?
A: MT- in human, mt- in mouse.
Q: How do simulation-based doublet detectors work?
A: They add random pairs of real profiles to make artificial doublets, embed them with the real cells, and score each real cell by how many of its neighbours are artificial doublets.
Q: Why must doublet detection be run per sample or channel?
A: Doublets can only form between cells captured in the same channel.
Q: What is ambient RNA?
A: Free-floating transcripts in the cell suspension (from lysed cells) that are captured in every droplet, including empty ones.
Q: Name two cell types that can be wrongly removed by fixed thresholds, and why.
A: Cardiomyocytes or hepatocytes (naturally high mitochondrial fraction) and neutrophils (naturally low RNA content).
Q: What fraction of random doublets is heterotypic for two types in proportions p and 1 − p?
A: 2p(1 − p).

# Questions
::: q mcq d1 id=scqc-01 sec=2
A barcode has very low total counts, very few genes detected, and an expression profile that resembles the average of all cells in the sample. What is it most likely to be?
- [ ] A doublet
- [x] An empty droplet containing ambient RNA
- [ ] A large, healthy cell
- [ ] A cycling cell
- [ ] A cardiomyocyte
--- explanation
Empty droplets capture only the soup of free-floating RNA, so they have few counts and an "average" profile. Doublets have high counts; large and cycling cells have high counts.
:::

::: q mcq d2 id=scqc-02 sec=2
Why do damaged cells typically show a high mitochondrial fraction?
- [ ] Damage causes mitochondria to transcribe more genes.
- [x] Cytoplasmic mRNA leaks out through the broken membrane, while transcripts inside mitochondria are retained.
- [ ] Mitochondrial genes are longer, so they are captured more efficiently.
- [ ] Ambient RNA is mostly mitochondrial.
- [ ] Doublets contain twice as many mitochondria.
--- explanation
Mitochondria have their own membranes, so their transcripts tend to stay inside a cell whose outer membrane is broken, while cytoplasmic mRNA is lost. The fraction of remaining counts that is mitochondrial therefore rises.
:::

::: q numeric d1 id=scqc-03 sec=3 answer=15 tol=0.01
A cell has 3,000 total UMIs, of which 450 are from mitochondrial genes. What is its mitochondrial fraction, as a percentage?
--- explanation
$100 \times 450 / 3000 =$ **15**%.
:::

::: q mcq d2 id=scqc-04 sec=3
An analyst runs `sc.pp.calculate_qc_metrics` with `qc_vars=["mt"]` on a human dataset and finds that `pct_counts_mt` is 0 for every cell. What is the most likely cause?
- [ ] The cells are all perfectly healthy.
- [ ] The dataset contains no mitochondria.
- [x] The gene identifiers are not symbols starting with `MT-` (for example they are Ensembl IDs), so no gene was flagged.
- [ ] `calculate_qc_metrics` only works on mouse data.
- [ ] The cells were filtered too strictly before QC.
--- explanation
Every cell contains some mitochondrial transcripts, so zeros everywhere mean the flag column matched nothing. Check `adata.var_names` and the species prefix before trusting the metric.
:::

::: q mcq d2 id=scqc-05 sec=4
In a counts-versus-genes scatter coloured by mitochondrial fraction, where do damaged cells usually appear?
- [x] Bottom left, with bright colour (high mitochondrial fraction)
- [ ] Top right, with dark colour
- [ ] Along the middle of the main band
- [ ] Top left: few counts but many genes
- [ ] They cannot be seen in this plot
--- explanation
Damaged cells have low counts and low genes, and high mitochondrial fraction. Doublets tend to sit top right. Few counts with many genes is not physically possible beyond a point, since each gene needs at least one count.
:::

::: q mcq d2 id=scqc-06 sec=4
What does the "knee" of a barcode rank plot mark?
- [ ] The boundary between T cells and B cells
- [x] The transition from barcodes containing cells to barcodes that are mostly empty droplets
- [ ] The point where doublets begin
- [ ] The median of total counts
- [ ] The number of genes in the dataset
--- explanation
Sorted by counts, real cells form a plateau and empty droplets a long tail; the steep drop between them is the knee. The number of barcodes before it roughly estimates the number of cells captured.
:::

::: q numeric d2 id=scqc-07 sec=5 answer=2 tol=0
Seven cells have mitochondrial fractions $2, 3, 3, 4, 5, 8, 20$ (percent). Using median ± 3 MAD as the rule, how many cells are flagged?
--- explanation
Median 4. Absolute deviations $2, 1, 1, 0, 1, 4, 16$ have median 1, so MAD = 1. The window is $4 \pm 3 = [1, 7]$. The cells at 8 and 20 are outside: **2** flagged.
:::

::: q mcq d3 id=scqc-08 sec=5
Why are MAD-based thresholds for total counts and genes usually computed on the log scale?
- [ ] Because scanpy cannot compute medians on raw counts
- [x] Because count distributions are strongly right-skewed, and the log makes them roughly symmetric, so a symmetric window around the median is sensible
- [ ] Because the log removes doublets
- [ ] Because the MAD is undefined for integers
- [ ] Because the log scale makes every cell pass QC
--- explanation
On the raw scale the right tail is long, so a symmetric window would be too wide on the left or too narrow on the right. After `log1p` the distribution is closer to symmetric and the same number of MADs is meaningful on both sides.
:::

::: q numeric d2 id=scqc-09 sec=6 answer=0.42 tol=0.005
A sample contains two cell types in proportions 0.3 and 0.7. If doublets form from random pairs of cells, what fraction of doublets are heterotypic (two different types)? Give a decimal.
--- explanation
Homotypic probability $0.3^2 + 0.7^2 = 0.09 + 0.49 = 0.58$, so heterotypic $= 1 - 0.58 =$ **0.42**, which equals $2 \times 0.3 \times 0.7$.
:::

::: q mcq d2 id=scqc-10 sec=6
How do simulation-based doublet detectors such as Scrublet decide that a cell is probably a doublet?
- [ ] Its total counts exceed a fixed value.
- [ ] It expresses no mitochondrial genes.
- [x] Many of its nearest neighbours in the embedding are artificial doublets made by adding pairs of real profiles.
- [ ] It has more genes than any other cell.
- [ ] It forms its own cluster in the UMAP.
--- explanation
Artificial doublets are simulated from random pairs, embedded with the real cells, and each real cell is scored by the fraction of artificial doublets among its neighbours.
:::

::: q mcq d2 id=scqc-11 sec=7
Which statement about ambient RNA correction is correct?
- [ ] It is done after clustering, on normalised data.
- [ ] It only matters for doublets.
- [x] Tools such as SoupX estimate the soup profile from empty droplets and subtract the expected contamination from each cell's counts.
- [ ] It removes all mitochondrial reads.
- [ ] It is unnecessary when cells are filtered by mitochondrial fraction.
--- explanation
SoupX uses empty droplets to estimate the ambient profile and a contamination fraction, and corrects counts before normalisation. DecontX and CellBender model contamination in other ways.
:::

::: q mcq d2 id=scqc-12 sec=8
A study expects a rare population of about 30 cells. Which gene-filtering choice risks removing its marker genes?
- [ ] Keeping genes detected in at least 3 cells
- [ ] Keeping genes detected in at least 10 cells
- [ ] Keeping genes detected in at least 20 cells
- [x] Keeping genes detected in at least 50 cells
- [ ] Not filtering genes at all
--- explanation
A gene expressed only in a 30-cell population is detected in at most about 30 cells, so a 50-cell minimum would remove it. Set the threshold with the smallest population of interest in mind.
:::

::: q mcq d3 id=scqc-13 sec=9
In a heart dataset, a 5% mitochondrial cut-off removes 90% of the cardiomyocyte cluster and almost nothing from other clusters. What is the best interpretation?
- [ ] The cardiomyocytes are damaged and should be removed.
- [x] Cardiomyocytes naturally have high mitochondrial content; the threshold is inappropriate for this tissue and should be adaptive or relaxed.
- [ ] The cardiomyocytes are doublets.
- [ ] The dataset has the wrong species prefix.
- [ ] Ambient RNA has made all cells look mitochondrial.
--- explanation
When a filter's losses are concentrated in one real population with a known biological reason for the metric, the filter is wrong. Use per-sample MAD rules or a higher cap, and inspect which clusters lose cells.
:::

::: q mcq d2 id=scqc-14 sec=10
In the reproducible workflow, why are QC flags stored as columns in `adata.obs` before any cells are removed?
- [ ] Because scanpy cannot subset AnnData objects
- [x] So that you can review flagged cells on a provisional clustering and report how many were removed by each rule
- [ ] Because flags are needed for normalisation
- [ ] To make the object smaller
- [ ] So that doublets can be simulated from flagged cells only
--- explanation
Flag first, review, then filter. The stored flags let you check which clusters lose cells and produce a removal table per sample and per rule.
:::

::: q mcq d2 id=scqc-15 sec=11
Which detail is **most** important to include in a methods section describing QC?
- [ ] The colour scheme of the violin plots
- [ ] The version of the operating system
- [x] Every threshold, whether it was fixed or adaptive and per sample, and how many cells each rule removed
- [ ] The total runtime of the notebook
- [ ] The number of genes in the reference genome
--- explanation
A reader must be able to repeat the filtering exactly. Thresholds, how they were applied, and the cells removed are the essentials.
:::

::: q mcq d3 id=scqc-16 sec=12
A colleague's notebook combines four 10x channels into one AnnData object, runs Scrublet once on the combined object, and applies "keep cells with total_counts between mean − 3 SD and mean + 3 SD" on raw counts. Which pair of problems is most serious?
- [ ] Scrublet is too slow, and the plots are missing titles.
- [x] Doublets are simulated across channels where they cannot occur, and the outlier rule uses non-robust statistics on a skewed scale.
- [ ] The mitochondrial prefix is wrong, and genes were not filtered.
- [ ] Four channels is too many, and the threshold is too strict.
- [ ] Scrublet should be run after clustering, and the mean should be a median of log counts.
--- explanation
Doublet detection must run per channel (Scrublet's `batch_key`). Mean ± 3 SD on raw counts is distorted by the very outliers it should catch; use median ± k MAD on log counts, per sample.
:::

::: q written d2 id=scqc-17 sec=5 marks=4
Explain why "median ± k MAD" is preferred to "mean ± k SD" for flagging outlier cells in single-cell QC. Illustrate with a small numerical example of your own.
--- markscheme
- B1 States that outliers inflate the mean and especially the SD, widening the window.
- B1 States that the median and MAD are robust: barely affected by a minority of extreme values.
- M1 Gives a numerical example with at least one extreme value and computes both windows (or describes them correctly).
- A1 Shows that the mean ± k SD window fails to flag the extreme value while the median ± k MAD window flags it.
--- model
Outliers pull the mean towards them and inflate the standard deviation, so a mean ± k SD window widens to include them: the outliers hide themselves. The median and MAD depend on the middle of the data and barely move when a minority of values are extreme. Example: values $10, 11, 12, 12, 13, 14, 60$. Mean $\approx 18.9$, SD $\approx 18.2$, so mean ± 2 SD is about $[-17.5, 55.2]$ and 60 is only just outside, while mean ± 3 SD, about $[-35.7, 73.4]$, includes it. Median 12, absolute deviations $2, 1, 0, 0, 1, 2, 48$ with median 1, so MAD = 1 and median ± 3 MAD is $[9, 15]$, which clearly flags 60.
--- explanation
This is the breakdown-point argument from the stretch problem in miniature. In QC, doublets with huge counts would otherwise widen the very window meant to catch them.
:::

::: q written d3 id=scqc-18 sec=9 marks=5
You are analysing a public kidney dataset. After applying the PBMC 3k thresholds (200 to 2,500 genes, mitochondrial fraction below 5%), you find that one tubule-cell cluster has lost 70% of its cells and a cycling-cell cluster has lost 60%. Explain what is probably happening for each cluster and describe a better QC strategy for this dataset.
--- markscheme
- B1 Tubule cells: metabolically active with many mitochondria, so healthy cells exceed 5% mitochondrial fraction.
- B1 Cycling cells: more RNA (approaching double contents) so many exceed 2,500 genes; the upper gene limit removes them as if they were doublets.
- M1 Proposes adaptive per-sample thresholds (median ± k MAD on log counts and genes; MAD or a higher cap for mitochondrial fraction).
- M1 Proposes dedicated doublet detection instead of a fixed upper gene limit.
- A1 Proposes reviewing losses per cluster after a provisional clustering and recording the final thresholds and removals.
--- model
The tubule cells are likely healthy cells with naturally high mitochondrial content, so a 5% cap removes most of them. The cycling cells contain more RNA as they prepare to divide, so many exceed 2,500 genes, and the upper limit, intended to remove doublets, removes them instead. A better strategy computes QC metrics per sample, flags outliers with MAD rules on log counts and log genes (for example 5 MADs) and on mitochondrial fraction (for example 3 MADs, or a cap chosen from the kidney data rather than blood), replaces the fixed upper gene limit with Scrublet or scDblFinder run per channel, then clusters provisionally, checks the fraction of each cluster flagged, adjusts if a real population is being removed, and records the thresholds and removal counts.
--- explanation
The principle is to check where filtering losses fall. Concentrated losses in a recognisable population indicate a threshold problem, not bad cells.
:::

::: q written d3 id=scqc-19 sec=6 marks=4
A channel recovers 8,000 cells from a sample that is 60% T cells, 30% monocytes and 10% B cells. Assume a doublet rate of 6% and random pairing. Calculate the expected number of doublets and the expected number of heterotypic doublets, and explain why a doublet detector reporting about 260 doublets is not evidence that the doublet rate was overestimated.
--- markscheme
- B1 Expected doublets $0.06 \times 8000 = 480$.
- M1 Homotypic probability $0.6^2 + 0.3^2 + 0.1^2 = 0.46$.
- A1 Heterotypic doublets $\approx 0.54 \times 480 \approx 259$.
- B1 Explains that detectors mainly find heterotypic doublets; homotypic ones resemble single cells, so about 260 detected is consistent with 480 in total.
--- model
Expected doublets: $0.06 \times 8000 = 480$. The probability a random pair is homotypic is $0.36 + 0.09 + 0.01 = 0.46$, so the heterotypic fraction is $0.54$ and about $0.54 \times 480 \approx 259$ doublets are heterotypic. Simulation-based detectors find doublets that look like mixtures of distinct populations; homotypic doublets look like single cells of one type and are mostly missed. So detecting about 260 is what we would expect if the true total were near 480.
--- explanation
This is why detected doublet counts should be compared with the expected number of heterotypic doublets, not the total.
:::

::: q mcq d1 id=scqc-20 sec=3 kind=detail
Which scanpy function computes `total_counts`, `n_genes_by_counts` and `pct_counts_mt`?
- [ ] `sc.pp.filter_cells`
- [ ] `sc.pp.normalize_total`
- [x] `sc.pp.calculate_qc_metrics`
- [ ] `sc.pp.highly_variable_genes`
- [ ] `sc.tl.rank_genes_groups`
--- explanation
`calculate_qc_metrics` with `qc_vars=["mt", ...]` adds the per-cell metrics, including percentages for each flagged gene group.
:::

::: q numeric d1 id=scqc-21 sec=5 kind=detail answer=8 tol=0
In the Single-cell Best Practices default, cells are flagged as mitochondrial outliers if they are more than 3 MADs above the median **or** above a fixed percentage. What is that percentage?
--- explanation
**8**%. The fixed cap catches samples whose whole mitochondrial distribution has shifted upwards.
:::

::: q mcq d1 id=scqc-22 sec=5 kind=detail
In the classic scanpy and Seurat PBMC 3k tutorials, which fixed thresholds are used for cells?
- [ ] At least 500 genes and mitochondrial fraction below 10%
- [x] At least 200 genes, fewer than 2,500 genes, and mitochondrial fraction below 5%
- [ ] At least 1,000 counts and fewer than 5,000 genes
- [ ] Mitochondrial fraction below 20% only
- [ ] At least 3 genes per cell
--- explanation
200 to 2,500 genes and under 5% mitochondrial counts, plus keeping genes detected in at least 3 cells. They suit that blood dataset and should not be copied blindly.
:::

::: q mcq d2 id=scqc-23 sec=7 kind=detail
What does `EmptyDrops` test for each barcode?
- [ ] Whether its counts exceed the knee
- [x] Whether its expression profile differs significantly from the ambient RNA profile estimated from very low-count barcodes
- [ ] Whether it is a doublet
- [ ] Whether its mitochondrial fraction is below 5%
- [ ] Whether it has the same barcode as another cell
--- explanation
It estimates the ambient profile and keeps barcodes whose profiles are significantly unlike it, which rescues small cells below the knee.
:::

::: q numeric d2 id=scqc-24 sec=5 kind=detail answer=2.02 tol=0.03
For a normally distributed metric, the MAD is about $0.6745\sigma$. About how many standard deviations is 3 MADs?
--- explanation
$3 \times 0.6745 \approx$ **2.02**, so a 3-MAD window is about ±2σ. Five MADs is about 3.37σ.
:::

::: q mcq d2 id=scqc-25 sec=9 kind=detail
`MALAT1` often appears among the top genes of damaged-cell clusters. Why?
- [ ] It is a mitochondrial gene.
- [x] It is a nuclear long non-coding RNA that stays behind when cytoplasmic RNA leaks out.
- [ ] It is a doublet marker.
- [ ] It is produced only by red blood cells.
- [ ] It is a ribosomal protein gene.
--- explanation
Nuclear-retained transcripts such as `MALAT1` are enriched when the cytoplasm has been lost, alongside mitochondrial transcripts.
:::

::: q mcq d2 id=scqc-26 sec=1 kind=detail
What is the "permissive" QC principle recommended by current best-practice guides?
- [ ] Remove every cell that is unusual on any metric.
- [ ] Never filter cells.
- [x] Remove only clearly unusable barcodes at first, then revisit filtering once clusters can be inspected.
- [ ] Filter only genes, never cells.
- [ ] Filter after differential expression.
--- explanation
Being permissive avoids throwing away real biology before you can see where flagged cells fall; the review after provisional clustering is part of the method.
:::
