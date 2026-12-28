---
id: ds.statistics-foundations.descriptive-statistics-and-exploratory-analysis
title: Descriptive statistics and exploratory analysis
version: 1
updated: 2026-12-28
minutes: 120
---
# Objectives
- Classify variables by type and measurement scale, and choose summaries that are meaningful for each.
- Compute and interpret measures of centre (mean, median, mode, trimmed and geometric means) and prove which "loss" each one minimises.
- Compute and interpret measures of spread (range, interquartile range, variance, standard deviation, median absolute deviation), and derive why the sample variance divides by $n-1$.
- Compute quantiles by the method NumPy and pandas use, build a five-number summary, draw a box plot and apply Tukey's fences.
- Describe shape (skewness, tails, modality), and use transformations such as $\log$ and $\log(1+x)$ deliberately.
- Explain robustness and the breakdown point, and use robust $z$-scores to find outliers without masking.
- Choose between histograms, density plots, ECDFs, box and violin plots, and choose a bin width with a reason.
- Compute covariance, Pearson and Spearman correlation, prove $|r| \le 1$, and explain why summaries can hide structure (Anscombe's quartet) or reverse under grouping (Simpson's paradox).
- Carry out and write up a reproducible exploratory analysis in pandas on public data.

# Prerequisites
- Summation notation $\sum_{i=1}^n x_i$ and simple algebra with it.
- Basic differentiation (setting a derivative to zero to find a minimum).
- Expectation and variance of a random variable, at the level of the lesson on probability, expectation and variance (used only in the proof about $n-1$).
- Python with NumPy and pandas: creating arrays and data frames, selecting columns.

# Why describe before you model
Every data science project begins with a question and a table of numbers. Before anyone fits a model, tests a hypothesis or trains a classifier, someone has to look at the table and answer plain questions. How many rows are there? What does a typical value look like? How much do values vary? Are there missing entries, impossible values, typing errors or two different populations mixed together? Descriptive statistics are the numbers that answer these questions, and **exploratory data analysis** (EDA) is the habit of answering them with plots and summaries before committing to a method.

The phrase "exploratory data analysis" comes from the American statistician John Tukey, whose 1977 book of that name argued that statistics had become too focused on confirming hypotheses and not enough on finding out what the data say. Tukey invented or popularised many of the tools in this lesson: the box plot, the five-number summary, the stem-and-leaf plot and the "fences" rule for outliers. His distinction is still the right one:

- **Exploratory** analysis is open-ended. You look, you summarise, you notice, you form hypotheses. Nothing is "significant" at this stage.
- **Confirmatory** analysis tests a hypothesis stated in advance, ideally on data that did not suggest it.

Mixing them up is one of the commonest errors in applied work. If you explore a dataset, spot the most striking difference and then test it on the same data, the test is biased in your favour, because you chose it for being striking. Later lessons on hypothesis testing and multiple testing make this precise. For now, the lesson is that EDA generates questions; it does not settle them.

Why does this matter so much in data science specifically?

1. **Models inherit the problems of their data.** A regression fitted to data with a mis-coded value of 9999 for "missing" will be dragged towards that value. A classifier trained on a table where one class was collected in a different year learns the year, not the class.
2. **Many methods assume a shape.** Least squares is sensitive to outliers; a $t$-test leans on approximate normality of means; methods for counts assume a particular mean-variance relationship. You can only check these by looking.
3. **Summaries are what you report.** Every paper, dashboard and methods section begins with a table of descriptive statistics. Reporting the wrong summary (a mean for a heavily skewed income variable, say) misleads readers.
4. **Real data are messy.** In genomics, for example, the counts per cell in a single-cell experiment span several orders of magnitude, so a raw mean is dominated by a few cells. The lesson on single-cell quality control used medians and median absolute deviations for exactly this reason.

Where is this examined? In a university data science course it appears in two ways: short computational questions ("compute the interquartile range and identify outliers") and, more importantly, coursework in which you are given a dataset and must explore it, justify your choices and write up what you found. A good EDA write-up is judged on whether the reader can trust and reproduce it, not on how many plots it contains. This lesson builds both skills.

Pause and predict: a dataset of household incomes in a town has a mean of £52,000 and a median of £34,000. Without any further information, what can you say about the shape of the distribution?

# What kind of data do you have?
Before computing anything, decide what each column **is**. The same digits can mean very different things: the number 3 could be a count of children, a code for "Scotland", a rating of "agree" on a five-point scale or a temperature.

**Categorical (qualitative) variables** place each observation in a category.
- **Nominal**: categories with no order. Cell type (T cell, B cell, monocyte), blood group, country. The only meaningful summaries are counts, proportions and the mode.
- **Ordinal**: categories with a natural order but no fixed distance between them. A Likert scale (strongly disagree to strongly agree), tumour grade, education level. Medians and quantiles make sense; means are questionable, because "agree minus neutral" need not equal "neutral minus disagree".

**Numerical (quantitative) variables** are measured on a number line.
- **Discrete**: counts, taking separate values. Number of UMIs in a cell, number of goals, number of defects.
- **Continuous**: measurements that can in principle take any value in an interval. Height, time, concentration.

A second classification, due to the psychologist S. S. Stevens, concerns which operations are meaningful.
- **Interval scale**: differences are meaningful but zero is arbitrary. Temperature in degrees Celsius is the standard example: $20^\circ\text{C}$ is $10$ degrees warmer than $10^\circ\text{C}$, but it is not "twice as hot", because $0^\circ\text{C}$ is not the absence of heat.
- **Ratio scale**: differences and ratios are meaningful, and zero means "none". Mass, length, counts, temperature in kelvin, income. Here "twice as much" makes sense, and so do the geometric mean and the coefficient of variation.

Why does this matter? Because software will happily compute the mean of a column of postcodes or the standard deviation of cluster labels. The computer does not know that cluster 7 is not "more" than cluster 3. Part of EDA is checking that every column is stored with the right type: categories as categories (in pandas, `dtype="category"` or strings), counts as integers, and identifiers excluded from numerical summaries.

**Tidy data.** A useful convention, set out by Hadley Wickham, is that a table is **tidy** when each variable is a column, each observation is a row and each type of observational unit is a table. A spreadsheet with one column per year ("2019", "2020", "2021") is not tidy: "year" is a variable that has been spread across column names. Tidy data are much easier to summarise, group and plot, because every tool expects one row per observation. In pandas, `melt` turns wide data into tidy (long) form and `pivot` goes the other way.

**Missing values.** Every column also has a pattern of missingness. Missing values may be stored as `NaN`, as empty strings, or as sentinel codes such as `-1`, `0` or `9999`. Sentinel codes are dangerous because they look like data. The first thing to do with a new table is to count missing values per column and to check the minimum and maximum of every numerical column for impossible values. Later lessons discuss why values are missing (completely at random, at random given other variables, or not at random), which determines whether simply dropping incomplete rows is safe.

Pause and predict: a column records patient pain on a scale 0 (none) to 10 (worst imaginable). Is it nominal, ordinal, interval or ratio? Would you report its mean?

# Measures of centre
A **measure of centre** (or location) is one number that represents a typical value. There are several, and they answer slightly different questions.

**The mean.** For data $x_1, \dots, x_n$,
$$\bar{x} = \frac{1}{n}\sum_{i=1}^{n} x_i.$$
It is the balance point of the data: if each value were a unit weight on a ruler, the ruler would balance at $\bar{x}$. That is a precise statement, because the deviations from the mean always sum to zero:
$$\sum_{i=1}^n (x_i - \bar{x}) = \sum_{i=1}^n x_i - n\bar{x} = n\bar{x} - n\bar{x} = 0.$$

**The median.** Sort the data. If $n$ is odd, the median is the middle value, $x_{((n+1)/2)}$, where $x_{(k)}$ denotes the $k$-th smallest value. If $n$ is even, it is the average of the two middle values. At least half the data are less than or equal to the median and at least half are greater than or equal to it.

**The mode.** The most frequent value. Useful for categorical data ("the commonest cell type") and for describing peaks ("the distribution is bimodal"). For continuous data every value is usually unique, so "mode" then refers to a peak of a histogram or density estimate.

For the small dataset $1, 2, 4, 10$, the mean is $17/4 = 4.25$ and the median is $(2+4)/2 = 3$. The single large value 10 pulls the mean up but barely affects the median. Change 10 to 1,000 and the mean becomes $251.75$, while the median is still 3.

## Each centre minimises a different loss
Here is a deeper way to understand the difference. Suppose you must summarise the data by one number $c$, and you are penalised for how far the data are from $c$.

**Squared error.** Let $S(c) = \sum_i (x_i - c)^2$. Differentiating, $S'(c) = -2\sum_i (x_i - c) = -2(n\bar{x} - nc)$, which is zero exactly when $c = \bar{x}$, and $S''(c) = 2n > 0$, so this is a minimum. There is also a neat algebraic proof that shows how much you lose by choosing any other $c$:
$$\sum_i (x_i - c)^2 = \sum_i \big((x_i - \bar{x}) + (\bar{x} - c)\big)^2 = \sum_i (x_i - \bar{x})^2 + 2(\bar{x}-c)\sum_i (x_i - \bar{x}) + n(\bar{x} - c)^2.$$
The middle term vanishes because deviations from the mean sum to zero, so
$$\sum_i (x_i - c)^2 = \sum_i (x_i - \bar{x})^2 + n(\bar{x} - c)^2 \ge \sum_i (x_i - \bar{x})^2,$$
with equality only when $c = \bar{x}$. **The mean minimises the sum of squared deviations.** This identity reappears in the analysis of variance and in regression, where it is the reason total variation splits into "explained" and "residual" parts.

**Absolute error.** Let $A(c) = \sum_i |x_i - c|$. This function is not differentiable at the data points, but between them it is a straight line, and its slope is easy to read off. Each term $|x_i - c|$ has slope $+1$ if $x_i < c$ (moving $c$ right takes it further from $x_i$) and $-1$ if $x_i > c$. So the slope of $A$ at a point $c$ that is not a data value is
$$A'(c) = (\text{number of } x_i \text{ below } c) - (\text{number of } x_i \text{ above } c).$$
To the left of the median, more points lie above $c$ than below, so the slope is negative and $A$ is decreasing; to the right of the median the slope is positive. Hence $A$ is minimised at the median. When $n$ is even, the slope is exactly zero everywhere between the two middle values, so every point in that interval minimises $A$; the convention of averaging the two middle values just picks the midpoint. **The median minimises the sum of absolute deviations.**

**Zero-one error.** If you are penalised 1 for every value not exactly equal to $c$ and 0 otherwise, the best $c$ is the mode.

This explains robustness. Squared error punishes a far-away point enormously (a point 10 units away contributes 100), so the mean moves a long way to reduce that penalty. Absolute error punishes it only linearly, and in fact the median only cares whether each point is above or below $c$, not how far away it is.

