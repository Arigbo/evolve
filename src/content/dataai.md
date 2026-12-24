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

## One question, four levels

A canteen throws away food most days. Watch the question grow:

* **Descriptive**: we waste about 14 plates a day, and 31 on Fridays.
* **Diagnostic**: on Fridays, half the staff leave at noon.
* **Predictive**: next Friday is before a public holiday, so expect about 40 fewer people.
* **Prescriptive**: cook 45 fewer plates, and keep rice that can be cooked in ten minutes in case more arrive.

The first step needed a tally on a sheet of paper for two weeks. The second needed someone to ask the cook. No model was involved, and most of the saving was already found.

## Starting with the decision

Before touching data, finish this sentence with the person who asked: "If the answer is ___, we will ___; if it is ___, we will ___." If both halves lead to the same action, the analysis cannot change anything. Politely suggest a better question.

Say what you cannot know, too. Two weeks of tallies in the rainy season tell you little about the dry season.

## Try it

Choose a place that wastes something: food, time, fuel or paper. Write one question at each of the four levels. For the first, collect real numbers for three days, even with pencil and paper. Then complete the "If the answer is..." sentence with someone who could act on it. Did your question change after that conversation?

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

## Judging an idea before you build it

Test any proposal against four points: a repeated decision, enough past examples, a known outcome, and errors you can live with.

```
Idea                               Repeats  Examples  Outcome  Errors
Predict tomorrow's bread sales     daily    2 years   known    a few loaves
Flag odd card payments             always   millions  mostly   a phone call
Choose the next national coach     rarely   a dozen   disputed enormous
Predict which pupils will "fail"   yearly   some      biased?  a child's future
```

The first two are good projects. The third is not a data science problem at all. The fourth is possible, and dangerous: a label can become a cause if teachers expect less of the child. If you did it, the only acceptable use would be offering extra help, never holding a pupil back.

## Working where data is scarce

Many useful problems nearby have no ready dataset. You may need to collect 500 photos of diseased maize, or record prices at a market every morning for three months. This is slow and valuable. It also teaches you exactly what each number means, which nobody who downloads a file ever learns.

## Try it

Write three project ideas from your own surroundings, and score each with the four points above. Choose the strongest. Where would the examples come from, how many could you collect in a month, and who could be harmed by a mistake? Then describe the simplest useful version, which might be only a table that is updated every day.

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

## One request, passed between people

The operations manager of a delivery company asks, "Why are parcels late in Enugu?"

* The **data engineer** makes sure that scan times from every van arrive each night, and discovers that Enugu's scanners are set to the wrong time zone.
* The **analyst** compares routes and finds that lateness is mostly in two areas, on market days.
* The **data scientist** estimates how much earlier vans should leave, and how sure we can be.
* The **ML engineer** builds a service that suggests departure times each morning and watches whether the suggestions work.

If the first step had been skipped, all the others would have studied a clock error.

## Reading a job advert

Ignore the title and underline the verbs. "Build dashboards, answer questions from sales" is an analyst's job, whatever it is called. "Maintain pipelines, manage the warehouse" is engineering. "Design experiments, develop models" is data science. If the advert asks for all of these from a junior, the company has not yet decided what it needs. That can be an adventure, or a warning. Ask in the interview: "What did this team finish in the last three months?"

## Try it

Collect five data job adverts from your country. Sort the duties into the roles above, and count how often SQL, Python, spreadsheets and communication are mentioned. Mark your own level for each. Then plan one project, using local data, that would show your two strongest skills and improve one weak one.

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

## A small project, stage by stage

A pharmacy wants to order fewer medicines that expire.

* **Problem**: ₦180,000 of stock expired last quarter. Success means less than ₦90,000 next quarter, without running out more often.
* **Data**: sales for 18 months. You find that returns are recorded as negative sales.
* **Prepare**: combine returns, fix 40 product names, mark days when the shop was closed.
* **Explore**: 12 of 600 products cause 70 percent of the loss.
* **Baseline**: "order what we sold in the same month last year" would already have cut the loss by a third.
* **Model**: a slightly better forecast for those 12 products only.
* **Share**: a list every Monday with a suggested order and a reason.
* **Monitor**: did the pharmacist follow it? When not, why not?

Exploring saved the most work. Forecasting 600 products would have been a much larger project for very little gain.

## Folders that keep you sane

```
project/
  data/raw/        never edited
  data/clean/      made by code
  notebooks/       exploring
  src/             functions you reuse
  reports/
  README.md        question, data, how to run
  requirements.txt
```

## Try it

Set up this folder for a question of your own. Write the README first: the question, who will use the answer, how success is measured and what the simple baseline is. Put one raw file in place and write a script that makes the clean version. Delete the clean file and run the script again. Do you get exactly the same result?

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

## The same answer in three tools

Total sales by city, from a file called `sales.csv`:

```sql
SELECT city, SUM(amount) AS total
FROM sales
GROUP BY city
ORDER BY total DESC;
```

```python
import pandas as pd
df = pd.read_csv("sales.csv")
print(df.groupby("city")["amount"].sum().sort_values(ascending=False))
```

In a spreadsheet, insert a pivot table, put city in Rows and amount in Values, and sort. All three give the same numbers. The difference is what happens next. SQL suits data that already lives in a database. Python suits a job with ten steps that must run again next month. The spreadsheet suits a manager who wants to look around on their own.

## Avoiding the tool trap

It is easy to spend a year collecting tools. Employers rarely ask, "Do you know seven libraries?" They ask, "Can you find out why sales fell, and explain it to us?" Learn a new tool when your present one makes you wait or stops you from doing something, and learn it on a real task.

## Try it

Take one small dataset with at least 100 rows. Answer the same three questions in a spreadsheet, in SQL (DuckDB or SQLite is enough) and in pandas. Time yourself and note where each was easiest. Then add 50 new rows and update all three answers. Which one would you want to repeat every Monday morning?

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

## Seeing hidden state for yourself

Create three cells and run them in order:

```python
price = 100
```

```python
price = price * 2
```

```python
print(price)
```

It prints 200. Run the second cell twice more, then the third. Now it prints 800, although the page still looks the same. Anyone who reads your notebook will expect 200. The small numbers in brackets beside the cells, such as `[7]`, show the order in which they really ran. If they are not 1, 2, 3, be suspicious.

The remedy is to avoid changing a variable in place. Write `price_doubled = price * 2`, and the cell gives the same result however often you run it.

## A shape that others can follow

1. A title, the question and the answer in two sentences, at the **top**.
2. Imports and settings.
3. Load the data and check it: rows, columns, missing values.
4. One section per question, each ending with a sentence that says what you found.
5. What you are unsure about.

Most readers only need part 1. Do not make them scroll through 80 cells to find it.

## Try it

Take an old notebook, or make one with at least ten cells. Choose Restart and Run All. If it fails, repair it. Rearrange it into the shape above and write the two-sentence answer at the top. Give it to someone and ask, without explaining anything, "What did I find, and would you trust it?"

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

## Reading an error calmly

```
Traceback (most recent call last):
  File "shop.py", line 7, in <module>
    total = with_tax(price)
  File "shop.py", line 3, in with_tax
    return amount * (1 + rate)
TypeError: can't multiply sequence by non-int of type 'float'
```

Start at the bottom. A "sequence" was multiplied, so `amount` is text and not a number. The line above shows where it happened, and the lines above that show who called it. The cause is probably earlier still, for example `price = input("Price: ")`, which always returns text. The repair is `price = float(input("Price: "))`.

## Building a program in small steps

Write one line, run it, look, and continue. A function that you test at once saves an hour of searching later:

```python
def grade(score):
    """Return a letter for a score from 0 to 100."""
    if not 0 <= score <= 100:
        raise ValueError(f"Score out of range: {score}")
    if score >= 70:
        return "A"
    if score >= 50:
        return "C"
    return "F"

assert grade(70) == "A"
assert grade(69) == "C"
assert grade(0) == "F"
```

Notice that the tests sit exactly on the borders. That is where mistakes live.

## Try it

Write a function `delivery_fee(total, city)`: free above ₦20,000, ₦1,500 in Lagos, ₦2,500 elsewhere. Add four `assert` lines, including one with a total of exactly 20,000. Decide what that should cost and say so in the docstring. Then call it with text instead of a number, read the last line of the error, and make the function give a clearer message.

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

