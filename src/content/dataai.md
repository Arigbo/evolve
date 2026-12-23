# What is Data Science?
**Data science** uses data to answer questions and support decisions. It combines three things: **statistics** to reason about uncertainty, **programming** to work with data at scale, and **knowledge of the field** to ask sensible questions.

Questions come in four levels:

* **Descriptive**: what happened? Sales fell 8 percent in March.
* **Diagnostic**: why? Two suppliers delivered late.
* **Predictive**: what will probably happen? April demand will rise before the holiday.
* **Prescriptive**: what should we do? Order rice two weeks earlier.

Most value comes from the first two done well. Many organisations ask for artificial intelligence when what they need is a reliable weekly report.

A result nobody acts on is worth nothing. Before opening a data file, ask: who will use this, and what will they do differently?

Beware of "data-driven" as decoration. Data can be wrong, incomplete or collected for another purpose. Part of the job is saying clearly what it cannot tell you.

? Which question is predictive?
+ How many customers will order next month?
- How many ordered last month?
- Why did orders fall?
! It estimates something that has not happened yet.
? What should you ask before opening the data?
+ Who will use the result, and what will they do with it
- Which chart is prettiest
- Which computer is fastest
! A result only has value if it changes a decision.
? Which three skills does data science combine?
+ Statistics, programming and knowledge of the field
- Drawing, music and sport
- Typing, printing and filing
! Missing any of them leads to weak answers.

# Data Science Workflow
Projects follow a cycle. **CRISP-DM** is a well-known version.

* **Understand the problem.** What decision, and how will success be measured?
* **Get and understand the data.** Where did it come from? What does each row mean?
* **Prepare it.** Clean, join and reshape. Often the longest stage.
* **Explore.** Charts and summaries to find patterns and problems.
* **Model**, if needed. Begin with a simple one.
* **Evaluate** against the original goal, not only a score.
* **Share or deploy**, then **monitor**.

You will go back often. Exploring reveals a data problem; evaluating reveals the wrong question.

Set a **baseline** early: what does a simple rule achieve? If "same as last week" predicts sales to within 6 percent, a complex model at 5.8 is probably not worth it.

Make work **reproducible**. Keep raw data unchanged, do every step in code, note the versions of your libraries, and use Git. Someone else should be able to run it and get the same answer. That someone is often you, three months later.

? What is a baseline?
+ A simple approach that others must beat
- The bottom line of a chart
- The first row of data
! It shows whether a complex model is worth it.
? What should happen to raw data?
+ Keep it unchanged and do all cleaning in code
- Fix it by hand in the file
- Delete it after loading
! Then every step can be checked and repeated.
? Which stage often takes the longest?
+ Preparing the data
- Choosing a title
- Training a simple model
! Real data is messy and comes from several places.

# Roles in Data Science
Titles vary between companies, so read the duties rather than the name.

* **Data analyst**: answers business questions with SQL, spreadsheets and dashboards. The most common first job.
* **Data engineer**: builds the pipelines and stores that deliver clean data. Strong in SQL, Python and cloud tools.
* **Data scientist**: runs experiments, builds models and explains uncertainty.
* **Machine learning engineer**: turns models into reliable software.
* **Analytics engineer**: shapes raw tables into trusted ones for analysts.
* **Research scientist**: develops new methods, often with an advanced degree.

They depend on each other. Without engineers, a scientist spends every day hunting for data. Without analysts, nobody knows which question matters.

In a small company one person does all of it, which is a good way to learn.

To begin, get strong in **SQL**, spreadsheets, one programming language and explaining results simply. Build two or three projects with real, untidy data from your own surroundings, such as market prices, rainfall or football results. They show far more than another copy of a famous tutorial.

? Who builds the pipelines that deliver clean data?
+ A data engineer
- A data analyst
- A research scientist
! Others depend on this work.
? Which skill is useful in nearly every data role?
+ SQL
- Video editing
- Assembly language
! Most organisations keep their data in databases.
? Which project would impress an employer most?
+ An analysis of real local market prices
- A copy of a popular tutorial
- A list of courses you watched
! It shows you can handle messy data and ask your own questions.

# Popular Tools & Languages
* **SQL** gets data from databases. You will use it almost daily.
* **Python** is the most common general language, with **pandas** for tables, **NumPy** for numbers, **Matplotlib** and **seaborn** for charts and **scikit-learn** for machine learning.
* **R** is strong in statistics and popular in research.
* **Spreadsheets** are excellent for small data and quick checks.
* **Power BI**, **Tableau** and **Looker Studio** make dashboards.
* **Jupyter** and **Google Colab** are notebooks that mix code, text and charts. Colab runs in the browser and is free to start.
* **Git** keeps history.

For data too big for one computer there are **Spark**, **BigQuery** and **Snowflake**. "Too big" is bigger than most people think: a laptop can handle millions of rows, and **DuckDB** or **Polars** stretch that much further.

Choose the simplest tool for the job. A 200-row table does not need Python.

Learn one path well: SQL, then Python with pandas, then one dashboard tool. The ideas move with you when the tools change.

? Which language is used to get data out of databases?
+ SQL
- HTML
- CSS
! It is the standard for relational databases.
? You must add up a table of 200 rows once. What is sensible?
+ A spreadsheet
- A Spark cluster
- A neural network
! Use the simplest tool that works.
? What is Google Colab?
+ Notebooks that run in the browser
- A database
- A type of chart
! There is nothing to install.

# Applications of Data Science
* **Finance**: spotting unusual card payments, deciding on loans.
* **Health**: finding disease in scans, predicting clinic demand and medicine supply.
* **Farming**: judging crop health from satellite pictures, advising when to plant.
* **Retail and logistics**: forecasting stock, planning routes.
* **Entertainment**: recommending songs and films.
* **Government**: planning schools and roads from population data.
* **Language**: translation, and speech tools for languages such as Hausa and Swahili, where little data has been collected so far.

Look at what they share. There is a repeated decision, enough past examples, and a clear cost of being wrong.

The cost of errors differs greatly. A poor film suggestion wastes a minute. A wrong medical result can cost a life. So the second needs far more testing, explanation and human judgement.

Consider who benefits and who could be harmed. A loan model trained on past decisions may repeat past unfairness to people without bank histories. Good projects ask that question at the start.

? What do good uses of data science have in common?
+ A repeated decision with enough past examples
- A large office
- No risk of error
! Patterns can only be learned from examples.
? Why does a medical model need more care than a film suggestion?
+ Mistakes can seriously harm people
- Doctors dislike computers
- Films have more data
! The cost of error sets the level of testing.
? What risk does a loan model trained on past decisions have?
+ It may repeat past unfairness
- It may be too quick
- It may run out of colours
! It learns whatever pattern is in the history.

# Python Basics & Syntax
Python is easy to read. It uses **indentation** (four spaces) instead of brackets to show which lines belong together.

```python
price = 1500          # whole number (int)
rate = 0.075          # decimal (float)
name = "Rice, 5 kg"   # text (str)
in_stock = True       # bool

def with_tax(amount, rate=0.075):
    """Return the amount including tax."""
    return amount * (1 + rate)

if in_stock:
    print(f"{name}: ₦{with_tax(price):,.2f}")
else:
    print("Sold out")

for month in ["Jan", "Feb", "Mar"]:
    print(month)
```

That prints `Rice, 5 kg: ₦1,612.50`. The `f"..."` form puts values inside text, and `:,.2f` means commas and two decimals.

Points that trip up beginners:

* `=` stores a value; `==` compares.
* Counting starts at **0**, and `range(3)` gives 0, 1, 2.
* `"5" + 5` is an error. Convert with `int("5")`.
* `7 / 2` is 3.5, and `7 // 2` is 3.

When you see an error, read the **last line** first. It names the problem.

? What does Python use to group lines of code?
+ Indentation
- Curly brackets
- Semicolons
! Lines with the same indent belong together.
? What does range(3) produce?
+ 0, 1, 2
- 1, 2, 3
- 0, 1, 2, 3
! It starts at 0 and stops before 3.
? What is 7 // 2 in Python?
+ 3
- 3.5
- 4
! Double slash divides and rounds down.

# Data Structures (Lists, Dicts, etc.)
Python has four main containers.

```python
prices = [1500, 800, 2300]             # list: ordered, can change
point = (6.52, 3.37)                   # tuple: ordered, cannot change
stock = {"rice": 12, "beans": 0}       # dict: look up by key
tags = {"food", "dry", "food"}         # set: no repeats, 2 items

prices[0]                  # 1500, the first
prices[-1]                 # 2300, the last
prices[0:2]                # [1500, 800]
stock.get("yam", 0)        # 0, no error if missing
stock["yam"] = 5           # add or change
```

Choose by the question. Order matters: **list**. Finding by name: **dict**. Unique values or "is it in there?": **set**, which is much faster than a list for large data.

A **comprehension** builds a new list in one line:

```python
affordable = [p for p in prices if p < 2000]
```

Watch out for shared lists. `b = a` does not copy; both names point to the same list, so changing `b` changes `a`. Use `b = a.copy()`.

