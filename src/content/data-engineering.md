# What a Data Engineer Does
Analysts and AI systems need data that is complete, correct and on time. A **data engineer** builds the systems that make that happen.

Imagine a chain of 40 pharmacies. Sales sit in each shop's till system, stock in a spreadsheet, payments with a card processor. The owner asks: "Which medicines ran out last week, and what did it cost us?" Someone has to bring those sources together every night, fix the differences and store the result where it can be queried. That is the job.

The path data takes is a **pipeline**:

* **Extract** from apps, files and APIs
* **Load** it into storage
* **Transform** it into clean, joined tables
* **Serve** it to dashboards, reports and models

Data engineers use SQL and Python every day, plus tools for scheduling, storage and testing. They work closely with analysts, who know what questions matter.

The work has grown with AI. A chatbot that reads out-of-date stock levels is worse than none, so companies need reliable pipelines first.

## Walking through the pharmacy question

The owner's question sounds simple: which medicines ran out, and what did it cost? Look at what has to be true before anyone can answer it.

* Every till must have sent its sales, including the shop whose internet was down on Tuesday.
* "Paracetamol 500mg", "PCM 500" and "Para 500 tab" must be recognised as one product.
* "Ran out" needs a definition. Zero in stock at closing time? For how many hours?
* The cost is a guess at sales that never happened, based on a normal day.

Only the first two are technical. The other two need a conversation with the owner. Data engineers who ask these questions early build things that get used.

## Who does what

* The **data engineer** makes the data arrive, clean and on time.
* The **data analyst** answers questions with it and explains the result.
* The **data scientist** builds predictions from it.
* The **analytics engineer** sits between the first two and models the clean tables.

In a small company, one person may be all four.

## Try it

Choose a business you know and write one question its owner would love to answer every Monday. List where each piece of data lives now, who types it, two ways it could be wrong and one word that needs a definition. Then draw the path from the sources to the answer using extract, load, transform and serve.

? What is a data pipeline?
+ The path that moves and prepares data for use
- A network cable
- A type of chart
! It extracts, loads, transforms and serves data.
? Which two languages does a data engineer use most?
+ SQL and Python
- HTML and CSS
- Swift and Kotlin
! SQL shapes data in tables; Python connects everything else.
? Why has AI increased demand for data engineers?
+ AI tools need reliable, current data
- AI has replaced databases
- AI only works with spreadsheets
! Poor data in means poor answers out.

# Databases, Warehouses and Lakehouses
Different storage suits different work.

* A **transactional database** such as PostgreSQL runs your app. It is quick at reading or changing one order at a time.
* A **data warehouse** such as BigQuery, Snowflake or Redshift answers big questions: total sales by city over three years.
* A **data lake** is cheap file storage, such as Amazon S3, that holds anything: tables, logs, images.
* A **lakehouse** adds warehouse features, such as safe updates and history, to files in a lake.

The key difference is layout. A transactional database stores data by **row**, so one whole order is together. A warehouse stores by **column**, so adding up `amount` reads only that column and skips the rest.

Do not run heavy reports on the database behind your app. One big query can slow every customer down. Copy the data out and query the copy.

You may not need any of the big names yet. For a few gigabytes, DuckDB on one laptop is quick, free and enough.

## Why columns are quicker for reports

Imagine a table of 10 million orders with 40 columns. You want the total of `amount`.

Stored by row, the database reads past every name, address and note in order to reach each amount. Stored by column, all the amounts sit together. It reads one fortieth of the table, and similar values next to each other also compress well. The same question can take minutes in one and under a second in the other.

Now change one customer's address. By row, that is one place. By column, it means rewriting part of a file. Neither design is better; they are built for opposite jobs.

## Choosing for a real company

* A shop with one branch and a small app: PostgreSQL alone is enough.
* Ten branches with weekly reports: PostgreSQL for the app, plus a nightly copy in DuckDB or a small warehouse.
* A national chain with images, logs and several teams: files in a lake with an open table format, read by more than one engine.

Start with the simplest one that answers today's questions. Moving up later is ordinary work. Running a big platform that nobody needs is a cost every single month.

## Try it

Make a table with three columns: job, read or write, and storage. Fill it in for: taking an order, showing a customer their last five orders, total sales by city for three years, keeping scanned receipts, and finding which products are bought together. Choose a type of storage for each and explain one of your choices in two sentences.

? Which suits "total sales by city for three years"?
+ A data warehouse
- A transactional database under heavy use
- An image folder
! Warehouses are built for large sums across many rows.
? Why is column storage fast for totals?
+ It reads only the columns the query needs
- It stores less than one row
- It has no tables
! The other columns are skipped.
? What does a lakehouse add to a data lake?
+ Warehouse features such as safe updates and history
- A physical building
- Faster internet
! It keeps cheap file storage underneath.

# File Formats: CSV, JSON and Parquet
The format you store data in decides how fast and how safe it is to read.

**CSV** is plain text. Everyone can open it, but it has no types: is `0803` a number or a phone number? A comma inside a name can break a row.

**JSON** handles nested data, such as an order with several items. APIs use it. It repeats every field name in every record, so files get large.

**Parquet** stores data by column, with types, and compresses well. It is the usual choice for analysis. You cannot read it in a text editor.