## Counting with a dictionary

You have a list of orders and want the total for each customer:

```python
orders = [
    {"customer": "Ada", "amount": 1500},
    {"customer": "Musa", "amount": 900},
    {"customer": "Ada", "amount": 2200},
]

totals = {}
for o in orders:
    totals[o["customer"]] = totals.get(o["customer"], 0) + o["amount"]

print(totals)                      # {'Ada': 3700, 'Musa': 900}
print(max(totals, key=totals.get)) # Ada
```

`totals.get(name, 0)` means "what we have so far, or 0 if this is the first time". This pattern of grouping and adding up is what `groupby` does for you in pandas. Having written it by hand once, you will understand what pandas is doing.

## Sets answer comparison questions

```python
april = {"Ada", "Musa", "Chidi"}
may = {"Ada", "Bola"}
print(april - may)   # came in April but not in May
print(april & may)   # came in both: {'Ada'}
print(april | may)   # everyone
```

Three characters of code replace a tiring comparison of two lists.

## Try it

Make a list of ten dictionaries that describe sales, with product, city and amount. Using plain Python only, find the total for each product, the city with the most sales and the set of products sold in both of two cities. Then build a DataFrame from the same list and check that pandas agrees with you.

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

## Timing the difference

```python
import numpy as np, time

values = np.random.default_rng(0).random(5_000_000)

start = time.perf_counter()
total = 0
for v in values:
    total += v * 2
print("loop ", round(time.perf_counter() - start, 2), "s")

start = time.perf_counter()
total = (values * 2).sum()
print("array", round(time.perf_counter() - start, 4), "s")
```

On most computers, the second version is many times faster. Exact figures vary, so run it on yours.

## Broadcasting without fear

Shapes are compared from the right. Two sizes fit if they are equal, or if one of them is 1.

```python
sales = np.array([[10, 12, 9], [20, 18, 25]])   # shape (2, 3)
per_day = sales.mean(axis=0)                    # shape (3,)   fits
per_shop = sales.mean(axis=1)                   # shape (2,)   does not fit
sales - per_day
sales - per_shop[:, None]                       # shape (2, 1) now fits
```

When you get "operands could not be broadcast together", print both shapes before changing anything. `keepdims=True` is another way out: `sales.mean(axis=1, keepdims=True)` keeps the shape (2, 1).

## Try it

Create an array of 4 shops by 7 days with random whole numbers from 0 to 50. Without a loop, find the best day for each shop, the shop with the highest total, each value as a share of its shop's week, and the number of days with sales below 10. Check one answer by hand. Then set one value to `np.nan` and see which of your answers survive.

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

## Finding out why a total is wrong

Your report says ₦13,900, and the shop says ₦10,700. Follow the rows:

```python
import pandas as pd

sales = pd.DataFrame({"product_id": [1, 1, 2], "amount": [3500, 4000, 3200]})
products = pd.DataFrame({"product_id": [1, 2, 2],
                         "name": ["Rice", "Beans", "Beans "]})

print(sales["amount"].sum())                              # 10700
merged = sales.merge(products, on="product_id", how="left")
print(len(sales), len(merged), merged["amount"].sum())    # 3 4 13900
print(products[products["product_id"].duplicated(keep=False)])
```

Product 2 appears twice in the product list, so its sale was counted twice. That is the missing ₦3,200. Adding `validate="many_to_one"` to `merge` would have stopped you at once with a clear error.

## Steps you can read

Long chains are easier to check when each line does one thing:

```python
summary = (
    sales
    .query("amount > 0")
    .groupby("product_id", as_index=False)
    .agg(orders=("amount", "size"), revenue=("amount", "sum"))
    .sort_values("revenue", ascending=False)
)
```

Put a `#` in front of a line to see what the table looked like before that step.

## Try it

Build two small tables, orders and customers, with one repeated customer and one order whose customer is missing. Merge them and explain the number of rows. Fix the repeat. Then use `indicator=True` in the merge to list the orders without a customer, and decide what a report should do with them.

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

## From default to finished

Suppose the message is that one shop fell behind. Draw everything in grey and that shop in colour:

```python
import matplotlib.pyplot as plt

months = ["Jan", "Feb", "Mar", "Apr", "May"]
shops = {"Ikeja": [40, 42, 45, 47, 50], "Yaba": [38, 40, 41, 44, 46],
         "Aba": [39, 38, 33, 30, 26]}

fig, ax = plt.subplots(figsize=(8, 4))
for name, y in shops.items():
    main = name == "Aba"
    colour = "#c0392b" if main else "#9aa0a6"
    ax.plot(months, y, color=colour, linewidth=3 if main else 1.5)
    ax.text(4.08, y[-1], name, color=colour, va="center")
ax.set_title("Aba has lost a third of its sales since January", loc="left")
ax.set_ylabel("Sales (₦ million)")
ax.set_ylim(0)
ax.spines[["top", "right"]].set_visible(False)
fig.tight_layout()
fig.savefig("shops.png", dpi=200)
```

There is no legend, because the names sit beside the lines. The title is the finding. Someone could understand it without you in the room.

## If ₦ appears as a box

The font does not contain the character. Choose one that does, such as `plt.rcParams["font.family"] = "DejaVu Sans"`, and always look at the saved file rather than only the screen.

## Try it

Draw any dataset with the default settings, then improve it: a title that states the finding, units, direct labels, one accent colour and no unnecessary lines. Show both to a friend for five seconds each and ask what they learned. Then draw the same data with a different type of chart. Does it answer a different question?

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

## Choosing the honest average

A company advertises: "Our average salary is ₦420,000." The nine salaries, in thousands, are:

```
150  160  170  180  190  200  210  220  2300
```

The mean is 420. The median is 190. Both are correct, and only one describes what a new employee can expect. If you see an average without a median or a range, ask for them.

## Describing groups side by side

```python
import pandas as pd

waits = pd.DataFrame({
    "clinic": ["A"] * 5 + ["B"] * 5,
    "minutes": [25, 28, 30, 32, 35, 5, 10, 15, 60, 60],
})
print(waits.groupby("clinic")["minutes"]
           .agg(["count", "mean", "median", "std", "min", "max"]).round(1))
```

Both clinics have a mean of 30. At clinic A, you can plan your day. At clinic B, you may wait five minutes or an hour. For patients, the spread matters more than the centre. The "9 out of 10 people are seen within ___" figure, from `quantile(0.9)`, is often the most useful of all.

## Try it

Collect 20 numbers from real life, such as the minutes your journey takes, prices of the same item in different shops or messages per day. Calculate the mean, the median, the standard deviation and the 90th percentile, and draw a histogram. Write two sentences for someone who has never studied statistics. Then add one extreme value and see which numbers moved.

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

## Making a correlation out of nothing

```python
import numpy as np

rng = np.random.default_rng(1)
heat = rng.normal(30, 4, 2000)                    # the hidden cause
ice_cream = 10 * heat + rng.normal(0, 25, 2000)
swimmers = 3 * heat + rng.normal(0, 8, 2000)

print(np.corrcoef(ice_cream, swimmers)[0, 1])     # clearly positive

hot = (heat > 29) & (heat < 31)                   # days of similar heat
print(np.corrcoef(ice_cream[hot], swimmers[hot])[0, 1])   # much weaker
```

Ice cream does not make people swim. When you compare days with nearly the same temperature, most of the relationship disappears. This is called **controlling for** a variable, and it is a simple first check whenever you suspect a hidden cause.

## Questions before you say "because"

* Which came first?
* What third thing could drive both?
* If I changed one, do I honestly believe the other would move?
* Would I still see it in another place or year?
* How many pairs did I look at before I found this one?

If you cannot run an experiment, say "is associated with" and explain what else might be going on.

## Try it

Find a headline that claims one thing causes another. Write down the two variables, three possible hidden causes and what experiment would settle the question. Then create two unrelated lists of ten random numbers, 20 times over, and note the largest correlation you get by pure luck. What does it tell you about small samples?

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

## Checking a surprise by simulation

If you do not trust the arithmetic about the disease test, let the computer invent a million people:

```python
import numpy as np

rng = np.random.default_rng(0)
n = 1_000_000
ill = rng.random(n) < 0.001
positive = np.where(ill, True, rng.random(n) < 0.05)

print(positive.sum())          # about 51,000 positive tests
print(ill[positive].mean())    # about 0.02
```