::: viz plot x=0:14 y=0:40 | The steep bowl is the sum of squared deviations (divided by 10 to fit) for the data 1, 2, 4 and v; the V-shaped curve is the sum of absolute deviations. Drag v from 4 up to 14. The bottom of the bowl (the mean) slides to the right with v, but the flat bottom of the V (any point from 2 to 4, so the median 3) does not move at all.
y = ((x-1)^2 + (x-2)^2 + (x-4)^2 + (x-v)^2)/10
y = abs(x-1) + abs(x-2) + abs(x-4) + abs(x-v)
param v = 10 [4, 14]
:::

## Variations on the mean
**Weighted mean.** $\bar{x}_w = \sum_i w_i x_i / \sum_i w_i$. It is used whenever observations represent different amounts: averaging group means weighted by group size, or survey responses weighted to match a population. The mean of a combined dataset is the weighted mean of the group means, with weights equal to the group sizes. Averaging group means without weights is a classic error.

**Trimmed mean.** Sort the data, remove a fixed proportion from each end and average the rest. A 20% trimmed mean of 10 values removes the 2 smallest and 2 largest. It is a compromise between the mean (trim nothing) and the median (trim almost everything). Beware of rounding: `scipy.stats.trim_mean(x, 0.1)` removes $\lfloor 0.1n \rfloor$ values from each end, so with $n = 9$ it removes nothing and returns the ordinary mean.

**Geometric mean.** For positive data, $\left(\prod_i x_i\right)^{1/n} = \exp\!\left(\frac{1}{n}\sum_i \ln x_i\right)$: the mean on the log scale, transformed back. It is the natural centre for quantities that combine multiplicatively, such as growth rates, fold changes in gene expression and ratios. The geometric mean of 1, 10 and 100 is 10, which matches the intuition that 10 is "in the middle" on a log scale, whereas the arithmetic mean is 37. For positive data, the geometric mean never exceeds the arithmetic mean (the AM-GM inequality), with equality only when all values are equal.

Pause and predict: for the data 1, 2, 4, 10, which is larger, the arithmetic mean or the geometric mean? Check: $\sqrt[4]{80} \approx 2.99$, against $4.25$.

# Measures of spread
Two datasets can share a centre and still be completely different: 49, 50, 51 and 0, 50, 100 both have mean and median 50. A **measure of spread** (dispersion, scale) says how far values typically lie from the centre.

**Range.** Maximum minus minimum. Simple, but it depends only on the two most extreme values, so a single error changes it, and it grows with sample size (larger samples are more likely to contain extreme values).

**Interquartile range (IQR).** $Q_3 - Q_1$, the width of the middle half of the data. It is unaffected by anything that happens in the outer quarters, which makes it robust. The next section shows how quartiles are computed.

**Variance and standard deviation.** The **sample variance** is
$$s^2 = \frac{1}{n-1}\sum_{i=1}^n (x_i - \bar{x})^2,$$
and the **sample standard deviation** is $s = \sqrt{s^2}$, which has the same units as the data. Squaring the deviations does two things: it stops positive and negative deviations cancelling (recall they sum to zero) and it makes the algebra tractable, which is why variance is the spread measure of choice in theory.

There is a useful computational form. Expanding the square,
$$\sum_i (x_i - \bar{x})^2 = \sum_i x_i^2 - 2\bar{x}\sum_i x_i + n\bar{x}^2 = \sum_i x_i^2 - n\bar{x}^2.$$
So $s^2 = \dfrac{\sum x_i^2 - n\bar{x}^2}{n-1}$. This is ideal for hand calculation and for combining groups (Worked example 3), but in floating-point arithmetic it can suffer badly from cancellation when the mean is large relative to the spread: subtracting two huge, nearly equal numbers loses the significant digits. Numerical libraries therefore use the two-pass formula (compute $\bar{x}$ first) or Welford's one-pass update.

## Why divide by $n - 1$?
This is the idea students most often memorise without understanding, so here it is three ways.

**Intuitively.** The deviations are measured from $\bar{x}$, which was computed from the same data and so sits in the middle of them. By the result of the previous section, $\bar{x}$ is the value of $c$ that makes $\sum (x_i - c)^2$ as small as possible. The true population mean $\mu$ is some other value, so $\sum (x_i - \bar{x})^2 \le \sum (x_i - \mu)^2$: deviations from the sample mean are systematically a little too small. Dividing by $n-1$ instead of $n$ inflates the result to compensate.

**Through degrees of freedom.** The $n$ deviations $x_i - \bar{x}$ are not free: they must sum to zero, so once you know $n-1$ of them, the last is determined. There are only $n-1$ independent pieces of information about spread. With $n = 1$ there are none, and indeed $s^2 = 0/0$ is undefined, which is the honest answer: one observation tells you nothing about variability.

**By proof.** Let $X_1, \dots, X_n$ be independent with mean $\mu$ and variance $\sigma^2$. Then $E[X_i^2] = \sigma^2 + \mu^2$ and, since $\bar{X}$ has mean $\mu$ and variance $\sigma^2/n$, $E[\bar{X}^2] = \sigma^2/n + \mu^2$. Using the computational form,
$$E\Big[\sum_i (X_i - \bar{X})^2\Big] = \sum_i E[X_i^2] - nE[\bar{X}^2] = n(\sigma^2 + \mu^2) - n\Big(\frac{\sigma^2}{n} + \mu^2\Big) = (n-1)\sigma^2.$$
So $E[s^2] = \sigma^2$: the $n-1$ version is **unbiased**. This correction is called **Bessel's correction**. Two cautions. First, $s$ itself is still slightly biased for $\sigma$ (the square root of an unbiased estimator is not unbiased), but the bias is small and nobody corrects it routinely. Second, when you have the entire population rather than a sample, you divide by $n$; this is the **population variance** $\sigma^2 = \frac1n \sum (x_i - \mu)^2$.

The difference matters in practice because libraries disagree. NumPy's `np.std(x)` and `np.var(x)` default to `ddof=0` (divide by $n$), while pandas' `Series.std()` and `Series.var()` default to `ddof=1` (divide by $n - 1$). Here `ddof` means "delta degrees of freedom", and the divisor is $n - \text{ddof}$. For the data $2, 4, 4, 4, 5, 5, 7, 9$ (mean 5, sum of squared deviations 32), NumPy's default gives variance 4 and standard deviation 2, while pandas gives $32/7 \approx 4.571$ and $2.138$.

**Median absolute deviation (MAD).** The robust partner of the median:
$$\text{MAD} = \operatorname{median}_i \big(|x_i - \operatorname{median}(x)|\big).$$
For normally distributed data, $\text{MAD} \approx 0.6745\,\sigma$, so $1.4826 \times \text{MAD}$ estimates $\sigma$. The constant is $1/\Phi^{-1}(0.75)$, where $\Phi^{-1}(0.75) \approx 0.6745$ is the upper quartile of the standard normal: for a normal distribution, half of all values lie within $0.6745\sigma$ of the centre. In SciPy, `median_abs_deviation(x)` returns the raw MAD and `median_abs_deviation(x, scale="normal")` returns the rescaled version.

**Coefficient of variation.** For ratio-scale data, $\text{CV} = s/\bar{x}$, the spread relative to the centre. It lets you compare variability across variables with different units or magnitudes: a standard deviation of 5 means a lot for a mean of 10 (CV 0.5) and very little for a mean of 1,000 (CV 0.005). In count data, the CV of a Poisson variable is $1/\sqrt{\mu}$, which is why highly expressed genes look less noisy; the lesson on probability distributions develops this.

Pause and predict: if you add 100 to every value in a dataset, what happens to the mean, the median, the standard deviation and the IQR? What if you multiply every value by 3?

(Adding a constant shifts every measure of centre by that constant and leaves every measure of spread unchanged; multiplying by 3 multiplies centres and spreads by 3, and the variance by 9.)

# Quantiles, the five-number summary and box plots
A **quantile** generalises the median. The $p$-quantile $Q(p)$ is a value with roughly a proportion $p$ of the data below it. The quartiles are $Q_1 = Q(0.25)$, the median $Q(0.5)$ and $Q_3 = Q(0.75)$; percentiles are quantiles expressed in per cent.

For a finite dataset, "roughly" hides a real problem: with 8 values, which value has exactly 25% below it? There is no single answer, and statisticians have proposed at least nine definitions. Hyndman and Fan's 1996 paper catalogued them as "types 1 to 9". You need to know one method properly and to know that others exist.

**The default in NumPy, pandas, R and Excel's `PERCENTILE.INC` (Hyndman and Fan type 7).** Sort the data as $x_{(1)} \le \dots \le x_{(n)}$. For a probability $p$, compute the position
$$h = (n-1)p + 1.$$
If $h$ is a whole number, $Q(p) = x_{(h)}$. Otherwise write $h = j + g$ with $j$ an integer and $0 < g < 1$, and interpolate linearly:
$$Q(p) = x_{(j)} + g\,\big(x_{(j+1)} - x_{(j)}\big).$$
This method puts the minimum at $p = 0$ and the maximum at $p = 1$, and slides linearly between order statistics.

::: viz steps | Step through the type 7 (linear) quartiles of the eight sorted values 1, 3, 4, 7, 8, 10, 15, 20, then compare with Tukey's hinges. Notice that the two methods agree on the median but not on the quartiles.
**Data, sorted:** $x_{(1)}, \dots, x_{(8)} = 1, 3, 4, 7, 8, 10, 15, 20$, so $n = 8$.
--- step
**Lower quartile, $p = 0.25$.** Position $h = (8-1)(0.25) + 1 = 2.75$, so $j = 2$ and $g = 0.75$. $Q_1 = x_{(2)} + 0.75\,(x_{(3)} - x_{(2)}) = 3 + 0.75 \times 1 = 3.75$.
--- step
**Median, $p = 0.5$.** $h = 7(0.5) + 1 = 4.5$, so $Q(0.5) = x_{(4)} + 0.5\,(x_{(5)} - x_{(4)}) = 7 + 0.5 = 7.5$, the usual average of the two middle values.
--- step
**Upper quartile, $p = 0.75$.** $h = 7(0.75) + 1 = 6.25$, so $Q_3 = x_{(6)} + 0.25\,(x_{(7)} - x_{(6)}) = 10 + 0.25 \times 5 = 11.25$. IQR $= 11.25 - 3.75 = 7.5$.
--- step
**Tukey's hinges** split the sorted data into a lower half $1, 3, 4, 7$ and an upper half $8, 10, 15, 20$ and take the median of each: $3.5$ and $12.5$, an IQR of $9$. Same data, different quartiles. Neither is wrong; always say which method you used, or use your software's default and name it.
:::

For large datasets the methods agree to within a fraction of the gap between neighbouring values, so the choice rarely matters in practice. It matters in small examples, in exam questions that specify a method, and when two people's numbers disagree and they cannot see why.

**The five-number summary** is minimum, $Q_1$, median, $Q_3$, maximum. It describes centre, spread and rough shape at once, robustly in its middle three numbers. `pandas.DataFrame.describe()` reports it, plus the count, mean and standard deviation.

