# How the Internet Works (Clients, Servers, Backend Focus)
When someone opens your app, their device is the **client**: it asks. Your code runs on a **server**: it waits, works and answers. **Backend** development is everything on that second side.

A typical request goes on a short journey:

* The client looks up the server's address with DNS.
* It opens a connection and sends an HTTP request.
* Your application checks who is asking and what they want.
* It reads or changes data in a database.
* It sends back a response, often as JSON.

Two facts shape backend work. First, the client is outside your control. Anyone can send any request, with or without your app, so the server must check everything itself. Second, one server talks to many clients at once, so slow work for one person must not block the others.

The server is a role, not a special machine. Your laptop becomes one the moment it runs a program that listens on a port.

? Why must the server check data the client has already checked?
+ Anyone can send requests without using your app
- Clients cannot run code
- Browsers remove all data
! Checks in the client can be skipped entirely.
? What makes a computer a server?
+ Running a program that listens for and answers requests
- Having no keyboard
- Being in a data centre
! It is a role any computer can play.
? What usually happens after the server receives a valid request for a user's orders?
+ It reads them from a database
- It asks the client to store them
- It restarts
! The backend fetches the data and returns it.

# HTTP/HTTPS Protocols & Methods
An HTTP request has a **method**, a **path**, **headers** and sometimes a **body**.

```
POST /orders HTTP/1.1
Host: api.shop.example
Content-Type: application/json

{ "productId": 42, "quantity": 2 }
```

The method states the intention:

* **GET** reads. It must not change anything.
* **POST** creates or triggers something.
* **PUT** replaces a whole resource.
* **PATCH** changes part of one.
* **DELETE** removes one.

A method is **idempotent** if doing it twice has the same effect as doing it once. GET, PUT and DELETE are; POST is not. That matters when a network fails: a client can safely retry a PUT, but retrying a payment POST may charge twice. Payment services solve this with an **idempotency key** the client sends with each attempt.

**HTTPS** wraps all this in encryption. Use it everywhere, including internal tools.

? Which method should never change data?
+ GET
- POST
- PATCH
! Crawlers and browsers may repeat GET requests freely.
? Why is retrying a POST risky?
+ It may create the same thing twice
- POST cannot be sent over HTTPS
- It deletes the resource
! POST is not idempotent unless you design for it.
? You want to change only a user's phone number. Which method fits best?
+ PATCH
- GET
- DELETE
! PATCH applies a partial change; PUT replaces the whole resource.

# Domain Name System (DNS) for Backend Routing
DNS turns names into addresses, and backend developers use it to route traffic.

Records you will set:

* **A** and **AAAA**: a name to an IPv4 or IPv6 address.
* **CNAME**: a name to another name, such as `www` to a hosting provider.
* **MX**: where email for the domain goes.
* **TXT**: text used to prove ownership and to fight fake email.

```
api.shop.example.   300  A      203.0.113.10
www.shop.example.   3600 CNAME  shop.hosting.example.
```

The number is the **TTL**, how many seconds others may remember the answer. Before moving servers, lower it to 300 a day early; afterwards most visitors will follow within five minutes. Forget this and some will reach the old server for hours.

Subdomains separate parts of a system: `api.`, `admin.`, `staging.`. DNS can also spread traffic across several addresses, though a load balancer reacts faster when one server fails. Check records with `dig api.shop.example`.

? What does a low TTL help with?
+ Changes reach visitors sooner
- Encrypting traffic
- Making the domain cheaper
! Resolvers forget the old answer after fewer seconds.
? Which record points one name at another name?
+ CNAME
- A
- MX
! An A record points to an IP address.
? When should you lower the TTL for a server move?
+ Before the move, at least one old TTL ahead
- A week after the move
- Never
! Resolvers must first forget the old, longer TTL.

# Web Servers (Nginx, Apache, Node.js)
A **web server** accepts HTTP connections. **Nginx** and **Apache** are general-purpose servers, good at static files, encryption and many connections. **Node.js** lets your JavaScript answer requests directly.

They are often used together, with Nginx in front as a **reverse proxy**:

```nginx
server {
  listen 443 ssl;
  server_name api.shop.example;

  location /static/ { root /var/www; }
  location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-For $remote_addr;
  }
}
```

Nginx handles HTTPS, serves static files, and passes the rest to Node on port 3000, which outsiders cannot reach. It can also compress responses, limit request rates and share traffic among several Node processes.

Your app now sees every request coming from Nginx, so it needs the forwarded header to know the visitor's real address. Trust that header only when it comes from your own proxy.

? What does a reverse proxy do?
+ Receives requests and passes them to your application
- Stores user passwords
- Compiles JavaScript
! It sits in front, handling encryption, static files and routing.
? Why put Nginx in front of Node.js?
+ To handle HTTPS and static files efficiently
- Because Node cannot use HTTP
- To replace the database
! Node can do these jobs, but Nginx does them very well.
? What is proxy_pass used for?
+ Naming the address requests are forwarded to
- Setting a password
- Choosing a font
! Here it sends traffic to the Node process on port 3000.

# Request-Response Lifecycle
Knowing the stages tells you where to look when something breaks.

* **Connection**: DNS, TCP, TLS.
* **Proxy or load balancer** picks an app server.
* **Middleware** logs the request, parses the body, checks identity.
* **Router** finds the matching handler.
* **Validation** rejects bad input.
* **Business logic** applies your rules.
* **Database** reads or writes.
* **Response** is given a status, headers and body.

If a request never reaches your logs, the fault is before your app: DNS, firewall or proxy. If it arrives but is slow, measure each stage; it is usually the database or a call to another service.

Move slow work out of the cycle. When a customer places an order, save it and answer at once, then let a **queue** and a background worker send the email. The customer should not wait for a mail server.

Give each request an ID and include it in every log line, so you can follow one request through the system.

? A request does not appear in your application's logs. Where should you look?
+ DNS, the firewall or the proxy
- The database indexes
- The CSS file
! It failed before reaching your code.
? Sending a welcome email takes three seconds. What is a good design?
+ Queue it and respond straight away
- Make the user wait
- Send it from the browser
! Slow work that is not needed for the answer belongs in the background.
? What is a request ID for?
+ Following one request across all log lines
- Logging the user in
- Counting servers
! It ties together messages from different parts of the system.

# RESTful APIs and Endpoints
An **API** lets programs talk to each other. A **REST** API models your system as **resources**, each with a URL, acted on by HTTP methods.

```
GET    /books          list books
POST   /books          create a book
GET    /books/42       one book
PATCH  /books/42       change it
DELETE /books/42       remove it
GET    /books/42/reviews
```

Use nouns, not verbs: `/books`, not `/getBooks`, since the method already says what to do. Use plurals throughout. Put identity in the path and options in the **query string**: `/books?author=achebe&sort=title`.

REST is **stateless**: each request carries everything needed, such as a token, so any server can answer it. This is what makes it easy to add servers.

Return JSON with consistent names. A client that sees `createdAt` in one place and `created_at` in another has to guess, and guessing causes bugs.

? Which endpoint follows REST style?
+ DELETE /books/42
- GET /deleteBook?id=42
- POST /books/remove42
! The method carries the action and the URL names the resource.
? What does stateless mean here?
+ Each request carries all the information needed
- The server stores no data at all
- The API has no errors
! Any server can handle any request.
? Where does a sort option belong?
+ In the query string
- In the domain name
- In the status code
! Query parameters refine how a collection is returned.

# Cookies, Sessions, and Authentication
HTTP forgets. Each request arrives with no memory of the last, so the server needs a way to recognise a returning user.

With **sessions**, the server stores who you are and gives the browser a random session ID in a **cookie**. The browser returns it on every request.

```
Set-Cookie: sid=9f2c...; HttpOnly; Secure; SameSite=Lax; Max-Age=86400
```

* **HttpOnly**: page JavaScript cannot read it, which limits theft through XSS.
* **Secure**: sent only over HTTPS.
* **SameSite**: limits sending from other sites, which helps against CSRF.

Store sessions in Redis or a database, not in the app's memory, or everyone is logged out at each restart and a second server will not know them.

Make a new session ID at login. At logout, delete the session on the server; clearing the cookie alone leaves a stolen copy working. Never put a password or a role the user can edit into a cookie.

? What does HttpOnly do?
+ Stops page JavaScript reading the cookie
- Makes the cookie last for ever
- Turns off HTTPS
! It limits the damage of an XSS attack.
? Why not keep sessions in the app's memory in production?
+ They are lost on restart and not shared between servers
- Memory is too fast
- Cookies stop working
! A shared store such as Redis solves both problems.
? What must happen at logout?
+ The session is deleted on the server
- The user changes their password
- The database restarts
! Otherwise a copied cookie would still work.

# Status Codes and Error Handling
The status code tells the client what happened before it reads the body.

* **200** OK, **201** created, **204** success with nothing to return
* **301** moved permanently, **304** not changed
* **400** malformed request, **401** not signed in, **403** signed in but not allowed
* **404** not found, **409** conflict, **422** understood but invalid, **429** too many requests
* **500** our fault, **502** bad answer from upstream, **503** temporarily unavailable

The family matters most. **4xx** means the client should change something. **5xx** means the client did nothing wrong and may try again later.