A list of dictionaries is the usual shape of data from an API, and pandas turns it straight into a table with `pd.DataFrame(records)`.

? Which structure finds a value by its name?
+ A dictionary
- A list
- A tuple
! Dictionaries store key and value pairs.
? What happens when you write b = a for a list?
+ Both names refer to the same list
- A new copy is made
- a is deleted
! Use a.copy() for a separate list.
? What is a set good for?
+ Unique values and fast membership checks
- Keeping items in order
- Storing pairs
! Repeats are removed automatically.

# Working with Jupyter Notebooks
A **notebook** holds **cells**. Code cells run Python and show the result underneath. Markdown cells hold text. This is ideal for exploring, because you see each step and can explain your thinking beside it.

Useful keys: `Shift + Enter` runs a cell, `Esc` then `A` or `B` adds a cell above or below, and `Esc` then `M` turns it into text.

The great trap is **hidden state**. The notebook remembers everything run, in the order you ran it. If you delete a cell that created `df`, `df` still exists until you restart. The notebook seems to work, and fails for everyone else.

So, before sharing: **Restart and Run All**. If that fails, it is broken.

Good habits:

* Put imports in the first cell and file paths in the second.
* Do one thing in each cell.
* Write what you **found** after a chart, not just what it is.
* Move code you reuse into a `.py` file and import it.
* Clear outputs that contain private data before you commit.

Notebooks are for exploring and explaining. For something that runs every night, use a script with tests.

? What should you do before sharing a notebook?
+ Restart and run all cells
- Delete the text
- Change the file name
! It proves the cells work in order from a clean start.
? What is hidden state?
+ Variables that remain from cells you changed or deleted
- A secret password
- A private browser window
! The notebook may only work on your machine.
? What suits a job that runs every night?
+ A script with tests
- A notebook run by hand
- A slide show
! Scripts are easier to test and automate.

# NumPy for Numerical Computing
**NumPy** provides the **array**: a grid of numbers of one type. It is fast because the work is done in compiled code, not in a Python loop.

```python
import numpy as np

sales = np.array([[10, 12, 9],
                  [20, 18, 25]])     # 2 shops, 3 days

sales.shape          # (2, 3)
sales * 1.1          # every value up by 10 percent
sales.sum(axis=0)    # [30, 30, 34]  per day
sales.sum(axis=1)    # [31, 63]      per shop
sales[sales > 15]    # [20, 18, 25]
```

Working on whole arrays at once is called **vectorisation**. It is shorter and often far faster than a loop.

**Axis** confuses everyone at first. `axis=0` goes *down* the rows and leaves one result per column. `axis=1` goes *across* and leaves one per row.

**Broadcasting** stretches smaller shapes to fit: `sales - sales.mean(axis=0)` takes each day's average from each column.

Two cautions. A slice is a **view**, so changing it changes the original; use `.copy()`. And missing values are `np.nan`, which spreads: `np.mean` gives `nan` if there is one. Use `np.nanmean`.

pandas and scikit-learn are built on NumPy, so this knowledge pays off everywhere.

? What is vectorisation?
+ Working on whole arrays without writing a loop
- Drawing vector pictures
- Sorting rows
! It is shorter and much faster.
? An array has 2 rows and 3 columns. How many results does sum(axis=0) give?
+ 3
- 2
- 1
! It adds down the rows, giving one per column.
? The mean of an array is nan. What is the likely cause?
+ It contains a missing value
- The array is sorted
- The numbers are too large
! Use np.nanmean to ignore missing values.

# Pandas for Data Manipulation
**pandas** works with tables. A table is a **DataFrame**; one column is a **Series**.

```python
import pandas as pd

df = pd.read_csv("sales.csv", parse_dates=["date"])
df.head()          # first rows
df.info()          # types and missing values

df["total"] = df["qty"] * df["price"]
lagos = df[(df["city"] == "Lagos") & (df["total"] > 5000)]

by_product = (
    df.groupby("product")
      .agg(orders=("total", "size"), revenue=("total", "sum"))
      .sort_values("revenue", ascending=False)
)

full = df.merge(products, on="product_id", how="left")
```

When filtering, put each condition in brackets and use `&` and `|`, not `and` and `or`.

`merge` joins tables, like a SQL join. **Check the number of rows afterwards.** If a key is repeated in the second table, rows multiply and totals grow without warning. `validate="many_to_one"` raises an error if that happens.

To change values, use `.loc`:

```python
df.loc[df["qty"] < 0, "qty"] = 0
```

Look at your data after each step. `df.sample(5)` often shows surprises that `head()` hides.

? How do you combine two conditions in a pandas filter?
+ With & and brackets around each condition
- With the word and
- With a comma
! & works on each row; and does not.
? What should you check after a merge?
+ The number of rows
- The font
- The file name
! Repeated keys can multiply rows.
? What does groupby do?
+ Splits rows into groups to summarise each one
- Deletes repeated rows
- Sorts the columns
! Follow it with agg to calculate results.

# Data Visualization with Matplotlib & Seaborn
**Matplotlib** controls every detail. **Seaborn** is built on it and makes good statistical charts with less code. Use seaborn to draw and Matplotlib to finish.

```python
import matplotlib.pyplot as plt
import seaborn as sns

fig, ax = plt.subplots(figsize=(8, 4))
sns.lineplot(data=df, x="month", y="revenue", hue="region", ax=ax)
ax.set(title="Revenue in the north overtook the south in June",
       xlabel="", ylabel="Revenue (₦ million)")
ax.set_ylim(0)
fig.tight_layout()
fig.savefig("revenue.png", dpi=200)
```

Useful seaborn functions: `histplot` for the shape of one variable, `boxplot` for comparing groups, `scatterplot` for two numbers, `barplot` for averages, and `heatmap` for a grid of values.

Using `fig, ax` rather than `plt.plot` keeps you in control when you have several charts.

A chart for yourself can be rough. A chart for others needs a title that states the **finding**, labels with units, readable text, and as few colours as possible.

`barplot` shows the **mean** by default, with a line for uncertainty. For totals, group first or set `estimator="sum"`. Many wrong charts come from missing this.

? What does seaborn's barplot show by default?
+ The mean of each group
- The total
- The maximum
! Set estimator="sum" if you want totals.
? Which chart shows the shape of a single variable?
+ A histogram
- A pie chart
- A heatmap
! It counts how many values fall into each range.
? What makes the best title for a chart you share?
+ A sentence stating the finding
- "Chart 1"
- The file name
! Readers know at once what to look for.

# Descriptive Statistics
**Descriptive statistics** sum up data in a few numbers.

**Centre**: the **mean** is the total divided by the count. The **median** is the middle value when sorted. The **mode** is the most common.

Five people earn 80, 90, 100, 110 and 1,000 thousand naira. The mean is 276; the median is 100. One high earner pulls the mean far from anybody's experience. For incomes, house prices and waiting times, use the median.

**Spread**: the **range** is the highest minus the lowest. The **standard deviation** is roughly the typical distance from the mean. The **interquartile range (IQR)** is the width of the middle half and ignores extremes.

```python
df["income"].describe()        # count, mean, std, min, quartiles, max
df["income"].median()
df["income"].quantile(0.9)     # 90 percent earn less than this
```

Always report centre and spread together. Two clinics can both have an average wait of 30 minutes, one between 25 and 35, the other between 5 and 120.

And always draw it. **Anscombe's quartet** is a famous set of four datasets with nearly identical statistics and completely different shapes.

? Incomes are 80, 90, 100, 110 and 1,000. Which figure is most typical?
+ The median, 100
- The mean, 276
- The maximum, 1,000
! One extreme value pulls the mean upwards.
? What does standard deviation describe?
+ How spread out values are around the mean
- The middle value
- The number of rows
! A small value means the data is tightly grouped.
? What does Anscombe's quartet teach?
+ Draw the data, because statistics can hide its shape
- Always use four groups
- The mean is always right
! Different shapes can share the same summary.

# Probability Theory
**Probability** measures how likely something is, from 0 (impossible) to 1 (certain).

Basic rules:

* **Not**: P(not A) = 1 − P(A).
* **And**, for independent events: multiply. Two sixes in a row: 1/6 × 1/6 = 1/36.
* **Or**, when both cannot happen together: add. A 1 or a 2: 1/6 + 1/6 = 1/3.

Events are **independent** if one does not affect the other. A fair coin has no memory: after five heads, the next is still 50:50. Believing otherwise is the **gambler's fallacy**.

**Conditional probability**, P(A | B), is the chance of A once you know B. **Bayes' theorem** lets you update a belief with evidence, and the results surprise people.

A disease affects 1 in 1,000. A test finds every case and gives a false alarm for 5 percent of healthy people. You test positive. How likely is it that you are ill?

In 1,000 people, 1 is ill and tests positive. Of the 999 healthy, about 50 also do. So about 1 in 51, or **2 percent**.

The low starting rate, the **base rate**, matters enormously. Remember it with fraud alerts and medical screening alike.