Only about 2 percent of those with a positive result are ill. Simulation is a wonderful friend: whenever a formula worries you, write the story in code, repeat it many times and count.

## What to do with a 2 percent answer

Is the test useless? No. Before the test, the chance was 0.1 percent, and now it is twenty times higher. The sensible step is a second, different test, and not panic. Someone who understands this will explain a fraud alert to a customer kindly: most people who are flagged have done nothing wrong.

Now change the first line so that 10 percent of people are ill, as during an outbreak. The same test gives about 69 percent. The test did not improve. The starting point changed.

## Try it

Write a simulation for this question: in a class of 23 people, how likely is it that two share a birthday? Guess first, then run it 10,000 times. Next, a fraud alarm catches 90 percent of frauds and wrongly flags 1 percent of honest payments, and 1 payment in 500 is fraud. What share of alarms are real? Work it out on paper and check it in code.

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

## Using one to answer a real question

A shop gets 100 visitors a day, and usually 20 percent buy. Yesterday only 12 bought. Is something wrong?

```python
from scipy import stats

print(stats.binom.cdf(12, n=100, p=0.2))     # about 0.025
print(stats.binom.interval(0.95, 100, 0.2))  # about 12 to 28
```

A day as bad as this happens by pure chance roughly once in 40 days. So one such day is a reason to look, not to panic. Three in a row would be a different story.

For calls to a help line, averaging 6 an hour, the Poisson distribution tells you how many people you need: `stats.poisson.ppf(0.95, 6)` gives 10. If you can handle 10 calls an hour, you will cope about 95 hours in every 100.

## Watching the bell curve appear

```python
import numpy as np
rng = np.random.default_rng(0)
incomes = rng.lognormal(12, 1, size=(10_000, 50))   # long-tailed
averages = incomes.mean(axis=1)                      # 10,000 averages of 50
```

Draw a histogram of `incomes[:, 0]` and one of `averages`. The first has a long tail. The second is much closer to a bell, though with such a long tail 50 is not quite enough. Try 500.

## Try it

Count something for two weeks: messages an hour, cars in a minute or goals in a match. Draw the histogram, choose the distribution that seems to fit and compare its predictions with what you counted. Then answer one planning question with it, such as "How many should we prepare for, to be right on 9 days out of 10?"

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

## A bootstrap you can write yourself

```python
import numpy as np

spend = np.array([3200, 4100, 5600, 2900, 4800, 3900, 12000, 4400,
                  3700, 4500, 5100, 3300, 4000, 2800, 6100])
rng = np.random.default_rng(0)

medians = [np.median(rng.choice(spend, size=len(spend), replace=True))
           for _ in range(10_000)]
print(np.median(spend), np.percentile(medians, [2.5, 97.5]))
```

You pretend that your 15 customers are the whole world, draw 15 of them again and again **with replacement**, and look at how much the median jumps about. The middle 95 percent of those values is your interval. It works for a median, a ratio or almost anything else for which you have no formula.

It cannot repair a bad sample. If all 15 customers came on a Saturday, the interval describes Saturdays.

## Saying it to other people

* Poor: "The average is 4,693."
* Better: "People typically spend about ₦4,100. With only 15 customers, it could reasonably be between about ₦3,700 and ₦4,800."
* Best: add what it means. "So a ₦5,000 minimum for free delivery would leave out most orders."

## Try it

Take a sample of about 20 numbers of your own and bootstrap the mean and the median. Which has the wider interval, and why? Then take only the first 5 numbers and repeat. How many times wider did it get? Write your result in one sentence for a manager, including the uncertainty and what you would do about it.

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

## A test without any formulas

Two delivery routes were used on random days. Is the new one really faster?

```python
import numpy as np

old = np.array([52, 47, 60, 55, 49, 58, 62, 51, 57, 54])
new = np.array([48, 45, 53, 50, 44, 55, 52, 49, 47, 51])
seen = old.mean() - new.mean()

rng = np.random.default_rng(0)
both = np.concatenate([old, new])
count = 0
for _ in range(10_000):
    rng.shuffle(both)
    if abs(both[:10].mean() - both[10:].mean()) >= abs(seen):
        count += 1
print(seen, count / 10_000)
```

If the route made no difference, the labels "old" and "new" would mean nothing, so you could shuffle them. The code asks how often shuffled labels give a gap at least as large as the real one. That share **is** the p-value. This is a **permutation test**, and it makes the idea plain.

Here the gap is 5.1 minutes, and a gap that large rarely appears by chance.

## Then ask whether it matters

Five minutes on each delivery, 30 deliveries a day: that is two and a half hours. If the new route also uses more fuel, compare the two. The test says "probably real". Only you can say "worth it".

## Try it

Collect or invent two groups of ten measurements and run the permutation test. Then run `stats.ttest_ind` and compare the p-values. Next, compare two groups that you know are the same, 20 times, using random numbers. How many times do you get p below 0.05? Explain what this means for someone who tests everything and reports only the winners.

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

## Three ways to fill, three different answers

```python
import numpy as np, pandas as pd

df = pd.DataFrame({
    "city":   ["Lagos", "Lagos", "Lagos", "Kano", "Kano", "Kano"],
    "income": [300, 320, np.nan, 100, np.nan, 120],
})
print(df["income"].mean())                                     # 210.0
print(df["income"].fillna(df["income"].median()).tolist())
by_city = df.groupby("city")["income"].transform("median")
print(df["income"].fillna(by_city).tolist())
```

The overall median gives both missing people 210, an income that nobody in either city has. The median by city gives 310 and 110, which is far more believable. Use what you know about the row.

Before you fill anything, find out whether the gaps have a pattern:

```python
print(df["income"].isna().groupby(df["city"]).mean())
```

If one city has five times as many gaps, ask someone there. Perhaps the form had no field for it until March.

## Leaving it empty is allowed

A report may say "income unknown for 14 percent of customers". That is honest, and often better than an invention. Some models, such as gradient boosting in scikit-learn, accept missing values directly.

## Try it

Take a dataset and find every disguise that missing values wear: empty text, 0, 999, "n/a". Turn them into real missing values and make a table of the share missing per column. For one column, compare the mean when you drop the rows, fill with the median and fill by group. Which would you publish, and what would you write underneath?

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

## Investigating instead of deleting

Your box plot marks five orders. You look at each one:

```
Order   Amount      What it turned out to be
8812    4,500,000   A school bought uniforms. Real.
9034    45,000,000  A cashier typed three extra zeros. Error.
9101    0           A cancelled order. Should not be here.
9377    -12,000     A refund. Real, belongs in another table.
9420    38          A test by the developer. Remove.
```

Five "outliers", five different answers. A rule that deleted all of them would have thrown away the best customer of the month.

Write such decisions in a table and keep it with the code. When someone asks in September why order 9034 is missing, you will have the answer.

## Showing both results

```python
import pandas as pd
s = pd.Series([12, 15, 14, 13, 16, 15, 14, 400])
print("mean", s.mean().round(1), " median", s.median())
print("mean without the largest", s[s < s.max()].mean().round(1))
```

The mean falls from 62.4 to 14.1 when one value leaves, while the median barely changes. If your conclusion depends on one row, say so in the first paragraph and not in a footnote.

## Try it

Find a dataset with money or time in it. Use the IQR rule to list the unusual rows, and look into at least five of them: which are errors, which are real, and which are you unable to decide? Then calculate your main result with and without them. Write one sentence that tells the reader about the difference.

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

## Cleaning a messy file from start to finish

```python
import pandas as pd

raw = pd.DataFrame({
    "City":  [" lagos", "Lagos ", "KANO", "kano"],
    "Date":  ["03/04/2026", "04/04/2026", "05/04/2026", "not known"],
    "Price": ["₦1,500", "2,000", "N900", ""],
})

def clean(df):
    out = df.rename(columns=str.lower)
    out["city"] = out["city"].str.strip().str.title()
    out["date"] = pd.to_datetime(out["date"], format="%d/%m/%Y", errors="coerce")
    out["price"] = pd.to_numeric(
        out["price"].str.replace(r"[^\d.]", "", regex=True), errors="coerce")
    return out

tidy = clean(raw)
print(tidy)
print("could not read:", tidy[["date", "price"]].isna().sum().to_dict())
```