Never return 200 with `{"error": ...}` inside; monitoring tools will report that all is well.

Use one shape for all errors:

```json
{ "error": { "code": "out_of_stock", "message": "Only 2 left.", "requestId": "a81f" } }
```

The code is for programs, the message for people and the ID for your support team.

? A signed-in student tries to open the admin page. Which code fits?
+ 403
- 401
- 500
! 401 means not authenticated; 403 means authenticated but not allowed.
? What does a 5xx code tell the client?
+ The problem is on the server
- The request was badly formed
- The page has moved
! The client may retry later without changing the request.
? Why not return 200 with an error in the body?
+ Clients and monitoring will treat it as success
- 200 is only for images
- Bodies cannot hold text
! The status code is the first thing software checks.

# Node.js Runtime & Architecture
**Node.js** runs JavaScript outside the browser. It joins Google's **V8** engine with **libuv**, a library for files, networking and timers.

Your JavaScript runs on **one main thread** with an **event loop**. When you ask for a file or a database row, Node hands off the work, carries on with other requests, and runs your callback when the result is ready. This is **non-blocking I/O**, and it lets one process serve thousands of waiting connections.

The weakness is heavy calculation. This freezes the server for everyone:

```js
app.get("/slow", (req, res) => {
  let n = 0;
  for (let i = 0; i < 5e9; i++) n += i; // nobody else is served
  res.json({ n });
});
```

Move such work to a **worker thread**, a separate service or a queue. In request handlers, avoid functions ending in `Sync`, such as `readFileSync`, for the same reason.

So Node suits APIs, chat and streaming. Use one process per CPU core to make full use of a machine.

? Why can one Node process handle many connections?
+ It does other work while waiting for I/O
- It starts a new computer for each user
- It ignores slow users
! Waiting on files or databases does not block the event loop.
? What is most likely to freeze a Node server?
+ A long calculation in a request handler
- An awaited database query
- A timer
! The main thread cannot do anything else meanwhile.
? What is a good place for heavy image processing?
+ A worker thread or background queue
- The main event loop
- A cookie
! It keeps the main thread free for requests.

# Modules, npm, and Dependency Management
A **module** is a file with its own scope that exports what others may use. Modern Node uses ES modules when `package.json` has `"type": "module"`.

```js
// price.js
export const withTax = (amount) => amount * 1.075;

// app.js
import { withTax } from "./price.js";
```

Older code uses `require` and `module.exports` (CommonJS).

**npm** installs packages. `package.json` lists what you want; `package-lock.json` records the exact versions installed. Commit both. On servers use `npm ci`, which installs exactly what the lock file says.

Versions follow **semver**: major.minor.patch. `^4.18.2` accepts anything from 4.18.2 up to, but not including, 5.0.0.

Every dependency is code you did not write but must answer for. Before adding one, ask whether a few lines would do, and check when it was last updated. Run `npm audit` regularly, and never commit `node_modules`.

? What does package-lock.json do?
+ Records the exact versions installed
- Locks your computer
- Stores passwords
! It makes installs repeatable on every machine.
? What does ^4.18.2 allow?
+ Newer 4.x versions but not 5.0.0
- Any version at all
- Only 4.18.2
! A new major version may contain breaking changes.
? Which command suits an automated build?
+ npm ci
- npm init
- npm start
! It installs strictly from the lock file.

# Asynchronous Programming (Callbacks, Promises, async/await)
Reading a file or a database takes time, so Node gives you the result later.

**Callbacks** came first: a function to run when the work ends. Nest several and the code becomes hard to follow. A **promise** is an object for a future result: pending, fulfilled or rejected. **async/await** lets you write promise code that reads from top to bottom.

```js
async function getOrder(id) {
  const order = await db.orders.find(id);
  const [customer, items] = await Promise.all([
    db.customers.find(order.customerId),
    db.items.forOrder(id),
  ]);
  return { ...order, customer, items };
}
```

`Promise.all` runs independent work at the same time. Awaiting one after the other would take the sum of both times.

Two frequent mistakes: forgetting `await`, so you get a promise object instead of data; and using `forEach` with an async function, which does not wait. Use `for...of`, or `Promise.all` with `map`.

? What does Promise.all help with?
+ Running independent tasks at the same time
- Running tasks strictly one by one
- Hiding errors
! Total time is close to the slowest task, not the sum.
? You log a user and see Promise { <pending> }. What is likely wrong?
+ await is missing
- The database is empty
- The user is offline
! Without await you hold the promise, not its result.
? Why avoid forEach with an async function?
+ It does not wait for the work to finish
- It only works on strings
- It deletes the array
! Use for...of or Promise.all with map.

# Express.js Basics
**Express** is a small framework that handles routing and requests for you.

```js
import express from "express";

const app = express();
app.use(express.json());

const books = [{ id: 1, title: "Things Fall Apart" }];

app.get("/books", (req, res) => res.json(books));

app.get("/books/:id", (req, res) => {
  const book = books.find((b) => b.id === Number(req.params.id));
  if (!book) return res.status(404).json({ error: "Not found" });
  res.json(book);
});

app.listen(3000);
```

You read from the request in three places: `req.params` for parts of the path, `req.query` for the query string and `req.body` for JSON. Values from the path and query are always **strings**, hence `Number(...)`.

`express.json()` parses JSON bodies; without it `req.body` is undefined. Send exactly one response per request. The `return` before `res.status(404)` stops the function, otherwise it would try to answer twice and throw an error.

? Where is the 5 in GET /books/5 found, for route /books/:id?
+ req.params.id
- req.body.id
- req.query.id
! Named parts of the path go into req.params.
? req.body is undefined in a POST handler. What is probably missing?
+ app.use(express.json())
- app.listen(3000)
- A database
! That middleware parses the JSON body.
? Why use return before sending a 404?
+ So the handler does not go on and send a second response
- To make it faster to download
- Express requires a return value
! Sending twice causes a "headers already sent" error.

# Routing and Middleware
**Middleware** is a function that runs between the request and your handler. It can read or change the request, answer it, or pass it on with `next()`.

```js
const requireUser = (req, res, next) => {
  if (!req.user) return res.status(401).json({ error: "Sign in first" });
  next();
};

app.use(express.json());        // every request
app.use(loadUser);              // every request
app.use("/admin", requireUser); // only /admin paths
```

**Order is everything.** Express runs them in the order you register them. A logger placed after the routes never sees requests the routes answered. Forget `next()` and the request hangs until it times out.

Keep files small with a **router** for each resource:

```js
// routes/books.js
const router = express.Router();
router.get("/", list);
router.post("/", requireUser, create);
export default router;

// app.js
app.use("/books", booksRouter);
```

Use middleware for concerns shared by many routes: logging, identity, limits. Keep business rules in the handlers or services.

? What happens if middleware neither responds nor calls next()?
+ The request hangs
- Express skips to the end and succeeds
- The server is deleted
! Nothing tells Express to continue.
? Why does the order of app.use matter?
+ Middleware runs in the order it is registered
- Express sorts it by name
- Later ones are ignored
! The body parser must come before handlers that read the body.
? What is express.Router for?
+ Grouping related routes in their own file
- Connecting to Wi-Fi
- Encrypting requests
! It keeps app.js short and organised.

# Environment Variables & Configuration
The same code should run on your laptop, on a test server and in production. Only the **configuration** changes, so keep it outside the code in **environment variables**.

```
# .env  (never committed)
PORT=3000
DATABASE_URL=postgres://localhost/shop
```

```js
const required = ["DATABASE_URL", "SESSION_SECRET"];
for (const name of required) {
  if (!process.env[name]) throw new Error(`Missing ${name}`);
}
export const config = {
  port: Number(process.env.PORT ?? 3000),
  databaseUrl: process.env.DATABASE_URL,
};
```

Check them once at start-up. Failing at once with "Missing SESSION_SECRET" beats a strange error at midnight. Read `process.env` in this one file and import `config` everywhere else.

Values are always **strings**: `process.env.DEBUG` set to `false` is the text `"false"`, which counts as true. Convert and compare on purpose.

Recent Node versions load a file with `node --env-file=.env app.js`. Commit a `.env.example` with names but no real values.

? Why check required variables at start-up?
+ To fail at once with a clear message
- To make the app slower
- To print secrets in the log
! Early, clear failures are quicker to fix.
? process.env.DEBUG is "false". What does if (process.env.DEBUG) do?
+ Runs the block, since any non-empty string is true
- Skips the block
- Throws an error
! Compare with === "true" instead.
? What belongs in .env.example?
+ Variable names with no real secrets
- Production passwords
- The whole database
! It shows teammates what they need to set.

# Error Handling in Node.js
Separate two kinds of error. **Operational** errors are expected: a missing record, a bad request, a network timeout. Handle them. **Programmer** errors are bugs, such as reading a property of undefined. Log them, fix them, and let the process restart cleanly.

In Express, send errors to one place:

```js
class AppError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}

app.get("/books/:id", async (req, res) => {
  const book = await db.find(req.params.id);
  if (!book) throw new AppError(404, "Book not found");
  res.json(book);
});

app.use((err, req, res, next) => {
  const status = err.status ?? 500;
  if (status === 500) console.error(err);
  res.status(status).json({ error: status === 500 ? "Something went wrong" : err.message });
});
```