? What is the chance of rolling two sixes in a row?
+ 1 in 36
- 1 in 12
- 1 in 6
! Multiply 1/6 by 1/6.
? A fair coin shows five heads. What is the chance of heads next?
+ One half
- Less than one half
- Almost zero
! Each toss is independent.
? Why can a positive test for a rare disease usually be wrong?
+ False alarms among many healthy people outnumber real cases
- Tests never work
- Rare diseases do not exist
! The low base rate drives the result.

# Distributions (Normal, Binomial, etc.)
A **distribution** shows which values are possible and how often each occurs.

* **Normal**: the bell curve, balanced around the mean. Heights and measurement errors come close. About **68 percent** lies within 1 standard deviation, **95** within 2 and **99.7** within 3.
* **Binomial**: how many successes in a fixed number of yes/no trials. Of 100 visitors, how many buy?
* **Poisson**: how many events in a period, such as calls per hour.
* **Uniform**: every value equally likely, like a fair die.
* **Long-tailed**: many small, a few enormous. Incomes, city sizes, video views.

```python
from scipy import stats
stats.binom.pmf(3, n=10, p=0.2)     # exactly 3 of 10 buy: about 0.20
stats.norm.cdf(180, loc=170, scale=8)   # share shorter than 180 cm: about 0.89
```

The **central limit theorem** explains why the normal curve is everywhere: the *average* of many independent values is roughly normal, even if the values themselves are not.

Do not assume your data is normal. Plot it. With long-tailed data, the mean and standard deviation can mislead badly; try the median, or take logarithms.

? In a normal distribution, how much lies within 2 standard deviations?
+ About 95 percent
- About 50 percent
- About 68 percent
! 68 percent is within one.
? Which distribution describes the number of buyers among 100 visitors?
+ Binomial
- Uniform
- Normal only
! Each visitor is a yes/no trial.
? What does the central limit theorem say?
+ Averages of many independent values are roughly normal
- All data is normal
- Large samples have no error
! This holds even when the original values are not normal.

# Hypothesis Testing
A **hypothesis test** asks: could this result easily be chance?

* **Null hypothesis**: nothing is going on. "The new page does not change sales."
* **Alternative**: something is.
* Choose a threshold, usually **0.05**, *before* you look.
* Calculate a **p-value**: if the null were true, how often would we see a difference at least this large?
* If it is below the threshold, reject the null.

```python
from scipy import stats
stats.ttest_ind(group_a, group_b, equal_var=False)   # compare two means
stats.chi2_contingency(table)                        # compare proportions
```

What a p-value of 0.03 does **not** mean: that there is a 97 percent chance you are right, or that the effect is big. With a million visitors, a useless difference of 0.01 percent can be "significant". Always give the **size** of the effect, with a confidence interval.

Two errors are possible: a **false positive** (seeing an effect that is not there) and a **false negative** (missing a real one). Larger samples reduce the second.

If you test 20 things, about one will pass 0.05 by luck. Testing many and reporting only the winner is **p-hacking**.

? What does a p-value measure?
+ How often chance alone would give a result this extreme
- The probability that you are right
- The size of the effect
! It assumes the null hypothesis is true.
? You run 20 tests where nothing is going on, at 0.05. What should you expect?
+ About one false positive
- None
- Twenty
! 5 percent of 20 is 1.
? A result is significant with a million visitors. What else must you check?
+ Whether the difference is large enough to matter
- Whether it is Monday
- Nothing
! Huge samples make tiny effects significant.

# Correlation & Covariance
**Covariance** shows whether two variables move together: positive if they rise together, negative if one falls as the other rises. Its size depends on the units, so it is hard to read.

**Correlation** fixes that by scaling to between −1 and 1. Near 1: a strong rising line. Near −1: a strong falling line. Near 0: no *straight-line* relationship.

```python
df["rain"].cov(df["yield"])
df["rain"].corr(df["yield"])                        # Pearson, straight lines
df["rain"].corr(df["yield"], method="spearman")     # ranks, any steady rise
```

Limits:

* A perfect U-shape can have a correlation of 0. **Draw the scatter plot.**
* One outlier can create or hide a correlation. Spearman is more resistant.
* **Correlation is not causation.** Ice cream sales and drowning rise together because hot weather drives both. That hidden cause is a **confounder**.

When A and B are related, there are four explanations: A causes B, B causes A, something else causes both, or it is chance. Do not pick one because it makes a good story. The best evidence for cause is a **randomised experiment**.

? What does a correlation of −0.9 mean?
+ As one rises, the other falls closely
- There is no relationship
- One causes the other
! The sign gives direction; the size gives strength.
? Ice cream sales and drownings rise together. Why?
+ Hot weather affects both
- Ice cream causes drowning
- Drowning causes ice cream sales
! Heat is a confounder.
? A correlation is 0. Can the variables still be related?
+ Yes, for example in a U-shape
- No, never
- Only if they are text
! Pearson's correlation sees only straight lines.

# Statistical Inference
**Inference** means learning about a large group, the **population**, from a smaller **sample**.

It works only if the sample is **representative**. An online survey about internet use asks only people who are online. A larger biased sample is still biased, only more confident.

A sample gives an estimate with uncertainty. A **confidence interval** shows it:

```python
import numpy as np
from scipy import stats

mean = np.mean(x)
low, high = stats.t.interval(0.95, len(x) - 1, loc=mean, scale=stats.sem(x))
```

"Average spend is ₦4,200, with a 95 percent interval from ₦3,900 to ₦4,500." The method is right about 95 times in 100.

The error shrinks with the **square root** of the sample size. To halve the error you need four times the data. Beyond some point, more data is not worth the cost.

The **bootstrap** is a handy general method: take thousands of samples *with replacement* from your data, calculate the figure each time, and look at the spread. It needs few assumptions.

Report ranges, not just single numbers. "About 4,200, give or take 300" is more honest than "4,217.36", and leads to better decisions.

? What makes a sample trustworthy?
+ It represents the population
- It is simply very large
- It was quick to collect
! A big biased sample is still wrong.
? How much more data do you need to halve the error?
+ Four times as much
- Twice as much
- Ten times as much
! Error shrinks with the square root of the size.
? What does the bootstrap do?
+ Resamples your own data many times to measure uncertainty
- Starts the computer
- Removes outliers
! The spread of the results shows how sure you can be.

# Handling Missing Data
First ask **why** it is missing. The answer decides what to do.

* **Completely at random**: a sensor failed now and then. Fairly harmless.
* **Related to other columns**: older people skipped the email field. You can use age to help.
* **Related to the missing value itself**: people with high incomes refuse to say. The dangerous case, because what you have is biased.

```python
df.isna().mean().sort_values(ascending=False)     # share missing per column
df["city"] = df["city"].replace(["", "N/A", "-"], pd.NA)
```

Missing values wear disguises: 0, −1, 999, "unknown", 1900-01-01. An average age of 214 is a clue.

Options:

* **Drop rows**, if few and random.
* **Drop the column**, if most is missing and it is not vital.
* **Fill in** (impute): the median for numbers, the commonest value for categories, the last known value for time series.
* **Mark it**: add `income_missing` as its own column. The fact that it is missing may be informative.

Filling everything with the mean makes the data look less varied than it is. When building a model, work out the fill value from the **training** data only.

Write down what you did and how many rows it changed.

? What should you ask first about missing data?
+ Why it is missing
- How to fill it quickly
- Which colour to mark it
! The reason decides which method is safe.
? The average age in a table is 214. What is likely?
+ A code such as 999 was used for missing ages
- People are living longer
- The mean is the wrong function
! Look for hidden missing values.
? Why add a column that marks missing values?
+ The absence itself may carry information
- It makes the file larger
- It is required by pandas
! For example, people who skip a question may differ from others.

# Data Transformation
**Transformation** puts data into the shape and type the analysis needs.

**Types**: numbers that arrived as text cannot be added.

```python
df["price"] = pd.to_numeric(df["price"].str.replace(r"[₦,]", "", regex=True), errors="coerce")
df["date"] = pd.to_datetime(df["date"], dayfirst=True)
df["city"] = df["city"].str.strip().str.title()
```

`errors="coerce"` turns what cannot be read into missing values. Count them afterwards; do not lose them quietly.

**Shape**: **wide** tables have one column per month; **long** tables have one row per month. Most tools want long data, where each row is one observation. This is called **tidy** data.

```python
long = wide.melt(id_vars="shop", var_name="month", value_name="sales")
wide = long.pivot(index="shop", columns="month", values="sales")
```

**Scale**: a logarithm squeezes long-tailed values such as income, so patterns can be seen. Use `np.log1p` if there are zeros.

Dates deserve suspicion. Is 03/04 March or April? Which time zone? Always state the format instead of letting the tool guess.

Put your steps into functions and test them on a few rows where you know the answer.

? What is tidy data?
+ Each row is one observation and each column one variable
- Data with no numbers
- A table sorted by name
! Most tools expect this shape.
? What does melt do?
+ Turns a wide table into a long one
- Deletes rows
- Joins two tables
! pivot does the reverse.
? You use errors="coerce". What must you do next?
+ Count how many values became missing
- Nothing
- Delete the column
! Otherwise bad data disappears without notice.