The last line is the important one. It tells you that one date and one price were lost. If next month it says 400, the file has changed and somebody should know.

## Checking wide and long

After reshaping, the total must be the same. `wide` has 3 shops and 12 months, so `long` must have 36 rows. If it has 35, one combination was missing. If `pivot` complains about duplicates, two rows share the same shop and month. Find out why before you reach for `pivot_table`, which would quietly average them.

## Try it

Take the messiest file you can find. Write a `clean` function that works on a copy and returns a tidy table, and add three checks: the number of rows, the total of a money column and the number of values it could not read. Run it on a file with one deliberately broken row. Do your checks notice?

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

## Looking at what the encoder produced

Encoders return arrays without names, and that hides mistakes. Look inside:

```python
import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder, OrdinalEncoder

X = pd.DataFrame({"city": ["Lagos", "Kano", "Enugu"],
                  "size": ["small", "large", "medium"], "price": [10, 30, 20]})
prep = ColumnTransformer([
    ("city", OneHotEncoder(handle_unknown="ignore", sparse_output=False), ["city"]),
    ("size", OrdinalEncoder(categories=[["small", "medium", "large"]]), ["size"]),
], remainder="passthrough", verbose_feature_names_out=False)
prep.set_output(transform="pandas")

print(prep.fit_transform(X))
new = pd.DataFrame({"city": ["Jos"], "size": ["small"], "price": [15]})
print(prep.transform(new))       # Jos was never seen: all city columns are 0
```

Check that `size` really runs from small to large. Without the `categories` list, the order would be alphabetical: large 0, medium 1, small 2. The code would run, and the meaning would be wrong.

## Rare values

If a column has 300 towns and 250 appear fewer than ten times, use `OneHotEncoder(min_frequency=10)`, which gathers them into one column. The model learns little from a town it has seen twice.

## Try it

Make a table with a colour, an education level and a postcode. Decide how to encode each, and explain why in one line. Build the transformer, print the result with names and check two rows by hand. Then pass in a colour that it has never seen. What happens, and is that what you want in real use?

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

## Seeing the effect on distance

Which customer is most like Ada?

```python
import numpy as np
#                 age  income
people = np.array([[25, 500_000],    # Ada
                   [60, 501_000],    # Bola: very different age
                   [26, 510_000]])   # Chidi: almost the same person
d = lambda a, b: np.linalg.norm(a - b)
print(d(people[0], people[1]), d(people[0], people[2]))    # Bola looks closer

spread = np.array([12, 150_000])     # typical spread among all customers
z = people / spread
print(d(z[0], z[1]), d(z[0], z[2]))  # now Chidi is much closer
```

Without scaling, a gap of 35 years counts for almost nothing beside a gap of ₦1,000. After dividing each column by its usual spread, both columns have a say, and Chidi is clearly the nearest. `StandardScaler` works out those spreads for you from the training data.

## The mistake that flatters you

```python
# Wrong: the scaler has seen the test rows
X_scaled = StandardScaler().fit_transform(X)
X_train, X_test = train_test_split(X_scaled)

# Right: split first, and let the pipeline fit on the training part only
X_train, X_test, y_train, y_test = train_test_split(X, y)
make_pipeline(StandardScaler(), LogisticRegression()).fit(X_train, y_train)
```

With scaling the damage is usually small. With target encoding or choosing features, the same mistake can produce a brilliant score that is entirely false.

## Try it

Load a dataset from scikit-learn, such as `load_wine`. Train k-nearest neighbours with and without scaling, using cross-validation, and compare the scores. Do the same with a random forest. Explain the difference between the two results in two sentences.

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

## Asking a shop owner

You want to predict daily sales for a small shop. The raw data has a date and an amount. You ask the owner what makes a good day, and write down what she says:

```
"End of the month, when salaries come"     days_since_payday
"Not when it rains in the morning"         rain_before_noon
"Fridays, unless there is a match"         is_friday, big_match
"The day after a public holiday is dead"   day_after_holiday
```

Four features in five minutes, all better than anything you would have found by trying 50 algorithms.

## Respecting time

A seven-day average is a strong feature, but it must not include today:

```python
import pandas as pd
s = pd.DataFrame({"sales": [10, 12, 9, 20, 22, 18, 11, 13]})
s["last3_wrong"] = s["sales"].rolling(3).mean()          # includes today
s["last3_right"] = s["sales"].shift(1).rolling(3).mean() # only earlier days
print(s)
```

The wrong version contains part of the answer. Your test score will be excellent, and the model will disappoint from the first morning. `shift(1)` is one of the most important small words in forecasting.

## Try it

Choose something to predict. Interview one person who does it by experience and turn what they say into at least five features. For each, write the exact moment when it becomes known, and cross out any that arrives too late. Build two of them, and compare the model's cross-validated score with and without each one.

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

## The same task, three ways, timed

```python
import time
import duckdb, numpy as np, pandas as pd, polars as pl

rng = np.random.default_rng(0)
n = 2_000_000
pd.DataFrame({"city": rng.choice(["Lagos", "Kano", "Aba"], n),
              "amount": rng.integers(100, 9000, n)}).to_csv("big.csv", index=False)

def timed(name, f):
    t = time.perf_counter(); f()
    print(f"{name:8}{time.perf_counter() - t:.2f} s")

timed("pandas", lambda: pd.read_csv("big.csv").groupby("city")["amount"].sum())
timed("polars", lambda: pl.scan_csv("big.csv").group_by("city")
                          .agg(pl.col("amount").sum()).collect())
timed("duckdb", lambda: duckdb.sql(
    "SELECT city, sum(amount) FROM 'big.csv' GROUP BY city").fetchall())
```

Results depend on your machine, the versions and the size of the file. At this size the difference may be tiny, or even go the other way. Raise `n` to 50 million on a computer with several cores and it becomes plain, because Polars and DuckDB share the work between them. Measure before you decide to change tools.

## Moving over without rewriting everything

Do the heavy part in the fast tool and hand a small table back to pandas: `result.to_pandas()` in Polars or `.df()` in DuckDB. Your charts and models need no changes.

Two differences surprise pandas users. Polars has no index. And it is strict about types, so a column that mixes text and numbers causes an error. That is irritating for an hour and helpful for years.

## Try it

Run the comparison above. Then save the data as Parquet and time all three again. Write a query of your own with a filter, a group and a sort in both Polars and SQL. Which can you read more easily after a week away from it?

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

## Simpson's paradox in ten lines

```python
import pandas as pd

d = pd.DataFrame([
    ["A", "mild", 100, 95], ["A", "serious", 400, 280],
    ["B", "mild", 400, 360], ["B", "serious", 100, 60],
], columns=["hospital", "case", "patients", "recovered"])

total = d.groupby("hospital")[["patients", "recovered"]].sum()
print((total["recovered"] / total["patients"]).round(2))     # A 0.75, B 0.84

d["rate"] = (d["recovered"] / d["patients"]).round(2)
print(d.pivot(index="case", columns="hospital", values="rate"))
```

Overall, B looks better: 84 percent against 75. Yet A is better with mild cases (95 against 90) **and** with serious ones (70 against 60). A receives four times as many serious cases, and that pulls its total down.

If the ministry closed hospital A because of the first table, it would close the better one.

## A routine for any new table

1. What does one row mean?
2. Each column by itself: range, shape, gaps.
3. Each column against the one you care about.
4. The strongest result again, split by the obvious third variable.
5. Three questions you still cannot answer.

## Try it

Take a dataset with at least one number and two categories, and go through the five steps, writing one sentence for each. Find an overall difference between two groups and split it by a third variable. Does it stay, shrink or reverse? Write what you would tell someone who had only seen the overall number.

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

## One dataset, four questions

You have the monthly sales of three shops for two years.

```
Question                              Chart
Which shop sold most in total?        bars, sorted
Is the business growing?              one line for the total
Is every shop growing?                small multiples, a line each
Which months are strong, every year?  heatmap: months across, years down
```

If someone asks for "a chart of the sales", ask which question they have. Four charts on one page, each with a clear title, serve better than one chart that tries to do everything.

## Repairing a misleading chart

You see a bar chart whose axis runs from 94 to 100, with one bar three times the height of the other. The values are 95 and 97. Redraw it from zero and the bars look nearly equal, which is the truth.