An error handler has **four** parameters and goes last. **Express 5** passes errors from async handlers to it automatically; in Express 4 you must call `next(err)` yourself.

Never write an empty `catch {}`. A hidden error returns later as a mystery.

? How does Express recognise an error handler?
+ It has four parameters
- It is named error
- It is registered first
! The signature is (err, req, res, next).
? What should users see for an unexpected 500 error?
+ A simple, general message
- The full stack trace
- The database password
! Log the detail; do not expose how the system works.
? What is wrong with an empty catch block?
+ It hides the problem
- It is a syntax error
- It restarts the server
! At least log the error, or let it pass upward.

# Serving Static Files
**Static files** are sent exactly as they are: images, CSS, browser JavaScript.

```js
import path from "node:path";

app.use("/static", express.static(path.join(import.meta.dirname, "public"), {
  maxAge: "1y",
  immutable: true,
}));
```

`public/logo.png` is now at `/static/logo.png`. Build the path from the file's own folder, not from wherever the command was run. Only files in `public` are exposed, so never point it at your project root, which contains `.env`.

A long **cache** time makes repeat visits fast, but then how do users get a new version? Put a **hash** in the name, such as `app.3f9a1c.js`. New content means a new name, so it is fetched. HTML pages keep a fixed name, so give them a short cache time.

For a busy site, let Nginx or a **CDN** serve these files. For files users upload, use object storage such as S3; many hosts wipe the server's disk at each deployment.

? Why should you not serve your project root as static?
+ It would expose files such as .env
- It is too small
- Express refuses to do it
! Expose one folder that holds only public files.
? How can you cache a file for a year and still update it?
+ Put a content hash in its name
- Ask users to clear their cache
- Never change it
! A new name is a new file to the browser.
? Where should user uploads usually be stored?
+ In object storage such as S3
- In the Git repository
- In a cookie
! Server disks may be wiped and are not shared.

# Relational Databases (PostgreSQL/MySQL) Basics
A **relational database** stores data in **tables**: rows are records, columns are fields with a type. A **primary key** identifies each row. A **foreign key** points to a row in another table.

```sql
CREATE TABLE customers (
  id    SERIAL PRIMARY KEY,
  email TEXT NOT NULL UNIQUE
);
CREATE TABLE orders (
  id          SERIAL PRIMARY KEY,
  customer_id INTEGER NOT NULL REFERENCES customers(id),
  total       NUMERIC(12,2) NOT NULL CHECK (total >= 0)
);

SELECT c.email, SUM(o.total) AS spent
FROM customers c
JOIN orders o ON o.customer_id = c.id
GROUP BY c.email;
```

`NOT NULL`, `UNIQUE` and `CHECK` are **constraints**. They protect the data even when your code has a bug. Store money as `NUMERIC`, never as floating point, which cannot hold 0.1 exactly.

A **transaction** groups changes so that all happen or none do. Moving money means one debit and one credit; `BEGIN` and `COMMIT` make sure you never get only half.

? What does a foreign key do?
+ Links a row to a row in another table
- Encrypts a column
- Sorts a table
! The database also refuses links to rows that do not exist.
? Why store money as NUMERIC?
+ Floating point cannot store many decimals exactly
- NUMERIC uses no space
- It adds a currency symbol
! Small rounding errors add up.
? What does a transaction guarantee?
+ All changes happen, or none do
- Queries run faster
- Data is public
! It prevents half-finished updates.

# NoSQL Databases (MongoDB) Basics
**NoSQL** covers databases that do not use fixed tables: **document** (MongoDB), **key-value** (Redis), **wide-column** (Cassandra) and **graph** (Neo4j).

MongoDB stores JSON-like **documents** in **collections**. Related data can live together:

```js
await db.collection("orders").insertOne({
  customer: { id: 7, name: "Amina" },
  items: [{ sku: "A12", qty: 2, price: 1500 }],
  createdAt: new Date(),
});

await db.collection("orders")
  .find({ "customer.id": 7 })
  .sort({ createdAt: -1 })
  .limit(10)
  .toArray();
```

One read returns the whole order with no joins. Documents in a collection may have different fields, which suits varied data such as product catalogues. "Flexible" does not mean "no design": if nobody agrees on the shape, every reader must cope with every variation. Use schema validation.

Choose by the data. Strong relationships, reports and money favour a relational database, which is a good default. Varied, self-contained records may suit documents.

? What does a MongoDB collection contain?
+ Documents
- Foreign keys
- Spreadsheets
! They are JSON-like records.
? When do documents work especially well?
+ When data is usually read together as one unit
- When every table needs many joins
- When there is no data
! One read can return everything needed.
? What is the risk of a flexible schema?
+ Records become inconsistent and hard to use
- Queries stop working
- Files cannot be saved
! Agree a shape and validate it.

# Data Modeling & Relationships
Modelling is deciding what things exist and how they connect. Do it before writing code; changing it later is costly.

Three relationships cover most cases:

* **One to one**: a user and a profile.
* **One to many**: one customer, many orders. Put the foreign key on the *many* side.
* **Many to many**: students and courses. Use a **join table**.

```sql
CREATE TABLE enrolments (
  student_id INTEGER REFERENCES students(id),
  course_id  INTEGER REFERENCES courses(id),
  enrolled_on DATE NOT NULL,
  PRIMARY KEY (student_id, course_id)
);
```

The join table can hold facts about the link itself, such as the date.

**Normalisation** means storing each fact once. If a customer's address is copied into every order, changing it means changing many rows, and one will be missed. There is a deliberate exception: an order should keep the *price paid*, because it is a historical fact, not a copy of today's price.

In a document database, **embed** what is read together and stays small; **reference** what is shared or grows without limit.

? One author writes many books. Where does the foreign key go?
+ On the books table
- On the authors table
- In a separate database
! The key goes on the "many" side.
? How do you model students taking many courses?
+ With a join table
- With one long text column
- With two databases
! Each row links one student to one course.
? Why should an order store the price paid?
+ It is a historical fact that must not change later
- To use more space
- Because joins are not allowed
! Today's price may differ from the price at the time.

# CRUD Operations
**CRUD** is create, read, update, delete: the core of most applications.

```sql
INSERT INTO books (title, stock) VALUES ($1, $2) RETURNING id;
SELECT id, title FROM books WHERE stock > 0 ORDER BY title LIMIT 20;
UPDATE books SET stock = stock - 1 WHERE id = $1 AND stock > 0;
DELETE FROM books WHERE id = $1;
```

They match HTTP methods: POST, GET, PATCH or PUT, and DELETE.

Habits that prevent disasters:

* Never run `UPDATE` or `DELETE` without a `WHERE`. Try the same `WHERE` in a `SELECT` first.
* Use placeholders like `$1`, never joined-up strings.
* Name the columns you need rather than `SELECT *`.
* Check how many rows changed. In the update above, zero rows means sold out.

That update also avoids a **race condition**. Reading the stock, subtracting in JavaScript and saving can let two buyers take the last copy. Doing it in one statement cannot.

Many systems use **soft delete**, setting `deleted_at` instead of removing the row, so mistakes can be undone.

? What happens with UPDATE books SET stock = 0 and no WHERE?
+ Every book's stock becomes 0
- Only the first book changes
- Nothing happens
! Without WHERE it applies to all rows.
? Why do the subtraction inside the UPDATE statement?
+ Two buyers cannot both take the last item
- It uses fewer letters
- JavaScript cannot subtract
! The database applies it as one step.
? What is a soft delete?
+ Marking a row as deleted without removing it
- Deleting slowly
- Deleting the table
! It keeps history and allows recovery.

# ORMs & ODMs (Sequelize, Mongoose)
An **ORM** (object-relational mapper) lets you work with tables as objects. **Sequelize**, **Prisma** and **TypeORM** do this for SQL. An **ODM**, such as **Mongoose**, does it for documents.

```js
const bookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  stock: { type: Number, default: 0, min: 0 },
});
const Book = mongoose.model("Book", bookSchema);

const inStock = await Book.find({ stock: { $gt: 0 } }).limit(20);
```

You gain less repetitive code, validation, protection from SQL injection in normal use, and **migrations** that record schema changes as files.

You lose some control. The best-known trap is **N+1**: load 100 orders, then read `order.customer` in a loop, and the ORM may run 101 queries. Ask for related data up front with `include` (Sequelize) or `populate` (Mongoose).

Turn on query logging while developing, so you see what is really sent. And learn SQL: when a query is slow, the ORM will not explain why. Most ORMs let you write raw SQL for the hard ones.

? What is the N+1 problem?
+ One query for a list, then one more for each item
- Adding one to every ID
- A failed login
! Load related data together instead.
? What do migrations record?
+ Changes to the database structure over time
- User logins
- Server temperature
! They let every environment reach the same schema.
? Why learn SQL if you use an ORM?
+ To understand and fix slow or complex queries
- ORMs do not use databases
- SQL replaces JavaScript
! The ORM still turns your code into SQL.

# Database Connections in Node.js
Opening a database connection is slow, so apps keep a **pool** of open ones to share.

```js
import pg from "pg";

export const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  max: 10,
  connectionTimeoutMillis: 5000,
});

const { rows } = await pool.query(
  "SELECT id, title FROM books WHERE id = $1", [id]
);
```