**Box plots.** Tukey's box plot draws the five-number summary with one refinement that makes it a tool for spotting outliers.
- A box from $Q_1$ to $Q_3$, with a line at the median.
- **Fences** at $Q_1 - 1.5\,\text{IQR}$ and $Q_3 + 1.5\,\text{IQR}$. These are not drawn, but they decide what happens next.
- **Whiskers** from the box to the most extreme data values that lie **inside** the fences (not to the fences themselves).
- Every value outside the fences is plotted individually as a point: a potential outlier.

Some authors call values beyond $3\,\text{IQR}$ from the box "far out". Why 1.5? Tukey chose it as a practical compromise: for normally distributed data, the fences sit at about $\mu \pm 2.70\sigma$, so only about 0.7% of values fall outside them. A point outside the fences is unusual for normal data but not impossible, and in a dataset of 1,000 normal values you should expect about 7 such points. A box plot flags; it does not convict.

::: viz numberline from=0 to=14 int=no | The nine values in Worked examples 1 and 2 have $Q_1 = 2.6$ and $Q_3 = 3.8$, so the fences are at $0.8$ and $5.6$. Drag x along the line: the condition lights up exactly when a value would be drawn as a separate point on the box plot. Check that 4.4 is inside and 12.5 is outside.
A: x < 0.8 or x > 5.6
:::

Box plots are excellent for **comparing groups** side by side (a box per cell type, per sample, per year), because they compress each distribution into the same few features. Their weakness is that they hide modality: a distribution with two separate peaks and one with a single flat hump can have identical box plots. A violin plot or a histogram reveals the difference.

# Shape: skewness, tails and transformations
Centre and spread are not enough. A distribution also has a **shape**.

**Modality.** How many peaks? A **unimodal** distribution has one, a **bimodal** distribution has two. Bimodality is often a sign of a hidden grouping variable: two species measured together, two batches, cells of two sizes. It is one of the most important things EDA can discover, and it changes which summaries make sense: the mean of a bimodal distribution may describe almost nobody.

**Skewness.** A distribution is **right-skewed** (positively skewed) if it has a long tail to the right, like incomes, reaction times, file sizes and gene expression counts. It is **left-skewed** (negatively skewed) if the long tail is on the left, like the age at death in a wealthy country or marks on an easy test. Symmetric distributions have neither.

In a right-skewed distribution the mean is usually greater than the median, because the long tail pulls the mean (but not the median) towards it. This is the answer to the first "pause and predict": an income mean of £52,000 above a median of £34,000 suggests strong right skew, with a small number of high earners. The rule "mean greater than median means right skew" is a good heuristic but not a theorem; there are skewed distributions where it fails, especially discrete ones. Always look at the plot.

The standard numerical measure is the **moment coefficient of skewness**. With central moments $m_k = \frac{1}{n}\sum (x_i - \bar{x})^k$,
$$g_1 = \frac{m_3}{m_2^{3/2}}.$$
Cubing preserves sign, so long right tails make $m_3$ positive; dividing by $m_2^{3/2}$ makes the measure unit-free. Software differs here too: `scipy.stats.skew` returns $g_1$ by default, while pandas returns the adjusted version $G_1 = g_1\sqrt{n(n-1)}/(n-2)$, which is less biased in small samples. For the nine values in Worked example 1 these are $2.25$ and $2.73$. For large $n$ they agree.

**Kurtosis** measures how heavy the tails are, using $m_4 / m_2^2$. A normal distribution has kurtosis 3, so software usually reports **excess kurtosis** (kurtosis minus 3), which is 0 for a normal distribution and positive for heavier tails. Kurtosis is driven almost entirely by the most extreme values, which makes it unstable in small samples. Look at a QQ plot instead (the lesson on probability distributions shows how).

**Transformations.** When data are strongly right-skewed and positive, a transformation can make them roughly symmetric, which makes plots readable and many methods better behaved.
- **Logarithm**, $\log x$: the standard choice for multiplicative quantities (concentrations, incomes, counts spanning orders of magnitude). It turns ratios into differences: a doubling is the same step anywhere on the scale. The base changes only the units: $\log_2$ steps are doublings, which biologists like; $\log_{10}$ steps are factors of ten.
- **Log with a pseudocount**, $\log(1 + x)$, written `log1p`: for counts that include zeros, where $\log 0$ is undefined. Single-cell analysis applies $\log(1 + x)$ after normalisation, as the normalisation lesson describes. The pseudocount is a choice, and it affects small values strongly.
- **Square root**, $\sqrt{x}$: a gentler transformation, natural for Poisson-like counts because it roughly stabilises their variance.

A transformation is not cheating. It is a change of the scale on which you choose to describe the data, and you report summaries on that scale (for example, the mean of $\log_{10}$ counts, or equivalently the geometric mean). What you must not do is silently mix scales, or transform, test and then describe the result as if it were about the original means.

For the public wine dataset used later, the proline column has adjusted skewness about $0.77$; after taking natural logs it is about $0.09$, almost symmetric.

Pause and predict: you take $\log_{10}$ of a right-skewed variable and the histogram becomes symmetric. Is the mean of the logged values the log of the original mean, the log of the original median, or neither? (Neither in general, but for a symmetric log-scale distribution it is close to the log of the median, because the median survives any increasing transformation: the median of $\log x$ is the log of the median of $x$. The mean does not survive.)

# Robustness and outliers
A summary is **robust** if a small proportion of bad values cannot change it much. The formal measure is the **breakdown point**: the smallest fraction of the data that, if replaced by arbitrarily wild values, can make the summary arbitrarily wrong.

- **Mean**: breakdown point $1/n$, which tends to 0. One value sent to infinity sends the mean to infinity.
- **Standard deviation and range**: also $1/n$.
- **Median**: about 50%. You must corrupt half the data before you can drag the median anywhere you like.
- **IQR**: 25%, because the quartiles stay put until a quarter of the data are corrupted.
- **MAD**: about 50%.
- **$\alpha$-trimmed mean**: $\alpha$, the trimming proportion.

There is a price. When data really are normal, the mean is a more **efficient** estimator than the median: it uses the information in every value, and the median's sampling variance is about $\pi/2 \approx 1.57$ times larger for large samples. Robust methods give up some efficiency in clean data in exchange for protection against contamination. The trimmed mean is popular because a modest trim (10% to 20%) loses very little efficiency.

## What is an outlier?
An **outlier** is an observation that is unusual relative to the rest. Note what this definition does not say: it does not say "wrong". An outlier may be
- an error (a mistyped decimal point, a unit mix-up, a sentinel code such as 9999);
- a genuine but rare value (a billionaire in an income survey, a very large cell);
- a sign that the observation belongs to a different population (a doublet in single-cell data, a fraudulent transaction).

The right response depends on which. Errors are corrected or removed with a record of what was done. Genuine extreme values are kept, and you choose methods that are not dominated by them. Values from a different population may be the most interesting thing in the dataset. **Never delete outliers simply because they are outliers**, and never delete them without writing down the rule you used and how many points it removed.

## Detecting outliers without masking
The obvious rule is the $z$-score: $z_i = (x_i - \bar{x})/s$, flagging $|z_i| > 3$. Its weakness is **masking**: the outliers inflate $s$ (and shift $\bar{x}$), which shrinks their own $z$-scores. In Worked example 2, the value 12.5 among values between 2 and 4.4 has $z \approx 2.60$, so a $|z| > 3$ rule misses the most obvious outlier in the dataset.

The robust alternative replaces mean and standard deviation by median and scaled MAD:
$$z_i^{\text{robust}} = \frac{x_i - \operatorname{median}(x)}{1.4826 \times \text{MAD}}.$$
For the same value, $z^{\text{robust}} \approx 10.7$. A common rule flags $|z^{\text{robust}}| > 3$ (or 3.5); single-cell QC uses a permissive 5 MADs. The Tukey fences are another robust rule, based on quartiles. Both work because their reference points do not move when outliers are added.

With many variables, outliers can hide in combinations: a person 150 cm tall is not unusual and a person weighing 90 kg is not unusual, but the combination is. Scatter plots, and later the Mahalanobis distance and principal component plots, find these.

# Seeing a distribution: histograms, density plots and ECDFs
Numbers summarise; plots show. Different plots answer different questions, and each has a setting you must choose.

**Histograms.** Divide the range into **bins** and draw a bar for each, with height equal to the count. Two rules make histograms honest.

1. **Area represents proportion.** With equal-width bins, height and area are proportional, so counts are fine. With unequal widths you must plot **density** $=$ (proportion in bin) $/$ (bin width), so that each bar's area is its proportion and the total area is 1. Otherwise a wide bin looks more important just because it is wide. Density scale also lets you overlay a probability density function for comparison (`plt.hist(x, density=True)`).
2. **Bin width changes the story.** Too wide and you merge peaks into one lump; too narrow and you see noise. Try several widths before concluding anything about shape.

Rules of thumb for the number or width of bins:
- **Sturges**: $k = \lceil \log_2 n \rceil + 1$ bins. Fine for small, roughly normal data, too few bins for large datasets.
- **Freedman-Diaconis**: bin width $h = 2\,\text{IQR}\, n^{-1/3}$. Because it uses the IQR, it is robust to outliers, and it shrinks as $n$ grows. For 1,000 values with an IQR of 20, $h = 2 \times 20 \times 1000^{-1/3} = 4$.

NumPy and matplotlib accept `bins="fd"` and `bins="sturges"`. For the 178 proline values in the wine data (IQR 484.5), the Freedman-Diaconis width is about 172, which gives 9 bins, and Sturges also gives 9.

**Kernel density estimates (KDE).** Replace each data point by a small smooth bump (a kernel, usually a normal curve) and add them up. The result is a smooth curve that estimates the density. The **bandwidth** plays the role of bin width: too small gives a spiky curve, too large smooths real peaks away. KDEs can also put density where none is possible, such as below zero for counts.

**Empirical cumulative distribution function (ECDF).** For each value $t$, plot
$$\hat{F}(t) = \frac{1}{n}\,\#\{i : x_i \le t\},$$
the proportion of data at or below $t$. It is a staircase rising from 0 to 1 in steps of $1/n$. The ECDF has a great advantage: **it involves no choice of bins or bandwidth**, so every point is shown exactly. Medians and quartiles can be read straight off it (where the curve crosses 0.5, 0.25, 0.75), and comparing two groups is easy because the curves share the same axes. Its disadvantage is that shape is harder to read: peaks in a histogram become steep stretches of the ECDF. In practice, use the histogram to see shape and the ECDF to compare and read quantiles.

**Box plots and violin plots.** A violin plot is a KDE mirrored on both sides of an axis, often with a box plot inside. It shows modality, which a box plot hides, so it is a good default for comparing distributions across many groups, as in the per-sample QC plots of single-cell analysis.

**Strip and swarm plots.** For small samples (say under 50 per group), show every point. A bar chart of means with error bars hides the sample size and the shape; journals increasingly ask for the raw points.

The guiding principle: **match the plot to the question, and look at the data more than one way.** A single histogram with default bins is a starting point, not a conclusion.

Pause and predict: an ECDF rises very steeply between 20 and 25 and then slowly from 25 to 80. What does the histogram look like?

(A tall peak between 20 and 25 and a long, low right tail: a right-skewed distribution.)

