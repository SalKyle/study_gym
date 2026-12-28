---
id: alm.algebra-and-functions.modelling-with-functions
title: Modelling with functions
version: 1
updated: 2026-12-28
minutes: 150
---
# Objectives
- Describe the modelling cycle: state assumptions, formulate a function, solve, interpret in context, validate against data, and refine.
- Choose a suitable type of function (linear, quadratic, exponential, reciprocal, trigonometric, piecewise) from a description or a table of data, using differences and ratios.
- Find the constants in a model from given information, and interpret each constant in context with its units.
- Use a model to make predictions, including "when will it reach..." questions solved with inverse operations, and state the domain on which the model is valid.
- Evaluate a model against data using residuals and percentage errors, and compare competing models.
- Write precise, context-specific limitations and refinements of a model, the way mark schemes reward them.

# Prerequisites
- Linear equations, gradients and intercepts (the straight lines lesson).
- Quadratics: completing the square, the vertex, roots and the discriminant (the quadratics lesson).
- Composite and inverse functions, domains and ranges (the previous lesson).
- Some familiarity with $e^x$, $\ln x$ and the graphs of $\sin$ and $\cos$; the exponentials and trigonometry lessons develop these fully, and the modelling ideas here carry straight over.

# Why modelling with functions matters
**A model is a function with a story.** When a physicist writes $h = 1.2 + 14t - 4.9t^2$ for the height of a ball, or an economist writes $P = -2x^2 + 48x - 160$ for profit, they are choosing a function to stand in for a piece of the real world. The function is simpler than reality: it ignores air resistance, or market shocks, or the fact that you cannot sell half a widget. That simplicity is the point. A model is useful because it is simple enough to calculate with and accurate enough to trust, **within limits**.

**Why the examiners care.** The 2017 reforms made modelling one of three overarching themes of A-level Mathematics, alongside proof and problem solving. That means modelling is not a chapter you can skip: it turns up in pure questions on quadratics, exponentials and trigonometry, as well as throughout mechanics and statistics. Almost every paper contains marks for sentences like "state one limitation of the model" and "suggest how the model could be refined". These are easy marks for students who have practised writing them and painful losses for those who write vague answers such as "it is not accurate".

**Where it is examined.** The specification statements are:

- AQA 7357 B11: "Use of functions in modelling, including consideration of limitations and refinements of the models", together with Overarching Theme 3, mathematical modelling;
- Edexcel 9MA0 2.11: the same wording, within Topic 2, Algebra and functions, with modelling also running through Topics 6 (exponentials) and 5 (trigonometry);
- OCR H240 1.02z: use functions in modelling, including consideration of limitations and refinements, with the modelling theme OT3.

Typical questions give a context and a function with unknown constants, then ask you to: find the constants from given data (3 to 4 marks); use the model to predict or to find when a value is reached (2 to 3 marks); interpret a constant in context (1 mark); compare the model with an observed value (1 to 2 marks); and state a limitation or a refinement (1 mark each).

**Why it matters beyond the exam.** Every data-driven field, from epidemiology to machine learning, is modelling: choosing a family of functions, fitting its parameters to data, checking the fit, and refining. The language of this lesson (assumptions, parameters, validation, residuals, extrapolation) is exactly the language of data science and of the computer science courses you are aiming for.

Pause and predict: a company's sales grew by 20% each year for five years. Is a linear or an exponential model more natural, and why? (Exponential: growth by a constant **percentage** means a constant **ratio** from year to year, which is the signature of exponential functions. Linear models have a constant **difference**.)

# The modelling cycle
**The cycle.** Modelling is a loop, not a straight line. Most textbooks and all three boards describe it in roughly these stages:

1. **Understand the problem and make assumptions.** Decide what to include and what to ignore. "Treat the ball as a particle." "Assume the temperature of the room is constant." "Assume the population has unlimited food."
2. **Formulate the model.** Choose variables (with units) and a function linking them, with unknown constants (parameters).
3. **Find the parameters and solve.** Use given data to fix the constants, then use the function to answer the question.
4. **Interpret.** Translate the mathematical answer back into the context: units, rounding, sense.
5. **Validate.** Compare the model's predictions with real observations. Is it close enough for the purpose?
6. **Refine.** If not, change an assumption, add a term, or change the type of function, and go round again.

::: viz svg | Follow the arrows clockwise from the top. Notice that validation can send you round the loop again: a model is never "finished", only good enough for its purpose. Most exam marks for limitations come from stage 1 (assumptions) and most marks for refinements come from the return arrow.
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" font-family="sans-serif" font-size="13">
<rect x="200" y="10" width="160" height="40" rx="8"/><text x="280" y="35" text-anchor="middle" fill="currentColor" stroke="none">1. Assumptions</text>
<rect x="390" y="80" width="160" height="40" rx="8"/><text x="470" y="105" text-anchor="middle" fill="currentColor" stroke="none">2. Formulate</text>
<rect x="390" y="180" width="160" height="40" rx="8"/><text x="470" y="205" text-anchor="middle" fill="currentColor" stroke="none">3. Find constants, solve</text>
<rect x="200" y="250" width="160" height="40" rx="8"/><text x="280" y="275" text-anchor="middle" fill="currentColor" stroke="none">4. Interpret</text>
<rect x="10" y="180" width="160" height="40" rx="8"/><text x="90" y="205" text-anchor="middle" fill="currentColor" stroke="none">5. Validate with data</text>
<rect x="10" y="80" width="160" height="40" rx="8"/><text x="90" y="105" text-anchor="middle" fill="currentColor" stroke="none">6. Refine</text>
<line x1="360" y1="35" x2="440" y2="78"/><line x1="470" y1="120" x2="470" y2="178"/><line x1="440" y1="222" x2="360" y2="262"/>
<line x1="200" y1="262" x2="120" y2="222"/><line x1="90" y1="180" x2="90" y2="122"/><line x1="120" y1="78" x2="200" y2="40"/>
<polygon points="440,78 430,70 428,80" fill="currentColor"/><polygon points="470,178 465,168 475,168" fill="currentColor"/><polygon points="360,262 368,252 372,262" fill="currentColor"/>
<polygon points="120,222 124,232 130,224" fill="currentColor"/><polygon points="90,122 85,132 95,132" fill="currentColor"/><polygon points="200,40 188,40 194,48" fill="currentColor"/>
<text x="280" y="160" text-anchor="middle" fill="currentColor" stroke="none">good enough? stop</text>
</svg>
:::

**Assumptions are choices, and every choice has a cost.** Each simplifying assumption makes the mathematics easier and the model less faithful. Treating a ball as a particle ignores spin and air resistance. Assuming constant growth ignores limited resources. The cost is the **limitation**; removing the assumption is the **refinement**. Thinking of the pair together is the single best way to write good answers: "The model assumes X, so it ignores Y; a refinement would be to include Y."

**What "good enough" means.** A model to predict the next week's sales can tolerate 10% error; a model of a bridge's load-bearing capacity cannot. Validation is always relative to the **purpose**. A related idea: a model is often valid only on a certain **domain** (a range of input values), and using it outside that domain is called **extrapolation**, which is risky. Using it between known data points is **interpolation**, which is usually safer.