Lines are different. A line chart may start above zero, because it shows change and not amount. Say so on the axis. For temperature or an exchange rate, starting at zero would hide the pattern completely.

Two vertical axes on one chart are nearly always a mistake. By choosing the scales, you can make any two lines appear to move together.

## Try it

Find a chart in the news. Write down the question it answers, how the data is encoded (position, length, colour) and one thing that could mislead. Collect or estimate the numbers and draw a better version. Then answer a different question with the same data, using a different chart. Ask someone which one they would remember tomorrow.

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

## Turning a heatmap into a short list

With 20 columns there are 190 pairs, too many to read. Let the computer rank them:

```python
import numpy as np, pandas as pd

rng = np.random.default_rng(0)
df = pd.DataFrame({"size": rng.normal(80, 20, 300)})
df["rooms"] = (df["size"] / 25 + rng.normal(0, 0.5, 300)).round()
df["age"] = rng.integers(0, 40, 300)
df["price"] = 2 * df["size"] - 1.5 * df["age"] + rng.normal(0, 15, 300)

corr = df.corr(numeric_only=True)
pairs = corr.where(np.triu(np.ones(corr.shape, bool), k=1)).stack()
print(pairs.dropna().sort_values(key=abs, ascending=False).round(2))
```

`triu` keeps the upper half, so each pair appears once. In a result like this, `size` and `rooms` say nearly the same thing. `price` rises with size and falls with age. Now draw those pairs and look.

## Reading it with suspicion

* 0.98 between two columns: is one calculated from the other?
* 0.00 where you expected something: is it a curve? Is a column full of missing values stored as zeros?
* 0.40 with 12 rows: it could easily be chance. With 3,000 rows, it is real, though modest.

Square the correlation to feel its size: 0.4 means that a straight line explains about 16 percent of the variation. The other 84 percent is something else.

## Try it

Take a table with at least six numeric columns and print the ten strongest pairs. Draw scatter plots for the top three and for one pair near zero. Write one sentence about each plot, without the word "causes". Then remove the single most extreme row and run it again. Did your list change?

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

## Working through the alerts

A report on 40,000 rows of shop data shows six alerts. Treat them as questions:

```
Alert                              What you find out
customer_id has 1,204 missing      cash sales, no customer. Expected.
discount has 91% zeros             discounts began in May. Expected.
date is constant on 3% of rows     1900-01-01. A broken till. Fix.
total highly correlated with qty   calculated from it. Fine.
status has 1 distinct value        cancelled orders are missing! Ask.
312 duplicate rows                 file loaded twice on 4 June. Remove.
```

Three of the six are problems, and the most serious (cancelled orders are not in the file at all) was hidden behind the dullest alert. The report found it. Only a person could see why it mattered.

## Comparing two months

You can put two reports side by side:

```python
from ydata_profiling import ProfileReport
may = ProfileReport(df_may, title="May", minimal=True)
june = ProfileReport(df_june, title="June", minimal=True)
may.compare(june).to_file("may_vs_june.html")
```

A new city, a missing category or a jump in empty values stands out at once. Doing this before each monthly analysis takes a minute.

## Try it

Profile a dataset of your own, using a sample if it is large. Make a table of every alert with what you found out and what you will do. Then write down two problems that the report could not have noticed, because you need to know what the data means. How did you find them?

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

## A small app that answers follow-up questions

Save this as `app.py` and run `streamlit run app.py`:

```python
import pandas as pd, plotly.express as px, streamlit as st

df = pd.DataFrame({
    "month": ["2026-01", "2026-02", "2026-03"] * 2,
    "region": ["North"] * 3 + ["South"] * 3,
    "revenue": [40, 44, 51, 60, 58, 55],
})

st.title("Sales by region")
region = st.selectbox("Region", ["All"] + sorted(df["region"].unique()))
view = df if region == "All" else df[df["region"] == region]

last, before = (view.groupby("month")["revenue"].sum().iloc[i] for i in (-1, -2))
st.metric("Latest month (₦ million)", last, delta=int(last - before))
st.plotly_chart(px.line(view, x="month", y="revenue", color="region"))
st.caption("Updated 1 April 2026. Refunds are not included.")
```

The large number answers the first question before anyone touches the filter. The caption prevents the most common argument.

## Do they use it?

Before building a dashboard, ask three people what they would look at on Monday morning and what they would do about it. After a month, check who opened it. If nobody has, talk to them or switch it off. A dashboard that nobody reads still costs you maintenance, and worse, it may be wrong without anyone noticing.

## Try it

Run the app above, then replace the data with your own. Add one more filter, and remove it if it does not help. Open it on a phone: can you read the main number without zooming? Watch someone use it for two minutes in silence. Which question did they ask that the app could not answer?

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

## Catching a confident mistake

You ask, "What is the average order value by city?" The assistant answers with a tidy table: Lagos ₦8,400, Kano ₦31,000. Strange. You ask to see the code:

```python
df = df.dropna()
df.groupby("city")["amount"].mean()
```

`dropna()` removed every row with **any** empty column. In Kano, 80 percent of rows have no email address, so they vanished, leaving a few large business orders. The code runs, the answer is wrong, and nothing in the table warned you.

Always ask three things: how many rows were used, what was removed, and whether the total matches a number you already trust.

## A prompt that prevents trouble

```
Table orders: order_id (text, unique), city (text),
amount (naira, a few empty), email (often empty).
Question: median order value by city, May 2026.
Rules: do not drop rows because of columns you don't use.
Print the row count after every step.
If something is ambiguous, ask me first.
```

You described the data without sharing a single customer.

## Try it

Take a dataset where you already know one answer. Ask an assistant for code to answer three questions, one of which has a trap: a repeated key, a skewed column or hidden missing values. Check the row counts. Did it fall into the trap, and did it tell you? Rewrite your prompt so that it no longer does, and save it for next time.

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

## Your first model, from start to finish

```python
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier, export_text

data = load_iris(as_frame=True)
X_train, X_test, y_train, y_test = train_test_split(
    data.data, data.target, test_size=0.3, random_state=0, stratify=data.target)

model = DecisionTreeClassifier(max_depth=2, random_state=0)
model.fit(X_train, y_train)
print(export_text(model, feature_names=list(X_train.columns)))
print(model.score(X_test, y_test))
```

You did not write any rules about flowers. The program found them, and `export_text` shows them: a couple of questions about the petals. The last line gives the share of new flowers that it names correctly.

## Rules or examples?

* "Is this customer over 18?" Write a rule.
* "Is this message angry?" Use examples.
* "Is this leaf diseased?" Use examples, checked by someone who knows plants.
* "How much tax is due?" Write a rule. The law has already decided.

If an expert can write the complete rule on one page, you do not need a model. If they say, "I just know it when I see it", you may.

## Try it

Run the example. Change `max_depth` to 1 and then to 10, and note the test score and the printed tree each time. Then write down a decision that somebody near you makes many times a week. What would the features be? Where would the labels come from? And would a single `if` do the job?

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

## Giving meaning to clusters

```python
import pandas as pd
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler

c = pd.DataFrame({
    "visits": [2, 3, 2, 20, 22, 19, 4, 3, 5],
    "spend":  [5, 6, 4, 8, 9, 7, 60, 75, 66],
})
X = StandardScaler().fit_transform(c)
c["group"] = KMeans(n_clusters=3, random_state=0, n_init="auto").fit_predict(X)
print(c.groupby("group").agg(["mean", "size"]))
```

The computer returns 0, 1 and 2. You supply the meaning: people who come rarely and spend little, regulars who buy small things often, and a few who come rarely and spend a great deal. Now ask what you would do differently for each. If the answer is "nothing", the groups are of no use, however neat the chart looks.

Try `n_clusters=5` on the same data. You get five groups, because you asked for five.

## Choosing the kind of learning

Ask, "Do I have examples with the right answer?" If yes, it is supervised. If no, could you get 200 of them in a week by asking someone to label? That is often better than hoping that clusters will happen to match the thing you want.

## Try it

Describe ten things (songs, shops, matches) with three numbers each, and cluster them after scaling. Name each group in plain words and find one item that seems to be in the wrong place. Then write a supervised question for the same data, and say who would provide the labels and how you would check that two people label alike.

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

## The split that lied