# Two variables at once: covariance and correlation
EDA soon moves from one variable to relationships between variables. For two numerical variables the first tool is the **scatter plot**, and the first summaries are covariance and correlation.

**Covariance.**
$$s_{xy} = \frac{1}{n-1}\sum_{i=1}^n (x_i - \bar{x})(y_i - \bar{y}).$$
Each term is positive when $x_i$ and $y_i$ are on the same side of their means (both above or both below) and negative when they are on opposite sides. So covariance is positive when the variables tend to rise together and negative when one tends to fall as the other rises. Its size depends on the units: measuring height in centimetres rather than metres multiplies the covariance by 100.

**Pearson's correlation coefficient** removes the units by dividing by both standard deviations:
$$r = \frac{s_{xy}}{s_x s_y} = \frac{\sum (x_i - \bar{x})(y_i - \bar{y})}{\sqrt{\sum (x_i - \bar{x})^2}\sqrt{\sum (y_i - \bar{y})^2}}.$$
Equivalently, $r$ is the average product of $z$-scores, $r = \frac{1}{n-1}\sum z_{x,i}\,z_{y,i}$.

## Why $-1 \le r \le 1$
This bound is used constantly, so prove it two ways.

**By the Cauchy-Schwarz inequality.** Let $a_i = x_i - \bar{x}$ and $b_i = y_i - \bar{y}$. Cauchy-Schwarz says $\left(\sum a_i b_i\right)^2 \le \left(\sum a_i^2\right)\left(\sum b_i^2\right)$, so $r^2 \le 1$. Equality holds exactly when the vectors $a$ and $b$ are proportional, that is, when all points lie on a straight line.

**By a variance that cannot be negative.** Let $u_i = z_{x,i} + z_{y,i}$. Each set of $z$-scores has mean 0 and sample variance 1, so the sample variance of $u$ is
$$\frac{1}{n-1}\sum (z_{x,i} + z_{y,i})^2 = 1 + 2r + 1 = 2(1 + r).$$
A variance is never negative, so $r \ge -1$. Using $z_{x,i} - z_{y,i}$ instead gives $2(1 - r) \ge 0$, so $r \le 1$. Again, $r = \pm 1$ exactly when one set of $z$-scores is exactly plus or minus the other, which is a perfect straight line.

**Invariance.** If you replace $x$ by $a + bx$ with $b > 0$ (changing units, say from Celsius to Fahrenheit), the $z$-scores do not change, so $r$ does not change. With $b < 0$, $r$ changes sign.

## What correlation does not tell you
1. **$r$ measures linear association only.** If $x$ takes the values $-2, -1, 0, 1, 2$ and $y = x^2$, then $r = 0$ exactly, although $y$ is a perfect function of $x$. Zero correlation does not mean independence.
2. **$r$ is not robust.** One point far from the others can create a strong correlation from nothing or destroy a real one. Worked example 5 shows a single added point changing $r$ from $0.8$ to about $-0.52$.
3. **Correlation is not causation.** Ice cream sales and drownings are correlated because both rise in hot weather. A third variable that drives both is a **confounder**.
4. **Summaries can be identical while the data are completely different.** This is the point of **Anscombe's quartet** (1973): four datasets of 11 points each with the same mean of $x$ (9), variance of $x$ (11), mean of $y$ (about 7.50), variance of $y$ (about 4.12), correlation (about 0.816) and least-squares line ($y \approx 3.00 + 0.500x$). One is a noisy straight line, one is a smooth curve, one is a perfect line with one outlier, and one has all but one point at the same $x$. Only plotting reveals the difference.

**Spearman's rank correlation** $r_s$ is Pearson's $r$ computed on the **ranks** of the data. It measures **monotonic** association (does $y$ tend to increase when $x$ increases, in any shape?) and is far more robust, because an extreme value can only take the top or bottom rank. With no tied values there is a shortcut formula: if $d_i$ is the difference between the ranks of $x_i$ and $y_i$,
$$r_s = 1 - \frac{6\sum d_i^2}{n(n^2 - 1)}.$$
For the four Anscombe datasets Spearman's coefficient is about 0.82, 0.69, 0.99 and 0.50: no longer identical, because it responds to shape and outliers differently.

::: viz regression points="1,2 2,1 3,4 4,3 5,5" | The five points of Worked example 5 have $r = 0.8$. Tap to add a single point far to the lower right, near (20, 0), and watch the line swing and $r$ fall to about $-0.52$. Then remove it and add a point on the existing trend, near (8, 8), and notice that $r$ rises instead. One point with high leverage can decide the answer.
:::

For two categorical variables, the equivalent of a scatter plot is a **contingency table** (a cross-tabulation of counts, `pd.crosstab`), usually shown as row proportions or a mosaic plot. For one categorical and one numerical variable, use side-by-side box plots, violins or ECDFs, one per category, and grouped summaries (`df.groupby("group")["value"].describe()`).

# Grouping, confounding and Simpson's paradox
Aggregating data across groups can hide or even reverse a relationship. This is **Simpson's paradox**, and it is the most important reason to explore data by subgroup.

A famous example, much used in teaching, comes from a 1986 study comparing two treatments for kidney stones (Charig and colleagues, *British Medical Journal*). The success counts were:

| Stone size | Treatment A | Treatment B |
|---|---|---|
| Small | 81 of 87 (93.1%) | 234 of 270 (86.7%) |
| Large | 192 of 263 (73.0%) | 55 of 80 (68.8%) |
| All patients | 273 of 350 (78.0%) | 289 of 350 (82.6%) |

Treatment A has the higher success rate for small stones **and** for large stones, yet treatment B has the higher success rate overall. There is no arithmetic error. The explanation is that the groups are mixed in different proportions: treatment A was given mostly to large stones (263 of its 350 patients), which are harder to treat under either method, while treatment B was given mostly to small stones (270 of its 350). The overall rate for each treatment is a **weighted average** of its two subgroup rates, and the weights differ:
$$0.780 = \tfrac{87}{350}(0.931) + \tfrac{263}{350}(0.730), \qquad 0.826 = \tfrac{270}{350}(0.867) + \tfrac{80}{350}(0.688).$$
Treatment A's average is weighted towards the hard cases. Stone size is a **confounder**: it affects both which treatment was chosen and the outcome.

Which comparison is right? Here, the within-group comparison, because stone size was a cause of treatment choice and of outcome. But Simpson's paradox does not come with an automatic rule: whether to split by a variable depends on the causal story. If the grouping variable were itself caused by the treatment (a "mediator"), splitting by it could be the wrong thing to do. Data alone cannot decide; you need knowledge of how the data arose. That is the subject of causal inference.

The EDA lesson is simpler and always applies: **when you compare groups, check whether they differ in composition**, and look at the comparison within subgroups of any variable that might drive both. In single-cell data, comparing average expression between two conditions is misleading if the conditions have different mixtures of cell types; you compare within cell types instead. In medicine, comparing hospitals by raw mortality punishes hospitals that take the sickest patients.

Pause and predict: university A admits a higher proportion of applicants than university B in every department, yet B admits a higher proportion overall. What must be true about where the two universities' applicants apply?

# An exploratory analysis in pandas
Here is a complete first pass over a public dataset: the wine recognition data that ship with scikit-learn (178 wines from three cultivars, 13 chemical measurements, originally from the UCI Machine Learning Repository). No download is needed.

```python
import numpy as np
import pandas as pd
from sklearn.datasets import load_wine

wine = load_wine(as_frame=True)
df = wine.frame                       # 13 numerical columns plus "target" (cultivar 0, 1, 2)

# 1. Shape, types and missing values
print(df.shape)                       # (178, 14)
print(df.dtypes.value_counts())
print(df.isna().sum().sum())          # 0 missing values

# 2. The grouping variable is categorical: count it
print(df["target"].value_counts().sort_index())   # 59, 71, 48

# 3. One numerical column in detail
print(df["proline"].describe().round(1))
q1, q3 = df["proline"].quantile([0.25, 0.75])
iqr = q3 - q1
outside = (df["proline"] < q1 - 1.5 * iqr) | (df["proline"] > q3 + 1.5 * iqr)
print("IQR", iqr, "values outside the fences:", outside.sum())
print("skewness", round(df["proline"].skew(), 3),
      "after log", round(np.log(df["proline"]).skew(), 3))

# 4. Bin width by Freedman-Diaconis
h = 2 * iqr * len(df) ** (-1 / 3)
print("bin width", round(h, 1), "bins", len(np.histogram_bin_edges(df["proline"], bins="fd")) - 1)

# 5. Break down by group
print(df.groupby("target")["proline"].agg(["count", "median", "mean"]).round(1))

# 6. A relationship
print(round(df["alcohol"].corr(df["proline"]), 3),
      round(df["alcohol"].corr(df["proline"], method="spearman"), 3))
```

What the output says, written as an analyst would note it:
- 178 rows, 14 columns, no missing values. The target is categorical with groups of 59, 71 and 48.
- Proline ranges from 278 to 1,680, with median 673.5, mean 746.9 and standard deviation 314.9. Mean above median and adjusted skewness 0.77 suggest right skew; no value lies outside the Tukey fences ($-226.25$ and $1{,}711.75$), so the skew is a long tail, not a few wild points. On the log scale the skewness is 0.09.
- **The grouped summary is the real finding**: median proline is 1,095 for cultivar 0, 495 for cultivar 1 and 627.5 for cultivar 2. The "skewed" overall distribution is largely a mixture of three groups with different centres, cultivar 0 forming the upper tail. The pooled histogram would mislead anyone who treated it as one population.
- Alcohol and proline have Pearson $r \approx 0.64$ and Spearman $r_s \approx 0.63$, a moderate positive association. The next step is to colour the scatter plot by cultivar: some of this association may be between-group rather than within-group, the Simpson's paradox question again.

The plots that would accompany this:

```python
import matplotlib
matplotlib.use("Agg")                 # draw without a screen
import matplotlib.pyplot as plt

fig, axes = plt.subplots(1, 3, figsize=(12, 3.5))
axes[0].hist(df["proline"], bins="fd", density=True)
axes[0].set_title("Proline, density scale")
for g, sub in df.groupby("target"):
    xs = np.sort(sub["proline"].to_numpy())
    axes[1].step(xs, np.arange(1, len(xs) + 1) / len(xs), where="post", label=f"cultivar {g}")
axes[1].set_title("ECDF by cultivar"); axes[1].legend()
axes[2].scatter(df["alcohol"], df["proline"], c=df["target"], s=10)
axes[2].set_xlabel("alcohol"); axes[2].set_ylabel("proline")
fig.tight_layout(); fig.savefig("wine_eda.png", dpi=120)
```

**A checklist for any new table**, which is what coursework markers look for:
1. **Provenance.** Where did the data come from, who collected them, when, and what is one row?
2. **Structure.** Number of rows and columns; the type of every column; identifiers separated from measurements; tidy form.
3. **Missingness.** Counts per column, sentinel codes, and whether missingness is related to other variables.
4. **Validity.** Minimum and maximum of every numerical column; impossible values; duplicated rows; inconsistent category labels ("Male", "male", "M").
5. **Univariate summaries.** Centre, spread and shape for every important variable, with robust versions where data are skewed, and a plot of each.
6. **Bivariate and grouped summaries.** Scatter plots, correlations (Pearson and Spearman), and grouped summaries for the key comparisons, checked for composition differences.
7. **Notes and decisions.** Every cleaning step written down with the number of rows affected, in code that someone else can rerun.

