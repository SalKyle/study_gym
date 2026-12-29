---
id: ds.statistics-foundations.multiple-testing-and-the-false-discovery-rate
title: Multiple testing and the false discovery rate
version: 1
updated: 2026-12-29
minutes: 150
---
# Objectives
- Explain why running many tests at level $\alpha$ produces many false positives, and compute the expected number and the probability of at least one.
- Define the outcomes of a family of tests ($V$, $S$, $R$), the family-wise error rate and the false discovery rate, and distinguish the FDR from the realised false discovery proportion.
- Apply and prove the Bonferroni and Holm procedures, and know the Šidák and Hochberg variants.
- Apply the Benjamini-Hochberg procedure by hand and in code, compute adjusted p-values, and prove that it controls the FDR at $\pi_0 q$ for independent tests.
- Read a p-value histogram, estimate the proportion of true nulls $\pi_0$ with Storey's method, and interpret q-values.
- Compute and interpret local false discovery rates in the two-group model.
- Say what dependence between tests does to these procedures, and when to use Benjamini-Yekutieli.
- Gain power legitimately with independent filtering and hypothesis weighting, and recognise filters that break error control.
- Apply all of this correctly in genomics and single-cell analysis: choosing the family, genome-wide thresholds, and why corrected p-values do not rescue a flawed test.

# Prerequisites
- Hypothesis tests and p-values, including the fact that a p-value is uniform on $(0, 1)$ when the null is true, type I and II errors, and power (the previous lesson).
- The positive predictive value of a significant result, $\pi \cdot \text{power}/(\pi \cdot \text{power} + (1 - \pi)\alpha)$, also from the previous lesson.
- Basic probability: unions, complements, independence, expectation of indicator variables.
- NumPy, SciPy and vectorised tests with `axis=`.

# Why multiple testing matters
A modern data set rarely asks one question. An RNA-seq experiment tests 20,000 genes for differential expression. A genome-wide association study tests a million genetic variants. An e-commerce company runs dozens of A/B tests each week, each with several metrics, and slices each by country and device. A single-cell analysis tests every gene in every cluster to find markers. In each case, the test for any single question may be perfectly valid, and the collection of results can still be badly misleading.

The reason is arithmetic. A test at level $\alpha = 0.05$ produces a false positive 5% of the time when its null hypothesis is true. Run 10,000 such tests on genes that do not change at all, and you should expect $10{,}000 \times 0.05 = 500$ "significant" genes, every one of them a false positive. A paper that reported them as discoveries would be reporting noise. The classic demonstration is the 2009 study that put a dead salmon in an fMRI scanner, showed it photographs of people, and found "significant" brain activity in a handful of the many thousands of voxels tested: correct per-voxel tests, no correction for the number of voxels.

**Multiple testing** (or the multiple comparisons problem) is the study of how to make decisions about many hypotheses at once while keeping some overall error rate under control. There are two main philosophies:

- control the **family-wise error rate** (FWER), the probability of making even one false discovery. This is the right goal when a single false positive is costly: confirmatory clinical trials, or a genome-wide association claim that will launch years of follow-up work;
- control the **false discovery rate** (FDR), the expected proportion of false discoveries among the discoveries. This is the right goal in exploratory, high-throughput work, where you will follow up a list of candidates and can tolerate a known fraction of duds in exchange for finding many more real effects.

The FDR, introduced by Benjamini and Hochberg in 1995, is now the default in genomics: DESeq2, edgeR and limma all report Benjamini-Hochberg adjusted p-values, and a "significant gene at 10% FDR" is the standard currency of differential expression.

**Where this is examined.** University statistics and data science modules examine multiple testing in the context of hypothesis testing and experimental design, with Bonferroni, Holm and Benjamini-Hochberg by hand, and proofs that they control their error rates. Genomics and bioinformatics modules examine it in applied form: reading p-value histograms, choosing an FDR threshold, criticising a differential expression analysis. MSMB (Holmes and Huber) devotes most of Chapter 6 to it, and it underpins every differential expression lesson that follows in this course.

**What counts as a family?** A family is the set of hypotheses over which you want the error guarantee to hold. It should be decided before looking at the results, and it should match the claim you will make. If a paper says "these 312 genes are differentially expressed", the family is every gene tested, because that is the list the claim is about. Splitting the analysis into small families (one per chromosome, say) to make each correction milder is a way of hiding tests, not of controlling errors.

Pause and predict: you test 20 independent true null hypotheses at the 5% level. What is the probability that at least one is "significant"? Make a guess before the next section computes it.

# The arithmetic of many tests
Suppose you test $m$ hypotheses, of which $m_0$ are truly null and $m_1 = m - m_0$ are truly non-null, and you reject $R$ of them. The outcomes fall into a table that every multiple testing paper uses:

| | Not rejected | Rejected | Total |
|---|---|---|---|
| True null | $U$ | $V$ (false discoveries) | $m_0$ |
| False null | $T$ | $S$ (true discoveries) | $m_1$ |
| Total | $m - R$ | $R$ | $m$ |

Only $m$ and $R$ are observed. $V$, the number of false discoveries, is the quantity you want to keep small, and it is unobservable, so every procedure works by controlling a property of its distribution.

**Expected false positives.** Testing each hypothesis at level $\alpha$, each true null is rejected with probability $\alpha$, so by linearity of expectation
$$E[V] = m_0\alpha,$$
whether or not the tests are independent. With $m_0 = 10{,}000$ and $\alpha = 0.05$ that is 500. Linearity is all you need: no independence assumption.

**The probability of at least one false positive.** If the $m_0$ null tests are independent,
$$P(V \ge 1) = 1 - P(V = 0) = 1 - (1 - \alpha)^{m_0}.$$
For $m_0 = 20$ and $\alpha = 0.05$ this is $1 - 0.95^{20} = 0.642$: running 20 tests on pure noise gives better-than-even odds of a "finding". For 10 tests it is 0.401, and for 100 tests 0.994. Without independence the exact value changes, but the union bound below caps it at $m_0\alpha$.

::: viz plot x=1:200 y=0:1.05 | The upper curve is $1 - (1 - a)^m$, the chance of at least one false positive among m independent true nulls each tested at level a; the lower curve is the same chance after the Bonferroni correction, each test at level $a/m$. With a = 0.05 the upper curve passes 0.64 at m = 20 and 0.99 at m = 100, while the Bonferroni curve stays flat just under 0.05 (it approaches $1 - e^{-0.05} = 0.0488$). Drag a down to 0.005 and watch how quickly the uncorrected curve still climbs: a stricter per-test level alone does not solve the problem when m is large.
y = 1 - (1 - a)^x
y = 1 - (1 - a/x)^x
param a = 0.05 [0.001, 0.1]
:::

**Two error rates.** The **family-wise error rate** is
$$\text{FWER} = P(V \ge 1).$$
The **false discovery proportion** is the realised fraction of discoveries that are false, $\text{FDP} = V/R$, with the convention $\text{FDP} = 0$ when $R = 0$; it is a random variable you never observe. The **false discovery rate** is its expectation,
$$\text{FDR} = E\left[\frac{V}{\max(R, 1)}\right].$$
Controlling the FDR at $q = 0.1$ means that *on average*, over repeated experiments, at most 10% of your discoveries are false. It does not mean that exactly 10% of this particular list is false, nor that the list has at most 10% false entries with high probability; the section on dependence shows how far a single list can stray.

**The two rates compared.** Since $V/\max(R, 1) \le 1$ always and equals 0 when $V = 0$, we have $V/\max(R, 1) \le \mathbf{1}\{V \ge 1\}$, so
$$\text{FDR} \le \text{FWER}.$$
Any procedure that controls the FWER at $\alpha$ also controls the FDR at $\alpha$, so FDR control is a weaker requirement, which is exactly why it allows more discoveries. Under the **global null**, where every hypothesis is null ($m_0 = m$), every discovery is false, so $V = R$ and $V/\max(R, 1) = \mathbf{1}\{R \ge 1\}$: the FDR equals the FWER. FDR procedures therefore still protect you completely when there is nothing to find, and become more liberal only as real signal appears.

**The link to the previous lesson.** If a fraction $\pi_0 = m_0/m$ of hypotheses are null, and each real effect is detected with probability equal to the power, then testing each at level $\alpha$ gives roughly $m_0\alpha$ false and $m_1 \cdot \text{power}$ true discoveries. The fraction false is about $\pi_0\alpha/(\pi_0\alpha + (1 - \pi_0)\text{power})$, one minus the positive predictive value. With $\pi_0 = 0.9$, $\alpha = 0.05$ and power 0.8, that is $0.045/(0.045 + 0.08) = 0.36$. The simulation in the Python section finds exactly this: 1,225 raw discoveries of which 443 (36.2%) are false.

# Controlling the family-wise error rate
**Bonferroni.** Test each hypothesis at level $\alpha/m$; equivalently, multiply each p-value by $m$ (capping at 1) and compare with $\alpha$.

*Theorem.* Bonferroni controls the FWER at $\alpha$, under any dependence between the tests.