# Dealing with Outliers
An **outlier** is a value far from the rest. It may be an **error** (an age of 250), a **rare but real** case (a wedding order for 500 people), or the **very thing you are looking for** (fraud).

To find them, draw a box plot or histogram, or use a rule:

```python
q1, q3 = df["amount"].quantile([0.25, 0.75])
iqr = q3 - q1
mask = df["amount"].between(q1 - 1.5 * iqr, q3 + 1.5 * iqr)
df[~mask]          # look at these
```

A rule only says "look here". It does not say "delete". With long-tailed data such as income, the IQR rule marks many perfectly normal values.

What to do:

* Clearly an error: correct it from the source, or mark it as missing.
* Real but distorting: use the median, take a logarithm, or limit extremes to, say, the 99th percentile.
* Real and important: keep it, perhaps study it separately.

Never remove a point because it spoils your result. Run the analysis **with and without** it. If the conclusion changes, tell your readers.

The ozone hole over Antarctica is a well-known warning: software had flagged the extreme low readings as suspect.

? A shop's largest order is for a wedding. What should you do?
+ Keep it, as it is real, and reduce its effect if needed
- Delete it
- Change it to the average
! Real values should not be removed for being unusual.
? What does the 1.5 x IQR rule tell you?
+ Which values deserve a closer look
- Which values are wrong
- Which values to delete
! You decide after investigating.
? Removing one point changes your conclusion. What should you do?
+ Report both results
- Hide it
- Choose the one you prefer
! Readers need to know the result is fragile.

# Feature Engineering
A **feature** is an input to a model. **Feature engineering** creates inputs that make the pattern easier to see. With tables, it often helps more than a cleverer algorithm.

```python
df["weekday"] = df["date"].dt.dayofweek
df["is_weekend"] = df["weekday"] >= 5
df["price_per_kg"] = df["price"] / df["weight_kg"]
df["days_since_last"] = (
    df.sort_values("date").groupby("customer")["date"].diff().dt.days
)
```

Good ideas come from knowing the field. Ask an experienced shop owner what they look at. "Is it just after payday?" may be your best feature.

Common types: parts of dates, ratios, differences, counts and averages per group, time since an event, and length of text.

The serious danger is **leakage**: using information you would not have at the moment of prediction. If you predict who will cancel, then `cancellation_reason` or "calls in the last month" measured *after* they left gives a wonderful score and a useless model. For each feature, ask: would I know this at that moment?

Add a few at a time and check whether each helps on unseen data. Every feature must also be calculated, correctly, when the model is in use.

? What is leakage?
+ Using information not available at prediction time
- Losing a file
- A slow computer
! It gives great test scores and poor real results.
? Which feature might best help predict shop sales?
+ Whether the day is just after payday
- The row number
- The file's name
! Knowledge of the field suggests useful features.
? A model scores almost perfectly at the first attempt. What should you suspect?
+ Leakage
- Genius
- A power cut
! Check whether a feature reveals the answer.

# Data Normalization & Scaling
Some algorithms compare sizes. If income runs to millions and age to 90, income drowns out age. **Scaling** puts them on similar ranges.

* **Standardisation**: subtract the mean and divide by the standard deviation. The result has mean 0 and deviation 1. A good default.
* **Min-max normalisation**: squeeze to between 0 and 1. Sensitive to outliers.
* **Robust scaling**: uses the median and IQR. Good with outliers.

```python
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression

model = make_pipeline(StandardScaler(), LogisticRegression())
model.fit(X_train, y_train)
model.score(X_test, y_test)
```

Which need it? Methods based on distance (**k-nearest neighbours**, **k-means**, **SVM**), on gradients (neural networks), and regularised linear models. **Trees** and forests do not, since they only ask "is it above this value?"

Work out the mean and deviation from the **training** data only, then apply the same numbers to the test data. Using all the data lets the test set influence training. A **pipeline** does this correctly for you, including inside cross-validation.

? Which algorithm does not need scaled data?
+ A random forest
- k-nearest neighbours
- A neural network
! Trees split on thresholds, so scale does not matter.
? On which data should the scaler be fitted?
+ The training data only
- All the data
- The test data
! Otherwise information leaks from the test set.
? What does standardisation produce?
+ Mean 0 and standard deviation 1
- Values from 1 to 10
- Only whole numbers
! Min-max scaling gives a 0 to 1 range.

# Data Encoding (Categorical Variables)
Models need numbers. **Categorical** data, such as city or size, must be converted.

* **One-hot**: one yes/no column per category. Best for unordered categories with few values.
* **Ordinal**: 0, 1, 2 in a real order, such as small, medium, large.
* **Target encoding**: replace each category with the average outcome for it. Useful for many categories, but it leaks easily, so use a tool that handles cross-validation.

```python
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder, OrdinalEncoder

prep = ColumnTransformer([
    ("city", OneHotEncoder(handle_unknown="ignore"), ["city"]),
    ("size", OrdinalEncoder(categories=[["small", "medium", "large"]]), ["size"]),
], remainder="passthrough")
```

Do not number unordered categories. Lagos = 1, Kano = 2, Enugu = 3 tells a linear model that Enugu is three times Lagos and that Kano lies between them.

With thousands of values, such as product codes, one-hot makes thousands of columns. Group the rare ones into "Other", or use target encoding. Libraries such as **CatBoost** and **LightGBM** handle categories directly.

`handle_unknown="ignore"` matters in real use: one day a new city will appear, and the model must not crash.

? How should you encode an unordered column with five cities?
+ One-hot encoding
- Numbers from 1 to 5
- Delete it
! Numbers would suggest an order that does not exist.
? Which column suits ordinal encoding?
+ Size: small, medium, large
- City
- Eye colour
! It has a natural order.
? What does handle_unknown="ignore" protect against?
+ New categories that were not in training
- Missing rows
- Slow training
! Otherwise the model would fail on unseen values.

# Data Visualization Techniques
Choose a chart by the question.

* **Comparing amounts**: bar chart, sorted by size.
* **Change over time**: line chart.
* **Distribution**: histogram, box plot, or violin plot.
* **Two numbers**: scatter plot.
* **Parts of a whole**: stacked bar, or a pie with very few slices.
* **Two categories**: heatmap.
* **Places**: a map, only if location matters.

We judge **position** and **length** accurately, and **area**, **angle** and **colour** poorly. So bars usually beat pies and bubbles.

Make it clear:

* Start bars at zero.
* Use grey for most things and one colour for what matters.
* Label lines directly rather than with a legend.
* Remove borders, shadows and 3D.
* Use palettes safe for colour blindness, such as `viridis`.

With many points, a scatter plot turns into a blob. Make points see-through (`alpha=0.2`), take a sample, or use a hexbin plot.

**Small multiples**, the same small chart for each group, often beat one chart with eight tangled lines: `sns.relplot(..., col="region", col_wrap=3)`.

? Which do people judge most accurately?
+ Position and length
- Area
- Colour strength
! That is why bar charts are easier than pies.
? Eight lines on one chart are tangled. What is a good fix?
+ Small multiples, one chart per group
- Brighter colours for all
- A 3D chart
! Each pattern becomes visible on its own.
? A scatter plot of 100,000 points is a solid blob. What helps?
+ See-through points or a hexbin plot
- Larger points
- A pie chart
! These show where the points are dense.

# Univariate & Multivariate Analysis
Explore from simple to complex.

**Univariate**, one variable: what are its typical value, spread and shape? Is anything impossible?

```python
df["amount"].describe()
sns.histplot(df["amount"], bins=40)
df["city"].value_counts(normalize=True)
```

**Bivariate**, two variables:

* number and number: scatter plot
* category and number: box plot
* category and category: table of percentages, `pd.crosstab(a, b, normalize="index")`

**Multivariate**, three or more: add colour, use small multiples, or a pair plot.

Why go further than two? Because of **Simpson's paradox**: a pattern in every group can reverse when the groups are combined. Hospital A may do better than B with mild cases *and* with serious ones, yet look worse overall, because it receives far more serious cases.

So whenever you see an overall difference, split it by the obvious third variable: region, age, month.

Keep notes as you go: what you looked at, what you found, what you want to check. Exploring produces **ideas**, not proof. If you search long enough you will find patterns that are pure chance, so confirm important ones on new data.

? Which chart compares a number across categories?
+ A box plot
- A scatter plot
- A map
! It shows the centre and spread of each group.
? What is Simpson's paradox?
+ A pattern reverses when groups are combined
- Two charts look the same
- A mean equals a median
! Always check important subgroups.
? Exploring turns up an interesting pattern. What is it?
+ An idea to test on new data
- A proven fact
- A mistake
! Searching widely will find chance patterns.

# Correlation Analysis
A **correlation matrix** shows the relationship between every pair of numeric columns.

```python
corr = df.corr(numeric_only=True)
sns.heatmap(corr, annot=True, fmt=".2f", cmap="coolwarm", vmin=-1, vmax=1)
```