The output of EDA is not a pile of plots. It is a short list of findings, data problems and hypotheses, each backed by one well-chosen figure or table.

# How this is assessed
University data science modules test this material in three ways, and each has a method.

**Short computations** ("Find the median, IQR and any outliers"; "Compute $r$"). Method: sort the data first and write it out; state the quantile method if there is any ambiguity; show the formula, the substitution and the result; give units. For variance, say whether you divide by $n$ or $n-1$. For outliers, give the fences explicitly and list which values lie outside.

**Interpretation and choice** ("Which measure of centre would you report for house prices, and why?"). Method: name the shape (skewed, bimodal, outliers present), connect it to a property (robustness, breakdown point, units, efficiency), and state the choice with a reason. A good answer usually mentions what the alternative would get wrong, with a number if possible.

**Proof-style questions** ("Show that $\sum (x_i - \bar{x}) = 0$", "Show that the mean minimises the sum of squared deviations", "Prove that $|r| \le 1$"). Method: start from definitions, expand carefully, and point out the step that uses a previous result (deviations sum to zero; a variance is non-negative).

**Coursework EDA reports.** You are given a dataset and asked to explore it. Markers reward:
- a clear statement of what one row is and where the data came from;
- every cleaning decision recorded with counts;
- summaries matched to variable type and shape;
- plots chosen for a reason, labelled with units, and each followed by a one-sentence observation;
- grouped comparisons that check composition;
- a short list of findings and hypotheses, separated clearly from any confirmatory claims;
- reproducible code with fixed random seeds where relevant.

They penalise: plots without comment, means for skewed or ordinal data without justification, outliers removed without a rule, "significant" used in an exploratory section, and conclusions about causes from correlations.

# Worked examples
::: example d1 | Centre and spread of a small skewed sample
Nine cells have total counts (in thousands of UMIs) of $2.1, 2.4, 2.6, 2.9, 3.0, 3.3, 3.8, 4.4, 12.5$. Find the mean, median and sample standard deviation. Recompute the mean and median without the value 12.5 and comment.
--- solution
**Mean.** The sum is $2.1 + 2.4 + 2.6 + 2.9 + 3.0 + 3.3 + 3.8 + 4.4 + 12.5 = 37.0$, so $\bar{x} = 37.0/9 \approx 4.111$.

**Median.** The data are already sorted and $n = 9$ is odd, so the median is the 5th value, **3.0**.

**Standard deviation.** Using the computational form, $\sum x_i^2 = 4.41 + 5.76 + 6.76 + 8.41 + 9.00 + 10.89 + 14.44 + 19.36 + 156.25 = 235.28$. Then $\sum (x_i - \bar{x})^2 = 235.28 - 9 \times (37/9)^2 = 235.28 - 152.11 = 83.17$ (to 2 d.p.), so $s^2 = 83.17/8 \approx 10.40$ and $s \approx 3.224$.

**Without 12.5.** The remaining eight values sum to $24.5$, so the mean is $3.0625$; the median is the average of the 4th and 5th values, $(2.9 + 3.0)/2 = 2.95$; and the standard deviation falls to about $0.756$.

**Comment.** One value moved the mean from about 3.06 to 4.11 (a third higher) and quadrupled the standard deviation, while the median moved only from 2.95 to 3.0. The mean of 4.1 is larger than eight of the nine values, so it does not describe a typical cell. For these data, report the median, with the IQR or MAD as the spread.
:::

::: example d2 | Quartiles, fences and the masking of an outlier
For the same nine values, compute $Q_1$, $Q_3$ and the IQR by the linear (type 7) method, find the Tukey fences, and decide which values are potential outliers. Then compare the ordinary $z$-score and the robust $z$-score of 12.5.
--- solution
**Quartiles.** With $n = 9$, the position for $p = 0.25$ is $h = 8 \times 0.25 + 1 = 3$, a whole number, so $Q_1 = x_{(3)} = 2.6$. For $p = 0.75$, $h = 8 \times 0.75 + 1 = 7$, so $Q_3 = x_{(7)} = 3.8$. IQR $= 3.8 - 2.6 = 1.2$.

**Fences.** Lower: $2.6 - 1.5 \times 1.2 = 0.8$. Upper: $3.8 + 1.5 \times 1.2 = 5.6$. Only **12.5** lies outside, so it is the only potential outlier. The upper whisker would end at 4.4, the largest value inside the fences.

**Ordinary $z$-score.** $z = (12.5 - 4.111)/3.224 \approx 2.60$. A $|z| > 3$ rule would **not** flag it, because 12.5 has inflated both the mean and the standard deviation it is measured against. This is masking.

**Robust $z$-score.** The median is 3.0. Absolute deviations from it are $0.9, 0.6, 0.4, 0.1, 0, 0.3, 0.8, 1.4, 9.5$; sorted, $0, 0.1, 0.3, 0.4, 0.6, 0.8, 0.9, 1.4, 9.5$, with median $0.6$. So MAD $= 0.6$ and the scaled MAD is $1.4826 \times 0.6 \approx 0.890$. Then $z^{\text{robust}} = (12.5 - 3.0)/0.890 \approx 10.7$, far beyond any usual threshold.

**Conclusion.** Both robust rules (fences and robust $z$) flag 12.5; the non-robust rule does not. Whether to remove it depends on what it is: in single-cell data, a cell with four times the usual counts is a candidate doublet, to be checked with a doublet detector rather than simply deleted.
:::

::: example d2 | Combining two groups from their summaries
A class has two sets. Set A has 40 students with mean mark 52.0 and sample standard deviation 6.0. Set B has 60 students with mean 47.0 and sample standard deviation 8.0. Find the mean and sample standard deviation of all 100 marks.
--- solution
**Mean.** The combined mean is the weighted mean of the set means: $\bar{x} = \dfrac{40 \times 52 + 60 \times 47}{100} = \dfrac{2080 + 2820}{100} = 49.0$. (The unweighted average of 52 and 47 would be 49.5, which is wrong.)

**Recover each set's $\sum x^2$.** From $s^2 = \dfrac{\sum x^2 - n\bar{x}^2}{n-1}$, we get $\sum x^2 = (n-1)s^2 + n\bar{x}^2$.
- Set A: $39 \times 36 + 40 \times 52^2 = 1404 + 108{,}160 = 109{,}564$.
- Set B: $59 \times 64 + 60 \times 47^2 = 3776 + 132{,}540 = 136{,}316$.

**Combine.** $\sum x^2 = 245{,}880$ over all 100 students. Then
$$s^2 = \frac{245{,}880 - 100 \times 49^2}{99} = \frac{245{,}880 - 240{,}100}{99} = \frac{5780}{99} \approx 58.38,$$
so $s \approx 7.64$.

**Check the answer makes sense.** The combined standard deviation (7.64) lies between the two set values but is pulled up by the gap between the set means: part of the total variation is **between** sets and part is **within** sets. This is the same decomposition as $\sum (x_i - c)^2 = \sum (x_i - \bar{x})^2 + n(\bar{x} - c)^2$, applied to each set with $c = 49$. A simulation in Python that builds two sets with exactly these summaries and combines them gives mean 49.00 and standard deviation 7.641, confirming the result.
:::

::: example d3 | Explaining a reversal
Using the kidney-stone table in the section on Simpson's paradox, (a) verify that each treatment's overall success rate is a weighted average of its two subgroup rates, (b) explain in words why treatment B looks better overall, and (c) state which comparison you would report and why.
--- solution
**(a)** Treatment A: $\frac{87}{350} \times \frac{81}{87} + \frac{263}{350} \times \frac{192}{263} = \frac{81 + 192}{350} = \frac{273}{350} = 0.780$. Treatment B: $\frac{270}{350} \times \frac{234}{270} + \frac{80}{350} \times \frac{55}{80} = \frac{234 + 55}{350} = \frac{289}{350} \approx 0.826$. In each case the weights are the proportions of that treatment's patients in each stone-size group.

**(b)** Large stones are harder to treat: success rates are around 70% for large stones and around 90% for small stones under either treatment. Treatment A's patients were 75% large-stone cases ($263/350 \approx 0.751$), while treatment B's patients were only about 23% large-stone cases ($80/350 \approx 0.229$). So A's overall rate is an average weighted towards the low large-stone rate, and B's is weighted towards the high small-stone rate. A wins within each group by about 4 to 6 percentage points, but the difference in case mix is larger than that, and it reverses the overall comparison.

**(c)** Report the within-group comparison (or an overall comparison adjusted for stone size), because stone size influenced both the choice of treatment and the outcome: it is a confounder. The crude overall rates compare treatments on different kinds of patient. State the reasoning explicitly, since in other settings (when the grouping variable is caused by the treatment) splitting would be wrong.
:::

::: example d3 | Correlation and one influential point
Five points are $(1, 2), (2, 1), (3, 4), (4, 3), (5, 5)$. (a) Compute the covariance and Pearson's $r$ by hand. (b) A sixth point $(20, 0)$ is added. Find Pearson's $r$ and Spearman's $r_s$ for all six points, and comment.
--- solution
**(a)** $\bar{x} = 3$ and $\bar{y} = 3$. Deviations: $x$: $-2, -1, 0, 1, 2$; $y$: $-1, -2, 1, 0, 2$. Products: $2, 2, 0, 0, 4$, summing to $S_{xy} = 8$. Also $S_{xx} = 4 + 1 + 0 + 1 + 4 = 10$ and $S_{yy} = 1 + 4 + 1 + 0 + 4 = 10$. So the covariance is $8/4 = 2$ and
$$r = \frac{8}{\sqrt{10 \times 10}} = 0.8.$$

**(b) Pearson.** Now $n = 6$, $\sum x = 35$, $\sum y = 15$, so $\bar{x} = 35/6$ and $\bar{y} = 2.5$. Using $S_{xy} = \sum xy - n\bar{x}\bar{y}$: $\sum xy = 2 + 2 + 12 + 12 + 25 + 0 = 53$, so $S_{xy} = 53 - 6 \times \frac{35}{6} \times 2.5 = 53 - 87.5 = -34.5$. $\sum x^2 = 55 + 400 = 455$, so $S_{xx} = 455 - 35^2/6 \approx 250.83$. $\sum y^2 = 55$, so $S_{yy} = 55 - 15^2/6 = 17.5$. Then
$$r = \frac{-34.5}{\sqrt{250.83 \times 17.5}} \approx -0.521.$$

**Spearman.** Ranks of $x$: $1, 2, 3, 4, 5, 6$. The $y$ values $2, 1, 4, 3, 5, 0$ have ranks $3, 2, 5, 4, 6, 1$. Differences $d$: $-2, 0, -2, 0, -1, 5$, with $\sum d^2 = 4 + 0 + 4 + 0 + 1 + 25 = 34$. So
$$r_s = 1 - \frac{6 \times 34}{6 \times 35} = 1 - \frac{204}{210} \approx 0.029.$$