```python
import duckdb

duckdb.sql("""
    COPY (SELECT * FROM 'sales.csv')
    TO 'sales.parquet' (FORMAT parquet)
""")
duckdb.sql("SELECT city, sum(amount) FROM 'sales.parquet' GROUP BY city").show()
```

A good habit: keep the raw file exactly as it arrived, then write a Parquet copy to work from. If you find a mistake in your cleaning step, you can start again from the original.

Avoid thousands of tiny files. Opening each one costs time, so aim for files of roughly 100 MB to 1 GB.

## Measuring the difference yourself

This makes a million rows and saves them both ways:

```python
import duckdb, os

duckdb.sql("""
    COPY (
        SELECT range AS id,
               ['Lagos','Kano','Aba'][1 + range % 3] AS city,
               (range * 37) % 5000 AS amount
        FROM range(1000000)
    ) TO 'big.csv' (HEADER)
""")
duckdb.sql("COPY (FROM 'big.csv') TO 'big.parquet' (FORMAT parquet)")

for name in ("big.csv", "big.parquet"):
    print(name, round(os.path.getsize(name) / 1e6, 1), "MB")
```

The Parquet file is about a third of the size. It also remembers that `amount` is a whole number, so the next program does not have to guess.

## The leading zero, and other CSV accidents

A phone number such as `08031234567` read as a number becomes `8031234567`, and the zero is gone for good. Dates such as `03/04/2026` can be read as March or April. An empty field may mean zero, unknown or "not asked". When you read a CSV, state the types yourself instead of trusting the guess:

```python
duckdb.sql("""
    SELECT * FROM read_csv('customers.csv',
        types = {'phone': 'VARCHAR', 'joined': 'DATE'})
""")
```

## Try it

Make a small CSV by hand with a phone number, a name that contains a comma and a missing price. Read it with no options and look at the types. Fix the reading step until every value is right. Then save it as Parquet, read it back and confirm that the zero and the comma are still there.

? Which format keeps column types and compresses well?
+ Parquet
- CSV
- Plain text
! It is made for analysis.
? What happened if phone number 08031234567 became 8031234567?
+ It was read as a number and lost its zero
- The phone was switched off
- Parquet deleted it
! CSV has no types, so tools guess.
? Why keep the raw file?
+ You can redo the cleaning if you find a mistake
- It is prettier
- The law requires CSV
! Never overwrite your only copy.

# Fast Local Analysis with DuckDB
**DuckDB** is an analytical database that runs inside your program. There is no server to install. It reads CSV, JSON and Parquet files directly and handles data larger than your laptop's memory.

```bash
pip install duckdb
```

```python
import duckdb

con = duckdb.connect("shop.duckdb")
con.sql("""
    CREATE OR REPLACE TABLE sales AS
    SELECT * FROM read_csv('raw/sales_*.csv', filename = true)
""")
con.sql("""
    SELECT city, count(*) AS orders, round(avg(amount)) AS average
    FROM sales GROUP BY city ORDER BY orders DESC
""").show()
```

`sales_*.csv` reads every matching file as one table, and `filename = true` adds a column showing where each row came from.

`.df()` turns a result into a pandas table, and DuckDB can query a pandas table by its variable name.

Use it to explore files, to build small pipelines and to test SQL without paying for a warehouse. It is not made for many people writing at once, so it does not replace PostgreSQL behind an app.

## Getting to know a new file in five queries

Before you build anything, look:

```sql
DESCRIBE SELECT * FROM 'sales.csv';          -- columns and types
SUMMARIZE SELECT * FROM 'sales.csv';         -- min, max, nulls, average
SELECT count(*), count(DISTINCT id) FROM 'sales.csv';
SELECT city, count(*) FROM 'sales.csv' GROUP BY 1 ORDER BY 2 DESC;
SELECT * FROM 'sales.csv' ORDER BY amount DESC LIMIT 5;
```

Each one can surprise you. The third shows whether ids repeat. The fourth often shows "Lagos", "lagos" and "Lagos " as three cities. The last shows the ₦9,999,999 that somebody typed to test the till.

## Cleaning as you load

```sql
CREATE OR REPLACE TABLE clean_sales AS
SELECT DISTINCT
       id,
       trim(upper(city)) AS city,
       CAST(amount AS DECIMAL(12, 2)) AS amount
FROM read_csv('sales.csv')
WHERE amount > 0;
```

Write down how many rows you started with and how many are left. If 3 percent disappeared, find out why before you tell anyone the total.

Keep the SQL in a file rather than typing it into a window. Next month, when a new file arrives, you will run it again.

## Try it

Download an open dataset or export your own bank or sales records. Run the five queries and write down three surprises. Build a clean table, and compare the row counts and the totals before and after. Save the whole thing as one `.sql` file that a colleague could run from start to finish.

? What does DuckDB need to run?
+ Nothing beyond the library
- A dedicated server
- A cloud account
! It runs inside your Python program.
? What does `read_csv('raw/sales_*.csv')` do?
+ Reads all matching files as one table
- Reads only the first file
- Deletes old files
! The star matches any text in the name.
? When is DuckDB the wrong choice?
+ As the database for an app with many writers
- For exploring a folder of CSV files
- For testing SQL
! Use a transactional database such as PostgreSQL there.

# SQL Joins and Window Functions
Two SQL skills cover most data work: joining tables and **window functions**.

A `LEFT JOIN` keeps every row on the left, even with no match. Use it to find what is missing:

```sql
SELECT p.name
FROM products p
LEFT JOIN sales s ON s.product_id = p.id
WHERE s.id IS NULL;      -- products never sold
```

A window function calculates across related rows without squashing them into one:

```sql
SELECT shop, day, amount,
       sum(amount) OVER (PARTITION BY shop ORDER BY day) AS running_total,
       amount - lag(amount) OVER (PARTITION BY shop ORDER BY day) AS change
FROM daily_sales;
```

`PARTITION BY` restarts the sum for each shop. `lag` reads the row before.

A common need is the newest record for each customer:

```sql
SELECT * FROM (
  SELECT *, row_number() OVER (PARTITION BY customer_id ORDER BY updated_at DESC) AS n
  FROM customers
) t WHERE n = 1;
```

Check the row count before and after a join. If 1,000 orders become 1,340, one side had duplicates and your totals are now wrong.

## How a join doubles your money

```sql
-- orders: 1 row, id 7, amount 5000
-- payments: 2 rows for order 7 (a deposit and a balance)
SELECT sum(o.amount)
FROM orders o JOIN payments p ON p.order_id = o.id;   -- 10000
```

The order matched two payments, so it appears twice, and the total is wrong. The query runs without any complaint. To fix it, reduce the payments to one row per order **before** joining:

```sql
SELECT sum(o.amount), sum(p.paid)
FROM orders o
LEFT JOIN (
  SELECT order_id, sum(amount) AS paid
  FROM payments GROUP BY order_id
) p ON p.order_id = o.id;
```

## Reading a window function aloud

Say `sum(amount) OVER (PARTITION BY shop ORDER BY day)` as: "for each shop, going day by day, add up the amounts so far". If you cannot say it in a sentence, you are not ready to trust it.

`rank`, `lag`, `lead`, `row_number` and moving averages all follow the same pattern. For a seven-row average, add a frame: `avg(amount) OVER (PARTITION BY shop ORDER BY day ROWS 6 PRECEDING)`.

## Try it

Create two small tables, `orders` and `payments`, where one order has two payments and one has none. Produce the wrong total on purpose, then the right one. Next, list the orders that have not been fully paid. Finally, use a window function to show each customer's orders numbered from first to last, with the days since the previous one.

? Which join helps to find products with no sales?
+ `LEFT JOIN` with a check for `NULL`
- `INNER JOIN`
- No join can
! An inner join drops the rows you are looking for.
? What does `PARTITION BY shop` do in a window function?
+ Restarts the calculation for each shop
- Deletes other shops
- Sorts the shops by name
! Each shop gets its own running total.
? 1,000 orders become 1,340 rows after a join. What is likely?
+ Duplicates in the joined table
- The database is faster
- New customers arrived
! Compare row counts around every join.

# Data Modelling: Facts and Dimensions
Raw app tables are awkward to analyse. A **star schema** reshapes them so questions are easy to write.

* A **fact table** records events: one row per item sold, with numbers such as quantity and amount
* **Dimension tables** describe things: products, shops, customers, dates

```sql
SELECT d.month, s.city, sum(f.amount) AS sales
FROM fact_sales f
JOIN dim_date d ON d.date_id = f.date_id
JOIN dim_shop s ON s.shop_id = f.shop_id
GROUP BY d.month, s.city;
```

First decide the **grain**: what does one row mean? "One product on one receipt" is clear. If some rows are items and others are whole receipts, every total will be wrong.

Descriptions change. If a shop moves from Ibadan to Lagos, were last year's sales in Lagos? Usually not. A **type 2** dimension keeps both versions with start and end dates, so old sales stay with the old city.

Use names people already use. If the business says "outlet", do not call it "location_entity".

## Building a star for the pharmacies

Start with the questions, not the tables. Managers ask about sales by month, city, product type and shop. So:

```sql
CREATE TABLE dim_shop (
  shop_key   INTEGER PRIMARY KEY,
  shop_id    TEXT,
  name       TEXT,
  city       TEXT,
  valid_from DATE,
  valid_to   DATE          -- NULL means current
);

CREATE TABLE fact_sales (
  date_id     INTEGER,
  shop_key    INTEGER REFERENCES dim_shop,
  product_key INTEGER,
  quantity    INTEGER,
  amount      DECIMAL(12, 2)
);                          -- one row per product per receipt
```

When shop S14 moves from Ibadan to Lagos on 1 June, you close the old row and add a new one with a new `shop_key`. May's sales point to the old key and June's to the new one. Nothing in the history changes.

## Can this number be added up?

Quantity and amount can be added across days, shops and products. Stock levels cannot: 50 boxes on Monday and 50 on Tuesday are not 100 boxes. Averages and percentages cannot be added either, so store the parts (sales and visitors) and calculate the rate at the end.

## Try it

Choose a school, clinic or shop. Write five questions its managers ask. Decide the grain of one fact table in a single sentence, then list its numbers and its dimensions. Mark each number "can be added" or "cannot". Now check each question: can your star answer it without another table?

? What goes in a fact table?
+ Events with numbers, such as items sold
- Descriptions of each shop
- Passwords
! Dimensions describe; facts measure.
? What is the grain of a table?
+ What exactly one row stands for
- Its size on disk
- The number of columns
! Decide it before anything else.
? Why keep the old version when a shop moves city?
+ So past sales stay with the right city
- To use more storage
- Databases cannot update
! This is called a type 2 dimension.