Fix the scale at −1 to 1 so the colours mean the same each time.

What to look for:

* **Features related to the target**: possibly useful for prediction.
* **Features related to each other**, above about 0.9: they say nearly the same thing. In linear models this **multicollinearity** makes the weights unstable and hard to interpret. Keep one, or combine them.
* **Surprises**: a correlation you did not expect, or a missing one you did, often means a data problem.

Values close to exactly 1 deserve suspicion. One column may have been calculated from the other, or it may leak the answer.

Its limits: it covers numbers and straight lines only, outliers can mislead, and it is not about cause. For categories, compare groups. For curved relationships, use Spearman or **mutual information**.

After the heatmap, draw a scatter plot of the interesting pairs. The number starts the conversation; the plot finishes it.

? Two features have a correlation of 0.97. What does this suggest?
+ They carry almost the same information
- One is useless in every model
- They are unrelated
! Keeping both can make linear models unstable.
? Why set vmin=-1 and vmax=1 on the heatmap?
+ So colours always have the same meaning
- To hide negative values
- To make it load faster
! Otherwise the scale changes with the data.
? A feature correlates 1.00 with the target. What should you suspect?
+ It leaks the answer
- It is the best feature ever
- It is random
! It may have been calculated from the target.

# Using Pandas Profiling
**Pandas Profiling** creates a full report on a table from a line or two of code. It is now called **ydata-profiling**; older tutorials use the former name.

```python
# pip install ydata-profiling
from ydata_profiling import ProfileReport

report = ProfileReport(df, title="Sales data", minimal=True)
report.to_file("report.html")
```

The report shows, for each column, the type, missing values, unique values, statistics and a histogram, plus correlations, duplicate rows and **alerts** such as "high correlation", "many zeros" or "constant".

`minimal=True` skips the slow parts. For large data, profile a sample: `df.sample(50_000)`.

It is a great **first look** and a poor last one. It does not know that a price should never be negative, that a row means one visit rather than one customer, or that the figures from June came from a broken till. You do.

A good routine: run the report, read the alerts, write a list of questions, and investigate them with your own code.

Be careful with privacy. The report includes **sample rows and common values**. Do not email one made from customer data; use `sensitive=True` to leave out the individual values.

? What is the current name of Pandas Profiling?
+ ydata-profiling
- NumPy
- Matplotlib
! Older tutorials use the former name.
? What is the report best used for?
+ A first look that raises questions
- The final conclusion
- Training a model
! It lacks knowledge of what the data means.
? Why be careful when sharing a report?
+ It can contain real rows and values
- It is too colourful
- It cannot be opened
! Personal data may be exposed.

# Interactive Visualizations
Interactive charts let people hover for details, zoom, and filter. Use them when readers have **different questions**. For one message, a still chart is clearer.

**Plotly** is the simplest start:

```python
import plotly.express as px

fig = px.scatter(df, x="income", y="spend", color="region",
                 hover_name="customer", log_x=True)
fig.write_html("spend.html")
```

The HTML file opens in any browser.

**Streamlit** turns a Python script into a small web app:

```python
import streamlit as st

region = st.selectbox("Region", sorted(df["region"].unique()))
st.plotly_chart(px.line(df[df["region"] == region], x="month", y="revenue"))
```

Run it with `streamlit run app.py`. For business users, Power BI or Tableau may suit better, as people can build their own views.

Design advice: show something useful before any click, since most people never touch the controls. Put the main numbers at the top left. Offer few filters, with sensible defaults. Say when the data was last updated.

Do not hide key facts in a hover. Phones have no hover, and nobody can hover over a printed page.

? When is an interactive chart a good choice?
+ When readers have different questions
- When you have one clear message
- When it will be printed
! A single message is clearer as a still chart.
? What does Streamlit do?
+ Turns a Python script into a web app
- Cleans data automatically
- Stores passwords
! It is popular for quick data tools.
? Why not put key facts only in a hover?
+ Many people will never see them
- Hovers are illegal
- It makes the file large
! Phones and printed pages have no hover.

# What is Machine Learning?
**Machine learning (ML)** finds patterns in examples and uses them on new cases, instead of following rules written by hand.

To sort spam by rules, you would write "if it says *winner*...", and spammers would change their words. With ML you supply thousands of emails marked spam or not, and the algorithm works out what separates them.

Words to know:

* **Features** (X): the inputs, such as word counts.
* **Label** or **target** (y): the answer to predict.
* **Training**: finding the pattern from examples.
* **Model**: the result, which makes predictions.
* **Generalising**: working well on data it has not seen. This is the whole point.

```python
model.fit(X_train, y_train)
predictions = model.predict(X_new)
```

Use ML when the rules are too many or unknown, you have enough good examples, the pattern is fairly stable, and mistakes are acceptable. Do **not** use it when a simple rule works. "Free delivery above ₦20,000" needs an `if`, not a model.

A model learns what is in the data, including mistakes and prejudice. It does not understand; it matches patterns.

? How does machine learning differ from writing rules?
+ It learns patterns from examples
- It never needs data
- It is always more accurate
! You provide examples rather than instructions.
? What does generalising mean?
+ Working well on data the model has not seen
- Memorising the training data
- Using very general words
! A model that only memorises is useless.
? Which task does not need machine learning?
+ Free delivery for orders above ₦20,000
- Recognising handwriting
- Spotting spam
! A single known rule is enough.

# Supervised vs. Unsupervised Learning
**Supervised learning** uses examples with known answers.

* **Classification** predicts a category: spam or not, which crop disease.
* **Regression** predicts a number: price, temperature.

**Unsupervised learning** has no answers. It looks for structure.

* **Clustering** groups similar items, such as customers with similar habits. **k-means** is the usual start.
* **Dimensionality reduction** squeezes many columns into few, as **PCA** does.
* **Anomaly detection** finds the unusual.

```python
from sklearn.cluster import KMeans
groups = KMeans(n_clusters=4, random_state=0, n_init="auto").fit_predict(X_scaled)
```

There are other kinds: **reinforcement learning** learns by trial and reward, as in games and robots. **Self-supervised learning** makes its own labels, such as predicting the next word, and is how large language models are trained.

Unsupervised results have no right answer to check against. k-means always gives you the number of groups you asked for, even if none exist. Judge them by usefulness: can you describe each group in plain words, and would you treat them differently?

Labels are often the expensive part of supervised learning, so ask early where they will come from and how reliable they are.

? Predicting a house price is which kind of task?
+ Regression
- Classification
- Clustering
! The answer is a number.
? Grouping customers without known categories is what?
+ Clustering
- Regression
- Reinforcement learning
! There are no labels to learn from.
? What is a risk with k-means?
+ It returns the groups you ask for even if none really exist
- It needs labels
- It only works with text
! Check that the groups are meaningful and useful.

# Train/Test Split & Cross-Validation
A student who has seen the exam paper proves nothing by scoring 100. In the same way, a model must be judged on data it has not seen.

```python
from sklearn.model_selection import train_test_split, cross_val_score

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, stratify=y, random_state=42
)
scores = cross_val_score(model, X_train, y_train, cv=5)
print(scores.mean(), scores.std())
```

`stratify=y` keeps the same share of each class in both parts, which matters when one is rare. `random_state` makes the split repeatable.

**Cross-validation** splits the training data into, say, 5 parts, trains on 4 and tests on the fifth, five times over. You get an average and a sense of how much it varies. Use it to compare models and settings.

Keep the **test set** locked away and use it **once**, at the end. If you keep adjusting until the test score improves, you have trained on it indirectly.

Random splitting is wrong when rows are related:

* **Time**: train on the past and test on the future (`TimeSeriesSplit`).
* **Groups**: keep all rows of one patient on the same side (`GroupKFold`).

? How often should you use the test set?
+ Once, at the end
- After every change
- Never
! Repeated use turns it into training data.
? What does cross-validation give you?
+ An average score and how much it varies
- More rows of data
- A finished app
! Each part is used once for testing.
? You are predicting next month's sales. How should you split?
+ Train on earlier dates and test on later ones
- At random
- By product name
! Random splitting lets the model see the future.

# Regression & Classification Algorithms
Begin simple and move up only if it helps.

* **Linear regression** (numbers) and **logistic regression** (classes, despite its name): quick, easy to explain, excellent baselines.
* **Decision tree**: a set of yes/no questions. Easy to read, but overfits.
* **Random forest**: the vote of many varied trees. Strong with little adjustment.
* **Gradient boosting** (XGBoost, LightGBM, `HistGradientBoosting`): trees built one after another, each correcting the last. Often the best for tables.
* **k-nearest neighbours**: looks at the most similar examples.
* **Neural networks**: for images, sound and text.

```python
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import HistGradientBoostingClassifier
from sklearn.model_selection import cross_val_score

for m in [LogisticRegression(max_iter=1000), HistGradientBoostingClassifier()]:
    print(type(m).__name__, cross_val_score(m, X_train, y_train, scoring="f1").mean())
```