Create the pool **once**, in its own file. A pool per request exhausts the database within seconds.

`pool.query` borrows and returns a connection for you. A transaction must use the same connection throughout, so borrow one yourself and always give it back:

```js
const client = await pool.connect();
try {
  await client.query("BEGIN");
  // ... several queries ...
  await client.query("COMMIT");
} catch (err) {
  await client.query("ROLLBACK");
  throw err;
} finally {
  client.release();
}
```

Forget `release()` and connections leak until the app freezes. Bigger pools are not always faster: five servers with 10 each already use 50 of PostgreSQL's default 100.

? Why use a connection pool?
+ Opening a new connection each time is slow
- It encrypts the data
- It removes the need for SQL
! Open connections are reused.
? What happens if client.release() is never called?
+ Connections run out and the app stalls
- Queries become faster
- The table is deleted
! Borrowed connections never return to the pool.
? Why must a transaction use one connection?
+ BEGIN and COMMIT apply to that connection only
- Pools have only one
- To save memory
! Queries on other connections would be outside the transaction.

# Indexes and Performance
Without an **index**, the database reads every row to find a match, a **full scan**. An index is like the index of a book: a sorted list that points to the right place.

```sql
CREATE INDEX orders_customer_date ON orders (customer_id, created_at);

EXPLAIN ANALYZE
SELECT * FROM orders WHERE customer_id = 7 ORDER BY created_at DESC LIMIT 10;
```

`EXPLAIN ANALYZE` runs the query and shows what the database did. On a big table, `Seq Scan` where you expected `Index Scan` is a clue.

In an index on two columns, order matters. This one helps searches by `customer_id`, or by both, but not by `created_at` alone, just as a phone book sorted by surname does not help you find every "Amina".

Indexes cost space and slow down writes, because each one must be updated. Index columns you filter, join and sort on often, not every column.

Measure first. Slow pages are more often caused by too many queries, or by fetching rows nobody sees, than by the lack of an index.

? What does an index do?
+ Lets the database find rows without reading them all
- Compresses backups
- Encrypts rows
! It is a sorted structure pointing to the data.
? Which query can an index on (customer_id, created_at) not help much?
+ One filtering only by created_at
- One filtering by customer_id
- One filtering by both
! The first column has to be used.
? What is a cost of adding many indexes?
+ Inserts and updates become slower
- Reads stop working
- Rows are lost
! Each index must be kept up to date.

# Database Security Best Practices
Most leaked data comes from databases, and usually through simple mistakes.

* **Do not expose it to the internet.** Allow connections only from your app servers.
* **Least privilege.** The app's account needs to read and write rows, not drop tables. Use a separate account for migrations and a read-only one for reports.
* **Parameterised queries** everywhere, without exception.
* **Encrypt** connections with TLS, and the disk at rest.
* **Hash passwords**; encrypt especially sensitive fields.
* **Back up, and test restoring.** Protect backups as carefully as the live data.
* **Patch** the database software.
* **Log** access to sensitive tables.

```sql
CREATE ROLE shop_app LOGIN PASSWORD '...';
GRANT SELECT, INSERT, UPDATE ON orders, books TO shop_app;
```

Collect less: data you never stored cannot be stolen. Do not copy real customer data to a developer's laptop; use invented or masked data for testing.

? Which rights should the web app's database account have?
+ Only those it needs to do its job
- Full administrator rights
- None
! It limits what an attacker can do through the app.
? What is the strongest protection for data you do not need?
+ Never collecting it
- A longer table name
- Showing it only at night
! It cannot leak if it does not exist.
? Why test restoring a backup?
+ An untested backup may turn out not to work
- To delete old data
- To speed up queries
! You find out before you need it.

# User Authentication (Sessions, JWT, OAuth)
Three approaches, each with its place.

**Sessions**: the server remembers you; the browser holds a random ID. Simple, and easy to cancel. The best default for ordinary websites.

**JWT** (JSON Web Token): a signed token that carries facts such as the user ID and expiry. Any server with the key can check it without a database lookup, which suits APIs and mobile apps.

```js
const token = jwt.sign({ sub: user.id }, process.env.JWT_SECRET, { expiresIn: "15m" });
const { sub } = jwt.verify(token, process.env.JWT_SECRET);
```

A JWT is **signed, not encrypted**: anyone can read it, so put no secrets in it. It stays valid until it expires, so keep access tokens short, about 15 minutes, and use a longer **refresh token** that you can cancel.

**OAuth 2.0** lets a user give your app limited access to another service. **OpenID Connect** adds identity to it; that is "Sign in with Google".

For real products, use a well-tested library or service instead of writing your own.

? Can someone who holds a JWT read its contents?
+ Yes, it is signed but not encrypted
- No, it is encrypted
- Only the server can
! Never put secrets in the payload.
? What is an advantage of sessions over JWTs?
+ They can be cancelled immediately
- They need no server
- They never expire
! Deleting the session ends access at once.
? What does "Sign in with Google" use?
+ OpenID Connect on top of OAuth 2.0
- A shared password file
- FTP
! OAuth handles access; OpenID Connect adds identity.

# Password Hashing (bcrypt)
Never store passwords, not even encrypted. Store a **hash**, so that a stolen database does not hand over the passwords.

```js
import bcrypt from "bcrypt";

const hash = await bcrypt.hash(password, 12);      // at sign-up
const ok = await bcrypt.compare(attempt, hash);    // at login
```

**bcrypt** adds a random **salt** to each password and stores it inside the hash, so two users with the same password have different hashes. The number 12 is the **cost**: each step up doubles the work. Choose the highest your server can manage, aiming for around a quarter of a second.

Being slow is the point. One login does not notice 250 ms; an attacker trying billions of guesses does. **Argon2id** is the newer recommendation and also uses a lot of memory. bcrypt remains acceptable, but only reads the first 72 bytes.

At login, give the same message for a wrong email and a wrong password, limit attempts, and compare new passwords with lists of leaked ones. Length matters more than odd symbols.

? Why is bcrypt slow on purpose?
+ To make mass guessing expensive
- To save electricity
- Because it is old
! Each guess costs the attacker the same delay.
? What does increasing the cost from 11 to 12 do?
+ Doubles the work
- Adds one second
- Adds one character
! The cost is a power of two.
? Why show the same message for a wrong email and a wrong password?
+ So attackers cannot learn which emails have accounts
- To confuse users
- To save space
! Different messages reveal who is registered.

# Authorization & Access Control
After you know *who* it is, decide *what* they may do.

**Role-based access control (RBAC)** ties permissions to roles: a `teacher` may grade. **Attribute-based** control considers details: a teacher may grade *their own* classes. Most apps need both.

```js
app.delete("/posts/:id", requireUser, async (req, res) => {
  const post = await db.posts.find(req.params.id);
  if (!post) return res.sendStatus(404);
  const allowed = post.authorId === req.user.id || req.user.role === "admin";
  if (!allowed) return res.sendStatus(403);
  await db.posts.delete(post.id);
  res.sendStatus(204);
});
```

The ownership check is the line people forget. Without it, any signed-in user can delete any post by changing the number. This is one of the most common serious flaws on the web.

Better still, build it into the query: `WHERE id = $1 AND author_id = $2`. Deny by default, check on the server for every request, and write tests that prove user B *cannot* touch user A's data.

? A signed-in user changes the ID in the URL and deletes another user's post. What was missing?
+ An ownership check
- A stronger password
- A faster database
! Being signed in is not the same as being allowed.
? What does RBAC base permissions on?
+ The user's role
- The user's browser
- The time of day
! Roles such as admin or editor carry the permissions.
? What is a safe default for access rules?
+ Deny unless allowed
- Allow unless blocked
- Ask the browser
! Forgotten cases then fail safely.

# CORS and Security Headers
Browsers follow the **same-origin policy**: a page on `shop.example` cannot read responses from `api.other.example`. An **origin** is the scheme, host and port together. **CORS** lets a server relax this for origins it names.

```js
app.use(cors({ origin: "https://shop.example", credentials: true }));
```

For requests that are not simple, such as JSON POSTs, the browser first sends an `OPTIONS` **preflight** to ask permission. Do not answer with every origin while allowing credentials.

CORS is a browser rule, not a wall. `curl` ignores it. It does not replace authentication.

Security **headers** switch on more browser protection. **Helmet** sets sensible ones:

```js
app.use(helmet());
```

* `Content-Security-Policy`: which scripts may run; a strong second defence against XSS
* `Strict-Transport-Security`: HTTPS only
* `X-Content-Type-Options: nosniff`: do not guess file types
* `frame-ancestors` (part of CSP): who may put your page in a frame

? Which tool enforces CORS?
+ The browser
- The database
- curl
! Programs outside the browser ignore it.
? What is a preflight request?
+ An OPTIONS request asking if the real one is allowed
- A test payment
- The first page load
! Browsers send it before non-simple cross-origin requests.
? What does Content-Security-Policy limit?
+ Where scripts and other content may come from
- How many users can sign in
- The size of the database
! It makes injected scripts much harder to run.

# Common Vulnerabilities (SQL Injection, XSS, CSRF)
**SQL injection** happens when input becomes part of a command. With joined strings, the input `' OR '1'='1` can match every row. Fix: parameterised queries.