Clinic data has 5 visits for each of 200 patients. You split at random, so visits 1 to 4 of a patient may be in training and visit 5 in the test. The model learns to recognise the **patient**, and scores 96 percent. On new patients it reaches 71.

```python
from sklearn.model_selection import GroupKFold, cross_val_score
scores = cross_val_score(model, X, y, groups=patient_id, cv=GroupKFold(5))
```

Now every patient is entirely on one side. The score is lower, and true. Ask yourself, "When this is used for real, what will be new?" A new patient, a new day or a new town? Split in the same way.

## Reading cross-validation scores

```
Model A   0.81 0.83 0.80 0.82 0.84    mean 0.82
Model B   0.95 0.70 0.90 0.68 0.92    mean 0.83
```

B has the higher mean, but its results swing wildly. Something is different in folds 2 and 4: look at which rows they contain. A is the safer choice, and B's failures are the more interesting discovery.

## Try it

Create data in which each person has several rows, and give each person a random label. There is nothing real to learn. Compare a random split with `GroupKFold`, using a random forest and including features that differ a little per person. How good does the random split look? Write one sentence that explains to a colleague why it is worthless.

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

## Always race against a dummy

```python
from sklearn.datasets import load_breast_cancer
from sklearn.dummy import DummyClassifier
from sklearn.ensemble import HistGradientBoostingClassifier, RandomForestClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_validate
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = load_breast_cancer(return_X_y=True)
models = {
    "always the commonest": DummyClassifier(),
    "logistic regression": make_pipeline(StandardScaler(), LogisticRegression()),
    "random forest": RandomForestClassifier(random_state=0),
    "gradient boosting": HistGradientBoostingClassifier(random_state=0),
}
for name, m in models.items():
    r = cross_validate(m, X, y, cv=5)
    print(f"{name:22}{r['test_score'].mean():.3f}  {r['fit_time'].mean():.2f} s")
```

The dummy scores about 0.63 by always giving the same answer. That is your floor. Here logistic regression does at least as well as the more complex models, and trains in a fraction of a second. This is common on small, clean tables.

## Explaining the winner

With logistic regression on scaled data, each weight says how strongly a feature pushes the answer, and in which direction. With a forest, you need extra tools. If you must write a letter to someone explaining a refusal, that difference may decide the matter.

## Try it

Run the comparison on another dataset, such as `load_wine` or one of your own. Add a decision tree with no depth limit. Make a table with the score, the training time and a mark from 1 to 5 for how easily you could explain it. Choose a model and defend your choice in three sentences, without mentioning only accuracy.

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

## Moving the threshold

```python
from sklearn.metrics import precision_score, recall_score
import numpy as np

truth = np.array([1, 1, 1, 1, 0, 0, 0, 0, 0, 0])
prob  = np.array([.95, .80, .55, .30, .60, .40, .20, .15, .10, .05])

for t in (0.25, 0.5, 0.7):
    p = prob >= t
    print(t, "precision", round(precision_score(truth, p), 2),
             "recall", round(recall_score(truth, p), 2))
```

At 0.25 you find every case, with two false alarms. At 0.7 every alarm is correct, but you miss half of the cases. The model did not change. You only decided how careful to be. The usual 0.5 is a habit and not a law.

## Letting the costs decide

Suppose a missed fraud costs ₦50,000 and a false alarm costs ₦500 for a phone call:

```
Threshold   Missed   False alarms   Cost
0.25        0        2              ₦1,000
0.50        1        1              ₦50,500
0.70        2        0              ₦100,000
```

The low threshold is clearly best here. If a false alarm meant blocking an honest customer's card on holiday, the sum would look different. Ask the business for these costs. They usually know them roughly, and the conversation is worth having.

## Try it

Choose a problem with two kinds of mistake, such as screening for malaria or filtering job applications. Estimate the cost of each kind, including costs that are not money. Using the code above, make the cost table for five thresholds and choose one. Then explain your choice to somebody who has never heard the word "precision".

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

## Watching it happen

```python
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeRegressor

rng = np.random.default_rng(0)
x = rng.uniform(0, 6, 200)
y = np.sin(x) + rng.normal(0, 0.3, 200)
Xtr, Xva, ytr, yva = train_test_split(x[:, None], y, random_state=0)

for depth in (1, 2, 4, 8, 20):
    m = DecisionTreeRegressor(max_depth=depth, random_state=0).fit(Xtr, ytr)
    print(depth, round(m.score(Xtr, ytr), 2), round(m.score(Xva, yva), 2))
```

As the depth grows, the training score climbs towards 1.00. The validation score rises, reaches its best somewhere in the middle, and falls again. After that point, the tree is learning the noise. The best model is the one with the best **validation** score, not the best training score.

## What to try, and in which order

1. Look at the gap between the two scores.
2. If it is large: limit the model first, because that takes a minute. Then remove doubtful features. Then look for more data.
3. If both are poor: look at the wrong predictions one by one. Often you will notice something that the features do not contain.
4. If validation is **better** than training, suspect a mistake, such as rows that appear in both.

## Try it

Run the code and draw both scores against depth. Mark the best point. Repeat with 40 rows and with 5,000. What happens to the gap and to the best depth? Then write down the honest score you would report, and explain why it should not come from the same validation set you used for choosing the depth.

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

## One neuron, by hand

Should I take an umbrella? Inputs: clouds (0 to 1) and forecast of rain (0 to 1).

```python
import numpy as np
w = np.array([2.0, 4.0]); b = -3.0
sigmoid = lambda z: 1 / (1 + np.exp(-z))

for clouds, forecast in [(0.2, 0.1), (0.9, 0.2), (0.5, 0.9)]:
    z = w @ np.array([clouds, forecast]) + b
    print(clouds, forecast, round(sigmoid(z), 2))
```

The answers are about 0.10, 0.40 and 0.83. The forecast has twice the weight of the clouds, and the negative bias means "do not bother unless there is good reason". Training is nothing more than finding good values for `w` and `b` from examples, for millions of such units at once.

## Counting what must be learned

A network with 784 inputs, 128 hidden units and 10 outputs has 784 x 128 + 128 = 100,480 numbers in the first step and 128 x 10 + 10 = 1,290 in the second: 101,770 in total. With 500 examples, it could easily memorise them all. This is why networks need a lot of data, or a good start from transfer learning.

## Try it

Change the weights so that the neuron almost ignores clouds, then so that it always says yes. Next, add a third input, "I am going by car", and choose a sensible weight. Is it positive or negative? Finally, calculate the number of weights in a network with 20 inputs, two hidden layers of 32 and one output.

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

## Proving that layers collapse

```python
import numpy as np
rng = np.random.default_rng(0)
x = rng.normal(size=(5, 3))
W1, W2 = rng.normal(size=(3, 4)), rng.normal(size=(4, 2))

two_layers = (x @ W1) @ W2
one_layer = x @ (W1 @ W2)
print(np.allclose(two_layers, one_layer))            # True

relu = lambda z: np.maximum(0, z)
print(np.allclose(relu(x @ W1) @ W2, one_layer))     # False
```

Without an activation, two layers are exactly equal to one. All that extra calculation bought nothing. With ReLU in between, the network can do things that a single layer cannot.

## Which one, in practice

Hidden layers: ReLU, unless you have a reason. Output layer: decide from the question.

* "Will it rain?" One output, sigmoid.
* "Which of these ten digits?" Ten outputs, softmax.
* "Which topics does this article cover?" Several can be true at once, so use a **sigmoid for each**, not softmax.
* "How many litres?" No activation.

In PyTorch, `CrossEntropyLoss` already contains the softmax. If you add another one, training will still run, only badly. This is one of the most common beginner's mistakes.

## Try it

Draw ReLU, sigmoid and tanh for values from -6 to 6. Beside each, draw its slope, using `np.gradient`. Where is each slope almost zero, and what does that mean for learning? Then calculate softmax for the scores 2, 1 and 0.1 on paper with a calculator, and check it against the code in this lesson.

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

## Training a line by hand

Here is the entire idea with one weight and no library:

```python
import numpy as np
x = np.array([1., 2., 3., 4.]); y = 3 * x      # the answer is w = 3
w, lr = 0.0, 0.02

for step in range(1, 51):
    pred = w * x                               # forward
    loss = ((pred - y) ** 2).mean()            # loss
    grad = (2 * (pred - y) * x).mean()         # backward
    w -= lr * grad                             # update
    if step in (1, 5, 10, 50):
        print(step, round(w, 3), round(loss, 3))
```