Accuracy is not everything. Consider speed, how easily you can explain it, and how it will be kept up to date. If logistic regression gets 0.84 and boosting 0.85, the simpler one may be the better choice, above all where people are owed a reason, as with loans.

? What is logistic regression used for?
+ Predicting classes
- Predicting prices only
- Drawing charts
! The name is misleading; it is a classifier.
? What is a random forest?
+ Many decision trees whose answers are combined
- A single deep tree
- A type of database
! Combining varied trees reduces overfitting.
? A simple model scores 0.84 and a complex one 0.85. What is reasonable?
+ Consider the simple one, which is easier to explain and run
- Always choose the higher score
- Reject both
! A tiny gain may not be worth the added cost.

# Model Evaluation Metrics
**Accuracy** is the share of right answers. It misleads when one class is rare. If 1 percent of payments are fraud, a model that always says "fine" is 99 percent accurate and useless.

A **confusion matrix** counts four outcomes: true positives (TP), false positives (FP), false negatives (FN) and true negatives (TN).

* **Precision** = TP / (TP + FP): when it raises an alarm, how often is it right?
* **Recall** = TP / (TP + FN): of all real cases, how many did it find?
* **F1**: a balance of the two.

Example: 100 real frauds. The model flags 120, of which 80 are fraud. Precision = 80/120 = 67 percent. Recall = 80/100 = 80 percent.

They pull against each other, and you move between them with the **threshold**. For a serious disease, favour recall: do not miss anyone. For blocking emails, favour precision: do not lose real ones.

For numbers: **MAE** is the average size of the error, in the original units and easy to explain. **RMSE** punishes large errors more. **R²** is the share of variation explained.

Pick the metric from the cost of each mistake, before training.

? A disease affects 1 in 100 people. A model always says "healthy". What is its accuracy?
+ 99 percent
- 1 percent
- 50 percent
! It never finds a sick person, so accuracy misleads.
? A model raises 50 alarms and 40 are right. What is its precision?
+ 80 percent
- 40 percent
- 50 percent
! 40 divided by 50.
? Which matters most when missing a case is very costly?
+ Recall
- Precision
- Speed
! Recall measures how many real cases are found.

# Overfitting & Underfitting
**Overfitting**: the model learns the training data too closely, including its noise. It is like memorising past papers without understanding the subject. The sign is a training score much higher than the validation score.

**Underfitting**: it is too simple to capture the pattern. Both scores are poor.

```python
model.fit(X_train, y_train)
print(model.score(X_train, y_train), model.score(X_val, y_val))
# 0.99 and 0.71 → overfitting
# 0.62 and 0.61 → underfitting
```

To reduce **overfitting**:

* get more or better data
* use a simpler model or fewer features
* limit it: a maximum tree depth, or **regularisation**, which penalises large weights
* for neural networks, **dropout** and **early stopping**

To reduce **underfitting**: add useful features, use a more flexible model, or loosen the limits.

This is the **bias-variance trade-off**. Simple models are wrong in a steady way (bias); complex ones change a great deal with each new sample (variance). You look for the point between them, using cross-validation.

A **learning curve**, which plots the score against the amount of data, tells you if collecting more is worthwhile. If the two lines have already met, more data will not help.

? Training score 0.99, validation score 0.71. What is this?
+ Overfitting
- Underfitting
- A good balance
! The model has memorised the training data.
? Both scores are low. What might help?
+ Better features or a more flexible model
- A smaller tree
- Less data
! The model is too simple for the pattern.
? What does regularisation do?
+ Penalises complexity to reduce overfitting
- Adds more rows
- Sorts the features
! It keeps weights small and the model simpler.

# Introduction to Neural Networks
A **neural network** is built from simple units arranged in **layers**. Each unit multiplies its inputs by **weights**, adds a **bias** and passes the result through an **activation function**:

```
output = activation(w1*x1 + w2*x2 + ... + b)
```

There is an **input** layer, one or more **hidden** layers and an **output** layer. "Deep" learning means many hidden layers.

Each layer builds on the one before. With images, early layers respond to edges, middle ones to shapes, and later ones to objects. The network finds these features by itself, which is its great strength with images, sound and text.

**Training** adjusts the weights to reduce a **loss**, a measure of how wrong the answers are.

The name comes from the brain, but the likeness is loose. It is arithmetic, not thought.

When to use one: plenty of data, and inputs such as pictures, speech or language. For ordinary tables with a few thousand rows, gradient boosting is usually as good, faster and easier to explain.

You rarely start from nothing. **Transfer learning** takes a network trained on millions of examples and adjusts it to your task with a few hundred of your own.

? What does each unit do?
+ Weights its inputs, adds a bias and applies an activation
- Stores one row of data
- Draws a picture
! Many simple units together can represent complex patterns.
? What is transfer learning?
+ Adapting a network already trained on another task
- Moving files between computers
- Training two people
! It needs far less data and time.
? You have a table of 3,000 customers. What is a sensible first choice?
+ Gradient boosting or logistic regression
- A very deep network
- A convolutional network
! Neural networks shine on images, sound and text.

# Activation Functions
Without an **activation function**, layers would collapse into one: stacking straight-line steps only gives another straight line. Activations add the bends that let networks learn complex patterns.

* **ReLU**: `max(0, x)`. Simple and quick, and the usual choice for hidden layers.
* **Leaky ReLU** and **GELU**: gentler versions. GELU is common in language models.
* **Sigmoid**: squeezes to between 0 and 1. For the output of a yes/no question.
* **Softmax**: turns several outputs into probabilities that add up to 1. For choosing one of several classes.
* **Tanh**: between −1 and 1, used inside some recurrent networks.

```python
import numpy as np

relu = lambda x: np.maximum(0, x)
sigmoid = lambda x: 1 / (1 + np.exp(-x))

def softmax(x):
    e = np.exp(x - x.max())
    return e / e.sum()

softmax(np.array([2.0, 1.0, 0.1]))    # about [0.66, 0.24, 0.10]
```

Why not sigmoid everywhere? For large inputs its curve is flat, so the learning signal shrinks to almost nothing as it passes back through many layers. This is the **vanishing gradient** problem, and ReLU greatly reduces it.

For the **output**, match the task: sigmoid for yes/no, softmax for one of many, and nothing for a plain number.

? Why do networks need activation functions?
+ Without them, many layers act like a single straight-line one
- To add colours
- To load data
! They add the non-linear bends.
? Which output activation suits choosing one of ten digits?
+ Softmax
- ReLU
- None
! It gives probabilities that add up to 1.
? What is ReLU of −3?
+ 0
- 3
- −3
! ReLU returns 0 for negative inputs.

# Forward & Backpropagation
Training repeats four steps.

* **Forward pass**: data goes through the network to give a prediction.
* **Loss**: compare with the right answer. **Mean squared error** for numbers, **cross-entropy** for classes.
* **Backward pass** (**backpropagation**): using the chain rule, work out how much each weight contributed to the error. The result is a **gradient** for every weight.
* **Update**: move each weight a little in the direction that lowers the loss. This is **gradient descent**.

```python
for xb, yb in loader:
    loss = loss_fn(model(xb), yb)   # forward and loss
    optimizer.zero_grad()
    loss.backward()                 # backpropagation
    optimizer.step()                # update
```

Imagine walking down a hill in fog: feel which way slopes down, take a step, repeat.

The size of the step is the **learning rate**, the most important setting. Too large, and the loss jumps about or explodes. Too small, and training takes for ever. Start with 0.001 and the **Adam** optimiser.

Data is used in small **batches**. One full pass is an **epoch**.

If training goes wrong, first try to overfit ten examples. If the network cannot even memorise those, there is a bug.

? What does backpropagation calculate?
+ How much each weight contributed to the error
- The number of layers
- The final accuracy
! These gradients guide the update.
? The loss jumps up and down wildly. What should you try?
+ A smaller learning rate
- A larger learning rate
- Fewer examples
! The steps are too large.
? What is an epoch?
+ One full pass through the training data
- One weight update
- One layer
! Each epoch contains many batches.

# Convolutional Neural Networks (CNNs)
A **CNN** is designed for images. A 224 x 224 colour picture has about 150,000 values, so connecting each to every unit would need an enormous number of weights and would ignore the fact that nearby pixels belong together.

A CNN instead slides small **filters**, often 3 x 3, over the picture. Each filter looks for one pattern, such as a vertical edge, **everywhere** using the same weights. The result is a **feature map**.

* **Convolution** layers find patterns.
* **Pooling** shrinks the maps, keeping the strongest signals.
* Deeper layers combine edges into textures, parts and objects.
* A final layer makes the decision.

```python
from torch import nn

model = nn.Sequential(
    nn.Conv2d(3, 32, kernel_size=3, padding=1), nn.ReLU(), nn.MaxPool2d(2),
    nn.Conv2d(32, 64, kernel_size=3, padding=1), nn.ReLU(), nn.MaxPool2d(2),
    nn.Flatten(), nn.Linear(64 * 56 * 56, 10),
)   # for 224 x 224 images
```

In practice, start from a trained network such as **ResNet** or **EfficientNet** and adjust it. A few hundred photos of cassava leaves can be enough.