**Comment.** One point, far from the others in $x$ (high leverage) and below the trend, turned a strong positive Pearson correlation into a moderate negative one. Spearman's coefficient was also affected (from 0.8 to about 0.03), but it cannot be pushed beyond what one rank change allows, and it did not change sign. The lesson is to plot first: a single coefficient cannot tell you whether it describes the bulk of the data or one point.
:::

::: stretch | The mean and the median are never far apart
Let $X$ be a random variable with mean $\mu$, finite standard deviation $\sigma$, and median $m$. Prove that $|\mu - m| \le \sigma$. Deduce the corresponding result for a dataset (with the population standard deviation, dividing by $n$), and test it on the nine values of Worked example 1.
--- solution
**Two facts.** (1) For any constant $c$, $E|X - c|$ is minimised at $c = m$: this is the "median minimises absolute deviation" result from the section on centre, proved for a random variable by the same slope argument (the derivative of $E|X - c|$ is $P(X < c) - P(X > c)$, which changes sign at the median). (2) For any random variable $Y$, $E|Y| \le \sqrt{E[Y^2]}$, because $0 \le \operatorname{Var}(|Y|) = E[Y^2] - (E|Y|)^2$.

**Proof.**
$$|\mu - m| = |E[X - m]| \le E|X - m| \le E|X - \mu| \le \sqrt{E[(X - \mu)^2]} = \sigma.$$
The first inequality is the triangle inequality for expectations (Jensen's inequality for $|\cdot|$); the second is fact (1) with $c = \mu$; the third is fact (2) with $Y = X - \mu$.

**For data.** Treat the dataset as a distribution putting probability $1/n$ on each value. Its mean is $\bar{x}$, its median is the sample median, and its standard deviation is the population form $\sqrt{\frac{1}{n}\sum(x_i - \bar{x})^2}$. So $|\bar{x} - \text{median}| \le \sigma_n$ for every dataset.

**Check.** For the nine values, $|\bar{x} - \text{median}| = |4.111 - 3.0| = 1.111$ and $\sigma_n = \sqrt{83.17/9} \approx 3.040$, so the inequality holds comfortably. A Python check on many simulated skewed samples finds no exception, as the proof guarantees.

**Interpretation.** However skewed the data, the mean and the median differ by at most one standard deviation. So the "nonparametric skew" $(\mu - m)/\sigma$ always lies between $-1$ and $1$: a scale-free measure of skewness whose bound you have just proved.
:::

# Common mistakes
- **Averaging averages without weights.** The mean of a combined group is the size-weighted mean of the group means.
- **Mixing up $n$ and $n-1$.** NumPy's `std` divides by $n$ by default; pandas divides by $n-1$. State which you used.
- **Reporting a mean for skewed data without comment.** For incomes, house prices and count data, report the median (and IQR), or the mean on a log scale, or both with a reason.
- **Treating codes as numbers.** Means of postcodes, cluster labels or sentinel codes such as 9999 are meaningless.
- **Deleting outliers because they are outliers.** First decide whether each is an error, a rare genuine value or a member of another population, and record any rule you apply.
- **Trusting $|z| > 3$ to find outliers.** Outliers inflate the standard deviation and mask themselves; use robust $z$-scores or Tukey's fences.
- **Reading one histogram with default bins as the truth.** Try several bin widths or use an ECDF.
- **Using unequal bins on a count scale.** Use density so that area represents proportion.
- **Taking $r = 0$ as "no relationship".** It means no linear relationship; plot the data.
- **Concluding cause from correlation**, or comparing groups that differ in composition without checking subgroups.
- **Testing a hypothesis suggested by the same data you explored.** That is exploration, not confirmation.

# Exam technique
- Sort the data and write it out before computing medians or quartiles; count $n$ explicitly.
- When a quartile method is specified, use it; when it is not, state the one you use (type 7 linear interpolation is the software default).
- For outliers, always show the fences as numbers and list the values outside them.
- In "which measure?" questions, use the words **robust**, **skewed**, **breakdown point** and **units**, and give the reason in one sentence.
- For proofs, start from the definition and name each previous result you use (deviations sum to zero; a variance is non-negative; Cauchy-Schwarz).
- When combining groups, recover $\sum x$ and $\sum x^2$ for each group first, then combine; never average standard deviations.
- Check reasonableness: a standard deviation cannot be negative, $|r| \le 1$, a median lies inside the data range, and a combined mean lies between the group means.

# Board notes
- This lesson belongs to the University Data Science track, Statistics foundations unit. It overlaps with A-level Mathematics statistics (AQA 7357, Edexcel 9MA0, OCR H240), which cover measures of location and spread, box plots, outliers using $1.5 \times \text{IQR}$ or $\bar{x} \pm 2s$, histograms with frequency density, and correlation. A-level courses usually use simpler quartile rules (and some use $n$ rather than $n-1$ for the standard deviation of data), so expect differences from the software default.
- University courses add the proofs (minimisation properties, unbiasedness, $|r| \le 1$), robust statistics, quantile definitions, kernel density estimation, ECDFs and computational EDA in Python or R.
- MIT 18.05 treats quantiles, variance and their properties in its early readings; *Computational and Inferential Thinking* (Data 8) teaches histograms on the density scale and EDA in Python; the NIST/SEMATECH e-Handbook covers EDA and box plots in its first chapter.

# Connections
- **Probability: expectation, variance and limit theorems** (Mathematics for machine learning): the population versions of mean and variance, and the expectation argument used to prove Bessel's correction.
- **Probability distributions** (next lesson): binomial, Poisson, normal and negative binomial, where skew, mean-variance relationships and the shape of count data are explained by models.
- **Sampling distributions and the central limit theorem**: why $\bar{x}$ varies from sample to sample with standard deviation $\sigma/\sqrt{n}$.
- **Single-cell quality control**: medians, MADs and robust outlier rules applied per sample.
- **Single-cell normalisation**: the $\log(1+x)$ transformation and why it is used.
- **Linear regression**: the decomposition of sums of squares, leverage and influential points.
- **Causal inference**: confounders, mediators and when to stratify, which Simpson's paradox raises.

# Summary
- Decide what each variable is (nominal, ordinal, interval, ratio; discrete or continuous) before summarising it.
- The mean minimises squared deviations and is sensitive to outliers; the median minimises absolute deviations and is robust (breakdown point about 50%).
- The sample variance divides by $n-1$ because deviations from $\bar{x}$ are systematically smaller than from $\mu$; this makes $s^2$ unbiased (Bessel's correction).
- The IQR and MAD are robust spreads; $1.4826 \times \text{MAD}$ estimates $\sigma$ for normal data.
- Quantile definitions differ; the software default is linear interpolation at position $(n-1)p + 1$. Tukey's fences at $Q_1 - 1.5\,\text{IQR}$ and $Q_3 + 1.5\,\text{IQR}$ flag potential outliers.
- Right skew usually puts the mean above the median; log and $\log(1+x)$ transformations make multiplicative data symmetric.
- Robust $z$-scores avoid masking; outliers are investigated, not automatically deleted.
- Histograms need sensible bins and a density scale for unequal widths; ECDFs need no tuning choices.
- Pearson's $r$ lies in $[-1, 1]$, measures linear association only and is sensitive to single points; Spearman's $r_s$ measures monotonic association on ranks.
- Identical summaries can hide different data (Anscombe), and aggregation can reverse comparisons (Simpson): always plot, and always check group composition.

# Sources
- J. Orloff and J. Bloom, MIT 18.05 Introduction to Probability and Statistics (Spring 2022), MIT OpenCourseWare: Class 4 reading "Discrete Random Variables" and the early readings on variance and quantiles.
- A. Adhikari, J. DeNero and D. Wagner, *Computational and Inferential Thinking* (Data 8 textbook), Chapter 7.2 "Visualizing Numerical Distributions" (histograms on the density scale) and the chapters on tables and visualisation.
- NIST/SEMATECH e-Handbook of Statistical Methods, Chapter 1 "Exploratory Data Analysis", section 1.3.3.7 "Box Plot".
- S. Holmes and W. Huber, *Modern Statistics for Modern Biology*, the chapter on data visualisation (EDA for biological data).
- J. W. Tukey, *Exploratory Data Analysis* (Addison-Wesley, 1977): box plots, hinges and fences.
- R. J. Hyndman and Y. Fan, "Sample quantiles in statistical packages", *The American Statistician* 50 (1996): the nine quantile definitions.
- F. J. Anscombe, "Graphs in statistical analysis", *The American Statistician* 27 (1973): the quartet.
- C. R. Charig et al., "Comparison of treatment of renal calculi by open surgery, percutaneous nephrolithotomy, and extracorporeal shockwave lithotripsy", *British Medical Journal* 292 (1986): the kidney-stone counts used for Simpson's paradox.
- H. Wickham, "Tidy data", *Journal of Statistical Software* 59 (2014).
- NumPy, pandas and SciPy documentation: `numpy.percentile` (method argument), `pandas.Series.std` and `skew`, `scipy.stats.median_abs_deviation` and `trim_mean`; scikit-learn's `load_wine` dataset.
- Every number in this lesson was computed in Python (NumPy 2.5, pandas 3.0, SciPy 1.18) and every code block was run.

# Retrieval
Q: Which measure of centre minimises the sum of squared deviations, and which minimises the sum of absolute deviations?
A: The mean minimises squared deviations; the median minimises absolute deviations.
Q: Why does the sample variance divide by $n-1$?
A: Deviations from $\bar{x}$ are systematically smaller than from $\mu$, and only $n-1$ of them are free; dividing by $n-1$ makes $E[s^2] = \sigma^2$ (Bessel's correction).
Q: What are NumPy's and pandas' default divisors for the standard deviation?
A: NumPy divides by $n$ (`ddof=0`); pandas divides by $n-1$ (`ddof=1`).
Q: State the type 7 (linear) quantile rule.
A: Position $h = (n-1)p + 1$ in the sorted data; if $h = j + g$, $Q(p) = x_{(j)} + g(x_{(j+1)} - x_{(j)})$.
Q: Where are Tukey's fences and where do box-plot whiskers end?
A: Fences at $Q_1 - 1.5\,\text{IQR}$ and $Q_3 + 1.5\,\text{IQR}$; whiskers end at the most extreme data values inside the fences.
Q: What is the breakdown point of the mean and of the median?
A: The mean: $1/n$ (essentially 0). The median: about 50%.
Q: What constant converts a MAD into an estimate of $\sigma$ for normal data, and why?
A: 1.4826, which is $1/\Phi^{-1}(0.75)$, because for a normal distribution the MAD is about $0.6745\sigma$.
Q: What is masking?
A: Outliers inflate the mean and standard deviation, shrinking their own $z$-scores so a $|z| > 3$ rule misses them.
Q: State the Freedman-Diaconis bin width.
A: $h = 2\,\text{IQR}\,n^{-1/3}$.
Q: What is the main advantage of an ECDF over a histogram?
A: It needs no choice of bins or bandwidth; every data point is shown, and quantiles can be read directly.
Q: What does Anscombe's quartet show?
A: Four datasets with the same means, variances, correlation (about 0.816) and regression line can look completely different; always plot.
Q: What causes Simpson's paradox?
A: Groups mixed in different proportions: each overall rate is a weighted average of subgroup rates with different weights, so a confounder can reverse the comparison.

# Questions
::: q mcq d1 id=desc-01 sec=1 kind=detail
Who introduced the term "exploratory data analysis", and what distinction did he draw?
- [ ] Karl Pearson; between samples and populations
- [x] John Tukey; between exploratory analysis that generates hypotheses and confirmatory analysis that tests them
- [ ] Ronald Fisher; between descriptive and inferential statistics
- [ ] Florence Nightingale; between tables and charts
- [ ] Francis Anscombe; between summaries and plots
--- explanation
Tukey's 1977 book *Exploratory Data Analysis* argued for looking at data openly before testing. Pearson and Fisher shaped inferential statistics; Anscombe's 1973 paper argued for plotting, but did not coin the term.
:::

::: q mcq d2 id=desc-02 sec=1
An analyst explores a dataset of 40 variables, finds the pair with the strongest difference between two groups, and reports a $p$-value for that difference from the same data. What is the main problem?
- [ ] The sample is too small for a $p$-value.
- [ ] EDA should only use plots, never numbers.
- [x] The hypothesis was chosen because it looked striking in these data, so testing it on the same data is biased towards significance.
- [ ] $p$-values cannot be computed for group differences.
- [ ] The analyst should have used the median.
--- explanation
Exploration generates hypotheses; confirmation needs a pre-stated hypothesis or fresh data. Choosing the most striking of 40 comparisons and then testing it inflates the chance of a false positive. Sample size and choice of summary are not the issue here.
:::

::: q mcq d1 id=desc-03 sec=2 kind=detail
Which of these variables is on an interval scale but not a ratio scale?
- [ ] Number of UMIs in a cell
- [ ] Mass in grams
- [x] Temperature in degrees Celsius
- [ ] Blood group
- [ ] Tumour grade (1, 2, 3)
--- explanation
Celsius has meaningful differences but an arbitrary zero, so "twice as hot" is meaningless. Counts and mass are ratio scale (true zero); blood group is nominal; tumour grade is ordinal.
:::

::: q numeric d1 id=desc-04 sec=3 answer=3 tol=0.001
For the data $3, 5, 7, 9, 26$, compute the mean minus the median.
--- explanation
The mean is $50/5 = 10$ and the median is the middle value 7, so the difference is $10 - 7 = 3$. The single large value 26 pulls the mean above the median.
:::

::: q mcq d2 id=desc-05 sec=3
For the data $1, 2, 4, 10$, which set contains every value of $c$ that minimises $\sum |x_i - c|$?
- [ ] Only $c = 4.25$
- [ ] Only $c = 3$
- [x] Every $c$ in the interval $[2, 4]$
- [ ] Every $c$ in the interval $[1, 10]$
- [ ] Only $c = 2$ and $c = 4$
--- explanation
The slope of $\sum|x_i - c|$ is (number below $c$) minus (number above $c$). Between 2 and 4 two points lie on each side, so the slope is 0 and the function is flat with value 11. The median convention picks the midpoint 3, but any point in $[2, 4]$ minimises the sum. 4.25 is the mean, which minimises squared deviations instead.
:::

::: q numeric d1 id=desc-06 sec=4 answer=4.571 tol=0.005
Compute the sample variance (dividing by $n-1$) of $2, 4, 4, 4, 5, 5, 7, 9$. Give your answer to 3 decimal places.
--- explanation
The mean is $40/8 = 5$. Squared deviations: $9, 1, 1, 1, 0, 0, 4, 16$, summing to 32. So $s^2 = 32/7 \approx 4.571$. Dividing by $n$ would give 4, which is NumPy's default.
:::

::: q mcq d2 id=desc-07 sec=4 kind=detail
Which statement about Bessel's correction is correct?
- [ ] Dividing by $n-1$ makes the sample standard deviation $s$ an unbiased estimator of $\sigma$.
- [x] Dividing by $n-1$ makes the sample variance $s^2$ an unbiased estimator of $\sigma^2$, because deviations from $\bar{x}$ are on average smaller than deviations from $\mu$.
- [ ] Dividing by $n-1$ is needed only when the data are not normal.
- [ ] Dividing by $n-1$ is used when the data are the entire population.
- [ ] Dividing by $n-1$ reduces the effect of outliers.
--- explanation
The proof gives $E[\sum (X_i - \bar{X})^2] = (n-1)\sigma^2$, for any distribution with finite variance. The square root of an unbiased estimator is not unbiased, so $s$ is slightly biased. For a whole population you divide by $n$. Outliers affect $s^2$ just as much either way.
:::

::: q numeric d2 id=desc-08 sec=5 answer=3.75 tol=0.001 kind=detail
Using the type 7 (linear interpolation) method that NumPy and pandas use by default, find the lower quartile of $1, 3, 4, 7, 8, 10, 15, 20$.
--- explanation
Position $h = (8-1)(0.25) + 1 = 2.75$, so $Q_1 = x_{(2)} + 0.75(x_{(3)} - x_{(2)}) = 3 + 0.75 = 3.75$. Tukey's hinge method gives 3.5 instead.
:::

::: q numeric d1 id=desc-09 sec=5 answer=32 tol=0.001
A dataset has $Q_1 = 12$ and $Q_3 = 20$. Find the upper Tukey fence.
--- explanation
IQR $= 8$, so the upper fence is $20 + 1.5 \times 8 = 32$.
:::

::: q mcq d2 id=desc-10 sec=5 kind=detail
In a Tukey box plot, where does the upper whisker end?
- [ ] At $Q_3 + 1.5\,\text{IQR}$
- [ ] At the maximum value
- [x] At the largest data value that is no more than $Q_3 + 1.5\,\text{IQR}$
- [ ] At the 95th percentile
- [ ] At $\bar{x} + 2s$
--- explanation
The fence decides which points are plotted separately; the whisker stops at the most extreme value inside the fence. It reaches the maximum only when no value lies beyond the fence. Percentile whiskers and $\bar{x} \pm 2s$ are other conventions, not Tukey's.
:::

::: q mcq d2 id=desc-11 sec=6 kind=detail
A distribution has a long tail to the left. What sign does its moment coefficient of skewness have, and where does the mean usually lie relative to the median?
- [ ] Positive; mean above the median
- [x] Negative; mean below the median
- [ ] Negative; mean above the median
- [ ] Positive; mean below the median
- [ ] Zero; mean equal to the median
--- explanation
Cubed deviations in a long left tail are large and negative, so $m_3 < 0$. The tail pulls the mean (not the median) towards it, so the mean is usually lower. "Usually" because the mean-median rule is a heuristic, not a theorem.
:::

::: q numeric d1 id=desc-12 sec=6 answer=10 tol=0.001
Find the geometric mean of $1, 10, 100$.
--- explanation
$(1 \times 10 \times 100)^{1/3} = 1000^{1/3} = 10$. Equivalently, the mean of the $\log_{10}$ values $0, 1, 2$ is 1, and $10^1 = 10$.
:::

::: q mcq d2 id=desc-13 sec=6
A column of gene counts per cell contains many zeros and values up to 5,000. You want a roughly symmetric scale for plotting. Which transformation is most appropriate?
- [ ] $\log x$
- [x] $\log(1 + x)$
- [ ] $x^2$
- [ ] $1/x$
- [ ] Subtract the mean and divide by the standard deviation
--- explanation
$\log x$ is undefined at 0, so a pseudocount is needed: $\log(1 + x)$. Squaring makes right skew worse, $1/x$ is undefined at 0, and standardising changes centre and scale but not shape.
:::

::: q numeric d2 id=desc-14 sec=7 answer=1.5 tol=0.001
Find the median absolute deviation (unscaled) of $10, 12, 13, 13, 15, 40$.
--- explanation
The median is $(13 + 13)/2 = 13$. Absolute deviations: $3, 1, 0, 0, 2, 27$; sorted, $0, 0, 1, 2, 3, 27$, with median $(1 + 2)/2 = 1.5$. The value 40 barely affects it.
:::

::: q mcq d2 id=desc-15 sec=7 kind=detail
What are the approximate breakdown points of the mean, the median and the interquartile range?
- [ ] 50%, 50%, 50%
- [x] 0% (one value in $n$), 50%, 25%
- [ ] 0%, 25%, 50%
- [ ] 25%, 50%, 0%
- [ ] 0%, 50%, 50%
--- explanation
One wild value can move the mean anywhere. The median survives until half the data are corrupted. The quartiles, and hence the IQR, survive until a quarter of the data are corrupted (the outer quarter on one side can be replaced without moving $Q_1$ or $Q_3$).
:::

::: q mcq d3 id=desc-16 sec=7
A dataset of 30 measurements contains three wild values caused by a unit error. An analyst computes ordinary $z$-scores and flags $|z| > 3$; no point is flagged. Which explanation is most likely?
- [ ] The three values are not really outliers.
- [x] The wild values inflated the standard deviation and shifted the mean, masking themselves; robust $z$-scores based on the median and MAD would flag them.
- [ ] $z$-scores can only flag values below the mean.
- [ ] The threshold should be $|z| > 1$.
- [ ] With 30 points no outlier rule can work.
--- explanation
This is masking. Lowering the threshold to 1 would flag a third of normal data. Robust scores use the median and MAD, which hardly move when 10% of the data are contaminated.
:::

::: q mcq d2 id=desc-17 sec=8
A histogram uses bins of widths 10, 10 and 40, and bar heights equal to the counts in each bin. What is wrong?
- [ ] Nothing, as long as the bins do not overlap.
- [ ] Histograms must have at least 10 bins.
- [x] The wide bin looks too important; with unequal widths the heights should be densities (proportion divided by width) so that area represents proportion.
- [ ] Counts should be replaced by cumulative counts.
- [ ] The bins should be chosen by Sturges' rule.
--- explanation
In a histogram, area must represent proportion. A bin four times as wide would otherwise appear to hold far more data. Bin count and cumulative counts are separate issues.
:::

::: q numeric d1 id=desc-18 sec=8 answer=4 tol=0.001
Using the Freedman-Diaconis rule, find the bin width for $n = 1000$ observations with an IQR of 20.
--- explanation
$h = 2 \times 20 \times 1000^{-1/3} = 40 / 10 = 4$.
:::

::: q mcq d2 id=desc-19 sec=8 kind=detail
What is the main advantage of an ECDF over a histogram or a kernel density estimate?
- [ ] It shows modality more clearly.
- [ ] It is always smooth.
- [x] It requires no choice of bin width or bandwidth, shows every data point, and lets quantiles be read off directly.
- [ ] It works only for normally distributed data.
- [ ] It removes the effect of outliers.
--- explanation
The ECDF is fully determined by the data. Peaks are harder to see on it (they appear as steep stretches), which is why histograms are still used for shape.
:::

::: q numeric d1 id=desc-20 sec=9 answer=0.6 tol=0.001
Two variables have covariance 6, and standard deviations 2 and 5. Find Pearson's correlation coefficient.
--- explanation
$r = s_{xy}/(s_x s_y) = 6/(2 \times 5) = 0.6$.
:::

::: q mcq d2 id=desc-21 sec=9
For $x = -2, -1, 0, 1, 2$ and $y = x^2$, what is Pearson's $r$, and what does it show?
- [ ] $r = 1$, because $y$ is a function of $x$
- [ ] $r = -1$, because $y$ falls then rises
- [x] $r = 0$, showing that zero correlation does not imply independence
- [ ] $r = 0.5$, a moderate relationship
- [ ] It cannot be computed because $y$ has repeated values
--- explanation
$\bar{x} = 0$ and $\sum x_i(y_i - \bar{y}) = \sum x_i^3 - \bar{y}\sum x_i = 0$ by symmetry, so $r = 0$. Yet $y$ is completely determined by $x$: Pearson's $r$ measures only linear association.
:::

::: q mcq d2 id=desc-22 sec=9 kind=detail
Which statement about Anscombe's quartet is correct?
- [ ] The four datasets have different correlations but the same scatter plots.
- [x] The four datasets share their means, variances, correlation (about 0.816) and least-squares line, yet their scatter plots look completely different.
- [ ] It shows that Spearman's coefficient is always equal to Pearson's.
- [ ] It shows that outliers never affect correlation.
- [ ] It consists of four datasets with $r = 0$.
--- explanation
Anscombe built the quartet to show that identical summaries can hide different structures. Their Spearman coefficients differ (about 0.82, 0.69, 0.99 and 0.50), and the outliers in two of them strongly affect the fit.
:::

::: q mcq d3 id=desc-23 sec=10
In every department, university A admits a higher proportion of applicants than university B. Overall, B admits a higher proportion. Which must be true?
- [ ] There is an arithmetic error.
- [ ] B has more departments.
- [x] A's applicants are concentrated in departments with low admission rates, relative to B's applicants.
- [ ] A has more applicants than B.
- [ ] The departments' rates must be equal.
--- explanation
Each overall rate is a weighted average of department rates, weighted by where the applicants apply. A can win every department and still lose overall only if its weights lean towards departments that admit few applicants. Total numbers of applicants or departments do not matter.
:::

::: q mcq d2 id=desc-24 sec=11 kind=detail
`x` is a pandas Series. Which pair of calls gives the same value?
- [ ] `x.std()` and `np.std(x.to_numpy())`
- [x] `x.std()` and `np.std(x.to_numpy(), ddof=1)`
- [ ] `x.std(ddof=0)` and `np.std(x.to_numpy(), ddof=1)`
- [ ] `x.var()` and `np.std(x.to_numpy())**2`
- [ ] `x.std()` and `x.var()`
--- explanation
pandas defaults to `ddof=1` and NumPy to `ddof=0`, so they agree only when the ddof values match. The other pairs mix divisors or compare a variance with a standard deviation.
:::

::: q mcq d1 id=desc-25 sec=11
Which pandas expression gives the proportion of missing values in each column of a data frame `df`?
- [ ] `df.count()`
- [x] `df.isna().mean()`
- [ ] `df.dropna().shape`
- [ ] `df.describe()`
- [ ] `df.isna().sum().sum()`
--- explanation
`isna()` gives a Boolean frame; the mean of each Boolean column is the proportion of `True` values. `count()` gives non-missing counts, `dropna().shape` the size after dropping, and `.sum().sum()` the total number of missing values, not per column.
:::

::: q written d2 id=desc-26 sec=4 marks=5
(a) Prove that $\sum_{i=1}^n (x_i - \bar{x}) = 0$. (b) Hence show that $\sum_{i=1}^n (x_i - \bar{x})^2 = \sum_{i=1}^n x_i^2 - n\bar{x}^2$. (c) Explain why the right-hand form can give inaccurate results on a computer when the data have a large mean and small spread.
--- markscheme
- M1 Uses $\sum x_i = n\bar{x}$ from the definition of the mean.
- A1 Concludes $\sum (x_i - \bar{x}) = n\bar{x} - n\bar{x} = 0$.
- M1 Expands $(x_i - \bar{x})^2 = x_i^2 - 2\bar{x}x_i + \bar{x}^2$ and sums.
- A1 Obtains $\sum x_i^2 - 2\bar{x}(n\bar{x}) + n\bar{x}^2 = \sum x_i^2 - n\bar{x}^2$.
- B1 Explains catastrophic cancellation: two large, nearly equal floating-point numbers are subtracted, losing significant digits.
--- model
(a) By definition $\bar{x} = \frac1n\sum x_i$, so $\sum x_i = n\bar{x}$ and $\sum (x_i - \bar{x}) = \sum x_i - n\bar{x} = 0$.
(b) $\sum (x_i - \bar{x})^2 = \sum x_i^2 - 2\bar{x}\sum x_i + n\bar{x}^2 = \sum x_i^2 - 2n\bar{x}^2 + n\bar{x}^2 = \sum x_i^2 - n\bar{x}^2$.
(c) If the mean is large and the spread small, $\sum x_i^2$ and $n\bar{x}^2$ are huge and almost equal. Floating-point numbers carry a fixed number of significant digits, so their difference keeps only the last few, which may be mostly rounding error (it can even come out negative). Software therefore computes $\bar{x}$ first and sums squared deviations, or uses Welford's update.
--- explanation
Part (a) is used in the proof that the mean minimises squared error, and part (b) in combining groups and in the proof of Bessel's correction.
:::

::: q written d3 id=desc-27 sec=10 marks=5
A company compares two call centres. Centre P resolves 90% of simple calls and 50% of complex calls; centre Q resolves 85% of simple calls and 45% of complex calls. P receives 200 simple and 800 complex calls; Q receives 800 simple and 200 complex calls. (a) Compute each centre's overall resolution rate. (b) Explain the result. (c) Recommend how the company should compare the centres.
--- markscheme
- M1 Computes overall rates as weighted averages of subgroup rates using call numbers.
- A1 P: $(180 + 400)/1000 = 58\%$; Q: $(680 + 90)/1000 = 77\%$.
- B1 Notes P is better within both call types, yet Q is better overall: Simpson's paradox.
- B1 Explains that P handles mostly complex calls, which have lower resolution rates everywhere, so its overall rate is weighted towards the harder type.
- B1 Recommends comparing within call type (or a rate standardised to a common mix of calls), since call type affects both which centre handles the call and the outcome.
--- model
(a) P resolves $0.9 \times 200 + 0.5 \times 800 = 180 + 400 = 580$ of 1,000 calls (58%). Q resolves $0.85 \times 800 + 0.45 \times 200 = 680 + 90 = 770$ of 1,000 (77%).
(b) P is 5 percentage points better on each call type, yet 19 points worse overall. This is Simpson's paradox: 80% of P's calls are complex, against 20% of Q's, and complex calls are much harder for both centres. Each overall rate is a weighted average, and P's weights fall on the hard calls.
(c) Compare the centres within call type, or compute each centre's rate for a common standard mix (for example 50% simple, 50% complex gives P 70% and Q 65%). Call complexity is a confounder: it differs between centres and strongly affects resolution, so the crude overall rates compare the centres on different work.
--- explanation
The structure is identical to the kidney-stone example: a difference in composition larger than the within-group advantage.
:::

::: q written d3 id=desc-28 sec=12 marks=6
You are given a public table of daily bike hires in a city over two years, with columns: date, number of hires, temperature in °C, rainfall in mm, and whether the day was a public holiday. Describe a first exploratory analysis. Your answer should name specific summaries and plots, say what you would check for, and identify one possible confounder.
--- markscheme
- B1 Checks structure and validity: one row per day, column types, missing values, impossible values (negative rainfall or hires, duplicated dates, gaps in the date sequence).
- B1 Univariate summaries matched to shape: hires are counts and probably right-skewed, so median and IQR alongside mean; rainfall has many zeros and a long tail.
- B1 Appropriate plots: hires over time (line plot, to see trend and seasonality), histograms or ECDFs with stated bins, box plots of hires by month, weekday or holiday.
- B1 Bivariate analysis: scatter of hires against temperature and rainfall, with Pearson and Spearman correlations, noting possible non-linearity (very hot days).
- B1 Identifies a confounder or grouping issue, for example season driving both temperature and hires (or holidays, weekdays), and proposes comparing within season or month.
- B1 States that findings are hypotheses to be tested later, and that cleaning steps are recorded in reproducible code.
--- model
First confirm that each row is one day, dates are unique and continuous, and types are right (date as a date, holiday as a category). Count missing values per column and check ranges: hires and rainfall cannot be negative, and a temperature of 99 is probably a code. Plot hires against date: expect seasonality and perhaps an upward trend, which matters because it means days are not interchangeable. Summarise hires with median and IQR as well as the mean, and draw a histogram (trying two bin widths) or ECDF; rainfall will have many zero days, so report the proportion of dry days separately. Compare hires by weekday, month and holiday with side-by-side box plots. Plot hires against temperature and rainfall and compute Pearson and Spearman correlations; the relationship with temperature may flatten or fall on very hot days, which Pearson's $r$ would understate. Season is a confounder: summer has both higher temperatures and longer daylight and school holidays, so part of the temperature association may be seasonal; look at the hires-temperature relationship within months. Record every cleaning step with counts in a script, and list the findings as hypotheses (for example "rain reduces hires by about a third") for later modelling.
--- explanation
Markers reward a plan that starts from validity and structure, matches summaries to variable types and shapes, and recognises time and confounding, not a list of every possible plot.
:::

::: q written d2 id=desc-29 sec=9 marks=4
Show that Pearson's correlation coefficient is unchanged when $x$ is replaced by $a + bx$ with $b > 0$, and state what happens when $b < 0$. Explain why this property is useful.
--- markscheme
- M1 Writes the new values $x_i' = a + bx_i$ and their mean $\bar{x}' = a + b\bar{x}$, so deviations become $b(x_i - \bar{x})$.
- M1 Substitutes into the formula for $r$: numerator scales by $b$, denominator by $|b|$.
- A1 Concludes $r' = (b/|b|)\,r$: unchanged for $b > 0$, sign reversed for $b < 0$.
- B1 Explains that $r$ does not depend on units or origin (for example Celsius versus Fahrenheit), so it can be compared across studies.
--- model
With $x_i' = a + bx_i$, the mean is $\bar{x}' = a + b\bar{x}$, so $x_i' - \bar{x}' = b(x_i - \bar{x})$. Then
$$r' = \frac{\sum b(x_i - \bar{x})(y_i - \bar{y})}{\sqrt{\sum b^2(x_i - \bar{x})^2}\sqrt{\sum (y_i - \bar{y})^2}} = \frac{b}{|b|}\,r.$$
For $b > 0$, $r' = r$; for $b < 0$, $r' = -r$. Because changing units or origin (centimetres to inches, Celsius to Fahrenheit) is a positive linear map, the correlation is the same whichever units are used, so it is comparable across studies, unlike the covariance, which scales by $b$.
:::