# Extracting Data from APIs
Much useful data sits behind an API, handed out one page at a time.

```python
import httpx, time

def fetch_orders(since):
    params = {"updated_after": since, "limit": 100}
    with httpx.Client(base_url=API, headers=HEADERS, timeout=30) as client:
        while True:
            r = client.get("/orders", params=params)
            if r.status_code == 429:
                time.sleep(int(r.headers.get("Retry-After", 5)))
                continue
            r.raise_for_status()
            page = r.json()
            yield from page["items"]
            if not page.get("next_cursor"):
                return
            params["cursor"] = page["next_cursor"]
```

Three things to notice:

* It follows the cursor until there are no more pages
* It waits when the API says "too many requests"
* It asks only for records changed `since` last time

That last idea is **incremental loading**. Reading everything every night works for 1,000 rows and fails for 10 million.

Save the raw replies before you change anything. If your code has a bug, you can fix it without calling the API again.

Go back a little further than the last run, for example one hour. Records sometimes arrive late.

## Remembering where you stopped

Incremental loading needs a **bookmark**: the time of the newest record you saved. Keep it somewhere safe, and move it only after the data is safely stored.

```python
from datetime import datetime, timedelta
import json, pathlib

STATE = pathlib.Path("state.json")

def load_bookmark():
    if STATE.exists():
        return datetime.fromisoformat(json.loads(STATE.read_text())["since"])
    return datetime(2026, 1, 1)

def run(fetch, save):
    since = load_bookmark()
    rows = list(fetch((since - timedelta(hours=1)).isoformat()))
    if not rows:
        return 0
    save(rows)                                  # first the data
    newest = max(r["updated_at"] for r in rows)
    STATE.write_text(json.dumps({"since": newest}))   # then the bookmark
    return len(rows)
```

If you moved the bookmark first and the save then failed, those records would be skipped forever, and nothing would tell you. In this order, the worst that can happen is that you fetch some rows twice, and the next lesson makes that harmless.

## Being a polite guest

Read the API's documentation for its limits. Identify your program, ask only for the fields you need, and run at quiet times. Store the key in an environment variable, never in the code or the saved replies.

## Try it

Choose a free public API with pages. Write a function that collects every page and saves each raw reply in a dated folder. Run it twice. Then add a bookmark and prove that the second run fetches much less. What does your program do when the network drops on page 3?

? What is incremental loading?
+ Fetching only what changed since last time
- Loading everything again each night
- Typing records in by hand
! It keeps runs short as data grows.
? What does status 429 tell your code?
+ Slow down and try again later
- The data is finished
- Your password expired
! Respect the `Retry-After` header if it is there.
? Why save raw replies first?
+ You can process them again without another call
- APIs demand it
- Raw data is cleaner
! It protects you from your own mistakes.

# Pipelines That Are Safe to Run Twice
Pipelines fail halfway: the network drops, a disk fills, someone restarts the server. Then you run them again. If the second run doubles yesterday's sales, you have a problem.

A pipeline is **idempotent** when running it twice gives the same result as running it once. Two common ways:

**Replace the day.**

```sql
BEGIN;
DELETE FROM daily_sales WHERE day = '2026-05-12';
INSERT INTO daily_sales
SELECT day, shop, sum(amount) FROM raw_sales
WHERE day = '2026-05-12' GROUP BY day, shop;
COMMIT;
```

**Update or insert by key.**

```sql
INSERT INTO orders (id, status, updated_at)
VALUES (2291, 'paid', now())
ON CONFLICT (id) DO UPDATE
SET status = excluded.status, updated_at = excluded.updated_at;
```

The `BEGIN` and `COMMIT` make it all or nothing, so nobody sees an empty day in between.

Pass the date in as a setting. Never use "today" inside the code. Then you can rerun any past day, called a **backfill**, with the same code.

## Proving it with a test

Do not hope that a pipeline is idempotent. Check it:

```python
import duckdb
con = duckdb.connect()
con.sql("CREATE TABLE raw_sales (day DATE, shop TEXT, amount INT)")
con.sql("INSERT INTO raw_sales VALUES ('2026-05-12','A',500),('2026-05-12','A',300)")
con.sql("CREATE TABLE daily_sales (day DATE, shop TEXT, total INT)")

def load(day):
    con.execute("BEGIN")
    con.execute("DELETE FROM daily_sales WHERE day = ?", [day])
    con.execute("""INSERT INTO daily_sales
        SELECT day, shop, sum(amount) FROM raw_sales
        WHERE day = ? GROUP BY day, shop""", [day])
    con.execute("COMMIT")

load("2026-05-12")
first = con.sql("FROM daily_sales").fetchall()
load("2026-05-12")
assert con.sql("FROM daily_sales").fetchall() == first
```

Take out the `DELETE` line and the check fails at once. A test like this takes five minutes to write and saves a very embarrassing Monday.

## Things that are easy to forget

* **Emails and payments** cannot be deleted and sent again. Record what was sent, and look before sending.
* **Files** should be written under a temporary name and renamed when complete, so that nobody reads half a file.
* **Two runs at once** can still collide. Allow only one run per day at a time.

## Try it

Write a pipeline of three steps for one day of data. Run it twice and compare the results. Then stop it in the middle, by raising an error after step 2, and run it again. Is the final table right? Finally, use a loop to backfill seven past days without changing the code.