**Augmentation**, such as random flips, crops and changes of brightness, gives more variety from the same photos. Check what the model learned: some have recognised the *background*, not the object.

? What does a filter in a CNN do?
+ Looks for one pattern across the whole image
- Removes bad photos
- Changes the file type
! The same weights are used at every position.
? What is data augmentation?
+ Creating variety by flipping, cropping or adjusting images
- Buying more servers
- Adding text labels
! It helps the model generalise.
? A model tells wolves from dogs by the snow behind them. What went wrong?
+ It learned the background instead of the animal
- The images were too large
- It had too few layers
! The training photos had a hidden pattern.

# Recurrent Neural Networks (RNNs)
Some data comes in **order**: words, sound, daily sales. An **RNN** reads one step at a time and keeps a **hidden state**, a memory of what came before.

```
new memory = f(current input, old memory)
```

Plain RNNs forget. After many steps the learning signal fades, so the start of a long sentence is lost. The **LSTM** and the simpler **GRU** add **gates** that learn what to keep, what to add and what to forget.

```python
from torch import nn

class Forecaster(nn.Module):
    def __init__(self):
        super().__init__()
        self.lstm = nn.LSTM(input_size=1, hidden_size=32, batch_first=True)
        self.out = nn.Linear(32, 1)

    def forward(self, x):            # x: batch, days, 1
        states, _ = self.lstm(x)
        return self.out(states[:, -1])   # use the last day
```

For language, **transformers** have mostly replaced RNNs. With **attention**, each word can look directly at every other, and all are processed at once, which is faster to train. ChatGPT, Claude and Gemini are built on transformers.

RNNs are still useful for small devices, live streams and some time series. For forecasting, first compare with a simple baseline, such as "the same as this day last week". It is surprisingly hard to beat.

? What kind of data are RNNs designed for?
+ Data in a sequence
- Single photos
- Unordered lists
! They carry memory from step to step.
? What do LSTM gates decide?
+ What to remember and what to forget
- Which user signs in
- The size of the image
! This helps with longer sequences.
? What has mostly replaced RNNs for language?
+ Transformers
- Decision trees
- Spreadsheets
! Attention links any two words directly.

# Using TensorFlow/Keras or PyTorch
Two frameworks lead. **PyTorch** feels like ordinary Python and dominates research. **Keras** is a simple, high-level way to build networks; it comes with **TensorFlow** and, since version 3, also runs on PyTorch and JAX.

A digit classifier in Keras:

```python
import keras
from keras import layers

(x_train, y_train), (x_test, y_test) = keras.datasets.mnist.load_data()
x_train, x_test = x_train / 255.0, x_test / 255.0

model = keras.Sequential([
    keras.Input(shape=(28, 28)),
    layers.Flatten(),
    layers.Dense(128, activation="relu"),
    layers.Dropout(0.2),
    layers.Dense(10, activation="softmax"),
])
model.compile(optimizer="adam", loss="sparse_categorical_crossentropy", metrics=["accuracy"])
model.fit(x_train, y_train, epochs=5, validation_split=0.1)
model.evaluate(x_test, y_test)
```

This reaches about 97 to 98 percent in a minute or so.

Which should you learn? Keras for quick results; PyTorch for research, custom models and most new published code. The ideas are the same, so moving between them is easy.

A **GPU** speeds training greatly. Google Colab offers one free, with limits. For language tasks, look at **Hugging Face**, which offers thousands of ready models. Read each one's licence and notes on limits before use.

? What is PyTorch especially popular for?
+ Research and custom models
- Writing letters
- Making dashboards
! Most new research code uses it.
? Why divide the pixel values by 255?
+ To scale them to between 0 and 1
- To make the pictures smaller
- To remove colour
! Networks train better with small, similar ranges.
? How can you use a GPU without buying one?
+ Google Colab
- A larger monitor
- A USB drive
! It offers limited free access.

# Bias & Fairness in AI
AI **bias** means results that are unfairly worse for some people. Usually nobody intended it.

Where it comes from:

* **History**: past hiring favoured men, so a model learns to favour men.
* **Missing groups**: few dark-skinned faces in the training data, so more errors for them. The 2018 *Gender Shades* study found exactly this in commercial systems.
* **Poor stand-ins**: using health *spending* to mean health *need* disadvantages those who could not afford care.
* **Labels**: people who labelled the data had their own opinions.

Deleting the sensitive column is not enough. Postcode, school or name can stand in for it. These are **proxies**.

What to do:

* **Measure by group**. An overall 92 percent can hide 97 for one and 74 for another.
* Collect better data for those who are missing.
* Choose a definition of fairness openly. Equal approval rates and equal error rates usually cannot both hold, so it is a decision about values, not only maths.
* Include affected people in the design.
* Offer a human review and a way to appeal.

Sometimes the right answer is not to build it.

? Why is deleting the gender column not enough?
+ Other columns can act as a stand-in for it
- The file becomes too small
- Models need gender
! These proxies carry the same information.
? How do you discover unfair performance?
+ Compare results for each group
- Look at the overall accuracy
- Ask the model
! An average can hide large differences.
? A model uses past spending to stand for health need. What is the problem?
+ People who could not afford care look healthier than they are
- Spending is hard to add up
- It uses too much memory
! The stand-in is itself unequal.

# Explainability & Transparency
If a model refuses someone a loan, "the computer said so" is not acceptable. **Explainability** means being able to say why. **Transparency** means being open about what the system is, what it was trained on and where it fails.

Some models explain themselves: linear models and small trees. For complex ones there are tools:

* **Permutation importance**: shuffle one feature and see how much the score falls.
* **SHAP**: how much each feature pushed one prediction up or down.
* **Counterfactuals**: "with ₦50,000 less debt, you would have been approved". Often the most useful for the person concerned.

```python
from sklearn.inspection import permutation_importance

r = permutation_importance(model, X_test, y_test, n_repeats=10, random_state=0)
for i in r.importances_mean.argsort()[::-1][:5]:
    print(X_test.columns[i], round(r.importances_mean[i], 3))
```

These describe the **model**, not the world. A high importance does not mean cause. And related features share their importance, which can hide both.

For high-stakes decisions, ask first whether a simple model is good enough; the loss in accuracy is often tiny.

Write a **model card**: purpose, data, results by group, limits, and what it must not be used for.

? What is a counterfactual explanation?
+ What would need to change to get a different result
- A false statement
- A list of all the weights
! It gives the person something they can act on.
? A feature has high importance. Does it cause the outcome?
+ Not necessarily
- Yes, always
- Only in trees
! It shows what the model uses, not what causes what.
? What does a model card contain?
+ Purpose, data, results and limits
- Payment details
- The full training data
! It helps others use the model properly.

# Privacy & Data Protection
Data about people comes with duties.

Principles found in most privacy laws, including the EU's **GDPR** and Nigeria's **NDPA 2023**:

* **Purpose**: say why you collect it, and use it only for that.
* **Minimum**: take only what you need.
* **Lawful basis**: such as consent or a contract.
* **Time limit**: delete it when you no longer need it.
* **Security**: protect it.
* **Rights**: people can see, correct and often delete their data.

Removing names is not anonymity. Date of birth, sex and postcode together identify a large share of people. Replacing names with codes is **pseudonymisation**, and the data still counts as personal.

Helpful methods:

* **Aggregation**: publish totals, and hide small groups.
* **Differential privacy**: add careful noise, so that no single person can be picked out.
* **Federated learning**: train on people's devices and share only the updates.

Models can leak as well. Language models sometimes repeat parts of their training data. Do not paste customer data into public AI tools without permission.

Ask one simple question: would these people be surprised or upset to learn what we are doing? If so, stop and think again. For legal decisions, ask a qualified adviser.

? You replace names with codes. Is the data anonymous?
+ No, people may still be identified
- Yes, always
- Yes, if the codes are long
! Other details together can identify someone.
? What does data minimisation mean?
+ Collecting only what you need
- Compressing files
- Using small fonts
! Data you never hold cannot leak.
? How does federated learning protect privacy?
+ Raw data stays on people's devices
- It deletes the model
- It publishes all data
! Only model updates are shared.

# Societal Impact of AI
AI changes how people work, learn and decide. Think about it both ways.

**Benefits**: earlier diagnosis where doctors are few, translation, tools for disabled people, better crop advice, less routine work.

**Risks**:

* **Jobs**: tasks change faster than people can retrain. Most jobs change in part before any disappear, and the gains and losses fall on different people.
* **False content**: convincing fake voices and videos, for fraud or politics.
* **Concentration**: a few companies hold the data, chips and skills.
* **Energy and water**: large data centres use a lot of both.
* **Hidden work**: people, often poorly paid, label data and review disturbing content.
* **Unequal reach**: systems work best in English and for well-documented groups.

That last one is also an opening. Communities such as **Masakhane** build language tools for African languages, by Africans.

Before you build, ask: who gains? Who could be harmed, and were they asked? What happens when it is wrong, and who puts it right? What if it is used in a way we did not intend?

