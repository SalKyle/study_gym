---
id: proj.ds.cluster-stability
title: Major project: how stable are single-cell clusters? A reproducible study on PBMC3k
kind: major
subject: ds
track: ds
topics: ds.genomics-data-science.single-cell-quality-control, ds.genomics-data-science.single-cell-normalisation, ds.genomics-data-science.single-cell-feature-selection, ds.genomics-data-science.single-cell-dimensionality-reduction, ds.unsupervised-learning.graph-based-clustering-louvain-and-leiden, ds.genomics-data-science.single-cell-clustering-and-cell-type-annotation, ds.programming-for-data.reproducible-workflows-git-environments-notebooks
hours: 50
github: yes
updated: 2026-12-27
---
# Scenario
Clustering is the step in single-cell analysis where the most important biological claims are made ("we found a new cell type") and also where the choices are most arbitrary: random seed, resolution, number of highly variable genes, number of principal components, neighbourhood size. Groups such as the Core Bioinformatics team at the Cambridge Stem Cell Institute have built tools (for example ClustAssess) specifically to measure how robust clusterings are. In this project you will run a careful, fully reproducible stability study on the public PBMC3k dataset and write it up like a short methods paper.

# Background you need
A clustering is a partition of cells into groups. Two clusterings of the same cells can be compared with an agreement measure. The adjusted Rand index counts pairs of cells that the two clusterings treat the same way (together in both, or apart in both), corrected so that random labelling scores about zero. Element-centric similarity instead asks, for each individual cell, how similar its neighbourhood of co-clustered cells is under the two clusterings, which gives a score per cell as well as an overall score. That per-cell view is what makes it useful here: it shows exactly which cells are ambiguous. Leiden clustering optimises a quality function on the k-nearest-neighbour graph and depends on a random seed, so even with every parameter fixed, repeated runs can differ. Separating that seed-to-seed noise from the effect of genuine parameter changes is the central statistical idea of this project.

# Requirements
1. Build a clean baseline pipeline (scanpy or Seurat): QC with justified thresholds, normalisation, feature selection, PCA, neighbour graph, Leiden clustering, UMAP and marker-based cell type annotation. Every choice is written down with its reason.
2. Define a grid of perturbations: at least 20 random seeds; resolutions from 0.2 to 2.0; 1,000 to 4,000 highly variable genes; 10 to 50 principal components; neighbourhood size 5 to 50.
3. Measure agreement between clusterings with at least two measures, for example the adjusted Rand index and element-centric similarity (as used by ClustAssess). Explain what each measures and when they disagree.
4. Report, per cell, how consistently it is assigned (cells that flip between clusters), and per cluster, how often it reappears. Identify which annotated cell types are robust and which are artefacts of particular settings.
5. Recommend settings for this dataset with justification, and state clearly what your results do and do not show.
6. Optional but strongly encouraged: run ClustAssess (R) on the same data and compare its conclusions with yours.

# Constraints and resources
- Data: PBMC3k (available through `scanpy.datasets.pbmc3k()`), public, no access restrictions. Do not use any data from your workplace.
- Compute: your laptop; keep the grid small enough to run in a few hours, and say what you would do with a cluster.
- Everything must be reproducible from a clean clone: pinned environment, seeds, and one command or notebook to regenerate every figure.

# Users
A bioinformatician deciding whether to trust a clustering, and a group leader reading your report to judge whether you think carefully about methods.

# Deliverables
- A GitHub repository: environment file, pipeline code (as scripts or a tidy package, with notebooks only for presentation), the full results table, figures, and a README with a one-command reproduction.
- `REPORT.md` or a PDF of 2,500 to 4,000 words in paper structure: abstract, introduction, methods, results, discussion, limitations, references.
- Paste the abstract, three headline findings and the repository link into the project page. This is also the project to mention when you write to the core bioinformatics group.

# Milestones
1. Week 1: baseline pipeline with every choice justified.
2. Week 2: perturbation grid and agreement measures running.
3. Week 3: per-cell and per-cluster stability analysis, figures.
4. Week 4: ClustAssess comparison (optional), writing, reproducibility check from a fresh clone.

# Success metrics
- A stranger can reproduce every figure from a fresh clone with one command.
- The report makes at least three specific, evidenced claims about which clusters are stable and why.
- Limitations are stated honestly and accurately.

# How you will be critiqued
- Methodological soundness: the baseline pipeline is defensible, the perturbation grid is sensible, and agreement measures are used correctly.
- Statistical thinking: variability across seeds is separated from variability across parameters, and claims are supported by the numbers rather than by single runs.
- Biological interpretation: cell type annotations use appropriate markers, and the link between stability and biology is reasoned carefully without overclaiming.
- Reproducibility: pinned environment, seeds, one-command reproduction, and clean repository structure.
- Writing: the report reads like a methods paper, with clear figures, honest limitations and accurate references.
- Originality: at least one question or analysis goes beyond the obvious, such as which genes drive unstable splits.

# Questions a reviewer will ask
- Why are some clusters stable across resolutions and others not? Is that biology or an artefact of the graph?
- How did you choose your QC thresholds, and would different thresholds change your stability conclusions?
- When the adjusted Rand index and element-centric similarity disagree, which do you believe and why?
- What would you expect to change on a larger or noisier dataset?
- What is the single most important limitation of this study?

# Hints
- Fix everything except one factor at a time first, then explore interactions on a smaller grid.
- Store every clustering result with its full parameter set, so tables and figures are generated from saved results rather than reruns.

# Stretch
Use the stability results to build a consensus clustering, and test whether it gives cleaner marker genes than any single run.

# References
- Heumos et al., Best practices for single-cell analysis across modalities (Nature Reviews Genetics), and the Single-cell best practices online book.
- ClustAssess documentation and the associated publication by the Cambridge Stem Cell Institute core bioinformatics group.
- Traag, Waltman and van Eck, From Louvain to Leiden: guaranteeing well-connected communities (Scientific Reports, 2019).
