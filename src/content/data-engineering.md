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