Neither fear nor hype helps. The results depend on choices made by people, including you.

? What usually happens first when AI enters a job?
+ Some of its tasks change
- The whole job disappears at once
- Nothing
! Most jobs are a mix of tasks.
? Why do many AI systems work poorly in smaller languages?
+ There is little training data for them
- Those languages have no grammar
- Computers cannot store them
! Community projects are working to change this.
? Which question should you ask before building?
+ Who could be harmed if it is wrong?
- How can we hide it?
- What colour is the logo?
! Planning for harm is part of responsible design.

# Regulations & Guidelines
Rules are arriving quickly and differ by country, so check the current position. This is general information, not legal advice.

The **EU AI Act** came into force in August 2024, with duties starting in stages over several years. It sorts uses by risk:

* **Unacceptable**: banned, such as social scoring by governments.
* **High**: hiring, credit, education, medical devices. Strict duties: risk management, good data, records, human oversight.
* **Limited**: must be open about it. People should know they are talking to a chatbot.
* **Minimal**: most uses, with few duties.

Like GDPR, it can reach companies outside the EU whose systems are used there.

Elsewhere: the **African Union** adopted a Continental AI Strategy in 2024, and Nigeria, Kenya, Rwanda and others have national strategies. Existing laws on data protection, consumers and discrimination already apply to AI.

Voluntary guides include the **NIST AI Risk Management Framework**, **ISO/IEC 42001** and the OECD and UNESCO principles.

In practice, good habits satisfy most of them: write down the purpose, know where your data came from, test by group, keep a person in charge of serious decisions, record what the system does, and offer a way to complain.

? How does the EU AI Act sort AI systems?
+ By level of risk
- By price
- By programming language
! Higher risk brings stricter duties.
? A chatbot answers customers. What is generally required?
+ Telling people they are talking to AI
- A banking licence
- Nothing at all
! Transparency duties apply to such systems.
? Do existing laws apply to AI?
+ Yes, such as data protection and anti-discrimination laws
- No, AI is exempt
- Only in schools
! New technology does not remove old duties.

# How Large Language Models Work
A **large language model (LLM)** is a neural network trained to predict the next piece of text. That simple goal, at huge scale, produces something that can explain, translate and write code.

Training happens in stages:

* **Pretraining**: the model reads an enormous amount of text and learns to predict what comes next. It picks up grammar, facts and patterns of reasoning
* **Instruction tuning**: it learns from examples of questions with good answers
* **Learning from feedback**: people, or other models, compare answers, and it learns to prefer the better ones. Some are also trained on problems with checkable answers, such as maths and code

To write, the model gives every possible next **token** a probability, picks one, adds it and repeats. **Temperature** controls how adventurous the choice is: low for steady answers, higher for variety.

So it stores patterns, not documents. It can state something false in a confident voice, and it knows nothing after its training date unless you supply it.

For a data scientist this means: measure an LLM like any model. Hold out examples, pick a metric, and compare with a simple method first.

? What is an LLM trained to do at its core?
+ Predict the next token
- Search the web
- Store every document word for word
! Everything else grows from that.
? What does a low temperature give?
+ More predictable output
- A cooler computer
- Longer answers
! It favours the most likely tokens.
? How should you judge an LLM for a task?
+ On held-out examples, with a metric
- By how confident it sounds
- By its price
! The same discipline as any other model.

# Transformers and Attention
Almost every modern language model is a **transformer**, a design published in 2017 in the paper "Attention Is All You Need".

Older recurrent networks read one word at a time and forgot the start of long sentences. A transformer looks at all the words together, and **attention** decides which ones matter to each other.

Take "Amaka put the pot on the fire because it was cold". What was cold? Attention lets "it" draw information from "pot" and "fire" and weigh them up.

Each token makes three vectors: a **query** (what am I looking for?), a **key** (what do I offer?) and a **value** (what I pass on).

```python
import numpy as np

def attention(Q, K, V):
    scores = Q @ K.T / np.sqrt(K.shape[-1])
    weights = np.exp(scores - scores.max(-1, keepdims=True))
    weights /= weights.sum(-1, keepdims=True)
    return weights @ V
```

Every query is compared with every key, so doubling the length makes about four times the work. That is why very long inputs are slow and costly.

Real models run many attention "heads" side by side and stack dozens of layers. The same idea now handles images, sound and proteins.

? What does attention do?
+ Weighs how much each token matters to another
- Keeps the user interested
- Counts the words
! Each token gathers information from the relevant ones.
? What was a weakness of older recurrent networks?
+ They struggled to remember the start of long text
- They could only read numbers
- They needed no data
! Transformers look at all positions together.
? Why do long inputs cost more?
+ Every token is compared with every other
- Long words are banned
- The internet is slow
! Double the length, roughly four times the comparisons.

# Fast DataFrames with Polars and DuckDB
pandas is still the common language of data work. When files get large or slow, two tools help.

**Polars** is a DataFrame library that uses all your processor's cores. In **lazy** mode it plans the whole query before it reads anything:

```python
import polars as pl

result = (
    pl.scan_csv("sales.csv")
    .filter(pl.col("status") == "paid")
    .group_by("city")
    .agg(pl.col("amount").sum().alias("total"))
    .sort("total", descending=True)
    .collect()
)
```

`scan_csv` does not load the file. `collect` runs the plan, and only the needed columns and rows are read.

**DuckDB** does the same with SQL, straight on files:

```python
import duckdb
duckdb.sql("SELECT city, sum(amount) FROM 'sales.csv' GROUP BY city").df()
```

Which to use? If your team thinks in SQL, DuckDB. If you like method chains, Polars. Both convert to pandas for libraries that need it.

Do not rewrite a working notebook that takes two seconds. Change tools when waiting is the problem.

? What does Polars do in lazy mode?
+ Plans the whole query before running it
- Runs slowly to save power
- Skips errors
! It then reads only what the plan needs.
? What starts the work in the Polars example?
+ `collect()`
- `scan_csv()`
- `import`
! Everything before it only builds the plan.
? When should you move away from pandas?
+ When size or speed is a real problem
- As soon as something newer appears
- Never
! A tool that is fast enough is fine.

# Using AI Assistants for Analysis
Assistants inside notebooks and chat tools can write pandas code, suggest charts and explain a statistical test. They save typing. They do not know your data or your question.

What they do well: loading and reshaping code, plots, regular expressions, translating between SQL and pandas, explaining errors.

Where they mislead you:

* Dropping missing rows without telling you
* Choosing an average when the data is skewed
* Joining on the wrong column, which quietly doubles rows
* Describing a correlation as a cause

So work like this. Give it the column names, types and a few made-up rows, not real customer records. Ask for code, not only the conclusion. After each step, check the shape and one number you already know:

```python
before = len(orders)
merged = orders.merge(customers, on="customer_id", how="left", validate="many_to_one")
assert len(merged) == before
```

`validate` makes pandas stop if a customer appears twice.

Write the question and the method in your own words before you ask. If the assistant suggests something else, you can then argue with it.

? What should you share with an assistant instead of customer records?
+ Column names, types and made-up rows
- The full customer table
- Your database password
! It needs the shape, not the people.
? What does `validate="many_to_one"` protect you from?
+ Duplicate customers that multiply your rows
- Slow internet
- Spelling mistakes
! pandas raises an error if the right side has repeats.
? Who chooses the method?
+ You, before asking for code
- The assistant, always
- Whoever types fastest
! You must be able to defend it.

# From Notebook to Production (MLOps)
A model in a notebook helps nobody. **MLOps** is the work of getting it into use and keeping it healthy.

What changes when you leave the notebook:

* **Code** moves into files with functions and tests
* **Data** has a version, so you can say what a model was trained on
* **Experiments** are recorded. A tool such as MLflow saves settings, scores and the model
* **Serving**: a nightly job that writes predictions to a table is simplest. Use an API only when the answer is needed at once
* **Monitoring** goes on after launch

```python
import mlflow

with mlflow.start_run():
    mlflow.log_params({"max_depth": 6})
    model.fit(X_train, y_train)
    mlflow.log_metric("recall", recall_score(y_test, model.predict(X_test)))
    mlflow.sklearn.log_model(
        model, name="late_delivery",
        skops_trusted_types=["sklearn.tree._tree.Tree"])
```

A saved model file can hide harmful code, so MLflow asks you to name any type it doesn't already trust. Tree models such as random forests need the one above.

Models go stale. **Data drift** means the inputs change: a new city, a new product. **Concept drift** means the meaning changes: a fuel price rise alters what "late" looks like. Compare this week's inputs and results with training, and set an alert.

Always keep the previous version ready, and a simple rule to fall back on.

? What is the simplest way to serve predictions?
+ A scheduled job that writes them to a table
- A mobile app
- Emailing the notebook
! Use a live API only if answers are needed instantly.
? What is data drift?
+ The inputs change compared with training
- Losing a hard drive
- A slow query
! The model then sees things it did not learn from.
? Why record experiments?
+ To know which settings and data gave which result
- To fill the disk
- Because notebooks need it
! You will be asked, and you will not remember.