? What does idempotent mean here?
+ Running twice gives the same result as once
- Running very fast
- Running only once a year
! Reruns are normal, so make them safe.
? Why wrap the delete and insert in a transaction?
+ So both happen or neither does
- To make SQL shorter
- To delete more rows
! Otherwise a failure could leave the day empty.
? Why pass the date in as a setting?
+ So any past day can be run again
- Dates are secret
- Computers have no clock
! Running old dates again is called a backfill.

# Transforming Data with dbt
**dbt** lets you build tables from `SELECT` statements kept in files. It works out the order, creates the tables in your warehouse and tests them.

```sql
-- models/daily_sales.sql
select
    cast(sold_at as date) as day,
    shop_id,
    sum(amount) as sales
from {{ ref('stg_sales') }}
group by 1, 2
```

`ref('stg_sales')` points to another model. From these links dbt knows what to build first, and can draw a map from raw data to final report.

Add tests beside the model:

```yaml
models:
  - name: daily_sales
    columns:
      - name: shop_id
        data_tests: [not_null]
```

Then run everything:

```bash
dbt build
```

A common layout has three layers: **staging** (rename and fix types, one per source), **intermediate** (joins and rules) and **marts** (what people use).

The gain is not the SQL. It is that your logic is in Git, reviewed, tested and written once, instead of copied into six dashboards.

## The three layers in one small example

A **staging** model tidies one source and does nothing else:

```sql
-- models/staging/stg_sales.sql
select
    id as sale_id,
    trim(shop) as shop_id,
    cast(sold_at as timestamp) as sold_at,
    cast(amount as decimal(12, 2)) as amount
from {{ source('till', 'raw_sales') }}
where amount is not null
```

An **intermediate** model joins it with returns. A **mart** adds it up by day for managers. When the till company renames `sold_at`, you change one line in one staging file and everything after it still works. If ten dashboards read the raw table directly, you would be repairing ten dashboards.

## Useful commands

* `dbt run --select daily_sales` builds only that model.
* `dbt run --select +daily_sales` builds it and everything it depends on.
* `dbt test` runs the checks only.
* `dbt docs generate` creates pages with descriptions and the map of dependencies.

Write a description for each mart column. "sales: amount in naira, after returns, including VAT" will answer the same question fifty times for you.

## Try it

Install dbt with the DuckDB adapter (`pip install dbt-duckdb`) and start a project. Load a small CSV as a seed, write one staging model and one mart, and add two tests. Put a duplicate or an empty value into the CSV and run `dbt build`. Read the failure carefully: could a colleague understand it and find the bad row?

? What is a dbt model?
+ A `SELECT` statement in a file that becomes a table or view
- A person in an advert
- A trained neural network
! dbt creates the table for you.
? What does `ref()` give dbt?
+ The links between models, so it knows the order
- A password
- A chart colour
! The same links produce the lineage map.
? Where should a rule such as "exclude refunds" live?
+ Once, in a model
- In every dashboard
- In an email
! One place means one answer.

# Data Quality Tests and Contracts
A pipeline can finish without errors and still deliver rubbish. Test the data as well as the code.

Checks that catch most problems:

* **Fresh**: is the newest row from today?
* **Volume**: is the count close to normal, or did 40 shops become 3?
* **Unique**: is each order id there once?
* **Complete**: are important columns filled in?
* **Valid**: is every amount above zero and every state a real one?

```sql
-- returns rows only if something is wrong
SELECT order_id, count(*) FROM orders
GROUP BY order_id HAVING count(*) > 1;
```

Decide what each failure does. A wrong total should stop the pipeline. A few missing phone numbers should send a warning.

A **data contract** is an agreement with the team that produces the data: these columns, these types, this fresh, and tell us before you change it. Many breakages come from someone renaming a column without knowing that anyone used it.

When a report is wrong, say so quickly. People forgive a late report. They stop using one they cannot trust.

## A check that knows what normal looks like

A fixed limit such as "more than 1,000 rows" goes out of date. Compare with recent days instead:

```sql
WITH counts AS (
  SELECT day, count(*) AS n FROM sales GROUP BY day
), recent AS (
  SELECT avg(n) AS usual FROM counts
  WHERE day BETWEEN DATE '2026-05-05' AND DATE '2026-05-11'
)
SELECT c.day, c.n, r.usual
FROM counts c, recent r
WHERE c.day = DATE '2026-05-12'
  AND c.n < 0.5 * r.usual;      -- returns a row only if something is wrong
```

It stays silent on a normal day and complains when half the shops are missing. On a public holiday it will complain as well, and that is fine: a person looks, nods and moves on. If it complains every Sunday, compare Sundays with Sundays.

## Telling people about a problem

A good message says what is wrong, who is affected and what to do: "Tuesday's sales are missing 6 of 40 shops because the Aba connection failed. Totals for the South East are too low. Do not use them. Fixed by 2 p.m." Compare that with "Pipeline error 0x3".

## Try it

Take a table you have and write five checks, one from each kind in the list above. Break the data in five ways to prove that each check catches its problem. Then decide for each one: should it stop the pipeline or only warn? Write the message that a manager would receive for the most serious one.