```js
db.query("SELECT * FROM users WHERE email = $1", [email]);
```

**Cross-site scripting (XSS)** happens when user text runs as code in someone else's browser. A comment containing `<script>` could act as every reader. Fix: encode output. React and most template engines do so by default; avoid `dangerouslySetInnerHTML`, clean any HTML you must accept, and add a Content-Security-Policy.

**Cross-site request forgery (CSRF)** tricks a signed-in browser into sending a request, because cookies are attached automatically. A hidden form on a bad site could post to `/transfer`. Fix: `SameSite` cookies plus CSRF tokens, and never change data with GET.

All three come from trusting something you should not: input, stored text, or the fact that a cookie arrived. Ask of every value, "what if an attacker wrote this?"

? What is the root cause of SQL injection?
+ Input is treated as part of the command
- The password is too short
- The database is too large
! Placeholders keep command and data apart.
? Why does CSRF work?
+ Browsers attach cookies to requests automatically
- Users share their passwords
- HTTPS is turned on
! The server sees a valid cookie on a request the user did not intend.
? What is the main defence against XSS?
+ Encoding user text on output
- Adding more servers
- Using POST only
! The browser then shows the text rather than running it.

# Environment Variables for Secrets
A **secret** is anything that grants access: database passwords, API keys, signing keys.

The usual leak is a commit. Bots scan public repositories and find keys within minutes. Add `.env` to `.gitignore` **before** the first commit and use a scanner such as Gitleaks or GitHub's push protection.

If a secret does leak, **rotate it first**: create a new one and cancel the old. Deleting the file or the commit is not enough, because copies exist in clones and history.

In production, use your host's secret settings or a **secrets manager** such as AWS Secrets Manager or HashiCorp Vault. These control who can read what, keep a record and help with rotation.

More rules:

* Different secrets for development, staging and production.
* Never send them to the browser. Anything in frontend code is public, whatever the variable is called.
* Never log them, or whole request headers.
* Give each key the smallest set of rights possible.

? An API key was pushed to GitHub. What do you do first?
+ Cancel it and create a new one
- Delete the file and carry on
- Rename the repository
! Assume it has already been copied.
? Can a secret be hidden in frontend JavaScript?
+ No, users can read everything sent to the browser
- Yes, if the name is long
- Yes, if the file is minified
! Keep it on the server and call your own API.
? Why use different secrets for each environment?
+ A leak in testing does not expose production
- To make them easier to remember
- It is faster
! It keeps the damage small.

# HTTPS and SSL/TLS
HTTPS encrypts traffic, proves the server's identity and detects tampering. **TLS** is the protocol underneath; "SSL" is its outdated ancestor.

Without it, anyone on the same network can read session cookies and passwords. Browsers also block features such as location and service workers on plain HTTP pages.

Getting it is free. Many hosts do it automatically. On your own server, use Let's Encrypt:

```bash
sudo certbot --nginx -d shop.example -d www.shop.example
```

Certbot installs the certificate and renews it. Certificates expire within about three months, so check that renewal works; expired certificates still take large sites down.

Usually Nginx or the load balancer handles TLS and speaks to your app over a private network. This is **TLS termination**. Tell Express with `app.set("trust proxy", 1)`, or it will think requests are insecure and refuse to set `Secure` cookies.

Redirect HTTP to HTTPS, support TLS 1.2 and 1.3 only, and add HSTS once everything works.

? What is TLS termination?
+ Decrypting at the proxy before passing traffic to the app
- Cancelling a certificate
- Ending support for HTTPS
! The proxy handles encryption for the app servers.
? What should you automate for certificates?
+ Renewal
- Deletion
- Sharing the private key
! Forgotten renewals cause outages.
? What can someone on open Wi-Fi do to plain HTTP traffic?
+ Read and change it
- Nothing
- Only slow it down
! There is no encryption or check for changes.

# RESTful Principles & Resource Modeling
Good URLs come from good **resources**. Start with the nouns people in the business use: customers, orders, invoices, payments.

Guidelines:

* Collections are plural: `/orders`, `/orders/91`.
* Nest only to show belonging, and one level deep: `/orders/91/items`. Beyond that use a filter.
* When an action does not fit CRUD, look for the hidden noun. "Cancel an order" can be `POST /orders/91/cancellation`. "Transfer money" creates a `transfer`.
* Resources need not match tables. Clients should not depend on how you store data.

Return enough to be useful. After a POST, answer `201`, include the new object, and add a `Location` header with its URL.

Use standard formats: ISO 8601 for dates in UTC (`2026-03-01T09:30:00Z`), and whole numbers in the smallest unit for money (`"amount": 150000, "currency": "NGN"` means 1,500.00 naira).

Before coding, write example requests and responses and show them to the person who will use the API. Changing a document costs minutes; changing a live API costs months.

? What is a REST-style way to cancel order 91?
+ POST /orders/91/cancellation
- GET /cancelOrder?id=91
- GET /orders/91?delete=yes
! The cancellation becomes a resource, and GET must not change data.
? Which status should follow creating a resource?
+ 201
- 404
- 301
! 201 Created, usually with a Location header.
? How should an API send dates?
+ ISO 8601 in UTC
- "Next Tuesday"
- In each developer's favourite format
! It is unambiguous and widely supported.

# API Versioning
Once others depend on your API, you cannot change it freely. A **breaking change** is one that stops working clients: removing or renaming a field, changing a type, or making an optional field required. **Adding** an optional field is normally safe.

First, avoid needing versions. Add rather than change, and ask clients to ignore fields they do not know.

When you must break something, version it:

* **In the path**: `/v1/orders`. Visible, easy to test and route. The most common.
* **In a header**: `Accept: application/vnd.shop.v2+json`. Cleaner URLs, harder to spot.
* **By date**: a header such as `API-Version: 2026-03-01`, used by some large providers.

Pick one and use it from the first release.

Retire old versions politely. Announce a date, write a migration guide, send a `Sunset` header, watch logs to see who still uses it, contact them, then switch it off. Mobile apps make this slow, because users may not update for years.

? Which change is breaking?
+ Renaming price to amount
- Adding an optional field
- Making a response faster
! Clients that read price will stop working.
? Where do most APIs put the version?
+ In the URL path, such as /v1
- In the user's password
- In the domain's TTL
! It is visible and simple to route.
? What should happen before switching off a version?
+ Give notice and check who still uses it
- Nothing, just remove it
- Delete the documentation
! Logs show which clients have not moved.

# Request Validation & Error Responses
Validate at the edge, before any logic runs. Describe the shape you expect and let a library such as **Zod** or **Joi** check it.

```js
const NewOrder = z.object({
  productId: z.number().int().positive(),
  quantity: z.number().int().min(1).max(100),
  note: z.string().max(500).optional(),
});

app.post("/orders", async (req, res) => {
  const result = NewOrder.safeParse(req.body);
  if (!result.success) {
    return res.status(422).json({
      error: {
        code: "invalid_request",
        fields: result.error.issues.map((i) => ({ path: i.path.join("."), message: i.message })),
      },
    });
  }
  const order = await createOrder(result.data);
  res.status(201).json(order);
});
```

Report **all** problems at once, by field, so a form can show them beside each input. Use `result.data`, not `req.body`: Zod drops unknown fields, which stops a user sneaking in `"role": "admin"`. That trick is called **mass assignment**.

Validation checks shape; business rules come next. A quantity of 5 may be valid while only 3 are in stock. That is a `409`, not a `422`.

? Why use the parsed result instead of req.body?
+ Unexpected fields have been removed
- It is always shorter
- req.body cannot be read
! It prevents mass assignment, such as an added role field.
? How should validation errors be returned?
+ All together, linked to their fields
- One at a time
- As a 200 response
! The user can fix everything in one go.
? A valid order asks for more than is in stock. Which code fits?
+ 409
- 200
- 401
! The request is well formed but conflicts with the current state.

# API Documentation (Swagger/OpenAPI)
**OpenAPI** is a standard way to describe an HTTP API in a YAML or JSON file. **Swagger** is a set of tools that use it, such as Swagger UI, which turns the file into pages where people can try requests.

```yaml
paths:
  /books/{id}:
    get:
      summary: Get one book
      parameters:
        - name: id
          in: path
          required: true
          schema: { type: integer }
      responses:
        "200": { description: The book }
        "404": { description: No book has this ID }
```

One file can produce documentation, client libraries, mock servers and tests.

Generate it from your code or validation schemas where you can, so it cannot fall behind. In CI, fail the build if they differ. Wrong documentation is worse than none.

Reference pages are not enough. Add a **getting started** guide that reaches a first successful call in five minutes, explain how to authenticate, list error codes, and use realistic examples. Watch someone new try to follow it.

? What is OpenAPI?
+ A standard format for describing HTTP APIs
- A free database
- A programming language
! Tools can read it to build docs, clients and tests.
? What is the best way to keep docs accurate?
+ Generate them from the code or check them in CI
- Update them once a year
- Ask users to correct them
! Automation stops the two drifting apart.
? What should a getting started guide achieve?
+ A successful first call within minutes
- A full list of every field
- A sales pitch
! Early success keeps developers going.

# Testing APIs (Postman, Jest, Supertest)
Use **Postman**, Bruno or `curl` to explore by hand, and automated tests to make sure it stays working.