The weight moves from 0 towards 3. Now change `lr` to 0.15 and watch it swing further away at each step: the learning rate is too high. With 0.0001 it hardly moves. You have just met the most common causes of failed training.

## Reading a loss curve

* Falls quickly, then flattens: good.
* Jumps up and down, or becomes `nan`: lower the learning rate by ten times.
* Barely moves: raise it, or look for a bug.
* Training falls but validation rises: overfitting. Stop early.

Draw it every time. A single final number hides all of this.

## Try it

Add a bias, so that the data is `y = 3 * x + 2`, and work out its gradient. (Hint: it is the same expression without the `* x`.) Train until both are close. Then find by experiment the largest learning rate that still works. Write a sentence that explains to a friend, using the hill in the fog, what went wrong just above it.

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

## The same classifier in PyTorch

```python
import torch
from torch import nn

model = nn.Sequential(
    nn.Flatten(), nn.Linear(28 * 28, 128), nn.ReLU(),
    nn.Dropout(0.2), nn.Linear(128, 10),      # no softmax here
)
loss_fn = nn.CrossEntropyLoss()               # it is inside the loss
optimizer = torch.optim.Adam(model.parameters(), lr=1e-3)

def train_one_epoch(loader):
    model.train()
    for xb, yb in loader:
        loss = loss_fn(model(xb), yb)
        optimizer.zero_grad()
        loss.backward()
        optimizer.step()

@torch.no_grad()
def accuracy(loader):
    model.eval()                              # turns dropout off
    right = sum((model(xb).argmax(1) == yb).sum().item() for xb, yb in loader)
    return right / len(loader.dataset)
```

Keras hides the loop, and PyTorch shows it. When something goes wrong, seeing it helps. When nothing goes wrong, hiding it is pleasant.

Two lines are forgotten constantly: `model.eval()` before testing, and `optimizer.zero_grad()` before each step. Without the second, gradients pile up from earlier batches.

## Saving your work

In PyTorch, save the weights with `torch.save(model.state_dict(), "digits.pt")`. In Keras, use `model.save("digits.keras")`. Write next to the file which data, code version and settings produced it. An unlabelled model file is almost worthless a month later.

## Try it

Train the digit classifier in one of the two frameworks. Look at 20 images that it gets wrong: would you have got them right? Then write a digit yourself, photograph it, shrink it to 28 x 28 with light ink on a dark background and test it. It will often fail. What is different about your picture?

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

## Sliding a filter by hand

```python
import numpy as np
image = np.array([[0, 0, 9, 9],
                  [0, 0, 9, 9],
                  [0, 0, 9, 9],
                  [0, 0, 9, 9]])
edge = np.array([[-1, 1],
                 [-1, 1]])           # dark on the left, bright on the right

out = np.array([[(image[r:r+2, c:c+2] * edge).sum() for c in range(3)]
                for r in range(3)])
print(out)      # [[0 18 0] [0 18 0] [0 18 0]]
```

The large number appears exactly where dark meets bright. This filter is a detector for vertical edges. A CNN begins with random filters and learns which ones are useful.

## Making a small photo collection work

You have 60 photos of healthy leaves and 60 of diseased ones. A sensible plan:

1. Keep 24 photos aside for testing, from **different farms**.
2. Load a network trained on a large set of photos and replace only its last layer.
3. Train that layer. Then, perhaps, unlock the last few layers with a very small learning rate.
4. Use flips, crops and brightness changes.
5. Look at every mistake.

In step 5 you may find that all the diseased leaves were photographed on a white table. The network has learned to detect tables. Take new photos of both kinds in the same places.

## Try it

Change the filter in the code so that it finds horizontal edges, and test it on an image with a bright bottom half. Then collect 40 photos of two kinds of object with your phone and train a classifier with transfer learning, in Colab. Test it on photos taken by someone else. By how much did the score fall, and why?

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

## Beating the simple rule first

```python
import numpy as np
rng = np.random.default_rng(0)
days = np.arange(140)
sales = 100 + 60 * (days % 7 == 4) + 0.2 * days + rng.normal(0, 5, 140)

test = days[-28:]
last_week = sales[test - 7]                                       # same weekday
average = np.array([sales[t - 7:t].mean() for t in test])         # last 7 days
mae = lambda p: np.abs(p - sales[test]).mean().round(1)
print("same day last week", mae(last_week))
print("average of 7 days ", mae(average))
```

"The same day last week" wins easily, because it knows about the busy day. Any network you build must beat that number on the same 28 days. If it cannot, use the rule. It never needs training, and anyone can explain it.

## Preparing a sequence

An LSTM needs windows: 14 days in, the next day out.

```python
window = 14
X = np.array([sales[i:i + window] for i in range(len(sales) - window)])
y = sales[window:]
print(X.shape, y.shape)          # (126, 14) (126,)
```

Split these **by time**, never at random. Otherwise, days from the test period will appear inside the training windows. Scale with values from the training period only.

## Try it

Find a daily series, such as an exchange rate, a temperature or your own step count. Calculate the error of three simple rules: same as yesterday, same day last week and the average of the last week. Then fit a gradient boosting model on the last 14 values and compare. Which one would you use, and what would persuade you to try an LSTM?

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

## Watching attention choose

```python
import numpy as np

def attention(Q, K, V):
    scores = Q @ K.T / np.sqrt(K.shape[-1])
    w = np.exp(scores - scores.max(-1, keepdims=True))
    w /= w.sum(-1, keepdims=True)
    return w @ V, w

words = ["Amaka", "pot", "fire", "cold"]
K = np.array([[1., 0, 0], [0, 1, 1], [0, 1, 0], [0, 0, 2]])
V = np.eye(4)
query_it = np.array([[0., 2, 2]])        # "it" looks for a thing that has a temperature

_, w = attention(query_it, K, V)
for word, share in zip(words, w[0]):
    print(f"{word:6}{share:.2f}")
```

These vectors are invented so that you can follow the sum. "pot" and "cold" receive the most attention, and "Amaka" almost none. In a real model, nobody writes the vectors. They are learned, and different heads look for different kinds of relationship.

## Words in order

Attention by itself does not know which word came first. "The dog bit the man" and "The man bit the dog" would look the same. So transformers add information about **position** to each token.

When a model writes, it must also not look at words it has not yet produced. A **mask** hides everything to the right.

## Try it

Change the query so that "it" attends mostly to "fire". Then make the vectors ten times larger and see what happens to the shares. Remove the division by the square root and compare again. Finally, write a sentence in which "it" could mean two things, and ask two different models what it refers to. Do they agree?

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

# How Large Language Models Work
A **large language model (LLM)** is a neural network trained to predict the next piece of text. That simple goal, at huge scale, produces something that can explain, translate and write code.

Training happens in stages:

* **Pretraining**: the model reads an enormous amount of text and learns to predict what comes next. It picks up grammar, facts and patterns of reasoning
* **Instruction tuning**: it learns from examples of questions with good answers
* **Learning from feedback**: people, or other models, compare answers, and it learns to prefer the better ones. Some are also trained on problems with checkable answers, such as maths and code

To write, the model gives every possible next **token** a probability, picks one, adds it and repeats. **Temperature** controls how adventurous the choice is: low for steady answers, higher for variety.

So it stores patterns, not documents. It can state something false in a confident voice, and it knows nothing after its training date unless you supply it.

For a data scientist this means: measure an LLM like any model. Hold out examples, pick a metric, and compare with a simple method first.

## A tiny language model

Count which word follows which, and you have the simplest possible version:

```python
import random
from collections import Counter, defaultdict

text = ("the rain fell and the market closed and the rain stopped "
        "and the market opened and the traders came back").split()

follows = defaultdict(Counter)
for a, b in zip(text, text[1:]):
    follows[a][b] += 1

print(follows["the"])          # rain 2, market 2, traders 1

random.seed(3)
word, out = "the", ["the"]
for _ in range(10):
    if not follows[word]:
        break
    options = follows[word]
    word = random.choices(list(options), weights=options.values())[0]
    out.append(word)
print(" ".join(out))
```

It produces sentences that nobody wrote. It also has no idea whether the market really opened. A large model looks at thousands of tokens instead of one word and has learned far richer patterns, but it still picks the next token by probability. That is why it can sound right and be wrong.