? The job succeeded but only 3 of 40 shops appear. Which check catches it?
+ A volume check
- A spelling check
- A password check
! Compare the count with a normal day.
? What is a data contract?
+ An agreement on the shape and freshness of data
- A payment to a database
- An employee's contract
! It stops surprise changes upstream.
? Should every failed check stop the pipeline?
+ No, decide by how serious it is
- Yes, always
- No, ignore them all
! Too many alarms teach people to ignore alarms.

# Scheduling with Airflow
Once you have more than one step, you need something to run them in order, retry failures and tell you when they break. That is an **orchestrator**. Apache Airflow is a widely used one; Dagster and Prefect are others.

You describe a **DAG**: tasks and the order between them, with no loops.

```python
from airflow.sdk import dag, task
import pendulum

@dag(schedule="0 5 * * *", catchup=False,
     start_date=pendulum.datetime(2026, 1, 1, tz="Africa/Lagos"),
     default_args={"retries": 3})
def daily_sales():
    @task
    def extract(ds=None):
        return save_raw_orders(day=ds)

    @task
    def load(path):
        load_to_warehouse(path)

    load(extract())

daily_sales()
```

This runs at 05:00 Lagos time each day. `ds` is the date of the run, which is how you make old days repeatable.

Pass small things between tasks, such as a file path, not the data itself.

You do not always need it. One script a day can run with cron or a scheduled GitHub Action. Move to an orchestrator when steps depend on each other.

## What the scheduler does for you at 5 a.m.

At 05:00 the extract task starts, and the API is down. Airflow marks the task as failed, waits, and tries again up to three times. At 05:10 the API is back. Extract succeeds, and only then does load begin. You wake up to a finished table and a small note that one task needed a second try.

With a plain script in cron, the script would have crashed at 05:00, and someone would have noticed at the 9 a.m. meeting.

## Habits that keep a DAG healthy

* Make each task do one thing, so that a retry repeats only that.
* Do not do heavy work at the top level of the file, because Airflow reads it again and again.
* Set a time limit on every task. A task that hangs is worse than one that fails.
* Send an alert to a place that somebody reads, naming the DAG, the task and the date.
* Test the functions on their own, without Airflow. They are just Python.

`catchup=False` stops Airflow from running every missed day since the start date. When you do want past days, start a **backfill** for the exact dates.

## Try it

Take the pipeline you built in the earlier lessons and draw it as a DAG with at least four tasks, including a quality check. Mark which can run at the same time. Decide how many retries each needs, its time limit and who is told when it fails. Then answer honestly: would cron be enough for this one?

? What does an orchestrator do?
+ Runs steps in order, retries them and reports failures
- Stores the data
- Draws charts
! It manages the work rather than doing it.
? What must a DAG not contain?
+ A loop
- A retry
- Two tasks
! Work flows one way, from start to finish.
? What should you pass between tasks?
+ A path to the data
- The full table
- Nothing, ever
! Keep the data in storage and pass where it is.

# Streaming with Kafka
**Batch** pipelines run on a schedule. **Streaming** handles each event as it arrives, which matters for fraud checks or live delivery maps.

**Apache Kafka** is a log of events. Producers write to a **topic** and consumers read from it at their own speed. Events stay for a set time, so several teams can read the same ones.

```python
from confluent_kafka import Producer
import json

producer = Producer({"bootstrap.servers": "localhost:9092"})
event = {"order": 2291, "status": "paid"}
producer.produce("orders", key="2291", value=json.dumps(event))
producer.flush()
```

A topic is split into **partitions** so many machines can share the load. Order is kept only inside one partition. Events with the same key go to the same one, so order 2291's events stay in sequence.

A consumer may receive an event twice after a restart. Make handling it twice harmless, using the order id to spot repeats.

Streaming costs more to build and run. Ask what someone will do with fresher data. If the answer is "look at it tomorrow morning", use batch.

## Reading the events back

```python
from confluent_kafka import Consumer
import json

consumer = Consumer({
    "bootstrap.servers": "localhost:9092",
    "group.id": "delivery-map",
    "auto.offset.reset": "earliest",
    "enable.auto.commit": False,
})
consumer.subscribe(["orders"])

while True:
    msg = consumer.poll(1.0)
    if msg is None:
        continue
    if msg.error():
        raise SystemExit(msg.error())
    update_map(json.loads(msg.value()))
    consumer.commit(msg)          # only after the work is done
```

`group.id` names the reader. Kafka remembers how far each group has read, so the map and the fraud check each move at their own speed. Committing **after** the work means that a crash leads to a repeat. Committing before would lead to a loss. Repeats are easier to handle.

## Lag, the number to watch

**Lag** is how many events are waiting to be read. A lag of 200 that falls to 0 is normal after a busy moment. A lag that rises all day means that your consumer is too slow. Add consumers to the group, up to the number of partitions, or make the work lighter.

## Try it

Run Kafka in Docker using the quick start on its website. Write a producer that sends 20 orders for five customers, using the customer as the key. Read them with two consumers in the same group and note which one receives which customer. Stop one, send more, and watch the other take over. Then start a reader in a new group: what does it see?

? When does streaming make sense?
+ When something must react within seconds
- For a monthly report
- For every pipeline
! Fraud checks are a good example.
? Where does Kafka guarantee order?
+ Inside one partition
- Across the whole company
- Nowhere
! Use the same key for events that must stay in order.
? A consumer may see an event twice. What should you do?
+ Make processing it twice harmless
- Turn Kafka off
- Hope it is rare
! Use the event's id to detect repeats.