**Supertest** sends requests to your Express app without starting a real server:

```js
import request from "supertest";
import { app } from "../app.js";

test("returns 404 for a missing book", async () => {
  const res = await request(app).get("/books/9999");
  expect(res.status).toBe(404);
});

test("rejects a book without a title", async () => {
  const res = await request(app).post("/books").send({ stock: 3 });
  expect(res.status).toBe(422);
});
```

Export `app` separately from the file that calls `listen`, or tests will fight over the port.

For each endpoint test: the normal case, invalid input, not signed in, signed in as the *wrong* user, and not found.

**Unit tests** check one function and are fast. **Integration tests** like these check pieces together. Run them against a real test database in Docker rather than a fake one, resetting it between tests so that each stands alone.

? Why export app separately from app.listen?
+ So tests can use it without opening a port
- To hide it from users
- Because Express needs two files
! Supertest handles the connection itself.
? Which case do developers most often forget to test?
+ A signed-in user reaching someone else's data
- The normal case
- The home page
! That is where access control bugs hide.
? Why reset the database between tests?
+ So each test runs independently
- To make tests slower
- To test backups
! Leftover data makes results depend on the order.

# Rate Limiting & Throttling
Without limits, one faulty script or attacker can use up your server. **Rate limiting** rejects requests over a set number; **throttling** slows them down.

```js
import { rateLimit } from "express-rate-limit";

app.use("/api", rateLimit({ windowMs: 60_000, limit: 100 }));
app.use("/login", rateLimit({ windowMs: 15 * 60_000, limit: 5 }));
```

Set stricter limits where abuse costs more: login, password reset, sending SMS, anything using a paid service.

When over the limit, answer **429** with a `Retry-After` header so good clients know when to come back.

Common methods: a **fixed window** counts per minute, which is simple but allows a burst at the edge; a **token bucket** refills steadily and allows small bursts.

Count per user or API key when you can. Many people may share one IP address, such as a whole school or a mobile network. With more than one server, keep counts in **Redis**; in-memory counts multiply by the number of servers.

? Which status code means too many requests?
+ 429
- 403
- 503
! Add Retry-After to say when to try again.
? Why limit login more strictly than reading products?
+ To slow down password guessing
- Because login pages are larger
- Because reading is illegal
! Repeated login attempts are often an attack.
? With several servers, where should counts be kept?
+ In a shared store such as Redis
- In each server's memory
- In the browser
! Otherwise each server allows the full limit.

# Pagination & Filtering
Never return an unlimited list. It works with 50 rows in testing and fails with 500,000 in production.

**Offset pagination** is easy and lets users jump to a page:

```
GET /orders?limit=20&offset=40
```

But the database still walks past the skipped rows, so deep pages are slow, and if a new row arrives while someone reads, an item may repeat or be missed.

**Cursor pagination** remembers the last item seen:

```sql
SELECT id, total, created_at FROM orders
WHERE (created_at, id) < ($1, $2)
ORDER BY created_at DESC, id DESC
LIMIT 20;
```

It stays fast at any depth and is steady when data changes. It suits feeds and "load more". The `id` breaks ties when two rows share a time.

Set a default and a **maximum** limit on the server. For filters, use clear names: `?status=paid&from=2026-01-01`. Allow sorting only by a fixed list of columns; column names cannot be sent as placeholders, so passing user input straight in opens the door to injection.

? What is a drawback of large offsets?
+ The database reads and discards all skipped rows
- They need a password
- They only work on Mondays
! Deep pages become slower and slower.
? When is cursor pagination a good choice?
+ For feeds with "load more"
- When users must jump to page 57
- For lists of three items
! It is stable and fast but cannot jump to a page number.
? Why keep a list of allowed sort columns?
+ To prevent injection and slow queries
- To please the designer
- SQL allows only one column
! Column names cannot be passed as safe parameters.

# Environment Variables & Config Management
As a project grows, you have several **environments**: development, testing, staging and production. The rule is **build once, deploy many**: the same build moves through each, and only its configuration differs. Then what you tested is what you release.

Sort settings into three groups:

* **Code**: things that never vary, such as the names of order states.
* **Configuration**: things that vary by environment, such as URLs and log level.
* **Secrets**: configuration that must be protected.

Keep staging as close to production as you can afford: same database version, same proxy. "It worked on staging" means little if staging is different.

**Feature flags** are settings that turn features on without a deployment. You can release code switched off, enable it for staff, then for 5 percent of users, and turn it off at once if something breaks. Remove old flags, or the code fills with branches nobody understands.

Validate all configuration at start-up, and log which environment you are in, never the secrets.

? What does "build once, deploy many" mean?
+ The same build is used everywhere with different configuration
- Rebuild for each server
- Release once a year
! You release exactly what you tested.
? What does a feature flag allow?
+ Turning a feature on or off without deploying
- Changing the country
- Skipping tests
! It gives a quick way back if something fails.
? Why should staging resemble production?
+ So problems show up before release
- To double the cost
- So users can visit it
! Differences hide bugs.

# Process Managers (PM2, nodemon)
Running `node app.js` by hand has two problems: it stops when you close the terminal, and stays stopped after a crash.

**nodemon** is for development. It restarts the app whenever a file changes. Recent Node versions can do this too with `node --watch app.js`.

**PM2** is for servers:

```bash
pm2 start app.js -i max --name shop   # one process per CPU core
pm2 logs shop
pm2 reload shop                       # restart with no downtime
pm2 startup && pm2 save               # start again after reboot
```

A process manager restarts after crashes, but that is a safety net, not a fix. An app that restarts every minute has a bug.

**Shut down gracefully**, so that current requests can finish:

```js
process.on("SIGTERM", () => {
  server.close(async () => {
    await pool.end();
    process.exit(0);
  });
});
```

If you use Docker, Kubernetes or a hosting platform, it already manages processes, so you do not need PM2 as well. On Linux, **systemd** is another good choice.

? What is nodemon mainly for?
+ Restarting the app during development when files change
- Running production servers
- Monitoring networks
! PM2 or systemd suits production.
? Why shut down gracefully?
+ So requests in progress can finish
- To save disk space
- To clear cookies
! Otherwise users see errors at every deployment.
? Your app restarts every minute under PM2. What does that tell you?
+ There is a bug to find
- PM2 is working perfectly, so ignore it
- The server needs a new name
! Restarting hides the crash but does not fix it.

# Continuous Integration/Deployment (CI/CD)
**Continuous integration (CI)** means merging small changes often, with automatic checks on each one. **Continuous delivery** keeps the code always ready to release. **Continuous deployment** releases every change that passes.

A typical pipeline:

* install dependencies
* lint and check types
* run tests
* build
* deploy to staging, run quick checks
* deploy to production

If a step fails, everything stops. Put the quickest checks first, and keep the whole run under about ten minutes, or people will stop waiting for it.

A pipeline is only as good as its tests. If a test fails at random (a **flaky** test), fix or remove it; otherwise the team learns to ignore red.

Database changes need care, because old and new code run together for a while. Use **expand and contract**: add the new column, deploy code that uses both, copy the data, then remove the old column in a later release.

Always know how to **roll back**, and practise it.

? What is continuous integration?
+ Merging small changes often with automatic checks
- Working alone for months
- Releasing without tests
! Problems are found while they are small.
? Why is a flaky test harmful?
+ People learn to ignore failures
- It makes builds free
- It deletes code
! Real failures then get missed.
? Why add a new column before removing the old one?
+ Old and new code run at the same time during a release
- Databases allow only additions
- It uses less space
! Removing first would break the version still running.

# Cloud Deployment (Heroku, Vercel, AWS)
Options range from "they do everything" to "you do everything".

* **Platforms** such as Heroku, Render and Railway: push code and it runs. Quick to start, dearer at scale.
* **Serverless** such as Vercel functions and AWS Lambda: your code runs only when called. You pay per use, but there are time limits, no local disk that lasts, and a **cold start** delay after quiet periods.
* **Containers** such as AWS Fargate or Google Cloud Run: package the app with Docker and run it anywhere.
* **Virtual machines** such as AWS EC2: full control, including patching.

Start with the simplest that meets your needs. A small team's time costs more than the platform's extra charge.

Whatever you choose, the app should read `PORT` from the environment, keep files and sessions outside the server, write logs to standard output, and offer a **health check** such as `/healthz`.

Pick a region close to your users; Lagos to Cape Town or Europe is far quicker than Lagos to California. Set a billing alert on day one.

? What is a cold start?
+ A delay when a serverless function starts after being idle
- A server in a cold room
- A failed backup
! The platform must prepare the function before running it.
? Why should sessions not be kept on the server's own disk?
+ The host may wipe it or run several servers
- Disks cannot store text
- It is illegal
! Use a shared store instead.
? What should a small team usually choose first?
+ The simplest platform that meets its needs
- The one with most settings
- Building its own data centre
! Time saved on operations goes into the product.

# Logging & Monitoring (Winston, Loggly)
**Logs** tell you what happened. **Metrics** tell you how much and how fast. **Alerts** tell you when to act.

Write **structured** logs, which machines can search. **Winston** and **Pino** are common in Node:

```js
import winston from "winston";
export const log = winston.createLogger({
  level: process.env.LOG_LEVEL ?? "info",
  format: winston.format.combine(winston.format.timestamp(), winston.format.json()),
  transports: [new winston.transports.Console()],
});

log.info("order_created", { orderId: 91, userId: 7, requestId });
```

Use levels honestly: `error` needs attention, `warn` is odd but handled, `info` is normal events, `debug` is detail for developers. Never log passwords, tokens or card numbers.

Services such as **Loggly**, Datadog or Grafana Loki collect logs from all servers.

Watch four signals: **latency**, **traffic**, **errors** and **saturation** (how full things are). For latency use percentiles: an average of 200 ms can hide that 1 in 20 users waits four seconds.

Alert on what users feel, such as failed checkouts, not every busy CPU.

? Why log in JSON?
+ Tools can search and filter by field
- It is more fun to read
- It hides errors
! You can find every line for one requestId.
? What does a 95th percentile latency of 4 s mean?
+ 1 in 20 requests takes 4 seconds or longer
- All requests take 4 seconds
- 95 requests failed
! Averages hide this slow group.
? Which must never appear in logs?
+ Passwords
- Request IDs
- Timestamps
! Logs are widely read and kept for a long time.

# Scaling & Load Balancing
**Vertical scaling** means a bigger machine. It is simple but has a limit. **Horizontal scaling** means more machines, which also keeps you running if one fails.

A **load balancer** shares requests among servers. **Round robin** takes turns; **least connections** picks the least busy. It uses **health checks** to skip broken servers.

Horizontal scaling needs **stateless** servers. Anything one server remembers, such as sessions or uploads, must move to shared storage.

Find the bottleneck before adding servers. It is often the database, and more app servers only make that worse. In rough order of effort:

* fix slow queries and add indexes
* **cache** results that are read often (Redis, CDN)
* move slow work to a queue
* add **read replicas** for the database
* split the data (**sharding**), as a last resort

Caching brings its own question: when is the copy out of date? Start with a short expiry, such as 60 seconds.

Load test with a tool such as k6 so you know your limit before your customers find it.

? What must be true before running many app servers?
+ They keep no important state locally
- They are all in one room
- They use different code
! Any server must be able to answer any request.
? The database is the bottleneck. What will adding app servers do?
+ Probably make it worse
- Fix it
- Remove the database
! More servers send more queries to the same place.
? What does a load balancer's health check do?
+ Stops traffic going to broken servers
- Checks users' health
- Speeds up queries
! Failing servers are skipped until they recover.

# Backups & Disaster Recovery
Servers fail, people run the wrong command, and attackers encrypt disks. Two numbers define what you need:

* **RPO** (recovery point objective): how much data you can afford to lose. "One hour" means backups at least hourly.
* **RTO** (recovery time objective): how long you can be down.

Agree both with the business; smaller numbers cost more.

```bash
pg_dump --format=custom "$DATABASE_URL" > shop-$(date +%F).dump
pg_restore --dbname=shop_test shop-2026-03-01.dump
```

Managed databases also offer **point-in-time recovery**, which lets you go back to just before the mistake.

A **replica is not a backup**. If someone deletes a table, the deletion is copied within milliseconds.

Follow 3-2-1: three copies, two kinds of storage, one elsewhere, ideally in a different account that cannot be deleted with stolen production keys.

Above all, **practise restoring**, on a schedule, with a stopwatch. Write the steps down so that anyone on the team can follow them at 3 a.m. An untested backup is a hope, not a plan.

? What does an RPO of one hour mean?
+ At most one hour of data may be lost
- Recovery must take one hour
- Backups last one hour
! RTO is the one about how long recovery takes.
? Why is a replica not a backup?
+ Mistakes are copied to it immediately
- It has no data
- It is always offline
! You need copies from before the mistake.
? How do you know a backup works?
+ By restoring it regularly
- By checking its file name
- By its size alone
! Only a real restore proves it.

# Git Basics (init, add, commit, push)
**Git** records snapshots of your project so you can go back, compare and work with others. **GitHub** hosts Git repositories online.

Changes pass through three places: your **working folder**, the **staging area**, and the **repository**.

```bash
git init                         # start a repository
git status                       # what has changed?
git add app.js routes/           # choose what to include
git commit -m "Add book search"  # save a snapshot
git push origin main             # send it to GitHub
```

Staging lets you make one tidy commit from messy work. `git add -p` lets you pick parts of a file. Look at `git diff --staged` before committing.

Commit small, complete changes. Write messages as an instruction that finishes "This commit will...": "Reject orders with zero quantity", not "fixes".

To undo: `git restore file` drops unsaved edits; `git revert <commit>` adds a new commit that reverses an old one, which is safe on shared branches. Take care with `git reset --hard`, which discards work.

? What does git add do?
+ Puts changes in the staging area
- Uploads to GitHub
- Creates a branch
! The commit then records what is staged.
? Which commit message is best?
+ Reject orders with zero quantity
- fixes
- asdf
! It says exactly what the change does.
? How do you safely undo a commit others already have?
+ git revert
- git reset --hard
- Deleting the .git folder
! Revert adds a new commit instead of rewriting history.

# Branching, Merging, and Pull Requests
A **branch** is a separate line of work, so unfinished code does not disturb others.

```bash
git switch -c add-search      # create and move to a branch
# ...commit work...
git push -u origin add-search
```

Then open a **pull request (PR)** on GitHub: a proposal to merge, where automatic checks run and teammates comment.

A PR people enjoy reviewing is **small** (a few hundred lines at most), does one thing, and explains *why*. Add screenshots or steps to test. Review it yourself first; you will find something.

As a reviewer, be kind and specific. "Could this be null when the cart is empty?" helps; "this is wrong" does not. Say which comments must be fixed and which are only suggestions.

Merging can keep all commits (**merge commit**), combine them into one (**squash**), or replay them (**rebase**). Follow the team's choice.

Keep branches short-lived, a day or two. The longer one lives, the more painful the merge. Delete it afterwards.

? What is a pull request?
+ A proposal to merge changes that others can review
- A request to delete a repository
- A backup
! Checks and discussion happen before merging.
? What makes a PR easy to review?
+ It is small and does one thing
- It changes every file
- It has no description
! Reviewers find more problems in small changes.
? Why keep branches short-lived?
+ Long ones drift apart and conflict more
- Git deletes old ones
- They cost money
! Frequent merging keeps differences small.

# Resolving Merge Conflicts
A **conflict** happens when two branches change the same lines and Git cannot decide. It is normal, not a failure.

```
<<<<<<< HEAD
const LIMIT = 50;
=======
const LIMIT = 100;
>>>>>>> add-search
```

The top part is your current branch; the bottom is the one coming in.

* Run `git status` to list the files.
* Open each one and work out what **both** sides intended.
* Edit to the correct result, which may be one side, the other, or a mix. Remove all the markers.
* Run the app and tests.
* `git add` the files, then `git commit`.

Lost? `git merge --abort` takes you back to before the merge.

Do not simply choose "accept mine"; you may be deleting a colleague's fix. If unsure, ask them.

For `package-lock.json`, do not edit by hand. Take one side, then run `npm install` to rebuild it.

To have fewer conflicts, merge `main` into your branch often and avoid reformatting files you are not working on.

? What does Git mark with <<<<<<< and >>>>>>>?
+ The two versions of conflicting lines
- Deleted files
- Comments
! You choose or combine them, then remove the markers.
? How do you cancel a merge in progress?
+ git merge --abort
- git push --force
- git init
! It returns you to the state before merging.
? What must you do after editing conflicts?
+ Test, then add and commit
- Delete the branch at once
- Nothing
! A file without markers can still be wrong.

# GitHub Actions for CI/CD
**GitHub Actions** runs tasks when something happens in your repository. Workflows are YAML files in `.github/workflows/`.

```yaml
name: CI
on:
  pull_request:
  push:
    branches: [main]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22, cache: npm }
      - run: npm ci
      - run: npm run lint
      - run: npm test
```

An **event** starts a workflow, which has **jobs** that run on fresh machines, each with **steps**. Jobs run side by side unless one `needs` another.

Store keys in **repository secrets** and use `${{ secrets.DEPLOY_KEY }}`. Never write them in the file.

Then protect `main` in the repository settings, so that PRs cannot merge until checks pass.

Third-party actions run with access to your code. Prefer well-known ones, pin them to a full commit SHA, and give the workflow only the `permissions` it needs.

? Where are workflow files kept?
+ .github/workflows
- node_modules
- public
! GitHub looks for YAML files there.
? How should a workflow get a deploy key?
+ From repository secrets
- Written in the YAML file
- From a comment
! The file is visible to anyone who can read the repository.
? What does branch protection add?
+ Merging is blocked until checks pass
- It hides the code
- It speeds up tests
! It makes the checks mean something.

# Managing Issues and Projects
An **issue** is one piece of work or one problem. A good bug report lets someone else fix it without asking questions:

* What you did, step by step
* What you expected
* What happened, with the exact error
* Where: version, browser, environment

For a feature, describe the **need** before the solution: "Shop owners cannot see which items are nearly sold out" leaves room for a better idea than "add a red button".

Use **labels** (`bug`, `good first issue`), **milestones** for releases, and a **project board** with a few columns: To do, In progress, In review, Done. Limit how much is in progress; finishing beats starting.