## Evaluating one like a scientist

Suppose you want an LLM to sort customer messages. Label 200 yourself. Compare three things: always choosing the commonest label, a simple model (word counts with logistic regression) and the LLM. Record accuracy by label, cost and time for each. Sometimes the simple model wins on everything except the rare labels, and you use both.

## Try it

Run the tiny model on a longer text of your own, such as a page of a story, and generate three sentences. Then change it so that it looks at the last **two** words. What gets better, and what gets worse? Write three sentences that explain temperature to someone, using your own model as the example.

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

## The simplest thing that works

A nightly script is enough for many useful models:

```python
import datetime as dt, json, pathlib
import joblib, pandas as pd

def score(orders: pd.DataFrame, model, version: str) -> pd.DataFrame:
    out = orders[["order_id"]].copy()
    out["p_late"] = model.predict_proba(orders[model.feature_names_in_])[:, 1]
    out["model_version"] = version
    out["scored_at"] = dt.datetime.now(dt.timezone.utc)
    return out

def check(orders: pd.DataFrame, seen: dict):
    new = set(orders["city"]) - set(seen["cities"])
    if new:
        print("WARNING new cities:", new)
    if not 0.5 < len(orders) / seen["usual_rows"] < 2:
        raise SystemExit(f"Unusual number of orders: {len(orders)}")
```

`check` runs before `score`. It warns about small surprises and stops for large ones. The version and the time are saved with every prediction, so that in three months you can say which model decided what.

## Knowing whether it still works

The truth arrives later: an order predicted late today is known to be late or not on Friday. Join the two tables every week and calculate recall again. Draw it on a chart with a line at the level you promised. When it falls below the line for two weeks, retrain, or return to the simple rule while you investigate.

## Try it

Take a model you have trained and turn it into a script that reads a file and writes predictions with a version and a time. Add two checks on the input. Then break the input in three ways: a missing column, a new category and an empty file. For each, does your script fail clearly, warn, or quietly produce nonsense?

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

## Measuring by group

```python
import pandas as pd

d = pd.DataFrame({
    "group":    ["X"] * 6 + ["Y"] * 6,
    "repaid":   [1, 1, 1, 1, 0, 0,  1, 1, 1, 1, 0, 0],   # what really happened
    "approved": [1, 1, 1, 1, 0, 1,  1, 1, 0, 0, 0, 0],   # what the model said
})
good = d[d["repaid"] == 1]
print("approved     ", d.groupby("group")["approved"].mean().round(2).to_dict())
print("good refused ", (1 - good.groupby("group")["approved"].mean()).to_dict())
```

The two groups repay equally well. Yet in group X every good customer is approved, and in group Y half of them are refused. If you had looked only at overall accuracy, 9 of 12, you would have seen nothing wrong.

Always print the size of each group as well. With six people, one decision changes everything. Small groups need more data before you draw conclusions, and that lack of data is itself a finding.

## What would you change?

Possible causes include past decisions that refused group Y, features that stand in for the group, and too few examples. Possible responses are better data, removing a doubtful feature, a human review of refusals, or not using the model for this. Write down which you chose, who decided and who disagreed.

## Try it

Take a public dataset with a group column, train a simple model and print accuracy, approval rate and the share of good cases refused, for each group. Find the largest gap. Suggest two possible causes and how you would check each. Then describe, in the voice of a person who was wrongly refused, what they would need in order to challenge the decision.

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

## A letter somebody can use

A model refuses a loan. SHAP says: debt ratio +0.31, months in job +0.12, age of account +0.05. For the customer, that is noise. Translate it:

*We could not approve ₦500,000 today. The main reason is that your current repayments take up more than half of your income. If they fell below 40 percent, or if you asked for up to ₦300,000, the answer would probably change. You can ask for a person to look at your case on 0800 000 0000.*

It gives the main reason, something the person can do and a way to object. Check that the advice is **true** by running those numbers through the model before you print them.

## A model card on half a page

```
Name        Loan screening v3, June 2026
For         first sorting of loans up to ₦1 million
Not for     business loans, or refusing without a person
Data        42,000 loans, 2021 to 2025; few from rural areas
Results     recall of bad loans 0.78; for women 0.77, men 0.79;
            for customers under 25 only 0.61
Limits      unreliable for people with no bank history
Owner       Bola Ade; reviewed every six months
```

The line about people under 25 will be uncomfortable to publish. That is exactly why it belongs there.

## Try it

Write a model card for a model you have built, with results for at least two groups. Then pick one prediction and explain it to a friend in under 60 words, without technical terms. Ask them what they would do next if it were about them. If they do not know, rewrite it.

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

## How few details identify a person

```python
import pandas as pd
d = pd.DataFrame({
    "birth_year": [1990, 1990, 1985, 1961, 1990, 1985],
    "sex":        ["F", "F", "M", "F", "M", "M"],
    "town":       ["Ikeja", "Ikeja", "Aba", "Aba", "Ikeja", "Aba"],
    "illness":    ["flu", "asthma", "flu", "HIV", "flu", "malaria"],
})
size = d.groupby(["birth_year", "sex", "town"])["illness"].transform("size")
print(d[size == 1])
```

There are no names in this table. Yet anyone who knows one woman in Aba born in 1961 now knows her diagnosis. A common rule, **k-anonymity**, says that every combination must be shared by at least k people, for example five.

To get there, make the details coarser: ten-year age bands, regions instead of towns. Remove rows that are still unique. If everyone in a group has the same illness, even k-anonymity fails, because membership gives the answer away.

## Questions before you collect

1. What decision needs this item?
2. Would a band, a yes or no, or a count do as well?
3. Who can see it, and how would we know if they looked?
4. On what date will we delete it, and who will do that?

## Try it

Take a table about people, real or invented, and find the rows that are unique on three ordinary columns. Make the columns coarser until every combination has at least five people. What did you lose for the analysis? Then write a notice of four sentences that tells people honestly what you collect, and why.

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

## Thinking a project through

A state wants a system that reads chest X-rays in rural clinics.

* **Who gains?** Patients who now wait three weeks for a specialist.
* **Who might be harmed?** People with diseases that were rare in the training images, which came from another continent.
* **Who does the hidden work?** Local radiographers, who will be asked to label images on top of their normal duties. Are they paid for it?
* **What happens when it is wrong?** If it says "normal", does anybody look again?
* **What happens when the power is off?** Does the clinic still know how to work without it?
* **What else could it be used for?** Could an insurer ask for the results?

None of these questions means "do not do it". Each changes the design: test it on local images first, pay for labelling, have a person read a share of the "normal" results, and write into the contract who may use the data.

## Avoiding two easy positions

"AI will destroy everything" and "AI will solve everything" have something in common: neither requires you to look closely. Ask about a particular system, in a particular place, for particular people. Look for evidence a year later, and not only for the announcement.

## Try it

Choose an AI system that is used, or planned, in your country. Answer the six questions above, using at least two sources, one of them critical. Interview one person whose work it touches. Then write a one-page recommendation: go ahead, change something or stop. State the evidence that would make you change your mind.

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

## Sorting four systems

Using the EU's risk levels as a way of thinking:

```
System                                   Level        First duties
Ranks job applicants                     High         test by group, records,
                                                      a person in charge
Chatbot for opening hours                Limited      say that it is a bot
Suggests songs                           Minimal      ordinary good practice
Scores citizens on "good behaviour"      Unacceptable do not build it
```

Now look at the chatbot again. The company adds "and it can decide on your refund". For a small refund, that is probably still limited. If it decides who may have **credit**, it moves to high. The level belongs to the **use**, not to the technology, so check again whenever the use changes.

## One folder that answers most questions

Whatever the law, people will ask similar things. Keep these in one place from the first day:

* the purpose, and who approved it
* where the data came from, and your right to use it
* test results, by group, with dates
* who can stop it, and how
* complaints, and what you did about them
* each version, and what changed

Collecting this as you go takes minutes. Rebuilding it for an inspector takes weeks, and looks like what it is.

## Try it

List five AI systems you meet in a normal month and assign each a level, with a reason. For the highest, write the duties you would expect. Then find your own country's current data protection law or AI strategy, on an official site, and note its date and one duty that applies to a project of yours. What would you need to ask a lawyer?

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