# Big Data with Spark
When data is too big for one machine, **Apache Spark** splits it across many. Your code looks like working with one table.

```python
from pyspark.sql import SparkSession, functions as F

spark = SparkSession.builder.appName("sales").getOrCreate()
sales = spark.read.parquet("s3://kora/sales/")

(sales.filter(F.col("status") == "paid")
      .groupBy("city")
      .agg(F.sum("amount").alias("total"))
      .write.mode("overwrite").parquet("s3://kora/sales_by_city/"))
```

Spark is **lazy**. Nothing runs until you ask for a result, such as a write. That lets it plan the whole job and skip work.

The slow part is the **shuffle**, when rows with the same key must move to the same machine for a join or a group. To reduce it, filter early, choose only the columns you need, and let Spark copy a small table to every machine (a broadcast join).

**Skew** is a common trouble: if 80% of sales are in Lagos, one machine does most of the work while the others wait.

First ask whether you need it. One good machine with DuckDB or Polars handles far more than people expect.

## Reading what Spark plans to do

Before you run an expensive job, ask for the plan:

```python
result = sales.filter("status = 'paid'").groupBy("city").sum("amount")
result.explain()
```

Read it from the bottom to the top. Near the bottom, `PushedFilters` shows that Spark will skip unpaid rows while reading. The word `Exchange` marks a shuffle. Two exchanges where you expected one mean that something can probably be improved.

## Helping a small table travel

Joining 500 million sales to 40 shops does not need a shuffle. Send the 40 rows to every machine:

```python
from pyspark.sql.functions import broadcast
joined = sales.join(broadcast(shops), "shop_id")
```

Spark often does this by itself for small tables, but saying it makes the intention clear.

## Avoiding the usual accidents

* `collect()` brings all the data to one machine and can crash it. Use `show()` or `limit()`.
* A Python function applied to each row is slow. Look for a built-in function first.
* If you use a result several times, `cache()` it, and release it afterwards.

## Try it

Install PySpark on your own computer and create a file with a few hundred thousand rows, most of them in one city. Group it, look at the plan and find the exchange. Join a small table with and without `broadcast` and compare the plans. Then do the same job in DuckDB and time both. At what size do you think Spark would start to win?

? When does Spark start working?
+ When you ask for a result, such as a write
- When you import it
- On every line
! It plans all the steps first.
? What is a shuffle?
+ Moving rows between machines so matching keys meet
- Sorting files by name
- A random sample
! It is usually the slowest part of a job.
? One task runs much longer than the others. What is likely?
+ Skew, with too much data for one key
- A broken screen
- Too many columns named the same
! One machine has most of the rows.

# Open Table Formats: Apache Iceberg
A folder of Parquet files is cheap, but it is not a table. What if two jobs write at once? What if you need to change one row? What did it look like yesterday?

**Apache Iceberg** adds a layer of metadata that answers these. The data stays as Parquet in your own storage, and Iceberg tracks which files make up the table at each moment.

You get:

* **Safe writes**: readers see the old version or the new one, never half
* **Changes to columns** without rewriting every file
* **Time travel**: query the table as it was

```sql
SELECT count(*) FROM shop.sales
FOR TIMESTAMP AS OF TIMESTAMP '2026-05-01 00:00:00';
```

The exact words for time travel differ by engine.

The bigger point is choice. Spark, Trino, Snowflake, BigQuery, DuckDB and others can read Iceberg tables, so you can change engine without moving the data. **Delta Lake** is the other main format and does a similar job.

Tables need care: small files should be merged and old snapshots removed on a schedule.

## What is really in the folder

```
sales/
  data/       part-001.parquet  part-002.parquet  part-003.parquet
  metadata/   v1.metadata.json  v2.metadata.json  snap-1.avro ...
```

Think of the metadata as a list of contents that is replaced in one move. Snapshot 1 lists files 001 and 002. A job writes 003, prepares a new list and then switches the pointer. A reader who arrived before the switch keeps using snapshot 1. One who arrives after it sees snapshot 2. Nobody ever sees half.

A deleted row is handled in a similar way: a new file or a note is written, and the old file stays until the old snapshots are removed. That is why time travel works, and also why a table never shrinks unless you clean it.

## Correcting a bad load

Yesterday's job loaded the wrong file. Without a table format, you would be hunting for the bad Parquet files by hand. With one, you roll back to the snapshot from before the load, fix the job and run it again. Practise this once on a test table, because the middle of an emergency is a bad time to read the manual.

Remember privacy: a customer deleted today still exists in older snapshots until those are expired.

## Try it

Use DuckDB, PyIceberg or Spark to create a small Iceberg table. Add rows twice, delete one and list the snapshots. Query the table as it was before the delete. Look in the folder and match the files to the snapshots. Then write a cleaning schedule for the table: how many days of history does your business really need?

? What does Iceberg add to Parquet files?
+ A record of which files make up the table over time
- Colour
- A new programming language
! That record makes safe writes and history possible.
? What is time travel?
+ Querying a table as it was at an earlier moment
- Running a job tomorrow
- Changing the server's clock
! Older snapshots are kept until you remove them.
? Why do teams like open table formats?
+ Different engines can use the same data
- They need no storage
- They replace SQL
! You are not tied to one vendor.