Break large work into issues that take a day or two. If you cannot say how you will know it is done, it is not ready to begin.

Write `Closes #42` in a pull request and GitHub closes the issue when it merges, which leaves a trail from the problem to the change. Issue templates remind people what to include.

? What makes a bug report useful?
+ Steps to reproduce it and the exact error
- "It doesn't work"
- A long complaint
! Someone else can then see the problem for themselves.
? What does "Closes #42" in a PR do?
+ Closes issue 42 when the PR is merged
- Deletes 42 files
- Assigns 42 people
! It also links the change to its reason.
? Why describe the need before the solution?
+ A better solution may exist
- It makes the issue longer
- Solutions are not allowed
! The team can then choose the best way to meet it.

# Using .gitignore and Environment Files
`.gitignore` lists files Git should not track.

```
node_modules/
dist/
coverage/
.env
.env.*
!.env.example
*.log
.DS_Store
```

A trailing `/` means a folder, `*` matches anything, and `!` makes an exception. Here `.env.example` is still tracked.

Ignore what can be **recreated** (dependencies, builds), what is **personal** (editor files) and what is **secret**. Do commit `package-lock.json`.

It only affects files Git is not already tracking. If you committed one by mistake:

```bash
git rm --cached .env
git commit -m "Stop tracking .env"
```

The file stays on your disk but is still in the **history**, so treat any secret in it as leaked and rotate it.

Do this in the first minute of a project. GitHub offers templates for each language, and `git status` before your first commit shows what is about to go in. If a file is ignored and you do not know why, `git check-ignore -v file` tells you the rule.

? Why does adding .env to .gitignore not help if it is already committed?
+ Git keeps tracking files it already knows
- The rule needs a password
- .env cannot be ignored
! Use git rm --cached, and rotate the secrets.
? Which file should be committed?
+ package-lock.json
- node_modules
- .env
! It makes installs repeatable for everyone.
? What does !.env.example mean?
+ Do not ignore this file
- Ignore it twice
- Delete it
! The exclamation mark makes an exception to earlier rules.

# TypeScript on Node.js
Most new Node.js projects use **TypeScript**, because servers pass data between many functions and a wrong shape causes real damage.

Recent versions of Node.js can run a `.ts` file directly. Node removes the types and runs the rest:

```bash
node server.ts
```

It does **not** check the types. Do that separately, in your editor and in CI:

```bash
npx tsc --noEmit
```

Types describe what you expect. Outside data can be anything, so check it at the door:

```ts
import { z } from "zod";

const NewOrder = z.object({
  productId: z.string(),
  quantity: z.number().int().positive(),
});
type NewOrder = z.infer<typeof NewOrder>;

app.post("/orders", async (req, res) => {
  const result = NewOrder.safeParse(req.body);
  if (!result.success) return res.status(400).json({ error: "Invalid order" });
  res.status(201).json(await createOrder(result.data));
});
```

One definition gives you both the check at run time and the type.

Moving an old project? Change one file at a time, beginning with the ones other files import.

? What happens when Node runs a `.ts` file directly?
+ It removes the types without checking them
- It checks every type first
- It refuses
! Run `tsc --noEmit` to check.
? Why validate `req.body` if you have types?
+ Types do not check data that arrives while running
- Validation makes it longer
- Types are only for CSS
! A client can send anything.
? What does `z.infer` do?
+ Creates the type from the validation schema
- Sends an email
- Guesses the user's name
! One source for both the type and the check.

# Background Jobs and Queues
A user signs up. Your server saves the account, sends an email, resizes a photo and tells the sales team. If it does all that before replying, they wait eight seconds. If the email service is down, they get an error.

Do the essential part, then put the rest on a **queue**. A separate **worker** handles it.

```js
import { Queue, Worker } from "bullmq";
const connection = { host: "localhost", port: 6379 };

const emails = new Queue("emails", { connection });
await emails.add("welcome", { userId: 42 }, {
  attempts: 5,
  backoff: { type: "exponential", delay: 1000 },
});

new Worker("emails", async (job) => {
  await sendWelcome(job.data.userId);
}, { connection });
```

This uses BullMQ, which keeps jobs in Redis. Install it with `npm install bullmq ioredis`. Cloud services such as Amazon SQS do the same work.

Three rules:

* A job may run twice, so make that harmless
* Put an id in the job, not the whole user, so the worker reads current data
* Jobs that keep failing go to a **dead letter** list, and someone looks at it

Run the worker as its own process, so heavy work never slows the API.

? Which work belongs in a queue?
+ Sending a welcome email
- Checking the password during login
- Returning the page
! Anything the user does not need to wait for.
? Why put only the user's id in the job?
+ The worker then reads up-to-date data
- Ids are encrypted
- Queues refuse names
! A copied record may be old by the time it runs.
? What is a dead letter list?
+ Jobs that failed every attempt and need attention
- Deleted emails
- Users who left
! Do not let failures vanish silently.

# Caching with Redis
A **cache** keeps the answer to an expensive question so you do not work it out again. **Redis** (or its open-source relative **Valkey**) holds data in memory and replies in under a millisecond.

```js
async function getProduct(id) {
  const key = `product:${id}`;
  const saved = await redis.get(key);
  if (saved) return JSON.parse(saved);

  const product = await db.product.find(id);
  await redis.set(key, JSON.stringify(product), { EX: 300 });
  return product;
}
```

`EX: 300` removes it after 300 seconds.

The hard part is stale data. When a price changes, delete the key in the same function that saves the new price. The time limit is your safety net if you forget one.

Good things to cache: product lists, settings, results from slow APIs. Do not cache account balances, or anything where being one minute out of date does harm.

**Put the user in the key** if the answer depends on the user. `orders` shared by everyone will show one customer another's orders.

First check that you need it. A missing index is a more common cause of slowness, and easier to fix.

? What does `EX: 300` do?
+ Removes the value after 300 seconds
- Stores 300 copies
- Limits it to 300 users
! The time limit stops old data living for ever.
? A product's price changes. What should happen to the cache?
+ Delete that product's key
- Nothing, ever
- Restart the server
! The next request then reads the new price.
? Why is a key named `orders` dangerous for personal orders?
+ One customer could receive another's data
- It is too short
- Redis blocks that word
! Include the user's id in the key.

# Webhooks and Idempotency
A **webhook** is an API call in reverse: another service calls you when something happens. Payment companies such as Paystack, Flutterwave and Stripe use them to say "this payment succeeded".

```js
app.post("/webhooks/payments", express.raw({ type: "*/*" }), async (req, res) => {
  const expected = crypto.createHmac("sha512", SECRET).update(req.body).digest();
  const given = Buffer.from(req.get("x-signature") ?? "", "hex");
  if (given.length !== expected.length || !crypto.timingSafeEqual(given, expected))
    return res.sendStatus(401);

  await queue.add("payment", JSON.parse(req.body));
  res.sendStatus(200);
});
```

The header's name and the method differ by provider, so follow their documentation.

* **Check the signature.** Otherwise anyone can tell you they have paid
* **Reply quickly**, and do the work in a queue
* **Expect repeats.** If your reply is lost, they send it again

Handling a repeat safely is **idempotency**. Save each event's id in a column marked unique. If the insert fails, you have seen it already, so stop.

It works in the other direction too. Send an **idempotency key** when you create a payment, so a retry does not charge the customer twice.

? What is a webhook?
+ A call another service makes to your server when something happens
- A type of database
- A browser plug-in
! You give them the address to call.
? Why check the signature?
+ To be sure the message came from the provider
- To make it faster
- To translate it
! Without it, anyone could fake a payment.
? The same payment event arrives twice. What should happen?
+ The second is recognised by its id and ignored
- The customer gets two orders
- The server stops
! Store event ids in a unique column.

# Adding AI Features to an API
Adding a language model to a backend is mostly normal backend work, with a slow, costly and unpredictable service behind it.

```js
app.post("/api/summary", requireUser, limit({ perHour: 20 }), async (req, res) => {
  const note = await db.note.find({ id: req.body.noteId, ownerId: req.user.id });
  if (!note) return res.sendStatus(404);

  const text = await askModel({
    system: "Summarise the note in three short points.",
    prompt: note.text.slice(0, 20_000),
    signal: AbortSignal.timeout(30_000),
  });
  res.json({ text });
});
```

Look at what surrounds the model call:

* The user is signed in and has a **limit**, because each call costs money
* The note is fetched by owner, so nobody can summarise someone else's
* The input has a maximum length and the call has a timeout
* The key stays on the server

Decide what users see when it fails. Showing the note without a summary is fine. A blank page is not.

Treat the reply as untrusted text. Escape it before showing it, and validate it before saving it as data.

Want to go further? The AI Engineering course covers search over your own documents, tools and testing.

? Why limit how often each user can call the feature?
+ Every call costs money and can be abused
- Models get tired
- To make it look exclusive
! Without a limit, one script can run up a large bill.
? In the example, why search by `ownerId`?
+ So users can only summarise their own notes
- To sort the notes
- The model needs it
! It is an access check in the query itself.
? The model is down. What is a good response?
+ Show the page without the summary and say so
- Show a blank page
- Wait for ever
! The main feature should keep working.