*Proof.* Let $I_0$ be the set of true nulls, of size $m_0$. A false discovery occurs only if some $p_i \le \alpha/m$ with $i \in I_0$. By the union bound (Boole's inequality, $P(\cup A_i) \le \sum P(A_i)$),
$$\text{FWER} = P\Big(\bigcup_{i \in I_0}\{p_i \le \alpha/m\}\Big) \le \sum_{i \in I_0} P(p_i \le \alpha/m) \le m_0 \cdot \frac{\alpha}{m} \le \alpha,$$
using $P(p_i \le u) \le u$ for a valid null p-value. $\blacksquare$

The proof shows both the strength and the weakness. The strength is that it needs no independence. The weakness is that it is conservative by a factor of $m_0/m$, and the union bound itself is loose when tests are positively correlated. For $m = 10{,}000$ the per-test threshold is $0.05/10{,}000 = 5 \times 10^{-6}$, which needs very strong evidence for each gene.

**Šidák.** If the tests are independent, the exact per-test level for FWER $\alpha$ solves $1 - (1 - \alpha_1)^m = \alpha$, giving $\alpha_1 = 1 - (1 - \alpha)^{1/m}$. For $m = 20$ that is 0.002561 against Bonferroni's 0.0025: a negligible gain. Bonferroni is nearly exact for independent tests and small $\alpha$, since $(1 - \alpha/m)^m \approx e^{-\alpha} \approx 1 - \alpha$.

**Holm's step-down procedure.** Sort the p-values, $p_{(1)} \le p_{(2)} \le \dots \le p_{(m)}$, with hypotheses $H_{(1)}, \dots, H_{(m)}$. Then

1. compare $p_{(1)}$ with $\alpha/m$, $p_{(2)}$ with $\alpha/(m - 1)$, and in general $p_{(k)}$ with $\alpha/(m - k + 1)$;
2. find the first $k$ at which $p_{(k)} > \alpha/(m - k + 1)$, and reject $H_{(1)}, \dots, H_{(k-1)}$; if there is no such $k$, reject all.

It is called step-down because it starts at the most significant hypothesis and stops at the first failure. The thresholds grow from $\alpha/m$ to $\alpha$, so Holm rejects everything Bonferroni rejects, and sometimes more: it is **uniformly more powerful** than Bonferroni with the same guarantee. There is no reason ever to use plain Bonferroni when you can use Holm, except simplicity.

*Theorem.* Holm controls the FWER at $\alpha$ under any dependence.

*Proof.* Let $m_0 \ge 1$ be the number of true nulls (if $m_0 = 0$ there are no false discoveries). Among the sorted hypotheses, let $H_{(j)}$ be the true null with the smallest p-value. At most $m - m_0$ hypotheses (the false nulls) can come before it, so $j \le m - m_0 + 1$, and its threshold is $\alpha/(m - j + 1) \le \alpha/m_0$. Holm stops at the first failure, so it can make a false discovery only if it rejects $H_{(j)}$, which requires $p_{(j)} \le \alpha/(m - j + 1) \le \alpha/m_0$. So
$$\text{FWER} \le P\Big(\min_{i \in I_0} p_i \le \frac{\alpha}{m_0}\Big) \le m_0 \cdot \frac{\alpha}{m_0} = \alpha$$
by the union bound over the $m_0$ true nulls. $\blacksquare$

**Hochberg's step-up procedure** uses the same thresholds as Holm but starts from the largest p-value: find the largest $k$ with $p_{(k)} \le \alpha/(m - k + 1)$ and reject $H_{(1)}, \dots, H_{(k)}$. It is more powerful than Holm but needs independence or positive dependence of the tests; it is less common than Holm because the gain is usually small.

**When is FWER control right?** When the cost of a single false positive is high and the number of tests is moderate: a clinical trial with a few primary endpoints, a set of planned comparisons after an analysis of variance, or a genome-wide association study, where the field standard is a genome-wide significance threshold of $5 \times 10^{-8}$, a Bonferroni correction of 0.05 for about a million effectively independent common variants. When $m$ is in the tens of thousands and you expect many real effects, FWER control throws away most of them: in the simulation later in this lesson, Holm finds 4 of 1,000 real effects where Benjamini-Hochberg finds 355.

Pause and predict: why can Holm never reject fewer hypotheses than Bonferroni? (Its first threshold equals Bonferroni's and every later threshold is larger, so if Bonferroni rejects $H_{(1)}, \dots, H_{(r)}$, all of these pass Holm's thresholds too.)

# The false discovery rate and Benjamini-Hochberg
**The procedure.** To control the FDR at level $q$:

1. sort the p-values, $p_{(1)} \le \dots \le p_{(m)}$;
2. find the largest $k$ such that $p_{(k)} \le \dfrac{k}{m}q$;
3. reject $H_{(1)}, \dots, H_{(k)}$ (reject nothing if no such $k$ exists).

The thresholds $q/m, 2q/m, \dots, q$ form a straight line through the origin with slope $q/m$ when plotted against rank. Plot the sorted p-values against their rank $k$: BH rejects everything up to the *last* point that lies on or below the line. This is a **step-up** procedure: it starts from the largest p-value and works down, so a p-value above its own threshold is still rejected if a larger p-value later in the list is below its threshold. That is the most common hand-calculation mistake, and the steps below include such a case.

::: viz steps | Step through Benjamini-Hochberg at $q = 0.05$ on ten sorted p-values. Watch rank 6: it fails its own threshold but is still rejected.
**The data.** $m = 10$ sorted p-values: 0.0001, 0.0008, 0.0021, 0.0042, 0.0091, 0.0310, 0.0340, 0.0410, 0.2200, 0.6100. The BH thresholds $kq/m$ are $0.005k$: 0.005, 0.010, 0.015, 0.020, 0.025, 0.030, 0.035, 0.040, 0.045, 0.050.
--- step
**Compare each with its threshold.** Ranks 1 to 5 pass (0.0091 $\le$ 0.025). Rank 6 fails: 0.0310 $>$ 0.030. Rank 7 passes: 0.0340 $\le$ 0.035. Rank 8 fails: 0.0410 $>$ 0.040. Ranks 9 and 10 fail.
--- step
**Take the largest passing rank.** It is $k = 7$. BH rejects the hypotheses with the seven smallest p-values, **including rank 6**, which failed its own comparison. A step-down reading that stopped at the first failure would wrongly report 5.
--- step
**Compare with the FWER methods.** Bonferroni's threshold is 0.005, so it rejects 4. Holm's thresholds are $0.05/10, 0.05/9, \dots$; it passes ranks 1 to 4 and stops at rank 5 because 0.0091 $>$ 0.05/6 = 0.00833, so it also rejects 4.
--- step
**Adjusted p-values.** BH-adjusted p-values are $\tilde p_{(k)} = \min_{j \ge k} \min(1, m p_{(j)}/j)$: 0.0010, 0.0040, 0.0070, 0.0105, 0.0182, 0.0486, 0.0486, 0.0512, 0.2444, 0.6100. Rejecting those with $\tilde p \le 0.05$ gives the same seven. Ranks 6 and 7 share 0.0486 because the minimum over later ranks pulls rank 6 down to rank 7's value.
:::

**Adjusted p-values.** Software reports, for each hypothesis, the smallest $q$ at which BH would reject it:
$$\tilde p_{(k)} = \min_{j \ge k} \min\!\left(1, \frac{m\,p_{(j)}}{j}\right).$$
The minimum over $j \ge k$ enforces monotonicity and implements the step-up rule. "Adjusted p-value" is the standard name (DESeq2 calls the column `padj`), but an adjusted p-value is not a p-value: it is not uniform under the null and it is not the probability of anything. It is a threshold: the gene is a discovery in any list with FDR target at least $\tilde p$.

**Why the line has slope $q/m$: an estimate of the FDP.** Suppose you reject every hypothesis with $p \le t$. The number of rejections is $R(t) = \#\{i : p_i \le t\}$, and the expected number of false ones is $m_0 t \le m t$, since each null p-value is uniform. So a natural, conservative estimate of the FDP of that rule is
$$\widehat{\text{FDP}}(t) = \frac{m t}{R(t)}.$$
BH chooses the largest threshold $t$ with $\widehat{\text{FDP}}(t) \le q$. At $t = p_{(k)}$, $R(t) = k$, so the condition is $m p_{(k)}/k \le q$, which is exactly the BH rule. So BH is "reject as much as possible while the estimated false discovery proportion stays below $q$", and the adjusted p-value $m p_{(k)}/k$ is that estimate at the $k$th threshold. This is the second way of seeing BH, and the one that leads to Storey's improvement in the next section.

**The guarantee.** *Theorem (Benjamini and Hochberg, 1995).* If the null p-values are independent of each other and of the non-null p-values, and each is uniform on $(0, 1)$, then BH at level $q$ has
$$\text{FDR} = \frac{m_0}{m}q = \pi_0 q \le q.$$
The proof is the stretch problem. Its idea: the contribution of one null hypothesis $i$ to $E[V/R]$ is $\sum_k \frac{1}{k}P(i \text{ rejected and } R = k)$; given that $i$ is rejected when $R = k$, the event $R = k$ depends only on the other p-values, and $P(p_i \le kq/m) = kq/m$; the $k$ in the numerator cancels the $1/k$, leaving $q/m$ for every null, so $m_0 q/m$ in total. The bound holds with equality for continuous independent p-values: BH uses exactly $\pi_0 q$ of its FDR budget, which is why estimating $\pi_0$ can recover the rest.

**FWER versus FDR in practice.** In the simulation in the Python section (10,000 genes, 1,000 real effects of 1.5 standard deviations, 8 samples per group), Bonferroni and Holm each made 4 discoveries, all true; BH at $q = 0.1$ made 392 discoveries, of which 37 were false (FDP 0.094); and the raw 5% threshold made 1,225, of which 443 were false. FDR control is a middle way: hundreds of real findings, with a known and modest rate of false ones. Over 200 repeats of the same simulation, the average FDP of BH was 0.077, below its guarantee $\pi_0 q = 0.09$ (slightly below because Welch's test is a little conservative in small samples).

Pause and predict: if every hypothesis is null, what does BH reduce to, and what is its FWER? (BH rejects if any $p_{(k)} \le kq/m$; under the global null this is Simes' test, and its FWER equals its FDR, which is $q$ for independent tests.)

# p-value histograms, pi0 and q-values
**The two-group model.** Think of each hypothesis as null with probability $\pi_0$ and non-null with probability $1 - \pi_0$. Null p-values are uniform, with density 1; non-null p-values have some density $f_1$ concentrated near 0. The density of all the p-values is the mixture
$$f(p) = \pi_0 \cdot 1 + (1 - \pi_0) f_1(p).$$
This is why a **p-value histogram** is the first plot to make in any large-scale testing problem (MSMB calls it an important sanity check). A healthy histogram has a flat floor at height about $\pi_0$ (in density units), formed by the nulls, and a spike near 0 formed by the real effects.

::: viz svg | The histogram of the 10,000 p-values from the simulation in the Python section, 9,000 true nulls and 1,000 real effects. Notice the flat floor: the dashed line is where the 9,000 nulls should sit, $9{,}000 \times 0.05 = 450$ per bin, and the bars to the right scatter around it. The first bin holds 1,225 p-values, of which 443 are nulls and 782 real effects: even in the most significant bin, more than a third are false. Estimating the height of the floor from the right half of the histogram is Storey's estimate of $\pi_0$ (here 0.909, against the truth 0.9).
<svg viewBox="0 0 440 240" xmlns="http://www.w3.org/2000/svg" font-size="11" fill="currentColor" stroke="currentColor">
<line x1="40" y1="200" x2="420" y2="200"/><line x1="40" y1="200" x2="40" y2="30"/>
<rect x="41" y="39.8" width="17" height="160.2" fill-opacity="0.3" stroke-width="1"/>
<rect x="60" y="131.1" width="17" height="68.9" fill-opacity="0.3" stroke-width="1"/>
<rect x="79" y="134.5" width="17" height="65.5" fill-opacity="0.3" stroke-width="1"/>
<rect x="98" y="140.5" width="17" height="59.5" fill-opacity="0.3" stroke-width="1"/>
<rect x="117" y="137.9" width="17" height="62.1" fill-opacity="0.3" stroke-width="1"/>
<rect x="136" y="138.1" width="17" height="61.9" fill-opacity="0.3" stroke-width="1"/>
<rect x="155" y="141.8" width="17" height="58.2" fill-opacity="0.3" stroke-width="1"/>
<rect x="174" y="140.9" width="17" height="59.1" fill-opacity="0.3" stroke-width="1"/>
<rect x="193" y="141.9" width="17" height="58.1" fill-opacity="0.3" stroke-width="1"/>
<rect x="212" y="140.4" width="17" height="59.6" fill-opacity="0.3" stroke-width="1"/>
<rect x="231" y="143.9" width="17" height="56.1" fill-opacity="0.3" stroke-width="1"/>
<rect x="250" y="138.0" width="17" height="62.0" fill-opacity="0.3" stroke-width="1"/>
<rect x="269" y="140.5" width="17" height="59.5" fill-opacity="0.3" stroke-width="1"/>
<rect x="288" y="142.6" width="17" height="57.4" fill-opacity="0.3" stroke-width="1"/>
<rect x="307" y="144.9" width="17" height="55.1" fill-opacity="0.3" stroke-width="1"/>
<rect x="326" y="135.3" width="17" height="64.7" fill-opacity="0.3" stroke-width="1"/>
<rect x="345" y="145.9" width="17" height="54.1" fill-opacity="0.3" stroke-width="1"/>
<rect x="364" y="141.7" width="17" height="58.3" fill-opacity="0.3" stroke-width="1"/>
<rect x="383" y="136.3" width="17" height="63.7" fill-opacity="0.3" stroke-width="1"/>
<rect x="402" y="136.3" width="17" height="63.7" fill-opacity="0.3" stroke-width="1"/>
<line x1="40" y1="141.2" x2="420" y2="141.2" stroke-dasharray="5 3" stroke-width="1.5"/>
<text x="210" y="120" stroke="none">null level: 9,000 x 0.05 = 450 per bin</text>
<text x="64" y="51.8" stroke="none">1,225 below 0.05: 443 null + 782 real</text>
<text x="34" y="215" stroke="none">0</text>
<text x="224" y="215" stroke="none">0.5</text>
<text x="414" y="215" stroke="none">1</text>
<text x="160" y="232" stroke="none">p-value (bins of width 0.05)</text>
<text x="6" y="204" stroke="none">0</text>
<text x="6" y="138.6" stroke="none">500</text>
<text x="6" y="73.2" stroke="none">1000</text>
</svg>
:::

**Reading unhealthy histograms.** The shape tells you whether the tests themselves are trustworthy, before any correction.

- **A floor that rises towards 1** (a hump near $p = 1$) means the null p-values are not uniform: the tests are conservative. Common causes are discrete data with many low counts, one-sided tests applied in the wrong direction for some hypotheses, or an overestimated variance.
- **A floor that slopes up towards 0**, with no clear spike, usually means the tests are anti-conservative: an underestimated variance, pseudoreplication, or unmodelled batch effects. Every p-value is too small, and no correction can fix it, because every correction assumes the null p-values are valid.
- **A U shape**, with peaks at both ends, is a classic sign of a problem in the model, such as a mis-specified dispersion.
- **Spikes at particular values** (often $p = 1$) come from discreteness or from genes with all-zero counts.

**Storey's estimate of $\pi_0$.** p-values above some $\lambda$ (say 0.5) come almost entirely from nulls, which are uniform, so the expected number above $\lambda$ is at least $m_0(1 - \lambda)$ (with a little extra from non-nulls). Hence
$$\hat\pi_0(\lambda) = \frac{\#\{i : p_i > \lambda\}}{m(1 - \lambda)}$$
is a conservative (slightly upward biased) estimate of $\pi_0$. In the simulation, 4,547 of the 10,000 p-values exceeded 0.5, giving $\hat\pi_0 = 4{,}547/5{,}000 = 0.909$, close to the true 0.9. Choosing $\lambda$ trades bias (small $\lambda$ lets in more non-nulls) against variance (large $\lambda$ uses fewer p-values); Storey and Tibshirani (2003) smooth $\hat\pi_0(\lambda)$ over a grid of $\lambda$ values.

**Storey's FDR estimate and q-values.** Plugging $\hat\pi_0$ into the estimate of the FDP of the rule "reject when $p \le t$" gives
$$\widehat{\text{FDR}}(t) = \frac{\hat\pi_0\, m\, t}{R(t)}.$$
BH is this with $\hat\pi_0 = 1$, which is why it is conservative by the factor $\pi_0$. The **q-value** of a hypothesis is the smallest estimated FDR at which it would be called significant:
$$q_i = \min_{t \ge p_i} \widehat{\text{FDR}}(t).$$
So $q$-values are Storey's analogue of BH-adjusted p-values, smaller by roughly the factor $\hat\pi_0$. When $\pi_0$ is close to 1, as in most genomics experiments where only a few per cent of genes change, the two are nearly identical; when many hypotheses are non-null, the q-value approach gains noticeably. The interpretation of a q-value of 0.04 is: if you call this hypothesis and every hypothesis with a smaller p-value significant, you expect about 4% of that list to be false discoveries.

Pause and predict: in a histogram of 20,000 p-values, 7,800 lie above 0.6. Estimate $\pi_0$. (Answer: $7{,}800/(20{,}000 \times 0.4) = 0.975$, so about 2.5% of genes, roughly 500, appear to have real effects.)

# Local false discovery rates and empirical Bayes
The FDR is a property of a *list*: the expected fraction of false entries in everything above a threshold. It does not tell you how likely a particular hypothesis on the list is to be null. A gene with $p = 10^{-9}$ and a gene that only just made the cut are both on the list, and they are clearly not equally trustworthy.

**The local false discovery rate**, introduced by Efron, answers the per-hypothesis question. In the two-group model, by Bayes' theorem, the probability that a hypothesis is null given that its p-value is $p$ is
$$\text{fdr}(p) = P(\text{null} \mid p) = \frac{\pi_0 \cdot 1}{f(p)} = \frac{\pi_0}{\pi_0 + (1 - \pi_0) f_1(p)}.$$
Compare the **tail-area** false discovery rate of the rule "reject when $p \le t$", which conditions on $p \le t$ rather than $p = t$:
$$\text{Fdr}(t) = P(\text{null} \mid p \le t) = \frac{\pi_0 t}{F(t)}, \qquad F(t) = \pi_0 t + (1 - \pi_0)F_1(t).$$
The tail-area quantity averages the local one over everything at least as significant: $\text{Fdr}(t)$ is the average of $\text{fdr}(p)$ over $p \le t$, weighted by the density. Since $\text{fdr}$ increases with $p$ when $f_1$ is decreasing, the hypotheses at the edge of the list are *worse* than the list average: $\text{fdr}(t) \ge \text{Fdr}(t)$.

Two ways to see that inequality:

- **Algebraically**, when $f_1$ is decreasing, $F_1(t) \ge t f_1(t)$ (the average density on $[0, t]$ is at least the density at $t$), so $F(t) \ge t f(t)$, and $\text{Fdr}(t) = \pi_0 t/F(t) \le \pi_0/f(t) = \text{fdr}(t)$.
- **Numerically**, take $\pi_0 = 0.8$ and non-null p-values with density $f_1(p) = a p^{a-1}$, $a = 0.25$ (strongly concentrated near 0). At $t = 0.01$: $f(0.01) = 0.8 + 0.2 \times 0.25 \times 0.01^{-0.75} = 2.381$, so $\text{fdr}(0.01) = 0.8/2.381 = 0.336$; and $F(0.01) = 0.008 + 0.2 \times 0.01^{0.25} = 0.0712$, so $\text{Fdr}(0.01) = 0.008/0.0712 = 0.112$. A list cut at 0.01 is about 11% false overall, but a hypothesis right at the cut has a one-in-three chance of being null.

::: viz plot x=0.001:0.1 y=0:1.05 | Two curves for the two-group model with null proportion pi0 and non-null p-value density $a p^{a-1}$: the upper curve is the local fdr at p, the lower one the tail-area Fdr of the rule "reject when p is at most t", with the threshold on the horizontal axis. With pi0 = 0.8 and a = 0.25, at 0.01 the local fdr is 0.336 and the tail-area Fdr only 0.112; at 0.05 they are 0.629 and 0.297. Drag a towards 0.05 (very strong signals) and both curves fall; drag pi0 up to 0.98, typical of genomics, and see how quickly even a small threshold becomes unreliable.
y = pi0/(pi0 + (1 - pi0)*a*x^(a - 1))
y = pi0*x/(pi0*x + (1 - pi0)*x^a)
param pi0 = 0.8 [0.5, 0.99]
param a = 0.25 [0.05, 0.9]
:::

**Empirical Bayes.** In a single test, the prior probability $\pi_0$ that the null is true is unknown and contested, which is why frequentist tests avoid it. With thousands of parallel tests, the data themselves estimate $\pi_0$ and $f$, from the histogram. This is **empirical Bayes**: use the ensemble of hypotheses to learn the prior, then apply Bayes' theorem to each one. Efron's work showed that large-scale testing turns the old frequentist-Bayesian argument into an estimation problem. The same idea runs through genomics: limma's moderated $t$ statistics borrow strength across genes to estimate variances, and DESeq2 shrinks dispersions and fold changes towards values learned from all genes.

Tools in practice: Efron's `locfdr` in R estimates $\text{fdr}$ from $z$ values, Strimmer's `fdrtool` estimates both $\text{fdr}$ and $\text{Fdr}$ from p-values (MSMB uses it on the airway data and finds $\hat\pi_0 \approx 0.88$), and Stephens' `ashr` uses effect sizes and their standard errors rather than p-values, giving the local false sign rate.

# Dependence between tests
The BH guarantee was proved for independent p-values. Real tests are rarely independent: genes in a pathway are co-expressed, nearby genetic variants are in linkage disequilibrium, and metrics in an A/B test are correlated. What survives?

**Positive dependence.** Benjamini and Yekutieli (2001) proved that BH still controls the FDR at $\pi_0 q$ when the test statistics have **positive regression dependency on a subset** (PRDS), roughly: when the null statistics are positively correlated with each other and with the others. This covers one-sided tests on positively correlated normal statistics and much of what happens in genomics. Simulations with realistic correlation structures show that BH is robust in practice, which is why it is used everywhere.

**Arbitrary dependence: Benjamini-Yekutieli.** For any dependence at all, replace $q$ by $q/c(m)$ with
$$c(m) = \sum_{k=1}^m \frac{1}{k} \approx \ln m + 0.577.$$
For $m = 10$, $c(m) = 2.929$; for $m = 10{,}000$, $c(m) = 9.788$, so BY at $q = 0.1$ uses an effective level of about 0.0102. The price is power: in the simulation, BY at $q = 0.1$ found 2 of 1,000 real effects. BY is the safe choice only when you have reason to fear strong negative or complex dependence; for most genomics problems it is needlessly strict.

**The variability of the FDP.** Dependence matters less for the *average* FDP than for its *spread*. In a simulation with 1,000 tests (100 real effects), BH at $q = 0.1$ was run 4,000 times with independent null statistics and 4,000 times with null statistics sharing a common factor (pairwise correlation 0.5). The mean FDP was 0.090 with independence and 0.071 with correlation: controlled in both cases. But the standard deviation of the FDP was 0.031 with independence and 0.169 with correlation, and the chance that a single run's FDP exceeded 0.2 rose from 0.0005 to 0.092. Correlated tests make false discoveries arrive in clumps: most runs have very few, and occasional runs have a great many, as when a batch effect shifts thousands of genes together. FDR control is a promise about the average, and your experiment is one draw.

**Correlation inside a gene set.** Dependence also means the *number* of tests is not the number of independent questions. A million genetic variants behave like roughly a million independent tests for common variants in European-ancestry samples, which is the origin of $5 \times 10^{-8}$; a panel of 50 highly correlated metrics behaves like far fewer than 50. Permutation methods (permute sample labels, recompute all statistics, and record the minimum p-value each time) give exact FWER control under the actual dependence structure; this is the Westfall-Young approach.

# Filtering and weighting to gain power
Since the multiple testing burden grows with $m$, an obvious idea is to test fewer hypotheses. Genes with almost no reads, for instance, have essentially no power to be detected: removing them before correction shrinks $m$ and makes the BH thresholds $kq/m$ larger for everything that remains. This is legitimate, but only under one condition.

**Independent filtering.** Bourgon, Gentleman and Huber (2010) showed that a filter preserves error control if, **for the true nulls, the filter statistic is independent of the test statistic**. A good example: for a two-sample $t$ test on normal data, the overall mean of a gene across all samples (ignoring the group labels) is independent of the $t$ statistic under the null. So filtering out genes with a low overall mean removes many low-power tests without distorting the null p-values of the genes kept. DESeq2 does this automatically: its `results()` function chooses a threshold on the mean of normalised counts that maximises the number of discoveries, and genes filtered out get `padj = NA`.

**Filters that break error control.** Filtering on anything that uses the group labels is not independent. Keeping only genes with a large observed fold change, or with a large difference in variance between groups, selects precisely the null genes whose noise happened to look like an effect; their p-values are then no longer uniform and the corrected list contains more false discoveries than claimed. The test of a filter: could you compute it if the labels were shuffled, and would its distribution be unchanged? If not, do not filter on it.

**Independent hypothesis weighting (IHW).** Rather than keeping or dropping hypotheses, Ignatiadis, Klaus, Zaugg and Huber (2016) give them **weights**, learned from an informative covariate (such as mean expression) that is independent of the p-value under the null but related to power. Hypotheses in high-power strata get larger thresholds, those in low-power strata smaller ones, with the weights averaging 1 so that FDR control is kept. MSMB (Section 6.11) reports that on the airway RNA-seq data at 10% FDR, IHW finds 4,892 genes against 4,099 for unweighted BH. To avoid overfitting, IHW learns the weights for each fold of hypotheses from the other folds.

**Pre-specify, do not shop.** Choosing a filter threshold by trying several and keeping the one with the most discoveries is fine only when the procedure is designed for it (as in DESeq2 and IHW, whose theory accounts for the search). Choosing among different correction methods, FDR levels or families after seeing which gives the most hits is p-hacking at the level of the whole analysis.

# Multiple testing in Python
`statsmodels.stats.multitest.multipletests` implements every procedure in this lesson; `scipy.stats.false_discovery_control` gives BH and BY adjusted p-values directly. The code below runs the simulation used throughout this lesson; it was run with NumPy 2.5, SciPy 1.18 and statsmodels 0.15.

```python
import numpy as np
from scipy import stats
from statsmodels.stats.multitest import multipletests

# Simulate 10,000 "genes": 9,000 with no difference, 1,000 shifted by 1.5 sd, 8 samples per group
rng = np.random.default_rng(2026)
m, m1, n = 10_000, 1_000, 8
x = rng.normal(size=(m, n))
y = rng.normal(size=(m, n))
y[:m1] += 1.5
truth = np.arange(m) < m1                       # True for the 1,000 real effects
p = stats.ttest_ind(x, y, axis=1, equal_var=False).pvalue

def report(name, reject):
    V = np.sum(reject & ~truth)                 # false discoveries
    S = np.sum(reject & truth)                  # true discoveries
    R = reject.sum()
    print(f"{name:<12} R = {R:5d}  V = {V:4d}  FDP = {V / max(R, 1):.3f}  power = {S / m1:.3f}")

report("raw 0.05", p < 0.05)
report("Bonferroni", multipletests(p, alpha=0.05, method="bonferroni")[0])
report("Holm", multipletests(p, alpha=0.05, method="holm")[0])
report("BH q=0.1", multipletests(p, alpha=0.1, method="fdr_bh")[0])
report("BY q=0.1", multipletests(p, alpha=0.1, method="fdr_by")[0])

# BH-adjusted p-values: SciPy and statsmodels agree
adj = stats.false_discovery_control(p, method="bh")
print(np.allclose(adj, multipletests(p, method="fdr_bh")[1]))   # True

# Storey's estimate of the proportion of true nulls, with lambda = 0.5
pi0_hat = np.mean(p > 0.5) / (1 - 0.5)
print(f"pi0 estimate = {pi0_hat:.3f}  (truth 0.9)")

# The p-value histogram in 20 bins of width 0.05
print(np.histogram(p, bins=20, range=(0, 1))[0])
```

The output was:

```
raw 0.05     R =  1225  V =  443  FDP = 0.362  power = 0.782
Bonferroni   R =     4  V =    0  FDP = 0.000  power = 0.004
Holm         R =     4  V =    0  FDP = 0.000  power = 0.004
BH q=0.1     R =   392  V =   37  FDP = 0.094  power = 0.355
BY q=0.1     R =     2  V =    0  FDP = 0.000  power = 0.002
True
pi0 estimate = 0.909  (truth 0.9)
[1225  527  501  455  475  473  445  452  444  456  429  474  455  439
  421  495  414  446  487  487]
```

Read the table row by row. The raw threshold finds most real effects but more than a third of its list is false. Bonferroni and Holm make no false discoveries but find almost nothing, because with 8 samples per group very few genes can reach $p \le 5 \times 10^{-6}$. BH keeps the false fraction near its target and finds 355 of the 1,000 real effects. BY is close to Bonferroni here.

Points that catch people out:

- `multipletests` returns a tuple `(reject, pvals_corrected, alphacSidak, alphacBonf)`; take `[0]` for the decisions and `[1]` for the adjusted p-values.
- The BH method is `method="fdr_bh"` (not `"bh"`), BY is `"fdr_by"`, Hochberg is `"simes-hochberg"`, and Storey-type two-stage procedures are `"fdr_tsbh"` and `"fdr_tsbky"`. The default method is `"hs"` (Holm-Šidák), so always name the method.
- `alpha` is the FDR level for FDR methods and the FWER level for FWER methods.
- Missing p-values (genes that could not be tested) must be removed before correction and handled explicitly; `NaN` values propagate.
- Correct across the whole family at once. Correcting each batch of a loop separately gives a different, weaker guarantee.

# Multiple testing in genomics and single-cell analysis
**Differential expression.** A bulk RNA-seq differential expression analysis tests every gene and reports BH-adjusted p-values; DESeq2's `padj`, edgeR's `FDR` and limma's `adj.P.Val` are all BH by default. A list "at 10% FDR" means that on average about 10% of those genes are expected to be false discoveries, so a list of 400 genes probably contains around 40 duds, and the ones with adjusted p-values close to 0.1 are the most likely to be among them (the local fdr argument). Always look at the p-value histogram first: if the floor is not flat, fix the model before believing any adjusted p-value.

**Genome-wide association studies.** GWAS use FWER control with the conventional threshold $5 \times 10^{-8}$, because a single false locus can mislead years of functional work, and because the number of effectively independent common variants is about a million. Fine-mapping and polygenic methods then use the full distribution of statistics rather than a list.

**Single-cell analysis: which family?** Single-cell workflows test in several layers, and each needs its family defined. Differential expression between conditions within a cell type tests every gene, and BH is applied across genes, often separately within each cell type (which should be stated, because the guarantee then holds per cell type rather than for the whole study). Marker gene detection tests every gene in every cluster against the rest; scanpy's `rank_genes_groups` reports `pvals_adj` corrected by BH across genes within each cluster by default (Bonferroni is available with `corr_method="bonferroni"`).

**A correction does not fix a broken test.** Every procedure in this lesson assumes that the null p-values are valid (uniform or super-uniform). The two main single-cell failures from the previous lesson violate exactly that assumption:

- **Pseudoreplication.** Treating cells as independent replicates when the replicates are donors makes nearly every null p-value too small. Squair et al. (2021) showed that this produces hundreds of false discoveries in real data even after BH correction. BH applied to invalid p-values controls nothing. The fix is upstream: pseudobulk aggregation per donor, then a bulk method, then BH.
- **Double dipping.** Marker p-values computed between clusters found on the same data are not uniform under any meaningful null, so their adjusted values are not false discovery rates. Use them to rank genes for annotation, and do not report "$\text{padj} < 0.05$" as evidence that clusters differ.

**Reporting.** A well reported analysis states the family, the method (BH, Holm, Storey), the level, the number of hypotheses tested and the number filtered out, shows the p-value histogram, and gives effect sizes with intervals for the discoveries. The Single-cell Best Practices book (differential gene expression chapter) and Heumos et al. (2023) recommend pseudobulk or mixed-model tests across samples followed by BH correction, and caution against over-interpreting marker gene p-values.

All data in this lesson are simulated; no real patient or donor data are involved.

# How this is assessed
Question types and the method for each:

- **"How many false positives?"** Use $E[V] = m_0\alpha$ (no independence needed) and $P(V \ge 1) = 1 - (1 - \alpha)^{m_0}$ (needs independence), or the bound $m_0\alpha$.
- **"Apply Bonferroni, Holm and BH to these p-values."** Sort first. Write a table with columns: rank $k$, $p_{(k)}$, Bonferroni threshold $\alpha/m$, Holm threshold $\alpha/(m - k + 1)$, BH threshold $kq/m$. For Holm, stop at the first failure. For BH, find the **largest** passing rank and reject everything up to it, even ranks that failed. State the number rejected by each.
- **"Compute adjusted p-values."** Bonferroni $\min(1, mp)$; BH $\min_{j \ge k}(m p_{(j)}/j)$, working from the largest p-value downwards to enforce monotonicity.
- **"Prove that ... controls ..."** Bonferroni and Holm by the union bound; FDR $\le$ FWER from $V/\max(R, 1) \le \mathbf{1}\{V \ge 1\}$; BH by the conditioning argument in the stretch problem.
- **"Interpret this histogram / estimate $\pi_0$."** Identify the flat floor, estimate $\pi_0$ from the region above $\lambda$, comment on any departures from flatness.
- **"Which procedure, and why?"** Decide the cost of one false positive (FWER) against the value of many leads (FDR); consider dependence (BH under positive dependence, BY for arbitrary, permutation for exact FWER).
- **"Criticise this analysis."** Check the family, whether filtering used the labels, whether the per-test p-values are valid (unit of replication, double dipping), whether $q$ was chosen in advance, and whether "10% FDR" has been misread as "each gene has a 10% chance of being false".

# Worked examples
::: example d1 | How many false positives?
A researcher tests 20 independent hypotheses, all of which are actually null, each at the 5% level. (a) Find the expected number of significant results. (b) Find the probability that at least one is significant. (c) What per-test level would Bonferroni use to keep the family-wise error rate at 5%, and what would the probability of at least one false positive then be?
--- solution
**(a)** Each null test is significant with probability 0.05, so by linearity $E[V] = 20 \times 0.05 = 1$.

**(b)** By independence, $P(V \ge 1) = 1 - 0.95^{20} = 1 - 0.3585 = 0.642$.

**(c)** Bonferroni tests each at $0.05/20 = 0.0025$. Then $P(V \ge 1) = 1 - (1 - 0.0025)^{20} = 0.0488$, just under 0.05. (The exact Šidák level for independent tests would be $1 - 0.95^{1/20} = 0.002561$.)
:::

::: example d2 | Bonferroni, Holm and BH on the same p-values
Ten hypotheses give sorted p-values 0.0001, 0.0008, 0.0021, 0.0042, 0.0091, 0.0310, 0.0340, 0.0410, 0.2200, 0.6100. Find which hypotheses are rejected by (a) Bonferroni and (b) Holm, each controlling the FWER at 0.05, and (c) Benjamini-Hochberg controlling the FDR at 0.05. (d) Give the BH-adjusted p-value of the sixth hypothesis.
--- solution
| $k$ | $p_{(k)}$ | Holm $0.05/(11 - k)$ | BH $0.005k$ |
|---|---|---|---|
| 1 | 0.0001 | 0.00500 | 0.005 |
| 2 | 0.0008 | 0.00556 | 0.010 |
| 3 | 0.0021 | 0.00625 | 0.015 |
| 4 | 0.0042 | 0.00714 | 0.020 |
| 5 | 0.0091 | 0.00833 | 0.025 |
| 6 | 0.0310 | 0.01000 | 0.030 |
| 7 | 0.0340 | 0.01250 | 0.035 |
| 8 | 0.0410 | 0.01667 | 0.040 |
| 9 | 0.2200 | 0.02500 | 0.045 |
| 10 | 0.6100 | 0.05000 | 0.050 |

**(a)** Bonferroni threshold $0.05/10 = 0.005$: $p_{(1)}$ to $p_{(4)}$ are below it (0.0042 $\le$ 0.005). Reject 4.

**(b)** Holm: ranks 1 to 4 pass; rank 5 fails ($0.0091 > 0.00833$), so stop. Reject 4.

**(c)** BH: ranks 1 to 5 pass, rank 6 fails ($0.0310 > 0.030$), rank 7 passes ($0.0340 \le 0.035$), rank 8 fails ($0.0410 > 0.040$), ranks 9 and 10 fail. The largest passing rank is 7, so reject the seven hypotheses with the smallest p-values, including rank 6.

**(d)** $\tilde p_{(6)} = \min_{j \ge 6}(10\,p_{(j)}/j) = \min(0.0517, 0.0486, 0.0513, 0.2444, 0.61) = 0.0486$. It is below 0.05, consistent with rank 6 being rejected.
:::

::: example d2 | Estimating pi0 and the FDR of a threshold
An experiment tests 10,000 genes. The p-value histogram has a flat right half, with 4,300 p-values above 0.5. The analyst rejects every gene with $p \le 0.01$, which gives 900 discoveries. (a) Estimate $\pi_0$. (b) Estimate the FDR of this rule using Storey's method, and compare with the BH-style estimate. (c) Explain what the answer means for the 900 genes.
--- solution
**(a)** $\hat\pi_0 = 4{,}300/(10{,}000 \times 0.5) = 0.86$, so about 14% of genes, roughly 1,400, appear to have real effects.

**(b)** Expected false discoveries at threshold 0.01: $\hat\pi_0 m t = 0.86 \times 10{,}000 \times 0.01 = 86$. So $\widehat{\text{FDR}} = 86/900 = 0.096$. The BH-style estimate, which takes $\pi_0 = 1$, is $100/900 = 0.111$.

**(c)** About 86 of the 900 genes are expected to be false discoveries (roughly one in eleven), and the genes with p-values near 0.01 are the most likely to be among them. It does not mean each gene has a 9.6% chance of being false; that would need the local fdr.
:::

::: example d3 | Reading a simulation table
A simulation tests 10,000 genes, 1,000 with a real effect, using Welch $t$ tests with 8 samples per group. The results are: raw $p < 0.05$, 1,225 rejections of which 443 false; Bonferroni at 0.05, 4 rejections, none false; BH at $q = 0.1$, 392 rejections of which 37 false. (a) Check that the raw result matches what theory predicts for the false positives. (b) Compute each method's FDP and power. (c) Explain why BH's FDP need not equal 0.1, and what BH guarantees. (d) Recommend a method for an exploratory screen, and justify it.
--- solution
**(a)** $E[V] = m_0\alpha = 9{,}000 \times 0.05 = 450$; the observed 443 is well within the expected chance variation (standard deviation $\sqrt{9{,}000 \times 0.05 \times 0.95} \approx 20.7$).

**(b)** Raw: FDP $443/1{,}225 = 0.362$, power $782/1{,}000 = 0.782$. Bonferroni: FDP 0, power $4/1{,}000 = 0.004$. BH: FDP $37/392 = 0.094$, power $355/1{,}000 = 0.355$.

**(c)** The FDR is an expectation over repeated experiments; any single run's FDP varies around it. For independent tests BH gives $\text{FDR} = \pi_0 q = 0.9 \times 0.1 = 0.09$, and this run's 0.094 is close to that (over 200 repeats the average FDP was 0.077). BH guarantees the average, not each run.

**(d)** BH at $q = 0.1$: an exploratory screen will be followed up, so a list of 392 candidates of which about 9% are false is far more useful than 4 certain hits, while the raw threshold's 36% false rate would waste a third of the follow-up effort. Bonferroni is the right choice only if a single false positive were very costly.
:::

::: example d3 | Local and tail-area false discovery rates
In a two-group model, a proportion $\pi_0 = 0.8$ of hypotheses are null, and non-null p-values have density $f_1(p) = 0.25\,p^{-0.75}$ on $(0, 1)$. (a) Show that $f_1$ is a density and find $F_1(t)$. (b) Compute the local fdr and the tail-area Fdr at $t = 0.001$ and $t = 0.01$. (c) Explain why the local fdr is larger, and what that means for a gene with $p = 0.01$ on a list cut at 0.01.
--- solution
**(a)** $\int_0^1 0.25\,p^{-0.75}\,dp = [p^{0.25}]_0^1 = 1$, so $f_1$ is a density, with $F_1(t) = t^{0.25}$.

**(b)** $f(t) = 0.8 + 0.2 \times 0.25\,t^{-0.75}$ and $F(t) = 0.8t + 0.2\,t^{0.25}$.
At $t = 0.001$: $t^{-0.75} = 177.8$, so $f = 0.8 + 8.89 = 9.69$ and $\text{fdr} = 0.8/9.69 = 0.083$; $F = 0.0008 + 0.2 \times 0.1778 = 0.0364$, so $\text{Fdr} = 0.0008/0.0364 = 0.022$.
At $t = 0.01$: $f = 2.381$, $\text{fdr} = 0.336$; $F = 0.0712$, $\text{Fdr} = 0.112$.

**(c)** The Fdr averages the probability of being null over all hypotheses with $p \le t$, most of which have much smaller p-values and are very likely real. A hypothesis exactly at the cut is among the weakest on the list, so its own probability of being null (0.336) is about three times the list average (0.112). The list is about 11% false, but the gene at its edge is a one-in-three bet.
:::

::: stretch | Why Benjamini-Hochberg controls the FDR
Let $p_1, \dots, p_m$ be p-values, where the $m_0$ null p-values are uniform on $(0, 1)$ and independent of each other and of the non-null p-values. Let BH at level $q$ reject $R$ hypotheses. Write $N(k) = \#\{j : p_j \le kq/m\}$, so that $R = \max\{k : N(k) \ge k\}$ (with $R = 0$ if there is none). (a) Explain why $R$ is the BH number of rejections, and why hypothesis $i$ is rejected if and only if $p_i \le Rq/m$. (b) For a null $i$, let $R^{(i)}$ be the number of rejections when $p_i$ is replaced by 0. Show that on the event $\{p_i \le kq/m\}$, $R = k$ if and only if $R^{(i)} = k$. (c) Deduce that $E\big[\mathbf{1}\{i \text{ rejected}\}/\max(R, 1)\big] = q/m$. (d) Conclude that $\text{FDR} = \pi_0 q$.
--- solution
**(a)** $p_{(k)} \le kq/m$ holds exactly when at least $k$ p-values are at most $kq/m$, that is, $N(k) \ge k$. So the largest $k$ with $p_{(k)} \le kq/m$ is $R = \max\{k : N(k) \ge k\}$, and BH rejects the $R$ smallest p-values. Moreover $N(R) = R$ exactly: $N(R) \ge R$ by definition, and if $N(R) > R$ then $N(R + 1) \ge N(R) \ge R + 1$ (since $N$ is non-decreasing), contradicting the maximality of $R$. So the $R$ smallest p-values are precisely those with $p_i \le Rq/m$, and hypothesis $i$ is rejected if and only if $p_i \le Rq/m$.

**(b)** Let $N^{(i)}(k)$ be the count with $p_i$ replaced by 0. For thresholds $kq/m \ge p_i$, $p_i$ is counted either way, so $N^{(i)}(k') = N(k')$ for all $k' \ge k$ when $p_i \le kq/m$. Suppose $p_i \le kq/m$. If $R = k$, then $N^{(i)}(k) = N(k) \ge k$ and, for every $k' > k$, $N^{(i)}(k') = N(k') < k'$; so $R^{(i)} = k$. Conversely, if $R^{(i)} = k$, then $N(k) = N^{(i)}(k) \ge k$ and $N(k') = N^{(i)}(k') < k'$ for $k' > k$, so $R = k$.

**(c)** By (a), $\{i \text{ rejected}, R = k\} = \{p_i \le kq/m, R = k\}$, which by (b) equals $\{p_i \le kq/m, R^{(i)} = k\}$. $R^{(i)}$ depends only on the other p-values, so it is independent of $p_i$. Hence
$$E\left[\frac{\mathbf{1}\{i \text{ rejected}\}}{\max(R,1)}\right] = \sum_{k=1}^m \frac{1}{k}P\Big(p_i \le \frac{kq}{m}\Big)P(R^{(i)} = k) = \sum_{k=1}^m \frac{1}{k}\cdot\frac{kq}{m}P(R^{(i)} = k) = \frac{q}{m}\sum_{k=1}^m P(R^{(i)} = k) = \frac{q}{m},$$
since $R^{(i)} \ge 1$ always (with $p_i = 0$, $N^{(i)}(1) \ge 1$).

**(d)** $V/\max(R, 1) = \sum_{i \in I_0}\mathbf{1}\{i \text{ rejected}\}/\max(R, 1)$, so by linearity $\text{FDR} = m_0 \cdot q/m = \pi_0 q$. $\blacksquare$ Equality, not just an inequality, holds for continuous independent nulls; if null p-values are super-uniform (discrete tests), $P(p_i \le kq/m) \le kq/m$ and the FDR is at most $\pi_0 q$.
:::

# Common mistakes
- **Reading "FDR 10%" as "each discovery has a 10% chance of being false".** The FDR is an average over the list; discoveries near the threshold have a higher local fdr.
- **Applying BH as a step-down procedure**, stopping at the first p-value above its threshold. BH is step-up: find the largest passing rank.
- **Forgetting to sort** the p-values before comparing them with $kq/m$.
- **Correcting within small arbitrary families** (per chromosome, per batch, per loop iteration) to make the correction milder.
- **Filtering on a statistic that uses the labels**, such as observed fold change, before correction.
- **Correcting p-values that are invalid to begin with**: pseudoreplicated single-cell tests, or marker tests between clusters found on the same data. Correction assumes valid null p-values.
- **Treating adjusted p-values as p-values** (they are not uniform under the null) or as probabilities.
- **Choosing the FDR level, method or family after seeing the results.**
- **Using Bonferroni in an exploratory genomics screen**, where it discards almost all real effects, or BH in a confirmatory setting where a single false claim is costly.
- **Ignoring the p-value histogram.** A sloping or U-shaped floor means the tests need fixing before any correction is meaningful.

# Exam technique
- Always begin a by-hand multiple testing question by sorting the p-values and writing a table with rank, p-value and each method's threshold. Examiners award method marks for the table.
- Say explicitly "BH is step-up, so I take the largest $k$ with $p_{(k)} \le kq/m$", and point out any rank that is rejected despite failing its own comparison.
- When asked to justify a method, name the error rate it controls, its assumption about dependence, and why that error rate suits the context.
- For proofs, state the union bound by name, and define $V$, $R$ and the FDP (with $0/0 = 0$) before manipulating them.
- In interpretation, distinguish the FDR (an expectation), the FDP (this list's actual fraction, unknown), the q-value (the FDR of the list ending at this hypothesis) and the local fdr (this hypothesis's own probability of being null).

# Board notes
- **A level.** Multiple testing is not on the AQA 7357, Edexcel 9MA0 or OCR H240 specifications, though the logic (repeated tests at 5% give false positives) is a natural extension of their hypothesis testing content and appears in critique questions.
- **University.** Introductory statistics modules (MIT 18.05 style) mention the problem in their NHST classes and teach Bonferroni; data science, statistical learning and genomics modules teach Holm, BH, q-values and the two-group model. Cambridge Part II and MSc courses prove BH and study empirical Bayes in Efron's framework.
- **Genomics.** MSMB Chapter 6 (6.7 to 6.11) is the clearest free treatment: multiple testing, family-wise error rate, false discovery rate with the p-value histogram and BH, local fdr, and independent hypothesis weighting. DESeq2, edgeR and limma report BH by default; scanpy's `rank_genes_groups` uses BH within each group by default.

# Connections
- **Previous lesson, hypothesis testing and p-values:** uniformity of null p-values is the foundation of every procedure here, and the positive predictive value calculation is the FDR in miniature.
- **Estimation and confidence intervals:** simultaneous confidence intervals and false coverage rates are the interval versions of FWER and FDR control.
- **Bayesian inference:** the local fdr is a posterior probability; empirical Bayes estimates the prior from the many tests.
- **Single-cell genomics:** differential expression between conditions (pseudobulk then BH), marker genes after clustering (ranking, not confirmation), and highly variable gene selection, which is a filter.
- **Machine learning:** testing many models or hyperparameters on the same validation set is a multiple comparisons problem; held-out test sets and nested cross-validation are the remedy.
- **A/B testing at scale:** many metrics and many concurrent experiments call for FDR control or pre-registered primary metrics.

# Summary
- Testing $m_0$ true nulls at level $\alpha$ gives $E[V] = m_0\alpha$ false positives and $P(V \ge 1) = 1 - (1-\alpha)^{m_0}$ for independent tests: 0.642 for 20 tests.
- FWER $= P(V \ge 1)$; FDR $= E[V/\max(R, 1)]$; FDR $\le$ FWER, with equality under the global null.
- Bonferroni ($\alpha/m$) and Holm (step-down, $\alpha/(m - k + 1)$) control the FWER under any dependence, by the union bound; Holm is uniformly more powerful.
- BH: sort, find the largest $k$ with $p_{(k)} \le kq/m$, reject the $k$ smallest. It controls the FDR at exactly $\pi_0 q$ for independent continuous nulls and at most $\pi_0 q$ under positive dependence; BY divides $q$ by $\sum_{k=1}^m 1/k$ for arbitrary dependence.
- Adjusted BH p-values: $\tilde p_{(k)} = \min_{j \ge k}\min(1, m p_{(j)}/j)$.
- The p-value histogram is a mixture of a flat null floor and a spike near 0; Storey's $\hat\pi_0 = \#\{p > \lambda\}/(m(1 - \lambda))$ and q-values recover the factor $\pi_0$.
- The local fdr $\pi_0/f(p)$ is the probability that this hypothesis is null; it is larger than the tail-area Fdr at the threshold.
- Filters and weights must be independent of the p-values under the null. No correction rescues invalid per-test p-values: in single-cell analysis, test across donors first, then correct.

# Sources
- S. Holmes and W. Huber, *Modern Statistics for Modern Biology*, Chapter 6 "Testing": 6.7 Multiple testing, 6.8 The family wise error rate, 6.9 The false discovery rate (6.9.1 the p-value histogram, 6.9.2 the Benjamini-Hochberg algorithm), 6.10 The local FDR, 6.11 Independent hypothesis weighting.
- J. Orloff and J. Bloom, MIT 18.05 Introduction to Probability and Statistics (Spring 2022), MIT OpenCourseWare: Class 17 and Reading 18 on null hypothesis significance testing, for the single-test foundations.
- Y. Benjamini and Y. Hochberg, "Controlling the false discovery rate: a practical and powerful approach to multiple testing", *Journal of the Royal Statistical Society B* 57 (1995); Y. Benjamini and D. Yekutieli, "The control of the false discovery rate in multiple testing under dependency", *Annals of Statistics* 29 (2001).
- S. Holm, "A simple sequentially rejective multiple test procedure", *Scandinavian Journal of Statistics* 6 (1979).
- J. D. Storey and R. Tibshirani, "Statistical significance for genomewide studies", *PNAS* 100 (2003), for $\pi_0$ estimation and q-values; B. Efron, *Large-Scale Inference* (Cambridge University Press, 2010), for the two-group model and local fdr.
- R. Bourgon, R. Gentleman and W. Huber, "Independent filtering increases detection power for high-throughput experiments", *PNAS* 107 (2010); N. Ignatiadis, B. Klaus, J. Zaugg and W. Huber, "Data-driven hypothesis weighting increases detection power in genome-scale multiple testing", *Nature Methods* 13 (2016).
- J. W. Squair et al., "Confronting false discoveries in single-cell differential expression", *Nature Communications* 12 (2021); L. Heumos et al., "Best practices for single-cell analysis across modalities", *Nature Reviews Genetics* (2023); the Single-cell Best Practices online book, chapter on differential gene expression; scanpy documentation for `scanpy.tl.rank_genes_groups`.
- statsmodels documentation for `statsmodels.stats.multitest.multipletests`; SciPy documentation for `scipy.stats.false_discovery_control`.
- Every number in this lesson was computed in Python (NumPy 2.5, SciPy 1.18, statsmodels 0.15) and every code block was run. All data are simulated or invented for illustration.

# Retrieval
Q: Define the FWER and the FDR.
A: FWER $= P(V \ge 1)$, the probability of at least one false discovery. FDR $= E[V/\max(R, 1)]$, the expected proportion of discoveries that are false.
Q: Why is FDR $\le$ FWER?
A: $V/\max(R, 1) \le \mathbf{1}\{V \ge 1\}$ pointwise; take expectations.
Q: Probability of at least one false positive in 20 independent null tests at 5%?
A: $1 - 0.95^{20} = 0.642$.
Q: State Holm's procedure.
A: Sort p-values; compare $p_{(k)}$ with $\alpha/(m - k + 1)$; stop at the first failure and reject everything before it.
Q: State the Benjamini-Hochberg procedure.
A: Sort p-values; find the largest $k$ with $p_{(k)} \le kq/m$; reject $H_{(1)}, \dots, H_{(k)}$.
Q: What FDR does BH achieve for independent continuous null p-values?
A: Exactly $\pi_0 q = (m_0/m)q$.
Q: Formula for BH-adjusted p-values?
A: $\tilde p_{(k)} = \min_{j \ge k}\min(1, m p_{(j)}/j)$.
Q: Storey's estimate of $\pi_0$?
A: $\hat\pi_0 = \#\{p_i > \lambda\}/(m(1 - \lambda))$, for example with $\lambda = 0.5$.
Q: What is the local fdr?
A: $\text{fdr}(p) = \pi_0/f(p)$, the posterior probability that a hypothesis with p-value $p$ is null.
Q: When should you use Benjamini-Yekutieli?
A: Under arbitrary (possibly negative) dependence: run BH at $q/\sum_{k=1}^m 1/k$.
Q: What condition must an independent filter satisfy?
A: For true nulls, the filter statistic must be independent of the test statistic (for example, overall mean expression ignoring labels).
Q: Why does BH not rescue pseudoreplicated single-cell tests?
A: BH assumes valid (uniform) null p-values; pseudoreplication makes them too small, so the correction controls nothing.
Q: What is the genome-wide significance threshold and where does it come from?
A: $5 \times 10^{-8}$: Bonferroni at 0.05 for about a million effectively independent common variants.

# Questions
::: q numeric d1 id=mt-01 sec=1 answer=500 tol=0
An experiment tests 10,000 genes, none of which really changes, each at the 5% level. How many significant genes do you expect?
--- explanation
$E[V] = m_0\alpha = 10{,}000 \times 0.05 = 500$, all false positives.
:::

::: q mcq d2 id=mt-02 sec=1 kind=detail
Which is the best definition of the family for a multiple testing correction?
- [ ] The hypotheses tested on the same day
- [ ] Any convenient subset, so long as it is stated
- [x] The set of hypotheses over which the error guarantee should hold, matching the claim to be made, fixed before seeing the results
- [ ] Only the hypotheses that reached $p < 0.05$
--- explanation
The family must match the claim and be fixed in advance. Choosing subsets for convenience, or correcting only the significant ones, weakens the guarantee or invalidates it.
:::

::: q numeric d1 id=mt-03 sec=2 answer=0.401 tol=0.001
Ten independent true null hypotheses are each tested at the 5% level. Find the probability of at least one false positive.
--- explanation
$1 - 0.95^{10} = 0.401$.
:::

::: q mcq d2 id=mt-04 sec=2 kind=detail
In the standard multiple testing table, which quantities are observed?
- [ ] $V$ and $S$
- [x] $m$ and $R$
- [ ] $m_0$ and $m_1$
- [ ] $V$ and $R$
--- explanation
You know how many hypotheses you tested and how many you rejected. Whether each rejection is true or false ($V$, $S$) and how many nulls are true ($m_0$) are unknown.
:::

::: q numeric d1 id=mt-05 sec=2 answer=200 tol=0
20,000 genes are tested at the 1% level and none truly changes. How many false positives are expected? (No independence is assumed.)
--- explanation
$E[V] = 20{,}000 \times 0.01 = 200$ by linearity of expectation, which needs no independence.
:::

::: q mcq d2 id=mt-06 sec=2
Under the global null (every hypothesis null), how do the FDR and FWER of a procedure compare?
- [ ] FDR is always smaller
- [x] They are equal, because every discovery is false so $V/\max(R, 1) = \mathbf{1}\{R \ge 1\}$
- [ ] FDR is larger
- [ ] FDR is undefined
--- explanation
With $V = R$, the FDP is 1 whenever there is any rejection and 0 otherwise, so its expectation is the FWER.
:::

::: q numeric d1 id=mt-07 sec=3 answer=0.000005 tol=0 kind=detail
What per-test threshold does Bonferroni use for $m = 10{,}000$ tests and FWER 0.05?
--- explanation
$0.05/10{,}000 = 5 \times 10^{-6} = 0.000005$.
:::

::: q numeric d2 id=mt-08 sec=3 answer=3 tol=0
Five sorted p-values are 0.001, 0.010, 0.012, 0.040, 0.300. How many hypotheses does Holm's procedure reject at FWER 0.05?
--- explanation
Thresholds $0.05/5, 0.05/4, 0.05/3, 0.05/2, 0.05 = 0.01, 0.0125, 0.0167, 0.025, 0.05$. Ranks 1 to 3 pass; rank 4 fails ($0.040 > 0.025$), so stop: 3. Bonferroni (threshold 0.01) rejects only 2.
:::

::: q mcq d2 id=mt-09 sec=3
How does Holm's procedure compare with Bonferroni's?
- [ ] It needs independent tests
- [ ] It controls the FDR rather than the FWER
- [x] It controls the FWER under any dependence and always rejects at least as many hypotheses
- [ ] It sometimes rejects fewer hypotheses
--- explanation
Holm's thresholds start at Bonferroni's and increase, and its proof uses only the union bound, so it is uniformly more powerful with the same guarantee. It does not need independence and it controls the FWER, not the FDR.
:::

::: q numeric d2 id=mt-10 sec=3 answer=0.002561 tol=0.000002 kind=detail
Give the Šidák per-test level for 20 independent tests and FWER 0.05, to 6 decimal places.
--- explanation
$1 - 0.95^{1/20} = 0.002561$, barely above Bonferroni's 0.0025.
:::

::: q numeric d2 id=mt-11 sec=4 answer=4 tol=0
For the five p-values 0.001, 0.010, 0.012, 0.040, 0.300, how many hypotheses does Benjamini-Hochberg reject at $q = 0.05$?
--- explanation
BH thresholds $0.01k$: 0.01, 0.02, 0.03, 0.04, 0.05. Ranks 1 to 4 pass ($0.040 \le 0.040$), rank 5 fails. Largest passing rank 4: reject 4.
:::

::: q mcq d1 id=mt-12 sec=4 kind=detail
The false discovery rate is defined as:
- [ ] $V/R$ for the observed list
- [x] $E[V/\max(R, 1)]$
- [ ] $P(V \ge 1)$
- [ ] $V/m$
--- explanation
The FDR is the expectation of the false discovery proportion, with $0/0$ taken as 0. $V/R$ is the realised FDP (unobservable); $P(V \ge 1)$ is the FWER; $V/m$ is not a standard error rate.
:::

::: q numeric d2 id=mt-13 sec=4 answer=0.02 tol=0.0001
For the same five p-values (0.001, 0.010, 0.012, 0.040, 0.300), find the BH-adjusted p-value of the third hypothesis.
--- explanation
$\min_{j \ge 3}(5p_{(j)}/j) = \min(5 \times 0.012/3, 5 \times 0.04/4, 5 \times 0.3/5) = \min(0.02, 0.05, 0.3) = 0.02$.
:::

::: q mcq d2 id=mt-14 sec=4 kind=detail
Sorted p-values have $p_{(6)} > 6q/m$ but $p_{(7)} \le 7q/m$. What does BH do with hypothesis 6?
- [ ] Does not reject it, because it failed its threshold
- [x] Rejects it, because BH rejects every hypothesis up to the largest passing rank
- [ ] Rejects it only if $p_{(5)}$ also passed
- [ ] Removes it and repeats the procedure
--- explanation
BH is a step-up procedure: it finds the largest $k$ with $p_{(k)} \le kq/m$ and rejects all hypotheses with smaller p-values. Rank 6 is rejected.
:::

::: q numeric d2 id=mt-15 sec=4 answer=0.09 tol=0.0001
For independent continuous p-values, BH is run at $q = 0.1$ when 90% of hypotheses are null. What is its exact FDR?
--- explanation
$\text{FDR} = \pi_0 q = 0.9 \times 0.1 = 0.09$.
:::

::: q numeric d2 id=mt-16 sec=5 answer=0.975 tol=0.001
Of 20,000 p-values, 7,800 lie above $\lambda = 0.6$. Find Storey's estimate of $\pi_0$.
--- explanation
$7{,}800/(20{,}000 \times 0.4) = 0.975$.
:::

::: q mcq d2 id=mt-17 sec=5 kind=detail
A p-value histogram shows no spike near 0 and a floor that rises steadily towards $p = 1$. What is the most likely explanation?
- [ ] Many genes have strong real effects
- [x] The tests are conservative: null p-values are not uniform, for example because of discreteness or overestimated variance
- [ ] The tests are anti-conservative
- [ ] The correction was applied twice
--- explanation
Excess mass near 1 means null p-values are pushed upwards, the signature of conservative tests. Real effects would add a spike near 0; anti-conservative tests push mass towards 0.
:::

::: q mcq d2 id=mt-18 sec=5
What does a q-value of 0.04 for a gene mean?
- [ ] There is a 4% chance the gene is a false discovery
- [x] If this gene and all genes with smaller p-values are called significant, about 4% of that list is expected to be false
- [ ] The gene's p-value is 0.04
- [ ] 4% of all genes are null
--- explanation
A q-value is the estimated FDR of the list ending at that gene. The per-gene probability is the local fdr, which is usually larger for genes near the cut.
:::

::: q numeric d2 id=mt-19 sec=6 answer=0.3 tol=0.001
In a two-group model with $\pi_0 = 0.9$, the mixture density of p-values at $p = 0.002$ is $f(0.002) = 3$. Find the local fdr at that p-value.
--- explanation
$\text{fdr}(p) = \pi_0/f(p) = 0.9/3 = 0.3$.
:::

::: q mcq d3 id=mt-20 sec=6 kind=detail
When the non-null p-value density is decreasing, how does the local fdr at the threshold $t$ compare with the tail-area Fdr of rejecting $p \le t$?
- [x] $\text{fdr}(t) \ge \text{Fdr}(t)$
- [ ] $\text{fdr}(t) \le \text{Fdr}(t)$
- [ ] They are always equal
- [ ] It depends only on $\pi_0$
--- explanation
The Fdr averages the local fdr over all $p \le t$, where it is smaller, so the value at the boundary exceeds the average (0.336 against 0.112 in the lesson's example).
:::

::: q mcq d2 id=mt-21 sec=7
When is the Benjamini-Yekutieli procedure the right choice over BH?
- [ ] Whenever $m > 1{,}000$
- [ ] When tests are independent
- [x] When the dependence between tests could be arbitrary, including negative, so BH's guarantee is not assured
- [ ] When you want more discoveries
--- explanation
BY controls the FDR under any dependence at the cost of power. BH is already valid for independent and positively dependent tests, and BY always gives fewer discoveries.
:::

::: q numeric d2 id=mt-22 sec=7 answer=2.929 tol=0.001 kind=detail
Compute the Benjamini-Yekutieli constant $c(m) = \sum_{k=1}^m 1/k$ for $m = 10$, to 3 decimal places.
--- explanation
$1 + 1/2 + \dots + 1/10 = 2.929$, so BY at $q = 0.05$ runs BH at $0.05/2.929 = 0.0171$.
:::

::: q mcq d3 id=mt-23 sec=7
Null test statistics are positively correlated through a shared factor. Compared with independent tests, what happens to BH's false discovery proportion?
- [ ] Its average rises far above $q$
- [x] Its average stays controlled, but it becomes much more variable from run to run, with occasional runs having many false discoveries
- [ ] It becomes exactly $q$ in every run
- [ ] It is always zero
--- explanation
In the lesson's simulation the mean FDP was 0.071 with correlation and 0.090 without, but its standard deviation rose from 0.031 to 0.169. FDR control is about the average.
:::

::: q mcq d2 id=mt-24 sec=8 kind=detail
Which filter applied before BH preserves FDR control in a two-group $t$ test analysis?
- [x] Removing genes with low overall mean expression, computed ignoring the group labels
- [ ] Removing genes with small observed fold change between groups
- [ ] Keeping genes whose variance differs most between groups
- [ ] Keeping only genes with $p < 0.1$
--- explanation
The overall mean is independent of the $t$ statistic under the null. Filters based on fold change, group variances or the p-values themselves use the labels and select nulls whose noise looked like signal.
:::

::: q mcq d2 id=mt-25 sec=8
Why does independent filtering increase the number of discoveries?
- [ ] It makes the remaining p-values smaller
- [x] It reduces $m$, so the BH thresholds $kq/m$ rise for the hypotheses kept, while removing mostly tests with little power
- [ ] It removes all true nulls
- [ ] It changes the FDR level
--- explanation
The p-values of the kept genes are unchanged; it is the smaller denominator $m$ that helps. Filtered genes are mainly low-count, low-power ones, so few real discoveries are lost.
:::

::: q mcq d1 id=mt-26 sec=9 kind=detail
Which `statsmodels` call gives Benjamini-Hochberg decisions at FDR 0.1 for an array `p`?
- [ ] `multipletests(p, alpha=0.1)`
- [ ] `multipletests(p, alpha=0.1, method="bh")`
- [x] `multipletests(p, alpha=0.1, method="fdr_bh")[0]`
- [ ] `multipletests(p, alpha=0.1, method="fdr_bh")[1]`
--- explanation
The method name is `"fdr_bh"`, and element `[0]` holds the reject decisions; `[1]` holds the adjusted p-values. The default method is Holm-Šidák, and `"bh"` is not a valid name.
:::

::: q numeric d1 id=mt-27 sec=10 answer=0.00000005 tol=0 kind=detail
What is the conventional genome-wide significance threshold in GWAS?
--- explanation
$5 \times 10^{-8}$, Bonferroni at 0.05 for about a million effectively independent common variants.
:::

::: q mcq d2 id=mt-28 sec=10
Cells from 3 patients and 3 controls are compared gene by gene with cell-level Wilcoxon tests, and BH is applied. Why is the resulting list unreliable?
- [ ] BH needs at least 10 samples
- [x] The cell-level p-values are invalid (pseudoreplication makes them far too small), and BH assumes valid null p-values
- [ ] Wilcoxon tests cannot be corrected
- [ ] BH should have been replaced by Bonferroni
--- explanation
No correction fixes invalid per-test p-values. Aggregate to pseudobulk per donor first, test, then apply BH. Bonferroni on invalid p-values is still invalid.
:::

::: q mcq d2 id=mt-29 sec=11
A team will follow up a list of candidate genes with cheap experiments and can tolerate some duds. Which approach is most appropriate?
- [ ] Bonferroni at 0.05
- [x] Benjamini-Hochberg at a pre-specified FDR such as 0.1
- [ ] No correction, raw $p < 0.05$
- [ ] Holm at 0.01
--- explanation
An exploratory screen values many leads with a controlled fraction of false ones: FDR control. FWER methods discard most real effects; no correction lets the false fraction balloon (36% in the lesson's simulation).
:::

::: q written d2 id=mt-30 sec=3 marks=6
Let $m$ hypotheses be tested, $m_0$ of them true nulls, with valid p-values satisfying $P(p_i \le u) \le u$ under the null. (a) Prove that Bonferroni controls the FWER at $\alpha$ under any dependence. (b) State Holm's procedure. (c) Prove that Holm controls the FWER at $\alpha$.
--- markscheme
- M1 Writes the FWER as the probability of a union over true nulls of $\{p_i \le \alpha/m\}$.
- A1 Applies the union bound to get $\le m_0\alpha/m \le \alpha$, noting no independence is used.
- B1 States Holm correctly: sort, compare $p_{(k)}$ with $\alpha/(m - k + 1)$, stop at the first failure.
- M1 Considers the true null with the smallest p-value and shows its rank $j \le m - m_0 + 1$.
- M1 Deduces its threshold is at most $\alpha/m_0$, and that any false rejection requires rejecting it.
- A1 Union bound over the $m_0$ nulls gives FWER $\le \alpha$.
--- model
(a) $\text{FWER} = P(\cup_{i \in I_0}\{p_i \le \alpha/m\}) \le \sum_{i \in I_0}P(p_i \le \alpha/m) \le m_0\alpha/m \le \alpha$, by Boole's inequality, which holds for any dependence.
(b) Sort $p_{(1)} \le \dots \le p_{(m)}$. Find the smallest $k$ with $p_{(k)} > \alpha/(m - k + 1)$ and reject $H_{(1)}, \dots, H_{(k-1)}$ (all, if there is no such $k$).
(c) If $m_0 = 0$ there is nothing to prove. Otherwise let $H_{(j)}$ be the true null with the smallest p-value. Only false nulls can precede it, so $j - 1 \le m - m_0$ and $\alpha/(m - j + 1) \le \alpha/m_0$. Holm stops at the first failure, so a false rejection requires rejecting $H_{(j)}$, which requires $\min_{i \in I_0}p_i \le \alpha/m_0$. By the union bound this has probability at most $m_0 \cdot \alpha/m_0 = \alpha$.
--- explanation
Name the union bound and state clearly that it needs no independence: that is the point of both results.
:::

::: q written d2 id=mt-31 sec=4 marks=5
Eight hypotheses give sorted p-values 0.0002, 0.0011, 0.0030, 0.0062, 0.0150, 0.0420, 0.0700, 0.5000. (a) Apply Bonferroni and Holm at FWER 0.05. (b) Apply Benjamini-Hochberg at FDR 0.05. (c) Give the BH-adjusted p-value of the fifth hypothesis. (d) Explain in one or two sentences why BH rejects more.
--- markscheme
- M1 Bonferroni threshold $0.05/8 = 0.00625$: rejects 4 (0.0062 just passes).
- A1 Holm thresholds 0.00625, 0.00714, 0.00833, 0.01, 0.0125, ...: ranks 1 to 4 pass, rank 5 fails ($0.015 > 0.0125$): rejects 4.
- M1 BH thresholds $0.05k/8$: 0.00625, 0.0125, 0.01875, 0.025, 0.03125, 0.0375, 0.04375, 0.05.
- A1 Largest passing rank 5 ($0.015 \le 0.03125$; $0.042 > 0.0375$): rejects 5. Adjusted $\tilde p_{(5)} = \min(8 \times 0.015/5, 8 \times 0.042/6, 8 \times 0.07/7, 0.5) = 0.024$.
- B1 BH controls the expected proportion of false discoveries rather than the chance of any, so its thresholds grow linearly with rank and are much less strict.
--- model
(a) Bonferroni: 0.0062 $\le$ 0.00625, so $H_{(1)}$ to $H_{(4)}$ are rejected. Holm: $0.0002 \le 0.00625$, $0.0011 \le 0.00714$, $0.0030 \le 0.00833$, $0.0062 \le 0.01$, $0.0150 > 0.0125$: stop, 4 rejected.
(b) BH: ranks 1 to 5 pass ($0.0150 \le 0.03125$), ranks 6 to 8 fail ($0.042 > 0.0375$, $0.07 > 0.04375$, $0.5 > 0.05$). Reject 5.
(c) $\tilde p_{(5)} = \min(0.024, 0.056, 0.08, 0.5) = 0.024$.
(d) FWER methods guard against any false positive, so their thresholds stay near $\alpha/m$; BH allows a controlled fraction of false discoveries, with thresholds $kq/m$ that grow with the number already rejected.
:::

::: q written d3 id=mt-32 sec=5 marks=5
A study tests 12,000 genes. The p-value histogram is flat to the right of 0.5, where 5,280 p-values lie. Rejecting every gene with $p \le 0.005$ gives 1,100 discoveries. (a) Estimate $\pi_0$ and the number of genes with real effects. (b) Estimate the FDR of this rule by Storey's method and by the BH-style method. (c) Explain why the two differ and which is more accurate here. (d) A colleague says "each of the 1,100 genes has about a 5% chance of being false". Correct the statement.
--- markscheme
- M1 $\hat\pi_0 = 5{,}280/(12{,}000 \times 0.5)$.
- A1 $\hat\pi_0 = 0.88$, so about 1,440 genes have real effects.
- A1 Storey: $0.88 \times 12{,}000 \times 0.005/1{,}100 = 0.048$; BH-style: $60/1{,}100 = 0.055$.
- B1 BH assumes $\pi_0 = 1$ and so overestimates the number of false discoveries by the factor $1/\pi_0$; Storey's is more accurate when $\pi_0$ is clearly below 1, as here.
- B1 The FDR is an average over the list; genes near $p = 0.005$ have a higher local fdr and the strongest genes a lower one.
--- model
(a) $\hat\pi_0 = 5{,}280/6{,}000 = 0.88$; about $0.12 \times 12{,}000 = 1{,}440$ genes have real effects.
(b) Expected false discoveries $0.88 \times 12{,}000 \times 0.005 = 52.8$, so $\widehat{\text{FDR}} = 52.8/1{,}100 = 0.048$. With $\pi_0 = 1$: $60/1{,}100 = 0.055$.
(c) BH counts all 12,000 genes as potential nulls, but only about 10,560 are, so it overestimates false discoveries by $1/0.88$. With a flat right half and a clear estimate, Storey's figure is more accurate.
(d) About 5% of the list is expected to be false, roughly 53 genes, but not equally: genes near the threshold are much more likely to be false (their local fdr is higher) and the most significant genes much less.
:::

::: q written d3 id=mt-33 sec=10 marks=5
An analysis clusters 20,000 cells from 2 donors, then tests every gene between each cluster and all other cells with a Wilcoxon test, applies BH within each cluster, and reports "1,850 marker genes at FDR 0.05, proving the clusters are distinct cell types". (a) Identify two separate statistical problems. (b) Explain why BH does not address either. (c) Say how the marker results can legitimately be used. (d) Describe a design or analysis that could support a claim of distinct cell types.
--- markscheme
- B1 Double dipping: clusters were defined from the same expression data that are then tested, so null p-values are not uniform.
- B1 Pseudoreplication: cells are treated as independent replicates although they come from only 2 donors; also the family is split per cluster.
- M1 BH assumes valid null p-values; with invalid ones, its FDR statement has no meaning.
- B1 Marker p-values are useful for ranking genes to help annotate clusters, not as confirmatory evidence.
- B1 Validation: data splitting or count splitting, replication in independent donors or data sets, or orthogonal evidence (known markers, protein, spatial or functional data).
--- model
(a) First, double dipping: the clusters were chosen because their cells differ in expression, so testing for expression differences between them is circular, and even noise clustered into groups yields "markers". Second, pseudoreplication: 20,000 cells from 2 donors are not 20,000 independent replicates, and any donor-level structure inflates significance.
(b) BH turns valid p-values into a list with controlled FDR. When the p-values themselves are invalid (too small under any reasonable null), the adjusted values are also too small and the "FDR 0.05" is not a false discovery rate.
(c) Rank genes within each cluster by the statistic or p-value to suggest annotations, checked against known marker genes.
(d) Cluster on one part of the data and test on another (sample or count splitting), use selective inference methods that account for clustering, and above all replicate the populations in independent donors or data sets, supported by orthogonal measurements.
:::