# Data Governance and Privacy
Data about people brings duties. Nigeria's **Data Protection Act 2023**, the EU's GDPR and similar laws ask for a clear purpose, limited collection, security and a way for people to see or delete their data.

Build that into the pipeline:

* **Collect less.** If a report needs age groups, do not copy dates of birth
* **Mark personal columns** so everyone knows which they are
* **Mask or hash** them in tables used for analysis
* **Limit access by role.** An analyst may see cities, not phone numbers
* **Delete on time.** Set how long each table is kept

```sql
CREATE VIEW analytics.customers AS
SELECT id, city, date_trunc('year', birth_date) AS birth_year
FROM private.customers;
```

Remember copies. If a customer asks you to delete their data, it may be in raw files, three tables, a dashboard extract and a backup. A **lineage** map tells you where to look.

A **catalogue** is a searchable list of tables with an owner and a description. Without one, people ask in chat, or build the same table again.

## Hashing is not a disguise

It is tempting to replace a phone number with its hash and call the table anonymous. But there are only so many phone numbers. Someone can hash every one of them in minutes and match the results. Use a **keyed** hash, and keep the key away from the data:

```python
import hmac, hashlib, os

def pseudonym(value: str) -> str:
    key = os.environ["PSEUDONYM_KEY"].encode()
    return hmac.new(key, value.encode(), hashlib.sha256).hexdigest()[:16]
```

The same number always gives the same code, so you can still count customers. Even so, the law usually still treats this as personal data, because someone with the key can undo it.

Small groups give people away too. "Female doctor, age 61, in a town of 3,000" needs no name.

## When someone asks to be deleted

1. Confirm who they are.
2. Use the lineage map to list every table and file with their data.
3. Delete or anonymise in each one, and keep whatever the law requires you to keep, such as invoices.
4. Check that tonight's pipeline does not bring them back from the raw files. This is the step most teams miss.
5. Reply within the legal time limit, and record what you did.

## Try it

Take a table of customers, real or invented. Label each column as personal, sensitive or neither. Write a view for analysts that answers three business questions with the least detail possible. Then write the steps to delete one person completely, and find the place where they would come back.

? A report needs only age groups. What should the table hold?
+ Age groups
- Full dates of birth, in case
- Names and phone numbers
! Data you never collected cannot leak.
? What does lineage tell you?
+ Where data came from and where it went
- How old the database is
- Who is related to whom
! It helps you find every copy.
? Who should see customers' phone numbers?
+ Only roles that need them for their work
- Every analyst
- Anyone with the link
! Give the least access that works.

# Preparing Data for AI
AI projects depend on the same pipelines, with a few extra needs.

**Documents become data.** Policies, chats and PDFs need extracting, cleaning, splitting into chunks and turning into embeddings. Treat this as a pipeline: scheduled, tested and safe to rerun.

```
new or changed file
  -> extract text  -> split  -> embed  -> save with source and date
deleted file
  -> remove its chunks
```

People forget the last part. If an old price list stays in the index, the assistant will quote it.

**Embed only what changed.** Store a hash of each chunk. If the hash is the same, skip it and save the cost.

**Carry permissions along.** Save who may read each document with its chunks, so search can filter by it.

**Describe your tables.** If people ask questions in plain language and a model writes the SQL, it needs column descriptions, units and agreed meanings. "Revenue" should be defined once, not guessed. Give such tools a read-only account with a limit on query size.

## Updating only what changed

```python
import hashlib

def fingerprint(text):
    return hashlib.sha256(text.encode()).hexdigest()

def plan(new_chunks, stored):
    """new_chunks: {id: text}   stored: {id: fingerprint}"""
    fresh = {i: fingerprint(t) for i, t in new_chunks.items()}
    embed = [i for i, f in fresh.items() if stored.get(i) != f]
    remove = [i for i in stored if i not in fresh]
    return embed, remove

stored = {"a": fingerprint("Rice 1500"), "b": fingerprint("Beans 900")}
print(plan({"a": "Rice 1600", "c": "Oil 2200"}, stored))
# (['a', 'c'], ['b'])
```

The price of rice changed, oil is new, and beans were withdrawn. With 200,000 chunks and 300 changes a day, this is the difference between a small bill and a silly one.

## Teaching a model your tables

A model that writes SQL needs what a new colleague would need:

```
table  daily_sales, one row per shop per day
sales  naira, after returns, including VAT
day    Lagos time
note   Head office (shop_id HQ) is not a shop. Leave it out.
```

Collect 20 real questions with the correct SQL and test against them. The last line above is the kind of thing that nobody writes down, and the reason why the first demo is wrong.

## Try it

Take ten short documents and build the plan function into a small pipeline. Change one, delete one and add one, then run it and confirm that exactly three things happened. Next, write a description like the one above for a table you know. Give it to a friend who has never seen the table and ask them to write a query. What did you forget to say?

? A price list is deleted from the shared folder. What must the pipeline do?
+ Remove its chunks from the search index
- Nothing
- Embed it again
! Otherwise the assistant keeps quoting it.
? How do you avoid paying to embed unchanged text?
+ Compare a stored hash and skip matches
- Embed everything weekly
- Use shorter file names
! The same hash means the same text.
? What access should an AI tool that writes SQL have?
+ A read-only account with limits
- Administrator rights
- Everyone's passwords
! A mistake then cannot change or delete data.