**The vocabulary examiners use.** Parameter (a constant in the model, found from data), variable (a quantity that changes), initial value (the value when time is zero), long-term behaviour (what happens as time grows), validity (whether the model's predictions are reliable in a given range), and refinement (an improvement to the model).

Pause and predict: a model for the depth of water in a draining bath gives a negative depth after 12 minutes. Which stage of the cycle tells you this is a problem, and what should you say about the model? (Interpretation and validation: negative depth is impossible, so the model is only valid until the depth first reaches zero. State the domain of validity, for example $0 \le t \le$ the time the bath is empty.)

# Choosing the type of function
**Read the description.** Many questions tell you the type through the wording:

| Description | Model | Signature |
|---|---|---|
| increases by a fixed **amount** per unit time; constant rate | linear $y = mx + c$ | constant first differences |
| rises then falls (or falls then rises); a maximum or minimum; projectiles, arches, area and profit | quadratic $y = ax^2 + bx + c$ | constant second differences |
| changes by a fixed **percentage** or **factor** per unit time; doubling, halving, half-life | exponential $y = Ab^x$ or $y = Ae^{kx}$ | constant ratios |
| one quantity inversely proportional to another; "the product is constant" | reciprocal $y = \dfrac{k}{x}$ | constant product $xy$ |
| repeats regularly; tides, seasons, rotation | trigonometric $y = a + b\sin(cx + d)$ | periodic |
| different rules on different intervals; tariffs, tax bands, postage | piecewise | changes of formula |

**Read the data: differences and ratios.** For equally spaced inputs, compute:

- **first differences** (each value minus the previous one): constant means **linear**;
- **second differences** (differences of the differences): constant means **quadratic**;
- **ratios** (each value divided by the previous one): constant means **exponential**.

For example, at $t = 0, 1, 2, 3, 4$:

| $t$ | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| A | 5 | 8 | 11 | 14 | 17 |
| B | 5 | 10 | 20 | 40 | 80 |
| C | 2 | 3 | 6 | 11 | 18 |

A has first differences $3, 3, 3, 3$: linear, $A = 5 + 3t$. B has ratios $2, 2, 2, 2$: exponential, $B = 5 \times 2^t$. C has first differences $1, 3, 5, 7$ and second differences $2, 2, 2$: quadratic. Since the second difference of $at^2$ is $2a$, $a = 1$, and fitting the rest gives $C = t^2 + 2$.

**Why the tests work.** For a linear function $y = mx + c$, increasing $x$ by $1$ always adds $m$. For a quadratic, $y(x + 1) - y(x) = a(2x + 1) + b$, itself linear in $x$, so its differences are constant ($2a$). For an exponential, $\dfrac{Ab^{x + 1}}{Ab^x} = b$, a constant. Real data never fits perfectly, so look for differences or ratios that are **roughly** constant.

**Read the context: the long-term behaviour.** Ask what must happen for large inputs. Does the quantity grow without bound (exponential growth, quadratic)? Settle towards a fixed value (exponential decay towards an asymptote)? Oscillate (trigonometric)? A quadratic model of profit eventually predicts large losses; an exponential model of a population eventually predicts more organisms than atoms in the universe. Knowing this tells you where the model will fail.

**A sketch is a model too.** If a question asks "which of these graphs could model...", eliminate options using the long-term behaviour, the initial value and whether the quantity can be negative.

Pause and predict: a car loses about 15% of its value each year. Which type of model fits, and does it ever predict a value of zero? (Exponential decay, $V = V_0 \times 0.85^t$. It never reaches zero, only approaches it, which is itself a limitation, since real cars are eventually scrapped with a small fixed value.)

# Finding the parameters
**The principle.** A model with $n$ unknown constants needs $n$ independent pieces of information. Each piece becomes an equation. Then you solve the equations simultaneously.

**Linear.** "The cost of a job is £15 when it takes 2 hours and £27 when it takes 6 hours. Assume a linear model." Gradient $\dfrac{27 - 15}{6 - 2} = 3$, so $C = 3h + c$, and $15 = 6 + c$ gives $c = 9$: $C = 3h + 9$. Interpretation: £9 is the fixed (call-out) charge and £3 is the charge per hour.

**Quadratic from a vertex.** If the maximum point is known, use completed-square form $y = p - k(x - q)^2$, which has maximum $p$ at $x = q$, and then one more point. A ball is thrown from a height of 1.5 m and reaches a maximum height of 6.5 m when it has travelled 10 m horizontally. Then $h = 6.5 - k(x - 10)^2$, and $x = 0$, $h = 1.5$ gives $1.5 = 6.5 - 100k$, so $k = 0.05$. Worked example 2 completes this.

**Quadratic from roots.** If the zeros are known, use factorised form. An arch 40 m wide with its feet at $x = 0$ and $x = 40$ has $y = kx(40 - x)$; its height at the centre fixes $k$.

**Exponential.** For $y = Ab^t$, the initial value gives $A$ directly (at $t = 0$, $y = A$). A second point then gives $b$. If $y = 500$ at $t = 0$ and $y = 4000$ at $t = 3$, then $b^3 = 8$ and $b = 2$. In the form $y = Ae^{kt}$ you need logarithms: $e^{3k} = 8$ gives $k = \tfrac13 \ln 8 = \ln 2$. (The two forms are the same model with $b = e^k$.)

**Exponential with an asymptote.** Newton's law of cooling gives $T = T_{\text{room}} + (T_0 - T_{\text{room}})e^{-kt}$. Three parameters: the room temperature (the asymptote, the long-term value), the starting temperature and the rate constant $k$. Typically you are told two and find the third from one measurement.

**Trigonometric.** For $y = a + b\cos(ct)$:

- $a$ is the **mean level**, halfway between the maximum and minimum: $a = \dfrac{\max + \min}{2}$;
- $b$ is the **amplitude**, half the distance from maximum to minimum: $b = \dfrac{\max - \min}{2}$;
- $c$ fixes the **period**: period $= \dfrac{360^\circ}{c}$ in degrees, or $\dfrac{2\pi}{c}$ in radians.

So a tide that ranges from 3.5 m to 8.5 m with high tides every 12 hours has $a = 6$, $b = 2.5$, $c = 30$ (degrees per hour): $D = 6 + 2.5\cos(30t)^\circ$, with $t$ in hours after high tide.

**Check the parameters make sense.** After finding constants, substitute back to check the given data, and ask whether each constant is physically sensible: a negative room temperature in a kitchen, or a decay constant that makes something grow, signals an error.

Pause and predict: a model $y = Ab^t$ has $y = 6$ at $t = 1$ and $y = 54$ at $t = 3$. What are $A$ and $b$? (Dividing, $b^2 = 9$, so $b = 3$ (taking $b > 0$), and $A = 2$.)

# Interpreting parameters and the domain of validity
**Every constant has a meaning.** Examiners often ask "interpret the value 40 in the context of the model". The answer must use the context and the units. For the model $C = 40 + 12.5n$ for the cost in pounds of hiring a hall for $n$ hours:

- $40$ is the fixed charge in pounds, paid however long the hall is hired (the cost when $n = 0$);
- $12.5$ is the cost per hour in pounds (the rate of increase of $C$ with $n$).

For an exponential model $P = 2500e^{0.03t}$ of a town's population, $2500$ is the population when $t = 0$, and $0.03$ is the continuous growth rate (about 3% per year, since $e^{0.03} \approx 1.0305$). For a cooling model $T = 20 + 70e^{-kt}$, $20$ is the room temperature (the temperature the liquid approaches in the long run), and $70$ is how much hotter than the room it starts.

**Interpreting a gradient or a rate.** "Explain the significance of the negative sign" in $T = 20 + 70e^{-0.1t}$: the term $70e^{-0.1t}$ decreases as $t$ increases, so the temperature falls towards 20. A positive exponent would describe heating without limit.

**Domain of validity.** A model can only be trusted for inputs where its assumptions hold and where its outputs are possible. For the height of a ball $h = 20t - 5t^2$ (metres, seconds), $h \ge 0$ requires $0 \le t \le 4$; after $t = 4$ the ball has landed, and the formula's negative values are meaningless. So the model is valid for $0 \le t \le 4$. Common reasons to restrict a domain:

- outputs that would be negative, but the quantity cannot be (heights, lengths, populations, prices);
- inputs that cannot occur (negative time, fractions of an item where only whole items exist);
- the range of the data used to fit the model (extrapolating far beyond it is unreliable);
- a physical event that changes the situation (the ball lands, the stock sells out, the tank overflows).

**Interpretation and inverse functions.** "When will the population reach 4000?" asks for the input that gives a certain output, which is the inverse function at work. Solve $2500e^{0.03t} = 4000$: $t = \dfrac{\ln 1.6}{0.03} \approx 15.7$ years. Always interpret: "during the 16th year", or "after about 15.7 years", depending on how the question defines $t$.

Pause and predict: in $h = 1.2 + 14t - 4.9t^2$ for a ball's height in metres after $t$ seconds, what do $1.2$, $14$ and $-4.9$ mean? (The ball is released 1.2 m above the ground, with an initial upward speed of 14 m s$^{-1}$, and $-4.9 = -\tfrac12 g$ with $g = 9.8$ m s$^{-2}$ is the effect of gravity.)

# Linear and quadratic models
**Linear models** describe constant rates: hire costs, simple interest, the stretch of a spring within its elastic limit, the distance travelled at constant speed. Their limitations nearly always come from the assumption that the rate is constant: prices change, springs pass their elastic limit, speeds vary.

**Quadratic models** describe things that rise and fall, or where an area or a product is involved.

- **Projectiles.** Ignoring air resistance, a projectile's height is a quadratic in time (and in horizontal distance). The maximum height is the vertex, found by completing the square or from symmetry: for $h = 1.2 + 14t - 4.9t^2$, the vertex is at $t = \dfrac{14}{2 \times 4.9} \approx 1.43$ s, with height $1.2 + \dfrac{14^2}{4 \times 4.9} = 11.2$ m. The time it lands is the positive root of $h = 0$.
- **Profit.** If revenue rises with sales but costs rise faster for large output, profit can be quadratic: $P = -2x^2 + 48x - 160$ (in thousands of pounds, for $x$ thousand items). Break-even points are the roots, $x = 4$ and $x = 20$; the maximum profit is at the vertex $x = 12$, where $P = 128$, that is £128 000.
- **Arches and bridges.** A parabolic arch of width 40 m and height 12 m has $y = 0.03x(40 - x)$.

::: viz plot x=0:4 y=-2:16 | The curve is the height $h = h_0 + ut - 4.9t^2$ of a ball thrown upwards, with $t$ along the horizontal axis. Drag u (the launch speed) and h0 (the launch height). With u = 14 and h0 = 1.2 the peak is at 11.2 m, at about t = 1.43 s. Notice that the model only makes sense up to the moment the curve hits the axis: the part below it is the edge of the domain of validity.
h = h0 + u*x - 4.9*x^2
param u = 14 [2, 17]
param h0 = 1.2 [0, 5]
:::

**Limitations of projectile models.** Air resistance is ignored (it would lower the maximum height and shorten the range), the ball is treated as a particle (no spin, no size), the value of $g$ is taken as constant, and the ground is assumed horizontal. A refinement is to include air resistance, which needs a non-quadratic model.

**Limitations of quadratic profit models.** The model may predict a negative profit (a loss) for large output that would not happen in practice, because the company would stop producing; it treats prices and costs as fixed; and it is only valid for whole numbers of items, though for thousands of items a continuous model is a reasonable approximation.

Pause and predict: the profit model $P = -2x^2 + 48x - 160$ predicts a loss of £160 000 when $x = 0$. Is that plausible? (Possibly: it would represent fixed costs such as rent and machinery paid before anything is sold. But whether the quadratic shape holds right down to $x = 0$ is doubtful, since the model was presumably fitted to typical output levels.)

# Exponential and reciprocal models
**Exponential growth and decay.** A quantity that changes at a rate proportional to its size grows or decays exponentially: $y = Ae^{kt}$ with $k > 0$ for growth and $k < 0$ for decay. Examples: populations with unlimited resources, compound interest, radioactive decay, the concentration of a drug in the bloodstream, the depreciation of a car. Half-life and doubling time are constant: if $y$ halves every 5 years, $y = A \times 0.5^{t/5}$.

**Finding when a value is reached.** Take logarithms. If a drug amount $A = 200e^{-0.3t}$ mg after $t$ hours, it falls to 50 mg when $e^{-0.3t} = \tfrac14$, so $t = \dfrac{\ln 4}{0.3} \approx 4.62$ hours.

**Models with an asymptote.** Pure exponential decay $y = Ae^{-kt}$ tends to $0$. Many real quantities instead tend to some other value $c$: the temperature of a cooling drink tends to room temperature, the value of a car tends to its scrap value. Then use
$$y = c + Ae^{-kt},$$
where $c$ is the long-term value. Choosing between $T = 90e^{-kt}$ and $T = 20 + 70e^{-kt}$ for a cup of tea starting at 90 °C in a room at 20 °C is a classic question: the first predicts that the tea cools towards 0 °C, colder than the room, which is impossible, so the second is better.

::: viz plot x=0:60 y=0:100 | Both curves start at 90 °C. The first is $T = r + (90 - r)e^{-kx}$, which levels off at the room temperature r; the second is $T = 90e^{-kx}$, which heads to 0 °C. Drag r to the room temperature and k to change the cooling rate. Notice that the curves agree at the start but disagree badly in the long run: that is why the long-term behaviour decides between models.
T = r + (90 - r)*exp(-k*x)
P = 90*exp(-k*x)
R = r + 0*x
param r = 20 [0, 40]
param k = 0.11 [0.02, 0.3]
:::

**Limitations of exponential models.** Growth models predict unlimited growth, whereas real populations are limited by food, space and disease; decay models predict that the quantity never reaches zero (or its asymptote). A standard refinement for populations is the **logistic** model (the stretch problem), which behaves exponentially at first and then levels off at a maximum, the carrying capacity.

**Reciprocal models.** Inverse proportion, $y = \dfrac{k}{x}$, models situations where a product is constant: the time to complete a job with $x$ workers (if they share it perfectly), the pressure of a gas at constant temperature as its volume changes (Boyle's law, $PV = k$), the average cost per item when a fixed cost is shared. Doubling $x$ halves $y$. Limitations: the time for a job cannot keep halving as workers are added (they get in each other's way), and the reciprocal model fails as $x \to 0$, where it predicts an infinite value. Often a refined model adds a constant, $y = a + \dfrac{k}{x}$: the average cost per item tends to the variable cost $a$, not to zero.

Pause and predict: an exponential model fits a town's population well from 1990 to 2020. Give one reason not to trust its prediction for 2100. (It assumes the growth rate stays constant for 80 years, but housing, jobs and migration change; extrapolating far outside the data is unreliable.)

# Periodic models
**Trigonometric models** describe quantities that repeat: the depth of water in a harbour, hours of daylight over a year, the height of a seat on a Ferris wheel, the temperature over a day. The general form is
$$y = a + b\sin(c(t - d)) \quad\text{or}\quad y = a + b\cos(c(t - d)),$$
with mean level $a$, amplitude $|b|$, period $\dfrac{360^\circ}{c}$ (or $\dfrac{2\pi}{c}$), and a horizontal shift $d$ that sets when the cycle starts. These are transformations of $\sin$ and $\cos$: a vertical stretch by $b$, a horizontal stretch by $\tfrac1c$, a translation by $d$ to the right and $a$ up.

**Choosing sine or cosine.** If the quantity starts at a maximum (high tide at $t = 0$), cosine fits with no shift. If it starts at a minimum (a Ferris wheel seat starting at the bottom), use $a - b\cos(ct)$. If it starts at the mean level and rising, use sine.

**Example: a Ferris wheel.** A wheel of radius 30 m has its centre 33 m above the ground and turns once every 30 minutes. A seat starts at the bottom, 3 m above the ground. Then $h = 33 - 30\cos(12t)^\circ$, with $t$ in minutes ($\tfrac{360}{30} = 12$ degrees per minute). Its maximum height is $63$ m, at $t = 15$. It first reaches 48 m when $\cos(12t) = -\tfrac12$, that is $12t = 120$, so $t = 10$ minutes.

::: viz plot x=0:24 y=0:10 | The curve is the depth $D = a + b\cos(cx)$ in metres, $x$ hours after high tide, and the line is the 7 m depth a boat needs. With a = 6, b = 2.5 and c = 0.52 (about $\frac{\pi}{6}$ radians per hour, a 12-hour period), the curve is above the line for about 2.2 hours after each high tide and 2.2 hours before the next. Drag c towards 0.506 (a period of about 12.4 hours, closer to real tides) and watch the second high tide drift later.
D = a + b*cos(c*x)
need = 7 + 0*x
param a = 6 [3, 8]
param b = 2.5 [0.5, 4]
param c = 0.52 [0.2, 1.2]
:::

**Degrees or radians?** Modelling questions often use degrees for readability, writing $\cos(30t)^\circ$. If a question uses radians, the period is $\dfrac{2\pi}{c}$. Set your calculator to match, and say which you are using.

**Limitations of periodic models.** Real tides are not exactly 12 hours apart (the average gap between high tides is about 12 hours 25 minutes) and their range changes between spring and neap tides; daylight curves vary with weather and latitude; a Ferris wheel may stop to let passengers on. Refinements include adjusting the period to match data, letting the amplitude vary with time, or adding a second trigonometric term.

Pause and predict: what is the period, in minutes, of $h = 33 - 30\cos(12t)^\circ$, and what is the minimum height? ($\tfrac{360}{12} = 30$ minutes; minimum $33 - 30 = 3$ m.)

# Piecewise models
**Different rules on different intervals.** Many real systems change their rule at a threshold: income tax bands, energy tariffs with a standing charge and two unit rates, parking charges, a car that accelerates and then cruises. A piecewise model writes one function per interval:
$$C(t) = \begin{cases} 3 & 0 < t \le 2, \\ 3 + 2(t - 2) & t > 2. \end{cases}$$
This could model a car park that charges £3 for up to two hours and then £2 per hour after that (charged proportionally). For a stay of 3.5 hours, $C = 3 + 2(1.5) = £6$.

**Continuity.** If the quantity cannot jump (distance, total cost charged continuously), the pieces must join: their values must agree at the boundary. For an energy bill $C = 0.15n$ for $n \le 200$ units and $C = 30 + 0.1(n - 200)$ for $n > 200$, the pieces agree at $n = 200$ (both give £30), so the model is continuous. Questions sometimes ask you to find a constant that makes a piecewise model continuous: set the two formulae equal at the boundary.

**Step functions.** Some charges jump: postage at £1.20 for each started 100 g is $C = 1.2\left\lceil \dfrac{m}{100} \right\rceil$, where $\lceil\ \rceil$ rounds up to the next integer. Its graph is a staircase. Taxi meters and phone tariffs charged per started minute are similar.

**Why piecewise models are useful.** They are a simple refinement of a single-formula model: if a linear model fits early data but not later data, split the domain and fit a second line. The cost is more parameters, and the danger is fitting the noise in the data rather than the pattern, a balance every statistician and data scientist has to strike.

Pause and predict: with the energy tariff above, what is the cost of 300 units? ($30 + 0.1 \times 100 = £40$.)

# Evaluating a model against data
**Residuals.** For each data point, the **residual** is
$$\text{residual} = \text{observed value} - \text{value predicted by the model}.$$
Small residuals mean the model fits well. Residuals with a pattern (all negative, then all positive, or growing steadily) mean the model has the wrong shape, even if they are individually small. Randomly scattered small residuals suggest the shape is right.

**Percentage error.** To judge a single prediction,
$$\text{percentage error} = \frac{|\text{predicted} - \text{observed}|}{\text{observed}} \times 100\%.$$
A model predicting 52 when 48 is observed has error $\tfrac{4}{48} \times 100\% \approx 8.3\%$. Whether that is acceptable depends on the purpose.

**Comparing two models.** Compute the predictions of each model at the data points, find the residuals, and prefer the model with smaller residuals and no pattern. You can summarise with the sum of squared residuals, the idea behind least-squares regression in statistics. Then think about the context: which model has the sensible long-term behaviour? Worked example 5 does this for a bacterial colony.

::: viz regression points="0,3 2,4.48 4,6.68 6,9.96 8,14.86" | These points come from a quantity that is growing exponentially (they are $3e^{0.2t}$ to two decimal places). The line is the best straight-line fit. Look at the pattern: the points lie above the line at the ends and below it in the middle. That curved pattern of residuals is the sign that a linear model has the wrong shape, even though r is close to 1. Tap to add the next value, about (10, 22.17), and watch the line swing to chase it.
:::

**A high correlation is not proof of the right model.** The points in the visual have a correlation coefficient close to 1, yet a straight line is the wrong model: its predictions will fall further and further behind. Always look at the residuals and the context, not just one number.

**Validation uses new data.** The honest test of a model is data that was **not** used to find its parameters. If a model was fitted to the first three points, check it against the fourth. A model that fits its own fitting data perfectly may still predict badly; in machine learning this is called overfitting.

Pause and predict: a model predicts 120 and the observed value is 150. What is the residual, and what is the percentage error? (Residual $150 - 120 = 30$; percentage error $\tfrac{30}{150} = 20\%$.)

# Limitations and refinements
**What a good limitation looks like.** A limitation is a specific way in which the model fails to match reality, **in context**. Mark schemes reward answers that name the feature of the context the model ignores, and often reject generic answers. Compare:

- weak: "The model is not accurate." "It is only a model." "There might be errors."
- strong: "The model predicts that the population grows without limit, but in reality food and space are limited." "The model ignores air resistance, which would reduce the maximum height." "The model gives a negative height for $t > 4$, so it is only valid until the ball lands."

**Where limitations come from.** Look for:

1. **an assumption** the model makes (constant rate, no air resistance, room temperature constant, unlimited resources, perfect sharing of work);
2. **impossible outputs** (negative values, values beyond a physical maximum, infinite values);
3. **long-term behaviour** that is unrealistic (unlimited growth, decay that never finishes, tides of constant height);
4. **extrapolation** far beyond the data used to fit the model;
5. **discreteness** ignored (fractions of a person or an item, prices in whole pence).

**What a good refinement looks like.** A refinement is a specific change to the model that addresses a limitation. It should say **what** to change:

- "Include a term for air resistance."
- "Use a model that levels off at a maximum population, such as a logistic model."
- "Add a constant so that the temperature tends to room temperature: $T = 20 + Ae^{-kt}$."
- "Adjust the period from 12 hours to 12.4 hours to match observed high tides."
- "Use the model only for $0 \le t \le 4$" (restricting the domain is a legitimate refinement).
- "Collect more data and refit the parameters", acceptable only when it is specific about what data.

**The assumption-limitation-refinement chain.** For each assumption, write one sentence: "The model assumes [X]. In reality [Y], so the model [over- or under-estimates Z]. A refinement would be to [change]." This structure earns full marks in almost every case, and it is exactly how scientists write the "limitations" section of a report.

**Over- or under-estimate?** Strong answers say which way the error goes. Ignoring air resistance makes the model **over**estimate height and range. Ignoring limited resources makes a growth model **over**estimate the population in the long run. Using a 12-hour period when the true period is 12.4 hours makes the predicted times of high tide drift **earlier** than the real ones.

Pause and predict: the model $V = 18000e^{-0.164t}$ gives the value in pounds of a car $t$ years after purchase. Give one limitation linked to its long-term behaviour, and a refinement. (It tends to £0, but a real car keeps a scrap or resale value; refine to $V = c + Ae^{-kt}$ with $c$ the scrap value.)

# How modelling questions are examined
**Pure papers.** Modelling questions are usually set inside a context: a quadratic for a projectile or a bridge, an exponential for a population or a cooling liquid, a trigonometric function for tides or daylight. The structure is predictable:

1. **"Find the values of the constants."** Substitute the given data, form equations, solve. Show the substitutions clearly. For exponentials, take logarithms.
2. **"Use the model to find..."** Substitute or solve, then **interpret** with units and sensible rounding. Times in minutes or hours, money to the nearest penny, populations to whole numbers.
3. **"Interpret the value $a$ in context."** One sentence naming what the constant represents, with units.
4. **"The actual value was... Comment on the reliability of the model."** Compare (find the error or percentage error) and say whether the model is reliable, with a reason. "The model's prediction of 52 is 8% above the observed 48, so it is reasonably reliable for estimates at this time."
5. **"State a limitation" / "suggest a refinement."** One specific sentence each, in context, as above.
6. **"Explain why the model is not suitable for large $t$."** Long-term behaviour: unlimited growth, negative values, the asymptote.

**Mechanics and statistics papers** use the same ideas: assumptions such as "particle", "light inextensible string" or "smooth surface" in mechanics, and the choice of distribution in statistics. The skills of this lesson transfer directly.

**Method for "comment on the model" questions.** Calculate first, then judge, then justify: "The model predicts X; the actual value is Y; the difference is small (or large) relative to Y, so the model is (or is not) a good fit at this point. However, the model may become less reliable for ... because ...".

**Common traps.** Leaving answers without units or context; giving a time that is outside the domain of validity; rounding too early when finding exponential constants (keep at least 4 significant figures, or exact forms such as $\tfrac15\ln\tfrac74$, until the final answer); and writing generic limitations.

Pause and predict: why should you keep $k = \tfrac15\ln\tfrac74$ unrounded rather than writing $k = 0.11$ and using that? (Rounding $k$ to 2 significant figures changes predictions noticeably, especially for large $t$, and can cost the final accuracy mark. Store it in the calculator.)

# Worked examples
::: example d1 | A linear taxi model
A taxi company charges a fixed amount plus a fixed rate per mile. A model for the fare is $F = 3.20 + 1.80m$, where $F$ is in pounds and $m$ is the distance in miles.
(a) Interpret the values $3.20$ and $1.80$ in context.
(b) A fare is £21.20. Find the distance travelled, according to the model.
(c) State one limitation of the model.
--- solution
(a) £3.20 is the fixed charge, paid for any journey (the fare for $m = 0$). £1.80 is the cost of each mile travelled.

(b) $3.20 + 1.80m = 21.20 \implies 1.80m = 18 \implies m = 10$. The journey was 10 miles.

(c) Any one of: the model ignores time spent waiting in traffic, which real meters usually charge for; real fares are often charged per started part-mile, so they jump in steps rather than rising smoothly; night or holiday surcharges are not included.
:::

::: example d2 | A quadratic model for a thrown ball
A ball is thrown from a point 1.5 m above horizontal ground. It reaches a maximum height of 6.5 m when it has travelled 10 m horizontally. Its height $h$ metres when it has travelled $x$ metres horizontally is modelled by $h = 6.5 - k(x - 10)^2$.
(a) Find the value of $k$.
(b) Find the horizontal distance travelled when the ball hits the ground, to 3 significant figures.
(c) Give one limitation of the model, and say how it affects your answer to (b).
--- solution
(a) At $x = 0$, $h = 1.5$: $1.5 = 6.5 - 100k$, so $k = 0.05$.

(b) $h = 0$: $0.05(x - 10)^2 = 6.5$, so $(x - 10)^2 = 130$ and $x = 10 \pm \sqrt{130}$. The ball moves forwards from $x = 0$, so take the positive root: $x = 10 + \sqrt{130} = 21.4$ m (3 s.f.).

(c) The model ignores air resistance. In reality the ball would slow down, so it would not travel as far: the model overestimates the distance in (b). (Alternatively: the ball is modelled as a particle, ignoring spin, which could make it swerve or dip.)
:::

::: example d2 | Newton's law of cooling
A cup of tea is made at 90 °C in a room at 20 °C. Its temperature $T$ °C, $t$ minutes later, is modelled by $T = 20 + 70e^{-kt}$. After 5 minutes the tea is at 60 °C.
(a) Show that $k = \tfrac15 \ln\tfrac74$.
(b) Find, to the nearest tenth of a minute, when the temperature reaches 40 °C.
(c) Explain why this model is better than $T = 90e^{-ct}$ for large $t$.
--- solution
(a) $60 = 20 + 70e^{-5k} \implies e^{-5k} = \dfrac{40}{70} = \dfrac47 \implies -5k = \ln\dfrac47 \implies k = \dfrac15\ln\dfrac74$ (about $0.1119$).

(b) $40 = 20 + 70e^{-kt} \implies e^{-kt} = \dfrac{2}{7} \implies t = \dfrac{\ln 3.5}{k} = \dfrac{5\ln 3.5}{\ln 1.75} \approx 11.2$ minutes.

(c) As $t \to \infty$, $20 + 70e^{-kt} \to 20$, the room temperature, which is what really happens. The model $90e^{-ct} \to 0$, predicting that the tea cools to 0 °C, below the temperature of the room, which is impossible.

A remaining limitation: the room temperature is assumed constant, and the model ignores stirring, adding milk and the cup's insulation.
:::

::: example d3 | A tidal model and a safe window
The depth of water $D$ metres at a harbour entrance, $t$ hours after high tide, is modelled by $D = 6 + 2.5\cos(30t)^\circ$, for $0 \le t \le 12$.
(a) State the depth at high tide and at low tide, and the time between high tides.
(b) A boat needs a depth of at least 7 m. Find the times within $0 \le t \le 12$ when it can use the entrance, giving answers to 2 decimal places, and the total time available in that period.
(c) In reality, successive high tides are about 12 hours 25 minutes apart. Suggest a refinement of the model.
--- solution
(a) High tide: $6 + 2.5 = 8.5$ m. Low tide: $6 - 2.5 = 3.5$ m. Period $\dfrac{360}{30} = 12$ hours.

(b) $6 + 2.5\cos(30t) \ge 7 \iff \cos(30t) \ge 0.4$. With $0 \le 30t \le 360$, the solutions of $\cos\theta = 0.4$ are $\theta = 66.42^\circ$ and $\theta = 360^\circ - 66.42^\circ = 293.58^\circ$, and cosine is at least 0.4 for $0 \le \theta \le 66.42^\circ$ and $293.58^\circ \le \theta \le 360^\circ$. Dividing by 30: the boat can enter for $0 \le t \le 2.21$ and $9.79 \le t \le 12$. The total time is $2 \times 2.214 = 4.43$ hours.

(c) Change the period to 12.42 hours by replacing 30 with $\dfrac{360}{12.42} \approx 29.0$. (Other good refinements: let the amplitude vary between spring and neap tides; refit the constants to measured depths.)
:::

::: example d3 | Comparing two models with data
The number of bacteria $N$ (thousands) in a culture is measured: $t = 2$ hours, $N = 4.4$; $t = 4$, $N = 6.6$; $t = 6$, $N = 9.9$. At $t = 0$, $N = 3.0$. Two models are proposed: Model A, $N = 3 + 1.1t$; Model B, $N = 3e^{0.2t}$.
(a) Compare the models with the data at $t = 2, 4, 6$, and state which fits better.
(b) Use the better model to predict $N$ at $t = 24$, and comment on the prediction.
--- solution
(a) Predictions and residuals (observed minus predicted), to 3 decimal places:

| $t$ | observed | A | residual A | B | residual B |
|---|---|---|---|---|---|
| 2 | 4.4 | 5.2 | $-0.8$ | 4.475 | $-0.075$ |
| 4 | 6.6 | 7.4 | $-0.8$ | 6.677 | $-0.077$ |
| 6 | 9.9 | 9.6 | $0.3$ | 9.960 | $-0.060$ |

Model B's residuals are all under 0.08, about a tenth of Model A's. Model A's residuals also show a pattern (too high in the middle, too low at the end), the sign of a straight line fitted to curved data. The sums of squared residuals are about $0.015$ for B and $1.37$ for A. Model B fits better. The data also has roughly constant ratios ($6.6/4.4 = 1.5$, $9.9/6.6 = 1.5$), as an exponential model requires.

(b) $N = 3e^{0.2 \times 24} = 3e^{4.8} \approx 365$ thousand. This is an extrapolation four times beyond the data. In reality the bacteria will run short of nutrients and space, so growth will slow, and the model probably overestimates $N$. A logistic model would be a sensible refinement.
:::

::: stretch | When does exponential growth stop being a good model?
A population of fish in a lake is modelled by the logistic function
$$N = \frac{1000}{1 + 9e^{-0.5t}}, \quad t \ge 0,$$
where $t$ is in years.
(a) Find the initial population and the long-term population, and explain the second in context.
(b) Find the exact time at which the population reaches 500.
(c) Show that $\dfrac{dN}{dt} = 0.5N\left(1 - \dfrac{N}{1000}\right)$, and hence explain why the population grows fastest when $N = 500$.
(d) A simpler exponential model is $M = 100e^{0.5t}$. Show that $\dfrac{M}{N} = \dfrac{e^{0.5t} + 9}{10}$, and find the exact time after which the exponential model overestimates the logistic one by more than 10%.
--- solution
(a) At $t = 0$: $N = \dfrac{1000}{1 + 9} = 100$. As $t \to \infty$, $e^{-0.5t} \to 0$, so $N \to 1000$. The lake can support at most about 1000 fish (its carrying capacity), because of limited food and space.

(b) $\dfrac{1000}{1 + 9e^{-0.5t}} = 500 \implies 1 + 9e^{-0.5t} = 2 \implies e^{-0.5t} = \dfrac19 \implies t = 2\ln 9 = 4\ln 3 \approx 4.39$ years.

(c) Write $N = 1000(1 + 9e^{-0.5t})^{-1}$. By the chain rule,
$$\frac{dN}{dt} = 1000 \cdot (-1)(1 + 9e^{-0.5t})^{-2} \cdot (-4.5e^{-0.5t}) = \frac{4500e^{-0.5t}}{(1 + 9e^{-0.5t})^2}.$$
Now $\dfrac{N}{1000} = \dfrac{1}{1 + 9e^{-0.5t}}$ and $1 - \dfrac{N}{1000} = \dfrac{9e^{-0.5t}}{1 + 9e^{-0.5t}}$, so
$$0.5N\left(1 - \frac{N}{1000}\right) = 0.5 \cdot \frac{1000}{1 + 9e^{-0.5t}} \cdot \frac{9e^{-0.5t}}{1 + 9e^{-0.5t}} = \frac{4500e^{-0.5t}}{(1 + 9e^{-0.5t})^2}. \checkmark$$
The rate is $0.5N - 0.0005N^2$, a quadratic in $N$ with roots $0$ and $1000$, so by symmetry it is greatest at $N = 500$ (vertex halfway between the roots). In context: at first there are too few fish to breed quickly; near 1000 the lake is crowded; growth is fastest in between.

(d) $\dfrac{M}{N} = \dfrac{100e^{0.5t}(1 + 9e^{-0.5t})}{1000} = \dfrac{e^{0.5t} + 9}{10}$. This exceeds $1.1$ when $e^{0.5t} + 9 > 11$, that is $e^{0.5t} > 2$, so $t > 2\ln 2 \approx 1.39$ years. (Check at $t = 2\ln 2$: $M = 200$ and $N = \dfrac{1000}{1 + 9/4} \approx 181.8$, a ratio of exactly $1.1$.) So the simple exponential model is a good approximation for little more than a year; after that it increasingly overestimates.
:::

# Common mistakes
- **Generic limitations.** "It is not accurate" scores nothing. Name the ignored feature of the context.
- **Confusing constant difference with constant ratio.** A fixed amount per year is linear; a fixed percentage per year is exponential.
- **Ignoring the domain of validity.** Quoting a time after the ball has landed, or a negative population, without comment.
- **Choosing a model with the wrong long-term behaviour**, such as cooling towards 0 °C rather than room temperature.
- **Rounding parameters too early**, especially exponential rate constants, then losing accuracy marks.
- **Answers without units or context.** "$t = 11.2$" should be "after about 11.2 minutes".
- **Mixing degrees and radians** in trigonometric models.
- **Taking the wrong root**, for example $x = 10 - \sqrt{130}$ for a ball moving forwards.
- **Trusting a high correlation** instead of looking for a pattern in the residuals.
- **Treating extrapolation as reliable**, for example predicting 80 years ahead from 30 years of data.

# Exam technique
- Write the substitutions explicitly when finding constants: "When $t = 5$, $T = 60$, so $60 = 20 + 70e^{-5k}$". This earns the method mark even if the arithmetic slips.
- Store exact or full-accuracy values in your calculator; round only the final answer, to the accuracy the context deserves.
- For "interpret" questions, use the words of the context and the units: "the fixed charge in pounds", "the room temperature in °C".
- For limitations, use the chain: assumption, what really happens, effect on the prediction (over or under), refinement.
- When a model gives an impossible value, say so and state the domain of validity.
- When asked to comment on reliability, calculate a difference or a percentage error first, then judge.
- Check long-term behaviour as $t \to \infty$ whenever you are asked whether a model is suitable.

# Board notes
- **AQA (7357)**: B11 in the content, and Overarching Theme 3 (OT3.1 to OT3.5): translating situations into models, using models, evaluating them, recognising the limitations of assumptions, and refining them. Modelling marks appear in pure questions in Papers 1 and 2 and throughout Paper 3's mechanics and statistics.
- **Edexcel (9MA0)**: 2.11 in Topic 2, and Overarching Theme 3 on modelling. Edexcel exponential modelling (Topic 6) frequently asks for a value of a constant, an interpretation and a limitation in one question, and often uses the forms $Ae^{kt}$ and $A + Be^{-kt}$.
- **OCR (H240)**: 1.02z (functions in modelling, including limitations and refinements), with OT3 on modelling. OCR often asks you to compare a model with given data and to suggest how a model should be changed, and it likes trigonometric models of periodic contexts.
- **All boards**: exponential models are developed in the exponentials and logarithms content (AQA F, Edexcel 6, OCR 1.06), trigonometric models in the trigonometry content, and the logistic model's differential equation in the differential equations content.

# Connections
- **Composite and inverse functions** (previous lesson): "when does the model reach this value?" is an inverse-function question, and domains express validity.
- **Quadratics**: completing the square gives maximum heights and profits; the discriminant tells you whether a target value is ever reached.
- **Exponentials and logarithms**: growth, decay, half-life, and finding exponents with logarithms; using log graphs to test whether data is exponential.
- **Trigonometry and graph transformations**: $a + b\cos(c(t - d))$ is a transformed cosine curve.
- **Differential equations**: exponential and logistic models arise from rate equations, as in the stretch problem.
- **Statistics**: residuals and least squares underpin regression; choosing a distribution is a modelling decision.
- **Mechanics**: the standard modelling assumptions (particle, smooth, light, inextensible) are limitations in exactly the sense of this lesson.
- **Data science and machine learning**: fitting, validating on unseen data, and avoiding overfitting are the modelling cycle at scale.

# Summary
- The modelling cycle: assume, formulate, solve, interpret, validate, refine, and go round again if needed.
- Constant first differences suggest linear; constant second differences, quadratic; constant ratios, exponential; repetition, trigonometric; threshold changes, piecewise.
- A model with $n$ constants needs $n$ pieces of data. Interpret each constant in context with units.
- Every model has a domain of validity; beyond it predictions may be impossible or unreliable.
- Evaluate with residuals (observed minus predicted) and percentage errors; patterns in residuals reveal the wrong shape.
- Limitations are specific and in context; refinements say exactly what to change. Use the chain assumption, reality, effect, refinement.
- Long-term behaviour often decides between models: room temperature, carrying capacity, scrap value.

# Sources
- AQA, A-level Mathematics specification 7357, Section 3.3 B: Algebra and functions, statement B11 (use of functions in modelling, including limitations and refinements), and Section 3.1, Overarching Theme 3, mathematical modelling. https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7357/specification/subject-content/b-algebra-and-functions and https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7357/specification/subject-content/overarching-themes
- Pearson Edexcel, A level Mathematics specification 9MA0, Issue 4, Topic 2: 2.11 (use of functions in modelling), with Topic 6 on exponential models and Overarching Theme 3.
- OCR, A Level Mathematics A specification H240, section 1.02, reference 1.02z (use functions in modelling, including limitations and refinements), and the overarching theme OT3.
- TLMaths, A-level Maths, Year 1 and Year 2 Pure: modelling with functions and exponential models. https://sites.google.com/view/tlmaths/home/a-level-maths
- ExamSolutions, A-level Maths: exponential modelling and trigonometric modelling questions. https://examsolutions.net/a-level-maths
- Queen Mary University of London, A-level Maths Explained, for short explanations of exponential and trigonometric models. https://www.qmul.ac.uk/maths/about-us/outreach/a-level-maths-explained/index.html
- Physics and Maths Tutor, A-level Maths past papers by board, for modelling questions with limitations and refinements. https://www.physicsandmathstutor.com/past-papers/a-level-maths-papers

# Retrieval
Q: Name the six stages of the modelling cycle.
A: Assumptions, formulate, find constants and solve, interpret, validate with data, refine.
Q: Which test on equally spaced data suggests an exponential model?
A: Roughly constant ratios between successive values.
Q: Which test suggests a quadratic model?
A: Roughly constant second differences.
Q: Define a residual.
A: Observed value minus the value predicted by the model.
Q: Why is $T = 20 + 70e^{-kt}$ better than $T = 90e^{-kt}$ for tea cooling in a 20 °C room?
A: It tends to 20 °C, the room temperature; the other tends to 0 °C, which is impossible.
Q: In $y = a + b\cos(ct)^\circ$, what are the mean level, amplitude and period?
A: Mean level $a$, amplitude $|b|$, period $\dfrac{360}{c}$ (or $\dfrac{2\pi}{c}$ in radians).
Q: What is extrapolation, and why is it risky?
A: Using a model outside the range of the data used to fit it; the assumptions may no longer hold.
Q: What is the structure of a full-mark limitation and refinement?
A: The model assumes X; in reality Y, so it over- or under-estimates Z; a refinement is to change W.
Q: What is the long-term value of the logistic model $N = \dfrac{1000}{1 + 9e^{-0.5t}}$, and what does it represent?
A: 1000, the carrying capacity of the environment.
Q: For the ball model $h = 6.5 - 0.05(x - 10)^2$, how far does the ball travel?
A: $10 + \sqrt{130} \approx 21.4$ m.

# Questions
::: q mcq d1 id=mwf-01 sec=1
Which statement best describes a mathematical model?
- [ ] An exact description of a real situation that always gives correct predictions.
- [x] A simplified mathematical description of a real situation, useful within limits set by its assumptions.
- [ ] A graph drawn from real data with no formula.
- [ ] Any function with a domain of $\mathbb{R}$.
- [ ] A formula that only applies to physics problems.
--- explanation
Models are deliberately simplified, so they are useful but never exact, and their reliability depends on their assumptions. A graph of data is not a model until a rule is proposed; domains need not be $\mathbb{R}$; and models are used in every field, from economics to biology.
:::

::: q mcq d1 id=mwf-02 sec=2 kind=detail
In the modelling cycle, a model has been formulated and solved. What comes next?
- [ ] Refine the model immediately.
- [x] Interpret the results in context, then validate them against real data.
- [ ] Make the assumptions.
- [ ] Choose new variables.
- [ ] Nothing; once solved, the model is finished.
--- explanation
After solving, translate the answer back into the context (interpret) and compare with reality (validate). Refining comes only if validation shows the model is not good enough. Assumptions and variables are chosen before formulating.
:::

::: q mcq d1 id=mwf-03 sec=3 kind=detail
At $t = 0, 1, 2, 3$ a quantity takes the values $12, 18, 27, 40.5$. Which type of model fits best?
- [ ] Linear
- [ ] Quadratic
- [x] Exponential
- [ ] Reciprocal
- [ ] Trigonometric
--- explanation
The ratios are $18/12 = 1.5$, $27/18 = 1.5$, $40.5/27 = 1.5$: constant, so exponential, $12 \times 1.5^t$. The first differences $6, 9, 13.5$ are not constant (not linear), and the second differences $3, 4.5$ are not constant either (not quadratic).
:::

::: q numeric d2 id=mwf-04 sec=3 answer=59 tol=0.001
At $t = 0, 1, 2, 3, 4$ a quantity takes the values $4, 7, 14, 25, 40$. Assuming the pattern of differences continues, find the value at $t = 5$.
--- explanation
First differences: $3, 7, 11, 15$. Second differences: $4, 4, 4$, so the model is quadratic and the next first difference is $19$. The value at $t = 5$ is $40 + 19 = 59$. (The model is $2t^2 + t + 4$.)
:::

::: q numeric d1 id=mwf-05 sec=4 answer=39 tol=0.001
A job costs £15 when it takes 2 hours and £27 when it takes 6 hours. Using a linear model, find the cost in pounds of a job taking 10 hours.
--- explanation
Gradient $\dfrac{27 - 15}{6 - 2} = 3$ per hour; intercept $15 - 3 \times 2 = 9$. So $C = 3h + 9$ and $C(10) = 39$.
:::

::: q numeric d2 id=mwf-06 sec=4 answer=16000 tol=0.5
A quantity is modelled by $y = Ab^t$. When $t = 0$, $y = 500$, and when $t = 3$, $y = 4000$. Find $y$ when $t = 5$.
--- explanation
$A = 500$ and $b^3 = 8$, so $b = 2$. Then $y = 500 \times 2^5 = 16\,000$.
:::

::: q mcq d1 id=mwf-07 sec=5 kind=detail
The cost $C$ pounds of hiring a hall for $n$ hours is modelled by $C = 40 + 12.5n$. What does the $40$ represent?
- [x] A fixed charge of £40, paid however long the hall is hired.
- [ ] The cost per hour.
- [ ] The maximum number of hours the hall can be hired.
- [ ] The cost of a 40-hour booking.
- [ ] The number of people the hall holds.
--- explanation
$40$ is the value of $C$ when $n = 0$: the fixed charge. The cost per hour is $12.5$, the coefficient of $n$. A 40-hour booking would cost $40 + 500 = £540$.
:::

::: q mcq d2 id=mwf-08 sec=5
The height $h$ metres of a ball $t$ seconds after it is thrown from ground level is modelled by $h = 20t - 5t^2$. For which values of $t$ is the model valid?
- [ ] all real $t$
- [ ] $t \ge 0$
- [x] $0 \le t \le 4$
- [ ] $0 \le t \le 2$
- [ ] $t \le 4$
--- explanation
$h = 5t(4 - t) \ge 0$ for $0 \le t \le 4$. Before $t = 0$ the ball has not been thrown, and after $t = 4$ it has landed, where the formula gives impossible negative heights. $0 \le t \le 2$ is only the rising part; $t = 2$ is the time of maximum height.
:::

::: q numeric d2 id=mwf-09 sec=6 answer=11.2 tol=0.01
The height of a ball is modelled by $h = 1.2 + 14t - 4.9t^2$ metres, $t$ seconds after release. Find its maximum height in metres.
--- explanation
The vertex is at $t = \dfrac{14}{9.8} \approx 1.43$ s. Completing the square, $h = 1.2 + \dfrac{14^2}{4 \times 4.9} - 4.9\left(t - \dfrac{14}{9.8}\right)^2$, so the maximum is $1.2 + 10 = 11.2$ m.
:::

::: q numeric d2 id=mwf-10 sec=6 answer=4 tol=0.001
A company's profit, in thousands of pounds, is modelled by $P = -2x^2 + 48x - 160$, where $x$ is the number of items made, in thousands. Find the smallest value of $x$ at which the company breaks even.
--- explanation
Break even means $P = 0$: $x^2 - 24x + 80 = 0$, so $(x - 4)(x - 20) = 0$, giving $x = 4$ or $x = 20$. The smallest is $x = 4$ (4000 items). Maximum profit is at $x = 12$, where $P = 128$.
:::

::: q numeric d2 id=mwf-11 sec=7 answer=4.62 tol=0.01
The amount of a drug in a patient's bloodstream is modelled by $A = 200e^{-0.3t}$ mg, $t$ hours after it is taken. Find, to 3 significant figures, the time when the amount first falls to 50 mg.
--- explanation
$200e^{-0.3t} = 50 \implies e^{-0.3t} = \tfrac14 \implies t = \dfrac{\ln 4}{0.3} \approx 4.62$ hours.
:::

::: q mcq d2 id=mwf-12 sec=7 kind=detail
Tea at 90 °C cools in a room at 20 °C. Why is $T = 20 + 70e^{-kt}$ a better model than $T = 90e^{-kt}$?
- [ ] It starts at a higher temperature.
- [ ] It cools faster at the start.
- [x] It tends to the room temperature, 20 °C, in the long run; the other model tends to 0 °C.
- [ ] It never reaches 20 °C, while the other model does.
- [ ] It is linear, so it is easier to use.
--- explanation
Both models start at 90 °C. The decisive difference is long-term behaviour: real tea settles at room temperature, which only the first model predicts. The second predicts cooling below the room's temperature, which is impossible. Neither is linear.
:::

::: q mcq d1 id=mwf-13 sec=7
At constant temperature, the pressure $P$ of a gas is modelled as inversely proportional to its volume $V$. If the volume is doubled, what happens to the pressure, according to the model?
- [ ] It doubles.
- [x] It halves.
- [ ] It is unchanged.
- [ ] It falls by a quarter.
- [ ] It becomes zero.
--- explanation
$P = \dfrac{k}{V}$, so replacing $V$ by $2V$ gives $\dfrac{k}{2V} = \dfrac{P}{2}$. The product $PV$ stays constant. Doubling describes direct proportion.
:::

::: q numeric d2 id=mwf-14 sec=8 answer=10 tol=0.01
The height of a Ferris wheel seat is modelled by $h = 33 - 30\cos(12t)^\circ$ metres, $t$ minutes after it leaves the bottom. Find the time in minutes when it first reaches a height of 48 m.
--- explanation
$33 - 30\cos(12t) = 48 \implies \cos(12t) = -\tfrac12 \implies 12t = 120^\circ$ (first solution), so $t = 10$ minutes.
:::

::: q mcq d2 id=mwf-15 sec=8 kind=detail
A quantity is modelled by $y = 5 + 3\sin(45t)^\circ$, with $t$ in hours. What are its amplitude and period?
- [ ] Amplitude 5, period 45 hours
- [ ] Amplitude 3, period 45 hours
- [x] Amplitude 3, period 8 hours
- [ ] Amplitude 8, period 8 hours
- [ ] Amplitude 3, period 4 hours
--- explanation
The amplitude is the coefficient of the sine, $3$; $5$ is the mean level, and $8$ is the maximum. The period is $\dfrac{360}{45} = 8$ hours, not 45 (that is the rate in degrees per hour). Four hours is half a period.
:::

::: q numeric d1 id=mwf-16 sec=9 answer=6 tol=0.001
A car park charges are modelled by $C = 3$ for $0 < t \le 2$ and $C = 3 + 2(t - 2)$ for $t > 2$, where $C$ is in pounds and $t$ in hours. Find the charge for a stay of 3.5 hours.
--- explanation
$t = 3.5 > 2$, so $C = 3 + 2(1.5) = 6$ pounds.
:::

::: q mcq d2 id=mwf-17 sec=9 kind=detail
Postage costs £1.20 for each started 100 g. Which model gives the cost $C$ pounds for a parcel of mass $m$ grams?
- [ ] $C = 1.2 \times \dfrac{m}{100}$
- [x] $C = 1.2\left\lceil \dfrac{m}{100} \right\rceil$, where $\lceil\ \rceil$ rounds up to the next integer
- [ ] $C = 1.2\left\lfloor \dfrac{m}{100} \right\rfloor$, where $\lfloor\ \rfloor$ rounds down
- [ ] $C = 120m$
- [ ] $C = 1.2 + \dfrac{m}{100}$
--- explanation
"Each started 100 g" means a 150 g parcel pays for two lots: $\lceil 1.5 \rceil = 2$, giving £2.40. The linear model would charge £1.80, and rounding down would charge only £1.20. This is a step (staircase) function.
:::

::: q numeric d1 id=mwf-18 sec=10 answer=8.33 tol=0.01
A model predicts that 52 people will attend an event; 48 actually attend. Find the percentage error of the prediction, to 2 decimal places.
--- explanation
$\dfrac{|52 - 48|}{48} \times 100\% = \dfrac{4}{48} \times 100\% \approx 8.33\%$. Divide by the observed value, not the predicted one (which would give $7.69\%$).
:::

::: q mcq d2 id=mwf-19 sec=10
A straight line is fitted to some data. The residuals, in order of increasing $x$, are $+2.1, -0.4, -1.5, -1.6, -0.3, +1.9$. What do they suggest?
- [ ] The linear model is ideal, because the residuals add up to almost zero.
- [x] The data is curved: the clear pattern in the residuals means a straight line is the wrong shape.
- [ ] There is one outlier, which should be removed.
- [ ] The model is exponential.
- [ ] Nothing, because residuals cannot tell you about the shape of a model.
--- explanation
Positive at both ends and negative in the middle is a systematic pattern, the signature of curved data (for example quadratic or exponential) fitted with a line. A least-squares line always has residuals summing to about zero, so that says nothing about the fit. No single residual stands out, and residuals alone cannot say which curve is right.
:::

::: q mcq d2 id=mwf-20 sec=11 kind=detail
A projectile is modelled as a particle moving under gravity alone. Which of these is a **refinement** of the model, rather than a limitation?
- [ ] The model ignores air resistance.
- [ ] The model overestimates the range.
- [x] Include a force for air resistance in the model.
- [ ] The model is only an approximation.
- [ ] The ball is not really a particle.
--- explanation
A refinement is a specific change to the model; the other options describe weaknesses (limitations) or are too vague to earn credit ("only an approximation").
:::

::: q mcq d2 id=mwf-21 sec=11
A population is modelled by $P = 2500e^{0.03t}$. Which is the best limitation of the model for large $t$?
- [ ] The model may not be accurate.
- [ ] The value $0.03$ is too small.
- [x] It predicts unlimited growth, but in reality limited food, space and housing would slow the growth.
- [ ] Exponential functions cannot be used for populations.
- [ ] The model gives negative values for large $t$.
--- explanation
The long-term flaw of exponential growth is that it never stops. "May not be accurate" is too vague to score. The rate is not "too small" in any meaningful sense, exponential models are widely used for populations over short periods, and $2500e^{0.03t}$ is always positive.
:::

::: q mcq d2 id=mwf-22 sec=12 kind=detail
The value of a car is modelled by $V = 18000e^{-0.164t}$ pounds, $t$ years after purchase. Which answer to "state a limitation of the model" would a mark scheme accept?
- [ ] "The model is not realistic."
- [ ] "Cars are different."
- [x] "The model predicts the value tends to £0, but a real car keeps a scrap value."
- [ ] "The value of $e$ is irrational."
- [ ] "$t$ should be in months."
--- explanation
The accepted answer names a specific feature of the context the model gets wrong (its long-term value). The others are generic, irrelevant to the context, or a change of units rather than a limitation.
:::

::: q numeric d2 id=mwf-23 sec=3 answer=151.57 tol=0.05
A quantity starting at 800 halves every 5 years. Using an exponential model, find its value after 12 years, to 2 decimal places.
--- explanation
$y = 800 \times 0.5^{t/5}$, so $y(12) = 800 \times 0.5^{2.4} \approx 151.57$.
:::

::: q written d2 id=mwf-24 sec=6 marks=6
A bridge has a parabolic arch whose feet are 40 m apart on horizontal ground. Taking the feet at $x = 0$ and $x = 40$, the height of the arch is modelled by $y = kx(40 - x)$ metres. The highest point of the arch is 12 m above the ground.
(a) Find $k$.
(b) Find the width of the region beneath the arch where the arch is at least 6 m high, giving your answer to 3 significant figures.
(c) State one limitation of the model.
--- markscheme
- M1 Uses the maximum at $x = 20$: $k \times 20 \times 20 = 12$.
- A1 $k = 0.03$.
- M1 Sets $0.03x(40 - x) = 6$ and rearranges to $x^2 - 40x + 200 = 0$.
- A1 $x = 20 \pm \sqrt{200}$ (or $10\sqrt2$), that is $5.86$ and $34.1$.
- A1 Width $2\sqrt{200} = 28.3$ m.
- B1 A specific limitation, for example: real arches are often catenaries rather than parabolas; the arch has thickness, so the clearance is less than the model's height; the ground may not be horizontal.
--- model
(a) By symmetry the maximum is at $x = 20$: $k(20)(20) = 12$, so $k = 0.03$.

(b) $0.03x(40 - x) \ge 6 \iff 40x - x^2 \ge 200 \iff x^2 - 40x + 200 \le 0$. The roots are $x = \dfrac{40 \pm \sqrt{1600 - 800}}{2} = 20 \pm \sqrt{200}$, about $5.86$ and $34.14$, and the inequality holds between them. The width is $2\sqrt{200} = 20\sqrt2 \approx 28.3$ m.

(c) The arch is modelled as a curve with no thickness, so the actual clearance underneath is less than the model predicts.
--- explanation
Check: at $x = 20 - \sqrt{200} \approx 5.858$, $y = 0.03 \times 5.858 \times 34.142 \approx 6.00$.
:::

::: q written d2 id=mwf-25 sec=7 marks=6
The value $V$ pounds of a car $t$ years after it is bought new is modelled by $V = 18000e^{-kt}$. After 3 years, the car is worth £11 000.
(a) Show that $k = \tfrac13\ln\tfrac{18}{11}$, and find its value to 3 significant figures.
(b) Find, to the nearest year, how long it takes for the value to fall below £3000.
(c) Suggest a refinement to the model, explaining why it would be better.
--- markscheme
- M1 Substitutes: $11000 = 18000e^{-3k}$.
- A1 $k = \tfrac13\ln\tfrac{18}{11} = 0.164$ (3 s.f.), shown clearly.
- M1 Solves $18000e^{-kt} = 3000$ by logarithms: $t = \dfrac{\ln 6}{k}$.
- A1 $t \approx 10.9$, so about 11 years.
- B1 Refinement: $V = c + Ae^{-kt}$ with $c$ a minimum (scrap) value, or a different rate in the first year.
- B1 Reason in context: the original model tends to £0, but a real car keeps some value.
--- model
(a) $11000 = 18000e^{-3k} \implies e^{-3k} = \dfrac{11}{18} \implies -3k = \ln\dfrac{11}{18} \implies k = \dfrac13\ln\dfrac{18}{11} \approx 0.164$.

(b) $18000e^{-kt} < 3000 \iff e^{-kt} < \dfrac16 \iff t > \dfrac{\ln 6}{k} \approx \dfrac{1.7918}{0.16416} \approx 10.9$. The value falls below £3000 after about 11 years.

(c) Use $V = c + Ae^{-kt}$, where $c$ is the car's scrap value. The original model predicts that the value tends to zero, but a real car can always be sold for scrap or parts, so a model with a positive long-term value is more realistic.
--- explanation
Keeping $k$ unrounded matters: using $k = 0.16$ gives $t \approx 11.2$, and $k = 0.2$ would give about $9.0$. The value after 8 years, for comparison, is about £4840.
:::

::: q written d3 id=mwf-26 sec=10 marks=6
A website's daily visitors (in hundreds) were recorded for four days: day 1, 31; day 2, 59; day 3, 122; day 4, 241. Two models are suggested: Model A, $N = 15 \times 2^t$; Model B, $N = 70t - 60$.
(a) Calculate the residuals of each model for the four days.
(b) State, with a reason, which model is more appropriate.
(c) Use your chosen model to predict $N$ on day 10, and comment on the reliability of the prediction.
--- markscheme
- M1 Calculates the predictions: A gives $30, 60, 120, 240$; B gives $10, 80, 150, 220$.
- A1 Residuals A: $1, -1, 2, 1$.
- A1 Residuals B: $21, -21, -28, 21$.
- B1 Model A, because its residuals are much smaller (and B's show a pattern), with the data having roughly constant ratios near 2.
- B1 Day 10: $15 \times 2^{10} = 15\,360$ hundred, that is about 1.5 million visitors.
- B1 Unreliable: an extrapolation well beyond the 4 days of data; growth cannot double daily for long (limited audience).
--- model
(a) Model A predicts $30, 60, 120, 240$, so the residuals (observed minus predicted) are $1, -1, 2, 1$. Model B predicts $10, 80, 150, 220$, with residuals $21, -21, -28, 21$.

(b) Model A, since its residuals are at most 2 in size compared with over 20 for Model B, and the data roughly doubles each day (ratios $1.9, 2.07, 1.98$), which is exponential behaviour.

(c) $N = 15 \times 2^{10} = 15\,360$, that is about 1.5 million visitors. This is unreliable: it extrapolates six days beyond the data, and doubling every day cannot continue, because the number of potential visitors is limited.
--- explanation
Model B's residuals alternate in a pattern (too low, too high, too high, too low), the sign of fitting a line to curved growth.
:::
